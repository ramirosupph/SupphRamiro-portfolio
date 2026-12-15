/* ==========================================================================
   RAMIRO SUPPH® — Cargador Global Automático de Imágenes
   Lee el manifiesto generado en compilación (content/media-manifest.js) y
   asigna automáticamente cada imagen a su marca, cliente y categoría según
   su carpeta dentro de /assets/brands/.
   ========================================================================== */

import { MEDIA_MANIFEST, VIDEO_MANIFEST } from '../content/media-manifest.js';

const FOLDER_LABEL_MAP = {
  campanas: 'CAMPAÑAS',
  diseno: 'DISEÑO',
  diseno_grafico: 'DISEÑO GRÁFICO',
  'diseno-grafico': 'DISEÑO GRÁFICO',
  edicion: 'EDICIÓN',
  grafica: 'GRÁFICA',
  historias: 'HISTORIAS',
  identidad: 'IDENTIDAD',
  posteos: 'POSTEOS',
  carruseles: 'CARRUSELES',
  redes: 'REDES SOCIALES',
  'redes-sociales': 'REDES SOCIALES',
  climatizacion: 'CLIMATIZACIÓN',
  ventanas: 'VENTANAS',
};

export function normalizeFolderPath(folderPath = '') {
  if (!folderPath) return '';
  let clean = String(folderPath).trim().replace(/\\/g, '/');
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (!clean.endsWith('/')) clean = `${clean}/`;
  return clean;
}

function sortNaturally(list) {
  return [...list].sort((a, b) =>
    String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' })
  );
}

export function getImagesInFolder(folderPath) {
  const key = normalizeFolderPath(folderPath);
  if (!key) return [];
  return Array.isArray(MEDIA_MANIFEST[key]) ? sortNaturally(MEDIA_MANIFEST[key]) : [];
}

export function getVideosInFolder(folderPath) {
  const key = normalizeFolderPath(folderPath);
  if (!key) return [];
  return Array.isArray(VIDEO_MANIFEST?.[key]) ? sortNaturally(VIDEO_MANIFEST[key]) : [];
}

export function formatFolderLabel(segment = '') {
  const clean = String(segment).trim().toLowerCase();
  if (!clean) return 'GENERAL';
  if (FOLDER_LABEL_MAP[clean]) return FOLDER_LABEL_MAP[clean];
  return clean
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

export function formatFileTitle(filePath = '') {
  const rawName = String(filePath).split('/').pop() || 'Pieza visual';
  let fileName = rawName;
  try {
    fileName = decodeURIComponent(rawName);
  } catch {
    fileName = rawName;
  }
  const withoutExt = fileName.replace(/\.[^.]+$/, '');
  return withoutExt.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function mergeCategoryItems(
  manualItems = [],
  folderPath = '',
  fallbackPrefix = '',
  mediaType = 'image'
) {
  const merged = [];
  const seenSrc = new Set();

  (Array.isArray(manualItems) ? manualItems : []).forEach((item) => {
    const src = typeof item === 'string' ? item : item?.src;
    if (!src || seenSrc.has(src)) return;
    seenSrc.add(src);
    merged.push(typeof item === 'string' ? { src, alt: formatFileTitle(src) } : item);
  });

  const folderFiles =
    mediaType === 'video' ? getVideosInFolder(folderPath) : getImagesInFolder(folderPath);

  folderFiles.forEach((src) => {
    if (seenSrc.has(src)) return;
    seenSrc.add(src);
    const title = formatFileTitle(src);
    merged.push({
      src,
      alt: fallbackPrefix ? `${fallbackPrefix} — ${title}` : title,
    });
  });

  return merged;
}

function getAllBrandFolderKeys(brandSlug) {
  const prefix = `/assets/brands/${brandSlug}/`;
  return Object.keys(MEDIA_MANIFEST).filter((folderKey) => folderKey.startsWith(prefix));
}

function resolveAgencyCaseBrand(brand) {
  const mappedFolders = new Set();

  const clientes = (brand.clientes || []).map((cliente) => {
    const unidades = (cliente.unidades || []).map((unidad) => {
      const categorias = (unidad.categorias || []).map((cat) => {
        const normFolder = normalizeFolderPath(cat.carpeta);
        if (normFolder) mappedFolders.add(normFolder);
        return {
          ...cat,
          items: mergeCategoryItems(
            cat.items,
            normFolder,
            `${cliente.nombre}${unidad.titulo ? ` · ${unidad.titulo}` : ''} · ${cat.nombre}`,
            cat.mediaType || 'image'
          ),
        };
      });
      return { ...unidad, categorias };
    });
    return { ...cliente, unidades };
  });

  // Escalabilidad automática: si se crean carpetas nuevas bajo /assets/brands/<slug>/...
  const brandPrefix = `/assets/brands/${brand.slug}/`;
  const unmappedFolders = getAllBrandFolderKeys(brand.slug).filter(
    (folderKey) => !mappedFolders.has(folderKey)
  );

  unmappedFolders.forEach((folderKey) => {
    const rel = folderKey.slice(brandPrefix.length).replace(/\/+$/, '');
    if (!rel) return;
    const parts = rel.split('/');
    const clientSlug = parts[0];
    const catSlug = parts.slice(1).join(' / ') || 'general';
    const catName = formatFolderLabel(catSlug);
    const files = getImagesInFolder(folderKey);
    if (!files.length) return;

    const existingClient = clientes.find((c) => c.id === clientSlug);
    if (existingClient) {
      if (!existingClient.unidades.length) {
        existingClient.unidades.push({ id: `${clientSlug}-general`, titulo: null, categorias: [] });
      }
      existingClient.unidades[0].categorias.push({
        id: catSlug.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
        nombre: catName,
        carpeta: folderKey,
        items: files.map((src) => ({
          src,
          alt: `${existingClient.nombre} · ${catName} — ${formatFileTitle(src)}`,
        })),
      });
    } else {
      const clientName = formatFolderLabel(clientSlug);
      clientes.push({
        id: clientSlug,
        nombre: clientName,
        subtitulo: `Cliente de ${brand.name}`,
        descripcion: '',
        unidades: [
          {
            id: `${clientSlug}-general`,
            titulo: null,
            categorias: [
              {
                id: catSlug.replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
                nombre: catName,
                carpeta: folderKey,
                items: files.map((src) => ({
                  src,
                  alt: `${clientName} · ${catName} — ${formatFileTitle(src)}`,
                })),
              },
            ],
          },
        ],
      });
    }
  });

  return {
    ...brand,
    clientes,
  };
}

function resolveStandardBrand(brand) {
  const rootFolder = `/assets/brands/${brand.slug}/`;
  const rootFiles = getImagesInFolder(rootFolder);

  // Auto-detectar logo.* o portada.* en la raíz de la marca si no fueron definidos manualmente
  const autoLogo = !brand.logo
    ? rootFiles.find((f) => /\/logo\.(png|jpe?g|webp)$/i.test(f)) || null
    : brand.logo;

  const autoPortada =
    brand.heroMedia && !brand.heroMedia.src
      ? rootFiles.find((f) => /\/portada\.(png|jpe?g|webp)$/i.test(f)) || null
      : null;

  const heroMedia = brand.heroMedia
    ? {
        ...brand.heroMedia,
        src: brand.heroMedia.src || autoPortada,
        ratio: autoPortada ? 'auto' : brand.heroMedia.ratio,
      }
    : brand.heroMedia;

  const mappedFolders = new Set();

  const trabajos = (brand.trabajos || []).map((work) => {
    if (!work.carpeta) return work;
    const normFolder = normalizeFolderPath(work.carpeta);
    mappedFolders.add(normFolder);
    const autoItems = getImagesInFolder(normFolder).map((src) => ({
      src,
      ratio: 'auto',
      label: formatFileTitle(src).toUpperCase(),
      hint: normFolder,
    }));
    const existingGaleria = Array.isArray(work.galeria) ? work.galeria : [];
    const seen = new Set(existingGaleria.map((g) => g.src).filter(Boolean));
    const combined = [
      ...existingGaleria.filter((g) => Boolean(g.src)),
      ...autoItems.filter((a) => !seen.has(a.src)),
    ];
    return {
      ...work,
      galeria: combined.length > 0 ? combined : existingGaleria,
    };
  });

  // Agrupar todas las demás carpetas bajo /assets/brands/<slug>/... automáticamente
  const autoGalleries = [];
  getAllBrandFolderKeys(brand.slug).forEach((folderKey) => {
    if (mappedFolders.has(folderKey)) return;
    let files = getImagesInFolder(folderKey);
    if (folderKey === rootFolder) {
      files = files.filter((f) => !/\/(logo|portada)\.(png|jpe?g|webp)$/i.test(f));
    }
    if (!files.length) return;

    const rel = folderKey.slice(rootFolder.length).replace(/\/+$/, '');
    const title = rel
      ? rel
          .split('/')
          .map((seg) => formatFolderLabel(seg))
          .join(' / ')
      : 'PIEZAS GENERALES';

    autoGalleries.push({
      id: (rel || 'general').replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
      title,
      folder: folderKey,
      items: files.map((src) => ({
        src,
        ratio: 'auto',
        label: formatFileTitle(src).toUpperCase(),
        alt: `${brand.name} — ${title} — ${formatFileTitle(src)}`,
      })),
    });
  });

  return {
    ...brand,
    logo: autoLogo,
    heroMedia,
    trabajos,
    autoGalleries,
  };
}

function resolveBrandManual(brand) {
  const prefix = `/assets/brands/${brand.slug}/`;
  const plates = [];
  const videos = [];
  getAllBrandFolderKeys(brand.slug).forEach((folderKey) => {
    getImagesInFolder(folderKey).forEach((src) => {
      plates.push({
        src,
        alt: `${brand.name} — ${formatFileTitle(src)}`,
      });
    });
    getVideosInFolder(folderKey).forEach((src) => {
      videos.push({
        src,
        alt: `${brand.name} — ${formatFileTitle(src)}`,
      });
    });
  });

  return {
    ...brand,
    plates,
    videos,
    carpeta: brand.carpeta || prefix,
  };
}

export function resolveBrandWithAutoMedia(brand) {
  if (!brand) return brand;
  if (brand.layout === 'agency-case' || brand.layout === 'institution-case') {
    return resolveAgencyCaseBrand(brand);
  }
  if (brand.layout === 'brand-manual') {
    return resolveBrandManual(brand);
  }
  return resolveStandardBrand(brand);
}

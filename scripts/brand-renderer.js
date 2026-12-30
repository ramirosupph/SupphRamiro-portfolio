/* ==========================================================================
   RAMIRO SUPPH® — Renderizador modular de páginas internas por marca (Fase 3)
   Genera composiciones diferenciadas para cada marca sin duplicar código.
   ========================================================================== */

import { resolveBrandWithAutoMedia } from './media-loader.js';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBrandLogo(brand) {
  if (brand.logo) {
    return `<img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.name)}" class="brand-official-logo" />`;
  }
  return brand.logoSvg;
}

function getUniqueDisciplines(brand) {
  const seen = new Set();
  const list = [];
  (brand.trabajos || []).forEach((item) => {
    if (item.disciplina && !seen.has(item.disciplina)) {
      seen.add(item.disciplina);
      list.push(item.disciplina);
    }
  });
  return list;
}

function renderMediaFigure(media, brandName, workName, kind = 'image') {
  const ratio = media.ratio || '16/9';
  const isAutoRatio = ratio === 'auto';
  const ratioClass = isAutoRatio ? 'media-card--auto-ratio' : `ratio-${ratio.replace('/', '-')}`;
  const label = escapeHtml(media.label || media.titulo || 'PIEZA VISUAL');
  const hint = escapeHtml(media.hint || '');

  if (kind === 'video') {
    if (media.embedUrl) {
      return `
        <figure class="media-card media-card--video ${ratioClass}">
          <div class="media-card__frame">
            <iframe
              src="${escapeHtml(media.embedUrl)}"
              title="${label}"
              loading="lazy"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <figcaption class="media-card__caption">
            <span>${label}</span>
            <span>${escapeHtml(ratio.replace('/', ':'))}</span>
          </figcaption>
        </figure>
      `;
    }

    if (media.src) {
      return `
        <figure class="media-card media-card--video ${ratioClass}">
          <div class="media-card__frame">
            <video
              controls
              playsinline
              preload="metadata"
              ${media.poster ? `poster="${escapeHtml(media.poster)}"` : ''}
            >
              <source src="${escapeHtml(media.src)}" type="video/mp4" />
            </video>
          </div>
          <figcaption class="media-card__caption">
            <span>${label}</span>
            <span>${escapeHtml(ratio.replace('/', ':'))}</span>
          </figcaption>
        </figure>
      `;
    }

    return `
      <figure class="media-card media-card--video media-card--placeholder proj-reveal ${ratioClass}">
        <button
          type="button"
          class="media-placeholder-btn"
          data-media-preview="video"
          data-media-title="${label}"
          data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
          data-media-hint="${hint}"
          data-media-ratio="${escapeHtml(ratio.replace('/', ':'))}"
        >
          <span class="media-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
          <span class="media-play-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19" /></svg>
          </span>
          <span class="media-tag">VIDEO // ${escapeHtml(ratio.replace('/', ':'))}</span>
          <span class="media-title">${label}</span>
          <span class="media-hint">${hint}</span>
        </button>
      </figure>
    `;
  }

  // Imagen real o placeholder editorial elegante
  if (media.src) {
    return `
      <figure class="media-card media-card--image proj-reveal ${ratioClass}">
        <button
          type="button"
          class="media-img-trigger"
          data-media-preview="image"
          data-media-src="${escapeHtml(media.src)}"
          data-media-title="${label}"
          data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
        >
          <img src="${escapeHtml(media.src)}" alt="${label}" loading="lazy" decoding="async" />
        </button>
        <figcaption class="media-card__caption">
          <span>${label}</span>
          <span>${escapeHtml(ratio.replace('/', ':'))}</span>
        </figcaption>
      </figure>
    `;
  }

  return `
    <figure class="media-card media-card--image media-card--placeholder proj-reveal ${ratioClass}">
      <button
        type="button"
        class="media-placeholder-btn"
        data-media-preview="placeholder"
        data-media-title="${label}"
        data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
        data-media-hint="${hint}"
        data-media-ratio="${escapeHtml(ratio.replace('/', ':'))}"
      >
        <span class="media-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
        <span class="media-tag">IMAGEN // ${escapeHtml(ratio.replace('/', ':'))}</span>
        <span class="media-title">${label}</span>
        <span class="media-hint">${hint}</span>
      </button>
    </figure>
  `;
}

function renderHeroPresentation(brand, disciplines) {
  const heroMediaHtml = renderMediaFigure(
    brand.heroMedia,
    brand.name,
    'Presentación visual',
    brand.heroMedia?.type === 'video' ? 'video' : 'image'
  );

  const disciplinesBadges = disciplines
    .map((d) => `<span class="brand-disc-tag">${escapeHtml(d)}</span>`)
    .join('');

  const topMeta = `
    <div class="proj-hero__meta">
      <span class="proj-route">/proyectos/${escapeHtml(brand.slug)}</span>
    </div>
  `;

  // Composición 1: Cinematic Reel (FAITH STUDIO) — Reel 21:9 protagonista arriba
  if (brand.layout === 'cinematic-reel') {
    return `
      <section class="proj-hero proj-hero--cinematic" id="projOverview">
        ${topMeta}
        <div class="proj-hero__cinema-frame">${heroMediaHtml}</div>
        <div class="proj-hero__cinema-copy">
          <div class="proj-hero__identity">
            <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
            <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          </div>
          <div class="proj-hero__intro-col">
            <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
        </div>
      </section>
    `;
  }

  // Composición 2: Campaign Poster (CAPITANO AGENCY) — Banda bermellón de alto impacto
  if (brand.layout === 'campaign-poster') {
    return `
      <section class="proj-hero proj-hero--poster" id="projOverview">
        ${topMeta}
        <div class="proj-poster-banner">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
        </div>
        <div class="proj-poster-lower">
          <div class="proj-poster-intro">
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
          <div class="proj-poster-media">${heroMediaHtml}</div>
        </div>
      </section>
    `;
  }

  // Composición 3: Kinetic Studio (PLUXI) — Encabezado centrado + marco ancho dinámico
  if (brand.layout === 'kinetic-studio') {
    return `
      <section class="proj-hero proj-hero--kinetic" id="projOverview">
        ${topMeta}
        <div class="proj-kinetic-head">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
          <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
          <div class="brand-disc-list">${disciplinesBadges}</div>
        </div>
        <div class="proj-kinetic-media">${heroMediaHtml}</div>
      </section>
    `;
  }

  // Composición 4: Lab Archive (ESCUELA DA VINCI) — Índice monumental + columna experimental
  if (brand.layout === 'lab-archive') {
    return `
      <section class="proj-hero proj-hero--lab" id="projOverview">
        ${topMeta}
        <div class="proj-lab-grid">
          <div class="proj-lab-num" aria-hidden="true">${escapeHtml(brand.index)}</div>
          <div class="proj-lab-main">
            <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
            <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
            <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
          <div class="proj-lab-media">${heroMediaHtml}</div>
        </div>
      </section>
    `;
  }

  // Composiciones 5, 6 y 7: editorial-split (MACABI), gallery-light (PUEY), tech-blueprint (TECNOLOGÍA M)
  // Cada una se estiliza con proporciones, superficies y detalles propios vía [data-layout]
  return `
    <section class="proj-hero proj-hero--split" id="projOverview">
      ${topMeta}
      <div class="proj-split-grid">
        <div class="proj-split-copy">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
          <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
          <div class="brand-disc-list">${disciplinesBadges}</div>
        </div>
        <div class="proj-split-media">${heroMediaHtml}</div>
      </div>
    </section>
  `;
}

function renderWorkArticle(brand, work, index, totalWorks) {
  const hasGallery = Array.isArray(work.galeria) && work.galeria.length > 0;
  const hasVideos = Array.isArray(work.videos) && work.videos.length > 0;
  const hasDeliverables = Array.isArray(work.piezasFinales) && work.piezasFinales.length > 0;

  const galleryGridClass =
    work.galeria?.length === 1
      ? 'work-gallery--single'
      : work.galeria?.length === 2
        ? 'work-gallery--duo'
        : 'work-gallery--trio';

  const galleryHtml = hasGallery
    ? `
      <div class="work-media-block">
        <div class="work-media-head">
          <span>GALERÍA DE IMÁGENES</span>
          <span>${String(work.galeria.length).padStart(2, '0')} PIEZAS</span>
        </div>
        <div class="work-gallery ${galleryGridClass}">
          ${work.galeria.map((img) => renderMediaFigure(img, brand.name, work.nombre, 'image')).join('')}
        </div>
      </div>
    `
    : '';

  const videosHtml = hasVideos
    ? `
      <div class="work-media-block">
        <div class="work-media-head">
          <span>VIDEOS Y ANIMACIÓN</span>
          <span>${String(work.videos.length).padStart(2, '0')} VIDEOS</span>
        </div>
        <div class="work-videos ${work.videos.length === 1 ? 'work-videos--single' : 'work-videos--multi'}">
          ${work.videos.map((vid) => renderMediaFigure(vid, brand.name, work.nombre, 'video')).join('')}
        </div>
      </div>
    `
    : '';

  const deliverablesHtml = hasDeliverables
    ? `
      <div class="work-deliverables">
        <span class="work-detail-label">PIEZAS FINALES</span>
        <ul class="work-deliverables__list">
          ${work.piezasFinales.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  const prevWork = index > 0 ? brand.trabajos[index - 1] : null;
  const nextWork = index < totalWorks - 1 ? brand.trabajos[index + 1] : null;

  return `
    <article
      class="work-case proj-reveal"
      id="work-${escapeHtml(work.id)}"
      data-work-id="${escapeHtml(work.id)}"
      data-discipline="${escapeHtml(work.disciplina)}"
    >
      <header class="work-case__header">
        <div class="work-case__meta">
          <span class="work-case__num">${escapeHtml(work.numero)}</span>
          <span class="work-case__discipline">${escapeHtml(work.disciplina)}</span>
        </div>
        <h3 class="work-case__title">${escapeHtml(work.nombre)}</h3>
      </header>

      <div class="work-case__story">
        <div class="work-story-item">
          <span class="work-detail-label">CONTEXTO</span>
          <p>${escapeHtml(work.contexto)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">OBJETIVO</span>
          <p>${escapeHtml(work.objetivo)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">CONCEPTO CREATIVO</span>
          <p>${escapeHtml(work.conceptoCreativo)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">DESARROLLO</span>
          <p>${escapeHtml(work.desarrollo)}</p>
        </div>
      </div>

      ${deliverablesHtml}
      ${galleryHtml}
      ${videosHtml}

      ${
        totalWorks > 1
          ? `
        <div class="work-case__nav">
          ${
            prevWork
              ? `<button type="button" class="work-step-btn" data-jump-work="${escapeHtml(prevWork.id)}">← ${escapeHtml(prevWork.numero)} ${escapeHtml(prevWork.nombre)}</button>`
              : `<span></span>`
          }
          ${
            nextWork
              ? `<button type="button" class="work-step-btn work-step-btn--next" data-jump-work="${escapeHtml(nextWork.id)}">${escapeHtml(nextWork.numero)} ${escapeHtml(nextWork.nombre)} →</button>`
              : `<span></span>`
          }
        </div>
      `
          : ''
      }
    </article>
  `;
}

function renderBrandContactSheet(brand) {
  const items = [];
  (brand.trabajos || []).forEach((work) => {
    (work.galeria || []).forEach((img) => {
      items.push({ kind: 'image', media: img, workName: work.nombre, disciplina: work.disciplina });
    });
    (work.videos || []).forEach((vid) => {
      items.push({ kind: 'video', media: vid, workName: work.nombre, disciplina: work.disciplina });
    });
  });

  const autoGalleries = Array.isArray(brand.autoGalleries) ? brand.autoGalleries : [];
  const autoCount = autoGalleries.reduce((sum, g) => sum + (g.items?.length || 0), 0);
  const totalCount = items.length + autoCount;

  if (!totalCount) return '';

  const autoGalleriesHtml = autoGalleries.length
    ? `
      <div class="auto-galleries-stack">
        ${autoGalleries
          .map((group) => {
            const isCarousel = /carrusel/i.test(`${group.id || ''} ${group.title || ''}`);
            const gridModClass = isCarousel
              ? 'agency-media-grid--single'
              : 'agency-media-grid--duo-mobile';
            return `
            <div class="auto-gallery-group" data-folder-group="${escapeHtml(group.folder)}">
              <div class="auto-gallery-group__head">
                <h4 class="auto-gallery-group__title">${escapeHtml(group.title)}</h4>
                <span class="auto-gallery-group__count">${String(group.items.length).padStart(2, '0')} PIEZAS</span>
              </div>
              <div class="agency-media-grid ${gridModClass}">
                ${group.items
                  .map(
                    (item) => `
                  <figure class="agency-media">
                    <button
                      type="button"
                      class="agency-media__trigger"
                      data-media-preview="image"
                      data-media-src="${escapeHtml(item.src)}"
                      data-media-title="${escapeHtml(item.label)}"
                      data-media-sub="${escapeHtml(brand.name)} · ${escapeHtml(group.title)}"
                    >
                      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" />
                    </button>
                    <figcaption class="agency-media__caption">${escapeHtml(item.label)}</figcaption>
                  </figure>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `
    : '';

  return `
    <section class="proj-gallery-overview" id="projGallery" aria-label="Galería general de ${escapeHtml(brand.name)}">
      <div class="proj-section-label">
        <span>03 // GALERÍA DE TRABAJOS</span>
        <span>${String(totalCount).padStart(2, '0')} ARCHIVOS</span>
      </div>
      ${autoGalleriesHtml}
      ${
        items.length
          ? `
        <div class="contact-sheet-grid">
          ${items
            .map(
              (entry, i) => `
              <div class="contact-sheet-item ${i === 0 ? 'contact-sheet-item--lead' : ''}">
                ${renderMediaFigure(entry.media, brand.name, entry.workName, entry.kind)}
              </div>
            `
            )
            .join('')}
        </div>
      `
          : ''
      }
    </section>
  `;
}

function renderSocialIconSvg(kind) {
  if (kind === 'instagram') {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
  }
  if (kind === 'linkedin') {
    return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5A2 2 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.75 18.69 8.23 16.36 8.23C14.48 8.23 13.64 9.26 13.17 9.99V8.5H9.8C9.84 9.48 9.8 19.5 9.8 19.5H13.17V13.36C13.17 13.03 13.2 12.7 13.3 12.46C13.56 11.8 14.16 11.12 15.17 11.12C16.49 11.12 17.06 12.13 17.06 13.61V19.5H20.44V13.02Z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19"/></svg>`;
}

function renderAgencyCategoryMedia(category, clientName, unitTitle) {
  if (category.embedUrl) {
    return `
      <div class="live-embed-frame">
        <div class="live-embed-frame__bar">
          <span class="live-embed-frame__dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="live-embed-frame__url">${escapeHtml(category.embedUrl)}</span>
        </div>
        <iframe
          src="${escapeHtml(category.embedUrl)}"
          title="${escapeHtml(clientName)}"
          class="live-embed-frame__iframe"
          loading="lazy"
          allow="autoplay; fullscreen; clipboard-write"
        ></iframe>
      </div>
    `;
  }

  const items = Array.isArray(category.items) ? category.items : [];
  const subLabel = unitTitle ? `${clientName} · ${unitTitle}` : clientName;
  const isVideo = category.mediaType === 'video';

  if (!items.length) {
    return `
      <div class="agency-empty-slot">
        <p class="agency-empty-slot__title">Espacio preparado para incorporar ${isVideo ? 'videos' : 'piezas'} de ${escapeHtml((unitTitle || category.nombre).toLowerCase())}</p>
        <p class="agency-empty-slot__path">Carpeta asignada: <span>${escapeHtml(category.carpeta || '')}</span></p>
      </div>
    `;
  }

  if (category.displayMode === 'paired' && items.length) {
    // Emparejar diseño (izquierda) con su mockup correspondiente (derecha):
    // Médico (2 -> 1), Mascotas (3 -> 4), Bici (6 -> 5)
    const findByNum = (num) =>
      items.find((it) => new RegExp(`/${num}\\.(png|jpe?g|webp)$`, 'i').test(typeof it === 'string' ? it : it.src));
    const ordered = [
      findByNum(2),
      findByNum(1),
      findByNum(3),
      findByNum(4),
      findByNum(6),
      findByNum(5),
    ].filter(Boolean);
    const displayItems = ordered.length === items.length ? ordered : items;

    return `
      <div class="agency-media-grid agency-media-grid--paired">
        ${displayItems
          .map((item, idx) => {
            const src = typeof item === 'string' ? item : item.src;
            const alt =
              (typeof item === 'object' && (item.alt || item.label)) ||
              `${clientName} — ${category.nombre} ${idx + 1}`;
            return `
              <figure class="agency-media">
                <button
                  type="button"
                  class="agency-media__trigger"
                  data-media-preview="image"
                  data-media-src="${escapeHtml(src)}"
                  data-media-title="${escapeHtml(alt)}"
                  data-media-sub="${escapeHtml(subLabel)} · ${escapeHtml(category.nombre)}"
                >
                  <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />
                </button>
              </figure>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (category.displayMode === 'slider' && items.length) {
    return `
      <div class="agency-slider" data-agency-slider data-slider-index="0" data-slider-total="${items.length}">
        <div class="agency-slider__viewport">
          <div class="agency-slider__track">
            ${items
              .map((item, idx) => {
                const src = typeof item === 'string' ? item : item.src;
                const alt =
                  (typeof item === 'object' && (item.alt || item.label)) ||
                  `${clientName} — ${category.nombre} ${idx + 1}`;
                return `
                  <div class="agency-slider__slide">
                    <button
                      type="button"
                      class="agency-media__trigger"
                      data-media-preview="image"
                      data-media-src="${escapeHtml(src)}"
                      data-media-title="${escapeHtml(alt)}"
                      data-media-sub="${escapeHtml(subLabel)} · ${escapeHtml(category.nombre)}"
                    >
                      <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
          ${
            items.length > 1
              ? `
            <button type="button" class="agency-slider__arrow agency-slider__arrow--prev" data-slider-dir="-1" aria-label="Imagen anterior">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <button type="button" class="agency-slider__arrow agency-slider__arrow--next" data-slider-dir="1" aria-label="Imagen siguiente">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          `
              : ''
          }
        </div>
        ${
          items.length > 1
            ? `<div class="agency-slider__counter"><span data-slider-current>01</span> / ${String(items.length).padStart(2, '0')}</div>`
            : ''
        }
      </div>
    `;
  }

  if (isVideo) {
    const gridClass =
      category.displayMode === 'motions-grid'
        ? 'agency-media-grid agency-media-grid--videos agency-media-grid--motions'
        : 'agency-media-grid agency-media-grid--videos';
    return `
      <div class="${gridClass}">
        ${items
          .map((item, idx) => {
            const src = typeof item === 'string' ? item : item.src;
            const alt =
              (typeof item === 'object' && (item.alt || item.label)) ||
              `${clientName} — ${category.nombre} ${idx + 1}`;
            return `
              <figure class="agency-media agency-video">
                <button
                  type="button"
                  class="agency-video__trigger"
                  data-media-preview="video-file"
                  data-media-src="${escapeHtml(src)}"
                  data-media-title="${escapeHtml(alt)}"
                  data-media-sub="${escapeHtml(subLabel)} · ${escapeHtml(category.nombre)}"
                >
                  <video src="${escapeHtml(src)}#t=0.1" muted playsinline preload="metadata"></video>
                  <span class="agency-video__play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19" /></svg>
                  </span>
                </button>
                ${category.hideCaptions ? '' : `<figcaption class="agency-media__caption">${escapeHtml(alt)}</figcaption>`}
              </figure>
            `;
          })
          .join('')}
      </div>
    `;
  }

  const isSingleWidth =
    category.displayMode === 'single' ||
    /carrusel/i.test(`${category.id || ''} ${category.nombre || ''} ${category.carpeta || ''}`);
  const gridModClass =
    category.displayMode === 'logos-trio'
      ? 'agency-media-grid--logos-trio'
      : category.displayMode === 'duo-equal'
        ? 'agency-media-grid--duo-equal'
        : category.displayMode === 'posts-plus-carousel'
          ? 'agency-media-grid--posts-carousel'
          : isSingleWidth
            ? 'agency-media-grid--single'
            : 'agency-media-grid--duo-mobile';

  const orderedItems =
    category.displayMode === 'posts-plus-carousel'
      ? [
          ...items.filter((it) => !/carru/i.test(typeof it === 'string' ? it : it.src)),
          ...items.filter((it) => /carru/i.test(typeof it === 'string' ? it : it.src)),
        ]
      : items;

  return `
    <div class="agency-media-grid ${gridModClass}">
      ${orderedItems
        .map((item, idx) => {
          const src = typeof item === 'string' ? item : item.src;
          const previewSrc = (typeof item === 'object' && item.previewSrc) || src;
          const alt =
            (typeof item === 'object' && (item.alt || item.label)) ||
            `${clientName} — ${category.nombre} ${idx + 1}`;
          let topLabel = '';
          if (category.displayMode === 'duo-equal') {
            if (/original/i.test(src)) topLabel = 'IMAGEN ORIGINAL';
            else if (/ilustraci/i.test(src)) topLabel = 'ILUSTRACIÓN PROPIA';
          }
          return `
            <figure class="agency-media">
              ${topLabel ? `<span class="agency-media__eyebrow">${topLabel}</span>` : ''}
              <button
                type="button"
                class="agency-media__trigger"
                data-media-preview="image"
                data-media-src="${escapeHtml(previewSrc)}"
                data-media-title="${escapeHtml(alt)}"
                data-media-sub="${escapeHtml(subLabel)} · ${escapeHtml(category.nombre)}"
              >
                <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />
              </button>
              ${
                typeof item === 'object' && item.caption
                  ? `<figcaption class="agency-media__caption">${escapeHtml(item.caption)}</figcaption>`
                  : ''
              }
            </figure>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderAgencyUnit(unit, clientName) {
  const categorias = Array.isArray(unit.categorias) ? unit.categorias : [];
  const unitHeading = unit.titulo
    ? `
      <div class="agency-unit__head">
        ${unit.codigo ? `<span class="agency-unit__code">${escapeHtml(unit.codigo)}</span>` : ''}
        <div class="agency-unit__titles">
          <h4 class="agency-unit__title">${escapeHtml(unit.titulo)}</h4>
          ${unit.descripcion ? `<p class="agency-unit__desc">${escapeHtml(unit.descripcion)}</p>` : ''}
        </div>
      </div>
    `
    : '';

  const showTabs = categorias.length > 1 || (!unit.titulo && Boolean(clientName));
  const tabsHtml = showTabs
    ? `
    <div class="agency-tabs" role="tablist" aria-label="Categorías de ${escapeHtml(unit.titulo || clientName)}">
      ${categorias
        .map(
          (cat, i) => `
          <button
            type="button"
            class="agency-tab ${i === 0 ? 'is-active' : ''}"
            role="tab"
            aria-selected="${i === 0 ? 'true' : 'false'}"
            data-agency-tab="${escapeHtml(unit.id)}:${escapeHtml(cat.id)}"
          >
            ${escapeHtml(cat.nombre)}
          </button>
        `
        )
        .join('')}
    </div>
  `
    : '';

  const panelsHtml = `
    <div class="agency-panels">
      ${categorias
        .map(
          (cat, i) => `
          <div
            class="agency-panel ${i === 0 ? 'is-active' : ''}"
            role="tabpanel"
            aria-hidden="${i === 0 ? 'false' : 'true'}"
            data-agency-panel="${escapeHtml(unit.id)}:${escapeHtml(cat.id)}"
          >
            ${cat.descripcion ? `<p class="agency-panel__desc">${escapeHtml(cat.descripcion)}</p>` : ''}
            ${renderAgencyCategoryMedia(cat, clientName, unit.titulo)}
          </div>
        `
        )
        .join('')}
    </div>
  `;

  return `
    <div class="agency-unit" id="${escapeHtml(unit.id)}">
      ${unitHeading}
      ${tabsHtml}
      ${panelsHtml}
    </div>
  `;
}

function renderAgencyCaseHtml(brand, adjacent) {
  const clientes = Array.isArray(brand.clientes) ? brand.clientes : [];
  const socials = Array.isArray(brand.socials) ? brand.socials : [];

  const logoHtml = brand.caseLogo
    ? `<img src="${escapeHtml(brand.caseLogo)}" alt="${escapeHtml(brand.name)}" class="agency-hero__logo-img ${brand.slug === 'landings-tesis' ? 'agency-hero__logo-img--compact' : ''} ${brand.slug === 'academia-sumeria' ? 'agency-hero__logo-img--large' : ''}" />`
    : renderBrandLogo(brand);

  const clientNavHtml = clientes
    .map(
      (cli, idx) =>
        brand.clientSwitchMode
          ? `
      <button type="button" class="agency-client-tab ${idx === 0 ? 'is-active' : ''}" data-client-switch="${escapeHtml(cli.id)}">
        ${cli.logo ? `<img src="${escapeHtml(cli.logo)}" alt="" class="agency-client-tab__logo" loading="lazy" decoding="async" />` : ''}
        <span class="agency-client-tab__name">${escapeHtml(cli.nombre)}</span>
      </button>
    `
          : `
      <button type="button" class="agency-index-link" data-project-jump="client-${escapeHtml(cli.id)}">
        ${brand.hideNumbers ? '' : `<span class="agency-index-link__num">${String(idx + 1).padStart(2, '0')}</span>`}
        <span>${escapeHtml(cli.nombre)}</span>
      </button>
    `
    )
    .join('');

  return `
    <div class="brand-experience agency-case" data-layout="agency-case">
      <!-- BLOQUE 1 — INTRODUCCIÓN A PLUXI -->
      <section class="agency-hero" id="projOverview">
        <div class="agency-hero__top">
          <span class="agency-route">/proyectos/${escapeHtml(brand.slug)}</span>
        </div>

        <div class="agency-hero__main ${brand.phoneMockup ? 'agency-hero__main--with-phone' : ''}">
          <div class="agency-hero__identity">
            <div class="agency-hero__logo">${logoHtml}</div>
            ${brand.hideHeroTitle ? '' : `<h2 class="agency-hero__title ${brand.name && brand.name.length > 11 ? 'agency-hero__title--compact' : ''}" id="projectTitle">${brand.titleHtml || escapeHtml(brand.name)}</h2>`}
            <p class="agency-hero__sub">${escapeHtml(brand.context)}</p>
            ${
              Array.isArray(brand.heroPalette) && brand.heroPalette.length
                ? `
              <div class="agency-hero__palette-box" aria-label="Paleta de colores de ${escapeHtml(brand.name)}">
                ${brand.heroPalette
                  .map(
                    (c) =>
                      `<div class="agency-hero__palette-card ${c.flat ? 'is-flat' : 'is-tall'} ${c.darkText ? 'is-dark-text' : ''}" style="background-color: ${escapeHtml(c.hex)};" title="${escapeHtml(c.name || c.hex)} — ${escapeHtml(c.hex)}"><span>${escapeHtml(c.hex)}</span></div>`
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>

          <div class="agency-hero__details">
            <div class="agency-role">
              <span class="agency-detail-label">${escapeHtml(brand.roleLabel || 'MI ROL EN LA AGENCIA')}</span>
              <span class="agency-role__value">${escapeHtml(brand.role || 'DISEÑADOR GRÁFICO')}</span>
            </div>

            <p class="agency-hero__intro">${escapeHtml(brand.intro)}</p>
            ${
              brand.introSecondaryHtml
                ? `<p class="agency-hero__intro">${brand.introSecondaryHtml}</p>`
                : brand.introSecondary
                  ? `<p class="agency-hero__intro">${escapeHtml(brand.introSecondary)}</p>`
                  : ''
            }
            ${
              brand.introNote
                ? `<p class="agency-hero__note">${escapeHtml(brand.introNote)}</p>`
                : ''
            }

            ${
              socials.length
                ? `
              <div class="agency-socials" aria-label="Redes sociales y sitio web de ${escapeHtml(brand.name)}">
                ${socials
                  .map(
                    (soc) => `
                    <a
                      href="${escapeHtml(soc.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="agency-social-link"
                    >
                      ${renderSocialIconSvg(soc.kind)}
                      <span>${escapeHtml(soc.label)}</span>
                    </a>
                  `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
          ${
            brand.phoneMockup
              ? `
            <div class="agency-hero__phone">
              <div class="phone-mockup">
                <div class="phone-mockup__notch" aria-hidden="true"></div>
                <div class="phone-mockup__screen">
                  <img src="${escapeHtml(brand.phoneMockup)}" alt="Instagram de ${escapeHtml(brand.name)}" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          `
              : ''
          }
        </div>

        ${
          clientes.some((c) => c.nombre)
            ? `
        <nav class="agency-client-index ${brand.clientSwitchMode ? 'agency-client-index--cards' : ''}" aria-label="Secciones de ${escapeHtml(brand.name)}">
          ${brand.hideClientsBadge ? '' : `<span class="agency-client-index__badge">${escapeHtml(brand.indexLabel || 'CLIENTES')}:</span>`}
          <div class="agency-client-index__links ${brand.clientSwitchMode ? 'agency-client-index__links--cards' : ''}">
            ${clientNavHtml}
          </div>
        </nav>
        `
            : ''
        }
      </section>

      <!-- BLOQUES 2, 3 Y 4 — PAMPERO CATAMARCA, REHAU, CITA -->
      <div class="agency-clients" id="projWorks">
        ${clientes
          .map((client, idx) => {
            const embedUrl = (client.unidades || [])
              .flatMap((u) => u.categorias || [])
              .find((c) => c.embedUrl)?.embedUrl;
            return `
            <section class="agency-client" id="client-${escapeHtml(client.id)}" data-client-panel="${escapeHtml(client.id)}" ${brand.clientSwitchMode && idx !== 0 ? 'hidden' : ''} aria-labelledby="clientTitle-${escapeHtml(client.id)}">
              ${
                client.nombre || client.logo
                  ? `
              <header class="agency-client__header ${client.logo ? 'agency-client__header--with-logo' : ''}">
                <div class="agency-client__header-copy">
                  <div class="agency-client__meta">
                    ${brand.hideNumbers ? '' : `<span class="agency-client__index">${String(idx + 1).padStart(2, '0')}</span>`}
                    <span class="agency-client__sub">${escapeHtml(client.subtitulo || '')}</span>
                  </div>
                  ${
                    Array.isArray(client.palette) && client.palette.length
                      ? `
                    <div class="agency-client__palette" aria-label="Paleta de colores de ${escapeHtml(client.nombre)}">
                      ${client.palette
                        .map(
                          (hex) =>
                            `<span class="agency-palette-swatch" style="background-color: ${escapeHtml(hex)};" title="${escapeHtml(hex)}"></span>`
                        )
                        .join('')}
                    </div>
                  `
                      : ''
                  }
                  <div class="agency-client__title-row">
                    <h3 class="agency-client__title" id="clientTitle-${escapeHtml(client.id)}">${escapeHtml(client.nombre)}</h3>
                    ${
                      embedUrl
                        ? `<a href="${escapeHtml(embedUrl)}" target="_blank" rel="noopener noreferrer" class="agency-client__ext-btn">ABRIR EN OTRA PESTAÑA</a>`
                        : ''
                    }
                  </div>
                  ${client.descripcion ? `<p class="agency-client__desc">${escapeHtml(client.descripcion)}</p>` : ''}
                </div>
                ${
                  client.logo
                    ? `<div class="agency-client__logo"><img src="${escapeHtml(client.logo)}" alt="Logo ${escapeHtml(client.nombre)}" loading="lazy" decoding="async" /></div>`
                    : ''
                }
              </header>
              `
                  : ''
              }

              <div class="agency-client__units">
                ${(client.unidades || []).map((unit) => renderAgencyUnit(unit, client.nombre)).join('')}
              </div>
            </section>
          `;
          })
          .join('')}
      </div>

      <!-- NAVEGACIÓN FINAL ENTRE MARCAS -->
      <section class="proj-switcher" id="projSwitcher" aria-label="Navegar a otra marca">
        <div class="proj-section-label">
          <span>SIGUIENTE MARCA</span>
        </div>

        <div class="proj-switcher__grid">
          <button type="button" class="proj-switch-card" data-switch-brand="${escapeHtml(adjacent.prev.slug)}" data-switch-dir="-1">
            <span class="proj-switch-card__dir">← ANTERIOR</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.prev.name)}</span>
          </button>

          <button type="button" class="proj-switch-card proj-switch-card--next" data-switch-brand="${escapeHtml(adjacent.next.slug)}" data-switch-dir="1">
            <span class="proj-switch-card__dir">SIGUIENTE →</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.next.name)}</span>
          </button>
        </div>

        <div class="proj-switcher__return">
          <button type="button" class="btn-editorial btn-editorial--light" data-close-project>
            <span>VOLVER AL PORTAFOLIO</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderBrandManualHtml(brand, adjacent) {
  const plates = Array.isArray(brand.plates) ? brand.plates : [];
  const videos = Array.isArray(brand.videos) ? brand.videos : [];
  const socials = Array.isArray(brand.socials) ? brand.socials : [];

  const videosHtml = videos.length
    ? `
      <div class="manual-videos">
        ${videos
          .map(
            (vid) => `
          <div class="manual-video-row">
            <div class="tablet-mockup">
              <div class="tablet-mockup__screen">
                <video src="${escapeHtml(vid.src)}" controls playsinline preload="metadata"></video>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `
    : '';

  const renderPlateHtml = (plate) => `
    <figure class="manual-plate">
      <button
        type="button"
        class="agency-media__trigger"
        data-media-preview="image"
        data-media-src="${escapeHtml(plate.src)}"
        data-media-title="${escapeHtml(plate.alt)}"
        data-media-sub="${escapeHtml(brand.name)} · MANUAL DE MARCA"
      >
        <img src="${escapeHtml(plate.src)}" alt="${escapeHtml(plate.alt)}" loading="lazy" decoding="async" />
      </button>
    </figure>
  `;

  let manualGridInner = '';
  if (brand.slug === 'tecnologia-m' && plates.length >= 3) {
    const trioPlates = plates.filter((p) => /\/(14|15|16)\.(png|jpe?g|webp)$/i.test(p.src));
    const stackPlates = plates.filter((p) => !/\/(14|15|16)\.(png|jpe?g|webp)$/i.test(p.src));
    manualGridInner = `
      ${stackPlates.map(renderPlateHtml).join('')}
      ${trioPlates.length ? `<div class="manual-trio">${trioPlates.map(renderPlateHtml).join('')}</div>` : ''}
    `;
  } else {
    manualGridInner = plates.map(renderPlateHtml).join('');
  }

  const manualBodyHtml = plates.length
    ? `<div class="manual-grid">${manualGridInner}</div>`
    : `
      <div class="agency-empty-slot">
        <p class="agency-empty-slot__title">Manual de marca preparado para incorporar las láminas originales</p>
        <p class="agency-empty-slot__path">Carpeta asignada: <span>${escapeHtml(brand.carpeta || '/assets/brands/faith-studio/')}</span></p>
      </div>
    `;

  return `
    <div class="brand-experience brand-manual" data-layout="brand-manual">
      <section class="manual-hero" id="projOverview">
        <div class="agency-hero__top">
          <span class="agency-route">/proyectos/${escapeHtml(brand.slug)}</span>
        </div>

        <div class="manual-hero__main ${Array.isArray(brand.partnerLogos) && brand.partnerLogos.length ? 'manual-hero__main--with-logos' : ''}">
          <div class="manual-hero__body">
            <p class="manual-hero__subtitle">${escapeHtml(brand.subtitle)}</p>
            <h2 class="agency-hero__title" id="projectTitle">${brand.titleHtml || escapeHtml(brand.name)}</h2>
            <p class="manual-hero__intro">${escapeHtml(brand.intro)}</p>
            ${
              brand.toolsUsed
                ? `<p class="manual-hero__tools"><span class="manual-hero__tools-label">HERRAMIENTAS UTILIZADAS:</span> ${escapeHtml(brand.toolsUsed)}</p>`
                : ''
            }
            ${
              socials.length
                ? `
              <div class="agency-socials" aria-label="Redes sociales de ${escapeHtml(brand.name)}">
                ${socials
                  .map(
                    (soc) => `
                    <a
                      href="${escapeHtml(soc.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="agency-social-link"
                    >
                      ${renderSocialIconSvg(soc.kind)}
                      <span>${escapeHtml(soc.label)}</span>
                    </a>
                  `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
          ${
            Array.isArray(brand.partnerLogos) && brand.partnerLogos.length
              ? `
            <div class="manual-hero__logos" aria-label="Logos de ${escapeHtml(brand.name)}">
              ${brand.partnerLogos
                .map(
                  (l) =>
                    `<img src="${escapeHtml(l.src)}" alt="${escapeHtml(l.alt)}" class="manual-hero__logo-item" loading="lazy" decoding="async" />`
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>
      </section>

      <section class="manual-showcase" id="projGallery" aria-label="Manual de marca de ${escapeHtml(brand.name)}">
        <div class="proj-section-label">
          <span>${escapeHtml(brand.showcaseLabel || 'MANUAL DE MARCA')}</span>
        </div>
        ${videosHtml}
        ${manualBodyHtml}
      </section>

      <section class="proj-switcher" id="projSwitcher" aria-label="Navegar a otra marca">
        <div class="proj-section-label">
          <span>SIGUIENTE MARCA</span>
        </div>

        <div class="proj-switcher__grid">
          <button type="button" class="proj-switch-card" data-switch-brand="${escapeHtml(adjacent.prev.slug)}" data-switch-dir="-1">
            <span class="proj-switch-card__dir">← ANTERIOR</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.prev.name)}</span>
          </button>

          <button type="button" class="proj-switch-card proj-switch-card--next" data-switch-brand="${escapeHtml(adjacent.next.slug)}" data-switch-dir="1">
            <span class="proj-switch-card__dir">SIGUIENTE →</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.next.name)}</span>
          </button>
        </div>

        <div class="proj-switcher__return">
          <button type="button" class="btn-editorial btn-editorial--light" data-close-project>
            <span>VOLVER AL PORTAFOLIO</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

function renderPresentationDeckHtml(brand, adjacent) {
  return `
    <div class="brand-experience presentation-deck" data-layout="presentation-deck">
      <section class="manual-hero" id="projOverview">
        <div class="agency-hero__top">
          <span class="agency-route">/proyectos/${escapeHtml(brand.slug)}</span>
        </div>

        <div class="manual-hero__main ${brand.toolsUsed ? 'manual-hero__main--with-logos' : ''}">
          <div class="manual-hero__body">
            <p class="manual-hero__subtitle">${escapeHtml(brand.subtitle || '')}</p>
            <h2 class="agency-hero__title" id="projectTitle">${brand.titleHtml || escapeHtml(brand.name)}</h2>
            <p class="manual-hero__intro">${escapeHtml(brand.intro || '')}</p>
          </div>
          ${
            brand.toolsUsed
              ? `<div class="presentation-deck__tools">
                  <span class="manual-hero__tools-label">HERRAMIENTAS UTILIZADAS:</span>
                  <p class="manual-hero__tools">${escapeHtml(brand.toolsUsed)}</p>
                </div>`
              : ''
          }
        </div>
      </section>

      <section class="presentation-deck__showcase" id="projGallery" aria-label="Presentación ${escapeHtml(brand.name)}">
        <div class="proj-section-label">
          <span>PRESENTACIÓN INTERACTIVA · 13 LÁMINAS</span>
        </div>
        <div class="presentation-deck__stage">
          <iframe
            class="presentation-deck__iframe"
            src="${escapeHtml(brand.deckUrl)}"
            title="Presentación ${escapeHtml(brand.name)}"
            allow="autoplay; fullscreen"
            allowfullscreen
          ></iframe>
        </div>
      </section>

      <section class="proj-switcher" id="projSwitcher" aria-label="Navegar a otra marca">
        <div class="proj-section-label">
          <span>SIGUIENTE MARCA</span>
        </div>

        <div class="proj-switcher__grid">
          <button type="button" class="proj-switch-card" data-switch-brand="${escapeHtml(adjacent.prev.slug)}" data-switch-dir="-1">
            <span class="proj-switch-card__dir">← ANTERIOR</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.prev.name)}</span>
          </button>

          <button type="button" class="proj-switch-card proj-switch-card--next" data-switch-brand="${escapeHtml(adjacent.next.slug)}" data-switch-dir="1">
            <span class="proj-switch-card__dir">SIGUIENTE →</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.next.name)}</span>
          </button>
        </div>

        <div class="proj-switcher__return">
          <button type="button" class="btn-editorial btn-editorial--light" data-close-project>
            <span>VOLVER AL PORTAFOLIO</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

export function renderBrandPageHtml(rawBrand, adjacent) {
  const brand = resolveBrandWithAutoMedia(rawBrand);
  if (brand.layout === 'agency-case' || brand.layout === 'institution-case') {
    return renderAgencyCaseHtml(brand, adjacent);
  }
  if (brand.layout === 'brand-manual') {
    return renderBrandManualHtml(brand, adjacent);
  }
  if (brand.layout === 'presentation-deck') {
    return renderPresentationDeckHtml(brand, adjacent);
  }
  const disciplines = getUniqueDisciplines(brand);
  const works = brand.trabajos || [];

  const filterBarHtml =
    disciplines.length > 0
      ? `
      <div class="discipline-filter" role="tablist" aria-label="Filtrar trabajos por disciplina">
        <button type="button" class="filter-pill is-active" data-filter-discipline="ALL" role="tab" aria-selected="true">
          TODOS <span class="filter-pill__count">${works.length}</span>
        </button>
        ${disciplines
          .map((disc) => {
            const count = works.filter((w) => w.disciplina === disc).length;
            return `
              <button type="button" class="filter-pill" data-filter-discipline="${escapeHtml(disc)}" role="tab" aria-selected="false">
                ${escapeHtml(disc)} <span class="filter-pill__count">${count}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `
      : '';

  const workIndexNavHtml =
    works.length > 1
      ? `
      <nav class="work-quick-index" aria-label="Navegación entre trabajos de ${escapeHtml(brand.name)}">
        ${works
          .map(
            (w) => `
            <button type="button" class="work-index-pill" data-jump-work="${escapeHtml(w.id)}" data-discipline="${escapeHtml(w.disciplina)}">
              <span class="work-index-pill__num">${escapeHtml(w.numero)}</span>
              <span class="work-index-pill__name">${escapeHtml(w.nombre)}</span>
            </button>
          `
          )
          .join('')}
      </nav>
    `
      : '';

  return `
    <div class="brand-experience" data-layout="${escapeHtml(brand.layout)}">
      ${renderHeroPresentation(brand, disciplines)}

      <section class="proj-works-section" id="projWorks" aria-label="Proyectos de ${escapeHtml(brand.name)}">
        <div class="proj-section-label">
          <span>02 // PROYECTOS Y DISCIPLINAS</span>
          <span>${String(works.length).padStart(2, '0')} TRABAJOS</span>
        </div>

        ${filterBarHtml}
        ${workIndexNavHtml}

        <div class="works-stack" id="worksStack">
          ${works.map((work, i) => renderWorkArticle(brand, work, i, works.length)).join('')}
        </div>
      </section>

      ${renderBrandContactSheet(brand)}

      <section class="proj-switcher" id="projSwitcher" aria-label="Navegar a otra marca">
        <div class="proj-section-label">
          <span>04 // SIGUIENTE MARCA</span>
        </div>

        <div class="proj-switcher__grid">
          <button type="button" class="proj-switch-card" data-switch-brand="${escapeHtml(adjacent.prev.slug)}" data-switch-dir="-1">
            <span class="proj-switch-card__dir">← ANTERIOR</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.prev.name)}</span>
          </button>

          <button type="button" class="proj-switch-card proj-switch-card--next" data-switch-brand="${escapeHtml(adjacent.next.slug)}" data-switch-dir="1">
            <span class="proj-switch-card__dir">SIGUIENTE →</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.next.name)}</span>
          </button>
        </div>

        <div class="proj-switcher__return">
          <button type="button" class="btn-editorial btn-editorial--light" data-close-project>
            <span>VOLVER AL PORTAFOLIO</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

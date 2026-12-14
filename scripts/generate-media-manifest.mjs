import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const BRANDS_ASSET_DIR = join(ROOT_DIR, 'assets', 'brands');
const TRUSTED_LOGOS_DIR = join(ROOT_DIR, 'assets', 'trusted-logos');
const OUTPUT_FILE = join(ROOT_DIR, 'content', 'media-manifest.js');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov']);

const collator = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });

function encodeUrlPath(relPosix) {
  return (
    '/' +
    relPosix
      .split('/')
      .filter(Boolean)
      .map((seg) => encodeURIComponent(seg))
      .join('/')
  );
}

function scanDir(dir, imageManifest, videoManifest) {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    collator.compare(a.name, b.name)
  );

  const imagesInFolder = [];
  const videosInFolder = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath, imageManifest, videoManifest);
    } else if (entry.isFile()) {
      const ext = extname(entry.name).toLowerCase();
      const relPosix = relative(ROOT_DIR, fullPath).split('\\').join('/');
      if (IMAGE_EXTS.has(ext)) {
        imagesInFolder.push(encodeUrlPath(relPosix));
      } else if (VIDEO_EXTS.has(ext)) {
        videosInFolder.push(encodeUrlPath(relPosix));
      }
    }
  }

  const folderRel = relative(ROOT_DIR, dir).split('\\').join('/');
  const folderKey = `/${folderRel.replace(/\/+$/, '')}/`;

  if (imagesInFolder.length > 0) {
    imageManifest[folderKey] = imagesInFolder.sort(collator.compare);
  }
  if (videosInFolder.length > 0) {
    videoManifest[folderKey] = videosInFolder.sort(collator.compare);
  }
}

const imageManifest = {};
const videoManifest = {};

try {
  if (statSync(BRANDS_ASSET_DIR).isDirectory()) {
    scanDir(BRANDS_ASSET_DIR, imageManifest, videoManifest);
  }
} catch {
  // Si no existe la carpeta raíz todavía, se genera manifiesto vacío.
}

const sortObject = (obj) => {
  const out = {};
  for (const key of Object.keys(obj).sort(collator.compare)) {
    out[key] = obj[key];
  }
  return out;
};

const sortedImages = sortObject(imageManifest);
const sortedVideos = sortObject(videoManifest);

const trustedLogos = [];
try {
  if (statSync(TRUSTED_LOGOS_DIR).isDirectory()) {
    const entries = readdirSync(TRUSTED_LOGOS_DIR, { withFileTypes: true }).sort((a, b) =>
      collator.compare(a.name, b.name)
    );
    for (const entry of entries) {
      if (entry.isFile() && IMAGE_EXTS.has(extname(entry.name).toLowerCase())) {
        trustedLogos.push(encodeUrlPath(`assets/trusted-logos/${entry.name}`));
      }
    }
  }
} catch {
  // Carpeta opcional
}

const fileContent = `/* ==========================================================================
   MANIFIESTO AUTOMÁTICO DE IMÁGENES Y VIDEOS DEL PORTFOLIO
   Generado automáticamente al compilar (no editar manualmente).
   Imágenes: .jpg, .jpeg, .png, .webp | Videos: .mp4, .webm, .mov
   ========================================================================== */

export const MEDIA_MANIFEST = ${JSON.stringify(sortedImages, null, 2)};

export const VIDEO_MANIFEST = ${JSON.stringify(sortedVideos, null, 2)};

export const TRUSTED_LOGOS = ${JSON.stringify(trustedLogos, null, 2)};\n`;

writeFileSync(OUTPUT_FILE, fileContent, 'utf8');
console.log(
  `[media-manifest] ${Object.keys(sortedImages).length} carpetas de imágenes, ${Object.keys(sortedVideos).length} carpetas de videos -> content/media-manifest.js`
);

import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT_DIR = join(__dirname, '..');
const BRANDS_ASSET_DIR = join(ROOT_DIR, 'assets', 'brands');
const OUTPUT_FILE = join(ROOT_DIR, 'content', 'media-manifest.js');
const VALID_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const collator = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });

function scanDir(dir, manifest) {
  const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    collator.compare(a.name, b.name)
  );

  const filesInFolder = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath, manifest);
    } else if (entry.isFile()) {
      const ext = extname(entry.name).toLowerCase();
      if (VALID_EXTS.has(ext)) {
        const relPosix = relative(ROOT_DIR, fullPath).split('\\').join('/');
        filesInFolder.push(`/${relPosix}`);
      }
    }
  }

  if (filesInFolder.length > 0) {
    const folderRel = relative(ROOT_DIR, dir).split('\\').join('/');
    const folderKey = `/${folderRel.replace(/\/+$/, '')}/`;
    manifest[folderKey] = filesInFolder.sort(collator.compare);
  }
}

const manifest = {};
try {
  if (statSync(BRANDS_ASSET_DIR).isDirectory()) {
    scanDir(BRANDS_ASSET_DIR, manifest);
  }
} catch {
  // Si no existe la carpeta raíz todavía, se genera manifiesto vacío.
}

const sortedManifest = {};
for (const key of Object.keys(manifest).sort(collator.compare)) {
  sortedManifest[key] = manifest[key];
}

const fileContent = `/* ==========================================================================
   MANIFIESTO AUTOMÁTICO DE IMÁGENES DEL PORTFOLIO
   Generado automáticamente al compilar (no editar manualmente).
   Extensiones admitidas: .jpg, .jpeg, .png, .webp
   ========================================================================== */

export const MEDIA_MANIFEST = ${JSON.stringify(sortedManifest, null, 2)};\n`;

writeFileSync(OUTPUT_FILE, fileContent, 'utf8');
console.log(
  `[media-manifest] ${Object.keys(sortedManifest).length} carpetas indexadas -> content/media-manifest.js`
);

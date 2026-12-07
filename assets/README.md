# Cómo cargar tus logos, imágenes, videos y nuevos proyectos

Cada marca tiene **su propia carpeta de recursos** y **su propio archivo de contenido**, para que puedas actualizar o agregar proyectos sin tocar el código general de la web.

## 1. Carpetas de recursos por marca
Guardá tus archivos (`.svg`, `.png`, `.jpg`, `.webp`, `.mp4`) dentro de la carpeta correspondiente:

- `assets/brands/macabi/`
- `assets/brands/pluxi/`
- `assets/brands/puey/`
- `assets/brands/tecnologia-m/`
- `assets/brands/faith-studio/`
- `assets/brands/escuela-da-vinci/`
- `assets/brands/capitano-agency/`

## 2. Cómo activar un logo, foto o video
Abrí el archivo de la marca en `content/brands/<marca>.js` (por ejemplo, `content/brands/macabi.js`):

- **Logo oficial:** cambiá `logo: null` por `logo: '/assets/brands/macabi/logo.svg'` (se actualiza automáticamente tanto en la portada como dentro del proyecto).
- **Imágenes de galería:** cambiá `src: null` por `src: '/assets/brands/macabi/mi-imagen.jpg'`.
- **Videos:** podés usar un archivo local (`src: '/assets/brands/macabi/reel.mp4'`) o un enlace embebido de Vimeo/YouTube (`embedUrl: 'https://player.vimeo.com/video/...'`).

## 3. Cómo sumar un nuevo proyecto en una marca
Dentro del mismo archivo `content/brands/<marca>.js`, copiá y pegá un bloque nuevo dentro de `trabajos: [ ... ]` indicando su `disciplina`. Las categorías del filtro se muestran **automáticamente** solo cuando tienen proyectos cargados.

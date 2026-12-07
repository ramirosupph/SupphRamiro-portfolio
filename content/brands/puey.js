/* ==========================================================================
   MARCA 03 — PUEY
   Arquetipo visual: gallery-light (Interior luminoso papel editorial #F4F2EC)
   ========================================================================== */

export default {
  slug: 'puey',
  index: '03',
  name: 'PUEY',
  layout: 'gallery-light',
  context: 'Experiencia — Puey',
  intro:
    'Recorrido de trabajo visual para Puey con una aproximación limpia y editorial, combinando identidad gráfica y contenido digital pensado para destacar cada pieza con claridad y personalidad.',
  logo: null, // Ej: '/assets/brands/puey/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <polygon points="90,18 104,44 76,44" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <circle cx="90" cy="35" r="2.5" fill="currentColor" opacity="0.75" />
    </svg>
  `,
  heroMedia: {
    type: 'image',
    src: null,
    ratio: '16/9',
    label: 'PRESENTACIÓN EDITORIAL // PUEY',
    hint: '/assets/brands/puey/portada.jpg',
  },
  trabajos: [
    {
      id: 'puey-identidad',
      numero: '01',
      nombre: 'Identidad y Aplicaciones Visuales',
      disciplina: 'Identidad visual y marca',
      contexto:
        'Espacio preparado para presentar el marco del proyecto y el universo visual trabajado junto a Puey.',
      objetivo:
        'Consolidar una estética coherente y reconocible a través de recursos gráficos consistentes.',
      conceptoCreativo:
        'Espacio reservado para explicar el criterio visual, equilibrios de color y lenguaje de marca.',
      desarrollo:
        'Espacio listo para documentar aplicaciones, composiciones y piezas clave del sistema.',
      piezasFinales: [
        'Sistema de aplicaciones gráficas',
        'Composiciones visuales de marca',
      ],
      galeria: [
        { src: null, ratio: '16/10', label: 'APLICACIÓN DE MARCA 01', hint: '/assets/brands/puey/identidad-01.jpg' },
        { src: null, ratio: '16/10', label: 'APLICACIÓN DE MARCA 02', hint: '/assets/brands/puey/identidad-02.jpg' },
      ],
      videos: [],
    },
    {
      id: 'puey-redes',
      numero: '02',
      nombre: 'Dirección Visual para Redes Sociales',
      disciplina: 'Redes sociales',
      contexto:
        'Espacio listo para incorporar el contexto de los contenidos diseñados para redes sociales.',
      objetivo:
        'Dar ritmo visual a la comunicación digital manteniendo frescura, orden y estética cuidada.',
      conceptoCreativo:
        'Espacio reservado para describir la composición editorial aplicada a cada publicación.',
      desarrollo:
        'Espacio preparado para mostrar la grilla de piezas estáticas y audiovisuales.',
      piezasFinales: [
        'Piezas de publicación y carruseles',
        'Contenidos breves en video',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'PUBLICACIÓN EDITORIAL 01', hint: '/assets/brands/puey/redes-01.jpg' },
        { src: null, ratio: '4/5', label: 'PUBLICACIÓN EDITORIAL 02', hint: '/assets/brands/puey/redes-02.jpg' },
        { src: null, ratio: '4/5', label: 'PUBLICACIÓN EDITORIAL 03', hint: '/assets/brands/puey/redes-03.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '9/16',
          titulo: 'Pieza audiovisual vertical — Redes sociales',
          hint: '/assets/brands/puey/video-redes.mp4',
        },
      ],
    },
  ],
};

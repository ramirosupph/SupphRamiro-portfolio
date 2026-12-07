/* ==========================================================================
   MARCA 01 — MACABI
   Arquetipo visual: editorial-split (Carbón + banda editorial institucional)
   Cómo editar: agregá tus archivos en /assets/brands/macabi/ y completá las rutas.
   ========================================================================== */

export default {
  slug: 'macabi',
  index: '01',
  name: 'MACABI',
  layout: 'editorial-split',
  context: 'Comunicación Institucional — OHA Macabi',
  intro:
    'Desarrollo de piezas visuales y contenidos de comunicación institucional para OHA Macabi, articulando diseño gráfico, presencia digital y narrativa audiovisual para acompañar las distintas iniciativas de la institución.',
  logo: null, // Ej: '/assets/brands/macabi/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <circle cx="90" cy="32" r="10" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <line x1="74" y1="32" x2="106" y2="32" stroke="currentColor" stroke-width="1" opacity="0.55" />
      <line x1="90" y1="16" x2="90" y2="48" stroke="currentColor" stroke-width="1" opacity="0.55" />
    </svg>
  `,
  heroMedia: {
    type: 'image', // 'image' | 'video'
    src: null,     // Ej: '/assets/brands/macabi/hero.jpg'
    ratio: '16/10',
    label: 'PORTADA INSTITUCIONAL // MACABI',
    hint: '/assets/brands/macabi/hero.jpg',
  },
  // Solo se muestran en pantalla las disciplinas presentes en este array
  trabajos: [
    {
      id: 'macabi-grafica',
      numero: '01',
      nombre: 'Sistema de Comunicación Institucional',
      disciplina: 'Diseño gráfico',
      contexto:
        'Espacio reservado para describir el contexto real de las piezas gráficas desarrolladas dentro de la comunicación institucional de OHA Macabi.',
      objetivo:
        'Unificar el lenguaje visual en piezas de difusión institucional con claridad informativa y coherencia estética.',
      conceptoCreativo:
        'Espacio listo para detallar la línea gráfica, paleta y criterio tipográfico aplicado en este trabajo.',
      desarrollo:
        'Espacio preparado para explicar el proceso creativo, las adaptaciones de formato y la resolución visual final.',
      piezasFinales: [
        'Piezas gráficas de difusión institucional',
        'Adaptaciones para soportes digitales',
        'Sistema visual modular',
      ],
      galeria: [
        { src: null, ratio: '16/10', label: 'PIEZA PRINCIPAL // GRÁFICA', hint: '/assets/brands/macabi/grafica-01.jpg' },
        { src: null, ratio: '4/5', label: 'APLICACIÓN VERTICAL', hint: '/assets/brands/macabi/grafica-02.jpg' },
        { src: null, ratio: '4/5', label: 'DETALLE TIPOGRÁFICO', hint: '/assets/brands/macabi/grafica-03.jpg' },
      ],
      videos: [],
    },
    {
      id: 'macabi-social',
      numero: '02',
      nombre: 'Contenidos para Redes Institucionales',
      disciplina: 'Social media',
      contexto:
        'Espacio preparado para contextualizar la grilla visual y los formatos de publicación diseñados para los canales digitales.',
      objetivo:
        'Construir piezas dinámicas que conecten con la comunidad y mantengan una identidad reconocible en el feed.',
      conceptoCreativo:
        'Espacio reservado para presentar el enfoque editorial y visual pensado para el ritmo de redes sociales.',
      desarrollo:
        'Espacio para documentar la evolución de carruseles, placas y recursos gráficos reutilizables.',
      piezasFinales: [
        'Carruseles editoriales',
        'Placas informativas y de agenda',
        'Formatos para historias',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'FEED // 4:5', hint: '/assets/brands/macabi/social-01.jpg' },
        { src: null, ratio: '4/5', label: 'CARRUSEL // SLIDE 02', hint: '/assets/brands/macabi/social-02.jpg' },
      ],
      videos: [
        {
          src: null,       // Ej: '/assets/brands/macabi/reel-social.mp4'
          embedUrl: null,  // O link de Vimeo / YouTube embed
          poster: null,
          ratio: '9/16',
          titulo: 'Reel institucional — Formato vertical',
          hint: '/assets/brands/macabi/reel-social.mp4',
        },
      ],
    },
    {
      id: 'macabi-audiovisual',
      numero: '03',
      nombre: 'Edición y Cobertura Audiovisual',
      disciplina: 'Edición audiovisual',
      contexto:
        'Espacio listo para incorporar el contexto de las piezas audiovisuales y resúmenes editados para la institución.',
      objetivo:
        'Traducir actividades y mensajes institucionales en piezas audiovisuales ágiles, claras y emotivas.',
      conceptoCreativo:
        'Espacio reservado para describir el ritmo de montaje, diseño sonoro y tratamiento visual.',
      desarrollo:
        'Espacio preparado para detallar el flujo de edición, grafismos en pantalla y exportación multipantalla.',
      piezasFinales: [
        'Pieza audiovisual principal',
        'Cortes breves para difusión digital',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'STILL DE EDICIÓN 01', hint: '/assets/brands/macabi/video-still-01.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '16/9',
          titulo: 'Video institucional — Corte principal',
          hint: '/assets/brands/macabi/video-principal.mp4',
        },
      ],
    },
  ],
};

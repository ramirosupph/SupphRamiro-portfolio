/* ==========================================================================
   MARCA 01 — MACABI
   Caso de estudio institucional (fondo liso uniforme, presentación editorial limpia)
   Las imágenes y videos se cargan automáticamente desde /assets/brands/macabi/
   ========================================================================== */

export default {
  slug: 'macabi',
  index: '01',
  name: 'MACABI',
  layout: 'institution-case',
  role: 'DISEÑADOR MULTIMEDIAL',
  roleLabel: 'MI PARTICIPACIÓN — ÁREA DE COMUNICACIÓN',
  indexLabel: 'ÁREAS',
  hideNumbers: true,
  hideHeroTitle: true,
  context: '',
  caseSummary: {
    cliente: 'Macabi Buenos Aires',
    rubro: 'Institución Social, Deportiva y Cultural',
    rol: 'Diseñador Multimedia',
    herramientas: 'Photoshop, Illustrator, Premiere Pro, After Effects',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Macabi]',
    queHice: 'Elaboración de cartelería, afiches y piezas estáticas/animadas para redes sociales y pauta en áreas institucionales, Deportes y Cultura.',
    resultado: '[COMPLETAR: Resultado o impacto del trabajo en Macabi]',
  },
  intro:
    'Institución social, cultural y deportiva ubicada en Buenos Aires, con sede central y campo de deportes. Mi rol fue el de diseñador multimedia, elaborando cartelería y piezas estáticas/animadas para redes sociales y pauta publicitaria. Trabajé tanto en la comunicación institucional como en dos de sus 4 áreas más importantes: Deportes y Cultura.',
  logo: null,
  caseLogo: '/assets/experience/macabi.png',
  heroPalette: [
    { hex: '#0154b2', name: 'Azul Macabi', darkText: false, flat: false },
    { hex: '#0cc0df', name: 'Celeste Macabi', darkText: true, flat: false },
    { hex: '#ff206e', name: 'Magenta Macabi', darkText: false, flat: false },
    { hex: '#ffffff', name: 'Blanco', darkText: true, flat: true },
  ],
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <circle cx="90" cy="32" r="10" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
    </svg>
  `,
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/macabibsas/',
      kind: 'instagram',
    },
    {
      label: 'Sitio web',
      url: 'https://macabi.org.ar/',
      kind: 'web',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/macabi-buenos-aires/posts/?feedView=all',
      kind: 'linkedin',
    },
  ],
  clientes: [
    {
      id: 'comunicacion-institucional',
      nombre: 'COMUNICACIÓN INSTITUCIONAL',
      subtitulo: 'Área 01 — Identidad y campañas generales',
      descripcion:
        'Desarrollo de campañas institucionales y piezas gráficas individuales para la comunicación general de OHA Macabi.',
      unidades: [
        {
          id: 'macabi-campanas',
          titulo: 'CAMPAÑAS',
          descripcion: 'Campañas de comunicación institucional.',
          categorias: [
            {
              id: 'nombre-de-las-calles',
              nombre: 'NOMBRE DE LAS CALLES',
              displayMode: 'slider',
              descripcion: '',
              carpeta: '/assets/brands/macabi/comunicacion-institucional/campanas/nombre-de-las-calles/',
              items: [],
            },
            {
              id: 'proyecto-dorot',
              nombre: 'PROYECTO DOROT',
              displayMode: 'slider',
              descripcion: '',
              carpeta: '/assets/brands/macabi/comunicacion-institucional/campanas/proyecto-dorot/',
              items: [],
            },
            {
              id: 'verano-2027',
              nombre: 'VERANO 2027',
              displayMode: 'slider',
              descripcion: '',
              carpeta: '/assets/brands/macabi/comunicacion-institucional/campanas/verano-2027/',
              items: [],
            },
          ],
        },
        {
          id: 'macabi-piezas-individuales',
          titulo: 'PIEZAS INDIVIDUALES',
          descripcion: '',
          categorias: [
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/macabi/comunicacion-institucional/piezas-individuales/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/macabi/comunicacion-institucional/piezas-individuales/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'deportes',
      nombre: 'ÁREA DE DEPORTES',
      subtitulo: 'Área 02 — Contenidos deportivos',
      descripcion:
        'Piezas gráficas y adaptaciones visuales para las distintas disciplinas y actividades del área de Deportes.',
      unidades: [
        {
          id: 'macabi-deportes',
          titulo: null,
          categorias: [
            {
              id: 'historias',
              nombre: 'HISTORIAS',
              carpeta: '/assets/brands/macabi/deportes/historias/',
              items: [],
            },
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/macabi/deportes/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/macabi/deportes/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'cultura',
      nombre: 'ÁREA DE CULTURA',
      subtitulo: 'Área 03 — Contenidos culturales',
      descripcion:
        'Piezas gráficas y comunicación visual desarrolladas para las propuestas y actividades del área de Cultura.',
      unidades: [
        {
          id: 'macabi-cultura',
          titulo: null,
          categorias: [
            {
              id: 'historias',
              nombre: 'HISTORIAS',
              carpeta: '/assets/brands/macabi/cultura/historias/',
              items: [],
            },
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/macabi/cultura/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/macabi/cultura/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'videos',
      nombre: 'EDICIÓN DE VIDEOS',
      subtitulo: 'Producción audiovisual',
      descripcion:
        'Piezas audiovisuales desarrolladas para los canales digitales y campañas de pauta de la institución.',
      unidades: [
        {
          id: 'macabi-videos-redes',
          titulo: 'REDES SOCIALES',
          descripcion: 'Videos realizados para las redes sociales de Macabi.',
          categorias: [
            {
              id: 'redes-sociales',
              nombre: 'REDES SOCIALES',
              mediaType: 'video',
              carpeta: '/assets/brands/macabi/videos/redes-sociales/',
              items: [],
            },
          ],
        },
        {
          id: 'macabi-videos-pauta',
          titulo: 'PAUTA PUBLICITARIA',
          descripcion: 'Videos y piezas audiovisuales para campañas de publicidad y pauta digital.',
          categorias: [
            {
              id: 'pauta-publicitaria',
              nombre: 'PAUTA PUBLICITARIA',
              mediaType: 'video',
              carpeta: '/assets/brands/macabi/videos/pauta-publicitaria/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'carteleria-y-afiches',
      nombre: 'CARTELERÍA Y AFICHES',
      subtitulo: 'Espacios físicos e impresos',
      descripcion:
        'Piezas gráficas de cartelería, señalética y afiches diseñados para los espacios físicos de la institución.',
      unidades: [
        {
          id: 'macabi-carteleria',
          titulo: null,
          categorias: [
            {
              id: 'carteleria-y-afiches',
              nombre: 'CARTELERÍA Y AFICHES',
              displayMode: 'paired',
              carpeta: '/assets/brands/macabi/carteleria-y-afiches/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

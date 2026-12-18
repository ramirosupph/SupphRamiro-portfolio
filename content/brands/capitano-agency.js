/* ==========================================================================
   MARCA 07 — CAPITANO AGENCY
   Arquetipo visual: agency-case (Caso de estudio editorial estructurado)
   ========================================================================== */

export default {
  slug: 'capitano-agency',
  index: '07',
  name: 'CAPITANO AGENCY',
  layout: 'agency-case',
  roleLabel: 'MI ROL',
  role: 'DISEÑADOR Y EDITOR DE VIDEOS FREELANCE',
  indexLabel: 'APARTADOS',
  context: 'Agencia de Marketing Deportivo',
  caseSummary: {
    cliente: 'Capitano Agency (N2, Tobal Sport Management, Matías Díaz, Torneo 3x3)',
    rubro: 'Marketing y Comunicación Deportiva',
    rol: 'Diseñador y Editor de Videos Freelance',
    herramientas: 'Photoshop, Illustrator, Premiere Pro, After Effects',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Capitano Agency]',
    queHice: 'Contenido gráfico y Reels para jugadores/DTs profesionales, identidad de agencias de scouting, torneo 3x3 y brochure editorial.',
    resultado: '[COMPLETAR: Resultado o impacto del trabajo en Capitano Agency]',
  },
  intro:
    'Agencia de Marketing especializada en diseño y creación de contenido orientado al deporte. Durante mi lapso como diseñador freelance, realicé trabajos para jugadores y directores técnicos profesionales, agencias de scouting y diversos torneos amateur de fútbol y básquet.',
  logo: null,
  caseLogo: '/assets/logos/capitano-agency.png',
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/capitanoagency/?hl=es',
      type: 'instagram',
    },
    {
      label: 'Sitio Web',
      url: 'https://capitanoagency.com.ar/',
      type: 'web',
    },
  ],
  clientes: [
    {
      id: 'contenido-de-capitano',
      nombre: 'CONTENIDO DE CAPITANO',
      descripcion: '',
      unidades: [
        {
          id: 'contenido-de-capitano-piezas',
          categorias: [
            {
              id: 'post',
              nombre: 'Post',
              displayMode: 'posts-plus-carousel',
              carpeta: '/assets/brands/capitano-agency/contenido-de-capitano/post/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'Carruseles',
              carpeta: '/assets/brands/capitano-agency/contenido-de-capitano/carruseles/',
              items: [],
            },
            {
              id: 'reels',
              nombre: 'Reels',
              mediaType: 'video',
              carpeta: '/assets/brands/capitano-agency/contenido-de-capitano/reels/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'jugadores-profesionales',
      nombre: 'CONTENIDO PARA JUGADORES PROFESIONALES',
      descripcion: '',
      unidades: [
        {
          id: 'jugadores-profesionales-piezas',
          categorias: [
            {
              id: 'post',
              nombre: 'Post',
              carpeta: '/assets/brands/capitano-agency/jugadores-profesionales/post/',
              items: [],
            },
            {
              id: 'stories',
              nombre: 'Stories',
              carpeta: '/assets/brands/capitano-agency/jugadores-profesionales/stories/',
              items: [],
            },
            {
              id: 'reels',
              nombre: 'Reels',
              mediaType: 'video',
              carpeta: '/assets/brands/capitano-agency/jugadores-profesionales/reels/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: '3v3-basquet',
      nombre: '3X3 — TORNEO DE BÁSQUET AMATEUR',
      descripcion: '',
      unidades: [
        {
          id: '3v3-basquet-piezas',
          categorias: [
            {
              id: 'posteos',
              nombre: 'Posteos',
              carpeta: '/assets/brands/capitano-agency/3v3-basquet/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'Carruseles',
              carpeta: '/assets/brands/capitano-agency/3v3-basquet/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'agencias-de-scouting',
      nombre: 'AGENCIAS DE SCOUTING',
      descripcion: '',
      unidades: [
        {
          id: 'agencias-de-scouting-piezas',
          categorias: [
            {
              id: 'diseno-de-logos',
              nombre: 'Diseño de logos',
              displayMode: 'logos-trio',
              carpeta: '/assets/brands/capitano-agency/agencias-de-scouting/diseno-de-logos/',
              items: [
                {
                  src: '/assets/brands/capitano-agency/agencias-de-scouting/diseno-de-logos/1-n-scouting.png',
                  previewSrc: '/assets/logos/scouting/N2%20MANUAL%20DE%20MARCA.png',
                  alt: 'N2 — Agencia Deportiva',
                },
                {
                  src: '/assets/brands/capitano-agency/agencias-de-scouting/diseno-de-logos/2-ts-management.png',
                  previewSrc: '/assets/logos/scouting/TOBAL%20-%20MANUAL.png',
                  alt: 'Tobal Sport Management',
                },
                {
                  src: '/assets/brands/capitano-agency/agencias-de-scouting/diseno-de-logos/3-next-agency.png',
                  alt: 'NEXT Agency',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'brochures-dt',
      nombre: 'BROCHURES — DIRECTORES TÉCNICOS',
      descripcion: '',
      unidades: [
        {
          id: 'brochures-dt-matias-diaz',
          titulo: 'Matías Díaz',
          descripcion: 'Director técnico con larga trayectoria en el ascenso',
          categorias: [
            {
              id: 'brochures',
              nombre: 'Brochures',
              displayMode: 'slider',
              carpeta: '/assets/brands/capitano-agency/brochures-dt/matias-diaz/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

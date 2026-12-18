/* ==========================================================================
   ESCUELA DA VINCI — CAMPAÑAS PUBLICITARIAS
   Dos campañas: Personal y Uber (brochure deslizable a ancho completo)
   ========================================================================== */

export default {
  slug: 'campanas-publicitarias',
  index: '11',
  name: 'CAMPAÑAS PUBLICITARIAS',
  layout: 'agency-case',
  role: 'CAMPAÑAS PUBLICITARIAS',
  roleLabel: 'PROYECTO ACADÉMICO — ESCUELA DA VINCI',
  hideNumbers: true,
  hideClientsBadge: true,
  context: 'Escuela Da Vinci · Campañas Publicitarias I',
  caseSummary: {
    cliente: 'Escuela Da Vinci (Personal / Uber)',
    rubro: 'Campañas Publicitarias',
    rol: 'Estrategia y Diseño Gráfico',
    herramientas: 'Photoshop, Illustrator, Inteligencia Artificial',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Campañas Publicitarias]',
    queHice: 'Desarrollo conceptual y piezas gráficas de campañas para Personal y Uber.',
    resultado: '[COMPLETAR: Resultado o devolución de la materia]',
  },
  intro:
    'Campañas realizadas para Campañas Publicitarias I del quinto cuatrimestre. Llevadas a cabo mediante pensamiento estratégico y diseño gráfico, implementando inteligencia artificial para el desarrollo de las piezas gráficas.',
  logo: null,
  caseLogo: '/assets/education/escuela-da-vinci.png',
  socials: [],
  clientes: [
    {
      id: 'personal',
      nombre: 'PERSONAL',
      logo: '/assets/logos/personal.png',
      descripcion:
        'Para este parcial, la consigna fue la realización de una campaña para destacar el beneficio de datos móviles ilimitados de Personal. Para ello, se llevaron a cabo diversas piezas tragi-cómicas, para demostrar la importancia de tener una compañia que te brinde conexión en todo momento y en todo lugar.',
      unidades: [
        {
          id: 'personal-brochure',
          titulo: null,
          categorias: [
            {
              id: 'personal',
              nombre: 'PERSONAL',
              displayMode: 'slider',
              carpeta: '/assets/brands/campanas-publicitarias/personal/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'uber',
      nombre: 'UBER',
      logo: '/assets/logos/uber.png',
      descripcion: '',
      unidades: [
        {
          id: 'uber-brochure',
          titulo: null,
          categorias: [
            {
              id: 'uber',
              nombre: 'UBER',
              displayMode: 'slider',
              carpeta: '/assets/brands/campanas-publicitarias/uber/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

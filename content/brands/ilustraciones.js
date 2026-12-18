/* ==========================================================================
   ESCUELA DA VINCI — ILUSTRACIONES
   The Incredibles y Loki (Imagen original + Ilustración)
   ========================================================================== */

export default {
  slug: 'ilustraciones',
  index: '13',
  name: 'ILUSTRACIONES',
  layout: 'agency-case',
  role: 'ILUSTRACIÓN DIGITAL',
  roleLabel: 'PROYECTO ACADÉMICO — ESCUELA DA VINCI',
  hideNumbers: true,
  hideClientsBadge: true,
  context: 'Escuela Da Vinci · Ilustración Digital',
  intro:
    'Ilustraciones realizadas en Adobe Illustrator para la materia de Ilustración Digital. El objetivo fue imitar una imagen existente y mediante las herramientas aprendidas intentar respetar con la mayor fidelidad posible la ilustración original.',
  logo: null,
  caseLogo: '/assets/education/escuela-da-vinci.png',
  socials: [],
  clientes: [
    {
      id: 'the-incredibles',
      nombre: 'THE INCREDIBLES',
      descripcion: '',
      unidades: [
        {
          id: 'the-incredibles-comparativa',
          titulo: null,
          categorias: [
            {
              id: 'the-incredibles',
              nombre: 'THE INCREDIBLES',
              displayMode: 'duo-equal',
              carpeta: '/assets/brands/ilustraciones/the-incredibles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'loki',
      nombre: 'LOKI',
      descripcion: '',
      unidades: [
        {
          id: 'loki-comparativa',
          titulo: null,
          categorias: [
            {
              id: 'loki',
              nombre: 'LOKI',
              displayMode: 'duo-equal',
              carpeta: '/assets/brands/ilustraciones/loki/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

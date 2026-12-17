/* ==========================================================================
   TRABAJO FREELANCE — GALICIA INDUMENTARIA
   Arquetipo visual: agency-case (Caso de estudio editorial estructurado)
   ========================================================================== */

export default {
  slug: 'galicia-indumentaria',
  index: '12',
  name: 'GALICIA INDUMENTARIA',
  layout: 'agency-case',
  hideNumbers: true,
  hideHeroTitle: true,
  hideClientsBadge: true,
  roleLabel: 'MI ROL',
  role: 'EDITOR DE VIDEO',
  context: 'Proyecto Freelance · Indumentaria',
  intro:
    'Galicia Indumentaria es un negocio dedicado a la comercialización de indumentaria para hombres y mujeres, con una propuesta que combina variedad, estilo y precios accesibles.',
  introSecondary:
    'Me encargo de la edición y producción de Reels para Instagram, creando contenido audiovisual pensado para mostrar las prendas, comunicar las propuestas del negocio y captar la atención de potenciales clientes.',
  logo: null,
  caseLogo: '/assets/logos/galicia-indumentaria.png',
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/galicia.indumentaria/?hl=es',
      type: 'instagram',
    },
    {
      label: 'Sitio Web',
      url: 'https://galiciaindumentaria.com.ar/?srsltid=AY6E962t6dljOkx4KmxTaA96fJvztsuvyvHvG9_LgP-G0MrrYwMV6CiI',
      type: 'web',
    },
  ],
  clientes: [
    {
      id: 'contenido-para-redes-sociales',
      nombre: 'CONTENIDO PARA REDES SOCIALES',
      descripcion: '',
      unidades: [
        {
          id: 'galicia-redes-reels',
          categorias: [
            {
              id: 'reels',
              nombre: 'Reels',
              mediaType: 'video',
              carpeta: '/assets/brands/galicia-indumentaria/reels/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

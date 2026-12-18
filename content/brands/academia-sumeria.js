/* ==========================================================================
   TRABAJO FREELANCE — ACADEMIA SUMERIA
   Arquetipo visual: agency-case (Caso de estudio editorial estructurado)
   ========================================================================== */

export default {
  slug: 'academia-sumeria',
  index: '08',
  name: 'ACADEMIA SUMERIA',
  layout: 'agency-case',
  hideNumbers: true,
  hideHeroTitle: true,
  hideClientsBadge: true,
  context: '',
  roleLabel: 'MI ROL',
  role: 'Diseñador Gráfico Freelance',
  caseSummary: {
    cliente: 'Academia Sumeria',
    rubro: 'Educación, Redacción Digital y Copywriting',
    rol: 'Diseñador Gráfico Freelance',
    herramientas: 'Photoshop, Illustrator, Canva',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Academia Sumeria]',
    queHice: 'Diseño de carruseles, historias y posteos para Instagram alineados a la identidad de la plataforma.',
    resultado: '[COMPLETAR: Resultado o impacto en Academia Sumeria]',
  },
  intro:
    'Academia Sumeria es una plataforma de formación especializada en comunicación, redacción digital y copywriting. Ofrece cursos, mentorías y capacitaciones para personas que buscan desarrollar habilidades profesionales en escritura, marketing de contenidos y posicionamiento SEO. A través de una metodología práctica y la experiencia de profesionales del sector, brinda herramientas para potenciar el desarrollo laboral y mejorar la comunicación de marcas y empresas.',
  logo: null,
  caseLogo: '/assets/logos/academia-sumeria.png',
  heroPalette: [
    { hex: '#0062ff', name: 'Azul Sumeria', darkText: false, flat: false },
    { hex: '#36ed8e', name: 'Verde Sumeria', darkText: true, flat: false },
    { hex: '#fc445c', name: 'Coral Sumeria', darkText: false, flat: false },
  ],
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/academia.sumeria/',
      type: 'instagram',
    },
    {
      label: 'Sitio Web',
      url: 'https://academiasumeria.com/',
      type: 'web',
    },
  ],
  clientes: [
    {
      id: 'carruseles',
      nombre: 'CARRUSELES',
      descripcion: '',
      categorias: [
        {
          id: 'general',
          nombre: 'CARRUSELES',
          carpeta: '/assets/brands/academia-sumeria/carruseles/',
          items: [],
        },
      ],
    },
    {
      id: 'historias',
      nombre: 'HISTORIAS',
      descripcion: '',
      categorias: [
        {
          id: 'general',
          nombre: 'HISTORIAS',
          carpeta: '/assets/brands/academia-sumeria/historias/',
          items: [],
        },
      ],
    },
    {
      id: 'posteos',
      nombre: 'POSTEOS',
      descripcion: '',
      categorias: [
        {
          id: 'general',
          nombre: 'POSTEOS',
          carpeta: '/assets/brands/academia-sumeria/posteos/',
          items: [],
        },
      ],
    },
  ],
};

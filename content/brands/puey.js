/* ==========================================================================
   MARCA 03 — PUEY
   Arquetipo visual: agency-case (Caso de estudio editorial estructurado)
   ========================================================================== */

const PUEY_CLIENTES = [
  {
    id: 'jeep',
    nombre: 'JEEP',
    logo: '/assets/logos/puey/jeep.webp',
  },
  {
    id: 'la-caja-seguros',
    nombre: 'LA CAJA SEGUROS',
    logo: '/assets/logos/puey/la-caja.png',
  },
  {
    id: 'efectivo-si',
    nombre: 'EFECTIVO SÍ',
    logo: '/assets/logos/puey/efectivo-si.png',
  },
  {
    id: 'hospital-italiano',
    nombre: 'HOSPITAL ITALIANO',
    logo: '/assets/logos/puey/hospital-italiano.png',
  },
];

export default {
  slug: 'puey',
  index: '03',
  name: 'PUEY',
  layout: 'agency-case',
  hideNumbers: true,
  clientSwitchMode: true,
  context: 'Agencia de Publicidad',
  caseSummary: {
    cliente: 'Puey (Jeep, La Caja Seguros, Efectivo Sí, Hospital Italiano)',
    rubro: 'Agencia de Publicidad',
    rol: 'Diseñador Gráfico y Creador de Reels',
    herramientas: 'Photoshop, Illustrator, Premiere Pro, After Effects, CapCut',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Puey]',
    queHice: 'Diseño de piezas gráficas para feed/vía pública y edición de Reels para cuentas de alto alcance.',
    resultado: '[COMPLETAR: Resultado o impacto del trabajo en Puey]',
  },
  intro:
    'Agencia de publicidad donde me desempeñé como diseñador gráfico y creador de reels, teniendo a cargo clientes importantes.',
  logo: null,
  caseLogo: '/assets/experience/puey.png',
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <polygon points="90,18 104,44 76,44" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <circle cx="90" cy="35" r="2.5" fill="currentColor" opacity="0.75" />
    </svg>
  `,
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/pueypublicidad/',
      type: 'instagram',
    },
    {
      label: 'Sitio Web',
      url: 'https://puey.com.ar/',
      type: 'web',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/puey/',
      type: 'linkedin',
    },
  ],
  clientes: PUEY_CLIENTES.map((cli) => ({
    id: cli.id,
    nombre: cli.nombre,
    logo: cli.logo,
    descripcion: '',
    unidades: [
      {
        id: `${cli.id}-contenido`,
        categorias: [
          {
            id: 'contenido-grafico',
            nombre: 'CONTENIDO GRÁFICO',
            displayMode: 'single',
            carpeta: `/assets/brands/puey/${cli.id}/contenido-grafico/`,
            items: [],
          },
          {
            id: 'reels',
            nombre: 'REELS',
            mediaType: 'video',
            carpeta: `/assets/brands/puey/${cli.id}/reels/`,
            items: [],
          },
        ],
      },
    ],
  })),
};

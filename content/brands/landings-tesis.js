/* ==========================================================================
   ESCUELA DA VINCI — LANDINGS - TESIS
   Tres landings: DESBORDE, VANGUARD y VÉRTICE
   ========================================================================== */

export default {
  slug: 'landings-tesis',
  index: '09',
  name: 'LANDINGS TESIS',
  layout: 'institution-case',
  role: 'DISEÑO Y DESARROLLO DE LANDINGS',
  roleLabel: 'PROYECTO ACADÉMICO — ESCUELA DA VINCI',
  indexLabel: 'LANDINGS',
  hideNumbers: true,
  context: 'Escuela Da Vinci · Tesis',
  caseSummary: {
    cliente: 'Tesis — Escuela Da Vinci (Desborde, Vanguard, Vértice)',
    rubro: 'Diseño y Desarrollo Web',
    rol: 'Diseñador y Desarrollador Frontend',
    herramientas: 'Claude, Antigravity, GitHub, Vercel, HTML/CSS/JS',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en las landings de tesis]',
    queHice: 'Diseño y desarrollo de tres landing pages funcionales (agencia digital, e-commerce y libre) publicadas en Vercel.',
    resultado: '[COMPLETAR: Resultado o devolución de la tesis]',
  },
  intro:
    'Desarrollo de tres landing pages para la entrega de la tesis. Una sobre agencia digital, otra estilo E Commerce y otra de carácter libre.',
  introSecondaryHtml:
    'Utilicé las herramientas de <strong style="font-weight:600">Claude</strong>, <strong style="font-weight:600">Antigravity</strong>, <strong style="font-weight:600">GitHub</strong> y <strong style="font-weight:600">Vercel</strong> para el desarrollo de las mismas.',
  introNote:
    'Tenés la posibilidad de interactuar con las landing pages directamente desde este link o abrirlas en una pestaña nueva apretando el botón ABRIR.',
  logo: null,
  caseLogo: '/assets/education/escuela-da-vinci.png',
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
    </svg>
  `,
  socials: [],
  clientes: [
    {
      id: 'desborde',
      nombre: 'DESBORDE',
      subtitulo: '',
      descripcion: '',
      unidades: [
        {
          id: 'desborde-landing',
          titulo: null,
          categorias: [
            {
              id: 'desborde',
              nombre: 'DESBORDE',
              embedUrl: 'https://desborde-virid.vercel.app/',
              carpeta: '/assets/brands/landings-tesis/desborde/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'vanguard',
      nombre: 'VANGUARD',
      subtitulo: '',
      descripcion: '',
      unidades: [
        {
          id: 'vanguard-landing',
          titulo: null,
          categorias: [
            {
              id: 'vanguard',
              nombre: 'VANGUARD',
              embedUrl: 'https://e-commerce-five-omega-76.vercel.app/',
              carpeta: '/assets/brands/landings-tesis/vanguard/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'vertice',
      nombre: 'VÉRTICE',
      subtitulo: '',
      descripcion: '',
      unidades: [
        {
          id: 'vertice-landing',
          titulo: null,
          categorias: [
            {
              id: 'vertice',
              nombre: 'VÉRTICE',
              embedUrl: 'https://ladingconheader.vercel.app/',
              carpeta: '/assets/brands/landings-tesis/vertice/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

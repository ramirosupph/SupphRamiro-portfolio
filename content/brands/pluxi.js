/* ==========================================================================
   MARCA 02 — PLUXI
   Caso de estudio de agencia (fondo liso uniforme, presentación editorial limpia)
   Para sumar imágenes: guardá los archivos en la carpeta del cliente y agregá
   objetos { src: '/assets/brands/pluxi/.../archivo.jpg', alt: 'Descripción' }
   dentro del array `items` de cada categoría.
   ========================================================================== */

export default {
  slug: 'pluxi',
  index: '02',
  name: 'PLUXI',
  layout: 'agency-case',
  role: 'DISEÑADOR GRÁFICO',
  hideNumbers: true,
  context: 'Agencia de Marketing Digital',
  caseSummary: {
    cliente: 'Pluxi (Rehau, Pampero Catamarca, Cita)',
    rubro: 'Agencia de Marketing Digital',
    rol: 'Diseñador Gráfico',
    herramientas: 'Photoshop, Illustrator, Canva, Notion, Drive',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Pluxi]',
    queHice: 'Desarrollo de piezas gráficas, carruseles e historias adaptadas a la identidad visual y sedes de cada cliente.',
    resultado: '[COMPLETAR: Resultado o impacto del trabajo en Pluxi]',
  },
  intro:
    'Pluxi es una agencia de marketing digital enfocada en el desarrollo de estrategias y comunicación visual para marcas. Dentro de la agencia me desempeño en el desarrollo de piezas gráficas y contenidos visuales adaptados a las necesidades y plataformas de cada cliente.',
  logo: null, // Logo de portada en Selected Works
  caseLogo: '/assets/experience/pluxi.png',
  phoneMockup: '/assets/covers/pluxi-ig.jpg',
  heroPalette: [
    { hex: '#000000', name: 'Negro Pluxi', darkText: false, flat: false },
    { hex: '#ffffff', name: 'Blanco', darkText: true, flat: false },
    { hex: '#1F106F', name: 'Violeta Profundo', darkText: false, flat: false },
    { hex: '#9317B5', name: 'Violeta Vibrante', darkText: false, flat: false },
    { hex: '#C37CF9', name: 'Violeta Luz', darkText: true, flat: true },
    { hex: '#FD317D', name: 'Rosa Cohete', darkText: false, flat: true },
  ],
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <rect x="78" y="20" width="24" height="24" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <line x1="78" y1="20" x2="102" y2="44" stroke="currentColor" stroke-width="1" opacity="0.5" />
      <line x1="102" y1="20" x2="78" y2="44" stroke="currentColor" stroke-width="1" opacity="0.5" />
    </svg>
  `,
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/pluxi.mkt/',
      kind: 'instagram',
    },
    {
      label: 'Sitio web',
      url: 'https://pluxi.com.ar/',
      kind: 'web',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/pluxi/posts/?feedView=all',
      kind: 'linkedin',
    },
  ],
  clientes: [
    {
      id: 'pampero',
      nombre: 'PAMPERO CATAMARCA',
      logo: '/assets/logos/pampero.png',
      palette: ['#000000', '#ffdd00'],
      subtitulo: '',
      descripcion: 'Marca dedicada a la producción de indumentaria de todo tipo para oficios y trabajos.',
      unidades: [
        {
          id: 'pampero-general',
          titulo: null,
          categorias: [
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/pluxi/pampero/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/pluxi/pampero/carruseles/',
              items: [],
            },
            {
              id: 'historias',
              nombre: 'HISTORIAS',
              carpeta: '/assets/brands/pluxi/pampero/historias/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'rehau',
      nombre: 'REHAU',
      logo: '/assets/logos/rehau.jpg',
      palette: ['#37a58c', '#000000', '#dd0060'],
      subtitulo: '',
      descripcion:
        'Desarrollo de piezas gráficas estáticas para las cuentas oficiales de Rehau (empresa especializada en la producción y venta de artefactos y servicios para hogares) el cual se adapta a los países donde tiene sus clientes: Argentina, Brasil, Chile, Colombia y Uruguay.',
      unidades: [
        {
          id: 'rehau-climatizacion',
          titulo: 'REHAU CLIMATIZACIÓN DE HOGAR',
          descripcion:
            'Piezas visuales enfocadas en soluciones de climatización residencial.',
          categorias: [
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/pluxi/rehau/climatizacion/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/pluxi/rehau/climatizacion/carruseles/',
              items: [],
            },
          ],
        },
        {
          id: 'rehau-ventanas',
          titulo: 'REHAU VENTANAS',
          descripcion:
            'Piezas visuales orientadas a la línea de aberturas y ventanas, adaptadas a la cuenta de cada sede en latinoamérica.',
          categorias: [
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/pluxi/rehau/ventanas/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
    {
      id: 'cita',
      nombre: 'CITA',
      logo: '/assets/logos/cita.jpg',
      palette: ['#5e604b', '#b0714e', '#fee8d0', '#fffbf8'],
      subtitulo: '',
      descripcion:
        'Negocio dedicado al cuidado de salud integral de las personas mediante recetas saludables y tratamiento psicológico.',
      unidades: [
        {
          id: 'cita-general',
          titulo: null,
          categorias: [
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/pluxi/cita/posteos/',
              items: [],
            },
            {
              id: 'carruseles',
              nombre: 'CARRUSELES',
              carpeta: '/assets/brands/pluxi/cita/carruseles/',
              items: [],
            },
          ],
        },
      ],
    },
  ],
};

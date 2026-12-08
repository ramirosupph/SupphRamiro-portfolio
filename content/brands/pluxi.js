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
  context: 'Agencia de Marketing Digital',
  intro:
    'Pluxi es una agencia de marketing digital enfocada en el desarrollo de estrategias y comunicación visual para marcas. Dentro de la agencia me desempeño en el desarrollo de piezas gráficas y contenidos visuales adaptados a las necesidades y plataformas de cada cliente.',
  logo: null, // Logo de portada en Selected Works
  caseLogo: '/assets/experience/pluxi.png',
  phoneMockup: '/assets/covers/pluxi-ig.jpg',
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
      subtitulo: 'Cliente de Pluxi',
      descripcion:
        'Espacio reservado para presentar la línea visual y los contenidos gráficos desarrollados para Pampero Catamarca.',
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
      subtitulo: 'Cliente de Pluxi — Dos unidades de comunicación',
      descripcion:
        'Desarrollo de piezas gráficas diferenciadas según cada unidad de negocio y línea comunicacional de REHAU.',
      unidades: [
        {
          id: 'rehau-climatizacion',
          codigo: 'A',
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
          codigo: 'B',
          titulo: 'REHAU VENTANAS',
          descripcion:
            'Piezas visuales orientadas a la línea de aberturas y ventanas.',
          categorias: [
            {
              id: 'posteos',
              nombre: 'POSTEOS',
              carpeta: '/assets/brands/pluxi/rehau/ventanas/posteos/',
              items: [],
            },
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
      subtitulo: 'Cliente de Pluxi',
      descripcion:
        'Espacio reservado para incorporar las piezas gráficas desarrolladas para CITA.',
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

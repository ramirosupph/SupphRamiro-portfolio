/* ==========================================================================
   MARCA 04 — TECNOLOGÍA M
   Arquetipo visual: tech-blueprint (Grilla técnica modular + foco digital)
   ========================================================================== */

export default {
  slug: 'tecnologia-m',
  index: '04',
  name: 'TECNOLOGÍA M',
  layout: 'tech-blueprint',
  context: 'Proyecto Independiente — Tecnología M',
  intro:
    'Colaboración independiente orientada a comunicar propuestas tecnológicas mediante diseño gráfico preciso, publicidad digital y recursos visuales contemporáneos.',
  logo: null, // Ej: '/assets/brands/tecnologia-m/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <rect x="74" y="22" width="32" height="20" rx="10" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <circle cx="90" cy="32" r="4" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
    </svg>
  `,
  heroMedia: {
    type: 'image',
    src: null,
    ratio: '16/9',
    label: 'SISTEMA VISUAL // TECNOLOGÍA M',
    hint: '/assets/brands/tecnologia-m/portada.jpg',
  },
  trabajos: [
    {
      id: 'tecm-grafica',
      numero: '01',
      nombre: 'Sistema Gráfico Digital',
      disciplina: 'Diseño gráfico',
      contexto:
        'Espacio reservado para presentar el contexto de las piezas visuales creadas para Tecnología M.',
      objetivo:
        'Traducir información técnica y comercial en piezas claras, modernas y de lectura ágil.',
      conceptoCreativo:
        'Espacio listo para detallar la estética tecnológica, contraste y estructura modular.',
      desarrollo:
        'Espacio preparado para mostrar la construcción de piezas y aplicaciones principales.',
      piezasFinales: [
        'Piezas gráficas de producto y marca',
        'Recursos visuales para comunicación digital',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'MÓDULO VISUAL 01', hint: '/assets/brands/tecnologia-m/grafica-01.jpg' },
        { src: null, ratio: '1/1', label: 'DETALLE DE PRODUCTO', hint: '/assets/brands/tecnologia-m/grafica-02.jpg' },
      ],
      videos: [],
    },
    {
      id: 'tecm-digital',
      numero: '02',
      nombre: 'Piezas de Publicidad Digital',
      disciplina: 'Publicidad digital',
      contexto:
        'Espacio listo para explicar el objetivo de las piezas publicitarias diseñadas para entornos digitales.',
      objetivo:
        'Destacar atributos clave de manera visualmente directa y consistente en distintos formatos.',
      conceptoCreativo:
        'Espacio reservado para describir la propuesta visual y dinámica de los anuncios.',
      desarrollo:
        'Espacio preparado para documentar las adaptaciones y versiones en movimiento.',
      piezasFinales: [
        'Creatividades para pauta digital',
        'Piezas animadas de formato breve',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'ANUNCIO DIGITAL 01', hint: '/assets/brands/tecnologia-m/anuncio-01.jpg' },
        { src: null, ratio: '4/5', label: 'ANUNCIO DIGITAL 02', hint: '/assets/brands/tecnologia-m/anuncio-02.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '16/9',
          titulo: 'Video promocional digital',
          hint: '/assets/brands/tecnologia-m/video-promo.mp4',
        },
      ],
    },
  ],
};

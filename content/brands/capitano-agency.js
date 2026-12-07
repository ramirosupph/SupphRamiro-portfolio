/* ==========================================================================
   MARCA 07 — CAPITANO AGENCY
   Arquetipo visual: campaign-poster (Estética cartel publicitario + acento bermellón)
   ========================================================================== */

export default {
  slug: 'capitano-agency',
  index: '07',
  name: 'CAPITANO AGENCY',
  layout: 'campaign-poster',
  context: 'Proyecto Independiente — Capitano Agency',
  intro:
    'Participación independiente junto a Capitano Agency en piezas de comunicación publicitaria, contenidos para redes y producción audiovisual con impronta visual contundente.',
  logo: null, // Ej: '/assets/brands/capitano-agency/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <rect x="72" y="24" width="36" height="16" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <line x1="84" y1="24" x2="84" y2="40" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
      <line x1="96" y1="24" x2="96" y2="40" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
    </svg>
  `,
  heroMedia: {
    type: 'image',
    src: null,
    ratio: '16/9',
    label: 'IMAGEN CLAVE // CAPITANO AGENCY',
    hint: '/assets/brands/capitano-agency/portada.jpg',
  },
  trabajos: [
    {
      id: 'capitano-campana',
      numero: '01',
      nombre: 'Campaña Publicitaria y Dirección Visual',
      disciplina: 'Campañas publicitarias',
      contexto:
        'Espacio reservado para presentar el contexto de la campaña realizada junto a Capitano Agency.',
      objetivo:
        'Generar impacto visual inmediato articulando creatividad publicitaria y claridad de mensaje.',
      conceptoCreativo:
        'Espacio listo para explicar el concepto central y la dirección visual elegida.',
      desarrollo:
        'Espacio preparado para desplegar el sistema de piezas principales y sus adaptaciones.',
      piezasFinales: [
        'Pieza principal de campaña',
        'Bajada gráfica y digital',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'AFICHE / IMAGEN CLAVE', hint: '/assets/brands/capitano-agency/campana-01.jpg' },
        { src: null, ratio: '4/5', label: 'ADAPTACIÓN DIGITAL', hint: '/assets/brands/capitano-agency/campana-02.jpg' },
      ],
      videos: [],
    },
    {
      id: 'capitano-redes',
      numero: '02',
      nombre: 'Piezas Dinámicas para Redes Sociales',
      disciplina: 'Redes sociales',
      contexto:
        'Espacio listo para detallar la producción de contenidos visuales para redes sociales.',
      objetivo:
        'Conectar con la audiencia mediante piezas de alto contraste, ritmo visual y narrativa clara.',
      conceptoCreativo:
        'Espacio reservado para explicar el criterio visual de la serie de contenidos.',
      desarrollo:
        'Espacio preparado para mostrar publicaciones, adaptaciones y piezas audiovisuales cortas.',
      piezasFinales: [
        'Serie de publicaciones para redes',
        'Formatos verticales en movimiento',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'PIEZA DE REDES 01', hint: '/assets/brands/capitano-agency/redes-01.jpg' },
        { src: null, ratio: '4/5', label: 'PIEZA DE REDES 02', hint: '/assets/brands/capitano-agency/redes-02.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '9/16',
          titulo: 'Video vertical — Campaña en redes',
          hint: '/assets/brands/capitano-agency/video-redes.mp4',
        },
      ],
    },
  ],
};

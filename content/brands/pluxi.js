/* ==========================================================================
   MARCA 02 — PLUXI
   Arquetipo visual: kinetic-studio (Agencia dinámica, ritmo de campaña y motion)
   ========================================================================== */

export default {
  slug: 'pluxi',
  index: '02',
  name: 'PLUXI',
  layout: 'kinetic-studio',
  context: 'Experiencia en Agencia — Pluxi',
  intro:
    'Producción creativa multidisciplinaria dentro de Pluxi, combinando diseño gráfico, publicidad digital y motion graphics para responder a dinámicas de agencia con foco en impacto visual y estrategia.',
  logo: null, // Ej: '/assets/brands/pluxi/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <rect x="78" y="20" width="24" height="24" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <line x1="78" y1="20" x2="102" y2="44" stroke="currentColor" stroke-width="1" opacity="0.5" />
      <line x1="102" y1="20" x2="78" y2="44" stroke="currentColor" stroke-width="1" opacity="0.5" />
    </svg>
  `,
  heroMedia: {
    type: 'video',
    src: null,
    ratio: '16/9',
    label: 'SHOWCASE DE AGENCIA // PLUXI',
    hint: '/assets/brands/pluxi/hero-reel.mp4',
  },
  trabajos: [
    {
      id: 'pluxi-campanas',
      numero: '01',
      nombre: 'Campaña Creativa Digital',
      disciplina: 'Campañas publicitarias',
      contexto:
        'Espacio listo para detallar el brief y el punto de partida de una campaña desarrollada en el entorno de agencia.',
      objetivo:
        'Captar atención inmediata en entornos digitales traduciendo la propuesta de valor en piezas directas y memorables.',
      conceptoCreativo:
        'Espacio reservado para explicar la idea rectora, el tono visual y los recursos gráficos elegidos.',
      desarrollo:
        'Espacio preparado para mostrar el bajado de campaña a distintos formatos estáticos y en movimiento.',
      piezasFinales: [
        'Key visual de campaña',
        'Set de piezas para pauta digital',
        'Adaptaciones multiformato',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'KEY VISUAL // CAMPAÑA', hint: '/assets/brands/pluxi/campana-01.jpg' },
        { src: null, ratio: '1/1', label: 'AD CUADRADO // 1:1', hint: '/assets/brands/pluxi/campana-02.jpg' },
        { src: null, ratio: '1/1', label: 'VARIACIÓN CREATIVA', hint: '/assets/brands/pluxi/campana-03.jpg' },
      ],
      videos: [],
    },
    {
      id: 'pluxi-motion',
      numero: '02',
      nombre: 'Piezas de Motion Graphics',
      disciplina: 'Motion graphics',
      contexto:
        'Espacio reservado para contextualizar animaciones tipográficas, gráficos en movimiento y piezas dinámicas.',
      objetivo:
        'Potenciar el impacto de mensajes comerciales mediante ritmo, microanimaciones y transiciones limpias.',
      conceptoCreativo:
        'Espacio para definir la dirección de movimiento, tiempos y energía visual de la serie.',
      desarrollo:
        'Espacio para documentar storyframes, composición en movimiento y versiones finales.',
      piezasFinales: [
        'Animaciones de producto y marca',
        'Loops dinámicos para campañas',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'STYLEFRAME 01', hint: '/assets/brands/pluxi/motion-01.jpg' },
        { src: null, ratio: '16/9', label: 'STYLEFRAME 02', hint: '/assets/brands/pluxi/motion-02.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '16/9',
          titulo: 'Motion Graphics — Pieza destacada',
          hint: '/assets/brands/pluxi/motion-reel.mp4',
        },
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '9/16',
          titulo: 'Versión vertical para stories / reels',
          hint: '/assets/brands/pluxi/motion-vertical.mp4',
        },
      ],
    },
    {
      id: 'pluxi-pauta',
      numero: '03',
      nombre: 'Sistema de Publicidad Digital',
      disciplina: 'Publicidad digital',
      contexto:
        'Espacio listo para describir el ecosistema de anuncios y creatividades orientadas a canales pagos.',
      objetivo:
        'Alinear diseño y mensaje comercial para lograr lectura instantánea en los primeros segundos.',
      conceptoCreativo:
        'Espacio para explicar la jerarquía visual, contraste y claridad de llamados a la acción.',
      desarrollo:
        'Espacio para mostrar variantes visuales y organización modular de anuncios.',
      piezasFinales: [
        'Anuncios estáticos de alto contraste',
        'Formatos verticales para pauta',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'AD FEED // 4:5', hint: '/assets/brands/pluxi/ads-01.jpg' },
        { src: null, ratio: '4/5', label: 'AD VARIACIÓN B', hint: '/assets/brands/pluxi/ads-02.jpg' },
      ],
      videos: [],
    },
  ],
};

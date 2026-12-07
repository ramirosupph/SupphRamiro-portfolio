/* ==========================================================================
   MARCA 05 — FAITH STUDIO
   Arquetipo visual: cinematic-reel (Protagonismo audiovisual panorámico)
   ========================================================================== */

export default {
  slug: 'faith-studio',
  index: '05',
  name: 'FAITH STUDIO',
  layout: 'cinematic-reel',
  context: 'Proyecto Independiente — Faith Studio',
  intro:
    'Colaboración independiente con foco en estética de estudio, edición audiovisual y animación gráfica, cuidando el ritmo visual y la atmósfera de cada pieza.',
  logo: null, // Ej: '/assets/brands/faith-studio/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <polygon points="90,17 105,32 90,47 75,32" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <circle cx="90" cy="32" r="2.5" fill="currentColor" opacity="0.75" />
    </svg>
  `,
  heroMedia: {
    type: 'video',
    src: null,
    ratio: '21/9',
    label: 'VIDEO PANORÁMICO // FAITH STUDIO',
    hint: '/assets/brands/faith-studio/video-portada.mp4',
  },
  trabajos: [
    {
      id: 'faith-edicion',
      numero: '01',
      nombre: 'Edición Audiovisual y Ritmo',
      disciplina: 'Edición audiovisual',
      contexto:
        'Espacio reservado para presentar el contexto del proyecto audiovisual desarrollado para Faith Studio.',
      objetivo:
        'Construir una narrativa visual envolvente mediante montaje preciso y coherencia estética.',
      conceptoCreativo:
        'Espacio listo para describir el clima visual, ritmo de corte y tratamiento de color.',
      desarrollo:
        'Espacio preparado para mostrar secuencias destacadas, capturas y el corte final.',
      piezasFinales: [
        'Corte principal en formato panorámico',
        'Capturas seleccionadas de montaje',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'FOTOGRAMA 01 // SECUENCIA', hint: '/assets/brands/faith-studio/fotograma-01.jpg' },
        { src: null, ratio: '16/9', label: 'FOTOGRAMA 02 // ATMÓSFERA', hint: '/assets/brands/faith-studio/fotograma-02.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '16/9',
          titulo: 'Pieza audiovisual — Corte principal',
          hint: '/assets/brands/faith-studio/edicion-principal.mp4',
        },
      ],
    },
    {
      id: 'faith-animacion',
      numero: '02',
      nombre: 'Animación Gráfica e Identidad en Movimiento',
      disciplina: 'Animación gráfica',
      contexto:
        'Espacio preparado para detallar las animaciones y elementos gráficos en movimiento desarrollados.',
      objetivo:
        'Dotar de dinamismo y carácter propio a títulos, transiciones y piezas de estudio.',
      conceptoCreativo:
        'Espacio reservado para explicar el sistema de movimiento y estilo tipográfico animado.',
      desarrollo:
        'Espacio listo para documentar cuadros clave, pruebas de ritmo y piezas finales.',
      piezasFinales: [
        'Títulos y placas animadas',
        'Transiciones y recursos animados',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'CUADRO DE ESTILO VERTICAL', hint: '/assets/brands/faith-studio/animacion-01.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '9/16',
          titulo: 'Animación vertical — Estudio',
          hint: '/assets/brands/faith-studio/animacion-vertical.mp4',
        },
      ],
    },
  ],
};

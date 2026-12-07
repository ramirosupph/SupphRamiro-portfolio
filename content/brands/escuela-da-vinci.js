/* ==========================================================================
   MARCA 06 — ESCUELA DA VINCI
   Arquetipo visual: lab-archive (Archivo experimental multimedial)
   ========================================================================== */

export default {
  slug: 'escuela-da-vinci',
  index: '06',
  name: 'ESCUELA DA VINCI',
  layout: 'lab-archive',
  context: 'Formación en Diseño Multimedial — Escuela Da Vinci',
  intro:
    'Selección de exploraciones y proyectos desarrollados durante la formación en Diseño Multimedial en Escuela Da Vinci: un laboratorio creativo donde convergen diseño gráfico, identidad visual, edición y animación.',
  logo: null, // Ej: '/assets/brands/escuela-da-vinci/logo.svg'
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <circle cx="83" cy="32" r="10" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
      <circle cx="97" cy="32" r="10" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
    </svg>
  `,
  heroMedia: {
    type: 'image',
    src: null,
    ratio: '16/10',
    label: 'ARCHIVO MULTIMEDIAL // DA VINCI',
    hint: '/assets/brands/escuela-da-vinci/portada.jpg',
  },
  trabajos: [
    {
      id: 'davinci-identidad',
      numero: '01',
      nombre: 'Proyecto Integral de Identidad',
      disciplina: 'Identidad visual y marca',
      contexto:
        'Espacio reservado para describir la consigna académica y el marco conceptual del proyecto.',
      objetivo:
        'Explorar la construcción de una identidad visual sólida desde el concepto hasta sus aplicaciones.',
      conceptoCreativo:
        'Espacio listo para detallar la premisa conceptual, decisiones formales y experimentación.',
      desarrollo:
        'Espacio preparado para mostrar bocetos, sistema gráfico y piezas resultantes.',
      piezasFinales: [
        'Sistema de identidad visual',
        'Aplicaciones editoriales y digitales',
      ],
      galeria: [
        { src: null, ratio: '16/10', label: 'LÁMINA 01 // CONCEPTO', hint: '/assets/brands/escuela-da-vinci/identidad-01.jpg' },
        { src: null, ratio: '1/1', label: 'LÁMINA 02 // SISTEMA', hint: '/assets/brands/escuela-da-vinci/identidad-02.jpg' },
        { src: null, ratio: '1/1', label: 'LÁMINA 03 // DETALLE', hint: '/assets/brands/escuela-da-vinci/identidad-03.jpg' },
      ],
      videos: [],
    },
    {
      id: 'davinci-animacion',
      numero: '02',
      nombre: 'Laboratorio de Animación y Audiovisual',
      disciplina: 'Animación gráfica',
      contexto:
        'Espacio listo para presentar las piezas experimentales de animación y lenguaje audiovisual.',
      objetivo:
        'Experimentar con ritmo, tipografía cinética y narrativa audiovisual como herramientas expresivas.',
      conceptoCreativo:
        'Espacio reservado para contar la búsqueda estética y las referencias visuales del ejercicio.',
      desarrollo:
        'Espacio preparado para compartir cuadros clave y la pieza audiovisual final.',
      piezasFinales: [
        'Pieza experimental de animación gráfica',
        'Cuadros de desarrollo visual',
      ],
      galeria: [
        { src: null, ratio: '16/9', label: 'CUADRO EXPERIMENTAL 01', hint: '/assets/brands/escuela-da-vinci/animacion-01.jpg' },
      ],
      videos: [
        {
          src: null,
          embedUrl: null,
          poster: null,
          ratio: '16/9',
          titulo: 'Pieza experimental — Animación gráfica',
          hint: '/assets/brands/escuela-da-vinci/laboratorio-animacion.mp4',
        },
      ],
    },
    {
      id: 'davinci-grafica',
      numero: '03',
      nombre: 'Exploración Editorial y Gráfica',
      disciplina: 'Diseño gráfico',
      contexto:
        'Espacio reservado para sumar proyectos gráficos, afiches o piezas editoriales de la cursada.',
      objetivo:
        'Investigar nuevas composiciones tipográficas y sistemas de retícula expresivos.',
      conceptoCreativo:
        'Espacio listo para explicar el punto de partida visual de la serie.',
      desarrollo:
        'Espacio preparado para mostrar las piezas finales en alta calidad.',
      piezasFinales: [
        'Serie de piezas gráficas y afiches',
      ],
      galeria: [
        { src: null, ratio: '4/5', label: 'AFICHE / PIEZA 01', hint: '/assets/brands/escuela-da-vinci/grafica-01.jpg' },
        { src: null, ratio: '4/5', label: 'AFICHE / PIEZA 02', hint: '/assets/brands/escuela-da-vinci/grafica-02.jpg' },
      ],
      videos: [],
    },
  ],
};

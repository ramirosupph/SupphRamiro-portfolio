/* ==========================================================================
   AUTOMATIZACIÓN DE PROCESOS CON IA — Archivo de configuración de proyectos
   ==========================================================================
   CÓMO EDITAR O AGREGAR PROYECTOS:
   1. Guardá tus imágenes o videos en /assets/automatizacion/[slug-del-proyecto]/
   2. Para cambiar la portada de una tarjeta, reemplazá `portada` por la ruta
      de tu imagen real (ej: '/assets/automatizacion/kadima/portada.jpg').
   3. En cada una de las 6 pantallas (`pantallas`):
      - Editá `titulo` y `texto`.
      - Si tenés una imagen, poné la ruta en `imagen` (dejando `video: null`).
      - Si tenés un video (.mp4), poné la ruta en `video` (dejando `imagen: null`).
      - Si ambos son `null`, se muestra una lámina editorial limpia con el texto.
   4. Para sumar un cuarto proyecto, copiá uno de estos bloques y pegalo al
      final del array `AUTOMATIZACIONES` con un `id` único.
   ========================================================================== */

export const AUTOMATIZACIONES = [
  {
    id: 'kadima',
    titulo: 'Kadima',
    tag: 'Automatización',
    // Reemplazar esta descripción corta en la tarjeta:
    descripcionCorta: 'Proyecto personal para registrar las estadísticas de Kadima de forma automatizada.',
    // Reemplazar por tu imagen de portada en /assets/automatizacion/kadima/
    portada: '/assets/automatizacion/kadima/portada.jpg',
    // PDF de presentación (renderiza cada página como slide deslizable con enlaces clickeables)
    pdf: '/assets/automatizacion/kadima/presentacion.pdf',
    pantallas: [
      {
        numero: '01',
        etapa: 'Portada',
        titulo: 'KADIMA — Proyecto Personal',
        texto: 'Sistema automatizado de partidos y estadísticas, de 2024 a la fecha.',
      },
      {
        numero: '02',
        etapa: 'El objetivo',
        titulo: 'El objetivo',
        texto: 'Registrar todos los partidos y estadísticas de Kadima desde 2024 mediante un sistema automatizado de datos.',
      },
      {
        numero: '03',
        etapa: 'Por qué hacerlo',
        titulo: 'Por qué hacerlo',
        texto: 'Para tener la información a un solo click y conocer en detalle los datos de todo el plantel.',
      },
      {
        numero: '04',
        etapa: 'Carga automatizada',
        titulo: 'Carga automatizada de datos',
        texto: 'Google Sheets → Google Drive → Apps Script → La web (construido junto a Claude).',
      },
      {
        numero: '05',
        etapa: 'La base de datos',
        titulo: 'La base de datos',
        texto: 'Una fila por partido. El resultado se calcula automáticamente.',
        link: 'https://docs.google.com/spreadsheets/d/1Uy3Nz1iyi2dzxQeEer1P5z2B5c3oa59bMxGB2ZbfQUs/edit?usp=sharing',
        linkLabel: 'Acceso a la base de datos en Sheets',
      },
      {
        numero: '06',
        etapa: 'La página web',
        titulo: 'La página web',
        texto: 'Todo en una pantalla: últimos partidos con escudos y goleadores, porcentaje de puntos, menú por año y torneo.',
        link: 'https://script.google.com/macros/s/AKfycbx6s0x_at4BVsX7693CsMn0weevgGyFXcZy_DNI_vvNpzMrJmZuFjOETE6I8vEShS0rKQ/exec',
        linkLabel: 'Abrir Web de Kadima',
      },
    ],
  },
  {
    id: 'camisetometro',
    titulo: 'Camisetómetro',
    tag: 'Automatización',
    // Reemplazar esta descripción corta en la tarjeta:
    descripcionCorta: 'Sistema automatizado para gestión, análisis y seguimiento con IA.',
    // Reemplazar por tu imagen de portada en /assets/automatizacion/camisetometro/
    portada: '/assets/automatizacion/camisetometro/portada.svg',
    pantallas: [
      {
        numero: '01',
        etapa: 'Portada',
        titulo: 'Camisetómetro — Automatización con IA',
        texto: '[COMPLETAR: Resumen breve del proyecto Camisetómetro.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/01-portada.jpg'
        video: null,
      },
      {
        numero: '02',
        etapa: 'El problema',
        titulo: 'El problema',
        texto: '[COMPLETAR: Qué dificultad operativa o de seguimiento resolvía este sistema.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/02-problema.jpg'
        video: null,
      },
      {
        numero: '03',
        etapa: 'La solución',
        titulo: 'La solución',
        texto: '[COMPLETAR: Qué solución automatizada se implementó para resolverlo.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/03-solucion.jpg'
        video: null,
      },
      {
        numero: '04',
        etapa: 'Cómo funciona',
        titulo: 'Cómo funciona (diagrama)',
        texto: '[COMPLETAR: Descripción del flujo de datos o imagen del diagrama.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/04-diagrama.png'
        video: null,
      },
      {
        numero: '05',
        etapa: 'Resultado',
        titulo: 'Resultado',
        texto: '[COMPLETAR: Resultado o beneficio concreto logrado con Camisetómetro.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/05-resultado.jpg'
        video: null,
      },
      {
        numero: '06',
        etapa: 'Herramientas usadas',
        titulo: 'Herramientas usadas',
        texto: '[COMPLETAR: Herramientas, integraciones y modelos de IA utilizados.]',
        imagen: null, // Ej: '/assets/automatizacion/camisetometro/06-herramientas.jpg'
        video: null,
      },
    ],
  },
  {
    id: 'lista-de-invitados',
    titulo: 'Lista de invitados',
    tag: 'Automatización',
    // Reemplazar esta descripción corta en la tarjeta:
    descripcionCorta: 'Automatización inteligente para registro, validación y organización de invitados.',
    // Reemplazar por tu imagen de portada en /assets/automatizacion/lista-de-invitados/
    portada: '/assets/automatizacion/lista-de-invitados/portada.svg',
    pantallas: [
      {
        numero: '01',
        etapa: 'Portada',
        titulo: 'Lista de invitados — Flujo automatizado',
        texto: '[COMPLETAR: Resumen breve de la automatización de Lista de invitados.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/01-portada.jpg'
        video: null,
      },
      {
        numero: '02',
        etapa: 'El problema',
        titulo: 'El problema',
        texto: '[COMPLETAR: Qué fricción existía en la carga o control manual de invitados.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/02-problema.jpg'
        video: null,
      },
      {
        numero: '03',
        etapa: 'La solución',
        titulo: 'La solución',
        texto: '[COMPLETAR: Cómo se automatizó la recepción, validación y registro.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/03-solucion.jpg'
        video: null,
      },
      {
        numero: '04',
        etapa: 'Cómo funciona',
        titulo: 'Cómo funciona (diagrama)',
        texto: '[COMPLETAR: Recorrido técnico del flujo o captura del diagrama.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/04-diagrama.png'
        video: null,
      },
      {
        numero: '05',
        etapa: 'Resultado',
        titulo: 'Resultado',
        texto: '[COMPLETAR: Impacto práctico en organización, velocidad o precisión.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/05-resultado.jpg'
        video: null,
      },
      {
        numero: '06',
        etapa: 'Herramientas usadas',
        titulo: 'Herramientas usadas',
        texto: '[COMPLETAR: Plataformas, formularios, planillas e IA utilizadas.]',
        imagen: null, // Ej: '/assets/automatizacion/lista-de-invitados/06-herramientas.jpg'
        video: null,
      },
    ],
  },
];

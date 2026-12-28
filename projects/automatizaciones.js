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
    descripcionCorta: 'Automatización de flujo y procesos operativos con inteligencia artificial.',
    // Reemplazar por tu imagen de portada en /assets/automatizacion/kadima/
    portada: '/assets/automatizacion/kadima/portada.svg',
    pantallas: [
      {
        numero: '01',
        etapa: 'Portada',
        titulo: 'Kadima — Automatización de procesos',
        texto: '[COMPLETAR: Resumen breve de la automatización desarrollada para Kadima.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/01-portada.jpg'
        video: null,
      },
      {
        numero: '02',
        etapa: 'El problema',
        titulo: 'El problema',
        texto: '[COMPLETAR: Qué tarea manual, cuello de botella o problema existía antes de automatizar.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/02-problema.jpg'
        video: null,
      },
      {
        numero: '03',
        etapa: 'La solución',
        titulo: 'La solución',
        texto: '[COMPLETAR: Cómo se diseñó el flujo automatizado con IA para resolverlo.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/03-solucion.jpg'
        video: null,
      },
      {
        numero: '04',
        etapa: 'Cómo funciona',
        titulo: 'Cómo funciona (diagrama)',
        texto: '[COMPLETAR: Explicación paso a paso del flujo o captura del diagrama.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/04-diagrama.png'
        video: null,
      },
      {
        numero: '05',
        etapa: 'Resultado',
        titulo: 'Resultado',
        texto: '[COMPLETAR: Qué mejora concreta, ahorro de tiempo o impacto se obtuvo.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/05-resultado.jpg'
        video: null,
      },
      {
        numero: '06',
        etapa: 'Herramientas usadas',
        titulo: 'Herramientas usadas',
        texto: '[COMPLETAR: Listado de plataformas, modelos de IA, APIs o integraciones utilizadas.]',
        imagen: null, // Ej: '/assets/automatizacion/kadima/06-herramientas.jpg'
        video: null,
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

/* ==========================================================================
   MARCA 05 — FAITH STUDIO
   Manual de marca editorial (proyecto freelance de identidad visual)
   Las láminas se cargan automáticamente desde /assets/brands/faith-studio/
   ========================================================================== */

export default {
  slug: 'faith-studio',
  index: '05',
  name: 'FAITH STUDIO',
  layout: 'brand-manual',
  subtitle: 'Proyecto freelance · Desarrollo de identidad visual',
  caseSummary: {
    cliente: 'Faith Studio',
    rubro: 'Estudio de diseño / Marca',
    rol: 'Diseñador Gráfico Freelance',
    herramientas: 'Illustrator, Photoshop',
    desafio: '[COMPLETAR: Desafío principal de 1-2 líneas en Faith Studio]',
    queHice: 'Desarrollo de identidad visual completa y manual de marca.',
    resultado: '[COMPLETAR: Resultado o impacto en Faith Studio]',
  },
  intro: 'Desarrollo de identidad visual para Faith Studio, realizado como proyecto freelance.',
  partnerLogos: [
    { src: '/assets/logos/faith-studio.png', alt: 'Logo Faith Studio' },
  ],
  carpeta: '/assets/brands/faith-studio/',
  socials: [
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/p/DbeLl3Cgc3M/',
      kind: 'instagram',
    },
    {
      label: 'Sitio web',
      url: 'https://faithstudiodesign.com/',
      kind: 'web',
    },
  ],
  logo: null,
  logoSvg: `
    <svg class="logo-placeholder" viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="178" height="62" rx="2" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
      <path d="M12 1V12H1M168 1V12H179M12 63V52H1M168 63V52H179" stroke="currentColor" stroke-width="1.4" />
      <polygon points="90,18 106,46 74,46" stroke="currentColor" stroke-width="1.2" opacity="0.8" />
    </svg>
  `,
};

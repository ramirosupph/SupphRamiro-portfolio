/* ==========================================================================
   RAMIRO SUPPH® — Índice maestro de marcas y contenidos (Fase 3)
   Para editar una marca o sumar trabajos, editá solo su archivo en /content/brands/
   ========================================================================== */

import macabi from './brands/macabi.js';
import pluxi from './brands/pluxi.js';
import puey from './brands/puey.js';
import tecnologiaM from './brands/tecnologia-m.js';
import faithStudio from './brands/faith-studio.js';
import escuelaDaVinci from './brands/escuela-da-vinci.js';
import capitanoAgency from './brands/capitano-agency.js';
import kevingstonAltoPalermo from './brands/kevingston-alto-palermo.js';
import academiaSumeria from './brands/academia-sumeria.js';
import landingsTesis from './brands/landings-tesis.js';
import motions from './brands/motions.js';
import campanasPublicitarias from './brands/campanas-publicitarias.js';
import galiciaIndumentaria from './brands/galicia-indumentaria.js';
import ilustraciones from './brands/ilustraciones.js';
import portfolioIa from './brands/portfolio-ia.js';

export const BRANDS = [
  macabi,
  pluxi,
  puey,
  tecnologiaM,
  faithStudio,
  escuelaDaVinci,
  capitanoAgency,
  kevingstonAltoPalermo,
  portfolioIa,
  academiaSumeria,
  galiciaIndumentaria,
  landingsTesis,
  motions,
  campanasPublicitarias,
  ilustraciones,
];

export function getBrandBySlug(slug) {
  return BRANDS.find((brand) => brand.slug === slug) || null;
}

export function getAdjacentBrands(slug) {
  const idx = BRANDS.findIndex((brand) => brand.slug === slug);
  if (idx === -1) return { prev: BRANDS[0], next: BRANDS[0] };
  return {
    prev: BRANDS[(idx - 1 + BRANDS.length) % BRANDS.length],
    next: BRANDS[(idx + 1) % BRANDS.length],
  };
}

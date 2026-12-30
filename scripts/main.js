/* ==========================================================================
   RAMIRO SUPPH® — Fase 1 + Fase 2 (SPA Motion) + Fase 3 (Proyectos por Marca)
   ========================================================================== */

import { BRANDS, getBrandBySlug, getAdjacentBrands } from '/content/index.js';
import { TRUSTED_LOGOS } from '/content/media-manifest.js';
import { renderBrandPageHtml, renderBrandLogo } from '/scripts/brand-renderer.js';
import { AUTOMATIZACIONES } from '/projects/automatizaciones.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const BASE_TITLE = 'RAMIRO SUPPH® — Diseñador Multimedial';

/* --------------------------------------------------------------------------
   Carga resiliente de Motion (con fallback nativo Web Animations)
--------------------------------------------------------------------------- */
let motionLib = null;
import('https://cdn.jsdelivr.net/npm/motion@12.0.0/+esm')
  .then((mod) => {
    if (mod && typeof mod.animate === 'function') {
      motionLib = mod;
    }
  })
  .catch(() => {
    motionLib = null;
  });

function runAnim(element, keyframes, options = {}) {
  if (!element) return Promise.resolve();

  const durationSec = prefersReducedMotion ? 0.01 : (options.duration ?? 0.5);
  const easing = options.easing ?? [0.16, 1, 0.3, 1];

  if (motionLib && !prefersReducedMotion) {
    try {
      const controls = motionLib.animate(element, keyframes, {
        duration: durationSec,
        ease: easing,
      });
      return controls.finished.catch(() => {});
    } catch {
      // Fallback nativo
    }
  }

  const cubic = Array.isArray(easing) ? `cubic-bezier(${easing.join(',')})` : easing;

  if (typeof element.animate === 'function') {
    const anim = element.animate(keyframes, {
      duration: Math.max(10, durationSec * 1000),
      easing: cubic,
      fill: 'forwards',
    });
    return anim.finished
      .then(() => {
        Object.entries(keyframes).forEach(([prop, vals]) => {
          element.style[prop] = Array.isArray(vals) ? vals[vals.length - 1] : vals;
        });
        anim.cancel();
      })
      .catch(() => {});
  }

  Object.entries(keyframes).forEach(([prop, vals]) => {
    element.style[prop] = Array.isArray(vals) ? vals[vals.length - 1] : vals;
  });
  return Promise.resolve();
}

/* --------------------------------------------------------------------------
   0. Sincronizar logos oficiales en la portada si ya están cargados en content/
--------------------------------------------------------------------------- */
BRANDS.forEach((brand) => {
  if (!brand.logo) return;
  const cardSlot = document.querySelector(`.brand-card[data-slug="${brand.slug}"] .brand-card__logo-slot`);
  if (cardSlot) {
    cardSlot.innerHTML = renderBrandLogo(brand);
  }
});

/* --------------------------------------------------------------------------
   1. Reloj en vivo de Buenos Aires (UTC-3 / ART)
--------------------------------------------------------------------------- */
const clockNodes = document.querySelectorAll('[data-clock]');

function updateBuenosAiresClock() {
  if (!clockNodes.length) return;
  try {
    const formatter = new Intl.DateTimeFormat('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const formatted = `${formatter.format(new Date())} HS`;
    clockNodes.forEach((node) => {
      node.textContent = formatted;
    });
  } catch {
    clockNodes.forEach((node) => {
      node.textContent = 'HS';
    });
  }
}

updateBuenosAiresClock();
window.setInterval(updateBuenosAiresClock, 15000);

/* --------------------------------------------------------------------------
   2. Header dinámico + Transiciones suaves entre secciones de la landing
--------------------------------------------------------------------------- */
const header = document.getElementById('siteHeader');
const landingShell = document.getElementById('landingShell');
const welcomeBanner = document.getElementById('welcomeBanner');
const scrollProgress = document.getElementById('scrollProgress');
const worksSection = document.getElementById('work');
const navLinks = document.querySelectorAll('.site-nav__link');
const sections = ['about', 'work', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

let scrollRafPending = false;
let welcomeDismissed = false;

function updateHeaderState() {
  if (!header) return;
  const scrollY = window.scrollY;
  header.classList.toggle('is-scrolled', scrollY > 24);

  // Banner de bienvenida: aparece una sola vez y desaparece definitivamente al bajar
  if (welcomeBanner && !welcomeDismissed && scrollY > 90) {
    welcomeDismissed = true;
    welcomeBanner.classList.add('is-dismissed');
    welcomeBanner.setAttribute('aria-hidden', 'true');
  }

  // Barra sutil de progreso de lectura (transform scaleX, 60fps)
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
    scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
  }

  if (worksSection) {
    const rect = worksSection.getBoundingClientRect();
    const headerMid = (header.offsetHeight || 76) * 0.5;
    const inDarkZone = rect.top <= headerMid && rect.bottom > headerMid;
    header.classList.toggle('is-dark-zone', inDarkZone);
  }

  let currentId = '';
  const triggerOffset = (header.offsetHeight || 76) + 120;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= triggerOffset && rect.bottom > triggerOffset) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === currentId);
  });
}

function onWindowScroll() {
  if (scrollRafPending) return;
  scrollRafPending = true;
  window.requestAnimationFrame(() => {
    updateHeaderState();
    scrollRafPending = false;
  });
}

window.addEventListener('scroll', onWindowScroll, { passive: true });
window.addEventListener('resize', updateHeaderState);
updateHeaderState();

function triggerSectionTransition(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target || prefersReducedMotion) return;
  target.classList.remove('section-pulse');
  void target.offsetWidth;
  target.classList.add('section-pulse');
  window.setTimeout(() => target.classList.remove('section-pulse'), 800);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', () => {
    const id = anchor.getAttribute('href')?.slice(1);
    if (id && ['about', 'work', 'contact'].includes(id)) {
      triggerSectionTransition(id);
    }
  });
});

/* --------------------------------------------------------------------------
   3. Menú Mobile Fullscreen
--------------------------------------------------------------------------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu__link');

function setMobileMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.toggle('is-open', open);
  mobileMenu.classList.toggle('is-open', open);
  header?.classList.toggle('is-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('is-locked', open || isProjectOpen);

  const label = menuToggle.querySelector('.menu-toggle__label');
  if (label) {
    label.textContent = open ? 'CERRAR' : 'MENÚ';
  }
}

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('is-open');
    setMobileMenu(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 680 && mobileMenu.classList.contains('is-open')) {
      setMobileMenu(false);
    }
  });
}

/* --------------------------------------------------------------------------
   4. Coreografía de revelado al scroll (IntersectionObserver)
--------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll('.reveal');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el, index) => {
    if (el.classList.contains('brand-card')) {
      const cardIndex = Array.from(el.parentElement?.children || []).indexOf(el);
      el.style.transitionDelay = `${Math.min(cardIndex * 55, 280)}ms`;
    } else if (el.classList.contains('matrix-block')) {
      el.style.transitionDelay = `${(index % 3) * 65}ms`;
    }
    revealObserver.observe(el);
  });

  const revealPassedElements = () => {
    const viewportBottom = window.innerHeight + 60;
    revealElements.forEach((el) => {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top <= viewportBottom) {
        el.classList.add('is-in');
        revealObserver.unobserve(el);
      }
    });
  };
  window.addEventListener('scroll', revealPassedElements, { passive: true });
  revealPassedElements();
} else {
  revealElements.forEach((el) => el.classList.add('is-in'));
}

/* --------------------------------------------------------------------------
   5. Cursor Editorial Personalizado + Micro-interacción en las 7 marcas
--------------------------------------------------------------------------- */
const cursor = document.querySelector('.custom-cursor');
const cursorLabel = cursor?.querySelector('.custom-cursor__label');
const brandCards = document.querySelectorAll('.brand-card');

if (isFinePointer && !prefersReducedMotion && cursor) {
  let mouseX = -100;
  let mouseY = -100;
  let currentX = -100;
  let currentY = -100;
  let rafId = null;

  const animateCursor = () => {
    currentX += (mouseX - currentX) * 0.22;
    currentY += (mouseY - currentY) * 0.22;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    rafId = window.requestAnimationFrame(animateCursor);
  };

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!cursor.classList.contains('is-visible')) {
      cursor.classList.add('is-visible');
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(animateCursor);
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible');
  });

  brandCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (isProjectOpen) return;
      if (cursorLabel) {
        cursorLabel.textContent = card.dataset.cursor || 'ABRIR';
      }
      cursor.classList.add('is-expanded');
    });

    card.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-expanded');
      card.style.transform = '';
    });

    card.addEventListener('mousemove', (e) => {
      if (isProjectOpen) return;
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translate3d(${relX * 6}px, ${relY * 6}px, 0)`;
    });
  });
}

/* --------------------------------------------------------------------------
   5.4. Islas interactivas en Sobre mí (HABILIDADES, EDUCACIÓN, EXPERIENCIA)
--------------------------------------------------------------------------- */
document.querySelectorAll('.island__trigger').forEach((triggerBtn) => {
  triggerBtn.addEventListener('click', () => {
    const island = triggerBtn.closest('.island');
    const panelId = triggerBtn.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!island) return;

    const willOpen = !island.classList.contains('is-open');
    island.classList.toggle('is-open', willOpen);
    triggerBtn.setAttribute('aria-expanded', String(willOpen));
    panel?.setAttribute('aria-hidden', String(!willOpen));
  });
});

/* --------------------------------------------------------------------------
   5.5. Desplegables interactivos de Herramientas Profesionales
--------------------------------------------------------------------------- */
document.querySelectorAll('.tool-row__toggle').forEach((toggleBtn) => {
  toggleBtn.addEventListener('click', () => {
    const row = toggleBtn.closest('.tool-row');
    const drawerId = toggleBtn.getAttribute('aria-controls');
    const drawer = drawerId ? document.getElementById(drawerId) : null;
    if (!row) return;

    const willOpen = !row.classList.contains('is-open');
    row.classList.toggle('is-open', willOpen);
    toggleBtn.setAttribute('aria-expanded', String(willOpen));
    drawer?.setAttribute('aria-hidden', String(!willOpen));
  });
});

/* --------------------------------------------------------------------------
   6. Notificación sutil (Toast)
--------------------------------------------------------------------------- */
const toast = document.getElementById('siteToast');
let toastTimeout = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

/* --------------------------------------------------------------------------
   7. FASE 2 & 3 — SPA Router, Capa Inmersiva, Renderizado por Marca y Lightbox
--------------------------------------------------------------------------- */
const projectStage = document.getElementById('projectStage');
const projectBackdrop = document.getElementById('projectBackdrop');
const projectWindow = document.getElementById('projectWindow');
const projectScroller = document.getElementById('projectScroller');
const projectContent = document.getElementById('projectContent');

const projectHeaderCrumb = document.getElementById('projectHeaderCrumb');
const projectHeaderIndex = document.getElementById('projectHeaderIndex');
const projectProgress = document.getElementById('projectProgress');
const projectCopyLink = document.getElementById('projectCopyLink');
const projectPrevBtn = document.getElementById('projectPrevBtn');
const projectNextBtn = document.getElementById('projectNextBtn');
const projectJumpBtns = document.querySelectorAll('[data-project-jump]');

// Lightbox de medios
const mediaLightbox = document.getElementById('mediaLightbox');
const lightboxSub = document.getElementById('lightboxSub');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxBody = document.getElementById('lightboxBody');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxPrevBtn = document.getElementById('lightboxPrev');
const lightboxNextBtn = document.getElementById('lightboxNext');

let isProjectOpen = false;
let isLightboxOpen = false;
let lightboxItems = [];
let lightboxIndex = 0;
let isAnimating = false;
let currentSlug = null;
let lastFocusedElement = null;

function getSlugFromLocation() {
  const pathMatch = window.location.pathname.match(/^\/(?:proyectos|work)\/([^/]+)\/?$/i);
  if (pathMatch && getBrandBySlug(pathMatch[1].toLowerCase())) {
    return pathMatch[1].toLowerCase();
  }
  const hashMatch = window.location.hash.match(/^#\/(?:proyectos|work)\/([^/]+)\/?$/i);
  if (hashMatch && getBrandBySlug(hashMatch[1].toLowerCase())) {
    return hashMatch[1].toLowerCase();
  }
  return null;
}

function buildProjectUrl(slug) {
  if (window.location.protocol === 'file:') {
    return `#/proyectos/${slug}`;
  }
  return `/proyectos/${slug}`;
}

function updateProjectInternalNav(activeId) {
  projectJumpBtns.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.projectJump === activeId);
  });
}

let projectRevealObserver = null;

function observeProjectReveals() {
  if (!projectContent) return;
  if (projectRevealObserver) {
    projectRevealObserver.disconnect();
    projectRevealObserver = null;
  }

  const targets = projectContent.querySelectorAll('.proj-reveal');
  if (!targets.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window) || !projectScroller) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }

  projectRevealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    {
      root: projectScroller,
      threshold: 0.08,
      rootMargin: '0px 0px -24px 0px',
    }
  );

  targets.forEach((el) => projectRevealObserver.observe(el));
}

function updateProjectScrollUi() {
  if (!projectScroller || !isProjectOpen) return;

  // Barra de progreso de lectura dentro del proyecto
  if (projectProgress) {
    const maxScroll = projectScroller.scrollHeight - projectScroller.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(projectScroller.scrollTop / maxScroll, 0), 1) : 0;
    projectProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  // Revelado de respaldo por si se salta rápido con botón del header
  if (projectContent) {
    const scrollerRect = projectScroller.getBoundingClientRect();
    projectContent.querySelectorAll('.proj-reveal:not(.is-in)').forEach((el) => {
      if (el.getBoundingClientRect().top <= scrollerRect.bottom + 80) {
        el.classList.add('is-in');
      }
    });
  }
}

function renderBrandIntoStage(brand) {
  const totalStr = String(BRANDS.length).padStart(2, '0');
  const adjacent = getAdjacentBrands(brand.slug);

  if (projectWindow) {
    projectWindow.dataset.brandLayout = brand.layout || 'editorial-split';
  }
  if (projectHeaderCrumb) projectHeaderCrumb.textContent = brand.name;
  if (projectHeaderIndex) projectHeaderIndex.textContent = `${brand.index} / ${totalStr}`;
  if (projectPrevBtn) projectPrevBtn.dataset.targetSlug = adjacent.prev.slug;
  if (projectNextBtn) projectNextBtn.dataset.targetSlug = adjacent.next.slug;
  if (projectProgress) projectProgress.style.transform = 'scaleX(0)';

  if (projectContent) {
    projectContent.innerHTML = renderBrandPageHtml(brand, adjacent);
    const deckIframe = projectContent.querySelector('iframe.presentation-deck__iframe');
    if (deckIframe) {
      deckIframe.addEventListener('load', () => {
        try {
          const doc = deckIframe.contentDocument;
          if (!doc) return;
          let startX = null;
          doc.addEventListener('pointerdown', (ev) => {
            if (ev.pointerType === 'touch' || ev.button !== 0) return;
            if (ev.target && ev.target.closest('button, video, nav')) return;
            startX = ev.clientX;
          });
          doc.addEventListener('pointerup', (ev) => {
            if (startX === null) return;
            const dx = ev.clientX - startX;
            startX = null;
            if (Math.abs(dx) < 50) return;
            const btn = doc.getElementById(dx < 0 ? 'next' : 'prev');
            if (btn) btn.click();
          });
        } catch {
          /* ignore cross-origin */
        }
      });
    }
  }

  document.title = `${brand.name} — ${BASE_TITLE}`;
  updateProjectInternalNav('projOverview');
  observeProjectReveals();
}

function applyDisciplineFilter(discipline) {
  if (!projectContent) return;

  projectContent.querySelectorAll('[data-filter-discipline]').forEach((btn) => {
    const active = btn.dataset.filterDiscipline === discipline;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  projectContent.querySelectorAll('.work-case').forEach((card) => {
    const match = discipline === 'ALL' || card.dataset.discipline === discipline;
    card.classList.toggle('is-hidden', !match);
    if (match) {
      card.classList.add('is-in');
      card.querySelectorAll('.proj-reveal').forEach((el) => el.classList.add('is-in'));
      if (!prefersReducedMotion) {
        card.classList.remove('is-filter-enter');
        void card.offsetWidth;
        card.classList.add('is-filter-enter');
      }
    }
  });

  projectContent.querySelectorAll('.work-index-pill').forEach((pill) => {
    const match = discipline === 'ALL' || pill.dataset.discipline === discipline;
    pill.classList.toggle('is-hidden', !match);
  });

  updateProjectScrollUi();
}

function jumpToWorkInsideBrand(workId) {
  if (!projectContent || !projectScroller) return;
  const target = document.getElementById(`work-${workId}`);
  if (!target) return;

  if (target.classList.contains('is-hidden')) {
    applyDisciplineFilter('ALL');
  }

  const top = Math.max(0, target.offsetTop - 24);
  projectScroller.scrollTo({
    top,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
  updateProjectInternalNav('projWorks');
}

/* --- Lightbox para imágenes y placeholders de video --- */
function collectVisibleImageTriggers(activeTrigger) {
  const scope =
    activeTrigger.closest('.agency-panel, .auto-gallery-group, .work-gallery, .contact-sheet-grid') ||
    projectStage ||
    document;
  return Array.from(scope.querySelectorAll('[data-media-preview="image"][data-media-src]')).filter(
    (el) => el.dataset.mediaSrc
  );
}

function renderLightboxImageAt(index) {
  if (!lightboxItems.length || !lightboxBody || !lightboxTitle || !lightboxSub) return;
  lightboxIndex = ((index % lightboxItems.length) + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  const title = item.dataset.mediaTitle || 'Pieza visual';
  const sub = item.dataset.mediaSub || '';
  const src = item.dataset.mediaSrc || '';

  lightboxTitle.textContent = title;
  lightboxSub.textContent = sub;
  lightboxBody.classList.remove('is-tall', 'is-zoomed');
  lightboxBody.innerHTML = `<img src="${src}" alt="${title}" />`;

  const img = lightboxBody.querySelector('img');
  if (img) {
    const checkTall = () => {
      if (img.naturalWidth && img.naturalHeight > img.naturalWidth * 1.5) {
        lightboxBody.classList.add('is-tall');
        lightboxBody.scrollTop = 0;
      }
    };
    if (img.complete) checkTall();
    else img.addEventListener('load', checkTall, { once: true });
    img.addEventListener('click', () => {
      if (lightboxBody.classList.contains('is-tall')) {
        lightboxBody.classList.toggle('is-zoomed');
      }
    });
  }

  const hasMultiple = lightboxItems.length > 1;
  if (lightboxCounter) {
    lightboxCounter.hidden = !hasMultiple;
    lightboxCounter.textContent = hasMultiple
      ? `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(lightboxItems.length).padStart(2, '0')}`
      : '';
  }
  if (lightboxPrevBtn) lightboxPrevBtn.hidden = !hasMultiple;
  if (lightboxNextBtn) lightboxNextBtn.hidden = !hasMultiple;
}

function stepLightbox(delta) {
  if (!isLightboxOpen || lightboxItems.length <= 1) return;
  renderLightboxImageAt(lightboxIndex + delta);
}

function openMediaLightbox(trigger) {
  if (!mediaLightbox || !lightboxBody || !lightboxTitle || !lightboxSub) return;

  const mode = trigger.dataset.mediaPreview;
  const title = trigger.dataset.mediaTitle || 'Pieza visual';
  const sub = trigger.dataset.mediaSub || '';
  const src = trigger.dataset.mediaSrc || '';
  const hint = trigger.dataset.mediaHint || '';
  const ratio = trigger.dataset.mediaRatio || '16:9';

  if (mode === 'image' && src) {
    lightboxItems = collectVisibleImageTriggers(trigger);
    const foundIdx = lightboxItems.indexOf(trigger);
    renderLightboxImageAt(foundIdx >= 0 ? foundIdx : 0);
  } else {
    lightboxItems = [];
    if (lightboxCounter) lightboxCounter.hidden = true;
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = true;
    if (lightboxNextBtn) lightboxNextBtn.hidden = true;
    lightboxTitle.textContent = title;
    lightboxSub.textContent = sub;

    if (mode === 'video-file' && src) {
      lightboxBody.innerHTML = `<video src="${src}" controls autoplay playsinline class="lightbox-video"></video>`;
    } else if (mode === 'video') {
      lightboxBody.innerHTML = `
        <div class="lightbox-placeholder-box">
          <span class="media-tag">REPRODUCTOR PREPARADO // ${ratio}</span>
          <p>Este espacio reproducirá automáticamente tu video en formato ${ratio} apenas agregues el archivo o el enlace de Vimeo/YouTube en el archivo de esta marca.</p>
          ${hint ? `<code>${hint}</code>` : ''}
        </div>
      `;
    } else {
      lightboxBody.innerHTML = `
        <div class="lightbox-placeholder-box">
          <span class="media-tag">ESPACIO DE IMAGEN // ${ratio}</span>
          <p>Guardá tus imágenes (.jpg, .jpeg, .png o .webp) en la carpeta correspondiente de <code>/assets/brands/</code> para que aparezcan automáticamente.</p>
          ${hint ? `<code>${hint}</code>` : ''}
        </div>
      `;
    }
  }

  isLightboxOpen = true;
  mediaLightbox.classList.add('is-open');
  mediaLightbox.setAttribute('aria-hidden', 'false');
}

function closeMediaLightbox() {
  if (!mediaLightbox || !isLightboxOpen) return;
  isLightboxOpen = false;
  lightboxItems = [];
  mediaLightbox.classList.remove('is-open');
  mediaLightbox.setAttribute('aria-hidden', 'true');
  if (lightboxBody) lightboxBody.innerHTML = '';
}

if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => stepLightbox(1));

document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
  el.addEventListener('click', closeMediaLightbox);
});

/* --- Apertura, transición entre marcas y cierre SPA --- */
async function openProject(slug, options = {}) {
  const {
    pushHistory = true,
    direction = 0,
    immediate = false,
    triggerElement = null,
  } = options;

  const brand = getBrandBySlug(slug);
  if (!brand || !projectStage || !projectWindow || !projectBackdrop) return;
  if (isAnimating) return;

  if (isLightboxOpen) closeMediaLightbox();
  if (mobileMenu?.classList.contains('is-open')) setMobileMenu(false);
  cursor?.classList.remove('is-expanded');

  // Transición direccional entre marcas ya dentro de la capa
  if (isProjectOpen && currentSlug !== slug) {
    isAnimating = true;
    const shiftOut = direction >= 0 ? '-28px' : '28px';
    const shiftIn = direction >= 0 ? '28px' : '-28px';

    await runAnim(
      projectContent,
      {
        opacity: [1, 0],
        transform: ['translate3d(0, 0, 0)', `translate3d(${shiftOut}, 0, 0)`],
      },
      { duration: 0.22, easing: [0.4, 0, 1, 1] }
    );

    currentSlug = slug;
    renderBrandIntoStage(brand);
    if (projectScroller) projectScroller.scrollTop = 0;
    window.requestAnimationFrame(() => updateProjectScrollUi());

    if (pushHistory) {
      window.history.pushState({ view: 'project', slug }, '', buildProjectUrl(slug));
    }

    await runAnim(
      projectContent,
      {
        opacity: [0, 1],
        transform: [`translate3d(${shiftIn}, 0, 0)`, 'translate3d(0, 0, 0)'],
      },
      { duration: 0.42, easing: [0.16, 1, 0.3, 1] }
    );

    isAnimating = false;
    return;
  }

  if (isProjectOpen && currentSlug === slug) return;

  isAnimating = true;
  isProjectOpen = true;
  currentSlug = slug;
  lastFocusedElement = triggerElement || document.activeElement;

  renderBrandIntoStage(brand);
  if (projectScroller) projectScroller.scrollTop = 0;

  if (pushHistory) {
    window.history.pushState({ view: 'project', slug }, '', buildProjectUrl(slug));
  }

  document.body.classList.add('is-locked');
  landingShell?.classList.add('is-receded');
  header?.classList.add('is-receded');
  if (landingShell && 'inert' in landingShell) landingShell.inert = true;
  if (header && 'inert' in header) header.inert = true;

  projectStage.classList.add('is-mounted');
  projectStage.setAttribute('aria-hidden', 'false');
  window.requestAnimationFrame(() => updateProjectScrollUi());

  if (immediate || prefersReducedMotion) {
    projectBackdrop.style.opacity = '1';
    projectWindow.style.opacity = '1';
    projectWindow.style.transform = 'translate3d(0, 0, 0) scale(1)';
  } else {
    projectBackdrop.style.opacity = '0';
    projectWindow.style.opacity = '0';
    projectWindow.style.transform = 'translate3d(0, 52px, 0) scale(0.96)';

    await Promise.all([
      runAnim(
        projectBackdrop,
        { opacity: [0, 1] },
        { duration: 0.42, easing: [0.22, 1, 0.36, 1] }
      ),
      runAnim(
        projectWindow,
        {
          opacity: [0, 1],
          transform: ['translate3d(0, 52px, 0) scale(0.96)', 'translate3d(0, 0, 0) scale(1)'],
        },
        { duration: 0.56, easing: [0.16, 1, 0.3, 1] }
      ),
    ]);
  }

  projectScroller?.focus({ preventScroll: true });
  isAnimating = false;
}

async function closeProject(options = {}) {
  const { pushHistory = true } = options;
  if (!isProjectOpen || isAnimating || !projectStage || !projectWindow || !projectBackdrop) return;

  if (isLightboxOpen) closeMediaLightbox();
  projectContent?.querySelectorAll('iframe.presentation-deck__iframe').forEach((iframe) => {
    try {
      const innerVideo = iframe.contentDocument?.querySelector('video');
      if (innerVideo) innerVideo.pause();
    } catch {
      /* ignore cross-origin */
    }
  });
  isAnimating = true;

  if (pushHistory) {
    const homeUrl = window.location.protocol === 'file:' ? '#' : '/';
    window.history.pushState({ view: 'home' }, '', homeUrl);
  }

  landingShell?.classList.remove('is-receded');
  header?.classList.remove('is-receded');
  if (landingShell && 'inert' in landingShell) landingShell.inert = false;
  if (header && 'inert' in header) header.inert = false;

  if (!prefersReducedMotion) {
    await Promise.all([
      runAnim(
        projectBackdrop,
        { opacity: [1, 0] },
        { duration: 0.32, easing: [0.4, 0, 1, 1] }
      ),
      runAnim(
        projectWindow,
        {
          opacity: [1, 0],
          transform: ['translate3d(0, 0, 0) scale(1)', 'translate3d(0, 38px, 0) scale(0.965)'],
        },
        { duration: 0.36, easing: [0.4, 0, 0.2, 1] }
      ),
    ]);
  }

  projectStage.classList.remove('is-mounted');
  projectStage.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');

  isProjectOpen = false;
  currentSlug = null;
  document.title = BASE_TITLE;
  updateHeaderState();

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus({ preventScroll: true });
  }
  lastFocusedElement = null;
  isAnimating = false;
}

/* --- Delegación de clics dentro de #projectStage (funciona con contenido dinámico) --- */
projectStage?.addEventListener('click', (e) => {
  const closeTrigger = e.target.closest('[data-close-project]');
  if (closeTrigger) {
    closeProject({ pushHistory: true });
    return;
  }

  const filterBtn = e.target.closest('[data-filter-discipline]');
  if (filterBtn) {
    applyDisciplineFilter(filterBtn.dataset.filterDiscipline);
    return;
  }

  const jumpWorkBtn = e.target.closest('[data-jump-work]');
  if (jumpWorkBtn) {
    jumpToWorkInsideBrand(jumpWorkBtn.dataset.jumpWork);
    return;
  }

  const switchBrandBtn = e.target.closest('[data-switch-brand]');
  if (switchBrandBtn) {
    const targetSlug = switchBrandBtn.dataset.switchBrand;
    const dir = Number(switchBrandBtn.dataset.switchDir) || 1;
    openProject(targetSlug, { pushHistory: true, direction: dir });
    return;
  }

  const mediaTrigger = e.target.closest('[data-media-preview]');
  if (mediaTrigger) {
    openMediaLightbox(mediaTrigger);
    return;
  }

  const agencyTabBtn = e.target.closest('[data-agency-tab]');
  if (agencyTabBtn) {
    const key = agencyTabBtn.dataset.agencyTab || '';
    const [unitId] = key.split(':');
    const unitEl = unitId ? document.getElementById(unitId) : null;
    if (!unitEl) return;

    unitEl.querySelectorAll('[data-agency-tab]').forEach((tab) => {
      const isActive = tab.dataset.agencyTab === key;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    unitEl.querySelectorAll('[data-agency-panel]').forEach((panel) => {
      const isActive = panel.dataset.agencyPanel === key;
      panel.classList.toggle('is-active', isActive);
      panel.setAttribute('aria-hidden', String(!isActive));
    });
    return;
  }

  const clientSwitchBtn = e.target.closest('[data-client-switch]');
  if (clientSwitchBtn) {
    const clientId = clientSwitchBtn.dataset.clientSwitch;
    const scope = clientSwitchBtn.closest('.agency-case');
    if (!scope || !clientId) return;
    scope.querySelectorAll('[data-client-switch]').forEach((btn) => {
      btn.classList.toggle('is-active', btn === clientSwitchBtn);
    });
    scope.querySelectorAll('[data-client-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.clientPanel !== clientId;
    });
    return;
  }

  const jumpSectionBtn = e.target.closest('[data-project-jump]');
  if (jumpSectionBtn) {
    const targetId = jumpSectionBtn.dataset.projectJump;
    const sectionEl = targetId ? document.getElementById(targetId) : null;
    if (!sectionEl || !projectScroller) return;

    const offsetTop = Math.max(0, sectionEl.offsetTop - 24);
    projectScroller.scrollTo({
      top: offsetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }
});

/* --- Eventos de las 7 marcas en la portada --- */
brandCards.forEach((card) => {
  card.addEventListener('click', () => {
    const slug = card.dataset.slug;
    if (!slug) return;
    card.style.transform = '';
    openProject(slug, { pushHistory: true, triggerElement: card });
  });
});

function goToAdjacent(direction) {
  if (!isProjectOpen || !currentSlug) return;
  const { prev, next } = getAdjacentBrands(currentSlug);
  const target = direction < 0 ? prev : next;
  openProject(target.slug, { pushHistory: true, direction });
}

projectPrevBtn?.addEventListener('click', () => goToAdjacent(-1));
projectNextBtn?.addEventListener('click', () => goToAdjacent(1));

/* --- Navegación interna por secciones en el header propio del proyecto --- */
const internalSectionIds = ['projOverview', 'projWorks', 'projGallery', 'projSwitcher'];

projectJumpBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.projectJump;
    const sectionEl = targetId ? document.getElementById(targetId) : null;
    if (!sectionEl || !projectScroller) return;

    const offsetTop = sectionEl.offsetTop - 24;
    projectScroller.scrollTo({
      top: Math.max(0, offsetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    updateProjectInternalNav(targetId);
  });
});

projectScroller?.addEventListener(
  'scroll',
  () => {
    if (!isProjectOpen) return;
    updateProjectScrollUi();

    const scrollPos = projectScroller.scrollTop + 140;
    let active = internalSectionIds[0];

    internalSectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos) {
        active = id;
      }
    });

    updateProjectInternalNav(active);
  },
  { passive: true }
);

/* --- Copiar enlace directo compartible --- */
projectCopyLink?.addEventListener('click', async () => {
  const shareUrl = window.location.href;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
    }
    showToast(`Enlace directo copiado: /proyectos/${currentSlug}`);
  } catch {
    showToast(`Dirección directa: /proyectos/${currentSlug}`);
  }
});

/* --- Navegación por teclado + Focus Trap --- */
function getFocusableInsideStage() {
  if (!projectWindow) return [];
  return Array.from(
    projectWindow.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (isAutoModalOpen) {
      e.preventDefault();
      closeAutoModal();
      return;
    }
    if (isLightboxOpen) {
      e.preventDefault();
      closeMediaLightbox();
      return;
    }
    if (isProjectOpen) {
      e.preventDefault();
      closeProject({ pushHistory: true });
      return;
    }
    if (mobileMenu?.classList.contains('is-open')) {
      setMobileMenu(false);
    }
    return;
  }

  if (isAutoModalOpen) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepAutoSlide(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepAutoSlide(-1);
    }
    return;
  }

  if (isLightboxOpen) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepLightbox(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepLightbox(-1);
    }
    return;
  }

  if (!isProjectOpen) return;

  if (e.key === 'ArrowRight') {
    e.preventDefault();
    goToAdjacent(1);
    return;
  }

  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goToAdjacent(-1);
    return;
  }

  if (e.key === 'Tab') {
    const focusables = getFocusableInsideStage();
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* --- Historial del navegador (botón Atrás / Adelante) --- */
window.addEventListener('popstate', () => {
  const slugFromUrl = getSlugFromLocation();
  if (slugFromUrl) {
    openProject(slugFromUrl, { pushHistory: false, direction: -1 });
  } else if (isProjectOpen) {
    closeProject({ pushHistory: false });
  }
});

/* --- Arranque por enlace directo compartible (/work/<slug>) --- */
const initialSlug = getSlugFromLocation();
if (initialSlug) {
  openProject(initialSlug, { pushHistory: false, immediate: true });
}

/* Formulario de contacto rápido — envío directo a rami2001supph@gmail.com */
const contactForm = document.getElementById('contactForm');
const contactFormStatus = document.getElementById('contactFormStatus');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.contact-form__submit');
    const data = new FormData(contactForm);
    const nombre = String(data.get('nombre') || '').trim();
    const email = String(data.get('email') || '').trim();
    const telefono = String(data.get('telefono') || '').trim();
    const proyecto = String(data.get('proyecto') || '').trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'ENVIANDO...';
    }
    if (contactFormStatus) {
      contactFormStatus.textContent = '';
    }

    try {
      const res = await fetch('https://formsubmit.co/ajax/rami2001supph@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          nombre,
          email,
          telefono: telefono || 'No especificado',
          proyecto,
          _subject: `Nueva consulta de ${nombre} — Portfolio`,
        }),
      });
      if (!res.ok) throw new Error('Error de envío');
      contactForm.reset();
      if (contactFormStatus) {
        contactFormStatus.textContent = 'Consulta enviada correctamente. ¡Gracias por escribir!';
      }
    } catch {
      if (contactFormStatus) {
        contactFormStatus.textContent = 'No se pudo enviar. Podés escribir directo a rami2001supph@gmail.com.';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'ENVIAR CONSULTA';
      }
    }
  });
}

/* Renderizado automático de logos en barra CONFIARON EN MIS SERVICIOS */
const trustedBarTrack = document.getElementById('trustedBarTrack');
if (trustedBarTrack && Array.isArray(TRUSTED_LOGOS) && TRUSTED_LOGOS.length) {
  const buildGroup = (isDuplicate) => {
    const group = document.createElement('div');
    group.className = 'trusted-bar__group';
    if (isDuplicate) group.setAttribute('aria-hidden', 'true');
    TRUSTED_LOGOS.forEach((src) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = isDuplicate ? '' : 'Logo de empresa';
      img.className = 'trusted-bar__logo';
      img.loading = 'lazy';
      group.appendChild(img);
    });
    return group;
  };
  trustedBarTrack.appendChild(buildGroup(false));
  trustedBarTrack.appendChild(buildGroup(true));
}

/* Slider de campañas (1 imagen grande por vez con flechas gruesas) */
if (projectStage) {
  projectStage.addEventListener('click', (e) => {
    const arrow = e.target.closest('[data-slider-dir]');
    if (!arrow) return;
    const slider = arrow.closest('[data-agency-slider]');
    if (!slider) return;
    const total = Number(slider.dataset.sliderTotal || 0);
    if (total <= 1) return;
    const dir = Number(arrow.dataset.sliderDir || 1);
    const current = Number(slider.dataset.sliderIndex || 0);
    const next = ((current + dir) % total + total) % total;
    slider.dataset.sliderIndex = String(next);
    const track = slider.querySelector('.agency-slider__track');
    if (track) track.style.transform = `translateX(-${next * 100}%)`;
    const counter = slider.querySelector('[data-slider-current]');
    if (counter) counter.textContent = String(next + 1).padStart(2, '0');
  });
}

/* ==========================================================================
   PROYECTOS DESTACADOS — Acordeones principales & Visor de Automatizaciones
   ========================================================================== */
function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const workTabs = Array.from(document.querySelectorAll('[data-work-tab]'));
const workPanels = Array.from(document.querySelectorAll('[data-work-panel]'));

function activateWorkTab(targetKey, { focusTab = false } = {}) {
  workTabs.forEach((tab) => {
    const isMatch = tab.dataset.workTab === targetKey;
    tab.classList.toggle('is-active', isMatch);
    tab.setAttribute('aria-selected', String(isMatch));
    if (isMatch && focusTab) tab.focus();
  });

  workPanels.forEach((panel) => {
    const isMatch = panel.dataset.workPanel === targetKey;
    panel.classList.toggle('is-active', isMatch);
    panel.hidden = !isMatch;
    if (isMatch) {
      panel.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
      panel.querySelectorAll('video[autoplay]').forEach((vid) => {
        vid.play?.().catch(() => {});
      });
    }
  });
}

workTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.workTab;
    if (key) activateWorkTab(key);
  });

  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % workTabs.length
          : (idx - 1 + workTabs.length) % workTabs.length;
      const nextTab = workTabs[nextIdx];
      if (nextTab?.dataset.workTab) {
        activateWorkTab(nextTab.dataset.workTab, { focusTab: true });
      }
    }
  });
});

/* Renderizado dinámico de tarjetas de Automatización desde /projects/automatizaciones.js */
const autoProjectsGrid = document.getElementById('autoProjectsGrid');
if (autoProjectsGrid && Array.isArray(AUTOMATIZACIONES)) {
  autoProjectsGrid.innerHTML = AUTOMATIZACIONES.map(
    (proj) => `
      <button
        type="button"
        class="auto-card"
        role="listitem"
        data-auto-project="${escapeAttr(proj.id)}"
        aria-label="Abrir presentación de ${escapeAttr(proj.titulo)}"
      >
        <div class="auto-card__media">
          <img
            src="${escapeAttr(proj.portada)}"
            alt="Portada de ${escapeAttr(proj.titulo)}"
            class="auto-card__img"
            loading="lazy"
            decoding="async"
          />
          <span class="auto-card__arrow" aria-hidden="true">↗</span>
        </div>
        <div class="auto-card__body">
          <span class="auto-card__tag">${escapeAttr(proj.tag || 'Automatización')}</span>
          <h4 class="auto-card__title">${escapeAttr(proj.titulo)}</h4>
          <p class="auto-card__desc">${escapeAttr(proj.descripcionCorta || '')}</p>
        </div>
      </button>
    `
  ).join('');
}

/* Modal carrusel tipo brochure a pantalla completa para Automatizaciones */
const autoModal = document.getElementById('autoModal');
const autoModalTag = document.getElementById('autoModalTag');
const autoModalTitle = document.getElementById('autoModalTitle');
const autoModalCounter = document.getElementById('autoModalCounter');
const autoModalTrack = document.getElementById('autoModalTrack');
const autoModalViewport = document.getElementById('autoModalViewport');
const autoModalDots = document.getElementById('autoModalDots');
const autoModalPrev = document.getElementById('autoModalPrev');
const autoModalNext = document.getElementById('autoModalNext');

let isAutoModalOpen = false;
let currentAutoSlides = [];
let currentAutoIndex = 0;
let lastAutoFocusEl = null;
let autoPdfRenderToken = 0;
let pdfJsPromise = null;

function loadPdfJs() {
  if (!pdfJsPromise) {
    pdfJsPromise = import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.8.69/pdf.min.mjs').then(
      async (pdfjsLib) => {
        try {
          const workerRes = await fetch(
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.8.69/pdf.worker.min.mjs'
          );
          const workerCode = await workerRes.text();
          const blobUrl = URL.createObjectURL(
            new Blob([workerCode], { type: 'application/javascript' })
          );
          pdfjsLib.GlobalWorkerOptions.workerSrc = blobUrl;
        } catch {
          // Si falla el worker por Blob, PDF.js usa el hilo principal automáticamente
        }
        return pdfjsLib;
      }
    );
  }
  return pdfJsPromise;
}

function renderAutoModalDots(slides) {
  if (!autoModalDots) return;
  autoModalDots.innerHTML = slides
    .map(
      (slide, i) => `
      <button
        type="button"
        class="auto-modal__dot ${i === 0 ? 'is-active' : ''}"
        role="tab"
        aria-selected="${i === 0 ? 'true' : 'false'}"
        aria-label="Ir a página ${i + 1}: ${escapeAttr(slide.etapa || slide.titulo || '')}"
        data-auto-dot="${i}"
      ></button>
    `
    )
    .join('');
}

async function renderPdfPresentation(proj, token) {
  try {
    const pdfjsLib = await loadPdfJs();
    const pdfDoc = await pdfjsLib.getDocument(proj.pdf).promise;
    if (!isAutoModalOpen || token !== autoPdfRenderToken) return;

    const numPages = pdfDoc.numPages;
    const slidesMeta = Array.from({ length: numPages }, (_, i) => {
      const meta = (proj.pantallas && proj.pantallas[i]) || {};
      return {
        numero: String(i + 1).padStart(2, '0'),
        etapa: meta.etapa || `Página ${i + 1}`,
        titulo: meta.titulo || `${proj.titulo} — Página ${i + 1}`,
        link: meta.link || null,
        linkLabel: meta.linkLabel || 'Abrir enlace',
        video: meta.video || null,
        videoLabel: meta.videoLabel || 'Ver video demo',
        replacePdfPage: Boolean(meta.replacePdfPage),
      };
    });

    currentAutoSlides = slidesMeta;
    autoModalTrack.innerHTML = slidesMeta
      .map(
        (slide, i) => `
        <div class="auto-modal__slide auto-modal__slide--pdf">
          <div class="auto-pdf__stage">
            <div class="auto-pdf__frame ${slide.video && slide.replacePdfPage ? 'auto-pdf__frame--video' : ''}" data-pdf-frame="${i}">
              ${
                slide.video && slide.replacePdfPage
                  ? `<video src="${escapeAttr(slide.video)}" controls playsinline preload="metadata" class="auto-pdf__video-player"></video>`
                  : `<canvas class="auto-pdf__canvas" data-pdf-canvas="${i}"></canvas>
                     <div class="auto-pdf__links" data-pdf-links="${i}"></div>
                     ${
                       slide.video
                         ? `<div class="auto-pdf__video-overlay" data-pdf-video-overlay="${i}" hidden>
                              <video src="${escapeAttr(slide.video)}" controls playsinline preload="metadata" class="auto-pdf__video-player"></video>
                              <button type="button" class="auto-pdf__video-close" data-close-pdf-video="${i}" aria-label="Volver a la diapositiva">Volver ✕</button>
                            </div>`
                         : ''
                     }`
              }
            </div>
            ${
              slide.link || (slide.video && !slide.replacePdfPage)
                ? `<div class="auto-pdf__actions">
                     ${
                       slide.video && !slide.replacePdfPage
                         ? `<button type="button" class="auto-pdf__action-btn" data-open-pdf-video="${i}">
                              <span>▶ ${escapeAttr(slide.videoLabel)}</span>
                            </button>`
                         : ''
                     }
                     ${
                       slide.link
                         ? `<a href="${escapeAttr(slide.link)}" target="_blank" rel="noopener noreferrer" class="auto-pdf__action-btn">
                              <span>${escapeAttr(slide.linkLabel)}</span>
                              <span aria-hidden="true">↗</span>
                            </a>`
                         : ''
                     }
                   </div>`
                : ''
            }
          </div>
        </div>
      `
      )
      .join('');

    renderAutoModalDots(slidesMeta);
    goToAutoSlide(0);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const renderScale = Math.max(1.5, dpr * 1.35);

    for (let pageNum = 1; pageNum <= numPages; pageNum += 1) {
      if (!isAutoModalOpen || token !== autoPdfRenderToken) return;
      if (slidesMeta[pageNum - 1]?.replacePdfPage && slidesMeta[pageNum - 1]?.video) continue;
      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: renderScale });

      const canvas = autoModalTrack.querySelector(`[data-pdf-canvas="${pageNum - 1}"]`);
      const linksLayer = autoModalTrack.querySelector(`[data-pdf-links="${pageNum - 1}"]`);
      const frame = autoModalTrack.querySelector(`[data-pdf-frame="${pageNum - 1}"]`);
      if (!canvas || !frame) continue;

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      frame.style.aspectRatio = `${viewport.width} / ${viewport.height}`;

      const ctx = canvas.getContext('2d', { alpha: false });
      await page.render({ canvasContext: ctx, viewport }).promise;

      if (linksLayer) {
        const annotations = await page.getAnnotations();
        const linkAnnots = annotations.filter((a) => a.subtype === 'Link' && a.url);
        linksLayer.innerHTML = linkAnnots
          .map((annot) => {
            const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(annot.rect);
            const left = (Math.min(x1, x2) / viewport.width) * 100;
            const top = (Math.min(y1, y2) / viewport.height) * 100;
            const width = (Math.abs(x2 - x1) / viewport.width) * 100;
            const height = (Math.abs(y2 - y1) / viewport.height) * 100;
            return `<a
              href="${escapeAttr(annot.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="auto-pdf__link-hotspot"
              style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%;width:${width.toFixed(2)}%;height:${height.toFixed(2)}%;"
              aria-label="Abrir enlace externo (${escapeAttr(annot.url)})"
            ></a>`;
          })
          .join('');
      }
    }
  } catch (err) {
    if (!isAutoModalOpen || token !== autoPdfRenderToken) return;
    // Fallback limpio con iframe nativo del navegador si falla la carga remota de PDF.js
    autoModalTrack.innerHTML = `
      <div class="auto-modal__slide auto-modal__slide--pdf">
        <div class="auto-pdf__stage">
          <iframe src="${escapeAttr(proj.pdf)}" title="Presentación ${escapeAttr(proj.titulo)}" class="auto-pdf__fallback-iframe"></iframe>
        </div>
      </div>
    `;
    currentAutoSlides = [{ numero: '01', etapa: 'Presentación PDF' }];
    renderAutoModalDots(currentAutoSlides);
    goToAutoSlide(0);
  }
}

function renderAutoSlideMedia(slide, projTitle) {
  if (slide.video) {
    return `<video src="${escapeAttr(slide.video)}" controls playsinline preload="metadata" class="auto-slide__media"></video>`;
  }
  if (slide.imagen) {
    return `<img src="${escapeAttr(slide.imagen)}" alt="${escapeAttr(`${projTitle} — ${slide.titulo}`)}" class="auto-slide__media" loading="lazy" decoding="async" />`;
  }
  return `
    <div class="auto-slide__placeholder" aria-hidden="true">
      <span class="auto-slide__placeholder-num">${escapeAttr(slide.numero || '')}</span>
      <span class="auto-slide__placeholder-stage">${escapeAttr(slide.etapa || '')}</span>
      <p class="auto-slide__placeholder-hint">Espacio preparado para cargar imagen, diagrama o video en <code>/projects/automatizaciones.js</code></p>
    </div>
  `;
}

function goToAutoSlide(idx) {
  if (!currentAutoSlides.length || !autoModalTrack) return;
  const total = currentAutoSlides.length;
  currentAutoIndex = ((idx % total) + total) % total;

  autoModalTrack.querySelectorAll('video').forEach((v) => v.pause());
  autoModalTrack.style.transform = `translate3d(-${currentAutoIndex * 100}%, 0, 0)`;

  if (autoModalCounter) {
    autoModalCounter.textContent = `${String(currentAutoIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  if (autoModalDots) {
    autoModalDots.querySelectorAll('.auto-modal__dot').forEach((dot, i) => {
      const active = i === currentAutoIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }
}

function stepAutoSlide(delta) {
  if (!isAutoModalOpen) return;
  goToAutoSlide(currentAutoIndex + delta);
}

function openAutoModal(projectId) {
  const proj = AUTOMATIZACIONES.find((p) => p.id === projectId);
  if (!proj || !autoModal || !autoModalTrack || !autoModalDots) return;

  lastAutoFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  autoPdfRenderToken += 1;
  const token = autoPdfRenderToken;
  currentAutoIndex = 0;

  if (autoModalTag) autoModalTag.textContent = proj.tag || 'AUTOMATIZACIÓN';
  if (autoModalTitle) autoModalTitle.textContent = proj.titulo;

  if (proj.pdf) {
    currentAutoSlides = Array.isArray(proj.pantallas) && proj.pantallas.length
      ? proj.pantallas
      : [{ numero: '01', etapa: 'Cargando' }];
    autoModalTrack.innerHTML = `
      <div class="auto-modal__slide auto-modal__slide--pdf">
        <div class="auto-pdf__loading">Cargando presentación de ${escapeAttr(proj.titulo)}...</div>
      </div>
    `;
    renderAutoModalDots(currentAutoSlides);
    goToAutoSlide(0);
    isAutoModalOpen = true;
    autoModal.classList.add('is-open');
    autoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    document.getElementById('autoModalCloseBtn')?.focus();
    renderPdfPresentation(proj, token);
    return;
  }

  currentAutoSlides = Array.isArray(proj.pantallas) ? proj.pantallas : [];

  autoModalTrack.innerHTML = currentAutoSlides
    .map(
      (slide) => `
      <div class="auto-modal__slide">
        <div class="auto-slide__visual">
          ${renderAutoSlideMedia(slide, proj.titulo)}
        </div>
        <div class="auto-slide__copy">
          <span class="auto-slide__eyebrow">${escapeAttr(slide.numero || '')} — ${escapeAttr(slide.etapa || '')}</span>
          <h3 class="auto-slide__title">${escapeAttr(slide.titulo || '')}</h3>
          <p class="auto-slide__text">${escapeAttr(slide.texto || '')}</p>
        </div>
      </div>
    `
    )
    .join('');

  renderAutoModalDots(currentAutoSlides);

  goToAutoSlide(0);
  isAutoModalOpen = true;
  autoModal.classList.add('is-open');
  autoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  document.getElementById('autoModalCloseBtn')?.focus();
}

function closeAutoModal() {
  if (!autoModal || !isAutoModalOpen) return;
  isAutoModalOpen = false;
  autoModalTrack?.querySelectorAll('video').forEach((v) => v.pause());
  autoModal.classList.remove('is-open');
  autoModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastAutoFocusEl && typeof lastAutoFocusEl.focus === 'function') {
    lastAutoFocusEl.focus();
  }
  lastAutoFocusEl = null;
}

autoProjectsGrid?.addEventListener('click', (e) => {
  const card = e.target.closest('[data-auto-project]');
  if (card) openAutoModal(card.dataset.autoProject);
});

autoModalPrev?.addEventListener('click', () => stepAutoSlide(-1));
autoModalNext?.addEventListener('click', () => stepAutoSlide(1));

autoModalDots?.addEventListener('click', (e) => {
  const dot = e.target.closest('[data-auto-dot]');
  if (dot) goToAutoSlide(Number(dot.dataset.autoDot));
});

autoModalTrack?.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open-pdf-video]');
  if (openBtn) {
    const idx = openBtn.getAttribute('data-open-pdf-video');
    const overlay = autoModalTrack.querySelector(`[data-pdf-video-overlay="${idx}"]`);
    if (overlay) {
      overlay.hidden = false;
      overlay.querySelector('video')?.play?.().catch(() => {});
    }
    return;
  }

  const closeBtn = e.target.closest('[data-close-pdf-video]');
  if (closeBtn) {
    const idx = closeBtn.getAttribute('data-close-pdf-video');
    const overlay = autoModalTrack.querySelector(`[data-pdf-video-overlay="${idx}"]`);
    if (overlay) {
      const vid = overlay.querySelector('video');
      vid?.pause();
      overlay.hidden = true;
    }
  }
});

autoModal?.querySelectorAll('[data-close-auto-modal]').forEach((el) => {
  el.addEventListener('click', closeAutoModal);
});

// Soporte de swipe táctil en celular dentro del modal de Automatizaciones
if (autoModalViewport) {
  let touchStartX = 0;
  let touchStartY = 0;
  autoModalViewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  autoModalViewport.addEventListener(
    'touchend',
    (e) => {
      if (!isAutoModalOpen || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        stepAutoSlide(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   FONDO DINÁMICO CONECTADO — Parallax de luces en scroll & Glow de puntero
   ========================================================================== */
if (!prefersReducedMotion) {
  const bgParallaxEls = Array.from(document.querySelectorAll('[data-bg-parallax]'));
  if (bgParallaxEls.length) {
    let parallaxRaf = 0;
    const updateBgParallax = () => {
      parallaxRaf = 0;
      const vh = window.innerHeight || 900;
      bgParallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-bg-parallax') || '0.06');
        const rect = el.parentElement?.getBoundingClientRect();
        if (!rect) return;
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const shift = Math.max(-90, Math.min(90, -centerOffset * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    };

    const requestBgParallax = () => {
      if (!parallaxRaf) {
        parallaxRaf = requestAnimationFrame(updateBgParallax);
      }
    };

    window.addEventListener('scroll', requestBgParallax, { passive: true });
    window.addEventListener('resize', requestBgParallax, { passive: true });
    updateBgParallax();
  }

  const ambientCursorGlow = document.getElementById('ambientCursorGlow');
  if (ambientCursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let glowRaf = 0;

    const tickCursorGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      ambientCursorGlow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        glowRaf = requestAnimationFrame(tickCursorGlow);
      } else {
        glowRaf = 0;
      }
    };

    window.addEventListener(
      'mousemove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!ambientCursorGlow.classList.contains('is-visible')) {
          ambientCursorGlow.classList.add('is-visible');
        }
        if (!glowRaf) {
          glowRaf = requestAnimationFrame(tickCursorGlow);
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      ambientCursorGlow.classList.remove('is-visible');
    });
  }
}

/* Video de presentación: arranca pausado, play central, con sonido y luego controles */
const introVideo = document.getElementById('introVideo');
const introVideoPlay = document.getElementById('introVideoPlay');
if (introVideo && introVideoPlay) {
  introVideoPlay.addEventListener('click', () => {
    introVideo.currentTime = 0;
    introVideo.muted = false;
    introVideo.controls = true;
    introVideoPlay.hidden = true;
    introVideo.play().catch(() => {
      introVideoPlay.hidden = false;
    });
  });
  introVideo.addEventListener('pause', () => {
    if (introVideo.ended) introVideoPlay.hidden = false;
  });
}

/* ==========================================================================
   ICONOS FLOTANTES DE HERRAMIENTAS (EXCLUSIVO DE #about)
   ========================================================================== */
const aboutFloatField = document.getElementById('aboutFloatField');
const aboutSectionEl = document.getElementById('about');
if (aboutFloatField && aboutSectionEl && !prefersReducedMotion) {
  const TOOL_ICONS = [
    'photoshop.svg',
    'illustrator.svg',
    'aftereffects.svg',
    'premiere.svg',
    'capcut.svg',
    'canva.svg',
    'chatgpt.svg',
    'claude.svg',
    'gemini.svg',
    'antigravity.svg',
    'higgsfield.svg',
    'midjourney.svg',
    'elevenlabs.svg',
    'trello.svg',
    'asana.svg',
    'clickup.svg',
    'notion.svg',
    'googlesheets.svg',
    'googleappsscript.svg',
    'vercel.svg',
    'github.svg',
  ];

  const isMobileViewport = window.innerWidth < 680;
  const iconPool = isMobileViewport
    ? [...TOOL_ICONS, ...TOOL_ICONS.slice(0, 7)]
    : [...TOOL_ICONS, ...TOOL_ICONS];

  const rand = (min, max) => min + Math.random() * (max - min);
  const pickDir = () => (Math.random() < 0.5 ? -1 : 1);

  let fieldW = aboutFloatField.clientWidth || window.innerWidth;
  let fieldH = aboutFloatField.clientHeight || 720;

  // En coordenadas locales de #about, y = 0 ya coincide exactamente con la base del header
  // y fieldH coincide con el borde superior de la barra naranja (.trusted-bar).
  // No depende del scroll, evitando que los íconos se compriman en una misma franja al bajar.
  const getBounds = () => ({
    w: aboutFloatField.clientWidth || fieldW,
    h: aboutFloatField.clientHeight || fieldH,
    minY: 0,
  });

  // Mezclar el pool para que los íconos repetidos no queden contiguos
  for (let i = iconPool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [iconPool[i], iconPool[j]] = [iconPool[j], iconPool[i]];
  }

  const pickAngle = () => {
    let a = rand(0, Math.PI * 2);
    // Evitar ángulos casi planos para que cada ícono recorra todo el alto con independencia
    if (Math.abs(Math.sin(a)) < 0.28) {
      a += (Math.sin(a) >= 0 ? 1 : -1) * 0.35;
    }
    return a;
  };

  const initialBounds = getBounds();
  const totalIcons = iconPool.length;
  const gridCols = isMobileViewport ? 4 : 7;
  const gridRows = Math.ceil(totalIcons / gridCols);

  const particles = iconPool.map((file, idx) => {
    const size = isMobileViewport ? rand(24, 34) : rand(28, 44);
    const img = document.createElement('img');
    img.src = `/assets/tools/${file}`;
    img.alt = '';
    img.className = 'about-float-icon';
    img.decoding = 'async';
    img.style.width = `${size.toFixed(0)}px`;
    img.style.height = `${size.toFixed(0)}px`;
    img.style.opacity = rand(0.09, 0.165).toFixed(3);

    // Distribución estratificada inicial en todo el ancho y todo el alto de la sección
    const col = idx % gridCols;
    const row = Math.floor(idx / gridCols);
    const cellW = Math.max(80, initialBounds.w) / gridCols;
    const cellH = Math.max(240, initialBounds.h) / gridRows;
    const initX = Math.min(
      Math.max(0, col * cellW + rand(0.08, 0.88) * cellW),
      Math.max(40, initialBounds.w - size)
    );
    const initY = Math.min(
      Math.max(0, row * cellH + rand(0.08, 0.88) * cellH),
      Math.max(40, initialBounds.h - size)
    );
    const initRot = rand(0, 360);
    img.style.transform = `translate3d(${initX.toFixed(1)}px, ${initY.toFixed(1)}px, 0) rotate(${initRot.toFixed(1)}deg)`;
    aboutFloatField.appendChild(img);

    const speed = rand(18, 38);
    const angle = pickAngle();
    const vr = pickDir() * rand(10, 26);

    return {
      el: img,
      size,
      x: initX,
      y: initY,
      speed,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      turnRate: pickDir() * rand(0.04, 0.22),
      nextCourseChange: rand(2.5, 7.5),
      rot: initRot,
      vr,
      targetVr: vr,
      nextSpinChange: rand(2.5, 6.5),
    };
  });

  let floatRaf = 0;
  let lastTs = 0;
  let isAboutVisible = true;

  const stepFloatField = (ts) => {
    if (!isAboutVisible || document.hidden) {
      floatRaf = 0;
      lastTs = 0;
      return;
    }

    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const { w, h, minY } = getBounds();
    // Si la sección crece (por ejemplo al abrir un acordeón), reescalar suavemente en altura
    if (h > fieldH + 40 && fieldH > 0) {
      const ratio = h / fieldH;
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].y = Math.min(h - particles[i].size, particles[i].y * ratio);
      }
    }
    fieldW = w;
    fieldH = h;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];

      // Curvatura individual suave para que cada ícono tenga trayectoria propia e independiente
      p.nextCourseChange -= dt;
      if (p.nextCourseChange <= 0) {
        p.turnRate = pickDir() * rand(0.03, 0.24);
        p.nextCourseChange = rand(3.0, 8.0);
      }
      const curAngle = Math.atan2(p.vy, p.vx) + p.turnRate * dt;
      p.vx = Math.cos(curAngle) * p.speed;
      p.vy = Math.sin(curAngle) * p.speed;

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Giro sin sentido fijo: cambia de dirección/velocidad suavemente con el tiempo
      p.nextSpinChange -= dt;
      if (p.nextSpinChange <= 0) {
        p.targetVr = pickDir() * rand(10, 30);
        p.nextSpinChange = rand(2.8, 7.0);
      }
      p.vr += (p.targetVr - p.vr) * Math.min(1, dt * 1.4);
      p.rot = (p.rot + p.vr * dt) % 360;

      // Al salir por un lado de la pantalla, aparece por el lado opuesto
      if (p.x > fieldW) {
        p.x = -p.size;
      } else if (p.x < -p.size) {
        p.x = fieldW;
      }

      // Rebote individual contra la base del header (techo) y la barra naranja (piso)
      const maxY = Math.max(minY, fieldH - p.size);
      if (p.y <= minY) {
        p.y = minY;
        p.vy = Math.abs(p.vy);
        // Pequeña variación angular al rebotar para que no salgan en paralelo
        const bounceAngle = Math.atan2(p.vy, p.vx) + rand(-0.22, 0.22);
        p.vx = Math.cos(bounceAngle) * p.speed;
        p.vy = Math.max(8, Math.abs(Math.sin(bounceAngle) * p.speed));
        p.targetVr = pickDir() * rand(12, 32);
      } else if (p.y >= maxY) {
        p.y = maxY;
        p.vy = -Math.abs(p.vy);
        const bounceAngle = Math.atan2(p.vy, p.vx) + rand(-0.22, 0.22);
        p.vx = Math.cos(bounceAngle) * p.speed;
        p.vy = -Math.max(8, Math.abs(Math.sin(bounceAngle) * p.speed));
        p.targetVr = pickDir() * rand(12, 32);
      }

      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.rot.toFixed(1)}deg)`;
    }

    floatRaf = requestAnimationFrame(stepFloatField);
  };

  const startFloatField = () => {
    if (!floatRaf && isAboutVisible && !document.hidden) {
      lastTs = 0;
      floatRaf = requestAnimationFrame(stepFloatField);
    }
  };

  if ('IntersectionObserver' in window) {
    const aboutObs = new IntersectionObserver(
      (entries) => {
        isAboutVisible = Boolean(entries[0]?.isIntersecting);
        if (isAboutVisible) startFloatField();
      },
      { threshold: 0.02 }
    );
    aboutObs.observe(aboutSectionEl);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) startFloatField();
  });

  startFloatField();
}

/* ==========================================================================
   RAMIRO SUPPH® — Interacciones, Navegación y Microanimaciones (Fase 1)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Reloj en vivo de Buenos Aires (UTC-3 / ART)
  ------------------------------------------------------------------------- */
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
      const formatted = `${formatter.format(new Date())} ART`;
      clockNodes.forEach((node) => {
        node.textContent = formatted;
      });
    } catch {
      clockNodes.forEach((node) => {
        node.textContent = 'ART';
      });
    }
  }

  updateBuenosAiresClock();
  window.setInterval(updateBuenosAiresClock, 15000);

  /* ------------------------------------------------------------------------
     2. Header dinámico (scroll + cambio automático de contraste en Selected Works)
  ------------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const worksSection = document.getElementById('work');
  const navLinks = document.querySelectorAll('.site-nav__link');
  const sections = ['about', 'work', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHeaderState() {
    if (!header) return;
    const scrollY = window.scrollY;
    header.classList.toggle('is-scrolled', scrollY > 24);

    if (worksSection) {
      const rect = worksSection.getBoundingClientRect();
      const headerMid = (header.offsetHeight || 76) * 0.5;
      const inDarkZone = rect.top <= headerMid && rect.bottom > headerMid;
      header.classList.toggle('is-dark-zone', inDarkZone);
    }

    // Estado activo en la navegación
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

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', updateHeaderState);
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Menú Mobile Fullscreen
  ------------------------------------------------------------------------- */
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
    document.body.classList.toggle('is-locked', open);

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

  /* ------------------------------------------------------------------------
     4. Coreografía de revelado al scroll (IntersectionObserver)
  ------------------------------------------------------------------------- */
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
      // Pequeño stagger para tarjetas dentro de grillas
      if (el.classList.contains('brand-card')) {
        const cardIndex = Array.from(el.parentElement?.children || []).indexOf(el);
        el.style.transitionDelay = `${Math.min(cardIndex * 55, 280)}ms`;
      } else if (el.classList.contains('matrix-block')) {
        el.style.transitionDelay = `${(index % 3) * 65}ms`;
      }
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach((el) => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------------------------
     5. Cursor Editorial Personalizado + Micro-interacción en las 7 marcas
  ------------------------------------------------------------------------- */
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

    // Expansión del cursor sobre las tarjetas de marcas
    brandCards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        if (cursorLabel) {
          cursorLabel.textContent = card.dataset.cursor || 'VER ↗';
        }
        cursor.classList.add('is-expanded');
      });

      card.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-expanded');
        card.style.transform = '';
      });

      // Sutil desplazamiento magnético al mover el mouse sobre la marca
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translate3d(${relX * 6}px, ${relY * 6}px, 0)`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Navegación inicial de Selected Works (Modal Fase 1 -> Fase 2)
  ------------------------------------------------------------------------- */
  const brandModal = document.getElementById('brandModal');
  const modalBrandName = document.getElementById('modalBrandName');
  const modalBrandLogo = document.getElementById('modalBrandLogo');
  const modalCloseTriggers = document.querySelectorAll('[data-close-modal]');
  let lastFocusedTrigger = null;

  function openBrandModal(card) {
    if (!brandModal || !modalBrandName || !modalBrandLogo) return;
    lastFocusedTrigger = card;

    const brandName = card.dataset.brand || '';
    const logoSlot = card.querySelector('.brand-card__logo-slot');

    modalBrandName.textContent = brandName;
    modalBrandLogo.innerHTML = logoSlot ? logoSlot.innerHTML : '';

    brandModal.classList.add('is-open');
    brandModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');

    const closeBtn = brandModal.querySelector('.brand-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeBrandModal() {
    if (!brandModal) return;
    brandModal.classList.remove('is-open');
    brandModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');

    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  brandCards.forEach((card) => {
    card.addEventListener('click', () => openBrandModal(card));
  });

  modalCloseTriggers.forEach((trigger) => {
    trigger.addEventListener('click', closeBrandModal);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (brandModal?.classList.contains('is-open')) closeBrandModal();
      if (mobileMenu?.classList.contains('is-open')) setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     7. Notificación sutil para enlaces de contacto configurables
  ------------------------------------------------------------------------- */
  const toast = document.getElementById('siteToast');
  const contactTrigger = document.getElementById('contactTrigger');
  const comingLinks = document.querySelectorAll('[data-coming]');
  let toastTimeout = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  if (contactTrigger) {
    contactTrigger.addEventListener('click', () => {
      showToast('Espacio listo para vincular tu email profesional.');
    });
  }

  comingLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const network = link.dataset.coming || 'enlace';
      showToast(`Enlace de ${network} listo para configurar con tu perfil.`);
    });
  });
})();

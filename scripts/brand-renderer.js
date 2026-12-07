/* ==========================================================================
   RAMIRO SUPPH® — Renderizador modular de páginas internas por marca (Fase 3)
   Genera composiciones diferenciadas para cada marca sin duplicar código.
   ========================================================================== */

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderBrandLogo(brand) {
  if (brand.logo) {
    return `<img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.name)}" class="brand-official-logo" />`;
  }
  return brand.logoSvg;
}

function getUniqueDisciplines(brand) {
  const seen = new Set();
  const list = [];
  (brand.trabajos || []).forEach((item) => {
    if (item.disciplina && !seen.has(item.disciplina)) {
      seen.add(item.disciplina);
      list.push(item.disciplina);
    }
  });
  return list;
}

function renderMediaFigure(media, brandName, workName, kind = 'image') {
  const ratio = media.ratio || '16/9';
  const ratioClass = `ratio-${ratio.replace('/', '-')}`;
  const label = escapeHtml(media.label || media.titulo || 'PIEZA VISUAL');
  const hint = escapeHtml(media.hint || '');

  if (kind === 'video') {
    if (media.embedUrl) {
      return `
        <figure class="media-card media-card--video ${ratioClass}">
          <div class="media-card__frame">
            <iframe
              src="${escapeHtml(media.embedUrl)}"
              title="${label}"
              loading="lazy"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <figcaption class="media-card__caption">
            <span>${label}</span>
            <span>${escapeHtml(ratio.replace('/', ':'))}</span>
          </figcaption>
        </figure>
      `;
    }

    if (media.src) {
      return `
        <figure class="media-card media-card--video ${ratioClass}">
          <div class="media-card__frame">
            <video
              controls
              playsinline
              preload="metadata"
              ${media.poster ? `poster="${escapeHtml(media.poster)}"` : ''}
            >
              <source src="${escapeHtml(media.src)}" type="video/mp4" />
            </video>
          </div>
          <figcaption class="media-card__caption">
            <span>${label}</span>
            <span>${escapeHtml(ratio.replace('/', ':'))}</span>
          </figcaption>
        </figure>
      `;
    }

    return `
      <figure class="media-card media-card--video media-card--placeholder proj-reveal ${ratioClass}">
        <button
          type="button"
          class="media-placeholder-btn"
          data-media-preview="video"
          data-media-title="${label}"
          data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
          data-media-hint="${hint}"
          data-media-ratio="${escapeHtml(ratio.replace('/', ':'))}"
        >
          <span class="media-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
          <span class="media-play-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19" /></svg>
          </span>
          <span class="media-tag">VIDEO // ${escapeHtml(ratio.replace('/', ':'))}</span>
          <span class="media-title">${label}</span>
          <span class="media-hint">${hint}</span>
        </button>
      </figure>
    `;
  }

  // Imagen real o placeholder editorial elegante
  if (media.src) {
    return `
      <figure class="media-card media-card--image proj-reveal ${ratioClass}">
        <button
          type="button"
          class="media-img-trigger"
          data-media-preview="image"
          data-media-src="${escapeHtml(media.src)}"
          data-media-title="${label}"
          data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
        >
          <img src="${escapeHtml(media.src)}" alt="${label}" loading="lazy" decoding="async" />
        </button>
        <figcaption class="media-card__caption">
          <span>${label}</span>
          <span>${escapeHtml(ratio.replace('/', ':'))}</span>
        </figcaption>
      </figure>
    `;
  }

  return `
    <figure class="media-card media-card--image media-card--placeholder proj-reveal ${ratioClass}">
      <button
        type="button"
        class="media-placeholder-btn"
        data-media-preview="placeholder"
        data-media-title="${label}"
        data-media-sub="${escapeHtml(brandName)} · ${escapeHtml(workName)}"
        data-media-hint="${hint}"
        data-media-ratio="${escapeHtml(ratio.replace('/', ':'))}"
      >
        <span class="media-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
        <span class="media-tag">IMAGEN // ${escapeHtml(ratio.replace('/', ':'))}</span>
        <span class="media-title">${label}</span>
        <span class="media-hint">${hint}</span>
      </button>
    </figure>
  `;
}

function renderHeroPresentation(brand, disciplines) {
  const heroMediaHtml = renderMediaFigure(
    brand.heroMedia,
    brand.name,
    'Presentación visual',
    brand.heroMedia?.type === 'video' ? 'video' : 'image'
  );

  const disciplinesBadges = disciplines
    .map((d) => `<span class="brand-disc-tag">${escapeHtml(d)}</span>`)
    .join('');

  const topMeta = `
    <div class="proj-hero__meta">
      <span class="proj-badge">TRABAJO SELECCIONADO // ${escapeHtml(brand.index)}</span>
      <span class="proj-route">/proyectos/${escapeHtml(brand.slug)}</span>
    </div>
  `;

  // Composición 1: Cinematic Reel (FAITH STUDIO) — Reel 21:9 protagonista arriba
  if (brand.layout === 'cinematic-reel') {
    return `
      <section class="proj-hero proj-hero--cinematic" id="projOverview">
        ${topMeta}
        <div class="proj-hero__cinema-frame">${heroMediaHtml}</div>
        <div class="proj-hero__cinema-copy">
          <div class="proj-hero__identity">
            <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
            <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          </div>
          <div class="proj-hero__intro-col">
            <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
        </div>
      </section>
    `;
  }

  // Composición 2: Campaign Poster (CAPITANO AGENCY) — Banda bermellón de alto impacto
  if (brand.layout === 'campaign-poster') {
    return `
      <section class="proj-hero proj-hero--poster" id="projOverview">
        ${topMeta}
        <div class="proj-poster-banner">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
        </div>
        <div class="proj-poster-lower">
          <div class="proj-poster-intro">
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
          <div class="proj-poster-media">${heroMediaHtml}</div>
        </div>
      </section>
    `;
  }

  // Composición 3: Kinetic Studio (PLUXI) — Encabezado centrado + marco ancho dinámico
  if (brand.layout === 'kinetic-studio') {
    return `
      <section class="proj-hero proj-hero--kinetic" id="projOverview">
        ${topMeta}
        <div class="proj-kinetic-head">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
          <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
          <div class="brand-disc-list">${disciplinesBadges}</div>
        </div>
        <div class="proj-kinetic-media">${heroMediaHtml}</div>
      </section>
    `;
  }

  // Composición 4: Lab Archive (ESCUELA DA VINCI) — Índice monumental + columna experimental
  if (brand.layout === 'lab-archive') {
    return `
      <section class="proj-hero proj-hero--lab" id="projOverview">
        ${topMeta}
        <div class="proj-lab-grid">
          <div class="proj-lab-num" aria-hidden="true">${escapeHtml(brand.index)}</div>
          <div class="proj-lab-main">
            <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
            <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
            <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
            <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
            <div class="brand-disc-list">${disciplinesBadges}</div>
          </div>
          <div class="proj-lab-media">${heroMediaHtml}</div>
        </div>
      </section>
    `;
  }

  // Composiciones 5, 6 y 7: editorial-split (MACABI), gallery-light (PUEY), tech-blueprint (TECNOLOGÍA M)
  // Cada una se estiliza con proporciones, superficies y detalles propios vía [data-layout]
  return `
    <section class="proj-hero proj-hero--split" id="projOverview">
      ${topMeta}
      <div class="proj-split-grid">
        <div class="proj-split-copy">
          <div class="proj-hero__logo" aria-hidden="true">${renderBrandLogo(brand)}</div>
          <h2 class="proj-hero__title" id="projectTitle">${escapeHtml(brand.name)}</h2>
          <p class="proj-hero__context">${escapeHtml(brand.context)}</p>
          <p class="proj-hero__intro">${escapeHtml(brand.intro)}</p>
          <div class="brand-disc-list">${disciplinesBadges}</div>
        </div>
        <div class="proj-split-media">${heroMediaHtml}</div>
      </div>
    </section>
  `;
}

function renderWorkArticle(brand, work, index, totalWorks) {
  const hasGallery = Array.isArray(work.galeria) && work.galeria.length > 0;
  const hasVideos = Array.isArray(work.videos) && work.videos.length > 0;
  const hasDeliverables = Array.isArray(work.piezasFinales) && work.piezasFinales.length > 0;

  const galleryGridClass =
    work.galeria?.length === 1
      ? 'work-gallery--single'
      : work.galeria?.length === 2
        ? 'work-gallery--duo'
        : 'work-gallery--trio';

  const galleryHtml = hasGallery
    ? `
      <div class="work-media-block">
        <div class="work-media-head">
          <span>GALERÍA DE IMÁGENES</span>
          <span>${String(work.galeria.length).padStart(2, '0')} PIEZAS</span>
        </div>
        <div class="work-gallery ${galleryGridClass}">
          ${work.galeria.map((img) => renderMediaFigure(img, brand.name, work.nombre, 'image')).join('')}
        </div>
      </div>
    `
    : '';

  const videosHtml = hasVideos
    ? `
      <div class="work-media-block">
        <div class="work-media-head">
          <span>VIDEOS Y ANIMACIÓN</span>
          <span>${String(work.videos.length).padStart(2, '0')} VIDEOS</span>
        </div>
        <div class="work-videos ${work.videos.length === 1 ? 'work-videos--single' : 'work-videos--multi'}">
          ${work.videos.map((vid) => renderMediaFigure(vid, brand.name, work.nombre, 'video')).join('')}
        </div>
      </div>
    `
    : '';

  const deliverablesHtml = hasDeliverables
    ? `
      <div class="work-deliverables">
        <span class="work-detail-label">PIEZAS FINALES</span>
        <ul class="work-deliverables__list">
          ${work.piezasFinales.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>
    `
    : '';

  const prevWork = index > 0 ? brand.trabajos[index - 1] : null;
  const nextWork = index < totalWorks - 1 ? brand.trabajos[index + 1] : null;

  return `
    <article
      class="work-case proj-reveal"
      id="work-${escapeHtml(work.id)}"
      data-work-id="${escapeHtml(work.id)}"
      data-discipline="${escapeHtml(work.disciplina)}"
    >
      <header class="work-case__header">
        <div class="work-case__meta">
          <span class="work-case__num">${escapeHtml(work.numero)}</span>
          <span class="work-case__discipline">${escapeHtml(work.disciplina)}</span>
        </div>
        <h3 class="work-case__title">${escapeHtml(work.nombre)}</h3>
      </header>

      <div class="work-case__story">
        <div class="work-story-item">
          <span class="work-detail-label">CONTEXTO</span>
          <p>${escapeHtml(work.contexto)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">OBJETIVO</span>
          <p>${escapeHtml(work.objetivo)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">CONCEPTO CREATIVO</span>
          <p>${escapeHtml(work.conceptoCreativo)}</p>
        </div>
        <div class="work-story-item">
          <span class="work-detail-label">DESARROLLO</span>
          <p>${escapeHtml(work.desarrollo)}</p>
        </div>
      </div>

      ${deliverablesHtml}
      ${galleryHtml}
      ${videosHtml}

      ${
        totalWorks > 1
          ? `
        <div class="work-case__nav">
          ${
            prevWork
              ? `<button type="button" class="work-step-btn" data-jump-work="${escapeHtml(prevWork.id)}">← ${escapeHtml(prevWork.numero)} ${escapeHtml(prevWork.nombre)}</button>`
              : `<span></span>`
          }
          ${
            nextWork
              ? `<button type="button" class="work-step-btn work-step-btn--next" data-jump-work="${escapeHtml(nextWork.id)}">${escapeHtml(nextWork.numero)} ${escapeHtml(nextWork.nombre)} →</button>`
              : `<span></span>`
          }
        </div>
      `
          : ''
      }
    </article>
  `;
}

function renderBrandContactSheet(brand) {
  const items = [];
  (brand.trabajos || []).forEach((work) => {
    (work.galeria || []).forEach((img) => {
      items.push({ kind: 'image', media: img, workName: work.nombre, disciplina: work.disciplina });
    });
    (work.videos || []).forEach((vid) => {
      items.push({ kind: 'video', media: vid, workName: work.nombre, disciplina: work.disciplina });
    });
  });

  if (!items.length) return '';

  return `
    <section class="proj-gallery-overview" id="projGallery" aria-label="Galería general de ${escapeHtml(brand.name)}">
      <div class="proj-section-label">
        <span>03 // GALERÍA DE TRABAJOS</span>
        <span>${String(items.length).padStart(2, '0')} ARCHIVOS PREPARADOS</span>
      </div>
      <div class="contact-sheet-grid">
        ${items
          .map(
            (entry, i) => `
            <div class="contact-sheet-item ${i === 0 ? 'contact-sheet-item--lead' : ''}">
              ${renderMediaFigure(entry.media, brand.name, entry.workName, entry.kind)}
            </div>
          `
          )
          .join('')}
      </div>
    </section>
  `;
}

export function renderBrandPageHtml(brand, adjacent) {
  const disciplines = getUniqueDisciplines(brand);
  const works = brand.trabajos || [];

  const filterBarHtml =
    disciplines.length > 0
      ? `
      <div class="discipline-filter" role="tablist" aria-label="Filtrar trabajos por disciplina">
        <button type="button" class="filter-pill is-active" data-filter-discipline="ALL" role="tab" aria-selected="true">
          TODOS <span class="filter-pill__count">${works.length}</span>
        </button>
        ${disciplines
          .map((disc) => {
            const count = works.filter((w) => w.disciplina === disc).length;
            return `
              <button type="button" class="filter-pill" data-filter-discipline="${escapeHtml(disc)}" role="tab" aria-selected="false">
                ${escapeHtml(disc)} <span class="filter-pill__count">${count}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `
      : '';

  const workIndexNavHtml =
    works.length > 1
      ? `
      <nav class="work-quick-index" aria-label="Navegación entre trabajos de ${escapeHtml(brand.name)}">
        ${works
          .map(
            (w) => `
            <button type="button" class="work-index-pill" data-jump-work="${escapeHtml(w.id)}" data-discipline="${escapeHtml(w.disciplina)}">
              <span class="work-index-pill__num">${escapeHtml(w.numero)}</span>
              <span class="work-index-pill__name">${escapeHtml(w.nombre)}</span>
            </button>
          `
          )
          .join('')}
      </nav>
    `
      : '';

  return `
    <div class="brand-experience" data-layout="${escapeHtml(brand.layout)}">
      ${renderHeroPresentation(brand, disciplines)}

      <section class="proj-works-section" id="projWorks" aria-label="Proyectos de ${escapeHtml(brand.name)}">
        <div class="proj-section-label">
          <span>02 // PROYECTOS Y DISCIPLINAS</span>
          <span>${String(works.length).padStart(2, '0')} TRABAJOS</span>
        </div>

        ${filterBarHtml}
        ${workIndexNavHtml}

        <div class="works-stack" id="worksStack">
          ${works.map((work, i) => renderWorkArticle(brand, work, i, works.length)).join('')}
        </div>
      </section>

      ${renderBrandContactSheet(brand)}

      <section class="proj-switcher" id="projSwitcher" aria-label="Navegar a otra marca">
        <div class="proj-section-label">
          <span>04 // SIGUIENTE MARCA</span>
          <span>TRABAJOS SELECCIONADOS (07)</span>
        </div>

        <div class="proj-switcher__grid">
          <button type="button" class="proj-switch-card" data-switch-brand="${escapeHtml(adjacent.prev.slug)}" data-switch-dir="-1">
            <span class="proj-switch-card__dir">← ANTERIOR</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.prev.name)}</span>
          </button>

          <button type="button" class="proj-switch-card proj-switch-card--next" data-switch-brand="${escapeHtml(adjacent.next.slug)}" data-switch-dir="1">
            <span class="proj-switch-card__dir">SIGUIENTE →</span>
            <span class="proj-switch-card__name">${escapeHtml(adjacent.next.name)}</span>
          </button>
        </div>

        <div class="proj-switcher__return">
          <button type="button" class="btn-editorial btn-editorial--light" data-close-project>
            <span>VOLVER AL PORTAFOLIO</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </section>
    </div>
  `;
}

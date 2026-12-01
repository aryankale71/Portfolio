(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     1. HYDRATE BRAND, HERO, ABOUT
     ------------------------------------------------------------------------ */
  document.title = `${data.brand.firstName} ${data.brand.lastName} — ${data.brand.eyebrow}`;

  const wordmarkHtml = `${escapeHtml(data.brand.firstName)} <span>${escapeHtml(
    data.brand.lastName
  )}</span>`;
  $('nav-logo').innerHTML = wordmarkHtml;
  $('footer-logo').innerHTML = wordmarkHtml;
  $('footer-copy').textContent = data.brand.copyright;

  $('hero-bg').style.backgroundImage = `url('${data.brand.heroImage}')`;
  $('hero-eyebrow').textContent = data.brand.eyebrow;
  $('hero-line-1').textContent = data.brand.heroLine1;
  $('hero-line-2').textContent = data.brand.heroLine2;
  $('hero-discipline').textContent = data.brand.discipline;

  $('about-photo').src = data.brand.portraitImage;
  $('about-photo').alt = `${data.about.fullName} portrait`;
  $('about-label').textContent = data.about.label;
  $('about-name').textContent = data.about.fullName;
  $('about-tagline').textContent = data.about.tagline;
  $('about-lead').textContent = data.about.lead;

  $('about-bio-wrap').innerHTML = data.about.paragraphs
    .map((p) => `<p class="about-bio">${escapeHtml(p)}</p>`)
    .join('');

  $('about-details').innerHTML = data.about.details
    .map(
      (d) => `
      <div class="detail-row">
        <span class="detail-icon" aria-hidden="true">${escapeHtml(d.icon)}</span>
        <div>
          <span class="detail-key">${escapeHtml(d.key)}</span>
          <span class="detail-val">${escapeHtml(d.value)}</span>
        </div>
      </div>`
    )
    .join('');

  /* ------------------------------------------------------------------------
     2. HYDRATE AWARDS
     ------------------------------------------------------------------------ */
  $('ach-grid').innerHTML = data.awards
    .map(
      (a) => `
      <article class="ach-item reveal">
        <div class="ach-top">
          <span class="ach-badge">${escapeHtml(a.badge)}</span>
          <span class="ach-year">${escapeHtml(a.year)}</span>
        </div>
        <h3 class="ach-title">${escapeHtml(a.title)}</h3>
        <p class="ach-org">${escapeHtml(a.org)}</p>
      </article>`
    )
    .join('');

  /* ------------------------------------------------------------------------
     3. HYDRATE PROJECTS ACCORDION + INTERACTIVE SHEET VIEWER
     ------------------------------------------------------------------------ */
  $('projects-intro').textContent = data.projectsIntro;
  $('projects-progress-text').textContent = `${data.projects.length} PROJECTS · B.ARCH STUDIO 2021–2026 · ${data.brand.heroLine1} ${data.brand.lastName.toUpperCase()}`;

  const projectSheetIndex = {};

  function renderProjectSheetHtml(project, idx) {
    if (project.flipbookUrl) {
      return `<iframe data-src="${escapeHtml(project.flipbookUrl)}" title="${escapeHtml(
        project.title
      )} Flipbook" allowfullscreen></iframe>`;
    }
    const sheets = project.sheets || [];
    const sheet = sheets[idx] || {
      code: `SHEET ${project.num}-01`,
      scale: 'Scale 1:100',
      title: project.title,
      caption: project.summary
    };
    return `
      <div class="plate-stage" data-project-num="${escapeHtml(project.num)}">
        <div class="plate-header">
          <span class="plate-code">${escapeHtml(sheet.code)}</span>
          <span class="plate-scale">${escapeHtml(sheet.scale)}</span>
        </div>
        <div class="plate-blueprint">
          <svg class="plate-svg" viewBox="0 0 180 100" aria-hidden="true">
            <rect x="14" y="16" width="152" height="68" />
            <line x1="14" y1="50" x2="166" y2="50" stroke-dasharray="4 3" />
            <line x1="72" y1="16" x2="72" y2="84" />
            <rect x="88" y="30" width="44" height="36" />
            <circle cx="110" cy="48" r="9" />
          </svg>
          <h4 class="plate-title">${escapeHtml(sheet.title)}</h4>
          <p class="plate-caption">${escapeHtml(sheet.caption)}</p>
        </div>
        <div class="plate-controls">
          <span class="plate-pager">Sheet ${idx + 1} of ${sheets.length || 1}</span>
          <div class="plate-btn-group">
            <button type="button" class="btn-plate" data-action="prev-sheet">← Prev</button>
            <button type="button" class="btn-plate" data-action="next-sheet">Next →</button>
          </div>
        </div>
      </div>`;
  }

  $('projects-list').innerHTML = data.projects
    .map((p, index) => {
      projectSheetIndex[p.num] = 0;
      const expandedClass = index === 0 ? 'expanded' : '';
      const openItemClass = index === 0 ? 'is-open' : '';
      const openBtnClass = index === 0 ? 'open' : '';
      const btnSymbol = index === 0 ? '－' : '＋';

      return `
      <article class="project-item ${openItemClass}" data-project="${escapeHtml(p.num)}">
        <div class="project-top" role="button" tabindex="0" aria-expanded="${index === 0}">
          <span class="project-num">${escapeHtml(p.num)}</span>
          <div>
            <span class="project-eyebrow">${escapeHtml(p.eyebrow)}</span>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
          </div>
          <span class="project-type-badge">${escapeHtml(p.type)}</span>
          <span class="project-year-tag">${escapeHtml(p.year)}</span>
          <button type="button" class="project-toggle-btn ${openBtnClass}" aria-label="Toggle ${escapeHtml(
        p.title
      )}">${btnSymbol}</button>
        </div>
        <div class="project-body ${expandedClass}">
          <div class="project-body-inner">
            <div>
              <p class="project-desc">${escapeHtml(p.summary)}</p>
              <ul class="project-detail-list">
                ${p.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
              </ul>
              <div class="project-meta-chips">
                ${p.tags.map((t) => `<span class="project-meta-chip">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
            <div class="project-book-wrap">
              <div class="book-header-bar">
                <div class="book-bar-left">
                  <span class="pulse-dot"></span>
                  <span>Project Dossier · ${escapeHtml(p.num)}</span>
                </div>
                <span class="book-bar-right">${escapeHtml(p.type)} · ${escapeHtml(p.year)}</span>
              </div>
              <div class="book-viewport" id="book-viewport-${escapeHtml(p.num)}">
                ${renderProjectSheetHtml(p, 0)}
              </div>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');

  /* Lazy-load iframe for initially open project if flipbookUrl is provided */
  const firstIframe = document.querySelector('.project-item.is-open iframe[data-src]');
  if (firstIframe && !firstIframe.src) {
    firstIframe.src = firstIframe.dataset.src;
  }

  function toggleProjectCard(item) {
    const body = item.querySelector('.project-body');
    const btn = item.querySelector('.project-toggle-btn');
    const header = item.querySelector('.project-top');
    const isExpanded = body.classList.toggle('expanded');

    item.classList.toggle('is-open', isExpanded);
    btn.classList.toggle('open', isExpanded);
    btn.textContent = isExpanded ? '－' : '＋';
    header.setAttribute('aria-expanded', String(isExpanded));

    if (isExpanded) {
      const iframe = item.querySelector('iframe[data-src]');
      if (iframe && !iframe.src) {
        iframe.src = iframe.dataset.src;
      }
    }
  }

  $('projects-list').addEventListener('click', (e) => {
    const sheetBtn = e.target.closest('.btn-plate');
    if (sheetBtn) {
      const stage = sheetBtn.closest('.plate-stage');
      const pNum = stage.dataset.projectNum;
      const project = data.projects.find((p) => p.num === pNum);
      if (!project || !project.sheets || !project.sheets.length) return;

      const delta = sheetBtn.dataset.action === 'next-sheet' ? 1 : -1;
      projectSheetIndex[pNum] =
        (projectSheetIndex[pNum] + delta + project.sheets.length) % project.sheets.length;
      $(`book-viewport-${pNum}`).innerHTML = renderProjectSheetHtml(
        project,
        projectSheetIndex[pNum]
      );
      return;
    }

    const header = e.target.closest('.project-top');
    if (header) {
      toggleProjectCard(header.closest('.project-item'));
    }
  });

  $('projects-list').addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('project-top')) {
      e.preventDefault();
      toggleProjectCard(e.target.closest('.project-item'));
    }
  });

  /* ------------------------------------------------------------------------
     4. HYDRATE DESIGN THESIS
     ------------------------------------------------------------------------ */
  $('thesis-eyebrow').textContent = data.thesis.eyebrow;
  $('thesis-title').textContent = data.thesis.title;
  $('thesis-desc').innerHTML = data.thesis.descriptionHtml;
  $('thesis-meta-row').innerHTML = data.thesis.meta
    .map(
      (m) => `
      <div>
        <span class="thesis-meta-label">${escapeHtml(m.label)}</span>
        <span class="thesis-meta-val">${escapeHtml(m.value)}</span>
      </div>`
    )
    .join('');

  let thesisPageIdx = 0;

  function renderThesisViewer() {
    const vp = $('thesis-viewport');
    if (data.thesis.flipbookUrl) {
      vp.innerHTML = `<iframe src="${escapeHtml(
        data.thesis.flipbookUrl
      )}" title="Design Thesis Monograph" allowfullscreen></iframe>`;
      $('thesis-status').textContent = 'Interactive Monograph Loaded';
      return;
    }

    const plates = data.thesis.plates || [];
    const plate = plates[thesisPageIdx];
    vp.innerHTML = `
      <div class="plate-stage">
        <div class="plate-header">
          <span class="plate-code">${escapeHtml(plate.code)}</span>
          <span class="plate-scale">${escapeHtml(plate.scale)}</span>
        </div>
        <div class="plate-blueprint">
          <svg class="plate-svg" viewBox="0 0 220 110" aria-hidden="true">
            <rect x="16" y="18" width="188" height="74" />
            <path d="M16 68 Q70 46 110 66 T204 60" />
            <line x1="60" y1="18" x2="60" y2="92" stroke-dasharray="3 3" />
            <line x1="146" y1="18" x2="146" y2="92" stroke-dasharray="3 3" />
            <rect x="80" y="28" width="48" height="28" />
          </svg>
          <h4 class="plate-title">${escapeHtml(plate.title)}</h4>
          <p class="plate-caption">${escapeHtml(plate.caption)}</p>
        </div>
        <div class="plate-controls">
          <span class="plate-pager">Monograph Plate ${thesisPageIdx + 1} of ${plates.length}</span>
          <span class="plate-pager">Plug in Heyzine / PDF URL in portfolio-data.js</span>
        </div>
      </div>`;
    $('thesis-status').textContent = `Plate 0${thesisPageIdx + 1} of 0${plates.length}`;
  }

  renderThesisViewer();

  $('thesis-next-btn').addEventListener('click', () => {
    if (data.thesis.flipbookUrl) {
      window.open(data.thesis.flipbookUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    thesisPageIdx = (thesisPageIdx + 1) % data.thesis.plates.length;
    renderThesisViewer();
  });

  $('thesis-fullscreen-btn').addEventListener('click', () => {
    if (data.thesis.flipbookUrl) {
      $('modal-body').innerHTML = `<iframe src="${escapeHtml(
        data.thesis.flipbookUrl
      )}" title="Thesis Fullscreen" allowfullscreen></iframe>`;
    } else {
      $('modal-body').innerHTML = $('thesis-viewport').innerHTML;
    }
    $('thesis-modal').classList.add('open');
  });

  $('modal-close-btn').addEventListener('click', () => {
    $('thesis-modal').classList.remove('open');
  });

  $('thesis-modal').addEventListener('click', (e) => {
    if (e.target === $('thesis-modal')) {
      $('thesis-modal').classList.remove('open');
    }
  });

  /* ------------------------------------------------------------------------
     5. HYDRATE SKILLS, EXPERIENCE, EXTRAS & CONTACT
     ------------------------------------------------------------------------ */
  $('skills-grid').innerHTML = data.skills
    .map(
      (s) => `
      <div class="skill-block reveal">
        <span class="skill-icon" aria-hidden="true">${escapeHtml(s.icon)}</span>
        <h3 class="skill-cat">${escapeHtml(s.category)}</h3>
        <ul class="skill-list">
          ${s.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  function renderTimelineCards(items) {
    return items
      .map(
        (item) => `
        <article class="timeline-item reveal">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-card">
            <span class="timeline-period">${escapeHtml(item.period)}</span>
            <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
            <span class="timeline-org">${escapeHtml(item.org)}</span>
            <p class="timeline-desc">${escapeHtml(item.desc)}</p>
          </div>
        </article>`
      )
      .join('');
  }

  $('education-timeline').innerHTML = renderTimelineCards(data.education);
  $('experience-timeline').innerHTML = renderTimelineCards(data.experience);

  $('languages-tags').innerHTML = data.languages
    .map((lang) => `<span class="extras-tag">${escapeHtml(lang)}</span>`)
    .join('');

  $('hobbies-tags').innerHTML = data.hobbies
    .map((hobby) => `<span class="extras-tag">${escapeHtml(hobby)}</span>`)
    .join('');

  $('contact-eyebrow').textContent = data.contact.eyebrow;
  $('contact-heading').textContent = data.contact.heading;
  $('contact-copy').textContent = data.contact.copy;
  $('contact-email').textContent = data.contact.email;
  $('contact-phone').textContent = data.contact.phone;
  $('contact-location').textContent = data.contact.location;

  $('footer-socials').innerHTML = data.contact.socials
    .map(
      (s) =>
        `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          s.label
        )}</a>`
    )
    .join('');

  /* ------------------------------------------------------------------------
     6. NAVBAR SCROLL, MOBILE DRAWER & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const nav = $('main-nav');
  const navToggle = $('nav-toggle');
  const drawer = $('mobile-drawer');

  window.addEventListener(
    'scroll',
    () => {
      nav.classList.toggle('scrolled', window.scrollY > 36);
    },
    { passive: true }
  );

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('open');
    drawer.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      drawer.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* IntersectionObserver for reveal elements */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* Contact form handler (Netlify Forms compatible + local confirmation) */
  $('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const nameInput = $('form-name').value.trim();
    const feedback = $('form-feedback');

    if (window.location.protocol.startsWith('http')) {
      try {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
      } catch (_) {
        // Local dev server without Netlify endpoint still shows confirmation
      }
    }

    feedback.textContent = `Thank you${
      nameInput ? `, ${nameInput}` : ''
    }. Your inquiry has been recorded — you can also reach out directly at ${data.contact.email}.`;
    feedback.classList.add('visible');
    form.reset();
  });
})();

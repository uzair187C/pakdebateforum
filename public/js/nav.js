/**
 * PAK DEBATE FORUM — Shared Navigation + Footer + Controls
 * Source of truth: #33 NAVIGATION, #34 FOOTER, #37 ARCHITECTURE
 * ────────────────────────────────────────────────────────────
 * Single source of truth for nav links across all public pages.
 * Integrates Theme Switching (Dark/Light) and Language Switching (EN/中文).
 */
(function () {
  'use strict';

  function getLang() {
    return (window.I18N && window.I18N.lang) || localStorage.getItem('pdf_lang') || 'en';
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || localStorage.getItem('pdf_theme') || 'dark';
  }

  function getLinks() {
    const t = (key, fallback) => (window.I18N ? window.I18N.t(key) : fallback);
    return [
      { href: '/',               key: 'nav.home',     label: t('nav.home', 'Home') },
      { href: '/about',     key: 'nav.about',    label: t('nav.about', 'About') },
      { href: '/events',    key: 'nav.events',   label: t('nav.events', 'Events') },
      { href: '/academy',   key: 'nav.academy',  label: t('nav.academy', 'Academy') },
      { href: '/results',   key: 'nav.results',  label: t('nav.results', 'Results') },
      { href: '/contact',   key: 'nav.contact',  label: t('nav.contact', 'Contact') },
    ];
  }

  const CONTACT = {
    email: 'pakdebateforum@gmail.com',
  };

  /* Pages that are not in the menu light up the one they belong to */
  const SECTION = { '/programs': '/academy', '/program': '/academy', '/coaches': '/academy', '/event': '/events' };

  /* ── Helper: active route ──────────────────────────────── */
  function active(href) {
    const p = location.pathname;
    if (href === '/' || href === '/index.html') return (p === '/' || p === '/index.html') ? 'is-active' : '';
    const cleanHref = href.replace(/\.html$/, '');
    const cleanP = p.replace(/\.html$/, '');
    if (SECTION[cleanP] === cleanHref) return 'is-active';
    return (cleanP === cleanHref || cleanP.startsWith(cleanHref + '/')) ? 'is-active' : '';
  }

  /* ── Render: Header ───────────────────────────────────── */
  function renderNav() {
    const el = document.getElementById('app-nav');
    if (!el) return;

    const t = (k, f) => (window.I18N ? window.I18N.t(k) : f);
    const links = getLinks();
    const currentTheme = getTheme();
    const currentLang = getLang();

    el.classList.add('nav'); // keeps is-scrolled when the bar is redrawn
    el.setAttribute('role', 'banner');
    el.innerHTML = `
      <div class="nav__inner container">
        <a href="/" class="nav__logo" aria-label="Pak Debate Forum — Home">
          <img src="/assets/brand/pdf-logo.webp" alt="" class="nav__logo-img" width="36" height="36">
          <span class="nav__logo-text">Pak Debate Forum</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul class="nav__links" role="list">
            ${links.map(l => `<li><a href="${l.href}" class="nav__link ${active(l.href)}" ${active(l.href) ? `aria-current="${location.pathname.replace(/\.html$/, '') === l.href ? 'page' : 'true'}"` : ''} data-i18n="${l.key}">${l.label}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="nav__actions">
          <!-- Language Selector -->
          <button id="lang-toggle" class="nav__ctrl-btn" aria-label="${currentLang === 'zh' ? 'EN' : '中文'}: ${t('nav.switch_lang', 'Switch language')}" title="${t('nav.switch_lang', 'Switch language')}">
            ${currentLang === 'zh' ? 'EN' : '中文'}
          </button>

          <!-- Theme Selector -->
          <button id="theme-toggle" class="nav__ctrl-btn" aria-label="${t('nav.switch_theme', 'Switch theme')}" title="${t('nav.switch_theme', 'Switch theme')}">
            ${currentTheme === 'light' 
              ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>` 
              : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`}
          </button>

          <a href="/search" class="nav__search-btn" aria-label="${t('nav.search_title', 'Search site')}" title="${t('nav.search_title', 'Search site')}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </a>

          <a href="/register" class="btn btn--primary btn--sm nav__cta" data-i18n="nav.join">${t('nav.join', 'Join PDF')}</a>

          <button id="hamburger" class="nav__hamburger" aria-label="Toggle menu" aria-expanded="false" aria-controls="app-drawer">
            <span class="nav__hamburger-line"></span>
            <span class="nav__hamburger-line"></span>
            <span class="nav__hamburger-line"></span>
          </button>
        </div>
      </div>`;
  }

  /* ── Render: Mobile Drawer ─────────────────────────────── */
  function renderDrawer() {
    const el = document.getElementById('app-drawer');
    if (!el) return;

    const t = (k, f) => (window.I18N ? window.I18N.t(k) : f);
    const links = getLinks();
    const currentTheme = getTheme();
    const currentLang = getLang();

    el.className = 'nav__drawer';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="nav__drawer-inner">
        <div class="nav__drawer-header">
          <a href="/" class="nav__logo" aria-label="Pak Debate Forum — Home">
            <img src="/assets/brand/pdf-logo.webp" alt="" class="nav__logo-img" width="32" height="32">
            <span class="nav__logo-text">Pak Debate Forum</span>
          </a>
          <button id="drawer-close" class="nav__drawer-close" aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="nav__drawer-controls">
          <button id="drawer-lang-toggle" class="nav__ctrl-btn nav__ctrl-btn--drawer">
            ${currentLang === 'zh' ? 'English' : '中文'}
          </button>
          <button id="drawer-theme-toggle" class="nav__ctrl-btn nav__ctrl-btn--drawer">
            ${currentTheme === 'light' 
              ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> ${t('nav.dark', 'Dark mode')}` 
              : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> ${t('nav.light', 'Light mode')}`}
          </button>
        </div>

        <form class="nav__drawer-search" action="/search" role="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="search" name="q" aria-label="${t('nav.search_title', 'Search site')}" placeholder="${t('nav.search', 'Search')}" enterkeyhint="search" autocomplete="off">
        </form>

        <nav class="nav__drawer-nav" aria-label="Mobile navigation">
          <ul class="nav__drawer-links" role="list">
            ${links.concat({ href: '/resources', key: 'nav.resources', label: t('nav.resources', 'Resources') }).map(l => `<li><a href="${l.href}" class="nav__drawer-link ${active(l.href)}" data-i18n="${l.key}">${l.label}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="nav__drawer-divider" aria-hidden="true"></div>

        <div class="nav__drawer-cta">
          <a href="/register" class="btn btn--primary btn--lg btn--full" data-i18n="nav.join">${t('nav.join', 'Join PDF')}</a>
          <a href="/programs" class="btn btn--secondary btn--lg btn--full" data-i18n="nav.explore_programs">${t('nav.explore_programs', 'Explore Programs')}</a>
        </div>

        <div class="nav__drawer-footer">
          <a href="mailto:${CONTACT.email}" class="nav__drawer-email">${CONTACT.email}</a>
        </div>
      </div>`;
  }

  /* ── Render: Footer ────────────────────────────────────── */
  function renderFooter() {
    const el = document.getElementById('app-footer');
    if (!el) return;

    const t = (k, f) => (window.I18N ? window.I18N.t(k) : f);

    el.className = 'footer';
    el.setAttribute('role', 'contentinfo');
    el.innerHTML = `
      <div class="container">
        <div class="footer__main">

          <!-- Brand block -->
          <div class="footer__brand">
            <img src="/assets/brand/pdf-logo.webp" alt="Pak Debate Forum" class="footer__logo" width="40" height="40">
            <p class="footer__brand-name">Pak Debate Forum</p>
            <p class="footer__tagline" data-i18n="footer.tagline">${t('footer.tagline', 'Train your voice. Sharpen your mind. Compete with purpose.')}</p>
          </div>

          <!-- Explore -->
          <div>
            <p class="footer__col-heading" data-i18n="footer.explore">${t('footer.explore', 'Explore')}</p>
            <ul class="footer__links" role="list">
              <li><a href="/about" class="footer__link" data-i18n="footer.about">${t('footer.about', 'About PDF')}</a></li>
              <li><a href="/events" class="footer__link" data-i18n="footer.events">${t('footer.events', 'Events')}</a></li>
              <li><a href="/results" class="footer__link" data-i18n="footer.results">${t('footer.results', 'Results')}</a></li>
            </ul>
          </div>

          <!-- Learn -->
          <div>
            <p class="footer__col-heading" data-i18n="footer.learn">${t('footer.learn', 'Learn')}</p>
            <ul class="footer__links" role="list">
              <li><a href="/academy" class="footer__link" data-i18n="footer.academy">${t('footer.academy', 'Academy')}</a></li>
              <li><a href="/programs" class="footer__link" data-i18n="footer.programs">${t('footer.programs', 'Programs')}</a></li>
              <li><a href="/coaches" class="footer__link" data-i18n="footer.coaches">${t('footer.coaches', 'Coaches')}</a></li>
              <li><a href="/resources" class="footer__link" data-i18n="footer.resources">${t('footer.resources', 'Resources')}</a></li>
            </ul>
          </div>

          <!-- Connect -->
          <div>
            <p class="footer__col-heading" data-i18n="footer.connect">${t('footer.connect', 'Connect')}</p>
            <ul class="footer__links" role="list">
              <li><a href="/contact" class="footer__link" data-i18n="footer.contact">${t('footer.contact', 'Contact Us')}</a></li>
              <li><a href="/feedback" class="footer__link" data-i18n="footer.feedback">${t('footer.feedback', 'Feedback')}</a></li>
              <li><a href="/register" class="footer__link" data-i18n="footer.register">${t('footer.register', 'Register')}</a></li>
            </ul>
          </div>

        </div>

        <!-- Legal / copyright -->
        <div class="footer__bottom">
          <p class="footer__copy">&copy; ${new Date().getFullYear()} <span data-i18n="footer.copyright">${t('footer.copyright', 'Pak Debate Forum. All rights reserved.')}</span></p>
          <nav aria-label="Legal links">
            <ul class="footer__legal" role="list">
              <li><a href="/admin" class="footer__legal-link" data-i18n="footer.admin">${t('footer.admin', 'Admin')}</a></li>
            </ul>
          </nav>
        </div>
      </div>`;
  }

  /* ── Behavior: Scroll + Drawer Toggle ─────────────────── */
  function toggleDrawer(force) {
    const drawer = document.getElementById('app-drawer');
    const hamburger = document.getElementById('hamburger');
    let scrim = document.getElementById('drawer-scrim');

    if (!scrim) {
      scrim = document.createElement('div');
      scrim.id = 'drawer-scrim';
      scrim.className = 'nav__drawer-scrim';
      document.body.appendChild(scrim);
    }

    if (!drawer || !hamburger) return;

    drawer.classList.add('has-transited');
    const wasOpen = drawer.classList.contains('is-open');
    const open = force !== undefined ? force : !wasOpen;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    void scrim.offsetWidth; // let the first open fade in too
    scrim.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('no-scroll', open);

    /* While the menu is open, keep keyboard focus inside it */
    ['main-content', 'app-footer', 'app-nav'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.inert = open;
    });
    if (open && !drawer.contains(document.activeElement)) document.getElementById('drawer-close').focus({ preventScroll: true });
    if (!open && wasOpen) hamburger.focus({ preventScroll: true });
  }

  function toggleLang() {
    const wasOpen = document.getElementById('app-drawer')?.classList.contains('is-open');
    const current = getLang();
    const next = current === 'zh' ? 'en' : 'zh';
    if (window.I18N) {
      const focused = document.activeElement?.id;
      window.I18N.setLang(next);
      if (wasOpen) toggleDrawer(true);
      if (focused) document.getElementById(focused)?.focus({ preventScroll: true });
    } else {
      localStorage.setItem('pdf_lang', next);
      location.reload();
    }
  }

  function toggleTheme() {
    const wasOpen = document.getElementById('app-drawer')?.classList.contains('is-open');
    const current = getTheme();
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pdf_theme', next);
    const focused = document.activeElement?.id;
    renderNav();
    renderDrawer();
    if (wasOpen) toggleDrawer(true);
    if (focused) document.getElementById(focused)?.focus({ preventScroll: true });
  }

  function initBehavior() {
    const nav = document.getElementById('app-nav');
    if (!nav) return;

    /* Scroll state */
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Close the menu if the window grows past the mobile layout */
    window.matchMedia('(min-width: 1024px)').addEventListener('change', e => {
      if (e.matches && document.getElementById('app-drawer')?.classList.contains('is-open')) toggleDrawer(false);
    });

    /* Keyboard accessibility */
    document.addEventListener('keydown', e => {
      const drawer = document.getElementById('app-drawer');
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        toggleDrawer(false);
      }
    });
  }

  /* Global Event Delegation for Nav Controls & Hamburger Menu */
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target) return;

    /* Hamburger Menu Button */
    const hamburger = target.closest('#hamburger');
    if (hamburger) {
      e.preventDefault();
      e.stopPropagation();
      toggleDrawer();
      return;
    }

    /* Drawer Close / Scrim */
    const closeBtn = target.closest('#drawer-close') || target.closest('#drawer-scrim');
    if (closeBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleDrawer(false);
      return;
    }

    /* Drawer Link Click */
    const drawerLink = target.closest('.nav__drawer-link');
    if (drawerLink) {
      toggleDrawer(false);
      return;
    }

    /* Language Toggle */
    const langBtn = target.closest('#lang-toggle') || target.closest('#drawer-lang-toggle');
    if (langBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleLang();
      return;
    }

    /* Theme Toggle */
    const themeBtn = target.closest('#theme-toggle') || target.closest('#drawer-theme-toggle');
    if (themeBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleTheme();
      return;
    }
  });

  /* Fetch a page as the visitor reaches for its link, so it opens at once */
  function prefetchOnIntent() {
    if (!HTMLScriptElement.supports?.('speculationrules') || navigator.connection?.saveData) return;
    const rules = document.createElement('script');
    rules.type = 'speculationrules';
    rules.textContent = JSON.stringify({
      prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/admin*' } }, { not: { href_matches: '/api/*' } }] }, eagerness: 'moderate' }],
    });
    document.head.appendChild(rules);
  }

  /* Expose render functions globally */
  window.renderNav = renderNav;
  window.renderDrawer = renderDrawer;
  window.renderFooter = renderFooter;

  /* ── Init ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    /* The build already put the English, dark-theme header in the page */
    const header = document.getElementById('app-nav');
    if (!header?.childElementCount || getLang() !== 'en' || getTheme() !== 'dark') renderNav();
    renderDrawer();
    renderFooter();
    initBehavior();
    prefetchOnIntent();
  });
})();

/**
 * PAK DEBATE FORUM — Shared page helpers
 * Cards, dates, prices, loading and empty states, and form handling.
 * Loaded on every public page after i18n.js.
 */
const UI = (() => {
  'use strict';

  const t = (key) => I18N.t(key);
  const isZh = () => I18N.lang === 'zh';

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  const truncate = (text, max) => (text && text.length > max ? text.slice(0, max).trimEnd() + '…' : text || '');

  /* Event dates are plain calendar days, so they are read and shown in UTC.
     Otherwise visitors west of Pakistan would see the day before. */
  function parseDay(iso) {
    const d = new Date(`${String(iso || '').slice(0, 10)}T00:00:00Z`);
    return isNaN(d) ? null : d;
  }

  function date(iso) {
    const d = parseDay(iso);
    if (!d) return iso || '';
    return d.toLocaleDateString(isZh() ? 'zh-CN' : 'en-GB', {
      day: 'numeric', month: isZh() ? 'long' : 'short', year: 'numeric', timeZone: 'UTC',
    });
  }

  /** "12–14 Feb 2027" when both days are in one month. */
  function dateRange(start, end) {
    if (!end || end === start) return date(start);
    if (start.slice(0, 7) === end.slice(0, 7)) {
      const last = parseDay(end)?.getUTCDate();
      return isZh() ? `${date(start)}至${last}日` : `${parseDay(start)?.getUTCDate()}–${date(end)}`;
    }
    return `${date(start)} – ${date(end)}`;
  }

  function dayAndMonth(iso) {
    const d = parseDay(iso);
    if (!d) return null;
    return {
      day: d.getUTCDate(),
      month: d.toLocaleDateString(isZh() ? 'zh-CN' : 'en-GB', { month: 'short', timeZone: 'UTC' }),
      year: d.getUTCFullYear(),
    };
  }

  const fee = (amount) => (amount ? `PKR ${Number(amount).toLocaleString('en-US')}` : t('event.free'));
  const price = (amount) => (amount ? `PKR ${Number(amount).toLocaleString('en-US')}` : t('program.contact_price'));

  const eventFee = (e) => I18N.db(e.slug, 'fee_note', e.fee_note) || fee(e.fee);
  const eventUrl = (e) => `/event?id=${encodeURIComponent(e.slug || e.id)}`;

  /** The button that signs people up: the event's own form if it has one, otherwise ours. */
  function registerButton(e, size = '') {
    const outside = /^https:\/\//i.test(e.registration_url || '');
    const href = outside
      ? e.registration_url
      : `/register?type=event&id=${encodeURIComponent(e.id)}&name=${encodeURIComponent(I18N.db(e.slug, 'title', e.title))}`;
    return `<a href="${esc(href)}" class="btn btn--primary ${size}"${outside ? ' target="_blank" rel="noopener"' : ''}>${esc(t('btn.register_now'))}${outside ? `<span class="sr-only"> ${esc(t('event.new_tab'))}</span>` : ''}</a>`;
  }

  /**
   * Turn the plain text an admin writes into headed sections:
   * "## Heading", "### Smaller heading", "Label: value", "- point", or a sentence.
   */
  function details(text) {
    let html = '';
    let list = '';
    let box = false;
    let boxes = false;
    let section = false;
    const endList = () => { if (list) html += list === 'rows' ? '</dl>' : '</ul>'; list = ''; };
    const startList = (kind) => {
      if (list === kind) return;
      endList();
      html += kind === 'rows' ? '<dl class="detail-rows">' : '<ul class="curriculum-list">';
      list = kind;
    };
    const endBox = () => { endList(); if (box) html += '</div>'; box = false; };
    const endSection = () => {
      endBox();
      if (boxes) html += '</div>';
      if (section) html += '</div></section>';
      boxes = section = false;
    };

    for (const line of String(text || '').split('\n').map((l) => l.trim()).filter(Boolean)) {
      const pair = line.match(/^([^:]{1,60}): (.+)$/);
      if (line.startsWith('### ')) {
        endBox();
        if (!boxes) html += '<div class="detail-columns">';
        html += `<div><h3 class="detail-columns__title">${esc(line.slice(4))}</h3>`;
        box = boxes = true;
      } else if (line.startsWith('## ')) {
        endSection();
        html += `<section class="detail-section"><h2 class="detail-section__title">${esc(line.slice(3))}</h2><div>`;
        section = true;
      } else if (line.startsWith('- ')) {
        startList('points');
        html += `<li>${esc(line.slice(2))}</li>`;
      } else if (pair) {
        startList('rows');
        html += `<div><dt>${esc(pair[1])}</dt><dd>${esc(pair[2])}</dd></div>`;
      } else {
        endList();
        html += `<p class="detail-text">${esc(line)}</p>`;
      }
    }
    endSection();
    return html;
  }

  /* ── Icons ─────────────────────────────────────────────── */
  const ICONS = {
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pdf: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    video: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  };
  const icon = (name, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.link}</svg>`;

  /* ── Badges ────────────────────────────────────────────── */
  const STATUS = { upcoming: 'accent', open: 'green', closed: 'red', completed: 'muted', cancelled: 'red' };
  const LEVEL = { beginner: 'green', intermediate: 'accent', advanced: 'blue', all: 'muted' };
  const badge = (text, tone = 'muted') => `<span class="badge badge--${tone}">${esc(text)}</span>`;
  const statusBadge = (status) => badge(t(`status.${status}`), STATUS[status]);
  const levelBadge = (level) => badge(t(`level.${level}`), LEVEL[level]);

  /* ── Cards ─────────────────────────────────────────────── */
  function programCard(p, heading = 'h3') {
    const ages = p.age_min || p.age_max ? `${p.age_min || ''}${p.age_max ? `–${p.age_max}` : '+'} ${t('program.years')}` : '';
    const coach = p.coach_name ? `${t('program.coach')}: ${p.coach_name}` : '';
    return `
      <article class="card card--interactive">
        <div class="card__body">
          <p class="card__eyebrow">${esc(t(`category.${p.category}`))}</p>
          <${heading} class="card__title">${esc(I18N.db(p.slug, 'title', p.title))}</${heading}>
          <p class="card__description">${esc(I18N.db(p.slug, 'description', p.description))}</p>
          <div class="badge-row">
            ${levelBadge(p.level)}${badge(t(`mode.${p.delivery_mode}`))}${p.duration ? badge(p.duration) : ''}
          </div>
        </div>
        <div class="card__footer">
          <div>
            <p class="card__note">${esc([ages, coach].filter(Boolean).join(' · '))}</p>
            <p class="card__price">${esc(price(p.price))}</p>
          </div>
          <a href="/program?id=${encodeURIComponent(p.id)}" class="btn btn--secondary btn--sm card__link">${esc(t('btn.view_details'))}</a>
        </div>
      </article>`;
  }

  function eventCard(e, heading = 'h3') {
    return `
      <article class="card card--interactive">
        <div class="card__body">
          <div class="card__topline"><p class="card__eyebrow">${esc(t(`type.${e.type}`))}</p>${statusBadge(e.status)}</div>
          <${heading} class="card__title">${esc(I18N.db(e.slug, 'title', e.title))}</${heading}>
          <p class="card__description">${esc(I18N.db(e.slug, 'description', e.description))}</p>
          <div class="card__meta">
            <span class="with-icon">${icon('calendar', 14)}${esc(dateRange(e.date_start, e.date_end))}</span>
            ${e.city ? `<span class="with-icon">${icon('pin', 14)}${esc(e.city)}</span>` : ''}
          </div>
        </div>
        <div class="card__footer">
          <p class="card__price">${esc(eventFee(e))}</p>
          <a href="${eventUrl(e)}" class="btn btn--secondary btn--sm card__link">${esc(t('btn.view_details'))}</a>
        </div>
      </article>`;
  }

  const isFeatured = (e) => !!e.featured && e.status !== 'completed' && e.status !== 'cancelled';

  /**
   * The wide picture with the title and sign-up button over it. Used at the top of
   * the event's own page (heading h1) and for main events on the home and events pages.
   */
  function eventBanner(e, heading = 'h3') {
    const ownPage = heading === 'h1';
    const where = [dateRange(e.date_start, e.date_end), e.venue].filter(Boolean).join(isZh() ? '，' : ', ');
    const status = e.status === 'open'
      ? t('event.reg_until').replace('{date}', date(e.registration_deadline || e.date_start))
      : t({ upcoming: 'event.not_open', completed: 'event.ended' }[e.status] || 'event.closed');
    return `
      <article class="event-banner${ownPage ? ' event-banner--page' : ''}">
        ${e.image_url ? `<img class="event-banner__image" src="${esc(e.image_url)}" alt="" width="2000" height="1000" decoding="async"${ownPage ? ' fetchpriority="high"' : ' loading="lazy"'} />` : ''}
        <div class="event-banner__body${ownPage ? ' container' : ''}">
          ${ownPage ? `<a href="/events" class="back-link">${esc(t('event.back_all'))}</a>` : ''}
          <${heading} class="event-banner__title">${esc(I18N.db(e.slug, 'title', e.title))}</${heading}>
          <p class="event-banner__when">${esc(where)}</p>
          <p class="event-banner__text">${esc(I18N.db(e.slug, 'description', e.description))}</p>
          <div class="event-banner__actions">
            ${e.status === 'open' ? registerButton(e, 'btn--lg') : ''}
            ${ownPage ? '' : `<a href="${eventUrl(e)}" class="btn btn--secondary btn--lg">${esc(t('btn.view_details'))}</a>`}
          </div>
          <p class="event-banner__note">${esc(status)}<br>${esc(eventFee(e))}</p>
        </div>
      </article>`;
  }

  /* ── Loading, empty and error states ───────────────────── */
  const skeletons = (count, kind = 'card') =>
    `<div class="skeleton skeleton--${kind}" aria-hidden="true"></div>`.repeat(count);

  function empty({ title, text, href, action, iconName = 'calendar' }) {
    return `
      <div class="state-message">
        <div class="state-message__icon">${icon(iconName, 36)}</div>
        <p class="state-message__title">${esc(title)}</p>
        <p class="state-message__text">${esc(text)}</p>
        ${href ? `<a href="${href}" class="btn btn--secondary btn--sm">${esc(action)}</a>` : ''}
      </div>`;
  }

  const noEvents = () => empty({
    title: t('events.none_title'), text: t('events.none_text'), href: '/contact', action: t('btn.get_in_touch'),
  });

  /** Show an error with a button that runs `retry`. */
  function error(el, err, retry) {
    el.innerHTML = `
      <div class="state-message" role="alert">
        <p class="state-message__title">${esc(t('state.error_title'))}</p>
        <p class="state-message__text">${esc(err.status === 404 ? err.message : t('state.error_text'))}</p>
        ${retry ? `<button type="button" class="btn btn--secondary btn--sm">${esc(t('btn.try_again'))}</button>` : ''}
      </div>`;
    if (retry) el.querySelector('button').addEventListener('click', retry);
  }

  /* ── Filter bar, kept in step with the address bar ─────── */
  function filterBar({ param, attr, onChange }) {
    const bar = document.getElementById('filter-bar');
    const buttons = [...bar.querySelectorAll('.filter-btn')];
    const fallback = buttons[0];

    function select(value, push) {
      const btn = buttons.find((b) => b.dataset[attr] === value) || fallback;
      buttons.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (push) {
        const url = new URL(location.href);
        if (btn === fallback) url.searchParams.delete(param);
        else url.searchParams.set(param, btn.dataset[attr]);
        history.pushState({}, '', url);
        bar.scrollTo({ left: btn.offsetLeft - bar.clientWidth / 2 + btn.offsetWidth / 2, behavior: 'smooth' });
      }
      onChange(btn.dataset[attr]);
    }

    const fromUrl = () => select(new URLSearchParams(location.search).get(param) || '', false);
    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (btn) select(btn.dataset[attr], true);
    });
    addEventListener('popstate', fromUrl);
    fromUrl();
  }

  /* ── Forms ─────────────────────────────────────────────── */
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldError(field) {
    const value = field.value.trim();
    if (field.required && !value) return t('form.required');
    if (field.type === 'email' && value && !EMAIL.test(value)) return t('form.email');
    if (field.type === 'number' && value && !field.validity.valid) return t('form.age');
    return '';
  }

  function showFieldError(field, message) {
    const id = `${field.id}-error`;
    let note = document.getElementById(id);
    field.classList.toggle('is-invalid', !!message);
    if (!message) {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      note?.remove();
      return;
    }
    if (!note) {
      note = document.createElement('p');
      note.id = id;
      note.className = 'form-error';
      field.after(note);
    }
    note.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', id);
  }

  /**
   * Wire up a form: check fields, block double submits, show errors beside
   * the field that caused them, and swap in the success view.
   * `send` receives the field values by id and returns a promise.
   */
  function form(el, send, onSuccess) {
    const button = el.querySelector('[type="submit"]');
    const alertArea = document.getElementById('alert-area');
    const fields = () => [...el.elements].filter((f) => f.id && f.type !== 'submit' && f.offsetParent !== null);

    el.addEventListener('focusout', (e) => {
      if (e.target.id && e.target.value) showFieldError(e.target, fieldError(e.target));
    });
    el.addEventListener('input', (e) => {
      if (e.target.classList.contains('is-invalid')) showFieldError(e.target, fieldError(e.target));
    });

    el.addEventListener('submit', async (e) => {
      e.preventDefault();
      const invalid = fields().filter((f) => {
        const message = fieldError(f);
        showFieldError(f, message);
        return message;
      });
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      const label = button.textContent;
      button.disabled = true;
      button.textContent = t('form.sending');
      alertArea.textContent = '';
      try {
        const values = Object.fromEntries([...el.elements].filter((f) => f.id).map((f) => [f.id, f.value.trim()]));
        const result = await send(values);
        el.hidden = true;
        const view = document.getElementById('success-view');
        view.hidden = false;
        onSuccess?.(result, values);
        view.tabIndex = -1;
        view.focus({ preventScroll: true });
        view.scrollIntoView({ block: 'start', behavior: 'smooth' });
      } catch (err) {
        const box = document.createElement('div');
        box.className = 'alert alert--error';
        box.setAttribute('role', 'alert');
        box.textContent = err.status ? err.message : t('form.offline');
        alertArea.replaceChildren(box);
        box.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  }

  return {
    esc, t, isZh, truncate, date, dateRange, dayAndMonth, fee, price, icon, badge, statusBadge, levelBadge,
    eventFee, eventUrl, registerButton, details, isFeatured, eventBanner,
    programCard, eventCard, skeletons, empty, noEvents, error, filterBar, form,
  };
})();

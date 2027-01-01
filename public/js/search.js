/**
 * PAK DEBATE FORUM — Search Controller
 */
(function () {
  'use strict';

  let currentQuery = '';
  let activeTab = 'all';
  let rawResults = { programs: [], events: [], resources: [], coaches: [] };
  let debounceTimer = null;

  const inputEl = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  const tabsContainer = document.getElementById('search-tabs');
  const gridEl = document.getElementById('search-results-grid');
  const metaEl = document.getElementById('search-results-meta');
  const countText = document.getElementById('search-count-text');
  const loadingEl = document.getElementById('search-loading');
  const emptyEl = document.getElementById('search-empty');
  const initialEl = document.getElementById('search-initial');

  function init() {
    if (!inputEl) return;

    // Read URL query parameter
    const params = new URLSearchParams(window.location.search);
    const urlQuery = params.get('q') || '';
    if (urlQuery) {
      inputEl.value = urlQuery;
      clearBtn.style.display = 'block';
      performSearch(urlQuery);
    }

    // Browser Back / Forward sync
    window.addEventListener('popstate', () => {
      const p = new URLSearchParams(window.location.search);
      const q = p.get('q') || '';
      inputEl.value = q;
      clearBtn.style.display = q.length > 0 ? 'block' : 'none';
      if (q !== currentQuery) {
        performSearch(q);
      }
    });

    // Input listener with 300ms debounce
    inputEl.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      clearBtn.style.display = q.length > 0 ? 'block' : 'none';

      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (q !== currentQuery) {
          updateUrl(q);
          performSearch(q);
        }
      }, 300);
    });

    clearBtn.addEventListener('click', () => {
      inputEl.value = '';
      clearBtn.style.display = 'none';
      updateUrl('');
      resetState();
      inputEl.focus();
    });

    // Tab switching
    if (tabsContainer) {
      tabsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        tabsContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeTab = btn.dataset.category || 'all';
        renderResults();
      });
    }
  }

  function updateUrl(q) {
    const url = new URL(window.location.href);
    if (q) {
      url.searchParams.set('q', q);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState({}, '', url.toString());
  }

  function resetState() {
    currentQuery = '';
    rawResults = { programs: [], events: [], resources: [], coaches: [] };
    gridEl.style.display = 'none';
    metaEl.style.display = 'none';
    loadingEl.style.display = 'none';
    emptyEl.style.display = 'none';
    initialEl.style.display = 'block';
  }

  async function performSearch(query) {
    currentQuery = query;
    if (!query || query.length < 2) {
      resetState();
      return;
    }

    initialEl.style.display = 'none';
    emptyEl.style.display = 'none';
    gridEl.style.display = 'none';
    metaEl.style.display = 'none';
    loadingEl.style.display = 'block';

    try {
      const data = await API.search(query);
      if (query !== currentQuery) return; // a newer search has started
      rawResults = data.results || { programs: [], events: [], resources: [], coaches: [] };
      renderResults();
    } catch (err) {
      console.error('Search error:', err);
      loadingEl.style.display = 'none';
      if (window.showToast) window.showToast('Unable to perform search at this time.', 'error');
    }
  }

  function renderResults() {
    loadingEl.style.display = 'none';

    let items = [];
    if (activeTab === 'all' || activeTab === 'programs') {
      items = items.concat(rawResults.programs.map(p => ({ ...p, _type: 'program' })));
    }
    if (activeTab === 'all' || activeTab === 'events') {
      items = items.concat(rawResults.events.map(e => ({ ...e, _type: 'event' })));
    }
    if (activeTab === 'all' || activeTab === 'resources') {
      items = items.concat(rawResults.resources.map(r => ({ ...r, _type: 'resource' })));
    }
    if (activeTab === 'all' || activeTab === 'coaches') {
      items = items.concat(rawResults.coaches.map(c => ({ ...c, _type: 'coach' })));
    }

    if (items.length === 0) {
      gridEl.style.display = 'none';
      metaEl.style.display = 'none';
      emptyEl.style.display = 'block';
      return;
    }

    emptyEl.style.display = 'none';
    metaEl.style.display = 'block';
    countText.textContent = UI.t(items.length === 1 ? 'search.count_one' : 'search.count').replace('{n}', items.length).replace('{q}', currentQuery);

    gridEl.innerHTML = items.map(item => renderResultCard(item)).join('');
    gridEl.style.display = 'grid';

  }

  function renderResultCard(item) {
    const name = item.title && item._type !== 'coach' ? I18N.db(item.slug, 'title', item.title) : item.name;
    const text = UI.truncate(I18N.db(item.slug, 'description', item.description || item.bio) || '', 150);
    const [about, href, button] = {
      program: () => [UI.t(`level.${item.level}`), `/program?id=${encodeURIComponent(item.slug || item.id)}`, 'btn.view_program'],
      event: () => [item.city || item.venue || UI.t('mode.online'), UI.eventUrl(item), 'btn.view_details'],
      resource: () => [UI.t(`category.${item.category}`), `/resources?category=${encodeURIComponent(item.category)}`, 'btn.learn_more'],
      coach: () => [item.title, '/coaches', 'btn.learn_more'],
    }[item._type]();
    return `
      <article class="card card--interactive">
        <div class="card__body">
          <h2 class="card__title">${UI.esc(name)}</h2>
          <p class="card__description">${UI.esc(text)}</p>
          <p class="card__meta">${UI.esc([UI.t(`type.${item._type}`), about].filter(Boolean).join(' · '))}</p>
        </div>
        <div class="card__footer">
          <a href="${href}" class="btn btn--secondary btn--sm card__link">${UI.esc(UI.t(button))}</a>
        </div>
      </article>`;
  }

  window.onLangChange = () => { if (currentQuery) renderResults(); };
  document.addEventListener('DOMContentLoaded', init);
})();

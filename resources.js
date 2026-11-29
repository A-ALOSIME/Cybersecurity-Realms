'use strict';
const $ = selector => document.querySelector(selector);
const search = $('#resource-search'), domain = $('#resource-domain'), type = $('#resource-type');
const list = $('#resource-list'), categoryList = $('#category-list');
const make = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text != null) element.textContent = text;
  return element;
};
const topicOrder = ['Foundations', 'Offensive Security', 'Defense & DFIR', 'Reverse Engineering & Malware', 'OSINT & Threat Intelligence', 'Security Engineering', 'Computing & Programming', 'Security Community'];
let resources = [], domains = [], activeCategory = '';
const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const topics = () => topicOrder.filter(topic => resources.some(r => r.group === topic));
function readURL() {
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') || '';
  activeCategory = topics().includes(params.get('topic')) ? params.get('topic') : '';
  domain.value = domains.some(d => d.id === params.get('domain')) ? params.get('domain') : '';
  // Keep old shared links using the plural type working.
  const requestedType = params.get('type') === 'Courses' ? 'Course' : params.get('type');
  type.value = resources.some(r => r.type === requestedType) ? requestedType : '';
}
function syncURL(method = 'replaceState') {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries({q: search.value.trim(), topic: activeCategory, domain: domain.value, type: type.value})) {
    if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
  }
  if (url.href !== location.href) history[method](null, '', url);
}
function renderCategories() {
  categoryList.replaceChildren();
  for (const category of ['', ...topics()]) {
    const button = make('label', `category-button${category === 'Foundations' ? ' is-foundation' : ''}`);
    const radio = make('input', 'sr-only');
    radio.type = 'radio'; radio.name = 'resource-topic'; radio.value = category;
    radio.checked = activeCategory === category;
    button.append(radio);
    const count = category ? resources.filter(r => r.group === category).length : resources.length;
    button.append(make('span', '', category || 'All resources'), make('span', 'category-count', String(count)));
    radio.addEventListener('change', () => { activeCategory = category; update('pushState'); });
    categoryList.append(button);
  }
}
function currentFilters() {
  return [
    {label: activeCategory, clear: () => { activeCategory = ''; }},
    {label: search.value.trim() ? `Search: ${search.value.trim()}` : '', clear: () => { search.value = ''; }},
    {label: type.value, clear: () => { type.value = ''; }},
    {label: domains.find(d => d.id === domain.value)?.name || '', clear: () => { domain.value = ''; }}
  ].filter(filter => filter.label);
}
function renderFilters(visibleCount) {
  const filters = currentFilters();
  $('#resource-count').textContent = filters.length ? `${visibleCount} of ${resources.length} resources` : `${visibleCount} resources`;
  $('#resource-reset').hidden = !filters.length;
  $('#more-filter-count').textContent = domain.value ? ' (1)' : '';
  const container = $('#active-filters');
  const hadFocus = container.contains(document.activeElement);
  container.replaceChildren();
  for (const filter of filters) {
    const button = make('button', '', filter.label);
    button.type = 'button';
    button.setAttribute('aria-label', `Remove filter: ${filter.label}`);
    const cross = make('span', '', '×'); cross.setAttribute('aria-hidden', 'true'); button.append(cross);
    button.addEventListener('click', () => { filter.clear(); update('pushState'); });
    container.append(button);
  }
  if (hadFocus) (container.firstElementChild || search).focus();
  $('#empty-description').textContent = filters.length
    ? `Nothing matches ${filters.map(f => `“${f.label}”`).join(' + ')}. Remove a filter above or clear them all to browse the directory.`
    : 'There are no resources in this directory yet.';
}
function render() {
  const query = search.value.trim().toLowerCase();
  const visible = resources.filter(r => (!activeCategory || r.group === activeCategory)
    && (!domain.value || r.domains.includes(domain.value)) && (!type.value || r.type === type.value)
    && (!query || [r.name, r.description, r.group, r.type, ...r.domains.map(id => domains.find(d => d.id === id)?.name || '')].join(' ').toLowerCase().includes(query)));
  for (const radio of categoryList.querySelectorAll('input')) radio.checked = radio.value === activeCategory;
  renderFilters(visible.length);
  $('#resource-empty').hidden = visible.length !== 0;
  list.replaceChildren();
  for (const group of topics()) {
    const entries = visible.filter(r => r.group === group);
    if (!entries.length) continue;
    const section = make('section', 'library-section');
    const heading = make('h2', 'library-section-title', group);
    heading.append(make('span', '', String(entries.length))); section.append(heading);
    for (const r of entries) {
      const article = make('article', 'library-item'), body = make('div', 'library-item-body');
      const title = make('h3', 'library-item-title'), link = make('a', 'library-item-link', r.name);
      link.href = r.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${r.name} (opens in a new tab)`);
      link.insertAdjacentHTML('beforeend', arrow); title.append(link);
      body.append(title, make('p', 'library-description', r.description));
      if (r.note) body.append(make('p', 'library-note', r.note));
      const meta = make('div', 'library-meta'); meta.append(make('span', 'library-type', r.type));
      if (r.access && r.access !== 'Not verified') {
        meta.append(make('span', 'library-access', r.access));
      } else {
        const pricing = make('a', 'library-access', 'Check pricing');
        pricing.href = r.url; pricing.target = '_blank'; pricing.rel = 'noopener noreferrer';
        pricing.setAttribute('aria-label', `Check pricing for ${r.name} on the provider’s site (opens in a new tab)`);
        meta.append(pricing);
      }
      if (r.level) meta.append(make('span', 'library-level', r.level));
      article.append(body, meta); section.append(article);
    }
    list.append(section);
  }
}
function update(method = 'replaceState') { syncURL(method); render(); }
function reset() {
  search.value = ''; domain.value = ''; type.value = ''; activeCategory = '';
  update('pushState'); search.focus();
}
Promise.all(['resources.json?v=20261129-r1', 'domains.json'].map(async url => {
  const response = await fetch(url); if (!response.ok) throw Error('Unable to load data'); return response.json();
})).then(([catalog, roadmap]) => {
  resources = catalog.resources; domains = roadmap.domains;
  for (const d of domains) { const option = make('option', '', d.name); option.value = d.id; domain.append(option); }
  for (const t of [...new Set(resources.map(r => r.type))].sort()) { const option = make('option', '', t); option.value = t; type.append(option); }
  readURL(); renderCategories(); syncURL(); render(); list.setAttribute('aria-busy', 'false');
  search.addEventListener('input', () => update());
  for (const control of [domain, type]) control.addEventListener('change', () => update('pushState'));
  window.addEventListener('popstate', () => { readURL(); render(); });
  $('#resource-reset').addEventListener('click', reset); $('#empty-reset').addEventListener('click', reset);
}).catch(() => {
  list.setAttribute('aria-busy', 'false');
  $('#resource-count').textContent = 'Resources could not load. Refresh the page to try again.';
});
document.addEventListener('click', event => {
  if (!$('#more-filters').contains(event.target)) $('#more-filters').open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#more-filters').open) {
    $('#more-filters').open = false; $('#more-filters summary').focus();
  }
});

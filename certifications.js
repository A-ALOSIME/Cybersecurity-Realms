import {CURRENCIES, SORT_MODES, DEFAULT_SORT, matrixLevels, sortCredentials, convertCents, formatMoney, priceCents, restorePreferences, summarizeBudget} from './cert-model.js?v=20261201-audit1';
const $ = selector => document.querySelector(selector);
const make = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text != null) element.textContent = text;
  return element;
};
let saved = null;
try { saved = localStorage.getItem('realms-cert-budget'); } catch { /* Storage is optional. */ }
const preferences = restorePreferences(saved);
const selected = new Set(preferences.selected), comparison = new Set();
let currency = preferences.currency, includeEstimates = preferences.includeEstimates;
let certs = [], domains = [], categories = [], activePanel = null, activeCert = null, previousFocus = null;
let savedView;
try { savedView = localStorage.getItem('realms-cert-view'); } catch {}
const requestedView = new URLSearchParams(location.search).get('view');
let viewMode = ['matrix','list'].includes(requestedView) ? requestedView : ['matrix','list'].includes(savedView) ? savedView : matchMedia('(max-width:1100px)').matches ? 'list' : 'matrix';
const fields = ['search', 'domain', 'focus', 'provider', 'level', 'availability'];
const byId = id => certs.find(cert => cert.id === id);
const acronym = cert => cert.abbreviation || cert.name;
function safeURL(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try { const url = new URL(value, location.href); return /^https?:$/.test(url.protocol) ? url.href : null; }
  catch { return null; }
}
function external(label, url, className = '') {
  const link = make('a', className, label), href = safeURL(url);
  if (!href) return make('span', className, label);
  link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${label} (opens in a new tab)`);
  return link;
}
function savePreferences() {
  try { localStorage.setItem('realms-cert-budget', JSON.stringify({currency, selected: [...selected], includeEstimates})); } catch { /* Continue without persistence. */ }
}
function option(select, value, label) { const item = make('option', '', label); item.value = value; select.append(item); }
function focusNames(cert) {
  return cert.roadmap_categories.map(id => {
    const category = categories.find(item => item.id === id);
    const sub = category?.subcategories.find(item => item.id === cert.roadmap_subcategories?.[id]);
    return sub?.name || category?.name || id;
  }).join(', ');
}
function readFilters() {
  const params = new URLSearchParams(location.search);
  $('#cert-sort').value = SORT_MODES.includes(params.get('sort')) ? params.get('sort') : DEFAULT_SORT;
  for (const id of fields) {
    const key = id === 'search' ? 'q' : id, value = params.get(key);
    if (id === 'search') $('#search').value = value || '';
    else if (value && [...$(`#${id}`).options].some(item => item.value === value)) $(`#${id}`).value = value;
  }
}
function writeFilters() {
  const url = new URL(location.href);
  const sort = $('#cert-sort').value;
  if (sort !== DEFAULT_SORT) url.searchParams.set('sort', sort); else url.searchParams.delete('sort');
  for (const id of fields) {
    const value = $(`#${id}`).value, key = id === 'search' ? 'q' : id;
    if (value && !(id === 'availability' && value === 'all')) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
}
function matches(cert) {
  const query = $('#search').value.trim().toLowerCase();
  const haystack = [cert.name, cert.abbreviation, cert.provider, cert.summary, ...(cert.aliases || []), ...(cert.topics || [])].join(' ').toLowerCase();
  const focus = $('#focus').value;
  return (!query || haystack.includes(query)) && (!$('#domain').value || cert.domains.includes($('#domain').value))
    && (!$('#provider').value || cert.provider === $('#provider').value)
    && (!$('#level').value || cert.level === $('#level').value)
    && ($('#availability').value === 'all' || cert.availability === $('#availability').value)
    && (!focus || (focus === 'ai:general' && cert.topics?.includes('ai')) || cert.roadmap_categories.some(id => focus === `${id}:${cert.roadmap_subcategories?.[id] || 'general'}`));
}
function renderActiveFilters() {
  const root = $('#cert-active-filters'); root.replaceChildren();
  let active = 0;
  for (const id of fields) {
    const control = $(`#${id}`), value = control.value;
    if (!value || (id === 'availability' && value === 'all')) continue;
    active++;
    const text = id === 'search' ? `Search: ${value}` : control.selectedOptions[0].textContent;
    const chip = make('button', 'active-filter', `${text} ×`); chip.type = 'button';
    chip.setAttribute('aria-label', `Remove filter: ${text}`);
    chip.addEventListener('click', () => { control.value = id === 'availability' ? 'all' : ''; writeFilters(); renderCatalog(); $('#search').focus(); });
    root.append(chip);
  }
  $('#clear-active').hidden = active === 0;
  $('#filter-toggle').textContent = `${$('#filter-panel').hidden ? 'Show' : 'Hide'} filters${active ? ` (${active})` : ''}`;
}
function renderCatalog() {
  const filtered = certs.filter(matches);
  renderActiveFilters();
  $('#result-count').textContent = `${filtered.length} of ${certs.length} credentials`;
  $('#cert-empty').hidden = filtered.length > 0;
  $('#matrix-container').hidden = viewMode !== 'matrix' || !filtered.length;
  $('#cert-list').hidden = viewMode !== 'list' || !filtered.length;
  document.querySelectorAll('[data-cert-view]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.certView === viewMode)));
  if (viewMode === 'matrix') renderMatrix(); else renderList(filtered);
}
function renderList(filtered) {
  const root = $('#cert-list'); root.replaceChildren();
  const sorted = sortCredentials(filtered, $('#cert-sort').value);
  for (const cert of sorted) {
    const item = make('article','cert-list-item');
    const title = make('button','cert-list-title'); title.type='button'; title.setAttribute('aria-label',`${cert.name}, ${cert.provider}`);
    title.append(make('strong','',acronym(cert)),make('span','cert-list-name',cert.name));
    title.addEventListener('click',()=>openDetail(cert));
    const info=make('p','cert-list-meta',`${cert.provider} · ${focusNames(cert)} · ${cert.level || 'Level not specified'}`);
    const main=make('div','cert-list-main'); main.append(title,info);
    if (cert.availability !== 'active') main.append(make('p','cert-list-status',availabilityLabel(cert)));
    const price=make('div','cert-list-price',priceDisplay(cert));
    price.append(make('span','',cert.price?.status==='verified' ? 'Checked list price' : cert.price?.status==='reference' ? 'Reference estimate' : ''));
    const input=make('input','cert-select');input.type='checkbox';input.dataset.certId=cert.id;input.checked=selected.has(cert.id);input.setAttribute('aria-label',`Add ${acronym(cert)} to budget`);
    input.addEventListener('change',()=>toggleSelection(cert.id,input.checked));
    item.append(main,price,input);item.classList.toggle('is-selected',input.checked);root.append(item);
  }
  updateSelection();
}
function renderMatrix() {
  const results = $('#cert-results'), sort = $('#cert-sort').value, filtered = sortCredentials(certs.filter(matches), sort);
  $('#result-count').textContent = `${filtered.length} of ${certs.length} credentials`;
  $('#cert-empty').hidden = filtered.length !== 0;
  results.replaceChildren();
  const filtering = filtered.length !== certs.length;
  const visibleCategories = filtering ? categories.map(category => ({...category, subcategories: category.subcategories.filter(sub => filtered.some(cert => cert.roadmap_categories.includes(category.id) && (cert.roadmap_subcategories?.[category.id] || 'general') === sub.id))})).filter(category => category.subcategories.length) : categories;
  const tracks = visibleCategories.flatMap(category => category.subcategories.map(subcategory => ({category, subcategory})));
  results.style.setProperty('--roadmap-columns', String(Math.max(1, tracks.length)));
  results.style.minWidth = filtering ? `${88 + tracks.length * 124}px` : '';
  results.hidden = filtered.length === 0;
  const corner = make('div', 'roadmap-corner', 'Level'); corner.style.gridColumn = '1'; corner.style.gridRow = '1 / span 2'; results.append(corner);
  let column = 2;
  for (const category of visibleCategories) {
    const heading = make('div', 'roadmap-category', category.name); heading.title = category.full_name;
    heading.style.gridColumn = `${column} / span ${category.subcategories.length}`; heading.style.gridRow = '1';
    heading.style.setProperty('--category-color', category.color); results.append(heading);
    for (const sub of category.subcategories) {
      const heading = make('div', 'roadmap-subcategory', sub.name);
      heading.style.gridColumn = String(column++); heading.style.gridRow = '2'; results.append(heading);
    }
  }
  let firstRow = 3;
  for (const band of matrixLevels(sort)) {
    const sets = tracks.map(track => filtered.filter(cert => (cert.level || null) === band
      && cert.roadmap_categories.includes(track.category.id)
      && (cert.roadmap_subcategories?.[track.category.id] || 'general') === track.subcategory.id));
    if (filtering && sets.every(items => items.length === 0)) continue;
    const rows = Math.max(filtering ? 1 : 3, ...sets.map(items => items.length));
    const label = make('div', 'roadmap-band', band || 'Level not specified');
    label.dataset.level = band || 'unspecified'; label.style.gridColumn = '1'; label.style.gridRow = `${firstRow} / span ${rows}`; results.append(label);
    tracks.forEach((track, index) => {
      for (let row = 0; row < rows; row++) {
        const cell = make('div', 'roadmap-slot'); cell.style.gridColumn = String(2 + index); cell.style.gridRow = String(firstRow + row);
        cell.style.setProperty('--category-color', track.category.color);
        const cert = sets[index][row];
        if (cert && matches(cert)) {
          const chip = make('button', 'roadmap-chip', acronym(cert)); chip.type = 'button';
          chip.title = `${cert.name} - ${cert.provider}${cert.availability !== 'active' ? ' — ' + availabilityLabel(cert) : ''}`;
          chip.setAttribute('aria-label', `${cert.name}, ${cert.provider}`); chip.addEventListener('click', () => openDetail(cert));
          const input = make('input', 'cert-select'); input.type = 'checkbox'; input.checked = selected.has(cert.id); input.dataset.certId = cert.id;
          input.setAttribute('aria-label', `Add ${acronym(cert)} to budget`);
          input.addEventListener('change', () => toggleSelection(cert.id, input.checked));
          cell.classList.toggle('is-selected', input.checked); cell.append(chip, input);
        }
        results.append(cell);
      }
    });
    firstRow += rows;
  }
  results.style.setProperty('--roadmap-rows', String(firstRow - 3)); results.setAttribute('aria-busy', 'false'); updateSelection();
}
function availabilityLabel(cert) {
  return ({active: 'Current catalog', legacy: 'Legacy exam - still available', retired: 'Retired', not_listed: 'Not listed in the current provider catalog', unconfirmed: 'Current availability not confirmed', scheduled: 'Upcoming - not yet available', presale: 'Presale - confirm general availability', beta: 'Beta exam - confirm enrollment'})[cert.availability] || 'Current availability not confirmed';
}
function priceDisplay(cert) {
  const amount = priceCents(cert, true);
  if (cert.price?.billing === 'variable') return 'Variable course or subscription cost';
  if (amount === null) return cert.availability !== 'active' ? 'Current purchase price not confirmed' : 'Price not confirmed';
  return formatMoney(convertCents(amount, currency), currency);
}
function priceNote(cert) {
  const price = cert.price || {};
  const pieces = [price.scope, price.note];
  if (price.status === 'reference') pieces.push(`Reference estimate${price.checked_at ? ' dated ' + price.checked_at : ''}; not independently confirmed`);
  return pieces.filter(Boolean).join('. ');
}
function sourceLink(source, checked) {
  const link = external('Source', source, 'fact-source');
  link.title = checked ? `Verified ${checked}` : 'Official source'; return link;
}
function addFact(list, label, value, note = '', source = '', checked = '') {
  list.append(make('dt', '', label)); const detail = make('dd', '', value);
  if (note) detail.append(make('span', 'fact-note', note));
  if (source) { const citation=sourceLink(source, checked); citation.setAttribute('aria-label', `Official source for ${label}${checked ? ', verified ' + checked : ''} (opens in a new tab)`); detail.append(citation); }
  list.append(detail);
}
function makeFacts(cert) {
  const facts = make('dl', 'cert-facts');
  addFact(facts, 'Focus', focusNames(cert));
  addFact(facts, 'Level', cert.level || 'Not specified', 'Editorial estimate.');
  addFact(facts, 'Credential', cert.credential_type || 'Certification');
  const price = cert.price || {};
  addFact(facts, 'Price', priceDisplay(cert), priceNote(cert), price.status === 'verified' ? price.source_url : '', price.status === 'verified' ? price.checked_at : '');
  const missing = [];
  for (const [key, label] of [['format', 'Exam format'], ['duration', 'Exam time'], ['renewal', 'Renewal'], ['eligibility', 'Eligibility']]) {
    const fact = cert.facts?.[key];
    if (fact) addFact(facts, label, fact.value, fact.note || '', fact.source_url || '', fact.provenance === 'catalog_summary' ? '' : fact.checked_at || '');
    else missing.push(label.toLowerCase());
  }
  if (missing.length) addFact(facts, 'Details to check', missing.join(', '), 'These details need confirmation with the issuer.');
  return facts;
}
function fallback(cert) { return make('span', 'credential-fallback', cert.provider.split(/\s+/).map(word => word[0]).join('').slice(0, 3)); }
function imageElement(data, className, cert) {
  if (!safeURL(data?.url)) return fallback(cert);
  const img = make('img', className); img.src = data.url; img.alt = data.alt || `${cert.provider} logo`;
  img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => img.replaceWith(fallback(cert)), {once: true}); return img;
}
function credentialHeading(cert) {
  const heading = make('div', 'credential-heading');
  heading.append(imageElement(cert.image?.kind === 'preview' ? cert.provider_image : cert.image || cert.provider_image, 'credential-icon', cert));
  const text = make('div'); text.append(make('p', 'credential-provider', cert.provider), make('h2', '', acronym(cert)), make('p', 'credential-name', cert.name)); heading.append(text);
  return heading;
}
function openPanel(id) {
  if (!activePanel) previousFocus = document.activeElement;
  for (const selector of ['#cert-detail', '#compare-panel', '#budget-panel']) $(selector).hidden = selector !== id;
  activePanel = $(id); $('#modal-backdrop').hidden = false; document.body.style.overflow = 'hidden';
  $('main').inert = true; $('#selection-bar').inert = true; activePanel.querySelector('.drawer-top button').focus();
}
function closePanel() {
  if (!activePanel) return;
  activePanel.hidden = true; activePanel = null; activeCert = null; $('#modal-backdrop').hidden = true;
  document.body.style.overflow = ''; $('main').inert = false; $('#selection-bar').inert = false;
  const url = new URL(location.href); url.searchParams.delete('cert'); history.replaceState(null, '', url);
  const focus = previousFocus?.isConnected && !previousFocus.closest('[hidden]') ? previousFocus : $('#search'); focus.focus();
}
function openDetail(cert) {
  activeCert = cert; const root = $('#cert-detail-content'); root.replaceChildren();
  const heading = credentialHeading(cert); heading.querySelector('h2').id = 'cert-detail-title'; root.append(heading);
  root.append(make('p', 'credential-description', cert.summary));
  if (cert.image?.kind === 'preview') {
    const figure = make('figure', 'credential-preview'); figure.append(imageElement(cert.image, '', cert), make('figcaption', '', 'From the official credential page')); root.append(figure);
  }
  if (cert.availability !== 'active' || cert.availability_note) root.append(make('p', 'detail-status', cert.availability_note || availabilityLabel(cert)));
  const factContent = makeFacts(cert);
  root.append(factContent);
  const links = make('section', 'detail-section'); links.append(make('h3', '', 'Official resources'));
  const group = make('div', 'detail-links');
  const seen = new Set();
  for (const item of [{label: 'Credential page', url: cert.url}, ...(cert.official_links || [])]) {
    if (!seen.has(item.url)) { group.append(external(item.label, item.url)); seen.add(item.url); }
  }
  links.append(group); root.append(links);
  if (cert.reference_requirements?.length) {
    const section = make('section', 'detail-section'); section.append(make('h3', '', 'Suggested preparation'));
    const text = cert.reference_requirements.map(id => acronym(byId(id) || {name: id})).join(', ');
    section.append(make('p', '', text), make('p', 'source-note', 'Suggestions from the source catalog; these are not stated as mandatory prerequisites. Check the issuer’s eligibility rules.')); root.append(section);
  }
  const actions = make('div', 'detail-actions'), add = make('button', '', selected.has(cert.id) ? 'Remove from budget' : 'Add to budget'); add.type = 'button'; add.id = 'detail-budget-toggle';
  add.addEventListener('click', () => toggleSelection(cert.id, !selected.has(cert.id)));
  const label = make('label'), check = make('input'); check.type = 'checkbox'; check.checked = comparison.has(cert.id);
  check.disabled = !check.checked && comparison.size >= 2;
  check.addEventListener('change', () => { check.checked ? comparison.add(cert.id) : comparison.delete(cert.id); updateSelection(); });
  label.append(check, document.createTextNode('Compare')); actions.append(add, label); root.insertBefore(actions, factContent);
  const audit = cert.audit;
  root.append(make('p', 'source-note', audit?.page_status === 'readable'
    ? `Official page checked ${audit.checked_at}. Prices and exam facts have separate sources above; other catalog descriptions remain reference information.`
    : 'Some details could not be independently confirmed. Use the official resources above to confirm current availability and requirements.'));
  const url = new URL(location.href); url.searchParams.set('cert', cert.id); history.replaceState(null, '', url);
  openPanel('#cert-detail');
}
function toggleSelection(id, checked) {
  checked ? selected.add(id) : selected.delete(id); savePreferences(); updateSelection();
  if (activePanel?.id === 'budget-panel') renderBudget();
}
function updateSelection() {
  for (const input of document.querySelectorAll('.cert-select')) {
    input.checked = selected.has(input.dataset.certId); input.closest('.roadmap-slot,.cert-list-item').classList.toggle('is-selected', input.checked);
  }
  const budget = summarizeBudget(certs, selected, currency, includeEstimates);
  $('#selection-bar').hidden = !budget.entries.length; $('#selection-count').textContent = `${budget.entries.length} selected`;
  $('#selection-total').textContent = budget.priced ? formatMoney(budget.totalCents, currency) : 'No confirmed prices';
  $('#selection-summary').textContent = [budget.unknown ? `${budget.unknown} excluded` : 'Before taxes', budget.estimates ? `${budget.estimates} reference estimates` : ''].filter(Boolean).join(' · ');
  $('#compare-reset').hidden = comparison.size === 0;
  $('#compare-count').textContent = String(comparison.size); $('#compare-open').disabled = comparison.size !== 2;
  if (activeCert && $('#detail-budget-toggle')) $('#detail-budget-toggle').textContent = selected.has(activeCert.id) ? 'Remove from budget' : 'Add to budget';
}
function setCurrency(value) {
  if (!CURRENCIES.includes(value)) return;
  currency = value; $('#currency').value = value; savePreferences();
  if (viewMode === 'list') renderCatalog(); else updateSelection();
  if (activePanel?.id === 'budget-panel') renderBudget();
  else if (activePanel?.id === 'cert-detail' && activeCert) openDetail(activeCert);
  else if (activePanel?.id === 'compare-panel') renderCompare();
}
function renderCompare() {
  const root = $('#compare-content'); root.replaceChildren(); const grid = make('div', 'compare-grid');
  for (const cert of certs.filter(item => comparison.has(item.id))) {
    const col = make('section', 'compare-column'); col.append(credentialHeading(cert), make('p', 'credential-description', cert.summary), makeFacts(cert), external('Official credential page', cert.url, 'official-link')); grid.append(col);
  }
  root.append(grid);
}
function renderBudget() {
  const root = $('#budget-content'); root.replaceChildren();
  const controls = make('div', 'budget-controls'), label = make('label', '', 'Currency '), select = make('select'); select.setAttribute('aria-label', 'Budget currency');
  CURRENCIES.forEach(value => option(select, value, value)); select.value = currency; select.addEventListener('change', () => { setCurrency(select.value); $('#budget-content select').focus(); }); label.append(select);
  const estimatesLabel = make('label'), estimates = make('input'); estimates.type = 'checkbox'; estimates.checked = includeEstimates;
  estimates.addEventListener('change', () => { includeEstimates = estimates.checked; savePreferences(); updateSelection(); renderBudget(); $('#budget-content input[type=checkbox]').focus(); });
  estimatesLabel.append(estimates, document.createTextNode('Include reference estimates')); controls.append(label, estimatesLabel); root.append(controls);
  const budget = summarizeBudget(certs, selected, currency, includeEstimates);
  if (!budget.entries.length) { root.append(make('p', 'budget-empty', 'Select credentials using their budget checkboxes in either view.')); return; }
  const list = make('ul', 'budget-list');
  for (const {cert, cents} of budget.entries) {
    const item = make('li', 'budget-item'), text = make('div');
    text.append(make('p', 'budget-name', acronym(cert)), make('p', 'budget-scope', `${cert.provider}. ${cert.price?.scope || 'Price unavailable'}`));
    if (cert.price?.incomplete || cert.price?.note) text.append(make('p', 'budget-scope', cert.price.note));
    const amount = make('div', 'budget-price', cents === null ? 'Excluded' : formatMoney(cents, currency));
    if (cert.price?.status === 'reference') amount.append(make('span', 'fact-note', 'Reference estimate'));
    const remove = make('button', 'budget-remove', '×'); remove.type = 'button'; remove.setAttribute('aria-label', `Remove ${acronym(cert)} from budget`);
    remove.addEventListener('click', () => { toggleSelection(cert.id, false); $('#budget-close').focus(); }); item.append(text, amount, remove); list.append(item);
  }
  root.append(list);
  const total = make('div', 'budget-total'); total.append(make('span', '', budget.unknown || budget.incomplete ? 'Known subtotal' : 'Estimated total'), make('strong', '', budget.priced ? formatMoney(budget.totalCents, currency) : 'Not available')); root.append(total);
  const notes = [`${budget.priced} of ${budget.entries.length} selected credentials included.`];
  if (budget.unknown) notes.push(`${budget.unknown} excluded because a current confirmed price is unavailable, the credential is inactive, or reference estimates are switched off. They are not treated as free.`);
  if (budget.estimates) notes.push(`${budget.estimates} included prices are reference estimates, not independently verified quotes.`);
  if (budget.incomplete) notes.push('Some selections require separately priced training, prerequisites or fees. The subtotal is not the full qualification cost.');
  notes.push('Each credential is priced independently; shared exams and prerequisites are not deduplicated across selections. Taxes, annual maintenance, travel, payment fees and optional training are not included. 1 USD = 3.75 SAR; local checkout prices may differ.'); root.append(make('p', 'budget-notice', notes.join(' ')));
  const clear = make('button', 'budget-clear', 'Clear selection'); clear.type = 'button'; clear.addEventListener('click', () => { selected.clear(); savePreferences(); updateSelection(); renderBudget(); $('#budget-close').focus(); }); root.append(clear);
}
$('#filter-panel').addEventListener('submit', event => event.preventDefault());
$('#filter-toggle').addEventListener('click', () => { const panel = $('#filter-panel'); panel.hidden = !panel.hidden; $('#filter-toggle').setAttribute('aria-expanded', String(!panel.hidden)); renderActiveFilters(); });
$('#currency').value = currency; $('#currency').addEventListener('change', event => setCurrency(event.target.value));
for (const id of fields) $(`#${id}`).addEventListener(id === 'search' ? 'input' : 'change', () => { writeFilters(); renderCatalog(); });
function clearFilters() { for (const id of fields) $(`#${id}`).value = id === 'availability' ? 'all' : ''; writeFilters(); renderCatalog(); }
$('#reset').addEventListener('click', clearFilters);
$('#clear-active').addEventListener('click', () => { clearFilters(); $('#search').focus(); });
$('#cert-sort').addEventListener('change', () => { writeFilters(); renderCatalog(); });
for (const button of document.querySelectorAll('[data-cert-view]')) button.addEventListener('click', () => { viewMode=button.dataset.certView; try {localStorage.setItem('realms-cert-view',viewMode);} catch {} const url=new URL(location.href);url.searchParams.set('view',viewMode);history.replaceState(null,'',url);renderCatalog(); });
$('#compare-reset').addEventListener('click', () => {comparison.clear(); updateSelection(); $('#search').focus();});
$('#compare-open').addEventListener('click', () => { if (comparison.size !== 2) return; renderCompare(); openPanel('#compare-panel'); });
$('#budget-open').addEventListener('click', () => { renderBudget(); openPanel('#budget-panel'); });
for (const id of ['cert-close', 'compare-close', 'budget-close', 'modal-backdrop']) $(`#${id}`).addEventListener('click', closePanel);
document.addEventListener('keydown', event => {
  if (!activePanel) {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input,select,textarea,[contenteditable=true]')) { event.preventDefault(); $('#search').focus(); }
    return;
  }
  if (event.key === 'Escape') { event.preventDefault(); closePanel(); return; }
  if (event.key !== 'Tab') return;
  const items = [...activePanel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),summary')].filter(el => el.getClientRects().length);
  const first = items[0], last = items.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
Promise.all(['certifications.json?v=20261201-audit1', 'domains.json?v=20261201-audit1'].map(async url => {
  const response = await fetch(url); if (!response.ok) throw Error('Unable to load catalog'); return response.json();
})).then(([catalog, roadmap]) => {
  certs = catalog.certifications; categories = catalog.roadmap_categories; domains = roadmap.domains;
  for (const id of selected) if (!byId(id)) selected.delete(id);
  domains.forEach(item => option($('#domain'), item.id, item.name));
  for (const category of categories) for (const sub of category.subcategories) option($('#focus'), `${category.id}:${sub.id}`, category.id === 'ai' ? 'AI Security (all focus areas)' : sub.name || category.name);
  [...new Set(certs.map(cert => cert.provider))].sort().forEach(value => option($('#provider'), value, value));
  ['Beginner', 'Intermediate', 'Advanced', 'Expert'].forEach(value => option($('#level'), value, value));
  $('#availability').value = 'all'; readFilters(); renderCatalog();
  const requested = byId(new URLSearchParams(location.search).get('cert')); if (requested) openDetail(requested);
}).catch(() => { $('#result-count').textContent = 'The certification catalog could not load. Refresh this page to try again.'; $('#cert-results').setAttribute('aria-busy', 'false'); });

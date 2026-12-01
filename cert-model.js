/* Monetary values are handled in cents; SAR conversion uses SAMA's USD peg.
   https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx */
export const USD_TO_SAR = 3.75;
export const CURRENCIES = ['SAR', 'USD'];
export const SORT_MODES = ['name-asc', 'name-desc', 'level-asc', 'level-desc', 'price-asc', 'price-desc', 'reference'];
export const DEFAULT_SORT = 'level-asc';
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
export function matrixLevels(sort = DEFAULT_SORT) {
  return [...(sort === 'level-asc' ? LEVELS : [...LEVELS].reverse()), null];
}
export function sortCredentials(certs, sort = DEFAULT_SORT) {
  const nameOrder = (a, b) => (a.abbreviation || a.name).localeCompare(b.abbreviation || b.name, 'en', {numeric:true, sensitivity:'base'}) || a.id.localeCompare(b.id);
  // cert/map prioritizes matrix entries by weight, then its source acronym.
  const referenceOrder = (a, b) => (b.source_weight ?? 0) - (a.source_weight ?? 0)
    || (a.source_acronym || a.abbreviation || a.name).localeCompare(b.source_acronym || b.abbreviation || b.name)
    || nameOrder(a, b);
  const descending = sort.endsWith('-desc');
  return [...certs].sort((a, b) => {
    if (sort === 'reference') return referenceOrder(a, b);
    if (sort.startsWith('price-') || sort.startsWith('level-')) {
      const price = sort.startsWith('price-');
      const av = price ? priceCents(a) : LEVELS.includes(a.level) ? LEVELS.indexOf(a.level) : null;
      const bv = price ? priceCents(b) : LEVELS.includes(b.level) ? LEVELS.indexOf(b.level) : null;
      // Missing and reference prices remain last in either direction.
      if (av === null || bv === null) return av === bv ? nameOrder(a, b) : av === null ? 1 : -1;
      return (av - bv) * (descending ? -1 : 1) || (price ? nameOrder(a, b) : referenceOrder(a, b));
    }
    return nameOrder(a, b) * (descending ? -1 : 1);
  });
}
export function convertCents(usdCents, currency = 'USD') {
  if (!CURRENCIES.includes(currency)) throw new RangeError('Unsupported currency');
  if (!Number.isSafeInteger(usdCents) || usdCents < 0) throw new RangeError('Invalid amount');
  return currency === 'SAR' ? Math.round(usdCents * 375 / 100) : usdCents;
}
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat
export function formatMoney(cents, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {style: 'currency', currency, currencyDisplay: 'code'}).format(cents / 100);
}
export function priceCents(cert, includeEstimates = false) {
  const price = cert.price;
  const available = !cert.availability || cert.availability === 'active' || (cert.availability === 'legacy' && cert.exam_available === true);
  if (!price || price.billing === 'variable' || !available) return null;
  if (price.status !== 'verified' && !(includeEstimates && price.status === 'reference')) return null;
  if (typeof price.usd !== 'number' || !Number.isFinite(price.usd) || price.usd < 0) return null;
  const quantity = price.quantity ?? 1;
  if (!Number.isSafeInteger(quantity) || quantity < 1) return null;
  const cents = Math.round(price.usd * 100) * quantity;
  return Number.isSafeInteger(cents) ? cents : null;
}
export function summarizeBudget(certs, ids, currency = 'USD', includeEstimates = false) {
  const chosen = new Set(ids);
  const entries = certs.filter(cert => chosen.has(cert.id)).map(cert => {
    const base = priceCents(cert, includeEstimates);
    return {cert, cents: base === null ? null : convertCents(base, currency)};
  });
  return {
    entries,
    totalCents: entries.reduce((sum, entry) => sum + (entry.cents ?? 0), 0),
    priced: entries.filter(entry => entry.cents !== null).length,
    unknown: entries.filter(entry => entry.cents === null).length,
    estimates: entries.filter(entry => entry.cents !== null && entry.cert.price.status === 'reference').length,
    incomplete: entries.filter(entry => entry.cents !== null && entry.cert.price.incomplete).length
  };
}
export function restorePreferences(raw) {
  const defaults = {currency: 'SAR', selected: [], includeEstimates: false};
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== 'object') return defaults;
    return {
      currency: CURRENCIES.includes(value.currency) ? value.currency : defaults.currency,
      selected: Array.isArray(value.selected) ? [...new Set(value.selected.filter(id => typeof id === 'string'))].slice(0, 600) : [],
      includeEstimates: value.includeEstimates === true
    };
  } catch { return defaults; }
}

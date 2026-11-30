/* Monetary values are handled in cents; SAR conversion uses SAMA's USD peg.
   https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx */
export const USD_TO_SAR = 3.75;
export const CURRENCIES = ['SAR', 'USD'];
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
  if (!price || price.billing === 'variable' || (cert.availability && cert.availability !== 'active')) return null;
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

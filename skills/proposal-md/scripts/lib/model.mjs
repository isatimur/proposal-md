// Turn the pricing block into a priced model: line amounts, totals per option,
// extras and payment amounts. All money is whole minor units. The engine only
// computes from the numbers the user gave; it never adds a price of its own.

import { computeTotals, formatMoney, currencyDigits, lineAmount, pricingRules, optionTotals, toMilli } from './money.mjs';

/** A language tag Intl accepts, or "en". Keeps rendering safe on unvalidated input. */
export function safeLocale(tag) {
  try {
    return Intl.getCanonicalLocales(tag || 'en')[0];
  } catch {
    return 'en';
  }
}

/** The full priced view of a validated document. */
export function priceModel(doc) {
  const p = doc.pricing;
  const locale = safeLocale(doc.locale || doc.lang);
  const digits = currencyDigits(p.currency);
  const cfg = { currency: p.currency, locale, digits };
  const money = (minor) => formatMoney(minor, cfg);
  const mode = p.options ? 'options' : 'fixed';
  const rawOptions = p.options || [{ id: 'fixed', name: '', items: p.items }];
  const options = rawOptions.map((o) => {
    const items = o.items.map((it) => {
      const quantity = it.quantity ?? 1;
      return { description: it.description, unit: it.unit || '', quantity, unitPrice: it.unitPrice, amount: lineAmount(it.unitPrice, quantity) };
    });
    const opt = { id: o.id, name: o.name, summary: o.summary || '', recommended: !!o.recommended, includes: o.includes || [], items };
    opt.lines = items.map((i) => i.amount);
    opt.totals = optionTotals(p, { items: o.items.map((it) => ({ unitPrice: it.unitPrice, quantity: it.quantity ?? 1 })) });
    return opt;
  });
  const rules = pricingRules(p);
  const extras = (p.extras || []).map((e) => ({ id: e.id, name: e.name, description: e.description || '', price: e.price }));
  const discount = p.discount ? { label: p.discount.label || '', percent: p.discount.percent ?? null, amount: p.discount.amount ?? null } : null;
  const taxes = (p.taxes || []).map((t) => ({ label: t.label, rate: t.rate }));
  const schedule = (p.schedule || []).map((s) => ({ label: s.label, percent: s.percent, due: s.due || '' }));
  const defaultOption = options.find((o) => o.recommended) || options[0];
  return { mode, currency: p.currency, locale, digits, money, options, extras, rules, discount, taxes, schedule, note: p.note || '', defaultOption };
}

/** Totals for an option with the chosen extras (by id). Same code the web page runs. */
export function totalsFor(model, option, extraIds = []) {
  const extra = model.extras.filter((e) => extraIds.includes(e.id)).map((e) => e.price);
  return computeTotals({ lines: option.lines.concat(extra), ...model.rules });
}

/** "10", "10.5", "7.25": a percent without trailing zeros, in the locale. */
export function formatPercent(value, locale) {
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(value)}%`;
}

/** A quantity such as 2 or 1.5, in the locale. */
export function formatQty(value, locale) {
  return toMilli(value) === null ? String(value) : new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(value);
}

/** A YYYY-MM-DD date in the locale, with no time zone shift. */
export function formatDate(iso, locale) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
  } catch {
    return iso;
  }
}

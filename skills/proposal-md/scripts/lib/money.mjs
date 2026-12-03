// Money maths in integer minor units (cents, pence, centimos). No float ever
// holds money: line amounts, discounts, taxes and the payment schedule all use
// BigInt and round half up at one documented step each.
//
// computeTotals() and formatMoney() are also copied as source text into the
// web version, so the client-side total is the same code as the printed one.

/** A quantity as whole thousandths, or null when it has more than 3 decimals. */
export function toMilli(quantity) {
  const m = Math.round(quantity * 1000);
  return Math.abs(m - quantity * 1000) < 1e-6 ? m : null;
}

/** Hundredths of a percent (basis points), or null when it has more than 2 decimals. */
export function toBasisPoints(percent) {
  const bp = Math.round(percent * 100);
  return Math.abs(bp - percent * 100) < 1e-6 ? bp : null;
}

/** Thousandths of a percent, or null when it has more than 3 decimals. */
export function toMilliPercent(rate) {
  const m = Math.round(rate * 1000);
  return Math.abs(m - rate * 1000) < 1e-6 ? m : null;
}

/** unitPrice (minor units) x quantity, rounded half up to a whole minor unit. */
export function lineAmount(unitPrice, quantity) {
  const n = BigInt(unitPrice) * BigInt(toMilli(quantity));
  const q = n / 1000n;
  return Number(n % 1000n >= 500n ? q + 1n : q);
}

/**
 * Totals for one priced selection. Pure and self-contained (no imports, no
 * closures), so its source can run in the browser unchanged.
 *   input.lines     whole minor-unit amounts (items plus chosen extras)
 *   input.discount  null, { bp } (percent x 100) or { amount } (minor units)
 *   input.taxes     [{ milli }] (rate x 1000), each on the discounted subtotal
 *   input.schedule  [{ bp }] that sum to 10000
 * Rounding: discount and each tax round half up. Payment amounts use the
 * largest-remainder method, so they always add up to the total exactly.
 */
export function computeTotals(input) {
  var B = BigInt, Z = B(0), ONE = B(1), TWO = B(2), BP = B(10000), MP = B(100000);
  function div(n, d) { var q = n / d; return (n % d) * TWO >= d ? q + ONE : q; }
  var subtotal = Z, i;
  for (i = 0; i < input.lines.length; i++) subtotal += B(input.lines[i]);
  var discount = Z, d = input.discount;
  if (d && d.bp != null) discount = div(subtotal * B(d.bp), BP);
  else if (d && d.amount != null) discount = B(d.amount) > subtotal ? subtotal : B(d.amount);
  var taxable = subtotal - discount, taxSum = Z, taxes = [], list = input.taxes || [];
  for (i = 0; i < list.length; i++) {
    var t = div(taxable * B(list[i].milli), MP);
    taxes.push(Number(t));
    taxSum += t;
  }
  var total = taxable + taxSum;
  var plan = input.schedule || [], parts = [], rems = [], used = Z;
  for (i = 0; i < plan.length; i++) {
    var n = total * B(plan[i].bp);
    parts.push(n / BP);
    rems.push(n % BP);
    used += parts[i];
  }
  var order = rems.map(function (r, k) { return k; }).sort(function (a, b) {
    return rems[b] > rems[a] ? 1 : rems[b] < rems[a] ? -1 : a - b;
  });
  for (var left = plan.length ? total - used : Z, k = 0; left > Z; left -= ONE, k++) parts[order[k % order.length]] += ONE;
  return {
    subtotal: Number(subtotal),
    discount: Number(discount),
    taxable: Number(taxable),
    taxes: taxes,
    total: Number(total),
    schedule: parts.map(Number),
  };
}

/**
 * Format whole minor units as money in a locale. Builds a decimal string, so
 * no float rounding. Self-contained; also runs in the browser.
 *   cfg = { currency: 'EUR', locale: 'pt-PT', digits: 2 }
 */
export function formatMoney(minor, cfg) {
  var neg = minor < 0, s = String(Math.abs(minor)), d = cfg.digits;
  if (d > 0) {
    while (s.length <= d) s = '0' + s;
    s = s.slice(0, -d) + '.' + s.slice(-d);
  }
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency', currency: cfg.currency, minimumFractionDigits: d, maximumFractionDigits: d,
  }).format((neg ? '-' : '') + s);
}

/** Minor digits for a currency: 2 for EUR, 0 for JPY, 3 for KWD. */
export function currencyDigits(currency) {
  return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits;
}

/** True when Intl knows the ISO 4217 code. */
export function isCurrency(code) {
  if (!/^[A-Z]{3}$/.test(code)) return false;
  return typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('currency').includes(code) : true;
}

/** The pricing block in the shape computeTotals() wants (everything but lines). */
export function pricingRules(pricing) {
  const d = pricing.discount;
  return {
    discount: !d ? null : d.percent != null ? { bp: toBasisPoints(d.percent) } : { amount: d.amount },
    taxes: (pricing.taxes || []).map((t) => ({ milli: toMilliPercent(t.rate) })),
    schedule: (pricing.schedule || []).map((s) => ({ bp: toBasisPoints(s.percent) })),
  };
}

/** Line amounts for an option's items. */
export const optionLines = (option) => option.items.map((it) => lineAmount(it.unitPrice, it.quantity ?? 1));

/** Totals for one option plus any extras (by id). */
export function optionTotals(pricing, option, extraIds = []) {
  const extras = (pricing.extras || []).filter((e) => extraIds.includes(e.id)).map((e) => e.price);
  return computeTotals({ lines: optionLines(option).concat(extras), ...pricingRules(pricing) });
}

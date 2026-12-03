// Small pieces used by more than one output.

/** The business contact lines the user gave, in a fixed order. Nothing is added. */
export function contactLines(b) {
  return [b.contact, b.email, b.phone, b.website, ...(b.address ? String(b.address).split('\n') : []), b.registration]
    .filter((s) => typeof s === 'string' && s.trim() !== '');
}

/** The lowest total across the options, or the one fixed total. */
export function headlineTotal(M) {
  return Math.min(...M.options.map((o) => o.totals.total));
}

// Validate a proposal document. Zero dependencies: this mirrors
// schema/proposal-md.schema.json, and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount } from './text.mjs';
import { isCurrency, toBasisPoints, toMilli, toMilliPercent, lineAmount } from './money.mjs';

export const LIMITS = {
  title: 120, reference: 40, summary: 1500, goal: 200, scopeItem: 200, name: 80, line: 160, text: 1200,
  desc: 400, phase: 80, duration: 40, unit: 20, id: 30, label: 60, address: 200,
};
export const MAX_GOALS = 8;
export const MAX_SCOPE = 14;
export const MAX_DELIVERABLES = 12;
export const MAX_PHASES = 10;
export const MAX_ITEMS = 14;
export const MAX_OPTIONS = 4;
export const MAX_INCLUDES = 12;
export const MAX_EXTRAS = 8;
export const MAX_TERMS = 10;
export const MAX_MONEY = 1e12; // minor units; keeps every sum a safe integer

const TOP = ['$schema', 'theme', 'paper', 'lang', 'locale', 'business', 'client', 'title', 'reference', 'date', 'validUntil', 'summary',
  'goals', 'scope', 'deliverables', 'timeline', 'pricing', 'assumptions', 'terms', 'acceptance'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isText = (v) => typeof v === 'string' && v.trim() !== '';

export function validDate(s) {
  if (!DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const unknown = (obj, allowed, where) => {
    for (const k of Object.keys(obj)) if (!allowed.includes(k)) err(`unknown field "${where}${k}" (allowed: ${allowed.join(', ')})`);
  };
  const text = (obj, key, where, { required = false, max = LIMITS.line } = {}) => {
    const v = obj[key];
    if (v === undefined) {
      if (required) err(`"${where}${key}" is required`);
      return;
    }
    if (typeof v !== 'string') return err(`"${where}${key}" must be text`);
    if (required && v.trim() === '') return err(`"${where}${key}" is required and must be non-empty text`);
    if (charCount(v) > max) err(`"${where}${key}" has ${charCount(v)} characters; the limit is ${max}`);
  };
  const list = (value, where, { max, min = 0 } = {}) => {
    if (value === undefined) return null;
    if (!Array.isArray(value)) return void err(`"${where}" must be a list`);
    if (value.length > max) err(`"${where}" has ${value.length} entries; the limit is ${max}`);
    if (value.length < min) err(`"${where}" needs at least ${min} entr${min === 1 ? 'y' : 'ies'}`);
    return value;
  };
  const strings = (value, where, opts) => {
    const arr = list(value, where, opts);
    arr?.forEach((s, i) => {
      if (!isText(s)) err(`"${where}[${i}]" must be non-empty text`);
      else if (charCount(s) > opts.each) err(`"${where}[${i}]" has ${charCount(s)} characters; the limit is ${opts.each}`);
    });
  };

  unknown(doc, TOP, '');
  for (const k of ['$schema', 'theme', 'paper', 'lang', 'locale']) if (doc[k] !== undefined && typeof doc[k] !== 'string') err(`"${k}" must be text`);
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) err(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) err(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  for (const k of ['lang', 'locale']) {
    if (typeof doc[k] === 'string' && !LANG.test(doc[k])) err(`"${k}" is "${doc[k]}"; use a language tag such as "en", "pt-PT" or "ar"`);
  }

  text(doc, 'title', '', { required: true, max: LIMITS.title });
  text(doc, 'reference', '', { max: LIMITS.reference });
  text(doc, 'summary', '', { required: true, max: LIMITS.summary });
  for (const k of ['date', 'validUntil']) {
    if (doc[k] === undefined) {
      if (k === 'date') err('"date" is required, as YYYY-MM-DD');
    } else if (typeof doc[k] !== 'string' || !validDate(doc[k])) err(`"${k}" must be a real date as YYYY-MM-DD`);
  }
  if (validDate(doc.date) && validDate(doc.validUntil) && doc.validUntil < doc.date) err('"validUntil" is before "date"');
  if (!doc.validUntil) warnings.push('no "validUntil": the proposal shows no expiry date. Ask the client or the user whether it should have one.');

  // business and client
  for (const [key, req] of [['business', true], ['client', true]]) {
    const o = doc[key];
    if (o === undefined) {
      if (req) err(`"${key}" is required`);
      continue;
    }
    if (!isObj(o)) {
      err(`"${key}" must be an object`);
      continue;
    }
    const allowed = key === 'business'
      ? ['name', 'tagline', 'contact', 'email', 'phone', 'website', 'address', 'registration']
      : ['name', 'contact', 'email', 'phone', 'address'];
    unknown(o, allowed, `${key}.`);
    text(o, 'name', `${key}.`, { required: true, max: LIMITS.name });
    for (const k of allowed.slice(1)) text(o, k, `${key}.`, { max: k === 'address' ? LIMITS.address : LIMITS.line });
  }

  strings(doc.goals, 'goals', { max: MAX_GOALS, each: LIMITS.goal });

  // scope
  if (doc.scope === undefined) err('"scope" is required, with a non-empty "in" list');
  else if (!isObj(doc.scope)) err('"scope" must be an object');
  else {
    unknown(doc.scope, ['in', 'out'], 'scope.');
    if (doc.scope.in === undefined) err('"scope.in" is required');
    strings(doc.scope.in, 'scope.in', { max: MAX_SCOPE, min: 1, each: LIMITS.scopeItem });
    strings(doc.scope.out, 'scope.out', { max: MAX_SCOPE, each: LIMITS.scopeItem });
  }

  list(doc.deliverables, 'deliverables', { max: MAX_DELIVERABLES })?.forEach((d, i) => {
    const w = `deliverables[${i}].`;
    if (!isObj(d)) return err(`"deliverables[${i}]" must be an object`);
    unknown(d, ['name', 'description'], w);
    text(d, 'name', w, { required: true, max: LIMITS.name });
    text(d, 'description', w, { max: LIMITS.desc });
  });

  list(doc.timeline, 'timeline', { max: MAX_PHASES })?.forEach((p, i) => {
    const w = `timeline[${i}].`;
    if (!isObj(p)) return err(`"timeline[${i}]" must be an object`);
    unknown(p, ['phase', 'duration', 'description', 'milestone'], w);
    text(p, 'phase', w, { required: true, max: LIMITS.phase });
    text(p, 'duration', w, { required: true, max: LIMITS.duration });
    text(p, 'description', w, { max: LIMITS.desc });
    text(p, 'milestone', w, { max: LIMITS.line });
  });

  validatePricing(doc.pricing, { err, warn: (m) => warnings.push(m), unknown, text, list });

  strings(doc.assumptions, 'assumptions', { max: 12, each: LIMITS.desc });
  list(doc.terms, 'terms', { max: MAX_TERMS })?.forEach((t, i) => {
    const w = `terms[${i}].`;
    if (!isObj(t)) return err(`"terms[${i}]" must be an object`);
    unknown(t, ['title', 'text'], w);
    text(t, 'title', w, { required: true, max: LIMITS.name });
    text(t, 'text', w, { required: true, max: LIMITS.text });
  });

  if (doc.acceptance !== undefined) {
    if (!isObj(doc.acceptance)) err('"acceptance" must be an object');
    else {
      unknown(doc.acceptance, ['text', 'signers'], 'acceptance.');
      text(doc.acceptance, 'text', 'acceptance.', { max: LIMITS.text });
      list(doc.acceptance.signers, 'acceptance.signers', { max: 4 })?.forEach((s, i) => {
        const w = `acceptance.signers[${i}].`;
        if (!isObj(s)) return err(`"acceptance.signers[${i}]" must be an object`);
        unknown(s, ['party', 'name', 'role'], w);
        text(s, 'party', w, { required: true, max: LIMITS.name });
        text(s, 'name', w, { max: LIMITS.name });
        text(s, 'role', w, { max: LIMITS.name });
      });
    }
  }
  return { errors, warnings };
}

function validatePricing(p, { err, warn, unknown, text, list }) {
  if (p === undefined) return err('"pricing" is required');
  if (!isObj(p)) return err('"pricing" must be an object');
  unknown(p, ['currency', 'items', 'options', 'extras', 'discount', 'taxes', 'schedule', 'note'], 'pricing.');
  if (typeof p.currency !== 'string' || !isCurrency(p.currency)) err('"pricing.currency" must be an ISO 4217 code such as "EUR", "GBP" or "USD"');
  text(p, 'note', 'pricing.', { max: LIMITS.text });

  const hasItems = p.items !== undefined;
  const hasOptions = p.options !== undefined;
  if (hasItems === hasOptions) err('"pricing" needs exactly one of "items" (one fixed price) or "options" (packages to choose from)');

  const subtotals = [];
  const checkItems = (items, where) => {
    const arr = list(items, where, { max: MAX_ITEMS, min: 1 });
    let sum = 0;
    arr?.forEach((it, i) => {
      const w = `${where}[${i}].`;
      if (!isObj(it)) return err(`"${where}[${i}]" must be an object`);
      unknown(it, ['description', 'quantity', 'unit', 'unitPrice'], w);
      text(it, 'description', w, { required: true, max: LIMITS.line });
      text(it, 'unit', w, { max: LIMITS.unit });
      const q = it.quantity === undefined ? 1 : it.quantity;
      const qOk = typeof q === 'number' && Number.isFinite(q) && q > 0 && q <= 100000 && toMilli(q) !== null;
      if (!qOk) err(`"${w}quantity" must be a number above 0 with at most 3 decimals`);
      if (!Number.isSafeInteger(it.unitPrice) || it.unitPrice < 0 || it.unitPrice > MAX_MONEY) {
        err(`"${w}unitPrice" must be a whole number of minor units (cents, pence) from 0 to ${MAX_MONEY}`);
      } else if (qOk) sum += lineAmount(it.unitPrice, q);
    });
    return sum;
  };

  if (hasItems) subtotals.push(checkItems(p.items, 'pricing.items'));
  if (hasOptions) {
    const opts = list(p.options, 'pricing.options', { max: MAX_OPTIONS, min: 1 });
    const seen = new Set();
    let recommended = 0;
    opts?.forEach((o, i) => {
      const w = `pricing.options[${i}].`;
      if (!isObj(o)) return err(`"pricing.options[${i}]" must be an object`);
      unknown(o, ['id', 'name', 'summary', 'recommended', 'includes', 'items'], w);
      if (typeof o.id !== 'string' || !ID.test(o.id) || o.id.length > LIMITS.id) err(`"${w}id" must be lower-case letters, digits and hyphens, such as "standard"`);
      else if (seen.has(o.id)) err(`"${w}id" repeats "${o.id}"`);
      else seen.add(o.id);
      text(o, 'name', w, { required: true, max: LIMITS.label });
      text(o, 'summary', w, { max: LIMITS.desc });
      if (o.recommended !== undefined && typeof o.recommended !== 'boolean') err(`"${w}recommended" must be true or false`);
      if (o.recommended) recommended++;
      const inc = list(o.includes, `${w}includes`, { max: MAX_INCLUDES });
      inc?.forEach((s, k) => {
        if (!isText(s) || charCount(s) > LIMITS.line) err(`"${w}includes[${k}]" must be text of at most ${LIMITS.line} characters`);
      });
      subtotals.push(checkItems(o.items, `${w}items`));
    });
    if (recommended > 1) err('only one option may have "recommended": true');
  }

  const extraIds = new Set();
  list(p.extras, 'pricing.extras', { max: MAX_EXTRAS })?.forEach((e, i) => {
    const w = `pricing.extras[${i}].`;
    if (!isObj(e)) return err(`"pricing.extras[${i}]" must be an object`);
    unknown(e, ['id', 'name', 'description', 'price'], w);
    if (typeof e.id !== 'string' || !ID.test(e.id) || e.id.length > LIMITS.id) err(`"${w}id" must be lower-case letters, digits and hyphens`);
    else if (extraIds.has(e.id)) err(`"${w}id" repeats "${e.id}"`);
    else extraIds.add(e.id);
    text(e, 'name', w, { required: true, max: LIMITS.label });
    text(e, 'description', w, { max: LIMITS.line });
    if (!Number.isSafeInteger(e.price) || e.price < 0 || e.price > MAX_MONEY) err(`"${w}price" must be a whole number of minor units from 0 to ${MAX_MONEY}`);
  });

  if (p.discount !== undefined) {
    const d = p.discount;
    if (!isObj(d)) err('"pricing.discount" must be an object');
    else {
      unknown(d, ['label', 'percent', 'amount'], 'pricing.discount.');
      text(d, 'label', 'pricing.discount.', { max: LIMITS.label });
      if ((d.percent === undefined) === (d.amount === undefined)) err('"pricing.discount" needs exactly one of "percent" or "amount"');
      else if (d.percent !== undefined) {
        if (typeof d.percent !== 'number' || !(d.percent > 0 && d.percent <= 100) || toBasisPoints(d.percent) === null) {
          err('"pricing.discount.percent" must be above 0 and at most 100, with at most 2 decimals');
        }
      } else if (!Number.isSafeInteger(d.amount) || d.amount <= 0 || d.amount > MAX_MONEY) {
        err('"pricing.discount.amount" must be a whole number of minor units above 0');
      } else if (subtotals.length && d.amount > Math.min(...subtotals)) {
        warn('"pricing.discount.amount" is larger than the smallest option subtotal, so that option shows a discount equal to its subtotal.');
      }
    }
  }

  list(p.taxes, 'pricing.taxes', { max: 3 })?.forEach((t, i) => {
    const w = `pricing.taxes[${i}].`;
    if (!isObj(t)) return err(`"pricing.taxes[${i}]" must be an object`);
    unknown(t, ['label', 'rate'], w);
    text(t, 'label', w, { required: true, max: LIMITS.label });
    if (typeof t.rate !== 'number' || !(t.rate >= 0 && t.rate <= 100) || toMilliPercent(t.rate) === null) {
      err(`"${w}rate" must be a percent from 0 to 100 with at most 3 decimals`);
    }
  });

  const sched = list(p.schedule, 'pricing.schedule', { max: 8 });
  if (sched) {
    let bp = 0;
    let ok = true;
    sched.forEach((s, i) => {
      const w = `pricing.schedule[${i}].`;
      if (!isObj(s)) return void (ok = false, err(`"pricing.schedule[${i}]" must be an object`));
      unknown(s, ['label', 'percent', 'due'], w);
      text(s, 'label', w, { required: true, max: LIMITS.label });
      text(s, 'due', w, { max: LIMITS.label });
      const b = typeof s.percent === 'number' && s.percent > 0 && s.percent <= 100 ? toBasisPoints(s.percent) : null;
      if (b === null) {
        ok = false;
        err(`"${w}percent" must be above 0 and at most 100, with at most 2 decimals`);
      } else bp += b;
    });
    if (ok && sched.length && bp !== 10000) err(`"pricing.schedule" percentages add up to ${bp / 100}; they must add up to 100`);
  }
}

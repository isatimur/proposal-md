// Engine tests: validation, money maths, rendering, the three outputs, themes, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { validate } from '../skills/proposal-md/scripts/lib/validate.mjs';
import { renderProposal, renderSummary, renderWeb, renderPreview, proposalPages } from '../skills/proposal-md/scripts/lib/render.mjs';
import { textDir, langDir } from '../skills/proposal-md/scripts/lib/text.mjs';
import { PAPER_IDS } from '../skills/proposal-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/proposal-md/scripts/themes/index.mjs';
import { computeTotals, formatMoney, lineAmount, toBasisPoints } from '../skills/proposal-md/scripts/lib/money.mjs';
import { priceModel, totalsFor } from '../skills/proposal-md/scripts/lib/model.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const clone = (o) => JSON.parse(JSON.stringify(o));
const fixed = () => ({
  business: { name: 'Test Co' }, client: { name: 'Client Ltd' }, title: 'Job', date: '2026-01-05', summary: 'Do the job.',
  scope: { in: ['The work'] }, pricing: { currency: 'EUR', items: [{ description: 'Work', unitPrice: 10000 }] },
});
const options = () => {
  const d = fixed();
  d.pricing = { currency: 'EUR', options: [
    { id: 'a', name: 'A', includes: ['One'], items: [{ description: 'x', unitPrice: 1000 }] },
    { id: 'b', name: 'B', recommended: true, includes: ['One', 'Two'], items: [{ description: 'y', unitPrice: 2500 }] },
  ] };
  return d;
};
const errs = (d) => validate(d).errors.join(' | ');

test('there are at least five examples, all valid, covering every theme and one Portuguese', () => {
  assert.ok(files.length >= 5);
  const docs = files.map(load);
  for (const [i, d] of docs.entries()) assert.deepEqual(validate(d).errors, [], files[i]);
  assert.deepEqual(new Set(docs.map((d) => d.theme)), new Set(THEME_IDS));
  assert.ok(docs.some((d) => /^pt/.test(d.lang)));
});

test('validate: a minimal document is valid; required fields, unknown fields, enums', () => {
  assert.deepEqual(validate(fixed()).errors, []);
  assert.match(errs({}), /"business" is required/);
  assert.match(errs({ ...fixed(), colour: 1 }), /unknown field "colour"/);
  assert.match(errs({ ...fixed(), theme: 'neon' }), /"theme" is "neon"/);
  assert.match(errs({ ...fixed(), paper: 'a6' }), /"paper" is "a6"/);
  assert.match(errs({ ...fixed(), date: '2026-02-31' }), /"date" must be a real date/);
  assert.match(errs({ ...fixed(), validUntil: '2025-01-01' }), /before "date"/);
  assert.match(errs([]), /one JSON object/);
  assert.match(errs({ ...fixed(), title: 'x'.repeat(121) }), /121 characters; the limit is 120/);
  assert.equal(validate(fixed()).warnings.length, 1, 'warns about a missing validUntil');
  assert.match(errs({ ...fixed(), scope: { in: [] } }), /at least 1/);
});

test('validate: pricing rules', () => {
  const d = fixed();
  d.pricing.options = options().pricing.options;
  assert.match(errs(d), /exactly one of "items"/);
  const none = fixed();
  delete none.pricing.items;
  assert.match(errs(none), /exactly one of "items"/);
  const cur = fixed();
  cur.pricing.currency = 'EURO';
  assert.match(errs(cur), /ISO 4217/);
  const price = fixed();
  price.pricing.items[0].unitPrice = 10.5;
  assert.match(errs(price), /whole number of minor units/);
  const qty = fixed();
  qty.pricing.items[0].quantity = 1.2345;
  assert.match(errs(qty), /at most 3 decimals/);
  const dup = options();
  dup.pricing.options[1].id = 'a';
  assert.match(errs(dup), /repeats "a"/);
  const rec = options();
  rec.pricing.options[0].recommended = true;
  assert.match(errs(rec), /only one option/);
  const disc = fixed();
  disc.pricing.discount = { percent: 10, amount: 100 };
  assert.match(errs(disc), /exactly one of "percent" or "amount"/);
  const tax = fixed();
  tax.pricing.taxes = [{ label: 'VAT', rate: 20.0001 }];
  assert.match(errs(tax), /at most 3 decimals/);
});

test('validate: the payment schedule must add up to 100', () => {
  const d = fixed();
  d.pricing.schedule = [{ label: 'a', percent: 33.33 }, { label: 'b', percent: 33.33 }, { label: 'c', percent: 33.33 }];
  assert.match(errs(d), /add up to 99.99; they must add up to 100/);
  d.pricing.schedule = [{ label: 'a', percent: 40 }, { label: 'b', percent: 61 }];
  assert.match(errs(d), /add up to 101/);
  d.pricing.schedule = [{ label: 'a', percent: 33.33 }, { label: 'b', percent: 33.33 }, { label: 'c', percent: 33.34 }];
  assert.deepEqual(validate(d).errors, []);
  d.pricing.schedule = [{ label: 'a', percent: 0 }, { label: 'b', percent: 100 }];
  assert.match(errs(d), /above 0/);
});

test('money: integer minor units, round half up, schedule adds up exactly', () => {
  assert.equal(lineAmount(5, 0.5), 3);
  assert.equal(lineAmount(4, 0.5), 2);
  assert.equal(lineAmount(10000, 1.5), 15000);
  assert.equal(lineAmount(999, 3), 2997);
  assert.equal(toBasisPoints(33.33), 3333);
  const t = computeTotals({ lines: [1999, 5001], discount: { bp: 1000 }, taxes: [{ milli: 20000 }], schedule: [{ bp: 3333 }, { bp: 3333 }, { bp: 3334 }] });
  assert.equal(t.subtotal, 7000);
  assert.equal(t.discount, 700);
  assert.equal(t.taxes[0], 1260);
  assert.equal(t.total, 7560);
  assert.equal(t.schedule.reduce((a, b) => a + b, 0), t.total);
  assert.deepEqual(computeTotals({ lines: [100], discount: { amount: 500 }, taxes: [], schedule: [] }).total, 0, 'a discount never goes below zero');
  // property: for many random inputs the payment amounts always add up to the total
  let seed = 7;
  const rnd = (n) => ((seed = (seed * 1103515245 + 12345) % 2147483648) % n);
  for (let i = 0; i < 300; i++) {
    const lines = Array.from({ length: 1 + rnd(5) }, () => rnd(2000000));
    const a = rnd(10000);
    const r = computeTotals({ lines, discount: rnd(2) ? { bp: rnd(5000) } : null, taxes: [{ milli: rnd(30000) }], schedule: [{ bp: a }, { bp: 10000 - a }] });
    assert.equal(r.schedule.reduce((x, y) => x + y, 0), r.total);
    assert.equal(r.total, r.taxable + r.taxes[0]);
  }
  assert.equal(formatMoney(123456, { currency: 'EUR', locale: 'pt-PT', digits: 2 }).replace(/\s/g, ' '), '1234,56 €'.replace(/\s/g, ' '));
  assert.match(formatMoney(5, { currency: 'JPY', locale: 'en', digits: 0 }), /5/);
});

test('every example prices to a total that the model and the page agree on', () => {
  for (const f of files) {
    const d = load(f);
    const M = priceModel(d);
    for (const o of M.options) assert.equal(totalsFor(M, o).total, o.totals.total, f);
    const web = renderWeb(d);
    assert.ok(web.includes(M.money(M.defaultOption.totals.total)), `${f}: web shows the default total`);
  }
});

test('the web page runs the same maths: its embedded source equals computeTotals', () => {
  const d = load('brand-refresh-studio.json');
  const html = renderWeb(d);
  const script = html.match(/<script>(function computeTotals[\s\S]*?)\(function\(\)\{\nvar D=/)[1];
  const ctx = vm.createContext({});
  vm.runInContext(`${script}\nthis.computeTotals=computeTotals;this.formatMoney=formatMoney;`, ctx);
  const M = priceModel(d);
  const subsets = [[], ['extra-round'], ['social'], ['extra-round', 'social']];
  for (const o of M.options) {
    for (const ex of subsets) {
      const lines = o.lines.concat(M.extras.filter((e) => ex.includes(e.id)).map((e) => e.price));
      const inPage = ctx.computeTotals({ lines, ...M.rules });
      assert.deepEqual(JSON.parse(JSON.stringify(inPage)), totalsFor(M, o, ex));
      assert.equal(ctx.formatMoney(inPage.total, { currency: M.currency, locale: M.locale, digits: M.digits }), M.money(inPage.total));
    }
  }
  assert.match(html, /name="option"/);
  assert.match(html, /name="extra"/);
});

test('proposal: cover, contents with page numbers, comparison table, page numbers', () => {
  const d = load('brand-refresh-studio.json');
  const html = renderProposal(d);
  assert.match(html, /class="page cover"/);
  assert.match(html, /class="page toc-page"/);
  assert.match(html, /class="tbl compare"/);
  const { pages, starts, total } = proposalPages(d, THEMES.studio, { w: 210, h: 297 });
  assert.equal(pages.length, total);
  assert.match(html, new RegExp(`Page 2 of ${total}`));
  for (const [id, n] of Object.entries(starts)) {
    const page = pages[n - 1];
    assert.ok(page.includes(`id="sec-${id}"`), `${id} starts on page ${n}`);
    assert.ok(html.includes(`<span class="toc-p">${n}</span>`));
  }
  assert.ok(total >= 5);
});

test('summary is one page; web has the selector', () => {
  const d = load('booking-app-tech.json');
  const s = renderSummary(d);
  assert.equal((s.match(/class="page sum"/g) || []).length, 1);
  assert.ok(!/class="page toc-page"/.test(s));
  const w = renderWeb(d);
  assert.equal((w.match(/type="radio" name="option"/g) || []).length, 2);
  assert.match(w, /data-total/);
  const fx = renderWeb(fixed());
  assert.ok(!/type="radio"/.test(fx), 'a fixed price has no selector');
});

test('render: paper and theme options, unknown values throw, fonts can be switched off', () => {
  for (const theme of THEME_IDS) for (const paper of PAPER_IDS) {
    const html = renderProposal(fixed(), { theme, paper });
    assert.match(html, new RegExp(`theme-${theme}`));
    assert.match(html, /data-fit="pending"/);
  }
  assert.match(renderProposal(fixed(), { paper: 'letter' }), /@page\{size:215.9mm 279.4mm;margin:0\}/);
  assert.throws(() => renderProposal(fixed(), { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderProposal(fixed(), { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderProposal(fixed(), { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderProposal(fixed()), /fonts\.googleapis/);
});

test('preview: three themes by default, one figure each', () => {
  const html = renderPreview(options());
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  assert.equal((renderPreview(options(), { themes: ['tech'] }).match(/<figure/g) || []).length, 1);
});

test('the engine never invents terms, expiry dates or prices', () => {
  const html = renderProposal(fixed());
  assert.ok(!/>Terms</.test(html), 'no terms section without user terms');
  assert.ok(!/Valid until/.test(html), 'no expiry without validUntil');
  assert.ok(!/Assumptions/.test(html));
  assert.match(html, /€100\.00|100,00/);
  const t = fixed();
  t.terms = [{ title: 'Payment', text: 'Pay in 14 days.' }];
  assert.match(renderProposal(t), /Pay in 14 days\./);
});

test('right-to-left, non-Latin and Portuguese text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('pt-PT'), 'ltr');
  const ar = fixed();
  Object.assign(ar, { lang: 'ar', title: 'عرض لتصميم الموقع', summary: 'نحن نصمم موقعًا جديدًا.' });
  ar.business.name = 'استوديو النخيل';
  assert.deepEqual(validate(ar).errors, []);
  const html = renderProposal(ar);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /عرض لتصميم الموقع/);
  assert.match(html, /المحتويات/);
  const jp = fixed();
  jp.title = '新しいウェブサイト';
  jp.client.name = 'Ёлка и Ко';
  const h = renderProposal(jp);
  assert.match(h, /新しいウェブサイト/);
  assert.match(h, /Ёлка и Ко/);
  const pt = renderProposal(load('loja-online-ceramica-pt.json'));
  assert.match(pt, /Índice/);
  assert.match(pt, /Proposta/);
  assert.match(pt, /IVA/);
});

test('every theme has an id, label, mood, fonts, variables and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(t.fonts.length >= 2);
    for (const v of ['--ink', '--paper', '--accent', '--f-head', '--f-body']) assert.ok(t.vars[v], `${id} sets ${v}`);
    for (const css of [t.css, t.webCss || '']) {
      for (const rule of css.split('}').map((r) => r.trim()).filter(Boolean)) {
        assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
      }
    }
  }
  assert.equal(new Set(Object.values(THEMES).map((t) => t.vars['--f-head'])).size, 5, 'five different headline fonts');
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/proposal-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/proposal-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/proposal-md.schema.json to skills/proposal-md/schema.json');
  const s = JSON.parse(a);
  assert.deepEqual(s.properties.theme.enum, THEME_IDS);
  assert.deepEqual(s.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(s.required.slice().sort(), ['business', 'client', 'date', 'pricing', 'scope', 'summary', 'title']);
  assert.equal(s.properties.title.maxLength, 120);
  assert.equal(s.properties.summary.maxLength, 1500);
  assert.equal(s.properties.pricing.properties.options.maxItems, 4);
  assert.equal(s.properties.timeline.maxItems, 10);
  assert.deepEqual(Object.keys(s.properties).filter((k) => k !== '$schema').sort(),
    ['acceptance', 'assumptions', 'business', 'client', 'date', 'deliverables', 'goals', 'lang', 'locale', 'paper', 'pricing', 'reference', 'scope', 'summary', 'terms', 'theme', 'timeline', 'title', 'validUntil']);
});

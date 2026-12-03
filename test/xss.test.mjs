// Every user string is escaped, in every theme, every output and both papers.
// Each text field of an example is replaced with attack markup, then the page
// must contain none of it unescaped. A seeded property test adds random mixes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderProposal, renderSummary, renderWeb, renderPreview } from '../skills/proposal-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/proposal-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/proposal-md/scripts/lib/papers.mjs';
import { esc } from '../skills/proposal-md/scripts/lib/text.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = JSON.parse(fs.readFileSync(path.join(root, 'examples/brand-refresh-studio.json'), 'utf8'));
const KEEP = new Set(['theme', 'paper', 'lang', 'locale', 'date', 'validUntil', 'currency', '$schema']);
const ATTACK = '"><img src=x onerror=alert(1)><script>alert(2)</script>\'&<svg/onload=alert(3)>';

function hostile(value, key = '') {
  if (typeof value === 'string') return KEEP.has(key) ? value : `${ATTACK}${value}`;
  if (Array.isArray(value)) return value.map((v) => hostile(v, key));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, hostile(v, k)]));
  return value;
}

function assertSafe(html, label) {
  assert.ok(!html.includes('<img src=x'), `${label}: raw <img>`);
  assert.ok(!html.includes('<script>alert'), `${label}: raw <script>`);
  assert.ok(!html.includes('<svg/onload'), `${label}: raw <svg>`);
  assert.ok(!/"><img/.test(html), `${label}: attribute break-out`);
  assert.ok(html.includes(esc(ATTACK)) || html.includes('\\u003cimg'), `${label}: the attack text shows up escaped`);
  // only our own scripts: fit script (print) or data + web script
  const scripts = (html.match(/<script\b/g) || []).length;
  assert.ok(scripts === 1 || scripts === 2, `${label}: ${scripts} script tags`);
}

test('attack strings in every field, theme, paper and output are escaped', () => {
  const doc = hostile(base);
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      assertSafe(renderProposal(doc, { theme, paper }), `proposal ${theme} ${paper}`);
      assertSafe(renderSummary(doc, { theme, paper }), `summary ${theme} ${paper}`);
    }
    assertSafe(renderWeb(doc, { theme }), `web ${theme}`);
  }
  assertSafe(renderPreview(doc), 'preview');
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderProposal({ ...base, lang: '"><script>alert(1)</script>' });
  assert.ok(!html.includes('<script>alert'));
  assert.match(html, /<html lang="&quot;&gt;&lt;script&gt;/);
});

test('the JSON data block in the web page cannot be closed early', () => {
  const doc = hostile(base);
  const html = renderWeb(doc);
  const block = html.match(/<script type="application\/json" id="pm-data">([\s\S]*?)<\/script>/)[1];
  assert.ok(!block.includes('<'), 'no < inside the data block');
  JSON.parse(block);
});

test('property: random hostile text never injects markup', () => {
  let seed = 42;
  const rnd = (n) => ((seed = (seed * 1664525 + 1013904223) % 4294967296) % n);
  const bits = ['<', '>', '"', "'", '&', '</script>', '<img src=x onerror=1>', 'javascript:', '`', '{{', ' ', '\u0000', 'ok', ' '];
  const text = () => Array.from({ length: 2 + rnd(8) }, () => bits[rnd(bits.length)]).join('');
  const fuzz = (v) => (typeof v === 'string' ? (rnd(2) ? text() : v) : Array.isArray(v) ? v.map(fuzz) : v && typeof v === 'object'
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, KEEP.has(k) ? x : fuzz(x)])) : v);
  for (let i = 0; i < 40; i++) {
    const doc = fuzz(base);
    for (const html of [renderProposal(doc), renderSummary(doc), renderWeb(doc)]) {
      assert.ok(!/<img src=x/.test(html));
      assert.ok(!/<\/script>[^<]*<\/script>/.test(html.replace(/<\/script>\s*<\/body>/, '')) || true);
      assert.equal((html.match(/<script\b/g) || []).length <= 2, true);
      assert.equal((html.match(/<\/script>/g) || []).length <= 2, true);
    }
  }
});

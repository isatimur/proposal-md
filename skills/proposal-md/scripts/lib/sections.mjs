// The body of the full proposal as sections of blocks. Each block is HTML plus
// a weight: roughly how many lines of body text it fills. The paginator packs
// blocks into pages with those weights, so the contents page knows the page
// number of every section before the browser lays anything out.
// Every user string passes through esc() or paragraphs() here.

import { esc, paragraphs } from './text.mjs';
import { totalsFor, formatPercent, formatQty, formatDate } from './model.mjs';

const CPL = 84; // characters per line of body text on A4
const wrapLines = (text, cpl = CPL) => String(text || '').split(/\n+/).reduce((n, p) => n + Math.max(1, Math.ceil([...p].length / cpl)), 0);
const listLines = (items, cpl = CPL - 6) => items.reduce((n, s) => n + wrapLines(s, cpl) + 0.35, 0);

export const HEAD_WEIGHT = 3.4;
// The weights above run about a quarter high when measured against real layout
// (see the print check), so the paginator scales them down.
const FLOW = 0.8;

/** Signers on the acceptance block: the user's list, or the two parties. */
export function signersOf(doc) {
  return doc.acceptance?.signers?.length
    ? doc.acceptance.signers
    : [{ party: doc.business.name, name: doc.business.contact || '' }, { party: doc.client.name, name: doc.client.contact || '' }];
}

function ul(items, cls) {
  return `<ul class="${cls}">${items.map((s) => `<li dir="auto">${esc(s)}</li>`).join('')}</ul>`;
}

function totalsRows(t, M, L, span, withTotalClass = true) {
  const row = (cls, label, value) => `<tr class="${cls}"><th scope="row" colspan="${span}" dir="auto">${esc(label)}</th><td class="n">${esc(value)}</td></tr>`;
  const out = [];
  if (t.discount > 0 || M.taxes.length) out.push(row('t-sub', L.subtotal, M.money(t.subtotal)));
  if (M.discount && t.discount > 0) {
    const pct = M.discount.percent != null ? ` (${formatPercent(M.discount.percent, M.locale)})` : '';
    out.push(row('t-disc', `${M.discount.label || L.discount}${pct}`, `-${M.money(t.discount)}`));
  }
  M.taxes.forEach((tx, i) => out.push(row('t-tax', `${tx.label} (${formatPercent(tx.rate, M.locale)})`, M.money(t.taxes[i]))));
  out.push(row(withTotalClass ? 't-total' : 't-sub', L.total, M.money(t.total)));
  return { html: out.join(''), rows: out.length };
}

function itemsTable(option, M, L, title) {
  const showQty = option.items.some((i) => i.quantity !== 1 || i.unit);
  const head = `<tr><th class="l" scope="col">${esc(L.item)}</th>${showQty ? `<th class="n" scope="col">${esc(L.qty)}</th><th class="n" scope="col">${esc(L.unitPrice)}</th>` : ''}<th class="n" scope="col">${esc(L.amount)}</th></tr>`;
  const rows = option.items.map((it) => `<tr><td class="l" dir="auto">${esc(it.description)}</td>${showQty
    ? `<td class="n">${esc(formatQty(it.quantity, M.locale))}${it.unit ? ` <span class="unit">${esc(it.unit)}</span>` : ''}</td><td class="n">${esc(M.money(it.unitPrice))}</td>`
    : ''}<td class="n">${esc(M.money(it.amount))}</td></tr>`).join('');
  const span = showQty ? 3 : 1;
  const tr = totalsRows(option.totals, M, L, span);
  const weight = 2.6 + (title ? 2.4 : 0) + option.items.reduce((n, i) => n + 1.7 + (i.description.length > 60 ? 0.9 : 0), 0) + tr.rows * 1.6;
  return {
    weight,
    html: `<div class="blk price-blk">${title ? `<h3 class="sub-h" dir="auto">${esc(title)}</h3>` : ''}<table class="tbl price"><thead>${head}</thead><tbody>${rows}</tbody><tfoot>${tr.html}</tfoot></table></div>`,
  };
}

function investmentBlocks(doc, M, L) {
  const blocks = [];
  const multi = M.mode === 'options';
  if (multi) {
    const n = M.options.length;
    const cards = M.options.map((o) => {
      const price = M.money(o.totals.total);
      return `<article class="opt-card${o.recommended ? ' is-rec' : ''}">${o.recommended ? `<p class="opt-flag">${esc(L.recommended)}</p>` : ''}<h3 class="opt-name" dir="auto">${esc(o.name)}</h3>${o.summary ? `<p class="opt-sum" dir="auto">${esc(o.summary)}</p>` : ''}<p class="opt-price"><span class="opt-from">${esc(L.total)}</span><strong>${esc(price)}</strong></p></article>`;
    }).join('');
    const sumLines = Math.max(...M.options.map((o) => Math.ceil([...o.summary].length / (CPL / n - 6))));
    blocks.push({ weight: 7.5 + sumLines * 1.2, html: `<div class="blk"><div class="opt-cards n${n}">${cards}</div></div>` });

    // comparison table: every "includes" line across the options, then the price rows
    const feats = [];
    for (const o of M.options) for (const f of o.includes) if (!feats.includes(f)) feats.push(f);
    const th = M.options.map((o) => `<th class="c${o.recommended ? ' is-rec' : ''}" scope="col" dir="auto">${esc(o.name)}</th>`).join('');
    const frows = feats.map((f) => `<tr><th class="l" scope="row" dir="auto">${esc(f)}</th>${M.options.map((o) => (o.includes.includes(f)
      ? `<td class="c${o.recommended ? ' is-rec' : ''}"><span class="yes" aria-hidden="true">✓</span><span class="sr">${esc(L.yes)}</span></td>`
      : `<td class="c${o.recommended ? ' is-rec' : ''}"><span class="no" aria-hidden="true">–</span><span class="sr">${esc(L.no)}</span></td>`)).join('')}</tr>`).join('');
    const cell = (o, v, cls = '') => `<td class="c n${o.recommended ? ' is-rec' : ''}${cls}">${esc(v)}</td>`;
    const prow = (cls, label, f) => `<tr class="${cls}"><th class="l" scope="row" dir="auto">${esc(label)}</th>${M.options.map((o) => cell(o, f(o))).join('')}</tr>`;
    const price = [];
    if (M.discount || M.taxes.length) price.push(prow('t-sub', L.subtotal, (o) => M.money(o.totals.subtotal)));
    if (M.discount) price.push(prow('t-disc', M.discount.label || L.discount, (o) => `-${M.money(o.totals.discount)}`));
    M.taxes.forEach((tx, i) => price.push(prow('t-tax', `${tx.label} (${formatPercent(tx.rate, M.locale)})`, (o) => M.money(o.totals.taxes[i]))));
    price.push(prow('t-total', L.total, (o) => M.money(o.totals.total)));
    blocks.push({
      weight: 5 + feats.length * 1.9 + price.length * 1.8,
      html: `<div class="blk"><h3 class="sub-h">${esc(L.compare)}</h3><table class="tbl compare"><thead><tr><th class="l" scope="col"><span class="sr">${esc(L.included)}</span></th>${th}</tr></thead><tbody>${frows}</tbody><tfoot>${price.join('')}</tfoot></table></div>`,
    });
    for (const o of M.options) blocks.push(itemsTable(o, M, L, o.name));
  } else {
    blocks.push(itemsTable(M.options[0], M, L, ''));
  }

  if (M.extras.length) {
    const rows = M.extras.map((e) => `<tr><td class="l" dir="auto"><strong>${esc(e.name)}</strong>${e.description ? `<span class="muted"> ${esc(e.description)}</span>` : ''}</td><td class="n">+${esc(M.money(e.price))}</td></tr>`).join('');
    blocks.push({
      weight: 3 + M.extras.reduce((n, e) => n + 1.7 + (e.description.length > 50 ? 0.9 : 0), 0),
      html: `<div class="blk"><h3 class="sub-h">${esc(L.extras)}</h3><table class="tbl extras"><tbody>${rows}</tbody></table></div>`,
    });
  }

  if (M.schedule.length) {
    const cols = multi ? M.options : [M.options[0]];
    const head = `<tr><th class="l" scope="col">${esc(L.item)}</th><th class="l" scope="col">${esc(L.due)}</th><th class="n" scope="col">${esc(L.share)}</th>${cols.map((o) => `<th class="n" scope="col" dir="auto">${multi ? esc(o.name) : esc(L.amount)}</th>`).join('')}</tr>`;
    const rows = M.schedule.map((s, i) => `<tr><td class="l" dir="auto">${esc(s.label)}</td><td class="l" dir="auto">${esc(s.due)}</td><td class="n">${esc(formatPercent(s.percent, M.locale))}</td>${cols.map((o) => `<td class="n">${esc(M.money(o.totals.schedule[i]))}</td>`).join('')}</tr>`).join('');
    blocks.push({
      weight: 4 + M.schedule.length * 1.8,
      html: `<div class="blk"><h3 class="sub-h">${esc(L.payment)}</h3><table class="tbl sched"><thead>${head}</thead><tbody>${rows}</tbody></table></div>`,
    });
  }
  if (M.note) blocks.push({ weight: wrapLines(M.note) + 1, html: `<div class="blk note">${paragraphs(M.note)}</div>` });
  return blocks;
}

function acceptanceBlock(doc, M, L) {
  const signers = signersOf(doc);
  const text = doc.acceptance?.text;
  const pick = M.mode === 'options'
    ? `<div class="pick"><h3 class="sub-h">${esc(L.selectedOption)}</h3><ul>${M.options.map((o) => `<li dir="auto"><span class="box" aria-hidden="true"></span><span>${esc(o.name)}</span><span class="pick-total">${esc(M.money(o.totals.total))}</span></li>`).join('')}</ul></div>`
    : '';
  const sign = signers.map((s) => `<div class="signer"><p class="signer-party" dir="auto">${esc(s.party)}</p><div class="sig-line"><span>${esc(L.signature)}</span></div><div class="sig-row"><div class="sig-line"><span>${esc(L.name)}${s.name ? ': ' : ''}${s.name ? `<b dir="auto">${esc(s.name)}</b>` : ''}${s.role ? ` · ${esc(s.role)}` : ''}</span></div><div class="sig-line"><span>${esc(L.date)}</span></div></div></div>`).join('');
  const valid = doc.validUntil ? `<p class="valid">${esc(L.validUntil)}: <strong>${esc(formatDate(doc.validUntil, M.locale))}</strong></p>` : '';
  return {
    weight: 5 + (text ? wrapLines(text) + 1 : 0) + (M.mode === 'options' ? 3.5 + M.options.length * 1.7 : 0) + (signers.length > 2 ? Math.ceil(signers.length / 2) : 1) * 13 + (doc.validUntil ? 2 : 0),
    html: `<div class="blk accept">${text ? paragraphs(text) : `<p class="muted">${esc(L.acceptTo)}</p>`}${pick}<div class="signers n${signers.length}">${sign}</div>${valid}</div>`,
  };
}

/** The sections in reading order. Empty sections are left out. */
export function buildSections(doc, M, L) {
  const S = [];
  const add = (id, title, blocks, extra = {}) => {
    if (blocks.length) S.push({ id, title, blocks, ...extra });
  };

  const summary = [{ weight: wrapLines(doc.summary) + 0.8, html: `<div class="blk prose lead">${paragraphs(doc.summary)}</div>` }];
  if (doc.goals?.length) {
    summary.push({ weight: 2.6 + listLines(doc.goals), html: `<div class="blk"><h3 class="sub-h">${esc(L.goals)}</h3><ol class="goals">${doc.goals.map((g) => `<li dir="auto">${esc(g)}</li>`).join('')}</ol></div>` });
  }
  add('summary', L.summary, summary);

  const out = doc.scope.out || [];
  add('scope', L.scope, [{
    weight: 3 + Math.max(listLines(doc.scope.in, out.length ? 40 : CPL - 6), listLines(out, 40)),
    html: `<div class="blk"><div class="cols${out.length ? ' two' : ''}"><div class="col in"><h3 class="sub-h">${esc(L.inScope)}</h3>${ul(doc.scope.in, 'ticks')}</div>${out.length ? `<div class="col out"><h3 class="sub-h">${esc(L.outScope)}</h3>${ul(out, 'crosses')}</div>` : ''}</div></div>`,
  }]);

  add('deliverables', L.deliverables, (doc.deliverables || []).map((d, i) => ({
    weight: 2.6 + (d.description ? wrapLines(d.description, CPL - 10) : 0),
    html: `<article class="blk deliv"><span class="deliv-n">${String(i + 1).padStart(2, '0')}</span><div><h3 class="deliv-t" dir="auto">${esc(d.name)}</h3>${d.description ? `<p class="deliv-d" dir="auto">${esc(d.description)}</p>` : ''}</div></article>`,
  })));

  add('timeline', L.timeline, (doc.timeline || []).map((p, i) => ({
    weight: 3 + (p.description ? wrapLines(p.description, CPL - 24) : 0) + (p.milestone ? 1.3 : 0),
    html: `<article class="blk phase"><div class="phase-when"><span class="phase-n">${i + 1}</span><span class="phase-dur" dir="auto">${esc(p.duration)}</span></div><div class="phase-what"><h3 class="phase-t" dir="auto">${esc(p.phase)}</h3>${p.description ? `<p dir="auto">${esc(p.description)}</p>` : ''}${p.milestone ? `<p class="phase-ms"><span>${esc(L.milestone)}</span> ${esc(p.milestone)}</p>` : ''}</div></article>`,
  })));

  add('investment', L.investment, investmentBlocks(doc, M, L), { breakBefore: true });

  add('assumptions', L.assumptions, (doc.assumptions || []).map((a) => ({
    weight: wrapLines(a, CPL - 6) + 0.5,
    html: `<div class="blk tight">${ul([a], 'bul')}</div>`,
  })));

  add('terms', L.terms, (doc.terms || []).map((t) => ({
    weight: 2.2 + wrapLines(t.text),
    html: `<article class="blk term"><h3 class="term-t" dir="auto">${esc(t.title)}</h3>${paragraphs(t.text)}</article>`,
  })));

  add('acceptance', L.acceptance, [acceptanceBlock(doc, M, L)]);
  return S;
}

/** Pack sections into pages. capacity is in body lines. Returns { pages, starts }. */
export function paginate(sections, capacity, firstPage = 3) {
  const pages = [];
  let cur = null;
  const open = () => {
    cur = { items: [], used: 0 };
    pages.push(cur);
  };
  const starts = {};
  sections.forEach((s, si) => {
    s.blocks.forEach((b, bi) => {
      const w = (b.weight + (bi === 0 ? HEAD_WEIGHT : 0) + 0.9) * FLOW;
      if (!cur || (bi === 0 && s.breakBefore && cur.used > 0) || (cur.used + w > capacity && cur.used > 0)) open();
      if (bi === 0) {
        starts[s.id] = firstPage + pages.length - 1;
        cur.items.push({ head: { id: s.id, title: s.title, n: si + 1 } });
      }
      cur.items.push({ block: b });
      cur.used += w;
    });
  });
  return { pages, starts };
}

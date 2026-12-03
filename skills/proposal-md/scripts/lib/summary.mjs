// The one-page summary: the whole proposal on a single sheet, for a client who
// wants the short version first. Same content as the long one, set densely.

import { esc, paragraphs } from './text.mjs';
import { formatDate, formatPercent } from './model.mjs';
import { contactLines } from './parts.mjs';

export const SUMMARY_CSS = `
.doc .sum .page-body{padding:calc(var(--k)*14mm) calc(var(--k)*16mm) calc(var(--k)*12mm);display:flex;flex-direction:column;gap:calc(var(--k)*5mm);font-size:.98em}
.doc .sum-head{display:grid;gap:.25em;padding-bottom:calc(var(--k)*4mm);border-bottom:2px solid var(--ink)}
.doc .sum-top{display:flex;justify-content:space-between;gap:1em;align-items:baseline}
.doc .sum-biz{font-family:var(--f-head);font-weight:700;font-size:1.05em}
.doc .sum-kicker{font-family:var(--f-mono);font-size:.74em;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.doc .sum-title{font-family:var(--f-head);font-size:2.1em;line-height:1.05;font-weight:700;margin-top:.15em}
.doc .sum-for{color:var(--muted);margin-top:.2em}
.doc .sum-for strong{color:var(--ink)}
.doc .sum-grid{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:1.18fr 1fr;gap:calc(var(--k)*8mm)}
.doc .sum-main>*+*,.doc .sum-side>*+*{margin-top:calc(var(--k)*4mm)}
.doc .sum .sub-h{margin-bottom:.45em;font-size:.72em}
.doc .sum .prose p{margin-bottom:.5em;line-height:1.42}
.doc .sum .goals li,.doc .sum ul li{margin-bottom:.25em;line-height:1.35}
.doc .sum-cols{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--k)*4mm)}
.doc .sum-tl{list-style:none;counter-reset:p}
.doc .sum-tl li{display:grid;grid-template-columns:1fr auto;gap:.8em;padding:.32em 0;border-bottom:1px solid var(--line);counter-increment:p}
.doc .sum-tl li span:last-child{font-family:var(--f-mono);font-size:.8em;color:var(--muted);white-space:nowrap}
.doc .sum-price{background:var(--tint);padding:1em 1.1em;border-top:calc(var(--k)*1.2mm) solid var(--accent)}
.doc .sum-price .row{display:flex;justify-content:space-between;gap:1em;padding:.28em 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.doc .sum-price .row:last-child{border-bottom:0}
.doc .sum-price .row b{font-family:var(--f-head);font-size:1.05em}
.doc .sum-price .row.big{font-size:1.15em;font-weight:700;border-top:2px solid var(--ink);margin-top:.2em;padding-top:.45em}
.doc .sum-price .rec{font-family:var(--f-mono);font-size:.66em;letter-spacing:.1em;text-transform:uppercase;background:var(--accent);color:var(--accent-ink);padding:.15em .5em;margin-inline-start:.5em;vertical-align:.1em}
.doc .sum-price .sub{margin-top:.8em}
.doc .sum-foot{display:flex;justify-content:space-between;gap:calc(var(--k)*8mm);align-items:flex-end;padding-top:calc(var(--k)*4mm);border-top:1px solid var(--line);font-size:.92em;color:var(--muted)}
.doc .sum-foot strong{color:var(--ink)}
`;

export function summaryPage(doc, M, L) {
  const b = doc.business;
  const multi = M.mode === 'options';
  const out = doc.scope.out || [];
  const list = (items, cls) => `<ul class="${cls}">${items.map((s) => `<li dir="auto">${esc(s)}</li>`).join('')}</ul>`;

  const main = [
    `<section><h3 class="sub-h">${esc(L.summary)}</h3><div class="prose">${paragraphs(doc.summary)}</div></section>`,
    doc.goals?.length ? `<section><h3 class="sub-h">${esc(L.goals)}</h3><ol class="goals">${doc.goals.map((g) => `<li dir="auto">${esc(g)}</li>`).join('')}</ol></section>` : '',
    `<section class="sum-cols"><div><h3 class="sub-h">${esc(L.inScope)}</h3>${list(doc.scope.in, 'ticks')}</div>${out.length ? `<div><h3 class="sub-h">${esc(L.outScope)}</h3>${list(out, 'crosses')}</div>` : ''}</section>`,
    doc.deliverables?.length ? `<section><h3 class="sub-h">${esc(L.deliverables)}</h3>${list(doc.deliverables.map((d) => d.name), 'bul')}</section>` : '',
  ].join('');

  const rows = [];
  const row = (cls, a, c) => rows.push(`<div class="row ${cls}"><span dir="auto">${a}</span><span>${c}</span></div>`);
  if (multi) {
    for (const o of M.options) row('', `${esc(o.name)}${o.recommended ? `<span class="rec">${esc(L.recommended)}</span>` : ''}`, `<b>${esc(M.money(o.totals.total))}</b>`);
  } else {
    const t = M.options[0].totals;
    if (t.discount > 0 || M.taxes.length) row('', esc(L.subtotal), esc(M.money(t.subtotal)));
    if (M.discount && t.discount > 0) row('', esc(M.discount.label || L.discount), `-${esc(M.money(t.discount))}`);
    M.taxes.forEach((tx, i) => row('', `${esc(tx.label)} (${esc(formatPercent(tx.rate, M.locale))})`, esc(M.money(t.taxes[i]))));
    row('big', esc(L.total), esc(M.money(t.total)));
  }
  const taxNote = multi && (M.taxes.length || M.discount)
    ? `<p class="muted" style="font-size:.85em;margin-top:.5em">${[M.discount ? esc(M.discount.label || L.discount) : '', ...M.taxes.map((t) => `${esc(t.label)} ${esc(formatPercent(t.rate, M.locale))}`)].filter(Boolean).join(' · ')}</p>`
    : '';
  const extras = M.extras.length
    ? `<h3 class="sub-h sub">${esc(L.extras)}</h3>${M.extras.map((e) => `<div class="row"><span dir="auto">${esc(e.name)}</span><span>+${esc(M.money(e.price))}</span></div>`).join('')}`
    : '';
  const sched = M.schedule.length
    ? `<h3 class="sub-h sub">${esc(L.payment)}</h3>${M.schedule.map((s, i) => `<div class="row"><span dir="auto">${esc(s.label)}${s.due ? ` · ${esc(s.due)}` : ''}</span><span>${esc(formatPercent(s.percent, M.locale))}${multi ? '' : ` · ${esc(M.money(M.options[0].totals.schedule[i]))}`}</span></div>`).join('')}`
    : '';

  const side = [
    doc.timeline?.length ? `<section><h3 class="sub-h">${esc(L.timeline)}</h3><ol class="sum-tl">${doc.timeline.map((p) => `<li><span dir="auto">${esc(p.phase)}</span><span dir="auto">${esc(p.duration)}</span></li>`).join('')}</ol></section>` : '',
    `<section class="sum-price"><h3 class="sub-h">${esc(L.investment)}</h3>${rows.join('')}${taxNote}${extras}${sched}</section>`,
  ].join('');

  const foot = [
    doc.validUntil ? `<span>${esc(L.validUntil)}<br><strong>${esc(formatDate(doc.validUntil, M.locale))}</strong></span>` : '',
    `<span dir="auto">${contactLines(b).map(esc).join('<br>')}</span>`,
  ].join('');

  return `<section class="page sum" id="summary-page"><div class="page-body">
<header class="sum-head"><div class="sum-top"><span class="sum-biz" dir="auto">${esc(b.name)}</span><span class="sum-kicker">${esc(L.proposal)}${doc.reference ? ` · ${esc(doc.reference)}` : ''}</span></div>
<h1 class="sum-title" dir="auto">${esc(doc.title)}</h1>
<p class="sum-for">${esc(L.preparedFor)} <strong dir="auto">${esc(doc.client.name)}</strong> · ${esc(formatDate(doc.date, M.locale))}</p></header>
<div class="sum-grid"><div class="sum-main">${main}</div><aside class="sum-side">${side}</aside></div>
<footer class="sum-foot">${foot}</footer>
</div></section>`;
}

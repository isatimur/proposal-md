// The web version: one self-contained page where the client picks an option,
// ticks extras and watches the totals change. The page runs the same
// computeTotals() and formatMoney() as the printed proposal: their source is
// copied into the page, so the two can never disagree.

import { esc } from './text.mjs';
import { computeTotals, formatMoney } from './money.mjs';
import { totalsFor, formatPercent, formatQty, formatDate } from './model.mjs';
import { buildSections } from './sections.mjs';
import { contactLines } from './parts.mjs';

export const WEB_CSS = `
html{scroll-behavior:smooth}
body.web-body{padding:0;background:var(--paper);min-height:0}
.web{--k:1;display:block;font-family:var(--f-body);font-size:16.5px;line-height:1.6;color:var(--ink);background:var(--paper)}
.web a{color:inherit}
.web .skip{position:absolute;left:12px;top:-60px;background:var(--ink);color:var(--paper);padding:.6em 1em;z-index:10}
.web .skip:focus{top:12px}
.web :focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.web .w-wrap{max-width:1060px;margin:0 auto;padding:0 28px}
.web .w-hero{background:var(--dark);color:var(--dark-ink,#fff);padding:64px 0 52px}
.web .w-top{display:flex;justify-content:space-between;gap:1em;align-items:baseline;flex-wrap:wrap;margin-bottom:56px}
.web .w-biz{font-family:var(--f-head);font-weight:700;font-size:1.15em}
.web .w-kicker{font-family:var(--f-mono);font-size:.78em;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-on-dark,var(--accent))}
.web .w-title{font-family:var(--f-head);font-size:clamp(2.1rem,5.4vw,3.8rem);line-height:1.04;font-weight:700;max-width:18em;letter-spacing:-.01em}
.web .w-for{margin-top:1.1em;opacity:.85;font-size:1.05em}
.web .w-meta{display:flex;flex-wrap:wrap;gap:.4em 2em;margin-top:1.6em;font-size:.9em;opacity:.8}
.web .w-meta b{font-weight:600}
.web .w-btn{margin-top:1.8em;display:inline-flex;font:inherit;font-weight:600;background:var(--accent);color:var(--accent-ink);border:0;padding:.7em 1.2em;cursor:pointer;border-radius:var(--radius,2px)}
.web .w-nav{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--line)}
.web .w-nav ul{list-style:none;display:flex;gap:1.4em;overflow-x:auto;padding:.85em 0;white-space:nowrap}
.web .w-nav a{text-decoration:none;font-size:.88em;color:var(--muted);font-weight:500}
.web .w-nav a:hover{color:var(--ink)}
.web .w-sec{padding:56px 0 8px}
.web .w-sec+.w-sec{border-top:1px solid var(--line)}
.web .sec-h{font-size:clamp(1.6rem,3.4vw,2.3rem)}
.web .deliv,.web .phase{break-inside:auto}
.web .w-invest{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;align-items:start}
.web .w-pick{border:0;margin:0 0 1.6em;min-width:0}
.web .w-pick legend{padding:0}
.web .w-opts{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.web .w-opt{display:block;cursor:pointer;position:relative}
.web .w-opt input,.web .w-x input{position:absolute;opacity:0;pointer-events:none}
.web .w-opt .opt-card{height:100%;transition:box-shadow .15s,border-color .15s}
.web .w-opt:hover .opt-card{border-color:var(--ink)}
.web .w-opt .opt-card.is-rec{background:var(--paper);color:var(--ink);border-color:var(--line);box-shadow:none}
.web .w-opt .opt-card.is-rec .opt-sum,.web .w-opt .opt-card.is-rec .opt-from{color:var(--muted)}
.web .w-opt.is-selected .opt-card,.web .w-opt.is-selected .opt-card.is-rec{border-color:var(--accent);box-shadow:inset 0 0 0 2px var(--accent);background:var(--tint)}
.web .w-opt input:focus-visible+.opt-card,.web .w-x input:focus-visible+.w-xbox{outline:3px solid var(--accent);outline-offset:3px}
.web .w-incl{list-style:none;font-size:.88em;margin-top:.3em}
.web .w-incl li{position:relative;padding-inline-start:1.4em;margin-bottom:.25em}
.web .w-incl li::before{content:"✓";position:absolute;inset-inline-start:0;color:var(--accent);font-weight:700}
.web .w-xs{display:grid;gap:10px}
.web .w-x{display:block;cursor:pointer;position:relative}
.web .w-xbox{display:flex;gap:.8em;align-items:flex-start;border:1px solid var(--line);padding:.8em 1em}
.web .w-xbox::before{content:"";flex:none;width:1.15em;height:1.15em;margin-top:.2em;border:2px solid var(--ink)}
.web .w-x.is-selected .w-xbox{border-color:var(--accent);background:var(--tint)}
.web .w-x.is-selected .w-xbox::before{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--tint)}
.web .w-xname{font-weight:600}
.web .w-xprice{margin-inline-start:auto;font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}
.web .w-total{position:sticky;top:64px;background:var(--tint);border-top:4px solid var(--accent);padding:1.4em 1.4em 1.2em}
.web .w-total h3{font-family:var(--f-mono);font-size:.74em;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:600}
.web .w-bigtotal{font-family:var(--f-head);font-size:2.5rem;line-height:1.1;font-weight:700;margin:.15em 0 .6em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.web .w-opt-name{font-weight:600;margin-bottom:.6em}
.web .w-rows{margin:0}
.web .w-rows>div{display:flex;justify-content:space-between;gap:1em;padding:.4em 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.web .w-rows dt{color:var(--muted)}
.web .w-rows dd{text-align:end;white-space:nowrap}
.web .w-sched{list-style:none;margin-top:.4em}
.web .w-sched li{display:flex;justify-content:space-between;gap:1em;padding:.4em 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums;font-size:.94em}
.web .w-sched small{display:block;color:var(--muted)}
.web .w-total h4{margin:1.3em 0 .3em;font-family:var(--f-mono);font-size:.72em;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600}
.web .w-panel .tbl{margin-top:.2em}
.web .w-foot{margin-top:72px;padding:36px 0 56px;background:var(--dark);color:var(--dark-ink,#fff);font-size:.9em}
.web .w-foot .w-wrap{display:flex;justify-content:space-between;gap:2em;flex-wrap:wrap}
.web .tbl{font-size:.95em}
.web .sig-line{margin-top:48px}
.web .sig-row .sig-line{margin-top:34px}
.web .opt-cards{display:none}
@media (max-width:900px){.web .w-invest{grid-template-columns:1fr}.web .w-total{position:static}}
@media (max-width:640px){
  .web{font-size:16px}.web .w-wrap{padding:0 20px}.web .w-hero{padding:40px 0 36px}.web .w-top{margin-bottom:36px}
  .web .cols.two,.web .signers.n2,.web .signers.n3,.web .signers.n4,.web .sig-row{grid-template-columns:1fr}
  .web .phase{grid-template-columns:1fr;gap:.4em}.web .deliv{grid-template-columns:2.4em 1fr}
  .web .tbl{display:block;overflow-x:auto}.web .glance dl{grid-template-columns:1fr}
}
@media print{.web .w-nav,.web .w-btn,.web .skip{display:none}.web .w-total{position:static}.web .w-invest{grid-template-columns:1fr}.web .w-panel[hidden]{display:none}}
`;

/** JSON that is safe inside a <script type="application/json"> element. */
export function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

const CLIENT_SCRIPT = `(function(){
var D=JSON.parse(document.getElementById('pm-data').textContent);
function q(s){return document.querySelector(s);}
function all(s){return [].slice.call(document.querySelectorAll(s));}
function fmt(n){return formatMoney(n,D.cfg);}
function chosen(){var r=q('input[name=option]:checked');return r?r.value:D.def;}
function extras(){return all('input[name=extra]:checked').map(function(i){return i.value;});}
function calc(id,ex){var lines=D.options[id].lines.slice();ex.forEach(function(x){lines.push(D.extras[x]);});
return computeTotals({lines:lines,discount:D.rules.discount,taxes:D.rules.taxes,schedule:D.rules.schedule});}
function put(sel,v){var e=q(sel);if(e)e.textContent=v;}
function update(){
var id=chosen(),ex=extras(),t=calc(id,ex);
all('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==id;});
all('.w-opt').forEach(function(l){var on=l.getAttribute('data-opt')===id;l.classList.toggle('is-selected',on);});
all('.w-x').forEach(function(l){l.classList.toggle('is-selected',l.querySelector('input').checked);});
all('[data-xline]').forEach(function(l){l.hidden=ex.indexOf(l.getAttribute('data-xline'))<0;});
Object.keys(D.options).forEach(function(o){put('[data-optprice="'+o+'"]',fmt(calc(o,ex).total));});
put('[data-optname]',D.names[id]||'');
put('[data-total]',fmt(t.total));put('[data-sub]',fmt(t.subtotal));
if(q('[data-disc]'))put('[data-disc]','-'+fmt(t.discount));
t.taxes.forEach(function(v,i){put('[data-tax="'+i+'"]',fmt(v));});
t.schedule.forEach(function(v,i){put('[data-pay="'+i+'"]',fmt(v));});
var h=q('[data-live]');if(h)h.setAttribute('data-state',id+'|'+ex.join(','));
}
all('input[name=option],input[name=extra]').forEach(function(i){i.addEventListener('change',update);});
var pb=q('[data-print]');if(pb)pb.addEventListener('click',function(){window.print();});
update();
})();`;

/** The data the page script needs. Exported so tests can run the same maths. */
export function webData(M) {
  return {
    cfg: { currency: M.currency, locale: M.locale, digits: M.digits },
    def: M.defaultOption.id,
    names: Object.fromEntries(M.options.map((o) => [o.id, o.name])),
    options: Object.fromEntries(M.options.map((o) => [o.id, { lines: o.lines }])),
    extras: Object.fromEntries(M.extras.map((e) => [e.id, e.price])),
    rules: M.rules,
  };
}

export function webBody(doc, M, L) {
  const b = doc.business;
  const multi = M.mode === 'options';
  const def = M.defaultOption;
  const t0 = totalsFor(M, def, []);
  const sections = buildSections(doc, M, L);
  const nav = sections.map((s) => `<li><a href="#sec-${s.id}">${esc(s.title)}</a></li>`).join('');

  const plainSection = (s, i) => `<section class="w-sec" aria-labelledby="sec-${s.id}"><div class="w-wrap"><h2 class="sec-h" id="sec-${s.id}"><span class="sec-n">${String(i + 1).padStart(2, '0')}</span><span class="sec-t">${esc(s.title)}</span></h2>${s.blocks.map((x) => x.html).join('')}</div></section>`;

  const optionCards = multi ? `<fieldset class="w-pick"><legend class="sub-h">${esc(L.choose)}</legend><div class="w-opts">${M.options.map((o) => `<label class="w-opt${o.id === def.id ? ' is-selected' : ''}" data-opt="${esc(o.id)}"><input type="radio" name="option" value="${esc(o.id)}"${o.id === def.id ? ' checked' : ''}><span class="opt-card${o.recommended ? ' is-rec' : ''}">${o.recommended ? `<span class="opt-flag">${esc(L.recommended)}</span>` : ''}<span class="opt-name" dir="auto">${esc(o.name)}</span>${o.summary ? `<span class="opt-sum" dir="auto">${esc(o.summary)}</span>` : ''}${o.includes.length ? `<ul class="w-incl">${o.includes.map((f) => `<li dir="auto">${esc(f)}</li>`).join('')}</ul>` : ''}<span class="opt-price"><span class="opt-from">${esc(L.total)}</span><strong data-optprice="${esc(o.id)}">${esc(M.money(o.totals.total))}</strong></span></span></label>`).join('')}</div></fieldset>` : '';

  const extrasBox = M.extras.length ? `<fieldset class="w-pick"><legend class="sub-h">${esc(L.addExtras)}</legend><div class="w-xs">${M.extras.map((e) => `<label class="w-x"><input type="checkbox" name="extra" value="${esc(e.id)}"><span class="w-xbox"><span><span class="w-xname" dir="auto">${esc(e.name)}</span>${e.description ? `<span class="muted" dir="auto"> ${esc(e.description)}</span>` : ''}</span><span class="w-xprice">+${esc(M.money(e.price))}</span></span></label>`).join('')}</div></fieldset>` : '';

  const panels = M.options.map((o) => {
    const showQty = o.items.some((i) => i.quantity !== 1 || i.unit);
    const head = `<tr><th class="l" scope="col">${esc(L.item)}</th>${showQty ? `<th class="n" scope="col">${esc(L.qty)}</th><th class="n" scope="col">${esc(L.unitPrice)}</th>` : ''}<th class="n" scope="col">${esc(L.amount)}</th></tr>`;
    const rows = o.items.map((it) => `<tr><td class="l" dir="auto">${esc(it.description)}</td>${showQty ? `<td class="n">${esc(formatQty(it.quantity, M.locale))}${it.unit ? ` <span class="unit">${esc(it.unit)}</span>` : ''}</td><td class="n">${esc(M.money(it.unitPrice))}</td>` : ''}<td class="n">${esc(M.money(it.amount))}</td></tr>`).join('');
    return `<div class="w-panel" data-panel="${esc(o.id)}"${o.id === def.id ? '' : ' hidden'}>${multi ? `<h3 class="sub-h" dir="auto">${esc(o.name)}</h3>` : ''}<table class="tbl price"><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
  }).join('');

  const pct = (v) => esc(formatPercent(v, M.locale));
  const rowsLive = [
    `<div><dt>${esc(L.subtotal)}</dt><dd data-sub>${esc(M.money(t0.subtotal))}</dd></div>`,
    M.discount ? `<div><dt dir="auto">${esc(M.discount.label || L.discount)}${M.discount.percent != null ? ` (${pct(M.discount.percent)})` : ''}</dt><dd data-disc>-${esc(M.money(t0.discount))}</dd></div>` : '',
    ...M.taxes.map((tx, i) => `<div><dt dir="auto">${esc(tx.label)} (${pct(tx.rate)})</dt><dd data-tax="${i}">${esc(M.money(t0.taxes[i]))}</dd></div>`),
  ].join('');
  const xlines = M.extras.map((e) => `<div data-xline="${esc(e.id)}" hidden><dt dir="auto">${esc(e.name)}</dt><dd>+${esc(M.money(e.price))}</dd></div>`).join('');
  const sched = M.schedule.length ? `<h4>${esc(L.payment)}</h4><ol class="w-sched">${M.schedule.map((s, i) => `<li><span dir="auto">${esc(s.label)} · ${pct(s.percent)}${s.due ? `<small dir="auto">${esc(s.due)}</small>` : ''}</span><span data-pay="${i}">${esc(M.money(t0.schedule[i]))}</span></li>`).join('')}</ol>` : '';

  const invest = `<section class="w-sec" aria-labelledby="sec-investment"><div class="w-wrap"><h2 class="sec-h" id="sec-investment"><span class="sec-n">${String(sections.findIndex((s) => s.id === 'investment') + 1).padStart(2, '0')}</span><span class="sec-t">${esc(L.investment)}</span></h2>
<div class="w-invest" data-live><div class="w-left">${optionCards}${extrasBox}${panels}${M.note ? `<p class="note" dir="auto" style="margin-top:1em">${esc(M.note)}</p>` : ''}</div>
<aside class="w-total" aria-live="polite"><h3>${esc(L.yourTotal)}</h3><p class="w-bigtotal" data-total>${esc(M.money(t0.total))}</p>${multi ? `<p class="w-opt-name" dir="auto" data-optname>${esc(def.name)}</p>` : ''}<dl class="w-rows">${rowsLive}${xlines}</dl>${sched}</aside></div></div></section>`;

  const content = sections.map((s, i) => (s.id === 'investment' ? invest : plainSection(s, i))).join('\n');
  const meta = [
    [L.date, formatDate(doc.date, M.locale)],
    doc.validUntil ? [L.validUntil, formatDate(doc.validUntil, M.locale)] : null,
    doc.reference ? [L.reference, doc.reference] : null,
  ].filter(Boolean).map(([k, v]) => `<span>${esc(k)}: <b>${esc(v)}</b></span>`).join('');

  const html = `<a class="skip" href="#main">${esc(L.skip)}</a>
<header class="w-hero"><div class="w-wrap"><div class="w-top"><span class="w-biz" dir="auto">${esc(b.name)}${b.tagline ? ` <span style="opacity:.6;font-weight:400">· ${esc(b.tagline)}</span>` : ''}</span><span class="w-kicker">${esc(L.web)}</span></div>
<h1 class="w-title" dir="auto">${esc(doc.title)}</h1>
<p class="w-for">${esc(L.preparedFor)} <strong dir="auto">${esc(doc.client.name)}</strong></p>
<p class="w-meta">${meta}</p><button class="w-btn" type="button" data-print>${esc(L.print)}</button></div></header>
<nav class="w-nav" aria-label="${esc(L.contents)}"><div class="w-wrap"><ul>${nav}</ul></div></nav>
<main id="main">${content}</main>
<footer class="w-foot"><div class="w-wrap"><span dir="auto"><strong>${esc(b.name)}</strong></span><span dir="auto">${contactLines(b).map(esc).join('<br>')}</span></div></footer>`;

  const script = `<script type="application/json" id="pm-data">${safeJson(webData(M))}</script>\n<script>${computeTotals.toString()}\n${formatMoney.toString()}\n${CLIENT_SCRIPT}</script>`;
  return { html, script };
}

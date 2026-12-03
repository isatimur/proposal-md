// Structure and component CSS shared by every theme. Themes set variables on
// .theme-<id> and add rules on top. All sizes scale with --k (paper width / 210 mm).
//
// Theme variables: --ink --muted --paper --accent --accent-ink --line --tint
// --dark --f-head --f-body --f-mono --fs (body size) --lh (line height)

export const PAGE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#cfd2d8;min-height:100vh;padding:32px 12px 48px;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.doc{display:flex;flex-direction:column;align-items:center;gap:28px}
.page{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;background:var(--paper);color:var(--ink);display:flex;flex-direction:column;
  font-family:var(--f-body);font-size:calc(var(--k) * var(--scale,1) * var(--fs));line-height:var(--lh);overflow-wrap:anywhere;
  box-shadow:0 1px 2px rgba(0,0,0,.1),0 18px 44px rgba(0,0,0,.18)}
.page-body{flex:1 1 auto;min-height:0;overflow:hidden;padding:calc(var(--k)*4mm) calc(var(--k)*20mm) calc(var(--k)*4mm)}
.run-head,.run-foot{flex:none;display:flex;justify-content:space-between;align-items:center;gap:8mm;padding:0 calc(var(--k)*20mm);font-size:.8em;color:var(--muted);letter-spacing:.02em}
.run-head{height:calc(var(--k)*18mm);padding-top:calc(var(--k)*3mm)}
.run-foot{height:calc(var(--k)*16mm);padding-bottom:calc(var(--k)*3mm)}
.run-head span,.run-foot span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.preview-grid{display:flex;flex-wrap:wrap;gap:36px;justify-content:center;align-items:flex-start}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview-row{display:flex;gap:14px;align-items:flex-start}
.preview figcaption{font:600 15px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#1f2126;text-align:center}
.preview figcaption span{display:block;color:#5b5f68;font-weight:400;font-size:13px;margin-top:2px}
.thumb{position:relative;width:calc(var(--w)*var(--s));height:calc(var(--h)*var(--s));flex:none}
.thumb .page{position:absolute;left:0;top:0;transform:scale(var(--s));transform-origin:0 0}
.preview .doc{display:block}
@media print{
  html,body{width:var(--w);background:none}
  body{padding:0;min-height:0}
  .doc{display:block}
  .page{box-shadow:none;margin:0;break-after:page;page-break-after:always}
  .page:last-of-type{break-after:auto;page-break-after:auto}
}`;

export const COMPONENT_CSS = `
.doc .cv-art{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.doc .cv-art i{display:block}
.doc .cover .page-body{height:100%}
.doc .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.doc .blk{margin-bottom:.9em;break-inside:avoid}
.doc .blk.tight{margin-bottom:.35em}
.doc .sec-h{display:flex;align-items:baseline;gap:.6em;margin:.6em 0 .9em;font-family:var(--f-head);font-weight:700;font-size:1.9em;line-height:1.1;color:var(--ink)}
.doc .sec-n{font-size:.55em;letter-spacing:.08em;color:var(--accent);font-family:var(--f-mono)}
.doc .sub-h{font-family:var(--f-mono);font-size:.78em;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 .7em}
.doc .prose p{margin:0 0 .75em}
.doc .prose.lead p:first-child{font-size:1.14em;line-height:1.5}
.doc .goals{list-style:none;counter-reset:g}
.doc .goals li{counter-increment:g;position:relative;padding-inline-start:2em;margin-bottom:.45em}
.doc .goals li::before{content:counter(g);position:absolute;inset-inline-start:0;top:.05em;width:1.4em;height:1.4em;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-size:.8em;display:grid;place-items:center;font-weight:700}
.doc ul.ticks,.doc ul.crosses,.doc ul.bul{list-style:none}
.doc ul.ticks li,.doc ul.crosses li,.doc ul.bul li{position:relative;padding-inline-start:1.5em;margin-bottom:.45em}
.doc ul.ticks li::before{content:"✓";position:absolute;inset-inline-start:0;color:var(--accent);font-weight:700}
.doc ul.crosses li::before{content:"×";position:absolute;inset-inline-start:.1em;color:var(--muted);font-weight:700}
.doc ul.bul li::before{content:"";position:absolute;inset-inline-start:.25em;top:.6em;width:.38em;height:.38em;background:var(--accent);border-radius:50%}
.doc .cols.two{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--k)*9mm)}
.doc .deliv{display:grid;grid-template-columns:calc(var(--k)*12mm) 1fr;gap:calc(var(--k)*3mm);padding:.7em 0;border-top:1px solid var(--line);margin-bottom:0}
.doc .deliv-n{font-family:var(--f-mono);font-size:.85em;color:var(--accent);font-weight:600;padding-top:.15em}
.doc .deliv-t{font-family:var(--f-head);font-size:1.08em;font-weight:700;margin-bottom:.15em}
.doc .deliv-d{color:var(--muted)}
.doc .phase{display:grid;grid-template-columns:calc(var(--k)*38mm) 1fr;gap:calc(var(--k)*5mm);padding:.8em 0;border-top:1px solid var(--line);margin-bottom:0}
.doc .phase-when{display:flex;align-items:center;gap:.7em;align-self:start}
.doc .phase-n{flex:none;width:1.9em;height:1.9em;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-weight:700;font-size:.9em}
.doc .phase-dur{font-family:var(--f-mono);font-size:.85em;color:var(--muted);line-height:1.3}
.doc .phase-t{font-family:var(--f-head);font-size:1.1em;font-weight:700;margin-bottom:.15em}
.doc .phase-ms{margin-top:.35em;font-size:.92em}
.doc .phase-ms span{font-family:var(--f-mono);font-size:.82em;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin-inline-end:.5em}
.doc .tbl{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.doc .tbl th,.doc .tbl td{padding:.5em .6em;vertical-align:top;text-align:start}
.doc .tbl .n{text-align:end;white-space:nowrap}
.doc .tbl .c{text-align:center}
.doc .tbl thead th{font-family:var(--f-mono);font-size:.74em;letter-spacing:.1em;text-transform:uppercase;font-weight:600;color:var(--muted);border-bottom:2px solid var(--ink)}
.doc .tbl tbody td,.doc .tbl tbody th{border-bottom:1px solid var(--line);font-weight:400}
.doc .tbl tr{break-inside:avoid}
.doc .tbl .unit,.doc .muted{color:var(--muted)}
.doc .tbl tfoot th{text-align:end;font-weight:400;color:var(--muted)}
.doc .tbl tfoot td,.doc .tbl tfoot th{padding-top:.35em;padding-bottom:.35em}
.doc .tbl tfoot .t-total th,.doc .tbl tfoot .t-total td{font-weight:700;color:var(--ink);font-size:1.12em;border-top:2px solid var(--ink);padding-top:.55em}
.doc .tbl.compare tfoot th{text-align:start}
.doc .tbl.compare tfoot td{text-align:center}
.doc .tbl.compare tbody th{font-weight:400}
.doc .tbl.compare .yes{color:var(--accent);font-weight:700}
.doc .tbl.compare .no{color:var(--muted)}
.doc .tbl.compare .is-rec{background:var(--tint)}
.doc .tbl.extras td{border-bottom:1px solid var(--line)}
.doc .opt-cards{display:grid;gap:calc(var(--k)*4mm)}
.doc .opt-cards.n1{grid-template-columns:1fr}.doc .opt-cards.n2{grid-template-columns:repeat(2,1fr)}
.doc .opt-cards.n3{grid-template-columns:repeat(3,1fr)}.doc .opt-cards.n4{grid-template-columns:repeat(4,1fr)}
.doc .opt-card{position:relative;border:1px solid var(--line);padding:1em 1em 1.1em;display:flex;flex-direction:column;gap:.45em;background:var(--paper)}
.doc .opt-card.is-rec{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.doc .opt-flag{font-family:var(--f-mono);font-size:.68em;letter-spacing:.1em;text-transform:uppercase;background:var(--accent);color:var(--accent-ink);padding:.25em .6em;align-self:flex-start}
.doc .opt-name{font-family:var(--f-head);font-size:1.2em;font-weight:700;line-height:1.15}
.doc .opt-sum{color:var(--muted);font-size:.9em;line-height:1.4}
.doc .opt-price{margin-top:auto;padding-top:.5em;display:flex;flex-direction:column}
.doc .opt-from{font-family:var(--f-mono);font-size:.68em;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.doc .opt-price strong{font-family:var(--f-head);font-size:1.45em;line-height:1.1;font-variant-numeric:tabular-nums}
.doc .note{color:var(--muted);font-size:.92em}
.doc .term{margin-bottom:.8em}
.doc .term-t{font-family:var(--f-head);font-size:1em;font-weight:700;margin-bottom:.2em}
.doc .term p{margin-bottom:.4em}
.doc .accept>p{margin-bottom:1em}
.doc .pick ul{list-style:none;margin-bottom:1.1em}
.doc .pick li{display:flex;align-items:center;gap:.7em;padding:.4em 0;border-bottom:1px solid var(--line)}
.doc .pick .box{flex:none;width:1.05em;height:1.05em;border:1.5px solid var(--ink)}
.doc .pick-total{margin-inline-start:auto;font-variant-numeric:tabular-nums;color:var(--muted)}
.doc .signers{display:grid;gap:calc(var(--k)*9mm);margin-top:1.4em}
.doc .signers.n1{grid-template-columns:1fr}.doc .signers.n2,.doc .signers.n4{grid-template-columns:1fr 1fr}.doc .signers.n3{grid-template-columns:1fr 1fr 1fr}
.doc .signer-party{font-family:var(--f-head);font-weight:700;font-size:1.05em}
.doc .sig-line{border-top:1px solid var(--ink);margin-top:calc(var(--k)*13mm);padding-top:.3em;font-size:.78em;color:var(--muted)}
.doc .sig-line b{color:var(--ink);font-weight:600}
.doc .sig-row{display:grid;grid-template-columns:1.6fr 1fr;gap:calc(var(--k)*5mm)}
.doc .sig-row .sig-line{margin-top:calc(var(--k)*8mm)}
.doc .valid{margin-top:1.6em;color:var(--muted)}
.doc .toc{list-style:none;margin:1em 0 0}
.doc .toc li{border-bottom:1px solid var(--line)}
.doc .toc a{display:flex;align-items:baseline;gap:.8em;padding:.75em 0;color:inherit;text-decoration:none}
.doc .toc-n{font-family:var(--f-mono);font-size:.8em;color:var(--accent);width:2em}
.doc .toc-t{font-family:var(--f-head);font-size:1.15em;font-weight:600}
.doc .toc-p{margin-inline-start:auto;font-variant-numeric:tabular-nums;font-family:var(--f-mono)}
.doc .glance{margin-top:calc(var(--k)*12mm);padding:1.2em 1.4em;background:var(--tint);border-inline-start:calc(var(--k)*1.4mm) solid var(--accent)}
.doc .glance dl{display:grid;grid-template-columns:1fr 1fr;gap:.9em 1.4em;margin-top:.4em}
.doc .glance dt{font-family:var(--f-mono);font-size:.7em;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.doc .glance dd{font-family:var(--f-head);font-size:1.12em;font-weight:600}
@media print{.doc .toc a{color:inherit}}
`;

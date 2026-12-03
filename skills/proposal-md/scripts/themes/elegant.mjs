// Elegant: an event planner. A framed, centred cover, italic display type,
// deep emerald and champagne hairlines. Quiet luxury; every line is thin.

const EMERALD = '#17463a';
const GOLD = '#a98a52';

export default {
  id: 'elegant',
  label: 'Event planner elegant',
  mood: 'A framed cover, italic display type, deep emerald and champagne hairlines. Quiet luxury.',
  fonts: ['Cormorant+Garamond:ital,wght@0,400..700;1,400..600', 'Jost:wght@300..500'],
  fs: 9.6,
  lh: 1.6,
  density: 1.06,
  vars: {
    '--ink': '#1d2824', '--muted': '#667069', '--paper': '#fffefb', '--accent': EMERALD, '--accent-ink': '#ffffff',
    '--line': '#e4dccb', '--tint': '#f5f1e7', '--dark': EMERALD, '--dark-ink': '#fffefb', '--accent-on-dark': '#d9c08c',
    '--f-head': '"Cormorant Garamond","Iowan Old Style","Palatino Linotype",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif',
    '--f-body': '"Jost","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-mono': '"Jost","Helvetica Neue",Arial,sans-serif', '--radius': '0px',
  },
  css: `
.theme-elegant .cover{background:#fffefb}
.theme-elegant .cv-art i{position:absolute;display:block}
.theme-elegant .cv-art i:nth-child(1){inset:calc(var(--k)*11mm);border:1px solid ${GOLD}}
.theme-elegant .cv-art i:nth-child(2){inset:calc(var(--k)*13.5mm);border:calc(var(--k)*.4mm) solid ${EMERALD}}
.theme-elegant .cv-art i:nth-child(3){left:50%;top:calc(var(--k)*11mm);width:calc(var(--k)*3mm);height:calc(var(--k)*3mm);background:${GOLD};transform:translate(-50%,-50%) rotate(45deg)}
.theme-elegant .cv-art i:nth-child(4){left:50%;bottom:calc(var(--k)*11mm);width:calc(var(--k)*3mm);height:calc(var(--k)*3mm);background:${GOLD};transform:translate(-50%,50%) rotate(45deg)}
.theme-elegant .cv-art i:nth-child(5){display:none}
.theme-elegant .cover .page-body{padding:calc(var(--k)*30mm) calc(var(--k)*30mm);position:relative;z-index:1;display:flex;flex-direction:column;text-align:center;align-items:center}
.theme-elegant .cv>*{flex:none}
.theme-elegant .cv-top{display:flex;flex-direction:column;gap:.3em;align-items:center;margin-top:calc(var(--k)*8mm)}
.theme-elegant .cv-biz{font-family:var(--f-head);font-size:1.7em;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:${EMERALD}}
.theme-elegant .cv-tag{font-family:var(--f-head);font-style:italic;color:var(--muted);font-size:1.1em}
.theme-elegant .cv-main{margin-block:auto;display:flex;flex-direction:column;align-items:center;padding:calc(var(--k)*8mm) 0}
.theme-elegant .cv-kicker{font-size:.85em;letter-spacing:.42em;text-transform:uppercase;color:${GOLD};font-weight:500;margin-bottom:1.6em}
.theme-elegant .cv-title{font-family:var(--f-head);font-style:italic;font-weight:500;font-size:4.2em;line-height:1.02;letter-spacing:-.01em;color:${EMERALD};max-width:9em}
.theme-elegant .cv-for{margin-top:2.2em;display:flex;flex-direction:column;gap:.3em;align-items:center}
.theme-elegant .cv-for span{font-size:.78em;letter-spacing:.3em;text-transform:uppercase;color:var(--muted)}
.theme-elegant .cv-for strong{font-family:var(--f-head);font-weight:500;font-size:1.9em;letter-spacing:.02em}
.theme-elegant .cv-for em{font-style:italic;font-family:var(--f-head);color:var(--muted);font-size:1.1em}
.theme-elegant .cv-meta{display:flex;gap:calc(var(--k)*9mm);justify-content:center;font-size:.9em}
.theme-elegant .cv-meta dt{font-size:.78em;letter-spacing:.26em;text-transform:uppercase;color:${GOLD};margin-bottom:.2em}
.theme-elegant .cv-meta dd{font-family:var(--f-head);font-size:1.25em}
.theme-elegant .cv-by{margin-top:calc(var(--k)*10mm);margin-bottom:calc(var(--k)*8mm);display:flex;flex-direction:column;gap:.35em;font-size:.85em;color:var(--muted)}
.theme-elegant .cv-by span:first-child{display:none}
.theme-elegant .run-head{justify-content:center;border-bottom:0;padding-top:calc(var(--k)*10mm);font-family:var(--f-head);font-style:italic;font-size:.95em;color:var(--muted)}
.theme-elegant .run-head span:last-child{display:none}
.theme-elegant .run-foot{padding-bottom:calc(var(--k)*9mm);justify-content:center;font-size:.78em;letter-spacing:.25em;text-transform:uppercase}
.theme-elegant .run-foot span:first-child{display:none}
.theme-elegant .page:not(.cover):not(.sum)::after{content:"";position:absolute;inset:calc(var(--k)*6mm);border:1px solid ${GOLD};opacity:.55;pointer-events:none}
.theme-elegant .page-body{padding-inline:calc(var(--k)*22mm)}
.theme-elegant .sec-h{font-weight:500;font-style:italic;font-size:2.5em;color:${EMERALD};flex-direction:column;align-items:center;text-align:center;gap:.1em;margin:.3em 0 1em;padding-bottom:.55em;position:relative}
.theme-elegant .sec-h::after{content:"";position:absolute;left:50%;bottom:0;width:calc(var(--k)*20mm);height:1px;background:${GOLD};transform:translateX(-50%)}
.theme-elegant .sec-n{font-family:var(--f-body);font-style:normal;letter-spacing:.3em;color:${GOLD};font-size:.32em;font-weight:500}
.theme-elegant .sub-h{color:${GOLD};letter-spacing:.3em;font-weight:500;text-align:center}
.theme-elegant .cols .sub-h,.theme-elegant .blk>.sub-h{text-align:start}
.theme-elegant .prose.lead p:first-child{font-family:var(--f-head);font-size:1.45em;font-style:italic;line-height:1.4;text-align:center;color:${EMERALD}}
.theme-elegant .goals li::before{background:transparent;color:${GOLD};border:1px solid ${GOLD};font-family:var(--f-head);font-size:.85em}
.theme-elegant ul.ticks li::before{content:"◆";font-size:.55em;top:.5em}
.theme-elegant .deliv,.theme-elegant .phase{border-top:1px solid ${GOLD}}
.theme-elegant .deliv-n{font-family:var(--f-head);font-style:italic;font-size:1.3em;color:${GOLD};font-weight:500}
.theme-elegant .deliv-t,.theme-elegant .phase-t,.theme-elegant .opt-name,.theme-elegant .term-t{font-family:var(--f-head);font-weight:600;font-size:1.3em}
.theme-elegant .phase-n{background:transparent;border:1px solid ${GOLD};color:${EMERALD};font-family:var(--f-head);font-size:1.05em}
.theme-elegant .opt-card{border:1px solid ${GOLD};text-align:center;align-items:center;padding:1.3em 1em}
.theme-elegant .opt-card.is-rec{background:var(--tint);box-shadow:inset 0 0 0 3px #fffefb,inset 0 0 0 4px ${GOLD}}
.theme-elegant .opt-flag{background:transparent;color:${GOLD};padding:0;letter-spacing:.3em;align-self:center}
.theme-elegant .opt-price{align-items:center}
.theme-elegant .opt-price strong{font-family:var(--f-head);font-weight:600;font-size:1.8em;color:${EMERALD}}
.theme-elegant .tbl thead th{font-family:var(--f-head);font-style:italic;text-transform:none;letter-spacing:0;font-size:1em;font-weight:500;border-bottom:1px solid ${GOLD};color:${EMERALD}}
.theme-elegant .tbl tbody td,.theme-elegant .tbl tbody th{border-bottom:1px solid var(--line)}
.theme-elegant .tbl.compare .is-rec{background:var(--tint)}
.theme-elegant .tbl tfoot .t-total th,.theme-elegant .tbl tfoot .t-total td{border-top:1px solid ${GOLD};font-family:var(--f-head);color:${EMERALD};font-size:1.3em}
.theme-elegant .glance{background:transparent;border:1px solid ${GOLD};text-align:center}
.theme-elegant .glance .sub-h{text-align:center}.theme-elegant .glance dl{text-align:center}
.theme-elegant .glance dd{font-family:var(--f-head);font-weight:500;font-size:1.3em}
.theme-elegant .toc li{border-bottom:1px solid var(--line)}
.theme-elegant .toc-n{color:${GOLD};font-family:var(--f-head);font-style:italic;font-size:1.1em}
.theme-elegant .toc-t{font-weight:500;font-size:1.5em}
.theme-elegant .toc-h{justify-content:center}
.theme-elegant .sig-line{border-top:1px solid ${GOLD}}
.theme-elegant .signer-party{font-family:var(--f-head);font-style:italic;font-size:1.3em}
`,
  webCss: `
.theme-elegant .w-hero{background:${EMERALD};text-align:center}
.theme-elegant .w-top{justify-content:center;flex-direction:column;align-items:center;gap:.4em}
.theme-elegant .w-title{font-style:italic;font-weight:500;margin-inline:auto}
.theme-elegant .w-meta{justify-content:center}
.theme-elegant .w-btn{background:transparent;color:#fffefb;border:1px solid #d9c08c;letter-spacing:.2em;text-transform:uppercase;font-size:.78em}
.theme-elegant .w-total{background:var(--tint);border-top:0;border:1px solid ${GOLD}}
.theme-elegant .w-foot{background:${EMERALD}}
.theme-elegant .sec-h{margin-top:0}
`,
};

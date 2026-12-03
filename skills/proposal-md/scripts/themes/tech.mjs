// Tech: a tech agency. A near-black cover with a faint grid and a mint glow,
// mono labels, rounded cards and zebra tables. Precise and a little playful.

const BLACK = '#0a1016';
const MINT = '#3df0c2';

export default {
  id: 'tech',
  label: 'Tech agency',
  mood: 'Near-black cover, a faint grid, a mint glow and mono labels. Precise and modern.',
  fonts: ['Space+Grotesk:wght@400..700', 'Geist:wght@400..700', 'JetBrains+Mono:wght@400;500;600'],
  fs: 9.4,
  lh: 1.55,
  density: 1,
  vars: {
    '--ink': '#0d1520', '--muted': '#5a6675', '--paper': '#ffffff', '--accent': '#00876c', '--accent-ink': '#ffffff',
    '--line': '#e0e5ea', '--tint': '#eef6f4', '--dark': BLACK, '--dark-ink': '#e9f1f6', '--accent-on-dark': MINT,
    '--f-head': '"Space Grotesk","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-body': '"Geist","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-mono': '"JetBrains Mono",ui-monospace,Menlo,monospace', '--radius': '10px',
  },
  css: `
.theme-tech .cover{background:${BLACK};color:#e9f1f6}
.theme-tech .cv-art i{position:absolute;display:block}
.theme-tech .cv-art i:nth-child(1){inset:0;background-image:linear-gradient(rgba(61,240,194,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(61,240,194,.09) 1px,transparent 1px);background-size:calc(var(--k)*12mm) calc(var(--k)*12mm);-webkit-mask-image:linear-gradient(160deg,#000 0,transparent 75%);mask-image:linear-gradient(160deg,#000 0,transparent 75%)}
.theme-tech .cv-art i:nth-child(2){width:calc(var(--k)*150mm);height:calc(var(--k)*150mm);right:calc(var(--k)*-60mm);bottom:calc(var(--k)*-50mm);border-radius:50%;background:radial-gradient(circle,rgba(61,240,194,.55),rgba(61,170,240,.22) 45%,transparent 68%)}
.theme-tech .cv-art i:nth-child(3){left:calc(var(--k)*20mm);top:calc(var(--k)*20mm);width:calc(var(--k)*8mm);height:calc(var(--k)*8mm);border:2px solid ${MINT};border-radius:3px}
.theme-tech .cv-art i:nth-child(n+4){display:none}
.theme-tech .cover .page-body{padding:calc(var(--k)*20mm);position:relative;z-index:1;display:flex;flex-direction:column}
.theme-tech .cv>*{flex:none}
.theme-tech .cv-top{padding-inline-start:calc(var(--k)*13mm);display:flex;justify-content:space-between;align-items:center;font-family:var(--f-mono);font-size:.85em;min-height:calc(var(--k)*8mm)}
.theme-tech .cv-biz{font-family:var(--f-head);font-weight:600;font-size:1.3em;letter-spacing:-.01em}
.theme-tech .cv-tag{color:${MINT}}
.theme-tech .cv-main{margin-block:auto}
.theme-tech .cv-kicker{font-family:var(--f-mono);color:${MINT};font-size:.95em;margin-bottom:1.3em}
.theme-tech .cv-kicker::before{content:"// "}
.theme-tech .cv-title{font-family:var(--f-head);font-weight:600;font-size:4.3em;line-height:1;letter-spacing:-.04em;max-width:11em;background:linear-gradient(100deg,#fff 40%,${MINT});-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:.08em}
.theme-tech .cv-for{margin-top:1.8em;display:flex;flex-direction:column;gap:.2em}
.theme-tech .cv-for span{font-family:var(--f-mono);font-size:.75em;color:${MINT};text-transform:uppercase;letter-spacing:.12em}
.theme-tech .cv-for strong{font-family:var(--f-head);font-weight:500;font-size:1.6em}
.theme-tech .cv-for em{font-style:normal;opacity:.7}
.theme-tech .cv-meta{display:flex;gap:calc(var(--k)*10mm);margin-top:calc(var(--k)*14mm);padding:1em 1.2em;border:1px solid rgba(61,240,194,.35);border-radius:10px;background:rgba(61,240,194,.05);width:fit-content;font-family:var(--f-mono);font-size:.85em}
.theme-tech .cv-meta dt{color:${MINT};font-size:.8em;text-transform:uppercase;letter-spacing:.1em}
.theme-tech .cv-by{margin-top:calc(var(--k)*12mm);display:grid;grid-template-columns:auto 1fr;gap:1.2em;font-size:.88em;opacity:.85}
.theme-tech .cv-by span:first-child{font-family:var(--f-mono);color:${MINT};text-transform:uppercase;letter-spacing:.1em;font-size:.85em}
.theme-tech .run-head,.theme-tech .run-foot{font-family:var(--f-mono);font-size:.72em}
.theme-tech .run-head span:first-child::before{content:"■";color:${MINT};margin-inline-end:.7em}
.theme-tech .sec-h{font-weight:600;font-size:2.2em;letter-spacing:-.03em;margin-top:.2em}
.theme-tech .sec-n{background:${BLACK};color:${MINT};padding:.45em .7em;border-radius:6px;font-size:.38em;align-self:center;letter-spacing:.04em}
.theme-tech .sub-h{color:var(--accent);letter-spacing:.1em}
.theme-tech .sub-h::before{content:"> ";opacity:.7}
.theme-tech .goals li::before{border-radius:6px;background:${BLACK};color:${MINT};font-family:var(--f-mono)}
.theme-tech .deliv,.theme-tech .phase{border:1px solid var(--line);border-radius:10px;padding:.8em 1em;margin-bottom:.5em;background:#fbfdfd}
.theme-tech .phase-n{border-radius:6px;background:${BLACK};color:${MINT};font-family:var(--f-mono)}
.theme-tech .opt-card{border-radius:12px;border:1px solid var(--line);background:#fbfdfd}
.theme-tech .opt-card.is-rec{background:${BLACK};color:#e9f1f6;border-color:${BLACK};box-shadow:0 0 0 3px rgba(61,240,194,.35)}
.theme-tech .opt-card.is-rec .opt-sum,.theme-tech .opt-card.is-rec .opt-from{color:#9fb0bd}
.theme-tech .opt-card.is-rec .opt-flag{background:${MINT};color:${BLACK};border-radius:4px}
.theme-tech .opt-flag{border-radius:4px}
.theme-tech .tbl thead th{border-bottom:1px solid var(--ink);color:var(--accent)}
.theme-tech .tbl tbody tr:nth-child(even){background:#f6f9fa}
.theme-tech .tbl.compare .is-rec{background:#e3f7f1}
.theme-tech .tbl tfoot .t-total th,.theme-tech .tbl tfoot .t-total td{border-top:1px solid var(--ink);font-family:var(--f-head)}
.theme-tech .glance{background:${BLACK};color:#e9f1f6;border:0;border-radius:12px}
.theme-tech .glance .sub-h{color:${MINT}}.theme-tech .glance dt{color:#8fa3b2}
.theme-tech .toc li{border-bottom:1px dashed var(--line)}
.theme-tech .toc-n{color:var(--accent)}
.theme-tech .toc-t{font-weight:600;font-size:1.25em;letter-spacing:-.02em}
.theme-tech .sig-line{border-top-style:dashed}
`,
  webCss: `
.theme-tech .w-hero{background:${BLACK};position:relative;overflow:hidden}
.theme-tech .w-hero::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(61,240,194,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(61,240,194,.08) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:linear-gradient(160deg,#000,transparent 75%);mask-image:linear-gradient(160deg,#000,transparent 75%)}
.theme-tech .w-hero::after{content:"";position:absolute;width:520px;height:520px;right:-160px;top:-120px;border-radius:50%;background:radial-gradient(circle,rgba(61,240,194,.45),rgba(61,170,240,.18) 45%,transparent 68%)}
.theme-tech .w-hero .w-wrap{position:relative;z-index:1}
.theme-tech .w-title{font-weight:600;letter-spacing:-.04em}
.theme-tech .w-btn{background:${MINT};color:${BLACK};font-family:var(--f-mono);font-size:.9em}
.theme-tech .w-total{background:${BLACK};color:#e9f1f6;border-radius:14px;border-top:0;box-shadow:0 0 0 3px rgba(61,240,194,.3)}
.theme-tech .w-total h3,.theme-tech .w-rows dt,.theme-tech .w-total h4,.theme-tech .w-sched small{color:${MINT}}
.theme-tech .w-rows>div,.theme-tech .w-sched li{border-color:rgba(255,255,255,.14)}
.theme-tech .w-opt.is-selected .opt-card{background:#e3f7f1;box-shadow:inset 0 0 0 2px var(--accent)}
.theme-tech .w-foot{background:${BLACK}}
`,
};

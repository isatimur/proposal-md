// Trades: sturdy. Charcoal and safety yellow, a hazard stripe, condensed
// capitals and heavy square borders. Reads like a job sheet you can trust.

const COAL = '#1b1c1e';
const YELLOW = '#ffc400';

export default {
  id: 'trades',
  label: 'Trades sturdy',
  mood: 'Charcoal and safety yellow, a hazard stripe, heavy borders. Plain and dependable.',
  fonts: ['Barlow+Condensed:wght@600;700;800', 'Barlow:wght@400;500;600', 'Barlow+Semi+Condensed:wght@500;600'],
  fs: 10,
  lh: 1.45,
  density: 1.04,
  vars: {
    '--ink': COAL, '--muted': '#55575c', '--paper': '#ffffff', '--accent': '#b07d00', '--accent-ink': '#ffffff',
    '--line': '#cfd0d3', '--tint': '#fff6d6', '--dark': COAL, '--dark-ink': '#ffffff', '--accent-on-dark': YELLOW,
    '--f-head': '"Barlow Condensed","Arial Narrow","Helvetica Neue",Arial,"Noto Sans Arabic",sans-serif',
    '--f-body': '"Barlow","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-mono': '"Barlow Semi Condensed","Arial Narrow",Arial,sans-serif', '--radius': '0px',
  },
  css: `
.theme-trades .cover{background:${COAL};color:#fff}
.theme-trades .cv-art i{position:absolute;display:block}
.theme-trades .cv-art i:nth-child(1){left:0;right:0;top:0;height:calc(var(--k)*14mm);background:repeating-linear-gradient(-45deg,${YELLOW} 0 calc(var(--k)*7mm),${COAL} calc(var(--k)*7mm) calc(var(--k)*14mm))}
.theme-trades .cv-art i:nth-child(2){left:0;right:0;bottom:0;height:calc(var(--k)*14mm);background:repeating-linear-gradient(-45deg,${YELLOW} 0 calc(var(--k)*7mm),${COAL} calc(var(--k)*7mm) calc(var(--k)*14mm))}
.theme-trades .cv-art i:nth-child(3){left:calc(var(--k)*20mm);top:calc(var(--k)*58mm);width:calc(var(--k)*3mm);height:calc(var(--k)*96mm);background:${YELLOW}}
.theme-trades .cv-art i:nth-child(n+4){display:none}
.theme-trades .cover .page-body{padding:calc(var(--k)*30mm) calc(var(--k)*20mm) calc(var(--k)*28mm);position:relative;z-index:1;display:flex;flex-direction:column}
.theme-trades .cv>*{flex:none}
.theme-trades .cv-top{display:flex;justify-content:space-between;gap:1em;align-items:baseline;text-transform:uppercase;font-family:var(--f-head);letter-spacing:.08em}
.theme-trades .cv-biz{font-weight:800;font-size:1.7em}
.theme-trades .cv-tag{font-weight:600;color:${YELLOW};font-size:1.1em}
.theme-trades .cv-main{margin-block:auto;padding-inline-start:calc(var(--k)*10mm)}
.theme-trades .cv-kicker{display:inline-block;background:${YELLOW};color:${COAL};font-family:var(--f-head);font-weight:800;font-size:1.5em;letter-spacing:.14em;text-transform:uppercase;padding:.1em .7em;margin-bottom:.7em}
.theme-trades .cv-title{font-family:var(--f-head);font-weight:800;font-size:5.4em;line-height:.9;text-transform:uppercase;letter-spacing:.005em;max-width:9em}
.theme-trades .cv-for{margin-top:1.6em;font-size:1.2em;display:flex;flex-direction:column}
.theme-trades .cv-for span{font-family:var(--f-head);text-transform:uppercase;letter-spacing:.14em;color:${YELLOW};font-weight:600;font-size:.85em}
.theme-trades .cv-for strong{font-family:var(--f-head);font-size:1.7em;text-transform:uppercase;font-weight:700;letter-spacing:.03em}
.theme-trades .cv-for em{font-style:normal;opacity:.8}
.theme-trades .cv-meta{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0;margin-top:calc(var(--k)*12mm);border:2px solid ${YELLOW}}
.theme-trades .cv-meta div{padding:.7em 1.3em;border-inline-end:2px solid ${YELLOW}}
.theme-trades .cv-meta div:last-child{border-inline-end:0}
.theme-trades .cv-meta dt{font-family:var(--f-head);text-transform:uppercase;letter-spacing:.14em;color:${YELLOW};font-size:.8em;font-weight:600}
.theme-trades .cv-meta dd{font-family:var(--f-head);font-size:1.3em;font-weight:600}
.theme-trades .cv-by{margin-top:calc(var(--k)*10mm);display:grid;grid-template-columns:auto 1fr;gap:1.2em;font-size:.9em;opacity:.9}
.theme-trades .cv-by span:first-child{font-family:var(--f-head);text-transform:uppercase;letter-spacing:.14em;color:${YELLOW}}
.theme-trades .run-head{background:${COAL};color:#fff;height:calc(var(--k)*14mm);padding-top:0;font-family:var(--f-head);text-transform:uppercase;letter-spacing:.1em;font-size:.85em;font-weight:600;border-bottom:calc(var(--k)*1.6mm) solid ${YELLOW}}
.theme-trades .run-foot{font-family:var(--f-head);text-transform:uppercase;letter-spacing:.1em;font-weight:600}
.theme-trades .page-body{padding-top:calc(var(--k)*6mm)}
.theme-trades .sec-h{font-weight:800;font-size:2.5em;text-transform:uppercase;letter-spacing:.01em;margin:.2em 0 .7em;align-items:stretch;gap:.5em;line-height:1}
.theme-trades .sec-n{background:${COAL};color:${YELLOW};font-size:.55em;padding:.35em .55em;display:grid;place-items:center;letter-spacing:.04em}
.theme-trades .sec-t{border-bottom:calc(var(--k)*1.6mm) solid ${YELLOW};padding-bottom:.08em;flex:1}
.theme-trades .sub-h{color:${COAL};font-size:.95em;font-weight:700;letter-spacing:.12em;background:${YELLOW};display:inline-block;padding:.1em .6em}
.theme-trades .goals li::before{border-radius:0;background:${COAL};color:${YELLOW}}
.theme-trades ul.ticks li::before{content:"";width:.8em;height:.8em;border:2px solid ${COAL};top:.3em;background:${YELLOW}}
.theme-trades ul.crosses li::before{content:"×";font-weight:800;color:${COAL};font-size:1.2em;line-height:1}
.theme-trades .deliv,.theme-trades .phase{border:2px solid ${COAL};border-top-width:2px;padding:.7em .9em;margin-bottom:.45em}
.theme-trades .deliv-n,.theme-trades .phase-n{background:${COAL};color:${YELLOW};font-family:var(--f-head);border-radius:0}
.theme-trades .deliv-n{padding:.1em .4em;height:fit-content;font-size:1em}
.theme-trades .deliv-t,.theme-trades .phase-t,.theme-trades .opt-name{text-transform:uppercase;letter-spacing:.03em;font-weight:700;font-size:1.25em}
.theme-trades .opt-card{border:3px solid ${COAL}}
.theme-trades .opt-card.is-rec{background:${YELLOW};border-color:${COAL};box-shadow:none}
.theme-trades .opt-card.is-rec .opt-sum,.theme-trades .opt-card.is-rec .opt-from{color:${COAL}}
.theme-trades .opt-flag{background:${COAL};color:${YELLOW}}
.theme-trades .tbl{border:2px solid ${COAL}}
.theme-trades .tbl thead th{background:${COAL};color:${YELLOW};border-bottom:0;font-family:var(--f-head);font-size:.9em;padding-top:.5em;padding-bottom:.5em}
.theme-trades .tbl tbody td,.theme-trades .tbl tbody th{border-bottom:1px solid ${COAL}}
.theme-trades .tbl.compare .is-rec{background:${YELLOW}}
.theme-trades .tbl.compare thead th.is-rec{background:${YELLOW};color:${COAL}}
.theme-trades .tbl tfoot .t-total th,.theme-trades .tbl tfoot .t-total td{background:${YELLOW};border-top:2px solid ${COAL};font-family:var(--f-head);text-transform:uppercase;font-size:1.3em}
.theme-trades .glance{background:${COAL};color:#fff;border:0;border-inline-start:calc(var(--k)*3mm) solid ${YELLOW}}
.theme-trades .glance .sub-h{background:${YELLOW}}.theme-trades .glance dt{color:${YELLOW}}
.theme-trades .toc li{border-bottom:2px solid ${COAL}}
.theme-trades .toc-n{background:${COAL};color:${YELLOW};width:auto;padding:0 .5em;font-family:var(--f-head);font-size:1em}
.theme-trades .toc-t{font-weight:800;text-transform:uppercase;font-size:1.5em}
.theme-trades .sig-line{border-top:2px solid ${COAL}}
.theme-trades .pick .box{border-width:3px}
`,
  webCss: `
.theme-trades .w-hero{background:${COAL};border-bottom:14px solid ${YELLOW}}
.theme-trades .w-title{text-transform:uppercase;font-weight:800;letter-spacing:.005em;line-height:.95}
.theme-trades .w-btn{background:${YELLOW};color:${COAL};text-transform:uppercase;font-family:var(--f-head);letter-spacing:.08em;font-size:1.1em}
.theme-trades .w-total{background:${COAL};color:#fff;border-top:10px solid ${YELLOW}}
.theme-trades .w-total h3,.theme-trades .w-rows dt,.theme-trades .w-total h4,.theme-trades .w-sched small{color:${YELLOW}}
.theme-trades .w-rows>div,.theme-trades .w-sched li{border-color:rgba(255,255,255,.2)}
.theme-trades .w-opt.is-selected .opt-card{background:${YELLOW};box-shadow:none}
.theme-trades .w-foot{background:${COAL};border-top:14px solid ${YELLOW}}
.theme-trades .w-nav a{font-family:var(--f-head);text-transform:uppercase;letter-spacing:.1em;font-weight:700;font-size:1em}
`,
};

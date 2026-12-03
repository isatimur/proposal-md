// Consultancy: navy, serif headlines, a brass rule. Calm, exact, grown up.
// The cover is a navy block over a white foot; tables carry a navy header band.

const NAVY = '#0c2340';
const BRASS = '#b3925a';

export default {
  id: 'consultancy',
  label: 'Consultancy navy',
  mood: 'Navy block, serif headlines, a brass rule. Calm, exact and grown up.',
  fonts: ['Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600', 'IBM+Plex+Sans:wght@400;500;600', 'IBM+Plex+Mono:wght@400;500'],
  fs: 9.5,
  lh: 1.52,
  density: 1,
  vars: {
    '--ink': '#16202e', '--muted': '#586578', '--paper': '#ffffff', '--accent': '#1f4e8c', '--accent-ink': '#ffffff',
    '--line': '#d7dde6', '--tint': '#eef2f7', '--dark': NAVY, '--dark-ink': '#ffffff', '--accent-on-dark': '#c9ad78',
    '--f-head': '"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif',
    '--f-body': '"IBM Plex Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-mono': '"IBM Plex Mono",ui-monospace,Menlo,monospace', '--radius': '0px',
  },
  css: `
.theme-consultancy .cover{background:#fff}
.theme-consultancy .cv-art i{position:absolute;display:block}
.theme-consultancy .cv-art i:nth-child(1){left:0;right:0;top:0;height:calc(var(--k)*186mm);background:${NAVY}}
.theme-consultancy .cv-art i:nth-child(2){left:0;right:0;top:0;height:calc(var(--k)*186mm);background:repeating-linear-gradient(115deg,transparent 0 calc(var(--k)*18mm),rgba(255,255,255,.045) calc(var(--k)*18mm) calc(var(--k)*18.4mm))}
.theme-consultancy .cv-art i:nth-child(3){left:calc(var(--k)*20mm);top:calc(var(--k)*186mm);width:calc(var(--k)*34mm);height:calc(var(--k)*1.6mm);background:${BRASS};transform:translateY(-50%)}
.theme-consultancy .cv-art i:nth-child(n+4){display:none}
.theme-consultancy .cover .page-body{padding:calc(var(--k)*20mm);position:relative;z-index:1;display:flex;flex-direction:column}
.theme-consultancy .cv>*{flex:none}
.theme-consultancy .cv-top{height:calc(var(--k)*40mm);display:flex;justify-content:space-between;gap:1em;color:#fff}
.theme-consultancy .cv-biz{font-family:var(--f-body);font-weight:600;letter-spacing:.2em;text-transform:uppercase;font-size:.85em}
.theme-consultancy .cv-tag{font-family:var(--f-head);font-style:italic;opacity:.8;font-size:1.05em}
.theme-consultancy .cv-main{height:calc(var(--k)*126mm);display:flex;flex-direction:column;justify-content:flex-end;color:#fff;padding-bottom:calc(var(--k)*16mm);margin-top:calc(var(--k)*-4mm)}
.theme-consultancy .cv-kicker{font-family:var(--f-mono);font-size:.8em;letter-spacing:.2em;text-transform:uppercase;color:#c9ad78;margin-bottom:1.2em}
.theme-consultancy .cv-title{font-family:var(--f-head);font-weight:500;font-size:3.4em;line-height:1.04;letter-spacing:-.015em;max-width:13em}
.theme-consultancy .cv-for{margin-top:1.8em;display:flex;flex-direction:column;gap:.2em;padding-top:1.1em;border-top:1px solid rgba(255,255,255,.25);max-width:22em}
.theme-consultancy .cv-for span{font-family:var(--f-mono);font-size:.72em;letter-spacing:.16em;text-transform:uppercase;opacity:.7}
.theme-consultancy .cv-for strong{font-family:var(--f-head);font-weight:500;font-size:1.5em}
.theme-consultancy .cv-for em{font-style:normal;opacity:.75}
.theme-consultancy .cv-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2em;margin-top:calc(var(--k)*28mm);padding-top:1.2em;border-top:1px solid var(--line);font-size:.92em}
.theme-consultancy .cv-meta dt{font-family:var(--f-mono);font-size:.74em;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:.3em}
.theme-consultancy .cv-meta dd{font-family:var(--f-head);font-size:1.25em}
.theme-consultancy .cv-by{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:1em;color:var(--muted);font-size:.85em;align-items:start}
.theme-consultancy .cv-by span:first-child{font-family:var(--f-mono);text-transform:uppercase;letter-spacing:.14em;font-size:.8em}
.theme-consultancy .run-head{border-bottom:1px solid var(--line);margin:0 calc(var(--k)*20mm);padding:calc(var(--k)*3mm) 0 calc(var(--k)*2mm);height:calc(var(--k)*18mm);align-items:flex-end;font-family:var(--f-mono);font-size:.72em;letter-spacing:.08em;text-transform:uppercase}
.theme-consultancy .run-foot{font-family:var(--f-mono);font-size:.72em}
.theme-consultancy .sec-h{font-weight:600;font-size:2.15em;letter-spacing:-.01em;padding-bottom:.35em;border-bottom:1px solid var(--ink);margin-bottom:1em;position:relative}
.theme-consultancy .sec-h::after{content:"";position:absolute;left:0;bottom:-1px;width:3.2em;height:3px;background:${BRASS}}
.theme-consultancy .sec-n{color:${BRASS}}
.theme-consultancy .sub-h{color:var(--accent);letter-spacing:.14em}
.theme-consultancy .prose.lead p:first-child{font-family:var(--f-head);font-size:1.28em;line-height:1.45}
.theme-consultancy .goals li::before{background:${NAVY};border-radius:0;width:1.5em;height:1.5em}
.theme-consultancy .opt-card{border:1px solid var(--line);border-top:3px solid ${NAVY}}
.theme-consultancy .opt-card.is-rec{border-top-color:${BRASS};box-shadow:0 0 0 1px ${BRASS}}
.theme-consultancy .opt-flag{background:${BRASS};color:#fff}
.theme-consultancy .opt-name{font-weight:600;font-size:1.3em}
.theme-consultancy .tbl thead th{background:${NAVY};color:#fff;border-bottom:0;padding-top:.7em;padding-bottom:.7em}
.theme-consultancy .tbl.compare .is-rec{background:#f6efe1}
.theme-consultancy .tbl.compare thead th.is-rec{background:#8a6d3b}
.theme-consultancy .tbl tfoot .t-total th,.theme-consultancy .tbl tfoot .t-total td{border-top:2px solid ${NAVY};color:${NAVY}}
.theme-consultancy .glance{background:${NAVY};color:#fff;border:0;border-top:4px solid ${BRASS}}
.theme-consultancy .glance .sub-h{color:#c9ad78}.theme-consultancy .glance dt{color:rgba(255,255,255,.65)}
.theme-consultancy .toc li{border-bottom:1px solid var(--line)}
.theme-consultancy .toc-n{color:${BRASS}}
.theme-consultancy .toc-t{font-weight:600;font-size:1.25em}
`,
  webCss: `
.theme-consultancy .w-hero{background:${NAVY};border-bottom:4px solid ${BRASS}}
.theme-consultancy .w-title{font-weight:500}
.theme-consultancy .w-btn{background:${BRASS};color:#fff}
.theme-consultancy .w-total{border-top-color:${BRASS}}
.theme-consultancy .w-foot{background:${NAVY}}
`,
};

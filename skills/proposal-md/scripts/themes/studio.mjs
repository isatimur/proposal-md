// Studio: a design studio. A cobalt cover with one yellow dot, a big friendly
// grotesque, pill-shaped numbers and rounded cards. Loud, confident, made by people.

export default {
  id: 'studio',
  label: 'Design studio',
  mood: 'Cobalt cover, one yellow dot, a big friendly grotesque. Loud and confident.',
  fonts: ['Bricolage+Grotesque:opsz,wght@12..96,400..800', 'Instrument+Sans:wght@400..700', 'DM+Mono:wght@400;500'],
  fs: 9.6,
  lh: 1.5,
  density: 1,
  vars: {
    '--ink': '#14151a', '--muted': '#5b5e70', '--paper': '#ffffff', '--accent': '#2b3bff', '--accent-ink': '#ffffff',
    '--line': '#dcdeea', '--tint': '#eef0ff', '--dark': '#2b3bff', '--dark-ink': '#ffffff', '--accent-on-dark': '#e9ff4f',
    '--f-head': '"Bricolage Grotesque","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-body': '"Instrument Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif',
    '--f-mono': '"DM Mono",ui-monospace,Menlo,monospace', '--radius': '14px',
  },
  css: `
.theme-studio .cover{background:#2b3bff;color:#fff}
.theme-studio .cv-art i{position:absolute;border-radius:50%}
.theme-studio .cv-art i:nth-child(1){width:calc(var(--k)*132mm);height:calc(var(--k)*132mm);background:#e9ff4f;right:calc(var(--k)*-38mm);bottom:calc(var(--k)*-34mm)}
.theme-studio .cv-art i:nth-child(2){width:calc(var(--k)*34mm);height:calc(var(--k)*34mm);background:#14151a;right:calc(var(--k)*72mm);bottom:calc(var(--k)*92mm)}
.theme-studio .cv-art i:nth-child(3){width:calc(var(--k)*20mm);height:calc(var(--k)*20mm);border:calc(var(--k)*1.2mm) solid #fff;right:calc(var(--k)*30mm);top:calc(var(--k)*60mm)}
.theme-studio .cv-art i:nth-child(n+4){display:none}
.theme-studio .cover .page-body{padding:calc(var(--k)*20mm);position:relative;z-index:1;display:flex;flex-direction:column}
.theme-studio .cv>*{flex:none}
.theme-studio .cv-top{display:flex;justify-content:space-between;gap:1em;font-family:var(--f-mono);font-size:.9em}
.theme-studio .cv-biz{font-family:var(--f-head);font-weight:800;font-size:1.5em;letter-spacing:-.02em}
.theme-studio .cv-tag{align-self:center;opacity:.85}
.theme-studio .cv-main{margin-block:auto;padding-top:calc(var(--k)*22mm)}
.theme-studio .cv-kicker{display:inline-block;background:#e9ff4f;color:#14151a;font-family:var(--f-mono);font-size:.95em;padding:.3em .9em;border-radius:99px;margin-bottom:1.4em}
.theme-studio .cv-title{font-family:var(--f-head);font-weight:800;font-size:4.7em;line-height:.94;letter-spacing:-.035em;max-width:11em}
.theme-studio .cv-for{margin-top:1.8em;display:flex;flex-direction:column;gap:.15em;font-size:1.15em}
.theme-studio .cv-for span{font-family:var(--f-mono);font-size:.72em;text-transform:uppercase;letter-spacing:.1em;opacity:.8}
.theme-studio .cv-for strong{font-family:var(--f-head);font-size:1.55em;font-weight:700}
.theme-studio .cv-for em{font-style:normal;opacity:.85}
.theme-studio .cv-meta{display:grid;gap:.9em;margin-top:calc(var(--k)*14mm);width:calc(var(--k)*70mm);font-family:var(--f-mono);font-size:.88em}
.theme-studio .cv-meta dt{opacity:.7;font-size:.8em;text-transform:uppercase;letter-spacing:.1em}
.theme-studio .cv-by{position:absolute;right:calc(var(--k)*20mm);bottom:calc(var(--k)*20mm);width:calc(var(--k)*62mm);color:#14151a;display:flex;flex-direction:column;gap:.3em;font-size:.85em;text-align:start;z-index:2}
.theme-studio .cv-by span:first-child{font-family:var(--f-mono);text-transform:uppercase;letter-spacing:.1em;font-size:.8em}
.theme-studio .run-head,.theme-studio .run-foot{font-family:var(--f-mono);font-size:.74em}
.theme-studio .sec-h{font-weight:800;font-size:2.4em;letter-spacing:-.03em;margin-top:.2em}
.theme-studio .sec-n{background:#e9ff4f;color:#14151a;border-radius:99px;padding:.3em .8em;font-size:.42em;letter-spacing:.04em;align-self:center;font-weight:500}
.theme-studio .sub-h{color:var(--ink);font-size:.72em}
.theme-studio .sub-h::before{content:"";display:inline-block;width:.75em;height:.75em;border-radius:50%;background:var(--accent);margin-inline-end:.65em}
.theme-studio .prose.lead p:first-child{font-family:var(--f-head);font-size:1.3em;line-height:1.35;font-weight:500;letter-spacing:-.01em}
.theme-studio .deliv{border-top:2px solid var(--ink)}
.theme-studio .phase{border-top:2px solid var(--ink)}
.theme-studio .opt-card{border:2px solid var(--ink);border-radius:20px;padding:1.1em}
.theme-studio .opt-card.is-rec{background:var(--accent);color:#fff;border-color:var(--accent);box-shadow:none}
.theme-studio .opt-card.is-rec .opt-sum,.theme-studio .opt-card.is-rec .opt-from{color:rgba(255,255,255,.8)}
.theme-studio .opt-card.is-rec .opt-flag{background:#e9ff4f;color:#14151a;border-radius:99px}
.theme-studio .tbl thead th{color:var(--ink)}
.theme-studio .tbl tfoot .t-total th,.theme-studio .tbl tfoot .t-total td{border-top:2px solid var(--ink)}
.theme-studio .tbl .is-rec{background:#e9ecff}
.theme-studio .glance{border-radius:22px;border:0;background:#e9ff4f;color:#14151a}
.theme-studio .glance dt{color:rgba(20,21,26,.65)}
.theme-studio .toc li{border-bottom:2px solid var(--ink)}
.theme-studio .toc-n{color:var(--ink);background:#e9ff4f;border-radius:99px;width:auto;padding:.1em .6em;margin-inline-end:.4em}
.theme-studio .toc-t{font-weight:700;font-size:1.3em;letter-spacing:-.02em}
.theme-studio .sig-line{border-top-width:2px}
`,
  webCss: `
.theme-studio .w-hero{background:#2b3bff;position:relative;overflow:hidden}
.theme-studio .w-hero::after{content:"";position:absolute;width:420px;height:420px;border-radius:50%;background:#e9ff4f;right:-120px;bottom:-200px}
.theme-studio .w-hero .w-wrap{position:relative;z-index:1}
.theme-studio .w-title{font-weight:800;letter-spacing:-.035em}
.theme-studio .w-btn{background:#e9ff4f;color:#14151a;border-radius:99px}
.theme-studio .w-foot{background:#14151a}
.theme-studio .w-total{border-radius:22px;border-top:0;background:#e9ff4f;color:#14151a}
.theme-studio .w-total h3,.theme-studio .w-rows dt,.theme-studio .w-sched small,.theme-studio .w-total h4{color:rgba(20,21,26,.7)}
.theme-studio .w-rows>div,.theme-studio .w-sched li{border-color:rgba(20,21,26,.18)}
`,
};

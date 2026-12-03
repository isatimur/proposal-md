// Render a proposal document to self-contained HTML, in three forms:
//   proposal  multi-page, print-ready: cover, contents, sections, page numbers
//   summary   the whole proposal on one page
//   web       an interactive page with an option selector that recalculates totals
// Print output sets @page to the paper, and a small inline script shrinks the
// text of any page that overflows (data-fit="ok" on <html> when all pages fit).

import { esc, langDir, paragraphs } from './text.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';
import { labelsFor } from './labels.mjs';
import { priceModel, formatDate } from './model.mjs';
import { buildSections, paginate } from './sections.mjs';
import { PAGE_CSS, COMPONENT_CSS } from './base-css.mjs';
import { summaryPage, SUMMARY_CSS } from './summary.mjs';
import { webBody, WEB_CSS } from './web.mjs';
import { contactLines, headlineTotal } from './parts.mjs';

export const FORMATS = ['proposal', 'summary', 'web'];

const FIT_SCRIPT = `(function(){function fit(){var bad=0,min=1;document.querySelectorAll('.page').forEach(function(p){var b=p.querySelector('.page-body');var s=1;p.style.setProperty('--scale','1');while(b&&b.scrollHeight>b.clientHeight+1&&s>0.5){s=Math.round((s-0.03)*100)/100;p.style.setProperty('--scale',String(s));}p.setAttribute('data-scale',String(s));if(s<min)min=s;if(b&&b.scrollHeight>b.clientHeight+1)bad++;});var h=document.documentElement;h.setAttribute('data-minscale',String(min));h.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

/** The CSS variables a theme sets, as one rule. */
function themeVars(t) {
  const v = { ...t.vars, '--fs': `${t.fs}pt`, '--lh': String(t.lh) };
  return `.theme-${t.id}{${Object.entries(v).map(([k, val]) => `${k}:${val}`).join(';')}}`;
}

function themeCss(themes, { web = false } = {}) {
  return themes.map((t) => `${themeVars(t)}\n${t.css}${web ? `\n${t.webCss || ''}` : ''}`).join('\n');
}

function shell({ doc, themes, paper, body, webfonts, css, script, bodyClass = '' }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)} · ${esc(doc.business.name)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--w:${paper.w}mm;--h:${paper.h}mm}
${css}
</style>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${body}
${script}
</body>
</html>
`;
}

const pageVars = (paper) => `--w:${paper.w}mm;--h:${paper.h}mm;--k:${(paper.w / 210).toFixed(4)}`;

function cover(doc, M, L) {
  const b = doc.business;
  const meta = [
    [L.date, formatDate(doc.date, M.locale)],
    doc.validUntil ? [L.validUntil, formatDate(doc.validUntil, M.locale)] : null,
    doc.reference ? [L.reference, doc.reference] : null,
  ].filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd dir="auto">${esc(v)}</dd></div>`).join('');
  return `<section class="page cover" id="cover">
<div class="cv-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
<div class="page-body cv">
<header class="cv-top"><span class="cv-biz" dir="auto">${esc(b.name)}</span>${b.tagline ? `<span class="cv-tag" dir="auto">${esc(b.tagline)}</span>` : ''}</header>
<div class="cv-main"><p class="cv-kicker">${esc(L.proposal)}</p><h1 class="cv-title" dir="auto">${esc(doc.title)}</h1>
<p class="cv-for"><span>${esc(L.preparedFor)}</span><strong dir="auto">${esc(doc.client.name)}</strong>${doc.client.contact ? `<em dir="auto">${esc(doc.client.contact)}</em>` : ''}</p></div>
<dl class="cv-meta">${meta}</dl>
<footer class="cv-by"><span>${esc(L.preparedBy)}</span><span dir="auto">${contactLines(b).map(esc).join('<br>')}</span></footer>
</div></section>`;
}

function glance(doc, M, L) {
  const headline = M.mode === 'options' ? `${L.from} ${M.money(headlineTotal(M))}` : M.money(headlineTotal(M));
  const cell = (k, v) => `<div><dt>${esc(k)}</dt><dd dir="auto">${esc(v)}</dd></div>`;
  return `<aside class="glance"><h3 class="sub-h">${esc(L.atAGlance)}</h3><dl>${[
    cell(L.preparedFor, doc.client.name),
    cell(L.date, formatDate(doc.date, M.locale)),
    doc.validUntil ? cell(L.validUntil, formatDate(doc.validUntil, M.locale)) : '',
    cell(L.investment, headline),
    doc.reference ? cell(L.reference, doc.reference) : '',
    M.mode === 'options' ? cell(L.options, String(M.options.length)) : '',
  ].join('')}</dl></aside>`;
}

function runHead(doc, L) {
  return `<header class="run-head"><span dir="auto">${esc(doc.business.name)}</span><span dir="auto">${esc(doc.title)}</span></header>`;
}
function runFoot(doc, L, n, total) {
  return `<footer class="run-foot"><span dir="auto">${esc(doc.reference || doc.client.name)}</span><span>${esc(L.page)} ${n} ${esc(L.of)} ${total}</span></footer>`;
}

/** Lines of body text that fit one page of this paper and theme. */
export function pageCapacity(theme, paper) {
  const k = paper.w / 210;
  const usable = paper.h - k * 18 - k * 16 - k * 8;
  const lineMm = theme.fs * 0.35278 * theme.lh * k * (theme.density || 1);
  return (usable / lineMm) * 0.9;
}

/** The pages of the full proposal as HTML strings, plus the page of every section. */
export function proposalPages(doc, theme, paper) {
  const L = labelsFor(doc.lang);
  const M = priceModel(doc);
  const sections = buildSections(doc, M, L);
  const { pages, starts } = paginate(sections, pageCapacity(theme, paper));
  const total = pages.length + 2;
  const out = [cover(doc, M, L)];
  const toc = sections.map((s, i) => `<li><a href="#sec-${s.id}"><span class="toc-n">${String(i + 1).padStart(2, '0')}</span><span class="toc-t" dir="auto">${esc(s.title)}</span><span class="toc-p">${starts[s.id]}</span></a></li>`).join('');
  out.push(`<section class="page toc-page" id="contents">${runHead(doc, L)}<div class="page-body"><h2 class="sec-h toc-h"><span class="sec-t">${esc(L.contents)}</span></h2><ol class="toc">${toc}</ol>${glance(doc, M, L)}</div>${runFoot(doc, L, 2, total)}</section>`);
  pages.forEach((pg, i) => {
    const body = pg.items.map((it) => (it.head
      ? `<h2 class="sec-h" id="sec-${it.head.id}"><span class="sec-n">${String(it.head.n).padStart(2, '0')}</span><span class="sec-t" dir="auto">${esc(it.head.title)}</span></h2>`
      : it.block.html)).join('\n');
    out.push(`<section class="page" data-page="${i + 3}">${runHead(doc, L)}<div class="page-body">${body}</div>${runFoot(doc, L, i + 3, total)}</section>`);
  });
  return { pages: out, starts, total, sections: sections.map((s) => s.id), M, L };
}

const docCss = (themes, paper, extra = '') => `${PAGE_CSS}\n${COMPONENT_CSS}\n${SUMMARY_CSS}\n${extra}\n${themeCss(themes)}`;

/** Render the full multi-page proposal. */
export function renderProposal(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const { pages } = proposalPages(doc, t, p);
  const body = `<div class="doc theme-${t.id}" style="${pageVars(p)}">\n${pages.join('\n')}\n</div>`;
  return shell({ doc, themes: [t], paper: p, body, webfonts, css: docCss([t], p), script: `<script>${FIT_SCRIPT}</script>` });
}

/** Render the one-page summary. */
export function renderSummary(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const L = labelsFor(doc.lang);
  const M = priceModel(doc);
  const body = `<div class="doc theme-${t.id}" style="${pageVars(p)}">\n${summaryPage(doc, M, L)}\n</div>`;
  return shell({ doc, themes: [t], paper: p, body, webfonts, css: docCss([t], p), script: `<script>${FIT_SCRIPT}</script>` });
}

/** Render the interactive web version. */
export function renderWeb(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const L = labelsFor(doc.lang);
  const M = priceModel(doc);
  const { html, script } = webBody(doc, M, L);
  const css = `${PAGE_CSS}\n${COMPONENT_CSS}\n${WEB_CSS}\n${themeCss([t], { web: true })}`;
  const body = `<div class="doc web theme-${t.id}">\n${html}\n</div>`;
  return shell({ doc, themes: [t], paper: p, body, webfonts, css, script, bodyClass: 'web-body' });
}

/** Render one format by name. */
export function renderFormat(format, doc, opts) {
  if (format === 'proposal') return renderProposal(doc, opts);
  if (format === 'summary') return renderSummary(doc, opts);
  if (format === 'web') return renderWeb(doc, opts);
  throw new Error(`unknown format "${format}"; use one of: ${FORMATS.join(', ')}`);
}

/** The same proposal in several themes side by side (cover and price page), to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const s = 0.34;
  const figs = list.map((t) => {
    const { pages, starts } = proposalPages(doc, t, p);
    const priceIdx = Math.max(2, (starts.investment || 3) - 1);
    const thumb = (html) => `<div class="thumb" style="--s:${s}">${html}</div>`;
    return `<figure class="preview"><div class="doc theme-${t.id}" style="${pageVars(p)}"><div class="preview-row">${thumb(pages[0])}${thumb(pages[priceIdx] || pages[pages.length - 1])}</div></div><figcaption>${esc(t.id)}<span>${esc(t.label)}: ${esc(t.mood)}</span></figcaption></figure>`;
  });
  const body = `<div class="preview-grid">\n${figs.join('\n')}\n</div>`;
  return shell({ doc, themes: list, paper: p, body, webfonts, css: docCss(list, p), script: `<script>${FIT_SCRIPT}</script>` });
}

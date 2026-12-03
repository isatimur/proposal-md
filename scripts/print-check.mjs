// Prove the print layout: render every example in every theme on every paper,
// print each to PDF in Chromium, and require that
//   - the PDF has exactly as many pages as the HTML has .page sheets,
//   - the summary prints on exactly one page,
//   - no page overflows, and no page text shrank below a readable size.
// Also loads each web version, and checks that the contents page numbers match
// the page each section really starts on.
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openCard, countPdfPages } from './load-playwright.mjs';
import { renderProposal, renderSummary, renderWeb } from '../skills/proposal-md/scripts/lib/render.mjs';
import { validate } from '../skills/proposal-md/scripts/lib/validate.mjs';
import { PAPER_IDS } from '../skills/proposal-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/proposal-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

// Below these the fit script has shrunk the text too far to read comfortably.
const MIN_SCALE = { proposal: 0.8, summary: 0.7 };

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
if (!examples.length) throw new Error('no examples/*.json to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      for (const [format, render] of [['proposal', renderProposal], ['summary', renderSummary]]) {
        const name = `${path.basename(file, '.json')}-${theme}-${paper}-${format}`;
        const html = path.join(outDir, `${name}.html`);
        writeFileSync(html, render(doc, { theme, paper }));
        await openCard(page, html);
        await page.emulateMedia({ media: 'print' });
        const info = await page.evaluate(() => ({
          fit: document.documentElement.dataset.fit,
          min: Number(document.documentElement.dataset.minscale),
          sheets: document.querySelectorAll('.page').length,
          // The contents page lists a page number per section; check each against the real page.
          toc: [...document.querySelectorAll('.toc a')].map((a) => {
            const target = document.querySelector(a.getAttribute('href'));
            const sheet = target?.closest('.page');
            return { want: Number(a.querySelector('.toc-p').textContent), got: sheet ? [...document.querySelectorAll('.page')].indexOf(sheet) + 1 : -1 };
          }),
        }));
        const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
        await page.emulateMedia({ media: 'screen' });
        const pages = countPdfPages(pdf);
        const expected = format === 'summary' ? 1 : info.sheets;
        const tocOk = info.toc.every((t) => t.want === t.got);
        const ok = pages === expected && info.sheets === expected && info.fit === 'ok' && info.min >= MIN_SCALE[format] && tocOk;
        total++;
        if (!ok) failures++;
        console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages}/${expected} pages, fit=${info.fit}, min scale=${info.min}${tocOk ? '' : ', contents page numbers are wrong'}`);
      }
    }
    const name = `${path.basename(file, '.json')}-${theme}-web`;
    const html = path.join(outDir, `${name}.html`);
    writeFileSync(html, renderWeb(doc, { theme }));
    await page.goto(`file://${html}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const web = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth - window.innerWidth, total: document.querySelector('[data-total]')?.textContent }));
    total++;
    const ok = web.overflow <= 0 && !!web.total;
    if (!ok) failures++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: total ${web.total}, overflow ${web.overflow}px`);
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts pass (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);

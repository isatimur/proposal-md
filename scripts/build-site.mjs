// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<format>.html  every example in its own theme, three formats
//   site/shots/<theme>-cover|price|summary.jpg  real pages, one example per theme
//   site/shots/web-<theme>.jpg             the web version, a screenshot after picking an option
//   site/sitemap.xml                       the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderFormat, FORMATS, proposalPages } from '../skills/proposal-md/scripts/lib/render.mjs';
import { validate } from '../skills/proposal-md/scripts/lib/validate.mjs';
import { THEME_IDS, THEMES } from '../skills/proposal-md/scripts/themes/index.mjs';
import { PAPERS } from '../skills/proposal-md/scripts/lib/papers.mjs';

const SITE_URL = 'https://isatimur.github.io/proposal-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
const byTheme = {};
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  byTheme[doc.theme] ??= { name, doc };
  for (const format of FORMATS) {
    const out = path.join(exDir, `${name}-${format}.html`);
    writeFileSync(out, renderFormat(format, doc, {}));
    pages.push({ out, name, format, doc });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1300 }, deviceScaleFactor: 1.6 });
  const shoot = async (el, file) => {
    await el.screenshot({ path: path.join(shotDir, file), type: 'jpeg', quality: 86 });
    console.log(`shot site/shots/${file}`);
  };
  for (const theme of THEME_IDS) {
    const { name, doc } = byTheme[theme];
    const { starts } = proposalPages(doc, THEMES[theme], PAPERS[doc.paper || 'a4']);
    await openCard(page, path.join(exDir, `${name}-proposal.html`));
    if ((await page.evaluate(() => document.documentElement.dataset.fit)) !== 'ok') throw new Error(`${name} proposal does not fit`);
    const sheets = await page.$$('.page');
    await shoot(sheets[0], `${theme}-cover.jpg`);
    await shoot(sheets[starts.investment - 1], `${theme}-price.jpg`);
    await shoot(sheets[2], `${theme}-body.jpg`);
    await openCard(page, path.join(exDir, `${name}-summary.html`));
    await shoot(await page.$('.page'), `${theme}-summary.jpg`);
  }
  const web = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1.4 });
  for (const theme of THEME_IDS) {
    const { name } = byTheme[theme];
    await web.goto(pathToFileURL(path.join(exDir, `${name}-web.html`)).href, { waitUntil: 'networkidle' });
    await web.evaluate(() => document.fonts.ready);
    await web.evaluate(() => document.querySelector('#sec-investment').scrollIntoView());
    await web.evaluate(() => window.scrollBy(0, -70));
    const last = await web.$$('.w-opt');
    if (last.length > 1) await last[last.length - 1].click();
    await web.screenshot({ path: path.join(shotDir, `web-${theme}.jpg`), type: 'jpeg', quality: 86 });
    console.log(`shot site/shots/web-${theme}.jpg`);
    await web.evaluate(() => window.scrollTo(0, 0));
    await web.screenshot({ path: path.join(shotDir, `web-${theme}-top.jpg`), type: 'jpeg', quality: 86 });
  }
  await browser.close();
}

// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/proposal-md/scripts/proposal-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'proposal-md.mjs');
const ENGINE = path.join(root, 'skills', 'proposal-md', 'scripts', 'proposal-md.mjs');
const example = path.join(root, 'examples', 'brand-refresh-studio.json');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'proposal-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};
const minimal = () => ({
  business: { name: 'T' }, client: { name: 'C' }, title: 'Job', date: '2026-01-05', summary: 'S',
  scope: { in: ['x'] }, pricing: { currency: 'USD', items: [{ description: 'w', unitPrice: 100 }] },
});

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.match(r.stdout, /--out-dir/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.equal(list.length, 5);
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /is valid/);
  const bad = minimal();
  bad.pricing.schedule = [{ label: 'a', percent: 60 }, { label: 'b', percent: 30 }];
  bad.theme = 'neon';
  const r = run(['validate', write('bad.json', bad)]);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /2 problems/);
  assert.match(r.stderr, /add up to 90/);
  assert.match(run(['validate', write('broken.json', '{ "title": ')]).stderr, /not valid JSON/);
  assert.match(run(['validate', 'missing.json']).stderr, /no such file/);
  assert.equal(run(['validate', write('bom.json', String.fromCharCode(0xfeff) + JSON.stringify(minimal()))]).status, 0);
});

test('render: the default is the multi-page proposal; theme and paper flags apply', () => {
  const out = path.join(tmp, 'out', 'p.html');
  const r = run(['render', example, '--theme', 'tech', '--paper', 'letter', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /proposal, theme tech, paper US Letter/);
  const html = fs.readFileSync(out, 'utf8');
  assert.match(html, /class="doc theme-tech"/);
  assert.match(html, /@page\{size:215.9mm 279.4mm/);
  assert.match(html, /class="page toc-page"/);
});

test('render --format summary and web; --format all writes three files into --out-dir', () => {
  const s = path.join(tmp, 's.html');
  assert.equal(run(['render', example, '--format', 'summary', '--out', s]).status, 0);
  assert.match(fs.readFileSync(s, 'utf8'), /class="page sum"/);
  const w = path.join(tmp, 'w.html');
  assert.equal(run(['render', example, '--format', 'web', '--out', w]).status, 0);
  assert.match(fs.readFileSync(w, 'utf8'), /name="option"/);
  const dir = path.join(tmp, 'all');
  const r = run(['render', example, '--format', 'all', '--out-dir', dir]);
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['brand-refresh-studio-proposal.html', 'brand-refresh-studio-summary.html', 'brand-refresh-studio-web.html']);
  assert.equal(run(['render', example, '--format', 'all', '--out', 'x.html']).status, 2);
  assert.equal(run(['render', example, '--format', 'pdf']).status, 2);
});

test('render defaults the output next to the input file and keeps the input', () => {
  const input = write('job.json', minimal());
  assert.equal(run(['render', input]).status, 0);
  assert.ok(fs.existsSync(path.join(tmp, 'job.html')));
  assert.equal(run(['render', input, '--format', 'web']).status, 0);
  assert.ok(fs.existsSync(path.join(tmp, 'job-web.html')));
  assert.ok(fs.existsSync(input));
});

test('preview renders three themes by default, or the ones you name', () => {
  const out = path.join(tmp, 'prev.html');
  assert.equal(run(['preview', example, '--out', out]).status, 0);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure/g) || []).length, 3);
  assert.equal(run(['preview', example, '--themes', 'studio,elegant', '--out', out]).status, 0);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure/g) || []).length, 2);
});

test('usage errors exit 2', () => {
  assert.equal(run(['bogus']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', example, '--theme', 'neon']).status, 2);
  assert.equal(run(['render', example, '--paper']).status, 2);
  assert.equal(run(['pdf']).status, 2);
});

test('pdf of a missing file exits 1 with a clear message', () => {
  const r = run(['pdf', 'nope.html']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no such file/);
});

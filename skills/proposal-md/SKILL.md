---
name: proposal-md
description: Turn a job description into a client proposal that is ready to send. Builds a multi-page print-ready proposal (cover, contents, scope, timeline, pricing with options and extras, payment schedule, acceptance), a one-page summary, and a web version where the client picks an option and the totals update. Use when the user wants a proposal, quote with options, statement of work, bid, or pitch for a client job.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/proposal-md/
  repository: https://github.com/isatimur/proposal-md
---

# proposal-md

Turn the user's description of a job into a client proposal. The output is plain HTML files. The user opens them, prints them or saves them as PDF, or sends the web version as a link.

Three outputs from one JSON file:

- **proposal**: multi-page and print-ready. Cover, contents with page numbers, summary, scope, deliverables, timeline, investment (an options comparison table when there are options), assumptions, terms, acceptance.
- **summary**: the whole proposal on one page.
- **web**: one page where the client picks an option and ticks extras. The totals and payment amounts update.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/proposal-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md. Keep the quotes. In a clone of the repository, `node cli/proposal-md.mjs` runs the same engine. Below, `ENGINE` stands for the full path to `scripts/proposal-md.mjs`.

## Rules

- **Never invent.** Use only the prices, dates, names, terms and facts the user gives. If a price, a payment split, a date or a term is missing, ask. Do not fill the gap.
- **Terms are the user's words.** Put legal or contract wording in `terms` only when the user wrote it or told you to use it. Do not draft clauses. The engine adds none.
- **No claims about the client or the work** that the user did not state: no stats, no testimonials, no guarantees.
- **Money is whole minor units.** 450 pounds is `45000`. The engine does all maths with integers. Do not compute totals yourself; the engine shows them.
- The payment schedule percentages must add up to 100. Validation fails otherwise.
- Keep the user's files. Do not overwrite or delete their notes or JSON.
- Write in the user's language. Set `lang` (en, pt, es, de and ar have translated headings) so fixed words and right-to-left pages match.

## Workflow

### 1. Collect the details

Ask in one message for what is missing:

- Who sends it (business name, contact details) and who gets it (client name, contact).
- The job: a short summary, the goals, what is in scope and what is not.
- Deliverables and timeline phases, if the user has them.
- Pricing: one fixed price as line items, or two to four options. Quantities, unit prices, extras, any discount, tax rates, and the payment stages with percentages.
- Assumptions, terms and an expiry date (`validUntil`) the user wants to state.
- Currency, language and paper (A4 or US Letter).

If the user says "no questions", take the defaults (theme `consultancy`, paper `a4`, no discount, no tax, no terms) and say which you took. Still ask for prices. Never guess a price.

### 2. Write the JSON

Write `proposal.json` next to the user's notes. Every field is in [references/schema.md](references/schema.md). A fixed price uses `pricing.items`. Packages use `pricing.options` (each with `items`, optional `includes` lines for the comparison table, one may be `recommended`) and optional `pricing.extras`.

### 3. Validate

```bash
node "ENGINE" validate proposal.json
```

Fix every error and run it again. Read the warnings.

### 4. Pick a theme

Skip this when the user named a theme. Otherwise render three themes side by side and ask the user to pick. All five are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview proposal.json --themes studio,consultancy,elegant --out proposal-previews.html
```

Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows.

### 5. Render

```bash
node "ENGINE" render proposal.json --theme consultancy --format all --out-dir proposal-out
```

This writes `proposal-<format>.html` for `proposal`, `summary` and `web`. For one output, use `--format proposal --out proposal.html`. To print: margins "None", "Background graphics" on, scale 100%.

`node "ENGINE" pdf proposal-out/proposal-proposal.html --out proposal.pdf` writes a PDF when Playwright is installed. Without it the command says so; tell the user to print from the browser.

Open the HTML and check: the cover, the contents page numbers, the comparison table and the totals. Look at the screenshots or pages yourself before you say it is done.

## Report back

Give the output paths, the theme, the paper, the totals the engine shows per option, and any warnings. Keep it short. List anything you left out because the user did not provide it.

## Troubleshooting

- **"percentages add up to 99.99".** Fix the schedule so the percentages sum to exactly 100.
- **Text looks small.** A page held too much and the text shrank to fit. Shorten the longest lists or text.
- **Fonts look plain offline.** Themes load Google Fonts. `--no-webfonts` skips the link on purpose.
- **An extra blank page prints.** Set margins to "None" and scale to 100%.

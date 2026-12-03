# proposal-md

[![CI](https://github.com/isatimur/proposal-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/proposal-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/proposal-md)](https://github.com/isatimur/proposal-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17181b)](https://isatimur.github.io/proposal-md/)

Describe the job, get a client proposal with scope, timeline and pricing that is ready to send.

![A proposal pricing page in the studio theme: three option cards and a comparison table](site/shots/studio-price.jpg)

proposal-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/proposal-md/

## What it does

- Turns a job description into one JSON file, and the JSON into three outputs: a multi-page proposal, a one-page summary, and a web page with an options selector.
- The proposal has a cover, contents with page numbers, scope, deliverables, timeline, pricing with an options comparison table, a payment schedule and an acceptance block. It prints on A4 or US Letter.
- The web page lets the client pick an option and tick extras. Totals and payment amounts update at once, with the same code as the printed sums.
- Never invents prices, legal terms or client facts. Terms appear only when you write them.
- Money is whole cents and pence. Discount, tax and payment stages follow stated rounding, and the payment percentages must add up to 100.
- Five themes, each with its own type and layout. All user text is escaped. Arabic, Hebrew, Persian and Urdu run right to left.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/proposal-md
/plugin install proposal-md@proposal-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/proposal-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/proposal-md render job.json --format all --out-dir out
```

## Ask your agent

> Write a proposal for a loft conversion for Mr and Mrs Okafor. Two options, rooflights or a rear dormer. VAT at 20 percent. Pay in four stages.

The skill will:

1. Ask for the details it does not have yet, including every price.
2. Write a JSON file and validate it.
3. Show three themes side by side, so you can pick one.
4. Render the proposal, the summary and the web page.

## Themes

| | |
| --- | --- |
| ![Design studio cover](site/shots/studio-cover.jpg) **studio**: cobalt, a yellow dot, a big friendly grotesque | ![Consultancy pricing page](site/shots/consultancy-price.jpg) **consultancy**: navy, serif headlines, a brass rule |
| ![Trades pricing page](site/shots/trades-price.jpg) **trades**: charcoal and safety yellow, heavy borders | ![Tech agency cover](site/shots/tech-cover.jpg) **tech**: near-black, mono labels, a mint glow |
| ![Event planner cover](site/shots/elegant-cover.jpg) **elegant**: a framed page, italic display type, hairlines | |

More in [skills/proposal-md/references/themes.md](skills/proposal-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/proposal-md.mjs <command>`.

```text
proposal-md validate <proposal.json>
proposal-md render   <proposal.json> [--format proposal|summary|web|all] [--theme studio|consultancy|trades|tech|elegant]
                     [--paper a4|letter] [--out file.html | --out-dir folder]
proposal-md preview  <proposal.json> [--themes a,b,c] [--out previews.html]
proposal-md pdf      <file.html> [--out file.pdf]    # only when Playwright is installed
proposal-md themes
```

The input format is in [skills/proposal-md/references/schema.md](skills/proposal-md/references/schema.md) and [schema/proposal-md.schema.json](schema/proposal-md.schema.json). The six examples in [examples/](examples/) are fictional; one is in Portuguese.

## Develop

```bash
npm test             # engine, money, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints to the right page count (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.

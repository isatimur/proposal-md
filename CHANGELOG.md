# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-03

First release.

### Added

- Agent skill `proposal-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a JSON file, validates it, shows theme previews and renders the outputs. It never invents prices, legal terms or client facts.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf` and `themes`.
- Three outputs: a multi-page proposal (cover, contents with page numbers, scope, deliverables, timeline, pricing, options comparison table, payment schedule, acceptance), a one-page summary, and a web version with an options selector that recalculates totals.
- Pricing in integer minor units: line items or two to four options with extras, discount, taxes and a payment schedule. Percentages in the schedule must add up to 100; the amounts add up to the total exactly.
- Five themes: `studio`, `consultancy`, `trades`, `tech` and `elegant`. A4 and US Letter.
- Translated headings for English, Portuguese, Spanish, German and Arabic. Right-to-left pages. All user text is escaped.
- Six fictional examples, one in Portuguese. Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/proposal-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/proposal-md/releases/tag/v0.1.0

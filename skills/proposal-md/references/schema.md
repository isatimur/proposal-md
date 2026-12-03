# Proposal JSON

The machine-readable schema is [schema.json](../schema.json). Money is whole minor units: 450.00 is `45000`.

## Top level

| Field | Required | Notes |
| --- | --- | --- |
| `business` | yes | `name` (required), `tagline`, `contact`, `email`, `phone`, `website`, `address` (use `\n` for lines), `registration` |
| `client` | yes | `name` (required), `contact`, `email`, `phone`, `address` |
| `title` | yes | Up to 120 characters |
| `date` | yes | `YYYY-MM-DD` |
| `validUntil` | no | `YYYY-MM-DD`. No date shows no expiry. |
| `reference` | no | For example `MP-2026-041` |
| `summary` | yes | Up to 1500 characters. A blank line starts a paragraph. |
| `goals` | no | Up to 8 short lines |
| `scope` | yes | `in` (1 to 14 lines, required) and `out` |
| `deliverables` | no | Up to 12 of `{ name, description }` |
| `timeline` | no | Up to 10 of `{ phase, duration, description, milestone }`. `duration` is free text. |
| `pricing` | yes | See below |
| `assumptions` | no | Up to 12 lines |
| `terms` | no | Up to 10 of `{ title, text }`. Only terms the user wrote. |
| `acceptance` | no | `{ text, signers: [{ party, name, role }] }`. Default signers are the business and the client. |
| `theme` | no | `studio`, `consultancy`, `trades`, `tech`, `elegant`. Default `consultancy`. |
| `paper` | no | `a4` (default) or `letter` |
| `lang` | no | BCP 47 tag. Headings are translated for en, pt, es, de, ar. Arabic, Hebrew, Persian and Urdu set right to left. |
| `locale` | no | Number and date format. Defaults to `lang`. |

## pricing

Give `currency` (ISO code, for example `EUR`) and exactly one of:

- `items`: one fixed price. Each item is `{ description, quantity, unit, unitPrice }`. `quantity` defaults to 1 and may have up to 3 decimals. `unitPrice` is an integer.
- `options`: two to four packages is typical (1 to 4 allowed). Each is `{ id, name, summary, recommended, includes, items }`. `id` is lower-case with hyphens. `includes` lines become rows of the comparison table. At most one option is `recommended`.

Optional:

- `extras`: `[{ id, name, description, price }]`. Not in any total in print. In the web version the client ticks them and the totals update.
- `discount`: `{ label, percent }` (up to 2 decimals) or `{ label, amount }`. One of the two.
- `taxes`: up to 3 of `{ label, rate }` (percent, up to 3 decimals). Each applies to the discounted subtotal.
- `schedule`: up to 8 of `{ label, percent, due }`. The percentages must add up to 100. Amounts are split with the largest-remainder method, so they add up to the total exactly.
- `note`: a line under the tables.

Rounding: line amounts, the discount and each tax round half up to a whole minor unit. Nothing uses floating-point money.

## Example

```json
{
  "business": { "name": "Test Studio", "email": "hi@example.com" },
  "client": { "name": "Example Client Ltd" },
  "title": "Website refresh",
  "date": "2026-12-01",
  "summary": "A refresh of the marketing site.",
  "scope": { "in": ["Four pages", "One round of changes"] },
  "pricing": {
    "currency": "GBP",
    "items": [{ "description": "Design and build", "quantity": 5, "unit": "days", "unitPrice": 60000 }],
    "taxes": [{ "label": "VAT", "rate": 20 }],
    "schedule": [{ "label": "On signing", "percent": 50 }, { "label": "On launch", "percent": 50 }]
  }
}
```

Full examples are in [examples/](https://github.com/isatimur/proposal-md/tree/main/examples).

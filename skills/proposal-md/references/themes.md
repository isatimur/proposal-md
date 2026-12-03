# Themes

Every theme has its own type, cover and component styling. Pick by the sender's trade, not by taste alone.

| id | Fits | Look |
| --- | --- | --- |
| `studio` | Design studios, creative freelancers, small brands | Cobalt cover with one yellow dot. Bricolage Grotesque headlines, Instrument Sans text, rounded cards, pill numbers. |
| `consultancy` | Consultants, advisers, finance and legal-adjacent work. The default. | Navy block cover, a brass rule. Newsreader serif headlines, IBM Plex Sans text, navy table headers. |
| `trades` | Builders, installers, repairs, anything with a site and a crew | Charcoal and safety yellow, hazard stripes, condensed capitals (Barlow Condensed), heavy square borders. |
| `tech` | Software and digital agencies | Near-black cover, faint grid, mint glow. Space Grotesk headlines, Geist text, JetBrains Mono labels, zebra tables. |
| `elegant` | Event, wedding and hospitality planners | Framed centred cover, italic Cormorant Garamond display, Jost text, emerald and champagne hairlines. |

Preview three side by side before you choose:

```bash
node "ENGINE" preview proposal.json --themes studio,consultancy,elegant --out previews.html
```

Fonts load from Google Fonts. Offline, each theme falls back to local fonts. Right-to-left and CJK text fall back to Noto families when the system has them.

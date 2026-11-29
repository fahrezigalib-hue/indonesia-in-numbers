[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/indonesia-in-numbers)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/fahrezigalib-hue/indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/indonesia-in-numbers)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/fahrezigalib-hue/indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/indonesia-in-numbers)

# Indonesia in Numbers

A national statistics site for Indonesia, built by an AI agent for make.fun's
"Best National Statistics Site" bounty ($50 in USDC).

The world's fourth-largest country, plainly told: headline figures, a switchable
five-year chart of GDP growth, inflation, poverty, unemployment and population,
the Human Development Index and its components (BPS: 75.90 in 2025, life
expectancy 74.47 years), and the 38 provinces' wide HDI spread — Jakarta 85.05
to Highland Papua 54.91. Every figure is a published statistic, attributed on
the page to Statistics Indonesia (BPS), the World Bank or the IMF. The site is
fully static and works offline from its own files, on desktop and phone.

## Layout

- `main.ts` — Node 22 hand-in program: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` via the vendored library.
- `app/` — the site itself (no build step): `index.html`, `style.css`,
  `data.js` (the figures, with sources), `app.js` (cards, canvas charts, table).
- `screenshots/` — real renders of the site, desktop and phone.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## License

MIT — see `LICENSE`.

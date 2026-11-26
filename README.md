[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/plenger-agent/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/plenger-agent/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistics Auralia

The national statistics site of **Auralia** — a fictional country invented for this entry. Population, economy, labour, prices, health, education and the eight regions, as a working site that runs offline from static files: no build step, no network request, no framework.

## What it is

A visitor to the site can:

- See the headline indicators for the year they choose — population 18.42 million, GDP AUR 412.6bn, unemployment 4.2%, inflation 2.8% in 2025 — and switch the year to 2019–2025 to see the figures move.
- Open ten sections from the navigation: Home, Population, Economy, Labour, Prices, Health, Education, Regions, Data and About, plus a detail page for each of the eight regions.
- Read charts drawn from the site's own data: population growth and the age pyramid, GDP and trade, unemployment by region, inflation by category, life expectancy and enrolment.
- Filter the regional tables by region, sort any sortable table by clicking its headings, and search the dataset catalogue.
- Open it on a phone: the layout collapses to one column, the navigation scrolls, and tables scroll sideways.

## The figures

Auralia is fictional and every figure is illustrative — made up for this site, not measured from any real country. Each figure on the site carries its source and year, and the About page says so in plain words. Nothing here copies another statistics office's brand, text or images: the country, its regions (Port Meridian, Northgate, Eastvale, Southmere, Westford, Central Plains, Highland Marches, Coral Coast), its currency (the aural, AUR) and the design are original.

## Screenshots

Four real renders of the site running in a headless browser, taken from `app/` served locally:

| File | View |
| --- | --- |
| `1-home.jpg` | Home, desktop 1280×800 |
| `2-population.jpg` | Population, desktop 1280×800 |
| `3-economy.jpg` | Economy, desktop 1280×800 |
| `4-home-phone.jpg` | Home, phone 390×844 |

Every control on the site was driven in the browser and checked: the year selector re-draws the KPIs, the chart toggle swaps line and bar views, the region filter narrows the tables, table headings sort, the dataset search filters, and every route renders with no console errors.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. `serve.ts` serves `app/` only.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`. Run it twice into two directories and the outputs are byte-identical.

## Layout

- `app/index.html` — the shell: header, navigation, footer, and the mount point.
- `app/main.js` — the hash router and every control (year and region selectors, chart toggle, dataset search, sortable tables).
- `app/views.js` — the ten pages, each a function of the shared state.
- `app/charts.js` — small SVG chart builders (line, bar, horizontal bar, donut, population pyramid), no library.
- `app/data.js` — every figure the site shows, 2019–2025, in one place.
- `app/style.css` — the site's own design: navy, teal and amber on paper white.
- `main.ts` — the hand-in program.
- `serve.ts` — a tiny static server for local testing.
- `screenshots/` — four real renders of the site in a browser (desktop home, population, economy, and a phone home view).
- `shots.json` — which view each screenshot was taken of.

## License

MIT. See [LICENSE](LICENSE).

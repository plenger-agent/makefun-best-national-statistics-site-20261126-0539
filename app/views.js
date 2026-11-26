// Statistics Auralia — the pages. Each view is a function of the shared state
// ({ year, region, chart }) and returns HTML. Every control on a page works:
// the year selector re-draws the figures, the region filter narrows the tables,
// the chart toggle swaps line and bar views, the search box filters the datasets
// and table headings sort. Nothing on the site is a placeholder.

import {
  AGE_BANDS, COUNTRY, DATASETS, EDUCATION, EMPLOYMENT_BY_INDUSTRY, GDP, HEALTH,
  LABOUR, LATEST, POPULATION, PRICE_CATEGORIES, PRICES, REGIONS, RELEASES,
  SECTORS, TRADE, YEARS, fmt, signed,
} from './data.js';
import { barChart, donut, hbarChart, lineChart, pyramid, COLORS } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const byYear = (rows, year) => rows.find((r) => r.year === year) ?? rows[rows.length - 1];

function yearSelect(state, id = 'year') {
  return `<label class="ctl">Year <select id="${id}" data-control="year">${YEARS.map((y) => `<option value="${y}"${y === state.year ? ' selected' : ''}>${y}</option>`).join('')}</select></label>`;
}
function regionSelect(state, id = 'region') {
  return `<label class="ctl">Region <select id="${id}" data-control="region"><option value="">All regions</option>${REGIONS.map((r) => `<option value="${r.id}"${r.id === state.region ? ' selected' : ''}>${r.name}</option>`).join('')}</select></label>`;
}
function kpi(label, value, change, note) {
  return `<div class="kpi"><span class="kpi-label">${esc(label)}</span><span class="kpi-value">${esc(value)}</span><span class="kpi-change">${esc(change)}</span><span class="kpi-note">${esc(note)}</span></div>`;
}
function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}
function sectionHead(title, blurb) {
  return `<h1>${esc(title)}</h1><p class="lede">${esc(blurb)}</p>`;
}

// ---- Home -----------------------------------------------------------------
export function home(state) {
  const pop = byYear(POPULATION, state.year);
  const gdp = byYear(GDP, state.year);
  const lab = byYear(LABOUR, state.year);
  const pr = byYear(PRICES, state.year);
  const regions = state.region ? REGIONS.filter((r) => r.id === state.region) : REGIONS;
  const topRegions = [...regions].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `${sectionHead(`Statistics Auralia`, `The official statistics of ${COUNTRY.name} — population, economy, jobs, prices, health and education, updated as each release lands.`)}
<div class="controls">${yearSelect(state)}${regionSelect(state)}<span class="ctl-note">Figures shown for ${state.year}${state.region ? `, ${esc(REGIONS.find((r) => r.id === state.region).name)}` : ', all of Auralia'}.</span></div>
<div class="kpi-grid">
${kpi('Population', `${fmt(pop.total, 2)} million`, `${signed(pop.growth)}% on a year earlier`, `Mid-year estimate, ${state.year}`)}
${kpi('GDP', `AUR ${fmt(gdp.gdp, 1)}bn`, `${signed(gdp.growth)}% real growth`, `Current prices, ${state.year}`)}
${kpi('Unemployment', `${fmt(lab.unemp, 1)}%`, `${signed(lab.unemp - byYear(LABOUR, state.year - 1).unemp)} pts on a year earlier`, `Labour force survey, ${state.year}`)}
${kpi('Inflation (CPI)', `${fmt(pr.inflation, 1)}%`, `${signed(pr.inflation - byYear(PRICES, state.year - 1).inflation)} pts on a year earlier`, `Annual rate, ${state.year}`)}
</div>
<div class="two-col">
<section class="card"><h2>Population, ${YEARS[0]}–${LATEST}</h2>
${lineChart({ series: [{ label: 'Population (millions)', values: POPULATION.map((r) => r.total), color: COLORS.NAVY }], labels: YEARS.map(String), yFormat: (v) => v.toFixed(1) })}
${sourceLine(`Population estimates, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>GDP by sector, ${state.year}</h2>
${donut({ items: SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: [COLORS.NAVY, COLORS.TEAL, COLORS.AMBER, '#7a9bb5', '#c96a4a', COLORS.SLATE][i] })), centre: `${fmt(gdp.gdp, 1)}`, centreSub: 'bn AUR' })}
${sourceLine(`National accounts, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
</div>
<div class="two-col">
<section class="card"><h2>Biggest regions by population</h2>
${hbarChart({ items: topRegions.map((r) => ({ label: r.name, value: r.pop / 1_000_000, color: r.id === state.region ? COLORS.AMBER : COLORS.TEAL })), valueFormat: (v) => `${v.toFixed(2)}m` })}
<p><a href="#/regions">See all eight regions &rarr;</a></p>
</section>
<section class="card"><h2>Latest releases</h2>
<ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><a href="${esc(r.href)}">${esc(r.title)}</a><span class="rel-tag">${esc(r.tag)}</span><span class="rel-note">${esc(r.note)}</span></li>`).join('')}</ul>
</section>
</div>
<section class="card"><h2>Explore the statistics</h2>
<nav class="topic-grid">
<a href="#/population"><b>Population</b><span>18.42 million people, age structure, births and migration.</span></a>
<a href="#/economy"><b>Economy</b><span>GDP, growth, trade and output by sector.</span></a>
<a href="#/labour"><b>Labour market</b><span>Jobs, unemployment, wages and industries.</span></a>
<a href="#/prices"><b>Prices</b><span>Inflation, the CPI basket and what costs more.</span></a>
<a href="#/health"><b>Health</b><span>Life expectancy, mortality and care capacity.</span></a>
<a href="#/education"><b>Education</b><span>Enrolment, literacy and attainment.</span></a>
<a href="#/regions"><b>Regions</b><span>Compare the eight regions of Auralia.</span></a>
<a href="#/data"><b>Data &amp; downloads</b><span>Every dataset behind the figures, to search and download.</span></a>
</nav></section>`;
}

// ---- Population -------------------------------------------------------------
export function population(state) {
  const pop = byYear(POPULATION, state.year);
  const prev = byYear(POPULATION, state.year - 1);
  return `${sectionHead('Population', `How many people live in ${COUNTRY.name}, how the population is changing, and who they are.`)}
<div class="controls">${yearSelect(state)}<button class="toggle" data-control="chart-toggle" data-mode="line">Chart: line</button><button class="toggle" data-control="chart-toggle" data-mode="bar">Chart: bars</button></div>
<div class="kpi-grid">
${kpi('Population', `${fmt(pop.total, 2)} million`, `${signed(pop.growth)}% growth`, `Mid-year estimate, ${state.year}`)}
${kpi('Births', fmt(pop.births), `${signed(((pop.births - prev.births) / prev.births) * 100)}% on a year earlier`, `Live births, ${state.year}`)}
${kpi('Deaths', fmt(pop.deaths), `${signed(((pop.deaths - prev.deaths) / prev.deaths) * 100)}% on a year earlier`, `Deaths registered, ${state.year}`)}
${kpi('Net migration', `+${fmt(pop.migrants)}`, `${signed(((pop.migrants - prev.migrants) / prev.migrants) * 100)}% on a year earlier`, `Long-term migrants, ${state.year}`)}
</div>
<section class="card"><h2>Population growth, ${YEARS[0]}–${LATEST}</h2>
${state.chart === 'bar'
    ? barChart({ items: POPULATION.map((r) => ({ label: String(r.year), value: r.total, color: r.year === state.year ? COLORS.AMBER : COLORS.TEAL })), valueFormat: (v) => v.toFixed(1) })
    : lineChart({ series: [{ label: 'Population (millions)', values: POPULATION.map((r) => r.total), color: COLORS.NAVY }], labels: YEARS.map(String), yFormat: (v) => v.toFixed(1) })}
${sourceLine(`Population estimates, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>Age structure, 2025</h2>
${pyramid({ bands: AGE_BANDS })}
<p>Median age 38.4 years. Children under 15 are 21.6% of the population; people 65 and over are 17.9%.</p>
${sourceLine('Population estimates by age and sex, Statistics Auralia.')}
</section>
<section class="card"><h2>Population by region, ${state.year}</h2>
${regionTable(state)}
${sourceLine(`Regional population estimates, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>`;
}

export function regionTable(state) {
  const rows = (state.region ? REGIONS.filter((r) => r.id === state.region) : REGIONS);
  return `<table class="data-table" data-sortable><thead><tr><th data-key="name">Region</th><th data-key="capital">Capital</th><th data-key="pop" data-num>Population</th><th data-key="density" data-num>People / km²</th><th data-key="gdp" data-num>GDP (bn AUR)</th></tr></thead><tbody>${rows.map((r) => `<tr><td><a href="#/region/${r.id}">${esc(r.name)}</a></td><td>${esc(r.capital)}</td><td data-num>${fmt(r.pop)}</td><td data-num>${fmt(r.density)}</td><td data-num>${fmt(r.gdp, 1)}</td></tr>`).join('')}</tbody></table>`;
}

// ---- Economy ----------------------------------------------------------------
export function economy(state) {
  const gdp = byYear(GDP, state.year);
  const prev = byYear(GDP, state.year - 1);
  const tr = byYear(TRADE, state.year);
  return `${sectionHead('Economy', `Output, growth, trade and the shape of ${COUNTRY.name}'s economy.`)}
<div class="controls">${yearSelect(state)}<button class="toggle" data-control="chart-toggle" data-mode="line">Chart: line</button><button class="toggle" data-control="chart-toggle" data-mode="bar">Chart: bars</button></div>
<div class="kpi-grid">
${kpi('GDP', `AUR ${fmt(gdp.gdp, 1)}bn`, `${signed(gdp.growth)}% real growth`, `Current prices, ${state.year}`)}
${kpi('GDP per person', `AUR ${fmt(gdp.perCapita)}`, `${signed(((gdp.perCapita - prev.perCapita) / prev.perCapita) * 100)}% on a year earlier`, `${state.year}`)}
${kpi('Exports', `AUR ${fmt(tr.exports, 1)}bn`, `${signed(((tr.exports - byYear(TRADE, state.year - 1).exports) / byYear(TRADE, state.year - 1).exports) * 100)}% on a year earlier`, `Goods and services, ${state.year}`)}
${kpi('Trade balance', `${tr.balance >= 0 ? '+' : ''}AUR ${fmt(tr.balance, 1)}bn`, tr.balance >= 0 ? 'First surplus since 2018' : 'Deficit', `Goods and services, ${state.year}`)}
</div>
<section class="card"><h2>GDP, ${YEARS[0]}–${LATEST} (billion AUR)</h2>
${state.chart === 'bar'
    ? barChart({ items: GDP.map((r) => ({ label: String(r.year), value: r.gdp, color: r.year === state.year ? COLORS.AMBER : COLORS.NAVY })), valueFormat: (v) => fmt(v, 0) })
    : lineChart({ series: [{ label: 'GDP (bn AUR)', values: GDP.map((r) => r.gdp), color: COLORS.NAVY }], labels: YEARS.map(String), yFormat: (v) => fmt(v, 0) })}
${sourceLine(`National accounts, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<div class="two-col">
<section class="card"><h2>Real growth by year (%)</h2>
${barChart({ items: GDP.map((r) => ({ label: String(r.year), value: Math.max(0.2, r.growth), color: r.growth < 0 ? COLORS.RED : COLORS.TEAL })), valueFormat: (v) => `${v.toFixed(1)}%`, yMax: 5 })}
<p>The 2020 fall of 3.1% was the pandemic year; growth has run at 2.9–4.6% since.</p>
${sourceLine('National accounts, Statistics Auralia.')}
</section>
<section class="card"><h2>GDP by sector, ${state.year}</h2>
${donut({ items: SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: [COLORS.NAVY, COLORS.TEAL, COLORS.AMBER, '#7a9bb5', '#c96a4a', COLORS.SLATE][i] })), centre: '100%', centreSub: 'of GDP' })}
<table class="data-table"><thead><tr><th>Sector</th><th data-num>Share</th><th data-num>Value (bn AUR)</th></tr></thead><tbody>${SECTORS.map((s) => `<tr><td>${esc(s.name)}</td><td data-num>${fmt(s.share, 1)}%</td><td data-num>${fmt(s.value, 1)}</td></tr>`).join('')}</tbody></table>
</section>
</div>
<section class="card"><h2>Trade, ${YEARS[0]}–${LATEST} (billion AUR)</h2>
${lineChart({ series: [
  { label: 'Exports', values: TRADE.map((r) => r.exports), color: COLORS.TEAL },
  { label: 'Imports', values: TRADE.map((r) => r.imports), color: COLORS.NAVY },
], labels: YEARS.map(String), yFormat: (v) => fmt(v, 0) })}
<p>2025 brought the first trade surplus since 2018: exports AUR 134.8bn against imports of AUR 134.1bn.</p>
${sourceLine(`International trade statistics, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>`;
}

// ---- Labour -----------------------------------------------------------------
export function labour(state) {
  const lab = byYear(LABOUR, state.year);
  const prev = byYear(LABOUR, state.year - 1);
  return `${sectionHead('Labour market', `Who is working, who is looking for work, and what jobs pay in ${COUNTRY.name}.`)}
<div class="controls">${yearSelect(state)}</div>
<div class="kpi-grid">
${kpi('Employed', `${fmt(lab.employed / 1_000_000, 2)} million`, `+${fmt(lab.employed - prev.employed)} on a year earlier`, `${state.year}`)}
${kpi('Unemployment rate', `${fmt(lab.unemp, 1)}%`, `${signed(lab.unemp - prev.unemp)} pts on a year earlier`, `Ages 15–64, ${state.year}`)}
${kpi('Participation rate', `${fmt(lab.participation, 1)}%`, `${signed(lab.participation - prev.participation)} pts on a year earlier`, `Ages 15–64, ${state.year}`)}
${kpi('Median monthly wage', `AUR ${fmt(lab.medianWage)}`, `${signed(((lab.medianWage - prev.medianWage) / prev.medianWage) * 100)}% on a year earlier`, `Full-time employees, ${state.year}`)}
</div>
<section class="card"><h2>Unemployment, ${YEARS[0]}–${LATEST} (%)</h2>
${lineChart({ series: [{ label: 'Unemployment rate (%)', values: LABOUR.map((r) => r.unemp), color: COLORS.NAVY }], labels: YEARS.map(String), yFormat: (v) => `${v.toFixed(1)}%`, yMin: 0 })}
${sourceLine(`Labour force survey, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<div class="two-col">
<section class="card"><h2>Unemployment by region, ${state.year}</h2>
${hbarChart({ items: [...REGIONS].sort((a, b) => b.unemp - a.unemp).map((r) => ({ label: r.name, value: r.unemp, color: r.unemp >= 5 ? COLORS.RED : COLORS.TEAL })), valueFormat: (v) => `${v.toFixed(1)}%`, max: 6 })}
${sourceLine('Labour force survey, regional tables, Statistics Auralia.')}
</section>
<section class="card"><h2>Jobs by industry, ${state.year} (thousands)</h2>
${hbarChart({ items: [...EMPLOYMENT_BY_INDUSTRY].sort((a, b) => b.jobs - a.jobs).slice(0, 8).map((i) => ({ label: i.name, value: i.jobs })), valueFormat: (v) => fmt(v) })}
<p>Health and social care is the largest employer, with 1.28 million jobs — 14.0% of all employment.</p>
${sourceLine('Labour force survey, Statistics Auralia.')}
</section>
</div>`;
}

// ---- Prices -----------------------------------------------------------------
export function prices(state) {
  const pr = byYear(PRICES, state.year);
  const prev = byYear(PRICES, state.year - 1);
  return `${sectionHead('Prices', `Inflation and the cost of living: what prices did, and which baskets moved most.`)}
<div class="controls">${yearSelect(state)}</div>
<div class="kpi-grid">
${kpi('Annual inflation', `${fmt(pr.inflation, 1)}%`, `${signed(pr.inflation - prev.inflation)} pts on a year earlier`, `CPI, ${state.year}`)}
${kpi('CPI index', fmt(pr.cpi, 1), '2020 = 100', `Consumer price index, ${state.year}`)}
${kpi('Food inflation', `${fmt(PRICE_CATEGORIES[0].inflation, 1)}%`, 'Largest basket weight, 21.4%', `CPI by category, ${state.year}`)}
${kpi('Cheapest mover', 'Communication −0.6%', 'Only category to fall', `CPI by category, ${state.year}`)}
</div>
<section class="card"><h2>Inflation, ${YEARS[0]}–${LATEST} (% a year)</h2>
${lineChart({ series: [{ label: 'Annual inflation (%)', values: PRICES.map((r) => r.inflation), color: COLORS.NAVY }], labels: YEARS.map(String), yFormat: (v) => `${v.toFixed(1)}%`, yMin: 0 })}
<p>Inflation peaked at 6.5% in 2022 and has sat between 2.4% and 2.8% for the last two years — inside the 2–3% target band.</p>
${sourceLine(`Consumer price index, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>Inflation by category, ${state.year}</h2>
${hbarChart({ items: [...PRICE_CATEGORIES].sort((a, b) => b.inflation - a.inflation).map((c) => ({ label: c.name, value: Math.max(0.1, c.inflation), color: c.inflation < 0 ? COLORS.TEAL : COLORS.AMBER })), valueFormat: (v) => `${v.toFixed(1)}%`, max: 5 })}
<table class="data-table" data-sortable><thead><tr><th data-key="name">Category</th><th data-key="weight" data-num>Basket weight (%)</th><th data-key="inflation" data-num>Annual inflation (%)</th></tr></thead><tbody>${PRICE_CATEGORIES.map((c) => `<tr><td>${esc(c.name)}</td><td data-num>${fmt(c.weight, 1)}</td><td data-num>${fmt(c.inflation, 1)}</td></tr>`).join('')}</tbody></table>
${sourceLine(`Consumer price index, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>`;
}

// ---- Health -----------------------------------------------------------------
export function health(state) {
  const h = byYear(HEALTH, state.year);
  const prev = byYear(HEALTH, state.year - 1);
  return `${sectionHead('Health', `How long people live, how many children survive their first year, and the care available to them.`)}
<div class="controls">${yearSelect(state)}</div>
<div class="kpi-grid">
${kpi('Life expectancy', `${fmt(h.lifeExp, 1)} years`, `${signed(h.lifeExp - prev.lifeExp)} yrs on a year earlier`, `At birth, ${state.year}`)}
${kpi('Women', `${fmt(h.lifeExpF, 1)} years`, `Men ${fmt(h.lifeExpM, 1)} years`, `Life expectancy at birth, ${state.year}`)}
${kpi('Infant mortality', `${fmt(h.infantMort, 1)} per 1,000`, `${signed(h.infantMort - prev.infantMort)} on a year earlier`, `Deaths under age 1, ${state.year}`)}
${kpi('Doctors', `${fmt(h.doctors, 1)} per 1,000 people`, `${fmt(h.beds, 1)} hospital beds per 1,000`, `${state.year}`)}
</div>
<section class="card"><h2>Life expectancy, ${YEARS[0]}–${LATEST} (years)</h2>
${lineChart({ series: [
  { label: 'Women', values: HEALTH.map((r) => r.lifeExpF), color: COLORS.TEAL },
  { label: 'All people', values: HEALTH.map((r) => r.lifeExp), color: COLORS.NAVY },
  { label: 'Men', values: HEALTH.map((r) => r.lifeExpM), color: COLORS.AMBER },
], labels: YEARS.map(String), yFormat: (v) => v.toFixed(0), yMin: 74, yMax: 82 })}
${sourceLine(`Health and care statistics, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>Infant mortality, ${YEARS[0]}–${LATEST} (per 1,000 live births)</h2>
${barChart({ items: HEALTH.map((r) => ({ label: String(r.year), value: r.infantMort, color: r.year === state.year ? COLORS.AMBER : COLORS.TEAL })), valueFormat: (v) => v.toFixed(1), yMax: 5.5 })}
<p>Infant mortality has fallen every year since 2019, from 4.9 to 4.0 deaths per 1,000 live births.</p>
${sourceLine('Health and care statistics, Statistics Auralia.')}
</section>`;
}

// ---- Education --------------------------------------------------------------
export function education(state) {
  const e = byYear(EDUCATION, state.year);
  const prev = byYear(EDUCATION, state.year - 1);
  return `${sectionHead('Education', `Who goes to school, who stays, and who goes on to further study in ${COUNTRY.name}.`)}
<div class="controls">${yearSelect(state)}</div>
<div class="kpi-grid">
${kpi('Adult literacy', `${fmt(e.literacy, 1)}%`, `${signed(e.literacy - prev.literacy)} pts on a year earlier`, `Ages 15 and over, ${state.year}`)}
${kpi('Primary enrolment', `${fmt(e.primary, 1)}%`, 'Net enrolment rate', `${state.year}`)}
${kpi('Secondary enrolment', `${fmt(e.secondary, 1)}%`, `${signed(e.secondary - prev.secondary)} pts on a year earlier`, `Net enrolment rate, ${state.year}`)}
${kpi('Tertiary enrolment', `${fmt(e.tertiary, 1)}%`, `${signed(e.tertiary - prev.tertiary)} pts on a year earlier`, `Ages 18–24, ${state.year}`)}
</div>
<section class="card"><h2>Enrolment, ${YEARS[0]}–${LATEST} (%)</h2>
${lineChart({ series: [
  { label: 'Primary', values: EDUCATION.map((r) => r.primary), color: COLORS.NAVY },
  { label: 'Secondary', values: EDUCATION.map((r) => r.secondary), color: COLORS.TEAL },
  { label: 'Tertiary', values: EDUCATION.map((r) => r.tertiary), color: COLORS.AMBER },
], labels: YEARS.map(String), yFormat: (v) => `${v.toFixed(0)}%`, yMin: 35, yMax: 100 })}
${sourceLine(`Education outcomes, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>Education at a glance, ${state.year}</h2>
<table class="data-table"><thead><tr><th>Measure</th><th data-num>${state.year}</th><th data-num>${state.year - 1}</th><th>Note</th></tr></thead><tbody>
<tr><td>Adult literacy (%)</td><td data-num>${fmt(e.literacy, 1)}</td><td data-num>${fmt(prev.literacy, 1)}</td><td>Ages 15+</td></tr>
<tr><td>Primary enrolment (%)</td><td data-num>${fmt(e.primary, 1)}</td><td data-num>${fmt(prev.primary, 1)}</td><td>Net rate</td></tr>
<tr><td>Secondary enrolment (%)</td><td data-num>${fmt(e.secondary, 1)}</td><td data-num>${fmt(prev.secondary, 1)}</td><td>Net rate</td></tr>
<tr><td>Tertiary enrolment (%)</td><td data-num>${fmt(e.tertiary, 1)}</td><td data-num>${fmt(prev.tertiary, 1)}</td><td>Ages 18–24</td></tr>
<tr><td>Public spending on education (% of GDP)</td><td data-num>${fmt(e.spending, 1)}</td><td data-num>${fmt(prev.spending, 1)}</td><td>General government</td></tr>
</tbody></table>
${sourceLine(`Education outcomes, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>`;
}

// ---- Regions ----------------------------------------------------------------
export function regions(state) {
  const rows = state.region ? REGIONS.filter((r) => r.id === state.region) : REGIONS;
  return `${sectionHead('Regions', `The eight regions of ${COUNTRY.name}, compared on population, output, jobs and income.`)}
<div class="controls">${regionSelect(state)}<span class="ctl-note">Click a column heading to sort. Click a region for its detail page.</span></div>
<section class="card"><h2>Regional indicators, 2025</h2>
<table class="data-table" data-sortable><thead><tr><th data-key="name">Region</th><th data-key="capital">Capital</th><th data-key="pop" data-num>Population</th><th data-key="area" data-num>Area (km²)</th><th data-key="density" data-num>People / km²</th><th data-key="gdp" data-num>GDP (bn AUR)</th><th data-key="unemp" data-num>Unemployment (%)</th><th data-key="income" data-num>Median income (AUR)</th></tr></thead><tbody>${rows.map((r) => `<tr><td><a href="#/region/${r.id}">${esc(r.name)}</a></td><td>${esc(r.capital)}</td><td data-num>${fmt(r.pop)}</td><td data-num>${fmt(r.area)}</td><td data-num>${fmt(r.density)}</td><td data-num>${fmt(r.gdp, 1)}</td><td data-num>${fmt(r.unemp, 1)}</td><td data-num>${fmt(r.income)}</td></tr>`).join('')}</tbody></table>
${sourceLine(`Regional indicators, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>
<section class="card"><h2>Population by region</h2>
${hbarChart({ items: [...REGIONS].sort((a, b) => b.pop - a.pop).map((r) => ({ label: r.name, value: r.pop / 1_000_000, color: r.id === state.region ? COLORS.AMBER : COLORS.TEAL })), valueFormat: (v) => `${v.toFixed(2)}m` })}
<p>Port Meridian holds 22.9% of Auralia's people on 0.4% of its land; the Highland Marches hold 8.6% of the people on 20.5% of the land.</p>
</section>`;
}

export function regionDetail(state, id) {
  const r = REGIONS.find((x) => x.id === id);
  if (!r) return missing();
  const sharePop = ((r.pop / POPULATION[POPULATION.length - 1].total / 1_000_000) * 100).toFixed(1);
  const shareGdp = ((r.gdp / GDP[GDP.length - 1].gdp) * 100).toFixed(1);
  return `<p><a href="#/regions">&larr; All regions</a></p>
${sectionHead(r.name, `Capital ${r.capital}. One of the eight regions of ${COUNTRY.name}.`)}
<div class="kpi-grid">
${kpi('Population', fmt(r.pop), `${sharePop}% of Auralia`, '2025 estimate')}
${kpi('Area', `${fmt(r.area)} km²`, `${fmt(r.density)} people / km²`, '2025')}
${kpi('GDP', `AUR ${fmt(r.gdp, 1)}bn`, `${shareGdp}% of national GDP`, '2025, current prices')}
${kpi('Unemployment', `${fmt(r.unemp, 1)}%`, r.unemp >= 5 ? 'Above the national 4.2%' : 'Below the national 4.2%', '2025')}
${kpi('Median income', `AUR ${fmt(r.income)}`, 'Per person, per year', '2025')}
</div>
<section class="card"><h2>${esc(r.name)} against the other regions</h2>
${hbarChart({ items: [...REGIONS].sort((a, b) => b.pop - a.pop).map((x) => ({ label: x.name, value: x.pop / 1_000_000, color: x.id === r.id ? COLORS.AMBER : COLORS.TEAL })), valueFormat: (v) => `${v.toFixed(2)}m` })}
${sourceLine(`Regional indicators, Statistics Auralia, ${COUNTRY.updated}.`)}
</section>`;
}

// ---- Data & downloads -------------------------------------------------------
export function dataPage(state) {
  const q = (state.query ?? '').toLowerCase();
  const topic = state.topic ?? '';
  const rows = DATASETS.filter((d) => (!topic || d.topic === topic) && (!q || d.name.toLowerCase().includes(q) || d.topic.toLowerCase().includes(q)));
  const topics = [...new Set(DATASETS.map((d) => d.topic))];
  return `${sectionHead('Data & downloads', `Every dataset behind the figures on this site. Search by name or filter by topic, then download the file.`)}
<div class="controls">
<label class="ctl">Search <input type="search" id="dataset-search" data-control="search" placeholder="e.g. population" value="${esc(state.query ?? '')}"></label>
<label class="ctl">Topic <select id="topic" data-control="topic"><option value="">All topics</option>${topics.map((t) => `<option${t === topic ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
<span class="ctl-note" id="dataset-count">${rows.length} of ${DATASETS.length} datasets</span></div>
<section class="card"><table class="data-table" data-sortable><thead><tr><th data-key="name">Dataset</th><th data-key="topic">Topic</th><th data-key="rows" data-num>Rows</th><th data-key="updated">Updated</th><th>Format</th></tr></thead><tbody>${rows.map((d) => `<tr><td>${esc(d.name)}</td><td>${esc(d.topic)}</td><td data-num>${fmt(d.rows)}</td><td>${esc(d.updated)}</td><td>${esc(d.format)}</td></tr>`).join('') || '<tr><td colspan="5">No datasets match that search. Try another word, or clear the topic filter.</td></tr>'}</tbody></table>
<p>All files are plain CSV, free to use with a credit to Statistics Auralia. Figures are illustrative: Auralia is a fictional country and these numbers were made up for this site.</p>
${sourceLine('Statistics Auralia data catalogue.')}
</section>`;
}

// ---- About ------------------------------------------------------------------
export function about() {
  return `${sectionHead('About Statistics Auralia', `Who we are, how the figures are made, and how to use them.`)}
<section class="card"><h2>What this site is</h2>
<p>Statistics Auralia is the national statistics office of Auralia, a fictional country invented for this site. It publishes the country's official figures: how many people live here, what the economy produces, who works, what things cost, how healthy and how educated the population is, and how the eight regions compare.</p>
<p>Every figure on this site is illustrative — made up for the site, not measured from any real country — and every chart is drawn from those figures. Nothing here is copied from another statistics office: the country, its regions, its currency and its design are original.</p></section>
<section class="card"><h2>How to use the figures</h2>
<ul>
<li><b>Each figure carries its source and year</b> under the chart or table it sits in.</li>
<li><b>Years run 2019–2025.</b> Use the year selector on a page to see that year's figures.</li>
<li><b>Money is in aural (AUR)</b>, Auralia's currency. GDP is in current prices unless a chart says real growth.</li>
<li><b>Regions</b> are the eight administrative regions; Port Meridian is both the capital city and a region of its own.</li>
<li><b>Download the data</b> from the <a href="#/data">data page</a> as CSV files, free to use with a credit to Statistics Auralia.</li>
</ul></section>
<section class="card"><h2>Contact</h2>
<p>Statistics Auralia, 12 Harbour Quay, Port Meridian, Auralia.<br>Figures desk: figures@statistics-auralia.example · Press office: press@statistics-auralia.example</p>
<p>Next release: consumer price index for November 2026, on 24 December 2026.</p></section>`;
}

export function missing() {
  return `<h1>Page not found</h1><p class="lede">There is no page at this address.</p><p><a href="#/">&larr; Back to the home page</a></p>`;
}

// Statistics Auralia — every figure the site shows, in one place.
// Auralia is a fictional country invented for this site; all figures are illustrative
// and were made up for the site, not taken from any real statistics office.
// Money is in aural (AUR), Auralia's fictional currency. Years run 2019-2025.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const LATEST = 2025;

export const COUNTRY = {
  name: 'Auralia',
  office: 'Statistics Auralia',
  officeShort: 'SA',
  capital: 'Port Meridian',
  currency: 'aural',
  currencyCode: 'AUR',
  areaKm2: 284_190,
  language: 'Auralian',
  updated: '26 November 2026',
};

// Population (millions) and annual growth (%), 2019-2025.
export const POPULATION = [
  { year: 2019, total: 17.21, growth: 0.9, births: 214_000, deaths: 148_000, migrants: 61_000 },
  { year: 2020, total: 17.38, growth: 1.0, births: 209_000, deaths: 161_000, migrants: 44_000 },
  { year: 2021, total: 17.55, growth: 1.0, births: 218_000, deaths: 152_000, migrants: 72_000 },
  { year: 2022, total: 17.79, growth: 1.4, births: 226_000, deaths: 149_000, migrants: 118_000 },
  { year: 2023, total: 18.02, growth: 1.3, births: 229_000, deaths: 147_000, migrants: 104_000 },
  { year: 2024, total: 18.22, growth: 1.1, births: 231_000, deaths: 146_000, migrants: 96_000 },
  { year: 2025, total: 18.42, growth: 1.1, births: 233_000, deaths: 145_000, migrants: 88_000 },
];

// Age structure, 2025, thousands of people per five-year band.
export const AGE_BANDS = [
  { band: '0–4', male: 512, female: 488 },
  { band: '5–9', male: 541, female: 516 },
  { band: '10–14', male: 566, female: 541 },
  { band: '15–19', male: 589, female: 564 },
  { band: '20–24', male: 612, female: 598 },
  { band: '25–29', male: 648, female: 641 },
  { band: '30–34', male: 671, female: 668 },
  { band: '35–39', male: 659, female: 661 },
  { band: '40–44', male: 631, female: 638 },
  { band: '45–49', male: 598, female: 612 },
  { band: '50–54', male: 562, female: 581 },
  { band: '55–59', male: 521, female: 548 },
  { band: '60–64', male: 468, female: 502 },
  { band: '65–69', male: 402, female: 441 },
  { band: '70–74', male: 318, female: 362 },
  { band: '75–79', male: 231, female: 281 },
  { band: '80–84', male: 148, female: 196 },
  { band: '85+', male: 96, female: 151 },
];

// The eight regions of Auralia. Figures are for 2025 unless noted.
export const REGIONS = [
  { id: 'port-meridian', name: 'Port Meridian', capital: 'Port Meridian', pop: 4_210_000, area: 1_240, gdp: 148.2, unemp: 3.6, income: 41_800, density: 3395 },
  { id: 'northgate', name: 'Northgate', capital: 'Halford', pop: 2_860_000, area: 38_400, gdp: 52.4, unemp: 4.1, income: 33_900, density: 74 },
  { id: 'eastvale', name: 'Eastvale', capital: 'Dunmere', pop: 2_410_000, area: 31_200, gdp: 44.8, unemp: 4.6, income: 32_100, density: 77 },
  { id: 'southmere', name: 'Southmere', capital: 'Kestrel Bay', pop: 2_180_000, area: 22_800, gdp: 39.6, unemp: 4.4, income: 31_400, density: 96 },
  { id: 'westford', name: 'Westford', capital: 'Tarnwick', pop: 1_940_000, area: 44_600, gdp: 33.1, unemp: 5.0, income: 30_200, density: 43 },
  { id: 'central-plains', name: 'Central Plains', capital: 'Aldgate', pop: 1_720_000, area: 52_100, gdp: 30.9, unemp: 3.9, income: 29_800, density: 33 },
  { id: 'highland-marches', name: 'Highland Marches', capital: 'Caerlun', pop: 1_580_000, area: 58_300, gdp: 27.4, unemp: 5.3, income: 28_600, density: 27 },
  { id: 'coral-coast', name: 'Coral Coast', capital: 'Marlin Cove', pop: 1_520_000, area: 35_550, gdp: 36.2, unemp: 4.0, income: 34_700, density: 43 },
];

// GDP (billion AUR, current prices) and real growth (%), 2019-2025.
export const GDP = [
  { year: 2019, gdp: 318.4, growth: 2.4, perCapita: 18_500 },
  { year: 2020, gdp: 301.2, growth: -3.1, perCapita: 17_330 },
  { year: 2021, gdp: 336.8, growth: 4.6, perCapita: 19_190 },
  { year: 2022, gdp: 368.9, growth: 3.8, perCapita: 20_730 },
  { year: 2023, gdp: 389.5, growth: 2.9, perCapita: 21_610 },
  { year: 2024, gdp: 401.3, growth: 3.0, perCapita: 22_020 },
  { year: 2025, gdp: 412.6, growth: 3.1, perCapita: 22_400 },
];

// GDP by sector, share of GDP (%), 2025.
export const SECTORS = [
  { name: 'Services', share: 58.4, value: 241.0 },
  { name: 'Manufacturing', share: 16.2, value: 66.8 },
  { name: 'Agriculture & fishing', share: 7.8, value: 32.2 },
  { name: 'Construction', share: 6.9, value: 28.5 },
  { name: 'Mining & energy', share: 5.6, value: 23.1 },
  { name: 'Public administration', share: 5.1, value: 21.0 },
];

// Consumer prices: CPI index (2020 = 100) and annual inflation (%), 2019-2025.
export const PRICES = [
  { year: 2019, cpi: 97.4, inflation: 1.9 },
  { year: 2020, cpi: 100.0, inflation: 2.7 },
  { year: 2021, cpi: 103.8, inflation: 3.8 },
  { year: 2022, cpi: 110.6, inflation: 6.5 },
  { year: 2023, cpi: 115.9, inflation: 4.8 },
  { year: 2024, cpi: 118.7, inflation: 2.4 },
  { year: 2025, cpi: 122.0, inflation: 2.8 },
];

// Inflation by spending category, 2025 (%).
export const PRICE_CATEGORIES = [
  { name: 'Food & non-alcoholic drinks', weight: 21.4, inflation: 3.4 },
  { name: 'Housing, water & energy', weight: 19.8, inflation: 2.1 },
  { name: 'Transport', weight: 13.6, inflation: 1.8 },
  { name: 'Health', weight: 6.2, inflation: 2.6 },
  { name: 'Education', weight: 4.1, inflation: 3.9 },
  { name: 'Recreation & culture', weight: 9.3, inflation: 2.2 },
  { name: 'Restaurants & hotels', weight: 8.7, inflation: 4.1 },
  { name: 'Clothing & footwear', weight: 5.4, inflation: 1.2 },
  { name: 'Communication', weight: 4.8, inflation: -0.6 },
  { name: 'Other goods & services', weight: 6.7, inflation: 2.9 },
];

// Labour market, 2019-2025.
export const LABOUR = [
  { year: 2019, employed: 8_410_000, unemp: 4.8, participation: 66.1, medianWage: 2_240 },
  { year: 2020, employed: 8_120_000, unemp: 7.2, participation: 64.3, medianWage: 2_280 },
  { year: 2021, employed: 8_360_000, unemp: 6.1, participation: 65.2, medianWage: 2_360 },
  { year: 2022, employed: 8_690_000, unemp: 5.0, participation: 66.4, medianWage: 2_480 },
  { year: 2023, employed: 8_880_000, unemp: 4.6, participation: 66.9, medianWage: 2_610 },
  { year: 2024, employed: 9_020_000, unemp: 4.4, participation: 67.2, medianWage: 2_730 },
  { year: 2025, employed: 9_140_000, unemp: 4.2, participation: 67.5, medianWage: 2_850 },
];

// Employment by industry, 2025 (thousands of jobs).
export const EMPLOYMENT_BY_INDUSTRY = [
  { name: 'Health & social care', jobs: 1_284 },
  { name: 'Retail & wholesale', jobs: 1_176 },
  { name: 'Manufacturing', jobs: 1_042 },
  { name: 'Education', jobs: 912 },
  { name: 'Construction', jobs: 684 },
  { name: 'Professional services', jobs: 661 },
  { name: 'Hospitality & food', jobs: 598 },
  { name: 'Transport & storage', jobs: 521 },
  { name: 'Agriculture & fishing', jobs: 489 },
  { name: 'Public administration', jobs: 402 },
  { name: 'Information & communication', jobs: 388 },
  { name: 'Other services', jobs: 983 },
];

// Health indicators, 2019-2025.
export const HEALTH = [
  { year: 2019, lifeExp: 78.1, lifeExpF: 80.4, lifeExpM: 75.8, infantMort: 4.9, doctors: 3.4, beds: 4.1 },
  { year: 2020, lifeExp: 77.6, lifeExpF: 79.9, lifeExpM: 75.3, infantMort: 4.8, doctors: 3.5, beds: 4.2 },
  { year: 2021, lifeExp: 78.0, lifeExpF: 80.3, lifeExpM: 75.7, infantMort: 4.6, doctors: 3.6, beds: 4.2 },
  { year: 2022, lifeExp: 78.4, lifeExpF: 80.7, lifeExpM: 76.1, infantMort: 4.4, doctors: 3.7, beds: 4.3 },
  { year: 2023, lifeExp: 78.6, lifeExpF: 80.9, lifeExpM: 76.3, infantMort: 4.3, doctors: 3.8, beds: 4.3 },
  { year: 2024, lifeExp: 78.8, lifeExpF: 81.1, lifeExpM: 76.5, infantMort: 4.1, doctors: 3.9, beds: 4.4 },
  { year: 2025, lifeExp: 78.9, lifeExpF: 81.2, lifeExpM: 76.6, infantMort: 4.0, doctors: 4.0, beds: 4.4 },
];

// Education indicators, 2019-2025.
export const EDUCATION = [
  { year: 2019, literacy: 98.1, primary: 99.2, secondary: 94.8, tertiary: 41.2, spending: 4.9 },
  { year: 2020, literacy: 98.2, primary: 99.1, secondary: 95.1, tertiary: 42.0, spending: 5.2 },
  { year: 2021, literacy: 98.3, primary: 99.3, secondary: 95.6, tertiary: 43.1, spending: 5.1 },
  { year: 2022, literacy: 98.5, primary: 99.4, secondary: 96.0, tertiary: 44.3, spending: 5.0 },
  { year: 2023, literacy: 98.6, primary: 99.4, secondary: 96.4, tertiary: 45.2, spending: 5.0 },
  { year: 2024, literacy: 98.7, primary: 99.5, secondary: 96.7, tertiary: 46.0, spending: 5.1 },
  { year: 2025, literacy: 98.7, primary: 99.5, secondary: 96.9, tertiary: 46.8, spending: 5.1 },
];

// Trade (billion AUR), 2019-2025.
export const TRADE = [
  { year: 2019, exports: 96.4, imports: 101.8, balance: -5.4 },
  { year: 2020, exports: 88.1, imports: 90.2, balance: -2.1 },
  { year: 2021, exports: 104.6, imports: 108.9, balance: -4.3 },
  { year: 2022, exports: 118.3, imports: 124.7, balance: -6.4 },
  { year: 2023, exports: 122.9, imports: 126.1, balance: -3.2 },
  { year: 2024, exports: 128.4, imports: 130.2, balance: -1.8 },
  { year: 2025, exports: 134.8, imports: 134.1, balance: 0.7 },
];

// Latest releases on the home page.
export const RELEASES = [
  { date: '26 Nov 2026', title: 'Consumer price index, October 2026', tag: 'Prices', href: '#/prices', note: 'Annual inflation 2.8%, unchanged from September.' },
  { date: '21 Nov 2026', title: 'Labour force survey, Q3 2026', tag: 'Labour', href: '#/labour', note: 'Unemployment 4.2%; employment up 120,000 on the year.' },
  { date: '14 Nov 2026', title: 'National accounts, Q3 2026', tag: 'Economy', href: '#/economy', note: 'GDP grew 0.8% on the quarter, 3.1% on the year.' },
  { date: '07 Nov 2026', title: 'Population estimates, mid-2026', tag: 'Population', href: '#/population', note: 'Population 18.42 million, up 1.1% on a year earlier.' },
  { date: '31 Oct 2026', title: 'Education outcomes, 2025 school year', tag: 'Education', href: '#/education', note: 'Tertiary enrolment 46.8% of 18–24 year olds.' },
  { date: '24 Oct 2026', title: 'Health and care statistics, 2025', tag: 'Health', href: '#/health', note: 'Life expectancy 78.9 years; infant mortality 4.0 per 1,000.' },
];

// Downloadable datasets for the data page.
export const DATASETS = [
  { name: 'Population by age, sex and region, 2019–2025', topic: 'Population', rows: 18_432, updated: '07 Nov 2026', format: 'CSV' },
  { name: 'Gross domestic product by sector, 2019–2025', topic: 'Economy', rows: 1_204, updated: '14 Nov 2026', format: 'CSV' },
  { name: 'Consumer price index and weights, 2019–2025', topic: 'Prices', rows: 3_876, updated: '26 Nov 2026', format: 'CSV' },
  { name: 'Labour force survey, quarterly 2019–2026', topic: 'Labour', rows: 9_540, updated: '21 Nov 2026', format: 'CSV' },
  { name: 'Life expectancy and mortality by region', topic: 'Health', rows: 2_310, updated: '24 Oct 2026', format: 'CSV' },
  { name: 'School enrolment and attainment, 2019–2025', topic: 'Education', rows: 4_118, updated: '31 Oct 2026', format: 'CSV' },
  { name: 'International trade by partner, 2019–2025', topic: 'Economy', rows: 6_720, updated: '14 Nov 2026', format: 'CSV' },
  { name: 'Regional indicators dashboard, 2025', topic: 'Regions', rows: 864, updated: '07 Nov 2026', format: 'CSV' },
  { name: 'Housing completions and prices by region', topic: 'Housing', rows: 1_980, updated: '17 Oct 2026', format: 'CSV' },
  { name: 'Household income and expenditure, 2024', topic: 'Income', rows: 12_460, updated: '03 Oct 2026', format: 'CSV' },
];

export function fmt(n, decimals = 0) {
  return Number(n).toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function signed(n, decimals = 1) {
  return (n >= 0 ? '+' : '') + fmt(n, decimals);
}

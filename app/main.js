// Statistics Auralia — the router and the controls. Hash routes, one page per route:
//
//   #/                 home: headline indicators and latest releases
//   #/population       population and age structure
//   #/economy          GDP, growth, sectors and trade
//   #/labour           jobs, unemployment and wages
//   #/prices           inflation and the CPI basket
//   #/health           life expectancy and mortality
//   #/education        enrolment and attainment
//   #/regions          the eight regions compared
//   #/region/<id>      one region in detail
//   #/data             the dataset catalogue, searchable
//   #/about            about the office and the figures
//
// The shared state is the selected year, the selected region and the chart mode
// (line or bars). Controls update the state and re-render in place; the year and
// region selectors keep their value across pages. window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { LATEST } from './data.js';
import {
  about, dataPage, economy, education, health, home, labour, missing,
  population, prices, regionDetail, regions,
} from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

const state = { year: LATEST, region: '', chart: 'line', query: '', topic: '' };

const ROUTES = [
  [/^#\/$/, () => home(state)],
  [/^#\/population$/, () => population(state)],
  [/^#\/economy$/, () => economy(state)],
  [/^#\/labour$/, () => labour(state)],
  [/^#\/prices$/, () => prices(state)],
  [/^#\/health$/, () => health(state)],
  [/^#\/education$/, () => education(state)],
  [/^#\/regions$/, () => regions(state)],
  [/^#\/region\/([^/?]+)$/, (m) => regionDetail(state, decodeURIComponent(m[1]))],
  [/^#\/data$/, () => dataPage(state)],
  [/^#\/about$/, () => about()],
];

function currentRoute() {
  const hash = location.hash || '#/';
  for (const [re, view] of ROUTES) {
    const m = hash.match(re);
    if (m) return { view, match: m, hash };
  }
  return { view: () => missing(), match: null, hash };
}

function markActiveNav(hash) {
  if (!nav) return;
  const base = hash.split('/').slice(0, 2).join('/');
  nav.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === hash || (href !== '#/' && base.startsWith(href.replace('#', '')) && href !== '#/') || (href === '#/' && hash === '#/'));
  });
}

function render() {
  window.__shotReady = false;
  const { view, match } = currentRoute();
  app.innerHTML = view(match);
  markActiveNav(location.hash || '#/');
  document.title = `${document.querySelector('h1')?.textContent ?? 'Statistics Auralia'} | Statistics Auralia`;
  window.scrollTo(0, 0);
  wireControls();
  window.__shotReady = true;
}

// Every control on the page, wired after each render.
function wireControls() {
  app.querySelectorAll('[data-control="year"]').forEach((sel) => {
    sel.addEventListener('change', () => {
      state.year = Number(sel.value);
      render();
    });
  });
  app.querySelectorAll('[data-control="region"]').forEach((sel) => {
    sel.addEventListener('change', () => {
      state.region = sel.value;
      render();
    });
  });
  app.querySelectorAll('[data-control="chart-toggle"]').forEach((btn) => {
    btn.classList.toggle('on', btn.dataset.mode === state.chart);
    btn.addEventListener('click', () => {
      state.chart = btn.dataset.mode;
      render();
    });
  });
  const search = app.querySelector('[data-control="search"]');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      // Re-render only the table body and the count, so the search box keeps focus.
      const page = dataPage(state);
      const tmp = document.createElement('div');
      tmp.innerHTML = page;
      const newTable = tmp.querySelector('table');
      const oldTable = app.querySelector('table');
      if (newTable && oldTable) oldTable.replaceWith(newTable);
      const count = tmp.querySelector('#dataset-count');
      const oldCount = app.querySelector('#dataset-count');
      if (count && oldCount) oldCount.textContent = count.textContent;
      wireSortable();
    });
  }
  const topic = app.querySelector('[data-control="topic"]');
  if (topic) {
    topic.addEventListener('change', () => {
      state.topic = topic.value;
      render();
    });
  }
  wireSortable();
}

// Click a sortable table's heading to sort by that column; click again to reverse.
function wireSortable() {
  app.querySelectorAll('table[data-sortable]').forEach((table) => {
    table.querySelectorAll('th[data-key]').forEach((th) => {
      th.style.cursor = 'pointer';
      th.title = 'Sort by this column';
      th.addEventListener('click', () => {
        const key = th.dataset.key;
        const numeric = th.hasAttribute('data-num');
        const body = table.querySelector('tbody');
        const rows = [...body.querySelectorAll('tr')];
        const ascending = th.dataset.dir !== 'asc';
        table.querySelectorAll('th').forEach((h) => delete h.dataset.dir);
        th.dataset.dir = ascending ? 'asc' : 'desc';
        rows.sort((a, b) => {
          const cell = (row) => row.children[[...th.parentElement.children].indexOf(th)].textContent.trim();
          const va = cell(a), vb = cell(b);
          const cmp = numeric
            ? Number(va.replace(/[^0-9.\-]/g, '')) - Number(vb.replace(/[^0-9.\-]/g, ''))
            : va.localeCompare(vb);
          return ascending ? cmp : -cmp;
        });
        rows.forEach((r) => body.appendChild(r));
      });
    });
  });
}

window.addEventListener('hashchange', render);
render();

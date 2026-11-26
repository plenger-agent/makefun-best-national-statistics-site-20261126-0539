// Statistics Auralia — small SVG chart builders. No library, no network: every chart is
// drawn from the site's own data into an inline <svg>. All builders take plain arrays and
// return an SVG string; the views decide which series to show.

const NAVY = '#123a5c';
const TEAL = '#0e7c6b';
const AMBER = '#d98e1a';
const SLATE = '#5b6b7a';
const GRID = '#e3e8ec';
const LIGHT_TEAL = '#bfe3dc';
const LIGHT_NAVY = '#c9d8e6';
const RED = '#b3402e';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// A line chart with points and value labels. series: [{label, values, color}].
export function lineChart({ series, labels, width = 640, height = 260, yFormat = (v) => String(v), yMin = null, yMax = null }) {
  const padL = 52, padR = 14, padT = 18, padB = 30;
  const all = series.flatMap((s) => s.values);
  let lo = yMin ?? Math.min(...all);
  let hi = yMax ?? Math.max(...all);
  if (hi === lo) hi = lo + 1;
  const span = hi - lo;
  lo -= span * 0.08;
  hi += span * 0.08;
  const x = (i) => padL + (i * (width - padL - padR)) / Math.max(1, labels.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (height - padT - padB);
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${esc(yFormat(v))}</text>`;
  }
  let paths = '';
  for (const s of series) {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    paths += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.values.forEach((v, i) => {
      paths += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${s.color}"><title>${esc(s.label)} ${esc(labels[i])}: ${esc(yFormat(v))}</title></circle>`;
    });
  }
  const xlabels = labels.map((l, i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc(l)}</text>`).join('');
  const legend = series.map((s) => `<span class="legend-item"><i style="background:${s.color}"></i>${esc(s.label)}</span>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">${grid}${paths}${xlabels}</svg><div class="legend">${legend}</div></div>`;
}

// Vertical bars. items: [{label, value, color?}]. valueFormat formats the label on top.
export function barChart({ items, width = 640, height = 260, valueFormat = (v) => String(v), yMax = null }) {
  const padL = 52, padR = 10, padT = 24, padB = 30;
  const hi = (yMax ?? Math.max(...items.map((i) => i.value))) * 1.12;
  const slot = (width - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => padT + ((hi - v) / hi) * (height - padT - padB);
  let grid = '';
  for (let t = 0; t <= 4; t++) {
    const v = (hi * t) / 4;
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${esc(valueFormat(v))}</text>`;
  }
  const bars = items.map((it, i) => {
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(it.value).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(it.value)).toFixed(1)}" rx="3" fill="${it.color ?? TEAL}"><title>${esc(it.label)}: ${esc(valueFormat(it.value))}</title></rect>` +
      `<text x="${cx}" y="${y(it.value) - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="${NAVY}">${esc(valueFormat(it.value))}</text>` +
      `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc(it.label)}</text>`;
  }).join('');
  return `<div class="chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">${grid}${bars}</svg></div>`;
}

// Horizontal bars, good for ranked lists and categories.
export function hbarChart({ items, width = 640, rowH = 30, valueFormat = (v) => String(v), max = null }) {
  const padL = 190, padR = 64, padT = 8;
  const height = padT + items.length * rowH + 8;
  const hi = max ?? Math.max(...items.map((i) => i.value));
  const x = (v) => padL + (v / hi) * (width - padL - padR);
  const rows = items.map((it, i) => {
    const cy = padT + i * rowH + rowH / 2;
    return `<text x="${padL - 10}" y="${cy + 4}" text-anchor="end" font-size="12" fill="${NAVY}">${esc(it.label)}</text>` +
      `<rect x="${padL}" y="${cy - 9}" width="${Math.max(2, x(it.value) - padL).toFixed(1)}" height="18" rx="3" fill="${it.color ?? TEAL}"><title>${esc(it.label)}: ${esc(valueFormat(it.value))}</title></rect>` +
      `<text x="${x(it.value) + 8}" y="${cy + 4}" font-size="12" font-weight="600" fill="${NAVY}">${esc(valueFormat(it.value))}</text>`;
  }).join('');
  return `<div class="chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart">${rows}</svg></div>`;
}

// A donut with a centre label and a key beside it.
export function donut({ items, size = 240, centre = '', centreSub = '' }) {
  const r = 84, cx = size / 2, cy = size / 2;
  const total = items.reduce((a, i) => a + i.value, 0);
  let acc = 0;
  const arcs = items.map((it) => {
    const a0 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    acc += it.value;
    const a1 = (acc / total) * Math.PI * 2 - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${it.color}" stroke-width="30"><title>${esc(it.label)}: ${esc(it.value)}%</title></path>`;
  }).join('');
  const key = items.map((it) => `<li><i style="background:${it.color}"></i>${esc(it.label)} <b>${esc(it.value)}%</b></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">${arcs}<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="700" fill="${NAVY}">${esc(centre)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc(centreSub)}</text></svg><ul class="donut-key">${key}</ul></div>`;
}

// Population pyramid: male bars left, female bars right, one row per age band.
export function pyramid({ bands, width = 640 }) {
  const rowH = 22, padT = 26, padB = 26;
  const height = padT + bands.length * rowH + padB;
  const max = Math.max(...bands.flatMap((b) => [b.male, b.female]));
  const half = (width - 90) / 2;
  const mid = width / 2;
  const x = (v) => (v / max) * half;
  let rows = '';
  bands.forEach((b, i) => {
    const y = padT + i * rowH;
    rows += `<text x="${mid}" y="${y + 15}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc(b.band)}</text>` +
      `<rect x="${(mid - 34 - x(b.male)).toFixed(1)}" y="${y + 3}" width="${x(b.male).toFixed(1)}" height="15" fill="${NAVY}"><title>Male ${esc(b.band)}: ${esc(b.male)} thousand</title></rect>` +
      `<rect x="${mid + 34}" y="${y + 3}" width="${x(b.female).toFixed(1)}" height="15" fill="${TEAL}"><title>Female ${esc(b.band)}: ${esc(b.female)} thousand</title></rect>`;
  });
  const head = `<text x="${mid - 34 - half / 2}" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="${NAVY}">Male</text>` +
    `<text x="${mid + 34 + half / 2}" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="${TEAL}">Female</text>`;
  return `<div class="chart"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid">${head}${rows}</svg><div class="legend"><span class="legend-item"><i style="background:${NAVY}"></i>Male</span><span class="legend-item"><i style="background:${TEAL}"></i>Female</span><span class="legend-item">Thousands of people, 2025</span></div></div>`;
}

export const COLORS = { NAVY, TEAL, AMBER, SLATE, LIGHT_TEAL, LIGHT_NAVY, RED };

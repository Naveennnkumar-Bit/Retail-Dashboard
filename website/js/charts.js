/* GO DESi | Retail P&L — Plotly styling and shared UI builders. */
'use strict';

/* Lime + periwinkle palette matched to the reference design. The keys keep their
   old names so every chart picks the new colors without further changes. */
const C = {
  NAVY: '#15171B',      // ink / dark lines
  INDIGO: '#C3E53B',    // primary lime (bars)
  SAFFRON: '#7D9BE8',   // periwinkle (GM % line)
  TEAL: '#A9C2F6',      // light periwinkle
  GREEN: '#9FC224',     // olive-lime for "good" marks and lines
  RED: '#D95749',       // soft red for losses / shortfalls
  VIOLET: '#5E6B16',    // deep olive
  SKY: '#7D9BE8',
  PINK: '#C96A5B',      // muted clay
  INK: '#15171B', MUTED: '#8B919D', LINE: '#E9EAEF',
  CMP_BAR: '#A9C2F6',   // comparison-period bars: the blue columns of the reference
  BAR_LO: '#E6F4A6',    // light end of the revenue-bar ramp
  WATER_DOWN: '#A9C2F6', WATER_TOT: '#C3E53B',
  HERO_SPARK: '#55660F',
  HEAT: [[0, '#F3F4F7'], [0.3, '#E6F4A6'], [0.7, '#B9D92E'], [1, '#49520F']],
  DIVERGE: [[0, '#E06C55'], [0.5, '#F0F1E4'], [1, '#9FC224']],
};
const SERIES = ['#C3E53B', '#A9C2F6', '#15171B', '#7D9BE8', '#9FC224', '#DCE9A1', '#8B919D', '#5E6B16', '#C6CFF5', '#6F7D34'];
const GM_SCALE = [[0, '#F3B8AC'], [0.5, '#F0F1E4'], [1, '#C3E53B']];
const PLOT_CFG = { displayModeBar: false, responsive: true };

/* style_fig port: shared layout */
const isPhone = () => window.matchMedia('(max-width: 640px)').matches;
function baseLayout(h, legend = true, extra = {}) {
  const ph = isPhone();
  return Object.assign({
    height: Math.round(h * (ph ? 0.88 : 0.9)),
    // wider right margin whenever a second (%) axis sits on the right, so its labels never clip
    margin: { l: ph ? 38 : 48, r: extra && extra.yaxis2 ? 48 : 14, t: legend ? 44 : 10, b: 34 },
    paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'Plus Jakarta Sans, system-ui, sans-serif', color: C.INK, size: 12 },
    colorway: SERIES,
    /* black rounded tooltip, like the reference's "$75,200" callout */
    hoverlabel: { bgcolor: '#15171B', bordercolor: '#15171B',
      font: { size: 13, family: 'Plus Jakarta Sans, sans-serif', color: '#FFFFFF' } },
    legend: legend ? { orientation: 'h', yanchor: 'bottom', y: 1.0, x: 0, bgcolor: 'rgba(0,0,0,0)', title: { text: '' } } : undefined,
    showlegend: legend,
    bargap: 0.38,
    barcornerradius: 8,
    xaxis: { showgrid: false, linecolor: C.LINE, tickfont: { color: C.MUTED } },
    yaxis: { gridcolor: '#EFF0F3', griddash: 'dot', zeroline: false, tickfont: { color: C.MUTED } },
  }, extra);
}

function plot(id, traces, layout) {
  const el = document.getElementById(id);
  if (el) Plotly.newPlot(el, traces, layout, PLOT_CFG);
}

/* sparkline svg */
function spark(values, color = C.INDIGO, w = 220, h = 38) {
  const v = values.map((x) => (isFinite(x) ? +x : 0));
  if (v.length < 2) return '';
  const lo = Math.min(...v), hi = Math.max(...v), rng = (hi - lo) || 1;
  const pts = v.map((x, i) => [i * w / (v.length - 1), h - 4 - (x - lo) / rng * (h - 8)]);
  const line = pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const gid = 'g' + Math.abs([...JSON.stringify(v) + color].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)) % 1e8;
  const [lx, ly] = pts[pts.length - 1];
  return `<svg class="spk" width="100%" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">` +
    `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".28"/>` +
    `<stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>` +
    `<polygon points="0,${h} ${line} ${w},${h}" fill="url(#${gid})"/>` +
    `<polyline points="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` +
    `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.2" fill="${color}"/></svg>`;
}

/* small icon library for KPI cards and card headers (stroke inherits via CSS) */
const ICONS = {
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1H5a2 2 0 0 1-2-2z"/><path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2H5"/><circle cx="16.2" cy="13.5" r="1.1"/>',
  percent: '<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6M9.3 9.3h.01M14.7 14.7h.01"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.6-5 5.5-5s4.9 1.6 5.5 5M15 5.5a3.2 3.2 0 0 1 0 5M16.5 15.6c2.2.6 3.6 2 4 4.4"/>',
  star: '<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9L9.5 8z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M20 20H4"/>',
  pin: '<path d="M12 21s-6.5-5.5-6.5-10a6.5 6.5 0 0 1 13 0C18.5 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
  funnel: '<path d="M4 5h16l-6 7v5.5l-4 2.5v-8L4 5z"/>',
  sparkle: '<path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8zM18.5 4.5v3M20 6h-3"/>',
  ring: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
};
const icsvg = (name) => `<svg viewBox="0 0 24 24">${ICONS[name] || ICONS.ring}</svg>`;

/* KPI card: icon chip top-left, circular arrow top-right, big number, label, sub */
function kpi({ label, value, sub = '', delta = null, deltaKind = 'pct', goodUp = true, cmpLabel = 'vs LY', trend = null, color = C.INDIGO, hero = false, icon = 'ring' }) {
  let chip = '', arr = '↗', arrCls = '';
  if (delta != null && isFinite(delta)) {
    const unit = deltaKind === 'pct' ? '%' : ' pts';
    let txt = (delta >= 0 ? '▲ ' : '▼ ') + Math.abs(delta * 100).toFixed(1) + unit;
    const cls = Math.abs(delta) < 0.0005 ? 'flat' : ((delta > 0) === goodUp ? 'up' : 'down');
    if (cls === 'flat') txt = '● level';
    chip = `<span class="d ${cls}" title="${GD.esc(cmpLabel)}">${txt} <span style="opacity:.7;font-weight:600">${GD.esc(cmpLabel)}</span></span>`;
    arr = delta >= 0 ? '↗' : '↘';
    arrCls = cls === 'down' ? ' down' : '';
  }
  const sv = trend ? spark(trend, hero ? C.HERO_SPARK : color) : '';
  return `<div class="kpi${hero ? ' hero' : ''}">` +
    `<div class="krow"><span class="kic">${icsvg(icon)}</span><span class="karr${arrCls}" title="${GD.esc(cmpLabel)}">${arr}</span></div>` +
    `<div class="v">${value}${chip}</div><div class="l">${GD.esc(label)}</div><div class="s">${sub}</div>${sv}</div>`;
}

/* card header with a round icon chip, like the reference's "Statistics" / "Visitors" */
function cardHeadIc(icon, title, sub = '', right = '') {
  return `<div class="ch-row"><span class="ch-ic">${icsvg(icon)}</span><div>` +
    `<div class="card-h">${GD.esc(title)}</div>` + (sub ? `<div class="card-s">${GD.esc(sub)}</div>` : '') +
    `</div>${right ? `<div class="right">${right}</div>` : ''}</div>`;
}

function cardHead(title, sub = '') {
  return `<div class="card-h">${GD.esc(title)}</div>` + (sub ? `<div class="card-s">${GD.esc(sub)}</div>` : '');
}

/* ---------- sortable, searchable table ----------
   cols: [{key, label, fmt, align:'l'|'r', bar:maxFn, cls(v,row), html(v,row)}]
   opts: {search, searchKeys, maxRows, height, download:{name, label}} */
const _tables = {};
function renderTable(mountId, cols, rows, opts = {}) {
  const t = { cols, rows, opts, sortKey: opts.sortKey ?? null, sortDir: opts.sortDir ?? -1, q: '' };
  _tables[mountId] = t;
  const el = document.getElementById(mountId);
  if (!el) return;
  let html = '';
  if (opts.search) html += `<input class="tsearch" type="search" placeholder="${GD.esc(opts.search)}" data-tq="${mountId}">`;
  html += `<div class="twrap"${opts.height ? ` style="max-height:${opts.height}px"` : ''}><table class="dt"><thead><tr>`;
  for (const c of cols) html += `<th class="${c.align === 'l' ? 'l' : ''}" data-tsort="${mountId}:${c.key}">${GD.esc(c.label)}<span class="arr"></span></th>`;
  html += '</tr></thead><tbody></tbody></table></div>';
  html += `<div class="tfoot"><span class="cnt"></span>` +
    (opts.download ? `<button class="btn btn-ghost btn-sm" data-tdl="${mountId}" type="button">⬇ ${GD.esc(opts.download.label || 'Download CSV')}</button>` : '') + '</div>';
  el.innerHTML = html;
  const inp = el.querySelector('input[data-tq]');
  if (inp) inp.addEventListener('input', () => { t.q = inp.value.trim().toLowerCase(); fillTable(mountId); });
  el.querySelectorAll('th[data-tsort]').forEach((th) => th.addEventListener('click', () => {
    const key = th.dataset.tsort.split(':')[1];
    if (t.sortKey === key) t.sortDir = -t.sortDir; else { t.sortKey = key; t.sortDir = -1; }
    fillTable(mountId);
  }));
  const dl = el.querySelector('button[data-tdl]');
  if (dl) dl.addEventListener('click', () => {
    const data = tableRows(t);
    GD.downloadCSV(opts.download.name, cols.map((c) => c.label),
      data.map((r) => cols.map((c) => r[c.key] ?? '')));
  });
  fillTable(mountId);
}

function tableRows(t) {
  let data = t.rows;
  if (t.q && t.opts.searchKeys) {
    data = data.filter((r) => t.opts.searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(t.q)));
  }
  if (t.sortKey) {
    const k = t.sortKey, d = t.sortDir;
    data = [...data].sort((a, b) => {
      const x = a[k], y = b[k];
      if (x == null && y == null) return 0;
      if (x == null) return 1;
      if (y == null) return -1;
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * d;
      return String(x).localeCompare(String(y)) * d;
    });
  }
  return data;
}

function fillTable(mountId) {
  const t = _tables[mountId];
  const el = document.getElementById(mountId);
  if (!t || !el) return;
  const tbody = el.querySelector('tbody');
  const data = tableRows(t);
  const max = t.opts.maxRows || 400;
  const shown = data.slice(0, max);
  let html = '';
  for (const r of shown) {
    html += '<tr>';
    for (const c of t.cols) {
      const v = r[c.key];
      let inner;
      if (c.html) inner = c.html(v, r);
      else if (c.bar) {
        const mx = c.bar(data) || 1;
        const w = Math.max(0, Math.min(100, (v / mx) * 100));
        inner = `<span class="bar"><i style="width:${w}%"></i><b>${GD.esc(c.fmt ? c.fmt(v, r) : v)}</b></span>`;
      } else inner = GD.esc(c.fmt ? c.fmt(v, r) : (v ?? '–'));
      const cls = [(c.align === 'l' ? 'l' : ''), (c.cls ? c.cls(v, r) || '' : '')].join(' ').trim();
      html += `<td${cls ? ` class="${cls}"` : ''}>${inner}</td>`;
    }
    html += '</tr>';
  }
  tbody.innerHTML = html || `<tr><td class="l" colspan="${t.cols.length}" style="color:var(--muted)">Nothing matches.</td></tr>`;
  const cnt = el.querySelector('.cnt');
  if (cnt) cnt.textContent = data.length > shown.length
    ? `Showing ${shown.length.toLocaleString()} of ${data.length.toLocaleString()} rows — search to narrow, or download the full CSV`
    : (t.opts.search ? `${data.length.toLocaleString()} row${data.length === 1 ? '' : 's'}` : '');
  el.querySelectorAll('th[data-tsort] .arr').forEach((sp) => { sp.textContent = ''; });
  if (t.sortKey) {
    const th = el.querySelector(`th[data-tsort="${mountId}:${t.sortKey}"] .arr`);
    if (th) th.textContent = t.sortDir === -1 ? ' ▾' : ' ▴';
  }
}

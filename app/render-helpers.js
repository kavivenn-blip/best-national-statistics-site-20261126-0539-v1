// render-helpers.js — small shared pieces every page uses: number formatting,
// the KPI card, the chart card shell, and the source line under each figure.
// Keeping them in one file keeps the seven page modules short and alike.

export function formatMillions(value) {
  return value.toLocaleString('en-US');
}

export function formatPopulation(value) {
  return value.toLocaleString('en-US');
}

export function kpiCard(indicator, hot) {
  return '<article class="kpi' + (hot ? ' hot' : '') + '">' +
    '<div class="kpi-label">' + indicator.label + '</div>' +
    '<div class="kpi-value">' + indicator.value + ' <small>' + indicator.unit + '</small></div>' +
    '<div class="kpi-change">' + indicator.change + ' <span style="font-weight:400;color:var(--muted)">' + indicator.changeLabel + '</span></div>' +
    '<div class="kpi-note">' + indicator.note + '</div>' +
    '<div class="kpi-source">Source: ' + indicator.source + '</div>' +
    '</article>';
}

export function chartCard(id, title, sub, canvasHeight) {
  return '<div class="chart-card">' +
    '<h3 class="chart-title">' + title + '</h3>' +
    '<p class="chart-sub">' + sub + '</p>' +
    '<canvas id="' + id + '" style="height:' + (canvasHeight || 260) + 'px" role="img" aria-label="' + title + '"></canvas>' +
    '</div>';
}

export function sourceLine(text) {
  return '<p class="source-line">Source: ' + text + '</p>';
}

export function sectionOpen(title, note) {
  return '<section class="section"><h2>' + title + '</h2>' +
    (note ? '<p class="section-note">' + note + '</p>' : '');
}

export function sectionClose() {
  return '</section>';
}

// page-economy.js — the Economy page.
// GDP by sector, ten years of growth, and five years of foreign trade.
// Every figure names its source and year where it appears.

import { GDP_SECTORS, GDP_GROWTH, TRADE } from './statistics-data.js';
import { drawShareBars, drawBarChart, drawGroupedBarChart } from './chart-renderer.js';
import { chartCard, sourceLine, sectionOpen, sectionClose } from './render-helpers.js';

export function renderPage(container) {
  const tradeYears = TRADE.map((t) => t.year);
  const exportsSeries = TRADE.map((t) => ({ year: t.year, value: t.exports }));
  const importsSeries = TRADE.map((t) => ({ year: t.year, value: t.imports }));
  const tradeRows = TRADE.map((t) =>
    '<tr><td>' + t.year + '</td><td>' + t.exports.toFixed(1) + '</td><td>' + t.imports.toFixed(1) +
    '</td><td>' + (t.exports - t.imports).toFixed(1) + '</td></tr>').join('');

  container.innerHTML =
    '<h1 class="page-title">Economy</h1>' +
    '<p class="page-lede">Southeast Asia’s largest economy: Rp22,139 trillion of output in 2024 ' +
    '(US$1.40 trillion), growing 5.03% — the tenth straight year near 5% outside the pandemic.</p>' +
    sectionOpen('What the economy makes', 'Share of GDP at current prices, by sector.') +
    chartCard('economy-sectors', 'GDP by sector, 2023', 'Manufacturing is the largest single sector; services together are the largest part of the economy.', 300) +
    sourceLine('BPS, 2023. The 2023 composition is shown because it is the last year with the full 17-sector table published in one place; in 2024 manufacturing was 18.98% and trade 13.07%.') +
    '<div class="callout"><p><strong>Manufacturing, trade and agriculture together are 44.1% of GDP.</strong> ' +
    'The other 55.9% is services, construction, mining and the rest — an economy that earns most of its living making, moving and selling things.</p></div>' +
    sectionClose() +
    sectionOpen('Ten years of growth', 'Real GDP growth, 2015–2024.') +
    chartCard('economy-growth', 'GDP growth, 2015–2024', 'Percent change on the previous year, constant prices.') +
    sourceLine('BPS, 2024. The 2020 bar is the pandemic contraction, −2.07%; 2021–2024 is the recovery back to ~5%.') +
    sectionClose() +
    sectionOpen('Foreign trade', 'Exports and imports of goods, US$ billion.') +
    chartCard('economy-trade', 'Exports vs imports, 2020–2024', 'Teal bars are exports, gold bars are imports. Indonesia has run a goods surplus every year shown.') +
    sourceLine('BPS, 2024. 2024: exports US$264.7 billion, imports US$233.7 billion, surplus US$31.0 billion.') +
    '<div class="table-scroll"><table class="data"><caption>Trade in goods, US$ billion</caption>' +
    '<thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th></tr></thead>' +
    '<tbody>' + tradeRows + '</tbody></table></div>' +
    sourceLine('BPS, 2024. Balance = exports minus imports.') +
    sectionClose();

  drawShareBars(document.getElementById('economy-sectors'), GDP_SECTORS.map((s) => ({ label: s.sector, share: s.share })), { cssHeight: 300 });
  drawBarChart(document.getElementById('economy-growth'), GDP_GROWTH, { unit: '%', cssHeight: 260 });
  drawGroupedBarChart(document.getElementById('economy-trade'), tradeYears, exportsSeries, importsSeries, {
    unit: 'US$ bn', labelA: 'Exports', labelB: 'Imports', cssHeight: 260,
  });
}

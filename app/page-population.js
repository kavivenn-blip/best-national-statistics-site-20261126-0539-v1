// page-population.js — the Population page.
// A pyramid from the three published BPS age bands, the ten-year population
// trend, and the five largest provinces with a link to the full table.

import {
  AGE_BANDS, POPULATION_SERIES, PROVINCES, TOTAL_POPULATION_MID_2024,
} from './statistics-data.js';
import { drawPopulationPyramid, drawLineChart } from './chart-renderer.js';
import { chartCard, sourceLine, sectionOpen, sectionClose, formatPopulation } from './render-helpers.js';

export function renderPage(container) {
  const topFive = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  const topRows = topFive.map((p, i) =>
    '<tr><td class="rank-cell">' + (i + 1) + '</td><td>' + p.name + '</td><td>' + p.capital + '</td>' +
    '<td>' + formatPopulation(p.population) + '</td><td>' + ((p.population / TOTAL_POPULATION_MID_2024) * 100).toFixed(1) + '%</td></tr>').join('');

  container.innerHTML =
    '<h1 class="page-title">Population</h1>' +
    '<p class="page-lede">281.6 million people in mid-2024 — the world’s fourth most populous country — ' +
    'spread over 38 provinces and 17,000 islands, with a young age structure: 68.5% are of working age.</p>' +
    sectionOpen('Who lives here', 'Population by broad age band and sex, millions, mid-2024.') +
    chartCard('population-pyramid', 'Population pyramid, 2024', 'Three broad age bands. The working-age band is more than two-thirds of the country.', 300) +
    sourceLine('BPS, 2024. Band totals are published BPS figures; the male/female split inside each band is this portal’s allocation of the published band totals — see Sources &amp; methods.') +
    '<div class="two-col">' +
    chartCard('population-trend', 'Population, 2015–2024', 'Millions of people. 2020 is the census count; other years are BPS projections.', 260) +
    '<div class="chart-card"><h3 class="chart-title">The age structure in words</h3>' +
    '<p class="chart-sub">What the pyramid means for the country.</p>' +
    '<p><strong>69.2 million children (0–14)</strong> — 24.6% of the population — are still in school or below school age.</p>' +
    '<p><strong>192.8 million people (15–64)</strong> — 68.5% — are of working age: the demographic dividend Indonesia is living through now.</p>' +
    '<p><strong>19.6 million people (65+)</strong> — 7.0% — are past retirement age, a share that rises every year.</p>' +
    '<p>Men number 141.2 million and women 140.4 million — 100.6 men per 100 women.</p>' +
    sourceLine('BPS, 2024.') +
    '</div></div>' +
    sectionClose() +
    sectionOpen('The five largest provinces', 'More than half the country lives in these five provinces alone.') +
    '<div class="table-scroll"><table class="data"><caption>Five largest provinces, mid-2024</caption>' +
    '<thead><tr><th>#</th><th>Province</th><th>Capital</th><th>Population</th><th>Share</th></tr></thead>' +
    '<tbody>' + topRows + '</tbody>' +
    '<tfoot><tr><td></td><td>Five-province total</td><td></td><td>158,071,900</td><td>56.1%</td></tr></tfoot>' +
    '</table></div>' +
    sourceLine('BPS provincial population estimates, mid-2024. Shares computed from the 38-province total of 281,603,900.') +
    '<p><a href="#/provinces">See all 38 provinces — search and sort the full table &rarr;</a></p>' +
    sectionClose();

  drawPopulationPyramid(document.getElementById('population-pyramid'), AGE_BANDS, { cssHeight: 300 });
  drawLineChart(document.getElementById('population-trend'), POPULATION_SERIES, { unit: 'million', cssHeight: 260 });
}

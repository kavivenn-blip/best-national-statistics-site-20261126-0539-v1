// page-people.js — the People page.
// Jobs, poverty, health and human development: the figures that describe
// how Indonesians live, each with its source and year.

import { UNEMPLOYMENT, POVERTY } from './statistics-data.js';
import { drawLineChart } from './chart-renderer.js';
import { chartCard, sourceLine, sectionOpen, sectionClose } from './render-helpers.js';

export function renderPage(container) {
  container.innerHTML =
    '<h1 class="page-title">People</h1>' +
    '<p class="page-lede">Jobs are the headline: unemployment fell to 4.91% in August 2024, its lowest ' +
    'in twenty years, while poverty fell to 8.57% — but 24 million people are still poor, and most workers are informal.</p>' +
    sectionOpen('Work', 'Open unemployment rate, August each year.') +
    '<div class="two-col">' +
    chartCard('people-jobs', 'Unemployment, 2015–2024', 'Percent of the labour force, August. The 2020 spike is the pandemic; the fall since is steady.', 260) +
    '<div class="chart-card"><h3 class="chart-title">The labour market in 2024</h3>' +
    '<p class="chart-sub">BPS Sakernas, August 2024.</p>' +
    '<p><strong>152.11 million people</strong> in the labour force; <strong>144.63 million</strong> working; <strong>7.48 million</strong> unemployed.</p>' +
    '<p><strong>57.95% of workers are informal</strong> — no contract, no social security — down from 60.47% in 2020, but still the majority.</p>' +
    '<p>Formal workers average <strong>Rp3,267,618 a month</strong>; informal workers <strong>Rp1,948,995</strong>.</p>' +
    '<p>West Java has the highest provincial unemployment, <strong>6.75%</strong> (1.77 million people).</p>' +
    sourceLine('BPS Sakernas, August 2024.') +
    '</div></div>' +
    sourceLine('BPS Sakernas, August 2024.') +
    sectionClose() +
    sectionOpen('Poverty and inequality', 'Poverty rate, March each year.') +
    '<div class="two-col">' +
    chartCard('people-poverty', 'Poverty, 2015–2024', 'Percent of the population below the national poverty line, March.', 260) +
    '<div class="chart-card"><h3 class="chart-title">Poverty in 2024</h3>' +
    '<p class="chart-sub">BPS, September 2024.</p>' +
    '<p><strong>8.57%</strong> of Indonesians were poor in September 2024 — <strong>24.06 million people</strong> — down from 9.03% in March 2024.</p>' +
    '<p>The Gini ratio, the measure of inequality, was <strong>0.379</strong> in 2024, down from 0.388 in 2023.</p>' +
    '<p>Extreme poverty fell to <strong>0.83%</strong> in 2024, from 1.12% in 2023.</p>' +
    '<p>The poverty line is set province by province; the chart uses the national March figure each year, with September 2024 (8.57%) as the latest point in the text.</p>' +
    sourceLine('BPS, 2024.') +
    '</div></div>' +
    sourceLine('BPS, 2024. March figures are used for the ten-year series so the years compare like with like.') +
    sectionClose() +
    sectionOpen('Health and human development', 'How long people live, and how the country scores.') +
    '<div class="kpi-grid">' +
    '<article class="kpi"><div class="kpi-label">Life expectancy</div><div class="kpi-value">74.2 <small>years</small></div>' +
    '<div class="kpi-note">Women 76.7 years, men 71.6 years.</div><div class="kpi-source">Source: BPS, 2024</div></article>' +
    '<article class="kpi"><div class="kpi-label">Human Development Index</div><div class="kpi-value">75.02 <small>points</small></div>' +
    '<div class="kpi-note">Up 0.63 points on 2023 (74.39) — the highest on record.</div><div class="kpi-source">Source: BPS, 2024</div></article>' +
    '<article class="kpi hot"><div class="kpi-label">Internet users</div><div class="kpi-value">221.6 <small>million</small></div>' +
    '<div class="kpi-note">79.5% of the population was online in 2024.</div><div class="kpi-source">Source: APJII, 2024</div></article>' +
    '</div>' +
    '<p class="method-note">The Human Development Index combines life expectancy, schooling and adjusted per-capita expenditure. ' +
    'Indonesia’s UNDP HDI on the 0–1 scale was 0.728 in 2023 (rank 113 of 193); the 75.02 figure above is BPS’s own 0–100 index, and the two scales are not interchangeable.</p>' +
    sectionClose();

  drawLineChart(document.getElementById('people-jobs'), UNEMPLOYMENT, { unit: '%', cssHeight: 260 });
  drawLineChart(document.getElementById('people-poverty'), POVERTY, { unit: '%', cssHeight: 260, color: '#c4552d', fill: 'rgba(196,85,45,0.10)' });
}

// page-home.js — the home page of Nusantara in Numbers.
// Above the fold: the six headline indicators for 2024, then the GDP chart,
// then where the people live, then the latest releases. Every figure names
// its source and year where it appears.

import {
  HEADLINE_INDICATORS, GDP_GROWTH, INFLATION, REGIONS,
  regionShare, RELEASES,
} from './statistics-data.js';
import { drawBarChart, drawLineChart, drawShareBars } from './chart-renderer.js';
import { kpiCard, chartCard, sourceLine, sectionOpen, sectionClose } from './render-helpers.js';

export function renderPage(container) {
  const kpis = HEADLINE_INDICATORS.map((indicator, i) => kpiCard(indicator, i === 2)).join('');
  const releases = RELEASES.slice(0, 4).map((r) =>
    '<li><div class="release-date">' + r.date + ' · ' + r.source + '</div>' +
    '<h3>' + r.title + '</h3><p>' + r.detail + '</p></li>').join('');
  const regionRows = REGIONS.map((region) => ({
    label: region, share: regionShare(region),
  }));

  container.innerHTML =
    '<h1 class="page-title">Indonesia in numbers, 2024</h1>' +
    '<p class="page-lede">281.6 million people, 38 provinces, one economy growing 5.03% a year. ' +
    'The headline figures first — then the detail, one section at a time.</p>' +
    '<div class="kpi-grid">' + kpis + '</div>' +
    sectionOpen('The economy at a glance', 'Real GDP growth, 2015–2024, and consumer-price inflation, December year-on-year.') +
    '<div class="two-col">' +
    chartCard('home-gdp-chart', 'GDP growth, 2015–2024', 'Percent change on the previous year, constant prices.') +
    chartCard('home-inflation-chart', 'Inflation, 2015–2024', 'Consumer Price Index, December, year-on-year.') +
    '</div>' +
    sourceLine('BPS — Statistics Indonesia, 2024. The 2020 bar is the pandemic contraction, −2.07%.') +
    sectionClose() +
    sectionOpen('Where the people live', 'Share of the 281.6 million people in each island group, mid-2024.') +
    chartCard('home-regions-chart', 'Population by island group', 'Percent of the national population. Java alone holds 55.7%.', 300) +
    sourceLine('BPS provincial population estimates, mid-2024; shares computed from the 38-province table on the Provinces page.') +
    '<div class="callout"><p><strong>Java holds 156.9 million people — 55.7% of Indonesia</strong> — on 6.6% of its land. ' +
    'The other 44.3% live across Sumatra, Kalimantan, Sulawesi, the Lesser Sunda Islands, Maluku and Western New Guinea.</p></div>' +
    sectionClose() +
    sectionOpen('Latest releases', 'The newest figures published on this portal.') +
    '<ul class="release-list">' + releases + '</ul>' +
    '<p><a href="#/releases">All eight releases &rarr;</a></p>' +
    sectionClose() +
    sectionOpen('Explore the sections', 'Every page below is one link away.') +
    '<p><a href="#/population">Population</a> — the pyramid, the ten-year trend and all 38 provinces &nbsp;·&nbsp; ' +
    '<a href="#/economy">Economy</a> — GDP by sector and foreign trade &nbsp;·&nbsp; ' +
    '<a href="#/people">People</a> — jobs, poverty, health and schooling &nbsp;·&nbsp; ' +
    '<a href="#/provinces">Provinces</a> — search and sort the full table &nbsp;·&nbsp; ' +
    '<a href="#/about">Sources &amp; methods</a> — where every number comes from.</p>' +
    sectionClose();

  drawBarChart(document.getElementById('home-gdp-chart'), GDP_GROWTH, { unit: '%', cssHeight: 260 });
  drawLineChart(document.getElementById('home-inflation-chart'), INFLATION, { unit: '%', cssHeight: 260 });
  drawShareBars(document.getElementById('home-regions-chart'), regionRows, { cssHeight: 300 });
}

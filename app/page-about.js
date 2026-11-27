// page-about.js — Sources & methods.
// Where every number comes from, how each indicator is defined, and what
// this portal is (independent, original, offline) and is not (affiliated
// with BPS or any government body).

import { sectionOpen, sectionClose } from './render-helpers.js';

const METHODS = [
  { indicator: 'Population', method: 'BPS mid-year population projection, 2024 (281.6 million). The 2020 figure is the census count. Provincial populations are the BPS mid-2024 estimates for all 38 provinces; density and share are computed from them on this site.' },
  { indicator: 'GDP and growth', method: 'BPS national accounts, current and constant 2010 prices. GDP 2024: Rp22,139.0 trillion; growth 5.03%. Sector shares are the 2023 composition, the last year with the full 17-sector table published in one place.' },
  { indicator: 'Inflation', method: 'BPS Consumer Price Index, December year-on-year. 2024: 1.57%. The ten-year chart uses the December reading each year so the years compare like with like.' },
  { indicator: 'Unemployment', method: 'BPS National Labour Force Survey (Sakernas), August each year. 2024: 4.91% of a 152.11-million labour force. Formal/informal split and wages are from the same survey.' },
  { indicator: 'Poverty', method: 'BPS poverty profile, from the National Socio-Economic Survey (Susenas). September 2024: 8.57% (24.06 million people). The ten-year chart uses March figures; the Gini ratio (0.379) and extreme poverty (0.83%) are the 2024 releases.' },
  { indicator: 'Human development', method: 'BPS Human Development Index, 0–100 scale: 75.02 in 2024. Life expectancy at birth 74.2 years (women 76.7, men 71.6). The UNDP HDI on the 0–1 scale (0.728 in 2023) is a different scale and is not interchangeable.' },
  { indicator: 'Trade', method: 'BPS foreign-trade statistics, goods only. 2024: exports US$264.7 billion, imports US$233.7 billion, surplus US$31.0 billion.' },
  { indicator: 'Internet users', method: 'APJII (Indonesian Internet Service Providers Association) survey, 2024: 221.6 million users, 79.5% of the population.' },
  { indicator: 'Age structure', method: 'BPS 2024 broad age bands: 0–14 years 24.6%, 15–64 years 68.5%, 65+ years 7.0%. The pyramid’s male/female split inside each band is this portal’s allocation of the published band totals, shown for readability; the band totals themselves are published BPS figures.' },
];

export function renderPage(container) {
  const rows = METHODS.map((m) =>
    '<tr><td><strong>' + m.indicator + '</strong></td><td style="text-align:left">' + m.method + '</td></tr>').join('');
  container.innerHTML =
    '<h1 class="page-title">Sources &amp; methods</h1>' +
    '<p class="page-lede">Every figure on this site names its source and year where it appears. ' +
    'This page collects the definitions behind them, so nothing has to be taken on trust.</p>' +
    sectionOpen('How each figure is made', 'All figures describe Indonesia in the reference year 2024, unless the figure itself says otherwise.') +
    '<div class="table-scroll"><table class="data" style="min-width:560px"><caption>Indicator methods</caption>' +
    '<thead><tr><th>Indicator</th><th>Method and source</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></div>' +
    sectionClose() +
    sectionOpen('About this portal', '') +
    '<p><strong>Nusantara in Numbers</strong> is an original, independent presentation of Indonesia’s official statistics. ' +
    'It is not affiliated with BPS — Statistics Indonesia, or with any government body. BPS is cited throughout only as the source of the figures, as the data requires.</p>' +
    '<p>The site is a set of static files. It works offline, sends no data anywhere, sets no cookies and runs no tracking. ' +
    'Its charts are drawn in the visitor’s browser from the site’s own data files; its text is written for this site; its design is its own.</p>' +
    '<p>Figures are rounded for display; underlying values are kept whole in the data file. Where a total is the sum of rounded parts, the parts may differ from the total by a rounding step — the provincial table notes its own totals.</p>' +
    '<p><a href="#/">Back to the home page &rarr;</a></p>' +
    sectionClose();
}

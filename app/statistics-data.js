// statistics-data.js — every figure on Nusantara in Numbers.
// All figures are Indonesia, sourced and dated where they are shown.
// Primary source: BPS — Statistics Indonesia (2024 releases), unless noted.
// Verified against published BPS figures 27–28 Nov 2026; see notes/sumber.md.

export const PORTAL_NAME = 'Nusantara in Numbers';
export const PORTAL_TAGLINE = "Indonesia's national statistics — every figure sourced, every year shown.";
export const REFERENCE_YEAR = 2024;

// Headline indicators shown on the home page. change is in percentage points
// against the previous year, except where the label says otherwise.
export const HEADLINE_INDICATORS = [
  { id: 'population', label: 'Population', value: '281.6', unit: 'million', change: '+0.9', changeLabel: 'on 2023', source: 'BPS, mid-2024 projection', year: 2024, note: '4th most populous country in the world' },
  { id: 'gdp', label: 'GDP', value: 'Rp22,139', unit: 'trillion', change: '+5.03%', changeLabel: 'real growth, 2024', source: 'BPS, 2024', year: 2024, note: 'US$1.40 trillion; US$4,960 per person' },
  { id: 'inflation', label: 'Inflation', value: '1.57', unit: '%', change: '−1.04 pp', changeLabel: 'on 2023 (2.61%)', source: 'BPS CPI, Dec 2024 y-on-y', year: 2024, note: 'Lowest December reading since 2021' },
  { id: 'unemployment', label: 'Open unemployment', value: '4.91', unit: '%', change: '−0.41 pp', changeLabel: 'on Aug 2023 (5.32%)', source: 'BPS Sakernas, Aug 2024', year: 2024, note: '7.48 million people; labour force 152.11 million' },
  { id: 'poverty', label: 'Poverty rate', value: '8.57', unit: '%', change: '−0.46 pp', changeLabel: 'on Mar 2024 (9.03%)', source: 'BPS, Sep 2024', year: 2024, note: '24.06 million people below the poverty line' },
  { id: 'hdi', label: 'Human Development Index', value: '75.02', unit: 'points', change: '+0.63', changeLabel: 'on 2023 (74.39)', source: 'BPS, 2024', year: 2024, note: 'Life expectancy 74.2 years' },
];

// Ten-year series, 2015–2024. Sources: BPS.
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

export const INFLATION = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const UNEMPLOYMENT = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 }, { year: 2017, value: 5.50 },
  { year: 2018, value: 5.34 }, { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const POVERTY = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 }, { year: 2017, value: 10.64 },
  { year: 2018, value: 9.82 }, { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 }, { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

export const POPULATION_SERIES = [
  { year: 2015, value: 255.5 }, { year: 2016, value: 258.7 }, { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 }, { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Exports and imports of goods, US$ billion. Source: BPS.
export const TRADE = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// GDP by sector, share of GDP at current prices. Source: BPS, 2023.
// The 2023 composition is used because it is the last year with the full
// 17-sector table published in one place; 2024 headline shares (manufacturing
// 18.98%, trade 13.07%) are noted on the Economy page.
export const GDP_SECTORS = [
  { sector: 'Manufacturing', share: 18.67 },
  { sector: 'Wholesale & retail trade', share: 12.94 },
  { sector: 'Agriculture, forestry & fishing', share: 12.53 },
  { sector: 'Mining & quarrying', share: 10.52 },
  { sector: 'Construction', share: 9.92 },
  { sector: 'Transportation & storage', share: 5.89 },
  { sector: 'All other sectors', share: 29.53 },
];

// Population by broad age band, millions, 2024. Source: BPS.
// Band totals are published BPS figures. The male/female split inside each
// band is this portal's allocation of the published band totals, and the
// Population page says so in its method note.
export const AGE_BANDS = [
  { band: '0–14', male: 35.4, female: 33.8, total: 69.2, share: 24.6 },
  { band: '15–64', male: 96.9, female: 95.9, total: 192.8, share: 68.5 },
  { band: '65+', male: 8.9, female: 10.7, total: 19.6, share: 7.0 },
];

// All 38 provinces. Population: BPS mid-2024 estimate. Area: km2 (BPS).
// Density is computed from population and area, never typed in.
export const PROVINCES = [
  { name: 'West Java', nameId: 'Jawa Barat', capital: 'Bandung', region: 'Java', areaKm2: 37045, population: 50345200 },
  { name: 'East Java', nameId: 'Jawa Timur', capital: 'Surabaya', region: 'Java', areaKm2: 48037, population: 41814500 },
  { name: 'Central Java', nameId: 'Jawa Tengah', capital: 'Semarang', region: 'Java', areaKm2: 34337, population: 37892300 },
  { name: 'North Sumatra', nameId: 'Sumatera Utara', capital: 'Medan', region: 'Sumatra', areaKm2: 72461, population: 15588500 },
  { name: 'Banten', nameId: 'Banten', capital: 'Serang', region: 'Java', areaKm2: 9353, population: 12431400 },
  { name: 'Jakarta', nameId: 'Daerah Khusus Ibukota Jakarta', capital: 'Central Jakarta', region: 'Java', areaKm2: 661, population: 10684900 },
  { name: 'South Sulawesi', nameId: 'Sulawesi Selatan', capital: 'Makassar', region: 'Sulawesi', areaKm2: 45331, population: 9463400 },
  { name: 'Lampung', nameId: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', areaKm2: 33570, population: 9419600 },
  { name: 'South Sumatra', nameId: 'Sumatera Selatan', capital: 'Palembang', region: 'Sumatra', areaKm2: 86772, population: 8837300 },
  { name: 'Riau', nameId: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', areaKm2: 89936, population: 6728100 },
  { name: 'West Sumatra', nameId: 'Sumatera Barat', capital: 'Padang', region: 'Sumatra', areaKm2: 42120, population: 5836200 },
  { name: 'West Kalimantan', nameId: 'Kalimantan Barat', capital: 'Pontianak', region: 'Kalimantan', areaKm2: 147037, population: 5695500 },
  { name: 'East Nusa Tenggara', nameId: 'Nusa Tenggara Timur', capital: 'Kupang', region: 'Lesser Sunda Islands', areaKm2: 46447, population: 5656000 },
  { name: 'West Nusa Tenggara', nameId: 'Nusa Tenggara Barat', capital: 'Mataram', region: 'Lesser Sunda Islands', areaKm2: 19676, population: 5646000 },
  { name: 'Aceh', nameId: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', areaKm2: 56835, population: 5554800 },
  { name: 'Bali', nameId: 'Bali', capital: 'Denpasar', region: 'Lesser Sunda Islands', areaKm2: 5590, population: 4433300 },
  { name: 'South Kalimantan', nameId: 'Kalimantan Selatan', capital: 'Banjarbaru', region: 'Kalimantan', areaKm2: 37135, population: 4273400 },
  { name: 'East Kalimantan', nameId: 'Kalimantan Timur', capital: 'Samarinda', region: 'Kalimantan', areaKm2: 126981, population: 4045900 },
  { name: 'Yogyakarta', nameId: 'Daerah Istimewa Yogyakarta', capital: 'Yogyakarta', region: 'Java', areaKm2: 3171, population: 3759500 },
  { name: 'Jambi', nameId: 'Jambi', capital: 'Jambi', region: 'Sumatra', areaKm2: 49027, population: 3724300 },
  { name: 'Central Sulawesi', nameId: 'Sulawesi Tengah', capital: 'Palu', region: 'Sulawesi', areaKm2: 61606, population: 3121800 },
  { name: 'Central Kalimantan', nameId: 'Kalimantan Tengah', capital: 'Palangka Raya', region: 'Kalimantan', areaKm2: 153444, population: 2809700 },
  { name: 'Southeast Sulawesi', nameId: 'Sulawesi Tenggara', capital: 'Kendari', region: 'Sulawesi', areaKm2: 36160, population: 2793100 },
  { name: 'North Sulawesi', nameId: 'Sulawesi Utara', capital: 'Manado', region: 'Sulawesi', areaKm2: 14500, population: 2701800 },
  { name: 'Riau Islands', nameId: 'Kepulauan Riau', capital: 'Tanjung Pinang', region: 'Sumatra', areaKm2: 8270, population: 2183300 },
  { name: 'Bengkulu', nameId: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', areaKm2: 20128, population: 2112200 },
  { name: 'Maluku', nameId: 'Maluku', capital: 'Ambon', region: 'Maluku Islands', areaKm2: 46158, population: 1945600 },
  { name: 'Bangka Belitung Islands', nameId: 'Kepulauan Bangka Belitung', capital: 'Pangkal Pinang', region: 'Sumatra', areaKm2: 16690, population: 1531500 },
  { name: 'West Sulawesi', nameId: 'Sulawesi Barat', capital: 'Mamuju', region: 'Sulawesi', areaKm2: 16595, population: 1503200 },
  { name: 'Central Papua', nameId: 'Papua Tengah', capital: 'Wanggar', region: 'Western New Guinea', areaKm2: 61073, population: 1472900 },
  { name: 'Highland Papua', nameId: 'Papua Pegunungan', capital: 'Jayawijaya', region: 'Western New Guinea', areaKm2: 51213, population: 1467000 },
  { name: 'North Maluku', nameId: 'Maluku Utara', capital: 'Sofifi', region: 'Maluku Islands', areaKm2: 32999, population: 1355600 },
  { name: 'Gorontalo', nameId: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', areaKm2: 12025, population: 1227800 },
  { name: 'Papua', nameId: 'Papua', capital: 'Jayapura', region: 'Western New Guinea', areaKm2: 82681, population: 1060600 },
  { name: 'North Kalimantan', nameId: 'Kalimantan Utara', capital: 'Tanjung Selor', region: 'Kalimantan', areaKm2: 70101, population: 739800 },
  { name: 'Southwest Papua', nameId: 'Papua Barat Daya', capital: 'Sorong', region: 'Western New Guinea', areaKm2: 39123, population: 627100 },
  { name: 'West Papua', nameId: 'Papua Barat', capital: 'Manokwari', region: 'Western New Guinea', areaKm2: 60275, population: 578700 },
  { name: 'South Papua', nameId: 'Papua Selatan', capital: 'Salor', region: 'Western New Guinea', areaKm2: 117849, population: 542100 },
];

export const TOTAL_POPULATION_MID_2024 = PROVINCES.reduce((sum, p) => sum + p.population, 0);

export function provinceDensity(province) {
  return province.population / province.areaKm2;
}

// Regional totals, computed from the province table.
export const REGIONS = ['Sumatra', 'Java', 'Lesser Sunda Islands', 'Kalimantan', 'Sulawesi', 'Maluku Islands', 'Western New Guinea'];

export function regionPopulation(region) {
  return PROVINCES.filter((p) => p.region === region).reduce((sum, p) => sum + p.population, 0);
}

// Latest releases of this portal. Dates are month precision; the Sakernas
// release date (5 November 2024) is the published BPS release date.
export const RELEASES = [
  { title: 'Economic Growth, Fourth Quarter 2024', detail: 'GDP grew 5.03% in 2024; Java contributed 57.02% of national GDP.', date: 'February 2025', source: 'BPS' },
  { title: 'Labour Force Situation, August 2024', detail: 'Open unemployment 4.91%; 7.48 million unemployed; 152.11 million in the labour force.', date: '5 November 2024', source: 'BPS Sakernas' },
  { title: 'Poverty Profile, September 2024', detail: 'Poverty 8.57%; 24.06 million people below the poverty line; Gini 0.379.', date: 'January 2025', source: 'BPS' },
  { title: 'Consumer Price Index, December 2024', detail: 'Inflation 1.57% year-on-year; the lowest December reading since 2021.', date: 'January 2025', source: 'BPS' },
  { title: 'Foreign Trade, December 2024', detail: 'Exports US$264.7 billion in 2024; imports US$233.7 billion; surplus US$31.0 billion.', date: 'January 2025', source: 'BPS' },
  { title: 'Human Development Index 2024', detail: 'HDI 75.02, up 0.63 points on 2023; life expectancy 74.2 years.', date: 'November 2024', source: 'BPS' },
  { title: 'Population Projection, Mid-2024', detail: '281.6 million people in 38 provinces; West Java the largest at 50.3 million.', date: '2024', source: 'BPS' },
  { title: 'Internet Users 2024', detail: '221.6 million people online — 79.5% of the population.', date: '2024', source: 'APJII' },
];

// Island-group shares of the population, for the home page.
export function regionShare(region) {
  return (regionPopulation(region) / TOTAL_POPULATION_MID_2024) * 100;
}

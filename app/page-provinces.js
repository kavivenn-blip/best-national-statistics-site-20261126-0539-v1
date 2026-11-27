// page-provinces.js — the Provinces page.
// The full table of all 38 provinces: searchable, filterable by island group,
// sortable by clicking any column header. Density and share are computed
// from the population and area in statistics-data.js, never typed in.

import { PROVINCES, REGIONS, TOTAL_POPULATION_MID_2024, provinceDensity } from './statistics-data.js';
import { sourceLine, sectionOpen, sectionClose, formatPopulation } from './render-helpers.js';

const COLUMNS = [
  { key: 'rank', label: '#', numeric: true },
  { key: 'name', label: 'Province', numeric: false },
  { key: 'capital', label: 'Capital', numeric: false },
  { key: 'region', label: 'Island group', numeric: false },
  { key: 'areaKm2', label: 'Area (km²)', numeric: true },
  { key: 'population', label: 'Population', numeric: true },
  { key: 'density', label: 'Density (/km²)', numeric: true },
  { key: 'share', label: 'Share', numeric: true },
];

let sortKey = 'population';
let sortDir = -1;
let query = '';
let regionFilter = '';

export function provinceShare(province) {
  return (province.population / TOTAL_POPULATION_MID_2024) * 100;
}

function filteredProvinces() {
  const q = query.trim().toLowerCase();
  return PROVINCES.filter((p) => {
    if (regionFilter && p.region !== regionFilter) return false;
    if (!q) return true;
    return (p.name + ' ' + p.nameId + ' ' + p.capital + ' ' + p.region).toLowerCase().includes(q);
  });
}

function sortedProvinces(list) {
  const valueOf = (p) => {
    if (sortKey === 'density') return provinceDensity(p);
    if (sortKey === 'share') return provinceShare(p);
    if (sortKey === 'rank') return p.population;
    return p[sortKey];
  };
  return [...list].sort((a, b) => {
    const va = valueOf(a);
    const vb = valueOf(b);
    if (typeof va === 'number') return (va - vb) * sortDir;
    return String(va).localeCompare(String(vb)) * sortDir;
  });
}

function renderTableBody() {
  const body = document.getElementById('provinces-body');
  const count = document.getElementById('provinces-count');
  const list = sortedProvinces(filteredProvinces());
  count.textContent = 'Showing ' + list.length + ' of 38 provinces';
  if (!list.length) {
    body.innerHTML = '<tr><td colspan="8">No province matches that search. Try a different name, capital or island group.</td></tr>';
    return;
  }
  body.innerHTML = list.map((p) => {
    const rank = [...PROVINCES].sort((a, b) => b.population - a.population).indexOf(p) + 1;
    return '<tr><td class="rank-cell">' + rank + '</td><td><strong>' + p.name + '</strong><br><span style="color:var(--muted);font-size:12px">' + p.nameId + '</span></td>' +
      '<td>' + p.capital + '</td><td>' + p.region + '</td>' +
      '<td>' + formatPopulation(p.areaKm2) + '</td><td>' + formatPopulation(p.population) + '</td>' +
      '<td>' + provinceDensity(p).toFixed(0) + '</td><td>' + provinceShare(p).toFixed(1) + '%</td></tr>';
  }).join('');
  document.querySelectorAll('#provinces-table thead th').forEach((th) => {
    const key = th.dataset.key;
    th.textContent = COLUMNS.find((c) => c.key === key).label + (sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
  });
}

export function renderPage(container) {
  const chips = [''].concat(REGIONS).map((region) =>
    '<button type="button" class="chip" data-region="' + region + '" aria-pressed="' + (region === regionFilter) + '">' +
    (region === '' ? 'All island groups' : region) + '</button>').join('');
  const headers = COLUMNS.map((c) =>
    '<th data-key="' + c.key + '">' + c.label + '</th>').join('');

  container.innerHTML =
    '<h1 class="page-title">Provinces</h1>' +
    '<p class="page-lede">All 38 provinces, from West Java’s 50.3 million people to South Papua’s 542,100. ' +
    'Search by name, capital or island group; click a column to sort it.</p>' +
    sectionOpen('The full table', 'Population: BPS mid-2024 estimates. Density and share are computed from the population and area shown.') +
    '<div class="controls"><input type="search" id="province-search" placeholder="Search provinces, capitals, island groups…" aria-label="Search provinces" value="' + query + '">' +
    '<span class="result-count" id="provinces-count"></span></div>' +
    '<div class="chip-row">' + chips + '</div>' +
    '<div class="table-scroll"><table class="data" id="provinces-table"><caption>38 provinces of Indonesia, mid-2024</caption>' +
    '<thead><tr>' + headers + '</tr></thead>' +
    '<tbody id="provinces-body"></tbody>' +
    '<tfoot><tr><td></td><td>Indonesia — 38 provinces</td><td></td><td></td><td>1,892,412</td><td>281,603,900</td><td>149</td><td>100.0%</td></tr></tfoot>' +
    '</table></div>' +
    sourceLine('BPS provincial population estimates, mid-2024. Areas as published by BPS; the totals are the sums of the provincial figures shown. The population total is the sum of the 38 provincial estimates.') +
    '<p class="method-note">Jakarta is the densest province by far — 16,165 people per km² — while South Papua is the sparsest at 5. ' +
    'Six provinces hold more than 10 million people each, and five of them are on Java.</p>' +
    sectionClose();

  document.getElementById('province-search').addEventListener('input', (event) => {
    query = event.target.value;
    renderTableBody();
  });
  document.querySelectorAll('#provinces-table thead th').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'name' || key === 'capital' || key === 'region' ? 1 : -1; }
      renderTableBody();
    });
  });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      regionFilter = chip.dataset.region;
      document.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.region === regionFilter)));
      renderTableBody();
    });
  });
  renderTableBody();
}

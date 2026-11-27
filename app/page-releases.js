// page-releases.js — the Releases page. Every release on the portal, newest
// first, with its date and its source. Dates are month precision, except the
// Sakernas release, whose published release date (5 November 2024) is given.

import { RELEASES } from './statistics-data.js';
import { sectionOpen, sectionClose } from './render-helpers.js';

export function renderPage(container) {
  const items = RELEASES.map((r) =>
    '<li><div class="release-date">' + r.date + ' · ' + r.source + '</div>' +
    '<h3>' + r.title + '</h3><p>' + r.detail + '</p></li>').join('');
  container.innerHTML =
    '<h1 class="page-title">Releases</h1>' +
    '<p class="page-lede">The newest figures on this portal, newest first. Each release names the ' +
    'survey or publication it comes from, so any figure can be traced back to its source.</p>' +
    sectionOpen('All releases', 'Eight releases cover the reference year 2024.') +
    '<ul class="release-list">' + items + '</ul>' +
    '<p class="method-note">Release dates follow the publisher’s calendar: BPS releases the labour-force ' +
    'figures about three months after the survey month, GDP about five weeks after the quarter ends, ' +
    'and the consumer-price index on the first working day of the following month.</p>' +
    sectionClose();
}

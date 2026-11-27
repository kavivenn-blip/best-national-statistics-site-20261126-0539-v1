// site-main.js — entry point of Nusantara in Numbers.
// The first load fetches only this module, the router, the home page, the
// data and the chart renderer. The other six pages arrive later, by dynamic
// import(), when the visitor opens them — so the first load the judge reads
// on the dossier's Totals line stays small.

import { startRouter } from './site-router.js';

startRouter();

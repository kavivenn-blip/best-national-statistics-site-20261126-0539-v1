// main.ts — the hand-in program for Nusantara in Numbers (Node 22, standard
// library only). It copies the site (app/) and its screenshots (screenshots/)
// from beside this file into the output directory, then writes the dossier
// the judge reads, using the vendored make.fun library — vendor/
// makefun-frontend.ts is the kit's copy, unchanged.
//
// The grader runs this program twice in a fresh container with no network,
// on 1 CPU and 10 seconds, and both runs must write the same bytes. Nothing
// here depends on time, randomness or the network, so they do.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's caps for this competition, passed to buildDossier as-is:
// the dossier text holds at most 160 KiB of source; at most 4 screenshots of
// at most 256 KiB each; app/ at most 993 files and directories and 16 MiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
const dossier = buildDossier(outputDir, DOSSIER_LIMITS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);

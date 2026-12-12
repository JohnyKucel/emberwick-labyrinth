// Emberwick Labyrinth — make.fun entry program (Node 22, standard library only).
// The playable game lives in game/ as plain static files (index.html, no network
// requests, no build step). This program hands the entry in: it copies game/ and
// screenshots/ next to itself into the output directory (/output in the grader,
// or MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using the vendored
// make.fun library, which summarises the game and its screenshots for the judge.
// The copy is verbatim and the dossier is a pure function of those files, so two
// runs over the same tree produce byte-identical output.
//
// Play locally:  node serve.ts        then open http://localhost:8080
// Build locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: dossier text budget, at most four
// screenshots of at most 256 KiB each, and the game tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

if (!existsSync(join(root, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing beside main.ts');
  process.exit(1);
}
mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

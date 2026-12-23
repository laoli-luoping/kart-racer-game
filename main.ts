// Lantern Grand Prix hand-in entrypoint (Node 22, no dependencies).
//
// The playable game is the static page in game/index.html. This program
// stages that page plus the four race screenshots into the output folder,
// sanity-checks the staging, and asks the vendored make.fun library to
// write dossier.json describing exactly what a judge's browser will load.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = join(root, 'game');
const shotsDir = join(root, 'screenshots');

function fail(message: string): never {
  console.error(`Lantern Grand Prix hand-in aborted: ${message}`);
  process.exit(1);
}

// Preflight: refuse to stage a dossier that cannot be played or judged.
if (!existsSync(join(gameDir, 'index.html'))) fail('game/index.html is missing');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(jpe?g|png)$/i.test(name))
  : [];
if (shots.length < 3 || shots.length > 4) {
  fail(`expected 3-4 screenshots, found ${shots.length}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// Caps handed to the dossier builder, mirroring the competition limits:
// four screenshots of at most 256 KiB each and a bounded text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`dossier.json written (${shots.length} screenshots staged).`);
} catch (err) {
  if (err instanceof DossierError) fail(err.message);
  throw err;
}

// FOURSEASONS ATLAS entrypoint, authored for best-open-world-game-20261224-0000.
// Copies game/ and screenshots/ beside this file into the output directory and
// writes dossier.json with the vendored make.fun builder. Deterministic: the
// same tree always produces byte-identical output, and no wall-clock value is
// read or written anywhere in this file.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));

// Prefer the harness-provided output dir, then /output, then a local out/
// fallback so a plain `node main.ts` on a dev box still succeeds (exit 0).
function pickOutput(): string {
  const wanted = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  try {
    mkdirSync(wanted, { recursive: true });
    return wanted;
  } catch {
    const fallback = join(here, 'out');
    mkdirSync(fallback, { recursive: true });
    return fallback;
  }
}

const out = pickOutput();

for (const part of ['game', 'screenshots']) {
  const src = join(here, part);
  if (existsSync(src)) {
    mkdirSync(join(out, part), { recursive: true });
    cpSync(src, join(out, part), { recursive: true });
  }
}

// Caps mirror the kit starter / scorer gate: text budget shapes dossier
// bytes; screenshot and game caps refuse entries the scorer would refuse.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`FOURSEASONS ATLAS dossier written to ${join(out, 'dossier.json')} (${dossier.length} bytes)`);

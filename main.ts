// KILNWARD entry packager for make.fun program/v1 (Node 22 stdlib only).
// Copies static game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (/output) and emits deterministic dossier.json.

import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const scorerCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function ensureReadablePermissions(targetDir: string): void {
  const stack = [targetDir];
  while (stack.length > 0) {
    const current = stack.pop()!;
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const fullPath = join(current, entry.name);
      const stat = lstatSync(fullPath);
      if (stat.isDirectory()) {
        try { chmodSync(fullPath, 0o755); } catch { /* ignore on read-only mount parents */ }
        stack.push(fullPath);
      } else if (stat.isFile()) {
        try { chmodSync(fullPath, 0o644); } catch { /* ignore */ }
      }
    }
  }
}

mkdirSync(outputDir, { recursive: true });

const destGame = join(outputDir, 'game');
const destShots = join(outputDir, 'screenshots');
mkdirSync(destGame, { recursive: true });
mkdirSync(destShots, { recursive: true });

cpSync(join(rootDir, 'game'), destGame, { recursive: true });
if (existsSync(join(rootDir, 'screenshots'))) {
  cpSync(join(rootDir, 'screenshots'), destShots, { recursive: true });
}

ensureReadablePermissions(destGame);
ensureReadablePermissions(destShots);

try {
  const dossierBytes = buildDossier(outputDir, scorerCaps);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossierBytes);
  try { chmodSync(dossierPath, 0o644); } catch { /* ignore */ }
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`kilnward main.ts: buildDossier rejected output: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

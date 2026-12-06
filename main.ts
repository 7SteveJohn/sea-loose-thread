import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const source = dirname(fileURLToPath(import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000
};

// /output can itself be a mount. Create it if needed; never remove it.
mkdirSync(destination, { recursive: true });
for (const name of ['game', 'screenshots']) {
  const target = join(destination, name);
  mkdirSync(target, { recursive: true });
  cpSync(join(source, name), target, { recursive: true, force: true });
}
try {
  writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, caps));
  console.log('Copied game/ and screenshots/; wrote dossier.json.');
} catch (error) {
  // Report every refusal supplied by the dossier library without disguising failure.
  const failures = error instanceof AggregateError ? error.errors : [error];
  for (const failure of failures) console.error(`Dossier refused: ${failure instanceof Error ? failure.message : String(failure)}`);
  process.exitCode = 1;
}

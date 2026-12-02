// Quote-tweet entry for the HanifF X engagement race on make.fun.
// The entry is the post itself: this program only hands POST.json to the
// grader by writing it into the output folder. It reads the file from the
// repository directory, checks that it names an X post address, and writes
// those same bytes out again. Nothing else is scored.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

function resolveDirs(): { botDir: string; outDir: string } {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return {
    botDir: process.env.MAKEFUN_BOT_DIR ?? scriptDir,
    outDir: process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, 'output'),
  };
}

const { botDir, outDir } = resolveDirs();

const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
const parsed = JSON.parse(raw) as { url?: unknown };
if (typeof parsed.url !== 'string' || !parsed.url.startsWith('https://x.com/')) {
  console.error('POST.json does not name an x.com post address.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), raw);
console.log(`POST.json written to ${join(outDir, 'POST.json')}`);

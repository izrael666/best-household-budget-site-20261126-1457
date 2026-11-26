// Hearth & Ledger — hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ and its screenshots in screenshots/.
// This program copies both into /output (or MAKEFUN_OUTPUT_DIR outside the
// grader) and writes /output/dossier.json with the kit's vendored library,
// which is the summary the judge reads: the screenshots, the first load's
// files and bytes, and the site's source. vendor/makefun-frontend.ts is the
// kit's copy, unchanged: the scorer rebuilds the dossier with its own copy
// and requires the two to match byte for byte.
//
// Run it locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy a directory tree in a fixed order so repeated runs write the same bytes.
function copyTree(src, dest) {
  mkdirSync(dest, { recursive: true });
  const names = readdirSync(src).sort();
  for (const name of names) {
    const from = join(src, name);
    const to = join(dest, name);
    if (statSync(from).isDirectory()) copyTree(from, to);
    else cpSync(from, to);
  }
}

mkdirSync(out, { recursive: true });
copyTree(join(here, 'app'), join(out, 'app'));
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) copyTree(join(here, 'screenshots'), join(out, 'screenshots'));

// The gate's caps, as the kit's scorer states them: at most 4 screenshots of
// at most 256 KiB each, app/ at most 993 files and directories and 16 MiB,
// and the dossier text at most 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);

// Report what was handed in, so a run can be checked at a glance: every
// output file with its size, and the dossier's own byte count.
function walk(dir, base) {
  const rows = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    const rel = base ? base + '/' + name : name;
    if (statSync(p).isDirectory()) rows.push(...walk(p, rel));
    else rows.push([rel, statSync(p).size]);
  }
  return rows;
}
const files = walk(out, '');
for (const [rel, size] of files) console.log('wrote ' + rel + ' (' + size + ' bytes)');
console.log('hand-in complete: ' + files.length + ' files');

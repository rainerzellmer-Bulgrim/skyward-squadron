// Baut aus src/*.js und der HTML-Vorlage eine einzelne spielbare Datei: docs/index.html
// Die Module werden in Dateinamen-Reihenfolge (00-, 01-, ...) verkettet und teilen sich einen Gültigkeitsbereich.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');

export function bundleJs() {
  return readdirSync(src)
    .filter(f => /^\d\d-.*\.js$/.test(f))
    .sort()
    .map(f => readFileSync(join(src, f), 'utf8'))
    .join('');
}

export function build() {
  const tpl = readFileSync(join(src, 'index.template.html'), 'utf8');
  const js = bundleJs();
  if (!tpl.includes('/*@@GAME@@*/')) throw new Error('Platzhalter /*@@GAME@@*/ fehlt in der Vorlage');
  const html = tpl.replace('/*@@GAME@@*/', () => js);
  mkdirSync(join(root, 'docs'), { recursive: true });
  writeFileSync(join(root, 'docs', 'index.html'), html);
  return { html, js };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { html } = build();
  console.log(`docs/index.html gebaut (${(html.length / 1024).toFixed(1)} KB)`);
}

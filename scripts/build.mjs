// Baut aus src/*.js und der HTML-Vorlage eine einzelne spielbare Datei: docs/index.html
// Die Module werden in Dateinamen-Reihenfolge (00-, 01-, ...) verkettet und teilen sich einen Gültigkeitsbereich.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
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

/* Kampagne II (src/k2): Kern samt Oberfläche, die Einsätze zu Fuß (boden), das Fliegen (flug) und je Akt eine eigene Datei, das Spiel lädt sie erst bei Bedarf nach.
   Jede Datei steckt in einer eigenen Hülle, damit sich ihre Namen nicht mit denen des Spiels beißen. */
export function bundleK2() {
  const k2 = join(src, 'k2'), lies = o => readdirSync(join(k2, o)).filter(f => /^[\da-z].*\.js$/.test(f)).sort().map(f => [f, readFileSync(join(k2, o, f), 'utf8')]);
  const huelle = js => `(() => {\n'use strict';\n${js}})();\n`;
  return { kern: huelle(lies('kern').map(([, js]) => js).join('')), boden: huelle(lies('boden').map(([, js]) => js).join('')), flug: huelle(lies('flug').map(([, js]) => js).join('')), akte: Object.fromEntries(lies('akte').map(([f, js]) => [+f.slice(0, 2), huelle(js)])) };
}

function buildK2({ kern, boden, flug, akte }) {
  const ziel = join(root, 'docs', 'k2'); let n = kern.length + boden.length + flug.length;
  rmSync(ziel, { recursive: true, force: true }); mkdirSync(join(ziel, 'schrift'), { recursive: true });
  writeFileSync(join(ziel, 'kern.js'), kern); writeFileSync(join(ziel, 'boden.js'), boden); writeFileSync(join(ziel, 'flug.js'), flug);
  for (const [nr, js] of Object.entries(akte)) { writeFileSync(join(ziel, `akt${String(nr).padStart(2, '0')}.js`), js); n += js.length; }
  for (const f of readdirSync(join(src, 'k2', 'schrift'))) copyFileSync(join(src, 'k2', 'schrift', f), join(ziel, 'schrift', f));
  return n;
}

export function build() {
  const tpl = readFileSync(join(src, 'index.template.html'), 'utf8');
  const k2 = bundleK2(), js = bundleJs().replace('@@K2V@@', createHash('sha256').update(JSON.stringify(k2)).digest('hex').slice(0, 10)); // neue Fassung, neue Adresse: sonst mischt der Browser Altes und Neues
  if (!tpl.includes('/*@@GAME@@*/')) throw new Error('Platzhalter /*@@GAME@@*/ fehlt in der Vorlage');
  const html = tpl.replace('/*@@GAME@@*/', () => js);
  mkdirSync(join(root, 'docs'), { recursive: true });
  writeFileSync(join(root, 'docs', 'index.html'), html);
  return { html, js, k2: buildK2(k2) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { html, k2 } = build();
  console.log(`docs/index.html gebaut (${(html.length / 1024).toFixed(1)} KB), docs/k2 (${(k2 / 1024).toFixed(1)} KB)`);
}

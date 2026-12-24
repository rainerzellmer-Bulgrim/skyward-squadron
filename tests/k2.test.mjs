// Kampagne II „Bleihimmel“: Daten prüfen, ganze Leben im Zeitraffer durchspielen, speichern und fortsetzen, Oberfläche durchklicken.
// Der große Lauf mit 10.000 Leben steht in scripts/simulator.mjs (npm run sim).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { bundleJs, bundleK2 } from '../scripts/build.mjs';
import { ladeK2, pruefeDaten, spieleLeben } from '../scripts/simulator.mjs';

const K = ladeK2();

test('K2: Daten sind in sich stimmig', () => {
  const { fehler } = pruefeDaten(K);
  assert.deepEqual(fehler, []);
  assert.ok(Object.keys(K.STN).length >= 170, 'alle Stationen geladen');
});

test('K2: 400 Leben laufen ohne Fehler und Sackgassen bis zum Ende', () => {
  for (let i = 1; i <= 400; i++) spieleLeben(K, i * 7919);
});

/* Ein Leben als Liste von Schritten; sichern: nach jedem Schritt wie beim Speichern durch JSON schicken */
function verlauf(saat, sichern) {
  let L = K.neuesLeben(saat), z = saat; const o = [], w = n => (z = z * 48271 % 2147483647) % n;
  for (let n = 0; n < 600; n++) {
    if (sichern) { const alt = JSON.stringify(L); K.schritt(L); L = JSON.parse(alt); } // Schritt angesehen, Handy ausgeschaltet, geladen
    let s = K.schritt(L); o.push(s.art + ' ' + (s.id || s.nr || '') + ' ' + L.d);
    if (s.art === 'ende') return o;
    if (s.art === 'weiche') { K.gehe(L, s.wege[w(s.wege.length)]); continue; }
    if (s.art === 'erbe') { K.uebernimm(L, s.wer[w(s.wer.length)]); continue; }
    if (s.art === 'tag') s = K.amTag(L, s, w(s.wahl.length));
    if (s.art !== 'szene' && s.art !== 'station') continue;
    const a = K.spiele(L, s); for (let q; q = a.weiter();) { if (q.k === 'wahl') a.waehle(w(q.o.length)); else if (q.t) o.push(q.t); }
  }
  throw new Error('Leben endet nicht');
}
test('K2: Ein geladenes Leben geht genauso weiter wie ein ungespeichertes', () => {
  for (const s of [3, 44, 505, 6006, 70007]) assert.deepEqual(verlauf(s, 1), verlauf(s, 0));
});

test('K2: Kein echter Mensch besetzt eine Rolle oder spricht nach seinem Tod', () => {
  for (const s of Object.values(K.SZ)) for (const m of (s.t || '').matchAll(/^(?:\{[^}]*\})?\s*([a-z_]+): /gm)) {
    const p = K.LEUTE[m[1]]; if (!p?.real) continue;
    const ende = s.z[1]; assert.ok(p.tod > s.z[0], `${p.n} spricht in ${s.id} nach dem Tod (${ende})`);
  }
});

test('K2: Jeder Akt hat ein Plakat, jede Schrift ihre Lizenz', () => {
  const js = readFileSync(new URL('../src/k2/kern/11-plakate.js', import.meta.url), 'utf8');
  for (let i = 0; i <= 13; i++) assert.match(js, new RegExp(`^  ${i}: \\{`, 'm'), 'Plakat ' + i);
  const o = readdirSync(new URL('../src/k2/schrift/', import.meta.url)); assert.ok(o.includes('LIZENZEN.txt'));
  const l = readFileSync(new URL('../src/k2/schrift/LIZENZEN.txt', import.meta.url), 'utf8');
  for (const f of o.filter(f => f.endsWith('.woff2'))) assert.ok(l.includes(f.replace('.woff2', '').replace('-fett', '')), f);
});

/* Spiel und Kampagne II zusammen, Canvas und DOM als Attrappen */
function boot(ls = new Map(), fehlt = '') {
  const noop = () => { }, pixel = (w, h) => ({ data: new Uint8ClampedArray(4), width: w, height: h });
  const ctx = new Proxy({}, { get: (_, k) => k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? s => ({ width: s.length * 9 }) : k === 'getImageData' ? (x, y, w, h) => pixel(w, h) : k === 'createImageData' ? pixel : k === 'getTransform' ? () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) : k === 'canvas' ? { width: 480, height: 800 } : noop, set: () => true });
  const el = () => ({ width: 480, height: 800, getContext: () => ctx, style: {}, addEventListener: noop, setPointerCapture: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 800 }) });
  const { kern, akte } = bundleK2(), quelle = { kern, ...Object.fromEntries(Object.entries(akte).map(([n, js]) => ['akt' + n.padStart(2, '0'), js])) }, geladen = [];
  const env = { window: {}, devicePixelRatio: 1, innerWidth: 480, innerHeight: 800, addEventListener: noop, requestAnimationFrame: noop, Path2D: class { moveTo() { } lineTo() { } closePath() { } rect() { } },
    localStorage: { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v) } };
  let lauf; // wird unten gesetzt: führt ein nachgeladenes Skript im Bereich des Spiels aus
  env.document = { getElementById: el, createElement: t => t === 'script' ? { remove: noop } : { width: 0, height: 0, getContext: () => ctx },
    head: { appendChild: s => { const n = s.src.match(/k2\/(\w+)\.js/)[1]; geladen.push(n); if (n === fehlt) s.onerror(); else { lauf(quelle[n]); s.onload(); } } } };
  env.window = env;
  const spiel = new Function(...Object.keys(env), bundleJs() + '\nreturn{lauf:s=>eval(s),k2Auf,k2R,wahlTap,wahlR,titleTap,render,appBack,WA,get st(){return st},get K2S(){return K2S}};')(...Object.values(env));
  lauf = spiel.lauf; return { spiel, geladen, ls };
}
/* Auswahl der Kampagne: laufen lassen, bis die Risskante steht */
const fahr = spiel => { for (let i = 0; i < 60 && spiel.st === 'wahl'; i++) spiel.wahlR(.03); };
const auf2 = async spiel => { spiel.wahlTap(240, 740); await ruhe(); fahr(spiel); };
const ruhe = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); await new Promise(r => setImmediate(r)); };

test('K2: Auswahl öffnet die zweite Kampagne, Akte kommen erst bei Bedarf, ganze Leben lassen sich zu Ende klicken', async () => {
  for (const saat of (process.env.SAAT || '.11 .37 .59 .83').split(' ')) {
    const { spiel, geladen, ls } = boot();
    assert.equal(spiel.st, 'wahl'); assert.deepEqual(geladen, []); spiel.wahlR(.016); await ruhe(); assert.deepEqual(geladen, ['kern'], 'die Auswahl holt nur den Kern, er druckt das Plakat');
    await auf2(spiel);
    assert.equal(spiel.st, 'k2'); assert.deepEqual(geladen, ['kern', 'akt00', 'akt01', 'akt02']);
    const U = globalThis.K2.buehne, B = U.B; spiel.k2R(); assert.equal(B.m, 'menue'); assert.equal(B.L, null);
    const alt = Math.random; Math.random = () => +saat; U.tipp(240, 640); Math.random = alt; await ruhe(); assert.equal(B.m, 'akt');
    let blatt = 0, heft = 0, letzt = 0;
    for (let n = 0; n < 6000 && B.m !== 'ende'; n++) {
      if (B.m === 'warten') { await ruhe(); continue; }
      if (B.m === 'akt') { B.pl = null; U.tipp(240, 300); continue; } // Drucken dauert ohne Grafikkarte zu lang
      for (const z of B.z) z.s = z.n; B.auf = 1;
      if (n % 40 === 0) { spiel.k2R(); B.auf = 1; }
      if (B.wahl) { blatt++; const kn = (U.zeig(0), B.auf = 1, B.wahl.kn), k = kn[n % kn.length]; assert.ok(k.y > 40 && kn.at(-1).y + kn.at(-1).h <= 800, `Knopf im Bild (${saat}, ${B.L.d}: ${B.wahl.join(' / ')})`); U.tipp(240, k.y + 10); continue; }
      if (n - letzt > 90) { letzt = n; U.tipp(452, 20); for (const x of [84, 196, 298, 396]) { U.tipp(x, 84); U.zeig(.016); heft++; } assert.ok(U.zurueck()); assert.equal(B.heft, null); }
      U.tipp(240, 400);
    }
    assert.equal(B.m, 'ende', `${saat}: ${B.z.map(z => z.t).join(' / ')}`); assert.ok(blatt > 20 && heft > 0, `${blatt} Fragen, ${heft} mal ins Heft`); U.zeig(.016);
    B.auf = 1; U.tipp(240, B.wahl.kn[0].y + 10); assert.equal(B.m, 'menue');
    const s = JSON.parse(ls.get('sq_k2')); assert.equal(s.v, 1); assert.equal(s.L, null); assert.equal(s.alben.length, 1);
    U.tipp(240, 690); await ruhe(); assert.equal(B.heft?.n, 3, 'Logbuch zeigt frühere Leben'); const kurz = B.heft.h; U.tipp(200, 130); await ruhe(); U.zeig(.016); assert.ok(B.heft.h > kurz + 300, 'aufgeklappt stehen die Stationen da'); U.tipp(200, 130); assert.equal(B.heft.h, kurz); assert.equal(spiel.appBack(), true); assert.equal(B.heft, null); assert.equal(spiel.st, 'k2');
    assert.ok([...ls.keys()].every(k => k === 'sq_k2' || k === 'sq_save'), 'Kampagne I behält ihren eigenen Spielstand');
    assert.equal(spiel.appBack(), true); assert.equal(spiel.st, 'wahl'); fahr(spiel); assert.equal(spiel.WA.q, 0); assert.match(spiel.WA.sag, /Logbuch/); assert.equal(spiel.appBack(), false, 'nur aus der Auswahl verlässt man die App'); spiel.render();
  }
});

test('K2: Jede Station und jede Szene hat ein Tuschebild, und jedes lässt sich zeichnen', async () => {
  const { spiel } = boot(); await auf2(spiel); const Z = globalThis.K2, L = K.neuesLeben(7); let n = 0;
  for (const s of [...Object.values(K.STN), ...Object.values(K.SZ)]) {
    if (!s.t) continue;
    const bilder = K.liesText(s.t).ops.filter(o => o.k === 'bild'), r = Object.fromEntries(Object.keys(s.rolle || {}).map(k => [k, 'willi'])), d = (s.z[0] + '-06-15').slice(0, 10);
    assert.ok(bilder.length || s.id === 'start', 'ohne Bild: ' + s.id); // vor dem Anfang steht nur die erste Frage, ihr Bild kommt aus der Bühne
    for (const o of bilder) { const b = Z.liesBild(o.t, p => r[p] ?? p); assert.deepEqual(b.fehler, [], s.id); const c = Z.tuBild(b, L, d, { saat: ++n, s: 1 }); assert.ok(c.width > 400, s.id); }
  }
  assert.ok(n > 500, n + ' Bilder');
});

test('K2: Leben fortsetzen nach dem Schließen, auch mitten in einem späten Akt', async () => {
  const L = K.neuesLeben(4711); let s; const w = (z => n => (z = z * 48271 % 2147483647) % n)(99);
  while (L.akt < 7) { const vor = JSON.stringify(L); s = K.schritt(L); if (s.art === 'ende') throw new Error('zu früh'); if (s.art === 'akt' && s.nr >= 7) { Object.assign(L, JSON.parse(vor)); break; }
    if (s.art === 'weiche') K.gehe(L, s.wege[w(s.wege.length)]); else if (s.art === 'erbe') K.uebernimm(L, s.wer[0]); else { if (s.art === 'tag') s = K.amTag(L, s, 0); if (s.art === 'szene' || s.art === 'station') { const a = K.spiele(L, s); for (let q; q = a.weiter();) if (q.k === 'wahl') a.waehle(w(q.o.length)); } } }
  const ls = new Map([['sq_k2', JSON.stringify({ v: 1, L, alben: [] })]]), { spiel, geladen } = boot(ls); await auf2(spiel);
  const U = globalThis.K2.buehne; assert.equal(U.B.L.d, L.d); U.tipp(240, 690); await ruhe(); await ruhe(); assert.equal(U.B.heft?.n, 0, 'Logbuch aus dem Menü'); assert.ok(geladen.includes('akt06'), 'mit den Akten bis heute'); assert.equal(U.B.heft.z.length, L.weg.length, 'jede Station steht im Lebenslauf'); assert.ok(U.zurueck());
  U.tipp(240, 570); await ruhe(); await ruhe();
  assert.ok(['blatt', 'akt'].includes(U.B.m), U.B.m); assert.ok(geladen.includes('akt07'));
});

test('K2: Kaputter Spielstand und fehlende Dateien bringen nichts zum Absturz', async () => {
  const a = boot(new Map([['sq_k2', '{kaputt']])); await auf2(a.spiel); assert.equal(a.spiel.st, 'k2'); assert.equal(globalThis.K2.buehne.B.L, null);
  const b = boot(new Map(), 'akt02'); await auf2(b.spiel); assert.equal(b.spiel.st, 'wahl'); assert.equal(b.spiel.K2S, 'fehlt'); b.spiel.render(); b.spiel.wahlTap(240, 100); fahr(b.spiel); assert.equal(b.spiel.st, 'title', 'Akanezora geht trotzdem');
});

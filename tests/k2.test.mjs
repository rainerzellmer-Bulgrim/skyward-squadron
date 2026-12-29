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
    const ende = s.z[1]; assert.ok(p.tod > s.z[0] || ((s.art === 'tag' || s.z[0] === s.z[1] && m.index < s.t.indexOf('\n! ')) && p.tod === s.z[0]), // am letzten Tag spricht er noch
       `${p.n} spricht in ${s.id} nach dem Tod (${ende})`);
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
  const { kern, boden, flug, akte } = bundleK2(), quelle = { kern, boden, flug, ...Object.fromEntries(Object.entries(akte).map(([n, js]) => ['akt' + n.padStart(2, '0'), js])) }, geladen = [];
  const env = { window: {}, devicePixelRatio: 1, innerWidth: 480, innerHeight: 800, addEventListener: noop, requestAnimationFrame: noop, Path2D: class { moveTo() { } lineTo() { } closePath() { } rect() { } },
    localStorage: { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v) } };
  let lauf; // wird unten gesetzt: führt ein nachgeladenes Skript im Bereich des Spiels aus
  env.document = { getElementById: el, createElement: t => t === 'script' ? { remove: noop } : { width: 0, height: 0, getContext: t => t === 'webgl' ? null : ctx },
    head: { appendChild: s => { const n = s.src.match(/k2\/(\w+)\.js/)[1]; geladen.push(n); if (n === fehlt) s.onerror(); else { lauf(quelle[n]); s.onload(); } } } };
  env.window = env;
  const spiel = new Function(...Object.keys(env), bundleJs() + '\nreturn{lauf:s=>eval(s),k2Auf,k2R,wahlTap,wahlR,titleTap,render,appBack,WA,get st(){return st},get K2S(){return K2S}};')(...Object.values(env));
  lauf = spiel.lauf; return { spiel, geladen, ls };
}
/* Auswahl der Kampagne: laufen lassen, bis die Risskante steht */
const fahr = spiel => { for (let i = 0; i < 60 && spiel.st === 'wahl'; i++) spiel.wahlR(.03); };
const auf2 = async spiel => { spiel.wahlTap(240, 740); await ruhe(); fahr(spiel); };
const warte = () => new Promise(r => setTimeout(r, 160)); // so lange steht „Es wird Nacht …“
const ruhe = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); await new Promise(r => setImmediate(r)); };

test('K2: Auswahl öffnet die zweite Kampagne, Akte kommen erst bei Bedarf, ganze Leben lassen sich zu Ende klicken', async () => {
  for (const saat of (process.env.SAAT || '.11 .37 .59 .83').split(' ')) {
    const { spiel, geladen, ls } = boot();
    assert.equal(spiel.st, 'wahl'); assert.deepEqual(geladen, []); spiel.wahlR(.016); await ruhe(); assert.deepEqual(geladen, ['kern'], 'die Auswahl holt nur den Kern, er druckt das Plakat');
    await auf2(spiel);
    assert.equal(spiel.st, 'k2'); assert.deepEqual(geladen, ['kern', 'akt00', 'akt01', 'akt02']);
    const U = globalThis.K2.buehne, B = U.B; spiel.k2R(); assert.equal(B.m, 'menue'); assert.equal(B.L, null);
    const alt = Math.random; Math.random = () => +saat; U.tipp(240, 570); Math.random = alt; await ruhe(); assert.equal(B.m, 'akt');
    let blatt = 0, heft = 0, letzt = 0;
    for (let n = 0; n < 6000 && B.m !== 'ende'; n++) {
      if (B.m === 'warten') { await ruhe(); if (B.sagt) await warte(); continue; }
      if (B.m === 'einsatz') { const q = B.mod.lauf.S; q.aus = q.D?.werk ? { motor: ['gehoert', 'gefunden'], draehte: ['gut', 'schief'], takt: ['gut', 'knapp', 'schief'], farbe: ['sauber', 'krumm', 'halb'], tunnel: ['durch', 'entdeckt'], schirm: ['gut', 'eilig'], scheune: ['ganz', 'halb'], stuhl: ['gelandet', 'zerschellt'], legende: ['durch', 'auf'], saison: ['knapp', 'verkauft'], taxi: ['genug', 'leer'], kommission: ['sauber', 'voll'], orgel: ['rein', 'schief'], billionen: ['satt', 'pleite'], versteck: ['gut', 'knapp'], klopf: ['tot', 'ertappt'], ei: ['gut', 'knapp'], schicht: ['soll', 'leer'], blatt: ['knapp', 'erkannt'], bericht: ['lesbar', 'nebel'], papiere: ['alle', 'kinder'], inventar: ['geschickt', 'leer'], appell: ['stehen', 'gefallen'], liverpool: ['alle', 'einige'], lupe40: ['flucht', 'batterie'], marken40: ['satt', 'fort'], kalt41: ['laeuft', 'steht'], camp43: ['oben', 'zerstreut'], saetze43: ['weiter', 'verraten'], gedeck42: ['leise', 'perl'], karam43: ['alles', 'nichts'], minna42: ['weiter', 'vorhang'], ruf43: ['rueber', 'stille'], waage42: ['gerecht', 'streit'], tonnen42: ['wahr', 'schoen'], minen39: ['gasse', 'verwundet'], wasser40: ['heim', 'boje'], zimmer40: ['still', 'geredet'], rezept40: ['durch', 'gekocht'], bar40: ['durch', 'leer'], dreissig44: ['viele', 'keiner'], nadel44: ['kaunas', 'rakete'], harmonika44: ['ganz', 'klopft'] }[q.D.werk][n % 2] : q.D.ausgaenge[n % 2]; for (let i = 0; i < 90 && B.m === 'einsatz'; i++) U.zeig(.05); assert.equal(B.m, 'blatt'); continue; } // eine Nacht zu Fuß oder ein Abend an der Werkbank, hier im Zeitraffer; Flüge werden ohne WebGL erzählt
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
    for (const o of bilder) for (const t of new Set([1, 2].map(i => o.t.replace(/\[([^[\]?]+)\?([^[\]|]*)(?:\|([^[\]]*))?\]/g, (...m) => (m[i + 1] || '').trim())))) { const b = Z.liesBild(t, p => r[p] ?? p); assert.deepEqual(b.fehler, [], s.id); const c = Z.tuBild(b, L, d, { saat: ++n, s: 1 }); assert.ok(c.width > 400, s.id); }
  }
  assert.ok(n > 500, n + ' Bilder');
});

test('K2: Leben fortsetzen nach dem Schließen, auch mitten in einem späten Akt', async () => {
  const L = K.neuesLeben(4711); let s; const w = (z => n => (z = z * 48271 % 2147483647) % n)(99);
  while (L.akt < 7) { const vor = JSON.stringify(L); s = K.schritt(L); if (s.art === 'ende') throw new Error('zu früh'); if (s.art === 'akt' && s.nr >= 7) { Object.assign(L, JSON.parse(vor)); break; }
    if (s.art === 'weiche') K.gehe(L, s.wege[w(s.wege.length)]); else if (s.art === 'erbe') K.uebernimm(L, s.wer[0]); else { if (s.art === 'tag') s = K.amTag(L, s, 0); if (s.art === 'szene' || s.art === 'station') { const a = K.spiele(L, s); for (let q; q = a.weiter();) if (q.k === 'wahl') a.waehle(w(q.o.length)); } } }
  const ls = new Map([['sq_k2', JSON.stringify({ v: 1, L, alben: [] })]]), { spiel, geladen } = boot(ls); await auf2(spiel);
  const U = globalThis.K2.buehne; assert.equal(U.B.L.d, L.d); U.tipp(240, 690); await ruhe(); await ruhe(); assert.equal(U.B.heft?.n, 0, 'Logbuch aus dem Menü'); assert.ok(geladen.includes('akt06'), 'mit den Akten bis heute'); assert.equal(U.B.heft.z.length, L.weg.length, 'jede Station steht im Lebenslauf'); assert.ok(U.zurueck());
  U.tipp(240, 510); await ruhe(); await ruhe();
  assert.ok(['blatt', 'akt'].includes(U.B.m), U.B.m); assert.ok(geladen.includes('akt07'));
});

test('K2: Kaputter Spielstand und fehlende Dateien bringen nichts zum Absturz', async () => {
  const a = boot(new Map([['sq_k2', '{kaputt']])); await auf2(a.spiel); assert.equal(a.spiel.st, 'k2'); assert.equal(globalThis.K2.buehne.B.L, null);
  const b = boot(new Map(), 'akt02'); await auf2(b.spiel); assert.equal(b.spiel.st, 'wahl'); assert.equal(b.spiel.K2S, 'fehlt'); b.spiel.render(); b.spiel.wahlTap(240, 100); fahr(b.spiel); assert.equal(b.spiel.st, 'title', 'Akanezora geht trotzdem');
});

test('K2: Die Probe „Niemandsland“ läuft aus dem Menü bis zur Meldung und rührt den Spielstand nicht an', async () => {
  const leben = JSON.stringify({ v: 1, L: { ...K.neuesLeben(5), d: '1913-04-02' }, alben: [] }), ls = new Map([['sq_k2', leben]]), { spiel, geladen } = boot(ls); await auf2(spiel); const Z = globalThis.K2, U = Z.buehne, B = U.B; U.zeig(.016);
  const bis = async (wahl = 0) => { for (let i = 0; i < 200 && B.m === 'blatt'; i++) { for (const z of B.z) z.s = z.n; B.auf = 1; if (B.wahl) { U.zeig(.016); B.auf = 1; const kn = B.wahl.kn; U.tipp(240, kn[Math.min(wahl, kn.length - 1)].y + 10); if (B.sagt) return; } else U.tipp(240, 400); } };
  const probe = async n => { U.tipp(240, 630); await ruhe(); assert.equal(B.m, 'proben'); U.zeig(.016); const w = B.proben.find(p => p.n === n);
    /* Jede Probe ist erreichbar, und keine Karte ist zu klein für den Finger */
    const da = new Set(); for (let akt = 1; akt <= 14; akt++) for (const teil of [0, 1, 2]) { B.pakt = akt; B.pteil = teil; U.zeig(.016); for (const k of U.probenKarten()) { da.add(k.id); assert.ok(k.h >= 40 && k.y + k.h <= 800, k.n); } } assert.equal(da.size, B.proben.length);
    B.pakt = w.akt; B.pteil = w.teil; U.zeig(.016); const k = U.probenKarten().find(p => p.n === n); assert.ok(k.y > 130 && k.y + k.h <= 800); U.tipp(k.x + 40, k.y + k.h / 2); await ruhe(); };
  assert.ok(!geladen.includes('boden'), 'kommt erst bei Bedarf'); await probe('Niemandsland'); assert.ok(!geladen.includes('boden')); assert.equal(B.m, 'blatt'); await bis(); await ruhe(); assert.ok(geladen.includes('boden')); await warte(); assert.equal(B.m, 'einsatz');
  const F = Z.boden, S = () => F.lauf.S, bild = n => { for (let i = 0; i < n; i++) U.zeig(1 / 40); }; bild(20); assert.equal(S().aus, '');
  /* zwei Daumen: links gehen, rechts zielen und loslassen */
  U.ab(100, 600, 1, 'touch', 0); U.zieh(100, 540, 1); U.ab(380, 600, 2, 'touch', 0); U.zieh(380, 550, 2); const y = S().held.y; bild(40); assert.ok(S().held.y < y - 3, 'er geht nach Norden'); assert.ok(S().held.zielt > 0, 'und zielt dabei'); U.los(380, 550, 2); bild(3); assert.equal(S().schuesse, 1); U.los(100, 540, 1); bild(20);
  U.ab(380, 600, 2, 'touch', 0); U.zieh(380, 550, 2); bild(5); U.zieh(382, 604, 2); bild(2); U.los(382, 604, 2); bild(3); assert.equal(S().schuesse, 1, 'zurück in die Mitte bricht ab');
  /* Zurück-Taste: Pause und weiter */
  assert.equal(spiel.appBack(), true); assert.equal(F.lauf.pause, 1); bild(3); assert.equal(spiel.appBack(), true); assert.equal(F.lauf.pause, 0);
  /* Das Blatt im Trichter setzt einen Merker, der Posten auch */
  S().held.x = 300; S().held.y = 1505; bild(4); assert.equal(B.m, 'blatt'); await bis(0); assert.equal(B.m, 'einsatz'); assert.equal(S().w.nl_wasser, 1);
  S().leute = S().leute.filter(m => !m.ki); S().held.x = S().egon.x = 250; S().held.y = 440; S().egon.y = 470; bild(4); assert.equal(B.m, 'blatt'); await bis(1); assert.equal(S().w.nl_pfiff, 1);
  S().held.y = 140; S().egon.y = 170; bild(4); assert.equal(S().aus, 'heim'); for (let i = 0; i < 400 && B.m === 'einsatz'; i++) U.zeig(.05); assert.equal(B.m, 'blatt'); assert.equal(Boolean(B.L.buch.nl_bein), true); await bis(2); assert.equal(B.m, 'menue'); assert.equal(ls.get('sq_k2'), leben); assert.equal(B.L.d, '1913-04-02');
  /* Gefangen: noch einmal ab dem letzten Punkt */
  await probe('Niemandsland'); await bis(); await ruhe(); await warte(); bild(2); S().held.wunden = 4; S().aus = 'gefangen'; for (let i = 0; i < 40; i++) U.zeig(.05); assert.equal(B.m, 'einsatz'); U.ab(240, 400, 1, 'touch', 0); assert.equal(S().aus, ''); assert.equal(S().held.wunden, 0); spiel.appBack(); U.ab(240, 380 + 3 * 64 + 20, 1, 'touch', 0); assert.equal(B.m, 'menue'); assert.equal(ls.get('sq_k2'), leben);
});

/* Einsatz zu Fuß: Akt und Station, in denen er spielt */
const ZUFUSS = { hundert: [5, 'fabr'], dorfweg: [5, 'balt'], minute: [5, 'zirk'], lichtaus: [6, 'pol'], etage: [7, 'lh33'], schatten: [7, 'netz'], seite350: [8, 'rep'], montag: [8, 'rep'], glas: [8, 'heim'], dach: [9, 'll'], werk: [9, 'll'], strasse: [9, 'frk'], brandwache: [9, 'ata41'], oliven: [9, 'kreta'], niemand: [9, 'kreta'],
  sechzig: [10, 'kess'], behaelter: [10, 'demj'], tueren: [10, 'vers'], rosen: [10, 'vers'], mondfeld: [10, 'res42'], geige: [10, 'strf'], campo: [10, 'sturm'],
  schnur: [11, 'berlin'], bendler44: [11, 'berlin'], vassieux44: [11, 'maq'], band44: [11, 'aeu'], jabo44: [11, 'norm'], weg44: [11, 'bao44'], lazarett44: [11, 'kg200'], mob44: [11, 'rv'] };
test('K2: Alle Blätter des Einsatzes lassen sich in jeder Antwort zu Ende spielen, auch die davor und danach', () => {
  const Z = {}; new Function('K2', bundleK2().boden)(Object.assign(Z, K)); let n = 0;
  for (const e in Z.boden.EINSAETZE) {
    const D = Z.boden.EINSAETZE[e], id = Object.values(K.SZ).find(s => new RegExp(`^! ${e}$`, 'm').test(s.t)).id, leben = vor => { const L = K.neuesLeben(3); L.d = K.SZ[id].z[0]; L.akt = L.d < '1917' ? 2 : L.d < '1918' ? 3 : 4; L.stn = { goole: 'gefa', nummer: 'boel', neunter_november: 'abst' }[id] || 'kag'; L.leute.egon = { kennt: 1 }; for (const k of vor) L.buch[k] = { d: L.d }; return L; };
    const spiel = (a, w, m) => { let z = 0; for (let q; q = a.weiter();) { z++; if (q.t && q.k !== 'bild') assert.doesNotMatch(q.t, /[§$[\]{}|]|undefined/); if (q.k === 'wahl') a.waehle(Math.min(w, q.o.length - 1)); if (q.k === 'einsatz' && m) a.melde(m); } n++; return z; };
    for (const [name, t] of Object.entries(D.szenen)) for (const vor of id === 'goole' ? [[], ['goole_gesagt'], ['goole_verschwiegen']] : [[], ['nl_egonweg'], ['bruch_geholfen']]) for (let w = 0; w < 3; w++) assert.ok(spiel(K.ablauf(leben(vor), t, {}), w) > 1, name);
    if (id === 'goole') { for (const aus of D.ausgaenge) for (const w of [{ goole_gesagt: 1, goole_stellt: 1, goole_hand: 1 }, { goole_gesagt: 1, goole_stellt: 1, goole_ungesehen: 1 }, { goole_verschwiegen: 1, goole_rutsche: 1 }, {}]) for (const i of [0, 1]) { const L = leben(['feuerschiff']); assert.ok(spiel(K.spiele(L, { art: 'szene', id, r: {} }), i, { aus, w, zahl: {} }) > 8, aus); assert.equal(Boolean(L.buch.flucht_heim), aus === 'heim'); assert.equal(L.bis, L.d, 'danach geht es weiter'); assert.equal(Boolean(L.buch.goole_hand), false); }
      for (let i = 0; i < 20; i++) { const L = leben([]); L.r = i * 7919; spiel(K.spiele(L, { art: 'szene', id, r: {} }), i % 2); assert.ok(L.buch.flucht_heim || L.buch.flucht_gefasst); } continue; }
    if (id === 'nummer') { for (const aus of D.ausgaenge) for (const wie of ['hilfe', 'lassen', 'fang']) for (const splitter of [0, 1]) for (const i of [0, 1]) { const L = leben([]), w = { ['nummer_' + wie]: 1, ...splitter && { nummer_splitter: 1 }, ...aus === 'heim' ? { nummer: 1 } : aus === 'leer' && wie === 'hilfe' ? { nummer_verzicht: 1 } : {} }; assert.ok(spiel(K.spiele(L, { art: 'szene', id, r: {} }), i, { aus, w, zahl: { zeit: 30 } }) > 8, aus);
        assert.equal(L.w.siege || 0, aus === 'heim' && !(splitter && i === 0) ? 1 : 0, `${aus} ${wie} ${splitter} ${i}`); assert.equal(Boolean(L.buch.nummer_behalten), Boolean(aus === 'heim' && splitter && i)); assert.equal(Boolean(L.buch.nummer_zettel), aus !== 'gefangen' && wie === 'fang' && i === 0); if (aus === 'gefangen') assert.equal(L.nach, 'lager17', 'danach geht es ins Lager'); }
      const B = leben([]); spiel(K.spiele(B, { art: 'szene', id, r: {} }), 2); assert.ok(!B.buch.nummer && !B.ges.nummer_post, 'wer nicht geht, holt auch nichts'); for (let i = 0; i < 20; i++) { const L = leben([]); L.r = i * 7919; spiel(K.spiele(L, { art: 'szene', id, r: {} }), 1); assert.ok(['nummer_hilfe', 'nummer_lassen', 'nummer_fang'].some(f => L.buch[f])); } continue; }
    if (e === 'achsel') { for (const [aus, w] of [['heim', { achselstuecke: 1 }], ['heim', { achselstuecke: 1, achsel_junge: 1 }], ['heim', { achselstuecke: 1, achsel_vater: 1 }], ['heim', { achsel_durch: 1, achsel_dran: 1 }], ['heim', { achsel_dran: 1 }], ['gefasst', { achselstuecke_gerissen: 1 }]]) for (const i of [0, 1]) { const L = leben([]); assert.ok(spiel(K.spiele(L, { art: 'szene', id, r: {} }), i, { aus, w, zahl: { zeit: 60 } }) > 8, aus); for (const f in w) assert.ok(L.buch[f], f); assert.equal(Boolean(L.ges.kalle_wieder || JSON.stringify(L).includes('kalle_wieder')), Boolean(w.achsel_junge), 'nur der Junge bringt sie wieder'); }
      for (let i = 0; i < 20; i++) { const L = leben([]); L.r = i * 7919; spiel(K.spiele(L, { art: 'szene', id, r: {} }), i % 2); assert.ok(['achselstuecke', 'achsel_dran', 'achselstuecke_gerissen'].some(f => L.buch[f])); } continue; }
    if (ZUFUSS[e]) { const E = K.EINS[e], alle = E.meldet.split(' '), hin = () => { const L = leben([]); [L.akt, L.stn] = ZUFUSS[e]; if (e === 'hundert') L.leute.willi = { kennt: 1 }; if (e === 'etage') L.leute.willi = { kennt: 1, weg: 'braun' }; return L; }, r = e === 'dorfweg' ? { fuehrer: 'dietz' } : {};
      for (const aus of D.ausgaenge) for (const w of [{}, ...alle.map(k => ({ [k]: 1 })), Object.fromEntries(alle.map(k => [k, 1]))]) { const wahl = K.liesText(K.SZ[id].t).ops.find(o => o.k === 'wahl')?.o.findIndex(q => /Hineingehen|hinübergehen|^Hinaufgehen/.test(q.t)) ?? 0, L = hin(), a = K.spiele(L, { art: 'szene', id, r }); assert.ok(spiel({ weiter: () => a.weiter(), melde: m => a.melde(m), waehle: i => a.waehle(Math.max(0, wahl)) }, 0, { aus, w, zahl: { zeit: 60, heil: 5, zahl: 91 } }) > 8, `${e} ${aus}`);
        if (e === 'hundert') { assert.equal(L.leute.willi.weg, aus === 'tuer' ? 'keine' : 'rot'); assert.equal(Boolean(L.buch.willi_abgefuehrt), !['tuer', 'dach'].includes(aus)); assert.ok(!L.leute.willi.tot, 'Willi überlebt immer'); } if (e === 'dorfweg') { assert.equal(Boolean(L.buch.dorf), aus === 'gefasst'); assert.equal(Boolean(L.buch.dorf_gewarnt), aus === 'wald'); } if (e === 'lichtaus') { assert.ok(JSON.stringify(L).includes('rosa33'), 'Rosa Hirsch kommt 1933 wieder'); assert.equal(Boolean(L.buch.licht_laken), Boolean(w.licht_laken)); } if (e === 'etage') { assert.ok(!L.leute.willi.tot, 'Willi überlebt immer'); assert.equal(Boolean(L.buch.gewarnt34), aus === 'bahn'); assert.equal(Boolean(L.buch.willi_haft34), aus === 'gefasst'); assert.equal(JSON.stringify(L).includes('blutwoche50'), aus === 'bahn' && Boolean(w.vier_buch), 'das Wachbuch kommt 1950 wieder'); } if (e === 'schatten') { assert.equal(Boolean(L.buch.nanni_fort36), aus !== 'gefasst'); assert.equal(Boolean(L.buch.nanni_marzahn36), aus === 'gefasst'); assert.ok(JSON.stringify(L).includes('nanni54'), 'Nanni kommt 1954 wieder'); } if (e === 'minute') assert.ok(L.buch.odeonsplatz && Boolean(L.buch.goering_geholfen) === Boolean(w.goering_geholfen)); }
      continue; }
    for (const aus of ['heim', 'allein', 'gefangen']) for (const w of [{ nl_bein: 1, nl_wasser: 1 }, { nl_beinab: 1, nl_granaten: 1, nl_wehrlos: 1, nl_wunden: 1 }, { nl_egonweg: 1, nl_keinschuss: 1 }]) for (const i of [0, 1]) assert.ok(spiel(K.spiele(leben([]), { art: 'szene', id, r: {} }), i, { aus, w, zahl: { zeit: 40 } }) > 8, aus);
    for (let i = 0; i < 20; i++) { const L = leben([]); L.r = i * 7919; spiel(K.spiele(L, { art: 'szene', id, r: {} }), i % 2); assert.ok(['nl_bein', 'nl_beinab', 'nl_egonweg', 'nl_gefangen'].some(f => L.buch[f]), 'auch erzählt hat die Nacht einen Ausgang'); }
  }
  assert.ok(n > 60);
});

test('K2: Die Nacht im Niemandsland gehört zum Leben: spielen, abbrechen, erzählen lassen, gefangen werden', async () => {
  const L0 = K.neuesLeben(21); Object.assign(L0, { akt: 2, d: '1916-11-15', stn: 'eind', bis: '1916-12-31', zug: 3, zu: [{ d: '1916-11-16', bis: '1916-11-16', s: 'niemandsland' }] }); L0.leute.egon = { kennt: 1, bez: 1 };
  const alt = JSON.stringify({ v: 1, L: L0, alben: [] }), ls = new Map([['sq_k2', alt]]), { spiel, geladen } = boot(ls); await auf2(spiel); const U = globalThis.K2.buehne, B = U.B;
  const waehle = i => { for (const z of B.z) z.s = z.n; U.zeig(.016); B.auf = 1; U.tipp(240, B.wahl.kn[i].y + 10); };
  const bis = async t => { for (let i = 0; i < 200; i++) { if (B.m !== 'blatt') return; for (const z of B.z) z.s = z.n; if (B.wahl && t.test(B.wahl[0])) return; if (B.wahl) waehle(0); else U.tipp(240, 400); } };
  const auf = async () => { U.tipp(240, 510); await ruhe(); assert.equal(B.m, 'blatt'); assert.equal(B.L.ges.niemandsland, 1); await bis(/^Losgehen/); assert.match(B.wahl[1], /erzählen/); };
  /* aufhören: Das Leben steht wieder vor der Szene */
  U.zeig(.016); await auf(); assert.ok(!geladen.includes('boden'), 'kommt erst beim Losgehen'); waehle(0); await ruhe(); assert.equal(B.m, 'warten'); await warte(); assert.equal(B.m, 'einsatz'); const F = globalThis.K2.boden, S = () => F.lauf.S;
  U.zeig(.02); spiel.appBack(); assert.equal(F.lauf.pause, 1); U.ab(240, 380 + 3 * 64 + 20, 1, 'touch', 0); assert.equal(B.m, 'menue'); assert.equal(ls.get('sq_k2'), alt); assert.equal(B.L.ges.niemandsland, undefined);
  /* spielen: Die Antwort im Trichter kommt erst am Ende in die Akte, Merker gar nicht */
  await auf(); waehle(0); await ruhe(); await warte(); S().leute = S().leute.filter(m => !m.ki); S().held.x = 300; S().held.y = 1505; for (let i = 0; i < 4; i++) U.zeig(.02); assert.equal(B.m, 'blatt'); await bis(/^Ihm das Wasser/); waehle(0); await bis(/^nichts$/); assert.equal(B.m, 'einsatz'); assert.equal(S().w.nl_wasser, 1); assert.equal(B.L.buch.nl_wasser, undefined);
  S().w.nl_laut = 1; S().aus = 'heim'; for (let i = 0; i < 60 && B.m === 'einsatz'; i++) U.zeig(.05); assert.equal(B.m, 'blatt'); for (const f of ['nl_wasser', 'nl_bein', 'nl_keinschuss']) assert.ok(B.L.buch[f], f); assert.equal(B.L.buch.nl_laut, undefined); assert.equal(B.L.buch.nl_bein.o, 'An der Ancre');
  for (let i = 0; i < 40 && B.L.d < '1916-11-17'; i++) { for (const z of B.z) z.s = z.n; if (B.wahl) waehle(0); else U.tipp(240, 400); await ruhe(); } assert.ok(B.L.d > '1916-11-16', 'das Leben geht weiter'); assert.ok(JSON.parse(ls.get('sq_k2')).L.buch.nl_bein, 'und ist gespeichert');
  /* gefangen: gleich danach ist er in England, und Egon ist fort */
  ls.set('sq_k2', alt); U.zurueck(); await auf(); waehle(0); await ruhe(); await warte(); S().aus = 'gefangen'; for (let i = 0; i < 40; i++) U.zeig(.05); U.ab(240, 380 + 2 * 64 + 20, 1, 'touch', 0); if (B.m === 'einsatz') F.lauf.fertig(S(), 'gefangen');
  assert.equal(B.m, 'blatt'); for (let i = 0; i < 40 && B.L.stn !== 'gefa'; i++) { for (const z of B.z) z.s = z.n; U.tipp(240, 400); } assert.equal(B.L.stn, 'gefa'); assert.equal(B.L.d, '1916-11-16'); assert.equal(B.L.leute.egon.fort, 1); assert.ok(B.L.buch.nl_gefangen);
  /* erzählen lassen */
  ls.set('sq_k2', alt); U.zurueck(); await auf(); const zeilen = B.z.length; waehle(1); assert.equal(B.m, 'blatt'); assert.ok(B.z.length > zeilen); await bis(/^nichts$/); assert.ok(['nl_bein', 'nl_beinab', 'nl_egonweg', 'nl_gefangen'].some(f => B.L.buch[f]));
});

test('K2: Aus England kommt nur nach Hause, wer durch den Hafen gekommen ist', () => {
  for (const [f, da] of [['flucht_heim', 'mjs jasta'], ['flucht_gefasst', ''], ['', '']]) {
    const L = K.neuesLeben(9); Object.assign(L, { akt: 2, d: '1916-12-31', stn: 'gefa', bis: '1916-12-31', zug: 99, zu: [] }); L.leute.hannes = { ...L.leute.hannes, fliegt: 1 }; if (f) L.buch[f] = { d: L.d };
    let s = K.schritt(L); while (s.art === 'tag' || s.art === 'szene' || s.art === 'akt') s = K.schritt(L); if (da) { assert.equal(s.art, 'weiche'); assert.deepEqual([...s.wege].sort(), da.split(' ').sort()); } else assert.equal(s.id, 'lager17', f || 'ohne Flucht');
  }
});
test('K2: Kein Modul überdeckt einen Bildschirmwert des Spiels', () => {
  const teile = bundleK2(), werte = ['W', 'H', 'XT', 'XB', 'SAT', 'SAB', 'VH', 'DPR', 'g', 'cv', 'st', 'full'];
  for (const t of ['kern', 'boden', 'flug']) for (const [i, z] of teile[t].split('\n').entries()) if (/^(?:const|let|function) /.test(z)) {
    let k = z, tief = 0, flach = ''; for (const c of k) { if ('([{'.includes(c)) tief++; if (!tief) flach += c; if (')]}'.includes(c)) tief--; } // nur die oberste Ebene der Zeile
    for (const w of werte) assert.ok(!new RegExp(`(?:^(?:const|let|function)|,) ${w}(?: =|$|,|;|\\()`).test(flach.split('=>')[0].split(';')[0] + ''), `${t}.js Zeile ${i + 1} überdeckt ${w}: ${k.slice(0, 90)}`); }
});

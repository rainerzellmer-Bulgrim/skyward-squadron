// Probespieler für die Einsätze zu Fuß (src/k2/boden): spielt ohne Bild und zeigt, ob ein Einsatz zu schaffen ist.
//   npm run fuss               alle Spielweisen, je 12 Versuche: Ausgang, Dauer, Wunden, Schüsse
//   npm run fuss -- 40         mehr Versuche
//   npm run fuss -- leise 77   ein Versuch als Protokoll (Spielweise, Saat)
// Er kennt den Weg, zielt ruhig und sieht nur, was Hannes sieht. Ein Mensch ist langsamer und vergesslicher.
import { fileURLToPath } from 'node:url';
import { bundleK2 } from './build.mjs';
import { ladeK2 } from './simulator.mjs';

export function ladeBoden(b = bundleK2()) { const K = ladeK2(b); new Function('K2', b.boden)(K); return K; }

const WEG = {
  links: [[388, 2400], [250, 2370], [240, 2150], [180, 1990], [420, 1920], [640, 1830], [640, 1760], [430, 1680], [300, 1510], [120, 1440], [90, 1300], [112, 1130], [96, 980], [150, 830], [256, 742], [392, 570], [236, 440], [250, 330], [250, 230], [260, 130], [260, 112]],
  mitte: [[388, 2400], [262, 2372], [388, 2140], [560, 1948], [640, 1830], [640, 1760], [560, 1424], [462, 1244], [560, 1120], [600, 960], [430, 868], [590, 716], [392, 570], [236, 440], [250, 330], [250, 230], [260, 130], [260, 112]],
};
/* Spielweisen: schiesst, weg, mg (holt das MG aus dem Wrack), stur (kümmert sich um nichts), laut (ruft die Parole falsch) */
export const WEISEN = { leise: { schiesst: 0 }, vorsichtig: {}, mitte: { weg: 'mitte' }, mg: { weg: 'mitte', mg: 1 }, laut: { laut: 1 }, stur: { stur: 1, weg: 'mitte' } };

/* Ein Versuch. bis: Abbruch nach so vielen Sekunden; beiBild(S, E) sieht jeden Schritt */
export function versuch(F, { saat = 1, weg = 'links', schiesst = 1, mg = 0, laut = 0, stur = 0, bis = 900, beiBild } = {}) {
  const D = F.EINSAETZE.niemandsland, S = F.neuerEinsatz(D, saat), dt = 1 / 30, h = S.held, e = S.egon, W = WEG[weg], weit = (a, b) => Math.hypot(a - h.x, b - h.y); let i = 0, lx = 0, ly = 0, seit = 0;
  while (!S.aus && S.t < bis) {
    if (S.szene) { const s = S.szene; S.szene = ''; if (s === 'trichter') S.w.nl_wasser = 1; if (s === 'posten') S.w[laut ? 'nl_laut' : 'nl_pfiff'] = 1; if (s === 'allein') S.w[e.fort ? 'nl_bleibt' : 'nl_zurueck'] = 1; continue; }
    const E = { sx: 0, sy: 0 }, geh = (x, y, v) => { const d = weit(x, y) || 1; E.sx = (x - h.x) / d * v; E.sy = (y - h.y) / d * v; return d; }, feinde = S.leute.filter(m => m.ki && !m.tot && !m.fort && m.zustand !== 'haende'), kampf = feinde.some(m => m.zustand === 'kampf' && F.abst(m, h) < 420), ziel = feinde.filter(m => m.zustand === 'kampf' && m.sicht > .5 && F.abst(m, h) < 330).sort((a, b) => F.abst(a, h) - F.abst(b, h))[0], bombe = S.bomben.find(q => q.art === 'mills' && q.liegt && weit(q.x, q.y) < 88);
    if (h.verband && (h.wunden || !e.verbunden && F.abst(h, e) < 38)) E.verband = 1;
    if (bombe) { if (h.zieht) E.egon = 1; if (h.liegt) E.runter = 1; geh(h.x + (h.x - bombe.x) * 3 + 1, h.y + (h.y - bombe.y) * 3, 1); }
    else if (schiesst && kampf && h.mag + h.vorrat > 0) { if (h.zieht) E.egon = 1; if (!h.liegt) E.runter = 1; if (ziel) { E.zielt = 1; E.za = Math.atan2(ziel.y - h.y, ziel.x - h.x); if (h.zielt > .8) E.schuss = 1; } if (e.mg > 0 && !e.feuert) E.feuer = 1; }
    else if (F.leuchtet(S) && !stur) { if (!h.liegt) E.runter = 1; if (kampf && i < W.length) geh(...W[i], .6); }
    else if (mg && !e.mg && !S.weg[0]) geh(D.dinge[0].x, D.dinge[0].y, .5);
    else if (!e.fort && !h.zieht) { if (e.feuert) E.feuer = 1; if (h.liegt) E.runter = 1; if (geh(e.x, e.y, .6) < 30) E.egon = 1; }
    else { const nah = !stur && feinde.some(m => F.abst(m, h) < 230 && (m.sicht > .3 || m.v > 5)); if (nah !== !!h.liegt) E.runter = 1; if (i < W.length && geh(...W[i], 1) < 26) i++; }
    if (weit(lx, ly) > 12) { lx = h.x; ly = h.y; seit = S.t; } if (S.t - seit > 40 && !kampf) { i = Math.min(W.length - 1, i + 1); seit = S.t; } // steckt fest: nächster Punkt
    F.tick(S, E, dt); beiBild?.(S, E); S.rufe.length = S.tipps.length = S.fx.length = 0;
  }
  return { S, aus: S.aus || 'zeit', zeit: S.t, wunden: h.wunden, blut: e.blut, weg: e.fort ? 1 : 0, tote: S.gefallen, flucht: S.geflohen, alarme: S.alarme, schuesse: S.schuesse };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const F = ladeBoden().boden, [a, b] = process.argv.slice(2);
  if (WEISEN[a]) { let n = 0; const r = versuch(F, { ...WEISEN[a], saat: +b || 1, beiBild(S) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); for (const q of S.fx) if (['knall', 'wund', 'faellt', 'alarm', 'fund'].includes(q.art)) console.log(S.t.toFixed(1).padStart(6), '*', q.art, q.wer || ''); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, S.held.liegt ? 'liegt' : 'steht', 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.tot && !m.fort).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0}`).join(', ')); } } }); delete r.S; console.log(r); }
  else for (const [n, o] of Object.entries(WEISEN)) { const R = Array.from({ length: +a || 12 }, (_, i) => versuch(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(n.padEnd(11), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'wunden', 'blut', 'tote', 'flucht', 'alarme', 'schuesse'].map(k => `${k} ${m(k)}`)); }
}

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

/* ----- Einsätze ohne Waffe (Goole): von Versteck zu Versteck. w: hier wartet er, bis das nächste Stück frei ist ----- */
const PFAD = {
  loch: [[400, 2660], [290, 2560, 1], [290, 2380, 1], [322, 2320], [298, 2286, 1], [328, 2256], [330, 2205], [370, 2140], [426, 2085], [500, 2044, 1], [446, 2010], [440, 1945], [512, 1904, 1], [512, 1850]],
  links: [[240, 1840, 1], [232, 1790], [236, 1682, 1], [219, 1650], [212, 1582], [168, 1530], [60, 1555, 1], [20, 1540], [20, 1400, 1], [20, 1262, 1], [166, 1225], [166, 1070], [110, 1050, 1], [30, 985], [30, 925, 1], [170, 870, 1], [170, 720, 1]],
  rechts: [[600, 1822], [640, 1790], [661, 1722, 1], [735, 1741], [780, 1741], [820, 1710, 1], [820, 1560, 1], [820, 1440, 1], [820, 1262, 1], [700, 1254, 1, [770, 1050]], [640, 1226], [576, 1212], [576, 1085], [598, 1030, 1], [598, 985], [598, 930], [562, 875, 1], [620, 780], [668, 700, 1], [664, 615], [480, 600]],
  rutsche: [[220, 620], [204, 440, 1, [480, 345]], [268, 392], [280, 330], [286, 244]], planke: [[480, 560, 1], [470, 440, 1, [760, 350]], [536, 400], [540, 330], [572, 236]],
};
export const SCHLEICHEN = { ruhig: { weg: ['loch', 'links', 'rutsche'] }, planke: { weg: ['loch', 'links', 'planke'] }, bruecke: { weg: ['loch', 'rechts', 'rutsche'] }, gesagt: { weg: ['loch', 'links', 'planke'], sagt: 1 }, stur: { weg: ['loch', 'rechts', 'planke'], stur: 1 } };
export function schleiche(F, { saat = 1, weg, sagt = 0, stur = 0, bis = 1200, beiBild } = {}) {
  const S = F.neuerEinsatz(F.EINSAETZE.goole, saat), dt = 1 / 30, h = S.held, W = weg.flatMap(w => PFAD[w]), dist = (x, y) => Math.hypot(x - h.x, y - h.y); let wer = null, i = 0, warte = 0, steht = 0, lx = 0, ly = 0, geworfen = 0;
  /* Ist das Stück bis zum nächsten Versteck gerade unbeobachtet? */
  const frei = () => { let n = i, x = h.x, y = h.y, l = 0; const wach = S.leute.filter(m => m.ki && !m.fort); if (warte < 25 && wach.some(m => ['such', 'horch', 'kampf'].includes(m.zustand) && F.abst(m, h) < 330 && !(m === wer && S.t - geworfen < 9))) return false; do { const [a, b] = W[Math.min(n, W.length - 1)], q = Math.ceil(Math.hypot(a - x, b - y) / 25) || 1; for (let k = 1; k <= q; k++) { const X = x + (a - x) * k / q, Y = y + (b - y) * k / q; l += 25; for (const m of wach) { const t = Math.min(4, l / 48) * m.v, mx = m.x + Math.cos(m.a) * t, my = m.y + Math.sin(m.a) * t, d = Math.min(Math.hypot(mx - X, my - Y), Math.hypot((mx + m.x) / 2 - X, (my + m.y) / 2 - Y)), w = Math.atan2(Y - m.y, X - m.x) - m.a; if (d < 62 || d < 165 && Math.cos(w) > .2 && S.karte.frei(m.x, m.y, S.karte.z(m.x, m.y) + 22, X, Y, S.karte.z(X, Y) + 18)) return (wer = m, false); } } x = a; y = b; } while (n < W.length - 1 && !W[n++][2]); return true; };
  while (!S.aus && S.t < bis) {
    if (S.szene) { const s = S.szene; S.szene = ''; S.w[sagt ? 'goole_gesagt' : 'goole_verschwiegen'] = 1; if (s === 'kai' && S.w.goole_gesagt) S.w.goole_stellt = 1; continue; }
    const E = { sx: 0, sy: 0 }, geh = (x, y, v) => { const d = dist(x, y) || 1; E.sx = (x - h.x) / d * v; E.sy = (y - h.y) / d * v; return d; }, jagd = S.leute.filter(m => m.ki && !m.fort && m.zustand === 'kampf' && F.abst(m, h) < 300), ziel = W[Math.min(i, W.length - 1)], versteckt = i > 0 && W[i - 1][2];
    if (!stur && !jagd.length && versteckt && steht >= 0) { const s = S.leute.some(m => m.ki && !m.fort && F.abst(m, h) < 230 && m.sicht > .5); if (s !== !!h.liegt) E.runter = 1; } else if (h.liegt) E.runter = 1;
    if (stur) { if (geh(ziel[0], ziel[1], 1) < 26 && i < W.length) i++; }
    else if (jagd.length) { geh(ziel[0], ziel[1], 1); if (dist(ziel[0], ziel[1]) < 26 && i < W.length - 1) i++; }
    else { const letzt = i >= W.length - 1; if (S.w.goole_stellt && S.war.stellt5 === undefined) { /* wartet auf Tiedens */ } else if (versteckt && steht >= 0 && !frei() && warte < 45) { warte += dt; if (warte > (wer?.fix ? 3 : 16) && h.kohle > 0 && S.t - geworfen > 14 && wer) { const m = wer; { const q = Math.hypot(m.x - ziel[0], m.y - ziel[1]) || 1, [x, y] = W[i - 1][3] || [m.x + (m.x - ziel[0]) / q * 130, m.y + (m.y - ziel[1]) / q * 130]; E.zielt = 1; E.za = Math.atan2(y - h.y, x - h.x); E.zd = dist(x, y); if (h.zielt > .5) { E.schuss = 1; geworfen = S.t; } } } } else { steht = -1; if (geh(ziel[0], ziel[1], .72) < (ziel[2] ? 13 : 22) && i < W.length) { i++; steht = 0; warte = 0; } } }
    if (dist(lx, ly) > 10) { lx = h.x; ly = h.y; S.fest_ = S.t; } if (S.t - (S.fest_ || 0) > 70) { i = Math.min(W.length - 1, i + 1); S.fest_ = S.t; }
    F.tick(S, E, dt); beiBild?.(S, E, i); S.rufe.length = S.tipps.length = S.fx.length = 0;
  }
  return { S, aus: S.aus || 'zeit', zeit: S.t, alarme: S.alarme, wuerfe: S.wuerfe || 0, i, y: h.y, x: h.x };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const F = ladeBoden().boden, [a, b] = process.argv.slice(2);
  if (SCHLEICHEN[a]) { let n = 0; const r = schleiche(F, { ...SCHLEICHEN[a], saat: +b || 1, beiBild(S, E, i) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, i, 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.fort && F.abst(m, S.held) < 400).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0} ${m.merk.toFixed(2)}`).join(', ')); } } }); delete r.S; console.log(r); }
  else if (WEISEN[a]) { let n = 0; const r = versuch(F, { ...WEISEN[a], saat: +b || 1, beiBild(S) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); for (const q of S.fx) if (['knall', 'wund', 'faellt', 'alarm', 'fund'].includes(q.art)) console.log(S.t.toFixed(1).padStart(6), '*', q.art, q.wer || ''); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, S.held.liegt ? 'liegt' : 'steht', 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.tot && !m.fort).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0}`).join(', ')); } } }); delete r.S; console.log(r); }
  else { for (const [n, o] of Object.entries(SCHLEICHEN)) { const R = Array.from({ length: +a || 12 }, (_, i) => schleiche(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(('goole ' + n).padEnd(14), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'alarme', 'wuerfe'].map(k => `${k} ${m(k)}`), R.filter(r => r.aus !== 'heim').map(r => `${r.aus} (${r.x | 0}, ${r.y | 0})`).join(' ')); }
    for (const [n, o] of Object.entries(WEISEN)) { const R = Array.from({ length: +a || 12 }, (_, i) => versuch(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(n.padEnd(11), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'wunden', 'blut', 'tote', 'flucht', 'alarme', 'schuesse'].map(k => `${k} ${m(k)}`)); } }
}

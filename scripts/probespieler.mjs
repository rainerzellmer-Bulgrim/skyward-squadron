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
/* Berlin 1918: links durch die Höfe, rechts durch die Fabrik, unterwegs abtrennen, im Umzug mitgehen */
const PFAD18 = {
  hoefe: [[420, 2700], [300, 2700], [276, 2620], [218, 2540], [214, 2480, 1], [66, 2400], [64, 2300, 1], [58, 2240], [58, 2130, 1], [100, 2076, 1], [204, 2060], [204, 1990], [208, 1850], [206, 1760, 1], [134, 1726, 1], [206, 1676], [206, 1616], [140, 1546], [66, 1540], [66, 1420, 1], [66, 1346, 1]],
  kahn: [[110, 1262, 1], [204, 1250], [204, 1090], [120, 1060, 1], [120, 960, 1], [105, 950], [105, 880]], insel: [[736, 1024], [560, 1050], [430, 1070], [262, 1030, 1], [250, 950], [105, 950, 1], [105, 880]], wehr: [[105, 860], [105, 740], [150, 700, 1], [150, 560, 1], [160, 440], [160, 300, 1], [240, 200, 1], [250, 120], [420, 106]],
  fabrik: [[420, 2700], [540, 2700], [680, 2700], [768, 2590, 1], [768, 2500], [726, 2460, 1], [774, 2340], [774, 2220, 1], [774, 2090], [650, 2090, 1], [632, 2060], [640, 1880], [668, 1816, 1], [680, 1766], [624, 1752], [620, 1690, 1], [620, 1560], [670, 1550, 1], [676, 1440, 1], [768, 1420], [768, 1340, 1]], schleuse2: [[768, 1300], [714, 1290], [714, 1240], [714, 1090], [760, 1010, 1]],
  bucht: [[470, 1060], [424, 1040], [424, 960]], vater: [[424, 1290], [424, 1090], [424, 960]], heim: [[424, 900], [424, 860], [424, 700], [424, 120], [420, 104]],
};
export const ACHSEL = { hoefe: { weg: ['hoefe', 'kahn', 'wehr'] }, fabrik: { weg: ['fabrik', 'schleuse2', 'insel', 'wehr'] }, vater: { weg: ['fabrik', 'schleuse2', 'insel', 'vater', 'heim'], vater: 1 }, naht: { weg: ['hoefe', 'vater', 'heim'], naht: 1 }, junge: { weg: ['hoefe', 'kahn', 'wehr'], gibt: 1 }, umzug: { weg: ['bucht', 'heim'], zug: 1, vater: 1 }, stur: { weg: ['vater', 'heim'], stur: 1 } };
export function schleiche(F, { saat = 1, weg, sagt = 0, stur = 0, bis = 1200, beiBild, ein = 'goole', naht = 0, gibt = 0, zug = 0, vater = 0 } = {}) {
  const S = F.neuerEinsatz(F.EINSAETZE[ein], saat), dt = 1 / 30, h = S.held, W = weg.flatMap(w => (ein === 'goole' ? PFAD : PFAD18)[w]), dist = (x, y) => Math.hypot(x - h.x, y - h.y); let wer = null, i = 0, warte = 0, steht = 0, lx = 0, ly = 0, geworfen = 0;
  /* Ist das Stück bis zum nächsten Versteck gerade unbeobachtet? */
  const frei = () => { let n = i, x = h.x, y = h.y, l = 0; const wach = S.leute.filter(m => m.ki && !m.fort); if (warte < 25 && wach.some(m => ['such', 'horch', 'kampf'].includes(m.zustand) && F.abst(m, h) < 330 && !(m === wer && S.t - geworfen < 9))) return false; do { const [a, b] = W[Math.min(n, W.length - 1)], q = Math.ceil(Math.hypot(a - x, b - y) / 25) || 1; for (let k = 1; k <= q; k++) { const X = x + (a - x) * k / q, Y = y + (b - y) * k / q; l += 25; for (const m of wach) { const t = Math.min(4, l / 48) * m.v, mx = m.x + Math.cos(m.a) * t, my = m.y + Math.sin(m.a) * t, d = Math.min(Math.hypot(mx - X, my - Y), Math.hypot((mx + m.x) / 2 - X, (my + m.y) / 2 - Y)), w = Math.atan2(Y - m.y, X - m.x) - m.a; if (d < 62 || d < 165 && Math.cos(w) > .2 && S.karte.frei(m.x, m.y, S.karte.z(m.x, m.y) + 22, X, Y, S.karte.z(X, Y) + 18)) return (wer = m, false); } } x = a; y = b; } while (n < W.length - 1 && !W[n++][2]); return true; };
  while (!S.aus && S.t < bis) {
    if (S.szene && ein === 'achsel') { const s = S.szene; S.szene = ''; if (s === 'naht' || s === 'junge' && gibt) Object.assign(S.w, { achsel_ab: 1, achselstuecke: 1, ...(s === 'junge' && { achsel_junge: 1 }) }); if (s === 'vater') Object.assign(S.w, { achsel_vater_da: 1 }, vater && !S.w.achsel_ab ? { achsel_vater: 1, achsel_ab: 1, achselstuecke: 1 } : {}); continue; }
    if (S.szene) { const s = S.szene; S.szene = ''; S.w[sagt ? 'goole_gesagt' : 'goole_verschwiegen'] = 1; if (s === 'kai' && S.w.goole_gesagt) S.w.goole_stellt = 1; continue; }
    const E = { sx: 0, sy: 0 }, geh = (x, y, v) => { const d = dist(x, y) || 1; E.sx = (x - h.x) / d * v; E.sy = (y - h.y) / d * v; return d; }, jagd = S.leute.filter(m => m.ki && !m.fort && m.zustand === 'kampf' && F.abst(m, h) < 300), ziel = W[Math.min(i, W.length - 1)], versteckt = i > 0 && W[i - 1][2];
    if (!stur && !jagd.length && versteckt && steht >= 0) { const s = S.leute.some(m => m.ki && !m.fort && F.abst(m, h) < 230 && m.sicht > .5); if (s !== !!h.liegt) E.runter = 1; } else if (h.liegt) E.runter = 1;
    const reihe = zug && !S.frieden && S.leute.filter(m => m.deckt && m.geht && !m.fort), mit = reihe?.[7], mitte = mit && h.y > 1085 && !(mit.x > 600 && h.y < 1200) && [mit.x, mit.y];
    if (zug && !S.frieden && h.y > 1085 && !(mit?.x > 600 && h.y < 1200)) { if (S.t < 9) { if (dist(640, 2700) > 12) geh(640, 2700, .6); } else if (mitte && (mitte[0] < 660 || dist(...mitte) < 90)) { const d = dist(...mitte); geh(...mitte, d > 60 ? .8 : d > 10 ? .78 : .3); } }
    else if (naht && !S.frieden && S.getan.naht === undefined && W[i][1] < 2240) { if (dist(66, 2170) > 22) geh(66, 2170, .7); else { if (h.liegt) E.runter = 1; if (!S.tut) E.arbeit = 1; } }
    else if (S.frieden) { if (geh(ziel[0], ziel[1], .8) < 24 && i < W.length - 1) i++; }
    else if (stur) { if (geh(ziel[0], ziel[1], 1) < 26 && i < W.length) i++; }
    else if (jagd.length) { geh(ziel[0], ziel[1], 1); if (dist(ziel[0], ziel[1]) < 26 && i < W.length - 1) i++; }
    else { const letzt = i >= W.length - 1; if (S.w.goole_stellt && S.war.stellt5 === undefined) { /* wartet auf Tiedens */ } else if (versteckt && steht >= 0 && !frei() && warte < 45) { warte += dt; if (warte > (wer?.fix ? 3 : 16) && h.kohle > 0 && S.t - geworfen > 14 && wer) { const m = wer; { const q = Math.hypot(m.x - ziel[0], m.y - ziel[1]) || 1, [x, y] = W[i - 1][3] || [m.x + (m.x - ziel[0]) / q * 130, m.y + (m.y - ziel[1]) / q * 130]; E.zielt = 1; E.za = Math.atan2(y - h.y, x - h.x); E.zd = dist(x, y); if (h.zielt > .5) { E.schuss = 1; geworfen = S.t; } } } } else { steht = -1; if (geh(ziel[0], ziel[1], .72) < (ziel[2] ? 13 : 22) && i < W.length) { i++; steht = 0; warte = 0; } } }
    if (dist(lx, ly) > 10) { lx = h.x; ly = h.y; S.fest_ = S.t; } if (S.t - (S.fest_ || 0) > 70) { i = Math.min(W.length - 1, i + 1); S.fest_ = S.t; }
    F.tick(S, E, dt); beiBild?.(S, E, i); S.rufe.length = S.tipps.length = S.fx.length = 0;
  }
  return { S, aus: S.aus || 'zeit', zeit: S.t, alarme: S.alarme, wuerfe: S.wuerfe || 0, i, y: h.y, x: h.x };
}

/* ----- Die Nummer am Wrack: hinaus, arbeiten, solange die Batterie schießt, und zurück. art: hilfe, selbst, fang ----- */
const HIN = [[446, 1812], [416, 1712], [340, 1702], [250, 1688], [250, 1622], [300, 1560, 1], [410, 1400, 1], [240, 1300, 1], [330, 1130, 1], [332, 1050, 2], [332, 940], [330, 800, 1], [388, 742], [400, 690]], HER = [[388, 742], [330, 800, 1], [180, 850, 1], [150, 930], [150, 1090, 1], [240, 1300, 1], [130, 1470, 1], [250, 1610], [250, 1690], [340, 1702], [416, 1716], [430, 1760], [440, 1800]];
export const WRACK = { hilfe: { art: 'hilfe' }, selbst: { art: 'selbst' }, fang: { art: 'fang' }, ansehen: { art: 'hilfe', sieht: 1 }, laut: { art: 'selbst', stur: 1 } };
export function wrackgang(F, { saat = 1, art = 'hilfe', sieht = 0, stur = 0, bis = 900, beiBild } = {}) {
  const D = F.EINSAETZE.nummer, S = F.neuerEinsatz(D, saat), dt = 1 / 30, h = S.held, dist = (x, y) => Math.hypot(x - h.x, y - h.y); let W = HIN, i = 0, warte = 0, lx = 0, ly = 0, fest = 0, kehrt = 0;
  while (!S.aus && S.t < bis) {
    if (S.szene) { const s = S.szene; S.szene = ''; if (s === 'wrack') Object.assign(S.w, art === 'hilfe' ? { nummer_hilfe: 1 } : art === 'fang' ? { nummer_fang: 1, nummer_selbst: 1 } : { nummer_lassen: 1, nummer_selbst: 1 }); if (s === 'gabe') S.w.nummer = 1; if (s === 'loch') S.w.nummer_splitter = 1; if (s === 'umkehr') S.w.nummer_auf = 1; continue; }
    const E = { sx: 0, sy: 0 }, geh = (x, y, v) => { const d = dist(x, y) || 1; E.sx = (x - h.x) / d * v; E.sy = (y - h.y) / d * v; return d; }, wach = S.leute.filter(m => m.ki && !m.fried && !m.fort), jagd = wach.some(m => m.zustand === 'kampf' && !m.bleibt && F.abst(m, h) < 330), krach = S.wi[0].an, licht = F.leuchtet(S);
    if (S.w.nummer_kehrt && !kehrt) { kehrt = 1; W = HER; i = 0; }
    const arbeit = !kehrt && S.war.wrack !== undefined && D.arbeit.filter(q => !S.getan[q.id] && (q.id === 'sehen' ? sieht : q.id === 'heben' ? S.w.nummer_hilfe : S.w.nummer_selbst)).sort((a, b) => (b.id === 'sehen') - (a.id === 'sehen'))[0], z = W[Math.min(i, W.length - 1)], hier = i > 0 && W[i - 1][2];
    if (stur) { if (h.liegt) E.runter = 1; if (arbeit) { if (dist(arbeit.x, arbeit.y) < arbeit.r - 8) { if (!S.tut) E.arbeit = 1; } else geh(arbeit.x, arbeit.y, 1); } else if (geh(z[0], z[1], 1) < 24 && i < W.length) i++; }
    else if (jagd) { geh(z[0], z[1], 1); if (dist(z[0], z[1]) < 24 && i < W.length - 1) i++; if (h.liegt) E.runter = 1; }
    else if (licht) { if (!h.liegt) E.runter = 1; }
    else if (arbeit) { const nah = wach.some(m => F.abst(m, h) < 150 && m.sicht > .3); if (nah) { if (!h.liegt) E.runter = 1; } else if (dist(arbeit.x, arbeit.y) > arbeit.r - 8) { if (h.liegt) E.runter = 1; const um = arbeit.id === 'nummer' && h.x > 400 && h.y > 620 ? [372, 660] : arbeit.id === 'sehen' && h.y < 700 && h.x < 440 ? [440, 730] : [arbeit.x, arbeit.y]; geh(...um, .7); } else if (!!S.tut !== !!(krach || arbeit.licht)) E.arbeit = 1; }
    else {
      const nah = wach.filter(m => !m.bleibt && F.abst(m, h) < 250 && (m.sicht > .3 || m.v > 5)), quer = hier === 2 || z[2] === 2 ? wach.some(m => !m.bleibt && Math.abs(m.x - h.x) < 230) : 0, halt = (nah.some(m => F.abst(m, h) < 190) || quer || hier && nah.length) && warte < 26;
      if (halt) { warte += dt; if (!h.liegt) E.runter = 1; } else { if (h.liegt) E.runter = 1; if (geh(z[0], z[1], krach ? 1 : .72) < (z[2] ? 14 : 22) && i < W.length) { i++; warte = 0; } }
    }
    if (h.verband && h.wunden) E.verband = 1; if (dist(lx, ly) > 10 || S.tut) { lx = h.x; ly = h.y; fest = S.t; } if (S.t - fest > 60) { if (!arbeit) i = Math.min(W.length - 1, i + 1); fest = S.t; }
    F.tick(S, E, dt); beiBild?.(S, E, i); S.rufe.length = S.tipps.length = S.fx.length = 0;
  }
  return { S, aus: S.aus || 'zeit', zeit: S.t, alarme: S.alarme, wunden: h.wunden, x: h.x, y: h.y };
}

/* ----- 1919 und 1923: Wege als Liste von Schritten. [x, y] gehen, 'l' liegend, 'a' aufrecht, ['tu', id] arbeiten, ['wart', s], ['frei', x, y, r] warten, bis dort keiner ist. wahl: Antworten je Szene ----- */
const H_STRASSE = [[80, 2500], [240, 2500], [290, 2500], [396, 2440], [400, 2418], 'setz'], H_HOF = [[60, 2424], ['wurf', 260, 2470], ['frei', 136, 2370, 90, 12], [112, 2396], [112, 2260], ['frei', 230, 2100, 130, 14], [160, 2226], [300, 2214], ['frei', 290, 2080, 70, 14], [308, 2090], [350, 2086], [350, 2200], ['frei', 650, 2200, 130, 16], [440, 2216], [488, 2216], ['tu', 'klappe'], 'setz'];
const H_HIN = [[584, 1326], [582, 1380], 'l', [560, 1440], [500, 1440], [430, 1504], 'l', [390, 1504], [340, 1440], [270, 1424], [220, 1424], [150, 1400], 'a', [142, 1336], [142, 1290], [250, 1170]], H_HER = [[142, 1290], [142, 1340], 'l', [150, 1400], [220, 1424], [270, 1424], [340, 1440], [388, 1504], [430, 1504], [500, 1440], [560, 1440], 'a', [582, 1380], [584, 1326], [572, 1292], 'setz'];
const H_DACH = [[250, 1120], [270, 1062], 'setz', [560, 820], [540, 690], [430, 690], [420, 701], [340, 701], [210, 740], [107, 680], [107, 600], [107, 530], [170, 470], [251, 350], [251, 250], [110, 200], [72, 72]], H_OST = [[250, 1120], [270, 1062], 'setz', [560, 800], [551, 660], [551, 560], [580, 440], [611, 320], [611, 250], [400, 200], [250, 130], [72, 72]];
export const HUNDERT = {
  tuer: { ein: 'hundert', weg: [...H_STRASSE, ...H_HIN, ...H_HER, [360, 2470], [240, 2500], [60, 2480]], wahl: { haupt: 'hundert_tor hundert_freund', willi: 'hundert_tuer', treppe: 'hundert_treppe erwin_binde', pruefung: 'hundert_geprueft' }, soll: 'tuer' },
  dach: { ein: 'hundert', weg: [...H_STRASSE, ...H_HIN, ...H_DACH], wahl: { haupt: 'hundert_tor hundert_luege', willi: 'hundert_dach' }, soll: 'dach' }, ostdach: { ein: 'hundert', weg: [...H_STRASSE, ...H_HIN, ...H_OST], wahl: { haupt: 'hundert_tor', willi: 'hundert_dach' }, soll: 'dach' },
  hof: { ein: 'hundert', weg: [...H_HOF, ...H_HIN, ...H_DACH], wahl: { willi: 'hundert_dach' }, soll: 'dach' }, stur: { ein: 'hundert', weg: [...H_STRASSE, ...H_HIN.filter(q => q !== 'l' && q !== 'a'), ...H_DACH], wahl: { haupt: 'hundert_nein' }, stur: 1, soll: '' },
};
/* Kurland: am linken Waldrand hinauf, Schule, Tür für Tür, dann in den Wald */
const D_SCHULE = [[90, 2060], [90, 1900], [96, 1700], [96, 1540], ['frei', 380, 1500, 150, 16], [200, 1530], ['tu', 'k2']], D_WALD = [[110, 1540], [100, 1350], [100, 1000], [110, 860], ['frei', 160, 700, 200, 20], [130, 640], [230, 580], [380, 500], [380, 420], ['wart', 3]], D_ENDE = [[380, 300], [380, 140]];
export const DORF = {
  schule: { ein: 'dorfweg', weg: [...D_SCHULE, ...D_WALD, ['wart', 9], ...D_ENDE], soll: 'wald' },
  links: { ein: 'dorfweg', weg: [...D_SCHULE, [110, 1540], [96, 1620], [96, 1700], [90, 1880], ['frei', 380, 1810, 170, 16], [258, 1880], [262, 1824], ['tu', 'k0'], [258, 1880], [90, 1880], [96, 1700], [100, 1350], [100, 1190], ['frei', 380, 1290, 150, 16], [282, 1190], [284, 1124], ['tu', 'k4'], [284, 1190], [100, 1190], [100, 1000], ...D_WALD.slice(3), ['wart', 9], ...D_ENDE], wahl: { marta: 'dorf_muetze' }, soll: 'wald' },
  rechts: { ein: 'dorfweg', weg: [...D_SCHULE, ...D_WALD, ['wart', 6], [380, 580], [560, 590], ['frei', 640, 690, 200, 20], [660, 780], [660, 1290], [660, 1494], [580, 1500], ['frei', 380, 1450, 160, 16], [484, 1494], [480, 1424], ['tu', 'k3'], [484, 1494], [660, 1494], [660, 1290], [660, 860], ['frei', 640, 690, 190, 20], [660, 780], [560, 590], [380, 560], [380, 420], ['wart', 9], [380, 300], [380, 140]], soll: 'wald' },
  allein: { ein: 'dorfweg', weg: [...D_SCHULE.slice(0, 4), ...D_WALD, ...D_ENDE], soll: 'allein' }, stur: { ein: 'dorfweg', weg: [[380, 2200], [380, 1530], [200, 1530], ['tu', 'k2'], [380, 1530], [380, 1420], [488, 1416], ['tu', 'k3'], [380, 1416], [380, 600], [380, 130]], stur: 1, soll: '' },
};
/* München: liegen, solange geschossen wird, dann zwei Leute verbinden und durch die Gasse */
const M_ZIEH = (S, E, geh, dist) => { const e = S.egon, h = S.held; if (S.war.feuer === undefined || S.war.drin !== undefined) return 0; if (!h.liegt) { E.runter = 1; return 1; } if (!h.zieht) { if (geh(e.x, e.y, 1) < 32) E.egon = 1; } else if (h.y < 986) geh(268, 994, 1); else geh(160, 992, 1); return 1; }, M_WEG = [[268, 700], [268, 583], [50, 583]];
const M_ABWART = [[262, 1010], [200, 992], ['wart', 54]];
export const MINUTE = {
  junge: { ein: 'minute', je: M_ZIEH, weg: [[262, 1010], ['wart', 18], 'a', ['wart', 2], [200, 992], ['wart', 14], [270, 992], [318, 616], ['tu', 'huber'], [384, 760], ['tu', 'fahne'], ...M_WEG], soll: 'heim' },
  beide: { ein: 'minute', weg: [...M_ABWART, [270, 992], [430, 850], ['tu', 'goering'], [318, 616], ['tu', 'huber'], ...M_WEG], soll: 'heim' },
  weg: { ein: 'minute', weg: [...M_ABWART, [270, 992], ...M_WEG], soll: 'heim' }, stur: { ein: 'minute', weg: [['wart', 16], [340, 1000], [330, 640], [330, 1000], [330, 640], [330, 1000], [268, 600], [50, 583]], stur: 1, soll: '' },
};
/* Wedding: durch zwei Höfe, kriechend durch den Rohrgraben, klopfen oder nicht, dann die Küche */
const L_HOEFE = [[230, 2230], [300, 2190], ['wart', 6], ['frei', 235, 1990, 130, 30], [338, 2090], [338, 1940], [330, 1896], [392, 1896], [392, 1700], [355, 1650], [355, 1560]], L_GRABEN = [[300, 1500], 'l', [262, 1460], [300, 1400], [350, 1345], [400, 1290], [436, 1236], [466, 1192], [470, 1164], 'a', [470, 1120], ['wart', 2]];
const L_KLOPF = [['frei', 330, 1010, 230, 30], [350, 1090], [230, 1090], [160, 950], ['tu', 'klopf'], [250, 936], [440, 936]], L_TREPPE = [['frei', 560, 1000, 190, 26], [540, 960], [642, 930], 'setz', [376, 420]], L_TISCH = [[290, 420], [236, 600], ['tu', 'decke0'], [474, 600], ['tu', 'decke1'], [376, 414], ['tu', 'lampe'], ['wart', 9]];
export const LICHT = {
  tisch: { ein: 'lichtaus', weg: [...L_HOEFE, ...L_GRABEN, ...L_KLOPF, ...L_TREPPE, ...L_TISCH], wahl: { kueche: 'licht_tisch' }, soll: 'tisch' }, laken: { ein: 'lichtaus', weg: [...L_HOEFE, ...L_GRABEN, ...L_TREPPE, ['wart', 1], [240, 1270], [560, 1300], ['wart', 4]], wahl: { kueche: 'licht_laken', wagen: 'licht_durch' }, soll: 'laken' },
  stur: { ein: 'lichtaus', weg: [[230, 2200], [230, 1890], [390, 1890], [355, 1640], [355, 1400], [470, 1200], [470, 1100], [642, 930], 'setz', [376, 414], ['tu', 'lampe'], ['wart', 9]], wahl: { kueche: 'licht_tisch' }, stur: 1, soll: '' },
};
/* „Vierte Etage“ (30. Juni 1934): mit Schlüssel und Uniform im Ofen, barfuß und mit Buch, mit aufgebrochener Tür und ohne Hemd durch die Gärten, und stur ohne Eile */
const E_KUECHE = [[600, 1010], [560, 925], [474, 925], [474, 1078], [330, 1066], [290, 1060]], E_VORN = [[640, 2880], [330, 2874], [296, 2832], 'setz', ...E_KUECHE], E_HOF = [[670, 2850], [670, 2600], [590, 2550], [590, 2480], [430, 2502], [330, 2540], [312, 2612], 'setz', ...E_KUECHE], E_RAUS = [[410, 1078], [474, 1078], [474, 925], [560, 925], [616, 924], [604, 850], [604, 748], 'setz'],
  E_BUCH = [[410, 1078], [474, 1078], [474, 850], [400, 850], [214, 780], ['tu', 'buch'], [400, 850], [474, 850], [474, 925], [560, 925], [616, 924], [604, 850], [604, 748], 'setz'], E_OFEN = [[340, 1060], [180, 1060], [114, 1050], ['tu', 'ofen'], [180, 1060], [340, 1060]],
  E_HEMD = [[300, 450], [204, 440], [160, 372], [156, 290], [205, 266], [205, 205], [100, 205], [96, 126], ['tu', 'hemd'], [100, 205], [205, 205], [205, 268], [260, 290], [350, 324]], E_DRUEBEN = [[500, 352], [622, 360], [622, 440], [678, 540], [678, 562], 'setz'], E_ZUG = [[640, 2580], [640, 2480], [591, 2400], [591, 2322], [382, 2322], [382, 1470], [380, 1438], [140, 1410], [125, 1364]],
  E_LEINE = [[640, 2580], [640, 2480], [591, 2400], [591, 2330], ['frei', 560, 2322, 260, 30], [590, 2270], [590, 2110], [590, 1950], ['frei', 590, 1890, 230, 40], [590, 1835], [590, 1760], [470, 1650], [446, 1612], ['frei', 380, 1640, 240, 40], [326, 1660], [313, 1700], [313, 1752], [244, 1752], ['tu', 'hemd2'], [313, 1752], [313, 1700], [326, 1660], [382, 1650], [382, 1470], [380, 1438], [140, 1410], [125, 1364]];
const ETAGE = {
  ofen: { ein: 'etage', weg: [...E_VORN, ...E_OFEN, ...E_RAUS, ...E_HEMD, ['tu', 'tuer'], 'setz', ...E_DRUEBEN, ...E_ZUG], wahl: { wart: 'vier_rein vier_zabel_', willi: 'vier_ofen_ vier_auf_', zabel: 'vier_key vier_hoch_', kontrolle: 'vier_zettel_ vier_name' }, soll: 'bahn' },
  socken: { ein: 'etage', weg: [...E_VORN, ...E_BUCH, ...E_HEMD, ['tu', 'tuer'], 'setz', ...E_DRUEBEN, ...E_ZUG], wahl: { wart: 'vier_rein vier_zabel_', willi: 'vier_liegen_ vier_auf_', zabel: 'vier_key zabel_wahr vier_socken vier_hoch_', kontrolle: 'vier_name name_zabel' }, soll: 'bahn' },
  hof: { ein: 'etage', weg: [...E_HOF, ...E_OFEN, ...E_RAUS, ...E_HEMD, ['tu', 'tuer'], 'setz', ...E_DRUEBEN, ...E_ZUG], wahl: { wart: 'vier_hinten_', willi: 'vier_ofen_ vier_auf_', zabel: 'vier_key vier_hoch_', kontrolle: 'vier_name' }, soll: 'bahn' },
  brechen: { ein: 'etage', weg: [...E_VORN, ...E_RAUS, [300, 450], [362, 440], [362, 372], [350, 324], ['tu', 'brich'], 'setz', ...E_DRUEBEN, ...E_LEINE], wahl: { wart: 'vier_rein vier_zabel_', willi: 'vier_liegen_ vier_auf_', zabel: 'vier_brich vier_hoch_', kontrolle: 'vier_name' }, soll: 'bahn' },
  rennen: { ein: 'etage', weg: [...E_VORN, ...E_OFEN, ...E_RAUS, ...E_HEMD, ['tu', 'tuer'], 'setz', ...E_DRUEBEN, ...E_ZUG], wahl: { wart: 'vier_rein vier_zabel_', willi: 'vier_ofen_ vier_auf_', zabel: 'vier_key vier_hoch_', kontrolle: 'vier_renn' }, stur: 1, soll: '', offen: 1 },
  stur: { ein: 'etage', weg: [...E_VORN, [340, 1060], ['wart', 45], ...E_BUCH, ...E_HEMD, ['tu', 'tuer'], 'setz', ...E_DRUEBEN, ...E_ZUG], wahl: { wart: 'vier_rein vier_krause_', willi: 'vier_liegen_ vier_auf_', zabel: 'vier_key vier_hoch_', kontrolle: 'vier_name' }, stur: 1, soll: '' },
};
/* „Der Schatten“: ['dunkel'] wartet auf das Gewitter, ['mit', trupp, y] geht mit einer Gruppe, bis sie oberhalb von y ist, ['los', max] wartet, bis ihm keiner mehr nachgeht */
const S_HUT = [[330, 3270], [330, 3175], [100, 3168], [72, 3130], ['tu', 'spiegel'], [100, 3168], [330, 3172]], S_TUER = [[380, 3172], [455, 3120], [460, 2970], [400, 2930], [380, 2790], 'setz'], S_LIFT = [[330, 3270], [380, 3180], [560, 3175], [640, 3080], [664, 3050], 'setz'], S_PLATZ = [[440, 2560], [440, 2160]];
const S_RHEIN = [[540, 2156], [668, 2156], 'setz', [640, 1025], [250, 1025], [130, 1010], ['dunkel'], [92, 960], [92, 690], 'setz', [558, 1700], [550, 1500], [585, 1410], [590, 1352], 'setz'], S_PORTAL = [[575, 1500], [590, 1410], [590, 1352], 'setz'], S_WAND = [[560, 2080], [556, 1960], [548, 1890], [588, 1840], [588, 1600]], S_LINKS = [[250, 2150], [160, 2060], [152, 1720], [190, 1690], [190, 1640], [150, 1600], [150, 1480], [120, 1444], 'setz', [100, 545], [700, 545], 'setz'];
const S_ABBOTT = [[440, 380], [460, 310], [570, 240], [548, 198]], S_TUNNELHALLE = [[290, 390], [290, 200], [470, 190], [548, 198]];
const SCHATTEN = {
  gewitter: { ein: 'schatten', weg: [...S_HUT, ...S_TUER, ...S_PLATZ, ...S_RHEIN, ...S_ABBOTT], wahl: { spiegel: 'eismann36 gesehen_', portal: 'faehnchen36 portal_', sperre: 'ab_', frage: 'nanni_allein36' }, soll: 'zug' },
  lift: { ein: 'schatten', weg: [...S_LIFT, ...S_PLATZ, ...S_WAND, ...S_PORTAL, ...S_ABBOTT], wahl: { lift: 'eismann36 gesehen_ lift_ab_', portal: 'faehnchen36 portal_', sperre: 'ab_', frage: 'nanni_allein36' }, soll: 'zug' },
  riege: { ein: 'schatten', weg: [...S_HUT, ...S_TUER, ...S_PLATZ, [530, 2120], ['mit', 'riege', 1420], ...S_PORTAL, ...S_ABBOTT], wahl: { spiegel: 'eismann36 gesehen_', portal: 'faehnchen36 portal_', sperre: 'ab_', frage: 'nanni_allein36' }, soll: 'zug' },
  menge: { ein: 'schatten', weg: [...S_HUT, [250, 3064], [176, 3042], ['los', 30], ['wart', 6], [250, 3064], [320, 2960], [380, 2790], 'setz', ...S_PLATZ, ...S_LINKS, ...S_TUNNELHALLE], wahl: { spiegel: 'eismann36 gesehen_', portal: 'faehnchen36 portal_', sperre: 'ab_', frage: 'nanni_allein36' }, soll: 'zug' },
  allein: { ein: 'schatten', weg: [...S_TUER, ...S_PLATZ, [250, 2150], [190, 2060], [190, 1600], [440, 1470], [590, 1410], [590, 1352], 'setz', ...S_ABBOTT], wahl: { portal: 'faehnchen36 portal_ posten_', frage: 'nanni_allein36', sperre: 'ab_' }, soll: 'allein' },
  tochter: { ein: 'schatten', weg: [...S_LIFT, ...S_PLATZ, ...S_WAND, ...S_PORTAL, [440, 380], [420, 300], ['wart', 6], [424, 254], ['los', 30], ...S_ABBOTT], wahl: { lift: 'eismann36 gesehen_ lift_ab_', portal: 'faehnchen36 portal_ posten_', sperre: 'ab_', frage: 'nanni_allein36' }, offen: 1, soll: 'zug' },
  stur: { ein: 'schatten', weg: [...S_TUER, ...S_PLATZ, [540, 2000], ...S_PORTAL, ...S_ABBOTT], wahl: { portal: 'faehnchen36 portal_', frage: 'mit_', sperre: 'ab_' }, stur: 1, tempo: 1, soll: '' },
};
/* Wegsuche auf dem Raster der Karte: der nächste Punkt auf dem kürzesten Weg nach (x, y), um Regale, Mauern und Trümmer herum */
function wegsucher(S, rand = 9, draht) {
  let ziel = '', weg = [], stand = -1; const K = S.karte, h = S.held;
  const suche = (x, y) => { const Z = 6, nx = Math.ceil(K.w / Z), ny = Math.ceil(K.h / Z), n = (a, b) => (b / Z | 0) * nx + (a / Z | 0), zu = (i, r) => { const X = (i % nx + .5) * Z, Y = ((i / nx | 0) + .5) * Z; for (const [a, b] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r], [r * .7, r * .7], [-r * .7, r * .7], [r * .7, -r * .7], [-r * .7, -r * .7]]) if (K.fest(X + a, Y + b) || draht !== undefined && K.stoff(X + a, Y + b) === draht) return 1; return 0; };
    const ab = n(h.x, h.y), an = n(x, y), her = new Int32Array(nx * ny).fill(-1), o = [an]; her[an] = an; for (let k = 0; k < o.length; k++) { const p = o[k]; if (p === ab) break; const px = p % nx; for (const [q, ok] of [[p - 1, px > 0], [p + 1, px < nx - 1], [p - nx, p >= nx], [p + nx, p < nx * (ny - 1)]]) if (ok && her[q] < 0 && (q === ab || !zu(q, rand))) { her[q] = p; o.push(q); } }
    const l = []; for (let p = ab; her[p] >= 0 && p !== an && l.length < 4000;) { p = her[p]; l.push([(p % nx + .5) * Z, ((p / nx | 0) + .5) * Z]); } l.push([x, y]); return l; };
  return (x, y) => { const k = x + ',' + y; if (k !== ziel || K.stand !== stand || !weg.length || Math.hypot(weg[0][0] - h.x, weg[0][1] - h.y) > 40) { ziel = k; stand = K.stand; weg = suche(x, y); } while (weg.length > 1 && Math.hypot(weg[0][0] - h.x, weg[0][1] - h.y) < 11) weg.shift(); return weg[0]; };
}
/* „Seite 350“ (Madrid 1936): Bücher ans Fenster, zwei Angriffe, Treppenhaus, Dach. buch: aus welchen Regalen, fenster: Reihenfolge, schiesst: ob er mitkämpft */
const MADRID = ({ buch = [2, 3], stapelt = 1, schiesst = 1, holt = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, D = S.D, B = D.buecher, war = S.war; if (war.hoch !== undefined) return 0; const feind = S.leute.filter(m => m.ki && !m.fried && !m.tot && !m.fort && !['haende', 'flieht'].includes(m.zustand)), ziel = feind.filter(m => m.sicht > .35 && m.y > 0).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0], such = S.such_ ??= wegsucher(S), ruhe = (x, y, r = 10) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), h.traegt ? .9 : .8); return 0; };
  if (!h.verband && h.wunden > 1 && !S.weg[2] && war.pause !== undefined && war.an2 === undefined && h.y < 740) { ruhe(100, 720, 6); return 1; }
  if (h.verband && (h.wunden || S.kam.some(m => m.aus && Math.hypot(m.x - h.x, m.y - h.y) < 38))) E.verband = 1;
  const schuss = () => { if (!schiesst || !ziel || h.laedt > 0 || !h.mag) return 0; if (h.liegt) { E.runter = 1; return 1; } E.zielt = 1; E.za = Math.atan2(ziel.y - h.y, ziel.x - h.x); if (h.zielt > .95) E.schuss = 1; return 1; };
  if (war.haus !== undefined && war.tuer === undefined) { if (S.leute.some(m => m.zustand === 'kampf' && !m.fort && !m.tot) && schuss()) return 1; ruhe(385, 916, 12); return 1; }
  if (war.tuer !== undefined) { if (war.liegt === undefined) { if (!schuss()) ruhe(380, 1362, 12); return 1; } return 0; }
  if (h.traegt) { let i = -1, w = 9e9; B.waende.forEach((q, k) => { const s = S.bw[k].b.length * 1000 + Math.abs(q[0] - h.x) * .4; if (S.bw[k].b.length < 3 && s < w) { w = s; i = k; } }); if (i < 0) { E.runter = 1; return 1; } const [a, , c] = B.waende[i], x = (a + c) / 2; if (ruhe(x, 508, 9) && !S.tut) E.arbeit = 1; return 1; }
  const angriff = (war.an1 !== undefined && war.pause === undefined || war.an2 !== undefined) && feind.length, voll = S.bw.every(q => q.b.length > 2);
  if (holt && war.gewehr !== undefined && h.waffe !== 'mauser' && !angriff) { ruhe(540, 562, 5); return 1; }
  if (!angriff && stapelt && !voll) { const r = buch.find(k => S.br[k] > 0); if (r !== undefined) { const q = B.regale[r], y = r === 2 || r === 3 ? 734 : r === 4 ? 862 : q.y; if (ruhe(q.x, y, 14) && !S.tut) E.arbeit = 1; return 1; } }
  if (angriff) { let i = 1; S.bw.forEach((q, k) => { const s = q.b.reduce((n, b) => n + b.s, 0), t = S.bw[i].b.reduce((n, b) => n + b.s, 0); if (s > t) i = k; }); const [a, , c] = B.waende[i]; if (dist((a + c) / 2, 512) > 16) { ruhe((a + c) / 2, 512, 8); return 1; } if (!schuss() && h.zielt) E.zielt = 0; return 1; }
  ruhe(300, 560, 20); return 1;
};
const M_DACH = [[380, 2186], 'l', [270, 2130], [270, 2000], [180, 1870], [180, 1720], [170, 1668], ['tu', 't1'], [184, 1564], [360, 1545], [382, 1536], ['tu', 't2'], [574, 1556], [590, 1656], ['tu', 't3'], ['wart', 30]], M_TREPPE = ['setz', ['wart', 1], [446, 1360], [446, 1210], [526, 1120], [526, 1058], 'setz'], M_JUNGE = ['setz', ['wart', 5], [446, 1360], [446, 1210], [500, 1160], ['tu', 'verw'], [526, 1100], [526, 1058], 'setz'];
const SEITE350 = {
  kant: { ein: 'seite350', je: MADRID(), weg: [...M_JUNGE, ...M_DACH], wahl: { schein: 'leihschein_echt', hamido: 'madrid_wasser' }, soll: 'dach' }, schwer: { ein: 'seite350', je: MADRID({ buch: [4, 2, 3] }), weg: [...M_TREPPE, ...M_DACH], wahl: { schein: 'leihschein_kant' }, soll: 'dach' },
  traegt: { ein: 'seite350', je: MADRID(), weg: [...M_JUNGE, ...M_DACH], wahl: { schein: 'leihschein_leer', hamido: 'madrid_wasser madrid_getragen' }, soll: 'dach', offen: 1 }, gedichte: { ein: 'seite350', je: MADRID({ buch: [0] }), weg: [...M_TREPPE, ...M_DACH], wahl: { schein: 'leihschein_kant' }, soll: 'dach', offen: 1 },
  trocken: { ein: 'seite350', je: (S, E, geh, dist) => { if (S.war.nimmt === undefined) S.er.nimmt = 0; return MADRID({ stapelt: 0 })(S, E, geh, dist); }, weg: [...M_TREPPE, [382, 1900], [382, 1540], ['tu', 't2'], ['wart', 40]], wahl: { schein: 'leihschein_kant' }, stur: 1, soll: '' },
};
/* „Montag“ (Guernica 1937): markt = holt die beiden vom Markt, keller = bleibt im Unterstand, ziel, singt, sucht (geht zurück, wenn sich ein Kind losreißt) */
const MONTAG = ({ markt = 1, ziel = 'eiche', singt = 1, sucht = 1, baum = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, L = S.lied, such = S.such_ ??= wegsucher(S, 11), D = S.D, kinder = S.leute.filter(m => m.kind && !m.fort), los = kinder.filter(m => m.los), an = (x, y, r = 12, v = .8) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), v); return 0; }, war = S.war, F = S.fl;
  const angst = kinder.some(m => !m.los && m.mut < (S.w.keller_ ? .5 : .4)); if (singt && !L.an && L.luft > .35 && (angst || war.zaehl !== undefined && !S.w.gesungen_)) E.lied = 1; if (L.an && L.luft < .1) E.lied = 1;
  for (const b of S.bomben) if (dist(b.x, b.y) < 125) { const w = Math.atan2(h.y - b.y, h.x - b.x); for (const q of [0, .7, -.7, 1.4, -1.4]) { const x = h.x + Math.cos(w + q) * 60, y = h.y + Math.sin(w + q) * 60; if (!S.karte.fest(x, y) && !S.karte.fest((x + h.x) / 2, (y + h.y) / 2)) { if (h.liegt) E.runter = 1; geh(x, y, 1); return 1; } } if (!h.liegt) E.runter = 1; return 1; }
  const w = (S.neigt || []).find(q => h.x > q.r[0] - 26 && h.x < q.r[2] + 26 && h.y > q.r[1] - 26 && h.y < q.r[3] + 26); if (w) { const [a, b, c, d] = w.r, m = [[a - 34, h.y], [c + 34, h.y], [h.x, b - 34], [h.x, d + 34]].filter(([x, y]) => !S.karte.fest(x, y) && !S.karte.fest((x + h.x) / 2, (y + h.y) / 2)).sort((p, q) => dist(...p) - dist(...q))[0]; if (h.liegt) E.runter = 1; if (m) geh(...m, 1); return 1; }
  const vor = (S.neigt || []).find(q => { const n = such.letzt || [0, 0]; return n[0] > q.r[0] - 10 && n[0] < q.r[2] + 10 && n[1] > q.r[1] - 10 && n[1] < q.r[3] + 10; });
  const laub = D.karte.laub.some(([x, y, r]) => dist(x, y) < r * .8), tief = F?.an && F.l > -520 && F.l < 190; if (tief && !(baum && laub)) { if (!h.liegt) E.runter = 1; return 1; }
  const hol = los.filter(m => m.nest && !(m.weg_?.length)); if ((S.w.keller_ || S.w.nord_ || war.faellt1 === undefined || sucht) && hol.length && (S.w.drin_ || markt)) { const m = hol.sort((a, b) => dist(a.x, a.y) - dist(b.x, b.y))[0]; if (sucht) { an(m.x, m.y, 5, .8); return 1; } }
  if (!S.w.drin_) { an(420, 1262, 10); return 1; }
  if (!S.w.nord_) { if (S.w.montag_raus) an(450, 2512, 10, .7); else if (S.w.graben_) { const g = [0, 1, 2].find(i => S.getan['g' + i] === undefined); if (g === undefined) an(450, 2540, 10); else if (an(420 + g * 30, 2538, 8) && !S.tut) E.arbeit = 1; } else if (war.b2 !== undefined) an(450, 2580, 12, 1); else an(450, 2650, 20, .5); return 1; }
  if (tief && baum && laub) return 1; if (vor) return 1; const Z = ziel === 'eiche' ? [226, 262] : [664, 116]; if (war.gabel === undefined) { an(450, 850, 30); return 1; } if (kinder.some(m => !m.los && dist(m.x, m.y) > 260)) return 1; an(...Z, 10, .8); return 1;
};
const MO_W = (k, o = {}) => ({ luft: k, fehlen: 'montag_zurueck', zaehlen: 'montag_zurueck', ...o });
export const MO = {
  eiche: { ein: 'montag', je: MONTAG(), weg: [[450, 850]], wahl: MO_W('montag_raus'), soll: 'eiche' }, bruecke: { ein: 'montag', je: MONTAG({ ziel: 'bruecke' }), weg: [[450, 850]], wahl: MO_W('montag_raus'), soll: 'bruecke' }, keller: { ein: 'montag', je: MONTAG(), weg: [[450, 850]], wahl: MO_W('montag_keller'), soll: 'eiche' }, kellerb: { ein: 'montag', je: MONTAG({ ziel: 'bruecke' }), weg: [[450, 850]], wahl: MO_W('montag_keller'), soll: 'bruecke' },
  ohne: { ein: 'montag', je: MONTAG({ markt: 0, sucht: 0 }), weg: [[450, 850]], wahl: MO_W('montag_raus', { fehlen: 'montag_ohne', zaehlen: 'montag_luecke' }), soll: 'eiche', offen: 1 }, stumm: { ein: 'montag', je: MONTAG({ singt: 0, baum: 0, ziel: 'bruecke' }), weg: [[450, 850]], wahl: MO_W('montag_raus'), soll: 'bruecke', offen: 1 },
};
/* „Glas“ (Berlin 1938): Der Fahrer peilt einen Punkt nach dem anderen an, [x, y, Gas]. duck = Köpfe runter, wenn SA in der Nähe ist */
const GLAS = (P, { duck = 1, licht = 1, stur = 0, versteck = 1, gast = 0 } = {}) => (S, E, geh, dist) => {
  const h = S.held, W = S.wa, K = S.karte; S.gi_ ??= 0; const sa = S.leute.some(m => m.sa && !m.fort && dist(m.x, m.y) < 215); if (duck && !W.gast && (sa ? !W.duck && W.luft > .35 : W.duck)) E.duck = 1;
  if (W.platt && W.ersatz) { if (!S.tut && Math.abs(W.v) < 8 && (!sa || W.steht > 3)) E.arbeit = 1; if (S.tut || !sa || W.v < 8) return 1; }
  const j = P.indexOf('setz'); if (h.y < 1476 && S.gi_ <= j) S.gi_ = j + 1; let q = P[Math.min(S.gi_, P.length - 1)]; if (q === 'aus') { if (!versteck) S.gi_++; else { if (W.licht) E.lampe = 1; if (S.w.vorbei_ || S.w.spiegel_) { S.gi_++; E.lampe = 1; } return 1; } q = P[S.gi_]; } if (q === 'setz') { if (h.y > 1476) { E.sy = -.3; return 1; } S.gi_++; q = P[S.gi_]; }
  const d = dist(q[0], q[1]); if (d < (q[3] || 46)) { S.gi_ = Math.min(P.length - 1, S.gi_ + 1); q = P[S.gi_]; if (!Array.isArray(q)) return 1; } geh(q[0], q[1], q[2] ?? .6); if (S.leute.some(m => m.weich && !m.fort && dist(m.x, m.y) < 90) && !W.hupe) E.hupe = 1; return 1;
};
const GL_W = (o = {}) => ({ winker: '', halt: 'glas_feier_', sperre: 'glas_leer_', zweite: 'glas_zweite', ...o }), GL_START = [[600, 3322, .45], [430, 3322, .5]], GL_LINKS = [[250, 3316, .7], [168, 3270, .5], [156, 3130, .72], [156, 2850, .72], [150, 2500, .72], [154, 2250, .72], [168, 2080, .6], [220, 1980, .5], [400, 1956, .6], [506, 1880, .6], [512, 1665, .5]], GL_MITTE = [[560, 3300, .4], [536, 3200, .5], [536, 2850, .55], [536, 2460, .55], [532, 2030, .5], [512, 1880, .6], [512, 1665, .5]];
const GL_RECHTS = ['setz', [480, 1260, .5], [560, 1150, .45], [660, 1080, .45], [762, 950, .45], [752, 800, .45], [664, 700, .45], [598, 612, .45], [690, 510, .5], [706, 425, .45], [800, 418, .35], [868, 372, .3], [888, 320, .3], 'aus', [848, 402, .5], [760, 428, .45], [704, 350, .45], [610, 256, .5], [450, 186, .5], [360, 160, .4], [330, 100, .3]], GL_BREIT = ['setz', [480, 1240, .6], [345, 1095, .6], [252, 920, .6], [318, 760, .5], [222, 640, .4], [172, 530, .35], [174, 470, .3], 'aus', [206, 612, .4], [320, 740, .5], [500, 652, .55], [680, 520, .55], [704, 370, .55], [570, 236, .55], [420, 180, .5], [340, 150, .4], [330, 100, .3]];
const GL = {
  links: { ein: 'glas', je: GLAS([...GL_START, ...GL_LINKS, ...GL_RECHTS]), weg: [[0, 0]], wahl: GL_W(), soll: 'heim' }, mitte: { ein: 'glas', je: GLAS([...GL_START, ...GL_MITTE, ...GL_BREIT]), weg: [[0, 0]], wahl: GL_W(), soll: 'heim' }, gast: { ein: 'glas', je: GLAS([...GL_START, ...GL_LINKS, ...GL_BREIT]), weg: [[0, 0]], wahl: GL_W({ winker: 'glas_gast' }), soll: 'heim' },
  offen: { ein: 'glas', je: GLAS([...GL_START, ...GL_LINKS, ...GL_RECHTS], { versteck: 0 }), weg: [[0, 0]], wahl: GL_W(), soll: 'heim', offen: 1 }, rast: { ein: 'glas', je: GLAS([...GL_START, [430, 3200, 1], [430, 2850, 1], [430, 2350, 1], [512, 1900, 1], [512, 1665, 1], ...GL_BREIT], { duck: 0, versteck: 0 }), weg: [[0, 0]], wahl: GL_W(), soll: 'nicht', offen: 1 },
};
/* „Das Dach“ (Eben-Emael 1940): klopft (prüft die Kuppeln), falsch (sprengt die Attrappe), nah (bleibt am Zünder stehen), loch (Wahl am Schacht) */
const DACH = ({ klopft = 1, falsch = 0, nah = 0 } = {}) => (S, E, geh, dist) => {
  const h = S.held, G = S.gt, such = S.such_ ??= wegsucher(S, 11, 2), war = S.war, an = (x, y, r = 12, v = .8) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) E.runter = 1; else if (!S.tut) E.arbeit = 1; };
  const feinde = S.leute.filter(m => m.ki && !m.tot && !m.fort && !m.fried && !['haende', 'flieht'].includes(m.zustand)), ziel = feinde.filter(m => m.sicht > .4 && dist(m.x, m.y) < 430).sort((a, b) => dist(a.x, a.y) - dist(b.x, b.y))[0], Z = G.zu && S.D.ladung.ziele.find(z => z.id === G.zu.id);
  for (const b of S.bomben) if (b.art !== 'kohle' && dist(b.x, b.y) < 130) { const w = Math.atan2(h.y - b.y, h.x - b.x); geh(h.x + Math.cos(w) * 60, h.y + Math.sin(w) * 60, 1); if (h.liegt) E.runter = 1; return 1; }
  if (Z && !nah) { const d = dist(Z.x, Z.y), R = (Z.reich || S.D.ladung.reich) + 26; if (d < R) { if (h.liegt) E.runter = 1; geh(...such(Z.x > 600 ? 820 : Z.x < 250 ? 60 : Z.x + 170, Z.y + (Z.y > 900 ? 190 : -190)), 1); } else if (!h.liegt) E.runter = 1; return 1; } if (Z) return 1;
  if (h.verband && (h.wunden > 1 || S.kam.some(m => m.wund && !m.fort && dist(m.x, m.y) < 40))) E.verband = 1;
  if (ziel && !h.traegt && h.mag + h.vorrat > 0 && (dist(ziel.x, ziel.y) < 330 || ziel.zustand === 'kampf')) { E.zielt = 1; E.za = Math.atan2(ziel.y - h.y, ziel.x - h.x); if (h.zielt > .7) E.schuss = 1; S.geziel_ = S.t; return 1; } if (S.geziel_ > S.t - .6) return 1;
  if (war.hat === undefined) { if (an(352, 1660, 20)) tu(); return 1; }
  if (!S.w.flak_ && !S.war.flakweg && S.t < 75) { const [x, y] = [410, 1462]; if (h.traegt && h.y < y + 14) { E.runter = 1; return 1; } if (an(x, y, 14, .8)) { if (h.liegt && h.druck < .5) E.runter = 1; else if (!h.liegt && h.druck > .8) E.runter = 1; } return 1; }
  if (G.am.length && !h.traegt) { const q = G.am[0]; if (an(q.x, q.y, 18)) tu(); return 1; }
  if (S.getan.mitte === undefined) { if (an(450, 962, 14)) tu(); return 1; }
  if (war.gross === undefined) { an(620, 1120, 20, .6); return 1; }
  if (S.getan.links === undefined) { if ((G.teile.links || 0) >= 2 ) { if (an(324, 962, 14)) tu(); } else if (h.traegt) { if (h.y > 980 && h.x < 480) an(500, 966, 16); else if (an(324, 964, 14)) tu(); } else if (!(G.teile.links)) { if (an(500, 1290, 14)) tu(); } else an(420, 966, 14); return 1; }
  if (war.loch === undefined) { an(316, 962, 16, .7); return 1; }
  if (!S.w.fertig_) { const q = falsch ? 'kuppell' : 'kuppelr', z = S.D.ladung.ziele.find(z => z.id === q); if (klopft && !S.w.klopf_kuppell && !h.traegt && !falsch) { if (an(170, 624, 16)) tu(); return 1; } if ((G.teile[q] || 0) >= 1 || h.traegt) { if (an(z.x, z.y, 16)) tu(); } else if (an(706, 962, 16)) tu(); return 1; }
  if (!an(818, 724, 14, 1)) return 1; if (h.liegt ? h.druck < .45 : h.druck > .8) E.runter = 1; return 1;
};
const DA = { klopft: { ein: 'dach', je: DACH(), weg: [[450, 700]], wahl: { loch: 'dach_ruf' }, soll: 'dach' }, falsch: { ein: 'dach', je: DACH({ falsch: 1 }), weg: [[450, 700]], wahl: { loch: 'dach_schacht' }, soll: 'dach' }, nah: { ein: 'dach', je: DACH({ nah: 1 }), weg: [[450, 700]], wahl: { loch: 'dach_still' }, soll: 'verwundet' }, stur: { ein: 'dach', weg: [[356, 1650], [450, 1400], [450, 980]], stur: 1, soll: '' } };
/* „Siebzehn Meter tiefer“ (Eben-Emael 1940): licht (löscht die Lampe), hoert (wartet die Lücke ab), klopft (redet durch die Tür), nische (geht in Deckung) */
const WERK40 = ({ licht = 1, hoert = 1, klopft = 0, nische = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, G = S.gt, w = S.w, war = S.war, such = S.such_ ??= wegsucher(S, 12), an = (x, y, r = 12, v = .8) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) E.runter = 1; else if (!S.tut) E.arbeit = 1; }, P = war.takt === undefined ? 0 : (S.t - war.takt) % 30;
  const ziel = S.leute.filter(m => m.ki && !m.tot && !m.fort && !m.fried && !['haende', 'flieht'].includes(m.zustand) && m.sicht > .4 && dist(m.x, m.y) < 330).sort((a, b) => dist(a.x, a.y) - dist(b.x, b.y))[0];
  if (S.tut === 'horch') { if (hoert && (P < 5 || P > 15)) return 1; geh(260, 118, .6); return 1; }
  if (ziel && h.mag + h.vorrat > 0 && !(licht && !w.dunkel_)) { E.zielt = 1; E.za = Math.atan2(ziel.y - h.y, ziel.x - h.x); if (h.zielt > .7) E.schuss = 1; S.gz_ = S.t; return 1; } if (S.gz_ > S.t - .5) return 1;
  if (h.y > 1320) { if (S.getan.jules === undefined) { if (an(118, 1572, 14)) tu(); return 1; } if (!h.traegt) { if (an(228, 1674, 14)) tu(); return 1; } an(536, 1384, 8); return 1; }
  if (h.y > 700) { if (!w.treppe_) { if (licht && !w.dunkel_) { if (h.traegt ? an(376, 1186, 14) : an(380, 1190, 14)) tu(); return 1; } if (!licht) { an(512, 1000, 20); return 1; } return 1; } if (!h.traegt && G.am.length) { const q = G.am[0]; if (an(q.x, q.y, 16)) tu(); return 1; } an(84, 748, 14); return 1; }
  if (war.zu === undefined) return 1; if (w.werk_feucht) { an(310, 600, 14); return 1; }
  if (G.zu || w.laut_ && S.getan.tuer === undefined) { if (nische) an(90, 390, 18, 1); return 1; } if (S.getan.tuer !== undefined) { an(310, 112, 14); return 1; }
  if ((G.teile.tuer || 0) < 1) { if (G.am.length && !h.traegt) { const q = G.am[0]; if (an(q.x, q.y, 16)) tu(); return 1; } if (an(324, 124, 12)) tu(); return 1; } if ((G.teile.tuer || 0) < 2) return 1;
  if (klopft && S.getan.klopf === undefined) { if (an(398, 116, 14)) tu(); return 1; } if (war.seh_ === undefined && hoert && !S.gehoert_) { if (an(226, 116, 12)) { tu(); if (P >= 5 && P < 15) S.gehoert_ = 1; } return 1; }
  if (an(324, 124, 12)) tu(); return 1;
};
const WE = { leise: { ein: 'werk', je: WERK40(), weg: [[310, 300]], wahl: { jules: '', tuer: '', hinter: '' }, soll: 'werk' }, warnt: { ein: 'werk', je: WERK40({ klopft: 1, hoert: 0 }), weg: [[310, 300]], wahl: { jules: '', tuer: 'werk_gewarnt', hinter: '' }, soll: 'werk' }, feucht: { ein: 'werk', je: WERK40({ klopft: 1 }), weg: [[310, 300]], wahl: { jules: '', tuer: 'werk_feucht', hinter: '' }, soll: 'oben' }, gang: { ein: 'werk', je: WERK40({ nische: 0 }), weg: [[310, 300]], wahl: { jules: '', tuer: '', hinter: '' }, soll: 'werk', offen: 1 }, stur: { ein: 'werk', je: WERK40({ licht: 0, hoert: 0 }), weg: [[310, 300]], wahl: { jules: '', tuer: '', hinter: '' }, soll: '' } };
/* „À terre!“ (Landstraße 1940): ruft (warnt die anderen), holt (geht zurück), hilft (hebt den Karren an) */
const STR40 = ({ ruft = 1, holt = 1, hilft = 1, graben = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, w = S.w, F = S.fl, such = S.such_ ??= wegsucher(S, 10), an = (x, y, r = 12, v = .8) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) E.runter = 1; else if (!S.tut) E.arbeit = 1; }, G = Math.abs(h.x - 314) < Math.abs(h.x - 586) ? 314 : 586;
  if (F?.an && F.l < 230) { if (ruft && F.n !== S.rn_ && F.l > -960 && (S.arg || 0) < .6) { E.ruf = 1; S.rn_ = F.n; } if (graben) { if (Math.abs(h.x - G) > 6 && h.y > 430) { if (h.liegt) E.runter = 1; geh(G, h.y - 4, 1); } else if (!h.liegt) E.runter = 1; } return 1; }
  const B = S.bomben.find(b => dist(b.x, b.y) < 190); if (B && graben) { if (Math.abs(h.x - G) > 6 && h.y > 430) { if (h.liegt) E.runter = 1; geh(G, h.y + 20, 1); } else if (!h.liegt) E.runter = 1; return 1; }
  if (h.liegt && !S.gz_) { S.gz_ = S.t; } if (h.liegt) { if (S.t - S.gz_ > .4) { E.runter = 1; S.gz_ = 0; } return 1; } S.gz_ = 0;
  if (hilft && w.fuhre_ && S.getan.fuhre === undefined) { if (an(462, 2276, 14)) tu(); return 1; } if (w.wasser_pumpt && S.getan.pumpe === undefined) { if (an(290, 1740, 14)) tu(); return 1; }
  if (h.y < 2000 && !w.wasser_ && hilft) { an(300, 1730, 16); return 1; } if (h.y > 1420) { an(410, h.y > 2380 ? 2360 : 1400, 14, .8); return 1; } if (!w.sperre_) { an(410, 1372, 14, .6); return 1; }
  if (w.zurueck_ && S.getan.lustig === undefined) { if (an(420, 800, 14, 1)) tu(); return 1; } an(450, h.y > 480 ? 440 : 20, 14, 1); return 1;
};
const ST40 = { ruft: { ein: 'strasse', je: STR40(), weg: [[450, 30]], wahl: { wasser: 'wasser_pumpt', sperre: '', bruecke: 'strasse_vor' }, soll: 'bruecke' }, holt: { ein: 'strasse', je: STR40(), weg: [[450, 30]], wahl: { wasser: 'strasse_wasser', sperre: 'flucht_wahr', bruecke: 'strasse_zurueck' }, soll: 'bruecke', offen: 1 }, stumm: { ein: 'strasse', je: STR40({ ruft: 0, hilft: 0 }), weg: [[450, 30]], wahl: { wasser: '', sperre: '', bruecke: 'strasse_vor' }, soll: 'bruecke', offen: 1 }, stur: { ein: 'strasse', je: STR40({ ruft: 0, hilft: 0, graben: 0 }), weg: [[450, 30]], wahl: { wasser: '', sperre: '', bruecke: 'strasse_vor' }, soll: '' } };
/* „Brandwache“ (Coventry 1940): sand (löscht, was er erreicht), klopft (horcht erst am linken Haufen), sucht (gräbt überall), stur (geht nur hinauf) */
const BRAND40 = ({ loescht = 1, haelt = 1, folge = ['1'], weicht = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, w = S.w, such = S.such_ ??= wegsucher(S, 10), an = (x, y, r = 14, v = .9) => { if (dist(x, y) < r) return 1; if (h.liegt) E.runter = 1; geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) E.runter = 1; else if (!S.tut) E.arbeit = 1; };
  if (weicht) { const B = S.bomben.find(b => dist(b.x, b.y) < 170); if (B && !w.wasser_) { if (dist(B.x, B.y) < 120) { const a = Math.atan2(h.y - B.y, h.x - B.x); geh(klemm_(h.x + Math.cos(a) * 60, 316, 484), h.y + Math.sin(a) * 60, 1); } else if (!h.liegt) E.runter = 1; return 1; } if (h.liegt && !B) { E.runter = 1; return 1; } const N = (S.neigt || []).find(q => h.x > q.r[0] - 26 && h.x < q.r[2] + 26 && h.y > q.r[1] - 26 && h.y < q.r[3] + 26); if (N) { geh(N.r[2] + 60, h.y, 1); return 1; } }
  if (!w.wasser_ && !w.trocken_) { if (!loescht) { an(400, 1720); return 1; } const f = S.eb.l.filter(b => !b.aus && b.y > 1690).sort((p, q) => dist(p.x, p.y) - dist(q.x, q.y))[0]; if (!f) { an(400, S.er.s3 ? 1760 : S.er.s2 ? 1960 : 2240); return 1; } if (!h.traegt) { const e = S.D.sand.eimer.reduce((a, b) => dist(...a) + Math.hypot(a[0] - f.x, a[1] - f.y) < dist(...b) + Math.hypot(b[0] - f.x, b[1] - f.y) ? a : b); if (an(e[0], e[1], 26)) tu(); return 1; } if (an(f.x, f.y, 28)) tu(); return 1; }
  if (w.wasser_) { if (!haelt) { an(400, 1560); return 1; } if (an(400, 1470, 22)) tu(); return 1; }
  if (!w.haende_) { an(440, 1030); return 1; }
  if (!w.brand_keller && !w.brand_still) { const O = { 1: [312, 640], 2: [496, 660], 3: [426, 466] }, n = folge.find(i => S.getan['hoer' + i] === undefined || S.getan['grab' + i] === undefined); if (!n) { return 1; } if (an(...O[n], 20)) tu(); return 1; }
  an(400, 146, 12, .6); return 1;
};
const klemm_ = (x, a, b) => Math.max(a, Math.min(b, x)), BR40 = Object.fromEntries(Object.entries({ klopft: { folge: ['1'] }, sucht: { folge: ['2', '3', '1'] }, ohne: { loescht: 0, haelt: 0, folge: ['1'] }, stur: { loescht: 0, haelt: 0, folge: ['2', '3'], weicht: 0 } }).map(([k, o]) => [k, { ein: 'brandwache', je: BRAND40(o), weg: [[400, 60]], wahl: { keller: k === 'sucht' ? 'brand_luege' : 'brand_wahr' }, soll: 'morgen', offen: k === 'stur' }]));
/* „Unter den Ölbäumen“ (Kreta 1941): links (am Steinhaus vorbei, nur Pistole), rot (holt die Maschinenpistole von der offenen Terrasse), allein (lässt ihn liegen), stur (geradeaus) */
const OEL40 = ({ weg = 'links', bahr = 1, schiesst = 1, stur = 0 } = {}) => (S, E, geh, dist) => {
  const h = S.held, w = S.w, such = S.such_ ??= wegsucher(S, 12), auf = () => { if (h.liegt) E.runter = 1; }, an = (x, y, r = 14, v = .62) => { if (dist(x, y) < r) return 1; auf(); geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) auf(); else if (!S.tut) E.arbeit = 1; };
  if (stur) { an(430, 60, 14, 1); return 1; }
  const G = S.leute.filter(m => m.ki && da_(m) && !m.fried && m.zustand !== 'haende' && m.zustand !== 'flieht' && m.sicht > .3).sort((p, q) => dist(p.x, p.y) - dist(q.x, q.y)), K = G.filter(m => m.zustand === 'kampf'), z = K[0] || G[0], P = h.mag + h.vorrat > 0;
  if (z && P && schiesst && (K.length && dist(z.x, z.y) < (h.waffe === 'p38' ? 330 : 440) || dist(z.x, z.y) < 120)) { if (!h.liegt && dist(z.x, z.y) > 80 && !S.neulich_) { E.runter = 1; S.neulich_ = 1; } E.zielt = 1; E.za = Math.atan2(z.y - h.y, z.x - h.x); if (h.zielt > .7) E.schuss = 1; S.ks_ = S.t; return 1; } S.neulich_ = 0;
  if (h.wunden > 0 && h.verband > 0 && !K.length) { E.verband = 1; if (!h.liegt && S.t - (S.vl_ || -9) > 6) { E.runter = 1; S.vl_ = S.t; } if (h.liegt) { S.vz_ = (S.vz_ || 0) + 1; if (S.vz_ < 260) return 1; } } S.vz_ = 0;
  const nahe = G.find(m => dist(m.x, m.y) < 210); if (nahe && P && !K.length && S.t - (S.ws_ || -99) > 14) { S.ws_ = S.t; S.wa_ = S.t + 7; } if (S.t < (S.wa_ || 0)) { if (!h.liegt) E.runter = 1; return 1; }
  if (bahr && S.getan.schneiden === undefined) { if (an(236, 1974, 24)) tu(); return 1; }
  if (S.getan.gelb === undefined && weg !== 'allein' && h.y > 1700) { if (an(640, 1812, 24)) tu(); return 1; }
  if (weg === 'rot') { if (S.getan.rot === undefined) { if (an(428, 1412, 30, 1)) tu(); return 1; } }
  if (h.y > 1250) { an(weg === 'rot' ? 330 : 110, weg === 'rot' ? 1230 : h.y > 1560 ? 1500 : 1230, 16); return 1; } if (weg !== 'rot' && !w.alter_ && h.y > 1100) { an(184, 1130, 20); return 1; }
  if (h.y > 930) { an(210, 915, 14); return 1; } if (S.getan.heben === undefined) { if (an(512, 812, 20)) tu(); return 1; }
  if (!w.rief_ && h.y < 640) { if (S.t - (S.rz_ || -9) > 2) { E.ruf = 1; S.rz_ = S.t; } }
  if (w.rief_ || h.y > 625) an(w.oliven_lass ? 430 : 400, w.rief_ ? 90 : 560, 12, w.oliven_lass ? .8 : .5); return 1;
};
const da_ = m => !m.tot && !m.fort, OL40 = Object.fromEntries(Object.entries({ links: {}, rot: { weg: 'rot' }, allein: { weg: 'allein', bahr: 0 }, stur: { stur: 1 } }).map(([k, o]) => [k, { ein: 'oliven', je: OEL40(o), weg: [[430, 60]], wahl: { alter: k === 'allein' ? 'oliven_wasser' : 'oliven_gruss', fremder: k === 'allein' ? 'oliven_lass' : 'oliven_fremder', kalle: k === 'allein' ? 'oliven_lass' : 'oliven_kalle' }, soll: k === 'stur' ? '' : 'bett', offen: k === 'stur' || k === 'rot' }]));
/* „Niemand“ (Kreta, Juni 1941): herde (klopft an drei Türen), glocke (läutet), ohne (ohne Ziegen hinauf), stur */
const NIE41 = ({ herde = 1, glocke = 0, stur = 0 } = {}) => (S, E, geh, dist) => {
  const h = S.held, w = S.w, such = S.such_ ??= wegsucher(S, 10), an = (x, y, r = 14, v = .62) => { if (dist(x, y) < r) return 1; geh(...such(x, y), v); return 0; }, tu = () => { if (!S.tut) E.arbeit = 1; }, rudel = () => S.leute.filter(m => m.ziege && da_(m) && dist(m.x, m.y) < 70).length;
  if (stur) { an(450, 60, 14, 1); return 1; }
  const wer = S.leute.find(m => m.zustand === 'kampf' && dist(m.x, m.y) < 260); if (wer) { const a = Math.atan2(h.y - wer.y, h.x - wer.x); geh(Math.max(60, Math.min(840, h.x + Math.cos(a) * 90)), h.y + Math.sin(a) * 90 - 20, 1); return 1; }
  if (herde && S.getan.gatter === undefined) { if (an(296, 2694 - 60, 18)) { tu(); } return 1; }
  if (w.herde_ && (S.hd_ === 'folgt') && rudel() < 3 && S.t - (S.pz_ || -99) > 3) { E.ruf = 1; S.pz_ = S.t; S.pw_ = S.t + 2.4; } if (S.t < (S.pw_ || 0)) return 1;
  if (!herde && !w.alt_) { const nah = S.leute.some(m => m !== h && da_(m) && !m.ziege && !m.gast && dist(m.x, m.y) < 300), flach = h.lage === 'liegt'; if (nah !== flach && S.t - (S.rn_ || -9) > 1.2) { E.runter = 1; S.rn_ = S.t; return 1; } if (nah && S.leute.some(m => m !== h && da_(m) && !m.ziege && !m.gast && dist(m.x, m.y) < 150)) return 1; }
  const v = w.herde_ ? .5 : .62; if (!herde && !w.alt_ && h.y > 1490) { an(44, h.y > 2700 ? 2690 : h.y > 2250 ? 2230 : h.y > 1920 ? 1900 : h.y > 1700 ? 1660 : 1470, 14, .5); return 1; } if (!w.dorf_) { an(...(h.y > 2460 ? [380, 2440] : h.y > 2200 ? [400, 2180] : h.y > 1920 ? [370, 1900] : [410, 1630]), 14, v); return 1; } if (!w.alt_) { if (an(200, 1474, 18)) tu(); return 1; }
  if (!w.weckt_) return 1; if (glocke && !w.niemand_glocke) { if (an(730, 1240, 22)) tu(); return 1; } if (!glocke) for (const [t, x, y] of [['tuer4', 590, 1560], ['tuer3', 630, 1340], ['tuer2', 274, 1360]]) if (S.getan[t] === undefined) { if (an(x, y, 20)) tu(); return 1; }
  if (w.niemand_glocke && !w.h4_) return 1; const Z = [[470, 1260], [458, 1000], [458, 690], [450, 300]]; S.zn_ ??= 0; if (an(...Z[S.zn_], 14, v) && S.zn_ < 3) S.zn_++; return 1;
};
const NI41 = Object.fromEntries(Object.entries({ herde: {}, glocke: { glocke: 1 }, ohne: { herde: 0 }, stur: { stur: 1 } }).map(([k, o]) => [k, { ein: 'niemand', je: NIE41(o), weg: [[450, 60]], wahl: { fremd: 'versteht_', name: 'niemand_name' }, soll: k === 'stur' ? '' : 'schlucht', offen: k !== 'herde' }]));
/* „Sechzig Gramm“ (Stalingrad 1943): klavier (hackt das Klavier), dach (holt Balken aus der Ruine), gibt (gibt Brot ab), stur (läuft geradeaus und heizt nicht) */
const SECH43 = ({ holz = 'klavier', gibt = 0, umweg = 1, stur = 0, deckt = 1 } = {}) => (S, E, geh, dist) => {
  const h = S.held, w = S.w, k = S.ka, such = S.such_ ??= wegsucher(S, 10), auf = () => { if (h.liegt && S.t - (S.au_ || -9) > .4) { E.runter = 1; S.au_ = S.t; } }, an = (x, y, r = 14, v = .8) => { if (dist(x, y) < r) return 1; auf(); geh(...such(x, y), v); return 0; }, tu = () => { if (h.liegt) auf(); else if (!S.tut) E.arbeit = 1; };
  if (stur) { an(...(w.geholt_ ? [500, 2390] : [455, 300]), 14, 1); return 1; }
  const wer = S.leute.filter(m => m.ki && da_(m) && !m.fried); if (w.geholt_ && wer.some(m => ['horch', 'such'].includes(m.zustand) && dist(m.x, m.y) < 260) && !h.liegt && h.x < 350 && h.y > 1010 && (S.vs_ = (S.vs_ || 0) + 1) < 260) { an(230, 1062, 10); return 1; } const jagt = wer.find(m => m.zustand === 'kampf' && dist(m.x, m.y) < 320); if (jagt) { an(...(h.y > 1500 ? [320, 1900] : h.y > 1080 ? [200, 1690] : [440, 640]), 12, 1); return 1; }
  const hell = S.lichter.some(q => q.art === 'leucht'), offen = h.x > (w.geholt_ ? 350 : 316) && h.y > 876 && h.y < 1476, nah = w.geholt_ && offen && wer.some(m => dist(m.x, m.y) < 150); if (deckt && offen && (hell || nah) && !S.tut && k.w > .34) { if (!h.liegt && S.t - (S.au_ || -9) > .4) { E.runter = 1; S.au_ = S.t; } return 1; }
  if (k.bei && k.w < .85 && k.bei !== 'keller' || S.wm_ === k.bei && k.bei && k.w < .98) { S.wm_ = k.bei; auf(); return 1; } S.wm_ = '';
  if (!w.warmda_ || w.geholt_ && !w.heim_ && h.traegt) { if (!h.traegt) { if (!k.am.length || !an(k.am[0].x, k.am[0].y, 20)) { if (holz === 'klavier') { if (an(344, 2324, 18)) tu(); } else if (an(190, 1776, 18)) tu(); } else tu(); return 1; } if (h.y < 2200) { an(454, 2240, 12); return 1; } if (an(546, 2424, 14)) tu(); return 1; }
  if (k.w < .72 && h.y < 1960 && h.y > 1640 && !k.bei && h.x > 296) { an(772, 1826, 10); return 1; } if (w.geholt_ && h.y < 400 && k.w < .95) { an(500, 274, 10); return 1; }
  if (!w.geholt_) { if (!S.hoch_) { if (umweg ? an(320, 1682, 14) : an(450, 1900, 14)) S.hoch_ = 1; return 1; } if (h.y > 1640 && S.war.anton === undefined) { an(706, 1880, 12); return 1; } if (h.y > 1100 && S.war.frau === undefined) { if (h.y > 1580) an(330, 1560, 8); else an(182, 1058, 16); return 1; } an(455, h.y > 700 ? 640 : 316, 14); return 1; }
  const frei = !wer.some(m => Math.hypot(m.x - 330, m.y - 1090) < 230) || (S.wq_ = (S.wq_ || 0) + 1) > 900; if (k.brot > 4 && gibt && !(k.g.frau >= 2) && h.y < 1500 && S.wp_ >= 2) { if (an(166, 1066, 14)) tu(); return 1; } if (gibt && k.g.frau >= 2 && h.x < 316 && h.y < 1200 && !frei) { an(120, 1100, 10); return 1; } if (h.y < 640) { an(364, 654, 14); return 1; } if (h.y < 740 && !S.los_) { an(356, 752, 14); return 1; } if (h.y < 790 && !S.los_) { if (!hell && !wer.some(m => Math.hypot(m.x - 340, m.y - 1130) < 210) || (S.wz_ = (S.wz_ || 0) + 1) > 700) S.los_ = 1; return 1; } if (h.y < 1640 && !S.ru_) { S.wp_ ??= 0; const Z = [[326, 860], [326, 1010], [326, 1180], [326, 1400], [326, 1690]]; if (an(...Z[S.wp_], 14) && ++S.wp_ > 4) S.ru_ = 1; return 1; } if (k.brot > 3 && gibt && !(k.g.anton >= 1) && h.y < 1960) { if (an(706, 1880, 16)) tu(); return 1; }
  if (h.y < 2064) { an(...(umweg ? [96, 2090] : [450, 2090]), 12); return 1; } if (h.y < 2230) { an(454, 2240, 10); return 1; } an(500, 2390, 14); return 1;
};
const SZ43 = Object.fromEntries(Object.entries({ klavier: {}, dach: { holz: 'dach' }, gibt: { gibt: 1, umweg: 0 }, stur: { stur: 1 } }).map(([k, o]) => [k, { ein: 'sechzig', je: SECH43(o), weg: [[500, 2390]], wahl: { anton: 'sechzig_wahrheit', praskowja: k === 'dach' ? 'sechzig_ehrlich' : 'sechzig_wahr', ausgabe: k === 'gibt' ? 'brot10_ sechzig_zehn' : 'brot7_', streife: k === 'gibt' ? 'sechzig_brief' : 'sechzig_abgabe', teilen: 'sechzig_gleich' }, soll: k === 'stur' ? '' : 'keller' }]));
export const LAGEN = { sechzig: SZ43, niemand: NI41, oliven: OL40, brandwache: BR40, strasse: ST40, dach: DA, werk: WE, glas: GL, hundert: HUNDERT, dorf: DORF, minute: MINUTE, licht: LICHT, etage: ETAGE, schatten: SCHATTEN, seite350: SEITE350, montag: MO };
export function lage(F, { ein, weg, wahl = {}, saat = 1, stur = 0, bis = 700, tempo = .8, beiBild, je } = {}) {
  const S = F.neuerEinsatz(F.EINSAETZE[ein], saat), dt = 1 / 30, h = S.held, dist = (x, y) => Math.hypot(x - h.x, y - h.y); let i = 0, w = 0, fest = 0, lx = h.x, ly = h.y, liegt = 0;
  while (!S.aus && S.t < bis) {
    if (S.szene) { const s = S.szene; S.szene = ''; for (const m of (wahl[s] || '').split(' ')) if (m) S.w[m] = 1; continue; }
    const E = { sx: 0, sy: 0 }, q = weg[Math.min(i, weg.length - 1)], geh = (x, y, v) => { const d = dist(x, y) || 1; E.sx = (x - h.x) / d * v; E.sy = (y - h.y) / d * v; return d; }, wach = S.leute.filter(m => m.ki && !m.fried && !m.fort), flug = !stur && S.fl?.an && S.fl.l > -420 && S.fl.l < 200, hetzt = wach.some(m => m.zustand === 'kampf' && F.abst(m, h) < 340);
    if (je?.(S, E, geh, dist)) fest = S.t; // der Einsatz führt selbst
   
    else if (q === 'setz') { if ((w += dt) > 8) { w = 0; i--; } }
    else if (q === 'l' || q === 'a') { liegt = q === 'l' ? 1 : 0; i++; }
    else if (q[0] === 'dunkel') { if (S.w.finster || (w += dt) > 45) { w = 0; i++; } } else if (q[0] === 'los') { if (!S.leute.some(m => m.spitzel && !m.fort && m.was !== 'weg') || (w += dt) > q[1]) { w = 0; i++; } }
    else if (q[0] === 'mit') { const g = S.leute.filter(m => m.trupp === q[1] && !m.fort), y = g.reduce((s, m) => s + m.y, 0) / g.length; if (!g.length || y < q[2]) i++; else { const d = geh(g.reduce((s, m) => s + m.x, 0) / g.length, y - 8, 1); E.sx *= Math.min(1, d / 24); E.sy *= Math.min(1, d / 24); } }
    else if (q[0] === 'tu') { if (S.getan[q[1]] !== undefined) i++; else { if (h.liegt && !S.D.arbeit.find(a => a.id === q[1])?.flach) E.runter = 1; else if (!S.tut) E.arbeit = 1; } }
    else if (q[0] === 'wurf') { E.zielt = 1; E.za = Math.atan2(q[2] - h.y, q[1] - h.x); E.zd = dist(q[1], q[2]); if (h.zielt > .5) { E.schuss = 1; i++; } }
    else if (q[0] === 'wart') { if ((w += dt) > q[1]) { w = 0; i++; } }
    else if (q[0] === 'frei') { if (hetzt || !wach.some(m => Math.hypot(m.x - q[1], m.y - q[2]) < q[3]) || (w += dt) > (q[4] || 20)) { w = 0; i++; } }
    else { if (!!h.liegt !== !!(liegt || flug)) E.runter = 1; const d = geh(q[0], q[1], flug ? .1 : hetzt || S.w.hundert_oben ? 1 : tempo); if (d < (q[2] || 14)) i++; }
    if (dist(lx, ly) > 9 || S.tut || flug || ['frei', 'wart', 'dunkel', 'los', 'mit'].includes(q[0])) { lx = h.x; ly = h.y; fest = S.t; } if (S.t - fest > 25) { i = Math.min(weg.length - 1, i + 1); fest = S.t; }
    F.tick(S, E, dt); if (S.fx.some(q => q.art === 'setz')) { const j = weg.indexOf('setz', i); if (j >= 0) i = j + 1; w = 0; liegt = 0; } beiBild?.(S, E, i); S.rufe.length = S.tipps.length = S.fx.length = 0;
  }
  return { S, aus: S.aus || 'zeit', zeit: S.t, alarme: S.alarme, wunden: h.wunden, zahl: S.z?.n || 0, heil: S.heil || 0, verloren: S.verloren || 0, x: h.x, y: h.y };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const F = ladeBoden().boden, [a, b] = process.argv.slice(2);
  const [la, lb] = (a || '').split('_');
  if (LAGEN[la]?.[lb]) { let n = 0; const r = lage(F, { ...LAGEN[la][lb], saat: +b || 1, beiBild(S, E, i) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); for (const q of S.fx) if (['wund', 'gefasst', 'setz', 'brand'].includes(q.art)) console.log(S.t.toFixed(1).padStart(6), '*', q.art, q.x | 0, q.y | 0); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, i, S.z ? 'Zahl ' + S.z.n : '', S.tut || '', S.held.liegt ? 'liegt' : '', S.leute.filter(m => m.gast && !m.fort).map(m => `${m.id} ${F.abst(m, S.held) | 0}`).join(' '), S.leute.filter(m => m.ki && !m.fort && !m.fried && F.abst(m, S.held) < 300).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0} ${m.merk.toFixed(2)}`).join(', '), S.leute.filter(m => m.spitzel && !m.fort).map(m => `[${m.id} ${m.was} ${F.abst(m, S.held) | 0} (${m.x | 0}, ${m.y | 0}) ${m.sah_ ? 'sieht' : ''} arg ${(m.arg || 0).toFixed(2)}]`).join(' ')); } } }); delete r.S; console.log(r); }
  else if (WRACK[a]) { let n = 0; const r = wrackgang(F, { ...WRACK[a], saat: +b || 1, beiBild(S, E, i) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, i, S.wi[0].an ? 'KRACH' : '', S.tut || '', S.held.liegt ? 'liegt' : '', 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.fort && !m.fried && F.abst(m, S.held) < 300).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0} ${m.merk.toFixed(2)}`).join(', ')); } } }); delete r.S; console.log(r); }
  else if (ACHSEL[a?.slice(7)] && a.startsWith('achsel_') || SCHLEICHEN[a]) { let n = 0; const r = schleiche(F, { ...(SCHLEICHEN[a] || { ...ACHSEL[a.slice(7)], ein: 'achsel' }), saat: +b || 1, beiBild(S, E, i) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, i, 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.fort && F.abst(m, S.held) < 400).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0} ${m.merk.toFixed(2)}`).join(', ')); } } }); delete r.S; console.log(r); }
  else if (WEISEN[a]) { let n = 0; const r = versuch(F, { ...WEISEN[a], saat: +b || 1, beiBild(S) { for (const q of S.rufe) console.log(S.t.toFixed(1).padStart(6), q.wer + ':', q.t); for (const q of S.fx) if (['knall', 'wund', 'faellt', 'alarm', 'fund'].includes(q.art)) console.log(S.t.toFixed(1).padStart(6), '*', q.art, q.wer || ''); if (S.t > n) { n += 5; console.log(S.t.toFixed(1).padStart(6), `(${S.held.x | 0}, ${S.held.y | 0})`, S.held.liegt ? 'liegt' : 'steht', 'Licht', (S.held.licht || 0).toFixed(2), S.leute.filter(m => m.ki && !m.tot && !m.fort).map(m => `${m.trupp} ${m.zustand} ${F.abst(m, S.held) | 0}`).join(', ')); } } }); delete r.S; console.log(r); }
  else { /* alle, oder nur eine Gruppe: `wrack 8`, `goole 8`, `achsel 8`, `ancre 8` (nebeneinander gestartet geht es schneller) */ const nur = ['wrack', 'goole', 'achsel', 'ancre', ...Object.keys(LAGEN)].includes(a) && a, N = +(nur ? b : a) || 12, G = (n, l) => nur && n !== nur ? [] : Object.entries(l);
    for (const [n, o] of G('wrack', WRACK)) { const R = Array.from({ length: N }, (_, i) => wrackgang(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(('wrack ' + n).padEnd(14), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'alarme', 'wunden'].map(k => `${k} ${m(k)}`), R.filter(r => r.aus !== 'heim').map(r => `${r.aus} (${r.x | 0}, ${r.y | 0})`).join(' ')); }
    for (const [n, o] of G('goole', SCHLEICHEN)) { const R = Array.from({ length: N }, (_, i) => schleiche(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(('goole ' + n).padEnd(14), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'alarme', 'wuerfe'].map(k => `${k} ${m(k)}`), R.filter(r => r.aus !== 'heim').map(r => `${r.aus} (${r.x | 0}, ${r.y | 0})`).join(' ')); }
    for (const [n, o] of G('achsel', ACHSEL)) { const R = Array.from({ length: N }, (_, i) => schleiche(F, { ...o, ein: 'achsel', bis: 700, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(('achsel ' + n).padEnd(14), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'alarme', 'wuerfe'].map(k => `${k} ${m(k)}`), R.filter(r => r.aus !== 'heim').map(r => `${r.aus} (${r.x | 0}, ${r.y | 0})`).join(' ')); }
    for (const k in LAGEN) for (const [n, o] of G(k, LAGEN[k])) { const R = Array.from({ length: N }, (_, i) => lage(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log((k + ' ' + n).padEnd(16), `${o.soll || 'keiner'} ${R.filter(r => o.soll ? r.aus === o.soll : ['tuer', 'dach', 'wald', 'heim', 'tisch', 'laken', 'bahn', 'zug', 'allein', 'eiche', 'bruecke'].includes(r.aus)).length}/${R.length}`, ...['zeit', 'alarme', 'wunden', 'zahl', 'heil', 'verloren'].map(k => `${k} ${m(k)}`), R.filter(r => r.aus !== o.soll).map(r => `${r.aus} (${r.x | 0}, ${r.y | 0})`).join(' ')); }
    for (const [n, o] of G('ancre', WEISEN)) { const R = Array.from({ length: N }, (_, i) => versuch(F, { ...o, saat: (i + 1) * 77 })), m = k => (R.reduce((q, r) => q + r[k], 0) / R.length).toFixed(1); console.log(n.padEnd(11), `heim ${R.filter(r => r.aus === 'heim').length}/${R.length}`, ...['zeit', 'wunden', 'blut', 'tote', 'flucht', 'alarme', 'schuesse'].map(k => `${k} ${m(k)}`)); } }
}

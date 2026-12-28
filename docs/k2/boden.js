(() => {
'use strict';
/* ===== ZU FUSS: Karte =====
   Einsätze am Boden, von oben gesehen. Alles wird als eigene Datei gebaut (docs/k2/boden.js) und erst beim ersten Einsatz geladen.
   Diese Datei und 01-regeln.js, 02-gegner.js, 03-regie.js laufen ohne Browser: Der Test spielt die Einsätze ohne Bild durch.

   Das Gelände ist ein Höhenfeld in Spielpunkten (18 Punkte sind etwa ein Meter, Figuren sind etwas größer gezeichnet). Aus ihm folgt alles:
   Wer im Trichter liegt, ist verdeckt, weil der Rand höher ist als er, nicht weil eine Regel das sagt. Sicht, Schüsse, Splitter und Schatten
   benutzen dieselbe Höhe.
   Karte als Daten:
     { w, h, saat, wellen: [[Länge, Höhe], …], frei: [[x, y, r], …] keine Zufallstrichter,
       trichter: [[x, y, r, tiefe, eis?], …], streu: [[y0, y1, Anzahl, rmin, rmax], …],
       graben: [{ p: [[x, y], …], b Breite, t Tiefe, wall }], damm: [{ p, b, h }] Sandsäcke, fest: [[x, y, r, h], …] Trümmer, klotz: [[x, y, Länge, Breite, Winkel, h], …] schräg liegende Kästen (Rumpf, Tank), wald: [[x0, y0, x1, y1, Anzahl]] Baumstümpfe,
       draht: [{ p, b, luecke: [[x, r], …] }],
       Stadt und Hafen (alles Rechtecke x0 y0 x1 y1): wasser: [[…]], steg: [[…]] Übergang über Wasser, bruecke: [[…]] gepflasterte Brücke, zille: [[…]] ein Kahn, der quer liegt und über den man gehen kann, pflaster: [[…]], schutt: [[…, Anzahl]] Trümmer eines Hauses,
       kasten: [[…, Höhe, art]] Häuser, Schuppen, Wagen, Mauern, Stapel, Schiffe (art bestimmt nur das Bild, haus hat ein Satteldach), kohle: [[x, y, r, h]] Haufen, dielen: [[…]] Zimmerboden, dach: [[…]] Dach zum Begehen, schacht: [[…]] Lichtschacht, in den man nicht fällt, weil man nicht hineingeht, stufen, weg: [[…]] nur gemalt, tannen: [[x, y, n]] Nadelbäume mit Krone (der Stamm ist fest), laub: [[x, y, Radius, n]] Laubkronen über den Köpfen (den Stamm als kasten 'stamm' dazu), wiese: [[…]] Gras und beete: [[…, 'kohl'|'stangen'|'blumen']], beides nur gemalt, gleis: [[[x, y], …], …] } */
const { wuerfler } = K2.werk, ZELLE = 3;
const klemm = (v, a, b) => v < a ? a : v > b ? b : v, misch = (a, b, t) => a + (b - a) * t, sanft = (a, b, v) => { v = klemm((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const winkel = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
/* Abstand eines Punkts von einem Linienzug */
function vonLinie(p, x, y) {
  let m = 1e9; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], dx = bx - ax, dy = by - ay, t = klemm(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = Math.hypot(x - ax - dx * t, y - ay - dy * t); if (d < m) m = d; }
  return m;
}
const STOFF = { schlamm: 0, eis: 1, draht: 2, diele: 3, schutt: 4, wasser: 5, pflaster: 6, kohle: 7, dach: 8 };
const LAUT = { 1: 1.9, 4: 1.5, 6: 1.12, 7: 1.7, 8: 1.25 }; // wie viel weiter man einen Schritt darauf hört
class Karte {
  constructor(D) {
    const nx = this.nx = Math.ceil(D.w / ZELLE) + 1, ny = this.ny = Math.ceil(D.h / ZELLE) + 1, R = wuerfler(D.saat); this.D = D; this.w = D.w; this.h = D.h;
    this.Z = new Float32Array(nx * ny); this.M = new Uint8Array(nx * ny); this.F = new Uint8Array(nx * ny); this.stand = 0;
    /* sanfte Wellen: Wertrauschen auf einem Gitter */
    for (const [l, a] of D.wellen || [[190, 7], [64, 2.4], [21, .9]]) {
      const gx = Math.ceil(D.w / l) + 2, gy = Math.ceil(D.h / l) + 2, G = Float32Array.from({ length: gx * gy }, () => R() * 2 - 1);
      for (let j = 0; j < ny; j++) { const y = j * ZELLE / l, b = y | 0, v = y - b, V = v * v * (3 - 2 * v); for (let i = 0; i < nx; i++) { const x = i * ZELLE / l, c = x | 0, u = x - c, U = u * u * (3 - 2 * u), q = b * gx + c; this.Z[j * nx + i] += a * misch(misch(G[q], G[q + 1], U), misch(G[q + gx], G[q + gx + 1], U), V); } }
    }
    if (D.kasten) this.hafen(D, R); this.trichter = []; const frei = (x, y, r) => !(D.frei || []).some(f => Math.hypot(f[0] - x, f[1] - y) < f[2] + r * .8);
    for (const [y0, y1, n, a, b] of D.streu || []) for (let i = 0, v = 0; i < n && v < n * 12; v++) { const r = a + (b - a) * R() ** 1.7, x = -r * .4 + R() * (D.w + r * .8), y = y0 + R() * (y1 - y0); if (!frei(x, y, r)) continue; i++; this.senke(x, y, r, r * (.3 + R() * .16), r > 34 && R() < .32, R); }
    for (const [x, y, r, t, e] of D.trichter || []) this.senke(x, y, r, t, e, R);
    for (const g of D.graben || []) this.linie(g.p, g.b / 2 + 22, (i, d) => { const s = g.b / 2, z = this.Z[i]; if (d < s) { this.Z[i] = misch(z, -g.t, 1 - sanft(s - 7, s, d) * .9); if (d < s - 6) this.M[i] = STOFF.diele; } else this.Z[i] = z + (g.wall ?? 7) * (1 - sanft(s + 3, s + 20, d)); });
    for (const g of D.damm || []) this.linie(g.p, g.b / 2 + 2, (i, d) => { if (d < g.b / 2) { this.Z[i] += g.h * (1 - .3 * sanft(g.b * .25, g.b / 2, d)); this.F[i] = 1; } });
    this.staemme = []; for (const [x0, y0, x1, y1, n] of D.wald || []) for (let i = 0, v = 0; i < n && v < n * 9; v++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), r = 4.5 + R() * 4; if (!frei(x, y, 12) || this.M[this.zelle(x, y)] || this.staemme.some(s => Math.hypot(s[0] - x, s[1] - y) < 40)) continue; i++; this.staemme.push([x, y, r, 14 + R() * 40]); }
    for (const [x, y, r, h] of [...this.staemme, ...D.fest || []]) this.kreis(x, y, r + 1, (i, d) => { if (d < r) { this.Z[i] += h; this.F[i] = 1; } });
    for (const [x, y, l, b, a, h] of D.klotz || []) { const c = Math.cos(a), s = Math.sin(a); this.kreis(x, y, Math.hypot(l, b) / 2, (i, d, X, Y) => { const u = Math.abs((X - x) * c + (Y - y) * s), v = Math.abs((Y - y) * c - (X - x) * s); if (u < l / 2 && v < b / 2) { this.Z[i] = Math.max(this.Z[i], 0) + h * (1 - .35 * sanft(l * .3, l / 2, u)); this.F[i] = 1; } }); }
    for (const g of D.draht || []) this.linie(g.p, g.b / 2, (i, d, x) => { if (!this.F[i] && !(g.luecke || []).some(([a, r]) => Math.abs(x - a) < r)) this.M[i] = STOFF.draht; });
  }
  /* Stadt und Hafen: erst der Boden, dann was darauf steht */
  hafen(D, R) {
    const feld = ([a, b, c, d], f) => { for (let j = Math.max(0, Math.ceil(b / ZELLE)); j <= Math.min(this.ny - 1, Math.floor(d / ZELLE)); j++) for (let i = Math.max(0, Math.ceil(a / ZELLE)); i <= Math.min(this.nx - 1, Math.floor(c / ZELLE)); i++) f(j * this.nx + i, i * ZELLE, j * ZELLE); };
    for (const q of D.pflaster || []) feld(q, i => { this.Z[i] *= .25; this.M[i] = STOFF.pflaster; });
    for (const q of D.dielen || []) feld(q, i => { this.Z[i] = 0; this.M[i] = STOFF.diele; }); for (const q of D.schacht || []) feld(q, i => { this.Z[i] = -34; this.M[i] = STOFF.wasser; this.F[i] = 1; }); for (const q of D.dach || []) feld(q, i => { this.Z[i] = 0; this.M[i] = STOFF.dach; this.F[i] = 0; });
    for (const q of D.schutt || []) { const [a, b, c, d, n] = q; feld(q, i => { this.M[i] = STOFF.schutt; }); for (let k = 0; k < n; k++) { const r = 9 + R() * 15, h = 3 + R() * 9; this.kreis(a + r + R() * (c - a - 2 * r), b + r + R() * (d - b - 2 * r), r, (i, e) => { this.Z[i] += h * (1 - (e / r) ** 2); }); } }
    for (const [x, y, r, h] of D.kohle || []) this.kreis(x, y, r, (i, d, X, Y) => { const q = d / (r * (.9 + .1 * Math.sin(5 * Math.atan2(Y - y, X - x) + x))); if (q < 1) { this.Z[i] += h * (1 - q ** 1.5); this.M[i] = STOFF.kohle; } });
    for (const q of D.wasser || []) feld(q, i => { this.Z[i] = -20; this.M[i] = STOFF.wasser; this.F[i] = 1; });
    for (const q of D.steg || []) feld(q, i => { this.Z[i] = 1; this.M[i] = STOFF.diele; this.F[i] = 0; });
    for (const q of D.zille || []) feld(q, i => { this.Z[i] = 3; this.M[i] = STOFF.diele; this.F[i] = 0; });
    for (const q of D.bruecke || []) feld(q, i => { this.Z[i] = 1; this.M[i] = STOFF.pflaster; this.F[i] = 0; });
    for (const q of D.kasten) { const [a, b, c, d, h, art] = q, quer = c - a > d - b; const rund = art === 'heu'; feld(q, (i, x, y) => { if (rund && Math.hypot((x - (a + c) / 2) / (c - a), (y - (b + d) / 2) / (d - b)) > .5) return; const m = quer ? 1 - Math.abs((y - (b + d) / 2) / ((d - b) / 2)) : 1 - Math.abs((x - (a + c) / 2) / ((c - a) / 2)); this.Z[i] = (this.M[i] === STOFF.wasser ? -4 : 0) + (art === 'haus' ? h * (.68 + .32 * m) : h); this.F[i] = 1; }); }
  }
  /* Trichter: Schüssel mit aufgeworfenem Rand, unregelmäßig; tief genug steht Wasser darin, und das ist gefroren */
  senke(x, y, r, t, eis, R) {
    const a = R() * 6.28, b = R() * 6.28, rand = w => 1 + .09 * Math.sin(2 * w + a) + .06 * Math.sin(3 * w + b) + .035 * Math.sin(7 * w + a * 3), g = eis ? -t * .58 : -1e9; this.trichter.push([x, y, r, t, eis ? 1 : 0]);
    this.kreis(x, y, r * 1.75, (i, d, X, Y) => {
      const q = d / (r * rand(Math.atan2(Y - y, X - x))); if (q > 1.6) return; const z = this.Z[i], v = t * .24 * Math.exp(-(((q - 1.08) / .2) ** 2));
      if (q < 1) { const s = -t * (1 - q * q) ** 1.15; let n = misch(z * .35, z, q) + s + v; if (n < g) { n = g; this.M[i] = STOFF.eis; } else if (this.M[i] === STOFF.eis) this.M[i] = 0; this.Z[i] = n; } else this.Z[i] = z + v;
    });
  }
  kreis(x, y, r, f) { const n = this.nx; for (let j = Math.max(0, Math.floor((y - r) / ZELLE)); j <= Math.min(this.ny - 1, Math.ceil((y + r) / ZELLE)); j++) for (let i = Math.max(0, Math.floor((x - r) / ZELLE)); i <= Math.min(n - 1, Math.ceil((x + r) / ZELLE)); i++) { const X = i * ZELLE, Y = j * ZELLE, d = Math.hypot(X - x, Y - y); if (d <= r) f(j * n + i, d, X, Y); } }
  linie(p, r, f) { const X = p.map(q => q[0]), Y = p.map(q => q[1]), n = this.nx; for (let j = Math.max(0, Math.floor((Math.min(...Y) - r) / ZELLE)); j <= Math.min(this.ny - 1, Math.ceil((Math.max(...Y) + r) / ZELLE)); j++) for (let i = Math.max(0, Math.floor((Math.min(...X) - r) / ZELLE)); i <= Math.min(n - 1, Math.ceil((Math.max(...X) + r) / ZELLE)); i++) { const d = vonLinie(p, i * ZELLE, j * ZELLE); if (d <= r) f(j * n + i, d, i * ZELLE, j * ZELLE); } }
  z(x, y) { x = klemm(x / ZELLE, 0, this.nx - 1.001); y = klemm(y / ZELLE, 0, this.ny - 1.001); const i = x | 0, j = y | 0, u = x - i, v = y - j, q = j * this.nx + i, Z = this.Z; return (Z[q] * (1 - u) + Z[q + 1] * u) * (1 - v) + (Z[q + this.nx] * (1 - u) + Z[q + this.nx + 1] * u) * v; }
  zelle(x, y) { return Math.round(klemm(y / ZELLE, 0, this.ny - 1)) * this.nx + Math.round(klemm(x / ZELLE, 0, this.nx - 1)); }
  stoff(x, y) { return this.M[this.zelle(x, y)]; }
  fest(x, y) { return x < 8 || y < 8 || x > this.w - 8 || y > this.h - 8 || this.F[this.zelle(x, y)] === 1; }
  /* Freie Sichtlinie zwischen zwei Punkten im Raum? Die ersten und letzten Schritte zählen nicht, sonst verdeckt sich jeder selbst */
  frei(ax, ay, az, bx, by, bz, rand = 7) {
    const d = Math.hypot(bx - ax, by - ay); if (d < rand * 2) return true; const n = Math.ceil(d / 6);
    for (let i = 1; i < n; i++) { const t = i / n; if (t * d < rand || (1 - t) * d < rand) continue; if (this.z(ax + (bx - ax) * t, ay + (by - ay) * t) > az + (bz - az) * t) return false; }
    return true;
  }
  /* Draht aufschneiden: eine Gasse, r breit */
  schneide(x, y, r) { let n = 0; this.kreis(x, y, r, i => { if (this.M[i] === STOFF.draht) { this.M[i] = 0; n++; } }); if (n) this.stand++; return n; }
  gefaelle(x, y) { return [(this.z(x + 4, y) - this.z(x - 4, y)) / 8, (this.z(x, y + 4) - this.z(x, y - 4)) / 8]; }
}
/* ===== ZU FUSS: Regeln =====
   Zustand S eines Einsatzes: leute (alle, held und egon auch), kugeln, bomben (Handgranaten und Einschläge), lichter (Leuchtkugeln, Mündungsfeuer),
   laut (Geräusche, die man auf dem Boden sieht), fx (Spuren für das Bild und den Ton), w (Merker der Geschichte).
   Höhen über dem Boden: liegend 6, kniend 15, stehend 24. Wer zielt, richtet sich nur so weit auf, dass er über den Rand schießen kann;
   beim Loslassen liegt er wieder unten. */
const HOCH = { liegt: 6, kniet: 15, steht: 24 };
const WAFFE = {
  p08: { n: 'Pistole 08', mag: 8, takt: .3, laden: 1.5, streu: [.3, .03], ruhig: .9, weite: 480, laut: 560, w: 2, ton: 'pistole' }, // acht Schuss im Griff, ein Ersatzmagazin im Futteral
  mg14: { n: 'Parabellum MG 14', takt: .09, salve: [4, 6], pause: .8, streu: .07, weite: 620, laut: 800, w: 2, ton: 'mg' }, // das MG des Beobachters
  mauser: { n: 'Mauser-Gewehr', mag: 5, takt: 1.15, laden: 2.1, ziel: .8, streu: [.26, .02], fstreu: .14, ruhig: 1.05, weite: 680, laut: 720, w: 2, ton: 'gewehr', lang: 1 }, // spanisches Modell, 7 mm, fünf Schuss im Kasten
  enfield: { n: 'Lee-Enfield', takt: 1.5, ziel: .75, streu: .085, weite: 640, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  webley: { n: 'Webley-Revolver', takt: .7, ziel: .5, streu: .13, weite: 260, laut: 520, w: 1, ton: 'pistole' },
  laterne: { n: 'Laterne', mag: 0, weite: 0, laut: 0, w: 0 }, knueppel: { n: 'Knüppel', mag: 0, weite: 0, laut: 0, w: 0 }, keule: { n: 'Grabenkeule', mag: 0, weite: 0, laut: 0, w: 0 }, // Wächter im Hafen: Sie laufen, statt zu schießen
  lewis: { n: 'Lewis-Gewehr', takt: .11, salve: [5, 9], pause: 1.1, mag: 47, laden: 4.6, ziel: .5, streu: .085, weite: 760, laut: 800, w: 2, ton: 'lewis', lang: 1 }, // 47 Schuss im Teller, dann braucht der zweite Mann Zeit
};
const V0 = 980; // Geschwindigkeit der Geschosse, langsamer als in Wirklichkeit, damit Vorbeischüsse zu sehen sind
const zuf = S => { let t = S.r = S.r + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, 1 | t); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const zuf2 = S => zuf(S) + zuf(S) - 1; // Dreieck von -1 bis 1

function neuerMensch(S, o) { const m = { x: 0, y: 0, a: -1.57, v: 0, lage: 'steht', hoch: 24, hp: 3, druck: 0, wunden: 0, schritt: 0, weg: 0, zeit: 0, ...o }; m.hoch = HOCH[m.lage]; S.leute.push(m); return m; }
const abst = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const da = m => !m.tot && !m.fort;
const boden = (S, m) => S.karte.z(m.x, m.y);
const auge = (S, m) => boden(S, m) + m.hoch - 2;

/* ----- Licht: Nacht, Mond und alles, was brennt. Schatten wirft das Gelände ----- */
function hell(S, x, y, z) {
  let l = S.mond + (S.glimm || 0);
  for (const q of S.lichter) { if (!(q.k > 0)) continue; const dx = q.x - x, dy = q.y - y, d = Math.hypot(dx, dy, q.z - z); if (d > q.r) continue; let k = q.k * (1 - d / q.r) ** 1.2; if (k < .02) continue; const h = Math.hypot(dx, dy), s = Math.min(1, 80 / (h || 1)); if (h > 14 && !S.karte.frei(x, y, z, x + dx * s, y + dy * s, z + (q.z - z) * s, 5)) k *= .1; l += k; }
  return Math.min(1, l);
}
/* Eine Leuchtkugel: Knall im Graben, eine Sekunde Steigen, dann brennt sie und sinkt */
function leucht(S, x0, y0, x, y, dauer = 7.5, seite = 'b') { S.lichter.push({ art: 'leucht', x0, y0, x: x0, y: y0, zx: x, zy: y, z: 20, k: 0, r: 620, t: 0, dauer, seite, sw: zuf(S) * 6 }); fx(S, 'abschuss', x0, y0); }
function lichtTick(S, dt) {
  for (const q of S.lichter) { q.t += dt;
    if (q.art === 'wagen' || q.art === 'wagen2') { const w = S.wa, c = q.art === 'wagen' ? S.held : w.f, an = q.art === 'wagen' ? w.licht : c?.an; if (!c) { q.weg = 1; continue; } q.x = c.x + Math.cos(c.a) * 132; q.y = c.y + Math.sin(c.a) * 132; q.z = 58; q.k = an ? q.k0 : 0; continue; }
    if (q.art === 'lampe') { q.k = q.aus ? 0 : q.k0 * (q.fl ? .84 + .1 * Math.sin(q.t * 11 + q.x) + .06 * Math.sin(q.t * 23) : 1); continue; }
    if (q.art === 'laterne') { const m = S.leute.find(e => e.id === q.wer); if (!m || !da(m)) { q.weg = 1; continue; } const a = m.a + .7; q.x = m.x + Math.cos(a) * 13; q.y = m.y + Math.sin(a) * 13; q.z = S.karte.z(m.x, m.y) + 15 + Math.sin(m.schritt * 3.14); q.k = q.k0 * (.95 + .05 * Math.sin(q.t * 9)); continue; }
    if (q.art === 'leucht') { const T = 1.15; if (q.t < T) { const u = q.t / T, e = 1 - (1 - u) ** 2; q.x = misch(q.x0, q.zx, e); q.y = misch(q.y0, q.zy, e); q.z = 20 + 250 * e; q.k = .05; } else { const u = (q.t - T) / q.dauer; if (!q.an) { q.an = 1; fx(S, 'leucht', q.x, q.y); } q.x += (4 + 3 * Math.sin(q.t * 1.3 + q.sw)) * dt; q.z = 270 - 150 * u * u; q.k = Math.min(1, (q.t - T) * 7) * (u > .82 ? Math.max(0, (1 - u) / .18) : 1) * (.9 + .1 * Math.sin(q.t * 31 + q.sw) * Math.sin(q.t * 17)); if (u >= 1) q.weg = 1; } }
    else { q.k = q.k0 * Math.max(0, 1 - q.t / q.dauer); if (q.t >= q.dauer) q.weg = 1; } }
  S.lichter = S.lichter.filter(q => !q.weg);
}
const blitz = (S, x, y, z, k, r, dauer) => S.lichter.push({ art: 'blitz', x, y, z, k, k0: k, r, t: 0, dauer });
const leuchtet = S => S.lichter.some(q => q.art === 'leucht' && q.t > .1);
const fx = (S, art, x, y, o) => { S.fx.push({ art, x, y, ...o }); if (S.fx.length > 80) S.fx.shift(); };

/* ----- Geräusche: Jeder hört, was laut genug ist. Unter einem Einschlag hört niemand etwas ----- */
function laerm(S, x, y, r, von, art = 'schritt') {
  if (S.taub > 0 && r < 400) r *= .3; if (art !== 'stein' && getoese(S, x, y)) r *= .35; const eigen = von?.seite === 'd';
  if (r > 26 && r < 400) S.laut.push({ x, y, r: eigen ? r : 46, t: 0, eigen, art, wer: von?.id });
  for (const e of S.leute) if (e.ki && da(e) && e.seite !== von?.seite) { const d = Math.hypot(e.x - x, e.y - y); if (d < r) hoert(S, e, x, y, art, 1 - d / r); }
}

/* Läuft hier gerade eine Winde? Dann hört man Schritte kaum. winden: [[x, y, Reichweite, Ruhe, Lauf, art?], …] in Sekunden. art 'batterie': Es ist keine Winde, sondern eine Batterie, die über einen hinweg schießt, 'bahn' die Hochbahn, 'leier' ein Leierkasten */
const getoese = (S, x, y) => !!S.wi && S.wi.some((w, i) => w.an && Math.hypot(S.D.winden[i][0] - x, S.D.winden[i][1] - y) < S.D.winden[i][2]);
function windeTick(S, dt) { S.glimm = Math.max(0, (S.glimm || 0) - dt * .4); S.wi.forEach((w, i) => { if (w.zu) return; w.t -= dt; if (w.t <= 0) { const [x, y, , r, l] = S.D.winden[i]; w.an = w.an ? 0 : 1; w.t = w.an ? l : r; const art = S.D.winden[i][5]; fx(S, art === 'batterie' ? w.an ? 'lage' : 'lageaus' : art ? 'nix' : w.an ? 'windean' : 'windeaus', x, y); } if (w.an && (w.r = (w.r || 0) - dt) < 0) { if (S.D.winden[i][5] === 'batterie') { w.r = .28 + zuf(S) * .4; S.glimm = .05 + zuf(S) * .06; fx(S, 'lagefern', S.held.x + zuf2(S) * 500, 0); return; } w.r = .5; const [x, y] = S.D.winden[i]; S.laut.push({ x, y, r: 60, t: 0, art: 'winde' }); } }); }

/* ----- Bewegen ----- */
function bewege(S, m, vx, vy, dt) {
  const K = S.karte, fest_ = S.tram?.an ? (x, y) => K.fest(x, y) || tramFest(S, x, y) : (x, y) => K.fest(x, y), l = m.lage === 'liegt', s = K.stoff(m.x, m.y); let f = 1;
  if (s === STOFF.draht) f = l ? .4 : .2; if (s === STOFF.eis && l) f *= .9;
  const [gx, gy] = K.gefaelle(m.x, m.y), v = Math.hypot(vx, vy); if (v < .01) { m.v += (0 - m.v) * Math.min(1, dt * 10); return 0; }
  f *= klemm(1 - (gx * vx + gy * vy) / v * .55, .55, 1.12); const X = m.x + vx * f * dt, Y = m.y + vy * f * dt; let d = 0;
  if (!fest_(X, Y)) { d = Math.hypot(X - m.x, Y - m.y); m.x = X; m.y = Y; } else if (!fest_(X, m.y) && Math.abs(vx) > 1) { d = Math.abs(X - m.x); m.x = X; } else if (!fest_(m.x, Y) && Math.abs(vy) > 1) { d = Math.abs(Y - m.y); m.y = Y; } else { const q = Math.sign(vx * gy - vy * gx) || 1, a = Math.atan2(vy, vx) + q * 1.2, x2 = m.x + Math.cos(a) * v * dt, y2 = m.y + Math.sin(a) * v * dt; if (!fest_(x2, y2)) { d = v * dt; m.x = x2; m.y = y2; } }
  m.v += (d / dt - m.v) * Math.min(1, dt * 12); m.weg += d; m.schritt += d / (l ? 17 : 25);
  if (Math.floor(m.schritt) !== m.letzt) { m.letzt = Math.floor(m.schritt); const eis = s === STOFF.eis, dr = s === STOFF.draht, r = (l ? 22 : m.v > 70 ? 165 : m.v > 30 ? 74 : 40) * (LAUT[s] || 1) * (dr ? l ? 1.6 : 2.6 : 1); fx(S, dr ? 'draht' : eis ? 'eis' : l ? 'kriech' : 'schritt', m.x, m.y, { wer: m.id, v: r, s }); if (m.seite === 'd' ? !m.leise : !m.still) laerm(S, m.x, m.y, r, m, dr ? 'draht' : 'schritt'); }
  return d;
}
const lege = (m, lage) => { m.lage = lage; };
const drehe = (m, a, dt, v = 7) => { m.a += klemm(winkel(a - m.a), -v * dt, v * dt); m.a = winkel(m.a); };
/* Kleinste Haltung, aus der man (x, y, z) sehen kann; null, wenn es keine gibt */
function haltungFuer(S, m, x, y, z) { const b = boden(S, m); for (const l of ['liegt', 'kniet', 'steht']) if (S.karte.frei(m.x, m.y, b + HOCH[l] - 1.5, x, y, z, 11)) return l; return null; }
const mitte = (S, m) => boden(S, m) + m.hoch * .55;
/* Sieht a den b? Höhe des Kopfes zählt */
const sieht = (S, a, b) => S.karte.frei(a.x, a.y, auge(S, a), b.x, b.y, boden(S, b) + b.hoch * .85);

/* ----- Schießen ----- */
function feuer(S, m, w, a, x, y, z) { // Richtung a mit Streuung schon darin; (x, y, z) der Punkt, auf den die Höhe zielt
  const W = WAFFE[w], l = w === 'p08' ? 17 : 27, X = m.x + Math.cos(a) * l, Y = m.y + Math.sin(a) * l, Z = Math.max(boden(S, m) + m.hoch - 2.5, S.karte.z(X, Y) + 1.5), d = Math.max(30, Math.hypot(x - X, y - Y));
  S.kugeln.push({ x: X, y: Y, z: Z, a, vz: (z - Z) / d * V0, rest: W.weite, von: m.id, seite: m.seite, w: W.w, nah: [] });
  blitz(S, X, Y, Z + 4, w === 'p08' || w === 'webley' ? .7 : .85, w === 'p08' ? 150 : 190, .07); fx(S, 'schuss', X, Y, { a, w, ton: W.ton, wer: m.id }); laerm(S, m.x, m.y, W.laut, m, 'schuss'); m.schoss = S.t; if (m.seite === 'd') S.schuesse++;
}
function kugelTick(S, dt) {
  const K = S.karte;
  for (const q of S.kugeln) {
    const n = Math.ceil(V0 * dt / 7), s = V0 * dt / n, c = Math.cos(q.a), k = Math.sin(q.a);
    for (let i = 0; i < n && !q.weg; i++) {
      q.x += c * s; q.y += k * s; q.z += q.vz * dt / n; q.rest -= s; if (q.rest < 0 || q.x < 0 || q.y < -60 || q.x > K.w || q.y > K.h + 300) { q.weg = 1; break; }
      if (q.y > 0 && q.y < K.h && K.z(q.x, q.y) > q.z && !(S.bw && buchTrifft(S, q) > 1 || q.durch !== undefined && S.karte.fest(q.x, q.y) && Math.abs(q.y - (S.D.buecher.waende[q.durch][1] + S.D.buecher.waende[q.durch][3]) / 2) < 14 && q.w === 1)) { q.weg = 1; fx(S, K.fest(q.x, q.y) ? 'splitter' : 'dreck', q.x, q.y, { a: q.a }); break; }
      for (const m of S.leute) {
        if (m.seite === q.seite || m.fort || m.tot) continue; const d = Math.hypot(m.x - q.x, m.y - q.y); if (d > 30) continue;
        const b = boden(S, m); if (d < 9.5 && q.z < b + m.hoch + 1) { q.weg = 1; treffer(S, m, q.w, q); break; }
        if (!q.nah.includes(m.id)) { q.nah.push(m.id); m.druck = Math.min(1.2, m.druck + (m.ki ? .3 : .22)); m.nahAn = S.t; fx(S, 'zisch', q.x, q.y, { wer: m.id }); if (m.ki) hoert(S, m, q.x - c * 220, q.y - k * 220, 'schuss', 1); }
      }
    }
  }
  S.kugeln = S.kugeln.filter(q => !q.weg);
}
function treffer(S, m, w, q) {
  if (m === S.held) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 1.1; m.wunden += w > 2 ? 2 : 1; m.druck = 1; fx(S, 'wund', m.x, m.y, { a: q.a }); if (m.wunden >= 4) { m.tot = 1; S.aus = S.D.schwer || (S.D.ohne ? S.D.fang || 'gefasst' : 'gefangen'); } else regie(S, 'wund'); return; }
  if (m === S.egon) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 2; m.blut = Math.max(3, m.blut - 16); fx(S, 'wund', m.x, m.y, { a: q.a }); regie(S, 'egonwund'); return; }
  if (m.kam) return kamTrifft(S, m, q);
  if (m.volk) return volkTrifft(S, m);
  if (m.kind) { if (!m.los) { m.mut = Math.max(0, m.mut - .5); m.druck = 1; } return; } /* Kinder erschrecken nur */
  if (m.gast) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 2; m.druck = 1; m.wund = 1; fx(S, 'wund', m.x, m.y, { a: q.a }); regie(S, 'gastwund'); return; }
  if (m.liegt || m.fried && S.D.schuss) return; /* Wer dort liegt, liegt schon */
  m.hp -= w - 1 + (zuf(S) < .62 ? 1 : 0); m.druck = 1; m.mut -= .3; fx(S, 'treffer', m.x, m.y, { a: q.a });
  if (m.zustand === 'haende') S.w.wehrlos = 1;
  if (m.hp <= 0) faellt(S, m, q.a); else { m.wund = 1; if (m.ki) alarm(S, m, q.x - Math.cos(q.a) * 200, q.y - Math.sin(q.a) * 200); }
}
function faellt(S, m, a) { m.tot = 1; m.lage = 'liegt'; m.hoch = 4; m.fa = a; m.tt = S.t; S.gefallen++; fx(S, 'faellt', m.x, m.y); for (const e of S.leute) if (e.ki && da(e) && e.trupp === m.trupp) e.mut -= .32; regie(S, 'gefallen', m); }

/* ----- Handgranaten und Einschläge ----- */
const LUNTE = 4; // Mills Nr. 5: Zünder etwa vier bis fünf Sekunden, die frühen brauchten sieben
function wirf(S, m, x, y) { const d = Math.max(20, Math.hypot(x - m.x, y - m.y)), T = .5 + d / 300, z = boden(S, m) + 18, zz = S.karte.z(x, y) + 2; S.bomben.push({ art: 'mills', x: m.x, y: m.y, z, vx: (x - m.x) / T, vy: (y - m.y) / T, vz: (zz - z) / T + 170 * T, t: 0, lunte: LUNTE - .8, von: m.id, dreh: 0 }); fx(S, 'wurf', m.x, m.y); }
const REICH = { mills: 78, granate: 105 };
function knall(S, x, y, art) {
  const z = S.karte.z(x, y) + 5, R = REICH[art]; S.taub = art === 'granate' ? 2.6 : 1.6; if (S.lied) erschrickt(S, x, y, 430, .62); blitz(S, x, y, z + 24, 1.3, 420, .32); fx(S, 'knall', x, y, { gross: art === 'granate' });
  if (art === 'granate') { const r = 30 + zuf(S) * 12; S.neu.push([x, y, r, r * .42, S.r]); S.karte.senke(x, y, r, r * .42, 0, wuerfler(S.r)); S.karte.stand++; }
  for (const m of S.leute) { if (!da(m)) continue; const d = Math.hypot(m.x - x, m.y - y); if (d < R * 2.4) { m.druck = Math.max(m.druck, 1.1 - d / R * .4); m.nahAn = S.t; } if (d > R) continue; const b = boden(S, m); if (d > 16 && !S.karte.frei(x, y, z + 3, m.x, m.y, b + m.hoch * .6, 6)) continue; const s = d < R * .42 ? 3 : d < R * .72 ? 2 : m.lage === 'liegt' ? 0 : 1; if (s) treffer(S, m, s + (m.ki ? 1 : 0), { a: Math.atan2(m.y - y, m.x - x), x, y }); }
  for (const e of S.leute) if (e.ki && da(e) && art !== 'granate') { const d = Math.hypot(e.x - x, e.y - y); if (d < 900) hoert(S, e, x, y, 'knall', 1 - d / 900); }
}
function bombeTick(S, dt) {
  const K = S.karte;
  for (const b of S.bomben) { b.t += dt;
    if (b.art === 'granate') { if (b.t >= b.lunte) { b.weg = 1; knall(S, b.x, b.y, 'granate'); } continue; }
    if (b.art === 'kohle' && b.liegt) { b.weg = 1; fx(S, 'stein', b.x, b.y); laerm(S, b.x, b.y, 250, S.held, 'stein'); zaehlHoert(S, b.x, b.y); continue; }
    const X = b.x + b.vx * dt, Y = b.y + b.vy * dt; if (K.fest(X, Y) && b.z < K.z(X, Y)) { b.vx *= -.3; b.vy *= -.3; } else { b.x = X; b.y = Y; } b.z += b.vz * dt; b.vz -= 340 * dt; b.dreh += dt * 9; const g = K.z(b.x, b.y) + 1.5;
    if (b.z <= g) { if (b.vz < -40) fx(S, 'aufschlag', b.x, b.y); b.z = g; b.vz = Math.max(0, -b.vz * .25); const [gx, gy] = K.gefaelle(b.x, b.y), f = Math.exp(-dt * 3.4); b.vx = b.vx * f - gx * 210 * dt; b.vy = b.vy * f - gy * 210 * dt; b.liegt = 1; }
    if (b.t >= b.lunte) { b.weg = 1; knall(S, b.x, b.y, 'mills'); } }
  S.bomben = S.bomben.filter(b => !b.weg);
}

/* ----- Der Held -----
   Eingabe E: sx, sy (Laufrichtung, Länge 0 bis 1), zielt, za (Winkel), Tasten als Kanten: schuss, runter, egon, feuer, verband, wurf { x, y } */
function heldTick(S, E, dt) {
  const h = S.held, K = S.karte, ohne = S.D.ohne; if (h.zieht && E.zielt) laessLos(S); /* Wer zielt, braucht beide Hände */ const z = h.zieht ? S.egon : null, m = Math.min(1, Math.hypot(E.sx || 0, E.sy || 0)); if (h.tot) return; h.druck = Math.max(0, h.druck - dt * .35); h.takt = Math.max(0, h.takt - dt);
  if (E.runter) { h.liegt = !h.liegt; fx(S, 'kleid', h.x, h.y); }
  h.zielt = (E.zielt || E.schuss && h.zielt) && !z ? (h.zielt || 0) + dt : 0; h.puls = Math.max(0, h.zielt ? (h.puls ?? 2.4) - dt : Math.min(2.4, (h.puls ?? 2.4) + dt * .8)); // Atem anhalten: So lange steht die Zeit fast still
  let v = m < .08 ? 0 : z ? (h.liegt ? 21 : 37) * (.4 + .6 * m) : h.liegt ? 30 * (.35 + .65 * m) : m > .82 ? 96 : 18 + 42 * m; if (h.traegt) v = Math.min(v, h.traegt.schwer ? 40 : 62); if (S.lied?.an) v = Math.min(v, 58); v *= 1 - .09 * h.wunden; if (S.ka) v *= kalterFuss(S); if (S.sl?.an) v = Math.min(v, S.sl.last ? 46 : 66); if (h.zielt) v *= .32; if (h.schneidet > 0) v = 0;
  const a = Math.atan2(E.sy, E.sx); if (v) bewege(S, h, Math.cos(a) * v, Math.sin(a) * v, dt); else h.v *= Math.max(0, 1 - dt * 12); if (h.v < .5) h.v = 0;
  if (h.zielt) drehe(h, E.za, dt, 12); else if (v) drehe(h, z ? Math.atan2(z.y - h.y, z.x - h.x) : a, dt, 9);
  /* Haltung: liegen, geduckt gehen, laufen; beim Zielen gerade so hoch wie nötig */
  let l = h.liegt ? 'liegt' : v > 70 ? 'steht' : 'kniet'; if (!h.liegt && v > 1 && v <= 70) l = 'steht'; if (h.zielt && !ohne) { const q = zielpunkt(S, h, E.za), n = haltungFuer(S, h, q.x, q.y, q.z); if (n && HOCH[n] > HOCH[l]) l = n; } h.lage = l; const ho = l === 'steht' && v <= 70 && !h.zielt ? 20 : HOCH[l]; h.hoch += (ho - h.hoch) * Math.min(1, dt * 11);
  /* Zielen: ruhige Hand braucht Zeit */
  const W = WAFFE[h.waffe || 'p08']; h.streu = !h.zielt ? W.streu[0] : misch(W.streu[0], W.streu[1] * (1 + h.wunden * .35) * (h.lage === 'liegt' ? .8 : 1), 1 - (1 - Math.min(1, h.zielt / W.ruhig)) ** 2) + h.v * .0022 + h.druck * .03 + istKalt(S) * .1;
  if (h.laedt > 0) { h.laedt -= dt; if (h.laedt <= 0) { const n = Math.min(W.mag, h.vorrat); h.mag = n; h.vorrat -= n; fx(S, 'geladen', h.x, h.y); } }
  /* Ohne Waffe: ein Stück Kohle werfen. Wer es hört, geht nachsehen. Auf einem Kohlenhaufen füllt er sich die Taschen */
  if (ohne) { if (h.zielt) { const d = klemm(E.zd || 120, 50, 330); h.zw = [klemm(h.x + Math.cos(h.a) * d, 12, K.w - 12), klemm(h.y + Math.sin(h.a) * d, 12, K.h - 12)]; }
    if (S.D.wurf?.nie) h.zw = null; if (E.schuss && h.takt <= 0 && h.zw) { if (h.kohle > 0) { h.kohle--; h.takt = .7; h.wurf = S.t; S.wuerfe = (S.wuerfe || 0) + 1; const [x, y] = h.zw, T = .35 + Math.hypot(x - h.x, y - h.y) / 330, z0 = boden(S, h) + 18; S.bomben.push({ art: 'kohle', x: h.x, y: h.y, z: z0, vx: (x - h.x) / T, vy: (y - h.y) / T, vz: (K.z(x, y) + 2 - z0) / T + 170 * T, t: 0, lunte: 9, von: 'held', dreh: 0 }); fx(S, 'wurf', h.x, h.y); } else fx(S, 'leer', h.x, h.y); h.zw = null; }
    if (K.stoff(h.x, h.y) === STOFF.kohle && h.kohle < 4) { h.kohle = 4; S.tipps.push('kohle'); fx(S, 'fund', h.x, h.y); } }
  else if (E.schuss && !z && h.takt <= 0 && !(h.laedt > 0)) { if (h.mag > 0) { const q = zielpunkt(S, h, h.a); h.mag--; h.takt = W.takt; feuer(S, h, h.waffe || 'p08', winkel(q.a + zuf2(S) * h.streu), q.x, q.y, q.z); if (W.stoss) h.stoss = W.stoss - 1; h.zielt = Math.min(h.zielt, .25); if (!h.mag && h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } else fx(S, 'leer', h.x, h.y); }
  if (E.wurf && h.granaten > 0 && !z) { h.granaten--; h.wurf = S.t; wirf(S, h, E.wurf.x, E.wurf.y); }
  if (E.verband && h.verband > 0) { const g = verbandFuer(S); if (g) { h.verband--; if (g === h) h.wunden--; else if (g.kam) { g.wund = 0; g.aus = 0; S.kamheil = (S.kamheil || 0) + 1; } else { g.blut = Math.min(100, g.blut + 30); g.verbunden = 1; } fx(S, 'verband', g.x, g.y); regie(S, 'verband', g); } }
  if (E.egon) { if (!S.sl) egonRuf(S); else if (!E.arbeit || !arbeitHier(S)) schlittenRuf(S); } if (S.D.arbeit || S.bw || S.gt || S.eb || S.ka || S.lf) arbeitTick(S, E, m, dt); if (h.traegt) S.bw ? buchFallen(S) : lastAb(S); if (E.zug && S.gspur) S.gfolgt = S.gfolgt ? 0 : 1;
  if (E.feuer && S.egon.mg > 0) { S.egon.feuert = !S.egon.feuert; S.egon.folgt = 0; if (h.zieht) laessLos(S); regie(S, S.egon.feuert ? 'feuer' : 'feueraus'); }
  /* Drahtschere: Wer im Draht liegt oder steht, schneidet sich durch */
  if (h.schere && K.stoff(h.x + Math.cos(a) * 9, h.y + Math.sin(a) * 9) === STOFF.draht && m > .2) { h.schneidet = (h.schneidet || 0) + dt; if (h.schneidet > .85) { const x = h.x + Math.cos(a) * 12, y = h.y + Math.sin(a) * 12; K.schneide(x, y, 16); S.schnitte.push([x, y, 16]); h.schneidet = 0; fx(S, 'schnitt', x, y); laerm(S, x, y, 60, h, 'schnitt'); } } else h.schneidet = 0;
  if (h.v < 4 && h.lage === 'liegt') h.still = (h.still || 0) + dt; else h.still = 0;
  h.licht = hell(S, h.x, h.y, boden(S, h) + h.hoch * .8); h.auffaellig = auffaellig(S, h);
}
/* Arbeit mit den Händen: schneiden, heben, nachsehen. arbeit: [{ id, x, y, r, dauer, takt, laut, knopf, wenn (mehrere mit &), licht, nimmt: 1 (verbraucht eines von dem, was wurf nennt, und geht ohne nicht) }]. Alle takt Sekunden macht sie ein Geräusch, das laut weit reicht;
   flach heißt, dass er dabei liegen bleiben kann; licht heißt, dass dabei eine Taschenlampe brennt. Wer geht, wirft oder sich hinlegt, hört auf und fängt später dort wieder an */
const arbeitHier = S => S.wa ? S.wa.platt && S.wa.ersatz ? { id: 'rad', knopf: 'RAD WECHSELN', b: 'heben', x: S.held.x, y: S.held.y } : null : S.bw && buchArbeit(S) || (S.gt || S.eb) && geraetArbeit(S) || S.ka && kaltArbeit(S) || (S.D.arbeit || []).find(q => S.getan[q.id] === undefined && (!q.nimmt || S.held.kohle > 0) && Math.hypot(q.x - S.held.x, q.y - S.held.y) < q.r && (!q.wenn || q.wenn.split(' & ').every(c => wahrheit(S, c)))) || S.me && mengeArbeit(S) || S.lf && feldArbeit(S) || S.mi && minenArbeit(S);
function arbeitTick(S, E, m, dt) {
  const h = S.held, q = arbeitHier(S); if (E.arbeit) { S.tut = S.tut || !q ? '' : q.id; if (S.tut && !q.flach) h.liegt = 0; } if (!S.tut) return; if (!q || q.id !== S.tut || m > .3 || h.liegt && !q.flach || h.zielt) { S.tut = ''; return; }
  dt *= klammeHand(S); const a = S.werk[q.id] = (S.werk[q.id] || 0) + dt, n = Math.floor(a / q.takt); drehe(h, Math.atan2(q.y - h.y, q.x - h.x), dt, 8); if (n > Math.floor((a - dt) / q.takt)) { fx(S, q.licht ? 'kleid' : 'schnitt', q.x, q.y); if (q.laut) laerm(S, h.x, h.y, q.laut, h, 'schnitt'); }
  if (q.licht && !S.lichter.some(l => l.wer === 'lampe')) S.lichter.push({ art: 'blitz', wer: 'lampe', x: q.x, y: q.y, z: S.karte.z(q.x, q.y) + 16, k: .5, k0: .5, r: 90, t: 0, dauer: .6 });
  if (a >= q.dauer && q.nach) { delete S.werk[q.id]; S.tut = ''; q.nach(S); return; } if (a >= q.dauer) { S.getan[q.id] = S.t; S.tut = ''; if (q.nimmt) h.kohle--; fx(S, 'fund', q.x, q.y); }
}
/* Wie sehr jemand auffällt: Licht, Haltung, Bewegung */
/* Im Hafen (tarn) trägt er eine Arbeitsjacke: Wer aufrecht geht, fällt von Weitem kaum auf, wer rennt oder im Licht kriecht, schon */
const auffaellig = (S, m) => S.D.tarn ? (m.licht ?? 0) * (m.v > 65 ? 1.7 : m.hoch < 9 ? m.v > 6 ? .7 : .22 : .32) : (m.licht ?? hell(S, m.x, m.y, boden(S, m) + m.hoch * .8)) * (m.hoch < 9 ? .22 : m.hoch < 17 ? .6 : 1) * (m.v > 65 ? 1.5 : m.v > 6 ? 1 : .36);
/* Wohin die Waffe in Richtung a zeigt: auf den sichtbaren Gegner, der der Richtung am nächsten ist, sonst flach übers Feld */
function zielpunkt(S, h, a) {
  let b = null, bw = .17; for (const e of S.leute) if (e.ki && da(e) && e.zustand !== 'haende' && (e.sicht > .2 || e.gemerkt > S.t - .4)) { const d = abst(e, h), w = Math.abs(winkel(Math.atan2(e.y - h.y, e.x - h.x) - a)) * (1 + d / 900); if (w < bw + 7 / d) { bw = w; b = e; } }
  if (b) { const A = Math.atan2(b.y - h.y, b.x - h.x), o = boden(S, b), f = [.6, .78, .92].find(f => S.karte.frei(h.x, h.y, boden(S, h) + 15, b.x, b.y, o + b.hoch * f, 11)) ?? .6; return { x: b.x, y: b.y, z: o + b.hoch * f, a: winkel(a + winkel(A - a) * .8), e: b }; }
  const x = h.x + Math.cos(a) * 170, y = h.y + Math.sin(a) * 170; return { x, y, z: S.karte.z(x, y) + 11, a };
}
const verbandFuer = S => { const h = S.held, e = S.egon, k = S.kam?.find(m => m.wund && !m.fort && abst(h, m) < 40); if (k && (k.aus || !h.wunden)) return k; return e.da && !e.fort && !e.verbunden && abst(h, e) < 40 && h.wunden < 2 ? e : h.wunden ? h : e.da && !e.fort && abst(h, e) < 40 && e.blut < 70 ? e : null; };

/* ----- Der Verwundete ----- */
const NAH = 36;
function egonRuf(S) { const h = S.held, e = S.egon; if (!e.da || e.fort) return; if (h.zieht) return laessLos(S); if (abst(h, e) < NAH) { h.zieht = 1; e.folgt = 0; e.feuert = 0; h.zielt = 0; fx(S, 'kleid', h.x, h.y); regie(S, 'zieht'); } else { e.folgt = !e.folgt; e.feuert = 0; regie(S, e.folgt ? 'komm' : 'bleib'); } }
function laessLos(S) { S.held.zieht = 0; }
function egonTick(S, dt) {
  const e = S.egon, h = S.held; if (!e.da || e.fort) return; e.druck = Math.max(0, e.druck - dt * .3); e.takt = Math.max(0, e.takt - dt); let v = 0;
  if (h.zieht) { const d = abst(h, e); if (d > 30) { const a = Math.atan2(h.y - e.y, h.x - e.x), s = Math.min(90, (d - 30) * 9); bewege(S, e, Math.cos(a) * s, Math.sin(a) * s, dt); if (d > 60) { e.x = h.x - Math.cos(a) * 58; e.y = h.y - Math.sin(a) * 58; } v = 1; } drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 6); if (h.tot) h.zieht = 0; }
  else if (e.folgt) { const d = abst(h, e); if (d < 34) { e.folgt = 0; } else if (e.druck < .7) { const a = Math.atan2(h.y - e.y, h.x - e.x); drehe(e, a, dt, 4); bewege(S, e, Math.cos(a) * 19, Math.sin(a) * 19, dt); v = 1.6; } }
  if (!v) e.v *= Math.max(0, 1 - dt * 10);
  e.blut = Math.max(0, e.blut - dt * (e.verbunden ? .11 : .24) * (1 + v * .35)); e.lage = 'liegt'; let ho = 6;
  /* Feuerschutz: Er schiebt sich an den Rand und hält auf, was er sieht oder was gerade geschossen hat */
  if (e.feuert) {
    let z = null, zd = 1e9; for (const g of S.leute) if (g.ki && da(g) && g.zustand !== 'haende') { const d = abst(g, e); if (d < 560 && d < zd && (g.sicht > .15 || g.schoss > S.t - 1.5 || d < 90) && haltungFuer(S, e, g.x, g.y, mitte(S, g))) { zd = d; z = g; } }
    if (z) { const l = haltungFuer(S, e, z.x, z.y, mitte(S, z)); ho = HOCH[l]; e.lage = l === 'steht' ? 'kniet' : l; drehe(e, Math.atan2(z.y - e.y, z.x - e.x), dt, 5); const W = WAFFE.mg14; if (e.takt <= 0 && e.hoch > ho - 3 && Math.abs(winkel(Math.atan2(z.y - e.y, z.x - e.x) - e.a)) < .1) { e.salve ??= 4; feuer(S, e, 'mg14', e.a + zuf2(S) * W.streu, z.x, z.y, mitte(S, z)); e.mg--; e.takt = W.takt; if (--e.salve <= 0 || !e.mg) { e.takt = W.pause; e.salve = undefined; } if (!e.mg) { e.feuert = 0; regie(S, 'leer'); } } }
  }
  e.hoch += (ho - e.hoch) * Math.min(1, dt * 6); e.licht = hell(S, e.x, e.y, boden(S, e) + e.hoch); e.auffaellig = auffaellig(S, e);
}
/* ===== ZU FUSS: Gegner =====
   Jeder Gegner sieht und hört für sich. merk (0 bis 1) füllt sich: ab .35 horcht er und geht nachsehen, bei 1 gibt er Alarm, und sein Trupp weiß Bescheid.
   zustand: weg (geht seinen Weg), wacht (liegt auf Posten), horch, such, kampf, flieht, haende.
   Im Kampf sucht er Deckung in einem Trichter, richtet sich zum Schießen auf und duckt sich wieder; einer geht vor, während die anderen schießen.
   Vorbeischüsse drücken ihn zu Boden (druck). Fallen Kameraden, sinkt der Mut: Dann läuft er weg oder hebt die Hände. */
const TEMPO = { weg: 33, such: 30, vor: 78, renn: 98, kriech: 26, jagd: 85 };
const ruf = (S, e, t) => { if (S.t - (S.rufT || -9) < 1.3 || !da(e)) return; S.rufT = S.t; S.rufe.push({ wer: e.id, t, zeit: S.t, d: 1.3 + t.length * .05 }); };
const eines = (S, k) => { const l = S.D.rufen?.[k] || RUFE[k]; return l[zuf(S) * l.length | 0]; };
const RUFE = { horch: ['Hear that?', 'What was that?', 'Quiet!'], alarm: ['There! Jerry!', 'Over there!', 'There they are!'], bombe: ['Bomb!'], verloren: ['Lost him.', 'Where did he go?'], laden: ['Loading!', 'New drum!'], vor: ['Cover me!', 'Going round!'], unten: ['Keep down!', 'Christ!'], haende: ['Don’t shoot!', 'Kamerad! Kamerad!'], weg: ['Back! Get back!'], egon: ['Here’s one!'] };

function hoert(S, e, x, y, art, st) {
  if (!da(e) || e.fried || ['flieht', 'haende', 'kampf'].includes(e.zustand) || S.D.ohne && art !== 'stein' && inMenge(S, S.held)) return;
  const nah = Math.hypot(e.x - x, e.y - y); if (art === 'schuss' || art === 'knall') { if (nah < 430) return alarm(S, e, x + zuf2(S) * 60, y + zuf2(S) * 60); e.merk = Math.max(e.merk, .5); } else if (art === 'stein') { e.merk = klemm(e.merk + .1, .5, .7); e.schau = 1; return horch(S, e, x, y); } else e.merk = Math.min(.95, e.merk + .1 + .34 * st);
  if (e.merk > .35) horch(S, e, x + zuf2(S) * 34, y + zuf2(S) * 34); if (e.bleibt && e.merk > .7) meldet(S, e, x, y);
}
/* Ein Horchposten, der etwas gehört hat, bleibt in seinem Loch: Er schießt Licht und schickt die Streife hin */
function meldet(S, e, x, y) {
  if (S.t - (S.gemeldet ?? -99) < 7) return; S.gemeldet = S.t; S.meldungen = (S.meldungen || 0) + 1; S.lt = Math.min(S.lt, .5); S.rufT = -9; ruf(S, e, eines(S, 'alarm'));
  for (const g of S.leute) if (g.ki && da(g) && !g.bleibt && !g.fried && abst(g, e) < 800 && !['kampf', 'flieht', 'haende'].includes(g.zustand)) { g.merk = Math.max(g.merk, .6); g.schau = 1; horch(S, g, x + zuf2(S) * 60, y + zuf2(S) * 60); }
}
function horch(S, e, x, y) { if (e.zustand === 'kampf') return; e.ziel = { x, y }; if (e.zustand === 'horch' || e.zustand === 'such') { e.seit = Math.min(e.seit, 1); return; } e.alt = e.zustand; e.zustand = 'horch'; e.seit = 0; fx(S, 'horcht', e.x, e.y, { wer: e.id }); if (zuf(S) < .6) ruf(S, e, eines(S, 'horch')); }
function alarm(S, e, x, y, wen = 'held') {
  const T = S.trupps[e.trupp] ??= {}, neu = !(T.t > S.t - 12); Object.assign(T, { x, y, t: S.t, wen });
  for (const g of S.leute) if (g.ki && da(g) && g.trupp === e.trupp && (g === e || abst(g, e) < 380) && !['kampf', 'flieht', 'haende'].includes(g.zustand)) { g.alt = g.zustand === 'horch' || g.zustand === 'such' ? g.alt : g.zustand; g.zustand = 'kampf'; g.warte = (g === e ? .35 : .6) + zuf(S) * .7; g.merk = 1; g.deckung = null; g.zt = 0; }
  if (neu) { S.alarme++; ruf(S, e, eines(S, 'alarm')); fx(S, 'alarm', e.x, e.y, { wer: e.id }); regie(S, 'alarm'); if (S.D.ohne) for (const g of S.leute) if (g.ki && da(g) && !g.fried && g.trupp !== e.trupp && abst(g, e) < 420) { g.merk = Math.max(g.merk, .6); horch(S, g, x, y); } }
}
/* Mitten unter Leuten mit deckt: 1 (Umzug, Schlange) fällt einer nicht auf, solange er weder rennt noch kriecht */
const inMenge = (S, m) => { if (m.v > 65 || m.lage === 'liegt') return false; const [soll, weit] = S.D.menge || [3, 58]; let n = 0; for (const g of S.leute) if (g.deckt && da(g) && abst(g, m) < weit && ++n >= soll) return true; return false; };
/* Wie schnell e den m bemerkt, je Sekunde */
function bemerkt(S, e, m) {
  const d = abst(e, m); if (d > 470 || S.D.ohne && d > 12 && inMenge(S, m)) return 0; const w = Math.abs(winkel(Math.atan2(m.y - e.y, m.x - e.x) - e.a)), k = w < .95 ? 1 : w < 1.6 ? .35 : d < 46 ? .5 : 0; if (!k || !sieht(S, e, m)) return 0;
  const f = klemm(1.25 - d / (95 + 430 * (m.licht || 0)), 0, 1.1) * (S.D.schattig && unterLaub(S, m) ? S.D.schattig : 1) * (S.ka && imKeller(S, m) ? .3 : 1); if (S.D.tarn) return (S.D.scharf || 1) * (e.wach || 1) * 2.2 * (m.auffaellig || 0) * f * k * (d < 80 ? 1 + (80 - d) / 40 : 1) + (d < 40 ? 2.2 * k : 0); return 2.5 * (m.auffaellig || 0) * f * k + (d < 34 ? 1.8 * k : 0);
}
function deckungFuer(S, e, z, vor) {
  let b = null, bw = 1e9; const soll = vor ? 105 : 190, zz = S.karte.z(z.x, z.y) + 20;
  for (const [x, y, r, t] of S.karte.trichter) { if (r < 20 || t < 8 || x < 30 || x > S.karte.w - 30) continue; const d = Math.hypot(x - e.x, y - e.y); if (d > (vor ? 240 : 190)) continue; const a = Math.atan2(z.y - y, z.x - x), X = x + Math.cos(a) * r * .55, Y = y + Math.sin(a) * r * .55, dz = Math.hypot(z.x - X, z.y - Y); if (dz < 62 || S.karte.fest(X, Y) || S.karte.stoff(X, Y) === STOFF.eis) continue;
    const w = d + Math.abs(dz - soll) * .8 + zuf(S) * 36 + (S.karte.frei(z.x, z.y, zz, X, Y, S.karte.z(X, Y) + 6) ? 70 : 0) + (S.leute.some(g => g.ki && g !== e && da(g) && g.deckung && Math.hypot(g.deckung.x - X, g.deckung.y - Y) < 30) ? 90 : 0); if (w < bw) { bw = w; b = { x: X, y: Y }; } }
  return b || { x: e.x, y: e.y };
}
function lauf(S, e, x, y, v, dt) { // auf (x, y) zu, um Festes und Draht herum
  const d = Math.hypot(x - e.x, y - e.y); if (d < 7) { e.v *= .7; return true; } let a = Math.atan2(y - e.y, x - e.x), K = S.karte; if (e.um && S.t < e.um[1]) a += e.um[0];
  else for (const o of [0, .6, -.6, 1.2, -1.2]) { const X = e.x + Math.cos(a + o) * 16, Y = e.y + Math.sin(a + o) * 16; if (!K.fest(X, Y) && K.stoff(X, Y) !== STOFF.draht) { if (o) e.um = [o, S.t + .5]; a += o; break; } }
  drehe(e, a, dt, 6); bewege(S, e, Math.cos(a) * v, Math.sin(a) * v, dt); return false;
}
function gegnerTick(S, e, dt) {
  if (e.volk) return volkTick(S, e, dt);
  if (e.ziege) return ziegeTick(S, e, dt); if (e.kuh) return kuhTick(S, e, dt);
  const h = S.held, g = S.egon, W = WAFFE[e.waffe], K = S.karte, frie = S.D.ohne, [HO, LAGE] = frie && !e.bleibt ? [24, 'steht'] : [15, 'kniet'], fix = e.fix && (!frie || e.bleibt); e.druck = Math.max(0, e.druck - dt * .24); e.takt = Math.max(0, (e.takt || 0) - dt); e.warte = Math.max(0, (e.warte || 0) - dt); e.seit = (e.seit || 0) + dt; let ho = 24, lage = 'steht';
  /* Was der Spieler von ihm sieht: Hannes oder Egon haben ihn im Blick, und es ist hell oder nah genug */
  e.licht = hell(S, e.x, e.y, boden(S, e) + e.hoch * .8); const siehtMich = m => { const d = abst(m, e); return d < 105 + 640 * e.licht && K.frei(m.x, m.y, auge(S, m) + (m === h && !m.zielt ? 3 : 0), e.x, e.y, boden(S, e) + e.hoch * .9); }, s = !h.tot && (e.fried ? abst(h, e) < (e.seh || (S.D.tag ? 900 : 210)) : siehtMich(h)) || g.da && !g.fort && !h.zieht && siehtMich(g); e.sicht = klemm(e.sicht + (s ? dt * 6 : -dt * 2.2), 0, 1); if (s) e.gemerkt = S.t;
  if (e.liegt) { e.v = 0; e.lage = 'liegt'; e.hoch += (6 - e.hoch) * Math.min(1, dt * 7); return; }
  if (e.spitzel && e.zustand !== 'kampf') return spitzelTick(S, e, dt);
  if (e.zustand === 'flieht') { const auf = S.D.flucht ? -1 : 1, a = Math.atan2(e.y - h.y + 260 * auf, e.x - h.x), x = klemm(e.x + Math.cos(a) * 90, 30, K.w - 30); lauf(S, e, x, e.y + Math.sin(a) * 90 + 30 * auf, TEMPO.renn, dt); if (e.y > K.h - 40 || auf < 0 && e.y < (e.bisy || 40) || abst(e, h) > 560 && e.sicht < .1) { e.fort = 1; regie(S, 'weg'); } e.hoch += (24 - e.hoch) * Math.min(1, dt * 8); e.lage = 'steht'; return; }
  if (e.zustand === 'haende') { e.v = 0; e.lage = 'kniet'; e.hoch += (17 - e.hoch) * Math.min(1, dt * 8); drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 3); if (e.seit > 4 && (abst(e, h) > 190 || e.seit > 14)) { e.zustand = 'flieht'; S.verschont++; } return; }
  /* Handgranate in der Nähe: weg da */
  const b = S.bomben.find(b => b.art === 'mills' && b.liegt && b.t > .75 && Math.hypot(b.x - e.x, b.y - e.y) < 90); if (b && !e.fix) { if (!b.gerufen) { b.gerufen = 1; S.rufT = -9; ruf(S, e, 'Bomb!'); } const a = Math.atan2(e.y - b.y, e.x - b.x); lauf(S, e, e.x + Math.cos(a) * 60, e.y + Math.sin(a) * 60, TEMPO.renn, dt); e.lage = 'steht'; e.hoch += (20 - e.hoch) * Math.min(1, dt * 8); e.merk = 1; return; }
  /* Mut */
  if (e.mut < .36 && e.zustand === 'kampf') { if (abst(e, h) < 170 && e.sicht > .5 && zuf(S) < .7) { e.zustand = 'haende'; e.seit = 0; S.rufT = -9; ruf(S, e, eines(S, 'haende')); regie(S, 'haende'); } else { e.zustand = 'flieht'; ruf(S, e, eines(S, 'weg')); } S.geflohen++; return; }
  e.mut = Math.min(1, e.mut + dt * .008);
  /* Sehen */
  if (!e.fried && (e.warte <= 0 || e.zustand !== 'kampf')) { let r = h.tot ? 0 : bemerkt(S, e, h), wen = h; if (g.da && !g.fort) { const q = bemerkt(S, e, g) * (g.feuert ? 2 : .8); if (q > r) { r = q; wen = g; } } if (S.kam && !S.lf) for (const p of S.kam) if (!p.aus && !p.fort) { const q = bemerkt(S, e, { ...p, auffaellig: .55, licht: .8 }) * .9; if (q > r) { r = q; wen = p; } } if (S.gspur) for (const p of gaeste(S)) if (abst(p, e) < 420) { const q = bemerkt(S, e, p); if (q > r) { r = q; wen = p; } }
    if (e.zustand === 'kampf') { if (r > (frie ? S.D.tarn ? .3 : .45 : .05)) { Object.assign(S.trupps[e.trupp], { x: wen.x, y: wen.y, t: S.t, wen: wen.id }); e.sah = S.t; } }
    else { e.merk = klemm(e.merk + (r > (frie ? .08 : .03) ? r * dt : -dt * .09), 0, 1); e.schaut = r; if (e.merk >= 1) return alarm(S, e, wen.x, wen.y, wen.id); if (e.merk > .42 && r > .03) horch(S, e, wen.x + zuf2(S) * 20, wen.y + zuf2(S) * 20); } }
  const licht = leuchtet(S);
  switch (e.zustand) {
    case 'weg': { if (licht && !e.fix) { e.v *= .8; ho = 6; lage = 'liegt'; break; } const p = e.pfad?.[e.pi || 0]; if (!p && e.geht) { e.fort = 1; break; } if (!p) { e.zustand = 'wacht'; e.a0 = e.a; break; } if (e.rast > 0) { e.rast -= dt; e.v *= .8; ho = HO; lage = LAGE; drehe(e, (e.a0 ?? e.a) + Math.sin(S.t * .9 + e.nr) * .9, dt, 1.6); break; } ho = frie ? 24 : 20; if (lauf(S, e, p[0] + (S.D.tarn || e.fried ? 0 : (e.nr % 3 - 1) * 26), p[1] + (S.D.tarn || e.fried ? 0 : (e.nr * 7 % 3 - 1) * 20), TEMPO.weg * (p[3] || 1), dt)) { e.a0 = e.a; e.rast = p[2] ?? 1.2; e.pi = (e.pi || 0) + 1; if (e.pi >= e.pfad.length) e.pi = e.rund ? 0 : e.pfad.length; } break; }
    case 'wacht': ho = e.tief ? 6 : HO; lage = e.tief ? 'liegt' : LAGE; if (frie && e.fix && Math.hypot(e.posten[0] - e.x, e.posten[1] - e.y) > 9) { lauf(S, e, ...e.posten, TEMPO.weg, dt); break; } e.v *= .8; drehe(e, (e.a0 ??= e.a) + Math.sin(S.t * .55 + e.nr * 2) * (e.schwenk ?? .75), dt, 1.4); if (e.pfad && e.pi < e.pfad.length) e.zustand = 'weg'; break;
    case 'horch': e.v *= .8; ho = HO; lage = LAGE; drehe(e, Math.atan2(e.ziel.y - e.y, e.ziel.x - e.x), dt, 3.4); if (e.seit > 2 + e.nr % 3 * .5) { e.zustand = fix || e.merk < .3 && !e.schau ? e.alt || 'weg' : 'such'; e.schau = 0; e.seit = 0; } break;
    case 'such': if (licht) { ho = 6; lage = 'liegt'; e.v *= .8; break; } ho = 20; if (Math.hypot(e.ziel.x - e.x, e.ziel.y - e.y) < 26) { e.v *= .8; ho = HO; lage = LAGE; drehe(e, e.a + Math.sin(S.t * 2 + e.nr) * 2, dt, 2); e.dort = (e.dort || 0) + dt; if (e.dort > 3.2) { e.dort = 0; e.merk = Math.min(e.merk, .2); e.zustand = e.alt || 'weg'; } } else lauf(S, e, e.ziel.x, e.ziel.y, TEMPO.such, dt); if (e.seit > (S.D.tarn ? 13 : 17)) { e.zustand = e.alt || 'weg'; e.merk = .1; } break;
    case 'kampf': [ho, lage] = S.D.ohne ? jagd(S, e, dt) : kampf(S, e, dt, W); break;
  }
  /* Der Verwundete liegt allein da: Wer ihn findet, nimmt ihn mit */
  if (g.da && !g.fort && !h.zieht && !g.feuert && e.zustand !== 'kampf' && abst(e, g) < 30) { g.fund = (g.fund || 0) + dt; if (g.fund > 1.6) { g.fort = 1; S.rufT = -9; ruf(S, e, RUFE.egon[0]); regie(S, 'egonweg'); } }
  e.lage = lage; e.hoch += (ho - e.hoch) * Math.min(1, dt * 7);
}
/* Ohne Waffen: Er läuft dorthin, wo er dich zuletzt gesehen hat. Wer ihm aus den Augen kommt, ist ihn nach ein paar Sekunden los */
function jagd(S, e, dt) {
  const T = S.trupps[e.trupp], h = S.held, d = abst(e, h), a = Math.atan2(T.y - e.y, T.x - e.x); const [go, gu] = [S.D.grenze || 0].flat().length > 1 ? S.D.grenze : [-1, S.D.grenze || 1e9]; if (h.y > gu && e.y > gu - 40 || h.y < go && e.y < go + 40) { e.zustand = e.alt || 'weg'; e.merk = 0; ruf(S, e, eines(S, 'weg')); return [24, 'steht']; } /* weiter wagt er sich nicht */
  if (d < 21 && S.karte.frei(e.x, e.y, auge(S, e), h.x, h.y, boden(S, h) + h.hoch)) { S.aus = S.D.fang || 'gefasst'; fx(S, 'gefasst', h.x, h.y); return [24, 'steht']; }
  /* Wer aus dem Gefolge erwischt wird, den bringt er zurück */
  if (S.gspur) for (const p of gaeste(S)) if (abst(e, p) < 21) { p.fort = 1; S.verloren++; fx(S, 'gefasst', p.x, p.y); regie(S, 'verloren'); e.zustand = 'weg'; e.merk = 0; e.warte = 5; return [24, 'steht']; }
  if (e.schiesst && d > 70 && d < 420 && S.t - T.t < .4 && e.warte <= 0 && (e.zt = (e.zt || 0) + dt) > .5) { e.v *= .8; drehe(e, a, dt, 6); if (e.zt > 1.5) { e.zt = -1.6; feuer(S, e, 'enfield', e.a + zuf2(S) * .1, T.x, T.y, S.karte.z(T.x, T.y) + 14); } return [24, 'steht']; }
  if (S.t - T.t > 3.4) { e.zustand = 'such'; e.ziel = { x: T.x, y: T.y }; e.seit = 0; e.merk = .5; if (zuf(S) < .6) ruf(S, e, eines(S, 'verloren')); regie(S, 'entkommen'); return [24, 'steht']; }
  if (e.warte > 0) { e.v *= .8; drehe(e, a, dt, 5); return [24, 'steht']; }
  if (e.bleibt) { e.v *= .8; drehe(e, a, dt, 5); S.lt = Math.min(S.lt, .4); return [15, 'kniet']; } // Der Posten verlässt sein Loch nicht, er schießt Licht
  if (lauf(S, e, T.x, T.y, TEMPO.jagd, dt)) drehe(e, e.a + Math.sin(S.t * 3 + e.nr) * 2, dt, 3); return [24, 'steht'];
}
function kampf(S, e, dt, W) {
  const T = S.trupps[e.trupp], z = kamZiel(S, T.wen), d = Math.hypot(T.x - e.x, T.y - e.y), alt = S.t - T.t, a = Math.atan2(T.y - e.y, T.x - e.x); e.dt = (e.dt || 0) + dt;
  if (z.tot || alt > 15 && !e.fix || alt > 8 && e.fix) { e.zustand = e.fix ? 'wacht' : 'such'; e.ziel = { x: T.x, y: T.y }; e.seit = 0; e.merk = .5; e.deckung = null; if (zuf(S) < .5) ruf(S, e, eines(S, 'verloren')); return [15, 'kniet']; }
  if (e.warte > 0) { e.v *= .8; drehe(e, a, dt, 5); return [15, 'kniet']; }
  if (e.druck > .62) { e.v *= .7; e.zt = 0; if (zuf(S) < dt * .25) ruf(S, e, eines(S, 'unten')); if (e.deckung && !e.fix && Math.hypot(e.deckung.x - e.x, e.deckung.y - e.y) > 9) lauf(S, e, e.deckung.x, e.deckung.y, TEMPO.kriech, dt); return [5, 'liegt']; }
  /* Einer geht vor, solange die anderen schießen können */
  const leute = S.leute.filter(g => g.ki && da(g) && g.trupp === e.trupp && g.zustand === 'kampf'); if (!e.fix && (!e.deckung || e.dt > 6 + e.nr % 4 * 1.5)) { const vor = leute.length > 1 && T.vor === e.id || alt > 4; e.deckung = deckungFuer(S, e, T, vor); e.dt = 0; if (leute.length > 1 && !leute.some(g => g.id === T.vor && g !== e)) { T.vor = leute.filter(g => !g.fix)[zuf(S) * leute.filter(g => !g.fix).length | 0]?.id; if (T.vor === e.id) ruf(S, e, eines(S, 'vor')); } if (T.vor === e.id && vor) T.vor = null; }
  if (!e.fix && e.deckung && Math.hypot(e.deckung.x - e.x, e.deckung.y - e.y) > 9) { e.zt = 0; lauf(S, e, e.deckung.x, e.deckung.y, d > 120 ? TEMPO.vor : TEMPO.weg, dt); return [21, 'steht']; }
  e.v *= .7; drehe(e, a, dt, 5);
  /* Handgranate gegen den, der sich eingegraben hat */
  if (e.granaten > 0 && d > 58 && d < 195 && z === S.held && alt < 9 && (z.still || 0) > 2 && S.t > (T.wurf || 0) && zuf(S) < dt * .5) { e.granaten--; T.wurf = S.t + 9; e.wurf = S.t; const q = 14; wirf(S, e, T.x + zuf2(S) * q, T.y + zuf2(S) * q); ruf(S, e, 'Bomb out!'); return [24, 'steht']; }
  if (e.laedt > 0) { e.laedt -= dt; if (e.laedt <= 0) e.mag = W.mag; return [6, 'liegt']; }
  /* Schießen: auf den, den er sieht, oder auf Verdacht dorthin, wo er zuletzt war */
  const zz = S.karte.z(T.x, T.y) + (alt < .6 ? z.hoch * .55 : 12), l = haltungFuer(S, e, T.x, T.y, zz) || (alt > .6 || W.salve ? haltungFuer(S, e, misch(e.x, T.x, .7), misch(e.y, T.y, .7), zz + 10) : null); if (!l || d > W.weite) { e.zt = 0; if (e.fix && !W.salve) return [15, 'kniet']; return [e.dt % 3 < 1.2 ? 15 : 6, e.dt % 3 < 1.2 ? 'kniet' : 'liegt']; }
  if (e.pause > 0) { e.pause -= dt; return [W.salve ? HOCH[l] : 6, W.salve ? l : 'liegt']; }
  if (e.hoch < HOCH[l] - 3) return [HOCH[l], l]; e.zt = (e.zt || 0) + dt;
  if (e.zt > W.ziel * (alt > .6 ? 1.5 : 1) && e.takt <= 0 && Math.abs(winkel(a - e.a)) < .12) {
    const st = (W.fstreu || W.streu) * (1 + e.druck * 1.4) * ((z.licht || 0) < .22 ? 1.5 : 1) * (alt > .6 ? 1.6 : 1) * (z.v > 60 ? 1.25 : 1) * (S.w.hart ?? 1); feuer(S, e, e.waffe, e.a + zuf2(S) * st, T.x, T.y, zz + zuf2(S) * d * .02); e.takt = W.takt;
    if (W.salve) { e.salve = (e.salve ?? (W.salve[0] + zuf(S) * (W.salve[1] - W.salve[0]) | 0)) - 1; e.mag--; if (e.mag <= 0) { e.laedt = W.laden; S.rufT = -9; ruf(S, e, eines(S, 'laden')); regie(S, 'trommel'); } if (e.salve <= 0) { e.salve = undefined; e.pause = W.pause + zuf(S) * .7; } } else { e.zt = 0; e.pause = W.takt * .6 + zuf(S) * 1.1; }
  }
  return [HOCH[l], l];
}
/* ===== ZU FUSS: Drehbuch =====
   Ein Einsatz ist reine Daten:
     { id, name, ort, wann, karte (siehe 00-karte.js), mond [Anfang, Ende, Sekunden], held { x, y }, egon { x, y, blut }, trupps { name: [Mann, …] },
       dinge [{ art, x, y, n, t }], leucht { takt, alarm, b, d }, mg { x, y, z }, stoer { y0, y1, takt }, ablauf [Ereignis, …], rufe { anlass: [Satz, …] },
       szenen { name: Text wie in den Akten }, ausgaenge [Marken in der Szene], tafel { ausgang: [Titel, Satz] } (hält an und bietet einen neuen Versuch an), ende { y, t } (Ziel für die Meterzahl oben), bericht(S, w, aus) }
     Ohne Waffe (ohne: 1): Rechter Daumen wirft Kohle statt zu schießen, Entdeckte werden gejagt und gefasst (Ausgang gefasst). tarn: 1 heißt, dass aufrechtes Gehen kaum auffällt, scharf (sonst 1), wie genau die Leute hinsehen. Dazu:
       arbeit [{ id, x, y, r, dauer, takt, laut, knopf, wenn, licht }] (was Hannes mit den Händen tut, siehe 01-regeln.js), brav: 1 (nur gehen: kein Hinlegen, kein Werfen, das Gefolge bleibt immer dabei), wurf { n Name, nie: 1 } (was er wirft; mit nie wirft er nicht, sondern verbraucht es bei der Arbeit), tag: 1 (heller Tag, man sieht Leute von Weitem), sonne: 1 (warmes Licht statt Mondlicht), fang (Ausgang, wenn ihn jemand greift), Leute mit bleibt: 1 (Posten, der nicht nachläuft, sondern Leuchtkugeln schießt), fried: 1 (sieht und tut nichts), deckt: 1 (zwischen dreien davon fällt man nicht auf) oder geht: 1 (verschwindet am Ende seines Wegs),
       flucht: 1 (die Gegner fliehen nach oben, ein Mann mit bisy verschwindet dort), schwer (Ausgang nach vier Treffern), fuer: L => Merker aus dem Leben (L.hat(fakt), L.wenn(Bedingung)),
       lampen [[x, y, Höhe, Kraft, Reichweite, flackert]], winden [[x, y, Reichweite, Ruhe, Lauf]] (Lärm, der Schritte schluckt), mit { id, x, y } ein Begleiter, der in Hannes' Spur geht, rufen { anlass: [Ruf, …] };
       Leute in trupps mit tracht (siehe TRACHT) und licht: 1 (trägt eine Laterne). leucht, mg, stoer und egon dürfen dann fehlen.
   Ereignis { id, wann, tu, oft (nach so vielen Sekunden wieder möglich) }: wann ist eine Liste von Bedingungen, alle müssen gelten, tu eine Liste von Anweisungen, beides als Wörter.
     wann: zeit 5 · seit id 4 · oben 2000 (Hannes ist nördlich davon) · unten 2000 · nah egon 40 · nah x y r · egonnah x y r · egonoben 200 · merk name · nicht name · ruhig · fertig trupp (tot oder geflohen) · war anlass (einmal gemeldet) · zieht · mitnah x y r · folgt (der Begleiter geht mit) · winde n (läuft gerade) · getan arbeit · tut arbeit, nichttut arbeit (er ist gerade dabei) · fertige n (so viele Arbeiten sind getan) · gesehen (jemand jagt dich) · zahl n · heil n · gefolge n · fort wer (weggebracht) · gefolgenah x y r (siehe 04-lagen.js)
     tu:   sag wer Text · ziel Text · tipp Text · punkt (hier geht es nach einem Scheitern weiter) · blatt name (Szene) · merk name · vergiss name · rein trupp · leucht x0 y0 x y Dauer · granate x y · geh trupp x y · stoer an|aus · mit folgt|wartet|weg · mitgeh x y (danach wartet er) · lampe n an|aus · fort trupp · frieden trupp|alle (niemand sucht mehr, auch wer erst noch kommt) · tracht wer name · winde n aus · lass arbeit (er hört damit auf und fängt später von vorn an) · last trupp (zieht eine Zeltbahn hinter sich her) · ende y Text oder ende x,y Text (neues Ziel für die Meterzahl) · setz x y · zaehl an|aus|+20|halt 15 · kommt gruppe x y · zug folgt|wartet|hin x y · brennt n · hinlegen|auf trupp · flieh trupp (gibt auf und läuft zurück) · egon da · mond n · aus heim|gefangen
   Weitere Wörter stehen oben in 05-spitzel.js (Beschatter), 06-buecher.js (Bücherwand), 07-reihe.js (Kinder) und 08-wagen.js (Wagen). Allgemein seit 1936: wann traegt (er hat etwas im Arm) · gestapelt n · waffe name; tu schlag x (ein naher Einschlag, macht der Reihe Angst) · flieh trupp · kam id x y [gleich] [Blick] oder kam id weg (Kamerad geht an ein anderes Fenster).
   Seit 1943: wann dabei gruppe (jemand aus der Gruppe geht noch mit); tu bring gruppe x y (nur diese Gruppe geht dorthin und ist in Sicherheit) · nochmal arbeit (die Arbeit steht wieder bereit) · mitgefangen gruppe (einer ist gefasst, die anderen bleiben bei ihm). Eine Menge, die stehen bleibt: siehe 09-menge.js. Ein Landefeld bei Nacht, Morsezeichen, eine Leitkuh: siehe 09-landefeld.js. Ein Minenfeld, ein Faden, Leute, die ihm folgen: siehe 09-minen.js.
   Szenen setzen Tatsachen; die gelten als Merker (merk). Ins Logbuch kommen nur die, die einen Satz in fakten haben. Was vorher und nachher geschieht, steht in der Akte (Zeile „! name“, siehe kern/03-text.js). */
function wahrheit(S, c) {
  const [w, ...r] = c.split(' '), h = S.held, e = S.egon, n = r.map(Number);
  switch (w) {
    case 'zeit': return S.t >= n[0]; case 'seit': return S.war[r[0]] !== undefined && S.t - S.war[r[0]] >= n[1]; case 'oben': return h.y < n[0]; case 'unten': return h.y > n[0];
    case 'nah': return r[0] === 'egon' ? e.da && !e.fort && abst(h, e) < n[1] : Math.hypot(h.x - n[0], h.y - n[1]) < n[2]; case 'egonnah': return e.da && !e.fort && Math.hypot(e.x - n[0], e.y - n[1]) < n[2];
    case 'egonoben': return e.da && !e.fort && e.y < n[0]; case 'merk': return !!S.w[r[0]]; case 'nicht': return !S.w[r[0]]; case 'ruhig': return !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'); case 'fertig': return !!S.drin[r[0]] && !S.leute.some(m => m.trupp === r[0] && da(m)); case 'war': return S.er[r[0]] !== undefined; case 'zieht': return !!h.zieht;
    case 'getan': return S.getan[r[0]] !== undefined; case 'tut': return S.tut === r[0]; case 'nichttut': return S.tut !== r[0]; case 'fertige': return Object.keys(S.getan).length >= n[0]; case 'mitnah': return !!S.mit && !S.mit.fort && Math.hypot(S.mit.x - n[0], S.mit.y - n[1]) < n[2]; case 'folgt': return !!S.mit?.folgt; case 'winde': return !!S.wi?.[n[0]].an; case 'gesehen': return S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf');
    case 'zahl': return !!S.z && S.z.n >= n[0]; case 'heil': return (S.heil || 0) >= n[0]; case 'fort': return S.leute.some(m => m.id === r[0] && m.fort && !m.heil); case 'gefolge': return gaeste(S).length >= n[0]; case 'gefolgenah': return gaeste(S).some(m => Math.hypot(m.x - n[0], m.y - n[1]) < n[2]);
    case 'beschattet': return schatten_(S).length > 0; case 'allein': return !schatten_(S).length; case 'schattennah': return schatten_(S).some(e => e.was === 'folgt' && abst(e, h) < n[0]);
    case 'seiten': return S.bw.reduce((s, w) => s + seitenVon(w), 0) >= n[0]; case 'wand': return S.bw[n[0]].b.length >= n[1]; case 'steckt': return S.steckt >= n[0]; case 'traegt': return !!h.traegt; case 'gestapelt': return (S.gestapelt || 0) >= n[0]; case 'waffe': return h.waffe === r[0];
    case 'aufsehen': return S.wa.auf >= n[0]; case 'platt': return !!S.wa.platt; case 'liegtfest': return !!S.wa.platt && !S.wa.ersatz; case 'steht': return (S.wa.steht || 0) > (n[0] || .5); case 'dunkel': return !S.wa.licht; case 'abseits': return abseits_(S, n[0]);
    case 'los': return losKinder(S).length >= n[0]; case 'reihe': return !losKinder(S).length; case 'gesungen': return !!S.w.gesungen_; case 'unterlaub': return unterLaub(S);
    case 'dabei': return gaeste(S).some(m => m.gruppe === r[0] && !m.hin);
    default: if (GERAETWENN[w]) return !!GERAETWENN[w](S, r); throw new Error('Bedingung unbekannt: ' + c);
  }
}
function tu(S, a) {
  const i = a.indexOf(' '), w = i < 0 ? a : a.slice(0, i), rest = i < 0 ? '' : a.slice(i + 1), r = rest.split(' '), n = r.map(Number);
  switch (w) {
    case 'sag': if (S.leute.find(m => m.id === r[0])?.fort) break; S.rufe.push({ wer: r[0], t: rest.slice(r[0].length + 1), zeit: S.t, d: 1.9 + rest.length * .062, wichtig: 1 }); S.rufT = S.t + 1; break;
    case 'ziel': S.ziel = rest; S.zielT = S.t; break; case 'tipp': S.tipps.push(rest); break; case 'merk': S.w[rest] = 1; break; case 'vergiss': delete S.w[rest]; break; case 'punkt': S.punkt = 1; break; case 'blatt': S.szene = rest; S.held.zieht = S.held.zieht || 0; break;
    case 'rein': S.drin[rest] = 1; for (const m of S.D.trupps[rest]) mannRein(S, m, rest); break;
    case 'leucht': leucht(S, n[0], n[1], n[2], n[3], n[4] || 7.5, n[1] < S.karte.h / 2 ? 'd' : 'b'); break; case 'granate': S.bomben.push({ art: 'granate', x: n[0], y: n[1], z: 0, t: 0, lunte: 1.9 }); fx(S, 'heult', n[0], n[1]); break;
    case 'geh': for (const m of S.leute) if (m.trupp === r[0] && da(m)) { m.pfad = [[n[1], n[2], 2]]; m.pi = 0; m.rast = 0; m.rund = 0; m.posten = [n[1], n[2]]; if (m.zustand === 'wacht') m.zustand = 'weg'; } break;
    case 'stoer': S.stoer = r[0] === 'an' ? 1.5 : 0; break; case 'aus': S.aus = rest; break;
    case 'lass': S.tut = ''; if (S.werk) delete S.werk[rest]; break; case 'mit': { const m = S.mit; m.folgt = rest === 'folgt' ? 1 : 0; m.ziel = null; if (m.folgt) S.spur = []; if (rest === 'weg') m.fort = 1; break; } case 'mitgeh': S.mit.folgt = 0; S.mit.ziel = [n[0], n[1]]; break;
    case 'lampe': S.lichter.filter(q => q.art === 'lampe')[n[0]].aus = r[1] === 'aus' ? 1 : 0; break; case 'winde': Object.assign(S.wi[n[0]], { an: 0, zu: 1 }); fx(S, 'lageaus', 0, 0); break; case 'last': for (const m of S.leute) if (m.trupp === r[0]) m.last = 1; break; case 'ende': S.ende = { x: r[0].includes(',') ? +r[0].split(',')[0] : undefined, y: +r[0].split(',').at(-1), t: rest.slice(r[0].length + 1) }; break; case 'fort': for (const m of S.leute) if (m.trupp === r[0]) m.fort = 1; break;
    case 'frieden': if (rest === 'alle') S.frieden = 1; for (const m of S.leute) if (m.ki && (rest === 'alle' || m.trupp === rest)) { m.fried = 1; m.merk = 0; if (['kampf', 'horch', 'such'].includes(m.zustand)) m.zustand = m.pfad ? 'weg' : 'wacht'; } break; case 'tracht': S.leute.find(m => m.id === r[0]).tracht = r[1]; break;
    case 'zeig': for (const m of S.leute) if (m.id === rest) m.offen = 1; break; case 'verdacht': for (const m of schatten_(S)) m.arg = klemm((m.arg || 0) + n[0], 0, .95); break; case 'abhaengen': for (const m of schatten_(S)) verliert_(S, m); break; case 'streif': { const m = S.leute.find(q => q.id === r[0]); if (m?.was === 'weg') Object.assign(m, { x: n[1], y: n[2], zl: [n[3], n[4]], wd: 0 }); break; } case 'donner': S.donner = S.t; blitz(S, S.held.x + zuf2(S) * 200, S.held.y - 160, 60, 1.1, 700, .22); fx(S, 'donner', S.held.x, S.held.y); break;
    case 'setz': { spitzelTuer(S, n[0], n[1]); const h = S.held; h.x = n[0]; h.y = n[1]; h.liegt = 0; for (const m of gaeste(S)) if (S.gfolgt && !m.hin) { m.x = n[0] + (m.nr % 2 ? 9 : -9); m.y = n[1] + 5; } if (S.gspur) { S.gab = (S.gab || 0) + S.gspur.length; S.gspur = [[n[0], n[1], 0]]; for (const m of gaeste(S)) delete m.sp; } S.kugeln = []; fx(S, 'setz', n[0], n[1]); break; }
    case 'zaehl': if (r[0] === 'halt') S.z.halt = n[1]; else if (r[0] === 'an') S.z.an = 1; else if (r[0] === 'aus') S.z.an = 0; else S.z.n = Math.min(S.D.zaehl.bis - 1, S.z.n + n[0]); break; case 'kommt': kommt(S, r[0], n[1], n[2]); break; case 'brennt': brennt(S, n[0]); break; case 'mond': S.mond_ = n[0]; break;
    case 'zug': if (r[0] === 'hin') { for (const m of gaeste(S)) if (abst(m, S.held) < 330) m.hin = [n[1] + (m.nr % 5 - 2) * 13, n[2] + (m.nr % 3 - 1) * 13]; } else S.gfolgt = r[0] === 'folgt' ? 1 : 0; break; case 'egon': if (r[0] === 'da') S.egon.da = 1; else { S.egon.fort = 1; S.held.zieht = 0; } break;
    case 'hinlegen': case 'auf': for (const m of S.leute) if (m.trupp === rest) { m.liegt = w === 'hinlegen' ? 1 : 0; if (m.liegt) { m.a += zuf2(S) * .9; m.pfad = null; m.zustand = 'wacht'; } } break;
    case 'losreissen': reisstLos(S, kindVon(S, n[0]), n[1], n[2]); break; case 'ohnesie': for (const m of losKinder(S)) m.fort = 1; break; case 'bombe': S.bomben.push({ art: 'granate', x: n[0], y: n[1], z: 0, t: 0, lunte: n[2] || 2.6 }); fx(S, 'heult', n[0], n[1]); break; case 'aufsehen': S.wa.auf = klemm(/^[+-]/.test(r[0]) ? S.wa.auf + n[0] : n[0], 0, 1); delete S.w.halt_; break; case 'folger': folgerLos(S); break; case 'gast': S.wa.gast = r[0] === 'an' ? 1 : 0; S.wa.duck = S.wa.gast; S.wa.luft = 1; break; case 'vornsitz': S.wa.vorn = 1; break; case 'wagen': S.held.a = n[0] * Math.PI / 180; S.wa.v = 0; break; case 'licht': S.wa.licht = r[0] === 'an' ? 1 : 0; break; case 'schlag': for (const m of kinder_(S)) m.mut = Math.max(0, (m.mut ?? .85) - n[0] * (S.lied?.an ? .5 : 1) * (.7 + zuf(S) * .6)); fx(S, 'schlag', S.held.x, S.held.y, { k: n[0] }); break; case 'faellt': (S.neigt ??= []).push({ r: n.slice(0, 4), h: n[4], t: n[5], T: n[5] }); fx(S, 'knackt', (n[0] + n[2]) / 2, (n[1] + n[3]) / 2); break;
    case 'flieh': for (const m of S.leute) if (m.trupp === rest && da(m)) m.zustand = 'flieht'; break;
    case 'stuerz': hebe(S, [n[0], n[1], n[2], n[3], n[4] || 20, 1, STOFF.schutt], 1); fx(S, 'stuerz', (n[0] + n[2]) / 2, (n[1] + n[3]) / 2, { b: n[2] - n[0], h: n[3] - n[1] }); break;
    case 'kam': { const m = S.kam.find(q => q.id === r[0]); if (r[1] === 'weg') m.fort = 1; else { m.fort = 0; m.px = n[1]; m.py = n[2]; if (r[3] === 'gleich') { m.x = n[1]; m.y = n[2]; } if (r[4]) m.a0 = n[4]; } break; }
    case 'bring': gaeste(S).filter(m => m.gruppe === r[0]).forEach((m, i) => m.hin = [n[1] + (i - 1) * 9, n[2]]); break; case 'mitgefangen': for (const m of gaeste(S)) if (m.gruppe === r[0]) m.fort = 1; break; case 'nochmal': delete S.getan[rest]; if (S.werk) delete S.werk[rest]; break;
    default: if (GERAETTU[w]) GERAETTU[w](S, r); else throw new Error('Anweisung unbekannt: ' + a);
  }
}
const mannRein = (S, m, trupp) => { const e = neuerMensch(S, { ki: 1, seite: 'b', id: trupp + S.leute.length, nr: S.leute.length, trupp, merk: 0, mut: 1, sicht: 0, zustand: m.pfad ? 'weg' : 'wacht', mag: WAFFE[m.waffe].mag, granaten: 0, lage: m.pfad || S.D.ohne ? 'steht' : 'kniet', posten: [m.x, m.y], ...m, a: m.a ?? -1.57, a0: m.a ?? -1.57, pi: 0 }); if (S.frieden) e.fried = 1; if (m.licht) { delete e.licht; S.lichter.push({ art: 'laterne', wer: e.id, x: e.x, y: e.y, z: 15, k: .6, k0: .6, r: 175, t: 0 }); } };
/* Etwas ist passiert (alarm, wund, gefallen, zieht …): merken, und wer dabei ist, sagt vielleicht etwas dazu */
function regie(S, was) {
  S.er[was] = S.t; const l = S.D.rufe?.[was]; if (!l) return; const n = S.gesagt[was] || 0; if (n >= l.length || S.t - (S.rufE || -9) < 5) return; const m = l[n].match(/^(\w+): (.*)$/); if (m[1] === 'egon' && (S.egon.fort || !S.egon.da)) return;
  S.gesagt[was] = n + 1; S.rufE = S.t; S.rufe.push({ wer: m[1], t: m[2], zeit: S.t + .35, d: 1.9 + m[2].length * .06, wichtig: 1 });
}

function neuerEinsatz(D, saat = 1) {
  const S = { D, karte: new Karte(D.karte), t: 0, r: saat | 0, mond: D.mond[0], leute: [], kugeln: [], bomben: [], lichter: [], laut: [], fx: [], rufe: [], tipps: [], w: {}, er: {}, war: {}, drin: {}, trupps: {}, gesagt: {}, neu: [], schnitte: [], weg: {}, taub: 0, alarme: 0, schuesse: 0, gefallen: 0, geflohen: 0, verschont: 0, lt: D.leucht ? D.leucht.takt[0] : 0, mgT: 0, stoer: 0, getan: {}, werk: {}, tut: '', ziel: '', zielT: 0, aus: '', szene: '' };
  S.held = neuerMensch(S, { id: 'held', seite: 'd', druck: .4, mag: 8, vorrat: 8, granaten: 0, verband: 0, takt: 0, ...D.held }); if (!D.tarn) { S.held.liegt = 1; S.held.lage = 'liegt'; S.held.hoch = 6; }
  S.egon = neuerMensch(S, { id: 'egon', seite: 'd', lage: 'liegt', da: D.egon ? 1 : 0, fort: D.egon ? 0 : 1, blut: 100, mg: 0, takt: 0, a: 2.2, ...D.egon });
  for (const [x, y, z, k, r, fl] of D.lampen || []) S.lichter.push({ art: 'lampe', x, y, z, k, k0: k, r, fl, t: 0 }); if (D.ohne) { Object.assign(S.held, { mag: 0, vorrat: 0, kohle: D.ohne > 1 ? D.ohne : 3 }); if (D.winden) S.wi = D.winden.map(w => ({ an: 0, t: w[3] * .6 })); if (D.mit) { S.mit = neuerMensch(S, { seite: 'd', leise: 1, folgt: 1, ...D.mit }); S.spur = []; } }
  buchNeu(S); lagenNeu(S); reiheNeu(S); wagenNeu(S); geraetNeu(S); kaltNeu(S); mengeNeu(S); feldNeu(S); minenNeu(S); return S;
}
/* Der Begleiter geht in der Spur, die Hannes gelegt hat, und legt sich hin, wenn der sich hinlegt */
function mitTick(S, dt) {
  const m = S.mit, h = S.held; if (!m || m.fort) return; const p = S.spur, l = p.at(-1); if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 11) p.push([h.x, h.y]); if (p.length > 90) p.shift(); let z = null, v = 0, d = abst(m, h);
  if (m.ziel) { z = m.ziel; v = 34; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 9) { m.ziel = null; z = null; } } else if (m.folgt && d > 40) { while (p.length > 1 && Math.hypot(p[0][0] - m.x, p[0][1] - m.y) < 12) p.shift(); z = p[0]; v = Math.min(100, 26 + (d - 40) * 1.6); if (h.liegt) v = Math.min(v, 32); if (d > 420) { m.x = p[Math.max(0, p.length - 5)][0]; m.y = p[Math.max(0, p.length - 5)][1]; } }
  m.lage = h.liegt && m.folgt ? 'liegt' : v || !m.folgt ? 'steht' : 'kniet'; m.hoch += ((m.lage === 'liegt' ? 6 : m.lage === 'kniet' ? 15 : 20) - m.hoch) * Math.min(1, dt * 8);
  if (z) { const a = Math.atan2(z[1] - m.y, z[0] - m.x); drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); } else { m.v *= Math.max(0, 1 - dt * 10); drehe(m, Math.atan2(h.y - m.y, h.x - m.x), dt, 2); } m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch);
}
/* Zwischenstand: alles außer Karte und Daten; die Karte entsteht neu und bekommt ihre Einschläge und Schnitte zurück */
const sichere = S => { const { D, karte, held, egon, mit, kam, fx: f, ...o } = S; return JSON.stringify({ ...o, punkt: 0 }); };
function lade(D, txt) {
  const S = { D, karte: new Karte(D.karte), fx: [], ...JSON.parse(txt) }; S.held = S.leute.find(m => m.id === 'held'); S.egon = S.leute.find(m => m.id === 'egon'); if (D.mit) S.mit = S.leute.find(m => m.id === D.mit.id);
  for (const [x, y, r, t, z] of S.neu) S.karte.senke(x, y, r, t, 0, wuerfler(z)); for (const q of S.schnitte) S.karte.schneide(...q); if (D.buecher) for (const q of D.buecher.waende) S.karte.heben([...q, D.buecher.hoch[0], 1]); for (const q of S.heb || []) S.karte.heben(q.slice(0, -1), q.at(-1)); if (D.kameraden) S.kam = D.kameraden.map(k => S.leute.find(m => m.id === k.id)); return S;
}

function tick(S, E, dt) {
  if (S.aus || S.szene) return; if (S.D.brav) E.runter = E.zug = E.zielt = E.schuss = 0; if (S.lied) E.zielt = E.schuss = 0; S.t += dt; const D = S.D, h = S.held; S.taub = Math.max(0, S.taub - dt); S.mond = S.mond_ ?? misch(D.mond[0], D.mond[1], klemm(S.t / D.mond[2], 0, 1));
  lichtTick(S, dt); if (S.wi) windeTick(S, dt); (S.wa ? wagenTick : heldTick)(S, E, dt); egonTick(S, dt); mitTick(S, dt); lagenTick(S, dt); if (S.kam) kamTick(S, dt); if (S.lied) reiheTick(S, E, dt); geraetTick(S, E, dt); if (S.ka || S.sl) kaltTick(S, dt); if (S.me) mengeTick(S, dt); if (S.lf) feldTick(S, E, dt); if (S.mi) minenTick(S, E, dt);
  for (const m of S.leute) if (m.ki && da(m)) gegnerTick(S, m, dt); else if (m.tot) m.hoch += (4 - m.hoch) * Math.min(1, dt * 6);
  for (const a of S.leute) if (a.ki && da(a) && !a.fix) for (const b of S.leute) if (b !== a && b.ki && da(b)) { const d = abst(a, b); if (d < 24 && d > .1) { const s = (24 - d) * dt * 1.6; if (!S.karte.fest(a.x + (a.x - b.x) / d * s, a.y + (a.y - b.y) / d * s)) { a.x += (a.x - b.x) / d * s; a.y += (a.y - b.y) / d * s; } } }
  kugelTick(S, dt); bombeTick(S, dt); for (const q of S.laut) q.t += dt; S.laut = S.laut.filter(q => q.t < 1);
  /* Fundstücke */
  D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; if (Math.hypot(q.x - h.x, q.y - h.y) < 24) { S.weg[i] = 1; if (q.art === 'mg') S.egon.mg = q.n; else if (q.art === 'magazin') h.vorrat += q.n; else if (q.art === 'gewehr') { h.waffe = q.w; h.mag = WAFFE[q.w].mag; h.vorrat = q.n; h.laedt = 0; } else h[q.art] = (h[q.art] || 0) + (q.n || 1); S.tipps.push(q.t); fx(S, 'fund', q.x, q.y); regie(S, 'fund_' + q.art); } });
  /* Leuchtkugeln: von beiden Seiten, bei Alarm öfter. Nie zwei auf einmal */
  if (D.leucht && !S.lichter.some(q => q.art === 'leucht')) S.lt -= dt; if (D.leucht && S.lt <= 0) { const L = D.leucht, kampf = S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'), [a, b] = kampf ? L.alarm : L.takt; S.lt = a + zuf(S) * (b - a); const d = zuf(S) < h.y / S.karte.h ? 'b' : 'd', y0 = L[d]; leucht(S, klemm(h.x + zuf2(S) * 260, 40, S.karte.w - 40), y0, klemm(h.x + zuf2(S) * 190, 30, S.karte.w - 30), h.y + (d === 'b' ? 1 : -1) * (30 + zuf(S) * 150), 6.5 + zuf(S) * 2.5, d); }
  /* Das schwere MG im englischen Graben: Wer im Licht der Leuchtkugel steht, ist sein Ziel */
  if (D.mg) { const M = D.mg, z = S.karte.z(h.x, h.y), an = leuchtet(S) && !h.tot && h.hoch > 12 && (h.licht || 0) > .3 && S.karte.frei(M.x, M.oben ? 2 : S.karte.h - 2, z + M.z, h.x, h.y, z + h.hoch * .85); S.mgT = klemm(S.mgT + (an ? dt : -dt * .7), 0, 1.4); if (S.mgT > 1.1 && !S.mgS) { S.mgS = 16; S.mgN = 0; S.mgW = S.mgL > S.t - 14 ? 0 : (zuf(S) < .5 ? -1 : 1) * .085; S.mgL = S.t; regie(S, 'mg'); } // die erste Garbe geht vorbei
    if (S.mgS) { S.mgN -= dt; if (S.mgN <= 0) { S.mgN = .1; S.mgS--; const x = M.x, y = M.oben ? -120 : S.karte.h + 120, a = Math.atan2(h.y - y, h.x - x) + (S.mgW || 0) + zuf2(S) * .05, d = Math.hypot(h.x - x, h.y - y), r = Math.max(0, d - 330), X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; S.kugeln.push({ x: X, y: Y, z: z + 22 + zuf2(S) * 5, a, vz: -V0 * .012, rest: 900, von: 'mg', seite: 'b', w: 2, nah: [] }); fx(S, 'mgfern', x, y); } } }
  /* Störfeuer */
  if (S.stoer) { S.stoer -= dt; if (S.stoer <= 0) { const [a, b] = D.stoer.takt; S.stoer = a + zuf(S) * (b - a); const w = zuf(S) * 6.28, r = 95 + zuf(S) * 150; tu(S, `granate ${Math.round(klemm(h.x + Math.cos(w) * r, 40, S.karte.w - 40))} ${Math.round(klemm(h.y - 60 + Math.sin(w) * r, D.stoer.y0, D.stoer.y1))}`); } }
  for (const q of D.ablauf) if ((S.war[q.id] === undefined || q.oft && S.t - S.war[q.id] > q.oft) && q.wann.every(c => wahrheit(S, c))) { S.war[q.id] = S.t; for (const a of q.tu) tu(S, a); if (S.aus || S.szene) return; }
}
/* ===== ZU FUSS: Lagen von 1919 und 1923 =====
   Was ein Einsatz außer Wächtern noch haben kann, alles als Daten:
     zonen [[x0, y0, x1, y1], …]: Teile der Karte, die nichts voneinander sehen (Hof, dritter Stock, Dächer). Das Bild bleibt in der Zone, in der Hannes ist; die Anweisung „setz x y“ bringt ihn samt Gefolge hinüber.
     zaehl { wer, bis, takt, ab }: Jemand zählt laut. Bedingung „zahl 60“, Anweisungen „zaehl an|aus|+20“. Wirft man etwas in seine Nähe (ab), hält er kurz inne, aber nur zweimal. Mit worte [[Anzeige, wer, Satz], …] zählt niemand, sondern es kommt etwas näher (Männer im Treppenhaus): Oben steht das Wort zur Zahl, und wer spricht den Satz dazu. „zaehl halt 15“ hält sie so viele Sekunden auf.
     schuss [{ x0, y0, x1, y1, von [x, y], z, vor, n, ruhe, wenn }]: Wer in diesem Rechteck den Kopf hebt, auf den schießt jemand von dort (durch ein Fenster). Mit immer: 1 fliegt es ohne Ansehen der Person, von irgendwo auf der Strecke von … bis bis … Wer liegt, liegt darunter.
     flieger { takt [von, bis], wenn, schiesst (0 oder eine Bedingung), typ ('i15', 'he51'), zahl }: Eine Maschine kommt immer wieder und schießt einen Streifen. Schornsteine halten ab, was sie abhalten.
     gruppen { name: [Mensch, …] }: Leute, die Hannes in seiner Spur nachgehen. Anweisung „kommt name x y“; „zug wartet|folgt“, „zug hin x y“ (sie gehen dorthin und sind in Sicherheit, S.heil). Bedingung „heil 5“, „gefolge 1“, „gefolgenah x y r“. laut n: macht alle n Sekunden ein Geräusch (ton, sonst Husten), das ruft t; ist der Merker stumm gesetzt, nicht mehr.
     Anweisung „brennt n“: Haus n (Nummer in kasten) brennt von jetzt an. „hinlegen trupp“, „auf trupp“, „egon da|fort“.
     Leute in trupps mit liegt: 1 liegen und bleiben liegen, mit blut: n verlieren sie Blut, bis die Arbeit mit derselben id getan ist, schiesst: 1 heißt, dass einer auf Flüchtende feuert. */
const ZAHLWORT = n => { const e = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], z = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], w = n > 99 ? 'hundert' : n < 20 ? n === 1 ? 'eins' : e[n] : (n % 10 ? e[n % 10] + 'und' : '') + z[n / 10 | 0]; return w[0].toUpperCase() + w.slice(1); };
const gaeste = S => S.leute.filter(m => m.gast && !m.fort && !m.heil);
function lagenNeu(S) { const D = S.D; spitzelNeu(S); if (D.zaehl) S.z = { n: 0, t: 0, an: 0, halt: 0, still: 0 }; if (D.schuss) S.sz = D.schuss.map(() => ({ m: 0, r: 0, n: 0, t: 0, e: 0 })); if (D.flieger) S.fl = { t: D.flieger.takt[0] * .6, an: 0 }; if (D.gruppen) { S.gspur = []; S.gfolgt = 1; S.heil = 0; S.verloren = 0; } }
function lagenTick(S, dt) {
  const D = S.D; if (S.tram) tramTick(S, dt); if (S.hspur) { const p = S.hspur, l = p.at(-1), h = S.held; if (Math.hypot(l[0] - h.x, l[1] - h.y) > 10) p.push([Math.round(h.x), Math.round(h.y)]); if (p.length > 420) { p.shift(); S.hab++; } }
  if (S.z) zaehlTick(S, dt); if (S.sz) schussTick(S, dt); if (S.fl) fliegerTick(S, dt); if (D.gruppen) gefolgeTick(S, dt);
  if (S.brand) for (const b of S.brand) { b.t += dt; const l = S.lichter.find(q => q.brand === b.k); if (l) l.k0 = Math.min(b.max, b.t * .16); }
  for (const m of S.leute) if (m.blut !== undefined && m.ki && !m.fort) { if (S.getan[m.kennt] !== undefined) m.ruhig = 1; else m.blut = Math.max(4, m.blut - dt * (m.rinnt || .5)); }
}
/* Er zählt. Ein Stein in seiner Nähe, und er hört auf den Stein */
function zaehlTick(S, dt) {
  const Z = S.z, D = S.D.zaehl; if (!Z.an || Z.n >= D.bis) return; if (Z.halt > 0) { Z.halt -= dt; if (Z.halt <= 0 && !D.worte) S.rufe.push({ wer: D.wer, t: `… ${ZAHLWORT(Z.n + 1)}.`, zeit: S.t, d: 2, wichtig: 1 }); return; }
  Z.t += dt; if (Z.t < D.takt) return; Z.t = 0; Z.n++; if (D.worte) { const w = D.worte[Z.n]; if (w?.[2]) S.rufe.push({ wer: w[1], t: w[2], zeit: S.t, d: 2 + w[2].length * .05, wichtig: 1 }); fx(S, 'zahl', S.held.x, S.held.y); return; } if (Z.n % 10 === 0 || Z.n > D.bis - 6) { S.rufe.push({ wer: D.wer, t: ZAHLWORT(Z.n) + '!', zeit: S.t, d: 2.2, wichtig: 1 }); fx(S, 'zahl', S.held.x, S.held.y); }
}
function zaehlHoert(S, x, y) { const Z = S.z, m = Z && S.leute.find(q => q.id === S.D.zaehl.wer); if (!Z?.an || S.D.zaehl.worte || Z.still >= 2 || !m || Math.hypot(m.x - x, m.y - y) > S.D.zaehl.ab) return; Z.still++; Z.halt = 9; S.rufe.push({ wer: m.id, t: Z.still > 1 ? 'Wer wirft hier? Ruhe, zum Donnerwetter!' : 'Was war das? Nachsehen!', zeit: S.t, d: 2.6, wichtig: 1 }); }
/* Feuer auf eine Stelle: erst wenn sich dort jemand zeigt, die erste Garbe liegt daneben */
function schussTick(S, dt) {
  S.D.schuss.forEach((q, i) => {
    const s = S.sz[i], h = S.held; if (!offen_(S, q)) { s.m = s.n = 0; return; }
    const drin = m => m.x > q.x0 && m.x < q.x1 && m.y > q.y0 && m.y < q.y1 && m.hoch > 12, wen = !q.immer && !h.tot && (drin(h) ? h : gaeste(S).find(drin)); s.r = Math.max(0, s.r - dt); s.m = wen ? s.m + dt : Math.max(0, s.m - dt * 1.6);
    if ((q.immer || s.m > (q.vor ?? .55)) && !s.n && !s.r) { s.n = q.n || 7; s.e++; s.t = 0; }
    if (!s.n || (s.t -= dt) > 0) return; s.t = q.takt || .1; if (!--s.n) s.r = (q.ruhe || 2.4) * (.8 + zuf(S) * .4);
    const v = q.bis ? [misch(q.von[0], q.bis[0], zuf(S)), misch(q.von[1], q.bis[1], zuf(S))] : q.von, z = wen || { x: misch(q.x0, q.x1, zuf(S)), y: misch(q.y0, q.y1, zuf(S)) }, a = Math.atan2(z.y - v[1], z.x - v[0]) + (s.e < 2 && !q.immer ? (s.n % 2 ? .22 : -.2) : 0) + zuf2(S) * (q.streu ?? .06), d = Math.hypot(z.x - v[0], z.y - v[1]), z0 = q.z ?? 22;
    S.kugeln.push({ x: v[0], y: v[1], z: z0, a, vz: ((q.zz ?? 17) + zuf2(S) * 3 - z0) / Math.max(60, d) * V0, rest: q.weit || d + 260, von: 'schuss' + i, seite: q.seite || 'b', w: 2, nah: [] }); fx(S, q.art === 'gewehr' ? 'gewehrfern' : 'mgfern', v[0], v[1]); if (q.immer && zuf(S) < .4) blitz(S, v[0], v[1], z0 + 3, .5, 120, .06);
  });
}
/* Die Maschine: Anflug mit Ton und Schatten, dann der Streifen, dann eine Kurve außer Sicht */
function fliegerTick(S, dt) {
  const D = S.D.flieger, F = S.fl, h = S.held; if (D.wenn && !wahrheit(S, D.wenn) && !F.an) return;
  if (!F.an) { F.t -= dt; if (F.t > 0) return; const quer = !D.laengs && zuf(S) < .5, v = zuf(S) < .5 ? 1 : -1; F.a = quer ? (v > 0 ? 0 : Math.PI) : v * 1.571; F.a += zuf2(S) * (D.laengs ? .05 : .3); F.an = 1; F.v = 330; F.l = -1050; F.zx = h.x; F.zy = h.y; F.n = (F.n || 0) + 1; F.s = 0; fx(S, 'flieger', h.x, h.y, { a: F.a }); S.fw = F.a; if (F.n < 3) S.tipps.push('flieger'); }
  if (F.l < -260) { F.zx += klemm(h.x - F.zx, -70 * dt, 70 * dt); F.zy += klemm(h.y - F.zy, -70 * dt, 70 * dt); } // bis kurz vorher zielt er nach
  F.l += F.v * dt; const c = Math.cos(F.a), s = Math.sin(F.a); F.x = F.zx + c * F.l; F.y = F.zy + s * F.l;
  if (F.l > -240 && F.l < 170 && !(D.laub && unterLaub(S)) && (typeof D.schiesst === 'string' ? wahrheit(S, D.schiesst) : D.schiesst !== 0)) { F.s -= dt; while (F.s <= 0) { F.s += .042; const q = (F.w = -(F.w || 1)) * (6 + zuf(S) * 5) + zuf2(S) * 5, l = F.l + 60, X = F.zx + c * l - s * q, Y = F.zy + s * l + c * q, d = 210, z = S.karte.z(X, Y); S.kugeln.push({ x: X - c * d, y: Y - s * d, z: 118, a: F.a, vz: (2 - 118) / d * V0, rest: 460, von: 'flieger', seite: 'b', w: 2, nah: [] }); if (S.t - (F.k || 0) > .09) { F.k = S.t; fx(S, 'mgfern', X, Y); } if (z < 0) continue; } }
  if (F.l > 1050) { F.an = 0; F.t = D.takt[0] + zuf(S) * (D.takt[1] - D.takt[0]); }
}
/* Leute, die ihm nachgehen: einer hinter dem anderen in seiner Spur */
function kommt(S, name, x, y) { S.D.gruppen[name].forEach((o, i) => neuerMensch(S, { seite: 'd', gast: 1, leise: 1, gruppe: name, id: o.id || name + i, nr: S.leute.length, a: 1.57, t0: 4 + i * 5, ...o, x: x + (i % 3 - 1) * 15, y: y + (i / 3 | 0) * 15 })); S.gfolgt = 1; }
function gefolgeTick(S, dt) { // jeder geht Punkt für Punkt durch dieselbe Spur, und wo Hannes gekrochen ist, kriecht er auch
  const h = S.held, p = S.gspur, l = p.at(-1); S.gab ??= 0; if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 9) p.push([Math.round(h.x), Math.round(h.y), h.liegt ? 1 : 0]); if (p.length > 420) { p.shift(); S.gab++; } let n = 0;
  for (const m of S.leute) { if (!m.gast || m.fort) continue; let z = null, v = 0, kriecht = 0; const kuh = m.tracht === 'kuh';
    if (m.hin) { z = m.hin; v = kuh ? 52 : 64; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 12) { m.hin = null; m.heil = 1; m.fort = 1; S.heil += m.zaehlt ?? 1; } }
    else if (S.gfolgt) { const ende = p.length - 1 - Math.round((26 + n++ * 21) / 9); if (m.sp === undefined || m.sp < S.gab || m.sp >= S.gab + p.length) { let b = 0, bw = 1e9; for (let j = p.length - 1; j >= 0 && bw > 45; j--) { const d = Math.hypot(p[j][0] - m.x, p[j][1] - m.y); if (d < bw) { bw = d; b = j; } } m.sp = S.gab + b; }
      let j = m.sp - S.gab; while (j < ende && Math.hypot(p[j][0] - m.x, p[j][1] - m.y) < 13) j++; m.sp = S.gab + j; kriecht = p[j][2]; if (j <= ende && Math.hypot(p[j][0] - m.x, p[j][1] - m.y) > 9) { z = p[j]; v = kriecht ? kuh ? 40 : 34 : Math.min(kuh ? 74 : m.v0 || 104, 34 + (ende - j) * 9); } if (h.liegt && !kuh) v = Math.min(v, 34); }
    if (z) { const a = Math.atan2(z[1] - m.y, z[0] - m.x), x = m.x, y = m.y; drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - x, m.y - y) < v * dt * .25) { m.fest = (m.fest || 0) + dt; if (m.fest > .5) { const w = a + (m.nr % 2 ? 1.4 : -1.4); bewege(S, m, Math.cos(w) * 60, Math.sin(w) * 60, dt); } if (m.fest > 2) { m.x = z[0]; m.y = z[1]; m.fest = 0; } } else m.fest = 0; } else m.v *= Math.max(0, 1 - dt * 10);
    const liegt = (h.liegt && S.gfolgt || kriecht) && !kuh && !m.hin; m.lage = liegt ? 'liegt' : 'steht'; m.hoch += ((liegt ? 6 : m.klein ? 14 : 20) - m.hoch) * Math.min(1, dt * 8);
    if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .15; m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch * .8); m.auffaellig = auffaellig(S, m) * .8; }
    if (m.laut && !m.kind && !m.hin && S.w[m.stumm] === undefined && (m.t0 -= dt) <= 0) { m.t0 = m.laut * (.8 + zuf(S) * .4); if (m.ruft) S.rufe.push({ wer: m.id, t: m.ruft[zuf(S) * m.ruft.length | 0], zeit: S.t, d: 1.7 }); laerm(S, m.x, m.y, m.weit || 170, { seite: 'd', id: m.id }, 'schritt'); fx(S, kuh ? 'glocke' : m.ton || 'husten', m.x, m.y); } }
}
/* Haus n brennt: Licht, das flackert und immer heller wird; die Flammen malt 14-lagenbild.js */
function brennt(S, n) { if ((S.brand ??= []).some(b => b.k === n)) return; const [a, b, c, d] = S.D.karte.kasten[n]; S.brand.push({ k: n, t: 0, max: 1.05 }); S.lichter.push({ art: 'lampe', brand: n, x: (a + c) / 2, y: (b + d) / 2, z: 74, k: 0, k0: .02, r: 430, fl: 1, t: 0 }); fx(S, 'brand', (a + c) / 2, (b + d) / 2); }
const zoneVon = (S, x, y) => S.D.zonen?.find(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);
/* ===== ZU FUSS: Beschatter und Straßenbahn (Berlin 1936) =====
   Ein Mann in trupps mit fried: 1 und spitzel: { name, ab, weit, geduld, nach, wieder, eng } jagt niemanden. Er geht Hannes in seiner Spur nach und will sehen, wen der trifft:
     ab Abstand, den er hält · weit so weit sieht er · geduld so viele Sekunden ohne Sicht, dann ist er abgehängt · nach so lange braucht er durch eine Tür (setz) · wieder so nah muss man ihm danach kommen, damit er einen wieder aufnimmt · eng [[x, y, r, ab], …] an diesen Stellen (Fahrstuhl) rückt er auf oder bleibt weiter weg.
   Wer abgehängt ist, geht die Punkte suche [[x, y], …] des Einsatzes ab, soweit sie im selben Teil der Karte liegen, und schaut sich dort um.
   Er sieht nichts durch Regale, Zäune und Straßenbahnen, in der Dunkelheit (Merker finster) fast nichts, und unter Leuten mit deckt: 1 verliert er einen aus den Augen. Verdacht (arg, 0 bis 1) steigt, wenn man vor seinen Augen rennt, kriecht oder auf ihn zugeht. Bei 1 greift er zu, dann ist er ein gewöhnlicher Verfolger.
     Wo er gerade steht (was): folgt, sucht, weg (abgehängt), tuer (kommt gleich nach).
     Bedingungen: beschattet, allein, schattennah r. Anweisungen: zeig id (jetzt erkennt man ihn) · verdacht .3 · abhaengen · streif id x y zx zy (der Abgehängte taucht hier auf und geht dorthin) · donner.
     Gemeldet (rufe, und als Bedingung war …): abgehaengt (keiner mehr da), einerweg, wieder, dichter, greift.
   tram { y, b, l, v, x0, x1, takt [von, bis] }: eine Straßenbahn quer über die Karte. Sie nimmt die Sicht und versperrt den Weg. Steht jemand auf den Schienen, klingelt und hält sie. */
const schatten_ = S => S.leute.filter(m => m.spitzel && da(m) && m.was !== 'weg');
function spitzelNeu(S) { if (S.D.tram) S.tram = { an: 0, t: 5, x: 0, v: 0, ri: 1, gl: 0 }; if (Object.values(S.D.trupps || {}).some(t => t.some(m => m.spitzel))) { S.hspur = [[S.held.x, S.held.y]]; S.hab = 0; } }
function siehtDich(S, e) {
  const h = S.held, P = e.spitzel, d = abst(e, h); if (d > (S.w.finster ? 46 : P.weit || 420) || d > 20 && inMenge(S, h) || S.D.zonen && zoneVon(S, e.x, e.y) !== zoneVon(S, h.x, h.y)) return false;
  return !(S.tram?.an && tramQuer(S, e, h)) && sieht(S, e, h);
}
const verliert_ = (S, e) => { if (e.was === 'weg') return; e.was = 'weg'; e.zl = [e.x, e.y]; e.wd = 0; fx(S, 'entwischt', S.held.x, S.held.y); regie(S, schatten_(S).length ? 'einerweg' : 'abgehaengt'); };
/* Hannes geht durch eine Tür: Wer ihn dabei sieht, kommt nach, wer nicht, steht davor und sucht */
function spitzelTuer(S, x, y) {
  if (!S.hspur) return; S.hab += S.hspur.length; S.hspur = [[x, y]];
  for (const e of schatten_(S)) if (e.zustand !== 'kampf' && e.was !== 'tuer' && (e.sah_ || e.ohne < 1.3)) Object.assign(e, { was: 'tuer', tw: (e.spitzel.nach || 4) + (e.nr % 3) * .8, tx: x, ty: y, sicht: 0 }); else if (e.zustand !== 'kampf') verliert_(S, e);
}
function spitzelTick(S, e, dt) {
  const h = S.held, P = e.spitzel, p = S.hspur, steh = (a, v = 2.4) => { e.v *= Math.max(0, 1 - dt * 9); drehe(e, a, dt, v); }; e.was ??= 'folgt'; e.arg ??= 0; e.ohne ??= 0; e.hoch += (24 - e.hoch) * Math.min(1, dt * 7); e.lage = 'steht';
  if (e.zustand !== 'wacht') { e.zustand = 'wacht'; e.was = 'sucht'; e.ohne = 3; e.arg = .75; e.fried = 1; } // nach einer Jagd geht er wieder nach
  if (e.was === 'tuer') { e.sicht = 0; if ((e.tw -= dt) > 0) return; Object.assign(e, { x: e.tx, y: e.ty, was: 'folgt', ohne: 0, sp: S.hab, letz: S.hab + p.length - 1 }); fx(S, 'tuerauf', e.x, e.y); }
  const s = e.sah_ = siehtDich(S, e), d = abst(e, h), zu = Math.atan2(h.y - e.y, h.x - e.x);
  if (e.was === 'weg') { // Er steht da und sucht. Wer ihm vor die Füße läuft, hat ihn wieder
    e.wd = s && d < (P.wieder || 150) && Math.cos(zu - e.a) > .1 ? (e.wd || 0) + dt : 0; if (e.wd > 1.1) { Object.assign(e, { was: 'folgt', ohne: 0, sp: undefined, arg: Math.min(.8, e.arg + .15) }); regie(S, 'wieder'); return; }
    if (e.zl && Math.hypot(e.zl[0] - e.x, e.zl[1] - e.y) > 9) { e.wt = 0; lauf(S, e, ...e.zl, TEMPO.weg * 1.4, dt); return; } steh((e.a0 ??= e.a) + Math.sin(S.t * .7 + e.nr) * 2.4);
    if ((e.wt = (e.wt || 0) + dt) > (e.zs ? 5 : 3.5)) { const Z = zoneVon(S, e.x, e.y), l = (S.D.suche || []).filter(q => zoneVon(S, ...q) === Z && Math.hypot(q[0] - e.x, q[1] - e.y) > 60); e.wt = 0; if (l.length) { e.zl = l[(e.zs = (e.zs || 0) + 1) % l.length]; e.a0 = undefined; } } return;
  }
  /* Was ihm auffällt */
  if (s) { e.ohne = 0; e.was = 'folgt'; e.letz = S.hab + p.length - 1; const alt = e.arg, auf = d < 66 && h.v > 20 && Math.cos(h.a - Math.atan2(e.y - h.y, e.x - h.x)) > .8; e.arg = klemm(e.arg + dt * (h.v > 70 ? .46 : h.liegt ? .3 : auf ? .34 : -.02), 0, 1); if (alt < .6 && e.arg >= .6) regie(S, 'dichter');
    if (e.arg >= 1) { e.fried = 0; e.offen = 1; regie(S, 'greift'); return alarm(S, e, h.x, h.y); } }
  else { e.ohne += dt; if (e.ohne > (P.geduld || 6.5)) return verliert_(S, e); }
  /* In der Spur nachgehen, Punkt für Punkt */
  if (e.sp === undefined || e.sp < S.hab || e.sp >= S.hab + p.length) { let b = 0, bw = 1e9; for (let j = p.length - 1; j >= 0; j--) { const q = Math.hypot(p[j][0] - e.x, p[j][1] - e.y); if (q < bw - 3) { bw = q; b = j; } } e.sp = S.hab + b; }
  const eng = (P.eng || []).find(q => Math.hypot(q[0] - h.x, q[1] - h.y) < q[2]), ab = (eng ? eng[3] : P.ab || 185) * (e.arg > .6 ? .62 : 1); let j = e.sp - S.hab; const ende = Math.min(p.length - 1, (e.letz ?? 1e9) - S.hab + (s || inMenge(S, h) ? 0 : 9)); while (j < ende && Math.hypot(p[j][0] - e.x, p[j][1] - e.y) < 14) j++; e.sp = S.hab + j;
  if (s && (d < ab + 8 || h.v < 5 && d < ab + 46)) { e.still = (e.still || 0) + dt; steh(e.still > .5 && d < ab + 70 ? zu + (e.nr % 2 ? 1.1 : -1.1) : zu); return; } e.still = 0; // Er bleibt stehen, wenn du stehst, und schaut ein Schaufenster an
  const z = p[j]; if (!z || j >= ende && Math.hypot(z[0] - e.x, z[1] - e.y) < 14) { e.was = s ? 'folgt' : 'sucht'; steh(s ? zu : (e.a0_ = (e.a0_ ?? e.a) + dt * 1.6), 4); return; } e.a0_ = undefined;
  const v = s ? klemm(36 + (d - ab) * .7, 36, 92) : 88, x = e.x, y = e.y; lauf(S, e, z[0], z[1], v, dt); if (Math.hypot(e.x - x, e.y - y) < v * dt * .2) { if ((e.fest = (e.fest || 0) + dt) > 1.2 && !S.tram?.an) { e.x = z[0]; e.y = z[1]; e.fest = 0; } } else e.fest = 0;
}
/* ----- Straßenbahn ----- */
const tramFest = (S, x, y) => { const T = S.tram, D = S.D.tram; return Math.abs(y - D.y) < D.b / 2 + 7 && Math.abs(x - T.x) < D.l / 2 + 7; };
const tramQuer = (S, a, b) => { const T = S.tram, D = S.D.tram; if ((a.y - D.y) * (b.y - D.y) > 0) return false; const x = a.x + (b.x - a.x) * (D.y - a.y) / (b.y - a.y || 1); return Math.abs(x - T.x) < D.l / 2; };
function tramTick(S, dt) {
  const T = S.tram, D = S.D.tram; if (!T.an) { if ((T.t -= dt) > 0) return; T.an = 1; T.ri = -T.ri; T.x = T.ri > 0 ? D.x0 : D.x1; T.v = D.v; fx(S, 'glocke', klemm(T.x, 0, S.karte.w), D.y); }
  const vor = S.leute.some(m => da(m) && Math.abs(m.y - D.y) < D.b / 2 + 14 && (m.x - T.x) * T.ri > D.l / 2 - 6 && (m.x - T.x) * T.ri < D.l / 2 + 84); T.v += klemm((vor ? 0 : D.v) - T.v, -260 * dt, 70 * dt); T.steht = vor && T.v < 6 ? (T.steht || 0) + dt : 0; if (vor && (T.gl -= dt) <= 0) { T.gl = 1.3; fx(S, 'glocke', T.x, D.y); }
  T.x += T.v * T.ri * dt; if (T.ri > 0 ? T.x > D.x1 : T.x < D.x0) { T.an = 0; T.t = D.takt[0] + zuf(S) * (D.takt[1] - D.takt[0]); }
}
/* ===== ZU FUSS: Bücherwand und Kameraden (Madrid 1936) =====
   buecher { regale [{ x, y, r, n Armladungen, seiten je Armladung, titel [Bücher], schwer }], waende [[x0, y0, x1, y1], …] (Fensteröffnungen), hoch [Höhe ohne Bücher, mit einer, zwei, drei Armladungen] }:
     Hannes nimmt am Regal einen Arm voll (Knopf BÜCHER) und stapelt ihn in ein Fenster. Jede Armladung macht die Wand höher und dicker. Ein Geschoss kommt 200 bis 500 Seiten weit: Ist die Wand dicker, bleibt es stecken, sonst kommt es matt hindurch.
     Jeder Treffer reißt Seiten heraus. Wer trägt, kann nicht rennen und nicht schießen; wer zielt oder sich hinlegt, lässt fallen. Bedingungen: seiten n (alle Wände zusammen), wand i n (Armladungen im Fenster i), steckt n (so viele Geschosse stecken).
   kameraden [{ id, x, y, tracht, waffe }]: Leute an ihrem Fenster, die selbst schießen, sich ducken und verwundet werden, aber nicht sterben. Zweimal getroffen, liegen sie, bis Hannes sie verbindet.
   S.heb [[x0, y0, x1, y1, Höhe, fest, Stoff], …]: Stellen, die während des Einsatzes höher oder niedriger werden (Bücher, eingestürzte Mauern). Anweisung „stuerz x0 y0 x1 y1 Höhe“. */
Karte.prototype.heben = function ([x0, y0, x1, y1, h, fest = 1, stoff], mit) { for (let j = Math.max(0, Math.ceil(y0 / ZELLE)); j <= Math.min(this.ny - 1, Math.floor(y1 / ZELLE)); j++) for (let i = Math.max(0, Math.ceil(x0 / ZELLE)); i <= Math.min(this.nx - 1, Math.floor(x1 / ZELLE)); i++) { const p = j * this.nx + i; this.Z[p] = h + (mit ? Math.sin(i * 1.7 + j * 2.3) * h * .22 : 0); this.F[p] = fest; if (stoff !== undefined) this.M[p] = stoff; } this.stand++; };
function hebe(S, q, mit) { (S.heb ??= []).push([...q, mit ? 1 : 0]); S.karte.heben(q, mit); }
const BWEIT = [200, 500], BSTAPEL = 3;
function buchNeu(S) { const B = S.D.buecher; if (B) { S.bw = B.waende.map(() => ({ b: [], t: -9 })); S.br = B.regale.map(q => q.n); S.bz = []; S.steckt = 0; S.durch = 0; for (const q of B.waende) S.karte.heben([...q, B.hoch[0], 1]); } if (S.D.kameraden) S.kam = S.D.kameraden.map(q => neuerMensch(S, { seite: 'd', kam: 1, leise: 1, lage: 'kniet', takt: 1 + zuf(S) * 2, nr: S.leute.length, a: -1.57, a0: -1.57, px: q.x, py: q.y, ...q })); }
const seitenVon = w => w.b.reduce((s, q) => s + q.s, 0);
function buchHoehe(S, i) { const B = S.D.buecher, w = S.bw[i], h = B.hoch[w.b.length]; if (w.h !== h) { w.h = h; hebe(S, [...B.waende[i], h, 1]); } }
/* Was es an den Büchern gerade zu tun gibt; arbeitHier (01-regeln.js) fragt hier zuerst */
function buchArbeit(S) {
  const h = S.held, B = S.D.buecher; if (h.zielt) return; if (!h.traegt) { const i = B.regale.findIndex((q, i) => S.br[i] > 0 && Math.hypot(q.x - h.x, q.y - h.y) < q.r); if (i < 0) return; const q = B.regale[i]; return { id: 'regal' + i, x: q.x, y: q.y, dauer: q.schwer ? 1.5 : 1.05, takt: .3, laut: 40, knopf: 'BÜCHER', b: 'buch', nach(S) { S.br[i]--; S.held.traegt = { s: q.seiten, t: q.titel[S.br[i] % q.titel.length], schwer: q.schwer ? 1 : 0, f: i }; fx(S, 'buch', q.x, q.y); regie(S, 'nimmt'); } }; }
  const i = B.waende.findIndex(([a, b, c, d], i) => S.bw[i].b.length < BSTAPEL && h.x > a - 14 && h.x < c + 14 && Math.abs(h.y - (h.y > d ? d : b)) < 38); if (i < 0) return; const [a, b, c, d] = B.waende[i];
  return { id: 'fenster' + i, x: (a + c) / 2, y: (b + d) / 2, dauer: .75, takt: .25, laut: 40, knopf: 'STAPELN', b: 'buch', nach(S) { const q = S.held.traegt; S.bw[i].b.push({ s: q.s, t: q.t, f: q.f }); S.held.traegt = null; S.gestapelt = (S.gestapelt || 0) + 1; buchHoehe(S, i); fx(S, 'buch', (a + c) / 2, d); regie(S, 'stapelt'); } };
}
function buchFallen(S) { const h = S.held; if (h.traegt && (h.zielt || h.liegt)) { fx(S, 'buchfall', h.x, h.y); h.traegt = null; } }
/* Ein Geschoss trifft die Bücher: 1 heißt, es bleibt stecken */
function buchTrifft(S, q) {
  const B = S.D.buecher; for (let i = 0; i < B.waende.length; i++) { const [a, b, c, d] = B.waende[i]; if (q.x < a || q.x > c || q.y < b - 2 || q.y > d + 2) continue; const w = S.bw[i]; if (!w.b.length || q.durch === i) return 0;
    const n = BWEIT[0] + zuf(S) * (BWEIT[1] - BWEIT[0]) | 0, dick = seitenVon(w), o = w.b.at(-1), weg = 26 + zuf(S) * 34; q.durch = i; w.t = S.t; o.s -= weg; const steckt = dick > n; S.bz.push({ x: q.x, y: (b + d) / 2, t: S.t, n, titel: o.t, steckt }); if (S.bz.length > 6) S.bz.shift(); fx(S, 'papier', q.x, d, { a: q.a });
    if (o.s <= 0) { w.b.pop(); buchHoehe(S, i); fx(S, 'buchfall', q.x, d + 8); regie(S, 'buchweg'); } if (steckt) { S.steckt++; if (S.steckt === 1 || n > 344 && n < 358) S.seite = n; regie(S, 'steckt'); return 1; } S.durch++; q.w = 1; q.rest = Math.min(q.rest, 260); regie(S, 'durch'); return 2; }
  return 0;
}
/* Kameraden: schießen auf den nächsten, den sie sehen, und ducken sich, wenn es pfeift */
function kamTick(S, dt) {
  for (const m of S.kam) { if (m.fort) continue; m.druck = Math.max(0, m.druck - dt * .3); m.takt -= dt; m.licht = .5; let ho = 10; m.lage = 'kniet';
    if (Math.hypot(m.px - m.x, m.py - m.y) > 12 && !m.aus) { lauf(S, m, m.px, m.py, 62, dt); m.lage = 'steht'; m.hoch += (20 - m.hoch) * Math.min(1, dt * 8); continue; } m.v = 0;
    if (m.aus || m.druck > .55 || S.sz?.some(q => q.n > 0)) { m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 9); continue; }
    let z = null, zd = 1e9; if (!S.D.ohne) for (const g of S.leute) if (g.ki && da(g) && !g.fried && g.zustand !== 'haende' && g.zustand !== 'flieht') { const d = abst(g, m) * (m.vorn ? 1 : 1 + Math.abs(winkel(Math.atan2(g.y - m.y, g.x - m.x) - m.a0)) * .6); if (d < 640 && d < zd && haltungFuer(S, m, g.x, g.y, mitte(S, g))) { zd = d; z = g; } }
    if (z) { const l = haltungFuer(S, m, z.x, z.y, mitte(S, z)), a = Math.atan2(z.y - m.y, z.x - m.x); drehe(m, a, dt, 4); if (m.takt < .7) { ho = HOCH[l]; m.lage = l; } if (m.takt <= 0 && m.hoch > ho - 3 && Math.abs(winkel(a - m.a)) < .1) { feuer(S, m, m.waffe || 'mauser', a + zuf2(S) * (m.streu ?? .075), z.x, z.y, mitte(S, z)); S.schuesse--; m.takt = 2.6 + zuf(S) * 2.6; } } else drehe(m, m.a0 + Math.sin(S.t * .4 + m.nr) * .3, dt, 2);
    m.hoch += (ho - m.hoch) * Math.min(1, dt * 7); }
}
function kamTrifft(S, m, q) { if (m.aus || S.t < (m.schon || 0)) return; m.schon = S.t + 2.5; m.druck = 1; m.wund = (m.wund || 0) + 1; fx(S, 'wund', m.x, m.y, { a: q.a }); if (m.wund >= 3) { m.aus = 1; regie(S, 'kamaus'); } else regie(S, 'kamwund'); }
const kamZiel = (S, id) => id === 'egon' && !S.egon.fort ? S.egon : S.kam?.find(m => m.id === id && !m.aus && !m.fort) || S.held;
/* ===== ZU FUSS: Eine Reihe Kinder (Guernica 1937) =====
   reihe { kinder [Nummer in gruppen, …] entfällt: Jedes Kind steht in gruppen mit kind: 1 und zahl (1 bis 9),
     lied [Wort zur Zahl, …], nester [[x, y], …] (wohin ein Kind läuft, das sich losreißt), sag { los, da, hand } (Sätze der Heldin) }:
     Die Kinder gehen in der Spur wie jedes Gefolge. Jedes hat Mut (m.mut, 1 bis 0). Einschläge, Tiefflieger, Hitze und Abstand kosten Mut, Nähe und Singen geben ihn zurück.
     Ist er weg, reißt sich das Kind los (m.los) und kauert im nächsten Nest. Es ruft nicht. Aber wenn gesungen wird, antwortet es mit seiner Zahl, und man sieht für ein paar Sekunden, woher. Wer hingeht, nimmt es an die Hand.
     Singen (Taste E.lied) braucht Luft (S.lied.luft) und geht nur im Schritt; im Rauch und im Keller ist die Luft schneller weg.
     Kinder werden nie getroffen: Schüsse und Einschläge machen Angst, sonst nichts. Wie viele da sind, zeigt keine Zahl, das hört man nur am Lied.
   Bedingungen: los n (mindestens n haben sich losgerissen) · reihe (keins fehlt) · gesungen (ein Lied ging einmal ganz durch) · unterlaub.
   Anweisungen: losreissen zahl x y (dieses Kind ist schon dort) · ohnesie (wer jetzt fehlt, bleibt weg) · bombe x y Sekunden · faellt x0 y0 x1 y1 Höhe Sekunden (eine Wand neigt sich und stürzt dorthin).
   laub und flieger: Unter einer Krone schießt der Flieger nicht, wenn flieger.laub gesetzt ist. */
const kinder_ = S => S.leute.filter(m => m.kind && !m.fort), losKinder = S => kinder_(S).filter(m => m.los);
const unterLaub = (S, m = S.held) => (S.D.karte.laub || []).some(([x, y, r]) => Math.hypot(x - m.x, y - m.y) < r * .92) || (S.brand || []).some(b => { if (b.t < 3) return 0; const [x0, y0, x1, y1] = S.D.karte.kasten[b.k]; return Math.hypot(Math.max(x0 - m.x, 0, m.x - x1), Math.max(y0 - m.y, 0, m.y - y1)) < 66; }); // auch der Rauch neben einem brennenden Haus verdeckt
function hitze_(S, m) { let h = 0; for (const b of S.brand || []) { if (b.t < 4) continue; const [x0, y0, x1, y1] = S.D.karte.kasten[b.k], d = Math.hypot(Math.max(x0 - m.x, 0, m.x - x1), Math.max(y0 - m.y, 0, m.y - y1)); h = Math.max(h, klemm(1 - d / 46, 0, 1) * Math.min(1, b.t / 14)); } return h; }
function reiheNeu(S) { if (S.D.reihe) S.lied = { an: 0, luft: 1, i: 0, t: 0, ganz: 0, lueckenlos: 1 }; }
const kindVon = (S, z) => S.leute.find(m => m.kind && m.zahl === z);
function reisstLos(S, m, x, y) {
  m.los = 1; m.gast = 0; m.hin = null; m.lage = 'steht'; m.hoer = -9; if (x !== undefined) { m.x = x; m.y = y; m.nest = [x, y]; } else { const Z = zoneVon(S, m.x, m.y), n = S.D.reihe.nester.filter(([a, b]) => zoneVon(S, a, b) === Z && !S.karte.fest(a, b) && !kinder_(S).some(k => k.nest && k.nest[0] === a && k.nest[1] === b)).map(q => [Math.hypot(q[0] - m.x, q[1] - m.y), q]).filter(q => q[0] > 50).sort((a, b) => a[0] - b[0]); m.nest = (n[Math.min(n.length - 1, zuf(S) * 2 | 0)] || [0, [m.x, m.y]])[1]; m.weg_ = wegNach(S, m, m.nest); fx(S, 'losriss', m.x, m.y); regie(S, 'losriss'); }
}
/* Weg für ein Kind auf einem groben Raster, damit es um Häuser herumläuft */
function wegNach(S, m, z) {
  const K = S.karte, G = 15, w = Math.ceil(K.w / G), h = Math.ceil(K.h / G), frei = p => { const x = (p % w + .5) * G, y = ((p / w | 0) + .5) * G; return !K.fest(x, y) && !K.fest(x + 6, y) && !K.fest(x - 6, y) && !K.fest(x, y + 6) && !K.fest(x, y - 6); }, a = (m.y / G | 0) * w + (m.x / G | 0), b = (z[1] / G | 0) * w + (z[0] / G | 0), von = new Map([[b, -1]]); let o = [b];
  while (o.length && !von.has(a) && von.size < 9000) { const n = []; for (const p of o) for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && !von.has(q) && Math.abs(q % w - p % w) < 2 && (q === a || frei(q))) { von.set(q, p); n.push(q); } o = n; }
  if (!von.has(a)) return [z]; const r = []; for (let p = von.get(a); p > 0 && p !== b; p = von.get(p)) r.push([(p % w + .5) * G, ((p / w | 0) + .5) * G]); r.push(z); return r;
}
function nimmtHand(S, m) { m.los = 0; m.gast = 1; m.nest = null; m.weg_ = null; delete m.sp; m.mut = .62; m.schon = S.t + 5; S.gfolgt = 1; S.rufe.push({ wer: m.id, t: S.D.reihe.lied[m.zahl - 1] + '!', zeit: S.t, d: 1.6 }); fx(S, 'hand', m.x, m.y, { n: m.zahl }); regie(S, losKinder(S).length ? 'hand' : 'alleda'); }
function reiheTick(S, E, dt) {
  const D = S.D.reihe, L = S.lied, h = S.held, keller = S.w.keller_ ? 1 : 0, rauch = Math.max(keller * .5, hitze_(S, h)), fl = S.fl?.an && Math.abs(S.fl.l) < 420 && !(S.D.flieger.laub && unterLaub(S)); h.heiss = hitze_(S, h) > .82 ? (h.heiss || 0) + dt : 0; if (h.heiss > 1.6) { h.heiss = 0; treffer(S, h, 1, { a: 0, x: h.x, y: h.y }); regie(S, 'heiss'); }
  if (S.w.laeuten_ && (L.gl = (L.gl || 0) - dt) <= 0) { L.gl = 1.15; fx(S, 'kirche', 200, 900); }
  if (E.lied) { L.an = L.an || L.luft < .12 ? 0 : 1; if (L.an) { L.i = 0; L.t = .1; L.lueckenlos = 1; } }
  if (L.an) {
    L.luft -= dt * (.105 + rauch * .12); L.t -= dt; if (L.luft <= 0) { L.luft = 0; L.an = 0; fx(S, 'husten', h.x, h.y); regie(S, 'luftweg'); }
    else if (L.t <= 0) { L.t = .56; const n = L.i % D.lied.length, m = kindVon(S, n + 1), da_ = m && !m.fort && !m.los && Math.hypot(m.x - h.x, m.y - h.y) < 340, fern = m && !m.fort && m.los && !m.weg_?.length && zoneVon(S, m.x, m.y) === zoneVon(S, h.x, h.y); L.i++;
      if (da_) fx(S, 'ton', m.x, m.y, { n, t: D.lied[n] }); else if (fern) { m.hoer = S.t; L.lueckenlos = 0; fx(S, 'ton', m.x, m.y, { n, t: D.lied[n], fern: 1 }); } else { L.lueckenlos = 0; fx(S, 'luecke', h.x, h.y, { n }); }
      if (L.i % D.lied.length === 0) { S.w.gesungen_ = 1; if (L.lueckenlos) S.w.ganz_ = 1; L.lueckenlos = 1; regie(S, 'lied'); } }
  } else L.luft = Math.min(1, L.luft + dt * (.15 - rauch * .09));
  for (const m of kinder_(S)) {
    const d = Math.hypot(m.x - h.x, m.y - h.y); if (m.los) {
      m.v = 0; if (m.weg_?.length) { const z = m.weg_[0], a = Math.atan2(z[1] - m.y, z[0] - m.x), x = m.x, y = m.y; drehe(m, a, dt, 9); bewege(S, m, Math.cos(a) * 128, Math.sin(a) * 128, dt); if (Math.hypot(z[0] - m.x, z[1] - m.y) < 10) m.weg_.shift(); else if (Math.hypot(m.x - x, m.y - y) < 128 * dt * .2 && (m.fest = (m.fest || 0) + dt) > .6) { m.x = z[0]; m.y = z[1]; m.fest = 0; m.weg_.shift(); } }
      const still = !m.weg_?.length; m.lage = still && !S.w.laeuten_ ? 'kniet' : 'steht'; m.hoch += ((still ? 9 : 14) - m.hoch) * Math.min(1, dt * 8); if (d < 34 && still) nimmtHand(S, m); else if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .2; m.licht = hell(S, m.x, m.y, boden(S, m) + 10); } continue; }
    const v = (d < 150 ? .035 : d > 230 ? -.07 : 0) + (L.an && d < 340 ? .15 : 0) - (fl ? m.lage === 'liegt' ? .03 : .13 : 0) - hitze_(S, m) * .2 - keller * .012; m.mut = klemm((m.mut ?? .85) + v * dt, 0, 1); if (m.mut <= 0 && S.t > (m.schon || 0)) reisstLos(S, m); }
  /* Wände, die sich neigen */
  if (S.neigt?.length) { for (const q of S.neigt) { q.t -= dt; if (q.t > 0) { if ((q.k = (q.k || 0) - dt) <= 0) { q.k = .35; fx(S, 'riesel', misch(q.r[0], q.r[2], zuf(S)), misch(q.r[1], q.r[3], zuf(S))); } continue; } const [a, b, c, d] = q.r, drin = m => m.x > a - 6 && m.x < c + 6 && m.y > b - 6 && m.y < d + 6, wen = S.leute.filter(m => !m.fort && drin(m)); hebe(S, [a, b, c, d, q.h, 1, STOFF.schutt], 1); fx(S, 'stuerz', (a + c) / 2, (b + d) / 2, { b: c - a, h: d - b }); erschrickt(S, (a + c) / 2, (b + d) / 2, 260, .34); for (const m of wen) { heraus_(S, m); if (m === h) treffer(S, h, 1, { a: 0, x: m.x, y: m.y }); else if (m.kind && !m.los) { m.mut = 0; m.schon = 0; } } }
    S.neigt = S.neigt.filter(q => q.t > 0); }
}
/* Ein Schreck: Je näher, desto mehr Mut kostet er; wer liegt oder singt, erschrickt weniger */
function erschrickt(S, x, y, r, w) { for (const m of kinder_(S)) if (!m.los) { const d = Math.hypot(m.x - x, m.y - y); if (d < r) m.mut = Math.max(0, (m.mut ?? .85) - w * (1 - d / r) * (m.lage === 'liegt' ? .5 : 1) * (S.lied.an ? .55 : 1)); } }
function heraus_(S, m) { for (let r = 6; r < 260; r += 6) for (let i = 0; i < 16; i++) { const w = i * .3927 + 1.57, x = m.x + Math.cos(w) * r, y = m.y + Math.sin(w) * r; if (x > 14 && y > 14 && x < S.karte.w - 14 && y < S.karte.h - 14 && !S.karte.fest(x, y) && !S.karte.fest(x + 9, y) && !S.karte.fest(x - 9, y) && !S.karte.fest(x, y + 9) && !S.karte.fest(x, y - 9)) { m.x = x; m.y = y; return; } } }
/* ===== ZU FUSS, AUSNAHME: ein Wagen von oben (Berlin, 9. November 1938) =====
   wagen { a Richtung am Anfang, folger: { weg: [[x, y], …], v } }, dazu in der Karte scherben: [[x0, y0, x1, y1, Dichte], …].
     Der Daumen gibt Richtung und Tempo an, der Wagen folgt mit seinem Wendekreis; zeigt der Daumen nach hinten, setzt er zurück. Gesteuert wird S.held, alles andere steht in S.wa:
       v Tempo, licht, duck (Köpfe runter), luft (so lange hält das Kind unter dem Mantel still), auf (Auffallen, 0 bis 1), reif (Reifen, 1 bis 0), platt, ersatz (Ersatzräder), rad (Fortschritt beim Wechseln), gast (ein SA-Mann sitzt vorn), vorn (einer von denen, die weg müssen, sitzt vorn wie ein Fahrgast).
     Glas frisst Reifen, im Schritt weniger als schnell. Ist einer platt, kommt man kaum voran und muss halten und wechseln. Es gibt ein Ersatzrad.
   Leute mit sa: 1 passen auf. Verdächtig ist, wer rast, wer ohne Licht fährt, wer jemanden rammt, und wer so langsam vorbeirollt, dass man Köpfe sieht (nicht, wenn sie unten sind). Ab .55 rufen sie, bei 1 steht der Merker halt_.
   Alle anderen (weich: 1) treten zur Seite, wenn man langsam heranrollt oder hupt. Überfahren kann man niemanden: Der Wagen bremst von selbst.
   Bedingungen: aufsehen x · platt · liegtfest (platt und kein Ersatzrad) · steht · dunkel (Licht aus) · abseits m (mindestens m vom Weg des Folgers entfernt).
   Anweisungen: aufsehen x|+x · folger (der zweite Wagen fährt los) · gast an|aus · vornsitz · wagen Grad (dreht ihn) · licht an|aus.
   Am Wagen: km: [Stadt, Wald] rechnet die Anzeige „noch …“ in Kilometer um, denn die Karte ist zusammengerückt. */
const FLOTT = 168, WENDE = 64, BUG = [[38, 0], [36, 12], [36, -12], [12, 14], [12, -14], [-14, 14], [-14, -14], [-36, 12], [-36, -12], [-38, 0]];
function wagenNeu(S) { if (!S.D.wagen) return; S.wa = { v: 0, lenk: 0, licht: 1, duck: 0, luft: 1, auf: 0, reif: 1, platt: 0, ersatz: 1, rad: 0, gast: 0, glas: 0, km: 0 }; S.held.a = S.D.wagen.a ?? 0; S.held.wagen = 1; S.lichter.push({ art: 'wagen', x: 0, y: 0, z: 50, k: .8, k0: .8, r: 250, t: 0 }); }
const imGlas = (S, x, y) => { let q = 0; for (const [a, b, c, d, n = 1] of S.D.karte.scherben || []) if (x > a && x < c && y > b && y < d) q = Math.max(q, n); return q; };
const vorn_ = (h, m) => { const dx = m.x - h.x, dy = m.y - h.y, c = Math.cos(h.a), s = Math.sin(h.a); return [dx * c + dy * s, dy * c - dx * s]; };
function wagenTick(S, E, dt) {
  const h = S.held, W = S.wa, K = S.karte, m = Math.min(1, Math.hypot(E.sx || 0, E.sy || 0)), z = Math.atan2(E.sy, E.sx);
  if (E.lampe) { W.licht = W.licht ? 0 : 1; fx(S, 'schalter', h.x, h.y); } if (E.hupe) { W.hupe = .7; fx(S, 'hupe', h.x, h.y); } W.hupe = Math.max(0, (W.hupe || 0) - dt); if (E.duck && !W.gast) { W.duck = W.duck ? 0 : 1; fx(S, 'kleid', h.x, h.y); }
  /* Rad wechseln: nur im Stand */
  if (E.arbeit) S.tut = S.tut ? '' : W.platt && W.ersatz && Math.abs(W.v) < 8 ? 'rad' : ''; if (S.tut) { if (m > .3 || !W.platt) S.tut = ''; else { const n = W.rad * 9 | 0; W.rad += dt / 9.5; if ((W.rad * 9 | 0) > n) fx(S, 'kurbel', h.x, h.y); if (W.rad >= 1) { W.rad = 0; W.platt = 0; W.reif = .85; W.ersatz--; S.tut = ''; fx(S, 'radfertig', h.x, h.y); regie(S, 'rad'); } } }
  /* Lenken und Gas */
  const leute = S.leute.filter(q => q !== h && da(q) && !q.tot && Math.abs(q.x - h.x) < 200 && Math.abs(q.y - h.y) < 200), sand = (S.D.karte.fahrweg || []).some(w => w.sand && vonLinie(w.p, h.x, h.y) < w.b / 2) && !S.D.karte.fahrweg.some(w => !w.sand && vonLinie(w.p, h.x, h.y) < w.b / 2), max = W.platt ? 44 : sand ? 104 : FLOTT; W.sand = sand; let soll = m < .08 || S.tut ? 0 : max * (.2 + .8 * m), q = soll ? winkel(z - h.a) : 0, rueck = 0; if (Math.abs(q) > 2.25) { rueck = 1; soll = -Math.min(62, max); q = winkel(z - h.a - Math.PI); } else if (Math.abs(q) > .9) soll = Math.min(soll, 96);
  let naeh = 0; for (const p of leute) { const [vor, seit] = vorn_(h, p); if (Math.abs(seit) < 25 && (rueck ? vor < 0 && vor > -66 : vor > 0 && vor < 62 + Math.max(0, W.v) * .42)) { naeh = 1; soll = Math.abs(vor) < 60 ? 0 : Math.sign(soll) * Math.min(Math.abs(soll), 22); if (W.v > 108 && !p.schreck) { p.schreck = 1; if (p.sa) W.auf += .15; fx(S, 'bremse', h.x, h.y); } } } W.steht = Math.abs(W.v) < 6 ? (W.steht || 0) + dt : 0;
  const zu = soll - W.v, brems = Math.abs(soll) < Math.abs(W.v) || soll * W.v < 0; W.v += klemm(zu, -dt * (brems ? naeh ? 420 : 210 : 120), dt * (brems ? naeh ? 420 : 210 : 120)); if (S.D.wagen.glatt) W.v *= 1;
  W.lenk += klemm(klemm(q * 1.7, -1, 1) - W.lenk, -dt * 5, dt * 5); const a0 = h.a; h.a = winkel(h.a + W.lenk * Math.abs(W.v) / (WENDE + Math.max(0, W.v - 90) * .5) * dt + (W.platt ? Math.sin(S.t * 3) * .1 * dt : 0));
  const x0 = h.x, y0 = h.y, Zn = zoneVon(S, x0, y0) || [0, 0, K.w, K.h]; let x = h.x + Math.cos(h.a) * W.v * dt, y = h.y + Math.sin(h.a) * W.v * dt, stoss = 0, fest = 1; for (let i = 0; i < 6 && fest; i++) { fest = 0; let px = 0, py = 0; const c = Math.cos(h.a), s = Math.sin(h.a); for (const [u, w] of BUG) { const X = x + c * u - s * w, Y = y + s * u + c * w; if (X < Zn[0] + 4 || Y < Zn[1] + 4 || X > Zn[2] - 4 || Y > Zn[3] - 4 || K.fest(X, Y)) { fest = 1; px += x - X; py += y - Y; } } if (fest) { stoss = 1; const l = Math.hypot(px, py) || 1; x += px / l * 1.6; y += py / l * 1.6; } }
  if (fest) { x = x0; y = y0; h.a = a0; W.v *= Math.max(0, 1 - dt * 14); } h.x = x; h.y = y; if (stoss) { if (Math.abs(W.v) > 72 && S.t > (W.st || 0)) { W.st = S.t + 1.2; W.stoesse = (W.stoesse || 0) + 1; W.auf += .1; fx(S, 'rempel', h.x + Math.cos(h.a) * 34, h.y + Math.sin(h.a) * 34, { v: Math.abs(W.v) }); regie(S, 'rempel'); } W.v *= Math.max(0, 1 - dt * 3.2); } h.v = Math.abs(W.v); W.km += h.v * dt; h.lage = 'steht'; h.hoch = 24; h.liegt = 0;
  /* Niemand wird überfahren: Wer am Blech steht, wird zur Seite gedrückt, und wenn da eine Wand ist, steht der Wagen */
  for (const p of leute) { const [vor, seit] = vorn_(h, p); if (Math.abs(vor) > 47 || Math.abs(seit) > 25) continue; const s = seit < 0 ? -1 : 1, X = p.x, Y = p.y, stirn = Math.abs(vor) > 34 && Math.abs(seit) < 12 ? Math.sign(vor) : 0; bewege(S, p, (stirn ? Math.cos(h.a) * stirn : -Math.sin(h.a) * s) * 90, (stirn ? Math.sin(h.a) * stirn : Math.cos(h.a) * s) * 90, dt); if (p.posten) p.posten = [p.x, p.y]; if (Math.hypot(p.x - X, p.y - Y) < dt * 30 && vor * W.v > 0) { h.x = x0; h.y = y0; h.a = a0; W.v = 0; h.v = 0; } }
  /* Glas */
  const g_ = imGlas(S, h.x, h.y); W.glas = g_ && h.v > 5 ? g_ : 0; if (W.glas && !W.platt) { W.reif -= dt * g_ * .085 * (h.v / 110) ** 1.7; if ((W.gl = (W.gl || 0) - dt * h.v) <= 0) { W.gl = 24; fx(S, 'glas', h.x, h.y, { v: h.v, n: g_ }); } if (W.reif <= 0) { W.reif = 0; W.platt = 1; W.rad = 0; fx(S, 'platzt', h.x, h.y); regie(S, 'platt'); } }
  /* Köpfe runter: Das Kind hält das nicht ewig aus */
  if (W.duck || W.gast) { W.luft -= dt / (W.gast ? 30 : 17); if (W.luft <= 0) { W.luft = W.gast ? .7 : .25; fx(S, 'husten', h.x, h.y); S.er.husten = 0; S.w.husten_ = (S.w.husten_ || 0) + 1; if (!W.gast) { W.duck = 0; if (leute.some(p => p.sa && abst(p, h) < 190)) W.auf += .3; } regie(S, W.gast ? 'hustengast' : 'husten'); } } else W.luft = Math.min(1, W.luft + dt / 7);
  /* Wer aufpasst */
  let r = 0; for (const p of S.leute) { if (p === h || !da(p) || p.tot) continue; const d = abst(p, h); if (p.sa) { if (d > 250) { p.ruft = 0; continue; } if ((p.sw_ = (p.sw_ || 0) - dt) <= 0) { p.sw_ = .25; p.sieht_ = K.frei(p.x, p.y, K.z(p.x, p.y) + 22, h.x, h.y, K.z(h.x, h.y) + 26) ? 1 : 0; } if (!p.sieht_ || W.gast) continue; const n = 1 - d / 250; drehe(p, Math.atan2(h.y - p.y, h.x - p.x), dt, 1 + n * 4); r = Math.max(r, (h.v > 138 ? .34 : 0) + (W.licht ? 0 : .42 * n + .1) + (W.duck ? 0 : d < 175 ? (h.v < 50 ? .5 : h.v < 100 ? .28 : .13) * n * 1.25 : 0) + (S.tut ? .06 : 0) + (W.hupe ? .3 * n : 0)); if (W.auf > .55 && !p.fix_ && S.t > (W.halt || 0)) { W.halt = S.t + 5; regie(S, 'halt'); fx(S, 'ruf', p.x, p.y); } }
    /* Zur Seite treten */
    if (p.weich || p.sa && W.auf < .55) { const [vor, seit] = vorn_(h, p); if (d < 105 && Math.abs(seit) < 34 && vor * (rueck ? -1 : 1) > -10 && (h.v > 4 || naeh) && m > .08 && ((p.wt_ = (p.wt_ || 0) + dt * (W.hupe ? 6 : 1)) > (p.sa ? .9 : .45))) { const s = p.seite_ ??= (seit || (zuf(S) - .5)) < 0 ? -1 : 1, v = W.hupe ? 74 : 48; bewege(S, p, -Math.sin(h.a) * s * v, Math.cos(h.a) * s * v, dt); if (p.posten) p.posten = [p.x, p.y]; } else if (d > 130) { p.wt_ = 0; p.seite_ = undefined; } } }
  if (r > .1 && W.auf > .25 && !W.tipp) { W.tipp = 1; S.tipps.push('auffallen'); }
  W.auf = klemm(W.auf + (r ? r * dt : -dt * .045), S.w.nummer_ ? .22 : 0, 1); if (W.auf >= 1 && !S.w.halt_ && !W.gast) { S.w.halt_ = 1; W.v = 0; }
  /* Der zweite Wagen */
  const f = W.f; if (f?.an) { const L = S.D.wagen.folger.weg, d = Math.hypot(f.x - h.x, f.y - h.y), Q = L[f.i]; if (!Q) { f.an = 0; S.w.vorbei_ = 1; } else { const a = Math.atan2(Q[1] - f.y, Q[0] - f.x), weit = f.y - h.y > 460; f.a = winkel(f.a + klemm(winkel(a - f.a), -dt * 1.9, dt * 1.9)); f.v = misch(f.v || 0, weit ? 150 : d < 130 && vorn_(f, h)[0] > 0 && Math.abs(vorn_(f, h)[1]) < 40 ? 20 : 96, Math.min(1, dt * 2)); f.x += Math.cos(f.a) * f.v * dt; f.y += Math.sin(f.a) * f.v * dt; if (Math.hypot(Q[0] - f.x, Q[1] - f.y) < 26) f.i++; const [vor, seit] = vorn_(f, h), kegel = vor > 0 && vor < 330 && Math.abs(seit) < 30 + vor * .3 && K.frei(f.x, f.y, 24, h.x, h.y, 24), nah = d < 420; f.sieht = klemm((f.sieht || 0) + (kegel ? dt / 1.5 : W.licht && nah ? dt / 5 : -dt / 5), 0, 1); if (f.sieht >= 1 && d < 170) S.w.spiegel_ = 1; if (d < 210 && !W.licht) S.w.neben_ = 1; } }
  h.licht = hell(S, h.x, h.y, 24); h.auffaellig = 0;
}
/* Abstand zum Weg des zweiten Wagens */
const abseits_ = (S, d) => vonLinie(S.D.wagen.folger.weg, S.held.x, S.held.y) >= d;
const folgerLos = S => { const [p, q] = S.D.wagen.folger.weg; S.wa.f = { x: p[0], y: p[1], a: Math.atan2(q[1] - p[1], q[0] - p[0]), i: 1, an: 1, v: 0 }; S.lichter.push({ art: 'wagen2', x: p[0], y: p[1], z: 50, k: .8, k0: .8, r: 240, t: 0 }); };
/* Tannen neben die Wege setzen, nie darauf */
function waldNeben(wege, [x0, y0, x1, y1], n, saat, frei = []) { const R = wuerfler(saat), o = []; for (let i = 0; i < n * 20 && o.length < n; i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0); if (wege.some(w => vonLinie(w.p, x, y) < w.b / 2 + 15) || frei.some(([a, b, c, d]) => x > a - 12 && x < c + 12 && y > b - 12 && y < d + 12) || o.some(q => Math.hypot(q[0] - x, q[1] - y) < 50)) continue; o.push([Math.round(x), Math.round(y), i % 3]); } return o; }
/* ===== ZU FUSS: Gerät (Eben-Emael, Coventry, Straße nach Süden, Kreta) =====
   ladung { reich, lunte, kisten [{ id, x, y, r, art, n, wenn }], ziele [{ id, x, y, r, art, n (Teile), name, klopf: Text, wenn, loch [x0, y0, x1, y1, Höhe], blech }] }:
     Eine Ladung nehmen (Kiste), hintragen, ansetzen, Zünder abreißen, in Deckung gehen. Die große Hohlladung (50 kg) kommt in zwei Hälften, art 'gross', die kleine (12,5 kg) am Stück, art 'klein'.
     Wer trägt, geht langsam und schießt nicht; wer zielt oder sich hinlegt, legt sie ab. Nach lunte Sekunden wirkt sie in reich Punkten Umkreis auf jeden, der nicht hinter etwas liegt.
     Am Ziel mit klopf kann man vorher klopfen: Der Text sagt, wie es klingt (Merker klopf_<id>). Danach steht das Ziel in getan, die Kuppel mit blech fliegt einfach davon.
     Anweisungen: helfer <Ziel> (ein anderer bringt die nächste Hälfte) · Bedingungen: angesetzt <Ziel> n · zuendet · hatladung.
   sand { eimer [[x, y], …], brenn (Sekunden bis das Haus Feuer fängt) }: Brandbomben auf der Straße. Anweisung stab x y Haus: Eine fällt und brennt; wer Sand trägt, löscht sie. Bedingungen: geloescht n · verbrannt n.
   ruf { knopf, worte [..], r, arg, fremd [Trupp, …] }: laut rufen (E.ruf). Wer in r Punkten steht, wirft sich hin (S.duckt bis …). Jeder Ruf macht misstrauisch, wenn einer aus fremd ihn hört: S.arg 0 bis 1, bei 1 folgt fang. Bedingung: arg n · gerufen n.
   Wände, die sich neigen (Anweisung faellt aus 07-reihe.js), gehen auch ohne Kinderreihe.
   Leute auf der Straße (trupps mit volk: 1): Sie gehen ihren Weg und werfen sich hin, wenn jemand ruft. Bedingungen: gewarnt n (so viele liegen rechtzeitig) · liegen n (so viele sind getroffen) · ueberflogen n · kommtan (gerade kommt ein Flugzeug).
   Ziegenherde (trupps mit ziege: 1): siehe unten bei ziegeTick. Bedingungen: herde n (so viele nah bei Hannes) · imrudel. Anweisungen: herde folgt|frisst · scheu n (n Sekunden lang erschrocken).
   Weitere Wörter — wann: phase id 30 0 15 (Seit dem Ereignis id läuft ein Takt von 30 Sekunden, gerade ist er zwischen 0 und 15) · staebe n (so viele Brandbomben brennen) · hatsand; tu: arg .2 (Misstrauen dazu oder weg) · lastab (legt ab, was er trägt) · heil n · fundgranaten n.
   WAFFE mit stoss: Ein Druck gibt so viele Schuss nacheinander. */
Object.assign(WAFFE, {
  mp38: { n: 'Maschinenpistole 38', mag: 32, takt: .11, stoss: 4, laden: 2, streu: [.3, .055], ruhig: .55, weite: 470, laut: 640, w: 1, ton: 'pistole' }, // 32 Schuss im Stangenmagazin
  bren: { n: 'Bren-MG', takt: .12, salve: [4, 7], pause: 1.3, mag: 30, laden: 3, ziel: .5, streu: .08, weite: 740, laut: 780, w: 2, ton: 'lewis', lang: 1 }, flinte: { n: 'Vogelflinte', takt: 2.6, ziel: .9, streu: .16, weite: 240, laut: 620, w: 1, ton: 'gewehr', lang: 1 },
  k98: { n: 'Karabiner 98k', mag: 5, takt: 1.1, laden: 2.1, ziel: .8, streu: [.26, .02], fstreu: .12, ruhig: 1, weite: 720, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  p38: { n: 'Pistole', mag: 8, takt: .3, laden: 1.5, streu: [.3, .03], ruhig: .9, weite: 480, laut: 560, w: 2, ton: 'pistole' },
  fn30: { n: 'FN-Maschinengewehr', takt: .1, salve: [5, 8], pause: 1.5, mag: 20, laden: 3.4, ziel: .6, streu: .1, weite: 760, laut: 800, w: 2, ton: 'lewis', lang: 1 }, // 20 Schuss im Kasten
});
function geraetNeu(S) { const D = S.D; if (D.ladung) S.gt = { am: [], teile: {}, zu: null, n: {} }; if (D.sand) S.eb = { l: [], gut: 0, weg: 0 }; if (D.ruf) { S.arg = 0; S.rufe_ = 0; } }
const ladZiel = (S, id) => S.D.ladung.ziele.find(z => z.id === id), offen_ = (S, q) => !q.wenn || q.wenn.split(' & ').every(c => wahrheit(S, c)), bei_ = (S, q, r = 40) => Math.hypot(q.x - S.held.x, q.y - S.held.y) < (q.r || r);
function geraetArbeit(S) {
  const h = S.held; if (h.zielt) return;
  if (S.gt) { const G = S.gt, L = S.D.ladung, t = h.traegt; if (G.zu) return;
    if (t?.lad) { const z = L.ziele.find(z => S.getan[z.id] === undefined && z.art === t.lad && (G.teile[z.id] || 0) < z.n && bei_(S, z) && offen_(S, z)); return z && { id: 'an_' + z.id, x: z.x, y: z.y, dauer: 1.5, takt: .5, laut: 60, knopf: 'ANSETZEN', b: 'heben', nach(S) { G.teile[z.id] = (G.teile[z.id] || 0) + 1; S.held.traegt = null; fx(S, 'eisen', z.x, z.y); regie(S, 'setztan'); } }; }
    const voll = L.ziele.find(z => S.getan[z.id] === undefined && (G.teile[z.id] || 0) >= z.n && bei_(S, z)); if (voll) return { id: 'zu_' + voll.id, x: voll.x, y: voll.y, dauer: .8, takt: .3, laut: 0, knopf: 'ZÜNDER ZIEHEN', b: 'messer', nach(S) { zuende(S, voll); } };
    const kl = L.ziele.find(z => z.klopf && !S.w['klopf_' + z.id] && S.getan[z.id] === undefined && !G.teile[z.id] && bei_(S, z) && offen_(S, z)); if (kl) return { id: 'kl_' + kl.id, x: kl.x, y: kl.y, dauer: .7, takt: .22, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', nach(S) { S.w['klopf_' + kl.id] = 1; fx(S, kl.blech ? 'blech' : 'eisen', kl.x, kl.y); S.tipps.push(kl.klopf); regie(S, 'klopft'); } };
    const am = G.am.findIndex(q => bei_(S, q, 34)); if (am >= 0) { const q = G.am[am]; return { id: 'am', x: q.x, y: q.y, dauer: .5, takt: .3, laut: 20, knopf: 'AUFHEBEN', b: 'heben', nach(S) { G.am.splice(am, 1); S.held.traegt = { lad: q.art, schwer: q.art === 'gross' ? 1 : 0 }; } }; }
    const k = L.kisten.find(q => (G.n[q.id] || 0) < q.n && bei_(S, q) && offen_(S, q)); if (k) return { id: 'ki_' + k.id, x: k.x, y: k.y, dauer: .8, takt: .3, laut: 30, knopf: 'LADUNG', b: 'heben', nach(S) { G.n[k.id] = (G.n[k.id] || 0) + 1; S.held.traegt = { lad: k.art, schwer: k.art === 'gross' ? 1 : 0 }; regie(S, 'nimmt'); } }; }
  if (S.eb) { const D = S.D.sand; if (h.traegt?.sand) { const b = S.eb.l.find(b => !b.aus && Math.hypot(b.x - h.x, b.y - h.y) < 40); return b && { id: 'sand' + b.i, x: b.x, y: b.y, dauer: .75, takt: .25, laut: 0, knopf: 'SAND DRAUF', b: 'heben', nach(S) { b.aus = S.t; S.eb.gut++; if (--S.held.traegt.sand <= 0) S.held.traegt = null; fx(S, 'loescht', b.x, b.y); regie(S, 'geloescht'); } }; }
    const e = !h.traegt && D.eimer.findIndex(([x, y]) => Math.hypot(x - h.x, y - h.y) < 40); if (e !== false && e >= 0) return { id: 'eimer' + e, x: D.eimer[e][0], y: D.eimer[e][1], dauer: .5, takt: .25, laut: 0, knopf: 'SANDEIMER', b: 'heben', nach(S) { S.held.traegt = { sand: D.voll || 2 }; } }; }
}
/* Er legt die Last ab, statt sie zu verlieren */
function lastAb(S) { const h = S.held, t = h.traegt; if (!(h.zielt || h.liegt)) return; if (t.holz) return holzAb(S); if (t.lad) S.gt.am.push({ x: h.x + Math.cos(h.a) * 12, y: h.y + Math.sin(h.a) * 12, art: t.lad }); fx(S, 'eisen', h.x, h.y); h.traegt = null; }
function zuende(S, z) { S.gt.zu = { id: z.id, t: S.D.ladung.lunte, n: 99 }; fx(S, 'lunte40', z.x, z.y); regie(S, 'zuendet'); }
function geraetTick(S, E, dt) {
  const G = S.gt, h = S.held; if (h.stoss > 0 && h.takt <= 0) { if (h.mag > 0 && h.zielt !== undefined) { const W = WAFFE[h.waffe], q = zielpunkt(S, h, h.a); h.stoss--; h.mag--; h.takt = W.takt; feuer(S, h, h.waffe, winkel(q.a + zuf2(S) * h.streu * 1.25), q.x, q.y, q.z); if (!h.mag) { h.stoss = 0; if (h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } } else h.stoss = 0; }
  if (G?.zu) { const Z = G.zu; Z.t -= dt; const n = Math.ceil(Z.t); if (n < Z.n) { Z.n = n; fx(S, 'zuender', h.x, h.y, { n }); } if (Z.t <= 0) { G.zu = null; sprengt(S, ladZiel(S, Z.id)); } }
  if (S.eb) for (const b of S.eb.l) { if (b.aus) continue; b.t += dt; const l = S.lichter.find(q => q.stab === b.i); if (l) l.k0 = Math.min(.95, b.t * 1.2); if (b.t > S.D.sand.brenn) { b.aus = S.t; b.durch = 1; S.eb.weg++; if (l) l.weg = 1; if (b.haus >= 0) brennt(S, b.haus); regie(S, 'verbrannt'); } }
  if (S.eb) for (const l of S.lichter) if (l.stab !== undefined && S.eb.l[l.stab].aus) l.weg = 1;
  if (S.D.ruf) { S.duckt = Math.max(0, (S.duckt || 0) - dt); S.arg = Math.max(0, S.arg - dt * .011); if (E.ruf && (!S.D.ruf.wenn || S.D.ruf.wenn.split(' & ').every(q => wahrheit(S, q))) && S.t - (S.rufZ ?? -9) > 1.6) ruft(S); }
  if (S.neigt?.length && !S.lied) neigtTick(S, dt);
}
function sprengt(S, z) {
  const R = z.reich || S.D.ladung.reich, zz = S.karte.z(z.x, z.y) + 14, h = S.held; S.getan[z.id] = S.t; S.gt.teile[z.id] = 0; S.taub = 3; blitz(S, z.x, z.y, zz + 40, 1.7, 700, .5); fx(S, 'knall', z.x, z.y, { gross: 1 }); fx(S, 'stuerz', z.x, z.y, { b: 60, h: 60 });
  if (z.loch) hebe(S, z.loch.length > 5 ? z.loch : [...z.loch, z.blech ? 0 : 1, STOFF.schutt], 1);
  for (const m of S.leute) { if (!da(m) || m.fried) continue; const d = Math.hypot(m.x - z.x, m.y - z.y); if (d > R) continue; if (m.kam) { m.druck = 1; continue; } const frei = S.karte.frei(z.x + (m.x - z.x) / d * 26, z.y + (m.y - z.y) / d * 26, zz + 6, m.x, m.y, boden(S, m) + m.hoch * .6, 6); if (d > R * .3 && !frei) { m.druck = 1; continue; } const s = d < R * .5 ? 3 : m.lage === 'liegt' ? 1 : 2; if (m === h) { h.schon = 0; treffer(S, h, s, { a: Math.atan2(m.y - z.y, m.x - z.x), x: z.x, y: z.y }); regie(S, 'zunah'); } else treffer(S, m, s + 2, { a: Math.atan2(m.y - z.y, m.x - z.x), x: z.x, y: z.y }); }
  regie(S, 'gesprengt');
}
function stab(S, x, y, haus) { const i = S.eb.l.length; S.eb.l.push({ i, x, y, haus, t: 0, aus: 0 }); S.lichter.push({ art: 'lampe', stab: i, x, y, z: 26, k: 0, k0: .05, r: 210, fl: 1, t: 0 }); fx(S, 'stab', x, y); }
function ruft(S) {
  const R = S.D.ruf, h = S.held; S.rufZ = S.t; S.rufe_++; S.duckt = 6; for (const m of S.leute) if (m.volk && da(m) && abst(m, h) < R.r) { if (!(m.unten > S.t) && S.fl?.an && S.fl.l < 100) S.gewarnt_ = (S.gewarnt_ || 0) + 1; lagUnten(S, m, 6.4 + zuf(S)); } const w = R.worte[S.rufe_ % R.worte.length]; S.rufe.push({ wer: 'held', t: w, zeit: S.t, d: 1.6, wichtig: 1 }); fx(S, 'ruf', h.x, h.y); if (R.pfiff) S.pfiff_ = S.t; else laerm(S, h.x, h.y, R.r * .6, h, 'schritt');
  const o = S.leute.filter(m => R.fremd.includes(m.trupp) && da(m) && abst(m, h) < R.r); if (o.length) { S.arg = Math.min(1, S.arg + R.arg * (1 + (o.length - 1) * .2)); S.argWer = o[0].id; regie(S, 'argwohn'); if (S.arg >= 1) S.aus = S.D.fang || 'gefasst'; } regie(S, 'ruft');
}
function neigtTick(S, dt) { const h = S.held; for (const q of S.neigt) { q.t -= dt; if (q.t > 0) { if ((q.k = (q.k || 0) - dt) <= 0) { q.k = .35; fx(S, 'riesel', misch(q.r[0], q.r[2], zuf(S)), misch(q.r[1], q.r[3], zuf(S))); } continue; } const [a, b, c, d] = q.r, drin = m => m.x > a - 6 && m.x < c + 6 && m.y > b - 6 && m.y < d + 6, wen = S.leute.filter(m => !m.fort && !m.tot && drin(m)); hebe(S, [a, b, c, d, q.h, 1, STOFF.schutt], 1); fx(S, 'stuerz', (a + c) / 2, (b + d) / 2, { b: c - a, h: d - b }); for (const m of wen) { heraus_(S, m); if (m === h) treffer(S, h, 1, { a: 0, x: m.x, y: m.y }); } } S.neigt = S.neigt.filter(q => q.t > 0); }
/* Leute auf der Landstraße: trupps mit volk: 1, dazu strasse { graben: [x, …] } und ruf. Sie gehen mit v0 nach oben. Wer den Ruf hört, läuft in den nächsten Graben und legt sich hin; wer stehen bleibt, wenn die Garbe kommt, bleibt liegen. Gezeigt wird nur, dass er nicht mehr aufsteht. Kinder trifft es nie. */
const lagUnten = (S, m, d) => { m.unten = Math.max(m.unten || 0, S.t + d); m.gx ??= S.D.strasse.graben.reduce((b, x) => Math.abs(x - m.x) < Math.abs(b - m.x) ? x : b); };
function volkTick(S, m, dt) {
  const F = S.fl; m.licht = .8; m.sicht = 1; if (m.getr) { m.v = 0; m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 7); return; }
  if (F?.an && F.n !== m.sahn && F.l > -330) { m.sahn = F.n; if (F.n > 1 && zuf(S) < .3 || m.klein) lagUnten(S, m, 5); } /* beim zweiten Mal wissen es manche von selbst */
  if (m.unten > S.t) { const d = m.gx - m.x; if (Math.abs(d) > 7 && Math.abs(d) < 150) { drehe(m, d > 0 ? 0 : Math.PI, dt, 9); bewege(S, m, Math.sign(d) * 118, 0, dt); m.lage = 'steht'; m.hoch += (18 - m.hoch) * Math.min(1, dt * 8); } else { m.v = 0; m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 9); } return; }
  if (m.gx !== undefined) { const d = m.x0 - m.x; if (Math.abs(d) > 8 && (m.zur = (m.zur || 0) + dt) < 5) { m.lage = 'steht'; m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); drehe(m, d > 0 ? -.4 : Math.PI + .4, dt, 6); bewege(S, m, Math.sign(d) * 44, -16, dt); return; } delete m.gx; m.zur = 0; }
  m.lage = 'steht'; m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); m.x0 ??= m.x; const halt = S.leute.some(q => q !== m && !q.fort && q.y < m.y && m.y - q.y < 24 && Math.abs(q.x - m.x) < 15) || m.y < (m.bis ?? 60); if (halt) { m.v = 0; return; } drehe(m, -1.57 + Math.sin(S.t * .7 + m.nr) * .12, dt, 3); bewege(S, m, Math.sin(S.t * .5 + m.nr) * 3, -(m.v0 || 26), dt); if (m.y < 40) m.fort = 1;
}
function volkTrifft(S, m) { if (m.getr || m.klein) return; m.getr = 1; S.volk_ = (S.volk_ || 0) + 1; fx(S, 'faellt', m.x, m.y, { wer: m.id }); regie(S, 'volkwund'); }
/* Ziegenherde: trupps mit ziege: 1, deckt: 1 (wer zwischen dreien geht, fällt nicht auf, siehe inMenge). Mit herde folgt gehen sie um Hannes herum mit, die Schwächeren hinten bei den Leuten. Bleibt er stehen, fressen sie und laufen auseinander; ein Pfiff (ruf mit pfiff: 1) holt sie wieder. Rennt er, erschrecken sie. */
function ziegeTick(S, m, dt) {
  const h = S.held; m.licht = hell(S, m.x, m.y, boden(S, m) + 14); m.sicht = klemm(m.sicht + dt * 3, 0, 1); m.lage = 'steht'; m.hoch = 13; m.i_ ??= S.leute.filter(q => q.ziege && q.nr < m.nr).length; m.glocke = m.i_ % 3 === 0;
  if (m.glocke && (m.gl_ = (m.gl_ ?? zuf(S) * 3) - dt) <= 0) { m.gl_ = (m.v > 6 ? .7 : 2.4) * (.7 + zuf(S)); fx(S, 'glocke', m.x, m.y); }
  const d = abst(m, h), ruht = h.v < 6 && S.hd_ === 'folgt'; m.ruh = ruht ? (m.ruh || 0) + dt : 0; if (S.pfiff_ && S.t - S.pfiff_ < 5) { m.eilt = S.t + 3; m.ruh = 0; }
  if (S.scheu_ > S.t && d < 200) { const a = Math.atan2(m.y - h.y, m.x - h.x) + Math.sin(m.i_ * 2) * .8; drehe(m, a, dt, 8); m.frisst = 0; return void bewege(S, m, Math.cos(a) * 84, Math.sin(a) * 84, dt); }
  let x = m.x, y = m.y, v = 0; if (S.hd_ === 'folgt') { const p = S.gspur || [], L = [h, ...gaeste(S)], w = m.i_ * 2.4, u = L.length > 1 ? m.i_ / Math.max(1, S.leute.filter(q => q.ziege).length - 1) * (L.length - 1) : 0, A = L[u | 0], B = L[Math.min(L.length - 1, (u | 0) + 1)], s = L.length > 1 ? 20 + m.i_ * 5 % 11 : 24 + m.i_ * 7 % 24; x = misch(A.x, B.x, u % 1) + Math.cos(w) * s; y = misch(A.y, B.y, u % 1) + Math.sin(w) * s; const D = Math.hypot(x - m.x, y - m.y); if (D > 110 && p.length > 6) { let b = -1, bw = 1e9; for (let j = p.length - 1; j >= 0; j -= 2) { const w = Math.hypot(p[j][0] - m.x, p[j][1] - m.y); if (w < bw) { bw = w; b = j; } } if (b >= 0 && b < p.length - 5) { const z = p[bw > 40 ? b : b + 4]; x = z[0] + Math.sin(m.i_ * 2) * 7; y = z[1] + Math.cos(m.i_ * 2) * 7; } } const e = Math.hypot(x - m.x, y - m.y); v = e > 14 ? Math.min(m.eilt > S.t ? 112 : D > 70 ? 92 : 74, 22 + e * 1.1) : 0; if (m.ruh > 5) { const w = Math.sin(S.t * .23 + m.i_ * 1.9) * 3 + m.i_; x = m.x + Math.cos(w) * 30; y = m.y + Math.sin(w) * 30; v = m.ruh % 9 < 4 && d < 230 ? 17 : 0; } } else if (S.hd_) { const w = Math.sin(S.t * .19 + m.i_ * 2.3) * 3; x = m.x + Math.cos(w) * 30; y = m.y + Math.sin(w) * 30; v = (S.t + m.i_ * 1.7) % 8 < 3 ? 14 : 0; }
  m.frisst = v < 20 ? 1 : 0; if (v > 0) { const a = Math.atan2(y - m.y, x - m.x), X = m.x, Y = m.y; drehe(m, a, dt, 5); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - X, m.y - Y) < v * dt * .25 && v > 20) { const w = a + (m.i_ % 2 ? 1.3 : -1.3); bewege(S, m, Math.cos(w) * 60, Math.sin(w) * 60, dt); } } else m.v *= Math.max(0, 1 - dt * 8);
}
/* Bedingungen und Anweisungen, die zu diesem Gerät gehören (03-regie.js fragt hier nach) */
const GERAETWENN = {
  herde: (S, r) => S.leute.filter(m => m.ziege && da(m) && abst(m, S.held) < 95).length >= +r[0], imrudel: S => inMenge(S, S.held),
  /* phase id 30 0 15: Seit dem Ereignis id läuft ein Takt von 30 Sekunden, und gerade ist er zwischen 0 und 15 */
  gewarnt: (S, r) => (S.gewarnt_ || 0) >= +r[0], liegen: (S, r) => (S.volk_ || 0) >= +r[0], ueberflogen: (S, r) => (S.fl?.n || 0) >= +r[0] && !(S.fl.an && S.fl.l < 240), kommtan: S => !!S.fl?.an && S.fl.l < -240,
  phase: (S, r) => S.war[r[0]] !== undefined && ((S.t - S.war[r[0]]) % +r[1]) >= +r[2] && ((S.t - S.war[r[0]]) % +r[1]) < +r[3],
  angesetzt: (S, r) => (S.gt.teile[r[0]] || 0) >= +r[1], zuendet: S => !!S.gt.zu, hatladung: S => !!S.held.traegt?.lad, geloescht: (S, r) => S.eb.gut >= +r[0], verbrannt: (S, r) => S.eb.weg >= +r[0], staebe: (S, r) => S.eb.l.filter(b => !b.aus).length >= +r[0], arg: (S, r) => S.arg >= +r[0], gerufen: (S, r) => S.rufe_ >= +r[0], hatsand: S => !!S.held.traegt?.sand,
};
const GERAETTU = {
  herde: (S, r) => { S.hd_ = r[0]; }, scheu: (S, r) => { S.scheu_ = S.t + (+r[0] || 4); },
  helfer: (S, r) => { const z = ladZiel(S, r[0]); S.gt.teile[z.id] = Math.min(z.n, (S.gt.teile[z.id] || 0) + 1); fx(S, 'eisen', z.x, z.y); }, stab: (S, r) => stab(S, +r[0], +r[1], r[2] === undefined ? -1 : +r[2]), arg: (S, r) => { S.arg = klemm(S.arg + +r[0], 0, .97); }, lastab: S => { S.held.traegt = null; }, heil: (S, r) => { S.heil = (S.heil || 0) + (+r[0] || 1); }, fundgranaten: (S, r) => { S.held.granaten = (S.held.granaten || 0) + +r[0]; }, verbandzeug: (S, r) => { S.held.verband = (S.held.verband || 0) + +r[0]; }, waffe: (S, r) => { const h = S.held; h.waffe = r[0]; h.mag = WAFFE[r[0]].mag; h.vorrat = +r[1] || 0; h.laedt = 0; },
};
/* ===== ZU FUSS: Kälte (Cholm, Stalingrad) =====
   kalt { ab, aus, innen, ofen, holz, gabe, brot, mehr, voll }: Wer draußen ist, wird kalt. ab Sekunden dauert es von warm bis starr, wenn man geht. Wer still steht, friert schneller, wer im Schnee liegt, doppelt so schnell. In innen [[x0, y0, x1, y1], …] (Keller, Mauern im Windschatten) geht es halb so schnell. Klamme Hände arbeiten langsam, kalte Füße gehen langsam. Ist die Wärme bei null, kommt der Ausgang aus.
     ofen [{ id, x, y, r, an, wenn }]: Ein Feuer, das an Sekunden brennt und jeden im Umkreis r wärmt. Mit Holz auf dem Arm kann man nachlegen (HEIZEN, mehr Sekunden dazu, höchstens voll).
     holz [{ id, x, y, r, n, dauer, takt, laut, knopf, wenn }]: Hier gibt es n-mal einen Arm voll. Wer Holz trägt, geht langsam. Wer sich hinlegt oder wirft, lässt es fallen, und es bleibt liegen.
     gabe [{ id, x, y, r, max, knopf, wenn }]: Hier kann man eine Portion von dem abgeben, was man bei sich hat (brot).
     Bedingungen: warm .5 (so warm oder wärmer) · kalt .3 (kälter) · brennt_ id · aus_ id · holz (trägt Holz) · brot n (hat noch so viele) · brotunter n · gegeben id n · geheizt id n · geholt id n · licht_ (eine Leuchtkugel brennt).
     Anweisungen: waerme .2 · heiz id Sekunden · brot n (so viele hat er jetzt) · brotab n · mantel .7 (friert ab jetzt so viel langsamer) · holzab.
     Gemeldet (rufe, und als Bedingung war …): klamm, starr, wiederwarm, ofen_<id> (das Feuer ist aus), heizt_<id>, holz_<id>, gabe_<id>.
   schlitten { x, y, a, voll, leer }: Ein Bootsschlitten, den man am Seil hinter sich herzieht (E.egon). Beladen geht es langsam, und die Kufe kratzt. Anweisung: beladen n Wort · schlitten x y. Bedingungen: schlittennah x y r · zieht_ · beladen n. */
Object.assign(WAFFE, {
  ppsch: { n: 'PPSch-41', mag: 71, takt: .075, stoss: 5, salve: [4, 8], pause: 1.2, ziel: .45, laden: 3.2, streu: .13, weite: 420, laut: 660, w: 1, ton: 'lewis', lang: 1 }, // 71 Schuss in der Trommel, 900 in der Minute
  mosin: { n: 'Mosin-Nagant', mag: 5, takt: 1.5, laden: 2.4, ziel: .8, streu: .12, fstreu: .12, ruhig: 1, weite: 720, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  tt33: { n: 'Tokarew', mag: 8, takt: .45, ziel: .6, laden: 1.6, streu: .16, weite: 340, laut: 540, w: 1, ton: 'pistole' },
});
const istKalt = S => S.ka ? 1 - S.ka.w : 0, OFEN_K = .46;
function kaltNeu(S) {
  const D = S.D; if (D.kalt) { const o = {}; S.ka = { w: 1, f: 1, min: 1, o, n: {}, g: {}, h: {}, am: [], brot: D.kalt.brot || 0 }; for (const q of D.kalt.ofen || []) { o[q.id] = q.an || 0; S.lichter.push({ art: 'lampe', ofen: q.id, x: q.x, y: q.y, z: S.karte.z(q.x, q.y) + 14, k: 0, k0: OFEN_K, r: q.licht || 150, fl: 1, t: 0, aus: q.an ? 0 : 1 }); } }
  if (D.schlitten) S.sl = { x: D.schlitten.x, y: D.schlitten.y, a: D.schlitten.a || 0, an: 0, last: 0, was: '', v: 0, l: 0 };
}
const imKeller = (S, m) => (S.D.kalt?.innen || []).some(([a, b, c, d]) => m.x > a && m.x < c && m.y > b && m.y < d);
function kaltTick(S, dt) {
  if (S.sl) schlittenTick(S, dt); const k = S.ka, h = S.held, D = S.D.kalt; if (!k || h.tot) return;
  for (const q of D.ofen || []) if (k.o[q.id] > 0 && !q.immer) { k.o[q.id] = Math.max(0, k.o[q.id] - dt); const l = S.lichter.find(l => l.ofen === q.id), u = k.o[q.id]; if (l) { l.k0 = OFEN_K * Math.min(1, .35 + u / 60); l.aus = u ? 0 : 1; } if (!u) { regie(S, 'ofen_' + q.id); fx(S, 'kaltofen', q.x, q.y); } }
  const b = (D.ofen || []).find(q => k.o[q.id] > 0 && Math.hypot(q.x - h.x, q.y - h.y) < q.r); k.bei = b?.id || ''; k.innen = imKeller(S, h) ? 1 : 0; const vor = k.w;
  if (b) k.w = Math.min(1, k.w + dt / (D.auf || 10)); else k.w = Math.max(0, k.w - dt / D.ab * k.f * (k.innen ? .45 : 1) * (h.liegt ? 2 : h.v < 6 && !S.tut ? 1.35 : 1));
  k.min = Math.min(k.min, k.w); if (k.w < .5 && vor >= .5 && !k.k) { k.k = 1; regie(S, 'klamm'); } if (k.w < .24 && vor >= .24 && k.k < 2) { k.k = 2; regie(S, 'starr'); } if (k.k && k.w > .92) { k.k = 0; regie(S, 'wiederwarm'); }
  if (k.w <= 0) { S.aus = D.aus; S.tut = ''; }
}
/* Was die Kälte mit Händen und Füßen macht */
const klammeHand = S => S.ka ? .42 + .58 * Math.min(1, S.ka.w * 1.7) : 1, kalterFuss = S => S.ka ? .62 + .38 * Math.min(1, S.ka.w * 2.2) : 1;
/* Holz nehmen, nachlegen, Brot geben: Arbeit, die sich aus der Lage ergibt */
function kaltArbeit(S) {
  const k = S.ka, D = S.D.kalt, h = S.held; if (!k) return null; const t = h.traegt?.holz;
  if (t) { const q = (D.ofen || []).find(q => !q.immer && Math.hypot(q.x - h.x, q.y - h.y) < (q.nah || 46) && offen_(S, q)); if (q) return { id: 'of_' + q.id, x: q.x, y: q.y, dauer: 1.6, takt: .5, laut: 0, knopf: 'HEIZEN', b: 'feuer', nach(S) { k.o[q.id] = Math.min(D.voll || 260, k.o[q.id] + (D.mehr || 130)); k.h[q.id] = (k.h[q.id] || 0) + 1; h.traegt = null; const l = S.lichter.find(l => l.ofen === q.id); if (l) { l.aus = 0; l.k0 = OFEN_K; } fx(S, 'heizt', q.x, q.y); regie(S, 'heizt_' + q.id); } }; }
  if (!h.traegt) { const i = k.am.findIndex(q => Math.hypot(q.x - h.x, q.y - h.y) < 30); if (i >= 0) { const q = k.am[i]; return { id: 'am_', x: q.x, y: q.y, dauer: .5, takt: .4, laut: 0, knopf: 'HOLZ NEHMEN', b: 'heben', nach() { k.am.splice(i, 1); h.traegt = { holz: 1 }; h.liegt = 0; fx(S, 'holz', q.x, q.y); } }; }
    const q = (D.holz || []).find(q => (k.n[q.id] || 0) < (q.n || 1) && Math.hypot(q.x - h.x, q.y - h.y) < (q.r || 36) && offen_(S, q)); if (q) return { id: 'ho_' + q.id, x: q.x, y: q.y, dauer: q.dauer || 3, takt: q.takt || 1, laut: q.laut || 0, knopf: q.knopf || 'HOLZ', b: q.b || 'heben', nach() { k.n[q.id] = (k.n[q.id] || 0) + 1; h.traegt = { holz: 1 }; h.liegt = 0; if (q.merk) S.w[q.merk] = 1; fx(S, 'holz', q.x, q.y); regie(S, 'holz_' + q.id); } }; }
  if (k.brot > 0) { const q = (D.gabe || []).find(q => (k.g[q.id] || 0) < (q.max || 1) && Math.hypot(q.x - h.x, q.y - h.y) < (q.r || 38) && offen_(S, q)); if (q) return { id: 'ga_' + q.id, x: q.x, y: q.y, dauer: 1.2, takt: .9, laut: 0, knopf: q.knopf || 'BROT GEBEN', b: 'brot', nach() { k.brot--; k.g[q.id] = (k.g[q.id] || 0) + 1; if (q.merk) S.w[q.merk] = 1; fx(S, 'fund', q.x, q.y); regie(S, 'gabe_' + q.id); } }; }
  return null;
}
function holzAb(S) { const h = S.held; if (!h.traegt?.holz) return; S.ka.am.push({ x: klemm(h.x + Math.cos(h.a) * 14, 14, S.karte.w - 14), y: klemm(h.y + Math.sin(h.a) * 14, 14, S.karte.h - 14) }); if (S.karte.fest(S.ka.am.at(-1).x, S.ka.am.at(-1).y)) Object.assign(S.ka.am.at(-1), { x: h.x, y: h.y }); fx(S, 'holz', h.x, h.y); h.traegt = null; laerm(S, h.x, h.y, 90, h, 'stein_'); }
/* Der Bootsschlitten: ein Seil, vierundvierzig Punkte lang, und eine Kufe, die kratzt */
const SEIL_ = 44;
function schlittenRuf(S) { const s = S.sl, h = S.held; if (s.an) { s.an = 0; fx(S, 'kleid', s.x, s.y); return; } if (Math.hypot(s.x - h.x, s.y - h.y) < 66 && !h.traegt) { s.an = 1; h.zielt = 0; fx(S, 'kleid', s.x, s.y); regie(S, 'zieht'); } }
function schlittenTick(S, dt) {
  const s = S.sl, h = S.held; s.v *= Math.max(0, 1 - dt * 5); if (!s.an) return; if (h.zielt) { s.an = 0; return; } const d = Math.hypot(h.x - s.x, h.y - s.y); if (d <= SEIL_) return;
  const u = (d - SEIL_) / d, X = s.x + (h.x - s.x) * u, Y = s.y + (h.y - s.y) * u; s.v = Math.hypot(X - s.x, Y - s.y) / Math.max(dt, .001); s.l += Math.hypot(X - s.x, Y - s.y); s.x = X; s.y = Y; drehe(s, Math.atan2(h.y - s.y, h.x - s.x), dt, 6);
  if (s.l > 46) { s.l = 0; fx(S, 'kufe', s.x, s.y, { n: s.last }); laerm(S, s.x, s.y, s.last ? h.liegt ? 78 : 118 : 56, h, 'kufe'); }
}
Object.assign(GERAETWENN, {
  licht_: S => !!leuchtet(S), warm: (S, r) => S.ka.w >= +r[0], kalt: (S, r) => S.ka.w < +r[0], brennt_: (S, r) => S.ka.o[r[0]] > 0, aus_: (S, r) => !(S.ka.o[r[0]] > 0), holz: S => !!S.held.traegt?.holz, brot: (S, r) => S.ka.brot >= +r[0], brotunter: (S, r) => S.ka.brot < +r[0], gegeben: (S, r) => (S.ka.g[r[0]] || 0) >= +(r[1] || 1), geheizt: (S, r) => (S.ka.h[r[0]] || 0) >= +(r[1] || 1), geholt: (S, r) => (S.ka.n[r[0]] || 0) >= +(r[1] || 1),
  schlittennah: (S, r) => Math.hypot(S.sl.x - r[0], S.sl.y - r[1]) < +r[2], zieht_: S => !!S.sl.an, beladen: (S, r) => S.sl.last >= +r[0],
});
Object.assign(GERAETTU, {
  waerme: (S, r) => { S.ka.w = klemm(S.ka.w + +r[0], .02, 1); }, heiz: (S, r) => { S.ka.o[r[0]] = +r[1]; const l = S.lichter.find(l => l.ofen === r[0]); if (l) l.aus = +r[1] ? 0 : 1; }, brot: (S, r) => { S.ka.brot = +r[0]; }, brotab: (S, r) => { S.ka.brot = Math.max(0, S.ka.brot - r[0]); }, mantel: (S, r) => { S.ka.f = +r[0]; }, holzab: S => { if (S.held.traegt?.holz) S.held.traegt = null; },
  beladen: (S, r) => { S.sl.last = +r[0]; S.sl.was = r.slice(1).join(' '); }, schlitten: (S, r) => { S.sl.x = +r[0]; S.sl.y = +r[1]; },
});
/* ===== ZU FUSS: Das Landefeld (seit 1942) =====
   Nachts ein Feld für ein einziges kleines Flugzeug herrichten. Ohne Browser lauffähig; das Bild steht in 19-mondbild.js.
     feld { x (Mitte der Bahn), enden [y unten, y oben], y0, y1 (dazwischen muss die Bahn frei sein), s (Punkte je Schritt), weit [von, bis] und quer [von, bis] in Schritten, helfer [Kamerad für Lampe B, für Lampe C],
       ruft (Buchstabe vom Boden als '.-..'), antwort (der des Flugzeugs), warte (so lange wartet der Pilot am Boden), mieten [[x, y], …] (dort wartet man im Schatten), koffer (so viele kommen heraus) }
   Der Wind (S.lf.w = 1 weht nach unten, -1 nach oben) steht in keiner Anzeige: Rauch und Gras zeigen ihn. Gelandet wird gegen den Wind. Lampe A steht dort, wo die Räder aufsetzen, B am anderen Ende, C rechts davon, vom Flugzeug aus gesehen; ein L, das auf dem Kopf steht.
   Falsch herum: Er setzt mit Rückenwind spät auf und rollt weit. C auf der falschen Seite: Er wendet dorthin, wo es weich ist, und steckt fest, bis jemand schiebt.
   Kühe: trupps mit kuh: 1. Die erste ist die Leitkuh mit der Glocke, die anderen gehen ihr nach. Arbeit am Strick: nehmen und loslassen. Über die Radspuren getrieben, treten sie sie aus.
     wann: kuehefrei · amstrick · beimiete · flug Phase · amboden n · a_unten · truppnah trupp r · getreten n (Teil der Spuren, 0 bis 1) · a_oben · gesteckt a|b|c · nichts_ (keine Lampe steht) · rueckenwind · falscheseite · imfeld
     tu:   feldziel miete|a|b|leiter|heck Text · leute miete|leiter|heck|aus|x,y Namen (Kameraden gehen dorthin; aus: sie steigen aus dem Flugzeug) · motor 1|2 · morse an|aus · lampenaus · startet · dreht (er fliegt heim)
   Meldet: lampe_a, lampe_b, lampe_c, gras, gesendet, vertippt, antwort, lampen, gelandet, fest, frei, steht, geladen, gestartet, strick, strickab, reisst. */
const LETTER41 = { '.-..': 'L', '-..': 'D', '-.-': 'K' };
function feldNeu(S) { const D = S.D.feld; if (!D) return; S.lf = { w: D.wind || (zuf(S) < .5 ? 1 : -1), a: null, b: null, c: null, dir: 0, n: 0, richtig: 1, morse: 0, m: '', mt: 0, blink: 0, sag: null, an: 0, motor: 0, mott: 0, flug: null, uhr: 0, spur: [], laden: null, gras: [] }; S.kuh_ = 0; }
const schritt_ = (S, x, y) => { const L = S.lf, D = S.D.feld; return L.b ? Math.abs(x - L.b[0]) / D.s : L.a ? (y - L.a[1]) * L.dir / D.s : 0; };
const rechts_ = S => -S.lf.dir; // wer nach oben fliegt, hat rechts, wo x wächst
const leiter_ = S => { const f = S.lf.flug, c = Math.cos(f.a), s = Math.sin(f.a); return [f.x - c * 30 + s * 26, f.y - s * 30 - c * 26]; }; // links am Rumpf, hinter der Fläche
const heck_ = S => { const f = S.lf.flug; return [f.x - Math.cos(f.a) * 92, f.y - Math.sin(f.a) * 92]; };
function feldLicht(S) { for (const q of [S.lf.a, S.lf.b, S.lf.c]) S.lichter.push({ art: 'lampe', feld: 1, x: q[0], y: q[1], z: 16, k: 0, k0: .5, r: 120, t: 0 }); S.lf.an = 1; }
const kuehe_ = S => S.leute.filter(m => m.kuh && !m.fort);
/* Was seine Hände auf dem Feld tun können */
function feldArbeit(S) {
  const L = S.lf, D = S.D.feld, h = S.held, nah = (x, y, r) => Math.hypot(h.x - x, h.y - y) < r, o = (id, knopf, x, y, dauer, nach, r = {}) => ({ id: 'lf_' + id, x, y, dauer, takt: .5, laut: 0, knopf, b: 'heben', nach, ...r }), f = L.flug;
  if (f?.ph === 'steht') { const [x, y] = leiter_(S), z = L.laden?.[0]; return z && nah(x, y, 50) ? o('laden', z[1], f.x, f.y, z[2], () => { L.laden.shift(); if (z[0]) S.w[z[0]] = 1; if (z[3]) { const m = S.kam?.find(q => q.id === z[3]) || S.leute.find(q => q.id === z[3]); if (m) { m.fort = 1; L.drin = (L.drin || 0) + 1; } } fx(S, 'leiter43', x, y); if (!L.laden.length) regie(S, z[4] || 'geladen'); }, { laut: 40 }) : null; }
  if (f?.ph === 'fest') { const [x, y] = heck_(S); return nah(x, y, 60) ? o('schub', 'SCHIEBEN', f.x, f.y, 4.6, () => { f.ph = 'rollt'; f.i = 0; regie(S, 'frei'); }, { takt: .8, laut: 140 }) : null; }
  if (L.antwort && !L.an && nah(...L.a, 64)) return o('an', 'LAMPEN AN', ...L.a, .5, () => { feldLicht(S); fx(S, 'schalter', h.x, h.y); regie(S, 'lampen'); });
  const k = kuehe_(S)[0]; if (k && S.kuh_ === 'folgt' && !f && imWeide_(S, h.x, h.y) || k && S.kuh_ === 'folgt' && f) return o('ab', 'LOSLASSEN', k.x, k.y, .5, () => { S.kuh_ = 0; for (const m of kuehe_(S)) m.posten = [m.x, m.y]; regie(S, 'strickab'); }, { b: 'heben' });
  if (k && S.kuh_ !== 'folgt' && nah(k.x, k.y, 46) && !(f && f.ph !== 'weg') && (!imWeide_(S, k.x, k.y) || f?.ph === 'weg')) return o('strick', 'AN DEN STRICK', k.x, k.y, .9, () => { S.kuh_ = 'folgt'; regie(S, 'strick'); });
  if (f || L.motor || !S.w.feld_) return null;
  if (!L.a) { const i = D.enden.findIndex(y => nah(D.x, y, 44)); if (i >= 0) return o('a', 'LAMPE A HIER', D.x, D.enden[i], 1.2, () => { L.a = [D.x, D.enden[i]]; L.ende = i; L.dir = i ? 1 : -1; fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_a'); }); }
  else if (nah(...L.a, 34)) return o('neu', L.b ? 'ALLES NEU' : 'AUFNEHMEN', ...L.a, .8, () => { L.a = L.b = L.c = null; L.dir = 0; regie(S, 'neu'); });
  else if (!L.b) { const n = schritt_(S, h.x, h.y); if (Math.abs(h.x - D.x) < 60 && n >= D.weit[0] && n <= D.weit[1]) return o('b', 'LAMPE B HIER', h.x, h.y + L.dir * 9, 1, () => { L.b = [Math.round(misch(h.x, D.x, .6)), Math.round(h.y)]; L.n = Math.round(n); schick_(S, D.helfer[0], L.b); fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_b'); }); }
  else if (!L.c) { const n = schritt_(S, h.x, h.y); if (Math.abs(h.y - L.b[1]) < 70 && n >= D.quer[0] && n <= D.quer[1]) return o('c', 'LAMPE C HIER', h.x, h.y + 9, 1, () => { L.c = [Math.round(h.x), L.b[1]]; L.seite = Math.sign(h.x - L.b[0]); L.richtig = L.seite === rechts_(S) ? 1 : 0; schick_(S, D.helfer[1], L.c); fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_c'); }); }
  if (!L.c && imFeld_(S, h.x, h.y)) return o('gras', 'GRAS WERFEN', h.x, h.y - 10, .5, () => { fx(S, 'gras43', h.x, h.y, { a: L.w }); regie(S, 'gras'); });
  return null;
}
const schick_ = (S, id, [x, y]) => { const m = S.kam?.find(q => q.id === id); if (m) { m.fort = 0; m.px = x + 12; m.py = y; } };
const imFeld_ = (S, x, y) => { const D = S.D.feld; return Math.abs(x - D.x) < 400 && y > D.y0 && y < D.y1; }, imWeide_ = (S, x, y) => { const [a, b, c, d] = S.D.feld.weide; return x > a && x < c && y > b && y < d; };
/* Ein Strom von kurz und lang. Passt das Ende zum verabredeten Buchstaben, antwortet er */
function feldMorse(S, E) {
  const L = S.lf, D = S.D.feld, h = S.held; if (!L.morse) return; for (const [k, z] of [['kurz', '.'], ['lang', '-']]) if (E[k] && L.mt < 90) { E[k] = 0; L.m += z; L.mt = 1.7; L.blink = z === '.' ? .16 : .48; fx(S, 'blink43', h.x, h.y, { lang: z === '-' }); S.lichter.push({ art: 'blitz', x: h.x, y: h.y, z: 24, k: .5, k0: .5, r: 130, t: 0, dauer: L.blink }); }
  if (!L.m) return; if (L.m === D.ruft) { L.m = ''; L.gesendet = (L.gesendet || 0) + 1; regie(S, 'gesendet'); if (L.motor === 2) { L.morse = 0; L.antwort_ = S.t + 1.6; } return; } if (!D.ruft.startsWith(L.m)) { L.m = ''; L.falsch = S.t; regie(S, 'vertippt'); }
}
function feldTick(S, E, dt) {
  const L = S.lf, D = S.D.feld, h = S.held, f = L.flug; L.mt = Math.max(0, L.mt - dt); if (L.m && !L.mt) { L.m = ''; L.falsch = S.t; } L.blink = Math.max(0, L.blink - dt); feldMorse(S, E); if (L.motor) L.mott += dt;
  if (L.antwort_ && S.t > L.antwort_) { L.antwort_ = 0; L.antwort = S.t; fx(S, 'blink43', h.x, h.y, { d: 1 }); regie(S, 'antwort'); }
  if (!f) { if (L.an && !L.heim && S.t - L.ant > 3.5) { const y = L.a[1] - L.dir * 1500; L.flug = { ph: 'anflug', x: L.a[0] + 40 * rechts_(S), y, a: L.dir * Math.PI / 2, h: 300, v: 210, t: 0, i: 0 }; } else if (L.an) L.ant ??= S.t; return; }
  f.t += dt; const wind = L.dir === -L.w, x0 = L.a[0] + 40 * L.seite, S2 = 150 * L.seite, auf = L.a[1] + L.dir * (wind ? 130 : 640), dreh = L.b[1] + L.dir * (wind ? -20 : 120), geh = (v, a = f.a) => { f.v = v; f.a = a; f.x += Math.cos(a) * v * dt; f.y += Math.sin(a) * v * dt; if (f.h < 1) { const l = L.spur.at(-1); if (!l || Math.hypot(l[0] - f.x, l[1] - f.y) > 18) L.spur.push([Math.round(f.x), Math.round(f.y), +f.a.toFixed(2), 0]); } }, weit = y => (y - f.y) * L.dir;
  /* Wer vor dem Flugzeug steht, springt zur Seite */
  if (f.h < 12 && ['anflug', 'aus', 'wende', 'rollt', 'kehre', 'start'].includes(f.ph)) for (const m of [h, ...S.leute.filter(m => m.gast && !m.fort)]) { const dx = m.x - f.x, dy = m.y - f.y, u = dx * Math.cos(f.a) + dy * Math.sin(f.a), v = dy * Math.cos(f.a) - dx * Math.sin(f.a); if (u > -20 && u < 150 && Math.abs(v) < 60) { const s = (v < 0 ? -1 : 1) * 170 * dt; bewege(S, m, -Math.sin(f.a) * s / dt, Math.cos(f.a) * s / dt, dt); if (m === h) regie(S, 'beiseite'); } }
  if (f.ph === 'anflug') { const r = weit(auf); f.h = Math.max(0, Math.min(300, r * .24)); geh(misch(170, 214, klemm(r / 900, 0, 1))); if (r <= 0) { f.ph = 'aus'; f.h = 0; fx(S, 'aufsetz43', f.x, f.y); regie(S, 'gelandet'); } }
  else if (f.ph === 'aus') { const r = weit(dreh); geh(Math.max(46, Math.min(170, 40 + r * (wind ? .16 : .2)))); if (r <= 0) { f.ph = 'wende'; f.wa = f.a; f.s = 0; } }
  else if (f.ph === 'wende' || f.ph === 'kehre') { const s = f.ph === 'wende' ? L.seite * L.dir * -1 : L.seite * L.dir * -1; f.s += dt * 46 / 72; geh(46, f.wa + s * Math.min(Math.PI, f.s)); if (f.ph === 'wende' && !L.richtig && f.s > 1.5 && !f.los) { f.los = 1; f.ph = 'fest'; f.v = 0; fx(S, 'fest43', f.x, f.y); regie(S, 'fest'); } else if (f.s >= Math.PI) { f.v = 0; f.a = f.wa + s * Math.PI; if (f.ph === 'wende') { f.ph = 'rollt'; f.i = 1; } else { f.ph = 'steht'; f.v = 0; L.uhr = 0; L.laden = Array.from({ length: D.koffer }, (_, i) => ['', 'KOFFER RAUS', 1.3, '', i === D.koffer - 1 ? 'entladen' : '']); regie(S, 'steht'); } } }
  else if (f.ph === 'rollt') { if (!f.i) { f.ph = 'wende'; return; } const r = (f.y - (L.a[1] + L.dir * 150)) * L.dir; geh(Math.min(150, 50 + r * .3)); if (r <= 0) { f.ph = 'kehre'; f.wa = f.a; f.s = 0; } }
  else if (f.ph === 'start') { f.v = Math.min(230, f.v + dt * 62); const v = f.v; geh(v); if (v > 190) f.h += dt * 60; if (f.y < -260 || f.y > S.karte.h + 260) { f.ph = 'weg'; L.motor = 0; regie(S, 'gestartet'); } }
  if (['aus', 'wende', 'rollt', 'kehre', 'steht', 'fest'].includes(f.ph)) L.uhr += dt; if (f.ph === 'steht' && L.uhr > D.warte && !L.eile) { L.eile = 1; regie(S, 'eile'); }
  if (L.spur.length && f.ph === 'weg') for (const m of kuehe_(S)) if (m.v > 4) for (const q of L.spur) if (!q[3] && Math.abs(q[0] - m.x) < 54 && Math.abs(q[1] - m.y) < 42) q[3] = 1;
}
const feldstart_ = S => { const f = S.lf.flug; if (f && f.ph === 'steht') { f.ph = 'start'; f.v = 20; S.lf.laden = null; S.tut = ''; } };
/* Kühe: die Leitkuh am Strick, die anderen im Gänsemarsch. Allein grasen sie */
function kuhTick(S, m, dt) {
  const h = S.held, l = kuehe_(S), i = l.indexOf(m), vor = i ? l[i - 1] : h; m.licht = hell(S, m.x, m.y, boden(S, m) + 20); m.sicht = klemm(m.sicht + dt * 3, 0, 1); m.lage = 'steht'; m.hoch = 20; let v = 0, x = m.x, y = m.y;
  if (S.kuh_ === 'folgt') { const d = abst(m, vor), soll = i ? 62 : 44; if (d > soll) { v = Math.min(i ? 74 : 60, 14 + (d - soll) * 1.5); x = vor.x; y = vor.y; } if (!i && d > 150) { S.kuh_ = 0; m.posten = [m.x, m.y]; regie(S, 'reisst'); } }
  else { m.gr_ = (m.gr_ ?? zuf(S) * 6) - dt; if (m.gr_ < 0) { m.gr_ = 4 + zuf(S) * 7; const w = zuf(S) * 6.28, r = 12 + zuf(S) * 38; m.zg = [m.posten[0] + Math.cos(w) * r, m.posten[1] + Math.sin(w) * r]; } if (m.zg && Math.hypot(m.zg[0] - m.x, m.zg[1] - m.y) > 10) { [x, y] = m.zg; v = 13; } }
  if (v) lauf(S, m, x, y, v, dt); else m.v *= Math.max(0, 1 - dt * 8); m.schritt += m.v * dt / 30;
  if (!i && !S.w.glocke_ && (m.gl_ = (m.gl_ ?? 1) - dt) <= 0) { m.gl_ = (m.v > 6 ? .8 : 3) * (.7 + zuf(S) * .6); fx(S, 'glocke', m.x, m.y); if (m.v > 6) laerm(S, m.x, m.y, 260, m, 'schnitt'); }
}
Object.assign(GERAETWENN, {
  kuehefrei: S => S.kuh_ !== 'folgt' && kuehe_(S).length > 0 && kuehe_(S).every(m => imWeide_(S, m.x, m.y)), amstrick: S => S.kuh_ === 'folgt', beimiete: S => S.D.feld.mieten.some(([x, y]) => Math.hypot(x - S.held.x, y - S.held.y) < 74 && (!S.lf.a || Math.abs(y - S.lf.a[1]) < 420)), flug: (S, r) => S.lf.flug?.ph === r[0], amboden: (S, r) => S.lf.flug?.ph === 'steht' && S.lf.uhr >= +r[0], imfeld: S => imFeld_(S, S.held.x, S.held.y),
  getreten: (S, r) => { const p = S.lf.spur; return p.length > 0 && p.filter(q => q[3]).length / p.length >= +r[0]; }, a_oben: S => !!S.lf.a && S.lf.a[1] < S.karte.h / 2, gesteckt: (S, r) => !!S.lf[r[0]], nichts_: S => !S.lf.a, rueckenwind: S => !!S.lf.dir && S.lf.dir === S.lf.w, falscheseite: S => !!S.lf.c && !S.lf.richtig, a_unten: S => !!S.lf.a && S.lf.a[1] > S.karte.h / 2, truppnah: (S, r) => S.leute.some(m => m.trupp === r[0] && da(m) && abst(m, S.held) < +r[1]),
});
Object.assign(GERAETTU, {
  feldziel: (S, r) => { const L = S.lf, D = S.D.feld; if (!L.a || !L.flug && ['leiter', 'heck'].includes(r[0])) return; const q = r[0] === 'a' ? L.a : r[0] === 'b' ? [L.a[0], L.a[1] + L.dir * 1460] : r[0] === 'leiter' ? leiter_(S) : r[0] === 'heck' ? heck_(S) : D.mieten.slice().sort((p, q) => Math.abs(p[1] - L.a[1]) - Math.abs(q[1] - L.a[1]))[0]; S.ende = { x: Math.round(q[0]), y: Math.round(q[1]), t: r.slice(1).join(' ') }; },
  leute: (S, r) => { const L = S.lf, [wo, ...ids] = r; if (!L.a && !wo.includes(',') || !L.flug && ['leiter', 'heck', 'aus'].includes(wo)) return; const m0 = wo === 'miete' || wo === 'aus' ? S.D.feld.mieten.slice().sort((p, q) => Math.abs(p[1] - L.a[1]) - Math.abs(q[1] - L.a[1]))[0] : wo === 'leiter' ? leiter_(S) : wo === 'heck' ? heck_(S) : wo.split(',').map(Number); ids.forEach((id, i) => { const m = S.kam.find(q => q.id === id); if (!m) return; if (wo === 'aus') { [m.x, m.y] = leiter_(S); m.fort = 0; } if (m.fort) return; const f = L.flug, v = wo === 'leiter' ? [Math.sin(f.a) * (16 + i * 20), -Math.cos(f.a) * (16 + i * 20)] : [(i % 2 ? -20 : 16) + (i > 1 ? 34 : 0), 44 + (i % 2) * 14]; m.px = m0[0] + v[0]; m.py = m0[1] + v[1]; m.a0 = wo === 'leiter' ? f.a + 1.57 : -1.57; }); },
  motor: (S, r) => { S.lf.motor = +r[0]; S.lf.mott = 0; if (!+r[0]) S.lf.morse = 0; }, morse: (S, r) => { S.lf.morse = r[0] === 'an' ? 1 : 0; S.lf.m = ''; }, lampenaus: S => { S.lf.an = 0; for (const l of S.lichter) if (l.feld) l.weg = 1; S.lf.heim = 1; }, startet: feldstart_, dreht: S => { S.lf.heim = 1; S.lf.motor = 0; S.lf.morse = 0; },
  laden: (S, r) => { S.lf.laden = r.join(' ').split(', ').map(q => { const [t, id, m, z] = q.split('|'); return [m || '', t, 1.9, id || '', z || '']; }); },
});
/* ===== ZU FUSS: Eine Menge, die stehen bleibt (Rosenstraße 1943) =====
   stand { platz [[x, y], …], aus [[x, y], …], keller [x, y], wachen [Trupp, …], halt, wort, leute [{ id, tracht, mut, dran, zweifel, ja }] }: Leute, die auf der Straße stehen, ohne dass jemand sie dazu bringt. Jeder hat Mut von 0 bis 1 und seinen Platz (platz, der Reihe nach).
     Mut kommt von den Nachbarn: Wer andere neben sich stehen sieht, bleibt. Er sinkt, wenn Wachen nahe sind (Trupps in wachen) und solange druck wirkt. Unter 0.14 weicht der Mensch in die nächste Seitenstraße aus (aus). Dort fasst er sich langsam und kommt von selbst wieder, oder Hannes holt ihn.
     Hannes kann zwei Dinge: UNTERHAKEN (er bringt jemanden mit seinem Nachbarn zusammen; wer untergehakt ist, verliert nur halb so viel Mut) und KOMMEN SIE (wer in der Seitenstraße steht, kommt mit zurück). Mit ruf (siehe 09-geraet.js) ruft er, und wer dasteht, ruft mit: Das macht allen Mut, auch denen in der Seitenstraße.
     dran: 0 sind von Anfang an da, 1, 2 … kommen mit „dazu 1“, „dazu 2“. zweifel sagt jemand, dessen Mut sinkt, ja, wenn man ihn unterhakt.
     Trupps mit greift: 1 gehen die Straße ab (pfad mit einem Ziel, dann sind sie fort): Wen sie erreichen, der weicht aus, auch untergehakt. Steht Hannes ihnen im Weg, nehmen sie ihn nach halt Sekunden mit (fang).
     Bedingungen: stehen n · stehenunter n · gehakt n (Paare) · geholt_ n · druck_ (es wird gerade gedroht oder geräumt).
     Anweisungen: druck Stärke Sekunden · dazu n · weichen (alle, sofort) · indenkeller (alle fort, Alarm) · vomkeller (alle wieder auf ihren Platz) · mut +.2 · vorfahrt x0 y0 x1 y1 Sekunden (der Lastwagen kommt) · abfahrt x y Sekunden.
     Gemeldet: weicht, kommtwieder, hakt, holt, griff (eine Wache steht vor dir), leer_. */
const stehtDa = m => m.me && !m.zu && !m.fort && Math.hypot(m.x - m.platz[0], m.y - m.platz[1]) < 26, stehende = S => S.leute.filter(stehtDa);
const armPaare = (S, m) => S.me.k.filter(k => k.includes(m.id)).length, wachen_ = S => S.leute.filter(m => m.ki && da(m) && S.D.stand.wachen.includes(m.trupp));
function mengeNeu(S) { const D = S.D.stand; if (!D) return; S.me = { k: [], druck: 0, dt: 0, griff: 0, n: 0, hall: 0, geholt: 0, best: 0, wagen: null }; D.leute.forEach((o, i) => { if (!o.dran) mengeRein(S, o, i, 1); }); }
function mengeRein(S, o, i, gleich) { const D = S.D.stand, p = D.platz[i], a = gleich ? p : D.aus[i % D.aus.length]; return neuerMensch(S, { seite: 'd', me: 1, id: o.id || 'me' + i, nr: S.leute.length, tracht: o.tracht, klein: o.klein, x: a[0] + (gleich ? 0 : i % 3 * 14 - 14), y: a[1] + (gleich ? 0 : i % 2 * 14), a: Math.PI, platz: p, mut: o.mut ?? .55, zweifel: o.zweifel, ja: o.ja, zu: 0 }); }
function mengeTick(S, dt) {
  const M = S.me, D = S.D.stand, h = S.held, W = wachen_(S), st = stehende(S); if (M.dt > 0 && (M.dt -= dt) <= 0) { M.druck = 0; regie(S, 'nachgelassen'); }
  if (S.rufe_ > M.n) { M.n = S.rufe_; const mit = st.filter(m => abst(m, h) < S.D.ruf.r); M.hall = Math.min(1, M.hall + .12 + mit.length * .045); for (const m of mit) { m.mut = Math.min(1, m.mut + .13); } for (const m of S.leute) if (m.me && m.zu === 1 && !M.druck) m.mut += .1; if (mit.length > 2) fx(S, 'chor', mit[0].x, mit[0].y, { n: mit.length }); }
  M.hall = Math.max(0, M.hall - dt * .09); M.best = Math.max(M.best, st.length);
  for (const q of W) if (q.greift && q.pfad && (Math.abs(q.y - q.pfad.at(-1)[1]) < 130 || (q.dauer_ = (q.dauer_ || 0) + dt) > 34)) q.fort = 1; // die Reihe ist durch
  for (const m of S.leute) { if (!m.me || m.fort) continue; let z = m.platz, v = 58;
    const arm = armPaare(S, m), w = W.reduce((b, q) => Math.min(b, abst(q, m)), 1e9), an = w < 130 ? 1 - w / 130 : 0;
    if (!m.zu) { const nb = st.filter(q => q !== m && abst(q, m) < 58).length + (abst(h, m) < 64 ? 1.6 : 0) + arm * .9, soll = Math.min(1, .2 + .1 * Math.min(6, nb) + M.hall * .24); m.mut += (soll - m.mut) * dt * .16; m.mut -= (M.druck * .085 + an * .24) * (arm ? .5 : 1) * dt; m.mut = klemm(m.mut, 0, 1); if (w < 52 && W.some(q => q.greift && abst(q, m) < 52)) m.mut = Math.min(m.mut, .1);
      if (m.mut < .34 && m.zweifel && S.t - (m.zt || -40) > 26 && S.t - (M.zt || -9) > 3 && abst(m, h) < 330) { m.zt = M.zt = S.t; S.rufe.push({ wer: m.id, t: m.zweifel, zeit: S.t, d: 1.7 + m.zweifel.length * .055 }); }
      if (m.mut < .14) { m.zu = 1; m.nach = D.aus.map(q => [q, Math.hypot(q[0] - m.x, q[1] - m.y) + W.reduce((s, g) => s + Math.max(0, 260 - Math.hypot(g.x - q[0], g.y - q[1])) * 3, 0)]).sort((a, b) => a[1] - b[1])[0][0]; M.k = M.k.filter(k => !k.includes(m.id)); fx(S, 'weicht', m.x, m.y); regie(S, 'weicht'); } }
    if (m.zu) { z = m.zu === 2 ? D.keller : m.nach; z = [z[0] + (m.nr % 4 - 1.5) * 17, z[1] + (m.nr % 3 - 1) * 17]; v = 96; if (m.zu === 1 && !M.druck && w > 190) { m.mut += dt * .017; if (m.mut > .5) { m.zu = 0; regie(S, 'kommtwieder'); } } if (m.zu === 2 && Math.hypot(z[0] - m.x, z[1] - m.y) < 26) m.weg_ = 1; }
    const X = z[0] - m.x, Y = z[1] - m.y, d = Math.hypot(X, Y); if (d > 7) { let a = Math.atan2(Y, X); if (m.um > S.t) a += m.ua; const x = m.x, y = m.y; drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - x, m.y - y) < v * dt * .3 && !(m.um > S.t)) { m.um = S.t + .5; m.ua = (m.fest = -(m.fest || 1)) * 1.25; m.hak = (m.hak || 0) + 1; if (m.hak > 14) { m.x = z[0]; m.y = z[1]; m.hak = 0; } } } else { m.v *= Math.max(0, 1 - dt * 10); m.hak = 0; if (!m.zu) drehe(m, Math.PI + (m.mut < .3 ? Math.sin(S.t * 1.3 + m.nr) * 1.5 : Math.sin(S.t * .4 + m.nr) * .16), dt, 3); }
    m.lage = 'steht'; m.hoch += ((m.klein ? 14 : 24) - m.hoch) * Math.min(1, dt * 8); if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .2; m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch * .8); }
  }
  const nah = W.filter(q => q.greift && abst(q, h) < 52); if (nah.length) { if (!M.griff) { regie(S, 'griff'); fx(S, 'griff', h.x, h.y); } M.griff += dt; M.wer = nah[0].id; if (M.griff > (D.halt || 1.7)) S.aus = S.D.fang; } else M.griff = Math.max(0, M.griff - dt * 1.4);
  if (M.wagen?.t < M.wagen?.d) M.wagen.t += dt;
}
/* Unterhaken und zurückholen: was seine Hände hier tun können */
function mengeArbeit(S) {
  const M = S.me, h = S.held, nah = m => abst(m, h) < 40, aus = S.leute.filter(m => m.me && m.zu === 1 && !m.fort && abst(m, h) < 78);
  if (aus.length && !M.druck) { const m = aus.sort((a, b) => abst(a, h) - abst(b, h))[0]; if (abst(m, h) < 52) return { id: 'me_holt', x: m.x, y: m.y, dauer: .9, takt: .4, laut: 0, knopf: 'KOMMEN SIE', b: 'heben', nach() { for (const q of S.leute) if (q.me && q.zu === 1 && abst(q, h) < 105) { q.zu = 0; q.mut = Math.max(q.mut, .58); M.geholt++; } fx(S, 'hakt', h.x, h.y); regie(S, 'holt'); } }; }
  const m = stehende(S).filter(m => nah(m) && armPaare(S, m) < 2 && partner_(S, m)).sort((a, b) => a.mut - b.mut)[0]; if (!m) return null;
  return { id: 'me_' + m.id, x: m.x, y: m.y, dauer: .8, takt: .4, laut: 0, knopf: 'UNTERHAKEN', b: 'heben', nach() { const p = partner_(S, m); if (!p) return; M.k.push([m.id, p.id]); m.mut = Math.min(1, m.mut + .22); p.mut = Math.min(1, p.mut + .16); fx(S, 'hakt', m.x, m.y); if (m.ja && !m.jat) { m.jat = 1; S.rufe.push({ wer: m.id, t: m.ja, zeit: S.t, d: 1.8 + m.ja.length * .055 }); } regie(S, 'hakt'); } };
}
const kettig_ = (S, a, b) => { const o = [a], g = new Set(o); while (o.length) { const x = o.pop(); if (x === b) return 1; for (const k of S.me.k) if (k.includes(x)) { const y = k[0] === x ? k[1] : k[0]; if (!g.has(y)) { g.add(y); o.push(y); } } } return 0; };
const partner_ = (S, m) => stehende(S).filter(p => p !== m && abst(p, m) < 66 && armPaare(S, p) < 2 && !kettig_(S, m.id, p.id)).sort((a, b) => abst(a, m) - abst(b, m))[0];
Object.assign(GERAETWENN, { stehen: (S, r) => stehende(S).length >= +r[0], stehenunter: (S, r) => stehende(S).length < +r[0], gehakt: (S, r) => S.me.k.length >= +r[0], geholt_: (S, r) => S.me.geholt >= +r[0], druck_: S => S.me.druck > 0 });
Object.assign(GERAETTU, {
  druck: (S, r) => { S.me.druck = +r[0]; S.me.dt = +r[1] || 0; }, dazu: (S, r) => S.D.stand.leute.forEach((o, i) => { if (o.dran === +r[0]) mengeRein(S, o, i); }), mut: (S, r) => { for (const m of S.leute) if (m.me) m.mut = klemm(m.mut + +r[0], 0, 1); },
  weichen: S => { for (const m of S.leute) if (m.me && !m.zu) m.mut = Math.min(m.mut, .13); }, indenkeller: S => { S.me.k = []; for (const m of S.leute) if (m.me) { m.zu = 2; } }, vomkeller: S => { for (const m of S.leute) if (m.me) { m.zu = 0; m.weg_ = 0; m.mut = .56; m.x = m.platz[0]; m.y = m.platz[1]; } },
  vorfahrt: (S, r) => { const [a, b, c, d, t] = r.map(Number); S.me.wagen = { x0: a, y0: b, x1: c, y1: d, t: 0, d: t || 4 }; fx(S, 'lkw43', c, d); }, abfahrt: (S, r) => { const w = S.me.wagen; S.me.wagen = { x0: w.x1, y0: w.y1, x1: +r[0], y1: +r[1], t: 0, d: +r[2] || 4, rueck: 1 }; fx(S, 'lkw43', w.x1, w.y1); },
});
/* ===== ZU FUSS: Das Minenfeld (seit 1942) =====
   Klopfen statt suchen. Ein Stock schlägt auf gefrorenen Boden, und was darunterliegt, antwortet: Stein dumpf, Splitter hell, Eis über einem Hohlraum glasig, ein hölzerner Kasten tief und lange. Ohne Browser lauffähig; das Bild steht in 19-geigenbild.js.
     minen { saat, reihen [[y, x0, Abstand, Anzahl], …] (Kästen in Reihen), liste [[x, y, art], …] (k Kasten, g große Panzermine aus Holz, s Stein, e Splitter, h hohles Eis), leer [[x, y, r], …] (dort liegt nichts), streu Anzahl Steine und Splitter,
       feld [y oben, y unten], ab y (dort beginnt der Faden), bis y (dort ist er zu Ende), zu [[x, y], …] (Weg aus dem Graben zum Faden), fahnen n, uhr { von, bis Minuten seit Mitternacht, takt Minuten je Sekunde },
       leute [{ id, tracht, klein, sicher, gewehr }, …] (in dieser Reihenfolge), warten [x, y], sammel [[x, y], …] (dort stehen sie am Ende), zaehlt [wer, nach dem ersten Knall, nach dem zweiten, …] }
   Was man beim Klopfen nah genug trifft, merkt er sich (n: 1) und tritt nicht mehr darauf, solange er nicht rennt. Weiter weg hört man nur ungefähr, wo etwas ist. Im Liegen fühlt die Hand, was vor ihr liegt.
   Hinter ihm läuft ein roter Faden (S.mi.faden): genau seine Spur. Geht er zurück, wickelt er ihn wieder auf. Danach gehen Leute an diesem Faden entlang, jeder ein wenig daneben. Was näher als eine Armlänge am Faden liegt und kein Fähnchen hat, findet einer von ihnen.
     wann: heikel n (so viele Kästen ohne Fähnchen liegen zu nah am Faden) · uhr n · verluste n · fadenlang n · gezogen (sie gehen) · angekommen (alle sind am Ende) · stehtstill (nach einem Knall) · leutenah r
     tu:   minenleute (sie stehen da) · losgehen · horcht (setzt r0_, r1_, r2_ oder r3_) · keinlicht (keine Leuchtkugeln mehr) · uhrweg
   Meldet: klopft, gefunden_k, gefunden_g, gefunden_s, gefunden_e, gefunden_h, getastet, fahne, fahne_g, heraus, faden, tritt, verlust, weiter. */
function minenNeu(S) {
  const D = S.D.minen; if (!D) return; const K = S.karte, R = wuerfler(D.saat || 7), q = [], rein = (x, y, a) => q.push({ x: Math.round(x), y: Math.round(y), a, n: 0, f: 0 }), leer = (x, y) => D.leer.some(([a, b, r]) => Math.hypot(a - x, b - y) < r);
  for (const [y, x0, s, n] of D.reihen) for (let i = 0; i < n; i++) { const x = x0 + i * s + (R() - .5) * 9, Y = y + (R() - .5) * 9; if (!K.fest(x, Y) && !leer(x, Y)) rein(x, Y, 'k'); }
  for (const [x, y, a] of D.liste) rein(x, y, a);
  for (let i = 0, v = 0; i < D.streu && v < 900; v++) { const x = 40 + R() * (K.w - 80), y = D.feld[0] + R() * (D.feld[1] - D.feld[0]); if (K.fest(x, y) || q.some(p => Math.hypot(p.x - x, p.y - y) < 27)) continue; i++; rein(x, y, i % 2 ? 's' : 'e'); }
  S.mi = { q, echo: [], faden: [], fahnen: D.fahnen, kt: 0, welle: null, zug: 0, kopf: 0, halt: 0, rn: 0, tot: 0, fertig: 0, heraus: 0, uhr: D.uhr.von, tast: 0 };
}
const mzLeute = S => S.leute.filter(m => m.mz);
function klopft_(S) {
  const M = S.mi, h = S.held, R = h.v > 44 ? 66 : 126, x = h.x + Math.cos(h.a) * 15, y = h.y + Math.sin(h.a) * 15; M.kt = .7; M.welle = { x, y, r: R, t: 0 }; fx(S, 'klopf42', x, y); laerm(S, x, y, 215, h, 'schnitt'); regie(S, 'klopft');
  M.q.forEach((q, i) => { if (q.weg) return; const d = Math.hypot(q.x - x, q.y - y); if (d > R) return; const nah = d < 78, u = nah ? 0 : 7 + (d - 78) * .42; M.echo.push({ x: q.x + zuf2(S) * u, y: q.y + zuf2(S) * u, a: q.a, i, nah, t: -.05 - d / 330, los: 0 }); });
}
/* Was seine Hände tun können: ein Fähnchen, oder den Kasten herausnehmen */
function minenArbeit(S) {
  const M = S.mi, h = S.held; let b = null, bd = 36; for (const q of M.q) if (q.n && !q.weg && (q.a === 'k' || q.a === 'g')) { const d = Math.hypot(q.x - h.x, q.y - h.y) - (q.f ? 0 : 6); if (d < bd) { bd = d; b = q; } } if (!b || b.a === 'g' && b.f) return null;
  const o = (id, knopf, dauer, nach, r = {}) => ({ id: 'mi_' + id + M.q.indexOf(b), x: b.x, y: b.y, dauer, takt: .9, laut: 0, knopf, b: 'heben', flach: 1, nach, ...r });
  if (!b.f && M.fahnen > 0) return o('f', 'FÄHNCHEN', .9, () => { b.f = 1; M.fahnen--; fx(S, 'fahne42', b.x, b.y); regie(S, b.a === 'g' ? 'fahne_g' : 'fahne'); }, { b: 'fahne' });
  return b.a === 'k' ? o('h', 'HERAUSNEHMEN', 5.2, () => { if (b.f) M.fahnen++; b.weg = 1; b.raus = 1; M.heraus++; fx(S, 'heraus42', b.x, b.y); regie(S, 'heraus'); }) : null;
}
function minenknall(S, q) {
  const { x, y } = q, z = S.karte.z(x, y) + 5; q.weg = 1; S.taub = 1.6; blitz(S, x, y, z + 20, 1.2, 380, .3); fx(S, 'knall', x, y, {}); const r = 15; S.neu.push([x, y, r, 6, S.r]); S.karte.senke(x, y, r, 6, 0, wuerfler(S.r)); S.karte.stand++;
  for (const m of S.leute) if (m.ki && da(m) && !m.fried) hoert(S, m, x, y, 'stein', .5);
}
/* Der Weg der Leute: aus dem Graben zum Faden und an ihm entlang. Gibt Punkte mit der Länge bis dorthin */
function fadenweg(S) { const P = [...S.D.minen.zu, ...S.mi.faden], o = []; let l = 0; P.forEach((p, i) => { if (i) l += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); o.push([p[0], p[1], l]); }); return o; }
function aufFaden(P, s) { if (s <= 0) return [P[0][0], P[0][1] - s, -1.57]; let i = 1; while (i < P.length - 1 && P[i][2] < s) i++; const [x0, y0, a] = P[i - 1], [x1, y1, b] = P[i], u = klemm((s - a) / (b - a || 1), 0, 1); return [misch(x0, x1, u), misch(y0, y1, u), Math.atan2(y1 - y0, x1 - x0)]; }
const heikle = S => { const F = S.mi.faden; return S.mi.q.filter(q => q.a === 'k' && !q.weg && !q.f && F.some((p, i) => Math.hypot(p[0] - q.x, p[1] - q.y) < 20 || i && vonLinie([F[i - 1], p], q.x, q.y) < 19)); };
function minenTick(S, E, dt) {
  const M = S.mi, D = S.D.minen, h = S.held; M.uhr += dt * D.uhr.takt; M.kt = Math.max(0, M.kt - dt); if (M.welle && (M.welle.t += dt) > .6) M.welle = null; if (E.klopf && !M.kt && !S.tut) klopft_(S); E.klopf = 0;
  for (const e of M.echo) { const vor = e.t; e.t += dt; if (vor < 0 && e.t >= 0) { fx(S, 'echo42', e.x, e.y, { a: e.a, nah: e.nah }); if (e.nah) { const q = M.q[e.i]; if (!q.n) { q.n = 1; regie(S, 'gefunden_' + e.a); } } } } M.echo = M.echo.filter(e => e.t < (e.a === 'k' ? 2.4 : e.a === 'g' ? 3 : 1.3));
  /* Tasten: Im Liegen fühlt die Hand, was vor ihr im Schnee liegt */
  if (h.liegt && (M.tast -= dt) < 0) { M.tast = .25; for (const q of M.q) if (!q.n && !q.weg && q.a !== 's' && Math.hypot(q.x - h.x, q.y - h.y) < 31) { q.n = 1; fx(S, 'tast42', q.x, q.y); regie(S, 'getastet'); regie(S, 'gefunden_' + q.a); } }
  for (const q of M.q) { if (q.weg || q.a !== 'k') continue; const dx = h.x - q.x, dy = h.y - q.y, d = Math.hypot(dx, dy); if (d > 16) continue; if ((q.n || q.f) && h.v < 64) { const s = (16 - d) / (d || 1), X = h.x + dx * s, Y = h.y + dy * s; if (!S.karte.fest(X, Y)) { h.x = X; h.y = Y; } continue; } if (d < (h.liegt ? 8 : 12)) { fx(S, 'klick42', q.x, q.y); minenknall(S, q); fx(S, 'wund', h.x, h.y, { a: 0 }); h.wunden = 4; h.tot = 1; S.w.tritt_ = 1; regie(S, 'tritt'); S.aus = S.D.schwer; return; } }
  fadenTick(S); if (M.zug) leuteTick(S, dt);
}
function fadenTick(S) {
  const M = S.mi, D = S.D.minen, h = S.held, F = M.faden; if (!S.w.faden_ || M.fertig || h.y > D.ab + 6) return; const l = F.at(-1); if (l && Math.hypot(l[0] - h.x, l[1] - h.y) < 13) return;
  for (let i = 0; i < F.length - 4; i++) if (Math.hypot(F[i][0] - h.x, F[i][1] - h.y) < 17) { F.length = i + 1; return; } F.push([Math.round(h.x), Math.round(h.y)]); if (h.y < D.bis && F.length > 20) { M.fertig = 1; regie(S, 'faden'); }
}
function leuteTick(S, dt) {
  const M = S.mi, D = S.D.minen, h = S.held, L = mzLeute(S), P = fadenweg(S), lang = P.at(-1)[2]; if (M.zt > 0 && (M.zt -= dt) <= 0 && D.zaehlt) S.rufe.push({ wer: D.zaehlt[0], t: D.zaehlt[M.tot] || '…', zeit: S.t, d: 2.4, wichtig: 1 }); if (S.rufe_ > M.rn) { M.rn = S.rufe_; if (M.halt) { M.halt = 0; regie(S, 'weiter'); } }
  if (M.zug === 2 && !M.halt) { let sH = 0, d = 1e9; for (const p of P) { const e = Math.hypot(p[0] - h.x, p[1] - h.y); if (e < d - .1) { d = e; sH = p[2]; } } if (h.y < D.bis + 30) sH = lang + 360; const r = sH - M.kopf - 32; if (r > 0) M.kopf += Math.min(S.w.geige_ehrlich ? 33 : 42, 8 + r * .8) * dt; }
  L.forEach((m, i) => {
    if (m.fort) return; const ruhig = M.halt || M.zug < 2; if (m.da) { const [x, y] = D.sammel[i % D.sammel.length]; if (Math.hypot(x - m.x, y - m.y) > 9) lauf(S, m, x, y, 36, dt); else { m.v *= .8; drehe(m, m.a0 ?? 1.5, dt, 2); } m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); m.lage = 'steht'; return; }
    const s = M.kopf - i * 25, am = m.sicher || m.gewehr ? 0 : (3.5 + (i * 7 % 5) * 1.25) * (S.w.geige_ehrlich ? .55 : 1) * (M.tot ? .75 : 1), w = am * Math.sin(s * .055 + i * 2.1); let [x, y, a] = M.zug < 2 ? [D.warten[0] + i * 26 * (D.warten[2] || 1), D.warten[1] + i % 2 * 12, -1.57] : aufFaden(P, s); if (M.zug === 2) { x -= Math.sin(a) * w; y += Math.cos(a) * w; }
    const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (!ruhig && d > 1.2) { const v = Math.min(92, d * 5); drehe(m, d > 5 ? Math.atan2(dy, dx) : a, dt, 6); m.x += dx / d * v * dt; m.y += dy / d * v * dt; const n = m.letzt; m.v = v; m.weg += v * dt; m.schritt += v * dt / 25; if (Math.floor(m.schritt) !== n) { m.letzt = Math.floor(m.schritt); fx(S, 'schritt', m.x, m.y, { wer: m.id, v: 30, s: 0 }); } } else { m.v = 0; if (ruhig && !M.halt) drehe(m, -1.57 + Math.sin(S.t * .4 + i) * .5, dt, 1); }
    m.lage = M.halt ? 'kniet' : 'steht'; m.hoch += ((M.halt ? 15 : 24) - m.hoch) * Math.min(1, dt * 7); m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch);
    if (M.zug === 2 && M.fertig && s > lang - 6) { m.da = 1; return; }
    if (M.zug === 2 && !m.sicher && !m.gewehr) for (const q of M.q) if (!q.weg && !q.f && q.a === 'k' && Math.hypot(q.x - m.x, q.y - m.y) < 10.5) { minenknall(S, q); m.fort = 1; M.tot++; M.halt = 1; M.zt = 1.5; M.kopf -= 6; S.w['tot_' + m.id + '_'] = 1; regie(S, 'verlust'); return; }
  });
}
/* Wer nicht mehr dabei ist, für den gehen die anderen an seinem Faden weiter, und dahinter ohne ihn */
function minenRest(S) { const M = S.mi, n = S.D.minen.leute.filter(m => !m.gewehr).length; if (M.zug === 2 && mzLeute(S).some(m => m.da)) return M.tot; const F = M.faden, y = F.length ? F.at(-1)[1] : S.D.minen.ab, offen = M.fertig ? 0 : Math.ceil(Math.max(0, y - S.D.minen.bis) / 230); return Math.min(n - 2, Math.max(M.tot, Math.min(n, heikle(S).length)) + offen); }
Object.assign(GERAETWENN, {
  heikel: (S, r) => heikle(S).length >= +r[0], uhr: (S, r) => S.mi.uhr >= +r[0], verluste: (S, r) => S.mi.tot >= +r[0], fadenlang: (S, r) => S.mi.faden.length >= +r[0], gezogen: S => S.mi.zug === 2, angekommen: S => S.mi.zug === 2 && mzLeute(S).every(m => m.fort || m.da), stehtstill: S => !!S.mi.halt, leutenah: (S, r) => mzLeute(S).some(m => !m.fort && abst(m, S.held) < +r[0]),
});
Object.assign(GERAETTU, {
  minenleute: S => { const D = S.D.minen; if (S.mi.zug) return; S.mi.zug = 1; D.leute.forEach((o, i) => neuerMensch(S, { mz: 1, seite: 'd', leise: 1, x: D.warten[0] + i * 26 * (D.warten[2] || 1), y: D.warten[1] + i % 2 * 12, a: -1.57, a0: D.schaut ?? -1.57, licht: .4, letzt: 0, ...o })); },
  losgehen: S => { if (!S.mi.zug) GERAETTU.minenleute(S, []); if (S.mi.zug === 1) { S.mi.zug = 2; S.mi.kopf = 0; S.mi.rn = S.rufe_ || 0; } },
  horcht: S => { const n = Math.min(3, heikle(S).length); for (let i = 0; i < 4; i++) delete S.w[`r${i}_`]; S.w[`r${n}_`] = 1; }, keinlicht: S => { S.lt = 1e9; for (const q of S.lichter) if (q.art === 'leucht') q.weg = 1; }, uhrweg: S => { S.mi.ohneuhr = 1; },
});
/* ===== ZU FUSS: Bild des Geländes =====
   Der Boden ist eine lavierte Zeichnung, die im Bild beleuchtet wird: Mond (vorgerechnet), Leuchtkugeln und Mündungsfeuer (je Bildpunkt, mit Schatten aus dem
   Höhenfeld). Vier Kacheln gehen an die Grafikkarte: Höhe und Neigung, Mondlicht und Verdeckung, die Tuschezeichnung der Dinge (Draht, Stümpfe, Bretter, Wrack)
   und was der Held gerade überblickt. Ohne WebGL bleibt ein einfacheres Bild mit Mondlicht und einem hellen Kreis unter der Leuchtkugel. */
const W2 = K2.werk, ZB = 1.5; // Bildpunkte je Spielpunkt in der Tuscheebene
const MOND = [.86, -.5, .42]; // Richtung zum Mond: tief im Osten
const FRAG = `precision highp float;varying vec2 uv;uniform vec2 K,S,N,G;uniform sampler2D tH,tB,tS,tV,tK;uniform vec4 L[4];uniform float Lk[4];uniform vec3 H;uniform float mond,zeit,sonne,schnee;
float hoehe(vec2 p){return texture2D(tH,(p/3.+.5)/N).b*108.-44.;}
void main(){
 vec2 p=K+uv*S,q=(p/3.+.5)/N;vec4 h=texture2D(tH,q),b=texture2D(tB,q),k=texture2D(tK,p/256.),k2=texture2D(tK,p/71.);
 vec3 n;n.xy=h.rg*2.-1.;n.z=sqrt(max(.02,1.-dot(n.xy,n.xy)));float z=h.b*108.-44.,eis=smoothstep(.4,.62,h.a+(k.r-.5)*.25);
 n.xy+=(k2.rg-.5)*.34*(1.-eis);n=normalize(n);
 float l=mond*(.2+1.75*b.r)*(.5+.5*b.g),warm=0.,gl=mond*eis*pow(max(0.,dot(n,normalize(vec3(.62,-.36,1.)))),18.)*.5;
 for(int i=0;i<4;i++){if(Lk[i]<.01)continue;vec3 d=vec3(L[i].xy-p,L[i].z-z);float D=length(d);if(D>L[i].w)continue;
  float f=Lk[i]*pow(1.-D/L[i].w,1.2),w=length(d.xy),st=d.z/max(w,1.),s=1.,t=3.+k.r*4.;vec2 r=d.xy/max(w,1.);
  for(int m=0;m<13;m++){if(t>w)break;s=min(s,1.-smoothstep(-1.5,2.5,hoehe(p+r*t)-(z+1.6+st*t)));t=t*1.17+3.;}
  vec3 dn=d/D;f*=mix(.05,1.,s);l+=f*(.04+1.05*pow(max(0.,dot(n,dn)),1.6))*(.55+.45*b.g);warm+=f;gl+=eis*s*Lk[i]*pow(max(0.,dot(n,normalize(dn+vec3(0.,0.,1.)))),40.)*.9;}
 float hart=l*(1.+(k.g-.5)*.55);float t=clamp(pow(max(hart,0.),.62)*1.2,0.,1.15);
 /* Schraffur: je dunkler, desto mehr Lagen */
 float a=p.x*.82+p.y*.57+k.g*9.,c=p.x*.5-p.y*.86+k.b*9.,w1=.5+.5*sin(a*1.55),w2=.5+.5*sin(c*1.7);float aus=(1.-eis)*(.55+.45*k2.r)*(1.-.72*schnee);
 t-=aus*.3*smoothstep(.42,.05,w1)*smoothstep(.62,.28,t)*(.25+t);t-=aus*.2*smoothstep(.42,.05,w2)*smoothstep(.34,.12,t)*(.3+t);
 float reif=smoothstep(.55,.8,k2.r*.6+b.b*.55)*(1.-eis)*(1.-schnee);t+=reif*(l*.35+.05*b.r)+schnee*((k2.g-.5)*.16+(k.r-.5)*.07+smoothstep(.6,.9,b.b)*.09*l);t=mix(t,t*.8+.02,eis)+gl;t+=(k.b-.5)*.05;
 vec3 nacht=mix(vec3(.052,.062,.078),vec3(.115,.10,.10),sonne),mo=mix(vec3(.60,.655,.69),vec3(1.,.94,.79),sonne),le=vec3(.93,.885,.775);float ww=clamp(warm/max(l,.05),0.,1.);
 nacht=mix(nacht,vec3(.082,.108,.150),schnee);mo=mix(mo,vec3(.745,.815,.885),schnee);le=mix(le,vec3(1.,.93,.80),schnee);
 vec3 o=mix(nacht,mix(mo,le,ww),clamp(t,0.,1.));
 vec4 s=texture2D(tS,p/G);float cov=smoothstep(.22,.6,s.a);if(cov>0.){vec3 sc=s.rgb/max(s.a,.01);o=mix(o,sc*mix(mo*1.05,vec3(1.),ww)*clamp(.16+pow(l,.62)*1.02,0.,1.1),cov);}
 /* Was er nicht überblickt, liegt im Dunst */
 vec2 e=p-H.xy;float r=length(e),v=texture2D(tV,vec2(atan(e.y,e.x)/6.2832,clamp(r/H.z,0.004,.996))).r;v=mix(1.,v,smoothstep(20.,38.,r));
 vec3 blind=mix(mix(vec3(.10,.112,.125),o*.52,.62),o*.62+vec3(.045,.042,.04),sonne);o=mix(blind,o,v);
 float ne=smoothstep(.5,.85,texture2D(tK,p/640.+vec2(zeit*.0042,zeit*.0011)).g*.75+texture2D(tK,p/300.-vec2(zeit*.003,0.)).g*.3);o=mix(o,mix(vec3(.23,.25,.27),vec3(.78,.75,.67),ww)*(.35+l*.65),ne*.24*(1.-.75*sonne));
 vec2 vg=uv-.5;o*=1.-dot(vg,vg)*.5;gl_FragColor=vec4(o,1.);}`;
const VERT = 'attribute vec2 a;varying vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

class Gelaende {
  constructor(S) { this.neu(S); }
  neu(S) {
    const K = this.k = S.karte; this.D = S.D; this.masse = 1; this.stand = 0; this.nk = S.neu.length; this.ns = S.schnitte.length; this.nh = (S.heb || []).length;
    this.c = this.c || W2.leinwand(480, 800); let gl = this.gl; if (gl === undefined) { try { gl = this.c.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch { gl = null; } if (!gl?.createShader || !gl.getExtension) gl = null; }
    this.H = new Uint8Array(K.nx * K.ny * 4); this.B = new Uint8Array(K.nx * K.ny * 4); this.rechne(0, 0, K.nx - 1, K.ny - 1);
    this.t = this.t || W2.leinwand(1, 1); const zb = this.zb = gl && gl.getParameter(gl.MAX_TEXTURE_SIZE) < K.h * ZB ? gl.getParameter(gl.MAX_TEXTURE_SIZE) / K.h : ZB; this.t.width = Math.round(K.w * zb); this.t.height = Math.round(K.h * zb);
    this.x = W2.stift(this.t); this.x.setTransform(zb, 0, 0, zb, 0, 0); zeichneDinge(this.x, S, zb); this.V = new Uint8Array(256 * 64); this.R = 460;
    if (gl && !this.gl) try { this.gl = gl; this.starte(gl); } catch (e) { console.warn('Gelände ohne WebGL:', e.message); gl = null; } this.gl = gl; if (gl) this.lade(); else this.ersatz();
    for (const q of S.schnitte) this.schnitt(q); for (const q of S.neu) this.einschlag(q);
  }
  /* Neigung, Höhe und Eis; Mondlicht mit Schatten, Verdeckung und Reif */
  rechne(i0, j0, i1, j1) {
    const { k: K, H, B } = this, n = K.nx, m = K.ny, Z = K.Z, L = Math.hypot(...MOND), [mx, my, mz] = MOND.map(v => v / L), w = Math.hypot(mx, my), R = wuerfler(9); i0 = Math.max(0, i0); j0 = Math.max(0, j0); i1 = Math.min(n - 1, i1); j1 = Math.min(m - 1, j1);
    const P = (i, j) => Z[klemm(j, 0, m - 1) * n + klemm(i, 0, n - 1)];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const p = j * n + i, q = p * 4, z = Z[p], gx = (P(i + 1, j) - P(i - 1, j)) / 6, gy = (P(i, j + 1) - P(i, j - 1)) / 6, l = Math.sqrt(1 + gx * gx + gy * gy);
      H[q] = 127.5 - gx / l * 127.5; H[q + 1] = 127.5 - gy / l * 127.5; H[q + 2] = klemm((z + 44) / 108 * 255, 0, 255); H[q + 3] = K.M[p] === STOFF.eis ? 255 : K.M[p] === STOFF.wasser && z < -15 ? 235 : 0;
      let s = 1; for (let t = 1.4; t < 26; t = t * 1.22 + .5) { const v = P(Math.round(i + mx / w * t), Math.round(j + my / w * t)) - (z + 1 + mz / w * t * 3); if (v > 0) { s = Math.max(0, 1 - v / 3); if (!s) break; } }
      let o = 0; for (const [a, b] of [[3, 0], [-3, 0], [0, 3], [0, -3], [6, 5], [-6, 5], [6, -5], [-6, -5]]) o += Math.max(0, P(i + a, j + b) - z); o /= 8;
      B[q] = klemm((-gx * mx - gy * my + mz) / l * s, 0, 1) * 255; B[q + 1] = 255 * klemm(1.05 - o / 13, 0, 1); B[q + 2] = klemm(.5 + (z - (P(i + 7, j) + P(i - 7, j) + P(i, j + 7) + P(i, j - 7)) / 4) / 9, 0, 1) * 255; B[q + 3] = 255;
    }
  }
  starte(gl) {
    const bau = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const P = this.p = gl.createProgram(); gl.attachShader(P, bau(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, bau(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (const n of ['K', 'S', 'N', 'G', 'H', 'mond', 'zeit', 'sonne', 'schnee', 'L', 'Lk', 'tH', 'tB', 'tS', 'tV', 'tK']) this.u[n] = gl.getUniformLocation(P, n); this.T = ['tH', 'tB', 'tS', 'tV', 'tK'].map((n, i) => { const t = gl.createTexture(); gl.uniform1i(this.u[n], i); return t; });
    this.c.addEventListener?.('webglcontextlost', e => { e.preventDefault(); this.weg = 1; }); this.c.addEventListener?.('webglcontextrestored', () => { this.weg = 0; this.starte(gl); this.lade(); });
  }
  bind(i, wrap) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this.T[i]); if (wrap === undefined) return; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap === 1 ? gl.REPEAT : gl.CLAMP_TO_EDGE); }
  lade() {
    const gl = this.gl, K = this.k; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); this.bind(2, 0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    for (const [i, d] of [[0, this.H], [1, this.B]]) { this.bind(i, 0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, K.nx, K.ny, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); }
    this.bind(3, 2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 64, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.V);
    const { korn, wolke, fein } = W2.kacheln(), n = 512, d = new Uint8Array(n * n * 3); for (let i = 0; i < n * n; i++) { d[i * 3] = korn[i] * 255; d[i * 3 + 1] = klemm((wolke[i] - .5) * 1.5 + .5, 0, 1) * 255; d[i * 3 + 2] = fein[i] * 255; } this.bind(4, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, n, n, 0, gl.RGB, gl.UNSIGNED_BYTE, d);
    gl.uniform2f(this.u.N, K.nx, K.ny); gl.uniform2f(this.u.G, K.w, K.h);
  }
  /* Ein Einschlag oder ein Schnitt im Draht: nur das Stück neu rechnen */
  flicken(x, y, r) { const K = this.k, i0 = Math.max(0, Math.floor((x - r) / 3)), j0 = Math.max(0, Math.floor((y - r) / 3)), i1 = Math.min(K.nx - 1, Math.ceil((x + r) / 3)), j1 = Math.min(K.ny - 1, Math.ceil((y + r) / 3)), w = i1 - i0 + 1, h = j1 - j0 + 1; if (w < 1 || h < 1) return; this.rechne(i0, j0, i1, j1); if (!this.gl) return this.ersatz(i0, j0, w, h);
    const gl = this.gl; for (const [i, d] of [[0, this.H], [1, this.B]]) { const q = new Uint8Array(w * h * 4); for (let j = 0; j < h; j++) q.set(d.subarray(((j + j0) * K.nx + i0) * 4, ((j + j0) * K.nx + i1 + 1) * 4), j * w * 4); this.bind(i); gl.texSubImage2D(gl.TEXTURE_2D, 0, i0, j0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, q); } }
  radiere(x, y, r, erde) {
    const k = this.x, R = wuerfler(x * 7 + y | 0); k.save(); k.globalCompositeOperation = 'destination-out'; k.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, q = r * (.86 + R() * .26); k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } k.fill(); if (erde) { k.globalCompositeOperation = 'source-over'; k.fillStyle = '#5d5140'; k.fill(); k.fillStyle = '#443a2e'; for (let i = 0; i < r * .9; i++) { const a = R() * 6.28, q = r * R() * 1.12, s = 1 + R() * 2.4; k.fillRect(x + Math.cos(a) * q, y + Math.sin(a) * q, s, s); } } k.restore(); if (!this.gl) return;
    const zb = this.zb, a = Math.max(0, Math.floor((x - r * 1.2) * zb)), b = Math.max(0, Math.floor((y - r * 1.2) * zb)), w = Math.min(this.t.width - a, Math.ceil(r * 2.4 * zb)), h = Math.min(this.t.height - b, Math.ceil(r * 2.4 * zb)); if (w < 1 || h < 1) return; const c = W2.leinwand(w, h); W2.stift(c).drawImage(this.t, a, b, w, h, 0, 0, w, h); const gl = this.gl; this.bind(2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, a, b, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }
  einschlag([x, y, r]) { this.radiere(x, y, r * .95, !!this.D.karte.wiese); this.flicken(x, y, r * 2.3); }
  schnitt([x, y, r]) { this.radiere(x, y, r); }
  /* Was der Held überblickt: Strahlen über das Höhenfeld, 256 Richtungen, 64 Entfernungen */
  blick(S) {
    const K = this.k, h = S.held, V = this.V, z0 = K.z(h.x, h.y) + Math.max(h.hoch, h.zielt ? 0 : 13) + 1, R = this.R, s = R / 64;
    for (let a = 0; a < 256; a++) { const c = Math.cos(a / 256 * 6.2832), q = Math.sin(a / 256 * 6.2832); let m = -9; for (let i = 0; i < 64; i++) { const d = (i + .5) * s, z = K.z(h.x + c * d, h.y + q * d), v = (z + 13 - z0) / d; V[i * 256 + a] = d < 18 ? 255 : klemm((v - m) * d / 7 + .75, 0, 1) * 255; const f = (z - z0) / d; if (f > m && d > 9) m = f; } }
  }
  /* Zeichnet den Ausschnitt ab (kx, ky), w × h Spielpunkte, auf den Bildschirm */
  zeig(k, S, kx, ky, w, h, bw, bh) {
    this.blick(S); while (this.nk < S.neu.length) this.einschlag(S.neu[this.nk++]); while (this.ns < S.schnitte.length) this.schnitt(S.schnitte[this.ns++]); while (this.nh < (S.heb || []).length) { const [a, b, c, d] = S.heb[this.nh++]; this.flicken((a + c) / 2, (b + d) / 2, Math.max(c - a, d - b) / 2 + 40); }
    if (!this.gl || this.weg) return this.zeig2d(k, S, kx, ky, w, h, bw, bh);
    const gl = this.gl, c = this.c, m = Math.min(DPR, 1.5) * this.masse, W_ = Math.round(bw * m), H_ = Math.round(bh * m), u = this.u; if (c.width !== W_ || c.height !== H_) { c.width = W_; c.height = H_; } gl.viewport(0, 0, W_, H_);
    const mx_ = kx + w / 2, my_ = ky + h / 2, nah_ = S.D.ohne ? l => 1 + (Math.max(0, Math.hypot(l.x - mx_, (l.y - my_) * .7) - 130) / 90) ** 2 : () => 1; this.bind(3); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 64, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.V); const q = [...S.lichter].filter(l => l.k > .01).sort((a, b) => b.k * b.r / nah_(b) - a.k * a.r / nah_(a)).slice(0, 4), L = new Float32Array(16), Lk = new Float32Array(4); q.forEach((l, i) => { L.set([l.x, l.y, l.z, l.r * 1.12], i * 4); Lk[i] = l.k * (l.art === 'leucht' ? .8 : l.art === 'blitz' ? 1.05 : .95); });
    gl.uniform2f(u.K, kx, ky); gl.uniform2f(u.S, w, h); gl.uniform3f(u.H, S.held.x, S.held.y, this.R); gl.uniform1f(u.mond, .06 + (S.mond + (S.glimm || 0) * 2) * 1.1 + (S.D.ohne ? .07 : 0)); gl.uniform1f(u.zeit, S.t); gl.uniform1f(u.sonne, S.D.sonne ? 1 : 0); gl.uniform1f(u.schnee, S.D.schnee ? 1 : 0); gl.uniform4fv(u.L, L); gl.uniform1fv(u.Lk, Lk); gl.drawArrays(gl.TRIANGLES, 0, 3); k.drawImage(c, 0, 0, bw, bh);
  }
  /* Ohne WebGL: das Mondbild einmal vorgerechnet, dazu ein heller Kreis */
  ersatz(i0 = 0, j0 = 0, w = this.k.nx, h = this.k.ny) {
    const { k: K, H, B } = this; if (!this.e) { this.e = W2.leinwand(K.nx, K.ny); } else if (!i0 && !j0 && w === K.nx) { this.e.width = K.nx; this.e.height = K.ny; } const x = W2.stift(this.e, 1), I = x.createImageData(w, h), D = I.data, { korn } = W2.kacheln();
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = ((j + j0) * K.nx + i + i0) * 4, o = (j * w + i) * 4, l = (.2 + .75 * B[q] / 255) * (.5 + .5 * B[q + 1] / 255) + (korn[((j + j0) & 511) * 512 + ((i + i0) & 511)] - .5) * .1, e = H[q + 3] / 255; const s = this.D.schnee ? 1.32 : 1; D[o] = 14 + 96 * l * s + 16 * e; D[o + 1] = 17 + 104 * l * s + 18 * e; D[o + 2] = 22 + 108 * l * s * (s > 1 ? 1.08 : 1) + 24 * e; D[o + 3] = 255; }
    x.putImageData(I, i0, j0);
  }
  zeig2d(k, S, kx, ky, w, h, bw, bh) {
    if (!this.e) this.ersatz(); const s = bw / w; k.fillStyle = '#12161b'; k.fillRect(0, 0, bw, bh); k.save(); k.scale(s, s); k.translate(-kx, -ky); k.drawImage(this.e, -1.5, -1.5, this.k.nx * 3, this.k.ny * 3); k.drawImage(this.t, 0, 0, this.k.w, this.k.h);
    for (const l of S.lichter) if (l.k > .01) { const q = k.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * .8), a = Math.min(.55, l.k * .5); q.addColorStop(0, `rgba(196,184,152,${a})`); q.addColorStop(.6, `rgba(196,184,152,${a * .4})`); q.addColorStop(1, 'rgba(196,184,152,0)'); k.globalCompositeOperation = 'lighter'; k.fillStyle = q; k.fillRect(kx, ky, w, h); k.globalCompositeOperation = 'source-over'; }
    k.restore();
  }
}

/* ----- Die Tuschezeichnung der Dinge am Boden ----- */
function zeichneDinge(k, S, zb) {
  const K = S.karte, D = K.D; W2.malen(D.saat, zb, () => {
    const R = wuerfler(D.saat + 5), { strich, flaeche, umriss, rund, linie, koerper } = W2, HELL = '#b9b19c', HOLZ = '#7d6f5a', BRETT = '#8d7f67', EISEN = '#5d5a55', entlang = (p, schritt, f) => { let rest = 0, n = 0; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], l = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax); let t = rest; for (; t < l; t += schritt) f(ax + (bx - ax) * t / l, ay + (by - ay) * t / l, a, n++); rest = t - l; } };
    /* Steine, dürres Gras, Splitter */
    for (let i = 0; i < K.w * K.h / 1500; i++) { const x = R() * K.w, y = R() * K.h, s = K.stoff(x, y); if (s === STOFF.eis || s === STOFF.diele || K.fest(x, y) || s === STOFF.kohle || s === STOFF.dach || s === STOFF.pflaster && R() < .85) continue; if (R() < .55) { const n = 2 + R() * 3 | 0; for (let j = 0; j < n; j++) { const a = -1.9 + R() * 1.1, l = 4 + R() * 6; strich(k, [[x + j * 1.6, y], [x + j * 1.6 + Math.cos(a) * l * .6, y + Math.sin(a) * l * .7], [x + j * 1.6 + Math.cos(a) * l * 1.3, y + Math.sin(a) * l]], 1.3, 'an', R() < .4 ? '#a39c89' : '#2a2824'); } } else { const r = 1 + R() * 1.8; flaeche(k, rund(x, y, r + .7, r, 6), '#211f1c'); flaeche(k, rund(x - .4, y - .5, r * .7, r * .6, 5), '#8a8475'); } }
    /* Risse im Eis */
    for (const [x, y, r, t, e] of K.trichter) if (e) for (let i = 0; i < 9; i++) { const a = R() * 6.28, b = a + 1.4 + R() * 1.6, q = r * .5; strich(k, [[x + Math.cos(a) * q * R(), y + Math.sin(a) * q * R()], [x + (R() - .5) * q, y + (R() - .5) * q], [x + Math.cos(b) * q, y + Math.sin(b) * q]].map(v => K.stoff(...v) === STOFF.eis ? v : [x + (R() - .5) * 10, y + (R() - .5) * 10]), 1, 'spitz', R() < .5 ? '#cfd2cd' : '#3b434a'); }
    if (D.kasten) zeichneHafen(k, S, R);
    /* Gräben: Laufbretter, Verschalung, Sandsäcke auf der Brustwehr */
    for (const G of D.graben || []) { const flach = G.t < 20, s = G.b / 2; entlang(G.p, flach ? 13 : 8.5, (x, y, a) => { if (flach && R() < .45) return; const c = Math.cos(a), q = Math.sin(a), b = flach ? 6 + R() * 4 : 10, d = (R() - .5) * .14, X = x + (R() - .5) * 2, Y = y + (R() - .5) * 2, u = -Math.sin(a + d), v = Math.cos(a + d), p = [[X + u * b - c * 2.6, Y + v * b - q * 2.6], [X + u * b + c * 2.6, Y + v * b + q * 2.6], [X - u * b + c * 2.6, Y - v * b + q * 2.6], [X - u * b - c * 2.6, Y - v * b - q * 2.6]]; k.beginPath(); p.forEach(z => k.lineTo(...z)); k.closePath(); k.fillStyle = '#1d1a17'; k.fill(); k.beginPath(); p.map(([A, B]) => [X + (A - X) * .86, Y + (B - Y) * .82]).forEach(z => k.lineTo(...z)); k.closePath(); k.fillStyle = R() < .5 ? HOLZ : BRETT; k.fill(); });
      if (!flach) for (const o of [-1, 1]) { entlang(G.p, 15, (x, y, a) => { const X = x - Math.sin(a) * (s + 6) * o, Y = y + Math.cos(a) * (s + 6) * o; sack(k, X + (R() - .5) * 3, Y + (R() - .5) * 3, a + (R() - .5) * .3, R); }); entlang(G.p, 22, (x, y, a) => flaeche(k, rund(x - Math.sin(a) * (s - 5) * o, y + Math.cos(a) * (s - 5) * o, 2.3, 2.3, 6), '#1c1916')); } }
    for (const G of D.damm || []) for (const o of [-3.4, 3.4]) entlang(G.p, 12.5, (x, y, a) => sack(k, x - Math.sin(a) * o + (R() - .5) * 2, y + Math.cos(a) * o + (R() - .5) * 2, a + (R() - .5) * .25, R));
    /* Zerschossener Wald: Stümpfe, Splitterkränze, gestürzte Stämme */
    for (const [x, y, r, h] of K.staemme) { if (R() < .5) { const a = R() * 6.28, l = 38 + R() * 46, c = Math.cos(a), q = Math.sin(a), p = [[x + c * 9, y + q * 9], [x + c * l * .5 + (R() - .5) * 6, y + q * l * .5 + (R() - .5) * 6], [x + c * l, y + q * l]]; strich(k, p, 9 * zb * .8, 'an', '#1b1815'); strich(k, p.map(([A, B]) => [A - .9, B - 1.1]), 5.6 * zb * .8, 'an', HOLZ); strich(k, p.map(([A, B]) => [A + 1, B + .6]), 1.2, 'an', '#2a2521'); for (let i = 0; i < 3; i++) { const t = .35 + R() * .5, b = a + (R() < .5 ? .8 : -.8), X = x + c * l * t, Y = y + q * l * t; strich(k, [[X, Y], [X + Math.cos(b) * 9, Y + Math.sin(b) * 9], [X + Math.cos(b) * 16, Y + Math.sin(b) * 15]], 2.6, 'an', '#1f1b18'); } }
      const z = Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283, q = r * (i % 2 ? 1.5 + R() * .5 : .95); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }); k.beginPath(); z.forEach(v => k.lineTo(...v)); k.closePath(); k.fillStyle = '#191613'; k.fill(); k.beginPath(); z.map(([A, B]) => [x + (A - x) * .74, y + (B - y) * .74]).forEach(v => k.lineTo(...v)); k.closePath(); k.fillStyle = h > 34 ? '#a3937a' : '#877a66'; k.fill(); for (let i = 1; i < 3; i++) umriss(k, rund(x + .3, y, r * .24 * i, r * .22 * i, 7), 1, 1, '#4a4036'); }
    /* Stacheldraht: drei Reihen Pfähle, dazwischen Rollen und Spanndrähte */
    for (const G of D.draht || []) { const drin = (x, y) => K.stoff(x, y) === STOFF.draht; for (const o of [-1, 0, 1]) { const O = o * G.b * .31, pf = []; entlang(G.p, 31, (x, y, a) => pf.push([x - Math.sin(a) * O + (R() - .5) * 7, y + Math.cos(a) * O + (R() - .5) * 7]));
      for (let i = 1; i < pf.length; i++) { const [a, b] = [pf[i - 1], pf[i]]; if (!drin((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue; for (let j = 0; j < 2; j++) { const p = [a, [(a[0] + b[0]) / 2 + (R() - .5) * 8, (a[1] + b[1]) / 2 + (R() - .5) * 10], b]; strich(k, p.map(([X, Y]) => [X + 1, Y + 1.6]), 1.7, 'gleich', '#121110'); strich(k, p, 1.35, 'gleich', R() < .5 ? HELL : '#8f8a7d'); }
        for (let t = 0; t < 1; t += .2) { const X = misch(a[0], b[0], t) + (R() - .5) * 4, Y = misch(a[1], b[1], t) + (R() - .5) * 5, r = 6.5 + R() * 3; if (!drin(X, Y)) continue; k.lineWidth = 1.5; k.strokeStyle = '#141210'; k.beginPath(); k.ellipse(X + .9, Y + 1.5, r, r * .86, R() * 3, R(), 5 + R() * 1.6); k.stroke(); k.lineWidth = .95; k.strokeStyle = R() < .4 ? HELL : '#7f7a6d'; k.beginPath(); k.ellipse(X, Y, r, r * .86, R() * 3, R(), 5 + R() * 1.6); k.stroke(); for (let q = 0; q < 2; q++) { const w = R() * 6.28, A = X + Math.cos(w) * r, B = Y + Math.sin(w) * r * .86; k.strokeStyle = HELL; k.lineWidth = 1; k.beginPath(); k.moveTo(A - 1.8, B - 1.6); k.lineTo(A + 1.8, B + 1.6); k.stroke(); } } }
      for (const [x, y] of pf) if (drin(x, y)) { const a = R() * 3; for (const w of [a, a + 1.5]) { const c = Math.cos(w) * 7, q = Math.sin(w) * 7; strich(k, [[x - c, y - q], [x, y], [x + c, y + q]], 4.6, 'gleich', '#171411'); strich(k, [[x - c, y - q - .7], [x, y - .7], [x + c, y + q - .7]], 2, 'gleich', HOLZ); } } }
      for (const [x, r] of G.luecke || []) { let y = 0, m = 1e9; entlang(G.p, 4, (X, Y) => { if (Math.abs(X - x) < m) { m = Math.abs(X - x); y = Y; } }); for (const s of [-1, 1]) { const X = x + s * (r + 2), Y = y + s * 4; strich(k, [[X, Y + 8], [X + 1, Y], [X, Y - 9]], 5.4, 'gleich', '#171411'); strich(k, [[X - .6, Y + 7], [X + .4, Y], [X - .6, Y - 8]], 2.6, 'gleich', BRETT); if (s > 0) { flaeche(k, [[X, Y - 9], [X + 9, Y - 13], [X + 15, Y - 8], [X + 8, Y - 5]], '#1c1916'); flaeche(k, [[X + 1, Y - 9.4], [X + 8.4, Y - 12], [X + 13.4, Y - 8.2], [X + 7.6, Y - 6]], '#d8d0bb'); } } } }
    /* Kisten, Kartuschen, verlorene Spaten */
    for (let i = 0; i < (D.kasten ? 0 : 26); i++) { const x = 40 + R() * (K.w - 80), y = 160 + R() * (K.h - 300), a = R() * 6.28; if (K.stoff(x, y) || K.fest(x, y)) continue; const c = Math.cos(a), q = Math.sin(a); if (R() < .5) { strich(k, [[x, y], [x + c * 10, y + q * 10], [x + c * 20, y + q * 20]], 5, 'gleich', '#1b1815'); strich(k, [[x, y - .6], [x + c * 19, y + q * 19 - .6]], 2.4, 'gleich', '#94835f'); } else { strich(k, [[x, y], [x + c * 22, y + q * 22]], 3.4, 'gleich', '#1b1815'); strich(k, [[x, y - .4], [x + c * 21, y + q * 21 - .4]], 1.5, 'gleich', BRETT); flaeche(k, rund(x + c * 26, y + q * 26, 6, 5, 7), '#1b1815'); flaeche(k, rund(x + c * 26 - .5, y + q * 26 - .6, 4.4, 3.4, 7), EISEN); } }
    if (S.D.tank) tankVonOben(k, S.D.tank, R); if (S.D.wrack) (S.D.wrack.typ === 'nieuport' ? wrackNieuport : wrack)(k, S.D.wrack, R);
  });
}
function sack(k, x, y, a, R) { const c = Math.cos(a), q = Math.sin(a), p = [[-7, -2.6], [-6, -4], [0, -4.4], [6, -4], [7.2, -2], [7, 2.6], [5.6, 4.2], [0, 4.4], [-6, 4], [-7.2, 2.4]], f = s => p.map(([u, v]) => [x + (u * c - v * q) * s, y + (u * q + v * c) * s]); W2.flaeche(k, f(1.08), '#1a1714'); W2.flaeche(k, f(.84).map(([A, B]) => [A - .5, B - .6]), R() < .5 ? '#877d68' : '#756c5b'); W2.strich(k, [[x + c * 3.4 - q * -2, y + q * 3.4 + c * -2], [x + c * 3 - q * 2.4, y + q * 3 + c * 2.4]], 1, 'an', '#2b2621'); }
/* Der Zweisitzer von oben, gebrochen: Bespannung mit Rippen und Tatzenkreuzen, die rechte Fläche liegt daneben. x zeigt zum Motor */
function wrack(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, T = '#8b8876', INK = '#171411', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); };
  const kreuz = (x, y, s) => { feld([[x - s * 1.12, y - s * 1.12], [x + s * 1.12, y - s * 1.12], [x + s * 1.12, y + s * 1.12], [x - s * 1.12, y + s * 1.12]], '#cfc8b4'); for (let i = 0; i < 4; i++) { k.save(); k.translate(x, y); k.rotate(i * Math.PI / 2); k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(s * .55, -s * .16, s, -s * .5); k.lineTo(s, s * .5); k.quadraticCurveTo(s * .55, s * .16, 0, 0); k.fillStyle = INK; k.fill(); k.restore(); } };
  const flaeche_ = (l, riss) => { const P = [[14, 0], [15, l * .8], [10, l * .97], [2, l], [-10, l * .97], [-16, l * .84], [-14, 0]]; feld(P.map(([u, v]) => [u * 1.06, v * 1.012]), INK); feld(P.map(([u, v]) => [u * .95, v * .985]), T); for (let v = 7; v < l * .95; v += 7.5) linie(k, -13, v, 13, v + (R() - .5), 1.1, 'gleich', '#45423a'); linie(k, 9, 2, 9, l * .93, 1.4, 'gleich', '#35322b'); linie(k, -8, 2, -8, l * .93, 1.2, 'gleich', '#35322b'); kreuz(0, l * .7, 9); for (const [u, v, r] of riss) { const p = rund(u, v, r, r * 1.3, 9).map(([A, B]) => [A + (R() - .5) * r * .7, B + (R() - .5) * r * .7]); flaeche(k, p, '#191614'); for (let i = -1; i < 2; i++) linie(k, u - r, v + i * 5, u + r, v + i * 5, 1.2, 'gleich', '#7a6b52'); } };
  k.save(); k.translate(x, y); k.rotate(a); k.scale(1.45, 1.45);
  /* Dunkler Fleck aus Öl und verbrannter Erde */
  flaeche(k, rund(24, 6, 46, 34, 14).map(([A, B]) => [A + (R() - .5) * 12, B + (R() - .5) * 12]), 'rgba(16,15,14,.62)');
  k.save(); k.translate(16, 9); k.rotate(.16); flaeche_(76, [[4, 22, 7], [-6, 47, 6]]); k.restore();
  k.save(); k.translate(20, -9); k.rotate(.42); k.scale(1, -1); flaeche_(58, [[2, 18, 9], [6, 40, 5]]); k.restore();
  /* Rumpf */
  const ru = [[44, -6], [46, 0], [44, 6], [30, 9], [4, 9], [-30, 6], [-62, 2.6], [-62, -2.6], [-30, -6], [4, -9], [30, -9]]; flaeche(k, ru.map(([u, v]) => [u * 1.03, v * 1.14]), INK); flaeche(k, ru.map(([u, v]) => [u * .98, v * .86]), '#777462'); for (const u of [-50, -40, -30, -20]) linie(k, u, -6, u, 6, 1.1, 'gleich', '#3b382f');
  for (const [A, B, C] of [[-62, -4, -22], [-62, 4, 22]]) { feld([[A + 12, B], [A + 4, C], [A - 8, C], [A - 8, B]], INK); feld([[A + 10, B], [A + 3, C * .93], [A - 6, C * .93], [A - 6, B]], T); } strich(k, [[-50, 0], [-60, 0], [-72, 1]], 3.2, 'gleich', INK);
  flaeche(k, rund(6, 0, 7.4, 6.4, 9), INK); flaeche(k, rund(-12, 0, 8, 6.8, 9), INK); umriss(k, rund(-12, 0, 8.6, 7.4, 10), 2.2, 1, '#a39a84'); flaeche(k, rund(6, 0, 3.4, 3, 7), '#4b3c2d');
  /* Motor: sechs Zylinder, geborstene Schraube */
  for (let i = 0; i < 6; i++) { flaeche(k, rund(20 + i * 4.4, 0, 2.3, 3.4, 7), '#141210'); flaeche(k, rund(20 + i * 4.4 - .3, -.5, 1.4, 2.2, 6), '#8d897c'); } strich(k, [[46, 0], [49, 14], [46, 30]], 6.4, 'an', INK); strich(k, [[46, 0], [48.4, 13], [45.6, 28]], 3.6, 'an', '#7a6243'); strich(k, [[46, 0], [48, -7], [45, -14]], 6, 'gleich', INK); strich(k, [[46, 0], [47.6, -7], [44.8, -13]], 3.4, 'gleich', '#7a6243');
  for (const [u, v, A, B] of [[14, 9, 20, 34], [28, 9, 31, 36], [14, -9, 30, -30], [30, -9, 42, -26]]) linie(k, u, v, A, B, 1, 'gleich', '#1a1815'); k.restore();
}
/* ===== ZU FUSS: Figuren von oben =====
   Gezeichnet in Spielpunkten, Blick nach rechts (+x), mit Tuscherand. Helligkeit l aus dem Licht am Ort. */
const TON = (h, l) => { const [r, g_, b] = TONE[h] ??= [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), k = .3 + .72 * l; return `rgb(${r * k + 8 * (1 - l) | 0},${g_ * k + 11 * (1 - l) | 0},${b * k + 18 * (1 - l) | 0})`; }, TONE = {};
const TRACHT = {
  held: { mantel: '#5b4634', arm: '#6a523c', hose: '#4a4339', kopf: '#4a3728', haube: 1, schal: '#ddd3bb', haut: '#b79a7c' },
  egon: { mantel: '#4f4a44', arm: '#5d564e', hose: '#5e5f58', kopf: '#3e3229', haube: 1, kragen: '#92826a', haut: '#ab937a', verband: 1 },
  /* Goole 1916: Hannes und Tiedens in gestohlenen Arbeitsjacken, Bahnwächter, Hafenpolizist, Kohlenleute, eine Frau im Umschlagtuch */
  jacke: { mantel: '#4d4a44', arm: '#58544c', hose: '#3c3934', kopf: '#6b5b45', muetze: 1, schal: '#8d3d2a', haut: '#b79a7c' }, tiedens: { mantel: '#3a4148', arm: '#454c53', hose: '#35332f', kopf: '#4a4a48', muetze: 1, haut: '#b2977b' },
  bahn: { mantel: '#6a5f4e', arm: '#74684f', hose: '#403b33', kopf: '#2f2d2a', muetze: 1, haut: '#a98c6e' }, bobby: { mantel: '#2f3a4a', arm: '#374357', hose: '#262c36', kopf: '#28313f', bobby: 1, haut: '#b2947a', gurt: '#17191c' }, kohle: { mantel: '#4a443c', arm: '#6d5f50', hose: '#3a352f', kopf: '#554a3a', muetze: 1, haut: '#8b7058' }, frau: { mantel: '#6d4a42', arm: '#6d4a42', hose: '#4a4038', kopf: '#6d4a42', haut: '#c0a386' },
  /* Bullecourt 1917: Hannes in einer geliehenen Feldbluse, der Patrouillengänger Rieck, der englische Flieger ohne Helm, die Streife mit geschwärzten Gesichtern */
  feldmuetze: { mantel: '#5c6156', arm: '#686d60', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c' }, rieck: { mantel: '#50564c', arm: '#5b6156', hose: '#42463f', kopf: '#4d5247', muetze: 1, haut: '#8f7660', gurt: '#2c261d' },
  garland: { mantel: '#5a3f2c', arm: '#674a34', hose: '#75694c', kopf: '#6b4d30', kragen: '#8b7a5e', haut: '#bfa184' }, streifer: { mantel: '#655b41', arm: '#6f6447', hose: '#5b523c', kopf: '#3f3a2f', muetze: 1, haut: '#5b4a3c' },
  /* Berlin 1918: Hannes im Offiziersmantel mit und ohne Achselstücke, Matrosen und Soldaten mit roter Binde, Leute im Umzug, Frauen in der Schlange */
  heimkehrer: { mantel: '#666b5e', arm: '#72786a', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c', achsel: 1, gurt: '#3a2a1c' }, heimkehrer0: { mantel: '#666b5e', arm: '#72786a', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c', gurt: '#3a2a1c' },
  matrose18: { mantel: '#2d3646', arm: '#364154', hose: '#252c38', kopf: '#2b3342', muetze: 1, haut: '#b2947a', binde: 1, kragen: '#8f98a2' }, soldat18: { mantel: '#5d6153', arm: '#686d5d', hose: '#474b41', kopf: '#575b4e', muetze: 1, haut: '#a98c6e', binde: 1 },
  genosse: { mantel: '#4b443b', arm: '#575045', hose: '#38332c', kopf: '#5b5040', muetze: 1, haut: '#a98c6e', binde: 1 }, vater: { mantel: '#3d3a37', arm: '#494540', hose: '#34312d', kopf: '#6a5a44', muetze: 1, haut: '#b2937a', binde: 1, schal: '#6f7f86' },
  fahne: { mantel: '#3f3a35', arm: '#4a443d', hose: '#33302b', kopf: '#54493a', muetze: 1, haut: '#a98c6e', fahne: 1 }, frau18: { mantel: '#4c4a4f', arm: '#4c4a4f', hose: '#3a383c', kopf: '#7b7264', haut: '#c0a386' }, leiermann: { mantel: '#5d5648', arm: '#676050', hose: '#443f35', kopf: '#3a342b', muetze: 1, haut: '#a98c6e', leier: 1 }, kalle: { mantel: '#75624a', arm: '#7d6a50', hose: '#4d4336', kopf: '#4f5a63', muetze: 1, haut: '#c4a588', klein: 1 },
  /* Lichtenberg 1919: Willi erst in der Joppe mit Binde, dann in Hannes' Fliegerjacke; Erwin; Freikorps mit Stahlhelm, ihr Hauptmann in Feldmütze */
  held19: { mantel: '#4e3a2a', arm: '#5a4432', hose: '#38352f', kopf: '#4a3728', haut: '#b79a7c', kragen: '#7d6a4e', schal: '#ddd3bb' }, zivil19: { mantel: '#4a4a46', arm: '#565650', hose: '#38352f', kopf: '#6a5c46', muetze: 1, haut: '#b79a7c', schal: '#8d8471' }, zivil19h: { mantel: '#8a7f68', arm: '#978b72', hose: '#38352f', kopf: '#4a3728', haut: '#b79a7c' }, willi19: { mantel: '#5a4d3c', arm: '#665844', hose: '#3a352d', kopf: '#4b4f55', muetze: 1, haut: '#ae9076', binde: 1 }, willi19j: { mantel: '#4e3a2a', arm: '#5a4432', hose: '#3a352d', kopf: '#6a5c46', muetze: 1, haut: '#ae9076', kragen: '#7d6a4e' },
  erwin: { mantel: '#6b6a5c', arm: '#767566', hose: '#4a4338', kopf: '#3e4650', muetze: 1, haut: '#c2a285', klein: 1, binde: 1 }, erwin0: { mantel: '#6b6a5c', arm: '#767566', hose: '#4a4338', kopf: '#3e4650', muetze: 1, haut: '#c2a285', klein: 1 },
  freikorps: { mantel: '#5d6153', arm: '#686d5d', hose: '#474b41', kopf: '#59604f', stahl: 1, haut: '#a98c6e', gurt: '#2c261d' }, hauptmann: { mantel: '#666b5e', arm: '#72786a', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c', achsel: 1, gurt: '#2c1c12' }, frau19: { mantel: '#5f5348', arm: '#6b5e52', hose: '#3a332d', kopf: '#8a7f6c', haut: '#c0a386' }, kind: { mantel: '#7d6f5a', arm: '#88795f', hose: '#4d4336', kopf: '#a08a5e', haut: '#cbab8e', klein: 1 }, alter: { mantel: '#48443d', arm: '#534e46', hose: '#34312c', kopf: '#a9a498', haut: '#b2977b' },
  /* Lettisches Dorf: Hannes im Mantel der Eisernen Division, die Lehrerin, Bauern im Schafpelz, eine Kuh */
  balte: { mantel: '#666b5e', arm: '#72786a', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c', schal: '#8d8471' }, marta: { mantel: '#54606b', arm: '#606d78', hose: '#3a4048', kopf: '#c9b98c', haut: '#c8a98c', schal: '#ddd3bb' }, pelz: { mantel: '#8b7d62', arm: '#968769', hose: '#4a4236', kopf: '#4c3d2d', haut: '#a98c6e', kragen: '#b8ac90' }, baeuerin: { mantel: '#6d5a4a', arm: '#6d5a4a', hose: '#4a3f36', kopf: '#ddd3bb', haut: '#c0a386' }, kuh: { mantel: '#6d4632', arm: '#6d4632', hose: '#4a2f22', kopf: '#6d4632', haut: '#b79a7c', kuh: 1 },
  /* München 1923: Marschierer in Windjacke, Landespolizei, Bürger mit Hut, der Junge mit Schulmütze, der Verwundete im Ledermantel */
  marsch: { mantel: '#7d7862', arm: '#88826b', hose: '#5a5646', kopf: '#6f6b56', muetze: 1, haut: '#b2947a', hakenbinde: 1, gurt: '#3a2a1c' }, polizei23: { mantel: '#46564a', arm: '#516256', hose: '#333c35', kopf: '#4c554a', stahl: 1, haut: '#b2947a', gurt: '#1b1713' }, buerger: { mantel: '#4c4841', arm: '#575249', hose: '#35322d', kopf: '#38342e', hut: 1, haut: '#b79a7c' }, dame: { mantel: '#6a4f4a', arm: '#755852', hose: '#3a2f2d', kopf: '#54414a', hut: 1, haut: '#c8a98c' }, junge23: { mantel: '#5c5a4c', arm: '#676556', hose: '#8b8168', kopf: '#6d2f2a', muetze: 1, haut: '#cbab8e', klein: 1, verbandarm: 1 }, leder23: { mantel: '#3a2c22', arm: '#463528', hose: '#5a5646', kopf: '#59604f', stahl: 1, haut: '#b79a7c', hakenbinde: 1, gurt: '#1b130d' },
  /* Wedding 1929: Schutzpolizei in Blau mit Tschako, die Ärztin im hellen Mantel mit Tasche */
  /* Treptow, 30. Juni 1934: Hannes in Hemdsärmeln, Willi in Braun, im Unterhemd und in fremder Hose, die Männer in Schwarz, der Mann mit dem Schulheft, Frau Zabel, Laubenleute, einer im Schlafanzug */
  held34: { mantel: '#c4baa0', arm: '#cdc4ac', hose: '#4a4339', kopf: '#4a3728', haut: '#b79a7c', gurt: '#4a3a2a' }, willi34: { mantel: '#7d5e38', arm: '#8a6942', hose: '#5b4a31', kopf: '#5e4a35', haut: '#ae9076', gurt: '#2c1c12', hakenbinde: 1 }, willi34h: { mantel: '#d3ccb8', arm: '#ae9076', hose: '#5b4a31', kopf: '#5e4a35', haut: '#ae9076' }, willi34z: { mantel: '#7f8f96', arm: '#8b9ba1', hose: '#4c4a45', kopf: '#5e4a35', haut: '#ae9076' },
  schwarz34: { mantel: '#1d1e21', arm: '#26272b', hose: '#17181b', kopf: '#1a1a1d', muetze: 1, haut: '#b2947a', gurt: '#0b0b0c', hakenbinde: 1 }, ledermantel: { mantel: '#3a322b', arm: '#453c33', hose: '#24221f', kopf: '#5b5040', muetze: 1, haut: '#b2947a' }, nickel34: { mantel: '#cfc7b2', arm: '#b2947a', hose: '#3c3a36', kopf: '#a98c70', haut: '#b2947a', gurt: '#6a4a30' }, zabel34: { mantel: '#2a292c', arm: '#333236', hose: '#222124', kopf: '#8d887d', haut: '#c0a386' },
  laubner34: { mantel: '#a9a690', arm: '#b2947a', hose: '#5c5a4e', kopf: '#c9b47c', muetze: 1, haut: '#b2947a' }, laubnerin34: { mantel: '#8d5a4c', arm: '#c0a386', hose: '#8d5a4c', kopf: '#c4ab74', muetze: 1, haut: '#c0a386' }, gefang34: { mantel: '#c3bfb2', arm: '#b7b3a6', hose: '#c3bfb2', kopf: '#7a6a52', haut: '#b79a7c' }, kind34: { mantel: '#8a9a9c', arm: '#c9a98c', hose: '#5a5648', kopf: '#b59a63', haut: '#cbab8e', klein: 1 },
  schupo: { mantel: '#33405a', arm: '#3c4a66', hose: '#262e40', kopf: '#1c2026', stahl: 1, haut: '#b2947a', gurt: '#101215' }, aerztin: { mantel: '#b9b09c', arm: '#c4bba6', hose: '#4a4440', kopf: '#3a2a22', haut: '#c8a98c', schal: '#7d3a34' },
  b: { mantel: '#776b4c', arm: '#85784f', hose: '#6a6148', kopf: '#6d6a50', helm: 1, haut: '#a98c6e', gurt: '#4a412c' },
};
/* o: { wer, l, gewehr, tot, t } */
function mensch(k, m, o) {
  const T = TRACHT[o.wer], l = o.l, INK = '#0f0e0d', c = h => TON(h, l), glied = (p, w, f) => { k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); p.forEach(q => k.lineTo(q[0], q[1])); k.lineWidth = w + 2.2; k.strokeStyle = INK; k.stroke(); k.lineWidth = w; k.strokeStyle = c(f); k.stroke(); }, oval = (x, y, a, b, f, r = 1.2) => { k.beginPath(); k.ellipse(x, y, a + r, b + r, 0, 0, 7); k.fillStyle = INK; k.fill(); k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fillStyle = c(f); k.fill(); };
  if (T.kuh) return kuh(k, m, c, INK, o.t);
  if (T.ziege) return ziegeBild(k, m, c, INK, T);
  const f = Math.sin(m.schritt * Math.PI), ge = m.v > 5 ? 1 : 0, s = (1 + m.hoch / 24 * .1) * (T.klein ? .78 : 1); k.save(); k.translate(m.x, m.y); k.rotate(o.tot ? (m.fa ?? m.a) + .5 : m.a); k.scale(s, s);
  const waffe = (x, y, a) => { if (o.waffe === 'laterne') { oval(x + 2, y, 3.2, 3.2, '#8a6a3a', 1); k.beginPath(); k.arc(x + 2, y, 1.7, 0, 7); k.fillStyle = '#ffe9b0'; k.fill(); return; } if (o.waffe === 'knueppel') return; if (WAFFENBILD[o.waffe]) { k.save(); k.translate(x, y); k.rotate(a); WAFFENBILD[o.waffe](glied, oval, k, c); k.restore(); return; } if (o.waffe === 'keule') { glied([[-3, 0], [8, 1.4]], 2.2, '#6e4f33'); oval(10, 1.8, 3, 2.7, '#55534c', 1); return; } k.save(); k.translate(x, y); k.rotate(a); if (o.waffe === 'lewis' || o.waffe === 'mg14') { glied([[-9, 0], [2, 0]], 3, '#5a4430'); glied([[2, 0], [23, 0]], o.waffe === 'lewis' ? 4.4 : 3.4, '#4c4e4d'); if (o.waffe === 'lewis') oval(3, 0, 5.4, 5.4, '#585a56', 1); else oval(3, 4, 3.4, 2.4, '#4a4c4a', 1); } else if (o.waffe === 'enfield') { glied([[-9, 0], [14, 0]], 2.4, '#6e4f33'); glied([[14, 0], [21, 0]], 1.2, '#55575a'); } else { glied([[0, 0], [7, 0]], 1.9, '#4a4c50'); } k.restore(); };
  if (o.tot || m.hoch < 10) { // liegend
    const z = o.tot ? .4 : 0, a = ge ? f * 5 : 0; glied([[-8, -3.4], [-17, -5.4 - z * 6 - a * .4], [-26 + a, -6 - z * 4]], 4.8, T.hose); glied([[-8, 3.4], [-17, 5.6 + z * 9 - a * .4], [-26 - a, 5 + z * 14]], 4.8, T.hose); if (T.verband) glied([[-13, 4.6], [-17, 5.6]], 5.4, '#d9d0bb'), oval(-15, 5.4, 1.7, 1.3, '#7e2a1f', 0);
    if (o.haelt) { glied([[4, -6], [12, -9], [20, -5]], 3.8, T.arm); glied([[4, 6], [12, 9], [20, 5]], 3.8, T.arm); } else if (!o.tot) { waffe(o.waffe === 'p08' || o.waffe === 'webley' ? 19 : 12, 2.5, 0); glied([[4, -6], [11, -8 + a * .3], [17 + a * .6, -4]], 3.8, T.arm); glied([[4, 6], [10, 8], [o.waffe ? 17 : 15 - a * .6, 3]], 3.8, T.arm); } else { glied([[4, -6], [9, -14], [4, -20]], 3.8, T.arm); glied([[4, 6], [14, 9], [21, 14]], 3.8, T.arm); }
    oval(-1.5, 0, 10.5, 7.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.5; k.beginPath(); k.moveTo(-6, -6); k.lineTo(4, 5); k.moveTo(-6, 6); k.lineTo(4, -5); k.stroke(); } if (T.kragen) oval(7, 0, 3.4, 5.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, 5, 0, o.t, ge); kopf(k, T, c, INK, o.tot ? 12.5 : 11, o.tot ? 2 : 0, l, o.tot);
  } else { // geduckt, stehend
    const kn = m.hoch < 18 && !ge, w = kn ? 5 : 4.4; if (kn) { glied([[-2, 4], [-11, 5], [-18, 4]], 4.8, T.hose); glied([[-1, -5], [6, -7]], 5, T.hose); } else for (const q of [-1, 1]) { glied([[-1, 3.6 * q], [f * q * 8 * ge, 4 * q]], 4.6, T.hose); oval(f * q * 9 * ge + 2.4, 4 * q, 3.6, 2.5, '#38312a'); }
    if (o.haende) { glied([[1, -8], [5, -15], [11, -17]], 4, T.arm); glied([[1, 8], [5, 15], [11, 17]], 4, T.arm); oval(12, -17, 2.2, 2.2, T.haut); oval(12, 17, 2.2, 2.2, T.haut); }
    else if (o.haelt) { glied([[1, -8], [10, -7], [18, -3]], 4, T.arm); glied([[1, 8], [10, 7], [18, 3]], 4, T.arm); }
    else if (o.wurf < .4) { glied([[1, 8], [-4 + o.wurf * 50, 12], [-8 + o.wurf * 70, 10]], 4, T.arm); glied([[1, -8], [8, -9], [13, -8]], 4, T.arm); }
    else if (o.zielt || o.waffe && o.waffe !== 'p08') { const lg = o.waffe === 'enfield' || o.waffe === 'lewis' || o.waffe === 'mg14' || !!WAFFENBILD[o.waffe]; if (lg) waffe(o.zielt ? 13 : 9, o.zielt ? 4 : 3, o.zielt ? 0 : -.55); else waffe(18, 4, 0); glied([[1, -8], [9, -6], lg ? o.zielt ? [18, 2] : [14, -1] : [16, 3]], 4, T.arm); glied([[0, 8], [6, 9], lg ? [6, 4] : [16, 4.4]], 4, T.arm); }
    else { waffe(11, 9, -.2); glied([[0, -8], [4 - f * 4 * ge, -11], [9 - f * 6 * ge, -9]], 4, T.arm); glied([[0, 8], [5 + f * 3 * ge, 11], [11 + f * 2 * ge, 9]], 4, T.arm); }
    oval(-1.5, 0, 7, w * 2.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.6; k.beginPath(); k.moveTo(-6, -5); k.lineTo(3, 3); k.moveTo(-6, 5); k.lineTo(3, -3); k.stroke(); oval(-7, 0, 2.6, 5, T.gurt, .9); } if (T.kragen) oval(1, 0, 4, 6.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, -1, 0, o.t, ge);
    if (T.hakenbinde) { glied([[.4, -8.6], [3.6, -9.8]], 4.8, '#a3301f'); k.fillStyle = '#e6decb'; k.beginPath(); k.arc(2, -9.2, 2, 0, 7); k.fill(); k.strokeStyle = '#120f0d'; k.lineWidth = .7; k.save(); k.translate(2, -9.2); k.rotate(.78); k.beginPath(); for (let q = 0; q < 4; q++) { k.moveTo(0, 0); k.lineTo(1.25, 0); k.lineTo(1.25, 1.1); k.rotate(1.5708); } k.stroke(); k.restore(); }
    if (T.binde) glied([[.4, -8.6], [3.6, -9.8]], 4.6, '#a3301f'); if (T.achsel) for (const q of [-1, 1]) { glied([[-1, 4.6 * q], [-.6, 8.4 * q]], 2.6, '#d6d2c0'); k.strokeStyle = c('#8d6f3a'); k.lineWidth = .8; k.beginPath(); k.moveTo(-1, 5 * q); k.lineTo(-.6, 8.4 * q); k.stroke(); }
    if (T.leier) { k.fillStyle = INK; k.fillRect(9, -14, 21, 28); k.fillStyle = c('#7a4b2c'); k.fillRect(10.5, -12.5, 18, 25); k.fillStyle = c('#c7a35c'); k.fillRect(12.5, -10, 3, 20); for (let i = -9; i < 10; i += 3.6) { k.fillStyle = c('#d8c79a'); k.fillRect(19, i, 6, 1.8); } const w = o.t * 5; glied([[8, 9], [16 + Math.cos(w) * 4, 17 + Math.sin(w) * 3]], 2, '#4c4a46'); }
    if (T.extra) T.extra(k, c, INK, glied, oval); kopf(k, T, c, INK, 2.4, 0, l);
    /* rote Fahne: die Stange schräg nach vorn, das Tuch weht nach hinten */
    if (T.fahne) { glied([[2, 6], [26, -2]], 2, '#6b5236'); const w = q => Math.sin(o.t * 4 - q * 1.4) * 3; for (const [f, d] of [[INK, 1.6], [c('#a82f1e'), 0]]) { k.beginPath(); k.moveTo(27 + d, -3 - d); for (let q = 0; q < 6; q++) k.lineTo(26 - q * 9, -5 - d + w(q) - q); for (let q = 5; q >= 0; q--) k.lineTo(24 - q * 9, 14 + d + w(q + .5) - q); k.closePath(); k.fillStyle = f; k.fill(); } k.strokeStyle = 'rgba(20,8,6,.35)'; k.lineWidth = 1.4; for (const q of [1, 2.6, 4]) { k.beginPath(); k.moveTo(26 - q * 9, -4 + w(q)); k.lineTo(24 - q * 9, 12 + w(q + .5)); k.stroke(); } }
  }
  k.restore();
}
function schal(k, c, ink, x, y, t, ge) { const w = Math.sin(t * 5) * (ge ? 2.4 : .7), p = [[x + 3, y + 4.6], [x - 3, y + 6], [x - 10, y + 7 + w], [x - 17, y + 5 + w * 1.7]]; for (const [b, f] of [[5.2, ink], [3.2, c]]) { k.strokeStyle = f; k.lineWidth = b; k.beginPath(); p.forEach(q => k.lineTo(...q)); k.stroke(); } k.beginPath(); k.ellipse(x + 2.4, y, 4, 6.2, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 2.4, y, 2.9, 5.1, 0, 0, 7); k.fillStyle = c; k.fill(); }
function kopf(k, T, c, ink, x, y, l, ab) {
  const kreis = (a, b, r, f) => { k.beginPath(); k.ellipse(a, b, r, r, 0, 0, 7); k.fillStyle = f; k.fill(); };
  if (T.helmform && !ab) return HELM40[T.helmform](kreis, x, y, ink, c, k, T);
  if (T.helm && !ab) { kreis(x, y, 9.1, ink); kreis(x, y, 7.9, c(T.kopf)); k.beginPath(); k.arc(x, y, 6.6, 2.4, 4.8); k.strokeStyle = c('#a7a27c'); k.lineWidth = 1.2; k.stroke(); kreis(x + .6, y + .5, 4.9, ink); kreis(x + .2, y, 4.5, c('#7c785b')); kreis(x - 1.2, y - 1.4, 1.6, c('#b0ab86')); return; }
  if (T.muetze && !ab) { kreis(x, y, 7.2, ink); kreis(x + 2.6, y, 5.2, ink); kreis(x + 3, y, 3.9, c(T.haut)); kreis(x - .5, y, 6, c(T.kopf)); k.beginPath(); k.ellipse(x + 4, y, 2.4, 4.6, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 3.7, y, 1.7, 3.8, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); kreis(x - 1, y, 1, ink); return; }
  if (T.baske && !ab) { kreis(x, y, 7.6, ink); kreis(x + 2.8, y, 4.6, c(T.haut)); k.beginPath(); k.ellipse(x - 1, y, 6.6, 6.9, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); kreis(x - 1.4, y, 1, ink); return; }
  if (T.stahl && !ab) { kreis(x, y, 9.3, ink); k.beginPath(); k.ellipse(x - 1.4, y, 8.4, 7.8, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); kreis(x - .6, y, 5.9, ink); kreis(x - .9, y - .2, 5.3, c('#747a66')); kreis(x - 2, y - 1.8, 1.7, c('#9aa08a')); for (const q of [-5.6, 5.6]) kreis(x + 1.4, y + q, 1.1, ink); return; }
  if (T.hut && !ab) { kreis(x, y, 9, ink); kreis(x, y, 7.8, c(T.kopf)); kreis(x - .3, y, 5, ink); k.beginPath(); k.ellipse(x - .5, y, 4.3, 3.7, 0, 0, 7); k.fillStyle = c(T.band || '#6a6154'); k.fill(); k.strokeStyle = ink; k.lineWidth = 1.2; k.beginPath(); k.moveTo(x - 3.6, y); k.lineTo(x + 2.4, y); k.stroke(); return; }
  if (T.bobby && !ab) { kreis(x, y, 8, ink); kreis(x, y, 6.8, c(T.kopf)); kreis(x - .4, y - .4, 4.4, ink); kreis(x - .8, y - .8, 3.8, c('#3b4759')); kreis(x - 1.2, y - 1.2, 1.3, c('#b9b7a8')); return; }
  kreis(x, y, 6.2, ink); kreis(x + 1.2, y, 4.6, c(T.haut)); k.beginPath(); k.ellipse(x - .5, y, 4.8, 5, 0, 0, 7); k.fillStyle = c(T.helm ? '#4a3a2a' : T.kopf); k.fill(); if (T.haube) { k.strokeStyle = ink; k.lineWidth = 1; k.beginPath(); k.moveTo(x - 5, y); k.lineTo(x + 3, y); k.stroke(); for (const q of [-2.3, 2.3]) { kreis(x + 2.6, y + q, 2, ink); kreis(x + 2.6, y + q, 1.25, c('#c9c6b4')); } }
  if (T.helm) { kreis(x + 15, y - 9, 8.6, ink); kreis(x + 15, y - 9, 7.4, c(T.kopf)); kreis(x + 15, y - 9, 4.4, c('#4c4936')); }
}
/* Die Kuh: Rücken, Hörner, ein Strick um den Hals */
function kuh(k, m, c, ink, t) { k.save(); k.translate(m.x, m.y); k.rotate(m.a); const o = (x, y, a, b, f) => { k.beginPath(); k.ellipse(x, y, a + 1.4, b + 1.4, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fillStyle = c(f); k.fill(); }, w = Math.sin(m.schritt * 3.14) * 3; for (const [x, y, s] of [[14, 8, 1], [14, -8, -1], [-16, 8, -1], [-16, -8, 1]]) o(x + w * s, y, 5, 3, '#4a2f22'); o(-2, 0, 25, 11, '#7a5038'); o(-8, 2, 9, 6, '#cfc5ad'); o(8, -4, 5, 3.6, '#cfc5ad'); o(27, w * .3, 9, 6.6, '#7a5038'); o(34, w * .3, 4, 4.6, '#c9a88c'); k.strokeStyle = ink; k.lineWidth = 3.4; k.lineCap = 'round'; for (const q of [-1, 1]) { k.beginPath(); k.moveTo(24, 5 * q); k.quadraticCurveTo(26, 12 * q, 32, 11 * q); k.stroke(); } k.strokeStyle = c('#d8cfb8'); k.lineWidth = 1.7; for (const q of [-1, 1]) { k.beginPath(); k.moveTo(24, 5.4 * q); k.quadraticCurveTo(26, 12 * q, 32, 11 * q); k.stroke(); } k.strokeStyle = ink; k.lineWidth = 2; k.beginPath(); k.moveTo(-27, 0); k.quadraticCurveTo(-34, 3 + w, -38, Math.sin(t * 2) * 5); k.stroke(); k.restore(); }
/* Schatten einer Figur, weg vom stärksten Licht */
function schatten(k, S, m) {
  let b = null, w = 0; for (const l of S.lichter) { const d = Math.hypot(l.x - m.x, l.y - m.y, l.z), q = l.k * Math.max(0, 1 - d / l.r); if (q > w) { w = q; b = l; } } let a = Math.atan2(-MOND[1], -MOND[0]), n = m.hoch * 1.5, al = .3; if (b && w > .12) { const h = Math.hypot(b.x - m.x, b.y - m.y); a = Math.atan2(m.y - b.y, m.x - b.x); n = Math.min(64, m.hoch * h / Math.max(30, b.z)); al = Math.min(.6, .3 + w * .5); }
  k.save(); k.translate(m.x, m.y); k.rotate(a); k.fillStyle = `rgba(8,9,12,${al})`; k.beginPath(); k.ellipse(n * .5, 0, n * .5 + 8, m.hoch < 10 ? 9 : 7.5, 0, 0, 7); k.fill(); k.restore();
}
/* ===== ZU FUSS: Töne =====
   Eigene kurze Klänge (Schritte im Frost, Draht, Gewehr, Leuchtkugel, pfeifende Granate), einmal beim ersten Einsatz berechnet und in die Klangbank
   des Spiels gelegt (MX, KB aus src/04-audio.js). Alles andere sind Klänge, die es schon gibt. */
const SR = 22050, KLANG = {
  k2_schritt: [3, .16, { b: 'sfx', g: .34, n: 4, gap: .07 }, (R, s) => { const f = tief(R, .5), q = Array.from({ length: 7 }, (_, i) => [i * .011 + R() * .01, .5 + R()]); return t => { let v = 0; for (const [a, w] of q) if (t > a) v += w * Math.exp(-(t - a) * 190); return f() * v * .75 * Math.exp(-t * 14) + Math.sin(420 * t) * Math.exp(-t * 60) * .25; }; }],
  k2_kriech: [2, .34, { b: 'sfx', g: .2, n: 2, gap: .2 }, R => { const f = tief(R, .22); return t => f() * 1.3 * Math.sin(Math.PI * Math.min(1, t / .33)) ** 1.6 * (.7 + .3 * Math.sin(t * 60)); }],
  k2_eis: [2, .5, { b: 'sfx', g: .4, n: 2, gap: .1, rv: .3 }, R => { const f = 1700 + R() * 500; return t => Math.sin(6.283 * (f * t - 900 * t * t)) * Math.exp(-t * 16) * .4 + (R() * 2 - 1) * Math.exp(-t * 80) * .7 + Math.sin(6.283 * 3100 * t) * Math.exp(-((t - .09) ** 2) * 900) * .16; }],
  k2_draht: [2, .7, { b: 'sfx', g: .32, n: 2, gap: .1, rv: .3 }, R => { const f = [1130, 1710, 2390, 3170].map(v => v * (.94 + R() * .12)); return t => f.reduce((a, v, i) => a + Math.sin(6.283 * v * t) * Math.exp(-t * (8 + i * 4)), 0) * .16 * (1 + .5 * Math.sin(t * 90)) + (R() * 2 - 1) * Math.exp(-t * 50) * .3; }],
  k2_schnitt: [1, .3, { b: 'sfx', g: .4, n: 1, rv: .2 }, R => t => (R() * 2 - 1) * Math.exp(-t * 130) + Math.sin(6.283 * 2500 * t) * Math.exp(-t * 26) * .35 + (t > .07 ? Math.sin(6.283 * 1500 * t) * Math.exp(-(t - .07) * 22) * .25 : 0)],
  k2_gewehr: [2, .9, { b: 'sfx', g: .62, n: 3, gap: .05, rv: .55, p: 3 }, R => { const a = tief(R, .75), b = tief(R, .1); return t => a() * Math.exp(-t * 58) * 1.4 + b() * 2.6 * Math.exp(-t * 11) + Math.sin(6.283 * (150 - 210 * t) * t) * Math.exp(-t * 24) * .8; }],
  k2_pistole: [2, .5, { b: 'sfx', g: .55, n: 2, gap: .06, rv: .4, p: 3 }, R => { const a = tief(R, .8), b = tief(R, .16); return t => a() * Math.exp(-t * 80) * 1.5 + b() * 1.8 * Math.exp(-t * 20) + Math.sin(6.283 * (240 - 420 * t) * t) * Math.exp(-t * 34) * .6; }],
  k2_mg: [3, .3, { b: 'sfx', g: .5, n: 5, gap: .05, rv: .35, p: 2 }, R => { const a = tief(R, .6), b = tief(R, .13); return t => a() * Math.exp(-t * 72) * 1.3 + b() * 2 * Math.exp(-t * 22) + Math.sin(6.283 * (170 - 260 * t) * t) * Math.exp(-t * 30) * .7; }],
  k2_repetier: [1, .5, { b: 'sfx', g: .2, n: 2, gap: .2, rv: .1 }, R => t => [0, .12, .27, .35].reduce((v, a, i) => t > a ? v + (R() * 2 - 1) * Math.exp(-(t - a) * 170) * (.5 + i % 2 * .4) + Math.sin(6.283 * (1500 + i * 300) * (t - a)) * Math.exp(-(t - a) * 90) * .4 : v, 0)],
  k2_leucht: [1, 1.3, { b: 'sfx', g: .5, n: 1, rv: .5, p: 2 }, R => { const f = tief(R, .3), z = tief(R, .7); return t => f() * Math.exp(-t * 34) * 2 + Math.sin(6.283 * (120 - 80 * t) * t) * Math.exp(-t * 22) + z() * .2 * Math.sin(Math.PI * Math.min(1, t / 1.3)) ** 2; }],
  k2_heult: [1, 1.9, { b: 'sfx', g: .42, n: 2, gap: .3, rv: .3, p: 2 }, R => { const z = tief(R, .4); let p = 0; return t => { p += 6.283 * (1500 - 560 * t) / SR; return (Math.sin(p) * .5 + z() * .7) * (t / 1.9) ** 2.2 * Math.min(1, (1.9 - t) * 30); }; }],
  k2_wurf: [1, .3, { b: 'sfx', g: .25, n: 1 }, R => { const f = tief(R, .3); return t => f() * Math.sin(Math.PI * Math.min(1, t / .28)) ** 2; }],
  k2_stein: [2, .5, { b: 'sfx', g: .5, n: 2, gap: .1, rv: .35 }, R => { const f = 900 + R() * 300; return t => [0, .11, .19, .245].reduce((v, a, i) => t > a ? v + ((R() * 2 - 1) * .7 + Math.sin(6.283 * f * (1 + i * .13) * (t - a))) * Math.exp(-(t - a) * 95) * (1 - i * .22) : v, 0); }],
  k2_winde: [1, 1.6, { b: 'sfx', g: .4, n: 1, loop: 1 }, R => { const f = tief(R, .18), h = tief(R, .6); return t => { const z = (t * 10) % 1, k = (t * 2.5) % 1; return f() * .9 + Math.sin(6.283 * 62 * t) * .22 + (h() * .8 + Math.sin(6.283 * 740 * t) * .25) * Math.exp(-z * 16) + h() * Math.exp(-k * 7) * .8; }; }],
  /* Leierkasten: ein eigener kleiner Walzer, leicht verstimmt, und das Rattern der Hochbahn */
  k2_leier: [1, 6, { b: 'sfx', g: .3, n: 1, loop: 1 }, R => { const M = [67, 72, 76, 79, 76, 72, 71, 74, 77, 74, 71, 67, 69, 72, 76, 81, 79, 76, 74, 71, 67, 72, 72, 0], B = [48, 43, 45, 43, 48, 43, 43, 48], f = n => 440 * 2 ** ((n - 69) / 12), z = tief(R, .5); return t => { const s = t * 4, i = Math.floor(s) % 24, u = s % 1, n = M[i], h = Math.floor(s / 3) % 8, b = Math.floor(s) % 3, e = Math.min(1, u * 14) * Math.min(1, (1 - u) * 9), w = 1 + .004 * Math.sin(6.283 * 5.2 * t), v = n ? (Math.sin(6.283 * f(n) * w * t) + .45 * Math.sin(6.283 * f(n) * 2.006 * t) + .2 * Math.sin(6.283 * f(n) * 3 * t)) * e : 0, c = b ? (Math.sin(6.283 * f(B[h] + 16) * t) + Math.sin(6.283 * f(B[h] + 19) * t)) * .3 * Math.exp(-u * 4) : Math.sin(6.283 * f(B[h]) * t) * .7 * Math.exp(-u * 2.4); return v * .55 + c * .6 + z() * .05; }; }],
  k2_bahn: [1, 1.5, { b: 'sfx', g: .5, n: 1, loop: 1 }, R => { const f = tief(R, .06), h = tief(R, .5); return t => { let v = f() * 2.6 + h() * .1; for (const a of [.02, .13, .62, .73, 1.12, 1.23]) if (t > a) v += (h() * 1.2 + Math.sin(6.283 * 92 * (t - a)) * .8) * Math.exp(-(t - a) * 34); return v; }; }],
  /* Flugmotor über den Dächern, ein brennendes Strohdach, Kuhglocke, Husten */
  k2_motor: [1, 1, { b: 'sfx', g: .5, n: 1, loop: 1 }, R => { const f = tief(R, .25), h = tief(R, .7); return t => { const u = (t * 72) % 1, v = (t * 24) % 1; return Math.exp(-u * 5) * (f() * 1.6 + .5) + Math.sin(6.283 * 72 * t) * .5 + Math.exp(-v * 6) * .35 + h() * .12; }; }],
  k2_feuer: [1, 2, { b: 'sfx', g: .42, n: 1, loop: 1 }, R => { const f = tief(R, .05), h = tief(R, .8), Q = Array.from({ length: 26 }, () => [R() * 1.95, .4 + R()]); return t => { let v = f() * 2.4; for (const [a, w] of Q) if (t > a) v += h() * w * Math.exp(-(t - a) * 220); return v; }; }],
  k2_glocke: [2, .8, { b: 'sfx', g: .3, n: 2, gap: .2, rv: .3 }, R => { const f = 520 + R() * 30; return t => [0, .16].reduce((v, a) => t > a ? v + (Math.sin(6.283 * f * (t - a)) + .6 * Math.sin(6.283 * f * 2.4 * (t - a)) + .3 * Math.sin(6.283 * f * 4.1 * (t - a))) * Math.exp(-(t - a) * 13) : v, 0) * .4; }],
  k2_husten: [2, .5, { b: 'sfx', g: .3, n: 2, gap: .2, rv: .15 }, R => { const f = tief(R, .22); return t => [0, .22].reduce((v, a) => t > a ? v + f() * 2.2 * Math.exp(-(t - a) * 22) * Math.min(1, (t - a) * 60) : v, 0); }],
  /* Guernica: eine große Glocke, singende Kinder, viele schwere Motoren, ein Balken, der reißt */
  k2_kirche: [1, 3.4, { b: 'sfx', g: .42, n: 3, gap: .3, rv: .6 }, R => t => [[1, 1, .9], [2.01, .7, 1.5], [2.4, .55, 1.9], [3.02, .4, 2.6], [4.1, .28, 3.6], [.5, .5, .7]].reduce((v, [m, g_, d]) => v + Math.sin(6.283 * 214 * m * t) * g_ * Math.exp(-t * d), 0) * .3 * Math.min(1, t * 300)],
  k2_kind: [3, .52, { b: 'sfx', g: .3, n: 5, gap: .03, rv: .25 }, R => { const w = 5 + R() * 2, h = tief(R, .5), o = 1 + R() * .04, f1 = 780 + R() * 160; let p = 0; return t => { const f = 392 * o * (1 + .012 * Math.sin(6.283 * w * t)) * (t < .06 ? .93 + t * 1.2 : 1); p += 6.283 * f / SR; const e = Math.min(1, t * 22) * Math.min(1, (.5 - t) * 7); let v = 0; for (let i = 1; i < 7; i++) v += Math.sin(p * i) / i * Math.exp(-(((f * i - f1) / 520) ** 2)); return (v * .8 + Math.sin(p) * .25 + h() * .08) * Math.max(0, e); }; }],
  k2_wagen: [1, 1.2, { b: 'sfx', g: .3, n: 1, loop: 1 }, R => { const f = tief(R, .12); return t => { const z = t * 36 % 1; return (Math.exp(-z * 6) * Math.sin(6.283 * 72 * t) + .5 * Math.exp(-z * 9) * Math.sin(6.283 * 145 * t)) * 1.1 + f() * .7; }; }],
  k2_scherben: [4, .42, { b: 'sfx', g: .3, n: 5, gap: .02 }, (R, v) => { const Q = Array.from({ length: 9 }, () => [R() * .22, 2100 + R() * 5200, 22 + R() * 40, .3 + R() * .7]); return t => { let s = 0; for (const [a, f, d, g] of Q) if (t > a) s += Math.sin(6.283 * f * (t - a)) * Math.exp(-(t - a) * d) * g; return s * .4 + (R() * 2 - 1) * Math.exp(-t * 26) * .3; }; }],
  k2_hupe: [1, .42, { b: 'sfx', g: .3, n: 1 }, () => t => { let v = 0; for (const f of [311, 392]) for (let i = 1; i < 6; i++) v += Math.sin(6.283 * f * i * t) / i; return v * .28 * Math.min(1, t * 60) * Math.min(1, (.42 - t) * 30); }],
  k2_quietsch: [2, .7, { b: 'sfx', g: .22, n: 1 }, R => { const f = tief(R, .4); return t => (Math.sin(6.283 * (930 - 170 * t) * t + 3 * Math.sin(t * 310)) * .6 + f() * .6) * Math.min(1, t * 20) * (1 - t / .7); }],
  k2_bomber: [1, 2, { b: 'sfx', g: .5, n: 1, loop: 1 }, R => { const f = tief(R, .08); return t => { let v = 0; for (const [a, b] of [[43, 1], [44.5, .9], [58, .5], [86.5, .4], [89, .35]]) v += Math.sin(6.283 * a * t) * b; return v * .36 * (1 + .3 * Math.sin(6.283 * 1.5 * t)) + f() * 1.3; }; }],
  k2_knack: [2, .5, { b: 'sfx', g: .5, n: 2, gap: .1, rv: .3 }, R => { const h = tief(R, .5), Q = Array.from({ length: 7 }, () => [R() ** 2 * .34, .4 + R()]); return t => Q.reduce((v, [a, w]) => t > a ? v + (h() * 1.4 + Math.sin(6.283 * 310 * (t - a))) * w * Math.exp(-(t - a) * 70) : v, 0); }],
  k2_trill: [1, .9, { b: 'sfx', g: .3, n: 1, rv: .5, p: 2 }, R => { let p = 0; return t => { p += 6.283 * (2350 + 260 * Math.sin(6.283 * 23 * t)) / SR; return Math.sin(p) * Math.min(1, t * 30) * Math.min(1, (.86 - t) * 9); }; }],
  k2_tuten: [1, 2.6, { b: 'sfx', g: .4, n: 1, rv: .7, p: 2 }, R => { const z = tief(R, .1); return t => (Math.sin(6.283 * 98 * t) * .6 + Math.sin(6.283 * 147.5 * t) * .4 + Math.sin(6.283 * 196 * t) * .25 + z() * .5) * Math.min(1, t * 5) * Math.min(1, (2.5 - t) * 3); }],
  k2_pfiff: [1, 1, { b: 'sfx', g: .3, n: 1, rv: .4 }, R => { let p = 0; return t => { const n = [784, 880, 988, 784, 659][Math.min(4, t * 5.5 | 0)]; p += 6.283 * n / SR; return Math.sin(p) * .3 * Math.min(1, (t * 5.5 % 1) * 9) * (1 - t); }; }],
};
/* Rauschen durch einen Tiefpass; a = 1 ist ungefiltert */
const tief = (R, a) => { let y = 0; return () => y += (R() * 2 - 1 - y) * a; };
function toene() {
  if (KLANG.da || typeof KB === 'undefined' || typeof mkBuf !== 'function' || !ac) return; KLANG.da = 1;
  for (const [k, q] of Object.entries(KLANG)) { if (!Array.isArray(q)) continue; const [n, d, m, f] = q; MX[k] = m; KB[k] = Array.from({ length: n }, (_, v) => { const R = wuerfler(v * 71 + k.length * 13), N = Math.ceil(d * SR), a = new Float32Array(N), g = f(R, v); let mx = 0; for (let i = 0; i < N; i++) { a[i] = g(i / SR) * Math.min(1, (N - i) / 300); mx = Math.max(mx, Math.abs(a[i])); } for (let i = 0; i < N; i++) a[i] *= .85 / (mx || 1); return mkBuf({ ch: [a], sr: SR }); }); }
}
/* Ein Klang an einem Ort: weiter weg leiser und dumpfer */
function klang(S, k, x, y, o = {}) { const h = S.held, d = Math.hypot(x - h.x, y - h.y), n = klemm(1 - d / (o.weit || 700), 0, 1); if (n <= .02 && !o.immer) return; snd(k, { ...o, x: 240 + (x - h.x) * .5, far: 1 - Math.max(n, o.immer ? .12 : 0) ** .8, v: (o.v ?? 1) * (S.taub > .3 && !o.laut ? .45 : 1) }); }
const TONFX = {
  glas: (S, f) => snd('k2_scherben', { v: .25 + f.n * .5 + f.v / 500, r: .8 + f.v / 420, rj: .25 }), platzt: () => { snd('boomL', { far: .2, v: .6, r: 1.7 }); snd('k2_kriech', { v: 1, r: .5, dl: .05 }); }, hupe: () => snd('k2_hupe', { v: .9 }), schalter: () => snd('k2_knack', { v: .35, r: 2.4 }), bremse: () => snd('k2_quietsch', { v: .8, rj: .1 }), rempel: (S, f) => { snd('boomL', { far: .4, v: .4 + f.v / 500, r: 1.3 }); snd('k2_draht', { v: .6 }); }, kurbel: () => snd('k2_draht', { v: .5, r: 1.6, rj: .15 }), radfertig: () => snd('k2_knack', { v: .8, r: .8 }),
  kirche: (S, f) => klang(S, 'k2_kirche', f.x, f.y, { weit: 2600, immer: 1, v: .7 }), ton: (S, f) => { const r = 2 ** ([0, 2, 4, 7, 9, 7, 4, 2, 0][f.n % 9] / 12); klang(S, 'k2_kind', f.x, f.y, { r, weit: 900, v: f.fern ? .8 : 1, laut: 1 }); }, luecke: () => { }, losriss: (S, f) => klang(S, 'k2_kind', f.x, f.y, { r: 1.7, v: .7, weit: 700 }), hand: (S, f) => klang(S, 'k2_kind', f.x, f.y, { r: 2 ** ([0, 2, 4, 7, 9, 7, 4, 2, 0][(f.n - 1) % 9] / 12), v: .9 }), riesel: (S, f) => klang(S, 'k2_schnitt', f.x, f.y, { r: .4, v: .25, weit: 420, rj: .3 }), knackt: (S, f) => klang(S, 'k2_knack', f.x, f.y, { weit: 900, v: 1.2, laut: 1 }), schlag: (S, f) => { snd('boomL', { far: .3, v: .5 + f.k * 1.4, rj: .15, r: .8 }); snd('k2_knack', { v: .5, r: .6, rj: .2, dl: .15 }); },
  schritt: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { v: klemm(f.v / 130, .2, 1.1), rj: .16, weit: 330, ...(f.s === STOFF.kohle && { r: 1.35 }) }),
  stein: (S, f) => klang(S, 'k2_stein', f.x, f.y, { weit: 700, rj: .1 }), windean: (S, f) => klang(S, 'k2_tuten', f.x, f.y, { r: 2.4, v: .35, weit: 1100 }), windeaus: () => { }, lage: S => snd('k2_heult', { far: .4, v: .5, r: .8 }), lageaus: () => { }, lagefern: S => { snd('k2_heult', { far: .3, v: .35, rj: .25, r: .7 }); snd('boomL', { far: .75, v: .5, rj: .2, dl: .25 }); }, gefasst: () => snd('k2_kriech', { v: 1.3, r: .7 }), tuten: (S, f) => klang(S, 'k2_tuten', f.x, f.y, { weit: 3200, immer: 1 }), kriech: (S, f) => f.wer === 'held' && klang(S, 'k2_kriech', f.x, f.y, { v: .6, rj: .2 }), eis: (S, f) => klang(S, 'k2_eis', f.x, f.y, { rj: .2, v: .8 }), draht: (S, f) => klang(S, 'k2_draht', f.x, f.y, { rj: .1 }), schnitt: (S, f) => klang(S, 'k2_schnitt', f.x, f.y),
  schuss: (S, f) => { if (f.ton === 'gewehr') { klang(S, 'k2_gewehr', f.x, f.y, { weit: 1500, rj: .08, laut: 1 }); klang(S, 'k2_repetier', f.x, f.y, { dl: .5, weit: 420 }); } else klang(S, f.ton === 'pistole' ? 'k2_pistole' : 'k2_mg', f.x, f.y, { weit: 1500, rj: .06, laut: 1, r: f.w === 'lewis' ? .92 : f.w === 'webley' ? .8 : 1 }); },
  buch: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .55, v: 1, weit: 420 }), papier: (S, f) => klang(S, 'k2_schnitt', f.x, f.y, { r: .5, v: .5, weit: 520, rj: .2 }), buchfall: (S, f) => { klang(S, 'k2_schritt', f.x, f.y, { r: .42, v: 1.3, weit: 520 }); klang(S, 'k2_schritt', f.x, f.y, { r: .5, v: .9, weit: 520, dl: .12 }); }, stuerz: (S, f) => { klang(S, 'boomL', f.x, f.y, { weit: 1500, r: .7, immer: 1 }); klang(S, 'crunch', f.x, f.y, { weit: 900, r: .6 }); },
  flieger: () => { }, setz: () => snd('k2_kriech', { v: 1, r: .8 }), brand: (S, f) => klang(S, 'boomM', f.x, f.y, { weit: 1600, v: .5, r: .7 }), tuerauf: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .6, v: .8, weit: 420 }), entwischt: () => snd('klack', { v: .5, r: .8 }), donner: () => { snd('boomM', { v: .8, r: .5 }); snd('k2_schnitt', { v: .5, r: .5 }); }, glocke: (S, f) => klang(S, 'k2_glocke', f.x, f.y, { weit: 500, rj: .04 }), husten: (S, f) => klang(S, 'k2_husten', f.x, f.y, { weit: 420, rj: .2 }), gewehrfern: (S, f) => klang(S, 'k2_gewehr', f.x, f.y, { weit: 1800, v: .8, rj: .12, immer: 1 }),
  mgfern: S => snd('k2_mg', { far: .55, v: .7, rj: .05, r: .82 }), zisch: (S, f) => f.wer === 'held' && snd('whiz', { v: .8, rj: .2 }), knall: (S, f) => { klang(S, f.gross ? 'boomL' : 'boomM', f.x, f.y, { weit: 1900, laut: 1, immer: 1, rj: .1 }); klang(S, 'crunch', f.x, f.y, { weit: 500, v: .5 }); }, heult: (S, f) => klang(S, 'k2_heult', f.x, f.y, { weit: 1200, v: .9, rj: .1 }),
  abschuss: (S, f) => snd('k2_leucht', { far: .35, r: .95 }), leucht: () => { }, wurf: (S, f) => klang(S, 'k2_wurf', f.x, f.y, { weit: 420 }), aufschlag: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .7, weit: 320 }), laden: S => snd('k2_repetier', { v: 1.2, r: 1.25 }), geladen: S => snd('klack', { v: .7, r: 1.3 }), leer: () => snd('klack', { v: .8, r: 1.7 }), kleid: () => snd('k2_kriech', { v: .9, r: 1.2 }), fund: () => snd('tok', { v: .8 }), verband: () => snd('k2_kriech', { v: 1.2, r: .8 }),
  wund: () => { snd('hitP', { v: .5 }); snd('crunch', { v: .4 }); }, treffer: (S, f) => klang(S, 'crunch', f.x, f.y, { v: .4, r: 1.3, weit: 600 }), faellt: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .5, v: 1.2 }), dreck: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .62, v: .7, weit: 300 }), splitter: (S, f) => klang(S, 'k2_schnitt', f.x, f.y, { r: .7, v: .5, weit: 420 }), alarm: (S, f) => { if (S.D.ohne) klang(S, 'k2_trill', f.x, f.y, { weit: 1200, v: .9 }); },
};
/* Dauerton im Hafen: die Kohlenwinde, je nach Entfernung */
function hafenton(S) { if (S.lf) feldton(S); if (S.wa) { const h = S.held, W = S.wa; lp('b_wagen', 'k2_wagen', { v: A.pause ? 0 : .35 + .3 * klemm(h.v / 200, 0, 1), r: .62 + h.v / 260, lp: 700 + h.v * 9 }); if (W.f) lp('b_wagen2', 'k2_wagen', { v: A.pause || !W.f.an ? 0 : klemm(1 - Math.hypot(W.f.x - h.x, W.f.y - h.y) / 620, 0, 1) * .5, r: .95, lp: 1100 }); } if (S.lied) lp('b_bomber', 'k2_bomber', { v: A.pause ? 0 : S.w.keller_ && !S.w.nord_ ? (S.war.k4 !== undefined && !S.w.montag_keller ? 0 : .5) : S.w.brumm_ ? .7 : 0, r: 1, lp: S.w.keller_ ? 240 : 1400 }); if (S.fl) { const F = S.fl; lp('b_motor', 'k2_motor', { v: A.pause || !F.an ? 0 : klemm(1.1 - Math.abs(F.l) / 1000, 0, 1) * .9, r: F.l < 0 ? 1.06 : .92, lp: 600 + klemm(1 - Math.abs(F.l) / 900, 0, 1) * 5000 }); } if (S.brand) { let v = 0; for (const b of S.brand) { const [a, , c] = S.D.karte.kasten[b.k], y = S.D.karte.kasten[b.k][1]; v = Math.max(v, Math.min(1, b.t * .15) * klemm(1.05 - Math.hypot((a + c) / 2 - S.held.x, y - S.held.y) / 760, 0, 1)); } lp('b_feuer', 'k2_feuer', { v: A.pause ? 0 : v, lp: 500 + v * 5000 }); }  let v = 0; const q = { bahn: 0, leier: 0, ticken: 0, klavier: 0, harmonika: 0 }; (S.wi || []).forEach((w, i) => { const [x, y, r, , , art] = S.D.winden[i]; if (art in q) q[art] = Math.max(q[art], w.an ? klemm(1.15 - Math.hypot(x - S.held.x, y - S.held.y) / (r * 1.5), 0, 1) : 0); else if (w.an) { v = Math.max(v, klemm(1.1 - Math.hypot(x - S.held.x, y - S.held.y) / 1100, 0, 1)); } }); lp('b_winde', 'k2_winde', { v: A.pause ? 0 : v * .7, lp: 900 + v * 2600 }); if (S.wi?.some((_, i) => S.D.winden[i][5] in q)) for (const k in q) lp('b_' + k, 'k2_' + k, { v: A.pause ? 0 : q[k] * (k === 'harmonika' ? .34 : .75), lp: k === 'harmonika' ? 1300 : 700 + q[k] * 4200 }); }
/* ===== ZU FUSS: Schirm =====
   Kamera, Zeichnen, Anzeigen und Steuerung. Linker Daumen geht (Ausschlag ist das Tempo), rechter Daumen zielt, Loslassen schießt.
   Knöpfe unten am Bildrand. Am Rechner: WASD oder Pfeile, Umschalt läuft, Maus zielt, Loslassen schießt, Leertaste legt sich hin, E Egon, F Feuerschutz, G Handgranate, V Verband.
   A ist der laufende Einsatz: { S Zustand, D Daten, fertig(S, wie), szene(name, was bisher geschah, weiter) }. */
let A = null; const ZOOM = 1.32, INK_ = '#14110e', BLASS = '#ece4cf';
const oben = () => SAT - XT, unten = () => H + XB - SAB;
function starte(D, { szene, fertig, saat, leben, touch = true }) {
  toene(); const S = neuerEinsatz(D, saat ?? (Math.random() * 1e9 | 0)), fuer = leben && D.fuer?.(leben) || {}; Object.assign(S.w, fuer); A = { D, S, fuer, szene, fertig, teile: [], spuren: [], blasen: new Map(), E: { sx: 0, sy: 0 }, k: { x: S.held.x, y: S.held.y - 60 }, finger: {}, tipp: null, tippT: 0, pause: 0, zoom: ZOOM, blende: 1, bebt: 0, ms: 16, n: 0, stand: null, maus: null, touch }; A.boden = A0 ? (A0.neu(S), A0) : A0 = new Gelaende(S); A.stand = sichere(S); return A;
}
let A0 = null; // Das Gelände bleibt zwischen zwei Versuchen liegen
function zurueckZu(txt) { const S = lade(A.D, txt); A.S = S; A.teile = []; A.spuren = []; A.blasen.clear(); A.finger = {}; A.pause = 0; A.ende = 0; A.blende = 1; A.k = { x: S.held.x, y: S.held.y - 60 }; A.boden.neu(S); A.E = { sx: 0, sy: 0 }; A.szeneAn = 0; A.n = 0; }
function schluss(wie) { for (const k of ['b_wind', A.D.tarn ? 'b_winde' : 'b_front', ...(A.D.zugbahn ? ['b_bahn', 'b_leier'] : []), ...(A.D.kalt ? ['b_ticken', 'b_klavier'] : []), ...(A.D.minen ? ['b_harmonika'] : []), ...(A.D.flieger ? ['b_motor'] : []), ...(A.D.reihe ? ['b_bomber'] : []), ...(A.D.gruppen ? ['b_feuer'] : [])]) lpOff(k, 1); const a = A; a.pause = a.ende = 0; a.fertig(a.S, wie); }
const vonVorn = () => { const S = neuerEinsatz(A.D, Math.random() * 1e9 | 0); Object.assign(S.w, A.fuer); A.stand = sichere(S); zurueckZu(A.stand); };

/* ----- Ablauf eines Bildes ----- */
function zeig(dt) {
  const S = A.S; A.ms = misch(A.ms, dt * 1000, .04); A.n++; sparen(); const jetzt = performance.now(); if (A.n > 12 && jetzt - A.jetzt > 1200 && !A.szeneAn && !S.aus) { A.pause = 1; A.finger = {}; } A.jetzt = jetzt; // Das Handy war weg: anhalten
  dt = Math.min(dt, 1 / 20); A.uhr = (A.uhr || 0) + dt; lp('b_wind', 'wind', { v: .55 + .2 * Math.sin(A.uhr * .23), lp: 420, r: .7 }); if (A.D.tarn) hafenton(S); else lp('b_front', 'grollen', { v: .55 + .3 * Math.sin(A.uhr * .11), lp: 700 });
  if (!A.pause && !A.szeneAn && !A.ende) {
    const E = eingabe(), lupe = !A.D.ohne && S.held.zielt && S.held.puls > 0 && S.leute.some(m => m.ki && m.sicht > .3 && !m.tot && !m.fort) ? .5 : 1; A.lupe = misch(A.lupe ?? 1, lupe, Math.min(1, dt * 9)); let d = dt * A.lupe;
    for (let i = 0, n = Math.max(1, Math.ceil(d / .02)); i < n; i++) { tick(S, E, d / n); for (const k of KANTEN) E[k] = 0; }
    A.blende = Math.max(0, A.blende - dt * 1.4); fxAus(S); while (S.tipps.length) { const t = S.tipps.shift(); A.tipp = A.D.tipps[t]?.[A.touch ? 0 : 1] ?? t; A.tippT = 5 + A.tipp.length * .03; }
    if (S.punkt && !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf') && !S.bomben.some(b => b.art === 'mills')) { S.punkt = 0; A.stand = sichere(S); }
    if (S.szene) { A.szeneAn = 1; const n = S.szene; A.finger = {}; A.szene(n, { ...S.w, ...(S.D.egon && S.egon.fort && { nl_egonweg: 1 }) }, m => { Object.assign(S.w, m); S.szene = ''; A.szeneAn = 0; A.blende = .7; A.n = 0; }); return; }
    if (S.aus) { A.ende = .001; A.finger = {}; }
  } else if (A.ende) A.ende += dt;
  if (A.ende > 1.3 && !A.D.tafel?.[S.aus]) { return schluss(S.aus); }
  bild(S, A.pause ? 0 : dt * (A.lupe ?? 1)); anzeigen(S, dt); if (A.pause || A.ende > .9) tafel(S);
}
/* Zu langsam? Dann das Gelände gröber rechnen, aber nur, wenn es wirklich etwas bringt (manche Handys zeigen von sich aus nur 30 Bilder) */
function sparen() {
  const b = A.boden; if (A.n < 80 || A.n % 50 || b.fertig) return; if (b.vorher) { if (A.ms > b.vorher * .92) { b.masse /= .8; b.fertig = 1; return; } b.vorher = 0; } if (A.ms > 25 && b.masse > .62) { b.vorher = A.ms; b.masse *= .8; }
}
const KANTEN = ['duck', 'lampe', 'hupe', 'runter', 'egon', 'feuer', 'verband', 'schuss', 'wurf', 'arbeit', 'zug', 'lied', 'ruf', 'kurz', 'lang', 'klopf'];
function eingabe() {
  const E = A.E, F = A.finger, k = typeof K === 'object' ? K : {}, t = (...c) => c.some(q => k[q]); let x = (t('KeyD', 'ArrowRight') ? 1 : 0) - (t('KeyA', 'ArrowLeft') ? 1 : 0), y = (t('KeyS', 'ArrowDown') ? 1 : 0) - (t('KeyW', 'ArrowUp') ? 1 : 0);
  if (x || y) { const l = Math.hypot(x, y), v = t('ShiftLeft', 'ShiftRight') ? 1 : .8; E.sx = x / l * v; E.sy = y / l * v; } else if (F.geh) { const dx = F.geh.x - F.geh.x0, dy = F.geh.y - F.geh.y0, l = Math.hypot(dx, dy), v = klemm((l - 6) / 44, 0, 1); if (l > 62) { F.geh.x0 = F.geh.x - dx / l * 62; F.geh.y0 = F.geh.y - dy / l * 62; } E.sx = l ? dx / l * v : 0; E.sy = l ? dy / l * v : 0; } else E.sx = E.sy = 0;
  const z = F.ziel; E.zielt = 0; if (z) { if (z.maus) { const [wx, wy] = welt(z.x, z.y); E.zielt = 1; E.za = Math.atan2(wy - A.S.held.y, wx - A.S.held.x); E.zd = Math.hypot(wy - A.S.held.y, wx - A.S.held.x); } else { const dx = z.x - z.x0, dy = z.y - z.y0; if (Math.hypot(dx, dy) > 16) { E.zielt = 1; E.za = Math.atan2(dy, dx); E.zd = (Math.hypot(dx, dy) - 16) * 2.7 + 50; } } } return E;
}
const welt = (x, y) => [A.k.x + (x - 240) / A.zoom, A.k.y + (y - 400) / A.zoom], schirm = (x, y) => [(x - A.k.x) * A.zoom + 240, (y - A.k.y) * A.zoom + 400];

/* ----- Zeichnen ----- */
function bild(S, dt) {
  const h = S.held, K = S.karte, w = 480 / A.zoom, o = (400 + XT) / A.zoom, hh = VH() / A.zoom; let zx = h.x, zy = h.y - 62; const ZO = S.D.zoom || ZOOM; if (S.wa) { zx += Math.cos(h.a) * klemm(S.wa.v, -60, 200) * .75; zy += 30 + Math.sin(h.a) * klemm(S.wa.v, -60, 200) * .75; } if (h.zielt) { zx += Math.cos(h.a) * 74; zy += Math.sin(h.a) * 74 + 30; } A.zoom = misch(A.zoom, h.zielt ? ZO * .94 : h.lage === 'liegt' ? ZO * 1.05 : ZO, Math.min(1, dt * 3));
  const Z = zoneVon(S, h.x, h.y) || [0, 0, K.w, K.h], in_ = (v, a, b) => a > b ? (a + b) / 2 : klemm(v, a, b), kx = in_(zx, Z[0] + w / 2, Z[2] - w / 2), ky = in_(zy, Z[1] + o - 30, Z[3] - (hh - o) + 90); if (A.sprung) { A.sprung = 0; A.k.x = kx; A.k.y = ky; } A.k.x += (kx - A.k.x) * Math.min(1, dt * 4.5); A.k.y += (ky - A.k.y) * Math.min(1, dt * 4.5); A.bebt = Math.max(0, A.bebt - dt * 2.2); const bx = Math.sin(A.uhr * 71) * A.bebt * 7, by = Math.cos(A.uhr * 83) * A.bebt * 7, x0 = A.k.x - w / 2 + bx, y0 = A.k.y - o + by;
  g.save(); g.translate(0, -XT); A.boden.zeig(g, S, x0, y0, w, hh, W, VH()); g.restore();
  g.save(); g.translate(240, 400); g.scale(A.zoom, A.zoom); g.translate(-A.k.x - bx, -A.k.y - by); const da_ = (x, y, r = 60) => x > x0 - r && x < x0 + w + r && y > y0 - r && y < y0 + hh + r;
  spuren(S); if (S.bw) buecherBild(S); if (S.D.tuecher) tuecherBild(S); if (S.heb) truemmerBild(S); if (S.lied) reiheBild(S); if (S.gt || S.eb) geraetBild(S); if (S.ka || S.sl) kaltBild(S); if (S.me) mengeBild(S); if (S.lf) mondBild(S); if (S.mi) minenBild(S); strahlBild(S); dinge(S); for (const q of S.laut) if (!q.eigen || q.r > 60) ring(S, q);
  for (const m of S.leute) if (m.tot && da_(m.x, m.y) && (m.ki || m === h)) figur(S, m); if (S.egon.da && !S.egon.fort) figur(S, S.egon); if (S.mit && !S.mit.fort) figur(S, S.mit); if (S.kam) for (const m of S.kam) if (!m.fort && da_(m.x, m.y)) figur(S, m); if (S.gspur) for (const m of S.leute) if ((m.gast || m.los) && !m.fort && da_(m.x, m.y)) figur(S, m); for (const m of S.leute) if (m.ki && da(m) && m.sicht > .02 && da_(m.x, m.y)) figur(S, m); if (S.wa) wagenSzene(S); else if (!h.tot) figur(S, h);
  if (S.D.zugbahn) hochbahn(S); zielkegel(S); geschosse(S, dt); teilchen(S, dt); leuchten(S); lagenOben(S, dt, da_); if (S.lf) mondOben(S); g.restore(); if (S.D.zonen) lagenRand(S); if (S.bw) buecherZeichen(S); if (S.lied) reiheZeichen(S, dt); if (S.gt || S.D.ruf) geraetZeichen(S); if (S.D.schnee) kaltOben(S, dt); koepfe(S); rufe(S);
}
/* Die Hochbahn: drei gelbe Wagen mit hellen Fenstern fahren über den Viadukt, solange man sie hört */
function hochbahn(S) {
  const w = S.wi.find((_, i) => S.D.winden[i][5] === 'bahn'), D = S.D.winden.find(q => q[5] === 'bahn'), { y, x0, x1 } = S.D.zugbahn; if (!w?.an) return; const u = 1 - w.t / D[4], x = x0 + (x1 - x0) * u;
  g.save(); g.globalCompositeOperation = 'lighter'; const l = g.createLinearGradient(0, y - 90, 0, y - 20); l.addColorStop(0, 'rgba(255,206,120,0)'); l.addColorStop(1, 'rgba(255,206,120,.2)'); g.fillStyle = l; g.fillRect(x - 330, y - 90, 330, 70); g.restore();
  for (let i = 0; i < 3; i++) { const a = x - 112 - i * 114; g.fillStyle = '#0f0e0d'; g.fillRect(a - 2, y - 24, 110, 48); g.fillStyle = i === 1 ? '#7d3527' : '#a98436'; g.fillRect(a, y - 22, 106, 44); g.fillStyle = '#4c4a43'; g.fillRect(a + 3, y - 15, 100, 30); g.fillStyle = 'rgba(15,14,13,.7)'; for (let q = 0; q < 4; q++) g.fillRect(a + 14 + q * 25, y - 5, 10, 10); g.fillStyle = '#ffdf98'; for (let q = 0; q < 8; q++) { g.fillRect(a + 5 + q * 12.4, y - 22, 8.6, 4); g.fillRect(a + 5 + q * 12.4, y + 18, 8.6, 4); } }
}
const LANG_ = { mauser: 'enfield' }; // sieht von oben aus wie das englische Gewehr
function figur(S, m) {
  if (m.last) zeltbahn(S, m);
  const l = klemm((m.tot ? m.licht = misch(m.licht ?? .2, hell(S, m.x, m.y, 8 + boden(S, m)), .1) : m.licht ?? .2) * 1.15 + .08, 0, 1); g.globalAlpha = m.ki && !m.tot ? m.sicht : 1; if (!m.tot) schatten(g, S, m);
  mensch(g, m, { wer: m.tracht || (m.ki ? 'b' : m.id), l, t: S.t, tot: m.tot, waffe: m.ki ? LANG_[m.waffe] || m.waffe : S.D.ohne ? m.gewehr || 0 : m.kam ? m.aus ? 0 : 'enfield' : m.id === 'held' ? m.zieht || m.traegt || S.tut ? 0 : LANG_[m.waffe] || 'p08' : m.feuert ? 'mg14' : 0, zielt: S.D.ohne ? 0 : m.ki ? m.zustand === 'kampf' : m.kam ? m.hoch > 12 : !!m.zielt, haende: m.zustand === 'haende', haelt: m.zieht || m.traegt || m.last || m === S.held && S.tut, wurf: m.wurf ? S.t - m.wurf : 9 }); if (m.traegt) stapelBild(S, m); g.globalAlpha = 1;
  if (m === S.held && m.zieht) { const e = S.egon, a = Math.atan2(e.y - m.y, e.x - m.x); g.strokeStyle = '#0f0e0d'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(m.x + Math.cos(a) * 14, m.y + Math.sin(a) * 14); g.lineTo(e.x - Math.cos(a) * 8, e.y - Math.sin(a) * 8); g.stroke(); }
}
/* Was jemand hinter sich herzieht, liegt unter einer Zeltbahn */
function zeltbahn(S, m) {
  const p = m.bahn ??= [m.x - Math.cos(m.a) * 44, m.y - Math.sin(m.a) * 44], a = Math.atan2(m.y - p[1], m.x - p[0]), d = Math.hypot(m.x - p[0], m.y - p[1]); if (d > 44) { p[0] = m.x - Math.cos(a) * 44; p[1] = m.y - Math.sin(a) * 44; }
  const l = klemm(hell(S, p[0], p[1], boden(S, { x: p[0], y: p[1] }) + 8) * 1.15 + .08, 0, 1); g.save(); g.translate(p[0], p[1]); g.rotate(a); for (const [q, f] of [[1.09, '#0f0e0d'], [1, TON('#6f684f', l)]]) { g.fillStyle = f; g.beginPath(); for (const [x, y] of [[25, -3], [20, -10], [-6, -11], [-30, -8], [-33, 0], [-29, 8], [-4, 11], [20, 10], [25, 3]]) g.lineTo(x * q, y * q); g.closePath(); g.fill(); }
  g.strokeStyle = TON('#4a4536', l); g.lineWidth = 1.3; for (const [x, y, u, v] of [[16, -6, -20, -4], [14, 5, -22, 5], [4, -10, 0, 10], [-14, -9, -17, 8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); } g.strokeStyle = '#0f0e0d'; g.lineWidth = 2; g.beginPath(); g.moveTo(24, 0); g.lineTo(38, 0); g.stroke(); g.restore();
}
function spuren(S) { g.fillStyle = S.D.schnee ? 'rgba(24,38,62,.42)' : 'rgba(12,13,15,.4)'; for (const p of A.spuren) { if (Math.abs(p[1] - A.k.y) > 460) continue; g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.fillRect(-2.6, -1.3, 5.2, 2.6); g.restore(); } }
function dinge(S) {
  S.D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; const d = Math.hypot(q.x - S.held.x, q.y - S.held.y); if (d > 230) return; const l = klemm(hell(S, q.x, q.y, 20) + .4, 0, 1), c = h => TON(h, l), P = .5 + .5 * Math.sin(S.t * 3); g.save(); g.translate(q.x, q.y); g.strokeStyle = `rgba(236,228,207,${.2 + P * .4})`; g.lineWidth = 1.2; g.setLineDash([3, 4]); g.beginPath(); g.arc(0, 0, 14 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); g.rotate(i * 1.3); const kasten = (a, b, w, h, f) => { g.fillStyle = '#0f0e0d'; g.fillRect(a - 1.2, b - 1.2, w + 2.4, h + 2.4); g.fillStyle = c(f); g.fillRect(a, b, w, h); };
    if (q.art === 'kohle') { for (const [x, y, w] of [[-7, -2, .3], [3, 5, 1.2], [7, -5, -.6]]) { g.save(); g.translate(x, y); g.rotate(w); kasten(-3, -4.4, 6, 8.8, '#8f897b'); g.fillStyle = c('#5a554b'); g.fillRect(-3, -1.4, 6, 1.2); g.restore(); } } else if (q.art === 'verband') { kasten(-6, -4, 12, 8, '#d9d0bb'); g.fillStyle = c('#8f2c1c'); g.fillRect(-1, -3, 2, 6); g.fillRect(-3, -1, 6, 2); } else if (q.art === 'schere') { kasten(-9, -1, 12, 2, '#6a6a66'); kasten(1, -4, 9, 2.4, '#8a5c3a'); kasten(1, 2, 9, 2.4, '#8a5c3a'); } else if (q.art === 'magazin') { kasten(-3, -7, 5, 13, '#77736a'); kasten(-3, 5, 7, 2, '#77736a'); } else if (q.art === 'granaten') { for (const o of [-4, 5]) { g.beginPath(); g.ellipse(o, 0, 4.6, 5.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(o, 0, 3.4, 4.6, 0, 0, 7); g.fillStyle = c('#5b5a4c'); g.fill(); } } else { kasten(-15, -1.4, 28, 2.8, '#4c4e4d'); kasten(-20, -2.2, 8, 4.4, '#6e4f33'); kasten(-4, 1, 6, 5, '#4a4c4a'); } g.restore(); });
  if (S.D.arbeit) arbeitsring(S); if (S.bw) buchringe(S); if (S.gt || S.eb) geraetRinge(S); if (S.ka) kaltRinge(S); if (S.me) mengeRinge(S);
  for (const b of S.bomben) if (b.art === 'kohle') { const z = b.z - S.karte.z(b.x, b.y), s = 3 + z / 26; g.fillStyle = 'rgba(8,9,12,.4)'; g.beginPath(); g.arc(b.x + z * .4, b.y + z * .25, 3, 0, 7); g.fill(); g.fillStyle = '#0d0c0b'; g.beginPath(); g.arc(b.x, b.y - z * .3, s + 1, 0, 7); g.fill(); g.fillStyle = '#4b4742'; g.beginPath(); g.arc(b.x - .6, b.y - z * .3 - .8, s * .6, 0, 7); g.fill(); } else if (b.art === 'mills') { const z = b.z - S.karte.z(b.x, b.y), s = 1 + z / 60; g.fillStyle = 'rgba(8,9,12,.4)'; g.beginPath(); g.ellipse(b.x + z * .5, b.y + z * .3, 4, 3, 0, 0, 7); g.fill(); g.save(); g.translate(b.x, b.y); g.rotate(b.dreh); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 4.6, 3.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(-.4, -.4, 3.2, 2.5, 0, 0, 7); g.fillStyle = '#77745f'; g.fill(); g.restore(); if (b.liegt || b.von !== 'held') { const r = 1 - b.t / b.lunte; g.strokeStyle = `rgba(190,74,48,${.55 + .4 * Math.sin(b.t * 18)})`; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, 12, -1.57, -1.57 + 6.283 * r); g.stroke(); g.lineWidth = 1; g.globalAlpha = .4; g.beginPath(); g.arc(b.x, b.y, REICH.mills * .9, 0, 7); g.stroke(); g.globalAlpha = 1; } } else { const u = b.t / b.lunte; g.strokeStyle = `rgba(16,15,14,${.15 + u * .5})`; g.lineWidth = 3; g.setLineDash([7, 6]); g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); g.setLineDash([]); g.strokeStyle = `rgba(200,90,60,${u * .6})`; g.lineWidth = 1.4; g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); }
}
/* Wo es etwas zu tun gibt: ein Ring, der sich beim Arbeiten schließt */
function arbeitsring(S) {
  /* Die Nummer auf dem Seitenruder, danach das Loch im Tuch */
  if (S.D.wrack?.typ === 'nieuport') { const { x, y, a } = S.D.wrack, l = klemm(hell(S, 379, 591, 14) + .22, 0, 1); g.save(); g.translate(379, 591); g.rotate(a + .35 + 1.57); if (S.w.nummer || S.w.nummer_verzicht) { g.fillStyle = '#0d0c0b'; g.beginPath(); for (const p of [[-11, -5], [2, -6.4], [11, -4.4], [10, 5], [-1, 6], [-11, 4.4]]) g.lineTo(...p); g.fill(); } else { g.strokeStyle = TON('#26231f', l * .6); g.lineWidth = 1.5; const z = (...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke(); }; z([-10, -4], [-10, 4], [-7, 3.4], [-6.6, 1], [-10, 0], [-7, -1], [-7.2, -3.4], [-10, -4]); z([-3, -3], [-2, -4], [-2, 4]); z([5, -4], [1.4, -4], [1.4, -.6], [4.4, -.4], [4.6, 3], [1.2, 4]); z([11, -4], [8, -1], [8, 3.4], [11, 3.4], [11, .4], [8, .4]); } g.restore(); }
  const h = S.held, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3); for (const a of S.D.arbeit) { if (S.getan[a.id] !== undefined || a.nimmt && !h.kohle || a.wenn && !a.wenn.split(' & ').every(c => wahrheit(S, c)) || Math.hypot(a.x - h.x, a.y - h.y) > 240) continue; const u = (S.werk[a.id] || 0) / a.dauer; g.strokeStyle = `rgba(236,228,207,${a === q ? .55 + P * .4 : .2 + P * .25})`; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.arc(a.x, a.y, 16 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(a.x, a.y, 21, -1.57, -1.57 + 6.283 * u); g.stroke(); } }
}
/* Regale und Fenster, an denen es etwas zu tun gibt */
function buchringe(S) { const h = S.held, B = S.D.buecher, P = .5 + .5 * Math.sin(S.t * 3), q = arbeitHier(S), l = h.traegt ? B.waende.map(([a, b, c, d], i) => S.bw[i].b.length < BSTAPEL && [(a + c) / 2, d + 14, 'fenster' + i]) : B.regale.map((r, i) => S.br[i] > 0 && [r.x, r.y, 'regal' + i]); for (const r of l) { if (!r || Math.hypot(r[0] - h.x, r[1] - h.y) > 260) continue; g.strokeStyle = `rgba(236,228,207,${q?.id === r[2] ? .55 + P * .4 : .2 + P * .25})`; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.arc(r[0], r[1], 15 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); const u = (S.werk[r[2]] || 0) / (q?.id === r[2] ? q.dauer : 9); if (u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(r[0], r[1], 20, -1.57, -1.57 + 6.283 * u); g.stroke(); } } }
/* Geräusche: fremde als Ringe am Ort, die eigenen als dünner Kreis, so weit sie reichen */
function ring(S, q) { if (q.art === 'stein') { const u = q.t; g.strokeStyle = `rgba(236,214,150,${.9 * (1 - u)})`; g.lineWidth = 2; for (const r of [9, 24, 44]) { g.beginPath(); g.arc(q.x, q.y, r * (.3 + u), 0, 7); g.stroke(); } return; } const e = !q.eigen && S.leute.find(m => m.id === q.wer); if (e && e.sicht > .6) return; const u = q.t; g.strokeStyle = q.eigen ? `rgba(236,228,207,${.13 * (1 - u)})` : `rgba(222,206,164,${.75 * (1 - u)})`; g.lineWidth = q.eigen ? 1 : 1.8; g.beginPath(); g.arc(q.x, q.y, q.eigen ? q.r * Math.min(1, .3 + u * 2) : 5 + u * 26, 0, 7); g.stroke(); if (!q.eigen) { g.beginPath(); g.arc(q.x, q.y, 2 + u * 13, 0, 7); g.stroke(); } }
function zielkegel(S) {
  const h = S.held; if (h.tot) return; const E = A.E, F = A.finger;
  if (F.wurf?.an) { const { x, y } = F.wurf; g.strokeStyle = 'rgba(236,228,207,.8)'; g.lineWidth = 1.4; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo((h.x + x) / 2, (h.y + y) / 2 - 40, x, y); g.stroke(); g.beginPath(); g.arc(x, y, REICH.mills * .72, 0, 7); g.stroke(); g.setLineDash([]); return; }
  if (S.D.ohne) { if (!h.zielt || !h.zw) return; const [x, y] = h.zw, f = h.kohle > 0 ? '236,228,207' : '150,140,120'; g.strokeStyle = `rgba(${f},.75)`; g.lineWidth = 1.5; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo((h.x + x) / 2, (h.y + y) / 2 - 34, x, y); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(x, y, 7, 0, 7); g.stroke(); g.strokeStyle = `rgba(${f},.2)`; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, getoese(S, x, y) ? 250 : 250, 0, 7); g.stroke(); return; }
  if (!h.zielt) return; const q = zielpunkt(S, h, h.a), c = Math.cos(q.a), s = Math.sin(q.a), z0 = boden(S, h) + h.hoch - 2; let r = q.e ? abst(q.e, h) : 330; for (let d = 34; d < r; d += 8) if (S.karte.z(h.x + c * d, h.y + s * d) > misch(z0, q.z, d / Math.max(60, q.e ? r : 170))) { r = d; break; }
  const w = klemm(h.streu, .015, .5), a0 = q.a - w, a1 = q.a + w, bereit = h.takt <= 0 && !(h.laedt > 0) && h.mag > 0, f = bereit ? '236,228,207' : '150,140,120'; g.fillStyle = `rgba(${f},.09)`; g.beginPath(); g.moveTo(h.x + c * 20, h.y + s * 20); g.arc(h.x, h.y, r, a0, a1); g.fill(); g.strokeStyle = `rgba(${f},.6)`; g.lineWidth = 1.1; for (const a of [a0, a1]) { g.beginPath(); g.moveTo(h.x + Math.cos(a) * 26, h.y + Math.sin(a) * 26); g.lineTo(h.x + Math.cos(a) * r, h.y + Math.sin(a) * r); g.stroke(); }
  if (q.e) { const e = q.e, R = 15 + w * 60; g.strokeStyle = `rgba(226,120,84,.95)`; g.lineWidth = 1.8; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(e.x, e.y, R, i * 1.571 + .5, i * 1.571 + 1.07); g.stroke(); } } else { g.beginPath(); g.arc(h.x + c * r, h.y + s * r, 3, 0, 7); g.stroke(); }
}
function geschosse(S, dt) { for (const q of S.kugeln) { const c = Math.cos(q.a), s = Math.sin(q.a), n = g.createLinearGradient(q.x - c * 46, q.y - s * 46, q.x, q.y); n.addColorStop(0, 'rgba(246,226,176,0)'); n.addColorStop(1, 'rgba(250,234,196,.9)'); g.strokeStyle = n; g.lineWidth = 1.7; g.beginPath(); g.moveTo(q.x - c * 46, q.y - s * 46); g.lineTo(q.x, q.y); g.stroke(); } }
/* Aus Ereignissen werden Teilchen und Töne */
function fxAus(S) {
  for (const f of S.fx) { TONFX[f.art]?.(S, f); const T = A.teile, R = Math.random, l = hell(S, f.x, f.y, boden(S, f) + 15), auf = (n, o) => { for (let i = 0; i < n; i++) T.push(o(i)); }, d = Math.hypot(f.x - S.held.x, f.y - S.held.y);
    if (S.lied) reiheFx(S, f, auf, R); if (S.wa) wagenFx(S, f, auf, R);
    if (f.art === 'schritt' || f.art === 'kriech') { const m = S.leute.find(q => q.id === f.wer); if (m && (m.sicht === undefined || m.sicht > .3)) { const q = f.art === 'kriech' ? 0 : m.letzt % 2 ? 4 : -4; A.spuren.push([f.x - Math.sin(m.a) * q, f.y + Math.cos(m.a) * q, m.a]); if (A.spuren.length > (S.D.schnee ? 640 : 260)) A.spuren.shift(); } }
    else if (f.art === 'schuss') { T.push({ a: 'feuer', x: f.x, y: f.y, w: f.a, t: 0, d: .07, g: f.w === 'p08' || f.w === 'webley' ? .8 : 1.15 }); auf(3, () => ({ a: 'rauch', x: f.x, y: f.y, vx: Math.cos(f.a) * 26 + (R() - .5) * 14, vy: Math.sin(f.a) * 26 + (R() - .5) * 14, r: 3, w: 12, t: 0, d: .8 + R() * .5, l })); if (f.wer === 'held') A.bebt = Math.max(A.bebt, .22); }
    else if (f.art === 'dreck' || f.art === 'splitter') auf(6, () => { const a = f.a + Math.PI + (R() - .5) * 1.7, v = 30 + R() * 90; return { a: 'korn', x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + R() * 1.6, t: 0, d: .3 + R() * .3, l, h: f.art === 'splitter' }; });
    else if (f.art === 'papier' || f.art === 'buchfall') auf(f.art === 'papier' ? 7 : 12, () => { const a = 1.57 + (R() - .5) * 2.2, v = 26 + R() * 70; return { a: 'blatt', x: f.x + (R() - .5) * 14, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2.2 + R() * 2.2, w: R() * 6, t: 0, d: 1 + R() * 1.4, l }; });
    else if (f.art === 'stuerz') { auf(26, () => ({ a: 'rauch', x: f.x + (R() - .5) * f.b, y: f.y + (R() - .5) * f.h, vx: (R() - .5) * 60, vy: (R() - .5) * 60, r: 12, w: 34, t: 0, d: 1.6 + R() * 1.6, l: .5 })); A.bebt = Math.max(A.bebt, klemm(1.3 - d / 420, .2, 1)); }
    else if (f.art === 'knall') { const s = f.gross ? 1.35 : 1; T.push({ a: 'blitz', x: f.x, y: f.y, t: 0, d: .16, g: s }); auf(34 * s | 0, () => { const a = R() * 6.283, v = (50 + R() * 230) * s; return { a: 'korn', x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1.4 + R() * 3.4, t: 0, d: .5 + R() * .6, l: .4 }; }); auf(12, () => { const a = R() * 6.283, v = 16 + R() * 40; return { a: 'rauch', x: f.x + Math.cos(a) * 12, y: f.y + Math.sin(a) * 12, vx: Math.cos(a) * v + 8, vy: Math.sin(a) * v, r: 12 * s, w: 24, t: 0, d: 1.6 + R() * 1.6, l: .35, dunkel: 1 }; }); A.bebt = Math.max(A.bebt, klemm(1.25 - d / 420, .15, 1)); }
    else if (f.art === 'setz') { A.sprung = 1; A.blende = 1; A.spuren.length = 0; }
    else if (f.art === 'wund') { A.wund = f.x === S.held.x ? 1 : A.wund; auf(4, () => ({ a: 'korn', x: f.x, y: f.y, vx: (R() - .5) * 50, vy: (R() - .5) * 50, r: 1.2, t: 0, d: .35, l: .3, rot: 1 })); } }
  S.fx.length = 0; if (A.S.t - (A.atem || 0) > 1.7) { A.atem = A.S.t; for (const m of S.leute) if (da(m) && (!m.ki || m.sicht > .5)) A.teile.push({ a: 'rauch', x: m.x + Math.cos(m.a) * 12, y: m.y + Math.sin(m.a) * 12, vx: Math.cos(m.a) * 9 + 3, vy: Math.sin(m.a) * 9, r: 2, w: 6, t: 0, d: 1.1, l: (m.licht || .2) + .15, z: .5 }); }
}
function teilchen(S, dt) {
  A.teile = A.teile.filter(p => (p.t += dt) < p.d); for (const p of A.teile) { const u = p.t / p.d; if (p.vx !== undefined) { p.x += p.vx * dt; p.y += p.vy * dt; const f = Math.exp(-dt * (p.a === 'korn' ? 3.4 : 1.4)); p.vx *= f; p.vy *= f; }
    if (p.a === 'rauch') { const v = 60 + 150 * klemm(p.l, 0, 1), q = p.dunkel ? v * .55 : v; g.fillStyle = `rgba(${q | 0},${q * .98 | 0},${q * .93 | 0},${(1 - u) * (p.z || .32)})`; g.beginPath(); g.arc(p.x, p.y, p.r + p.w * Math.sqrt(u), 0, 7); g.fill(); }
    else if (p.a === 'korn') { g.fillStyle = p.rot ? '#6e231a' : p.h ? '#a08c6c' : u < .25 && p.l > .35 ? '#6b6457' : '#191715'; const s = p.r * (1 - u * .5); g.fillRect(p.x - s, p.y - s, s * 2, s * 2); }
    else if (p.a === 'blatt') { g.save(); g.translate(p.x, p.y); g.rotate(p.w + p.t * 3); g.globalAlpha = Math.min(1, (1 - u) * 2); g.fillStyle = TON('#e6dcc2', klemm(p.l + .2, 0, 1)); g.fillRect(-p.r, -p.r * .7 * Math.abs(Math.cos(p.t * 5)) - .4, p.r * 2, p.r * 1.4 * Math.abs(Math.cos(p.t * 5)) + .8); g.globalAlpha = 1; g.restore(); }
    else if (p.a === 'feuer') { g.save(); g.translate(p.x, p.y); g.rotate(p.w); g.scale(p.g, p.g); for (const [f, s] of [['rgba(214,140,70,.8)', 1.25], ['#fdf3d6', .8]]) { g.fillStyle = f; g.beginPath(); for (const [x, y] of [[-3, -3], [9, -5], [7, -2], [22, 0], [7, 2], [9, 5], [-3, 3]]) g.lineTo(x * s, y * s); g.fill(); } g.restore(); }
    else if (p.a === 'blitz') { const r = (34 + 60 * u) * p.g; const q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); q.addColorStop(0, `rgba(255,246,218,${1 - u})`); q.addColorStop(.45, `rgba(224,160,88,${.8 * (1 - u)})`); q.addColorStop(1, 'rgba(120,60,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); } }
}
function leuchten(S) { if (S.D.tarn) for (const l of S.lichter) if ((l.art === 'lampe' || l.art === 'laterne') && l.k > .02) { const m = l.wer !== undefined && S.leute.find(q => q.id === l.wer); if (m && m.sicht < .1 && !S.karte.frei(S.held.x, S.held.y, S.karte.z(S.held.x, S.held.y) + 26, l.x, l.y, l.z)) continue; const r = (l.art === 'laterne' ? 26 : 34) * (.7 + .5 * l.k), q = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, r); q.addColorStop(0, `rgba(255,226,160,${.9 * Math.min(1, l.k + .3)})`); q.addColorStop(.18, 'rgba(240,186,110,.5)'); q.addColorStop(1, 'rgba(220,150,80,0)'); g.fillStyle = q; g.beginPath(); g.arc(l.x, l.y, r, 0, 7); g.fill(); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(l.x, l.y, 2.4, 0, 7); g.fill(); }
  for (const l of S.lichter) if (l.art === 'leucht' && l.k > .02) { const f = l.t < 1.15 ? .5 : 1, r = (24 + 10 * l.k) * f, q = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, r * 2.2); q.addColorStop(0, `rgba(255,250,230,${.95 * Math.max(.5, l.k)})`); q.addColorStop(.16, `rgba(250,236,200,${.55 * f})`); q.addColorStop(1, 'rgba(250,236,200,0)'); g.fillStyle = q; g.beginPath(); g.arc(l.x, l.y, r * 2.2, 0, 7); g.fill(); if (f === 1) { g.strokeStyle = 'rgba(236,228,207,.35)'; g.lineWidth = .8; g.beginPath(); g.arc(l.x + 3, l.y - 24, 11, 3.3, 6.1); for (const x of [-8, 3, 14]) { g.moveTo(l.x + x, l.y - 26); g.lineTo(l.x, l.y - 4); } g.stroke(); } } }

/* ----- Zeichen über den Köpfen, Pfeile am Rand, Sprechblasen ----- */
function koepfe(S) {
  if (S.hspur) spitzelZeichen(S);
  const h = S.held; for (const m of S.leute) { if (!m.ki || m.fried || !da(m) || m.zustand === 'flieht' || m.zustand === 'haende') continue; const [x, y] = schirm(m.x, m.y), drauf = m.sicht > .35 && y > oben() + 60 && y < unten() - 90 && x > 6 && x < 474, k = m.zustand === 'kampf', q = m.zustand === 'horch' || m.zustand === 'such';
    if (drauf) { if (k || q || m.merk > .05) { W2.schreib(k ? '!' : '?', x + 1.5, y - 20, 27, 'hand', INK_, 'center', 600); W2.schreib(k ? '!' : '?', x, y - 21.5, 27, 'hand', k ? '#d9674a' : `rgba(236,220,170,${q ? 1 : .35 + m.merk})`, 'center', 600); } }
    if (!k && m.merk > .06 && (m.schaut > .03 || q)) { const [hx, hy] = schirm(h.x, h.y), a = Math.atan2(m.y - h.y, m.x - h.x); g.lineWidth = 6; g.strokeStyle = 'rgba(14,12,10,.5)'; g.beginPath(); g.arc(hx, hy, 46, a - .34, a + .34); g.stroke(); g.lineWidth = 3; g.strokeStyle = `rgba(${m.merk > .7 ? '217,103,74' : '236,220,170'},.95)`; g.beginPath(); g.arc(hx, hy, 46, a - .34 * m.merk, a + .34 * m.merk); g.stroke(); }
    if (k && (y < oben() + 40 || y > unten() - 80 || x < 0 || x > 480) && abst(m, h) < 700) rand(x, y, '#d9674a'); }
  const e = S.egon; if (e.da && !e.fort && !h.zieht) { const [x, y] = schirm(e.x, e.y); if (y > unten() - 100 || y < oben() + 70 || x < 0 || x > 480) rand(x, y, '#ece4cf', S.D.egon.n || 'Egon'); }
}
function rand(x, y, f, t) { const X = klemm(x, 26, 454), Y = klemm(y, oben() + 104, unten() - 130), a = Math.atan2(y - Y, x - X); g.save(); g.translate(X, Y); g.rotate(a); g.fillStyle = f; g.strokeStyle = 'rgba(14,12,10,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(13, 0); g.lineTo(-7, -8); g.lineTo(-3, 0); g.lineTo(-7, 8); g.closePath(); g.stroke(); g.fill(); g.restore(); if (t) W2.schreib(t, klemm(X, 40, 440), Y - 14, 17, 'hand', f, 'center', 600); }
function rufe(S) {
  S.rufe = S.rufe.filter(r => S.t < r.zeit + r.d); const z = new Set(), belegt = [];
  for (const r of [...S.rufe].reverse()) { if (S.t < r.zeit || z.has(r.wer)) continue; z.add(r.wer); const m = S.leute.find(q => q.id === r.wer) || S.leute.find(q => q.trupp === r.wer && da(q)) || (S.wa ? stimme_(S, r.wer) : ortStimme(S, r.wer)); if (!m) continue; const eng = !!m.ki, key = r.wer.slice(0, 2) + r.t; let b = A.blasen.get(key); if (!b) { b = blaseBild(r.t, eng, S.wa ? S.D.stimmen?.[r.wer] : S.D.stimmen?.[r.wer]?.[0]); A.blasen.set(key, b); if (A.blasen.size > 24) A.blasen.delete(A.blasen.keys().next().value); }
    const [x, y] = schirm(m.x, m.y); let bx = klemm(x - b.w / 2, 6, 474 - b.w), by = klemm(y - b.h - 26, oben() + 96, unten() - 220); const [hx, hy] = schirm(S.held.x, S.held.y); if (hx > bx - 16 && hx < bx + b.w + 16 && hy > by - 16 && hy < by + b.h + 16) by = Math.max(oben() + 96, hy - b.h - 30); /* Hannes bleibt zu sehen */ for (const [a, c, d, e] of belegt) if (bx < a + d && bx + b.w > a && by < c + e && by + b.h > c) by = c + e + 4; belegt.push([bx, by, b.w, b.h]); const u = Math.min(1, (S.t - r.zeit) * 7, (r.zeit + r.d - S.t) * 5);
    const zx = klemm(x, bx + 18, bx + b.w - 18), zu = y > by + b.h / 2 ? by + b.h - 5 : by + 5, l = klemm(Math.hypot(x - zx, y - zu) - 14, 0, 34), a = Math.atan2(y - zu, x - zx); g.globalAlpha = u * (eng && m.sicht < .3 ? .75 : 1); g.beginPath(); g.moveTo(zx - 7, zu); g.lineTo(zx + Math.cos(a) * l, zu + Math.sin(a) * l); g.lineTo(zx + 7, zu); g.fillStyle = W2.PAP; g.fill(); g.strokeStyle = INK_; g.lineWidth = 1.8; g.stroke(); g.drawImage(b.c, bx, by, b.w, b.h); g.globalAlpha = 1; }
}
/* Wer nicht zu sehen ist: stimmen { tuer: ['Hinter der Tür', x, y] } */
const ortStimme = (S, w) => { const q = S.D.stimmen?.[w]; return Array.isArray(q) && { x: q[1], y: q[2] }; };
/* Im Wagen sieht man nicht, wer spricht: Die Blase hängt am Dach und nennt den Namen */
const stimme_ = (S, w) => { const h = S.held; if (w === 'sa') return S.leute.filter(p => p.sa && da(p)).sort((a, b) => abst(a, h) - abst(b, h))[0]; const f = w === 'sa_gast' || w === 'perl' ? 2 : -20; return S.D.stimmen?.[w] && { x: h.x + Math.cos(h.a) * f, y: h.y + Math.sin(h.a) * f }; };
function blaseBild(t, eng, name) {
  const px = eng ? 20 : 22, lh = px + 1; W2.schrift(px, 'hand', 600); const z = W2.umbruch(t, eng ? 150 : 218), n_ = name ? 13 : 0, w = Math.ceil(Math.max(n_ && name.length * 7.4 + 6, ...z.map(s => g.measureText(s).width))) + 30, h = z.length * lh + 20 + n_, c = W2.leinwand(w * 2, h * 2), k = W2.stift(c); k.scale(2, 2);
  W2.malen(t.length * 7 + w, 2, () => { const p = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283, C = Math.cos(a), s = Math.sin(a); return [w / 2 + Math.sign(C) * Math.abs(C) ** .5 * (w / 2 - 4), h / 2 + Math.sign(s) * Math.abs(s) ** .5 * (h / 2 - 4)]; }); W2.flaeche(k, p, W2.PAP); W2.umriss(k, p, 3.6); });
  k.font = g.font; k.textAlign = 'center'; k.fillStyle = eng ? '#3d3528' : '#191512'; z.forEach((s, i) => k.fillText(s, w / 2, 10 + n_ + px * .8 + i * lh)); if (name) { W2.schrift(13, 'jost', 800); k.font = g.font; k.fillStyle = '#7a4a32'; k.fillText(name, w / 2, 21); } return { c, w, h };
}

/* ----- Anzeigen und Knöpfe ----- */
function knoepfe() {
  const S = A.S, h = S.held, e = S.egon, y = unten() - 66, o = [], nah = abst(h, e) < NAH, tut = arbeitHier(S); if (S.aus) return o; if (tut) o.push(['arbeit', S.tut ? 'AUFHÖREN' : tut.knopf, tut.b, 1]); if (S.wa) { const W = S.wa; if (!W.gast && !S.w.leer_) o.push(['duck', W.duck ? 'KÖPFE HOCH' : 'KÖPFE RUNTER', 'koepfe', W.duck]); o.push(['lampe', W.licht ? 'LICHT AUS' : 'LICHT AN', 'lampe', !W.licht], ['hupe', 'HUPE', 'hupe', W.hupe > 0]); } else if (!S.D.brav) o.push(['runter', h.liegt ? 'AUF' : 'HINLEGEN', h.liegt ? 'hoch' : 'runter', h.liegt]); if (e.da && !e.fort) o.push(['egon', h.zieht ? 'LOSLASSEN' : nah ? `${(S.D.egon.n || 'Egon').toUpperCase()} ZIEHEN` : e.folgt ? 'BLEIB' : 'KOMM', 'egon', h.zieht || nah && !h.zieht && S.t < 60]);
  if (S.sl && (S.sl.an || Math.hypot(S.sl.x - h.x, S.sl.y - h.y) < 66 && !h.traegt)) o.push(['egon', S.sl.an ? 'LOSLASSEN' : 'ZIEHEN', 'schlitten', S.sl.an]);
  if (S.gspur && gaeste(S).length && !S.D.brav) o.push(['zug', S.gfolgt ? 'WARTET' : 'KOMMT', 'egon', !S.gfolgt]);
  if (S.lied) o.push(['lied', S.lied.an ? 'STILL' : S.D.reihe.knopf || 'SINGEN', 'lied', S.lied.an]);
  if (S.D.ruf && (!S.D.ruf.wenn || S.D.ruf.wenn.split(' & ').every(q => wahrheit(S, q)))) o.push(['ruf', S.D.ruf.knopf, 'ruf', 0]); if (S.mi && S.w.faden_) o.push(['klopf', 'KLOPFEN', 'horchstab', S.mi.kt > .3]); if (S.lf?.morse) o.push(['kurz', 'KURZ', 'kurz', 0], ['lang', 'LANG', 'lang', 0]);
  if (e.mg > 0 && !e.fort) o.push(['feuer', e.feuert ? 'FEUER AUS' : 'FEUERSCHUTZ', 'mg', e.feuert, e.mg]); if (h.verband > 0 && verbandFuer(S)) o.push(['verband', verbandFuer(S) === h ? 'VERBINDEN' : verbandFuer(S).kam ? 'IHN VERB.' : 'EGON VERB.', 'verband', 0, h.verband]); if (h.granaten > 0) o.push(['wurf', 'GRANATE', 'granate', A.finger.wurf, h.granaten]);
  const w = Math.min(112, (464 - (o.length - 1) * 6) / o.length); return o.map((q, i) => ({ k: q[0], t: q[1], b: q[2], an: q[3], n: q[4], x: 8 + i * (w + 6), y, w, h: 58 }));
}
function sinnbild(b, x, y, f) { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = f; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; const l = (...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke(); }, r = (a, b, c) => { g.beginPath(); g.arc(a, b, c, 0, 7); g.fill(); };
  if (b === 'kurz') r(0, 0, 6); else if (b === 'lang') { g.lineWidth = 11; l([-10, 0], [10, 0]); } else if (b === 'koepfe') { r(-6, 1, 4.6); r(6, 1, 4.6); g.lineWidth = 3.4; l([-15, 9], [-9, 5], [0, 8], [9, 5], [15, 9]); l([0, -13], [0, -6]); l([-4, -9], [0, -5], [4, -9]); } else if (b === 'lampe') { r(-7, 0, 6); g.fillRect(-13, -6, 6, 12); for (const y of [-7, 0, 7]) l([3, y * .7], [14, y * 1.2]); } else if (b === 'hupe') { r(-9, 0, 5); l([-4, -2], [5, -3], [12, -8], [12, 8], [5, 3], [-4, 2]); } else if (b === 'lied') { for (const [x, y] of [[-8, 7], [6, 4]]) { g.beginPath(); g.ellipse(x, y, 4.4, 3.4, -.4, 0, 7); g.fill(); } l([-4, 6], [-4, -10], [10, -13], [10, 3]); g.lineWidth = 4.4; l([-4, -8], [10, -11]); } else if (b === 'ruf') { r(-8, 0, 4); g.lineWidth = 2.2; for (const q of [7, 13, 19]) { g.beginPath(); g.arc(-8, 0, q, -.6, .6); g.stroke(); } } else if (b === 'buch') { g.lineWidth = 2; for (const [y, w] of [[8, 14], [2, 12], [-4, 13]]) { g.strokeRect(-w, y - 3, w * 2, 5); } l([-6, -12], [0, -9], [6, -12]); } else if (b === 'horchstab') { l([-3, -15], [2, 10]); g.save(); g.lineWidth = 2; for (const r of [7, 13]) { g.beginPath(); g.ellipse(2, 11, r, r * .42, 0, 0, 7); g.stroke(); } g.restore(); } else if (b === 'fahne') { l([-7, 14], [-7, -14]); g.beginPath(); g.moveTo(-6, -13); g.lineTo(12, -7); g.lineTo(-6, 0); g.fill(); } else if (b === 'klopfen') { g.strokeRect(-1, -13, 15, 25); r(10, 0, 1.4); l([-15, 9], [-9, 1], [-4, -2]); r(-5, -4, 3.4); for (const y of [-11, -6]) l([-9, y], [-13, y - 3]); } else if (b === 'runter') { r(13, 1, 3.6); l([-15, 6], [-4, 4], [8, 4], [16, 7]); l([-15, 6], [-8, 7]); } else if (b === 'hoch') { r(3, -9, 3.6); l([2, -5], [-1, 2], [4, 8]); l([-1, 2], [-6, 8]); l([2, -3], [8, 0]); } else if (b === 'egon') { r(-9, -5, 3.4); l([-9, -1], [-5, 4], [-1, 3]); l([-5, 4], [-8, 9]); r(5, 4, 3); l([8, 6], [17, 7]); } else if (b === 'mg') { l([-15, 1], [15, -3]); l([-15, 1], [-17, 5]); l([4, -1], [1, 8]); l([4, -1], [9, 7]); r(-3, -4, 3.4); } else if (SINN_[b]) { SINN_[b](l, r); } else if (b === 'verband') { g.fillRect(-11, -6, 22, 13); g.fillStyle = '#8f2c1c'; g.fillRect(-1.6, -4, 3.2, 9); g.fillRect(-4.6, -1.1, 9.2, 3.2); } else if (b === 'messer') { g.lineWidth = 4; l([-14, 7], [-5, 2]); g.beginPath(); for (const p of [[-5, -1], [12, -9], [15, -8], [-3, 5]]) g.lineTo(...p); g.closePath(); g.fill(); } else if (b === 'heben') { l([-12, 9], [12, 9]); for (const x of [-6, 6]) { l([x, 4], [x, -8]); l([x - 4, -4], [x, -8], [x + 4, -4]); } } else if (b === 'lampe') { g.lineWidth = 6; l([-13, 1], [-4, 1]); g.lineWidth = 2; for (const y of [-7, 1, 9]) l([2, 1 + (y - 1) * .3], [14, y]); } else { g.beginPath(); g.ellipse(0, 2, 6, 7.4, 0, 0, 7); g.fill(); l([0, -5], [6, -8], [9, -3]); } g.restore(); }
function anzeigen(S, dt) {
  const h = S.held, e = S.egon, o = oben(); const hg = S.D.sonne && !S.D.brav || S.D.kopf ? 138 : 96; let q = g.createLinearGradient(0, o, 0, o + hg); q.addColorStop(0, `rgba(10,11,13,${hg > 96 ? .9 : .82})`); if (hg > 96) q.addColorStop(.55, 'rgba(10,11,13,.72)'); q.addColorStop(1, 'rgba(10,11,13,0)'); g.fillStyle = q; g.fillRect(0, -XT, W, o + hg + XT);
  if (A.wund > 0) { A.wund -= dt * .9; q = g.createRadialGradient(240, 400, 200, 240, 400, 560); q.addColorStop(0, 'rgba(110,30,20,0)'); q.addColorStop(1, `rgba(110,30,20,${.75 * A.wund})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); } if (h.wunden) { q = g.createRadialGradient(240, 400, 260, 240, 400, 580); q.addColorStop(0, 'rgba(20,6,5,0)'); q.addColorStop(1, `rgba(40,10,8,${.17 * h.wunden + .05 * Math.sin(S.t * 5)})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); }
  /* Ziel und Weg */
  W2.schrift(17, 'jost', 800); W2.schreib(S.ziel, 14, o + 25, Math.min(17, 17 * 424 / Math.max(1, g.measureText(S.ziel || '').width)), 'jost', BLASS, 'left', 800); const m = Math.max(0, Math.round((S.ende ? Math.hypot(S.ende.x === undefined ? 0 : h.x - S.ende.x, h.y - S.ende.y) : h.y - A.D.ende.y) / 18)); W2.schreib(m > 2 ? S.wa ? `noch ${(m * S.D.wagen.km[S.w.wald_ ? 1 : 0]).toFixed(1).replace('.', ',')} Kilometer` : `noch ${m} Meter` : (S.ende || A.D.ende).t, 14, o + 45, 15, 'jost', '#b8a888');
  g.strokeStyle = BLASS; g.lineWidth = 3; g.beginPath(); g.moveTo(449, o + 15); g.lineTo(449, o + 33); g.moveTo(458, o + 15); g.lineTo(458, o + 33); g.stroke();
  /* Patronen, Wunden, Egon */
  if (S.wa) wagenAnzeige(S); else if (S.lied) reiheAnzeige(S); else if (S.D.ohne) { const y = o + 60, laut = getoese(S, h.x, h.y), D = S.D; if (!D.brav && D.wurf?.n !== '') W2.schreib(D.wurf?.n || 'Kohle', 14, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); if (!D.brav && D.wurf?.n !== '') for (let i = 0; i < 4; i++) { g.fillStyle = i < h.kohle ? D.wurf?.nie ? '#d9d0bb' : '#0d0c0b' : 'rgba(236,228,207,.14)'; g.strokeStyle = i < h.kohle ? '#b8a888' : 'rgba(236,228,207,.25)'; g.lineWidth = 1.2; g.beginPath(); for (const [a, r] of [[0, 5], [1.1, 6], [2.3, 5], [3.3, 6], [4.4, 5], [5.3, 6]]) g.lineTo((D.wurf ? 84 : 66) + i * 15 + Math.cos(a) * r, y + 8 + Math.sin(a) * r); g.closePath(); g.fill(); g.stroke(); } if (D.mg || D.schuss) for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc(164 + i * 12, y + 8, 4, 0, 7); g.fill(); } W2.schreib(laut ? D.laut ?? 'Die Winde läuft: Man hört dich kaum' : S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf') ? D.flucht || 'Gesehen! Lauf ins Dunkle' : '', D.brav ? 14 : D.mg || D.schuss ? 218 : D.wurf ? 156 : 142, y + 13, 14.5, 'jost', laut ? '#d9b878' : '#d9674a', 'left', 800); }
  let x = 14; const y = o + 60; if (!S.D.ohne) { const mg_ = WAFFE[h.waffe || 'p08'].mag; const eng = mg_ > 12; for (let i = 0; i < mg_; i++) { g.fillStyle = i < h.mag ? '#d9b878' : 'rgba(236,228,207,.22)'; g.fillRect(x, y + (eng ? 4 : 3), eng ? 1.8 : 4, eng ? 9 : 10); if (!eng && i < h.mag) { g.fillStyle = '#9b6b46'; g.beginPath(); g.arc(x + 2, y + 3, 2, 3.14, 6.29); g.fill(); } x += eng ? 2.7 : 7; } W2.schreib(h.laedt > 0 ? 'lädt …' : h.vorrat ? `+ ${h.vorrat}` : h.mag ? '' : 'leer', x + 4, y + 13, 14.5, 'jost', h.mag || h.vorrat ? '#b8a888' : '#d9674a', 'left', 800);
  W2.schreib(S.D.wer || 'Hannes', eng ? 156 : 142, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc((eng ? 217 : 203) + i * 13, y + 8, 4, 0, 7); g.fill(); } if (e.da) { W2.schreib(e.fort ? 'Egon: weg' : 'Egon', 270, y + 13, 14.5, 'jost', e.fort ? '#d9674a' : '#b8a888', 'left', 800); if (!e.fort) { g.fillStyle = 'rgba(236,228,207,.22)'; g.fillRect(308, y + 4, 76, 8); g.fillStyle = e.blut < 40 ? '#c04a30' : e.blut < 62 ? '#b98d52' : BLASS; g.fillRect(308, y + 4, 76 * e.blut / 100, 8); if (e.verbunden) W2.schreib('verbunden', 392, y + 13, 13, 'jost', '#b8a888'); } } }
  lagenAnzeige(S);
  /* Hinweis */
  if (A.tippT > 0 && !A.pause && !A.ende) { A.tippT -= dt; g.globalAlpha = klemm(A.tippT * 2, 0, 1); W2.schrift(17.5, 'jost'); const z = W2.umbruch(A.tipp, 400), b = z.length * 23 + 16, Y = unten() - 88 - b; W2.rahmen(24, Y, 432, b, 'rgba(24,21,18,.86)'); z.forEach((t, i) => W2.schreib(t, 240, Y + 25 + i * 23, 17.5, 'jost', BLASS, 'center')); g.globalAlpha = 1; }
  /* Knöpfe */
  for (const b of knoepfe()) { g.globalAlpha = A.ende ? .3 : 1; W2.rahmen(b.x, b.y, b.w, b.h, b.an ? 'rgba(143,44,28,.92)' : 'rgba(24,21,18,.8)'); sinnbild(b.b, b.x + b.w / 2, b.y + 22, BLASS); W2.schreib(b.t, b.x + b.w / 2, b.y + 50, Math.min(13, b.w / b.t.length * 1.5), 'jost', BLASS, 'center', 800); if (b.n) W2.schreib(String(b.n), b.x + b.w - 7, b.y + 17, 14, 'jost', '#d9b878', 'right', 800); g.globalAlpha = 1; }
  /* Daumen */
  const F = A.finger; if (F.geh) { const { x0, y0, x, y } = F.geh, l = Math.hypot(x - x0, y - y0); g.strokeStyle = 'rgba(236,228,207,.3)'; g.lineWidth = 2; g.beginPath(); g.arc(x0, y0, 50, 0, 7); g.stroke(); g.beginPath(); g.arc(x0, y0, 42, 0, 7); g.globalAlpha = l > 42 ? .9 : .25; g.stroke(); g.globalAlpha = 1; g.fillStyle = 'rgba(236,228,207,.4)'; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); }
  if (F.ziel && !F.ziel.maus) { const { x0, y0, x, y } = F.ziel; g.strokeStyle = 'rgba(226,120,84,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x0, y0, 16, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.fillStyle = 'rgba(226,120,84,.55)'; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); }
  if (A.blende > 0) { g.fillStyle = `rgba(12,12,13,${Math.min(1, A.blende)})`; g.fillRect(0, -XT, W, VH()); if (A.blende > .5 && S.t < 2) { g.globalAlpha = klemm(A.blende * 2 - 1, 0, 1); W2.schreib(A.D.ort, 240, 380, 32, 'jost', BLASS, 'center', 800); W2.schreib(A.D.wann, 240, 412, 19, 'jost', '#b8a888', 'center'); g.globalAlpha = 1; } }
  if (A.ende) { g.fillStyle = `rgba(12,12,13,${klemm(A.ende / 1.2, 0, A.D.tafel?.[S.aus] ? .82 : 1)})`; g.fillRect(0, -XT, W, VH()); }
}
/* Tafel bei Pause und nach der Gefangennahme */
function tafelZeilen(S) { const o = []; if (S.aus) { o.push(['NOCH EINMAL AB HIER', () => zurueckZu(A.stand)], ['VON VORN', vonVorn], ['DABEI BLEIBT ES', () => schluss(S.aus)]); } else o.push(['WEITER', () => { A.pause = 0; }], ['AB HIER NOCH EINMAL', () => zurueckZu(A.stand)], ['VON VORN', vonVorn], ['AUFHÖREN', () => schluss('schluss')]); return o.map(([t, f], i) => ({ t, f, y: 380 + i * 64 })); }
function tafel(S) { if (!S.aus) { g.fillStyle = 'rgba(12,12,13,.72)'; g.fillRect(0, -XT, W, VH()); } const T = A.D.tafel?.[S.aus]; W2.schreib(T ? T[0] : 'Pause', 240, 300, 40, 'jost', BLASS, 'center', 800); W2.schreib(T ? T[1] : A.D.name, 240, 334, 18, 'jost', '#b8a888', 'center'); for (const q of tafelZeilen(S)) { W2.rahmen(90, q.y, 300, 52); W2.schreib(q.t, 240, q.y + 33, 18, 'jost', BLASS, 'center', 800); } }

/* ----- Eingabe ----- */
function ab(x, y, id = 0, art = 'touch', taste = 0) {
  const F = A.finger, S = A.S; A.touch = art !== 'mouse'; if (A.touch) A.maus = null; if (A.pause || A.ende > .9) { const q = tafelZeilen(S).find(q => y >= q.y - 4 && y < q.y + 58 && x > 80 && x < 400); if (q) { snd('klack', { v: .7 }); q.f(); } return; }
  if (A.szeneAn || A.ende) return; if (x > 420 && y < oben() + 52) { A.pause = 1; A.finger = {}; snd('klack', { v: .6 }); return; }
  const b = knoepfe().find(b => x >= b.x - 3 && x <= b.x + b.w + 3 && y >= b.y - 8); if (b) { if (b.k === 'wurf') F.wurf = { id, x: 0, y: 0, x0: x, y0: y, an: 0 }; else A.E[b.k] = 1; snd('tok', { v: .4 }); return; }
  if (art === 'mouse') { A.maus = [x, y]; if (taste === 2) { F.ziel = null; return; } F.ziel = { id, x, y, x0: x, y0: y, maus: 1 }; return; }
  if (x < 240 ? !F.geh || F.geh.id === id : !!F.ziel && !F.geh) F.geh = { id, x0: x, y0: y, x, y }; else if (!F.ziel) F.ziel = { id, x0: x, y0: y, x, y };
}
function zieh(x, y, id = 0) {
  const F = A?.finger; if (!F) return; if (A.maus) A.maus = [x, y]; if (F.geh?.id === id) { F.geh.x = x; F.geh.y = y; } if (F.ziel?.id === id) { F.ziel.x = x; F.ziel.y = y; }
  if (F.wurf?.id === id) { const h = A.S.held, w = F.wurf, dx = x - w.x0, dy = y - w.y0, l = Math.hypot(dx, dy); w.an = l > 24; const d = Math.min(230, l * 1.25); w.x = h.x + dx / (l || 1) * d; w.y = h.y + dy / (l || 1) * d; }
}
function los(x, y, id = 0) {
  const F = A?.finger; if (!F) return; zieh(x, y, id); if (F.geh?.id === id) F.geh = null; if (F.ziel?.id === id) { const z = F.ziel; F.ziel = null; if (z.maus || Math.hypot(z.x - z.x0, z.y - z.y0) > 16) { A.E.schuss = 1; } } if (F.wurf?.id === id) { if (F.wurf.an) A.E.wurf = { x: F.wurf.x, y: F.wurf.y }; F.wurf = null; }
}
function abbruch(id) { const F = A?.finger; if (!F) return; for (const k of ['geh', 'ziel', 'wurf']) if (id === undefined || F[k]?.id === id) F[k] = null; }
function taste(c) {
  if (!A || A.szeneAn) return; A.touch = false; if (A.pause || A.ende > .9) { if (c === 'Enter') tafelZeilen(A.S)[0].f(); return; } const h = A.S.held; if (A.S.wa) { if (c === 'Space' || c === 'KeyC') A.E.duck = 1; else if (c === 'KeyL') A.E.lampe = 1; else if (c === 'KeyH') A.E.hupe = 1; else if (c === 'KeyE') A.E.arbeit = 1; return; } if (c === 'Space' || c === 'KeyC') A.E.runter = 1; else if (c === 'KeyE') A.E.egon = A.E.arbeit = 1; else if (c === 'KeyF') A.E.feuer = A.E.lied = 1; else if (c === 'KeyQ') A.E.zug = 1; else if (c === 'KeyR') A.E.ruf = 1; else if (c === 'KeyK') A.E.kurz = A.E.klopf = 1; else if (c === 'KeyL') A.E.lang = 1; else if (c === 'KeyV') A.E.verband = 1; else if (c === 'KeyG' && h.granaten > 0) { const [x, y] = A.maus ? welt(...A.maus) : [h.x + Math.cos(h.a) * 140, h.y + Math.sin(h.a) * 140], d = Math.hypot(x - h.x, y - h.y) || 1, r = Math.min(230, d); A.E.wurf = { x: h.x + (x - h.x) / d * r, y: h.y + (y - h.y) / d * r }; }
}
/* Zurück-Taste: erst Pause, aus der Pause wieder hinein */
function zurueck() { if (!A || A.szeneAn) return false; if (A.ende) { if (A.D.tafel?.[A.S.aus]) schluss(A.S.aus); return true; } A.pause = A.pause ? 0 : 1; A.finger = {}; return true; }
/* ===== ZU FUSS: Stadt und Hafen in Tusche =====
   Zeichnet, was in der Karte als pflaster, gleis, schutt, kohle, wasser, steg und kasten steht, von oben und in Spielpunkten. Licht und Schatten macht das Gelände (10-gelaende.js). */
function zeichneHafen(k, S, R) {
  const D = S.karte.D, { strich, flaeche, umriss, rund, linie } = W2, INK = '#14120f', re = (a, b, c, d) => [[a, b], [a, b], [c, b], [c, b], [c, d], [c, d], [a, d], [a, d]], voll = (a, b, c, d, f) => { k.fillStyle = f; k.fillRect(a, b, c - a, d - b); }, wack = (v, n = 1) => v + (R() - .5) * n;
  const brett = (a, b, c, d, f, n, quer) => { voll(a, b, c, d, f); for (let i = 1; i < n; i++) { const t = i / n; quer ? linie(k, a, b + (d - b) * t, c, b + (d - b) * t + wack(0), .9, 'gleich', 'rgba(20,18,15,.7)') : linie(k, a + (c - a) * t, b, a + (c - a) * t + wack(0), d, .9, 'gleich', 'rgba(20,18,15,.7)'); } }, rand = (a, b, c, d, w = 2.4) => umriss(k, re(a, b, c, d), w, 1, INK);
  zeichneBoeden(k, D, { R, INK, voll, linie, rand }); zeichneGaerten(k, D, { R, INK, voll, linie, flaeche, rund }); zeichneStadt36(k, D, { R, INK, voll, linie, rand, flaeche, rund }); zeichneFahrwege(k, D, { R, flaeche });
  /* Straßen: Kopfsteine, Bordsteine */
  for (const [a, b, c, d] of D.pflaster || []) { for (let y = b + 5; y < d; y += 9.5) for (let x = a + (y * 7 % 11); x < c; x += 13) if (R() < .5) { const u = x + R() * 5, v = y + R() * 3; k.strokeStyle = R() < .3 ? 'rgba(150,146,134,.5)' : 'rgba(18,17,16,.55)'; k.lineWidth = 1.1; k.beginPath(); k.ellipse(u, v, 5.2, 3.6, 0, 3.4, 6); k.stroke(); } for (const y of [b + 14, d - 14]) for (let x = a; x < c; x += 26) { linie(k, x + 1, y, x + 25, wack(y), 2.6, 'gleich', '#191714'); linie(k, x + 1, y - 1.4, x + 24, y - 1.6, 1.2, 'gleich', '#8f8a7c'); } }
  /* Gleise: Schwellen, dann die Schienen */
  for (const p of D.gleis || []) for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], l = Math.hypot(bx - ax, by - ay), c = (bx - ax) / l, s = (by - ay) / l; for (let t = 5; t < l; t += 12.5) { const x = ax + c * t, y = ay + s * t, q = 16 + R() * 2; strich(k, [[x - s * q, y + c * q], [x, y], [x + s * q, y - c * q]], 5.4, 'gleich', '#191512'); strich(k, [[x - s * (q - 1), y + c * (q - 1) - .8], [x, y - .8], [x + s * (q - 1), y - c * (q - 1) - .8]], 2.6, 'gleich', R() < .5 ? '#5e5243' : '#4c4338'); }
    for (const o of [-10, 10]) { linie(k, ax - s * o, ay + c * o, bx - s * o, by + c * o, 3.6, 'gleich', '#0f0e0d'); linie(k, ax - s * o - .6, ay + c * o - .7, bx - s * o - .6, by + c * o - .7, 1.5, 'gleich', '#a7a69c'); } }
  /* Trümmer: Ziegel, Balken, ein Bettgestell */
  for (const [a, b, c, d] of D.schutt || []) { for (let i = 0; i < (c - a) * (d - b) / 60; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = R() * 3; k.save(); k.translate(x, y); k.rotate(w); voll(-4.6, -2.8, 4.6, 2.8, INK); voll(-3.8, -2.2, 3.6, 1.8, D.beton ? ['#8f8c82', '#75726a', '#a5a196'][R() * 3 | 0] : R() < .6 ? '#7d5140' : R() < .5 ? '#94806a' : '#5f4a40'); k.restore(); }
    for (let i = 0; i < 7; i++) { const x = a + 20 + R() * (c - a - 60), y = b + 14 + R() * (d - b - 28), w = R() * 3, l = 34 + R() * 40; strich(k, [[x, y], [x + Math.cos(w) * l * .5, y + Math.sin(w) * l * .3], [x + Math.cos(w) * l, y + Math.sin(w) * l * .6]], 6.4, 'gleich', INK); strich(k, [[x + 1, y - 1], [x + Math.cos(w) * l * .97, y + Math.sin(w) * l * .58 - 1]], 3.2, 'gleich', '#57483a'); }
    const x = (a + c) / 2 + 20, y = (b + d) / 2; k.save(); k.translate(x, y); k.rotate(.5); for (const v of [-9, 9]) linie(k, -17, v, 17, v, 2.4, 'gleich', '#0f0e0d'); for (let q = -17; q <= 17; q += 5.7) linie(k, q, -9, q, 9, q === -17 || q > 16 ? 2.6 : 1.2, 'gleich', '#33302c'); k.restore();
    /* stehen gebliebene Mauerreste */ if (!D.beton) for (const [u, v, w, h] of [[a, b, 4, d - b], [c - 4, b, 4, (d - b) * .7]]) { for (let q = 0; q < h; q += 7) if (R() < .8) voll(u + wack(0, 2), v + q, u + w + wack(1, 2), v + q + 6, R() < .5 ? '#7d5140' : '#694536'); } }
  if (D.verschneit) for (const [a, b, c, d] of D.schutt || []) schnee_(k, { R, flaeche }, a, b, c, d, 1.6);
  for (const [x, y, r] of D.kohle || []) { flaeche(k, rund(x, y, r, r * .96, 16).map(([a, b]) => [wack(a, 6), wack(b, 6)]), 'rgba(14,13,13,.9)'); for (let i = 0; i < r * 3.2; i++) { const a = R() * 6.28, q = r * Math.sqrt(R()) * .95, X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q, s = 1.6 + R() * 2.6; flaeche(k, rund(X, Y, s, s * .8, 6), '#0b0a0a'); if (R() < .6) flaeche(k, rund(X - .7, Y - .8, s * .5, s * .35, 5), R() < .4 ? '#8c8a86' : '#4a4744'); } }
  /* Wasser: Kaimauern und ein paar Wellen */
  for (const [a, b, c, d] of D.wasser || []) { voll(a, b, c, d, 'rgba(12,15,19,.34)'); for (let i = 0; i < (c - a) * (d - b) / 900; i++) { const x = a + 12 + R() * (c - a - 50), y = b + 8 + R() * (d - b - 14), l = 10 + R() * 26; strich(k, [[x, y], [x + l * .5, y - 1.5 - R() * 2], [x + l, y]], 1.3, 'spitz', R() < .45 ? 'rgba(168,176,178,.8)' : 'rgba(9,11,14,.8)'); }
    const kante = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), c_ = (x1 - x0) / l, s = (y1 - y0) / l; for (let t = 0; t < l; t += 24) { const p = [[-1, -4], [23, -4], [23, 5], [-1, 5]].map(([u, v]) => [x0 + c_ * (t + u) - s * v, y0 + s * (t + u) + c_ * v]); k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = INK; k.fill(); k.beginPath(); p.map(([u, v], i) => [u + (i === 0 || i === 3 ? c_ : -c_) * 1.4 - 0, v + (i < 2 ? 1 : -1) * 1.2]).forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = R() < .5 ? '#7f7a6e' : '#6f6b61'; k.fill(); } };
    if (b > 0) kante(c, b, a, b); if (d < S.karte.h) kante(a, d, c, d); if (a > 0) kante(a, b, a, d); if (c < S.karte.w) kante(c, d, c, b); }
  for (const [a, b, c, d] of D.steg || []) { brett(a, b, c, d, '#7a6c56', Math.round(Math.max(c - a, d - b) / 9), d - b > c - a); for (const x of [a + 1, c - 1]) { linie(k, x, b, x, d, 3, 'gleich', INK); for (let y = b + 4; y < d; y += 26) flaeche(k, rund(x, y, 2.6, 2.6, 6), INK); } }
  /* Gepflasterte Brücke und ein Kahn, der quer im Kanal liegt */
  for (const [a, b, c, d] of D.bruecke || []) { voll(a, b, c, d, '#5b5850'); for (let y = b + 5; y < d; y += 9) for (let x = a + (y * 7 % 12); x < c - 4; x += 12.5) { voll(x, y - 3.6, x + 10.6, y + 3.6, R() < .5 ? '#6d695f' : R() < .5 ? '#625e55' : '#777268'); } for (const x of [a + 26, c - 26]) { linie(k, x, b, x, d, 3, 'gleich', INK); linie(k, x - 1.4, b, x - 1.4, d, 1.3, 'gleich', '#97917f'); } for (const y of [b + 2, d - 2]) linie(k, a, y, c, y, 2.4, 'gleich', INK); }
  for (const [a, b, c, d] of D.zille || []) { const m = (a + c) / 2, form = s => [[m, b - 6 * s], [c - 6 + 3 * s, b + 22], [c + 3 * s, b + 44], [c + 3 * s, d - 40], [c - 8 + 3 * s, d - 12], [m, d + 6 * s], [a + 8 - 3 * s, d - 12], [a - 3 * s, d - 40], [a - 3 * s, b + 44], [a + 6 - 3 * s, b + 22]], fl = (p, f) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = f; k.fill(); }; fl(form(1), INK); fl(form(0), '#6d553c'); for (let x = a + 6; x < c - 3; x += 6.5) linie(k, x, b + 26, x, d - 18, .9, 'gleich', 'rgba(20,14,9,.6)'); voll(a + 7, b + 46, c - 7, d - 56, INK); brett(a + 9, b + 48, c - 9, d - 58, '#87704f', 8, 1); voll(a + 11, d - 46, c - 11, d - 22, INK); voll(a + 13, d - 44, c - 13, d - 24, '#3e5247'); flaeche(k, rund(m + 9, d - 34, 3.6, 3.6, 8), INK); linie(k, a + 4, b + 40, c - 4, b + 40, 2, 'gleich', '#b49a6c'); }
  /* Pfosten und Poller am Kai */
  for (const [x, y] of D.poller || []) { flaeche(k, rund(x, y, 7, 7, 9), INK); flaeche(k, rund(x - 1, y - 1, 4.6, 4.6, 8), '#5d5a55'); }
  for (const [a, b, c, d] of D.taue || []) { strich(k, [[a, b], [(a + c) / 2, (b + d) / 2 + 5], [c, d]], 3.4, 'gleich', '#15120f'); strich(k, [[a, b - .6], [(a + c) / 2, (b + d) / 2 + 4.4], [c, d - .6]], 1.5, 'gleich', '#a08c66'); }
  for (const q of D.kasten) KASTEN[q[5]](k, q, { R, INK, voll, brett, rand, linie, strich, flaeche, umriss, rund, wack });
  for (const [a, b, c, d] of D.steg2 || []) { brett(a, b, c, d, '#94836a', 7, d - b > c - a); rand(a, b, c, d, 2); }
}
const KASTEN = {
  /* Berlin: Hochbahnviadukt mit zwei Gleisen, Litfaßsäule, Lastwagen des Soldatenrats, Leiterwagen, Teppichstange, kahle Linde, Brückengeländer */
  hochbahn(k, [a, b, c, d], { R, INK, voll, linie, rand }) { voll(a, b, c, d, '#57534b'); for (let x = a; x < c; x += 52) { voll(x, b, x + 3, d, 'rgba(14,13,12,.6)'); voll(x + 8, b + 3, x + 46, b + 14, INK); voll(x + 10, b + 5, x + 44, b + 13, '#6d6354'); } for (const y of [b + 44, b + 92]) { for (let x = a + 4; x < c; x += 13) voll(x, y - 15, x + 5, y + 15, R() < .5 ? '#3a322a' : '#453c32'); for (const o of [-9, 9]) { linie(k, a, y + o, c, y + o, 3.6, 'gleich', INK); linie(k, a, y + o - .8, c, y + o - .8, 1.4, 'gleich', '#b2b0a5'); } } rand(a, b, c, d, 4); },
  saeule(k, [a, b, c, d], { R, INK, flaeche, rund, strich }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 2, r + 2, 18), INK); for (let i = 0; i < 9; i++) { const w = i * .7; strich(k, [[x + Math.cos(w) * (r - 1.5), y + Math.sin(w) * (r - 1.5)], [x + Math.cos(w + .3) * (r - .4), y + Math.sin(w + .3) * (r - .4)], [x + Math.cos(w + .56) * (r - 1.5), y + Math.sin(w + .56) * (r - 1.5)]], 3.6, 'gleich', ['#b9ae93', '#96402c', '#8a8470'][i % 3]); } flaeche(k, rund(x, y, r - 4, r - 4, 16), INK); flaeche(k, rund(x - .6, y - .8, r - 5.6, r - 5.6, 16), '#4d5a52'); flaeche(k, rund(x - 1.6, y - 2, r * .3, r * .3, 9), '#7f8d80'); },
  lkw(k, [a, b, c, d], { INK, voll, brett, rand, linie, flaeche, rund }) { const h = d - b; for (const x of [a + 14, c - 24]) for (const y of [b - 3, d - 3]) voll(x - 9, y, x + 9, y + 6, INK); brett(a + 30, b, c, d, '#5b5443', 6, 1); voll(a + 34, b + 4, c - 4, d - 4, 'rgba(12,11,9,.45)'); rand(a + 30, b, c, d); voll(a + 14, b + 2, a + 32, d - 2, '#4b4a40'); rand(a + 14, b + 2, a + 32, d - 2, 2); voll(a - 2, b + h * .22, a + 14, d - h * .22, '#55534a'); rand(a - 2, b + h * .22, a + 14, d - h * .22, 2); for (let i = 1; i < 4; i++) linie(k, a + i * 3.4, b + h * .28, a + i * 3.4, d - h * .28, 1, 'gleich', INK); /* rote Fahne auf der Ladefläche */ linie(k, a + 40, b + 8, a + 84, d - 12, 2.8, 'gleich', INK); k.beginPath(); for (const p of [[a + 60, b + 10], [a + 78, b + 7], [a + 96, b + 13], [a + 97, d - 12], [a + 82, d - 15], [a + 72, d - 11]]) k.lineTo(...p); k.closePath(); k.fillStyle = '#9b2d1d'; k.fill(); k.strokeStyle = INK; k.lineWidth = 1.6; k.stroke(); },
  karren(k, [a, b, c, d], { INK, brett, rand, linie, voll }) { for (const x of [a + 10, c - 14]) for (const y of [b - 3, d - 2]) voll(x - 7, y, x + 7, y + 5, INK); brett(a, b, c, d, '#7b6546', 4, 1); rand(a, b, c, d, 2); for (const y of [b + 3, d - 3]) linie(k, a, y, c, y, 2, 'gleich', '#a48a62'); linie(k, a, (b + d) / 2, a - 24, (b + d) / 2 + 6, 3.2, 'gleich', INK); },
  stange(k, [a, b, c, d], { INK, linie, voll }) { linie(k, a, b + 3, c, b + 3, 4.4, 'gleich', INK); linie(k, a, b + 2, c, b + 2, 2, 'gleich', '#8e8a7e'); for (const x of [a, c]) voll(x - 4, b - 3, x + 4, b + 9, INK); voll(a + 20, b - 5, a + 48, b + 11, INK); voll(a + 21.6, b - 3.4, a + 46.4, b + 9.4, '#7d3c2c'); for (let x = a + 25; x < a + 46; x += 5) voll(x, b - 3, x + 1.6, b + 9, '#b49360'); },
  gelaender(k, [a, b, c, d], { INK, voll, linie, flaeche, rund }) { voll(a, b, c, d, INK); voll(a + 1.6, b, c - 1.6, d, '#4e5a55'); for (let y = b + 6; y < d - 4; y += 9) flaeche(k, rund((a + c) / 2, y, 2.4, 2.4, 7), INK); for (const y of [b + 4, d - 4, (b + d) / 2]) { flaeche(k, rund((a + c) / 2, y, 9, 9, 8), INK); flaeche(k, rund((a + c) / 2 - .6, y - .8, 6.8, 6.8, 8), '#8a4d3a'); } },
  baum(k, [a, b, c, d], { R, INK, strich, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2, ast = (X, Y, w, l, n, s) => { const U = X + Math.cos(w) * l, V = Y + Math.sin(w) * l; strich(k, [[X, Y], [(X + U) / 2 + (R() - .5) * 4, (Y + V) / 2 + (R() - .5) * 4], [U, V]], s, 'an', INK); strich(k, [[X, Y - .6], [(X + U) / 2, (Y + V) / 2 - .6], [U, V - .6]], s * .4, 'an', '#6f675a'); if (n) for (const q of [-.5, .4]) ast(U, V, w + q + (R() - .5) * .4, l * .66, n - 1, s * .6); }; for (let i = 0; i < 6; i++) ast(x, y, i * 1.05 + R() * .4, 15 + R() * 7, 2, 4.4); flaeche(k, rund(x, y, 8, 8, 10), INK); flaeche(k, rund(x - .8, y - 1, 5.6, 5.6, 9), '#756b59'); },
  /* Reihenhäuser: Schieferdach mit First, Brandmauern, Schornsteine */
  haus(k, [a, b, c, d], { R, INK, voll, linie, rand, flaeche, rund }) { const m = (b + d) / 2, SCH = ['#565a5f', '#4c5055', '#61656a']; for (let y = b; y < d - 1; y += 7) for (let x = a - (y * 3 % 9), w; x < c; x += w) { w = 8 + R() * 3; voll(Math.max(a, x), y, Math.min(c, x + w), y + 7, SCH[R() * 3 | 0]); } for (let y = b + 7; y < d; y += 7) linie(k, a, y, c, y, .9, 'gleich', 'rgba(16,16,17,.75)'); voll(a, m, c, d, 'rgba(10,11,13,.26)'); linie(k, a, m, c, m, 4.4, 'gleich', INK); linie(k, a, m - 1, c, m - 1, 2, 'gleich', '#8b8478');
    const n = Math.max(1, Math.round((c - a) / 62)), w = (c - a) / n; for (let i = 0; i <= n; i++) { const x = a + i * w; if (i && i < n) linie(k, x, b, x, d, 2.4, 'gleich', '#24211e'); if (i < n) { const X = x + w * .5; voll(X - 9, m - 7, X + 9, m + 6, INK); voll(X - 7.6, m - 6, X + 7.4, m + 4, '#7d5140'); for (const o of [-3.8, 3.6]) { flaeche(k, rund(X + o, m - 1, 2.9, 2.9, 7), INK); flaeche(k, rund(X + o, m - 1, 1.5, 1.5, 6), '#2b2522'); } if (R() < .5) { voll(x + w * .2, d - 26, x + w * .2 + 11, d - 14, INK); voll(x + w * .2 + 1.5, d - 24.5, x + w * .2 + 9.5, d - 15.5, '#39434b'); } } } rand(a, b, c, d, 3); linie(k, a, d - 2, c, d - 2, 2, 'gleich', '#77736a'); linie(k, a, b + 2, c, b + 2, 2, 'gleich', '#77736a'); },
  /* Lagerschuppen: Wellblech */
  schuppen(k, [a, b, c, d], { R, INK, voll, linie, rand }) { const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2; voll(a, b, c, d, '#6b6659'); for (let t = q ? a : b; t < (q ? c : d); t += 4.6) { const f = R() < .12 ? 'rgba(120,74,48,.7)' : 'rgba(24,22,19,.55)'; q ? linie(k, t, b, t, d, 1.5, 'gleich', f) : linie(k, a, t, c, t, 1.5, 'gleich', f); } q ? voll(a, m, c, d, 'rgba(10,11,13,.25)') : voll(a, b, m, d, 'rgba(10,11,13,.25)'); q ? linie(k, a, m, c, m, 3.4, 'gleich', INK) : linie(k, m, b, m, d, 3.4, 'gleich', INK); rand(a, b, c, d, 3); },
  bude(k, [a, b, c, d], { INK, voll, brett, rand, linie }) { brett(a, b, c, d, '#5b4a3a', 6, 0); linie(k, a, b, c, d, 1.6, 'gleich', INK); linie(k, c, b, a, d, 1.6, 'gleich', INK); voll((a + c) / 2 - 3, (b + d) / 2 - 3, (a + c) / 2 + 3, (b + d) / 2 + 3, INK); rand(a, b, c, d); },
  mauer(k, [a, b, c, d], { R, INK, voll }) { voll(a, b, c, d, INK); const q = c - a > d - b; for (let t = 0; t < (q ? c - a : d - b); t += 9) q ? voll(a + t + .8, b + 1.2, Math.min(c, a + t + 8.4), d - 1.6, R() < .5 ? '#75503f' : '#684838') : voll(a + 1.2, b + t + .8, c - 1.6, Math.min(d, b + t + 8.4), R() < .5 ? '#75503f' : '#684838'); },
  /* Kohlenwagen: Bordwände, Kohle, Kreide auf dem Brett */
  wagen(k, [a, b, c, d], { R, INK, voll, brett, rand, flaeche, rund, linie }) { const q = c - a > d - b; for (const t of [.22, .78]) q ? voll(a + (c - a) * t - 5, b - 3, a + (c - a) * t + 5, d + 3, INK) : voll(a - 3, b + (d - b) * t - 5, c + 3, b + (d - b) * t + 5, INK); brett(a, b, c, d, '#66503f', q ? 3 : 3, q); voll(a + 5, b + 5, c - 5, d - 5, '#121110'); for (let i = 0; i < (c - a) * (d - b) / 34; i++) { const x = a + 8 + R() * (c - a - 16), y = b + 8 + R() * (d - b - 16), s = 1.8 + R() * 2.4; flaeche(k, rund(x, y, s, s * .8, 6), '#080807'); if (R() < .5) flaeche(k, rund(x - .6, y - .7, s * .5, s * .35, 5), R() < .3 ? '#8e8c86' : '#4b4845'); } rand(a, b, c, d); rand(a + 5, b + 5, c - 5, d - 5, 1.4); for (const [x, y] of q ? [[a - 4, b + 9], [a - 4, d - 9], [c + 4, b + 9], [c + 4, d - 9]] : [[a + 9, b - 4], [c - 9, b - 4], [a + 9, d + 4], [c - 9, d + 4]]) flaeche(k, rund(x, y, 3.6, 3.6, 7), INK); },
  kiste(k, [a, b, c, d], { INK, brett, rand, linie }) { brett(a, b, c, d, '#8a7455', 5, 0); linie(k, a + 2, b + 3, c - 2, d - 3, 2.6, 'gleich', '#5b4a35'); rand(a, b, c, d); },
  /* Grubenholz: Stämme, Schnittflächen an den Enden */
  holz(k, [a, b, c, d], { R, INK, voll, linie, flaeche, rund, rand }) { voll(a, b, c, d, INK); const n = Math.round((d - b) / 6.4), h = (d - b) / n; for (let i = 0; i < n; i++) { const y = b + (i + .5) * h, x0 = a + R() * 5, x1 = c - R() * 5, f = ['#8b7757', '#7c6a4e', '#97836380'.slice(0, 7), '#6d5d45'][R() * 4 | 0]; linie(k, x0 + 3, y, x1 - 3, y, h * .82, 'gleich', f); linie(k, x0 + 4, y - h * .2, x1 - 6, y - h * .2, .9, 'gleich', '#b6a27c'); for (const x of [x0 + 2.4, x1 - 2.4]) { flaeche(k, rund(x, y, 1.8, h * .42, 7), '#c3ae85'); } if (R() < .5) { const x = x0 + 12 + R() * (x1 - x0 - 30); flaeche(k, rund(x, y, 1.7, 1.2, 5), '#3b3023'); } } for (const t of [.25, .75]) linie(k, a + (c - a) * t, b - 1, a + (c - a) * t, d + 1, 3, 'gleich', '#1b1713'); },
  /* Turm der Kohlenwinde: Er hebt den ganzen Kahn aus dem Wasser und kippt ihn ins Schiff */
  winde(k, [a, b, c, d], { INK, voll, linie, rand, flaeche, rund, brett }) { voll(a, b, c, d, '#3c3b38'); for (const [x0, y0, x1, y1] of [[a, b, c, d], [c, b, a, d], [a, (b + d) / 2, c, (b + d) / 2], [(a + c) / 2, b, (a + c) / 2, d]]) { linie(k, x0, y0, x1, y1, 5, 'gleich', INK); linie(k, x0, y0 - .8, x1, y1 - .8, 2.4, 'gleich', '#75726a'); } brett(a + 10, b + 8, a + (c - a) * .55, b + (d - b) * .45, '#6a5a48', 4, 1); rand(a + 10, b + 8, a + (c - a) * .55, b + (d - b) * .45, 1.8); flaeche(k, rund((a + c) / 2 + 10, (b + d) / 2 + 8, 13, 13, 12), INK); flaeche(k, rund((a + c) / 2 + 9.4, (b + d) / 2 + 7.2, 9.6, 9.6, 12), '#8a857a'); flaeche(k, rund((a + c) / 2 + 9.4, (b + d) / 2 + 7.2, 3, 3, 8), INK); rand(a, b, c, d, 4); },
  kran(k, [a, b, c, d], { INK, voll, linie, rand, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; voll(a, b, c, d, '#45433f'); rand(a, b, c, d, 3); flaeche(k, rund(x, y, 13, 13, 12), INK); flaeche(k, rund(x - 1, y - 1, 10, 10, 12), '#6e6a61'); for (const o of [-7, 7]) { linie(k, x + o, y, x + o * .3 + 46, y - 104, 4.6, 'gleich', INK); linie(k, x + o - .8, y - .8, x + o * .3 + 45.4, y - 104, 2, 'gleich', '#86827a'); } for (let i = 1; i < 7; i++) { const t = i / 7; linie(k, x - 7 + 46 * t + t * 5, y - 104 * t, x + 7 + 46 * t - t * 5, y - 104 * t, 1.8, 'gleich', INK); } },
  /* Tom Puddings: eiserne Kohlenkästen, zu einem Zug gekuppelt */
  boot(k, [a, b, c, d], { R, INK, voll, rand, flaeche, rund }) { voll(a, b, c, d, '#4a4743'); voll(a + 5, b + 5, c - 5, d - 5, '#0f0e0e'); for (let i = 0; i < 70; i++) { const x = a + 8 + R() * (c - a - 16), y = b + 8 + R() * (d - b - 16), s = 1.6 + R() * 2.2; flaeche(k, rund(x, y, s, s * .8, 6), '#070606'); if (R() < .5) flaeche(k, rund(x - .6, y - .6, s * .5, s * .35, 5), R() < .3 ? '#8e8c86' : '#494643'); } rand(a, b, c, d, 3); rand(a + 5, b + 5, c - 5, d - 5, 1.4); },
  /* Küstendampfer, liegt längs (Bug oben); Zeichnung ragt nicht über das Rechteck */
  kahn(k, [a, b, c, d], o) { dampfer(k, (a + c) / 2, (b + d) / 2, d - b, c - a, -Math.PI / 2, o, 0); },
  schiff(k, [a, b, c, d], o) { dampfer(k, (a + c) / 2, (b + d) / 2, c - a, d - b, Math.PI, o, 1); },
};
/* Ein Frachtdampfer von oben: Rumpf, Deck, Luken, Winden, Brücke, Schornstein, Boote; Bug zeigt nach +x. name: neutral, mit Farben auf den Luken */
function dampfer(k, x, y, L, B, w, { R, INK, strich, flaeche, umriss, rund, linie, voll }, neutral) {
  k.save(); k.translate(x, y); k.rotate(w); const l = L / 2, b = B / 2, rumpf = s => { const q = []; for (let i = 0; i <= 10; i++) { const t = i / 10; q.push([l * s - L * .2 * (1 - t) ** 1.6 * 0 - L * .17 * t ** .8, -b * s * Math.sin(t * Math.PI / 2) ** .8]); } q.push([-l * .8, -b * s], [-l * .93, -b * s * .82], [-l * s, -b * s * .4]); return [...q, ...q.slice().reverse().map(([u, v]) => [u, -v])]; }, fl = (p, f) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = f; k.fill(); };
  fl(rumpf(1), INK); fl(rumpf(.965), neutral ? '#54605a' : '#5a4a40'); fl(rumpf(.93).map(([u, v]) => [u, v * .95]), '#83745b'); k.save(); k.beginPath(); rumpf(.92).forEach(([u, v]) => k.lineTo(u, v * .94)); k.closePath(); k.clip(); for (let v = -b; v < b; v += 4.6) linie(k, -l, v, l, v, .8, 'gleich', 'rgba(30,24,18,.6)'); k.restore();
  const kast = (u, v, a, c, f, w_ = 2.4) => { voll(u - a - 1.6, v - c - 1.6, u + a + 1.6, v + c + 1.6, INK); voll(u - a, v - c, u + a, v + c, f); };
  for (const [u, a] of [[l * .52, L * .075], [l * .2, L * .07], [-l * .5, L * .085]]) { kast(u, 0, a, b * .46, neutral ? '#4d5552' : '#4a463f'); if (neutral) { const s = b * .46 * 2 / 3; ['#2f4468', '#d8d2c0', '#8f2f22'].forEach((f, i) => voll(u - a + 3, -b * .46 + i * s + 1, u + a - 3, -b * .46 + (i + 1) * s - 1, f)); } for (let q = -a + 6; q < a; q += 12) linie(k, u + q, -b * .46, u + q, b * .46, 1.1, 'gleich', 'rgba(14,13,12,.7)'); }
  for (const u of [l * .36, l * .03, -l * .3]) { flaeche(k, rund(u, 0, 6, 6, 9), INK); flaeche(k, rund(u - .8, -.8, 3.6, 3.6, 8), '#a3946f'); for (const s of [-1, 1]) { strich(k, [[u, 0], [u + 30 * s, 8 * s], [u + 58 * s, 10 * s]], 3.6, 'gleich', INK); strich(k, [[u, -.7], [u + 57 * s, 9.4 * s]], 1.6, 'gleich', '#a3946f'); } for (const v of [-b * .3, b * .3]) kast(u + 13, v, 5, 6, '#4c4a46'); }
  kast(-l * .13, 0, L * .058, b * .72, '#b9b09a'); for (let q = -3; q < 4; q++) linie(k, -l * .13 - L * .055, q * b * .19, -l * .13 + L * .055, q * b * .19, 1, 'gleich', 'rgba(60,50,38,.6)'); kast(-l * .05, 0, L * .016, b * .8, '#8e8570'); flaeche(k, rund(-l * .17, 0, b * .3, b * .3, 14), INK); flaeche(k, rund(-l * .17, 0, b * .25, b * .25, 14), neutral ? '#c9a25a' : '#6b3a2c'); flaeche(k, rund(-l * .17, 0, b * .17, b * .17, 12), '#0c0b0a');
  for (const s of [-1, 1]) { const p = [[-l * .27, s * b * .72], [-l * .2, s * b * .84], [-l * .1, s * b * .84], [-l * .04, s * b * .72], [-l * .1, s * b * .6], [-l * .2, s * b * .6]]; if (neutral) { fl(p, INK); fl(p.map(([u, v]) => [-l * .155 + (u + l * .155) * .88, s * b * .72 + (v - s * b * .72) * .74]), '#d5cdb8'); linie(k, -l * .25, s * b * .72, -l * .06, s * b * .72, 1.4, 'gleich', INK); } }
  kast(l * .8, 0, 9, 11, '#5a5750'); linie(k, l * .8, 0, l * .95, 0, 2.6, 'gleich', INK); kast(-l * .82, 0, L * .03, b * .5, '#7e715a'); umriss(k, rumpf(.985), 2.4, 1, INK); k.restore();
}
/* ===== ZU FUSS: Tank und Nieuport von oben, in Tusche =====
   Beide in eigenen Punkten gezeichnet, x zeigt nach vorn. Höhe und Schatten kommen aus der Karte (klotz). */
/* Mark II, seit April liegen geblieben: zwei Raupen um den ganzen Rumpf, Erker mit Kanone, Fahrerhaus vorn. Links ist die Kette gerissen und liegt ausgerollt dahinter */
function tankVonOben(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, INK = '#13110e', S1 = '#6d6955', S2 = '#5a5747', S3 = '#7c7762', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); }, kasten = (p, c, w = 2.6) => { feld(p, c); umriss(k, p.flatMap(q => [q, q]), w, 1, INK); };
  k.save(); k.translate(x, y); k.rotate(a);
  flaeche(k, rund(6, 4, 98, 62, 16).map(([A, B]) => [A + (R() - .5) * 16, B + (R() - .5) * 14]), 'rgba(16,15,13,.5)');
  /* ausgerollte Kette */
  for (let i = 0; i < 17; i++) { const u = -78 - i * 6.4, v = -30 - i * i * .16 + (R() - .5) * 2, w = -.05 * i * .16; k.save(); k.translate(u, v); k.rotate(w); feld([[-3, -9], [3, -9], [3, 9], [-3, 9]], INK); feld([[-1.9, -7.8], [1.9, -7.8], [1.9, 7.8], [-1.9, 7.8]], R() < .4 ? '#8a7f68' : S2); k.restore(); }
  /* Erker */
  for (const q of [-1, 1]) { const p = [[-22, 30], [26, 30], [20, 46], [-14, 46]].map(([u, v]) => [u, v * q]); kasten(p, S2); for (let i = 0; i < 6; i++) flaeche(k, rund(-14 + i * 7, 41 * q, 1.2, 1.2, 5), INK); strich(k, [[12, 38 * q], [44, 41 * q]], 7, 'gleich', INK); strich(k, [[12, 38 * q - .6], [43, 41 * q - .6]], 3.6, 'gleich', '#77736a'); }
  /* Rumpf */
  kasten([[-58, -18], [52, -18], [52, 18], [-58, 18]], S1); for (const u of [-34, -10, 14]) linie(k, u, -18, u, 18, 1.5, 'gleich', '#2a271f'); for (let i = 0; i < 34; i++) { const u = -54 + (i % 17) * 6.4, v = i < 17 ? -15.4 : 15.4; flaeche(k, rund(u, v, .95, .95, 5), '#26231c'); }
  kasten([[32, -13], [56, -11], [56, 11], [32, 13]], S3); for (const v of [-5, 5]) feld([[50, v - 2.6], [55, v - 2.4], [55, v + 2.4], [50, v + 2.6]], INK); kasten([[-6, -8], [8, -8], [8, 8], [-6, 8]], S2, 1.8); strich(k, [[-20, 6], [-46, 8]], 6, 'gleich', INK); strich(k, [[-20, 5.4], [-45, 7.4]], 3, 'gleich', '#6b4a35');
  /* Raupen */
  for (const q of [-1, 1]) { const v0 = q * 18, v1 = q * 32, lo = Math.min(v0, v1), hi = Math.max(v0, v1); feld([[-78, lo - 1.6], [76, lo - 1.6], [80, lo + 3], [80, hi - 3], [76, hi + 1.6], [-78, hi + 1.6], [-82, hi - 3], [-82, lo + 3]], INK); for (let u = -78; u < 76; u += 6.4) { if (q < 0 && u < -34 + R() * 6) { feld([[u + .8, lo + 1], [u + 5.6, lo + 1], [u + 5.6, hi - 1], [u + .8, hi - 1]], '#3a372e'); flaeche(k, rund(u + 3, (lo + hi) / 2, 2.6, 2.6, 7), '#6a6553'); continue; } feld([[u + .8, lo + .8], [u + 5.6, lo + .8], [u + 5.6, hi - .8], [u + .8, hi - .8]], R() < .3 ? '#837a62' : R() < .5 ? S3 : S1); linie(k, u + 3.2, lo + 2, u + 3.2, hi - 2, .9, 'gleich', '#2a271f'); } }
  /* Volltreffer: ein aufgerissenes Loch, Ruß, Rost */
  flaeche(k, rund(-36, -6, 15, 12, 11).map(([A, B]) => [A + (R() - .5) * 9, B + (R() - .5) * 8]), 'rgba(18,16,13,.75)'); const l = rund(-36, -5, 8, 6.4, 9).map(([A, B]) => [A + (R() - .5) * 5, B + (R() - .5) * 5]); flaeche(k, l, '#0b0a09'); for (const [A, B] of l) if (R() < .7) strich(k, [[A, B], [-36 + (A + 36) * 1.5, -5 + (B + 5) * 1.5]], 1.6, 'spitz', '#9a8f76');
  for (let i = 0; i < 7; i++) flaeche(k, rund(-50 + R() * 90, -14 + R() * 28, 2 + R() * 4, 1 + R() * 2, 7), 'rgba(110,66,40,.4)'); k.restore();
}
/* Nieuport 17 mit englischen Zeichen: schmaler Unterflügel, breiter Oberflügel, der Sporn abgeknickt, sodass das Seitenruder flach liegt. Darauf die Nummer */
function wrackNieuport(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, INK = '#14120f', T = '#a3a08f', T2 = '#8b8878', RIPPE = '#55524a', BLAU = '#36435a', WEISS = '#cbc5b1', ROT = '#8a3b2a', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); }, wack = (p, n) => p.map(([A, B]) => [A + (R() - .5) * n, B + (R() - .5) * n]);
  const ring = (u, v, r) => { for (const [f, c] of [[1.12, INK], [1, BLAU], [.68, WEISS], [.34, ROT]]) flaeche(k, rund(u, v, r * f, r * f, 12), c); };
  const fl = (l, t, riss) => { const p = [[t * .5, 0], [t * .54, l * .86], [t * .3, l], [-t * .42, l * .98], [-t * .5, l * .84], [-t * .46, 0]]; feld(p.map(([u, v]) => [u * 1.12, v * 1.015]), INK); feld(p.map(([u, v]) => [u * .94, v * .985]), T); for (let v = 6; v < l * .95; v += 7) linie(k, -t * .42, v, t * .45, v + (R() - .5), 1, 'gleich', RIPPE); linie(k, t * .26, 1, t * .26, l * .93, 1.4, 'gleich', '#403d36'); linie(k, -t * .16, 1, -t * .16, l * .93, 1.1, 'gleich', '#403d36'); for (const [u, v, r] of riss) { flaeche(k, wack(rund(u, v, r, r * 1.4, 9), r * .7), '#181613'); for (let i = -1; i < 2; i++) linie(k, u - r, v + i * 5, u + r, v + i * 5, 1, 'gleich', '#7a6b52'); } };
  k.save(); k.translate(x, y); k.rotate(a); k.scale(1.45, 1.45);
  flaeche(k, wack(rund(26, 0, 34, 30, 14), 12), 'rgba(14,13,12,.66)');
  /* Unterflügel, schmal, einer weggebrochen */
  k.save(); k.translate(4, 7); k.rotate(.1); fl(46, 9, [[1, 30, 4]]); k.restore(); k.save(); k.translate(6, -38); k.rotate(1.05); k.scale(1, -1); fl(34, 9, []); k.restore();
  /* Rumpf, silbergrau, dann der Oberflügel, nach vorn gerutscht */
  const ru = [[32, -7], [34, 0], [32, 7], [14, 8], [-16, 5.4], [-46, 2.2], [-46, -2.2], [-16, -5.4], [14, -8]]; flaeche(k, ru.map(([u, v]) => [u * 1.04, v * 1.16]), INK); flaeche(k, ru.map(([u, v]) => [u * .98, v * .86]), T2); for (const u of [-36, -27, -18]) linie(k, u, -4.4, u, 4.4, 1, 'gleich', RIPPE); ring(-26, 0, 4.4);
  flaeche(k, rund(-7, 0, 7, 5.8, 9), INK); umriss(k, rund(-7, 0, 7.6, 6.4, 10), 2, 1, '#6d4a34'); flaeche(k, [[-12, -4], [-3, -4.6], [-1, 1], [-4, 4.6], [-11, 3.6]], '#5b4230'); /* die Lederjacke */ linie(k, -9, -3, -6, 3, 1, 'gleich', '#2a1d14');
  /* Motorhaube, vom Aufschlag gedrückt, mit dem Loch von unten */
  flaeche(k, wack(rund(30, 0, 10, 10, 11), 3), INK); flaeche(k, wack(rund(29, 0, 8, 8.4, 11), 3), '#5f5d57'); flaeche(k, wack(rund(30.5, 4.6, 4, 3.4, 8), 2.4), '#0b0a09'); for (let i = 0; i < 5; i++) { const w = i * 1.25; strich(k, [[30.5 + Math.cos(w) * 3.4, 4.6 + Math.sin(w) * 3], [30.5 + Math.cos(w) * 7, 4.6 + Math.sin(w) * 6]], 1.2, 'spitz', '#a49e8c'); } strich(k, [[37, 0], [41, 13], [38, 24]], 5.4, 'an', INK); strich(k, [[37, 0], [40.4, 12.4], [37.8, 22]], 3, 'an', '#7a6243');
  k.save(); k.translate(19, -5); k.rotate(.36); k.scale(1, -1); fl(56, 17, [[3, 18, 6]]); ring(0, 42, 7.2); k.restore(); k.save(); k.translate(16, 9); k.rotate(-.14); fl(58, 17, [[-2, 24, 5], [4, 52, 4]]); ring(0, 40, 7.2); k.restore();
  for (const [u, v, A, B] of [[12, 8, 10, 32], [16, -8, 30, -30], [-3, -6, -8, -26]]) linie(k, u, v, A, B, 1, 'gleich', '#1a1815');
  /* Leitwerk: Höhenflosse, das runde Seitenruder liegt flach daneben, Streifen blau, weiß, rot */
  for (const q of [-1, 1]) { const p = [[-38, 2 * q], [-41, 19 * q], [-47, 20 * q], [-51, 13 * q], [-50, 2 * q]]; feld(p.map(([u, v]) => [-44 + (u + 44) * 1.2, v * 1.06]), INK); feld(p, T); for (const v of [6, 11, 16]) linie(k, -49, v * q, -40, v * q, .9, 'gleich', RIPPE); }
  k.save(); k.translate(-58, 8); k.rotate(.35); const sr = rund(0, 0, 10.5, 9.4, 14); flaeche(k, sr.map(([A, B]) => [A * 1.12, B * 1.14]), INK); k.beginPath(); sr.forEach(q => k.lineTo(...q)); k.closePath(); k.save(); k.clip(); k.fillStyle = BLAU; k.fillRect(-12, -11, 8, 22); k.fillStyle = WEISS; k.fillRect(-4, -11, 8, 22); k.fillStyle = ROT; k.fillRect(4, -11, 8, 22); k.restore();
  linie(k, 0, 0, 12, -7, 1.6, 'gleich', INK); k.restore(); k.restore();
}
/* ===== ZU FUSS: Bilder zu den Lagen von 1919 und 1923 =====
   Böden (dielen, dach, schacht), Kästen für Wohnung, Dächer, Dorf und Residenzstraße, dazu alles, was über den Köpfen ist: Kronen, Flammen, die Maschine. Regeln dazu in 04-lagen.js */
function zeichneBoeden(k, D, { R, INK, voll, linie, rand }) {
  if (D.beton) betonBild(k, D, { R, voll, linie, INK });
  for (const [a, b, c, d] of D.dielen || []) { voll(a, b, c, d, '#6b5b45'); for (let y = b; y < d; y += 9) { voll(a, y, c, Math.min(d, y + 8.2), ['#77664d', '#6e5e47', '#7f6d52'][R() * 3 | 0]); linie(k, a, y + 8.6, c, y + 8.6, 1, 'gleich', 'rgba(20,15,10,.75)'); for (let x = a + R() * 90; x < c; x += 70 + R() * 90) linie(k, x, y, x, y + 8.4, 1.2, 'gleich', INK); } }
  if (D.keller) kellerBoden(k, D, { R, INK, voll, linie });
  for (const [a, b, c, d] of D.schacht || []) { voll(a, b, c, d, '#07080a'); for (let i = 0; i < 3; i++) voll(a + 6 + i * 5, b + 6 + i * 5, c - 6 - i * 5, d - 6 - i * 5, `rgba(${30 + i * 8},${28 + i * 7},${26 + i * 6},.5)`); rand(a, b, c, d, 3); }
  for (const [a, b, c, d] of D.dach || []) { voll(a, b, c, d, '#4c4a48'); const q = R() < .5; if (q) { for (let y = b; y < d - 2; y += 8) for (let x = a - (y * 3 % 11), w = 11; x < c; x += w) voll(Math.max(a, x), y, Math.min(c, x + w - .9), y + 7, ['#6a4436', '#5d3d32', '#744c3b', '#54382f'][R() * 4 | 0]); for (let y = b + 8; y < d; y += 8) linie(k, a, y, c, y, .9, 'gleich', 'rgba(15,12,11,.7)'); } else for (let x = a + 24; x < c; x += 24) { linie(k, x, b, x, d, 3, 'gleich', 'rgba(15,14,14,.7)'); linie(k, x - 1.4, b, x - 1.4, d, 1, 'gleich', 'rgba(170,166,154,.4)'); } rand(a, b, c, d, 3.4); linie(k, a + 3, b + 3, c - 3, b + 3, 1.6, 'gleich', '#8f8a7c'); }
  for (const [a, b, c, d] of D.stufen || []) { voll(a, b, c, d, '#8d8877'); for (let y = b; y < d; y += 7) { linie(k, a, y, c, y, 1.8, 'gleich', INK); linie(k, a, y + 1.8, c, y + 1.8, 1, 'gleich', '#b9b3a0'); } rand(a, b, c, d, 2); }
  for (const [a, b, c, d] of D.weg || []) { voll(a, b, c, d, 'rgba(120,104,78,.34)'); for (let i = 0; i < (c - a) * (d - b) / 260; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), q = d - b > c - a; linie(k, x, y, x + (q ? 0 : 14), y + (q ? 14 : 0), 1.6, 'gleich', R() < .5 ? 'rgba(20,17,13,.5)' : 'rgba(168,150,116,.35)'); } }
}
Object.assign(KASTEN, {
  /* Haustür mit Oberlicht, Kellerklappe */
  eingang(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 4, b - 6, c + 4, d + 3, '#a59a7e'); voll(a, b - 3, c, d + 3, INK); voll(a + 3, b, (a + c) / 2 - 1, d, '#5b3f2b'); for (let y = 0; y < 3; y++) voll(a - 6 + y * 2, d + 3 + y * 4, c + 6 - y * 2, d + 6 + y * 4, y % 2 ? '#8d8877' : '#a9a390'); },
  klappe(k, [a, b, c, d], { INK, brett, rand, linie }) { brett(a, b, c, d, '#5f4a34', 5); rand(a, b, c, d, 3); linie(k, (a + c) / 2, b, (a + c) / 2, d, 2.4, 'gleich', INK); linie(k, (a + c) / 2 + 6, (b + d) / 2, (a + c) / 2 + 14, (b + d) / 2, 3, 'gleich', '#97917f'); },
  /* Wohnung im dritten Stock */
  wand(k, [a, b, c, d], { INK, voll }) { voll(a - 1, b - 1, c + 1, d + 1, INK); voll(a + 1, b + 1, c - 1, d - 1, '#a39b87'); voll(a + 1, b + 1, c - 1, b + 2.4, '#c9c1ab'); },
  fenster(k, [a, b, c, d], { INK, voll, linie }) { voll(a, b, c, d, INK); voll(a + 1, b + 1.4, c - 1, d - 1.4, '#cfd3cc'); for (let x = a; x <= c; x += (c - a) / 3) linie(k, x, b, x, d, 2.4, 'gleich', '#3a3126'); linie(k, a + 8, b + 1, a + 20, d - 1, 1.2, 'gleich', INK); linie(k, a + 20, d - 1, a + 30, b + 2, 1, 'gleich', INK); },
  tisch(k, [a, b, c, d], { INK, brett, rand, flaeche, rund }) { brett(a, b, c, d, '#8a6d49', 5, 1); rand(a, b, c, d, 2); const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x - 9, y, 5, 5, 9), INK); flaeche(k, rund(x - 9, y, 3.8, 3.8, 9), '#d8d0bb'); flaeche(k, rund(x + 10, y - 3, 3, 3, 8), INK); flaeche(k, rund(x + 10, y - 3, 2, 2, 7), '#6f7f86'); },
  bett(k, [a, b, c, d], { INK, voll, rand, linie }) { voll(a, b, c, d, '#5b4632'); voll(a + 3, b + 3, c - 3, d - 3, '#bdb39b'); const q = c - a > d - b; q ? voll(a + 5, b + 5, a + 20, d - 5, '#e2dac5') : voll(a + 5, b + 5, c - 5, b + 20, '#e2dac5'); q ? voll(a + 24, b + 3, c - 3, d - 3, '#6d4a42') : voll(a + 3, b + 24, c - 3, d - 3, '#6d4a42'); for (let i = 1; i < 5; i++) q ? linie(k, a + 24 + i * 12, b + 4, a + 22 + i * 12, d - 4, 1, 'gleich', 'rgba(20,12,10,.6)') : linie(k, a + 4, b + 24 + i * 12, c - 4, b + 22 + i * 12, 1, 'gleich', 'rgba(20,12,10,.6)'); rand(a, b, c, d, 2.4); },
  schrank(k, [a, b, c, d], { INK, brett, rand, linie }) { brett(a, b, c, d, '#4f3b2a', 3, c - a > d - b); rand(a, b, c, d, 2.6); linie(k, (a + c) / 2, b, (a + c) / 2, d, 1.6, 'gleich', INK); },
  ofen(k, [a, b, c, d], { INK, voll, rand, flaeche, rund, linie }) { voll(a, b, c, d, '#5f7a6d'); for (let x = a; x < c; x += 9) linie(k, x, b, x, d, 1, 'gleich', '#2b3a33'); for (let y = b; y < d; y += 9) linie(k, a, y, c, y, 1, 'gleich', '#2b3a33'); rand(a, b, c, d, 2.6); flaeche(k, rund((a + c) / 2, b + 9, 5, 5, 9), INK); voll((a + c) / 2 - 7, d - 8, (a + c) / 2 + 7, d - 2, INK); voll((a + c) / 2 - 5, d - 6.4, (a + c) / 2 + 5, d - 3.4, '#d98a4a'); },
  /* Dächer: Schornsteine mit Töpfen, Oberlicht, Luke */
  schlot(k, [a, b, c, d], { R, INK, voll, rand, flaeche, rund }) { voll(a, b, c, d, INK); for (let y = b + 1; y < d - 1; y += 6) for (let x = a + 1; x < c - 2; x += 9) voll(x, y, Math.min(c - 1, x + 8), Math.min(d - 1, y + 5), R() < .5 ? '#7d5140' : '#68453a'); rand(a, b, c, d, 2.6); const q = c - a > d - b, n = Math.max(1, Math.round((q ? c - a : d - b) / 15)); for (let i = 0; i < n; i++) { const x = q ? a + (i + .5) * (c - a) / n : (a + c) / 2, y = q ? (b + d) / 2 : b + (i + .5) * (d - b) / n; flaeche(k, rund(x, y, 4.6, 4.6, 9), INK); flaeche(k, rund(x - .5, y - .5, 3.4, 3.4, 9), '#a5663f'); flaeche(k, rund(x, y, 2, 2, 7), '#0d0b0a'); } },
  oberlicht(k, [a, b, c, d], { INK, voll, rand, linie }) { voll(a, b, c, d, '#3f4a50'); for (let x = a + 9; x < c; x += 9) linie(k, x, b, x, d, 1.6, 'gleich', '#9aa39f'); linie(k, a, (b + d) / 2, c, (b + d) / 2, 2.4, 'gleich', INK); rand(a, b, c, d, 2.4); },
  /* Straßensperre: Karren, Gehwegplatten, Fässer, Papierrollen aus der Druckerei */
  sperre(k, [a, b, c, d], { R, INK, voll, flaeche, rund, linie }) { voll(a + 2, b + 4, c - 2, d - 4, '#191612'); for (let i = 0; i < (c - a) * (d - b) / 260; i++) { const x = a + 10 + R() * (c - a - 20), y = b + 8 + R() * (d - b - 16), w = R() * 3, z = R(); k.save(); k.translate(x, y); k.rotate(w); if (z < .45) { voll(-12, -9, 12, 9, INK); voll(-10.6, -7.6, 10.6, 7.6, R() < .5 ? '#8c877a' : '#77736a'); } else if (z < .7) { flaeche(k, rund(0, 0, 11, 11, 12), INK); flaeche(k, rund(-.5, -.6, 9.2, 9.2, 12), '#cfc6ae'); flaeche(k, rund(0, 0, 3, 3, 8), INK); } else { voll(-19, -3.4, 19, 3.4, INK); voll(-18, -2.2, 18, 2, '#7b6546'); } k.restore(); } },
  mg08(k, [a, b, c, d], { INK, voll, linie, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; for (const [u, v] of [[-14, 13], [14, 13], [-9, -11], [9, -11]]) { linie(k, x, y, x + u, y + v, 4.4, 'gleich', INK); linie(k, x, y - .5, x + u, y + v - .5, 1.8, 'gleich', '#6d6a62'); } linie(k, x, y + 9, x, y - 26, 9, 'gleich', INK); linie(k, x, y + 6, x, y - 24, 6, 'gleich', '#5f6458'); linie(k, x, y - 24, x, y - 32, 3, 'gleich', INK); voll(x + 6, y - 5, x + 20, y + 5, INK); voll(x + 7, y - 4, x + 19, y + 4, '#6d5d45'); },
  /* Lettisches Dorf: Balkenhaus unter Stroh, Heuhaufen, Ziehbrunnen, Lattenzaun, Karren, Tannen (die Krone malt kronen) */
  kate(k, [a, b, c, d], { R, INK, voll, linie, rand, strich, flaeche, rund }) { const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2; voll(a, b, c, d, '#6a5c42'); for (let i = 0; i < (c - a) * (d - b) / 16; i++) { const x = a + 2 + R() * (c - a - 4), y = b + 2 + R() * (d - b - 4), l = 7 + R() * 8, v = q ? (y < m ? -1 : 1) : (x < m ? -1 : 1), X = q ? x + (R() - .5) * 4 : klemm(x + v * l, a + 1, c - 1), Y = q ? klemm(y + v * l, b + 1, d - 1) : y + (R() - .5) * 4; linie(k, x, y, X, Y, 1.5, 'gleich', ['#9c8a61', '#857350', '#3c3324', '#74654a', '#aa9870'][R() * 5 | 0]); } q ? voll(a, m, c, d, 'rgba(10,9,8,.28)') : voll(m, b, c, d, 'rgba(10,9,8,.28)'); q ? linie(k, a, m, c, m, 6, 'gleich', INK) : linie(k, m, b, m, d, 6, 'gleich', INK); for (let t = 8; t < (q ? c - a : d - b); t += 13) q ? strich(k, [[a + t - 6, m - 7], [a + t, m + 1], [a + t + 6, m + 8]], 2.4, 'gleich', '#8f7d58') : strich(k, [[m - 7, b + t - 6], [m + 1, b + t], [m + 8, b + t + 6]], 2.4, 'gleich', '#8f7d58'); const X = q ? a + (c - a) * .62 : m, Y = q ? m : b + (d - b) * .62; voll(X - 8, Y - 8, X + 8, Y + 8, INK); voll(X - 6.4, Y - 6.4, X + 6.4, Y + 6.4, '#8b8375'); voll(X - 3, Y - 3, X + 3, Y + 3, '#100e0c'); rand(a, b, c, d, 3.4); },
  heu(k, [a, b, c, d], { R, INK, strich, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 3, r + 3, 16), INK); flaeche(k, rund(x, y, r, r, 16), '#8d7a4e'); for (let i = 0; i < 90; i++) { const w = R() * 6.28, q = r * (.15 + R() * .75); strich(k, [[x + Math.cos(w) * q, y + Math.sin(w) * q], [x + Math.cos(w + .1) * (q + 5), y + Math.sin(w + .1) * (q + 5)], [x + Math.cos(w + .2) * (q + 9), y + Math.sin(w + .2) * (q + 9)]], 1.4, 'an', ['#b7a36c', '#5b4d2f', '#a08c58'][R() * 3 | 0]); } flaeche(k, rund(x, y, 3.4, 3.4, 8), INK); },
  brunnen(k, [a, b, c, d], { INK, linie, flaeche, rund, voll }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; voll(a - 1, b - 1, c + 1, d + 1, INK); for (let i = 0; i < 3; i++) { voll(a + 1 + i, b + 1 + i, c - 1 - i, d - 1 - i, i % 2 ? '#3a3025' : '#7d6b4d'); } flaeche(k, rund(x, y, r * .62, r * .62, 12), '#060708'); linie(k, x + 52, y - 20, x - 6, y + 2, 5, 'gleich', INK); linie(k, x + 52, y - 20.6, x - 6, y + 1.4, 2.6, 'gleich', '#8a7857'); flaeche(k, rund(x + 38, y - 14, 5, 5, 9), INK); },
  zaun(k, [a, b, c, d], { R, INK, linie, voll }) { const q = c - a > d - b; q ? linie(k, a, (b + d) / 2, c, (b + d) / 2, 3, 'gleich', INK) : linie(k, (a + c) / 2, b, (a + c) / 2, d, 3, 'gleich', INK); for (let t = 0; t <= (q ? c - a : d - b); t += 7) { const o = R() * 3; q ? voll(a + t, b - 2 - o, a + t + 3.4, d + 2, INK) : voll(a - 2 - o, b + t, c + 2, b + t + 3.4, INK); q ? voll(a + t + .7, b - 1 - o, a + t + 2.6, d + 1, '#97896c') : voll(a - 1 - o, b + t + .7, c + 1, b + t + 2.6, '#97896c'); } },
  tanne(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 30, 27, 13), 'rgba(9,11,9,.5)'); flaeche(k, rund(x, y, 6, 6, 9), INK); flaeche(k, rund(x - .5, y - .6, 4, 4, 8), '#5b4a36'); },
  pferd(k, [a, b, c, d], { INK, flaeche, rund, strich }) { const x = (a + c) / 2, y = (b + d) / 2, f = ['#4c3526', '#5d5344', '#3a2d24'][(a / 7 | 0) % 3]; strich(k, [[x, y + 24], [x + 2, y + 33], [x - 1, y + 42]], 6, 'spitz', INK); flaeche(k, rund(x, y, 11, 26, 14), INK); flaeche(k, rund(x - .6, y, 8.8, 23.6, 14), f); flaeche(k, rund(x, y - 32, 6.4, 13, 11), INK); flaeche(k, rund(x - .4, y - 32, 4.6, 11, 11), f); strich(k, [[x, y - 14], [x + 1.6, y - 24], [x, y - 36]], 3.6, 'an', '#15110d'); flaeche(k, rund(x, y - 2, 8, 9, 10), INK); flaeche(k, rund(x, y - 2, 6.2, 7, 10), '#6e4f33'); },
  /* München: Palastdächer, Löwe mit Schild, Halle mit drei Bögen und zwei Feldherren */
  palais(k, [a, b, c, d], { R, INK, voll, linie, rand }) { voll(a, b, c, d, '#6c6a5c'); for (let y = b; y < d; y += 8) for (let x = a - (y * 5 % 10); x < c; x += 10) voll(Math.max(a, x), y, Math.min(c, x + 9), Math.min(d, y + 7), ['#70503f', '#64483a', '#7c5a47'][R() * 3 | 0]); const g_ = 16; voll(a, b, a + g_, d, '#a59a7e'); voll(c - g_, b, c, d, '#a59a7e'); voll(a, b, c, b + g_, '#a59a7e'); voll(a, d - g_, c, d, '#a59a7e'); for (const [x0, y0, x1, y1] of [[a + g_, b + g_, a + g_, d - g_], [c - g_, b + g_, c - g_, d - g_], [a + g_, b + g_, c - g_, b + g_], [a + g_, d - g_, c - g_, d - g_]]) linie(k, x0, y0, x1, y1, 2.6, 'gleich', INK); for (let y = b + 34; y < d - 20; y += 40) for (const x of [a, c]) voll(x - 4, y - 7, x + 4, y + 7, '#5a5445'); rand(a, b, c, d, 3.6); },
  loewe(k, [a, b, c, d], { INK, voll, rand, flaeche, rund, strich }) { voll(a, b, c, d, '#9a9483'); rand(a, b, c, d, 2.6); const x = (a + c) / 2, y = (b + d) / 2, F = '#5f6a5c'; flaeche(k, rund(x + 2, y, 13, 8.6, 13), INK); flaeche(k, rund(x + 2, y, 11.2, 7, 13), F); flaeche(k, rund(x - 12, y, 10, 10, 12), INK); flaeche(k, rund(x - 12, y, 8.4, 8.4, 12), '#6f7a69'); flaeche(k, rund(x - 15, y, 4.4, 4, 9), INK); flaeche(k, rund(x - 15, y, 3.2, 2.8, 9), F); strich(k, [[x + 14, y], [x + 19, y + 5], [x + 16, y + 10]], 3, 'spitz', INK); voll(x - 21, y + 7, x - 9, y + 13, INK); voll(x - 20, y + 8, x - 10, y + 12, '#b1aa93'); },
  halle_(k, [a, b, c, d], { INK, voll, linie, rand, flaeche, rund }) { voll(a, b, c, d, '#8c8571'); for (let y = b; y < d; y += 15) linie(k, a, y, c, y, 1, 'gleich', 'rgba(30,26,20,.5)'); for (let x = a; x < c; x += 15) linie(k, x, b, x, d, 1, 'gleich', 'rgba(30,26,20,.5)'); for (let i = 0; i < 4; i++) { const x = a + 14 + i * (c - a - 28) / 3; voll(x - 13, b, x + 13, b + 26, INK); voll(x - 11, b + 2, x + 11, b + 24, '#b0a78f'); } for (const x of [a + (c - a) * .28, a + (c - a) * .72]) { voll(x - 13, b + 62, x + 13, b + 88, INK); voll(x - 11, b + 64, x + 11, b + 86, '#a39b84'); flaeche(k, rund(x, b + 74, 7, 7, 10), INK); flaeche(k, rund(x - .6, b + 73.4, 5.2, 5.2, 10), '#53604f'); } rand(a, b, c, d, 4); },
});

/* ----- Über den Köpfen ----- */
const KRONE = [];
function krone(i) { return KRONE[i] ??= (() => { const c = W2.leinwand(168, 168), k = W2.stift(c); k.scale(2, 2); const R = wuerfler(77 + i * 31); W2.malen(77 + i, 2, () => { for (const [r, f, n] of [[38, '#0b0e0b', 19], [35, '#25332a', 17], [26, '#0d110d', 15], [24, '#33443a', 13], [14, '#0f140f', 11], [12, '#43564a', 9]]) { k.beginPath(); for (let j = 0; j < n * 2; j++) { const w = j / n * 3.1416 + i, q = r * (j % 2 ? .66 : .9 + R() * .14); k.lineTo(42 + Math.cos(w) * q, 42 + Math.sin(w) * q); } k.closePath(); k.fillStyle = f; k.fill(); } }); return c; })(); }
function lagenOben(S, dt, da_) {
  const h = S.held, D = S.karte.D;
  if (D.laub) for (const [x, y, r, i] of D.laub) if (da_(x, y, r + 20)) { const d = Math.hypot(x - h.x, y - h.y); g.globalAlpha = d < r + 26 ? .28 + .62 * klemm((d - r * .5) / (r * .5 + 26), 0, 1) : .96; const c = D.kahl ? kahlkrone(i % 3) : laubkrone(i % 3 + (D.oliv ? 10 : 0)), q = r * 2.3; g.drawImage(c, x - q / 2, y - q / 2 - 5, q, q); g.globalAlpha = 1; }
  if (D.tannen) for (const [x, y, i] of D.tannen) if (da_(x, y, 60)) { const d = Math.hypot(x - h.x, y - h.y), l = klemm(hell(S, x, y, 34) * 1.3, .1, 1); g.globalAlpha = d < 80 ? .3 + .6 * klemm((d - 30) / 50, 0, 1) : .95; g.drawImage(krone(i % 3), x - 42, y - 46, 84, 84); g.globalAlpha *= .75 * (1 - l); g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0a0d10'; g.beginPath(); g.arc(x, y - 4, 33, 0, 7); g.fill(); g.restore(); } g.globalAlpha = 1;
  if (S.brand) for (const b of S.brand) flammen(S, b, dt, da_); if (S.tram && da_(S.held.x, S.D.tram.y, 60)) trambild(S); if (S.w.finster) gewitterbild(S);
  if (S.fl?.an) maschine(S);
  if (S.D.karte.segler) obenBild(S, da_);
}
function flammen(S, b, dt, da_) {
  const [x0, y0, x1, y1] = S.D.karte.kasten[b.k]; if (!da_((x0 + x1) / 2, (y0 + y1) / 2, 260)) return; const n = Math.min(17, 2 + b.t * .9 | 0), t = S.t;
  for (const [f, s] of [['#1a0f0a', 1.14], ['#b1431f', 1], ['#e08a35', .66], ['#f7dc9a', .34]]) { g.fillStyle = f; for (let i = 0; i < n; i++) { const u = (i * .618 + .13) % 1, v = (i * .377 + .31) % 1, x = x0 + 10 + u * (x1 - x0 - 20), y = y0 + 12 + v * (y1 - y0 - 18), H_ = (26 + 26 * ((i * 7) % 5) / 5) * s * Math.min(1, b.t * .2) * (.8 + .25 * Math.sin(t * 9 + i * 2)), B = H_ * .42, w = Math.sin(t * 6 + i) * 6 * s; g.beginPath(); g.moveTo(x - B, y); g.quadraticCurveTo(x - B * 1.1, y - H_ * .5, x + w - B * .2, y - H_ * .62); g.quadraticCurveTo(x + w, y - H_ * .8, x + w * 1.5, y - H_ * 1.15); g.quadraticCurveTo(x + B * .5, y - H_ * .7, x + B, y - H_ * .3); g.quadraticCurveTo(x + B * 1.1, y + B * .3, x, y + B * .5); g.quadraticCurveTo(x - B * .8, y + B * .4, x - B, y); g.fill(); } }
  if (Math.random() < dt * 9) A.teile.push({ a: 'rauch', x: misch(x0, x1, Math.random()), y: y0 + 10, vx: 14, vy: -34, r: 14, w: 34, t: 0, d: 2.6, l: .25, dunkel: 1 }); if (Math.random() < dt * 14) A.teile.push({ a: 'feuer', x: misch(x0, x1, Math.random()), y: misch(y0, y1, Math.random()), w: -1.6 + Math.random(), g: .3, t: 0, d: .4, vx: 20, vy: -70 });
}
/* Ein Zweisitzer von 1918 von oben, darunter sein Schatten auf den Dächern */
function maschine(S) {
  if (S.D.flieger.typ) return ketteBild(S); const F = S.fl; if (F.x === undefined) return; const form = f => { const p = (l, c) => { g.beginPath(); l.forEach(q => g.lineTo(...q)); g.closePath(); g.fillStyle = f || c; g.fill(); if (!f) { g.lineWidth = 2.4; g.strokeStyle = '#100e0c'; g.stroke(); } };
    p([[14, -92], [18, -86], [16, 0], [18, 86], [14, 92], [-12, 90], [-15, 0], [-12, -90]], '#6f7159'); p([[46, -6], [50, 0], [46, 6], [20, 9], [-58, 3], [-58, -3], [20, -9]], '#5b5a48'); p([[-48, -27], [-44, 0], [-48, 27], [-62, 24], [-60, 0], [-62, -24]], '#6f7159'); if (f) return;
    for (const v of [-64, 64]) { g.fillStyle = '#d8d0bb'; g.fillRect(-9, v - 11, 22, 22); g.fillStyle = '#100e0c'; g.fillRect(-1.4, v - 9.6, 7, 19.2); g.fillRect(-7.6, v - 3.4, 19.2, 7); } g.fillStyle = '#100e0c'; for (const u of [6, -12]) { g.beginPath(); g.arc(u, 0, 6, 0, 7); g.fill(); g.beginPath(); g.fillStyle = '#6b4d30'; g.arc(u + 1, 0, 3.6, 0, 7); g.fill(); g.fillStyle = '#100e0c'; } g.strokeStyle = 'rgba(216,208,187,.4)'; g.lineWidth = 2; g.beginPath(); g.arc(50, 0, 27, -1.4, 1.4); g.stroke(); };
  g.save(); g.translate(F.x + 46, F.y + 40); g.rotate(F.a); g.scale(1.1, 1.1); form('rgba(6,8,11,.4)'); g.restore(); g.save(); g.translate(F.x, F.y); g.rotate(F.a); g.scale(1.45, 1.45); form(); g.restore();
}
/* Was nicht zur Zone gehört, ist schwarz */
function lagenRand(S) { const Z = zoneVon(S, S.held.x, S.held.y); if (!Z) return; const [ax, ay] = schirm(Z[0], Z[1]), [bx, by] = schirm(Z[2], Z[3]); g.fillStyle = '#0b0b0c'; if (ay > -XT) g.fillRect(-2, -XT, W + 4, ay + XT); if (by < H + XB) g.fillRect(-2, by, W + 4, H + XB - by); if (ax > 0) g.fillRect(-2, -XT, ax + 2, VH()); if (bx < W) g.fillRect(bx, -XT, W - bx + 2, VH()); }
/* Zählwerk, Gefolge, Blut */
function lagenAnzeige(S) {
  if (S.hspur) spitzelAnzeige(S); if (S.me) mengeOben(S); if (S.lf) mondZeichen(S); if (S.mi) minenOben(S); const o = oben(); if (S.D.zaehl?.worte) { if (S.z.an) { const n = S.z.n, r = n > 4; W2.schreib(S.D.zaehl.kopf || 'Sie sind', 466, o + 74, 13, 'jost', '#b8a888', 'right'); W2.schreib(S.D.zaehl.worte[n][0], 466, o + 94, 20 * (r ? 1 + .04 * Math.sin(S.t * 7) : 1), 'jost', S.z.halt > 0 ? '#d9b878' : r ? '#d9674a' : BLASS, 'right', 800); } } else if (S.z && (S.z.an || S.z.n)) { const n = S.z.n, r = n > 79, p = r ? 1 + .06 * Math.sin(S.t * 7) : 1; W2.schreib(String(n), 466, o + 88, 46 * p, 'jost', S.z.halt > 0 ? '#8f8a7c' : r ? '#d9674a' : BLASS, 'right', 800); W2.schreib(S.z.halt > 0 ? 'er horcht' : 'von hundert', 466, o + 104, 13, 'jost', '#b8a888', 'right'); }
  if (S.gspur && S.D.gruppenwort && !S.D.brav && (gaeste(S).length || S.heil && S.D.gruppenwort[1])) { const n = gaeste(S).length; W2.schreib(`${S.D.gruppenwort[0]} ${n}${S.D.gruppenwort[1] ? `, ${S.D.gruppenwort[1]} ${S.heil}` : ''}`, 14, o + 94, 14.5, 'jost', '#d9b878', 'left', 800); }
  const h = S.held; for (const m of S.leute) if (m.ki && m.blut !== undefined && !m.fort && !m.ruhig && (m.gemerkt > S.t - 3 || abst(m, h) < 260) && S.war[S.D.blutab] !== undefined) { const [x, y] = schirm(m.x, m.y); if (y < o + 70 || y > unten() - 80) continue; g.fillStyle = 'rgba(14,12,10,.75)'; g.fillRect(x - 21, y - 32, 42, 7); g.fillStyle = m.blut < 35 ? '#c04a30' : m.blut < 60 ? '#b98d52' : BLASS; g.fillRect(x - 20, y - 31, 40 * m.blut / 100, 5); }
}
/* ===== ZU FUSS: Bilder zur Kösliner Straße 1929 =====
   Der Panzerwagen der Schutzpolizei und Kanalrohre am Baugraben. Alles andere steht in 17-lagenbild.js */
Object.assign(KASTEN, {
  panzerwagen(k, [a, b, c, d], { INK, voll, linie, flaeche, rund, rand }) { const y = (b + d) / 2; for (const x of [a + 16, c - 20]) for (const q of [b - 3, d - 7]) voll(x - 10, q, x + 10, q + 10, INK); voll(a + 4, b + 2, c, d - 2, INK); flaeche(k, [[a + 2, y - 13], [a + 20, b + 5], [c - 3, b + 5], [c - 3, d - 5], [a + 20, d - 5], [a + 2, y + 13]], '#4b5a6e'); flaeche(k, [[a + 2, y - 13], [a + 20, b + 5], [a + 20, d - 5], [a + 2, y + 13]], '#64748a'); linie(k, a + 20, b + 5, a + 20, d - 5, 2, 'gleich', INK); for (let x = a + 26; x < c - 4; x += 8) for (const q of [b + 8, d - 8]) flaeche(k, rund(x, q, 1.1, 1.1, 6), '#1b2028'); for (const x of [a + 38, c - 22]) { flaeche(k, rund(x, y, 13, 13, 14), INK); flaeche(k, rund(x, y, 11, 11, 14), '#5d6d83'); flaeche(k, rund(x - 2, y - 2, 6, 6, 10), '#7b8ba0'); linie(k, x - 10, y, x - 27, y, 5, 'gleich', INK); linie(k, x - 10, y, x - 26, y, 2.4, 'gleich', '#8c8a80'); } for (const q of [y - 9, y + 9]) { flaeche(k, rund(a + 2, q, 4.6, 4.6, 9), INK); flaeche(k, rund(a + 1.4, q, 3.2, 3.2, 9), '#f2e4b8'); } },
  rohre(k, [a, b, c, d], { INK, voll, linie, flaeche, rund }) { const q = c - a, n = Math.max(2, Math.round((d - b) / 14)); for (let i = 0; i < n; i++) { const y = b + (i + .5) * (d - b) / n; voll(a, y - 7, c, y + 7, INK); voll(a + 1.5, y - 5.6, c - 1.5, y + 5.6, '#8b6350'); voll(a + 1.5, y - 5.6, c - 1.5, y - 2.4, '#a97c64'); linie(k, c - 9, y - 6, c - 9, y + 6, 3.4, 'gleich', '#6d4a3a'); flaeche(k, rund(a + 1, y, 3, 5.4, 9), '#15110f'); } linie(k, a + q * .3, b - 2, a + q * .3, d + 2, 2.6, 'gleich', '#b9a272'); },
});
/* ===== ZU FUSS: Bilder zum Blitzkrieg (Eben-Emael und alles, was Gerät braucht) =====
   Fallschirmjäger und belgische Festungssoldaten, Lastensegler DFS 230, Werk, Kuppel, Attrappe, dazu Ladungen, Sandeimer, Brandbomben und der Zünder. Regeln dazu in 09-geraet.js */
/* Zwei Helme, die es vor 1940 nicht gab: der randlose der Fallschirmjäger und der belgische mit Kamm */
const HELM40 = {
  spring(q, x, y, ink, c, k, T) { q(x, y, 8, ink); q(x, y, 6.8, c(T.kopf)); q(x - 1.6, y - 1.8, 2, c('#8f957f')); k.strokeStyle = c('#2c2a24'); k.lineWidth = 1; k.beginPath(); k.moveTo(x + 5, y - 4); k.lineTo(x + 5, y + 4); k.stroke(); },
  kamm(q, x, y, ink, c, k, T) { q(x, y, 8.8, ink); k.beginPath(); k.ellipse(x + .4, y, 7.7, 6.9, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); q(x - .5, y, 5.2, ink); q(x - .7, y, 4.5, c('#857c58')); k.strokeStyle = ink; k.lineWidth = 2.6; k.beginPath(); k.moveTo(x - 4.6, y); k.lineTo(x + 3.4, y); k.stroke(); k.strokeStyle = c('#b1a677'); k.lineWidth = 1.2; k.beginPath(); k.moveTo(x - 4.2, y - .3); k.lineTo(x + 3, y - .3); k.stroke(); },
};
/* Der Knochensack: weiter Kittel, darüber das Koppelzeug */
const sack40 = (k, c, INK) => { k.strokeStyle = c('#4d5644'); k.lineWidth = 1.3; for (const y of [-4, 3.6]) { k.beginPath(); k.moveTo(-6, y); k.lineTo(1, y * 1.2); k.stroke(); } };
Object.assign(TRACHT, {
  held40: { mantel: '#73795f', arm: '#7e856a', hose: '#56594f', kopf: '#5f6752', haut: '#b79a7c', schal: '#c9bb95', gurt: '#33281d', helmform: 'spring', extra: sack40 }, kluge40: { mantel: '#6a7058', arm: '#747b61', hose: '#50534a', kopf: '#596049', haut: '#b2947a', gurt: '#2c231a', helmform: 'spring', extra: sack40 },
  noack40: { mantel: '#7b7f65', arm: '#868a6f', hose: '#5a5d52', kopf: '#666d57', haut: '#c4a588', gurt: '#33281d', helmform: 'spring', extra: sack40 }, kalle40: { mantel: '#6f765d', arm: '#7a8167', hose: '#53564c', kopf: '#626a54', haut: '#c4a588', schal: '#8a3a2c', gurt: '#33281d', helmform: 'spring', extra: sack40 },
  belg40: { mantel: '#8a7a50', arm: '#96865a', hose: '#75683f', kopf: '#736b45', haut: '#b2947a', gurt: '#4a3a22', helmform: 'kamm' }, belg40m: { mantel: '#8a7a50', arm: '#96865a', hose: '#75683f', kopf: '#6b5a36', muetze: 1, haut: '#b2947a', gurt: '#4a3a22' },
});
Object.assign(KASTEN, {
  /* Rumpf eines DFS 230 am Boden, die Nase nach oben; die Flächen malt obenBild, denn darunter geht man durch */
  segler40(k, [a, b, c, d], { INK, linie, flaeche, umriss }) {
    const x = (a + c) / 2, w = (c - a) / 2 + 2, p = s => [[x, b - 6 * s], [x + w * .7 + s, b + 6], [x + w + s, b + 34], [x + w + s, b + 118], [x + 5 + s, d - 6], [x, d + 5 * s], [x - 5 - s, d - 6], [x - w - s, b + 118], [x - w - s, b + 34], [x - w * .7 - s, b + 6]]; flaeche(k, [[x - w, b + 40], [x + w + 26, b + 60], [x + 24, d], [x - 4, d]], 'rgba(10,12,9,.35)'); flaeche(k, p(2), INK); flaeche(k, p(-.4), '#59654a');
    flaeche(k, [[x - w + 5, b + 22], [x + w - 5, b + 22], [x + w - 4, b + 50], [x - w + 4, b + 50]], INK); flaeche(k, [[x - w + 7, b + 24], [x - 1, b + 24], [x - 1, b + 48], [x - w + 6, b + 48]], '#8fa0a2'); flaeche(k, [[x + 1, b + 24], [x + w - 7, b + 24], [x + w - 6, b + 48], [x + 1, b + 48]], '#7d8f92'); linie(k, x - w, b + 74, x + w, b + 74, 1.4, 'gleich', 'rgba(15,17,12,.6)'); linie(k, x - w, b + 96, x + w, b + 96, 1.4, 'gleich', 'rgba(15,17,12,.6)');
    flaeche(k, [[x + w - 5, b + 78], [x + w + 1, b + 78], [x + w + 1, b + 112], [x + w - 5, b + 112]], '#16160f'); for (const s of [-1, 1]) { const q = (e) => [[x + s * 4, d - 40 - e], [x + s * (52 + e), d - 30 - e], [x + s * (50 + e), d - 10 + e], [x + s * 4, d - 14 + e]]; flaeche(k, q(2), INK); flaeche(k, q(-.3), '#4e5a41'); linie(k, x + s * 6, d - 20, x + s * 50, d - 16, 1, 'gleich', 'rgba(15,17,12,.7)'); }
    linie(k, x, d - 46, x, d + 2, 5, 'gleich', INK); linie(k, x, d - 44, x, d, 2.4, 'gleich', '#6d7a59');
  },
  /* Geschützwerk: vorn der Beton mit drei Scharten, dahinter Erde und Gras */
  werk40(k, [a, b, c, d], { R, INK, voll, rand, linie, flaeche, rund, strich }) {
    voll(a, b, c, d, '#55603d'); for (let i = 0; i < (c - a) * (d - b) / 70; i++) { const x = a + R() * (c - a), y = b + R() * (d - b - 40); strich(k, [[x, y], [x + 2, y - 4], [x + 3, y - 8]], 1.3, 'an', R() < .5 ? '#75814f' : '#3f4a2c'); }
    voll(a, d - 40, c, d, '#a3a79f'); voll(a, d - 42, c, d - 39, INK); for (let y = d - 34; y < d - 2; y += 9) linie(k, a, y, c, y, .8, 'gleich', 'rgba(30,28,22,.4)'); for (let i = 0; i < 26; i++) { const x = a + R() * (c - a), y = d - 38 + R() * 30; voll(x, y, x + 3 + R() * 9, y + 1 + R() * 3, 'rgba(40,38,30,.22)'); }
    const n = 3; for (let i = 0; i < n; i++) { const x = a + (c - a) * (i + .5) / n; flaeche(k, [[x - 26, d - 20], [x + 26, d - 20], [x + 34, d], [x - 34, d]], INK); flaeche(k, rund(x, d - 12, 13, 9, 12), '#5d5f58'); flaeche(k, rund(x, d - 11, 7, 6, 9), '#23241f'); linie(k, x, d - 12, x, d + 20, 10, 'gleich', INK); linie(k, x, d - 12, x, d + 18, 6.4, 'gleich', '#6f736c'); linie(k, x - 1, d - 10, x - 1, d + 17, 1.2, 'gleich', '#a7a998'); } rand(a, b, c, d, 3);
  },
  /* Panzerkuppel und ihre Attrappe: auf den ersten Blick dasselbe. Die echte hat einen Betonkranz, die falsche Nieten aus der Blechnerei */
  kuppel40(k, [a, b, c, d], { INK, flaeche, rund, umriss, linie }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 5, r + 5, 26), INK); flaeche(k, rund(x, y, r + 2.6, r + 2.6, 26), '#8f8b7c'); flaeche(k, rund(x, y, r * .84, r * .84, 24), INK); flaeche(k, rund(x, y, r * .8, r * .8, 24), '#636a5a'); flaeche(k, rund(x - r * .2, y - r * .24, r * .42, r * .36, 16), '#7f8672'); umriss(k, rund(x, y, r * .5, r * .5, 18), 1.4, 1, INK); for (let i = 0; i < 4; i++) { const w = i * 1.571 + .5; linie(k, x + Math.cos(w) * r * .56, y + Math.sin(w) * r * .56, x + Math.cos(w) * r * .74, y + Math.sin(w) * r * .74, 6, 'gleich', INK); } },
  attrappe40(k, [a, b, c, d], { INK, flaeche, rund, umriss, linie }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 5, r + 5, 26), INK); flaeche(k, rund(x, y, r + 2.6, r + 2.6, 26), '#87836f'); flaeche(k, rund(x, y, r * .84, r * .84, 24), INK); flaeche(k, rund(x, y, r * .8, r * .8, 24), '#666c5c'); flaeche(k, rund(x - r * .2, y - r * .24, r * .42, r * .36, 16), '#828873'); umriss(k, rund(x, y, r * .5, r * .5, 18), 1.4, 1, INK); for (let i = 0; i < 8; i++) { const w = i * .785; linie(k, x + Math.cos(w) * r * .1, y + Math.sin(w) * r * .1, x + Math.cos(w) * r * .78, y + Math.sin(w) * r * .78, .9, 'gleich', 'rgba(20,20,15,.6)'); flaeche(k, rund(x + Math.cos(w + .2) * r * .66, y + Math.sin(w + .2) * r * .66, 1.6, 1.6, 6), INK); } for (let i = 0; i < 4; i++) { const w = i * 1.571 + .5; linie(k, x + Math.cos(w) * r * .56, y + Math.sin(w) * r * .56, x + Math.cos(w) * r * .74, y + Math.sin(w) * r * .74, 6, 'gleich', INK); } },
  baracke40(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#6d6a56'); const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2; q ? voll(a, b, c, m, '#7c7962') : voll(a, b, m, d, '#7c7962'); if (q) for (let x = a + 14; x < c; x += 14) linie(k, x, b, x, d, 1, 'gleich', 'rgba(20,18,14,.5)'); else for (let y = b + 14; y < d; y += 14) linie(k, a, y, c, y, 1, 'gleich', 'rgba(20,18,14,.5)'); q ? linie(k, a, m, c, m, 2.6, 'gleich', INK) : linie(k, m, b, m, d, 2.6, 'gleich', INK); rand(a, b, c, d, 3); },
  fla40(k, [a, b, c, d], { INK, linie, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; for (const w of [.6, 2.7, 4.7]) linie(k, x, y, x + Math.cos(w) * 15, y + Math.sin(w) * 15, 3.6, 'gleich', INK); flaeche(k, rund(x, y, 6, 6, 10), INK); flaeche(k, rund(x, y, 4, 4, 9), '#6a6d64'); linie(k, x, y + 6, x, y - 20, 5, 'gleich', INK); linie(k, x, y + 4, x, y - 18, 2.4, 'gleich', '#81846f'); },
  kiste40(k, [a, b, c, d], { INK, brett, rand, linie }) { brett(a, b, c, d, '#6d6a4c', 3, 1); rand(a, b, c, d, 2.2); for (const x of [a + 5, c - 5]) linie(k, x, b, x, d, 2, 'gleich', '#3a3726'); },
});
/* Juni 1940 auf der Landstraße: Flüchtende, Gendarmen, Soldaten auf dem Rückzug */
const last40 = (f1, f2) => (k, c, INK) => { k.fillStyle = INK; k.fillRect(8, -9, 13, 18); k.fillStyle = c(f1); k.fillRect(9.4, -7.6, 10.2, 15.2); k.fillStyle = c(f2); k.fillRect(9.4, -1.4, 10.2, 2.8); }, ruecken40 = f => (k, c, INK, glied, oval) => { oval(-8, 0, 7, 9, f, 1); };
Object.assign(TRACHT, {
  fluecht40: { mantel: '#5f5a50', arm: '#6b665b', hose: '#4d483f', kopf: '#4a4034', muetze: 1, haut: '#b2947a', extra: ruecken40('#8a7a58') }, fluecht40b: { mantel: '#6d4f45', arm: '#7a5b50', hose: '#6d4f45', kopf: '#a89a7c', haut: '#c0a386', extra: last40('#b9ad90', '#8f2f22') }, fluecht40c: { mantel: '#3d434c', arm: '#484f59', hose: '#30343b', kopf: '#3a2c20', haut: '#b79a7c', extra: last40('#6b4d33', '#3a2c20') }, fluecht40d: { mantel: '#7d7663', arm: '#c0a386', hose: '#7d7663', kopf: '#5a3f2a', haut: '#c0a386', extra: ruecken40('#6d6a56') },
  perrin40: { mantel: '#26252a', arm: '#302f35', hose: '#26252a', kopf: '#1f1e22', haut: '#c0a386' }, odile40: { mantel: '#8d3226', arm: '#c8a98c', hose: '#8d3226', kopf: '#6b4a2f', haut: '#cbab8e', klein: 1, extra: (k, c, INK, glied, oval) => { oval(15, 6, 5.4, 5.4, '#c9b06a', 1); k.strokeStyle = INK; k.lineWidth = .8; for (const v of [-3, 0, 3]) { k.beginPath(); k.moveTo(15 + v, 1); k.lineTo(15 + v, 11); k.stroke(); } } },
  lustig40: { mantel: '#4d4a44', arm: '#5a574f', hose: '#3f3c37', kopf: '#6b675b', hut: 1, haut: '#b79a7c', extra: (k, c, INK, glied) => { glied([[8, -7], [18, -8]], 2.4, '#4d4a44'); glied([[8, 7], [18, 8]], 2.4, '#4d4a44'); k.fillStyle = INK; k.fillRect(17, -10, 26, 20); k.fillStyle = c('#39434d'); k.fillRect(18.6, -8.4, 22.8, 16.8); glied([[24, 0], [40, 1]], 2.6, '#a9aca2'); k.fillStyle = INK; for (const [x, y] of [[20, -12], [38, -12], [20, 9], [38, 9]]) k.fillRect(x, y, 4, 3); } },
  poilu40: { mantel: '#7a6b45', arm: '#85764e', hose: '#6b5d3c', kopf: '#6f6a4a', helm: 1, helmform: 'kamm', haut: '#b2947a', gurt: '#4b3524' }, gend40: { mantel: '#22283a', arm: '#2b3246', hose: '#1d2233', kopf: '#1b2030', muetze: 1, haut: '#b2947a', gurt: '#cfc6ae' }, pump40: { mantel: '#4a5a78', arm: '#566788', hose: '#4a5a78', kopf: '#3a3128', muetze: 1, haut: '#b2947a' }, held40z: { mantel: '#5a5347', arm: '#665f52', hose: '#48433a', kopf: '#4a3a2a', haut: '#b79a7c' },
});
/* Coventry 1940: Hannes in der dunkelblauen Uniform der Überführungspiloten, Luftschutz, Feuerwehr, Kellerleute */
Object.assign(TRACHT, {
  held40a: { mantel: '#2c344a', arm: '#364059', hose: '#262d40', kopf: '#4a3a2a', haut: '#b79a7c', gurt: '#8a7a4a' }, warden40: { mantel: '#2b3140', arm: '#363d4e', hose: '#252a37', kopf: '#d8d2c0', helm: 1, haut: '#c8a98c', schal: '#8f3b2a' }, dennis40: { mantel: '#5f5a48', arm: '#6b6652', hose: '#4a463a', kopf: '#3f4a3a', helm: 1, haut: '#cbab8e', klein: 1 },
  tommy40: { mantel: '#22242b', arm: '#2d3038', hose: '#1c1e24', kopf: '#6f6a5a', helm: 1, haut: '#b2947a', gurt: '#a8925a' }, frau40: { mantel: '#7a7166', arm: '#857b70', hose: '#6b635a', kopf: '#8a7a62', haut: '#b9a48c' }, finch40: { mantel: '#8b8578', arm: '#969083', hose: '#6d685e', kopf: '#b9b4a8', haut: '#b9a48c' },
});
/* Kreta 1941: Neuseeländer in Khaki mit kurzer Hose, Männer und Frauen aus den Dörfern, Gebirgsjäger, Ziegen */
Object.assign(TRACHT, {
  kiwi41: { mantel: '#a08f60', arm: '#b08f70', hose: '#b2977a', kopf: '#8a7f58', helm: 1, haut: '#a9886a', gurt: '#c9bb8e' }, kiwi41b: { mantel: '#93855a', arm: '#a98a6c', hose: '#93855a', kopf: '#857a55', helm: 1, haut: '#96745a', gurt: '#bfb184' },
  kreter41: { mantel: '#1f2024', arm: '#d0c6ae', hose: '#2c2e35', kopf: '#17171a', haut: '#a37f60', gurt: '#7d2f26' }, kreter41b: { mantel: '#3d3a34', arm: '#4a463e', hose: '#2c2a26', kopf: '#a8a296', haut: '#a37f60' }, kreterin41: { mantel: '#1c1b1f', arm: '#26252a', hose: '#1c1b1f', kopf: '#141317', haut: '#b0906f' }, kreterin41b: { mantel: '#4b3b45', arm: '#c0a386', hose: '#4b3b45', kopf: '#ddd3bb', haut: '#b0906f' }, kind41: { mantel: '#b5a88a', arm: '#b0906f', hose: '#6d5f48', kopf: '#2a201a', haut: '#b0906f', klein: 1 },
  held41: { mantel: '#a39a7c', arm: '#b79a7c', hose: '#7d7a64', kopf: '#4a3a2a', haut: '#b79a7c', gurt: '#4a3a26' }, held41n: { mantel: '#57503f', arm: '#625a48', hose: '#4a4436', kopf: '#4a3a2a', haut: '#b79a7c' }, bahr41: { mantel: '#7d8267', arm: '#888d71', hose: '#5a5d52', kopf: '#666d57', haut: '#c4a588', gurt: '#33281d', helmform: 'spring' }, kalle41: { mantel: '#8b8a6e', arm: '#96957a', hose: '#5a5d52', kopf: '#8a6a42', haut: '#c4a588', extra: (k, c, INK, glied) => { glied([[-3, 5], [-13, 6]], 5.4, '#d9d0bb'); } },
  jaeger41: { mantel: '#6b7257', arm: '#767d61', hose: '#5a5f4b', kopf: '#5d644c', muetze: 1, haut: '#b2947a', gurt: '#2c261d' }, ziege41: { ziege: 1, mantel: '#6d5a42', arm: '#6d5a42', hose: '#3f3427', kopf: '#6d5a42', haut: '#a88' }, ziege41b: { ziege: 1, mantel: '#2b2723', arm: '#2b2723', hose: '#1c1916', kopf: '#2b2723', haut: '#a88' }, ziege41c: { ziege: 1, mantel: '#bcb29a', arm: '#bcb29a', hose: '#7d7462', kopf: '#bcb29a', haut: '#a88' },
});
function ziegeBild(k, m, c, ink, T) { const o = (x, y, a, b, f, r = 1.3) => { k.beginPath(); k.ellipse(x, y, a + r, b + r, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fillStyle = c(f); k.fill(); }, w = Math.sin(m.schritt * 3.14) * 2.4, kn = m.frisst ? 1 : 0; k.save(); k.translate(m.x, m.y); k.rotate(m.a); k.scale(.86, .86); for (const [x, y, s] of [[8, 4.6, 1], [8, -4.6, -1], [-9, 4.6, -1], [-9, -4.6, 1]]) o(x + w * s, y, 3, 1.7, T.hose, 1); o(-1, 0, 14, 6.4, T.mantel); o(-4, 1, 6, 3, T.ziege && m.nr % 3 ? T.hose : '#cfc5ad', 0); o(-15.6, 0, 2.6, 1.5, T.hose, 1); o(15.6 + kn * 2, w * .2, 5.2, 3.5, T.kopf); o(20 + kn * 3, w * .2, 2.4, 2, T.hose, .8); k.lineCap = 'round'; for (const q of [-1, 1]) { k.beginPath(); k.moveTo(14.4, 2 * q); k.quadraticCurveTo(9, 4.6 * q, 5.4, 7.4 * q); k.lineWidth = 3; k.strokeStyle = ink; k.stroke(); k.lineWidth = 1.4; k.strokeStyle = c('#b7a98a'); k.stroke(); o(12.8, 4.2 * q, 2.6, 1.1, T.hose, .8); } if (m.glocke) o(10.4, 0, 1.6, 1.6, '#c9a24a', .9); k.restore(); }
/* Trockenes Flussbett: heller Kies mit Rinnen, die das Wasser im Winter zieht */
function kiesBett(k, [a, b, c, d], { R, INK, voll, linie, flaeche, rund }) { voll(a, b, c, d, '#b3a88c'); for (let i = 0; i < (c - a) * (d - b) / 2600; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = 40 + R() * 120; flaeche(k, rund(x, y, w / 2, 5 + R() * 12, 12), R() < .5 ? 'rgba(120,108,84,.22)' : 'rgba(214,204,178,.3)'); } for (let i = 0; i < (c - a) * (d - b) / 240; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), r = 1 + R() * R() * 5; if (r > 2.4) flaeche(k, rund(x, y, r + 1, r * .8 + 1, 7), INK); flaeche(k, rund(x, y, r, r * .8, 7), ['#8f8671', '#c9bfa4', '#a0957b', '#d6ccb2'][R() * 4 | 0]); } for (let x = a; x < c; x += 26) { const y = d - 4 + R() * 8; flaeche(k, rund(x, y, 18, 5, 8), '#8b8162'); } }
/* Fallschirme aus Seide, über Boden und Bäume gelegt: seide [[x, y, Radius, Farbe, Drehung]]. Welche Farbe was trug, steht im Drehbuch */
function seideBild(k, D, { INK, R }) { for (const [x, y, r, f, w = 0] of D.seide || []) { const n = 14, P = Array.from({ length: n }, (_, i) => { const a = w + i / n * 6.283, q = r * (.82 + R() * .3) * (1 + .22 * Math.cos(a - w)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * .8]; }), pf = e => { k.beginPath(); P.forEach(([u, v], i) => { const [U, V] = P[(i + 1) % n]; k.lineTo(x + (u - x) * e, y + (v - y) * e); k.quadraticCurveTo(x + ((u + U) / 2 - x) * e * .86, y + ((v + V) / 2 - y) * e * .86, x + (U - x) * e, y + (V - y) * e); }); k.closePath(); }; pf(1.05); k.fillStyle = INK; k.fill(); pf(1); k.fillStyle = f; k.fill(); for (let i = 0; i < n; i++) { const [u, v] = P[i], [U, V] = P[(i + 1) % n]; if (i % 2) { k.beginPath(); k.moveTo(x, y); k.lineTo(u, v); k.lineTo(U, V); k.closePath(); k.fillStyle = 'rgba(15,14,12,.13)'; k.fill(); } k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo((x + u) / 2 + 4, (y + v) / 2 - 3, u, v); k.lineWidth = 1.2; k.strokeStyle = 'rgba(15,14,12,.55)'; k.stroke(); } const X = x + Math.cos(w) * r * 1.9, Y = y + Math.sin(w) * r * 1.6; k.lineWidth = .7; k.strokeStyle = 'rgba(230,222,203,.75)'; for (let i = 0; i < n; i += 2) { k.beginPath(); k.moveTo(...P[i]); k.quadraticCurveTo((P[i][0] + X) / 2 + 6, (P[i][1] + Y) / 2, X, Y); k.stroke(); } } }
/* Im Innern der Festung: Geschütz in der Scharte, Stahltür mit zwei Flügeln, Granatgestelle, Aufzug, Notstromaggregat. Boden aus Beton: beton [[x0, y0, x1, y1]] */
Object.assign(KASTEN, {
  kanone40(k, [a, b, c, d], { INK, linie, flaeche, rund, voll, rand }) { const x = (a + c) / 2; linie(k, x, b + 30, x, d + 14, 17, 'gleich', INK); linie(k, x, b + 32, x, d + 12, 12, 'gleich', '#6f756b'); linie(k, x - 3, b + 34, x - 3, d + 10, 2, 'gleich', '#9da294'); voll(a + 10, b + 8, c - 10, b + 40, INK); voll(a + 13, b + 11, c - 13, b + 37, '#5c6458'); voll(x - 7, b + 2, x + 7, b + 20, INK); voll(x - 5, b + 4, x + 5, b + 18, '#8d9184'); for (const s of [-1, 1]) { flaeche(k, rund(x + s * 25, b + 26, 9, 9, 14), INK); flaeche(k, rund(x + s * 25, b + 26, 6.4, 6.4, 14), '#4a5049'); linie(k, x + s * 25 - 6, b + 26, x + s * 25 + 6, b + 26, 1.6, 'gleich', INK); } linie(k, a + 2, d - 10, c - 2, d - 10, 4, 'gleich', INK); },
  beton40(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#4b4b47'); for (let i = 0; i < (c - a) * (d - b) / 420; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = 4 + R() * 22; voll(x, y, Math.min(c, x + w), Math.min(d, y + 1 + R() * 5), R() < .5 ? 'rgba(18,18,17,.3)' : 'rgba(150,148,138,.16)'); } const q = c - a > d - b; if (Math.min(c - a, d - b) > 40) for (let t = 22; t < (q ? c - a : d - b); t += 22) q ? linie(k, a + t, b, a + t, d, .9, 'gleich', 'rgba(12,12,12,.4)') : linie(k, a, b + t, c, b + t, .9, 'gleich', 'rgba(12,12,12,.4)'); rand(a, b, c, d, 3); },
  stahl40(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#59615f'); const m = (a + c) / 2; rand(a, b, c, d, 3.4); linie(k, m, b, m, d, 3, 'gleich', INK); for (const [x0, x1] of [[a + 5, m - 5], [m + 5, c - 5]]) { linie(k, x0, d - 6, x1, d - 6, 2, 'gleich', '#8b9490'); for (let x = x0 + 3; x < x1; x += 9) flaeche(k, rund(x, b + 7, 1.7, 1.7, 6), INK); } for (const x of [m - 9, m + 9]) { linie(k, x, d - 15, x, d + 2, 4, 'gleich', INK); linie(k, x, d - 14, x, d + 1, 1.8, 'gleich', '#b2b6a8'); } },
  auto40(k, [a, b, c, d], { INK, flaeche, voll, rand, linie, rund }) { const x = (a + c) / 2, w = (c - a) / 2, p = e => [[x - w + 5 - e, b + 10 - e], [x - w + 12, b - e], [x + w - 12, b - e], [x + w - 5 + e, b + 10], [x + w - 1 + e, b + 34], [x + w - 2 + e, d - 8], [x + w - 10, d + e], [x - w + 10, d + e], [x - w + 2 - e, d - 8], [x - w + 1 - e, b + 34]]; flaeche(k, p(2.4), INK); flaeche(k, p(-.4), '#2f3a40'); voll(x - w + 6, b + 36, x + w - 6, b + 48, INK); voll(x - w + 7, b + 38, x + w - 7, b + 47, '#8c9a98'); voll(x - w + 5, b + 50, x + w - 5, d - 14, INK); voll(x - w + 7, b + 52, x + w - 7, d - 16, '#b7a98a'); for (let y = b + 58; y < d - 18; y += 9) linie(k, x - w + 8, y, x + w - 8, y, 1.2, 'gleich', '#8f3024'); linie(k, x - w + 4, b + 66, x + w - 4, d - 24, 1.6, 'gleich', '#4a3a2a'); linie(k, x + w - 4, b + 66, x - w + 4, d - 24, 1.6, 'gleich', '#4a3a2a'); linie(k, x, b + 4, x, b + 34, 1.2, 'gleich', INK); for (const s of [-1, 1]) flaeche(k, rund(x + s * (w - 9), b + 4, 4, 3, 8), '#d8cfb4'); },
  fuhre40(k, [a, b, c, d], { R, INK, voll, rand, linie, flaeche, rund, brett }) { const x = (a + c) / 2; for (const s of [-1, 1]) { linie(k, x + s * 14, b - 34, x + s * 18, b + 6, 4, 'gleich', INK); linie(k, x + s * 14, b - 33, x + s * 18, b + 6, 2, 'gleich', '#7a5c3c'); } brett(a, b, c, d, '#7a5f42', 4, 0); for (const [u, v, w, h, f] of [[.1, .06, .5, .3, '#b7a98a'], [.55, .1, .36, .26, '#5b4030'], [.08, .42, .4, .22, '#6d2f2a'], [.52, .4, .4, .34, '#c9bea2'], [.12, .7, .6, .22, '#4d5a5a']]) { const X = a + u * (c - a), Y = b + v * (d - b), W = w * (c - a), H = h * (d - b); voll(X - 1.6, Y - 1.6, X + W + 1.6, Y + H + 1.6, INK); voll(X, Y, X + W, Y + H, f); linie(k, X + W * .5, Y, X + W * .5, Y + H, 1, 'gleich', 'rgba(15,14,12,.5)'); } rand(a, b, c, d, 3); flaeche(k, rund(a - 6, d - 26, 5, 17, 14), INK); flaeche(k, rund(c + 12, d + 8, 17, 17, 18), INK); flaeche(k, rund(c + 12, d + 8, 13, 13, 18), '#6b5238'); for (let i = 0; i < 4; i++) { const w = i * .785; linie(k, c + 12 - Math.cos(w) * 14, d + 8 - Math.sin(w) * 14, c + 12 + Math.cos(w) * 14, d + 8 + Math.sin(w) * 14, 1.8, 'gleich', INK); } },
  bunker40(k, [a, b, c, d], { INK, voll, rand, linie, flaeche }) { voll(a, b, c, d, '#7d7a6e'); for (let y = b + 10; y < d - 8; y += 10) for (let x = a + ((y - b) % 20 ? 4 : 14); x < c - 8; x += 20) { voll(x, y, x + 18, y + 8, INK); voll(x + 1, y + 1, x + 17, y + 7, '#a1926d'); } const m = (a + c) / 2; voll(m - 22, d - 30, m + 22, d, INK); voll(m - 18, d - 26, m + 18, d, '#e2b765'); rand(a, b, c, d, 3.4); flaeche(k, [[m - 26, d - 44], [m + 26, d - 44], [m + 26, d - 33], [m - 26, d - 33]], INK); k.save(); k.fillStyle = '#e6decb'; k.font = '700 11px Jost,sans-serif'; k.textAlign = 'center'; k.fillText('SHELTER', m, d - 35); k.restore(); },
  hydrant40(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 9, 9, 12), INK); flaeche(k, rund(x, y, 7, 7, 12), '#8f2f22'); flaeche(k, rund(x, y, 3, 3, 8), '#d8cfb4'); },
  /* Die Kathedrale: Längsschiff von oben, das Bleidach offen, darunter die Balken */
  dom40(k, [a, b, c, d], { R, INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#6b665c'); for (let y = b + 26; y < d; y += 34) { voll(c - 14, y, c + 6, y + 12, INK); voll(c - 12, y + 2, c + 4, y + 10, '#8b8578'); } voll(a, b + 16, c - 22, d - 16, '#1c1613'); for (let y = b + 24; y < d - 16; y += 17) { linie(k, a, y, c - 24, y + 5, 6, 'gleich', INK); linie(k, a, y, c - 24, y + 5, 3, 'gleich', R() < .5 ? '#5a3a24' : '#7d4a24'); } for (const x of [a + 60, a + 140]) { linie(k, x, b + 16, x, d - 16, 9, 'gleich', INK); linie(k, x, b + 16, x, d - 16, 6, 'gleich', '#8b8578'); } for (let i = 0; i < 40; i++) { const x = a + R() * (c - a - 30), y = b + 20 + R() * (d - b - 40); flaeche(k, rund(x, y, 2 + R() * 5, 2 + R() * 4, 7), R() < .5 ? '#c9692a' : '#e0a24a'); } rand(a, b, c, d, 3.4); },
  /* Abwurfbehälter: Blechkasten mit zwei Rädern und Zugdeichsel, der Ring zeigt die Farbe des Schirms */
  behaelter41(k, [a, b, c, d, , , f], { INK, voll, rand, linie }) { const q = c - a > d - b; voll(a, b, c, d, '#6d7258'); if (q) { voll(a + 12, b, a + 20, d, f); voll(c - 20, b, c - 12, d, f); linie(k, a, (b + d) / 2, c, (b + d) / 2, 1.4, 'gleich', INK); for (const y of [b - 2, d + 2]) voll(a + 24, y - 3, a + 36, y + 3, INK); } else { voll(a, b + 12, c, b + 20, f); voll(a, d - 20, c, d - 12, f); linie(k, (a + c) / 2, b, (a + c) / 2, d, 1.4, 'gleich', INK); for (const x of [a - 2, c + 2]) voll(x - 3, d - 36, x + 3, d - 24, INK); } rand(a, b, c, d, 2.8); },
  trocken41(k, q, H) { KASTEN.mauer37(k, q, H); },
  haus41(k, [a, b, c, d, , , f], { R, INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, f || '#c9c2ae'); for (let i = 0; i < 9; i++) { const x = a + R() * (c - a), y = b + R() * (d - b); flaeche(k, rund(x, y, 8 + R() * 20, 4 + R() * 9, 9), R() < .5 ? 'rgba(90,82,66,.18)' : 'rgba(240,234,216,.25)'); } linie(k, a + 5, b + 5, c - 5, b + 5, 1.6, 'gleich', 'rgba(20,18,15,.5)'); linie(k, a + 5, b + 5, a + 5, d - 5, 1.6, 'gleich', 'rgba(20,18,15,.5)'); const x = a + 14 + R() * (c - a - 50); voll(x - 2, b + 14, x + 20, b + 34, INK); voll(x, b + 16, x + 18, b + 32, '#8a7f68'); flaeche(k, rund(c - 22, d - 20, 9, 9, 12), INK); flaeche(k, rund(c - 22, d - 20, 7, 7, 12), '#8d5636'); for (let i = 0; i < 5; i++) { const u = a + 24 + i * 9; flaeche(k, rund(u, d - 14, 3.4, 3.4, 7), INK); flaeche(k, rund(u, d - 14, 2.4, 2.4, 7), '#a8482f'); } rand(a, b, c, d, 3.4); },
  kirche41(k, [a, b, c, d], { R, INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#ddd6c2'); const m = (a + c) / 2, n = b + (d - b) * .42; for (let y = b + 6; y < d; y += 12) linie(k, a + 4, y, c - 4, y, 1, 'gleich', 'rgba(20,18,15,.16)'); flaeche(k, rund(m, n, 32, 32, 22), INK); flaeche(k, rund(m, n, 29, 29, 22), '#8d5636'); flaeche(k, rund(m - 6, n - 7, 14, 13, 14), '#a9704a'); voll(m - 1.6, n - 9, m + 1.6, n + 9, INK); voll(m - 6, n - 4, m + 6, n - 1, INK); voll(m - 30, d - 12, m + 30, d + 6, INK); voll(m - 27, d - 9, m + 27, d + 3, '#ddd6c2'); for (const u of [-14, 14]) { flaeche(k, rund(m + u, d - 3, 6, 5, 10), INK); flaeche(k, rund(m + u, d - 3, 4.4, 3.6, 10), '#b08a3e'); } rand(a, b, c, d, 3.4); },
  fels41(k, [a, b, c, d], { R, INK, flaeche, linie }) { const n = 11, P = e => Array.from({ length: n * 4 }, (_, i) => { const s = i / n | 0, u = i % n / n, j = ((i * 7919) % 13) - 6 - e; return s === 0 ? [a + u * (c - a), b + j] : s === 1 ? [c - j, b + u * (d - b)] : s === 2 ? [c - u * (c - a), d - j] : [a + j, d - u * (d - b)]; }); flaeche(k, P(2.4), INK); flaeche(k, P(-.6), '#8d8268'); for (let i = 0; i < (c - a) * (d - b) / 700; i++) { const x = a + 8 + R() * (c - a - 16), y = b + 8 + R() * (d - b - 16), w = 8 + R() * 22; flaeche(k, [[x, y], [x + w, y - 5 - R() * 6], [x + w * 1.2, y + 5], [x + w * .4, y + 9 + R() * 5]], R() < .5 ? 'rgba(52,46,36,.4)' : 'rgba(206,196,166,.32)'); if (R() < .4) linie(k, x, y, x + w, y + 8, 1.6, 'gleich', 'rgba(15,14,12,.7)'); } },
  gatter41(k, [a, b, c, d], { INK, linie, flaeche, rund }) { const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2; for (const o of [-2.6, 2.6]) { q ? linie(k, a, m + o, c, m + o, 3.6, 'gleich', INK) : linie(k, m + o, b, m + o, d, 3.6, 'gleich', INK); q ? linie(k, a, m + o, c, m + o, 1.8, 'gleich', '#8b7352') : linie(k, m + o, b, m + o, d, 1.8, 'gleich', '#8b7352'); } for (let t = q ? a : b; t <= (q ? c : d); t += 26) { flaeche(k, rund(q ? t : m, q ? m : t, 4, 4, 8), INK); flaeche(k, rund(q ? t : m, q ? m : t, 2.6, 2.6, 8), '#a58a62'); } },
  zelt41(k, [a, b, c, d], { INK, voll, linie, rand, flaeche }) { const m = (a + c) / 2; voll(a, b, m, d, '#6c7156'); voll(m, b, c, d, '#575c45'); linie(k, m, b - 4, m, d + 4, 3, 'gleich', INK); for (let y = b + 16; y < d; y += 22) linie(k, a, y, c, y, 1, 'gleich', 'rgba(15,14,12,.35)'); flaeche(k, [[m - 12, d], [m, d - 18], [m + 12, d]], INK); rand(a, b, c, d, 2.8); for (const [x, y, u] of [[a, b, -9], [a, d, -9], [c, b, 9], [c, d, 9]]) linie(k, x, y, x + u, y, 1.2, 'gleich', '#cfc5ad'); },
  huette41(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#b9ac8c'); for (let y = b + 9; y < d; y += 9) linie(k, a, y, c, y + (R() - .5) * 3, 2.4, 'gleich', R() < .5 ? '#9d8f6f' : '#cdc1a1'); for (let i = 0; i < 6; i++) { const x = a + 10 + R() * (c - a - 26), y = b + 8 + R() * (d - b - 20); voll(x - 1, y - 1, x + 11, y + 8, INK); voll(x, y, x + 10, y + 7, '#8b8068'); } rand(a, b, c, d, 3.4); },
  mun40(k, [a, b, c, d], { INK, voll, rand, flaeche, rund, linie }) { voll(a, b, c, d, '#3c3a31'); const q = 13; for (let y = b + 8; y < d - 4; y += q) for (let x = a + 8; x < c - 3; x += q) { flaeche(k, rund(x, y, 5.6, 5.6, 10), INK); flaeche(k, rund(x, y, 4.4, 4.4, 10), '#a48846'); flaeche(k, rund(x - 1, y - 1, 1.8, 1.8, 7), '#d0b776'); } rand(a, b, c, d, 2.6); },
  lift40(k, [a, b, c, d], { INK, voll, rand, linie }) { voll(a, b, c, d, '#0d0e0f'); for (let x = a + 8; x < c; x += 9) linie(k, x, b, x, d, 1.6, 'gleich', '#6b6f68'); for (let y = b + 8; y < d; y += 9) linie(k, a, y, c, y, 1.6, 'gleich', '#565a54'); rand(a, b, c, d, 3.4); },
  motor40(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#4f5a50'); voll(a + 8, b + 8, c - 26, d - 8, '#69766a'); for (let x = a + 14; x < c - 32; x += 11) linie(k, x, b + 9, x, d - 9, 3, 'gleich', INK); flaeche(k, rund(c - 13, (b + d) / 2, 12, 12, 16), INK); flaeche(k, rund(c - 13, (b + d) / 2, 9, 9, 16), '#8a8f82'); rand(a, b, c, d, 3); },
});
function betonBild(k, D, H) { const { R, voll, linie, INK } = H; for (const [a, b, c, d] of D.beton || []) { voll(a, b, c, d, '#8d8a80'); for (let i = 0; i < (c - a) * (d - b) / 900; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = 6 + R() * 34; voll(x, y, Math.min(c, x + w), Math.min(d, y + 2 + R() * 12), R() < .5 ? 'rgba(52,50,45,.16)' : 'rgba(205,200,184,.13)'); } for (let y = b + 74; y < d; y += 74) linie(k, a, y, c, y, 1.5, 'gleich', 'rgba(34,32,28,.5)'); for (let x = a + 96; x < c; x += 96) linie(k, x, b, x, d, 1.2, 'gleich', 'rgba(34,32,28,.35)'); } }
/* Was über den Köpfen ist: die Flächen der Segler. karte.segler [[x, y der Flächenmitte, Winkel]] */
function obenBild(S, da_) {
  for (const [x, y, a = 0] of S.D.karte.segler || []) { if (!da_(x, y, 260)) continue; const h = S.held, u = Math.abs((h.x - x) * Math.cos(a) + (h.y - y) * Math.sin(a)), v = Math.abs((h.y - y) * Math.cos(a) - (h.x - x) * Math.sin(a)), l = klemm(hell(S, x, y, 40) * 1.05, .15, 1), P = [[0, -20], [120, -18], [188, -11], [198, -2], [192, 9], [120, 15], [0, 17]], alle = [...P, ...P.slice(1).reverse().map(([p, q]) => [-p, q])];
    g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = u < 205 && v < 34 ? .34 : 1; const weg_ = (s, f) => { g.beginPath(); alle.forEach(([p, q]) => g.lineTo(p * s, q * (s > 1 ? 1.12 : .95))); g.closePath(); g.fillStyle = f; g.fill(); }; weg_(1.012, '#0f0e0d'); weg_(.994, TON('#5d694c', l)); g.fillStyle = TON('#4a5640', l); for (const [p, q, w, b] of [[-170, -10, 44, 12], [-70, -16, 50, 20], [30, -4, 46, 18], [120, -14, 40, 16]]) { g.beginPath(); g.ellipse(p, q + b / 2, w / 2, b / 2, .2, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(16,17,12,.4)'; g.lineWidth = 1; for (let p = -180; p <= 180; p += 15) { g.beginPath(); g.moveTo(p, -15 + Math.abs(p) * .02); g.lineTo(p, 13 - Math.abs(p) * .02); g.stroke(); } for (const p of [-140, 140]) { g.fillStyle = '#e4decb'; g.fillRect(p - 11, -13, 22, 24); g.fillStyle = '#100e0c'; g.fillRect(p - 3.2, -11.4, 6.4, 20.6); g.fillRect(p - 9.4, -4.2, 18.8, 6.4); } g.restore(); }
}
/* ----- Gerät am Boden und in der Hand ----- */
/* Die Hohlladung von oben: Halbkugel aus Stahlblech mit Tragegriff; die große besteht aus zwei Hälften */
function ladungBild(x, y, art, l, halb) { const r = art === 'gross' ? 13 : 8.6; g.beginPath(); if (halb) g.arc(x, y, r + 1.6, halb === 1 ? 1.57 : -1.57, halb === 1 ? 4.72 : 1.57); else g.arc(x, y, r + 1.6, 0, 7); g.closePath(); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); if (halb) g.arc(x, y, r, halb === 1 ? 1.57 : -1.57, halb === 1 ? 4.72 : 1.57); else g.arc(x, y, r, 0, 7); g.closePath(); g.fillStyle = TON('#6f7466', l); g.fill(); g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .3, 0, 7); g.fillStyle = TON('#9da28f', l); g.fill(); g.strokeStyle = '#0f0e0d'; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, r * .55, 3.5, 5.9); g.stroke(); }
function lastBild(S, m) { const q = m.traegt, l = klemm((m.licht ?? .4) * 1.15 + .08, 0, 1); g.save(); g.translate(m.x, m.y); g.rotate(m.a); if (q.lad) ladungBild(15, 0, q.lad, l, q.lad === 'gross' ? 1 : 0); else for (let i = 0; i < Math.min(2, q.sand); i++) eimerBild(12, i ? 8 : -8, l, 1); g.restore(); }
function eimerBild(x, y, l, voll) { g.fillStyle = '#0f0e0d'; g.beginPath(); g.arc(x, y, 6.6, 0, 7); g.fill(); g.fillStyle = TON('#8f3b2a', l); g.beginPath(); g.arc(x, y, 5.4, 0, 7); g.fill(); g.fillStyle = voll ? TON('#c9ae76', l) : '#1a1613'; g.beginPath(); g.arc(x, y, 3.9, 0, 7); g.fill(); }
function geraetBild(S) {
  const h = S.held, L = S.D.ladung, G = S.gt, nah = q => Math.hypot(q.x - h.x, q.y - h.y) < 620, hl = q => klemm(hell(S, q.x, q.y, 16) + .15, 0, 1);
  if (G) { for (const q of L.kisten) if (nah(q) && offen_(S, q)) { const n = q.n - (G.n[q.id] || 0); for (let i = 0; i < Math.min(3, n); i++) ladungBild(q.x - 15 + i * 15, q.y + (i % 2 ? 5 : -2), q.art, hl(q), q.art === 'gross' ? 1 + i % 2 : 0); }
    for (const q of G.am) if (nah(q)) ladungBild(q.x, q.y, q.art, hl(q), q.art === 'gross' ? 1 : 0);
    for (const z of L.ziele) { if (!nah(z)) continue; if (S.getan[z.id] !== undefined) { const r = z.art === 'gross' ? 58 : 40, q = g.createRadialGradient(z.x, z.y, 4, z.x, z.y, r); q.addColorStop(0, 'rgba(10,9,8,.9)'); q.addColorStop(.5, 'rgba(14,12,10,.55)'); q.addColorStop(1, 'rgba(14,12,10,0)'); g.fillStyle = q; g.beginPath(); g.arc(z.x, z.y, r, 0, 7); g.fill(); g.fillStyle = '#060505'; g.beginPath(); for (let i = 0; i < 11; i++) { const w = i * .571, R = (z.art === 'gross' ? 19 : 11) * (i % 2 ? .7 : 1.1); g.lineTo(z.x + Math.cos(w) * R, z.y - 8 + Math.sin(w) * R * .8); } g.fill(); } else { const n = G.teile[z.id] || 0, p = z.am || [0, -10]; if (n) ladungBild(z.x + p[0], z.y + p[1], z.art, hl(z), z.n > 1 && n < z.n ? 1 : 0); if (z.n > 1 && n >= z.n) { g.strokeStyle = '#0f0e0d'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(z.x + p[0], z.y + p[1] - 13); g.lineTo(z.x + p[0], z.y + p[1] + 13); g.stroke(); } } }
    if (G.zu) { const z = ladZiel(S, G.zu.id), p = z.am || [0, -10], s = Math.sin(S.t * 40) * 1.5; g.strokeStyle = 'rgba(214,150,80,.75)'; g.lineWidth = 1.6; g.setLineDash([6, 6]); g.beginPath(); g.arc(z.x, z.y, z.reich || L.reich, 0, 7); g.stroke(); g.setLineDash([]); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(z.x + p[0] + 10, z.y + p[1] - 8, 3.4 + s, 0, 7); g.fill(); if (Math.random() < .5) A.teile.push({ a: 'rauch', x: z.x + p[0] + 10, y: z.y + p[1] - 10, vx: 6, vy: -22, r: 3, w: 12, t: 0, d: 1.2, l: .7 }); } }
  if (S.eb) { S.D.sand.eimer.forEach(([x, y]) => { if (nah({ x, y })) for (const [u, v] of [[-9, 3], [0, -4], [9, 4]]) eimerBild(x + u, y + v, hl({ x, y }), 1); }); for (const b of S.eb.l) { if (!nah(b)) continue; if (b.aus && !b.durch) { g.fillStyle = 'rgba(12,11,10,.7)'; g.beginPath(); g.ellipse(b.x, b.y, 15, 11, 0, 0, 7); g.fill(); g.fillStyle = TON('#b79d68', hl(b)); g.beginPath(); g.ellipse(b.x, b.y, 12, 8.6, 0, 0, 7); g.fill(); continue; } if (b.aus) continue; const u = Math.min(1, b.t / S.D.sand.brenn), r = 20 + 16 * u + Math.sin(S.t * 31 + b.i) * 4, q = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 1.9); q.addColorStop(0, 'rgba(255,255,246,1)'); q.addColorStop(.25, 'rgba(246,244,214,.8)'); q.addColorStop(1, 'rgba(214,196,130,0)'); g.fillStyle = q; g.beginPath(); g.arc(b.x, b.y, r * 1.9, 0, 7); g.fill(); for (let i = 0; i < 2; i++) { const w = Math.random() * 6.283, v = 60 + Math.random() * 110; A.teile.push({ a: 'feuer', x: b.x, y: b.y, w, g: .25, t: 0, d: .18 + Math.random() * .2, vx: Math.cos(w) * v, vy: Math.sin(w) * v }); } } }
}
/* Ringe, wo es mit dem Gerät etwas zu tun gibt */
/* Der Wasserstrahl, solange er den Schlauch hält */
function strahlBild(S) { const q = S.tut && (S.D.arbeit || []).find(a => a.id === S.tut && a.strahl); if (!q) return; const h = S.held, [x, y] = q.strahl, n = 14; g.save(); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const u = i / n, v = (i + 1) / n, w = Math.sin(S.t * 30 + i) * 2 * u; g.strokeStyle = `rgba(206,218,220,${.75 - u * .4})`; g.lineWidth = 3 + u * 9; g.beginPath(); g.moveTo(misch(h.x, x, u) + w, misch(h.y, y, u)); g.lineTo(misch(h.x, x, v) + w, misch(h.y, y, v)); g.stroke(); } g.restore(); for (let i = 0; i < 2; i++) A.teile.push({ a: 'rauch', x: x + (Math.random() - .5) * 40, y: y + (Math.random() - .5) * 30, t: 0, d: .8, r: 5, w: 22, l: .55, vx: (Math.random() - .5) * 40, vy: -30 }); }
function geraetRinge(S) {
  const h = S.held, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3), l = [], G = S.gt, L = S.D.ladung, t = h.traegt; if (G && !G.zu) { if (t?.lad) for (const z of L.ziele) { if (S.getan[z.id] === undefined && z.art === t.lad && (G.teile[z.id] || 0) < z.n && offen_(S, z)) l.push([z.x, z.y, 'an_' + z.id]); } else { for (const k of L.kisten) if ((G.n[k.id] || 0) < k.n && offen_(S, k)) l.push([k.x, k.y, 'ki_' + k.id]); for (const m of G.am) l.push([m.x, m.y, 'am']); for (const z of L.ziele) if (S.getan[z.id] === undefined && ((G.teile[z.id] || 0) >= z.n || z.klopf && !S.w['klopf_' + z.id] && !G.teile[z.id] && offen_(S, z))) l.push([z.x, z.y, (G.teile[z.id] || 0) >= z.n ? 'zu_' + z.id : 'kl_' + z.id]); } }
  if (S.eb) { if (t?.sand) { for (const b of S.eb.l) if (!b.aus) l.push([b.x, b.y, 'sand' + b.i]); } else if (!t) S.D.sand.eimer.forEach(([x, y], i) => l.push([x, y, 'eimer' + i])); }
  for (const [x, y, id] of l) { if (Math.hypot(x - h.x, y - h.y) > 340) continue; const an = q?.id === id, u = (S.werk[id] || 0) / (q?.dauer || 1); g.strokeStyle = `rgba(236,228,207,${an ? .55 + P * .4 : .25 + P * .25})`; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.arc(x, y, 19 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (an && u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(x, y, 24, -1.57, -1.57 + 6.283 * u); g.stroke(); } }
}
/* Über dem Bild: die Sekunden am Zünder, wie viele Brandbomben noch brennen, wie misstrauisch die Leute sind */
function geraetZeichen(S) {
  const Z = S.gt?.zu; if (Z) { const z = ladZiel(S, Z.id), [x, y] = schirm(z.x, z.y - 34), n = String(Math.max(0, Math.ceil(Z.t))), X = klemm(x, 30, 450), Y = klemm(y, oben() + 130, unten() - 120), s = 34 * (1 + .25 * (1 - (Math.ceil(Z.t) - Z.t))); W2.schreib(n, X + 2, Y + 2, s, 'jost', INK_, 'center', 800); W2.schreib(n, X, Y, s, 'jost', Z.t < 4 ? '#d9674a' : '#f0e2bd', 'center', 800); const d = Math.hypot(z.x - S.held.x, z.y - S.held.y); if (d < (z.reich || S.D.ladung.reich)) W2.schreib('Weg hier!', X, Y + 24, 17, 'jost', '#d9674a', 'center', 800); }
  if (S.D.ruf && S.arg > .03) { const o = oben(), w = 108, x = 466 - w; W2.schreib(S.D.ruf.name || 'Misstrauen', 466, o + 74, 13, 'jost', '#b8a888', 'right'); g.fillStyle = 'rgba(236,228,207,.2)'; g.fillRect(x, o + 80, w, 7); g.fillStyle = S.arg > .7 ? '#d9674a' : '#d9b878'; g.fillRect(x, o + 80, w * S.arg, 7); }
}
Object.assign(TONFX, {
  eisen: (S, f) => { klang(S, 'k2_stein', f.x, f.y, { r: .6, v: .9, weit: 700 }); klang(S, 'k2_schritt', f.x, f.y, { r: .5, weit: 500 }); }, blech: (S, f) => { klang(S, 'k2_stein', f.x, f.y, { r: 1.7, v: 1, weit: 900 }); klang(S, 'k2_stein', f.x, f.y, { r: 1.2, v: .7, weit: 900, dl: .09 }); }, lunte40: (S, f) => klang(S, 'k2_schnitt', f.x, f.y, { r: 1.6, v: 1, weit: 900, laut: 1 }), zuender: (S, f) => snd('k2_knack', { v: f.n < 4 ? .55 : .3, r: f.n < 4 ? 2.6 : 2 }),
  loescht: (S, f) => klang(S, 'k2_kriech', f.x, f.y, { r: .6, v: 1.2, weit: 600 }), stab: (S, f) => { klang(S, 'k2_stein', f.x, f.y, { r: 1.3, v: .9, weit: 900 }); klang(S, 'k2_schnitt', f.x, f.y, { r: .5, v: .8, weit: 900, dl: .12 }); }, ruf: () => snd('k2_kriech', { v: .4, r: 1.8 }),
});
/* ===== ZU FUSS: Bilder zu Treptow 1934 =====
   Wiese und Beete, Hecken, Lauben, Wäsche auf der Leine, Lattenverschläge auf dem Trockenboden, ein schwarzer Wagen, Straßenbäume im Laub. */
function zeichneGaerten(k, D, { R, INK, voll, linie, flaeche, rund }) {
  for (const [a, b, c, d] of D.wiese || []) { voll(a, b, c, d, D.oliv ? 'rgba(150,134,86,.62)' : 'rgba(94,108,62,.62)'); for (let i = 0; i < (c - a) * (d - b) / 150; i++) { const x = a + R() * (c - a), y = b + 4 + R() * (d - b - 4), l = 3 + R() * 5; linie(k, x, y, x + (R() - .5) * 4, y - l, 1.3, 'gleich', (D.oliv ? ['rgba(84,74,40,.7)', 'rgba(206,190,134,.75)', 'rgba(132,126,70,.75)'] : ['rgba(44,54,28,.8)', 'rgba(146,156,96,.75)', 'rgba(112,124,70,.8)'])[R() * 3 | 0]); } }
  for (const q of D.kiesbett || []) kiesBett(k, q, { R, INK, voll, linie, flaeche, rund }); if (D.seide) seideBild(k, D, { R, INK }); for (const q of D.stoppel || []) stoppelBild(k, q, { R, voll, linie });
  for (const [a, b, c, d, art] of D.beete || []) { voll(a - 2, b - 2, c + 2, d + 2, INK); voll(a, b, c, d, '#5a4531'); const q = c - a > d - b, n = Math.max(1, Math.round((q ? d - b : c - a) / 13)); for (let i = 0; i < n; i++) { const m = (i + .5) / n; for (let t = 7; t < (q ? c - a : d - b) - 4; t += art === 'kohl' ? 14 : 9) { const x = q ? a + t : a + (c - a) * m, y = q ? b + (d - b) * m : b + t;
    if (art === 'kohl') { flaeche(k, rund(x, y, 5.6, 5.6, 9), INK); flaeche(k, rund(x, y, 4.6, 4.6, 9), '#75875a'); flaeche(k, rund(x - .6, y - .6, 2.2, 2.2, 7), '#a3b184'); } else if (art === 'stangen') { linie(k, x, y + 4, x + 1, y - 6, 2, 'gleich', INK); flaeche(k, rund(x + R() * 3, y - 1, 4, 3.4, 7), R() < .5 ? '#55673c' : '#6c7f4b'); } else { flaeche(k, rund(x, y, 3.4, 3, 7), '#4f5f38'); flaeche(k, rund(x + (R() - .5) * 2, y - 1, 2, 2, 6), ['#b1533a', '#c9a452', '#cfc6b0', '#8d4a52'][R() * 4 | 0]); } } } }
}
const LAUBKR = [];
/* i ab 10: Ölbaum, graugrün mit silbernen Blattunterseiten */
function laubkrone(i) { return LAUBKR[i] ??= (() => { const o = i > 9, c = W2.leinwand(200, 200), k = W2.stift(c), R = wuerfler(341 + i * 17), blob = (x, y, r, f) => { k.beginPath(); for (let w = 0; w < 6.28; w += .45) k.lineTo(x + Math.cos(w) * r * (.88 + R() * .24), y + Math.sin(w) * r * (.88 + R() * .24)); k.closePath(); k.fillStyle = f; k.fill(); }; for (const [f, s, dy] of [['#10140c', 1.09, 3], [o ? '#4a5344' : '#36452a', 1, 0]]) for (let q = 0; q < 11; q++) { const w = q / 11 * 6.28 + i; blob(100 + Math.cos(w) * 52, 100 + dy + Math.sin(w) * 50, 30 * s, f); } blob(100, 100, 58, o ? '#4a5344' : '#36452a'); for (let q = 0; q < 34; q++) { const w = R() * 6.28, e = Math.sqrt(R()) * 66, x = 100 + Math.cos(w) * e, y = 100 + Math.sin(w) * e, r = 9 + R() * 11; blob(x + 1.6, y + 2.4, r + 1, 'rgba(22,28,16,.5)'); blob(x, y, r, (o ? ['#687159', '#747c64', '#5c654f'] : ['#4c5e38', '#566a3f', '#435531'])[R() * 3 | 0]); } for (let q = 0; q < 150; q++) { const w = R() * 6.28, e = Math.sqrt(R()) * 74, x = 100 + Math.cos(w) * e, y = 100 + Math.sin(w) * e, h = (x + y) / 200 + R() * .35, a = R() * 6.28, l = 2.4 + R() * 2.6; k.lineWidth = 2.2; k.lineCap = 'round'; k.strokeStyle = h < 1.02 ? (o ? ['#a3a88c', '#8f967a', '#b7ba9f'] : ['#7c8f57', '#6c8049', '#8d9c63'])[R() * 3 | 0] : ['#2a3520', '#34422a'][R() * 2 | 0]; k.beginPath(); k.moveTo(x, y); k.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); k.stroke(); } return c; })(); }
Object.assign(KASTEN, {
  hecke(k, [a, b, c, d], { R, INK, voll, flaeche, rund }) { voll(a - 1, b - 1, c + 1, d + 1, INK); const q = c - a > d - b, l = q ? c - a : d - b; for (let t = 4; t < l; t += 6.5) { const x = q ? a + t : (a + c) / 2 + (R() - .5) * 3, y = q ? (b + d) / 2 + (R() - .5) * 3 : b + t; flaeche(k, rund(x, y, 7, 7, 8), '#1c2415'); flaeche(k, rund(x - .4, y - .6, 5.8, 5.8, 8), R() < .5 ? '#46572f' : '#3d4d2b'); flaeche(k, rund(x - 1.6, y - 2, 2.4, 2.2, 7), '#788b52'); } },
  laube(k, [a, b, c, d], { R, INK, voll, linie, rand, strich }) { const m = (b + d) / 2; voll(a, b, c, m, '#5d564b'); voll(a, m, c, d, '#4b453d'); for (let x = a + 17; x < c; x += 17) linie(k, x, b, x + (R() - .5) * 2, d, 1.4, 'gleich', 'rgba(16,14,12,.8)'); linie(k, a, m, c, m, 5, 'gleich', INK); linie(k, a, m - 1.4, c, m - 1.4, 1.6, 'gleich', '#8f8671'); for (let i = 0; i < 5; i++) { const x = a + 6 + R() * (c - a - 22), y = b + 5 + R() * (d - b - 14); voll(x, y, x + 12, y + 7, 'rgba(20,17,14,.45)'); } rand(a, b, c, d, 3.2); voll((a + c) / 2 - 12, d - 2, (a + c) / 2 + 12, d + 5, INK); voll((a + c) / 2 - 10, d - 1, (a + c) / 2 + 10, d + 3.4, '#8d4b34'); },
  waesche(k, [a, b, c, d], { R, INK, voll, linie }) { const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2, l = q ? c - a : d - b, von = q ? a : b; q ? linie(k, a - 16, m, c + 16, m, 1.6, 'gleich', INK) : linie(k, m, b - 16, m, d + 16, 1.6, 'gleich', INK); for (let t = 0; t < l - 6;) { const w = Math.min(l - t, 26 + R() * 34), f = ['#e6dfca', '#ddd5bf', '#c9cbbf', '#d8c9b4', '#aebcbd'][R() * 5 | 0], h = 5 + R() * 1.6; const kasten_ = (s, e, u, v, g_) => q ? voll(s, m + u, e, m + v, g_) : voll(m + u, s, m + v, e, g_); kasten_(von + t, von + t + w - 3, -h - 1, h + 1, INK); kasten_(von + t + 1, von + t + w - 4, -h, h, f); for (let s = 5; s < w - 5; s += 7) kasten_(von + t + s, von + t + s + 1.2, -h + 1, h - 1, 'rgba(60,52,40,.42)'); kasten_(von + t + 1, von + t + w - 4, -.8, .8, 'rgba(40,34,26,.6)'); t += w; } },
  verschlag(k, [a, b, c, d], { R, INK, voll, linie, rand }) { voll(a, b, c, d, '#1b1713'); for (let i = 0; i < (c - a) * (d - b) / 1500; i++) { const x = a + 8 + R() * (c - a - 34), y = b + 8 + R() * (d - b - 30), w = 14 + R() * 12, h = 10 + R() * 10; voll(x, y, x + w, y + h, INK); voll(x + 1.2, y + 1.2, x + w - 1.2, y + h - 1.2, ['#5b4632', '#6b5b45', '#4a4a44', '#7a5a40'][R() * 4 | 0]); } for (let x = a + 5; x < c; x += 10) linie(k, x, b, x, d, 3, 'gleich', 'rgba(126,104,74,.9)'); rand(a, b, c, d, 3); linie(k, a, b + 3, c, b + 3, 3, 'gleich', '#8a7250'); linie(k, a, d - 3, c, d - 3, 3, 'gleich', '#8a7250'); },
  wtuer(k, [a, b, c, d], { INK, voll }) { voll(a - 3, b - 1, c + 3, d + 1, INK); voll(a - 1, b, c + 1, d, '#6b4a31'); const q = c - a > d - b; q ? (voll(a + 2, b - 3, c - 2, b, '#8a6443'), voll(c - 7, b - 4, c - 4, b - 1, '#c9a35a')) : (voll(a - 3, b + 2, a, d - 2, '#8a6443'), voll(a - 5, d - 9, a - 2, d - 6, '#c9a35a')); },
  btuer(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 2, b, c + 2, d, INK); voll(a, b + 2, c, d - 2, '#5d5f5c'); for (const y of [b + 12, d - 12]) linie(k, a, y, c, y, 3, 'gleich', '#2a2b29'); voll(a - 4, (b + d) / 2 - 3, a + 3, (b + d) / 2 + 3, '#c9a35a'); voll(c - 3, (b + d) / 2 - 3, c + 4, (b + d) / 2 + 3, '#c9a35a'); },
  stamm(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 7, r + 7, 12), 'rgba(30,24,16,.6)'); flaeche(k, rund(x, y, r + 1, r + 1, 9), INK); flaeche(k, rund(x, y, r - 1, r - 1, 9), '#6d5a42'); },
  stuhl(k, [a, b, c, d], { INK, voll }) { voll(a, b, c, d, INK); voll(a + 1.4, b + 1.4, c - 1.4, d - 1.4, '#8a6d49'); voll(a, d - 4, c, d, INK); },
  auto34(k, [a, b, c, d], { INK, voll, linie, flaeche, rund, strich }) { const y = (b + d) / 2; for (const x of [a + 17, c - 21]) for (const q of [b - 2, d - 5]) { flaeche(k, rund(x, q + 3.5, 11, 5, 10), INK); } const form = s => [[a + 2 - s, y - 15], [a + 8, b + 4 - s], [a + 30, b + 1 - s], [c - 40, b + 1 - s], [c - 12, b + 7 - s], [c + s, y - 8], [c + s, y + 8], [c - 12, d - 7 + s], [c - 40, d - 1 + s], [a + 30, d - 1 + s], [a + 8, d - 4 + s], [a + 2 - s, y + 15]]; flaeche(k, form(1.6), INK); flaeche(k, form(-.6), '#25272b'); voll(a + 14, b + 6, c - 44, d - 6, '#2f3237'); voll(a + 16, b + 7.5, c - 47, b + 10, '#5a6068'); voll(c - 46, b + 7, c - 39, d - 7, '#8b979c'); voll(a + 9, b + 9, a + 14, d - 9, '#6d777c'); for (const q of [b + 3.4, d - 6]) voll(a + 24, q, c - 52, q + 2.6, '#7d888d'); for (let x = c - 34; x < c - 12; x += 5) linie(k, x, b + 12, x, d - 12, 1, 'gleich', '#0d0e10'); linie(k, c - 38, y, c - 3, y, 1.8, 'gleich', '#6a7078'); for (const q of [y - 14, y + 14]) { flaeche(k, rund(c - 6, q, 4.6, 4.6, 9), INK); flaeche(k, rund(c - 5.4, q, 3.2, 3.2, 8), '#d8d0b4'); } flaeche(k, rund(a + 1, y, 4, 10, 10), INK); flaeche(k, rund(a + .6, y, 2, 6, 9), '#4a4d52'); },
});
/* ===== ZU FUSS: Bilder vom Minenfeld, Welikije Luki, Februar 1942 =====
   Was unter dem Schnee liegt, sieht man nur als Klang: Ringe, die sich ausbreiten. Dazu der rote Faden, die Fähnchen, die zwölf Menschen und quer gelegte Kiefern. Regeln in 09-minen.js
   Ein Kasten der PMD-6 war rund zwanzig Zentimeter lang; hier ist er größer gezeichnet, damit man ihn auf dem Handy erkennt. */
const last42_ = f => (k, c, INK) => f(k, c, INK, (l, b, s) => { k.strokeStyle = s; k.lineWidth = b; k.lineCap = 'round'; k.beginPath(); l.forEach(p => k.lineTo(...p)); k.stroke(); }, (x, y, a, b, s) => { k.fillStyle = s; k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fill(); });
Object.assign(TRACHT, {
  /* Hannes trägt ein Bettlaken über dem Mantel, Kreidler den Pullover, der im Lauf der Nacht zum Faden wird */
  held42w: { mantel: '#c4c8c2', arm: '#b7bbb4', hose: '#50554b', kopf: '#59604f', haut: '#b79a7c', tuch: '#8d8471', helmform: 'wickel' },
  kreidler42: { mantel: '#bfc3bd', arm: '#97341f', hose: '#4b5046', kopf: '#d0ccbd', haut: '#b2947a', schal: '#97341f' }, kreidler42b: { mantel: '#bfc3bd', arm: '#cfcabb', hose: '#4b5046', kopf: '#d0ccbd', haut: '#b2947a', schal: '#97341f' },
  mohr42: { mantel: '#5e6355', arm: '#686d5d', hose: '#474b41', kopf: '#575b4e', tuch: '#6d6857', haut: '#b2947a', helmform: 'wickel' },
  /* Die Leute aus dem Dorf */
  walja42: { mantel: '#6b5a48', arm: '#776553', hose: '#463c33', kopf: '#a34a36', falte: '#6f2e22', haut: '#cbab8e', helmform: 'tuch', klein: 1 },
  baba42: { mantel: '#2f2d2e', arm: '#3a3738', hose: '#262425', kopf: '#4b4643', falte: '#2f2c2a', haut: '#b2947a', helmform: 'tuch', extra: last42_((k, c, INK, l) => { l([[4, 9], [19, 12]], 4, INK); l([[4, 9], [19, 12]], 2, c('#7a5a38')); }) },
  greis42: { mantel: '#5b4a38', arm: '#66543f', hose: '#3d3429', kopf: '#4a3d30', innen: '#9a8a6c', haut: '#b2947a', helmform: 'uschanka' },
  korb42: { mantel: '#4d5a62', arm: '#59666e', hose: '#333b40', kopf: '#8e8878', falte: '#5d584d', haut: '#c3a58a', helmform: 'tuch', extra: last42_((k, c, INK, l, o) => { o(9, 9, 7.4, 6, INK); o(9, 9, 6, 4.6, c('#9a7743')); o(9, 9, 4, 3, '#2a2118'); o(9.6, 9, 3, 2.2, c('#cfc6b0')); o(12, 9, 1.2, 1.2, c('#a5361f')); }) },
  samowar42: { mantel: '#4f473c', arm: '#5a5145', hose: '#383229', kopf: '#6b5a45', innen: '#b0a283', haut: '#b2947a', helmform: 'uschanka', extra: last42_((k, c, INK, l, o) => { o(11, 0, 7, 7.6, INK); o(11, 0, 5.6, 6.2, c('#b0863d')); o(10, -1.4, 2.4, 2.4, c('#e6c67e')); l([[16, 0], [19.4, 0]], 2, INK); }) },
  dorf42a: { mantel: '#5f4f4a', arm: '#6a5953', hose: '#3b322f', kopf: '#a39a84', falte: '#6f6857', haut: '#c3a58a', helmform: 'tuch' }, dorf42b: { mantel: '#3f4a45', arm: '#4a5650', hose: '#2c3430', kopf: '#6f6a78', falte: '#494555', haut: '#b99a80', helmform: 'tuch' }, dorf42c: { mantel: '#6a5f49', arm: '#756a53', hose: '#433c2e', kopf: '#59544a', falte: '#39352e', haut: '#c3a58a', helmform: 'tuch', extra: last42_((k, c, INK, l, o) => { o(-9, 2, 6.6, 7.4, INK); o(-9, 2, 5.2, 6, c('#8f866e')); l([[-12, -2], [-6, 5]], 1.2, '#4b4536'); }) },
  lehrerin42: { mantel: '#363c46', arm: '#424955', hose: '#282d35', kopf: '#9fa3a2', falte: '#6b6f6f', haut: '#c8aa8e', helmform: 'tuch' },
});
Object.assign(KASTEN, {
  /* Gefällte Kiefer quer über der Straße: Rinde, Aststummel, Schnee auf dem Rücken */
  stamm42(k, [a, b, c, d], { R, INK, linie, flaeche, rund }) {
    const y = (b + d) / 2, h = (d - b) / 2; k.save(); k.fillStyle = 'rgba(12,16,26,.5)'; k.fillRect(a + 3, y + h - 3, c - a, 9); k.restore(); linie(k, a, y, c, y, h * 2 + 3, 'gleich', INK); linie(k, a + 2, y, c - 2, y, h * 2 - 2, 'gleich', '#5d4a38'); for (let x = a + 12; x < c - 8; x += 15 + R() * 26) { const s = R() < .5 ? -1 : 1, l = 9 + R() * 13; linie(k, x, y + s * h * .7, x + 5 + R() * 7, y + s * (h + l), 5, 'gleich', INK); linie(k, x, y + s * h * .7, x + 4 + R() * 7, y + s * (h + l - 2), 2.6, 'gleich', '#5a4836'); }
    for (let x = a + 3; x < c - 6;) { const l = 18 + R() * 46; linie(k, x, y - 2.4, Math.min(c - 3, x + l), y - 2.4 + (R() - .5) * 2, h * .95, 'gleich', '#cfd6da'); x += l + 5 + R() * 9; } for (const x of [a, c]) if (x > 4 && x < 756) { flaeche(k, rund(x, y, h * .5 + 1.4, h + 1.4, 10), INK); flaeche(k, rund(x, y, h * .5, h, 10), '#a88a62'); flaeche(k, rund(x, y, h * .22, h * .5, 8), '#7d6345'); }
  },
  /* Der Lastwagen vom Dienstag: ausgebrannt, eine Achse fehlt, Schnee auf Haube und Rahmen. Nase nach oben */
  wrack42(k, [a, b, c, d], { R, INK, voll, linie, flaeche, rund }) {
    const x = (a + c) / 2, w = (c - a) / 2; k.fillStyle = 'rgba(10,12,16,.62)'; k.beginPath(); k.ellipse(x + 4, (b + d) / 2 + 4, w + 20, (d - b) / 2 + 16, 0, 0, 7); k.fill(); for (const [u, v] of [[-1, d - 26], [1, d - 26], [1, b + 26]]) { voll(x + u * w * .8 - 7, v - 15, x + u * w * .8 + 7, v + 15, INK); voll(x + u * w * .8 - 4, v - 12, x + u * w * .8 + 4, v + 12, '#2d2a28'); } flaeche(k, rund(a - 26, b + 40, 13, 13, 11), INK); flaeche(k, rund(a - 26, b + 40, 6, 6, 9), '#3a3634');
    voll(a + 8, b + 34, c - 8, d, INK); voll(a + 11, b + 37, c - 11, d - 3, '#3b322c'); for (let y = b + 46; y < d - 6; y += 13) linie(k, a + 12, y, c - 12, y + (R() - .5) * 5, 2, 'gleich', R() < .5 ? '#191614' : '#5c4335'); k.fillStyle = INK; k.beginPath(); for (const p of [[a + 15, b + 38], [a + 19, b - 4], [x + 3, b - 9], [c - 13, b + 6], [c - 14, b + 38]]) k.lineTo(...p); k.closePath(); k.fill(); k.fillStyle = '#4a3a30'; k.beginPath(); for (const p of [[a + 18, b + 35], [a + 22, b], [x + 2, b - 5], [c - 16, b + 8], [c - 17, b + 35]]) k.lineTo(...p); k.closePath(); k.fill();
    for (const [u, v, s, t] of [[a + 24, b + 5, 17, 7], [x + 4, b + 16, 13, 6], [a + 16, d - 40, 20, 6], [x + 2, d - 22, 24, 7]]) linie(k, u, v, u + s, v + 1, t, 'gleich', '#cdd4d9'); voll(a + 13, b + 40, c - 13, b + 56, '#141210'); linie(k, a + 15, b + 41, c - 15, b + 41, 2, 'gleich', '#6b5a4c');
  },
});
const MF_ = { faden: '#a8331c', holz: '#8f6f45' };
/* Unter den Figuren: Löcher, Kästen, der Faden, Fähnchen, Klangringe; dann die Leute */
function minenBild(S) {
  const M = S.mi, D = S.D.minen, h = S.held, t = S.t, nah = (x, y, r = 40) => Math.abs(x - A.k.x) < 270 + r && Math.abs(y - A.k.y) < 520 + r, li = (x, y, u, v, b, f) => { g.strokeStyle = f; g.lineWidth = b; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); }; g.lineCap = g.lineJoin = 'round';
  /* Der Haselstrauch am Ende */
  { const [x, y] = [384, 508]; if (nah(x, y, 60)) { const l = klemm(hell(S, x, y, 20) * 1.2 + .12, 0, 1); for (let i = 0; i < 11; i++) { const a = -1.57 + (i - 5) * .33, r = 26 + (i * 7 % 5) * 4; li(x, y, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .9, 3.6, '#0f0e0d'); li(x, y, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .9, 1.7, TON('#6d5338', l)); } } }
  for (const q of M.q) { if (!nah(q.x, q.y)) continue; const l = klemm(hell(S, q.x, q.y, 14) * 1.25 + .2, 0, 1), w = q.x * .7 + q.y * .3;
    if (q.raus) { g.fillStyle = '#0e1013'; g.beginPath(); g.ellipse(q.x, q.y, 9, 6, w, 0, 7); g.fill(); g.strokeStyle = TON('#cfd6da', l); g.lineWidth = 2.4; g.beginPath(); g.ellipse(q.x, q.y, 11, 8, w, .4, 3.4); g.stroke(); continue; } if (q.weg || !q.n && !q.f) continue;
    if (q.a === 's') { g.fillStyle = 'rgba(24,28,36,.55)'; g.beginPath(); g.arc(q.x, q.y, 2.6, 0, 7); g.fill(); continue; } if (q.a === 'e') { for (const a of [w, w + 1.6]) li(q.x - Math.cos(a) * 3.4, q.y - Math.sin(a) * 3.4, q.x + Math.cos(a) * 3.4, q.y + Math.sin(a) * 3.4, 1.3, 'rgba(24,28,36,.6)'); continue; } if (q.a === 'h') { g.strokeStyle = 'rgba(120,160,190,.5)'; g.lineWidth = 1.4; g.setLineDash([2, 5]); g.beginPath(); g.arc(q.x, q.y, 17, 0, 7); g.stroke(); g.setLineDash([]); continue; }
    if (!q.f) { g.strokeStyle = `rgba(226,170,92,${.34 + .16 * Math.sin(t * 2.4 + w)})`; g.lineWidth = 1.5; g.setLineDash([4, 5]); g.beginPath(); g.arc(q.x, q.y, q.a === 'g' ? 30 : 20, 0, 7); g.stroke(); g.setLineDash([]); }
    const [b, r] = q.a === 'g' ? [15, 11] : [8, 4.6]; g.save(); g.translate(q.x, q.y); g.rotate(q.a === 'g' ? .12 : w); g.fillStyle = 'rgba(236,241,244,.5)'; g.fillRect(-b - 3, -r - 3, b * 2 + 6, r * 2 + 6); g.fillStyle = '#0f0e0d'; g.fillRect(-b - 1.3, -r - 1.3, b * 2 + 2.6, r * 2 + 2.6); g.fillStyle = TON(MF_.holz, l); g.fillRect(-b, -r, b * 2, r * 2); g.fillStyle = 'rgba(20,14,8,.6)'; g.fillRect(-b, -.6, b * 2, 1.2); if (q.a === 'g') { g.fillRect(-.6, -r, 1.2, r * 2); } g.restore();
    if (q.f) { li(q.x + 2, q.y + 2, q.x + 6, q.y - 25, 3.4, '#0f0e0d'); li(q.x + 2, q.y + 2, q.x + 6, q.y - 25, 1.6, TON('#a48a62', l)); const u = Math.sin(t * 3 + w) * 2; g.fillStyle = '#0f0e0d'; g.beginPath(); for (const p of [[q.x + 5, q.y - 27], [q.x + 21, q.y - 22 + u], [q.x + 4, q.y - 13]]) g.lineTo(...p); g.closePath(); g.fill(); g.fillStyle = TON('#c5422a', Math.max(.55, l)); g.beginPath(); for (const p of [[q.x + 6.4, q.y - 24.4], [q.x + 17.4, q.y - 21.6 + u], [q.x + 5.8, q.y - 16]]) g.lineTo(...p); g.closePath(); g.fill(); } }
  /* Der Faden: genau seine Spur */
  const F = M.faden; if (F.length > 1) { const P = [...F, ...(M.fertig ? [[384, 510]] : [[h.x, h.y]])], zug = () => { g.beginPath(); let an = 0; for (let i = 1; i < P.length; i++) { const [x, y] = P[i - 1], [u, v] = P[i]; if (!nah((x + u) / 2, (y + v) / 2, 30)) { an = 0; continue; } if (!an) { g.moveTo(x, y); an = 1; } g.quadraticCurveTo(x, y, (x + u) / 2, (y + v) / 2); if (i === P.length - 1) g.lineTo(u, v); } g.stroke(); }; g.strokeStyle = 'rgba(16,12,14,.42)'; g.lineWidth = 4.4; g.save(); g.translate(1.6, 2); zug(); g.restore(); g.strokeStyle = MF_.faden; g.lineWidth = 2.6; zug(); g.strokeStyle = 'rgba(236,150,120,.5)'; g.lineWidth = .9; zug(); }
  /* Klang: die Welle vom Stock, dann die Antworten */
  if (M.welle) { const u = M.welle.t / .6; g.strokeStyle = `rgba(222,232,240,${.34 * (1 - u)})`; g.lineWidth = 1.6; g.beginPath(); g.arc(M.welle.x, M.welle.y, 10 + (M.welle.r - 10) * u, 0, 7); g.stroke(); }
  for (const e of M.echo) if (e.t > 0) {
    if (!e.nah) { const u = e.t / 1.3, hohl = 'kgh'.includes(e.a); if (u > 1) continue; g.strokeStyle = `rgba(200,206,206,${(hohl ? .5 : .22) * (1 - u)})`; g.lineWidth = hohl ? 7 : 4; g.beginPath(); g.arc(e.x, e.y, hohl ? 10 + u * 22 : 5 + u * 6, 0, 7); g.stroke(); continue; }
    if (e.a === 's') { const u = e.t / .5; if (u < 1) { g.fillStyle = `rgba(150,156,160,${.7 * (1 - u)})`; g.beginPath(); g.arc(e.x, e.y, 5 + u * 3, 0, 7); g.fill(); } } else if (e.a === 'e') { const u = e.t / .55; if (u < 1) for (let i = 0; i < 6; i++) { const a = i * 1.047 + .4, r = 5 + u * 13; li(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r, e.x + Math.cos(a) * (r + 6), e.y + Math.sin(a) * (r + 6), 1.8, `rgba(236,244,250,${.9 * (1 - u)})`); } }
    else { const gr = e.a === 'g', eis = e.a === 'h', T = gr ? 3 : eis ? 1.3 : 2.4, R = gr ? 74 : eis ? 30 : 44; if (eis) g.setLineDash([4, 7]); for (let i = 0; i < (gr ? 4 : 3); i++) { const u = (e.t - i * (eis ? .12 : .3)) / (T * .78); if (u <= 0 || u >= 1) continue; g.strokeStyle = eis ? `rgba(150,196,226,${.85 * (1 - u)})` : `rgba(240,184,96,${.95 * (1 - u)})`; g.lineWidth = (gr ? 5 : eis ? 1.8 : 3.6) * (1 - u * .6); g.beginPath(); g.arc(e.x, e.y, 6 + (R - 6) * Math.sqrt(u), 0, 7); g.stroke(); } g.setLineDash([]); } }
  /* Der Stab beim Klopfen */
  if (M.kt > .34) { const c = Math.cos(h.a), s = Math.sin(h.a), u = (M.kt - .34) / .36; li(h.x + c * 5 - s * 6, h.y + s * 5 + c * 6, h.x + c * (15 + u * 4), h.y + s * (15 + u * 4), 4, '#0f0e0d'); li(h.x + c * 5 - s * 6, h.y + s * 5 + c * 6, h.x + c * (15 + u * 4), h.y + s * (15 + u * 4), 2, '#d9bf8a'); }
  const T = arbeitHier(S); if (T && T.id.startsWith('mi_')) { const P = .5 + .5 * Math.sin(t * 4); g.strokeStyle = `rgba(255,240,205,${.4 + P * .45})`; g.lineWidth = 1.8; g.beginPath(); g.arc(T.x, T.y, 14 + P * 2, 0, 7); g.stroke(); if (S.werk[T.id]) { g.strokeStyle = '#e8c27c'; g.lineWidth = 3.6; g.beginPath(); g.arc(T.x, T.y, 23, -1.57, -1.57 + 6.283 * S.werk[T.id] / T.dauer); g.stroke(); } }
  for (const m of mzLeute(S)) if (!m.fort && nah(m.x, m.y)) figur(S, m);
}
/* Anzeige: Fähnchen und Uhr, später nur noch, wie viele hinter ihm gehen */
function minenOben(S) {
  const M = S.mi, o = oben(), L = mzLeute(S).filter(m => !m.gewehr); if (M.zug === 2) { const n = L.filter(m => !m.fort).length; W2.schreib('Hinter dir', 14, o + 94, 14.5, 'jost', '#b8a888', 'left', 800); W2.schreib(String(n), 14 + (W2.schrift(14.5, 'jost', 800), g.measureText('Hinter dir').width) + 9, o + 95, 19, 'jost', n < 12 ? '#d9674a' : '#d9b878', 'left', 800); }
  if (M.zug === 2 || S.w.faden_) { const x0 = M.zug === 2 ? 142 : 14; for (let i = 0; i < M.fahnen; i++) { const x = x0 + 4 + i * 13, y = o + 94; g.strokeStyle = '#b8a888'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 14); g.stroke(); g.fillStyle = '#c5422a'; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 8, y - 10.6); g.lineTo(x, y - 7); g.fill(); } if (!M.fahnen) W2.schreib('keine Fähnchen mehr', x0, o + 94, 13.5, 'jost', '#d9674a', 'left', 800); }
  if (!M.ohneuhr) { const m = Math.floor(M.uhr), t = `${m / 60 | 0}.${String(m % 60).padStart(2, '0')} Uhr`; W2.schreib(t, 466, o + 95, 19, 'jost', m >= 385 ? '#d9674a' : '#d9b878', 'right', 800); }
}
Object.assign(KLANG, {
  /* Der Stab auf gefrorenem Boden */
  k2_stab42: [3, .16, { b: 'sfx', g: .36, n: 2, gap: .1 }, (R, v) => { const f = tief(R, .5), h = 640 + v * 60; return t => (f() * 1.5 + Math.sin(6.283 * h * t) * .8) * Math.exp(-t * 58); }],
  /* Ein Kästchen: Luft unter einem dünnen Deckel */
  k2_hohl42: [3, 1.15, { b: 'sfx', g: .5, n: 3, gap: .06, rv: .25 }, (R, v) => { const f = tief(R, .35), a = 174 + v * 9; return t => ((Math.sin(6.283 * a * t) + .55 * Math.sin(6.283 * a * 1.98 * t) * Math.exp(-t * 3) + .35 * Math.sin(6.283 * a * 3.16 * t) * Math.exp(-t * 7)) * Math.exp(-t * 4.4) + f() * Math.exp(-t * 60) * 1.6) * Math.min(1, t * 400); }],
  /* Die große: ein tiefes C, das lange stehen bleibt */
  k2_gross42: [1, 2.6, { b: 'sfx', g: .6, n: 1, rv: .4 }, R => { const f = tief(R, .2); return t => ((Math.sin(6.283 * 65.4 * t) + .7 * Math.sin(6.283 * 131 * t) * Math.exp(-t * .8) + .34 * Math.sin(6.283 * 196.6 * t) * Math.exp(-t * 1.8) + .2 * Math.sin(6.283 * 263 * t) * Math.exp(-t * 3)) * Math.exp(-t * 1.5) + f() * Math.exp(-t * 40) * 1.4) * Math.min(1, t * 200); }],
  k2_eis42: [2, .7, { b: 'sfx', g: .32, n: 2, gap: .1, rv: .3 }, (R, v) => { const a = 590 + v * 40; return t => (Math.sin(6.283 * a * t + 1.6 * Math.sin(6.283 * 31 * t) * Math.exp(-t * 5)) + .6 * Math.sin(6.283 * a * 1.83 * t) * Math.exp(-t * 6) + .4 * Math.sin(6.283 * a * 2.71 * t) * Math.exp(-t * 11)) * Math.exp(-t * 7.5) * Math.min(1, t * 500); }],
  k2_ping42: [3, .3, { b: 'sfx', g: .26, n: 3, gap: .04 }, (R, v) => { const a = 2900 + v * 420; return t => (Math.sin(6.283 * a * t) + .6 * Math.sin(6.283 * a * 1.62 * t)) * Math.exp(-t * 24); }],
  k2_dumpf42: [2, .18, { b: 'sfx', g: .4, n: 3, gap: .04 }, (R, v) => { const f = tief(R, .12); return t => (Math.sin(6.283 * (128 + v * 14) * t) + f() * 1.8) * Math.exp(-t * 42) * Math.min(1, t * 300); }],
  /* Jemand übt auf der Ziehharmonika, fünf Takte, dann klemmt eine Taste, dann fängt er von vorn an. Die Melodie ist für dieses Spiel erfunden */
  k2_harmonika: [1, 9, { b: 'sfx', g: .3, n: 1, loop: 1 }, R => {
    const Q = .375, M = [[69, 0, 1], [72, 1, 1], [76, 2, 1], [76, 3, 1.5], [74, 4.5, .5], [72, 5, 1], [71, 6, 1], [74, 7, 1], [77, 8, 1], [77, 9, 1.5], [76, 10.5, .5], [74, 11, 1], [72, 12, 1], [76, 13, 1], [81, 14, 1], [80, 15, .5], [82, 15.5, .4], [80, 16, .3], [82, 16.5, .3]], B = [[45, 57, 60], [45, 57, 60], [40, 56, 59], [40, 56, 62], [45, 57, 60]], f = n => 440 * 2 ** ((n - 69) / 12), z = tief(R, .4), zunge = (F, t, d) => { let v = 0; for (let i = 1; i < 6; i++) v += (Math.sin(6.283 * F * i * t) + .7 * Math.sin(6.283 * F * i * (1 + d) * t)) / i ** 1.25; return v; };
    return t => { const u = t / Q; let v = 0; for (const [n, a, d] of M) if (u >= a && u < a + d * .94) { const e = Math.min(1, (u - a) * 14) * Math.min(1, (a + d * .94 - u) * 16); v += zunge(f(n), t, .0045) * e * .3; } const b = Math.floor(u / 3), c = u - b * 3; if (B[b]) { const [p, q, r] = B[b]; if (c < .8) v += zunge(f(p), t, .003) * .3 * Math.min(1, c * 12) * Math.min(1, (.8 - c) * 12); else for (const s of [1, 2]) if (c >= s && c < s + .55) v += (zunge(f(q), t, .004) + zunge(f(r), t, .004)) * .12 * Math.min(1, (c - s) * 18) * Math.min(1, (s + .55 - c) * 18); } return v + (u < 17 ? z() * .06 : 0); };
  }],
});
Object.assign(TONFX, {
  klopf42: (S, f) => klang(S, 'k2_stab42', f.x, f.y, { rj: .08, weit: 500 }), echo42: (S, f) => klang(S, { k: 'k2_hohl42', g: 'k2_gross42', h: 'k2_eis42', e: 'k2_ping42', s: 'k2_dumpf42' }[f.a], f.x, f.y, { v: f.nah ? 1 : .3, weit: f.a === 'g' ? 420 : 240, rj: .03 }),
  tast42: (S, f) => { klang(S, 'k2_kriech', f.x, f.y, { r: 1.7, v: .6, weit: 200 }); klang(S, 'k2_hohl42', f.x, f.y, { r: 1.25, v: .4, weit: 200, dl: .08 }); }, fahne42: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: 1.4, v: .7, weit: 260 }), heraus42: (S, f) => { klang(S, 'k2_hohl42', f.x, f.y, { r: 1.5, v: .7, weit: 260 }); klang(S, 'k2_schritt', f.x, f.y, { r: 1.2, v: .5, weit: 260, dl: .2 }); }, klick42: () => snd('klack', { v: .9, r: .8 }),
});
/* ===== ZU FUSS: Bilder zu Guernica, 26. April 1937 =====
   Ziegeldächer, Marktstände, der Unterstand aus Sandsäcken, die Casa de Juntas mit der Eiche, dazu die Kinderreihe: Schatten der Bomben, Wände, die sich neigen, und die Zahlen des Lieds. Regeln dazu in 07-reihe.js */
const zopf_ = (k, c, INK, glied) => { for (const q of [-1, 1]) glied([[-1, 4.2 * q], [-6, 6.4 * q], [-10, 5.4 * q]], 2, '#4a3324'); }, rock37 = f => (k, c, INK, glied, oval) => { oval(-5, 0, 6.4, 9.6, f, 1.2); };
Object.assign(TRACHT, {
  itziar37: { mantel: '#33475a', arm: '#d8cfb8', hose: '#33475a', kopf: '#2a201a', haut: '#c4a284', kragen: '#d8cfb8', extra(k, c, INK, glied, oval) { oval(-5.4, 0, 6.8, 10, '#33475a', 1.2); oval(-4.6, 0, 3.2, 3.2, '#2a201a', 1); } },
  kind370: { mantel: '#6f7f8c', arm: '#7b8b98', hose: '#4c463d', kopf: '#4a3424', haut: '#caa98b', klein: 1 }, kind371: { mantel: '#a4513e', arm: '#b05d49', hose: '#5a4032', kopf: '#3a2a20', haut: '#caa98b', klein: 1, extra: zopf_ }, kind372: { mantel: '#7f8a5c', arm: '#8b9668', hose: '#4c463d', kopf: '#2f3338', baske: 1, haut: '#caa98b', klein: 1 },
  kind373: { mantel: '#c0a063', arm: '#caab70', hose: '#5a4a34', kopf: '#6b4a2f', haut: '#caa98b', klein: 1, extra: zopf_ }, kind374: { mantel: '#5b4f6b', arm: '#675b78', hose: '#3f3a44', kopf: '#5a3c26', haut: '#caa98b', klein: 1 },
  frau37: { mantel: '#4a4038', arm: '#564b42', hose: '#4a4038', kopf: '#8f8470', haut: '#c0a083', extra: rock37('#4a4038') }, frau37b: { mantel: '#74503f', arm: '#c0a083', hose: '#74503f', kopf: '#33271f', haut: '#c0a083', extra: rock37('#54463c') }, alter37: { mantel: '#3a3b3c', arm: '#454647', hose: '#33302c', kopf: '#1f2326', baske: 1, haut: '#b2947a' }, baske37: { mantel: '#3f5468', arm: '#4b6176', hose: '#4c463a', kopf: '#1f2326', baske: 1, haut: '#b2947a' }, wart37: { mantel: '#4d4a40', arm: '#59554a', hose: '#3f3c34', kopf: '#23272a', baske: 1, haut: '#b2947a', binde: 1 },
});
const ziegel_ = (k, [a, b, c, d], { R, INK, voll, linie, rand }, putz = '#c3b79c') => { const q = c - a >= d - b, m = q ? (b + d) / 2 : (a + c) / 2, F = ['#8a4f38', '#7d4632', '#965a40', '#6f3f2e']; voll(a, b, c, d, '#6b3c2b'); if (q) for (let y = b; y < d; y += 8) for (let x = a - (y * 3 % 7); x < c; x += 7) voll(Math.max(a, x), y, Math.min(c, x + 5.8), Math.min(d, y + 7), F[R() * 4 | 0]); else for (let x = a; x < c; x += 8) for (let y = b - (x * 3 % 7); y < d; y += 7) voll(x, Math.max(b, y), Math.min(c, x + 7), Math.min(d, y + 5.8), F[R() * 4 | 0]);
  q ? voll(a, m, c, d, 'rgba(14,8,6,.22)') : voll(a, b, m, d, 'rgba(14,8,6,.22)'); q ? linie(k, a, m, c, m, 5, 'gleich', INK) : linie(k, m, b, m, d, 5, 'gleich', INK); q ? linie(k, a, m - 1, c, m - 1, 2, 'gleich', '#b0755a') : linie(k, m - 1, b, m - 1, d, 2, 'gleich', '#b0755a');
  const n = Math.max(1, Math.round((c - a) * (d - b) / 26000)); for (let i = 0; i < n; i++) { const x = a + 18 + R() * Math.max(1, c - a - 48), y = b + 18 + R() * Math.max(1, d - b - 44); voll(x, y, x + 18, y + 14, INK); voll(x + 1.4, y + 1.4, x + 16.6, y + 12.6, putz); voll(x + 5, y + 4, x + 13, y + 10, '#1a1512'); } rand(a, b, c, d, 3.2); for (const [x0, y0, x1, y1] of [[a, b + 2.4, c, b + 2.4], [a, d - 2.4, c, d - 2.4]]) linie(k, x0, y0, x1, y1, 2, 'gleich', putz); };
const saecke_ = (k, [a, b, c, d], { R, INK, voll, flaeche, rund }) => { voll(a, b, c, d, '#2b241b'); for (let y = b + 5; y < d; y += 9) for (let x = a + 7 - (y * 5 % 13); x < c + 4; x += 15) { const X = klemm(x, a + 7, c - 7); flaeche(k, rund(X, y, 8, 5.2, 9), INK); flaeche(k, rund(X - .4, y - .4, 6.7, 4, 9), ['#a08e68', '#93825d', '#ab9973'][R() * 3 | 0]); } };
Object.assign(KASTEN, {
  casa37: ziegel_,
  schule37(k, q, H) { ziegel_(k, q, H, '#d8ccb0'); schild_(k, 'ESCUELAS', (q[0] + q[2]) / 2, q[1] + 24, 17, '#e6dcc2'); },
  mauer37(k, [a, b, c, d], { R, INK, voll }) { voll(a, b, c, d, INK); const q = c - a > d - b; for (let t = 0; t < (q ? c - a : d - b);) { const w = 8 + R() * 9; q ? voll(a + t + 1, b + 1.2, Math.min(c - .5, a + t + w), d - 1.4, ['#8f8672', '#7c745f', '#9d947e'][R() * 3 | 0]) : voll(a + 1.2, b + t + 1, c - 1.4, Math.min(d - .5, b + t + w), ['#8f8672', '#7c745f', '#9d947e'][R() * 3 | 0]); t += w + 1; } },
  refugio37(k, q, H) { const [a, b, c, d] = q, { INK, rand, brett, voll } = H; saecke_(k, q, H); rand(a, b, c, d, 3); if (c - a > 150) { brett(c - 40, (b + d) / 2 - 26, c, (b + d) / 2 + 26, '#6a5238', 5, 1); voll(c - 6, (b + d) / 2 - 20, c + 2, (b + d) / 2 + 20, '#0d0b0a'); schild_(k, 'REFUGIO', a + 92, (b + d) / 2, 22, '#e6dcc2'); } else voll(a + 22, b - 2, c - 22, b + 8, '#0d0b0a'); },
  sack37: saecke_,
  tuer37(k, [a, b, c, d], { INK, voll, brett }) { voll(a, b, c, d, INK); brett(a + 2, b + 1, c - 2, d - 1, '#6d5337', 3); }, bank37(k, [a, b, c, d], { INK, brett, rand }) { brett(a, b, c, d, '#7a6244', 3); rand(a, b, c, d, 2); },
  pfosten37(k, [a, b, c, d], { INK, voll, linie, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; for (const u of [-1, 1]) { linie(k, x, y, x + 118 * u, y, 11, 'gleich', 'rgba(14,11,8,.55)'); linie(k, x, y, x + 116 * u, y, 7, 'gleich', 'rgba(106,82,54,.5)'); } voll(a - 1, b - 1, c + 1, d + 1, INK); voll(a + 1, b + 1, c - 1, d - 1, '#6d5337'); flaeche(k, rund(x, y, 5, 5, 9), '#8a6b48'); flaeche(k, rund(x, y, 2.2, 2.2, 7), '#5a4330'); },
  gebuesch37(k, [a, b, c, d], { R, INK, voll, flaeche, rund }) { voll(a, b, c, d, '#1c2415'); for (let i = 0; i < (c - a) * (d - b) / 150; i++) { const x = a + 7 + R() * (c - a - 14), y = b + 7 + R() * (d - b - 14), r = 7 + R() * 5; flaeche(k, rund(x, y, r, r, 9), INK); flaeche(k, rund(x - .6, y - .8, r - 1.6, r - 1.6, 9), ['#33452a', '#3c5030', '#2b3b23'][R() * 3 | 0]); } },
  stand37(k, [a, b, c, d], { R, INK, voll, linie, rand }) { const f = R() < .5 ? '#a4513e' : '#4d6a63'; voll(a, b, c, d, '#d8ccb0'); for (let x = a; x < c; x += 16) voll(x, b, Math.min(c, x + 8), d, f); for (let x = a + 6; x < c - 4; x += 11) { voll(x, d - 1, x + 8, d + 7, INK); voll(x + 1, d, x + 7, d + 6, ['#c9a35a', '#7f8a5c', '#a4513e', '#e0d6bd'][R() * 4 | 0]); } rand(a, b, c, d, 2.6); linie(k, a, (b + d) / 2, c, (b + d) / 2, 1.4, 'gleich', 'rgba(20,16,12,.4)'); },
  wagen37(k, [a, b, c, d], { INK, brett, rand, voll, linie }) { for (const x of [a + 22, c - 30]) for (const y of [b - 4, d - 2]) voll(x - 11, y, x + 11, y + 6, INK); brett(a, b, c, d, '#6b553a', 5, 1); rand(a, b, c, d, 2.6); for (let x = a + 10; x < c - 14; x += 24) { voll(x, b + 2, x + 20, d - 3, INK); voll(x + 1.4, b + 3.4, x + 18.6, d - 4.4, '#8b7550'); linie(k, x + 10, b + 3, x + 10, d - 4, 1.4, 'gleich', INK); } },
  juntas37(k, q, H) { const [a, b, c, d] = q, { INK, voll, rand, flaeche, rund } = H; ziegel_(k, [a, b, c, d - 22], H, '#d8ccb0'); voll(a + 20, d - 24, c - 20, d, INK); voll(a + 22, d - 22, c - 22, d - 2, '#cfc4a8'); for (let i = 0; i < 5; i++) { const x = a + 32 + i * (c - a - 64) / 4; flaeche(k, rund(x, d - 8, 5.4, 5.4, 10), INK); flaeche(k, rund(x - .4, d - 8.4, 4.2, 4.2, 10), '#e8dfc8'); } rand(a, b, c, d - 22, 3); },
  baenke37(k, [a, b, c, d], { INK, voll }) { voll(a, b, c, d, INK); voll(a + 1.6, b + 1.6, c - 1.6, d - 1.6, '#b9ae94'); voll(a + 1.6, b + 1.6, c - 1.6, b + 9, '#d3c8ac'); },
});
/* Am Boden: der Schatten der fallenden Bombe wächst, die Wand wirft ihren Schatten voraus */
function reiheBild(S) {
  for (const b of S.bomben) if (b.art === 'granate') { const u = klemm(b.t / b.lunte, 0, 1), r = 12 + u * 26; g.fillStyle = `rgba(8,7,7,${.25 + u * .45})`; g.beginPath(); g.ellipse(b.x, b.y, r * .5, r, .5, 0, 7); g.fill(); g.strokeStyle = `rgba(217,103,74,${.35 + .5 * u})`; g.lineWidth = 2; g.setLineDash([7, 6]); g.beginPath(); g.arc(b.x, b.y, REICH.granate * .72, 0, 7); g.stroke(); g.setLineDash([]); }
  for (const q of S.neigt || []) { const u = klemm(1 - q.t / q.T, 0, 1), [a, b, c, d] = q.r, von = S.karte.fest(c + 9, (b + d) / 2) && !S.karte.fest(a - 9, (b + d) / 2) ? 1 : 0; g.fillStyle = `rgba(8,7,7,${.3 + u * .4})`; const w = (c - a) * (.25 + .75 * u * u); von ? g.fillRect(c - w, b, w, d - b) : g.fillRect(a, b, w, d - b); g.strokeStyle = `rgba(217,103,74,${.4 + .5 * Math.abs(Math.sin(S.t * 7))})`; g.lineWidth = 2.2; g.setLineDash([9, 7]); g.strokeRect(a, b, c - a, d - b); g.setLineDash([]); }
}
/* Teilchen und Zeichen zu den Ereignissen der Reihe */
function reiheFx(S, f, auf, R) {
  if (f.art === 'ton') (A.lieder ??= []).push({ x: f.x, y: f.y, t: f.t, u: 0, fern: f.fern }); else if (f.art === 'luecke') (A.lieder ??= []).push({ x: f.x, y: f.y, t: '…', u: 0, leer: 1 });
  else if (f.art === 'riesel') auf(5, () => ({ a: 'korn', x: f.x, y: f.y, vx: (R() - .5) * 26, vy: 16 + R() * 34, r: 1 + R() * 2, t: 0, d: .5 + R() * .5, l: .5, h: 1 }));
  else if (f.art === 'schlag') { A.bebt = Math.max(A.bebt, .5 + f.k * 1.6); auf(46, () => ({ a: 'korn', x: f.x + (R() - .5) * 460, y: f.y + (R() - .5) * 420, vx: (R() - .5) * 14, vy: 24 + R() * 40, r: 1 + R() * 1.8, t: 0, d: .7 + R() * .9, l: .5, h: 1 })); auf(9, () => ({ a: 'rauch', x: f.x + (R() - .5) * 420, y: f.y + (R() - .5) * 360, vx: 0, vy: 14, r: 16, w: 30, t: 0, d: 2 + R(), l: .3, z: .2 })); }
}
/* Über den Köpfen: die Zahlen des Lieds, Angst als kleine Striche, ein Pfeil dorthin, woher jemand geantwortet hat */
function reiheZeichen(S, dt) {
  A.lieder = (A.lieder || []).filter(q => (q.u += dt / 1.1) < 1); for (const q of A.lieder) { const [x, y] = schirm(q.x, q.y); if (x < -20 || x > 500) continue; const Y = y - 22 - q.u * 26, px = q.fern ? 19 : 21; g.globalAlpha = Math.min(1, (1 - q.u) * 2.4) * (q.fern ? .8 : 1); W2.schreib(q.t, x + 1.4, Y + 1.4, px, 'hand', INK_, 'center', 600); W2.schreib(q.t, x, Y, px, 'hand', q.leer ? '#d9674a' : '#f3e6c0', 'center', 600); } g.globalAlpha = 1;
  for (const m of S.leute) { if (!m.kind || m.fort) continue; const [x, y] = schirm(m.x, m.y); if (m.los) { if (S.t - (m.hoer ?? -9) < 5 && (x < 10 || x > 470 || y < oben() + 80 || y > unten() - 100)) rand(x, y, '#f3e6c0', S.D.reihe.lied[m.zahl - 1]); continue; } if ((m.mut ?? 1) < .42 && x > 0 && x < 480) { const n = m.mut < .2 ? 3 : 2, z = Math.sin(S.t * 26 + m.zahl) * 1.2; g.strokeStyle = m.mut < .2 ? '#d9674a' : 'rgba(243,230,192,.9)'; g.lineWidth = 1.8; for (let i = 0; i < n; i++) { const w = -1.57 + (i - (n - 1) / 2) * .6; g.beginPath(); g.moveTo(x + Math.cos(w) * 15 + z, y + Math.sin(w) * 15); g.lineTo(x + Math.cos(w) * 22 + z, y + Math.sin(w) * 22); g.stroke(); } } }
}
function reiheAnzeige(S) { const o = oben(), y = o + 60, h = S.held, L = S.lied; W2.schreib(S.D.wer, 14, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc(68 + i * 13, y + 8, 4, 0, 7); g.fill(); } W2.schreib('Luft', 142, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); g.fillStyle = 'rgba(236,228,207,.22)'; g.fillRect(176, y + 4, 84, 8); g.fillStyle = L.luft < .3 ? '#c04a30' : L.an ? '#d9b878' : BLASS; g.fillRect(176, y + 4, 84 * L.luft, 8); }
/* ===== ZU FUSS: Bilder zum 9. November 1938 =====
   Wagen von oben mit Köpfen auf der Rückbank, Lichtkegel, Scherben auf dem Pflaster, Berliner Dächer, die Synagoge in der Fasanenstraße. Regeln dazu in 08-wagen.js */
Object.assign(TRACHT, {
  sa38: { mantel: '#6f5233', arm: '#7d5e3c', hose: '#4c3b28', kopf: '#6a4e31', muetze: 1, haut: '#b2947a', hakenbinde: 1, gurt: '#2a1c12' }, schupo38: { mantel: '#3f5247', arm: '#4a5f53', hose: '#2f3d35', kopf: '#20282a', stahl: 1, haut: '#b2947a', gurt: '#101215' }, wehr38: { mantel: '#2b3140', arm: '#363e50', hose: '#242936', kopf: '#8d8a80', stahl: 1, haut: '#b2947a', gurt: '#7a5a34' },
  mann38: { mantel: '#3a3937', arm: '#454441', hose: '#2c2b2a', kopf: '#2b2a29', hut: 1, haut: '#b2947a' }, mann38b: { mantel: '#514537', arm: '#5d5041', hose: '#33302c', kopf: '#4a4034', hut: 1, haut: '#b2947a' }, mann38c: { mantel: '#2f2e30', arm: '#3a393b', hose: '#262527', kopf: '#6b6760', haut: '#b2947a' }, frau38: { mantel: '#48424c', arm: '#544d58', hose: '#48424c', kopf: '#5b3a30', haut: '#c0a083' }, frau38b: { mantel: '#5a4a3a', arm: '#665543', hose: '#5a4a3a', kopf: '#2f2822', haut: '#c0a083' },
  magd38: { mantel: '#2c2b2d', arm: '#38373a', hose: '#2c2b2d', kopf: '#7d776c', haut: '#c0a083', kragen: '#e4dfd0' }, fahrer38: { mantel: '#33312e', arm: '#3e3c38', hose: '#2a2826', kopf: '#23221f', muetze: 1, haut: '#b2947a' },
});
/* Pinsel für Wagen: Umrisse als Punkte, vorn ist +x */
const F38 = p => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.closePath(); }, wagenform_ = s => [[-38 - s, -9], [-34, -14 - s], [-12, -15 - s], [8, -15 - s], [14, -11 - s], [32, -8 - s], [38 + s, -5], [38 + s, 5], [32, 8 + s], [14, 11 + s], [8, 15 + s], [-12, 15 + s], [-34, 14 + s], [-38 - s, 9]];
function wagenBild(S, c, eigen) {
  const W = S.wa; g.save(); g.translate(c.x, c.y); g.save(); g.translate(6, 8); g.rotate(c.a); g.fillStyle = 'rgba(8,8,9,.4)'; F38(wagenform_(2)); g.fill(); g.restore(); g.rotate(c.a); if (eigen && W.platt) g.rotate(.03);
  g.fillStyle = INK_; for (const [x, y] of [[-24, -15], [-24, 15], [24, -11], [24, 11]]) { g.save(); g.translate(x, y); if (x > 0 && eigen) g.rotate(W.lenk * .5); g.fillRect(-8, -3.4, 16, 6.8); g.restore(); }
  g.fillStyle = INK_; F38(wagenform_(1.6)); g.fill(); g.fillStyle = eigen ? '#23262b' : '#3d2f2b'; F38(wagenform_(-.4)); g.fill(); g.fillStyle = 'rgba(214,220,228,.16)'; g.fillRect(-30, -12.4, 36, 2); g.fillRect(14, -7.6, 20, 1.6); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-30, 9, 40, 4); g.strokeStyle = '#0d0e10'; g.lineWidth = 1; for (let x = 17; x < 30; x += 4) { g.beginPath(); g.moveTo(x, -6); g.lineTo(x, 6); g.stroke(); } g.strokeStyle = '#7d8790'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(14, 0); g.lineTo(37, 0); g.stroke();
  g.fillStyle = '#8b979c'; F38([[8, -10], [13, -8], [13, 8], [8, 10]]); g.fill(); g.strokeStyle = INK_; g.lineWidth = 1.2; g.stroke();
  if (eigen && S.w.taxi_) for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#e9e2cd' : '#121315'; g.fillRect(-32 + i * 3.3, -14.6, 3.3, 2.2); g.fillRect(-32 + i * 3.3, 12.4, 3.3, 2.2); }
  /* Das Dach ist aufgeschnitten, damit man sieht, wer drin ist */
  if (eigen) { g.fillStyle = '#0e0f11'; g.fillRect(-32, -10.6, 38, 21.2); g.strokeStyle = 'rgba(236,228,207,.5)'; g.lineWidth = .8; g.setLineDash([2.4, 2]); g.strokeRect(-32, -10.6, 38, 21.2); g.setLineDash([]); g.fillStyle = 'rgba(139,151,156,.5)'; g.fillRect(-7, -10, 1.4, 20); const kopf = (x, y, r, f, h_) => { g.fillStyle = INK_; g.beginPath(); g.arc(x, y, r + 1, 0, 7); g.fill(); g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = h_; g.beginPath(); g.arc(x + r * .5, y, r * .5, 0, 7); g.fill(); };
    if (!S.w.leer_) { if (W.duck || W.gast) { const a = Math.sin(S.t * 2.2) * .5 * (1.6 - W.luft); g.fillStyle = INK_; F38([[-31, -9.6], [-9, -8.6 - a], [-8, 8 + a], [-30, 9.6]]); g.fill(); g.fillStyle = '#55493a'; F38([[-30, -8.6], [-10, -7.6 - a], [-9, 7 + a], [-29, 8.6]]); g.fill(); g.strokeStyle = 'rgba(20,17,14,.7)'; g.lineWidth = 1.1; for (const y of [-5, -.6, 4.4]) { g.beginPath(); g.moveTo(-28, y); g.quadraticCurveTo(-20, y - 2.4 - a, -11, y + .6); g.stroke(); } }
      else { kopf(-27, -6.4, 3.4, '#c9c3b6', '#c0a083'); kopf(-28, 0, 2.8, '#6b4a2f', '#caa98b'); kopf(-27, 6.6, 3.4, '#3a2c20', '#b79a7c'); kopf(-15, -5.4, 3.4, '#2f2822', '#c0a083'); kopf(-15, 5.6, 3.4, '#8a867c', '#b2947a'); } }
    kopf(1, -5, 3.6, '#23221f', '#b2947a'); if (W.gast) kopf(1, 5.4, 3.8, '#6a4e31', '#b2947a'); else if (W.vorn) kopf(1, 5.4, 3.7, '#3b3a3c', '#b2947a'); }
  else { g.fillStyle = '#2b2220'; g.fillRect(-30, -10, 35, 20); g.fillStyle = '#6d6a60'; F38([[-28, -8], [-14, -7], [-14, 7], [-28, 8]]); g.fill(); g.fillStyle = '#c0a083'; for (const [x, y] of [[-15, -4], [-16, 3]]) { g.beginPath(); g.arc(x, y, 1.7, 0, 7); g.fill(); } g.fillStyle = '#1d1a18'; g.beginPath(); g.arc(1, -5, 4, 0, 7); g.fill(); }
  for (const y of [-7, 7]) { g.fillStyle = INK_; g.beginPath(); g.arc(35, y, 3.4, 0, 7); g.fill(); g.fillStyle = (eigen ? W.licht : 1) ? '#fff3c8' : '#8a8570'; g.beginPath(); g.arc(35.6, y, 2.4, 0, 7); g.fill(); } g.fillStyle = (eigen ? W.licht : 1) ? '#c8412b' : '#5b2a22'; g.fillRect(-39, -9, 2.6, 4); g.fillRect(-39, 5, 2.6, 4); if (eigen && S.w.taxi_ && !W.gast) { g.fillStyle = '#efe2b8'; g.fillRect(9, 9, 4, 3); }
  g.restore();
}
function kegelBild(S, c) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(c.x, c.y); g.rotate(c.a); for (const y of [-7, 7]) { const q = g.createRadialGradient(36, y, 4, 36, y, 250); q.addColorStop(0, 'rgba(255,238,184,.4)'); q.addColorStop(.4, 'rgba(255,232,170,.13)'); q.addColorStop(1, 'rgba(255,232,170,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(36, y); g.arc(36, y, 250, y < 0 ? -.32 : -.17, y < 0 ? .17 : .32); g.closePath(); g.fill(); } g.restore(); }
function wagenSzene(S) {
  const W = S.wa, f = W.f; if (f?.an) { wagenBild(S, f, 0); kegelBild(S, f); } wagenBild(S, S.held, 1); if (W.licht) kegelBild(S, S.held);
  /* Wer herschaut: ein dünner Faden vom Auge zum Wagen, je näher am Haltruf, desto roter */
  if (W.auf > .3 && !W.gast) for (const p of S.leute) if (p.sa && p.sieht_ && da(p) && abst(p, S.held) < 250) { g.strokeStyle = `rgba(217,103,74,${(W.auf - .3) * .8})`; g.lineWidth = 1.6; g.setLineDash([5, 7]); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(S.held.x, S.held.y); g.stroke(); g.setLineDash([]); }
  if (S.tut) { g.strokeStyle = 'rgba(236,228,207,.3)'; g.lineWidth = 5; g.beginPath(); g.arc(S.held.x, S.held.y, 50, 0, 7); g.stroke(); g.strokeStyle = '#d9b878'; g.beginPath(); g.arc(S.held.x, S.held.y, 50, -1.57, -1.57 + 6.283 * W.rad); g.stroke(); }
}
function wagenFx(S, f, auf, R) {
  if (f.art === 'glas') auf(3 + f.v / 40, () => { const a = R() * 7, v = 20 + R() * f.v * .5; return { a: 'korn', x: f.x + (R() - .5) * 40, y: f.y + (R() - .5) * 30, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + R() * 1.4, t: 0, d: .25 + R() * .3, l: 1, h: 1 }; }); else if (f.art === 'platzt' || f.art === 'rempel') { A.bebt = Math.max(A.bebt, f.art === 'platzt' ? .8 : .5); auf(8, () => ({ a: 'rauch', x: f.x, y: f.y, vx: (R() - .5) * 30, vy: (R() - .5) * 30, r: 5, w: 18, t: 0, d: .7, l: .4, z: .2 })); }
}
function wagenAnzeige(S) {
  const W = S.wa, y = oben() + 60, balken = (x, w, u, f) => { g.fillStyle = 'rgba(236,228,207,.22)'; g.fillRect(x, y + 4, w, 8); g.fillStyle = f; g.fillRect(x, y + 4, w * klemm(u, 0, 1), 8); }, wort = (t, x, f = '#b8a888') => W2.schreib(t, x, y + 13, 14.5, 'jost', f, 'left', 800);
  wort('Reifen', 14); balken(66, 56, W.platt ? 0 : W.reif, W.reif < .3 ? '#c04a30' : BLASS); if (W.ersatz) { g.strokeStyle = BLASS; g.lineWidth = 3; g.beginPath(); g.arc(134, y + 8, 5, 0, 7); g.stroke(); } if (W.platt) wort('platt', 66, '#d9674a');
  wort('Auffallen', 154); balken(226, 70, W.auf, W.auf > .55 ? '#d9674a' : '#d9b878'); if (W.duck || W.gast || W.luft < .98) { wort('Luft', 310); balken(344, 60, W.luft, W.luft < .3 ? '#c04a30' : '#d9b878'); }
}
/* Lastwagen, Fahrerhaus links: mit Plane, oder offen mit den Möbeln aus einer fremden Wohnung */
function lkw38_(k, a, b, c, d, { INK, voll, rand, linie, flaeche, rund, brett }, offen) {
  for (const x of [a + 16, c - 26]) for (const y of [b - 3, d - 3]) voll(x - 9, y, x + 9, y + 6, INK); const h = d - b; voll(a, b + h * .2, a + 13, d - h * .2, '#3b4038'); rand(a, b + h * .2, a + 13, d - h * .2, 2); voll(a + 13, b + 2, a + 32, d - 2, '#474d43'); rand(a + 13, b + 2, a + 32, d - 2, 2); voll(a + 14.5, b + 5, a + 18, d - 5, '#8b979c');
  if (!offen) { voll(a + 34, b, c, d, '#5c5a48'); for (let x = a + 48; x < c - 6; x += 15) { linie(k, x, b, x, d, 1.6, 'gleich', 'rgba(20,18,14,.6)'); voll(x + 2, b + 2, x + 6, d - 2, 'rgba(230,224,200,.1)'); } voll(a + 34, (b + d) / 2, c, d, 'rgba(12,11,9,.24)'); rand(a + 34, b, c, d); return; }
  brett(a + 34, b, c, d, '#6a563b', 5, 1); rand(a + 34, b, c, d); const m = (b + d) / 2; voll(a + 40, b + 4, a + 56, d - 8, INK); voll(a + 41.5, b + 5.5, a + 54.5, d - 9.5, '#241a15'); for (let y = b + 7; y < d - 11; y += 2.4) voll(a + 51, y, a + 54, y + 1.6, '#e6decb'); /* Klavier */ flaeche(k, rund(a + 72, m - 7, 10, 7, 12), INK); flaeche(k, rund(a + 72, m - 7, 8.4, 5.6, 12), '#7a5636'); for (const [x, y] of [[a + 66, m + 9], [a + 79, m + 8]]) { voll(x - 5, y - 5, x + 5, y + 5, INK); voll(x - 3.6, y - 3.6, x + 3.6, y + 3.6, '#8d4a3a'); } voll(a + 90, b + 5, c - 6, b + 13, '#6e2f27'); rand(a + 90, b + 5, c - 6, b + 13, 1.6); voll(a + 92, m, c - 10, d - 5, '#e2dac4'); rand(a + 92, m, c - 10, d - 5, 1.6); linie(k, a + 92, m + 6, c - 10, m + 6, 1, 'gleich', 'rgba(20,18,14,.5)');
}
Object.assign(KASTEN, {
  auto38(k, q, H) { KASTEN.auto36(k, q, H); }, miet38(k, q, H) { hoch_(k, q, r => KASTEN.haus(k, r, H)); const [a, b, c, d] = q, { R, INK, voll, rand } = H; if (c - a > 120 && d - b > 150) { const x = (a + c) / 2, y = (b + d) / 2, w = Math.min(46, (c - a) / 5), h = Math.min(60, (d - b) / 5); voll(x - w, y - h, x + w, y + h, INK); voll(x - w + 2, y - h + 2, x + w - 2, y + h - 2, '#1b1a1a'); voll(x - w + 6, y - h + 6, x + w - 6, y - h + 11, '#33302b'); rand(x - w, y - h, x + w, y + h, 2.4); } },
  villa38(k, q, H) { ziegel_(k, q, H, '#cfc6b0'); }, pfeiler38(k, [a, b, c, d], { INK, voll }) { voll(a, b, c, d, INK); voll(a + 1.6, b + 1.6, c - 1.6, d - 1.6, '#a69c86'); voll(a + 4, b + 4, c - 4, d - 4, '#beb49c'); },
  laden38(k, q, H) { const [a, b, c, d, , , name] = q, { R, INK, voll, linie, flaeche } = H; voll(a, b, c, d, INK); for (let y = b + 4; y < d - 4; y += 8) if (R() < .8) voll(a + 1.6, y, c - 1.6, y + 5 + R() * 2, R() < .5 ? '#3b3f42' : '#8c999a'); for (let i = 0; i < 7; i++) { const y = b + 6 + R() * (d - b - 12), s = a < 480 ? 1 : -1, x = a < 480 ? c : a; flaeche(k, [[x, y], [x + s * (6 + R() * 12), y - 4 - R() * 6], [x + s * (4 + R() * 8), y + 3 + R() * 6]], ['#c7d3d3', '#9fb0b1', '#e3eaea'][R() * 3 | 0]); linie(k, x, y, x + s * 9, y - 5, .8, 'gleich', INK); } if (name) schild_(k, name, a < 480 ? a - 13 : c + 13, (b + d) / 2, 15, '#d9cfb4', a < 480 ? -1.5708 : 1.5708); },
  lkw38(k, q, H) { hoch_(k, q, ([a, b, c, d]) => lkw38_(k, a, b, c, d, H, 0)); }, moebel38(k, q, H) { hoch_(k, q, ([a, b, c, d]) => lkw38_(k, a, b, c, d, H, 1)); },
  haufen38(k, [a, b, c, d], { R, INK, voll, flaeche, rund }) { flaeche(k, rund((a + c) / 2, (b + d) / 2, (c - a) / 2, (d - b) / 2, 16), INK); for (let i = 0; i < 26; i++) { const w = R() * 7, q = R() ** .6, x = (a + c) / 2 + Math.cos(w) * q * (c - a) * .4, y = (b + d) / 2 + Math.sin(w) * q * (d - b) * .4, l = 4 + R() * 7; k.save(); k.translate(x, y); k.rotate(R() * 7); voll(-l, -2.4, l, 2.4, INK); voll(-l + 1, -1.4, l - 1, 1.4, ['#5a4632', '#7a5636', '#e2dac4', '#6e2f27', '#3a3a3c'][R() * 5 | 0]); k.restore(); } },
  schranke38(k, [a, b, c, d], { INK, voll, rand }) { for (let x = a, i = 0; x < c; x += 13, i++) voll(x, b + 2, Math.min(c, x + 13), d - 2, i % 2 ? '#a5361f' : '#e2dac4'); rand(a, b + 2, c, d - 2, 2.4); for (const x of [a + 6, c - 12]) voll(x, b - 3, x + 6, d + 3, INK); },
  spritze38(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { for (const x of [a + 18, c - 24]) for (const y of [b - 3, d - 4]) voll(x - 10, y, x + 10, y + 7, INK); voll(a, b, c, d, '#7e2a20'); rand(a, b, c, d, 2.6); voll(a + 4, b + 5, a + 20, d - 5, '#5f2018'); voll(c - 30, b + 4, c - 22, d - 4, '#8b979c'); for (const y of [b + 8, d - 12]) voll(a + 24, y, c - 34, y + 4, '#c9b588'); for (let x = a + 28; x < c - 36; x += 7) linie(k, x, b + 8, x, d - 8, 1.4, 'gleich', '#c9b588'); flaeche(k, rund(a + 12, (b + d) / 2, 7, 7, 12), INK); flaeche(k, rund(a + 12, (b + d) / 2, 5, 5, 12), '#c9c0a6'); },
  synagoge38(k, [a, b, c, d], H) { const { R, INK, voll, rand, linie, flaeche, rund } = H; voll(a, b, c, d, '#8d8069'); for (let y = b; y < d; y += 9) linie(k, a, y, c, y, .9, 'gleich', 'rgba(20,17,14,.45)'); voll(a, (b + d) / 2, c, d, 'rgba(12,10,9,.22)'); rand(a, b, c, d, 3.4); const m = (b + d) / 2 + 4; for (const [x, r] of [[a + 58, 33], [(a + c) / 2, 38], [c - 58, 33]]) { flaeche(k, rund(x, m, r + 3, r + 3, 22), INK); flaeche(k, rund(x, m, r, r, 22), '#54695f'); for (let i = 0; i < 12; i++) { const w = i / 12 * 6.283; linie(k, x, m, x + Math.cos(w) * r, m + Math.sin(w) * r, 1.4, 'gleich', 'rgba(16,20,18,.6)'); } flaeche(k, rund(x - r * .3, m - r * .3, r * .34, r * .34, 12), '#7b9186'); flaeche(k, rund(x, m, 5, 5, 9), INK); flaeche(k, rund(x + r * .45, m - r * .1, r * .3, r * .24, 9), '#17130f'); } voll((a + c) / 2 - 26, b - 1, (a + c) / 2 + 26, b + 9, INK); voll((a + c) / 2 - 20, b + 1, (a + c) / 2 + 20, b + 8, '#c56a2c'); },
});
/* Bäume im November: Äste, ein paar letzte Blätter (kahl: 1 an der Karte) */
const KAHL_ = []; function kahlkrone(n) {
  if (KAHL_[n]) return KAHL_[n]; const c = W2.leinwand(160, 160), k = c.getContext('2d'), R = wuerfler(311 + n * 17); k.translate(80, 80); k.lineCap = 'round'; const T = [];
  const ast = (x, y, a, l, w, t) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; T.push([x, y, X, Y, w]); if (t) for (const s of R() < .3 ? [-.6, .1, .7] : [-.42, .46]) ast(X, Y, a + s + (R() - .5) * .3, l * (.62 + R() * .16), w * .62, t - 1); };
  for (let i = 0; i < 6; i++) ast(0, 0, i * 1.047 + R() * .5, 20 + R() * 7, 6, 3); for (const [dx, dy, f, m] of [[5, 7, 'rgba(8,8,9,.34)', 1.1], [0, 0, '#14110e', 1.35], [-.6, -.8, '#6b5a47', .7]]) { k.strokeStyle = f; for (const [x, y, X, Y, w] of T) { k.lineWidth = Math.max(.9, w * m); k.beginPath(); k.moveTo(x + dx, y + dy); k.lineTo(X + dx, Y + dy); k.stroke(); } }
  for (let i = 0; i < 15; i++) { const q = T[R() * T.length | 0]; k.fillStyle = INK_; k.beginPath(); k.arc(q[2], q[3], 3, 0, 7); k.fill(); k.fillStyle = ['#8a6a34', '#7a4f2a', '#96783f'][i % 3]; k.beginPath(); k.arc(q[2], q[3], 2, 0, 7); k.fill(); } return KAHL_[n] = c;
}
/* Auf dem Boden: Waldwege als Linienzüge und Scherben auf dem Pflaster */
function zeichneFahrwege(k, D, { R, flaeche }) {
  const zug_ = (p, b, f) => { k.lineWidth = b; k.strokeStyle = f; k.lineJoin = k.lineCap = 'round'; k.beginPath(); p.forEach(([x, y], i) => { const n = p[i + 1]; if (!i) k.moveTo(x, y); else if (n) k.quadraticCurveTo(x, y, (x + n[0]) / 2, (y + n[1]) / 2); else k.lineTo(x, y); }); k.stroke(); };
  for (const w of [...(D.fahrweg || [])].reverse()) { zug_(w.p, w.b + 9, w.sand ? 'rgba(40,34,24,.45)' : '#1f1d19'); zug_(w.p, w.b, w.sand ? '#77684c' : '#605f5b'); if (w.sand) { for (const o of [-11, 11]) zug_(w.p.map(([x, y]) => [x + o, y + o * .4]), 7, 'rgba(52,42,28,.5)'); } else for (const o of [-1, 1]) zug_(w.p.map(([x, y]) => [x + o * 2, y]), w.b - 8 - o * 5, o < 0 ? '#6b6964' : '#5c5b58'); }
  for (const [a, b, c, d, n = 1] of D.scherben || []) for (let i = 0; i < (c - a) * (d - b) / 95 * n; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), r = 1.4 + R() ** 2 * 6, w = R() * 7, p = [0, 2.1, 3.9].map(q => [x + Math.cos(w + q) * r * (.6 + R() * .6), y + Math.sin(w + q) * r * (.6 + R() * .6)]); flaeche(k, p.map(([u, v]) => [u + 1, v + 1.2]), 'rgba(12,12,13,.6)'); flaeche(k, p, ['#dfe8e8', '#a9babb', '#c9d5d5', '#8ea0a2'][R() * 4 | 0]); }
}
/* ===== ZU FUSS: Bilder zu Madrid im November 1936 =====
   Lesesaal der Philosophischen Fakultät mit Regalen und Bücherwänden, Treppenhaus, Dach mit Stoffbahnen, dazu Soldaten beider Seiten und die „Chatos“. Regeln dazu in 06-buecher.js */
const RUECKEN = ['#7a3a2c', '#5d6b4a', '#3f5268', '#8a6d3c', '#5b4a5e', '#a08a5c', '#4a3a2c', '#8f8571', '#6d2f28', '#38504c'];
const gewehr_ = (k, c, INK, glied) => { glied([[-7, -9], [-17, 6]], 2, '#4a3524'); };
Object.assign(TRACHT, {
  hannes36: { mantel: '#4f3d2c', arm: '#5b4733', hose: '#4c4a3f', kopf: '#6b5238', haut: '#b79a7c', schal: '#b8ad90', gurt: '#2c241b' }, cath36: { mantel: '#5f6354', arm: '#6b6f5f', hose: '#565040', kopf: '#b08a4e', haut: '#c6a685', schal: '#7a2f2a', gurt: '#3a3025' },
  erwin36: { mantel: '#5b4530', arm: '#67503a', hose: '#4a4c52', kopf: '#3b4150', muetze: 1, haut: '#b79a7c', gurt: '#3a3025' }, marcel36: { mantel: '#4d5563', arm: '#596172', hose: '#5c5644', kopf: '#2b2f3a', muetze: 1, haut: '#b2947a', gurt: '#3a3025' },
  regular36: { mantel: '#7d7350', arm: '#897f5a', hose: '#6f6646', kopf: '#8f2f25', haut: '#96714f', gurt: '#4a3a26' }, regular36b: { mantel: '#86765a', arm: '#917f61', hose: '#6f6646', kopf: '#cfc3a2', haut: '#8d6a4a', gurt: '#4a3a26' }, tercio36: { mantel: '#5f6b4e', arm: '#6a7758', hose: '#56613f', kopf: '#56613f', muetze: 1, haut: '#b2947a', gurt: '#4a3a26' },
  hamido36: { mantel: '#7d7350', arm: '#897f5a', hose: '#6f6646', kopf: '#8f2f25', haut: '#96714f', gurt: '#4a3a26', verband: 1 },
});
Object.assign(KASTEN, {
  bregal(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#4f3826'); const q = c - a > d - b; for (let t = 2; t < (q ? c - a : d - b) - 4;) { const w = 2.4 + R() * 3.4, i = R() * 9 < 1 ? 0 : 1, f = RUECKEN[R() * RUECKEN.length | 0]; if (i) q ? voll(a + t, b + 2 + R() * 2, a + t + w, d - 2 - R() * 3, f) : voll(a + 2 + R() * 2, b + t, c - 2 - R() * 3, b + t + w, f); t += w + .7; } if ((q ? d - b : c - a) > 18) q ? linie(k, a, (b + d) / 2, c, (b + d) / 2, 2, 'gleich', INK) : linie(k, (a + c) / 2, b, (a + c) / 2, d, 2, 'gleich', INK); rand(a, b, c, d, 2.6); },
  ltisch(k, [a, b, c, d], { INK, brett, rand, linie }) { brett(a, b, c, d, '#7d6040', 4, c - a > d - b); rand(a, b, c, d, 2.4); for (const [x, y] of [[a + 5, b - 3], [c - 5, b - 3]]) linie(k, x, y, x, y - 8, 3.4, 'gleich', INK); },
  brust(k, [a, b, c, d], { INK, voll, linie }) { voll(a, b, c, d, INK); const q = c - a > d - b; for (let t = 1; t < (q ? c - a : d - b) - 2; t += 15) q ? voll(a + t, b + 1.4, Math.min(c - 1, a + t + 13.6), d - 1.4, '#a58f73') : voll(a + 1.4, b + t, c - 1.4, Math.min(d - 1, b + t + 13.6), '#a58f73'); q ? linie(k, a, b + 2.6, c, b + 2.6, 1, 'gleich', '#c9b594') : linie(k, a + 2.6, b, a + 2.6, d, 1, 'gleich', '#c9b594'); },
  aufbau(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#8b7a63'); voll(a + 4, b + 4, c - 4, d - 4, '#a08d72'); for (let i = 0; i < 6; i++) voll(a + 5 + R() * (c - a - 12), b + 5 + R() * (d - b - 10), a + 8 + R() * (c - a - 12), b + 7 + R() * (d - b - 10), 'rgba(40,32,24,.22)'); rand(a, b, c, d, 2.8); linie(k, a + 4, d - 4, c - 4, d - 4, 1.4, 'gleich', 'rgba(20,16,12,.5)'); },
  kies(k, [a, b, c, d], { R, voll }) { for (let i = 0; i < (c - a) * (d - b) / 90; i++) { const x = a + R() * (c - a), y = b + R() * (d - b); voll(x, y, x + 1.6, y + 1.4, R() < .5 ? 'rgba(190,176,150,.5)' : 'rgba(40,34,28,.45)'); } },
});
/* Bücher im Fenster: Reihe um Reihe, die Rücken nach innen. Darüber, wie viele Seiten noch da sind und wo die letzte Kugel steckt */
function buecherBild(S) {
  const B = S.D.buecher, h = S.held; B.waende.forEach(([a, b, c, d], i) => { const w = S.bw[i], R = wuerfler(i * 77 + 5); if (Math.hypot((a + c) / 2 - h.x, (b + d) / 2 - h.y) > 620) return; const l = klemm(hell(S, (a + c) / 2, d + 6, 18) + .15, 0, 1);
    w.b.forEach((q, j) => { const f = klemm(q.s / 420, .35, 1.4), y0 = b - 3 - j * 1.5 - f * 2.5, y1 = d + 1 - j * 1.5; g.fillStyle = '#100e0c'; g.fillRect(a - 1, y0 - 1.4, c - a + 2, y1 - y0 + 2.8); for (let t = 1; t < c - a - 2;) { const b_ = 3 + R() * 4.6, tief = R() * 2.6; if (R() < Math.min(1, .55 + q.s / 700)) { g.fillStyle = TON(RUECKEN[(q.f * 3 + (R() * 4 | 0)) % RUECKEN.length], l); g.fillRect(a + t, y0 + tief, Math.min(b_, c - a - t - 1), y1 - y0 - tief); g.fillStyle = TON('#e2d9c0', l * .9); g.fillRect(a + t + .6, y0 + tief, Math.max(1, b_ - 1.6), 1.6); } t += b_ + .6; } }); });
  for (const q of S.bz) if (q.steckt) { g.fillStyle = 'rgba(16,14,12,.8)'; g.beginPath(); g.arc(q.x, q.y - 4, 1.7, 0, 7); g.fill(); }
}
function buecherZeichen(S) {
  const B = S.D.buecher, h = S.held; B.waende.forEach(([a, , c, d], i) => { const w = S.bw[i], x = (a + c) / 2, D = Math.hypot(x - h.x, d - h.y); if (D > 330 && S.t - w.t > 3) return; const [X, Y] = schirm(x, d + 44), s = Math.round(seitenVon(w)); if (Y < oben() + 110 || X < -20 || X > 500) return; g.globalAlpha = D < 330 ? .95 : .6; W2.schreib(s ? `${s} Seiten` : 'offen', X + 1, Y + 1, 14.5, 'jost', INK_, 'center', 800); W2.schreib(s ? `${s} Seiten` : 'offen', X, Y, 14.5, 'jost', s > 500 ? '#d9d0bb' : s ? '#d9b878' : '#d9674a', 'center', 800); g.globalAlpha = 1; });
  for (const q of S.bz) { const u = (S.t - q.t) / 2.4; if (u > 1 || u < 0) continue; const [X, Y] = schirm(q.x, q.y); g.globalAlpha = Math.min(1, (1 - u) * 2); const t = q.steckt ? `${q.titel}, Seite ${q.n}` : 'durch!', y = klemm(Y + 52 + u * 14, oben() + 120, 700), f = q.steckt ? '#ece4cf' : '#d9674a'; W2.schrift(18, 'hand', 600); const b = g.measureText(t).width / 2 + 6, x = klemm(X, b, 480 - b); W2.schreib(t, x + 1.2, y + 1.2, 18, 'hand', INK_, 'center', 600); W2.schreib(t, x, y, 18, 'hand', f, 'center', 600); g.globalAlpha = 1; }
}
/* Der Bücherstapel vor der Brust */
function stapelBild(S, m) { const q = m.traegt; if (!q) return; if (q.lad || q.sand) return lastBild(S, m); if (q.holz) return holzBild(S, m); const l = klemm((m.licht ?? .4) * 1.15 + .08, 0, 1); g.save(); g.translate(m.x, m.y); g.rotate(m.a); const n = q.schwer ? 5 : q.s < 200 ? 3 : 4; for (let i = 0; i < n; i++) { const b = 8.4 - i * .7; g.fillStyle = '#100e0c'; g.fillRect(7.4 + i * .9, -b - 1.2, 9.6, b * 2 + 2.4); g.fillStyle = TON(RUECKEN[(q.f * 3 + i) % RUECKEN.length], l); g.fillRect(8.4 + i * .9, -b, 7.4, b * 2); g.fillStyle = TON('#e2d9c0', l); g.fillRect(14.4 + i * .9, -b + .8, 1.5, b * 2 - 1.6); } g.restore(); }
/* Polikarpow I-15 „Chato“ und Heinkel He 51 von oben, zu dritt in einer Kette */
const VONOBEN = {
  /* Junkers Ju 87 B: Knickflügel, feste Räder in Hosen, Balkenkreuze oben */
  ju87(p, f) { p([[8, -92], [16, -90], [26, -34], [20, 0], [26, 34], [16, 90], [8, 92], [-14, 88], [-16, 34], [-20, 0], [-16, -34], [-14, -88]], '#55604c'); p([[52, -6], [58, 0], [52, 6], [22, 9], [-64, 3.4], [-64, -3.4], [22, -9]], '#4a5444'); p([[-46, -34], [-42, 0], [-46, 34], [-60, 32], [-60, -32]], '#55604c'); if (f) return; for (const v of [-40, 40]) { g.fillStyle = '#100e0c'; g.beginPath(); g.ellipse(16, v, 13, 5, 0, 0, 7); g.fill(); g.fillStyle = '#414b3c'; g.beginPath(); g.ellipse(15, v, 10.6, 3.4, 0, 0, 7); g.fill(); } for (const v of [-68, 68]) { g.fillStyle = '#e4decb'; g.fillRect(-7, v - 9, 18, 18); g.fillStyle = '#100e0c'; g.fillRect(-6, v - 2.6, 16, 5.2); g.fillRect(-.6, v - 8, 5.2, 16); } g.fillStyle = '#100e0c'; g.fillRect(-16, -6, 32, 12); g.fillStyle = '#8c9a98'; g.fillRect(-13, -4, 11, 8); g.fillRect(1, -4, 12, 8); },
  i15(p, f) { p([[13, -78], [18, -70], [17, 0], [18, 70], [13, 78], [-9, 76], [-12, 0], [-9, -76]], '#4f5a3f'); p([[33, -9], [36, 0], [33, 9], [14, 10], [-46, 3], [-46, -3], [14, -10]], '#46503a'); p([[-38, -24], [-34, 0], [-38, 24], [-50, 21], [-50, -21]], '#4f5a3f'); if (f) return; g.fillStyle = '#8f2c1c'; for (const v of [-60, 60]) g.fillRect(-10, v - 9, 26, 18); g.fillRect(-26, -4, 7, 8); g.fillStyle = '#100e0c'; g.beginPath(); g.arc(-4, 0, 5, 0, 7); g.fill(); g.fillStyle = '#6b4d30'; g.beginPath(); g.arc(-4, 0, 3.4, 0, 7); g.fill(); },
  he51(p, f) { p([[14, -84], [18, -78], [16, 0], [18, 78], [14, 84], [-9, 82], [-12, 0], [-9, -82]], '#6b6f68'); p([[42, -5], [46, 0], [42, 5], [16, 8], [-50, 3], [-50, -3], [16, -8]], '#5c605a'); p([[-42, -25], [-38, 0], [-42, 25], [-54, 22], [-54, -22]], '#6b6f68'); if (f) return; for (const v of [-58, 58]) { g.fillStyle = '#100e0c'; g.beginPath(); g.arc(3, v, 9, 0, 7); g.fill(); } g.strokeStyle = '#d8d0bb'; g.lineWidth = 2.6; for (const v of [-78, 78]) { g.beginPath(); g.moveTo(-6, v - 4); g.lineTo(12, v + 4); g.moveTo(-6, v + 4); g.lineTo(12, v - 4); g.stroke(); } g.fillStyle = '#d8d0bb'; g.fillRect(-55, -2.6, 9, 5.2); g.fillStyle = '#100e0c'; g.beginPath(); g.arc(-6, 0, 5, 0, 7); g.fill(); g.fillStyle = '#4a4238'; g.beginPath(); g.arc(-6, 0, 3.4, 0, 7); g.fill(); },
};
function ketteBild(S) {
  const F = S.fl, Z = VONOBEN[S.D.flieger.typ]; if (F.x === undefined) return; const form = f => { const p = (l, c) => { g.beginPath(); l.forEach(q => g.lineTo(...q)); g.closePath(); g.fillStyle = f || c; g.fill(); if (!f) { g.lineWidth = 2.4; g.strokeStyle = '#100e0c'; g.stroke(); } }; Z(p, f); if (!f) { g.strokeStyle = 'rgba(216,208,187,.4)'; g.lineWidth = 2; g.beginPath(); g.arc(38, 0, 25, -1.4, 1.4); g.stroke(); } };
  const n = S.D.flieger.zahl || 1, c = Math.cos(F.a), s = Math.sin(F.a), alle = [[0, 0], [-150, -120], [-150, 120]].slice(0, n); for (const [u, v] of alle) { const x = F.x + c * u - s * v, y = F.y + s * u + c * v; g.save(); g.translate(x + 50, y + 44); g.rotate(F.a); g.scale(1.1, 1.1); form('rgba(6,8,11,.38)'); g.restore(); } for (const [u, v] of alle) { const x = F.x + c * u - s * v, y = F.y + s * u + c * v; g.save(); g.translate(x, y); g.rotate(F.a); g.scale(1.4, 1.4); form(); g.restore(); }
}
/* Stoffbahnen auf dem Dach: weiß, mit Ziegeln beschwert, zusammen ein Pfeil */
function tuecherBild(S) { for (const q of S.D.tuecher || []) { if (S.getan[q.id] === undefined) continue; const l = klemm(hell(S, q.x, q.y, 10) * 1.1, .2, 1); g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.fillStyle = 'rgba(10,9,8,.5)'; g.fillRect(-q.l / 2 + 2, -8, q.l, 20); g.fillStyle = '#14120f'; g.fillRect(-q.l / 2 - 1.4, -11.4, q.l + 2.8, 22.8); g.fillStyle = TON('#e9e2cf', l); g.fillRect(-q.l / 2, -10, q.l, 20); g.strokeStyle = TON('#b9b09a', l); g.lineWidth = 1.2; for (const u of [-.3, -.05, .22]) { g.beginPath(); g.moveTo(u * q.l, -10); g.quadraticCurveTo(u * q.l + 5, 0, u * q.l - 2, 10); g.stroke(); } g.fillStyle = TON('#7d5140', l); for (const u of [-.46, .42]) for (const v of [-8, 4]) g.fillRect(u * q.l, v, 8, 5); g.restore(); } }
/* Eingestürzte Mauern: Steine und Balken, wo S.heb Schutt eingetragen hat */
function truemmerBild(S) {
  for (const [a, b, c, d, , , stoff] of S.heb) { if (stoff !== STOFF.schutt || Math.hypot((a + c) / 2 - S.held.x, (b + d) / 2 - S.held.y) > 640) continue; const R = wuerfler(a * 7 + b | 0), l = klemm(hell(S, (a + c) / 2, d + 10, 26) + .12, 0, 1), n = Math.min(90, (c - a) * (d - b) / 130 | 0);
    g.fillStyle = 'rgba(14,12,10,.55)'; g.beginPath(); for (let i = 0; i < 22; i++) { const w = i / 22 * 6.283, q = .92 + R() * .2; g.lineTo((a + c) / 2 + Math.cos(w) * (c - a) / 2 * q, (b + d) / 2 + Math.sin(w) * (d - b) / 2 * q); } g.fill();
    for (let i = 0; i < n; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = R() * 3, s = 4 + R() * 6; g.save(); g.translate(x, y); g.rotate(w); g.fillStyle = '#100e0c'; g.fillRect(-s - 1, -s * .6 - 1, s * 2 + 2, s * 1.2 + 2); g.fillStyle = TON(['#a89878', '#8d7a60', '#7d5140', '#b8ab8c'][R() * 4 | 0], l); g.fillRect(-s, -s * .6, s * 2, s * 1.2); g.restore(); }
    for (let i = 0; i < 3; i++) { const x = a + 14 + R() * (c - a - 28), y = b + 6 + R() * (d - b - 12), w = R() * 3; g.save(); g.translate(x, y); g.rotate(w); g.fillStyle = '#100e0c'; g.fillRect(-26, -4, 52, 8); g.fillStyle = TON('#4a3a2c', l); g.fillRect(-25, -2.6, 50, 5.2); g.restore(); } }
}
/* ===== ZU FUSS: Bilder vom Landefeld bei Vollmond, September 1942 =====
   Das Stoppelfeld, der Wind im Rauch und in den Halmen, die Lampen, die Radspuren und die Westland Lysander von oben. Regeln in 09-landefeld.js
   Maße der Lysander: Spannweite 15,24 m, Länge 9,29 m, bei 18 Punkten je Meter 274 und 167. Die Fläche ist an der Wurzel schmal und außen breit, davor stehen die Radverkleidungen, links hinten hängt die feste Leiter. */
Object.assign(HELM40, {
  /* Käppi der Gendarmerie von oben: flacher Deckel, Schirm, heller Rand */
  kepi42(q, x, y, ink, c, k, T) { q(x - .4, y, 7.6, ink); k.fillStyle = ink; k.beginPath(); k.ellipse(x + 5.6, y, 3.2, 5.4, 0, 0, 7); k.fill(); q(x - .4, y, 6.4, c('#c9c2ae')); q(x - .8, y, 5.4, c(T.kopf)); q(x - 1, y, 1.2, c('#c9c2ae')); },
});
const rad_ = (k, c, INK) => { for (const [f, b] of [[INK, 5.4], [c('#5c5f5e'), 2.8]]) { k.strokeStyle = f; k.lineWidth = b; k.lineCap = 'round'; k.beginPath(); k.moveTo(-26, 14); k.lineTo(24, 14); k.stroke(); k.beginPath(); k.moveTo(15, 6); k.lineTo(13, 23); k.stroke(); } k.fillStyle = INK; k.beginPath(); k.ellipse(-10, 14, 6, 4, 0, 0, 7); k.fill(); };
Object.assign(TRACHT, {
  held42: { mantel: '#5b5446', arm: '#686052', hose: '#3e3a31', kopf: '#4a4a44', baske: 1, haut: '#b79a7c' }, heldin42: { mantel: '#5b5446', arm: '#686052', hose: '#3f3830', kopf: '#6d5a48', haut: '#c3a58a', helmform: 'knoten' },
  toinette42: { mantel: '#3f5566', arm: '#4b6273', hose: '#2f3a44', kopf: '#6a3f2c', haut: '#c8aa8e', helmform: 'knoten' }, julien42: { mantel: '#7a6a4a', arm: '#87775a', hose: '#454034', kopf: '#2c241c', haut: '#c3a58a' }, armand42: { mantel: '#33353a', arm: '#3e4046', hose: '#26282c', kopf: '#4d4a45', hut: 1, band: '#1b1b1c', haut: '#b79a7c' },
  colette42: { mantel: '#8a4438', arm: '#96503f', hose: '#4b3a34', kopf: '#a8885a', haut: '#cbab8e', klein: 1 }, neue42: { mantel: '#6d6a5c', arm: '#7a7768', hose: '#44423a', kopf: '#3b3a36', baske: 1, haut: '#b2947a' },
  gend42: { mantel: '#2c3140', arm: '#363c4d', hose: '#20232d', kopf: '#262a36', haut: '#b2947a', gurt: '#4b3524', helmform: 'kepi42' }, gendrad42: { mantel: '#2c3140', arm: '#363c4d', hose: '#20232d', kopf: '#262a36', haut: '#b2947a', gurt: '#4b3524', helmform: 'kepi42', extra: rad_ },
});
Object.assign(KASTEN, {
  /* Offenes Gatter: fünf Latten, zur Seite geschwenkt */
  gatter42(k, [a, b, c, d], { INK, linie }) { const q = c - a > d - b; for (let i = 0; i < 4; i++) { const u = (q ? b : a) + 1.5 + i * ((q ? d - b : c - a) - 3) / 3; q ? linie(k, a, u, c, u, 3.4, 'gleich', INK) : linie(k, u, b, u, d, 3.4, 'gleich', INK); q ? linie(k, a + 1, u - .3, c - 1, u - .3, 1.7, 'gleich', '#8f8268') : linie(k, u - .3, b + 1, u - .3, d - 1, 1.7, 'gleich', '#8f8268'); } },
  /* Pappel: nur der Stamm, die Krone kommt aus laub */
  pappel42(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x + 4, y + 5, 20, 18, 12), 'rgba(9,11,9,.45)'); flaeche(k, rund(x, y, 6, 6, 9), INK); flaeche(k, rund(x - .5, y - .5, 4.4, 4.4, 9), '#6b5d47'); },
});
/* Stoppelfeld: Reihen kurzer Halme, dazwischen trockene Erde */
function stoppelBild(k, [a, b, c, d], { R, voll, linie }) {
  voll(a, b, c, d, 'rgba(158,138,90,.8)'); for (let x = a + 5; x < c - 2; x += 10.5) for (let y = b + R() * 8; y < d - 4; y += 7 + R() * 9) linie(k, x + (R() - .5) * 3, y, x + (R() - .5) * 5, y - 3 - R() * 3.4, 1.5, 'gleich', ['rgba(214,198,146,.75)', 'rgba(96,80,46,.7)', 'rgba(186,166,112,.75)'][R() * 3 | 0]);
}
const MONDK_ = ['#0c0e11', '#22272e', '#2d343d', '#59656f', '#8c9aa3'];
/* Die Lysander, Nase in Richtung +x. s = 1 am Boden */
function lysander_(k, f, t, steht) {
  const [INK, F, F2, H, G_] = MONDK_, p = (l, c, b = 0) => { k.beginPath(); for (const q of l) k.lineTo(...q); k.closePath(); if (b) { k.lineWidth = b; k.strokeStyle = INK; k.lineJoin = 'round'; k.stroke(); } k.fillStyle = c; k.fill(); }, li = (a, b, c, d, f, w = 1) => { k.strokeStyle = f; k.lineWidth = w; k.beginPath(); k.moveTo(a, b); k.lineTo(c, d); k.stroke(); }, o = (x, y, a, b, c, w = 0) => { k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); if (w) { k.lineWidth = w; k.strokeStyle = INK; k.stroke(); } k.fillStyle = c; k.fill(); };
  for (const q of [-1, 1]) { o(34, 27 * q, 17, 6.4, F2, 4); li(22, 25 * q, 46, 25 * q, H, 1.2); o(47, 27 * q, 3, 4.4, '#101215'); } // Radverkleidungen vor der Fläche
  if (steht) { for (const [w, c] of [[5, INK], [2.4, '#8b8674']]) { li(-34, -8, -34, -20, c, w); li(-26, -8, -26, -20, c, w); for (const y of [-11, -15, -19]) li(-34, y, -26, y, c, w * .7); } }
  p([[-88, 4], [-92, 38], [-99, 42], [-109, 39], [-110, 4], [-110, -4], [-109, -39], [-99, -42], [-92, -38], [-88, -4]], F, 4.4); li(-100, 5, -101, 38, H, 1); li(-100, -5, -101, -38, H, 1);
  p([[52, 11], [40, 12.6], [10, 11.6], [-30, 10.6], [-70, 6.6], [-112, 2.6], [-112, -2.6], [-70, -6.6], [-30, -10.6], [10, -11.6], [40, -12.6], [52, -11]], F, 4.6); p([[36, 8], [8, 7.4], [-40, 6], [-104, 1.4], [-104, -.6], [-40, 1], [8, 1.4], [36, 1.6]], F2);
  for (const q of [-1, 1]) { const l = [[21, 9], [27, 34], [27, 60], [20, 112], [13, 131], [3, 137], [-7, 128], [-14, 92], [-16, 58], [-9, 26], [-5, 9]].map(([x, y]) => [x, y * q]); p(l, F, 4.6); p([[20, 12], [25, 36], [25, 60], [18, 111], [12, 128], [8, 126], [12, 60], [12, 36], [10, 12]].map(([x, y]) => [x, y * q]), F2); li(-5, 28 * q, -10, 60 * q, INK, 1.4); li(-10, 60 * q, -8, 122 * q, INK, 1.4); li(24, 62 * q, -14, 62 * q, 'rgba(8,10,12,.7)', 1); li(21, 12 * q, 26, 58 * q, H, 1.5); li(26, 60 * q, 19, 112 * q, H, 1.5); /* Kokarde für die Nacht: matt Rot und Blau */ o(4, 104 * q, 11, 11, '#1f2b45'); o(4, 104 * q, 5, 5, '#5a2a24'); }
  p([[20, 7], [16, 9], [-6, 8.6], [-40, 7.4], [-46, 0], [-40, -7.4], [-6, -8.6], [16, -9], [20, -7]], '#0f1418', 2.4); for (const [a, b] of [[14, 2], [1, -11], [-14, -25]]) { p([[a, 6.4], [b, 6], [b, .8], [a, .8]], '#41525c'); p([[a, -6.4], [b, -6], [b, -.8], [a, -.8]], '#2e3b44'); } if (steht) p([[-22, 7], [-40, 6], [-40, -6], [-22, -7]], '#090b0d'); else { p([[-27, 5.6], [-39, 5], [-39, .8], [-27, .8]], '#38464f'); }
  o(48, 0, 8, 12.4, F2, 3.4); o(52, 0, 4, 9.6, '#14171a'); o(56, 0, 3.4, 3.4, H, 2); li(46, 11, 40, 15, '#7d4a2a', 2.6); const w = t * 60; k.globalAlpha *= .34; o(59, 0, 2.4, 30, G_); k.globalAlpha /= .34; for (const s of [0, 3.14]) li(59, 0, 59 + Math.cos(w + s) * 2, Math.sin(w + s) * 29, 'rgba(20,24,28,.85)', 3);
  li(-112, 0, -84, 0, INK, 3.4); li(-111, 0, -86, 0, H, 1.6);
}
/* Unter den Figuren: Wind in den Halmen, Spuren, Lampen, Kreise, wo Lampe A stehen kann */
function mondBild(S) {
  const L = S.lf, D = S.D.feld, w = L.w, t = S.t, P = .5 + .5 * Math.sin(t * 3), nah = (x, y) => Math.abs(x - A.k.x) < 300 && Math.abs(y - A.k.y) < 560;
  g.lineCap = 'round'; for (let i = 0; i < 46; i++) { const u = (t * .16 * (.8 + (i * .37 % 1) * .5) + i * .618) % 1, e = i * 7919 + Math.floor(t * .16 * (.8 + (i * .37 % 1) * .5) + i * .618) * 131, x = A.k.x - 230 + (e * 37 % 460), y = A.k.y - 460 + (e * 61 % 920) + w * (u - .5) * 190; if (!imFeld_(S, x, y)) continue; g.strokeStyle = `rgba(226,216,176,${.2 * Math.sin(u * 3.14)})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - w * 17, x + 1, y - w * 38); g.stroke(); }
  for (const [x, y, a, z] of L.spur) if (nah(x, y)) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = z ? 'rgba(20,17,12,.16)' : 'rgba(16,13,9,.5)'; if (z) { for (const [p, q] of [[-6, -27], [4, -20], [-2, 24], [7, 30]]) { g.beginPath(); g.ellipse(p, q, 3.4, 2.4, 0, 0, 7); g.fill(); } } else for (const q of [-27, 27]) g.fillRect(-10, q - 3.4, 20, 6.8); g.restore(); }
  if (S.w.feld_ && !L.a) for (const y of D.enden) if (nah(D.x, y)) { g.strokeStyle = `rgba(236,228,207,${.35 + P * .35})`; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); g.arc(D.x, y, 34 + P * 3, 0, 7); g.stroke(); g.setLineDash([]); }
  [L.a, L.b, L.c].forEach((q, i) => { if (!q || !nah(...q)) return; const [x, y] = q; g.strokeStyle = '#0f0e0d'; g.lineWidth = 4.6; g.beginPath(); g.moveTo(x, y + 9); g.lineTo(x, y - 9); g.stroke(); g.strokeStyle = TON('#8d7a55', klemm(hell(S, x, y, 14) * 1.2 + .1, 0, 1)); g.lineWidth = 2.4; g.stroke(); g.fillStyle = '#0f0e0d'; g.beginPath(); g.arc(x, y - 9, 5, 0, 7); g.fill(); g.fillStyle = L.an ? '#fff3cf' : '#5c5a50'; g.beginPath(); g.arc(x, y - 9, 3.4, 0, 7); g.fill(); if (L.an) { const v = g.createRadialGradient(x, y - 9, 0, x, y - 9, 46); v.addColorStop(0, 'rgba(255,236,186,.8)'); v.addColorStop(1, 'rgba(255,236,186,0)'); g.fillStyle = v; g.beginPath(); g.arc(x, y - 9, 46, 0, 7); g.fill(); } else W2.schreib('ABC'[i], x + 11, y - 2, 15, 'hand', 'rgba(236,228,207,.75)', 'left', 600); });
  const T = arbeitHier(S); if (T && T.id.startsWith('lf_') && S.werk[T.id]) { const h = S.held; g.strokeStyle = '#d9b878'; g.lineWidth = 3.6; g.beginPath(); g.arc(h.x, h.y, 25, -1.57, -1.57 + 6.283 * S.werk[T.id] / T.dauer); g.stroke(); }
  if (S.kuh_ === 'folgt') { const k = kuehe_(S)[0], h = S.held; if (k) { g.strokeStyle = '#17140f'; g.lineWidth = 2; g.beginPath(); g.moveTo(h.x - Math.cos(h.a) * 6, h.y - Math.sin(h.a) * 6); g.quadraticCurveTo((h.x + k.x) / 2 + 5, (h.y + k.y) / 2 + 7, k.x + Math.cos(k.a) * 26, k.y + Math.sin(k.a) * 26); g.stroke(); } }
  if (L.blink > 0) { const h = S.held, v = g.createRadialGradient(h.x, h.y, 0, h.x, h.y, 60); v.addColorStop(0, 'rgba(255,244,210,.95)'); v.addColorStop(.2, 'rgba(255,236,186,.5)'); v.addColorStop(1, 'rgba(255,236,186,0)'); g.fillStyle = v; g.beginPath(); g.arc(h.x, h.y, 60, 0, 7); g.fill(); }
}
/* Über den Köpfen: Rauch aus dem Schornstein, das Flugzeug mit seinem Schatten */
function mondOben(S) {
  const L = S.lf, D = S.D.feld, f = L.flug, [rx, ry] = D.rauch; if (Math.abs(rx - A.k.x) < 420 && Math.abs(ry - A.k.y) < 760) for (let i = 0; i < 13; i++) { const u = (S.t * .075 + i / 13) % 1, y = ry + L.w * u * 260, x = rx + Math.sin(u * 5 + i * 1.7) * 9 * u + u * 14; g.fillStyle = `rgba(176,182,184,${.3 * (1 - u) * Math.min(1, u * 8)})`; g.beginPath(); g.arc(x, y, 7 + u * 26, 0, 7); g.fill(); }
  if (!f || f.ph === 'weg') return; if (Math.abs(f.y - A.k.y) > 1000) return; const s = 1 + f.h / 700, sx = 10 + f.h * .5, sy = 12 + f.h * .42, umr = [[55, 8], [55, -8], [28, -30], [27, -62], [13, -131], [3, -137], [-14, -92], [-14, -40], [-86, -5], [-92, -38], [-109, -39], [-112, 0], [-109, 39], [-92, 38], [-86, 5], [-14, 40], [-14, 92], [3, 137], [13, 131], [27, 62], [28, 30]];
  g.save(); g.translate(f.x + sx, f.y + sy); g.rotate(f.a); g.fillStyle = `rgba(6,8,10,${.44 - Math.min(.24, f.h / 900)})`; g.beginPath(); for (const q of umr) g.lineTo(...q); g.fill(); g.restore();
  g.save(); g.translate(f.x, f.y); g.rotate(f.a); g.scale(s, s); if (['wende', 'rollt', 'kehre', 'aus'].includes(f.ph)) g.rotate(Math.sin(S.t * 13) * .006); lysander_(g, f, S.t, f.ph === 'steht'); g.restore();
  if (f.ph === 'steht' && L.laden?.length) { const [x, y] = leiter_(S), P = .5 + .5 * Math.sin(S.t * 4); g.strokeStyle = `rgba(255,240,205,${.45 + P * .45})`; g.lineWidth = 2.6; g.setLineDash([5, 6]); g.beginPath(); g.arc(x, y, 30 + P * 3, 0, 7); g.stroke(); g.setLineDash([]); }
}
/* Anzeigen: Schritte, das verabredete Zeichen, die Zeit am Boden, die Antwort von oben */
function mondZeichen(S) {
  const L = S.lf, D = S.D.feld, h = S.held, o = oben(), f = L.flug, [x, y] = schirm(h.x, h.y), wort = (t, y, gr, c = '#d9b878') => { W2.schreib(t, 241.4, y + 1.4, gr, 'jost', INK_, 'center', 800); W2.schreib(t, 240, y, gr, 'jost', c, 'center', 800); };
  if (S.w.feld_ && L.a && !L.c && !L.motor && Math.hypot(h.x - L.a[0], h.y - L.a[1]) > 40) { const n = Math.max(0, Math.round(schritt_(S, h.x, h.y))), [a, b] = L.b ? D.quer : D.weit, ok = n >= a && n <= b, quer = L.b ? h.x > L.b[0] ? 'nach Osten' : 'nach Westen' : ''; if (n > 1) { const t = `${n} Schritte${quer && ' ' + quer}`; W2.schreib(t, x + 1.4, y + 47.4, 17, 'jost', INK_, 'center', 800); W2.schreib(t, x, y + 46, 17, 'jost', ok ? '#d9b878' : '#ece4cf', 'center', 800); } }
  if (L.morse) { const m = [...D.ruft], q = unten() - 118; let X = 240 - m.length * 17; g.fillStyle = 'rgba(12,11,10,.6)'; g.fillRect(X - 44, q - 20, m.length * 34 + 66, 40); W2.schreib(LETTER41[D.ruft], X - 26, q + 8, 24, 'jost', '#ece4cf', 'center', 800); m.forEach((z, i) => { g.strokeStyle = i < L.m.length ? '#ffe9b0' : 'rgba(236,228,207,.32)'; g.lineCap = 'round'; g.lineWidth = 8; g.beginPath(); const c = X + 12 + i * 34; z === '.' ? (g.moveTo(c, q), g.lineTo(c + .1, q)) : (g.moveTo(c - 8, q), g.lineTo(c + 8, q)); g.stroke(); }); if (L.m && L.mt) { g.fillStyle = '#d9b878'; g.fillRect(X - 44, q + 18, (m.length * 34 + 66) * L.mt / 1.7, 2.4); } if (L.falsch && S.t - L.falsch < 1.4) wort('NOCH EINMAL VON VORN', q - 30, 14, '#d9674a'); }
  /* Seine Antwort: eine Lampe am Himmel, dort, wo er herkommt */
  const an = L.gesendet && L.motor === 2 && !L.an ? S.t - (L.antwort || L.antwort_ || 0) : -1; if (an > -1.6 && an < 5 && (L.antwort || L.antwort_)) { const u = an + 1.6, z = [...D.antwort]; let v = 0, hellt = 0; for (const c of z) { const d = c === '.' ? .18 : .5; if (u >= v && u < v + d) hellt = 1; v += d + .22; } const X = 240, Y = L.dir < 0 ? unten() - 170 : o + 130; if (hellt) { const q = g.createRadialGradient(X, Y, 0, X, Y, 54); q.addColorStop(0, 'rgba(255,250,232,1)'); q.addColorStop(.14, 'rgba(255,240,200,.75)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.beginPath(); g.arc(X, Y, 54, 0, 7); g.fill(); } }
  if (f && ['steht', 'fest'].includes(f.ph)) { const n = Math.floor(L.uhr), t = `${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; W2.schreib('Am Boden', 14, o + 94, 14.5, 'jost', '#b8a888', 'left', 800); W2.schreib(t, 90, o + 95, 19, 'jost', n > D.warte * .7 ? '#d9674a' : '#d9b878', 'left', 800); }
}
function feldton(S) {
  const L = S.lf, f = L.flug, h = S.held, m = L.motor; let v = 0, r = 1.05, lp_ = 900; if (m === 1) { v = klemm(L.mott / 7, 0, 1) * .55; } if (f && f.ph !== 'weg') { const d = Math.hypot(f.x - h.x, f.y - h.y), nahe = klemm(1.05 - d / 1500, .05, 1); v = nahe * ({ anflug: .5, aus: .4, start: 1, steht: .42, fest: .42 }[f.ph] || .55); r = { anflug: .8, start: 1.3, steht: .52, fest: .6, aus: .56 }[f.ph] || .8; lp_ = 700 + nahe * 3200; } else if (m === 2) { v = .1 + klemm(L.mott / 9, 0, 1) * .4; r = .95; lp_ = 700; }
  lp('b_lys', 'k2_motor', { v: A.pause || m === 1 ? 0 : v, r, lp: lp_ }); lp('b_fremd', 'k2_bomber', { v: A.pause || m !== 1 ? 0 : v, r: 1, lp: 520 });
}
Object.assign(KLANG, {
  /* Grillen im September */
  k2_grille: [1, 3.2, { b: 'sfx', g: .16, n: 1, loop: 1 }, R => { const G = Array.from({ length: 5 }, () => [4100 + R() * 900, R(), .55 + R() * .3, .3 + R() * .7]); return t => G.reduce((s, [f, p, d, v]) => { const u = ((t / (3.2 / Math.round(3.2 / d)) + p) % 1) * d, w = u % .034; return u < .3 ? s + Math.sin(6.283 * f * t) * v * Math.min(1, w * 260) * Math.max(0, 1 - w / .026) : s; }, 0); }],
});
const halm_ = (S, f) => { for (let i = 0; i < 16; i++) A.teile.push({ a: 'korn', x: f.x + (Math.random() - .5) * 16, y: f.y + (Math.random() - .5) * 8, vx: (Math.random() - .5) * 26, vy: S.lf.w * (90 + Math.random() * 130), r: 1.1 + Math.random() * 1.2, t: 0, d: .9 + Math.random() * .9, l: .5, h: 1 }); };
const staub_ = (f, n, b) => { for (let i = 0; i < n; i++) A.teile.push({ a: 'rauch', x: f.x + (Math.random() - .5) * b, y: f.y + (Math.random() - .5) * 20, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 30, r: 4, w: 18, t: 0, d: .9 + Math.random(), l: .35, z: .24 }); };
Object.assign(TONFX, {
  gras43: (S, f) => { halm_(S, f); klang(S, 'k2_kriech', f.x, f.y, { r: 1.9, v: .5, weit: 200 }); }, stock43: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .7, v: .9, weit: 300 }), blink43: () => snd('k2_knack', { v: .3, r: 2.2 }), leiter43: (S, f) => { klang(S, 'k2_schritt', f.x, f.y, { r: 1.5, v: .9, weit: 400 }); klang(S, 'k2_schritt', f.x, f.y, { r: 1.7, v: .7, weit: 400, dl: .16 }); },
  aufsetz43: (S, f) => { staub_(f, 14, 60); klang(S, 'boomL', f.x, f.y, { v: .4, r: 1.6, weit: 1600 }); klang(S, 'k2_kriech', f.x, f.y, { r: .6, v: 1.2, weit: 1500, dl: .12 }); }, fest43: (S, f) => { staub_(f, 18, 70); klang(S, 'k2_kriech', f.x, f.y, { r: .4, v: 1.4, weit: 1500 }); klang(S, 'boomL', f.x, f.y, { v: .35, r: 1.2, weit: 1500 }); },
});
/* ===== ZU FUSS: Bilder zum Osten (Cholm, Stalingrad, Welikije Luki) =====
   Winter von oben: Trachten mit Decken und Filz, Schneehemden, Ruinen mit Schnee auf den Mauerkronen, Öfen aus Fässern, der Brunnen mit den tanzenden Kindern, Panzer unter Schnee, dazu Eisblumen am Bildrand,
   die wachsen, wenn Hannes friert, und Schneetreiben. Regeln dazu in 09-kaelte.js */
Object.assign(HELM40, {
  /* Pelzmütze mit heruntergeklappten Ohren */
  uschanka(q, x, y, ink, c, k, T) { k.fillStyle = ink; k.beginPath(); k.ellipse(x - .6, y, 7.4, 9, 0, 0, 7); k.fill(); q(x + 3, y, 4, c(T.haut)); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x - 1, y, 6, 7.6, 0, 0, 7); k.fill(); q(x - 1.6, y, 4.2, c(T.innen || '#8c7a5c')); k.strokeStyle = ink; k.lineWidth = .9; k.beginPath(); k.arc(x - 1.6, y, 4.3, 0, 7); k.stroke(); q(x + 2.6, y, 1.1, '#8f2c1c'); },
  /* Kapuze des Schneehemds über der Mütze */
  kapuze(q, x, y, ink, c, k, T) { q(x - .8, y, 8.2, ink); q(x + 3.2, y, 3.8, c(T.haut)); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x - 1.6, y, 6.6, 6.9, 0, 0, 7); k.fill(); k.strokeStyle = c('#8f979c'); k.lineWidth = 1; k.beginPath(); k.moveTo(x - 8, y); k.lineTo(x + 1, y); k.stroke(); },
  /* Wollschal um Kopf und Ohren, die Feldmütze darüber */
  wickel(q, x, y, ink, c, k, T) { k.fillStyle = ink; k.beginPath(); k.ellipse(x - .3, y, 7.4, 8.4, 0, 0, 7); k.fill(); q(x + 3.4, y, 3.4, c(T.haut)); k.fillStyle = c(T.tuch || '#8d8471'); k.beginPath(); k.ellipse(x - .8, y, 6.2, 7.2, 0, 0, 7); k.fill(); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x - 1, y, 5.4, 4.6, 0, 0, 7); k.fill(); k.strokeStyle = ink; k.lineWidth = .9; k.stroke(); },
  /* Stahlhelm, mit Kalk weiß gestrichen */
  kalk(q, x, y, ink, c, k, T) { q(x, y, 9.3, ink); k.beginPath(); k.ellipse(x - 1.4, y, 8.4, 7.8, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); k.strokeStyle = c('#6f766e'); k.lineWidth = 1.3; for (const [a, b] of [[.4, 1.3], [2.2, 3], [4.1, 5.2]]) { k.beginPath(); k.arc(x - 1, y, 5.6, a, b); k.stroke(); } q(x - 2, y - 1.6, 1.8, c('#eef0ec')); },
  /* Umschlagtuch, das über die Schultern fällt */
  tuch(q, x, y, ink, c, k, T) { k.fillStyle = ink; k.beginPath(); k.ellipse(x - 4, y, 9.6, 10.4, 0, 0, 7); k.fill(); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x - 4, y, 8.2, 9, 0, 0, 7); k.fill(); q(x, y, 5.8, ink); q(x - .2, y, 4.8, c(T.kopf)); q(x + 3, y, 3.2, c(T.haut)); k.strokeStyle = c(T.falte || '#6a665f'); k.lineWidth = 1.1; for (const v of [-5, 0, 5]) { k.beginPath(); k.moveTo(x - 11, y + v); k.lineTo(x - 4, y + v * .5); k.stroke(); } },
});
const decke_ = f => (k, c, INK) => { k.fillStyle = INK; k.beginPath(); for (const [x, y] of [[4, -10], [5, 0], [4, 10], [-5, 11.6], [-9.6, 5], [-10.4, -4], [-6, -11.4]]) k.lineTo(x, y); k.closePath(); k.fill(); k.fillStyle = c(f); k.beginPath(); for (const [x, y] of [[3, -8.8], [3.8, 0], [3, 8.8], [-4.6, 10.2], [-8.2, 4.4], [-9, -3.6], [-5.4, -10]]) k.lineTo(x, y); k.closePath(); k.fill(); k.strokeStyle = 'rgba(20,16,12,.45)'; k.lineWidth = 1; for (const [a, b, u, v] of [[-7, -5, 2, -4], [-8, 1, 3, 2], [-6, 7, 1, 6]]) { k.beginPath(); k.moveTo(a, b); k.lineTo(u, v); k.stroke(); } };
Object.assign(TRACHT, {
  /* Stalingrad 1943: Hannes im Fliegermantel, eine Decke darüber; Landser, Sanitätsunteroffizier, der Junge mit Zeitungspapier um die Füße, Feldgendarmen mit Ringkragen, der Zahlmeister im Pelzkragen */
  held43: { mantel: '#59636b', arm: '#646f77', hose: '#454d54', kopf: '#4e5a66', haut: '#b79a7c', tuch: '#9a8a6a', schal: '#9a8a6a', helmform: 'wickel', extra: decke_('#7d7460') },
  kessel43: { mantel: '#666a5c', arm: '#707565', hose: '#4c5048', kopf: '#5f6458', haut: '#a98c70', helmform: 'wickel', extra: decke_('#6d6857') }, kessel43b: { mantel: '#5d6153', arm: '#686d5d', hose: '#474b41', kopf: '#575b4e', tuch: '#7a4c42', haut: '#a48a70', helmform: 'wickel' }, kessel43c: { mantel: '#6b6a5c', arm: '#75745f', hose: '#4a4b42', kopf: '#d0ccbd', haut: '#a48a70', verband: 1, extra: decke_('#58584c') },
  sani43: { mantel: '#5d6153', arm: '#686d5d', hose: '#474b41', kopf: '#575b4e', tuch: '#c9c2ae', haut: '#a98c70', helmform: 'wickel', extra: (k, c, INK, glied) => { glied([[.4, -8.6], [3.6, -9.8]], 4.6, '#d9d3c2'); k.fillStyle = '#8f2c1c'; k.fillRect(1.2, -10.6, 1.4, 3); k.fillRect(.4, -9.8, 3, 1.3); } },
  anton43: { mantel: '#6a6d60', arm: '#757868', hose: '#b9b29c', kopf: '#5f6458', tuch: '#8a7f68', haut: '#b99c80', helmform: 'wickel' },
  kette43: { mantel: '#5b6153', arm: '#666d5d', hose: '#42473d', kopf: '#c4c8c0', haut: '#a98c6e', gurt: '#2c261d', helmform: 'kalk', extra: (k, c, INK) => { k.strokeStyle = INK; k.lineWidth = 3.4; k.beginPath(); k.arc(.5, 0, 5.6, -.9, .9); k.stroke(); k.strokeStyle = c('#c9c9bd'); k.lineWidth = 1.9; k.beginPath(); k.arc(.5, 0, 5.6, -.8, .8); k.stroke(); } },
  zahl43: { mantel: '#6d7264', arm: '#787d6e', hose: '#3f443b', kopf: '#59604f', muetze: 1, haut: '#c0a386', kragen: '#6b5136' },
  /* Rote Armee: Schneehemd über der Wattejacke, Steppjacke mit Pelzmütze */
  rot43: { mantel: '#c2c9cb', arm: '#ccd2d3', hose: '#b3babd', kopf: '#c8cfd0', haut: '#b2947a', gurt: '#5b4a35', helmform: 'kapuze' }, rot43b: { mantel: '#8a7f5f', arm: '#958a69', hose: '#6d6549', kopf: '#6b5a45', haut: '#b2947a', gurt: '#4a3a28', helmform: 'uschanka' },
  /* Cholm 1942: der junge Rotarmist, zu großer Mantel, Pelzmütze; ein Posten im geliehenen Pelz */
  mitja42: { mantel: '#7d7355', arm: '#887e5f', hose: '#5f5842', kopf: '#6b5a45', haut: '#c9a98c', gurt: '#4a3a28', helmform: 'uschanka' }, posten42: { mantel: '#8d8877', arm: '#98937f', hose: '#4b4e44', kopf: '#c4c8c0', haut: '#a98c70', gurt: '#3a342a', helmform: 'kalk', extra: decke_('#6b5c47') },
  /* Bewohner: die Klavierlehrerin, ihre Mutter, die Kinder */
  praskowja: { mantel: '#4a4044', arm: '#554a4f', hose: '#3a3236', kopf: '#8b867c', falte: '#5f5a52', haut: '#c3a58a', helmform: 'tuch' }, baba43: { mantel: '#33302f', arm: '#3c3938', hose: '#2a2827', kopf: '#4a4642', falte: '#2f2c2a', haut: '#b2947a', helmform: 'tuch' },
  sina43: { mantel: '#6d5a4a', arm: '#786453', hose: '#4a4038', kopf: '#a05a48', falte: '#6f3a30', haut: '#cbab8e', helmform: 'tuch', klein: 1 }, kolja43: { mantel: '#7d745c', arm: '#887e65', hose: '#4c473a', kopf: '#6b5a45', haut: '#cbab8e', helmform: 'uschanka', klein: 1 },
});
/* Neue Waffen von oben. Die alten zeichnet mensch() selbst */
const WAFFENBILD = {
  ppsch(glied, oval) { glied([[-9, 0], [3, 0]], 3, '#7a4c2c'); glied([[3, 0], [15, 0]], 3, '#5a5c5a'); oval(5, 1.6, 4.4, 4, '#4a4c4a', 1); }, mosin(glied) { glied([[-9, 0], [12, 0]], 2.4, '#7a5232'); glied([[12, 0], [23, 0]], 1.2, '#55575a'); glied([[23, 0], [29, .6]], .7, '#9a9d9c'); },
};
const SINN_ = {
  feuer(l) { g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-13, 10, -9, -2, -3, -6); g.bezierCurveTo(-4, 0, 0, 0, 1, -3); g.bezierCurveTo(2, -8, 0, -11, -1, -14); g.bezierCurveTo(9, -10, 13, 8, 0, 12); g.stroke(); l([-10, 14], [10, 14]); }, brot() { g.beginPath(); g.ellipse(0, 1, 13, 8, 0, 0, 7); g.fill(); g.strokeStyle = '#14110e'; g.lineWidth = 2; for (const x of [-5, 0, 5]) { g.beginPath(); g.moveTo(x - 1.6, -4); g.lineTo(x + 1.6, 4); g.stroke(); } },
  schlitten(l) { l([-14, 5], [10, 5], [15, 0]); l([-12, -1], [8, -1]); l([-8, -1], [-8, 5]); l([4, -1], [4, 5]); g.lineWidth = 1.6; l([15, 0], [19, -9]); }, ohr() { g.beginPath(); g.arc(0, -2, 8, 3.4, 7.2); g.quadraticCurveTo(6, 6, 1, 7); g.quadraticCurveTo(-1, 12, -5, 10); g.stroke(); g.beginPath(); g.arc(0, -2, 3.4, 3.4, 7); g.stroke(); }, stern(l) { for (let i = 0; i < 2; i++) { g.beginPath(); for (let q = 0; q < 3; q++) { const w = q * 2.094 + i * 3.1416 - 1.571; g.lineTo(Math.cos(w) * 11, Math.sin(w) * 11); } g.closePath(); g.stroke(); } },
};
/* Kellerboden: Ziegel und gestampfte Erde, keine Dielen. karte.keller [[x0, y0, x1, y1]] zusätzlich zu dielen */
function kellerBoden(k, D, { R, INK, voll, linie }) { for (const [a, b, c, d] of D.keller) { voll(a, b, c, d, '#4d4740'); for (let y = b; y < d; y += 11) for (let x = a - ((y / 11 | 0) % 2 ? 11 : 0); x < c; x += 22) { const u = Math.max(a, x), v = Math.min(c, x + 20.6); if (v - u > 2 && R() < .86) voll(u, y, v, Math.min(d, y + 9.8), ['#5f564b', '#574f45', '#665b4f', '#50483f'][R() * 4 | 0]); } for (let i = 0; i < (c - a) * (d - b) / 900; i++) { const x = a + 4 + R() * (c - a - 12), y = b + 4 + R() * (d - b - 10), w = R() * 3; linie(k, x, y, x + Math.cos(w) * 9, y + Math.sin(w) * 5, 1.2, 'gleich', R() < .5 ? '#a08f6a' : 'rgba(18,15,12,.7)'); } } }
const schnee_ = (k, H, a, b, c, d, n = 1) => { const { R, flaeche } = H; for (let i = 0; i < (c - a) * (d - b) / 620 * n; i++) { const r = 5 + R() * 15, x = a + r + R() * Math.max(1, c - a - 2 * r), y = b + r * .6 + R() * Math.max(1, d - b - 1.2 * r), w = R() * 3, m = 11, p = []; for (let q = 0; q < m; q++) { const v = q * 6.283 / m, s = r * (.5 + R() * .55); p.push([klemm(x + Math.cos(v) * s * Math.cos(w) - Math.sin(v) * s * .5 * Math.sin(w), a, c), klemm(y + Math.cos(v) * s * Math.sin(w) + Math.sin(v) * s * .5 * Math.cos(w), b, d)]); } flaeche(k, p, R() < .55 ? '#bac6d0' : '#a3b0bc'); } };
Object.assign(KASTEN, {
  /* Ausgebranntes Haus: Außenmauern mit Schnee auf der Krone, innen Schutt, Träger, leere Schächte */
  ruine43(k, [a, b, c, d], H) {
    const { R, INK, voll, linie, rand } = H, w = 13; voll(a, b, c, d, '#23211f'); for (let i = 0; i < (c - a) * (d - b) / 300; i++) { const x = a + w + R() * (c - a - 2 * w - 12), y = b + w + R() * (d - b - 2 * w - 8), q = R(); k.save(); k.translate(x, y); k.rotate(R() * 3); voll(-5, -3, 5, 3, q < .5 ? '#6b4739' : q < .8 ? '#4a433c' : '#7e6d58'); k.restore(); } schnee_(k, H, a + w, b + w, c - w, d - w, .9);
    for (let i = 0; i < Math.max(2, (c - a) * (d - b) / 9000); i++) { const x = a + 24 + R() * (c - a - 60), y = b + 24 + R() * (d - b - 60), v = R() * 3.1, l = 40 + R() * 60, X = klemm(x + Math.cos(v) * l, a + w, c - w), Y = klemm(y + Math.sin(v) * l, b + w, d - w); linie(k, x, y, X, Y, 7, 'gleich', INK); linie(k, x, y - .8, X, Y - .8, 4, 'gleich', '#4a3a2c'); linie(k, x, y - 2.2, X, Y - 2.2, 1.8, 'gleich', '#c2ccd4'); }
    const m = (x0, y0, x1, y1) => { const q = x1 - x0 > y1 - y0; for (let t = 0; t < (q ? x1 - x0 : y1 - y0); t += 9) { const o = R() < .16; if (o) continue; q ? voll(x0 + t, y0, Math.min(x1, x0 + t + 8.4), y1, R() < .5 ? '#7a5140' : '#694536') : voll(x0, y0 + t, x1, Math.min(y1, y0 + t + 8.4), R() < .5 ? '#7a5140' : '#694536'); } q ? voll(x0, y0 + 1, x1, y0 + 6, 'rgba(202,213,222,.8)') : voll(x0 + 1, y0, x0 + 6, y1, 'rgba(202,213,222,.8)'); }; m(a, b, c, b + w); m(a, d - w, c, d); m(a, b, a + w, d); m(c - w, b, c, d);
    if (c - a > 190) { const x = a + (c - a) * (.4 + R() * .2); m(x - 5, b, x + 5, b + (d - b) * .62); } if (d - b > 190) { const y = b + (d - b) * (.4 + R() * .2); m(a, y - 5, a + (c - a) * .58, y + 5); } rand(a, b, c, d, 3.2);
  },
  mauer43(k, [a, b, c, d], { R, INK, voll }) { voll(a - .6, b - .6, c + .6, d + .6, INK); const q = c - a > d - b; for (let t = 0; t < (q ? c - a : d - b); t += 9) q ? voll(a + t + .8, b + 1.2, Math.min(c, a + t + 8.4), d - 1.2, R() < .5 ? '#7a5140' : '#694536') : voll(a + 1.2, b + t + .8, c - 1.2, Math.min(d, b + t + 8.4), R() < .5 ? '#7a5140' : '#694536'); for (let t = 0; t < (q ? c - a : d - b); t += 7) if (R() < .78) q ? voll(a + t, b + 1.5, Math.min(c, a + t + 7), b + (d - b) * (.45 + R() * .2), '#c6d1d9') : voll(a + 1.5, b + t, a + (c - a) * (.45 + R() * .2), Math.min(d, b + t + 7), '#c6d1d9'); },
  /* Der Brunnen am Bahnhof: sechs Kinder aus Gips tanzen um ein Krokodil */
  brunnen43(k, [a, b, c, d], { R, INK, flaeche, rund, strich }) {
    const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 2, r + 2, 30), INK); flaeche(k, rund(x, y, r, r, 30), '#a9aeb0'); flaeche(k, rund(x, y, r - 7, r - 7, 28), INK); flaeche(k, rund(x, y, r - 9, r - 9, 28), '#b9c5ce'); for (let i = 0; i < 26; i++) { const w = R() * 6.28, q = R() * (r - 14); flaeche(k, rund(x + Math.cos(w) * q, y + Math.sin(w) * q, 3 + R() * 7, 2 + R() * 4, 7), R() < .5 ? '#d2dce3' : '#9fadb9'); }
    /* Krokodil */ const kr = (s, f) => { strich(k, [[x - 30, y + 12], [x - 14, y + 4], [x, y]], 7 * s, 'an', f); flaeche(k, rund(x + 2, y - 1, 15 * s, 7.4 * s, 12), f); strich(k, [[x + 12, y - 3], [x + 22, y - 8], [x + 33, y - 12]], 8 * s, 'an', f); }; kr(1.25, INK); kr(1, '#8f968c'); for (let i = 0; i < 6; i++) flaeche(k, rund(x - 8 + i * 5, y + 1 - i * .9, 1.4, 1.4, 5), '#5d645c');
    /* Kinder: Köpfe außen, Arme zum nächsten */ const n = 6, P = Array.from({ length: n }, (_, i) => { const w = i * 6.283 / n + .3; return [x + Math.cos(w) * (r - 20), y + Math.sin(w) * (r - 20), w]; }); for (const [s, f] of [[5.4, INK], [3, '#d5d2c6']]) for (let i = 0; i < n; i++) { if (i === 2) continue; const [p, q] = P[i], [u, v] = P[(i + 1) % n]; strich(k, [[p, q], [(p + u) / 2 + (R() - .5) * 2, (q + v) / 2 + (R() - .5) * 2], [u, v]], s, 'gleich', f); } for (const [u, v, w] of P) { flaeche(k, rund(u, v, 8.6, 8.6, 11), INK); flaeche(k, rund(u, v, 7, 7, 11), '#cfccc0'); flaeche(k, rund(u + Math.cos(w) * 3, v + Math.sin(w) * 3, 4.6, 4.6, 9), INK); flaeche(k, rund(u + Math.cos(w) * 3, v + Math.sin(w) * 3, 3.5, 3.5, 9), '#e2dfd4'); }
  },
  /* Straßenbahn, ausgebrannt */
  tram43(k, [a, b, c, d], H) { const { R, INK, voll, linie, rand } = H; voll(a, b, c, d, '#4e2f28'); const q = c - a > d - b; for (let i = 0; i < 40; i++) { const x = a + R() * (c - a), y = b + R() * (d - b); voll(x, y, Math.min(c, x + 4 + R() * 12), Math.min(d, y + 3 + R() * 8), R() < .5 ? '#2a201d' : '#7a4a38'); } voll(a + 7, b + 7, c - 7, d - 7, '#1d1a19'); if (q) for (let x = a + 14; x < c - 10; x += 13) voll(x, b + 9, x + 5, d - 9, '#5d4632'); else for (let y = b + 14; y < d - 10; y += 13) voll(a + 9, y, c - 9, y + 5, '#5d4632'); schnee_(k, H, a + 2, b + 2, c - 2, d - 2, .8); rand(a, b, c, d, 3); if (q) linie(k, a, (b + d) / 2, c, (b + d) / 2, 2, 'gleich', INK); else linie(k, (a + c) / 2, b, (a + c) / 2, d, 2, 'gleich', INK); },
  /* T-34, liegen geblieben: Wanne mit schrägen Seiten, Ketten, sechseckiger Turm, das Rohr nach vorn. Länge 6,1 m, Breite 3,0 m */
  t34_(k, [a, b, c, d, , , , dreh = .5], H) {
    const { R, INK, voll, linie, flaeche, rund } = H, x = (a + c) / 2, y = (b + d) / 2, w = (c - a) / 2, h = (d - b) / 2; for (const s of [-1, 1]) { voll(x + s * w - (s > 0 ? 10 : 0), y - h, x + s * w + (s > 0 ? 0 : 10), y + h, INK); for (let t = -h + 2; t < h - 3; t += 6) voll(x + s * (w - 5) - 4.2, y + t, x + s * (w - 5) + 4.2, y + t + 4.2, '#5b5c55'); }
    flaeche(k, [[x - w + 11, y - h + 8], [x + w - 11, y - h + 8], [x + w - 9, y + h - 6], [x - w + 9, y + h - 6]], INK); flaeche(k, [[x - w + 13, y - h + 10], [x + w - 13, y - h + 10], [x + w - 11, y + h - 8], [x - w + 11, y + h - 8]], '#5f6a4e'); voll(x - w + 16, y + h * .3, x + w - 16, y + h - 12, '#444d39'); for (let t = 0; t < 4; t++) linie(k, x - w + 18, y + h * .36 + t * 7, x + w - 18, y + h * .36 + t * 7, 1.6, 'gleich', INK); voll(x - 14, y - h + 13, x + 2, y - h + 24, INK); voll(x - 12.5, y - h + 14.5, x + .5, y - h + 22.5, '#6d7859');
    k.save(); k.translate(x, y - h * .08); k.rotate(dreh); linie(k, 0, -14, 0, -h * 1.02, 8, 'gleich', INK); linie(k, -.6, -14, -.6, -h * 1.02 + 2, 4.6, 'gleich', '#59634a'); const T = [[-13, -19], [13, -19], [20, -4], [17, 17], [-17, 17], [-20, -4]]; flaeche(k, T.map(([u, v]) => [u * 1.1, v * 1.1]), INK); flaeche(k, T, '#697556'); flaeche(k, rund(0, 5, 10, 8, 12), INK); flaeche(k, rund(0, 5, 8, 6.2, 12), '#3a4230'); k.restore(); schnee_(k, H, a + 4, b + 6, c - 4, d - 4, .55);
  },
  /* Das Klavier von oben, der Deckel fehlt: Man sieht Hämmer, Saiten und die Tasten */
  klavier43(k, [a, b, c, d], { INK, voll, rand, linie }) { voll(a, b, c, d, '#4b2f20'); voll(a + 3, d - 16, c - 3, d - 9, INK); for (let x = a + 5; x < c - 6; x += 5) linie(k, x, d - 15, x, d - 10, 1.4, 'gleich', '#b9a88a'); voll(a + 3, b + 3, c - 3, d - 18, '#1c1512'); for (let x = a + 6; x < c - 4; x += 3.2) linie(k, x, b + 4, x + 4, d - 19, .7, 'gleich', '#b0935a'); voll(a + 2, d - 8, c - 2, d - 1, '#d9d1ba'); for (let x = a + 6; x < c - 4; x += 4.4) linie(k, x, d - 8, x, d - 1, .8, 'gleich', INK); for (let x = a + 9, i = 0; x < c - 6; x += 4.4, i++) if (![2, 6].includes(i % 7)) voll(x - 1.2, d - 8, x + 1.2, d - 4, INK); rand(a, b, c, d, 2.6); },
  pritsche43(k, [a, b, c, d], { R, INK, voll, brett, rand }) { brett(a, b, c, d, '#6b5a43', 5, d - b > c - a ? 0 : 1); voll(a + 3, b + 3, c - 3, d - 3, R() < .5 ? '#6d6857' : '#58584c'); rand(a, b, c, d, 2); },
  /* Ofen aus einem Benzinfass, mit Rohr */
  fass43(k, [a, b, c, d], { INK, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; linie(k, x, y, x, y - r - 16, 9, 'gleich', INK); linie(k, x - .8, y, x - .8, y - r - 15, 5, 'gleich', '#6f6a62'); flaeche(k, rund(x, y, r, r, 16), INK); flaeche(k, rund(x, y, r - 2.4, r - 2.4, 16), '#6b5a4c'); flaeche(k, rund(x, y, r - 6, r - 6, 14), INK); flaeche(k, rund(x, y, r - 7.4, r - 7.4, 14), '#2a211c'); },
  /* Kistenstapel der Ausgabe, darauf eine Waage */
  ausgabe43(k, [a, b, c, d], { INK, voll, brett, rand, linie, flaeche, rund }) { brett(a, b, c, d, '#8a7350', 5, 1); rand(a, b, c, d, 2.4); const x = (a + c) / 2, y = (b + d) / 2; linie(k, x - 18, y, x + 18, y, 2.4, 'gleich', INK); for (const s of [-1, 1]) { flaeche(k, rund(x + s * 18, y, 7, 7, 12), INK); flaeche(k, rund(x + s * 18, y, 5.6, 5.6, 12), '#b9b19c'); } flaeche(k, rund(x + 18, y, 4, 2.8, 8), '#5b3d25'); voll(a + 8, b + 5, a + 26, b + 15, INK); voll(a + 9, b + 6, a + 25, b + 14, '#5b3d25'); },
  laut43(k, [a, b, c, d], { INK, linie, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; for (const w of [2.2, 1.2]) { flaeche(k, [[x, y], [x + Math.cos(w) * 34 - 12, y + Math.sin(w) * 34], [x + Math.cos(w) * 34 + 12, y + Math.sin(w) * 34]], INK); flaeche(k, [[x, y + 3], [x + Math.cos(w) * 31 - 9, y + Math.sin(w) * 31], [x + Math.cos(w) * 31 + 9, y + Math.sin(w) * 31]], '#7e8279'); } flaeche(k, rund(x, y, 8, 8, 10), INK); flaeche(k, rund(x, y, 6, 6, 10), '#55574f'); },
  /* Ausgebrannte Ju 52: Rumpf und Fläche aus Wellblech, Brandlöcher bis auf die Spanten, Schnee darauf. Spannweite 29,3 m, hier nur, was noch steht */
  ju43_(k, [a, b, c, d, , , , teil = 'rumpf'], H) {
    const { R, INK, voll, linie, flaeche, rund, rand } = H, q = c - a > d - b, x = (a + c) / 2, y = (b + d) / 2;
    if (teil === 'rumpf') { const w = (c - a) / 2, F = s => [[x - 6 - s, b - s], [x + 6 + s, b - s], [x + w + s, b + 34], [x + w + s, y], [x + 9 + s, d + s], [x - 9 - s, d + s], [x - w - s, y], [x - w - s, b + 34]]; flaeche(k, F(1.6), INK); flaeche(k, F(-1), '#596055'); }
    else { voll(a - 1, b - 1, c + 1, d + 1, INK); voll(a + 1.4, b + 1.4, c - 1.4, d - 1.4, '#5b6256'); }
    for (let t = 6; t < (q ? d - b : c - a) - 5; t += 5) q ? linie(k, a + 3, b + t, c - 3, b + t, .8, 'gleich', 'rgba(18,18,16,.55)') : linie(k, a + t, b + 40, a + t + (a + t < x ? 3 : -3), d - 26, .8, 'gleich', 'rgba(18,18,16,.55)');
    if (teil === 'flaeche') { const X = a + (c - a) * .74, Y = y, B = (u, v, f) => { voll(X - u, Y - v, X + u, Y + v, f); voll(X - v, Y - u, X + v, Y + u, f); }; B(21, 7, '#d3d2c6'); B(21, 4.4, '#171614'); }
    for (let i = 0; i < 5; i++) { const f = teil === 'rumpf', u = a + (c - a) * (f ? .34 + R() * .3 : .16 + R() * .6), v = b + (d - b) * (f ? .26 + i * .09 : .2 + R() * .6), r = 8 + R() * (f ? 8 : 13); flaeche(k, rund(u, v, r + 3, r * .8 + 3, 9), '#2b2320'); flaeche(k, rund(u, v, r, r * .7, 9), '#0f0e0d'); for (let j = -1; j < 2; j++) q ? linie(k, u + j * 7, v - r * .7, u + j * 7, v + r * .7, 1.4, 'gleich', '#4e4a44') : linie(k, u - r, v + j * 7, u + r, v + j * 7, 1.4, 'gleich', '#4e4a44'); }
    schnee_(k, H, a + 3, b + (teil === 'rumpf' ? 34 : 3), c - 3, d - (teil === 'rumpf' ? 40 : 3), .8); if (teil === 'flaeche') { rand(a, b, c, d, 2.4); for (const t of [.2]) { const X = a + (c - a) * t; voll(X - 12, d - 2, X + 12, d + 30, INK); voll(X - 10, d, X + 10, d + 28, '#3b3f39'); flaeche(k, rund(X, d + 30, 9, 9, 9), INK); } } else { flaeche(k, rund(x, b + 8, 11, 11, 12), INK); flaeche(k, rund(x, b + 8, 8, 8, 12), '#2d2b28'); voll(x - 9, b + 46, x + 9, b + 66, INK); voll(x - 7, b + 48, x + 7, b + 64, '#22333b'); }
  },
  /* Schneemauer: Blöcke, mit Wasser übergossen, dazwischen Balken */
  wall42(k, [a, b, c, d], { R, INK, voll, linie }) { voll(a - .8, b - .8, c + .8, d + .8, INK); for (let y = b; y < d - 1; y += 13) for (let x = a - ((y - b) / 13 % 2 ? 11 : 0); x < c; x += 23) { const u = Math.max(a, x) + .8, v = Math.min(c, x + 22); if (v - u > 3) { voll(u, y + .8, v, Math.min(d, y + 12.4), ['#a9b7c2', '#97a6b2', '#b8c4cd'][R() * 3 | 0]); if (R() < .3) linie(k, u + 3, y + 4, v - 3, y + 5, 1.2, 'gleich', '#d9e2e8'); } } },
  /* Fallschirm, zusammengefallen, halb zugeschneit */
  schirm42(k, [a, b, c, d], { R, INK, flaeche, linie }) { const x = (a + c) / 2, y = (b + d) / 2, w = (c - a) / 2, h = (d - b) / 2, P = Array.from({ length: 16 }, (_, i) => { const v = i * .3927, s = .72 + R() * .28; return [x + Math.cos(v) * w * s, y + Math.sin(v) * h * s]; }); flaeche(k, P.map(([u, v]) => [u + (u - x) * .04, v + (v - y) * .05]), INK); flaeche(k, P, '#8d938c'); for (let i = 0; i < 16; i += 2) linie(k, x + w * .1, y, P[i][0], P[i][1], 1.2, 'gleich', 'rgba(30,30,28,.6)'); for (let i = 1; i < 16; i += 4) flaeche(k, [[x, y], P[i], P[(i + 1) % 16]], '#b9c2c6'); for (let i = 0; i < 5; i++) linie(k, x - w * .3 + i * 7, y + h * .8, c + 16 + i * 5, d + 26 + R() * 12, .9, 'gleich', '#3b3a35'); },
  /* Abwurfbehälter für Versorgung: Blechzigarre von 3,3 m mit Stoßkopf, liegt verkehrt herum im Trichter */
  bombe42(k, [a, b, c, d, , , , w = 0], { INK, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2; k.save(); k.translate(x, y); k.rotate(w); const F = s => [[-30 - s, -5 - s], [-24, -9 - s], [22, -9 - s], [31 + s, -5], [31 + s, 5], [22, 9 + s], [-24, 9 + s], [-30 - s, 5 + s]]; flaeche(k, F(2), INK); flaeche(k, F(-.4), '#7b8174'); for (const u of [-16, 0, 14]) linie(k, u, -9, u, 9, 1.6, 'gleich', INK); linie(k, -24, -3, 22, -3, 1.4, 'gleich', '#a7ac9e'); for (const s of [-6, 6]) { linie(k, -30, s, -42, s * 1.8, 3, 'gleich', INK); } flaeche(k, rund(-14, 2, 9, 3, 8), '#c6d0d8'); k.restore(); },
});
/* ----- Feuer, Holz, Schlitten ----- */
function scheit_(x, y, a, l, n = 5) { g.save(); g.translate(x, y); g.rotate(a); for (let i = 0; i < n; i++) { const v = (i - (n - 1) / 2) * 4.2, u = (i * 37 % 7) - 3; g.fillStyle = '#0f0e0d'; g.fillRect(-15 + u, v - 2.6, 30, 5.2); g.fillStyle = TON(['#7d6247', '#6a5039', '#8d7152', '#5b4431'][i % 4], l); g.fillRect(-14 + u, v - 1.7, 28, 3.4); } g.restore(); }
function holzBild(S, m) { const l = klemm((m.licht ?? .4) * 1.15 + .08, 0, 1); scheit_(m.x + Math.cos(m.a) * 13, m.y + Math.sin(m.a) * 13, m.a + 1.57, l, 5); }
function kaltBild(S) {
  const h = S.held, nah = q => Math.hypot(q.x - h.x, q.y - h.y) < 620; if (S.ka) { const D = S.D.kalt, k = S.ka;
    for (const q of D.ofen || []) { if (!(k.o[q.id] > 0) || !nah(q)) continue; const f = .8 + .2 * Math.sin(S.t * 13 + q.x), r = 46 * f, n = g.createRadialGradient(q.x, q.y, 2, q.x, q.y, r); n.addColorStop(0, 'rgba(255,190,96,.85)'); n.addColorStop(.3, 'rgba(232,130,54,.42)'); n.addColorStop(1, 'rgba(200,90,30,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = n; g.beginPath(); g.arc(q.x, q.y, r, 0, 7); g.fill(); g.restore(); for (let i = 0; i < 5; i++) { const w = i * 1.257 + S.t * 2.1, v = 3 + 2 * Math.sin(S.t * 9 + i * 2); g.fillStyle = i % 2 ? '#f0b45c' : '#c9612c'; g.beginPath(); g.ellipse(q.x + Math.cos(w) * v, q.y + Math.sin(w) * v * .8, 3.4, 4.6 * f, w, 0, 7); g.fill(); } if (Math.random() < .12) A.teile.push({ a: 'rauch', x: q.x, y: q.y - 24, vx: 9, vy: -16, r: 4, w: 14, t: 0, d: 2.4, l: .55 }); }
    for (const q of D.holz || []) if (!q.unsichtbar && (k.n[q.id] || 0) < (q.n || 1) && nah(q) && offen_(S, q)) scheit_(q.bx ?? q.x, q.by ?? q.y, (q.a ?? .4), klemm(hell(S, q.x, q.y, 16) + .15, 0, 1), 6); for (const [i, q] of k.am.entries()) if (nah(q)) scheit_(q.x, q.y, i * 1.3 + .6, klemm(hell(S, q.x, q.y, 16) + .15, 0, 1), 5); }
  if (S.sl) { const s = S.sl, l = klemm(hell(S, s.x, s.y, 14) * 1.15 + .1, 0, 1); if (s.an) { g.strokeStyle = '#1a1713'; g.lineWidth = 2; g.beginPath(); g.moveTo(s.x + Math.cos(s.a) * 26, s.y + Math.sin(s.a) * 26); g.quadraticCurveTo((s.x + h.x) / 2, (s.y + h.y) / 2 + 3, h.x, h.y); g.stroke(); if (s.v > 6 && (A.kufe = (A.kufe || 0) + s.v * .016) > 9) { A.kufe = 0; for (const o of [-7, 7]) A.spuren.push([s.x - Math.sin(s.a) * o - Math.cos(s.a) * 24, s.y + Math.cos(s.a) * o - Math.sin(s.a) * 24, s.a]); } }
    g.save(); g.translate(s.x, s.y); g.rotate(s.a); const F = q => [[30 + q, 0], [22, -9 - q], [-20, -11 - q], [-28 - q, -8], [-28 - q, 8], [-20, 11 + q], [22, 9 + q]]; for (const [q, f] of [[2, '#0f0e0d'], [0, TON('#bfc6c8', l)]]) { g.fillStyle = f; g.beginPath(); F(q).forEach(p => g.lineTo(...p)); g.closePath(); g.fill(); } g.strokeStyle = 'rgba(20,24,28,.6)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(24, 0); g.lineTo(20, -6); g.lineTo(-24, -7); g.lineTo(-24, 7); g.lineTo(20, 6); g.closePath(); g.stroke(); for (let i = 0; i < s.last; i++) { const x = -16 + i % 3 * 13, y = i < 3 ? -3.4 : 4; g.fillStyle = '#0f0e0d'; g.fillRect(x - 6, y - 4.6, 12.6, 9.2); g.fillStyle = TON(i % 2 ? '#8a7350' : '#6d7060', l); g.fillRect(x - 5, y - 3.6, 10.6, 7.2); } if (s.last) { g.strokeStyle = '#0f0e0d'; g.lineWidth = 1.4; for (const x of [-10, 6]) { g.beginPath(); g.moveTo(x, -10); g.lineTo(x + 2, 10); g.stroke(); } } g.restore(); }
}
function kaltRinge(S) {
  const h = S.held, k = S.ka, D = S.D.kalt, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3), l = []; if (h.traegt?.holz) { for (const o of D.ofen || []) if (!o.immer && offen_(S, o)) l.push([o.x, o.y, 'of_' + o.id]); } else if (!h.traegt) { for (const o of k.am) l.push([o.x, o.y, 'am_']); for (const o of D.holz || []) if ((k.n[o.id] || 0) < (o.n || 1) && offen_(S, o)) l.push([o.x, o.y, 'ho_' + o.id]); } if (k.brot > 0) for (const o of D.gabe || []) if ((k.g[o.id] || 0) < (o.max || 1) && offen_(S, o)) l.push([o.x, o.y, 'ga_' + o.id]);
  for (const [x, y, id] of l) { if (Math.hypot(x - h.x, y - h.y) > 260) continue; const an = q?.id === id, u = (S.werk[id] || 0) / (q?.dauer || 1); g.strokeStyle = `rgba(236,228,207,${an ? .55 + P * .4 : .25 + P * .25})`; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.arc(x, y, 19 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (an && u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(x, y, 24, -1.57, -1.57 + 6.283 * u); g.stroke(); } }
}
/* ----- Über dem Bild ----- */
/* Eisblumen: einmal gezeichnet, Farne, die vom Rand nach innen wachsen. Sie erscheinen, je kälter ihm wird */
function eisblumen() {
  if (eisblumen.c) return eisblumen.c; const w = 480, h = 960, c = eisblumen.c = W2.leinwand(w, h), k = W2.stift(c), R = wuerfler(1943); k.lineCap = 'round'; const farn = (x, y, a, l, t) => { const n = Math.max(4, l / 7 | 0); let X = x, Y = y, b = a; for (let i = 0; i < n; i++) { const u = i / n, s = l / n, x1 = X + Math.cos(b) * s, y1 = Y + Math.sin(b) * s; k.strokeStyle = `rgba(226,238,246,${(.7 - u * .45) * [1, .6, .38][t]})`; k.lineWidth = (t ? 1.1 : 2.2) * (1 - u * .7); k.beginPath(); k.moveTo(X, Y); k.lineTo(x1, y1); k.stroke(); if (t < 2 && l > 9) for (const q of [-1, 1]) if (R() < (t ? .45 : .8)) farn(x1, y1, b + q * (.55 + R() * .45), l * (.2 + R() * .34) * (1 - u * .75), t + 1); X = x1; Y = y1; b += (R() - .5) * .16; } };
  for (let i = 0; i < 46; i++) { const s = R() * 2 * (w + h), [x, y, a] = s < w ? [s, 0, 1.57] : s < w + h ? [w, s - w, 3.14] : s < 2 * w + h ? [s - w - h, h, -1.57] : [0, s - 2 * w - h, 0]; farn(x, y, a + (R() - .5) * .9, 60 + R() ** 2 * 120, 0); }
  for (const [x, y, a] of [[0, 0, .8], [w, 0, 2.3], [w, h, -2.3], [0, h, -.8]]) for (let i = 0; i < 4; i++) farn(x, y, a + (R() - .5), 120 + R() * 110, 0); return c;
}
function kaltOben(S, dt) {
  const o = oben(), k = S.ka, h = S.held, u = S.uhr_ = (A.uhr || 0); /* Schneetreiben */ const dr = k?.innen || S.D.windstill ? 0 : 1; A.flocken ??= Array.from({ length: 64 }, (_, i) => [Math.random() * 520, Math.random() * VH(), .5 + Math.random(), i]); A.fl = misch(A.fl ?? 1, dr, Math.min(1, dt * 1.6)); const st = S.D.schnee.sturm ?? .6, zx = A.k.x * A.zoom, zy = A.k.y * A.zoom, bx = A.fx === undefined ? 0 : zx - A.fx, by = A.fy === undefined ? 0 : zy - A.fy; A.fx = zx; A.fy = zy; if (A.fl > .03) { g.lineCap = 'round'; for (const f of A.flocken) { const v = f[2]; f[0] += dt * (90 + 260 * st) * v * (1 + .3 * Math.sin(u * .7 + f[3])) - bx * v; f[1] += dt * (60 + 70 * st) * v - by * v; if (f[0] > 500) f[0] -= 520; if (f[0] < -20) f[0] += 520; const H_ = VH(); f[1] = ((f[1] % H_) + H_) % H_; g.strokeStyle = `rgba(226,234,240,${A.fl * (.2 + .34 * (v - .5))})`; g.lineWidth = 1 + v * .9; g.beginPath(); g.moveTo(f[0], f[1] - XT); g.lineTo(f[0] - 6 * v - 9 * st * v, f[1] - XT - 4 * v); g.stroke(); } }
  if (!k) return; /* Eisblumen */ const e = klemm(1.12 - k.w * 1.3, 0, 1); A.eis_ = misch(A.eis_ ?? 0, e, Math.min(1, dt * 1.5)); if (A.eis_ > .02) { const z = 1.3 - .3 * A.eis_, H_ = VH(); g.save(); g.globalAlpha = Math.min(1, A.eis_ * 1.15); g.translate(240, H_ / 2 - XT); g.scale(z, z); g.drawImage(eisblumen(), -240, -H_ / 2, 480, H_); g.restore(); const q = g.createRadialGradient(240, 400, 190, 240, 400, 560); q.addColorStop(0, 'rgba(150,176,200,0)'); q.addColorStop(1, `rgba(150,176,200,${.34 * A.eis_})`); g.fillStyle = q; g.fillRect(0, -XT, W, H_); }
  /* Wärme und Brot */ const x = 358, y = o + 96, w = k.w, n = S.D.kalt.brotwort; W2.schreib(k.bei ? 'Wärme' : w < .24 ? 'starr' : w < .5 ? 'klamm' : 'Wärme', 466, y, 13, 'jost', w < .24 && !k.bei ? '#9fc4e0' : '#cbbd9e', 'right'); g.fillStyle = 'rgba(236,228,207,.2)'; g.fillRect(x, y + 6, 108, 7); g.fillStyle = k.bei ? '#e0a050' : w < .24 ? '#8fb6d4' : w < .5 ? '#a9b9c0' : '#d9b878'; g.fillRect(x, y + 6, 108 * w, 7);
  if (k.brot > 0 && n) { W2.schreib(n, 14, o + 94, 14.5, 'jost', '#b8a888', 'left', 800); const X = 14 + (W2.schrift(14.5, 'jost', 800), g.measureText(n).width) + 10; for (let i = 0; i < k.brot; i++) { g.fillStyle = '#14110e'; g.beginPath(); g.ellipse(X + 6 + i * 16, o + 89, 7, 4.8, 0, 0, 7); g.fill(); g.fillStyle = '#a9743f'; g.beginPath(); g.ellipse(X + 6 + i * 16, o + 88.4, 5.6, 3.6, 0, 0, 7); g.fill(); } }
}
Object.assign(KLANG, {
  /* Die Uhr aus dem Lautsprecher: Ticken, blechern, mit Hall aus den Ruinen */
  /* Robert Schumann, Träumerei (1838), die ersten vier Takte, auf einem Klavier, das seit November niemand gestimmt hat */
  k2_klavier: [1, 14.4, { b: 'sfx', g: .34, n: 1, loop: 1 }, R => { const SR_ = SR, a = new Float32Array(Math.ceil(14.6 * SR_)), T = .84, no = (n, t, d, v) => { const f = 440 * 2 ** ((n - 69 + (n * 7919 % 13 - 6) * .022) / 12), N = Math.min(a.length - 1, (t + d + .5) * T * SR_ | 0), n0 = t * T * SR_ | 0, los = (t + d) * T * SR_ | 0; for (const [h, q] of [[1, 1], [2.003, .5], [3.01, .22], [4.03, .1]]) { if (f * h > 5000) continue; const c = 2 * Math.cos(6.283 * f * h / SR_), k = Math.exp(-(1.1 + h * .7) / SR_), k2 = Math.exp(-9 / SR_); let y1 = 0, y2 = -Math.sin(6.283 * f * h / SR_), e = v * q; for (let i = n0; i < N; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; e *= i > los ? k2 : k; a[i] += y * e * Math.min(1, (i - n0) / 90); } } };
    for (const [n, t, d] of [[60, 0, 1], [65, 1, 2], [64, 3, .5], [65, 3.5, .5], [69, 4, .5], [72, 4.5, .5], [77, 5, 2], [76, 7, .5], [74, 7.5, .5], [72, 8, .5], [77, 8.5, .5], [67, 9, 1], [69, 10, .5], [70, 10.5, .5], [74, 11, .5], [65, 11.5, .5], [67, 12, .5], [69, 12.5, .5], [72, 13, 1], [67, 14, 2]]) no(n, t, d, .2); for (const [n, t, d] of [[41, 1, 1], [53, 2, 3], [57, 2, 3], [60, 2, 3], [41, 5, 1], [53, 6, 3], [57, 6, 3], [60, 6, 3], [43, 9, 1.5], [58, 9.5, 1.5], [48, 11, 2], [52, 12, 1], [58, 12, 1], [48, 13, 1], [52, 14, 2], [55, 14, 2], [58, 14, 2]]) no(n, t, d, .1); return t => a[t * SR_ | 0] || 0; }],
  k2_ticken: [1, 2, { b: 'sfx', g: .42, n: 1, loop: 1 }, R => { const f = tief(R, .4); return t => { let v = f() * .012; for (const [a, h] of [[0, 1900], [.5, 1500], [1, 1900], [1.5, 1500]]) for (const [d, k] of [[0, 1], [.19, .3], [.31, .16]]) { const u = t - a - d; if (u > 0) v += (Math.sin(6.283 * h * u) * .7 + (R() * 2 - 1) * .5) * Math.exp(-u * 95) * k; } return v; }; }],
});
Object.assign(TONFX, {
  holz: (S, f) => { klang(S, 'k2_stein', f.x, f.y, { r: .72, v: .9, weit: 620, rj: .1 }); klang(S, 'k2_stein', f.x, f.y, { r: .9, v: .6, weit: 620, dl: .11 }); }, heizt: (S, f) => { klang(S, 'k2_stein', f.x, f.y, { r: .6, v: .8, weit: 500 }); klang(S, 'k2_knack', f.x, f.y, { v: .7, weit: 600, dl: .35 }); klang(S, 'k2_kriech', f.x, f.y, { r: .5, v: .9, weit: 500, dl: .5 }); }, kaltofen: () => { }, kufe: (S, f) => klang(S, 'k2_kriech', f.x, f.y, { r: f.n ? .62 : .95, v: f.n ? 1.1 : .6, weit: 480, rj: .1 }),
});
/* ===== ZU FUSS: Bilder aus der Rosenstraße, März 1943 =====
   Die Frauen auf der Straße, untergehakt; das Haus mit den vergitterten Fenstern, die Litfaßsäule, der Lastwagen mit der Plane. Regeln in 09-menge.js */
Object.assign(HELM40, {
  /* Topfhut, wie ihn 1943 fast jede trug */
  topf43(q, x, y, ink, c, k, T) { q(x, y, 8.6, ink); q(x, y, 7.4, c(T.kopf)); q(x - 1, y, 5.2, ink); q(x - 1, y, 4.5, c(T.band || T.kopf)); q(x - 1.6, y - .6, 2, c(T.kopf)); },
  /* Baskenmütze, schief */
  baske43(q, x, y, ink, c, k, T) { q(x - .2, y, 6.8, ink); q(x + 2.6, y, 3.6, c(T.haut)); q(x - 1.2, y + 1.4, 6.6, ink); q(x - 1.2, y + 1.4, 5.5, c(T.kopf)); q(x - 1.2, y + 1.4, 1, ink); },
  /* Schirmmütze der SS */
  schirm43(q, x, y, ink, c, k, T) { q(x - .6, y, 7.8, ink); q(x - .6, y, 6.6, c(T.kopf)); k.fillStyle = ink; k.beginPath(); k.ellipse(x + 5.4, y, 3.6, 6, 0, 0, 7); k.fill(); q(x - 1.2, y, 4, c(T.kopf)); q(x + 3.6, y, 1.2, c('#c9c5b8')); },
});
const korb_ = (k, c, INK) => { k.fillStyle = INK; k.beginPath(); k.ellipse(1, 13, 7, 5.4, 0, 0, 7); k.fill(); k.fillStyle = c('#8a6d45'); k.beginPath(); k.ellipse(1, 13, 5.6, 4.2, 0, 0, 7); k.fill(); };
Object.assign(TRACHT, {
  braun43: { mantel: '#6b5540', arm: '#77604a', hose: '#40352a', kopf: '#8c6f52', haut: '#c3a58a', helmform: 'knoten' }, wein43: { mantel: '#6d3f3c', arm: '#7a4a46', hose: '#3f2a28', kopf: '#4a2f2e', band: '#8d6a55', haut: '#c8aa8e', helmform: 'topf43' }, alte43: { mantel: '#36343a', arm: '#413f45', hose: '#28262b', kopf: '#4d4a50', haut: '#c0a386', helmform: 'knoten', extra: korb_ },
  gruen43: { mantel: '#55604a', arm: '#616c55', hose: '#363d30', kopf: '#404a38', band: '#7e8566', haut: '#c3a58a', helmform: 'topf43' }, grau43: { mantel: '#6c6d6b', arm: '#787977', hose: '#40413f', kopf: '#54565a', haut: '#c3a58a', helmform: 'baske43' }, blau43: { mantel: '#46566a', arm: '#526277', hose: '#2f3844', kopf: '#33404f', haut: '#c8aa8e', helmform: 'baske43', extra: korb_ },
  fein43: { mantel: '#8a7a5e', arm: '#97876a', hose: '#4c4334', kopf: '#5e2f2b', band: '#c0a067', haut: '#cbab8e', helmform: 'topf43' }, maedel43: { mantel: '#5b6b72', arm: '#68787f', hose: '#3c464b', kopf: '#a8553f', haut: '#cbab8e', helmform: 'baske43', klein: 1 }, mann43c: { mantel: '#54504a', arm: '#605b54', hose: '#37342f', kopf: '#5f5647', haut: '#b79a7c', helmform: 'filz' },
  ss43: { mantel: '#4c4f49', arm: '#585b54', hose: '#2f312d', kopf: '#3c3f3a', haut: '#b79a7c', gurt: '#15130f', helmform: 'schirm43' }, ss43h: { mantel: '#4c4f49', arm: '#585b54', hose: '#2f312d', kopf: '#3a3e39', haut: '#b79a7c', gurt: '#15130f' },
});
Object.assign(KASTEN, {
  /* Das Portal: zwei schwere Flügel unter einem Steinbogen, drei Stufen davor */
  tor43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 4, b - 10, c + 12, d + 10, INK); voll(a - 2, b - 8, c + 10, d + 8, '#8d8471'); for (let i = 0; i < 3; i++) voll(c + i * 4 - 1, b - 5 + i * 2, c + i * 4 + 2.4, d + 5 - i * 2, ['#a89d86', '#998e78', '#877d69'][i]); voll(a, b, c - 4, d, INK); const m = (b + d) / 2; for (const [y0, y1] of [[b + 3, m - 1.4], [m + 1.4, d - 3]]) { voll(a + 2, y0, c - 6, y1, '#4b3524'); for (let y = y0 + 7; y < y1 - 3; y += 11) voll(a + 4, y, c - 8, y + 6, '#5f4530'); } linie(k, c - 7, m - 5, c - 7, m + 5, 1.6, 'gleich', '#b99a55'); },
  /* Vergittertes Fenster im Hochparterre, der Laden verdunkelt */
  gitter43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 3, b - 3, c + 5, d + 3, INK); voll(a - 2, b - 2, c + 3.6, d + 2, '#7d7564'); voll(a, b, c, d, '#0f1113'); for (let y = b + 6; y < d; y += 8) linie(k, a, y, c + 2, y, 1.5, 'gleich', '#8b8f8c'); linie(k, (a + c) / 2 + 2, b, (a + c) / 2 + 2, d, 1.4, 'gleich', '#6c706d'); },
  /* Litfaßsäule von oben, rundum beklebt */
  litfass43(k, [a, b, c, d], { INK, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 2, r + 2, 22), INK); ['#a8432e', '#d8cfb4', '#5d6a55', '#c9a35a', '#d8cfb4', '#3f4a58'].forEach((f, i) => { const p = [[x, y]]; for (let j = 0; j < 6; j++) { const w = (i + j / 5) * 1.047; p.push([x + Math.cos(w) * r, y + Math.sin(w) * r]); } flaeche(k, p, f); }); flaeche(k, rund(x, y, r - 5, r - 5, 18), INK); flaeche(k, rund(x, y, r - 6.4, r - 6.4, 18), '#6d7a6d'); flaeche(k, rund(x - 2, y - 2, 4.4, 4.4, 9), '#a8b3a4'); },
});
/* Untergehakt: ein Arm, der zwei Mäntel verbindet */
function mengeBild(S) {
  const nah = m => Math.abs(m.x - S.held.x) < 420 && Math.abs(m.y - S.held.y) < 620, M = S.me, id = i => S.leute.find(m => m.id === i); if (M.wagen) lkwBild(S, M.wagen);
  for (const [a, b] of M.k) { const p = id(a), q = id(b); if (!p || !q || !nah(p)) continue; const l = klemm((p.licht ?? .4) * 1.1 + .08, 0, 1), w = Math.atan2(q.y - p.y, q.x - p.x), s = [p.x + Math.cos(w) * 7, p.y + Math.sin(w) * 7], e = [q.x - Math.cos(w) * 7, q.y - Math.sin(w) * 7], m = [(s[0] + e[0]) / 2 + 5, (s[1] + e[1]) / 2]; g.lineCap = 'round'; for (const [d, f] of [[7.4, () => '#0f0e0d'], [4.8, x => TON(TRACHT[x.tracht]?.arm || '#666', l)]]) { g.lineWidth = d; for (const [v, x] of [[s, p], [e, q]]) { g.strokeStyle = f(x); g.beginPath(); g.moveTo(...v); g.lineTo(...m); g.stroke(); } } }
  for (const m of S.leute) if (m.me && !m.fort && !m.weg_ && nah(m)) figur(S, m);
}
/* Der Lastwagen von oben. Unter der Plane steht etwas auf drei Beinen, vielleicht */
function lkwBild(S, w) {
  const u = Math.min(1, w.t / w.d), s = w.rueck ? u * u : 1 - (1 - u) ** 2, x = misch(w.x0, w.x1, s), y = misch(w.y0, w.y1, s), l = klemm(hell(S, x, y, 20) * 1.1 + .1, 0, 1), F = f => TON(f, l), R = (a, b, c, d, f) => { g.fillStyle = f; g.fillRect(a, b, c - a, d - b); }; if (y < -110) return;
  g.save(); g.translate(x, y); g.fillStyle = 'rgba(8,9,11,.4)'; g.fillRect(-26, -72, 68, 160); for (const v of [-46, 52]) for (const q of [-36, 28]) { R(q, v - 14, q + 8, v + 14, '#0f0e0d'); } R(-34, -84, 34, 84, '#0f0e0d'); R(-32, -82, 32, 34, F('#4f5547')); for (let i = 0; i < 6; i++) R(-32, -76 + i * 19, 32, -73 + i * 19, F('#636a59')); R(-30, 40, 30, 60, F('#434a3e')); R(-27, 43, 27, 52, F('#22333b')); R(-26, 62, 26, 82, F('#4a5145')); for (const q of [-20, 20]) { g.fillStyle = F('#bfb79f'); g.beginPath(); g.arc(q, 80, 4, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(12,13,11,.55)'; g.lineWidth = 2.4; g.lineCap = 'round'; for (const [a, b] of [[0, -62], [-19, -20], [19, -20]]) { g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(a * .5, (b - 40) / 2 + 3, a, b); g.stroke(); } g.fillStyle = F('#737a68'); g.beginPath(); g.ellipse(0, -40, 7, 10, 0, 0, 7); g.fill(); g.restore();
}
/* Wer zögert, hat einen dünnen Ring; wer in der Seitenstraße steht, auch. Vor einer Wache läuft ein roter Kreis zu */
function mengeRinge(S) {
  const h = S.held, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3.4); for (const m of S.leute) { if (!m.me || m.fort || abst(m, h) > 300) continue; const an = q?.id === 'me_' + m.id || q?.id === 'me_holt' && m.zu === 1 && abst(m, h) < 105; if (!an && !(m.zu === 1 && !S.me.druck) && !(m.mut < .32 && !m.zu)) continue; g.strokeStyle = m.mut < .32 && !m.zu ? `rgba(222,150,96,${.35 + P * .4})` : `rgba(236,228,207,${an ? .5 + P * .4 : .22 + P * .2})`; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.arc(m.x, m.y, 17 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (an && S.werk[q.id]) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(q.x, q.y, 22, -1.57, -1.57 + 6.283 * S.werk[q.id] / q.dauer); g.stroke(); } }
  if (S.me.griff > 0) { g.strokeStyle = 'rgba(200,74,48,.9)'; g.lineWidth = 3.6; g.beginPath(); g.arc(h.x, h.y, 25, -1.57, -1.57 + 6.283 * Math.min(1, S.me.griff / (S.D.stand.halt || 1.7))); g.stroke(); }
}
function mengeOben(S) { const o = oben(), n = stehende(S).length; if (S.w.alarm_) return; W2.schreib(S.D.stand.wort, 14, o + 94, 14.5, 'jost', '#b8a888', 'left', 800); const x = 14 + (W2.schrift(14.5, 'jost', 800), g.measureText(S.D.stand.wort).width) + 9, f = S.me.druck && n < 9 ? '#d9674a' : '#d9b878'; W2.schreib(String(n), x, o + 95, 19, 'jost', f, 'left', 800); if (S.me.k.length) W2.schreib(`${new Set(S.me.k.flat()).size} untergehakt`, 14, o + 113, 13, 'jost', '#a59a80', 'left'); }
Object.assign(KLANG, {
  /* Viele Stimmen, nicht ganz zugleich: „Gebt uns un-sre Män-ner wie-der“, acht Silben, Worte versteht man nicht */
  k2_chor: [2, 2.7, { b: 'sfx', g: .5, n: 1 }, (R, v) => { const N = 2.7 * SR | 0, a = new Float32Array(N), V = [[430, 1900], [360, 800], [360, 800], [500, 1700], [640, 1750], [430, 1500], [320, 2100], [430, 1500]]; for (let s = 0; s < 8; s++) { const f0 = (s < 2 ? 125 : 205) * (.9 + R() * .3), los = R() * .16, tm = .25 + R() * .02; for (let h = 1; h < 11; h++) { let p = R() * 6; for (let i = 0; i < N; i++) { const u = (i / SR - los) / tm, k = u | 0; if (u < 0 || k > 7) continue; const w = u - k, [A1, A2] = V[k], f = f0 * h * (1 + .05 * Math.sin(k * 1.9 + s) - .02 * w); p += 6.283 * f / SR; const e = Math.min(1, w * 9) * Math.min(1, (1 - w) * 5), q = Math.exp(-(((f - A1) / 170) ** 2)) + .5 * Math.exp(-(((f - A2) / 260) ** 2)) + .05; a[i] += Math.sin(p) * e * q; } } } return t => a[t * SR | 0] || 0; }],
  /* Luftalarm: auf- und abschwellend, eine Minute lang, hier zwölf Sekunden */
  k2_sirene: [1, 12, { b: 'sfx', g: .4, n: 1 }, R => { let p = 0; return t => { const w = t % 4, u = w < 2 ? w / 2 : 1 - (w - 2) / 2, f = 200 + 215 * Math.min(1, .15 + u * 1.1); p += 6.283 * f / SR; return (Math.sin(p) + .4 * Math.sin(2 * p) + .25 * Math.sin(3 * p) + .1 * Math.sin(p * 1.5)) * (.6 + .4 * u); }; }],
});
Object.assign(TONFX, {
  chor: (S, f) => klang(S, 'k2_chor', f.x, f.y, { v: .35 + Math.min(1, f.n / 14) * .9, weit: 900, rj: .04, dl: .18 }), sirene_: (S, f) => klang(S, 'k2_sirene', f.x, f.y, { v: .9, weit: 3000 }), hakt: (S, f) => klang(S, 'k2_kriech', f.x, f.y, { r: 1.3, v: .7, weit: 300 }), weicht: () => { }, griff: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .7, v: 1, weit: 400 }),
  lkw43: (S, f) => { klang(S, 'k2_motor', f.x, f.y, { r: .6, v: .9, weit: 1500 }); klang(S, 'k2_quietsch', f.x, f.y, { r: .8, v: .4, weit: 1200, dl: 4 }); },
});
GERAETTU.sirene_ = S => fx(S, 'sirene_', S.held.x, S.held.y);
/* ===== ZU FUSS: Bilder zu Berlin im Juli 1936 =====
   Kaufhaus, Potsdamer Platz, Saarlandstraße, Rheinterrasse, Anhalter Bahnhof. Dazu Leute im Sommer, die Straßenbahn, das Zeichen über einem Beschatter. Regeln dazu in 05-spitzel.js.
   Böden: fliesen [[x0, y0, x1, y1, hell, dunkel]], asphalt [[…]], schienen [[y, x0, x1]], teppich [[…]]. */
const eis_ = (k, c, INK, glied, oval) => { glied([[15, 9], [21, 10]], 2.4, '#b98d52'); oval(13.4, 8.8, 3.1, 3.1, '#efe2c8', 1); }, blatt_ = (k, c, INK) => { k.fillStyle = INK; k.fillRect(8, -12, 9, 24); k.fillStyle = c('#d9d2bd'); k.fillRect(9.2, -10.8, 6.6, 21.6); k.fillStyle = c('#77705f'); for (let i = -9; i < 10; i += 3) k.fillRect(10.4, i, 4.2, 1.1); }, koffer_ = (k, c, INK) => { k.fillStyle = INK; k.fillRect(-5, 8, 15, 8); k.fillStyle = c('#7a5636'); k.fillRect(-3.8, 9.2, 12.6, 5.6); k.fillStyle = c('#c9a35a'); k.fillRect(1, 13, 3, 1.6); };
Object.assign(TRACHT, {
  held36: { mantel: '#6d6f6a', arm: '#787a74', hose: '#5a5b56', kopf: '#5d5a50', hut: 1, haut: '#b79a7c' }, nanni36: { mantel: '#3f5570', arm: '#4a617d', hose: '#3f5570', kopf: '#d9c58a', hut: 1, band: '#2f4668', haut: '#b9946f', klein: 1, extra: koffer_ },
  eis36: { mantel: '#b9ae93', arm: '#c4b99e', hose: '#a99f86', kopf: '#d8c48a', hut: 1, band: '#5b2c24', haut: '#b79a7c', extra: eis_ }, zeitung36: { mantel: '#5b5248', arm: '#665c51', hose: '#4a433b', kopf: '#5b5040', muetze: 1, haut: '#b2947a', extra: blatt_ },
  stroh36: { mantel: '#b3a98f', arm: '#beb49a', hose: '#9c927b', kopf: '#d8c48a', hut: 1, band: '#2b2b2b', haut: '#b79a7c' }, herr36: { mantel: '#5c6470', arm: '#67707c', hose: '#4c525c', kopf: '#6b675b', hut: 1, haut: '#b79a7c' }, herr36b: { mantel: '#7a6b52', arm: '#85765c', hose: '#5e523f', kopf: '#4a3a2a', haut: '#b2947a' },
  dame36: { mantel: '#a85f4c', arm: '#c8a98c', hose: '#a85f4c', kopf: '#e0d6bd', hut: 1, band: '#a85f4c', haut: '#c8a98c' }, dame36b: { mantel: '#c9c3ae', arm: '#c8a98c', hose: '#c9c3ae', kopf: '#6b4a2f', haut: '#c8a98c' }, dame36c: { mantel: '#5f7c78', arm: '#c8a98c', hose: '#5f7c78', kopf: '#39504d', hut: 1, haut: '#c8a98c' }, kind36: { mantel: '#c7b98f', arm: '#c9a98c', hose: '#6a5f48', kopf: '#b59a63', haut: '#cbab8e', klein: 1 },
  turner36: { mantel: '#e4dfd0', arm: '#c8a98c', hose: '#dcd6c4', kopf: '#b99a62', haut: '#c8a98c' }, turner36b: { mantel: '#e4dfd0', arm: '#c8a98c', hose: '#dcd6c4', kopf: '#6b4a2f', haut: '#c8a98c' }, verk36: { mantel: '#26262a', arm: '#303035', hose: '#26262a', kopf: '#7a5a3c', haut: '#c8a98c', kragen: '#e4dfd0' }, kellner36: { mantel: '#e4dfd0', arm: '#e4dfd0', hose: '#1d1c1c', kopf: '#3a2c20', haut: '#b79a7c' },
  abbott36: { mantel: '#6d6a72', arm: '#77747c', hose: '#6d6a72', kopf: '#4d4a52', hut: 1, haut: '#c0a386' }, beamter36: { mantel: '#2c3446', arm: '#364053', hose: '#252c3a', kopf: '#7c2c24', muetze: 1, haut: '#b2947a' },
  ss36: { mantel: '#1d1e21', arm: '#26272b', hose: '#17181b', kopf: '#1a1a1d', muetze: 1, haut: '#b2947a', gurt: '#0b0b0c', hakenbinde: 1, extra: (k, c, INK, glied) => { glied([[10, 9], [22, 7]], 1.4, '#8a7250'); k.fillStyle = INK; k.fillRect(16, -1.4, 9, 7.8); k.fillStyle = '#a3301f'; k.fillRect(17, -.4, 7, 5.8); k.fillStyle = '#e6decb'; k.fillRect(19.2, 1.2, 2.6, 2.6); } },
});
function zeichneStadt36(k, D, { R, INK, voll, linie, rand, flaeche, rund }) {
  for (const [a, b, c, d, f1 = '#a79d88', f2 = '#8b8270'] of D.fliesen || []) { voll(a, b, c, d, f1); const q = 26; for (let y = b, j = 0; y < d; y += q, j++) for (let x = a, i = 0; x < c; x += q, i++) { if ((i + j) % 2) voll(x, y, Math.min(c, x + q), Math.min(d, y + q), f2); if (R() < .3) linie(k, x + R() * 12, y + R() * 20, Math.min(c, x + 14 + R() * 12), Math.min(d, y + R() * 24), .8, 'gleich', 'rgba(60,52,40,.28)'); } for (let y = b; y <= d; y += q) linie(k, a, y, c, y, .8, 'gleich', 'rgba(40,34,26,.45)'); for (let x = a; x <= c; x += q) linie(k, x, b, x, d, .8, 'gleich', 'rgba(40,34,26,.45)'); }
  for (const [a, b, c, d] of D.asphalt || []) { voll(a, b, c, d, '#5b5a57'); for (let i = 0; i < (c - a) * (d - b) / 420; i++) { const x = a + R() * (c - a), y = b + R() * (d - b); voll(x, y, x + 1 + R() * 3, y + 1 + R() * 2, R() < .5 ? 'rgba(20,19,18,.35)' : 'rgba(170,166,154,.22)'); } for (let i = 0; i < (d - b) * (c - a) / 26000; i++) { const x = a + R() * (c - a - 60), y = b + R() * (d - b); linie(k, x, y, x + 20 + R() * 60, y + (R() - .5) * 8, 1.1, 'gleich', 'rgba(18,17,16,.5)'); } }
  for (const [a, b, c, d] of D.gehweg || []) { voll(a, b, c, d, '#8d877a'); for (let y = b; y < d; y += 22) for (let x = a + (y / 22 % 2) * 14; x < c; x += 28) { voll(x + .8, y + .8, Math.min(c, x + 27), Math.min(d, y + 21), ['#979081', '#8a8476', '#a09988'][R() * 3 | 0]); } for (const x of [a, c]) linie(k, x, b, x, d, 3, 'gleich', INK); }
  for (const [y, x0, x1] of D.schienen || []) for (const o of [-10, 10]) { linie(k, x0, y + o, x1, y + o, 4.4, 'gleich', '#1b1917'); linie(k, x0, y + o - .8, x1, y + o - .8, 1.6, 'gleich', '#b9b6aa'); }
  for (const [a, b, c, d, f = '#6e2f27'] of D.teppich || []) { voll(a, b, c, d, INK); voll(a + 1.4, b + 1.4, c - 1.4, d - 1.4, f); rand(a + 5, b + 5, c - 5, d - 5, 1.4); for (let i = 0; i < (c - a) * (d - b) / 90; i++) voll(a + 3 + R() * (c - a - 8), b + 3 + R() * (d - b - 6), a + 5 + R() * 2, b, 'rgba(0,0,0,0)'); }
}
const SCHRIFT36 = '"K2 Jost", Futura, sans-serif';
const schild_ = (k, t, x, y, px, f, dreh = 0) => { k.save(); k.translate(x, y); k.rotate(dreh); k.font = `800 ${px}px ${SCHRIFT36}`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineWidth = 4; k.strokeStyle = '#14120f'; k.strokeText(t, 0, 0); k.fillStyle = f; k.fillText(t, 0, 0); k.restore(); };
const dach36_ = (k, [a, b, c, d], { R, INK, voll, linie, rand }, f = '#6d6a60', g_ = '#a59a7e') => { voll(a, b, c, d, g_); rand(a, b, c, d, 3); const m = Math.min(11, (c - a) / 5, (d - b) / 5); voll(a + m, b + m, c - m, d - m, INK); voll(a + m + 1.6, b + m + 1.6, c - m - 1.6, d - m - 1.6, f); for (let x = a + m + 26; x < c - m; x += 26) linie(k, x, b + m, x, d - m, 1.4, 'gleich', 'rgba(20,18,16,.45)'); for (let i = 0; i < (c - a) * (d - b) / 9000; i++) { const x = a + m + 8 + R() * Math.max(1, c - a - 2 * m - 40), y = b + m + 8 + R() * Math.max(1, d - b - 2 * m - 34); if (x + 20 > c - m || y + 14 > d - m) continue; voll(x, y, x + 20, y + 14, INK); voll(x + 1.4, y + 1.4, x + 18.6, y + 12.6, R() < .5 ? '#8a7f69' : '#4d5a5e'); } };
const hoch_ = (k, [a, b, c, d], f) => { if (d - b <= c - a) return f([a, b, c, d]); k.save(); k.translate((a + c) / 2, (b + d) / 2); k.rotate(Math.PI / 2); const w = (d - b) / 2, h = (c - a) / 2; f([-w, -h, w, h]); k.restore(); };
const ringe_ = (k, x, y, s) => { ['#2f5f8f', '#1b1a18', '#a5361f', '#b98d2f', '#3f6b44'].forEach((f, i) => { k.beginPath(); k.arc(x + [-2.2, 0, 2.2, -1.1, 1.1][i] * s, y + (i < 3 ? -.5 : .5) * s, s, 0, 7); k.lineWidth = s * .34; k.strokeStyle = f; k.stroke(); }); };
const haken_ = (k, x, y, s) => { k.save(); k.translate(x, y); k.fillStyle = '#e6decb'; k.beginPath(); k.arc(0, 0, s, 0, 7); k.fill(); k.rotate(.7854); k.strokeStyle = '#120f0d'; k.lineWidth = s * .26; k.beginPath(); for (let q = 0; q < 4; q++) { k.moveTo(0, 0); k.lineTo(s * .62, 0); k.lineTo(s * .62, s * .6); k.rotate(1.5708); } k.stroke(); k.restore(); };
Object.assign(KASTEN, {
  /* Kaufhaus */
  gtuer(k, [a, b, c, d], { INK, voll }) { const q = c - a > d - b; voll(a - 2, b - 2, c + 2, d + 2, INK); voll(a, b, c, d, '#8b6b3c'); for (let i = 0; i < 3; i++) q ? voll(a + 3 + i * (c - a) / 3, b + 3, a + (i + 1) * (c - a) / 3 - 2, d - 3, '#a9bcbd') : voll(a + 2, b + 3 + i * (d - b) / 3, c - 2, b + (i + 1) * (d - b) / 3 - 2, '#a9bcbd'); },
  theke(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#7a5636'); voll(a + 4, b + 4, c - 4, d - 4, '#a9b7b4'); const q = c - a > d - b; for (let t = 8; t < (q ? c - a : d - b) - 12; t += 13) for (const o of [.35, .7]) { const x = q ? a + t : a + (c - a) * o, y = q ? b + (d - b) * o : b + t; voll(x - 4, y - 2.6, x + 5, y + 3, ['#d9cfb6', '#8d4a3a', '#46586b', '#c9a35a', '#5c4a3a', '#efe6cf'][R() * 6 | 0]); } linie(k, a + 6, b + 6, c - 14, b + 6, 1.4, 'gleich', 'rgba(255,255,255,.55)'); rand(a, b, c, d, 2.6); },
  regal(k, [a, b, c, d], { R, INK, voll, rand, linie }) { voll(a, b, c, d, '#4d3826'); for (let y = b + 3; y < d - 4; y += 8) for (let x = a + 3; x < c - 4;) { const w = 5 + R() * 9; voll(x, y, Math.min(c - 3, x + w - 1), Math.min(d - 3, y + 6.6), ['#b9a987', '#7d3a30', '#3f5a63', '#8f8a7c', '#c4b48c', '#5a4632'][R() * 6 | 0]); x += w; } rand(a, b, c, d, 3); linie(k, a, b + 1.6, c, b + 1.6, 1.4, 'gleich', '#b08c5c'); },
  saeule36(k, [a, b, c, d], { INK, voll, linie, flaeche, rund }) { voll(a - 4, b - 4, c + 4, d + 4, INK); voll(a - 2.6, b - 2.6, c + 2.6, d + 2.6, '#c9bfa6'); const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r, r, 14), INK); flaeche(k, rund(x - .6, y - .6, r - 1.8, r - 1.8, 14), '#8f7b66'); flaeche(k, rund(x - 2, y - 2, r * .45, r * .45, 9), '#c4b096'); },
  spiegel(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 2, b - 3, c + 3, d + 3, '#8b6b3c'); voll(a, b, c + 1, d, '#cfdada'); for (let y = b + 8; y < d; y += 17) linie(k, a + 1, y, c, y - 6, 1.2, 'gleich', '#f5f3ea'); },
  lift(k, [a, b, c, d], { INK, voll, linie, rand }) { voll(a, b, c, d, '#2b2620'); voll(a + 8, b + 8, c - 4, d - 8, '#7a5a3a'); for (let y = b + 6; y < d - 4; y += 7) linie(k, a, y, a + 8, y + 5, 1.6, 'gleich', '#c9a35a'); rand(a, b, c, d, 3.2); voll(a - 3, b, a + 2, d, '#c9a35a'); },
  springbrunnen(k, [a, b, c, d], { INK, linie, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 2, (d - b) / 2 + 2, 20), INK); flaeche(k, rund(x, y, r, (d - b) / 2, 20), '#c9bfa6'); flaeche(k, rund(x, y, r - 6, (d - b) / 2 - 6, 20), '#5d7f86'); for (let i = 0; i < 12; i++) { const w = i * .5236; linie(k, x + Math.cos(w) * 7, y + Math.sin(w) * 6, x + Math.cos(w) * (r - 13), y + Math.sin(w) * ((d - b) / 2 - 12), 1.2, 'spitz', '#c9dbdb'); } flaeche(k, rund(x, y, 6, 6, 10), INK); flaeche(k, rund(x - .5, y - .5, 4.4, 4.4, 10), '#d9cfb6'); },
  /* Straße */
  kaufhaus(k, q, H) { dach36_(k, q, H, '#7a7462'); schild_(k, 'WERTHEIM', (q[0] + q[2]) / 2 + 20, (q[1] + q[3]) / 2, 22, '#d9c9a0'); }, haus36(k, q, H) { dach36_(k, q, H, '#6b665b'); }, europa36(k, q, H) { dach36_(k, q, H, '#666a68', '#b0aa98'); schild_(k, 'EUROPAHAUS', (q[0] + q[2]) / 2, (q[1] + q[3]) / 2, 20, '#d9d2bd', -1.5708); }, hotel36(k, q, H) { dach36_(k, q, H, '#70624f'); schild_(k, 'EXCELSIOR', (q[0] + q[2]) / 2, (q[1] + q[3]) / 2 - 8, 24, '#d9c9a0'); schild_(k, 'TUNNEL ZUM BAHNHOF', (q[0] + q[2]) / 2 + 20, q[3] - 18, 11, '#efe2c8'); },
  vaterland(k, q, H) { const [a, b, c, d] = q, { INK, linie, flaeche, rund, voll } = H; dach36_(k, q, H, '#6f6753', '#b8ab8a'); const x = (a + c) / 2 + 4, y = d - 64; flaeche(k, rund(x, y, 56, 56, 26), INK); flaeche(k, rund(x, y, 53, 53, 26), '#5d7a70'); for (let i = 0; i < 16; i++) { const w = i * .3927; linie(k, x + Math.cos(w) * 12, y + Math.sin(w) * 12, x + Math.cos(w) * 52, y + Math.sin(w) * 52, 1.6, 'gleich', '#33463f'); } for (let i = 0; i < 30; i++) { const w = i * .2094; flaeche(k, rund(x + Math.cos(w) * 47, y + Math.sin(w) * 47, 1.7, 1.7, 6), '#ffe6a0'); } flaeche(k, rund(x, y, 12, 12, 14), INK); flaeche(k, rund(x, y, 10, 10, 14), '#d9c9a0'); schild_(k, 'HAUS VATERLAND', x, (b + d - 120) / 2, 21, '#f0dca0', -1.5708); },
  portal36(k, q, H) { const [a, b, c, d] = q, { INK, voll, rand } = H; dach36_(k, q, H, '#7a4a38', '#a5663f'); const n = 7, w = (c - a - 30) / n; for (let i = 0; i < n; i++) { const x = a + 15 + i * w; voll(x + 5, d - 12, x + w - 5, d + 2, INK); voll(x + 8, d - 10, x + w - 8, d + 1, '#c9b48a'); } schild_(k, 'ANHALTER BAHNHOF', (a + c) / 2, b + (d - b) * .42, 20, '#e6d6ae'); },
  turm36(k, [a, b, c, d], { INK, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2, eck = (r, w0 = -1.5708) => Array.from({ length: 5 }, (_, i) => [x + Math.cos(w0 + i * 1.2566) * r, y + Math.sin(w0 + i * 1.2566) * r]).flatMap(p => [p, p]); flaeche(k, rund(x, y, 34, 34, 24), INK); flaeche(k, rund(x, y, 32, 32, 24), '#a09988'); flaeche(k, eck(20), INK); flaeche(k, eck(17.6), '#77807c'); flaeche(k, eck(11), '#9fb0ae'); for (let i = 0; i < 5; i++) { const w = -.94 + i * 1.2566; flaeche(k, rund(x + Math.cos(w) * 15, y + Math.sin(w) * 15, 2.6, 2.6, 8), INK); flaeche(k, rund(x + Math.cos(w) * 15, y + Math.sin(w) * 15, 1.7, 1.7, 7), ['#c04a30', '#d9b34a', '#4f8a5a'][i % 3]); } },
  bauzaun(k, [a, b, c, d], { R, INK, voll, linie }) { voll(a - 1, b - 1, c + 1, d + 1, INK); const q = c - a > d - b; for (let t = 0; t < (q ? c - a : d - b); t += 7) { const f = ['#8f7751', '#a08860', '#7d6746'][R() * 3 | 0]; q ? voll(a + t, b, Math.min(c, a + t + 6), d, f) : voll(a, b + t, c, Math.min(d, b + t + 6), f); } if ((q ? c - a : d - b) > 90) { const n = Math.floor((q ? c - a : d - b) / 90); for (let i = 0; i < n; i++) { const t = 30 + i * 90, h = 24; q ? voll(a + t, b - 1, a + t + h, d + 1, ['#b1533a', '#d9d0bb', '#46586b'][i % 3]) : voll(a - 1, b + t, c + 1, b + t + h, ['#b1533a', '#d9d0bb', '#46586b'][i % 3]); } } },
  auto36(k, q, H) { hoch_(k, q, r => KASTEN.auto34(k, r, H)); },
  bus36(k, q, H) { hoch_(k, q, ([a, b, c, d]) => { const { INK, voll, linie } = H; for (const x of [a + 22, c - 34]) for (const y of [b - 2, d - 5]) voll(x, y, x + 20, y + 7, INK); voll(a - 1.6, b - 1.6, c + 1.6, d + 1.6, INK); voll(a, b, c, d, '#b98d3f'); voll(a + 6, b + 5, c - 16, d - 5, '#d2c39c'); for (let x = a + 20; x < c - 18; x += 15) linie(k, x, b + 5, x, d - 5, 1.2, 'gleich', 'rgba(40,30,16,.5)'); voll(c - 14, b + 5, c - 6, d - 5, '#8b979c'); voll(a + 26, b + 14, c - 40, d - 14, '#a5361f'); schild_(k, 'SINALCO', (a + c) / 2 - 6, (b + d) / 2, 13, '#efe2c8'); }); },
  mast36(k, [a, b, c, d], { INK, voll, flaeche, rund, linie }, ) { const x = (a + c) / 2, y = (b + d) / 2, ol = Math.round(y / 10) % 2; flaeche(k, rund(x, y, 6.4, 6.4, 10), INK); flaeche(k, rund(x - .6, y - .6, 4.6, 4.6, 10), '#cfc6ae'); const p = [[x - 13, y + 6], [x + 13, y + 6], [x + 14.6, y + 34], [x + 12.4, y + 64], [x - 12, y + 66], [x - 14.4, y + 36]].flatMap(q => [q, q]); linie(k, x - 15, y + 6, x + 15, y + 6, 3, 'gleich', INK); flaeche(k, p.map(([u, v]) => [x + (u - x) * 1.12, y + 6 + (v - y - 6) * 1.035]), INK); flaeche(k, p, ol ? '#e4dfd0' : '#a3301f'); ol ? ringe_(k, x, y + 34, 4.2) : haken_(k, x, y + 34, 9.4); for (const o of [-6, 5]) linie(k, x + o, y + 9, x + o + 1.4, y + 62, 1, 'gleich', 'rgba(20,12,8,.3)'); },
  latern36(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 7, 7, 10), INK); flaeche(k, rund(x, y, 5, 5, 10), '#4a5450'); flaeche(k, rund(x - 1, y - 1, 2.4, 2.4, 8), '#efe2b8'); },
  bank36(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 1.4, b - 1.4, c + 1.4, d + 1.4, INK); const q = c - a > d - b; for (let t = 0; t < (q ? d - b : c - a); t += 4.6) q ? voll(a, b + t, c, b + t + 3.4, '#6b7a4c') : voll(a + t, b, a + t + 3.4, d, '#6b7a4c'); },
  /* Rheinterrasse */
  rhein(k, [a, b, c, d], { R, INK, voll, linie, strich, flaeche, rund }) { voll(a, b, c, d, '#20262b'); const m = b + (d - b) * .56; voll(a, b, c, m, '#4c5a5f'); const berg = (y, h, f, n) => { const p = [[a, m]]; for (let i = 0; i <= n; i++) p.push([a + (c - a) * i / n, y - R() * h]); p.push([c, m]); flaeche(k, p.flatMap(q => [q, q]), f); }; berg(b + 26, 18, '#3c4a40', 12); berg(b + 36, 14, '#5a6748', 16); voll(a, m, c, d - 6, '#6f8d92'); for (let i = 0; i < 60; i++) { const x = a + R() * (c - a - 24), y = m + 3 + R() * (d - m - 12); linie(k, x, y, x + 10 + R() * 20, y, 1, 'spitz', R() < .5 ? '#b9cccb' : '#3f5a60'); } const x = a + (c - a) * .3; voll(x, b + 4, x + 9, b + 22, INK); voll(x + 1.4, b + 6, x + 7.6, b + 22, '#8d7a5c'); voll(x + 12, b + 10, x + 40, b + 24, INK); voll(x + 13.4, b + 11.4, x + 38.6, b + 24, '#9a8766'); for (let i = 0; i < 4; i++) voll(x + 16 + i * 6, b + 14, x + 18.6 + i * 6, b + 18, '#ffe6a0'); const u = a + (c - a) * .62; voll(u, m + 7, u + 46, m + 15, INK); voll(u + 1.4, m + 8.4, u + 44.6, m + 13.6, '#d9d0bb'); voll(u + 14, m + 2, u + 30, m + 8, '#a5361f'); for (let i = 0; i < 26; i++) { const v = a + (c - a) * (.7 + R() * .26); voll(v, m - 6 - R() * 5, v + 6, m, R() < .4 ? '#ffe6a0' : '#b9a987'); } voll(a, d - 6, c, d, INK); voll(a, d - 4.6, c, d - 1.4, '#b9cfd2'); },
  gtisch(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; for (const [u, v] of [[-r - 5, 0], [r + 5, 0]]) { flaeche(k, rund(x + u, y + v, 7, 7, 10), INK); flaeche(k, rund(x + u, y + v, 5.4, 5.4, 10), '#7a4a34'); } flaeche(k, rund(x, y, r + 2, r + 2, 16), INK); flaeche(k, rund(x, y, r, r, 16), '#e4dfd0'); flaeche(k, rund(x, y, 4, 4, 9), INK); flaeche(k, rund(x, y, 2.8, 2.8, 8), '#ffdf98'); for (const [u, v] of [[-8, 4], [8, -5], [5, 8]]) { flaeche(k, rund(x + u, y + v, 2.6, 2.6, 7), INK); flaeche(k, rund(x + u, y + v, 1.7, 1.7, 7), '#c9b06a'); } },
  podium(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#6b4a31'); for (let x = a + 9; x < c; x += 9) linie(k, x, b, x, d, .9, 'gleich', 'rgba(20,14,9,.6)'); rand(a, b, c, d, 2.6); voll(a + 8, b + 10, a + 52, d - 10, INK); voll(a + 9.6, b + 11.6, a + 50, d - 11.6, '#2a2320'); voll(a + 42, b + 13, a + 49, d - 13, '#efe6cf'); },
  /* Tunnel und Bahnhof */
  laden36(k, [a, b, c, d], { R, INK, voll, linie }) { voll(a, b, c, d, INK); const n = 5, w = (c - a) / n, t = ['BLUMEN', 'BÜCHER', 'FRISEUR', 'TABAK', 'KOFFER'], f = ['#5c6b3f', '#6e2f27', '#46586b', '#5a4632', '#7a5636']; for (let i = 0; i < n; i++) { const x = a + i * w; voll(x + 6, b, x + w - 6, b + 15, f[i]); schild_(k, t[i], x + w / 2, b + 8, 12, '#efe2c8'); voll(x + 10, b + 17, x + w - 10, d - 1, '#e2c988'); for (let q = 0; q < 10; q++) { const u = x + 14 + q * (w - 32) / 10; voll(u, b + 20 + R() * 3, u + 7, d - 3, ['#8d4a3a', '#46586b', '#5c6b3f', '#7a5636', '#b99a62'][(i * 2 + q) % 5]); } linie(k, x + 12, d - 1, x + w - 12, d - 1, 1.6, 'gleich', '#cfdada'); } },
  dzug36(k, [a, b, c, d], { INK, voll, linie, rand }) { const w = (c - a) / 3; voll(a, b - 8, c, b - 2, '#3a342c'); for (let i = 0; i < 3; i++) { const x = a + i * w + 3, r = x + w - 6; voll(x, b, r, d, INK); voll(x + 2, b + 2, r - 2, d - 2, '#3f4d3c'); voll(x + 2, b + 9, r - 2, d - 11, '#7c7a70'); for (let q = x + 12; q < r - 8; q += 17) linie(k, q, b + 9, q, d - 11, 1.1, 'gleich', 'rgba(20,18,14,.4)'); for (let q = x + 20; q < r - 16; q += 40) { voll(q, (b + d) / 2 - 4, q + 9, (b + d) / 2 + 3, INK); voll(q + 1.2, (b + d) / 2 - 2.8, q + 7.8, (b + d) / 2 + 1.8, '#a5a091'); } for (let q = x + 10; q < r - 12; q += 21) voll(q, d - 7.4, q + 13, d - 3.4, '#ffe3a0'); if (i < 2) voll(r, (b + d) / 2 - 9, r + 6, (b + d) / 2 + 9, '#1d1b19'); } },
  sperre36(k, [a, b, c, d], { INK, voll, linie }) { linie(k, a, (b + d) / 2, c, (b + d) / 2, 5, 'gleich', INK); linie(k, a, (b + d) / 2 - .6, c, (b + d) / 2 - .6, 2.2, 'gleich', '#8a9296'); for (let x = a + 6; x < c; x += 24) { voll(x - 3, b, x + 3, d, INK); voll(x - 1.8, b + 1.2, x + 1.8, d - 1.2, '#8a9296'); } },
  schalter36(k, [a, b, c, d], { INK, voll, rand }) { voll(a, b, c, d, '#5b4530'); voll(a + 4, b + 4, c - 4, d - 4, '#a9b7b4'); rand(a, b, c, d, 2.6); },
});
/* Straßenbahn von oben, gebaut wie die Berliner Wagen: elfenbeinfarben, zwei Wagen, Bügel am Draht */
function trambild(S) {
  const D = S.D.tram, T = S.tram; g.strokeStyle = 'rgba(16,14,12,.6)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-60, D.y); g.lineTo(S.karte.w + 60, D.y); g.stroke(); if (!T.an) return; const l = D.l / 2, b = D.b / 2; g.save(); g.translate(T.x, D.y); g.fillStyle = 'rgba(8,8,9,.4)'; g.fillRect(-l + 12, -b + 16, l * 2, b * 2); g.scale(T.ri, 1);
  for (const [x0, x1] of [[-l, -3], [3, l]]) { g.fillStyle = '#100e0c'; g.fillRect(x0 - 1, -b - 1, x1 - x0 + 2, b * 2 + 2); g.fillStyle = '#d6c79c'; g.fillRect(x0 + 1, -b + 1, x1 - x0 - 2, b * 2 - 2); g.fillStyle = '#8d8878'; g.fillRect(x0 + 6, -b + 6, x1 - x0 - 12, b * 2 - 12); g.fillStyle = 'rgba(20,18,14,.35)'; for (let x = x0 + 18; x < x1 - 10; x += 16) g.fillRect(x, -b + 6, 1.4, b * 2 - 12); g.fillStyle = '#6d6a5e'; g.fillRect(x0 + 14, -5, x1 - x0 - 28, 10); }
  g.fillStyle = '#ffe9b0'; g.fillRect(l - 3, -4, 4, 8); g.strokeStyle = '#100e0c'; g.lineWidth = 2; g.beginPath(); g.moveTo(l - 60, -9); g.lineTo(l - 34, 0); g.lineTo(l - 60, 9); g.moveTo(l - 34, -14); g.lineTo(l - 34, 14); g.stroke(); g.restore();
}
/* Das Gewitter hinter Glas: Regen, Blitz, und danach ist alles wieder schön */
function gewitterbild(S) {
  const [a, b, c, d] = S.D.karte.kasten.find(q => q[5] === 'rhein'), n = S.donner !== undefined ? S.t - S.donner : 9; g.save(); g.beginPath(); g.rect(a, b, c - a, d - b); g.clip(); g.fillStyle = 'rgba(8,10,16,.55)'; g.fillRect(a, b, c - a, d - b); g.strokeStyle = 'rgba(200,214,220,.5)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 90; i++) { const x = a + ((i * 73.3 + S.t * 90) % (c - a)), y = b + ((i * 41.7 + S.t * 260) % (d - b)); g.moveTo(x, y); g.lineTo(x - 3, y + 10); } g.stroke();
  if (n < .3) { g.strokeStyle = `rgba(255,250,226,${1 - n * 2.4})`; g.lineWidth = 3; const x = a + 90 + (S.donner * 97 % 1) * (c - a - 180); g.beginPath(); g.moveTo(x, b); g.lineTo(x - 14, b + 20); g.lineTo(x + 6, b + 26); g.lineTo(x - 12, b + 52); g.stroke(); } g.restore(); if (n < .22) { g.fillStyle = `rgba(240,240,226,${.3 * (1 - n / .22)})`; g.fillRect(a, b, c - a, 480); }
}
/* Über einem Beschatter, den man erkannt hat, steht ein Auge: offen, solange er einen sieht */
function auge36(x, y, f, auf) { g.save(); g.translate(x, y); g.lineCap = 'round'; for (const [w, c] of [[5, 'rgba(14,12,10,.85)'], [2.2, f]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(0, auf ? 9 : 6, 11, 0); if (auf) { g.moveTo(-11, 0); g.quadraticCurveTo(0, -9, 11, 0); } g.stroke(); } if (auf) { g.fillStyle = f; g.beginPath(); g.arc(0, 0, 3.4, 0, 7); g.fill(); } else { g.strokeStyle = f; g.lineWidth = 1.6; g.beginPath(); for (const q of [-6, 0, 6]) { g.moveTo(q, 4); g.lineTo(q * 1.3, 8); } g.stroke(); } g.restore(); }
const farbe36 = e => e.was === 'weg' ? '#8f8a7c' : e.arg > .6 ? '#d9674a' : e.sah_ ? '#e2b45c' : '#ece4cf';
function spitzelZeichen(S) {
  for (const e of S.leute) { if (!e.spitzel || !e.offen || !da(e) || e.was === 'tuer' || e.zustand === 'kampf' || S.D.zonen && zoneVon(S, e.x, e.y) !== zoneVon(S, S.held.x, S.held.y)) continue; const [x, y] = schirm(e.x, e.y); if (y > oben() + 60 && y < unten() - 90 && x > 6 && x < 474) auge36(x, y - 30, farbe36(e), e.sah_ && e.was !== 'weg'); else rand(x, y, farbe36(e)); }
}
function spitzelAnzeige(S) {
  let y = oben() + 74; for (const e of S.leute) { if (!e.spitzel || !e.offen || !da(e)) continue; const t = e.zustand === 'kampf' ? 'rennt euch nach' : e.was === 'weg' ? 'hat euch verloren' : e.was === 'tuer' ? 'kommt gleich nach' : e.was === 'sucht' || !e.sah_ ? `sieht euch nicht${e.ohne > 1 ? ' …' : ''}` : e.arg > .6 ? 'wird misstrauisch' : 'geht euch nach'; g.fillStyle = 'rgba(12,11,10,.55)'; g.fillRect(480 - 14 - Math.max(e.spitzel.name.length * 6.2, t.length * 8.4) - 8, y - 14, 480, 38); W2.schreib(e.spitzel.name, 466, y, 13, 'jost', '#b8a888', 'right'); W2.schreib(t, 466, y + 19, 17, 'jost', farbe36(e), 'right', 800); y += 42; }
}
/* ===== ZU FUSS: Bilder aus Berlin, Februar und März 1943 (Von Tür zu Tür, Rosenstraße) =====
   Wohnungstüren mit dem Stern auf weißem Papier, das Siegel der Gestapo, Särge vor der Tischlerei, die Kneipe, dunkle Laternen; dazu die Leute. Wer mitgeht, hat den Stern zu Hause gelassen. */
Object.assign(HELM40, {
  /* Tschako der Schutzpolizei */
  tschako(q, x, y, ink, c, k) { q(x, y, 8.2, ink); q(x, y, 7, c('#2f3a36')); q(x - .4, y, 4.8, ink); q(x - .4, y, 4, c('#3d4a45')); q(x + 5.2, y, 1.7, c('#c9b26a')); },
  /* Kopftuch, hinten geknotet */
  knoten(q, x, y, ink, c, k, T) { q(x - .3, y, 7, ink); q(x + 3, y, 3.6, c(T.haut)); q(x - .8, y, 5.7, c(T.kopf)); q(x - 7.4, y, 2.4, ink); q(x - 7.2, y, 1.5, c(T.kopf)); },
  /* Weicher Hut mit Band */
  filz(q, x, y, ink, c, k, T) { k.fillStyle = ink; k.beginPath(); k.ellipse(x, y, 9.6, 8.6, 0, 0, 7); k.fill(); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x, y, 8.4, 7.4, 0, 0, 7); k.fill(); q(x - .4, y, 5, ink); q(x - .4, y, 4.1, c(T.kopf)); k.strokeStyle = c('#1f1b17'); k.lineWidth = 1.2; k.beginPath(); k.moveTo(x - 3.6, y); k.lineTo(x + 2.4, y); k.stroke(); },
});
const gepaeck_ = f => (k, c, INK) => { k.fillStyle = INK; k.fillRect(-6, 9, 13, 8); k.fillStyle = c(f); k.fillRect(-4.8, 10.2, 10.6, 5.6); k.strokeStyle = INK; k.lineWidth = 1; k.beginPath(); k.moveTo(-1.6, 10); k.lineTo(-1.6, 16); k.moveTo(2.6, 10); k.lineTo(2.6, 16); k.stroke(); };
Object.assign(TRACHT, {
  held43b: { mantel: '#4a4a46', arm: '#565650', hose: '#38352f', kopf: '#5d5344', haut: '#b79a7c', schal: '#8d8471', helmform: 'filz' },
  wart43: { mantel: '#6b5b42', arm: '#77664b', hose: '#33302b', kopf: '#3a3f3a', muetze: 1, haut: '#b2937a', gurt: '#1f1b17' }, schupo43: { mantel: '#4b5a4a', arm: '#566655', hose: '#33402f', kopf: '#2f3a36', haut: '#b2947a', gurt: '#1c1a17', helmform: 'tschako' },
  edith43: { mantel: '#5b4a52', arm: '#66555d', hose: '#3d3338', kopf: '#8a6a5c', haut: '#c3a58a', helmform: 'knoten', extra: gepaeck_('#6b5238') }, peter43: { mantel: '#5d6a72', arm: '#68767e', hose: '#3c4247', kopf: '#4a5258', muetze: 1, haut: '#cbab8e', klein: 1 },
  baer43: { mantel: '#3f3c3a', arm: '#4a4744', hose: '#2f2c2a', kopf: '#55504a', haut: '#b2937a', helmform: 'filz', extra: gepaeck_('#4e4133') }, baerin43: { mantel: '#6a5747', arm: '#756252', hose: '#40362d', kopf: '#4a3f38', haut: '#c0a386', helmform: 'knoten' }, mirjam43: { mantel: '#7a5148', arm: '#865c52', hose: '#463834', kopf: '#3a2e28', haut: '#cbab8e', klein: 1 },
  levy43: { mantel: '#4e5548', arm: '#5a6153', hose: '#35382f', kopf: '#3d3a34', muetze: 1, haut: '#b2947a' }, wolff43: { mantel: '#4c4743', arm: '#57524d', hose: '#33302d', kopf: '#6a6258', haut: '#b2937a', helmform: 'filz', extra: gepaeck_('#5a4a3a') }, wolffin43: { mantel: '#4a4350', arm: '#554d5b', hose: '#36313b', kopf: '#8d8a88', haut: '#c0a386', helmform: 'knoten' },
  arbeiter43: { mantel: '#50493f', arm: '#5b5449', hose: '#38332c', kopf: '#5b5040', muetze: 1, haut: '#a98c6e' }, arbeiterin43: { mantel: '#5a5550', arm: '#65605a', hose: '#3b3733', kopf: '#7b7264', haut: '#c0a386', helmform: 'knoten' },
});
/* Der Davidstern in schwarzem Druck auf weißem Papier, wie er seit April 1942 an den Türen kleben musste */
const zettel43_ = (k, x, y, { INK, voll, linie }) => { voll(x - 13, y - 13, x + 13, y + 13, INK); voll(x - 11.4, y - 11.4, x + 11.4, y + 11.4, '#ece8db'); for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const p = i => [x + Math.sin(i * 2.094) * 9.4 * s, y - Math.cos(i * 2.094) * 9.4 * s], [a, b] = p(i), [c, d] = p(i + 1); linie(k, a, b, c, d, 2.3, 'gleich', '#14120f'); } };
Object.assign(KASTEN, {
  /* Wohnungstür mit Stern: l heißt, dass die Wohnung links vom Flur liegt */
  stern43(k, q, z) { const [a, b, c, d, , , , s = 'l'] = q; KASTEN.wtuer(k, q, z); zettel43_(k, s === 'l' ? a - 18 : c + 18, (b + d) / 2, z); },
  /* dieselbe Tür, versiegelt: ein Streifen mit Adler quer über den Spalt */
  siegel43(k, q, z) { const [a, b, c, d, , , , s = 'l'] = q; KASTEN.stern43(k, q, z); const y = d - 9, x = s === 'l' ? c : a; z.voll(x - 9, y - 5, x + 9, y + 5, z.INK); z.voll(x - 8, y - 4, x + 8, y + 4, '#c8bfa6'); z.flaeche(k, z.rund(x + 3, y, 2.6, 2.6, 9), '#8f2c1c'); },
  /* gestapelte Särge, roh, ohne Beschläge */
  sarg43(k, [a, b, c, d], { INK, flaeche, linie }) { const m = (a + c) / 2, w = (c - a) / 2 - 2; for (const s of [4, 0]) { const p = e => [[m - w * .55 - e, b - e], [m + w * .55 + e, b - e], [m + w + e, b + (d - b) * .3], [m + w * .6 + e, d + e], [m - w * .6 - e, d + e], [m - w - e, b + (d - b) * .3]].map(([x, y]) => [x + s, y + s]); flaeche(k, p(2), INK); flaeche(k, p(0), s ? '#6f5a3c' : '#a08a62'); } linie(k, m, b + 6, m, d - 6, 1, 'gleich', 'rgba(40,28,16,.6)'); linie(k, m - w * .5, b + (d - b) * .28, m + w * .5, b + (d - b) * .28, 1, 'gleich', 'rgba(40,28,16,.6)'); },
  /* Kneipentür unter einem Schild, die Fensterläden zu */
  kneipe43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 34, d - 2, c + 34, d + 9, INK); voll(a - 32, d, c + 32, d + 7, '#5a3b2a'); for (let x = a - 26; x < c + 26; x += 7) linie(k, x, d + 3.5, x + 4, d + 3.5, 1.4, 'gleich', '#c9a35a'); voll(a, b, c, d, INK); voll(a + 3, b + 2, (a + c) / 2 - 1, d - 3, '#4e4a35'); voll((a + c) / 2 + 1, b + 2, c - 3, d - 3, '#4e4a35'); },
  /* Gaslaterne, seit September 1939 aus; der Fuß ist weiß gestrichen, damit man nicht dagegenläuft */
  laterne43(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 9, 9, 12), '#cfc9b8'); flaeche(k, rund(x, y, 6.4, 6.4, 10), INK); flaeche(k, rund(x, y, 4.4, 4.4, 8), '#4a4f4a'); flaeche(k, rund(x - 1, y - 1, 1.6, 1.6, 6), '#8f968f'); },
});
/* ===== Einsatz „Niemandsland“, 16. November 1916, an der Ancre =====
   Belegt: An diesem Tag fingen sechs britische Flugzeuge drei deutsche Zweisitzer ab, die britische Artillerieflieger vertreiben sollten, und schossen
   alle drei ab. Vom 16. auf den 17. November war es klar und frostig, der erste Schnee fiel in der Nacht auf den 18. (Wikipedia „Battle of the Ancre“).
   Der Mond war eine Woche über voll und ging gegen elf Uhr auf. Lewis-Gewehr mit 47 Schuss im Teller, Mills-Handgranaten mit vier bis fünf Sekunden Zünder,
   Pistole 08 mit acht Schuss; Leuchtkugeln am Fallschirm brannten bis zu einer Minute, hier brennen sie kürzer.
   Kräfte: ein englischer Suchtrupp (3), ein Horchposten (2), ein vorgeschobener Lewis-Posten (3), eine Streife (3). Solche Posten in Trichtern waren üblich.
   Erfunden: Hannes, Egon, der Mann im Trichter, die Lage der Posten und dieser Weg. 2.700 Punkte sind 150 Meter.
   Vorher, nachher und das Nachwort stehen in der Szene „niemandsland“ (src/k2/akte/02.js), hier nur, was unterwegs geschieht. */
const NML = {
  id: 'niemandsland', name: 'Niemandsland', ort: 'An der Ancre', wann: '16. November 1916, gegen halb elf', mond: [.13, .27, 420],
  karte: {
    w: 840, h: 2700, saat: 1116,
    trichter: [[262, 2372, 60, 22], [540, 2296, 52, 19], [388, 2128, 64, 25, 1], [690, 2120, 50, 18], [180, 1990, 52, 18], [560, 1948, 46, 16], [300, 1500, 66, 27], [560, 1424, 52, 19], [120, 1600, 50, 18], [690, 1590, 54, 20, 1], [462, 1244, 46, 15], [232, 1190, 42, 14], [660, 1150, 50, 18], [430, 868, 58, 21], [256, 742, 60, 23], [590, 716, 60, 21], [392, 560, 64, 25], [640, 480, 52, 18], [236, 436, 48, 16], [330, 236, 44, 14]],
    streu: [[1840, 2640, 13, 24, 60], [1240, 1730, 9, 20, 50], [640, 1200, 9, 22, 56], [370, 640, 7, 24, 60], [190, 2680, 90, 6, 15]],
    frei: [[430, 2480, 130], [430, 1020, 150], [104, 1180, 60], [104, 1380, 60], [130, 900, 70], [640, 1795, 60], [250, 330, 50], [300, 1500, 70]],
    graben: [{ p: [[-20, 118], [170, 96], [330, 122], [560, 92], [860, 116]], b: 50, t: 36, wall: 9 }, { p: [[296, 1052], [370, 1022], [470, 1012], [566, 1046]], b: 46, t: 24, wall: 6 }, { p: [[112, 1450], [84, 1300], [112, 1130], [96, 980], [150, 830]], b: 38, t: 17, wall: 4 }],
    damm: [{ p: [[362, 986], [420, 978], [482, 978]], b: 13, h: 10 }, { p: [[560, 60], [640, 68]], b: 13, h: 10 }],
    wald: [[30, 1240, 810, 1700, 34]],
    fest: [[357, 2519, 6, 14], [376, 2510, 8, 16], [396, 2500, 10, 18], [416, 2490, 12, 20], [436, 2480, 14, 22], [455, 2470, 14, 22], [473, 2462, 13, 22], [488, 2454, 10, 18]],
    draht: [{ p: [[-20, 1776], [200, 1806], [430, 1782], [640, 1796], [860, 1770]], b: 48, luecke: [[640, 27]] }, { p: [[-20, 336], [180, 322], [420, 344], [860, 326]], b: 50, luecke: [[250, 25]] }],
  },
  wrack: { x: 432, y: 2482, a: -.46 },
  held: { x: 540, y: 2424, a: 2.9 }, egon: { x: 366, y: 2444, a: .5, blut: 100 },
  leucht: { takt: [13, 21], alarm: [6, 10], b: 2760, d: 70 }, mg: { x: 560, z: 40 }, stoer: { y0: 380, y1: 860, takt: [4.5, 9] },
  trupps: {
    such: [{ waffe: 'webley', x: 96, y: 2676, granaten: 1, pfad: [[330, 2590, 2.5], [430, 2520, 4], [330, 2330, 2], [520, 2180, 2], [330, 2010, 3], [560, 1900, 4]] }, { waffe: 'enfield', x: 60, y: 2690, pfad: [[300, 2610, 2.5], [470, 2540, 4], [420, 2350, 2], [600, 2200, 2], [420, 2010, 3], [500, 1890, 4]] }, { waffe: 'enfield', x: 130, y: 2690, granaten: 1, pfad: [[380, 2620, 2.5], [390, 2540, 4], [250, 2300, 2], [430, 2200, 2], [250, 2030, 3], [620, 1920, 4]] }],
    horch: [{ waffe: 'enfield', x: 588, y: 1716, a: -1.3 }, { waffe: 'enfield', x: 694, y: 1706, a: -1.9, granaten: 1 }],
    lewis: [{ waffe: 'lewis', x: 432, y: 1006, a: -1.57, fix: 1, schwenk: .6 }, { waffe: 'enfield', x: 466, y: 1014, a: -1.4, fix: 1 }, { waffe: 'enfield', x: 520, y: 1100, granaten: 2, rund: 1, pfad: [[540, 1098, 3], [330, 1102, 3.5]] }],
    streife: [{ waffe: 'enfield', x: 822, y: 600, pfad: [[600, 610, 2], [330, 660, 3], [110, 600, 4], [60, 980, 9]] }, { waffe: 'webley', x: 826, y: 650, granaten: 1, pfad: [[640, 650, 2], [380, 690, 3], [150, 640, 4], [90, 1010, 9]] }, { waffe: 'enfield', x: 824, y: 560, pfad: [[620, 570, 2], [350, 620, 3], [130, 560, 4], [120, 1000, 9]] }],
  },
  dinge: [
    { art: 'mg', x: 436, y: 2436, n: 40, t: 'Das MG vom Drehkranz. Vierzig Schuss. Egon kann dir jetzt Feuerschutz geben.' },
    { art: 'verband', x: 262, y: 2366, t: 'Ein Verbandpäckchen.' },
    { art: 'schere', x: 196, y: 2000, t: 'Eine Drahtschere. Im Draht einfach weitergehen, sie schneidet.' },
    { art: 'verband', x: 126, y: 1604, t: 'Noch ein Verbandpäckchen.' },
    { art: 'magazin', x: 664, y: 1154, n: 8, t: 'Acht Patronen, trocken.' },
    { art: 'granaten', x: 308, y: 1512, n: 2, wenn: 'merk nl_granaten', t: 'Zwei Handgranaten. Vom Knopf ziehen, loslassen wirft. Vier Sekunden.' },
  ],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Zu Egon kriechen', 'tipp gehen'] },
    { id: 'egon', wann: ['nah egon 40'], tu: ['ziel Egon nach Norden bringen, zum eigenen Graben', 'sag egon Das MG hängt noch am Rumpf. Vierzig Schuss vielleicht.', 'tipp ziehen'] },
    { id: 'licht1', wann: ['seit egon 5'], tu: ['leucht 560 2760 470 2480 7', 'tipp licht'] },
    { id: 'such', wann: ['seit egon 9'], tu: ['rein such', 'sag egon Stimmen. Hinter uns. Die suchen das Flugzeug.', 'tipp laut'] },
    { id: 'zielen', wann: ['seit such 7'], tu: ['tipp zielen'] },
    { id: 'horch', wann: ['oben 2260'], tu: ['rein horch', 'rein lewis'] },
    { id: 'draht', wann: ['oben 1960'], tu: ['punkt', 'sag egon Draht. Rechts ist eine Lücke. Die kennen aber nicht nur wir.'] },
    { id: 'wald', wann: ['oben 1720'], tu: ['punkt', 'sag egon Das war einmal ein Wald.'] },
    { id: 'arthur', wann: ['nah 300 1500 50', 'ruhig'], tu: ['blatt trichter'] },
    { id: 'arthurs', wann: ['merk nl_wasser'], tu: ['ziel Links am Lewis-Posten vorbei, durch den Hohlweg'] },
    { id: 'rauch', wann: ['oben 1330'], tu: ['punkt', 'sag egon Riechen Sie das? Da vorn raucht einer. Virginia.'] },
    { id: 'streife', wann: ['oben 930'], tu: ['punkt', 'rein streife'] },
    { id: 'eigene', wann: ['oben 800'], tu: ['stoer an', 'sag egon Das sind unsere. Die schießen jeden Abend um diese Zeit.'] },
    { id: 'posten', wann: ['oben 452', 'ruhig'], tu: ['stoer aus', 'blatt posten'] },
    { id: 'laut', wann: ['merk nl_laut'], tu: ['leucht 560 2760 280 330 9', 'leucht 300 2760 420 430 8', 'ziel Durch die Gasse im Draht, schnell und flach'] },
    { id: 'leise', wann: ['merk nl_pfiff'], tu: ['ziel Durch die Gasse am Pfahl in den Graben'] },
    { id: 'daheim', wann: ['oben 150', 'egonoben 205'], tu: ['aus heim'] },
    { id: 'allein', oft: 12, wann: ['oben 140', 'seit posten 1'], tu: ['blatt allein'] },
    { id: 'zurueck', wann: ['merk nl_zurueck'], tu: ['ziel Zurück zu Egon'] },
    { id: 'bleibt', wann: ['merk nl_bleibt'], tu: ['aus allein'] },
  ],
  tipps: { // [für den Daumen, für Tastatur und Maus]
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen läufst du, und das hört man.', 'W A S D: gehen. Mit Umschalt läufst du, und das hört man.'],
    ziehen: ['EGON ZIEHEN: Du packst ihn am Gurt. Loslassen geht genauso.', 'E: Egon ziehen oder loslassen.'],
    licht: ['Leuchtkugel! Hinlegen und nicht bewegen.', 'Leuchtkugel! Hinlegen (Leertaste) und nicht bewegen.'],
    laut: ['Kreise am Boden: Dort hörst du jemanden, den du nicht siehst.', 'Kreise am Boden: Dort hörst du jemanden, den du nicht siehst.'],
    zielen: ['Rechter Daumen: zielen und halten, bis die Hand ruhig ist. Loslassen schießt. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen schießt. Rechte Taste: doch nicht.'],
  },
  ausgaenge: ['heim', 'allein', 'gefangen'], tafel: { gefangen: ['Gefangen', 'Vier Kugeln sind genug. Sie holen dich mit einer Trage.'] }, ende: { y: 120, t: 'am Graben' },
  /* heim heißt mit Egon. Eine Minute im Spiel steht in der Meldung für sechs */
  bericht(S, w, aus) { const e = S.egon; if (aus === 'heim') w[e.blut >= 40 ? 'nl_bein' : 'nl_beinab'] = 1; if (aus === 'allein') w.nl_egonweg = 1; if (S.w.wehrlos) w.nl_wehrlos = 1; if (!S.schuesse) w.nl_keinschuss = 1; if (S.held.wunden > 1) w.nl_wunden = 1; },
  rufe: {
    zieht: ['egon: Vorsicht. Das ist mein Lieblingsbein.'], komm: ['egon: Ich komme schon. Langsam, aber ich komme.'], bleib: ['egon: Ich laufe nicht weg.'],
    wund: ['egon: Wieland? Wieland!', 'egon: Bluten Sie woanders, das ist mein Mantel.'], egonwund: ['egon: Nicht schlimm. Dasselbe Bein.', 'egon: Jetzt wird es unhöflich.'],
    alarm: ['egon: Runter! Sie haben uns.', 'egon: Da kommt noch jemand.'], gefallen: ['egon: Der war nicht älter als Sie.', 'egon: Weiter, Wieland. Nicht hinsehen.'],
    feuer: ['egon: Bleiben Sie unten. Das kann ich noch.'], leer: ['egon: Leer. Das war alles.'], trommel: ['egon: Er wechselt den Teller! Jetzt!', 'egon: Jetzt lädt er wieder!'],
    haende: ['egon: Er ergibt sich. Lassen Sie ihn.'], mg: ['egon: Das schwere MG. Flach bleiben!', 'egon: Nicht aufstehen, solange es hell ist!'],
  },
  szenen: {
    trichter: `
@ graben nacht | tommy 66 nah wunde muede | du 22 nah leder haube
> Im Trichter liegt schon einer. Ein Engländer, so alt wie du. Er hält sich mit beiden Händen den Bauch. Neben ihm eine Tasche mit Handgranaten.
tommy (angst): Water. Please.
> In deiner Feldflasche ist noch ein halber Becher.
? Ihm das Wasser geben. {nl_wasser} -> wasser
? Die Handgranaten nehmen. {nl_granaten} -> nimm
? Weiterkriechen. {nl_weiter} -> weg
:wasser
> Er trinkt mit beiden Händen wie ein Kind. Dann zeigt er nach Norden.
tommy (muede): Lewis gun. Three men. Go left, Jerry.
> Er sagt dir seinen Namen. Arthur. [bruch_geholfen ? Das hat schon einmal einer getan, 1911, und du hast ihn dir auch gemerkt. | ] Du bleibst, bis er schläft. Die Feldflasche lässt du ihm da.
-> ende
:nimm
> Er sieht dir zu, wie du sie nimmst. Er sagt nichts mehr. Das Wasser trinkst du später selbst.
-> ende
:weg
> Hinter dir sagt er es noch einmal, leiser. Dann ist es still.`,
    posten: `
@ graben nacht | soldat 60 nah helm +gewehr ruft
soldat (ruft): Halt! Parole!
> Die Parole wechselt jeden Abend. Fliegern sagt sie niemand.
? „Flieger! Zwei Mann, einer verwundet!“ {nl_laut} -> laut
? „Das war in Schöneberg“ pfeifen, ganz leise. {nl_pfiff} -> pfiff
? Nichts sagen und weiterkriechen. {nl_stumm, nl_laut} -> stumm
:laut
soldat (zorn): Dann brüll nicht so, Mensch! Links am Pfahl ist die Gasse.
> Zu spät. Drüben haben sie es auch gehört.
-> ende
:pfiff
> Stille. Dann pfeift einer die zweite Zeile.
soldat (froh): Im Monat Mai. Schöneberg, wa? Links am Pfahl ist die Gasse. Und leise.
-> ende
:stumm
> Er schießt. Die Kugel schlägt in den Pfahl neben deinem Kopf.
held (ruft): Nicht schießen! Flieger!
soldat: Sag das doch gleich! Links am Pfahl ist die Gasse!`,
    allein: `
@ graben nacht | soldat l nah helm | du r nah leder haube
soldat: Zwei Mann, hieß es.
{wenn nl_egonweg}> Du sagst, dass sie ihn mitgenommen haben. Es stimmt, und es klingt trotzdem wie eine Ausrede.
{wenn nl_egonweg}{dann nl_bleibt}
{wenn nl_egonweg}-> ende
? Umkehren und ihn holen. {nl_zurueck}
? In den Graben springen. {nl_bleibt}`,
  },
};
const EINSAETZE = { niemandsland: NML }; // die anderen tragen sich in ihren Dateien ein
/* ===== Einsatz „Sechzehn Namen“, Dezember 1916, Goole in Yorkshire =====
   Belegt: In der Nacht vom 9. auf den 10. August 1915 warf das Marineluftschiff L 9 unter Kapitänleutnant Odo Loewe seine Bomben auf Goole und meldete Hull. Es starben sechzehn Menschen,
   darunter eine Witwe und ihre beiden Töchter; zehn kleine Häuser zwischen North Street, Aire Street und George Street wurden zerstört (Ian Castle, zeppelinraids; Historic England, Denkmal
   von 1922 in Form eines offenen Buchs). In Goole hoben Winden ganze Kohlenkästen, die „Tom Puddings“, aus dem Wasser und kippten sie in Seeschiffe (Historic England). An der Ostküste war verdunkelt.
   Gunther Plüschow kam im Juli 1915 von Gravesend aus mit einem holländischen Dampfer nach Vlissingen; er gilt als der Einzige, dem die Flucht aus England gelang.
   Erfunden: Hannes, Tiedens, die Frau im Hof, die „Zeemeeuw“, die Lage der Häuser und Schuppen auf dieser Karte. 2.700 Punkte sind 150 Meter, das Hafengelände war viel größer.
   Kräfte: wenige Wächter, ein paar Schutzleute und eine Streife. Niemand rechnet hier mit entflohenen Offizieren, darum schießt auch keiner. */
const mauern = (y, l) => l.map(([a, b]) => [a, y, b, y + 9, 36, 'mauer']), wagen = (x, ...ys) => ys.map(y => [x - 22, y, x + 22, y + 88, 30, 'wagen']);
EINSAETZE.goole = {
  id: 'goole', name: 'Sechzehn Namen', ort: 'Goole, Yorkshire', wann: 'Dezember 1916, gegen drei Uhr früh', mond: [.2, .24, 400], ohne: 1, tarn: 1,
  karte: {
    w: 840, h: 2700, saat: 1915, wellen: [[190, 2.4], [64, 1.1], [21, .5]],
    pflaster: [[0, 2090, 840, 2200], [600, 1240, 840, 1880], [92, 1240, 250, 1880], [0, 215, 840, 350]],
    schutt: [[560, 2200, 740, 2310, 20], [440, 1980, 660, 2090, 24], [496, 1868, 530, 1904, 3]],
    gleis: [[[60, 2700], [60, 1250]], [[250, 2700], [250, 2370]], [[330, 2700], [330, 2370]], [[620, 2700], [620, 2370]], [[700, 2700], [700, 2370]], [[780, 1880], [780, 1250]], [[0, 400], [840, 400]]],
    wasser: [[250, 1240, 600, 1800], [0, 1090, 840, 1200], [0, 0, 840, 215]],
    steg: [[150, 1086, 184, 1204], [560, 1086, 640, 1204]], steg2: [[560, 186, 584, 236]],
    kohle: [[110, 770, 52, 18], [716, 776, 60, 22], [566, 560, 50, 17], [170, 548, 54, 18], [700, 1590, 36, 13], [300, 262, 34, 10], [704, 1318, 34, 14], [474, 2590, 30, 9]],
    kasten: [
      ...wagen(250, 2512, 2412), ...wagen(330, 2592, 2392), ...wagen(620, 2552, 2452), ...wagen(700, 2512, 2380), [516, 2430, 566, 2476, 36, 'bude'],
      [100, 2200, 284, 2310, 54, 'haus'], [340, 2200, 560, 2310, 54, 'haus'], [284, 2240, 312, 2272, 27, 'kiste'], [740, 2200, 840, 2310, 54, 'haus'], [100, 1980, 400, 2090, 54, 'haus'], [660, 1980, 840, 2090, 54, 'haus'],
      ...[160, 220, 280, 340, 394].map(x => [x, 1918, x + 6, 1980, 22, 'mauer']), ...[[100, 118], [146, 236], [264, 354], [382, 400], [690, 760], [790, 840]].map(([a, b]) => [a, 1912, b, 1919, 22, 'mauer']),
      [470, 2026, 548, 2034, 27, 'mauer'], [592, 2010, 600, 2070, 25, 'mauer'], [610, 2246, 680, 2254, 27, 'mauer'],
      ...mauern(1880, [[0, 30], [92, 500], [526, 600], [670, 840]]), [688, 1836, 728, 1872, 34, 'bude'],
      ...wagen(60, 1700, 1602, 1420), [122, 1560, 214, 1780, 50, 'schuppen'], [122, 1310, 214, 1500, 50, 'schuppen'],
      ...wagen(780, 1754, 1642, 1530, 1330), [606, 1470, 676, 1556, 62, 'winde'], [690, 1690, 730, 1728, 20, 'kiste'], [640, 1740, 682, 1776, 22, 'kiste'], [632, 1356, 674, 1394, 27, 'kiste'], [664, 1214, 720, 1236, 27, 'holz'], [640, 1300, 676, 1334, 20, 'kiste'],
      [226, 1640, 248, 1668, 27, 'kiste'], [286, 1690, 332, 1760, 10, 'boot'], [286, 1614, 332, 1684, 10, 'boot'], [286, 1538, 332, 1608, 10, 'boot'], [540, 1478, 592, 1548, 14, 'boot'], [400, 1300, 500, 1740, 28, 'kahn'], [204, 1036, 254, 1078, 34, 'bude'],
      [60, 960, 210, 1010, 27, 'holz'], [250, 960, 400, 1010, 27, 'holz'], [462, 960, 556, 1010, 27, 'holz'], [640, 960, 800, 1010, 27, 'holz'], [34, 850, 150, 900, 27, 'holz'], [200, 850, 330, 900, 27, 'holz'], [384, 850, 524, 900, 27, 'holz'], [600, 850, 760, 900, 27, 'holz'],
      [40, 650, 190, 700, 27, 'holz'], [240, 650, 346, 700, 27, 'holz'], [516, 650, 640, 700, 27, 'holz'], [700, 650, 796, 700, 27, 'holz'], [330, 500, 440, 548, 27, 'holz'], [660, 500, 790, 548, 27, 'holz'],
      ...[60, 158, 430, 640].map(x => [x, 378, x + 88, 422, 30, 'wagen']), [350, 292, 388, 330, 60, 'kran'], [120, 286, 172, 324, 21, 'kiste'], [456, 288, 500, 322, 20, 'kiste'], [700, 280, 756, 320, 22, 'kiste'],
      [70, 44, 790, 196, 30, 'schiff'], [196, 215, 262, 262, 62, 'winde'],
    ],
    poller: [[100, 228], [420, 228], [680, 228], [770, 228], [238, 1300], [238, 1540], [612, 1300]], taue: [[100, 228, 130, 170], [770, 228, 730, 180], [680, 228, 650, 190]],
  },
  held: { x: 440, y: 2640, a: -1.57, tracht: 'jacke' }, mit: { id: 'tiedens', x: 464, y: 2664, a: -1.57, tracht: 'tiedens' },
  lampen: [[541, 2422, 32, .42, 170], [636, 1866, 44, .5, 220], [690, 1500, 52, .55, 250], [664, 1066, 40, .5, 210], [430, 768, 14, .78, 230, 1], [604, 236, 38, .62, 240], [268, 286, 48, .4, 170]],
  winden: [[641, 1512, 760, 9, 10], [229, 238, 620, 8, 10]],
  trupps: {
    gleis: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 480, y: 2400, a: 1.57, rund: 1, pfad: [[480, 2540, 2.2], [400, 2520, 1], [400, 2400, 2.6], [480, 2396, 1]] }],
    strasse: [{ waffe: 'laterne', licht: 1, tracht: 'bobby', x: 700, y: 2146, a: 3.14, rund: 1, pfad: [[180, 2146, 3], [420, 2146, .5], [760, 2146, 3.4], [420, 2146, .5]] }],
    tor: [{ waffe: 'knueppel', tracht: 'bobby', x: 668, y: 1846, a: 1.9, fix: 1, schwenk: .7 }, { waffe: 'laterne', licht: 1, tracht: 'bahn', x: 62, y: 1850, a: 1.57, fix: 1, schwenk: .5 }],
    kai: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 232, y: 1300, a: 1.57, rund: 1, pfad: [[232, 1530, 1.6], [106, 1530, 2.4], [106, 1290, 1.4], [232, 1286, 2]] }, { waffe: 'knueppel', tracht: 'kohle', x: 700, y: 1520, a: 3.1, fix: 1, schwenk: .35 }, { waffe: 'laterne', licht: 1, tracht: 'kohle', x: 718, y: 1420, a: 1.57, rund: 1, pfad: [[718, 1640, 2.2], [718, 1410, 3]] }],
    schleuse: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 166, y: 1050, a: 1.57, rund: 1, pfad: [[166, 1222, 1.6], [400, 1222, 3.4], [166, 1222, .4], [166, 1050, 4.5]] }, { waffe: 'enfield', x: 618, y: 1070, a: 1.57, fix: 1, schwenk: .8 }],
    holz: [{ waffe: 'knueppel', tracht: 'kohle', x: 402, y: 758, a: .4, fix: 1, schwenk: .5 }, { waffe: 'knueppel', tracht: 'kohle', x: 456, y: 786, a: -2.6, fix: 1, schwenk: .5 }, { waffe: 'laterne', licht: 1, x: 810, y: 930, a: 3.14, rund: 1, pfad: [[18, 930, 2], [18, 610, 2], [480, 600, 2], [818, 610, 2], [818, 930, 2]] }],
    schiff: [{ waffe: 'knueppel', tracht: 'bobby', x: 548, y: 262, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'knueppel', tracht: 'kohle', x: 318, y: 292, a: -2.7, fix: 1, schwenk: .25 }], quai: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 800, y: 350, a: 3.14, rund: 1, pfad: [[560, 350, 1.4], [70, 350, 3], [400, 350, .5], [800, 350, 3.4]] }],
  },
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Nach Norden, zum Schiff', 'tipp gehen', 'rein gleis'] },
    { id: 'schiff', wann: ['seit los 4'], tu: ['sag tiedens Ganz hinten liegt es. HOLLAND steht dran, so groß wie ein Haus.'] },
    { id: 'laterne', wann: ['seit los 9'], tu: ['tipp laterne'] },
    { id: 'werfen', wann: ['oben 2600', 'seit laterne 6'], tu: ['tipp werfen'] },
    { id: 'strasse', wann: ['oben 2345'], tu: ['punkt', 'rein strasse', 'sag tiedens Goole. Nie gehört. Hier war bestimmt noch nie etwas los.'] },
    { id: 'aufrecht', wann: ['seit strasse 6'], tu: ['tipp aufrecht'] },
    { id: 'luecke', wann: ['oben 2130'], tu: ['sag tiedens Da fehlen Häuser. Eine ganze Reihe.', 'rein tor'] },
    { id: 'frau', wann: ['nah 420 1948 150', 'oben 1985', 'ruhig'], tu: ['blatt frau'] },
    { id: 'mauer', wann: ['oben 1960', 'merk goole_verschwiegen'], tu: ['punkt', 'sag tiedens In der Mauer ist ein Loch. Glück muss man haben.'] },
    { id: 'mauer2', wann: ['oben 1960', 'merk goole_gesagt'], tu: ['punkt', 'sag tiedens Das Loch in der Mauer … Das war auch eine von unseren.'] },
    { id: 'hafen', wann: ['oben 1866'], tu: ['punkt', 'rein kai', 'ziel Über Schleuse oder Brücke', 'tipp winde'] },
    { id: 'kaesten', wann: ['oben 1680', 'nicht goole_gesagt'], tu: ['sag tiedens Sehen Sie das? Die heben den ganzen Kahn aus dem Wasser und kippen ihn aus.'] },
    { id: 'stumm', wann: ['oben 1680', 'merk goole_gesagt'], tu: ['sag tiedens Achtzehnhundert Meter. Von oben war das nur ein dunkler Fleck an einem Fluss.'] },
    { id: 'schleuse', wann: ['oben 1330'], tu: ['punkt', 'rein schleuse', 'sag tiedens Links geht es über das Schleusentor. Rechts ist die Brücke, da steht Militär.'] },
    { id: 'holz', wann: ['oben 1070'], tu: ['punkt', 'rein holz', 'ziel Durch das Holzlager zum Dampfer'] },
    { id: 'quai', wann: ['oben 600'], tu: ['rein schiff', 'rein quai'] },
    { id: 'kai', wann: ['oben 480', 'ruhig'], tu: ['punkt', 'blatt kai'] },
    { id: 'an_bord', wann: ['seit kai 0.1', 'folgt'], tu: ['ziel An Bord: Planke oder Kohlenrutsche', 'tipp planke'] },
    { id: 'stellt', wann: ['merk goole_stellt'], tu: ['ziel Warten, bis der Schutzmann fort ist', 'mitgeh 640 330'] },
    { id: 'stellt2', wann: ['merk goole_stellt', 'mitnah 640 330 16'], tu: ['sag tiedens Hello! I am a German officer!', 'geh schiff 640 300'] },
    { id: 'stellt3', wann: ['seit stellt2 5'], tu: ['geh quai 815 345', 'sag tiedens From the Zeppelin. Yes. That one.'] },
    { id: 'stellt4', wann: ['seit stellt2 9'], tu: ['mitgeh 812 340', 'geh schiff 800 335'] },
    { id: 'stellt5', wann: ['seit stellt4 6'], tu: ['ziel Der Weg ist frei. An Bord'] },
    { id: 'stellt6', wann: ['seit stellt4 14', 'mitnah 812 340 12'], tu: ['mit weg', 'fort schiff', 'fort quai'] },
    { id: 'planke', wann: ['nah 572 240 26'], tu: ['aus heim'] },
    { id: 'rutsche', wann: ['nah 292 236 24'], tu: ['merk goole_rutsche', 'aus heim'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hört und sieht man.', 'W A S D: gehen. Mit Umschalt rennst du, und das hört und sieht man.'],
    laterne: ['Der Mann mit der Laterne sieht nur, was vor ihm liegt. Bleib hinter den Wagen, bis er sich umdreht.', 'Der Mann mit der Laterne sieht nur, was vor ihm liegt. Bleib hinter den Wagen, bis er sich umdreht.'],
    werfen: ['Rechter Daumen: zielen, Loslassen wirft ein Stück Kohle. Wer es hört, geht nachsehen. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen wirft ein Stück Kohle. Wer es hört, geht nachsehen. Rechte Taste: doch nicht.'],
    aufrecht: ['Du trägst eine Arbeitsjacke. Wer aufrecht geht, fällt von Weitem nicht auf. Aus der Nähe schon.', 'Du trägst eine Arbeitsjacke. Wer aufrecht geht, fällt von Weitem nicht auf. Aus der Nähe schon.'],
    winde: ['Wenn die Kohlenwinde läuft, hört man deine Schritte kaum. Dann geh.', 'Wenn die Kohlenwinde läuft, hört man deine Schritte kaum. Dann geh.'],
    kohle: ['Kohle. Du füllst dir die Taschen.', 'Kohle. Du füllst dir die Taschen.'],
    planke: ['An der Planke steht ein Schutzmann. Wirf etwas weit weg, dann geht er vielleicht nachsehen.', 'An der Planke steht ein Schutzmann. Wirf etwas weit weg, dann geht er vielleicht nachsehen.'],
  },
  ausgaenge: ['heim', 'gefasst'], tafel: { gefasst: ['Gefasst', 'Eine Hand auf der Schulter. „Now then“, sagt jemand.'] }, ende: { y: 230, t: 'am Schiff' },
  bericht(S, w, aus) { if (aus === 'heim' && !S.alarme) w.goole_ungesehen = 1; },
  rufen: { horch: ['Who’s there?', 'Hello?', 'That you, Joe?', 'Bloody cats.'], alarm: ['Oi! You there!', 'Stop!', 'Stop that man!'], verloren: ['Where’s he gone?', 'Could’ve sworn …', 'Must’ve been a cat.'] },
  rufe: { alarm: ['tiedens: Weg hier!', 'tiedens: Ins Dunkle, Wieland!'], entkommen: ['tiedens: Der sucht uns jetzt woanders. Weiter.', 'tiedens: Noch einmal halte ich das nicht aus.'] },
  szenen: {
    frau: `
@ hof nacht | hafenfrau 64 nah +kerze | du 24 nah mantel schieber | tiedens l weit mantel schieber angst
> In einem Hof geht eine Tür auf. Eine Frau mit einer Kerze ist auf dem Weg zum Abtritt. Sie sieht deine Jacke an, deine Mütze und deine Hände.
hafenfrau: You off the Dutch boat, love?
?? Sie hält dich für einen Matrosen vom holländischen Schiff. Was antwortest du?
? „Holland, ja“, sagen und nicken. {goole_brot} -> brot
? „Yes, madam. I have lost my way.“ -> times
? Den Finger an die Mütze legen und weitergehen. -> stumm
:brot
hafenfrau (froh): Thought so. You look half starved, you lot.
> Sie geht ins Haus und kommt mit einem Stück Brot zurück, in Zeitungspapier gewickelt.
-> luecke
:times
> So steht es in der Times, und so sagst du es auch. Sie legt den Kopf schief.
hafenfrau (lacht): Hark at you. You talk like a newspaper.
-> luecke
:stumm
hafenfrau: Mind the hole, then!
-> luecke
:luecke
@ ruinen nacht | hafenfrau 70 nah muede +kerze | du 26 nah mantel schieber
> Sie zeigt mit der Kerze auf die Lücke, wo eine Häuserreihe fehlt. Dein Englisch reicht, um jedes Wort zu verstehen. Ein Zeppelin, sagt sie, vorletzten Sommer, am neunten August. Sechzehn Tote. Eine Mutter und ihre beiden Töchter, gleich um die Ecke.
hafenfrau: They were after Hull, it said in the paper. Hull!
> Sie schüttelt den Kopf, als hätte sich jemand in der Hausnummer geirrt. Dann geht die Tür zu.
@ ruinen nacht | tiedens 68 nah mantel schieber | du 26 nah mantel schieber
> Tiedens kommt hinter der Mauer hervor. Er kann nach den Sternen steuern, aber er kann kein Englisch.
tiedens: Was hat sie gesagt?
?? Am neunten August 1915 saß er in dem Luftschiff, das Hull gemeldet hat. Was sagst du ihm?
? Die Wahrheit: Es war nicht Hull. Es war hier. {goole_gesagt} -> wahr
? „Dass es heute Nacht kalt ist.“ {goole_verschwiegen} -> kalt
:wahr
> Er sieht die Lücke an, als stünde dort etwas geschrieben. Lange sagt er nichts.
tiedens (muede): Wie viele?
held: Sechzehn.
tiedens (muede): Weiter. Stehen Sie da nicht herum, Wieland. Weiter.
-> ende
:kalt
tiedens (froh): Dafür kommt sie extra heraus? Weiber.
> Er schlägt den Kragen hoch und geht an der Lücke vorbei. Er ist noch immer der Mann, der Hull getroffen hat.`,
    kai: `
@ hafen nacht | tiedens 66 nah mantel schieber | du 26 nah mantel schieber
{wenn goole_gesagt}-> sagt
{wenn goole_verschwiegen}-> schweigt
> An der Kranbude hängt eine Sammelbüchse, darüber eine Tafel. Sechzehn Namen und ein Datum, der neunte August 1915. Darunter steht, dass die Deutschen in jener Nacht nach Hull wollten.
tiedens: Was steht da?
?? Er kann kein Englisch, und in jener Nacht saß er in dem Luftschiff. Was sagst du ihm?
? Die Wahrheit: Es war nicht Hull. Es war hier. {goole_gesagt} -> sagt
? „Bitte nicht in den Hafen spucken.“ {goole_verschwiegen} -> schweigt
:sagt
> Zwischen euch und dem Schiff liegen noch dreißig Schritte, eine Laterne und ein Schutzmann. Tiedens zieht die Mütze ab und streicht sich die Haare glatt.
tiedens: Ich gehe jetzt zu dem Schutzmann dort und sage ihm, wer ich bin. Dann hat er zu tun, und Sie gehen an Bord.
held: Sie müssen das nicht.
tiedens (muede): Sechzehn. Einer muss doch einmal hingehen und klingeln.
?? Er wartet auf eine Antwort. Was sagst du?
? Ihm die Hand geben. {goole_stellt, goole_hand} -> geht
? „Damit wird keiner wieder lebendig.“ {goole_stellt} -> doch
:doch
tiedens: Nein. Aber ich weiß jetzt, wie die Stadt heißt.
-> geht
:geht
> Er rückt sich die gestohlene Jacke zurecht wie eine Uniform.
-> ende
:schweigt
tiedens (froh): Komisches Nest. Kein einziges Licht. Als hätten die hier Angst vor uns.
> Vor dem Schiff steht ein Schutzmann unter der Laterne. Links kippt die Winde Kohle in den Bunker. Beides sind Wege an Bord.`,
  },
};
/* ===== Einsatz „Die Nummer am Wrack“, 21. Juni 1917, bei Bullecourt =====
   Belegt: Im Juni 1917 lagen sich bei Bullecourt Deutsche und Engländer in zerschossenen Gräben gegenüber; seit dem 11. April standen dort die Wracks englischer Tanks (Australian War Memorial).
   Ein Luftsieg zählte bei den Deutschen nur, wenn das Flugzeug hinter den eigenen Linien lag oder jemand am Boden den Absturz bezeugte (Wikipedia „Aerial victory standards of World War I“). Die Nummern
   vom Seitenruder waren Beweis und Andenken. Nächtliche Streifen gingen ohne Gewehr, mit Keulen und Messern, weil Lärm sie verriet, und am liebsten brachten sie einen Gefangenen mit („Trench raiding“).
   Beide Seiten warfen einander Nachrichten über tote Flieger ab. Am 21. Juni ging die Sonne dort um 22.02 Uhr unter und um 5.38 Uhr auf (deutsche Sommerzeit), zwei Tage nach Neumond.
   Erfunden: Hannes, Rieck, Garland, Pryce, der Streit um den Abschuss, die Lage von Tank, Wrack und Posten und diese Nacht. 1.980 Punkte sind 110 Meter.
   Kräfte: vier Horchposten, die im Loch bleiben, Licht schießen und die Streife rufen, eine Streife (3) im Hohlweg, später ein Bergungstrupp (3), dazu das MG drüben im Graben.
   Hinaus geht es nach oben, zurück nach unten. Laut arbeiten darf man nur, wenn die eigene Batterie schießt. */
EINSAETZE.nummer = {
  id: 'nummer', name: 'Die Nummer am Wrack', ort: 'Bei Bullecourt', wann: '21. Juni 1917, kurz nach Mitternacht', mond: [.11, .44, 430], ohne: 4, fang: 'gefangen', wurf: { n: 'Dosen' }, laut: 'Batterie schießt: Dich hört keiner',
  karte: {
    w: 840, h: 1980, saat: 2106,
    trichter: [[300, 1560, 56, 20], [540, 1530, 60, 22], [130, 1470, 52, 18], [700, 1440, 54, 19], [410, 1400, 58, 22], [240, 1300, 54, 19], [470, 1236, 48, 17], [120, 1190, 50, 18], [740, 1270, 50, 18], [330, 1130, 46, 16], [180, 850, 54, 20], [330, 800, 50, 18], [560, 850, 54, 20], [700, 760, 56, 20], [250, 660, 46, 16], [580, 640, 52, 19], [330, 510, 46, 16], [500, 500, 48, 17], [720, 560, 46, 16], [130, 560, 48, 17]],
    streu: [[1120, 1600, 9, 22, 48], [420, 900, 7, 22, 46], [380, 1840, 60, 6, 15], [200, 330, 6, 20, 40]],
    frei: [[416, 1730, 90], [440, 650, 120], [612, 1160, 110], [250, 1660, 50], [676, 1660, 44], [604, 494, 50], [250, 468, 50], [98, 1262, 50], [416, 1580, 40]],
    graben: [{ p: [[-20, 1896], [200, 1874], [430, 1898], [640, 1872], [860, 1890]], b: 50, t: 36, wall: 9 }, { p: [[424, 1890], [446, 1812], [414, 1744], [418, 1716]], b: 42, t: 22, wall: 6 }, { p: [[-20, 1024], [170, 990], [400, 1020], [620, 976], [860, 996]], b: 66, t: 19, wall: 8 }, { p: [[-20, 196], [200, 214], [430, 190], [640, 216], [860, 200]], b: 50, t: 34, wall: 9 }],
    damm: [{ p: [[226, 490], [276, 492]], b: 12, h: 9 }, { p: [[574, 512], [624, 518]], b: 12, h: 9 }, { p: [[72, 1282], [120, 1288]], b: 12, h: 9 }],
    klotz: [[612, 1160, 146, 74, -.42, 40], [437, 647, 116, 17, .9, 11]], fest: [[470, 688, 11, 18]],
    draht: [{ p: [[-20, 1672], [180, 1652], [420, 1672], [640, 1654], [860, 1668]], b: 48, luecke: [[250, 26], [676, 22]] }, { p: [[-20, 330], [220, 342], [480, 322], [860, 336]], b: 50, luecke: [] }],
  },
  tank: { x: 612, y: 1160, a: -.42 }, wrack: { x: 440, y: 650, a: .9, typ: 'nieuport' },
  held: { x: 434, y: 1880, a: -1.57, tracht: 'feldmuetze' }, mit: { id: 'rieck', x: 470, y: 1892, a: 3.1, tracht: 'rieck' },
  winden: [[420, 990, 4000, 13, 8.5, 'batterie']],
  leucht: { takt: [15, 24], alarm: [4, 7], b: 1950, d: 90 }, mg: { x: 430, z: 40, oben: 1 },
  arbeit: [
    { id: 'heben', x: 433, y: 641, r: 46, dauer: 7, takt: 1.15, laut: 270, knopf: 'HERAUSHEBEN', b: 'heben', wenn: 'merk nummer_hilfe' },
    { id: 'nummer', x: 379, y: 591, r: 36, dauer: 6, takt: .85, laut: 240, knopf: 'SCHNEIDEN', b: 'messer', wenn: 'merk nummer_selbst' },
    { id: 'sehen', x: 464, y: 684, r: 40, dauer: 2.6, takt: .8, laut: 0, licht: 1, knopf: 'NACHSEHEN', b: 'lampe', wenn: 'seit wrack 0' },
  ],
  trupps: {
    tank: [{ waffe: 'enfield', x: 536, y: 1262, a: 2.2, fix: 1, bleibt: 1, schwenk: .85 }, { waffe: 'enfield', x: 98, y: 1262, a: 1.1, fix: 1, bleibt: 1, schwenk: .7 }],
    streife: [{ waffe: 'keule', tracht: 'streifer', x: 40, y: 1016, a: 0, rund: 1, pfad: [[770, 986, 5], [60, 1012, 5]] }, { waffe: 'keule', tracht: 'streifer', x: 66, y: 1010, a: 0, rund: 1, pfad: [[790, 986, 5], [80, 1012, 5]] }, { waffe: 'webley', x: 20, y: 1014, a: 0, rund: 1, pfad: [[740, 984, 5], [30, 1016, 5]] }],
    sappe: [{ waffe: 'enfield', x: 250, y: 468, a: 1.5, fix: 1, bleibt: 1, schwenk: .9 }, { waffe: 'enfield', x: 604, y: 494, a: 1.9, fix: 1, bleibt: 1, schwenk: .9 }],
    garland: [{ waffe: 'keule', fried: 1, tracht: 'garland', x: 457, y: 619, a: 2.4, fix: 1, schwenk: .15 }],
    bergung: [{ waffe: 'keule', tracht: 'streifer', x: 806, y: 420, pfad: [[560, 560, 1], [500, 640, 5], [560, 960, 3], [420, 1280, 3], [250, 1420, 6], [480, 1440, 4]] }, { waffe: 'webley', x: 820, y: 446, pfad: [[590, 590, 1], [480, 720, 5], [500, 980, 3], [380, 1330, 3], [300, 1460, 6], [530, 1420, 4]] }, { waffe: 'keule', tracht: 'streifer', x: 820, y: 396, pfad: [[540, 580, 1], [400, 700, 5], [440, 960, 3], [330, 1290, 3], [200, 1480, 6], [450, 1470, 4]] }],
  },
  dinge: [
    { art: 'verband', x: 120, y: 1470, t: 'Ein Verbandpäckchen.' },
    { art: 'kohle', x: 560, y: 1300, n: 4, t: 'Leere Konservendosen. Geworfen scheppern sie weit.' },
    { art: 'kohle', x: 330, y: 800, n: 4, t: 'Noch vier Dosen.' },
  ],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Hinaus zum Wrack, Rieck bleibt hinter dir', 'tipp gehen', 'rein tank', 'sag rieck Drei Regeln, Herr Flieger. Bei Licht: liegen bleiben.'] },
    { id: 'regel2', wann: ['seit los 4.6'], tu: ['sag rieck Bei Krach: laufen. Unsere Batterie schießt über uns weg, immer acht Sekunden lang.'] },
    { id: 'regel3', wann: ['seit draht 6'], tu: ['sag rieck Und wenn einer hustet, waren Sie es nicht.', 'tipp krach'] },
    { id: 'draht', wann: ['oben 1760', 'seit regel2 4'], tu: ['punkt', 'sag rieck Die Gasse ist links. An den Drähten hängen Dosen, die scheppern.'] },
    { id: 'dahinter', wann: ['oben 1600'], tu: ['punkt', 'tipp licht'] },
    { id: 'tank', wann: ['oben 1500', 'seit regel3 3'], tu: ['sag rieck Rechts steht der Tank, seit April. Darunter sitzt nachts einer von drüben, und links im Trichter noch einer.', 'tipp werfen', 'rein streife'] },
    { id: 'weg', wann: ['oben 1190'], tu: ['punkt', 'sag rieck Der Hohlweg. Da laufen drei auf und ab wie Nachtwächter. Mit Keulen. Die wollen einen lebend.', 'tipp streife'] },
    { id: 'drueben', wann: ['oben 930'], tu: ['punkt', 'rein sappe', 'rein garland', 'sag rieck Das Dunkle da vorn. Das ist er.'] },
    { id: 'wrack', wann: ['nah 440 650 92', 'ruhig'], tu: ['merk nummer_da', 'blatt wrack'] },
    { id: 'hilft', wann: ['merk nummer_hilfe'], tu: ['ziel Den Toten herausheben, wenn die Batterie schießt', 'tipp arbeit'] },
    { id: 'selbst', wann: ['merk nummer_selbst'], tu: ['ziel Die Nummer aus dem Seitenruder schneiden', 'tipp arbeit'] },
    { id: 'faengt', wann: ['merk nummer_fang'], tu: ['sag rieck Ich bringe ihn heim. Zurück finden Sie allein, Herr Flieger.', 'mitgeh 330 940', 'geh garland 350 930'] },
    { id: 'faengt2', wann: ['seit faengt 14'], tu: ['mit weg', 'fort garland'] },
    { id: 'loch', wann: ['getan sehen'], tu: ['blatt loch'] },
    { id: 'gabe', wann: ['getan heben'], tu: ['blatt gabe'] },
    { id: 'zieht', wann: ['seit gabe 0.2'], tu: ['last garland', 'geh garland 700 250'] },
    { id: 'zieht2', wann: ['seit zieht 26'], tu: ['fort garland'] },
    { id: 'hat', wann: ['getan nummer'], tu: ['merk nummer'] },
    { id: 'zurueck', wann: ['merk nummer'], tu: ['merk nummer_kehrt', 'punkt', 'ziel Zurück in den Graben, mit der Nummer', 'ende 1748 am Graben', 'geh streife 560 720'] },
    { id: 'ohne', wann: ['merk nummer_verzicht'], tu: ['merk nummer_kehrt', 'punkt', 'ziel Zurück in den Graben, ohne Nummer', 'ende 1748 am Graben', 'geh streife 560 720'] },
    { id: 'kommen', wann: ['merk nummer_kehrt'], tu: ['sag rieck Die drei kommen den Hang herauf. Runter, in den Trichter!', 'tipp kommen'] },
    { id: 'bergung', wann: ['seit kommen 12'], tu: ['rein bergung', 'sag rieck Und da hinten kommen noch welche. Mit einer Trage.'] },
    { id: 'still', wann: ['merk nummer_kehrt', 'unten 1100'], tu: ['winde 0 aus', 'sag rieck Das war die letzte Lage. Jetzt hört man uns.', 'tipp hell'] },
    { id: 'still2', wann: ['merk nummer_kehrt', 'unten 1100', 'merk nummer_fang'], tu: ['tipp hell'] },
    { id: 'fern', wann: ['merk nummer_kehrt', 'unten 1330'], tu: ['punkt', 'sag rieck Es wird hell. In einer Stunde schießen sie hier auf jede Lerche.'] },
    { id: 'heim', wann: ['unten 1748', 'merk nummer'], tu: ['aus heim'] },
    { id: 'heim2', wann: ['unten 1748', 'merk nummer_verzicht'], tu: ['aus leer'] },
    { id: 'umkehr', oft: 15, wann: ['unten 1748', 'seit wrack 0', 'nicht nummer', 'nicht nummer_verzicht'], tu: ['blatt umkehr'] },
    { id: 'gibtauf', wann: ['merk nummer_auf'], tu: ['aus leer'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen läufst du, und das hört man.', 'W A S D: gehen. Mit Umschalt läufst du, und das hört man.'],
    krach: ['Oben steht, wann die Batterie schießt. Dann hört man weder Schritte noch das Messer.', 'Oben steht, wann die Batterie schießt. Dann hört man weder Schritte noch das Messer.'],
    licht: ['Leuchtkugel: hinlegen und nicht bewegen. Wer steht, auf den schießt das MG drüben.', 'Leuchtkugel: hinlegen (Leertaste) und nicht bewegen. Wer steht, auf den schießt das MG drüben.'],
    werfen: ['Rechter Daumen: zielen, Loslassen wirft eine leere Dose. Wer sie hört, sieht dort nach. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen wirft eine leere Dose. Wer sie hört, sieht dort nach. Rechte Taste: doch nicht.'],
    streife: ['Im Trichter warten, bis die drei vorbei sind. Dann hinüber.', 'Im Trichter warten, bis die drei vorbei sind. Dann hinüber.'],
    arbeit: ['Am Ring steht unten ein Knopf. Er macht Lärm: Fang erst an, wenn die Batterie schießt. Bei Licht hör auf und leg dich hin.', 'Am Ring: E. Das macht Lärm: Fang erst an, wenn die Batterie schießt. Bei Licht hör auf und leg dich hin.'],
    kommen: ['Die Streife kommt zum Wrack. Lass sie vorbei, oder wirf eine Dose weit weg.', 'Die Streife kommt zum Wrack. Lass sie vorbei, oder wirf eine Dose weit weg.'],
    hell: ['Die Batterie schweigt, und es dämmert. Geh langsam und bleib in den Trichtern.', 'Die Batterie schweigt, und es dämmert. Geh langsam und bleib in den Trichtern.'],
  },
  ausgaenge: ['heim', 'leer', 'gefangen'], tafel: { gefangen: ['Gefangen', '„Got one“, sagt jemand. Es klingt zufrieden.'] }, ende: { y: 660, t: 'am Wrack' },
  bericht(S, w, aus) { if (aus === 'heim') w.nummer = 1; else delete w.nummer; if (aus !== 'gefangen' && !S.alarme) w.nummer_ungesehen = 1; if (aus === 'gefangen') delete w.nummer_verzicht; },
  rufen: { horch: ['What was that?', 'Hear that, Bill?', 'Quiet!'], alarm: ['There! Jerry!', 'Light! Give us a light!', 'Take him alive!'], verloren: ['Lost him.', 'Rats. Always rats.', 'Where’d he go?'] },
  rufe: { alarm: ['rieck: Weg! In den nächsten Trichter!', 'rieck: Laufen, Herr Flieger!'], entkommen: ['rieck: Die suchen jetzt woanders. Weiter.'], mg: ['rieck: Flach! Das ist das MG!'], wund: ['rieck: Hat er Sie? Beißen Sie auf den Ärmel.', 'rieck: Runter mit Ihnen!'] },
  szenen: {
    wrack: `
@ front nacht | bruch 34 90 s84 | garland 70 nah traurig | du 22 nah feldgrau feld
> Neben dem Wrack kniet schon einer. Er hat keinen Helm und kein Gewehr. Er redet leise mit einem, der nicht antwortet.
> Als er euch sieht, hebt er die Hände, aber nur halb.
garland (angst): I’m not armed. I’m a pilot. I’ve come for Davy, that’s all.
> Im Sitz liegt der Mann, den du gestern Abend abgeschossen hast. Jemand hat ihm eine Lederjacke über das Gesicht gelegt.
@ front nacht flach | rieck 26 nah | garland 74 nah traurig
rieck: Den nehmen wir mit. Für einen Gefangenen gibt es drei Tage Urlaub.
?? Der Engländer ist Flieger wie du. Er ist allein herausgekommen, um seinen toten Freund zu holen. Was tust du?
? Ihm helfen, den Toten aus dem Sitz zu heben. {nummer_hilfe} -> hilft
? „Er holt seinen Freund, ich hole meine Nummer.“ {nummer_lassen, nummer_selbst} -> laesst
? Ihn gefangen nehmen. {nummer_fang, nummer_selbst} -> faengt
:hilft
> Du steckst das Messer weg und legst die Hand unter die Schulter des Toten. Der Engländer sieht dich an, als hätte er mit allem gerechnet, nur damit nicht.
garland: He’s stuck. The frame’s bent. It’ll make a row.
rieck (muede): Das wird krachen. Warten Sie auf unsere Batterie, Herrgott.
-> ende
:laesst
> Du zeigst auf das Seitenruder und auf dein Messer. Er nickt. Dann beugt er sich wieder über den Sitz und zieht, und nichts bewegt sich.
rieck: Drei Tage Urlaub. Ich sage es nur.
-> ende
:faengt
> Er sagt nichts. Er zieht nur die Lederjacke über dem Gesicht noch einmal gerade, dann steht er auf.
garland (muede): His name’s Pryce. Someone ought to write it down.`,
    gabe: `
@ front nacht | garland 64 nah muede | bruch 20 88 s70 | du 32 nah feldgrau feld
> Zu dritt legt ihr ihn auf eine Zeltbahn. Er ist leichter, als du gedacht hast. Der Engländer geht zum Leitwerk, und mit vier Schnitten holt er die Nummer aus dem Tuch. Er hält sie dir hin.
garland: You’ll want this. They always want this, don’t they?
> Er weiß es also. Er weiß, wer du bist.
garland: He was twenty. David Pryce. Who shall I say it was?
held: Wieland.
?? Er hält dir das Stück Leinwand hin. Ohne die Nummer zählt der Abschuss nicht für dich. Was tust du?
? Die Nummer nehmen. {nummer} -> nimm
? Den Kopf schütteln. Er soll sie mitnehmen. {nummer_verzicht} -> lass
:nimm
> Du rollst sie zusammen und steckst sie unter die Jacke. Sie riecht nach Lack und Rizinusöl.
-> ende
:lass
> Er versteht erst nicht. Dann legt er sie auf die Zeltbahn und knöpft die Lederjacke darüber zu.
rieck (zorn): Dafür kriechen wir hier herum?`,
    loch: `
@ front nacht flach | bruch 50 92 s120 | du 24 nah feldgrau feld +lampe
> Du hältst die Hand um Riecks Taschenlampe. Du hast von hinten geschossen, deine Treffer müssten im Holz hinter dem Sitz stecken. Dort ist nichts.
> Vorn unter dem Motor ist ein Loch, so groß wie ein Teller, von unten nach oben gerissen. Im Blech stecken Splitter. Das war kein Maschinengewehr. Das war eine Granate der Flak.
{dann nummer_splitter}
{wenn nummer_fang}> Außer dir hat es niemand gesehen.
{wenn !nummer_fang}rieck: Was gefunden?
{wenn !nummer_fang}held: Nein.`,
    umkehr: `
@ graben nacht | soldat 70 nah helm | du 26 nah feldgrau feld muede
soldat: Und? Haben Sie Ihre Nummer?
?? Du hast sie nicht. Das Wrack liegt sechzig Meter hinter dir, und es wird langsam hell. Was tust du?
? Noch einmal hinaus. {nummer_weiter}
? In den Graben steigen. Dann eben ohne. {nummer_auf}`,
  },
};
/* ===== Einsatz „Achselstücke“, November 1918, Schlesisches Tor bis Treptow =====
   Belegt: Seit dem 9. November 1918 wurden in Berlin Offizieren auf der Straße Achselstücke, Kokarden und Waffen abgenommen, an Bahnhöfen und Brücken standen Posten der Räte mit roten Armbinden.
   Die Hochbahn endete am Schlesischen Tor. Die Schlesische Brücke (1896) führt über den Landwehrkanal auf die Lohmühleninsel, die Obere Freiarchenbrücke (1894) über den Flutgraben nach Treptow,
   daneben liegt die Oberschleuse. Lebensmittel waren rationiert, vor den Bäckern standen die Frauen schon in der Nacht an.
   Erfunden: die Lage der Häuser und Höfe auf dieser Karte, der Umzug, der Junge Kalle, der Leierkastenmann, die Wache an der zweiten Brücke und dass August Wieland dort steht.
   Hier schießt keiner. Man kann sich verstecken, man kann im Umzug mitgehen, man kann über Schleuse und Wehr. Oder man trennt sie selbst ab, dann geht man mitten auf der Straße. */
const baum = l => l.map(([x, y]) => [x - 8, y - 8, x + 8, y + 8, 60, 'baum']), zugleute = (x0, y0) => Array.from({ length: 15 }, (_, i) => { const s = (i % 3 - 1) * 26 + (i * 7 % 5 - 2) * 3, z = (i / 3 | 0) * 27; return { waffe: i % 5 === 3 ? 'laterne' : 'knueppel', licht: i % 5 === 3 ? 1 : 0, fried: 1, deckt: 1, geht: 1, tracht: i === 1 ? 'fahne' : ['genosse', 'frau18', 'soldat18', 'genosse'][i % 4], x: x0 + z, y: y0 + s, a: 3.14, pfad: [[430 + s, 2650, 0, 1.35], [420 + s, 2400, 0, 1.35], [420 + s, 1300, 0, 1.35], [420 + s, 1050, 0, 1.35], [470 + s, 985 + s * .5, 0, 1.35], [830, 985 + s * .5, 0, 1.35]] }; });
EINSAETZE.achsel = {
  id: 'achsel', name: 'Achselstücke', ort: 'Berlin, Schlesisches Tor', wann: 'November 1918, gegen neun Uhr abends', mond: [.2, .2, 400], ohne: 2, tarn: 1, scharf: .6, laut: 'Es ist laut: Man hört dich kaum', wurf: { n: 'Briketts' }, zugbahn: { y: 2830, x0: -420, x1: 1260 },
  karte: {
    w: 840, h: 2900, saat: 1918, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2560, 840, 2760], [320, 1330, 520, 2560], [0, 1890, 840, 2000], [0, 1230, 840, 1330], [320, 870, 520, 1110], [320, 100, 520, 750]],
    wasser: [[0, 1110, 840, 1230], [0, 750, 840, 870]], bruecke: [[330, 1104, 510, 1236], [330, 744, 510, 876]], steg: [[700, 1104, 730, 1236], [94, 744, 116, 876]], zille: [[176, 1096, 232, 1244]],
    kohle: [[84, 2446, 26, 11], [760, 1560, 34, 13], [70, 1040, 24, 9]],
    kasten: [
      [0, 2764, 840, 2900, 60, 'hochbahn'], [232, 2628, 262, 2658, 40, 'saeule'], [580, 2622, 640, 2672, 34, 'bude'], [110, 2606, 214, 2654, 30, 'lkw'],
      /* erster Block: links zwei Höfe, rechts zwei Höfe */
      [0, 2000, 40, 2560, 60, 'haus'], [240, 2360, 320, 2560, 60, 'haus'], [240, 2000, 320, 2310, 60, 'haus'], [40, 2500, 196, 2560, 60, 'haus'], [92, 2270, 240, 2330, 54, 'haus'], [40, 2000, 170, 2060, 60, 'haus'],
      [130, 2384, 186, 2414, 20, 'karren'], [196, 2430, 236, 2462, 24, 'kiste'], [104, 2094, 150, 2122, 24, 'kiste'], [186, 2130, 238, 2204, 30, 'schuppen'], [70, 2196, 140, 2202, 20, 'stange'],
      [520, 2360, 600, 2560, 60, 'haus'], [520, 2000, 600, 2310, 60, 'haus'], [800, 2000, 840, 2560, 60, 'haus'], [600, 2500, 738, 2560, 60, 'haus'], [600, 2246, 748, 2306, 54, 'haus'], [664, 2000, 800, 2060, 60, 'haus'],
      [640, 2400, 700, 2432, 20, 'karren'], [610, 2466, 652, 2496, 24, 'kiste'], [690, 2120, 740, 2170, 26, 'holz'], [610, 2160, 650, 2190, 24, 'kiste'],
      /* zweiter Block: links Bäcker und Höfe, rechts der Fabrikhof */
      [0, 1330, 40, 1890, 60, 'haus'], [240, 1650, 320, 1890, 60, 'haus'], [240, 1330, 320, 1590, 60, 'haus'], [40, 1830, 180, 1890, 60, 'haus'], [40, 1600, 176, 1660, 54, 'haus'], [94, 1330, 240, 1390, 60, 'haus'],
      [70, 1770, 116, 1798, 24, 'kiste'], [186, 1690, 236, 1722, 20, 'karren'], [100, 1480, 176, 1520, 28, 'schuppen'], [196, 1420, 236, 1450, 24, 'kiste'], [60, 1560, 100, 1586, 24, 'kiste'],
      [520, 1640, 600, 1890, 60, 'haus'], [520, 1330, 600, 1590, 60, 'haus'], [800, 1330, 840, 1890, 60, 'haus'], [684, 1830, 800, 1890, 60, 'haus'], [600, 1330, 736, 1390, 60, 'haus'],
      [640, 1700, 744, 1748, 30, 'lkw'], [640, 1600, 690, 1660, 26, 'holz'], [690, 1470, 794, 1518, 30, 'lkw'], [620, 1430, 660, 1470, 24, 'kiste'], [612, 1770, 660, 1800, 24, 'kiste'],
      /* Ufer, Insel mit Schleuse, Treptow */
      [570, 1256, 640, 1312, 34, 'bude'], [150, 1262, 206, 1292, 20, 'karren'], [322, 1100, 331, 1240, 16, 'gelaender'], [509, 1100, 518, 1240, 16, 'gelaender'],
      [590, 940, 690, 1010, 50, 'haus'], [744, 1040, 796, 1080, 26, 'holz'], [140, 980, 230, 1016, 26, 'holz'], [44, 900, 100, 932, 26, 'holz'], [322, 740, 331, 880, 16, 'gelaender'], [509, 740, 518, 880, 16, 'gelaender'],
      ...baum([[290, 1070], [230, 1060], [276, 940], [560, 1070], [570, 900], [760, 910], [190, 900]]), ...baum([700, 590, 480, 370, 260, 150].flatMap(y => [[298, y], [544, y]])),
      [60, 600, 130, 660, 30, 'bude'], [170, 640, 262, 648, 24, 'mauer'], [190, 500, 256, 560, 30, 'bude'], [30, 470, 150, 478, 24, 'mauer'], [70, 330, 140, 390, 30, 'bude'], [176, 380, 270, 388, 24, 'mauer'], [580, 560, 800, 720, 60, 'haus'], [600, 440, 680, 500, 30, 'bude'], [580, 380, 760, 388, 24, 'mauer'], [700, 250, 770, 310, 30, 'bude'],
      [0, 0, 200, 90, 60, 'haus'], [270, 0, 640, 84, 60, 'haus'], [700, 0, 840, 90, 60, 'haus'],
    ],
  },
  held: { x: 420, y: 2726, a: -1.57, tracht: 'heimkehrer' },
  lampen: [[520, 2590, 46, .55, 230], [60, 2736, 46, .5, 200], [330, 2210, 46, .5, 210], [112, 1896, 34, .6, 190], [510, 1760, 46, .5, 210], [330, 1450, 46, .5, 210], [510, 1262, 46, .6, 230], [452, 912, 14, .85, 250, 1], [330, 560, 46, .42, 190], [420, 92, 40, .6, 210]],
  winden: [[420, 2830, 900, 13, 9, 'bahn'], [580, 1950, 330, 7, 13, 'leier']],
  trupps: {
    tor: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 480, y: 2600, a: 1.57, rund: 1, pfad: [[560, 2590, 2.4], [300, 2580, 2.4]] }, { waffe: 'enfield', tracht: 'soldat18', x: 150, y: 2690, a: -2.5, fix: 1, schwenk: .8 }],
    strasse: [{ waffe: 'laterne', licht: 1, tracht: 'soldat18', x: 440, y: 2060, a: 1.57, rund: 1, pfad: [[440, 2460, 2], [440, 1420, 2.4]] }, { waffe: 'knueppel', tracht: 'matrose18', x: 410, y: 2050, a: 1.57, rund: 1, pfad: [[405, 2450, 2.2], [405, 1430, 2.6]] }],
    hof: [{ waffe: 'knueppel', tracht: 'soldat18', x: 206, y: 2238, a: -.9, fix: 1, schwenk: .9 }],
    tabor: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 480, y: 1950, a: 3.14, rund: 1, pfad: [[70, 1960, 2.6], [500, 1945, 2.6]] }],
    fabrik: [{ waffe: 'laterne', licht: 1, tracht: 'genosse', x: 770, y: 1780, a: -1.57, rund: 1, pfad: [[770, 1540, 2.6], [770, 1780, 2.6]] }],
    ufer: [{ waffe: 'enfield', tracht: 'matrose18', x: 352, y: 1258, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'laterne', licht: 1, tracht: 'soldat18', x: 486, y: 1262, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'knueppel', tracht: 'soldat18', x: 740, y: 1290, a: 3.14, rund: 1, pfad: [[790, 1286, 3.4], [240, 1300, 3]] }],
    insel: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 700, y: 920, a: 3.14, rund: 1, pfad: [[540, 900, 1.6], [720, 900, 3]] }],
    wache: [{ waffe: 'enfield', tracht: 'matrose18', x: 362, y: 898, a: 1.57, fix: 1, schwenk: .7 }, { waffe: 'knueppel', tracht: 'soldat18', x: 484, y: 896, a: 1.9, fix: 1, schwenk: .7 }],
    vater: [{ waffe: 'knueppel', fried: 1, tracht: 'vater', x: 424, y: 906, a: 1.57, fix: 1, schwenk: .3 }],
    treptow: [{ waffe: 'laterne', licht: 1, tracht: 'genosse', x: 420, y: 640, a: -1.57, rund: 1, pfad: [[430, 230, 3], [430, 690, 3]] }],
    schlange: [[70, 1908], [92, 1911], [114, 1907], [137, 1910], [160, 1908], [183, 1911], [206, 1907]].map(([x, y], i) => ({ waffe: 'knueppel', fried: 1, deckt: 1, fix: 1, schwenk: .25, tracht: i % 3 ? 'frau18' : 'frau', x, y, a: 3.14 })),
    leier: [{ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .1, tracht: 'leiermann', x: 566, y: 1962, a: -1.8 }], junge: [{ waffe: 'laterne', licht: 1, fried: 1, fix: 1, schwenk: .5, tracht: 'kalle', x: 84, y: 1740, a: .3 }],
    zug: zugleute(712, 2700), zugb: zugleute(712, 2700), zugc: zugleute(712, 2700),
  },
  arbeit: [['naht', 66, 2170], ['naht2', 712, 1424], ['naht3', 640, 916]].map(([id, x, y]) => ({ id, x, y, r: 30, dauer: 7, takt: .9, laut: 30, knopf: 'ABTRENNEN', b: 'messer', wenn: 'nicht achsel_ab' })),
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Nach Hause, über beide Brücken nach Treptow', 'tipp gehen', 'rein tor', 'rein strasse', 'rein hof', 'rein tabor', 'rein schlange', 'rein leier', 'rein junge'] },
    { id: 'posten', wann: ['seit los 4'], tu: ['sag held Rote Armbinden. Die suchen Achselstücke, und auf meinem Mantel sitzen zwei.'] },
    { id: 'licht', wann: ['seit los 10'], tu: ['tipp laterne'] }, { id: 'zug1', wann: ['seit los 7'], tu: ['rein zug'] }, { id: 'zugtipp', wann: ['seit zug1 7'], tu: ['tipp zug', 'sag held Ein Umzug. Bestimmt fünfzig Leute, und keiner fragt den anderen, wer er ist.'] },
    { id: 'zug2', wann: ['seit los 100'], tu: ['rein zugb'] }, { id: 'zug3', wann: ['seit los 190'], tu: ['rein zugc'] },
    { id: 'hoefe', wann: ['oben 2520'], tu: ['punkt', 'tipp hoefe'] }, { id: 'naehe', wann: ['nah 66 2170 90', 'nicht achsel_ab'], tu: ['tipp naht'] }, { id: 'naehe2', wann: ['nah 712 1424 100', 'nicht achsel_ab'], tu: ['tipp naht'] },
    { id: 'schlange', wann: ['oben 1985'], tu: ['punkt', 'rein fabrik', 'tipp schlange'] }, { id: 'blind', wann: ['nah 566 1962 130'], tu: ['sag leier Offiziersstiefel. Die hör ich, Herr Leutnant. Gehen Sie, solange ich spiele.'] },
    { id: 'kalle', wann: ['nah 84 1740 72', 'ruhig'], tu: ['blatt junge'] },
    { id: 'ufer', wann: ['oben 1520'], tu: ['punkt', 'rein ufer', 'ziel Über den Kanal: Brücke, Kahn oder Schleuse', 'sag held Auf der Brücke stehen Posten. Links liegt ein Kahn quer, rechts sind die Schleusentore. Hinüber kommt man auch so.'] },
    { id: 'insel', wann: ['oben 1100'], tu: ['punkt', 'rein insel', 'rein wache', 'rein vater', 'ziel Noch ein Wasser, dann Treptow', 'sag held Am Feuer vor der zweiten Brücke steht noch eine Wache. Links ist nur das Wehr, ein Brett ohne Geländer.'] },
    { id: 'vater', wann: ['nah 424 930 96', 'ruhig'], tu: ['blatt vater'] }, { id: 'vaterfrei', wann: ['merk achsel_vater_da'], tu: ['frieden alle', 'ziel Nach Hause', 'geh vater 424 896'] },
    { id: 'treptow', wann: ['oben 735'], tu: ['punkt', 'rein treptow', 'ziel Nach Hause. Im zweiten Stock brennt Licht'] },
    ...['naht', 'naht2', 'naht3'].map(n => ({ id: 'ab_' + n, wann: ['getan ' + n], tu: ['blatt naht'] })),
    { id: 'ab', wann: ['merk achsel_ab'], tu: ['tracht held heimkehrer0', 'frieden alle', 'tipp frei'] },
    { id: 'heim', wann: ['nah 420 104 34'], tu: ['aus heim'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hört und sieht man.', 'W A S D: gehen. Mit Umschalt rennst du, und das hört und sieht man.'], laterne: ['Der Posten sieht nur, was vor ihm liegt. Wenn oben die Hochbahn fährt, hört er dich nicht.', 'Der Posten sieht nur, was vor ihm liegt. Wenn oben die Hochbahn fährt, hört er dich nicht.'],
    zug: ['Geh mitten im Umzug mit, dann sieht dich keiner einzeln an. Nicht rennen.', 'Geh mitten im Umzug mit, dann sieht dich keiner einzeln an. Nicht rennen.'], hoefe: ['Durch die Toreinfahrten kommst du von Hof zu Hof. Rechter Daumen: ein Brikett werfen, wer es hört, geht nachsehen.', 'Durch die Toreinfahrten kommst du von Hof zu Hof. Maustaste halten: zielen, loslassen wirft ein Brikett.'],
    naht: ['Eine dunkle Ecke. Hier könntest du die Achselstücke selbst abtrennen. Danach hält dich keiner mehr an.', 'Eine dunkle Ecke. Mit E könntest du die Achselstücke selbst abtrennen. Danach hält dich keiner mehr an.'], schlange: ['Vor dem Bäcker stehen Frauen an. Wer sich dazustellt, gehört dazu.', 'Vor dem Bäcker stehen Frauen an. Wer sich dazustellt, gehört dazu.'],
    frei: ['Jetzt bist du ein Soldat, der nach Hause geht. Davon gibt es heute Abend Tausende.', 'Jetzt bist du ein Soldat, der nach Hause geht. Davon gibt es heute Abend Tausende.'], kohle: ['Briketts. In diesem Winter wirft man so etwas nicht weg. Du schon.', 'Briketts. In diesem Winter wirft man so etwas nicht weg. Du schon.'],
  },
  ausgaenge: ['heim', 'gefasst'], tafel: { gefasst: ['Angehalten', '„Offizier, was? Runter damit, Kamerad.“ Einer hat eine Schere.'] }, ende: { y: 104, t: 'bis nach Hause' },
  bericht(S, w, aus) { if (aus === 'heim' && !w.achsel_ab) w.achsel_dran = 1; if (aus === 'gefasst') { for (const k of ['achselstuecke', 'achsel_vater', 'achsel_junge']) delete w[k]; w.achselstuecke_gerissen = 1; } },
  rufen: { horch: ['Wer da?', 'Was war das?', 'Ist da einer?', 'Bloß eine Katze.'], alarm: ['Halt! Stehen bleiben!', 'Da, ein Offizier!', 'Halt, Kamerad!'], verloren: ['Wo ist er hin?', 'Der war doch eben noch da.', 'Lass ihn laufen.'] },
  rufe: { alarm: ['held: Weg von der Straße!', 'held: Um die Ecke, ins Dunkle!'], entkommen: ['held: Vier Jahre lang laufe ich vor keinem weg, und jetzt vor Leuten, die Berlinisch reden.', 'held: Die suchen jetzt im falschen Hof.'] },
  szenen: {
    junge: `
@ hof nacht | kalle 62 nah +lampe | du 24 nah mantel schirm
> Im Hof sitzt ein Junge auf einer Kiste und putzt etwas mit Spucke. Neben ihm steht eine Zigarrenkiste. Darin liegen Achselstücke, ordentlich nach Rang sortiert.
kalle: Leutnant hab ich schon elf. Aber Flieger noch gar keinen.
{wenn achsel_ab & !achsel_kanal}> Er hat gesehen, wo auf deinem Mantel die Fäden abstehen.
{wenn achsel_kanal}> Er hat gesehen, wo auf deinem Mantel die Fäden abstehen. Als du sagst, dass du sie weggeworfen hast, sieht er dich an wie einen, der Brot verbrennt.
{wenn achsel_kanal}-> ende
kalle: Was wollen Sie dafür? Ich hab eine Kohlrübe. Eine ganze.
?? Er hält dir die Hand hin. Gibst du sie ihm?
? „Behalt die Rübe.“ Ihm beide geben. {achsel_junge, achsel_ab, achselstuecke} -> gibt
? „Die sind nicht zu verkaufen.“ -> nein
:gibt
> Er hat sogar eine Schere, und er macht es besser als jeder Schneider. Dann legt er sie zu den anderen, in ein eigenes Fach.
kalle (froh): Flieger! Da kriegt Otto aus der Taborstraße aber Augen.
> Später fällt dir ein, dass du nicht einmal gefragt hast, woher er die anderen elf hat.
-> ende
:nein
kalle: Morgen haben Sie sowieso keine mehr. Dann krieg ich sie umsonst.
> Er sagt es ohne Bosheit. Er rechnet nur.
:ende
> Aus einem Fenster ruft eine Frau, dass Karl heraufkommen soll, und zwar sofort.`,
    naht: `
@ hof nacht | du 40 nah mantel schirm +schere | kiste 72 80
> Dein Taschenmesser ist stumpf. Der Schneider in Darmstadt hat für die Ewigkeit genäht. Faden für Faden gibt er nach.
> Dann liegen sie in deiner Hand, zwei schmale Stücke Silberborte. Sie wiegen fast nichts.
?? Auf dem Mantel sind zwei dunkle Stellen, wo der Stoff noch neu ist. Was machst du mit den Achselstücken?
? Einstecken. {achselstuecke, achsel_ab} -> ein
? Wegwerfen. {achselstuecke, achsel_ab, achsel_kanal} -> weg
:ein
> Du steckst sie in die Tasche, zu dem Fahrschein. Vielleicht will sie einmal jemand sehen.
-> ende
:weg
> Du lässt sie fallen, zwischen Asche und Kartoffelschalen. Nach drei Schritten drehst du dich noch einmal um. Man sieht sie schon nicht mehr.`,
    vater: `
@ strasse nacht brand | august 64 nah schieber +lampe | matrose 86 weit | du 24 nah mantel schirm
> Am Feuerkorb steht ein Mann in Zivil, eine rote Binde am Arm. Er hebt die Hand, ohne hinzusehen, wie er es an diesem Abend schon hundertmal getan hat.
august: Abend, Kamerad. Arbeiter- und Soldatenrat. Mach mal den Mantel auf, da wollen wir …
> Er sieht dein Gesicht. Hinter ihm lehnen zwei Posten am Geländer und schauen herüber.
august: Hannes.
> Es ist dein Vater. Er ist kleiner geworden.
{wenn achsel_ab}-> ohne
matrose: Kennst du den, August? Der hat ja noch alles dran.
> Dein Vater hat die Schere in der Hand. Er hat diese Regel nicht gemacht, aber er hat sie den ganzen Abend durchgesetzt, bei jedem Sohn von jedem anderen.
?? Er bittet dich um nichts. Er sieht nur die Schere an und dann dich. Was tust du?
? Einen Schritt nach vorn gehen, damit er herankommt. {achsel_vater, achsel_ab, achselstuecke, achsel_vater_da} -> schneidet
? „Nicht du, Papa.“ Und es selbst tun. {achselstuecke, achsel_ab, achsel_vater_da} -> selbst
? „Ich bin dein Sohn. Lass mich durch.“ {achsel_durch, achsel_vater_da} -> durch
:schneidet
@ strasse nacht brand | august 58 nah schieber +schere | du 32 nah mantel barhaupt
> Er schneidet sorgfältig, dicht am Stoff, damit der Mantel nicht leidet. Es dauert länger als bei den anderen. Seine Hände riechen nach Öl, wie immer.
august: Die Mutter näht dir einen Knopf darüber. Dann sieht man nichts.
> Er legt dir die beiden Stücke in die Hand und schließt deine Finger darum.
august: Geh heim. Sie hat Kartoffeln aufgehoben. Ich hab bis Mitternacht.
-> ende
:selbst
> Er gibt dir die Schere mit dem Griff voran, wie man es Lehrlingen beibringt. Du brauchst vier Schnitte. Beim dritten sieht er weg und rückt am Feuerkorb.
august: Danke.
> Er sagt es so leise, dass die anderen fragen, was er gesagt hat.
-> ende
:durch
> Es wird still am Feuerkorb. Dann tritt dein Vater zur Seite.
august: Lasst ihn. Den nehme ich auf mich.
matrose (zorn): Und morgen kommt der Nächste, und der ist auch jemandes Sohn!
> Dein Vater antwortet nicht. Als du vorbeigehst, nimmt er die rote Binde vom Arm und legt sie dem Matrosen auf die Kiste.
-> ende
:ohne
august: Du hast sie schon ab.
held: Seit einer halben Stunde.
> Er steckt die Schere ein. Man sieht ihm an, wovor er sich den ganzen Abend gefürchtet hat, bei jedem Mantel, der über die Insel kam.
{dann achsel_vater_da}
august: Geh heim. Die Mutter hat Kartoffeln aufgehoben. Ich hab bis Mitternacht.
:ende
> Hinter der Brücke stehen die Bäume von Treptow. Im zweiten Stock brennt Licht.`,
  },
};
/* ===== Einsatz „Bis hundert“, Berlin-Lichtenberg, 12. März 1919 =====
   Belegt: Vom 3. bis 8. März 1919 wurde in Berlin gestreikt, bis zum 12. März kämpften Regierungstruppen und Freikorps um die Barrikaden an der Frankfurter Allee und in Lichtenberg, mit Artillerie, Minenwerfern, Maschinengewehren und Flugzeugen.
   Am 9. März befahl Reichswehrminister Noske, jeden zu erschießen, der mit der Waffe in der Hand kämpfend angetroffen wurde. Freikorps erschossen danach auch Leute, in deren Wohnung nur eine Waffe lag. Etwa 1.200 Menschen starben, 75 auf der Seite der Regierung.
   Erfunden: das Haus, der Hauptmann, der zählt, Erwin, Frau Pohl und ihr Kind, der Schütze gegenüber und dieser Weg über die Dächer.
   Drei Teile der Karte: Straße und Höfe (unten), die Wohnung im dritten Stock (Mitte), die Dächer (oben). Hannes hat keine Waffe. Er hat, was von hundert übrig ist. */
const liegt_ = (id, tracht, x, y, a) => ({ id, waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht, x, y, a, lage: 'liegt' });
EINSAETZE.hundert = {
  id: 'hundert', name: 'Bis hundert', ort: 'Berlin-Lichtenberg', wann: 'März 1919, gegen sechs Uhr abends', mond: [.44, .26, 300], ohne: 2, tarn: 1, scharf: .55, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Steine' }, flucht: 'Gesehen! Um die nächste Ecke',
  gruppenwort: ['Bei dir:'],
  zonen: [[0, 1900, 720, 2760], [80, 1010, 640, 1660], [0, 0, 720, 920]],
  zaehl: { wer: 'hauptmann', bis: 100, takt: 1.4, ab: 230 },
  karte: {
    w: 720, h: 2760, saat: 312, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2400, 720, 2630], [90, 2250, 180, 2400]], kohle: [[600, 2200, 26, 11], [60, 1960, 24, 9]],
    dielen: [[84, 1014, 636, 1636]], stufen: [[500, 1262, 600, 1326]],
    schacht: [[0, 0, 720, 920]], dach: [[400, 640, 700, 900], [60, 620, 360, 900], [40, 330, 330, 560], [400, 300, 690, 580], [40, 30, 690, 270]],
    steg: [[354, 690, 406, 712], [96, 554, 118, 626], [540, 574, 562, 646], [324, 400, 406, 420], [240, 264, 262, 336], [600, 264, 622, 306]],
    kasten: [
      /* Straße: links Nachbarhaus mit Einfahrt, in der Mitte das Haus, rechts die Straßensperre */
      [0, 2630, 720, 2760, 60, 'haus'], [0, 2250, 90, 2400, 60, 'haus'], [180, 2250, 640, 2400, 60, 'haus'], [380, 2388, 420, 2400, 60, 'eingang'], [650, 2404, 714, 2626, 26, 'sperre'], [460, 2560, 484, 2590, 16, 'mg08'], [120, 2596, 176, 2626, 24, 'lkw'],
      /* Zwei Höfe */
      [0, 1900, 720, 1930, 60, 'haus'], [0, 1930, 20, 2250, 60, 'haus'], [690, 1930, 720, 2400, 60, 'haus'], [326, 1930, 336, 2060, 30, 'mauer'], [326, 2112, 336, 2250, 30, 'mauer'], [190, 2130, 244, 2160, 24, 'kiste'], [60, 2090, 120, 2118, 20, 'karren'], [220, 1970, 290, 2010, 26, 'holz'], [370, 2150, 420, 2180, 24, 'kiste'], [440, 1960, 520, 2010, 30, 'schuppen'], [560, 2080, 620, 2110, 20, 'karren'], [470, 2230, 506, 2250, 4, 'klappe'],
      /* Dritter Stock: hinten Flur und Kammer, vorn drei Zimmer mit Fenstern zur Straße */
      [84, 1014, 636, 1030, 60, 'wand'], [84, 1014, 100, 1636, 60, 'wand'], [620, 1014, 636, 1636, 60, 'wand'], [84, 1620, 150, 1636, 60, 'wand'], [210, 1620, 300, 1636, 60, 'wand'], [360, 1620, 470, 1636, 60, 'wand'], [530, 1620, 636, 1636, 60, 'wand'], [150, 1620, 210, 1636, 11, 'fenster'], [300, 1620, 360, 1636, 11, 'fenster'], [470, 1620, 530, 1636, 11, 'fenster'],
      [100, 1330, 120, 1342, 60, 'wand'], [166, 1330, 560, 1342, 60, 'wand'], [606, 1330, 620, 1342, 60, 'wand'], [400, 1342, 412, 1476, 60, 'wand'], [400, 1530, 412, 1620, 60, 'wand'], [250, 1342, 262, 1396, 60, 'wand'], [250, 1450, 262, 1620, 60, 'wand'], [468, 1030, 480, 1330, 60, 'wand'],
      [430, 1350, 468, 1400, 34, 'ofen'], [566, 1500, 612, 1550, 14, 'tisch'], [276, 1350, 380, 1384, 40, 'schrank'], [272, 1560, 290, 1614, 18, 'bett'], [106, 1470, 140, 1560, 18, 'bett'], [440, 1200, 466, 1320, 40, 'schrank'], [110, 1050, 200, 1094, 18, 'bett'], [330, 1200, 380, 1240, 14, 'tisch'], [494, 1040, 610, 1064, 40, 'schrank'],
      /* Dächer */
      [470, 700, 500, 770, 44, 'schlot'], [590, 740, 640, 762, 44, 'schlot'], [250, 660, 275, 730, 44, 'schlot'], [130, 780, 200, 802, 44, 'schlot'], [150, 660, 176, 700, 44, 'schlot'], [196, 440, 262, 462, 44, 'schlot'], [80, 370, 104, 430, 44, 'schlot'], [480, 480, 550, 502, 44, 'schlot'], [630, 370, 654, 440, 44, 'schlot'], [440, 330, 464, 380, 44, 'schlot'], [150, 160, 220, 182, 44, 'schlot'], [330, 90, 354, 160, 44, 'schlot'], [470, 170, 540, 192, 44, 'schlot'], [590, 80, 614, 140, 44, 'schlot'], [410, 60, 460, 100, 8, 'oberlicht'], [300, 820, 340, 860, 8, 'oberlicht'],
    ],
  },
  held: { x: 52, y: 2470, a: 0, tracht: 'held19' },
  lampen: [[600, 2606, 46, .4, 220, 1], [150, 1210, 26, .55, 240, 1], [560, 1200, 30, .35, 200], [380, 2070, 34, .3, 180]],
  schuss: [
    { x0: 446, y0: 1345, x1: 554, y1: 1616, von: [500, 1750], z: 24, zz: 13 }, { x0: 276, y0: 1388, x1: 384, y1: 1616, von: [330, 1750], z: 24, zz: 13 }, { x0: 126, y0: 1345, x1: 234, y1: 1616, von: [180, 1750], z: 24, zz: 13 },
    { x0: 404, y0: 390, x1: 626, y1: 476, von: [716, 300], z: 60, zz: 17, n: 1, ruhe: 1.6, vor: .9, art: 'gewehr', wenn: 'merk hundert_oben' },
  ],
  flieger: { takt: [13, 19], wenn: 'merk hundert_oben' },
  gruppen: {
    tuer: [{ id: 'willi', tracht: 'willi19j', laut: 0 }, { id: 'erwin', tracht: 'erwin0', klein: 1 }], dach: [{ id: 'willi', tracht: 'willi19' }, { id: 'erwin', tracht: 'erwin', klein: 1 }],
    mutter: [{ id: 'pohl', tracht: 'frau19' }, { id: 'kind', tracht: 'kind', klein: 1, laut: 9, ruft: ['Mama?', 'Wann sind wir da?'] }],
  },
  trupps: {
    front: [{ id: 'hauptmann', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .15, tracht: 'hauptmann', x: 330, y: 2540, a: -1.2 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .2, tracht: 'freikorps', x: 474, y: 2610, a: -1.57 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 440, y: 2578, a: -1.4 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 260, y: 2590, a: -1 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 560, y: 2520, a: -2 }],
    menge: [['frau19', 24, 2520], ['alter', 48, 2540], ['zivil19', 22, 2566], ['frau19', 60, 2574]].map(([tracht, x, y], i) => ({ waffe: 'knueppel', fried: 1, fix: 1, deckt: 1, schwenk: .3, tracht, x, y, a: -.1 + i * .05 })),
    einfahrt: [{ waffe: 'enfield', tracht: 'freikorps', x: 136, y: 2330, a: 1.57, rund: 1, pfad: [[130, 2330, 3], [130, 2342, 3]] }],
    hof: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 280, y: 2080, a: 3.14, rund: 1, pfad: [[150, 2060, 2.4], [150, 1960, 3.4], [290, 2086, 2.6]] }],
    hinterhof: [{ waffe: 'enfield', tracht: 'freikorps', x: 650, y: 2040, a: 3, rund: 1, pfad: [[650, 2210, 2.6], [650, 1960, 4], [560, 1990, 2]] }],
    leute: [{ id: 'willi0', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht: 'willi19', x: 250, y: 1130, a: 1.2 }, { id: 'erwin0', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .4, tracht: 'erwin', x: 300, y: 1160, a: 1.7, klein: 1 }],
    mutter: [liegt_('pohl0', 'frau19', 390, 1436, 2.6), liegt_('kind0', 'kind', 388, 1460, 2.2)], alter: [liegt_('alter0', 'alter', 586, 1440, 1.4)],
    jaeger: [{ waffe: 'enfield', tracht: 'freikorps', schiesst: 1, x: 640, y: 870, a: -2.4, pfad: [[430, 700, .4], [330, 700, .4], [110, 640, .4], [110, 540, .4], [250, 346, .4], [250, 250, .4], [120, 100, 9]] }, { waffe: 'enfield', tracht: 'freikorps', schiesst: 1, x: 600, y: 872, a: -1.8, pfad: [[552, 660, .6], [552, 566, .6], [610, 320, .6], [610, 250, .6], [240, 120, 9]] }],
  },
  arbeit: [{ id: 'klappe', x: 488, y: 2222, r: 34, dauer: 3.4, takt: .8, laut: 100, knopf: 'HEBEN', b: 'heben' }],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Zu Willi, dritter Stock', 'ende 400,2420 vor der Haustür', 'rein front', 'rein menge', 'rein einfahrt', 'rein hof', 'rein hinterhof', 'tipp gehen'] },
    { id: 'zaehlt', wann: ['seit los 2.4'], tu: ['zaehl an', 'sag hauptmann Ich zähle bis hundert. Dann räumen wir das Haus!'] },
    { id: 'wege', wann: ['seit los 6'], tu: ['sag held Vorn steht ein Maschinengewehr. Links geht es in den Hof, und jedes Haus hier hat hinten einen Kohlenkeller.', 'tipp wege'] },
    { id: 'haupt', wann: ['nah 330 2540 92', 'nicht hundert_tor', 'nicht hundert_oben', 'nicht hundert_raus'], tu: ['blatt haupt'], oft: 14 }, { id: 'haupt2', wann: ['nah 400 2424 30', 'nicht hundert_tor', 'nicht hundert_raus'], tu: ['blatt haupt'], oft: 14 },
    { id: 'tor', wann: ['merk hundert_tor'], tu: ['zaehl +18', 'frieden einfahrt', 'ziel Hinein, die Tür steht offen'] },
    { id: 'hof', wann: ['oben 2240'], tu: ['punkt', 'ziel Zur Kellerklappe hinter dem Haus', 'ende 488,2222 an der Klappe'] },
    { id: 'durchtor', wann: ['merk hundert_tor', 'nah 400 2416 26'], tu: ['merk hundert_rein'] }, { id: 'keller', wann: ['getan klappe'], tu: ['merk hundert_rein', 'merk hundert_keller'] },
    { id: 'rein', wann: ['merk hundert_rein'], tu: ['setz 580 1290', 'mond .95', 'rein leute', 'rein mutter', 'rein alter', 'punkt', 'ziel Zu Willi, durch die drei Zimmer', 'ende 270,1150 in der Kammer', 'tipp kriechen'] },
    { id: 'alter', wann: ['seit rein 3'], tu: ['sag alter0 Runter mit dem Kopf! Die schießen auf alles, was sich am Fenster zeigt.'] },
    { id: 'pohl', wann: ['nah 390 1440 76', 'nicht hundert_tuer'], tu: ['sag pohl0 Ich trau mich nicht am Fenster vorbei. Nicht mit dem Kind.'] },
    { id: 'hoert', wann: ['nah 140 1300 60'], tu: ['sag erwin0 Willi! Da kommt einer!'] },
    { id: 'willi', wann: ['nah 270 1150 86'], tu: ['blatt willi'] },
    /* Durch die Tür: alles noch einmal zurück, mit vier Leuten */
    { id: 'tuer', wann: ['merk hundert_tuer'], tu: ['fort leute', 'kommt tuer 250 1140', 'tracht held zivil19h', 'punkt', 'ziel Zurück zur Treppe, alle hinter dir', 'ende 560,1290 auf der Treppe', 'tipp gefolge'] },
    { id: 'mutter', wann: ['merk hundert_tuer', 'nah 384 1440 92'], tu: ['fort mutter', 'kommt mutter 390 1440', 'sag pohl Wenn Sie kriechen, dann krieche ich auch.', 'merk hundert_mutter'] },
    { id: 'treppe', wann: ['merk hundert_tuer', 'nah 570 1290 40', 'gefolge 1', 'gefolgenah 570 1290 110'], tu: ['blatt treppe'] },
    { id: 'raus', wann: ['merk hundert_treppe'], tu: ['merk hundert_raus', 'frieden alle', 'setz 400 2424', 'mond .36', 'ziel Langsam. An ihnen vorbei bis zur Ecke', 'ende 52,2480 bis zur Ecke', 'sag willi Nicht rennen. Bloß nicht rennen.'] },
    { id: 'pruefung', wann: ['merk hundert_raus', 'nah 320 2480 90'], tu: ['blatt pruefung'] },
    { id: 'ecke', wann: ['merk hundert_geprueft', 'nah 52 2480 52'], tu: ['aus tuer'] },
    /* Über die Dächer */
    { id: 'dach', wann: ['merk hundert_dach'], tu: ['fort leute', 'kommt dach 250 1140', 'ziel Zur Leiter hinter dem Bett', 'ende 270,1060 an der Leiter', 'sag willi Am Ofenrohr geht eine Leiter hoch. Dritte Sprosse fehlt.'] },
    { id: 'leiter', wann: ['merk hundert_dach', 'nah 270 1060 28'], tu: ['merk hundert_oben', 'setz 640 850', 'mond .85', 'punkt', 'ziel Über die Dächer zum Kohlenhof', 'ende 70,70 am Kohlenhof', 'tipp dach'] },
    { id: 'schuetze', wann: ['merk hundert_oben', 'nah 520 520 90'], tu: ['sag willi Vom Kirchturm schießt einer. Der hat schon gestern auf Laken geschossen.'] },
    { id: 'halb', wann: ['merk hundert_oben', 'oben 300'], tu: ['punkt', 'sag erwin Dahinten! Da ist der Kohlenhof!'] },
    { id: 'sturm', wann: ['merk hundert_oben', 'zahl 100'], tu: ['rein jaeger', 'sag willi Hundert. Jetzt sind sie im Haus.'] },
    { id: 'einerfort', wann: ['fort erwin'], tu: ['merk erwin_gefasst', 'sag willi Sie haben den Jungen!'] }, { id: 'williweg', wann: ['fort willi'], tu: ['aus spaet'] },
    { id: 'sprung', wann: ['merk hundert_oben', 'nah 70 70 34', 'gefolgenah 70 70 120'], tu: ['aus dach'] },
    { id: 'wund', wann: ['war gastwund'], tu: ['merk hundert_wund'] },
    { id: 'spaet', wann: ['zahl 100', 'nicht hundert_oben', 'nicht hundert_raus'], tu: ['aus spaet'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Rechter Daumen: einen Stein werfen. Wer ihn hört, sieht nach.', 'W A S D: gehen. Maustaste halten: zielen, loslassen wirft einen Stein. Wer ihn hört, sieht nach.'],
    wege: ['Du kannst mit dem Hauptmann reden, aber er zählt dabei weiter. Oder du gehst links durch die Einfahrt und die Höfe.', 'Du kannst mit dem Hauptmann reden, aber er zählt dabei weiter. Oder du gehst links durch die Einfahrt und die Höfe.'],
    kriechen: ['Vor den Fenstern HINLEGEN und kriechen. Wer liegt, liegt unter der Fensterbank.', 'Vor den Fenstern mit der Leertaste hinlegen und kriechen. Wer liegt, liegt unter der Fensterbank.'],
    gefolge: ['Sie gehen in deiner Spur und legen sich hin, wenn du dich hinlegst. Mit WARTET bleiben sie, wo sie sind.', 'Sie gehen in deiner Spur und legen sich hin, wenn du dich hinlegst. Mit Q bleiben sie, wo sie sind.'],
    dach: ['Wenn die Maschine kommt: hinter einen Schornstein. Über die Lücken führen Bretter.', 'Wenn die Maschine kommt: hinter einen Schornstein. Über die Lücken führen Bretter.'], flieger: ['Eine Maschine! Schornstein zwischen dich und sie, oder flach hinlegen und hoffen.', 'Eine Maschine! Schornstein zwischen dich und sie, oder flach hinlegen und hoffen.'],
    kohle: ['Kohlen. Zum Werfen besser als Steine, zum Heizen sowieso.', 'Kohlen. Zum Werfen besser als Steine, zum Heizen sowieso.'],
  },
  ausgaenge: ['tuer', 'dach', 'spaet', 'gefasst', 'getroffen'],
  tafel: { gefasst: ['Festgehalten', '„Hinter die Absperrung!“ Und er zählt weiter.'], getroffen: ['Getroffen', 'Du sitzt an einer Wand und hörst ihn zählen.'], spaet: ['Hundert', 'Sie räumen das Haus.'] },
  ende: { y: 2420, t: 'vor der Haustür' },
  bericht(S, w, aus) { if (aus === 'tuer') { w.erwin_geholt = 1; delete w.erwin_gefasst; } if (aus === 'dach' && !w.erwin_gefasst) w.erwin_geholt = 1; if (!['tuer', 'dach'].includes(aus)) { delete w.erwin_gefasst; delete w.erwin_binde; delete w.hundert_mutter; } if (aus === 'dach') delete w.hundert_mutter; },
  rufen: { horch: ['Wer da?', 'Ist da einer?', 'Was war das?'], alarm: ['Halt! Stehen bleiben!', 'Zivilist! Zurück!', 'Da läuft einer!'], verloren: ['Wo ist er hin?', 'Weg ist er.'] },
  rufe: { alarm: ['held: Weg hier!', 'held: Um die Ecke!'], entkommen: ['held: Er zählt immer noch.'], wund: ['held: Es ist nur der Arm. Es ist nur der Arm.', 'held: Nicht stehen bleiben.'], gastwund: ['willi: Den Jungen hat es gestreift!', 'willi: Weiter. Weiter!'] },
  szenen: {
    haupt: `
@ strasse rauch | hauptmann l nah helm | freikorps 78 weit helm | du r nah leder
{wenn !hundert_nein & !hundert_tor}> Der Hauptmann zählt in einem Ton, in dem man Pferde zählt. Er sieht deine Fliegerjacke an und spricht zwischen zwei Zahlen.
{wenn hundert_nein}> Der Hauptmann sieht dich kommen, zum zweiten Mal. Er zählt weiter, während er dich ansieht.
hauptmann: Zivilisten hinter die Absperrung.
?? Er redet mit dir, aber er zählt dabei weiter. Was sagst du ihm?
? „Wieland, Flieger. Da oben sitzt ein Freund von mir.“ {hundert_tor, hundert_freund} -> freund
? „Meine Mutter wohnt im dritten Stock.“ {hundert_tor, hundert_luege} -> mutter
? Nichts. Einen anderen Weg suchen. {hundert_nein} -> nein
:freund
hauptmann: Da oben haben wir keine Freunde. Sie haben bis hundert, wie alle anderen auch.
> Er tritt zur Seite. Beim Reden ist er achtzehn Zahlen weitergekommen.
-> ende
:mutter
hauptmann: Dann holen Sie Ihre Mutter. Und sagen Sie ihr, sie soll die Hände oben lassen.
> Er tritt zur Seite. Beim Reden ist er achtzehn Zahlen weitergekommen.
-> ende
:nein
> Du hebst die Hände und gehst drei Schritte zurück. Er sieht dir nicht nach. Er hat eine Zahl zu sagen.`,
    willi: `
@ stube`,
    treppe: `
@ treppe abend | erwin ml nah barhaupt angst | willi l weit leder | du r nah
> Auf dem letzten Absatz bleibt Erwin stehen. Er macht die Faust auf. Darin liegt seine rote Armbinde, ganz klein zusammengefaltet.
erwin: Die hat meine Schwester genäht.
willi (zorn): Bist du verrückt? Wenn sie die finden, stellen sie dich an die Wand.
?? Draußen zählt es weiter. Was machst du mit der Binde?
? In den Briefschlitz einer fremden Tür stecken. {hundert_treppe} -> schlitz
? Sie ihm unter die Mütze schieben. {hundert_treppe, erwin_binde} -> muetze
:schlitz
> Sie fällt auf der anderen Seite auf die Dielen, so leise, dass es keiner von euch hört. Erwin sieht den Schlitz an. An der Tür steht „Hollmann“. Er sagt den Namen zweimal, damit er ihn behält.
-> ende
:muetze
> Du schiebst sie ihm unter die Mütze und ziehst sie ihm in die Stirn. Willi sagt nichts mehr. Er ist weiß wie die Wand.`,
    pruefung: `
@ strasse rauch | hauptmann l nah helm | freikorps 26 weit helm | willi 58 halb leder angst | erwin 68 halb angst | du r nah
{wenn hundert_luege & hundert_mutter}hauptmann: Das ist Ihre Mutter? Sie ist jünger als Sie.
{wenn hundert_luege & !hundert_mutter}hauptmann: Ihre Mutter hat sich verändert.
{wenn !hundert_luege & hundert_tor}hauptmann: Das ist also der Freund. Und der Kleine?
{wenn !hundert_tor}hauptmann: Wo kommen Sie denn her? Sie habe ich nicht hineingehen sehen.
?? Er sieht Willi an, dann die Fliegerjacke an Willi, dann Erwin. Für einen Augenblick zählt er nicht. Was sagst du?
? „Das ist mein Mechaniker, und das ist sein Bruder.“ {hundert_geprueft} -> ja
? Nichts. Du gehst weiter. {hundert_geprueft} -> geht
:ja
> Er nimmt Willis Hand, dreht sie um und riecht daran, nach Pulver. Sie riecht nach Maschinenöl. Das tut sie seit elf Jahren.
-> kopf
:geht
> „Halt“, sagt er. Er nimmt Willis Hand, dreht sie um und riecht daran, nach Pulver. Sie riecht nach Maschinenöl. Das tut sie seit elf Jahren.
:kopf
> Dann klopft er Erwin die Taschen ab. Zuletzt legt er ihm die Hand auf die Mütze.
{wenn erwin_binde}> Er lässt sie dort liegen. Er muss es fühlen, unter dem Stoff, etwas Gefaltetes. Er sieht dich an. Dann klopft er zweimal, wie man einem Jungen auf den Kopf klopft.
{wenn !erwin_binde}> Er klopft zweimal, wie man einem Jungen auf den Kopf klopft.
{wenn hundert_mutter}> Frau Pohl sieht er gar nicht an. Das Kind winkt dem Maschinengewehr.
hauptmann: Zur Ecke. Nicht umdrehen.`,
  },
};
EINSAETZE.hundert.szenen.willi = `
@ stube abend | willi l nah schieber | erwin ml halb angst | du r nah leder
> Willi sitzt in der Kammer auf dem Boden, den Rücken am Schrank. Er hat eine rote Binde am Arm und kein Gewehr mehr. Daneben hockt ein Junge mit der gleichen Binde. Er ist fünfzehn.
willi (muede): Hannes. Du kommst immer, wenn aufgeräumt werden muss.
willi: Ohne Erwin gehe ich nicht. Der hat hier nur Wasser getragen.
> Hinter dem Bett führt eine Leiter zur Dachluke. Unten vor der Haustür steht das Maschinengewehr. Vorn in der Stube liegt noch Frau Pohl mit ihrem Kind auf dem Boden und kommt nicht am Fenster vorbei.
?? Es gibt zwei Wege aus diesem Haus. Welchen nehmt ihr?
? Durch die Haustür. Willi bekommt deine Fliegerjacke. {hundert_tuer} -> tuer
? Über die Dächer, dorthin, wo keiner zählt. {hundert_dach} -> dach
:tuer
> Du hängst ihm die Jacke um und reißt ihm die Binde vom Arm. Auf Fliegerjacken wird noch nicht geschossen.
willi: Und wenn sie mich fragen, was ich geflogen habe?
held: Dann sagst du: Meistens runter.
> Alles, was hier noch lebt, kann diesen Weg mitgehen. Auch Frau Pohl, wenn ihr sie an den Fenstern vorbeibringt.
-> ende
:dach
willi: Dach ist gut. Vom Dach aus sieht das alles kleiner aus.
> Frau Pohl kann den Weg nicht mitgehen, nicht mit einem Kind auf dem Arm. Willi ruft ihr durch die Wand zu, sie soll unten bleiben und die Tür offen lassen. Wer eine offene Tür hat, der hat nichts zu verbergen. Hoffentlich.`;
/* ===== Einsatz „Das Dorf“, Kurland, Oktober 1919 =====
   Belegt: Deutsche Freikorps (Eiserne Division, Baltische Landeswehr) kämpften 1919 in Lettland, seit dem Herbst entgegen den Befehlen aus Berlin unter dem Abenteurer Bermondt-Awaloff. Beim Vormarsch auf Riga und auf dem Rückzug plünderten sie, Höfe wurden niedergebrannt.
   Erfunden: dieses Dorf, Dietz, die Lehrerin Marta Ozola, alle Bewohner und dass sie jemand gewarnt hat.
   Das Dorf brennt in jedem Fall. Es geht nur darum, wer dann noch darin ist. Was aus denen wird, die nicht aufmachen, erfährt man nicht, und gezeigt wird es auch nicht.
   Lettisch: Kas tur? Wer da? · Ej prom! Geh weg! · Uguns! Feuer! · Uz mežu! In den Wald! · Ātri! Schnell! · Klusu! Still! */
const TANNEN = (() => { const l = [], R = wuerfler(1019); for (const [a, b, c, d, n, e] of [[20, 150, 740, 560, 40, 62], [14, 620, 84, 2240, 17, 74], [676, 620, 746, 2240, 17, 74]]) for (let i = 0, v = 0; i < n && v < 900; v++) { const x = Math.round(a + R() * (c - a)), y = Math.round(b + R() * (d - b)); if (l.some(q => Math.hypot(q[0] - x, q[1] - y) < e) || Math.hypot(x - 380, y - 250) < 90 || Math.abs(x - 380) < 34 && y > 90) continue; l.push([x, y, i]); i++; } return l; })();
const TUEREN = [[258, 1812], [492, 1752], [200, 1510], [492, 1416], [278, 1112], [472, 1032]];
EINSAETZE.dorfweg = {
  id: 'dorfweg', name: 'Das Dorf', ort: 'Kurland', wann: 'Herbst 1919, nach Mitternacht', mond: [.2, .24, 300], ohne: 2, tarn: 1, scharf: .62, fang: 'gefasst', wurf: { n: 'Steine' }, flucht: 'Gesehen! In den Wald', gruppenwort: ['Bei dir', 'im Wald'],
  karte: {
    w: 760, h: 2360, saat: 1019, wellen: [[190, 5], [64, 2], [21, .8]], weg: [[362, 700, 398, 2360], [258, 1800, 362, 1824], [398, 1740, 492, 1764], [190, 1512, 214, 1560], [190, 1548, 362, 1570], [398, 1404, 492, 1428], [278, 1100, 362, 1124], [398, 1020, 472, 1044]],
    tannen: TANNEN,
    kasten: [
      [110, 1760, 250, 1860, 56, 'kate'], [500, 1700, 640, 1800, 56, 'kate'], [120, 1400, 280, 1502, 56, 'kate'], [500, 1360, 640, 1470, 56, 'kate'], [130, 1060, 270, 1160, 56, 'kate'], [480, 980, 630, 1080, 56, 'kate'],
      [440, 1540, 470, 1570, 16, 'brunnen'], [130, 1920, 190, 1980, 34, 'heu'], [560, 1880, 616, 1936, 34, 'heu'], [100, 1610, 156, 1666, 34, 'heu'], [560, 1570, 616, 1626, 34, 'heu'], [140, 1260, 196, 1316, 34, 'heu'], [540, 1200, 600, 1260, 34, 'heu'], [160, 900, 216, 956, 34, 'heu'], [560, 820, 610, 870, 34, 'heu'],
      [290, 1700, 296, 1790, 18, 'zaun'], [100, 1720, 290, 1726, 18, 'zaun'], [450, 1830, 640, 1836, 18, 'zaun'], [300, 1350, 306, 1500, 18, 'zaun'], [440, 1330, 640, 1336, 18, 'zaun'], [110, 1030, 300, 1036, 18, 'zaun'], [440, 1100, 640, 1106, 18, 'zaun'], [430, 1890, 490, 1920, 20, 'karren'], [300, 1220, 350, 1250, 22, 'holz'], [430, 1620, 480, 1650, 22, 'holz'],
      [300, 2280, 322, 2350, 26, 'pferd'], [250, 2284, 272, 2352, 26, 'pferd'], [470, 2270, 560, 2310, 30, 'lkw'], ...TANNEN.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'tanne']),
    ],
  },
  held: { x: 130, y: 2280, a: -1.57, tracht: 'balte' },
  lampen: [[210, 1506, 22, .5, 130], [512, 2256, 26, .7, 260, 1]],
  gruppen: {
    marta: [{ id: 'marta', tracht: 'marta' }], h0: [{ id: 'alte', tracht: 'baeuerin', v0: 78 }, { id: 'opa', tracht: 'alter', v0: 74 }],
    h1: [{ id: 'mutter', tracht: 'baeuerin', laut: 13, weit: 190, stumm: 'dorf_still', ruft: ['(Das Kind weint)', '(Das Kind weint)', 'Klusu, klusu …'] }, { id: 'bub', tracht: 'kind', klein: 1 }],
    h3: [{ id: 'bauer', tracht: 'pelz' }, { id: 'kuh', tracht: 'kuh', laut: 9, weit: 210, zaehlt: 0 }], h4: [{ id: 'maedchen', tracht: 'kind', klein: 1 }, { id: 'bruder', tracht: 'erwin0', klein: 1 }],
  },
  trupps: {
    dorfstrasse: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 380, y: 1960, a: -1.57, rund: 1, pfad: [[380, 1290, 3], [380, 1990, 3]] }, { waffe: 'enfield', tracht: 'freikorps', x: 402, y: 1980, a: -1.57, rund: 1, pfad: [[402, 1300, 3], [400, 2010, 3]] }],
    waldrand: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 640, y: 690, a: 3.14, rund: 1, pfad: [[130, 700, 4], [640, 690, 4]] }],
    lager: [{ id: 'dietz', waffe: 'knueppel', tracht: 'hauptmann', fried: 1, fix: 1, schwenk: .4, x: 440, y: 2250, a: .2 }, { waffe: 'enfield', tracht: 'freikorps', fried: 1, fix: 1, schwenk: .3, x: 590, y: 2290, a: 3 }, { waffe: 'enfield', tracht: 'freikorps', fix: 1, schwenk: .8, x: 330, y: 2220, a: -1.9 }],
    brenner: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 400, y: 2200, a: -1.57, pfad: [[330, 1850, 9], [430, 1790, 9], [330, 1540, 9], [440, 1440, 9], [330, 1130, 9], [430, 1060, 60]] }, { waffe: 'enfield', tracht: 'freikorps', x: 380, y: 2220, a: -1.57, pfad: [[310, 1870, 9], [450, 1814, 9], [310, 1570, 9], [450, 1480, 9], [310, 1180, 9], [420, 1080, 60]] }],
  },
  arbeit: [
    ...[0, 1, 3, 4].map(i => ({ id: 'zu' + i, x: TUEREN[i][0], y: TUEREN[i][1], r: 32, dauer: 1.8, takt: .6, laut: 105, knopf: 'KLOPFEN', b: 'klopfen', wenn: `nicht dorf_marta & nicht brand${i}` })), { id: 'k2', x: 200, y: 1512, r: 34, dauer: 1.8, takt: .6, laut: 105, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht brand2' },
    ...[0, 1, 3, 4, 5].map(i => ({ id: 'k' + i, x: TUEREN[i][0], y: TUEREN[i][1], r: 32, dauer: 1.8, takt: .6, laut: 90, knopf: 'KLOPFEN', b: 'klopfen', wenn: `merk dorf_marta & nicht brand${i}` })),
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Klopfen, bevor das Benzin kommt', 'ende 200,1512 bis zu dem Haus mit Licht', 'rein dorfstrasse', 'rein waldrand', 'rein lager', 'tipp gehen'] },
    { id: 'plan', wann: ['seit los 4'], tu: ['sag held Sechs Häuser. Ich kann kein Wort Lettisch. In einem brennt noch Licht.'] }, { id: 'klopf', wann: ['seit los 11'], tu: ['tipp klopfen'] },
    ...[0, 1, 3, 4].map(i => ({ id: 'zu' + i, wann: ['getan zu' + i], tu: ['sag held Sie verstehen mich nicht. Ich brauche jemanden, der Deutsch kann.', 'tipp licht'] })),
    { id: 'schule', wann: ['getan k2'], tu: ['merk dorf_marta', 'kommt marta 200 1518', 'blatt marta'] },
    { id: 'weiter', wann: ['seit schule 0.2'], tu: ['punkt', 'ziel Von Tür zu Tür, dann in den Wald', 'ende 700 bis zum Waldrand', 'tipp fuehren'] },
    { id: 'auf0', wann: ['getan k0'], tu: ['kommt h0 258 1812', 'sag marta Zwei Alte. Sie wollen das Bettzeug mitnehmen. Ich habe nein gesagt.'] }, { id: 'auf1', wann: ['getan k1'], tu: ['kommt h1 492 1752', 'blatt kind'] },
    { id: 'auf3', wann: ['getan k3'], tu: ['kommt h3 492 1416', 'sag marta Er geht nicht ohne die Kuh. Fragen Sie nicht. Er geht nicht ohne die Kuh.'] }, { id: 'auf4', wann: ['getan k4'], tu: ['kommt h4 278 1112', 'sag marta Nur die Kinder. Der Vater ist seit August nicht zurückgekommen.'] },
    { id: 'auf5', wann: ['getan k5'], tu: ['blatt alt'] },
    { id: 'wald', wann: ['oben 600', 'gefolge 1'], tu: ['zug hin 380 250', 'sag marta Uz mežu! Ātri, ātri!', 'tipp zurueck', 'punkt'], oft: 5 },
    { id: 'zurueck', wann: ['seit wald 3'], tu: ['ziel Noch einmal zurück? Oder weiter in den Wald', 'ende 130 bis zum Moor hinter dem Wald'] },
    { id: 'benzin', wann: ['seit los 118'], tu: ['rein brenner', 'sag dietz Fertig getrunken! Kanister auf!'] },
    ...[[0, 140], [1, 154], [2, 178], [3, 194], [4, 220], [5, 236]].map(([i, t]) => ({ id: 'b' + i, wann: ['seit los ' + t], tu: ['brennt ' + i, 'merk brand' + i, ...(i === 0 ? ['sag held Das erste Haus. Jetzt geht es schnell.', 'tipp brand', 'lampe 1 aus'] : i === 2 ? ['lampe 0 aus'] : [])] })),
    { id: 'heimwald', wann: ['nah 380 130 60', 'heil 1'], tu: ['aus wald'] }, { id: 'allein', wann: ['nah 380 130 60', 'seit los 20'], tu: ['aus allein'] },
    { id: 'verlust', wann: ['war verloren'], tu: ['merk dorf_verloren'] },
  ],
  tipps: {
    gehen: ['Hinter Heuhaufen und Zäunen bleiben. Die Streife auf der Straße hat eine Laterne, sie sieht nur, was davor liegt.', 'Hinter Heuhaufen und Zäunen bleiben. Die Streife auf der Straße hat eine Laterne, sie sieht nur, was davor liegt.'],
    klopfen: ['An der Tür KLOPFEN. Das hört man auch auf der Straße, also warte, bis die Streife vorbei ist.', 'An der Tür mit E klopfen. Das hört man auch auf der Straße, also warte, bis die Streife vorbei ist.'], licht: ['In dem Haus auf der linken Seite, in der Mitte, brennt noch Licht.', 'In dem Haus auf der linken Seite, in der Mitte, brennt noch Licht.'],
    fuehren: ['Sie gehen in deiner Spur. WARTET lässt sie hinter einem Heuhaufen stehen, KOMMT holt sie ab.', 'Sie gehen in deiner Spur. Mit Q warten sie, mit Q kommen sie wieder.'], zurueck: ['Die sind in Sicherheit. Du kannst noch einmal zurück, solange die Häuser stehen.', 'Die sind in Sicherheit. Du kannst noch einmal zurück, solange die Häuser stehen.'],
    brand: ['Es brennt. Im Feuerschein sieht man dich weiter als vorher.', 'Es brennt. Im Feuerschein sieht man dich weiter als vorher.'],
  },
  ausgaenge: ['wald', 'allein', 'gefasst'], tafel: { gefasst: ['Erwischt', '„Wieland! Wo willst du denn hin?“ Dietz lacht. Er hat einen Fotoapparat dabei.'] }, ende: { y: 1512, t: 'an der Tür' },
  bericht(S, w, aus) { if (S.leute.some(m => m.id === 'kuh' && m.heil)) w.dorf_kuh = 1; if (aus !== 'wald') for (const k of ['dorf_marta', 'dorf_kuh', 'dorf_kind']) delete w[k]; else w.dorf_gewarnt = 1; },
  rufen: { horch: ['Wer da?', 'Hast du das gehört?', 'Ein Hund, oder?'], alarm: ['Da läuft einer!', 'Stehen bleiben!', 'He! Da ist wer!'], verloren: ['Weg ist er.', 'Lass. Die laufen uns nicht davon.'] },
  rufe: { alarm: ['held: In den Wald! Los!', 'marta: Ātri!'], entkommen: ['held: Er hat mein Gesicht nicht gesehen. Hoffentlich.'], verloren: ['held: Sie haben jemanden. Ich höre es.', 'marta: Nicht umdrehen. Bitte. Nicht umdrehen.'] },
  szenen: {
    marta: `
@ klasse nacht | marta19 l nah +lampe angst | du r nah
> Die Tür geht einen Spalt auf. Dahinter steht eine Frau mit einer Lampe, und hinter ihr hängt eine Landkarte an der Wand. Es ist die Schule.
marta19: Ich spreche Deutsch. Ich habe Schiller gelesen. Was wollen Sie?
held: In einer Stunde brennen hier alle Häuser. Sie müssen in den Wald, jetzt.
> Sie sieht auf deine Uniform. Es ist dieselbe, die sie seit dem Sommer sieht.
?? „Warum sollen sie einem von denen glauben?“, fragt sie. Was sagst du?
? „Weil ich allein hier bin.“ -> allein
? Du nimmst die Mütze mit dem Abzeichen ab und wirfst sie ins Gras. {dorf_muetze} -> muetze
:allein
> Sie sieht an dir vorbei auf den Weg. Er ist leer. Das ist kein Beweis, aber es ist das Beste, was du hast.
-> los
:muetze
> Sie hebt die Mütze auf und legt sie auf einen Zaunpfahl. „Die findet man sonst“, sagt sie. „Und dann sucht man Sie.“
:los
marta19: Es sind noch fünf Häuser. Ich rufe durch die Tür, und Sie klopfen. Bei Ihnen klingt es, als ob Sie das Recht dazu hätten.`,
    kind: `
@ stube nacht | marta19 ml nah | lettin l nah angst | du r nah
> Eine Frau mit einem Säugling im Tuch und einem Jungen an der Hand. Der Kleine schläft. Noch.
marta19: Wenn er weint, hören sie uns alle.
?? Auf dem Tisch steht ein Fläschchen mit Mohnsaft, den gibt man hier gegen Zahnweh. Marta sieht dich an. Was sagst du?
? „Ein Tropfen auf ein Tuch, zum Lutschen.“ {dorf_still, dorf_kind} -> mohn
? „Nein. Wir gehen eben schneller.“ -> nein
:mohn
> Die Frau zögert, dann tut sie es. Nach einer Weile legt sie das Ohr an seinen Mund. Das macht sie auf dem ganzen Weg, alle zwanzig Schritte.
-> ende
:nein
> Die Frau versteht das Nein und nickt dir zu. Sie bindet das Tuch enger.`,
    alt: `
@ stube nacht +tisch | greis19 l | du r nah
> Die Tür ist gar nicht verschlossen. Am Tisch sitzt ein Mann, der älter ist als das Haus. Er hat drei Gläser hingestellt.
marta19: Er sagt, 1905 waren die Kosaken da. 1915 die Deutschen. Im Januar die Roten. Er sagt, er ist jedes Mal sitzen geblieben, und jedes Mal ist das Haus stehen geblieben.
held: Diesmal nicht.
marta19: Das habe ich ihm gesagt. Er fragt, ob Sie mit ihm trinken.
?? Er hat schon eingeschenkt. Was tust du?
? Trinken und noch einmal bitten. -> trinkt
? Gehen. Draußen warten die anderen. -> geht
:trinkt
> Es schmeckt nach Kümmel. Er hört dir zu, bis zum Ende, höflich. Dann schiebt er dir den Schemel hin, als wärst du derjenige, der bleiben sollte.
-> ende
:geht
> Er hebt das Glas trotzdem, auf dich oder auf die Tür. Marta macht sie leise hinter euch zu.`,
  },
};
/* ===== Einsatz „Eine Minute“, München, 9. November 1923 =====
   Belegt: Gegen 12.45 Uhr trifft der Zug der Putschisten in der Residenzstraße, neben der Feldherrnhalle, auf die Landespolizei. Weniger als eine Minute lang wird geschossen. Vier Polizisten, dreizehn Putschisten und ein Zuschauer sterben dort. Göring wird angeschossen und in die Einfahrt der Residenzstraße 25 getragen, wo ihn Robert Ballin aufnimmt; dessen Frau Bella war Krankenschwester.
   Durch die schmale Gasse hinter der Feldherrnhalle ging man später, um vor der Tafel für die Putschisten nicht den Arm heben zu müssen.
   Erfunden: Hannes, der Junge Toni, der Polizist Huber und der Mann mit der Fahne. Wer an diesem Tag starb, stirbt auch hier, und niemand davon ist unter den dreien. Hitler ist nicht zu sehen.
   Das Feuer kommt von beiden Seiten und meint keinen. Wer liegt, liegt darunter. Danach reicht das Verbandzeug für zwei. */
const reihe23 = (n, y, tracht, extra = {}) => Array.from({ length: n }, (_, i) => ({ waffe: 'knueppel', fried: 1, tracht, x: 292 + i * 136 / Math.max(1, n - 1), y, a: -1.57, ...extra }));
EINSAETZE.minute = {
  id: 'minute', name: 'Eine Minute', ort: 'München, Residenzstraße', wann: '9. November 1923, Viertel vor eins', mond: [.92, .92, 300], tag: 1, ohne: 2, tarn: 1, scharf: .4, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Binden', nie: 1 }, blutab: 'still',
  karte: {
    w: 720, h: 1560, saat: 911, wellen: [[190, .8], [64, .5], [21, .3]], pflaster: [[250, 230, 480, 1560], [0, 30, 720, 250], [0, 560, 250, 606], [60, 960, 250, 1024]],
    kasten: [[0, 0, 720, 30, 60, 'haus'], [0, 250, 250, 560, 60, 'halle_'], [0, 606, 250, 900, 60, 'palais'], [0, 900, 250, 960, 60, 'haus'], [0, 960, 60, 1024, 60, 'haus'], [0, 1024, 250, 1230, 60, 'haus'], [0, 1230, 250, 1560, 60, 'haus'], [480, 250, 720, 1560, 60, 'palais'],
      [436, 660, 480, 690, 26, 'loewe'], [436, 780, 480, 810, 26, 'loewe'], [436, 1010, 480, 1040, 26, 'loewe'], [436, 1130, 480, 1160, 26, 'loewe'], [100, 966, 140, 984, 20, 'karren']],
  },
  held: { x: 276, y: 1080, a: -1, tracht: 'zivil19h' }, egon: { da: 0, x: 322, y: 764, blut: 100, n: 'Toni', tracht: 'junge23', klein: 1 }, lampen: [],
  schuss: [
    { x0: 262, y0: 640, x1: 470, y1: 1180, von: [276, 520], bis: [462, 520], n: 5, takt: .11, ruhe: .55, streu: .05, zz: 13, immer: 1, art: 'gewehr', weit: 900, wenn: 'merk odeon_feuer' },
    { x0: 262, y0: 460, x1: 470, y1: 560, von: [276, 1240], bis: [462, 1240], n: 3, takt: .16, ruhe: .9, streu: .06, zz: 13, immer: 1, art: 'gewehr', weit: 900, wenn: 'merk odeon_feuer' },
  ],
  trupps: {
    kette: [276, 302, 328, 354, 380, 406, 432, 458].map((x, i) => ({ waffe: 'enfield', fried: 1, fix: 1, schwenk: .1, tracht: 'polizei23', x, y: 500 + i % 2 * 8, a: 1.57 })),
    zug: [0, 1, 2, 3].flatMap(r => [300, 336, 372, 408].map((x, i) => ({ waffe: 'knueppel', fried: 1, tracht: 'marsch', x: x + r % 2 * 6, y: 1290 + r * 44, a: -1.57, pfad: [[x + r % 2 * 6, 640 + r * 44 + i % 2 * 10, 60]] }))),
    menge: [[270, 1120, 'buerger'], [266, 1150, 'dame'], [292, 1132, 'buerger'], [262, 1190, 'alter'], [286, 1176, 'dame'], [462, 960, 'buerger'], [458, 986, 'dame'], [462, 1060, 'buerger'], [454, 1096, 'alter'], [264, 930, 'buerger'], [262, 900, 'dame']].map(([x, y, tracht], i) => ({ waffe: 'knueppel', fried: 1, fix: 1, deckt: 1, schwenk: .3, tracht, x, y, a: x > 400 ? 2.6 : -.4 + i * .05 })),
    bub: [{ id: 'toni', waffe: 'knueppel', fried: 1, tracht: 'junge23', klein: 1, x: 300, y: 1064, a: -1.2 }],
    wund: [{ id: 'huber', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'polizei23', x: 318, y: 590, a: 1.9, blut: 92, rinnt: .95, kennt: 'huber' }, { id: 'fahne', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'marsch', x: 384, y: 742, a: -.6, blut: 88, rinnt: .85, kennt: 'fahne' }],
    goering: [{ id: 'goering', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'leder23', x: 456, y: 832, a: 2.7, blut: 84, rinnt: .7, kennt: 'goering' }],
    hof: [{ id: 'goering2', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'leder23', x: 92, y: 1002, a: 0 }, { id: 'ballin', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .2, tracht: 'dame', x: 112, y: 1006, a: 3.1 }, { waffe: 'knueppel', fried: 1, fix: 1, schwenk: .2, tracht: 'buerger', x: 84, y: 980, a: 1.4 }],
    bubda: [{ id: 'toni2', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'junge23', klein: 1, x: 182, y: 978, a: .4 }],
    raeumt: [276, 322, 368, 414, 460].map(x => ({ waffe: 'enfield', fried: 1, tracht: 'polizei23', x, y: 440, a: 1.57, pfad: [[x === 460 ? 424 : x, 640, 1], [x === 460 ? 424 : x, 1500, 60]] })),
  },
  arbeit: [
    { id: 'huber', x: 318, y: 590, r: 40, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still' }, { id: 'fahne', x: 384, y: 742, r: 38, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still' },
    { id: 'goering', x: 456, y: 832, r: 38, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still & nicht odeon_getragen' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.4'], tu: ['ziel Am Rand stehen und zusehen', 'rein kette', 'rein menge', 'rein bub', 'rein zug', 'tipp rand'] },
    { id: 'toni1', wann: ['seit los 1.6'], tu: ['sag toni Ich seh nix! Sehen Sie was? Ich heiß Toni. Ich soll eigentlich Brot holen.'] },
    { id: 'vorn', wann: ['seit los 6.5'], tu: ['sag held Vorn stehen Stahlhelme quer über die Straße.'] },
    { id: 'toni2', wann: ['seit los 9'], tu: ['geh bub 322 770', 'sag toni Von da vorn sieht man besser!'] },
    { id: 'feuer', wann: ['seit los 15'], tu: ['merk odeon_feuer', 'hinlegen zug', 'hinlegen menge', 'hinlegen kette', 'fort bub', 'egon da', 'rein wund', 'rein goering', 'ziel Runter! Und den Jungen von der Straße holen', 'ende 322,764 zu Toni', 'tipp liegen'] },
    { id: 'ruft', wann: ['seit feuer 5'], tu: ['sag egon Sie! Mein Arm ist ganz warm!', 'tipp holen'] },
    { id: 'hat', wann: ['zieht'], tu: ['ziel In die Einfahrt, links', 'ende 170,992 bis in die Einfahrt', 'sag held Kopf unten lassen. Nicht den Arm ansehen. Mich ansehen.'] },
    { id: 'drin', wann: ['egonnah 160 992 66'], tu: ['merk odeon_junge', 'egon fort', 'rein bubda', 'sag toni2 Das Brot! Ich hab das Brotgeld noch in der Hand.', 'ziel Hier in der Einfahrt ist man sicher'] },
    { id: 'still', wann: ['seit feuer 42'], tu: ['vergiss odeon_feuer', 'merk odeon_still', 'punkt', 'auf menge', 'geh menge 370 1540', 'fort kette', 'ziel Zwei Binden. Wem hilfst du?', 'ende 50,583 bis zur Gasse', 'tipp binden'] },
    { id: 'stille', wann: ['seit still 2.5'], tu: ['sag held Vorbei. Irgendwo schlägt eine Uhr.'] },
    { id: 'flucht', wann: ['seit still 5'], tu: ['auf zug', 'geh zug 370 1540'] }, { id: 'leer', wann: ['seit still 19'], tu: ['fort zug', 'fort menge'] },
    { id: 'beihuber', wann: ['nah 318 590 90', 'merk odeon_still', 'nicht odeon_polizist'], tu: ['sag huber Bin ich tot? Sagen Sie es mir.'] }, { id: 'beifahne', wann: ['nah 384 742 70', 'merk odeon_still', 'nicht odeon_fahne'], tu: ['sag fahne Es hat doch geheißen, die schießen nicht.'] },
    { id: 'beigoering', wann: ['nah 456 832 70', 'merk odeon_still', 'nicht odeon_getragen', 'nicht goering_geholfen'], tu: ['sag goering Abbinden. Hier oben.'] },
    { id: 'hatpoli', wann: ['getan huber'], tu: ['merk odeon_polizist', 'sag huber Huber. Alois. Falls wer fragt.'] }, { id: 'hatfahne', wann: ['getan fahne'], tu: ['merk odeon_fahne', 'sag fahne Ich bin Bäcker. Ich hab um vier wieder Teig.'] }, { id: 'hatgoering', wann: ['getan goering'], tu: ['merk goering_geholfen', 'sag held Das ist Göring. Mein letzter Kommandeur … oder der von irgendwem.'] },
    { id: 'fertig', wann: ['fertige 2'], tu: ['ziel Kein Verbandzeug mehr. Weg hier, durch die Gasse', 'sag held Das war die letzte Binde.'] },
    { id: 'tragen', wann: ['seit still 27'], tu: ['merk odeon_getragen', 'fort goering', 'rein hof', 'sag held Sie tragen Göring in die Einfahrt. Eine Frau hilft ihm.'] },
    { id: 'raeumen', wann: ['seit still 40'], tu: ['rein raeumt', 'sag held Jetzt sperren sie die Straße ab. Wer noch hier ist, wird mitgenommen.', 'tipp gasse'] },
    { id: 'zuspaet', wann: ['seit still 72'], tu: ['aus gefasst'] }, { id: 'gasse', wann: ['nah 50 583 44', 'seit feuer 3'], tu: ['aus heim'] },
  ],
  tipps: {
    rand: ['Linker Daumen: gehen. Die Hauswände und die Einfahrt links geben Deckung.', 'W A S D: gehen. Die Hauswände und die Einfahrt links geben Deckung.'],
    liegen: ['HINLEGEN! Sie schießen in Brusthöhe. Wer liegt, liegt darunter.', 'Hinlegen mit der Leertaste! Sie schießen in Brusthöhe. Wer liegt, liegt darunter.'],
    holen: ['Zu dem Jungen kriechen und ZIEHEN. Hinter den Steinlöwen kommt nichts durch.', 'Zu dem Jungen kriechen und mit E ziehen. Hinter den Steinlöwen kommt nichts durch.'],
    binden: ['Du hast zwei Binden: eine aus dem Krieg und deinen Schal. Der Balken zeigt, wie viel Zeit einer noch hat.', 'Du hast zwei Binden: eine aus dem Krieg und deinen Schal. Der Balken zeigt, wie viel Zeit einer noch hat.'],
    gasse: ['Hinter der Feldherrnhalle geht links eine schmale Gasse ab.', 'Hinter der Feldherrnhalle geht links eine schmale Gasse ab.'],
  },
  ausgaenge: ['heim', 'gefasst', 'getroffen'], tafel: { gefasst: ['Festgehalten', '„Mitkommen. Alle, die hier noch stehen.“'], getroffen: ['Getroffen', 'Niemand hat auf dich gezielt.'] }, ende: { y: 860, t: 'bis zur Kette' },
  bericht(S, w, aus) { for (const k of ['odeon_feuer', 'odeon_still', 'odeon_getragen']) delete w[k]; if (aus === 'getroffen') for (const k of ['odeon_junge', 'odeon_polizist', 'odeon_fahne', 'goering_geholfen']) delete w[k]; },
  rufen: { horch: ['He!'], alarm: ['Halt!'], verloren: ['Weiter.'] }, rufe: { wund: ['held: Das war keiner, der mich meinte.', 'held: Unten bleiben. Unten bleiben.'], egonwund: ['egon: Au! Schon wieder!'] },
  szenen: {},
};
/* ===== Einsatz „Licht aus“, Berlin-Wedding, Kösliner Straße, 2. Mai 1929 =====
   Belegt: Der Polizeipräsident Zörgiebel (SPD) hatte alle Umzüge zum 1. Mai verboten, die KPD rief trotzdem dazu auf. Drei Tage lang riegelte die Polizei die Kösliner Straße im Wedding und Teile von Neukölln ab, mit Panzerwagen und Maschinengewehren. Es gab Barrikaden aus Baumaterial, Haussuchungen und das „Verkehrs- und Lichtverbot“: Fenster zu, kein Licht zur Straße. Auf Fenster wurde geschossen.
   Etwa 33 Zivilisten starben, viele davon in ihrer Wohnung oder vor der Haustür. Die Polizei verschoss rund 11.000 Patronen, keiner ihrer Leute wurde nachweislich von Demonstranten erschossen, kein Polizist kam vor Gericht.
   Erfunden: die Ärztin Rosa Hirsch, Erna Lemke und ihre Mutter, der alte Mann am Fenster, der Wachtmeister, der Baugraben an dieser Stelle und Hannes' Weg.
   Hannes hat keine Waffe, sondern eine Ärztin bei sich. Zwei Teile der Karte: Höfe und Straße, die Küche im zweiten Stock. */
EINSAETZE.lichtaus = {
  id: 'lichtaus', name: 'Licht aus', ort: 'Berlin-Wedding, Kösliner Straße', wann: '2. Mai 1929, kurz vor Mitternacht', mond: [.2, .2, 300], ohne: 2, tarn: 1, scharf: .7, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Steine' }, flucht: 'Gesehen! In den Schatten',
  gruppenwort: ['Bei dir:'],
  zonen: [[0, 876, 720, 2320], [100, 100, 620, 660]],
  karte: {
    w: 720, h: 2320, saat: 529, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 1180, 720, 1480], [320, 1480, 390, 1660], [440, 1130, 500, 1180], [60, 1130, 120, 1180]], kohle: [[640, 1720, 24, 10], [70, 1760, 22, 9]],
    dielen: [[110, 110, 610, 640]], graben: [{ p: [[250, 1476], [300, 1400], [400, 1290], [470, 1186]], b: 62, t: 27, wall: 8 }], draht: [],
    kasten: [
      /* Südlicher Block: zwei Höfe, eine Durchfahrt zur Straße */
      [0, 2270, 720, 2320, 60, 'haus'], [0, 1660, 24, 2150, 60, 'haus'], [696, 1660, 720, 2270, 60, 'haus'], [0, 1480, 320, 1660, 60, 'haus'], [390, 1480, 720, 1660, 60, 'haus'], [350, 1660, 362, 1860, 30, 'mauer'], [350, 1930, 362, 2270, 30, 'mauer'],
      [24, 1960, 210, 1990, 30, 'schuppen'], [150, 2090, 200, 2130, 24, 'kiste'], [236, 2110, 296, 2150, 20, 'karren'], [250, 1790, 310, 1830, 26, 'holz'], [130, 1840, 180, 1872, 24, 'kiste'], [440, 2010, 500, 2050, 26, 'holz'], [560, 1880, 640, 1920, 30, 'schuppen'], [430, 1760, 480, 1792, 24, 'kiste'], [600, 2110, 660, 2140, 20, 'karren'],
      /* Straße: Panzerwagen, Reste der Barrikade, Kanalrohre */
      [628, 1290, 716, 1356, 40, 'panzerwagen'], [130, 1330, 210, 1390, 22, 'sperre'], [500, 1400, 560, 1452, 22, 'rohre'], [330, 1210, 384, 1250, 22, 'rohre'],
      /* Nördlicher Block: Haustür rechts, zweite Haustür links, dahinter ein Hof */
      [0, 1100, 60, 1180, 60, 'haus'], [120, 1100, 440, 1180, 60, 'haus'], [500, 1100, 720, 1180, 60, 'haus'], [0, 880, 130, 916, 60, 'haus'], [190, 880, 720, 916, 60, 'haus'], [130, 876, 190, 884, 60, 'haus'], [0, 916, 20, 1100, 60, 'haus'], [700, 916, 720, 1100, 60, 'haus'], [280, 960, 330, 996, 24, 'kiste'], [560, 1010, 620, 1046, 26, 'holz'], [380, 1040, 420, 1076, 20, 'karren'], [622, 902, 662, 916, 60, 'eingang'], [130, 902, 190, 916, 11, 'fenster'],
      /* Küche im zweiten Stock */
      [100, 100, 620, 116, 60, 'wand'], [100, 100, 116, 660, 60, 'wand'], [604, 100, 620, 660, 60, 'wand'], [100, 640, 200, 660, 60, 'wand'], [270, 640, 440, 660, 60, 'wand'], [510, 640, 620, 660, 60, 'wand'], [200, 640, 270, 660, 11, 'fenster'], [440, 640, 510, 660, 11, 'fenster'],
      [330, 330, 420, 384, 14, 'tisch'], [120, 120, 170, 170, 34, 'ofen'], [230, 118, 340, 146, 40, 'schrank'], [560, 200, 602, 320, 18, 'bett'],
    ],
  },
  held: { x: 60, y: 2210, a: -.3, tracht: 'zivil19' },
  lampen: [[330, 1200, 46, .5, 230, 1], [160, 925, 26, .6, 240], [560, 1322, 34, .62, 330], [350, 300, 34, 0, 330], [560, 160, 26, .16, 240]],
  schuss: [
    { x0: 30, y0: 1192, x1: 622, y1: 1472, von: [640, 1322], z: 26, zz: 17, n: 10, ruhe: .7, vor: .5, streu: .045, wenn: 'nicht licht_frei_' },
    { x0: 134, y0: 906, x1: 186, y1: 920, von: [250, 1070], z: 22, zz: 24, n: 3, ruhe: 30, art: 'gewehr', immer: 1, wenn: 'merk licht_peng_' },
    { x0: 340, y0: 380, x1: 410, y1: 440, von: [236, 760], z: 24, zz: 17, n: 7, ruhe: .3, immer: 1, wenn: 'merk licht_leck0_' }, { x0: 340, y0: 380, x1: 410, y1: 440, von: [474, 760], z: 24, zz: 17, n: 7, ruhe: .3, immer: 1, wenn: 'merk licht_leck1_' },
  ],
  gruppen: { arzt: [{ id: 'rosa', tracht: 'aerztin', laut: 26, weit: 70, ruft: ['Moment. Die Tasche.', 'Ich bin hinter Ihnen.'] }], bahre: [{ id: 'mutter', tracht: 'frau19' }] },
  trupps: {
    hof1: [{ waffe: 'laterne', licht: 1, tracht: 'schupo', x: 240, y: 1900, a: 3, rund: 1, pfad: [[80, 1890, 5], [240, 1890, 2], [230, 2050, 3], [230, 1880, 1]] }],
    hof2: [{ waffe: 'enfield', tracht: 'schupo', x: 660, y: 1990, a: -1.6, rund: 1, pfad: [[660, 1700, 3], [660, 2200, 3.4], [540, 2220, 2.4]] }],
    wagen: [{ waffe: 'enfield', fix: 1, bleibt: 1, schwenk: .5, tracht: 'schupo', x: 690, y: 1390, a: 3 }, { id: 'wacht', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht: 'schupo', x: 648, y: 1250, a: 2.8 }],
    hof3: [{ id: 'streife', waffe: 'laterne', licht: 1, tracht: 'schupo', x: 280, y: 1070, a: -2.6, rund: 1, pfad: [[240, 1066, 6], [440, 960, 2.4], [650, 1070, 6], [440, 960, 2]] }],
    alter: [{ id: 'paul', waffe: 'knueppel', fried: 1, fix: 1, tracht: 'alter', x: 160, y: 894, a: 1.57 }],
    kueche: [{ ...liegt_('erna', 'frau19', 376, 356, 0), seh: 600 }, { id: 'lemke', seh: 600, waffe: 'knueppel', fried: 1, fix: 1, tracht: 'frau19', x: 440, y: 330, a: 2.9 }],
  },
  arbeit: [
    { id: 'klopf', x: 160, y: 944, r: 32, dauer: 2, takt: .7, laut: 90, knopf: 'KLOPFEN', b: 'heben' },
    { id: 'decke0', x: 236, y: 610, r: 36, dauer: 3, takt: 1, laut: 0, knopf: 'DECKE VOR', b: 'heben', wenn: 'merk licht_tisch' }, { id: 'decke1', x: 474, y: 610, r: 36, dauer: 3, takt: 1, laut: 0, knopf: 'DECKE VOR', b: 'heben', wenn: 'merk licht_tisch' },
    { id: 'lampe', x: 376, y: 412, r: 34, dauer: 15, takt: 3, laut: 0, knopf: 'LAMPE HALTEN', b: 'heben', wenn: 'merk licht_tisch' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Mit der Ärztin durch die Höfe', 'ende 355,1600 an der Durchfahrt', 'rein hof1', 'rein hof2', 'rein wagen', 'rein hof3', 'rein alter', 'kommt arzt 40 2224', 'tipp gehen'] },
    { id: 'l1', wann: ['seit los 1.5'], tu: ['sag rosa Zweiter Stock, drüben, Hinterhaus. Das Mädchen verliert seit einer Stunde Blut.'] }, { id: 'l2', wann: ['seit los 8'], tu: ['sag rosa Ich habe es mit der weißen Binde versucht. Sie haben gesagt, heute gibt es hier keine Ärzte.'] },
    { id: 'mauer', wann: ['oben 1930'], tu: ['punkt'] }, { id: 'tor', wann: ['nah 355 1600 60'], tu: ['punkt', 'ziel Über die Straße, zur offenen Haustür', 'ende 470,1150 zur Haustür', 'sag held Ein Panzerwagen. Der Scheinwerfer steht still, das Gewehr nicht.', 'tipp strasse'] },
    { id: 'graben', wann: ['nah 290 1420 60'], tu: ['sag rosa Ein Rohrgraben. Seit März. Ich habe mich jeden Tag über den geärgert.'] },
    { id: 'drueben', wann: ['nah 470 1140 40', 'gefolgenah 470 1140 130'], tu: ['punkt', 'ziel Über den Hof zur Treppe', 'ende 642,930 zur Treppe', 'sag rosa Hinten rechts ist die Treppe.'] },
    { id: 'fenster', wann: ['seit drueben 3'], tu: ['sag streife Fenster zu! Licht aus! Zum letzten Mal!'] }, { id: 'fenster2', wann: ['seit drueben 7', 'nicht licht_klopf'], tu: ['sag rosa Das ist der alte Paul. Der hört nichts. Der hat noch nie etwas gehört.', 'tipp klopfen'] },
    { id: 'klopft', wann: ['getan klopf', 'nicht licht_schuss'], tu: ['merk licht_klopf', 'lampe 1 aus', 'sag paul Wie? … Ach so. Ach so. Danke, junger Mann.', 'fort alter'] },
    { id: 'klopft2', wann: ['seit klopft 4', 'nicht licht_drin'], tu: ['geh hof3 120 1076', 'sag streife Na also. Geht doch.'] }, { id: 'peng', wann: ['seit drueben 46', 'nicht licht_klopf'], tu: ['merk licht_schuss', 'merk licht_peng_', 'sag streife Licht aus!'] }, { id: 'peng2', wann: ['seit peng 1.1'], tu: ['vergiss licht_peng_', 'lampe 1 aus', 'fort alter', 'geh hof3 120 1076'] }, { id: 'peng3', wann: ['seit peng 3.4'], tu: ['sag rosa Er hat die Zeitung gelesen. Er hat nur die Zeitung gelesen.'] },
    { id: 'treppe', wann: ['nah 642 930 30', 'gefolgenah 642 930 110'], tu: ['merk licht_drin', 'setz 560 560', 'mond .5', 'rein kueche', 'punkt', 'ziel Zum Tisch', 'ende 376,412 am Tisch'] }, { id: 'eilig', wann: ['seit treppe .1', 'nicht licht_klopf', 'nicht licht_schuss'], tu: ['merk licht_vorbei', 'sag held Im Hof fällt ein Schuss. Dann wird es dunkel da unten.', 'merk licht_schuss'] },
    { id: 'tisch', wann: ['nah 376 412 70', 'merk licht_drin'], tu: ['blatt kueche'] },
    { id: 'naehen', wann: ['merk licht_tisch'], tu: ['ziel Erst beide Decken, dann die Lampe', 'ende 236,610 am linken Fenster', 'sag rosa Ohne Licht kann ich nicht nähen. Mit Licht schießen sie. Also: Decken.', 'tipp decken', 'punkt'] },
    { id: 'd0', wann: ['getan decke0'], tu: ['merk licht_d0_', 'vergiss licht_leck0_'] }, { id: 'd1', wann: ['getan decke1'], tu: ['merk licht_d1_', 'vergiss licht_leck1_'] }, { id: 'd2', wann: ['merk licht_d0_', 'merk licht_d1_'], tu: ['ziel Halt ihr die Lampe', 'ende 376,412 am Tisch', 'sag lemke Das ist mein Brautbett, das da hängt.'] },
    { id: 'an', wann: ['tut lampe'], tu: ['lampe 3 an'], oft: 1 }, { id: 'tiefer', wann: ['tut lampe', 'merk licht_d0_', 'merk licht_d1_'], tu: ['sag rosa Tiefer. Noch tiefer. Und jetzt nicht atmen, Herr Wieland, das wackelt.'] }, { id: 'leck0', wann: ['tut lampe', 'nicht licht_d0_'], tu: ['merk licht_leck0_', 'sag streife Da oben! Licht aus!'], oft: 6 }, { id: 'leck1', wann: ['tut lampe', 'nicht licht_d1_'], tu: ['merk licht_leck1_', 'sag streife Da oben! Licht aus!'], oft: 6 }, { id: 'lecka', wann: ['merk licht_leck0_', 'seit leck0 1.6'], tu: ['lass lampe', 'lampe 3 aus', 'vergiss licht_leck0_', 'sag rosa Aus! Machen Sie aus! Erst die Fenster!'], oft: 1 }, { id: 'leckb', wann: ['merk licht_leck1_', 'seit leck1 1.6'], tu: ['lass lampe', 'lampe 3 aus', 'vergiss licht_leck1_'], oft: 1 },
    { id: 'fertig', wann: ['getan lampe'], tu: ['vergiss licht_leck0_', 'vergiss licht_leck1_', 'sag rosa Neun Stiche. Sie können jetzt atmen. Sie auch, Erna.', 'ziel '] }, { id: 'fertig2', wann: ['seit fertig 4.5'], tu: ['aus tisch'] },
    { id: 'raus', wann: ['merk licht_laken'], tu: ['fort kueche', 'merk licht_frei_', 'frieden alle', 'setz 90 1200', 'kommt bahre 70 1190', 'mond .25', 'ziel Mitten auf der Straße. Langsam bis zum Wagen', 'ende 560,1300 bis zum Wagen', 'sag wacht Halt! Wer da? Stehen bleiben!'] },
    { id: 'raus2', wann: ['seit raus 5'], tu: ['sag rosa Ärztin! Eine Verwundete! Schießen Sie ruhig, dann haben Sie drei!'] }, { id: 'raus3', wann: ['merk licht_laken', 'nah 380 1300 90'], tu: ['sag held Das Laken zittert. Das bin ich.'] }, { id: 'raus4', wann: ['merk licht_laken', 'nah 560 1300 84'], tu: ['blatt wagen'] }, { id: 'raus5', wann: ['merk licht_durch'], tu: ['aus laken'] },
    { id: 'weg', wann: ['fort rosa'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Rechter Daumen: einen Stein werfen, der sie weglockt. Sie geht in deiner Spur.', 'W A S D: gehen. Maustaste: einen Stein werfen, der sie weglockt. Sie geht in deiner Spur.'],
    strasse: ['Wer aufrecht über die Straße geht, auf den schießen sie. HINLEGEN und durch den Rohrgraben kriechen.', 'Wer aufrecht über die Straße geht, auf den schießen sie. Mit der Leertaste hinlegen und durch den Rohrgraben kriechen.'],
    klopfen: ['Links leuchtet ein Fenster. Du kannst hingehen und klopfen. Oder gleich zur Treppe, das Mädchen wartet.', 'Links leuchtet ein Fenster. Du kannst hingehen und klopfen. Oder gleich zur Treppe, das Mädchen wartet.'],
    decken: ['An jedem Fenster den Knopf drücken und warten. Wer die Lampe vorher anmacht, den sieht man von unten.', 'An jedem Fenster E halten. Wer die Lampe vorher anmacht, den sieht man von unten.'], kohle: ['Kohlen, zum Werfen.', 'Kohlen, zum Werfen.'],
  },
  ausgaenge: ['tisch', 'laken', 'gefasst', 'getroffen'],
  tafel: { gefasst: ['Festgehalten', '„Hier ist Sperrgebiet!“ Die Tasche mit den Instrumenten nehmen sie als Beweis.'], getroffen: ['Getroffen', 'Rosa Hirsch bindet dir den Arm ab. Mit dem Verband, der für Erna war.'] },
  ende: { y: 1600, t: 'an der Durchfahrt' },
  bericht(S, w, aus) { if (!['tisch', 'laken'].includes(aus)) { delete w.licht_klopf; delete w.licht_schuss; delete w.licht_tisch; delete w.licht_laken; } if (w.licht_klopf) delete w.licht_schuss; },
  rufen: { horch: ['Wer da?', 'Fenster zu!', 'War da was?'], alarm: ['Halt! Stehen bleiben!', 'Da läuft einer!', 'Hände hoch!'], verloren: ['Weg ist er.', 'Wieder eine Katze.'] },
  rufe: { alarm: ['held: Hinter mich!', 'rosa: Nicht stehen bleiben!'], entkommen: ['rosa: Ich bin zu alt für so etwas. Ich bin vierunddreißig.'], wund: ['held: Es geht. Weiter.', 'rosa: Das sehe ich mir nachher an.'], gastwund: ['rosa: Nur der Mantel. Weiter!'] },
  szenen: {
    kueche: `
@ stube nacht | erna29 ml liegt barhaupt | lemke29 l nah angst | rosa29 r nah ernst | du mr hinten schieber
> Erna Lemke liegt auf dem Küchentisch, neunzehn Jahre alt, Näherin. Sie wollte das Fenster zumachen, wie befohlen. Die Kugel ist durch die Schulter gegangen und in der Kaffeemühle stecken geblieben.
lemke29: Sie haben „Fenster zu“ gerufen. Sie hat es doch zugemacht!
> Rosa Hirsch sieht unter das Handtuch und legt es wieder hin.
rosa29: Eine Ader. Bis zum Morgen hält sie das nicht aus. Entweder ich nähe hier, dann brauche ich Licht. Oder wir tragen sie hinaus, dann brauchen wir Glück.
?? Unten geht die Streife vorbei. Was macht ihr?
? Hier nähen. Decken vor die Fenster, und du hältst die Lampe. {licht_tisch} -> tisch
? Ein weißes Laken an den Besen, und dann mitten auf der Straße zum Wagen. {licht_laken} -> laken
:tisch
rosa29: Gut. Haben Sie eine ruhige Hand?
held: Früher schon.
-> ende
:laken
rosa29: Aufrecht und langsam. Wer rennt, ist einer von denen. Wer kriecht, auch.
> Frau Lemke zieht das Laken von ihrem eigenen Bett. Es ist geflickt, aber es ist weiß.`,
    wagen: `
@ strasse nacht | wacht29 l nah ernst | lemke29 26 weit angst | rosa29 ml nah zorn | du r nah schieber
> Der Scheinwerfer ist so hell, dass du den Mann dahinter nur hörst. Dann tritt er davor. Er ist Wachtmeister, um die fünfzig, unrasiert. Er sieht das Laken an und dann das Blut darauf.
wacht29: Was ist mit der?
rosa29 (zorn): Sie hat das Fenster zugemacht.
?? Er sagt nichts. Hinter ihm liegt einer am Gewehr und wartet, was er sagt. Was sagst du?
? „Drei Straßen weiter ist ein Krankenhaus. Wir wollen nur vorbei.“ {licht_durch} -> vorbei
? „Waren Sie im Krieg?“ {licht_durch, licht_krieg_} -> krieg
? Nichts. Du gehst weiter, um ihn herum. {licht_durch} -> herum
:vorbei
wacht29: Namen. Alle vier.
> Er schreibt sie auf, mit einem Bleistift, den er zweimal anleckt. Dann ruft er nach hinten, man soll nicht schießen. Er muss es zweimal rufen.
-> ende
:krieg
wacht29: Verdun.
held: Dann wissen Sie, was ein Laken ist.
> Er braucht eine Weile. Dann dreht er sich um und stellt sich vor das Gewehr, mit dem Rücken zu euch, bis ihr vorbei seid. Eure Namen schreibt ein Jüngerer auf.
-> ende
:herum
> Du machst einen Bogen um ihn wie um eine Laterne. „Halt“, sagt er, aber leise, als hätte er es nur sagen müssen. Ein Jüngerer läuft euch nach und schreibt eure Namen auf.`,
  },
};
/* ===== Einsatz „Vierte Etage“, Berlin-Treptow, 30. Juni 1934 =====
   Belegt: Am 30. Juni 1934 ließ Hitler die Führung der SA verhaften und ermorden. In Berlin leiteten Göring, Himmler und Heydrich die Aktion, Greifkommandos der SS, des SD, der Gestapo und der Landespolizei fuhren mit Listen durch die Stadt. Etwa neunzig Tote sind mit Namen bekannt, viele wurden in der Kaserne in Lichterfelde erschossen.
   Vom 21. bis 26. Juni 1933 hatte die SA in Köpenick bis zu 500 Menschen in Sturmlokale verschleppt und gefoltert, mindestens 24 starben. Leichen in Säcken trieben an der Grünauer Fähre an. Für den Juli 1934 war die ganze SA beurlaubt.
   Erfunden: das Haus, die Lauben, Herr Nickel, Frau Zabel und ihr Sohn Fritz, Sturmführer Reichelt, das Wachbuch, die Sperre am Bahnhof und dass Willi auf einer Liste stand.
   Drei Teile der Karte: Straße, Höfe und Lauben (unten), der vierte Stock, der Trockenboden (oben). Oben am Rand steht, wie nah sie sind. Es kommt keiner von selbst auf den Boden, der Willis Stiefel nicht hört. */
const garten_ = (x0, y0, x1, y1, tore) => { const l = [], kante = (quer, fest, a, b, t) => { let v = a; for (const [s, e] of t) { if (s > v) l.push(quer ? [v, fest, s, fest + 12, 26, 'hecke'] : [fest, v, fest + 12, s, 26, 'hecke']); v = e; } if (v < b) l.push(quer ? [v, fest, b, fest + 12, 26, 'hecke'] : [fest, v, fest + 12, b, 26, 'hecke']); }; kante(1, y0, x0, x1, tore.n || []); kante(1, y1 - 12, x0, x1, tore.s || []); kante(0, x0, y0 + 12, y1 - 12, tore.w || []); kante(0, x1 - 12, y0 + 12, y1 - 12, tore.o || []); return l; };
const BAEUME34 = [[210, 2832, 34], [390, 2832, 36], [500, 2832, 33], [664, 2934, 34], [250, 2070, 40], [90, 1980, 32], [510, 2060, 38], [640, 2140, 36], [120, 1790, 34], [480, 1770, 36], [660, 1690, 40], [330, 2440, 48]];
const mensch34 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht, x, y, a, ...o });
EINSAETZE.etage = {
  id: 'etage', name: 'Vierte Etage', ort: 'Berlin-Treptow', wann: '30. Juni 1934, zehn nach fünf am Nachmittag', mond: [.9, .9, 400], tag: 1, sonne: 1, ohne: 2, tarn: 1, scharf: .5, fang: 'gefasst', wurf: { n: 'Steine' }, flucht: 'Gesehen! Weg hier',
  gruppenwort: ['Bei dir:'], laut: 'Die S-Bahn: Man hört dich kaum', zugbahn: { y: 1312, x0: -420, x1: 1180 },
  zonen: [[0, 1280, 760, 3000], [60, 700, 700, 1240], [20, 40, 740, 620]],
  zaehl: { wer: 'held', bis: 8, takt: 15, worte: [
    ['bei Nummer 14', '', ''], ['vor dem Haus', 'held', 'Eine Wagentür schlägt.'], ['im ersten Stock', 'held', 'Sie sind im Haus.'], ['im zweiten Stock', 'held', 'Zweiter Stock. Sie klingeln nicht, sie klopfen.'], ['im dritten Stock', 'willi', 'Das ist bei Schröters. Ein Stockwerk noch.'], ['vor der Tür', 'held', 'Sie sind da.'], ['in der Wohnung', 'willi', 'Jetzt sind sie bei mir drin.'], ['auf dem Trockenboden', 'willi', 'Sie kommen herauf!'], ['überall', '', '']] },
  karte: {
    w: 760, h: 3000, saat: 634, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2800, 760, 2950], [640, 2640, 700, 2800], [0, 1344, 760, 1460]], kohle: [[60, 2400, 22, 9]],
    dielen: [[76, 716, 684, 1224], [36, 56, 724, 604]], stufen: [[540, 1130, 664, 1218], [556, 722, 652, 784], [286, 536, 356, 602], [640, 536, 716, 602]],
    weg: [[338, 1460, 422, 1862], [338, 1918, 422, 2292], [0, 1862, 760, 1918], [0, 2292, 760, 2350]], wiese: [[42, 1492, 326, 1848], [434, 1492, 718, 1848], [42, 1932, 326, 2278], [434, 1932, 718, 2278]],
    beete: [[60, 1620, 118, 1760, 'kohl'], [250, 1500, 316, 1560, 'blumen'], [450, 1690, 600, 1740, 'kohl'], [450, 1510, 590, 1560, 'stangen'], [180, 1950, 310, 1990, 'blumen'], [190, 2150, 312, 2210, 'kohl'], [450, 1950, 540, 2000, 'stangen'], [600, 2190, 700, 2260, 'kohl'], [570, 1950, 700, 1984, 'blumen']],
    laub: BAEUME34.map(([x, y, r], i) => [x, y, r, i]),
    kasten: [
      /* Straße: Häuserzeile mit Nummer 14, 20, 22, dazwischen eine Einfahrt; der Wagen steht vor Nummer 14 */
      [0, 2950, 760, 3000, 60, 'haus'], [0, 2640, 170, 2800, 60, 'haus'], [170, 2640, 420, 2800, 60, 'haus'], [420, 2640, 640, 2800, 60, 'haus'], [700, 2640, 760, 2800, 60, 'haus'], [64, 2788, 104, 2800, 60, 'eingang'], [292, 2788, 332, 2800, 60, 'eingang'], [520, 2788, 560, 2800, 60, 'eingang'], [28, 2862, 134, 2906, 24, 'auto34'], [566, 2812, 592, 2838, 40, 'saeule'],
      /* Zwei Höfe mit Hintertüren, dahinter die Mauer zu den Gärten */
      [0, 2350, 20, 2640, 60, 'haus'], [740, 2350, 760, 2640, 60, 'haus'], [20, 2350, 560, 2366, 30, 'mauer'], [622, 2350, 740, 2366, 30, 'mauer'], [424, 2366, 434, 2470, 30, 'mauer'], [424, 2534, 434, 2640, 30, 'mauer'], [292, 2632, 332, 2640, 60, 'wtuer'], [540, 2632, 580, 2640, 60, 'wtuer'],
      [40, 2560, 90, 2600, 24, 'kiste'], [96, 2566, 140, 2600, 24, 'kiste'], [150, 2430, 220, 2436, 20, 'stange'], [360, 2600, 416, 2632, 24, 'kiste'], [450, 2400, 530, 2440, 30, 'schuppen'], [690, 2430, 738, 2470, 20, 'karren'], [470, 2520, 610, 2528, 40, 'waesche'],
      ...garten_(30, 1480, 338, 1860, { s: [[140, 200]], o: [[1636, 1696]] }), ...garten_(30, 1920, 338, 2290, { n: [[140, 200]], s: [[236, 296]] }), ...garten_(422, 1480, 730, 1860, { w: [[1580, 1640]], s: [[560, 620]] }), ...garten_(422, 1920, 730, 2290, { n: [[560, 620]], s: [[560, 620]] }),
      [60, 1510, 150, 1590, 40, 'laube'], [176, 1722, 300, 1730, 40, 'waesche'], [214, 1580, 262, 1612, 14, 'tisch'], [622, 1506, 712, 1586, 40, 'laube'], [60, 2170, 160, 2256, 40, 'laube'], [440, 2170, 540, 2256, 40, 'laube'], [130, 2050, 178, 2082, 14, 'tisch'], [660, 2020, 706, 2060, 24, 'kiste'],
      ...BAEUME34.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']),
      /* S-Bahn: der Viadukt und der Eingang */
      [0, 1280, 760, 1344, 60, 'hochbahn'], [100, 1332, 150, 1346, 60, 'eingang'], [560, 1360, 640, 1404, 34, 'bude'],
      /* Vierter Stock: links Willis Wohnung mit Küche und Kammer, rechts die Treppe und die Tür von Frau Zabel */
      [60, 700, 700, 716, 60, 'wand'], [60, 700, 76, 1240, 60, 'wand'], [684, 700, 700, 1240, 60, 'wand'], [60, 1224, 130, 1240, 60, 'wand'], [130, 1224, 200, 1240, 11, 'fenster'], [200, 1224, 300, 1240, 60, 'wand'], [300, 1224, 370, 1240, 11, 'fenster'], [370, 1224, 700, 1240, 60, 'wand'],
      [508, 716, 520, 898, 60, 'wand'], [508, 952, 520, 1224, 60, 'wand'], [428, 716, 440, 822, 60, 'wand'], [428, 878, 440, 1048, 60, 'wand'], [428, 1108, 440, 1224, 60, 'wand'], [76, 960, 428, 972, 60, 'wand'], [677, 892, 684, 950, 60, 'wtuer'],
      [80, 976, 134, 1030, 34, 'ofen'], [216, 1086, 312, 1140, 14, 'tisch'], [290, 974, 410, 998, 40, 'schrank'], [80, 730, 124, 860, 18, 'bett'], [300, 718, 416, 744, 40, 'schrank'], [186, 720, 240, 752, 16, 'kiste'],
      /* Trockenboden: links Nummer 20, rechts Nummer 22, dazwischen die Brandmauer mit der eisernen Tür */
      [20, 40, 740, 56, 60, 'wand'], [20, 40, 36, 620, 60, 'wand'], [724, 40, 740, 620, 60, 'wand'], [20, 604, 740, 620, 60, 'wand'], [376, 56, 396, 298, 60, 'mauer'], [376, 298, 396, 350, 60, 'btuer'], [376, 350, 396, 604, 60, 'mauer'],
      [178, 296, 226, 344, 60, 'schlot'], [560, 270, 608, 318, 60, 'schlot'], [40, 470, 140, 600, 44, 'verschlag'], [440, 60, 560, 150, 44, 'verschlag'], [444, 450, 570, 600, 44, 'verschlag'], [300, 60, 350, 90, 24, 'kiste'], [650, 60, 716, 130, 44, 'verschlag'],
      [184, 480, 262, 488, 40, 'waesche'], [64, 404, 170, 412, 40, 'waesche'], [232, 404, 348, 412, 40, 'waesche'], [64, 246, 160, 254, 40, 'waesche'], [250, 236, 350, 244, 40, 'waesche'], [130, 160, 250, 168, 40, 'waesche'], [470, 214, 600, 222, 40, 'waesche'], [640, 380, 716, 388, 40, 'waesche'],
    ],
  },
  held: { x: 716, y: 2888, a: 3.14, tracht: 'held34' },
  lampen: [[165, 1214, 44, .55, 300], [335, 1214, 44, .55, 300], [600, 830, 40, .4, 260], [250, 780, 34, .4, 260], [110, 200, 50, .5, 230], [280, 330, 50, .45, 230], [660, 200, 50, .5, 230], [500, 380, 50, .5, 250]],
  winden: [[380, 1312, 900, 15, 8, 'bahn']],
  gruppen: { willi: [{ id: 'willi', tracht: 'willi34h', laut: 11, weit: 190, stumm: 'vier_socken', ton: 'aufschlag', ruft: ['Die Stiefel. Ich kann nicht leiser.', 'Verdammte Nägel.', 'Ich tret ja schon auf Zehen.'] }] },
  trupps: {
    wagen: [mensch34('schwarz34', 148, 2882, 3.0), { ...mensch34('gefang34', 84, 2812, 1.57), fix: 0, geht: 1, pfad: [[84, 2826, 3], [92, 2852, 1.4]] }, { ...mensch34('schwarz34', 62, 2812, 1.57), fix: 0, pfad: [[60, 2830, 4], [20, 2852, 99]] }, { ...mensch34('ledermantel', 108, 2812, 1.57), fix: 0, pfad: [[118, 2830, 4], [150, 2850, 99]] }],
    wart: [mensch34('nickel34', 262, 2818, 1.4)],
    hof: [mensch34('kind34', 120, 2500, .4, { deckt: 1, klein: 1 }), mensch34('kind34', 170, 2520, 2.8, { deckt: 1, klein: 1 }), mensch34('kind34', 140, 2470, 1.3, { deckt: 1, klein: 1 })],
    willi0: [mensch34('willi34', 264, 1066, 1.57)], zabel0: [mensch34('zabel34', 660, 921, 3.14)],
    greifer: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 580, y: 1196, a: -1.57, merk: .9, pfad: [[580, 1000, 0], [470, 926, 0], [380, 1078, 2], [260, 1020, 9]] }, { waffe: 'knueppel', tracht: 'ledermantel', x: 620, y: 1206, a: -1.57, merk: .9, pfad: [[620, 1010, 0], [476, 920, 0], [380, 850, 2], [220, 820, 9]] }],
    boden: [{ waffe: 'laterne', licht: 1, tracht: 'schwarz34', x: 322, y: 590, a: -1.57, pfad: [[320, 510, .6], [210, 440, 1], [200, 370, 1.4], [60, 340, 1.4], [200, 210, 1.4], [90, 100, 2], [290, 120, 2], [350, 324, 30]] }, { waffe: 'laterne', licht: 1, tracht: 'ledermantel', x: 300, y: 594, a: -1.57, pfad: [[300, 500, 1.6], [200, 440, .6], [350, 370, 2], [350, 324, 40]] }],
    nach: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 416, y: 324, a: 0, merk: .5, pfad: [[500, 340, .6], [620, 344, .4], [678, 570, 20]] }, { waffe: 'laterne', licht: 1, tracht: 'ledermantel', x: 420, y: 340, a: 0, merk: .5, pfad: [[480, 400, 1], [620, 420, 1], [650, 500, 20]] }],
    hof2: [mensch34('laubnerin34', 520, 2560, -1.5, { deckt: 1 }), mensch34('kind34', 660, 2560, 2.4, { deckt: 1, klein: 1 }), mensch34('kind34', 690, 2520, 2.8, { deckt: 1, klein: 1 })],
    streife: [{ waffe: 'enfield', tracht: 'schwarz34', x: 380, y: 1640, a: 1.57, rund: 1, pfad: [[372, 2250, 2.4], [372, 1500, 2.4]] }, { waffe: 'enfield', tracht: 'schwarz34', x: 690, y: 1890, a: 3.14, rund: 1, pfad: [[60, 1890, 2.6], [690, 1890, 2.6]] }],
    lauben: [mensch34('laubner34', 238, 1562, 1.57, { deckt: 1, id: 'laubner', seh: 900 }), mensch34('laubnerin34', 196, 1598, 0, { deckt: 1, id: 'laubnerin', seh: 900 }), mensch34('laubner34', 280, 1604, 3.14, { deckt: 1 }), mensch34('laubner34', 110, 2064, 0, { deckt: 1, id: 'skat' }), mensch34('laubner34', 198, 2066, 3.14, { deckt: 1 }), mensch34('laubnerin34', 152, 2104, -1.57, { deckt: 1 }), mensch34('laubnerin34', 560, 2090, -1.2), mensch34('laubner34', 620, 1770, -2, { id: 'giesser' }), mensch34('kind34', 520, 1620, .5, { klein: 1 }), mensch34('kind34', 550, 1640, 2.5, { klein: 1 })],
    sperre: [mensch34('schwarz34', 344, 1416, 1.57, { id: 'posten', seh: 900 }), mensch34('schwarz34', 418, 1412, 1.57)],
    jagd: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 392, y: 1398, a: 1.57, merk: .97 }, { waffe: 'knueppel', tracht: 'schwarz34', x: 430, y: 1412, a: 1.57, merk: .97 }],
  },
  arbeit: [
    { id: 'ofen', x: 112, y: 1050, r: 34, dauer: 5, takt: 1.2, laut: 0, knopf: 'VERBRENNEN', b: 'heben', wenn: 'merk vier_ofen_' },
    { id: 'buch', x: 214, y: 776, r: 34, dauer: 2.2, takt: .8, laut: 0, knopf: 'BUCH NEHMEN', b: 'heben', wenn: 'merk vier_auf_' },
    { id: 'hemd', x: 96, y: 118, r: 36, dauer: 2.2, takt: .8, laut: 0, knopf: 'ABNEHMEN', b: 'heben', wenn: 'nicht vier_hemd' }, { id: 'hemd2', x: 238, y: 1752, r: 40, dauer: 2.2, takt: .8, laut: 0, knopf: 'ABNEHMEN', b: 'heben', wenn: 'nicht vier_hemd' },
    { id: 'tuer', x: 352, y: 324, r: 30, dauer: 1.4, takt: .7, laut: 40, knopf: 'AUFSCHLIESSEN', b: 'heben', wenn: 'merk vier_key' }, { id: 'brich', x: 352, y: 324, r: 30, dauer: 7, takt: 1, laut: 200, knopf: 'AUFBRECHEN', b: 'heben', wenn: 'merk vier_brich' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Zu Willi. Nummer 20, vierter Stock', 'ende 312,2812 vor Nummer 20', 'rein wagen', 'rein wart', 'rein hof', 'tipp gehen'] },
    { id: 'l1', wann: ['seit los 2'], tu: ['sag held Der Wagen steht erst bei Nummer 14. Sie holen Reichelt. Im Schlafanzug.'] }, { id: 'uhr', wann: ['seit los 9'], tu: ['zaehl an', 'tipp uhr'] },
    { id: 'wart', wann: ['nah 290 2822 58', 'nicht vier_hinten_', 'nicht vier_rein'], tu: ['blatt wart'] }, { id: 'hinten', wann: ['merk vier_hinten_'], tu: ['ziel Durch die Einfahrt in den Hof, zur Hintertür', 'ende 312,2620 zur Hintertür'] }, { id: 'hintertuer', wann: ['nah 312 2616 32', 'nicht vier_rein'], tu: ['merk vier_rein', 'sag held Die Hintertür ist nur angelehnt.'] },
    { id: 'krause', wann: ['merk vier_krause_'], tu: ['zaehl +1'] },
    { id: 'spaet', wann: ['zahl 5', 'nicht vier_rein'], tu: ['aus gefasst'] },
    { id: 'drin', wann: ['merk vier_rein'], tu: ['setz 600 1150', 'mond .5', 'fort hof', 'fort wart', 'fort wagen', 'rein willi0', 'punkt', 'ziel Links, in die Küche', 'ende 264,1100 in der Küche'] },
    { id: 'willi', wann: ['nah 290 1066 82', 'merk vier_rein'], tu: ['blatt willi'] },
    { id: 'auf', wann: ['merk vier_auf_'], tu: ['fort willi0', 'kommt willi 264 1062', 'punkt', 'tipp haus', 'ende 640,921 ins Treppenhaus'] }, { id: 'ofen1', wann: ['merk vier_ofen_'], tu: ['ziel Die Uniform in den Ofen, dann ins Treppenhaus'] }, { id: 'ofen2', wann: ['merk vier_liegen_'], tu: ['ziel Ins Treppenhaus'] },
    { id: 'buch1', wann: ['seit auf 1.6'], tu: ['sag willi Das Wachbuch! In der Kammer, in der Kiste. Da steht alles drin vom Juni 33.', 'tipp buch'] },
    { id: 'verbrannt', wann: ['getan ofen'], tu: ['merk vier_asche_', 'sag willi Am heißesten Tag des Jahres. Das sieht doch jeder, dass bei mir der Schornstein raucht.', 'ziel Ins Treppenhaus'] },
    { id: 'buch2', wann: ['getan buch'], tu: ['merk vier_buch', 'sag held Das Heft ist schwer. Schwarzes Wachstuch, und innen lauter Uhrzeiten.'] },
    { id: 'gang', wann: ['merk vier_auf_', 'nah 540 924 26'], tu: ['rein zabel0'] }, { id: 'zabel', wann: ['merk vier_auf_', 'nah 610 924 60', 'gefolgenah 610 924 150'], tu: ['blatt zabel'] },
    { id: 'wahr', wann: ['merk zabel_wahr'], tu: ['zaehl +1'] }, { id: 'hoch', wann: ['merk vier_hoch_'], tu: ['ziel Hinauf auf den Trockenboden', 'ende 604,752 zur Bodentreppe'] },
    { id: 'fuenf', wann: ['zahl 5', 'merk vier_zabel_'], tu: ['zaehl halt 13', 'sag willi Die klopfen bei der Zabel! Nicht bei mir!'] },
    { id: 'greif', wann: ['zahl 5', 'merk vier_rein', 'nicht vier_oben_'], tu: ['rein greifer'] },
    { id: 'sechs', wann: ['zahl 6', 'merk vier_asche_'], tu: ['zaehl halt 16', 'sag held Sie suchen die Uniform. Sollen sie suchen.'] },
    { id: 'boden', wann: ['merk vier_hoch_', 'nah 604 752 32'], tu: ['merk vier_oben_', 'fort zabel0', 'setz 320 570', 'mond .34', 'punkt', 'ziel Zur eisernen Tür, hinüber ins Nebenhaus', 'ende 352,324 zur eisernen Tür', 'tipp boden'] },
    { id: 'waesche', wann: ['seit boden 1.5'], tu: ['sag held Wäsche. Hinten links hängt etwas, das ihm passen könnte.'] },
    { id: 'hemd', wann: ['getan hemd'], tu: ['merk vier_hemd', 'tracht willi willi34z', 'sag willi Die Hose ist von Schröter. Der ist einen Kopf kleiner als ich.'] },
    { id: 'sieben', wann: ['zahl 7', 'merk vier_oben_', 'nicht vier_drueben_'], tu: ['rein boden', 'tipp suche'] },
    { id: 'tuerauf', wann: ['getan tuer'], tu: ['merk vier_drueben_', 'setz 424 324', 'punkt', 'zaehl aus', 'sag willi Abschließen. Von dieser Seite.', 'ziel Zur Treppe von Nummer 22', 'ende 678,560 zur Treppe'] },
    { id: 'tuerbrich', wann: ['getan brich'], tu: ['merk vier_drueben_', 'merk vier_offen_', 'setz 424 324', 'zaehl aus', 'sag willi Das haben sie bis Köpenick gehört!', 'ziel Schnell! Zur Treppe von Nummer 22', 'ende 678,560 zur Treppe'] }, { id: 'nach', wann: ['seit tuerbrich 3', 'nicht vier_hof_'], tu: ['rein nach'] },
    { id: 'unten', wann: ['merk vier_drueben_', 'nah 678 566 30'], tu: ['merk vier_hof_', 'setz 560 2600', 'mond .9', 'frieden nach', 'frieden boden', 'rein hof2', 'rein streife', 'rein lauben', 'rein sperre', 'punkt', 'ziel Durch die Gärten zur S-Bahn', 'ende 380,1440 zur S-Bahn'] },
    { id: 'zivil', wann: ['merk vier_hemd', 'merk vier_hof_'], tu: ['frieden streife', 'tipp zivil'] }, { id: 'nackt', wann: ['seit unten 1.4', 'nicht vier_hemd'], tu: ['sag willi So kann ich nicht auf die Straße. Unterhemd und Stiefelhose, das riecht jeder.', 'ziel Hose und Hemd von einer Leine in den Gärten', 'ende 238,1752 zur Leine', 'tipp leine'] },
    { id: 'hemd2', wann: ['getan hemd2'], tu: ['merk vier_hemd', 'tracht willi willi34z', 'ziel Zur S-Bahn', 'ende 380,1440 zur S-Bahn', 'sag laubnerin Erich! Da nimmt einer deine Hose!'] }, { id: 'hemd3', wann: ['seit hemd2 2.6'], tu: ['sag laubner Lass ihn. Ich hab die Stiefel gesehen.'] },
    { id: 'skat', wann: ['merk vier_hof_', 'nah 160 2080 210'], tu: ['sag skat Seit Mittag fahren lauter schwarze Wagen durch die Stadt. Achtzehn, zwanzig, weg.'] }, { id: 'giess', wann: ['merk vier_hof_', 'nah 600 1780 200'], tu: ['sag giesser Räumen se bei den Braunen auf? Wird aber ooch Zeit.'] }, { id: 'kaffee', wann: ['merk vier_hemd', 'nah 238 1600 190'], tu: ['sag laubner Setzt euch doch! Ist ja noch Kaffee da.'] },
    { id: 'mauer', wann: ['merk vier_hof_', 'oben 2330'], tu: ['punkt'] },
    { id: 'halt', wann: ['merk vier_hof_', 'nicht vier_hemd', 'nah 380 1470 70'], tu: ['sag held So kommt er da nicht vorbei. Erst eine Hose.'], oft: 9 },
    { id: 'kontrolle', wann: ['merk vier_hemd', 'nah 380 1436 56', 'gefolgenah 380 1440 130'], tu: ['blatt kontrolle'] },
    { id: 'durch', wann: ['merk vier_name'], tu: ['ziel Langsam. Zum Eingang', 'ende 125,1362 zum Eingang', 'sag willi Hinten sehen sie uns nach. Sehen sie uns nach?'] }, { id: 'renn', wann: ['merk vier_renn'], tu: ['fort sperre', 'rein jagd', 'ziel LAUF! Der Zug steht oben', 'ende 125,1362 zum Eingang', 'sag willi Hannes!'] },
    { id: 'zug', wann: ['merk vier_hemd', 'nah 125 1366 34', 'gefolgenah 125 1366 90'], tu: ['aus bahn'] },
    { id: 'weg', wann: ['fort willi'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du. Hier rennt heute sonst keiner.', 'W A S D: gehen. Mit Umschalt rennst du. Hier rennt heute sonst keiner.'], uhr: ['Rechts oben steht, wie weit sie sind. Sie gehen eine Liste durch, Haus für Haus, Stock für Stock.', 'Rechts oben steht, wie weit sie sind. Sie gehen eine Liste durch, Haus für Haus, Stock für Stock.'],
    haus: ['Willi geht in deiner Spur. Wo du etwas tun kannst, erscheint ein Knopf.', 'Willi geht in deiner Spur. Wo du etwas tun kannst, drückst du E.'], buch: ['Das Buch liegt in der Kammer nebenan. Es kostet ein paar Sekunden. Ob es das wert ist, weißt du nicht.', 'Das Buch liegt in der Kammer nebenan. Es kostet ein paar Sekunden. Ob es das wert ist, weißt du nicht.'],
    boden: ['Hinter den Laken sieht dich keiner. Aber Dielen knarren, wenn man rennt.', 'Hinter den Laken sieht dich keiner. Aber Dielen knarren, wenn man rennt.'], suche: ['Zwei Lampen. Immer ein Laken zwischen dir und ihnen lassen. Ein Steinchen in die andere Ecke hilft.', 'Zwei Lampen. Immer ein Laken zwischen dir und ihnen lassen. Ein Steinchen in die andere Ecke hilft.'],
    zivil: ['Zwei Männer im Hemd an einem heißen Sonnabend. Geh einfach. Nicht rennen.', 'Zwei Männer im Hemd an einem heißen Sonnabend. Geh einfach. Nicht rennen.'], leine: ['Zwei Mann gehen Streife. Die Hecken sind hoch genug, wenn du dich duckst (HINLEGEN).', 'Zwei Mann gehen Streife. Die Hecken sind hoch genug, wenn du dich hinlegst (Leertaste).'], kohle: ['Kohlen, zum Werfen.', 'Kohlen, zum Werfen.'],
  },
  ausgaenge: ['bahn', 'gefasst'],
  tafel: { gefasst: ['Sie haben ihn', '„Krause, Wilhelm? Mitkommen.“ Er dreht sich auf der Treppe noch einmal um.'] },
  ende: { y: 2812, t: 'vor Nummer 20' },
  bericht(S, w, aus) { if (aus !== 'bahn') { delete w.zabel_wahr; delete w.name_zabel; delete w.vier_buch; } },
  rufen: { horch: ['Da ist doch wer.', 'Ruhe mal.', 'Was war das?'], alarm: ['Da sind sie!', 'Stehen bleiben! Krause!', 'Halt!'], verloren: ['Weg.', 'Die sind nicht weit.'] },
  rufe: { alarm: ['held: Los! Los!', 'willi: Hannes!'], entkommen: ['willi: Ich hab immer gedacht, ich bin der, der klopft.'] },
  szenen: {
    wart: `
@ strasse | nickel34 l nah +brief | auto 78 70 s80 | du r hemd barhaupt
> Vor Nummer 20 sitzt Herr Nickel auf einem Küchenstuhl in der Sonne, im Unterhemd, ein Schulheft auf den Knien. Er ist der Blockwart. Er schreibt auf, wer ins Haus geht und wann er wieder herauskommt.
nickel34: Siebzehn Uhr zwölf. Zu wem, bitte?
> Neben der Tür hängen die Klingelschilder. Vierter Stock: links Krause, rechts Zabel.
?? Was er aufschreibt, liest heute noch jemand. Was sagst du ihm?
? „Zu Krause.“ {vier_rein, vier_krause_} -> krause
? „Zu Frau Zabel. Ich bringe ihr etwas.“ {vier_rein, vier_zabel_} -> zabel
? Nichts. Du nimmst den Weg über den Hof. {vier_hinten_} -> hinten
:krause
nickel34: Vierter links. Der ist ja beliebt heute. Nach dem haben die Herren vorhin auch schon gefragt.
> Er unterstreicht den Namen. Dann hebt er die Hand und winkt dem Wagen vor Nummer 14, freundlich, als hätte er einen freien Tisch gefunden.
-> ende
:zabel
nickel34: Die kriegt doch nie Besuch.
> Er schreibt es auf, mit Uhrzeit, und ruft ins Treppenhaus: „Zabel! Besuch!“ Der Name steht jetzt in seinem Heft. Daran hast du nicht gedacht.
-> ende
:hinten
nickel34: Siebzehn Uhr zwölf. Niemand.
> Er schreibt es trotzdem auf.`,
    willi: `
@ kueche +tisch | willi l nah sa barhaupt +flasche froh | du r nah hemd barhaupt
> Willi sitzt am Küchentisch, in Uniform bis auf die Mütze, vor sich ein Bier und einen Prospekt von Rügen. Das Fenster steht offen.
willi (froh): Hannes! Weißt du es schon? Ab morgen hat die ganze SA Urlaub. Vier Wochen! Befehl vom Stabschef.
held (ernst): Deinen Stabschef haben sie heute früh verhaftet. Und unten holen sie gerade Reichelt, im Schlafanzug.
{wenn blatt_willi}willi: Du warst das am Telefon! Ich hab gedacht, da will mich einer auf den Arm nehmen.
> Er lacht, weil es ein Witz sein muss. Dann sieht er dein Gesicht.
willi (angst): Ich hab doch nichts gemacht.
> Er denkt nach. Es dauert eine Weile.
willi: Denen jedenfalls nicht.
?? In dem braunen Hemd kommt er keine zehn Schritte weit. Was wird aus der Uniform?
? In den Ofen. Dann suchen sie in der Wohnung erst einmal nach ihr. {vier_ofen_, vier_auf_} -> ofen
? Liegen lassen, wo sie hinfällt. Das spart Zeit. {vier_liegen_, vier_auf_} -> liegen
:ofen
> Er zieht alles aus, was braun ist, und legt es dir über den Arm, gefaltet, wie er es gelernt hat. Dann steht er da in Unterhemd und Stiefelhose.
-> anzug
:liegen
> Er lässt das Hemd auf den Boden fallen und sieht es an, als könnte es noch etwas sagen. Dann steht er da in Unterhemd und Stiefelhose.
-> anzug
:anzug
held: Hast du einen Anzug?
willi: Im Leihhaus. Seit Mai. Hier ist der Zettel.
> Er zeigt ihn dir, als müsstest du es prüfen: ein Anzug, grau, vier Mark fünfzig. Dann steckt er ihn sorgfältig in die Hosentasche.
willi: Raus geht es nur oben rum. Über den Trockenboden ins Nebenhaus. Den Schlüssel hat die Zabel, gegenüber.
held: Dann klingeln wir.
willi (angst): Bei der kann ich nicht klingeln.`,
    zabel: `
@ treppe | zabel34 l nah ernst +schluessel | willi mr hemd barhaupt angst | du r hemd barhaupt
> Die Tür gegenüber ist schon offen. Frau Zabel steht darin, in Schwarz, trotz der Hitze. Sie sieht Willi an, das Unterhemd, die Stiefelhose. Sie ist nicht überrascht.
{wenn vier_zabel_}zabel34: Herr Nickel ruft durchs ganze Haus, ich hätte Besuch. Ich bekomme sonst keinen.
zabel34: Vier sind es. Voriges Jahr im Juni waren es sechs. Da haben sie bei mir geklingelt.
> Willi sieht auf seine Stiefel. In ihrer Hand hat sie den Bodenschlüssel, den großen, mit dem Holzstück daran.
?? Von unten kommen Schritte. Frau Zabel wartet, aber nicht auf dich. Was tust du?
? „Bitte geben Sie uns den Schlüssel. Sonst bringen sie ihn um.“ {vier_key, vier_hoch_} -> bitte
? Willi ansehen, bis er es selbst sagt. Das kostet Zeit. {vier_key, zabel_wahr, vier_socken, vier_hoch_} -> wahr
? Ohne Schlüssel hinauf. Die Tür bricht auch so. {vier_brich, vier_hoch_} -> brich
:bitte
zabel34: Ja. Das habe ich damals auch gesagt. Genau so.
> Sie hält dir den Schlüssel hin, am ausgestreckten Arm, und lässt ihn los, bevor du ihn richtig hast. Dann schließt sie die Tür und legt die Kette vor.
-> ende
:wahr
willi (traurig): Der Fritz. Das war bei uns im Lokal. Ich hab nicht … ich stand an der Tür, Frau Zabel. Drei Nächte. Er wollte Wasser. Ich hab gesagt, gleich.
zabel34: Auf dem Schein stand Herzschlag.
willi (traurig): Es war kein Herzschlag.
> Es ist still im Treppenhaus, bis auf die Schritte. Dann gibt sie den Schlüssel nicht dir, sondern ihm.
zabel34: Ziehen Sie die Stiefel aus. Ich habe den Boden gestern gewischt.
> Erst auf der Bodentreppe verstehst du sie. Barfuß hört man ihn nicht.
-> ende
:brich
> Du ziehst Willi an ihr vorbei zur Bodentreppe. Sie sagt nichts. Sie macht die Tür auch nicht zu. Du hörst sie hinter euch atmen, einen Absatz lang.`,
    kontrolle: `
@ bahnhof | posten34 l nah ss schirm +brief | wache 40 weit ss schirm | willi 60 hemd barhaupt angst | du r hemd barhaupt
> Vor dem Eingang zur S-Bahn stehen zwei in Schwarz. Der eine hat eine Liste, vier Blatt, mit der Maschine geschrieben. Der andere hat einen Sonnenbrand.
posten34: Moment, die Herren. Wohin?
held: Nach Grünau. Baden.
{wenn vier_socken}> Er sieht auf Willis nackte Füße. Halb Treptow läuft heute barfuß. Das stört ihn nicht.
{wenn vier_socken}-> name
> Er sieht auf Willis Füße. Marschstiefel, frisch gewichst, bei dreißig Grad, und darüber eine Hose, die zu kurz ist.
posten34: Schöne Stiefel. Wo hat er die her?
?? Willi macht den Mund auf und wieder zu. Was sagst du für ihn?
? „Aus dem Leihhaus. Zeig ihm den Zettel.“ {vier_zettel_} -> zettel
? „Vom Militär. Er war Soldat.“ {vier_renn} -> militaer
:zettel
> Er liest den Zettel zweimal. „Hier steht ein Anzug“, sagt er.
held: Eben. Den Anzug hat er dagelassen. Für die Stiefel.
> Der mit dem Sonnenbrand lacht. Der andere überlegt noch, und dann lacht er auch.
-> name
:militaer
posten34: Dann hat er einen Militärpass.
> Willi greift in eine fremde Hosentasche und sucht sehr lange. Der mit der Liste legt sie langsam auf den Boden, damit er beide Hände frei hat.
-> ende
:name
posten34: Und der Herr heißt?
?? Du kannst die Liste verkehrt herum lesen. Drittes Blatt, oben: Krause, Wilhelm. Was sagst du?
{wenn zabel_wahr}? „Fritz Zabel. Mein Schwager.“ {vier_name, name_zabel} -> zabel
? „Schulze. Otto Schulze.“ {vier_name} -> schulze
? Nichts. Willi soll selbst antworten. {vier_renn} -> selbst
:zabel
> Er fährt mit dem Finger alle vier Blatt hinunter, bis ganz nach hinten, zum Z. Fritz Zabel steht nicht darauf. Der stand auf einer anderen Liste, voriges Jahr.
posten34: In Ordnung. Viel Spaß beim Baden, Herr Zabel.
> Willi nickt. Er ist so weiß im Gesicht, dass der mit dem Sonnenbrand ihn fragt, ob er die Hitze nicht verträgt.
-> ende
:schulze
> Er fährt mit dem Finger die Liste hinunter. Einen Schulze hat er, aber der heißt Kurt.
posten34: Schulze. Davon hatte ich heute schon drei. Gehen Sie.
-> ende
:selbst
willi: Krause.
> Er sagt es laut und deutlich, wie er es gelernt hat. Dann hört er sich selbst.`,
  },
};
/* ===== Einsatz „Der Schatten“, Berlin, Juli 1936 =====
   Belegt: Am 16. Juli 1936 brachte die Polizei rund sechshundert Sinti und Roma aus der ganzen Stadt auf ein früheres Rieselfeld in Marzahn, damit Berlin vor den Olympischen Spielen „zigeunerfrei“ sei. Verlassen durften sie den Platz nur mit Erlaubnis der Polizei.
   Kaufhaus Wertheim am Leipziger Platz, der Verkehrsturm und die Baugrube der S-Bahn auf dem Potsdamer Platz, Haus Vaterland mit Rheinterrasse und künstlichem Gewitter, die Saarlandstraße (so hieß die Stresemannstraße von 1935 bis 1947), die Prinz-Albrecht-Straße mit der Gestapo, Europahaus, Hotel Excelsior und sein Tunnel zum Anhalter Bahnhof. Schilder gegen Juden wurden in diesen Wochen abgenommen.
   Erfunden: Nanni, Miss Abbott, der Mann mit dem Eis, der Weg und dass es an diesem Abend auf der Rheinterrasse gewitterte.
   Fünf Teile der Karte, von unten nach oben: Kaufhaus, Straße, Rheinterrasse, Tunnel, Bahnhofshalle. Regeln für die Männer, die einem nachgehen, in 05-spitzel.js. */
const mensch36 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .35, tracht, x, y, a, ...o });
const geher36 = (tracht, pfad, o = {}) => ({ waffe: 'knueppel', fried: 1, tracht, x: pfad[0][0], y: pfad[0][1], a: 0, rund: 1, pfad: pfad.slice(1).concat([pfad[0]]), ...o });
const riege36 = f => [[-13, 0], [13, 4], [-13, 30], [13, 34], [-13, 60], [13, 64], [-13, 90], [13, 94]].map(([u, v], i) => f(i % 3 ? 'turner36' : 'turner36b', 540 + u, 2004 + v));
const SPITZEL36 = { ab: 175, weit: 430, geduld: 5.5, nach: 4, wieder: 170 };
const fenster36 = (x0, x1, y) => [[x0, y, x1, y + 12, 44, 'haus36']];
EINSAETZE.schatten = {
  id: 'schatten', name: 'Der Schatten', ort: 'Berlin, Leipziger Platz', wann: 'Juli 1936, zwanzig vor sieben am Abend', mond: [.8, .8, 400], tag: 1, sonne: 1, ohne: 2, tarn: 1, scharf: .8, fang: 'gefasst', brav: 1, wurf: { nie: 1 }, flucht: 'Er greift zu! Weg hier',
  gruppenwort: ['Neben dir:'], zonen: [[20, 2760, 740, 3400], [0, 1180, 760, 2700], [20, 620, 740, 1120], [20, 470, 740, 590], [20, 20, 740, 440]],
  suche: [[380, 2940], [560, 3060], [330, 3180], [366, 1500], [300, 1690], [440, 2130], [530, 1560], [420, 1030], [150, 1020], [640, 1020], [380, 380], [280, 200], [560, 390]],
  tram: { y: 2400, b: 46, l: 300, v: 150, x0: -260, x1: 1020, takt: [7, 12] },
  karte: {
    w: 760, h: 3440, saat: 636, wellen: [[190, .5], [64, .3], [21, .2]],
    fliesen: [[36, 2776, 724, 3384, '#b3a78d', '#8f8570'], [36, 636, 724, 1104, '#7b5b40', '#6a4c34'], [36, 486, 724, 574, '#9c9688', '#7f7a6d'], [36, 36, 724, 424, '#8d8778', '#777163']],
    gehweg: [[0, 2520, 760, 2640], [130, 1430, 250, 2140], [480, 1330, 600, 2140], [250, 1330, 480, 1430], [600, 1330, 760, 1480]], asphalt: [[0, 2140, 760, 2520], [250, 1430, 480, 2140], [0, 1430, 130, 1480], [0, 1800, 130, 1880]], schienen: [[2400, 0, 760]],
    teppich: [[336, 2790, 424, 3370, '#6e2f27'], [60, 700, 124, 1080, '#39494a']], stufen: [[60, 652, 124, 700], [636, 1072, 700, 1104]],
    laub: [[150, 1980, 26, 0], [150, 1580, 28, 1], [580, 1560, 28, 2], [300, 1362, 30, 1], [440, 1362, 28, 2]],
    kasten: [
      /* Kaufhaus: vorn Regale, in der Mitte der Lichthof mit dem Brunnen, links Hüte, rechts der Fahrstuhl */
      [20, 2752, 340, 2776, 60, 'wand'], [340, 2752, 420, 2766, 60, 'gtuer'], [420, 2752, 740, 2776, 60, 'wand'], [20, 2776, 36, 3400, 60, 'wand'], [724, 2776, 740, 3010, 60, 'wand'], [690, 3010, 740, 3090, 60, 'lift'], [724, 3090, 740, 3400, 60, 'wand'], [36, 3384, 340, 3400, 60, 'wand'], [340, 3388, 420, 3400, 60, 'gtuer'], [420, 3384, 724, 3400, 60, 'wand'],
      [90, 3292, 290, 3318, 40, 'regal'], [474, 3292, 660, 3318, 14, 'theke'], [90, 3204, 290, 3230, 40, 'regal'], [470, 3204, 670, 3230, 40, 'regal'], [36, 3096, 44, 3150, 30, 'spiegel'], [110, 3104, 240, 3130, 14, 'theke'],
      [262, 3134, 286, 3158, 60, 'saeule36'], [474, 3134, 498, 3158, 60, 'saeule36'], [262, 2944, 286, 2968, 60, 'saeule36'], [474, 2944, 498, 2968, 60, 'saeule36'], [320, 2996, 440, 3104, 16, 'springbrunnen'], [118, 2990, 230, 3026, 14, 'theke'],
      [80, 2890, 300, 2916, 40, 'regal'], [460, 2890, 690, 2916, 40, 'regal'], [80, 2824, 240, 2850, 14, 'theke'], [520, 2824, 690, 2850, 14, 'theke'],
      /* Straße: unten das Kaufhaus, dann der Platz mit Verkehrsturm, Straßenbahn und Baugrube, dann die Saarlandstraße */
      [0, 2640, 760, 2752, 60, 'kaufhaus'], [340, 2632, 420, 2644, 60, 'gtuer'], [600, 2632, 660, 2644, 60, 'gtuer'], ...[60, 180, 480, 700].map(x => [x - 5, 2556, x + 5, 2566, 40, 'mast36']), [270, 2540, 300, 2570, 40, 'saeule'], [520, 2570, 580, 2584, 14, 'bank36'],
      [346, 2246, 414, 2314, 50, 'turm36'], [470, 2180, 670, 2192, 36, 'bauzaun'], [470, 2192, 482, 2340, 36, 'bauzaun'], [658, 2192, 670, 2340, 36, 'bauzaun'], [470, 2340, 670, 2352, 36, 'bauzaun'], [500, 2214, 560, 2300, 24, 'kiste'], [584, 2220, 636, 2320, 30, 'schuppen'],
      [150, 2200, 204, 2346, 40, 'bus36'], [60, 2220, 104, 2318, 22, 'auto36'], [250, 2452, 344, 2496, 22, 'auto36'], [560, 2450, 660, 2496, 22, 'auto36'],
      [600, 1740, 760, 2136, 60, 'vaterland'], [636, 2128, 700, 2142, 60, 'gtuer'], [594, 1770, 604, 1830, 60, 'gtuer'], [0, 1880, 130, 2140, 60, 'haus36'], [0, 1480, 130, 1800, 60, 'europa36'], [600, 1480, 760, 1740, 60, 'haus36'], [0, 1180, 250, 1430, 60, 'hotel36'], [90, 1422, 150, 1434, 60, 'gtuer'], [420, 1180, 760, 1330, 60, 'portal36'], [250, 1180, 420, 1330, 60, 'haus36'],
      ...[2060, 1900, 1720, 1540].flatMap(y => [[238, y - 5, 248, y + 5, 40, 'mast36'], [482, y + 45, 492, y + 55, 40, 'mast36']]), [140, 1660, 166, 1686, 40, 'saeule'], [562, 1900, 590, 1928, 40, 'saeule'], [262, 1960, 304, 2060, 22, 'auto36'], [262, 1740, 304, 1836, 22, 'auto36'], [412, 1590, 456, 1690, 22, 'auto36'], [620, 1370, 680, 1440, 14, 'bank36'], [230, 1436, 244, 1450, 40, 'latern36'], [486, 1440, 500, 1454, 40, 'latern36'],
      /* Rheinterrasse: hinten das Bild mit dem Rhein, davor Tische, links die Treppe zum Seitenausgang */
      [20, 620, 740, 636, 60, 'wand'], [20, 636, 36, 1120, 60, 'wand'], [724, 636, 740, 1120, 60, 'wand'], [36, 1104, 636, 1120, 60, 'wand'], [636, 1108, 700, 1120, 60, 'gtuer'], [700, 1104, 724, 1120, 60, 'wand'], [140, 636, 724, 730, 30, 'rhein'], [300, 748, 460, 800, 10, 'podium'],
      ...[[200, 850], [310, 880], [430, 860], [560, 830], [660, 880], [190, 970], [330, 990], [470, 960], [590, 970], [200, 1070], [380, 1080], [520, 1070]].map(([x, y]) => [x - 19, y - 19, x + 19, y + 19, 14, 'gtisch']), [262, 910, 286, 934, 60, 'saeule36'], [524, 900, 548, 924, 60, 'saeule36'], [120, 760, 132, 900, 34, 'gelaender'],
      /* Tunnel unter der Saarlandstraße mit fünf Läden */
      [20, 470, 740, 486, 60, 'wand'], [20, 486, 36, 590, 60, 'wand'], [724, 486, 740, 590, 60, 'wand'], [36, 574, 724, 590, 60, 'wand'], [36, 486, 724, 516, 30, 'laden36'],
      /* Bahnhofshalle: hinten der Zug, davor die Sperre */
      [20, 20, 740, 36, 60, 'wand'], [20, 36, 36, 440, 60, 'wand'], [724, 36, 740, 440, 60, 'wand'], [36, 424, 80, 440, 60, 'wand'], [80, 428, 150, 440, 60, 'gtuer'], [150, 424, 340, 440, 60, 'wand'], [340, 428, 420, 440, 60, 'gtuer'], [420, 424, 724, 440, 60, 'wand'],
      [40, 48, 720, 98, 44, 'dzug36'], [36, 126, 444, 138, 18, 'sperre36'], [500, 126, 724, 138, 18, 'sperre36'], [230, 250, 256, 276, 60, 'saeule36'], [500, 250, 526, 276, 60, 'saeule36'], [600, 330, 724, 372, 40, 'schalter36'], [100, 210, 170, 230, 14, 'bank36'], [330, 300, 392, 326, 24, 'kiste'], [40, 300, 90, 370, 40, 'bude'],
    ],
  },
  held: { x: 380, y: 3336, a: -1.57, tracht: 'held36' },
  lampen: [[160, 860, 50, .5, 300], [420, 900, 50, .5, 320], [640, 1000, 50, .5, 300], [260, 1040, 50, .45, 260], [110, 536, 44, .5, 170], [380, 536, 44, .5, 170], [650, 536, 44, .5, 170]],
  winden: [],
  gruppen: { nanni: [{ id: 'nanni', tracht: 'nanni36', klein: 1, v0: 100 }] },
  trupps: {
    jagd1: [{ waffe: 'knueppel', tracht: 'herr36', x: 380, y: 2800, a: 1.57, merk: .98 }, { waffe: 'knueppel', tracht: 'herr36b', x: 620, y: 3040, a: 3, merk: .98 }], jagd2: [{ waffe: 'knueppel', tracht: 'ledermantel', x: 150, y: 1846, a: 0, merk: .98 }, { waffe: 'knueppel', tracht: 'herr36', x: 40, y: 1450, a: 0, merk: .98 }, { waffe: 'knueppel', tracht: 'schupo', x: 420, y: 2300, a: 1.57, merk: .98 }], jagd4: [{ waffe: 'knueppel', tracht: 'schupo', x: 300, y: 180, a: 1.57, merk: .98 }, { waffe: 'knueppel', tracht: 'schupo', x: 650, y: 200, a: 1.57, merk: .98 }],
    laden: [
      mensch36('verk36', 566, 3334, -1.57, { id: 'verk' }), mensch36('dame36', 530, 3276, 1.5), mensch36('verk36', 170, 3144, -1.57), mensch36('dame36b', 216, 3090, 1.57),
      mensch36('dame36', 132, 2972, 1.4, { deckt: 1, klein: 1 }), mensch36('dame36c', 164, 2968, 1.6, { deckt: 1 }), mensch36('dame36b', 200, 2972, 1.7, { deckt: 1 }), mensch36('frau19', 140, 3044, -1.4, { deckt: 1 }), mensch36('dame36', 186, 3046, -1.6, { deckt: 1 }), mensch36('dame36c', 222, 3040, -1.8, { deckt: 1 }), mensch36('kind36', 246, 3008, 3, { deckt: 1, klein: 1 }),
      mensch36('kind36', 452, 3070, 3.1, { klein: 1 }), mensch36('herr36b', 470, 3044, 3.1), mensch36('verk36', 600, 2812, 1.57), mensch36('dame36c', 570, 2866, -1.5), mensch36('verk36', 150, 2812, 1.57), mensch36('herr36', 200, 2866, -1.6),
      geher36('dame36b', [[330, 3180, 1], [330, 2940, 2], [310, 2930, 1]]), geher36('herr36', [[560, 3180, 2], [560, 2960, 3], [440, 2936, 1], [452, 3170, 1]]), geher36('dame36', [[60, 2870, 2], [330, 2872, 1], [330, 2800, 3]]),
    ],
    eis: [{ waffe: 'knueppel', fried: 1, id: 'eis', tracht: 'eis36', x: 380, y: 3376, a: -1.57, seh: 900, spitzel: { name: 'Der mit dem Eis', ...SPITZEL36, eng: [[664, 3050, 130, 62], [70, 3130, 90, 240]] } }],
    platz: [
      mensch36('schupo', 380, 2326, 1.57, { id: 'schupo' }), mensch36('buerger', 322, 2556, 3, { id: 'schild' }), mensch36('stroh36', 104, 2590, 0, { deckt: 1 }), mensch36('dame36b', 132, 2576, 3, { deckt: 1 }), mensch36('stroh36', 128, 2606, -2, { deckt: 1, id: 'gast' }), mensch36('kind36', 96, 2616, .4, { deckt: 1, klein: 1 }),
      geher36('herr36', [[720, 2600, 2], [470, 2604, 1], [40, 2560, 2]]), geher36('dame36c', [[30, 2620, 1], [560, 2612, 3], [730, 2570, 1]]), geher36('herr36b', [[160, 2120, 0], [170, 1900, 3], [160, 1450, 2]]), geher36('dame36', [[210, 1470, 1], [190, 1790, 2], [200, 2110, 1]]), geher36('stroh36', [[570, 1460, 1], [576, 1700, 2], [520, 2110, 1]]), geher36('dame36b', [[520, 1640, 2], [530, 1440, 1], [320, 1390, 3]]),
      mensch36('kind36', 470, 1396, 1, { klein: 1, deckt: 1 }), mensch36('dame36', 446, 1384, .4, { deckt: 1 }), mensch36('herr36', 494, 1372, 2.2, { deckt: 1 }), mensch36('herr36b', 640, 2164, -1, { schwenk: .8 }),
    ],
    zeitung0: [mensch36('zeitung36', 112, 1846, 0, { id: 'zeitung0', schwenk: .1 })], zeitung: [{ waffe: 'knueppel', fried: 1, id: 'zeitung', tracht: 'zeitung36', x: 112, y: 1846, a: 0, seh: 900, spitzel: { name: 'Der mit der Zeitung', ab: 215, weit: 390, geduld: 4.5, nach: 6, wieder: 150 } }],
    zivil: [{ waffe: 'knueppel', fried: 1, id: 'zivil', tracht: 'stroh36', x: 380, y: 414, a: -1.57, seh: 900, spitzel: { name: 'Der vom Portal', ab: 165, weit: 380, geduld: 4.5, nach: 5, wieder: 140 } }],
    riege0: riege36((t, x, y) => mensch36(t, x, y, -1.4, { deckt: 1, schwenk: .6 })), riege: riege36((t, x, y) => ({ waffe: 'knueppel', fried: 1, deckt: 1, geht: 1, tracht: t, x, y, a: -1.57, pfad: [[x, y - 410, 0, 1.45], [x + 14, 1390 + (y - 2004) * .5, 9, 1.45], [582 + (x - 540) * .6, 1342, 0, 1.45]] })),
    posten: [mensch36('ss36', 556, 1350, 1.9, { id: 'posten', schwenk: .5 }), mensch36('kind36', 528, 1372, -.4, { klein: 1 })],
    gaeste: [
      mensch36('kellner36', 380, 822, 1.57, { id: 'kellner' }), geher36('kellner36', [[260, 820, 2], [260, 1030, 2], [430, 1020, 2], [500, 800, 2]]), mensch36('herr36', 176, 846, 0), mensch36('dame36', 224, 846, 3.1), mensch36('dame36b', 286, 880, 0), mensch36('herr36b', 334, 880, 3.1), mensch36('herr36', 536, 830, 0), mensch36('dame36c', 584, 830, 3.1), mensch36('stroh36', 166, 970, 0), mensch36('dame36', 214, 970, 3.1), mensch36('dame36b', 446, 960, 0), mensch36('herr36', 494, 960, 3.1), mensch36('herr36b', 566, 970, 0), mensch36('dame36c', 614, 970, 3.1), mensch36('dame36', 356, 1080, 0), mensch36('kind36', 404, 1080, 3.1, { klein: 1 }),
    ],
    gang: [geher36('dame36b', [[640, 548, 2], [90, 552, 2]]), geher36('herr36', [[120, 536, 3], [690, 538, 2]]), mensch36('dame36', 330, 532, -1.57, { deckt: 1 }), mensch36('herr36b', 362, 530, -1.57, { deckt: 1 }), mensch36('stroh36', 392, 534, -1.4, { deckt: 1 }), mensch36('kind36', 350, 554, -1.5, { deckt: 1, klein: 1 })],
    halle: [
      mensch36('beamter36', 472, 118, 1.57, { id: 'beamter' }), mensch36('abbott36', 566, 170, 2.2, { id: 'abbott', seh: 900, schwenk: .7 }), mensch36('herr36', 150, 300, .4, { deckt: 1 }), mensch36('dame36b', 182, 290, 2.6, { deckt: 1 }), mensch36('kind36', 160, 332, -.6, { deckt: 1, klein: 1 }), mensch36('herr36b', 190, 330, -2, { deckt: 1 }), mensch36('dame36', 170, 262, 1.4, { deckt: 1 }),
      mensch36('stroh36', 420, 236, .6, { deckt: 1 }), mensch36('dame36c', 448, 252, 3, { deckt: 1 }), mensch36('kind36', 426, 270, -.5, { deckt: 1, klein: 1 }), mensch36('herr36', 398, 258, .2, { deckt: 1 }), mensch36('herr36b', 640, 316, 1.57), mensch36('dame36', 676, 312, 1.57), geher36('dame36b', [[60, 170, 2], [330, 170, 2], [330, 390, 1], [200, 400, 1]]), geher36('herr36', [[690, 200, 2], [560, 400, 2], [420, 390, 1]]),
    ],
  },
  arbeit: [{ id: 'spiegel', x: 66, y: 3122, r: 40, dauer: 2, takt: .8, laut: 0, knopf: 'HUT PROBIEREN', b: 'heben', wenn: 'nicht spiegel_' }, { id: 'zaun', x: 440, y: 2360, r: 30, dauer: 1.6, takt: .8, laut: 0, knopf: 'DURCHSCHAUEN', b: 'heben', wenn: 'nicht zaun_' }],
  dinge: [],
  ablauf: [
    /* Kaufhaus */
    { id: 'los', wann: ['zeit .3'], tu: ['kommt nanni 380 3356', 'rein laden', 'ziel Durch das Kaufhaus zum Leipziger Platz', 'ende 380,2786 zum Ausgang', 'tipp gehen'] },
    { id: 'n1', wann: ['seit los 1.6'], tu: ['sag nanni Darf ich was anfassen?'] }, { id: 'n2', wann: ['seit los 4.6'], tu: ['sag held Nur gucken. Und wenn ich stehen bleibe, bleibst du auch stehen.'] },
    { id: 'eis', wann: ['seit los 4'], tu: ['rein eis'] }, { id: 'steh', wann: ['seit los 9'], tu: ['tipp steh'] }, { id: 'gong', wann: ['seit los 17', 'unten 2760'], tu: ['sag verk Die Herrschaften, wir schließen um sieben!'] },
    { id: 'hut', wann: ['unten 2760', 'nah 110 3140 110', 'nicht spiegel_'], tu: ['tipp spiegel'] },
    { id: 'spiegel', wann: ['getan spiegel'], tu: ['merk spiegel_', 'blatt spiegel'] }, { id: 'spiegel2', wann: ['merk gesehen_'], tu: ['zeig eis', 'tipp auge'] },
    { id: 'selbst', wann: ['seit eis 19', 'nicht gesehen_', 'beschattet'], tu: ['zeig eis', 'merk gesehen_', 'sag nanni Der Mann da hinten isst sein Eis gar nicht.'] },
    { id: 'lift1', wann: ['unten 2760', 'nah 640 3050 90'], tu: ['tipp lift'] },
    { id: 'lift', wann: ['nah 664 3050 26', 'schattennah 150', 'nicht lift_'], tu: ['merk lift_', 'blatt lift'] }, { id: 'lift0', wann: ['nah 664 3050 26', 'nicht lift_'], tu: ['merk lift_', 'merk runter_', 'sag nanni Der hat extra eine Uniform an, bloß zum Knöpfedrücken.'] },
    { id: 'lab', wann: ['merk lift_ab_'], tu: ['zeig eis', 'verdacht .25', 'abhaengen', 'merk runter_'] }, { id: 'lmit', wann: ['merk lift_mit_'], tu: ['zeig eis', 'merk runter_'] },
    { id: 'runter', wann: ['merk runter_'], tu: ['setz 630 2600'] }, { id: 'tuer', wann: ['nah 380 2790 24'], tu: ['setz 380 2600'] },
    /* Greift einer zu, sind sofort mehr da, und am Bahnhof wissen sie Bescheid */
    { id: 'jagd1', wann: ['war greift', 'unten 2760'], tu: ['rein jagd1'] }, { id: 'jagd2', wann: ['war greift', 'oben 2700', 'unten 1180'], tu: ['fort zeitung0', 'fort posten', 'rein jagd2', 'merk gejagt_', 'sag held Am Portal wissen sie jetzt Bescheid. Wir müssen anders hinein.', 'ziel Durch den Tunnel im Hotel Excelsior', 'ende 120,1440 zum Hotel Excelsior'] }, { id: 'jagd4', wann: ['war greift', 'oben 440'], tu: ['rein jagd4'] },
    /* Platz */
    { id: 'strasse', wann: ['oben 2700'], tu: ['fort laden', 'rein platz', 'rein zeitung0', 'rein riege0', 'rein posten', 'mond .96', 'punkt', 'ziel Über den Platz zum Anhalter Bahnhof', 'ende 590,1346 zum Bahnhof'] },
    { id: 's1', wann: ['seit strasse 1.5'], tu: ['sag nanni So viele Fahnen. Hat wer Geburtstag?'] }, { id: 's2', wann: ['seit strasse 5'], tu: ['sag held Besuch kommt. Die ganze Welt kommt zu Besuch.'] },
    { id: 'schild', wann: ['oben 2700', 'nah 322 2556 120'], tu: ['sag schild Weisung von oben. Die Schilder gegen die Juden kommen runter, solange die Ausländer da sind. Nachher häng ick se wieder hin.'] }, { id: 'gast', wann: ['oben 2700', 'nah 120 2596 120'], tu: ['sag gast Such friendly people. And so clean!'] },
    { id: 'tram', wann: ['oben 2520', 'unten 2300'], tu: ['tipp tram'] }, { id: 'schupo', wann: ['nah 380 2400 90', 'seit tram 4'], tu: ['sag schupo Bitte nicht auf den Schienen spazieren, mein Herr! Danke sehr!'] }, { id: 'zaun', wann: ['getan zaun'], tu: ['merk zaun_', 'sag nanni Da wohnt keiner. Da ist bloß ein Loch.'] },
    { id: 'fruehweg', wann: ['allein', 'oben 2700', 'unten 2240'], tu: ['merk frueh_'] },
    { id: 'hinweis', wann: ['oben 2150', 'unten 1980'], tu: ['sag held Links kommt die Prinz-Albrecht-Straße. Da sitzt die Gestapo. Lieber auf der rechten Seite gehen.'] },
    { id: 'vater', wann: ['nah 650 2170 100', 'unten 2130'], tu: ['tipp vater', 'sag nanni Da steht, hier gewittert es.'] },
    { id: 'streif', wann: ['merk frueh_', 'oben 1990', 'unten 1780', 'allein', 'nicht rhein_'], tu: ['streif eis 366 1470 366 1580', 'zeig eis', 'sag nanni Da vorn. Der mit dem Eis. Der hat uns überholt.', 'tipp vorbei'] },
    { id: 'zwei', wann: ['nah 150 1846 150', 'oben 2100', 'unten 1600', 'beschattet', 'nicht rhein_'], tu: ['fort zeitung0', 'rein zeitung', 'zeig zeitung', 'merk zwei_', 'sag held Noch einer. Der mit der Zeitung liest sie verkehrt herum.'] },
    { id: 'riege1', wann: ['nah 540 2050 130', 'oben 2180', 'unten 1900'], tu: ['fort riege0', 'rein riege', 'tipp riege'] },
    /* Haus Vaterland */
    { id: 'rhein', wann: ['nah 668 2154 26', 'nicht rhein_'], tu: ['merk rhein_', 'merk drin_', 'rein gaeste', 'mond .6', 'setz 668 1070', 'ziel Zur Treppe auf der anderen Seite', 'ende 92,690 zur Treppe'] },
    { id: 'gew0', wann: ['merk drin_', 'seit rhein 4'], oft: 34, tu: ['merk gewitter36', 'sag kellner Meine Herrschaften, bitte bleiben Sie sitzen: das Gewitter!', 'tipp dunkel'] },
    { id: 'gew1', wann: ['merk drin_', 'seit gew0 2.2'], oft: 34, tu: ['merk finster', 'mond .1', 'lampe 0 aus', 'lampe 1 aus', 'lampe 2 aus', 'lampe 3 aus', 'donner'] }, { id: 'gew2', wann: ['merk drin_', 'seit gew0 4.6'], oft: 34, tu: ['donner'] }, { id: 'gew3', wann: ['merk drin_', 'seit gew0 7.6'], oft: 34, tu: ['donner'] }, { id: 'gew4', wann: ['merk drin_', 'seit gew0 11'], oft: 34, tu: ['donner'] },
    { id: 'gew5', wann: ['merk drin_', 'seit gew0 14'], oft: 34, tu: ['vergiss finster', 'mond .6', 'lampe 0 an', 'lampe 1 an', 'lampe 2 an', 'lampe 3 an'] },
    { id: 'nass', wann: ['merk drin_', 'seit gew0 8.6'], tu: ['sag nanni Man wird ja gar nicht nass.'] },
    { id: 'raus', wann: ['merk drin_', 'nah 92 690 26'], tu: ['vergiss drin_', 'vergiss finster', 'fort gaeste', 'mond .96', 'setz 570 1800', 'ziel Weiter zum Anhalter Bahnhof', 'ende 590,1346 zum Bahnhof'] },
    /* Bahnhof: durch das Portal oder durch den Tunnel */
    { id: 'wahl', wann: ['oben 1640', 'unten 1430'], tu: ['punkt', 'tipp tunnel'] }, { id: 'excel', wann: ['nah 120 1470 90', 'unten 1430'], tu: ['ziel Durch das Portal oder durch den Tunnel im Hotel Excelsior'] },
    { id: 'portal', wann: ['nah 590 1352 34', 'nicht gejagt_'], tu: ['blatt portal'] }, { id: 'portal0', wann: ['nah 590 1352 34', 'merk gejagt_'], tu: ['aus gefasst'] }, { id: 'portal2', wann: ['merk portal_'], tu: ['setz 380 400'] },
    { id: 'gang', wann: ['nah 120 1444 24'], tu: ['rein gang', 'mond .55', 'setz 66 540', 'ziel Unter der Straße hindurch', 'ende 700,540 zum Bahnhof'] }, { id: 'gang1', wann: ['seit gang 2'], tu: ['sag nanni Hier unten kann man ihn im Fenster sehen.'] }, { id: 'gang2', wann: ['nah 700 540 28', 'unten 460'], tu: ['fort gang', 'setz 115 398'] },
    { id: 'halle', wann: ['oben 445'], tu: ['fort platz', 'fort zeitung0', 'fort riege', 'fort riege0', 'fort posten', 'rein halle', 'mond .62', 'punkt', 'ziel Miss Abbott wartet an der Sperre. Bring ihr keinen mit', 'ende 540,196 zu Miss Abbott'] },
    { id: 'zivil', wann: ['merk posten_', 'seit halle 4', 'nicht zwei_'], tu: ['rein zivil', 'zeig zivil', 'sag nanni Der von der Tür ist auch da. Ohne Uniform.'] },
    { id: 'uhr', wann: ['seit halle 2.5'], tu: ['sag abbott …', 'sag held Sie tut, als läse sie den Fahrplan.'] },
    { id: 'gabe', wann: ['allein', 'nah 546 196 62', 'oben 440'], tu: ['blatt sperre'] }, { id: 'zug', wann: ['merk ab_'], tu: ['aus zug'] },
    { id: 'frage', wann: ['beschattet', 'nah 546 196 70', 'oben 440'], tu: ['blatt frage'] }, { id: 'umweg', wann: ['merk umweg_'], tu: ['ziel Häng ihn ab. Dann zu Miss Abbott', 'tipp menge'] }, { id: 'frage2', wann: ['merk umweg_', 'beschattet', 'seit frage 14', 'nah 546 196 70'], tu: ['blatt frage2'] },
    { id: 'weg', wann: ['fort nanni'], tu: ['aus gefasst'] }, { id: 'allein', wann: ['merk nanni_allein36'], tu: ['aus allein'] }, { id: 'mit', wann: ['merk mit_'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Nanni geht in deiner Spur. Wer hier rennt, fällt auf.', 'W A S D: gehen. Nanni geht in deiner Spur. Wer hier rennt (Umschalt), fällt auf.'], steh: ['Bleib einmal stehen. Wer dann auch stehen bleibt, gehört zu dir.', 'Bleib einmal stehen. Wer dann auch stehen bleibt, gehört zu dir.'],
    spiegel: ['Links steht ein Spiegel bei den Hüten. Darin sieht man, wer hinter einem steht.', 'Links steht ein Spiegel bei den Hüten. Darin sieht man, wer hinter einem steht.'], auge: ['Das Auge über ihm ist offen, solange er dich sieht. Regale, Leute und Türen schließen es. Bleibt es lange genug zu, hat er dich verloren.', 'Das Auge über ihm ist offen, solange er dich sieht. Regale, Leute und Türen schließen es. Bleibt es lange genug zu, hat er dich verloren.'],
    lift: ['Der Fahrstuhl fährt bis zum Nebenausgang hinunter.', 'Der Fahrstuhl fährt bis zum Nebenausgang hinunter.'], tram: ['Eine Straßenbahn ist dreißig Meter lang. Was hinter ihr geschieht, sieht vor ihr keiner.', 'Eine Straßenbahn ist dreißig Meter lang. Was hinter ihr geschieht, sieht vor ihr keiner.'],
    vater: ['Haus Vaterland: vorn hinein, an der Seite wieder hinaus. Und dazwischen machen sie Wetter.', 'Haus Vaterland: vorn hinein, an der Seite wieder hinaus. Und dazwischen machen sie Wetter.'], riege: ['Turnerinnen, zwei und zwei. Geh langsam mitten zwischen ihnen mit, dann sieht dich keiner.', 'Turnerinnen, zwei und zwei. Geh mitten zwischen ihnen mit, dann sieht dich keiner.'],
    vorbei: ['Er sucht euch. Geh an der Hauswand vorbei, wenn er in die andere Richtung schaut, oder in einer Gruppe.', 'Er sucht euch. Geh an der Hauswand vorbei, wenn er in die andere Richtung schaut, oder in einer Gruppe.'], dunkel: ['Gleich geht das Licht aus. Dann zur Treppe links oben.', 'Gleich geht das Licht aus. Dann zur Treppe links oben.'],
    tunnel: ['Vor dem Portal steht einer in Schwarz. Links im Hotel Excelsior geht ein Tunnel unter der Straße hindurch bis in den Bahnhof.', 'Vor dem Portal steht einer in Schwarz. Links im Hotel Excelsior geht ein Tunnel unter der Straße hindurch bis in den Bahnhof.'], menge: ['Stell dich mitten in eine Reisegruppe und warte. Er sucht einen, der geht.', 'Stell dich mitten in eine Reisegruppe und warte. Er sucht einen, der geht.'],
  },
  ausgaenge: ['zug', 'allein', 'gefasst'],
  tafel: { gefasst: ['„Kommen Sie mal mit“', 'Eine Hand auf deiner Schulter, eine auf Nannis Koffer. Sie fragen dich nichts. Sie fragen Nanni, wie sie heißt.'] },
  ende: { y: 2786, t: 'zum Ausgang' },
  bericht(S, w, aus) { if (aus === 'gefasst') delete w.nanni_allein36; },
  rufen: { alarm: ['Halt! Sie da!', 'Stehen bleiben!'], verloren: ['Verflucht.', 'Weg.'], horch: ['Moment mal.'] },
  rufe: { einerweg: ['nanni: Der eine ist weg. Der andere nicht.'], abgehaengt: ['nanni: Jetzt ist er weg.', 'nanni: Wieder weg. Der kann das nicht gut.', 'held: Nicht umdrehen. Weitergehen.'], wieder: ['nanni: Er ist wieder da.', 'held: Da ist er wieder.'], dichter: ['held: Langsamer. Er kommt näher.', 'nanni: Er guckt nicht mehr so nett.'], greift: ['held: Lauf, Nanni!'], entkommen: ['nanni: Sein Eis ist runtergefallen.'] },
  szenen: {
    spiegel: `
@ kaufhaus | eismann36 26 weit +eis | nanni36 62 +koffer | du r nah
> Du setzt einen Strohhut auf, der dir nicht steht. Im Spiegel siehst du dich, darunter Nanni, und hinter euch, zwischen den Damenhüten, einen Mann in einem hellen Anzug. Er hält ein Eis in der Hand.
nanni36: Der isst das gar nicht.
> Sie hat recht. Es tropft ihm auf den Schuh, und er merkt es nicht.
{dann eismann36, gesehen_}`,
    lift: `
@ kaufhaus | junge36 l | eismann36 44 nah +eis | nanni36 66 +koffer | du r nah
> Der Fahrstuhl hat ein Gitter aus Messing und einen Jungen in Uniform. Er will gerade schließen, da schiebt sich noch jemand herein: ein Mann in einem hellen Anzug, mit einem Eis in der Hand. Es tropft ihm auf den Schuh, und er merkt es nicht.
nanni36: I am very pleased to meet you.
> Der Mann sieht zu ihr hinunter. Dann lüftet er den Hut. Er sieht aus wie jemand, der sich Geburtstage merkt.
junge36: Erster Stock! Stoffe, Kurzwaren, Handschuhe!
> Das Gitter geht auf. Der Mann tritt einen halben Schritt zur Seite und wartet, dass ihr zuerst aussteigt.
?? Er will hinter euch bleiben. Was tust du?
? „Bitte, nach Ihnen.“ Und du bleibst stehen. {eismann36, gesehen_, lift_ab_} -> nach
? Aussteigen und so tun, als suchtest du Handschuhe. {eismann36, gesehen_, lift_mit_} -> mit
:nach
> Er zögert. Hinter euch warten drei Damen mit Paketen, und die vorderste sagt: „Nun gehen Sie schon, Mann.“ Er geht. Der Junge in Uniform zieht das Gitter zu.
> Durch das Messing seht ihr ihn kleiner werden. Er hebt das Eis ein wenig, als wollte er euch zuprosten.
junge36: Abwärts! Leipziger Platz!
-> ende
:mit
> Ihr geht einmal um den Tisch mit den Handschuhen. Er geht auch einmal um den Tisch. Dann fahrt ihr wieder hinunter, alle drei, und keiner sagt etwas. Nanni zählt die Knöpfe an der Uniform.
junge36: Erdgeschoss! Leipziger Platz!`,
    portal: `
@ bahnhof | posten36 30 > froh +faehnchen | nanni36 58 +koffer | du r nah
> Vor dem Portal verteilt ein junger Mann in Schwarz Fähnchen an die Kinder. In allen Zeitungen steht, man soll zu den Gästen freundlich sein. Er ist es gern. Er geht vor Nanni in die Hocke.
posten36 (froh): Na, kleines Fräulein? Wo soll es denn hingehen?
nanni36: I am very pleased to meet you.
posten36 (froh): England! Mensch! Welcome!
> Er drückt ihr ein Fähnchen in die Hand, das rote, mit dem Haken. Nanni macht einen Knicks, wie Miss Abbott es ihr gezeigt hat. Dann richtet er sich auf und sieht dich an.
posten36: Und Sie gehören dazu?
?? Sie hat gerade Englisch gesprochen. Was bist du für sie?
? „Ich bringe sie nur zu ihrer Tante. An den Zug.“ {faehnchen36, portal_} -> tante
? „Das ist meine Tochter.“ {faehnchen36, portal_, posten_} -> tochter
:tante
posten36 (froh): Dann beeilen Sie sich. Grüßen Sie England von uns!
> Er hält euch die Tür auf.
-> ende
:tochter
> Er sieht Nanni an, dann dich, dann noch einmal Nanni.
posten36: Ihre Tochter spricht aber gut Englisch.
> Er hält euch die Tür auf. Im Glas siehst du, wie er jemandem zunickt.`,
    sperre: `
@ bahnhof | abbott l nah | sperre36 38 weit | nanni36 60 +koffer | du r nah
> Miss Abbott geht in die Knie und rückt Nanni den Hut gerade, als hätte sie das schon hundertmal getan.
abbott: There you are, darling.
> Das ist für den Mann mit der Zange. Er sieht die Fahrkarten an und dann das Mädchen.
sperre36: Und das Fräulein reist nach Basel? So spät noch?
> Miss Abbott übersetzt es ihr, laut und langsam, wie man mit einem Kind spricht, das kein Deutsch kann. Nanni holt Luft.
nanni36: I am very pleased to meet you.
sperre36 (froh): Ganz meinerseits.
> Er knipst zweimal.
{dann ab_}`,
    frage: `
@ bahnhof | leute 40 82 s80 | abbott l | nanni36 60 +koffer | du r nah
> Miss Abbott steht an der Sperre, zwei Fahrkarten in der Hand. Sie sieht euch kommen. Dann sieht sie, wer hinter euch kommt, und liest wieder den Fahrplan.
> Wer jetzt zu ihr geht, dessen Zug fährt nicht weit. In zehn Minuten geht der nach Basel.
?? Nanni sieht zu dir hoch. Was tust du?
? Sie allein gehen lassen und den Mann von ihr wegziehen. {nanni_allein36} -> weg
? Noch einmal mit ihr zurück unter die Leute und ihn abhängen. {umweg_} -> umweg
? Zusammen hingehen. In einem Bahnhof voller Ausländer greift er nicht zu. {mit_} -> mit
:weg
held: Siehst du die Frau mit dem grauen Hut? Du gehst hin und sagst deinen Satz.
nanni36: Und du?
held: Ich rede mit dem Herrn.
> Du drehst dich um und gehst geradewegs auf ihn zu.
-> ende
:umweg
> Du gehst an Miss Abbott vorbei, als wäre sie eine Säule. Sie blättert um.
-> ende
:mit
> Er greift nicht zu. Er stellt sich neben euch, zieht den Hut und fragt Nanni auf Deutsch, wie ihre Mama heißt. Und Nanni sagt es ihm, weil man auf so eine Frage antwortet.`,
    frage2: `
@ bahnhof | leute 40 82 s80 | abbott l | nanni36 60 +koffer | du r nah
> Er ist immer noch da. Auf dem Bahnsteig rufen sie: „Einsteigen!“ Miss Abbott hat das Kursbuch zugeklappt.
?? Länger kannst du nicht warten. Was tust du?
? Sie allein gehen lassen und den Mann von ihr wegziehen. {nanni_allein36} -> weg
? Zusammen hingehen. In einem Bahnhof voller Ausländer greift er nicht zu. {mit_} -> mit
:weg
held: Siehst du die Frau mit dem grauen Hut? Lauf hin und sag deinen Satz.
nanni36: Und du?
held: Ich rede mit dem Herrn.
> Du drehst dich um und gehst geradewegs auf ihn zu.
-> ende
:mit
> Er greift nicht zu. Er stellt sich neben euch, zieht den Hut und fragt Nanni auf Deutsch, wie ihre Mama heißt. Und Nanni sagt es ihm, weil man auf so eine Frage antwortet.`,
  },
};
/* ===== Einsatz „Seite 350“, Madrid, November 1936 =====
   Belegt: In der Universitätsstadt wurde vom 15. bis 23. November 1936 um einzelne Stockwerke gekämpft. Die Philosophische Fakultät war Stab der XI. Internationalen Brigade, im Clínico nebenan saßen Francos Leute, Marokkaner und Legionäre.
   Britische Freiwillige bauten Barrikaden aus den Büchern der Bibliothek; einer nannte die Bände über indische Metaphysik und deutsche Philosophie kugelsicher. Über der Stadt flogen seit dem 4. November I-15, genannt Chatos.
   Erfunden: Hannes, Cathcart, Marcel, der Leihschein, die Stoffbahnen auf diesem Dach, Hamido auf der Treppe. Dass die Kugeln immer bis Seite 350 kamen, ist eine Anekdote.
   Drei Teile der Karte, von oben nach unten: Lesesaal mit dem Gelände davor, Treppenhaus, Dach. Regeln für Bücher und Kameraden in 06-buecher.js. */
const maure = (x, y, pfad, o = {}) => ({ waffe: 'mauser', tracht: 'regular36', x, y, a: 1.57, mut: .95, pfad, ...o });
const KIEFERN36 = [[70, 120, 0], [210, 90, 1], [330, 230, 2], [500, 90, 0], [640, 240, 1], [700, 110, 2], [90, 300, 1]];
EINSAETZE.seite350 = {
  id: 'seite350', name: 'Seite 350', ort: 'Madrid, Philosophische Fakultät', wann: '21. November 1936, vormittags', mond: [.72, .82, 300], tag: 1, sonne: 1, flucht: 1, schwer: 'verwundet',
  fuer: L => L.hat('erwin_geholt') ? { erwin_: 1 } : L.wenn('willi.da & willi.weg = rot') ? { willi_: 1 } : {},
  zonen: [[0, 0, 760, 960], [140, 1000, 620, 1410], [0, 1440, 760, 2310]],
  karte: {
    w: 760, h: 2310, saat: 336, wellen: [[190, 5], [64, 2], [21, .6]],
    trichter: [[120, 376, 34, 13], [232, 306, 30, 12], [342, 396, 32, 13], [430, 300, 34, 13], [528, 384, 32, 13], [646, 330, 30, 12], [180, 196, 30, 11], [384, 190, 32, 12], [566, 186, 30, 11], [300, 110, 28, 10], [456, 104, 30, 11], [690, 200, 28, 10]],
    tannen: KIEFERN36, dielen: [[36, 484, 724, 936]], fliesen: [[156, 1130, 604, 1396, '#9d937d', '#857b67'], [310, 1016, 450, 1130, '#9d937d', '#857b67'], [450, 1100, 604, 1130, '#9d937d', '#857b67']], stufen: [[156, 1016, 296, 1130], [464, 1016, 604, 1100]], dach: [[14, 1454, 746, 2296]],
    kasten: [
      ...KIEFERN36.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'tanne']),
      [20, 468, 112, 484, 60, 'wand'], [188, 468, 262, 484, 60, 'wand'], [338, 468, 422, 484, 60, 'wand'], [498, 468, 572, 484, 60, 'wand'], [648, 468, 740, 484, 60, 'wand'], [20, 484, 36, 952, 60, 'wand'], [724, 484, 740, 952, 60, 'wand'], [36, 936, 350, 952, 60, 'wand'], [420, 936, 724, 952, 60, 'wand'], [350, 940, 420, 952, 60, 'gtuer'],
      [36, 560, 54, 704, 44, 'bregal'], [706, 560, 724, 704, 44, 'bregal'], [250, 752, 512, 780, 44, 'bregal'], [570, 884, 706, 906, 44, 'bregal'], [60, 884, 236, 906, 44, 'bregal'], [340, 596, 420, 624, 14, 'ltisch'], [120, 800, 214, 824, 14, 'ltisch'], [596, 786, 680, 812, 14, 'ltisch'], [180, 640, 204, 664, 60, 'saeule36'], [556, 640, 580, 664, 60, 'saeule36'],
      /* Treppenhaus: links geht es hinunter, rechts aufs Dach, in der Mitte die Sperre aus Tischen */
      [140, 1000, 620, 1016, 60, 'wand'], [140, 1016, 156, 1410, 60, 'wand'], [604, 1016, 620, 1410, 60, 'wand'], [156, 1396, 340, 1410, 60, 'wand'], [410, 1396, 604, 1410, 60, 'wand'], [340, 1400, 410, 1410, 60, 'gtuer'], [296, 1016, 310, 1130, 30, 'gelaender'], [450, 1016, 464, 1100, 30, 'gelaender'], [214, 1240, 300, 1258, 14, 'ltisch'], [326, 1230, 420, 1248, 14, 'ltisch'], [470, 1250, 540, 1268, 14, 'ltisch'], [332, 1330, 432, 1346, 14, 'ltisch'], [372, 1130, 396, 1154, 60, 'saeule36'],
      /* Dach: Brüstung, Schornsteine, Oberlichter, ein Aufbau für den Fahrstuhl */
      [14, 1454, 746, 1466, 9, 'brust'], [14, 1466, 26, 2296, 9, 'brust'], [734, 1466, 746, 2296, 9, 'brust'], [26, 2284, 734, 2296, 9, 'brust'], [340, 2210, 420, 2270, 40, 'aufbau'],
      [120, 2070, 210, 2104, 34, 'schlot'], [330, 2030, 430, 2062, 34, 'schlot'], [556, 2080, 646, 2112, 34, 'schlot'], [214, 1890, 306, 1922, 34, 'aufbau'], [470, 1880, 566, 1914, 34, 'aufbau'], [70, 1760, 160, 1790, 34, 'schlot'], [336, 1726, 430, 1756, 34, 'schlot'], [604, 1738, 694, 1768, 34, 'schlot'], [214, 1590, 296, 1620, 34, 'schlot'], [466, 1584, 556, 1614, 34, 'schlot'], [40, 1900, 130, 1990, 12, 'oberlicht'], [620, 1900, 710, 1990, 12, 'oberlicht'],
    ],
  },
  buecher: {
    hoch: [6, 11, 16, 20], waende: [[112, 468, 188, 484], [262, 468, 338, 484], [422, 468, 498, 484], [572, 468, 648, 484]],
    regale: [
      { x: 66, y: 632, r: 46, n: 7, seiten: 150, titel: ['Gedichte', 'Sonette', 'Liebeslieder', 'Oden'] }, { x: 694, y: 632, r: 46, n: 7, seiten: 330, titel: ['Romane', 'Don Quijote', 'Reisen', 'Novellen'] },
      { x: 318, y: 740, r: 44, n: 5, seiten: 620, titel: ['Hegel', 'Kant', 'Fichte', 'Schelling', 'Schopenhauer'] }, { x: 448, y: 740, r: 44, n: 5, seiten: 580, titel: ['Indische Metaphysik', 'Upanischaden', 'Veda'] },
      { x: 638, y: 866, r: 46, n: 4, seiten: 1150, schwer: 1, titel: ['Enzyklopädie, A bis C', 'Enzyklopädie, D bis G', 'Enzyklopädie, H bis M'] }, { x: 380, y: 644, r: 40, n: 5, seiten: 80, titel: ['Zeitungen von gestern'] },
    ],
  },
  kameraden: [{ id: 'cath', x: 150, y: 508, tracht: 'cath36' }, { id: 'marcel', x: 300, y: 508, tracht: 'marcel36' }, { id: 'freund', x: 610, y: 508, tracht: 'erwin36' }],
  tuecher: [{ id: 't1', x: 170, y: 1664, l: 120, a: 2.5 }, { id: 't2', x: 382, y: 1530, l: 120, a: 1.571 }, { id: 't3', x: 590, y: 1664, l: 120, a: .64 }],
  held: { x: 385, y: 896, a: -1.57, tracht: 'hannes36', liegt: 0, lage: 'steht', verband: 3, druck: 0 },
  arbeit: ['t1', 't2', 't3'].map((id, i) => ({ id, x: [170, 382, 590][i], y: [1664, 1530, 1664][i], r: 40, dauer: 2.4, takt: .6, laut: 0, knopf: 'AUSLEGEN', b: 'heben', flach: 1, wenn: 'merk dach_' })).concat({ id: 'verw', x: 506, y: 1150, r: 44, dauer: .4, takt: .4, laut: 0, knopf: 'HINKNIEN', b: 'verband', wenn: 'merk frei_' }),
  dinge: [{ art: 'gewehr', x: 540, y: 560, w: 'mauser', n: 30, t: 'gewehr' }, { art: 'magazin', x: 250, y: 560, n: 15, t: 'Ein Gurt mit Ladestreifen, fünfzehn Schuss. Marcel hat ihn dir hingelegt.' }, { art: 'verband', x: 100, y: 720, n: 1, t: 'Ein Verbandpäckchen aus einem Kasten an der Wand' }, { art: 'magazin', x: 230, y: 1300, n: 15, t: 'Noch fünfzehn Schuss, aus einem Brotbeutel' }, { art: 'verband', x: 560, y: 1330, n: 2, t: 'Zwei Verbandpäckchen in einer Schublade, unter Karteikarten' }],
  schuss: [
    ...[[112, 188], [262, 338], [422, 498], [572, 648]].map(([x0, x1], i) => ({ x0: x0 + 8, y0: 500, x1: x1 - 8, y1: 520, von: [330, 30], bis: [430, 40], z: 26, zz: 11, n: 5, ruhe: 11 + i * 2.3, takt: .1, streu: .03, immer: 1, wenn: 'merk mg_' })),
    { x0: 26, y0: 1470, x1: 734, y1: 2210, von: [640, 1450], z: 46, zz: 17, art: 'gewehr', n: 1, vor: 1, ruhe: 2.2, streu: .035, wenn: 'merk dach_' },
  ],
  flieger: { takt: [1, 2], wenn: 'merk kette_', schiesst: 'nicht tuch_da', typ: 'i15', zahl: 3 },
  zaehl: { kopf: 'Die Flugzeuge', wer: 'freund', bis: 6, takt: 20, worte: [['kommen um zehn'], ['kommen um zehn'], ['sind zu hören', 'cath', 'Hören Sie? Ihre Freunde sind pünktlich.'], ['sind zu sehen', 'cath', 'Drei Stück. Über dem Park.'], ['drehen ein', 'cath', 'Sie drehen ein! Ist alles ausgelegt?'], ['sind da']] },
  trupps: {
    w1: [maure(150, 60, [[170, 180, .4], [180, 260, .4]]), maure(400, 44, [[384, 170, .4], [400, 280, .3]], { tracht: 'regular36b' }), maure(560, 60, [[560, 170, .3], [540, 280, .4]]), maure(650, 50, [[650, 200, .4], [640, 290, .3]], { tracht: 'tercio36' })],
    w2: [maure(110, 60, [[110, 260, .3]]), maure(260, 50, [[236, 280, .3]], { granaten: 1, tracht: 'regular36b' }), maure(400, 40, [[430, 260, .3]], { tracht: 'tercio36', granaten: 1 }), maure(520, 60, [[540, 240, .3]]), maure(690, 60, [[660, 280, .3]], { tracht: 'regular36b' })],
    treppe: [maure(220, 1050, null, { mut: .8, bisy: 1052 }), maure(264, 1090, null, { mut: .8, bisy: 1052, tracht: 'regular36b' }), maure(430, 1040, null, { mut: .75, bisy: 1052, tracht: 'tercio36' })],
    junge: [{ id: 'hamido', waffe: 'keule', tracht: 'hamido36', fried: 1, liegt: 1, x: 506, y: 1140, a: 2.6 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['ziel Bücher in die Fenster stapeln', 'ende 484 bis zu den Fenstern', 'tipp gehen', 'sag cath Sie sind der Flieger? Gut. Nehmen Sie etwas Schweres.'] },
    { id: 'wer1', wann: ['seit start 5', 'merk erwin_'], tu: ['sag freund Hollmann! Nee, Wieland. Ich zähl für Sie, wie früher.'] },
    { id: 'wer2', wann: ['seit start 5', 'merk willi_'], tu: ['sag freund Hannes! Komm vom Fenster weg, du bist hier nicht im Himmel.'] },
    { id: 'wer3', wann: ['seit start 5', 'nicht erwin_', 'nicht willi_'], tu: ['sag freund Schorsch, aus Altona. Fenster drei ist frei, da zieht es.'] },
    { id: 'nimmt', wann: ['war nimmt'], tu: ['blatt schein'] },
    { id: 'nachschein', wann: ['seit nimmt .5'], tu: ['tipp stapeln', 'ziel Bücher in die Fenster stapeln, bis sie kommen'] },
    { id: 'erste', wann: ['war stapelt', 'seiten 500'], tu: ['merk dick_', 'sag cath Sehr schön. Das versteht auch eine Kugel nicht.', 'tipp seiten'] }, { id: 'erste2', wann: ['war stapelt', 'nicht dick_'], tu: ['merk dick_', 'sag marcel La poésie, non. Da kommt alles durch.', 'tipp seiten'] },
    { id: 'gewehr', wann: ['seit start 20', 'nicht gew_'], tu: ['sag freund Da liegt ein Gewehr, neben der Säule. Dem es gehört hat, der braucht es nicht mehr.', 'merk gew_'] },
    { id: 'mg', wann: ['seit nachschein 36'], tu: ['merk mg_', 'sag cath Jetzt räuspert sich das Clínico. Unten bleiben!', 'tipp mg'] },
    { id: 'an1', wann: ['seit nachschein 46'], tu: ['punkt', 'rein w1', 'ziel Halte den Lesesaal', 'sag freund Da kommen sie. Von Loch zu Loch.', 'tipp schiessen'] },
    { id: 'aus1', wann: ['fertig w1'], tu: ['merk pause_'] }, { id: 'aus1b', wann: ['seit an1 70'], tu: ['flieh w1', 'merk pause_'] },
    { id: 'pause', wann: ['merk pause_'], tu: ['punkt', 'vergiss mg_', 'ziel Flick die Fenster, sie kommen wieder', 'sag marcel Fenster zwei, da fehlt ein Band. Vite!'] },
    { id: 'pause2', wann: ['seit pause 6', 'merk erwin_'], tu: ['sag freund Einundneunzig, zweiundneunzig … Ich hab mal gelernt, wie lang hundert ist.'] },
    { id: 'pause3', wann: ['seit pause 6', 'nicht erwin_'], tu: ['sag freund Wer das hier mal abstauben muss, der tut mir leid.'] },
    { id: 'an2', wann: ['seit pause 24'], tu: ['punkt', 'merk mg_', 'rein w2', 'ziel Halte den Lesesaal', 'sag cath Zweiter Akt. Diesmal mit Handgranaten.'] },
    { id: 'aus2', wann: ['fertig w2'], tu: ['merk haus_'] }, { id: 'aus2b', wann: ['seit an2 75'], tu: ['flieh w2', 'merk haus_'] },
    { id: 'haus', wann: ['merk haus_'], tu: ['punkt', 'vergiss mg_', 'ziel Durch die Tür ins Treppenhaus', 'ende 385,930 bis zur Tür', 'sag freund Ruhig! Hört ihr das? Die sind im Haus. Auf der Treppe!', 'tipp tuer'] },
    { id: 'tuer', wann: ['merk haus_', 'nah 385 916 44'], tu: ['setz 376 1372', 'rein treppe', 'kam freund 300 1376 gleich', 'ziel Mach das Treppenhaus frei', 'ende 526,1040 bis zur Dachtreppe', 'sag freund Eine Etage gehört uns, eine denen. Die Treppe gehört keinem.', 'punkt'] },
    { id: 'frei', wann: ['fertig treppe'], tu: ['merk frei_'] }, { id: 'weg2', wann: ['seit tuer 40'], tu: ['flieh treppe'] }, { id: 'frei2', wann: ['seit tuer 55'], tu: ['merk frei_', 'fort treppe'] },
    { id: 'liegt', wann: ['merk frei_'], tu: ['punkt', 'rein junge', 'ziel Die rechte Treppe hinauf aufs Dach', 'sag freund Da liegt noch einer. Neben der Treppe. Der lebt.', 'zaehl an'] },
    { id: 'agua', wann: ['seit liegt 4'], tu: ['sag hamido Agua. Paisa … agua.'] },
    { id: 'knien', wann: ['getan verw'], tu: ['blatt hamido'] },
    { id: 'schulter', wann: ['merk madrid_getragen', 'seit knien .3'], tu: ['zaehl +1', 'fort junge', 'sag freund Den Umweg hättest du dir sparen können. Schnell jetzt!'] },
    { id: 'hoch', wann: ['merk frei_', 'nah 526 1064 34'], tu: ['merk dach_', 'setz 380 2186', 'hinlegen niemand', 'kam cath 330 2240 gleich -1.57', 'kam freund 300 1376', 'ziel Drei Stoffbahnen auslegen, zusammen ein Pfeil', 'ende 1530 bis zum letzten Tuch', 'tipp dach', 'punkt', 'sag cath Der Mann mit dem Zielfernrohr sitzt da oben rechts. Er frühstückt nie.'] },
    { id: 'tuch', wann: ['getan t1'], tu: ['merk tuch_'] }, { id: 'tuchb', wann: ['getan t2'], tu: ['merk tuch_'] }, { id: 'tuchc', wann: ['getan t3'], tu: ['merk tuch_'] },
    { id: 'eins', wann: ['merk tuch_'], tu: ['sag cath Von oben sieht das hoffentlich nicht aus wie Wäsche.'] },
    { id: 'alle', wann: ['getan t1', 'getan t2', 'getan t3'], tu: ['merk tuch_da', 'ziel Liegen bleiben, sie kommen', 'sag cath Alle drei! Und jetzt Kopf runter.', 'zaehl aus'] },
    { id: 'kommt1', wann: ['seit alle 4'], tu: ['merk kette_'] }, { id: 'gut', wann: ['seit kommt1 5'], tu: ['sag cath Sie haben es gesehen! Sie nehmen sich das Clínico vor!'] }, { id: 'ausgut', wann: ['seit kommt1 11'], tu: ['aus dach'] },
    { id: 'zuspaet', wann: ['zahl 5', 'nicht tuch_da'], tu: ['merk kette_', 'ziel In Deckung! Sie halten uns für die anderen', 'sag cath Sie sehen den Pfeil nicht! Deckung!', 'merk spaet_'] },
    { id: 'ausspaet', wann: ['seit zuspaet 17'], tu: ['aus spaet'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Am Regal steht unten ein Knopf: Bücher. Schwere Bände halten mehr auf, aber sie machen dich langsam.', 'W A S D: gehen. Am Regal: E nimmt Bücher. Schwere Bände halten mehr auf, aber sie machen dich langsam.'],
    stapeln: ['Trag sie an ein Fenster und stapel sie dort. Drei Lagen passen hinein.', 'Trag sie an ein Fenster, dort stapelt E. Drei Lagen passen hinein.'],
    seiten: ['Unter jedem Fenster steht, wie viele Seiten darin liegen. Unter 200 kommt jede Kugel durch, über 500 keine.', 'Unter jedem Fenster steht, wie viele Seiten darin liegen. Unter 200 kommt jede Kugel durch, über 500 keine.'],
    mg: ['Das MG drüben schießt auf die Fenster. Steh nicht davor. Hinter den Büchern bist du kniend sicher.', 'Das MG drüben schießt auf die Fenster. Steh nicht davor. Hinter den Büchern bist du kniend sicher.'],
    gewehr: ['Ein Mauser-Gewehr, fünf Schuss im Kasten. Es trifft weiter als die Pistole, aber es braucht Zeit zwischen zwei Schüssen.', 'Ein Mauser-Gewehr, fünf Schuss im Kasten. Es trifft weiter als die Pistole, aber es braucht Zeit zwischen zwei Schüssen.'],
    schiessen: ['Rechter Daumen: zielen, Loslassen schießt. Er richtet sich nur so weit auf, wie er muss.', 'Maustaste halten: zielen. Loslassen schießt. Er richtet sich nur so weit auf, wie er muss.'],
    tuer: ['Die Tür ist unten in der Mitte. Wer liegt, blutet: Verbinde ihn vorher, wenn du etwas dabeihast.', 'Die Tür ist unten in der Mitte. Wer liegt, blutet: Verbinde ihn vorher (V), wenn du etwas dabeihast.'],
    dach: ['Kriech, dann sieht er dich nicht. Hinter einem Schornstein kannst du aufstehen. Auslegen geht im Liegen.', 'Kriech (Leertaste), dann sieht er dich nicht. Hinter einem Schornstein kannst du aufstehen. Auslegen (E) geht im Liegen.'],
  },
  ausgaenge: ['dach', 'spaet', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Sie tragen dich auf einem Bibliothekswagen hinaus.'] }, ende: { y: 484, t: 'bis zu den Fenstern' },
zahlen: S => ({ seite: S.seite || 350 }), bericht(S, w, aus) { if (aus === 'verwundet') for (const k of ['madrid_wasser', 'madrid_vorbei', 'madrid_getragen']) delete w[k]; },
  rufen: { horch: ['¿Qué ha sido eso?'], alarm: ['¡Allí, en la ventana!', '¡Fuego!', '¡Adelante!'], bombe: ['¡Granada!'], verloren: ['¿Dónde está?'], laden: ['¡Cargando!'], vor: ['¡Cúbreme!', '¡Voy!'], unten: ['¡Al suelo!'], haende: ['¡No tires, paisa!', '¡No tires!'], weg: ['¡Atrás, atrás!'] },
  rufe: { steckt: ['cath: Steckt! Lesen Sie mir die Seite vor.', 'marcel: Encore une. Der Deutsche hält gut.', 'cath: Kant ist kugelsicher. Bei Fichte bin ich nicht überzeugt.'], durch: ['marcel: Das war durch! Mehr Papier!', 'cath: Zu dünn. Wie die meisten Romane.'], buchweg: ['cath: Der Band ist ausgelesen.', 'freund: Da ist wieder ein Loch!'], kamwund: ['marcel: Merde. Nur der Arm.', 'freund: Geht schon. Geht schon!'], kamaus: ['cath: Es hat ihn erwischt! Haben Sie Verbandzeug?', 'cath: Noch einer liegt!'], wund: ['freund: Du blutest! Verbinden, Mensch!', 'cath: Runter vom Fenster!'], verband: ['cath: Danke. Das ist sehr unphilosophisch von Ihnen.'], gefallen: ['marcel: Einer weniger.'] },
  szenen: {
    schein: `
@ bibliothek | cath36 l nah +brief | du r leder barhaupt
> Der junge Engländer legt sein Gewehr weg und holt einen Block aus der Tasche. Darauf steht: Universidad Central, Biblioteca, Leihschein.
cath36: Cathcart, Cambridge. Verzeihen Sie mein Deutsch, ich habe es aus Hegel. Ich kann über den Weltgeist sprechen, aber ich kann kein Bier bestellen.
cath36: Wir sind keine Diebe. Wer hier Bücher entnimmt, unterschreibt. Titel, Datum, Zweck.
> Auf den Scheinen vor deinem steht unter Zweck immer dasselbe Wort: Fenster.
?? Der Bleistift hängt an einer Schnur. Welchen Namen schreibst du auf den Leihschein?
? Den richtigen: Wieland, Hannes, Berlin-Treptow. {leihschein_echt} -> echt
? Immanuel Kant, Königsberg. {leihschein_kant} -> kant
? Gar keinen. Hier ist jeder Name gefährlich. {leihschein_leer} -> leer
:echt
cath36: Berlin. Das ist mutig. Oder unvorsichtig, ich verwechsle die beiden Wörter immer.
> Er reißt den Schein ab und steckt ihn in das oberste Buch, zwischen den Deckel und die erste Seite.
-> ende
:kant
> Er liest es, und dann freut er sich so sehr, dass er sich hinsetzen muss.
cath36: Herr Kant. Ihre Frist beträgt vier Wochen. Ich fürchte, Sie werden sie versäumen.
-> ende
:leer
cath36: Dann unterschreibe ich für Sie. Ein Deutscher, unbekannt, zurückgegeben: vielleicht.`,
    hamido: `
@ treppe | hamido36 l nah liegt verband angst | du r leder barhaupt
> Er ist vielleicht sechzehn. Die rote Mütze liegt neben ihm auf der Stufe. Sein Bein hat jemand mit einem Gewehrriemen abgebunden, vermutlich er selbst.
hamido36: Agua. Agua, paisa.
{wenn hamido_raus | hamido_zurueck}> Du kennst solche Gesichter. Vierzig davon hast du einmal über das Meer geflogen.
> An deinem Gürtel hängt die Feldflasche. In den Boden ist dein Name gekratzt, damit sie auf dem Platz keiner vertauscht. Es ist die letzte, in der noch etwas ist: Die Leitung im Haus ist seit Tagen tot.
?? Die Flugzeuge sind in ein paar Minuten hier, und auf dem Dach liegt noch kein Tuch. Der Junge sieht auf deine Flasche. Was tust du?
? Ihm die Flasche geben und weitergehen. {madrid_wasser} -> gibt
? Ihn hinunter zum Verbandplatz tragen. Das kostet Zeit. {madrid_wasser, madrid_getragen} -> traegt
? Weitergehen. Er hat gerade noch auf euch geschossen. {madrid_vorbei} -> vorbei
:gibt
> Er trinkt nicht sofort. Er hält sie erst mit beiden Händen fest, als wäre sie das, worum es geht.
-> ende
:traegt
> Er wiegt fast nichts. Auf dem Treppenabsatz macht einer mit Rotkreuzbinde große Augen. „Der gehört doch zu denen“, sagt er. „Im Moment gehört er hierher“, sagst du.
-> ende
:vorbei
> Er sagt es noch einmal, leiser. Dann sagt er nichts mehr und sieht nur zu, wie du die Treppe hinaufgehst.`,
  },
};
/* ===== Einsatz „Montag“, Guernica, 26. April 1937 =====
   Belegt: Gegen 16:20 läuteten die Glocken von Andra Mari, gegen 16:30 kam das erste Flugzeug allein. Danach Welle auf Welle bis gegen 19:30, nach einer Pause ab etwa 18:15 die Ju 52, dazu Tiefflieger, die auf Flüchtende schossen.
   Der größte Unterstand stand in der Calle Santa María: Sandsäcke auf Holzbalken. Er stürzte nach Treffern zum Teil ein. Die Brücke von Rentería, die Casa de Juntas und die Eiche blieben heil, von der Stadt der größte Teil nicht.
   Erfunden: Itziar Olabarri, ihre Klasse, das Zahlenlied und ihr Weg. Die Karte ist stark zusammengerückt.
   Drei Teile, von unten nach oben auf dem Blatt: Schule, Markt und Gasse (unten), der Unterstand (ganz unten für sich), die brennende Stadt (oben). Regeln für die Kinder in 07-reihe.js.
   Kinder werden nie getroffen und nie gezählt. Itziar erzählt das 1937 Hannes, darum geht sie in jedem Ausgang. */
const PLATANEN37 = [[664, 728, 66, 0], [668, 588, 64, 1], [662, 456, 62, 2], [664, 158, 60, 0]], GEM37 = 'nicht drin_';
const wer37 = (x, y, tracht, pfad, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a: pfad ? Math.atan2(pfad[0][1] - y, pfad[0][0] - x) : 1.57, fried: 1, ...(pfad ? { geht: 1, pfad, eile: 1 } : { fix: 1, schwenk: .3 }), ...o });
EINSAETZE.montag = {
  id: 'montag', name: 'Montag', ort: 'Guernica', wann: '26. April 1937, zwanzig nach vier', mond: [1, .94, 200], tag: 1, sonne: 1, tarn: 1, ohne: 1, wer: 'Itziar', schwer: 'erzaehlt', fang: 'erzaehlt', wurf: { nie: 1, n: '' },
  zonen: [[0, 1156, 900, 2420], [0, 0, 900, 1152], [256, 2460, 644, 2880]],
  karte: {
    w: 900, h: 2900, saat: 2604, wellen: [[170, 3], [60, 1.4]], laub: PLATANEN37.concat([[238, 176, 88, 1], [110, 300, 52, 2], [372, 300, 50, 0], [360, 2196, 44, 1]]),
    pflaster: [[392, 1160, 508, 2420], [508, 1880, 640, 1952], [600, 1556, 876, 1960], [380, 900, 520, 1152], [120, 776, 780, 916], [160, 372, 272, 776], [272, 500, 500, 612], [430, 612, 500, 776], [610, 344, 716, 776], [256, 2460, 644, 2880]],
    wiese: [[40, 40, 436, 372], [505, 40, 900, 236]], wasser: [[505, 244, 900, 344]], bruecke: [[612, 232, 716, 356]],
    kasten: [
      /* Schulhof und Gasse */
      [96, 2304, 392, 2420, 92, 'schule37'], [96, 2130, 112, 2304, 26, 'mauer37'], [112, 2130, 392, 2142, 26, 'mauer37'], [380, 2142, 392, 2200, 26, 'mauer37'], [380, 2256, 392, 2304, 26, 'mauer37'],
      [96, 1912, 392, 2128, 92, 'casa37'], [96, 1690, 392, 1900, 92, 'casa37'], [96, 1470, 392, 1680, 92, 'casa37'], [96, 1356, 392, 1460, 92, 'casa37'], [180, 1196, 384, 1340, 34, 'refugio37'], [0, 1156, 96, 2420, 92, 'casa37'], [96, 1156, 392, 1186, 92, 'casa37'],
      [508, 1960, 900, 2420, 92, 'casa37'], [508, 1690, 598, 1872, 92, 'casa37'], [508, 1440, 900, 1548, 92, 'casa37'], [508, 1156, 900, 1432, 92, 'casa37'], [880, 1548, 900, 1960, 92, 'casa37'], [392, 1156, 508, 1176, 40, 'wagen37'],
      /* Markt: Stände, Pferche, Wagen */
      [640, 1580, 720, 1612, 20, 'stand37'], [760, 1584, 840, 1616, 20, 'stand37'], [640, 1730, 712, 1762, 20, 'stand37'], [756, 1756, 850, 1764, 12, 'zaun'], [756, 1660, 764, 1764, 12, 'zaun'], [842, 1660, 850, 1764, 12, 'zaun'], [776, 1836, 860, 1868, 20, 'stand37'], [650, 1850, 712, 1880, 18, 'karren'], [806, 1906, 862, 1940, 22, 'heu'],
      /* Oben: Platz mit Brunnen, die Gasse zur Eiche, die Straße zur Brücke */
      [96, 926, 380, 1152, 92, 'casa37'], [520, 926, 804, 1152, 92, 'casa37'], [404, 1120, 496, 1152, 34, 'refugio37'], [548, 826, 588, 866, 16, 'springbrunnen'], [0, 372, 24, 1152, 92, 'casa37'], [804, 776, 900, 1152, 92, 'casa37'], [24, 776, 110, 1152, 92, 'casa37'],
      [24, 566, 160, 776, 92, 'casa37'], [272, 614, 428, 776, 92, 'casa37'], [24, 384, 160, 556, 92, 'casa37'], [272, 384, 430, 498, 92, 'casa37'], [502, 560, 606, 776, 92, 'casa37'], [502, 356, 606, 552, 92, 'casa37'], [722, 604, 900, 776, 92, 'casa37'], [784, 356, 900, 590, 92, 'casa37'],
      [40, 372, 160, 382, 24, 'mauer37'], [272, 372, 440, 382, 24, 'mauer37'], [437, 24, 505, 500, 60, 'gebuesch37'], [44, 44, 190, 122, 80, 'juntas37'], [300, 60, 420, 84, 30, 'baenke37'], [716, 344, 726, 590, 22, 'mauer37'],
      ...PLATANEN37.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 60, 'stamm']), [229, 167, 247, 185, 60, 'stamm'], [105, 295, 115, 305, 60, 'stamm'], [367, 295, 377, 305, 60, 'stamm'], [355, 2191, 365, 2201, 60, 'stamm'],
      /* Unterstand von innen: Sandsäcke, Stützen, Bänke */
      [256, 2460, 408, 2484, 60, 'sack37'], [492, 2460, 644, 2484, 60, 'sack37'], [408, 2460, 492, 2470, 60, 'tuer37'], [256, 2484, 280, 2856, 60, 'sack37'], [620, 2484, 644, 2856, 60, 'sack37'], [256, 2856, 408, 2880, 60, 'sack37'], [492, 2856, 644, 2880, 60, 'sack37'], [408, 2870, 492, 2880, 60, 'tuer37'],
      ...[2560, 2660, 2760].flatMap(y => [[356, y, 372, y + 16, 60, 'pfosten37'], [528, y, 544, y + 16, 60, 'pfosten37']]), [286, 2510, 302, 2640, 12, 'bank37'], [286, 2676, 302, 2820, 12, 'bank37'], [598, 2510, 614, 2640, 12, 'bank37'], [598, 2676, 614, 2820, 12, 'bank37'],
    ],
  },
  held: { x: 330, y: 2232, a: 0, tracht: 'itziar37', druck: 0 }, lampen: [[450, 2620, 30, .85, 330, 1], [450, 2790, 30, .6, 260, 1]],
  gruppen: { klasse: [['josu', .85], ['edurne', .9], ['inaki', .7], ['peio', .7], ['begona', .75], ['koldo', .85], ['miren', .8], ['arantxa', .7], ['andoni', .65]].map(([id, mut], i) => ({ id, kind: 1, zahl: i + 1, mut, tracht: 'kind37' + (i % 5), klein: 1, v0: 112 })) },
  reihe: {
    lied: ['Bat', 'Bi', 'Hiru', 'Lau', 'Bost', 'Sei', 'Zazpi', 'Zortzi', 'Bederatzi'],
    nester: [[430, 1220], [414, 1690], [486, 1450], [486, 1900], [560, 1916], [660, 1790], [800, 1800], [700, 1920], [860, 1700], [650, 1660], [140, 2180], [300, 2160], [414, 2330], [490, 2100],
      [130, 850], [540, 900], [760, 880], [480, 640], [330, 556], [176, 800], [180, 440], [690, 560], [630, 700], [700, 860], [80, 200], [340, 200], [140, 330], [560, 120], [770, 140], [840, 200],
      [330, 2570], [570, 2560], [330, 2830], [572, 2836], [390, 2740], [510, 2620]],
  },
  trupps: {
    gasse: [wer37(420, 2060, 'frau37', [[424, 1300, 1]]), wer37(470, 1980, 'alter37', [[420, 1310, 1]], { eile: 0 }), wer37(440, 2380, 'baske37', [[440, 1290, 1]]), wer37(480, 1700, 'frau37b', [[430, 1290, 1]])],
    markt: [wer37(800, 1712, 'kuh', 0, { id: 'kalb1', a: .4 }), wer37(792, 1690, 'kuh', 0, { id: 'kalb2', a: 2.8 }), wer37(736, 1690, 'baske37', 0, { id: 'bauer', a: .2 }), wer37(690, 1630, 'frau37', 0, { a: 1.2 }), wer37(790, 1640, 'frau37b', 0, { a: 1.8 })],
    marktweg: [wer37(700, 1836, 'baske37', [[620, 1916, 0], [450, 1910, 0], [440, 1300, 1]]), wer37(760, 1890, 'frau37', [[620, 1916, 0], [450, 1900, 0], [430, 1300, 1]])],
    tuer: [wer37(402, 1236, 'wart37', 0, { id: 'wart', a: .4 })],
    drin: [[314, 2530, 0], [316, 2612, .2], [314, 2700, 0], [316, 2784, -.2], [586, 2524, 3.1], [584, 2600, 3], [586, 2710, 3.2], [584, 2794, 3.1]].map(([x, y, a], i) => wer37(x, y, ['frau37', 'alter37', 'frau37b', 'baske37', 'frau37b', 'frau37', 'alter37', 'frau37'][i], 0, { a, id: 'drin' + i })).concat(wer37(500, 2500, 'wart37', 0, { id: 'wart2', a: 2 })),
    oben: [wer37(300, 860, 'frau37b', [[216, 760, 0], [216, 520, 0], [216, 300, 0], [100, 250, 1]]), wer37(560, 890, 'baske37', [[666, 780, 0], [690, 420, 0], [664, 260, 0], [780, 70, 1]]), wer37(420, 880, 'alter37', [[660, 840, 0], [640, 660, 0], [640, 260, 0], [560, 70, 1]], { eile: 0 })],
  },
  dinge: [],
  arbeit: [420, 450, 480].map((x, i) => ({ id: 'g' + i, x, y: 2538, r: 26, dauer: 2.6, takt: .5, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'merk graben_' })),
  stoer: { y0: 1230, y1: 2280, takt: [6, 10] },
  flieger: { takt: [6, 10], wenn: 'merk tief_', typ: 'he51', zahl: 2, laub: 1 },
  ablauf: [
    { id: 'los', wann: ['zeit 0.3'], tu: ['kommt klasse 280 2226', 'losreissen 4 706 1796', 'losreissen 7 812 1816', 'merk laeuten_', 'rein gasse', 'rein markt', 'rein tuer', 'ziel Zum Unterstand in der Calle Santa María', 'ende 420,1262 bis zum Unterstand', 'tipp gehen', 'sag held Die Glocken. Aufstellen, jeder hält den vor sich am Kittel!'] },
    { id: 'zaehl', wann: ['seit los 7'], tu: ['tipp singen', 'sag held Und jetzt das Zahlenlied, dann weiß ich, wer da ist.'] },
    { id: 'fehlt', wann: ['gesungen', 'los 1', GEM37], tu: ['merk weiss_', 'sag held Vier fehlt. Und sieben. Peio und Miren.', 'tipp markt'] },
    { id: 'petzt', wann: ['seit los 24', 'los 1', 'nicht weiss_'], tu: ['merk weiss_', 'sag edurne Andereño, Peio und Miren sind auf dem Markt. Ich durfte es nicht sagen.', 'tipp markt'] },
    { id: 'bauer', wann: ['nah 720 1800 130', 'los 1'], tu: ['sag bauer Die zwei? Die zählen mir seit einer Stunde die Kälber.'] },
    { id: 'stille', wann: ['seit los 46'], tu: ['vergiss laeuten_', 'sag held Die Glocken haben aufgehört.'] },
    { id: 'eins', wann: ['seit los 54', GEM37], tu: ['merk brumm_', 'sag josu Ein Flugzeug! Andereño, nur eins!', 'rein marktweg'] },
    { id: 'faellt1', wann: ['seit los 61', GEM37], tu: ['bombe 700 1660 3.2', 'bombe 820 1900 3.8', 'bombe 470 2360 3.4', 'tipp bombe'] },
    { id: 'wand1', wann: ['seit los 68', GEM37], tu: ['faellt 604 1700 676 1850 26 4', 'fort markt'] }, { id: 'welle', wann: ['seit los 74', GEM37], tu: ['stoer an', 'sag held Mehr. Das sind mehr.'] },
    { id: 'wand2', wann: ['seit los 92', GEM37], tu: ['faellt 396 1560 452 1660 26 4'] },
    { id: 'zu', wann: ['nah 420 1262 46', 'reihe'], tu: ['merk drin_', 'merk montag_markt', 'sag wart Sind das alle? Rein, rein, rein!'] },
    { id: 'offen', wann: ['nah 420 1262 46', 'los 1', GEM37], tu: ['blatt fehlen'], oft: 15 }, { id: 'ohne', wann: ['merk montag_ohne', GEM37], tu: ['merk drin_', 'ohnesie'] },
    /* Im Unterstand */
    { id: 'hinein', wann: ['merk drin_'], tu: ['stoer aus', 'vergiss laeuten_', 'vergiss brumm_', 'zug folgt', 'mond .1', 'merk keller_', 'rein drin', 'fort gasse', 'setz 450 2830', 'ziel Setzt euch dicht zusammen', 'ende 450,2650 bis zur Mitte', 'punkt', 'sag wart2 Nach hinten durchgehen! Da kommen noch mehr!'] },
    { id: 'k0', wann: ['seit hinein 5'], tu: ['tipp keller'] }, ...[[9, .16], [15, .2], [21, .24], [28, .2], [35, .26]].map(([t, s], i) => ({ id: 'schlag' + i, wann: ['seit hinein ' + t], tu: ['schlag ' + s] })),
    { id: 'k1', wann: ['seit hinein 12'], tu: ['sag drin2 Sandsäcke. Das sind nur Sandsäcke auf Balken.'] }, { id: 'k2', wann: ['seit hinein 24'], tu: ['sag drin5 Man bekommt keine Luft.', 'lampe 1 aus'] }, { id: 'k3', wann: ['seit hinein 31'], tu: ['sag koldo Andereño, die Lampe wird kleiner.'] },
    { id: 'k4', wann: ['seit hinein 41'], tu: ['sag held Hört ihr? Nichts.'] }, { id: 'k5', wann: ['seit hinein 44'], tu: ['blatt luft'] },
    { id: 'k6', wann: ['seit k5 .1', 'merk montag_raus'], tu: ['ziel Alle zur hinteren Tür hinaus', 'ende 450,2512 bis zur hinteren Tür'] }, { id: 'k7', wann: ['seit k6 3', 'los 1', 'nicht nord_'], tu: ['sag held Noch nicht. Es fehlt jemand.'], oft: 12 },
    { id: 'raus', wann: ['merk montag_raus', 'nah 450 2512 48', 'reihe'], tu: ['merk nord_', 'merk tief_'] },
    { id: 'b0', wann: ['seit k5 .1', 'merk montag_keller'], tu: ['ziel Bleib bei ihnen und halt sie ruhig', 'ende 450,2600 bis zur Mitte'] }, ...[[4, .26], [9, .3], [14, .34], [19, .3]].map(([t, s], i) => ({ id: 'schwer' + i, wann: ['seit b0 ' + t], tu: ['schlag ' + s] })),
    { id: 'b1', wann: ['seit b0 12'], tu: ['sag drin3 Der Balken. Seht euch den Balken an.'] }, { id: 'b2', wann: ['seit b0 16'], tu: ['faellt 284 2690 616 2850 34 5', 'sag wart2 Weg von der vorderen Tür! Alle nach hinten!', 'ziel Weg von der vorderen Tür!', 'tipp balken'] },
    { id: 'b3', wann: ['seit b0 22'], tu: ['fort drin', 'sag held Alle hierher. Zu mir. Zu mir!'] }, { id: 'b4', wann: ['seit b0 25'], tu: ['merk graben_', 'merk hintenzu_', 'schlag .1', 'ziel Grab die hintere Tür frei', 'ende 450,2540 bis zur hinteren Tür', 'sag held Hinten ist noch Luft. Helft mir, mit den Händen!'] },
    { id: 'spaet', wann: ['getan g0', 'getan g1', 'getan g2', 'reihe'], tu: ['merk nord_', 'merk spaet_'] }, { id: 'spaetlos', wann: ['getan g0', 'getan g1', 'getan g2', 'los 1', 'nicht nord_'], tu: ['sag held Offen! Aber es fehlt noch jemand.'], oft: 12 },
    /* Die brennende Stadt */
    { id: 'nord', wann: ['merk nord_'], tu: ['vergiss keller_', 'zug folgt', 'mond .82', 'rein oben', 'setz 450 1084', 'ziel Hinaus aus der Stadt', 'ende 450,850 bis zum Platz', 'punkt', 'brennt 35', 'brennt 36'] },
    { id: 'n_f', wann: ['seit nord .2', 'nicht spaet_'], tu: ['sag held Zehn nach sechs. So still.'] }, { id: 'n_s', wann: ['seit nord .2', 'merk spaet_'], tu: ['mond .5', 'brennt 27', 'brennt 28', 'brennt 34', 'brennt 37', 'brennt 38', 'brennt 40', 'sag held Es ist halb acht, und es ist hell. Das ist das Feuer.'] },
    { id: 'gabel', wann: ['nah 450 850 110'], tu: ['sag held Links hinauf zur Eiche. Oder rechts über die Brücke.', 'ziel Links zur Eiche oder rechts zur Brücke', 'ende 170 bis aus der Stadt'] }, { id: 'gab2', wann: ['seit gabel 4', 'nicht spaet_'], tu: ['tipp gabel'] }, { id: 'gab3', wann: ['seit gabel 4', 'merk spaet_'], tu: ['tipp gabelspaet'] },
    { id: 'w1', wann: ['nah 216 742 46'], tu: ['faellt 162 622 270 706 28 3.6', 'brennt 34', 'sag held Die Wand kommt! Zurück!', 'tipp wand'] }, { id: 'w1b', wann: ['seit w1 6'], tu: ['sag begona Da, Andereño, zwischen den Häusern durch!'] }, { id: 'w2', wann: ['nah 330 556 60'], tu: ['brennt 37', 'sag held Dicht bei mir. In der Mitte bleiben.'] },
    { id: 'w3', wann: ['nah 216 520 50'], tu: ['faellt 214 396 270 480 26 3.2', 'sag held Links! Ganz links!'] },
    { id: 'r1', wann: ['nah 660 770 60', 'nicht spaet_'], tu: ['sag held Unter die Bäume. Von Baum zu Baum.'] }, { id: 'r2', wann: ['nah 664 330 60'], tu: ['sag held Die Brücke steht. Kein Kratzer.'] }, { id: 'r3', wann: ['nah 664 640 90', 'merk spaet_'], tu: ['faellt 612 500 676 560 24 3.4', 'sag held Vorsicht, die Mauer!'] },
    { id: 'eiche0', wann: ['nah 226 262 52', 'los 1', 'nicht montag_luecke'], tu: ['blatt zaehlen'], oft: 16 }, { id: 'brueck0', wann: ['nah 664 116 56', 'los 1', 'nicht montag_luecke'], tu: ['blatt zaehlen'], oft: 16 },
    { id: 'eiche1', wann: ['nah 226 262 60', 'reihe'], tu: ['aus eiche'] }, { id: 'eiche2', wann: ['nah 226 262 90', 'merk montag_luecke'], tu: ['aus eiche'] }, { id: 'brueck1', wann: ['nah 664 116 60', 'reihe'], tu: ['aus bruecke'] }, { id: 'brueck2', wann: ['nah 664 116 90', 'merk montag_luecke'], tu: ['aus bruecke'] },
  ],
  tipps: {
    gehen: ['Du bist Itziar. Linker Daumen: gehen. Die Kinder kommen in deiner Spur nach.', 'Du bist Itziar. W A S D: gehen. Die Kinder kommen in deiner Spur nach.'],
    singen: ['SINGEN: Jedes Kind singt seine Zahl. Bleibt eine aus, fehlt dieses Kind. Ist es in der Nähe, antwortet es, und du siehst, woher.', 'F: singen. Jedes Kind singt seine Zahl. Bleibt eine aus, fehlt dieses Kind. Ist es in der Nähe, antwortet es, und du siehst, woher.'],
    markt: ['Der Markt liegt rechts, durch die Quergasse. Der Unterstand liegt oben links. Wie viel Zeit bleibt, weiß niemand.', 'Der Markt liegt rechts, durch die Quergasse. Der Unterstand liegt oben links. Wie viel Zeit bleibt, weiß niemand.'],
    bombe: ['Wo der Schatten wächst, schlägt es ein. Weg davon, und weg von den Hauswänden. HINLEGEN nimmt den Kindern die halbe Angst.', 'Wo der Schatten wächst, schlägt es ein. Weg davon, und weg von den Hauswänden. Leertaste: hinlegen, das nimmt den Kindern die halbe Angst.'],
    los: ['Ein Kind hat sich losgerissen. Es ruft nicht. Sing, dann antwortet es mit seiner Zahl.', 'Ein Kind hat sich losgerissen. Es ruft nicht. Sing (F), dann antwortet es mit seiner Zahl.'],
    keller: ['Jeder Schlag nimmt den Kindern Mut. Singen gibt ihn zurück, aber hier drin reicht die Luft nicht lange.', 'Jeder Schlag nimmt den Kindern Mut. Singen (F) gibt ihn zurück, aber hier drin reicht die Luft nicht lange.'],
    balken: ['Der Schatten zeigt, wohin die Decke fällt. Alle nach oben, zur hinteren Tür.', 'Der Schatten zeigt, wohin die Decke fällt. Alle nach oben, zur hinteren Tür.'],
    gabel: ['Links brennt es, aber der Rauch verdeckt euch. Rechts ist der Himmel frei: Unter den Kronen der Platanen sehen euch die Flieger nicht.', 'Links brennt es, aber der Rauch verdeckt euch. Rechts ist der Himmel frei: Unter den Kronen der Platanen sehen euch die Flieger nicht.'],
    gabelspaet: ['Die Flieger sind fort. Jetzt ist es das Feuer: Bleibt in der Mitte der Straße.', 'Die Flieger sind fort. Jetzt ist es das Feuer: Bleibt in der Mitte der Straße.'],
    wand: ['Wo der Schatten liegt, fällt die Wand hin. Danach ist dort kein Weg mehr.', 'Wo der Schatten liegt, fällt die Wand hin. Danach ist dort kein Weg mehr.'],
    flieger: ['Tiefflieger! Hinlegen oder unter die Bäume. Sie folgen der Straße.', 'Tiefflieger! Hinlegen (Leertaste) oder unter die Bäume. Sie folgen der Straße.'],
  },
  ausgaenge: ['eiche', 'bruecke', 'erzaehlt'], tafel: { erzaehlt: ['Hier hört sie auf', 'Ab hier, sagt Itziar, weiß sie es nur aus Erzählungen.'] }, ende: { y: 1262, t: 'an der Tür' },
  rufe: { losriss: ['held: Bleib da! Bleib bei mir!', 'held: Nein, nicht dorthin!', 'held: Komm zurück!', 'held: Nicht loslassen!'], alleda: ['held: Da bist du ja. Jetzt sind wir alle.', 'held: Alle. Es sind alle da.'], hand: ['held: Komm. Meine Hand. So.', 'held: Ich habe dich.'], luftweg: ['held: Einen Moment. Ich muss atmen.'], heiss: ['held: Zu nah. Weg vom Feuer!'], wund: ['held: Nichts. Es ist nichts. Weiter.', 'held: Nicht hinsehen. Weitergehen.'] },
  rufen: {},
  szenen: {
    fehlen: `
@ strasse | wart37 l nah hebt | itziar r angst
> Der Mann mit der Armbinde hält die Tür mit der Schulter auf. Hinter ihm ist es dunkel und voll. Über den Dächern brummt es, und es wird lauter.
wart37: Andereño, ich muss zumachen. Sind das alle?
> Du hast eben gesungen. Es waren nicht alle.
?? Die Kinder hinter dir halten sich am Kittel fest. Was tust du?
? Hineingehen, mit denen, die da sind. {montag_ohne} -> hinein
? Noch einmal hinaus und die Fehlenden suchen. {montag_zurueck} -> hinaus
:hinein
wart37: Andere bringen sie mit. Da draußen laufen noch genug Leute.
> Er sagt es freundlich. Er sieht dich dabei nicht an.
-> ende
:hinaus
wart37: Ich lasse sie einen Spalt offen. Beeilen Sie sich.
> Die Kinder drehen sich mit dir um. Keines fragt, warum.`,
    luft: `
@ keller | kind37 l nah angst | itziar r muede
> Die Kerze brennt klein und blau. Es riecht nach nassem Jutesack und nach Menschen. Zum ersten Mal seit anderthalb Stunden ist draußen nichts zu hören.
> Der Mann mit der Armbinde hat das Ohr an der hinteren Tür. „Sie sind weg“, sagt einer. „Sie kommen wieder“, sagt eine Frau, die ihren Hut noch aufhat.
kind37: Andereño, warum knackt das Holz?
?? Über euch liegen vier Lagen Sandsäcke auf ein paar Balken. Draußen brennt die Stadt, aber es ist still. Was tust du?
? Jetzt hinaus, solange es still ist. {montag_raus} -> raus
? Bleiben. Hier sind wenigstens Wände. {montag_keller} -> bleiben
:raus
> Du klopfst zweimal in die Hände, wie nach der Pause. Die Köpfe gehen hoch. Es ist zu dunkel, um sie zu zählen.
-> ende
:bleiben
> Du setzt dich so hin, dass du alle berühren kannst, wenn du die Arme ausstreckst. Dann fängt es wieder an, und es ist ein anderer Ton als vorher. Tiefer.`,
    zaehlen: `
@ strasse rauch | glut 78 60 s60 | kind37 30 traurig | itziar r nah angst
> Hier ist Gras. Hier brennt nichts. Du drehst dich um und zählst, und dann zählst du noch einmal von der anderen Seite.
> Das letzte Kind hält die Hand noch nach hinten, als ginge dort jemand.
?? Hinter euch ist die Straße, durch die ihr gekommen seid. Was tust du?
? Noch einmal zurück. {montag_zurueck} -> zurueck
? Diese hier in Sicherheit bringen. {montag_luecke} -> weiter
:zurueck
> „Ihr kommt mit“, sagst du, denn hier steht niemand, bei dem du sie lassen könntest.
-> ende
:weiter
> Du gehst als Letzte. So siehst du alle, die vor dir sind, und niemand sieht dich.`,
  },
};
/* ===== Einsatz „Glas“, Berlin, 9. und 10. November 1938 =====
   Belegt: In der Fasanenstraße brannte die Synagoge, die Feuerwehr schützte nur die Nachbarhäuser, davor stand eine stumme Menge. Auf dem Kurfürstendamm schlugen Trupps die Schaufenster der jüdischen Geschäfte ein. Ab etwa vier Uhr früh wurden Männer verhaftet, in ganz Deutschland rund 30 000.
   Erfunden: die Fahrt, die fünf im Wagen, die Sperre an der Halenseer Brücke, der Mann mit den Löffeln und der zweite Wagen. Die Karte ist stark zusammengerückt, oben ist Westen.
   Zwei Teile: die Stadt (unten) mit drei Wegen nach Westen, der Kurfürstendamm voller Scherben, die dunkle Lietzenburger Straße links, dazwischen die Querstraßen; dann der Grunewald (oben). Gefahren wird mit 08-wagen.js.
   Was den Menschen im Wagen droht, wird gesagt, nicht gezeigt. */
const WALD38 = [{ p: [[480, 1470], [480, 1250], [340, 1090], [250, 920], [320, 750], [520, 640], [680, 520], [704, 370], [570, 236], [420, 176], [330, 120], [330, 40]], b: 88 }, { p: [[482, 1210], [640, 1110], [770, 950], [760, 780], [660, 690], [596, 610]], b: 58, sand: 1 }, { p: [[270, 880], [150, 850], [84, 770], [84, 700]], b: 60, sand: 1 }, { p: [[330, 742], [210, 630], [170, 520], [176, 440]], b: 60, sand: 1 }, { p: [[700, 430], [830, 420], [890, 340], [892, 270]], b: 60, sand: 1 }];
const HAEUSER38 = [[104, 1262, 300, 1410, 80, 'villa38'], [660, 1262, 860, 1410, 80, 'villa38'], [396, 0, 620, 92, 80, 'villa38']], s38 = (x, y, a = 0, o = {}) => ({ waffe: 'knueppel', tracht: 'sa38', x, y, a, sa: 1, fried: 1, fix: 1, schwenk: .3, ...o }), l38 = (x, y, tracht, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a: 1.57, weich: 1, fried: 1, fix: 1, schwenk: .15, ...o }), pfad38 = (p, o = {}) => ({ geht: 1, fix: 0, pfad: p, ...o });
EINSAETZE.glas = {
  id: 'glas', name: 'Glas', ort: 'Berlin', wann: '10. November 1938, kurz nach drei', mond: [.2, .18, 200], tarn: 1, ohne: 1, wer: 'Wagen', schwer: 'gestellt', fang: 'gestellt', wurf: { nie: 1, n: '' }, zoom: .86,
  zonen: [[0, 1484, 960, 3500], [0, 0, 960, 1476]],
  karte: {
    w: 960, h: 3500, saat: 911, wellen: [[190, 1], [64, .5]],
    asphalt: [[0, 3246, 960, 3394], [386, 1484, 634, 3500], [96, 1890, 214, 3246], [0, 2780, 960, 2900], [0, 2350, 960, 2462], [0, 1890, 960, 2020]],
    gehweg: [[0, 3224, 386, 3246], [634, 3224, 960, 3246], [0, 3394, 386, 3416], [634, 3394, 960, 3416], ...[[2900, 3224], [2462, 2780], [2020, 2350], [1720, 1890]].flatMap(([a, b]) => [[356, a, 386, b], [634, a, 664, b]])],
    wiese: [[0, 0, 960, 1476]], fahrweg: WALD38, wasser: [[700, 0, 960, 150]], gleis: [[[0, 1560], [380, 1560]], [[0, 1610], [380, 1610]], [[640, 1560], [960, 1560]], [[640, 1610], [960, 1610]]],
    scherben: [[388, 2910, 470, 3230, 1], [470, 2910, 498, 3230, .3], [556, 2910, 634, 3230, .8], [388, 2470, 466, 2770, .9], [552, 2470, 634, 2770, .7], [466, 2470, 552, 2770, .22], [388, 2030, 480, 2340, .5], [540, 2050, 634, 2340, .9], [560, 3260, 700, 3390, .5]],
    tannen: waldNeben(WALD38, [16, 170, 944, 1440], 118, 77, [...HAEUSER38, [240, 0, 420, 170]]), kahl: 1, laub: [3170, 3080, 2990, 2720, 2630, 2540, 2300, 2210, 2110].map((y, i) => [510, y, 26 + i % 3 * 3, i % 3]),
    kasten: [
      /* Fasanenstraße: unten die Synagoge, davor die Feuerwehr */
      [664, 3416, 940, 3500, 96, 'synagoge38'], [98, 2196, 138, 2246, 16, 'haufen38'], [0, 3416, 386, 3500, 92, 'miet38'], [400, 3440, 620, 3480, 34, 'lkw38'], [770, 3352, 876, 3390, 30, 'spritze38'], [0, 3270, 84, 3310, 30, 'spritze38'],
      /* Kurfürstendamm und Lietzenburger Straße */
      [214, 2900, 356, 3224, 92, 'miet38'], [214, 2462, 356, 2780, 92, 'miet38'], [214, 2020, 356, 2350, 92, 'miet38'], [0, 2900, 96, 3224, 92, 'miet38'], [0, 2462, 96, 2780, 92, 'miet38'], [0, 2020, 96, 2350, 92, 'miet38'], [0, 1720, 356, 1890, 92, 'miet38'],
      [664, 2900, 960, 3224, 92, 'miet38'], [664, 2462, 960, 2780, 92, 'miet38'], [664, 2020, 960, 2350, 92, 'miet38'], [664, 1720, 960, 1890, 92, 'miet38'],
      ...[[2904, 3000, 'MODEN'], [3006, 3110, 'PELZE'], [3116, 3220, 'CAFÉ'], [2466, 2560, 'HÜTE'], [2566, 2660, 'PORZELLAN'], [2666, 2776, 'SCHUHE'], [2030, 2130, 'KLAVIERE'], [2136, 2240, 'BLUSEN']].flatMap(([a, b, n], i) => [[348, a, 358, b, 40, 'laden38', i % 2 ? '' : n], [662, a, 672, b, 40, 'laden38', i % 2 ? n : '']]),
      ...[3170, 3080, 2990, 2720, 2630, 2540, 2300, 2210, 2110].map(y => [505, y - 5, 515, y + 5, 60, 'stamm']), ...[3224, 2890, 2470, 2030].flatMap(y => [[372, y - 14, 380, y - 6, 50, 'latern36'], [640, y - 14, 648, y - 6, 50, 'latern36']]), [612, 2800, 640, 2828, 40, 'saeule'],
      [100, 3090, 134, 3172, 26, 'auto38'], [178, 2966, 212, 3048, 26, 'auto38'], [100, 2560, 148, 2690, 32, 'moebel38'], [176, 2110, 210, 2192, 26, 'auto38'], [560, 2130, 600, 2230, 32, 'lkw38'], [130, 1900, 240, 1934, 26, 'auto38'], [100, 2780, 136, 2860, 26, 'auto38'],
      /* Halenseer Brücke: Geländer, darunter die Ringbahn */
      [374, 1500, 386, 1720, 30, 'gelaender'], [634, 1500, 646, 1720, 30, 'gelaender'], [386, 1624, 478, 1636, 18, 'schranke38'], [548, 1624, 634, 1636, 18, 'schranke38'], [650, 1660, 730, 1694, 26, 'auto38'],
      /* Grunewald */
      ...HAEUSER38, [96, 1420, 404, 1428, 22, 'mauer37'], [556, 1420, 880, 1428, 22, 'mauer37'], [186, 990, 250, 1108, 32, 'lkw38'], [240, 92, 286, 102, 26, 'mauer37'], [374, 92, 470, 102, 26, 'mauer37'], [272, 84, 288, 104, 40, 'pfeiler38'], [372, 84, 388, 104, 40, 'pfeiler38'],
    ],
  },
  held: { x: 820, y: 3318, a: Math.PI, tracht: 'fahrer38', druck: 0 }, wagen: { a: Math.PI, km: [.03, .15], folger: { weg: [[480, 1452], ...WALD38[0].p.slice(1, 10), [240, 150], [20, 170]] } },
  lampen: [...[3210, 2880, 2460, 2020].flatMap(y => [[384, y, 52, .7, 240, 0], [636, y, 52, .7, 240, 0]]), [150, 2840, 40, .45, 170, 0], [512, 1690, 44, .75, 260, 0], [250, 1050, 34, .6, 200, 1], [330, 90, 30, .5, 130, 0]],
  gruppen: {}, brennt: 0,
  trupps: {
    menge: [[704, 3350], [676, 3372], [652, 3334], [640, 3376], [628, 3300], [716, 3268], [560, 3372], [590, 3262], [668, 3310], [600, 3336], [610, 3290], [566, 3318]].map(([x, y], i) => l38(x, y, ['mann38', 'frau38', 'mann38b', 'frau38b'][i % 4], { a: .5 })),
    wehr: [l38(760, 3340, 'wehr38', { a: 2.4 }), l38(884, 3336, 'wehr38', { a: 2.6 }), l38(748, 3400, 'wehr38', { a: 1.2, weich: 0 })],
    kudamm: [s38(396, 3140, 3.1, { id: 'sa1' }), s38(392, 3050, 3.1), s38(404, 2960, 3), s38(396, 2700, 3.1), s38(392, 2600, 3), s38(622, 2620, .1), s38(620, 2520, 0), s38(616, 2270, 0, { id: 'sa2' }), s38(624, 2090, 0)],
    gaffer: [[452, 3076], [444, 3010], [592, 2960], [446, 2660], [596, 2560], [448, 2230]].map(([x, y], i) => l38(x, y, ['frau38', 'mann38b', 'frau38b', 'mann38'][i % 4], { a: i % 2 ? 0 : 3.1 })),
    schupo: [s38(156, 2330, 1.57, { tracht: 'schupo38', id: 'schupo', ...pfad38([[156, 2060, 3], [156, 2330, 0], [300, 2406, 3], [156, 2406, 0], [156, 2480, 2]], { rund: 1 }) }), s38(178, 2350, 1.57, { tracht: 'schupo38' })],
    moebel: [s38(166, 2676, 3.1, { id: 'moebel' }), s38(170, 2570, 3)], haufen: [s38(158, 2262, 4), s38(176, 2206, 2.9, { id: 'haufen' })], fackel: [s38(300, 2840, 0, pfad38([[560, 2850, 0], [300, 2850, 0]], { rund: 1 })), s38(276, 2826, 0, pfad38([[540, 2828, 0], [276, 2828, 0]], { rund: 1 }))],
    gast: [s38(452, 1962, 1.5, { id: 'gast' })], sperre: [s38(496, 1652, 1.6, { id: 'posten' }), s38(536, 1650, 1.6), s38(660, 1640, 2.8)],
    villa: [s38(262, 1016, .4, { id: 'villa' }), s38(268, 1070, .2), s38(300, 1040, .3)], sechs: [l38(318, 2360, 'mann38c', { id: 'sechs', a: 1.57, weich: 0 })], tor: [l38(330, 66, 'magd38', { id: 'magd', a: 1.57 })],
  },
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.3'], tu: ['rein menge', 'rein wehr', 'rein kudamm', 'rein gaffer', 'rein schupo', 'rein moebel', 'rein haufen', 'brennt 1', 'rein fackel', 'brennt 0', 'ziel Hinaus nach Wannsee', 'ende 512,1660 bis zur Halenseer Brücke', 'tipp lenken', 'sag oma Fahren Sie. Bitte. Es ist ganz gleich, wohin.'] },
    { id: 'k1', wann: ['seit los 6'], tu: ['tipp koepfe', 'sag sohn Meine Schwester hat ein Haus am Wannsee. Wenn wir bis dahin kommen.'] }, { id: 'k2', wann: ['seit los 17'], tu: ['sag kind Oma, warum löscht die Feuerwehr nur das Haus daneben?'] }, { id: 'k3', wann: ['seit los 22'], tu: ['sag oma Leg den Kopf runter, Hanna.'] },
    { id: 'glas1', wann: ['nah 510 3070 170'], tu: ['tipp scherben'] }, { id: 'glas2', wann: ['nah 432 3070 60'], tu: ['sag mieter Hören Sie das? Das ist Porzellan. Das ist kein Fensterglas.'] },
    { id: 'lietz', wann: ['nah 156 3130 90'], tu: ['sag sohn Hier ist es dunkel. Dunkel ist gut.'] }, { id: 'hauf', wann: ['nah 156 2330 90'], tu: ['sag mieter Bücher. Sie verbrennen Bücher und einen Kinderwagen.'] }, { id: 'moeb', wann: ['nah 156 2800 120'], tu: ['sag frau Die tragen ein Klavier heraus. Das ist bei Wolffs. Da habe ich Stunden gegeben.'] },
    { id: 'sechs', wann: ['oben 2760'], tu: ['rein sechs'] }, { id: 'sechs1', wann: ['nah 318 2400 215', 'oben 2600'], tu: ['sag frau Da steht einer in der Haustür. Links. Mit einem Hut in der Hand.'] }, { id: 'sechs2', wann: ['nah 318 2400 74', 'steht .3'], tu: ['blatt sechster'] }, { id: 'sechs3', wann: ['merk glas_sechs'], tu: ['fort sechs', 'vornsitz', 'sag perl Ich habe nur die Uhr mitgenommen. Entschuldigen Sie. Sie tickt etwas laut.'] },
    { id: 'halt', wann: ['merk halt_', 'nicht schon_'], tu: ['merk schon_', 'blatt halt'] }, { id: 'halt2', wann: ['seit halt 1', 'merk halt_', 'nicht frisch_'], tu: ['merk glas_gestellt', 'aus gestellt'] },
    { id: 'frisch', wann: ['seit halt .1'], tu: ['merk frisch_', 'aufsehen .15'] }, { id: 'frisch2', wann: ['seit frisch 9'], tu: ['vergiss frisch_', 'aufsehen .1'] },
    { id: 'platt', wann: ['platt'], tu: ['tipp rad', 'sag sohn Was ist? Warum fahren wir so langsam?'] }, { id: 'fest', wann: ['liegtfest', 'nicht wald_'], tu: ['blatt kein_rad'] }, { id: 'fest2', wann: ['liegtfest', 'merk wald_'], tu: ['merk glas_zufuss', 'aus zufuss'] }, { id: 'fest3', wann: ['seit fest .1'], tu: ['merk glas_zufuss', 'aus zufuss'] },
    { id: 'olivaer', wann: ['oben 2300'], tu: ['rein gast', 'rein sperre'] }, { id: 'winkt0', wann: ['nah 480 1956 170', 'merk glas_sechs'], tu: ['sag gast Schon besetzt? Verdammt.'] }, { id: 'winkt', wann: ['nah 480 1956 150', 'nicht glas_sechs'], tu: ['sag gast Anhalten! He, du! Ein Volksgenosse will nach Hause!', 'blatt winker'] },
    { id: 'mit', wann: ['merk glas_gast'], tu: ['gast an', 'fort gast', 'aufsehen 0', 'tipp gast', 'sag sa_gast Halensee, über die Brücke, dann links. Und fahr nicht wie ein Leichenwagen.'] }, { id: 'mit2', wann: ['seit mit 9'], tu: ['sag sa_gast Das war eine Nacht, was? Ich habe die Hand voller Splitter.'] },
    { id: 'ohne', wann: ['seit winkt .1', 'nicht glas_gast'], tu: ['aufsehen +.25', 'sag gast Dann eben nicht! Die Nummer merk ich mir!'] },
    { id: 'sperre', wann: ['nah 512 1664 74'], tu: ['blatt sperre'] },
    /* Grunewald */
    { id: 'wald', wann: ['seit sperre .1'], tu: ['merk wald_', 'mond .07', 'fort kudamm', 'fort sperre', 'setz 480 1436', 'wagen -90', 'aufsehen 0', 'rein villa', 'ziel Durch den Grunewald zum Wannsee', 'ende 330,100 bis zum Gartentor', 'punkt'] },
    { id: 'w0', wann: ['seit wald .6', 'merk glas_gast'], tu: ['blatt loeffel'] }, { id: 'w1', wann: ['seit w0 .1'], tu: ['gast aus'] }, { id: 'w2', wann: ['seit wald 1.5', 'nicht glas_gast'], tu: ['sag kind Jetzt sieht man die Sterne.'] },
    { id: 'w3', wann: ['nah 480 1270 90'], tu: ['tipp gabel', 'sag sohn Da vorn links steht einer von ihren Lastwagen. Rechts ist nur ein Waldweg.'] },
    { id: 'hinten', wann: ['nah 330 760 120', 'nicht hinten_'], tu: ['merk hinten_', 'folger', 'tipp spiegel', 'sag sohn Da ist jemand hinter uns. Zwei Lichter.'] }, { id: 'hinten2', wann: ['nah 640 660 110', 'nicht hinten_'], tu: ['merk hinten_', 'folger', 'tipp spiegel', 'sag sohn Da ist jemand hinter uns. Zwei Lichter.'] },
    { id: 'h2', wann: ['merk hinten_', 'abseits 90', 'dunkel', 'steht 1'], tu: ['sag oma Jetzt atmen wir alle nicht.'] }, { id: 'h3', wann: ['merk hinten_', 'merk neben_', 'abseits 80', 'dunkel'], tu: ['merk gesehen_', 'sag frau Da liegen Mäntel auf der Rückbank. Haben Sie das gesehen? Der eine Mantel hat Hände.'] },
    { id: 'ein', wann: ['merk spiegel_', 'nicht vorbei_'], tu: ['blatt zweite'] }, { id: 'tor0', wann: ['merk hinten_', 'nah 330 130 110', 'nicht vorbei_', 'nicht spiegel_'], tu: ['sag oma Nicht hier. Nicht zu ihr, mit denen hinter uns.'], oft: 9 },
    { id: 'vorbei', wann: ['merk vorbei_'], tu: ['ziel Zum Gartentor', 'sag kind Sind die auch weggefahren, Oma?'] }, { id: 'torleute', wann: ['nah 330 200 190'], tu: ['rein tor'] },
    { id: 'tor1', wann: ['nah 330 126 66', 'merk vorbei_'], tu: ['merk glas_heim', 'aus heim'] }, { id: 'tor2', wann: ['nah 330 126 66', 'merk spiegel_'], tu: ['merk glas_heim', 'aus heim'] },
  ],
  tipps: {
    lenken: ['Linker Daumen: lenken und Gas geben. Weit gezogen fährt der Wagen schnell. Nach hinten gezogen setzt er zurück.', 'W A S D: lenken und Gas geben, mit Umschalt schneller. Gegen die Fahrtrichtung setzt der Wagen zurück.'],
    koepfe: ['KÖPFE RUNTER: Dann sieht niemand, wer hinten sitzt. Das Kind hält das nicht lange aus, achte auf die Luft.', 'C: Köpfe runter. Dann sieht niemand, wer hinten sitzt. Das Kind hält das nicht lange aus, achte auf die Luft.'],
    scherben: ['Glas frisst Reifen, langsam weniger als schnell. In der Mitte bei den Bäumen liegt am wenigsten.', 'Glas frisst Reifen, langsam weniger als schnell. In der Mitte bei den Bäumen liegt am wenigsten.'],
    rad: ['Ein Reifen ist platt. Anhalten, möglichst wo niemand steht, und RAD WECHSELN. Es gibt nur ein Ersatzrad.', 'Ein Reifen ist platt. Anhalten, möglichst wo niemand steht, dann E: Rad wechseln. Es gibt nur ein Ersatzrad.'],
    auffallen: ['Sie sehen her. Auffällig ist, wer rast, wer kein Licht hat und wer so langsam rollt, dass man hineinsehen kann.', 'Sie sehen her. Auffällig ist, wer rast, wer kein Licht hat und wer so langsam rollt, dass man hineinsehen kann.'],
    gast: ['Solange er vorn sitzt, hält euch niemand an. Hinten liegen fünf unter einer Decke. Wenn das Kind hustet, dreht er sich um.', 'Solange er vorn sitzt, hält euch niemand an. Hinten liegen fünf unter einer Decke. Wenn das Kind hustet, dreht er sich um.'],
    gabel: ['Links ist die Straße breit, aber dort stehen welche. Rechts ist der Waldweg schmal und ohne Laterne.', 'Links ist die Straße breit, aber dort stehen welche. Rechts ist der Waldweg schmal und ohne Laterne.'],
    spiegel: ['Such einen Seitenweg, fahr hinein, LICHT AUS und halt an. Dann fahren sie vielleicht vorbei.', 'Such einen Seitenweg, fahr hinein, L: Licht aus, und halt an. Dann fahren sie vielleicht vorbei.'],
  },
  ausgaenge: ['heim', 'gestellt', 'zufuss'], tafel: { gestellt: ['Aussteigen', 'Zwei Männer stehen vor dem Kühler, einer hat die Tür schon in der Hand.'] }, ende: { y: 1660, t: 'an der Brücke' },
  rufe: { halt: ['sa: Halt! Anhalten!', 'sa: Stehen bleiben! Was fährst du da?', 'sa: He! Licht auf den Wagen!'], husten: ['oma: Pst, Hanna. In den Ärmel.', 'kind: Ich kann nicht mehr, Oma.'], platt: ['mieter: Das war ein Reifen.'], rad: ['sohn: Fertig? Dann los. Bitte.'], rempel: ['frau: Vorsicht!', 'sohn: Um Gottes willen.'], hustengast: ['sa_gast: Was war das?'] },
  stimmen: { oma: 'Großmutter', sohn: 'Ihr Sohn', frau: 'Seine Frau', kind: 'Hanna', mieter: 'Herr Aronson', sa_gast: 'SA-Mann', perl: 'Herr Perl' }, fuer: L => L.wenn('taxi') ? { taxi_: 1 } : {},
  szenen: {
    sechster: `
@ strasse nacht | perl38 l nah angst | auto 76 94 s120
> Er steht in der offenen Haustür, im Mantel, mit einem kleinen Koffer, und tut so, als warte er auf jemanden. Nachts um halb vier wartet niemand auf jemanden.
perl38: Bitte. Fahren Sie weiter. Ich sehe ja, Sie sind voll.
> Hinten liegen fünf. Vorn neben dir ist ein Sitz frei. Wer vorn sitzt, den sieht jeder, also muss er aussehen, als gehöre er da hin.
?? Er macht schon einen Schritt zurück in den Flur. Was sagst du?
? „Vorn einsteigen. Hut auf. Sie sind mein Schwager.“ {glas_sechs} -> rein
? Weiterfahren, der Wagen ist voll. {glas_vorbei} -> weg
:rein
> Er setzt sich, stellt den Koffer auf die Knie und den Hut gerade. Seine Hände zittern, also legt er sie unter den Koffer. Aus dem Koffer tickt es.
-> ende
:weg
> Er nickt und hebt den Hut, wie man sich in einer Straßenbahn verabschiedet. Im Rückspiegel siehst du, wie er das Licht im Hausflur ausmacht.`,
    winker: `
@ strasse nacht | sa38g l nah lacht hebt | auto 74 94 s120
> Ein SA-Mann tritt vor den Kühler und legt beide Hände darauf. Er ist betrunken, und er ist allein. In der Manteltasche klirrt etwas, wenn er schwankt.
{wenn hier.taxi_}sa38g: Halensee, Westfälische. Das Schild steht auf Frei, also bist du frei.
{wenn !hier.taxi_}sa38g: Halensee, Westfälische. Du fährst doch sowieso da lang. Alle fahren da lang.
> Hinten hat die alte Frau die Wagendecke über alle fünf gezogen. Zwischen vorn und hinten ist eine Scheibe, und die Scheibe ist beschlagen.
?? Er wartet nicht auf eine Antwort, er sucht schon den Griff der vorderen Tür. Was tust du?
? Ihn vorn einsteigen lassen. {glas_gast} -> rein
? Zurücksetzen und an ihm vorbeifahren. -> weg
:rein
> Er lässt sich auf den Sitz fallen, dass der Wagen wippt. Neben dir riecht es nach Schnaps und nach Rauch. Er sieht nach vorn. Alle Betrunkenen sehen nach vorn.
-> ende
:weg
> Er schlägt mit der flachen Hand auf das Dach, als du an ihm vorbeiziehst. Unter der Decke fährt jemand zusammen.`,
    halt: `
@ strasse nacht | sa38 l nah zorn | sa38 38 weit | auto 78 94 s120
sa38: Motor aus. Was hast du da hinten drin?
> Er hat eine Eisenstange in der Hand und Glassplitter im Haar. Im Rückspiegel siehst du fünf Paar Augen.
?? Er bückt sich schon zum Fenster hinunter. Was sagst du?
? „Fünf Schnapsleichen vom Kameradschaftsabend.“ {glas_feier_} -> feier
? Nichts. Du hältst ihm zwanzig Mark hin. {glas_geld_} -> geld
? Gas geben. {glas_nummer_, nummer_} -> gas
:feier
> Am 9. November feiern sie jedes Jahr ihren Putsch, jeder Wirt in Berlin weiß das. Er leuchtet hinein. Und da fängt die alte Frau an zu singen, laut und falsch, vom schönen Westerwald.
sa38: Mensch, macht, dass ihr ins Bett kommt.
-> ende
:geld
> Er sieht das Geld an, dann die Straße hinauf. Das Geld verschwindet.
sa38: Ich hab dich nicht gesehen. Aber der Nächste, der sieht dich.
-> ende
:gas
> Er springt zur Seite. Etwas trifft den Kofferraum, das klingt wie ein Gong. Dann schreit einer hinter euch Zahlen, laut und deutlich, es ist deine Nummer.`,
    sperre: `
@ strasse nacht | sa38p l nah | sa38 40 weit | auto 78 94 s120
{wenn hier.glas_gast}sa38g: Heil Hitler, Kamerad! Der fährt mich heim, mach auf!
{wenn hier.glas_gast}> Der Posten sieht den Mann neben dir und hebt die Schranke, ohne einen Schritt näher zu kommen. Mehr als ein SA-Mann auf dem Vordersitz muss heute Nacht keiner sehen.
{wenn hier.glas_gast}-> ende
> Eine Schranke, ein Feuer im Fass, zwei Männer. Einer kommt mit der Taschenlampe an deine Tür.
sa38p: Wohin um diese Zeit?
{wenn hier.nummer_}?? Er blättert in einem Heft. Jemand hat von unten Nummern durchgegeben, und eine davon ist deine. Was sagst du?
{wenn !hier.nummer_}?? Der Lichtkegel wandert schon zum hinteren Fenster. Was sagst du?
{wenn hier.nummer_}? „Falsch gehört. Das war eine Sieben, keine Eins.“ {glas_sieben_} -> sieben
{wenn !hier.nummer_}? „Leer. Ich fahre nach Hause.“ {glas_leer_} -> leer
? „Zum Wannsee, eine Frau in den Wehen.“ {glas_wehen_} -> wehen
:sieben
> Er hält das Heft schräg ins Licht. Es ist seine eigene Schrift, und er kann sie nicht lesen. Hinter dir hupt ein Lastwagen.
sa38p: Fahr schon. Fahr.
-> ende
:leer
> Er leuchtet hinein. Auf dem Boden liegt eine Decke, unter der es sehr still ist. Der Lichtkegel bleibt darauf stehen, zwei Atemzüge lang, vielleicht drei. Dann geht er aus.
sa38p: Leer. Gut. Dann fahr leer nach Hause.
> Du weißt bis heute nicht, was er gesehen hat.
-> ende
:wehen
> Die junge Frau stöhnt, ehe du ausgesprochen hast. Der Posten macht einen Schritt zurück, als wäre es ansteckend.
sa38p: Dann stehen Sie hier nicht rum!`,
    loeffel: `
@ strasse nacht | sa38g l nah lacht | auto 76 94 s120
> Hinter der Brücke, am Henriettenplatz, will er aussteigen. Er klopft seine Taschen ab, eine nach der anderen. Dann hält er dir eine Handvoll Silber hin.
sa38g: Geld hab ich keins. Aber das ist mehr wert. Such dir einen aus.
> Es sind Löffel. In jeden Stiel ist ein W graviert. Hinter der beschlagenen Scheibe rührt sich nichts.
?? Er schwankt und wartet und findet dich auf einmal sehr sympathisch. Was tust du?
? Einen Löffel nehmen. {glas_loeffel} -> nimmt
? „Lass stecken, Kamerad. Fahrt geht aufs Haus.“ -> nichts
:nimmt
> Er ist noch warm von seiner Tasche. Als die Tür zu ist, sagt die alte Frau hinter der Scheibe: „Das ist von Wolffs. Zweiter Stock.“
-> ende
:nichts
> Er salutiert, trifft seine Stirn beim zweiten Versuch und geht. Man hört ihn noch lange klirren.`,
    kein_rad: `
@ strasse nacht | mann38x l nah angst nachthemd barhaupt | auto 74 94 s120
> Das war der zweite Reifen, und ein drittes Rad gibt es nicht. Der Wagen steht schief am Randstein wie ein Tier, das nicht mehr will.
mann38x: Und jetzt?
> Du ziehst deinen Mantel aus und hängst ihn über seinen Schlafanzug. Er ist ihm zu groß. Dann nimmst du die Taschenlampe, machst sie nicht an und gehst voraus.`,
    zweite: `
@ wald nacht | frau38f l nah angst | auto 76 94 s120
> Die Lichter ziehen neben dich. Du siehst geradeaus. Dann wird drüben ein Fenster heruntergekurbelt, und es ist eine Frau, allein am Steuer, mit einem Hut, den man für Beerdigungen hat.
frau38f: Haben Sie auch welche?
> Auf ihrer Rückbank liegen Mäntel. Einer der Mäntel hat Hände.
?? Seit zehn Minuten hattet ihr Angst voreinander. Was antwortest du?
? „Fünf.“ {glas_zweite} -> fuenf
? „Ich fahre nach Hause. Sonst nichts.“ -> nichts
:fuenf
frau38f: Ich habe vier. Fahren Sie nicht über Schlachtensee, da stehen sie.
> Dann kurbelt sie das Fenster wieder hoch. Sie winkt nicht, sie macht nur einmal kurz das Licht aus und wieder an.
-> ende
:nichts
> Sie nickt, als hätte sie nichts anderes erwartet. „Ich auch“, sagt sie und fährt weiter. Es hätte ihr geholfen zu wissen, dass ihr zu zweit seid.`,
  },
};
/* ===== Einsatz „Das Dach“, Eben-Emael, 10. Mai 1940, 5.25 Uhr deutscher Zeit =====
   Belegt (Wikipedia „Battle of Fort Eben-Emael“, Studie des DTIC): Elf Lastensegler mit 85 Mann sollten auf der Festung landen, neun kamen an; Oberleutnant Witzigs Segler ging bei Köln verloren, Oberfeldwebel Wenzel führte.
   Hohlladungen zu 50 kg (zwei Hälften mit Traggriffen) und 12,5 kg, hier zum ersten Mal im Krieg. Werk 26 mit drei 7,5-cm-Geschützen wurde gesprengt, schoss wieder und musste ein zweites Mal genommen werden. Zwei Kuppeln (15 und 16) waren Attrappen aus Blech.
   Fla-MG der Belgier schossen auf die Segler. Danach Gegenstöße ohne Artillerievorbereitung und das Feuer der Nachbarwerke auf das eigene Dach. Deutsche: 6 Tote, 19 Verwundete; Belgier: 23 Tote, 59 Verwundete. Die Segelflieger kämpften nach der Landung als Infanteristen mit.
   Erfunden: Hannes, Kluge, Noack, ihr zwölfter Segler, die Lage von Werk, Kuppeln und MG zueinander (das Dach war 900 mal 700 Meter groß, 18 Punkte sind hier ein Meter) und das Gespräch am Loch.
   Kräfte: drei Mann mit Hannes, vier an der Flakstellung, drei aus der Baracke, später zwei Gegenstöße zu fünf und sechs Mann. Von unten geht es nach oben. Regeln für Ladungen in 09-geraet.js */
const belg = (x, y, pfad, o = {}) => ({ waffe: 'k98', tracht: 'belg40', x, y, a: 1.57, mut: .9, pfad, ...o });
EINSAETZE.dach = {
  id: 'dach', name: 'Das Dach', ort: 'Fort Eben-Emael, Belgien', wann: '10. Mai 1940, 5.25 Uhr', mond: [.5, .74, 200], tag: 1, sonne: 1, flucht: 1, schwer: 'verwundet',
  fuer: L => ({ ...L.wenn('kalle.lebt & kalle_gelehrt') && { kalle_: 1 }, ...L.hat('schlepp_wiese') && { spaet_: 1 } }),
  karte: {
    w: 900, h: 1800, saat: 1005, wellen: [[190, 5], [64, 2], [21, .7]], wiese: [[0, 0, 900, 1800]], weg: [[430, 960, 476, 1800], [0, 1076, 430, 1112]], segler: [[300, 1628, 0], [760, 1508, 0]],
    trichter: [[190, 1500, 34, 11], [410, 1470, 32, 10], [560, 1440, 34, 11], [330, 1350, 36, 12], [200, 1290, 34, 11], [500, 1300, 32, 11], [760, 1330, 34, 11], [400, 1190, 34, 12], [250, 1170, 30, 10], [800, 1130, 34, 11], [110, 940, 32, 11], [780, 930, 32, 11], [300, 460, 36, 12], [450, 400, 34, 11], [600, 480, 36, 12], [180, 330, 34, 11], [720, 330, 34, 11], [400, 620, 32, 11], [540, 640, 32, 11], [460, 240, 34, 11], [90, 700, 34, 11], [820, 720, 34, 11], [300, 190, 32, 11], [620, 200, 32, 11]],
    damm: [{ p: [[566, 1156], [562, 1216], [620, 1232], [680, 1216], [676, 1156]], b: 12, h: 10 }],
    draht: [{ p: [[262, 716], [640, 712]], b: 40, luecke: [] }],
    kasten: [[288, 1560, 312, 1762, 24, 'segler40'], [748, 1440, 772, 1642, 24, 'segler40'], [240, 780, 660, 930, 60, 'werk40'], [676, 496, 764, 584, 40, 'kuppel40'], [126, 516, 214, 604, 40, 'attrappe40'], [40, 1120, 210, 1186, 46, 'baracke40'], [606, 1170, 634, 1198, 10, 'fla40'], [548, 1000, 596, 1020, 12, 'kiste40'], [700, 1180, 740, 1200, 12, 'kiste40']],
  },
  held: { x: 356, y: 1706, a: -1.57, tracht: 'held40', waffe: 'mp38', mag: 32, vorrat: 64, granaten: 2, verband: 2, druck: 0, liegt: 0, lage: 'steht' },
  kameraden: [{ id: 'kluge', x: 420, y: 1690, tracht: 'kluge40', waffe: 'k98' }, { id: 'noack', x: 230, y: 1690, tracht: 'noack40', waffe: 'k98' }, { id: 'kalle', x: 820, y: 1700, tracht: 'kalle40', waffe: 'k98', fort: 1 }],
  ladung: {
    reich: 150, lunte: 10,
    kisten: [{ id: 'k1', x: 352, y: 1640, art: 'klein', n: 1 }, { id: 'g1', x: 500, y: 1284, art: 'gross', n: 2, wenn: 'merk gross_' }, { id: 'k2', x: 706, y: 960, art: 'klein', n: 1, wenn: 'merk kuppel_' }],
    ziele: [
      { id: 'mitte', x: 450, y: 966, r: 44, art: 'klein', n: 1, name: 'mittlere Scharte', am: [0, -14] }, { id: 'links', x: 310, y: 966, r: 44, art: 'gross', n: 2, name: 'linke Scharte', am: [0, -16], reich: 190, wenn: 'merk gross_', loch: [284, 898, 338, 930, 14] },
      { id: 'kuppelr', x: 720, y: 608, r: 46, art: 'klein', n: 1, name: 'rechte Kuppel', am: [0, -34], wenn: 'merk kuppel_', klopf: 'Es klingt wie ein Amboss. Nichts gibt nach, und unter der Hand zittert etwas: Da läuft ein Lüfter. Die ist echt.' },
      { id: 'kuppell', x: 170, y: 628, r: 46, art: 'klein', n: 1, name: 'linke Kuppel', am: [0, -34], wenn: 'merk kuppel_', blech: 1, klopf: 'Es klingt wie ein Waschzuber. Blech, darunter Luft. Die ganze Kuppel ist eine Attrappe.', loch: [130, 520, 210, 600, 5, 0] },
    ],
  },
  dinge: [{ art: 'magazin', x: 640, y: 1140, n: 32, t: 'Ein volles Magazin. Es lag neben den Sandsäcken und gehört einem von euch.' }, { art: 'verband', x: 226, y: 1212, n: 1, t: 'Ein belgisches Verbandpäckchen, sauber in Wachspapier' }, { art: 'magazin', x: 700, y: 880, n: 32, t: 'Noch ein Magazin, zweiunddreißig Schuss' }, { art: 'verband', x: 200, y: 900, n: 1, t: 'Ein Verbandpäckchen' }],
  schuss: [{ x0: 220, y0: 1010, x1: 400, y1: 1310, von: [306, 954], bis: [314, 954], z: 20, zz: 13, n: 9, ruhe: 5, takt: .015, streu: .06, immer: 1, wenn: 'merk rohr_' }],
  trupps: {
    flak: [{ waffe: 'fn30', tracht: 'belg40', x: 620, y: 1210, a: 1.57, fix: 1, mut: 1, schwenk: .5, bisy: 1012 }, belg(656, 1196, null, { fix: 1, tracht: 'belg40m', bisy: 1012 })],
    baracke: [belg(232, 1150, [[200, 1290, 1], [330, 1350, 2]], { tracht: 'belg40m', mut: .7, bisy: 1012 }), belg(236, 1200, [[200, 1300, 2], [330, 1360, 2]], { mut: .7, bisy: 1012 }), belg(120, 1230, [[110, 1330, 2]], { mut: .6, tracht: 'belg40m', bisy: 1210 })],
    west: [belg(120, 60, [[180, 330, .4], [300, 460, .4]]), belg(260, 44, [[300, 200, .3], [300, 440, .3]]), belg(420, 50, [[460, 250, .4], [450, 400, .4]], { tracht: 'belg40m' }), belg(560, 60, [[600, 220, .3], [600, 470, .4]]), belg(740, 50, [[720, 330, .4], [820, 700, .3]])],
    west2: [belg(90, 50, [[180, 330, .3], [90, 690, .4]]), belg(220, 40, [[300, 200, .2], [300, 450, .3]], { granaten: 1 }), belg(380, 50, [[450, 250, .2], [450, 400, .3]]), belg(520, 50, [[600, 210, .2], [540, 620, .3]], { granaten: 1, tracht: 'belg40m' }), belg(660, 40, [[720, 330, .2], [600, 480, .3]]), belg(810, 60, [[720, 340, .3], [820, 700, .3]])],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein flak', 'ziel Hol eine Ladung aus dem Segler', 'ende 1640 bis zu den Ladungen', 'tipp gehen', 'sag kluge Raus! Raus! Zehn Minuten hat der Major gesagt, und eine ist weg!'] },
    { id: 'kalle0', wann: ['seit start 5', 'merk kalle_'], tu: ['kam kalle 700 1600', 'sag kalle Hannes! Der zweite Segler ist meiner! Ich komm rüber!'] },
    { id: 'spaet', wann: ['seit start 5', 'nicht kalle_', 'merk spaet_'], tu: ['sag noack Genau auf der Wiese. Im Gips war da Leim.'] },
    { id: 'hat', wann: ['war nimmt'], tu: ['ziel Trag die Ladung zum Werk 26, an die mittlere Scharte', 'ende 450,966 bis zur mittleren Scharte', 'tipp tragen', 'kam kluge 560 1444', 'kam noack 190 1502', 'sag noack Zwölfeinhalb Kilo. Nicht fallen lassen. Oder doch, der ist egal, hat der Zeugwart gesagt.'] },
    { id: 'mg', wann: ['seit hat 4'], tu: ['punkt', 'sag kluge Das MG in den Sandsäcken! Einer muss die beschäftigen, sonst kommt keiner über die Wiese.', 'tipp schiessen', 'rein baracke'] },
    { id: 'wurf40', wann: ['seit mg 44', 'nicht flak_'], tu: ['sag kluge Runter mit dem Kopf, ich werf eine Eierhandgranate!', 'granate 616 1204', 'kam kluge 600 1330'] }, { id: 'wurf41', wann: ['seit wurf40 3', 'nicht flak_'], tu: ['flieh flak'] },
    { id: 'flakweg', wann: ['fertig flak'], tu: ['punkt', 'merk flak_', 'kam kluge 590 1130', 'sag kluge Die sind weg. Jetzt lauf, Wieland!'] },
    { id: 'naeher', wann: ['oben 1240'], tu: ['kam noack 250 1174', 'kam kluge 590 1130'] },
    { id: 'sitzt', wann: ['angesetzt mitte 1'], tu: ['ziel Zieh den Zünder und such dir Deckung', 'sag noack Sitzt! Abreißen, und dann weg! Zehn Sekunden!', 'tipp zuender'] },
    { id: 'brennt1', wann: ['war zuendet'], tu: ['ende 1130 in Deckung', 'sag kluge Köpfe runter! Mund auf!'] },
    { id: 'eins', wann: ['getan mitte'], tu: ['punkt', 'ziel Warte, bis der Rauch weg ist', 'ende 1190 zu den anderen', 'sag noack Neun, zehn. Wie im Buch.'] },
    { id: 'eins2', wann: ['seit eins 5'], tu: ['sag kluge Werk 26 erledigt. Zigarette?'] },
    { id: 'wieder', wann: ['seit eins 10'], tu: ['merk rohr_', 'sag noack Die schießt! Die linke schießt wieder!'] },
    { id: 'gross', wann: ['seit wieder 4'], tu: ['punkt', 'merk gross_', 'ziel Trag die große Ladung an die linke Scharte. Es sind zwei Hälften', 'ende 310,966 bis zur linken Scharte', 'sag kluge Die Fünfziger! Liegt in der Mulde rechts vom Weg. Und nicht vor dem Rohr herumlaufen, geh an der Wand lang!', 'tipp gross'] },
    { id: 'halb', wann: ['angesetzt links 1'], tu: ['sag noack Ich hab die andere Hälfte! Ich komm!', 'kam noack 366 966'] },
    { id: 'halb2', wann: ['seit halb 6', 'nicht ganz_'], tu: ['merk ganz_', 'helfer links', 'sag noack Fünfundzwanzig Kilo. Und meine Mutter sagt, ich trag nie was raus.', 'ziel Zieh den Zünder und such dir Deckung', 'kam noack 640 1010'] },
    { id: 'halbselbst', wann: ['angesetzt links 2'], tu: ['merk ganz_', 'kam noack 640 1010', 'ziel Zieh den Zünder und such dir Deckung'] },
    { id: 'zwei', wann: ['getan links'], tu: ['punkt', 'vergiss rohr_', 'ziel Sieh nach, was von der Scharte übrig ist', 'ende 310,966 bis zum Loch', 'sag kluge Jetzt ist Ruhe. Geh nachsehen, Wieland.'] },
    { id: 'kalle1', wann: ['seit zwei 3', 'merk kalle_'], tu: ['kam kalle 250 970', 'sag kalle Genau wie im Gips. Nur dass im Gips keiner gehustet hat.'] },
    { id: 'loch', wann: ['getan links', 'nah 310 968 62', 'seit zwei 2', 'nicht traegt'], tu: ['blatt loch'] },
    { id: 'schacht', wann: ['merk dach_schacht'], tu: ['stuerz 270 850 352 900 30', 'schlag 1', 'sag noack Da hustet jetzt keiner mehr.'] },
    { id: 'kuppel', wann: ['seit loch .5'], tu: ['punkt', 'merk kuppel_', 'ziel Zwei Kuppeln im Norden, aber nur noch eine Ladung', 'ende 460,560 zu den Kuppeln', 'sag kluge Da oben sind noch zwei dicke Kuppeln. Wir haben eine Ladung. Such dir eine aus, aber die richtige!', 'tipp klopfen', 'kam noack 240 750', 'kam kluge 690 760'] },
    { id: 'blech', wann: ['merk klopf_kuppell'], tu: ['merk dach_blech', 'sag noack Blech? Ein halbes Jahr haben wir die im Gips gesprengt!'] },
    { id: 'falsch', wann: ['getan kuppell'], tu: ['merk dach_attrappe', 'vergiss dach_blech', 'sag kluge Das ist weggeflogen wie ein Hut. Das war ein Hut!', 'merk fertig_'] },
    { id: 'richtig', wann: ['getan kuppelr'], tu: ['merk dach_kuppel', 'sag noack Die guckt keinem mehr nach.', 'merk fertig_'] },
    { id: 'zulang', wann: ['seit kuppel 75'], tu: ['merk fertig_'] },
    { id: 'gegen', wann: ['merk fertig_'], tu: ['punkt', 'rein west', 'ziel Sie kommen herauf. Halt das Dach', 'ende 700 bis zu den Mulden vor dem Draht', 'sag kluge Bewegung am Nordhang! Das sind keine von uns!', 'tipp gegen', 'kam noack 190 700', 'kam kluge 700 700'] },
    { id: 'eigen', wann: ['seit gegen 12'], tu: ['granate 420 300', 'sag noack Die schießen auf ihr eigenes Dach!'] }, { id: 'eigen2', wann: ['seit gegen 16'], tu: ['granate 580 560'] }, { id: 'eigen3', wann: ['seit gegen 20'], tu: ['granate 280 660'] }, { id: 'eigen4', wann: ['seit gegen 25'], tu: ['granate 500 440'] },
    { id: 'ruhe1', wann: ['fertig west'], tu: ['merk welle_'] }, { id: 'ruhe1b', wann: ['seit gegen 50'], tu: ['flieh west', 'merk welle_'] },
    { id: 'pause', wann: ['merk welle_'], tu: ['punkt', 'ziel Verbinde, wen es erwischt hat. Sie kommen wieder', 'sag kluge Magazin wechseln. Trinken. Das war die Vorspeise.'] },
    { id: 'gegen2', wann: ['seit pause 16'], tu: ['rein west2', 'ziel Halt das Dach', 'sag noack Da sind sie wieder. Mehr.', 'granate 360 520'] }, { id: 'eigen5', wann: ['seit gegen2 6'], tu: ['granate 640 380'] }, { id: 'eigen6', wann: ['seit gegen2 11'], tu: ['granate 240 420'] },
    { id: 'ruhe2', wann: ['fertig west2'], tu: ['merk aus_'] }, { id: 'ruhe2b', wann: ['seit gegen2 58'], tu: ['flieh west2', 'merk aus_'] },
    { id: 'witzig', wann: ['merk aus_'], tu: ['frieden alle', 'ziel Es ist vorbei. Fürs Erste', 'sag kluge Hört ihr das? Noch ein Segler. Der Chef ist da, zweieinhalb Stunden zu spät.'] },
    { id: 'schluss', wann: ['seit witzig 6'], tu: ['aus dach'] },
    { id: 'ohr', wann: ['war zunah'], tu: ['merk dach_ohr', 'sag kluge Wieland! WIELAND! Hörst du mich?'] },
    { id: 'verb', wann: ['war verband'], tu: ['merk verb_'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Neben dem Segler liegt eine Ladung, dort erscheint unten ein Knopf.', 'W A S D: gehen. Neben dem Segler liegt eine Ladung, E nimmt sie auf.'],
    tragen: ['Mit der Ladung im Arm kannst du nicht rennen und nicht schießen. Wer zielt oder sich hinlegt, legt sie ab und kann sie wieder aufheben.', 'Mit der Ladung im Arm kannst du nicht rennen und nicht schießen. Wer zielt (Maustaste) oder sich hinlegt (Leertaste), legt sie ab und kann sie wieder aufheben (E).'],
    schiessen: ['Rechter Daumen: zielen, Loslassen gibt einen kurzen Feuerstoß. In den Mulden bist du sicher, wenn du liegst.', 'Maustaste halten: zielen. Loslassen gibt einen kurzen Feuerstoß. In den Mulden bist du sicher, wenn du liegst (Leertaste).'],
    zuender: ['ZÜNDER ZIEHEN, dann hast du zehn Sekunden. Der gestrichelte Kreis zeigt, wie weit es reicht. Eine Mulde schützt, freies Feld nicht.', 'E zieht den Zünder, dann hast du zehn Sekunden. Der gestrichelte Kreis zeigt, wie weit es reicht. Eine Mulde schützt, freies Feld nicht.'],
    gross: ['Die linke Scharte schießt mit Kartätschen geradeaus. Geh rechts vorbei bis an die Betonwand und dann an ihr entlang.', 'Die linke Scharte schießt mit Kartätschen geradeaus. Geh rechts vorbei bis an die Betonwand und dann an ihr entlang.'],
    klopfen: ['Die letzte Ladung liegt rechts neben dem Werk. An jeder Kuppel kannst du vorher KLOPFEN und hören, was darunter ist.', 'Die letzte Ladung liegt rechts neben dem Werk. An jeder Kuppel kannst du vorher klopfen (E) und hören, was darunter ist.'],
    gegen: ['Leg dich in eine Mulde. Wer liegt, trifft besser und wird schlechter getroffen. Verwundete Kameraden kannst du verbinden.', 'Leg dich in eine Mulde (Leertaste). Wer liegt, trifft besser und wird schlechter getroffen. Verwundete Kameraden kannst du verbinden (V).'],
  },
  ausgaenge: ['dach', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Noack zieht dich in die Mulde neben den Segler. Von da siehst du nur noch den Himmel.'] }, ende: { y: 1640, t: 'bis zu den Ladungen' },
  zahlen: S => ({ verbunden: S.kamheil || 0 }), bericht(S, w, aus) { if (S.kamheil) w.dach_verbunden = 1; },
  rufen: { horch: ['Qu’est-ce que c’est ?'], alarm: ['Là ! Les Allemands !', 'Feu !', 'Sur le toit !'], bombe: ['Grenade !'], verloren: ['Où est-il ?'], laden: ['Je recharge !'], vor: ['Couvrez-moi !', 'En avant !'], unten: ['À terre !'], haende: ['Ne tirez pas !', 'Je me rends !'], weg: ['Repliez-vous !', 'Au bois !'] },
  rufe: { kamwund: ['noack: Aua. Nur der Arm. Der linke, den brauch ich nicht.', 'kluge: Streifschuss. Weiter.'], kamaus: ['kluge: Einer liegt! Verbinden!'], verband: ['noack: Danke. Sie machen das besser als landen.'], wund: ['kluge: Wieland, du blutest!'], gefallen: ['noack: Einer liegt.', 'kluge: Weiter! Nicht hinsehen!'], ruft: [] },
  szenen: {
    loch: `
@ huegel | kluge40 l nah helm | explosion 70 60 s60 | du r nah helm
> Wo die Scharte war, ist ein Loch, so groß wie eine Kellertür. Es riecht nach verbranntem Haar. Dahinter geht ein Schacht hinunter, und von unten kommt Rauch und mit dem Rauch ein Geräusch.
> Es hustet jemand. Dann hustet noch einer. Dann sagt eine junge Stimme ganz deutlich ein Wort, das in jeder Sprache gleich klingt.
kluge40: Der Aufzugsschacht. Da geht es siebzehn Meter runter, direkt zu den Granaten. Im Gips haben wir da jedes Mal eine hineingeworfen.
> Er hält dir eine geballte Ladung hin. Er ist zweiundzwanzig, und er sieht dabei auf deine Hand und nicht in dein Gesicht.
?? Kluge will, dass ihr eine Sprengladung in den Schacht werft, so wie ihr es geübt habt. Unten sitzen Leute. Was machst du?
? Sie hinunterwerfen. So haben wir es geübt. {dach_schacht, schuld +2} -> wirft
? Hinunterrufen, dass sie weg sollen, und dann erst werfen. {dach_ruf} -> ruft
? Kluge die Ladung aus der Hand nehmen und sie neben das Loch legen. {dach_still} -> still
:wirft
> Du zählst bis sieben. Unten schlägt eine Tür, dann hebt sich der Boden ein kleines Stück, als hätte jemand darunter Luft geholt.
> Danach hustet niemand mehr. Kluge nickt und sagt: Wie im Gips. Er sagt es so leise, dass er es noch einmal sagen muss.
-> ende
:ruft
held: Raus da! Weg! Allez, weg! Es kommt noch eine!
> Unten ist es einen Augenblick still. Dann laufen Schritte, viele Schritte, Eisen auf Eisen, und eine schwere Tür fällt zu.
> Du zählst bis zwanzig statt bis sieben. Kluge zählt mit und verzieht das Gesicht. Dann wirfst du.
kluge40: Das schreib ich nicht in den Bericht. Aber ich hab es auch nicht gehört. Ich bin nämlich taub.
-> ende
:still
kluge40: Was wird das? Das ist ein Befehl.
held: Die schießen nicht mehr.
> Er sieht das Loch an und dann die Ladung im Gras. Dann hebt er sie auf, steckt sie in den Beutel zurück und spuckt aus.
kluge40: Wenn da nachher einer rauskommt, Wieland, dann ist das deiner.`,
  },
};
/* ===== Einsatz „Siebzehn Meter tiefer“, Eben-Emael, 10. Mai 1940, am Vormittag =====
   Belegt: Durch die aufgesprengten Scharten stiegen Trupps in die Werke Maastricht 1 und 2 und schossen in die Treppenhäuser hinunter. Unten verschloss die Besatzung den Zugang: zwei schwere Stahltüren, dahinter eiserne Träger in Nuten, zwischen den Türen Sandsäcke. An den Türen sprengten die Deutschen mit Hohlladungen.
   Weiter hinein kamen sie nicht, die Festung ergab sich erst am 11. Mai gegen 12.30 Uhr, als draußen das Pionierbataillon 51 stand. In den Gängen saßen etwa 750 Mann. (Wikipedia „Battle of Fort Eben-Emael“, tracesofwar.com „Bunker Maastricht 1“.)
   Erfunden: Hannes, Kluge, Noack, der Kanonier Jules Remacle und sein Bruder Lambert, das Gespräch durch die Tür und der Takt der Träger. Für das Werk 26 ist nicht überliefert, dass jemand hinabstieg.
   Drei Teile der Karte: Geschützraum (unten), Treppenhaus, Gang mit der Stahltür (oben). An der Tür kann man HORCHEN: Fünfzehn Sekunden lang setzen sie dahinter Träger ein, fünfzehn holen sie neue. Der Zünder braucht zwölf. Wer die Tür sprengt und wann, ist seine Sache; dass die zweite Tür hält, steht fest. */
const liegt40_ = (id, x, y, a, o = {}) => ({ id, waffe: 'k98', tracht: 'belg40m', fried: 1, fix: 1, liegt: 1, lage: 'liegt', x, y, a, ...o });
EINSAETZE.werk = {
  id: 'werk', name: 'Siebzehn Meter tiefer', ort: 'Fort Eben-Emael, im Innern', wann: '10. Mai 1940, am Vormittag', mond: [.34, .34, 9], schwer: 'verwundet',
  zonen: [[0, 0, 620, 640], [0, 700, 620, 1260], [0, 1320, 620, 1900]],
  fuer: L => ({ ...L.wenn('kalle.lebt & kalle_gelehrt') && { kalle_: 1 }, ...L.hat('dach_ruf') && { gerufen_: 1 } }),
  karte: {
    w: 620, h: 1900, saat: 1026, wellen: [[190, .4], [64, .3], [21, .2]], beton: [[0, 0, 620, 640], [0, 700, 620, 1260], [0, 1320, 620, 1900]], stufen: [[470, 1336, 604, 1440], [16, 1124, 150, 1244], [420, 840, 604, 1112], [16, 716, 150, 800], [262, 540, 358, 624]],
    schutt: [[60, 1790, 196, 1884, 24], [30, 940, 190, 1010, 18]], damm: [{ p: [[436, 806], [588, 806]], b: 12, h: 11 }],
    kasten: [
      /* Geschützraum: das linke Rohr liegt am Boden, dort ist das Loch */
      [0, 1320, 620, 1336, 60, 'beton40'], [0, 1336, 16, 1900, 60, 'beton40'], [604, 1336, 620, 1900, 60, 'beton40'], [16, 1884, 84, 1900, 60, 'beton40'], [172, 1884, 604, 1900, 60, 'beton40'], [276, 1796, 344, 1876, 30, 'kanone40'], [456, 1796, 524, 1876, 30, 'kanone40'],
      [450, 1336, 466, 1470, 60, 'beton40'], [16, 1360, 58, 1500, 30, 'mun40'], [16, 1600, 58, 1720, 30, 'mun40'], [562, 1530, 604, 1700, 30, 'mun40'], [262, 1336, 352, 1400, 60, 'lift40'], [196, 1610, 250, 1640, 14, 'kiste40'], [380, 1560, 430, 1586, 14, 'kiste40'],
      /* Treppenhaus: Es geht außen herum, links ist die Treppe verschüttet */
      [0, 700, 620, 716, 60, 'beton40'], [0, 716, 16, 1260, 60, 'beton40'], [604, 716, 620, 1260, 60, 'beton40'], [16, 1244, 604, 1260, 60, 'beton40'], [190, 850, 420, 1112, 60, 'beton40'], [16, 1010, 190, 1026, 40, 'sperre'], [240, 1210, 290, 1244, 24, 'kiste40'],
      /* Gang: vorn die Tür, links und rechts je eine Nische, die der Druck nicht erreicht */
      [0, 0, 620, 16, 60, 'beton40'], [0, 16, 180, 330, 60, 'beton40'], [440, 16, 620, 226, 60, 'beton40'], [180, 60, 262, 80, 60, 'beton40'], [358, 60, 440, 80, 60, 'beton40'], [262, 58, 358, 82, 60, 'stahl40'], [0, 330, 16, 640, 60, 'beton40'], [604, 226, 620, 640, 60, 'beton40'], [16, 454, 180, 640, 60, 'beton40'], [440, 350, 604, 640, 60, 'beton40'], [180, 624, 262, 640, 60, 'beton40'], [358, 624, 440, 640, 60, 'beton40'],
      [524, 238, 596, 300, 30, 'motor40'], [24, 400, 70, 446, 24, 'kiste40'], [190, 200, 214, 262, 18, 'kiste40'],
    ],
  },
  held: { x: 128, y: 1800, a: -1.57, tracht: 'held40', waffe: 'mp38', mag: 32, vorrat: 64, granaten: 1, verband: 2, druck: 0, liegt: 0, lage: 'steht' },
  lampen: [[310, 1500, 52, .62, 330], [96, 1220, 46, .3, 190], [512, 980, 50, .85, 260], [84, 760, 46, .3, 200], [310, 330, 48, .5, 330, 1], [310, 560, 46, .3, 200]],
  kameraden: [{ id: 'kluge', x: 180, y: 1760, tracht: 'kluge40', waffe: 'k98' }, { id: 'noack', x: 110, y: 1840, tracht: 'noack40', waffe: 'k98' }, { id: 'kalle', x: 150, y: 1860, tracht: 'kalle40', waffe: 'k98', fort: 1 }],
  stimmen: { tuer: ['Hinter der Tür', 310, 70], jules: ['Der Kanonier', 118, 1546] },
  ladung: { reich: 560, lunte: 12, kisten: [{ id: 'g1', x: 222, y: 1660, art: 'gross', n: 2 }], ziele: [{ id: 'tuer', x: 324, y: 108, r: 34, art: 'gross', n: 2, name: 'Stahltür', am: [-10, -16], reich: 560, wenn: 'merk unten_', loch: [264, 58, 356, 82, 7] }] },
  arbeit: [
    { id: 'jules', x: 110, y: 1552, r: 44, dauer: 4, takt: .9, laut: 0, knopf: 'VERBINDEN', b: 'heben' },
    { id: 'schalter', x: 404, y: 1176, r: 42, dauer: .6, takt: .3, laut: 20, knopf: 'LICHT AUS', b: 'heben', wenn: 'nicht treppe_' },
    { id: 'horch', x: 226, y: 106, r: 38, dauer: 999, takt: 60, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'nicht laut_' }, { id: 'klopf', x: 404, y: 106, r: 38, dauer: 1.6, takt: .32, laut: 60, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht laut_' },
  ],
  dinge: [{ art: 'verband', x: 590, y: 1500, n: 1, t: 'Ein Verbandkasten an der Wand. Auf dem Deckel steht eine Liste mit Namen und Blutgruppen' }, { art: 'magazin', x: 40, y: 1226, n: 32, t: 'Ein Magazin, das einer von euch verloren hat' }],
  trupps: {
    wund: [liegt40_('jules', 110, 1536, .6)],
    treppe: [{ waffe: 'k98', tracht: 'belg40', x: 540, y: 778, a: 1.57, fix: 1, mut: 1, schwenk: .2, geht: 1 }, { waffe: 'k98', tracht: 'belg40m', x: 480, y: 776, a: 1.57, fix: 1, mut: .8, schwenk: .2, geht: 1 }],
    traeger: [{ waffe: 'k98', tracht: 'belg40m', x: 290, y: 210, a: -1.57, fried: 1, fix: 1, geht: 1, mut: .2 }, { waffe: 'k98', tracht: 'belg40', x: 334, y: 190, a: -1.57, fried: 1, fix: 1, geht: 1, mut: .2 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein wund', 'ziel Nimm die große Ladung und such die Treppe', 'ende 222,1660 bis zur Ladung', 'tipp gehen', 'kam kluge 330 1700', 'kam noack 270 1720', 'sag kluge Kein Licht, kein Laut, kein Geschütz. Die sind alle hinunter. Runter, bevor sie unten zumachen!'] },
    { id: 'kalle0', wann: ['seit start 4', 'merk kalle_'], tu: ['kam kalle 160 1720', 'sag kalle Im Gips war hier eine Leiter. Eine Leiter! Das ist ein ganzes Haus!'] },
    { id: 'stoehnt', wann: ['nah 110 1536 210'], tu: ['sag jules Aidez-moi … Hilfe. Bitte.'] },
    { id: 'jules2', wann: ['getan jules'], tu: ['merk werk_verband', 'blatt jules'] },
    { id: 'hat', wann: ['war nimmt'], tu: ['ziel Trag die Ladung die Treppe hinunter', 'ende 536,1400 bis zur Treppe', 'sag noack Ich nehm die andere Hälfte. Fünfundzwanzig Kilo jeder, wie die Wassereimer daheim.', 'kam noack 440 1520', 'kam kluge 500 1500'] },
    { id: 'zu_b', wann: ['nah 536 1384 44'], oft: 1.5, tu: ['setz 84 1164', 'kam kluge 60 1200 gleich -.4', 'kam noack 120 1216 gleich -.4', 'merk haus_'] },
    { id: 'zurueck_a', wann: ['nah 40 1226 22'], oft: 1.5, tu: ['setz 536 1448', 'kam kluge 500 1500 gleich', 'kam noack 540 1500 gleich'] },
    { id: 'haus', wann: ['merk haus_'], tu: ['punkt', 'rein treppe', 'ziel Hinunter. Rechts brennt Licht', 'ende 84,760 bis zum unteren Absatz', 'sag kluge Halt. Da vorn brennt eine Lampe, und wo eine Lampe brennt, wartet einer.', 'tipp licht'] },
    { id: 'dunkel', wann: ['getan schalter'], tu: ['lampe 2 aus', 'merk dunkel_', 'sag treppe La lumière ! Qui a éteint ?', 'mond .22'] },
    { id: 'dunkel2', wann: ['seit dunkel 7', 'nicht treppe_'], tu: ['frieden treppe', 'geh treppe 84 748', 'sag treppe On descend ! Fermez la porte !', 'merk treppe_'] },
    { id: 'frei', wann: ['fertig treppe'], tu: ['merk treppe_', 'kam kluge 500 1080', 'kam noack 470 1180'] },
    { id: 'nach', wann: ['merk treppe_'], tu: ['kam kluge 520 1100', 'kam noack 480 1190'] },
    { id: 'zu_c', wann: ['nah 84 748 40', 'merk treppe_'], oft: 1.5, tu: ['setz 310 566', 'merk unten_', 'kam kluge 280 600 gleich', 'kam noack 340 604 gleich'] },
    { id: 'zurueck_b', wann: ['nah 310 622 24'], oft: 1.5, tu: ['setz 120 800', 'kam kluge 60 800 gleich', 'kam noack 180 780 gleich'] },
    { id: 'unten', wann: ['merk unten_'], tu: ['punkt', 'rein traeger', 'ziel Leise', 'sag kluge Da! Zwei!'] },
    { id: 'traeger1', wann: ['seit unten 1.6'], tu: ['geh traeger 310 98', 'sag traeger Ils sont là ! Fermez !', 'merk weglauf_'] },
    { id: 'zu', wann: ['seit unten 5'], tu: ['fort traeger', 'schlag 1', 'ziel Setz die Ladung an die Tür. Zwei Hälften', 'ende 324,108 bis zur Tür', 'sag noack Zu. Und jetzt bauen sie dahinter. Hörst du das?', 'tipp horchen', 'kam kluge 250 470', 'kam noack 290 330'] },
    { id: 'takt', wann: ['seit zu 1'], tu: ['merk takt_'] },
    { id: 'h0', wann: ['tut horch', 'phase takt 30 0 6', 'nicht weg_'], oft: 5.4, tu: ['sag tuer Schritte, viele. Etwas Schweres wird gezogen. Eisen auf Beton.', 'merk gehorcht_'] },
    { id: 'h1', wann: ['tut horch', 'phase takt 30 6 12', 'nicht weg_'], oft: 5.4, tu: ['sag tuer « Pousse, Lambert, pousse ! » Der Träger fällt in die Nut.', 'merk gehorcht_', 'merk name_'] },
    { id: 'h2', wann: ['tut horch', 'phase takt 30 12 15', 'nicht weg_', 'nicht bleib_'], oft: 4, tu: ['sag tuer « Encore une ! » Sie laufen weg, den nächsten holen.', 'merk gehorcht_'] },
    { id: 'h3', wann: ['tut horch', 'phase takt 30 15 27', 'nicht weg_', 'nicht bleib_'], oft: 5.4, tu: ['sag tuer Nichts. Nur ein Lüfter.', 'merk gehorcht_', 'merk leer_'] },
    { id: 'h4', wann: ['tut horch', 'phase takt 30 27 30', 'nicht weg_', 'nicht bleib_'], oft: 4, tu: ['sag tuer Weit hinten Schritte. Sie kommen wieder.', 'merk gehorcht_'] },
    { id: 'h5', wann: ['tut horch', 'merk weg_'], oft: 6, tu: ['sag tuer Nichts. Kein Schritt. Kein Lüfter.', 'merk gehorcht_'] },
    { id: 'h6', wann: ['tut horch', 'merk bleib_', 'phase takt 30 12 30'], oft: 6, tu: ['sag tuer Jemand atmet. Ganz nah, auf der anderen Seite.', 'merk gehorcht_'] },
    { id: 'sagt1', wann: ['seit h3 1', 'merk leer_'], tu: ['sag kluge Zwölf Sekunden hat der Zünder. Rechne dir selber aus, wer dann dasteht.'] },
    { id: 'klopft', wann: ['getan klopf'], tu: ['blatt tuer'] },
    { id: 'gew', wann: ['merk werk_gewarnt'], tu: ['merk weg_'] }, { id: 'dro', wann: ['merk werk_droht'], tu: ['merk bleib_', 'sag tuer « Tous à la porte ! »'] },
    { id: 'halb', wann: ['angesetzt tuer 1'], tu: ['kam noack 372 150', 'sag noack Halt fest. Jetzt meine.'] },
    { id: 'halb2', wann: ['seit halb 3', 'nicht ganz_'], tu: ['merk ganz_', 'helfer tuer', 'ziel Zieh den Zünder, wann du willst, und dann in eine Nische', 'tipp nische', 'kam noack 540 320', 'kam kluge 60 380'] },
    { id: 'ganz2', wann: ['angesetzt tuer 2'], tu: ['merk ganz_'] },
    { id: 'brennt', wann: ['war zuendet'], tu: ['merk laut_', 'ende 100,390 in Deckung', 'sag kluge Weg von der Tür! In die Nische!'] },
    { id: 'bumm', wann: ['getan tuer', 'nicht weg_', 'nicht werk_leer', 'phase takt 30 0 15'], tu: ['merk werk_tot'] },
    { id: 'bumm2', wann: ['getan tuer', 'nicht weg_', 'nicht werk_leer', 'merk bleib_'], tu: ['merk werk_tot'] },
    { id: 'bumm3', wann: ['getan tuer', 'nicht werk_tot'], tu: ['merk werk_leer'] },
    { id: 'staub', wann: ['getan tuer'], tu: ['punkt', 'lampe 4 aus', 'mond .26', 'ziel Sieh nach, wie weit es geht', 'ende 310,96 bis zum Loch', 'sag noack Ist noch jemand da? Sagt einer was!'] },
    { id: 'hinter', wann: ['getan tuer', 'nah 310 104 46', 'seit staub 2'], tu: ['blatt hinter'] },
    { id: 'feucht', wann: ['merk werk_feucht'], tu: ['merk laut_', 'ziel Hinauf. Hier ist nichts mehr zu tun', 'ende 310,616 bis zur Treppe', 'kam kluge 300 560', 'kam noack 330 520'] },
    { id: 'aus1', wann: ['seit hinter 1'], tu: ['aus werk'] }, { id: 'aus2', wann: ['seit feucht 3', 'nah 310 610 60'], tu: ['aus oben'] },
    { id: 'draengt', wann: ['seit zu 75', 'nicht laut_'], tu: ['sag kluge Willst du da einziehen, Wieland?'] },
    { id: 'ohr', wann: ['war zunah'], tu: ['merk dach_ohr', 'sag kluge Wieland! WIELAND! Hörst du mich?'] },
  ],
  tipps: {
    gehen: ['Links an der Wand liegt ein Verwundeter, in der Mitte die Ladung. Bei beidem erscheint unten ein Knopf.', 'Links an der Wand liegt ein Verwundeter, in der Mitte die Ladung. Bei beidem hilft E.'],
    licht: ['An der Wand links vom Licht ist ein Schalter. Im Dunkeln treffen die Leute oben an den Sandsäcken nichts. Du aber auch nicht.', 'An der Wand links vom Licht ist ein Schalter (E). Im Dunkeln treffen die Leute oben an den Sandsäcken nichts. Du aber auch nicht.'],
    horchen: ['Links neben der Tür kannst du HORCHEN: Wer steht dahinter, und wann holen sie den nächsten Träger? Rechts kannst du KLOPFEN. Vor der Tür selbst setzt du die Ladung an.', 'Links neben der Tür kannst du mit E horchen: Wer steht dahinter, und wann holen sie den nächsten Träger? Rechts kannst du klopfen. Vor der Tür selbst setzt du die Ladung an.'],
    nische: ['Zwölf Sekunden vom Zünder bis zum Knall. Die Nischen links und rechts im Gang schützen, der Gang selbst nicht.', 'Zwölf Sekunden vom Zünder bis zum Knall. Die Nischen links und rechts im Gang schützen, der Gang selbst nicht.'],
  },
  ausgaenge: ['werk', 'oben', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Kluge zieht dich an den Hosenträgern die Treppe hinauf, Stufe für Stufe. Die Lampe unten geht aus, dann wieder an.'] }, ende: { y: 1660, t: 'bis zur Ladung' },
  rufen: { horch: ['Qui est là ?'], alarm: ['Ils descendent !', 'Feu !'], bombe: ['Grenade !'], verloren: ['Je ne vois rien !'], laden: ['Je recharge !'], vor: ['En bas !'], unten: ['Attention !'], haende: ['Ne tirez pas !'], weg: ['On se replie !'] },
  rufe: { kamwund: ['noack: Aua. Schon wieder ich.'], kamaus: ['kluge: Einer liegt! Verbinden!'], wund: ['kluge: Wieland, du blutest!'], gefallen: ['noack: Der ist hin.'] },
  szenen: {
    jules: `
@ keller nacht +schutt | jules40 m sitzt traurig | du l kniet
> Es ist ein Kanonier, vielleicht zwanzig, mit einem Splitter in der Schulter. Er hält beim Verbinden so still, als dürfte er sonst nicht mehr mitmachen.
jules40: Remacle, Jules. Aus Lüttich. Mein Großvater war Deutscher. Er hat es nie gern gesagt.
{wenn gerufen_}jules40: Jemand hat „weg“ gerufen, durch das Loch. Da sind sie alle gelaufen. Alle bis auf mich, ich war zu langsam.
jules40: Unten an der Tür ist mein Bruder. Lambert. Er ist siebzehn, er hat bei der Musterung gelogen. Er trägt die Balken.
> Er sieht die Ladung neben dir an und dann dich. Er fragt nicht. Er macht nur die Augen zu.`,
    tuer: `
@ keller nacht | du m nah helm
> Du klopfst mit dem Griff der Pistole gegen den Stahl. Dreimal. Dahinter hört sofort alles auf, das Schieben, das Rufen, sogar der Husten.
> Dann klopft es zurück. Dreimal, genauso schnell. Eine Stimme, sehr jung, sehr nah.
stimme40: Wer ist da? C’est qui ?
?? Hinter der Tür stehen Männer und warten auf eine Antwort. Die Ladung ist für diese Tür bestimmt. Was sagst du ihnen?
? „Wir sprengen. Geht weg von der Tür, alle.“ {werk_gewarnt} -> warnt
{wenn werk_verband}? „Lambert? Jules lebt. Er ist verbunden. Nimm die anderen und geh.“ {werk_gewarnt, werk_lambert} -> lambert
? „Macht auf und ergebt euch, sonst fliegt ihr in die Luft!“ {werk_droht} -> droht
? Nichts. Die Hand wieder von der Tür nehmen. -> nichts
? Nichts sagen und Kluge erklären, der Zünder sei nass geworden. {werk_feucht} -> feucht
:warnt
stimme40: Combien de temps ?
held: Zwei Minuten.
> Du hast nicht mit Kluge darüber geredet. Hinter der Tür läuft jemand, dann laufen alle. Kluge steht neben dir und sagt nichts, und das ist bei ihm viel.
-> ende
:lambert
> Hinter der Tür ist es so lange still, dass du glaubst, sie sind schon fort.
stimme40: Er lebt? Sie schwören?
held: Er sitzt oben und friert. Geh jetzt.
> Etwas rutscht am Stahl herunter, vielleicht eine Hand. Dann ruft die Stimme etwas nach hinten, sehr laut und sehr hoch, und alle laufen.
-> ende
:droht
> Einen Augenblick lang geschieht nichts. Dann lacht drüben einer. Und dann ruft einer, und es kommen Stiefel gelaufen, aber sie laufen nicht weg, sie laufen her.
kluge40: Großartig. Jetzt stehen sie alle dahinter.
-> ende
:nichts
> Es klopft noch einmal. Dann, etwas leiser, zum dritten Mal. Dann nimmt drüben jemand wieder einen Balken auf.
-> ende
:feucht
held: Der Zünder ist nass. Der brennt nicht.
> Kluge nimmt ihn dir aus der Hand. Er hält ihn an die Lampe, und er ist trocken, das sieht jeder. Er dreht ihn ein paarmal um.
kluge40: Nass. So eine Sauerei. Na, dann machen wir von außen zu. Die kommen ja auch nicht raus.
> Er steckt ihn in die Tasche. Auf der Treppe geht er vor dir und dreht sich kein einziges Mal um.`,
    hinter: `
@ keller nacht +schutt | rauch 50 40 s50 | du m nah helm
> Die Tür hängt in einem Scharnier. Dahinter liegen Träger, Sand und Staub, so dicht, dass die Taschenlampe nur eine weiße Wand zeigt.
{wenn werk_tot}> Als er sich setzt, siehst du, dass hinter der Tür vier Männer gestanden haben. Einer hält noch immer das Ende eines Trägers. Er ist so jung, dass er sich noch nicht rasiert hat.
{wenn werk_tot & werk_verband}> Du suchst nicht nach dem Namen. Du weißt, wie er heißt.
{wenn werk_leer}> Als er sich setzt, ist niemand da. Am Boden liegen ein Handschuh und ein halbes Brot, in das jemand sehr ordentlich sein Messer gesteckt hat.
> Und hinter dem Sand, drei Schritt weiter, ist noch eine Tür. Genauso groß, genauso grau. Auf der anderen Seite schiebt schon jemand den nächsten Träger ein.
kluge40: Zwei Türen. Das hat uns der Gips auch nicht gesagt.
noack40: Wie viele sind da unten?
kluge40: Siebenhundert. Und wir sind drei. Komm, wir gehen rauf und machen den Deckel zu.`,
  },
};
/* ===== Einsatz „À terre!“, Landstraße zur Loire, 16. Juni 1940 =====
   Belegt: Im Mai und Juni 1940 flohen acht bis zehn Millionen Menschen nach Süden, zu Fuß, mit Karren, Kinderwagen und Matratzen auf dem Autodach („l’Exode“). Deutsche Flugzeuge griffen auch Straßen voller Flüchtender an, die Zahl der Toten ist nicht bekannt. Paris fiel am 14. Juni. Die Brücken über die Loire wurden in diesen Tagen von französischen Pionieren gesprengt, manche, während noch Menschen kamen.
   Die Angst vor der „Fünften Kolonne“ war groß: Wer mit fremdem Akzent sprach, wurde festgehalten. Bauern verkauften den Flüchtenden Wasser glasweise.
   Erfunden: Hannes, Madame Perrin, Odile, der Zahnarzt Lustig und sein Kinderwagen, die Straße, die Sperre und die Brücke.
   Man führt drei Leute und ruft den anderen. Wer rechtzeitig ruft, rettet die, die ihn hören; wer es bei der Sperre tut, verrät sich. Getroffene Menschen werden nicht gezeigt, nur dass sie liegen bleiben. Kinder trifft es nicht. Regeln für die Leute auf der Straße in 09-geraet.js */
const VOLK40 = ['fluecht40', 'fluecht40b', 'fluecht40c', 'fluecht40d', 'dame36c', 'herr36b', 'alter'], volk_ = (n, y0, y1, v) => Array.from({ length: n }, (_, i) => ({ volk: 1, seite: 'z', fried: 1, waffe: 'knueppel', tracht: VOLK40[(i * 3 + (y0 / 100 | 0)) % 7], x: 372 + (i * 37 + (y0 | 0)) % 84, y: y0 + (y1 - y0) * (i + .5) / n, a: -1.57, v0: v + (i * 5) % 9, bis: 30 })), PAPPEL40 = [...Array(8)].flatMap((_, i) => [[268, 2920 - i * 190, 40], [632, 2850 - i * 190, 42]]);
EINSAETZE.strasse = {
  id: 'strasse', name: 'À terre!', ort: 'Landstraße zur Loire', wann: '16. Juni 1940, am Nachmittag', mond: [.92, .8, 260], tag: 1, sonne: 1, ohne: 1, tarn: 1, scharf: .4, fang: 'gefasst', schwer: 'verwundet', wurf: { n: '', nie: 1 },
  gruppenwort: ['Bei dir:'],
  karte: {
    w: 900, h: 3000, saat: 1640, wellen: [[190, 4], [64, 1.6], [21, .6]], wiese: [[0, 0, 900, 40], [0, 300, 900, 3000]], asphalt: [[350, 330, 550, 3000]], weg: [[0, 1700, 350, 1760]], wasser: [[0, 40, 900, 300]], bruecke: [[366, 20, 534, 334]],
    graben: [{ p: [[314, 3000], [314, 1790]], b: 30, t: 14, wall: 2 }, { p: [[314, 1680], [314, 420]], b: 30, t: 14, wall: 2 }, { p: [[586, 3000], [586, 420]], b: 30, t: 14, wall: 2 }],
    trichter: [[690, 2360, 34, 13], [210, 980, 36, 14], [700, 700, 38, 14]], laub: PAPPEL40.map(([x, y, r], i) => [x, y, r, i]), beete: [[40, 2200, 210, 2560, 'kohl'], [690, 1900, 860, 2180, 'stangen']],
    kasten: [...PAPPEL40.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 40, 'stamm']),
      [486, 2220, 540, 2316, 24, 'fuhre40'], [470, 2610, 514, 2716, 24, 'auto40'], [596, 1980, 640, 2086, 24, 'auto40'], [488, 1010, 532, 1116, 24, 'auto40'], [240, 640, 284, 746, 24, 'auto40'],
      [30, 1540, 200, 1660, 60, 'haus'], [70, 1780, 180, 1850, 44, 'schuppen'], [226, 1716, 256, 1746, 18, 'brunnen'], [476, 1318, 610, 1334, 20, 'holz'], [612, 1290, 690, 1360, 34, 'bude'], [560, 1360, 604, 1390, 24, 'kiste40'],
      [350, 20, 366, 334, 26, 'gelaender'], [534, 20, 550, 334, 26, 'gelaender'], [300, 356, 344, 384, 18, 'kiste40'], [556, 356, 600, 384, 18, 'kiste40']],
  },
  held: { x: 420, y: 2900, a: -1.57, tracht: 'held40z', druck: 0, verband: 1 }, lampen: [],
  ruf: { knopf: 'RUFEN', worte: ['À terre!', 'Alle runter! À terre!', 'In den Graben! Au fossé!', 'Couchez-vous!'], r: 235, arg: .2, fremd: ['gend'], name: 'Akzent' }, strasse: { graben: [314, 586] },
  gruppen: { familie: [{ id: 'odile', tracht: 'odile40', klein: 1, kind: 1, mut: 1, v0: 104 }, { id: 'perrin', tracht: 'perrin40', v0: 58, trupp: 'perrin' }, { id: 'lustig', tracht: 'lustig40', v0: 66, trupp: 'lustig' }], wieder: [{ id: 'lustig3', tracht: 'herr36b', v0: 82, trupp: 'lustig3' }] },
  arbeit: [{ id: 'fuhre', x: 470, y: 2268, r: 40, dauer: 6, takt: 1, laut: 60, knopf: 'ANHEBEN', b: 'heben', wenn: 'merk fuhre_' }, { id: 'pumpe', x: 268, y: 1732, r: 44, dauer: 5, takt: .8, laut: 40, knopf: 'PUMPEN', b: 'heben', wenn: 'merk wasser_pumpt' }, { id: 'lustig', x: 432, y: 790, r: 44, dauer: 1.2, takt: .5, laut: 20, knopf: 'MITNEHMEN', b: 'heben', wenn: 'merk zurueck_' }],
  dinge: [], flieger: { takt: [7, 10], wenn: 'merk stuka_', typ: 'ju87', zahl: 1, laengs: 1 },
  trupps: {
    v1: volk_(9, 2500, 2860, 24), v2: volk_(10, 1900, 2380, 20), v3: volk_(8, 1380, 1760, 15), v4: volk_(10, 640, 1240, 22),
    gend: [{ waffe: 'k98', tracht: 'gend40', x: 486, y: 1352, a: 2.6, fried: 1, fix: 1, schwenk: .5 }, { waffe: 'k98', tracht: 'gend40', x: 336, y: 1304, a: 1.2, fried: 1, fix: 1, schwenk: .5 }, { waffe: 'k98', tracht: 'poilu40', x: 560, y: 1286, a: 2.2, fried: 1, fix: 1, schwenk: .4 }],
    bauer: [{ waffe: 'knueppel', tracht: 'pump40', x: 262, y: 1762, a: .3, fried: 1, fix: 1, schwenk: .3 }], fuhr: [{ waffe: 'knueppel', tracht: 'fluecht40c', x: 470, y: 2322, a: -.4, fried: 1, fix: 1, schwenk: .2 }],
    pion: [{ waffe: 'k98', tracht: 'poilu40', x: 380, y: 356, a: 1.57, fried: 1, fix: 1, schwenk: .4 }, { waffe: 'k98', tracht: 'poilu40', x: 520, y: 352, a: 1.9, fried: 1, fix: 1, schwenk: .4 }],
    lustig2: [{ waffe: 'knueppel', tracht: 'lustig40', x: 432, y: 770, a: 1.4, fried: 1, fix: 1, schwenk: .1 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['kommt familie 420 2934', 'rein v1', 'rein v2', 'rein fuhr', 'ziel Nach Süden, zur Loire', 'ende 2300 bis zur Kreuzung', 'tipp gehen', 'sag lustig Vorsicht mit dem Kinderwagen, Herr Wieland! Da ist meine Bohrmaschine drin!'] },
    { id: 'deutsch', wann: ['seit start 5'], tu: ['sag perrin Sagen Sie dem Herrn Zahnarzt, er soll nicht so laut deutsch sprechen.'] },
    { id: 'erst', wann: ['oben 2740'], tu: ['merk stuka_', 'sag odile Monsieur, was ist das für ein Vogel?', 'tipp ruf'] },
    { id: 'nach1', wann: ['ueberflogen 1', 'merk stuka_'], tu: ['punkt', 'sag perrin Weiter. Nicht hinsehen, Odile. Sieh auf den Käfig.'] },
    { id: 'fuhre', wann: ['nah 440 2330 150'], tu: ['merk fuhre_', 'sag fuhr Monsieur! Un coup de main! Nur kurz anheben, das Rad!', 'tipp fuhre'] },
    { id: 'fuhre2', wann: ['getan fuhre'], tu: ['merk strasse_fuhre', 'fort perrin', 'heil 1', 'sag fuhr Merci, mon vieux. Die Großmutter kann aufsitzen. Wir kommen gleich nach.'] },
    { id: 'hof', wann: ['oben 1960'], tu: ['punkt', 'rein v3', 'rein bauer', 'rein gend', 'ziel Links ist ein Brunnen, geradeaus eine Sperre', 'ende 1330 bis zur Sperre', 'vergiss stuka_', 'sag lustig Wasser! Da ist Wasser!'] },
    { id: 'wasser', wann: ['nah 268 1740 74', 'nicht wasser_'], tu: ['merk wasser_', 'blatt wasser'] },
    { id: 'pump2', wann: ['getan pumpe'], tu: ['merk strasse_wasser', 'sag odile Der Vogel trinkt auch!'] },
    { id: 'spricht', wann: ['nah 440 1340 210', 'nicht sperre_'], tu: ['sag lustig Herr Wieland, fragen Sie die Herren doch, ob hier ein Zug geht!', 'arg +.25', 'tipp akzent'] },
    { id: 'sperre', wann: ['nah 410 1372 66', 'nicht sperre_'], tu: ['merk sperre_', 'blatt sperre'] },
    { id: 'umweg', wann: ['oben 1290', 'nicht sperre_'], tu: ['merk sperre_', 'merk strasse_umweg', 'arg +.4', 'sag gend Hé! Vous là-bas! Halte!'] },
    { id: 'offen', wann: ['merk sperre_', 'oben 1240'], tu: ['punkt', 'rein v4', 'merk stuka_', 'ziel Kein Baum mehr. Bis zur Brücke', 'ende 330 bis zur Brücke', 'sag lustig Ab hier sind wir auf dem Teller.'] },
    { id: 'bombe1', wann: ['oben 960'], tu: ['bombe 640 720 3.4', 'bombe 470 640 4.2', 'sag held Bomben! In den Graben!'] }, { id: 'bombe2', wann: ['oben 740'], tu: ['bombe 250 470 3', 'bombe 610 420 3.8'] },
    { id: 'rad', wann: ['oben 600'], tu: ['rein pion', 'fort lustig', 'rein lustig2', 'ziel Über die Brücke, bevor sie gesprengt wird', 'ende 40 über die Loire', 'sag pion Dernier passage! In einer halben Minute geht sie hoch! Courez!'] },
    { id: 'rad2', wann: ['seit rad 2.4'], tu: ['sag lustig2 Das Rad! Herr Wieland! Das Rad ist ab!'] },
    { id: 'bruecke', wann: ['nah 450 420 90', 'nicht frage_'], tu: ['merk frage_', 'blatt bruecke'] },
    { id: 'zurueck', wann: ['merk strasse_zurueck'], tu: ['merk zurueck_', 'ziel Zurück zu Lustig, und dann laufen', 'ende 432,790 bis zu Lustig'] },
    { id: 'hatihn', wann: ['getan lustig'], tu: ['fort lustig2', 'kommt wieder 432 800', 'merk hatihn_', 'ziel Lauf!', 'ende 40 über die Loire', 'sag lustig3 Der Bohrer bleibt da. Er bleibt da! Ich hab es gesagt, ich hab es gesagt.'] },
    { id: 'eile', wann: ['seit bruecke 18', 'nicht drueben_'], tu: ['sag pion Quinze secondes!', 'schlag .2'] },
    { id: 'heran', wann: ['oben 46'], tu: ['merk drueben_', 'heil 2'] },
    { id: 'mitihm', wann: ['merk drueben_', 'merk hatihn_'], tu: ['merk strasse_lustig'] }, { id: 'ohneihn', wann: ['merk drueben_', 'nicht hatihn_'], tu: ['merk strasse_ohne'] },
    { id: 'schluss', wann: ['merk drueben_'], tu: ['aus bruecke'] },
    { id: 'hoch', wann: ['seit bruecke 34', 'nicht drueben_'], tu: ['vergiss stuka_', 'bombe 450 180 .3', 'schlag 1', 'merk weg_', 'sag held Runter!'] },
    { id: 'hoch2', wann: ['seit hoch 3'], tu: ['stuerz 366 90 534 250 14', 'ziel Die Brücke ist fort'] },
    { id: 'hoch3', wann: ['seit hoch2 2', 'merk hatihn_'], tu: ['merk strasse_lustig'] }, { id: 'ufer', wann: ['seit hoch2 3'], tu: ['aus ufer'] },
    { id: 'wund', wann: ['war volkwund'], tu: ['merk liegen_'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Odile, Madame Perrin und Herr Lustig gehen dir nach.', 'W A S D: gehen. Odile, Madame Perrin und Herr Lustig gehen dir nach.'],
    ruf: ['Die Sirene kommt vor dem Flugzeug. RUFEN, sofort: Wer dich hört, läuft in den Graben. Dann selber in den Graben und HINLEGEN.', 'Die Sirene kommt vor dem Flugzeug. R ruft: Wer dich hört, läuft in den Graben. Dann selber in den Graben und hinlegen (Leertaste).'],
    fuhre: ['Am Karren kannst du ANHEBEN. Es dauert sechs Sekunden, und du kannst jederzeit loslassen.', 'Am Karren kannst du mit E anheben. Es dauert sechs Sekunden, und du kannst jederzeit loslassen.'],
    akzent: ['Vor Gendarmen verrät dich jedes laute Wort. Der Balken oben zeigt, was sie von dir halten.', 'Vor Gendarmen verrät dich jedes laute Wort. Der Balken oben zeigt, was sie von dir halten.'],
    flieger: ['Sirene! RUFEN und in den Graben.', 'Sirene! Rufen (R) und in den Graben.'],
  },
  ausgaenge: ['bruecke', 'ufer', 'gefasst', 'verwundet'], tafel: { gefasst: ['Festgenommen', '„Il parle comme un Boche.“ Mehr braucht es nicht. Sie führen dich in den Schuppen hinter der Sperre.'], verwundet: ['Getroffen', 'Du liegst im Graben und siehst Pappeln. Eine Frau in Schwarz hält dir einen Vogelkäfig vors Gesicht, damit du nicht einschläfst.'] }, ende: { y: 2300, t: 'bis zur Kreuzung' },
  zahlen: S => ({ gewarnt: S.gewarnt_ || 0, liegen: S.volk_ || 0 }), bericht(S, w) { if ((S.gewarnt_ || 0) >= 8) w.strasse_gerufen = 1; if (S.volk_) w.strasse_liegen = 1; },
  rufen: { horch: ['Qui est-ce ?'], alarm: ['Halte !'], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { volkwund: ['perrin: Komm, Odile. Komm weiter. Er schläft.', 'lustig: Ich bin Zahnarzt. Ich bin nur Zahnarzt.'], gastwund: ['lustig: Das ist nichts. Ein Kratzer. Weiter.'], wund: ['odile: Monsieur, Sie bluten.'] },
  szenen: {
    wasser: `
@ dorf +zaun | pump40 m nah | alte40 ml muede | du r
> Der Bauer steht an seiner Pumpe wie an einer Kasse. Vor ihm stehen zwanzig Leute, und jeder hat Kleingeld in der Hand.
pump40: Deux francs le verre. Zwei Francs das Glas. Der Krieg ist teuer.
> Madame Perrin zählt ihre Münzen. Es reicht für ein Glas, und sie hält es Odile hin. Odile gibt dem Kanarienvogel davon.
?? Der Bauer verkauft Wasser aus seinem Brunnen, und die Leute haben kein Geld mehr. Er sieht dich an: Du bist der Einzige hier, der größer ist als er. Was tust du?
? Selber an den Schwengel gehen und für alle pumpen. {wasser_pumpt, arg_} -> pumpt
? Bezahlen, für euch vier, und weitergehen. -> zahlt
? Ihn fragen, was das Glas kostet, wenn die Deutschen kommen. {strasse_wasser} -> fragt
:pumpt
> Du schiebst ihn zur Seite, nicht grob, nur so, wie man einen Stuhl wegstellt. Er sagt etwas von Gendarmen. Zwanzig Leute sehen ihn an, und er sagt nichts mehr.
-> ende
:zahlt
> Acht Francs. Er beißt in jede Münze. Hinter euch rechnet eine Frau laut aus, wie oft sie ihren Ehering teilen kann.
-> ende
:fragt
pump40: Wieso? Sind sie denn schon da?
held: Morgen. Übermorgen. Die trinken umsonst.
> Er schaut die Straße hinauf. Dann nimmt er die Hand vom Schwengel und geht ins Haus. Die Pumpe lässt er stehen. Die Leute drängen sich nicht einmal, so sehr wundern sie sich.`,
    sperre: `
@ strasse +zaun | gend40 l nah | poilu40 ml helm | du r nah
gend40: Papiere.
> Du hast einen Lagerausweis aus Colombes. Darauf steht: ressortissant ennemi, feindlicher Ausländer. Die Straße ist voll von Gerüchten über Deutsche in Nonnenkleidern, die den Fliegern winken.
gend40: Sie sagen ja nichts, Monsieur. Von wo sind Sie?
?? Der Gendarm will hören, wie du sprichst. Hinter ihm steht ein Soldat mit dem Gewehr. Wie kommst du an ihm vorbei?
? Die Wahrheit sagen: Deutscher, aus Berlin, auf der Flucht vor den Deutschen. {flucht_wahr} -> wahr
{wenn strasse_fuhre}? Nichts sagen und auf Madame Perrin zeigen, die oben auf dem Karren sitzt. -> perrin
{wenn !strasse_fuhre}? Odile auf den Arm nehmen und nichts sagen. -> odile
? Auf Französisch lügen: Elsässer, aus Straßburg. -> luege
:wahr
> Er liest den Ausweis zweimal. Dann liest er Lustigs Ausweis, auf dem dasselbe steht. Hinter euch hupt es.
{wenn strasse_wasser}gend40: Die Leute vom Brunnen reden von einem Großen, der gepumpt hat. Waren Sie das?
{wenn strasse_wasser}> Er gibt dir den Ausweis zurück, gefaltet, mit der Schrift nach innen. „Den zeigen Sie besser keinem mehr“, sagt er.
{wenn !strasse_wasser}gend40: Vor Hitler geflohen. Das sagen sie alle. Warten Sie dort drüben.
{wenn !strasse_wasser}> Du wartest zwei Minuten. Dann kommt die Sirene, alles springt, und als er den Kopf wieder hebt, geht ihr schon.
-> ende
:perrin
> Madame Perrin sieht von ihrem Karren herunter wie von einer Kanzel.
perrin40: Das ist mein Neffe. Er ist taubstumm. Und der Herr mit dem Kinderwagen ist sein Arzt.
> Der Gendarm sieht den Kinderwagen an, aus dem ein Pedal ragt. Er überlegt sichtlich, ob er danach fragen will. Dann winkt er.
-> ende
:odile
> Odile hält den Käfig hoch. „Er heißt Maurice“, sagt sie. „Nach Maurice Chevalier. Aber er singt nicht mehr, seit Paris.“
> Der Gendarm beugt sich vor und pfeift dem Vogel etwas vor. Der Vogel sieht ihn an. Dann winkt er euch durch, alle vier, und Maurice zuerst.
-> ende
:luege
held: Strasbourg. Alsacien.
gend40: Ach. Ich auch. Welche Straße?
> Du sagst die einzige Straße, die es in jeder Stadt gibt. Er lächelt, und du weißt, dass er dir nicht glaubt.
{wenn strasse_wasser}> Aber neben ihm flüstert eine Frau etwas und zeigt zurück, zum Brunnen. Er seufzt und winkt.
{wenn !strasse_wasser}> Er schreibt etwas in ein Heft, sehr lange. Es kostet euch eine Viertelstunde. Dann kommt ein Oberst im Auto, der auch nach Süden will, und die Sperre geht für alle auf.`,
    bruecke: `
@ strasse rauch | poilu40 l nah helm | du r
> Der Leutnant der Pioniere hat eine Uhr in der einen Hand und die Zündmaschine in der anderen. Unter dem Geländer laufen Drähte.
poilu40: Allez, allez! Sie sind die Letzten. In dreißig Sekunden ist hier Schluss.
> Dreihundert Schritt hinter dir steht Lustig neben seinem Kinderwagen und versucht, ein Rad anzuschrauben. Er hat den Hut in den Nacken geschoben wie bei der Arbeit.
?? Lustig kommt nicht los von seiner Bohrmaschine, und die Brücke wartet nicht. Was machst du?
? Zurücklaufen und ihn holen. {strasse_zurueck}
? Odile an die Hand nehmen und über die Brücke gehen. {strasse_vor}`,
  },
};
/* ===== Einsatz „Brandwache“, Coventry, 14. auf 15. November 1940 =====
   Belegt: 515 deutsche Bomber griffen in einer hellen Vollmondnacht an, von etwa 19.20 Uhr bis zur Entwarnung um 6.15 Uhr. Zuerst fielen Leucht- und Brandbomben. Telefon, Wasser, Gas und Strom fielen früh aus, die Feuerwehr stand an leeren Hydranten. Auf der Kathedrale St. Michael wachten vier Mann, gegen zwanzig Uhr brannte ihr Dach, sie war nicht zu retten.
   Etwa 568 Menschen starben. 79 öffentliche Schutzräume gaben 33.000 Menschen Platz. Kleine Brandbomben konnte man mit Sand ersticken, wenn man in den ersten Minuten da war. (Wikipedia „Coventry Blitz“, Historic England zur Kathedrale.)
   Erfunden: Hannes in dieser Straße, die Luftschutzwartin Mrs. Alcott, der Meldejunge Dennis, der Feuerwehrmann, Mr. Finch und sein Keller, der Verlauf der Straße.
   Drei Abschnitte von unten nach oben: Sand, Wasser, Hände. Es gibt keinen Gegner, den man sieht. Was brennt und wen man findet, hängt daran, wohin man zuerst läuft. Tote werden nicht gezeigt. */
const haus40 = (y0, y1) => [[0, y0, 300, y1, 60, 'haus'], [500, y0, 800, y1, 60, 'haus']], m40 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht, x, y, a, ...o });
EINSAETZE.brandwache = {
  id: 'brandwache', name: 'Brandwache', ort: 'Coventry', wann: '14. November 1940, zwanzig vor acht am Abend', mond: [.7, .6, 200], ohne: 1, tarn: 1, scharf: .1, fang: 'verwundet', schwer: 'verwundet', wurf: { n: '', nie: 1 }, gruppenwort: ['Bei dir:'],
  karte: {
    w: 800, h: 2420, saat: 1411, wellen: [[190, 1.2], [64, .6], [21, .3]], asphalt: [[300, 0, 500, 2420], [0, 1580, 800, 1700], [0, 780, 800, 880]], pflaster: [[0, 2360, 800, 2420], [0, 420, 300, 780], [500, 460, 800, 780], [0, 1040, 300, 1080], [500, 1040, 800, 1080], [0, 2110, 300, 2160], [500, 2110, 800, 2160], [0, 1880, 300, 1930], [500, 1880, 800, 1930], [0, 1280, 300, 1330], [500, 1280, 800, 1330]],
    schutt: [[30, 430, 286, 690, 40], [520, 470, 780, 730, 40], [366, 330, 486, 430, 20]], wiese: [[0, 0, 300, 420], [500, 0, 800, 460]],
    kasten: [...haus40(2160, 2360), ...haus40(1930, 2110), ...haus40(1700, 1880), ...haus40(1330, 1580), ...haus40(1080, 1280), ...haus40(880, 1040),
      [318, 40, 482, 116, 40, 'bunker40'], [0, 60, 236, 360, 96, 'dom40'], [590, 40, 770, 200, 60, 'haus'], [312, 2050, 324, 2062, 50, 'latern36'], [476, 1810, 488, 1822, 50, 'latern36'], [312, 1450, 324, 1462, 50, 'latern36'], [448, 1130, 490, 1236, 24, 'auto38'], [306, 1620, 372, 1662, 30, 'spritze38'], [470, 780, 490, 800, 24, 'hydrant40']],
  },
  held: { x: 400, y: 2330, a: -1.57, tracht: 'held40a', druck: 0, verband: 1 },
  lampen: [], sand: { eimer: [[324, 2300], [476, 2030], [324, 1770], [476, 1640]], brenn: 25, voll: 2 },
  arbeit: [
    { id: 'schlauch', x: 400, y: 1450, r: 46, dauer: 15, takt: 3, laut: 0, knopf: 'SCHLAUCH', b: 'heben', wenn: 'merk wasser_', strahl: [270, 1240] },
    { id: 'hoer1', x: 300, y: 640, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' }, { id: 'hoer2', x: 508, y: 660, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' }, { id: 'hoer3', x: 426, y: 450, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' },
    { id: 'grab1', x: 300, y: 640, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer1' }, { id: 'grab2', x: 508, y: 660, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer2 & nicht hatsie_' }, { id: 'grab3', x: 426, y: 450, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer3 & nicht hatsie_' },
  ],
  dinge: [],
  gruppen: { keller1: [{ tracht: 'frau40' }, { tracht: 'kind34', klein: 1, kind: 1, mut: 1 }, { tracht: 'alter' }], keller2: [{ id: 'finch', tracht: 'finch40', v0: 70 }, { tracht: 'frau40' }, { tracht: 'magd38' }, { tracht: 'kind34', klein: 1, kind: 1, mut: 1 }] },
  trupps: {
    warte: [m40('warden40', 350, 2280, -.6, { id: 'alcott' })], junge: [m40('dennis40', 452, 2300, 2.4, { id: 'dennis' })],
    wehr: [m40('tommy40', 360, 1500, -.9, { id: 'tommy' }), m40('tommy40', 428, 1500, -2)], eimerkette: [m40('mann38b', 340, 1960, .2), m40('frau38', 462, 1850, 3)],
    dom: [m40('tommy40', 250, 400, -2.4), m40('tommy40', 270, 330, -2.8), m40('alter', 262, 290, 3.1)], tuer: [m40('warden40', 442, 160, 2, { id: 'tuerwart' })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein warte', 'rein junge', 'rein eimerkette', 'ziel Lösch die Brandstäbe mit Sand, bevor sie durchbrennen', 'ende 1700 die Straße hinauf', 'sag alcott Sie da! Haben Sie zwei Hände? Dann nehmen Sie einen Eimer!', 'tipp sand'] },
    { id: 's1', wann: ['seit start 3'], tu: ['stab 380 2220 0', 'stab 452 2180 1', 'stab 250 2138 2', 'sag dennis Brandbomben! Drei! Eine im Hof!'] },
    { id: 's2', wann: ['seit s1 19'], tu: ['stab 420 2000 3', 'stab 552 1906 5', 'stab 340 1950 2', 'sag alcott Weiter oben! Laufen Sie!'] },
    { id: 's3', wann: ['seit s2 21'], tu: ['stab 400 1800 5', 'stab 248 1908 4', 'stab 460 1730 5', 'stab 356 1716 4', 'sag dennis Da kommen noch welche! Das sind ja Hunderte!'] },
    { id: 'gut1', wann: ['geloescht 3'], tu: ['sag alcott Sehen Sie? Das ist wie Kuchen backen. Nur eiliger.'] }, { id: 'schlecht1', wann: ['verbrannt 1'], tu: ['sag alcott Da drin wohnt Mrs. Pratt. Wohnte. Sie ist bei ihrer Schwester, Gott sei Dank.'] },
    { id: 'spreng', wann: ['seit s3 14'], tu: ['bombe 620 1640 2.6', 'sag dennis Das war kein Brandstab! Das war eine richtige!'] },
    { id: 'wasser', wann: ['seit s3 27'], tu: ['punkt', 'merk wasser_', 'rein wehr', 'brennt 6', 'brennt 9', 'ziel Hilf am Schlauch', 'ende 400,1450 bis zur Feuerwehr', 'sag tommy Hierher! Allein kann ich ihn nicht halten! Da drüben sind noch Leute im Haus!', 'tipp schlauch'] },
    { id: 'halt1', wann: ['tut schlauch'], tu: ['sag tommy Auf die Tür! Halten Sie auf die Tür!'] },
    { id: 'raus', wann: ['seit halt1 7', 'tut schlauch'], tu: ['kommt keller1 316 1268', 'zug hin 400 1610', 'merk raus_'] },
    { id: 'druck', wann: ['getan schlauch'], tu: ['merk brand_leute', 'merk trocken_', 'sag tommy Der Druck fällt. Das war’s. Das ist alles Wasser, das Coventry noch hat.'] },
    { id: 'ohne', wann: ['seit wasser 46', 'nicht trocken_'], tu: ['merk trocken_', 'lass schlauch', 'sag tommy Kein Wasser mehr! Der Schlauch ist leer!'] },
    { id: 'wand', wann: ['merk trocken_'], tu: ['faellt 300 1340 384 1430 14 7', 'ziel Die Straße hinauf, zum Schutzraum. Vorsicht, die Mauer links', 'ende 440,900 bis zur Kreuzung', 'vergiss wasser_'] },
    { id: 'kreuz', wann: ['oben 1060', 'merk trocken_'], tu: ['punkt', 'rein dom', 'rein tuer', 'brennt 13', 'ziel Unter den Trümmern sind Leute. Geh an einen Haufen und horch', 'ende 400,560 bis zu den Trümmern', 'merk haende_', 'sag dennis Mister! Da oben sind drei Häuser weg! In einem hat es geklopft!', 'tipp horch', 'bombe 700 830 3.2'] },
    { id: 'dom', wann: ['seit kreuz 5'], tu: ['sag tommy Die Kathedrale brennt. Seit acht schon. Da ist auch kein Wasser.'] },
    { id: 'h1', wann: ['getan hoer1'], tu: ['sag held Klopfen. Drei, Pause, drei. Hier!'] }, { id: 'h2', wann: ['getan hoer2'], tu: ['sag held Es tropft. Oder klopft es? Nein. Immer gleich.'] }, { id: 'h3', wann: ['getan hoer3'], tu: ['sag held Nichts. Es zischt nur. Das ist Gas.'] },
    { id: 'g2', wann: ['getan grab2'], tu: ['sag held Ein Wasserrohr. Nur ein Wasserrohr.'] }, { id: 'g3', wann: ['getan grab3'], tu: ['sag held Hier ist keiner.'] },
    { id: 'mauer', wann: ['seit kreuz 26'], tu: ['faellt 300 700 390 770 16 6', 'sag dennis Mister! Die Wand!'] }, { id: 'b2', wann: ['seit kreuz 34'], tu: ['bombe 440 720 3'] },
    { id: 'fund', wann: ['getan grab1'], tu: ['punkt', 'merk hatsie_', 'merk brand_keller', 'blatt keller', 'kommt keller2 316 656'] },
    { id: 'heim', wann: ['seit fund .4'], tu: ['ziel Bring sie zum Schutzraum', 'ende 400,140 bis zum Schutzraum', 'sag finch Meine Brille ist noch unten. Macht nichts. Ich will das gar nicht sehen.', 'faellt 300 440 372 540 14 5'] },
    { id: 'b3', wann: ['seit heim 3'], tu: ['bombe 540 300 3.2'] },
    { id: 'da', wann: ['gefolgenah 400 160 70', 'nah 400 160 60'], tu: ['zug hin 400 128', 'sag tuerwart Herein, herein. Köpfe runter. Es ist noch Platz neben dem Pfarrer.'] },
    { id: 'fertig40', wann: ['seit da 4'], tu: ['aus morgen'] },
    { id: 'zuspaet', wann: ['seit kreuz 95', 'nicht hatsie_'], tu: ['merk brand_still', 'sag dennis Mister. Es klopft nicht mehr.', 'lass grab1'] },
    { id: 'leer', wann: ['seit zuspaet 5'], tu: ['aus morgen'] },
  ],
  tipps: {
    sand: ['Die roten Eimer stehen am Straßenrand. Ein Eimer reicht für zwei Stäbe. Wer sie in den ersten Sekunden erwischt, rettet das Haus daneben.', 'Die roten Eimer stehen am Straßenrand (E). Ein Eimer reicht für zwei Stäbe. Wer sie in den ersten Sekunden erwischt, rettet das Haus daneben.'],
    schlauch: ['Geh an den SCHLAUCH und bleib stehen. Solange du hältst, kommen die Leute an der Tür vorbei.', 'Geh an den Schlauch (E) und bleib stehen. Solange du hältst, kommen die Leute an der Tür vorbei.'],
    horch: ['An jedem Haufen kannst du HORCHEN. Graben dauert, also grab dort, wo jemand klopft. Und sieh nach oben: Mauern neigen sich, bevor sie fallen.', 'An jedem Haufen kannst du horchen (E). Graben dauert, also grab dort, wo jemand klopft. Und sieh nach oben: Mauern neigen sich, bevor sie fallen.'],
  },
  ausgaenge: ['morgen', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Mrs. Alcott bindet dir ein Geschirrtuch um den Kopf. Darauf steht: Gruß aus Blackpool.'] }, ende: { y: 1700, t: 'die Straße hinauf' },
  zahlen: S => ({ staebe: S.eb.gut, haeuser: S.eb.weg }), bericht(S, w) { if (S.eb.gut >= 7) w.brand_sand = 1; },
  rufen: { horch: [], alarm: [], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { wund: ['dennis: Mister, Sie bluten!'], verbrannt: ['alcott: Lassen Sie das! Das nächste!'] },
  szenen: {
    keller: `
@ ruinen nacht rauch +schutt | finch40 m sitzt muede | frau40 l sitzt | du r nah
> Unter dem letzten Balken ist eine Küche. Vier Leute sitzen unter dem Tisch, grau von oben bis unten. Ein alter Mann hält einen Löffel in der Hand. Damit hat er geklopft.
finch40: Finch. Eisenwaren. Sie haben sich Zeit gelassen, junger Mann.
held: Es ging nicht schneller. Kommen Sie, sachte, zuerst das Kind.
> Er bleibt sitzen und legt den Kopf schief. Über euch schwillt das Brummen an und ab, an und ab.
finch40: Sagen Sie das noch einmal. „Sachte.“ Sie sprechen wie die da oben.
?? Mr. Finch hört, dass du Deutscher bist. Die Frau neben ihm zieht das Kind an sich. Was sagst du ihm?
? Die Wahrheit: „Ja. Ich komme aus Berlin.“ {brand_wahr} -> wahr
? „Ich bin Holländer.“ {brand_luege} -> luege
? Nichts. Ihm nur die Hand hinhalten. -> hand
:wahr
finch40: Aus Berlin. Und was tun Sie dann hier unten?
held: Graben.
> Er denkt darüber nach, länger, als man in dieser Straße nachdenken sollte. Dann reicht er dir den Löffel, damit er beide Hände frei hat.
-> ende
:luege
finch40: Holländer. Ja, natürlich.
> Er lächelt, und du weißt nicht, ob über dich oder über die Holländer. Dann lässt er sich hochziehen.
-> ende
:hand
> Er schaut deine Hand an. Sie blutet an drei Fingern. Das scheint ihm als Antwort zu genügen.`,
  },
};
/* ===== Einsatz „Unter den Ölbäumen“, östlich des Tavronitis, Kreta, 20. Mai 1941 =====
   Belegt: Am 20. Mai 1941 gegen acht Uhr sprangen deutsche Fallschirmjäger bei Maleme ab, etwa fünfzig Lastensegler landeten im trockenen Bett des Tavronitis und an der Höhe 107. Das III. Bataillon des Sturmregiments wurde östlich des Platzes über neuseeländischen Stellungen abgesetzt und verlor am ersten Tag etwa 400 von 600 Mann.
   Die Springer trugen nur Pistole und Messer. Gewehre, MG und Verbandzeug fielen in eigenen Behältern an Schirmen in verschiedenen Farben; viele starben, bevor sie einen erreichten. Auch Leute aus den Dörfern kämpften, mit alten Flinten, Äxten und Sensen. (Wikipedia „Battle of Crete“, „Battle of Maleme“; nzhistory.govt.nz.)
   Erfunden: Hannes’ Segler, der Gefreite Bahr, der alte Mann mit der Flinte, welche Farbe was bedeutet und was in den Behältern liegt, die Lage der Terrassen.
   Kräfte: allein mit einer Pistole; vor ihm zwei Neuseeländer, die den Segler suchen, ein Bren-Posten an der offenen Terrasse, eine Streife von zwei Mann, später noch eine. Man kann schleichen: Unter den Kronen wird man schlechter gesehen (schattig). Von unten geht es nach oben, nach Westen ins Flussbett. */
const kiwi_ = (x, y, a, o = {}) => ({ waffe: 'enfield', tracht: 'kiwi41', x, y, a, mut: .9, ...o }), OEL41 = [[90, 2290], [250, 2330], [640, 2320], [820, 2260], [150, 2150], [330, 2120], [560, 2160], [740, 2110], [80, 1990], [240, 1960], [430, 1990], [650, 1950], [830, 1970], [140, 1800], [330, 1790], [520, 1830], [760, 1790], [70, 1640], [220, 1620], [390, 1660], [620, 1680], [830, 1630], [90, 1470], [190, 1380], [90, 1250], [820, 1450], [840, 1260], [330, 1130], [120, 980], [300, 960], [470, 1000], [690, 1010], [840, 1040], [90, 800], [230, 760], [380, 810], [740, 800], [850, 700], [150, 620], [320, 600], [470, 640], [650, 600], [780, 540]];
EINSAETZE.oliven = {
  id: 'oliven', name: 'Unter den Ölbäumen', ort: 'Östlich von Maleme, Kreta', wann: '20. Mai 1941, halb neun am Morgen', mond: [.8, .9, 260], tag: 1, sonne: 1, tarn: 1, scharf: .42, schattig: .4, schwer: 'verwundet',
  gruppenwort: ['Bei dir:'], fuer: L => L.wenn('kalle.lebt & kalle.weg = segler') ? { kalle_: 1 } : {},
  stimmen: { haenger: ['Stimme', 236, 1930], mgmann: ['Deutsches MG', 430, 70], kallerst: ['Unter dem Segler', 556, 830] },
  karte: {
    w: 900, h: 2420, saat: 2041, wellen: [[190, 6], [64, 2.4], [21, .8]], wiese: [[0, 470, 900, 2420]], kiesbett: [[0, 0, 900, 472]], oliv: 1, laub: OEL41.map(([x, y], i) => [x, y, 50 + i * 7 % 13, i]),
    trichter: [[560, 1480, 34, 12], [330, 1400, 34, 12], [470, 1290, 34, 12], [660, 1370, 32, 11], [260, 1280, 32, 11], [420, 480, 36, 13], [640, 450, 36, 13], [200, 460, 34, 12]], segler: [[430, 2316, -.5], [560, 776, .5]],
    seide: [[210, 1716, 42, '#d9d2bd', .8], [700, 1716, 42, '#c39a3f', 2.6], [470, 1420, 44, '#8f3226', 1.2], [752, 1160, 42, '#5c6b45', 3.4], [262, 1938, 40, '#6d765a', .2], [640, 940, 38, '#6d765a', 2], [120, 1120, 38, '#6d765a', 1]],
    kasten: [...OEL41.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']), [418, 2210, 442, 2412, 24, 'segler40'], [548, 676, 572, 868, 24, 'segler40'],
      [0, 2060, 380, 2070, 13, 'trocken41'], [470, 2060, 900, 2070, 13, 'trocken41'], [0, 1880, 180, 1890, 13, 'trocken41'], [300, 1880, 720, 1890, 13, 'trocken41'], [150, 1540, 560, 1550, 13, 'trocken41'], [660, 1540, 900, 1550, 13, 'trocken41'], [360, 1196, 760, 1206, 15, 'trocken41'], [0, 900, 160, 910, 13, 'trocken41'], [260, 900, 520, 910, 13, 'trocken41'], [620, 900, 900, 910, 13, 'trocken41'], [0, 500, 330, 510, 13, 'trocken41'], [450, 500, 900, 510, 13, 'trocken41'],
      [250, 1660, 310, 1682, 14, 'behaelter41', '#d9d2bd'], [610, 1760, 670, 1782, 14, 'behaelter41', '#c39a3f'], [390, 1356, 412, 1416, 14, 'behaelter41', '#8f3226'], [690, 1100, 750, 1122, 14, 'behaelter41', '#5c6b45'], [30, 1040, 150, 1130, 54, 'huette41'], [196, 1090, 230, 1124, 16, 'brunnen'], [560, 1176, 600, 1196, 16, 'sack37'], [640, 1176, 680, 1196, 16, 'sack37'], [380, 40, 480, 70, 16, 'sack37']],
  },
  held: { x: 392, y: 2260, a: -1.57, tracht: 'held41', waffe: 'p38', mag: 8, vorrat: 8, verband: 1, granaten: 0, druck: 0, liegt: 0, lage: 'steht' },
  ruf: { knopf: 'RUFEN', worte: ['Nicht schießen! Eigene!', 'Deutsche! Nicht schießen!', 'Hier Wieland! Eigene!'], r: 520, arg: 0, fremd: [], wenn: 'merk rufbar_' },
  arbeit: [
    { id: 'schneiden', x: 236, y: 1948, r: 44, dauer: 4, takt: 1.3, laut: 60, knopf: 'LOSSCHNEIDEN', b: 'schneiden' },
    { id: 'weiss', x: 280, y: 1696, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'gelb', x: 640, y: 1796, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'rot', x: 428, y: 1388, r: 42, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'gruen', x: 720, y: 1138, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' },
    { id: 'heben', x: 520, y: 806, r: 46, dauer: 5, takt: 1.2, laut: 70, knopf: 'ANHEBEN', b: 'heben', wenn: 'merk hilf_' },
  ],
  dinge: [{ art: 'magazin', x: 130, y: 1170, n: 8, t: 'Acht Schuss für die Pistole. Sie stecken noch in einem Gurtzeug, das leer ist.' }, { art: 'magazin', x: 640, y: 966, n: 8, t: 'Ein volles Pistolenmagazin, in Seide gewickelt' }, { art: 'verband', x: 470, y: 930, n: 1, t: 'Ein Verbandpäckchen, von irgendwem' }], gruppen: { kalle: [{ id: 'kalle', tracht: 'kalle41', v0: 56, trupp: 'kalle' }], bahr2: [{ id: 'bahr2', tracht: 'bahr41', v0: 56, trupp: 'bahr2' }] },
  kameraden: [{ id: 'bahr', x: 236, y: 1930, tracht: 'bahr41', waffe: 'p38', fort: 1 }],
  schuss: [{ x0: 40, y0: 90, x1: 860, y1: 470, von: [420, 60], bis: [440, 60], z: 18, zz: 14, n: 7, ruhe: 3.4, takt: .06, streu: .09, vor: .5, immer: 1, wenn: 'merk bett_ & nicht rief_' }],
  trupps: {
    sucher: [kiwi_(800, 2080, 2.8, { pfad: [[600, 2110, 2], [470, 2160, 4], [360, 2200, 3], [160, 2110, 2]] }), kiwi_(846, 2050, 2.8, { tracht: 'kiwi41b', pfad: [[660, 2080, 3], [520, 2210, 4], [300, 2240, 3], [120, 2170, 3]] })],
    bren: [{ waffe: 'bren', tracht: 'kiwi41', x: 620, y: 1164, a: 1.7, fix: 1, mut: 1, schwenk: .55, bisy: 700 }, kiwi_(500, 1172, 1.7, { tracht: 'kiwi41b', fix: 1, schwenk: .5 })],
    streife: [kiwi_(840, 960, 3, { mut: .7, pfad: [[640, 960, 2], [420, 960, 3], [190, 960, 3], [420, 970, 2], [700, 960, 3]] }), kiwi_(880, 940, 3, { tracht: 'kiwi41b', pfad: [[700, 950, 2], [470, 950, 3], [240, 950, 3], [470, 950, 2], [750, 950, 3]] })],
    spaete: [kiwi_(880, 760, 3, { mut: .6, pfad: [[700, 740, 1], [600, 700, 3]] }), kiwi_(890, 820, 3, { mut: .6, tracht: 'kiwi41b', pfad: [[720, 830, 1], [640, 780, 3]] })],
    alter: [{ waffe: 'flinte', tracht: 'kreter41b', x: 182, y: 1076, a: 1.4, fried: 1, fix: 1, schwenk: .2, seh: 260 }],
    bett: [{ waffe: 'k98', tracht: 'bahr41', x: 400, y: 32, a: 1.5, fried: 1, fix: 1, schwenk: .3 }, { waffe: 'k98', tracht: 'bahr41', x: 460, y: 30, a: 1.6, fried: 1, fix: 1, schwenk: .3 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['ziel Nach Westen, ins Flussbett', 'ende 1900 bis zur Mauer', 'tipp gehen', 'sag haenger Kamerad! He, Kamerad! Hier oben! Mach mich los!'] },
    { id: 'suchen', wann: ['seit start 3'], tu: ['rein sucher'] }, { id: 'start2', wann: ['seit start 9'], tu: ['sag haenger Die kommen! Schneid mich ab, Mensch, die schießen uns im Baum ab wie die Krähen!', 'tipp schatten'] },
    { id: 'bahrda', wann: ['getan schneiden'], tu: ['kam bahr 236 1960 gleich', 'merk oliven_bahr', 'sag bahr Bahr. Gefreiter. Danke. Ich hab mir in die Hose gemacht, sag’s keinem.'] },
    { id: 'bahr1', wann: ['seit bahrda 4'], tu: ['kam bahr 270 1840', 'sag bahr Die Behälter! Rot sind Gewehre, gelb Verbandzeug. Oder umgekehrt. Weiß ist wichtig, hat der Spieß gesagt.', 'tipp kisten'] },
    { id: 'kisten', wann: ['oben 1860', 'nicht bahrda_'], tu: ['punkt', 'ziel Such dir einen Behälter. Vier Farben, und keiner hat dir gesagt, was sie heißen', 'ende 1210 über die offene Terrasse', 'rein bren', 'rein alter', 'tipp kisten'] },
    { id: 'weiss', wann: ['getan weiss'], tu: ['merk oliven_formular', 'sag held Vordrucke. „Verlustmeldung.“ Vierhundert Blatt. Und eine Ziehharmonika.'] },
    { id: 'gelb', wann: ['getan gelb'], tu: ['verbandzeug 2', 'sag held Verbandzeug. Und Wasser. Es ist warm wie Suppe, aber es ist Wasser.'] },
    { id: 'rot', wann: ['getan rot'], tu: ['waffe mp38 64', 'merk oliven_waffe', 'sag held Gewehre. Und eine Maschinenpistole, noch im Ölpapier.'] },
    { id: 'gruen', wann: ['getan gruen'], tu: ['fundgranaten 3', 'sag held Handgranaten. Zwanzig Stück, und kein Gewehr dazu.'] },
    { id: 'bahr2', wann: ['oben 1700', 'merk oliven_bahr'], tu: ['kam bahr 330 1570', 'sag bahr Da vorn ist alles offen. Das Bren steht hinter der Mauer, siehst du es? Links am Haus vorbei ginge es auch.'] },
    { id: 'offen', wann: ['oben 1530'], tu: ['tipp offen'] }, { id: 'bahr3', wann: ['oben 1330', 'merk oliven_bahr'], tu: ['kam bahr 190 1300'] },
    { id: 'alter', wann: ['nah 184 1090 66', 'nicht alter_'], tu: ['merk alter_', 'blatt alter'] },
    { id: 'alt2', wann: ['merk oliven_nimmt'], tu: ['fort alter'] }, { id: 'alt3', wann: ['merk oliven_gruss'], tu: ['sag alter Fíge! Fíge apó dó!'] },
    { id: 'ober', wann: ['oben 1150'], tu: ['punkt', 'rein streife', 'ziel Weiter nach Westen, unter den Bäumen', 'ende 880 bis zur nächsten Mauer'] }, { id: 'bahr4', wann: ['oben 1030', 'merk oliven_bahr'], tu: ['kam bahr 210 1010'] },
    { id: 'segler', wann: ['oben 1000'], tu: ['merk hilf_', 'ziel Da liegt noch ein Segler', 'ende 520,806 bis zum Segler'] },
    { id: 'ruftk', wann: ['oben 990', 'merk kalle_'], tu: ['sag kallerst Hannes? Hannes, bist du das? Sag was Berlinerisches!'] }, { id: 'ruftb', wann: ['oben 990', 'nicht kalle_'], tu: ['sag kallerst Hierher! Hilfe! Ich komm nicht raus!'] },
    { id: 'hebt', wann: ['tut heben', 'merk kalle_'], tu: ['sag kallerst Langsam. Lang-sam! Das ist mein Bein, nicht deins!'] },
    { id: 'frei', wann: ['getan heben'], tu: ['punkt', 'merk frei_'] },
    { id: 'freik', wann: ['merk frei_', 'merk kalle_'], tu: ['blatt kalle'] }, { id: 'freib', wann: ['merk frei_', 'nicht kalle_'], tu: ['blatt fremder'] },
    { id: 'spaet', wann: ['seit frei 7'], tu: ['rein spaete'] },
    { id: 'mitk', wann: ['merk oliven_kalle'], tu: ['kommt kalle 520 812', 'merk rufbar_', 'ziel Ins Flussbett, und nicht schneller, als er humpeln kann', 'ende 100 bis zu den Eigenen'] },
    { id: 'mitb', wann: ['merk oliven_fremder'], tu: ['kommt bahr2 520 812', 'merk rufbar_', 'ziel Ins Flussbett, und nicht schneller, als er humpeln kann', 'ende 100 bis zu den Eigenen'] },
    { id: 'ohne', wann: ['merk oliven_lass'], tu: ['merk rufbar_', 'ziel Ins Flussbett, einen Sanitäter holen', 'ende 100 bis zu den Eigenen'] },
    { id: 'bett', wann: ['oben 640', 'merk frei_'], tu: ['merk bett_', 'rein bett', 'tipp rufen', 'sag mgmann Halt! Parole!', 'kam bahr 240 560'] },
    { id: 'rief', wann: ['war ruft', 'merk bett_'], tu: ['punkt', 'merk rief_', 'sag mgmann Das sind Eigene! Feuer einstellen! Einer allein redet so nicht!'] },
    { id: 'da', wann: ['oben 120', 'merk rief_'], tu: ['merk da_'] }, { id: 'da0', wann: ['oben 96', 'nicht rief_', 'merk frei_'], tu: ['merk da_', 'merk rief_', 'sag mgmann Mensch, warum sagst du denn nichts?'] },
    { id: 'schluss', wann: ['merk da_', 'nicht oliven_lass', 'gefolgenah 430 110 110'], tu: ['heil 1', 'aus bett'] }, { id: 'schluss2', wann: ['merk da_', 'merk oliven_lass'], tu: ['aus bett'] },
    { id: 'schluss3', wann: ['seit da 40'], tu: ['aus bett'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Langsam sieht man dich schlechter. Du hast eine Pistole mit acht Schuss und acht in der Tasche.', 'W A S D: gehen, langsam mit Umschalt. Du hast eine Pistole mit acht Schuss und acht in der Tasche.'],
    schatten: ['Unter den Kronen, geduckt oder liegend, sehen sie dich erst, wenn sie fast vor dir stehen.', 'Unter den Kronen, liegend, sehen sie dich erst, wenn sie fast vor dir stehen.'],
    kisten: ['Die Schirme der Behälter haben Farben: weiß, gelb, rot, grün. Geh hin und mach einen auf. Was drin ist, weißt du dann.', 'Die Schirme der Behälter haben Farben: weiß, gelb, rot, grün. Geh hin und mach einen auf (E). Was drin ist, weißt du dann.'],
    offen: ['Auf der Terrasse stehen keine Bäume, und das Bren schaut darüber. Der rote Schirm liegt mittendrin. Links, am Steinhaus vorbei, ist es länger und dunkler.', 'Auf der Terrasse stehen keine Bäume, und das Bren schaut darüber. Der rote Schirm liegt mittendrin. Links, am Steinhaus vorbei, ist es länger und dunkler.'],
    rufen: ['Das eigene MG schießt auf alles, was aus den Bäumen kommt. RUFEN, bevor du auf den Kies gehst.', 'Das eigene MG schießt auf alles, was aus den Bäumen kommt. Ruf (R), bevor du auf den Kies gehst.'],
  },
  ausgaenge: ['bett', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Ein Neuseeländer schneidet dir den Ärmel auf und schüttelt den Kopf über den Verband. „You’re a bit old for this, mate“, sagt er. Das hast du verstanden.'] }, ende: { y: 1900, t: 'bis zur Mauer' },
  zahlen: S => ({ schuesse: S.schuesse, alarme: S.alarme }), bericht(S, w) { if (!S.schuesse) w.oliven_still = 1; },
  rufe: { gastwund: ['kalle: Weiter! Das ist dasselbe Bein!'], kamwund: ['bahr: Gestreift! Nur gestreift!'], wund: ['held: Verdammt.'] },
  szenen: {
    alter: `
@ dorf +zaun | bauer41 l nah alt | du r nah
> Vor dem Steinhaus steht ein alter Mann mit weißem Schnurrbart. Er hat eine Vogelflinte, die älter ist als du, und er zielt auf deinen Bauch. Seine Hände zittern kein bisschen.
bauer41: Germanós.
?? Der Alte steht auf seinem eigenen Hof und zielt auf dich. Hinter dir suchen Neuseeländer. Was tust du?
? Die Pistole in den Gürtel stecken, die Hände heben und rückwärts gehen. {oliven_gruss} -> gruss
? Auf den Brunnen zeigen: Darf ich trinken? {oliven_wasser} -> wasser
? Ihm die Flinte aus der Hand schlagen. {oliven_nimmt} -> nimmt
:gruss
> Er sieht dir zu, Schritt für Schritt. Als du an der Mauer bist, senkt er den Lauf um eine Handbreit. Dann sagt er etwas und zeigt mit dem Kinn, wohin du verschwinden sollst. Es ist die richtige Richtung.
-> ende
:wasser
> Er denkt so lange nach, dass eine Eidechse über die Mauer läuft und wieder zurück. Dann hebt er mit dem Fuß den Eimer an und schiebt ihn dir hin. Der Lauf bleibt, wo er ist.
> Du trinkst. Er wartet, bis du fertig bist, nimmt den Eimer und gießt den Rest auf die Steine. Aus dem trinkt jetzt keiner mehr.
-> ende
:nimmt
> Es geht ganz leicht, er wiegt ja nichts. Die Flinte ist mit Draht geflickt, und im Lauf steckt eine einzige Patrone, für Wachteln.
> Er setzt sich auf die Schwelle und sieht dich an, ohne ein Wort. Du nimmst ihm die Flinte weg und wirfst sie in den Brunnen. Man hört lange nichts, dann das Wasser.`,
    kalle: `
@ dorf rauch | kalle ml sitzt verband nah | du mr nah
kalle: Das Bein ist hin. Mach nicht so ein Gesicht, ich hab ja noch eins.
> Er hat eine Gipsform aus dem Winter in der Brusttasche, die kleine Kuppel, die er dir schenken wollte. Sie ist nicht einmal angeschlagen. Von rechts kommen Stimmen, englische.
kalle: Hau ab, Hannes. Du bist dreiundvierzig. Zu zweit sind wir so schnell wie eine Beerdigung.
?? Kalle kann kaum auftreten, und die Streife ist gleich da. Was tust du?
? „Leg den Arm um mich. Und halt die Klappe.“ {oliven_kalle} -> mit
? Ihn unter die Tragfläche legen und einen Sanitäter holen. {oliven_lass} -> lass
:mit
kalle: Das hat noch nie einer geschafft.
> Er meint die Klappe. Du ziehst ihn hoch, und er beißt in seinen Ärmel, damit es die Stimmen nicht hören.
-> ende
:lass
> Du legst zwei Äste über ihn und den Rest von einem Schirm. Er hebt die Hand, so weit es geht.
kalle: Wenn du mit einem Sani kommst, bring auch was zu trinken mit. Und wenn nicht, dann auch.`,
    fremder: `
@ dorf rauch | jaeger40 ml sitzt verband nah | du mr nah
> Unter der Fläche liegt ein Junge, neunzehn vielleicht. Er trägt den Sprunghelm noch, und er hält einen Stiefel in der Hand, seinen eigenen.
jaeger40: Der Segler war voll. Zehn Mann. Ich glaub, ich bin der Einzige, der redet.
?? Der Junge kann kaum auftreten, und von rechts kommen englische Stimmen. Was tust du?
? Ihm unter den Arm greifen und ihn mitnehmen. {oliven_fremder} -> mit
? Ihn unter die Tragfläche legen und einen Sanitäter holen. {oliven_lass} -> lass
:mit
> Er ist leichter, als er aussieht. Nach drei Schritten fragt er, ob du Vater bist.
-> ende
:lass
> Du legst ihm einen Schirm über die Beine. Er nickt, sehr höflich. „Ich warte dann hier“, sagt er.`,
  },
};
/* ===== Einsatz „Niemand“, ein Dorf in den Hügeln über Maleme, Kreta, Nacht auf den 3. Juni 1941 =====
   Belegt: General Student befahl am 31. Mai 1941 Vergeltung an der Bevölkerung, ausdrücklich ohne Gerichte. Am 2. Juni erschossen Fallschirmjäger in Kondomari Männer des Dorfes (deutsche Akten: 23, andere Angaben: etwa 60); ein Kriegsberichter fotografierte es, Franz-Peter Weixler, der 1945 dagegen aussagte. Am 3. Juni wurde Kandanos zerstört, etwa 180 Menschen starben. Viele Dörfler flohen in die Berge. (Wikipedia „Massacre of Kondomari“, „Razing of Kandanos“.) Der halbe Mond ging in dieser Nacht gegen eins unter.
   Erfunden: Hannes, das Dorf, die Herde, die Leute und die Schlucht. Dass jemand ein Dorf gewarnt hat, ist hier nicht belegt; das steht im Nachwort.
   Odysseus entkam dem Kyklopen unter den Schafen und nannte sich Niemand. Hier geht erst Hannes zwischen den Ziegen hinein, dann gehen die Leute zwischen den Ziegen hinaus. Regeln für die Herde in 09-geraet.js. Von unten geht es nach oben. */
const jg_ = (x, y, a, o = {}) => ({ waffe: 'knueppel', tracht: 'jaeger41', x, y, a, ...o }), lat_ = (x, y, a, pfad) => jg_(x, y, a, { waffe: 'laterne', pfad, rund: 1 }), ZIEG41 = ['ziege41', 'ziege41b', 'ziege41c', 'ziege41', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41'], OEL41N = [[90, 2280], [760, 2330], [170, 2130], [800, 2120], [90, 1960], [700, 1980], [820, 1880], [180, 1830], [560, 1810], [60, 1700], [840, 1700], [80, 1010], [820, 1040], [200, 900], [720, 900], [820, 800], [90, 800]];
EINSAETZE.niemand = {
  id: 'niemand', name: 'Niemand', ort: 'Über Maleme, Kreta', wann: 'Nacht auf den 3. Juni 1941, kurz vor Mitternacht', mond: [.5, .55, 260], kopf: 1, ohne: 1, tarn: 1, scharf: .6, fang: 'gefasst', wurf: { n: 'Steine' }, gruppenwort: ['Bei dir:'], menge: [2, 70],
  fuer: L => ({ ...L.hat('oliven_gruss') && { kennt_: 1 }, ...L.hat('oliven_wasser') && { kennt_: 1 }, ...L.hat('oliven_nimmt') && { flinte_: 1 } }),
  karte: {
    w: 900, h: 3000, saat: 306, wellen: [[190, 6], [64, 2.4], [21, .8]], wiese: [[0, 1640, 410, 2430], [0, 2500, 410, 3000], [490, 1640, 900, 3000], [0, 0, 420, 1120], [480, 0, 900, 1120], [0, 1120, 300, 1640], [600, 1120, 900, 1640]], oliv: 1, laub: OEL41N.map(([x, y], i) => [x, y, 48 + i * 7 % 13, i]),
    weg: [[410, 1640, 490, 3000], [0, 2430, 410, 2500], [300, 1120, 600, 1640], [420, 60, 480, 1120]], pflaster: [[330, 1250, 590, 1480]],
    kasten: [...OEL41N.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']),
      [560, 2840, 640, 2930, 30, 'zelt41'], [690, 2820, 770, 2910, 30, 'zelt41'], [820, 2850, 890, 2940, 30, 'zelt41'], [90, 2660, 260, 2668, 14, 'gatter41'], [90, 2660, 98, 2830, 14, 'gatter41'], [90, 2822, 340, 2830, 14, 'gatter41'], [332, 2660, 340, 2830, 14, 'gatter41'],
      [104, 2230, 330, 2240, 13, 'trocken41'], [560, 2230, 900, 2240, 13, 'trocken41'], [110, 1900, 260, 1910, 13, 'trocken41'], [620, 1900, 900, 1910, 13, 'trocken41'],
      [90, 1500, 290, 1640, 56, 'haus41'], [610, 1490, 800, 1620, 56, 'haus41', '#d3cab2'], [60, 1290, 250, 1430, 56, 'haus41', '#bdb399'], [650, 1270, 840, 1410, 56, 'haus41'], [110, 1090, 280, 1210, 56, 'haus41', '#d3cab2'], [640, 1080, 830, 1210, 56, 'kirche41'], [436, 1340, 470, 1374, 16, 'brunnen'], [610, 1440, 640, 1470, 24, 'kiste40'],
      [0, 480, 330, 720, 130, 'fels41'], [580, 460, 900, 700, 130, 'fels41'], [0, 210, 300, 470, 130, 'fels41'], [610, 190, 900, 450, 130, 'fels41'], [0, 0, 340, 200, 130, 'fels41'], [560, 0, 900, 180, 130, 'fels41'], [368, 700, 404, 720, 16, 'sack37'], [520, 690, 556, 710, 16, 'sack37']],
  },
  held: { x: 430, y: 2930, a: -1.57, tracht: 'held41n', druck: 0 },
  lampen: [[530, 2820, 40, .5, 170, 1], [160, 1492, 34, .3, 110, 0]],
  ruf: { knopf: 'PFEIFEN', worte: ['(pfeift durch die Zähne)', '(pfeift)', '(pfeift, zweimal kurz)'], r: 340, arg: 0, fremd: [], pfiff: 1, wenn: 'merk herde_' },
  arbeit: [
    { id: 'gatter', x: 296, y: 2664, r: 44, dauer: 1.6, takt: .8, laut: 30, knopf: 'GATTER AUF', b: 'klopfen' },
    { id: 'tuer1', x: 190, y: 1488, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk dorf_' },
    { id: 'tuer2', x: 262, y: 1360, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' }, { id: 'tuer3', x: 640, y: 1340, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' }, { id: 'tuer4', x: 604, y: 1560, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' },
    { id: 'glocke', x: 730, y: 1232, r: 46, dauer: 1.2, takt: .4, laut: 0, knopf: 'GLOCKE', b: 'klopfen', wenn: 'merk weckt_' },
  ],
  dinge: [],
  gruppen: { alt: [{ id: 'manolis', tracht: 'kreter41b', v0: 74, trupp: 'manolis' }], h2: [{ tracht: 'kreterin41', v0: 78 }, { tracht: 'kind41', klein: 1, kind: 1, mut: 1, v0: 80 }], h3: [{ tracht: 'kreter41', v0: 80 }, { tracht: 'kreterin41b', v0: 80 }], h4: [{ tracht: 'kreter41', v0: 80 }, { tracht: 'kreter41b', v0: 74 }, { tracht: 'kind41', klein: 1, kind: 1, mut: 1, v0: 80 }] },
  trupps: {
    herde: ZIEG41.map((t, i) => ({ ziege: 1, deckt: 1, fried: 1, seite: 'z', waffe: 'knueppel', tracht: t, x: 130 + i % 4 * 52, y: 2700 + (i / 4 | 0) * 44, a: i * 1.3 })),
    herde2: ZIEG41.slice(0, 9).map((t, i) => ({ ziege: 1, deckt: 1, fried: 1, seite: 'z', waffe: 'knueppel', tracht: t, x: 560 + i % 3 * 26, y: 1130 + (i / 3 | 0) * 34, a: i * 1.3 })),
    lager: [lat_(700, 2740, 0, [[820, 2700, 2], [820, 2620, 1], [600, 2610, 2], [560, 2740, 1], [700, 2750, 1]])],
    strasse: [lat_(450, 2130, 1.57, [[450, 2360, 2], [330, 2390, 1], [450, 2330, 0], [450, 2080, 2], [600, 2070, 1]]), jg_(470, 2090, 1.57, { rund: 1, pfad: [[480, 2380, 2], [560, 2400, 1], [480, 2330, 0], [480, 2060, 2], [420, 2040, 1]] })],
    kreuz: [lat_(700, 1770, 3, [[560, 1730, 1], [330, 1740, 2], [200, 1750, 1], [330, 1730, 0], [650, 1760, 2]])],
    posten: [jg_(386, 734, 1.5, { waffe: 'laterne', fix: 1, schwenk: .5, wach: 2.2 }), jg_(538, 724, 1.6, { fix: 1, schwenk: .5, wach: 2.2 })],
    wagen: [lat_(430, 2960, -1.57, [[440, 1900, 0], [440, 1500, 2], [340, 1300, 3], [560, 1200, 2]]), jg_(460, 2980, -1.57, { pfad: [[460, 1900, 0], [470, 1520, 2], [560, 1330, 3], [350, 1180, 2]] }), jg_(490, 2990, -1.57, { pfad: [[480, 1900, 0], [500, 1540, 2], [450, 1100, 4]] })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein herde', 'rein lager', 'herde steht', 'ziel Aus dem Lager, ohne die Laterne', 'ende 2700 bis zum Gatter', 'tipp gehen'] },
    { id: 'gatter1', wann: ['oben 2760'], tu: ['ziel Links ist ein Gatter mit Ziegen', 'ende 296,2664 bis zum Gatter', 'sag held Der Hirte liegt neben dem Gatter. Den Stab haben sie ihm gelassen.', 'tipp gatter'] },
    { id: 'los', wann: ['getan gatter'], tu: ['punkt', 'merk herde_', 'stuerz 262 2654 332 2674 0', 'herde folgt', 'rein strasse', 'ziel Geh mit der Herde die Straße hinauf ins Dorf', 'ende 1660 bis zum Dorf', 'tipp herde'] },
    { id: 'ohneherde', wann: ['oben 2520', 'nicht herde_'], tu: ['rein strasse', 'ziel Die Straße hinauf ins Dorf', 'ende 1660 bis zum Dorf'] },
    { id: 'vieh1', wann: ['oben 2300', 'unten 1950', 'imrudel'], tu: ['sag strasse Ziegen. Schon wieder Ziegen. Morgen gibt’s Braten.'] },
    { id: 'mitte', wann: ['oben 2060'], tu: ['rein kreuz'] }, { id: 'vieh2', wann: ['oben 1800', 'unten 1650', 'imrudel'], tu: ['sag kreuz Lass ihn. Der Hirte ist taub, der hat gestern schon nicht geantwortet.'] },
    { id: 'dorf', wann: ['oben 1650'], tu: ['punkt', 'merk dorf_', 'herde steht', 'ziel In einem Haus brennt noch Licht. Klopf an', 'ende 190,1488 bis zur Tür'] },
    { id: 'auf', wann: ['getan tuer1'], tu: ['merk alt_'] },
    { id: 'aufb', wann: ['merk alt_', 'merk kennt_'], tu: ['blatt bekannt'] }, { id: 'auff', wann: ['merk alt_', 'merk flinte_'], tu: ['blatt flinte'] }, { id: 'aufn', wann: ['merk alt_', 'nicht kennt_', 'nicht flinte_'], tu: ['blatt fremd'] },
    { id: 'weckt', wann: ['merk versteht_'], tu: ['punkt', 'merk weckt_', 'kommt alt 190 1482', 'ziel Weck die anderen: drei Türen, oder die Glocke', 'ende 450,1300 in die Mitte des Dorfs', 'tipp wecken', 'mond .28', 'sag manolis Fengári. (Er zeigt auf den Mond. Er geht unter.)'] },
    ...[['h2', 'tuer2', '262 1366'], ['h3', 'tuer3', '636 1346'], ['h4', 'tuer4', '600 1566']].flatMap(([h, t, o]) => [{ id: h, wann: ['getan ' + t, `nicht ${h}_`], tu: [`merk ${h}_`, `kommt ${h} ${o}`] }, { id: h + 'g', wann: ['seit laeutet 1.5', `nicht ${h}_`], tu: [`merk ${h}_`, `kommt ${h} ${o}`] }]),
    { id: 'laeutet', wann: ['getan glocke'], tu: ['merk niemand_glocke', 'schlag .2', 'rein wagen', 'sag wagen Da läutet einer! Im Dorf!', 'ziel Die Glocke hat alle geweckt, auch die Streife. Hinaus, in die Schlucht', 'ende 420 in die Schlucht'] },
    { id: 'wach', wann: ['merk h2_', 'merk h3_', 'merk h4_'], tu: ['ziel Alle sind wach. Hinaus, in die Schlucht', 'ende 420 in die Schlucht', 'herde folgt'] },
    { id: 'spaet', wann: ['seit weckt 75', 'nicht niemand_glocke'], tu: ['rein wagen', 'sag wagen Los, alle Häuser. Der Leutnant will, dass um vier alles draußen steht.', 'ziel Sie kommen. Hinaus, in die Schlucht'] },
    { id: 'schlucht', wann: ['oben 1040', 'merk weckt_'], tu: ['punkt', 'rein posten', 'herde folgt', 'merk herde_', 'ziel Zwischen den Ziegen am Posten vorbei. Langsam', 'ende 420 in die Schlucht', 'tipp schlucht'] },
    { id: 'herde2', wann: ['merk weckt_', 'oben 1480', 'merk herde_'], tu: ['herde folgt'] },
    { id: 'seine', wann: ['oben 1240', 'merk weckt_', 'nicht herde_'], tu: ['rein herde2', 'herde folgt', 'merk herde_', 'sag manolis (pfeift. Hinter der Kirche antwortet eine Glocke.)'] },
    { id: 'post1', wann: ['oben 800', 'imrudel'], tu: ['sag posten Halt! Wer… Ach. Bloß die Ziegen.'] }, { id: 'post2', wann: ['oben 690', 'imrudel'], tu: ['sag posten Zähl mal. Ich komm immer auf andere Zahlen.'] },
    { id: 'allein', wann: ['oben 1040', 'nicht weckt_'], tu: ['ziel Du bist am Dorf vorbei. Kehr um', 'ende 190,1488 zurück ins Dorf'] },
    { id: 'durch', wann: ['oben 330', 'merk weckt_'], tu: ['punkt', 'zug hin 450 90', 'herde steht', 'ziel Warte, bis alle durch sind', 'ende 90 bis zur Kehre'] },
    { id: 'name', wann: ['seit durch 10'], tu: ['blatt name'] }, { id: 'schluss', wann: ['seit name .5'], tu: ['aus schlucht'] },
  ],
  tipps: {
    gehen: ['Links gehen, langsam bleiben. Der Mond ist halb und scheint noch. Halt dich fern von der Laterne.', 'W A S D: gehen, mit Umschalt langsam. Der Mond ist halb und scheint noch. Halt dich fern von der Laterne.'],
    gatter: ['Wer nachts mit Ziegen geht, ist ein Hirte. Mach das GATTER AUF.', 'Wer nachts mit Ziegen geht, ist ein Hirte. Mach das Gatter auf (E).'],
    herde: ['Zwischen den Ziegen fällst du nicht auf, solange du langsam gehst. Bleibst du stehen, laufen sie auseinander. PFEIFEN holt sie zurück.', 'Zwischen den Ziegen fällst du nicht auf, solange du langsam gehst. Bleibst du stehen, laufen sie auseinander. Ein Pfiff (R) holt sie zurück.'],
    wecken: ['KLOPFEN ist leise, aber es sind drei Türen. Die GLOCKE an der Kirche weckt alle auf einmal, auch die Streife.', 'Klopfen (E) ist leise, aber es sind drei Türen. Die Glocke an der Kirche weckt alle auf einmal, auch die Streife.'],
    schlucht: ['Die Leute gehen hinter dir. Halt die Herde bei ihnen: langsam gehen, pfeifen, nicht rennen.', 'Die Leute gehen hinter dir. Halt die Herde bei ihnen: langsam gehen, pfeifen (R), nicht rennen.'],
  },
  ausgaenge: ['schlucht', 'gefasst'], tafel: { gefasst: ['Gefasst', '„Name, Einheit, was machen Sie hier draußen?“ Hinter dir im Dorf geht eine Tür zu, sehr leise. Eine davon hast du aufgemacht.'] }, ende: { y: 2700, t: 'bis zum Gatter' },
  zahlen: S => ({ leute: S.heil || 0 }), bericht(S, w) { const n = S.heil || 0; if (n >= 8) w.niemand_alle = 1; else if (n) w.niemand_teil = 1; if (w.versteht_) w.niemand_gewarnt = 1; },
  rufen: { horch: ['Was war das?', 'Horch mal!'], alarm: ['Halt! Stehen bleiben!', 'Da ist einer! Halt!'], bombe: [], verloren: ['Weg. Der ist weg.', 'Wo ist der hin?'], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { verloren: ['manolis: Panagía mou.'], entkommen: ['held: Weiter. Langsam.'] },
  szenen: {
    bekannt: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Es ist der alte Mann mit der Vogelflinte. Er erkennt dich, bevor du etwas sagst. Diesmal hat er nur eine Öllampe.
bauer41: Esý.
> Du. So viel verstehst du. Er macht die Tür nicht zu. Er wartet.
?? Du kannst kein Griechisch, und er kann kein Deutsch. Wie sagst du ihm, dass sie am Morgen kommen?
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
? Auf den Adler an deiner Bluse zeigen, dann ein Gewehr anlegen, dann auf seine Brust. {versteht_} -> geste
:wort
> Er kennt das Wort. Jeder hier kennt es seit heute. Er sieht den Boden an, auf den du zeigst, als wäre dort schon etwas zu sehen. Dann bläst er die Lampe aus.
-> ende
:geste
> Einen Augenblick lang glaubt er, du meinst es selbst. Dann schaut er auf deine leeren Hände, und du siehst, wie er es begreift.`,
    fremd: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Ein alter Mann macht auf, eine Handbreit. Dahinter siehst du eine Lampe und eine Vogelflinte. Er sieht deine Stiefel, und die Tür geht wieder zu.
> Du legst die Hand dazwischen. Es tut weh.
?? Er hat Angst vor dir, und er hat recht damit. Du kannst kein Griechisch. Wie sagst du ihm, dass sie am Morgen kommen?
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
? Dich auf die Schwelle setzen, die Hände auf den Knien, und warten. {versteht_} -> warten
? Auf den Adler an deiner Bluse zeigen, dann ein Gewehr anlegen, dann auf seine Brust. {versteht_} -> geste
:wort
> Er kennt das Wort. Jeder hier kennt es seit heute. Die Tür drückt nicht mehr. Er sieht den Boden an, auf den du zeigst, als wäre dort schon etwas zu sehen.
-> ende
:warten
> Nichts passiert. Eine Ziege kommt und frisst an deinem Ärmel. Dann sagt hinter der Tür eine Frauenstimme ein einziges Wort, und er macht auf.
> Du sagst „Kondomari“ und „morgen“ und zeigst auf den Himmel, dahin, wo die Sonne aufgeht. Es reicht.
-> ende
:geste
> Er hebt die Hände. Er glaubt, du meinst es selbst, jetzt, hier. Erst als du ihm deine leeren Taschen umdrehst, begreift er, dass du nicht drohst.`,
    flinte: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Es ist der alte Mann, dem du die Flinte in den Brunnen geworfen hast. Er erkennt dich sofort. Er spuckt dir auf die Stiefel, sehr genau.
?? Er hat keinen Grund, dir zu glauben. In vier Stunden sind sie hier. Was tust du?
? Ihm deine Pistole geben, mit dem Griff voran. {versteht_, niemand_pistole} -> pistole
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
:pistole
> Er nimmt sie und wiegt sie in der Hand. Er könnte jetzt alles Mögliche tun. Er steckt sie in die Schärpe, sagt einen langen Satz und zieht seine Stiefel an.
-> ende
:wort
> Er spuckt noch einmal, aber langsamer. Dann schaut er an dir vorbei ins Tal, wo die Lichter vom Flugplatz sind. Man sieht ihm an, dass er lieber von jedem anderen gewarnt worden wäre.`,
    name: `
@ huegel nacht | bauer41 ml nah alt | kreterin41 l kopftuch | du r nah
> Hinter der letzten Kehre bleibt der Alte stehen. Unten im Dorf gehen Laternen von Haus zu Haus. Man hört Türen.
> Er legt sich die Hand auf die Brust und sagt: Manólis. Dann legt er sie auf deine.
?? Er will wissen, wer du bist. Wenn sie ihn fangen, wird man ihn das auch fragen. Was sagst du ihm?
? „Niemand.“ {niemand_name} -> niemand
? „Hannes.“ {niemand_hannes} -> hannes
:niemand
> Er versteht das Wort nicht. Du zeigst auf dich, schüttelst den Kopf und zeigst auf die Ziegen. Da fängt der Alte an zu lachen, so leise, dass nur die Schultern gehen.
bauer41: Oútis!
> So hieß der Mann, der dem Riesen unter den Schafen entkommen ist. Das lernt hier jedes Kind, bevor es lesen kann. Die Frau hinter ihm sagt es weiter, nach hinten, zu den anderen: Oútis.
-> ende
:hannes
bauer41: Chánnes. Giánnis!
> Einen Giannis haben sie hier in jedem zweiten Haus. Er nickt, als wäre damit alles erklärt, und macht über deiner Stirn ein Zeichen in die Luft.`,
  },
};
/* ===== Einsatz „Sechzig Gramm“, Stalingrad, Nacht zum 22. Januar 1943 =====
   Belegt: Die eingeschlossene 6. Armee bekam zuletzt sechzig Gramm Brot am Tag. In den letzten Januartagen wurde befohlen, Verwundete nicht mehr zu verpflegen (Spartacus Educational, ohne genaues Datum); im Einsatz kommt ein Zahlmeister dem Befehl zuvor.
   In den Kellern der Stadt lebten bis zum Schluss Tausende Einwohner, aus vielen Kellern waren sie vertrieben worden. Nach der Schlacht zählte man in der Innenstadt und den Vororten noch rund zehntausend Zivilisten. Sowjetische Lautsprecher spielten eine tickende Uhr und den Satz „Alle sieben Sekunden stirbt ein deutscher Soldat“ (Beevor); die Zahl ist Propaganda.
   Der Brunnen mit den sechs tanzenden Kindern und dem Krokodil stand am Bahnhof. Flugplatz Gumrak ging am 22. und 23. Januar verloren.
   Erfunden: der Keller, die neunzehn Mann, Lüdtke und das Klavier, die Klavierlehrerin Praskowja Andrejewna und ihre Familie, Anton Huber, der Zahlmeister, die beiden Feldgendarmen, der Verlauf der Straßen.
   Die Regel ist die Kälte (09-kaelte.js): Man geht von Ofen zu Ofen. Holz und Brot reichen nicht für alle, und jedes Stück, das man nimmt oder gibt, fehlt jemandem. Kein Weg wird gelobt. */
const m43 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .16, tracht, x, y, a, seh: 260, ...o }), liegt43 = (x, y, a, i) => m43(['kessel43', 'kessel43b', 'kessel43c'][i % 3], x, y, a, { liegt: 1 }), rot43_ = (x, y, a, o = {}) => ({ waffe: 'ppsch', tracht: 'rot43', x, y, a, mut: 1, ...o });
EINSAETZE.sechzig = {
  id: 'sechzig', name: 'Sechzig Gramm', ort: 'Stalingrad', wann: '22. Januar 1943, ein Uhr nachts, achtundzwanzig Grad Kälte', mond: [.4, .5, 400], schnee: { sturm: .5 }, ohne: 1, tarn: 1, scharf: .62, fang: 'gefangen', schwer: 'verwundet', wurf: { n: 'Ziegel' }, laut: '', gruppenwort: ['Bei dir:'],
  karte: {
    w: 900, h: 2620, saat: 4301, wellen: [[190, 3], [64, 1.6], [21, .8]], gleis: [[[0, 1540], [900, 1540]]], keller: [[250, 2250, 650, 2560], [640, 1760, 880, 1960], [40, 980, 250, 1140], [330, 180, 580, 380]], stufen: [[424, 2206, 478, 2250]],
    verschneit: 1, schutt: [[20, 1700, 270, 2040, 46], [310, 1720, 420, 1960, 20], [500, 1700, 596, 1840, 14], [560, 900, 700, 980, 14], [300, 1180, 360, 1500, 12]],
    trichter: [[430, 1580, 34, 11], [250, 1420, 34, 11], [560, 1330, 36, 12], [330, 1120, 34, 11], [470, 1060, 34, 11], [760, 1330, 34, 11], [600, 1030, 32, 10], [820, 1120, 34, 11], [200, 1240, 30, 10], [400, 900, 32, 10]],
    kasten: [
      [236, 2236, 424, 2250, 34, 'mauer43'], [478, 2236, 664, 2250, 34, 'mauer43'], [236, 2250, 250, 2574, 34, 'mauer43'], [650, 2250, 664, 2574, 34, 'mauer43'], [250, 2560, 650, 2574, 34, 'mauer43'], [0, 2236, 236, 2620, 44, 'ruine43'], [664, 2236, 900, 2620, 44, 'ruine43'], [236, 2574, 664, 2620, 30, 'mauer43'],
      [560, 2400, 590, 2430, 22, 'fass43'], [296, 2264, 392, 2296, 26, 'klavier43'],
      [0, 2050, 60, 2064, 30, 'mauer43'], [130, 2050, 300, 2064, 30, 'mauer43'], [286, 1716, 300, 2050, 34, 'mauer43'], [0, 1640, 300, 1654, 34, 'mauer43'], [0, 1880, 150, 1892, 22, 'mauer43'], [214, 1880, 286, 1892, 22, 'mauer43'],
      [600, 1640, 900, 1746, 44, 'ruine43'], [600, 1974, 900, 2064, 44, 'ruine43'], [626, 1746, 640, 1838, 34, 'mauer43'], [626, 1892, 640, 1974, 34, 'mauer43'], [640, 1746, 900, 1760, 34, 'mauer43'], [640, 1960, 900, 1974, 34, 'mauer43'], [880, 1760, 900, 1960, 34, 'mauer43'], [785, 1785, 815, 1815, 22, 'fass43'],
      [535, 2095, 565, 2125, 18, 'fass43'], [380, 1220, 520, 1360, 20, 'brunnen43'], [570, 1470, 790, 1512, 30, 'tram43'], [640, 1130, 706, 1248, 30, 't34_', 0, .7], [742, 806, 776, 840, 34, 'laut43'], [350, 846, 364, 1010, 24, 'mauer43'], [350, 1190, 364, 1340, 24, 'mauer43'], [350, 1420, 364, 1510, 24, 'mauer43'],
      [0, 1154, 300, 1170, 40, 'mauer43'], [0, 966, 264, 980, 34, 'mauer43'], [250, 980, 264, 1036, 34, 'mauer43'], [250, 1088, 264, 1154, 34, 'mauer43'], [0, 980, 40, 1154, 34, 'mauer43'], [40, 1140, 250, 1154, 34, 'mauer43'], [0, 600, 300, 966, 44, 'ruine43'], [78, 1006, 102, 1030, 20, 'fass43'],
      [0, 420, 340, 600, 44, 'ruine43'], [560, 420, 900, 760, 44, 'ruine43'], [316, 166, 594, 180, 34, 'mauer43'], [316, 180, 330, 394, 34, 'mauer43'], [580, 180, 594, 394, 34, 'mauer43'], [330, 380, 428, 394, 34, 'mauer43'], [482, 380, 580, 394, 34, 'mauer43'], [0, 60, 316, 420, 44, 'ruine43'], [594, 60, 900, 420, 44, 'ruine43'], [0, 0, 900, 60, 44, 'ruine43'],
      [398, 226, 512, 254, 20, 'ausgabe43'], [530, 200, 560, 230, 22, 'fass43']],
  },
  held: { x: 470, y: 2440, a: -.2, tracht: 'held43', druck: 0, verband: 0 },
  kalt: {
    ab: 76, auf: 6.5, mehr: 120, voll: 240, aus: 'erfroren', brotwort: 'Brot', innen: [[250, 2250, 650, 2560], [640, 1760, 880, 1960], [40, 980, 250, 1140], [330, 180, 580, 380], [0, 1654, 286, 2050]],
    ofen: [{ id: 'keller', x: 575, y: 2415, r: 96, an: 70 }, { id: 'tonne', x: 550, y: 2110, r: 74, an: 1, immer: 1 }, { id: 'lazarett', x: 800, y: 1800, r: 100, an: 1, immer: 1 }, { id: 'frau', x: 90, y: 1018, r: 92, an: 0 }, { id: 'ausgabe', x: 545, y: 215, r: 100, an: 1, immer: 1 }],
    holz: [{ id: 'klavier', x: 344, y: 2318, bx: 404, by: 2282, r: 40, n: 2, dauer: 2.4, takt: .8, laut: 0, knopf: 'KLAVIER ZERHACKEN', b: 'klopfen', merk: 'sechzig_klavier' }, { id: 'rueck', x: 404, y: 2312, unsichtbar: 1, r: 30, n: 1, dauer: 2.6, takt: .9, laut: 0, knopf: 'RÜCKWAND LÖSEN', b: 'klopfen', wenn: 'merk sechzig_ehrlich & nicht geholt klavier' }, { id: 'dach', x: 190, y: 1760, r: 38, n: 2, dauer: 4, takt: 1, laut: 74, knopf: 'BALKEN LOSBRECHEN', b: 'klopfen' }, { id: 'bahn', x: 680, y: 1530, r: 38, n: 2, dauer: 3.4, takt: 1, laut: 84, knopf: 'SITZBANK LOSBRECHEN', b: 'klopfen' }, { id: 'vorrat', x: 220, y: 1112, r: 34, n: 1, dauer: .8, takt: .6, laut: 0, knopf: 'IHR HOLZ NEHMEN', merk: 'sechzig_holz_genommen' }],
    gabe: [{ id: 'anton', x: 706, y: 1896, r: 40, max: 2, merk: 'sechzig_anton' }, { id: 'frau', x: 160, y: 1076, r: 40, max: 3, merk: 'sechzig_frau' }],
  },
  leucht: { takt: [10, 17], alarm: [5, 8], b: 60, d: 6.5 }, stimmen: { laut: ['Lautsprecher', 759, 850] }, grenze: [800, 1650],
  winden: [[759, 850, 420, 12, 9, 'ticken'], [344, 2280, 330, 1.5, 14.4, 'klavier']],
  schuss: [{ x0: 320, y0: 880, x1: 880, y1: 1470, von: [872, 780], z: 60, zz: 15, n: 2, vor: 1.1, ruhe: 3.6, takt: .9, streu: .05, art: 'gewehr', wenn: 'licht_' }, { x0: 366, y0: 840, x1: 880, y1: 1640, von: [716, 930], z: 30, zz: 15, n: 14, vor: .3, ruhe: .6, takt: .08, streu: .03, wenn: 'merk entdeckt_' }],
  dinge: [],
  trupps: {
    luedtke: [m43('kessel43b', 344, 2310, -1.57, { id: 'luedtke', schwenk: .05 })], neunzehn: [liegt43(300, 2380, .1, 0), liegt43(296, 2424, -.1, 1), liegt43(304, 2470, .05, 2), liegt43(298, 2516, 0, 0), liegt43(610, 2476, 3.1, 1), liegt43(604, 2520, 3.2, 2), liegt43(400, 2524, -1.5, 0), liegt43(450, 2528, -1.6, 1), m43('kessel43', 530, 2460, -1), m43('kessel43c', 612, 2352, 2), m43('kessel43b', 520, 2370, .8), m43('kessel43', 500, 2516, -1.4)],
    kette: [m43('kette43', 500, 2090, 1.2, { id: 'kette' }), m43('kette43', 604, 2112, 2.8, { id: 'karl' })],
    sani: [m43('sani43', 760, 1850, 2.8, { id: 'brack' }), m43('anton43', 706, 1914, -1.2, { id: 'anton' }), liegt43(690, 1800, .2, 2), liegt43(700, 1836, 0, 0), liegt43(850, 1870, 3, 1), liegt43(846, 1906, 3.1, 2), liegt43(800, 1930, -1.5, 0), liegt43(760, 1930, -1.6, 2)],
    familie: [m43('praskowja', 184, 1032, .4, { id: 'praskowja' }), m43('baba43', 70, 1100, 0, { liegt: 1 }), m43('sina43', 128, 1062, .3, { id: 'sina' }), m43('kolja43', 108, 1090, -.2, { id: 'kolja' })],
    amt: [m43('zahl43', 455, 208, 1.57, { id: 'zahl' }), m43('kette43', 366, 330, .2), m43('kessel43c', 548, 300, 2.6), m43('kessel43', 556, 340, 2.8)],
    zunge: [rot43_(880, 1010, 3.1, { id: 'serschant', rund: 1, pfad: [[700, 1040, 2], [560, 1000, 3], [440, 1130, 4], [410, 1420, 3], [560, 1420, 3], [760, 1060, 2]] }), rot43_(890, 1050, 3.1, { tracht: 'rot43b', rund: 1, pfad: [[740, 1076, 2], [600, 1040, 3], [480, 1100, 4], [420, 1452, 3], [540, 1452, 3], [800, 1090, 2]] }), rot43_(716, 940, 2.7, { waffe: 'mosin', fix: 1, schwenk: .5 })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein luedtke', 'rein neunzehn', 'rein kette', 'ziel Leg Holz nach. Dann hol das Brot', 'ende 344,2320 zum Holz', 'tipp holz'] },
    { id: 's1', wann: ['seit start 2.5'], tu: ['sag luedtke Eins noch. Dann kannst du die Axt nehmen.'] },
    { id: 's2', wann: ['seit s1 5', 'nicht sechzig_klavier'], tu: ['sag luedtke Sonst liegt noch Holz oben in der Ruine. Oder in der Straßenbahn. Da schießen sie aber.'] },
    { id: 'hackt', wann: ['geholt klavier'], tu: ['winde 1 aus', 'sag luedtke Die Seitenwand zuerst. Das a behalte ich.'] }, { id: 'hackt2', wann: ['geholt klavier 2'], tu: ['sag luedtke Das waren die Hämmer. Filz brennt schlecht.'] },
    { id: 'warmda', wann: ['geheizt keller'], tu: ['merk warmda_', 'sag luedtke Zwei Minuten hält das. Vielleicht drei, wenn keiner die Tür aufmacht.', 'tipp raus', 'ende 454,2220 die Treppe hinauf'] },
    { id: 'drauss', wann: ['oben 2226'], tu: ['punkt', 'rein sani', 'ziel Zur Ausgabe hinter dem Bahnhof', 'ende 454,360 bis zur Ausgabe', 'tipp kalt'] },
    { id: 'zettel', wann: ['nah 540 2070 130', 'nicht geholt_'], tu: ['sag kette Halt! Zettel!'] }, { id: 'zettel2', wann: ['seit zettel 2.6'], tu: ['sag held Keller elf. Verpflegung für neunzehn Mann.'] }, { id: 'zettel3', wann: ['seit zettel2 3'], tu: ['sag karl Neunzehn. Das wird den Zahlmeister freuen. Wärmen Sie sich, wenn Sie wollen, die Tonne ist umsonst.'] },
    { id: 'laza', wann: ['nah 470 1880 170'], tu: ['sag brack Rechts, Mann! Hier ist ein Ofen!'] },
    { id: 'anton', wann: ['nah 706 1896 48'], tu: ['blatt anton'] }, { id: 'zeitung', wann: ['seit anton .3'], tu: ['mantel .72', 'tipp zeitung'] },
    { id: 'platz', wann: ['oben 1640'], tu: ['punkt', 'rein familie', 'tipp platz', 'sag laut Alle sieben Sekunden stirbt ein deutscher Soldat. Stalingrad, Massengrab.'] }, { id: 'platz2', wann: ['seit platz 26'], tu: ['sag laut Eins. Zwei. Drei. Vier. Fünf. Sechs.'] },
    { id: 'licht', wann: ['seit platz 9', 'oben 1500'], tu: ['sag praskowja Sie da! Von dort wird geschossen, wenn Licht ist. Kommen Sie herein, oder gehen Sie weg.'] },
    { id: 'frau', wann: ['nah 170 1060 76'], tu: ['blatt praskowja'] },
    { id: 'brot1', wann: ['gegeben frau'], tu: ['sag sina Mama. Is’ das für alle?'] }, { id: 'brot2', wann: ['gegeben frau 2'], tu: ['sag praskowja Sagen Sie Ihren Leuten nicht, dass Sie das getan haben. Ich sage es meinen auch nicht.'] },
    { id: 'klau', wann: ['geholt vorrat'], tu: ['sag praskowja Das ist für drei Nächte.'] }, { id: 'heizf', wann: ['geheizt frau'], tu: ['merk sechzig_geheizt', 'sag praskowja Sie haben Holz über den Platz getragen, für uns. Setzen Sie sich, bis Ihre Hände wieder Ihnen gehören.'] },
    { id: 'gasse', wann: ['oben 800'], tu: ['punkt', 'rein amt'] },
    { id: 'amt', wann: ['nah 455 300 60'], tu: ['punkt', 'merk geholt_', 'blatt ausgabe'] },
    { id: 'n7', wann: ['merk brot7_'], tu: ['brot 7'] }, { id: 'n10', wann: ['merk brot10_'], tu: ['brot 10'] }, { id: 'n8', wann: ['merk brot8_'], tu: ['brot 8'] },
    { id: 'zurueck', wann: ['seit amt .5'], tu: ['punkt', 'rein zunge', 'ziel Bring das Brot in den Keller', 'ende 500,2380 zurück in den Keller', 'tipp zunge'] },
    { id: 'entd', wann: ['war alarm', 'unten 840'], tu: ['merk entdeckt_'] }, { id: 'entd2', wann: ['seit entd 14'], tu: ['vergiss entdeckt_'] },
    { id: 'zwei', wann: ['seit zurueck 6'], tu: ['sag laut Kommt herüber. Es gibt Suppe. Wer morgen noch lebt, der kommt nach Hause.'] }, { id: 'werfer', wann: ['seit zurueck 4', 'unten 860'], tu: ['bombe 430 1110 2.6', 'bombe 690 1290 3.8'] },
    { id: 'antongibt', wann: ['gegeben anton'], tu: ['sag anton Ist das von Ihnen? Oder von oben?'] }, { id: 'antongibt2', wann: ['gegeben anton 2'], tu: ['sag brack Den Rest gebe ich dem Neuen. Er weiß noch nicht, dass er nichts mehr kriegt.'] },
    { id: 'streife', wann: ['nah 540 2050 150', 'merk geholt_', 'brot 1'], tu: ['blatt streife'] }, { id: 'weg2', wann: ['merk sechzig_abgabe'], tu: ['brotab 2'] }, { id: 'warten', wann: ['merk sechzig_brief'], tu: ['waerme -.22'] },
    { id: 'aus1', wann: ['aus_ keller', 'zeit 20'], tu: ['merk aus1_'] }, { id: 'kalt2', wann: ['seit aus1 55', 'aus_ keller'], tu: ['merk sechzig_zwei'] },
    { id: 'heim', wann: ['merk geholt_', 'unten 2262'], tu: ['merk heim_'] }, { id: 'heimk', wann: ['merk heim_', 'aus_ keller'], tu: ['sag luedtke Er ist aus. Schon eine Weile.'] },
    { id: 'viel', wann: ['merk heim_', 'brot 7'], tu: ['merk viel_'] }, { id: 'halb', wann: ['merk heim_', 'brot 3', 'brotunter 7'], tu: ['merk halb_'] }, { id: 'kaum', wann: ['merk heim_', 'brot 1', 'brotunter 3'], tu: ['merk kaum_'] }, { id: 'keins', wann: ['merk heim_', 'brotunter 1'], tu: ['merk keins_', 'merk sechzig_leer'] },
    { id: 'teilen', wann: ['seit heim .6', 'nah 500 2390 120'], tu: ['blatt teilen'] }, { id: 'ende', wann: ['seit teilen .5'], tu: ['aus keller'] },
  ],
  tipps: {
    holz: ['Der Ofen im Keller brennt noch eine gute Minute. Holz gibt es am KLAVIER, gleich hier. Oder draußen, in der Ruine und in der Straßenbahn.', 'Der Ofen im Keller brennt noch eine gute Minute. Holz gibt es am Klavier (E), gleich hier. Oder draußen, in der Ruine und in der Straßenbahn.'],
    raus: ['Oben ist es achtundzwanzig Grad kalt. Rechts siehst du, wie viel Wärme du noch hast. Geh von Feuer zu Feuer.', 'Oben ist es achtundzwanzig Grad kalt. Rechts siehst du, wie viel Wärme du noch hast. Geh von Feuer zu Feuer.'],
    kalt: ['Stehen kühlt aus, Liegen noch schneller. Laufen spart Zeit, aber man hört dich. Wird der Rand weiß, brauchst du einen Ofen.', 'Stehen kühlt aus, Liegen noch schneller. Laufen (Umschalt) spart Zeit, aber man hört dich. Wird der Rand weiß, brauchst du einen Ofen.'],
    zeitung: ['Zeitung unter dem Mantel: Du frierst jetzt langsamer.', 'Zeitung unter dem Mantel: Du frierst jetzt langsamer.'],
    platz: ['Solange eine Leuchtkugel brennt, schießt von rechts oben jemand auf alles, was steht. Duck dich hinter den Brunnen, den Panzer oder in einen Trichter, bis es dunkel ist. Aber nicht zu lange.', 'Solange eine Leuchtkugel brennt, schießt von rechts oben jemand auf alles, was steht. Duck dich (Leertaste) hinter den Brunnen, den Panzer oder in einen Trichter, bis es dunkel ist. Aber nicht zu lange.'],
    zunge: ['Auf dem Platz sind jetzt Rotarmisten in Schneehemden. Sie suchen einen, den sie ausfragen können. Ein ZIEGEL lockt sie weg. Wenn der Lautsprecher tickt, hört man deine Schritte nicht.', 'Auf dem Platz sind jetzt Rotarmisten in Schneehemden. Sie suchen einen, den sie ausfragen können. Ein Ziegel (G) lockt sie weg. Wenn der Lautsprecher tickt, hört man deine Schritte nicht.'],
  },
  ausgaenge: ['keller', 'erfroren', 'verwundet', 'gefangen'], tafel: { erfroren: ['Eingeschlafen', 'Es wird warm, ganz plötzlich. Das ist kein gutes Zeichen.'], verwundet: ['Getroffen', 'Links oben, unter dem Schlüsselbein. Der Schnee ist angenehm kühl.'], gefangen: ['Eine Zunge', 'So nennen sie einen, den sie lebend holen. Einer hält dir den Mund zu. Seine Handschuhe riechen nach Machorka.'] }, ende: { y: 2060, t: 'die Straße hinauf' },
  zahlen: S => ({ brot: S.ka.brot }), bericht() { },
  rufen: { horch: ['Tscho eto?', 'Tíche!', 'Slýschisch?'], alarm: ['Fritz! Schiwýom!', 'Stoj! Ruki!', 'Wot on!'], bombe: [], verloren: ['Uschól.', 'Gdje on?'], laden: [], vor: ['Obchodí!'], unten: [], haende: [], weg: ['Nasád!'] },
  rufe: { klamm: ['held: Ich spüre die Finger nicht mehr.'], starr: ['held: Nur kurz hinsetzen. Nein. Nicht hinsetzen.'], wund: ['held: Mich hat’s erwischt. Weiter.'], ofen_keller: ['luedtke: Das war das letzte Scheit.'] },
  szenen: {
    anton: `
@ lazarett nacht | anton43 m sitzt muede | sani43 l | du r nah
> Er sitzt auf einer Munitionskiste und hat Zeitungspapier um die Füße gewickelt, mit Schnur. Seine Stiefel, sagt der Sanitäter, trägt jetzt einer, der noch gehen kann.
anton43: Sie sind Flieger. Ich seh’s am Kragen. Kommen heute noch welche?
> Du hast sie gezählt, so wie jede Nacht. Sieben sind gekommen, drei haben abgeworfen, ohne zu landen. Man hört das am Motor.
?? Er ist neunzehn, er heißt Anton Huber, und er wartet auf einen Platz. Was sagst du ihm?
? „Sieben. Aber kaum einer landet noch.“ {sechzig_wahrheit} -> wahr
? „Sieben. Morgen kommen sicher mehr.“ {sechzig_trost} -> trost
:wahr
anton43: Danke. Der Sani sagt immer, morgen.
> Er zieht zwei Zeitungen unter sich hervor und hält sie dir hin.
-> zeitung
:trost
anton43: Morgen. Das sagt der Sani auch.
> Er glaubt dir nicht, aber er ist höflich. Er zieht zwei Zeitungen unter sich hervor und hält sie dir hin.
-> zeitung
:zeitung
anton43: Unter den Mantel damit, vorn und hinten. Lesen brauchen Sie’s nicht. Da steht, dass es uns gut geht.`,
    praskowja: `
@ keller nacht | praskowja43 l ernst | baba43 mr sitzt | sina43 m | du r nah
> Eine Kellertür, dahinter eine Frau in zwei Mänteln, eine Alte auf einer Matratze und zwei Kinder, die dich ansehen, wie man einen Hund ansieht, den man nicht kennt. Der Ofen ist kalt. Daneben liegt ein Bündel Holz, ordentlich verschnürt.
praskowja43: Machen Sie die Tür zu, bitte. Was hier an Wärme ist, gehört uns.
> Sie spricht Deutsch wie aus einem alten Buch. Sie hat es von den Noten, sagt sie später. „Nicht schnell“, „etwas zurückhaltend“. Sie war Klavierlehrerin.
praskowja43: Sie kommen aus dem Keller Nummer elf, mit dem runden Treppengeländer. Das ist mein Keller. Im November hat ein Offizier uns hinausgeschickt. Für eine Nacht, hat er gesagt.
?? Sie sieht auf deine Hände. „Steht das Klavier noch?“, fragt sie. Was sagst du?
{wenn hier.sechzig_klavier}? „Nein. Wir haben es verheizt.“ {sechzig_wahr} -> wahr
{wenn hier.sechzig_klavier}? „Ja. Es steht noch.“ {sechzig_luege} -> luege
{wenn !hier.sechzig_klavier}? „Ja. Jemand spielt jede Nacht darauf.“ {sechzig_gehoert} -> spielt
{wenn !hier.sechzig_klavier}? „Ja. Aber es ist das letzte Holz, das wir haben.“ {sechzig_ehrlich} -> holz
? Nichts. -> still
:wahr
> Sie nickt, als hätte sie es schon gerochen.
praskowja43: Ein Becker, aus Petersburg. Mein Vater hat dafür zwei Kühe verkauft. Hat es wenigstens gut gebrannt?
held: Ja.
praskowja43: Das freut mich. Es hat bei mir immer geklemmt.
-> ende
:luege
praskowja43: Sie haben Lack am Ärmel.
> Schwarzen, und er ist geschmolzen. Du siehst hin und sie auch. Sie sagt nichts mehr dazu, und das ist schlimmer als alles, was sie sagen könnte.
-> ende
:spielt
praskowja43: Schumann. Ich weiß. Man hört es bis hierher, wenn der Lautsprecher schweigt. Die Kinder schlafen dabei ein.
> Zum ersten Mal sieht sie dich an und nicht deine Uniform.
praskowja43: Sagen Sie ihm, er spielt das hohe F zu laut. Es ist eine Frage, keine Antwort.
-> ende
:holz
> Sie denkt nach. Dann zeichnet sie mit dem Finger ein Rechteck auf den Tisch.
praskowja43: Die Rückwand. Fünf Bretter, mit Haken. Da ist kein Ton darin. Nehmen Sie die Rückwand, dann haben Sie eine Nacht, und es bleibt ein Klavier.
-> ende
:still
praskowja43: Also nicht.
> Sie zieht dem Kleinen die Mütze über die Ohren. „Wärmen Sie sich nicht zu lange“, sagt sie. „Es ist nichts da, woran.“`,
    ausgabe: `
@ keller nacht | kolbe43 l | kiste 24 92 s80 | soldat mr muede | du r nah
> Drei Hindenburglichter, eine Briefwaage, ein Pelzkragen. Oberzahlmeister Kolbe wiegt jedes Stück zweimal. Es ist gefroren und klingt auf der Waage wie Holz.
kolbe43: Keller elf. Neunzehn Mann. Wie viele davon schießen?
held: Sieben. Die anderen sind verwundet oder haben Fieber.
kolbe43: Dann sieben Portionen zu sechzig Gramm. Wer nicht kämpft, steht nicht mehr auf der Liste. Das kommt in den nächsten Tagen ohnehin von oben. Ich fange nur früher an, damit es sich ausgeht.
> Er sagt es nicht böse. Er sagt es wie einer, der seit Wochen dieselbe Rechnung macht, und sie geht nie auf.
?? Sieben Portionen für neunzehn Mann. Was tust du?
? Sie nehmen und gehen. {brot7_} -> sieben
? „Ich habe mich verzählt. Es sind zehn, die schießen.“ {brot10_, sechzig_zehn} -> zehn
? „Schreiben Sie auf, dass zwölf nichts bekommen. Und unterschreiben Sie.“ {brot8_, sechzig_unterschrift} -> schrift
:sieben
> Sieben Stück, in ein Fußlappentuch gewickelt. Zusammen wiegen sie weniger als deine Stiefel.
-> ende
:zehn
> Er sieht dich lange an. Dann legt er drei Stück dazu.
kolbe43: Um sieben Uhr früh komme ich zählen. Zehn Mann, stehend, mit Gewehr.
-> ende
:schrift
> Er hat den Stift schon in der Hand. Dann legt er ihn hin, sehr vorsichtig, als wäre er geladen.
kolbe43: Das unterschreibt mir oben auch keiner.
> Er legt ein achtes Stück dazu, ohne es zu wiegen, und sieht dabei zur Seite.`,
    streife: `
@ ruinen nacht +schutt | kette43 l | karl43 ml | glut 30 100 s50 | du r nah
kette43: Halt. Was haben Sie da unter dem Mantel?
held: Brot. Für neunzehn Mann.
kette43: Verpflegung wird eingesammelt und neu verteilt. Zwei Portionen bleiben hier.
> Der andere sieht ins Feuer. Er heißt Karl, und er hat vorhin gesagt, die Tonne sei umsonst.
?? Sie haben Maschinenpistolen und Hunger. Was tust du?
? Zwei Stück hinlegen und weitergehen. {sechzig_abgabe} -> gibt
? „Zeigen Sie mir den Befehl dafür.“ {sechzig_brief} -> befehl
:gibt
> Du legst zwei Stück auf den Rand der Tonne. Keiner greift danach, solange du hinsiehst.
-> ende
:befehl
> Es gibt keinen. Alle drei wisst ihr es. Der Schnee fällt in die Tonne und zischt, und niemand sagt etwas, bis dir die Knie zittern.
karl43: Lass ihn, Ernst. Das ist ein Flieger. Vielleicht kommt der hier noch raus.
> Er zieht einen Brief aus dem Handschuh. Er ist ganz weich vom Tragen.
karl43: An meine Frau. Falls Sie einen Platz kriegen. Sonst werfen Sie ihn in den Ofen, dann war er wenigstens zu etwas gut.`,
    teilen: `
@ keller nacht | luedtke43 l | klavier 70 88 s80 | landser m liegt muede | du r nah
{wenn hier.sechzig_zwei}> Der Ofen ist aus gewesen, zu lange. Zwei sind eingeschlafen und nicht wieder aufgewacht. Man hat ihnen die Decken gelassen, noch.
{wenn hier.keins_}> Du wickelst das Tuch auf, und es ist leer. Keiner fragt, wo das Brot ist. Lüdtke sagt nur: „Dann eben Musik.“
{wenn hier.keins_}-> ende
{wenn hier.viel_}> Du wickelst das Tuch auf. Sie zählen mit den Augen, alle, auch die mit Fieber.
{wenn hier.halb_}> Du wickelst das Tuch auf. Es sind weniger, als auf dem Zettel stehen. Das sehen alle, und keiner fragt.
{wenn hier.kaum_}> Du wickelst das Tuch auf. Es ist kaum mehr als eine Handvoll. Einer lacht leise, und dann hustet er lange.
luedtke43: Sieben stehen auf der Liste. Also, wie machen wir’s?
?? Er hat eine Klaviersaite zwischen zwei Holzstücke gespannt. Damit schneidet er Brot, sagt er, dünner als jedes Messer. Wie teilst du?
? Nach der Liste. Wer morgen schießen muss, der isst. {sechzig_liste} -> liste
? In gleiche Teile, für jeden, der atmet. {sechzig_gleich} -> gleich
? Zuerst die mit Fieber, die anderen warten bis morgen. {sechzig_kranke} -> kranke
:liste
> Die auf der Liste essen mit dem Gesicht zur Wand. Es ist sehr still, man hört jeden Zahn. Dann bricht einer sein Stück durch, legt die Hälfte auf die Decke neben sich und dreht sich wieder um. Niemand hat etwas gesehen.
-> ende
:gleich
> Lüdtke schneidet. Die Scheiben sind so dünn, dass der Schein vom Ofen durchgeht. Niemand sagt danke, und niemand sagt, dass es nicht reicht. Sie kauen sehr lange.
-> ende
:kranke
> Zwei können nicht mehr schlucken. Einer gibt es dir zurück, ganz höflich, wie etwas, das ihm nicht gehört. Einer hält es bis zum Morgen in der Hand. Die sieben von der Liste sehen zu und sagen nichts, und das kostet sie mehr als das Schießen.`,
  },
};
/* ===== Einsatz „Zwischen den Linien“, Cholm, Nacht zum 6. Februar 1942 =====
   Belegt: Cholm am Lowat war vom 21. Januar bis zum 5. Mai 1942 eingeschlossen, bei bis zu 46 Grad Kälte. Der Landeplatz lag unter Beschuss vor der eigenen Linie; am 3. Februar gingen dort drei Ju 52 verloren, danach wurde abgeworfen und mit Lastenseglern versorgt.
   Was abgeworfen wurde, fiel oft zwischen die Linien, und beide Seiten holten es sich nachts. In den Kellern lagen Verwundete und Einwohner nebeneinander.
   „Anna und Marta baden“ stand in sowjetischen Deutschbüchern; Deutsch war dort bis 1941 die häufigste Fremdsprache.
   Erfunden: die Begegnung, Mitja, der Unterarzt, der Posten und der Behälter.
   Die Regel ist die Kälte (09-kaelte.js), dazu ein Schlitten und eine Last, die einer allein nicht bewegt. */
const cholm_ = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .16, tracht, x, y, a, seh: 260, ...o });
EINSAETZE.behaelter = {
  id: 'behaelter', name: 'Zwischen den Linien', ort: 'Cholm', wann: '6. Februar 1942, kurz vor Mitternacht, einundvierzig Grad Kälte', mond: [.44, .52, 400], schnee: { sturm: .25 }, ohne: 1, tarn: 1, scharf: .55, fang: 'gefangen', schwer: 'verwundet', wurf: { n: 'Eis' }, laut: '', grenze: [0, 1500],
  karte: {
    w: 900, h: 2040, saat: 4202, wellen: [[210, 4], [70, 2.4], [22, .9]], keller: [[300, 1740, 600, 1950]], stufen: [[424, 1690, 478, 1740]], verschneit: 1,
    schutt: [[60, 1580, 210, 1680, 20], [690, 1590, 860, 1690, 20]], draht: [{ p: [[40, 1412], [210, 1404], [370, 1418]], b: 30 }, { p: [[540, 1408], [700, 1416], [870, 1402]], b: 30 }, { p: [[80, 480], [240, 474], [400, 486]], b: 30 }, { p: [[560, 450], [700, 458], [830, 446]], b: 30 }],
    trichter: [[470, 640, 62, 17], [330, 760, 34, 11], [600, 820, 36, 12], [280, 930, 36, 12], [430, 930, 30, 10], [720, 960, 34, 11], [200, 1120, 34, 11], [330, 1270, 36, 12], [560, 1330, 32, 10], [700, 1300, 34, 11], [180, 700, 34, 11], [690, 640, 34, 11], [560, 520, 32, 10], [360, 560, 30, 10]],
    kasten: [
      [286, 1726, 424, 1740, 34, 'mauer43'], [478, 1726, 614, 1740, 34, 'mauer43'], [286, 1740, 300, 1964, 34, 'mauer43'], [600, 1740, 614, 1964, 34, 'mauer43'], [286, 1950, 614, 1964, 34, 'mauer43'], [0, 1740, 286, 2040, 44, 'ruine43'], [614, 1740, 900, 2040, 44, 'ruine43'], [286, 1964, 614, 2040, 40, 'ruine43'],
      [535, 1772, 565, 1802, 22, 'fass43'], [40, 1510, 424, 1536, 24, 'wall42'], [486, 1510, 870, 1536, 24, 'wall42'],
      [440, 985, 496, 1290, 38, 'ju43_', 0, 'rumpf'], [496, 1056, 760, 1132, 18, 'ju43_', 0, 'flaeche'], [372, 1062, 440, 1128, 18, 'ju43_', 0, 'stumpf'],
      [428, 628, 506, 652, 14, 'bombe42', 0, .1], [540, 560, 640, 628, 3, 'schirm42']],
  },
  held: { x: 470, y: 1840, a: -1.57, tracht: 'held43', druck: 0, verband: 0 }, schlitten: { x: 452, y: 1640, a: -1.57 },
  kalt: {
    ab: 88, auf: 5.5, mehr: 90, voll: 200, aus: 'erfroren', innen: [[300, 1740, 600, 1950], [496, 1132, 760, 1236]],
    ofen: [{ id: 'keller', x: 550, y: 1787, r: 100, an: 1, immer: 1 }, { id: 'dose', x: 640, y: 1172, r: 78, an: 0, nah: 1, licht: 90 }], holz: [], gabe: [],
  },
  leucht: { takt: [11, 18], alarm: [6, 9], b: 30, d: 6.5 },
  schuss: [{ x0: 60, y0: 480, x1: 860, y1: 1480, von: [290, 150], bis: [320, 160], z: 60, zz: 15, n: 7, vor: 1, ruhe: 2.6, takt: .1, streu: .055, wenn: 'licht_ & nicht behaelter_hand' }, { x0: 60, y0: 480, x1: 860, y1: 1480, von: [680, 150], z: 60, zz: 15, n: 6, vor: .7, ruhe: 1.6, takt: .1, streu: .045, wenn: 'licht_ & merk behaelter_pistole' }],
  arbeit: [
    { id: 'dose', x: 640, y: 1172, r: 40, dauer: 2.6, takt: .9, laut: 0, knopf: 'BENZIN ANZÜNDEN', b: 'feuer' },
    { id: 'allein', x: 470, y: 668, r: 42, dauer: 2.2, takt: .8, laut: 70, knopf: 'UMDREHEN', b: 'heben' },
    { id: 'zusammen', x: 470, y: 668, r: 46, dauer: 3.4, takt: .85, laut: 120, knopf: 'UMDREHEN', b: 'heben', wenn: 'merk zuzweit_' },
  ],
  dinge: [],
  trupps: {
    arzt: [cholm_('sani43', 520, 1830, 2.6, { id: 'wessel' }), cholm_('kessel43c', 330, 1780, 0, { liegt: 1 }), cholm_('kessel43', 332, 1826, .1, { liegt: 1 }), cholm_('kessel43b', 330, 1872, -.1, { liegt: 1 }), cholm_('baba43', 334, 1916, 0, { liegt: 1 }), cholm_('kolja43', 380, 1922, -.4), cholm_('kessel43c', 570, 1880, 3.1, { liegt: 1 }), cholm_('kessel43', 566, 1922, 3.2, { liegt: 1 })],
    wache: [cholm_('posten42', 404, 1556, -1.4, { id: 'posten', waffe: 'k98' }), cholm_('posten42', 560, 1558, -1.7, { waffe: 'k98' })],
    mitja: [cholm_('mitja42', 470, 600, 1.57, { id: 'mitja' })],
    holer: [{ waffe: 'ppsch', tracht: 'rot43', x: 300, y: 380, a: 1.2, id: 'starschina', mut: 1, rund: 1, pfad: [[360, 500, 2], [450, 580, 6], [610, 520, 4], [420, 700, 4]] }, { waffe: 'ppsch', tracht: 'rot43', x: 600, y: 370, a: 1.9, mut: 1, rund: 1, pfad: [[580, 520, 2], [520, 590, 6], [380, 620, 4], [560, 720, 4]] }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein arzt', 'rein wache', 'ziel Hol den Behälter', 'ende 452,1650 zum Schlitten', 'tipp schlitten'] },
    { id: 's1', wann: ['seit start 1.6'], tu: ['sag wessel Fünf sind gefallen. Einer liegt draußen, hinter Ihrer Ju. Verbandzeug, wenn wir Glück haben.'] }, { id: 's2', wann: ['seit s1 5.5'], tu: ['sag wessel Seit gestern verbinde ich mit Gardinen.'] },
    { id: 'raus', wann: ['oben 1700'], tu: ['punkt'] }, { id: 'hat', wann: ['zieht_'], tu: ['ende 470,690 bis zum Behälter', 'tipp kalt'] },
    { id: 'wall', wann: ['nah 455 1570 70'], tu: ['sag posten Parole ist Narwa. Merk sie dir, ich merk mir nichts mehr.'] },
    { id: 'feld', wann: ['oben 1490'], tu: ['punkt', 'tipp feld'] },
    { id: 'ju', wann: ['nah 600 1190 170', 'oben 1400'], tu: ['sag held Da ist sie. Am Dienstag hab ich dich noch gelandet.', 'tipp dose'] },
    { id: 'brennt', wann: ['getan dose'], tu: ['heiz dose 34', 'sag held Dreißig Sekunden Sprit. Mehr war nicht mehr drin.'] },
    { id: 'da', wann: ['nah 470 668 90'], tu: ['punkt', 'sag held Der Deckel liegt unten. Natürlich.'] },
    { id: 'gehtnicht', wann: ['getan allein'], tu: ['sag held Zwei Zentner. Und er ist angefroren.', 'rein mitja'] },
    { id: 'mitja', wann: ['seit gehtnicht 2.4'], tu: ['blatt mitja'] },
    { id: 'zuz', wann: ['merk behaelter_hand'], tu: ['merk zuzweit_', 'ziel Umdrehen, zusammen', 'waerme .25'] }, { id: 'zuz2', wann: ['merk behaelter_pistole'], tu: ['merk zuzweit_', 'ziel Umdrehen lassen', 'waerme .25'] },
    { id: 'zaehlt', wann: ['tut zusammen', 'merk behaelter_hand'], tu: ['sag mitja Ras. Dwa.'] }, { id: 'zaehlt2', wann: ['seit zaehlt 1.4'], tu: ['sag held Drei.'] },
    { id: 'offen', wann: ['getan zusammen', 'merk behaelter_hand'], tu: ['blatt teilen'] }, { id: 'offen2', wann: ['getan zusammen', 'merk behaelter_pistole'], tu: ['blatt nehmen'] },
    { id: 'suchen', wann: ['seit mitja 24', 'oben 900'], tu: ['rein holer', 'sag starschina Mitja! Gdje ty tam?'] }, { id: 'suchen2', wann: ['seit suchen 2.6', 'merk behaelter_hand'], tu: ['sag mitja Geh. Geh!'] },
    { id: 'voll', wann: ['seit offen .4', 'schlittennah 470 640 190'], tu: ['beladen 2 Verbandzeug', 'merk voll_', 'geh mitja 470 300'] }, { id: 'voll2', wann: ['seit offen2 .4', 'schlittennah 470 640 190'], tu: ['beladen 4 alles', 'merk voll_', 'geh mitja 470 300'] },
    { id: 'fehlt', wann: ['seit mitja .5', 'nicht voll_', 'nicht behaelter_fort', 'getan zusammen'], tu: ['sag held Der Schlitten steht noch hinten. Ohne den geht nichts.', 'ziel Hol erst den Schlitten her'] },
    { id: 'ab', wann: ['merk voll_'], tu: ['punkt', 'ziel Zieh den Schlitten heim', 'ende 452,1660 bis zum Keller', 'tipp heim'] }, { id: 'ab2', wann: ['merk behaelter_fort'], tu: ['punkt', 'merk behaelter_leer', 'waerme .3', 'ziel Zurück in den Keller', 'ende 452,1660 bis zum Keller'] },
    { id: 'still', wann: ['seit ab 5', 'merk behaelter_hand', 'licht_', 'unten 760'], tu: ['sag held Er sieht mich. Er muss mich sehen. Warum schießt er nicht?'] }, { id: 'still2', wann: ['seit still 9', 'licht_'], tu: ['sag held Der Gurt. Vielleicht ist nur der Gurt gefroren.'] },
    { id: 'eins', wann: ['seit ab 3', 'merk behaelter_pistole'], tu: ['bombe 520 900 2.4', 'bombe 400 1080 4'] }, { id: 'mitn', wann: ['schlittennah 452 1470 60', 'merk voll_'], tu: ['merk nahda_'] },
    { id: 'parole', wann: ['unten 1452', 'merk voll_', 'nah 455 1500 120'], tu: ['punkt', 'blatt parole'] }, { id: 'parole2', wann: ['unten 1452', 'merk behaelter_fort', 'nah 455 1500 120'], tu: ['blatt parole'] },
    { id: 'wart', wann: ['merk behaelter_wartet'], tu: ['waerme -.32'] },
    { id: 'ziel', wann: ['merk voll_', 'schlittennah 452 1650 74', 'seit parole .3'], tu: ['aus zurueck'] }, { id: 'ziel2', wann: ['seit parole2 .3', 'unten 1700'], tu: ['aus zurueck'] },
    { id: 'verg', wann: ['merk voll_', 'unten 1700', 'nicht nahda_'], tu: ['sag wessel Und wo ist der Schlitten?'] },
  ],
  tipps: {
    schlitten: ['Draußen steht ein Bootsschlitten. Stell dich daneben und tippe auf ZIEHEN. Mit dem Seil in der Hand kannst du nicht laufen.', 'Draußen steht ein Bootsschlitten. Stell dich daneben und drück E zum Ziehen. Mit dem Seil in der Hand kannst du nicht laufen.'],
    kalt: ['Einundvierzig Grad. Du hast gut eine Minute, dann brauchst du Wärme oder Windschatten.', 'Einundvierzig Grad. Du hast gut eine Minute, dann brauchst du Wärme oder Windschatten.'],
    feld: ['Wenn eine Leuchtkugel brennt, schießen sie. HINLEGEN, in einen Trichter oder hinter das Wrack. Aber im Schnee liegen kühlt doppelt so schnell aus.', 'Wenn eine Leuchtkugel brennt, schießen sie. Hinlegen (Leertaste), in einen Trichter oder hinter das Wrack. Aber im Schnee liegen kühlt doppelt so schnell aus.'],
    dose: ['Unter der Tragfläche ist Windschatten. Im Tank ist noch ein Rest Benzin: Eine Konservendose voll davon brennt eine halbe Minute. Einmal.', 'Unter der Tragfläche ist Windschatten. Im Tank ist noch ein Rest Benzin: Eine Konservendose voll davon (E) brennt eine halbe Minute. Einmal.'],
    heim: ['Beladen ist der Schlitten langsam, und die Kufen hört man weit. Nimm das Seil wieder auf (ZIEHEN).', 'Beladen ist der Schlitten langsam, und die Kufen hört man weit. Nimm das Seil wieder auf (E).'],
  },
  ausgaenge: ['zurueck', 'erfroren', 'verwundet', 'gefangen'], tafel: { erfroren: ['Der Schnee ist weich', 'Du wolltest nur kurz liegen bleiben. Es wird warm, und das stimmt nicht.'], verwundet: ['Getroffen', 'Der Schlitten rutscht noch ein Stück ohne dich weiter.'], gefangen: ['Eine Zunge', 'Sie sind zu zweit und leiser als der Schnee. Der eine flucht, der andere hebt deine Mütze auf und setzt sie dir wieder auf.'] }, ende: { y: 1500, t: 'durch den Schneewall' },
  bericht() { },
  rufen: { horch: ['Tscho eto?', 'Slýschisch?'], alarm: ['Fritz! Derschí jewó!', 'Stoj!'], bombe: [], verloren: ['Uschól.', 'Gdje on?'], laden: [], vor: ['Obchodí!'], unten: [], haende: [], weg: ['Nasád!'] },
  rufe: { klamm: ['held: Die Finger. Ich hab keine Finger mehr.'], starr: ['held: Nicht hinsetzen. Bloß nicht hinsetzen.'], wund: ['held: Mich hat’s. Weiter, weiter.'], wiederwarm: ['held: Jetzt tut es weh. Gut so.'] },
  szenen: {
    mitja: `
@ schnee nacht | mitja42 l | du r nah pelzmuetze
> Auf der anderen Seite des Trichters liegt einer. Er liegt da schon länger, auf seiner Mütze ist Schnee, der nicht schmilzt. Neben ihm ein Schlitten wie deiner, nur kleiner. Er sieht den Behälter an, dann dich, und beide seht ihr dasselbe: Der Deckel liegt unten.
> Er ist höchstens achtzehn. Sein Gewehr steckt mit dem Lauf im Schnee. Deine Pistole ist in der Jacke, an der warmen Seite.
mitja42: Anna und Marta baden.
> Du glaubst, du hast dich verhört.
mitja42: Anna badet. Marta badet. Das ist Schule. Fünfte Klasse.
> Mehr Deutsch hat er nicht, und dir fällt kein russisches Wort ein, das man zu jemandem sagen kann. Eure Atemwolken stehen über dem Behälter und werden eine.
?? Allein bekommt ihn keiner von euch herum. Was tust du?
? Auf den Behälter zeigen und die Hände anhauchen. „Umdrehen. Zusammen.“ {behaelter_hand} -> hand
? Die Pistole ziehen. „Du drehst. Ich sehe zu.“ {behaelter_pistole} -> pistole
? Rückwärts aus dem Trichter kriechen, ganz langsam. {behaelter_fort} -> fort
:hand
mitja42: Um-dre-hen.
> Er probiert das Wort wie etwas Heißes. Dann zieht er die Fäustlinge aus, zeigt auf die Griffe und sagt auch eines: „Wmeste.“ Du verstehst es sofort.
-> ende
:pistole
> Er sieht auf die Pistole und nicht erschrocken, eher enttäuscht, wie in der Schule, wenn einer abschreibt. Dann zieht er die Fäustlinge aus, weil man mit Fäustlingen die Griffe nicht fassen kann.
-> ende
:fort
> Er rührt sich nicht. Du auch nicht, außer rückwärts. Als du über den Rand bist, liegt er immer noch da, und du weißt, dass er jetzt allein davorliegt und genauso wenig weggehen kann wie du vorhin.`,
    teilen: `
@ schnee nacht | mitja42 l | kiste 50 92 s90 | du r nah pelzmuetze
> Er kippt mit einem Laut, den man bis Moskau hört. Ihr liegt beide flach und wartet. Nichts.
> Unter dem Deckel ein Zettel: „Haltet aus! Eure Fliegerhorstkompanie.“ Darunter vier Pakete Verbandzeug, zwei Säcke Hartbrot, ein Sack Handschuhe und zwei Kästen Munition für das Maschinengewehr.
> Mitja zeigt auf sich, damit du weißt, dass er so heißt. Dann zeigt er auf die Säcke, auf dich, auf sich, und hebt die Schultern.
?? Wie teilt ihr?
? Das Verbandzeug für dich, das Brot für ihn. {behaelter_verband} -> verband
? Von allem jedem die Hälfte. {behaelter_haelfte} -> haelfte
:verband
> Er schüttelt den Kopf, bricht einen Sack auf und stopft dir vier Scheiben Hartbrot in die Jacke. Du nimmst ein Verbandpäckchen und stopfst es in seine. Mehr Verhandlung gibt es nicht.
-> kasten
:haelfte
> Zwei Pakete, ein Sack. Zwei Pakete, ein Sack. Die Handschuhe teilt ihr paarweise, und einmal lacht er, weil er zwei linke erwischt hat, und dann hält er sich selbst den Mund zu.
-> kasten
:kasten
> Bleiben die zwei Kästen. Sechshundert Schuss. Ihr seht beide lange hin.
?? Was wird mit der Munition?
? In den Schnee damit, und Schnee darüber. {behaelter_vergraben} -> grab
? Einen auf deinen Schlitten heben. Den anderen soll er haben. {behaelter_munition} -> munition
:grab
> Ihr grabt mit den Händen, jeder auf seiner Seite. Es geht schnell. Als die Kästen weg sind, klopft er den Schnee fest wie ein Beet.
mitja42: Anna und Marta baden.
held: Ja. Genau.
-> ende
:munition
> Er nimmt seinen und du deinen. Keiner sieht den anderen dabei an. Ihr habt gerade dafür gesorgt, dass morgen auf beiden Seiten wieder geschossen werden kann, und das wisst ihr.`,
    nehmen: `
@ schnee nacht | mitja42 l | kiste 50 92 s90 | du r nah pelzmuetze
> Er kippt ihn allein, mit der Schulter und mit den bloßen Händen. Es dauert, und an der einen Stelle, wo er festgehalten hat, bleibt etwas am Metall. Er sagt nichts. Er sieht nur nach.
> Vier Pakete Verbandzeug, zwei Säcke Hartbrot, ein Sack Handschuhe, zwei Kästen Munition. Er lädt alles auf deinen Schlitten, ordentlich, das Schwere nach unten. Seine Fäustlinge liegen noch im Schnee.
?? Er steht da mit leeren Händen und wartet, was du jetzt tust. Und?
? Ihm ein Paar Handschuhe und einen Sack Brot hinwerfen. {behaelter_handschuh} -> gibt
? Nichts. Rückwärts gehen, die Pistole oben. {behaelter_alles} -> nichts
:gibt
> Er fängt sie nicht auf. Er lässt sie liegen, bis du über den Rand bist. Dann hörst du, wie er sie anzieht.
-> ende
:nichts
mitja42: Anna badet. Marta badet.
> Er sagt es sehr leise. Du wünschst dir, er hätte geflucht.`,
    parole: `
@ schnee nacht | posten42 l | du r pelzmuetze
> Hinter der Schneemauer klickt etwas, das du gut kennst.
posten42: Parole!
held: Narwa!
posten42: Falsch. Seit Mitternacht gilt eine neue.
> Es ist eine Minute nach zwölf, vielleicht zwei. Er heißt Ewald und hat seit vier Tagen nicht geschlafen, und sein Finger liegt da, wo er nicht liegen sollte.
?? Die neue kennst du nicht. Was rufst du?
? „Ick hab keene neue. Ick hab ’n Schlitten, und ick hab die Schnauze voll.“ {behaelter_berlin} -> berlin
? „Ewald. Vor zwei Stunden hast du mir selbst gesagt, dass du dir nichts merkst.“ {behaelter_ewald} -> ewald
? Nichts. Hinlegen und warten, bis die Ablösung kommt. {behaelter_wartet} -> wartet
:berlin
> Es ist lange still.
posten42: Welcher Bezirk?
held: Treptow. Kiefholzstraße. Hinterhaus.
posten42: So flucht kein Russe. Komm rein.
-> ende
:ewald
> Es klickt noch einmal, diesmal in die andere Richtung.
posten42: Ich weiß die neue auch nicht. Ich weiß nur, dass es eine gibt.
> Dann lacht er, und es klingt, als würde er gleich damit aufhören und mit etwas anderem anfangen.
-> ende
:wartet
> Zwanzig Minuten. Du zählst Zehen und kommst nicht mehr auf zehn. Dann eine zweite Stimme, ausgeruht und verärgert: „Mensch, Ewald, das ist der Flieger!“`,
  },
};
/* ===== Einsatz „Von Tür zu Tür“, Berlin-Moabit, Nacht vom 26. auf den 27. Februar 1943 =====
   Belegt: Am 27. Februar 1943 verhafteten Gestapo, SS und Polizei in Berlin über 8.000 jüdische Menschen, die meisten an ihren Arbeitsplätzen in der Rüstung, andere zu Hause oder auf der Straße. Vorher warnten Kollegen, Vorarbeiter und in einem Fall sogar ein Polizist. Rund 4.000 entkamen zunächst, mehr als die Hälfte von ihnen wurde später gefasst.
   Seit April 1942 musste an jeder jüdischen Wohnung ein schwarzer Stern auf weißem Papier kleben. Wohnungen, aus denen Menschen deportiert worden waren, versiegelte die Gestapo.
   Erfunden: diese Häuser, alle Namen, der Luftschutzwart Zoch, der Wachtmeister Grabowski und die drei Verstecke.
   Es gibt mehr Menschen als Plätze (acht wollen mit, sechs passen). Das ist Absicht, und kein Weg wird als der richtige gelobt. Was um sechs geschieht, sieht man nicht, man hört davon.
   Karte: unten die Jagowstraße, dann die Vorderhäuser mit ihren Fluren, drei Höfe, die Quergebäude, oben die Querstraße mit der Kneipe. */
const flur43_ = (x, y0, y1) => [[x, y0, x + 80, y1]], alt43_ = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a, ...o });
const RUF43 = { marcus: ['edith', 'peter'], baer: ['baer', 'baerin', 'mirjam'], wolff: ['wolff', 'wolffin'], levy: ['levy'] };
EINSAETZE.tueren = {
  id: 'tueren', name: 'Von Tür zu Tür', ort: 'Berlin-Moabit, Jagowstraße', wann: '27. Februar 1943, zwei Uhr früh', mond: [.27, .46, 230], ohne: 3, tarn: 1, scharf: .55, fang: 'gefasst', wurf: { n: 'Kohle' }, flucht: 'Gesehen! In den Hof, ins Dunkle', gruppenwort: ['Bei dir', 'in Sicherheit'], laut: '',
  zaehl: { wer: 'held', kopf: 'Es ist', bis: 9, takt: 28, worte: [['zwei Uhr', '', ''], ['halb drei', '', ''], ['drei Uhr', '', ''], ['halb vier', '', ''], ['vier Uhr', 'held', 'Vier. Noch zwei Stunden.'], ['halb fünf', '', ''], ['fünf Uhr', 'held', 'Oben geht das erste Licht an. Frühschicht.'], ['halb sechs', 'held', 'Irgendwo laufen Motoren warm. Viele.'], ['sechs Uhr', '', ''], ['sechs Uhr', '', '']] },
  karte: {
    w: 900, h: 1640, saat: 2702, wellen: [[190, 1], [64, .6], [21, .4]],
    pflaster: [[0, 150, 900, 330], [0, 1290, 900, 1470], [12, 560, 888, 1000]], dielen: [...flur43_(130, 346, 560), ...flur43_(410, 330, 560), ...flur43_(700, 346, 560), ...flur43_(130, 1000, 1290), ...flur43_(410, 1000, 1278), ...flur43_(700, 1000, 1290)],
    stufen: [[176, 1040, 210, 1112], [410, 1040, 444, 1112], [176, 372, 210, 444]], kohle: [[752, 634, 22, 9], [742, 742, 15, 6]],
    kasten: [
      /* Querstraße: Häuser gegenüber, die Kneipe mit der Kegelbahn im Keller */
      [0, 0, 600, 150, 60, 'haus'], [680, 0, 900, 150, 60, 'haus'], [600, 0, 680, 70, 60, 'haus'], [614, 62, 666, 70, 60, 'kneipe43'], [230, 176, 256, 202, 40, 'saeule'], [404, 156, 416, 168, 50, 'laterne43'], [780, 156, 792, 168, 50, 'laterne43'], [60, 268, 166, 312, 24, 'auto34'],
      /* Quergebäude 18, 19, 20 */
      [0, 330, 130, 560, 60, 'haus'], [210, 330, 410, 560, 60, 'haus'], [490, 330, 700, 560, 60, 'haus'], [780, 330, 900, 560, 60, 'haus'], [130, 330, 210, 346, 60, 'haus'], [700, 330, 780, 346, 60, 'haus'],
      [130, 440, 137, 492, 60, 'siegel43', 0, 'l'], [483, 420, 490, 472, 60, 'stern43', 0, 'r'], [700, 420, 707, 472, 60, 'stern43', 0, 'l'],
      /* Drei Höfe */
      [0, 560, 12, 1000, 30, 'mauer'], [888, 560, 900, 1000, 30, 'mauer'], [294, 560, 306, 636, 30, 'mauer'], [294, 706, 306, 1000, 30, 'mauer'], [594, 560, 606, 856, 30, 'mauer'], [594, 926, 606, 1000, 30, 'mauer'],
      [12, 720, 113, 880, 44, 'schuppen'], [113, 780, 120, 826, 44, 'wtuer'], [134, 700, 166, 760, 22, 'sarg43'], [20, 900, 60, 984, 22, 'holz'], [204, 612, 274, 618, 20, 'stange'], [214, 954, 284, 988, 24, 'kiste'], [222, 830, 240, 848, 60, 'baum'],
      [440, 770, 462, 792, 60, 'baum'], [312, 900, 360, 934, 24, 'kiste'], [536, 584, 586, 622, 24, 'kiste'], [510, 716, 570, 756, 20, 'karren'], [326, 590, 336, 600, 30, 'stange'], [540, 950, 588, 990, 24, 'kiste'],
      [799, 596, 888, 800, 44, 'schuppen'], [792, 666, 799, 714, 44, 'wtuer'], [626, 676, 676, 768, 26, 'karren'], [820, 930, 880, 984, 24, 'kiste'], [632, 580, 690, 606, 24, 'kiste'],
      /* Vorderhäuser 18, 19, 20 */
      [0, 1000, 130, 1290, 60, 'haus'], [210, 1000, 410, 1290, 60, 'haus'], [490, 1000, 700, 1290, 60, 'haus'], [780, 1000, 900, 1290, 60, 'haus'], [410, 1278, 490, 1290, 60, 'wtuer'],
      [130, 1150, 137, 1202, 60, 'stern43', 0, 'l'], [483, 1176, 490, 1228, 60, 'wtuer'], [773, 1130, 780, 1182, 60, 'stern43', 0, 'r'],
      /* Jagowstraße */
      [0, 1470, 900, 1640, 60, 'haus'], [270, 1302, 282, 1314, 50, 'laterne43'], [610, 1302, 622, 1314, 50, 'laterne43'], [520, 1406, 626, 1450, 24, 'auto34'], [326, 1420, 352, 1446, 40, 'saeule'],
    ],
  },
  held: { x: 56, y: 1372, a: 0, tracht: 'held43b' },
  lampen: [[170, 1020, 50, .3, 190], [450, 1020, 50, .3, 190], [740, 1020, 50, .3, 190], [170, 520, 50, .24, 170], [450, 440, 50, .26, 180], [740, 520, 50, .24, 170], [640, 96, 40, .22, 130]],
  gruppen: {
    marcus: [{ id: 'edith', tracht: 'edith43' }, { id: 'peter', tracht: 'peter43', klein: 1, laut: 12, weit: 175, stumm: 'tueren_tablette_', ton: 'husten', ruft: ['(Peter hustet)', '(Peter hustet in den Ärmel)'] }],
    baer: [{ id: 'baer', tracht: 'baer43' }, { id: 'baerin', tracht: 'baerin43' }, { id: 'mirjam', tracht: 'mirjam43', klein: 1 }],
    wolff: [{ id: 'wolff', tracht: 'wolff43', v0: 78 }, { id: 'wolffin', tracht: 'wolffin43', v0: 72 }], levy: [{ id: 'levy', tracht: 'levy43' }],
  },
  trupps: {
    streife: [alt43_('schupo43', 420, 1380, 0, { rund: 1, pfad: [[850, 1376, 2.4], [90, 1384, 2.4]] })],
    nord: [alt43_('schupo43', 120, 236, 0, { rund: 1, pfad: [[820, 238, 2.2], [110, 232, 2.6]] })], grab: [alt43_('schupo43', 530, 176, 1.57, { id: 'grabowski', fried: 1, fix: 1, schwenk: .5 })],
    wart: [alt43_('wart43', 466, 1202, 3.14, { id: 'zoch', waffe: 'laterne', licht: 1, rund: 1, pfad: [[450, 1120, 0], [450, 950, 2.4], [388, 836, 1.6], [386, 676, 1], [248, 672, 2], [176, 940, 2.4], [248, 672, .4], [386, 676, .6], [560, 890, .6], [690, 892, 2.4], [560, 890, .4], [450, 950, 1.4], [450, 1190, 5]] })],
    fruehschicht: [alt43_('arbeiter43', 740, 1010, 1.57, { fried: 1, geht: 1, pfad: [[740, 1320, .6], [880, 1330, 1]] }), alt43_('arbeiterin43', 450, 520, -1.57, { fried: 1, geht: 1, pfad: [[450, 300, .4], [30, 280, 1]] }), alt43_('arbeiter43', 170, 1010, 1.57, { fried: 1, geht: 1, pfad: [[170, 1330, .6], [20, 1330, 1]] })],
  },
  arbeit: [
    { id: 'marcus', x: 152, y: 1176, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' },
    { id: 'justiz', x: 192, y: 1092, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' }, { id: 'baruch', x: 428, y: 1092, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' }, { id: 'levy', x: 192, y: 424, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' },
    { id: 'wolff', x: 758, y: 1156, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' }, { id: 'simon', x: 468, y: 446, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' },
    { id: 'baerzu', x: 722, y: 446, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht tueren_zeichen_' }, { id: 'baer', x: 722, y: 446, r: 34, dauer: 2.6, takt: .6, laut: 85, knopf: 'DREIMAL, EINMAL', b: 'klopfen', wenn: 'merk tueren_zeichen_' },
    { id: 'mewes', x: 140, y: 803, r: 34, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht mewes_voll_' }, { id: 'lehnert', x: 774, y: 690, r: 34, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht lehnert_voll_' }, { id: 'wirt', x: 640, y: 96, r: 38, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht wirt_voll_' },
    { id: 'heim', x: 40, y: 1372, r: 34, dauer: 1.2, takt: .6, laut: 0, knopf: 'NACH HAUSE', b: 'heben', wenn: 'merk tueren_eine_' },
  ],
  dinge: [{ art: 'kohle', x: 752, y: 662, n: 3, t: 'kohle' }],
  ablauf: [
    { id: 'los', wann: ['zeit .6'], tu: ['ziel Nummer 18, unten links: Edith Marcus', 'ende 152,1176 bis zur Tür', 'rein streife', 'rein nord', 'rein grab', 'tipp gehen'] }, { id: 'l1', wann: ['seit los 2.4'], tu: ['sag held Sieben Namen. Drei Häuser, vorn und hinten. Um sechs ist es zu spät.'] }, { id: 'uhr', wann: ['seit los 7'], tu: ['zaehl an', 'tipp uhr'] },
    { id: 'stern', wann: ['nah 170 1240 60'], tu: ['tipp stern'] }, { id: 'zoch', wann: ['zahl 1', 'merk tueren_eine_'], tu: ['rein wart', 'tipp wart'] }, { id: 'zochtuer', wann: ['nah 456 1200 56'], tu: ['sag held Kein Stern. „Zoch, Luftschutzwart.“ Hier bestimmt nicht.'] },
    /* Türen */
    { id: 'marcus', wann: ['getan marcus'], tu: ['blatt edith', 'merk tueren_eine_'] }, { id: 'marcus2', wann: ['merk mit_marcus_'], tu: ['kommt marcus 152 1180', 'punkt', 'ziel Von Tür zu Tür. Und dann: wohin?', 'ende 140,803 zur Tischlerei', 'tipp fuehren'] },
    { id: 'justiz', wann: ['getan justiz'], tu: ['blatt jurist', 'merk tueren_eine_'] }, { id: 'baruch', wann: ['getan baruch'], tu: ['blatt baruch', 'merk tueren_eine_'] },
    { id: 'levy', wann: ['getan levy'], tu: ['blatt levy', 'merk tueren_eine_'] }, { id: 'levy2', wann: ['merk mit_levy_'], tu: ['kommt levy 192 440'] },
    { id: 'wolff', wann: ['getan wolff'], tu: ['blatt wolff', 'merk tueren_eine_'] }, { id: 'wolff2', wann: ['merk mit_wolff_'], tu: ['kommt wolff 752 1170', 'punkt'] },
    { id: 'simon', wann: ['getan simon'], tu: ['blatt simon', 'merk tueren_eine_'] }, { id: 'siegel', wann: ['nah 152 466 40'], tu: ['sag held Ein Papierstreifen quer über den Spalt, mit Adler. „Fränkel“ steht noch auf der Liste.'] },
    { id: 'baerzu', wann: ['getan baerzu'], tu: ['sag held Unter der Tür geht das Licht aus. Sie machen nicht auf.', 'tipp zeichen'] }, { id: 'baer', wann: ['getan baer'], tu: ['blatt baer', 'merk tueren_eine_'] }, { id: 'baer2', wann: ['merk mit_baer_'], tu: ['kommt baer 726 456', 'punkt'] },
    /* Verstecke */
    ...[['mewes', 134, 803, 'marcus wolff levy'], ['lehnert', 776, 690, 'levy'], ['wirt', 640, 88, 'baer marcus wolff levy']].flatMap(([o, x, y, gs]) => [{ id: o + '0', wann: ['getan ' + o], tu: ['blatt ' + o, 'nochmal ' + o], oft: .4 }, ...gs.split(' ').map(g => ({ id: `${o}_${g}`, wann: [`merk ${o}_${g}_`], tu: [`bring ${g} ${x} ${y}`, `vergiss mit_${g}_`, 'punkt'] }))]),
    ...Object.entries(RUF43).flatMap(([g, ids]) => ids.map(i => ({ id: 'weg_' + i, wann: ['fort ' + i, `merk mit_${g}_`], tu: [`mitgefangen ${g}`, `vergiss mit_${g}_`, 'merk tueren_verloren'] }))),
    { id: 'lauf', wann: ['gesehen', 'dabei marcus'], tu: ['sag edith Peter, lauf!'] }, { id: 'lauf2', wann: ['gesehen', 'dabei wolff'], tu: ['sag wolff Geh, Lore. Geh vor mir. Vor mir!'] },
    { id: 'lang', wann: ['merk tueren_lang_'], tu: ['zaehl +1', 'vergiss tueren_lang_'], oft: .4 },
    { id: 'schupo', wann: ['nah 530 176 104'], tu: ['blatt schupo'] }, { id: 'wegsehen', wann: ['merk nord_weg_'], tu: ['fort nord', 'sag grabowski Müller! Komm mal mit um die Ecke. Hast du Feuer?'] }, { id: 'wegsehen2', wann: ['seit wegsehen 4'], tu: ['fort grab'] },
    { id: 'heimtipp', wann: ['zahl 5'], tu: ['tipp heim'] }, { id: 'heim', wann: ['getan heim'], tu: ['blatt heim', 'nochmal heim'], oft: .4 }, { id: 'heim2', wann: ['merk tueren_aus_'], tu: ['aus morgen'] },
    { id: 'schicht', wann: ['zahl 6'], tu: ['rein fruehschicht', 'mond .52'] },
    { id: 'sechs', wann: ['zahl 8', 'gefolge 1'], tu: ['merk sechs_', 'blatt sechs'] }, { id: 'sechs2', wann: ['merk sechs_'], tu: ['aus morgen'] }, { id: 'sechs3', wann: ['zahl 8'], tu: ['aus morgen'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hallt in den Höfen. Der Schupo auf der Straße dreht am Ende um.', 'W A S D: gehen. Mit Umschalt rennst du, und das hallt in den Höfen. Der Schupo auf der Straße dreht am Ende um.'],
    uhr: ['Rechts oben steht die Zeit. Jedes Gespräch kostet welche. Um sechs kommen die Lastwagen.', 'Rechts oben steht die Zeit. Jedes Gespräch kostet welche. Um sechs kommen die Lastwagen.'],
    stern: ['An den Türen, die du suchst, klebt ein schwarzer Stern auf weißem Papier. Das müssen sie so. Wo Stufen sind, geht es hinauf zu den anderen.', 'An den Türen, die du suchst, klebt ein schwarzer Stern auf weißem Papier. Das müssen sie so. Wo Stufen sind, geht es hinauf zu den anderen.'],
    wart: ['Zoch macht seine Runde: durch das mittlere Haus, durch alle drei Höfe. Seine Lampe siehst du früher als er dich. HINLEGEN hinter den Kästen, oder in einem Flur warten.', 'Zoch macht seine Runde: durch das mittlere Haus, durch alle drei Höfe. Seine Lampe siehst du früher als er dich. Mit der Leertaste ducken, oder in einem Flur warten.'],
    fuehren: ['Sie gehen in deiner Spur. WARTET lässt sie stehen, KOMMT holt sie ab. Plätze: Tischler im Hof von 18 (zwei), Kohlen im Hof von 20 (einer), Kegelbahn an der Querstraße (drei).', 'Sie gehen in deiner Spur, mit Q warten sie oder kommen wieder. Plätze: Tischler im Hof von 18 (zwei), Kohlen im Hof von 20 (einer), Kegelbahn an der Querstraße (drei).'],
    zeichen: ['Hier braucht man ein Zeichen. Vorn in Nummer 18, die Treppe hinauf, wohnt einer, der alle im Haus kennt.', 'Hier braucht man ein Zeichen. Vorn in Nummer 18, die Treppe hinauf, wohnt einer, der alle im Haus kennt.'],
    heim: ['Wo du hergekommen bist, unten links an der Straße, kannst du NACH HAUSE gehen, allein oder mit denen, die noch bei dir sind.', 'Wo du hergekommen bist, unten links an der Straße, kannst du nach Hause gehen, allein oder mit denen, die noch bei dir sind.'],
    kohle: ['Ein paar Briketts, zum Werfen. Wo es poltert, sieht Zoch nach.', 'Ein paar Briketts, zum Werfen. Wo es poltert, sieht Zoch nach.'],
  },
  ausgaenge: ['morgen', 'gefasst'], tafel: { gefasst: ['Die Lampe im Gesicht', '„Na, wen haben wir denn da?“, sagt jemand hinter der Lampe. „Wohnen Sie hier?“'] }, ende: { x: 152, y: 1176, t: 'bis zur Tür' },
  stimmen: { edith: ['Edith Marcus'], peter: ['Peter'], baer: ['Martin Baer'], baerin: ['Grete Baer'], mirjam: ['Mirjam'], wolff: ['Herr Wolff'], wolffin: ['Frau Wolff'], levy: ['Kurt Levy'], grabowski: ['Grabowski'], zoch: ['Zoch'] },
  zahlen: S => ({ heil: S.heil || 0, tueren: ['marcus', 'justiz', 'baruch', 'levy', 'wolff', 'simon', 'baer'].filter(i => S.getan[i] !== undefined).length }),
  bericht(S, w, aus) { if (aus !== 'morgen') for (const k of Object.keys(w)) if (k.startsWith('tueren_') && k !== 'tueren_brief') delete w[k]; },
  rufen: { horch: ['Ist da wer?', 'Wer hat da Licht?', 'Hallo?'], alarm: ['Halt! Stehen bleiben!', 'He! Ausweis!', 'Da laufen welche!'], bombe: ['Was poltert da?'], verloren: ['Ratten.', 'Na wartet.'] },
  rufe: { alarm: ['held: Weg hier. In den Hof.', 'held: Nicht stehen bleiben!'], entkommen: ['held: Er hat uns verloren. Leise jetzt.'], verloren: ['held: Sie haben jemanden. Weiter. Es hilft keinem, wenn wir stehen bleiben.'] },
  szenen: {
    edith: `
@ treppe nacht | edith43 l nah angst | peter43 ml | du r nah mantel
> Nach dem zweiten Klopfen geht die Tür eine Handbreit auf. Edith Marcus arbeitet bei Osram am Band, seit zwei Jahren, für die Hälfte vom Lohn.
edith43 (angst): Ist etwas im Werk?
held: Heute früh um sechs. Sie holen alle. Aus den Betrieben, und wen sie dort nicht finden, von zu Hause.
edith43: Aber wir sind doch kriegswichtig. Das steht auf einem Schein. Mit Stempel.
> Hinter ihr steht ihr Sohn, sechs Jahre alt, im Mantel. Er schläft seit Wochen im Mantel, damit es schnell geht, wenn es schnell gehen muss.
peter43: Mama, ist es jetzt so weit?
?? Sie sieht dich an und wartet, dass jemand weiß, was man jetzt tut. Was sagst du?
? „Ziehen Sie sich an. Ich weiß einen Platz.“ {mit_marcus_} -> mit
? „Haben Sie jemanden, zu dem Sie können?“ {mit_marcus_, tueren_britz_} -> frag
:mit
> Sie braucht keine zwei Minuten. Den Stern trennt sie im Stehen ab und legt ihn unter die Zuckerdose, als käme sie wieder.
-> ende
:frag
edith43: Eine Kollegin, in Britz. Immer, hat sie gesagt, wenn etwas ist. Aber das sagt man so.
> Um diese Zeit fährt keine Bahn, und mit einem Kind geht man nicht zu Fuß durch die halbe Stadt. Sie schreibt dir die Adresse trotzdem auf. Dann trennt sie den Stern ab und legt ihn unter die Zuckerdose.`,
    jurist: `
@ salon nacht | jurist43 l nah | koffer 50 86 s90 | du r nah mantel
> Dritter Stock. Er macht sofort auf, in Anzug und Krawatte. „Justizrat Löwenherz“ steht unter dem Stern an der Tür, und seit 1938 steht davor der Name Israel, den ihm keiner gegeben hat, der ihn kannte. Neben dem Stuhl steht ein gepackter Koffer.
jurist43: Sie sind kein Beamter. Beamte klopfen nicht zweimal.
held: Um sechs kommen sie. Zu allen.
jurist43: Wie viele Plätze haben Sie?
held: Sechs.
jurist43: Und wie viele Namen?
> Du musst nicht antworten. Er war fünfunddreißig Jahre am Kammergericht, er sieht, wenn einer rechnet.
jurist43: Dann ist das entschieden. Ich bin vierundsiebzig. Geben Sie meinen jemandem mit Knien. Und hinten bei Baers klopfen Sie dreimal, Pause, einmal. Sonst machen sie nicht auf. Das Zeichen ist von mir.
> Er nimmt einen Umschlag vom Tisch. „An meine Tochter in Haifa. Nach dem Krieg. Die Marke müssten Sie auslegen, ich weiß nicht, welche es dann gibt.“
?? Er hält dir den Umschlag hin. Was tust du?
? Den Brief nehmen und gehen. {tueren_zeichen_, tueren_brief} -> brief
? „Kommen Sie mit. Ich finde einen siebten Platz.“ Das kostet Zeit. {tueren_zeichen_, tueren_brief, tueren_lang_} -> mit
:brief
jurist43 (froh): Machen Sie unten bitte leise. Herr Zoch hat einen leichten Schlaf und ein schweres Gemüt.
-> ende
:mit
> Du redest, und er hört zu, höflich, bis zum Schluss. Das hat er gelernt.
jurist43: Das glaube ich Ihnen sogar. Dann geben Sie den siebten auch jemand anderem. Ich verstecke mich nicht. Ich habe nichts getan. Das soll wenigstens einer von uns einmal laut sagen.
> Er steckt dir den Brief in die Manteltasche und klopft zweimal darauf.`,
    baruch: `
@ kueche nacht +tisch | hanna43 l nah | ilse43 ml | du r nah mantel
> Zweiter Stock, zwei Schwestern, siebzehn und neunzehn. Sie sind wach, und auf dem Küchentisch liegt eine Rasierklinge.
hanna43: Wir wissen es schon. Im Werk haben sie gestern die Tore gestrichen und Lastwagen bestellt. Man streicht nicht im Februar.
> Ilse trennt den Stern vom Mantel, Faden für Faden. Wenn man reißt, sieht man den Rand, und ein Rand ist so gut wie ein Stern.
ilse43: Wir fahren mit der ersten Bahn, zwischen der Frühschicht. In der schwedischen Kirche ist ein Pfarrer, der fragt nicht.
hanna43: Aber Mutter hat Nachtschicht. Bei Osram, bis sechs. Sie weiß es nicht.
> Bis sechs. Das sagt keine von beiden noch einmal.
?? Hanna fragt: „Wenn wir jetzt gehen, wer sagt es ihr?“ Was sagst du?
? „Ich. Ich stehe um sechs am Tor.“ {tueren_baruch, tueren_tor} -> tor
? „Sie würde wollen, dass ihr geht.“ {tueren_baruch} -> geht
:tor
> Ilse beschreibt sie dir: klein, grünes Kopftuch, sie geht immer als Letzte, weil sie noch die Kittel zusammenlegt.
-> ende
:geht
hanna43: Das weiß ich. Deshalb ist es ja so schlimm.
> Sie nehmen zwei Handtaschen und keinen Koffer. Mit Koffer sieht man aus wie jemand, der wegwill.`,
    levy: `
@ stube nacht | levy43 l nah | du r nah mantel
> Hinterhaus, vierter Stock, eine Kammer unter dem Dach. Kurt Levy ist dreiundzwanzig und schaufelt für die Reichsbahn Schotter. Er sitzt angezogen auf dem Bett.
levy43: Schritte, die ich nicht kenne. Ich hab gedacht, das seid schon ihr. Also die.
held: Die kommen um sechs.
levy43: Dann hab ich ja noch Zeit für eine Zigarette, sagt der Mann vor der Wand. Entschuldigung. Ich mach Witze, wenn mir schlecht ist.
?? Er steht auf. „Und jetzt?“, fragt er. „Wohin geht so jemand wie ich?“ Was sagst du?
? „Hinter die Kohlen. Es ist eng, aber es ist einer Platz.“ {mit_levy_} -> mit
? „Kannst du dich allein durchschlagen?“ {tueren_levyallein} -> allein
:mit
levy43: Ich hab zwei Jahre Schotter gefressen. Kohle ist eine Abwechslung.
-> ende
:allein
levy43: Ich seh nicht aus wie auf den Plakaten, falls Sie das meinen. Ja. Ein paar Tage schon.
> Er zieht den Mantel an, den ohne Stern, den er seit September 1941 unter der Matratze hat. An der Treppe gibt er dir die Hand wie einer, der zur Schicht geht.`,
    wolff: `
@ salon nacht | wolff43 l nah | wolffin43 ml sitzt +brief | du r nah mantel
> Das Ehepaar Wolff ist Mitte sechzig. Er hat eine Aktentasche unter dem Arm, noch ehe du ausgeredet hast. Sie sitzt und rührt sich nicht.
wolffin43: In den Osten, zum Arbeiten. Meine Schwester ist auch dort, seit Oktober 41. Sie hat geschrieben. Es geht ihr gut, wir sollen Brot schicken.
wolff43: Eine Karte, Lore. Eine. Vor sechzehn Monaten.
wolffin43: Wenn wir fort sind, und es kommt eine zweite, dann ist keiner hier.
?? Sie sieht dich an, nicht ihn. „Sie wissen doch auch nichts Genaues“, sagt sie. Was sagst du?
? „Von denen, die dort sind, schreibt keiner mehr. Gar keiner.“ {mit_wolff_} -> wahr
? „Ich weiß nur, was um sechs kommt.“ {tueren_karte} -> nur
:wahr
> Es ist ganz still. Dann steht sie auf und bindet sich das Kopftuch um, sehr ordentlich, mit zwei Knoten. Die Karte nimmt sie mit. Sie geht so an dir vorbei, als hättest du ihre Schwester eben erst weggebracht.
-> ende
:nur
wolffin43: Sehen Sie. Dann bleibe ich. Geh du, Herbert.
> Herr Wolff stellt die Aktentasche hin. Er überlegt gar nicht. Er setzt sich neben sie und nimmt ihre Hand, und dann nickt er dir zu, als wärst du der, der jetzt getröstet werden muss.`,
    simon: `
@ stube nacht | simon43 l nah | du r nah mantel
> Durchgang zur Querstraße. „Dr. Frieda Simon, Krankenbehandler“, denn Ärztin darf sie sich nicht mehr nennen. Sie hat die Schuhe schon an.
simon43: Um sechs, sagen Sie. Um sechs habe ich Dienst. Iranische Straße, Jüdisches Krankenhaus.
held: Gehen Sie da nicht hin.
simon43: Es gibt in dieser Stadt noch ein Krankenhaus, das uns nimmt. Was glauben Sie, was da morgen los ist? Es werden welche aus dem Fenster springen. Es sind immer welche.
> Sie geht an den Schrank und zählt etwas in eine Papiertüte. „Haben Sie ein Kind dabei? Dann davon ein Viertel, in Wasser. Nicht mehr. Dann hustet es nicht, wenn es nicht husten soll.“
?? Sie hält dir die Tüte hin und nimmt mit der anderen Hand schon den Mantel. Was tust du?
? Die Tüte nehmen und sie gehen lassen. {tueren_simon, tueren_tablette_} -> geht
? Dich vor die Tür stellen, bis sie zuhört. Das kostet Zeit. {tueren_simon, tueren_tablette_, tueren_lang_} -> steht
:geht
simon43: Und wenn Sie nachher noch stehen können: Wir brauchen Blut. Gruppe null. Fragen Sie nach mir.
-> ende
:steht
> Sie hört zu. Dann sagt sie dir, wie viele Betten sie haben und wie viele Schwestern, und du trittst zur Seite.
simon43: Sehen Sie. Gehen Sie zu denen, die nicht gebraucht werden. Nein. So meine ich das nicht. Sie wissen, wie ich es meine.`,
    baer: `
@ stube nacht | baer43 l nah | mirjam43 ml +buch | baerin43 m fern | du r nah mantel
> Dreimal, Pause, einmal. Ein Uhrmacher macht auf, hinter ihm ticken zwölf Uhren, die alle dasselbe anzeigen. Martin Baer hat sie mitgenommen, als sie ihm den Laden genommen haben.
baer43: Das ist das Zeichen vom Justizrat. Ist ihm etwas?
held: Um sechs holen sie alle. Ihn auch. Er will nicht mit.
> Frau Baer fängt an zu packen, sie hat es oft geübt. Die Tochter ist elf und heißt Mirjam. Sie hält jede Uhr an, eine nach der anderen, damit sie keiner ticken hört, wenn sie die Tür aufbrechen.
?? „Kommen wir zusammen unter?“, fragt Frau Baer. „Alle drei?“ Was sagst du?
? „Ja. Zusammen.“ {mit_baer_, tueren_versprochen} -> ja
? „Das weiß ich erst, wenn ich vor der Tür stehe.“ {mit_baer_} -> weiss
:ja
> Für drei gibt es nur einen Platz, die Kegelbahn an der Querstraße. Du hast es eben versprochen.
-> ende
:weiss
baerin43: Gut. Dann weiß ich, dass Sie nicht lügen.
> Für drei gibt es nur einen Platz, die Kegelbahn an der Querstraße.`,
    mewes: `
@ scheune nacht | mewes43 l nah +lampe | kiste 50 86 s90 | du r nah mantel
> Sargtischler Mewes hat Aufträge bis Mai. Hinter den fertigen Kisten steht eine Wand, und hinter der Wand ist noch einmal so viel Platz wie in einem Schrank.
{wenn !hier.war_mewes_}mewes43: Zwei. Mehr kriegen da keine Luft. Und wenn einer kommt, legen sie sich in die Kiste, Deckel drauf. Da sieht keiner nach. Da will keiner nachsehen.
{wenn hier.war_mewes_}mewes43: Zwei, hab ich gesagt. Haben Sie jetzt zwei?
?? Er hebt die Lampe und zählt, wer bei dir steht. Wer bleibt hier?
{wenn hier.mit_marcus_}? Edith Marcus und Peter. {tueren_marcus, mewes_marcus_, mewes_voll_} -> marcus
{wenn hier.mit_wolff_}? Die Wolffs. {tueren_wolff, mewes_wolff_, mewes_voll_} -> wolff
{wenn hier.mit_levy_}? Kurt Levy. {tueren_levy, mewes_levy_, mewes_voll_} -> levy
? Niemand. Ihr geht weiter. {war_mewes_} -> weiter
:marcus
> Peter sieht die Särge an und dann seine Mutter. „Ist das ein Bett mit Dach?“, fragt er. Mewes dreht sich um und sucht etwas, das er nicht verloren hat.
-> ende
:wolff
> Frau Wolff streicht mit der Hand über das Holz. „Kiefer“, sagt sie. „Meine Schwester hat einen Schrank aus Kiefer.“
-> ende
:levy
levy43: Endlich mal rechtzeitig.
> Mewes findet das nicht komisch. Neben Kurt wäre noch ein halber Platz, aber einen halben Menschen hast du nicht.
-> ende
:weiter
mewes43: Bis fünf ist auf. Dann kommt der Geselle, und der ist in der Partei.`,
    lehnert: `
@ keller nacht | lehnert43 l nah +lampe | du r nah mantel
> Frau Lehnert verkauft Kohlen, seit ihr Mann in Afrika ist. Hinter den Briketts hat sie einen Verschlag gemauert, für die besseren Sachen. Bessere Sachen gibt es nicht mehr.
lehnert43: Einer. Und keiner, der hustet, und kein Kind. Einer geht, da reicht mein Brot. Zwei geht nicht.
?? Sie sagt es so, dass du merkst, sie hat es lange ausgerechnet. Wer bleibt hier?
{wenn hier.mit_levy_}? Kurt Levy. {tueren_levy, lehnert_levy_, lehnert_voll_} -> levy
? Niemand. Ihr geht weiter. -> weiter
:levy
> Kurt klettert hinter die Briketts, und Frau Lehnert mauert ihn mit Kohlen zu, Stück für Stück. Von innen kommt eine Stimme: „Schwarz steht mir.“ „Ruhe“, sagt Frau Lehnert, aber sie lacht.
-> ende
:weiter
lehnert43: Ich kann keine Familie auseinanderreißen. Verlangen Sie das nicht von mir. Ich mach’s sonst.`,
    wirt: `
@ keller nacht | wirt43 l nah | du r nah mantel
> Die Kegelbahn unter Tübkes Kneipe ist seit dem letzten Sommer geschlossen, denn Kegeln gilt als unernst. Es gibt einen Ofen, einen Wasserhahn und neun Kegel.
{wenn !hier.war_wirt_}wirt43: Drei. Tagsüber wird nicht geredet, da sitzt oben der Stammtisch, und die Decke ist aus Brettern. Zwei davon sind von der Gestapo. Vom Stammtisch, mein ich.
{wenn hier.war_wirt_}wirt43: Also. Wer noch?
?? Er macht die Klappe hinter dem Tresen auf. Wer geht hinunter?
{wenn hier.mit_baer_ & !hier.wirt_zwei_ & !hier.wirt_einer_}? Die drei Baers. {tueren_baer, wirt_baer_, wirt_voll_} -> baer
{wenn hier.mit_marcus_ & !hier.wirt_zwei_}? Edith Marcus und Peter. {tueren_marcus, wirt_marcus_, wirt_zwei_, war_wirt_} -> marcus
{wenn hier.mit_wolff_ & !hier.wirt_zwei_}? Die Wolffs. {tueren_wolff, wirt_wolff_, wirt_zwei_, war_wirt_} -> wolff
{wenn hier.mit_levy_ & !hier.wirt_einer_}? Kurt Levy. {tueren_levy, wirt_levy_, wirt_einer_, war_wirt_} -> levy
? Niemand. Ihr geht weiter. {war_wirt_} -> weiter
:baer
> Mirjam geht als Erste. Sie stellt die neun Kegel auf, wie es sich gehört, und setzt sich dahinter. Herr Baer gibt dir seine Taschenuhr. „Damit Sie wissen, wie spät es ist“, sagt er. Du weißt es.
-> ende
:marcus
> Peter fragt, ob man hier kegeln darf. „Sonntags“, sagt Tübke, „wenn oben gesungen wird. Dann merkt es keiner.“
-> ende
:wolff
> Herr Wolff gibt Tübke die Hand und stellt sich vor, mit Vornamen und Beruf. Tübke wird rot. Er sagt, das brauche er alles nicht zu wissen.
-> ende
:levy
levy43: Unter einem Stammtisch. Meine Mutter hat immer gesagt, da ende ich.
-> ende
:weiter
wirt43: Dann machen Sie die Tür zu, es zieht Licht raus.`,
    schupo: `
@ strasse nacht | grabowski43 l nah | du r nah mantel
> Neben der Kneipe steht ein alter Polizist und macht seine Taschenlampe nicht an. Das ist das Erste, was dir auffällt.
grabowski43: Zwei Uhr vorbei. Wo kommen wir denn her?
> An der anderen Ecke geht sein Kollege auf und ab, ein junger.
?? Er hat eine Trillerpfeife an der Kordel. Er nimmt sie nicht in den Mund, aber er hat sie in der Hand. Was sagst du?
? „Von der Arbeit.“ -> arbeit
? „Von Leuten, die um sechs geholt werden.“ {tueren_schupo, nord_weg_} -> wahr
:arbeit
grabowski43: So. Welcher Betrieb macht denn um diese Zeit Feierabend?
> Er wartet keine Antwort ab. „Ab halb sechs stehen wir hier zu zwanzig“, sagt er zu den Hausnummern hinüber. „Da möchte ich keinen mehr treffen, der von der Arbeit kommt.“
-> ende
:wahr
> Er sagt lange nichts. Dann sieht er sich die Fenster an, eins nach dem anderen.
grabowski43: Auf meiner Liste stehen für die Straße fünfzehn. Wenn ich um sechs klopfe und es macht keiner auf, dann schreibe ich „verzogen“. Das ist ein Wort, das nehmen sie auf der Wache.
> Er steckt die Pfeife ein. Aber um sechs wird er klopfen. Das hat er auch gesagt.`,
    heim: `
@ strasse nacht | du mr nah mantel
{wenn hier.mit_marcus_ | hier.mit_baer_ | hier.mit_wolff_ | hier.mit_levy_}-> mit
> An der Ecke bleibst du stehen. In den drei Häusern ist kein Fenster hell.
?? Bis sechs ist noch Zeit, aber nicht mehr viel. Gehst du?
? Ja. Es ist getan, was ging. {tueren_aus_} -> ende
? Noch einmal zurück. -> ende
:mit
> An der Ecke bleibst du stehen. Bei dir steht noch jemand, für den es heute Nacht keinen Platz gegeben hat.
?? Sie fragen nicht. Das ist schlimmer, als wenn sie fragen würden. Was sagst du?
? „Dann kommen Sie mit zu mir.“ {tueren_zuhause, tueren_aus_} -> zuhause
{wenn hier.mit_marcus_ & hier.tueren_britz_}? „Wir gehen nach Britz. Zu Fuß.“ {tueren_britz, tueren_aus_} -> britz
? „Ich weiß keinen Platz mehr.“ {tueren_keinplatz, tueren_aus_} -> kein
? Noch einmal zurück. Vielleicht geht doch irgendwo eine Tür auf. -> ende
:zuhause
> Du sagst nicht, wie eng es ist. Sie sehen es dann ja.
-> ende
:britz
> Zwölf Kilometer. Peter geht die ersten drei, dann trägst du ihn. Kurz vor sieben macht in Britz eine Frau im Nachthemd auf und sagt nur: „Schnell, die Milchfrau kommt gleich.“
-> ende
:kein
> Sie geben dir die Hand. Man bedankt sich bei dir, und das hörst du noch lange.`,
    sechs: `
@ strasse nacht | lkw 62 88 s150 | ss r fern | du l nah mantel
> Es ist sechs, und ihr steht noch draußen. Am Ende der Straße biegen die Lastwagen ein, einer hinter dem anderen. Zwischen dir und denen, die mit dir gehen, liegen vielleicht zwei Meter.
> Ein Mann in Schwarz leuchtet euch an. „Gehören Sie zusammen?“
> Bevor du etwas sagen kannst, sagt eine Stimme neben dir: „Nein. Der hat uns nach der Uhrzeit gefragt.“
{dann tueren_strasse}
> Und dann stehst du allein auf dem Gehweg, und keiner will etwas von dir.`,
  },
};
/* ===== Einsatz „Rosenstraße“, Berlin, 1. und 2. März 1943 =====
   Belegt: Bei der Fabrikaktion am 27. Februar 1943 wurden in Berlin über 8.000 Juden verhaftet. Rund 2.000, die mit Nichtjuden verheiratet waren oder einen nichtjüdischen Elternteil hatten, kamen in das Haus Rosenstraße 2 bis 4. Vom Abend des 27. Februar an standen davor Angehörige, fast nur Frauen, einige Hundert, die ständig wechselten, etwa eine Woche lang.
   Die Polizei forderte sie mehrmals auf zu gehen. Sie wichen in Seitenstraßen aus und kamen zurück. In der Nacht zum 2. März war der bis dahin schwerste Luftangriff auf Berlin, die Hedwigskirche brannte aus. Charlotte Israel, deren Mann im Haus war, erzählte später, in dieser Nacht habe sie gewusst, dass sie dort nicht hinauskonnten.
   Umstritten: ob mit Schüssen gedroht wurde und ob ein Maschinengewehr da stand (einzelne Zeuginnen erzählen davon, sonst ist es nirgends belegt), wie laut gerufen wurde (eine Zeugin erinnert sich eher an ein Gemurmel) und ob der Protest der Grund für die Freilassung war (Wolf Gruner gegen Nathan Stoltzfus).
   Erfunden: Dora und Hannes, alle Namen vor dem Haus und an der Tür, Schlüssel und Kartoffelkarte, das Gespräch am Fenster, dass die Wachen im Keller waren und dass man sich unterhakte.
   Unten nach oben: Ecke zur Kaiser-Wilhelm-Straße, das Haus links, die Heidereutergasse rechts, oben die Straße zur Spandauer Brücke. Stehen bleiben ist die Handlung. Regeln in 09-menge.js. */
const wache43_ = (x, y, a, o = {}) => ({ waffe: 'k98', fried: 1, fix: 1, schwenk: .25, seh: 700, tracht: 'schupo43', x, y, a, ...o }), reihe43_ = (y0, y1, id) => [272, 322, 372, 422, 472].map((x, i) => wache43_(x, y0, y1 < y0 ? -1.57 : 1.57, { fix: 0, waffe: 'knueppel', greift: 1, geht: 1, v0: 74, pfad: [[x, y1, 0, 2]], ...(i === 2 ? { id } : {}) }));
const fr43_ = (id, tracht, zweifel, ja, o = {}) => ({ id, tracht, zweifel, ja, ...o });
EINSAETZE.rosen = {
  id: 'rosen', name: 'Rosenstraße', ort: 'Berlin, Rosenstraße 2 bis 4', wann: 'Montag, 1. März 1943, fünf Uhr nachmittags', mond: [.86, .52, 90], ohne: 1, tarn: 1, scharf: .1, brav: 1, fang: 'mit', wurf: { n: '', nie: 1 },
  karte: {
    w: 780, h: 1460, saat: 4303, wellen: [[190, .8], [64, .4]], pflaster: [[252, 0, 516, 1460], [0, 1290, 780, 1460], [0, 0, 780, 150], [516, 596, 780, 690], [516, 1040, 660, 1130]], dielen: [],
    kasten: [[0, 480, 246, 1000, 90, 'haus'], [0, 150, 246, 470, 70, 'haus'], [0, 1010, 246, 1290, 70, 'haus'], [522, 150, 780, 590, 70, 'haus'], [522, 696, 780, 1034, 70, 'haus'], [522, 1136, 780, 1290, 70, 'haus'], [666, 1040, 780, 1130, 60, 'haus'],
      [240, 690, 258, 772, 70, 'tor43'], [246, 566, 256, 624, 60, 'gitter43'], [246, 640, 256, 676, 60, 'gitter43'], [246, 800, 256, 836, 60, 'gitter43'], [246, 852, 256, 910, 60, 'gitter43'], [246, 926, 256, 984, 60, 'gitter43'], [486, 1180, 518, 1212, 60, 'litfass43'], [262, 1064, 276, 1078, 50, 'laterne43'], [490, 470, 504, 484, 50, 'laterne43']],
  },
  held: { x: 470, y: 1330, a: -1.57, tracht: 'held43b', druck: 0 }, lampen: [], dinge: [],
  sand: { eimer: [[500, 1010], [276, 1030]], brenn: 34, voll: 2 },
  ruf: { knopf: 'RUFEN', worte: ['Gebt uns unsere Männer wieder!', 'Dora!', 'Wir gehen nicht!', 'Lasst sie heraus!'], r: 260, arg: 0, fremd: [], wenn: 'merk ruf_' },
  stand: {
    platz: [[470, 740], [424, 722], [470, 788], [424, 770], [470, 692], [424, 674], [470, 836], [424, 818], [470, 644], [424, 866], [470, 884], [424, 626], [380, 748], [380, 796], [380, 700], [470, 932], [424, 914], [380, 652], [336, 770], [336, 722], [380, 844], [470, 980], [336, 818], [424, 962], [380, 892], [336, 674]],
    aus: [[690, 642], [590, 1086], [420, 1390], [420, 80]], keller: [590, 1086], wachen: ['kette1', 'kette2', 'posten', 'gewehr'], halt: 1.05, wort: 'Auf der Straße:',
    leute: [
      fr43_('kutzner', 'braun43', '', 'So ist es besser. Kutzner. Meiner heißt Georg.', { mut: .9 }), fr43_('jahn', 'wein43', 'Meine Kleine ist allein zu Hause.', 'Zehn Minuten. Zehn Minuten geht es noch.'), fr43_('sasse', 'alte43', 'Meine Füße. Ich stehe seit heute früh.', 'Ach, Sie sind ja ganz warm.'), fr43_('hella', 'maedel43', 'Mein Vater sagt immer, ich soll nicht auffallen.', 'Papa ist im zweiten Stock. Glaube ich.', { klein: 1 }),
      fr43_('krause', 'mann43c', 'Ich bin der einzige Mann hier. Das sieht doch jeder.', 'Zwei Männer. Das ist ja schon ein Verein.'), fr43_('behnke', 'gruen43', 'Um sechs fängt meine Schicht an.', 'Dann komme ich eben zu spät.'), fr43_('m6', 'grau43', 'Da schreibt einer mit. Da drüben, sehen Sie?', 'Soll er schreiben.'), fr43_('m7', 'braun43', 'Mein Bruder sagt, die holen uns gleich mit.', ''), fr43_('m8', 'blau43', 'Mir ist nicht gut.', 'Danke. Es geht wieder.'), fr43_('m9', 'alte43', '', ''), fr43_('m10', 'grau43', 'Und wenn das alles nichts nützt?', 'Dann stehen wir eben umsonst. Aber wir stehen.'), fr43_('m11', 'wein43', 'Ich war noch nie auf so etwas.', 'Ich auch nicht, sagt meine Nachbarin.'),
      fr43_('m12', 'blau43', 'Ich wollte nur ein Paket abgeben.', '', { dran: 1 }), fr43_('m13', 'gruen43', '', 'Was rufen wir denn?', { dran: 1 }), fr43_('m14', 'braun43', 'Der da vorn, der hat gelacht.', '', { dran: 1 }), fr43_('m15', 'grau43', 'Ist hier noch Platz?', 'Danke.', { dran: 1 }), fr43_('m16', 'mann43c', '', '', { dran: 1 }), fr43_('m17', 'alte43', '', 'Mein Schwiegersohn. Ich habe ihn nie leiden können.', { dran: 1 }),
      fr43_('winkler', 'fein43', 'Ich habe doch gar niemanden da drin.', 'Ich kam nur vorbei.', { dran: 2 }), fr43_('m19', 'blau43', '', '', { dran: 2 }), fr43_('m20', 'braun43', 'Unser Haus ist weg. Ich wusste nicht, wohin.', '', { dran: 2 }), fr43_('m21', 'grau43', '', '', { dran: 2 }), fr43_('m22', 'gruen43', 'Schießen die wirklich?', 'Auf Frauen? Am hellen Tag?', { dran: 2 }), fr43_('m23', 'wein43', '', '', { dran: 2 }), fr43_('m24', 'mann43c', '', '', { dran: 2 }), fr43_('m25', 'alte43', '', '', { dran: 2 }),
    ],
  },
  arbeit: [
    { id: 'tuer', x: 268, y: 716, r: 44, dauer: 1, takt: .5, laut: 0, knopf: 'FRAGEN', b: 'ruf', wenn: 'nicht gefragt_' }, { id: 'tuer2', x: 268, y: 716, r: 44, dauer: 1, takt: .5, laut: 0, knopf: 'FRAGEN', b: 'ruf', wenn: 'merk verlangt_ & merk rat_' },
    { id: 'hol', x: 268, y: 716, r: 44, dauer: .8, takt: .4, laut: 0, knopf: 'ABHOLEN', b: 'heben', wenn: 'merk bereit_' }, { id: 'fenster', x: 268, y: 881, r: 40, dauer: 1.2, takt: .6, laut: 0, knopf: 'ANS FENSTER', b: 'ruf', wenn: 'merk alarm_' }, { id: 'alte', x: 424, y: 800, r: 48, dauer: 2.2, takt: .8, laut: 0, knopf: 'AUFHELFEN', b: 'heben', wenn: 'merk alarm_ & nicht rosen_alte' },
  ],
  trupps: {
    posten: [wache43_(268, 690, .1, { id: 'rautenberg' }), wache43_(268, 776, -.1)], kette1: reihe43_(1420, 40, 'offizier1'), kette2: reihe43_(30, 1420, 'offizier2'),
    bet: [wache43_(424, 800, 3.1, { tracht: 'alte43', id: 'bet', waffe: 'knueppel', schwenk: .1 })],
    chef: [wache43_(300, 1250, -.4, { id: 'sturmfuehrer', tracht: 'ss43', waffe: 'knueppel' })], gewehr: [wache43_(292, 470, 1.2, { tracht: 'ss43h', id: 'ss1' }), wache43_(338, 482, 1.4, { tracht: 'ss43h' }), wache43_(440, 482, 1.7, { tracht: 'ss43h' }), wache43_(480, 512, 1.9, { tracht: 'ss43h' })], chef2: [wache43_(388, 508, 1.57, { id: 'chef', tracht: 'ss43', waffe: 'knueppel' })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein posten', 'ziel Hinter der Tür ist Dora. Oder nicht. Frag', 'ende 268,716 bis zur Tür', 'tipp tuer'] },
    { id: 'gruss', wann: ['nah 440 780 170'], tu: ['sag kutzner Fünf Uhr, und sie sagen uns immer noch nicht, wer drin ist.'] },
    { id: 'frag', wann: ['getan tuer'], tu: ['merk gefragt_', 'blatt posten'] },
    { id: 'nein', wann: ['merk verlangt_', 'seit frag .5'], tu: ['ziel Geh zu den anderen hinüber', 'ende 440,780 zu den Frauen'] },
    { id: 'rat', wann: ['merk verlangt_', 'seit nein 1', 'nah 440 780 110'], tu: ['merk rat_', 'sag kutzner So kriegen Sie keine Antwort. Fragen Sie nach dem Wohnungsschlüssel. Dann muss er sie suchen gehen.', 'ziel Frag nach dem Schlüssel', 'ende 268,716 bis zur Tür'] },
    { id: 'frag2', wann: ['getan tuer2'], tu: ['vergiss verlangt_', 'merk rosen_schluessel', 'merk schluessel_', 'sag rautenberg Schlüssel. Name? Drüben warten.'] },
    { id: 'warten', wann: ['merk schluessel_'], tu: ['ziel Warte bei den anderen. Hak dich mit ihnen unter', 'ende 440,780 zu den Frauen'] },
    { id: 'haken', wann: ['seit warten 2', 'nah 440 780 140'], tu: ['tipp haken', 'merk ruf_'] },
    { id: 'rufen', wann: ['seit haken 7'], tu: ['tipp rufen', 'sag kutzner Einer fängt an, dann alle. Wer fängt an?'] },
    { id: 'bereit', wann: ['seit warten 17'], tu: ['merk bereit_', 'sag rautenberg Wieland! Kommen Sie her!', 'ziel Er hat etwas in der Hand. Hol es ab', 'ende 268,716 bis zur Tür'] },
    { id: 'da', wann: ['getan hol'], tu: ['punkt', 'vergiss bereit_', 'merk rosen_da', 'blatt schluessel', 'ziel Sie ist da drin. Geh zurück zu den anderen', 'ende 440,780 zu den Frauen'] },
    { id: 'raeum1', wann: ['seit da 7'], tu: ['punkt', 'rein chef', 'sag sturmfuehrer Straße frei! Oder es wird geschossen!', 'druck .9 17', 'rein kette1', 'ziel Aus dem Weg! Nach rechts in die Gasse oder in das Tor', 'ende 640,642 in die Heidereutergasse', 'tipp weichen'] }, { id: 'raeum1b', wann: ['seit raeum1 1.6'], tu: ['weichen'] },
    { id: 'zurueck1', wann: ['seit raeum1 17', 'fertig kette1'], tu: ['punkt', 'druck 0', 'ziel Sie sind vorbei. Hol die anderen wieder auf die Straße', 'ende 440,780 vor das Haus', 'tipp holen', 'sag kutzner Haben Sie das gesehen? Die gehen durch, und hinter ihnen ist es wieder voll. Wie Wasser.'] },
    { id: 'mehr', wann: ['seit zurueck1 6'], tu: ['dazu 1', 'sag m13 Ist das hier für die aus den Fabriken? Dann stelle ich mich dazu.'] },
    { id: 'steht1', wann: ['seit mehr 3', 'stehen 12'], tu: ['ziel Hak sie unter. Es wird dunkel, und sie kommen wieder', 'ende 440,780 vor das Haus', 'fort chef'] },
    { id: 'raeum2', wann: ['seit steht1 13'], tu: ['punkt', 'sag kutzner Von oben! Diesmal von oben!', 'druck .7 17', 'rein kette2', 'ziel Zur Seite! Wer steht, wird mitgenommen', 'ende 640,642 in die Heidereutergasse'] }, { id: 'raeum2b', wann: ['seit raeum2 2.5'], tu: ['mut -.34'] },
    { id: 'zurueck2', wann: ['seit raeum2 17', 'fertig kette2'], tu: ['punkt', 'druck 0', 'ziel Noch einmal. Hol sie zurück', 'ende 440,780 vor das Haus', 'sag krause Dreimal heute. Morgen bringe ich mir einen Stuhl mit.'] },
    { id: 'steht2', wann: ['seit zurueck2 4', 'stehen 13'], tu: ['ziel Bleib', 'sag jahn Hören Sie? Da oben im Haus. Da klopft einer an die Scheibe.'] },
    { id: 'alarm', wann: ['seit steht2 9'], tu: ['punkt', 'mond .2', 'fort posten', 'merk alarm_', 'vergiss ruf_', 'indenkeller', 'sirene_', 'sag kutzner Alarm! In den Keller, kommen Sie! Die von der Tür rennen ja auch!', 'ziel Die Wachen sind weg, die Tür ist zu. Dora ist noch drin. Das zweite Fenster links von der Tür', 'ende 268,881 bis zum Fenster', 'tipp alarm'] },
    { id: 'knien', wann: ['seit alarm 3'], tu: ['rein bet'] }, { id: 'b1', wann: ['seit alarm 6'], tu: ['leucht 700 1400 560 980 9', 'stab 330 1010 -1', 'stab 292 742 -1', 'sag held Vor der Tür! Ein Brandstab! Die da drin können nicht heraus!', 'tipp sandr'] },
    { id: 'b2', wann: ['seit alarm 15'], tu: ['bombe 640 60 3', 'stab 440 560 -1', 'leucht 60 1420 200 1200 9'] }, { id: 'b3', wann: ['seit alarm 28'], tu: ['bombe 90 1370 2.6', 'leucht 700 60 600 300 8'] }, { id: 'b4', wann: ['seit alarm 38'], tu: ['bombe 720 1380 2.8', 'leucht 380 1440 380 1000 9'] },
    { id: 'sandda', wann: ['geloescht 1'], tu: ['merk rosen_sand', 'sag held Einer. Die Tür zuerst.'] },
    { id: 'helf', wann: ['getan alte'], tu: ['merk rosen_alte', 'geh bet 590 1086', 'sag bet Ich habe ihm gesagt, nicht dieses Haus. Alle anderen, aber nicht dieses.'] },
    { id: 'fensterda', wann: ['getan fenster'], tu: ['punkt', 'merk rosen_fenster', 'blatt fenster', 'ziel Halt durch, bis Entwarnung ist', 'ende 590,1086 in das Tor'] },
    { id: 'entwarnt', wann: ['seit alarm 48', 'war fensterda'], tu: ['merk entwarnt_'] }, { id: 'entwarnt2', wann: ['seit alarm 78'], tu: ['merk entwarnt_'] },
    { id: 'morgen', wann: ['merk entwarnt_'], tu: ['punkt', 'vergiss alarm_', 'fort bet', 'vomkeller', 'dazu 2', 'mond .8', 'rein posten', 'merk ruf_', 'setz 400 930', 'blatt morgen', 'ziel Stell dich zu ihnen. Hak unter, wen du kannst', 'ende 440,780 vor das Haus'] },
    { id: 'wagen', wann: ['seit morgen 15'], tu: ['punkt', 'vorfahrt 388 -120 388 372 5.4', 'sag winkler Da kommt ein Lastwagen. Der hält ja.'] },
    { id: 'ab', wann: ['seit wagen 5.5'], tu: ['rein gewehr', 'rein chef2', 'merk plane_', 'ziel Bleib stehen. Halt sie zusammen', 'ende 440,780 vor das Haus', 'tipp plane'] },
    { id: 'droht', wann: ['seit ab 3'], tu: ['sag chef Zum letzten Mal! Straße frei, oder es wird geschossen!', 'druck .7 44', 'mut -.08'] }, { id: 'droht2', wann: ['seit droht 11'], tu: ['druck 1.4 33'] },
    { id: 'd1', wann: ['seit droht 5'], tu: ['sag jahn Was haben die da unter der Plane?'] }, { id: 'd2', wann: ['seit droht 9'], tu: ['sag krause Es hat drei Beine. Ich sehe nur, dass es drei Beine hat.'] }, { id: 'd3', wann: ['seit droht 17'], tu: ['mut -.1', 'sag kutzner Jetzt nicht rennen. Wer jetzt rennt, den sehen sie von hinten.'] },
    { id: 'd4', wann: ['seit droht 27'], tu: ['mut -.1', 'sag hella Papa! Papa, ich bin hier!'] }, { id: 'd5', wann: ['seit droht 34'], tu: ['sag winkler Ich habe niemanden da drin. Und jetzt gehe ich gerade nicht.'] },
    { id: 'leer', wann: ['merk plane_', 'seit droht 4', 'stehenunter 5'], tu: ['aus leer'] },
    { id: 'gut', wann: ['seit droht 43'], tu: ['druck 0', 'vergiss plane_', 'sag chef Abtreten.', 'ziel …', 'fort gewehr', 'fort chef2', 'abfahrt 388 -160 5'] },
    { id: 'aus', wann: ['seit gut 6'], tu: ['aus steht'] },
  ],
  tipps: {
    tuer: ['Geh zu den zwei Posten vor der Haustür und tippe auf FRAGEN.', 'Geh zu den zwei Posten vor der Haustür und frag (E).'],
    haken: ['Stell dich neben jemanden und tippe auf UNTERHAKEN. Wer untergehakt ist, bleibt länger. Wer den Kopf dreht, überlegt gerade, ob er geht.', 'Stell dich neben jemanden und hak ihn unter (E). Wer untergehakt ist, bleibt länger. Wer den Kopf dreht, überlegt gerade, ob er geht.'],
    rufen: ['RUFEN macht allen Mut, die dich hören. Je mehr dastehen, desto lauter wird es.', 'Rufen (R) macht allen Mut, die dich hören. Je mehr dastehen, desto lauter wird es.'],
    weichen: ['Die Polizei geht die ganze Breite der Straße ab. Weich ihr aus, nach rechts in die Gasse oder in das Tor. Wer vor ihr stehen bleibt, wird mitgenommen.', 'Die Polizei geht die ganze Breite der Straße ab. Weich ihr aus, nach rechts in die Gasse oder in das Tor. Wer vor ihr stehen bleibt, wird mitgenommen.'],
    holen: ['Sie stehen in den Seitenstraßen und warten, dass jemand den Anfang macht. Geh hin: KOMMEN SIE. Rufen hilft auch.', 'Sie stehen in den Seitenstraßen und warten, dass jemand den Anfang macht. Geh hin und hol sie (E). Rufen (R) hilft auch.'],
    alarm: ['Das zweite Fenster links von der Tür steht einen Spalt offen. Die Bomben treffen dich hier nicht alle, aber halte Abstand, wenn es heult.', 'Das zweite Fenster links von der Tür steht einen Spalt offen (E). Die Bomben treffen dich hier nicht alle, aber halte Abstand, wenn es heult.'],
    sandr: ['Am Straßenrand stehen Eimer mit Sand. Nimm einen und wirf ihn auf den Brandstab vor der Tür.', 'Am Straßenrand stehen Eimer mit Sand (E). Nimm einen und wirf ihn auf den Brandstab vor der Tür.'],
    plane: ['Du kannst nichts tun, außer dass sie stehen bleiben. Geh von einer zur anderen, hak sie unter, ruf.', 'Du kannst nichts tun, außer dass sie stehen bleiben. Geh von einer zur anderen, hak sie unter (E), ruf (R).'],
  },
  ausgaenge: ['steht', 'leer', 'mit'], tafel: { mit: ['Mitgenommen', 'Zwei Mann fassen dich unter den Armen. Es ist beinahe dasselbe wie eben, nur ohne Frau Kutzner.'], leer: ['Die Straße ist leer', 'Erst geht eine, dann gehen zwei. Es sieht gar nicht aus wie Flucht.'] }, ende: { x: 268, y: 716, t: 'bis zur Tür' },
  zahlen: S => ({ stehen: stehende(S).length, gehakt: S.me.k.length, geholt: S.me.geholt }), bericht(S, w) { if (S.me.geholt >= 8) w.rosen_geholt = 1; if (S.me.k.length >= 8) w.rosen_kette = 1; },
  rufen: { horch: [], alarm: [], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { griff: ['offizier1: Weitergehen! Sie da, weitergehen!', 'offizier2: Weitergehen, sage ich!', 'rautenberg: Zurücktreten.'], holt: ['held: Kommen Sie. Sie sind vorbei.', 'held: Wieder rüber. Alle zusammen.'], verbrannt: ['held: Weg, weg vom Haus damit!'] },
  szenen: {
    posten: `
@ strasse abend | rautenberg43 l nah +zeitung | schupo43r ml | du r nah mantel
> Die Haustür hat zwei Flügel, und vor jedem steht einer. Der ältere hat eine Liste in der Hand, auf die er nicht sieht.
rautenberg43: Weitergehen. Hier ist nichts.
?? Drinnen sind zweitausend Menschen, und er sagt, hier sei nichts. Wie fragst du nach Dora?
? „Meine Frau hat unseren Wohnungsschlüssel. Ich komme nicht hinein.“ {schluessel_, rosen_schluessel} -> sucht
? „Sie hat die Kartoffelkarte. Ohne die kriege ich nichts.“ {schluessel_, rosen_karte} -> sucht
? „Meine Frau heißt Dora Wieland. Holen Sie sie heraus.“ {verlangt_, rosen_akte} -> nein
:sucht
rautenberg43: Name?
held: Wieland. Dora Wieland.
> Er schreibt es auf den Rand der Liste. Ein Schlüssel gehört zu einer Wohnung, und eine Wohnung gehört zu einem Mieter. Dagegen steht nichts in seinen Vorschriften.
rautenberg43: Drüben warten. Das dauert.
-> ende
:nein
rautenberg43: Gehen Sie nach Hause, Mann.
> Er sagt es nicht einmal unfreundlich. Der jüngere neben ihm schreibt etwas auf. Das bist du.`,
    schluessel: `
{wenn hier.rosen_karte}@ strasse abend | rautenberg43 ml reicht +umschlag | du r mantel
{wenn !hier.rosen_karte}@ strasse abend | rautenberg43 ml reicht +schluessel | du r mantel
rautenberg43: Da. Und jetzt sehen Sie zu, dass Sie nach Hause kommen.
{wenn hier.rosen_karte}> Es ist eure Kartoffelkarte. Auf der Rückseite steht mit Bleistift, so klein, dass er es übersehen hat: „2. Stock links, 40 im Zimmer. Stehen geht. D.“
{wenn hier.rosen_schluessel}> Es ist euer Schlüssel. Um den Bart ist ein roter Faden gewickelt, dreimal, und verknotet. Er ist aus dem Futter ihres Mantels. Einen Bleistift hat sie wohl nicht gehabt.
> Sie ist da drin. Bis eben war das ein Gerücht.
held: Danke.
> Du weißt nicht, warum du dich bedankst. Er sieht an dir vorbei auf die Straße, wo es wieder voller geworden ist.
rautenberg43: Ich habe das nicht gelesen.`,
    fenster: `
@ strasse nacht brand +gitter | dora l nah angst mantel | du r nah mantel
> Das Fenster ist vergittert und steht einen Spalt offen. Dahinter ist es schwarz und voll. Du sagst ihren Namen, erst leise, dann nicht mehr leise, und im Dunkeln wird er weitergegeben, von einem zum anderen, nach hinten und die Treppe hinauf.
> Dann sind da ihre Finger am Gitter.
dora: Du bist verrückt. Es fallen Bomben.
held: Das höre ich.
dora: Uns haben sie eingeschlossen und sind in den Keller gegangen. Alle. Mit den Schlüsseln.
?? Im Westen ist der Himmel rot. Zwischen euch ist ein Gitter, und zwanzig Schritte neben euch ist eine Tür ohne Wache. Was sagst du?
? „Ich breche die Tür auf.“ {rosen_aufbrechen} -> tuer
? „Wir stehen seit gestern draußen. Habt ihr uns gehört?“ {rosen_gehoert} -> gehoert
? Nichts. Die Hand durch das Gitter legen und bleiben. {rosen_hand} -> hand
:tuer
dora: Und dann? Dann laufen zweitausend Leute ohne Papiere durch die Bomben, und morgen holen sie uns wieder, einzeln, von überall. Hier sind wir wenigstens auf einem Haufen.
held: Dora.
dora: Stell dich morgen wieder hin. Das ist besser als eine Tür.
-> ende
:gehoert
dora: Nicht die Worte. Aber wir haben gezählt. Gestern klang es nach zwanzig, heute nach viel mehr. Einer hier hat gesagt, das ist ja eine Kundgebung. Und dann hat er gelacht, weil ihm eingefallen ist, für wen.
> Sie lacht auch, kurz. Hinter ihr hustet jemand, und jemand sagt: Lass die Frau reden.
-> ende
:hand
> Ihre Finger sind kalt. Jedes Mal, wenn es einschlägt, drückt sie zu, und du drückst zurück. So unterhaltet ihr euch, bis der Putz aus der Dachrinne rieselt.
dora: Geh jetzt. Und komm wieder.`,
    morgen: `
@ strasse rauch | kutzner43 l mantel | winkler43 ml mantel | du r mantel
> In der Nacht hat es Berlin getroffen wie noch nie. Die Hedwigskirche hat keine Kuppel mehr. Das Haus in der Rosenstraße steht.
> Am Morgen stehen auch die anderen wieder da, mit Ruß im Gesicht, und es sind mehr als gestern. Neben Frau Kutzner steht eine, die du nicht kennst, mit einem guten Hut.
winkler43: Ich habe niemanden drin. Ich kam nur vorbei. Und dann bin ich nicht weitergegangen.
kutzner43: So fängt es an.
{wenn hier.rosen_alte}> Die alte Frau, der du heute Nacht aufgeholfen hast, sitzt auf der Stufe gegenüber und nickt dir zu. Sie hat eine Thermoskanne mitgebracht, für alle.
{wenn hier.rosen_fenster}> Du siehst zu dem Fenster hinauf. Es ist jetzt zu. Aber jemand hat von innen mit dem Finger einen Kreis in den Staub gemalt.`,
  },
};
/* ===== Einsatz „Mondfeld“, nördlich von Lyon, Nacht zum 25. September 1942 =====
   Belegt: Bei Vollmond landeten Westland Lysander der Royal Air Force auf Wiesen und Stoppelfeldern in Frankreich. Drei Taschenlampen bildeten ein auf dem Kopf stehendes L, etwa 140 Meter lang; erst musste der verabredete Buchstabe stimmen.
   Die Maschinen waren unbewaffnet, der Pilot flog allein, nach Karte und Uhr. Das Umladen dauerte meist keine drei Minuten. Weicher Boden war die größte Gefahr. Der Süden war bis November 1942 nicht besetzt; gesucht wurde dort von der französischen Polizei, und seit dem Spätsommer fuhren deutsche Peilwagen durch Lyon.
   Vénissieux: Ende August 1942 wurden in der Gegend von Lyon über tausend ausländische Juden verhaftet. 108 Kinder brachten Helfer in der Nacht zum 29. August aus dem Lager, die Eltern mussten unterschreiben, dass sie auf sie verzichten. 545 Menschen wurden ausgeliefert.
   Erfunden: das Feld, Toinette, Julien, Armand, das Mädchen, der alte Bonnet mit seinen Kühen und die beiden Gendarmen. Dass eines der Kinder ausgeflogen wurde, ist nicht bekannt. Das Feld ist hier kürzer als in Wirklichkeit.
   Die Regeln stehen in 09-landefeld.js: Kühe am Strick, Wind, drei Lampen nach Schritten, Morsezeichen, Landung, Umladen, Spuren. */
EINSAETZE.mondfeld = {
  id: 'mondfeld', name: 'Mondfeld', ort: 'Bei Lyon', wann: '24. September 1942, elf Uhr abends, Vollmond', mond: [.5, .56, 500], ohne: 2, tarn: 1, scharf: .5, fang: 'gefasst', laut: '', wurf: { n: 'Steine' },
  karte: {
    w: 1240, h: 2760, saat: 2409, wellen: [[260, 3.4], [80, 1.8], [22, .8]], weg: [[0, 2408, 1240, 2472], [446, 2300, 534, 2412], [570, 2470, 620, 2560]], wiese: [[0, 0, 1240, 2412], [0, 2466, 1240, 2760]], stoppel: [[98, 294, 872, 2364]],
    laub: [[130, 250, 27, 0], [236, 236, 25, 1], [342, 252, 28, 2], [448, 238, 26, 0], [554, 250, 27, 1], [660, 236, 25, 2], [766, 252, 28, 0], [872, 240, 26, 1], [978, 252, 27, 2], [1084, 238, 25, 0], [40, 2580, 46, 1], [1190, 2540, 44, 2], [330, 2700, 42, 0], [1060, 1140, 36, 1]],
    kasten: [
      [84, 296, 100, 1236, 30, 'hecke'], [84, 1364, 100, 2376, 30, 'hecke'], [866, 296, 882, 1344, 30, 'hecke'], [866, 1466, 882, 2376, 30, 'hecke'], [100, 2360, 440, 2376, 30, 'hecke'], [540, 2360, 1240, 2376, 30, 'hecke'], [882, 1064, 1224, 1080, 30, 'hecke'], [882, 1760, 1224, 1776, 30, 'hecke'], [1208, 1080, 1224, 1760, 30, 'hecke'],
      [884, 1470, 960, 1482, 12, 'gatter42'], [440, 2296, 452, 2358, 12, 'gatter42'], [20, 1366, 82, 1378, 12, 'gatter42'],
      [792, 2172, 852, 2232, 40, 'heu'], [792, 470, 852, 530, 40, 'heu'], [176, 1500, 232, 1556, 38, 'heu'], [168, 880, 224, 936, 38, 'heu'], [790, 1240, 846, 1296, 38, 'heu'], [980, 1130, 1036, 1186, 34, 'heu'],
      [396, 2518, 560, 2532, 17, 'trocken41'], [632, 2518, 790, 2532, 17, 'trocken41'], [800, 2540, 990, 2660, 58, 'kate'], [1020, 2560, 1110, 2700, 44, 'schuppen'], [700, 2690, 734, 2724, 16, 'brunnen'], [250, 2560, 330, 2610, 20, 'karren'],
      ...[[130, 256], [236, 242], [342, 258], [448, 244], [554, 256], [660, 242], [766, 258], [872, 246], [978, 258], [1084, 244]].map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'pappel42']),
    ],
  },
  fuer: L => L.wenn('held.mann') ? {} : { held: { x: 596, y: 2608, a: -1.57, tracht: 'heldin42', druck: 0, verband: 0 } },
  held: { x: 596, y: 2608, a: -1.57, tracht: 'held42', druck: 0, verband: 0 },
  feld: { x: 480, enden: [2080, 620], y0: 330, y1: 2350, s: 10, weit: [138, 156], quer: [16, 27], helfer: ['toinette', 'julien'], ruft: '.-..', antwort: '-..', warte: 75, mieten: [[822, 2202], [822, 500]], koffer: 3, weide: [884, 1082, 1206, 1758], rauch: [860, 2574] },
  kameraden: [{ id: 'toinette', tracht: 'toinette42', x: 540, y: 2566 }, { id: 'julien', tracht: 'julien42', x: 650, y: 2570 }, { id: 'armand', tracht: 'armand42', x: 700, y: 2586 }, { id: 'colette', tracht: 'colette42', klein: 1, x: 520, y: 2596 }, { id: 'neue', tracht: 'neue42', x: 480, y: 2100, fort: 1 }],
  dinge: [], arbeit: [],
  trupps: {
    streife: [{ id: 'brig', waffe: 'laterne', licht: 1, tracht: 'gendrad42', x: 14, y: 2450, a: 0, geht: 1, pfad: [[420, 2450, 0, 2.3], [1226, 2446, 0, 2.5]] }, { id: 'jung', waffe: 'knueppel', tracht: 'gendrad42', x: 14, y: 2420, a: 0, geht: 1, pfad: [[360, 2422, 0, 2.2], [1226, 2422, 0, 2.5]] }],
    kuehe: [['k1', 520, 1430, .4], ['k2', 420, 1560, 2.6], ['k3', 600, 1270, -1], ['k4', 380, 1330, 1.8], ['k5', 560, 1620, 3.6]].map(([id, x, y, a]) => ({ id, kuh: 1, fried: 1, waffe: 'knueppel', tracht: 'kuh', x, y, a })),
    sucher: [{ id: 'brig2', waffe: 'laterne', licht: 1, tracht: 'gend42', x: 40, y: 1296, a: 0, pfad: [[132, 1300, 7]] }, { id: 'jung2', waffe: 'knueppel', tracht: 'gend42', x: 34, y: 1330, a: 0, pfad: [[128, 1332, 7]] }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein streife', 'rein kuehe', 'ziel Warte, bis die Straße leer ist', 'ende 490,2372 zum Gatter', 'tipp still'] },
    { id: 's1', wann: ['seit start .5'], tu: ['sag toinette Runter. Da sind Räder auf der Straße.'] }, { id: 's2', wann: ['seit start 4.4'], tu: ['sag jung Bei Vollmond kann meine Frau nicht schlafen.'] }, { id: 's3', wann: ['seit s2 3.6'], tu: ['sag brig Bei Vollmond hab ich immer Dienst. Komisch, was?'] },
    { id: 'los', wann: ['fort jung'], tu: ['ziel Über die Straße, aufs Feld', 'sag toinette Jetzt. Einer nach dem anderen.', 'leute 490,2400 toinette julien armand colette'] }, { id: 'los2', wann: ['seit los 4'], tu: ['leute 494,2260 toinette julien armand colette'] }, { id: 'los3', wann: ['seit los 7'], tu: ['leute 790,1330 toinette julien armand colette'] },
    { id: 'feld', wann: ['oben 2320'], tu: ['punkt', 'ziel Bring die Kühe von der Bahn', 'ende 520,1450 bis zur Kuh mit der Glocke', 'tipp kuehe', 'sag toinette Fünf Kühe. Bonnet hat sie draußen gelassen. So sagt er nein.'] },
    { id: 'strick', wann: ['war strick', 'nicht feld_'], tu: ['ziel In die Weide, durchs Gatter', 'ende 1000,1420 in die Weide', 'tipp strick'] },
    { id: 'frei', wann: ['kuehefrei'], tu: ['punkt', 'merk feld_', 'ziel Woher weht der Wind?', 'ende 480,1400 zurück aufs Feld', 'tipp wind', 'sag julien Er muss gegen den Wind landen. Sonst rollt er uns in die Pappeln oder in die Hecke.'] },
    { id: 'rauch', wann: ['seit frei 6'], tu: ['sag toinette Sieh mal, der Schornstein. Im September heizt keiner um Mitternacht. So sagt er ja.'] },
    { id: 'a', wann: ['gesteckt a', 'nicht a_'], tu: ['merk a_', 'ziel Geh 150 Schritte, dahin, wo der Wind herkommt', 'feldziel b bis zur Lampe B', 'tipp b'], oft: .2 }, { id: 'neu', wann: ['merk a_', 'nichts_'], tu: ['vergiss a_', 'vergiss b_', 'vergiss c_', 'ziel Lampe A dort, wo er aufsetzen soll'], oft: .2 },
    { id: 'ruecken', wann: ['gesteckt a', 'rueckenwind', 'nicht gewartet_'], tu: ['sag toinette Warte. Sieh dir das Gras an. Dann hätte er den Wind ja im Rücken.'], oft: 22 },
    { id: 'b', wann: ['gesteckt b', 'nicht b_'], tu: ['merk b_', 'ziel Lampe C: 20 Schritte nach rechts, von ihm aus', 'tipp c'], oft: .2 },
    { id: 'c', wann: ['gesteckt c', 'nicht c_'], tu: ['merk c_', 'ziel Warte im Schatten der Strohmiete', 'feldziel miete zur Strohmiete', 'leute miete armand colette', 'tipp miete'], oft: .2 }, { id: 'verkehrt', wann: ['gesteckt c', 'falscheseite', 'nicht gewartet_'], tu: ['sag julien Hier steht: rechts. Rechts von ihm aus, wenn er kommt. Nicht von uns aus.'], oft: 22 },
    { id: 'hand', wann: ['merk c_', 'beimiete'], tu: ['punkt', 'merk gewartet_', 'blatt hand'] },
    { id: 'm1', wann: ['seit hand 4'], tu: ['motor 1', 'morse an', 'ziel Warte auf den richtigen Motor', 'sag toinette Da! Sieh auf meine Finger.', 'tipp morse'] }, { id: 'm1b', wann: ['seit m1 3.6'], tu: ['sag toinette Zwei Motoren. Zwei! Unserer hat einen.'] },
    { id: 'falsch', wann: ['war gesendet', 'nicht m2_'], tu: ['merk mond_falsch', 'sag julien Licht aus! Das ist keiner von uns!'] }, { id: 'm1c', wann: ['seit m1 15'], tu: ['motor 0', 'sag julien Vorbei. Nach Turin oder sonst wohin.'] },
    { id: 'm2', wann: ['seit m1c 8'], tu: ['punkt', 'merk m2_', 'motor 2', 'morse an', 'ziel Gib ihm das L: kurz lang kurz kurz', 'sag toinette Einer. Ein einziger.', 'tipp zeichen'] },
    { id: 'antw', wann: ['war antwort'], tu: ['merk antw_', 'ziel Schalte die Lampen ein', 'feldziel a zur Lampe A', 'sag julien Er antwortet! Lang, kurz, kurz. Die Lampen!'] },
    { id: 'heim', wann: ['seit m2 52', 'nicht antw_'], tu: ['merk heim_', 'dreht', 'sag julien Er dreht ab. Er dreht ab …'] }, { id: 'heim2', wann: ['seit antw 40', 'nicht an_'], tu: ['merk heim_', 'dreht', 'sag julien Er hat zweimal gewartet. Jetzt dreht er ab.'] }, { id: 'leer', wann: ['seit heim 5'], tu: ['aus leer'] }, { id: 'leer2', wann: ['seit heim2 5'], tu: ['aus leer'] },
    { id: 'an', wann: ['war lampen'], tu: ['merk an_', 'ziel Weg von der Bahn', 'feldziel miete in den Schatten'] },
    { id: 'da', wann: ['war gelandet', 'seit an 0'], tu: ['sag julien Er ist unten. Er ist wirklich unten.'] }, { id: 'zuschnell', wann: ['war gelandet', 'rueckenwind'], tu: ['sag julien Er hat den Wind im Rücken! Bremsen! Bremsen!'] },
    { id: 'fest', wann: ['war fest'], tu: ['ziel Schieb ihn an, hinten am Leitwerk', 'feldziel heck zum Flugzeug', 'sag julien Er hat rechts wenden wollen, und da war kein Licht. Er steckt!', 'leute heck julien toinette'] }, { id: 'freik', wann: ['war frei'], tu: ['ziel Aus dem Weg', 'sag held Weiter! Weiter!'] },
    { id: 'steht', wann: ['war steht'], tu: ['punkt', 'ziel Erst das Gepäck heraus', 'feldziel leiter zur Leiter, links hinten', 'leute leiter armand julien colette toinette', 'tipp laden'] },
    { id: 'ent', wann: ['war entladen'], tu: ['leute aus neue', 'sag neue Bonsoir. Wo ist die Hecke?'] }, { id: 'ent2', wann: ['seit ent 1.2'], tu: ['blatt platz'] },
    { id: 'p1', wann: ['merk mond_kind'], tu: ['laden ARMAND HINEIN|armand, JULIEN HINEIN|julien, DAS KIND HINEIN|colette', 'ziel Hinein mit ihnen'] }, { id: 'p2', wann: ['merk mond_koffer'], tu: ['laden KOFFER HINEIN, KOFFER HINEIN, ARMAND HINEIN|armand, JULIEN HINEIN|julien', 'ziel Hinein mit ihnen'] }, { id: 'p3', wann: ['merk mond_julien'], tu: ['laden KOFFER HINEIN, KOFFER HINEIN, ARMAND HINEIN|armand, DAS KIND HINEIN|colette', 'ziel Hinein mit ihnen'] },
    { id: 'eile', wann: ['war eile'], tu: ['sag julien Er schaut auf die Uhr. Er schaut die ganze Zeit auf die Uhr.'] },
    { id: 'voll', wann: ['war geladen'], tu: ['ziel Zurück, er startet', 'feldziel miete weg von der Fläche', 'sag held Los. Los!'] }, { id: 'voll2', wann: ['seit voll 1.1'], tu: ['startet'] },
    { id: 'g1', wann: ['amboden 26', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Brigadier! Da auf dem Feld!'] }, { id: 'g1f', wann: ['amboden 13', 'merk mond_falsch', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Erst das Blinken und jetzt das! Brigadier!'] }, { id: 'g1x', wann: ['war gestartet', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Brigadier! Das war doch hier!'] },
    { id: 'g2', wann: ['merk gend_'], tu: [] }, { id: 'g3', wann: ['seit g2 8', 'a_unten', 'nicht ab_'], tu: ['geh sucher 470 1960'] }, { id: 'g4', wann: ['seit g2 8', 'a_oben', 'nicht ab_'], tu: ['geh sucher 470 740'] },
    { id: 'ab', wann: ['war gestartet'], tu: ['punkt', 'merk ab_', 'merk mond_ab', 'lampenaus', 'leute 790,1330 toinette julien colette neue', 'ziel Hol die Kühe, ehe jemand fragt', 'ende 930,1410 zur Weide', 'tipp spuren', 'sag toinette Die Kühe! Hol die Kühe wieder herein!'] },
    { id: 'g5', wann: ['seit ab 7'], tu: ['geh sucher 640 1330'] }, { id: 'kamweg', wann: ['seit ab 16'], tu: ['kam toinette weg', 'kam julien weg', 'kam colette weg', 'kam neue weg'] },
    { id: 'k', wann: ['war strick', 'merk ab_', 'amstrick'], tu: ['ziel Treib sie über die Radspuren', 'ende 480,1400 auf die Bahn'] },
    { id: 'brig', wann: ['amstrick', 'merk ab_', 'truppnah sucher 120'], tu: ['frieden alle', 'merk mond_kuh', 'blatt brigadier'] }, { id: 'brig2', wann: ['seit brig .4'], tu: ['geh sucher 60 1300', 'ziel Treib sie über die Radspuren'] },
    { id: 'zu', wann: ['merk ab_', 'getreten .36'], tu: ['punkt', 'merk mond_spuren', 'ziel Durchs Gatter und heim', 'ende 490,2420 durchs Gatter', 'sag held Jetzt waren hier nur Kühe.'] }, { id: 'gehtipp', wann: ['seit ab 40', 'nicht mond_spuren'], tu: ['tipp gehen'] },
    { id: 'fertig', wann: ['merk ab_', 'unten 2392', 'seit ab 3', 'ruhig'], tu: ['aus drueben'] },
  ],
  tipps: {
    still: ['Bleib hinter der Mauer, oder tippe auf HINLEGEN. Bei Vollmond sieht man weit.', 'Bleib hinter der Mauer, oder leg dich hin (Leertaste). Bei Vollmond sieht man weit.'],
    kuehe: ['Geh zu der Kuh mit der Glocke und nimm sie AN DEN STRICK. Die anderen kommen nach.', 'Geh zu der Kuh mit der Glocke und nimm sie an den Strick (E). Die anderen kommen nach.'],
    strick: ['Nicht rennen, sonst reißt sie sich los. Wenn alle in der Weide sind: LOSLASSEN.', 'Nicht rennen, sonst reißt sie sich los. Wenn alle in der Weide sind: loslassen (E).'],
    wind: ['Rauch und Halme zeigen den Wind. Du kannst auch GRAS WERFEN. Lampe A kommt an das Ende der Bahn, von dem aus er gegen den Wind rollt.', 'Rauch und Halme zeigen den Wind. Du kannst auch Gras werfen (E). Lampe A kommt an das Ende der Bahn, von dem aus er gegen den Wind rollt.'],
    b: ['Von Lampe A geradeaus, dem Wind entgegen, und mitzählen: um die 150 Schritte. Falsches Ende? Bei Lampe A kannst du sie wieder AUFNEHMEN.', 'Von Lampe A geradeaus, dem Wind entgegen, und mitzählen: um die 150 Schritte. Falsches Ende? Bei Lampe A kannst du sie wieder aufnehmen (E).'],
    c: ['Jetzt quer: um die 20 Schritte nach rechts. Rechts heißt: so, wie es der Pilot sieht, wenn er von A nach B rollt.', 'Jetzt quer: um die 20 Schritte nach rechts. Rechts heißt: so, wie es der Pilot sieht, wenn er von A nach B rollt.'],
    miete: ['Die Lampen sind noch aus. Wer im Mondschein mitten auf dem Feld steht, den sieht man bis zur Straße.', 'Die Lampen sind noch aus. Wer im Mondschein mitten auf dem Feld steht, den sieht man bis zur Straße.'],
    morse: ['Mit KURZ und LANG gibst du das Zeichen. Aber nur dem richtigen. Toinette zeigt mit den Fingern, wie viele Motoren es sind.', 'Mit K (kurz) und L (lang) gibst du das Zeichen. Aber nur dem richtigen. Toinette zeigt mit den Fingern, wie viele Motoren es sind.'],
    zeichen: ['Der Buchstabe L: KURZ, LANG, KURZ, KURZ. Nicht zu lange dazwischen warten.', 'Der Buchstabe L: K, L, K, K. Nicht zu lange dazwischen warten.'],
    laden: ['Die Leiter hängt links hinten am Rumpf. Komm nie von vorn, da dreht sich der Propeller.', 'Die Leiter hängt links hinten am Rumpf. Komm nie von vorn, da dreht sich der Propeller.'],
    spuren: ['Die Räder haben zwei Striche ins Feld gedrückt. Fünf Kühe können das wegmachen, und wer eine Kuh am Strick hat, der hat nachts auf einem Feld etwas zu suchen.', 'Die Räder haben zwei Striche ins Feld gedrückt. Fünf Kühe können das wegmachen, und wer eine Kuh am Strick hat, der hat nachts auf einem Feld etwas zu suchen.'],
    gehen: ['Du kannst jederzeit durchs Gatter heim. Aber dann stehen die Spuren morgen noch da.', 'Du kannst jederzeit durchs Gatter heim. Aber dann stehen die Spuren morgen noch da.'],
  },
  ausgaenge: ['drueben', 'leer', 'gefasst'], tafel: { gefasst: ['Papiere, bitte', '„Und was machen wir hier, um Mitternacht?“, fragt der ältere Gendarm. Er fragt es müde, wie einer, der die Antwort schon oft gehört hat.'], leer: ['Der Ton wird dünner', 'Ihr steht da und seht in den Mond, bis Toinette die Lampen einsammelt.'] }, ende: { y: 2400, t: 'durchs Gatter' },
  stimmen: { toinette: ['Toinette'], julien: ['Julien'], armand: ['Monsieur Armand'], neue: ['Der Neue'], brig: ['Der Brigadier'], jung: ['Der Junge'], brig2: ['Der Brigadier'], jung2: ['Der Junge'] },
  zahlen: S => ({ schritte: S.lf.n, sekunden: Math.round(S.lf.uhr), gepaart: S.lf.richtig }),
  bericht(S, w, aus) { delete w.gepaart; if (aus === 'drueben' && !w.mond_spuren) w.mond_spurda = 1; if (aus !== 'drueben') delete w.mond_spuren; },
  rufen: { horch: ['Hast du das gesehen?', 'Da ist einer.', 'Wer da?'], alarm: ['Halt! Gendarmerie!', 'Stehen bleiben! Halt!'], bombe: ['Was war das?'], verloren: ['Weg ist er.', 'In der Hecke. Bestimmt in der Hecke.'], laden: [], vor: ['Du links herum!'], unten: [], haende: [], weg: ['Lass. Weiter gehen wir nicht.'] },
  rufe: { vertippt: ['julien: Kurz, lang, kurz, kurz. Nochmal.', 'julien: Ruhig. Von vorn.'], gesendet: ['held: Komm. Komm schon.'], reisst: ['toinette: Langsam. Die gehen, sie rennen nicht.'], beiseite: ['held: Zur Seite!'], neu: ['held: Alles noch einmal.'], entkommen: ['held: Weg. Leise jetzt.'] },
  szenen: {
    hand: `
@ wege nacht | colette42 l sitzt | du mr sitzt nah mantel | toinette42 r weit hinten
> Hinter der Strohmiete ist es schwarz und noch warm, das Stroh hat den Tag behalten. Toinette steht mit der Uhr am Rand. Das Mädchen setzt sich neben dich, ohne zu fragen, und zieht die Knie unter den Mantel.
> Kein Wort Deutsch, hat Toinette ihr gesagt, vor keinem, auch nicht im Schlaf. Daran hält sie sich seit vier Wochen. Sie nimmt deine Hand, dreht sie um und schreibt mit dem Finger hinein, große Druckbuchstaben, wie man sie in der ersten Klasse lernt.
~ DU SAGST AUCH NIE WAS
> Du nickst. Sie wischt deine Hand mit ihrer glatt, wie eine Tafel, und schreibt weiter.
~ WIE HEISST DU IN ECHT
?? Seit fünfzehn Monaten hat dich das niemand gefragt, und du hast versprochen, es niemandem zu sagen. Was schreibst du ihr in die Hand?
? Deinen richtigen Namen, Buchstabe für Buchstabe. {mond_name}
?> Sie macht schnell die Faust zu, als könnte er herausfallen. Dann schreibt sie ihren in deine: LOTTE. Zwei T, und beim zweiten drückt sie fester.
? [held.mann ? HENRI | HENRIETTE], wie es im Ausweis steht.
?> Sie schüttelt den Kopf. Sie weiß, wie ein Name aussieht, den man auswendig gelernt hat. COLETTE, schreibt sie zurück, mit einem Punkt dahinter. Dann seid ihr quitt.
? Nichts. Du legst den Finger auf den Mund.
?> Sie legt ihren auch darauf. So sitzt ihr eine Weile da, zwei, die es ernst nehmen. Dann macht sie deine Hand wieder zu, Finger für Finger, und gibt sie dir zurück.
> Vorn an der Ecke hebt Toinette den Arm.`,
    platz: `
@ wege nacht | lysander 54 46 s200 boden steht | armand42 l weit +koffer | colette42 ml weit | du r nah mantel
> Drei Koffer stehen in den Stoppeln, darin sind Funkgeräte. Der Neue, der mit ihnen gekommen ist, geht schon auf die Hecke zu, ohne sich umzusehen. Der Pilot hat das Dach zurückgeschoben. Gegen den Motor kommt keine Stimme an, er redet mit den Händen: zwei Finger. Dann zeigt er auf die Räder und drückt mit der flachen Hand etwas nach unten, das nachgibt.
> Zwei Leute und das Gepäck, mehr trägt der Boden nicht. Monsieur Armand steht mit seinen beiden Koffern an der Leiter. Darin liegt ein halbes Jahr Arbeit, Fahrpläne, Fabriken, und eine Liste mit elf Adressen, die verbrannt sind und zu denen London keinen mehr schicken darf. Hinter ihm steht Julien. Seit August fahren in Lyon Wagen herum, die ihn beim Funken suchen, und sie waren schon in seiner Straße.
> Toinette hält das Mädchen an der Hand und sieht niemanden an. Von dem Mädchen weiß in London keiner etwas.
julien42: Ich kann den nächsten nehmen. In vier Wochen ist wieder Mond.
?? Zwei Plätze, zwei Koffer, ein Kind von neunzehn Kilo. Es ist dein Feld, darum warten alle auf dich. Wer fliegt?
? „Die Koffer bleiben hier. Das Kind fliegt mit.“ {mond_kind}
?> Armand macht den Mund auf und wieder zu. Er stellt die Koffer hin, ganz gerade nebeneinander, und du siehst, wie er im Kopf anfängt, die elf Adressen aufzusagen.
? „Julien, du nimmst den nächsten Mond. Das Kind fliegt.“ {mond_julien}
?> „Hab ich doch gesagt“, sagt Julien. Er nimmt seinen Schal ab und wickelt ihn dem Mädchen um den Hals, dreimal, weil es da oben zieht.
? „Wie besprochen. Das Kind bleibt.“ {mond_koffer}
?> Toinette nickt, als hätte sie nichts anderes erwartet. Das Mädchen fragt nicht. Es macht einen Schritt zurück, damit es niemandem im Weg steht.`,
    brigadier: `
@ wege nacht | gend42 l +lampe | gendjung42 ml weit | du r nah mantel
> Es sind zwei, und der ältere trägt die Laterne. Er leuchtet zuerst der Kuh ins Gesicht und dann dir.
gend42: Um diese Zeit?
> Die Kuh kaut. Du hebst den Strick ein wenig, das ist die ganze Antwort. Mit einer Kuh am Strick darf man nachts auf jedem Feld der Welt stehen.
gendjung42: Brigadier, da war ein Motor. Ich hab es genau gehört.
gend42: Das war der Traktor vom Bonnet.
> In dieser Gegend hat seit zwei Jahren kein Traktor mehr Benzin bekommen. Das wissen alle drei, die Kuh nicht. Der Brigadier hält die Laterne tief und geht ein paar Schritte an der Radspur entlang. Dann kommt er zurück und sieht dabei die Kühe an und nicht dich.
gend42: Morgen um sieben kommt der Hauptmann aus Bourg. Der schaut sich gern Felder an, bei Tageslicht. Bis dahin wäre es mir recht, wenn hier nur Kühe gewesen sind.
> Er tippt an sein Käppi, vielleicht für dich und vielleicht für die Kuh.`,
  },
};
/* ===== Einsatz „Der Geigenbauer“, bei Welikije Luki, 18. Februar 1942 =====
   Belegt: Die sowjetische Schützenmine PMD-6 war ein Kästchen aus Holz mit Klappdeckel, ein bis zwölf Kilo genügten; Suchgeräte jener Jahre fanden Eisen und darum fast nie einen solchen Kasten. Strafsoldaten und Gefangene mussten Minen räumen.
   Dass deutsche Einheiten Einwohner über verminte Straßen trieben, bezeugen Überlebende, Fotos und Akten, unter anderem ein Befehl der 281. Sicherungsdivision vom Juli 1943.
   Stimmstöcke für Geigen schneidet man aus Rundstäben von Fichtenholz; französisch heißt der Stimmstock âme, die Seele. Mittenwald lebt seit dem 17. Jahrhundert vom Geigenbau. Neumond war am 15. Februar 1942, die Sonne ging dort gegen Viertel nach sieben deutscher Zeit auf.
   Erfunden: Kreidler, der Leutnant, Mohr, die Zwölf und ihr Dorf, diese Straße, das Räumen nach Gehör und Hannes. Dass Strafsoldaten bei Welikije Luki Minen räumten, ist nicht belegt. 2.560 Punkte sind 140 Meter.
   Kräfte: zwei sowjetische Horchposten, ein MG am Waldrand, Leuchtkugeln. Auf sie schießt hier niemand.
   Regeln in 09-minen.js: klopfen, merken, Fähnchen, der rote Faden. Danach gehen zwölf Menschen in Hannes' Spur. */
EINSAETZE.geige = {
  id: 'geige', name: 'Der Geigenbauer', ort: 'Bei Welikije Luki', wann: '18. Februar 1942, drei Uhr früh, neunzehn Grad Kälte', mond: [.2, .2, 400], schnee: { sturm: .12 }, ohne: 1, wurf: { n: '' }, schwer: 'verwundet', fang: 'verwundet', laut: 'Drüben spielt einer: Dich hört keiner', grenze: [380, 2540],
  karte: {
    w: 760, h: 2560, saat: 1842, wellen: [[210, 5], [70, 2.6], [22, .8]], verschneit: 1, weg: [[322, 0, 438, 2360]],
    trichter: [[96, 1486, 40, 15], [676, 824, 40, 15], [250, 1960, 44, 15, 1], [610, 2010, 40, 14, 1], [130, 1810, 38, 13], [520, 1540, 48, 17, 1], [330, 1290, 30, 10], [200, 1180, 46, 16, 1], [610, 1160, 40, 14], [300, 900, 42, 15, 1], [500, 780, 36, 12], [140, 760, 38, 13]],
    streu: [[2140, 2330, 7, 7, 15], [640, 2060, 34, 6, 14]], frei: [[380, 2300, 90], [96, 1486, 60], [676, 824, 60], [206, 1700, 60], [412, 1700, 60], [617, 1700, 60], [380, 520, 120]],
    graben: [{ p: [[-20, 2440], [200, 2424], [390, 2442], [600, 2422], [790, 2438]], b: 54, t: 32, wall: 9 }, { p: [[384, 2436], [380, 2352]], b: 46, t: 18, wall: 4 }],
    draht: [{ p: [[-20, 984], [200, 972], [400, 990], [600, 974], [790, 986]], b: 40, luecke: [[150, 30], [430, 25], [640, 30]] }],
    kasten: [[0, 1690, 178, 1711, 17, 'stamm42'], [234, 1688, 397, 1709, 17, 'stamm42'], [427, 1692, 588, 1713, 17, 'stamm42'], [646, 1689, 760, 1710, 17, 'stamm42'], [344, 1326, 416, 1446, 30, 'wrack42']],
    tannen: [[60, 420, 0], [130, 330, 1], [215, 402, 2], [290, 300, 0], [470, 318, 1], [545, 408, 2], [620, 330, 0], [700, 420, 1], [180, 230, 2], [370, 210, 1], [560, 220, 0], [80, 180, 1], [690, 200, 2], [280, 130, 0], [460, 110, 2], [610, 90, 1], [140, 70, 0], [26, 500, 2], [735, 520, 0]],
  },
  held: { x: 384, y: 2438, a: -1.57, tracht: 'held42w', druck: 0, verband: 1 }, mit: { id: 'kreidler', x: 416, y: 2446, a: -1.8, tracht: 'kreidler42' },
  winden: [[380, 150, 3200, 7.5, 19, 'harmonika']],
  leucht: { takt: [19, 30], alarm: [5, 8], b: 2560, d: 330 }, mg: { x: 236, z: 44, oben: 1 },
  minen: {
    saat: 42, reihen: Array.from({ length: 21 }, (_, i) => [2112 - i * 74, 42 + (i % 3) * 28, 84, 9]), streu: 74, feld: [620, 2120], ab: 2346, bis: 540, zu: [[384, 2440], [380, 2392]], fahnen: 9, uhr: { von: 180, takt: .36 },
    liste: [[372, 2286, 's'], [396, 2236, 'e'], [366, 2182, 'k'], [206, 1700, 'k'], [412, 1701, 'k'], [617, 1700, 'k'], [384, 1236, 'g'], [250, 1960, 'h'], [610, 2010, 'h'], [520, 1540, 'h'], [200, 1180, 'h'], [300, 900, 'h'], [150, 976, 'k'], [640, 980, 'k'], [430, 988, 'k']],
    leer: [[96, 1486, 58], [676, 824, 58], [250, 1960, 48], [610, 2010, 44], [520, 1540, 52], [200, 1180, 50], [300, 900, 46], [130, 1810, 40], [330, 1290, 34], [610, 1160, 42], [500, 780, 38], [140, 760, 40], [380, 1386, 84], [206, 1700, 52], [412, 1700, 52], [617, 1700, 52], [384, 1236, 40], [150, 976, 44], [430, 988, 44], [640, 980, 44]],
    warten: [410, 2434, 1], zaehlt: ['lehrerin', 'Elf.', 'Zehn.', 'Neun.', 'Acht.', 'Sieben.', 'Sechs.', 'Fünf.'], schaut: -1.9, sammel: [[404, 500], [352, 486], [330, 520], [430, 520], [306, 492], [450, 488], [372, 462], [412, 456], [280, 520], [474, 516], [334, 452], [446, 450], [404, 556]],
    leute: [{ id: 'walja', tracht: 'walja42', sicher: 1 }, { id: 'baba', tracht: 'baba42' }, { id: 'jegor', tracht: 'greis42' }, { id: 'korb', tracht: 'korb42' }, { id: 'njura', tracht: 'dorf42a' }, { id: 'fjokla', tracht: 'dorf42b' }, { id: 'matwej', tracht: 'samowar42' }, { id: 'ulja', tracht: 'dorf42c' }, { id: 'tanja', tracht: 'dorf42a' }, { id: 'sofja', tracht: 'dorf42b' }, { id: 'arina', tracht: 'dorf42c' }, { id: 'lehrerin', tracht: 'lehrerin42', sicher: 1 }, { id: 'mohr', tracht: 'mohr42', gewehr: 'enfield' }],
  },
  ruf: { knopf: 'RUFEN', worte: ['Spur in Spur!', 'Sled w sled!'], r: 320, arg: 0, fremd: [], wenn: 'gezogen' },
  dinge: [], arbeit: [],
  trupps: { horcher: [{ waffe: 'mosin', tracht: 'rot43', x: 96, y: 1486, a: 1.1, fix: 1, bleibt: 1, schwenk: .8, seh: 150 }, { waffe: 'mosin', tracht: 'rot43b', x: 676, y: 824, a: 2.1, fix: 1, bleibt: 1, schwenk: .8, seh: 150 }] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['rein horcher', 'ziel Hinaus auf die Straße', 'ende 380,2320 vor den Graben', 'tipp gehen', 'sag kreidler Das Suchgerät findet Eisen. Da draußen liegen Kistchen aus Kiefernholz.'] },
    { id: 'l2', wann: ['seit los 5'], tu: ['sag kreidler Nimm den Stab. Fichte. Unten klopfen, oben das Ohr dran.'] },
    { id: 'faden', wann: ['oben 2350'], tu: ['punkt', 'merk faden_', 'ziel Klopf den Boden ab', 'ende 384,540 zum Haselstrauch', 'tipp klopfen', 'sag kreidler Und der Faden läuft hinter dir her. Meine Frau hat den Pullover gestrickt, jetzt strickt er sich rückwärts.'] },
    { id: 'stein', wann: ['war gefunden_s'], tu: ['sag kreidler Ein Stein. Dumpf, und gleich vorbei.'] }, { id: 'splitter', wann: ['war gefunden_e'], tu: ['sag kreidler Splitter. Der klingt hell und will nichts von dir.'] },
    { id: 'kasten', wann: ['war gefunden_k'], tu: ['punkt', 'merk hoert_', 'sag kreidler Da! Hörst du, wie lang der bleibt? Das ist Luft. Da ist ein Deckel drauf.', 'tipp kasten'] },
    { id: 'eis', wann: ['war gefunden_h'], tu: ['sag kreidler Auch hohl, aber es singt höher. Eis über einem Loch. Das trägt.'] },
    { id: 'fahne', wann: ['war fahne'], tu: ['sag kreidler Neun Fähnchen haben wir, mehr nicht. Häng sie nur dorthin, wo es eng wird.', 'tipp zwoelf'] },
    { id: 'heraus', wann: ['war heraus'], tu: ['merk geige_holz', 'sag kreidler Zeig her. Kiefer, schlecht getrocknet, genagelt statt geleimt. Das Brettchen behalt ich.'] },
    { id: 'spielt', wann: ['seit faden 12', 'winde 0'], tu: ['sag kreidler Solange der drüben spielt, klopfen wir. Setzt er ab, sind wir zwei Steine.', 'tipp musik'] },
    { id: 'walzer', wann: ['oben 1900', 'merk hoert_', 'seit spielt 6'], tu: ['sag kreidler Merkst du was? Jede Reihe liegt einen Schritt weiter rechts, und nach der dritten geht es von vorn los.'] }, { id: 'walzer2', wann: ['seit walzer 6.5'], tu: ['sag kreidler Der hat beim Legen gezählt. Das ist ein Walzer.'] },
    { id: 'licht', wann: ['war mg'], tu: ['sag kreidler Runter! Wenn es hell wird, liegen bleiben, bis man wieder nichts sieht.'] }, { id: 'lichttipp', wann: ['seit faden 20'], tu: ['tipp licht'] },
    { id: 'stamm', wann: ['oben 1790'], tu: ['punkt', 'sag kreidler Sie haben Bäume quer gelegt. Drei Lücken. Rat einmal, was in jeder Lücke liegt.', 'tipp luecke'] },
    { id: 'aermel', wann: ['oben 1600'], tu: ['punkt', 'tracht kreidler kreidler42b', 'sag kreidler Das war der linke Ärmel.'] },
    { id: 'wrack', wann: ['nah 380 1390 170'], tu: ['sag kreidler Der Laster vom Dienstag. Er hat es ohne uns versucht.'] }, { id: 'wrack2', wann: ['seit wrack 5.5'], tu: ['sag kreidler Daheim klopfe ich auch. Auf Fichte. Wenn das Brett antwortet, wird es eine Geige.'] },
    { id: 'gross', wann: ['war gefunden_g'], tu: ['sag kreidler Herrgott. Das ist ein Cello.'] }, { id: 'gross2', wann: ['seit gross 3'], tu: ['sag kreidler Eine für Panzer. Die trägt dich und mich und alle zwölf. Den Lastwagen, der danach kommt, trägt sie nicht.', 'tipp gross'] }, { id: 'gross3', wann: ['seit gross2 8'], tu: ['sag kreidler Ich hab nichts gehört. Hast du was gehört?'] }, { id: 'grossf', wann: ['war fahne_g'], tu: ['sag kreidler Ist gut. Dann hast du was gehört.'] },
    { id: 'draht', wann: ['oben 1080'], tu: ['punkt', 'sag kreidler Draht. Und drei Türen darin, so freundlich sind sie.'] },
    { id: 'uebt', wann: ['oben 860', 'winde 0'], tu: ['sag kreidler Immer dieselbe Stelle. Ihm klemmt eine Taste, darum kommt er nicht drüber.'] },
    { id: 'da', wann: ['war faden', 'nicht zug_'], tu: ['punkt', 'horcht', 'mitgeh 372 516', 'blatt faden'] },
    { id: 'heim', wann: ['seit da .2'], tu: ['merk fertig_', 'mitgeh 372 516', 'ziel Zurück am Faden, hol die Leute', 'ende 384,2380 zum Graben', 'tipp zurueck'] },
    { id: 'uhrwarn', wann: ['uhr 385', 'nicht zug_'], tu: ['sag held Bald sieben. Er wartet nicht.'] },
    { id: 'stehen', wann: ['merk fertig_', 'unten 2060', 'nicht zug_'], tu: ['minenleute'] },
    { id: 'holt', wann: ['merk fertig_', 'unten 2352', 'nicht zug_'], tu: ['punkt', 'merk zug_', 'uhrweg', 'minenleute', 'blatt leute'] },
    { id: 'spaet', wann: ['uhr 420', 'nicht zug_'], tu: ['merk zug_', 'merk spaet_', 'uhrweg', 'minenleute', 'losgehen', 'sag leutnant Sieben Uhr. Vorwärts mit ihnen!', 'ziel Sie gehen los. Bleib vor ihnen!'] },
    { id: 'treffen', wann: ['merk spaet_', 'leutenah 74'], tu: ['punkt', 'merk warnah_', 'blatt leute'] },
    { id: 'hell1', wann: ['merk zug_'], tu: ['keinlicht', 'mond .34', 'winde 0 aus', 'frieden alle'] }, { id: 'hell2', wann: ['seit hell1 14'], tu: ['mond .5'] }, { id: 'hell3', wann: ['seit hell1 32'], tu: ['mond .66'] },
    { id: 'voran', wann: ['seit holt .2'], tu: ['losgehen', 'ziel Geh vor ihnen her, genau am Faden', 'ende 384,540 zum Haselstrauch', 'tipp voran'] }, { id: 'voran2', wann: ['seit treffen .2'], tu: ['ziel Geh vor ihnen her', 'ende 384,540 zum Haselstrauch', 'tipp voran'] },
    { id: 'musikaus', wann: ['seit hell1 8'], tu: ['sag held Er spielt nicht mehr.'] },
    { id: 'halt', wann: ['stehtstill', 'nicht gerufen_'], tu: ['tipp rufen'], oft: 30 }, { id: 'ger', wann: ['war weiter'], tu: ['merk gerufen_'] },
    { id: 'pfeift', wann: ['merk zug_', 'merk fertig_', 'oben 900'], tu: ['sag kreidler Hierher. Immer dem Ton nach.'] },
    { id: 'zw', wann: ['angekommen', 'oben 600'], tu: ['punkt', 'merk da_'] }, { id: 'zwoelf', wann: ['seit zw 0', 'verluste 1'], tu: ['merk fehlt_'] }, { id: 'zwei', wann: ['seit zw 0', 'verluste 2'], tu: ['merk fehlen_'] },
    { id: 'wald', wann: ['seit zw .8'], tu: ['blatt wald'] }, { id: 'aus', wann: ['seit wald .3'], tu: ['aus drueben'] },
  ],
  tipps: {
    gehen: ['Mit dem linken Daumen gehst du. Kreidler kommt nach.', 'Mit WASD oder den Pfeiltasten gehst du. Kreidler kommt nach.'],
    klopfen: ['Tippe auf KLOPFEN und achte auf die Ringe: Was darunterliegt, antwortet. Im Gehen hörst du nur halb so weit.', 'Klopfen mit K. Achte auf die Ringe: Was darunterliegt, antwortet. Im Gehen hörst du nur halb so weit.'],
    kasten: ['Große, langsame Ringe heißen: ein Kasten. Geh drum herum, oder geh nah heran und steck ein FÄHNCHEN. Wo ein Fähnchen steckt, kannst du ihn auch HERAUSNEHMEN.', 'Große, langsame Ringe heißen: ein Kasten. Geh drum herum, oder geh nah heran und steck ein Fähnchen (E). Noch einmal E nimmt ihn heraus.'],
    zwoelf: ['Der rote Faden ist deine Spur. Morgen früh gehen zwölf Menschen darauf, und keiner geht so genau wie du. Halte Abstand, eine Armlänge und mehr.', 'Der rote Faden ist deine Spur. Morgen früh gehen zwölf Menschen darauf, und keiner geht so genau wie du. Halte Abstand, eine Armlänge und mehr.'],
    musik: ['Oben steht, wenn drüben einer spielt. In den Pausen tragen die Schläge weit.', 'Oben steht, wenn drüben einer spielt. In den Pausen tragen die Schläge weit.'],
    licht: ['Steigt eine Leuchtkugel auf: HINLEGEN und warten. Im Liegen fühlt deine Hand auch, was vor dir im Schnee liegt.', 'Steigt eine Leuchtkugel auf: hinlegen (Leertaste) und warten. Im Liegen fühlt deine Hand auch, was vor dir im Schnee liegt.'],
    luecke: ['Die mittlere Lücke ist so eng, dass du den Kasten HERAUSNEHMEN musst. An den Seiten ist mehr Platz.', 'Die mittlere Lücke ist so eng, dass du den Kasten herausnehmen musst (E). An den Seiten ist mehr Platz.'],
    gross: ['Du kannst ein Fähnchen daraufstecken. Dann sieht der Fahrer sie morgen. Oder du gehst weiter.', 'Du kannst ein Fähnchen daraufstecken (E). Dann sieht der Fahrer sie morgen. Oder du gehst weiter.'],
    zurueck: ['Klopf auch auf dem Rückweg. Was dicht am Faden liegt, braucht ein Fähnchen.', 'Klopf auch auf dem Rückweg (K). Was dicht am Faden liegt, braucht ein Fähnchen (E).'],
    voran: ['Sie gehen, wenn du gehst, und bleiben stehen, wenn du stehst. Ein Fähnchen kannst du auch jetzt noch stecken.', 'Sie gehen, wenn du gehst, und bleiben stehen, wenn du stehst. Ein Fähnchen kannst du auch jetzt noch stecken.'],
    rufen: ['Sie rühren sich nicht mehr. Du musst etwas sagen: RUFEN.', 'Sie rühren sich nicht mehr. Du musst etwas sagen: rufen (R).'],
  },
  ausgaenge: ['drueben', 'verwundet'], tafel: { verwundet: ['Du liegst im Schnee', 'Es ist sehr still. Dann ist Kreidler da und sagt, dass du nicht hinsehen sollst.'] }, ende: { y: 540, t: 'am Haselstrauch' },
  stimmen: { kreidler: ['Kreidler'], leutnant: ['Der Leutnant', 384, 2440], lehrerin: ['Die Lehrerin'], mohr: ['Mohr'], walja: ['Das Mädchen'] },
  zahlen: S => ({ heil: 12 - minenRest(S), klopfer: S.mi.n || 0, heraus: S.mi.heraus }),
  bericht(S, w, aus) { const n = minenRest(S), g_ = S.mi.q.find(q => q.a === 'g'); w[n ? n > 1 ? 'geige_weniger' : 'geige_elf' : 'geige_zwoelf'] = 1; if (w.tritt_) w.geige_zehen = 1; if (aus === 'drueben' && g_.n) w[g_.f ? 'geige_gemeldet' : 'geige_gross'] = 1; },
  rufen: { horch: ['Slyschisch?', 'Schto eto?', 'Ticho!'], alarm: ['Kto tam?', 'Stoj! Kto idjot?'], bombe: ['Mina!'], verloren: ['Nikowo.', 'Sajaz, nawerno.'], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { weiter: ['lehrerin: Sled w sled!'], getastet: ['held: Da ist etwas. Eine Kante.'] },
  szenen: {
    faden: `
@ wald nacht mondlos schnee | kreidler42 ml kniet | du r mantel feld
> Der Faden ist zu Ende. Kreidler bindet ihn an einen Haselstrauch, mit einem Knoten, den er sonst für Saiten nimmt. Dann bleibt er am Boden sitzen, den Rücken am Strauch, ein Ärmel aus Wolle, einer aus Hemd.
{wenn r0_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. Da liegt nichts näher als ein Arm. Da kann man durchgehen wie durch eine Stube.
{wenn r1_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An einer Stelle liegt etwas zu nah. Für dich war es weit genug. Für zwölf ist es das nicht.
{wenn r2_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An zwei Stellen liegt etwas zu nah. Für dich war es weit genug. Für zwölf ist es das nicht.
{wenn r3_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An drei Stellen liegt etwas zu nah, vielleicht an mehr. Für dich war es weit genug. Für zwölf ist es das nicht.
> Einer muss hierbleiben und das Ende halten, sagt er. Dass seine Finger nichts mehr halten, sagt er nicht.
{wenn r0_}kreidler42: Hol sie. Und trödle nicht, der da hinten hat eine Uhr.
{wenn !r0_}kreidler42: Klopf den Rückweg ab. Häng ein Fähnchen dran, wo es eng ist. Und dann hol sie, der da hinten hat eine Uhr.`,
    leute: `
@ graben schnee | walja42 l | baba42 ml | samowar42 mr weit | du r mantel feld
{wenn !spaet_}> Sie stehen im Graben, weil man sie dort hingestellt hat. Zwölf Menschen, mit dem, was man in fünf Minuten nimmt. Ein Samowar. Ein Huhn in einem Korb. Ganz vorn ein Mädchen von neun Jahren, ganz hinten eine Frau mit Brille, und hinter ihr der Obergefreite Mohr mit dem Gewehr.
{wenn spaet_}> Der Leutnant hat nicht gewartet. Auf einmal stehen sie vor dir auf dem Faden, einer hinter dem anderen, zwölf Menschen, mit dem, was man in fünf Minuten nimmt. Ein Samowar. Ein Huhn in einem Korb. Vorn ein Mädchen von neun Jahren, hinten eine Frau mit Brille, und hinter ihr der Obergefreite Mohr mit dem Gewehr.
lehrerin42: Ich war Lehrerin für Deutsch. Sagen Sie mir, wie wir gehen sollen, dann sage ich es ihnen. Warum, müssen Sie nicht sagen. Das wissen sie.
> Du zeigst auf den roten Faden und dann auf deine Stiefel. Genau hier. Nur hier.
lehrerin42: Dafür haben wir ein Wort. Sled w sled, Spur in Spur. So gehen die Wölfe.
> Das Mädchen stellt seinen Filzstiefel in deinen Abdruck, um zu sehen, ob er passt. Er passt dreimal hinein. Dann hält es sich an deinem Mantel fest.
@ graben schnee | lehrerin42 l nah | du r mantel feld
lehrerin42: Und Sie haben überall geklopft?
?? Hinter ihr hören elf Leute zu, die kein Deutsch können und trotzdem auf deine Antwort warten. Was sagst du ihr?
? „Ja. Überall. Gehen Sie einfach hinter mir her.“
?> Sie übersetzt es, und jemand in der Mitte lacht vor Erleichterung. Es ist ein gutes Gefühl. Du wünschst dir, es würde auch stimmen.
? „Ich habe geklopft. Ob es reicht, weiß ich nicht. Sehen Sie auf Ihre Füße.“ {geige_ehrlich}
?> Sie übersetzt es genau so, du hörst es am Ton. Danach redet keiner mehr. Sie sehen alle nach unten.`,
    wald: `
@ wald schnee | lehrerin42 l | walja42 ml | du mr mantel feld | mohr42 r weit
{wenn !fehlt_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter, und dann sagt sie es auf Deutsch, damit ihr es auch wisst: zwölf.
{wenn fehlt_ & !fehlen_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter. Elf, sagt sie auf Deutsch, damit ihr es auch wisst. Dann sagt sie einen Namen, und den übersetzt sie nicht.
{wenn fehlen_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter. Dann sagt sie Namen, auf Russisch, nicht laut. Es sind die, die fehlen.
{wenn tot_korb_}> Das Huhn ist noch da. Es sitzt in dem Korb, und der Korb steht auf der Straße, dreißig Meter hinter euch.
{wenn tot_matwej_}> Den Samowar trägt niemand mehr.
mohr42: Weiter, hat der Leutnant gesagt. Bis zum Stützpunkt, zwei Kilometer, und sie immer vorneweg. Ich kann auch nichts dafür.
@ wald schnee | kreidler42 m kniet | mohr42 r weit
> Kreidler klopft. Erst geradeaus auf die Straße, dann links, wo der Wald anfängt, und jedes Mal hält er das Ohr ans Holz.
kreidler42: Geradeaus liegt noch etwas. Links nicht. Links sind nur Wurzeln.
> Er sagt es zu dir, aber so laut, dass Mohr es hören muss. Links im Wald liegen die Russen, hundert Meter weit, vielleicht weniger. Es sind die Leute dieser Leute.
?? Mohr hat das Gewehr. Aber wo man hintreten darf, wisst nur ihr zwei. Wohin schickst du sie?
? „Nach links, in den Wald. Und wer vom Faden heruntergeht, Mohr, der ist tot.“ {geige_frei}
?> Mohr sieht auf den Schnee neben seinen Stiefeln, und du siehst, wie er sich entschließt, stehen zu bleiben. Die Lehrerin legt die Hände an den Mund und ruft in den Wald, ein einziges Wort: Swoi! Das heißt: Wir gehören zu euch. Es knackt zwischen den Bäumen. Niemand schießt.
? „Geradeaus. So ist es befohlen.“ {geige_weiter}
?> Kreidler steht auf, ohne dich anzusehen, und geht vor ihnen her. Er klopft jeden Schritt ab, zwei Kilometer weit, bis zum Mittag. Das hat ihm keiner befohlen.
? „Zurück ins Dorf, alle, am selben Faden.“ {geige_zurueck}
?> Mohr ist froh, dass er umdrehen darf. Die Lehrerin nicht. „Nächste Woche gibt es eine andere Straße“, sagt sie, sehr freundlich, wie man einem Schüler sagt, dass er sich verrechnet hat.`,
  },
};
/* ===== ZU FUSS: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen und Zahlen für die Meldung. Was ein Einsatz daraus macht, steht bei ihm (bericht) */
function bericht(S, aus = S.aus) {
  const w = { ...S.w }, min = Math.max(1, Math.round(S.t / 10)); S.D.bericht?.(S, w, aus);
  return { w, zahl: { zeit: min, schuesse: S.schuesse, tote: S.gefallen, wunden: S.held.wunden, gesehen: S.alarme, heil: S.heil || 0, verloren: S.verloren || 0, zahl: S.z?.n || 0, ...S.D.zahlen?.(S) } };
}
K2.boden = { neuerEinsatz, tick, sichere, lade, Karte, EINSAETZE, WAFFE, HOCH, STOFF, hell, abst, arbeitHier, leuchtet, haltungFuer, zielpunkt, bericht, starte, zeig, ab, zieh, los, abbruch, taste, zurueck, get lauf() { return A; } };
})();

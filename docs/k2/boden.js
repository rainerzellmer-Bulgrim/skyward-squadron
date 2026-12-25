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
       kasten: [[…, Höhe, art]] Häuser, Schuppen, Wagen, Mauern, Stapel, Schiffe (art bestimmt nur das Bild, haus hat ein Satteldach), kohle: [[x, y, r, h]] Haufen, gleis: [[[x, y], …], …] } */
const { wuerfler } = K2.werk, ZELLE = 3;
const klemm = (v, a, b) => v < a ? a : v > b ? b : v, misch = (a, b, t) => a + (b - a) * t, sanft = (a, b, v) => { v = klemm((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const winkel = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
/* Abstand eines Punkts von einem Linienzug */
function vonLinie(p, x, y) {
  let m = 1e9; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], dx = bx - ax, dy = by - ay, t = klemm(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = Math.hypot(x - ax - dx * t, y - ay - dy * t); if (d < m) m = d; }
  return m;
}
const STOFF = { schlamm: 0, eis: 1, draht: 2, diele: 3, schutt: 4, wasser: 5, pflaster: 6, kohle: 7 };
const LAUT = { 1: 1.9, 4: 1.5, 6: 1.12, 7: 1.7 }; // wie viel weiter man einen Schritt darauf hört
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
    for (const q of D.schutt || []) { const [a, b, c, d, n] = q; feld(q, i => { this.M[i] = STOFF.schutt; }); for (let k = 0; k < n; k++) { const r = 9 + R() * 15, h = 3 + R() * 9; this.kreis(a + r + R() * (c - a - 2 * r), b + r + R() * (d - b - 2 * r), r, (i, e) => { this.Z[i] += h * (1 - (e / r) ** 2); }); } }
    for (const [x, y, r, h] of D.kohle || []) this.kreis(x, y, r, (i, d, X, Y) => { const q = d / (r * (.9 + .1 * Math.sin(5 * Math.atan2(Y - y, X - x) + x))); if (q < 1) { this.Z[i] += h * (1 - q ** 1.5); this.M[i] = STOFF.kohle; } });
    for (const q of D.wasser || []) feld(q, i => { this.Z[i] = -20; this.M[i] = STOFF.wasser; this.F[i] = 1; });
    for (const q of D.steg || []) feld(q, i => { this.Z[i] = 1; this.M[i] = STOFF.diele; this.F[i] = 0; });
    for (const q of D.zille || []) feld(q, i => { this.Z[i] = 3; this.M[i] = STOFF.diele; this.F[i] = 0; });
    for (const q of D.bruecke || []) feld(q, i => { this.Z[i] = 1; this.M[i] = STOFF.pflaster; this.F[i] = 0; });
    for (const q of D.kasten) { const [a, b, c, d, h, art] = q, quer = c - a > d - b; feld(q, (i, x, y) => { const m = quer ? 1 - Math.abs((y - (b + d) / 2) / ((d - b) / 2)) : 1 - Math.abs((x - (a + c) / 2) / ((c - a) / 2)); this.Z[i] = (this.M[i] === STOFF.wasser ? -4 : 0) + (art === 'haus' ? h * (.68 + .32 * m) : h); this.F[i] = 1; }); }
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
  const K = S.karte, l = m.lage === 'liegt', s = K.stoff(m.x, m.y); let f = 1;
  if (s === STOFF.draht) f = l ? .4 : .2; if (s === STOFF.eis && l) f *= .9;
  const [gx, gy] = K.gefaelle(m.x, m.y), v = Math.hypot(vx, vy); if (v < .01) { m.v += (0 - m.v) * Math.min(1, dt * 10); return 0; }
  f *= klemm(1 - (gx * vx + gy * vy) / v * .55, .55, 1.12); const X = m.x + vx * f * dt, Y = m.y + vy * f * dt; let d = 0;
  if (!K.fest(X, Y)) { d = Math.hypot(X - m.x, Y - m.y); m.x = X; m.y = Y; } else if (!K.fest(X, m.y) && Math.abs(vx) > 1) { d = Math.abs(X - m.x); m.x = X; } else if (!K.fest(m.x, Y) && Math.abs(vy) > 1) { d = Math.abs(Y - m.y); m.y = Y; } else { const q = Math.sign(vx * gy - vy * gx) || 1, a = Math.atan2(vy, vx) + q * 1.2, x2 = m.x + Math.cos(a) * v * dt, y2 = m.y + Math.sin(a) * v * dt; if (!K.fest(x2, y2)) { d = v * dt; m.x = x2; m.y = y2; } }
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
      if (q.y > 0 && q.y < K.h && K.z(q.x, q.y) > q.z) { q.weg = 1; fx(S, K.fest(q.x, q.y) ? 'splitter' : 'dreck', q.x, q.y, { a: q.a }); break; }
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
  if (m === S.held) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 1.1; m.wunden += w > 2 ? 2 : 1; m.druck = 1; fx(S, 'wund', m.x, m.y, { a: q.a }); if (m.wunden >= 4) { m.tot = 1; S.aus = 'gefangen'; } else regie(S, 'wund'); return; }
  if (m === S.egon) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 2; m.blut = Math.max(3, m.blut - 16); fx(S, 'wund', m.x, m.y, { a: q.a }); regie(S, 'egonwund'); return; }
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
  const z = S.karte.z(x, y) + 5, R = REICH[art]; S.taub = art === 'granate' ? 2.6 : 1.6; blitz(S, x, y, z + 24, 1.3, 420, .32); fx(S, 'knall', x, y, { gross: art === 'granate' });
  if (art === 'granate') { const r = 30 + zuf(S) * 12; S.neu.push([x, y, r, r * .42, S.r]); S.karte.senke(x, y, r, r * .42, 0, wuerfler(S.r)); S.karte.stand++; }
  for (const m of S.leute) { if (!da(m)) continue; const d = Math.hypot(m.x - x, m.y - y); if (d < R * 2.4) { m.druck = Math.max(m.druck, 1.1 - d / R * .4); m.nahAn = S.t; } if (d > R) continue; const b = boden(S, m); if (d > 16 && !S.karte.frei(x, y, z + 3, m.x, m.y, b + m.hoch * .6, 6)) continue; const s = d < R * .42 ? 3 : d < R * .72 ? 2 : m.lage === 'liegt' ? 0 : 1; if (s) treffer(S, m, s + (m.ki ? 1 : 0), { a: Math.atan2(m.y - y, m.x - x), x, y }); }
  for (const e of S.leute) if (e.ki && da(e) && art !== 'granate') { const d = Math.hypot(e.x - x, e.y - y); if (d < 900) hoert(S, e, x, y, 'knall', 1 - d / 900); }
}
function bombeTick(S, dt) {
  const K = S.karte;
  for (const b of S.bomben) { b.t += dt;
    if (b.art === 'granate') { if (b.t >= b.lunte) { b.weg = 1; knall(S, b.x, b.y, 'granate'); } continue; }
    if (b.art === 'kohle' && b.liegt) { b.weg = 1; fx(S, 'stein', b.x, b.y); laerm(S, b.x, b.y, 250, S.held, 'stein'); continue; }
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
  let v = m < .08 ? 0 : z ? (h.liegt ? 21 : 37) * (.4 + .6 * m) : h.liegt ? 30 * (.35 + .65 * m) : m > .82 ? 96 : 18 + 42 * m; v *= 1 - .09 * h.wunden; if (h.zielt) v *= .32; if (h.schneidet > 0) v = 0;
  const a = Math.atan2(E.sy, E.sx); if (v) bewege(S, h, Math.cos(a) * v, Math.sin(a) * v, dt); else h.v *= Math.max(0, 1 - dt * 12); if (h.v < .5) h.v = 0;
  if (h.zielt) drehe(h, E.za, dt, 12); else if (v) drehe(h, z ? Math.atan2(z.y - h.y, z.x - h.x) : a, dt, 9);
  /* Haltung: liegen, geduckt gehen, laufen; beim Zielen gerade so hoch wie nötig */
  let l = h.liegt ? 'liegt' : v > 70 ? 'steht' : 'kniet'; if (!h.liegt && v > 1 && v <= 70) l = 'steht'; if (h.zielt && !ohne) { const q = zielpunkt(S, h, E.za), n = haltungFuer(S, h, q.x, q.y, q.z); if (n && HOCH[n] > HOCH[l]) l = n; } h.lage = l; const ho = l === 'steht' && v <= 70 && !h.zielt ? 20 : HOCH[l]; h.hoch += (ho - h.hoch) * Math.min(1, dt * 11);
  /* Zielen: ruhige Hand braucht Zeit */
  const W = WAFFE.p08; h.streu = !h.zielt ? W.streu[0] : misch(W.streu[0], W.streu[1] * (1 + h.wunden * .35) * (h.lage === 'liegt' ? .8 : 1), 1 - (1 - Math.min(1, h.zielt / W.ruhig)) ** 2) + h.v * .0022 + h.druck * .03;
  if (h.laedt > 0) { h.laedt -= dt; if (h.laedt <= 0) { const n = Math.min(W.mag, h.vorrat); h.mag = n; h.vorrat -= n; fx(S, 'geladen', h.x, h.y); } }
  /* Ohne Waffe: ein Stück Kohle werfen. Wer es hört, geht nachsehen. Auf einem Kohlenhaufen füllt er sich die Taschen */
  if (ohne) { if (h.zielt) { const d = klemm(E.zd || 120, 50, 330); h.zw = [klemm(h.x + Math.cos(h.a) * d, 12, K.w - 12), klemm(h.y + Math.sin(h.a) * d, 12, K.h - 12)]; }
    if (E.schuss && h.takt <= 0 && h.zw) { if (h.kohle > 0) { h.kohle--; h.takt = .7; h.wurf = S.t; S.wuerfe = (S.wuerfe || 0) + 1; const [x, y] = h.zw, T = .35 + Math.hypot(x - h.x, y - h.y) / 330, z0 = boden(S, h) + 18; S.bomben.push({ art: 'kohle', x: h.x, y: h.y, z: z0, vx: (x - h.x) / T, vy: (y - h.y) / T, vz: (K.z(x, y) + 2 - z0) / T + 170 * T, t: 0, lunte: 9, von: 'held', dreh: 0 }); fx(S, 'wurf', h.x, h.y); } else fx(S, 'leer', h.x, h.y); h.zw = null; }
    if (K.stoff(h.x, h.y) === STOFF.kohle && h.kohle < 4) { h.kohle = 4; S.tipps.push('kohle'); fx(S, 'fund', h.x, h.y); } }
  else if (E.schuss && !z && h.takt <= 0 && !(h.laedt > 0)) { if (h.mag > 0) { const q = zielpunkt(S, h, h.a); h.mag--; h.takt = W.takt; feuer(S, h, 'p08', winkel(q.a + zuf2(S) * h.streu), q.x, q.y, q.z); h.zielt = Math.min(h.zielt, .25); if (!h.mag && h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } else fx(S, 'leer', h.x, h.y); }
  if (E.wurf && h.granaten > 0 && !z) { h.granaten--; h.wurf = S.t; wirf(S, h, E.wurf.x, E.wurf.y); }
  if (E.verband && h.verband > 0) { const g = verbandFuer(S); if (g) { h.verband--; if (g === h) h.wunden--; else { g.blut = Math.min(100, g.blut + 30); g.verbunden = 1; } fx(S, 'verband', g.x, g.y); regie(S, 'verband', g); } }
  if (E.egon) egonRuf(S); if (S.D.arbeit) arbeitTick(S, E, m, dt);
  if (E.feuer && S.egon.mg > 0) { S.egon.feuert = !S.egon.feuert; S.egon.folgt = 0; if (h.zieht) laessLos(S); regie(S, S.egon.feuert ? 'feuer' : 'feueraus'); }
  /* Drahtschere: Wer im Draht liegt oder steht, schneidet sich durch */
  if (h.schere && K.stoff(h.x + Math.cos(a) * 9, h.y + Math.sin(a) * 9) === STOFF.draht && m > .2) { h.schneidet = (h.schneidet || 0) + dt; if (h.schneidet > .85) { const x = h.x + Math.cos(a) * 12, y = h.y + Math.sin(a) * 12; K.schneide(x, y, 16); S.schnitte.push([x, y, 16]); h.schneidet = 0; fx(S, 'schnitt', x, y); laerm(S, x, y, 60, h, 'schnitt'); } } else h.schneidet = 0;
  if (h.v < 4 && h.lage === 'liegt') h.still = (h.still || 0) + dt; else h.still = 0;
  h.licht = hell(S, h.x, h.y, boden(S, h) + h.hoch * .8); h.auffaellig = auffaellig(S, h);
}
/* Arbeit mit den Händen: schneiden, heben, nachsehen. arbeit: [{ id, x, y, r, dauer, takt, laut, knopf, wenn, licht }]. Alle takt Sekunden macht sie ein Geräusch, das laut weit reicht;
   licht heißt, dass dabei eine Taschenlampe brennt. Wer geht, wirft oder sich hinlegt, hört auf und fängt später dort wieder an */
const arbeitHier = S => (S.D.arbeit || []).find(q => !S.getan[q.id] && Math.hypot(q.x - S.held.x, q.y - S.held.y) < q.r && (!q.wenn || wahrheit(S, q.wenn)));
function arbeitTick(S, E, m, dt) {
  const h = S.held, q = arbeitHier(S); if (E.arbeit) { S.tut = S.tut || !q ? '' : q.id; if (S.tut) h.liegt = 0; } if (!S.tut) return; if (!q || q.id !== S.tut || m > .3 || h.liegt || h.zielt) { S.tut = ''; return; }
  const a = S.werk[q.id] = (S.werk[q.id] || 0) + dt, n = Math.floor(a / q.takt); drehe(h, Math.atan2(q.y - h.y, q.x - h.x), dt, 8); if (n > Math.floor((a - dt) / q.takt)) { fx(S, q.licht ? 'kleid' : 'schnitt', q.x, q.y); if (q.laut) laerm(S, h.x, h.y, q.laut, h, 'schnitt'); }
  if (q.licht && !S.lichter.some(l => l.wer === 'lampe')) S.lichter.push({ art: 'blitz', wer: 'lampe', x: q.x, y: q.y, z: S.karte.z(q.x, q.y) + 16, k: .5, k0: .5, r: 90, t: 0, dauer: .6 });
  if (a >= q.dauer) { S.getan[q.id] = S.t; S.tut = ''; fx(S, 'fund', q.x, q.y); }
}
/* Wie sehr jemand auffällt: Licht, Haltung, Bewegung */
/* Im Hafen (tarn) trägt er eine Arbeitsjacke: Wer aufrecht geht, fällt von Weitem kaum auf, wer rennt oder im Licht kriecht, schon */
const auffaellig = (S, m) => S.D.tarn ? (m.licht ?? 0) * (m.v > 65 ? 1.7 : m.hoch < 9 ? m.v > 6 ? .7 : .22 : .32) : (m.licht ?? hell(S, m.x, m.y, boden(S, m) + m.hoch * .8)) * (m.hoch < 9 ? .22 : m.hoch < 17 ? .6 : 1) * (m.v > 65 ? 1.5 : m.v > 6 ? 1 : .36);
/* Wohin die Waffe in Richtung a zeigt: auf den sichtbaren Gegner, der der Richtung am nächsten ist, sonst flach übers Feld */
function zielpunkt(S, h, a) {
  let b = null, bw = .17; for (const e of S.leute) if (e.ki && da(e) && e.zustand !== 'haende' && (e.sicht > .2 || e.gemerkt > S.t - .4)) { const d = abst(e, h), w = Math.abs(winkel(Math.atan2(e.y - h.y, e.x - h.x) - a)) * (1 + d / 900); if (w < bw + 7 / d) { bw = w; b = e; } }
  if (b) { const A = Math.atan2(b.y - h.y, b.x - h.x); return { x: b.x, y: b.y, z: boden(S, b) + b.hoch * .6, a: winkel(a + winkel(A - a) * .8), e: b }; }
  const x = h.x + Math.cos(a) * 170, y = h.y + Math.sin(a) * 170; return { x, y, z: S.karte.z(x, y) + 11, a };
}
const verbandFuer = S => { const h = S.held, e = S.egon; return e.da && !e.fort && !e.verbunden && abst(h, e) < 40 && h.wunden < 2 ? e : h.wunden ? h : e.da && !e.fort && abst(h, e) < 40 && e.blut < 70 ? e : null; };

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
const inMenge = (S, m) => { if (m.v > 65 || m.lage === 'liegt') return false; let n = 0; for (const g of S.leute) if (g.deckt && da(g) && abst(g, m) < 58 && ++n > 2) return true; return false; };
/* Wie schnell e den m bemerkt, je Sekunde */
function bemerkt(S, e, m) {
  const d = abst(e, m); if (d > 470 || S.D.ohne && d > 12 && inMenge(S, m)) return 0; const w = Math.abs(winkel(Math.atan2(m.y - e.y, m.x - e.x) - e.a)), k = w < .95 ? 1 : w < 1.6 ? .35 : d < 46 ? .5 : 0; if (!k || !sieht(S, e, m)) return 0;
  const f = klemm(1.25 - d / (95 + 430 * (m.licht || 0)), 0, 1.1); if (S.D.tarn) return (S.D.scharf || 1) * 2.2 * (m.auffaellig || 0) * f * k * (d < 80 ? 1 + (80 - d) / 40 : 1) + (d < 40 ? 2.2 * k : 0); return 2.5 * (m.auffaellig || 0) * f * k + (d < 34 ? 1.8 * k : 0);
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
  const h = S.held, g = S.egon, W = WAFFE[e.waffe], K = S.karte, frie = S.D.ohne, [HO, LAGE] = frie && !e.bleibt ? [24, 'steht'] : [15, 'kniet'], fix = e.fix && (!frie || e.bleibt); e.druck = Math.max(0, e.druck - dt * .24); e.takt = Math.max(0, (e.takt || 0) - dt); e.warte = Math.max(0, (e.warte || 0) - dt); e.seit = (e.seit || 0) + dt; let ho = 24, lage = 'steht';
  /* Was der Spieler von ihm sieht: Hannes oder Egon haben ihn im Blick, und es ist hell oder nah genug */
  e.licht = hell(S, e.x, e.y, boden(S, e) + e.hoch * .8); const siehtMich = m => { const d = abst(m, e); return d < 105 + 640 * e.licht && K.frei(m.x, m.y, auge(S, m) + (m === h && !m.zielt ? 3 : 0), e.x, e.y, boden(S, e) + e.hoch * .9); }, s = !h.tot && (e.fried ? abst(h, e) < 210 : siehtMich(h)) || g.da && !g.fort && !h.zieht && siehtMich(g); e.sicht = klemm(e.sicht + (s ? dt * 6 : -dt * 2.2), 0, 1); if (s) e.gemerkt = S.t;
  if (e.zustand === 'flieht') { const a = Math.atan2(e.y - h.y + 260, e.x - h.x), x = klemm(e.x + Math.cos(a) * 90, 30, K.w - 30); lauf(S, e, x, e.y + Math.sin(a) * 90 + 30, TEMPO.renn, dt); if (e.y > K.h - 40 || abst(e, h) > 560 && e.sicht < .1) { e.fort = 1; regie(S, 'weg'); } e.hoch += (24 - e.hoch) * Math.min(1, dt * 8); e.lage = 'steht'; return; }
  if (e.zustand === 'haende') { e.v = 0; e.lage = 'kniet'; e.hoch += (17 - e.hoch) * Math.min(1, dt * 8); drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 3); if (e.seit > 4 && (abst(e, h) > 190 || e.seit > 14)) { e.zustand = 'flieht'; S.verschont++; } return; }
  /* Handgranate in der Nähe: weg da */
  const b = S.bomben.find(b => b.art === 'mills' && b.liegt && b.t > .75 && Math.hypot(b.x - e.x, b.y - e.y) < 90); if (b && !e.fix) { if (!b.gerufen) { b.gerufen = 1; S.rufT = -9; ruf(S, e, 'Bomb!'); } const a = Math.atan2(e.y - b.y, e.x - b.x); lauf(S, e, e.x + Math.cos(a) * 60, e.y + Math.sin(a) * 60, TEMPO.renn, dt); e.lage = 'steht'; e.hoch += (20 - e.hoch) * Math.min(1, dt * 8); e.merk = 1; return; }
  /* Mut */
  if (e.mut < .36 && e.zustand === 'kampf') { if (abst(e, h) < 170 && e.sicht > .5 && zuf(S) < .7) { e.zustand = 'haende'; e.seit = 0; S.rufT = -9; ruf(S, e, eines(S, 'haende')); regie(S, 'haende'); } else { e.zustand = 'flieht'; ruf(S, e, eines(S, 'weg')); } S.geflohen++; return; }
  e.mut = Math.min(1, e.mut + dt * .008);
  /* Sehen */
  if (!e.fried && (e.warte <= 0 || e.zustand !== 'kampf')) { let r = h.tot ? 0 : bemerkt(S, e, h), wen = h; if (g.da && !g.fort) { const q = bemerkt(S, e, g) * (g.feuert ? 2 : .8); if (q > r) { r = q; wen = g; } }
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
  const T = S.trupps[e.trupp], h = S.held, d = abst(e, h), a = Math.atan2(T.y - e.y, T.x - e.x);
  if (d < 21 && S.karte.frei(e.x, e.y, auge(S, e), h.x, h.y, boden(S, h) + h.hoch)) { S.aus = S.D.fang || 'gefasst'; fx(S, 'gefasst', h.x, h.y); return [24, 'steht']; }
  if (S.t - T.t > 3.4) { e.zustand = 'such'; e.ziel = { x: T.x, y: T.y }; e.seit = 0; e.merk = .5; if (zuf(S) < .6) ruf(S, e, eines(S, 'verloren')); regie(S, 'entkommen'); return [24, 'steht']; }
  if (e.warte > 0) { e.v *= .8; drehe(e, a, dt, 5); return [24, 'steht']; }
  if (e.bleibt) { e.v *= .8; drehe(e, a, dt, 5); S.lt = Math.min(S.lt, .4); return [15, 'kniet']; } // Der Posten verlässt sein Loch nicht, er schießt Licht
  if (lauf(S, e, T.x, T.y, TEMPO.jagd, dt)) drehe(e, e.a + Math.sin(S.t * 3 + e.nr) * 2, dt, 3); return [24, 'steht'];
}
function kampf(S, e, dt, W) {
  const T = S.trupps[e.trupp], z = T.wen === 'egon' && !S.egon.fort ? S.egon : S.held, d = Math.hypot(T.x - e.x, T.y - e.y), alt = S.t - T.t, a = Math.atan2(T.y - e.y, T.x - e.x); e.dt = (e.dt || 0) + dt;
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
    const st = W.streu * (1 + e.druck * 1.4) * ((z.licht || 0) < .22 ? 1.5 : 1) * (alt > .6 ? 1.6 : 1) * (z.v > 60 ? 1.25 : 1) * (S.w.hart ?? 1); feuer(S, e, e.waffe, e.a + zuf2(S) * st, T.x, T.y, zz + zuf2(S) * d * .02); e.takt = W.takt;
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
       arbeit [{ id, x, y, r, dauer, takt, laut, knopf, wenn, licht }] (was Hannes mit den Händen tut, siehe 01-regeln.js), wurf { n Name, voll } (was er wirft), fang (Ausgang, wenn ihn jemand greift), Leute mit bleibt: 1 (Posten, der nicht nachläuft, sondern Leuchtkugeln schießt), fried: 1 (sieht und tut nichts), deckt: 1 (zwischen dreien davon fällt man nicht auf) oder geht: 1 (verschwindet am Ende seines Wegs),
       lampen [[x, y, Höhe, Kraft, Reichweite, flackert]], winden [[x, y, Reichweite, Ruhe, Lauf]] (Lärm, der Schritte schluckt), mit { id, x, y } ein Begleiter, der in Hannes' Spur geht, rufen { anlass: [Ruf, …] };
       Leute in trupps mit tracht (siehe TRACHT) und licht: 1 (trägt eine Laterne). leucht, mg, stoer und egon dürfen dann fehlen.
   Ereignis { id, wann, tu, oft (nach so vielen Sekunden wieder möglich) }: wann ist eine Liste von Bedingungen, alle müssen gelten, tu eine Liste von Anweisungen, beides als Wörter.
     wann: zeit 5 · seit id 4 · oben 2000 (Hannes ist nördlich davon) · unten 2000 · nah egon 40 · nah x y r · egonnah x y r · egonoben 200 · merk name · nicht name · ruhig · fertig trupp (tot oder geflohen) · war anlass (einmal gemeldet) · zieht · mitnah x y r · folgt (der Begleiter geht mit) · winde n (läuft gerade) · getan arbeit · gesehen (jemand jagt dich)
     tu:   sag wer Text · ziel Text · tipp Text · punkt (hier geht es nach einem Scheitern weiter) · blatt name (Szene) · merk name · rein trupp · leucht x0 y0 x y Dauer · granate x y · geh trupp x y · stoer an|aus · mit folgt|wartet|weg · mitgeh x y (danach wartet er) · lampe n an|aus · fort trupp · frieden trupp|alle (niemand sucht mehr, auch wer erst noch kommt) · tracht held name · winde n aus · last trupp (zieht eine Zeltbahn hinter sich her) · ende y Text (neues Ziel für die Meterzahl) · aus heim|gefangen
   Szenen setzen Tatsachen; die gelten als Merker (merk). Ins Logbuch kommen nur die, die einen Satz in fakten haben. Was vorher und nachher geschieht, steht in der Akte (Zeile „! name“, siehe kern/03-text.js). */
function wahrheit(S, c) {
  const [w, ...r] = c.split(' '), h = S.held, e = S.egon, n = r.map(Number);
  switch (w) {
    case 'zeit': return S.t >= n[0]; case 'seit': return S.war[r[0]] !== undefined && S.t - S.war[r[0]] >= n[1]; case 'oben': return h.y < n[0]; case 'unten': return h.y > n[0];
    case 'nah': return r[0] === 'egon' ? e.da && !e.fort && abst(h, e) < n[1] : Math.hypot(h.x - n[0], h.y - n[1]) < n[2]; case 'egonnah': return e.da && !e.fort && Math.hypot(e.x - n[0], e.y - n[1]) < n[2];
    case 'egonoben': return e.da && !e.fort && e.y < n[0]; case 'merk': return !!S.w[r[0]]; case 'nicht': return !S.w[r[0]]; case 'ruhig': return !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'); case 'fertig': return !!S.drin[r[0]] && !S.leute.some(m => m.trupp === r[0] && da(m)); case 'war': return S.er[r[0]] !== undefined; case 'zieht': return !!h.zieht;
    case 'getan': return S.getan[r[0]] !== undefined; case 'mitnah': return !!S.mit && !S.mit.fort && Math.hypot(S.mit.x - n[0], S.mit.y - n[1]) < n[2]; case 'folgt': return !!S.mit?.folgt; case 'winde': return !!S.wi?.[n[0]].an; case 'gesehen': return S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf');
    default: throw new Error('Bedingung unbekannt: ' + c);
  }
}
function tu(S, a) {
  const i = a.indexOf(' '), w = i < 0 ? a : a.slice(0, i), rest = i < 0 ? '' : a.slice(i + 1), r = rest.split(' '), n = r.map(Number);
  switch (w) {
    case 'sag': if (S.leute.find(m => m.id === r[0])?.fort) break; S.rufe.push({ wer: r[0], t: rest.slice(r[0].length + 1), zeit: S.t, d: 1.9 + rest.length * .062, wichtig: 1 }); S.rufT = S.t + 1; break;
    case 'ziel': S.ziel = rest; S.zielT = S.t; break; case 'tipp': S.tipps.push(rest); break; case 'merk': S.w[rest] = 1; break; case 'punkt': S.punkt = 1; break; case 'blatt': S.szene = rest; S.held.zieht = S.held.zieht || 0; break;
    case 'rein': S.drin[rest] = 1; for (const m of S.D.trupps[rest]) mannRein(S, m, rest); break;
    case 'leucht': leucht(S, n[0], n[1], n[2], n[3], n[4] || 7.5, n[1] < S.karte.h / 2 ? 'd' : 'b'); break; case 'granate': S.bomben.push({ art: 'granate', x: n[0], y: n[1], z: 0, t: 0, lunte: 1.9 }); fx(S, 'heult', n[0], n[1]); break;
    case 'geh': for (const m of S.leute) if (m.trupp === r[0] && da(m)) { m.pfad = [[n[1], n[2], 2]]; m.pi = 0; m.rast = 0; m.rund = 0; m.posten = [n[1], n[2]]; if (m.zustand === 'wacht') m.zustand = 'weg'; } break;
    case 'stoer': S.stoer = r[0] === 'an' ? 1.5 : 0; break; case 'aus': S.aus = rest; break;
    case 'mit': { const m = S.mit; m.folgt = rest === 'folgt' ? 1 : 0; m.ziel = null; if (m.folgt) S.spur = []; if (rest === 'weg') m.fort = 1; break; } case 'mitgeh': S.mit.folgt = 0; S.mit.ziel = [n[0], n[1]]; break;
    case 'lampe': S.lichter.filter(q => q.art === 'lampe')[n[0]].aus = r[1] === 'aus' ? 1 : 0; break; case 'winde': Object.assign(S.wi[n[0]], { an: 0, zu: 1 }); fx(S, 'lageaus', 0, 0); break; case 'last': for (const m of S.leute) if (m.trupp === r[0]) m.last = 1; break; case 'ende': S.ende = { y: n[0], t: rest.slice(r[0].length + 1) }; break; case 'fort': for (const m of S.leute) if (m.trupp === r[0]) m.fort = 1; break;
    case 'frieden': if (rest === 'alle') S.frieden = 1; for (const m of S.leute) if (m.ki && (rest === 'alle' || m.trupp === rest)) { m.fried = 1; m.merk = 0; if (['kampf', 'horch', 'such'].includes(m.zustand)) m.zustand = m.pfad ? 'weg' : 'wacht'; } break; case 'tracht': S.held.tracht = r[1]; break;
    default: throw new Error('Anweisung unbekannt: ' + a);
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
  if (D.ohne) { Object.assign(S.held, { mag: 0, vorrat: 0, kohle: D.ohne > 1 ? D.ohne : 3 }); for (const [x, y, z, k, r, fl] of D.lampen || []) S.lichter.push({ art: 'lampe', x, y, z, k, k0: k, r, fl, t: 0 }); if (D.winden) S.wi = D.winden.map(w => ({ an: 0, t: w[3] * .6 })); if (D.mit) { S.mit = neuerMensch(S, { seite: 'd', leise: 1, folgt: 1, ...D.mit }); S.spur = []; } }
  return S;
}
/* Der Begleiter geht in der Spur, die Hannes gelegt hat, und legt sich hin, wenn der sich hinlegt */
function mitTick(S, dt) {
  const m = S.mit, h = S.held; if (!m || m.fort) return; const p = S.spur, l = p.at(-1); if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 11) p.push([h.x, h.y]); if (p.length > 90) p.shift(); let z = null, v = 0, d = abst(m, h);
  if (m.ziel) { z = m.ziel; v = 34; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 9) { m.ziel = null; z = null; } } else if (m.folgt && d > 40) { while (p.length > 1 && Math.hypot(p[0][0] - m.x, p[0][1] - m.y) < 12) p.shift(); z = p[0]; v = Math.min(100, 26 + (d - 40) * 1.6); if (h.liegt) v = Math.min(v, 32); if (d > 420) { m.x = p[Math.max(0, p.length - 5)][0]; m.y = p[Math.max(0, p.length - 5)][1]; } }
  m.lage = h.liegt && m.folgt ? 'liegt' : v || !m.folgt ? 'steht' : 'kniet'; m.hoch += ((m.lage === 'liegt' ? 6 : m.lage === 'kniet' ? 15 : 20) - m.hoch) * Math.min(1, dt * 8);
  if (z) { const a = Math.atan2(z[1] - m.y, z[0] - m.x); drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); } else { m.v *= Math.max(0, 1 - dt * 10); drehe(m, Math.atan2(h.y - m.y, h.x - m.x), dt, 2); } m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch);
}
/* Zwischenstand: alles außer Karte und Daten; die Karte entsteht neu und bekommt ihre Einschläge und Schnitte zurück */
const sichere = S => { const { D, karte, held, egon, mit, fx: f, ...o } = S; return JSON.stringify({ ...o, punkt: 0 }); };
function lade(D, txt) {
  const S = { D, karte: new Karte(D.karte), fx: [], ...JSON.parse(txt) }; S.held = S.leute.find(m => m.id === 'held'); S.egon = S.leute.find(m => m.id === 'egon'); if (D.mit) S.mit = S.leute.find(m => m.id === D.mit.id);
  for (const [x, y, r, t, z] of S.neu) S.karte.senke(x, y, r, t, 0, wuerfler(z)); for (const q of S.schnitte) S.karte.schneide(...q); return S;
}

function tick(S, E, dt) {
  if (S.aus || S.szene) return; S.t += dt; const D = S.D, h = S.held; S.taub = Math.max(0, S.taub - dt); S.mond = misch(D.mond[0], D.mond[1], klemm(S.t / D.mond[2], 0, 1));
  lichtTick(S, dt); if (S.wi) windeTick(S, dt); heldTick(S, E, dt); egonTick(S, dt); mitTick(S, dt);
  for (const m of S.leute) if (m.ki && da(m)) gegnerTick(S, m, dt); else if (m.tot) m.hoch += (4 - m.hoch) * Math.min(1, dt * 6);
  for (const a of S.leute) if (a.ki && da(a) && !a.fix) for (const b of S.leute) if (b !== a && b.ki && da(b)) { const d = abst(a, b); if (d < 24 && d > .1) { const s = (24 - d) * dt * 1.6; if (!S.karte.fest(a.x + (a.x - b.x) / d * s, a.y + (a.y - b.y) / d * s)) { a.x += (a.x - b.x) / d * s; a.y += (a.y - b.y) / d * s; } } }
  kugelTick(S, dt); bombeTick(S, dt); for (const q of S.laut) q.t += dt; S.laut = S.laut.filter(q => q.t < 1);
  /* Fundstücke */
  D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; if (Math.hypot(q.x - h.x, q.y - h.y) < 24) { S.weg[i] = 1; if (q.art === 'mg') S.egon.mg = q.n; else if (q.art === 'magazin') h.vorrat += q.n; else h[q.art] = (h[q.art] || 0) + (q.n || 1); S.tipps.push(q.t); fx(S, 'fund', q.x, q.y); regie(S, 'fund_' + q.art); } });
  /* Leuchtkugeln: von beiden Seiten, bei Alarm öfter. Nie zwei auf einmal */
  if (D.leucht && !S.lichter.some(q => q.art === 'leucht')) S.lt -= dt; if (D.leucht && S.lt <= 0) { const L = D.leucht, kampf = S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'), [a, b] = kampf ? L.alarm : L.takt; S.lt = a + zuf(S) * (b - a); const d = zuf(S) < h.y / S.karte.h ? 'b' : 'd', y0 = L[d]; leucht(S, klemm(h.x + zuf2(S) * 260, 40, S.karte.w - 40), y0, klemm(h.x + zuf2(S) * 190, 30, S.karte.w - 30), h.y + (d === 'b' ? 1 : -1) * (30 + zuf(S) * 150), 6.5 + zuf(S) * 2.5, d); }
  /* Das schwere MG im englischen Graben: Wer im Licht der Leuchtkugel steht, ist sein Ziel */
  if (D.mg) { const M = D.mg, z = S.karte.z(h.x, h.y), an = leuchtet(S) && !h.tot && h.hoch > 12 && (h.licht || 0) > .3 && S.karte.frei(M.x, M.oben ? 2 : S.karte.h - 2, z + M.z, h.x, h.y, z + h.hoch * .85); S.mgT = klemm(S.mgT + (an ? dt : -dt * .7), 0, 1.4); if (S.mgT > 1.1 && !S.mgS) { S.mgS = 16; S.mgN = 0; S.mgW = S.mgL > S.t - 14 ? 0 : (zuf(S) < .5 ? -1 : 1) * .085; S.mgL = S.t; regie(S, 'mg'); } // die erste Garbe geht vorbei
    if (S.mgS) { S.mgN -= dt; if (S.mgN <= 0) { S.mgN = .1; S.mgS--; const x = M.x, y = M.oben ? -120 : S.karte.h + 120, a = Math.atan2(h.y - y, h.x - x) + (S.mgW || 0) + zuf2(S) * .05, d = Math.hypot(h.x - x, h.y - y), r = Math.max(0, d - 330), X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; S.kugeln.push({ x: X, y: Y, z: z + 22 + zuf2(S) * 5, a, vz: -V0 * .012, rest: 900, von: 'mg', seite: 'b', w: 2, nah: [] }); fx(S, 'mgfern', x, y); } } }
  /* Störfeuer */
  if (S.stoer) { S.stoer -= dt; if (S.stoer <= 0) { const [a, b] = D.stoer.takt; S.stoer = a + zuf(S) * (b - a); const w = zuf(S) * 6.28, r = 95 + zuf(S) * 150; tu(S, `granate ${Math.round(klemm(h.x + Math.cos(w) * r, 40, S.karte.w - 40))} ${Math.round(klemm(h.y - 60 + Math.sin(w) * r, D.stoer.y0, D.stoer.y1))}`); } }
  for (const q of D.ablauf) if ((S.war[q.id] === undefined || q.oft && S.t - S.war[q.id] > q.oft) && q.wann.every(c => wahrheit(S, c))) { S.war[q.id] = S.t; for (const a of q.tu) tu(S, a); if (S.aus || S.szene) return; }
}
/* ===== ZU FUSS: Bild des Geländes =====
   Der Boden ist eine lavierte Zeichnung, die im Bild beleuchtet wird: Mond (vorgerechnet), Leuchtkugeln und Mündungsfeuer (je Bildpunkt, mit Schatten aus dem
   Höhenfeld). Vier Kacheln gehen an die Grafikkarte: Höhe und Neigung, Mondlicht und Verdeckung, die Tuschezeichnung der Dinge (Draht, Stümpfe, Bretter, Wrack)
   und was der Held gerade überblickt. Ohne WebGL bleibt ein einfacheres Bild mit Mondlicht und einem hellen Kreis unter der Leuchtkugel. */
const W2 = K2.werk, ZB = 1.5; // Bildpunkte je Spielpunkt in der Tuscheebene
const MOND = [.86, -.5, .42]; // Richtung zum Mond: tief im Osten
const FRAG = `precision highp float;varying vec2 uv;uniform vec2 K,S,N,G;uniform sampler2D tH,tB,tS,tV,tK;uniform vec4 L[4];uniform float Lk[4];uniform vec3 H;uniform float mond,zeit;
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
 float a=p.x*.82+p.y*.57+k.g*9.,c=p.x*.5-p.y*.86+k.b*9.,w1=.5+.5*sin(a*1.55),w2=.5+.5*sin(c*1.7);float aus=(1.-eis)*(.55+.45*k2.r);
 t-=aus*.3*smoothstep(.42,.05,w1)*smoothstep(.62,.28,t)*(.25+t);t-=aus*.2*smoothstep(.42,.05,w2)*smoothstep(.34,.12,t)*(.3+t);
 float reif=smoothstep(.55,.8,k2.r*.6+b.b*.55)*(1.-eis);t+=reif*(l*.35+.05*b.r);t=mix(t,t*.8+.02,eis)+gl;t+=(k.b-.5)*.05;
 vec3 nacht=vec3(.052,.062,.078),mo=vec3(.60,.655,.69),le=vec3(.93,.885,.775);float ww=clamp(warm/max(l,.05),0.,1.);
 vec3 o=mix(nacht,mix(mo,le,ww),clamp(t,0.,1.));
 vec4 s=texture2D(tS,p/G);float cov=smoothstep(.22,.6,s.a);if(cov>0.){vec3 sc=s.rgb/max(s.a,.01);o=mix(o,sc*mix(mo*1.05,vec3(1.),ww)*clamp(.16+pow(l,.62)*1.02,0.,1.1),cov);}
 /* Was er nicht überblickt, liegt im Dunst */
 vec2 e=p-H.xy;float r=length(e),v=texture2D(tV,vec2(atan(e.y,e.x)/6.2832,clamp(r/H.z,0.004,.996))).r;v=mix(1.,v,smoothstep(20.,38.,r));
 vec3 blind=mix(vec3(.10,.112,.125),o*.52,.62);o=mix(blind,o,v);
 float ne=smoothstep(.5,.85,texture2D(tK,p/640.+vec2(zeit*.0042,zeit*.0011)).g*.75+texture2D(tK,p/300.-vec2(zeit*.003,0.)).g*.3);o=mix(o,mix(vec3(.23,.25,.27),vec3(.78,.75,.67),ww)*(.35+l*.65),ne*.24);
 vec2 vg=uv-.5;o*=1.-dot(vg,vg)*.5;gl_FragColor=vec4(o,1.);}`;
const VERT = 'attribute vec2 a;varying vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

class Gelaende {
  constructor(S) { this.neu(S); }
  neu(S) {
    const K = this.k = S.karte; this.D = S.D; this.masse = 1; this.stand = 0; this.nk = S.neu.length; this.ns = S.schnitte.length;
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
    this.u = {}; for (const n of ['K', 'S', 'N', 'G', 'H', 'mond', 'zeit', 'L', 'Lk', 'tH', 'tB', 'tS', 'tV', 'tK']) this.u[n] = gl.getUniformLocation(P, n); this.T = ['tH', 'tB', 'tS', 'tV', 'tK'].map((n, i) => { const t = gl.createTexture(); gl.uniform1i(this.u[n], i); return t; });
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
  radiere(x, y, r) {
    const k = this.x, R = wuerfler(x * 7 + y | 0); k.save(); k.globalCompositeOperation = 'destination-out'; k.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, q = r * (.86 + R() * .26); k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } k.fill(); k.restore(); if (!this.gl) return;
    const zb = this.zb, a = Math.max(0, Math.floor((x - r * 1.2) * zb)), b = Math.max(0, Math.floor((y - r * 1.2) * zb)), w = Math.min(this.t.width - a, Math.ceil(r * 2.4 * zb)), h = Math.min(this.t.height - b, Math.ceil(r * 2.4 * zb)); if (w < 1 || h < 1) return; const c = W2.leinwand(w, h); W2.stift(c).drawImage(this.t, a, b, w, h, 0, 0, w, h); const gl = this.gl; this.bind(2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, a, b, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }
  einschlag([x, y, r]) { this.radiere(x, y, r * .95); this.flicken(x, y, r * 2.3); }
  schnitt([x, y, r]) { this.radiere(x, y, r); }
  /* Was der Held überblickt: Strahlen über das Höhenfeld, 256 Richtungen, 64 Entfernungen */
  blick(S) {
    const K = this.k, h = S.held, V = this.V, z0 = K.z(h.x, h.y) + Math.max(h.hoch, h.zielt ? 0 : 13) + 1, R = this.R, s = R / 64;
    for (let a = 0; a < 256; a++) { const c = Math.cos(a / 256 * 6.2832), q = Math.sin(a / 256 * 6.2832); let m = -9; for (let i = 0; i < 64; i++) { const d = (i + .5) * s, z = K.z(h.x + c * d, h.y + q * d), v = (z + 13 - z0) / d; V[i * 256 + a] = d < 18 ? 255 : klemm((v - m) * d / 7 + .75, 0, 1) * 255; const f = (z - z0) / d; if (f > m && d > 9) m = f; } }
  }
  /* Zeichnet den Ausschnitt ab (kx, ky), w × h Spielpunkte, auf den Bildschirm */
  zeig(k, S, kx, ky, w, h, bw, bh) {
    this.blick(S); while (this.nk < S.neu.length) this.einschlag(S.neu[this.nk++]); while (this.ns < S.schnitte.length) this.schnitt(S.schnitte[this.ns++]);
    if (!this.gl || this.weg) return this.zeig2d(k, S, kx, ky, w, h, bw, bh);
    const gl = this.gl, c = this.c, m = Math.min(DPR, 1.5) * this.masse, W_ = Math.round(bw * m), H_ = Math.round(bh * m), u = this.u; if (c.width !== W_ || c.height !== H_) { c.width = W_; c.height = H_; } gl.viewport(0, 0, W_, H_);
    const mx_ = kx + w / 2, my_ = ky + h / 2, nah_ = S.D.ohne ? l => 1 + (Math.max(0, Math.hypot(l.x - mx_, (l.y - my_) * .7) - 130) / 90) ** 2 : () => 1; this.bind(3); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 64, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.V); const q = [...S.lichter].filter(l => l.k > .01).sort((a, b) => b.k * b.r / nah_(b) - a.k * a.r / nah_(a)).slice(0, 4), L = new Float32Array(16), Lk = new Float32Array(4); q.forEach((l, i) => { L.set([l.x, l.y, l.z, l.r * 1.12], i * 4); Lk[i] = l.k * (l.art === 'leucht' ? .8 : l.art === 'blitz' ? 1.05 : .95); });
    gl.uniform2f(u.K, kx, ky); gl.uniform2f(u.S, w, h); gl.uniform3f(u.H, S.held.x, S.held.y, this.R); gl.uniform1f(u.mond, .06 + (S.mond + (S.glimm || 0) * 2) * 1.1 + (S.D.ohne ? .07 : 0)); gl.uniform1f(u.zeit, S.t); gl.uniform4fv(u.L, L); gl.uniform1fv(u.Lk, Lk); gl.drawArrays(gl.TRIANGLES, 0, 3); k.drawImage(c, 0, 0, bw, bh);
  }
  /* Ohne WebGL: das Mondbild einmal vorgerechnet, dazu ein heller Kreis */
  ersatz(i0 = 0, j0 = 0, w = this.k.nx, h = this.k.ny) {
    const { k: K, H, B } = this; if (!this.e) { this.e = W2.leinwand(K.nx, K.ny); } else if (!i0 && !j0 && w === K.nx) { this.e.width = K.nx; this.e.height = K.ny; } const x = W2.stift(this.e, 1), I = x.createImageData(w, h), D = I.data, { korn } = W2.kacheln();
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = ((j + j0) * K.nx + i + i0) * 4, o = (j * w + i) * 4, l = (.2 + .75 * B[q] / 255) * (.5 + .5 * B[q + 1] / 255) + (korn[((j + j0) & 511) * 512 + ((i + i0) & 511)] - .5) * .1, e = H[q + 3] / 255; D[o] = 14 + 96 * l + 16 * e; D[o + 1] = 17 + 104 * l + 18 * e; D[o + 2] = 22 + 108 * l + 24 * e; D[o + 3] = 255; }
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
    for (let i = 0; i < K.w * K.h / 1500; i++) { const x = R() * K.w, y = R() * K.h, s = K.stoff(x, y); if (s === STOFF.eis || s === STOFF.diele || K.fest(x, y) || s === STOFF.kohle || s === STOFF.pflaster && R() < .85) continue; if (R() < .55) { const n = 2 + R() * 3 | 0; for (let j = 0; j < n; j++) { const a = -1.9 + R() * 1.1, l = 4 + R() * 6; strich(k, [[x + j * 1.6, y], [x + j * 1.6 + Math.cos(a) * l * .6, y + Math.sin(a) * l * .7], [x + j * 1.6 + Math.cos(a) * l * 1.3, y + Math.sin(a) * l]], 1.3, 'an', R() < .4 ? '#a39c89' : '#2a2824'); } } else { const r = 1 + R() * 1.8; flaeche(k, rund(x, y, r + .7, r, 6), '#211f1c'); flaeche(k, rund(x - .4, y - .5, r * .7, r * .6, 5), '#8a8475'); } }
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
  b: { mantel: '#776b4c', arm: '#85784f', hose: '#6a6148', kopf: '#6d6a50', helm: 1, haut: '#a98c6e', gurt: '#4a412c' },
};
/* o: { wer, l, gewehr, tot, t } */
function mensch(k, m, o) {
  const T = TRACHT[o.wer], l = o.l, INK = '#0f0e0d', c = h => TON(h, l), glied = (p, w, f) => { k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); p.forEach(q => k.lineTo(q[0], q[1])); k.lineWidth = w + 2.2; k.strokeStyle = INK; k.stroke(); k.lineWidth = w; k.strokeStyle = c(f); k.stroke(); }, oval = (x, y, a, b, f, r = 1.2) => { k.beginPath(); k.ellipse(x, y, a + r, b + r, 0, 0, 7); k.fillStyle = INK; k.fill(); k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fillStyle = c(f); k.fill(); };
  const f = Math.sin(m.schritt * Math.PI), ge = m.v > 5 ? 1 : 0, s = (1 + m.hoch / 24 * .1) * (T.klein ? .78 : 1); k.save(); k.translate(m.x, m.y); k.rotate(o.tot ? (m.fa ?? m.a) + .5 : m.a); k.scale(s, s);
  const waffe = (x, y, a) => { if (o.waffe === 'laterne') { oval(x + 2, y, 3.2, 3.2, '#8a6a3a', 1); k.beginPath(); k.arc(x + 2, y, 1.7, 0, 7); k.fillStyle = '#ffe9b0'; k.fill(); return; } if (o.waffe === 'knueppel') return; if (o.waffe === 'keule') { glied([[-3, 0], [8, 1.4]], 2.2, '#6e4f33'); oval(10, 1.8, 3, 2.7, '#55534c', 1); return; } k.save(); k.translate(x, y); k.rotate(a); if (o.waffe === 'lewis' || o.waffe === 'mg14') { glied([[-9, 0], [2, 0]], 3, '#5a4430'); glied([[2, 0], [23, 0]], o.waffe === 'lewis' ? 4.4 : 3.4, '#4c4e4d'); if (o.waffe === 'lewis') oval(3, 0, 5.4, 5.4, '#585a56', 1); else oval(3, 4, 3.4, 2.4, '#4a4c4a', 1); } else if (o.waffe === 'enfield') { glied([[-9, 0], [14, 0]], 2.4, '#6e4f33'); glied([[14, 0], [21, 0]], 1.2, '#55575a'); } else { glied([[0, 0], [7, 0]], 1.9, '#4a4c50'); } k.restore(); };
  if (o.tot || m.hoch < 10) { // liegend
    const z = o.tot ? .4 : 0, a = ge ? f * 5 : 0; glied([[-8, -3.4], [-17, -5.4 - z * 6 - a * .4], [-26 + a, -6 - z * 4]], 4.8, T.hose); glied([[-8, 3.4], [-17, 5.6 + z * 9 - a * .4], [-26 - a, 5 + z * 14]], 4.8, T.hose); if (T.verband) glied([[-13, 4.6], [-17, 5.6]], 5.4, '#d9d0bb'), oval(-15, 5.4, 1.7, 1.3, '#7e2a1f', 0);
    if (o.haelt) { glied([[4, -6], [12, -9], [20, -5]], 3.8, T.arm); glied([[4, 6], [12, 9], [20, 5]], 3.8, T.arm); } else if (!o.tot) { waffe(o.waffe === 'p08' || o.waffe === 'webley' ? 19 : 12, 2.5, 0); glied([[4, -6], [11, -8 + a * .3], [17 + a * .6, -4]], 3.8, T.arm); glied([[4, 6], [10, 8], [o.waffe ? 17 : 15 - a * .6, 3]], 3.8, T.arm); } else { glied([[4, -6], [9, -14], [4, -20]], 3.8, T.arm); glied([[4, 6], [14, 9], [21, 14]], 3.8, T.arm); }
    oval(-1.5, 0, 10.5, 7.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.5; k.beginPath(); k.moveTo(-6, -6); k.lineTo(4, 5); k.moveTo(-6, 6); k.lineTo(4, -5); k.stroke(); } if (T.kragen) oval(7, 0, 3.4, 5.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, 5, 0, o.t, ge); kopf(k, T, c, INK, o.tot ? 12.5 : 11, o.tot ? 2 : 0, l, o.tot);
  } else { // geduckt, stehend
    const kn = m.hoch < 18 && !ge, w = kn ? 5 : 4.4; if (kn) { glied([[-2, 4], [-11, 5], [-18, 4]], 4.8, T.hose); glied([[-1, -5], [6, -7]], 5, T.hose); } else for (const q of [-1, 1]) { glied([[-1, 3.6 * q], [f * q * 8 * ge, 4 * q]], 4.6, T.hose); oval(f * q * 9 * ge + 2.4, 4 * q, 3.6, 2.5, '#38312a'); }
    if (o.haende) { glied([[1, -8], [5, -15], [11, -17]], 4, T.arm); glied([[1, 8], [5, 15], [11, 17]], 4, T.arm); oval(12, -17, 2.2, 2.2, T.haut); oval(12, 17, 2.2, 2.2, T.haut); }
    else if (o.haelt) { glied([[1, -8], [10, -7], [18, -3]], 4, T.arm); glied([[1, 8], [10, 7], [18, 3]], 4, T.arm); }
    else if (o.wurf < .4) { glied([[1, 8], [-4 + o.wurf * 50, 12], [-8 + o.wurf * 70, 10]], 4, T.arm); glied([[1, -8], [8, -9], [13, -8]], 4, T.arm); }
    else if (o.zielt || o.waffe && o.waffe !== 'p08') { const lg = o.waffe === 'enfield' || o.waffe === 'lewis' || o.waffe === 'mg14'; if (lg) waffe(o.zielt ? 13 : 9, o.zielt ? 4 : 3, o.zielt ? 0 : -.55); else waffe(18, 4, 0); glied([[1, -8], [9, -6], lg ? o.zielt ? [18, 2] : [14, -1] : [16, 3]], 4, T.arm); glied([[0, 8], [6, 9], lg ? [6, 4] : [16, 4.4]], 4, T.arm); }
    else { waffe(11, 9, -.2); glied([[0, -8], [4 - f * 4 * ge, -11], [9 - f * 6 * ge, -9]], 4, T.arm); glied([[0, 8], [5 + f * 3 * ge, 11], [11 + f * 2 * ge, 9]], 4, T.arm); }
    oval(-1.5, 0, 7, w * 2.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.6; k.beginPath(); k.moveTo(-6, -5); k.lineTo(3, 3); k.moveTo(-6, 5); k.lineTo(3, -3); k.stroke(); oval(-7, 0, 2.6, 5, T.gurt, .9); } if (T.kragen) oval(1, 0, 4, 6.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, -1, 0, o.t, ge);
    if (T.binde) glied([[.4, -8.6], [3.6, -9.8]], 4.6, '#a3301f'); if (T.achsel) for (const q of [-1, 1]) { glied([[-1, 4.6 * q], [-.6, 8.4 * q]], 2.6, '#d6d2c0'); k.strokeStyle = c('#8d6f3a'); k.lineWidth = .8; k.beginPath(); k.moveTo(-1, 5 * q); k.lineTo(-.6, 8.4 * q); k.stroke(); }
    if (T.leier) { k.fillStyle = INK; k.fillRect(9, -14, 21, 28); k.fillStyle = c('#7a4b2c'); k.fillRect(10.5, -12.5, 18, 25); k.fillStyle = c('#c7a35c'); k.fillRect(12.5, -10, 3, 20); for (let i = -9; i < 10; i += 3.6) { k.fillStyle = c('#d8c79a'); k.fillRect(19, i, 6, 1.8); } const w = o.t * 5; glied([[8, 9], [16 + Math.cos(w) * 4, 17 + Math.sin(w) * 3]], 2, '#4c4a46'); }
    kopf(k, T, c, INK, 2.4, 0, l);
    /* rote Fahne: die Stange schräg nach vorn, das Tuch weht nach hinten */
    if (T.fahne) { glied([[2, 6], [26, -2]], 2, '#6b5236'); const w = q => Math.sin(o.t * 4 - q * 1.4) * 3; for (const [f, d] of [[INK, 1.6], [c('#a82f1e'), 0]]) { k.beginPath(); k.moveTo(27 + d, -3 - d); for (let q = 0; q < 6; q++) k.lineTo(26 - q * 9, -5 - d + w(q) - q); for (let q = 5; q >= 0; q--) k.lineTo(24 - q * 9, 14 + d + w(q + .5) - q); k.closePath(); k.fillStyle = f; k.fill(); } k.strokeStyle = 'rgba(20,8,6,.35)'; k.lineWidth = 1.4; for (const q of [1, 2.6, 4]) { k.beginPath(); k.moveTo(26 - q * 9, -4 + w(q)); k.lineTo(24 - q * 9, 12 + w(q + .5)); k.stroke(); } }
  }
  k.restore();
}
function schal(k, c, ink, x, y, t, ge) { const w = Math.sin(t * 5) * (ge ? 2.4 : .7), p = [[x + 3, y + 4.6], [x - 3, y + 6], [x - 10, y + 7 + w], [x - 17, y + 5 + w * 1.7]]; for (const [b, f] of [[5.2, ink], [3.2, c]]) { k.strokeStyle = f; k.lineWidth = b; k.beginPath(); p.forEach(q => k.lineTo(...q)); k.stroke(); } k.beginPath(); k.ellipse(x + 2.4, y, 4, 6.2, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 2.4, y, 2.9, 5.1, 0, 0, 7); k.fillStyle = c; k.fill(); }
function kopf(k, T, c, ink, x, y, l, ab) {
  const kreis = (a, b, r, f) => { k.beginPath(); k.ellipse(a, b, r, r, 0, 0, 7); k.fillStyle = f; k.fill(); };
  if (T.helm && !ab) { kreis(x, y, 9.1, ink); kreis(x, y, 7.9, c(T.kopf)); k.beginPath(); k.arc(x, y, 6.6, 2.4, 4.8); k.strokeStyle = c('#a7a27c'); k.lineWidth = 1.2; k.stroke(); kreis(x + .6, y + .5, 4.9, ink); kreis(x + .2, y, 4.5, c('#7c785b')); kreis(x - 1.2, y - 1.4, 1.6, c('#b0ab86')); return; }
  if (T.muetze && !ab) { kreis(x, y, 7.2, ink); kreis(x + 2.6, y, 5.2, ink); kreis(x + 3, y, 3.9, c(T.haut)); kreis(x - .5, y, 6, c(T.kopf)); k.beginPath(); k.ellipse(x + 4, y, 2.4, 4.6, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 3.7, y, 1.7, 3.8, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); kreis(x - 1, y, 1, ink); return; }
  if (T.bobby && !ab) { kreis(x, y, 8, ink); kreis(x, y, 6.8, c(T.kopf)); kreis(x - .4, y - .4, 4.4, ink); kreis(x - .8, y - .8, 3.8, c('#3b4759')); kreis(x - 1.2, y - 1.2, 1.3, c('#b9b7a8')); return; }
  kreis(x, y, 6.2, ink); kreis(x + 1.2, y, 4.6, c(T.haut)); k.beginPath(); k.ellipse(x - .5, y, 4.8, 5, 0, 0, 7); k.fillStyle = c(T.helm ? '#4a3a2a' : T.kopf); k.fill(); if (T.haube) { k.strokeStyle = ink; k.lineWidth = 1; k.beginPath(); k.moveTo(x - 5, y); k.lineTo(x + 3, y); k.stroke(); for (const q of [-2.3, 2.3]) { kreis(x + 2.6, y + q, 2, ink); kreis(x + 2.6, y + q, 1.25, c('#c9c6b4')); } }
  if (T.helm) { kreis(x + 15, y - 9, 8.6, ink); kreis(x + 15, y - 9, 7.4, c(T.kopf)); kreis(x + 15, y - 9, 4.4, c('#4c4936')); }
}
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
  schritt: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { v: klemm(f.v / 130, .2, 1.1), rj: .16, weit: 330, ...(f.s === STOFF.kohle && { r: 1.35 }) }),
  stein: (S, f) => klang(S, 'k2_stein', f.x, f.y, { weit: 700, rj: .1 }), windean: (S, f) => klang(S, 'k2_tuten', f.x, f.y, { r: 2.4, v: .35, weit: 1100 }), windeaus: () => { }, lage: S => snd('k2_heult', { far: .4, v: .5, r: .8 }), lageaus: () => { }, lagefern: S => { snd('k2_heult', { far: .3, v: .35, rj: .25, r: .7 }); snd('boomL', { far: .75, v: .5, rj: .2, dl: .25 }); }, gefasst: () => snd('k2_kriech', { v: 1.3, r: .7 }), tuten: (S, f) => klang(S, 'k2_tuten', f.x, f.y, { weit: 3200, immer: 1 }), kriech: (S, f) => f.wer === 'held' && klang(S, 'k2_kriech', f.x, f.y, { v: .6, rj: .2 }), eis: (S, f) => klang(S, 'k2_eis', f.x, f.y, { rj: .2, v: .8 }), draht: (S, f) => klang(S, 'k2_draht', f.x, f.y, { rj: .1 }), schnitt: (S, f) => klang(S, 'k2_schnitt', f.x, f.y),
  schuss: (S, f) => { if (f.ton === 'gewehr') { klang(S, 'k2_gewehr', f.x, f.y, { weit: 1500, rj: .08, laut: 1 }); klang(S, 'k2_repetier', f.x, f.y, { dl: .5, weit: 420 }); } else klang(S, f.ton === 'pistole' ? 'k2_pistole' : 'k2_mg', f.x, f.y, { weit: 1500, rj: .06, laut: 1, r: f.w === 'lewis' ? .92 : f.w === 'webley' ? .8 : 1 }); },
  mgfern: S => snd('k2_mg', { far: .55, v: .7, rj: .05, r: .82 }), zisch: (S, f) => f.wer === 'held' && snd('whiz', { v: .8, rj: .2 }), knall: (S, f) => { klang(S, f.gross ? 'boomL' : 'boomM', f.x, f.y, { weit: 1900, laut: 1, immer: 1, rj: .1 }); klang(S, 'crunch', f.x, f.y, { weit: 500, v: .5 }); }, heult: (S, f) => klang(S, 'k2_heult', f.x, f.y, { weit: 1200, v: .9, rj: .1 }),
  abschuss: (S, f) => snd('k2_leucht', { far: .35, r: .95 }), leucht: () => { }, wurf: (S, f) => klang(S, 'k2_wurf', f.x, f.y, { weit: 420 }), aufschlag: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .7, weit: 320 }), laden: S => snd('k2_repetier', { v: 1.2, r: 1.25 }), geladen: S => snd('klack', { v: .7, r: 1.3 }), leer: () => snd('klack', { v: .8, r: 1.7 }), kleid: () => snd('k2_kriech', { v: .9, r: 1.2 }), fund: () => snd('tok', { v: .8 }), verband: () => snd('k2_kriech', { v: 1.2, r: .8 }),
  wund: () => { snd('hitP', { v: .5 }); snd('crunch', { v: .4 }); }, treffer: (S, f) => klang(S, 'crunch', f.x, f.y, { v: .4, r: 1.3, weit: 600 }), faellt: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .5, v: 1.2 }), dreck: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .62, v: .7, weit: 300 }), splitter: (S, f) => klang(S, 'k2_schnitt', f.x, f.y, { r: .7, v: .5, weit: 420 }), alarm: (S, f) => { if (S.D.ohne) klang(S, 'k2_trill', f.x, f.y, { weit: 1200, v: .9 }); },
};
/* Dauerton im Hafen: die Kohlenwinde, je nach Entfernung */
function hafenton(S) { let v = 0; const q = { bahn: 0, leier: 0 }; (S.wi || []).forEach((w, i) => { const [x, y, r, , , art] = S.D.winden[i]; if (art in q) q[art] = Math.max(q[art], w.an ? klemm(1.15 - Math.hypot(x - S.held.x, y - S.held.y) / (r * 1.5), 0, 1) : 0); else if (w.an) { v = Math.max(v, klemm(1.1 - Math.hypot(x - S.held.x, y - S.held.y) / 1100, 0, 1)); } }); lp('b_winde', 'k2_winde', { v: A.pause ? 0 : v * .7, lp: 900 + v * 2600 }); if (S.wi?.some((_, i) => S.D.winden[i][5] in q)) for (const k in q) lp('b_' + k, 'k2_' + k, { v: A.pause ? 0 : q[k] * .75, lp: 700 + q[k] * 4200 }); }
/* ===== ZU FUSS: Schirm =====
   Kamera, Zeichnen, Anzeigen und Steuerung. Linker Daumen geht (Ausschlag ist das Tempo), rechter Daumen zielt, Loslassen schießt.
   Knöpfe unten am Bildrand. Am Rechner: WASD oder Pfeile, Umschalt läuft, Maus zielt, Loslassen schießt, Leertaste legt sich hin, E Egon, F Feuerschutz, G Handgranate, V Verband.
   A ist der laufende Einsatz: { S Zustand, D Daten, fertig(S, wie), szene(name, was bisher geschah, weiter) }. */
let A = null; const ZOOM = 1.32, INK_ = '#14110e', BLASS = '#ece4cf';
const oben = () => SAT - XT, unten = () => H + XB - SAB;
function starte(D, { szene, fertig, saat, touch = true }) {
  toene(); const S = neuerEinsatz(D, saat ?? (Math.random() * 1e9 | 0)); A = { D, S, szene, fertig, teile: [], spuren: [], blasen: new Map(), E: { sx: 0, sy: 0 }, k: { x: S.held.x, y: S.held.y - 60 }, finger: {}, tipp: null, tippT: 0, pause: 0, zoom: ZOOM, blende: 1, bebt: 0, ms: 16, n: 0, stand: null, maus: null, touch }; A.boden = A0 ? (A0.neu(S), A0) : A0 = new Gelaende(S); A.stand = sichere(S); return A;
}
let A0 = null; // Das Gelände bleibt zwischen zwei Versuchen liegen
function zurueckZu(txt) { const S = lade(A.D, txt); A.S = S; A.teile = []; A.spuren = []; A.blasen.clear(); A.finger = {}; A.pause = 0; A.ende = 0; A.blende = 1; A.k = { x: S.held.x, y: S.held.y - 60 }; A.boden.neu(S); A.E = { sx: 0, sy: 0 }; A.szeneAn = 0; A.n = 0; }
function schluss(wie) { for (const k of ['b_wind', A.D.tarn ? 'b_winde' : 'b_front', ...(A.D.zugbahn ? ['b_bahn', 'b_leier'] : [])]) lpOff(k, 1); const a = A; a.pause = a.ende = 0; a.fertig(a.S, wie); }
const vonVorn = () => { const S = neuerEinsatz(A.D, Math.random() * 1e9 | 0); A.stand = sichere(S); zurueckZu(A.stand); };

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
const KANTEN = ['runter', 'egon', 'feuer', 'verband', 'schuss', 'wurf', 'arbeit'];
function eingabe() {
  const E = A.E, F = A.finger, k = typeof K === 'object' ? K : {}, t = (...c) => c.some(q => k[q]); let x = (t('KeyD', 'ArrowRight') ? 1 : 0) - (t('KeyA', 'ArrowLeft') ? 1 : 0), y = (t('KeyS', 'ArrowDown') ? 1 : 0) - (t('KeyW', 'ArrowUp') ? 1 : 0);
  if (x || y) { const l = Math.hypot(x, y), v = t('ShiftLeft', 'ShiftRight') ? 1 : .8; E.sx = x / l * v; E.sy = y / l * v; } else if (F.geh) { const dx = F.geh.x - F.geh.x0, dy = F.geh.y - F.geh.y0, l = Math.hypot(dx, dy), v = klemm((l - 6) / 44, 0, 1); if (l > 62) { F.geh.x0 = F.geh.x - dx / l * 62; F.geh.y0 = F.geh.y - dy / l * 62; } E.sx = l ? dx / l * v : 0; E.sy = l ? dy / l * v : 0; } else E.sx = E.sy = 0;
  const z = F.ziel; E.zielt = 0; if (z) { if (z.maus) { const [wx, wy] = welt(z.x, z.y); E.zielt = 1; E.za = Math.atan2(wy - A.S.held.y, wx - A.S.held.x); E.zd = Math.hypot(wy - A.S.held.y, wx - A.S.held.x); } else { const dx = z.x - z.x0, dy = z.y - z.y0; if (Math.hypot(dx, dy) > 16) { E.zielt = 1; E.za = Math.atan2(dy, dx); E.zd = (Math.hypot(dx, dy) - 16) * 2.7 + 50; } } } return E;
}
const welt = (x, y) => [A.k.x + (x - 240) / A.zoom, A.k.y + (y - 400) / A.zoom], schirm = (x, y) => [(x - A.k.x) * A.zoom + 240, (y - A.k.y) * A.zoom + 400];

/* ----- Zeichnen ----- */
function bild(S, dt) {
  const h = S.held, K = S.karte, w = 480 / A.zoom, o = (400 + XT) / A.zoom, hh = VH() / A.zoom; let zx = h.x, zy = h.y - 62; if (h.zielt) { zx += Math.cos(h.a) * 74; zy += Math.sin(h.a) * 74 + 30; } A.zoom = misch(A.zoom, h.zielt ? ZOOM * .94 : h.lage === 'liegt' ? ZOOM * 1.05 : ZOOM, Math.min(1, dt * 3));
  A.k.x += (klemm(zx, w / 2, K.w - w / 2) - A.k.x) * Math.min(1, dt * 4.5); A.k.y += (klemm(zy, o - 30, K.h - (hh - o) + 90) - A.k.y) * Math.min(1, dt * 4.5); A.bebt = Math.max(0, A.bebt - dt * 2.2); const bx = Math.sin(A.uhr * 71) * A.bebt * 7, by = Math.cos(A.uhr * 83) * A.bebt * 7, x0 = A.k.x - w / 2 + bx, y0 = A.k.y - o + by;
  g.save(); g.translate(0, -XT); A.boden.zeig(g, S, x0, y0, w, hh, W, VH()); g.restore();
  g.save(); g.translate(240, 400); g.scale(A.zoom, A.zoom); g.translate(-A.k.x - bx, -A.k.y - by); const da_ = (x, y, r = 60) => x > x0 - r && x < x0 + w + r && y > y0 - r && y < y0 + hh + r;
  spuren(S); dinge(S); for (const q of S.laut) if (!q.eigen || q.r > 60) ring(S, q);
  for (const m of S.leute) if (m.tot && da_(m.x, m.y) && (m.ki || m === h)) figur(S, m); if (S.egon.da && !S.egon.fort) figur(S, S.egon); if (S.mit && !S.mit.fort) figur(S, S.mit); for (const m of S.leute) if (m.ki && da(m) && m.sicht > .02 && da_(m.x, m.y)) figur(S, m); if (!h.tot) figur(S, h);
  if (S.D.zugbahn) hochbahn(S); zielkegel(S); geschosse(S, dt); teilchen(S, dt); leuchten(S); g.restore(); koepfe(S); rufe(S);
}
/* Die Hochbahn: drei gelbe Wagen mit hellen Fenstern fahren über den Viadukt, solange man sie hört */
function hochbahn(S) {
  const w = S.wi.find((_, i) => S.D.winden[i][5] === 'bahn'), D = S.D.winden.find(q => q[5] === 'bahn'), { y, x0, x1 } = S.D.zugbahn; if (!w?.an) return; const u = 1 - w.t / D[4], x = x0 + (x1 - x0) * u;
  g.save(); g.globalCompositeOperation = 'lighter'; const l = g.createLinearGradient(0, y - 90, 0, y - 20); l.addColorStop(0, 'rgba(255,206,120,0)'); l.addColorStop(1, 'rgba(255,206,120,.2)'); g.fillStyle = l; g.fillRect(x - 330, y - 90, 330, 70); g.restore();
  for (let i = 0; i < 3; i++) { const a = x - 112 - i * 114; g.fillStyle = '#0f0e0d'; g.fillRect(a - 2, y - 24, 110, 48); g.fillStyle = i === 1 ? '#7d3527' : '#a98436'; g.fillRect(a, y - 22, 106, 44); g.fillStyle = '#4c4a43'; g.fillRect(a + 3, y - 15, 100, 30); g.fillStyle = 'rgba(15,14,13,.7)'; for (let q = 0; q < 4; q++) g.fillRect(a + 14 + q * 25, y - 5, 10, 10); g.fillStyle = '#ffdf98'; for (let q = 0; q < 8; q++) { g.fillRect(a + 5 + q * 12.4, y - 22, 8.6, 4); g.fillRect(a + 5 + q * 12.4, y + 18, 8.6, 4); } }
}
function figur(S, m) {
  if (m.last) zeltbahn(S, m);
  const l = klemm((m.tot ? m.licht = misch(m.licht ?? .2, hell(S, m.x, m.y, 8 + boden(S, m)), .1) : m.licht ?? .2) * 1.15 + .08, 0, 1); g.globalAlpha = m.ki && !m.tot ? m.sicht : 1; if (!m.tot) schatten(g, S, m);
  mensch(g, m, { wer: m.tracht || (m.ki ? 'b' : m.id), l, t: S.t, tot: m.tot, waffe: m.ki ? m.waffe : S.D.ohne ? 0 : m.id === 'held' ? m.zieht ? 0 : 'p08' : m.feuert ? 'mg14' : 0, zielt: S.D.ohne ? 0 : m.ki ? m.zustand === 'kampf' : !!m.zielt, haende: m.zustand === 'haende', haelt: m.zieht || m.last || m === S.held && S.tut, wurf: m.wurf ? S.t - m.wurf : 9 }); g.globalAlpha = 1;
  if (m === S.held && m.zieht) { const e = S.egon, a = Math.atan2(e.y - m.y, e.x - m.x); g.strokeStyle = '#0f0e0d'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(m.x + Math.cos(a) * 14, m.y + Math.sin(a) * 14); g.lineTo(e.x - Math.cos(a) * 8, e.y - Math.sin(a) * 8); g.stroke(); }
}
/* Was jemand hinter sich herzieht, liegt unter einer Zeltbahn */
function zeltbahn(S, m) {
  const p = m.bahn ??= [m.x - Math.cos(m.a) * 44, m.y - Math.sin(m.a) * 44], a = Math.atan2(m.y - p[1], m.x - p[0]), d = Math.hypot(m.x - p[0], m.y - p[1]); if (d > 44) { p[0] = m.x - Math.cos(a) * 44; p[1] = m.y - Math.sin(a) * 44; }
  const l = klemm(hell(S, p[0], p[1], boden(S, { x: p[0], y: p[1] }) + 8) * 1.15 + .08, 0, 1); g.save(); g.translate(p[0], p[1]); g.rotate(a); for (const [q, f] of [[1.09, '#0f0e0d'], [1, TON('#6f684f', l)]]) { g.fillStyle = f; g.beginPath(); for (const [x, y] of [[25, -3], [20, -10], [-6, -11], [-30, -8], [-33, 0], [-29, 8], [-4, 11], [20, 10], [25, 3]]) g.lineTo(x * q, y * q); g.closePath(); g.fill(); }
  g.strokeStyle = TON('#4a4536', l); g.lineWidth = 1.3; for (const [x, y, u, v] of [[16, -6, -20, -4], [14, 5, -22, 5], [4, -10, 0, 10], [-14, -9, -17, 8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); } g.strokeStyle = '#0f0e0d'; g.lineWidth = 2; g.beginPath(); g.moveTo(24, 0); g.lineTo(38, 0); g.stroke(); g.restore();
}
function spuren(S) { g.fillStyle = 'rgba(12,13,15,.4)'; for (const p of A.spuren) { g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.fillRect(-2.6, -1.3, 5.2, 2.6); g.restore(); } }
function dinge(S) {
  S.D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; const d = Math.hypot(q.x - S.held.x, q.y - S.held.y); if (d > 230) return; const l = klemm(hell(S, q.x, q.y, 20) + .4, 0, 1), c = h => TON(h, l), P = .5 + .5 * Math.sin(S.t * 3); g.save(); g.translate(q.x, q.y); g.strokeStyle = `rgba(236,228,207,${.2 + P * .4})`; g.lineWidth = 1.2; g.setLineDash([3, 4]); g.beginPath(); g.arc(0, 0, 14 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); g.rotate(i * 1.3); const kasten = (a, b, w, h, f) => { g.fillStyle = '#0f0e0d'; g.fillRect(a - 1.2, b - 1.2, w + 2.4, h + 2.4); g.fillStyle = c(f); g.fillRect(a, b, w, h); };
    if (q.art === 'kohle') { for (const [x, y, w] of [[-7, -2, .3], [3, 5, 1.2], [7, -5, -.6]]) { g.save(); g.translate(x, y); g.rotate(w); kasten(-3, -4.4, 6, 8.8, '#8f897b'); g.fillStyle = c('#5a554b'); g.fillRect(-3, -1.4, 6, 1.2); g.restore(); } } else if (q.art === 'verband') { kasten(-6, -4, 12, 8, '#d9d0bb'); g.fillStyle = c('#8f2c1c'); g.fillRect(-1, -3, 2, 6); g.fillRect(-3, -1, 6, 2); } else if (q.art === 'schere') { kasten(-9, -1, 12, 2, '#6a6a66'); kasten(1, -4, 9, 2.4, '#8a5c3a'); kasten(1, 2, 9, 2.4, '#8a5c3a'); } else if (q.art === 'magazin') { kasten(-3, -7, 5, 13, '#77736a'); kasten(-3, 5, 7, 2, '#77736a'); } else if (q.art === 'granaten') { for (const o of [-4, 5]) { g.beginPath(); g.ellipse(o, 0, 4.6, 5.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(o, 0, 3.4, 4.6, 0, 0, 7); g.fillStyle = c('#5b5a4c'); g.fill(); } } else { kasten(-15, -1.4, 28, 2.8, '#4c4e4d'); kasten(-20, -2.2, 8, 4.4, '#6e4f33'); kasten(-4, 1, 6, 5, '#4a4c4a'); } g.restore(); });
  if (S.D.arbeit) arbeitsring(S);
  for (const b of S.bomben) if (b.art === 'kohle') { const z = b.z - S.karte.z(b.x, b.y), s = 3 + z / 26; g.fillStyle = 'rgba(8,9,12,.4)'; g.beginPath(); g.arc(b.x + z * .4, b.y + z * .25, 3, 0, 7); g.fill(); g.fillStyle = '#0d0c0b'; g.beginPath(); g.arc(b.x, b.y - z * .3, s + 1, 0, 7); g.fill(); g.fillStyle = '#4b4742'; g.beginPath(); g.arc(b.x - .6, b.y - z * .3 - .8, s * .6, 0, 7); g.fill(); } else if (b.art === 'mills') { const z = b.z - S.karte.z(b.x, b.y), s = 1 + z / 60; g.fillStyle = 'rgba(8,9,12,.4)'; g.beginPath(); g.ellipse(b.x + z * .5, b.y + z * .3, 4, 3, 0, 0, 7); g.fill(); g.save(); g.translate(b.x, b.y); g.rotate(b.dreh); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 4.6, 3.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(-.4, -.4, 3.2, 2.5, 0, 0, 7); g.fillStyle = '#77745f'; g.fill(); g.restore(); if (b.liegt || b.von !== 'held') { const r = 1 - b.t / b.lunte; g.strokeStyle = `rgba(190,74,48,${.55 + .4 * Math.sin(b.t * 18)})`; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, 12, -1.57, -1.57 + 6.283 * r); g.stroke(); g.lineWidth = 1; g.globalAlpha = .4; g.beginPath(); g.arc(b.x, b.y, REICH.mills * .9, 0, 7); g.stroke(); g.globalAlpha = 1; } } else { const u = b.t / b.lunte; g.strokeStyle = `rgba(16,15,14,${.15 + u * .5})`; g.lineWidth = 3; g.setLineDash([7, 6]); g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); g.setLineDash([]); g.strokeStyle = `rgba(200,90,60,${u * .6})`; g.lineWidth = 1.4; g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); }
}
/* Wo es etwas zu tun gibt: ein Ring, der sich beim Arbeiten schließt */
function arbeitsring(S) {
  /* Die Nummer auf dem Seitenruder, danach das Loch im Tuch */
  if (S.D.wrack?.typ === 'nieuport') { const { x, y, a } = S.D.wrack, l = klemm(hell(S, 379, 591, 14) + .22, 0, 1); g.save(); g.translate(379, 591); g.rotate(a + .35 + 1.57); if (S.w.nummer || S.w.nummer_verzicht) { g.fillStyle = '#0d0c0b'; g.beginPath(); for (const p of [[-11, -5], [2, -6.4], [11, -4.4], [10, 5], [-1, 6], [-11, 4.4]]) g.lineTo(...p); g.fill(); } else { g.strokeStyle = TON('#26231f', l * .6); g.lineWidth = 1.5; const z = (...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke(); }; z([-10, -4], [-10, 4], [-7, 3.4], [-6.6, 1], [-10, 0], [-7, -1], [-7.2, -3.4], [-10, -4]); z([-3, -3], [-2, -4], [-2, 4]); z([5, -4], [1.4, -4], [1.4, -.6], [4.4, -.4], [4.6, 3], [1.2, 4]); z([11, -4], [8, -1], [8, 3.4], [11, 3.4], [11, .4], [8, .4]); } g.restore(); }
  const h = S.held, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3); for (const a of S.D.arbeit) { if (S.getan[a.id] || a.wenn && !wahrheit(S, a.wenn) || Math.hypot(a.x - h.x, a.y - h.y) > 240) continue; const u = (S.werk[a.id] || 0) / a.dauer; g.strokeStyle = `rgba(236,228,207,${a === q ? .55 + P * .4 : .2 + P * .25})`; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.beginPath(); g.arc(a.x, a.y, 16 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(a.x, a.y, 21, -1.57, -1.57 + 6.283 * u); g.stroke(); } }
}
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
    if (f.art === 'schritt' || f.art === 'kriech') { const m = S.leute.find(q => q.id === f.wer); if (m && (m.sicht === undefined || m.sicht > .3)) { const q = f.art === 'kriech' ? 0 : m.letzt % 2 ? 4 : -4; A.spuren.push([f.x - Math.sin(m.a) * q, f.y + Math.cos(m.a) * q, m.a]); if (A.spuren.length > 260) A.spuren.shift(); } }
    else if (f.art === 'schuss') { T.push({ a: 'feuer', x: f.x, y: f.y, w: f.a, t: 0, d: .07, g: f.w === 'p08' || f.w === 'webley' ? .8 : 1.15 }); auf(3, () => ({ a: 'rauch', x: f.x, y: f.y, vx: Math.cos(f.a) * 26 + (R() - .5) * 14, vy: Math.sin(f.a) * 26 + (R() - .5) * 14, r: 3, w: 12, t: 0, d: .8 + R() * .5, l })); if (f.wer === 'held') A.bebt = Math.max(A.bebt, .22); }
    else if (f.art === 'dreck' || f.art === 'splitter') auf(6, () => { const a = f.a + Math.PI + (R() - .5) * 1.7, v = 30 + R() * 90; return { a: 'korn', x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + R() * 1.6, t: 0, d: .3 + R() * .3, l, h: f.art === 'splitter' }; });
    else if (f.art === 'knall') { const s = f.gross ? 1.35 : 1; T.push({ a: 'blitz', x: f.x, y: f.y, t: 0, d: .16, g: s }); auf(34 * s | 0, () => { const a = R() * 6.283, v = (50 + R() * 230) * s; return { a: 'korn', x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1.4 + R() * 3.4, t: 0, d: .5 + R() * .6, l: .4 }; }); auf(12, () => { const a = R() * 6.283, v = 16 + R() * 40; return { a: 'rauch', x: f.x + Math.cos(a) * 12, y: f.y + Math.sin(a) * 12, vx: Math.cos(a) * v + 8, vy: Math.sin(a) * v, r: 12 * s, w: 24, t: 0, d: 1.6 + R() * 1.6, l: .35, dunkel: 1 }; }); A.bebt = Math.max(A.bebt, klemm(1.25 - d / 420, .15, 1)); }
    else if (f.art === 'wund') { A.wund = f.x === S.held.x ? 1 : A.wund; auf(4, () => ({ a: 'korn', x: f.x, y: f.y, vx: (R() - .5) * 50, vy: (R() - .5) * 50, r: 1.2, t: 0, d: .35, l: .3, rot: 1 })); } }
  S.fx.length = 0; if (A.S.t - (A.atem || 0) > 1.7) { A.atem = A.S.t; for (const m of S.leute) if (da(m) && (!m.ki || m.sicht > .5)) A.teile.push({ a: 'rauch', x: m.x + Math.cos(m.a) * 12, y: m.y + Math.sin(m.a) * 12, vx: Math.cos(m.a) * 9 + 3, vy: Math.sin(m.a) * 9, r: 2, w: 6, t: 0, d: 1.1, l: (m.licht || .2) + .15, z: .5 }); }
}
function teilchen(S, dt) {
  A.teile = A.teile.filter(p => (p.t += dt) < p.d); for (const p of A.teile) { const u = p.t / p.d; if (p.vx !== undefined) { p.x += p.vx * dt; p.y += p.vy * dt; const f = Math.exp(-dt * (p.a === 'korn' ? 3.4 : 1.4)); p.vx *= f; p.vy *= f; }
    if (p.a === 'rauch') { const v = 60 + 150 * klemm(p.l, 0, 1), q = p.dunkel ? v * .55 : v; g.fillStyle = `rgba(${q | 0},${q * .98 | 0},${q * .93 | 0},${(1 - u) * (p.z || .32)})`; g.beginPath(); g.arc(p.x, p.y, p.r + p.w * Math.sqrt(u), 0, 7); g.fill(); }
    else if (p.a === 'korn') { g.fillStyle = p.rot ? '#6e231a' : p.h ? '#a08c6c' : u < .25 && p.l > .35 ? '#6b6457' : '#191715'; const s = p.r * (1 - u * .5); g.fillRect(p.x - s, p.y - s, s * 2, s * 2); }
    else if (p.a === 'feuer') { g.save(); g.translate(p.x, p.y); g.rotate(p.w); g.scale(p.g, p.g); for (const [f, s] of [['rgba(214,140,70,.8)', 1.25], ['#fdf3d6', .8]]) { g.fillStyle = f; g.beginPath(); for (const [x, y] of [[-3, -3], [9, -5], [7, -2], [22, 0], [7, 2], [9, 5], [-3, 3]]) g.lineTo(x * s, y * s); g.fill(); } g.restore(); }
    else if (p.a === 'blitz') { const r = (34 + 60 * u) * p.g; const q = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); q.addColorStop(0, `rgba(255,246,218,${1 - u})`); q.addColorStop(.45, `rgba(224,160,88,${.8 * (1 - u)})`); q.addColorStop(1, 'rgba(120,60,30,0)'); g.fillStyle = q; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); } }
}
function leuchten(S) { if (S.D.tarn) for (const l of S.lichter) if ((l.art === 'lampe' || l.art === 'laterne') && l.k > .02) { const m = l.wer !== undefined && S.leute.find(q => q.id === l.wer); if (m && m.sicht < .1 && !S.karte.frei(S.held.x, S.held.y, S.karte.z(S.held.x, S.held.y) + 26, l.x, l.y, l.z)) continue; const r = (l.art === 'laterne' ? 26 : 34) * (.7 + .5 * l.k), q = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, r); q.addColorStop(0, `rgba(255,226,160,${.9 * Math.min(1, l.k + .3)})`); q.addColorStop(.18, 'rgba(240,186,110,.5)'); q.addColorStop(1, 'rgba(220,150,80,0)'); g.fillStyle = q; g.beginPath(); g.arc(l.x, l.y, r, 0, 7); g.fill(); g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(l.x, l.y, 2.4, 0, 7); g.fill(); }
  for (const l of S.lichter) if (l.art === 'leucht' && l.k > .02) { const f = l.t < 1.15 ? .5 : 1, r = (24 + 10 * l.k) * f, q = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, r * 2.2); q.addColorStop(0, `rgba(255,250,230,${.95 * Math.max(.5, l.k)})`); q.addColorStop(.16, `rgba(250,236,200,${.55 * f})`); q.addColorStop(1, 'rgba(250,236,200,0)'); g.fillStyle = q; g.beginPath(); g.arc(l.x, l.y, r * 2.2, 0, 7); g.fill(); if (f === 1) { g.strokeStyle = 'rgba(236,228,207,.35)'; g.lineWidth = .8; g.beginPath(); g.arc(l.x + 3, l.y - 24, 11, 3.3, 6.1); for (const x of [-8, 3, 14]) { g.moveTo(l.x + x, l.y - 26); g.lineTo(l.x, l.y - 4); } g.stroke(); } } }

/* ----- Zeichen über den Köpfen, Pfeile am Rand, Sprechblasen ----- */
function koepfe(S) {
  const h = S.held; for (const m of S.leute) { if (!m.ki || m.fried || !da(m) || m.zustand === 'flieht' || m.zustand === 'haende') continue; const [x, y] = schirm(m.x, m.y), drauf = m.sicht > .35 && y > oben() + 60 && y < unten() - 90 && x > 6 && x < 474, k = m.zustand === 'kampf', q = m.zustand === 'horch' || m.zustand === 'such';
    if (drauf) { if (k || q || m.merk > .05) { W2.schreib(k ? '!' : '?', x + 1.5, y - 20, 27, 'hand', INK_, 'center', 600); W2.schreib(k ? '!' : '?', x, y - 21.5, 27, 'hand', k ? '#d9674a' : `rgba(236,220,170,${q ? 1 : .35 + m.merk})`, 'center', 600); } }
    if (!k && m.merk > .06 && (m.schaut > .03 || q)) { const [hx, hy] = schirm(h.x, h.y), a = Math.atan2(m.y - h.y, m.x - h.x); g.lineWidth = 6; g.strokeStyle = 'rgba(14,12,10,.5)'; g.beginPath(); g.arc(hx, hy, 46, a - .34, a + .34); g.stroke(); g.lineWidth = 3; g.strokeStyle = `rgba(${m.merk > .7 ? '217,103,74' : '236,220,170'},.95)`; g.beginPath(); g.arc(hx, hy, 46, a - .34 * m.merk, a + .34 * m.merk); g.stroke(); }
    if (k && (y < oben() + 40 || y > unten() - 80 || x < 0 || x > 480) && abst(m, h) < 700) rand(x, y, '#d9674a'); }
  const e = S.egon; if (e.da && !e.fort && !h.zieht) { const [x, y] = schirm(e.x, e.y); if (y > unten() - 100 || y < oben() + 70 || x < 0 || x > 480) rand(x, y, '#ece4cf', 'Egon'); }
}
function rand(x, y, f, t) { const X = klemm(x, 26, 454), Y = klemm(y, oben() + 104, unten() - 130), a = Math.atan2(y - Y, x - X); g.save(); g.translate(X, Y); g.rotate(a); g.fillStyle = f; g.strokeStyle = 'rgba(14,12,10,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(13, 0); g.lineTo(-7, -8); g.lineTo(-3, 0); g.lineTo(-7, 8); g.closePath(); g.stroke(); g.fill(); g.restore(); if (t) W2.schreib(t, klemm(X, 40, 440), Y - 14, 17, 'hand', f, 'center', 600); }
function rufe(S) {
  S.rufe = S.rufe.filter(r => S.t < r.zeit + r.d); const z = new Set(), belegt = [];
  for (const r of [...S.rufe].reverse()) { if (S.t < r.zeit || z.has(r.wer)) continue; z.add(r.wer); const m = S.leute.find(q => q.id === r.wer); if (!m) continue; const eng = !!m.ki, key = r.wer.slice(0, 2) + r.t; let b = A.blasen.get(key); if (!b) { b = blaseBild(r.t, eng); A.blasen.set(key, b); if (A.blasen.size > 24) A.blasen.delete(A.blasen.keys().next().value); }
    const [x, y] = schirm(m.x, m.y); let bx = klemm(x - b.w / 2, 6, 474 - b.w), by = klemm(y - b.h - 26, oben() + 96, unten() - 220); const [hx, hy] = schirm(S.held.x, S.held.y); if (hx > bx - 16 && hx < bx + b.w + 16 && hy > by - 16 && hy < by + b.h + 16) by = Math.max(oben() + 96, hy - b.h - 30); /* Hannes bleibt zu sehen */ for (const [a, c, d, e] of belegt) if (bx < a + d && bx + b.w > a && by < c + e && by + b.h > c) by = c + e + 4; belegt.push([bx, by, b.w, b.h]); const u = Math.min(1, (S.t - r.zeit) * 7, (r.zeit + r.d - S.t) * 5);
    const zx = klemm(x, bx + 18, bx + b.w - 18), zu = y > by + b.h / 2 ? by + b.h - 5 : by + 5, l = klemm(Math.hypot(x - zx, y - zu) - 14, 0, 34), a = Math.atan2(y - zu, x - zx); g.globalAlpha = u * (eng && m.sicht < .3 ? .75 : 1); g.beginPath(); g.moveTo(zx - 7, zu); g.lineTo(zx + Math.cos(a) * l, zu + Math.sin(a) * l); g.lineTo(zx + 7, zu); g.fillStyle = W2.PAP; g.fill(); g.strokeStyle = INK_; g.lineWidth = 1.8; g.stroke(); g.drawImage(b.c, bx, by, b.w, b.h); g.globalAlpha = 1; }
}
function blaseBild(t, eng) {
  const px = eng ? 20 : 22, lh = px + 1; W2.schrift(px, 'hand', 600); const z = W2.umbruch(t, eng ? 150 : 218), w = Math.ceil(Math.max(...z.map(s => g.measureText(s).width))) + 30, h = z.length * lh + 20, c = W2.leinwand(w * 2, h * 2), k = W2.stift(c); k.scale(2, 2);
  W2.malen(t.length * 7 + w, 2, () => { const p = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283, C = Math.cos(a), s = Math.sin(a); return [w / 2 + Math.sign(C) * Math.abs(C) ** .5 * (w / 2 - 4), h / 2 + Math.sign(s) * Math.abs(s) ** .5 * (h / 2 - 4)]; }); W2.flaeche(k, p, W2.PAP); W2.umriss(k, p, 3.6); });
  k.font = g.font; k.textAlign = 'center'; k.fillStyle = eng ? '#3d3528' : '#191512'; z.forEach((s, i) => k.fillText(s, w / 2, 10 + px * .8 + i * lh)); return { c, w, h };
}

/* ----- Anzeigen und Knöpfe ----- */
function knoepfe() {
  const S = A.S, h = S.held, e = S.egon, y = unten() - 66, o = [], nah = abst(h, e) < NAH, tut = S.D.arbeit && arbeitHier(S); if (S.aus) return o; if (tut) o.push(['arbeit', S.tut ? 'AUFHÖREN' : tut.knopf, tut.b, 1]); o.push(['runter', h.liegt ? 'AUF' : 'HINLEGEN', h.liegt ? 'hoch' : 'runter', h.liegt]); if (e.da && !e.fort) o.push(['egon', h.zieht ? 'LOSLASSEN' : nah ? 'EGON ZIEHEN' : e.folgt ? 'BLEIB' : 'KOMM', 'egon', h.zieht || nah && !h.zieht && S.t < 60]);
  if (e.mg > 0 && !e.fort) o.push(['feuer', e.feuert ? 'FEUER AUS' : 'FEUERSCHUTZ', 'mg', e.feuert, e.mg]); if (h.verband > 0 && verbandFuer(S)) o.push(['verband', verbandFuer(S) === h ? 'VERBINDEN' : 'EGON VERB.', 'verband', 0, h.verband]); if (h.granaten > 0) o.push(['wurf', 'GRANATE', 'granate', A.finger.wurf, h.granaten]);
  const w = Math.min(112, (464 - (o.length - 1) * 6) / o.length); return o.map((q, i) => ({ k: q[0], t: q[1], b: q[2], an: q[3], n: q[4], x: 8 + i * (w + 6), y, w, h: 58 }));
}
function sinnbild(b, x, y, f) { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = f; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; const l = (...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke(); }, r = (a, b, c) => { g.beginPath(); g.arc(a, b, c, 0, 7); g.fill(); };
  if (b === 'runter') { r(13, 1, 3.6); l([-15, 6], [-4, 4], [8, 4], [16, 7]); l([-15, 6], [-8, 7]); } else if (b === 'hoch') { r(3, -9, 3.6); l([2, -5], [-1, 2], [4, 8]); l([-1, 2], [-6, 8]); l([2, -3], [8, 0]); } else if (b === 'egon') { r(-9, -5, 3.4); l([-9, -1], [-5, 4], [-1, 3]); l([-5, 4], [-8, 9]); r(5, 4, 3); l([8, 6], [17, 7]); } else if (b === 'mg') { l([-15, 1], [15, -3]); l([-15, 1], [-17, 5]); l([4, -1], [1, 8]); l([4, -1], [9, 7]); r(-3, -4, 3.4); } else if (b === 'verband') { g.fillRect(-11, -6, 22, 13); g.fillStyle = '#8f2c1c'; g.fillRect(-1.6, -4, 3.2, 9); g.fillRect(-4.6, -1.1, 9.2, 3.2); } else if (b === 'messer') { g.lineWidth = 4; l([-14, 7], [-5, 2]); g.beginPath(); for (const p of [[-5, -1], [12, -9], [15, -8], [-3, 5]]) g.lineTo(...p); g.closePath(); g.fill(); } else if (b === 'heben') { l([-12, 9], [12, 9]); for (const x of [-6, 6]) { l([x, 4], [x, -8]); l([x - 4, -4], [x, -8], [x + 4, -4]); } } else if (b === 'lampe') { g.lineWidth = 6; l([-13, 1], [-4, 1]); g.lineWidth = 2; for (const y of [-7, 1, 9]) l([2, 1 + (y - 1) * .3], [14, y]); } else { g.beginPath(); g.ellipse(0, 2, 6, 7.4, 0, 0, 7); g.fill(); l([0, -5], [6, -8], [9, -3]); } g.restore(); }
function anzeigen(S, dt) {
  const h = S.held, e = S.egon, o = oben(); let q = g.createLinearGradient(0, o, 0, o + 96); q.addColorStop(0, 'rgba(10,11,13,.82)'); q.addColorStop(1, 'rgba(10,11,13,0)'); g.fillStyle = q; g.fillRect(0, -XT, W, o + 96 + XT);
  if (A.wund > 0) { A.wund -= dt * .9; q = g.createRadialGradient(240, 400, 200, 240, 400, 560); q.addColorStop(0, 'rgba(110,30,20,0)'); q.addColorStop(1, `rgba(110,30,20,${.75 * A.wund})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); } if (h.wunden) { q = g.createRadialGradient(240, 400, 260, 240, 400, 580); q.addColorStop(0, 'rgba(20,6,5,0)'); q.addColorStop(1, `rgba(40,10,8,${.17 * h.wunden + .05 * Math.sin(S.t * 5)})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); }
  /* Ziel und Weg */
  W2.schreib(S.ziel, 14, o + 25, 17, 'jost', BLASS, 'left', 800); const m = Math.max(0, Math.round((S.ende ? Math.abs(h.y - S.ende.y) : h.y - A.D.ende.y) / 18)); W2.schreib(m > 0 ? `noch ${m} Meter` : (S.ende || A.D.ende).t, 14, o + 45, 15, 'jost', '#b8a888');
  g.strokeStyle = BLASS; g.lineWidth = 3; g.beginPath(); g.moveTo(449, o + 15); g.lineTo(449, o + 33); g.moveTo(458, o + 15); g.lineTo(458, o + 33); g.stroke();
  /* Patronen, Wunden, Egon */
  if (S.D.ohne) { const y = o + 60, laut = getoese(S, h.x, h.y), D = S.D; W2.schreib(D.wurf?.n || 'Kohle', 14, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); for (let i = 0; i < 4; i++) { g.fillStyle = i < h.kohle ? '#0d0c0b' : 'rgba(236,228,207,.14)'; g.strokeStyle = i < h.kohle ? '#b8a888' : 'rgba(236,228,207,.25)'; g.lineWidth = 1.2; g.beginPath(); for (const [a, r] of [[0, 5], [1.1, 6], [2.3, 5], [3.3, 6], [4.4, 5], [5.3, 6]]) g.lineTo((D.wurf ? 84 : 66) + i * 15 + Math.cos(a) * r, y + 8 + Math.sin(a) * r); g.closePath(); g.fill(); g.stroke(); } if (D.mg) for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc(142 + i * 12, y + 8, 4, 0, 7); g.fill(); } W2.schreib(laut ? D.laut || 'Die Winde läuft: Man hört dich kaum' : S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf') ? 'Gesehen! Lauf ins Dunkle' : '', D.mg ? 200 : D.wurf ? 156 : 142, y + 13, 14.5, 'jost', laut ? '#d9b878' : '#d9674a', 'left', 800); }
  let x = 14; const y = o + 60; if (!S.D.ohne) { for (let i = 0; i < 8; i++) { g.fillStyle = i < h.mag ? '#d9b878' : 'rgba(236,228,207,.22)'; g.fillRect(x, y + 3, 4, 10); if (i < h.mag) { g.fillStyle = '#9b6b46'; g.beginPath(); g.arc(x + 2, y + 3, 2, 3.14, 6.29); g.fill(); } x += 7; } W2.schreib(h.laedt > 0 ? 'lädt …' : h.vorrat ? `+ ${h.vorrat}` : h.mag ? '' : 'leer', x + 4, y + 13, 14.5, 'jost', h.mag || h.vorrat ? '#b8a888' : '#d9674a', 'left', 800);
  W2.schreib('Hannes', 142, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc(203 + i * 13, y + 8, 4, 0, 7); g.fill(); } if (e.da) { W2.schreib(e.fort ? 'Egon: weg' : 'Egon', 270, y + 13, 14.5, 'jost', e.fort ? '#d9674a' : '#b8a888', 'left', 800); if (!e.fort) { g.fillStyle = 'rgba(236,228,207,.22)'; g.fillRect(308, y + 4, 76, 8); g.fillStyle = e.blut < 40 ? '#c04a30' : e.blut < 62 ? '#b98d52' : BLASS; g.fillRect(308, y + 4, 76 * e.blut / 100, 8); if (e.verbunden) W2.schreib('verbunden', 392, y + 13, 13, 'jost', '#b8a888'); } } }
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
  if (!A || A.szeneAn) return; A.touch = false; if (A.pause || A.ende > .9) { if (c === 'Enter') tafelZeilen(A.S)[0].f(); return; } const h = A.S.held; if (c === 'Space' || c === 'KeyC') A.E.runter = 1; else if (c === 'KeyE') A.E.egon = A.E.arbeit = 1; else if (c === 'KeyF') A.E.feuer = 1; else if (c === 'KeyV') A.E.verband = 1; else if (c === 'KeyG' && h.granaten > 0) { const [x, y] = A.maus ? welt(...A.maus) : [h.x + Math.cos(h.a) * 140, h.y + Math.sin(h.a) * 140], d = Math.hypot(x - h.x, y - h.y) || 1, r = Math.min(230, d); A.E.wurf = { x: h.x + (x - h.x) / d * r, y: h.y + (y - h.y) / d * r }; }
}
/* Zurück-Taste: erst Pause, aus der Pause wieder hinein */
function zurueck() { if (!A || A.szeneAn) return false; if (A.ende) { if (A.D.tafel?.[A.S.aus]) schluss(A.S.aus); return true; } A.pause = A.pause ? 0 : 1; A.finger = {}; return true; }
/* ===== ZU FUSS: Stadt und Hafen in Tusche =====
   Zeichnet, was in der Karte als pflaster, gleis, schutt, kohle, wasser, steg und kasten steht, von oben und in Spielpunkten. Licht und Schatten macht das Gelände (10-gelaende.js). */
function zeichneHafen(k, S, R) {
  const D = S.karte.D, { strich, flaeche, umriss, rund, linie } = W2, INK = '#14120f', re = (a, b, c, d) => [[a, b], [a, b], [c, b], [c, b], [c, d], [c, d], [a, d], [a, d]], voll = (a, b, c, d, f) => { k.fillStyle = f; k.fillRect(a, b, c - a, d - b); }, wack = (v, n = 1) => v + (R() - .5) * n;
  const brett = (a, b, c, d, f, n, quer) => { voll(a, b, c, d, f); for (let i = 1; i < n; i++) { const t = i / n; quer ? linie(k, a, b + (d - b) * t, c, b + (d - b) * t + wack(0), .9, 'gleich', 'rgba(20,18,15,.7)') : linie(k, a + (c - a) * t, b, a + (c - a) * t + wack(0), d, .9, 'gleich', 'rgba(20,18,15,.7)'); } }, rand = (a, b, c, d, w = 2.4) => umriss(k, re(a, b, c, d), w, 1, INK);
  /* Straßen: Kopfsteine, Bordsteine */
  for (const [a, b, c, d] of D.pflaster || []) { for (let y = b + 5; y < d; y += 9.5) for (let x = a + (y * 7 % 11); x < c; x += 13) if (R() < .5) { const u = x + R() * 5, v = y + R() * 3; k.strokeStyle = R() < .3 ? 'rgba(150,146,134,.5)' : 'rgba(18,17,16,.55)'; k.lineWidth = 1.1; k.beginPath(); k.ellipse(u, v, 5.2, 3.6, 0, 3.4, 6); k.stroke(); } for (const y of [b + 14, d - 14]) for (let x = a; x < c; x += 26) { linie(k, x + 1, y, x + 25, wack(y), 2.6, 'gleich', '#191714'); linie(k, x + 1, y - 1.4, x + 24, y - 1.6, 1.2, 'gleich', '#8f8a7c'); } }
  /* Gleise: Schwellen, dann die Schienen */
  for (const p of D.gleis || []) for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], l = Math.hypot(bx - ax, by - ay), c = (bx - ax) / l, s = (by - ay) / l; for (let t = 5; t < l; t += 12.5) { const x = ax + c * t, y = ay + s * t, q = 16 + R() * 2; strich(k, [[x - s * q, y + c * q], [x, y], [x + s * q, y - c * q]], 5.4, 'gleich', '#191512'); strich(k, [[x - s * (q - 1), y + c * (q - 1) - .8], [x, y - .8], [x + s * (q - 1), y - c * (q - 1) - .8]], 2.6, 'gleich', R() < .5 ? '#5e5243' : '#4c4338'); }
    for (const o of [-10, 10]) { linie(k, ax - s * o, ay + c * o, bx - s * o, by + c * o, 3.6, 'gleich', '#0f0e0d'); linie(k, ax - s * o - .6, ay + c * o - .7, bx - s * o - .6, by + c * o - .7, 1.5, 'gleich', '#a7a69c'); } }
  /* Trümmer: Ziegel, Balken, ein Bettgestell */
  for (const [a, b, c, d] of D.schutt || []) { for (let i = 0; i < (c - a) * (d - b) / 60; i++) { const x = a + R() * (c - a), y = b + R() * (d - b), w = R() * 3; k.save(); k.translate(x, y); k.rotate(w); voll(-4.6, -2.8, 4.6, 2.8, INK); voll(-3.8, -2.2, 3.6, 1.8, R() < .6 ? '#7d5140' : R() < .5 ? '#94806a' : '#5f4a40'); k.restore(); }
    for (let i = 0; i < 7; i++) { const x = a + 20 + R() * (c - a - 60), y = b + 14 + R() * (d - b - 28), w = R() * 3, l = 34 + R() * 40; strich(k, [[x, y], [x + Math.cos(w) * l * .5, y + Math.sin(w) * l * .3], [x + Math.cos(w) * l, y + Math.sin(w) * l * .6]], 6.4, 'gleich', INK); strich(k, [[x + 1, y - 1], [x + Math.cos(w) * l * .97, y + Math.sin(w) * l * .58 - 1]], 3.2, 'gleich', '#57483a'); }
    const x = (a + c) / 2 + 20, y = (b + d) / 2; k.save(); k.translate(x, y); k.rotate(.5); for (const v of [-9, 9]) linie(k, -17, v, 17, v, 2.4, 'gleich', '#0f0e0d'); for (let q = -17; q <= 17; q += 5.7) linie(k, q, -9, q, 9, q === -17 || q > 16 ? 2.6 : 1.2, 'gleich', '#33302c'); k.restore();
    /* stehen gebliebene Mauerreste */ for (const [u, v, w, h] of [[a, b, 4, d - b], [c - 4, b, 4, (d - b) * .7]]) { for (let q = 0; q < h; q += 7) if (R() < .8) voll(u + wack(0, 2), v + q, u + w + wack(1, 2), v + q + 6, R() < .5 ? '#7d5140' : '#694536'); } }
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
/* ===== ZU FUSS: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen und Zahlen für die Meldung. Was ein Einsatz daraus macht, steht bei ihm (bericht) */
function bericht(S, aus = S.aus) {
  const w = { ...S.w }, min = Math.max(1, Math.round(S.t / 10)); S.D.bericht?.(S, w, aus);
  return { w, zahl: { zeit: min, schuesse: S.schuesse, tote: S.gefallen, wunden: S.held.wunden, gesehen: S.alarme } };
}
K2.boden = { neuerEinsatz, tick, sichere, lade, Karte, EINSAETZE, WAFFE, HOCH, STOFF, hell, abst, leuchtet, haltungFuer, zielpunkt, bericht, starte, zeig, ab, zieh, los, abbruch, taste, zurueck, get lauf() { return A; } };
})();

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

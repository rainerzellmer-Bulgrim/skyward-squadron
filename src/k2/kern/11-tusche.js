/* ===== TUSCHE: Pinsel, Lavierung, Schwarzflächen =====
   Die Bilder zu den Szenen sind Tuschezeichnungen: Pinselstriche mit wechselnder Breite, volle Schwarzflächen, verdünnte Tusche für den Schatten.
   Jedes Bild wird einmal gezeichnet und dann nur noch kopiert. Alles hier läuft erst im Browser, beim Aufruf.
   Punkte sind [x, y] oder [x, y, Druck]; ein doppelter Punkt macht eine Ecke. */
const SW = '#16130f', PAP = '#f1e9d7', GR = a => `rgba(38,34,33,${a})`;
let RR = Math.random, MS = 1; // Zufall des laufenden Bildes; Maßstab: Strichbreiten gelten in Bildpunkten, gleich wie groß die Figur ist
const PROFIL = { spitz: t => .12 + .88 * Math.sin(Math.PI * t) ** .6, an: t => (1 - t) ** .75 + .06, ab: t => t ** .75 + .06, gleich: t => Math.min(1, .5 + 7 * t, .5 + 7 * (1 - t)) };
/* Weiche Kurve durch die Punkte (Catmull-Rom) */
function glatt(p, zu) {
  const n = p.length, o = []; if (n < 2) return p; const P = i => zu ? p[(i + n) % n] : p[i < 0 ? 0 : i >= n ? n - 1 : i];
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2), l = Math.hypot(c[0] - b[0], c[1] - b[1]) * MS, m = Math.max(1, Math.min(16, Math.ceil(l / 5)));
    for (let j = 0; j < m; j++) {
      const t = j / m, u = t * t, v = u * t, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v);
      o.push([f(0), f(1), (b[2] ?? 1) * (1 - t) + (c[2] ?? 1) * t]);
    }
  }
  if (!zu) o.push([P(n - 1)[0], P(n - 1)[1], P(n - 1)[2] ?? 1]); return o;
}
const zug = (k, q) => { k.beginPath(); for (let i = 0; i < q.length; i++) i ? k.lineTo(q[i][0], q[i][1]) : k.moveTo(q[i][0], q[i][1]); };
/* Ein Pinselstrich: w Breite in Bildpunkten, f Profil */
function strich(k, p, w = 1.8, f = 'spitz', c = SW) {
  const q = glatt(p), n = q.length - 1, h0 = w / MS / 2, pr = PROFIL[f], L = [], R = []; let z = 0;
  for (let i = 0; i <= n; i++) {
    const a = q[i ? i - 1 : 0], b = q[i < n ? i + 1 : n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; z = z * .8 + (RR() - .5) * .34;
    const h = h0 * pr(i / n) * q[i][2] * (1 + z), x = -dy / l * h, y = dx / l * h; L.push([q[i][0] + x, q[i][1] + y]); R.push([q[i][0] - x, q[i][1] - y]);
  }
  zug(k, L.concat(R.reverse())); k.closePath(); k.fillStyle = c; k.fill();
}
/* Umriss: die Schattenseite (links unten) kräftig, die Lichtseite dünn, hier und da setzt der Pinsel ab */
function umriss(k, p, w = 2, zu = 1, c = SW) {
  const q = glatt(p, zu), n = q.length, h0 = w / MS / 2, L = [], R = []; let z = 0; if (zu) q.push(q[0], q[1]);
  for (let i = 0; i < q.length; i++) {
    const a = q[zu ? (i - 1 + n) % n : i ? i - 1 : 0], b = q[zu ? (i + 1) % n : i < n - 1 ? i + 1 : n - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    z = z * .85 + (RR() - .5) * .3; const s = Math.abs(nx * -.55 + ny * .83), h = h0 * (.45 + .8 * s) * (q[i][2] ?? 1) * (1 + z) * (zu ? 1 : Math.min(1, .3 + i / 3, .3 + (n - 1 - i) / 3)); L.push([q[i][0] + nx * h, q[i][1] + ny * h]); R.push([q[i][0] - nx * h, q[i][1] - ny * h]);
  }
  zug(k, L.concat(R.reverse())); k.closePath(); k.fillStyle = c; k.fill();
}
const flaeche = (k, p, c = SW) => { zug(k, glatt(p, 1)); k.closePath(); k.fillStyle = c; k.fill(); };
/* Verdünnte Tusche: gleichmäßig, am Rand ein wenig dunkler, wo die Farbe steht */
function lasur(k, p, a = .2) {
  const q = glatt(p, 1); zug(k, q); k.closePath(); k.fillStyle = GR(a); k.fill(); k.save(); zug(k, q); k.closePath(); k.clip(); k.lineWidth = 3.4 / MS; k.strokeStyle = GR(a * .38); k.stroke(); k.restore();
}
/* Innerhalb einer Fläche zeichnen */
function innen(k, p, f) { k.save(); zug(k, glatt(p, 1)); k.closePath(); k.clip(); f(); k.restore(); }
/* Fester Körper: Papier oder Ton, dann Schatten und Umriss */
function koerper(k, p, ton = 0, w = 2) { flaeche(k, p, PAP); if (ton >= 1) flaeche(k, p); else if (ton) lasur(k, p, ton); if (w) umriss(k, p, w); }
/* Eckiges: gerade Kanten, von Hand gezogen */
const zitter = (a, b, n = 3, d = .7) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n + (RR() - .5) * d / MS * (i && i < n ? 1.6 : .8), a[1] + (b[1] - a[1]) * i / n + (RR() - .5) * d / MS * (i && i < n ? 1.6 : .8)]);
const linie = (k, x0, y0, x1, y1, w = 1.5, f = 'gleich', c = SW) => strich(k, zitter([x0, y0], [x1, y1]), w, f, c);
function eck(k, p, ton = 0, w = 1.7) {
  zug(k, p); k.closePath(); k.fillStyle = PAP; if (ton !== null) k.fill(); if (ton) { k.fillStyle = ton >= 1 ? SW : GR(ton); k.fill(); }
  if (w) p.forEach((a, i) => { const b = p[(i + 1) % p.length]; linie(k, a[0], a[1], b[0], b[1], w * (.7 + RR() * .5)); });
}
const quader = (k, x, y, w, h, ton = 0, s = 1.7) => eck(k, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], ton, s);
const toene = (k, x, y, w, h, a) => { k.fillStyle = GR(a); k.fillRect(x, y, w, h); };
/* Kreis oder Ellipse von Hand */
const rund = (x, y, r, s = r, n = 10) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return [x + Math.cos(a) * r, y + Math.sin(a) * s]; });
/* Schraffur: Striche in Richtung (dx, dy), Länge l, über die Strecke (x0,y0)–(x1,y1) verteilt */
function strichlage(k, x0, y0, x1, y1, dx, dy, n, w = 1.1, f = 'an') { for (let i = 0; i < n; i++) { const t = (i + RR() * .6) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = .7 + RR() * .5; strich(k, [[x, y], [x + dx * l * .5 + (RR() - .5) * 1.5 / MS, y + dy * l * .5], [x + dx * l, y + dy * l]], w * (.7 + RR() * .6), f); } }
/* Trockener Pinsel: viele dünne Fasern nebeneinander */
function trocken(k, p, b, w = 1.6, c = SW, n = Math.round(b * MS / 1.7)) {
  const q = glatt(p), m = q.length - 1;
  for (let j = 0; j < n; j++) { const o = (j / (n - 1 || 1) - .5) * b, s = RR() * .25 * m | 0, e = m - (RR() * .45 * m | 0); if (e - s < 2) continue; const l = [];
    for (let i = s; i <= e; i += Math.max(1, (e - s) / 6 | 0)) { const a = q[Math.max(0, i - 1)], B_ = q[Math.min(m, i + 1)], dx = B_[0] - a[0], dy = B_[1] - a[1], L = Math.hypot(dx, dy) || 1; l.push([q[i][0] - dy / L * o, q[i][1] + dx / L * o]); }
    if (l.length > 1) strich(k, l, w * (.4 + RR()), 'an', c); }
}
/* Spritzer */
function spritzer(k, x, y, r, n, m = 2.2, c = SW) { k.fillStyle = c; for (let i = 0; i < n; i++) { const a = RR() * 6.283, d = r * RR() ** .6, s = m * RR() ** 2.2 + .35; k.beginPath(); k.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, s / MS, s / MS * (.6 + RR() * .4), a, 0, 7); k.fill(); } }
/* Bild von Hand spiegeln, verschieben, verkleinern: f zeichnet mit (0,0) als Bezug */
function an(k, x, y, s, f, spiegel, dreh = 0) { const m = MS; k.save(); k.translate(x, y); if (dreh) k.rotate(dreh); k.scale(spiegel ? -s : s, s); MS = m * s; f(); MS = m; k.restore(); }
/* Zum Schluss kommt die Zeichnung aufs Papier: Die Kanten laufen eine Spur aus, die Lasur steht in Wolken, im Schwarz bleibt Korn stehen */
function aufPapier(c, wob = 1.7) {
  const w = c.width, h = c.height, x = stift(c, 1), I = x.getImageData(0, 0, w, h), D = I.data, S = new Uint8ClampedArray(D), { korn, wolke, fein, dx, dy } = kacheln(), sx = RR() * KN | 0, sy = RR() * KN | 0;
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) {
    const q = (y + sy & KN - 1) * KN + (X + sx & KN - 1); let a = X + Math.round((dx[q] - .5) * wob * 2), b = y + Math.round((dy[q] - .5) * wob * 2); a = a < 0 ? 0 : a >= w ? w - 1 : a; b = b < 0 ? 0 : b >= h ? h - 1 : b;
    const i = (y * w + X) * 4, j = (b * w + a) * 4, d = (241 - S[j]) / 219; let v = d; // 0 Papier … 1 Schwarz
    if (d > .04 && d < .82) v = d * (1 + (wolke[(y * 3 + sx & KN - 1) * KN + (X * 3 + sy & KN - 1)] - .5) * .75 + (korn[q] - .5) * .3); else if (d >= .82) { if (korn[q] > .86) v = d - (korn[q] - .86) * 2.6 * wolke[(y * 2 + sy & KN - 1) * KN + (X * 2 + sx & KN - 1)]; }
    v += (fein[q] - .5) * .035; v = v < 0 ? 0 : v > 1 ? 1 : v; D[i] = 243 - v * 221; D[i + 1] = 235 - v * 216; D[i + 2] = 217 - v * 202;
  }
  x.putImageData(I, 0, 0); return c;
}

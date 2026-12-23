/* ===== DRUCKWERKSTATT: Stil „Plakat und Riss“ =====
   Ein Plakat entsteht wie eine Lithografie: Jede Farbe ist ein Stein, der mit Korn und leichtem Versatz gedruckt wird.
   Unter dem Plakat liegt eine Kohlezeichnung; der Riss legt sie frei. Alles hier läuft erst im Browser, beim Aufruf. */
const PB = 480, PH = 800, PS = 1.5; // Plakat in Spielpunkten, Druckauflösung
const PW = PB * PS, PHH = PH * PS;
const wuerfler = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const leinwand = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const stift = (c, lesen) => c.getContext('2d', lesen ? { willReadFrequently: true } : undefined);
/* Kacheln einmal vorrechnen: Korn (fein), Wolken (grob), Versatz der Ränder */
const KN = 512; let KACHEL = null;
function kacheln() {
  if (KACHEL) return KACHEL;
  const feld = (saat, n) => { // Wertrauschen mit n × n Stützpunkten, nahtlos
    const r = wuerfler(saat), G = Float32Array.from({ length: n * n }, r), o = new Float32Array(KN * KN), q = n / KN;
    for (let y = 0; y < KN; y++) for (let x = 0; x < KN; x++) {
      const X = x * q, Y = y * q, i = X | 0, j = Y | 0, u = X - i, v = Y - j, I = (i + 1) % n, J = (j + 1) % n;
      o[y * KN + x] = (G[j * n + i] * (1 - u) + G[j * n + I] * u) * (1 - v) + (G[J * n + i] * (1 - u) + G[J * n + I] * u) * v;
    }
    return o;
  };
  const a = feld(1, 400), b = feld(2, 190), c = feld(3, 9), d = feld(4, 72), e = feld(5, 72), korn = new Float32Array(KN * KN);
  for (let i = 0; i < korn.length; i++) korn[i] = Math.max(0, Math.min(1, (a[i] * .55 + b[i] * .45 - .5) * 1.9 + .5));
  return KACHEL = { korn, fein: a, wolke: c, dx: d, dy: e };
}
const farbe = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
class Blatt {
  constructor(papier) { this.c = leinwand(PW, PHH); this.x = stift(this.c, 1); this.x.fillStyle = papier; this.x.fillRect(0, 0, PW, PHH); }
  /* Ein Stein: zeichne(k) malt weiß auf durchsichtig, gedruckt wird in der Farbe. weich: Breite des Übergangs im Korn, wob: Versatz */
  stein(f, zeichne, { weich = .16, deck = .95, wob = 1.6 } = {}) {
    const m = leinwand(PW, PHH), k = stift(m, 1); k.scale(PS, PS); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = k.lineJoin = 'round'; zeichne(k);
    const M = k.getImageData(0, 0, PW, PHH).data, B = this.x.getImageData(0, 0, PW, PHH), D = B.data, [r, gr, b] = farbe(f), { korn, wolke, dx, dy } = kacheln(), w = wob * PS;
    for (let y = 0; y < PHH; y++) for (let x = 0, z = (y & KN - 1) * KN; x < PW; x++) {
      const q = z + (x & KN - 1); let X = x + Math.round((dx[q] - .5) * w), Y = y + Math.round((dy[q] - .5) * w);
      X = X < 0 ? 0 : X >= PW ? PW - 1 : X; Y = Y < 0 ? 0 : Y >= PHH ? PHH - 1 : Y;
      let a = M[(Y * PW + X) * 4 + 3]; if (a < 2) continue; a = a / 255 * (1.12 - (wolke[q] - .5) * .12);
      let t = (a - korn[q] * .92 - .02 + weich) / (2 * weich); if (t <= 0) continue; t = t > 1 ? 1 : t; t = t * t * (3 - 2 * t) * deck;
      const i = (y * PW + x) * 4; D[i] += (r - D[i]) * t; D[i + 1] += (gr - D[i + 1]) * t; D[i + 2] += (b - D[i + 2]) * t;
    }
    this.x.putImageData(B, 0, 0); return this;
  }
  /* Papier altert: Flecken, Korn, dunkle Ecken */
  alter(st = .14) {
    const B = this.x.getImageData(0, 0, PW, PHH), D = B.data, { fein, wolke } = kacheln();
    for (let y = 0; y < PHH; y++) for (let x = 0; x < PW; x++) {
      const i = (y * PW + x) * 4, u = x / PW - .5, v = y / PHH - .5, f = (1 - (wolke[((y * 1.7 | 0) & KN - 1) * KN + ((x * 1.7 | 0) + 99 & KN - 1)] - .5) * st - (fein[(y & KN - 1) * KN + (x + 7 & KN - 1)] - .5) * .07) * (1 - (u * u + v * v) * .26);
      D[i] *= f; D[i + 1] *= f; D[i + 2] *= f * .99;
    }
    this.x.putImageData(B, 0, 0); return this;
  }
}
const fl = (k, d) => k.fill(new Path2D(d)), st_ = (k, d, w) => { k.lineWidth = w; k.stroke(new Path2D(d)); };
const lgr = (k, x0, y0, x1, y1, ...st) => { const q = k.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, a]) => q.addColorStop(p, `rgba(255,255,255,${a})`)); return q; };
const rgr = (k, x, y, r0, r1, ...st) => { const q = k.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([p, a]) => q.addColorStop(p, `rgba(255,255,255,${a})`)); return q; };
/* Schrift auf dem Plakat; breite zieht die Zeile auf ein festes Maß */
function druckText(k, s, x, y, px, f, { breite, al = 'center', w = 400 } = {}) {
  k.save(); k.font = `${w} ${px}px ${f}`; k.textAlign = al;
  if (breite) { k.translate(x, y); k.scale(breite / k.measureText(s).width, 1); k.fillText(s, 0, 0); } else k.fillText(s, x, y);
  k.restore();
}
/* Rissfaser: aus einem Vieleck wird eine gezackte Kante */
function faser(pts, saat, amp = 9, schritt = 6) {
  const r = wuerfler(saat), o = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = Math.max(1, Math.round(l / schritt)), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; let d = 0;
    for (let j = 0; j < n; j++) { d = Math.max(-amp, Math.min(amp, d + (r() - .5) * amp * .9)); const t = j / n; o.push([a[0] + (b[0] - a[0]) * t + nx * d, a[1] + (b[1] - a[1]) * t + ny * d]); }
  });
  return o;
}
const linienzug = p => { const q = new Path2D(); p.forEach((a, i) => i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1])); q.closePath(); return q; };
function aufreissen(oben, unten, pts, saat, rand = 14) {
  const x = oben.x, a = faser(pts, saat, 10), r = wuerfler(saat + 5), cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; let br = 4;
  const b = a.map(p => { br = Math.max(1, Math.min(rand, br + (r() - .5) * 5)); const l = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [p[0] - (p[0] - cx) / l * br, p[1] - (p[1] - cy) / l * br]; });
  x.save(); x.scale(PS, PS);
  x.save(); x.shadowColor = 'rgba(20,14,8,.55)'; x.shadowBlur = 10 * PS; x.shadowOffsetY = 2 * PS; x.fillStyle = '#e9e0cd'; x.fill(linienzug(a)); x.restore();
  x.save(); x.clip(linienzug(b)); x.drawImage(unten.c, 0, 0, PB, PH); x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = 16 * PS; x.shadowOffsetY = 5 * PS; x.lineWidth = 5; x.strokeStyle = 'rgba(60,45,30,.55)'; x.stroke(linienzug(b)); x.restore();
  x.restore();
}
/* Kohle: viele zittrige Striche entlang einer Linie; Schraffur in einem Rechteck */
function kohle(k, pts, w, a, saat, n = 3) {
  const r = wuerfler(saat);
  for (let j = 0; j < n; j++) { k.beginPath(); k.globalAlpha = a * (.5 + r() * .6); k.lineWidth = w * (.45 + r() * .7); pts.forEach((p, i) => { const X = p[0] + (r() - .5) * w * 1.1, Y = p[1] + (r() - .5) * w * 1.1; i ? k.lineTo(X, Y) : k.moveTo(X, Y); }); k.stroke(); }
  k.globalAlpha = 1;
}
function schraffur(k, x, y, w, h, dx, dy, abst, lw, a, saat) {
  const r = wuerfler(saat); k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip();
  for (let i = -h; i < w + h; i += abst) { k.globalAlpha = a * (.4 + r() * .8); k.lineWidth = lw * (.5 + r()); k.beginPath(); const sx = x + i + r() * 3; k.moveTo(sx, y + r() * 8); k.lineTo(sx + dx * h, y + dy * h); k.stroke(); }
  k.restore();
}
/* Ein Plakat wird Stein für Stein gedruckt, ein Schritt je Bild: Man sieht beim Drucken zu, und kein altes Handy bleibt stehen.
   p = { papier, steine: [[farbe, zeichne, o?], …], riss: { kante, saat, papier, steine, spruch: [text, x, y, winkel, größe, farbe] } } */
class Plakat {
  constructor(p) { this.p = p; this.o = new Blatt(p.papier); this.n = 0; this.offen = 0; this.schritte = p.steine.map(s => () => this.o.stein(...s)); this.schritte.push(() => this.o.alter(.16), () => { this.fertig = 1; });
    if (p.riss) { const R = p.riss; this.schritte.push(() => { this.u = new Blatt(R.papier || '#d6cfc1'); }, ...R.steine.map(s => () => this.u.stein(...s)), () => {
      const z = new Blatt('#000'); z.x.drawImage(this.o.c, 0, 0); aufreissen(z, this.u, R.kante, R.saat || 11); this.u = z; const x = z.x, [t, X, Y, w = -.04, px = 28, f = 'rgba(25,22,18,.92)'] = R.spruch;
      x.save(); x.scale(PS, PS); x.translate(X, Y); x.rotate(w); x.fillStyle = f; x.font = `600 ${px}px ${SCHRIFT.hand}`; t.split('|').forEach((s, i) => x.fillText(s, 0, i * px * 1.05)); x.restore(); this.bereit = 1; }); }
  }
  druck() { const s = this.schritte[this.n]; if (s) { this.n++; s(); } }
  /* zeichnen in das Rechteck x, y, w (Höhe folgt); offen 0…1 reißt auf */
  zeig(g, x, y, w) {
    const h = w * PH / PB; g.drawImage(this.o.c, x, y, w, h); if (!this.offen || !this.bereit) return;
    if (this.offen >= 1) { g.drawImage(this.u.c, x, y, w, h); return; }
    const K = this.p.riss.kante, e = this.p.riss.von || [480, 800], t = this.offen; g.save(); g.translate(x, y); g.scale(w / PB, w / PB); g.beginPath();
    g.arc(e[0], e[1], Math.max(...K.map(p => Math.hypot(p[0] - e[0], p[1] - e[1]))) * 1.15 * t, 0, 7); g.clip(); g.drawImage(this.u.c, 0, 0, PB, PH); g.restore();
  }
}
const SCHRIFT = { typ: '"K2 Typ", "Courier New", monospace', hand: '"K2 Hand", "Segoe Script", cursive', jost: '"K2 Jost", Futura, "Century Gothic", sans-serif', gothic: '"K2 Gothic", Impact, sans-serif', fraktur: '"K2 Fraktur", Georgia, serif' };

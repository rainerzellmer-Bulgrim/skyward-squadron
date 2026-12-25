/* ===== FLIEGEN: Landkarte =====
   Eine Karte ist reine Daten, daraus entstehen der gedruckte Boden (11-bild.js), alles, was darauf steht (10-netze.js), und die Regeln (Rollen, Bruch).
     { id, rand [x0, y0, x1, y1], zeit sommer|ernte|herbst|winter|fruehling, saat, huegel [[x, y, Radius, Höhe]],
       flaechen [[art, x, y, x, y, …]] spätere liegen oben, linien [[art, Breite, x, y, …]] Bahn, Straßen, Flüsse,
       dinge [Zeile, …], orte [[Name, x, y]] }
   Wo nichts eingetragen ist, liegt Ackerland: Streifenfelder in Fluren mit eigener Richtung, von selbst gestreut (saat).
   dinge als Wörter: halle x y breit lang Grad · tribuene x y lang Grad · dorf x y Radius Anzahl · block x y breit lang Grad (Mietshäuser) · kirche x y Höhe Grad · schlot x y Höhe · gasometer x y r · bahnhof x y Grad
     haus x y Grad · scheune x y Grad · zaun x y x y … · allee x y x y … · baum x y · menge x0 y0 x1 y1 Tiefe Anzahl · fahne x y Höhe · luftschiff x y Grad · schiffhalle x y breit lang Grad · heu x y · kuh x y · mast x y · boot x y Grad · zelt x y Grad · wagen x y Grad
     pylon x y (Wendemarke) · taube|farman|spinne|albatros x y Grad (abgestellt) · zug x y Grad (steht unter Dampf) · drachen x y Höhe (Kastendrachen der Wetterwarte an Stahldraht)
   Krieg: Flächen trichter (zerschossenes Land), schlamm · Linien graben (gezackt, mit Aufwurf), draht (Verhau) · ruinen x y Radius Anzahl · zeche x y Grad · halde x y Höhe · stuempfe x y Radius Anzahl (zerschossener Wald) · ballon x y Höhe d|e (Fesselballon) · batterie|flakstand|lkw|krankenwagen x y Grad
     See: meer 1 an der Karte (ohne Eintrag ist alles Wasser) · dampfer|kriegsschiff x y Grad Länge · feuerschiff x y Grad · boje x y · mole x y breit lang Grad · kran|leuchtturm x y Grad · Nacht: lampe|scheinwerfer x y · baeume Faktor an der Karte: einzelne Feldbäume
     1917: tank x y Grad [aus] · rettung x y Grad (treibende Reste eines Seeflugzeugs) · an Karten mit mass 10 (ein Meter für zehn): lager x y breit lang Grad · dom · turmbruecke · Fläche stadt (gedruckte Häuserreihen) · flach 1 (Wälder nur gedruckt) · flur Faktor (Größe der Felder) · kach Kachelgröße
     1918: bruecke x y breit lang Grad · gewehre x y Grad (zusammengestellt) · schanze x y Grad · kreuzzelt x y Grad · basilika x y Grad (Saint-Quentin, ohne Dach) · rotefahne x y
   kalk [[ring, x, y, r], [kreuz, x, y, r], [strich, x, y, x, y]]: weiße Zeichen im Gras */
const GRUND = { // r Rollreibung, kipp ab dieser Fahrt über Grund überschlägt sie sich, hart: hier gibt es keine Landung
  gras: { r: .05 }, wiese: { r: .055 }, stoppel: { r: .06 }, saat: { r: .08 }, sand: { r: .13 }, strasse: { r: .035 }, hof: { r: .04 }, schnee: { r: .09 }, heide: { r: .09 },
  acker: { r: .16, kipp: 15 }, kartoffel: { r: .17, kipp: 14.5 }, hafer: { r: .24, kipp: 14.5 }, roggen: { r: .34, kipp: 13.5 }, schilf: { r: .4, kipp: 7 }, bahn: { r: .2, kipp: 5 },
  trichter: { r: .3, kipp: 6 }, schlamm: { r: .22, kipp: 11 }, graben: { r: 1, hart: 1 }, draht: { r: 1, hart: 1 },
  moor: { r: .9, hart: 1 }, wasser: { r: 1, hart: 1 }, wald: { r: .3, hart: 1 },
};
const FRUCHT = { sommer: ['roggen', 'roggen', 'wiese', 'kartoffel', 'hafer', 'roggen', 'wiese'], ernte: ['stoppel', 'hocken', 'roggen', 'kartoffel', 'hocken', 'wiese', 'stoppel'], herbst: ['stoppel', 'acker', 'wiese', 'acker', 'stoppel', 'saat', 'kartoffel'], winter: ['acker', 'saat', 'wiese', 'acker', 'schnee', 'saat', 'stoppel'], schnee: ['schnee', 'schnee', 'schnee', 'schnee', 'acker', 'schnee', 'schnee'], fruehling: ['saat', 'saat', 'acker', 'wiese', 'saat', 'acker', 'wiese'] };
const wurf_ = (i, j, s) => { let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const reihe_ = s => { let i = 0; return () => wurf_(i++, 77, s); };
const FLUR = 620; // Abstand der Fluren (mal flur an der Karte)
/* Was nur dasteht: Breite, Länge, Höhe */
const STEHT_ = { tank: { w: 4, l: 8, h: 2.7, stoss: 'haus' }, rettung: { r: 3, h: 1.6, stoss: 'schiff' }, lager: { w: 0, h: 2, hw: 1.6 }, dom: { r: 5, h: 11, stoss: 'haus' }, turmbruecke: { r: 5, h: 8, stoss: 'haus' },
  bruecke: { w: 0, h: 3.6 }, gewehre: { h: 1.8 }, schanze: { r: 8, h: 1.4, stoss: 'haus' }, kreuzzelt: { w: 6, l: 12, h: 3.6, stoss: 'haus' }, basilika: { w: 26, l: 100, h: 52, stoss: 'haus' }, rotefahne: { r: .4, h: 11, stoss: 'mast' } };

const drin = (P, x, y) => { let c = false; for (let i = 0, n = P.length, j = n - 2; i < n; j = i, i += 2) if (P[i + 1] > y !== P[j + 1] > y && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; };
const anLinie = (P, x, y) => { let m = 1e9; for (let i = 0; i + 3 < P.length; i += 2) { const ax = P[i], ay = P[i + 1], dx = P[i + 2] - ax, dy = P[i + 3] - ay, t = lage(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), d = Math.hypot(x - ax - dx * t, y - ay - dy * t); if (d < m) m = d; } return m; };
/* Linien rund machen: Catmull-Rom durch die Stützpunkte */
function rund_(P, schritt = 26) {
  const n = P.length / 2, o = []; if (n < 3) return P.slice(); const X = i => P[lage(i, 0, n - 1) * 2], Y = i => P[lage(i, 0, n - 1) * 2 + 1];
  for (let i = 0; i < n - 1; i++) { const l = Math.hypot(X(i + 1) - X(i), Y(i + 1) - Y(i)), k = Math.max(1, Math.round(l / schritt)); for (let j = 0; j < k; j++) { const t = j / k, a = t * t, b = a * t, f = (p, q, r, s) => .5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * a + (3 * q - p - 3 * r + s) * b); o.push(f(X(i - 1), X(i), X(i + 1), X(i + 2)), f(Y(i - 1), Y(i), Y(i + 1), Y(i + 2))); } }
  o.push(X(n - 1), Y(n - 1)); return o;
}

class Landkarte {
  constructor(D) {
    this.D = D; this.saat = D.saat || 1; this.frucht = FRUCHT[D.zeit || 'sommer']; this.fl = (D.flaechen || []).map(([art, ...p]) => { if (typeof p[0] === 'string') p.shift(); const q = [...p], xs = q.filter((_, i) => !(i & 1)), ys = q.filter((_, i) => i & 1); return { art, p: q, b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] }; });
    this.li = (D.linien || []).map(([art, b, ...p]) => { const q = rund_(p), xs = q.filter((_, i) => !(i & 1)), ys = q.filter((_, i) => i & 1); return { art, br: b, p: q, b: [Math.min(...xs) - b, Math.min(...ys) - b, Math.max(...xs) + b, Math.max(...ys) + b] }; });
    /* Linien in Zellen: Wer wissen will, was unter ihm liegt, fragt nur die Stücke in der Nähe */
    this.lz = new Map(); this.li.forEach((l, n) => { const b = l.br / 2 + 4; for (let i = 0; i + 3 < l.p.length; i += 2) { const [x, y, X, Y] = [l.p[i], l.p[i + 1], l.p[i + 2], l.p[i + 3]]; for (let c = Math.floor((Math.min(x, X) - b) / 64); c <= Math.floor((Math.max(x, X) + b) / 64); c++) for (let e = Math.floor((Math.min(y, Y) - b) / 64); e <= Math.floor((Math.max(y, Y) + b) / 64); e++) { const k = c * 100003 + e; (this.lz.get(k) || this.lz.set(k, []).get(k)).push([n, x, y, X - x, Y - y]); } } });
    this.fl_ = FLUR * (D.flur || 1); this.hu = D.huegel || []; this.dinge = []; this.zellen = new Map(); this.stelleAuf();
  }
  hoch(x, y) { let h = 0; for (const [a, b, r, z, s = r] of this.hu) { const dx = (x - a) / r, dy = (y - b) / s, d = dx * dx + dy * dy; if (d < 9) h += z * Math.exp(-d * 1.4); } return h; }
  /* Flur: der nächste von verstreuten Mittelpunkten; darin Streifen */
  flur(x, y) { const i0 = Math.floor(x / this.fl_), j0 = Math.floor(y / this.fl_); let m = 1e12, o = null; for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const c = this.mitte(i, j), d = (c.x - x) ** 2 + (c.y - y) ** 2; if (d < m) { m = d; o = c; } } return o; }
  mitte(i, j) { const s = this.saat, F = this.fl_, u = F / FLUR; return { i, j, x: (i + .15 + wurf_(i, j, s) * .7) * F, y: (j + .15 + wurf_(i, j, s + 9) * .7) * F, a: Math.floor(wurf_(i, j, s + 3) * 6) * 30 * RAD + .1, b: (34 + wurf_(i, j, s + 5) * 34) * u, l: (190 + wurf_(i, j, s + 7) * 160) * u }; }
  streifen(f, x, y) { const dx = x - f.x, dy = y - f.y, c = Math.cos(f.a), s = Math.sin(f.a), u = dx * c + dy * s, v = -dx * s + dy * c, n = Math.floor(u / f.l), m = Math.floor(v / f.b + (n & 1) * .5); return this.feldArt(f, n, m); }
  feldArt(f, n, m) { return this.frucht[Math.floor(wurf_(n * 31 + f.i * 7, m * 17 + f.j * 13, this.saat + 21) * this.frucht.length)]; }
  linie(x, y, rand) { let m = -1; for (const [n, a, b, dx, dy] of this.lz.get(Math.floor(x / 64) * 100003 + Math.floor(y / 64)) || []) if (n > m) { const t = lage(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1), 0, 1); if (Math.hypot(x - a - dx * t, y - b - dy * t) < this.li[n].br / 2 + rand) m = n; } return m < 0 ? null : this.li[m]; }
  grund(x, y) {
    const l = this.linie(x, y, 0); if (l) return l.art === 'fluss' ? 'wasser' : l.art === 'weg' ? 'strasse' : l.art;
    for (let i = this.fl.length - 1; i >= 0; i--) { const f = this.fl[i], b = f.b; if (x > b[0] && x < b[2] && y > b[1] && y < b[3] && drin(f.p, x, y)) return f.art === 'ort' || f.art === 'stadt' ? 'hof' : f.art; }
    if (this.D.meer) return 'wasser'; const a = this.streifen(this.flur(x, y), x, y); return a === 'hocken' ? 'stoppel' : a;
  }
  frei(x, y, r = 0) { const g = this.grund(x, y); if (GRUND[g]?.hart && g !== 'wald' || g === 'bahn' || g === 'strasse' || g === 'trichter') return false; return !this.stoesst(x, y, 1, r); }
  ding(art, x, y, o = {}) { const d = { art, x, y, a: 0, ...o }; this.dinge.push(d); if (o.r || o.w) { const R = o.r || Math.hypot(o.w, o.l) / 2, c = 48; for (let i = Math.floor((x - R) / c); i <= Math.floor((x + R) / c); i++) for (let j = Math.floor((y - R) / c); j <= Math.floor((y + R) / c); j++) { const k = i * 100003 + j; (this.zellen.get(k) || this.zellen.set(k, []).get(k)).push(d); } } return d; }
  /* Trifft ein Kreis (Radius r) in Höhe h etwas? */
  stoesst(x, y, h, r) {
    if (h > (this.D.draht || 90)) return 0; const c = 48; for (let i = Math.floor((x - r) / c); i <= Math.floor((x + r) / c); i++) for (let j = Math.floor((y - r) / c); j <= Math.floor((y + r) / c); j++) { const z = this.zellen.get(i * 100003 + j); if (z) for (const d of z) { if (h > d.h) continue; const dx = x - d.x, dy = y - d.y; if (d.r) { if (dx * dx + dy * dy < (d.r + r * .55) ** 2) return d.stoss || 'baum'; } else { const u = Math.abs(dx * Math.cos(d.a) - dy * Math.sin(d.a)), v = Math.abs(dx * Math.sin(d.a) + dy * Math.cos(d.a)); if (u < d.w / 2 + r * .5 && v < d.l / 2 + r * .5) return d.stoss || 'haus'; } } }
    return 0;
  }
  /* Menge zu Fuß: Zuschauer stehen in eigenen Zellen, nur wer läuft, fragt danach */
  menschNah(x, y, r) { if (!this.mz) { this.mz = new Map(); for (const d of this.dinge) if (d.art === 'mensch') { const k = Math.floor(d.x / 4) * 100003 + Math.floor(d.y / 4); (this.mz.get(k) || this.mz.set(k, []).get(k)).push(d); } } const i = Math.floor(x / 4), j = Math.floor(y / 4); for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const d of this.mz.get(a * 100003 + b) || []) if ((d.x - x) ** 2 + (d.y - y) ** 2 < r * r) return d; return 0; }
  baum(x, y, s = 1, art = 'baum') { this.ding(art, x, y, { h: (art === 'kiefer' ? 15 : 12) * s, r: 2.4 * s, s }); }
  haus(x, y, a, w, l, h, o = {}) { this.ding('haus', x, y, { a, w, l, h: h + w * .3, hw: h, ...o }); }
  stelleAuf() {
    const R = reihe_(this.saat + 40), rr = (a, b) => a + (b - a) * R();
    for (const z of this.D.dinge || []) { const [art, ...r] = z.split(' '), n = r.map(Number), g = i => (n[i] || 0) * RAD; switch (art) {
      case 'halle': this.ding('halle', n[0], n[1], { w: n[2], l: n[3], a: g(4), h: 9 + n[2] * .12, hw: 6 }); break; case 'schiffhalle': this.ding('schiffhalle', n[0], n[1], { w: n[2], l: n[3], a: g(4), h: 27, hw: 20 }); break; case 'luftschiff': this.ding('luftschiff', n[0], n[1], { a: g(2), w: 11, l: 68, h: 16 }); break;
      case 'tribuene': this.ding('tribuene', n[0], n[1], { l: n[2], w: 13, a: g(3), h: 11, dach: r[4] !== 'offen' }); break; case 'haus': this.haus(n[0], n[1], g(2), 9, 12, 4); break; case 'scheune': this.haus(n[0], n[1], g(2), 11, 20, 4.5, { c: 'holz' }); break;
      case 'kirche': this.ding('kirche', n[0], n[1], { w: 11, l: 26, a: g(3), h: n[2], hw: 9 }); break; case 'schlot': this.ding('schlot', n[0], n[1], { r: 2.6, h: n[2], stoss: 'haus' }); break; case 'gasometer': this.ding('gasometer', n[0], n[1], { r: n[2], h: n[2] * 1.3, stoss: 'haus' }); break; case 'bahnhof': this.ding('bahnhof', n[0], n[1], { w: 11, l: 40, a: g(2), h: 11, hw: 7 }); break;
      case 'block': { const [x, y, w, l] = n, a = g(4), N = Math.max(1, Math.round(l / 46)), M = Math.max(1, Math.round(w / 46)); for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const u = (i - (M - 1) / 2) * 46, v = (j - (N - 1) / 2) * 46, c = Math.cos(a), s = Math.sin(a); this.ding('miets', x + u * c + v * s, y - u * s + v * c, { a, w: 34, l: 40, h: rr(15, 19), hw: 15 }); } break; }
      case 'dorf': { const [x, y, rad, k] = n, ST = this.strassen(x, y, rad + 130); for (let i = 0, t = 0; i < k && t < k * 9; t++) { const a = R() * TAU_, d = Math.sqrt(R()) * rad, X = x + Math.sin(a) * d, Y = y + Math.cos(a) * d, l = this.naechste(X, Y, ST); if (l.d < 9 || l.d > 70) continue; const w = rr(8, 10), L = rr(10, 15); if (!this.frei(X, Y, 11)) continue; this.haus(X, Y, l.a, w, L, rr(3.2, 6), { c: R() < .7 ? 'putz' : 'ziegel' }); i++; if (R() < .6) { const X2 = X + rr(-16, 16), Y2 = Y + rr(-16, 16); if (this.frei(X2, Y2, 5)) this.baum(X2, Y2, rr(.55, .85)); } } break; }
      case 'zaun': for (let i = 0; i + 3 < n.length; i += 2) { const dx = n[i + 2] - n[i], dy = n[i + 3] - n[i + 1], l = Math.hypot(dx, dy); this.ding('zaun', n[i] + dx / 2, n[i + 1] + dy / 2, { a: Math.atan2(dx, dy), w: .8, l, h: 3.4, stoss: 'zaun' }); } break;
      case 'allee': { const p = rund_(n), seite = 6.5; let rest = 0; for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dy = p[i + 3] - p[i + 1], l = Math.hypot(dx, dy); for (let t = rest; t < l; t += 21) { const x = p[i] + dx * t / l, y = p[i + 1] + dy * t / l; for (const q of [-1, 1]) if (R() < .88) this.baum(x + dy / l * seite * q, y - dx / l * seite * q, rr(.6, .85)); } rest = 21 - (l - rest) % 21; } break; }
      case 'baum': this.baum(n[0], n[1], n[2] || rr(.8, 1.1)); break; case 'menge': { const [x0, y0, x1, y1, t, k] = n, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1; for (let i = 0; i < k; i++) { const u = R(), v = (R() - .5) * t; this.ding('mensch', x0 + dx * u + dy / l * v, y0 + dy * u - dx / l * v, { a: Math.atan2(-dy, dx) + (r[6] === 'um' ? Math.PI : 0) + rr(-.4, .4), z: R() }); } break; }
      case 'mensch': case 'kuh': case 'heu': case 'altfluegel': case 'mast': case 'fahne': case 'zelt': case 'boot': case 'wagen': case 'stein': this.ding(art, n[0], n[1], { a: art === 'fahne' ? 0 : art === 'kuh' ? rr(0, 6) : g(2), z: R(), hoehe: n[2], wort: r[3], ...(art === 'zelt' ? { w: 9, l: 14, h: 5 } : art === 'heu' || art === 'kuh' ? { r: 1.6, h: 2, stoss: art } : art === 'wagen' ? { r: 2, h: 2.5, stoss: 'wagen' } : art === 'mast' ? { r: .6, h: 8, stoss: 'mast' } : {}) }); break;
      case 'drachen': this.ding('drachen', n[0], n[1], { r: 1.2, h: n[2], hoehe: n[2], stoss: 'draht' }); break; case 'zug': this.ding('zug', n[0], n[1], { a: g(2), w: 3, l: 84, h: 4, stoss: 'haus' }); break; case 'pylon': this.ding('pylon', n[0], n[1], { r: 1, h: 15, stoss: 'mast' }); break; 
      case 'zeche': this.ding('zeche', n[0], n[1], { a: g(2), w: 26, l: 50, h: 30, stoss: 'haus' }); break; case 'halde': this.ding('halde', n[0], n[1], { r: n[2] * .9, h: n[2] * .8, hoehe: n[2], stoss: 'halde' }); break;
      case 'ruinen': { const [x, y, rad, k] = n, ST = this.strassen(x, y, rad + 130); for (let i = 0, t = 0; i < k && t < k * 9; t++) { const a = R() * TAU_, d = Math.sqrt(R()) * rad, X = x + Math.sin(a) * d, Y = y + Math.cos(a) * d, l = this.naechste(X, Y, ST); if (l.d < 8 || l.d > 60 || GRUND[this.grund(X, Y)]?.hart) continue; this.ding('ruine', X, Y, { a: l.a, w: rr(8, 11), l: rr(10, 15), h: 4.5, stoss: 'haus' }); i++; } break; }
      case 'stuempfe': { const [x, y, rad, k] = n; for (let i = 0; i < k; i++) { const a = R() * TAU_, d = Math.sqrt(R()) * rad; this.ding('stumpf', x + Math.sin(a) * d, y + Math.cos(a) * d, { z: R(), r: .5, h: 5, stoss: 'baum' }); } break; }
      case 'ballon': this.ding('ballon', n[0], n[1], { a: g(4), r: 4, h: n[2] + 6, hoehe: n[2], wort: r[3], stoss: 'ballon' }); break; case 'batterie': case 'flakstand': case 'lkw': case 'krankenwagen': case 'feuerschiff': case 'boje': case 'kran': case 'leuchtturm': case 'lampe': case 'scheinwerfer': this.ding(art, n[0], n[1], { a: g(2), ...({ feuerschiff: { r: 9, h: 17, stoss: 'schiff' }, kran: { r: 3, h: 20, stoss: 'haus' }, leuchtturm: { r: 4, h: 27, stoss: 'haus' }, lkw: { r: 2.5, h: 3, stoss: 'wagen' }, krankenwagen: { r: 2.5, h: 3, stoss: 'wagen' } })[art] }); break;
      case 'dampfer': case 'kriegsschiff': this.ding(art, n[0], n[1], { a: g(2), w: 11, l: n[3] || (art === 'dampfer' ? 90 : 78), h: 14, wort: r[4], stoss: 'schiff' }); break; case 'mole': this.ding('mole', n[0], n[1], { w: n[2], l: n[3], a: g(4), h: 5, stoss: 'haus' }); break;
      case 'tank': case 'rettung': case 'lager': case 'dom': case 'turmbruecke': case 'bruecke': case 'gewehre': case 'schanze': case 'kreuzzelt': case 'basilika': case 'rotefahne': { const lang = art === 'lager' || art === 'bruecke'; this.ding(art, n[0], n[1], { a: g(lang ? 4 : 2), z: R(), wort: r[3], ...STEHT_[art], ...(lang ? { w: n[2], l: n[3], stoss: 'haus' } : {}) }); break; }
      default: if (!MASCHINEN[art]) throw new Error('Ding unbekannt: ' + z); this.ding('maschine', n[0], n[1], { a: g(2), bau: MASCHINEN[art].bild, r: art === 'riese' ? 14 : MASCHINEN[art].spann > 20 ? 10 : 5, h: 3.4, stoss: 'maschine' }); } }
    /* Wälder: dicht am Rand, innen lockerer (den Rest druckt der Boden). Baumschläge stehen als Kiefern, das ist Brandenburg */
    if (!this.D.flach) for (const f of this.fl) if (f.art === 'wald') { const [x0, y0, x1, y1] = f.b, st = 23; for (let x = x0; x < x1; x += st) for (let y = y0; y < y1; y += st) { const X = x + rr(-9, 9), Y = y + rr(-9, 9); if (!drin(f.p, X, Y) || this.grund(X, Y) !== 'wald') continue; const e = anLinie([...f.p, f.p[0], f.p[1]], X, Y); if (e > 60 && R() < .5 || e > 26 && R() > (this.D.dichte || 1)) continue; this.baum(X, Y, rr(.75, 1.1), R() < .74 ? 'kiefer' : 'baum'); } }
    /* Hocken auf abgeernteten Feldern und einzelne Feldbäume entstehen im Umkreis der Orte von selbst (feldDinge) */
    const [x0, y0, x1, y1] = this.D.rand; if (this.frucht.includes('hocken')) for (let x = x0; x < x1; x += 17) for (let y = y0; y < y1; y += 13) { const f = this.flur(x, y); if (this.streifen(f, x, y) !== 'hocken' || this.grundOhneFeld(x, y)) continue; this.ding('hocke', x + rr(-2, 2), y + rr(-2, 2), { a: f.a }); }
    if (!this.D.meer) for (let i = 0; i < (x1 - x0) * (y1 - y0) / 52000 * (this.D.baeume ?? 1); i++) { const x = rr(x0, x1), y = rr(y0, y1); if (!this.grundOhneFeld(x, y)) this.baum(x, y, rr(.6, 1)); }
  }
  grundOhneFeld(x, y) { return !!this.linie(x, y, 4) || this.fl.some(f => x > f.b[0] && x < f.b[2] && y > f.b[1] && y < f.b[3] && drin(f.p, x, y)); }
  /* Straßenstücke um einen Ort, für die Häuser an der Straße */
  strassen(x, y, r) { const o = []; for (const l of this.li) if (l.art === 'strasse' || l.art === 'weg') for (let i = 0; i + 3 < l.p.length; i += 2) if (Math.hypot(l.p[i] - x, l.p[i + 1] - y) < r) o.push([l.p[i], l.p[i + 1], l.p[i + 2] - l.p[i], l.p[i + 3] - l.p[i + 1]]); return o; }
  naechste(x, y, L) { let d = 1e9, a = 0; for (const [ax, ay, dx, dy] of L) { const t = lage(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), q = Math.hypot(x - ax - dx * t, y - ay - dy * t); if (q < d) { d = q; a = Math.atan2(dx, dy) + Math.PI / 2; } } return { d, a }; }
}

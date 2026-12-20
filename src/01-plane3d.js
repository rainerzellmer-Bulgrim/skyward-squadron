/* ===== PLANE3D: Vorgerenderte Flugzeug-Sprites aus einem prozeduralen 3D-Modell.
   Ein kleiner Software-Renderer (Z-Puffer, Schattenkarte, Umgebungsverdeckung, Supersampling)
   erzeugt daraus Bilder für jede Neigungsstufe. Läuft im Browser und in Node, ohne Abhängigkeiten. */
function plane3dModule(root) {
'use strict';

/* ---------- Mathe ---------- */
const PI = Math.PI, TAU = 2 * PI;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (e0, e1, x) => { let t = (x - e0) / (e1 - e0); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
const lin = h => { const v = parseInt(h.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255].map(c => Math.pow(c, 2.2)); };
const norm3 = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

function hash3(x, y, z) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296;
}
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const a = hash3(xi, yi, zi), b = hash3(xi + 1, yi, zi), c = hash3(xi, yi + 1, zi), d = hash3(xi + 1, yi + 1, zi);
  const e = hash3(xi, yi, zi + 1), f = hash3(xi + 1, yi, zi + 1), g = hash3(xi, yi + 1, zi + 1), h = hash3(xi + 1, yi + 1, zi + 1);
  return mix(mix(mix(a, b, u), mix(c, d, u), v), mix(mix(e, f, u), mix(g, h, u), v), w);
}
/* monotone kubische Spline durch Stützpunkte [[t,wert],...] */
function spline(pts) {
  const n = pts.length, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return x => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}
/* NACA-Profil: halbe Dicke je Einheit Dickenverhältnis (hinten geschlossen) */
const naca = v => 5 * (0.2969 * Math.sqrt(v) - 0.1260 * v - 0.3516 * v * v + 0.2843 * v * v * v - 0.1036 * v * v * v * v);

/* ---------- Dreiecksnetz aus Parameterflächen ---------- */
class Mesh {
  constructor() { this.P = []; this.N = []; this.A = []; this.T = []; this.TP = []; }
  /* f(u,v) -> [x,y,z,pa,pb]; Normalen per Differenzen, Ausrichtung über hint(p) (zeigt nach außen) */
  surf(f, nu, nv, part, o = {}) {
    const e = 1e-4, base = this.P.length / 3, wrap = !!o.wrap, nvv = wrap ? nv : nv + 1;
    const um = o.um || (u => u), vm = o.vm || (v => v);
    const nrm = (u, v) => {
      const uu = clamp(u, 3e-4, 1 - 3e-4), vv = wrap ? v : clamp(v, 3e-4, 1 - 3e-4);
      const a = f(uu + e, vv), b = f(uu - e, vv), c = f(uu, vv + e), d = f(uu, vv - e);
      const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
      return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    };
    let flip = false;
    if (o.hint) { const p = f(0.5, 0.5), n = nrm(0.5, 0.5), h = o.hint(p); flip = n[0] * h[0] + n[1] * h[1] + n[2] * h[2] < 0; }
    for (let i = 0; i <= nu; i++) {
      const u = um(i / nu);
      for (let j = 0; j < nvv; j++) {
        const v = vm(j / nv), p = f(u, v), n = nrm(u, v);
        let l = Math.hypot(n[0], n[1], n[2]) || 1; if (flip) l = -l;
        let nx = n[0] / l, ny = n[1] / l, nz = n[2] / l;
        if (o.curv) { ny *= o.curv; const q = Math.hypot(nx, ny, nz); nx /= q; ny /= q; nz /= q; }
        this.P.push(p[0], p[1], p[2]); this.N.push(nx, ny, nz); this.A.push(p[3] ?? u, p[4] ?? v);
      }
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const j1 = wrap ? (j + 1) % nv : j + 1;
      const a = base + i * nvv + j, b = base + (i + 1) * nvv + j, c = base + (i + 1) * nvv + j1, d = base + i * nvv + j1;
      this.T.push(a, b, c, a, c, d); this.TP.push(part, part);
    }
  }
  ellipsoid(c, r, part, nu = 10, nv = 18) {
    this.surf((u, v) => { const th = u * PI, ph = v * TAU; return [c[0] + r[0] * Math.sin(th) * Math.cos(ph), c[1] + r[1] * Math.sin(th) * Math.sin(ph), c[2] - r[2] * Math.cos(th), u, v]; },
      nu, nv, part, { wrap: true, hint: p => [p[0] - c[0], p[1] - c[1], p[2] - c[2]] });
  }
  cylY(x, z, y0, y1, r, part, nv = 10) {
    this.surf((u, v) => { const a = v * TAU; return [x + r * Math.cos(a), mix(y0, y1, u), z + r * Math.sin(a), u, v]; },
      2, nv, part, { wrap: true, hint: p => [p[0] - x, 0, p[2] - z] });
  }
  finish() { return { P: new Float32Array(this.P), N: new Float32Array(this.N), A: new Float32Array(this.A), T: new Uint32Array(this.T), TP: new Uint8Array(this.TP) }; }
}

/* Tragflächen-Grundriss: gerade Hinterkante, verjüngte Vorderkante, elliptisch gerundete Spitze */
function chordAt(G, u) { let c = mix(G.cr, G.ct, u); if (u > G.u0) { const k = (u - G.u0) / (1 - G.u0); c *= Math.sqrt(Math.max(0, 1 - k * k)); } return c; }
function midAt(G, u) { return mix(G.le0, G.le1, u) - mix(G.cr, G.ct, u) / 2; }
function wingSurf(G, side, top) {
  return (u, v) => {
    const uu = u > 1 ? 1 : u, vv = clamp(v, 0, 1), x = uu * G.span, c = chordAt(G, uu), y = midAt(G, uu) + c / 2 - vv * c;
    const yt = naca(vv) * mix(G.t0, G.t1, uu) * c, zc = G.z0 + x * Math.tan(G.dih) + G.camber * c * 4 * vv * (1 - vv);
    return [side * x, y, top ? zc + yt : zc - yt, uu, vv];
  };
}
function finSurf(G, side) {
  return (u, v) => {
    const uu = u > 1 ? 1 : u, vv = clamp(v, 0, 1), c = chordAt(G, uu), y = midAt(G, uu) + c / 2 - vv * c;
    return [side * naca(vv) * G.t0 * c, y, mix(G.z0, G.z1, uu), uu, vv];
  };
}

/* ---------- Teile-Kennungen ---------- */
const FUSE = 1, WTOP = 2, WBOT = 3, STOP = 4, SBOT = 5, FIN = 6, GLASS = 7, SPIN = 8, EXH = 9, GUN = 10, HELM = 11, BODY = 12, DARK = 13, ARMOR = 14;

/* ---------- Modell: HORNET ---------- */
function buildHornet() {
  const F = {
    y0: -4.9, y1: 3.95,
    W: spline([[0, .10], [.06, .20], [.2, .40], [.38, .62], [.52, .80], [.62, .88], [.72, .90], [.82, .84], [.91, .72], [.97, .60], [1, .53]]),
    H: spline([[0, .14], [.06, .24], [.2, .45], [.38, .66], [.52, .80], [.62, .86], [.72, .86], [.82, .80], [.91, .70], [.97, .60], [1, .53]]),
    Z: spline([[0, .30], [.2, .18], [.4, .05], [.6, 0], [1, 0]]),
  };
  F.t = y => (y - F.y0) / (F.y1 - F.y0);
  F.top = y => { const t = clamp(F.t(y), 0, 1); return F.Z(t) + F.H(t); };
  const WG = { span: 5.7, cr: 2.7, ct: 1.6, le0: 1.75, le1: 0.85, u0: 0.86, t0: 0.15, t1: 0.09, z0: -0.40, dih: 5.5 * PI / 180, camber: 0.02 };
  const ST = { span: 2.15, cr: 1.35, ct: 0.80, le0: -3.35, le1: -3.85, u0: 0.62, t0: 0.10, t1: 0.08, z0: 0.22, dih: 2 * PI / 180, camber: 0 };
  const FI = { span: 1, cr: 1.85, ct: 0.75, le0: -3.0, le1: -4.0, u0: 0.55, t0: 0.10, z0: 0.25, z1: 1.72 };
  const CA = {
    yf: 1.45, yb: -0.75, embed: 0.10,
    W: spline([[0, .34], [.12, .46], [.3, .50], [.5, .48], [.7, .40], [.88, .24], [1, .04]]),
    H: spline([[0, .06], [.12, .42], [.25, .54], [.45, .55], [.65, .47], [.85, .27], [1, .03]]),
  };
  const m = new Mesh();
  const sp = 1.8;
  // Rumpf (Superellipsen-Querschnitte)
  m.surf((u, v) => {
    const y = mix(F.y0, F.y1, u), w = F.W(u), h = F.H(u), zc = F.Z(u), a = v * TAU, ca = Math.cos(a), sa = Math.sin(a), e = 2 / 2.3;
    return [w * Math.sign(ca) * Math.pow(Math.abs(ca), e), y, zc + h * Math.sign(sa) * Math.pow(Math.abs(sa), e), u, v];
  }, 110, 56, FUSE, { wrap: true, hint: p => [p[0], 0, p[2] - F.Z(clamp(F.t(p[1]), 0, 1))] });
  // Tragflächen, Höhenleitwerk, Seitenleitwerk
  const um = u => 1 - Math.pow(1 - u, 2), vm = v => 0.5 - 0.5 * Math.cos(PI * v);
  for (const s of [1, -1]) {
    m.surf(wingSurf(WG, s, true), 56, 30, WTOP, { um, vm, curv: 2.4, hint: () => [0, 0, 1] });
    m.surf(wingSurf(WG, s, false), 40, 20, WBOT, { um, vm, hint: () => [0, 0, -1] });
    m.surf(wingSurf(ST, s, true), 28, 18, STOP, { um, vm, curv: 2.4, hint: () => [0, 0, 1] });
    m.surf(wingSurf(ST, s, false), 20, 12, SBOT, { um, vm, hint: () => [0, 0, -1] });
    m.surf(finSurf(FI, s), 26, 18, FIN, { um, vm, hint: () => [s, 0, 0] });
  }
  // Kabinenhaube (transparent)
  m.surf((u, v) => {
    const y = mix(CA.yf, CA.yb, u), w = CA.W(u), h = CA.H(u), zb = F.top(y) - CA.embed, a = v * PI;
    return [w * Math.cos(a), y, zb + h * Math.sin(a), u, v];
  }, 44, 28, GLASS, { hint: () => [0, 0, 1] });
  // Propellerhaube
  m.surf((u, v) => {
    const y = mix(3.90, 4.86, u), r = 0.47 * Math.pow(Math.max(0, 1 - Math.pow(u, sp)), 0.55), a = v * TAU;
    return [r * Math.cos(a), y, r * Math.sin(a), u, v];
  }, 22, 32, SPIN, { wrap: true, hint: p => [p[0], 0.2, p[2]] });
  // Auspuffstutzen
  for (const s of [1, -1]) for (let i = 0; i < 5; i++) {
    const y = 2.25 + i * 0.24, t = F.t(y);
    m.ellipsoid([s * (F.W(t) * 0.97 + 0.02), y, 0.13], [0.06, 0.1, 0.05], EXH, 6, 10);
  }
  // Bordkanonen und Staurohr
  const guns = [];
  for (const s of [1, -1]) for (const u of [0.37, 0.42, 0.47]) {
    const x = u * WG.span, yle = midAt(WG, u) + chordAt(WG, u) / 2, z = WG.z0 + x * Math.tan(WG.dih) + 0.01;
    m.cylY(s * x, z, yle - 0.2, yle + 0.30, 0.04, GUN, 8);
    guns.push([s * x, yle + 0.32, z]);
  }
  { const u = 0.76, x = u * WG.span, yle = midAt(WG, u) + chordAt(WG, u) / 2; m.cylY(x, WG.z0 + x * Math.tan(WG.dih), yle - 0.1, yle + 0.48, 0.02, DARK, 6); }
  // Pilot, Kopfpanzer, Antennenmast
  const yh = 0.22, zt = F.top(yh);
  m.ellipsoid([0, -0.02, zt - 0.02], [0.40, 0.22, 0.17], BODY, 8, 16);
  m.ellipsoid([0, -0.22, zt + 0.14], [0.22, 0.05, 0.20], ARMOR, 6, 12);
  m.ellipsoid([0, yh, zt + 0.15], [0.205, 0.235, 0.215], HELM, 10, 18);
  m.ellipsoid([0, -1.06, F.top(-1.06) + 0.16], [0.026, 0.09, 0.2], DARK, 6, 10);

  const mesh = m.finish();
  const tipY = midAt(WG, 1), tipZ = WG.z0 + WG.span * Math.tan(WG.dih);
  return {
    ...mesh, F, WG, ST, FI, CA, radius: 6.3,
    // Ankerpunkte für animierte Ebenen (Modellraum)
    anchors: {
      prop: [0, 3.98, 0], propR: 1.55,
      navL: [-WG.span + 0.04, tipY, tipZ], navR: [WG.span - 0.04, tipY, tipZ], tail: [0, -4.82, 1.55],
      guns,
      exh: [1, -1].flatMap(s => [0, 1, 2, 3, 4].map(i => { const y = 2.25 + i * 0.24; return [s * (F.W(F.t(y)) + 0.1), y - 0.05, 0.13]; })),
    },
  };
}

/* ---------- Lackierung „Hornet“ ---------- */
const COL = {
  al: lin('#b7c2ce'), yel: lin('#ffc22e'), blk: lin('#17191e'), navy: lin('#1b2741'), blue: lin('#2556ab'),
  white: lin('#eef1f4'), cock: lin('#262d2a'), gun: lin('#2b2e33'), soot: lin('#221d19'), under: lin('#a9b8c7'),
  leather: lin('#5f3c25'), olive: lin('#4a5236'), red: lin('#ff2a2a'), green: lin('#22d35e'), steel: lin('#5a4a3e'),
};
const M = { r: 0, g: 0, b: 0, metal: 0, gloss: 40, spec: 0.4, emit: 0 };
function setC(c) { M.r = c[0]; M.g = c[1]; M.b = c[2]; M.emit = 0; }
function mulC(k) { M.r *= k; M.g *= k; M.b *= k; }
function mixC(c, t) { M.r = mix(M.r, c[0], t); M.g = mix(M.g, c[1], t); M.b = mix(M.b, c[2], t); }
function paint(c, gloss = 70, spec = 0.3) { setC(c); M.metal = 0; M.gloss = gloss; M.spec = spec; }
function metal(c, gloss = 70, spec = 0.8) { setC(c); M.metal = 1; M.gloss = gloss; M.spec = spec; }
const line = (d, w) => 1 - sstep(w * 0.45, w, Math.abs(d));
const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
const FS = [-3.95, -2.95, -1.85, -0.78, 1.42, 2.02, 2.95, 3.50];
const LW = 0.034;

function livery(mdl, part, pa, pb, x, y, z) {
  let pl = 0; // Blechfugen-Stärke
  switch (part) {
    case FUSE: {
      const F = mdl.F, t = pa, a = pb * TAU, sa = Math.sin(a), ca = Math.cos(a), r = (F.W(t) + F.H(t)) / 2;
      let ri = 0; for (const s of FS) if (y > s) ri++;
      const sec = Math.floor((pb * 8 + 0.5) % 8);
      metal(COL.al, 55, 0.85);
      mulC(0.9 + 0.16 * hash3(ri, sec, 3));
      mulC(0.95 + 0.1 * vnoise(x * 2.5 + 11, y * 0.35, z * 2.5));
      // Fugen
      let dy = 9; for (const s of FS) dy = Math.min(dy, Math.abs(y - s));
      pl = line(dy, LW);
      if (y > -3.95 && y < 3.5) {
        for (const a0 of [0.62, PI - 0.62, -0.5, PI + 0.5]) { let da = Math.abs(((a - a0 + PI) % TAU + TAU) % TAU - PI); pl = Math.max(pl, line(da * r, LW)); }
      }
      // Nieten neben den Fugen
      const rv = Math.abs(dy - 0.06); if (rv < 0.02 && dy < 0.1) { const al = a * r / 0.085; const f = (al - Math.round(al)) * 0.085; if (Math.hypot(f, rv) < 0.014) mulC(1.1); }
      // Cockpit-Ausschnitt
      if (y > -0.64 && y < 1.36 && sa > 0.3) { const s = (mdl.CA.yf - y) / (mdl.CA.yf - mdl.CA.yb), wc = mdl.CA.W(clamp(s, 0, 1)) - 0.05; if (Math.abs(x) < wc) { paint(COL.cock, 10, 0.1); if (y > 1.05) mulC(0.55); return finish(0); } }
      // Blendschutz vor der Haube
      if (y > 1.40 && y < 3.50) { const half = mix(0.5, 0.3, (y - 1.4) / 2.1); if (Math.abs(a - PI / 2) < half) { paint(COL.navy, 12, 0.18); mulC(0.95 + 0.1 * vnoise(x * 6, y * 6, 1)); } }
      // Motorhaube: gelber Ring mit schwarzer Zierlinie
      if (y > 3.56) paint(COL.yel, 55, 0.5); else if (y > 3.50) paint(COL.blk, 40, 0.4);
      // Hornissen-Streifen am Heck
      if (y > -2.95 && y < -1.85) { const k = Math.floor((y + 2.95) / 0.22); paint(k % 2 ? COL.blk : COL.yel, 50, 0.45); }
      // Ruß hinter den Auspuffstutzen
      const side = sstep(0.35, 0.8, Math.abs(ca)), band = sstep(-0.25, 0.0, z) * (1 - sstep(0.32, 0.6, z));
      const soot = side * band * sstep(0.3, 2.2, y) * (1 - sstep(3.25, 3.4, y)) * (0.45 + 0.7 * vnoise(z * 10 + 3, y * 0.9, x));
      if (soot > 0.01) { mixC(COL.soot, clamp(soot, 0, 0.92)); M.metal *= 1 - soot * 0.8; M.gloss = mix(M.gloss, 12, soot); M.spec *= 1 - soot * 0.7; }
      break;
    }
    case WTOP: case WBOT: case STOP: case SBOT: case FIN: {
      const G = part === FIN ? mdl.FI : part <= WBOT ? mdl.WG : mdl.ST, u = pa, v = pb, c = chordAt(G, u), X = part === FIN ? z : Math.abs(x);
      const span = part === FIN ? 1 : G.span, sx = u * (part === FIN ? (G.z1 - G.z0) : span), vy = v * c, left = x < 0;
      const top = part === WTOP || part === STOP || part === FIN;
      const GL = top ? 110 : 35, SP = top ? 0.2 : 0.35, coat = c => paint(c, GL, SP);
      if (top) { coat(COL.blue); mulC(0.92 + 0.12 * vnoise(X * 1.4, y * 1.4, part)); }
      else coat(COL.under);
      const tipU = part === FIN ? 0.84 : part <= WBOT ? 0.865 : 0.8;
      if (u > tipU) coat(COL.yel);
      if (Math.abs(u - tipU) * span < 0.022 && top) coat(COL.blk);
      if (part === WTOP) {
        // Staffel-Emblem: gelber Ring, dunkle Scheibe, weißer Winkel
        const ex = 3.45, ue = ex / G.span, ey = midAt(G, ue), dx = X - ex, dy = y - ey, rr = Math.hypot(dx, dy);
        if (rr < 0.62) {
          if (rr > 0.51) coat(COL.yel); else if (rr > 0.48) coat(COL.white); else coat(COL.navy);
          const dch = Math.min(segDist(dx, dy, -0.29, -0.17, 0, 0.19), segDist(dx, dy, 0, 0.19, 0.29, -0.17));
          if (rr < 0.48 && dch < 0.075) coat(COL.white);
        }
        // Querruder, Landeklappen, Holme, Rippen, Waffenschacht, Laufsteg
        const sxA0 = 0.53 * span, sxA1 = tipU * span, sxF0 = 0.16 * span;
        if (X > sxA0 && X < sxA1) { pl = Math.max(pl, line((v - 0.74) * c, LW)); if (v > 0.74) { pl = Math.max(pl, line(X - sxA0, LW), line(X - sxA1, LW)); const rb = X / 0.2; if (Math.abs(rb - Math.round(rb)) * 0.2 < 0.012) mulC(0.94); } }
        if (X > sxF0 && X < sxA0) { pl = Math.max(pl, line((v - 0.76) * c, LW)); if (v > 0.76) pl = Math.max(pl, line(X - sxF0, LW)); }
        if (v > 0.13 && v < 0.64) { for (const rx of [1.25, 2.05, 2.95, 3.95, 4.75]) pl = Math.max(pl, 0.45 * line(X - rx, LW)); }
        if (X < sxA1) pl = Math.max(pl, 0.45 * line((v - 0.14) * c, LW), 0.45 * line((v - 0.63) * c, LW));
        if (X > 1.9 && X < 2.85 && v > 0.17 && v < 0.46) pl = Math.max(pl, line(X - 1.9, LW), line(X - 2.85, LW), line((v - 0.17) * c, LW), line((v - 0.46) * c, LW));
        if (X > 0.95 && X < 1.55 && v > 0.32 && v < 0.70) { mulC(0.93); pl = Math.max(pl, 0.5 * line(X - 1.55, LW), 0.5 * line((v - 0.32) * c, LW), 0.5 * line((v - 0.70) * c, LW)); }
                // abgeplatzter Lack an der Vorderkante
        if (vy < 0.045 && u < tipU && vnoise(X * 9, y * 9, 1) > 0.76) metal(COL.al, 60, 0.8);
        // Landescheinwerfer (links) und Positionslichter
        if (left) { const q = Math.hypot((X - 1.78) / 0.17, vy / 0.12); if (q < 1) { metal(lin('#e8eef5'), 160, 1.4); if (q > 0.78) mulC(0.45); } }
        if (Math.hypot(X - G.span, y - midAt(G, 1)) < 0.2) { paint(left ? COL.red : COL.green, 120, 1.0); M.emit = 0.35; }
      }
      if (part === STOP) { pl = Math.max(pl, line((v - 0.64) * c, LW)); if (u > 0.15 && u < 0.42 && v > 0.86) pl = Math.max(pl, line((u - 0.15) * span, LW), line((u - 0.42) * span, LW), line((v - 0.86) * c, LW)); }
      if (part === FIN) { pl = Math.max(pl, line((v - 0.58) * c, LW)); if (u > 0.93 && v > 0.8) coat(COL.white); }
      break;
    }
    case SPIN: { paint(COL.yel, 70, 0.7); if (pa < 0.05) paint(COL.blk, 40, 0.4); else if (pa > 0.9) paint(COL.white, 70, 0.7); break; }
    case EXH: { metal(COL.steel, 30, 0.45); mulC(0.7); if (y < (Math.round((y - 2.25) / 0.24) * 0.24 + 2.25) - 0.04) mulC(0.35); break; }
    case GUN: metal(COL.gun, 70, 0.8); break;
    case HELM: { paint(COL.leather, 22, 0.25); if (y > 0.3 && z > 0.98) { paint(lin('#2a3540'), 140, 1.1); } break; }
    case BODY: paint(COL.olive, 10, 0.1); break;
    case ARMOR: paint(lin('#3b3f44'), 30, 0.3); break;
    case DARK: paint(COL.blk, 40, 0.4); break;
    default: paint([0.5, 0.5, 0.5]);
  }
  return finish(pl);
}
function finish(pl) { if (pl > 0) { mulC(1 - 0.5 * pl); M.gloss = mix(M.gloss, 8, pl * 0.6); } return M; }

/* ---------- Licht und Umgebung ---------- */
const LD = norm3([-0.52, 0.42, 0.75]);            // Richtung zur Sonne (oben links)
const LU = norm3(cross([0, 0, 1], LD)), LVv = cross(LD, LU);
const LOOK = { sun: 2.1, metEnv: 1.0, metDif: 0.34, sheen: 0, horizon: 1.35, zenith: [0.25, 0.41, 0.72], sea: [0.02, 0.11, 0.17], blue: '#284b90', al: '#b7c2ce' };
const SUN = [2.05, 1.96, 1.78];
const CAM = [0, -3.5, 24];                        // nur für Glanzlichter: leichte Perspektive
const E = [0, 0, 0];
function env(rx, ry, rz) {
  const sd = Math.max(0, rx * LD[0] + ry * LD[1] + rz * LD[2]);
  if (rz >= 0) {
    const t = Math.pow(rz, 0.5);
    const hz = LOOK.horizon, zn = LOOK.zenith; E[0] = mix(hz * 0.93, zn[0], t); E[1] = mix(hz, zn[1], t); E[2] = mix(hz * 1.07, zn[2], t);
    const az = Math.atan2(ry, rx), cl = sstep(0.42, 0.08, Math.abs(rz - 0.26)) * sstep(0.35, 0.75, vnoise(az * 3 + 7, 0, 0));
    E[0] += 0.45 * cl; E[1] += 0.45 * cl; E[2] += 0.45 * cl;
  } else {
    const t = Math.pow(-rz, 0.6);
    const se = LOOK.sea; E[0] = mix(se[0] * 6, se[0], t); E[1] = mix(se[1] * 2.6, se[1], t); E[2] = mix(se[2] * 2.3, se[2], t);
  }
  const g = Math.pow(sd, 700) * 60 + Math.pow(sd, 30) * 0.7;
  E[0] += g; E[1] += g * 0.97; E[2] += g * 0.9;
  return E;
}
const aces = x => clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0, 1);

/* ---------- Rasterisierung (Sichtbarkeitspuffer) ---------- */
function raster(T, TP, X, Y, Z, W, H, zb, tb, b0, b1, accept, depthBelow, x0b = 0, y0b = 0, bw = W) {
  for (let k = 0, tri = 0; k < T.length; k += 3, tri++) {
    if (!accept(TP[tri])) continue;
    const i0 = T[k], i1 = T[k + 1], i2 = T[k + 2];
    const xa = X[i0], ya = Y[i0], xb = X[i1], yb = Y[i1], xc = X[i2], yc = Y[i2];
    const area = (xb - xa) * (yc - ya) - (xc - xa) * (yb - ya);
    if (area > -1e-9 && area < 1e-9) continue;
    const ia = 1 / area, za = Z[i0], zbv = Z[i1], zc = Z[i2];
    const minx = Math.max(x0b, Math.floor(Math.min(xa, xb, xc))), maxx = Math.min(x0b + bw - 1, Math.ceil(Math.max(xa, xb, xc)));
    const miny = Math.max(y0b, Math.floor(Math.min(ya, yb, yc))), maxy = Math.min(H - 1, Math.ceil(Math.max(ya, yb, yc)));
    for (let py = miny; py <= maxy; py++) {
      const fy = py + 0.5;
      for (let px = minx; px <= maxx; px++) {
        const fx = px + 0.5;
        const w0 = ((xb - fx) * (yc - fy) - (xc - fx) * (yb - fy)) * ia; if (w0 < -1e-6) continue;
        const w1 = ((xc - fx) * (ya - fy) - (xa - fx) * (yc - fy)) * ia; if (w1 < -1e-6) continue;
        const w2 = 1 - w0 - w1; if (w2 < -1e-6) continue;
        const z = w0 * za + w1 * zbv + w2 * zc, gi = py * W + px, li = (py - y0b) * bw + (px - x0b);
        if (z > zb[li] && (!depthBelow || z > depthBelow[gi] - 1e-4)) { zb[li] = z; if (tb) { tb[li] = tri; b0[li] = w0; b1[li] = w1; } }
      }
    }
  }
}

/* ---------- Renderer ---------- */
/* o: { w, h, scale (Pixel je Einheit), ss (Supersampling), roll (Bogenmaß), cx, cy, ao, outline } */
function setLook(l) { Object.assign(LOOK, l || {}); const k = LOOK.sun; SUN[0] = k; SUN[1] = k * 0.956; SUN[2] = k * 0.868; COL.blue = lin(LOOK.blue); COL.al = lin(LOOK.al); }
function render(mdl, o) {
  setLook(o.look);
  const ss = o.ss || 3, w = o.w, h = o.h, W = w * ss, H = h * ss, sc = o.scale * ss;
  const cx = (o.cx ?? w / 2) * ss, cy = (o.cy ?? h / 2) * ss, roll = o.roll || 0, cr = Math.cos(roll), sr = Math.sin(roll);
  const { P, N, A, T, TP } = mdl, nV = P.length / 3;
  const X = new Float32Array(nV), Y = new Float32Array(nV), Z = new Float32Array(nV), RX = new Float32Array(nV), NX = new Float32Array(nV), NZ = new Float32Array(nV);
  const SU = new Float32Array(nV), SV = new Float32Array(nV), SD = new Float32Array(nV);
  const smR = o.shadowRes || 512, smE = mdl.radius, smS = smR / (2 * smE);
  for (let i = 0; i < nV; i++) {
    const x = P[3 * i], y = P[3 * i + 1], z = P[3 * i + 2], xr = x * cr + z * sr, zr = -x * sr + z * cr;
    RX[i] = xr; X[i] = cx + xr * sc; Y[i] = cy - y * sc; Z[i] = zr;
    const nx = N[3 * i], nz = N[3 * i + 2]; NX[i] = nx * cr + nz * sr; NZ[i] = -nx * sr + nz * cr;
    SU[i] = (xr * LU[0] + y * LU[1] + zr * LU[2] + smE) * smS; SV[i] = (smE - (xr * LVv[0] + y * LVv[1] + zr * LVv[2])) * smS;
    SD[i] = xr * LD[0] + y * LD[1] + zr * LD[2];
  }
  const opaque = p => p !== GLASS, glassOnly = p => p === GLASS;
  // Schattenkarte aus Sicht der Sonne
  const sm = new Float32Array(smR * smR).fill(-1e9);
  raster(T, TP, SU, SV, SD, smR, smR, sm, null, null, null, opaque, null);
  // Sichtbarkeitspuffer (undurchsichtig)
  const zb = new Float32Array(W * H).fill(-1e9), tb = new Int32Array(W * H).fill(-1), b0 = new Float32Array(W * H), b1 = new Float32Array(W * H);
  raster(T, TP, X, Y, Z, W, H, zb, tb, b0, b1, opaque, null);
  // Glas: eigener Puffer nur im Umriss der Haube
  let gx0 = W, gy0 = H, gx1 = 0, gy1 = 0;
  for (let k = 0, tri = 0; k < T.length; k += 3, tri++) if (TP[tri] === GLASS) for (let j = 0; j < 3; j++) { const i = T[k + j]; gx0 = Math.min(gx0, X[i]); gx1 = Math.max(gx1, X[i]); gy0 = Math.min(gy0, Y[i]); gy1 = Math.max(gy1, Y[i]); }
  gx0 = Math.max(0, Math.floor(gx0)); gy0 = Math.max(0, Math.floor(gy0)); gx1 = Math.min(W - 1, Math.ceil(gx1)); gy1 = Math.min(H - 1, Math.ceil(gy1));
  const gw = gx1 - gx0 + 1, gh = gy1 - gy0 + 1;
  const gz = new Float32Array(gw * gh).fill(-1e9), gt = new Int32Array(gw * gh).fill(-1), g0 = new Float32Array(gw * gh), g1 = new Float32Array(gw * gh);
  raster(T, TP, X, Y, Z, W, H, gz, gt, g0, g1, glassOnly, zb, gx0, gy0, gw);

  // Kern für Umgebungsverdeckung
  const aoR = (o.aoRadius || 0.42), K = o.aoTaps || 14, kern = [];
  for (let k = 0; k < K; k++) { const r = Math.sqrt((k + 0.5) / K) * aoR * sc, a = k * 2.39996323; kern.push(Math.cos(a) * r, Math.sin(a) * r); }
  const acc = new Float32Array(w * h * 4);
  const V = [0, 0, 1];
  const shadeCol = [0, 0, 0];

  function attrib(tri, w0, w1, out) { // interpoliert Normale, Modellposition, Parameter
    const k = tri * 3, i0 = T[k], i1 = T[k + 1], i2 = T[k + 2], w2 = 1 - w0 - w1;
    let nx = w0 * NX[i0] + w1 * NX[i1] + w2 * NX[i2], ny = w0 * N[3 * i0 + 1] + w1 * N[3 * i1 + 1] + w2 * N[3 * i2 + 1], nz = w0 * NZ[i0] + w1 * NZ[i1] + w2 * NZ[i2];
    const l = Math.hypot(nx, ny, nz) || 1; out.nx = nx / l; out.ny = ny / l; out.nz = nz / l;
    out.x = w0 * P[3 * i0] + w1 * P[3 * i1] + w2 * P[3 * i2]; out.y = w0 * P[3 * i0 + 1] + w1 * P[3 * i1 + 1] + w2 * P[3 * i2 + 1]; out.z = w0 * P[3 * i0 + 2] + w1 * P[3 * i1 + 2] + w2 * P[3 * i2 + 2];
    out.pa = w0 * A[2 * i0] + w1 * A[2 * i1] + w2 * A[2 * i2]; out.pb = w0 * A[2 * i0 + 1] + w1 * A[2 * i1 + 1] + w2 * A[2 * i2 + 1];
    out.wx = w0 * RX[i0] + w1 * RX[i1] + w2 * RX[i2]; out.wz = w0 * Z[i0] + w1 * Z[i1] + w2 * Z[i2];
    out.part = TP[tri];
    // Parameter der Rumpf-Naht (Winkel springt bei 1 → 0) korrigieren
    if (out.part === FUSE || out.part === SPIN) { const a0 = A[2 * i0 + 1], a1 = A[2 * i1 + 1], a2 = A[2 * i2 + 1]; if (Math.max(a0, a1, a2) - Math.min(a0, a1, a2) > 0.5) { const f = q => q < 0.5 ? q + 1 : q; out.pb = (w0 * f(a0) + w1 * f(a1) + w2 * f(a2)) % 1; } }
  }
  function shadow(wx, wy, wz, nx, ny, nz, ndl) {
    const b = 0.035 + 0.05 * (1 - ndl), px = wx + nx * 0.03, py = wy + ny * 0.03, pz = wz + nz * 0.03;
    const su = (px * LU[0] + py * LU[1] + pz * LU[2] + smE) * smS - 0.5, sv = (smE - (px * LVv[0] + py * LVv[1] + pz * LVv[2])) * smS - 0.5;
    const d = px * LD[0] + py * LD[1] + pz * LD[2] + b;
    let lit = 0; const iu = Math.round(su), iv = Math.round(sv);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const u = iu + i, v = iv + j; if (u < 0 || v < 0 || u >= smR || v >= smR || sm[v * smR + u] <= d) lit++; }
    return lit / 9;
  }
  function light(at, ao, sh, out) {
    const nx = at.nx, ny = at.ny, nz = at.nz, ndl = nx * LD[0] + ny * LD[1] + nz * LD[2];
    let vx = CAM[0] - at.wx, vy = CAM[1] - at.wy, vz = CAM[2] - at.wz; const vl = Math.hypot(vx, vy, vz); vx /= vl; vy /= vl; vz /= vl;
    const ndv = Math.max(0, nx * vx + ny * vy + nz * vz);
    const dif = Math.max(0, (ndl + 0.12) / 1.12) * sh;
    const hx = LD[0] + vx, hy = LD[1] + vy, hz = LD[2] + vz, hl = Math.hypot(hx, hy, hz), ndh = Math.max(0, (nx * hx + ny * hy + nz * hz) / hl);
    const spec = M.spec * Math.pow(ndh, M.gloss) * sh * (0.6 + M.gloss / 90) * (M.gloss < 25 ? 0.25 : 1);
    const rx = 2 * ndv * nx - vx, ry = 2 * ndv * ny - vy, rz = 2 * ndv * nz - vz, e = env(rx, ry, rz);
    const amb = 0.5 + 0.5 * nz, ar = mix(0.10, 0.36, amb), ag = mix(0.20, 0.47, amb), ab = mix(0.26, 0.66, amb);
    const aoD = 0.55 + 0.45 * ao;
    if (M.metal > 0.5) {
      const k = LOOK.metEnv * ao, kd = LOOK.metDif * aoD;
      out[0] = M.r * (e[0] * k + SUN[0] * dif * kd) + spec * SUN[0] * (0.2 + M.r);
      out[1] = M.g * (e[1] * k + SUN[1] * dif * kd) + spec * SUN[1] * (0.2 + M.g);
      out[2] = M.b * (e[2] * k + SUN[2] * dif * kd) + spec * SUN[2] * (0.2 + M.b);
    } else {
      const f = (0.04 + 0.96 * Math.pow(1 - ndv, 5)) * ao * (M.gloss > 20 ? 0.7 : 0.2);
      const sh2 = LOOK.sheen * Math.pow(ndh, 6) * sh * (M.gloss > 20 ? 1 : 0.2);
      out[0] = M.r * (SUN[0] * dif * aoD + ar * ao) + e[0] * f + (spec + sh2) * SUN[0];
      out[1] = M.g * (SUN[1] * dif * aoD + ag * ao) + e[1] * f + (spec + sh2) * SUN[1];
      out[2] = M.b * (SUN[2] * dif * aoD + ab * ao) + e[2] * f + (spec + sh2) * SUN[2];
    }
    if (M.emit) { out[0] += M.r * M.emit * 3; out[1] += M.g * M.emit * 3; out[2] += M.b * M.emit * 3; }
    return ndl;
  }
  const at = {}, ag = {}, tmp = [0, 0, 0];
  const aoK = o.aoStrength ?? 0.26, exposure = o.exposure ?? 1.0, bump = o.bump ?? 0.05;
  for (let py = 0; py < H; py++) {
    const wy = (cy - (py + 0.5)) / sc;
    for (let px = 0; px < W; px++) {
      const i = py * W + px, tri = tb[i];
      const inG = px >= gx0 && px <= gx1 && py >= gy0 && py <= gy1, gi = inG ? (py - gy0) * gw + (px - gx0) : -1, gtri = gi >= 0 ? gt[gi] : -1;
      if (tri < 0 && gtri < 0) continue;
      let r = 0, g = 0, b = 0;
      if (tri >= 0) {
        attrib(tri, b0[i], b1[i], at);
        livery(mdl, at.part, at.pa, at.pb, at.x, at.y, at.z);
        at.wy = wy;
        if (bump > 0) {
          const f = 1.7, e = 0.05, bx = at.x * f, by = at.y * f, bz = at.z * f;
          let gx = vnoise(bx + e, by, bz) - vnoise(bx - e, by, bz), gy = vnoise(bx, by + e, bz) - vnoise(bx, by - e, bz), gz = vnoise(bx, by, bz + e) - vnoise(bx, by, bz - e);
          const k = bump * (M.metal > 0.5 ? 1 : 0.6) / (2 * e), rgx = gx * cr + gz * sr, rgz = -gx * sr + gz * cr;
          const d = rgx * at.nx + gy * at.ny + rgz * at.nz;
          let nx = at.nx - k * (rgx - d * at.nx), ny = at.ny - k * (gy - d * at.ny), nz = at.nz - k * (rgz - d * at.nz); const l = Math.hypot(nx, ny, nz);
          at.nx = nx / l; at.ny = ny / l; at.nz = nz / l;
        }
        // Umgebungsverdeckung (Bildraum, normalenbezogen)
        const z0 = zb[i], ign = (52.9829189 * ((0.06711056 * px + 0.00583715 * py) % 1)) % 1, ca = Math.cos(ign * TAU), sa = Math.sin(ign * TAU);
        let occ = 0;
        for (let k = 0; k < K; k++) {
          const ox = kern[2 * k] * ca - kern[2 * k + 1] * sa, oy = kern[2 * k] * sa + kern[2 * k + 1] * ca;
          const qx = px + Math.round(ox), qy = py + Math.round(oy);
          if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
          const q = qy * W + qx; if (tb[q] < 0) continue;
          const vx = (qx - px) / sc, vy = -(qy - py) / sc, vz = zb[q] - z0, vv = vx * vx + vy * vy + vz * vz, vn = vx * at.nx + vy * at.ny + vz * at.nz;
          if (vn > 0.004) occ += vn / (vv + 0.004) * Math.max(0, 1 - vv / (aoR * aoR * 1.6));
        }
        const ao = clamp(1 - aoK * occ / K, 0, 1);
        const ndl = at.nx * LD[0] + at.ny * LD[1] + at.nz * LD[2];
        const sh = ndl > -0.1 ? shadow(at.wx, wy, at.wz, at.nx, at.ny, at.nz, Math.max(0, ndl)) : 0;
        light(at, ao, sh, tmp); r = tmp[0]; g = tmp[1]; b = tmp[2];
      }
      if (gtri >= 0) { // Kabinenhaube: Rahmen undurchsichtig, sonst Glas über dem Hintergrund
        attrib(gtri, g0[gi], g1[gi], ag); ag.wy = wy;
        const s = ag.pa, a = ag.pb * PI, frame = (s > 0.10 && s < 0.145) || a < 0.09 || a > PI - 0.09 || s < 0.025;
        const ndl = ag.nx * LD[0] + ag.ny * LD[1] + ag.nz * LD[2];
        const sh = shadow(ag.wx, wy, ag.wz, ag.nx, ag.ny, ag.nz, Math.max(0, ndl));
        if (frame) { metal(COL.al, 60, 0.9); mulC(0.85); light(ag, 1, sh, tmp); r = tmp[0]; g = tmp[1]; b = tmp[2]; }
        else {
          let vx = CAM[0] - ag.wx, vy = CAM[1] - wy, vz = CAM[2] - ag.wz; const vl = Math.hypot(vx, vy, vz); vx /= vl; vy /= vl; vz /= vl;
          const ndv = Math.max(0, ag.nx * vx + ag.ny * vy + ag.nz * vz), F = 0.06 + 0.94 * Math.pow(1 - ndv, 4), rx = 2 * ndv * ag.nx - vx, ry = 2 * ndv * ag.ny - vy, rz = 2 * ndv * ag.nz - vz, e = env(rx, ry, rz);
          const hx = LD[0] + vx, hy = LD[1] + vy, hz = LD[2] + vz, hl = Math.hypot(hx, hy, hz), ndh = Math.max(0, (ag.nx * hx + ag.ny * hy + ag.nz * hz) / hl);
          const sp = (Math.pow(ndh, 260) * 5 + Math.pow(ndh, 30) * 0.15) * sh, tr = (1 - F) * 0.72;
          r = r * tr * 0.82 + e[0] * (F + 0.05) + sp * SUN[0]; g = g * tr * 0.92 + e[1] * (F + 0.05) + sp * SUN[1]; b = b * tr + e[2] * (F + 0.05) + sp * SUN[2];
        }
      }
      const fi = (((py / ss) | 0) * w + ((px / ss) | 0)) * 4;
      acc[fi] += aces(r * exposure); acc[fi + 1] += aces(g * exposure); acc[fi + 2] += aces(b * exposure); acc[fi + 3] += 1;
    }
  }
  // Auflösen: Mittelwert der Teilproben, Gamma
  const out = new Uint8ClampedArray(w * h * 4), n2 = ss * ss;
  for (let i = 0; i < w * h; i++) {
    const c = acc[4 * i + 3]; if (!c) continue;
    out[4 * i] = 255 * Math.pow(acc[4 * i] / c, 1 / 2.2); out[4 * i + 1] = 255 * Math.pow(acc[4 * i + 1] / c, 1 / 2.2); out[4 * i + 2] = 255 * Math.pow(acc[4 * i + 2] / c, 1 / 2.2); out[4 * i + 3] = 255 * c / n2;
  }
  if (o.outline !== false) outline(out, w, h, o.outline ?? 0.35);
  // Ankerpunkte in Bildpixeln
  const tf = p => { const xr = p[0] * cr + p[2] * sr; return [(cx / ss) + xr * o.scale, (cy / ss) - p[1] * o.scale]; };
  const an = mdl.anchors;
  const anchors = { prop: tf(an.prop), propR: an.propR * o.scale, navL: tf(an.navL), navR: tf(an.navR), tail: tf(an.tail), guns: an.guns.map(tf), exh: an.exh.map(tf), scale: o.scale, roll };
  return { data: out, w, h, anchors };
}
/* dunkle Kante an der Silhouette, damit das Sprite vor jedem Hintergrund steht */
function outline(px, w, h, k) {
  const a = new Float32Array(w * h); for (let i = 0; i < w * h; i++) a[i] = px[4 * i + 3] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (a[i] <= 0) continue;
    let m = 1; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; m = Math.min(m, X < 0 || Y < 0 || X >= w || Y >= h ? 0 : a[Y * w + X]); }
    const e = (1 - m) * k; if (e > 0) { px[4 * i] *= 1 - e; px[4 * i + 1] *= 1 - e; px[4 * i + 2] *= 1 - e; }
  }
}

const api = { buildHornet, render, LOOK, PARTS: { FUSE, WTOP, GLASS } };
root.Plane3D = api;
}
plane3dModule(globalThis);

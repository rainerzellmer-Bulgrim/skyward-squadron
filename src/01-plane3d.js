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
    return [(G.x || 0) + side * naca(vv) * G.t0 * c, y, mix(G.z0, G.z1, uu), uu, vv];
  };
}

/* ---------- Teile-Kennungen ---------- */
const FUSE = 1, WTOP = 2, WBOT = 3, STOP = 4, SBOT = 5, FIN = 6, GLASS = 7, SPIN = 8, EXH = 9, GUN = 10, HELM = 11, BODY = 12, DARK = 13, ARMOR = 14, NAC = 15, POD = 16, MSL = 17, SPAT = 18, PLAIN = 19; // PLAIN: Streben und Flossen in Rumpffarbe
const rad = d => d * PI / 180;

/* ---------- Baukasten: Bauteile aus Datenblättern ---------- */
function bodyDef(B) {
  const zc = B.Z;
  return { ...B, x: B.x || 0, n: B.n || 2.2, W: spline(B.W), H: spline(B.H || B.W), Z: typeof zc === 'number' ? () => zc : spline(zc) };
}
function addBody(m, B, part, nu, nv) {
  const e = 2 / B.n;
  m.surf((u, v) => {
    const y = mix(B.y0, B.y1, u), w = B.W(u), h = B.H(u), zc = B.Z(u), a = v * TAU, ca = Math.cos(a), sa = Math.sin(a);
    return [B.x + w * Math.sign(ca) * Math.pow(Math.abs(ca), e), y, zc + h * Math.sign(sa) * Math.pow(Math.abs(sa), e), u, v];
  }, nu, nv, part, { wrap: true, hint: p => [p[0] - B.x, 0, p[2] - B.Z(clamp((p[1] - B.y0) / (B.y1 - B.y0), 0, 1))] });
}
function addSpinner(m, s) {
  const x = s.x || 0, z = s.z || 0;
  m.surf((u, v) => { const y = mix(s.y0, s.y1, u), r = s.r * Math.pow(Math.max(0, 1 - Math.pow(u, 1.8)), 0.55), a = v * TAU; return [x + r * Math.cos(a), y, z + r * Math.sin(a), u, v]; },
    22, 32, SPIN, { wrap: true, hint: p => [p[0] - x, 0.2, p[2] - z] });
}
const wingDef = G => ({ camber: 0, t1: G.t0, u0: 0.86, ...G, dih: rad(G.dih || 0) });

function build(id) {
  if (MODELS[id]) return MODELS[id].build();
  const D = SPECS[id]; if (!D) throw new Error('Unbekanntes Modell: ' + id);
  const m = new Mesh(), um = u => 1 - Math.pow(1 - u, 2), vm = v => 0.5 - 0.5 * Math.cos(PI * v);
  const F = bodyDef(D.fuse);
  F.t = y => (y - F.y0) / (F.y1 - F.y0);
  F.top = y => { const t = clamp(F.t(y), 0, 1); return F.Z(t) + F.H(t); };
  addBody(m, F, FUSE, 110, 56);
  const WG = wingDef(D.wing), ST = wingDef(D.stab), fins = (D.fins || [D.fin]).map(f => ({ u0: 0.55, t0: 0.1, x: 0, ...f }));
  for (const s of [1, -1]) {
    m.surf(wingSurf(WG, s, true), 56, 30, WTOP, { um, vm, curv: 2.4, hint: () => [0, 0, 1] });
    m.surf(wingSurf(WG, s, false), 40, 20, WBOT, { um, vm, hint: () => [0, 0, -1] });
    m.surf(wingSurf(ST, s, true), 28, 18, STOP, { um, vm, curv: 2.4, hint: () => [0, 0, 1] });
    m.surf(wingSurf(ST, s, false), 20, 12, SBOT, { um, vm, hint: () => [0, 0, -1] });
  }
  for (const FI of fins) for (const s of [1, -1]) m.surf(finSurf(FI, s), 26, 18, FIN, { um, vm, hint: () => [s, 0, 0] });
  // Kabinenhaube
  const CA = D.canopy ? { embed: 0.1, ...D.canopy, W: spline(D.canopy.W), H: spline(D.canopy.H) } : null;
  if (CA) m.surf((u, v) => {
    const y = mix(CA.yf, CA.yb, u), w = CA.W(u), h = CA.H(u), zb = F.top(y) - CA.embed, a = v * PI;
    return [w * Math.cos(a), y, zb + h * Math.sin(a), u, v];
  }, 44, 28, GLASS, { hint: () => [0, 0, 1] });
  const an = { props: [], guns: [], exh: [], jets: [], coils: [], rails: [] };
  if (D.spinner) { addSpinner(m, D.spinner); an.props.push({ p: [0, D.spinner.y0 + 0.08, 0], R: D.prop.R, n: D.prop.n, dir: 1 }); }
  // Auspuffstutzen am Rumpf
  const stacks = (E, xOf, sides) => { for (const s of sides) for (let i = 0; i < E.n; i++) { const y = E.y0 + i * E.dy, x = xOf(s, y); m.ellipsoid([x, y, E.z], [0.06, 0.1, 0.05], EXH, 6, 10); an.exh.push([x + Math.sign(x || s) * 0.08, y - 0.05, E.z]); } };
  if (D.exh) stacks(D.exh, (s, y) => s * (F.W(clamp(F.t(y), 0, 1)) * 0.97 + 0.02), [1, -1]);
  // Triebwerksgondeln (zweimotorig)
  const NCs = [];
  for (const nd of D.nac ? [].concat(D.nac) : []) {
    const N = bodyDef({ ...nd, x: 0 }); N.xa = nd.x; N.exh = nd.exh; NCs.push(N);
    for (const s of [1, -1]) {
      const B = { ...N, x: s * nd.x }; addBody(m, B, NAC, 64, 32);
      addSpinner(m, { ...nd.spinner, x: s * nd.x, z: N.Z(1) });
      an.props.push({ p: [s * nd.x, nd.spinner.y0 + 0.08, N.Z(1)], R: nd.prop.R, n: nd.prop.n, dir: s });
      if (nd.exh) stacks(nd.exh, (q, y) => s * (nd.x + N.W(clamp((y - N.y0) / (N.y1 - N.y0), 0, 1)) * 0.97 + 0.02), [s]);
    }
  }
  // Waffen und Anbauteile
  const wingZ = x => WG.z0 + Math.abs(x) * Math.tan(WG.dih), yLE = u => midAt(WG, u) + chordAt(WG, u) / 2;
  if (D.guns) for (const s of [1, -1]) for (const u of D.guns.u) {
    const x = u * WG.span, y = yLE(u), z = wingZ(x) + 0.01; m.cylY(s * x, z, y - 0.2, y + D.guns.len, 0.04, GUN, 8); an.guns.push([s * x, y + D.guns.len + 0.02, z]);
  }
  for (const g of D.noseGuns || []) { m.cylY(g.x, g.z, g.y0, g.y1, g.r || 0.05, GUN, 8); an.guns.push([g.x, g.y1 + 0.02, g.z]); }
  if (D.pitot) { const x = D.pitot.u * WG.span, y = yLE(D.pitot.u); m.cylY(x, wingZ(x), y - 0.1, y + 0.48, 0.02, DARK, 6); }
  if (D.rockets) for (const s of [1, -1]) for (const u of D.rockets.u) {
    const x = u * WG.span, yf = yLE(u) + D.rockets.fwd, L = D.rockets.len, z = wingZ(x) - 0.2;
    m.ellipsoid([s * x, yf - L / 2, z], [0.1, L / 2, 0.1], MSL, 8, 14); an.rails.push([s * x, yf, z]);
  }
  let podY = 0;
  if (D.pods) { const x = WG.span - 0.02, r = D.pods.r; podY = midAt(WG, 1) + (D.pods.dy || 0); for (const s of [1, -1]) { m.ellipsoid([s * x, podY, wingZ(x)], r, POD, 12, 20); an.coils.push([s * x, podY + r[1] * 0.92, wingZ(x)]); } }
  // Pilot, Kopfpanzer, Antennenmast
  if (D.pilot) {
    const yh = D.pilot.y, zt = F.top(yh);
    m.ellipsoid([0, yh - 0.24, zt - 0.02], [0.40, 0.22, 0.17], BODY, 8, 16);
    m.ellipsoid([0, yh - 0.44, zt + 0.14], [0.22, 0.05, 0.20], ARMOR, 6, 12);
    m.ellipsoid([0, yh, zt + 0.15], [0.205, 0.235, 0.215], HELM, 10, 18);
  }
  // zweiter Mann (Bordfunker und Heckschütze) mit beweglichem MG nach hinten
  if (D.crew2) {
    const yh = D.crew2.y, zt = F.top(yh);
    m.ellipsoid([0, yh + 0.2, zt - 0.02], [0.38, 0.22, 0.17], BODY, 8, 16);
    m.ellipsoid([0, yh, zt + 0.15], [0.2, 0.23, 0.21], HELM, 10, 18);
  }
  const RG = D.rearGun; if (RG) { const z = F.top(RG.y0) + RG.z; m.cylY(0, z, RG.y1, RG.y0, 0.045, GUN, 8); }
  // Waffenturm (Glaskuppel mit Zwillings-MG nach hinten)
  for (const TU of [].concat(D.turret || [])) { const zt = F.top(TU.y); m.ellipsoid([0, TU.y, zt - 0.05], [TU.r, TU.r, TU.r * 0.75], GLASS, 10, 18);
    for (let i = 0; i < (TU.guns || 2); i++) m.cylY((i - 0.5) * 0.24, zt + TU.r * 0.3, TU.y - TU.r * 2.2, TU.y - TU.r * 0.4, 0.045, GUN, 8); }
  // feste Fahrwerksverkleidungen (Radschuhe), ragen vor die Flügelvorderkante
  const SP = D.spats; if (SP) for (const s of [1, -1]) m.ellipsoid([s * SP.x, SP.y, SP.z], SP.r, SPAT, 10, 18);
  // Doppeldecker: unterer Flügel, Streben zwischen den Flügeln, Fahrwerksbeine
  if (D.wing2) { const W2 = wingDef(D.wing2), z2 = x => W2.z0 + x * Math.tan(W2.dih);
    for (const s of [1, -1]) {
      m.surf(wingSurf(W2, s, true), 36, 20, WTOP, { um, vm, curv: 2.4, hint: () => [0, 0, 1] }); m.surf(wingSurf(W2, s, false), 28, 14, WBOT, { um, vm, hint: () => [0, 0, -1] });
      if (D.spats) m.ellipsoid([s * D.spats.x * 0.75, D.spats.y, -0.85], [0.06, 0.1, 0.45], PLAIN, 6, 8);
      for (const [x, y] of D.struts || []) { const a = z2(x), b = wingZ(x); m.ellipsoid([s * x, y, (a + b) / 2], [0.05, 0.1, (b - a) / 2], PLAIN, 6, 8); }
    } }
  // schmale Trimmflossen am Heck (A6M2-K)
  const SK = D.strake; if (SK) for (const s of [1, -1]) m.ellipsoid([s * SK.x, SK.y, SK.z], SK.r, PLAIN, 8, 14);
  if (D.antenna) m.ellipsoid([0, D.antenna.y, F.top(D.antenna.y) + 0.16], [0.026, 0.09, 0.2], DARK, 6, 10);
  for (const j of D.jets || []) an.jets.push({ p: j.p, r: j.r });

  const mesh = m.finish();
  let ext = 0, box = 0;
  for (let i = 0; i < mesh.P.length; i += 3) { ext = Math.max(ext, Math.hypot(mesh.P[i], mesh.P[i + 1])); box = Math.max(box, Math.abs(mesh.P[i]), Math.abs(mesh.P[i + 1])); }
  for (const q of an.props) box = Math.max(box, Math.abs(q.p[0]) + q.R * 0.6);
  const tipY = midAt(WG, 1), tipZ = wingZ(WG.span);
  an.navL = [-WG.span + 0.04, tipY, tipZ]; an.navR = [WG.span - 0.04, tipY, tipZ];
  if (D.pods) { an.navL = [-WG.span, podY - D.pods.r[1] * 0.8, tipZ]; an.navR = [WG.span, podY - D.pods.r[1] * 0.8, tipZ]; }
  an.tail = D.tail; an.nose = [0, D.spinner ? D.spinner.y1 : F.y1, 0];
  return { ...mesh, D, F, WG, ST, fins, FI: fins[0], CA, NCs, podY, paint: D.paint, radius: ext + 0.4, ext: box, anchors: an };
}

/* ---------- Lackierung nach Datenblatt ---------- */
const COL = {
  cock: lin('#262d2a'), gun: lin('#2b2e33'), soot: lin('#221d19'), leather: lin('#5f3c25'), olive: lin('#4a5236'),
  red: lin('#ff2a2a'), green: lin('#22d35e'), steel: lin('#5a4a3e'), blk: lin('#17191e'), white: lin('#eef1f4'),
};
const CC = {}; const C = h => CC[h] || (CC[h] = lin(h));
const M = { r: 0, g: 0, b: 0, metal: 0, gloss: 40, spec: 0.4, emit: 0 };
function setC(c) { M.r = c[0]; M.g = c[1]; M.b = c[2]; M.emit = 0; }
function mulC(k) { M.r *= k; M.g *= k; M.b *= k; }
function mixC(c, t) { M.r = mix(M.r, c[0], t); M.g = mix(M.g, c[1], t); M.b = mix(M.b, c[2], t); }
function paint(c, gloss = 70, spec = 0.3) { setC(c); M.metal = 0; M.gloss = gloss; M.spec = spec; }
function metal(c, gloss = 70, spec = 0.8) { setC(c); M.metal = 1; M.gloss = gloss; M.spec = spec; }
const line = (d, w) => 1 - sstep(w * 0.45, w, Math.abs(d));
const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
const LW = 0.034;
function camo(K, x, y, z) { const n = vnoise(x * K.s + 3.1, y * K.s + 7.7, z * K.s * 0.5) * 0.65 + vnoise(x * K.s * 2.3, y * K.s * 2.3, 4) * 0.35; const t = sstep(K.th - 0.015, K.th + 0.015, n); if (t > 0) mixC(C(K.c2), t); }
function base(B, x, y, z, ri, sec) {
  if (B.metal) { metal(C(B.c), 55, 0.85); mulC(0.9 + 0.16 * hash3(ri, sec, 3)); mulC(0.95 + 0.1 * vnoise(x * 2.5 + 11, y * 0.35, z * 2.5)); }
  else { paint(C(B.c), B.gloss || 80, B.spec || 0.28); mulC(0.95 + 0.07 * vnoise(x * 2 + 5, y * 0.6, z * 2)); }
}
function soot(amount) { if (amount > 0.01) { mixC(COL.soot, clamp(amount, 0, 0.92)); M.metal *= 1 - amount * 0.8; M.gloss = mix(M.gloss, 12, amount); M.spec *= 1 - amount * 0.7; } }

function livery(mdl, part, pa, pb, x, y, z) {
  const Pn = mdl.paint; let pl = 0;
  switch (part) {
    case FUSE: {
      const F = mdl.F, t = pa, a = pb * TAU, sa = Math.sin(a), ca = Math.cos(a), r = (F.W(t) + F.H(t)) / 2, FS = Pn.fs;
      let ri = 0; for (const s of FS) if (y > s) ri++;
      base(Pn.body, x, y, z, ri, Math.floor((pb * 8 + 0.5) % 8));
      if (Pn.camo && sa > -0.3) camo(Pn.camo, x, y, z);
      let dy = 9; for (const s of FS) dy = Math.min(dy, Math.abs(y - s));
      pl = line(dy, LW);
      if (y > FS[0] && y < FS[FS.length - 1]) for (const a0 of [0.62, PI - 0.62, -0.5, PI + 0.5]) { const da = Math.abs(((a - a0 + PI) % TAU + TAU) % TAU - PI); pl = Math.max(pl, line(da * r, LW)); }
      if (Pn.body.metal) { const rv = Math.abs(dy - 0.06); if (rv < 0.02 && dy < 0.1) { const al = a * r / 0.085, f = (al - Math.round(al)) * 0.085; if (Math.hypot(f, rv) < 0.014) mulC(1.1); } }
      const CA = mdl.CA;
      if (CA && y > CA.yb + 0.11 && y < CA.yf - 0.09 && sa > 0.3) { const s = (CA.yf - y) / (CA.yf - CA.yb), wc = CA.W(clamp(s, 0, 1)) - 0.05; if (Math.abs(x) < wc) { paint(COL.cock, 10, 0.1); if (y > CA.yf - 0.4) mulC(0.55); return finish(0); } }
      const G = Pn.glare; if (G && y > G.y0 && y < G.y1) { const half = mix(G.w0, G.w1, (y - G.y0) / (G.y1 - G.y0)); if (Math.abs(a - PI / 2) < half) { paint(C(G.c), 12, 0.18); mulC(0.95 + 0.1 * vnoise(x * 6, y * 6, 1)); } }
      const Nn = Pn.nose; if (Nn) { if (y > Nn.y) paint(C(Nn.c), 55, 0.5); else if (Nn.pin && y > Nn.y - 0.06) paint(C(Nn.pin), 40, 0.4); }
      const K = Pn.check; if (K && y > K.y0 && y < K.y1) { const i = Math.floor((y - K.y0) / ((K.y1 - K.y0) / K.rows)), j = Math.floor(pb * K.n); paint(C((i + j) % 2 ? K.c2 : K.c1), 70, 0.3); }
      if (Pn.num && Math.abs(ca) > 0.35) { // weiße 17 auf beiden Rumpfseiten, in Leserichtung
        const q = (y + 2.15) * Math.sign(x), h = z - 0.02;
        if (Math.min(segDist(q, h, -0.3, -0.36, -0.3, 0.36), segDist(q, h, -0.3, 0.36, -0.44, 0.22), segDist(q, h, 0, 0.34, 0.46, 0.34), segDist(q, h, 0.46, 0.34, 0.16, -0.36)) < 0.065) paint(C('#d4d6d6'), 24, 0.1);
      }
      for (const S of Pn.stripes || []) if (y > S.y0 && y < S.y1) { const k = Math.floor((y - S.y0) / ((S.y1 - S.y0) / S.n)); paint(C(S.cols[k % S.cols.length]), 60, 0.35); }
      const Q = Pn.cheat; if (Q && y > Q.y0 && y < Q.y1 && Math.abs(sa) < Q.w) paint(C(Q.c), 75, 0.3);
      const Zg = Pn.zig; if (Zg && y > Zg.y0 && y < Zg.y1 && sa > 0.2) { const f = ((y - Zg.y0) / Zg.per) % 1, xc = (Math.abs(f * 2 - 1) * 2 - 1) * Zg.amp; if (Math.abs(x - xc) < Zg.w) paint(C(Zg.c), 75, 0.35); }
      if (Pn.intake && y > F.y1 - 0.12) { paint(COL.blk, 20, 0.2); mulC(0.4); }
      if (Pn.nozzle && t < 0.04) { metal(C('#6a5a4c'), 40, 0.5); mulC(t < 0.015 ? 0.25 : 0.65); }
      if (Pn.lens && y > F.y1 - Pn.lens.d) { paint(C(Pn.lens.c), 150, 1.2); M.emit = 0.7; }
      const E = mdl.D.exh;
      if (E) { const s0 = E.y0 - 0.15, s1 = E.y0 + E.dy * (E.n - 1) + 0.15, band = sstep(E.z - 0.38, E.z - 0.13, z) * (1 - sstep(E.z + 0.19, E.z + 0.47, z));
        soot(sstep(0.35, 0.8, Math.abs(ca)) * band * sstep(s0 - 1.9, s0, y) * (1 - sstep(s1, s1 + 0.15, y)) * (0.45 + 0.7 * vnoise(z * 10 + 3, y * 0.9, x))); }
      break;
    }
    case NAC: {
      const N = mdl.NCs.reduce((q, n) => Math.abs(Math.abs(x) - n.xa) < Math.abs(Math.abs(x) - q.xa) ? n : q), A = Pn.nac, a = pb * TAU, ca = Math.cos(a), sa = Math.sin(a);
      base({ ...Pn.body, c: A.c }, x, y, z, Math.floor(pa * 4), Math.floor((pb * 8 + 0.5) % 8));
      if (Pn.camo && sa > -0.3) camo(Pn.camo, x, y, z);
      if (y > N.y1 - 0.4) paint(C(A.ring), 55, 0.5); else if (A.pin && y > N.y1 - 0.46) paint(C(A.pin), 40, 0.4);
      let dy = 9; for (const s of [N.y1 - 1.3, N.y0 + 1.3, N.y0 + 2.4]) dy = Math.min(dy, Math.abs(y - s));
      pl = line(dy, LW);
      const E = N.exh;
      if (E && (x > 0) === (ca > 0)) { const s0 = E.y0 - 0.15, band = sstep(E.z - 0.38, E.z - 0.13, z) * (1 - sstep(E.z + 0.19, E.z + 0.47, z));
        soot(sstep(0.35, 0.8, Math.abs(ca)) * band * sstep(s0 - 1.6, s0, y) * (1 - sstep(E.y0 + E.dy * E.n, E.y0 + E.dy * E.n + 0.15, y)) * (0.45 + 0.7 * vnoise(z * 10, y * 0.9, x))); }
      break;
    }
    case WTOP: case WBOT: case STOP: case SBOT: case FIN: {
      const isFin = part === FIN, G = isFin ? (mdl.fins.find(f => Math.sign(f.x) === Math.sign(x) && f.x !== 0) || mdl.FI) : part <= WBOT ? mdl.WG : mdl.ST;
      const u = pa, v = pb, c = chordAt(G, u), X = isFin ? z : Math.abs(x), span = isFin ? 1 : G.span, vy = v * c, left = x < 0;
      const top = part === WTOP || part === STOP || isFin, Wp = Pn.wing, GL = top ? Wp.gl || 110 : 35, SP = top ? Wp.sp ?? 0.2 : 0.35, coat = h => paint(C(h), GL, SP);
      if (top) { coat(Wp.c); mulC(0.92 + 0.12 * vnoise(X * 1.4, y * 1.4, part)); if (Pn.camo) camo(Pn.camo, x, y, z); } else coat(Wp.under);
      const T = Wp.tip, tipU = isFin ? 0.84 : part <= WBOT ? (T ? T.u : 0.865) : 0.8;
      if (T && u > tipU) coat(T.c);
      if (T && T.pin && Math.abs(u - tipU) * span < 0.022 && top) coat(T.pin);
      if (part === WTOP) {
        const Em = Wp.emblem, IL = Wp.idLE;
        if (IL && X > IL.u0 * span && X < IL.u1 * span && vy < IL.w) coat(IL.c); // gelber Kennstreifen (japanische Maschinen ab Ende 1942)
        if (Em && Em.only && Math.sign(x) !== Em.only) { /* Hoheitszeichen nur auf einer Flügelseite */ }
        else if (Em && Em.shape === 'kreuz') { // grünes Kreuz auf Weiß (Mission 18)
          const k = (Em.r || 0.62) / 0.62, dx = Math.abs(X - Em.u * G.span) / k, dy = Math.abs(y - midAt(G, Em.u)) / k;
          if (Math.max(dx, dy) < 0.62 && Math.min(dx, dy) < 0.19) coat(Em.disc);
        }
        else if (Em && (Em.shape === 'hinomaru' || Em.shape === 'star' || Em.shape === 'starbar')) {
          const k = (Em.r || 0.62) / 0.62, dx = (X - Em.u * G.span) / k, dy = (y - midAt(G, Em.u)) / k, rr = Math.hypot(dx, dy);
          if (Em.shape === 'hinomaru') { if (rr < 0.62) coat(Em.ring && rr > 0.52 ? Em.ring : Em.disc); }
          else {
            // Stern mit Balken (ab 28. Juni 1943): Balken je ein Radius lang und einen halben Radius hoch, ringsum ein Rand (Em.edge: erst rot, ab Herbst 1943 blau)
            const sb = Em.shape === 'starbar', ax = Math.abs(dx), ay = Math.abs(dy), e = sb ? 0.07 : 0;
            if (sb && (rr < 0.5 + e || (ax < 1.0 + e && ay < 0.125 + e))) coat(Em.edge || Em.disc);
            if (sb && rr >= 0.5 && ax < 1.0 && ay < 0.125) coat(Em.mark);
            if (rr < 0.5) { coat(Em.disc); if (inStar(dx, dy, 0.475)) coat(Em.mark); }
          }
        }
        else if (Em) {
          const k = (Em.r || 0.62) / 0.62, ex = Em.u * G.span, dx = (X - ex) / k, dy = (y - midAt(G, Em.u)) / k, rr = Math.hypot(dx, dy);
          if (rr < 0.62) {
            if (rr > 0.51) coat(Em.ring); else if (rr > 0.48) coat(Em.mark); else coat(Em.disc);
            if (Em.shape === 'shard') { if (rr < 0.48 && dy < 0.3 && dy > -0.22 && Math.abs(dx) < (0.3 - dy) * 0.5) coat(Em.mark); }
            else if (rr < 0.48 && Math.min(segDist(dx, dy, -0.29, -0.17, 0, 0.19), segDist(dx, dy, 0, 0.19, 0.29, -0.17)) < 0.075) coat(Em.mark);
          }
        }
        const sxA0 = 0.53 * span, sxA1 = tipU * span, sxF0 = 0.16 * span;
        if (X > sxA0 && X < sxA1) { pl = Math.max(pl, line((v - 0.74) * c, LW)); if (v > 0.74) { pl = Math.max(pl, line(X - sxA0, LW), line(X - sxA1, LW)); const rb = X / 0.2; if (Math.abs(rb - Math.round(rb)) * 0.2 < 0.012) mulC(0.94); } }
        if (X > sxF0 && X < sxA0) { pl = Math.max(pl, line((v - 0.76) * c, LW)); if (v > 0.76) pl = Math.max(pl, line(X - sxF0, LW)); }
        if (v > 0.13 && v < 0.64) for (const f of [0.219, 0.36, 0.518, 0.693, 0.833]) pl = Math.max(pl, 0.45 * line(X - f * span, LW));
        if (X < sxA1) pl = Math.max(pl, 0.45 * line((v - 0.14) * c, LW), 0.45 * line((v - 0.63) * c, LW));
        const g0 = 0.333 * span, g1 = 0.5 * span;
        if (X > g0 && X < g1 && v > 0.17 && v < 0.46) pl = Math.max(pl, line(X - g0, LW), line(X - g1, LW), line((v - 0.17) * c, LW), line((v - 0.46) * c, LW));
        const w0 = 0.167 * span, w1 = 0.272 * span;
        if (X > w0 && X < w1 && v > 0.32 && v < 0.70) { mulC(0.93); pl = Math.max(pl, 0.5 * line(X - w1, LW), 0.5 * line((v - 0.32) * c, LW), 0.5 * line((v - 0.70) * c, LW)); }
        if (vy < 0.045 && u < tipU && vnoise(X * 9, y * 9, 1) > 0.76) metal(C('#b7c2ce'), 60, 0.8);
        if (Wp.landing && left) { const q = Math.hypot((X - 0.312 * span) / 0.17, vy / 0.12); if (q < 1) { metal(lin('#e8eef5'), 160, 1.4); if (q > 0.78) mulC(0.45); } }
        if (!mdl.D.pods && Math.hypot(X - G.span, y - midAt(G, 1)) < 0.2) { paint(left ? COL.red : COL.green, 120, 1.0); M.emit = 0.35; }
      }
      if (part === STOP) { pl = Math.max(pl, line((v - 0.64) * c, LW)); if (u > 0.15 && u < 0.42 && v > 0.86) pl = Math.max(pl, line((u - 0.15) * span, LW), line((u - 0.42) * span, LW), line((v - 0.86) * c, LW)); }
      if (isFin) { pl = Math.max(pl, line((v - 0.58) * c, LW)); if (u > 0.93 && v > 0.8) coat('#eef1f4'); }
      break;
    }
    case SPIN: { const S = Pn.spin; paint(C(S.c), 70, 0.7); if (pa < 0.05) paint(C(S.back || '#17191e'), 40, 0.4); else if (pa > 0.9 && S.tip) paint(C(S.tip), 70, 0.7); break; }
    case POD: {
      const Q = Pn.pod, r = mdl.D.pods.r, dy = y - mdl.podY;
      if (dy > r[1] * 0.7) { paint(C(Q.glow), 160, 1.3); M.emit = 0.9; }
      else { metal(C(Q.c), 60, 0.8); const k = Math.floor((dy + r[1]) / 0.15); if (k % 2 && Math.abs(dy) < r[1] * 0.6) metal(C(Q.ring), 80, 1.0); }
      break;
    }
    case MSL: {
      let best = null, bd = 9; for (const q of mdl.anchors.rails) { const d = Math.abs(q[0] - x); if (d < bd) { bd = d; best = q; } }
      const f = (best[1] - y) / mdl.D.rockets.len;
      paint(C('#e9ece8'), 80, 0.4); if (f < 0.18) paint(C('#c8322d'), 80, 0.4); else if (f > 0.86) paint(C('#2b2e33'), 40, 0.3); else if (f > 0.42 && f < 0.47) paint(C('#2b2e33'), 40, 0.3);
      break;
    }
    case SPAT: { paint(C(Pn.body.c), Pn.body.gloss || 40, Pn.body.spec || 0.2); mulC(0.9 + 0.1 * vnoise(x * 3, y * 3, z * 3)); if (z < mdl.D.spats.z - mdl.D.spats.r[2] * 0.55) paint(C(Pn.wing.under), 30, 0.2); break; }
    case PLAIN: paint(C(Pn.body.c), Pn.body.gloss || 40, Pn.body.spec || 0.2); break;
    case EXH: { metal(COL.steel, 30, 0.45); mulC(0.6); break; }
    case GUN: metal(COL.gun, 70, 0.8); break;
    case HELM: { paint(COL.leather, 22, 0.25); const yh = mdl.D.pilot.y; if (y > yh + 0.08 && z > mdl.F.top(yh) + 0.13) paint(lin('#2a3540'), 140, 1.1); break; }
    case BODY: paint(COL.olive, 10, 0.1); break;
    case ARMOR: paint(lin('#3b3f44'), 30, 0.3); break;
    case DARK: paint(COL.blk, 40, 0.4); break;
    default: paint([0.5, 0.5, 0.5]);
  }
  return finish(pl);
}
/* Punkt in einem fünfzackigen Stern (Spitze zur Flügelvorderkante, +y) */
function inStar(x, y, R) {
  let inside = false; const P = [];
  for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? R * 0.382 : R; P.push([Math.cos(a) * r, Math.sin(a) * r]); }
  for (let i = 0, j = 9; i < 10; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside; }
  return inside;
}
function finish(pl) { if (pl > 0) { mulC(1 - 0.5 * pl); M.gloss = mix(M.gloss, 8, pl * 0.6); } return M; }

/* ---------- Datenblätter der Flugzeuge ---------- */
const CAN = (W, H, yf, yb) => ({ yf, yb, W, H });
const SPECS = {
  hornet: {
    fit: 1,
    fuse: { y0: -4.9, y1: 3.95, n: 2.3,
      W: [[0, .10], [.06, .20], [.2, .40], [.38, .62], [.52, .80], [.62, .88], [.72, .90], [.82, .84], [.91, .72], [.97, .60], [1, .53]],
      H: [[0, .14], [.06, .24], [.2, .45], [.38, .66], [.52, .80], [.62, .86], [.72, .86], [.82, .80], [.91, .70], [.97, .60], [1, .53]],
      Z: [[0, .30], [.2, .18], [.4, .05], [.6, 0], [1, 0]] },
    wing: { span: 5.7, cr: 2.7, ct: 1.6, le0: 1.75, le1: 0.85, u0: 0.86, t0: 0.15, t1: 0.09, z0: -0.40, dih: 5.5, camber: 0.02 },
    stab: { span: 2.15, cr: 1.35, ct: 0.80, le0: -3.35, le1: -3.85, u0: 0.62, t0: 0.10, t1: 0.08, z0: 0.22, dih: 2 },
    fin: { cr: 1.85, ct: 0.75, le0: -3.0, le1: -4.0, u0: 0.55, t0: 0.10, z0: 0.25, z1: 1.72 },
    canopy: CAN([[0, .34], [.12, .46], [.3, .50], [.5, .48], [.7, .40], [.88, .24], [1, .04]], [[0, .06], [.12, .42], [.25, .54], [.45, .55], [.65, .47], [.85, .27], [1, .03]], 1.45, -0.75),
    spinner: { y0: 3.90, y1: 4.86, r: 0.47 }, prop: { R: 1.55, n: 3 },
    exh: { y0: 2.25, dy: 0.24, n: 5, z: 0.13 }, guns: { u: [0.37, 0.42, 0.47], len: 0.30 }, pitot: { u: 0.76 },
    pilot: { y: 0.22 }, antenna: { y: -1.06 }, tail: [0, -4.82, 1.55],
    paint: {
      fs: [-3.95, -2.95, -1.85, -0.78, 1.42, 2.02, 2.95, 3.50],
      body: { c: '#b7c2ce', metal: 1 }, glare: { y0: 1.40, y1: 3.50, w0: 0.5, w1: 0.3, c: '#1b2741' }, nose: { y: 3.56, c: '#ffc22e', pin: '#17191e' },
      stripes: [{ y0: -2.95, y1: -1.85, n: 5, cols: ['#ffc22e', '#17191e'] }], spin: { c: '#ffc22e', tip: '#eef1f4' },
      wing: { c: '#284b90', under: '#a9b8c7', tip: { u: 0.865, c: '#ffc22e', pin: '#17191e' }, emblem: { u: 0.605, ring: '#ffc22e', mark: '#eef1f4', disc: '#1b2741' }, landing: 1 },
    },
  },
  // Falcon: schlanker Renner mit elliptischen Flügeln, Rot und Weiß
  falcon: {
    fit: 1,
    fuse: { y0: -5.0, y1: 4.35, n: 2.1,
      W: [[0, .09], [.08, .18], [.25, .36], [.45, .58], [.6, .70], [.7, .73], [.8, .68], [.9, .58], [.97, .49], [1, .44]],
      H: [[0, .13], [.08, .22], [.25, .42], [.45, .62], [.6, .74], [.7, .76], [.8, .70], [.9, .60], [.97, .50], [1, .44]],
      Z: [[0, .28], [.25, .14], [.45, .04], [.6, 0], [1, 0]] },
    wing: { span: 5.4, cr: 2.3, ct: 2.3, le0: 1.4, le1: 1.4, u0: 0, t0: 0.13, t1: 0.08, z0: -0.35, dih: 6, camber: 0.02 },
    stab: { span: 1.95, cr: 1.2, ct: 1.2, le0: -3.6, le1: -3.6, u0: 0, t0: 0.10, z0: 0.2, dih: 1 },
    fin: { cr: 1.6, ct: 0.9, le0: -3.35, le1: -4.1, u0: 0.5, t0: 0.10, z0: 0.22, z1: 1.6 },
    canopy: CAN([[0, .30], [.12, .40], [.3, .43], [.5, .41], [.7, .34], [.88, .20], [1, .03]], [[0, .05], [.12, .38], [.25, .50], [.45, .50], [.65, .42], [.85, .24], [1, .03]], 0.95, -1.25),
    spinner: { y0: 4.30, y1: 5.15, r: 0.42 }, prop: { R: 1.5, n: 4 },
    exh: { y0: 2.55, dy: 0.22, n: 6, z: 0.12 }, guns: { u: [0.30, 0.36], len: 0.26 },
    pilot: { y: -0.12 }, tail: [0, -4.95, 1.45],
    paint: {
      fs: [-4.0, -3.0, -1.6, 0.95, 1.7, 2.5, 3.3, 3.8],
      body: { c: '#f1f2f4', gloss: 95, spec: 0.3 }, glare: { y0: 0.95, y1: 3.3, w0: 0.42, w1: 0.26, c: '#1a1c22' },
      nose: { y: 3.86, c: '#c8322d', pin: '#1a1c22' }, check: { y0: 3.3, y1: 3.8, rows: 2, n: 16, c1: '#1a1c22', c2: '#f1f2f4' },
      cheat: { y0: -4.4, y1: 3.3, w: 0.2, c: '#c8322d' }, spin: { c: '#c8322d', tip: '#f1f2f4' },
      wing: { c: '#c32f2a', under: '#d9dde2', tip: { u: 0.88, c: '#f1f2f4', pin: '#1a1c22' }, emblem: { u: 0.56, r: 0.58, ring: '#f1f2f4', mark: '#f1f2f4', disc: '#1b2741' }, landing: 1 },
    },
  },
  // Kestrel: bulliger Jagdbomber mit Sternmotor und Raketen unter den Flügeln, Tarnlack
  kestrel: {
    fit: 0.97,
    fuse: { y0: -4.7, y1: 3.55, n: 2.0,
      W: [[0, .11], [.08, .24], [.25, .48], [.45, .74], [.6, .88], [.72, .96], [.84, 1.0], [.93, 1.0], [.98, .97], [1, .92]],
      H: [[0, .15], [.08, .26], [.25, .50], [.45, .74], [.6, .86], [.72, .92], [.84, .95], [.93, .95], [.98, .92], [1, .86]],
      Z: [[0, .30], [.25, .16], [.45, .04], [.6, 0], [1, 0]] },
    wing: { span: 5.9, cr: 2.95, ct: 1.95, le0: 1.65, le1: 0.95, u0: 0.93, t0: 0.16, t1: 0.10, z0: -0.45, dih: 5, camber: 0.02 },
    stab: { span: 2.3, cr: 1.45, ct: 0.9, le0: -3.1, le1: -3.55, u0: 0.75, t0: 0.10, t1: 0.08, z0: 0.2, dih: 2 },
    fin: { cr: 1.9, ct: 0.8, le0: -2.8, le1: -3.8, u0: 0.55, t0: 0.11, z0: 0.25, z1: 1.75 },
    canopy: CAN([[0, .36], [.12, .50], [.3, .54], [.5, .52], [.7, .44], [.88, .28], [1, .05]], [[0, .06], [.12, .42], [.25, .55], [.45, .56], [.65, .48], [.85, .28], [1, .03]], 1.2, -1.1),
    spinner: { y0: 3.5, y1: 4.15, r: 0.38 }, prop: { R: 1.65, n: 4 },
    exh: { y0: 2.4, dy: 0.3, n: 3, z: -0.05 }, guns: { u: [0.45, 0.5], len: 0.24 }, rockets: { u: [0.28, 0.37], len: 1.5, fwd: 0.55 },
    pilot: { y: 0.05 }, antenna: { y: -1.4 }, tail: [0, -4.62, 1.6],
    paint: {
      fs: [-3.8, -2.9, -2.1, -1.2, 1.25, 2.1, 2.9, 3.1],
      body: { c: '#5d7040', gloss: 45, spec: 0.22 }, camo: { c2: '#33452a', s: 0.75, th: 0.52 },
      nose: { y: 3.15, c: '#e9eee6', pin: '#17191e' }, glare: { y0: 1.25, y1: 3.1, w0: 0.42, w1: 0.3, c: '#2a3324' },
      stripes: [{ y0: -2.9, y1: -2.1, n: 3, cols: ['#e9eee6', '#17191e'] }], spin: { c: '#ffd34d', tip: '#e9eee6' },
      wing: { c: '#5d7040', under: '#b6c0ad', tip: { u: 0.9, c: '#e9eee6', pin: '#17191e' }, emblem: { u: 0.64, ring: '#ffd34d', mark: '#eef1f4', disc: '#1b2741' }, landing: 1 },
    },
  },
  // Aegis: schwerer zweimotoriger Jäger, Ionenlinse im Bug, Doppelleitwerk
  aegis: {
    fit: 0.88,
    fuse: { y0: -4.7, y1: 4.1, n: 2.2,
      W: [[0, .10], [.08, .20], [.25, .42], [.45, .62], [.6, .72], [.75, .74], [.86, .68], [.93, .55], [.98, .34], [1, .08]],
      H: [[0, .14], [.08, .24], [.25, .46], [.45, .66], [.6, .76], [.75, .78], [.86, .72], [.93, .58], [.98, .36], [1, .08]],
      Z: [[0, .30], [.25, .16], [.45, .04], [.6, 0], [.9, -.05], [1, -.1]] },
    nac: { x: 2.15, y0: -1.8, y1: 2.85, n: 2.1, Z: -0.12,
      W: [[0, .08], [.15, .30], [.4, .50], [.65, .56], [.85, .54], [.95, .48], [1, .44]],
      H: [[0, .08], [.15, .28], [.4, .47], [.65, .53], [.85, .51], [.95, .46], [1, .42]],
      spinner: { y0: 2.8, y1: 3.5, r: 0.42 }, prop: { R: 1.35, n: 3 }, exh: { y0: 1.6, dy: 0.25, n: 3, z: 0.05 } },
    wing: { span: 6.4, cr: 3.0, ct: 1.45, le0: 1.85, le1: 0.85, u0: 0.9, t0: 0.15, t1: 0.09, z0: -0.30, dih: 4, camber: 0.02 },
    stab: { span: 2.55, cr: 1.35, ct: 1.0, le0: -3.25, le1: -3.55, u0: 0.94, t0: 0.10, z0: 0.22, dih: 0 },
    fins: [{ x: 2.5, cr: 1.3, ct: 0.75, le0: -3.15, le1: -3.7, u0: 0.5, t0: 0.11, z0: -0.25, z1: 1.05 }, { x: -2.5, cr: 1.3, ct: 0.75, le0: -3.15, le1: -3.7, u0: 0.5, t0: 0.11, z0: -0.25, z1: 1.05 }],
    canopy: CAN([[0, .34], [.12, .44], [.3, .47], [.5, .45], [.7, .38], [.88, .23], [1, .04]], [[0, .06], [.12, .40], [.25, .50], [.45, .50], [.65, .42], [.85, .25], [1, .03]], 1.9, -0.3),
    noseGuns: [{ x: -0.2, z: -0.12, y0: 3.4, y1: 4.15 }, { x: 0.2, z: -0.12, y0: 3.4, y1: 4.15 }],
    pilot: { y: 0.85 }, tail: [0, -4.62, 0.45],
    paint: {
      fs: [-3.9, -3.0, -2.2, -0.4, 1.95, 2.7, 3.4],
      body: { c: '#3a4056', gloss: 70, spec: 0.3 }, glare: { y0: 1.95, y1: 3.75, w0: 0.45, w1: 0.3, c: '#1a1c26' }, lens: { d: 0.22, c: '#7fe8ff' },
      stripes: [{ y0: -2.75, y1: -2.35, n: 3, cols: ['#7fe8ff', '#3a4056'] }], spin: { c: '#7fe8ff', tip: '#eef1f4' },
      nac: { c: '#3a4056', ring: '#7fe8ff', pin: '#17191e' },
      wing: { c: '#4b3d88', under: '#9aa3b8', tip: { u: 0.9, c: '#2a2c40', pin: '#7fe8ff' }, emblem: { u: 0.62, r: 0.56, ring: '#7fe8ff', mark: '#eef1f4', disc: '#1b2741' }, landing: 1 },
    },
  },
  // Tempest: Versuchs-Strahljäger mit Pfeilflügeln und Blitzspulen an den Flügelspitzen
  tempest: {
    fit: 1,
    fuse: { y0: -4.85, y1: 4.5, n: 2.2,
      W: [[0, .32], [.04, .40], [.15, .52], [.35, .66], [.55, .74], [.7, .72], [.82, .62], [.92, .48], [.98, .38], [1, .34]],
      H: [[0, .30], [.04, .38], [.15, .50], [.35, .62], [.55, .70], [.7, .68], [.82, .58], [.92, .45], [.98, .36], [1, .32]],
      Z: [[0, .05], [.5, 0], [1, 0]] },
    wing: { span: 5.15, cr: 3.3, ct: 1.25, le0: 1.5, le1: -1.75, u0: 0.95, t0: 0.12, t1: 0.08, z0: -0.25, dih: 3, camber: 0.015 },
    stab: { span: 2.0, cr: 1.4, ct: 0.7, le0: -3.1, le1: -4.1, u0: 0.85, t0: 0.09, t1: 0.07, z0: 0.15, dih: 0 },
    fin: { cr: 2.1, ct: 0.8, le0: -2.6, le1: -4.0, u0: 0.7, t0: 0.09, z0: 0.25, z1: 1.75 },
    canopy: CAN([[0, .30], [.15, .40], [.35, .42], [.55, .39], [.75, .30], [.9, .17], [1, .03]], [[0, .05], [.15, .36], [.3, .45], [.5, .44], [.7, .36], [.88, .20], [1, .03]], 2.6, 0.6),
    pods: { r: [0.2, 0.95, 0.2], dy: 0.15 }, jets: [{ p: [0, -4.9, 0.05], r: 0.3 }],
    pilot: { y: 1.6 }, tail: [0, -4.7, 1.7],
    paint: {
      fs: [-4.2, -3.2, -2.2, 0.6, 2.6, 3.4, 4.1],
      body: { c: '#e9eff6', gloss: 95, spec: 0.3 }, intake: 1, nozzle: 1, nose: { y: 3.75, c: '#1f4fa0', pin: '#ffd23a' },
      zig: { y0: -3.7, y1: 0.55, per: 0.75, amp: 0.17, w: 0.075, c: '#ffd23a' }, glare: { y0: 2.6, y1: 3.75, w0: 0.38, w1: 0.28, c: '#1a1c22' },
      pod: { c: '#2a3140', ring: '#c8793a', glow: '#8fe3ff' },
      wing: { c: '#1f4fa0', under: '#c9d4e0', tip: { u: 0.93, c: '#ffd23a' }, emblem: { u: 0.5, r: 0.5, ring: '#ffd23a', mark: '#eef1f4', disc: '#1b2741' } },
    },
  },
};

/* ---------- Historische Flugzeuge 1943–1945 (Maße in Metern, Farben dunkel angesetzt, weil der Renderer aufhellt) ---------- */
const HINO = { shape: 'hinomaru', u: 0.6, r: 0.62, disc: '#7c141b', ring: '#c8c4ba' }, IJN_LE = { u0: 0.06, u1: 0.42, w: 0.2, c: '#a2771f' };
const STAR = { shape: 'star', u: 0.62, r: 0.6, disc: '#1d2a44', mark: '#c9ccd0', only: -1 }, STARBAR = { ...STAR, shape: 'starbar', r: 0.52 };
/* Hoheitszeichen der USA nach Datum (Abschnitt ERA, siehe eraOf in 02-data.js): 0 = Stern im Kreis, 1 = mit Balken und rotem Rand (28. Juni bis Mitte September 1943),
   2 = mit Balken und blauem Rand. Jedes US-Modell bekommt die Fassungen id@0, id@1, id@2 */
const US_EDGE = ['', '#7a2a24', null];
function usEras() {
  for (const id of Object.keys(SPECS)) {
    const P = SPECS[id].paint, E = P && P.wing && P.wing.emblem; if (!E || E.shape !== 'star' || id.includes('@')) continue;
    SPECS[id + '@0'] = SPECS[id];
    for (const e of [1, 2]) SPECS[id + '@' + e] = { ...SPECS[id], paint: { ...P, wing: { ...P.wing, emblem: { ...E, shape: 'starbar', r: E.r * 0.82, edge: US_EDGE[e] || E.disc } } } };
  }
}
Object.assign(SPECS, {
  a6m2: { // Mitsubishi A6M2 Typ 0 Modell 21: Spannweite 12,0 m, Länge 9,06 m, Sternmotor Sakae 12, 2× 7,7 mm im Rumpf, 2× 20 mm in den Flügeln
    fit: 1,
    fuse: { y0: -5.05, y1: 4.0, n: 2.2, W: [[0, .08], [.08, .16], [.25, .32], [.45, .48], [.62, .56], [.75, .58], [.86, .6], [.94, .6], [1, .55]], H: [[0, .12], [.08, .2], [.25, .36], [.45, .52], [.62, .6], [.75, .62], [.86, .6], [.94, .58], [1, .53]], Z: [[0, .32], [.3, .14], [.5, .03], [.65, 0], [1, 0]] },
    wing: { span: 6.0, cr: 2.65, ct: 1.25, le0: 1.45, le1: 0.75, u0: 0.82, t0: 0.15, t1: 0.08, z0: -0.38, dih: 6, camber: 0.02 },
    stab: { span: 2.45, cr: 1.2, ct: 0.7, le0: -3.65, le1: -3.95, u0: 0.7, t0: 0.1, z0: 0.12, dih: 0 },
    fin: { cr: 1.5, ct: 0.7, le0: -3.35, le1: -4.45, u0: 0.6, t0: 0.1, z0: 0.18, z1: 1.55 },
    canopy: CAN([[0, .32], [.1, .4], [.3, .43], [.55, .42], [.75, .35], [.9, .22], [1, .04]], [[0, .05], [.1, .36], [.3, .45], [.55, .45], [.75, .38], [.9, .24], [1, .03]], 1.7, -1.55),
    spinner: { y0: 3.95, y1: 4.6, r: 0.36 }, prop: { R: 1.45, n: 3 }, exh: { y0: 2.9, dy: 0.2, n: 3, z: -0.1 },
    guns: { u: [0.45], len: 0.35 }, noseGuns: [{ x: -0.16, z: 0.42, y0: 2.6, y1: 3.75 }, { x: 0.16, z: 0.42, y0: 2.6, y1: 3.75 }],
    pilot: { y: 0.4 }, antenna: { y: -0.6 }, tail: [0, -4.95, 1.45],
    paint: { fs: [-4.0, -2.9, -1.7, 1.75, 2.5, 3.2], body: { c: '#2a3224', gloss: 30, spec: 0.16 }, nose: { y: 2.55, c: '#141517', pin: '#141517' }, spin: { c: '#5a4c3c', tip: '#5a4c3c' },
      stripes: [{ y0: -2.45, y1: -2.1, n: 1, cols: ['#b4ae9e'] }], // Rens Maschine: weißes Führungsband am Rumpf (Rottenführer)
      wing: { gl: 30, sp: 0.1, c: '#2a3224', under: '#7a7a66', emblem: HINO, idLE: IJN_LE } },
  },
  d3a2: { // Aichi D3A2 Typ 99 Sturzkampfbomber ("Val"): Spannweite 14,4 m, Länge 10,2 m, elliptische Flügel, zwei Mann Besatzung
    fit: 1,
    fuse: { y0: -5.6, y1: 4.4, n: 2.2, W: [[0, .08], [.1, .18], [.3, .36], [.5, .5], [.65, .56], [.8, .6], [.92, .62], [1, .58]], H: [[0, .12], [.1, .22], [.3, .4], [.5, .54], [.65, .6], [.8, .62], [.92, .6], [1, .56]], Z: [[0, .3], [.4, .08], [.6, 0], [1, 0]] },
    wing: { span: 7.2, cr: 2.8, ct: 1.2, le0: 1.5, le1: 0.35, u0: 0.55, t0: 0.15, t1: 0.09, z0: -0.42, dih: 6, camber: 0.02 },
    stab: { span: 2.6, cr: 1.3, ct: 0.75, le0: -4.1, le1: -4.4, u0: 0.55, t0: 0.1, z0: 0.15 },
    fin: { cr: 1.8, ct: 0.75, le0: -3.6, le1: -4.9, u0: 0.55, t0: 0.1, z0: 0.2, z1: 1.7 },
    // lange Gewächshauskanzel über beide Sitze (rund 3,7 m), dahinter der Heckschütze mit einem beweglichen 7,7-mm-MG Typ 92
    canopy: CAN([[0, .26], [.06, .36], [.2, .42], [.5, .43], [.8, .4], [.93, .3], [1, .06]], [[0, .05], [.06, .32], [.2, .42], [.5, .44], [.8, .4], [.93, .26], [1, .04]], 2.1, -1.75),
    spinner: { y0: 4.35, y1: 4.95, r: 0.36 }, prop: { R: 1.6, n: 3 }, exh: { y0: 3.3, dy: 0.2, n: 3, z: -0.1 },
    pilot: { y: 1.15 }, crew2: { y: -1.05 }, rearGun: { y0: -1.45, y1: -2.55, z: 0.32 },
    spats: { x: 1.75, y: 1.65, z: -0.95, r: [0.24, 0.85, 0.5] }, // festes Fahrwerk mit Radverkleidung, Spurweite rund 3,5 m
    tail: [0, -5.5, 1.6],
    paint: { fs: [-4.6, -3.4, -2.4, 2.0, 3.0, 3.7], body: { c: '#2c3226', gloss: 30, spec: 0.16 }, nose: { y: 3.2, c: '#141517' }, spin: { c: '#5a4c3c' },
      stripes: [{ y0: -3.6, y1: -2.7, n: 3, cols: ['#74261e', '#2c3226'] }], // zwei rote Rumpfbänder wie bei den Bombern der Jun’yō (I-Gō, April 1943)
      wing: { gl: 30, sp: 0.1, c: '#2c3226', under: '#7a7a66', emblem: { ...HINO, u: 0.55, r: 0.68 }, idLE: IJN_LE } },
  },
  g4m1: { // Mitsubishi G4M1 Typ 1 Landangriffsbomber: Spannweite 25 m, Länge 20 m, zwei Kasei-Sternmotoren, Heckstand mit 20 mm
    fit: 1,
    fuse: { y0: -10.0, y1: 9.6, n: 2.1, W: [[0, .2], [.06, .45], [.2, .82], [.4, 1.02], [.6, 1.05], [.8, .95], [.92, .75], [.98, .5], [1, .3]], H: [[0, .24], [.06, .48], [.2, .84], [.4, 1.04], [.6, 1.06], [.8, .96], [.92, .76], [.98, .52], [1, .3]], Z: [[0, .2], [.5, 0], [1, -.05]] },
    nac: { x: 3.5, y0: -2.2, y1: 3.6, n: 2.1, Z: -0.15, W: [[0, .1], [.2, .5], [.5, .78], [.8, .8], [1, .7]], H: [[0, .1], [.2, .48], [.5, .76], [.8, .78], [1, .68]], spinner: { y0: 3.55, y1: 4.3, r: 0.48 }, prop: { R: 1.65, n: 3 }, exh: { y0: 2.2, dy: 0.25, n: 3, z: 0 } },
    wing: { span: 12.5, cr: 4.6, ct: 1.6, le0: 2.6, le1: 0.6, u0: 0.85, t0: 0.15, t1: 0.09, z0: -0.2, dih: 5, camber: 0.02 },
    stab: { span: 4.4, cr: 2.0, ct: 1.0, le0: -7.6, le1: -8.1, u0: 0.65, t0: 0.1, z0: 0.3 },
    fin: { cr: 2.6, ct: 1.0, le0: -7.0, le1: -9.0, u0: 0.6, t0: 0.1, z0: 0.4, z1: 3.0 },
    canopy: CAN([[0, .3], [.2, .5], [.5, .55], [.8, .45], [1, .05]], [[0, .05], [.2, .45], [.5, .56], [.8, .44], [1, .04]], 6.3, 4.2),
    pilot: { y: 5.3 }, tail: [0, -9.9, 1.0],
    paint: { fs: [-8.0, -5.5, -3.0, 0.0, 3.0, 5.5, 8.0], body: { c: '#2a3224', gloss: 30, spec: 0.16 }, glare: { y0: 7.8, y1: 9.6, w0: 0.6, w1: 0.6, c: '#283038' },
      nac: { c: '#2a3224', ring: '#141517', pin: '#141517' }, spin: { c: '#5a4c3c' },
      wing: { gl: 30, sp: 0.1, c: '#2a3224', under: '#6e6e5e', emblem: { ...HINO, u: 0.72, r: 0.95 }, idLE: { u0: 0.32, u1: 0.62, w: 0.3, c: '#a2771f' } } },
  },
  f4f: { // Grumman F4F-4 Wildcat: Spannweite 11,6 m, Länge 8,8 m, gedrungener Rumpf, eckige Flügel, 6× 12,7 mm
    fit: 1,
    fuse: { y0: -4.6, y1: 4.0, n: 2.0, W: [[0, .08], [.1, .2], [.3, .42], [.5, .6], [.65, .68], [.8, .72], [.92, .72], [1, .66]], H: [[0, .12], [.1, .24], [.3, .46], [.5, .64], [.65, .72], [.8, .74], [.92, .72], [1, .64]], Z: [[0, .3], [.4, .06], [.6, 0], [1, 0]] },
    wing: { span: 5.8, cr: 2.5, ct: 1.6, le0: 1.3, le1: 0.85, u0: 0.95, t0: 0.15, t1: 0.1, z0: -0.05, dih: 4, camber: 0.02 },
    stab: { span: 2.1, cr: 1.2, ct: 0.9, le0: -3.25, le1: -3.45, u0: 0.85, t0: 0.1, z0: 0.15 },
    fin: { cr: 1.5, ct: 0.9, le0: -3.0, le1: -3.9, u0: 0.75, t0: 0.1, z0: 0.2, z1: 1.55 },
    canopy: CAN([[0, .3], [.12, .4], [.35, .42], [.65, .38], [.88, .22], [1, .04]], [[0, .05], [.12, .38], [.35, .45], [.65, .4], [.88, .22], [1, .03]], 1.0, -0.9),
    spinner: { y0: 3.95, y1: 4.5, r: 0.4 }, prop: { R: 1.5, n: 3 }, exh: { y0: 2.9, dy: 0.18, n: 2, z: -0.25 },
    guns: { u: [0.5, 0.56, 0.62], len: 0.3 }, pilot: { y: 0.0 }, tail: [0, -4.5, 1.5],
    paint: { fs: [-3.6, -2.5, -1.4, 1.6, 2.6, 3.3], body: { c: '#2b3540', gloss: 28, spec: 0.14 }, spin: { c: '#1d2024' },
      wing: { gl: 28, sp: 0.1, c: '#2b3540', under: '#8a8f94', emblem: STAR } },
  },
  f4u: { // Vought F4U-1 Corsair: Spannweite 12,5 m, Länge 10,2 m, Knickflügel, Cockpit weit hinten, 6× 12,7 mm
    fit: 1,
    fuse: { y0: -5.4, y1: 4.8, n: 2.1, W: [[0, .08], [.1, .2], [.3, .4], [.5, .56], [.65, .64], [.8, .68], [.92, .7], [1, .66]], H: [[0, .12], [.1, .24], [.3, .44], [.5, .6], [.65, .68], [.8, .72], [.92, .7], [1, .64]], Z: [[0, .3], [.4, .06], [.6, 0], [1, 0]] },
    wing: { span: 6.25, cr: 2.8, ct: 1.3, le0: 1.9, le1: 1.0, u0: 0.85, t0: 0.15, t1: 0.09, z0: -0.25, dih: 3, camber: 0.02 },
    stab: { span: 2.3, cr: 1.3, ct: 0.8, le0: -3.9, le1: -4.2, u0: 0.65, t0: 0.1, z0: 0.12 },
    fin: { cr: 1.7, ct: 0.8, le0: -3.6, le1: -4.7, u0: 0.6, t0: 0.1, z0: 0.2, z1: 1.7 },
    canopy: CAN([[0, .3], [.12, .38], [.35, .4], [.65, .36], [.88, .2], [1, .04]], [[0, .05], [.12, .36], [.35, .44], [.65, .4], [.88, .22], [1, .03]], -0.4, -2.0),
    spinner: { y0: 4.75, y1: 5.3, r: 0.38 }, prop: { R: 2.0, n: 3 }, exh: { y0: 3.6, dy: 0.2, n: 3, z: -0.2 },
    guns: { u: [0.42, 0.48, 0.54], len: 0.3 }, pilot: { y: -1.2 }, tail: [0, -5.3, 1.7],
    paint: { fs: [-4.4, -3.2, -2.2, 0.5, 2.0, 3.6], body: { c: '#2b3540', gloss: 28, spec: 0.14 }, spin: { c: '#1d2024' },
      wing: { gl: 28, sp: 0.1, c: '#2b3540', under: '#8a8f94', emblem: STAR } }, // April 1943: Stern noch ohne Balken (Balken ab 28. Juni 1943)
  },
  p38: { // Lockheed P-38G Lightning: Spannweite 15,85 m, Länge 11,5 m, zwei Leitwerksträger, Bewaffnung in der Rumpfgondel
    fit: 1,
    fuse: { y0: -1.6, y1: 3.4, n: 2.2, W: [[0, .2], [.15, .48], [.4, .58], [.7, .56], [.9, .42], [1, .18]], H: [[0, .22], [.15, .5], [.4, .6], [.7, .58], [.9, .44], [1, .2]], Z: [[0, .1], [1, 0]] },
    nac: [{ x: 2.45, y0: -7.0, y1: 3.6, n: 2.2, Z: -0.05, W: [[0, .08], [.12, .2], [.45, .32], [.65, .48], [.82, .55], [.95, .52], [1, .46]], H: [[0, .1], [.12, .22], [.45, .34], [.65, .5], [.82, .56], [.95, .52], [1, .46]], spinner: { y0: 3.55, y1: 4.2, r: 0.4 }, prop: { R: 1.75, n: 3 }, exh: { y0: 0.6, dy: 0.2, n: 2, z: 0.25 } }],
    wing: { span: 7.9, cr: 3.0, ct: 1.0, le0: 1.6, le1: 0.4, u0: 0.9, t0: 0.15, t1: 0.09, z0: -0.1, dih: 2, camber: 0.02 },
    stab: { span: 2.9, cr: 1.3, ct: 1.2, le0: -5.9, le1: -6.0, u0: 0.97, t0: 0.1, z0: 0.3 },
    fins: [{ x: 2.45, cr: 1.5, ct: 1.1, le0: -5.6, le1: -6.2, u0: 0.4, t0: 0.11, z0: -0.4, z1: 1.2 }, { x: -2.45, cr: 1.5, ct: 1.1, le0: -5.6, le1: -6.2, u0: 0.4, t0: 0.11, z0: -0.4, z1: 1.2 }],
    canopy: CAN([[0, .3], [.15, .4], [.4, .42], [.7, .38], [.9, .22], [1, .04]], [[0, .05], [.15, .38], [.4, .45], [.7, .4], [.9, .22], [1, .03]], 1.6, -0.6),
    noseGuns: [{ x: -0.12, z: 0.15, y0: 3.0, y1: 3.75 }, { x: 0.12, z: 0.15, y0: 3.0, y1: 3.75 }, { x: 0, z: 0.3, y0: 3.0, y1: 3.7 }],
    pilot: { y: 0.6 }, tail: [0, -1.5, 0.6],
    paint: { fs: [-1.0, 0.0, 1.0, 2.2, 2.9], body: { c: '#2f2f22', gloss: 28, spec: 0.14 }, nac: { c: '#2f2f22', ring: '#2f2f22', pin: '#1a1a14' }, spin: { c: '#2a2a20' },
      wing: { gl: 28, sp: 0.1, c: '#2f2f22', under: '#7c7e80', emblem: { ...STAR, u: 0.66, r: 0.66 } } },
  },
  b25: { // North American B-25D Mitchell als Tiefangreifer („Strafer“) der 5. US-Luftflotte: Spannweite 20,6 m, Länge 16,1 m, zwei Wright R-2600, doppeltes Seitenleitwerk,
        // geschlossene Bugnase mit vier 12,7 mm, dazu je zwei 12,7 mm in Seitenpaketen am Rumpf; Rückenturm hinter dem Flügel mit zwei 12,7 mm
    fit: 1,
    fuse: { y0: -8.0, y1: 8.1, n: 2.1, W: [[0, .14], [.08, .3], [.25, .5], [.45, .62], [.65, .66], [.82, .64], [.93, .56], [1, .34]], H: [[0, .2], [.08, .34], [.25, .58], [.45, .74], [.65, .8], [.82, .78], [.93, .66], [1, .36]], Z: [[0, .35], [.3, .12], [.55, 0], [1, -.05]] },
    nac: { x: 2.75, y0: -2.4, y1: 4.3, n: 2.1, Z: -0.1, W: [[0, .08], [.25, .42], [.55, .62], [.85, .66], [1, .6]], H: [[0, .1], [.25, .44], [.55, .64], [.85, .68], [1, .62]], spinner: { y0: 4.25, y1: 4.6, r: 0.22 }, prop: { R: 1.9, n: 3 }, exh: { y0: 3.0, dy: 0.25, n: 3, z: 0.1 } },
    wing: { span: 10.3, cr: 4.2, ct: 1.6, le0: 2.6, le1: 1.2, u0: 0.9, t0: 0.16, t1: 0.1, z0: -0.15, dih: 4, camber: 0.02 },
    stab: { span: 3.35, cr: 2.2, ct: 1.6, le0: -6.1, le1: -6.4, u0: 0.95, t0: 0.1, z0: 0.35 },
    fins: [{ x: 3.3, cr: 1.9, ct: 1.2, le0: -6.0, le1: -6.6, u0: 0.5, t0: 0.11, z0: -0.5, z1: 1.5 }, { x: -3.3, cr: 1.9, ct: 1.2, le0: -6.0, le1: -6.6, u0: 0.5, t0: 0.11, z0: -0.5, z1: 1.5 }],
    canopy: CAN([[0, .3], [.15, .45], [.45, .5], [.75, .46], [.92, .3], [1, .05]], [[0, .05], [.15, .4], [.45, .48], [.75, .44], [.92, .28], [1, .04]], 6.1, 4.5),
    noseGuns: [{ x: -0.22, z: 0.05, y0: 7.6, y1: 8.5 }, { x: 0.22, z: 0.05, y0: 7.6, y1: 8.5 }, { x: -0.12, z: 0.3, y0: 7.6, y1: 8.4 }, { x: 0.12, z: 0.3, y0: 7.6, y1: 8.4 },
      { x: -0.72, z: -0.15, y0: 4.6, y1: 6.1, r: 0.09 }, { x: -0.72, z: 0.1, y0: 4.6, y1: 6.1, r: 0.09 }, { x: 0.72, z: -0.15, y0: 4.6, y1: 6.1, r: 0.09 }, { x: 0.72, z: 0.1, y0: 4.6, y1: 6.1, r: 0.09 }],
    turret: { y: -2.3, r: 0.55, guns: 2 }, pilot: { y: 5.4 }, tail: [0, -7.9, 0.8],
    paint: { fs: [-6.5, -4.0, -1.5, 1.0, 3.5, 6.0], body: { c: '#3b3b29', gloss: 22, spec: 0.12 }, nac: { c: '#3b3b29', ring: '#34342a', pin: '#1d1d16' }, spin: { c: '#2a2a22' },
      wing: { gl: 22, sp: 0.08, c: '#3b3b29', under: '#6c6e6e', emblem: { ...STAR, u: 0.72, r: 1.05 } } }, // Olivgrün über Neutralgrau
  },
  f6f: { // Grumman F6F-3 Hellcat: Spannweite 13,1 m, Länge 10,2 m, wuchtiger Rumpf, gerade Flügel mit stumpfen Enden, 6× 12,7 mm; Dreifarbenanstrich der Navy
    fit: 1,
    fuse: { y0: -5.0, y1: 5.2, n: 2.0, W: [[0, .08], [.1, .2], [.3, .44], [.5, .62], [.65, .7], [.8, .74], [.92, .74], [1, .68]], H: [[0, .12], [.1, .24], [.3, .48], [.5, .66], [.65, .76], [.8, .8], [.92, .78], [1, .7]], Z: [[0, .3], [.4, .06], [.6, 0], [1, 0]] },
    wing: { span: 6.55, cr: 3.2, ct: 1.75, le0: 1.5, le1: 0.85, u0: 0.93, t0: 0.15, t1: 0.1, z0: -0.35, dih: 7, camber: 0.02 },
    stab: { span: 2.55, cr: 1.45, ct: 0.85, le0: -3.75, le1: -4.05, u0: 0.75, t0: 0.1, z0: 0.15 },
    fin: { cr: 1.9, ct: 0.9, le0: -3.4, le1: -4.6, u0: 0.65, t0: 0.1, z0: 0.2, z1: 1.75 },
    canopy: CAN([[0, .3], [.12, .4], [.35, .43], [.65, .4], [.88, .24], [1, .04]], [[0, .05], [.12, .38], [.35, .46], [.65, .42], [.88, .24], [1, .03]], 0.7, -1.2),
    spinner: { y0: 5.1, y1: 5.65, r: 0.42 }, prop: { R: 1.68, n: 3 }, exh: { y0: 3.4, dy: 0.2, n: 3, z: -0.25 },
    guns: { u: [0.47, 0.53, 0.59], len: 0.3 }, pilot: { y: -0.3 }, tail: [0, -4.9, 1.7],
    paint: { fs: [-3.9, -2.7, -1.6, 1.4, 2.6, 3.8], body: { c: '#1f2836', gloss: 24, spec: 0.12 }, spin: { c: '#1d2024' }, // dunkles Seeblau oben
      wing: { gl: 24, sp: 0.08, c: '#1f2836', under: '#a9aaa6', emblem: STAR } },
  },
  tbf: { // Grumman TBF-1C Avenger: Spannweite 16,5 m, Länge 12,5 m, tiefer Rumpf mit Bombenschacht, lange Kanzel mit Kugelturm (12,7 mm) am Ende, drei Mann; Dreifarbenanstrich der Navy
    fit: 1,
    fuse: { y0: -6.4, y1: 6.1, n: 2.0, W: [[0, .12], [.1, .28], [.3, .6], [.5, .84], [.65, .94], [.8, .96], [.92, .9], [1, .78]], H: [[0, .14], [.1, .3], [.3, .6], [.5, .84], [.65, .94], [.8, .96], [.92, .9], [1, .76]], Z: [[0, .35], [.4, .08], [.6, 0], [1, 0]] },
    wing: { span: 8.25, cr: 3.7, ct: 1.5, le0: 1.9, le1: 0.6, u0: 0.92, t0: 0.15, t1: 0.09, z0: -0.15, dih: 5, camber: 0.02 },
    stab: { span: 3.0, cr: 1.7, ct: 1.0, le0: -4.8, le1: -5.2, u0: 0.7, t0: 0.1, z0: 0.25 },
    fin: { cr: 2.7, ct: 1.1, le0: -4.4, le1: -6.3, u0: 0.6, t0: 0.1, z0: 0.3, z1: 2.3 },
    canopy: CAN([[0, .24], [.08, .34], [.25, .4], [.55, .42], [.8, .4], [.94, .3], [1, .06]], [[0, .05], [.08, .32], [.25, .42], [.55, .46], [.8, .44], [.94, .3], [1, .04]], 2.6, -1.6),
    turret: { y: -1.9, r: 0.5, guns: 1 }, // Kugelturm am Kanzelende
    spinner: { y0: 6.0, y1: 6.6, r: 0.45 }, prop: { R: 1.95, n: 3 }, exh: { y0: 4.6, dy: 0.22, n: 3, z: -0.25 },
    guns: { u: [0.42], len: 0.3 }, pilot: { y: 1.8 }, crew2: { y: 0.2 }, tail: [0, -6.3, 2.2],
    paint: { fs: [-5.2, -3.8, -2.4, 1.4, 3.0, 4.4], body: { c: '#212a36', gloss: 22, spec: 0.1 }, spin: { c: '#1d2024' },
      wing: { gl: 22, sp: 0.08, c: '#212a36', under: '#a9aaa6', emblem: { ...STAR, u: 0.66, r: 0.82 } } },
  },
  sb2c: { // Curtiss SB2C-1 Helldiver: Spannweite 15,2 m, Länge 11,2 m, kurzer Rumpf mit großem Leitwerk, lange Kanzel, Heckschütze mit zwei 7,62 mm; Sturzflugbremsen in den Klappen
    fit: 1,
    fuse: { y0: -5.6, y1: 5.6, n: 2.1, W: [[0, .1], [.1, .22], [.3, .46], [.5, .62], [.65, .7], [.8, .72], [.92, .7], [1, .64]], H: [[0, .14], [.1, .28], [.3, .52], [.5, .7], [.65, .78], [.8, .8], [.92, .76], [1, .66]], Z: [[0, .3], [.4, .06], [.6, 0], [1, 0]] },
    wing: { span: 7.6, cr: 3.4, ct: 1.3, le0: 1.7, le1: 0.4, u0: 0.9, t0: 0.15, t1: 0.09, z0: -0.3, dih: 6, camber: 0.02 },
    stab: { span: 2.9, cr: 1.7, ct: 1.0, le0: -4.0, le1: -4.4, u0: 0.7, t0: 0.1, z0: 0.2 },
    fin: { cr: 2.6, ct: 1.2, le0: -3.6, le1: -5.4, u0: 0.6, t0: 0.1, z0: 0.25, z1: 2.1 },
    canopy: CAN([[0, .24], [.08, .34], [.25, .4], [.55, .41], [.8, .38], [.94, .28], [1, .05]], [[0, .05], [.08, .32], [.25, .42], [.55, .44], [.8, .4], [.94, .26], [1, .04]], 2.3, -2.0),
    spinner: { y0: 5.5, y1: 6.1, r: 0.42 }, prop: { R: 1.85, n: 3 }, exh: { y0: 4.0, dy: 0.2, n: 3, z: -0.2 },
    guns: { u: [0.4, 0.46], len: 0.3 }, pilot: { y: 1.4 }, crew2: { y: -1.3 }, rearGun: { y0: -1.7, y1: -2.8, z: 0.32 }, tail: [0, -5.5, 2.1],
    paint: { fs: [-4.4, -3.2, -2.0, 1.2, 2.6, 4.0], body: { c: '#212a36', gloss: 22, spec: 0.1 }, spin: { c: '#1d2024' },
      wing: { gl: 22, sp: 0.08, c: '#212a36', under: '#a9aaa6', emblem: { ...STAR, u: 0.62, r: 0.78 } } },
  },
});

usEras();
// Zero der Begleitjäger und des Rottenfliegers: ohne Führungsband
/* Schulmaschinen der Heimat, Schulorange (gedeckt, der Renderer hellt auf) */
const ORANGE = '#6a3414';
SPECS.a6m2k = { ...SPECS.a6m2, // A6M2-K: zweisitzige Zero, ab März 1944 im Dienst; Schüler vorn im offenen Sitz, Lehrer dahinter unter der Haube, Flossen am Heck, nur Rumpf-MGs
  canopy: CAN([[0, .34], [.15, .42], [.4, .43], [.65, .36], [.88, .2], [1, .04]], [[0, .12], [.15, .4], [.35, .45], [.6, .4], [.85, .24], [1, .03]], 0.2, -1.85),
  pilot: { y: 0.95 }, crew2: { y: -0.55 }, strake: { x: 0.42, y: -3.1, z: 0.1, r: [0.3, 1.2, 0.035] }, guns: null, antenna: { y: -1.2 },
  paint: { ...SPECS.a6m2.paint, body: { c: ORANGE, gloss: 30, spec: 0.14 }, stripes: [], wing: { gl: 30, sp: 0.1, c: ORANGE, under: ORANGE, emblem: HINO } } };
SPECS.k5y = { // Yokosuka K5Y1 Typ 93 „Akatombo“ (rote Libelle): Doppeldecker, Spannweite 11,0 m, Länge 8,05 m, Neunzylinder Amakaze mit 340 PS, zwei offene Sitze
  fit: 1,
  fuse: { y0: -4.5, y1: 2.9, n: 2.4, W: [[0, .06], [.1, .16], [.3, .34], [.5, .44], [.7, .47], [.86, .46], [.9, .6], [.98, .6], [1, .5]], H: [[0, .1], [.1, .2], [.3, .38], [.5, .5], [.7, .55], [.86, .52], [.9, .6], [.98, .6], [1, .5]], Z: [[0, .25], [.3, .1], [.6, 0], [1, 0]] },
  wing: { span: 5.5, cr: 1.62, ct: 1.55, le0: 1.75, le1: 1.45, u0: 0.86, t0: 0.12, t1: 0.1, z0: 1.05, dih: 1.5, camber: 0.03 },
  wing2: { span: 5.3, cr: 1.55, ct: 1.5, le0: 0.95, le1: 0.75, u0: 0.86, t0: 0.12, t1: 0.1, z0: -0.55, dih: 3.5, camber: 0.03 }, struts: [[3.7, 1.0], [3.7, 0.2], [0.55, 1.1], [0.55, 0.4]],
  stab: { span: 1.75, cr: 1.15, ct: 0.8, le0: -3.15, le1: -3.45, u0: 0.6, t0: 0.09, z0: 0.22, dih: 0 },
  fin: { cr: 1.35, ct: 0.8, le0: -3.3, le1: -3.9, u0: 0.5, t0: 0.09, z0: 0.2, z1: 1.5 },
  spinner: { y0: 2.85, y1: 3.2, r: 0.16 }, prop: { R: 1.3, n: 2 }, spats: { x: 0.85, y: 1.35, z: -1.35, r: [0.12, 0.38, 0.38] },
  pilot: { y: -0.25 }, crew2: { y: -1.45 }, tail: [0, -4.4, 1.4],
  paint: { fs: [-3.6, -2.4, -1.0, 0.8, 2.05], body: { c: ORANGE, gloss: 26, spec: 0.12 }, nose: { y: 2.12, c: '#22201d', pin: '#22201d' }, spin: { c: '#5a3a22', tip: '#5a3a22' },
    wing: { gl: 24, sp: 0.08, c: ORANGE, under: ORANGE, emblem: { ...HINO, u: 0.66, r: 0.6 } } },
};
/* Mission 7 (Juni 1944): Hinomaru mit weißem Rand auf dunkelgrüner Oberseite */
const HINO44 = { ...HINO, ring: '#b9b5a9' };
SPECS.a6m5 = { ...SPECS.a6m2, // A6M5 Typ 0 Modell 52: Flügel auf 11,0 m gekürzt mit runden Enden, einzelne Auspuffstutzen am Haubenrand, längere 20-mm-Rohre
  wing: { ...SPECS.a6m2.wing, span: 5.5, ct: 1.42, le1: 0.86, u0: 0.86 }, exh: { y0: 2.35, dy: 0.16, n: 4, z: -0.05 }, guns: { u: [0.49], len: 0.62 },
  spinner: { y0: 3.95, y1: 4.7, r: 0.4 }, prop: { R: 1.52, n: 3 },
  paint: { ...SPECS.a6m2.paint, body: { c: '#27301f', gloss: 26, spec: 0.14 }, wing: { gl: 26, sp: 0.09, c: '#27301f', under: '#7a7a66', emblem: HINO44, idLE: IJN_LE } } };
SPECS.a6m5w = { ...SPECS.a6m5, paint: { ...SPECS.a6m5.paint, stripes: [] } };
SPECS.b6n2 = { fit: 1, // Nakajima B6N2 Tenzan: Spannweite 14,9 m, Länge 10,9 m, Kasei-Sternmotor mit Vierblattschraube, lange Kanzel für drei Mann, Torpedo rechts unter dem Rumpf, vorgeneigtes Seitenleitwerk
  fuse: { y0: -5.35, y1: 4.75, n: 2.1, W: [[0, .14], [.1, .24], [.3, .42], [.5, .58], [.65, .66], [.8, .72], [.92, .74], [1, .68]], H: [[0, .2], [.1, .3], [.3, .48], [.5, .62], [.65, .7], [.8, .74], [.92, .74], [1, .68]], Z: [[0, .26], [.4, .06], [.6, 0], [1, 0]] },
  wing: { span: 7.45, cr: 3.35, ct: 1.3, le0: 1.75, le1: 0.75, u0: 0.88, t0: 0.15, t1: 0.09, z0: -0.4, dih: 6, camber: 0.02 },
  stab: { span: 2.85, cr: 1.5, ct: 0.85, le0: -3.75, le1: -4.1, u0: 0.75, t0: 0.1, z0: 0.18 },
  fin: { cr: 1.75, ct: 1.15, le0: -3.55, le1: -3.95, u0: 0.75, t0: 0.1, z0: 0.2, z1: 1.95 },
  canopy: CAN([[0, .26], [.05, .37], [.18, .43], [.5, .44], [.82, .41], [.94, .31], [1, .06]], [[0, .05], [.05, .33], [.18, .43], [.5, .45], [.82, .41], [.94, .27], [1, .04]], 2.55, -2.1),
  spinner: { y0: 4.7, y1: 5.55, r: 0.46 }, prop: { R: 1.7, n: 4 }, exh: { y0: 3.5, dy: 0.2, n: 3, z: -0.1 },
  pilot: { y: 1.75 }, crew2: { y: -1.25 }, rearGun: { y0: -1.7, y1: -2.95, z: 0.32 }, strake: { x: 0.28, y: 0.7, z: -0.98, r: [0.23, 2.7, 0.23] }, tail: [0, -5.25, 1.85],
  paint: { fs: [-4.4, -3.2, -2.2, 2.4, 3.2, 3.9], body: { c: '#2b3322', gloss: 26, spec: 0.14 }, spin: { c: '#5a4c3c' }, wing: { gl: 26, sp: 0.09, c: '#2b3322', under: '#7a7a66', emblem: { ...HINO44, u: 0.6, r: 0.74 }, idLE: IJN_LE } } };
SPECS.b6n2b = { ...SPECS.b6n2, paint: { ...SPECS.b6n2.paint, stripes: [{ y0: -3.45, y1: -2.95, n: 1, cols: ['#b4ae9e'] }] } }; // die Maschine von Arai: weißes Rumpfband
SPECS.d4y1 = { fit: 1, // Yokosuka D4Y1 Suisei: Spannweite 11,5 m, Länge 10,2 m, flüssigkeitsgekühlter Reihenmotor Atsuta in schlanker Nase, zwei Mann, Bombe im Schacht
  fuse: { y0: -5.15, y1: 4.45, n: 2.2, W: [[0, .07], [.1, .17], [.3, .34], [.5, .46], [.65, .5], [.8, .47], [.92, .4], [1, .32]], H: [[0, .12], [.1, .22], [.3, .4], [.5, .55], [.65, .62], [.8, .6], [.92, .5], [1, .38]], Z: [[0, .28], [.4, .06], [.6, 0], [1, 0]] },
  wing: { span: 5.75, cr: 2.75, ct: 1.15, le0: 1.4, le1: 0.65, u0: 0.86, t0: 0.15, t1: 0.09, z0: -0.35, dih: 6, camber: 0.02 },
  stab: { span: 2.2, cr: 1.2, ct: 0.7, le0: -3.75, le1: -4.05, u0: 0.75, t0: 0.1, z0: 0.15 },
  fin: { cr: 1.65, ct: 0.7, le0: -3.45, le1: -4.5, u0: 0.6, t0: 0.1, z0: 0.2, z1: 1.6 },
  canopy: CAN([[0, .22], [.06, .32], [.2, .38], [.5, .39], [.8, .36], [.93, .27], [1, .05]], [[0, .05], [.06, .3], [.2, .4], [.5, .42], [.8, .37], [.93, .24], [1, .03]], 1.7, -1.8),
  spinner: { y0: 4.4, y1: 5.1, r: 0.33 }, prop: { R: 1.6, n: 3 }, exh: { y0: 2.7, dy: 0.18, n: 6, z: 0.12 },
  pilot: { y: 0.95 }, crew2: { y: -1.1 }, rearGun: { y0: -1.45, y1: -2.45, z: 0.3 }, tail: [0, -5.05, 1.5],
  paint: { fs: [-4.2, -3.0, -2.0, 1.9, 2.7, 3.6], body: { c: '#27301f', gloss: 26, spec: 0.14 }, spin: { c: '#5a4c3c' }, wing: { gl: 26, sp: 0.09, c: '#27301f', under: '#7a7a66', emblem: { ...HINO44, u: 0.58, r: 0.6 }, idLE: IJN_LE } } };
/* Mission 11 (Februar 1945): Einheitsanstrich Glossy Sea Blue der Navy seit 1944; F4U-1D des Marine Corps vom Träger, F6F-5 */
for (const [n, o] of [['f4ud', 'f4u'], ['f6f5', 'f6f']]) { const P = SPECS[o + '@2'].paint; SPECS[n] = { ...SPECS[o + '@2'], paint: { ...P, body: { c: '#18222f', gloss: 46, spec: 0.24 }, wing: { ...P.wing, c: '#18222f', under: '#18222f', gl: 46, sp: 0.16 } } }; }
SPECS.f6f17 = { ...SPECS['f6f@2'], paint: { ...SPECS['f6f@2'].paint, num: 1 } }; // die Hellcat mit der Nummer 17
/* Mission 8 (Oktober 1944): Zero mit 250-kg-Bombe am Rumpf statt des Zusatztanks; Arais Maschine trägt weiter das weiße Band. FM-2: höheres Seitenleitwerk, vier statt sechs MG, dunkelblauer Anstrich */
const BOMBE250 = { x: 0.01, y: 0.35, z: -0.92, r: [0.19, 0.85, 0.19] };
SPECS.a6m5t = { ...SPECS.a6m5w, strake: BOMBE250 };
SPECS.k11w = { fit: 1, // Kyūshū K11W1 Shiragiku („weiße Chrysantheme“): Schulflugzeug für Funker und Bombenschützen, Spannweite 14,98 m, Länge 10,24 m, Neunzylinder Amakaze mit 515 PS, festes Fahrwerk, bauchiger Rumpf, langes Glasdach; hier mit zwei 250-kg-Bomben
  fuse: { y0: -5.75, y1: 3.75, n: 2.7, W: [[0, .07], [.1, .17], [.3, .36], [.5, .56], [.65, .64], [.8, .62], [.88, .58], [.91, .66], [.98, .66], [1, .56]], H: [[0, .12], [.1, .24], [.3, .5], [.5, .78], [.65, .86], [.8, .76], [.88, .6], [.91, .66], [.98, .66], [1, .56]], Z: [[0, .32], [.3, .1], [.55, -.12], [.8, -.06], [1, 0]] },
  wing: { span: 7.49, cr: 2.55, ct: 1.35, le0: 1.5, le1: 0.75, u0: 0.82, t0: 0.15, t1: 0.1, z0: -0.1, dih: 3.5, camber: 0.025 },
  stab: { span: 2.55, cr: 1.4, ct: 0.85, le0: -4.2, le1: -4.6, u0: 0.65, t0: 0.09, z0: 0.2 },
  fin: { cr: 1.75, ct: 0.95, le0: -4.0, le1: -4.7, u0: 0.55, t0: 0.09, z0: 0.2, z1: 1.75 },
  canopy: CAN([[0, .34], [.06, .46], [.2, .5], [.5, .52], [.8, .46], [.93, .34], [1, .08]], [[0, .05], [.08, .34], [.22, .46], [.5, .46], [.8, .4], [.93, .24], [1, .04]], 2.0, -1.7),
  spinner: { y0: 3.7, y1: 4.1, r: 0.2 }, prop: { R: 1.35, n: 2 }, exh: { y0: 2.7, dy: 0.18, n: 2, z: -0.2 },
  pilot: { y: 1.1 }, spats: { x: 1.5, y: 1.35, z: -1.35, r: [0.13, 0.4, 0.4] }, strake: { x: 1.02, y: 0.55, z: -0.78, r: [0.19, 0.85, 0.19] }, tail: [0, -5.6, 1.65],
  paint: { fs: [-4.6, -3.4, -2.2, 1.8, 2.7], body: { c: '#30382a', gloss: 16, spec: 0.08 }, nose: { y: 2.95, c: '#1a1a18' }, spin: { c: '#5a3a22' },
    wing: { gl: 16, sp: 0.06, c: '#30382a', under: ORANGE, emblem: { ...HINO44, u: 0.68, r: 0.74 }, idLE: IJN_LE } } };
SPECS.a6m5tb = { ...SPECS.a6m5, strake: BOMBE250 };
SPECS.fm2 = { ...SPECS['f4f@2'], fin: { ...SPECS.f4f.fin, cr: 1.6, z1: 1.9 }, guns: { u: [0.5, 0.58], len: 0.3 }, paint: { ...SPECS['f4f@2'].paint, body: { c: '#1f2a3a', gloss: 36, spec: 0.18 }, wing: { ...SPECS['f4f@2'].paint.wing, c: '#1f2a3a', under: '#1f2a3a', gl: 36 } } };
/* Mission 10 (Dezember 1944) */
SPECS.b29 = { fit: 1, // Boeing B-29 Superfortress: Spannweite 43,1 m, Länge 30,2 m, vier Wright R-3350 mit Vierblattschrauben (5 m), runde Glasnase, ferngesteuerte Türme oben vorn und hinten, Heckstand; blankes Aluminium ohne Tarnung
  fuse: { y0: -15.1, y1: 15.1, n: 2.0, W: [[0, .3], [.05, .5], [.2, .86], [.4, 1.28], [.52, 1.42], [.86, 1.44], [.93, 1.3], [.975, .95], [1, .35]], H: [[0, .36], [.05, .58], [.2, .92], [.4, 1.3], [.52, 1.44], [.86, 1.46], [.93, 1.32], [.975, .95], [1, .35]], Z: [[0, .5], [.25, .25], [.5, 0], [1, -.05]] },
  nac: [{ x: 4.5, y0: -1.6, y1: 8.1, n: 2.1, Z: -.35, W: [[0, .1], [.2, .5], [.5, .8], [.8, .9], [.95, .88], [1, .74]], H: [[0, .12], [.2, .6], [.5, 1.0], [.8, 1.1], [.95, 1.0], [1, .8]], spinner: { y0: 8.0, y1: 8.75, r: .36 }, prop: { R: 2.53, n: 4 }, exh: { y0: 5.6, dy: .3, n: 2, z: .1 } },
    { x: 9.3, y0: -1.2, y1: 7.3, n: 2.1, Z: 0, W: [[0, .1], [.2, .48], [.5, .78], [.8, .88], [.95, .86], [1, .72]], H: [[0, .12], [.2, .58], [.5, .98], [.8, 1.06], [.95, .98], [1, .78]], spinner: { y0: 7.2, y1: 7.95, r: .36 }, prop: { R: 2.53, n: 4 }, exh: { y0: 4.9, dy: .3, n: 2, z: .15 } }],
  wing: { span: 21.55, cr: 5.4, ct: 2.1, le0: 5.0, le1: 2.35, u0: .93, t0: .17, t1: .1, z0: -.05, dih: 4.5, camber: .02 },
  stab: { span: 6.55, cr: 3.5, ct: 1.6, le0: -10.2, le1: -11.3, u0: .82, t0: .1, z0: .55 },
  fin: { cr: 5.2, ct: 2.0, le0: -8.6, le1: -12.4, u0: .7, t0: .09, z0: .6, z1: 5.6 },
  turret: [{ y: 9.6, r: .62, guns: 2 }, { y: -4.4, r: .62, guns: 2 }, { y: -2.1, r: .36, guns: 0 }], tail: [0, -15, 1.2],
  paint: { fs: [-12.5, -9.5, -6.2, -3.0, 1.0, 5.2, 8.3, 11.6], body: { c: '#6a7075', gloss: 70, spec: .5 }, nose: { y: 13.1, c: '#262d33', pin: '#4a5055' }, nac: { c: '#666c71', ring: '#4d5256', pin: '#33373a' }, spin: { c: '#3c4043' },
    wing: { gl: 80, sp: .42, c: '#6c7277', under: '#5e6468', emblem: { ...STARBAR, u: .66, r: 1.35, edge: null } } } };
/* Mission 18: G4M1 ohne Waffen, weiß übermalt, grüne Kreuze statt der roten Sonnen */
SPECS.g4m1w = { ...SPECS.g4m1, paint: { ...SPECS.g4m1.paint, body: { c: '#b9b8ad', gloss: 26, spec: 0.12 }, glare: { ...SPECS.g4m1.paint.glare, c: '#4a5358' }, nac: { c: '#b4b3a8', ring: '#2a2a28', pin: '#2a2a28' },
  wing: { gl: 26, sp: 0.08, c: '#bab9ae', under: '#b0afa4', emblem: { shape: 'kreuz', u: 0.66, r: 1.15, disc: '#24513a' } } } };
SPECS.p38l = { ...SPECS.p38, paint: { ...SPECS.p38.paint, nac: { ...SPECS.p38.paint.nac, c: '#83878a' }, body: { c: '#878b8d', gloss: 60, spec: 0.35 }, wing: { ...SPECS.p38.paint.wing, gl: 60, sp: 0.3, c: '#85898b', under: '#7e8284', emblem: { ...STARBAR, r: 0.5 } } } }; // blankes Metall, Sommer 1945
SPECS.j2m3 = { fit: 1, // Mitsubishi J2M3 Raiden: Spannweite 10,8 m, Länge 9,7 m, dicker, spindelförmiger Rumpf um den Kasei-Doppelsternmotor mit langer Welle und Vierblattschraube, vier 20 mm in den Flügeln
  fuse: { y0: -4.75, y1: 4.45, n: 2.0, W: [[0, .1], [.1, .24], [.3, .5], [.5, .7], [.65, .77], [.8, .74], [.92, .62], [1, .48]], H: [[0, .14], [.1, .28], [.3, .54], [.5, .76], [.65, .84], [.8, .78], [.92, .64], [1, .48]], Z: [[0, .28], [.4, .06], [.6, 0], [1, 0]] },
  wing: { span: 5.4, cr: 2.75, ct: 1.25, le0: 1.35, le1: .6, u0: .84, t0: .15, t1: .09, z0: -.32, dih: 6, camber: .02 },
  stab: { span: 2.25, cr: 1.25, ct: .75, le0: -3.5, le1: -3.8, u0: .7, t0: .1, z0: .15 },
  fin: { cr: 1.75, ct: .85, le0: -3.1, le1: -4.2, u0: .6, t0: .1, z0: .2, z1: 1.75 },
  canopy: CAN([[0, .34], [.1, .43], [.3, .47], [.55, .45], [.8, .32], [1, .05]], [[0, .05], [.1, .38], [.3, .48], [.55, .46], [.8, .3], [1, .03]], .9, -1.2),
  spinner: { y0: 4.35, y1: 5.35, r: .5 }, prop: { R: 1.65, n: 4 }, exh: { y0: 2.7, dy: .18, n: 4, z: -.1 }, guns: { u: [.4, .5], len: .4 }, pilot: { y: -.1 }, antenna: { y: -.95 }, tail: [0, -4.6, 1.6],
  paint: { fs: [-3.8, -2.6, -1.6, 1.3, 2.2, 3.2], body: { c: '#27301f', gloss: 26, spec: .14 }, spin: { c: '#5a4c3c' }, wing: { gl: 26, sp: .09, c: '#27301f', under: '#7a7a66', emblem: HINO44, idLE: IJN_LE } } };
/* Mission 12 (März 1945) */
SPECS.j1n1sa = { fit: 1, box: 116, ex: .55, // Nakajima J1N1-Sa Gekkō Modell 11 Kō: Spannweite 17,0 m, Länge 12,2 m, zwei Sakae-Sternmotoren, zwei Mann, glatter Rumpfrücken; drei 20-mm-Kanonen hinter der Kanzel, schräg nach oben und vorn
  fuse: { y0: -7.1, y1: 5.0, n: 2.1, W: [[0, .1], [.1, .22], [.3, .42], [.5, .58], [.65, .64], [.8, .6], [.92, .44], [.98, .24], [1, .08]], H: [[0, .16], [.1, .28], [.3, .48], [.5, .68], [.65, .76], [.8, .68], [.92, .46], [.98, .24], [1, .08]], Z: [[0, .3], [.4, .08], [.6, 0], [1, -.08]] },
  nac: { x: 2.72, y0: -2.9, y1: 3.75, n: 2.1, Z: -.12, W: [[0, .06], [.2, .3], [.5, .54], [.8, .64], [.95, .64], [1, .56]], H: [[0, .06], [.2, .32], [.5, .58], [.8, .66], [.95, .64], [1, .56]], spinner: { y0: 3.7, y1: 4.45, r: .32 }, prop: { R: 1.52, n: 3 }, exh: { y0: 2.4, dy: .2, n: 3, z: 0 } },
  wing: { span: 8.49, cr: 3.65, ct: 1.35, le0: 2.35, le1: .95, u0: .86, t0: .15, t1: .09, z0: -.15, dih: 5, camber: .02 },
  stab: { span: 3.0, cr: 1.55, ct: .85, le0: -5.0, le1: -5.4, u0: .72, t0: .1, z0: .2 },
  fin: { cr: 2.1, ct: .95, le0: -4.7, le1: -6.1, u0: .6, t0: .1, z0: .25, z1: 2.5 },
  canopy: CAN([[0, .24], [.08, .36], [.25, .43], [.6, .43], [.85, .36], [1, .06]], [[0, .05], [.08, .32], [.25, .46], [.6, .46], [.85, .32], [1, .03]], 3.1, -.9),
  pilot: { y: 1.9 }, crew2: { y: -.2 }, noseGuns: [{ x: -.17, z: .86, y0: -2.2, y1: -1.25, r: .06 }, { x: 0, z: .9, y0: -2.35, y1: -1.4, r: .06 }, { x: .17, z: .86, y0: -2.2, y1: -1.25, r: .06 }], antenna: { y: -1.05 }, tail: [0, -7, 2.0],
  paint: { fs: [-5.9, -4.3, -2.9, -1.2, 3.2, 4.2], body: { c: '#232b1f', gloss: 24, spec: .13 }, nac: { c: '#232b1f', ring: '#17191a', pin: '#17191a' }, spin: { c: '#4a3c2e' }, wing: { gl: 24, sp: .08, c: '#232b1f', under: '#232b1f', emblem: { ...HINO44, u: .66, r: .8 }, idLE: IJN_LE } } };
/* Mission 13 (März 1945) */
SPECS.n1k2 = { fit: 1, // Kawanishi N1K2-J Shiden-Kai Modell 21: Spannweite 12,0 m, Länge 9,35 m, Tiefdecker mit dem schlanken Homare-Doppelsternmotor, Vierblattschraube (3,3 m), vier 20 mm Typ 99-2 in den Flügeln, Tropfenhaube
  fuse: { y0: -4.6, y1: 4.05, n: 2.0, W: [[0, .1], [.1, .2], [.3, .38], [.5, .53], [.65, .6], [.8, .63], [.92, .62], [1, .55]], H: [[0, .15], [.1, .27], [.3, .46], [.5, .62], [.65, .7], [.8, .68], [.92, .65], [1, .56]], Z: [[0, .28], [.4, .06], [.6, 0], [1, 0]] },
  wing: { span: 5.99, cr: 2.85, ct: 1.25, le0: 1.55, le1: .75, u0: .88, t0: .15, t1: .09, z0: -.38, dih: 6, camber: .02 },
  stab: { span: 2.35, cr: 1.3, ct: .75, le0: -3.4, le1: -3.7, u0: .75, t0: .1, z0: .2 },
  fin: { cr: 1.9, ct: .85, le0: -2.9, le1: -4.1, u0: .6, t0: .1, z0: .2, z1: 1.85 },
  canopy: CAN([[0, .26], [.1, .37], [.3, .42], [.6, .4], [.85, .27], [1, .05]], [[0, .05], [.1, .36], [.3, .47], [.6, .45], [.85, .28], [1, .03]], .95, -1.15),
  spinner: { y0: 3.95, y1: 4.8, r: .4 }, prop: { R: 1.65, n: 4 }, exh: { y0: 2.75, dy: .17, n: 4, z: -.05 }, guns: { u: [.33, .42], len: .5 }, pilot: { y: -.05 }, antenna: { y: -.9 }, tail: [0, -4.5, 1.7],
  paint: { fs: [-3.6, -2.5, -1.5, 1.35, 2.2, 3.1], body: { c: '#29341f', gloss: 26, spec: .14 }, nose: { y: 3.2, c: '#252f1d', pin: '#1c2317' }, spin: { c: '#5a4030' }, stripes: [{ y0: -2.75, y1: -2.35, n: 1, cols: ['#b4ae9e'] }],
    wing: { gl: 26, sp: .09, c: '#29341f', under: '#8a8c86', emblem: { ...HINO44, u: .6, r: .66 }, idLE: IJN_LE } } };
SPECS.n1k2w = { ...SPECS.n1k2, paint: { ...SPECS.n1k2.paint, stripes: [] } }; // Rottenflieger und die übrigen Maschinen: ohne das weiße Band des Schwarmführers
SPECS.n1k2b = { ...SPECS.n1k2w, strake: { x: 1.95, y: 1.75, z: -0.75, r: [0.19, 0.9, 0.19] } }; // Mission 19: zwei 250-kg-Bomben unter den Flächen
for (const [n, o] of [['sb2c4', 'sb2c'], ['tbm3', 'tbf']]) { const P = SPECS[o + '@2'].paint; SPECS[n] = { ...SPECS[o + '@2'], prop: { ...SPECS[o].prop, n: n === 'sb2c4' ? 4 : 3 }, paint: { ...P, body: { c: '#18222f', gloss: 46, spec: 0.24 }, wing: { ...P.wing, c: '#18222f', under: '#18222f', gl: 46, sp: 0.16 } } }; } // Glossy Sea Blue; SB2C-4 mit Vierblattschraube
SPECS.pbm = { // Martin PBM-5 Mariner: Flugboot, Spannweite 36 m, Länge 24 m, Knickflügel mit zwei großen Sternmotoren am Knick, schräge Seitenleitwerke, drei Waffentürme
  fit: 1,
  fuse: { y0: -12.4, y1: 11.4, n: 2.5, W: [[0, .1], [.08, .4], [.25, .95], [.45, 1.45], [.65, 1.6], [.82, 1.5], [.93, 1.1], [1, .35]], H: [[0, .2], [.08, .6], [.25, 1.15], [.45, 1.6], [.65, 1.75], [.82, 1.6], [.93, 1.15], [1, .35]], Z: [[0, .8], [.3, .3], [.6, 0], [1, -.05]] },
  nac: { x: 4.5, y0: -2.6, y1: 5.2, n: 2.1, Z: 1.5, W: [[0, .12], [.2, .55], [.5, .95], [.8, 1.0], [1, .86]], H: [[0, .12], [.2, .55], [.5, .95], [.8, 1.0], [1, .86]], spinner: { y0: 5.15, y1: 5.7, r: .3 }, prop: { R: 2.45, n: 4 }, exh: { y0: 3.4, dy: .3, n: 3, z: 0 } },
  wing: { span: 18, cr: 5.0, ct: 1.9, le0: 3.0, le1: 1.2, u0: .3, t0: .16, t1: .09, z0: 1.2, dih: 3, camber: .02 },
  stab: { span: 4.6, cr: 2.2, ct: 1.6, le0: -9.4, le1: -9.7, u0: .85, t0: .1, z0: 1.7 },
  fins: [{ x: 4.5, cr: 2.6, ct: 1.5, le0: -9.0, le1: -9.8, u0: .5, t0: .1, z0: .9, z1: 3.6 }, { x: -4.5, cr: 2.6, ct: 1.5, le0: -9.0, le1: -9.8, u0: .5, t0: .1, z0: .9, z1: 3.6 }],
  canopy: CAN([[0, .3], [.2, .7], [.5, .8], [.8, .65], [1, .05]], [[0, .05], [.2, .5], [.5, .6], [.8, .45], [1, .04]], 8.6, 5.8),
  turret: [{ y: 10.4, r: .6, guns: 2 }, { y: -1.2, r: .62, guns: 2 }], pilot: { y: 7.6 }, tail: [0, -12.2, 1.4],
  paint: { fs: [-9.0, -6.0, -3.0, 0.0, 3.0, 6.0, 9.0], body: { c: '#2b3a4a', gloss: 26, spec: .14 }, nac: { c: '#2b3a4a', ring: '#17191e', pin: '#17191e' }, spin: { c: '#1d2024' },
    wing: { gl: 26, sp: .1, c: '#2b3a4a', under: '#a6adb2', emblem: { ...SPECS.tbm3.paint.wing.emblem, u: .7, r: 1.1 } } },
};
SPECS.a6m2w = { ...SPECS.a6m2, paint: { ...SPECS.a6m2.paint, stripes: [] } };

/* ---------- Gegnerflugzeuge der Obsidian-Armada ---------- */
const ARMADA = { ring: '#6a1419', mark: '#6a1419', disc: '#141518', shape: 'shard' };
Object.assign(SPECS, {
  e_scout: { // leichter Jäger
    fuse: { y0: -4.2, y1: 3.4, n: 2.2, W: [[0, .09], [.1, .2], [.3, .42], [.55, .66], [.72, .7], [.86, .62], [.96, .5], [1, .45]], H: [[0, .13], [.1, .22], [.3, .44], [.55, .66], [.72, .7], [.86, .62], [.96, .5], [1, .45]], Z: [[0, .25], [.4, .05], [.6, 0], [1, 0]] },
    wing: { span: 4.8, cr: 2.2, ct: 1.2, le0: 1.4, le1: 0.7, u0: 0.82, t0: 0.14, t1: 0.09, z0: -0.3, dih: 6, camber: 0.02 },
    stab: { span: 1.8, cr: 1.1, ct: 0.7, le0: -2.9, le1: -3.3, u0: 0.6, t0: 0.1, z0: 0.18 }, fin: { cr: 1.4, ct: 0.6, le0: -2.7, le1: -3.5, z0: 0.2, z1: 1.35 },
    canopy: CAN([[0, .28], [.15, .38], [.4, .4], [.7, .3], [1, .03]], [[0, .05], [.15, .34], [.4, .42], [.7, .3], [1, .03]], 0.9, -0.8),
    spinner: { y0: 3.35, y1: 4.1, r: 0.38 }, prop: { R: 1.3, n: 3 }, exh: { y0: 2.1, dy: 0.24, n: 3, z: 0.1 }, guns: { u: [0.35], len: 0.25 },
    pilot: { y: 0.1 }, tail: [0, -4.1, 1.3],
    paint: { fs: [-3.2, -1.9, -0.8, 0.9, 1.9, 2.8], body: { c: '#20241d', gloss: 45, spec: 0.22 }, nose: { y: 2.9, c: '#420c10', pin: '#141518' },
      stripes: [{ y0: -2.6, y1: -2.0, n: 3, cols: ['#420c10', '#141518'] }], spin: { c: '#420c10', tip: '#141518' },
      wing: { gl: 34, sp: 0.1, c: '#22261f', under: '#5a6056', tip: { u: 0.84, c: '#420c10', pin: '#141518' }, emblem: { u: 0.6, r: 0.5, ...ARMADA } } },
  },
  e_raider: { // schwerer Jäger mit Sternmotor, Sandtarnung
    fuse: { y0: -4.4, y1: 3.4, n: 2.0, W: [[0, .1], [.1, .24], [.3, .5], [.55, .78], [.72, .88], [.86, .9], [.96, .86], [1, .8]], H: [[0, .14], [.1, .26], [.3, .5], [.55, .76], [.72, .84], [.86, .86], [.96, .82], [1, .76]], Z: [[0, .28], [.4, .05], [.6, 0], [1, 0]] },
    wing: { span: 5.6, cr: 2.7, ct: 1.8, le0: 1.5, le1: 0.9, u0: 0.92, t0: 0.15, t1: 0.1, z0: -0.4, dih: 5, camber: 0.02 },
    stab: { span: 2.1, cr: 1.3, ct: 0.85, le0: -2.95, le1: -3.35, u0: 0.75, t0: 0.1, z0: 0.2 }, fin: { cr: 1.7, ct: 0.75, le0: -2.7, le1: -3.6, z0: 0.22, z1: 1.55 },
    canopy: CAN([[0, .32], [.15, .44], [.4, .47], [.7, .36], [1, .04]], [[0, .05], [.15, .38], [.4, .48], [.7, .34], [1, .03]], 1.0, -1.0),
    spinner: { y0: 3.35, y1: 3.95, r: 0.36 }, prop: { R: 1.5, n: 3 }, exh: { y0: 2.3, dy: 0.3, n: 3, z: -0.05 }, guns: { u: [0.38, 0.44], len: 0.25 },
    pilot: { y: 0.0 }, tail: [0, -4.3, 1.5],
    paint: { fs: [-3.4, -2.3, -1.0, 1.0, 2.0, 2.9], body: { c: '#34332d', gloss: 40, spec: 0.2 }, camo: { c2: '#1e1f1a', s: 0.85, th: 0.55 },
      nose: { y: 2.95, c: '#141518', pin: '#6a1419' }, spin: { c: '#141518', tip: '#6a1419' },
      wing: { gl: 34, sp: 0.1, c: '#3e3d35', under: '#62615a', tip: { u: 0.88, c: '#141518', pin: '#6a1419' }, emblem: { u: 0.62, r: 0.56, ...ARMADA } } },
  },
  e_diver: { // Sturzkampfflieger, violett, leicht gepfeilt
    fuse: { y0: -4.3, y1: 3.6, n: 2.2, W: [[0, .1], [.1, .2], [.3, .42], [.55, .64], [.72, .68], [.86, .6], [.96, .5], [1, .44]], H: [[0, .14], [.1, .24], [.3, .46], [.55, .68], [.72, .72], [.86, .64], [.96, .52], [1, .46]], Z: [[0, .3], [.4, .06], [.6, 0], [1, 0]] },
    wing: { span: 5.3, cr: 2.5, ct: 1.1, le0: 1.3, le1: 0.0, u0: 0.85, t0: 0.14, t1: 0.08, z0: -0.35, dih: 7, camber: 0.02 },
    stab: { span: 1.9, cr: 1.2, ct: 0.7, le0: -2.9, le1: -3.45, u0: 0.6, t0: 0.1, z0: 0.2 }, fin: { cr: 1.6, ct: 0.7, le0: -2.75, le1: -3.6, z0: 0.22, z1: 1.5 },
    canopy: CAN([[0, .28], [.12, .38], [.3, .41], [.6, .38], [.85, .26], [1, .03]], [[0, .05], [.12, .34], [.3, .42], [.6, .4], [.85, .26], [1, .03]], 1.2, -1.4),
    spinner: { y0: 3.55, y1: 4.25, r: 0.38 }, prop: { R: 1.4, n: 3 }, exh: { y0: 2.3, dy: 0.22, n: 4, z: 0.1 }, guns: { u: [0.4], len: 0.22 },
    pilot: { y: 0.4 }, tail: [0, -4.2, 1.45],
    paint: { fs: [-3.3, -2.2, -1.4, 1.2, 2.1, 3.0], body: { c: '#191c22', gloss: 55, spec: 0.26 }, nose: { y: 3.1, c: '#4a3d22', pin: '#141518' }, spin: { c: '#4a3d22', tip: '#141518' },
      stripes: [{ y0: -2.7, y1: -2.2, n: 1, cols: ['#4a3d22'] }],
      wing: { gl: 34, sp: 0.1, c: '#1c1f26', under: '#575c66', tip: { u: 0.86, c: '#4a3d22', pin: '#141518' }, emblem: { u: 0.55, r: 0.5, ...ARMADA } } },
  },
  e_ace: { // Fliegerass: schlanker gelber Renner mit Schachbrettnase
    fuse: { y0: -4.6, y1: 3.9, n: 2.1, W: [[0, .08], [.1, .18], [.3, .38], [.55, .6], [.72, .66], [.86, .58], [.96, .46], [1, .4]], H: [[0, .12], [.1, .22], [.3, .42], [.55, .64], [.72, .68], [.86, .6], [.96, .48], [1, .42]], Z: [[0, .26], [.4, .05], [.6, 0], [1, 0]] },
    wing: { span: 4.9, cr: 2.3, ct: 0.9, le0: 1.3, le1: 0.35, u0: 0.9, t0: 0.13, t1: 0.08, z0: -0.3, dih: 6, camber: 0.02 },
    stab: { span: 1.8, cr: 1.1, ct: 0.6, le0: -3.2, le1: -3.6, u0: 0.7, t0: 0.09, z0: 0.18 }, fin: { cr: 1.5, ct: 0.6, le0: -3.0, le1: -3.8, z0: 0.2, z1: 1.45 },
    canopy: CAN([[0, .27], [.12, .36], [.3, .39], [.6, .35], [.85, .22], [1, .03]], [[0, .05], [.12, .33], [.3, .43], [.6, .4], [.85, .24], [1, .03]], 0.7, -1.1),
    spinner: { y0: 3.85, y1: 4.6, r: 0.36 }, prop: { R: 1.35, n: 4 }, exh: { y0: 2.4, dy: 0.2, n: 5, z: 0.1 }, guns: { u: [0.3, 0.36], len: 0.24 },
    pilot: { y: -0.2 }, tail: [0, -4.5, 1.4],
    paint: { fs: [-3.6, -2.4, -1.2, 0.7, 1.6, 2.7, 3.3], body: { c: '#16171a', gloss: 90, spec: 0.32 }, nose: { y: 3.45, c: '#141518', pin: '#6a1419' },
      check: { y0: 2.85, y1: 3.4, rows: 2, n: 14, c1: '#141518', c2: '#6a1419' }, cheat: { y0: -3.9, y1: 2.85, w: 0.18, c: '#6a1419' }, spin: { c: '#420c10', tip: '#141518' },
      wing: { gl: 34, sp: 0.1, c: '#18191c', under: '#4a4d52', tip: { u: 0.86, c: '#420c10', pin: '#141518' }, emblem: { u: 0.56, r: 0.48, ...ARMADA } } },
  },
  e_bomber: { // zweimotoriger Bomber mit Glasnase
    fuse: { y0: -5.2, y1: 5.0, n: 2.2, W: [[0, .12], [.1, .26], [.3, .52], [.55, .72], [.75, .74], [.88, .66], [.96, .5], [1, .3]], H: [[0, .16], [.1, .28], [.3, .54], [.55, .74], [.75, .76], [.88, .68], [.96, .52], [1, .32]], Z: [[0, .3], [.4, .05], [.6, 0], [1, -.05]] },
    nac: { x: 2.7, y0: -1.6, y1: 2.9, n: 2.1, Z: -0.1, W: [[0, .08], [.15, .3], [.45, .52], [.75, .55], [.95, .48], [1, .44]], H: [[0, .08], [.15, .28], [.45, .5], [.75, .52], [.95, .46], [1, .42]],
      spinner: { y0: 2.85, y1: 3.5, r: 0.4 }, prop: { R: 1.4, n: 3 }, exh: { y0: 1.6, dy: 0.25, n: 3, z: 0.05 } },
    wing: { span: 8.0, cr: 3.0, ct: 1.3, le0: 1.9, le1: 0.6, u0: 0.88, t0: 0.15, t1: 0.09, z0: -0.25, dih: 4, camber: 0.02 },
    stab: { span: 3.0, cr: 1.5, ct: 0.9, le0: -3.8, le1: -4.3, u0: 0.75, t0: 0.1, z0: 0.22 }, fin: { cr: 2.0, ct: 0.9, le0: -3.5, le1: -4.6, z0: 0.25, z1: 2.0 },
    canopy: CAN([[0, .26], [.2, .45], [.5, .62], [.8, .66], [1, .5]], [[0, .25], [.2, .5], [.5, .62], [.8, .62], [1, .4]], 5.05, 3.1),
    pilot: { y: 1.6 }, tail: [0, -5.1, 1.9],
    paint: { fs: [-4.2, -3.0, -1.5, 0.5, 1.8, 3.0], body: { c: '#22262a', gloss: 50, spec: 0.25 }, stripes: [{ y0: -3.4, y1: -2.8, n: 3, cols: ['#420c10', '#141518'] }],
      nac: { c: '#22262a', ring: '#6a1419', pin: '#141518' }, spin: { c: '#141518', tip: '#6a1419' },
      wing: { gl: 34, sp: 0.1, c: '#262a2f', under: '#44484d', tip: { u: 0.88, c: '#420c10', pin: '#141518' }, emblem: { u: 0.7, r: 0.62, ...ARMADA } } },
  },
  e_gunship: { // viermotoriges Kampfflugschiff
    fuse: { y0: -5.6, y1: 5.2, n: 2.2, W: [[0, .14], [.1, .3], [.3, .62], [.55, .86], [.75, .88], [.88, .8], [.96, .62], [1, .36]], H: [[0, .18], [.1, .32], [.3, .62], [.55, .86], [.75, .88], [.88, .8], [.96, .62], [1, .36]], Z: [[0, .3], [.4, .05], [.6, 0], [1, -.05]] },
    nac: [{ x: 2.6, y0: -1.2, y1: 2.9, n: 2.1, Z: -0.1, W: [[0, .08], [.15, .3], [.45, .5], [.75, .52], [.95, .46], [1, .42]], spinner: { y0: 2.85, y1: 3.45, r: 0.38 }, prop: { R: 1.2, n: 3 }, exh: { y0: 1.6, dy: 0.25, n: 2, z: 0.05 } },
      { x: 4.9, y0: -1.0, y1: 2.3, n: 2.1, Z: -0.05, W: [[0, .07], [.15, .27], [.45, .45], [.75, .47], [.95, .42], [1, .38]], spinner: { y0: 2.25, y1: 2.8, r: 0.34 }, prop: { R: 1.1, n: 3 } }],
    wing: { span: 8.6, cr: 3.3, ct: 1.3, le0: 2.0, le1: 0.4, u0: 0.9, t0: 0.15, t1: 0.09, z0: -0.25, dih: 3, camber: 0.02 },
    stab: { span: 3.4, cr: 1.6, ct: 1.0, le0: -4.1, le1: -4.6, u0: 0.75, t0: 0.1, z0: 0.22 }, fin: { cr: 2.2, ct: 1.0, le0: -3.8, le1: -5.0, z0: 0.25, z1: 2.2 },
    canopy: CAN([[0, .3], [.15, .44], [.4, .48], [.7, .38], [1, .04]], [[0, .05], [.15, .4], [.4, .5], [.7, .36], [1, .03]], 3.6, 1.8),
    pilot: { y: 2.7 }, tail: [0, -5.5, 2.1],
    paint: { fs: [-4.6, -3.4, -2.0, 0.0, 1.8, 3.6, 4.4], body: { c: '#250b0d', gloss: 50, spec: 0.25 }, glare: { y0: 3.6, y1: 4.9, w0: 0.4, w1: 0.3, c: '#141518' },
      stripes: [{ y0: -3.8, y1: -3.1, n: 3, cols: ['#141518', '#5e381b'] }], nac: { c: '#290c0e', ring: '#5e381b', pin: '#141518' }, spin: { c: '#141518', tip: '#5e381b' },
      wing: { gl: 34, sp: 0.1, c: '#2b0d10', under: '#463a3c', tip: { u: 0.9, c: '#141518', pin: '#5e381b' }, emblem: { u: 0.36, r: 0.62, ring: '#5e381b', mark: '#5e381b', disc: '#141518', shape: 'shard' } } },
  },
});

/* ---------- Schiffe, Stellungen, Türme und Bosse ---------- */
// Materialien: Teile-Kennung → { c, metal, gloss, spec, pat, ... }; Muster siehe matLivery
const MT = {
  HULL: 20, STEEL: 21, SUPER: 22, DARK: 23, RED: 24, CANVAS: 25, GLOW: 26, CONCRETE: 27, BAG: 28, COPPER: 29, ARMOR: 30, GLASSW: 31, BRASS: 32, WOOD: 33, FUNNEL: 34, HAZARD: 35, TUBES: 36, FLOOR: 37, WHITE: 38, GUNM: 39, FDECK: 40, RAFT: 41, LENS: 42,
};
const MATS = {
  [MT.HULL]: { c: '#283040', metal: 1, gloss: 40, spec: 0.5, pat: 'hull', deck: '#2c323c' }, // US Navy 1943, Anstrich Measure 21: Rumpf Navy Blue, Deck Deck Blue
  [MT.STEEL]: { c: '#3a4352', metal: 1, gloss: 45, spec: 0.55, pat: 'plates' },
  [MT.SUPER]: { c: '#313a48', metal: 0, gloss: 45, spec: 0.28, pat: 'plates' },
  [MT.DARK]: { c: '#1e2126', metal: 1, gloss: 40, spec: 0.5 },
  [MT.GUNM]: { c: '#3c424a', metal: 1, gloss: 60, spec: 0.7 },
  [MT.RED]: { c: '#a51f28', metal: 0, gloss: 60, spec: 0.3 },
  [MT.CANVAS]: { c: '#6e1d24', metal: 0, gloss: 30, spec: 0.22, pat: 'canvas' },
  [MT.GLOW]: { c: '#ffb347', metal: 0, gloss: 150, spec: 1.2, emit: 0.9 },
  [MT.CONCRETE]: { c: '#5c5a52', metal: 0, gloss: 12, spec: 0.08, pat: 'concrete' },
  [MT.BAG]: { c: '#a8916a', metal: 0, gloss: 10, spec: 0.06, pat: 'bag' },
  [MT.COPPER]: { c: '#c8793a', metal: 1, gloss: 80, spec: 1.0 },
  [MT.ARMOR]: { c: '#2f343c', metal: 1, gloss: 45, spec: 0.5, pat: 'plates' },
  [MT.GLASSW]: { c: '#1d2a36', metal: 0, gloss: 160, spec: 1.3 },
  [MT.BRASS]: { c: '#c9a24a', metal: 1, gloss: 90, spec: 1.0 },
  [MT.WOOD]: { c: '#8a6b45', metal: 0, gloss: 15, spec: 0.1, pat: 'planks' },
  [MT.FUNNEL]: { c: '#323b48', metal: 0, gloss: 40, spec: 0.3, pat: 'funnel' },
  [MT.HAZARD]: { c: '#e8b830', metal: 0, gloss: 50, spec: 0.3, pat: 'hazard' },
  [MT.TUBES]: { c: '#3a3f47', metal: 1, gloss: 45, spec: 0.5, pat: 'tubes' },
  [MT.FLOOR]: { c: '#4a4538', metal: 0, gloss: 10, spec: 0.05 },
  [MT.WHITE]: { c: '#dfe3e6', metal: 0, gloss: 60, spec: 0.3 },
  [MT.FDECK]: { c: '#4a515b', metal: 1, gloss: 40, spec: 0.45, pat: 'fdeck', deck: '#4d463c' },
  [MT.RAFT]: { c: '#d9772b', metal: 0, gloss: 40, spec: 0.25 },
  [MT.LENS]: { c: '#e6eef5', metal: 0, gloss: 170, spec: 1.4, emit: 0.3 },
};
const JNAVY = { ...MATS, [MT.HULL]: { c: '#474b4f', metal: 0, gloss: 25, spec: 0.2, pat: 'hull', deck: '#4e3d30', rail: '#55595c' }, [MT.STEEL]: { c: '#4c5155', metal: 1, gloss: 40, spec: 0.45, pat: 'plates' },
  [MT.SUPER]: { c: '#464a4e', metal: 0, gloss: 30, spec: 0.2, pat: 'plates' }, [MT.FUNNEL]: { c: '#53585c', metal: 0, gloss: 35, spec: 0.25, pat: 'funnel', band: '#1c1d1f' },
  [MT.WHITE]: { c: '#7e807c', metal: 0, gloss: 30, spec: 0.15 }, [MT.RAFT]: { c: '#6b6553', metal: 0, gloss: 20, spec: 0.1 }, }; // Marinegrau, Linoleumdeck; Boote grau, Flöße aus Kork in Segeltuch
const JMERC = { ...MATS, [MT.HULL]: { c: '#2c2e30', metal: 0, gloss: 22, spec: 0.18, pat: 'hull', deck: '#4f4232', rail: '#4a4c4c' }, [MT.STEEL]: { c: '#45484a', metal: 1, gloss: 35, spec: 0.4, pat: 'plates' },
  [MT.SUPER]: { c: '#4f4d47', metal: 0, gloss: 25, spec: 0.15, pat: 'plates' }, [MT.FUNNEL]: { c: '#3a3836', metal: 0, gloss: 30, spec: 0.2, pat: 'funnel', band: '#1c1d1f' },
  [MT.WHITE]: { c: '#7e807c', metal: 0, gloss: 30, spec: 0.15 }, [MT.RAFT]: { c: '#6b6553', metal: 0, gloss: 20, spec: 0.1 }, }; // Handelsschiff im Kriegsanstrich
function matLivery(mdl, part, pa, pb, x, y, z) {
  const mt = mdl.mats[part] || MATS[part] || { c: '#888888' }, a = pb * TAU, sa = Math.sin(a);
  if (mt.metal) metal(C(mt.c), mt.gloss || 60, mt.spec ?? 0.6); else paint(C(mt.c), mt.gloss || 40, mt.spec ?? 0.25);
  mulC(0.95 + 0.08 * vnoise(x * 1.7 + part, y * 1.7, z * 1.7));
  if (mt.emit) M.emit = mt.emit;
  let pl = 0;
  switch (mt.pat) {
    case 'hull': {
      if (sa > 0.5) { // Deck: Holzplanken in Längsrichtung, Stahlrand
        const B = mdl.hullW ? mdl.hullW(y) : 9;
        if (Math.abs(x) > B - 0.28) { metal(C('#4a515b'), 45, 0.5); pl = line(Math.abs(x) - (B - 0.28), LW); }
        else if (Math.abs(x) > B - 0.42) { metal(C(mt.rail || '#8d959e'), 50, 0.5); if (((y + 50) % 0.55) < 0.09) mulC(0.55); pl = 0.5 * line(Math.abs(x) - (B - 0.42), LW); }
        else {
          const i = Math.floor((x + 50) / 0.22), j = Math.floor((y + 50 + hash3(i, 3, 9) * 2.4) / 2.4);
          paint(C(mt.deck), 18, 0.12); mulC(0.86 + 0.24 * hash3(i, j, 5)); mulC(0.94 + 0.1 * vnoise(x * 3, y * 0.6, 2));
          const off = (x + 50) % 0.22; pl = Math.max(0.5 * line(off, LW * 0.8), 0.5 * line(off - 0.22, LW * 0.8), 0.35 * line((y + 50 + hash3(i, 3, 9) * 2.4) % 2.4, LW));
        }
      } else if (z < 0.12) paint(C('#7a2a26'), 30, 0.2);
      break;
    }
    case 'fdeck': { // Flugdeck: Holzplanken, weiße Randlinien, Mittellinie, Fanghaken-Seile, Aufzüge, Katapult, Heckstreifen, Emblem
      if (sa < 0.5) break;
      const B = mdl.deckW(y), ax = Math.abs(x);
      const i = Math.floor((x + 50) / 0.24), j = Math.floor((y + 50 + hash3(i, 4, 9) * 3) / 3);
      paint(C(mt.deck), 20, 0.12); mulC(0.84 + 0.22 * hash3(i, j, 6)); mulC(0.92 + 0.12 * vnoise(x * 2, y * 0.5, 3)); { const st = vnoise(x * 0.9 + 4, y * 0.35, 7); if (st > 0.62) mulC(1 - (st - 0.62) * 0.9); }
      if (y > -11.6 && y < -6.4 && Math.abs(Math.abs(x + 0.35 * Math.sin(y * 0.7)) - 0.75) < 0.12 && vnoise(x * 3, y * 3, 8) > 0.45) mulC(0.72); // Reifenspuren
      pl = Math.max(0.45 * line((x + 50) % 0.24, LW * 0.8), 0.3 * line((y + 50 + hash3(i, 4, 9) * 3) % 3, LW));
      if (y < -13.1) { if (Math.floor((x - y + 50) / 0.42) % 2) paint(C('#a51f28'), 50, 0.25); else paint(C('#e8e4dc'), 50, 0.25); break; }
      if (ax > B - 0.34 && ax < B - 0.22) paint(C('#e8e4dc'), 50, 0.25);
      if (ax < 0.06 && ((y + 50) % 1.6) < 0.9 && y < 12.6) paint(C('#e8e4dc'), 50, 0.25);
      for (const wy of [-10.9, -10.2, -9.5, -8.8]) if (Math.abs(y - wy) < 0.035 && ax < B - 0.4) { metal(C('#2a2e33'), 40, 0.5); }
      for (const [ey0, ey1] of [[3.9, 6.1], [-6.6, -4.4]]) { if (ax < 1.15 && y > ey0 && y < ey1) { mulC(0.9); pl = Math.max(pl, line(ax - 1.15, LW * 1.5), line(y - ey0, LW * 1.5), line(y - ey1, LW * 1.5)); } }
      if (Math.abs(x + 1.0) < 0.045 && y > 8.4 && y < 13.4) metal(C('#1e2126'), 30, 0.3);
      if (Math.abs(x + 1.0) < 0.42 && y > 8.0 && y < 8.35 && Math.floor((x + y + 50) / 0.18) % 2) paint(C('#e8b830'), 40, 0.3);
      { const dx = (x - 0.6) / 0.85, dy = (y - 11.6) / 0.85, rr = Math.hypot(dx, dy); if (rr < 1) { if (rr > 0.8) paint(C('#b3202a'), 40, 0.25); else { paint(C('#17191e'), 40, 0.25); if (dy < 0.48 && dy > -0.36 && Math.abs(dx) < (0.48 - dy) * 0.5) paint(C('#b3202a'), 40, 0.25); } } }
      break;
    }
    case 'plates': { const px = Math.floor((x + 50) / 1.1), py = Math.floor((y + 50) / 0.8); mulC(0.92 + 0.14 * hash3(px, py, part)); pl = Math.max(line(((x + 50) % 1.1), LW), line(((y + 50) % 0.8), LW)) * 0.6; break; }
    case 'canvas': { // Luftschiffhülle: Bahnen, Spanten, Streifen, Emblem
      const gore = (pb * 24) % 1, ring = ((y + 50) % 1.5) / 1.5;
      pl = Math.max(0.5 * line(gore - 0.5, 0.06), 0.35 * line(ring - 0.5, 0.03));
      mulC(0.92 + 0.1 * Math.sin(pb * 24 * TAU));
      for (const b of mt.bands || []) if (y > b[0] && y < b[1]) paint(C(b[2]), 40, 0.25);
      if (mt.spine && sa > 0.985) paint(C('#1e2126'), 30, 0.2);
      const e = mt.emblem; if (e && sa > 0.4) { const dx = x / e.r, dy = (y - e.y) / e.r, rr = Math.hypot(dx, dy); if (rr < 1) { if (rr > 0.82) paint(C('#b3202a'), 40, 0.25); else { paint(C('#17191e'), 40, 0.25); if (dy < 0.48 && dy > -0.36 && Math.abs(dx) < (0.48 - dy) * 0.5) paint(C('#b3202a'), 40, 0.25); } } }
      break;
    }
    case 'concrete': { mulC(0.85 + 0.25 * vnoise(x * 4, y * 4, z * 4)); if (vnoise(x * 1.3 + 9, y * 1.3, 1) > 0.7) mulC(0.75); break; }
    case 'bag': { const row = Math.floor((z + 5) / 0.13), col = Math.floor((pb * 10 + (row % 2) * 0.5)); mulC(0.85 + 0.25 * hash3(row, col, 1)); pl = 0.6 * line(((z + 5) % 0.13) - 0.065, 0.03); break; }
    case 'planks': { const i = Math.floor((x + 50) / 0.3); mulC(0.85 + 0.25 * hash3(i, 2, 7)); pl = 0.6 * line(((x + 50) % 0.3), LW); break; }
    case 'funnel': { if (z > mdl.funTop - 0.05) { paint(C('#111316'), 20, 0.1); mulC(0.3); } else if (z > mdl.funTop - 0.45) paint(C(mt.band || '#a51f28'), 60, 0.3); break; }
    case 'hazard': { const k = Math.floor((x + y + 50) / 0.35); if (k % 2) paint(C('#17191e'), 40, 0.25); break; }
    case 'tubes': { if (sa > 0.6) { const fx = ((x + 50) % 0.42) / 0.42 - 0.5, fy = ((y + 50) % 0.42) / 0.42 - 0.5; if (Math.hypot(fx, fy) < 0.32) { paint(C('#0d0e10'), 10, 0.1); if (Math.hypot(fx, fy) > 0.26) paint(C('#b3202a'), 40, 0.3); } } break; }
  }
  return finish(pl);
}
/* Bausteine */
const kBox = (m, x, y0, y1, w, h, z0, part, n = 6, nu = 6, nv = 24) => addBody(m, bodyDef({ y0, y1, x, n, W: [[0, w / 2], [1, w / 2]], H: [[0, h / 2], [1, h / 2]], Z: z0 + h / 2 }), part, nu, nv);
const kDisc = (m, x, y, z, r, h, part) => m.ellipsoid([x, y, z], [r, r, h], part, 6, 24);
function finishModel(m, extra) {
  const mesh = m.finish(); let ext = 0, box = 0;
  for (let i = 0; i < mesh.P.length; i += 3) { ext = Math.max(ext, Math.hypot(mesh.P[i], mesh.P[i + 1])); box = Math.max(box, Math.abs(mesh.P[i]), Math.abs(mesh.P[i + 1])); }
  return { ...mesh, mats: MATS, radius: ext + 0.6, ext: box, anchors: {}, ...extra };
}
/* Geschütztürme: Rohre zeigen nach vorn (+y), im Spiel werden sie zum Ziel gedreht */
function turret(o) {
  const m = new Mesh();
  kDisc(m, 0, 0, 0.08, o.base, 0.22, MT.ARMOR);
  if (o.dome) m.ellipsoid([0, -0.05, 0.28], [o.house * 0.75, o.house * 0.8, o.house * 0.6], MT.SUPER, 8, 18);
  else addBody(m, bodyDef({ y0: -o.house * 1.1, y1: o.house * 0.95, n: 3, W: [[0, o.house * .8], [.3, o.house], [.8, o.house], [1, o.house * .72]], H: [[0, o.hh], [1, o.hh]], Z: o.hh + 0.12 }), o.mat || MT.SUPER, 8, 28);
  if (o.tubes) kBox(m, 0, -o.house * 0.8, o.house * 0.9, o.house * 1.5, 0.5, 0.5, MT.TUBES, 6);
  const n = o.barrels || 0;
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * o.gap; m.cylY(x, o.hh + 0.15, o.house * 0.5, o.house * 0.5 + o.len, o.br, MT.GUNM, 10); m.ellipsoid([x, o.house * 0.62, o.hh + 0.15], [o.br * 1.5, o.br * 2.5, o.br * 1.5], MT.ARMOR, 6, 10); if (o.brake) m.ellipsoid([x, o.house * 0.5 + o.len, o.hh + 0.15], [o.br * 1.6, o.br * 2.2, o.br * 1.6], MT.DARK, 6, 10); }
  return finishModel(m, { anchors: { muzzle: [0, o.house * 0.5 + o.len, 0] } });
}
/* Schiffsrumpf mit Deck; W über die Länge, Bug vorne (+y) */
function hull(m, y0, y1, W, H) {
  const B = bodyDef({ y0, y1, n: 3.6, W, H: [[0, H], [1, H * 1.15]], Z: 0 });
  addBody(m, B, MT.HULL, 70, 36);
  return y => B.W(clamp((y - y0) / (y1 - y0), 0, 1));
}
/* Kleinteile für Schiffe: Lüfter, Luken, Rettungsflöße, Scheinwerfer, Mast, Ankerketten, Brückenfenster */
function shipKit(m, o) {
  for (const [x, y, z] of o.vents || []) { m.ellipsoid([x, y, z + 0.1], [0.12, 0.12, 0.13], MT.STEEL, 5, 10); kDisc(m, x, y + 0.04, z + 0.21, 0.13, 0.025, MT.DARK); }
  for (const [x, y, z, w, l] of o.hatch || []) { kBox(m, x, y - l / 2, y + l / 2, w, 0.06, z, MT.STEEL, 6, 4, 12); kBox(m, x, y - l * 0.35, y + l * 0.35, w * 0.7, 0.03, z + 0.06, MT.DARK, 6, 4, 12); }
  for (const [x, y, z] of o.rafts || []) m.ellipsoid([x, y, z + 0.1], [0.19, 0.4, 0.1], MT.RAFT, 5, 10);
  for (const [x, y, z] of o.boats || []) { m.ellipsoid([x, y, z + 0.16], [0.24, 0.72, 0.16], MT.WHITE, 6, 12); kBox(m, x, y - 0.45, y + 0.45, 0.28, 0.02, z + 0.3, MT.WOOD, 6, 4, 8); }
  for (const [x, y, z] of o.lights || []) { kDisc(m, x, y, z + 0.08, 0.16, 0.08, MT.STEEL); m.ellipsoid([x, y + 0.09, z + 0.15], [0.1, 0.05, 0.08], MT.LENS, 5, 10); }
  for (const [x, y, z, h, yd] of o.masts || []) { m.ellipsoid([x, y, z + h / 2], [0.06, 0.06, h / 2], MT.DARK, 5, 10); kBox(m, x, y - 0.04, y + 0.04, yd, 0.05, z + h * 0.78, MT.DARK, 6, 4, 8); kDisc(m, x, y, z + h, 0.1, 0.06, MT.DARK); }
  for (const [x, y0, y1, z] of o.chains || []) { kBox(m, x, y0, y1, 0.08, 0.04, z, MT.DARK, 6, 4, 10); kDisc(m, x, y0, z + 0.06, 0.15, 0.06, MT.STEEL); }
  for (const [x, y, z, w, l] of o.glass || []) kBox(m, x, y - l / 2, y + l / 2, w, 0.14, z, MT.GLASSW, 6, 4, 12);
  for (const [x, y, z] of o.bollards || []) kDisc(m, x, y, z + 0.08, 0.09, 0.08, MT.DARK);
}
const USN44 = { ...MATS, [MT.FUNNEL]: { ...MATS[MT.FUNNEL], band: '#17191e' }, [MT.RAFT]: { c: '#6b6553', metal: 0, gloss: 20, spec: 0.1 } }; // US-Marine 1944: keine roten Schornsteinkappen, matte Flöße
const MODELS = {
  tur_aa: { build: () => turret({ base: 0.62, house: 0.45, hh: 0.22, dome: 1, barrels: 2, gap: 0.32, len: 1.15, br: 0.09 }) },
  tur_mid: { build: () => turret({ base: 0.85, house: 0.66, hh: 0.3, barrels: 2, gap: 0.46, len: 1.5, br: 0.13 }) },
  tur_heavy: { build: () => turret({ base: 1.2, house: 1.0, hh: 0.42, barrels: 3, gap: 0.46, len: 2.2, br: 0.17 }) },
  tur_quad: { build: () => turret({ base: 0.8, house: 0.55, hh: 0.22, dome: 1, barrels: 4, gap: 0.24, len: 1.15, br: 0.07 }) },
  tur_cannon: { build: () => turret({ base: 1.05, house: 0.76, hh: 0.4, barrels: 1, gap: 0, len: 2.7, br: 0.26, brake: 1 }) },
  tur_rocket: { build: () => turret({ base: 0.85, house: 0.68, hh: 0.3, tubes: 1, mat: MT.ARMOR }) },
  boat: { build: () => { // Kanonenboot (Bug nach oben)
    const m = new Mesh(), hw = hull(m, -3.0, 3.6, [[0, .85], [.1, 1.0], [.5, 1.05], [.8, .88], [.93, .5], [1, .07]], 0.4);
    kBox(m, 0, 0.4, 1.7, 1.1, 0.6, 0.4, MT.SUPER); kBox(m, 0, 0.9, 1.5, 0.8, 0.35, 1.0, MT.SUPER); kDisc(m, 0, -0.43, 0.42, 0.62, 0.1, MT.STEEL); m.ellipsoid([0, -2.3, 0.55], [0.3, 0.45, 0.25], MT.DARK, 6, 12);
    shipKit(m, { boats: [[0.56, -1.55, 0.42]], rafts: [[-0.58, -1.6, 0.42]], vents: [[0.38, -0.95, 0.44], [-0.38, -0.95, 0.44]], hatch: [[0, 2.25, 0.44, 0.5, 0.42]],
      chains: [[0.2, 2.65, 3.25, 0.44], [-0.2, 2.65, 3.25, 0.44]], glass: [[0, 1.47, 1.06, 0.84, 0.08]], lights: [[0.32, 1.25, 1.35], [-0.32, 1.25, 1.35]], masts: [[0, 0.75, 1.35, 1.5, 1.0]], bollards: [[0.62, 0.0, 0.44], [-0.62, 0.0, 0.44], [0.5, -2.6, 0.44], [-0.5, -2.6, 0.44]] });
    return finishModel(m, { hullW: hw });
  } },
  cruiser: { build: () => { // Kreuzer mit drei Turmplätzen
    const m = new Mesh(), hw = hull(m, -6.0, 6.0, [[0, 1.35], [.1, 1.6], [.5, 1.72], [.8, 1.48], [.93, .8], [1, .08]], 0.5);
    for (const y of [3.43, -0.71, -4.0]) kDisc(m, 0, y, 0.55, 0.95, 0.12, MT.STEEL);
    kBox(m, 0, 0.5, 2.5, 1.7, 0.9, 0.55, MT.SUPER); kBox(m, 0, 1.2, 2.3, 1.1, 0.6, 1.45, MT.SUPER); kBox(m, 0, 1.6, 2.2, 0.7, 0.35, 2.05, MT.SUPER);
    m.ellipsoid([0, -2.35, 1.4], [0.5, 0.62, 0.9], MT.FUNNEL, 8, 16);
    shipKit(m, { boats: [[1.2, 0.9, 0.55], [-1.2, 0.9, 0.55]], rafts: [[1.28, -1.45, 0.55], [-1.28, -1.45, 0.55], [1.2, -3.1, 0.55], [-1.2, -3.1, 0.55]],
      vents: [[0.72, -3.0, 0.55], [-0.72, -3.0, 0.55], [0.62, 4.65, 0.55], [-0.62, 4.65, 0.55]], hatch: [[0, 4.95, 0.55, 0.52, 0.42], [0, -5.15, 0.55, 0.62, 0.5], [0.75, -1.6, 0.55, 0.4, 0.4]],
      chains: [[0.26, 4.95, 5.75, 0.55], [-0.26, 4.95, 5.75, 0.55]], glass: [[0, 2.18, 2.12, 0.74, 0.08], [0, 2.43, 1.55, 1.14, 0.08]], lights: [[0.48, 1.85, 2.4], [-0.48, 1.85, 2.4]],
      masts: [[0, 1.1, 2.4, 2.0, 1.5], [0, -3.4, 0.55, 1.6, 0.8]], bollards: [[1.1, 2.9, 0.55], [-1.1, 2.9, 0.55], [1.0, -5.3, 0.55], [-1.0, -5.3, 0.55]] });
    return finishModel(m, { hullW: hw, funTop: 2.3 });
  } },
  // Japanische Schiffe im Hafen von Rabaul (Bug nach oben). Handelsschiffe: dunkler Rumpf, helle Aufbauten, Holzdeck; Kriegsschiffe: Marinegrau, Deck mit braunem Linoleum
  maru: { build: () => { // Frachter (Maru) mit Brücke mittschiffs, vier Ladeluken, Ladebäumen an zwei Masten
    const m = new Mesh(), hw = hull(m, -6.4, 6.4, [[0, .9], [.08, 1.25], [.5, 1.4], [.8, 1.25], [.93, .7], [1, .08]], 0.5);
    kBox(m, 0, -0.7, 1.3, 1.9, 0.9, 0.55, MT.SUPER); kBox(m, 0, -0.3, 1.1, 1.5, 0.55, 1.45, MT.SUPER); kBox(m, 0, -6.1, -4.7, 1.7, 0.45, 0.55, MT.SUPER); kBox(m, 0, 4.7, 5.6, 1.0, 0.3, 0.55, MT.SUPER);
    m.ellipsoid([0, -1.0, 1.75], [0.38, 0.42, 0.85], MT.FUNNEL, 8, 16);
    for (const [y, y2] of [[3.3, 4.3], [-3.6, -2.6]]) { m.cylY(0, 1.4, y2 - 2.1, y2 - 0.2, 0.06, MT.DARK, 6); }
    shipKit(m, { hatch: [[0, 4.0, 0.55, 1.15, 1.2], [0, 2.35, 0.55, 1.15, 1.25], [0, -2.35, 0.55, 1.15, 1.25], [0, -4.0, 0.55, 1.1, 1.1]], boats: [[0.9, -0.2, 0.55], [-0.9, -0.2, 0.55]],
      masts: [[0, 3.2, 0.55, 2.3, 1.2], [0, -3.2, 0.55, 2.3, 1.2]], glass: [[0, 1.0, 1.98, 1.3, 0.08]], vents: [[0.5, -1.8, 0.55], [-0.5, -1.8, 0.55]], bollards: [[0.9, 5.2, 0.55], [-0.9, 5.2, 0.55], [0.9, -5.6, 1.0], [-0.9, -5.6, 1.0]],
      chains: [[0.22, 5.3, 6.0, 0.86], [-0.22, 5.3, 6.0, 0.86]] });
    return finishModel(m, { hullW: hw, funTop: 2.5, mats: JMERC });
  } },
  tanker: { build: () => { // Tanker: Brücke mittschiffs, Maschine und Schornstein achtern, Laufsteg über den Tanks
    const m = new Mesh(), hw = hull(m, -7.0, 7.0, [[0, .95], [.08, 1.2], [.5, 1.3], [.85, 1.2], [.95, .65], [1, .08]], 0.42);
    kBox(m, 0, 0.6, 1.8, 1.7, 0.8, 0.47, MT.SUPER); kBox(m, 0, 0.9, 1.6, 1.3, 0.45, 1.27, MT.SUPER); kBox(m, 0, -6.7, -4.4, 2.0, 0.85, 0.47, MT.SUPER); kBox(m, 0, 5.4, 6.4, 1.1, 0.28, 0.47, MT.SUPER);
    m.ellipsoid([0, -5.6, 1.7], [0.42, 0.48, 0.9], MT.FUNNEL, 8, 16);
    kBox(m, 0, -4.4, 5.4, 0.22, 0.08, 0.95, MT.STEEL, 6, 4, 30); // Laufsteg
    const hs = []; for (let y = -3.9; y < 5.2; y += 0.95) if (y < 0.4 || y > 2.0) for (const x of [-0.5, 0.5]) hs.push([x, y, 0.47, 0.36, 0.36]);
    shipKit(m, { hatch: hs, masts: [[0, 4.9, 0.47, 2.0, 0.9], [0, -0.2, 0.47, 1.8, 0.8]], glass: [[0, 1.45, 1.74, 1.1, 0.08]], boats: [[0.95, -5.2, 1.32], [-0.95, -5.2, 1.32]],
      vents: [[0.6, -4.2, 1.32], [-0.6, -4.2, 1.32]], bollards: [[0.85, 6.0, 0.75], [-0.85, 6.0, 0.75]], chains: [[0.2, 5.6, 6.5, 0.75], [-0.2, 5.6, 6.5, 0.75]] });
    return finishModel(m, { hullW: hw, funTop: 2.6, mats: JMERC });
  } },
  // Amerikanische Schiffe vor Samar (Mission 8): Geleitträger der Casablanca-Klasse mit kurzem Flugdeck, kleiner Insel vorn an Steuerbord und Geschützgalerien; Geleitzerstörer
  cve: { build: () => {
    const m = new Mesh(), hw = hull(m, -10.6, 10.8, [[0, 1.1], [.06, 1.45], [.3, 1.6], [.7, 1.6], [.88, 1.15], [.96, .6], [1, .08]], 0.7);
    const FD = bodyDef({ y0: -10.7, y1: 10.2, n: 9, W: [[0, 1.75], [.03, 2.0], [.95, 2.0], [1, 1.7]], H: [[0, 0.09], [1, 0.09]], Z: 1.65 });
    addBody(m, FD, MT.FDECK, 40, 48);
    for (const s of [1, -1]) { kBox(m, s * 1.55, -8.6, 8.4, 0.9, 0.8, 0.7, MT.SUPER, 4, 4, 14); for (const y of [-8.2, -5.6, -2.8, 0.4, 7.2]) { kDisc(m, s * 2.12, y, 1.35, 0.36, 0.1, MT.STEEL); m.cylY(s * 2.2, 1.6, y, y + 0.55, 0.04, MT.GUNM, 6); } }
    addBody(m, bodyDef({ x: 2.1, y0: 3.2, y1: 5.4, n: 4, W: [[0, .3], [.15, .42], [.85, .42], [1, .3]], H: [[0, .5], [1, .5]], Z: 2.2 }), MT.SUPER, 14, 20);
    kBox(m, 2.1, 4.2, 5.2, 0.7, 0.4, 2.7, MT.SUPER); kBox(m, 2.1, 3.8, 3.95, 0.7, 0.25, 3.7, MT.DARK, 6, 4, 10);
    for (const s of [1, -1]) for (const y of [-1.2, -2.0]) m.ellipsoid([s * 2.12, y, 1.75], [0.16, 0.26, 0.3], MT.FUNNEL, 6, 10);
    shipKit(m, { masts: [[2.1, 4.0, 3.1, 1.6, 1.1]], rafts: [[2.2, 1.7, 1.5], [-2.2, 2.2, 1.5], [-2.2, 4.6, 1.5]] });
    return finishModel(m, { hullW: hw, deckW: y => FD.W(clamp((y + 10.7) / 20.9, 0, 1)), funTop: 2.2, mats: USN44 });
  } },
  uso: { build: () => { const r = MODELS.tanker.build(); return { ...r, mats: USN44 }; } }, // Tanker der US-Marine (Mission 1)
  usdd: { build: () => { const r = MODELS.cruiser.build(); return { ...r, mats: USN44 }; } }, // Zerstörer der US-Marine 1944
  usde: { build: () => {
    const m = new Mesh(), hw = hull(m, -5.6, 5.6, [[0, .75], [.08, .95], [.5, 1.02], [.8, .8], [.93, .42], [1, .06]], 0.42);
    kBox(m, 0, 0.5, 2.3, 1.05, 0.6, 0.47, MT.SUPER); kBox(m, 0, 0.9, 2.0, 0.75, 0.5, 1.05, MT.SUPER); kBox(m, 0, -3.0, -1.6, 0.9, 0.4, 0.47, MT.SUPER);
    m.ellipsoid([0, -0.5, 1.1], [0.3, 0.45, 0.75], MT.FUNNEL, 8, 14);
    for (const y of [3.2, -3.9]) kDisc(m, 0, y, 0.47, 0.5, 0.1, MT.STEEL);
    shipKit(m, { masts: [[0, 0.7, 1.5, 1.9, 1.0]], rafts: [[0.8, -1.2, 0.47], [-0.8, -1.2, 0.47]], glass: [[0, 2.02, 1.35, 0.7, 0.08]], chains: [[0.16, 4.3, 5.2, 0.47], [-0.16, 4.3, 5.2, 0.47]] });
    return finishModel(m, { hullW: hw, funTop: 1.7, mats: USN44 });
  } },
  jdd: { build: () => { const r = MODELS.cruiser.build(); return { ...r, mats: JNAVY }; } }, // Zerstörer der Kaiserlichen Marine: Rumpf des Kreuzermodells in Marinegrau
  jca: { build: () => { // Schwerer Kreuzer der Myōkō-Klasse: langer schlanker Rumpf, fünf Doppeltürme (drei vorn, zwei achtern), Pagodenbrücke, zwei Schornsteine
    const m = new Mesh(), hw = hull(m, -9.2, 9.2, [[0, .85], [.08, 1.15], [.35, 1.42], [.6, 1.42], [.8, 1.1], [.93, .55], [1, .06]], 0.5);
    for (const y of [6.3, 5.0, 3.7, -5.0, -6.4]) kDisc(m, 0, y, 0.55, 0.72, 0.12, MT.STEEL);
    kBox(m, 0, 1.0, 3.0, 1.5, 0.8, 0.55, MT.SUPER); kBox(m, 0, 1.4, 2.9, 1.1, 0.65, 1.35, MT.SUPER); kBox(m, 0, 1.8, 2.7, 0.75, 0.6, 2.0, MT.SUPER); kBox(m, 0, -4.1, -2.9, 1.3, 0.7, 0.55, MT.SUPER);
    m.ellipsoid([0, 0.45, 1.5], [0.48, 0.62, 0.95], MT.FUNNEL, 8, 16); m.ellipsoid([0, -1.2, 1.4], [0.4, 0.45, 0.8], MT.FUNNEL, 8, 16);
    shipKit(m, { boats: [[1.05, -0.2, 0.55], [-1.05, -0.2, 0.55]], rafts: [[1.05, 1.6, 0.55], [-1.05, 1.6, 0.55], [1.0, -3.6, 0.55], [-1.0, -3.6, 0.55]], vents: [[0.6, -2.3, 0.55], [-0.6, -2.3, 0.55]],
      hatch: [[0, 7.4, 0.55, 0.45, 0.4], [0, -7.7, 0.55, 0.5, 0.5]], chains: [[0.2, 7.4, 8.6, 0.55], [-0.2, 7.4, 8.6, 0.55]], glass: [[0, 2.72, 2.4, 0.7, 0.08]],
      masts: [[0, 1.3, 2.4, 2.0, 1.4], [0, -2.6, 0.55, 2.2, 1.1]], bollards: [[0.9, -7.2, 0.55], [-0.9, -7.2, 0.55]] });
    return finishModel(m, { hullW: hw, funTop: 2.5, mats: JNAVY });
  } },
  jbb: { build: () => { // Schlachtschiff der Kongō-Klasse (Haruna, Umbau): vier Doppeltürme 35,6 cm, hoher Pagodenmast, zwei Schornsteine, dicht besetzte Flakgalerien
    const m = new Mesh(), hw = hull(m, -10.4, 10.4, [[0, 1.1], [.06, 1.5], [.3, 1.95], [.6, 1.95], [.8, 1.5], [.92, .85], [1, .07]], 0.6);
    for (const y of [7.0, 5.15, -3.65, -6.6]) kDisc(m, 0, y, 0.62, 1.05, 0.14, MT.STEEL);
    kBox(m, 0, -2.7, 4.2, 2.3, 0.75, 0.62, MT.SUPER); kBox(m, 0, 2.2, 4.0, 1.7, 0.7, 1.35, MT.SUPER); kBox(m, 0, 2.45, 3.75, 1.35, 0.8, 2.05, MT.SUPER); kBox(m, 0, 2.7, 3.55, 1.0, 0.7, 2.85, MT.SUPER); kBox(m, 0, 2.85, 3.4, 1.3, 0.25, 3.5, MT.STEEL);
    kBox(m, 0, -2.6, -1.5, 1.3, 0.8, 1.35, MT.SUPER);
    m.ellipsoid([0, 1.35, 1.9], [0.55, 0.7, 1.15], MT.FUNNEL, 8, 16); m.ellipsoid([0, -0.5, 1.8], [0.6, 0.75, 1.15], MT.FUNNEL, 8, 16);
    for (const s of [1, -1]) for (const y of [3.1, 1.6, 0.2, -1.2, -2.3]) { kDisc(m, s * 1.5, y, 0.95, 0.3, 0.12, MT.STEEL); for (const q of [-.1, .1]) m.cylY(s * 1.5 + q, 1.2, y, y + 0.55, 0.035, MT.GUNM, 6); }
    shipKit(m, { boats: [[1.25, -3.0, 0.62], [-1.25, -3.0, 0.62]], rafts: [[1.55, 4.6, 0.62], [-1.55, 4.6, 0.62], [1.4, -5.2, 0.62], [-1.4, -5.2, 0.62]], vents: [[0.8, 0.5, 1.35], [-0.8, 0.5, 1.35]],
      hatch: [[0, 8.4, 0.62, 0.45, 0.4], [0, -8.6, 0.62, 0.6, 0.6]], chains: [[0.25, 8.3, 9.7, 0.62], [-0.25, 8.3, 9.7, 0.62]], glass: [[0, 3.77, 2.45, 1.2, 0.08], [0, 3.57, 3.2, 0.9, 0.08]],
      masts: [[0, 2.7, 3.7, 2.2, 1.6], [0, -1.9, 2.1, 2.4, 1.4]], bollards: [[1.2, 7.9, 0.62], [-1.2, 7.9, 0.62], [1.2, -8.2, 0.62], [-1.2, -8.2, 0.62]] });
    return finishModel(m, { hullW: hw, funTop: 3, mats: JNAVY });
  } },
  jcv: { build: () => { // Flugzeugträger der Unryū-Klasse (Amagi, Katsuragi): langes Flugdeck, kleine Insel vorn an Steuerbord, zwei schräg nach unten geführte Schornsteine; das Deck ohne Flugzeuge
    const m = new Mesh(), hw = hull(m, -11.0, 11.2, [[0, 1.0], [.06, 1.35], [.3, 1.55], [.7, 1.5], [.88, 1.0], [.96, .5], [1, .07]], 0.7);
    const FD = bodyDef({ y0: -11.0, y1: 10.1, n: 9, W: [[0, 1.55], [.03, 1.85], [.8, 1.85], [.95, 1.45], [1, 1.2]], H: [[0, 0.09], [1, 0.09]], Z: 1.7 });
    addBody(m, FD, MT.FDECK, 40, 48);
    for (const s of [1, -1]) { kBox(m, s * 1.4, -8.8, 8.2, 0.9, 0.85, 0.7, MT.SUPER, 4, 4, 14); for (const y of [-8.4, -6.6, -4.4, -2.2, 0.6, 6.9, 8.4]) { kDisc(m, s * 2.0, y, 1.35, 0.33, 0.1, MT.STEEL); m.cylY(s * 2.05, 1.6, y, y + 0.55, 0.04, MT.GUNM, 6); } }
    addBody(m, bodyDef({ x: 1.95, y0: 2.9, y1: 5.2, n: 4, W: [[0, .28], [.15, .38], [.85, .38], [1, .28]], H: [[0, .5], [1, .5]], Z: 2.25 }), MT.SUPER, 14, 20);
    kBox(m, 1.95, 3.9, 4.9, 0.62, 0.4, 2.75, MT.SUPER);
    for (const y of [1.7, 0.7]) m.ellipsoid([2.2, y, 1.35], [0.34, 0.42, 0.3], MT.FUNNEL, 6, 12);
    shipKit(m, { masts: [[1.95, 3.6, 3.1, 1.6, 1.1]], rafts: [[-2.05, 2.6, 1.5], [-2.05, 4.8, 1.5]] });
    return finishModel(m, { hullW: hw, deckW: y => FD.W(clamp((y + 11.0) / 21.1, 0, 1)), funTop: 1.6, mats: { ...JNAVY, [MT.FDECK]: { c: '#3f4a3a', metal: 1, gloss: 24, spec: 0.2, pat: 'fdeck', deck: '#454a37' } } });
  } },
  yamato: { build: () => { // Schlachtschiff Yamato, April 1945: 263 m lang, sehr breit; drei Drillingstürme 46 cm (eigene Sprites tur_yam), zwei Drillinge 15,5 cm vorn und achtern, mittschiffs ein Wald aus 12,7-cm- und 25-mm-Flak, ein schräger Schornstein
    const m = new Mesh(), hw = hull(m, -14, 14, [[0, .95], [.05, 1.45], [.18, 1.95], [.36, 2.12], [.58, 2.1], [.74, 1.6], [.87, .95], [.95, .5], [1, .06]], 0.7);
    for (const y of [6.7, 4.05, -6.3]) kDisc(m, 0, y, 0.74, 1.28, 0.16, MT.STEEL);
    kBox(m, 0, -4.4, 2.75, 2.5, 0.8, 0.74, MT.SUPER); kBox(m, 0, -3.4, 2.3, 1.75, 0.5, 1.5, MT.SUPER);
    for (const [y, d] of [[2.45, 1], [-4.25, -1]]) { kBox(m, 0, y - 0.42, y + 0.42, 0.86, 0.42, 1.56, MT.STEEL); for (const q of [-.2, 0, .2]) m.cylY(q, 1.95, d > 0 ? y + 0.35 : y - 1.25, d > 0 ? y + 1.25 : y - 0.35, 0.05, MT.GUNM, 6); }
    kBox(m, 0, 0.35, 1.55, 1.05, 1.5, 1.9, MT.SUPER); kBox(m, 0, 0.5, 1.4, 0.8, 0.9, 3.3, MT.SUPER); kBox(m, 0, 0.72, 1.12, 1.9, 0.16, 4.15, MT.STEEL); kDisc(m, 0, 0.92, 4.4, 0.32, 0.2, MT.STEEL);
    m.ellipsoid([0, -0.85, 2.1], [0.6, 0.92, 1.35], MT.FUNNEL, 10, 18); m.ellipsoid([0, -1.05, 3.3], [0.42, 0.66, 0.16], MT.DARK, 6, 14);
    kBox(m, 0, -3.0, -2.2, 0.85, 1.1, 1.9, MT.SUPER); kDisc(m, 0, -2.6, 3.05, 0.3, 0.16, MT.STEEL);
    for (const s of [1, -1]) {
      for (const y of [1.75, 0.75, -0.25, -1.25, -2.25, -3.25]) { kDisc(m, s * 1.62, y, 1.05, 0.36, 0.24, MT.STEEL); for (const q of [-.09, .09]) m.cylY(s * 1.62 + q, 1.36, y, y + 0.62, 0.035, MT.GUNM, 6); } // sechs 12,7-cm-Zwillinge je Seite
      for (const [x, y] of [[1.98, 2.6], [1.98, 1.25], [1.99, .25], [1.99, -.75], [1.99, -1.75], [1.98, -2.75], [1.9, -3.9], [1.05, 2.2], [1.1, 1.2], [1.1, -.1], [1.1, -1.75], [1.1, -2.7], [1.02, -3.9], [.62, 8.7], [.75, -8.2], [.7, -9.2], [1.5, 5.4], [1.55, -5.1]]) { kDisc(m, s * x, y, Math.abs(y) > 4.5 ? 0.78 : x < 1.5 ? 1.32 : 0.86, 0.19, 0.1, MT.STEEL); m.cylY(s * x, Math.abs(y) > 4.5 ? .95 : x < 1.5 ? 1.5 : 1.04, y, y + 0.36, 0.045, MT.GUNM, 5); } // 25-mm-Drillinge
      kBox(m, s * 0.85, -12.9, -11.1, 0.16, 0.12, 0.74, MT.STEEL, 5, 4, 12); // Katapulte
    }
    kBox(m, 0, -13.5, -13.1, 0.5, 0.22, 0.74, MT.STEEL); m.cylY(0, 1.0, -13.9, -12.9, 0.05, MT.DARK, 5);
    shipKit(m, { hatch: [[0, -10.4, 0.72, 1.0, 1.0], [0, 9.6, 0.72, 0.5, 0.45]], chains: [[0.3, 9.6, 12.6, 0.72], [-0.3, 9.6, 12.6, 0.72]], glass: [[0, 1.42, 3.15, 0.8, 0.08], [0, 1.57, 2.2, 0.9, 0.08]],
      masts: [[0, -1.95, 2.3, 2.6, 1.9]], vents: [[0.4, -7.9, 0.72], [-0.4, -7.9, 0.72]], bollards: [[1.1, 9.0, 0.72], [-1.1, 9.0, 0.72], [1.2, -11.6, 0.72], [-1.2, -11.6, 0.72]] });
    return finishModel(m, { hullW: hw, funTop: 3.3, mats: JNAVY });
  } },
  tur_yam: { build: () => turret({ base: 1.3, house: 1.16, hh: 0.5, barrels: 3, gap: 0.52, len: 2.75, br: 0.15 }) },
  jcl: { build: () => { // Leichter Kreuzer der Agano-Klasse (Yahagi): sehr schlank, drei Doppeltürme 15,2 cm, ein breiter Schornstein, Flugzeugdeck achtern
    const m = new Mesh(), hw = hull(m, -9.2, 9.4, [[0, .5], [.06, .72], [.3, .86], [.6, .86], [.78, .62], [.92, .3], [1, .05]], 0.55);
    for (const [y, d, z] of [[5.6, 1, .58], [4.2, 1, .82], [-6.6, -1, .58]]) { kDisc(m, 0, y, z, 0.6, 0.14, MT.STEEL); kBox(m, 0, y - 0.42, y + 0.42, 0.6, 0.36, z + .12, MT.STEEL); for (const q of [-.17, .17]) m.cylY(q, z + .32, d > 0 ? y + .35 : y - 1.35, d > 0 ? y + 1.35 : y - .35, 0.05, MT.GUNM, 6); }
    kBox(m, 0, -2.6, 3.3, 1.05, 0.55, 0.56, MT.SUPER); kBox(m, 0, 2.0, 3.1, 0.75, 0.95, 1.1, MT.SUPER); kBox(m, 0, 2.2, 2.9, 0.9, 0.2, 2.05, MT.STEEL); m.ellipsoid([0, 0.75, 1.5], [0.42, 0.95, 0.95], MT.FUNNEL, 8, 16);
    kBox(m, 0, -4.6, -2.7, 1.25, 0.12, 0.95, MT.STEEL);
    for (const s of [1, -1]) for (const y of [2.6, 1.3, 0.2, -0.9, -2.0]) { kDisc(m, s * .68, y, 0.9, 0.2, 0.1, MT.STEEL); m.cylY(s * .68, 1.05, y, y + .4, 0.045, MT.GUNM, 5); }
    shipKit(m, { boats: [[.62, -3.6, 1.05]], rafts: [[-.6, -3.5, 1.05]], chains: [[.14, 7.2, 8.6, .56], [-.14, 7.2, 8.6, .56]], glass: [[0, 2.96, 1.9, .7, .07]], masts: [[0, 1.75, 2.0, 1.7, 1.2], [0, -1.5, 1.2, 1.6, .9]], hatch: [[0, -8, .56, .4, .5]] });
    return finishModel(m, { hullW: hw, funTop: 2.45, mats: JNAVY });
  } },
  bunker: { build: () => { // achteckiger Betonbunker
    const m = new Mesh();
    addBody(m, bodyDef({ y0: -2.3, y1: 2.3, n: 5, W: [[0, 1.3], [.27, 2.3], [.73, 2.3], [1, 1.3]], H: [[0, 0.55], [1, 0.55]], Z: 0.55 }), MT.CONCRETE, 30, 30);
    kDisc(m, 0, 0, 1.15, 1.15, 0.15, MT.CONCRETE);
    return finishModel(m);
  } },
  flak: { build: () => { // Flakstellung im Sandsackring
    const m = new Mesh();
    kDisc(m, 0, 0, 0.05, 1.7, 0.08, MT.FLOOR);
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; m.ellipsoid([Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.3], [0.38, 0.38, 0.28], MT.BAG, 6, 12); }
    return finishModel(m);
  } },
  battleship: { // Boss 1: Schlachtschiff, Bug nach oben
    mounts: [[0, 7.6], [0, -9.0], [1.6, 4.4], [-1.6, 4.4], [1.65, -4.6], [-1.65, -4.6], [0, -6.3], [0, 2.0], [0, -2.3], [0, -3.8]], // …, Brücke (Kern), Schornsteine
    build() {
      const m = new Mesh(), hw = hull(m, -12.5, 13.5, [[0, 1.75], [.05, 2.1], [.15, 2.35], [.5, 2.4], [.75, 2.25], [.88, 1.75], [.95, 1.0], [1, .12]], 0.7);
      for (const [x, y] of this.mounts.slice(0, 7)) kDisc(m, x, y, 0.72, Math.abs(x) > 0 ? 0.75 : x === 0 && Math.abs(y) > 7 ? 1.4 : 1.0, 0.12, MT.STEEL);
      kBox(m, 0, -1.2, 3.4, 2.4, 1.3, 0.7, MT.SUPER); kBox(m, 0, 0.0, 3.0, 1.7, 1.0, 2.0, MT.SUPER); kBox(m, 0, 1.2, 2.8, 1.1, 0.7, 3.0, MT.SUPER);
      kBox(m, 0, 3.45, 3.6, 0.14, 2.6, 2.0, MT.DARK, 6); kBox(m, 0, 3.47, 3.58, 2.2, 0.12, 4.3, MT.DARK, 6);
      for (const y of [-2.3, -3.8]) m.ellipsoid([0, y, 2.1], [0.6, 0.75, 1.1], MT.FUNNEL, 8, 16);
      for (const s of [1, -1]) { m.ellipsoid([s * 1.45, 0.2, 1.05], [0.22, 0.75, 0.2], MT.WHITE, 6, 12); m.ellipsoid([s * 1.45, -2.0, 1.05], [0.22, 0.75, 0.2], MT.WHITE, 6, 12); }
      for (const y of [11.0, 10.2]) for (const s of [1, -1]) kDisc(m, s * 0.5, y, 0.75, 0.18, 0.15, MT.DARK);
      shipKit(m, { boats: [[1.95, -1.1, 0.72], [-1.95, -1.1, 0.72]], rafts: [[1.95, 5.9, 0.72], [-1.95, 5.9, 0.72], [1.9, -7.4, 0.72], [-1.9, -7.4, 0.72], [2.0, 1.6, 0.72], [-2.0, 1.6, 0.72]],
        vents: [[1.0, 5.7, 0.72], [-1.0, 5.7, 0.72], [1.05, -11.0, 0.72], [-1.05, -11.0, 0.72], [0.9, -2.9, 2.0], [-0.9, -2.9, 2.0]], hatch: [[0, -11.2, 0.72, 0.62, 0.5], [1.2, 9.2, 0.72, 0.42, 0.42], [-1.2, 9.2, 0.72, 0.42, 0.42], [1.4, -6.4, 0.72, 0.4, 0.4], [-1.4, -6.4, 0.72, 0.4, 0.4]],
        chains: [[0.5, 10.3, 12.7, 0.72], [-0.5, 10.3, 12.7, 0.72]], glass: [[0, 2.79, 3.25, 1.14, 0.08], [0, 3.05, 2.4, 1.74, 0.08]], lights: [[0.8, 2.3, 3.0], [-0.8, 2.3, 3.0], [0.62, -5.1, 0.72], [-0.62, -5.1, 0.72]],
        masts: [[0, -0.7, 3.0, 2.0, 1.8]], bollards: [[1.9, 8.2, 0.72], [-1.9, 8.2, 0.72], [1.85, -10.0, 0.72], [-1.85, -10.0, 0.72], [1.7, 11.6, 0.72], [-1.7, 11.6, 0.72]] });
      return finishModel(m, { hullW: hw, funTop: 3.2, mats: { ...MATS, [MT.FUNNEL]: { ...MATS[MT.FUNNEL], band: '#a51f28' } } });
    },
  },
  carrier: { // Boss 2: Flugzeugträger, Bug nach oben, Insel an Steuerbord (+x)
    mounts: [[-2.95, 8.2], [2.95, 9.6], [-2.95, -6.8], [2.95, -9.8], [2.95, 5.0], [2.95, -4.1], [-1.0, 10.6], [3.0, 1.55], [3.15, -1.9]], // 4 Flak, 2 Mittelartillerie, Katapult, Brücke (Kern), Schornstein
    build() {
      const m = new Mesh(), hw = hull(m, -13.2, 14.2, [[0, 1.7], [.06, 2.05], [.2, 2.25], [.55, 2.3], [.8, 2.05], [.92, 1.4], [.97, .8], [1, .12]], 0.7);
      const FD = bodyDef({ y0: -13.9, y1: 14.0, n: 7, W: [[0, 2.3], [.04, 2.6], [.86, 2.6], [.94, 2.1], [1, 1.05]], H: [[0, 0.09], [1, 0.09]], Z: 1.75 });
      addBody(m, FD, MT.FDECK, 48, 44);
      for (const s of [1, -1]) kBox(m, s * 2.05, -11.5, 10.5, 1.0, 0.9, 0.7, MT.SUPER, 4, 4, 14); // Hangar-Galerien unter dem Deck
      for (const [x, y] of this.mounts.slice(0, 6)) { kDisc(m, x, y, 1.5, Math.abs(y) > 6 ? 0.72 : 0.86, 0.12, MT.STEEL); kBox(m, x * 0.86, y - 0.5, y + 0.5, 0.6, 0.12, 1.42, MT.SUPER, 4, 4, 10); }
      // Insel: Sockel, Aufbauten, Brücke mit Fenstern, Schornstein, Mast mit Radar
      addBody(m, bodyDef({ x: 3.0, y0: -3.1, y1: 3.7, n: 4, W: [[0, .52], [.12, .72], [.85, .72], [1, .48]], H: [[0, .66], [1, .66]], Z: 2.5 }), MT.SUPER, 20, 28);
      kBox(m, 3.0, -0.9, 3.1, 1.08, 0.9, 3.16, MT.STEEL); kBox(m, 3.0, 0.7, 2.75, 1.22, 0.5, 4.06, MT.SUPER); kBox(m, 3.0, 0.9, 2.5, 0.9, 0.06, 4.56, MT.DARK, 6, 4, 10); kBox(m, 3.0, 2.55, 2.8, 1.3, 0.1, 4.3, MT.STEEL, 6, 4, 10);
      m.ellipsoid([3.12, -1.9, 3.75], [0.62, 1.12, 1.05], MT.FUNNEL, 10, 18); kBox(m, 3.0, -2.9, -2.3, 1.05, 0.5, 2.9, MT.SUPER, 6, 4, 12);
      shipKit(m, { glass: [[3.0, 2.68, 4.18, 1.2, 0.08], [3.0, 3.08, 3.45, 1.06, 0.08]], lights: [[3.45, 2.2, 4.56], [2.55, 2.2, 4.56], [3.35, -2.6, 3.4]], masts: [[3.0, 1.0, 4.56, 1.7, 1.6]],
        vents: [[2.62, -0.5, 3.16], [3.38, 0.2, 3.16], [2.65, 3.3, 3.16]], rafts: [[2.62, -9.2, 0.72], [-2.62, -2.0, 0.72], [-2.62, 3.0, 0.72], [2.62, 7.2, 0.72], [-2.62, -9.6, 0.72], [2.62, 11.6, 0.72]] });
      kBox(m, 3.0, 0.75, 0.9, 1.1, 0.32, 5.55, MT.DARK, 6, 4, 10); // Radarschirm
      for (const [x, y] of [[2.6, -0.2], [3.4, -0.2], [3.0, 3.35]]) { kDisc(m, x, y, 3.17, 0.24, 0.07, MT.STEEL); for (const s of [1, -1]) m.cylY(x + s * 0.07, 3.32, y, y + 0.45, 0.03, MT.GUNM, 6); }
      return finishModel(m, { hullW: hw, deckW: y => FD.W(clamp((y + 13.9) / 27.9, 0, 1)), funTop: 4.35, mats: { ...MATS, [MT.FUNNEL]: { ...MATS[MT.FUNNEL], band: '#17191e' } } });
    },
  },
  catapult: { build: () => { // Startkatapult mit Abweiserschild
    const m = new Mesh();
    kBox(m, 0, -2.2, 2.6, 0.5, 0.06, 0, MT.STEEL, 6, 4, 12); kBox(m, 0, -2.0, 2.4, 0.12, 0.05, 0.06, MT.DARK, 6, 4, 10);
    kBox(m, 0, -2.75, -2.45, 1.4, 0.28, 0, MT.HAZARD, 6, 4, 12); kBox(m, 0, 1.6, 1.9, 0.36, 0.14, 0.06, MT.RED, 6, 4, 10);
    return finishModel(m);
  } },
  train: { // Panzerzug für einen späteren Landlevel: Lok vorne (+y), dahinter drei Wagen
    mounts: [[0, 2.2], [0, -5.0], [-0.55, -12.0], [0.55, -14.4], [0, 9.1], [0, 12.9]], // Raketenwerfer, Kanone, Flak, Flak, Kern (Führerstand), Schornstein
    build() {
      const m = new Mesh(), wag = (y) => { kBox(m, 0, y - 3.1, y + 3.1, 2.3, 0.5, 0.35, MT.ARMOR, 5); for (const s of [1, -1]) kBox(m, s * 1.05, y - 3.0, y + 3.0, 0.18, 0.55, 0.85, MT.RED, 5); };
      // Lokomotive
      addBody(m, bodyDef({ y0: 10.4, y1: 16.2, n: 2.2, W: [[0, .95], [1, .95]], H: [[0, .95], [1, .95]], Z: 1.55 }), MT.ARMOR, 30, 28);
      kDisc(m, 0, 16.2, 1.55, 0.92, 0.25, MT.DARK); m.ellipsoid([0, 16.3, 1.75], [0.2, 0.08, 0.2], MT.GLOW, 6, 10);
      addBody(m, bodyDef({ y0: 16.2, y1: 17.3, n: 2.5, W: [[0, 1.0], [1, 0.12]], H: [[0, .35], [1, .2]], Z: 0.45 }), MT.HAZARD, 10, 20);
      m.ellipsoid([0, 15.0, 2.7], [0.42, 0.42, 0.75], MT.FUNNEL, 8, 16); m.ellipsoid([0, 13.0, 2.45], [0.4, 0.5, 0.4], MT.BRASS, 8, 14);
      kBox(m, 0, 9.0, 11.3, 2.3, 1.7, 0.6, MT.ARMOR, 5); kBox(m, 0, 9.0, 11.3, 2.5, 0.18, 2.3, MT.RED, 5); kBox(m, 0, 8.8, 16.2, 2.5, 0.2, 0.4, MT.DARK, 5);
      // Wagen: Raketen, Kanone, Flak
      wag(3.6); kBox(m, 0, 1.2, 6.0, 2.0, 0.9, 0.85, MT.ARMOR, 5);
      wag(-3.2); kDisc(m, 0, -2.9, 0.9, 1.15, 0.12, MT.STEEL); for (const y of [-5.6, -0.7]) for (const s of [1, -1]) m.ellipsoid([s * 0.7, y, 1.05], [0.32, 0.28, 0.25], MT.WOOD, 6, 10);
      wag(-10.0); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; m.ellipsoid([Math.cos(a) * 0.95, -11.1 + Math.sin(a) * 2.3, 1.05], [0.3, 0.42, 0.22], MT.BAG, 5, 10); }
      for (let i = 1; i < m.P.length; i += 3) m.P[i] -= 2.1; // Zug um die Mitte zentrieren
      return finishModel(m, { funTop: 3.4 });
    },
  },
  zeppelin: { // Boss 3: Luftschiff, Nase vorne (+y)
    mounts: [[6.5, 2.0], [-6.5, 2.0], [6.5, -4.2], [-6.5, -4.2], [1.75, -0.6], [-1.75, -0.6], [0, -6.4], [0, 6.6]], // 4 Motoren, 2 Teslatürme, Bombenluke, Brücke (Kern)
    build() {
      const m = new Mesh(), z0 = 3.4;
      addBody(m, bodyDef({ y0: -11, y1: 11, n: 2, W: [[0, .2], [.04, 1.1], [.12, 2.2], [.3, 3.1], [.5, 3.4], [.7, 3.2], [.88, 2.4], [.96, 1.4], [1, .2]], Z: z0 }), MT.CANVAS, 90, 56);
      const fin = wingDef({ span: 5.8, cr: 3.4, ct: 2.0, le0: -6.6, le1: -7.9, u0: 0.8, t0: 0.09, z0, dih: 0 });
      for (const s of [1, -1]) { m.surf(wingSurf(fin, s, true), 20, 14, MT.RED, { hint: () => [0, 0, 1] }); m.surf(wingSurf(fin, s, false), 12, 8, MT.RED, { hint: () => [0, 0, -1] }); }
      const vf = { cr: 3.2, ct: 1.8, le0: -6.5, le1: -7.9, u0: 0.6, t0: 0.09, z0: z0 + 2.6, z1: z0 + 5.6, x: 0 };
      for (const s of [1, -1]) m.surf(finSurf(vf, s), 14, 12, MT.RED, { hint: () => [s, 0, 0] });
      for (const y of [2.0, -4.2]) { const st = wingDef({ span: 6.4, cr: 0.8, ct: 0.6, le0: y + 0.4, le1: y + 0.3, u0: 0.95, t0: 0.12, z0: z0 - 0.4 }); for (const s of [1, -1]) m.surf(wingSurf(st, s, true), 12, 8, MT.STEEL, { hint: () => [0, 0, 1] }); }
      kBox(m, 0, 5.6, 7.4, 1.3, 0.7, z0 + 3.05, MT.ARMOR, 4); m.ellipsoid([0, 7.2, z0 + 3.55], [0.5, 0.25, 0.22], MT.GLOW, 6, 12);
      kBox(m, 0, -7.2, 7.0, 0.6, 0.12, z0 + 3.38, MT.STEEL, 6, 30, 12);
      return finishModel(m, { mats: { ...MATS, [MT.CANVAS]: { ...MATS[MT.CANVAS], spine: 1, bands: [[8.3, 8.9, '#17191e'], [-8.6, -8.0, '#17191e']], emblem: { y: 2.7, r: 1.35 } } } });
    },
  },
  zp_engine: { build: () => { const m = new Mesh(); m.ellipsoid([0, 0, 0], [0.6, 1.6, 0.6], MT.ARMOR, 10, 20); kBox(m, 0, -1.7, -1.0, 1.6, 0.08, -0.04, MT.RED, 4); m.ellipsoid([0, 1.45, 0], [0.3, 0.3, 0.3], MT.BRASS, 6, 12); return finishModel(m, { anchors: { prop: [0, 1.75, 0] } }); } },
  tesla: { build: () => { const m = new Mesh(); kDisc(m, 0, 0, 0.1, 0.85, 0.2, MT.ARMOR); for (let i = 0; i < 4; i++) kDisc(m, 0, 0, 0.35 + i * 0.32, 0.66 - i * 0.09, 0.1, i % 2 ? MT.DARK : MT.COPPER); m.ellipsoid([0, 0, 1.75], [0.42, 0.42, 0.42], MT.GLOW, 10, 18); return finishModel(m, { mats: { ...MATS, [MT.GLOW]: { c: '#8fe3ff', gloss: 160, spec: 1.3, emit: 1.0 } } }); } },
  zp_hatch: { build: () => { const m = new Mesh(); kBox(m, 0, -1.1, 1.1, 1.8, 0.4, 0, MT.ARMOR, 5); kBox(m, -0.45, -0.9, 0.9, 0.8, 0.1, 0.4, MT.HAZARD, 5); kBox(m, 0.45, -0.9, 0.9, 0.8, 0.1, 0.4, MT.HAZARD, 5); return finishModel(m); } },
};

/* ---------- Gelände: Höhenkarte je Level, gerendert in Streifen ---------- */
// Koordinaten: x in logischen Pixeln (0..480), d = Kartenweg in Pixeln (wächst nach oben, Richtung Levelende).
// Höhe h: < -0.45 Tiefwasser (durchsichtig, darunter liegt das animierte Meer), -0.45..0 Flachwasser, ab 0 Land.
/* Mission 17 (Juli 1945) */
SPECS.p51d = { fit: 1, // North American P-51D Mustang: Spannweite 11,28 m, Länge 9,83 m, flüssigkeitsgekühlter V-1650, schmaler Rumpf mit Kühlerschacht im Bauch, Tropfenhaube, Vierblattschraube (3,4 m), sechs 12,7 mm; blankes Metall, olivgrüner Blendschutz
  fuse: { y0: -5.3, y1: 3.5, n: 2.3, W: [[0, .06], [.1, .18], [.3, .34], [.5, .46], [.65, .48], [.8, .45], [.93, .4], [1, .34]], H: [[0, .14], [.1, .27], [.3, .46], [.5, .72], [.62, .76], [.8, .58], [.93, .46], [1, .36]], Z: [[0, .28], [.3, .1], [.5, -.08], [.7, -.04], [1, .02]] },
  wing: { span: 5.64, cr: 2.75, ct: 1.28, le0: 1.2, le1: .55, u0: .97, t0: .15, t1: .11, z0: -.42, dih: 5, camber: .015 },
  stab: { span: 2.0, cr: 1.25, ct: .75, le0: -3.75, le1: -4.05, u0: .95, t0: .1, z0: .22 },
  fin: { cr: 1.9, ct: .8, le0: -3.35, le1: -4.5, u0: .93, t0: .1, z0: .2, z1: 1.7 },
  canopy: CAN([[0, .2], [.1, .33], [.3, .39], [.6, .39], [.85, .28], [1, .05]], [[0, .05], [.1, .3], [.3, .46], [.6, .48], [.85, .3], [1, .03]], .85, -1.45),
  spinner: { y0: 3.4, y1: 4.35, r: .36 }, prop: { R: 1.7, n: 4 }, exh: { y0: 2.75, dy: .16, n: 6, z: .12 }, guns: { u: [.36, .42, .48], len: .22 }, pilot: { y: -.15 }, tail: [0, -5.2, 1.6],
  paint: { fs: [-4.2, -3.0, -1.9, 1.2, 2.1, 3.0], body: { c: '#565c60', gloss: 60, spec: .34 }, glare: { y0: .85, y1: 3.5, w0: .5, w1: .62, c: '#33382c' }, spin: { c: '#24272b' }, stripes: [{ y0: -3.05, y1: -2.65, n: 1, cols: ['#1d2024'] }],
    wing: { gl: 60, sp: .28, c: '#575d61', under: '#4a5054', emblem: { ...STARBAR, u: .62, r: .58, edge: null } } } };
const TPAL = {
  // Kantō-Ebene Ende Juli: sattgrüner Reis, Maulbeerhecken, dunkle Hügel, trockene Straßen
  sommer: { sh: [56, 80, 74], sh2: [28, 50, 52], water: [66, 80, 70], sand: [132, 122, 94], wet: [98, 90, 68], veg: [70, 90, 48], veg2: [40, 60, 36], rock: [104, 100, 90], tree: [28, 48, 29], tree2: [50, 70, 36], hedge: [54, 74, 40], surf: [150, 158, 146],
    fields: [[72, 86, 51], [66, 81, 49], [80, 91, 56], [63, 75, 47], [87, 91, 60], [74, 81, 53], [100, 86, 68], [59, 74, 49], [83, 88, 54], [68, 82, 54], [93, 81, 62], [76, 88, 49]] },
  reef: { sh: [58, 128, 124], sh2: [22, 76, 92], lag: [96, 150, 138], coral: [92, 98, 76], sand: [182, 168, 130], wet: [140, 128, 96], veg: [74, 96, 58], veg2: [42, 70, 44], rock: [104, 104, 98], tree: [30, 62, 36], tree2: [52, 74, 40], palm: 1, surf: [206, 212, 210] },
  coast: { sh: [62, 126, 122], sh2: [24, 78, 92], lag: [100, 148, 136], coral: [96, 98, 78], sand: [186, 164, 122], wet: [146, 128, 92], veg: [130, 122, 78], veg2: [88, 96, 56], rock: [120, 92, 70], tree: [60, 76, 42], tree2: [78, 84, 48], surf: [206, 210, 206] },
  land: { sh: [56, 84, 80], sh2: [28, 52, 56], water: [56, 72, 72], sand: [138, 126, 96], wet: [98, 90, 70], veg: [88, 98, 58], veg2: [38, 56, 34], rock: [104, 100, 92], tree: [30, 50, 30], hedge: [46, 62, 38], surf: [150, 158, 150],
    fields: [[100, 108, 62], [118, 114, 70], [92, 100, 56], [132, 120, 80], [108, 92, 60], [84, 96, 54], [122, 122, 86], [96, 84, 56]] },
  // Dschungel (Bougainville): dichter Regenwald, schlammige Flüsse
  jungle: { sh: [58, 80, 62], sh2: [34, 56, 44], water: [84, 74, 50], sand: [70, 66, 44], wet: [74, 66, 46], veg: [52, 76, 40], veg2: [30, 52, 30], rock: [88, 86, 74], tree: [32, 58, 30], tree2: [54, 70, 36], canopy: 1, hedge: [30, 52, 28], surf: [140, 146, 128],
    fields: [[56, 80, 42], [48, 72, 38], [62, 84, 46], [44, 66, 34]] },
  // Seto-Inlandsee im März: graugrünes Wasser, heller Granitsand, Kiefern, Mandarinenterrassen an den Hängen (stufe = Höhenstufen)
  seto: { sh: [66, 100, 100], sh2: [30, 62, 72], lag: [84, 112, 106], coral: [84, 88, 76], sand: [150, 138, 114], wet: [116, 106, 86], veg: [92, 92, 62], veg2: [58, 70, 46], rock: [118, 110, 98], tree: [34, 54, 38], tree2: [54, 70, 42], surf: [176, 182, 178], stufe: 13 },
  // Süd-Kyūshū im April: helle Schirasu-Asche unter dünnem Gras, frisches Grün, Kiefern; laub = Kirschbäume nach der Blüte
  kyushu: { sh: [58, 108, 112], sh2: [24, 66, 82], lag: [92, 134, 126], coral: [94, 98, 80], sand: [156, 146, 122], wet: [122, 112, 92], veg: [96, 104, 66], veg2: [66, 82, 50], rock: [122, 114, 100], tree: [38, 60, 38], tree2: [58, 78, 44], bl: [186, 154, 156], bl2: [206, 186, 182], laub: [92, 106, 54], laub2: [76, 94, 48], surf: [186, 192, 188] },
  // dasselbe Kyūshū in einer Mondnacht im Mai: alles blaugrau, der Sand am hellsten
  mond: { sh: [34, 58, 76], sh2: [16, 36, 54], lag: [50, 74, 88], coral: [44, 56, 60], sand: [98, 104, 106], wet: [66, 74, 80], veg: [42, 54, 50], veg2: [28, 40, 42], rock: [62, 68, 74], tree: [17, 29, 31], tree2: [25, 38, 37], bl: [70, 74, 82], bl2: [80, 84, 92], laub: [29, 43, 37], laub2: [23, 35, 33], surf: [122, 140, 154] },
  // Rabaul: Caldera mit Simpson-Hafen, Aschehänge der Vulkane, Plantagen und Stadt
  rabaul: { sh: [56, 112, 112], sh2: [24, 70, 84], lag: [88, 132, 124], coral: [90, 92, 76], sand: [120, 112, 96], wet: [92, 86, 74], veg: [86, 100, 60], veg2: [50, 72, 44], rock: [96, 92, 86], tree: [36, 62, 36], tree2: [58, 76, 42], palm: 1, surf: [190, 194, 190], ash: [92, 88, 82], ash2: [54, 51, 48] },
  // Kantō-Ebene im April: Winterweizen und Gerste, umgebrochene Reisfelder, geflutete Saatbeete, etwas Raps, Zedernwäldchen, Kirschbäume am Ufer
  kanto: { sh: [56, 84, 80], sh2: [28, 52, 56], water: [66, 78, 74], sand: [128, 120, 96], wet: [96, 90, 70], veg: [80, 90, 58], veg2: [46, 60, 42], rock: [104, 100, 92], tree: [32, 52, 34], tree2: [60, 76, 42], bl: [184, 152, 154], bl2: [204, 184, 180], hedge: [74, 80, 54], surf: [150, 158, 150],
    fields: [[90, 102, 62], [84, 96, 60], [110, 98, 74], [102, 90, 68], [94, 105, 66], [116, 105, 80], [102, 109, 103], [96, 86, 66], [88, 99, 64], [106, 95, 72], [98, 88, 68], [86, 98, 60], [124, 115, 72], [80, 92, 58]] },
  // Kantō-Ebene im Februar: Stoppeln, umgebrochene Reisfelder, kahle Maulbeerfelder, junger Winterweizen in Reihen, dunkle Zedern, kahles Laubholz, Reif und alter Schnee (schnee)
  winter: { sh: [70, 84, 86], sh2: [36, 50, 56], water: [58, 70, 74], sand: [132, 126, 112], wet: [112, 106, 94], veg: [104, 98, 78], veg2: [62, 64, 50], rock: [110, 106, 98], tree: [30, 44, 34], tree2: [84, 74, 60], hedge: [78, 72, 56], surf: [160, 166, 160], schnee: 0.5,
    fields: [[118, 106, 80], [104, 92, 72], [96, 84, 68], [126, 114, 88], [88, 92, 66], [110, 98, 76], [100, 88, 70], [92, 80, 66], [82, 90, 62], [122, 112, 90], [106, 96, 78], [94, 86, 70]] },
  storm: { sh: [46, 100, 108], sh2: [20, 62, 76], lag: [70, 112, 114], coral: [78, 84, 76], sand: [140, 136, 120], wet: [108, 104, 92], veg: [64, 88, 58], veg2: [44, 64, 44], rock: [92, 96, 100], tree: [34, 56, 38], surf: [196, 206, 210] },
};
TPAL.bougain = { ...TPAL.jungle, sh: TPAL.reef.sh, sh2: TPAL.reef.sh2, lag: TPAL.reef.lag, coral: TPAL.reef.coral, surf: [190, 198, 192], sand: [150, 138, 108], wet: [98, 88, 62] }; // Dschungel bis ans Meer (Südküste von Bougainville)
function coastX(L, d) { // Küstenlinie links (stückweise linear zwischen Stützpunkten)
  const c = L.coast; if (!c || !c.length) return -1e9;
  if (d <= c[0][0]) return c[0][1]; if (d >= c[c.length - 1][0]) return c[c.length - 1][1];
  let i = 0; while (d > c[i + 1][0]) i++;
  const t = (d - c[i][0]) / (c[i + 1][0] - c[i][0]), s = t * t * (3 - 2 * t); return mix(c[i][1], c[i + 1][1], s);
}
/* Vulkanasche: 0..1 an (x, d), im Krater 2 (Rabaul: Tavurvur und Vulcan, seit dem Ausbruch 1937 kahle Aschehänge) */
const ASHC = { a: 0, q: 0 }; // Winkel und Abstand zum letzten Vulkan, für die Erosionsrinnen
function ashAt(L, x, d) {
  let a = 0;
  for (const I of L.islands || []) { if (!I.volc) continue; const rx = I.rx || I.r, ry = I.ry || I.r, q = Math.hypot((x - I.x) / rx, (d - I.d) / ry) * (1 + 0.18 * (vnoise(x * 0.04, d * 0.04, 90) - 0.5));
    const v = q < (I.volc.cr || 0.3) * 0.92 ? 2 : (1 - sstep(0.55, 1.25, q)) * (I.volc.ash ?? 1); if (v > a) { a = v; ASHC.a = Math.atan2(d - I.d, x - I.x); ASHC.q = q; } }
  return a;
}
function terrainH(L, x, d) {
  if (L.stadt) return clamp(stadtW(L, x, d) * .06, -.6, .3);
  if (L.type === 'land') return landH(L, x, d);
  const op = L.open || 0; if (op && d < op) return -1; // offenes Meer am Levelanfang (open 0: Land schon unter dem unteren Bildrand)
  let h = -1;
  if (L.reef) h = Math.max(h, -1 + (0.38 + 0.5 * sstep(0.56, 0.78, vnoise(x * 0.006 + L.seed, d * 0.006, 1) * 0.7 + vnoise(x * 0.02, d * 0.02, 2) * 0.3)) * sstep(op, op + 500, d));
  if (L.coast) { const cx = coastX(L, d) + 26 * (vnoise(d * 0.012 + L.seed, 3, 0) - 0.5) + 10 * (vnoise(x * 0.05, d * 0.05, 4) - 0.5); let hc = (cx - x) / 110; if (hc > 0.38) hc = 0.38 + (hc - 0.38) * 0.12; h = Math.max(h, hc); }
  for (const I of L.islands || []) {
    const rx = I.rx || I.r, ry = I.ry || I.r, dx = (x - I.x) / rx, dy = (d - I.d) / ry, r2 = dx * dx + dy * dy;
    if (r2 > 2.4) continue;
    const a = Math.atan2(dy, dx), n = (vnoise(Math.cos(a) * 1.7 + I.s, Math.sin(a) * 1.7, I.s) - 0.5) * 0.5 + (vnoise(x * 0.035, d * 0.035, I.s) - 0.5) * 0.25;
    let hi = (1 - Math.sqrt(r2) / (1 + n)) * (I.h || 1);
    if (I.volc) { const q = Math.sqrt(r2) / (1 + n * 0.4), cr = I.volc.cr || 0.3, rim = (1 - cr) * (I.h || 1); // Vulkankegel mit Krater
      hi = q < cr ? rim - (1 - q / cr) ** 1.5 * rim * 0.55 : (1 - q) * (I.h || 1); }
    if (hi < 0 && (I.h || 1) < 0.8) hi *= 1 + 2.6 * sstep(1, 1.5, Math.sqrt(r2)); // flache Inseln: der Saum läuft weich ins Tiefe aus
    h = Math.max(h, hi);
  }
  if (L.type === 'storm' && h > 0) h += Math.min(1, h * 4) * (0.3 * (vnoise(x * 0.045, d * 0.045, 19) - 0.5) + 0.12 * (vnoise(x * 0.14, d * 0.14, 20) - 0.5));
  return h;
}
/* Gerodete Inseln (clear am Inseleintrag, z. B. Flugfeldinseln): keine Bäume, Boden aus Gras und gestampfter Erde; 0..1 */
function clearAt(L, x, d) {
  let c = 0; for (const I of L.islands || []) { if (!I.clear) continue; const dx = (x - I.x) / (I.rx || I.r), dy = (d - I.d) / (I.ry || I.r); c = Math.max(c, 1 - sstep(0.9, 1.3, dx * dx + dy * dy)); }
  return c;
}
/* Kirschbäume: Reihen auf der Böschung der Flüsse mit ch:1 */
function cherryAt(L, x, d) {
  for (const K of L.kirsch || []) if (Math.abs(x - K[0]) < K[2] && Math.abs(d - K[1]) < K[3]) return K[4]; // feste Baumreihen am Flugfeld: 1 Blüte, 2 letzte Blüten, 3 frisches Laub
  for (const R of L.rivers || []) { if (!R.ch || d < R.lo || d > R.hi) continue; const p = R.pts, xs = x + 34 * (vnoise(d * 0.005 + L.seed, x * 0.004, 27) - 0.5); let dm = 1e9;
    for (let i = 0; i < p.length - 1; i++) dm = Math.min(dm, segDist(xs, d, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]));
    if (dm > R.w * 1.55 && dm < R.w * 1.55 + 17) return true; }
  return false;
}
/* Bewaldung: forest gilt überall, haine: [x, d, halbe Breite, halbe Länge] sind feste Waldstücke mit unregelmäßigem Rand */
function waldAt(L, x, d) {
  let f = L.forest || 0;
  for (const K of L.haine || []) { if (Math.abs(d - K[1]) > K[3] * 1.4) continue; const q = Math.hypot((x - K[0]) / K[2], ((d - K[1]) / K[3]) ** 3) + 0.7 * (vnoise(x * 0.012, d * 0.012, 124) - 0.5) + 0.25 * (vnoise(x * 0.05, d * 0.05, 125) - 0.5); f += 0.8 * (1 - sstep(0.8, 1.05, q)); }
  return f;
}
/* Landlevel: sanfte Hügel als Grundebene, Flüsse (Polylinien [x, d] mit Breite w) und Seen schneiden sich ein */
function landH(L, x, d) {
  let h = 0.24 + 0.2 * vnoise(x * 0.0035 + L.seed, d * 0.0035, 21) + 0.06 * vnoise(x * 0.018, d * 0.018, 22);
  for (const R of L.rivers || []) {
    if (R.lo === undefined) { R.lo = Math.min(...R.pts.map(q => q[1])) - R.w * 2; R.hi = Math.max(...R.pts.map(q => q[1])) + R.w * 2; }
    if (d < R.lo || d > R.hi) continue; // Fluss liegt woanders auf der Karte
    const p = R.pts, xs = x + 34 * (vnoise(d * 0.005 + L.seed, x * 0.004, 27) - 0.5); let dm = 1e9;
    for (let i = 0; i < p.length - 1; i++) dm = Math.min(dm, segDist(xs, d, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]));
    const w = R.w * (0.85 + 0.3 * vnoise(d * 0.01, x * 0.01, 26));
    if (dm < w * 1.6) h = Math.min(h, dm < w * 0.9 ? mix(-0.55, 0.06, sstep(w * 0.3, w * 0.9, dm)) : mix(0.06, h, sstep(w * 0.9, w * 1.6, dm)));
  }
  for (const K of L.lakes || []) {
    const q = Math.hypot((x - K.x) / (K.rx || K.r), (d - K.d) / (K.ry || K.r)) * (1 + 0.25 * (vnoise(x * 0.03, d * 0.03, 28) - 0.5));
    if (q < 1.2) h = Math.min(h, mix(-0.5, h, sstep(0.7, 1.15, q)));
  }
  if (L.coast) h = Math.min(h, (coastX(L, d) + 26 * (vnoise(d * 0.012 + L.seed, 3, 0) - 0.5) + 10 * (vnoise(x * 0.05, d * 0.05, 4) - 0.5) - x) / 110); // Küste am Ende eines Landlevels; ab meer: klares Seewasser statt Flusswasser
  return h;
}
/* ---------- Stadt bei Nacht (terrain.stadt, Mission 12) ----------
   Shitamachi vor dem Brand: Holzhäuser in Blöcken, enge Gassen, breite Straßen, Kanäle, der Sumida. Nur das Mondlicht liegt auf den Dächern.
   bucht: bis hierhin Hafenwasser, wasser: Flüsse und Kanäle [x1, d1, x2, d2, Breite], teich: Holzteiche mit treibenden Stämmen [x, d, b, h],
   frei: offene Flächen und Brandschneisen [x, d, b, h, Art], bruecken [x1, d1, x2, d2, Breite], bauten: große Gebäude.
   wied [ab, weg]: ab diesem Kartenweg kehrt derselbe Stadtteil wieder (zweiter Anflug). glut() liefert dasselbe Bild als Feuer. */
const stD = (L, d) => L.wied && d >= L.wied[0] ? d - L.wied[1] : d;
function stadtW(L, x, d) { // Abstand zum nächsten Wasser, negativ im Wasser
  d = stD(L, d); let m = d - L.bucht;
  for (const [a, b, e, f, w] of L.wasser) { if (d < Math.min(b, f) - w || d > Math.max(b, f) + w) continue; m = Math.min(m, segDist(x, d, a, b, e, f) - w / 2); }
  for (const [a, b, w, h] of L.teich || []) m = Math.min(m, Math.max(Math.abs(x - a) - w / 2, Math.abs(d - b) - h / 2));
  return m;
}
/* nur das behalten, was im Streifen von d1 abwärts liegt (sonst prüft jeder Bildpunkt den ganzen Sumida) */
function stadtCut(L, d1, h) { const b = stD(L, d1), a = stD(L, d1 - h); if (b - a !== h) return L; const f = (lo, hi) => hi > a - 60 && lo < b + 60, seg = q => f(Math.min(q[1], q[3]) - q[4], Math.max(q[1], q[3]) + q[4]);
  return { ...L, wasser: L.wasser.filter(seg), bruecken: (L.bruecken || []).filter(seg), teich: (L.teich || []).filter(q => f(q[1] - q[3], q[1] + q[3])), frei: (L.frei || []).filter(q => f(q[1] - q[3], q[1] + q[3])), bauten: (L.bauten || []).filter(B => f(B.d - 60, B.d + 60)) }; }
const SQ = { k: 0, id: 0, t: 0, e: 0, w: 0, B: null, lx: 0, ld: 0 }; // k: 0 Wasser, 1 Ufer, 2 Straße, 3 Haus, 4 Hof, 5 frei, 6 Stämme, 7 Brücke, 8 Großbau
function stadtAt(L, x, d0) {
  const d = stD(L, d0), Q = SQ; Q.B = null; Q.e = 0; Q.id = 0; Q.w = stadtW(L, x, d0);
  for (const [a, b, e, f, w] of L.bruecken || []) { if (d < Math.min(b, f) - w || d > Math.max(b, f) + w) continue; const q = segDist(x, d, a, b, e, f); if (q < w / 2) { Q.k = 7; Q.t = q / w * 2; return Q; } }
  if (Q.w < 0) { Q.k = 0; for (const [a, b, w, h] of L.teich || []) if (Math.abs(x - a) < w / 2 - 2 && Math.abs(d - b) < h / 2 - 2 && vnoise(x * .06, d * .035, 131) > .42) { Q.k = 6; Q.t = Math.sin((x + 6 * vnoise(x * .02, d * .02, 132)) * 2.6); } return Q; }
  for (const B of L.bauten || []) { const c = Math.cos(B.a || 0), s = Math.sin(B.a || 0), lx = (x - B.x) * c + (d - B.d) * s, ld = -(x - B.x) * s + (d - B.d) * c;
    if (B.t === 'kuppel' ? Math.hypot(lx, ld) < B.r : Math.abs(lx) < B.w / 2 && Math.abs(ld) < B.h / 2 && !(B.t === 'schule' && lx > -B.w / 2 + 13 && ld < B.h / 2 - 13)) { Q.k = 8; Q.B = B; Q.lx = lx; Q.ld = ld; return Q; } }
  if (Q.w < 2.4) { Q.k = 1; return Q; }
  for (const [a, b, w, h, t] of L.frei || []) if (Math.abs(x - a) < w / 2 && Math.abs(d - b) < h / 2) { Q.k = 5; Q.id = t | 0; return Q; }
  const u = x * .9976 + d * -.0698 + 3000, v = d * .9976 + x * .0698 + 3000, bi = Math.floor(u / 78), bj = Math.floor(v / 58), lu = u - bi * 78, lv = v - bj * 58, eu = bi % 3 ? 2.4 : 5.6, ev = bj % 4 ? 2.2 : 6.4;
  if (lu < eu || lu > 78 - eu * .4 || lv < ev) { Q.k = 2; Q.t = bi % 3 && bj % 4 ? 0 : 1; return Q; }
  const rh = (58 - ev) / 4, rj = Math.floor((lv - ev) / rh), tv = (lv - ev) / rh - rj; if (tv < (rj % 2 ? .06 : .17)) { Q.k = 2; Q.t = 0; return Q; }
  let i = Math.floor(lu / 9); const g = n => (n + .42 * (hash3(bi * 31 + n, bj * 7 + rj, 133) - .5)) * 9; if (lu < g(i)) i--; else if (lu >= g(i + 1)) i++;
  const a = g(i), b = g(i + 1), tu = (lu - a) / (b - a); Q.id = hash3(bi * 31 + i, bj * 7 + rj, 134); Q.e = Math.min((lu - a), (b - lu)); Q.t = tv; Q.lx = tu;
  Q.k = Q.id < .055 ? 4 : 3; return Q;
}
function stadtRGB(L, x, d, o) {
  const Q = stadtAt(L, x, d), n = .92 + .16 * vnoise(x * .6, d * .6, 135), wl = .93 + .14 * vnoise(x * .009, d * .009, 136); let r, g, b;
  if (Q.k === 0) { const rp = vnoise(x * .16, d * .5, 137), gl = sstep(.66, .86, rp) * (.35 + .65 * sstep(.4, .7, vnoise(x * .012, d * .02, 138))), dp = clamp(-Q.w / 30, 0, 1); r = 20 + 34 * gl - 3 * dp; g = 29 + 39 * gl - 3 * dp; b = 41 + 46 * gl - 2 * dp; if (Q.w > -2.5) { r *= .7; g *= .7; b *= .7; } } // Mond auf dem Wasser
  else if (Q.k === 6) { const l = (.75 + .3 * Q.t) * n; r = 50 * l; g = 46 * l; b = 40 * l; }
  else if (Q.k === 1) { r = 50; g = 50; b = 50; }
  else if (Q.k === 7) { const l = Q.t > .8 ? .62 : 1; r = 62 * l; g = 65 * l; b = 70 * l; }
  else if (Q.k === 2) { r = Q.t ? 38 : 27; g = Q.t ? 41 : 29; b = Q.t ? 48 : 35; }
  else if (Q.k === 5) { const v = vnoise(x * .11, d * .11, 139); r = 40 + 8 * v; g = 41 + 8 * v; b = 39 + 5 * v; if (Q.id && v > .55) { r = 24; g = 31; b = 27; } }
  else if (Q.k === 4) { const v = vnoise(x * .3, d * .3, 140); r = 30 + 8 * v; g = 34 + 8 * v; b = 32 + 5 * v; }
  else if (Q.k === 8) { const B = Q.B; let l = 1;
    if (B.t === 'kuppel') { const q = Math.hypot(Q.lx, Q.ld) / B.r, a = Math.atan2(Q.ld, Q.lx); l = (.72 - .42 * (Q.lx * .75 - Q.ld * .5) / B.r) * (Math.abs(Math.sin(a * 8)) < .16 ? .82 : 1) * (q > .93 ? .6 : 1); r = 84 * l; g = 90 * l; b = 96 * l; if (q < .12) { r = 60; g = 64; b = 70; } }
    else if (B.t === 'werft') { const q = Math.abs(Q.ld) / (B.h / 2), hb = 5.2 * (1 - Math.pow(q, 2.6)); r = 44; g = 41; b = 36; if (Math.abs(Q.lx) < hb && q < .92) { l = Math.abs(Q.lx) < .5 ? .6 : 1.1 - .12 * Q.lx; r = 88 * l; g = 76 * l; b = 58 * l; if (Math.floor(Q.ld / 3.2) % 2 && Math.abs(Q.lx) < hb - 1.2) { r *= .66; g *= .66; b *= .66; } } } // ein Boot auf der Helling, Spanten offen
    else if (B.t === 'tempel') { l = (Q.ld > 0 ? 1.12 : .72) * (Math.abs(Q.ld) < 1.4 ? 1.3 : 1) * (Math.floor(Q.lx / 2.2) % 2 ? .93 : 1); r = 60 * l; g = 65 * l; b = 72 * l; }
    else { l = (Math.abs(Q.ld - B.h / 2) < 1.6 || Math.abs(Q.lx + B.w / 2) < 1.6 ? 1.2 : 1) * (Math.floor(Q.lx / 9) === 1 && Math.abs(Q.ld % 11) < 2 ? .7 : 1); r = 76 * l; g = 79 * l; b = 82 * l; } } // Betonbau mit flachem Dach
  else { const c = Q.id < .3 ? [58, 63, 72] : Q.id < .62 ? [47, 51, 60] : Q.id < .82 ? [60, 55, 49] : Q.id < .93 ? [70, 73, 78] : [52, 46, 42]; let l = Q.t < .56 ? .74 : 1.12; if (Math.abs(Q.t - .56) < .06) l = 1.25; if (Q.e < .8 || Q.t > .95) l *= .55; r = c[0] * l; g = c[1] * l; b = c[2] * l; }
  o[0] = r * n * wl; o[1] = g * n * wl; o[2] = b * n * wl;
}
/* wie leicht brennt es hier? 0 Wasser, bis 1 Holzhaus */
const stadtB = (L, x, d) => { const w = stadtW(L, x, d); if (w < 0) return 0; const D = stD(L, d); for (const [a, b, bw, h] of L.frei || []) if (Math.abs(x - a) < bw / 2 && Math.abs(D - b) < h / 2) return .12; return w < 6 ? .6 : 1; };
/* Dieselbe Karte in Flammen: dunkelrot in den Straßen, helle Glut in den Häusern, Widerschein auf dem Wasser */
function glut(L, d1, w, hgt, k) {
  const W = Math.round(w * k), Hh = Math.round(hgt * k), out = new Uint8ClampedArray(W * Hh * 4), S = [[0, 26, 7, 3], [.25, 74, 22, 9], [.5, 148, 54, 20], [.72, 200, 98, 40], [.9, 226, 150, 80], [1.15, 240, 198, 140]]; L = stadtCut(L, d1, hgt);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const x = i / k, d = d1 - j / k, Q = stadtAt(L, x, d), o = (j * W + i) * 4, n1 = vnoise(x * .035 + 9, d * .035, 141), n2 = vnoise(x * .13, d * .1, 142), n3 = vnoise(x * .45, d * .3, 143); let v = -.06 + .5 * n1 + .42 * n2 + .34 * n3;
    if (Q.k === 0 || Q.k === 6) v = (.1 + .3 * n1) * (.55 + .9 * vnoise(x * .3, d * .07, 144)) + (Q.k ? .12 : 0);
    else if (Q.k === 2) v *= Q.t ? .5 : .66; else if (Q.k === 5) v *= .3; else if (Q.k === 1 || Q.k === 7) v *= .42; else if (Q.k === 3) v += (Q.id - .5) * .24 + (Q.e < .8 ? -.07 : .03); else if (Q.k === 8) v = Q.B.t === 'schule' ? (Math.floor(Q.lx / 4) % 2 ? .3 : .95) * v : v * 1.15;
    let q = 0; v = clamp(v, 0, 1.1); while (q < 4 && v > S[q + 1][0]) q++; const A = S[q], B = S[q + 1], t = (v - A[0]) / (B[0] - A[0]);
    out[o] = mix(A[1], B[1], t); out[o + 1] = mix(A[2], B[2], t); out[o + 2] = mix(A[3], B[3], t); out[o + 3] = 255;
  }
  return { data: out, w: W, h: Hh };
}
function inRect(S, x, d) { const c = Math.cos(S.a || 0), s = Math.sin(S.a || 0), lx = (x - S.x) * c + (d - S.d) * s, ld = -(x - S.x) * s + (d - S.d) * c; return [lx, ld, Math.abs(lx) < S.w / 2 && Math.abs(ld) < S.h / 2]; }
function terrain(L, d1, w, hgt, k) {
  const P = TPAL[L.pal || L.type] || TPAL.reef, W = Math.round(w * k), Hh = Math.round(hgt * k), out = new Uint8ClampedArray(W * Hh * 4);
  const G = new Float32Array((W + 2) * (Hh + 2)); if (L.stadt) L = stadtCut(L, d1, hgt);
  if (!L.stadt) for (let j = 0; j < Hh + 2; j++) for (let i = 0; i < W + 2; i++) G[j * (W + 2) + i] = terrainH(L, (i - 1) / k, d1 - (j - 1) / k);
  const ln = S => S.t === 'road' || S.t === 'rail';
  const structs = (L.structs || []).filter(S => { const lo = ln(S) ? Math.min(S.d1, S.d2) : S.d - (S.h || 12), hi = ln(S) ? Math.max(S.d1, S.d2) : S.d + (S.h || 12); return lo < d1 + 30 && hi > d1 - hgt - 30; });
  const LX = -0.52, LY = 0.42, LZ = 0.75; const TOK = new Map(), NS = [0, 0, 0];
  const reach = S => Math.hypot(S.w || 0, S.h || 0) / 2 + 2 * (S.r || 0) + 40; // so weit wirkt ein Bau samt Schatten: je Bildzeile bleiben nur die übrig, die sie berühren
  let rowS = structs, rowJ = -1;
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    if (rowJ !== j) { rowJ = j; const d = d1 - j / k; rowS = structs.filter(S => ln(S) ? d > Math.min(S.d1, S.d2) - (S.w || 0) - 12 && d < Math.max(S.d1, S.d2) + (S.w || 0) + 12 : Math.abs(S.d - d) < reach(S)); }
    const gi = (j + 1) * (W + 2) + (i + 1), h = G[gi], x = i / k, d = d1 - j / k, o = (j * W + i) * 4;
    let r = 0, g = 0, b = 0, a = 0;
    const gx = (G[gi + 1] - G[gi - 1]) * k / 2, gy = (G[gi - (W + 2)] - G[gi + (W + 2)]) * k / 2; // Steigung (x nach rechts, d nach oben)
    const fine = vnoise(x * 0.45, d * 0.45, 64) - 0.5; // feines Korn gegen glatte Flächen
    if (L.stadt) { stadtRGB(L, x, d, NS); [r, g, b] = NS; a = 1; }
    else if (h < 0) {
      if (L.type === 'land' && !(L.meer && d > L.meer)) { // Flüsse und Seen: trübes Wasser, deckend; Strömungslinien parallel zu den Ufern, Sandbänke
        const W0 = P.water || P.sh2, dep = clamp(-h / 0.55, 0, 1), fl = 0.5 + 0.5 * Math.sin(h * 70 + vnoise(x * 0.04, d * 0.04, 65) * 9);
        const k2 = (1.08 - 0.34 * dep) * (0.95 + 0.06 * fl + 0.08 * fine);
        r = W0[0] * k2; g = W0[1] * k2; b = W0[2] * k2; a = 1;
        if (h > -0.14 && vnoise(x * 0.06 + 5, d * 0.06, 66) > 0.62) { const q = sstep(-0.14, -0.05, h); r = mix(r, P.wet[0], q); g = mix(g, P.wet[1], q); b = mix(b, P.wet[2], q); } // Sandbank
        if (L.kies) { const kn = vnoise(x * 0.007 + 3, d * 0.024, 126) * 0.72 + vnoise(x * 0.03, d * 0.06, 127) * 0.28, q = sstep(0.47, 0.53, kn), l = 0.86 + 0.3 * vnoise(x * 0.7, d * 0.7, 128); // Winter: wenig Wasser, breite Kiesbänke
          r = mix(r, 138 * l, q); g = mix(g, 134 * l, q); b = mix(b, 124 * l, q); }
        if (h > -0.04) { const q = sstep(-0.04, 0, h) * 0.55; r = mix(r, P.wet[0] * 0.8, q); g = mix(g, P.wet[1] * 0.8, q); b = mix(b, P.wet[2] * 0.8, q); } // schlammiger Uferrand
        const sh0 = 0.94 + 0.12 * vnoise(x * 0.012, d * 0.012, 67); r *= sh0; g *= sh0; b *= sh0; // matter Himmelsschimmer
      } else if (h > -0.45) { // Flachwasser über dem animierten Meer: Tiefenstufen, Grund, Korallen, Lagune, Riffkante, Brandung
        const t = (h + 0.45) / 0.45, n = vnoise(x * 0.08, d * 0.08, 5), tt = Math.pow(t, 0.85);
        r = mix(P.sh2[0], P.sh[0], tt); g = mix(P.sh2[1], P.sh[1], tt); b = mix(P.sh2[2], P.sh[2], tt);
        const sb = sstep(0.62, 1, t) * 0.5; r = mix(r, P.sand[0] * 0.78, sb); g = mix(g, P.sand[1] * 0.84, sb); b = mix(b, P.sand[2] * 0.82, sb); // Sand schimmert durch
        a = 0.1 + 0.78 * Math.pow(t, 1.35);
        const reefy = L.type === 'reef' || L.reef || L.lagoon;
        if (reefy) {
          if (h > -0.27 && h < -0.03) { const q = sstep(-0.27, -0.2, h) * (1 - sstep(-0.06, -0.03, h)) * 0.55; r = mix(r, P.lag[0], q); g = mix(g, P.lag[1], q); b = mix(b, P.lag[2], q); a = Math.max(a, 0.5 + q * 0.4); } // Lagune
          const c = vnoise(x * 0.11 + 7, d * 0.11, 6) * 0.7 + vnoise(x * 0.4, d * 0.4, 68) * 0.3; // Korallenköpfe auf dem Grund
          if (c > 0.56 && t > 0.22 && t < 0.9) { const q = sstep(0.56, 0.68, c) * 0.55 * (1 - sstep(0.75, 0.9, t)); r = mix(r, P.coral[0], q); g = mix(g, P.coral[1], q); b = mix(b, P.coral[2], q); a = Math.max(a, 0.35 + q * 0.5); }
          const rc = 1 - Math.abs(h + 0.3) / 0.03, br = vnoise(x * 0.06 + 2, d * 0.06, 69); // Riffkante mit gebrochener Brandung
          if (rc > 0) { r = mix(r, P.coral[0] * 0.7, rc * 0.6); g = mix(g, P.coral[1] * 0.7, rc * 0.6); b = mix(b, P.coral[2] * 0.7, rc * 0.6); a = Math.max(a, 0.55 * rc + 0.3);
            const fo = rc * sstep(0.42, 0.6, br) * (0.6 + 0.4 * vnoise(x * 0.5, d * 0.5, 70)); r = mix(r, P.surf[0], fo); g = mix(g, P.surf[1], fo); b = mix(b, P.surf[2], fo); a = Math.max(a, fo * 0.85); }
        }
        const rip = 0.5 + 0.5 * Math.sin(x * 0.55 + d * 0.22 + vnoise(x * 0.03, d * 0.03, 71) * 8); // Rippeln im Sand
        const k2 = (0.93 + 0.1 * n + 0.05 * fine) * (1 + 0.06 * (rip - 0.5) * t); r *= k2; g *= k2; b *= k2;
        const gl = sstep(0.6, 0.85, vnoise(x * 0.01 + d * 0.004, d * 0.016, 63)) * 0.1 * t; r = mix(r, 168, gl); g = mix(g, 182, gl); b = mix(b, 182, gl); // matter Lichtschimmer der Wolkendecke
        const sw = 1 - Math.abs(h + 0.1 + 0.02 * vnoise(x * 0.05, d * 0.05, 72)) / 0.012; // zweite, schwache Spüllinie
        if (sw > 0) { const f = sw * 0.35 * sstep(0.35, 0.6, vnoise(x * 0.09, d * 0.09, 73)); r = mix(r, P.surf[0], f); g = mix(g, P.surf[1], f); b = mix(b, P.surf[2], f); a = Math.max(a, f); }
        if (h > -0.05) { const f = sstep(-0.05, -0.008, h) * (0.55 + 0.45 * vnoise(x * 0.3, d * 0.3, 8)); r = mix(r, P.surf[0], f); g = mix(g, P.surf[1], f); b = mix(b, P.surf[2], f); a = Math.max(a, f * 0.9); } // Brandung am Strand
      }
    } else {
      a = 1; const slope = Math.hypot(gx, gy), n = vnoise(x * 0.05, d * 0.05, 9), n2 = vnoise(x * 0.2, d * 0.2, 10);
      let c;
      if (L.type === 'land') { // Felder mit Furchen und Hecken, dazwischen Wald
        if (h < 0.03) c = P.wet; else if (h < 0.06) c = P.sand;
        else if (vnoise(x * 0.006 + 3, d * 0.006, 23) + waldAt(L, x, d) > 0.62) c = P.veg2;
        else {
          const an = (vnoise(x * 0.0016, d * 0.0016, 24) - 0.5) * 0.9, ca = Math.cos(an), sn = Math.sin(an), u = x * ca + d * sn + 500, v = d * ca - x * sn + 500;
          const fz = L.fs || 1, FH = 44 * fz, fw = fz * (62 + 30 * hash3(Math.floor(v / FH), 7, 30)), fi = Math.floor(u / fw), fj = Math.floor(v / FH), id = hash3(fi, fj, 25), lu = u - fi * fw, lv = v - fj * FH, F = P.fields[Math.floor(id * P.fields.length) % P.fields.length];
          const fk = (0.92 + 0.08 * Math.sin((id > 0.5 ? lu : lv) * 1.7)) * (0.94 + 0.1 * vnoise(x * 0.04, d * 0.04, 29));
          c = [F[0] * fk, F[1] * fk, F[2] * fk]; if (Math.min(lu, fw - lu, lv, FH - lv) < 1) { const hq = id > 0.3 ? 0.55 : 0.85; c = [mix(c[0], P.hedge[0], hq), mix(c[1], P.hedge[1], hq), mix(c[2], P.hedge[2], hq)]; }
          if (P.schnee) { const s0 = sstep(0.52, 0.64, vnoise(x * 0.011 + 9, d * 0.011, 121) * 0.5 + vnoise(x * 0.09, d * 0.09, 122) * 0.35 + vnoise(x * 0.35, d * 0.35, 129) * 0.15) * (0.5 + 0.5 * Math.max(0, 1 - lv / 12)) * P.schnee * (0.7 + 0.5 * vnoise(x * 0.5, d * 0.5, 123)); c = [mix(c[0], 186, s0), mix(c[1], 192, s0), mix(c[2], 196, s0)]; } // Schneereste, am dichtesten im Schatten der Raine
        }
      } else if (h < 0.035) { const q = sstep(0, 0.035, h); c = [mix(P.wet[0] * 0.86, P.wet[0], q), mix(P.wet[1] * 0.86, P.wet[1], q), mix(P.wet[2] * 0.88, P.wet[2], q)]; } // nasser Sand, zum Wasser hin dunkler
      else if (h < 0.1) { const sp = 1 + 0.08 * (hash3(Math.floor(x * 1.6), Math.floor(d * 1.6), 74) - 0.5); c = [P.sand[0] * sp, P.sand[1] * sp, P.sand[2] * sp];
        if (Math.abs(h - 0.05 - 0.012 * vnoise(x * 0.07, d * 0.07, 75)) < 0.003 && vnoise(x * 0.12, d * 0.12, 76) > 0.62) c = [c[0] * 0.86, c[1] * 0.84, c[2] * 0.8]; // Spülsaum aus Treibgut, nur stellenweise
        const bu = sstep(0.075, 0.1, h + 0.02 * (vnoise(x * 0.1, d * 0.1, 77) - 0.5)); if (bu > 0) c = [mix(c[0], P.veg2[0], bu * 0.7), mix(c[1], P.veg2[1], bu * 0.7), mix(c[2], P.veg2[2], bu * 0.7)]; } // Buschrand
      else { const v = sstep(0.32, 0.68, n * 0.75 + n2 * 0.25); c = [mix(P.veg[0], P.veg2[0], v), mix(P.veg[1], P.veg2[1], v), mix(P.veg[2], P.veg2[2], v)];
        const cl = L.islands && clearAt(L, x, d); if (cl > 0) { const e = 0.35 + 0.4 * vnoise(x * 0.05, d * 0.05, 93); for (let q = 0; q < 3; q++) c[q] = mix(c[q], mix(P.veg[q] * 1.08, P.sand[q] * 0.78, e), cl); } } // gerodet: Gras mit Erdflecken
      const ash = L.volc ? ashAt(L, x, d) : 0;
      if (ash > 0) { const A0 = P.ash || [112, 108, 100], A1 = P.ash2 || [72, 68, 64];
        if (ash >= 2) { const sf = sstep(0.62, 0.8, vnoise(x * 0.09, d * 0.09, 91)); c = [mix(A1[0] * 0.7, 104, sf * 0.3), mix(A1[1] * 0.7, 96, sf * 0.3), mix(A1[2] * 0.7, 64, sf * 0.3)]; } // Krater: dunkel, Schwefel stellenweise
        else { const gu = vnoise(ASHC.a * 22, ASHC.q * 2.2, 92), rl = 0.62 + 0.5 * gu - 0.25 * sstep(0.72, 0.9, gu), q = sstep(0.05, 0.6, ash), t = clamp(1 - rl, 0, 1); c = [mix(c[0], mix(A0[0], A1[0], t), q), mix(c[1], mix(A0[1], A1[1], t), q), mix(c[2], mix(A0[2], A1[2], t), q)]; } } // Aschehänge mit Erosionsrinnen vom Gipfel abwärts
      const rock = ash > 0.5 ? 1 : L.type === 'land' ? 0 : L.type === 'storm' ? sstep(0.01, 0.03, slope) + 0.9 * sstep(0.5, 0.7, vnoise(x * 0.035, d * 0.035, 18)) * sstep(0.2, 0.5, h)
        : sstep(0.012, 0.03, slope) * (L.type === 'reef' ? 0.4 : 1) + (L.type === 'reef' ? 0.2 * sstep(0.9, 1, h) : 0.75 * sstep(0.85, 1.25, h)) * (0.5 + 0.7 * vnoise(x * 0.07, d * 0.07, 16)); // Gipfel nur stellenweise kahl
      if (h >= 0.09 && rock > 0 && ash <= 0) { const cr = 0.78 + 0.4 * vnoise(x * 0.16, d * 0.16, 17); c = [c[0], c[1], c[2]]; for (let q = 0; q < 3; q++) c[q] = mix(c[q], P.rock[q] * cr, Math.min(1, rock)); }
      r = c[0]; g = c[1]; b = c[2];
      const s = 26, nx = -gx * s, ny = -gy * s, nl = Math.hypot(nx, ny, 1), sh = 0.62 + 0.55 * Math.max(0, (nx * LX + ny * LY + LZ) / nl);
      const gr = 0.9 + 0.16 * n2 + 0.06 * fine; r *= sh * gr; g *= sh * gr; b *= sh * gr;
      // Bäume: Kronen als Kuppeln, die höchste Krone gewinnt; Dschungel dicht mit großen, überlappenden Kronen und einzelnen Überständern
      if (h > (P.canopy ? 0.01 : L.type === 'land' ? 0.08 : 0.12) && rock < 0.5) {
        const jg = !!P.canopy, cs = jg ? 9 : 8, ci = Math.floor(x / cs), cj = Math.floor(d / cs); let best = -1, tc = null, shd = 0;
        for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) {
          const qi = ci + u, qj = cj + v, ck = qi * 7919 + qj; let T = TOK.get(ck);
          if (T === undefined) { // Baum dieser Zelle einmal je Streifen auswürfeln (Dichte, Lage, Größe, steht er an Land?)
            const dn = L.type === 'land' ? 0.9 * sstep(0.6, 0.68, vnoise(qi * cs * 0.006 + 3, qj * cs * 0.006, 23) + waldAt(L, (qi + 0.5) * cs, (qj + 0.5) * cs)) + 0.025 : 0.62 * sstep(0.3, 0.6, vnoise(qi * cs * 0.012, qj * cs * 0.012, 12)) + 0.02;
            const ch = L.ch && cherryAt(L, (qi + 0.5) * cs, (qj + 0.5) * cs); T = 0; if (hash3(qi, qj, 11) <= (ch ? 0.85 : dn)) { const hs = hash3(qi, qj, 15), em = jg && hs > 0.93, tx = (qi + 0.2 + 0.6 * hash3(qi, qj, 13)) * cs, td = (qj + 0.2 + 0.6 * hash3(qi, qj, 14)) * cs;
              if (terrainH(L, tx, td) >= (jg ? 0.07 : ch ? 0.05 : 0.14) && !(L.volc && ashAt(L, tx, td) > 0.35) && (ch || !(L.islands && clearAt(L, tx, td) > 0.5))) T = { hs, em, tx, td, ch, rad: ch ? 4 + 2 * hs : (jg ? 3.8 + 3 * hs : 2.6 + 2 * hs) * (em ? 1.5 : 1) }; }
            TOK.set(ck, T); }
          if (!T) continue; const { hs, em, tx, td, rad } = T;
          const dx = x - tx, dd = d - td, q = Math.hypot(dx, dd) / rad;
          if (Math.hypot(dx - 2.2 * (em ? 1.8 : 1), dd + 3 * (em ? 1.8 : 1)) / rad < 0.95) shd = 1;
          if (q >= 1) continue; // außerhalb jeder möglichen Kronenform: Form gar nicht erst berechnen
          const ang = Math.atan2(dd, dx), shape = P.palm ? 0.55 + 0.45 * Math.abs(Math.cos(ang * 2.5 + hs * 3)) : 0.86 + 0.14 * vnoise(ang * 1.6 + hs * 9, hs * 5, 78);
          if (q < shape) { const ht = Math.sqrt(1 - Math.min(1, (q / shape) ** 2)) * rad + (em ? 6 : hs * 2); if (ht > best) { best = ht; tc = { q: q / shape, dx: dx / rad, dd: dd / rad, hs, em, ch: T.ch }; } }
        }
        if (tc) { const lump = vnoise(x * 0.75 + tc.hs * 50, d * 0.75, 81), dome = Math.max(0, -tc.dx * 0.5 + tc.dd * 0.42 + 0.45 * Math.sqrt(Math.max(0, 1 - tc.q * tc.q))); // Krone aus Laubballen statt glatter Kugel
          const l = (0.6 + 0.42 * dome) * (0.8 + 0.34 * lump), tv = 0.88 + 0.24 * tc.hs, edge = 1 - 0.38 * sstep(0.68, 1, tc.q);
          const bl = tc.ch && !(tc.ch === 3 || tc.ch === 2 && tc.hs > 0.35), T0 = bl ? P.bl : tc.ch ? P.laub : P.tree, T1 = bl ? P.bl2 : tc.ch ? P.laub2 : P.tree2 || P.tree, m2 = hash3(Math.floor(tc.hs * 977), 3, 79); r = mix(T0[0], T1[0], m2) * l * tv * edge; g = mix(T0[1], T1[1], m2) * l * tv * edge; b = mix(T0[2], T1[2], m2) * l * tv * edge;
          const lf = 1 + 0.12 * (vnoise(x * 0.9, d * 0.9, 80) - 0.5); r *= lf; g *= lf; b *= lf; } // Laubstruktur
        else if (shd) { r *= 0.58; g *= 0.6; b *= 0.64; }
        else if (jg) { r *= 0.62; g *= 0.64; b *= 0.66; } // Boden unter dem Kronendach liegt im Schatten
      }
    }
    if (P.stufe && h > 0.16 && h < 0.75 && L.type !== 'land') { const f = (h * P.stufe + 0.5 * vnoise(x * 0.02, d * 0.02, 131)) % 1, tq = sstep(0.42, 0.56, vnoise(x * 0.013 + 4, d * 0.013, 132)); if (tq > 0) { const l = f < 0.2 ? 1 - 0.34 * tq : 1 + 0.1 * tq; r *= l; g *= l; b *= l; } } // Terrassen: dunkle Mauerkanten
    // Bauwerke: Straßen, Häuser, Stege, Mauern, Leuchtturm
    for (const S of rowS) {
      if (S.t === 'rail') { const dd = segDist(x, d, S.x1, S.d1, S.x2, S.d2); if (dd < 6.5) { a = 1; const along = Math.hypot(x - S.x1, d - S.d1), nb = 0.82 + 0.3 * hash3(Math.floor(x * 2), Math.floor(d * 2), 31);
          r = 92 * nb; g = 86 * nb; b = 78 * nb; if (dd < 5 && along % 3.6 < 1.4) { r = 66; g = 50; b = 38; } const rl = Math.hypot(S.x2 - S.x1, S.d2 - S.d1), u0 = ((x - S.x1) * (S.x2 - S.x1) + (d - S.d1) * (S.d2 - S.d1)) / rl; if (Math.abs(dd - 2.2) < 0.55 && u0 > 0 && u0 < rl) { r = 170; g = 174; b = 178; } if (dd > 5.6) { r *= 0.7; g *= 0.7; b *= 0.7; } } continue; }
      if (S.t === 'road') { const dd = segDist(x, d, S.x1, S.d1, S.x2, S.d2); if (dd < S.w / 2) { a = 1;
        if (L.dirt) { const l = (0.9 + 0.14 * vnoise(x * 0.4, d * 0.4, 95)) * (dd > S.w / 2 - 1.2 ? 0.82 : 1); r = 124 * l; g = 112 * l; b = 90 * l; continue; } // Erdstraße mit Spurrillen
        const e = dd > S.w / 2 - 1.2; r = e ? 150 : 92; g = e ? 145 : 88; b = e ? 135 : 84; const along = Math.hypot(x - S.x1, d - S.d1); if (dd < 0.6 && along % 14 < 7) { r = 235; g = 220; b = 160; } } continue; }
      if (S.t === 'crater') { const q = Math.hypot(x - S.x, d - S.d) / S.r * (1 + 0.16 * (vnoise(x * 0.3, d * 0.3, 96) - 0.5)); if (q < 1.9) { // Bombentrichter: dunkler Grund, heller Rand, Auswurf
          if (q < 0.72) { const l = 0.55 + 0.3 * q; r = 74 * l; g = 66 * l; b = 54 * l; a = 1; } else if (q < 1) { const l = 1.02 - 0.2 * (q - 0.72); r = 150 * l; g = 138 * l; b = 112 * l; a = 1; }
          else { const k2 = 0.5 * (1 - sstep(1, 1.9, q)) * (0.6 + 0.8 * vnoise(x * 0.5, d * 0.5, 97)); r = mix(r, 122, k2); g = mix(g, 112, k2); b = mix(b, 92, k2); } } continue; }
      if (S.t === 'klasse') { for (let i = 0; i < 26; i++) { const px = S.x + (i % 13) * 4.4 - 26 + 2 * hash3(i, 1, 102), pd = S.d + (i < 13 ? 0 : 6) + 2 * hash3(i, 2, 102), q = Math.hypot(x - px, d - pd); // Schulklasse am Ufer: Köpfe, Kittel, ein rotes Tuch
          if (q < 0.9) { r = 30; g = 28; b = 28; } else if (q < 1.7) { const w = i % 3; r = w ? 198 : 62; g = w ? 192 : 66; b = w ? 180 : 82; } else if (Math.hypot(x - px - 1.4, d - pd + 1.6) < 1.5) { r *= 0.7; g *= 0.7; b *= 0.7; } }
        if (Math.abs(x - S.x - 33) < 5 && Math.abs(d - S.d - 3 - Math.sin((x - S.x) * 0.7)) < 1.8) { r = 158; g = 46; b = 34; } continue; }
      if (S.t === 'wreck') { const c = Math.cos(S.a || 0), s = Math.sin(S.a || 0), lx = (x - S.x) * c + (d - S.d) * s, ld = -(x - S.x) * s + (d - S.d) * c, q = Math.hypot(lx, ld);
        if (q < 19) { const sc = (1 - sstep(8, 19, q)) * (0.55 + 0.5 * vnoise(x * 0.25, d * 0.25, 98)); r *= 1 - 0.6 * sc; g *= 1 - 0.6 * sc; b *= 1 - 0.58 * sc; // Brandfleck
          const body = Math.abs(lx) < 1.5 && Math.abs(ld) < 8.5, wing = Math.abs(ld - 2) < 2 && Math.abs(lx) < 11.5 * (1 - 0.25 * vnoise(lx * 0.4, 3, 99)), tail = Math.abs(ld + 7.5) < 1.2 && Math.abs(lx) < 4;
          if (body || wing || tail) { const l = 0.8 + 0.4 * vnoise(lx * 0.6, ld * 0.6, 100); r = 40 * l; g = 37 * l; b = 34 * l; a = 1; if (vnoise(lx * 0.9 + 5, ld * 0.9, 101) > 0.7) { r = 92; g = 88; b = 80; } } } // ausgebranntes Gerippe, Aluminium blank
        continue; }
      const [lx, ld, inside] = inRect(S, x, d);
      if (S.t === 'hof') { if (inside && h > -0.3) { a = 1; const l = 0.9 + 0.14 * vnoise(x * 0.25, d * 0.25, 133) - 0.1 * (vnoise(x * 0.05, d * 0.05, 134) > 0.6), e = Math.min(S.w / 2 - Math.abs(lx), S.h / 2 - Math.abs(ld)); r = 104 * l; g = 101 * l; b = 94 * l; if (e < 2) { r = 134; g = 130; b = 120; } } continue; } // Werftgelände: Beton mit Kaikante
      if (S.t === 'dock') { if (inside) { a = 1; const e = Math.min(S.w / 2 - Math.abs(lx), S.h / 2 - Math.abs(ld)), offen = lx < -S.w / 2 + 5; // Trockendock: Steinstufen, dunkler Boden, Kielpallen in der Mitte; links das Docktor
            if (offen) { r = 70; g = 74; b = 78; } else if (e < 5) { const l = 1.06 - 0.12 * Math.floor(e / 1.25); r = 136 * l; g = 131 * l; b = 120 * l; } else { const l = 0.92 + 0.16 * vnoise(x * 0.3, d * 0.3, 135); r = 56 * l; g = 57 * l; b = 56 * l; if (Math.abs(ld) < 1.4 && Math.floor((lx + 100) / 3) % 2) { r = 92; g = 80; b = 62; } if (ld > S.h / 2 - 11) { r *= 0.66; g *= 0.66; b *= 0.68; } } } continue; }
      if (S.t === 'kran') { const arm = Math.abs(lx) < 1.7 && ld > -12 && ld < 36, fuss = Math.max(Math.abs(lx), Math.abs(ld)) < 5.5; // Hammerkran: Ausleger mit Gitterwerk, davor der Schatten
        if (arm || fuss) { a = 1; const gt = arm && !fuss && Math.floor((ld + 40) / 2.4) % 2, l = gt ? 0.62 : 1; r = 74 * l; g = 72 * l; b = 68 * l; if (fuss && Math.max(Math.abs(lx), Math.abs(ld)) > 4.2) { r = 48; g = 47; b = 46; } }
        else { const q = inRect({ x: S.x + 7, d: S.d - 9, w: 1, h: 1, a: S.a }, x, d); if (Math.abs(q[0]) < 1.8 && q[1] > -12 && q[1] < 36) { r *= 0.62; g *= 0.62; b *= 0.66; } } continue; }
      if (S.t === 'house') {
        if (inside) { a = 1; const side = lx < 0 ? 1.12 : 0.78, c = S.c || [181, 85, 58]; r = c[0] * side; g = c[1] * side; b = c[2] * side; if (Math.abs(lx) < 0.5) { r *= 0.8; g *= 0.8; b *= 0.8; } }
        else if (Math.abs(lx - 2) < S.w / 2 && Math.abs(ld + 2.5) < S.h / 2 && a > 0.5) { r *= 0.6; g *= 0.6; b *= 0.64; }
      } else if (S.t === 'pier') { if (inside) { a = 1; const pl = Math.floor((ld + 100) / 2.2) % 2; r = pl ? 132 : 112; g = pl ? 96 : 80; b = pl ? 62 : 52; } else if (Math.abs(lx - 2) < S.w / 2 && Math.abs(ld + 2.5) < S.h / 2) { r *= 0.7; g *= 0.7; b *= 0.75; a = Math.max(a, 0.35); } }
      else if (S.t === 'bridge') { if (inside) { a = 1; const e = Math.abs(lx) > S.w / 2 - 2.2, dg = e && Math.floor((ld + 100) / 4) % 2 === 0; r = e ? (dg ? 58 : 82) : 72; g = e ? (dg ? 62 : 86) : 74; b = e ? (dg ? 66 : 90) : 76; }
        else { const q = inRect({ ...S, x: S.x + 3, d: S.d - 4 }, x, d); if (q[2]) { r *= 0.55; g *= 0.55; b *= 0.6; a = Math.max(a, 0.5); } } }
      else if (S.t === 'wall') { if (inside) { a = 1; const th = Math.min(S.w, S.h), along = S.w > S.h ? lx : ld, across = S.w > S.h ? ld : lx, cr = Math.floor((along + 100) / 3.2) % 2 && across > th / 2 - 1.8, l = (cr ? 1.25 : 1.02) * (across > 0 ? 1.08 : 0.9); r = 150 * l; g = 144 * l; b = 132 * l; } else { const q = inRect({ ...S, x: S.x - 2.2, d: S.d + 2.6 }, x, d); if (q[2] && a > 0.5) { r *= 0.55; g *= 0.55; b *= 0.6; } } }
      else if (S.t === 'strip') { // Flugfeld aus festgewalzter Asche und Korallenkies, Reifenspuren, gerodeter Rand
        if (inside) { a = 1; const tr = Math.abs(lx) < S.w * 0.18 ? 0.9 : 1, l = (0.92 + 0.12 * vnoise(lx * 0.3, ld * 0.05, 93)) * tr; r = 146 * l; g = 138 * l; b = 120 * l;
          if (vnoise(lx * 0.5 + 3, ld * 0.5, 94) > 0.72) { r *= 0.86; g *= 0.86; b *= 0.86; } } // Flicken über Bombentrichtern
        else if (Math.abs(lx) < S.w / 2 + 7 && Math.abs(ld) < S.h / 2 + 7) { r = mix(r, 108, 0.7); g = mix(g, 102, 0.7); b = mix(b, 86, 0.7); a = 1; } }
      else if (S.t === 'light') { const q = Math.hypot(x - S.x, d - S.d); if (q < 6) { a = 1; const band = Math.floor(q / 2) % 2; r = band ? 210 : 240; g = band ? 50 : 240; b = band ? 50 : 240; if (q < 2) { r = 255; g = 230; b = 140; } } }
    }
    out[o] = r; out[o + 1] = g; out[o + 2] = b; out[o + 3] = 255 * a;
  }
  return { data: out, w: W, h: Hh };
}

/* ---------- Wolkendecke für Level über den Wolken ---------- */
// C = { seed, cover, von = Beginn, loch = [von, bis] ohne Wolken }: Dichte 0..1 an (x, d); Streifen mit Lichtseite oben links, kühlen Schatten in den Tälern, weichen Rändern
const billow = (x, d, s) => 1 - Math.abs(2 * vnoise(x * 0.8 + d * 0.6, d * 0.8 - x * 0.6, s) - 1); // gedreht, damit kein Raster sichtbar wird
const cloudB = (C, x, d) => (C.von ? 0.6 * sstep(C.von - 900, C.von, d) - 0.6 : 0) - (C.loch ? 0.6 * sstep(C.loch[0] - 700, C.loch[0], d) * (1 - sstep(C.loch[1], C.loch[1] + 900, d)) : 0) + 0.62 * vnoise(x * 0.003 + C.seed, d * 0.003, 41) + 0.38 * vnoise(x * 0.0075, d * 0.0075, 42); // große, runde Formen
// Blumenkohl: runde Kuppen in einem verschobenen Raster, weich ineinander verschmolzen
function kuppen(x, d, z, s) {
  const u = x / z, v = d / z, i0 = Math.floor(u), j0 = Math.floor(v); let m = 0;
  for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) {
    const h = hash3(i, j, s), dx = u - i - 0.15 - 0.7 * h, dy = v - j - 0.15 - 0.7 * hash3(i, j, s + 1), r = 0.55 + 0.45 * hash3(i, j, s + 2), q = 1 - (dx * dx + dy * dy) / (r * r);
    if (q > 0) { const w = q * q * (0.5 + 0.5 * h); m += w * w * w; }
  }
  return Math.cbrt(m);
}
function cloudN(C, x, d) { return cloudB(C, x, d) + 0.1 * (billow(x * 0.02, d * 0.02, 43) - 0.5) + 0.04 * (vnoise(x * 0.06, d * 0.06, 45) - 0.5); }
function cloudD(C, x, d) { const t = 1 - (C.cover ?? 0.55); return sstep(t - 0.025, t + 0.09, cloudN(C, x, d)); }
function clouds(C, d1, w, hgt, k) {
  const W = Math.round(w * k), Hh = Math.round(hgt * k), out = new Uint8ClampedArray(W * Hh * 4), G = new Float32Array((W + 2) * (Hh + 2)), B = new Float32Array((W + 2) * (Hh + 2)), t = 1 - (C.cover ?? 0.55);
  for (let j = 0; j < Hh + 2; j++) for (let i = 0; i < W + 2; i++) { const x = (i - 1) / k, d = d1 - (j - 1) / k, q = j * (W + 2) + i; const wx = x + 12 * (vnoise(x * 0.02, d * 0.02, 46) - 0.5), wd = d + 12 * (vnoise(x * 0.02, d * 0.02, 47) - 0.5); B[q] = cloudB(C, x, d) + 0.085 * kuppen(wx, wd, 150, 61) + 0.026 * kuppen(wx, wd, 58, 64) + 0.006 * vnoise(x * 0.09 + d * 0.05, d * 0.09 - x * 0.05, 48); G[q] = cloudN(C, x, d); }
  const top = C.top || [224, 224, 222], low = C.low || [70, 80, 96];
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
    const gi = (j + 1) * (W + 2) + (i + 1), n = G[gi], dn = sstep(t - 0.025, t + 0.09, n), o = (j * W + i) * 4; if (dn <= 0) continue;
    const gx = (B[gi + 1] - B[gi - 1]) * k * 150, gy = (B[gi - (W + 2)] - B[gi + (W + 2)]) * k * 150, nl = Math.hypot(gx, gy, 1);
    const li = clamp(0.3 + 0.7 * ((gx * 0.52 - gy * 0.42) / nl) + 0.42 * sstep(t + 0.03, t + 0.32, B[gi]) - 0.3 * (1 - sstep(t - 0.01, t + 0.06, n)), 0, 1.1) * (0.95 + 0.08 * vnoise(i / k * 0.08, (d1 - j / k) * 0.08, 44));
    out[o] = mix(low[0], top[0], li); out[o + 1] = mix(low[1], top[1], li); out[o + 2] = mix(low[2], top[2], li); out[o + 3] = 255 * Math.pow(dn, 0.8);
  }
  return { data: out, w: W, h: Hh };
}

/* ---------- Licht und Umgebung ---------- */
const LD = norm3([-0.52, 0.42, 0.75]);            // Richtung zur Sonne (oben links)
const LU = norm3(cross([0, 0, 1], LD)), LVv = cross(LD, LU);
const LOOK = { sun: 2.1, metEnv: 1.0, metDif: 0.34, sheen: 0, horizon: 1.35, zenith: [0.25, 0.41, 0.72], sea: [0.02, 0.11, 0.17] };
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
function setLook(l) { Object.assign(LOOK, l || {}); const k = LOOK.sun; SUN[0] = k; SUN[1] = k * 0.956; SUN[2] = k * 0.868; }
function render(mdl, o) {
  setLook(o.look);
  o = { ...o }; const yaw = o.yaw || 0, cY = Math.cos(yaw), sY = Math.sin(yaw);
  if (o.fitPx) { o.scale = o.fitPx * 0.95 / (2 * mdl.ext); o.w = o.h = Math.round(o.fitPx); }
  else if (o.auto) { // Bildgröße aus den Abmessungen des gedrehten Modells
    let mx = 0, my = 0; const cr0 = Math.cos(o.roll || 0), sr0 = Math.sin(o.roll || 0);
    for (let i = 0; i < mdl.P.length; i += 3) { const x = mdl.P[i] * cY - mdl.P[i + 1] * sY, y = mdl.P[i] * sY + mdl.P[i + 1] * cY; mx = Math.max(mx, Math.abs(x * cr0 + mdl.P[i + 2] * sr0)); my = Math.max(my, Math.abs(y)); }
    o.w = Math.ceil(2 * mx * o.scale) + 6; o.h = Math.ceil(2 * my * o.scale) + 6; o.cx = o.w / 2; o.cy = o.h / 2;
  }
  const paintFn = mdl.mats ? matLivery : livery;
  const ss = o.ss || 3, w = o.w, h = o.h, W = w * ss, H = h * ss, sc = o.scale * ss;
  const cx = (o.cx ?? w / 2) * ss, cy = (o.cy ?? h / 2) * ss, roll = o.roll || 0, cr = Math.cos(roll), sr = Math.sin(roll);
  const { P, N, A, T, TP } = mdl, nV = P.length / 3;
  const X = new Float32Array(nV), Y = new Float32Array(nV), Z = new Float32Array(nV), RX = new Float32Array(nV), NX = new Float32Array(nV), NY = new Float32Array(nV), NZ = new Float32Array(nV);
  const SU = new Float32Array(nV), SV = new Float32Array(nV), SD = new Float32Array(nV);
  const smR = o.shadowRes || 512, smE = mdl.radius, smS = smR / (2 * smE);
  for (let i = 0; i < nV; i++) {
    const x0 = P[3 * i], y0 = P[3 * i + 1], x = x0 * cY - y0 * sY, y = x0 * sY + y0 * cY, z = P[3 * i + 2], xr = x * cr + z * sr, zr = -x * sr + z * cr;
    RX[i] = xr; X[i] = cx + xr * sc; Y[i] = cy - y * sc; Z[i] = zr;
    const nx0 = N[3 * i], ny0 = N[3 * i + 1], nx = nx0 * cY - ny0 * sY, nz = N[3 * i + 2]; NY[i] = nx0 * sY + ny0 * cY; NX[i] = nx * cr + nz * sr; NZ[i] = -nx * sr + nz * cr;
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
    let nx = w0 * NX[i0] + w1 * NX[i1] + w2 * NX[i2], ny = w0 * NY[i0] + w1 * NY[i1] + w2 * NY[i2], nz = w0 * NZ[i0] + w1 * NZ[i1] + w2 * NZ[i2];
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
        paintFn(mdl, at.part, at.pa, at.pb, at.x, at.y, at.z);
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
        if (frame) { metal(C('#b7c2ce'), 60, 0.9); mulC(0.85); light(ag, 1, sh, tmp); r = tmp[0]; g = tmp[1]; b = tmp[2]; }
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
  const tf = p => { const x = p[0] * cY - p[1] * sY, y = p[0] * sY + p[1] * cY, xr = x * cr + p[2] * sr; return [(cx / ss) + xr * o.scale, (cy / ss) - y * o.scale]; };
  const conv = v => Array.isArray(v) ? (typeof v[0] === 'number' ? tf(v) : v.map(conv)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, q]) => [k, k === 'R' || k === 'r' ? q * o.scale : conv(q)])) : v;
  const anchors = { ...conv(mdl.anchors || {}), scale: o.scale, roll, w, h };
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

const api = { build, buildHornet: () => build('hornet'), SPECS, MODELS, render, terrain, terrainH, glut, stadtB, clouds, cloudD, vnoise, LOOK, PARTS: { FUSE, WTOP, GLASS } };
root.Plane3D = api;
}
plane3dModule(globalThis);

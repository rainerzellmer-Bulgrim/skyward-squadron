/* ===== WAFFEN: Vulkan, Windklinge, Schwarmraketen, Ionenstrahl, Kettenblitz ===== */
// Werte stehen in WP (02-data.js); hier steckt nur das Verhalten je Waffenart (kind).
let beam = null, bolts = [];
const wLv = () => { const w = WP[P.w]; return w.lv[Math.min(w.lv.length, 1 + up('main')) - 1]; };
function rollD(d) { const c = R() < critP(); return [d * dmgM() * (c ? critM() : 1), c]; }
const pierceN = () => Math.min(6, 1 + (up('pierce') / 6 | 0)), bladeR = () => Math.min(22, 10 + .3 * up('bsize'));
const blastR = () => Math.min(90, 34 + 1.2 * up('blast')), focusMax = () => Math.min(1.5, .5 + .02 * up('focus'));
const beamW = L => L.w + Math.min(10, .25 * up('width')), chainRange = () => 330 + Math.min(120, up('chainr'));

/* Schüsse im Takt von WP.rate */
function fireW(p) {
  const w = WP[p.w], L = wLv();
  if (w.kind === 'pattern') for (const [dx, dy, vx, vy, d, k] of L) { const [dd, c] = rollD(d); sh(p.x + dx, p.y + dy, vx, vy, dd, k, c); }
  else if (w.kind === 'blade') {
    const pn = pierceN(), r = bladeR();
    for (let i = 0; i < L.n; i++) { const a = (i - (L.n - 1) / 2) * L.sp, [d, c] = rollD(L.d); pb.push({ x: p.x + Math.sin(a) * 10, y: p.y - 22, vx: Math.sin(a) * 720, vy: -Math.cos(a) * 720, d, k: 5, c, p: pn, r, hit: [] }); }
  } else if (w.kind === 'swarm') { const [d, c] = rollD(1.2); sh(p.x, p.y - 30, 0, -950, d, 0, c); }
}
/* Waffen mit eigenem Takt: Raketensalven, Dauerstrahl, Blitze (jedes Bild, solange gespielt wird) */
function weaponTick(dt) {
  const w = WP[P.w], L = wLv(), rm = (1 + Math.min(1, .01 * up('rate'))) * od();
  if (w.kind !== 'beam') beam = null;
  if (w.kind === 'swarm') {
    P.sal = (P.sal ?? .4) - dt;
    if (P.sal <= 0) {
      P.sal = w.salvo / ((1 + Math.min(1, .015 * up('reload'))) * rm);
      for (let i = 0; i < L.m; i++) { const s = i % 2 ? 1 : -1, j = i >> 1, [d, c] = rollD(L.d); pb.push({ x: P.x + s * (12 + j * 5), y: P.y - 4, vx: s * (110 + j * 55), vy: -190 + j * 25, d, k: 2, c, bl: blastR() }); }
      tone(180, .14, 'sawtooth', .03, 80);
    }
  } else if (w.kind === 'beam') beamTick(dt, L, rm);
  else if (w.kind === 'chain') { P.zc = (P.zc ?? 0) - dt; if (P.zc <= 0) { P.zc = w.rate / rm; zap(L); } }
}
function beamTick(dt, L, rm) {
  const wd = beamW(L), y0 = P.y - 30, lanes = L.side ? [[0, 1, wd], [-20, .35, wd * .45], [20, .35, wd * .45]] : [[0, 1, wd]];
  if (!beam) beam = { t: null, f: 0, tick: 0, lanes: [] };
  beam.lanes = lanes.map(([dx, k, w]) => { // jeder Strahl endet am nächsten Gegner darüber
    const x = P.x + dx; let t = null, ty = -1e9;
    for (const e of en) if (!e.dead && !e.armored && e.y < y0 && e.y > -40 && e.y > ty && Math.abs(e.x - x) < e.d.r * .8 + w / 2) { ty = e.y; t = e; }
    return { x, w, k, t, y1: t ? t.y + t.d.r * .4 : -20 };
  });
  const main = beam.lanes[0];
  if (main.t && main.t === beam.t) beam.f = Math.min(1, beam.f + dt / 1.2); else { beam.f = 0; beam.t = main.t; } // Fokus heizt auf
  const cm = 1 + critP() * (critM() - 1), base = L.dps * rm * dmgM() * cm * dt;
  for (const ln of beam.lanes) if (ln.t) ln.t.bacc = (ln.t.bacc || 0) + base * ln.k * (ln === main ? 1 + focusMax() * beam.f : 1);
  if ((beam.tick -= dt) <= 0) {
    beam.tick = .09;
    for (const ln of beam.lanes) if (ln.t && ln.t.bacc) { const d = ln.t.bacc; ln.t.bacc = 0; hurt(ln.t, d); for (let i = 0; i < 3; i++) fx.push({ x: ln.x + rr(-ln.w, ln.w) * .5, y: ln.y1, vx: rr(-140, 140), vy: rr(-40, 120), life: .3, m: .3, r: 2, k: 2 }); }
  }
}
/* verzweigter Blitz von a nach b (Mittelpunkt-Verschiebung) */
function mkBolt(x0, y0, x1, y1, w = 1) {
  let pts = [[x0, y0], [x1, y1]];
  const len = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
  for (let it = 0, amp = len * .16; it < 4; it++, amp *= .5) {
    const q = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], o = rr(-amp, amp); q.push([(a[0] + b[0]) / 2 + nx * o, (a[1] + b[1]) / 2 + ny * o], b); }
    pts = q;
  }
  const br = [];
  for (let i = 0; i < 2; i++) if (R() < .7) { const p = pts[2 + (R() * (pts.length - 4) | 0)], an = Math.atan2(y1 - y0, x1 - x0) + rr(-1, 1), l = len * rr(.15, .3); br.push([p, [p[0] + Math.cos(an) * l * .5 + rr(-6, 6), p[1] + Math.sin(an) * l * .5 + rr(-6, 6)], [p[0] + Math.cos(an) * l, p[1] + Math.sin(an) * l]]); }
  return { pts, br, life: .13, m: .13, w };
}
function zap(L) {
  const nx = P.x, ny = P.y - 32, R0 = chainRange();
  const c = en.filter(e => !e.dead && !e.armored && e.y > -20 && e.y < P.y + 10 && (e.x - nx) ** 2 + (e.y - ny) ** 2 < R0 * R0)
    .sort((a, b) => ((a.x - nx) ** 2 + (a.y - ny) ** 2) - ((b.x - nx) ** 2 + (b.y - ny) ** 2)).slice(0, L.t);
  if (!c.length) { // kein Ziel: die Spulen an den Flügelspitzen knistern
    for (const s of [-1, 1]) if (R() < .6) bolts.push(mkBolt(P.x + s * 30, P.y + 2, P.x + s * rr(20, 46), P.y - rr(30, 70), .55));
    return;
  }
  for (const e of c) { const [d, cr] = rollD(L.d); bolts.push(mkBolt(nx, ny, e.x, e.y, 1)); hurt(e, d); if (cr) tx.push({ x: e.x, y: e.y - 14, s: 'CRIT!', c: '#ffd34d', life: .6 }); chain(e, d); }
  tone(900, .06, 'square', .02, 260);
}
function weaponsUpdate(dt) { for (let i = bolts.length; i--;) if ((bolts[i].life -= dt) <= 0) bolts.splice(i, 1); }

/* ---------- Grafik ---------- */
S.b5 = spr(44, 30, x => { // Sichelklinge
  x.translate(22, 18); const q = x.createLinearGradient(0, -14, 0, 8);
  q.addColorStop(0, '#ffffff'); q.addColorStop(.45, '#bff6ff'); q.addColorStop(1, 'rgba(60,200,255,0)');
  x.shadowColor = 'rgba(120,230,255,1)'; x.shadowBlur = 6; x.fillStyle = q;
  x.beginPath(); x.arc(0, 10, 17, Math.PI * 1.13, Math.PI * 1.87); x.arc(0, 17, 15, Math.PI * 1.83, Math.PI * 1.17, true); x.closePath(); x.fill();
});
function drawWeapons() {
  g.globalCompositeOperation = 'lighter';
  if (beam && st === 'play' && P.dead <= 0) for (const ln of beam.lanes) {
    const y0 = P.y - 30, h = y0 - ln.y1; if (h <= 0) continue;
    const w = ln.w * (1 + .1 * Math.sin(lt * 45 + ln.x)), lay = [[2.8, 'rgba(122,92,255,', .34], [1.25, 'rgba(127,232,255,', .85], [.38, 'rgba(255,255,255,', 1]];
    for (const [k, c, a] of lay) { const ww = w * k, q = g.createLinearGradient(ln.x - ww / 2, 0, ln.x + ww / 2, 0); q.addColorStop(0, c + '0)'); q.addColorStop(.5, c + a + ')'); q.addColorStop(1, c + '0)'); g.fillStyle = q; g.fillRect(ln.x - ww / 2, ln.y1, ww, h); }
    for (let i = 0; i < 6; i++) { const yy = y0 - ((lt * 620 + i * h / 6) % h); g.globalAlpha = .55; g.drawImage(LT3.c, ln.x - w * .7, yy - w * 1.1, w * 1.4, w * 2.2); }
    g.globalAlpha = 1; g.drawImage(LT3.c, ln.x - w * 1.4, y0 - w * 1.2, w * 2.8, w * 2.4);
    if (ln.t) { const r = w * (2.2 + .8 * R()); g.drawImage(LT3.c, ln.x - r, ln.y1 - r, 2 * r, 2 * r); g.drawImage(LT3.w, ln.x - r * .4, ln.y1 - r * .4, r * .8, r * .8); }
  }
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const b of bolts) {
    g.globalAlpha = Math.min(1, b.life / b.m * 1.6);
    for (const [lw, c] of [[7, 'rgba(80,150,255,.35)'], [3, 'rgba(170,225,255,.9)'], [1.3, '#fff']]) {
      g.strokeStyle = c; g.lineWidth = lw * b.w;
      for (const path of [b.pts, ...b.br]) { g.beginPath(); g.moveTo(path[0][0], path[0][1]); for (let i = 1; i < path.length; i++) g.lineTo(path[i][0], path[i][1]); g.stroke(); }
    }
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

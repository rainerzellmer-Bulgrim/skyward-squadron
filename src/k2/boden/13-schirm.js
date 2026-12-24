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
function schluss(wie) { for (const k of ['b_wind', 'b_front']) lpOff(k, 1); const a = A; a.pause = a.ende = 0; a.fertig(a.S, wie); }
const vonVorn = () => { const S = neuerEinsatz(A.D, Math.random() * 1e9 | 0); A.stand = sichere(S); zurueckZu(A.stand); };

/* ----- Ablauf eines Bildes ----- */
function zeig(dt) {
  const S = A.S; A.ms = misch(A.ms, dt * 1000, .04); A.n++; sparen(); const jetzt = performance.now(); if (A.n > 12 && jetzt - A.jetzt > 1200 && !A.szeneAn && !S.aus) { A.pause = 1; A.finger = {}; } A.jetzt = jetzt; // Das Handy war weg: anhalten
  dt = Math.min(dt, 1 / 20); A.uhr = (A.uhr || 0) + dt; lp('b_wind', 'wind', { v: .55 + .2 * Math.sin(A.uhr * .23), lp: 420, r: .7 }); lp('b_front', 'grollen', { v: .55 + .3 * Math.sin(A.uhr * .11), lp: 700 });
  if (!A.pause && !A.szeneAn && !A.ende) {
    const E = eingabe(), lupe = S.held.zielt && S.held.puls > 0 && S.leute.some(m => m.ki && m.sicht > .3 && !m.tot && !m.fort) ? .5 : 1; A.lupe = misch(A.lupe ?? 1, lupe, Math.min(1, dt * 9)); let d = dt * A.lupe;
    for (let i = 0, n = Math.max(1, Math.ceil(d / .02)); i < n; i++) { tick(S, E, d / n); for (const k of KANTEN) E[k] = 0; }
    A.blende = Math.max(0, A.blende - dt * 1.4); fxAus(S); while (S.tipps.length) { const t = S.tipps.shift(); A.tipp = A.D.tipps[t]?.[A.touch ? 0 : 1] ?? t; A.tippT = 5 + A.tipp.length * .03; }
    if (S.punkt && !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf') && !S.bomben.some(b => b.art === 'mills')) { S.punkt = 0; A.stand = sichere(S); }
    if (S.szene) { A.szeneAn = 1; const n = S.szene; A.finger = {}; A.szene(n, { ...S.w, ...(S.egon.fort && { nl_egonweg: 1 }) }, m => { Object.assign(S.w, m); S.szene = ''; A.szeneAn = 0; A.blende = .7; A.n = 0; }); return; }
    if (S.aus) { A.ende = .001; A.finger = {}; }
  } else if (A.ende) A.ende += dt;
  if (A.ende > 1.3 && S.aus !== 'gefangen') { return schluss(S.aus); }
  bild(S, A.pause ? 0 : dt * (A.lupe ?? 1)); anzeigen(S, dt); if (A.pause || A.ende > .9) tafel(S);
}
/* Zu langsam? Dann das Gelände gröber rechnen, aber nur, wenn es wirklich etwas bringt (manche Handys zeigen von sich aus nur 30 Bilder) */
function sparen() {
  const b = A.boden; if (A.n < 80 || A.n % 50 || b.fertig) return; if (b.vorher) { if (A.ms > b.vorher * .92) { b.masse /= .8; b.fertig = 1; return; } b.vorher = 0; } if (A.ms > 25 && b.masse > .62) { b.vorher = A.ms; b.masse *= .8; }
}
const KANTEN = ['runter', 'egon', 'feuer', 'verband', 'schuss', 'wurf'];
function eingabe() {
  const E = A.E, F = A.finger, k = typeof K === 'object' ? K : {}, t = (...c) => c.some(q => k[q]); let x = (t('KeyD', 'ArrowRight') ? 1 : 0) - (t('KeyA', 'ArrowLeft') ? 1 : 0), y = (t('KeyS', 'ArrowDown') ? 1 : 0) - (t('KeyW', 'ArrowUp') ? 1 : 0);
  if (x || y) { const l = Math.hypot(x, y), v = t('ShiftLeft', 'ShiftRight') ? 1 : .8; E.sx = x / l * v; E.sy = y / l * v; } else if (F.geh) { const dx = F.geh.x - F.geh.x0, dy = F.geh.y - F.geh.y0, l = Math.hypot(dx, dy), v = klemm((l - 6) / 44, 0, 1); if (l > 62) { F.geh.x0 = F.geh.x - dx / l * 62; F.geh.y0 = F.geh.y - dy / l * 62; } E.sx = l ? dx / l * v : 0; E.sy = l ? dy / l * v : 0; } else E.sx = E.sy = 0;
  const z = F.ziel; E.zielt = 0; if (z) { if (z.maus) { const [wx, wy] = welt(z.x, z.y); E.zielt = 1; E.za = Math.atan2(wy - A.S.held.y, wx - A.S.held.x); } else { const dx = z.x - z.x0, dy = z.y - z.y0; if (Math.hypot(dx, dy) > 16) { E.zielt = 1; E.za = Math.atan2(dy, dx); } } } return E;
}
const welt = (x, y) => [A.k.x + (x - 240) / A.zoom, A.k.y + (y - 400) / A.zoom], schirm = (x, y) => [(x - A.k.x) * A.zoom + 240, (y - A.k.y) * A.zoom + 400];

/* ----- Zeichnen ----- */
function bild(S, dt) {
  const h = S.held, K = S.karte, w = 480 / A.zoom, o = (400 + XT) / A.zoom, hh = VH() / A.zoom; let zx = h.x, zy = h.y - 62; if (h.zielt) { zx += Math.cos(h.a) * 74; zy += Math.sin(h.a) * 74 + 30; } A.zoom = misch(A.zoom, h.zielt ? ZOOM * .94 : h.lage === 'liegt' ? ZOOM * 1.05 : ZOOM, Math.min(1, dt * 3));
  A.k.x += (klemm(zx, w / 2, K.w - w / 2) - A.k.x) * Math.min(1, dt * 4.5); A.k.y += (klemm(zy, o - 30, K.h - (hh - o) + 90) - A.k.y) * Math.min(1, dt * 4.5); A.bebt = Math.max(0, A.bebt - dt * 2.2); const bx = Math.sin(A.uhr * 71) * A.bebt * 7, by = Math.cos(A.uhr * 83) * A.bebt * 7, x0 = A.k.x - w / 2 + bx, y0 = A.k.y - o + by;
  g.save(); g.translate(0, -XT); A.boden.zeig(g, S, x0, y0, w, hh, W, VH()); g.restore();
  g.save(); g.translate(240, 400); g.scale(A.zoom, A.zoom); g.translate(-A.k.x - bx, -A.k.y - by); const da_ = (x, y, r = 60) => x > x0 - r && x < x0 + w + r && y > y0 - r && y < y0 + hh + r;
  spuren(S); dinge(S); for (const q of S.laut) if (!q.eigen || q.r > 60) ring(S, q);
  for (const m of S.leute) if (m.tot && da_(m.x, m.y) && (m.ki || m === h)) figur(S, m); if (S.egon.da && !S.egon.fort) figur(S, S.egon); for (const m of S.leute) if (m.ki && da(m) && m.sicht > .02 && da_(m.x, m.y)) figur(S, m); if (!h.tot) figur(S, h);
  zielkegel(S); geschosse(S, dt); teilchen(S, dt); leuchten(S); g.restore(); koepfe(S); rufe(S);
}
function figur(S, m) {
  const l = klemm((m.tot ? m.licht = misch(m.licht ?? .2, hell(S, m.x, m.y, 8 + boden(S, m)), .1) : m.licht ?? .2) * 1.15 + .08, 0, 1); g.globalAlpha = m.ki && !m.tot ? m.sicht : 1; if (!m.tot) schatten(g, S, m);
  mensch(g, m, { wer: m.ki ? 'b' : m.id, l, t: S.t, tot: m.tot, waffe: m.ki ? m.waffe : m.id === 'held' ? m.zieht ? 0 : 'p08' : m.feuert ? 'mg14' : 0, zielt: m.ki ? m.zustand === 'kampf' : !!m.zielt, haende: m.zustand === 'haende', haelt: m.zieht, wurf: m.wurf ? S.t - m.wurf : 9 }); g.globalAlpha = 1;
  if (m === S.held && m.zieht) { const e = S.egon, a = Math.atan2(e.y - m.y, e.x - m.x); g.strokeStyle = '#0f0e0d'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(m.x + Math.cos(a) * 14, m.y + Math.sin(a) * 14); g.lineTo(e.x - Math.cos(a) * 8, e.y - Math.sin(a) * 8); g.stroke(); }
}
function spuren(S) { g.fillStyle = 'rgba(12,13,15,.4)'; for (const p of A.spuren) { g.save(); g.translate(p[0], p[1]); g.rotate(p[2]); g.fillRect(-2.6, -1.3, 5.2, 2.6); g.restore(); } }
function dinge(S) {
  S.D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; const d = Math.hypot(q.x - S.held.x, q.y - S.held.y); if (d > 230) return; const l = klemm(hell(S, q.x, q.y, 20) + .4, 0, 1), c = h => TON(h, l), P = .5 + .5 * Math.sin(S.t * 3); g.save(); g.translate(q.x, q.y); g.strokeStyle = `rgba(236,228,207,${.2 + P * .4})`; g.lineWidth = 1.2; g.setLineDash([3, 4]); g.beginPath(); g.arc(0, 0, 14 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); g.rotate(i * 1.3); const kasten = (a, b, w, h, f) => { g.fillStyle = '#0f0e0d'; g.fillRect(a - 1.2, b - 1.2, w + 2.4, h + 2.4); g.fillStyle = c(f); g.fillRect(a, b, w, h); };
    if (q.art === 'verband') { kasten(-6, -4, 12, 8, '#d9d0bb'); g.fillStyle = c('#8f2c1c'); g.fillRect(-1, -3, 2, 6); g.fillRect(-3, -1, 6, 2); } else if (q.art === 'schere') { kasten(-9, -1, 12, 2, '#6a6a66'); kasten(1, -4, 9, 2.4, '#8a5c3a'); kasten(1, 2, 9, 2.4, '#8a5c3a'); } else if (q.art === 'magazin') { kasten(-3, -7, 5, 13, '#77736a'); kasten(-3, 5, 7, 2, '#77736a'); } else if (q.art === 'granaten') { for (const o of [-4, 5]) { g.beginPath(); g.ellipse(o, 0, 4.6, 5.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(o, 0, 3.4, 4.6, 0, 0, 7); g.fillStyle = c('#5b5a4c'); g.fill(); } } else { kasten(-15, -1.4, 28, 2.8, '#4c4e4d'); kasten(-20, -2.2, 8, 4.4, '#6e4f33'); kasten(-4, 1, 6, 5, '#4a4c4a'); } g.restore(); });
  for (const b of S.bomben) if (b.art === 'mills') { const z = b.z - S.karte.z(b.x, b.y), s = 1 + z / 60; g.fillStyle = 'rgba(8,9,12,.4)'; g.beginPath(); g.ellipse(b.x + z * .5, b.y + z * .3, 4, 3, 0, 0, 7); g.fill(); g.save(); g.translate(b.x, b.y); g.rotate(b.dreh); g.scale(s, s); g.beginPath(); g.ellipse(0, 0, 4.6, 3.8, 0, 0, 7); g.fillStyle = '#0f0e0d'; g.fill(); g.beginPath(); g.ellipse(-.4, -.4, 3.2, 2.5, 0, 0, 7); g.fillStyle = '#77745f'; g.fill(); g.restore(); if (b.liegt || b.von !== 'held') { const r = 1 - b.t / b.lunte; g.strokeStyle = `rgba(190,74,48,${.55 + .4 * Math.sin(b.t * 18)})`; g.lineWidth = 2; g.beginPath(); g.arc(b.x, b.y, 12, -1.57, -1.57 + 6.283 * r); g.stroke(); g.lineWidth = 1; g.globalAlpha = .4; g.beginPath(); g.arc(b.x, b.y, REICH.mills * .9, 0, 7); g.stroke(); g.globalAlpha = 1; } } else { const u = b.t / b.lunte; g.strokeStyle = `rgba(16,15,14,${.15 + u * .5})`; g.lineWidth = 3; g.setLineDash([7, 6]); g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); g.setLineDash([]); g.strokeStyle = `rgba(200,90,60,${u * .6})`; g.lineWidth = 1.4; g.beginPath(); g.arc(b.x, b.y, 60 - u * 30, 0, 7); g.stroke(); }
}
/* Geräusche: fremde als Ringe am Ort, die eigenen als dünner Kreis, so weit sie reichen */
function ring(S, q) { const e = !q.eigen && S.leute.find(m => m.id === q.wer); if (e && e.sicht > .6) return; const u = q.t; g.strokeStyle = q.eigen ? `rgba(236,228,207,${.13 * (1 - u)})` : `rgba(222,206,164,${.75 * (1 - u)})`; g.lineWidth = q.eigen ? 1 : 1.8; g.beginPath(); g.arc(q.x, q.y, q.eigen ? q.r * Math.min(1, .3 + u * 2) : 5 + u * 26, 0, 7); g.stroke(); if (!q.eigen) { g.beginPath(); g.arc(q.x, q.y, 2 + u * 13, 0, 7); g.stroke(); } }
function zielkegel(S) {
  const h = S.held; if (h.tot) return; const E = A.E, F = A.finger;
  if (F.wurf?.an) { const { x, y } = F.wurf; g.strokeStyle = 'rgba(236,228,207,.8)'; g.lineWidth = 1.4; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(h.x, h.y); g.quadraticCurveTo((h.x + x) / 2, (h.y + y) / 2 - 40, x, y); g.stroke(); g.beginPath(); g.arc(x, y, REICH.mills * .72, 0, 7); g.stroke(); g.setLineDash([]); return; }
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
function leuchten(S) { for (const l of S.lichter) if (l.art === 'leucht' && l.k > .02) { const f = l.t < 1.15 ? .5 : 1, r = (24 + 10 * l.k) * f, q = g.createRadialGradient(l.x, l.y, 0, l.x, l.y, r * 2.2); q.addColorStop(0, `rgba(255,250,230,${.95 * Math.max(.5, l.k)})`); q.addColorStop(.16, `rgba(250,236,200,${.55 * f})`); q.addColorStop(1, 'rgba(250,236,200,0)'); g.fillStyle = q; g.beginPath(); g.arc(l.x, l.y, r * 2.2, 0, 7); g.fill(); if (f === 1) { g.strokeStyle = 'rgba(236,228,207,.35)'; g.lineWidth = .8; g.beginPath(); g.arc(l.x + 3, l.y - 24, 11, 3.3, 6.1); for (const x of [-8, 3, 14]) { g.moveTo(l.x + x, l.y - 26); g.lineTo(l.x, l.y - 4); } g.stroke(); } } }

/* ----- Zeichen über den Köpfen, Pfeile am Rand, Sprechblasen ----- */
function koepfe(S) {
  const h = S.held; for (const m of S.leute) { if (!m.ki || !da(m) || m.zustand === 'flieht' || m.zustand === 'haende') continue; const [x, y] = schirm(m.x, m.y), drauf = m.sicht > .35 && y > oben() + 60 && y < unten() - 90 && x > 6 && x < 474, k = m.zustand === 'kampf', q = m.zustand === 'horch' || m.zustand === 'such';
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
  const S = A.S, h = S.held, e = S.egon, y = unten() - 66, o = [], nah = abst(h, e) < NAH; if (S.aus) return o; o.push(['runter', h.liegt ? 'AUF' : 'HINLEGEN', h.liegt ? 'hoch' : 'runter', h.liegt]); if (e.da && !e.fort) o.push(['egon', h.zieht ? 'LOSLASSEN' : nah ? 'EGON ZIEHEN' : e.folgt ? 'BLEIB' : 'KOMM', 'egon', h.zieht || nah && !h.zieht && S.t < 60]);
  if (e.mg > 0 && !e.fort) o.push(['feuer', e.feuert ? 'FEUER AUS' : 'FEUERSCHUTZ', 'mg', e.feuert, e.mg]); if (h.verband > 0 && verbandFuer(S)) o.push(['verband', verbandFuer(S) === h ? 'VERBINDEN' : 'EGON VERB.', 'verband', 0, h.verband]); if (h.granaten > 0) o.push(['wurf', 'GRANATE', 'granate', A.finger.wurf, h.granaten]);
  const w = Math.min(112, (464 - (o.length - 1) * 6) / o.length); return o.map((q, i) => ({ k: q[0], t: q[1], b: q[2], an: q[3], n: q[4], x: 8 + i * (w + 6), y, w, h: 58 }));
}
function sinnbild(b, x, y, f) { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = f; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; const l = (...p) => { g.beginPath(); p.forEach(q => g.lineTo(...q)); g.stroke(); }, r = (a, b, c) => { g.beginPath(); g.arc(a, b, c, 0, 7); g.fill(); };
  if (b === 'runter') { r(13, 1, 3.6); l([-15, 6], [-4, 4], [8, 4], [16, 7]); l([-15, 6], [-8, 7]); } else if (b === 'hoch') { r(3, -9, 3.6); l([2, -5], [-1, 2], [4, 8]); l([-1, 2], [-6, 8]); l([2, -3], [8, 0]); } else if (b === 'egon') { r(-9, -5, 3.4); l([-9, -1], [-5, 4], [-1, 3]); l([-5, 4], [-8, 9]); r(5, 4, 3); l([8, 6], [17, 7]); } else if (b === 'mg') { l([-15, 1], [15, -3]); l([-15, 1], [-17, 5]); l([4, -1], [1, 8]); l([4, -1], [9, 7]); r(-3, -4, 3.4); } else if (b === 'verband') { g.fillRect(-11, -6, 22, 13); g.fillStyle = '#8f2c1c'; g.fillRect(-1.6, -4, 3.2, 9); g.fillRect(-4.6, -1.1, 9.2, 3.2); } else { g.beginPath(); g.ellipse(0, 2, 6, 7.4, 0, 0, 7); g.fill(); l([0, -5], [6, -8], [9, -3]); } g.restore(); }
function anzeigen(S, dt) {
  const h = S.held, e = S.egon, o = oben(); let q = g.createLinearGradient(0, o, 0, o + 96); q.addColorStop(0, 'rgba(10,11,13,.82)'); q.addColorStop(1, 'rgba(10,11,13,0)'); g.fillStyle = q; g.fillRect(0, -XT, W, o + 96 + XT);
  if (A.wund > 0) { A.wund -= dt * .9; q = g.createRadialGradient(240, 400, 200, 240, 400, 560); q.addColorStop(0, 'rgba(110,30,20,0)'); q.addColorStop(1, `rgba(110,30,20,${.75 * A.wund})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); } if (h.wunden) { q = g.createRadialGradient(240, 400, 260, 240, 400, 580); q.addColorStop(0, 'rgba(20,6,5,0)'); q.addColorStop(1, `rgba(40,10,8,${.17 * h.wunden + .05 * Math.sin(S.t * 5)})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH()); }
  /* Ziel und Weg */
  W2.schreib(S.ziel, 14, o + 25, 17, 'jost', BLASS, 'left', 800); const m = Math.max(0, Math.round((h.y - 120) / 18)); W2.schreib(m > 0 ? `noch ${m} Meter` : 'am Graben', 14, o + 45, 15, 'jost', '#b8a888');
  g.strokeStyle = BLASS; g.lineWidth = 3; g.beginPath(); g.moveTo(449, o + 15); g.lineTo(449, o + 33); g.moveTo(458, o + 15); g.lineTo(458, o + 33); g.stroke();
  /* Patronen, Wunden, Egon */
  let x = 14; const y = o + 60; for (let i = 0; i < 8; i++) { g.fillStyle = i < h.mag ? '#d9b878' : 'rgba(236,228,207,.22)'; g.fillRect(x, y + 3, 4, 10); if (i < h.mag) { g.fillStyle = '#9b6b46'; g.beginPath(); g.arc(x + 2, y + 3, 2, 3.14, 6.29); g.fill(); } x += 7; } W2.schreib(h.laedt > 0 ? 'lädt …' : h.vorrat ? `+ ${h.vorrat}` : h.mag ? '' : 'leer', x + 4, y + 13, 14.5, 'jost', h.mag || h.vorrat ? '#b8a888' : '#d9674a', 'left', 800);
  W2.schreib('Hannes', 142, y + 13, 14.5, 'jost', '#b8a888', 'left', 800); for (let i = 0; i < 4; i++) { g.fillStyle = i < 4 - h.wunden ? BLASS : '#a5361f'; g.beginPath(); g.arc(203 + i * 13, y + 8, 4, 0, 7); g.fill(); } if (e.da) { W2.schreib(e.fort ? 'Egon: weg' : 'Egon', 270, y + 13, 14.5, 'jost', e.fort ? '#d9674a' : '#b8a888', 'left', 800); if (!e.fort) { g.fillStyle = 'rgba(236,228,207,.22)'; g.fillRect(308, y + 4, 76, 8); g.fillStyle = e.blut < 40 ? '#c04a30' : e.blut < 62 ? '#b98d52' : BLASS; g.fillRect(308, y + 4, 76 * e.blut / 100, 8); if (e.verbunden) W2.schreib('verbunden', 392, y + 13, 13, 'jost', '#b8a888'); } }
  /* Hinweis */
  if (A.tippT > 0 && !A.pause && !A.ende) { A.tippT -= dt; g.globalAlpha = klemm(A.tippT * 2, 0, 1); W2.schrift(17.5, 'jost'); const z = W2.umbruch(A.tipp, 400), b = z.length * 23 + 16, Y = unten() - 88 - b; W2.rahmen(24, Y, 432, b, 'rgba(24,21,18,.86)'); z.forEach((t, i) => W2.schreib(t, 240, Y + 25 + i * 23, 17.5, 'jost', BLASS, 'center')); g.globalAlpha = 1; }
  /* Knöpfe */
  for (const b of knoepfe()) { g.globalAlpha = A.ende ? .3 : 1; W2.rahmen(b.x, b.y, b.w, b.h, b.an ? 'rgba(143,44,28,.92)' : 'rgba(24,21,18,.8)'); sinnbild(b.b, b.x + b.w / 2, b.y + 22, BLASS); W2.schreib(b.t, b.x + b.w / 2, b.y + 50, Math.min(13, b.w / b.t.length * 1.5), 'jost', BLASS, 'center', 800); if (b.n) W2.schreib(String(b.n), b.x + b.w - 7, b.y + 17, 14, 'jost', '#d9b878', 'right', 800); g.globalAlpha = 1; }
  /* Daumen */
  const F = A.finger; if (F.geh) { const { x0, y0, x, y } = F.geh, l = Math.hypot(x - x0, y - y0); g.strokeStyle = 'rgba(236,228,207,.3)'; g.lineWidth = 2; g.beginPath(); g.arc(x0, y0, 50, 0, 7); g.stroke(); g.beginPath(); g.arc(x0, y0, 42, 0, 7); g.globalAlpha = l > 42 ? .9 : .25; g.stroke(); g.globalAlpha = 1; g.fillStyle = 'rgba(236,228,207,.4)'; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); }
  if (F.ziel && !F.ziel.maus) { const { x0, y0, x, y } = F.ziel; g.strokeStyle = 'rgba(226,120,84,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(x0, y0, 16, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.fillStyle = 'rgba(226,120,84,.55)'; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); }
  if (A.blende > 0) { g.fillStyle = `rgba(12,12,13,${Math.min(1, A.blende)})`; g.fillRect(0, -XT, W, VH()); if (A.blende > .5 && S.t < 2) { g.globalAlpha = klemm(A.blende * 2 - 1, 0, 1); W2.schreib(A.D.ort, 240, 380, 32, 'jost', BLASS, 'center', 800); W2.schreib(A.D.wann, 240, 412, 19, 'jost', '#b8a888', 'center'); g.globalAlpha = 1; } }
  if (A.ende) { g.fillStyle = `rgba(12,12,13,${klemm(A.ende / 1.2, 0, S.aus === 'gefangen' ? .82 : 1)})`; g.fillRect(0, -XT, W, VH()); }
}
/* Tafel bei Pause und nach der Gefangennahme */
function tafelZeilen(S) { const o = []; if (S.aus) { o.push(['NOCH EINMAL AB HIER', () => zurueckZu(A.stand)], ['VON VORN', vonVorn], ['DABEI BLEIBT ES', () => schluss('gefangen')]); } else o.push(['WEITER', () => { A.pause = 0; }], ['AB HIER NOCH EINMAL', () => zurueckZu(A.stand)], ['VON VORN', vonVorn], ['AUFHÖREN', () => schluss('schluss')]); return o.map(([t, f], i) => ({ t, f, y: 380 + i * 64 })); }
function tafel(S) { if (!S.aus) { g.fillStyle = 'rgba(12,12,13,.72)'; g.fillRect(0, -XT, W, VH()); } W2.schreib(S.aus ? 'Gefangen' : 'Pause', 240, 300, 40, 'jost', BLASS, 'center', 800); W2.schreib(S.aus ? 'Vier Kugeln sind genug. Sie holen dich mit einer Trage.' : A.D.name, 240, 334, 18, 'jost', '#b8a888', 'center'); for (const q of tafelZeilen(S)) { W2.rahmen(90, q.y, 300, 52); W2.schreib(q.t, 240, q.y + 33, 18, 'jost', BLASS, 'center', 800); } }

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
  if (!A || A.szeneAn) return; A.touch = false; if (A.pause || A.ende > .9) { if (c === 'Enter') tafelZeilen(A.S)[0].f(); return; } const h = A.S.held; if (c === 'Space' || c === 'KeyC') A.E.runter = 1; else if (c === 'KeyE') A.E.egon = 1; else if (c === 'KeyF') A.E.feuer = 1; else if (c === 'KeyV') A.E.verband = 1; else if (c === 'KeyG' && h.granaten > 0) { const [x, y] = A.maus ? welt(...A.maus) : [h.x + Math.cos(h.a) * 140, h.y + Math.sin(h.a) * 140], d = Math.hypot(x - h.x, y - h.y) || 1, r = Math.min(230, d); A.E.wurf = { x: h.x + (x - h.x) / d * r, y: h.y + (y - h.y) / d * r }; }
}
/* Zurück-Taste: erst Pause, aus der Pause wieder hinein */
function zurueck() { if (!A || A.szeneAn) return false; if (A.ende) { if (A.S.aus === 'gefangen') schluss('gefangen'); return true; } A.pause = A.pause ? 0 : 1; A.finger = {}; return true; }

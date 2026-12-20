/* ===== 3D-SPRITES: Flugzeuge aus Plane3D, im Hintergrund per Web Worker gerendert ===== */
// F3[id] = Map(Neigung in Grad → {img, sh, an}). Solange ein Bild fehlt, zeichnet das Spiel das alte Sprite.
// Reihenfolge: zuerst alle Neigungen des gewählten Flugzeugs, dann das Hangarbild jedes Flugzeugs, dann der Rest.
const ROLLS3 = [0, -10, 10, -20, 20, -30, 30, -40, 40], F3 = {}, Q3 = [], PEND3 = new Set();
let W3 = null, M3 = {};
const can3 = typeof ImageData !== 'undefined';
function opt3(id, r) { const k = DPR, fit = Plane3D.SPECS[id].fit; return { w: Math.round(76 * k), h: Math.round(76 * k), scale: 5.95 * k * fit, ss: 3, roll: r * Math.PI / 180, shadowRes: 384 }; }
function done3(id, r, res) {
  PEND3.delete(id + ':' + r);
  const c = document.createElement('canvas'); c.width = res.w; c.height = res.h;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(res.data), res.w, res.h), 0, 0);
  (F3[id] || (F3[id] = new Map())).set(r, { img: c, sh: shade(c), an: res.anchors });
  if (r === 0) { S[id] = c; S[id + 's'] = shade(c); } // Menüs und Hangar zeigen das neue Bild
  pump3();
}
function queue3(id, r, front) {
  const key = id + ':' + r; if (!can3 || PEND3.has(key) || (F3[id] && F3[id].has(r))) return;
  const i = Q3.findIndex(q => q.id === id && q.r === r); if (i >= 0) { if (!front) return; Q3.splice(i, 1); }
  front ? Q3.unshift({ id, r }) : Q3.push({ id, r });
}
/* Bilder eines Flugzeugs vorziehen: all = alle Neigungen, sonst nur das Hangarbild */
function need3(id, all) {
  if (!can3) return; const f = F3[id];
  if (f && (all ? f.size === ROLLS3.length : f.has(0))) return;
  (all ? ROLLS3 : [0]).slice().reverse().forEach(r => queue3(id, r, true)); pump3();
}
function pump3() {
  if (!can3) return;
  if (!W3) {
    W3 = [];
    try {
      const src = `(${plane3dModule})(self);const M={};onmessage=e=>{const d=e.data,m=M[d.id]||(M[d.id]=Plane3D.build(d.id)),r=Plane3D.render(m,d.o);postMessage({id:d.id,roll:d.roll,w:r.w,h:r.h,data:r.data.buffer,anchors:r.anchors},[r.data.buffer])};`;
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      for (let i = 0; i < ((navigator.hardwareConcurrency || 2) >= 4 ? 2 : 1); i++) {
        const w = new Worker(url); w.job = null;
        w.onmessage = e => { w.job = null; done3(e.data.id, e.data.roll, e.data); };
        w.onerror = e => { e.preventDefault(); if (w.job) { PEND3.delete(w.job.id + ':' + w.job.r); Q3.unshift(w.job); } w.terminate(); W3 = W3.filter(x => x !== w); pump3(); };
        W3.push(w);
      }
    } catch (e) { W3 = []; }
  }
  if (W3.length) { for (const w of W3) if (!w.job && Q3.length) { const j = Q3.shift(); w.job = j; PEND3.add(j.id + ':' + j.r); w.postMessage({ id: j.id, roll: j.r, o: opt3(j.id, j.r) }); } return; }
  if (pump3.busy || !Q3.length) return; // Ersatzweg ohne Worker: ein Bild pro Durchgang im Hauptthread
  pump3.busy = true;
  setTimeout(() => {
    const j = Q3.shift(); pump3.busy = false; if (!j) return;
    const m = M3[j.id] || (M3[j.id] = Plane3D.build(j.id)), res = Plane3D.render(m, opt3(j.id, j.r));
    done3(j.id, j.r, { ...res, data: res.data.buffer });
  }, 0);
}
setTimeout(() => { // nach dem Laden aller Module
  if (!can3) return;
  need3(PL[sel].s, true); PL.forEach(p => need3(p.s, false)); PL.forEach(p => ROLLS3.forEach(r => queue3(p.s, r, false))); pump3();
}, 0);
function frame3(set, deg) {
  const keys = [...set.keys()].sort((a, b) => a - b); let a = keys[0], b = keys[keys.length - 1];
  for (const q of keys) { if (q <= deg) a = q; if (q >= deg) { b = q; break; } }
  if (deg <= keys[0]) a = b = keys[0]; if (deg >= keys[keys.length - 1]) a = b = keys[keys.length - 1];
  return [set.get(a), set.get(b), a === b ? 0 : (deg - a) / (b - a)];
}
const glow3 = rgb => glow(64, 0, `rgba(${rgb},1)`, .22, `rgba(${rgb},.6)`, 1, `rgba(${rgb},0)`);
const LT3 = { r: glow3('255,70,60'), g: glow3('70,255,130'), w: glow3('255,255,255'), f: glow3('255,160,50'), b: glow3('120,190,255'), c: glow3('140,230,255') };
function prop3(x, y, s, Rr, n, dir, t) {
  const h = Math.max(.7, .075 * s), hub = .4 * s;
  g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(24,26,31,.3)'; g.beginPath(); g.ellipse(0, 0, Rr, h * 1.4, 0, 0, TAU); g.fill();
  const th = t * TAU * 23.7 * dir;
  for (let i = 0; i < n; i++) {
    const a = th + i * TAU / n, l = Rr * Math.cos(a), sg = Math.sign(l); if (Math.abs(l) < hub) continue;
    g.fillStyle = Math.sin(a) > 0 ? 'rgba(18,20,24,.8)' : 'rgba(18,20,24,.5)'; g.fillRect(Math.min(hub * sg, l), -h * .8, Math.abs(l - hub * sg), h * 1.6);
    g.fillStyle = 'rgba(255,205,50,.95)'; g.fillRect(Math.min(l, l * .9), -h * .8, Math.abs(l * .1), h * 1.6);
  }
  g.restore();
}
/* Spielerflugzeug: zwei benachbarte Neigungsbilder überblendet, dazu Propeller, Düsen, Spulen, Lichter */
function drawPlayer3(set, deg, x, y, t) {
  const [A, B, f] = frame3(set, deg), L = 76, k = A.img.width / L, hw = A.img.width / 2;
  g.globalAlpha = .25; g.drawImage(A.sh, x - L / 2 + 16, y - L / 2 + 26, L, L); g.globalAlpha = 1;
  g.drawImage(A.img, x - L / 2, y - L / 2, L, L);
  if (B !== A && f > .02) { g.globalAlpha = f; g.drawImage(B.img, x - L / 2, y - L / 2, L, L); g.globalAlpha = 1; }
  const P2 = (p, q) => [x + (p[0] + (q[0] - p[0]) * f - hw) / k, y + (p[1] + (q[1] - p[1]) * f - hw) / k], s = A.an.scale / k;
  A.an.props.forEach((q, i) => { const p = P2(q.p, B.an.props[i].p); prop3(p[0], p[1], s, q.R / k, q.n, q.dir || 1, t); });
  g.globalCompositeOperation = 'lighter';
  A.an.exh.forEach((p0, i) => { const p = P2(p0, B.an.exh[i]), side = p0[0] < hw ? -1 : 1, q = R(), l = (.16 + .2 * q) * s, w = Math.max(1, .07 * s);
    g.globalAlpha = .3 + .45 * q; g.save(); g.translate(p[0], p[1]); g.rotate(-side * .55); g.drawImage(LT3.f, -w, -w * .3, 2 * w, l * 1.5); g.restore(); });
  A.an.jets.forEach((j, i) => { const p = P2(j.p, B.an.jets[i].p), r = j.r / k, q = .85 + .3 * R(); // Strahltriebwerk: blauweißer Schweif
    g.globalAlpha = .9; g.drawImage(LT3.b, p[0] - r * 1.6, p[1] - r * .6, r * 3.2, r * 7 * q); g.drawImage(LT3.w, p[0] - r * .8, p[1] - r * .4, r * 1.6, r * 3 * q); });
  A.an.coils.forEach((c0, i) => { const p = P2(c0, B.an.coils[i]), r = (2.4 + 1.6 * R()) * s / 6; g.globalAlpha = .55 + .4 * R(); g.drawImage(LT3.c, p[0] - r * 2, p[1] - r * 2, r * 4, r * 4); });
  const nr = 3.4, nl = P2(A.an.navL, B.an.navL), nR = P2(A.an.navR, B.an.navR), tl = P2(A.an.tail, B.an.tail);
  g.globalAlpha = .9; g.drawImage(LT3.r, nl[0] - nr, nl[1] - nr, 2 * nr, 2 * nr); g.drawImage(LT3.g, nR[0] - nr, nR[1] - nr, 2 * nr, 2 * nr);
  if (t % 1.4 < .07) { g.globalAlpha = 1; g.drawImage(LT3.w, tl[0] - 6, tl[1] - 6, 12, 12); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

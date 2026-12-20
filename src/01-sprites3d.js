/* ===== 3D-SPRITES: Flugzeuge aus Plane3D, im Hintergrund per Web Worker gerendert ===== */
// F3[sprite] = Map(Neigung in Grad → {img, sh, an}); solange leer, zeichnet das Spiel das alte Sprite
const ROLLS3 = [0, -10, 10, -20, 20, -30, 30, -40, 40], F3 = { hornet: new Map() };
(function () {
  if (typeof ImageData === 'undefined') return; // ohne Browser (Tests) nichts rendern
  const k = DPR, opt = r => ({ w: Math.round(76 * k), h: Math.round(76 * k), scale: 5.95 * k, ss: 3, roll: r * Math.PI / 180, shadowRes: 384 });
  const done = (r, res) => {
    const c = document.createElement('canvas'); c.width = res.w; c.height = res.h;
    c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(res.data), res.w, res.h), 0, 0);
    F3.hornet.set(r, { img: c, sh: shade(c), an: res.anchors });
    if (r === 0) { S.hornet = c; S.hornets = shade(c); } // Menüs und Hangar zeigen das neue Bild
  };
  const main = () => { // Ersatzweg ohne Worker: Bild für Bild zwischen den Spielbildern
    const m = Plane3D.buildHornet(), todo = ROLLS3.filter(r => !F3.hornet.has(r));
    const next = () => { const r = todo.shift(); if (r === undefined) return; const res = Plane3D.render(m, opt(r)); done(r, { ...res, data: res.data.buffer }); setTimeout(next, 0); };
    setTimeout(next, 0);
  };
  try {
    const src = `(${plane3dModule})(self);const m=Plane3D.buildHornet();onmessage=e=>{const r=Plane3D.render(m,e.data.o);postMessage({roll:e.data.roll,w:r.w,h:r.h,data:r.data.buffer,anchors:r.anchors},[r.data.buffer])};`;
    const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    w.onmessage = e => done(e.data.roll, e.data);
    w.onerror = e => { e.preventDefault(); w.terminate(); main(); };
    ROLLS3.forEach(r => w.postMessage({ roll: r, o: opt(r) }));
  } catch (e) { main(); }
})();
function frame3(set, deg) {
  const keys = [...set.keys()].sort((a, b) => a - b); let a = keys[0], b = keys[keys.length - 1];
  for (const q of keys) { if (q <= deg) a = q; if (q >= deg) { b = q; break; } }
  if (deg <= keys[0]) a = b = keys[0]; if (deg >= keys[keys.length - 1]) a = b = keys[keys.length - 1];
  return [set.get(a), set.get(b), a === b ? 0 : (deg - a) / (b - a)];
}
const LT3 = { r: glow(64, 0, 'rgba(255,70,60,1)', .22, 'rgba(255,70,60,.6)', 1, 'rgba(255,70,60,0)'), g: glow(64, 0, 'rgba(70,255,130,1)', .22, 'rgba(70,255,130,.6)', 1, 'rgba(70,255,130,0)'),
  w: glow(64, 0, '#fff', .22, 'rgba(255,255,255,.6)', 1, 'rgba(255,255,255,0)'), f: glow(64, 0, 'rgba(255,160,50,1)', .22, 'rgba(255,160,50,.6)', 1, 'rgba(255,160,50,0)') };
/* Spielerflugzeug: zwei benachbarte Neigungsbilder überblendet, dazu Propeller, Lichter, Auspuffflammen */
function drawPlayer3(set, deg, x, y, t) {
  const [A, B, f] = frame3(set, deg), L = 76, k = A.img.width / L, hw = A.img.width / 2;
  g.globalAlpha = .25; g.drawImage(A.sh, x - L / 2 + 16, y - L / 2 + 26, L, L); g.globalAlpha = 1;
  g.drawImage(A.img, x - L / 2, y - L / 2, L, L);
  if (B !== A && f > .02) { g.globalAlpha = f; g.drawImage(B.img, x - L / 2, y - L / 2, L, L); g.globalAlpha = 1; }
  const P2 = (p, q) => [x + (p[0] + (q[0] - p[0]) * f - hw) / k, y + (p[1] + (q[1] - p[1]) * f - hw) / k], s = A.an.scale / k;
  const pr = P2(A.an.prop, B.an.prop), Rr = 1.55 * s, h = Math.max(.7, .075 * s);
  g.save(); g.translate(pr[0], pr[1]);
  g.fillStyle = 'rgba(24,26,31,.3)'; g.beginPath(); g.ellipse(0, 0, Rr, h * 1.4, 0, 0, TAU); g.fill();
  const th = t * TAU * 23.7;
  for (let i = 0; i < 3; i++) {
    const a = th + i * TAU / 3, l = Rr * Math.cos(a); if (Math.abs(l) < .42 * s) continue;
    g.fillStyle = Math.sin(a) > 0 ? 'rgba(18,20,24,.8)' : 'rgba(18,20,24,.5)'; g.fillRect(Math.min(.42 * s * Math.sign(l), l), -h * .8, Math.abs(l - .42 * s * Math.sign(l)), h * 1.6);
    g.fillStyle = 'rgba(255,205,50,.95)'; g.fillRect(Math.min(l, l * .9), -h * .8, Math.abs(l * .1), h * 1.6);
  }
  g.restore();
  g.globalCompositeOperation = 'lighter';
  const xc = pr[0];
  A.an.exh.forEach((p0, i) => { const p = P2(p0, B.an.exh[i]), side = p[0] < xc ? -1 : 1, q = R(), l = (.16 + .2 * q) * s, w = Math.max(1, .07 * s);
    g.globalAlpha = .3 + .45 * q; g.save(); g.translate(p[0], p[1]); g.rotate(-side * .55); g.drawImage(LT3.f, -w, -w * .3, 2 * w, l * 1.5); g.restore(); });
  const nr = 3.4, nl = P2(A.an.navL, B.an.navL), nR = P2(A.an.navR, B.an.navR), tl = P2(A.an.tail, B.an.tail);
  g.globalAlpha = .9; g.drawImage(LT3.r, nl[0] - nr, nl[1] - nr, 2 * nr, 2 * nr); g.drawImage(LT3.g, nR[0] - nr, nR[1] - nr, 2 * nr, 2 * nr);
  if (t % 1.4 < .07) { g.globalAlpha = 1; g.drawImage(LT3.w, tl[0] - 6, tl[1] - 6, 12, 12); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

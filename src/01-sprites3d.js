/* ===== 3D-SPRITES: Flugzeuge aus Plane3D, im Hintergrund per Web Worker gerendert ===== */
// F3[id] = Map(Neigung in Grad → {img, sh, an}). Solange ein Bild fehlt, zeichnet das Spiel das alte Sprite.
// Reihenfolge: zuerst alle Neigungen des gewählten Flugzeugs, dann das Hangarbild jedes Flugzeugs, dann der Rest.
const ROLLS3 = [0, -10, 10, -20, 20, -30, 30, -40, 40], F3 = {}, Q3 = [], PEND3 = new Set();
// weitere Bilder: Schlüssel = Spritename (S[...]); fit = Zielgröße in logischen Pixeln, s = logische Pixel je Modelleinheit
const ARTS = {
  // Flugzeuge im selben Maßstab wie die Spielermaschine (5,95 px je Meter), Nase nach unten; das Spiel dreht sie in Flugrichtung
  zero: { id: 'a6m2w', s: 5.95, yaw: Math.PI }, val: { id: 'd3a2', s: 5.95, yaw: Math.PI }, betty: { id: 'g4m1', s: 5.95, yaw: Math.PI },
  // us: Hoheitszeichen nach Missionsdatum (ERA), das Bild wird bei einem neuen Abschnitt neu gerendert
  f4f: { s: 5.95, yaw: Math.PI, us: 1 }, f4u: { s: 5.95, yaw: Math.PI, us: 1 }, p38: { s: 5.95, yaw: Math.PI, us: 1 },
  f6f: { s: 5.95, yaw: Math.PI, us: 1, later: 1 }, b25: { s: 5.95, yaw: Math.PI, us: 1, later: 1 }, tbf: { s: 5.95, yaw: Math.PI, us: 1, later: 1 }, sb2c: { s: 5.95, yaw: Math.PI, us: 1, later: 1 },
  a6m2k: { s: 5.95, yaw: Math.PI, later: 1 }, k5y: { s: 5.95, yaw: Math.PI, later: 1 }, // Schulmaschinen (Mission 6)
  zero52: { id: 'a6m5w', s: 5.95, yaw: Math.PI, later: 1 }, tenzan: { id: 'b6n2', s: 5.95, yaw: Math.PI, later: 1 }, tenzanb: { id: 'b6n2b', s: 5.95, yaw: Math.PI, later: 1 }, suisei: { id: 'd4y1', s: 5.95, yaw: Math.PI, later: 1 }, f6n: { id: 'f6f17', s: 5.95, yaw: Math.PI, later: 1 }, // Mission 7
  zerob: { id: 'a6m5t', s: 5.95, yaw: Math.PI, later: 1 }, zerobb: { id: 'a6m5tb', s: 5.95, yaw: Math.PI, later: 1 }, fm2: { s: 5.95, yaw: Math.PI, later: 1 }, cve: { s: 14, later: 1, ex: .85 }, usde: { s: 14, later: 1, ex: .85 }, usdd: { s: 14, later: 1, ex: .85 }, // Mission 8
  f4ud: { s: 5.95, yaw: Math.PI, later: 1 }, f6f5: { s: 5.95, yaw: Math.PI, later: 1 }, // Mission 11
  n1k2: { s: 5.95, yaw: Math.PI, later: 1 }, shiden: { id: 'n1k2w', s: 5.95, yaw: Math.PI, later: 1 }, sb2c4: { s: 5.95, yaw: Math.PI, later: 1 }, tbm3: { s: 5.95, yaw: Math.PI, later: 1 }, jbb: { s: 13, later: 1, ex: .8 }, jcv: { s: 12.6, later: 1, ex: .8 }, // Mission 13
  yamato: { s: 14.6, later: 1, ex: .8 }, jdds: { id: 'jdd', s: 10.2, later: 1, ex: .8 }, tur_dd: { id: 'tur_aa', s: 10.2, later: 1 }, tur_yam: { s: 12.9, later: 1, ex: .8 }, jcl: { s: 13, later: 1, ex: .8 }, pbm: { s: 4.7, yaw: Math.PI, later: 1 }, // Mission 14
  weiss: { id: 'g4m1w', s: 5.95, yaw: Math.PI, later: 1 }, p38l: { s: 5.95, yaw: Math.PI, later: 1 }, // Mission 18
  shidenb: { id: 'n1k2b', s: 5.95, yaw: Math.PI, later: 1 }, // Mission 19
  p51d: { s: 5.95, yaw: Math.PI, later: 1 }, // Mission 17
  k11w: { s: 5.95, yaw: Math.PI, later: 1 }, // Mission 16
  b29: { s: 5.95, yaw: Math.PI, later: 1 }, raiden: { id: 'j2m3', s: 5.95, yaw: Math.PI, later: 1 }, // Mission 10
  b29n: { id: 'b29', s: 5.95, yaw: Math.PI, later: 1, ex: .17 }, // Mission 12: dieselbe Maschine bei Nacht
  uso: { s: 14, later: 1, ex: .85 }, // Mission 1
  boat: { s: 14 }, cruiser: { s: 14 }, maru: { s: 14, later: 1, ex: .72 }, tanker: { s: 14, later: 1, ex: .72 }, jdd: { s: 14, later: 1, ex: .8 }, jca: { s: 14, later: 1, ex: .8 }, // japanische Schiffe dunkler belichtet: Kriegsanstrich, matt
  bunker: { s: 14 }, flak: { s: 14 },
  tur_aa: { s: 14 }, tur_mid: { s: 14 }, tur_heavy: { s: 13, later: 1 },
  battleship: { s: 13, boss: 1, later: 1 }, carrier: { s: 12, boss: 1, later: 1 }, // für spätere Missionen
};
for (const k in ARTS) ARTS[k].id = ARTS[k].id || k;
let W3 = null, M3 = {}, ERA = 0;
const artId = k => ARTS[k].us ? ARTS[k].id + '@' + ERA : ARTS[k].id; // Modell für das aktuelle Datum
function setEra(e) { if (e === ERA) return; ERA = e; for (const k in ARTS) if (ARTS[k].us && S[k] && S[k].k) needArt(k, false); }
const can3 = typeof ImageData !== 'undefined';
function optArt(key) { const A = ARTS[key], k = DPR; return A.fit ? { fitPx: A.fit * k, yaw: A.yaw || 0, ss: 3, shadowRes: 512 } : { scale: A.s * k, auto: true, yaw: A.yaw || 0, roll: A.roll || 0, exposure: A.ex || 1, ss: A.boss || A.ink ? 2 : 3, shadowRes: A.boss ? 1024 : 512 }; }
/* 3D-Bild in Manga-Tusche umrechnen: Umriss, Schwarz, Rasterpunkte, Papier; rote Hoheitszeichen bleiben Krapprot */
function inkify(c) {
  const w = c.width, h = c.height, x = c.getContext('2d'), d = x.getImageData(0, 0, w, h), p = d.data, o = x.createImageData(w, h), q = o.data, z = Math.max(3, Math.round(2.6 * DPR));
  const A = (i, j) => (i < 0 || j < 0 || i >= w || j >= h) ? 0 : p[(j * w + i) * 4 + 3], L = k => p[k] * .3 + p[k + 1] * .59 + p[k + 2] * .11;
  const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), ST = typeof MSTYLES !== 'undefined' ? MSTYLES[MST] : null, INKC = ST ? hx(ST.ink) : [21, 19, 17], AKAC = ST ? hx(ST.aka) : [163, 39, 31], PAPC = ST ? hx(ST.paper) : [235, 229, 214], WB = ST && ST.pal ? ST.pal.map(hx) : null;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = (j * w + i) * 4; if (p[k + 3] < 110) continue;
    const l = L(k), r = p[k], gg = p[k + 1], b = p[k + 2];
    let col, ed = 0;
    if (A(i - 2, j) < 110 || A(i + 2, j) < 110 || A(i, j - 2) < 110 || A(i, j + 2) < 110) { col = 0; ed = 1; }
    else if (i + 1 < w && j + 1 < h && Math.abs(l - L(k + 4)) + Math.abs(l - L(k + w * 4)) > 70) { col = 0; ed = 1; }
    else if (r > 95 && r > gg * 1.7 && r > b * 1.7) col = 2;
    else if (l < 30) col = 0;
    else if (l < 150) { const u = (i + j) % z - z / 2, v = (i - j + 1e4 * z) % z - z / 2, rad = Math.sqrt((150 - l) / 120) * z * .6; col = u * u + v * v < rad * rad ? 0 : 1; }
    else if (l < 195) col = (i + j) % (z + 2) === 0 ? 0 : 1; else col = 1;
    let C = col === 0 ? INKC : col === 2 ? AKAC : PAPC;
    if (WB && col !== 2 && !ed) { C = l < 40 ? INKC : l < 78 ? WB[5] : l < 112 ? WB[4] : l < 150 ? WB[3] : l < 196 ? WB[1] : PAPC; } // Holzschnitt: Tonstufen als Farbflächen
    const gr = WB && j % 5 === 0 ? .93 : 1; q[k] = C[0] * gr; q[k + 1] = C[1] * gr; q[k + 2] = C[2] * gr; q[k + 3] = 255;
  }
  x.putImageData(o, 0, 0); c.ink = 1; return c;
}
function doneArt(key, res) {
  PEND3.delete('a:' + key);
  const c = document.createElement('canvas'); c.width = res.w; c.height = res.h; c.k = DPR;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(res.data), res.w, res.h), 0, 0);
  if (ARTS[key] && ARTS[key].ink) { S[key] = inkify(c); pump3(); return; }
  const sh = shade(c); sh.k = DPR; S[key] = c; S[key + 's'] = sh; S[key].an = res.anchors; c.id = res.id;
  if (ARTS[key] && ARTS[key].us && res.id !== artId(key)) needArt(key); // inzwischen ein anderes Datum: neu rendern
  pump3();
}
/* Bild eines Gegners, Turms oder Bosses vorziehen (front) oder hinten anstellen */
function needArt(key, front = true) {
  if (!can3 || (S[key] && S[key].k && (!ARTS[key].us || S[key].id === artId(key))) || PEND3.has('a:' + key)) return;
  const i = Q3.findIndex(q => q.a === key); if (i >= 0) { if (!front) return; Q3.splice(i, 1); }
  front ? Q3.unshift({ a: key }) : Q3.push({ a: key }); pump3();
}
function opt3(id, r) { const k = DPR, { fit, box = 76, ex = 1 } = Plane3D.SPECS[id], b = Math.round(box * k); return { w: b, h: b, scale: 5.95 * k * fit, exposure: ex, ss: 3, roll: r * Math.PI / 180, shadowRes: 384 }; }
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
      const src = `(${plane3dModule})(self);const M={};onmessage=e=>{const d=e.data;if(d.t){const o=d.o,r=o.cloud?Plane3D.clouds(o.C,o.d1,o.w,o.h,o.k):o.glut?Plane3D.glut(o.L,o.d1,o.w,o.h,o.k):Plane3D.terrain(o.L,o.d1,o.w,o.h,o.k);postMessage({t:d.t,w:r.w,h:r.h,data:r.data.buffer},[r.data.buffer]);return}const m=M[d.id]||(M[d.id]=Plane3D.build(d.id)),r=Plane3D.render(m,d.o);postMessage({id:d.id,a:d.a,roll:d.roll,w:r.w,h:r.h,data:r.data.buffer,anchors:r.anchors},[r.data.buffer])};`;
      const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      for (let i = 0; i < ((navigator.hardwareConcurrency || 2) >= 4 ? 2 : 1); i++) {
        const w = new Worker(url); w.job = null;
        w.onmessage = e => { w.job = null; e.data.t ? doneTer(e.data.t, e.data) : e.data.a ? doneArt(e.data.a, e.data) : done3(e.data.id, e.data.roll, e.data); };
        w.onerror = e => { e.preventDefault(); if (w.job) { PEND3.delete(w.job.t ? 't:' + w.job.t : w.job.a ? 'a:' + w.job.a : w.job.id + ':' + w.job.r); Q3.unshift(w.job); } w.terminate(); W3 = W3.filter(x => x !== w); pump3(); };
        W3.push(w);
      }
    } catch (e) { W3 = []; }
  }
  if (W3.length) { for (const w of W3) if (!w.job && Q3.length) { const j = Q3.shift(); w.job = j; if (j.t) { PEND3.add('t:' + j.t); w.postMessage({ t: j.t, o: optTer(j) }); } else if (j.a) { PEND3.add('a:' + j.a); w.postMessage({ id: artId(j.a), a: j.a, o: optArt(j.a) }); } else { PEND3.add(j.id + ':' + j.r); w.postMessage({ id: j.id, roll: j.r, o: opt3(j.id, j.r) }); } } return; }
  if (pump3.busy || !Q3.length) return; // Ersatzweg ohne Worker: ein Bild pro Durchgang im Hauptthread
  pump3.busy = true;
  setTimeout(() => {
    const j = Q3.shift(); pump3.busy = false; if (!j) return;
    if (j.t) { const o = optTer(j), r = o.cloud ? Plane3D.clouds(o.C, o.d1, o.w, o.h, o.k) : o.glut ? Plane3D.glut(o.L, o.d1, o.w, o.h, o.k) : Plane3D.terrain(o.L, o.d1, o.w, o.h, o.k); doneTer(j.t, { ...r, data: r.data.buffer }); return; }
    const id = j.a ? artId(j.a) : j.id, m = M3[id] || (M3[id] = Plane3D.build(id)), res = Plane3D.render(m, j.a ? optArt(j.a) : opt3(j.id, j.r));
    j.a ? doneArt(j.a, { ...res, id, data: res.data.buffer }) : done3(j.id, j.r, { ...res, data: res.data.buffer });
  }, 0);
}
setTimeout(() => { // nach dem Laden aller Module
  if (!can3) return;
  need3(PL[0].s, true); // zuerst die Spielermaschine in allen Neigungen, dann die Flugzeuge und Schiffe der ersten Missionen
  for (const k in ARTS) if (!ARTS[k].boss && !ARTS[k].later) needArt(k, false);
  for (const k in ARTS) if (ARTS[k].boss && !ARTS[k].later) needArt(k, false); // later: Assets für spätere Level erst bei Bedarf
  pump3();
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
/* Propellerkreise für alle anderen Maschinen: dünne Scheibe und ein wandernder Schimmer, billig genug für volle Verbände */
function props3(s, x, y, a, q, rl = 1) {
  const an = s && s.an; if (!an || !an.props || !an.props.length) return; const k = s.k || 1, hw = s.width / 2, hh = s.height / 2;
  g.save(); g.translate(x, y); g.rotate(a); g.scale(q * rl / k, q / k);
  for (const p of an.props) {
    const px = p.p[0] - hw, py = p.p[1] - hh, w = Math.max(1.6, p.R * .1), u = Math.cos(lt * 61 + p.p[0] + x * .05);
    g.fillStyle = 'rgba(20,22,26,.34)'; g.beginPath(); g.ellipse(px, py, p.R, w, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(196,190,170,.3)'; g.fillRect(px + Math.min(0, p.R * u), py - w * .35, Math.abs(p.R * u), w * .7);
  }
  g.restore();
}
/* Spielerflugzeug: zwei benachbarte Neigungsbilder überblendet, dazu Propeller, Düsen, Spulen, Lichter */
function drawPlayer3(set, deg, x, y, t) {
  const [A, B, f] = frame3(set, deg), L = Math.round(A.img.width / DPR), k = A.img.width / L, hw = A.img.width / 2;
  g.globalAlpha = .25 * shK(x + 16, y + 26); g.drawImage(A.sh, x - L / 2 + 16, y - L / 2 + 26, L, L); g.globalAlpha = 1;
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
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

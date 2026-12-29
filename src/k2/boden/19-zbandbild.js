/* ===== ZU FUSS: Bilder aus Oosterbeek, September 1944 =====
   Regen, ein Band am Boden, das man nur aus der Nähe sieht, und acht Mann, die sich aneinander festhalten. Regeln in 09-zband.js */
/* Die Fallschirmjägerbluse: Sand mit braunen und grünen Pinselstrichen */
const denison_ = (k, c, INK) => { for (const [x, y, w, f] of [[-4, 5, .5, '#5a4a30'], [2, -6, -.4, '#4d5a34'], [4, 3, 1.1, '#5a4a30'], [-3, -2, 0, '#4d5a34'], [-6, -7, .8, '#5a4a30']]) { k.fillStyle = c(f); k.beginPath(); k.ellipse(x, y, 3.2, 1.2, w, 0, 7); k.fill(); } };
const para_ = { mantel: '#8a7f58', arm: '#93885f', hose: '#6d6040', haut: '#b7967a', kopf: '#4c4f37', stahl: 1, gurt: '#6b6044', extra: denison_ };
Object.assign(TRACHT, {
  para44: para_, para44b: { ...para_, mantel: '#80774f', kopf: '#454a34' }, para44k: { ...para_, kopf: '#514a34' }, para44h: { ...para_, stahl: 0, kopf: '#7a2f2c', baske: 1 }, para44p: { ...para_, stahl: 0, kopf: '#5f666c', baske: 1 },
  para44v: { ...para_, stahl: 0, kopf: '#d9d0b8', extra(k, c, INK) { denison_(k, c, INK); k.fillStyle = INK; k.fillRect(-9, -9, 9, 6); k.fillStyle = c('#7a5f44'); k.fillRect(-8.4, -8.4, 7.8, 4.8); } },
  held44p: { ...para_, kopf: '#4a4d36', extra(k, c, INK) { denison_(k, c, INK); k.fillStyle = c('#d8cfae'); k.fillRect(-10.5, -2.4, 5, 5); } },
  heer44: { mantel: '#5a6156', arm: '#646c5f', hose: '#4a5047', haut: '#b2947a', kopf: '#474d45', stahl: 1, gurt: '#1f1a15', extra(k, c, INK) { k.fillStyle = INK; k.beginPath(); k.ellipse(-1, 0, 7.4, 9.6, 0, 0, 7); k.globalAlpha = .22; k.fill(); k.globalAlpha = 1; } },
  gef44: { mantel: '#667060', arm: '#707a69', hose: '#50574c', haut: '#b2947a', kopf: '#5a4632' }, gef44b: { mantel: '#5c665a', arm: '#697262', hose: '#474e45', haut: '#b89a80', kopf: '#8a6a44' }, boot44m: { mantel: '#7a6d4a', arm: '#84774f', hose: '#5f5538', haut: '#b7967a', kopf: '#5c5a3c', stahl: 1 },
});
TRACHT.heer44b = { ...TRACHT.heer44, mantel: '#636a5b', kopf: '#4f554b' };
Object.assign(KASTEN, {
  masche44(k, [a, b, c, d], { INK, linie, voll }) { const q = c - a > d - b, l = q ? c - a : d - b; for (let t = 0; t < l; t += 7) q ? linie(k, a + t, b, a + t + 6, d, 1, 'gleich', '#8b8f88') : linie(k, a, b + t, c, b + t + 6, 1, 'gleich', '#8b8f88'); for (let t = 0; t <= l; t += 46) q ? voll(a + t - 2, b - 1, a + t + 2, d + 1, INK) : voll(a - 1, b + t - 2, c + 1, b + t + 2, INK); },
  gmauer44(k, [a, b, c, d], { INK, R, voll, rand }) { voll(a, b, c, d, '#7d5442'); for (let x = a + 3; x < c - 8; x += 11) voll(x, b + 1.5 + (x % 2), x + 8.6, b + 4.6, R() < .3 ? '#93664f' : '#6a4637'); for (let x = a + 8; x < c - 8; x += 11) voll(x, d - 4.6, x + 8.6, d - 1.5, R() < .3 ? '#93664f' : '#6a4637'); rand(a, b, c, d, 2); },
  /* Ein Jeep mit platten Reifen, die Haube offen */
  jeep44(k, [a, b, c, d], { INK, voll, rand, linie }) { for (const x of [a + 10, c - 20]) for (const y of [b - 3, d - 4]) voll(x, y, x + 15, y + 7, INK); voll(a, b, c, d, '#5d6140'); voll(a + 3, b + 3, a + 30, d - 3, '#3a3d28'); voll(a + 33, b + 4, a + 39, d - 4, '#8d9490'); voll(a + 42, b + 5, c - 6, d - 5, '#2a2c1e'); for (const y of [b + 8, d - 18]) voll(a + 46, y, a + 58, y + 10, '#6e6a48'); rand(a, b, c, d, 2.4); linie(k, a + 8, b + 8, a + 22, d - 10, 2, 'gleich', '#8a8f7a'); },
  /* Eine Kopfweide */
  weide44(k, [a, b, c, d], { INK, R, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2; for (let i = 0; i < 15; i++) { const w = i * .42 + R() * .2, l = 15 + R() * 13; linie(k, x, y, x + Math.cos(w) * l, y + Math.sin(w) * l, 2.6, 'gleich', INK); linie(k, x, y, x + Math.cos(w) * l * .95, y + Math.sin(w) * l * .95, 1.2, 'gleich', '#6d6a48'); } flaeche(k, rund(x, y, 9, 9, 10), INK); flaeche(k, rund(x, y, 7.4, 7.4, 10), '#54442f'); },
  /* Hotel, Pfarrhaus, Kirche: von oben, die Dächer durchlöchert */
  hotel44(k, [a, b, c, d], o) { dach44_(k, [a, b, c, d], o, '#55534f', '#46443f', 5); const { voll, INK } = o; for (let x = a + 40; x < c - 30; x += 74) { voll(x, b - 5, x + 24, b + 6, INK); voll(x + 2, b - 3, x + 22, b + 4, '#b7af9a'); } voll((a + c) / 2 - 34, b - 12, (a + c) / 2 + 34, b + 2, INK); voll((a + c) / 2 - 31, b - 9, (a + c) / 2 + 31, b, '#a79f8a'); },
  pfarr44(k, q, o) { dach44_(k, q, o, '#7d4a38', '#6a3d2e', 4); }, kirche44(k, q, o) { dach44_(k, q, o, '#514f4c', '#44423f', 6); },
  turm44(k, [a, b, c, d], { INK, voll, rand, flaeche, linie, R }) { voll(a, b, c, d, '#8b8474'); for (let i = 0; i < 9; i++) voll(a + R() * (c - a - 14), b + R() * (d - b - 8), a + 6 + R() * (c - a - 6), b + 4 + R() * (d - b - 6), 'rgba(40,36,30,.25)'); const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, [[a + 7, b + 7], [c - 7, b + 7], [x, y]], '#55534f'); flaeche(k, [[c - 7, b + 7], [c - 7, d - 7], [x, y]], '#3d3b38'); flaeche(k, [[c - 7, d - 7], [a + 7, d - 7], [x, y]], '#46443f'); flaeche(k, [[a + 7, d - 7], [a + 7, b + 7], [x, y]], '#6a6862'); flaeche(k, [[c - 26, d - 30], [c - 4, d - 22], [c - 8, d - 4], [c - 30, d - 8]], INK); rand(a, b, c, d, 3); },
});
/* Ein Satteldach mit n Löchern */
function dach44_(k, [a, b, c, d], { INK, R, voll, rand, linie, flaeche, rund }, hell_, dunkel_, n) {
  const q = c - a > d - b, m = q ? (b + d) / 2 : (a + c) / 2; if (q) { voll(a, b, c, m, dunkel_); voll(a, m, c, d, hell_); } else { voll(a, b, m, d, hell_); voll(m, b, c, d, dunkel_); }
  for (let t = 7; t < (q ? d - b : c - a); t += 7) q ? linie(k, a + 2, b + t, c - 2, b + t, .8, 'gleich', 'rgba(14,12,10,.4)') : linie(k, a + t, b + 2, a + t, d - 2, .8, 'gleich', 'rgba(14,12,10,.4)'); q ? linie(k, a, m, c, m, 4, 'gleich', INK) : linie(k, m, b, m, d, 4, 'gleich', INK);
  for (let i = 0; i < n; i++) { const x = a + 26 + R() * (c - a - 52), y = b + 18 + R() * (d - b - 36), r = 9 + R() * 12, p = Array.from({ length: 9 }, (_, j) => [x + Math.cos(j * .7) * r * (.7 + R() * .5), y + Math.sin(j * .7) * r * (.6 + R() * .5)]); flaeche(k, p, INK); for (let j = 0; j < 3; j++) linie(k, x - r + j * r * .8, y - r * .7, x - r + j * r * .8 + 2, y + r * .7, 2, 'gleich', '#5b4630'); } rand(a, b, c, d, 3.2);
}
Object.assign(KLANG, {
  k2_regen44: [1, 2.4, { b: 'sfx', g: .3, n: 1, loop: 1 }, R => { const f = tief(R, .55), h = tief(R, .9), Q = Array.from({ length: 46 }, () => [R() * 2.36, .3 + R() * .8, 900 + R() * 2600]); return t => { let v = f() * .7 + h() * .16; for (const [a, w, z] of Q) if (t > a && t < a + .03) v += Math.sin(6.283 * z * (t - a)) * w * Math.exp(-(t - a) * 190); return v; }; }],
});
/* Die Krone eines Laubbaums bei Nacht: derselbe Umriss, dunkel */
const KR44_ = {}; function krone44_(i) { return KR44_[i] ??= (() => { const c = W2.leinwand(200, 200), k = W2.stift(c); k.drawImage(laubkrone(i), 0, 0); k.globalCompositeOperation = 'source-atop'; k.fillStyle = '#12181a'; k.fillRect(0, 0, 200, 200); return c; })(); }
const baNah_ = (x, y, r = 60) => Math.abs(x - A.k.x) < 240 + r && Math.abs(y - A.k.y) < 470 + r;
/* Das Band: Stücke mit Steinen darauf. Man sieht es nahe bei Hannes, im Licht einer Leuchtkugel und wenn drüben die Geschütze feuern */
function bandStreif_(S, p, q, weht, nr) {
  const h = S.held, R = S.ba, l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(l / 15), nx = -(q[1] - p[1]) / l, ny = (q[0] - p[0]) / l, lk = S.lichter.filter(o => o.art === 'leucht' && o.k > .1); let vor = null;
  for (let i = 0; i <= n; i++) { const u = i / n, wo = weht ? Math.sin(S.t * 4.6 + i * .8 + nr) * (3 + i / n * 5 + nr * 3) : Math.sin(i * 2.3 + nr * 1.7) * 1.7, x = misch(p[0], q[0], u) + nx * wo, y = misch(p[1], q[1], u) + ny * wo; if (vor && baNah_(x, y, 20)) {
      const d = Math.hypot(x - h.x, y - h.y); let a = klemm(1.1 - d / 118, 0, 1) * .92; a = Math.max(a, R.bl * .85 * klemm(1.2 - d / 520, 0, 1)); for (const o of lk) a = Math.max(a, klemm(1 - Math.hypot(o.x - x, o.y - y) / 420, 0, 1) * o.k * 1.3); a = klemm(a, .035, 1);
      g.lineCap = 'round'; g.strokeStyle = `rgba(12,11,10,${a * .8})`; g.lineWidth = 6; g.beginPath(); g.moveTo(vor[0], vor[1]); g.lineTo(x, y); g.stroke(); g.strokeStyle = `rgba(232,226,208,${a})`; g.lineWidth = 3.2; g.beginPath(); g.moveTo(vor[0], vor[1]); g.lineTo(x, y); g.stroke();
      if (!weht && i % 5 === 2 && a > .1) { g.fillStyle = `rgba(14,13,12,${a})`; g.beginPath(); g.ellipse(x, y, 5.4, 4.2, .4, 0, 7); g.fill(); g.fillStyle = `rgba(134,126,110,${a})`; g.beginPath(); g.ellipse(x - .6, y - .8, 3.9, 2.9, .4, 0, 7); g.fill(); } } vor = [x, y]; }
}
function bandBild(S) {
  const R = S.ba, D = S.D.band, h = S.held, m44 = (o, w) => { const m = { hoch: 14, v: 0, schritt: 0, ...o }; m.licht = hell(S, m.x, m.y, 20); leute43(S, m, w); };
  /* Der Tennisplatz: Linien, Netz, Pfützen */
  if (baNah_(255, 2663, 200)) { const l = .1 + hell(S, 255, 2663, 30) * .9; g.fillStyle = `rgba(150,86,58,${.42 * l + .1})`; g.fillRect(118, 2558, 274, 210); g.strokeStyle = `rgba(226,218,198,${.75 * l})`; g.lineWidth = 2.4; for (const [a, b, c, d] of [[146, 2576, 218, 174], [146, 2594, 218, 138], [186, 2594, 138, 138]]) g.strokeRect(a, b, c, d); g.beginPath(); g.moveTo(255, 2566); g.lineTo(255, 2760); g.stroke(); for (const [x, y, a, b] of [[210, 2690, 26, 9], [330, 2630, 20, 8], [160, 2620, 16, 7]]) { g.fillStyle = `rgba(110,130,140,${.3 * l + .05})`; g.beginPath(); g.ellipse(x, y, a, b, .1, 0, 7); g.fill(); } }
  (D.gefangene || []).forEach(([x, y, a], i) => { if (baNah_(x, y)) m44({ x, y, a: a + Math.sin(S.t * .4 + i) * .1, lage: i % 4 === 1 ? 'liegt' : 'kniet', tracht: i % 2 ? 'gef44' : 'gef44b' }); });
  const F = D.fehlt || []; for (let i = 0; i < D.spur.length - 1; i++) if (!F.some(([a, b]) => i >= a && i < b)) bandStreif_(S, D.spur[i], D.spur[i + 1], 0, i); (D.lose || []).forEach((l, j) => { for (let i = 0; i < l.length - 1; i++) bandStreif_(S, l[i], l[i + 1], 1, i + j * .5); });
  if (!(R.boot?.u >= 1)) (D.schlange || []).forEach(([x, y, a], i) => { if (baNah_(x, y)) m44({ x, y, a, lage: 'liegt', hoch: 6, tracht: i % 2 ? 'para44' : 'para44b' }); });
  if (R.boot) boot44_(S, R.boot);
  /* Die Reihe, von hinten nach vorn; zwischen zweien der Arm und der Zipfel vom Kittel */
  const an = bandAn(S); let vor = h; for (const m of an) { if (baNah_(m.x, m.y) && abst(m, vor) < 50) { const l = klemm(.12 + (m.licht || 0) * 1.1, .12, 1), dx = vor.x - m.x, dy = vor.y - m.y, d = Math.hypot(dx, dy) || 1; g.strokeStyle = `rgba(14,13,12,${.5 + l * .4})`; g.lineCap = 'round'; g.lineWidth = 5.6; g.beginPath(); g.moveTo(m.x + dx / d * 5, m.y + dy / d * 5); g.lineTo(vor.x - dx / d * 5, vor.y - dy / d * 5); g.stroke(); g.strokeStyle = `rgba(${147 * l | 0},${136 * l | 0},${95 * l | 0},1)`; g.lineWidth = 3.2; g.stroke(); } vor = m; }
  for (const m of [...R.l].reverse()) if (!m.fort && baNah_(m.x, m.y)) leute43(S, m, {});
}
/* Ein Sturmboot: Segeltuch über Sperrholz, vorn und hinten ein Pionier */
function boot44_(S, B) {
  const u = 1 - (1 - B.u) ** 2, x = B.x + Math.sin(S.t * .8) * 3 + (1 - u) * 60, y = misch(-190, B.y - 34, u); if (!baNah_(x, y, 120)) return; const l = klemm(.16 + hell(S, x, y, 20) * 1.1, .16, 1), c = f => { const n = parseInt(f.slice(1), 16); return `rgb(${(n >> 16) * l | 0},${(n >> 8 & 255) * l | 0},${(n & 255) * l | 0})`; };
  g.save(); g.translate(x, y); g.rotate(.06 * Math.sin(S.t * 1.1)); for (const w of [1, 1.35]) { g.strokeStyle = `rgba(190,206,210,${.22 / w})`; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 40 * w, 92 * w, 0, 0, 7); g.stroke(); }
  const rumpf = s => { g.beginPath(); g.moveTo(-26 * s, 78 * s); g.lineTo(-28 * s, -50 * s); g.quadraticCurveTo(-20 * s, -84 * s, 0, -88 * s); g.quadraticCurveTo(20 * s, -84 * s, 28 * s, -50 * s); g.lineTo(26 * s, 78 * s); g.closePath(); g.fill(); }; g.fillStyle = '#0e0d0c'; rumpf(1.06); g.fillStyle = c('#6a6642'); rumpf(1); g.fillStyle = '#0e0d0c'; rumpf(.86); g.fillStyle = c('#4a452f'); rumpf(.82); g.fillStyle = c('#39505a'); g.beginPath(); g.ellipse(2, 20, 15, 34, 0, 0, 7); g.fill(); for (const b of [-40, 0, 40]) { g.fillStyle = '#0e0d0c'; g.fillRect(-23, b - 4, 46, 8); g.fillStyle = c('#7d6b45'); g.fillRect(-22, b - 3, 44, 6); } g.restore();
  for (const [a, b, w, t] of [[-10, -20, 1.2, 'para44v'], [9, 6, -.6, 'para44b'], [-8, 26, 2.4, 'para44v']]) leute43(S, { x: x + a, y: y + b, a: w, lage: 'liegt', hoch: 6, v: 0, schritt: 0, licht: l, tracht: t }); for (const [a, b, w] of [[0, -64, 1.57], [2, 62, 1.5]]) leute43(S, { x: x + a, y: y + b, a: w + Math.sin(S.t * 2 + b) * .3, lage: 'kniet', hoch: 14, v: 0, schritt: 0, licht: l, tracht: 'boot44m' }, { haelt: 1 });
}
function bandOben(S, dt) {
  const R = S.ba, h = S.held; /* Fragt einer, dann steht das Fragezeichen über ihm und die Zeit läuft */
  if (R.fr) { const e = S.leute.find(m => m.ki && m.nr === R.fr.nr); if (e) { const u = klemm(R.fr.t / 3.6, 0, 1), y = e.y - 40; g.fillStyle = 'rgba(12,11,10,.8)'; g.beginPath(); g.arc(e.x, y, 17, 0, 7); g.fill(); g.strokeStyle = u < .35 ? '#d9543a' : '#d9b878'; g.lineWidth = 4; g.beginPath(); g.arc(e.x, y, 14, -1.57, -1.57 + u * 6.283); g.stroke(); W2.schreib('?', e.x, y + 7, 21, 'jost', '#ece4cf', 'center', 800); } }
  if (A.wort44) { for (const w of A.wort44) { if (!A.pause) w.u += dt; g.globalAlpha = klemm(1.3 - Math.abs(w.u), 0, 1); W2.schreib(w.t, w.x, w.y - (w.u + 1) * 7, 17, 'jost', '#ece4cf', 'center', 800); g.globalAlpha = 1; } A.wort44 = A.wort44.filter(w => w.u < 1.3); }
  /* Regen: Striche in der Luft, kleine Ringe am Boden */
  if (S.D.regen) { const k = A.k, H_ = VH(), l = klemm(.3 + S.mond + R.bl * .7 + (leuchtet(S) ? .5 : 0), 0, 1); A.nass ??= Array.from({ length: 126 }, (_, i) => [Math.random() * 540, Math.random() * H_, .6 + Math.random() * .8, i]); g.lineCap = 'round'; const x0 = k.x - 270, y0 = k.y - H_ / 2; for (const f of A.nass) { if (!A.pause) { f[0] -= dt * 170 * f[2]; f[1] += dt * 860 * f[2]; } if (f[1] > H_ || f[0] < 0) { f[0] = Math.random() * 640; f[1] = -Math.random() * 60; } }
    for (const [a, b, w, q] of [[.6, .85, 1.1, .2], [.85, 1.15, 1.5, .27], [1.15, 1.5, 1.9, .34]]) { g.strokeStyle = `rgba(196,208,214,${q * l})`; g.lineWidth = w; g.beginPath(); for (const f of A.nass) if (f[2] >= a && f[2] < b) { g.moveTo(x0 + f[0], y0 + f[1]); g.lineTo(x0 + f[0] - 4.8 * f[2], y0 + f[1] + 24 * f[2]); } g.stroke(); }
    for (let i = 0; i < 26; i++) { const t = (A.uhr || 0) * 1.7 + i * .37, n = Math.floor(t), u = t - n, r = q => { const v = Math.sin((n * 12.9 + i * 78.2 + q * 37.7)) * 43758.5; return v - Math.floor(v); }; g.strokeStyle = `rgba(200,212,216,${.3 * l * (1 - u)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x0 + r(1) * 540, y0 + r(2) * H_, 2 + u * 7, 1.4 + u * 4.6, 0, 0, 7); g.stroke(); } }
  /* Das Licht der Geschütze steht am oberen Rand */
  if (R.bl > .03) { const y0 = A.k.y - VH() / 2, q = g.createLinearGradient(0, y0, 0, y0 + 420); q.addColorStop(0, `rgba(238,196,140,${.3 * R.bl})`); q.addColorStop(1, 'rgba(238,196,140,0)'); g.fillStyle = q; g.fillRect(A.k.x - 280, y0, 560, 420); }
}
/* Zahlen und ein Z steigen über den Köpfen auf */
function bandFx(S, f) { if (f.art === 'zahl44') (A.wort44 ??= []).push({ x: f.x, y: f.y - 22, t: '' + (f.n + 1), u: 0 }); else if (f.art === 'schlaf44' && baNah_(f.x, f.y)) (A.wort44 ??= []).push({ x: f.x, y: f.y - 22, t: 'z', u: -.9 }); }
function bandKnoepfe(S, o) { const R = S.ba; if (R.fr) o.unshift(['ruf', 'ANTWORTEN', 'ruf', 1]); o.push(['lied', R.zn >= 0 ? '…' : 'ZÄHLEN', 'koepfe', R.zn >= 0]); }
/* Acht Köpfe: hell, wer beim letzten Zählen geantwortet hat. Je länger das her ist, desto blasser */
function bandAnzeige(S) {
  const R = S.ba, y = oben() + 96, n = R.l.length, alt = klemm((S.t - R.gezT - 14) / 40, 0, .62), zn = R.zn >= 0; for (let i = 0; i < n; i++) { const da_ = zn ? i < R.zn : i < R.gez, x = 21 + i * 15; g.fillStyle = 'rgba(12,11,10,.75)'; g.beginPath(); g.arc(x, y, 6.6, 0, 7); g.fill(); g.fillStyle = da_ ? `rgba(217,184,120,${zn ? 1 : 1 - alt})` : 'rgba(236,228,207,.2)'; g.beginPath(); g.arc(x, y, 4.7, 0, 7); g.fill(); }
  const s = Math.round(S.t - R.gezT); W2.schreib(zn ? 'zählen …' : s < 6 ? `${R.gez} von ${n}` : 'zuletzt gezählt', 21 + n * 15, y + 5, 13.5, 'jost', R.gez < n && !zn ? '#d9674a' : '#b8a888', 'left', 800); if (R.zug > 1) W2.schreib('Die Reihe zieht', 14, y + 26, 13.5, 'jost', '#d9b878', 'left', 800);
}
function bandTon(S) { lp('b_regen', 'k2_regen44', { v: A.pause ? 0 : S.D.regen ? .8 : 0, r: 1 }); }
Object.assign(TONFX, {
  zahl44: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { v: .28, r: 1.6 }), hand44: (S, f) => klang(S, 'k2_kriech', f.x, f.y, { v: .7, r: 1.2 }), schlaf44: () => 0, mg44: (S, f) => klang(S, 'k2_mg', S.held.x + 240, f.y, { v: .7, weit: 1400, immer: 1 }),
  geschuetz44: S => { for (const [t, v, r] of [[1.1, .5, .6], [1.5, .34, .52], [2.2, .28, .7]]) setTimeout(() => A && !A.pause && snd('boomL', { v, r, far: .8, x: 240 }), t * 1000); }, husten44: (S, f) => { for (let i = 0; i < 9; i++) setTimeout(() => A && !A.pause && klang(S, 'k2_husten', f.x + i * 12, f.y, { v: .7, r: .8 + (i * 37 % 10) / 24, weit: 900 }), i * 340 + (i * 53 % 7) * 40); },
});

/* ===== ZU FUSS: Bilder aus einem Spital mit zwei Türen, Drvar, Mai 1944 =====
   Neun Eisenbetten in zwei Schulzimmern, ein Waschkessel, zwei Laken mit rotem Kreuz. Regeln in 09-zhaus.js */
const fall44_ = { mantel: '#5d6650', arm: '#687159', hose: '#54594e', kopf: '#4e5546', haut: '#b2947a', stahl: 1, gurt: '#1f1a15', extra(k, c, INK) { for (const [x, y, w, f] of [[-5, 4, .4, '#3f4a38'], [-3, -5, -.3, '#7a6a48'], [2, 2, 1, '#3f4a38'], [-6, -1, .8, '#7a6a48']]) { k.fillStyle = c(f); k.beginPath(); k.ellipse(x, y, 2.6, 1.5, w, 0, 7); k.fill(); } } };
const part44_ = { mantel: '#6d6248', arm: '#796d52', hose: '#4d483c', kopf: '#5a5f48', haut: '#b2947a', gurt: '#4a3626', muetze: 1, extra(k, c) { k.fillStyle = c('#a3301f'); k.beginPath(); k.arc(6.6, 0, 1.5, 0, 7); k.fill(); } };
Object.assign(TRACHT, {
  held44h: { mantel: '#5f6b78', arm: '#6b7785', hose: '#4e5862', kopf: '#a9a294', haut: '#b79a7c', kragen: '#c9a54a' },
  pinto44: { mantel: '#d6cfbc', arm: '#4d4a52', hose: '#d6cfbc', kopf: '#3a3230', haut: '#c3a083', helmform: 'knoten', extra(k, c, INK, glied) { glied([[-6, -3], [-9, 0], [-6, 3]], 1.6, '#e8e2d0'); k.fillStyle = c('#8f4a3a'); k.beginPath(); k.ellipse(3.4, 3, 2.4, 1.6, .4, 0, 7); k.fill(); } },
  milka44: { mantel: '#5e523e', arm: '#6a5d47', hose: '#7d4a3c', kopf: '#4a3324', haut: '#caa98b', klein: 1, extra: zopf_ },
  fall44a: fall44_, fall44b: { ...fall44_, mantel: '#666a52', arm: '#71765c', kopf: '#575d4c' }, fall44c: { ...fall44_, mantel: '#58614c', arm: '#636c56', kopf: '#485040' }, such44: { ...fall44_, stahl: 0, muetze: 1, kopf: '#5a5f55' },
  part44a: part44_, part44b: { ...part44_, mantel: '#5a6057', arm: '#666c62', kopf: '#4a3324', muetze: 0, helmform: 'knoten' }, part44c: { ...part44_, mantel: '#77705a', arm: '#837b64', hose: '#565c62' }, komesar44: { ...part44_, mantel: '#5d6154', arm: '#686c5e', kopf: '#4f5344' },
});
Object.assign(KASTEN, {
  /* Der gemauerte Herd mit dem Waschkessel, darin kochen Binden */
  kessel44(k, [a, b, c, d], { INK, voll, rand, flaeche, rund, R }) { voll(a, b, c, d, '#8d8672'); for (let y = b + 2; y < d - 4; y += 7) for (let x = a + 2 + (y % 2) * 4; x < c - 8; x += 12) voll(x, y, x + 10.6, y + 5.6, R() < .5 ? '#9a917a' : '#827a66'); rand(a, b, c, d, 2.6); const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 17, 16, 18), INK); flaeche(k, rund(x, y, 14.6, 13.6, 18), '#5a5f60'); flaeche(k, rund(x, y, 12, 11, 16), '#c4c2b2'); for (let i = 0; i < 9; i++) flaeche(k, rund(x + (R() - .5) * 16, y + (R() - .5) * 14, 3.6, 1.4, 6), R() < .5 ? '#e9e4d3' : '#b3a491'); },
  /* Ein Lehrertisch, ein Laken darüber, Schüsseln, Scheren, eine Karbidlampe */
  optisch44(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { voll(a, b, c, d, '#d8d1bd'); for (let x = a + 9; x < c; x += 17) linie(k, x, b + 2, x + 3, d - 2, 1, 'gleich', 'rgba(60,54,44,.35)'); rand(a, b, c, d, 2.4); flaeche(k, rund(a + 16, b + 14, 8, 7, 12), INK); flaeche(k, rund(a + 16, b + 14, 6, 5, 12), '#8f4a3a'); flaeche(k, rund(a + 17, d - 11, 7, 6, 12), INK); flaeche(k, rund(a + 17, d - 11, 5.4, 4.4, 12), '#a9c0c4'); for (let i = 0; i < 4; i++) { linie(k, a + 34 + i * 8, b + 9, a + 36 + i * 8, d - 9, 2, 'gleich', INK); linie(k, a + 34 + i * 8, b + 10, a + 36 + i * 8, d - 11, .9, 'gleich', '#c8ccc9'); } flaeche(k, rund(c - 9, b + 11, 5, 5, 10), INK); flaeche(k, rund(c - 9, b + 11, 3.4, 3.4, 10), '#e8c983'); },
  /* Handpumpe über einem Trog aus Stein */
  pumpe44(k, [a, b, c, d], { INK, voll, rand, linie, flaeche, rund }) { voll(a - 14, d - 6, c + 14, d + 16, INK); voll(a - 12, d - 4, c + 12, d + 14, '#8f8a78'); voll(a - 8, d, c + 8, d + 10, '#5f7f86'); const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 7.4, 7.4, 12), INK); flaeche(k, rund(x, y, 5.4, 5.4, 12), '#4e6a55'); linie(k, x, y, x + 1, d + 3, 5, 'gleich', INK); linie(k, x, y, x + 1, d + 2, 2.6, 'gleich', '#4e6a55'); linie(k, x, y, x - 21, y - 9, 4.4, 'gleich', INK); linie(k, x, y, x - 20, y - 8.6, 2, 'gleich', '#6d8a72'); },
});
Object.assign(KLANG, {
  /* Eisenbeine auf Dielen */
  k2_schub44: [3, .62, { b: 'sfx', g: .3, n: 3, gap: .08 }, (R, v) => { const z = tief(R, .42), f = 310 + v * 46; return t => { const e = Math.min(1, t * 14) * Math.min(1, (.62 - t) * 7), w = .5 + .5 * Math.sin(6.283 * (23 + v * 5) * t); return (Math.sin(6.283 * f * t + Math.sin(6.283 * 61 * t) * 1.6) * .34 * w + z() * .9 * w) * e; }; }],
  k2_platsch44: [3, .7, { b: 'sfx', g: .4, n: 3, gap: .08 }, (R, v) => { const z = tief(R, .3), B = Array.from({ length: 9 }, () => [R() * .42, 420 + R() * 900, .4 + R() * .6]); return t => { let s = z() * Math.exp(-t * 7) * Math.min(1, t * 60) * 1.5; for (const [a, f, g] of B) if (t > a) s += Math.sin(6.283 * f * (t - a) * (1 + (t - a) * 2.4)) * Math.exp(-(t - a) * 34) * g * .5; return s; }; }],
});
Object.assign(TONFX, {
  schub44: (S, f) => klang(S, 'k2_schub44', f.x, f.y, { v: .8, rj: .14 }), platsch44: (S, f) => klang(S, 'k2_platsch44', f.x, f.y, { v: 1, rj: .1 }), glas44: (S, f) => klang(S, 'k2_scherben', f.x, f.y, { v: 1.2, rj: .12, weit: 1300, immer: 1 }),
  quer44: (S, f) => { snd('whiz', { v: .7, rj: .2 }); klang(S, 'k2_stein', f.x1, f.y1, { r: .8, v: .9, rj: .25 }); klang(S, 'k2_gewehr', f.x0, f.y0, { v: .55, weit: 1800, rj: .06 }); },
});
const hsNah_ = (x, y, r = 60) => Math.abs(x - A.k.x) < 260 + r && Math.abs(y - A.k.y) < 540 + r, DECKE44 = ['#7a4a40', '#5c6b52', '#6d6150', '#4f5c6b', '#7d6a45', '#5f5562'];
/* Ein Bett oder eine Zeltbahn, von oben. Der Kopf liegt in Richtung a */
function bettBild_(S, q, i) {
  const l = klemm(hell(S, q.x, q.y, 14) * 1.15 + .1, 0, 1), c = f => TON(f, l), R = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); }, leer = q.g <= 0; g.save(); g.translate(q.x, q.y); g.rotate(q.a);
  if (q.bett && !q.stroh) { R(-31, -15, 62, 30, '#0f0e0d'); R(-29, -13, 58, 26, c('#8d9188')); R(-27, -11, 54, 22, c('#cfc7b2')); R(26, -14, 3.4, 28, '#0f0e0d'); R(-30, -14, 3.4, 28, '#0f0e0d'); R(12, -9, 13, 18, c('#ebe5d4')); } else { g.fillStyle = 'rgba(12,11,10,.5)'; g.beginPath(); g.ellipse(1, 2, 31, 13, 0, 0, 7); g.fill(); g.fillStyle = '#0f0e0d'; g.beginPath(); g.ellipse(0, 0, 30, 12.4, 0, 0, 7); g.fill(); g.fillStyle = c(q.stroh ? '#b09a5e' : '#6e6a50'); g.beginPath(); g.ellipse(0, 0, 28, 10.6, 0, 0, 7); g.fill(); if (q.stroh) { g.strokeStyle = c('#d9c78c'); g.lineWidth = 1; for (let k = 0; k < 11; k++) { g.beginPath(); g.moveTo(-24 + k * 4.4, -7 + (k * 5) % 13); g.lineTo(-15 + k * 4.2, -8 + (k * 7) % 15); g.stroke(); } } }
  const F = q.s === 'd' ? '#66705a' : DECKE44[i % DECKE44.length];
  if (leer) { if (q.bett) { R(-26, -10.5, 15, 21, '#0f0e0d'); R(-25, -9.5, 13, 19, c(F)); } g.restore(); return; }
  const atem = Math.sin(S.t * 1.7 + i) * .4; g.fillStyle = '#0f0e0d'; g.beginPath(); g.ellipse(-6, 0, 20, 9.6 + atem, 0, 0, 7); g.fill(); g.fillStyle = c(F); g.beginPath(); g.ellipse(-6, 0, 18.4, 8.2 + atem, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(12,11,10,.35)'; g.lineWidth = 1.2; for (const x of [-16, -7, 2]) { g.beginPath(); g.moveTo(x, -6); g.quadraticCurveTo(x + 3, 0, x - 1, 6); g.stroke(); }
  if (i % 3 === 1 && q.s === 'p') { R(-24, 1, 14, 7.4, c('#cfc7b2')); }
  g.fillStyle = '#0f0e0d'; g.beginPath(); g.arc(18, 0, 6.4, 0, 7); g.fill(); g.fillStyle = c(['#c3a083', '#b2947a', '#caa98b'][i % 3]); g.beginPath(); g.arc(18, 0, 5.1, 0, 7); g.fill(); g.fillStyle = c(['#3a2e26', '#6b5a48', '#8d8878', '#2e2824'][i % 4]); g.beginPath(); g.arc(19.4, 0, 5, -1.7, 1.7); g.fill(); if (i % 2 || q.g < .8) R(14.6, -5, 3.2, 10, c('#e6dfcc'));
  if (q.g < .62) { g.fillStyle = c('#7e2a1f'); g.beginPath(); g.ellipse(-2, 2, 4.4, 3, .3, 0, 7); g.fill(); } g.restore();
}
function lakenBild_(S, [x, y], da, w) {
  const l = klemm(hell(S, x, y, 20) * 1.2 + .15, 0, 1); g.save(); g.translate(x, y); if (!da) { g.fillStyle = '#0f0e0d'; g.beginPath(); g.ellipse(0, 6, 20, 9, .2, 0, 7); g.fill(); g.fillStyle = TON('#cfc8b6', l); g.beginPath(); g.ellipse(0, 6, 18, 7.4, .2, 0, 7); g.fill(); g.fillStyle = TON('#a3301f', l); g.beginPath(); g.ellipse(3, 5, 7, 2.6, -.3, 0, 7); g.fill(); g.restore(); return; }
  g.strokeStyle = '#0f0e0d'; g.lineWidth = 4; g.beginPath(); g.moveTo(-28, -6); g.lineTo(28, -6); g.stroke(); const P = []; for (let i = 0; i <= 8; i++) P.push([-26 + i * 6.5, 22 + Math.sin(S.t * 2.2 + i * .9 + w) * 2.2]); g.beginPath(); g.moveTo(-26, -6); g.lineTo(26, -6); for (const p of P.slice().reverse()) g.lineTo(...p); g.closePath(); g.fillStyle = TON('#e8e2d0', l); g.fill(); g.lineWidth = 2; g.stroke(); g.fillStyle = TON('#a3301f', l); g.fillRect(-4, -2, 8, 21); g.fillRect(-11, 4.6, 22, 8); g.restore();
}
function hausBild(S) {
  const H = S.hs, D = S.D.haus44; g.lineCap = g.lineJoin = 'round';
  g.fillStyle = 'rgba(14,12,10,.8)'; for (const [x, y] of H.loch) if (hsNah_(x, y)) { g.beginPath(); g.arc(x, y, 2.3, 0, 7); g.fill(); }
  /* Wohin gleich geschossen wird: der Streifen hinter dem Fenster */
  for (const q of H.sa) { const [x, y, s] = D.fenster[q.i], [nx, ny] = HAUSN_[s]; let l = 22; while (l < 330 && !S.karte.fest(x - nx * l, y - ny * l)) l += 10; const p = q.k === 5 ? .1 + .1 * Math.sin(S.t * 16) : .24; g.fillStyle = `rgba(217,84,58,${p})`; g.beginPath(); for (const [u, v] of [[0, -40], [l, -56], [l, 56], [0, 40]]) g.lineTo(x - nx * u + ny * v, y - ny * u + nx * v); g.fill(); g.fillStyle = 'rgba(226,232,228,.8)'; for (let i = 0; i < 9; i++) { const u = 8 + (i * 7) % 26, v = (i * 23) % 70 - 35; g.fillRect(x - nx * u + ny * v, y - ny * u + nx * v, 3, 2); } }
  if (H.gr) { const G = H.gr, u = klemm(H.gr.t / 1.7, 0, 1); g.strokeStyle = 'rgba(217,84,58,.85)'; g.lineWidth = 2.4; g.setLineDash([7, 6]); g.beginPath(); g.arc(G.x, G.y, 40 + u * 70, 0, 7); g.stroke(); g.setLineDash([]); g.fillStyle = `rgba(217,84,58,${.24 * (1 - u)})`; g.fillRect(G.r[0], G.r[1], G.r[2] - G.r[0], G.r[3] - G.r[1]); }
  H.k.forEach((q, i) => { if (q.id !== H.zieh && hsNah_(q.x, q.y)) bettBild_(S, q, i); }); const z = H.k.findIndex(q => q.id === H.zieh); if (z >= 0) bettBild_(S, H.k[z], z);
  lakenBild_(S, D.laken.n, H.lk.n, 0); lakenBild_(S, D.laken.s, H.lk.s, 2);
  /* Wo es etwas zu tun gibt */
  const P = .5 + .5 * Math.sin(S.t * 3), a = arbeitHier(S), ring = (x, y, u, an) => { g.strokeStyle = `rgba(236,228,207,${an ? .6 + P * .4 : .25 + P * .3})`; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.arc(x, y, 17 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (u) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(x, y, 21, -1.571, -1.571 + u * 6.283); g.stroke(); } };
  if (H.last === 'waffe') ring(D.kessel[0], D.kessel[1], 0, 1); else if (H.last === 'eimer') ring(D.tisch[0], D.tisch[1], 0, 1); else { if (S.w.wasser_ && H.wa < .5) ring(...D.pumpe, 0, 0); for (const s of ['n', 's']) if (!H.lk[s]) ring(...D.laken[s], 0, 0); if (S.w.decken_) for (const q of H.k) if (q.g > 0 && !q.u && imHaus44_(S, q) && (q.s === 'p' || S.w.wende_)) ring(q.x, q.y, 0, 0); } if (a && S.tut) ring(a.x, a.y, (S.werk[a.id] || 0) / a.dauer, 1);
}
function hausOben(S, dt) {
  const H = S.hs, D = S.D.haus44, h = S.held; for (const T of H.st) for (const m of T.l) if (!m.fort && !(m.wart > 0) && hsNah_(m.x, m.y)) leute43(S, m, { waffe: LANG_[m.waffe] || m.waffe, zielt: T.z === 'steht' });
  if (H.zieh) { const q = H.k.find(q => q.id === H.zieh), a = Math.atan2(q.y - h.y, q.x - h.x); g.strokeStyle = '#0f0e0d'; g.lineWidth = 3; g.beginPath(); g.moveTo(h.x + Math.cos(a) * 12, h.y + Math.sin(a) * 12); g.lineTo(q.x - Math.cos(a) * 16, q.y - Math.sin(a) * 16); g.stroke(); }
  if (H.last) { const x = h.x + Math.cos(h.a + .5) * 15, y = h.y + Math.sin(h.a + .5) * 15; g.save(); g.translate(x, y); g.rotate(h.a); if (H.last === 'eimer') { g.fillStyle = '#0f0e0d'; g.beginPath(); g.arc(0, 0, 7.6, 0, 7); g.fill(); g.fillStyle = '#8a8f8a'; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); g.fillStyle = '#6f97a0'; g.beginPath(); g.arc(0, 0, 4.6, 0, 7); g.fill(); } else { g.fillStyle = '#0f0e0d'; g.fillRect(-5, -2.6, 13, 5.2); g.fillRect(-6, -2, 5, 9); g.fillStyle = '#5d5f60'; g.fillRect(-3.8, -1.4, 10.6, 2.8); } g.restore(); }
  /* Kugeln quer durchs Zimmer */
  A.quer44 = (A.quer44 || []).filter(q => (q.u += dt) < .14); for (const q of A.quer44) { const n = g.createLinearGradient(q.x0, q.y0, q.x1, q.y1); n.addColorStop(0, 'rgba(250,234,196,0)'); n.addColorStop(1, `rgba(250,234,196,${.95 - q.u * 5})`); g.strokeStyle = n; g.lineWidth = 2; g.beginPath(); g.moveTo(q.x0, q.y0); g.lineTo(q.x1, q.y1); g.stroke(); }
  /* Wie es den Kranken geht: nur, wenn es einem schlechter geht */
  for (const q of H.k) if (q.g > 0 && q.g < .97 && hsNah_(q.x, q.y)) { g.fillStyle = 'rgba(12,11,10,.7)'; g.fillRect(q.x - 15, q.y - 25, 30, 5); g.fillStyle = q.g < .4 ? '#d9543a' : '#d9b878'; g.fillRect(q.x - 14, q.y - 24, 28 * q.g, 3); }
}
function hausFx(S, f, auf, R) {
  if (f.art === 'quer44') { (A.quer44 ??= []).push({ ...f, u: 0 }); auf(6, () => ({ a: 'korn', x: f.x1, y: f.y1, vx: (f.x - f.x1) * .3 + (R() - .5) * 90, vy: (f.y - f.y1) * .3 + (R() - .5) * 90, r: 1 + R() * 1.6, t: 0, d: .3 + R() * .3, l: .7, h: 1 })); }
  else if (f.art === 'glas44') { auf(16, () => ({ a: 'korn', x: f.x + (R() - .5) * 50, y: f.y + (R() - .5) * 20, vx: (R() - .5) * 120, vy: (R() - .5) * 120, r: .8 + R() * 1.5, t: 0, d: .4 + R() * .3, l: 1 })); A.bebt = Math.max(A.bebt, .16); }
  else if (f.art === 'platsch44') auf(9, () => ({ a: 'rauch', x: f.x + (R() - .5) * 14, y: f.y + (R() - .5) * 12, vx: (R() - .5) * 18, vy: -12 - R() * 16, r: 3, w: 11, t: 0, d: .9 + R() * .6, l: .9 }));
}
function hausKnopf(S, o) { const q = ziehbar44(S); if (q && !S.aus) o.push(['egon', S.hs.zieh ? 'LOSLASSEN' : 'ZIEHEN', 'schlitten', !!S.hs.zieh]); }
/* Oben links: Wofür das Haus gerade gilt, darunter die Uhr. Oben rechts das Wasser */
function hausAnzeige(S) {
  const H = S.hs, o = oben(), y = o + 62; if (S.w.haus_ruhe_) return; if (S.w.betten_) { W2.schreib(H.z > .02 ? 'Gilt als Stellung' : 'Gilt als Spital', 14, y + 9, 13.5, 'jost', H.z > .6 ? '#e0795c' : '#b8a888', 'left', 800); g.fillStyle = 'rgba(236,228,207,.18)'; g.fillRect(134, y + 1, 96, 7); g.fillStyle = H.z > .6 ? '#d9543a' : '#d9b878'; g.fillRect(134, y + 1, 96 * H.z, 7); }
  if (H.uhr && H.uhr.t > 0) { const s = Math.ceil(H.uhr.t); W2.schreib(`${H.uhr.n}: ${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`, 14, y + 31, 14.5, 'jost', s < 16 ? '#e0795c' : '#d9b878', 'left', 800); }
  if (S.w.wasser_) { W2.schreib('Wasser', 466, y + 9, 13.5, 'jost', H.wa < .3 ? '#e0795c' : '#b8a888', 'right', 800); g.fillStyle = 'rgba(236,228,207,.18)'; g.fillRect(396, y + 15, 70, 6); g.fillStyle = H.wa < .3 ? '#d9543a' : '#8fb0b4'; g.fillRect(396, y + 15, 70 * H.wa, 6); }
}
/* Draußen wird gekämpft, mal näher, mal weiter weg; der Kessel kocht */
function hausTon(S) {
  if (A.pause || S.w.haus_ruhe_ && !S.w.weg_) return; if (S.t > (A.fern44 || 0)) { A.fern44 = S.t + .7 + Math.random() * 2.6; const nord = !S.w.wende_, x = 120 + Math.random() * 520, y = nord ? -300 - Math.random() * 500 : 1900 + Math.random() * 500; klang(S, ['k2_gewehr', 'k2_mg', 'k2_gewehr', 'k2_repetier'][Math.random() * 4 | 0], x, y, { v: .5, weit: 2600, rj: .08 }); }
  if (S.t > (A.dampf44 || 0)) { A.dampf44 = S.t + .35; const [x, y] = S.D.haus44.kessel; if (hsNah_(x, y)) A.teile.push({ a: 'rauch', x: x + (Math.random() - .5) * 16, y: y - 4, vx: 6 + Math.random() * 8, vy: -14 - Math.random() * 10, r: 3, w: 15, t: 0, d: 1.8, l: .85 }); }
}

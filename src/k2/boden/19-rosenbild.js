/* ===== ZU FUSS: Bilder aus der Rosenstraße, März 1943 =====
   Die Frauen auf der Straße, untergehakt; das Haus mit den vergitterten Fenstern, die Litfaßsäule, der Lastwagen mit der Plane. Regeln in 09-menge.js */
Object.assign(HELM40, {
  /* Topfhut, wie ihn 1943 fast jede trug */
  topf43(q, x, y, ink, c, k, T) { q(x, y, 8.6, ink); q(x, y, 7.4, c(T.kopf)); q(x - 1, y, 5.2, ink); q(x - 1, y, 4.5, c(T.band || T.kopf)); q(x - 1.6, y - .6, 2, c(T.kopf)); },
  /* Baskenmütze, schief */
  baske43(q, x, y, ink, c, k, T) { q(x - .2, y, 6.8, ink); q(x + 2.6, y, 3.6, c(T.haut)); q(x - 1.2, y + 1.4, 6.6, ink); q(x - 1.2, y + 1.4, 5.5, c(T.kopf)); q(x - 1.2, y + 1.4, 1, ink); },
  /* Schirmmütze der SS */
  schirm43(q, x, y, ink, c, k, T) { q(x - .6, y, 7.8, ink); q(x - .6, y, 6.6, c(T.kopf)); k.fillStyle = ink; k.beginPath(); k.ellipse(x + 5.4, y, 3.6, 6, 0, 0, 7); k.fill(); q(x - 1.2, y, 4, c(T.kopf)); q(x + 3.6, y, 1.2, c('#c9c5b8')); },
});
const korb_ = (k, c, INK) => { k.fillStyle = INK; k.beginPath(); k.ellipse(1, 13, 7, 5.4, 0, 0, 7); k.fill(); k.fillStyle = c('#8a6d45'); k.beginPath(); k.ellipse(1, 13, 5.6, 4.2, 0, 0, 7); k.fill(); };
Object.assign(TRACHT, {
  braun43: { mantel: '#6b5540', arm: '#77604a', hose: '#40352a', kopf: '#8c6f52', haut: '#c3a58a', helmform: 'knoten' }, wein43: { mantel: '#6d3f3c', arm: '#7a4a46', hose: '#3f2a28', kopf: '#4a2f2e', band: '#8d6a55', haut: '#c8aa8e', helmform: 'topf43' }, alte43: { mantel: '#36343a', arm: '#413f45', hose: '#28262b', kopf: '#4d4a50', haut: '#c0a386', helmform: 'knoten', extra: korb_ },
  gruen43: { mantel: '#55604a', arm: '#616c55', hose: '#363d30', kopf: '#404a38', band: '#7e8566', haut: '#c3a58a', helmform: 'topf43' }, grau43: { mantel: '#6c6d6b', arm: '#787977', hose: '#40413f', kopf: '#54565a', haut: '#c3a58a', helmform: 'baske43' }, blau43: { mantel: '#46566a', arm: '#526277', hose: '#2f3844', kopf: '#33404f', haut: '#c8aa8e', helmform: 'baske43', extra: korb_ },
  fein43: { mantel: '#8a7a5e', arm: '#97876a', hose: '#4c4334', kopf: '#5e2f2b', band: '#c0a067', haut: '#cbab8e', helmform: 'topf43' }, maedel43: { mantel: '#5b6b72', arm: '#68787f', hose: '#3c464b', kopf: '#a8553f', haut: '#cbab8e', helmform: 'baske43', klein: 1 }, mann43c: { mantel: '#54504a', arm: '#605b54', hose: '#37342f', kopf: '#5f5647', haut: '#b79a7c', helmform: 'filz' },
  ss43: { mantel: '#4c4f49', arm: '#585b54', hose: '#2f312d', kopf: '#3c3f3a', haut: '#b79a7c', gurt: '#15130f', helmform: 'schirm43' }, ss43h: { mantel: '#4c4f49', arm: '#585b54', hose: '#2f312d', kopf: '#3a3e39', haut: '#b79a7c', gurt: '#15130f' },
});
Object.assign(KASTEN, {
  /* Das Portal: zwei schwere Flügel unter einem Steinbogen, drei Stufen davor */
  tor43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 4, b - 10, c + 12, d + 10, INK); voll(a - 2, b - 8, c + 10, d + 8, '#8d8471'); for (let i = 0; i < 3; i++) voll(c + i * 4 - 1, b - 5 + i * 2, c + i * 4 + 2.4, d + 5 - i * 2, ['#a89d86', '#998e78', '#877d69'][i]); voll(a, b, c - 4, d, INK); const m = (b + d) / 2; for (const [y0, y1] of [[b + 3, m - 1.4], [m + 1.4, d - 3]]) { voll(a + 2, y0, c - 6, y1, '#4b3524'); for (let y = y0 + 7; y < y1 - 3; y += 11) voll(a + 4, y, c - 8, y + 6, '#5f4530'); } linie(k, c - 7, m - 5, c - 7, m + 5, 1.6, 'gleich', '#b99a55'); },
  /* Vergittertes Fenster im Hochparterre, der Laden verdunkelt */
  gitter43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 3, b - 3, c + 5, d + 3, INK); voll(a - 2, b - 2, c + 3.6, d + 2, '#7d7564'); voll(a, b, c, d, '#0f1113'); for (let y = b + 6; y < d; y += 8) linie(k, a, y, c + 2, y, 1.5, 'gleich', '#8b8f8c'); linie(k, (a + c) / 2 + 2, b, (a + c) / 2 + 2, d, 1.4, 'gleich', '#6c706d'); },
  /* Litfaßsäule von oben, rundum beklebt */
  litfass43(k, [a, b, c, d], { INK, flaeche, rund, linie }) { const x = (a + c) / 2, y = (b + d) / 2, r = (c - a) / 2; flaeche(k, rund(x, y, r + 2, r + 2, 22), INK); ['#a8432e', '#d8cfb4', '#5d6a55', '#c9a35a', '#d8cfb4', '#3f4a58'].forEach((f, i) => { const p = [[x, y]]; for (let j = 0; j < 6; j++) { const w = (i + j / 5) * 1.047; p.push([x + Math.cos(w) * r, y + Math.sin(w) * r]); } flaeche(k, p, f); }); flaeche(k, rund(x, y, r - 5, r - 5, 18), INK); flaeche(k, rund(x, y, r - 6.4, r - 6.4, 18), '#6d7a6d'); flaeche(k, rund(x - 2, y - 2, 4.4, 4.4, 9), '#a8b3a4'); },
});
/* Untergehakt: ein Arm, der zwei Mäntel verbindet */
function mengeBild(S) {
  const nah = m => Math.abs(m.x - S.held.x) < 420 && Math.abs(m.y - S.held.y) < 620, M = S.me, id = i => S.leute.find(m => m.id === i); if (M.wagen) lkwBild(S, M.wagen);
  for (const [a, b] of M.k) { const p = id(a), q = id(b); if (!p || !q || !nah(p)) continue; const l = klemm((p.licht ?? .4) * 1.1 + .08, 0, 1), w = Math.atan2(q.y - p.y, q.x - p.x), s = [p.x + Math.cos(w) * 7, p.y + Math.sin(w) * 7], e = [q.x - Math.cos(w) * 7, q.y - Math.sin(w) * 7], m = [(s[0] + e[0]) / 2 + 5, (s[1] + e[1]) / 2]; g.lineCap = 'round'; for (const [d, f] of [[7.4, () => '#0f0e0d'], [4.8, x => TON(TRACHT[x.tracht]?.arm || '#666', l)]]) { g.lineWidth = d; for (const [v, x] of [[s, p], [e, q]]) { g.strokeStyle = f(x); g.beginPath(); g.moveTo(...v); g.lineTo(...m); g.stroke(); } } }
  for (const m of S.leute) if (m.me && !m.fort && !m.weg_ && nah(m)) figur(S, m);
}
/* Der Lastwagen von oben. Unter der Plane steht etwas auf drei Beinen, vielleicht */
function lkwBild(S, w) {
  const u = Math.min(1, w.t / w.d), s = w.rueck ? u * u : 1 - (1 - u) ** 2, x = misch(w.x0, w.x1, s), y = misch(w.y0, w.y1, s), l = klemm(hell(S, x, y, 20) * 1.1 + .1, 0, 1), F = f => TON(f, l), R = (a, b, c, d, f) => { g.fillStyle = f; g.fillRect(a, b, c - a, d - b); }; if (y < -110) return;
  g.save(); g.translate(x, y); g.fillStyle = 'rgba(8,9,11,.4)'; g.fillRect(-26, -72, 68, 160); for (const v of [-46, 52]) for (const q of [-36, 28]) { R(q, v - 14, q + 8, v + 14, '#0f0e0d'); } R(-34, -84, 34, 84, '#0f0e0d'); R(-32, -82, 32, 34, F('#4f5547')); for (let i = 0; i < 6; i++) R(-32, -76 + i * 19, 32, -73 + i * 19, F('#636a59')); R(-30, 40, 30, 60, F('#434a3e')); R(-27, 43, 27, 52, F('#22333b')); R(-26, 62, 26, 82, F('#4a5145')); for (const q of [-20, 20]) { g.fillStyle = F('#bfb79f'); g.beginPath(); g.arc(q, 80, 4, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(12,13,11,.55)'; g.lineWidth = 2.4; g.lineCap = 'round'; for (const [a, b] of [[0, -62], [-19, -20], [19, -20]]) { g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(a * .5, (b - 40) / 2 + 3, a, b); g.stroke(); } g.fillStyle = F('#737a68'); g.beginPath(); g.ellipse(0, -40, 7, 10, 0, 0, 7); g.fill(); g.restore();
}
/* Wer zögert, hat einen dünnen Ring; wer in der Seitenstraße steht, auch. Vor einer Wache läuft ein roter Kreis zu */
function mengeRinge(S) {
  const h = S.held, q = arbeitHier(S), P = .5 + .5 * Math.sin(S.t * 3.4); for (const m of S.leute) { if (!m.me || m.fort || abst(m, h) > 300) continue; const an = q?.id === 'me_' + m.id || q?.id === 'me_holt' && m.zu === 1 && abst(m, h) < 105; if (!an && !(m.zu === 1 && !S.me.druck) && !(m.mut < .32 && !m.zu)) continue; g.strokeStyle = m.mut < .32 && !m.zu ? `rgba(222,150,96,${.35 + P * .4})` : `rgba(236,228,207,${an ? .5 + P * .4 : .22 + P * .2})`; g.lineWidth = 1.5; g.setLineDash([3, 4]); g.beginPath(); g.arc(m.x, m.y, 17 + P * 2, 0, 7); g.stroke(); g.setLineDash([]); if (an && S.werk[q.id]) { g.strokeStyle = '#d9b878'; g.lineWidth = 3.4; g.beginPath(); g.arc(q.x, q.y, 22, -1.57, -1.57 + 6.283 * S.werk[q.id] / q.dauer); g.stroke(); } }
  if (S.me.griff > 0) { g.strokeStyle = 'rgba(200,74,48,.9)'; g.lineWidth = 3.6; g.beginPath(); g.arc(h.x, h.y, 25, -1.57, -1.57 + 6.283 * Math.min(1, S.me.griff / (S.D.stand.halt || 1.7))); g.stroke(); }
}
function mengeOben(S) { const o = oben(), n = stehende(S).length; if (S.w.alarm_) return; W2.schreib(S.D.stand.wort, 14, o + 94, 14.5, 'jost', '#b8a888', 'left', 800); const x = 14 + (W2.schrift(14.5, 'jost', 800), g.measureText(S.D.stand.wort).width) + 9, f = S.me.druck && n < 9 ? '#d9674a' : '#d9b878'; W2.schreib(String(n), x, o + 95, 19, 'jost', f, 'left', 800); if (S.me.k.length) W2.schreib(`${new Set(S.me.k.flat()).size} untergehakt`, 14, o + 113, 13, 'jost', '#a59a80', 'left'); }
Object.assign(KLANG, {
  /* Viele Stimmen, nicht ganz zugleich: „Gebt uns un-sre Män-ner wie-der“, acht Silben, Worte versteht man nicht */
  k2_chor: [2, 2.7, { b: 'sfx', g: .5, n: 1 }, (R, v) => { const N = 2.7 * SR | 0, a = new Float32Array(N), V = [[430, 1900], [360, 800], [360, 800], [500, 1700], [640, 1750], [430, 1500], [320, 2100], [430, 1500]]; for (let s = 0; s < 8; s++) { const f0 = (s < 2 ? 125 : 205) * (.9 + R() * .3), los = R() * .16, tm = .25 + R() * .02; for (let h = 1; h < 11; h++) { let p = R() * 6; for (let i = 0; i < N; i++) { const u = (i / SR - los) / tm, k = u | 0; if (u < 0 || k > 7) continue; const w = u - k, [A1, A2] = V[k], f = f0 * h * (1 + .05 * Math.sin(k * 1.9 + s) - .02 * w); p += 6.283 * f / SR; const e = Math.min(1, w * 9) * Math.min(1, (1 - w) * 5), q = Math.exp(-(((f - A1) / 170) ** 2)) + .5 * Math.exp(-(((f - A2) / 260) ** 2)) + .05; a[i] += Math.sin(p) * e * q; } } } return t => a[t * SR | 0] || 0; }],
  /* Luftalarm: auf- und abschwellend, eine Minute lang, hier zwölf Sekunden */
  k2_sirene: [1, 12, { b: 'sfx', g: .4, n: 1 }, R => { let p = 0; return t => { const w = t % 4, u = w < 2 ? w / 2 : 1 - (w - 2) / 2, f = 200 + 215 * Math.min(1, .15 + u * 1.1); p += 6.283 * f / SR; return (Math.sin(p) + .4 * Math.sin(2 * p) + .25 * Math.sin(3 * p) + .1 * Math.sin(p * 1.5)) * (.6 + .4 * u); }; }],
});
Object.assign(TONFX, {
  chor: (S, f) => klang(S, 'k2_chor', f.x, f.y, { v: .35 + Math.min(1, f.n / 14) * .9, weit: 900, rj: .04, dl: .18 }), sirene_: (S, f) => klang(S, 'k2_sirene', f.x, f.y, { v: .9, weit: 3000 }), hakt: (S, f) => klang(S, 'k2_kriech', f.x, f.y, { r: 1.3, v: .7, weit: 300 }), weicht: () => { }, griff: (S, f) => klang(S, 'k2_schritt', f.x, f.y, { r: .7, v: 1, weit: 400 }),
  lkw43: (S, f) => { klang(S, 'k2_motor', f.x, f.y, { r: .6, v: .9, weit: 1500 }); klang(S, 'k2_quietsch', f.x, f.y, { r: .8, v: .4, weit: 1200, dl: 4 }); },
});
GERAETTU.sirene_ = S => fx(S, 'sirene_', S.held.x, S.held.y);

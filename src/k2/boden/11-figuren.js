/* ===== ZU FUSS: Figuren von oben =====
   Gezeichnet in Spielpunkten, Blick nach rechts (+x), mit Tuscherand. Helligkeit l aus dem Licht am Ort. */
const TON = (h, l) => { const [r, g_, b] = TONE[h] ??= [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), k = .3 + .72 * l; return `rgb(${r * k + 8 * (1 - l) | 0},${g_ * k + 11 * (1 - l) | 0},${b * k + 18 * (1 - l) | 0})`; }, TONE = {};
const TRACHT = {
  held: { mantel: '#5b4634', arm: '#6a523c', hose: '#4a4339', kopf: '#4a3728', haube: 1, schal: '#ddd3bb', haut: '#b79a7c' },
  egon: { mantel: '#4f4a44', arm: '#5d564e', hose: '#5e5f58', kopf: '#3e3229', haube: 1, kragen: '#92826a', haut: '#ab937a', verband: 1 },
  /* Goole 1916: Hannes und Tiedens in gestohlenen Arbeitsjacken, Bahnwächter, Hafenpolizist, Kohlenleute, eine Frau im Umschlagtuch */
  jacke: { mantel: '#4d4a44', arm: '#58544c', hose: '#3c3934', kopf: '#6b5b45', muetze: 1, schal: '#8d3d2a', haut: '#b79a7c' }, tiedens: { mantel: '#3a4148', arm: '#454c53', hose: '#35332f', kopf: '#4a4a48', muetze: 1, haut: '#b2977b' },
  bahn: { mantel: '#6a5f4e', arm: '#74684f', hose: '#403b33', kopf: '#2f2d2a', muetze: 1, haut: '#a98c6e' }, bobby: { mantel: '#2f3a4a', arm: '#374357', hose: '#262c36', kopf: '#28313f', bobby: 1, haut: '#b2947a', gurt: '#17191c' }, kohle: { mantel: '#4a443c', arm: '#6d5f50', hose: '#3a352f', kopf: '#554a3a', muetze: 1, haut: '#8b7058' }, frau: { mantel: '#6d4a42', arm: '#6d4a42', hose: '#4a4038', kopf: '#6d4a42', haut: '#c0a386' },
  /* Bullecourt 1917: Hannes in einer geliehenen Feldbluse, der Patrouillengänger Rieck, der englische Flieger ohne Helm, die Streife mit geschwärzten Gesichtern */
  feldmuetze: { mantel: '#5c6156', arm: '#686d60', hose: '#4c5048', kopf: '#5f6458', muetze: 1, haut: '#b79a7c' }, rieck: { mantel: '#50564c', arm: '#5b6156', hose: '#42463f', kopf: '#4d5247', muetze: 1, haut: '#8f7660', gurt: '#2c261d' },
  garland: { mantel: '#5a3f2c', arm: '#674a34', hose: '#75694c', kopf: '#6b4d30', kragen: '#8b7a5e', haut: '#bfa184' }, streifer: { mantel: '#655b41', arm: '#6f6447', hose: '#5b523c', kopf: '#3f3a2f', muetze: 1, haut: '#5b4a3c' },
  b: { mantel: '#776b4c', arm: '#85784f', hose: '#6a6148', kopf: '#6d6a50', helm: 1, haut: '#a98c6e', gurt: '#4a412c' },
};
/* o: { wer, l, gewehr, tot, t } */
function mensch(k, m, o) {
  const T = TRACHT[o.wer], l = o.l, INK = '#0f0e0d', c = h => TON(h, l), glied = (p, w, f) => { k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); p.forEach(q => k.lineTo(q[0], q[1])); k.lineWidth = w + 2.2; k.strokeStyle = INK; k.stroke(); k.lineWidth = w; k.strokeStyle = c(f); k.stroke(); }, oval = (x, y, a, b, f, r = 1.2) => { k.beginPath(); k.ellipse(x, y, a + r, b + r, 0, 0, 7); k.fillStyle = INK; k.fill(); k.beginPath(); k.ellipse(x, y, a, b, 0, 0, 7); k.fillStyle = c(f); k.fill(); };
  const f = Math.sin(m.schritt * Math.PI), ge = m.v > 5 ? 1 : 0, s = 1 + m.hoch / 24 * .1; k.save(); k.translate(m.x, m.y); k.rotate(o.tot ? (m.fa ?? m.a) + .5 : m.a); k.scale(s, s);
  const waffe = (x, y, a) => { if (o.waffe === 'laterne') { oval(x + 2, y, 3.2, 3.2, '#8a6a3a', 1); k.beginPath(); k.arc(x + 2, y, 1.7, 0, 7); k.fillStyle = '#ffe9b0'; k.fill(); return; } if (o.waffe === 'knueppel') return; if (o.waffe === 'keule') { glied([[-3, 0], [8, 1.4]], 2.2, '#6e4f33'); oval(10, 1.8, 3, 2.7, '#55534c', 1); return; } k.save(); k.translate(x, y); k.rotate(a); if (o.waffe === 'lewis' || o.waffe === 'mg14') { glied([[-9, 0], [2, 0]], 3, '#5a4430'); glied([[2, 0], [23, 0]], o.waffe === 'lewis' ? 4.4 : 3.4, '#4c4e4d'); if (o.waffe === 'lewis') oval(3, 0, 5.4, 5.4, '#585a56', 1); else oval(3, 4, 3.4, 2.4, '#4a4c4a', 1); } else if (o.waffe === 'enfield') { glied([[-9, 0], [14, 0]], 2.4, '#6e4f33'); glied([[14, 0], [21, 0]], 1.2, '#55575a'); } else { glied([[0, 0], [7, 0]], 1.9, '#4a4c50'); } k.restore(); };
  if (o.tot || m.hoch < 10) { // liegend
    const z = o.tot ? .4 : 0, a = ge ? f * 5 : 0; glied([[-8, -3.4], [-17, -5.4 - z * 6 - a * .4], [-26 + a, -6 - z * 4]], 4.8, T.hose); glied([[-8, 3.4], [-17, 5.6 + z * 9 - a * .4], [-26 - a, 5 + z * 14]], 4.8, T.hose); if (T.verband) glied([[-13, 4.6], [-17, 5.6]], 5.4, '#d9d0bb'), oval(-15, 5.4, 1.7, 1.3, '#7e2a1f', 0);
    if (o.haelt) { glied([[4, -6], [12, -9], [20, -5]], 3.8, T.arm); glied([[4, 6], [12, 9], [20, 5]], 3.8, T.arm); } else if (!o.tot) { waffe(o.waffe === 'p08' || o.waffe === 'webley' ? 19 : 12, 2.5, 0); glied([[4, -6], [11, -8 + a * .3], [17 + a * .6, -4]], 3.8, T.arm); glied([[4, 6], [10, 8], [o.waffe ? 17 : 15 - a * .6, 3]], 3.8, T.arm); } else { glied([[4, -6], [9, -14], [4, -20]], 3.8, T.arm); glied([[4, 6], [14, 9], [21, 14]], 3.8, T.arm); }
    oval(-1.5, 0, 10.5, 7.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.5; k.beginPath(); k.moveTo(-6, -6); k.lineTo(4, 5); k.moveTo(-6, 6); k.lineTo(4, -5); k.stroke(); } if (T.kragen) oval(7, 0, 3.4, 5.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, 5, 0, o.t, ge); kopf(k, T, c, INK, o.tot ? 12.5 : 11, o.tot ? 2 : 0, l, o.tot);
  } else { // geduckt, stehend
    const kn = m.hoch < 18 && !ge, w = kn ? 5 : 4.4; if (kn) { glied([[-2, 4], [-11, 5], [-18, 4]], 4.8, T.hose); glied([[-1, -5], [6, -7]], 5, T.hose); } else for (const q of [-1, 1]) { glied([[-1, 3.6 * q], [f * q * 8 * ge, 4 * q]], 4.6, T.hose); oval(f * q * 9 * ge + 2.4, 4 * q, 3.6, 2.5, '#38312a'); }
    if (o.haende) { glied([[1, -8], [5, -15], [11, -17]], 4, T.arm); glied([[1, 8], [5, 15], [11, 17]], 4, T.arm); oval(12, -17, 2.2, 2.2, T.haut); oval(12, 17, 2.2, 2.2, T.haut); }
    else if (o.haelt) { glied([[1, -8], [10, -7], [18, -3]], 4, T.arm); glied([[1, 8], [10, 7], [18, 3]], 4, T.arm); }
    else if (o.wurf < .4) { glied([[1, 8], [-4 + o.wurf * 50, 12], [-8 + o.wurf * 70, 10]], 4, T.arm); glied([[1, -8], [8, -9], [13, -8]], 4, T.arm); }
    else if (o.zielt || o.waffe && o.waffe !== 'p08') { const lg = o.waffe === 'enfield' || o.waffe === 'lewis' || o.waffe === 'mg14'; if (lg) waffe(o.zielt ? 13 : 9, o.zielt ? 4 : 3, o.zielt ? 0 : -.55); else waffe(18, 4, 0); glied([[1, -8], [9, -6], lg ? o.zielt ? [18, 2] : [14, -1] : [16, 3]], 4, T.arm); glied([[0, 8], [6, 9], lg ? [6, 4] : [16, 4.4]], 4, T.arm); }
    else { waffe(11, 9, -.2); glied([[0, -8], [4 - f * 4 * ge, -11], [9 - f * 6 * ge, -9]], 4, T.arm); glied([[0, 8], [5 + f * 3 * ge, 11], [11 + f * 2 * ge, 9]], 4, T.arm); }
    oval(-1.5, 0, 7, w * 2.2, T.mantel); if (T.gurt) { k.strokeStyle = c(T.gurt); k.lineWidth = 1.6; k.beginPath(); k.moveTo(-6, -5); k.lineTo(3, 3); k.moveTo(-6, 5); k.lineTo(3, -3); k.stroke(); oval(-7, 0, 2.6, 5, T.gurt, .9); } if (T.kragen) oval(1, 0, 4, 6.4, T.kragen, .8); if (T.schal) schal(k, c(T.schal), INK, -1, 0, o.t, ge); kopf(k, T, c, INK, 2.4, 0, l);
  }
  k.restore();
}
function schal(k, c, ink, x, y, t, ge) { const w = Math.sin(t * 5) * (ge ? 2.4 : .7), p = [[x + 3, y + 4.6], [x - 3, y + 6], [x - 10, y + 7 + w], [x - 17, y + 5 + w * 1.7]]; for (const [b, f] of [[5.2, ink], [3.2, c]]) { k.strokeStyle = f; k.lineWidth = b; k.beginPath(); p.forEach(q => k.lineTo(...q)); k.stroke(); } k.beginPath(); k.ellipse(x + 2.4, y, 4, 6.2, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 2.4, y, 2.9, 5.1, 0, 0, 7); k.fillStyle = c; k.fill(); }
function kopf(k, T, c, ink, x, y, l, ab) {
  const kreis = (a, b, r, f) => { k.beginPath(); k.ellipse(a, b, r, r, 0, 0, 7); k.fillStyle = f; k.fill(); };
  if (T.helm && !ab) { kreis(x, y, 9.1, ink); kreis(x, y, 7.9, c(T.kopf)); k.beginPath(); k.arc(x, y, 6.6, 2.4, 4.8); k.strokeStyle = c('#a7a27c'); k.lineWidth = 1.2; k.stroke(); kreis(x + .6, y + .5, 4.9, ink); kreis(x + .2, y, 4.5, c('#7c785b')); kreis(x - 1.2, y - 1.4, 1.6, c('#b0ab86')); return; }
  if (T.muetze && !ab) { kreis(x, y, 7.2, ink); kreis(x + 2.6, y, 5.2, ink); kreis(x + 3, y, 3.9, c(T.haut)); kreis(x - .5, y, 6, c(T.kopf)); k.beginPath(); k.ellipse(x + 4, y, 2.4, 4.6, 0, 0, 7); k.fillStyle = ink; k.fill(); k.beginPath(); k.ellipse(x + 3.7, y, 1.7, 3.8, 0, 0, 7); k.fillStyle = c(T.kopf); k.fill(); kreis(x - 1, y, 1, ink); return; }
  if (T.bobby && !ab) { kreis(x, y, 8, ink); kreis(x, y, 6.8, c(T.kopf)); kreis(x - .4, y - .4, 4.4, ink); kreis(x - .8, y - .8, 3.8, c('#3b4759')); kreis(x - 1.2, y - 1.2, 1.3, c('#b9b7a8')); return; }
  kreis(x, y, 6.2, ink); kreis(x + 1.2, y, 4.6, c(T.haut)); k.beginPath(); k.ellipse(x - .5, y, 4.8, 5, 0, 0, 7); k.fillStyle = c(T.helm ? '#4a3a2a' : T.kopf); k.fill(); if (T.haube) { k.strokeStyle = ink; k.lineWidth = 1; k.beginPath(); k.moveTo(x - 5, y); k.lineTo(x + 3, y); k.stroke(); for (const q of [-2.3, 2.3]) { kreis(x + 2.6, y + q, 2, ink); kreis(x + 2.6, y + q, 1.25, c('#c9c6b4')); } }
  if (T.helm) { kreis(x + 15, y - 9, 8.6, ink); kreis(x + 15, y - 9, 7.4, c(T.kopf)); kreis(x + 15, y - 9, 4.4, c('#4c4936')); }
}
/* Schatten einer Figur, weg vom stärksten Licht */
function schatten(k, S, m) {
  let b = null, w = 0; for (const l of S.lichter) { const d = Math.hypot(l.x - m.x, l.y - m.y, l.z), q = l.k * Math.max(0, 1 - d / l.r); if (q > w) { w = q; b = l; } } let a = Math.atan2(-MOND[1], -MOND[0]), n = m.hoch * 1.5, al = .3; if (b && w > .12) { const h = Math.hypot(b.x - m.x, b.y - m.y); a = Math.atan2(m.y - b.y, m.x - b.x); n = Math.min(64, m.hoch * h / Math.max(30, b.z)); al = Math.min(.6, .3 + w * .5); }
  k.save(); k.translate(m.x, m.y); k.rotate(a); k.fillStyle = `rgba(8,9,12,${al})`; k.beginPath(); k.ellipse(n * .5, 0, n * .5 + 8, m.hoch < 10 ? 9 : 7.5, 0, 0, 7); k.fill(); k.restore();
}

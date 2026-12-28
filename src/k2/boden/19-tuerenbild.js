/* ===== ZU FUSS: Bilder aus Berlin, Februar und März 1943 (Von Tür zu Tür, Rosenstraße) =====
   Wohnungstüren mit dem Stern auf weißem Papier, das Siegel der Gestapo, Särge vor der Tischlerei, die Kneipe, dunkle Laternen; dazu die Leute. Wer mitgeht, hat den Stern zu Hause gelassen. */
Object.assign(HELM40, {
  /* Tschako der Schutzpolizei */
  tschako(q, x, y, ink, c, k) { q(x, y, 8.2, ink); q(x, y, 7, c('#2f3a36')); q(x - .4, y, 4.8, ink); q(x - .4, y, 4, c('#3d4a45')); q(x + 5.2, y, 1.7, c('#c9b26a')); },
  /* Kopftuch, hinten geknotet */
  knoten(q, x, y, ink, c, k, T) { q(x - .3, y, 7, ink); q(x + 3, y, 3.6, c(T.haut)); q(x - .8, y, 5.7, c(T.kopf)); q(x - 7.4, y, 2.4, ink); q(x - 7.2, y, 1.5, c(T.kopf)); },
  /* Weicher Hut mit Band */
  filz(q, x, y, ink, c, k, T) { k.fillStyle = ink; k.beginPath(); k.ellipse(x, y, 9.6, 8.6, 0, 0, 7); k.fill(); k.fillStyle = c(T.kopf); k.beginPath(); k.ellipse(x, y, 8.4, 7.4, 0, 0, 7); k.fill(); q(x - .4, y, 5, ink); q(x - .4, y, 4.1, c(T.kopf)); k.strokeStyle = c('#1f1b17'); k.lineWidth = 1.2; k.beginPath(); k.moveTo(x - 3.6, y); k.lineTo(x + 2.4, y); k.stroke(); },
});
const gepaeck_ = f => (k, c, INK) => { k.fillStyle = INK; k.fillRect(-6, 9, 13, 8); k.fillStyle = c(f); k.fillRect(-4.8, 10.2, 10.6, 5.6); k.strokeStyle = INK; k.lineWidth = 1; k.beginPath(); k.moveTo(-1.6, 10); k.lineTo(-1.6, 16); k.moveTo(2.6, 10); k.lineTo(2.6, 16); k.stroke(); };
Object.assign(TRACHT, {
  held43b: { mantel: '#4a4a46', arm: '#565650', hose: '#38352f', kopf: '#5d5344', haut: '#b79a7c', schal: '#8d8471', helmform: 'filz' },
  wart43: { mantel: '#6b5b42', arm: '#77664b', hose: '#33302b', kopf: '#3a3f3a', muetze: 1, haut: '#b2937a', gurt: '#1f1b17' }, schupo43: { mantel: '#4b5a4a', arm: '#566655', hose: '#33402f', kopf: '#2f3a36', haut: '#b2947a', gurt: '#1c1a17', helmform: 'tschako' },
  edith43: { mantel: '#5b4a52', arm: '#66555d', hose: '#3d3338', kopf: '#8a6a5c', haut: '#c3a58a', helmform: 'knoten', extra: gepaeck_('#6b5238') }, peter43: { mantel: '#5d6a72', arm: '#68767e', hose: '#3c4247', kopf: '#4a5258', muetze: 1, haut: '#cbab8e', klein: 1 },
  baer43: { mantel: '#3f3c3a', arm: '#4a4744', hose: '#2f2c2a', kopf: '#55504a', haut: '#b2937a', helmform: 'filz', extra: gepaeck_('#4e4133') }, baerin43: { mantel: '#6a5747', arm: '#756252', hose: '#40362d', kopf: '#4a3f38', haut: '#c0a386', helmform: 'knoten' }, mirjam43: { mantel: '#7a5148', arm: '#865c52', hose: '#463834', kopf: '#3a2e28', haut: '#cbab8e', klein: 1 },
  levy43: { mantel: '#4e5548', arm: '#5a6153', hose: '#35382f', kopf: '#3d3a34', muetze: 1, haut: '#b2947a' }, wolff43: { mantel: '#4c4743', arm: '#57524d', hose: '#33302d', kopf: '#6a6258', haut: '#b2937a', helmform: 'filz', extra: gepaeck_('#5a4a3a') }, wolffin43: { mantel: '#4a4350', arm: '#554d5b', hose: '#36313b', kopf: '#8d8a88', haut: '#c0a386', helmform: 'knoten' },
  arbeiter43: { mantel: '#50493f', arm: '#5b5449', hose: '#38332c', kopf: '#5b5040', muetze: 1, haut: '#a98c6e' }, arbeiterin43: { mantel: '#5a5550', arm: '#65605a', hose: '#3b3733', kopf: '#7b7264', haut: '#c0a386', helmform: 'knoten' },
});
/* Der Davidstern in schwarzem Druck auf weißem Papier, wie er seit April 1942 an den Türen kleben musste */
const zettel43_ = (k, x, y, { INK, voll, linie }) => { voll(x - 13, y - 13, x + 13, y + 13, INK); voll(x - 11.4, y - 11.4, x + 11.4, y + 11.4, '#ece8db'); for (const s of [1, -1]) for (let i = 0; i < 3; i++) { const p = i => [x + Math.sin(i * 2.094) * 9.4 * s, y - Math.cos(i * 2.094) * 9.4 * s], [a, b] = p(i), [c, d] = p(i + 1); linie(k, a, b, c, d, 2.3, 'gleich', '#14120f'); } };
Object.assign(KASTEN, {
  /* Wohnungstür mit Stern: l heißt, dass die Wohnung links vom Flur liegt */
  stern43(k, q, z) { const [a, b, c, d, , , , s = 'l'] = q; KASTEN.wtuer(k, q, z); zettel43_(k, s === 'l' ? a - 18 : c + 18, (b + d) / 2, z); },
  /* dieselbe Tür, versiegelt: ein Streifen mit Adler quer über den Spalt */
  siegel43(k, q, z) { const [a, b, c, d, , , , s = 'l'] = q; KASTEN.stern43(k, q, z); const y = d - 9, x = s === 'l' ? c : a; z.voll(x - 9, y - 5, x + 9, y + 5, z.INK); z.voll(x - 8, y - 4, x + 8, y + 4, '#c8bfa6'); z.flaeche(k, z.rund(x + 3, y, 2.6, 2.6, 9), '#8f2c1c'); },
  /* gestapelte Särge, roh, ohne Beschläge */
  sarg43(k, [a, b, c, d], { INK, flaeche, linie }) { const m = (a + c) / 2, w = (c - a) / 2 - 2; for (const s of [4, 0]) { const p = e => [[m - w * .55 - e, b - e], [m + w * .55 + e, b - e], [m + w + e, b + (d - b) * .3], [m + w * .6 + e, d + e], [m - w * .6 - e, d + e], [m - w - e, b + (d - b) * .3]].map(([x, y]) => [x + s, y + s]); flaeche(k, p(2), INK); flaeche(k, p(0), s ? '#6f5a3c' : '#a08a62'); } linie(k, m, b + 6, m, d - 6, 1, 'gleich', 'rgba(40,28,16,.6)'); linie(k, m - w * .5, b + (d - b) * .28, m + w * .5, b + (d - b) * .28, 1, 'gleich', 'rgba(40,28,16,.6)'); },
  /* Kneipentür unter einem Schild, die Fensterläden zu */
  kneipe43(k, [a, b, c, d], { INK, voll, linie }) { voll(a - 34, d - 2, c + 34, d + 9, INK); voll(a - 32, d, c + 32, d + 7, '#5a3b2a'); for (let x = a - 26; x < c + 26; x += 7) linie(k, x, d + 3.5, x + 4, d + 3.5, 1.4, 'gleich', '#c9a35a'); voll(a, b, c, d, INK); voll(a + 3, b + 2, (a + c) / 2 - 1, d - 3, '#4e4a35'); voll((a + c) / 2 + 1, b + 2, c - 3, d - 3, '#4e4a35'); },
  /* Gaslaterne, seit September 1939 aus; der Fuß ist weiß gestrichen, damit man nicht dagegenläuft */
  laterne43(k, [a, b, c, d], { INK, flaeche, rund }) { const x = (a + c) / 2, y = (b + d) / 2; flaeche(k, rund(x, y, 9, 9, 12), '#cfc9b8'); flaeche(k, rund(x, y, 6.4, 6.4, 10), INK); flaeche(k, rund(x, y, 4.4, 4.4, 8), '#4a4f4a'); flaeche(k, rund(x - 1, y - 1, 1.6, 1.6, 6), '#8f968f'); },
});

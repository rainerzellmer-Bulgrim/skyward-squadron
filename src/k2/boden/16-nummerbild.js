/* ===== ZU FUSS: Tank und Nieuport von oben, in Tusche =====
   Beide in eigenen Punkten gezeichnet, x zeigt nach vorn. Höhe und Schatten kommen aus der Karte (klotz). */
/* Mark II, seit April liegen geblieben: zwei Raupen um den ganzen Rumpf, Erker mit Kanone, Fahrerhaus vorn. Links ist die Kette gerissen und liegt ausgerollt dahinter */
function tankVonOben(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, INK = '#13110e', S1 = '#6d6955', S2 = '#5a5747', S3 = '#7c7762', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); }, kasten = (p, c, w = 2.6) => { feld(p, c); umriss(k, p.flatMap(q => [q, q]), w, 1, INK); };
  k.save(); k.translate(x, y); k.rotate(a);
  flaeche(k, rund(6, 4, 98, 62, 16).map(([A, B]) => [A + (R() - .5) * 16, B + (R() - .5) * 14]), 'rgba(16,15,13,.5)');
  /* ausgerollte Kette */
  for (let i = 0; i < 17; i++) { const u = -78 - i * 6.4, v = -30 - i * i * .16 + (R() - .5) * 2, w = -.05 * i * .16; k.save(); k.translate(u, v); k.rotate(w); feld([[-3, -9], [3, -9], [3, 9], [-3, 9]], INK); feld([[-1.9, -7.8], [1.9, -7.8], [1.9, 7.8], [-1.9, 7.8]], R() < .4 ? '#8a7f68' : S2); k.restore(); }
  /* Erker */
  for (const q of [-1, 1]) { const p = [[-22, 30], [26, 30], [20, 46], [-14, 46]].map(([u, v]) => [u, v * q]); kasten(p, S2); for (let i = 0; i < 6; i++) flaeche(k, rund(-14 + i * 7, 41 * q, 1.2, 1.2, 5), INK); strich(k, [[12, 38 * q], [44, 41 * q]], 7, 'gleich', INK); strich(k, [[12, 38 * q - .6], [43, 41 * q - .6]], 3.6, 'gleich', '#77736a'); }
  /* Rumpf */
  kasten([[-58, -18], [52, -18], [52, 18], [-58, 18]], S1); for (const u of [-34, -10, 14]) linie(k, u, -18, u, 18, 1.5, 'gleich', '#2a271f'); for (let i = 0; i < 34; i++) { const u = -54 + (i % 17) * 6.4, v = i < 17 ? -15.4 : 15.4; flaeche(k, rund(u, v, .95, .95, 5), '#26231c'); }
  kasten([[32, -13], [56, -11], [56, 11], [32, 13]], S3); for (const v of [-5, 5]) feld([[50, v - 2.6], [55, v - 2.4], [55, v + 2.4], [50, v + 2.6]], INK); kasten([[-6, -8], [8, -8], [8, 8], [-6, 8]], S2, 1.8); strich(k, [[-20, 6], [-46, 8]], 6, 'gleich', INK); strich(k, [[-20, 5.4], [-45, 7.4]], 3, 'gleich', '#6b4a35');
  /* Raupen */
  for (const q of [-1, 1]) { const v0 = q * 18, v1 = q * 32, lo = Math.min(v0, v1), hi = Math.max(v0, v1); feld([[-78, lo - 1.6], [76, lo - 1.6], [80, lo + 3], [80, hi - 3], [76, hi + 1.6], [-78, hi + 1.6], [-82, hi - 3], [-82, lo + 3]], INK); for (let u = -78; u < 76; u += 6.4) { if (q < 0 && u < -34 + R() * 6) { feld([[u + .8, lo + 1], [u + 5.6, lo + 1], [u + 5.6, hi - 1], [u + .8, hi - 1]], '#3a372e'); flaeche(k, rund(u + 3, (lo + hi) / 2, 2.6, 2.6, 7), '#6a6553'); continue; } feld([[u + .8, lo + .8], [u + 5.6, lo + .8], [u + 5.6, hi - .8], [u + .8, hi - .8]], R() < .3 ? '#837a62' : R() < .5 ? S3 : S1); linie(k, u + 3.2, lo + 2, u + 3.2, hi - 2, .9, 'gleich', '#2a271f'); } }
  /* Volltreffer: ein aufgerissenes Loch, Ruß, Rost */
  flaeche(k, rund(-36, -6, 15, 12, 11).map(([A, B]) => [A + (R() - .5) * 9, B + (R() - .5) * 8]), 'rgba(18,16,13,.75)'); const l = rund(-36, -5, 8, 6.4, 9).map(([A, B]) => [A + (R() - .5) * 5, B + (R() - .5) * 5]); flaeche(k, l, '#0b0a09'); for (const [A, B] of l) if (R() < .7) strich(k, [[A, B], [-36 + (A + 36) * 1.5, -5 + (B + 5) * 1.5]], 1.6, 'spitz', '#9a8f76');
  for (let i = 0; i < 7; i++) flaeche(k, rund(-50 + R() * 90, -14 + R() * 28, 2 + R() * 4, 1 + R() * 2, 7), 'rgba(110,66,40,.4)'); k.restore();
}
/* Nieuport 17 mit englischen Zeichen: schmaler Unterflügel, breiter Oberflügel, der Sporn abgeknickt, sodass das Seitenruder flach liegt. Darauf die Nummer */
function wrackNieuport(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, INK = '#14120f', T = '#a3a08f', T2 = '#8b8878', RIPPE = '#55524a', BLAU = '#36435a', WEISS = '#cbc5b1', ROT = '#8a3b2a', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); }, wack = (p, n) => p.map(([A, B]) => [A + (R() - .5) * n, B + (R() - .5) * n]);
  const ring = (u, v, r) => { for (const [f, c] of [[1.12, INK], [1, BLAU], [.68, WEISS], [.34, ROT]]) flaeche(k, rund(u, v, r * f, r * f, 12), c); };
  const fl = (l, t, riss) => { const p = [[t * .5, 0], [t * .54, l * .86], [t * .3, l], [-t * .42, l * .98], [-t * .5, l * .84], [-t * .46, 0]]; feld(p.map(([u, v]) => [u * 1.12, v * 1.015]), INK); feld(p.map(([u, v]) => [u * .94, v * .985]), T); for (let v = 6; v < l * .95; v += 7) linie(k, -t * .42, v, t * .45, v + (R() - .5), 1, 'gleich', RIPPE); linie(k, t * .26, 1, t * .26, l * .93, 1.4, 'gleich', '#403d36'); linie(k, -t * .16, 1, -t * .16, l * .93, 1.1, 'gleich', '#403d36'); for (const [u, v, r] of riss) { flaeche(k, wack(rund(u, v, r, r * 1.4, 9), r * .7), '#181613'); for (let i = -1; i < 2; i++) linie(k, u - r, v + i * 5, u + r, v + i * 5, 1, 'gleich', '#7a6b52'); } };
  k.save(); k.translate(x, y); k.rotate(a); k.scale(1.45, 1.45);
  flaeche(k, wack(rund(26, 0, 34, 30, 14), 12), 'rgba(14,13,12,.66)');
  /* Unterflügel, schmal, einer weggebrochen */
  k.save(); k.translate(4, 7); k.rotate(.1); fl(46, 9, [[1, 30, 4]]); k.restore(); k.save(); k.translate(6, -38); k.rotate(1.05); k.scale(1, -1); fl(34, 9, []); k.restore();
  /* Rumpf, silbergrau, dann der Oberflügel, nach vorn gerutscht */
  const ru = [[32, -7], [34, 0], [32, 7], [14, 8], [-16, 5.4], [-46, 2.2], [-46, -2.2], [-16, -5.4], [14, -8]]; flaeche(k, ru.map(([u, v]) => [u * 1.04, v * 1.16]), INK); flaeche(k, ru.map(([u, v]) => [u * .98, v * .86]), T2); for (const u of [-36, -27, -18]) linie(k, u, -4.4, u, 4.4, 1, 'gleich', RIPPE); ring(-26, 0, 4.4);
  flaeche(k, rund(-7, 0, 7, 5.8, 9), INK); umriss(k, rund(-7, 0, 7.6, 6.4, 10), 2, 1, '#6d4a34'); flaeche(k, [[-12, -4], [-3, -4.6], [-1, 1], [-4, 4.6], [-11, 3.6]], '#5b4230'); /* die Lederjacke */ linie(k, -9, -3, -6, 3, 1, 'gleich', '#2a1d14');
  /* Motorhaube, vom Aufschlag gedrückt, mit dem Loch von unten */
  flaeche(k, wack(rund(30, 0, 10, 10, 11), 3), INK); flaeche(k, wack(rund(29, 0, 8, 8.4, 11), 3), '#5f5d57'); flaeche(k, wack(rund(30.5, 4.6, 4, 3.4, 8), 2.4), '#0b0a09'); for (let i = 0; i < 5; i++) { const w = i * 1.25; strich(k, [[30.5 + Math.cos(w) * 3.4, 4.6 + Math.sin(w) * 3], [30.5 + Math.cos(w) * 7, 4.6 + Math.sin(w) * 6]], 1.2, 'spitz', '#a49e8c'); } strich(k, [[37, 0], [41, 13], [38, 24]], 5.4, 'an', INK); strich(k, [[37, 0], [40.4, 12.4], [37.8, 22]], 3, 'an', '#7a6243');
  k.save(); k.translate(19, -5); k.rotate(.36); k.scale(1, -1); fl(56, 17, [[3, 18, 6]]); ring(0, 42, 7.2); k.restore(); k.save(); k.translate(16, 9); k.rotate(-.14); fl(58, 17, [[-2, 24, 5], [4, 52, 4]]); ring(0, 40, 7.2); k.restore();
  for (const [u, v, A, B] of [[12, 8, 10, 32], [16, -8, 30, -30], [-3, -6, -8, -26]]) linie(k, u, v, A, B, 1, 'gleich', '#1a1815');
  /* Leitwerk: Höhenflosse, das runde Seitenruder liegt flach daneben, Streifen blau, weiß, rot */
  for (const q of [-1, 1]) { const p = [[-38, 2 * q], [-41, 19 * q], [-47, 20 * q], [-51, 13 * q], [-50, 2 * q]]; feld(p.map(([u, v]) => [-44 + (u + 44) * 1.2, v * 1.06]), INK); feld(p, T); for (const v of [6, 11, 16]) linie(k, -49, v * q, -40, v * q, .9, 'gleich', RIPPE); }
  k.save(); k.translate(-58, 8); k.rotate(.35); const sr = rund(0, 0, 10.5, 9.4, 14); flaeche(k, sr.map(([A, B]) => [A * 1.12, B * 1.14]), INK); k.beginPath(); sr.forEach(q => k.lineTo(...q)); k.closePath(); k.save(); k.clip(); k.fillStyle = BLAU; k.fillRect(-12, -11, 8, 22); k.fillStyle = WEISS; k.fillRect(-4, -11, 8, 22); k.fillStyle = ROT; k.fillRect(4, -11, 8, 22); k.restore();
  linie(k, 0, 0, 12, -7, 1.6, 'gleich', INK); k.restore(); k.restore();
}

/* ===== FLIEGEN: Antwortknöpfe, Brände, Schaufeln, X-Verfahren, Himmelbett, Ringbuch, Sperrballone =====
   Regeln für die Jahre 1939 bis 1941, ohne Browser lauffähig. Gezeigt wird alles in 14-blitzbild.js.
   Am Flug (D):
     schaufel { n, zone(x, y) }   Brandstäbe werden aus der Ladetür geschaufelt, sobald „schaufeln an“ gilt und die Maschine ruhig liegt. Jede Schaufel fällt für sich, der Wind trägt sie, wo sie liegen bleibt, wächst ein Feuer. zone sagt, was dort steht; gezählt wird als feuer_<zone>
     blindrauch 1     Wer durch eine Rauchsäule fliegt, sieht nichts
     xg { a [x, y], k, breit, quer { weser, rhein, oder, elbe } }  X-Verfahren: a ist der Abwurfpunkt, k der Kurs des Leitstrahls, breit seine halbe Breite in Metern, quer die Abstände der vier Querstrahlen vor dem Abwurfpunkt. Bei Oder drückt jemand die Uhr, bei Elbe noch einmal; dann läuft der Zeiger zurück, und bei null fallen die Bomben von selbst
     leit { wer, wen, takt }      Die Stimme vom Boden führt an wen heran: „Lisa“ links, „Rolf“ rechts, je zehn Grad, „Marie“ die Entfernung
     ringbuch [Blatt, …]          Karten zum Aufklappen: { typ, zeilen } oder { karte [x0, y0, x1, y1], namen [[Name, x, y], …] }. Der Knopf blättert
   Auf der Karte: sperrballon x y Höhe. Das Stahlseil sieht man spät
   An fremden Maschinen: glueh 1  bei Nacht sieht man nur ihre Auspuffflammen, und nur von hinten
   Wörter für das Drehbuch — tu: wahl a TEXT|b TEXT|… (bis zu vier Knöpfe übereinander, jeder meldet sich als „taste a“) · wahl weg · brennt x y 1.2 (ein Feuer dieser Größe) · schaufeln an|aus · stimme an|aus (Bodenstelle) · glut x y 1.4 (Feuerschein am Horizont) · glut weg · blaetter (Ringbuch zu)
     wann: uhrlaeuft · uhrfaellt (die Bomben sind von selbst gefallen) · aufxstrahl 5 (so viele Sekunden im Dauerton) · imrauch · ruhig 2 (so lange liegt sie schon ruhig) · kabel (ein Ballonseil gestreift) */
const RUHIG40 = [.2, 2.4];
/* Wie dicht ist der Rauch hier? Jede Säule neigt sich mit dem Wind */
function rauchdicht(S, x, y, h) {
  let s = 0; const mk = S.K.k || 1, q = (X, Y, n0) => { const n = n0 * mk; return q1(X, Y, n); }, q1 = (X, Y, n) => { const H = 46 * n; if (h > H * 1.25 + 20) return; const u = lage(h / H, 0, 1), t = 18 * n * u, X2 = X + Math.sin(S.wind.a) * S.wind.w * t * .8, Y2 = Y + Math.cos(S.wind.a) * S.wind.w * t * .8, r = (5 + 15 * u) * n * .8; const d = weg_(x, y, X2, Y2); if (d < r) s = Math.max(s, 1 - d / r); };
  for (const [X, Y, n = 1] of S.D.rauch || []) if (n > 1.5) q(X, Y, n); for (const b of S.brand || []) q(b.x, b.y, b.g); return s;
}
const brenne = (S, x, y, g) => { const B = S.brand ??= [], b = B.find(b => weg_(b.x, b.y, x, y) < 85 * (S.K.k || 1)); if (b) { b.ziel = Math.min(4.2, b.ziel + g * .6); return b; } const n = { x, y, g: .2, ziel: g, t: S.t }; B.push(n); if (B.length > 16) B.shift(); return n; };
function schaufelTick(S, dt) {
  const D = S.D.schaufel, p = S.p; if (D) { S.stapel ??= D.n; if (S.schauf && S.stapel > 0 && !p.boden && !p.bruch) { if (S.ruhe > .7) { S.schz = (S.schz || 0) + dt; if (S.schz > .55) { S.schz = 0; S.stapel--; const c = Math.cos(p.k), s = Math.sin(p.k); (S.stab ??= []).push({ x: p.x + c * 2 - s * 3, y: p.y - s * 2 - c * 3, h: p.h - 1, vx: s * p.v + c * 4 + (p.wx || 0), vy: c * p.v - s * 4 + (p.wy || 0), vz: 0 }); er(S, 'schaufel'); } } } }
  for (const b of S.stab || []) { b.vz = Math.max(-46, b.vz - G * dt); b.vx = misch_(b.vx, Math.sin(S.wind.a) * S.wind.w, dt * .35); b.vy = misch_(b.vy, Math.cos(S.wind.a) * S.wind.w, dt * .35); b.x += b.vx * dt; b.y += b.vy * dt; b.h += b.vz * dt; if (b.h <= 0) { b.weg = 1; const z = D?.zone(b.x, b.y, S) || 'nichts'; S.zahl['feuer_' + z] = (S.zahl['feuer_' + z] || 0) + 1; er(S, 'brandstab', { x: b.x, y: b.y, h: 0 }); if (z !== 'fluss') brenne(S, b.x, b.y, .55); } }
  if (S.stab) S.stab = S.stab.filter(b => !b.weg); for (const b of S.brand || []) b.g = misch_(b.g, b.ziel, Math.min(1, dt * .16));
}
/* ----- X-Verfahren ----- */
const QUER40 = ['weser', 'rhein', 'oder', 'elbe'];
function xTick(S, dt) {
  const q = S.D.xg, p = S.p; if (!q || S.xaus) { if (S.xg) S.xg.an = 0; return; } const X = S.xg ??= { ph: 0, da: {}, dauer: 0 }, k = q.k * RAD, dx = p.x - q.a[0], dy = p.y - q.a[1], l = -(dx * Math.sin(k) + dy * Math.cos(k)), quer = dx * Math.cos(k) - dy * Math.sin(k), alt = X.l ?? l; X.an = 1; X.l = l; X.quer = quer; X.art = p.boden ? '' : Math.abs(quer) < q.breit ? 'dauer' : Math.abs(quer) > 1500 ? '' : quer > 0 ? 'striche' : 'punkte';
  if (X.art === 'dauer') { X.dauer += dt; S.zahl.xdauer = (S.zahl.xdauer || 0) + dt; } else X.dauer = 0; for (const n of QUER40) if (!X.da[n] && alt > q.quer[n] && l <= q.quer[n]) { X.da[n] = S.t; X.klang = [n, S.t]; er(S, 'quer_' + n); }
  if (X.ph === 0 && X.da.oder !== undefined) { S.knopf ??= { k: 'uhr1', t: 'UHR DRÜCKEN' }; X.ph = 1; } if (X.ph === 1 && (S.er.taste_uhr1 !== undefined || S.t - X.da.oder > 1.8)) { S.knopf = null; X.t1 = S.t; X.l1 = l; X.sp1 = S.t - X.da.oder; X.ph = 2; er(S, 'uhran'); }
  if (X.ph === 2 && X.da.elbe !== undefined && !X.f2) { X.f2 = 1; S.knopf = { k: 'uhr2', t: 'UHR DRÜCKEN' }; } if (X.ph === 2 && X.f2 && (S.er.taste_uhr2 !== undefined || S.t - X.da.elbe > 1.8)) { S.knopf = null; X.t2 = S.t; X.sp2 = S.t - X.da.elbe; X.ph = 3; X.soll = (X.t2 - X.t1) * q.quer.elbe / Math.max(1, q.quer.oder - q.quer.elbe); er(S, 'uhrzurueck'); }
  if (X.ph === 3 && S.t - X.t2 >= X.soll) { X.ph = 4; X.fehl = [l, quer]; S.zahl.xfehl = Math.round(Math.hypot(l, quer)); er(S, 'uhrfaellt'); er(S, 'ton', { k: 'klack' }); }
}
/* ----- Himmelbett: Der Jägerleitoffizier sieht zwei Lichtpunkte auf einer Glasplatte ----- */
function leitTick(S, dt) {
  const L = S.D.leit; if (!L || !S.stimme) return; const p = S.p, z = S.andere[L.wen]?.p; if (!z || z.ende || z.bruch || p.boden || p.bruch) return; const d = raum(S, p, z), t = Math.min(26, d / Math.max(20, p.v)), X = z.x + Math.sin(z.k) * z.v * t * .85, Y = z.y + Math.cos(z.k) * z.v * t * .85, w = winkel(kursZu(p, X, Y) - p.k) / RAD, soll = ((p.k / RAD + w) % 360 + 360) % 360; S.kursm = soll; S.stz40 = (S.stz40 ?? 0) - dt; if (S.stz40 > 0 || S.rufe.some(r => r.wer !== L.wer && S.t - r.zeit < 2.4)) return; S.stz40 = L.takt || 6;
  const n = Math.min(12, Math.round(Math.abs(w) / 10)), hh = hoehe(S, z) - hoehe(S, p), km = d / 1000, W = ['einmal', 'einmal', 'zwomal', 'dreimal', 'viermal', 'fünfmal', 'sechsmal', 'siebenmal', 'achtmal', 'neunmal', 'zehnmal', 'elfmal', 'zwölfmal'][n];
  mach(S, `sag ${L.wer} ${n < 1 ? 'Kurs gut' : W + (w < 0 ? ' Lisa' : ' Rolf')}. Marie ${km < 1 ? 'null Komma ' + ['null', 'eins', 'zwo', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'][Math.floor(km * 10)] : km < 10 ? km.toFixed(1).replace('.', ',') : Math.round(km)}${Math.abs(hh) < 14 ? '' : hh > 0 ? '. Höher' : '. Tiefer'}.`);
}
function ballonTick(S) { const p = S.p; if (S.ballonk !== S.K) { S.ballonk = S.K; S.ballonl = S.K.dinge.filter(d => d.art === 'sperrballon'); } if (!S.ballonl.length || p.boden || p.bruch) return; const h = hoehe(S, p); for (const b of S.ballonl) if (h < S.K.hoch(b.x, b.y) + Math.min(1500, b.hoehe * (S.K.k || 1)) && weg_(b.x, b.y, p.x, p.y) < p.m.spann * .42 && !S.kabel) { S.kabel = S.t; p.lahm = .5; p.trimm = (b.x - p.x) * Math.cos(p.k) - (b.y - p.y) * Math.sin(p.k) > 0 ? .16 : -.16; er(S, 'kabel'); er(S, 'ton', { k: 'f_saite' }); er(S, 'ton', { k: 'f_riss' }); } }
function blitzTick(S, E, dt) {
  const p = S.p, D = S.D; if (E.wahl !== undefined && S.wahlk && !S.wahlk[0].fern) { const w = typeof E.wahl === 'number' ? S.wahlk[E.wahl] : S.wahlk.find(q => q.k === E.wahl); if (w) { er(S, 'taste_' + w.k); S.wahlk = null; } } if (E.blatt && D.ringbuch) { S.blatt40 = ((S.blatt40 || 0) + 1) % (D.ringbuch.length + 1); S.zahl.blatt = (S.zahl.blatt || 0) + 1; }
  S.ruhe = !p.boden && !p.bruch && Math.abs(p.q) < RUHIG40[0] && Math.abs(p.vz) < RUHIG40[1] ? (S.ruhe || 0) + dt : 0; if (D.schaufel || S.stab || S.brand) schaufelTick(S, dt); if (D.xg) xTick(S, dt); if (D.leit) leitTick(S, dt); ballonTick(S);
  if (D.blindrauch) { S.qualm = misch_(S.qualm || 0, p.boden ? 0 : rauchdicht(S, p.x, p.y, p.h), Math.min(1, dt * 3)); if (S.qualm > .12) { S.sicht = misch_(1400, 60, Math.min(1, S.qualm * 1.3)); S.qualmw = 1; } else if (S.qualmw) { S.sicht = 0; S.qualmw = 0; } }
}
function blitzMach(S, w, r, n, rest) {
  switch (w) {
    case 'wahl': S.wahlk = r[0] === 'weg' ? null : rest.split('|').map(q => { const i = q.indexOf(' '); return { k: q.slice(0, i), t: q.slice(i + 1) }; }); return 1; case 'brennt': { const b = brenne(S, n[0], n[1], n[2] || 1); if (n[3]) b.g = b.ziel; return 1; }
    case 'schaufeln': S.schauf = r[0] === 'an' ? 1 : 0; return 1; case 'stimme': S.stimme = r[0] === 'an' ? 1 : 0; S.stz40 = 1.2; if (!S.stimme) S.kursm = undefined; return 1; case 'glut': S.glut40 = r[0] === 'weg' ? null : n; return 1; case 'blaetter': S.blatt40 = 0; return 1; case 'xg': S.xaus = r[0] === 'aus' ? 1 : 0; if (r[0] === 'neu') S.xg = undefined; return 1;
  }
}
function blitzGilt(S, w, r, n) { switch (w) { case 'uhrlaeuft': return (S.xg?.ph || 0) >= 2; case 'uhrfaellt': return S.er.uhrfaellt !== undefined; case 'aufxstrahl': return (S.xg?.dauer || 0) >= n[0]; case 'imrauch': return (S.qualm || 0) > .35; case 'ruhig': return (S.ruhe || 0) >= n[0]; case 'kabel': return S.kabel !== undefined; } }

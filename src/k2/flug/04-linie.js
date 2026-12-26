/* ===== FLIEGEN: Blindflug, Aufwind, Rauchschrift, Katapult, Flattern =====
   Regeln für die Jahre 1924 bis 1932, ohne Browser lauffähig. Gezeigt wird alles in 14-linienbild.js.
   Am Flug (D):
     wende 1      Wendezeiger und Libelle sind eingebaut · vario 1 ein Variometer (steigt oder sinkt, m/s)
     decke [m, d] Wolkenuntergrenze über dem Nullpunkt der Karte und wie dick der Übergang ist. Wer hineinsteigt, sieht nichts mehr
     aufwind [[x, y, r, w, von, bis], …] Aufwindschläuche: Halbmesser, Stärke in der Mitte in m/s, von welcher bis zu welcher Höhe über der Karte. Ringsum sinkt die Luft ein wenig
     schrift [{ wort, x, y, h, l }, …] Buchstaben aus Rauch: l ist ihre Höhe in Metern. Von unten soll man sie lesen, darum stehen sie von oben gesehen verkehrt herum. raucht 1 zeigt den Knopf dafür
   Wörter für das Drehbuch — tu: blind an|weg · decke 180 60|weg · rampe name dx dy dz grad (die Maschine sitzt auf dem Schlitten, name - heißt: dx dy sind Karte) · schuss 29 1.1 (Endfahrt in m/s, Sekunden) · schreib 0 (dieses Wort ist dran)|weg · rauch aus|weg · aufwind an|aus
     wann: geschrieben 3 (so viele Buchstaben des Wortes stehen) · drin (steckt in der Wolke) · schief 25 (so stark hängt sie wirklich) · schwingt .6 (so weit flattert der Flügel, bei 1 bricht er) */

/* ----- Blind: Das Innenohr meldet nur, was sich ändert. Wer lange genug schräg hängt, fühlt sich gerade. Zieht er sie gerade, fühlt es sich schief an -----
   S.gef ist die gefühlte Schräglage. Das Bild zeigt sie, der Zeiger zeigt die Wahrheit */
const OHR = 5.5;
function blindTick(S, dt) {
  const p = S.p, D = S.D, K = S.K; let d = S.blindan ? 1 : 0; if (S.dk) { const z = p.h + K.hoch(p.x, p.y); d = Math.max(d, lage((z - S.dk[0]) / S.dk[1], 0, 1)); S.luftig = S.dk[0] - z; }
  S.blind = misch_(S.blind || 0, p.boden || p.bruch ? 0 : d, Math.min(1, dt * 1.6)); if (S.dk || S.blindan) S.sicht = S.blind > .03 ? misch_(D.weit || 2000, 70, S.blind ** .5) : S.dksicht || 0; else if (S.blindwar) S.sicht = 0; S.blindwar = !!(S.dk || S.blindan);
  const dq = p.q - (S.qalt ?? p.q); S.qalt = p.q; S.gef = ((S.gef ?? p.q) + dq) * Math.exp(-dt / OHR * (S.blind > .4 ? 1 : 0)); if (S.blind < .4) S.gef = misch_(S.gef, p.q, Math.min(1, dt * 2.5));
  const dk = winkel(p.k - (S.kblind ?? p.k)) / (dt || 1); S.kblind = p.k; S.wende_ = misch_(S.wende_ || 0, dk, Math.min(1, dt * 5)); S.kugel = misch_(S.kugel || 0, lage((p.sx || 0) * .5 - (p.trimm || 0) * 1.4 + .05 * Math.sin(S.t * 2.3), -1, 1), Math.min(1, dt * 3));
  if (S.blind > .55 && S.auto.art === 'los') { S.zahl.blind = (S.zahl.blind || 0) + dt; S.zahl.kipp = Math.max(S.zahl.kipp || 0, Math.abs(p.q) / RAD); const s = D.trug ?? 1, t = S.t + (S.saat % 50); p.trimm = s * (.12 * Math.sin(t * .23) + .1 * Math.sin(t * .11 + 1.7)); S.trimmt = 1; if (Math.abs(p.q) / RAD > 30) S.zahl.spirale = (S.zahl.spirale || 0) + dt; else S.zahl.spirale = 0; } else if (S.trimmt) { p.trimm = 0; S.trimmt = 0; }
}

/* ----- Aufwind ----- */
function aufw_(W, x, y, z) { let w = 0; for (const [a, b, r, s, von = 0, bis = 1e4] of W) { const d = Math.hypot(x - a, y - b) / r; if (d > 2.6) continue; const h = lage((z - von) / 90 + .35, 0, 1) * lage((bis - z) / 120, 0, 1); w += (d < 1 ? s * (1 - d * d * .75) : s * .25 * Math.max(0, 1 - (d - 1) * 3) - .22 * s * Math.max(0, 1 - Math.abs(d - 1.7) / .8)) * h; } return w; }

/* ----- Rauchschrift: Striche in einem Kasten von 1 mal 1, x nach rechts, y nach oben, so wie man sie von unten liest ----- */
const ZUEGE = { I: [[.5, 0, .5, 1]], M: [[0, 0, 0, 1], [0, 1, .5, .35], [.5, .35, 1, 1], [1, 1, 1, 0]], H: [[0, 0, 0, 1], [0, .5, 1, .5], [1, 1, 1, 0]], T: [[0, 1, 1, 1], [.5, 1, .5, 0]], L: [[0, 1, 0, 0], [0, 0, 1, 0]], E: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [0, .5, .8, .5]], R: [[0, 0, 0, 1], [0, 1, 1, .8], [1, .8, 0, .5], [0, .5, 1, 0]], U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]], N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]], G: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, .45], [1, .45, .6, .45]], K: [[0, 0, 0, 1], [0, .45, 1, 1], [.3, .6, 1, 0]], B: [[0, 0, 0, 1], [0, 1, .85, .78], [.85, .78, 0, .52], [0, .52, 1, .26], [1, .26, 0, 0]], C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]], ' ': [] };
const BUCH_B = .58, BUCH_L = .4; // Breite und Lücke in Teilen der Höhe
/* Alle Striche eines Wortes auf der Karte: [[Buchstabe, x0, y0, x1, y1], …]. Gelesen wird von Süden nach Norden blickend, der Text läuft darum von oben gesehen nach Westen */
function wortstriche(w) { const o = []; let x = 0; [...w.wort].forEach((c, i) => { const b = c === 'I' ? .16 : BUCH_B; for (const [a, d, e, f] of ZUEGE[c]) { const X = u => w.x - (x + u * b) * w.l, Y = v => w.y + v * w.l; o.push([i, X(a), Y(d), X(e), Y(f)]); } x += b + BUCH_L; }); return o; }
function schreibNeu(S, i) { const w = S.D.schrift[i], st = wortstriche(w), P = []; st.forEach(([b, x, y, X, Y], s) => { const n = Math.max(2, Math.round(Math.hypot(X - x, Y - y) / 24)); for (let k = 0; k <= n; k++) P.push([b, s, x + (X - x) * k / n, y + (Y - y) * k / n, 0]); }); S.schr = { i, wort: w.wort, h: w.h, l: w.l, st, P, spur: [], quer: 0, n: 0 }; }
const stehtBuch = (R, b) => { const q = R.P.filter(p => p[0] === b); return q.filter(p => p[4]).length / (q.length || 1); };
function schreibTick(S, E, dt) {
  const R = S.schr, p = S.p; if (E.sack && S.auto.art === 'los' && S.D.raucht && !p.boden && !S.keinrauch) { S.raucht = S.raucht ? 0 : 1; er(S, S.raucht ? 'rauchan' : 'rauchaus'); } if (S.auto.art !== 'los' || p.boden || p.bruch) S.raucht = 0; if (!S.raucht) return; S.rz = (S.rz || 0) + dt; S.zahl.rauch = (S.zahl.rauch || 0) + dt; if (S.rz < .16) return; S.rz = 0; (S.rauchspur ??= []).push([Math.round(p.x), Math.round(p.y), Math.round(p.h), Math.round(S.t * 10) / 10]); if (S.rauchspur.length > 900) S.rauchspur.shift(); if (!R) return;
  let nah = 1e9; const r = R.l * .072; for (const q of R.P) { const d = Math.hypot(q[2] - p.x, q[3] - p.y); if (d < nah) nah = d; if (d < r) q[4] = 1; } if (nah > r * 1.7) R.quer += .16; R.spur.push([p.x, p.y]); let n = 0; for (let b = 0; b < R.wort.length; b++) if (stehtBuch(R, b) > .72) n++; else break; if (n > R.n) { R.n = n; er(S, 'buchstabe'); S.zahl.buch = (S.zahl.buch || 0) + 1; }
}

/* ----- Katapult und Gummiseil: Die Maschine sitzt fest, bis der Schuss kommt ----- */
function rampeTick(S, dt) {
  const p = S.p, f = p.fest, q = f.an === '-' ? null : S.figuren[f.an] || S.andere[f.an]?.p, k0 = q ? q.k || 0 : 0; if (f.v) f.t += dt; const u = f.v ? Math.min(1, f.t / f.d) : 0, weg = f.v ? .5 * f.v * f.d * u * u : 0, k = k0 + f.k, c = Math.cos(k0), s = Math.sin(k0); let X = q ? q.x + f.x * c + f.y * s : f.x, Y = q ? q.y - f.x * s + f.y * c : f.y;
  p.x = X + Math.sin(k) * weg; p.y = Y + Math.cos(k) * weg; p.h = f.h; p.k = k; p.q = 0; p.th = .06; p.g = 0; p.vz = 0; p.t += dt; p.boden = 0; p.v = f.v * u; p.rollt = p.v; p.an = S.gas && p.kraft > 0 && p.m.ps ? 1 : 0; p.dreh = misch_(p.dreh, p.an ? 1 : 0, Math.min(1, dt)); const [wx, wy] = windBei(S.wind, p.x, p.y, p.h, p.t); p.wx = wx; p.wy = wy;
  if (u >= 1) { delete p.fest; p.v = f.v + (q ? (q.v || 0) * Math.cos(winkel(k - k0)) : 0) - (wx * Math.sin(k) + wy * Math.cos(k)); p.g = .05; p.hoch = p.h; p.luft = 0; er(S, 'abgehoben'); er(S, 'frei_'); }
}

/* ----- Flattern: Ab einer bestimmten Fahrt schaukeln sich Fläche und Luft gegenseitig auf. Jede Sekunde darüber macht es schlimmer, darunter klingt es ab ----- */
function flattert(S, vk, dt, heftig = 1) { const p = S.p, d = (p.v - vk) / vk; S.flat = lage((S.flat || .004) + dt * (d > 0 ? (S.flat || .004) * (.75 + 13 * d) * heftig + .004 : -(S.flat || 0) * 1.5), .004, 1.2); if (S.flat > .05) { p.q += Math.sin(S.t * 38) * .02 * S.flat; if (S.flat > .12) S.fx.push({ art: 'ruettelt', x: p.x, y: p.y, h: p.h, u: S.flat * .7 }); } S.zahl.flat = Math.max(S.zahl.flat || 0, S.flat * 100); return S.flat; }

function linieTick(S, E, dt) { if (S.D.wende || S.D.decke || S.dk || S.blindan) blindTick(S, dt); if (S.D.raucht || S.schr) schreibTick(S, E, dt); }
function linieMach(S, w, r, n, rest) {
  switch (w) {
    case 'blind': S.blindan = r[0] === 'an' ? 1 : 0; return 1; case 'decke': S.dk = r[0] === 'weg' ? 0 : [n[0], n[1] || 50]; return 1;
    case 'rampe': S.p.fest = { an: r[0], x: n[1], y: n[2], h: n[3], k: (n[4] || 0) * RAD, t: 0, v: 0, d: 1 }; rampeTick(S, 0); return 1; case 'schuss': if (S.p.fest) { S.p.fest.v = n[0]; S.p.fest.d = n[1] || 1.1; er(S, 'schuss_'); } return 1;
    case 'schreib': if (r[0] === 'weg') S.schr = null; else schreibNeu(S, n[0]); return 1; case 'rauch': if (r[0] === 'weg') { S.rauchspur = []; } else { S.raucht = 0; S.keinrauch = 1; } return 1; case 'aufwind': S.wind = { ...S.wind, auf: r[0] === 'an' ? S.D.aufwind : 0 }; return 1;
  }
  return 0;
}
function linieGilt(S, w, r, n) { switch (w) { case 'geschrieben': return (S.schr?.n || 0) >= n[0]; case 'drin': return (S.blind || 0) > .6; case 'schief': return Math.abs(S.p.q) / RAD > n[0]; case 'schwingt': return (S.flat || 0) >= n[0]; } return undefined; }

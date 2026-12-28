/* ===== FLIEGEN: Physik =====
   Läuft ohne Browser. Welt: x nach Osten, y nach Norden, h Höhe über Grund, alles in Metern; Kurs k im Uhrzeigersinn ab Nord (Bogenmaß).
   Eine Maschine ist ein Punkt mit Auftrieb, Widerstand, Schub und Gewicht. Der Knüppel gibt eine Fluglage vor, Fahrt und Höhe folgen daraus: Wer zieht, tauscht Fahrt gegen Höhe,
   wer zu langsam wird, überzieht und sackt durch. Losgelassen fliegt sie von selbst geradeaus, ohne Motor im Gleitflug.
   Der Wind trägt die ganze Luft mit. Am Boden halten die Räder die Spur: Wer quer zum Wind aufsetzt, dem reißt es das Fahrwerk weg. */
const lage = (v, a, b) => v < a ? a : v > b ? b : v, misch_ = (a, b, t) => a + (b - a) * t, TAU_ = Math.PI * 2, winkel = a => { a = (a + Math.PI) % TAU_; return (a < 0 ? a + TAU_ : a) - Math.PI; };
const AS = 13 * RAD, A0_ = 3 * RAD; // Anstellwinkel beim Abreißen und Nullauftrieb

const neueMaschine = (id, o = {}) => ({ m: MASCHINEN[id], id, x: 0, y: 0, h: 0, k: 0, v: 0, g: 0, q: 0, n: 0, th: 0, // Ort, Kurs, Fahrt, Bahnwinkel, Querneigung, Lastvielfaches, Längsneigung
  boden: 1, an: 0, dreh: 0, kraft: 1, sx: 0, sy: 0, riss: 0, trimm: 0, bruch: 0, rollt: 0, vz: 0, spur: 0, t: 0, ...o });

/* Böen: ruhige Sinuswellen, je Welt anders. Liefert Wind in m/s: Ost, Nord, auf */
function windBei(W, x, y, h, t) {
  const f = Math.min(1.5, Math.max(.35, (Math.max(h, .5) / 10) ** .17)), b = W.boe || 0, s = t * .55 + x * .004 + y * .003, w = W.w * f * (1 + b * (.5 * Math.sin(s * 1.7) + .35 * Math.sin(s * 3.1 + 1.3)));
  const a = W.a + b * .25 * Math.sin(s * .9 + 2), auf = b * W.w * .22 * (Math.sin(s * 2.3 + .4) + .6 * Math.sin(s * 4.7)) * Math.min(1, h / 12); return [Math.sin(a) * w, Math.cos(a) * w, auf]; // a: wohin er weht
}

const SEE_ = { r: .07 }, LAND_ = { r: .5, hart: 1 }, rollt = (m, gr) => m.see ? gr === 'wasser' ? SEE_ : LAND_ : GRUND[gr] || GRUND.gras; // Schwimmer brauchen Wasser, Räder Land
/* E: { x -1…1 Querruder, y -1…1 Höhenruder (1 zieht), gas 0/1 }. W: { w, a, boe }. K: Karte (grund, hoch) */
/* Mensch ohne Flugzeug: erst der freie Fall, dann hängt er an sieben Metern Seide. auf 0…1 ist die Kappe, zu ab wann sie sich öffnet (Sekunden), dreh_ verdrehte Leinen. Am Gurt ziehen lässt sie rutschen, und sie pendelt */
function schwebt(p, E, W, K, dt) {
  p.t += dt; p.sx = misch_(p.sx, lage(E.x, -1, 1), Math.min(1, dt * 5)); p.sy = misch_(p.sy, lage(E.y, -1, 1), Math.min(1, dt * 5)); p.an = 0; p.dreh = 0; const [wx, wy] = windBei(W, p.x, p.y, p.h, p.t + (p.saat || 0)); p.wx = wx; p.wy = wy; p.kraft = 0; if (p.boden) { p.rollt = 0; p.v = 0; p.q = misch_(p.q, 0, dt * 4); p.th = misch_(p.th, 0, dt * 4); p.gelegt = Math.min(1, (p.gelegt || 0) + dt * .5); return p; }
  p.luft = (p.luft || 0) + dt; const zu = p.zu ?? 2.2; if (p.luft > zu && !(p.dreh_ > 0)) { if (!p.auf_) { p.auf_ = .02; if (p.er) p.er('schirmauf'); } p.auf_ = Math.min(1, p.auf_ + dt * 1.4); } if (p.dreh_ > 0) p.dreh_ -= dt * (.35 + Math.abs(p.sx) * 1.1);
  const u = p.auf_ || 0, soll = misch_(52, 5.6 + Math.max(0, Math.hypot(p.sx, p.sy) - .2) * 1.6, u); p.vz = p.vz > -soll ? Math.max(-soll, p.vz - G * dt) : misch_(p.vz, -soll, Math.min(1, dt * 2.6 * (.2 + u))); p.ex = misch_(p.ex ?? Math.sin(p.k) * p.v, (p.sx * Math.cos(p.k) + p.sy * Math.sin(p.k)) * 3.6 * u, Math.min(1, dt * (.25 + u * .9))); p.ey = misch_(p.ey ?? Math.cos(p.k) * p.v, (-p.sx * Math.sin(p.k) + p.sy * Math.cos(p.k)) * 3.6 * u, Math.min(1, dt * (.25 + u * .9)));
  p.pq = (p.pq || 0) + ((-p.q * 2.1 - p.sx * .5) * u - (p.pq || 0) * .5) * dt; p.q = u > .05 ? lage(p.q + p.pq * dt, -.7, .7) : p.q + dt * .8 * (1 - u); p.th = u > .05 ? misch_(p.th, -p.sy * .22 + .1 * Math.sin(p.t * 1.3), dt * 2) : misch_(p.th, -.9, dt); if (u <= .05) p.k += dt * .5; p.x += (p.ex + wx) * dt; p.y += (p.ey + wy) * dt; p.h += p.vz * dt; p.v = Math.hypot(p.ex, p.ey, p.vz); p.g = Math.atan2(p.vz, Math.hypot(p.ex, p.ey) + .01); p.rollt = Math.hypot(p.ex + wx, p.ey + wy); p.n = 1;
  if (p.h <= 0) { p.h = 0; const gr = K.grund(p.x, p.y); p.auf = { s: -p.vz, gr, t: p.t }; if (-p.vz > 11) return bricht(p, 'sturz', 3); p.gr = gr; p.wucht = -p.vz + Math.abs(p.q) * 5 + p.rollt * .25; p.boden = 1; p.g = 0; p.vz = 0; if (p.er) p.er('gelandet'); } return p;
}
function fliege(p, E, W, K, dt) {
  const m = p.m; if (m.schirm) return schwebt(p, E, W, K, dt); p.t += dt; p.sx = misch_(p.sx, lage(E.x, -1, 1), Math.min(1, dt * 7)); p.sy = misch_(p.sy, lage(E.y, -1, 1), Math.min(1, dt * 7));
  p.an = E.gas && p.kraft > 0 ? 1 : 0; // am Hang trägt der Wind nach oben (wz)
  p.dreh = misch_(p.dreh, p.an ? .35 + .65 * p.kraft : p.boden && !p.steht ? 0 : p.v > m.vs * .5 && !p.steht ? .22 : 0, Math.min(1, dt * (p.an ? m.hochlauf || 1.6 : m.hochlauf ? .5 : 1.1)));
  const wi = windBei(W, p.x, p.y, p.h, p.t + (p.saat || 0)), [wx, wy] = wi, wz = wi[2] + (K.D?.huegel ? ((K.hoch(p.x + 9, p.y) - K.hoch(p.x - 9, p.y)) * wx + (K.hoch(p.x, p.y + 9) - K.hoch(p.x, p.y - 9)) * wy) / 18 * Math.exp(-p.h / (K.D.hang || 45)) : 0) + (W.auf && !p.boden ? aufw_(W.auf, p.x, p.y, p.h + K.hoch(p.x, p.y)) : 0), sk = Math.sin(p.k), ck = Math.cos(p.k), schub = p.an ? Math.max(0, m.t0 - m.t1 * p.v) * p.kraft * lage((p.dreh - .3) / .5, 0, 1) : 0;
  p.wx = wx; p.wy = wy; const boden = h => h < m.spann * .6 ? .66 + .34 * lage(h / (m.spann * .6), 0, 1) : 1, cv = p.v / m.vs, tief = boden(p.h);
  const cNoetig = lage(1 / Math.max(.05, cv * cv * Math.cos(p.q)), 0, 1.25), aNoetig = cNoetig * (AS + A0_) - A0_;
  if (p.boden) {
    /* Rollen: Reibung, Seitenruder, abheben, sobald der Auftrieb das Gewicht trägt */
    const gr = K.grund(p.x, p.y), R = rollt(m, gr), gk = wx * sk + wy * ck, vg = p.v + gk; p.th = misch_(p.th, p.v > m.vs * .55 && p.sy <= .15 ? 1.5 * RAD : lage(5 + p.sy * 7, 2, 11.5) * RAD, Math.min(1, dt * 2.5));
    const al = p.th, c = lage((al + A0_) / (AS + A0_), 0, 1), auf = G * cv * cv * c, last = lage(1 - auf / G, 0, 1); let a = schub - m.d0 * p.v * p.v - (vg > .05 ? R.r * G * last + (p.an ? 0 : .95) : 0);; // ohne Gas liegt der Schwanz auf, und der Sporn bremst
    if (E.schieb) a += E.schieb; if (K.D?.huegel) a -= G * (K.hoch(p.x + sk * 2, p.y + ck * 2) - K.hoch(p.x - sk * 2, p.y - ck * 2)) / 4; // Läufer unter dem Gleiter, Gefälle
    p.v += a * dt; if (p.v + gk < 0) p.v = -gk; const v = Math.max(0, p.v + gk); p.rollt = v; p.g = 0; p.vz = 0; p.n = last;
    p.q = misch_(p.q, 0, Math.min(1, dt * 5)); const quer = wx * ck - wy * sk; p.k += (p.sx * lage(v / 7, 0, 1) * lage(1.5 - v / 40, .4, 1) * (p.an ? .75 : .55) - quer * .012 * lage(v / 10, 0, 1)) * dt; // Der Wind dreht die Nase zu sich
    p.x += sk * v * dt; p.y += ck * v * dt; p.h = 0; p.strecke = (p.strecke || 0) + v * dt;
    if (R.kipp && v > R.kipp + (p.mild || 0) * m.vs) bricht(p, 'ueberschlag', v / R.kipp); if (R.hart) bricht(p, gr, v / 6); if (p.klebt) p.th = 11 * RAD; if (auf > G * 1.02 && p.v > m.vs * .97 && !p.klebt) { p.boden = 0; p.h = .02; p.g = .5 * RAD; p.hoch = 0; p.luft = 0; if (p.er) p.er('abgehoben'); }
    return p;
  }
  /* In der Luft: Der Knüppel gibt den Bahnwinkel vor, die Zelle folgt mit Verzug */
  p.luft = (p.luft || 0) + dt; const vt = m.vs * (p.an ? 1.22 : 1.3), nase = -lage((vt - p.v) / m.vs * 1.7, 0, .34), wunsch = nase + (p.trimmy || 0) + (p.sy > 0 ? p.sy * (m.nick ? m.nick[0] : 15) : p.sy * (m.nick ? m.sanft && p.h < 26 ? misch_(17, m.nick[1], Math.max(0, p.h) / 26) : m.nick[1] : 17)) * RAD, th = p.nsoll !== undefined ? p.g + lage(p.nsoll / (cv * cv), -.4, 1.05) * (AS + A0_) - A0_ + (p.nsoll - Math.cos(p.g)) * G / p.v * m.traege * .55 : aNoetig * Math.cos(p.q) + wunsch;
  if (p.riss > 0) { p.riss -= dt; p.th = misch_(p.th, -16 * RAD, Math.min(1, dt * 1.7)); p.q += p.rissq * dt * (p.riss > .3 ? 1 : .2); } else p.th = misch_(p.th, th, Math.min(1, dt / (m.traege * .55)));
  const al = p.th - p.g, ab = al > AS * 1.08 || p.riss > 0, c = p.riss > 0 ? .55 : Math.min(lage((al + A0_) / (AS + A0_), -.5, 1.06), m.nmax ? (p.nsoll === undefined ? 3.4 : m.nmax) / (cv * cv) : 9), auf = G * cv * cv * c; p.al = al; p.n = auf / G;
  if (ab && p.riss <= 0 && p.v < m.vs * 1.08) { p.riss = 1.1; p.rissq = (Math.sin(p.t * 7.3) > 0 ? 1 : -1) * .5; if (p.er) p.er('ueberzogen'); }
  const dz = m.d0 * p.v * p.v + m.k * (p.n * p.n) / Math.max(20, p.v * p.v) * tief + (p.riss > 0 ? 1.2 : 0);
  p.v = Math.max(3, p.v + (schub + (E.schieb || 0) - dz - G * Math.sin(p.g)) * dt); p.g = lage(p.g + (auf * Math.cos(p.q) - G * Math.cos(p.g)) / Math.max(6, p.v) * dt, -(m.steil || 1.2), .8);
  if (p.riss <= 0) { const w = lage(cv - .75, .15, 1), qz = p.sx * m.quer * RAD * (p.lahm || 1) + p.trimm; p.q += (qz - p.q) * Math.min(1, dt / m.traege * w * 1.3) + (W.boe || 0) * W.w * .006 * Math.sin(p.t * 3.7 + p.x * .02) * Math.min(1, p.h / 10) * dt * 6; }
  p.k += auf * Math.sin(p.q) / Math.max(6, p.v * Math.cos(p.g)) * dt; const vh = p.v * Math.cos(p.g); p.vz = p.v * Math.sin(p.g) + wz; p.x += (sk * vh + wx) * dt; p.y += (ck * vh + wy) * dt; const boden0 = K.hoch(p.x, p.y), alt = p.bodenh ?? boden0; p.bodenh = boden0; p.h += p.vz * dt - (boden0 - alt); p.hoch = Math.max(p.hoch || 0, p.h); p.rollt = Math.hypot(sk * vh + wx, ck * vh + wy);
  const hind = K.stoesst(p.x, p.y, p.h, m.spann * .42); if (hind) { bricht(p, hind, 1.5 + p.v / 20); return p; }
  if (p.h <= 0) setztAuf(p, K, wx * ck - wy * sk);
  return p;
}
/* Aufsetzen: weich, hart mit Sprung, zu hart; schräg oder schiebend bricht das Fahrgestell */
function setztAuf(p, K, quer) {
  const m = p.m, s = -p.vz, gr = K.grund(p.x, p.y), R = rollt(m, gr), neig = Math.abs(p.q) / RAD; p.h = 0; p.auf = { s, quer: Math.abs(quer), v: p.v, x: p.x, y: p.y, t: p.t, gr, neig, luft: p.luft };
  if (R.hart) return bricht(p, gr, 1 + p.v / 20); if (s > m.hart * 1.75 || neig > 24 || p.th < -9 * RAD) return bricht(p, neig > 24 ? 'flaeche' : p.th < -9 * RAD ? 'kopfstand' : 'fahrwerk', s / m.hart); if (Math.abs(quer) > 6.2 && p.v > m.vs * .8) return bricht(p, 'ringel', Math.abs(quer) / 5);
  if (s > m.hart * .42 && p.v > m.vs * .82) { p.g = Math.min(.09, s * .42 / Math.max(8, p.v)); p.vz = 0; p.h = .03; p.sprung = (p.sprung || 0) + 1; if (p.er) p.er('sprung'); return; }
  if (p.v > m.vs * 1.12 && p.sy > -.1) { p.g = Math.max(0, p.g) * .2; p.h = .02; return; } // noch zu schnell: Sie schwebt weiter
  p.boden = 1; p.g = 0; p.vz = 0; if (p.er) p.er('gelandet');
}
function bricht(p, art, wucht) { if (p.bruch) return; p.bruch = lage(wucht, .3, 4); p.bruchart = art; p.an = 0; p.kraft = 0; if (p.er) p.er('bruch'); }
/* Trümmer und Wracks: rutschen aus und bleiben liegen */
function wrack(p, K, dt) {
  p.kippt = Math.min(1, (p.kippt || 0) + dt * 1.6); p.wv = Math.max(0, (p.wv ?? Math.min(30, p.rollt || p.v)) - 26 * dt); const v = p.rollt = p.wv; p.v = 0; if (p.h > 0) { p.fall = (p.fall || 0) + G * dt; p.h = Math.max(0, p.h - p.fall * dt); } p.x += Math.sin(p.k) * v * dt; p.y += Math.cos(p.k) * v * dt; p.dreh = Math.max(0, p.dreh - dt * 3);
  const a = p.bruchart, th = a === 'ueberschlag' || a === 'moor' ? -150 : a === 'kopfstand' ? -72 : a === 'wald' || a === 'baum' ? -38 : a === 'wasser' ? -22 : -14, q = a === 'flaeche' || a === 'ringel' ? 24 : a === 'fahrwerk' ? 11 : 6; p.th = misch_(p.th, th * RAD, Math.min(1, dt * 3.4)); p.q = misch_(p.q, q * RAD, Math.min(1, dt * 4));
}

/* Autopilot: hält Kurs, Höhe und Fahrt. Er fliegt die anderen Maschinen und die Probeflüge im Test. Liefert Knüppel und Gas */
function autopilot(p, z) {
  const E = { x: 0, y: 0, gas: 1 }, m = p.m; if (z.kurs !== undefined) { let f = winkel(z.kurs - p.k); if (Math.abs(f) > 2.9 && p.q) f = Math.abs(f) * Math.sign(p.q); E.x = lage(f * 2.1, -1, 1) * (z.eng ?? .8); }
  if (p.boden) { E.y = p.v > m.vs * .92 ? .55 : p.v > m.vs * .5 ? -.1 : .2; if (z.halt) { E.gas = 0; E.y = .8; } return E; }
  const dh = (z.h ?? 60) - p.h, steigt = lage(dh * .12, -3.4, m.steig * 1.05); let sy = lage((steigt - p.vz) * .16 + Math.asin(lage(steigt / Math.max(10, p.v), -.3, .3)) / (15 * RAD), -.9, .75); if (p.v < m.vs * 1.18) sy = Math.min(sy, (p.v / m.vs - 1.06) * 3); E.y = sy; if (z.gas !== undefined) E.gas = z.gas; return E;
}
const kursZu = (p, x, y) => Math.atan2(x - p.x, y - p.y);
/* Landung auf einen Punkt: Kurs halten, bis der Gleitweg reicht, Gas weg, gleiten, abfangen. Er fliegt nie höher, als er schon ist */
function landepilot(p, x, y, kurs) {
  const dx = x - p.x, dy = y - p.y, laengs = dx * Math.sin(kurs) + dy * Math.cos(kurs), quer = dx * Math.cos(kurs) - dy * Math.sin(kurs), m = p.m, gegen = -(p.wx || 0) * Math.sin(kurs) - (p.wy || 0) * Math.cos(kurs), z = { kurs: kurs + lage(quer / 90, -.6, .6) };
  if (p.boden) return autopilot(p, { ...z, halt: 1 }); const vor = m.vs * (m.motor === 'keiner' ? 2 : 6.5 - gegen * .5 + Math.max(0, m.e - 4.6) * (3.6 - gegen * .3)), gleit = m.e * .74 * lage(1 - gegen / (m.vs * 1.3), .4, 1.2), soll = Math.max(0, (laengs - vor) / gleit), hier = p.hier = Math.min(p.hier ?? Math.max(p.h, 25), Math.max(p.h, 25));
  const E = autopilot(p, { ...z, h: Math.min(hier, soll) }); if (soll > hier + 2) { E.gas = 1; return E; }
  E.gas = p.h < soll - 4 && p.h > 5 ? 1 : p.gasL && p.h < soll && p.h > 5 ? 1 : 0; p.gasL = E.gas; if (p.h < 4.2) { const s = p.h > .9 ? -.55 - p.h * .42 : -.42; E.y = lage((s - p.vz) * .75 + (m.vs * 1.18 - p.v) * .07, -.4, 1); E.x *= .5; } else if (!E.gas) E.y = lage((p.v - m.vs * (p.h > soll + 5 ? 1.55 : 1.3)) * .13, -.7, .3); return E;
}

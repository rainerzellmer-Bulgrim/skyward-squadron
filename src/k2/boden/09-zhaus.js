/* ===== ZU FUSS: Ein Haus mit zwei Türen (seit 1944) =====
   Ein Spital zwischen den Linien. Vorn kommen die einen herein, hinten die anderen, und beide wollen an die Fenster. Schießt jemand aus dem Haus, gilt es als Stellung, und dann fallen Granaten darauf. Ohne Browser lauffähig; das Bild steht in 19-zyhausbild.js.
     haus44 { innen [x0, y0, x1, y1], kern [x0, y0, x1, y1] (der Flur, dorthin sieht kein Fenster), raeume [[x0, y0, x1, y1], …], fenster [[x, y, seite n|s|w|o], …], kessel [x, y], pumpe [x, y], tisch [x, y], laken { n: [x, y], s: [x, y] },
              kranke [{ id, x, y, a (wohin der Kopf zeigt), s: 'd' oder 'p', bett: 1 (sonst liegt er auf der Erde), spaeter: 1 (kommt erst mit „bringt44“) }, …], verteilt { p: n, d: n } (so viele Pistolen stecken unter den Decken, jedes Mal woanders),
              trupps { id: { s, fenster (Nummer), weg [[x, y], …] (von draußen bis ans Fenster), leute [{ id, tracht, waffe }], will Satz, geht Satz } }, reden { d: [Sätze], p: [Sätze] } }
   Wer Kranke vom Fenster wegzieht, in den Flur, bringt sie in Sicherheit. Dort kommt auch die Ärztin zu ihnen, solange sie Wasser hat: Es geht ihnen langsam besser. Mit jemandem zu reden, der eine Waffe hat, geht umso schneller, je mehr von seinen eigenen Verwundeten im Haus liegen.
     wann: drin44 id · decken44 s (keine Pistole mehr unter den Decken dieser Seite) · uhraus44 · leer44 (niemand Bewaffnetes im Haus) · flur44 n · krank44 s n (so viele leben hier)
     tu:   uhr44 Sekunden Text · feuer44 seite Sekunden (alle so viele Sekunden eine Salve, 0 ist aus) · trupp44 trupp · raus44 trupp · decken44 s (sie sehen unter jede Decke; wer noch eine Pistole hat, wird geholt; setzt fund_ und fund2_) · bringt44 id · holt44 id · wasser44 n · verstreut44 s (die Pistolen dieser Seite) · hauszaehlt
   Meldet: hinein44, pistole44, versenkt44, wasser44, durst44, salve44, bett44 (ein Kranker ist getroffen), leer44 (ein Bett wird leer), granate44, laken44, hinaus44. */
const HAUSN_ = { n: [0, -1], s: [0, 1], w: [-1, 0], o: [1, 0] }, imKasten_ = (q, x, y, r = 0) => x > q[0] - r && x < q[2] + r && y > q[1] - r && y < q[3] + r;
function hausNeu(S) {
  const D = S.D.haus44; if (!D) return; const H = S.hs = { k: D.kranke.filter(q => !q.spaeter).map(q => ({ g: 1, w: 0, u: 0, l: 0, ...q })), f: { n: 0, s: 0, w: 0, o: 0 }, fz: { n: 5, s: 5, w: 5, o: 5 }, sa: [], loch: [], st: [], z: 0, treff: 0, wa: .8, dz: 0, lk: { n: 1, s: 1 }, last: '', zieh: '', uhr: null, geholt: 0, leer: 0, kessel: 0, raus: 0, gr: null, rn: 0 };
  streut44_(S, 'p'); return H;
}
/* Pistolen unter die Decken: jedes Mal andere Betten */
function streut44_(S, s) { const l = S.hs.k.filter(q => q.s === s && !q.tabu && (q.bett || s === 'd')); for (const q of l) q.w = q.u = 0; for (let n = S.D.haus44.verteilt[s] || 0; n > 0 && l.length; n--) l.splice(zuf(S) * l.length | 0, 1)[0].w = 1; }
const imHaus44_ = (S, q) => imKasten_(S.D.haus44.innen, q.x, q.y), imFlur44_ = (S, q) => imKasten_(S.D.haus44.kern, q.x, q.y, 6), krank44 = (S, s) => S.hs.k.filter(q => q.s === s && q.g > 0 && imHaus44_(S, q)).length;
/* Was die Hände gerade tun können */
function hausArbeit(S) {
  const H = S.hs, D = S.D.haus44, h = S.held, nah = (q, r) => Math.hypot(q[0] - h.x, q[1] - h.y) < r; if (H.zieh) return null;
  if (H.last === 'waffe') return nah(D.kessel, 84) ? { id: 'kessel_', x: D.kessel[0], y: D.kessel[1], dauer: .5, takt: .4, knopf: 'VERSENKEN', b: 'tropfen', nach: () => { H.last = ''; H.kessel++; fx(S, 'platsch44', ...D.kessel); regie(S, 'versenkt44'); } } : null;
  if (H.last === 'eimer') return nah(D.tisch, 78) ? { id: 'tisch_', x: D.tisch[0], y: D.tisch[1], dauer: .5, takt: .4, knopf: 'WASSER HIN', b: 'tropfen', nach: () => { H.last = ''; H.wa = 1; fx(S, 'platsch44', ...D.tisch); regie(S, 'wasser44'); } } : null;
  for (const T of H.st) { if (T.z === 'geht') continue; const m = T.l.find(m => abst(m, h) < 58 && imHaus44_(S, m)); if (m) { const n = Math.min(3, krank44(S, T.s)), o = S.w.haus_ohne ? T.s === 'p' ? .72 : 1.1 : T.s === 'p' ? 1.25 : .9; return { id: 'reden_' + T.id, x: m.x, y: m.y, dauer: (6.4 - n * 1.35) * o, takt: 1.5, knopf: 'HINAUS!', b: 'ruf', nach: () => { hinaus44_(S, T); H.raus++; regie(S, 'hinaus44'); } }; } }
  const q = H.k.filter(q => q.g > 0 && !q.u && imHaus44_(S, q) && (q.s === 'p' || S.w.wende_) && Math.hypot(q.x - h.x, q.y - h.y) < 46).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
  if (q && S.w.decken_) return { id: 'decke_' + q.id + (S.w.wende_ ? 2 : ''), x: q.x, y: q.y, dauer: 1.1, takt: .5, knopf: 'UNTER DIE DECKE', b: 'hand', nach: () => { q.u = 1; if (q.w === 1) { q.w = 2; H.last = 'waffe'; fx(S, 'eisen', q.x, q.y); regie(S, 'pistole44'); } else fx(S, 'kleid', q.x, q.y); } };
  if (nah(D.pumpe, 56) && H.wa < .8) return { id: 'pumpe_', x: D.pumpe[0], y: D.pumpe[1], dauer: 2, takt: .62, laut: 0, knopf: 'PUMPEN', b: 'tropfen', nach: () => { H.last = 'eimer'; fx(S, 'platsch44', ...D.pumpe); } };
  for (const s of ['n', 's']) if (!H.lk[s] && nah(D.laken[s], 60)) return { id: 'laken_' + s, x: D.laken[s][0], y: D.laken[s][1], dauer: 1.8, takt: .5, knopf: 'LAKEN HOCH', b: 'heben', nach: () => { H.lk[s] = 1; fx(S, 'kleid', ...D.laken[s]); regie(S, 'laken44'); } };
  return null;
}
function hinaus44_(S, T) { if (T.z === 'geht') return; T.z = 'geht'; T.i = T.weg.length - 2; const m = T.l[0], t = S.D.haus44.trupps[T.id].geht; if (t) S.rufe.push({ wer: m.id, t, zeit: S.t + .2, d: 1.4 + t.length * .06, wichtig: 1 }); }
/* Der Griff an Bett oder Mantelkragen */
const ziehbar44 = S => { const H = S.hs, h = S.held; return H.zieh ? H.k.find(q => q.id === H.zieh) : H.last ? null : H.k.filter(q => q.g > 0 && Math.hypot(q.x - h.x, q.y - h.y) < 52 && (S.w.betten_ || !q.bett)).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0]; };
function bettRuf(S) { const H = S.hs, q = ziehbar44(S); if (H.zieh) { H.zieh = ''; if (q) { fx(S, 'kleid', q.x, q.y); if (!q.bett && imHaus44_(S, q)) { q.bett = 1; q.stroh = 1; } } return; } if (q) { H.zieh = q.id; S.tut = ''; S.held.liegt = 0; fx(S, 'kleid', q.x, q.y); } }
const hausFuss = (S, v) => { const H = S.hs, q = H.zieh && H.k.find(q => q.id === H.zieh); return q ? Math.min(v, q.bett ? 56 : 50) : H.last === 'eimer' ? Math.min(v, 78) : v; };
/* Ein Schuss durchs Fenster: Linie von draußen bis zur ersten Wand */
function quer44_(S, F, sa) {
  const [x, y, s] = F, [nx, ny] = HAUSN_[s], o = zuf2(S) * 32, w = zuf2(S) * .2, dx = -nx * Math.cos(w) - ny * Math.sin(w), dy = -ny * Math.cos(w) + nx * Math.sin(w), X = x + ny * o, Y = y + nx * o; let l = 22; while (l < 330 && !S.karte.fest(X + dx * l, Y + dy * l)) l += 8;
  const h = S.held, an = (q, r) => { const u = (q.x - X) * dx + (q.y - Y) * dy; return u > 0 && u < l && Math.abs((q.x - X) * dy - (q.y - Y) * dx) < r; }; fx(S, 'quer44', X, Y, { x0: X - dx * 260, y0: Y - dy * 260, x1: X + dx * l, y1: Y + dy * l }); if (S.hs.loch.length < 90) S.hs.loch.push([Math.round(X + dx * l), Math.round(Y + dy * l)]);
  if (!h.tot && h.hoch > 9 && an(h, 11)) treffer(S, h, 1, { a: Math.atan2(dy, dx), x: h.x, y: h.y }); for (const q of S.hs.k) if (q.g > 0 && !sa.wer.includes(q.id) && an(q, 15)) { sa.wer.push(q.id); verletzt44_(S, q, .3); }
}
function verletzt44_(S, q, n) { q.g -= n; fx(S, 'wund', q.x, q.y, { a: 0 }); if (q.g > .02) { regie(S, 'bett44'); return; } q.g = 0; S.hs.leer++; if (S.hs.zieh === q.id) S.hs.zieh = ''; regie(S, 'leer44'); }
function hausTick(S, E, dt) {
  const H = S.hs, D = S.D.haus44, h = S.held, K = S.karte; if (h.tot || S.w.haus_ruhe_) return;
  /* Ziehen: Wer gezogen wird, folgt wie an einem Seil und rutscht um die Ecken */
  const z = H.zieh && H.k.find(q => q.id === H.zieh); if (z) { const d = Math.hypot(h.x - z.x, h.y - z.y); if (d > 34) { const s = Math.min(d - 34, 90 * dt), w = Math.atan2(h.y - z.y, h.x - z.x); for (const o of [0, .5, -.5, 1, -1, 1.4, -1.4]) { const X = z.x + Math.cos(w + o) * s, Y = z.y + Math.sin(w + o) * s; if (!K.fest(X, Y)) { z.x = X; z.y = Y; break; } } if (d > 96) H.zieh = ''; z.l += Math.min(d - 34, 90 * dt); if (z.l > 40) { z.l = 0; fx(S, z.bett ? 'schub44' : 'kriech', z.x, z.y); } const a = Math.atan2(h.y - z.y, h.x - z.x); z.a += winkel(a - z.a) * Math.min(1, dt * 6); }
    if (!z.drin && imHaus44_(S, z)) { z.drin = 1; regie(S, 'hinein44'); } }
  /* Wer draußen liegt und blutet, hat nicht ewig Zeit; Betten schieben sich nicht übereinander */
  for (const q of H.k) { if (S.w.wasser_ && H.wa > 0 && q.g > 0 && q.g < .8 && H.zieh !== q.id && imFlur44_(S, q)) q.g = Math.min(.8, q.g + dt * .009); if (q.zeit && q.g > 0 && !imHaus44_(S, q)) { q.g -= dt / q.zeit; if (q.g <= 0) { q.g = 0; H.leer++; if (H.zieh === q.id) H.zieh = ''; regie(S, 'leer44'); } } if (q.id === H.zieh || !q.bett) continue; for (const p of H.k) { if (p === q || !p.bett || p.id === H.zieh) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d > 31) continue; const s = (31 - d) * dt * 3 / (d || 1), X = q.x + (dx || .1) * s, Y = q.y + dy * s; if (!K.fest(X, Y)) { q.x = X; q.y = Y; } } }
  if (H.uhr && H.uhr.t > 0) H.uhr.t = Math.max(0, H.uhr.t - dt);
  /* Wasser: Der Arzt braucht es, und alle anderen auch */
  if (S.w.wasser_) { H.wa = Math.max(0, H.wa - dt / 76); if (H.wa <= 0 && (H.dz -= dt) <= 0) { H.dz = 9; const l = H.k.filter(q => q.g > 0 && imHaus44_(S, q)); if (l.length) { const q = l[zuf(S) * l.length | 0]; q.g = Math.max(.1, q.g - .08); } regie(S, 'durst44'); } }
  /* Bewaffnete im Haus */
  let an = 0; for (const T of H.st) { const W = T.weg, F = D.fenster[T.f];
    T.l.forEach((m, i) => { if (m.wart > 0) { m.wart -= dt; return; } const ziel = T.z === 'steht' ? null : W[Math.max(0, Math.min(W.length - 1, m.i))]; if (!ziel) { m.v = 0; m.lage = 'kniet'; m.hoch += (15 - m.hoch) * Math.min(1, dt * 6); drehe(m, Math.atan2(HAUSN_[F[2]][1], HAUSN_[F[2]][0]), dt, 6); return; } m.lage = 'steht'; m.hoch += (20 - m.hoch) * Math.min(1, dt * 6);
      const letzter = T.z === 'kommt' && m.i === W.length - 1, X = ziel[0] + (letzter ? HAUSN_[F[2]][1] ? (i - .5) * 30 : 0 : 0), Y = ziel[1] + (letzter && HAUSN_[F[2]][0] ? (i - .5) * 30 : 0), d = Math.hypot(X - m.x, Y - m.y), v = Math.min(76, d * 6), a = Math.atan2(Y - m.y, X - m.x); if (d > 5) { m.x += Math.cos(a) * v * dt; m.y += Math.sin(a) * v * dt; drehe(m, a, dt, 8); m.v = v; m.weg += v * dt; m.schritt += v * dt / 25; const n = Math.floor(m.schritt); if (n !== m.letzt) { m.letzt = n; fx(S, 'schritt', m.x, m.y, { wer: m.id, v: 60, s: 0 }); } } else { m.v = 0; if (T.z === 'kommt') { if (letzter) m.da = 1; else m.i++; } else if (m.i > 0) m.i--; else m.fort = 1; } });
    if (T.z === 'kommt' && T.l.every(m => m.da)) { T.z = 'steht'; T.s_ = 1.2; const t = D.trupps[T.id].will; if (t) S.rufe.push({ wer: T.l[0].id, t, zeit: S.t, d: 1.4 + t.length * .06, wichtig: 1 }); regie(S, 'steht_' + T.id); }
    if (T.z === 'steht') { an++; if ((T.s_ -= dt) <= 0) { T.s_ = 1.5 + zuf(S); const [nx, ny] = HAUSN_[F[2]]; for (let i = 0; i < 3; i++) fx(S, 'schuss', F[0] - nx * 12, F[1] - ny * 12, { a: Math.atan2(ny, nx), ton: T.l[0].waffe === 'mosin' || T.l[0].waffe === 'k98' ? 'gewehr' : 'mg', w: T.l[0].waffe }); } if (H.f[F[2]]) H.fz[F[2]] -= dt * .5; }
    for (const m of T.l) m.licht = hell(S, m.x, m.y, K.z(m.x, m.y) + m.hoch); if (T.z === 'geht' && T.l[0].i !== T.i && T.i >= 0) { for (const m of T.l) m.i = T.i; T.i = -1; } }
  H.st = H.st.filter(T => T.l.some(m => !m.fort)); H.z = klemm(H.z + (an ? .026 * an : H.st.length ? 0 : -.022) * dt, 0, 1);
  /* Salven: erst klirrt es, dann muss man weg sein vom Fenster */
  for (const s of 'nswo') if (H.f[s] > 0 && (H.fz[s] -= dt * (H.lk[s] === 0 ? 1.7 : 1)) <= 0) { H.fz[s] = H.f[s] * (.8 + zuf(S) * .4); const l = D.fenster.map((q, i) => i).filter(i => D.fenster[i][2] === s), i = l[zuf(S) * l.length | 0]; H.sa.push({ i, t: 1.05, k: 5, wer: [] }); fx(S, 'glas44', D.fenster[i][0], D.fenster[i][1]); if (H.lk[s] === 1 && zuf(S) < .3) H.lk[s] = 0; }
  for (const q of H.sa) if ((q.t -= dt) <= 0 && q.k > 0) { q.t = .13; q.k--; quer44_(S, D.fenster[q.i], q); if (q.k === 0) regie(S, 'salve44'); } H.sa = H.sa.filter(q => q.k > 0);
  /* Gilt das Haus als Stellung, kommt eine Granate: Es pfeift, dann trifft sie den Raum, aus dem geschossen wurde */
  if (H.z >= 1 && !H.gr) { const T = H.st.find(T => T.z === 'steht'), F = D.fenster[T ? T.f : zuf(S) * D.fenster.length | 0], R = D.raeume.find(r => imKasten_(r, F[0], F[1], 20)) || D.raeume[0]; H.gr = { t: 1.7, x: (R[0] + R[2]) / 2 + zuf2(S) * 40, y: (R[1] + R[3]) / 2 + zuf2(S) * 60, r: R }; fx(S, 'heult', H.gr.x, H.gr.y); }
  if (H.gr && (H.gr.t -= dt) <= 0) { const G = H.gr; H.gr = null; H.z = .35; H.treff++; fx(S, 'knall', G.x, G.y, { b: 'mills', r: 60 }); blitz(S, G.x, G.y, 30, 1, 300, .2); for (const q of H.k) if (q.g > 0 && imKasten_(G.r, q.x, q.y)) verletzt44_(S, q, Math.hypot(q.x - G.x, q.y - G.y) < 70 ? .7 : .4); if (imKasten_(G.r, h.x, h.y)) treffer(S, h, Math.hypot(h.x - G.x, h.y - G.y) < 70 ? 3 : 1, { a: Math.atan2(h.y - G.y, h.x - G.x), x: G.x, y: G.y }); for (const T of H.st) if (T.z === 'steht') hinaus44_(S, T); regie(S, 'granate44'); if (H.treff >= 3) { S.w.haus_ruhe_ = 1; hauszaehlt_(S); S.aus = 'getroffen'; } }
  /* Reden: bei jedem Takt ein anderer Satz */
  if (S.tut.startsWith('reden_')) { const T = H.st.find(T => 'reden_' + T.id === S.tut), n = Math.floor((S.werk[S.tut] || 0) / 1.5) + 1; if (T && T.r_ !== n) { T.r_ = n; const l = D.reden[T.s], t = l[H.rn++ % l.length]; S.rufe = S.rufe.filter(q => q.wer !== 'held'); S.rufe.push({ wer: 'held', t, zeit: S.t, d: 1.45, wichtig: 1 }); } }
}
function hauszaehlt_(S) { const H = S.hs; for (const m of ['haus_alle', 'haus_viele', 'haus_wenige', 'haus_matz']) delete S.w[m]; const weg = H.leer + H.geholt; S.w[weg === 0 ? 'haus_alle' : weg < 4 ? 'haus_viele' : 'haus_wenige'] = 1; const m = H.k.find(q => q.id === 'matz44'); if (m && m.g > 0 && imHaus44_(S, m)) S.w.haus_matz = 1; }
Object.assign(GERAETWENN, {
  drin44: (S, r) => S.hs.k.some(q => q.id === r[0] && imHaus44_(S, q) && S.hs.zieh !== q.id), decken44: (S, r) => !S.hs.k.some(q => q.s === r[0] && q.w === 1 && q.g > 0) && S.hs.last !== 'waffe', uhraus44: S => !!S.hs.uhr && S.hs.uhr.t <= 0, leer44: S => !S.hs.st.some(T => T.z !== 'geht'),
  versorgt44: S => !S.hs.k.some(q => q.g > 0 && (!imHaus44_(S, q) || S.hs.zieh === q.id)),
  flur44: (S, r) => S.hs.k.filter(q => q.g > 0 && imFlur44_(S, q)).length >= +r[0], krank44: (S, r) => krank44(S, r[0]) >= +r[1],
});
Object.assign(GERAETTU, {
  uhr44: (S, r, t) => { S.hs.uhr = { t: +r[0], n: r.slice(1).join(' ') }; }, feuer44: (S, r) => { S.hs.f[r[0]] = +r[1]; S.hs.fz[r[0]] = Math.min(S.hs.fz[r[0]], +r[1] * .5 + 1); }, wasser44: (S, r) => { S.hs.wa = +r[0]; }, verstreut44: (S, r) => streut44_(S, r[0]),
  trupp44: (S, r) => { const D = S.D.haus44.trupps[r[0]], H = S.hs; if (H.st.some(T => T.id === r[0])) return; H.st.push({ id: r[0], s: D.s, f: D.fenster, weg: D.weg, z: 'kommt', i: 0, l: D.leute.map((o, i) => { const id = o.id + '_' + S.leute.length; return Object.assign(neuerMensch(S, { hs44: 1, seite: 'd', leise: 1, nr: S.leute.length, x: D.weg[0][0] + i * 22, y: D.weg[0][1], a: 0, i: 1, wart: i * .5, letzt: 0, ...o, gewehr: o.waffe, id })); }) }); S.D.stimmen && D.leute.forEach((o, i) => { S.D.stimmen[H.st.at(-1).l[i].id] ??= [o.n || 'Einer mit Gewehr']; }); },
  raus44: (S, r) => { for (const T of S.hs.st) if (T.id === r[0] || r[0] === 'alle') hinaus44_(S, T); }, bringt44: (S, r) => { const q = S.D.haus44.kranke.find(q => q.id === r[0]); if (q && !S.hs.k.some(k => k.id === r[0])) S.hs.k.push({ g: 1, w: 0, u: 0, l: 0, ...q }); },
  holt44: (S, r) => { const q = S.hs.k.find(q => q.id === r[0]); if (q && q.g > 0) { q.g = 0; S.hs.geholt++; if (S.hs.zieh === q.id) S.hs.zieh = ''; } }, hauszaehlt: S => hauszaehlt_(S),
  decken44: (S, r) => { const H = S.hs; delete S.w.fund_; delete S.w.fund2_; const l = H.k.filter(q => q.s === r[0] && q.w === 1 && q.g > 0); for (const q of l) { q.g = 0; q.w = 2; H.geholt++; if (H.zieh === q.id) H.zieh = ''; } if (l.length) S.w.fund_ = 1; if (l.length > 1) S.w.fund2_ = 1; },
});

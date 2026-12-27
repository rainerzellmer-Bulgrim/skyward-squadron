/* ===== ZU FUSS: Eine Reihe Kinder (Guernica 1937) =====
   reihe { kinder [Nummer in gruppen, …] entfällt: Jedes Kind steht in gruppen mit kind: 1 und zahl (1 bis 9),
     lied [Wort zur Zahl, …], nester [[x, y], …] (wohin ein Kind läuft, das sich losreißt), sag { los, da, hand } (Sätze der Heldin) }:
     Die Kinder gehen in der Spur wie jedes Gefolge. Jedes hat Mut (m.mut, 1 bis 0). Einschläge, Tiefflieger, Hitze und Abstand kosten Mut, Nähe und Singen geben ihn zurück.
     Ist er weg, reißt sich das Kind los (m.los) und kauert im nächsten Nest. Es ruft nicht. Aber wenn gesungen wird, antwortet es mit seiner Zahl, und man sieht für ein paar Sekunden, woher. Wer hingeht, nimmt es an die Hand.
     Singen (Taste E.lied) braucht Luft (S.lied.luft) und geht nur im Schritt; im Rauch und im Keller ist die Luft schneller weg.
     Kinder werden nie getroffen: Schüsse und Einschläge machen Angst, sonst nichts. Wie viele da sind, zeigt keine Zahl, das hört man nur am Lied.
   Bedingungen: los n (mindestens n haben sich losgerissen) · reihe (keins fehlt) · gesungen (ein Lied ging einmal ganz durch) · unterlaub.
   Anweisungen: losreissen zahl x y (dieses Kind ist schon dort) · ohnesie (wer jetzt fehlt, bleibt weg) · bombe x y Sekunden · faellt x0 y0 x1 y1 Höhe Sekunden (eine Wand neigt sich und stürzt dorthin).
   laub und flieger: Unter einer Krone schießt der Flieger nicht, wenn flieger.laub gesetzt ist. */
const kinder_ = S => S.leute.filter(m => m.kind && !m.fort), losKinder = S => kinder_(S).filter(m => m.los);
const unterLaub = (S, m = S.held) => (S.D.karte.laub || []).some(([x, y, r]) => Math.hypot(x - m.x, y - m.y) < r * .92) || (S.brand || []).some(b => { if (b.t < 3) return 0; const [x0, y0, x1, y1] = S.D.karte.kasten[b.k]; return Math.hypot(Math.max(x0 - m.x, 0, m.x - x1), Math.max(y0 - m.y, 0, m.y - y1)) < 66; }); // auch der Rauch neben einem brennenden Haus verdeckt
function hitze_(S, m) { let h = 0; for (const b of S.brand || []) { if (b.t < 4) continue; const [x0, y0, x1, y1] = S.D.karte.kasten[b.k], d = Math.hypot(Math.max(x0 - m.x, 0, m.x - x1), Math.max(y0 - m.y, 0, m.y - y1)); h = Math.max(h, klemm(1 - d / 46, 0, 1) * Math.min(1, b.t / 14)); } return h; }
function reiheNeu(S) { if (S.D.reihe) S.lied = { an: 0, luft: 1, i: 0, t: 0, ganz: 0, lueckenlos: 1 }; }
const kindVon = (S, z) => S.leute.find(m => m.kind && m.zahl === z);
function reisstLos(S, m, x, y) {
  m.los = 1; m.gast = 0; m.hin = null; m.lage = 'steht'; m.hoer = -9; if (x !== undefined) { m.x = x; m.y = y; m.nest = [x, y]; } else { const Z = zoneVon(S, m.x, m.y), n = S.D.reihe.nester.filter(([a, b]) => zoneVon(S, a, b) === Z && !S.karte.fest(a, b) && !kinder_(S).some(k => k.nest && k.nest[0] === a && k.nest[1] === b)).map(q => [Math.hypot(q[0] - m.x, q[1] - m.y), q]).filter(q => q[0] > 50).sort((a, b) => a[0] - b[0]); m.nest = (n[Math.min(n.length - 1, zuf(S) * 2 | 0)] || [0, [m.x, m.y]])[1]; m.weg_ = wegNach(S, m, m.nest); fx(S, 'losriss', m.x, m.y); regie(S, 'losriss'); }
}
/* Weg für ein Kind auf einem groben Raster, damit es um Häuser herumläuft */
function wegNach(S, m, z) {
  const K = S.karte, G = 15, w = Math.ceil(K.w / G), h = Math.ceil(K.h / G), frei = p => { const x = (p % w + .5) * G, y = ((p / w | 0) + .5) * G; return !K.fest(x, y) && !K.fest(x + 6, y) && !K.fest(x - 6, y) && !K.fest(x, y + 6) && !K.fest(x, y - 6); }, a = (m.y / G | 0) * w + (m.x / G | 0), b = (z[1] / G | 0) * w + (z[0] / G | 0), von = new Map([[b, -1]]); let o = [b];
  while (o.length && !von.has(a) && von.size < 9000) { const n = []; for (const p of o) for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && !von.has(q) && Math.abs(q % w - p % w) < 2 && (q === a || frei(q))) { von.set(q, p); n.push(q); } o = n; }
  if (!von.has(a)) return [z]; const r = []; for (let p = von.get(a); p > 0 && p !== b; p = von.get(p)) r.push([(p % w + .5) * G, ((p / w | 0) + .5) * G]); r.push(z); return r;
}
function nimmtHand(S, m) { m.los = 0; m.gast = 1; m.nest = null; m.weg_ = null; delete m.sp; m.mut = .62; m.schon = S.t + 5; S.gfolgt = 1; S.rufe.push({ wer: m.id, t: S.D.reihe.lied[m.zahl - 1] + '!', zeit: S.t, d: 1.6 }); fx(S, 'hand', m.x, m.y, { n: m.zahl }); regie(S, losKinder(S).length ? 'hand' : 'alleda'); }
function reiheTick(S, E, dt) {
  const D = S.D.reihe, L = S.lied, h = S.held, keller = S.w.keller_ ? 1 : 0, rauch = Math.max(keller * .5, hitze_(S, h)), fl = S.fl?.an && Math.abs(S.fl.l) < 420 && !(S.D.flieger.laub && unterLaub(S)); h.heiss = hitze_(S, h) > .82 ? (h.heiss || 0) + dt : 0; if (h.heiss > 1.6) { h.heiss = 0; treffer(S, h, 1, { a: 0, x: h.x, y: h.y }); regie(S, 'heiss'); }
  if (S.w.laeuten_ && (L.gl = (L.gl || 0) - dt) <= 0) { L.gl = 1.15; fx(S, 'kirche', 200, 900); }
  if (E.lied) { L.an = L.an || L.luft < .12 ? 0 : 1; if (L.an) { L.i = 0; L.t = .1; L.lueckenlos = 1; } }
  if (L.an) {
    L.luft -= dt * (.105 + rauch * .12); L.t -= dt; if (L.luft <= 0) { L.luft = 0; L.an = 0; fx(S, 'husten', h.x, h.y); regie(S, 'luftweg'); }
    else if (L.t <= 0) { L.t = .56; const n = L.i % D.lied.length, m = kindVon(S, n + 1), da_ = m && !m.fort && !m.los && Math.hypot(m.x - h.x, m.y - h.y) < 340, fern = m && !m.fort && m.los && !m.weg_?.length && zoneVon(S, m.x, m.y) === zoneVon(S, h.x, h.y); L.i++;
      if (da_) fx(S, 'ton', m.x, m.y, { n, t: D.lied[n] }); else if (fern) { m.hoer = S.t; L.lueckenlos = 0; fx(S, 'ton', m.x, m.y, { n, t: D.lied[n], fern: 1 }); } else { L.lueckenlos = 0; fx(S, 'luecke', h.x, h.y, { n }); }
      if (L.i % D.lied.length === 0) { S.w.gesungen_ = 1; if (L.lueckenlos) S.w.ganz_ = 1; L.lueckenlos = 1; regie(S, 'lied'); } }
  } else L.luft = Math.min(1, L.luft + dt * (.15 - rauch * .09));
  for (const m of kinder_(S)) {
    const d = Math.hypot(m.x - h.x, m.y - h.y); if (m.los) {
      m.v = 0; if (m.weg_?.length) { const z = m.weg_[0], a = Math.atan2(z[1] - m.y, z[0] - m.x), x = m.x, y = m.y; drehe(m, a, dt, 9); bewege(S, m, Math.cos(a) * 128, Math.sin(a) * 128, dt); if (Math.hypot(z[0] - m.x, z[1] - m.y) < 10) m.weg_.shift(); else if (Math.hypot(m.x - x, m.y - y) < 128 * dt * .2 && (m.fest = (m.fest || 0) + dt) > .6) { m.x = z[0]; m.y = z[1]; m.fest = 0; m.weg_.shift(); } }
      const still = !m.weg_?.length; m.lage = still && !S.w.laeuten_ ? 'kniet' : 'steht'; m.hoch += ((still ? 9 : 14) - m.hoch) * Math.min(1, dt * 8); if (d < 34 && still) nimmtHand(S, m); else if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .2; m.licht = hell(S, m.x, m.y, boden(S, m) + 10); } continue; }
    const v = (d < 150 ? .035 : d > 230 ? -.07 : 0) + (L.an && d < 340 ? .15 : 0) - (fl ? m.lage === 'liegt' ? .03 : .13 : 0) - hitze_(S, m) * .2 - keller * .012; m.mut = klemm((m.mut ?? .85) + v * dt, 0, 1); if (m.mut <= 0 && S.t > (m.schon || 0)) reisstLos(S, m); }
  /* Wände, die sich neigen */
  if (S.neigt?.length) { for (const q of S.neigt) { q.t -= dt; if (q.t > 0) { if ((q.k = (q.k || 0) - dt) <= 0) { q.k = .35; fx(S, 'riesel', misch(q.r[0], q.r[2], zuf(S)), misch(q.r[1], q.r[3], zuf(S))); } continue; } const [a, b, c, d] = q.r, drin = m => m.x > a - 6 && m.x < c + 6 && m.y > b - 6 && m.y < d + 6, wen = S.leute.filter(m => !m.fort && drin(m)); hebe(S, [a, b, c, d, q.h, 1, STOFF.schutt], 1); fx(S, 'stuerz', (a + c) / 2, (b + d) / 2, { b: c - a, h: d - b }); erschrickt(S, (a + c) / 2, (b + d) / 2, 260, .34); for (const m of wen) { heraus_(S, m); if (m === h) treffer(S, h, 1, { a: 0, x: m.x, y: m.y }); else if (m.kind && !m.los) { m.mut = 0; m.schon = 0; } } }
    S.neigt = S.neigt.filter(q => q.t > 0); }
}
/* Ein Schreck: Je näher, desto mehr Mut kostet er; wer liegt oder singt, erschrickt weniger */
function erschrickt(S, x, y, r, w) { for (const m of kinder_(S)) if (!m.los) { const d = Math.hypot(m.x - x, m.y - y); if (d < r) m.mut = Math.max(0, (m.mut ?? .85) - w * (1 - d / r) * (m.lage === 'liegt' ? .5 : 1) * (S.lied.an ? .55 : 1)); } }
function heraus_(S, m) { for (let r = 6; r < 260; r += 6) for (let i = 0; i < 16; i++) { const w = i * .3927 + 1.57, x = m.x + Math.cos(w) * r, y = m.y + Math.sin(w) * r; if (x > 14 && y > 14 && x < S.karte.w - 14 && y < S.karte.h - 14 && !S.karte.fest(x, y) && !S.karte.fest(x + 9, y) && !S.karte.fest(x - 9, y) && !S.karte.fest(x, y + 9) && !S.karte.fest(x, y - 9)) { m.x = x; m.y = y; return; } } }

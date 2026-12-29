/* ===== AM STEUER, VON OBEN: ein Lastwagen unter Jagdbombern (seit 1944) =====
   Ein Opel Blitz auf offener Straße, darüber zwei bis vier Jagdbomber. Ohne Browser lauffähig; das Bild steht in 19-zjabobild.js.
     jabo { a (Richtung am Anfang), leute (so viele sitzen hinten), dach [[x0, y0, x1, y1], …] (Scheunen, in die man hineinfährt), wracks [[x, y], …] (neben ihnen hält man einen stehenden Wagen für noch eines), graben (so weit neben der Straße liegt man) }
   Der Daumen gibt Richtung und Tempo an, der Wagen folgt schwer und langsam. Von oben sieht man zuerst Staub, dann Bewegung, dann alles andere: Wer rast, ist nach zwei Sekunden entdeckt, wer still steht, vielleicht gar nicht, wer unter Bäumen steht, nie.
   Ist man entdeckt (S.jb.blick = 1), richtet sich einer an der Straße aus und stürzt. Er zielt vor den Wagen: Wer dann bremst oder von der Straße fährt, den verfehlt er. RAUS (E.duck) schickt alle in den Graben, der Wagen bleibt stehen.
   Auf dem Dach ist Platz für Zweige oder für ein rotes Kreuz, nicht für beides. Ein Kreuz kann der Flieger nur lesen, wenn der Wagen langsam im Freien steht. Sitzen darunter gesunde Männer (kein echt), glaubt er es zweimal; dann fliegt er so tief vorbei, dass er unter die Plane sieht.
   Ist das Kreuz echt, liest es im Wald einer erst, als er schon schießt (kurz44): Die Garbe endet vor dem Wagen.
     wann: gelesen44 n · entdeckt44 · frei44 (keiner am Himmel) · kreist44 · deckung44 (unter Bäumen, und er steht) · strahl44 n (n Angriffe geflogen) · brennt44 · tr44 x (Zustand höchstens x)
     tu:   luft44 von bis zahl raketen grund (alle von bis bis Sekunden kommen zahl Maschinen; grund ist, wie schnell sie einen stehenden Wagen im Freien finden) · luft44 aus · kommt44 (sofort) · sturz44 (sofort einer herunter) · kreuz44 · echt44 (acht Verwundete hinten) · zweige44 · leute44 n · wagen44 x y Grad (stellt ihn hin) · dreht44 (sie drehen ab) · stell44 wer x y (steht nach der Szene woanders) · spaet44 TEXT (es vergeht Zeit, das Bild wird dunkel)
   Meldet: kreist, sturz, gelesen, geschossen, drueber, weg44, raus44, drauf44, brennt44. */
const JBUG = [[54, 0], [52, 17], [52, -17], [26, 20], [26, -20], [0, 20], [0, -20], [-26, 20], [-26, -20], [-54, 20], [-54, -20], [-54, 0]], JV = 186;
function jaboNeu(S) {
  const D = S.D.jabo; if (!D) return; S.held.a = D.a ?? -1.571; S.held.wagen = 1; S.wa = { v: 0, lenk: 0, licht: 0, reif: 1, steht: 9, km: 0 };
  S.jb = { hp: 1, heil: D.leute, da: D.leute, lieg: 0, p: 0, raus: 0, zweige: 0, kreuz: 0, echt: 0, gelesen: 0, blick: 0, deck: 0, staub: 0, n: 0, l: { z: 'aus', t: 0, von: 12, bis: 16, zahl: 2, rak: 0, g: .1 }, fl: [], rk: [], w: 0, d: 2, m: [] };
}
/* Wie viel vom Wagen unter Laub oder unter einem Dach steht, 0 bis 1 */
function deck44(S, X = S.held.x, Y = S.held.y, a = S.held.a) {
  const L = S.karte.D.laub || [], D = S.D.jabo.dach || [], c = Math.cos(a), s = Math.sin(a); let n = 0;
  for (const [u, w] of [[46, 0], [22, 12], [22, -12], [-6, 12], [-6, -12], [-34, 12], [-34, -12], [-52, 0]]) { const x = X + c * u - s * w, y = Y + s * u + c * w; if (D.some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3]) || L.some(q => Math.abs(q[1] - y) < q[2] * 1.1 && Math.hypot(q[0] - x, q[1] - y) < q[2] * 1.06)) n++; }
  return n / 8;
}
const aufWeg44 = (S, x, y) => (S.D.karte.fahrweg || []).find(w => vonLinie(w.p, x, y) < w.b / 2 + 6);
function fahr44(S, E, dt) {
  const h = S.held, W = S.wa, J = S.jb, K = S.karte, m = J.brennt ? 0 : Math.min(1, Math.hypot(E.sx || 0, E.sy || 0)), z = Math.atan2(E.sy, E.sx), weg = aufWeg44(S, h.x, h.y);
  if (E.duck && !J.brennt) { J.raus = J.raus ? 0 : 1; if (J.raus) { fx(S, 'raus44', h.x, h.y); regie(S, 'raus44'); } else fx(S, 'drauf44', h.x, h.y); }
  const max = (weg ? JV : 84) * (.42 + .58 * J.hp), halt = J.raus || J.p > .04; let soll = m < .08 || halt ? 0 : max * (.16 + .84 * m), q = soll ? winkel(z - h.a) : 0, rueck = 0;
  if (Math.abs(q) > 2.3 && W.v < 30) { rueck = 1; soll = -Math.min(46, max); q = winkel(z - h.a - Math.PI); } else if (Math.abs(q) > .8) soll = Math.min(soll, 84);
  /* Wer im Weg steht, wird nicht überfahren */
  const leute = S.leute.filter(p => p !== h && da(p) && !p.tot && Math.abs(p.x - h.x) < 170 && Math.abs(p.y - h.y) < 170); for (const p of leute) { const [vor, seit] = vorn_(h, p); if (Math.abs(seit) < 29 && (rueck ? vor < 0 && vor > -84 : vor > 0 && vor < 76 + Math.max(0, W.v) * .5)) { soll = Math.abs(vor) < 78 ? 0 : klemm(soll, -20, 20); if (W.v > 120 && !p.schreck) { p.schreck = 1; fx(S, 'bremse', h.x, h.y); } } }
  W.v += klemm(soll - W.v, -dt * (Math.abs(soll) < Math.abs(W.v) || soll * W.v < 0 ? 138 : 50), dt * (Math.abs(soll) < Math.abs(W.v) || soll * W.v < 0 ? 138 : 50)); W.steht = Math.abs(W.v) < 5 ? W.steht + dt : 0;
  W.lenk += klemm(klemm(q * 1.8, -1, 1) - W.lenk, -dt * 3.4, dt * 3.4); const a0 = h.a; h.a = winkel(h.a + W.lenk * W.v / (92 + Math.max(0, Math.abs(W.v) - 90) * .5) * dt);
  const x0 = h.x, y0 = h.y, Z = zoneVon(S, x0, y0) || [0, 0, K.w, K.h]; let x = h.x + Math.cos(h.a) * W.v * dt, y = h.y + Math.sin(h.a) * W.v * dt, fest = 1, stoss = 0;
  for (let i = 0; i < 6 && fest; i++) { fest = 0; let px = 0, py = 0; const c = Math.cos(h.a), s = Math.sin(h.a); for (const [u, w] of JBUG) { const X = x + c * u - s * w, Y = y + s * u + c * w; if (X < Z[0] + 4 || Y < Z[1] + 4 || X > Z[2] - 4 || Y > Z[3] - 4 || K.fest(X, Y)) { fest = 1; px += x - X; py += y - Y; } } if (fest) { stoss = 1; const l = Math.hypot(px, py) || 1; x += px / l * 1.6; y += py / l * 1.6; } }
  if (fest) { x = x0; y = y0; h.a = a0; W.v *= Math.max(0, 1 - dt * 12); } h.x = x; h.y = y; if (stoss) { if (Math.abs(W.v) > 74 && S.t > (W.st || 0)) { W.st = S.t + 1.3; J.hp = Math.max(.2, J.hp - .06); fx(S, 'rempel', h.x + Math.cos(h.a) * 50, h.y + Math.sin(h.a) * 50, { v: Math.abs(W.v) }); regie(S, 'rempel'); } W.v *= Math.max(0, 1 - dt * 3); }
  h.v = Math.abs(W.v); W.km += h.v * dt; h.lage = 'steht'; h.hoch = 24; h.liegt = 0; h.licht = .9; h.auffaellig = 0; for (const p of leute) { const [vor, seit] = vorn_(h, p); if (Math.abs(vor) > 62 || Math.abs(seit) > 30) continue; const s = seit < 0 ? -1 : 1; bewege(S, p, -Math.sin(h.a) * s * 90, Math.cos(h.a) * s * 90, dt); if (p.posten) p.posten = [p.x, p.y]; }
  /* Staub: auf dem Feldweg mehr als auf der Straße */
  J.staub = klemm(J.staub + (klemm(h.v / JV, 0, 1) * (weg && !weg.sand ? .55 : 1) - J.staub) * dt * (h.v > 40 ? 1.6 : .7), 0, 1); if ((J.st = (J.st || 0) - dt * h.v) <= 0 && h.v > 30) { J.st = 26; fx(S, 'staub44', h.x - Math.cos(h.a) * 56, h.y - Math.sin(h.a) * 56, { k: J.staub }); }
  /* Raus und wieder drauf */
  const vor = J.p, still = Math.abs(W.v) < 12; if (J.raus && still) J.p = Math.min(1, J.p + dt / .95); else if (!J.raus) J.p = Math.max(0, J.p - dt / 2.1); if (vor > 0 && !J.p) regie(S, 'drauf44'); if (!vor && J.p) { const n = Math.min(13, J.da), g_ = S.D.jabo.graben || 78; J.m = [...Array(n)].map((_, i) => { const s = i % 2 ? 1 : -1, u = -80 + (i >> 1) * 27 + zuf2(S) * 6, w = s * (g_ + zuf2(S) * 13); return { x: h.x + Math.cos(h.a) * u - Math.sin(h.a) * w, y: h.y + Math.sin(h.a) * u + Math.cos(h.a) * w, u, s, i, a: h.a + s * 1.57 + zuf2(S) * .8 }; }).filter(q => !K.fest(q.x, q.y)); }
}
/* ----- Am Himmel ----- */
function luft44(S, dt) {
  const J = S.jb, L = J.l, h = S.held, W = S.wa, auf = z => { L.z = z; L.t = 0; }; J.deck = deck44(S); const D = J.deck, still = h.v < 6, wr = still && (S.D.jabo.wracks || []).some(q => Math.hypot(q[0] - h.x, q[1] - h.y) < 104), offen = (1 - D) * (wr ? .35 : 1); L.t += dt; J.wrack = wr;
  if (L.z === 'aus') { J.blick = Math.max(0, J.blick - dt * .3); return; }
  if (L.z === 'still') { J.blick = Math.max(0, J.blick - dt * .4); if (L.t > L.p) { L.w0 = zuf(S) * 6.283; L.dr = zuf(S) < .5 ? .34 : -.34; L.k = 13 + zuf(S) * 3.5; L.tief = L.nk ? 1 : .8; L.nk = 1; auf('kreis'); fx(S, 'kreis44', h.x, h.y); regie(S, 'kreist', L); } return; }
  if (L.z === 'kreis') {
    L.w = L.w0 + L.dr * L.t; L.r = 1.3 - 1.02 * Math.sin(Math.PI * klemm(L.t / L.k, 0, 1)); const nah = klemm(1.32 - L.r, 0, 1) * L.tief, rate = offen > .2 ? offen * (L.g + .6 * klemm(h.v / JV, 0, 1) ** 1.3 + J.staub * .34) * (J.zweige ? .62 : 1) : h.v > 34 ? .07 : -.34;
    J.blick = klemm(J.blick + (rate > 0 ? rate * nah : rate) * dt, 0, 1); if (J.blick >= 1) { L.nr = 0; sturz44(S); } else if (L.t > L.k) { L.p = L.von + zuf(S) * (L.bis - L.von); auf('still'); regie(S, 'weg44'); }
    return;
  }
  if (L.z === 'sturz') {
    if (L.t > L.T - 1.45 && !L.ziel) { const vor = L.T - L.t + .2; L.ziel = [h.x + Math.cos(h.a) * W.v * vor, h.y + Math.sin(h.a) * W.v * vor]; }
    if (J.kreuz && !L.las && L.t > L.T - .75 && D < .3 && h.v < 44) { const n = J.echt ? 9 : 2; if (J.gelesen < n) { L.las = 1; if (J.echt && S.w.wald_ && !J.kurz) J.kurz = L.kurz = 1; } }
    if (L.t > L.T) { L.nr++; J.n++; const [x, y] = L.ziel, o = { a: L.a, x, y, l: -110, las: L.las }; J.fl.push({ ...o, l: -620, t: 0 }); if (L.las) { J.gelesen++; if (L.kurz) { L.f = { ...o, l: -340 }; L.s = 0; fx(S, 'feuer44', h.x, h.y, { a: L.a }); } regie(S, L.kurz ? 'kurz44' : 'gelesen'); fx(S, 'tief44', h.x, h.y, { a: L.a }); } else { L.f = o; L.s = 0; L.rn = L.rak && (L.nr === 1 || zuf(S) < .5) ? L.rak : 0; fx(S, 'feuer44', h.x, h.y, { a: L.a }); regie(S, 'geschossen'); } auf('feuer'); }
    return;
  }
  if (L.z === 'feuer') {
    const f = L.f, c = Math.cos(L.a), s = Math.sin(L.a); if (f && (!L.las || L.kurz)) {
      f.l += dt * 640; L.s -= dt; while (L.s <= 0 && f.l < (L.kurz ? -92 : 250)) { L.s += .032; for (const q of [-13, 13]) einschlag44(S, f.x + c * (f.l + zuf2(S) * 16) - s * (q + zuf2(S) * 9), f.y + s * (f.l + zuf2(S) * 16) + c * (q + zuf2(S) * 9)); }
      if (L.rn && L.t > .14 + (L.rak - L.rn) * .16) { const w = 40 + zuf(S) * 105, u = zuf(S) * 6.283; J.rk.push({ x: f.x + Math.cos(u) * w * .8, y: f.y + Math.sin(u) * w * 1.25, a: L.a, t: 0 }); L.rn--; }
    }
    if (L.t > 1.5) { regie(S, 'drueber'); const noch = L.nr < L.zahl && !J.brennt && !L.las && (offen > .4 && (J.blick = .82) || J.blick > .9 && D < .9); L.f = null; L.kurz = 0; if (noch) sturz44(S); else { J.blick = Math.min(J.blick, .35); L.p = L.von + zuf(S) * (L.bis - L.von); auf('still'); regie(S, 'weg44'); } }
  }
}
/* Einer richtet sich an der Straße aus und kommt herunter */
function sturz44(S) {
  const J = S.jb, L = J.l, h = S.held, w = L.w ?? 0, ab = q => Math.abs(winkel(q - (w + Math.PI))); L.a = winkel((ab(h.a) < ab(h.a + Math.PI) ? h.a : h.a + Math.PI) + zuf2(S) * .1); L.z = 'sturz'; L.t = 0; L.T = L.nr ? 2.7 : 3.3; L.ziel = null; L.las = 0; fx(S, 'sturz44', h.x, h.y, { a: L.a, T: L.T }); regie(S, 'sturz');
}
function wund44(S, n, wie = '') { const J = S.jb; for (let i = 0; i < n; i++) if (J.lieg && zuf(S) < .3) { J.lieg--; S.w.jabo_liegend = 1; } else if (J.heil > 0 && J.da > 0) { J.heil--; } S.er.wund44 = S.t; fx(S, 'getroffen44', S.held.x, S.held.y); regie(S, 'wund44'); }
function schaden44(S, n) { const J = S.jb, h = S.held; if (J.brennt) return; J.hp = Math.max(0, J.hp - n); if (J.hp <= 0) { J.brennt = S.t; J.raus = 1; S.wa.v = 0; if (J.p < .5) wund44(S, 2); fx(S, 'brand44', h.x, h.y); regie(S, 'brennt44'); } }
function einschlag44(S, x, y) {
  const J = S.jb, h = S.held, [vor, seit] = vorn_(h, { x, y }), drin = J.p < .5; fx(S, 'einschlag44', x, y); if (Math.abs(vor) < 55 && Math.abs(seit) < 21) { fx(S, 'blech44', x, y); schaden44(S, .028); if (drin && zuf(S) < .17) wund44(S, 1); if (drin && zuf(S) < .055) treffer(S, h, 1, { a: 0, x, y }); return; }
  if (!drin) for (const q of J.m) if (!q.wund && Math.hypot(q.x - x, q.y - y) < 11 && zuf(S) < .3) { q.wund = 1; wund44(S, 1); }
}
function einschlagRk44(S, q) {
  const J = S.jb, h = S.held, { x, y } = q, z = S.karte.z(x, y) + 5; S.taub = 1.8; blitz(S, x, y, z + 24, 1.3, 420, .32); fx(S, 'knall', x, y, { gross: 1 }); const r = 26 + zuf(S) * 9; S.neu.push([x, y, r, r * .4, S.r]); S.karte.senke(x, y, r, r * .4, 0, wuerfler(S.r)); S.karte.stand++;
  const d = Math.hypot(x - h.x, y - h.y), drin = J.p < .5; if (d < 118) { schaden44(S, .62 * (1 - d / 118) + .06); if (drin) { if (d < 80) wund44(S, 1 + (zuf(S) < .5 ? 1 : 0)); if (d < 64 && zuf(S) < .5) treffer(S, h, 1, { a: 0, x, y }); } } if (!drin) for (const m of J.m) if (!m.wund && Math.hypot(m.x - x, m.y - y) < 34) { m.wund = 1; wund44(S, 1); }
  regie(S, 'rakete44');
}
function jaboTick(S, E, dt) {
  const J = S.jb; fahr44(S, E, dt); luft44(S, dt); for (const f of J.fl) { f.t += dt; f.l += dt * 2300; } J.fl = J.fl.filter(f => f.l < 2100); for (const q of J.rk) { q.t += dt; if (q.t > .3 && !q.weg) { q.weg = 1; einschlagRk44(S, q); } } J.rk = J.rk.filter(q => !q.weg);
}
Object.assign(GERAETWENN, {
  gelesen44: (S, r) => S.jb.gelesen >= +(r[0] || 1), entdeckt44: S => S.jb.blick >= .6, frei44: S => ['still', 'aus'].includes(S.jb.l.z), kreist44: S => S.jb.l.z === 'kreis', deckung44: S => S.jb.deck > .8 && S.held.v < 8, strahl44: (S, r) => S.jb.n >= +(r[0] || 1), brennt44: S => !!S.jb.brennt, tr44: (S, r) => S.jb.hp <= +r[0],
});
Object.assign(GERAETTU, {
  luft44: (S, r) => { const L = S.jb.l; if (r[0] === 'aus') { L.z = 'aus'; L.t = 0; return; } [L.von, L.bis, L.zahl, L.rak, L.g] = [+r[0], +r[1], +(r[2] || 2), +(r[3] || 0), +(r[4] || .1)]; if (L.z === 'aus') { L.z = 'still'; L.t = 0; L.p = L.von * .6; } }, kommt44: S => { const L = S.jb.l; if (['still', 'aus'].includes(L.z)) { L.z = 'still'; L.t = 0; L.p = .2; } }, sturz44: S => { const L = S.jb.l; if (['still', 'aus', 'kreis'].includes(L.z)) { L.nr = 0; L.w ??= 0; S.jb.blick = 1; sturz44(S); } }, dreht44: S => { const L = S.jb.l; if (L.z !== 'aus') { L.z = 'still'; L.t = 0; L.p = L.von; S.jb.blick = 0; } },
  stell44: (S, r) => { const m = S.leute.find(q => q.id === r[0]); if (m) { m.x = +r[1]; m.y = +r[2]; if (m.posten) m.posten = [m.x, m.y]; } }, spaet44: (S, r) => { S.spaet = r.join(' '); fx(S, 'spaet44', S.held.x, S.held.y); }, kreuz44: S => { S.jb.kreuz = 1; S.jb.zweige = 0; }, echt44: S => { const J = S.jb; J.kreuz = J.kreuz || 2; J.echt = 1; J.zweige = 0; J.lieg = 8; J.da = Math.min(J.da, 7); }, zweige44: S => { S.jb.zweige = 1; S.jb.kreuz = 0; }, leute44: (S, r) => { S.jb.da = Math.min(S.jb.heil, +r[0]); }, wagen44: (S, r) => { const h = S.held; h.x = +r[0]; h.y = +r[1]; h.a = +r[2] / 57.2958; S.wa.v = 0; S.jb.p = 0; S.jb.raus = 0; },
});

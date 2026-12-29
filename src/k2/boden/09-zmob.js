/* ===== ZU FUSS: Einer gegen zwanzig (seit 1944) =====
   Ein Gefangener, ein Dorf, und Hannes dazwischen, ohne Waffe. Ohne Browser lauffähig; das Bild steht in 19-zzmobbild.js.
     mob44 { gast { id, tracht, x, y, hp (so viele Schläge hält er aus) }, beul (so viele hält Hannes aus), wege { name: [[x, y], …] } (diese Wege kennt der Gefangene, wenn er vorgeht), tueren [[x, y], …] (dorthin laufen sie bei Alarm),
             leute [{ id, tracht, x, y, w (Wut 0 bis 1), mit (Werkzeug, siehe Bild), werf: 1 (wirft), ab (kommt dazu, wenn der Gefangene so weit nördlich ist, sonst von Anfang an), nah (so nah muss er sein),
                      sagt [Sätze], worte [was Hannes beim ersten, zweiten … Mal sagt], trotz (Antwort, wenn es nicht reicht), gut (Antwort, wenn er umkehrt), wirkt [ids] (kehrt er um, gehen die mit), zu { befehl, mensch, meiner } (wie gut das erste Wort bei ihm wirkt, -1 bis 1), alt: 1, leicht: 1 (ein Satz genügt, sonst braucht es zwei),
                      hetzt: 1 (er wirft nicht, er ruft, und davon werden alle wütender; umkehren wird er nie), hilft: 1 (er geht neben dem Gefangenen her, solange er sich traut) }] }
   Wen Hannes ansieht, der wird kleiner. Wer in seinem Rücken steht, wird mutiger. Ansehen heißt: Er ist zu ihm gedreht und höchstens zehn Schritte weg.
   Wer wütend genug ist und freie Bahn hat, hebt den Arm. Steht Hannes dann dazwischen, sinkt der Arm wieder, oder der Stein trifft ihn. Mit dem Rücken an einer Wand kann den Gefangenen von hinten niemand erreichen.
   E.egon wechselt: Der Gefangene geht hinter Hannes her oder er geht vor, den nächsten Weg entlang, solange Hannes in der Nähe bleibt. Steht Hannes, sucht er sich die nächste Wand.
     wann: gast44 x y r · gastoben44 y · gasthp44 n (höchstens noch so viele) · um44 n (so viele sind umgekehrt) · umkehrt44 id · folgen44 n (höchstens so viele gehen noch mit) · wort44 name · wagenda44 · hilft44 · redet44 id n (so oft hat Hannes mit ihm gesprochen)
     tu:   mob44 an|aus · los44 (er ist losgeschnitten) · erstes44 befehl|mensch|meiner · wut44 ±n [alt] · hetze44 n (so stark wirkt der Hetzer) · sirene44 an|aus · staerkt44 n · fuhre44 x0 y0 x1 y1 Sekunden · steigauf44 x y · mobzaehlt
   Meldet: heb44, gesenkt44, wurf44, gast44 (er ist getroffen), beule44, um44, umid_<id>, hetzt44, streit44, hilft44, hilftnicht44, vor44, hinter44, wand44. */
const mobGast = S => S.leute.find(m => m.gast44), mobLeute = S => S.leute.filter(m => m.mb && !m.fort), mobDabei = m => m.z === 'folgt' || m.z === 'holt', hochStufe44_ = S => S.mo.hp / S.mo.hp0;
function freiLinie44_(S, a, b) { const d = abst(a, b), n = Math.ceil(d / 13); for (let i = 1; i < n; i++) if (S.karte.fest(misch(a.x, b.x, i / n), misch(a.y, b.y, i / n))) return 0; return 1; }
/* Steht p zwischen a und b? */
function zwischen44_(p, a, b, r = 17) { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, u = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (l * l); return u > .06 && u < 1 && Math.abs((p.x - a.x) * dy - (p.y - a.y) * dx) / l < r; }
const blickt44 = (h, m, w = .8, r = 178) => abst(h, m) < r && Math.abs(winkel(Math.atan2(m.y - h.y, m.x - h.x) - h.a)) < w;
function mobNeu(S) {
  const D = S.D.mob44; if (!D) return; S.mo = { an: 0, los: 0, vor: 0, hp: D.gast.hp, hp0: D.gast.hp, am: 3, beul: 0, treff: 0, um: 0, rz: 4, hz: 0, hs: .11, alarm: 0, wort: '', fl: [], sp: [], gs: [], wagen: null, sz: 0, wg: '', wi: 0 };
  neuerMensch(S, { seite: 'd', leise: 1, gast44: 1, nr: S.leute.length, a: 1.57, ...D.gast, hp: 3 }); for (const o of D.leute) neuerMensch(S, { seite: 'd', leise: 1, mb: 1, nr: S.leute.length, z: 'wartet', k: 0, r: 0, ht: 0, dk: 0, hx: o.x, hy: o.y, letzt: 0, ...o, a: Math.atan2(D.gast.y - o.y, D.gast.x - o.x) });
}
const sagt44_ = (S, wer, t, wichtig = 1) => { if (!t) return; S.rufe = S.rufe.filter(q => q.wer !== wer); S.rufe.push({ wer, t, zeit: S.t, d: 1.5 + t.length * .055, wichtig }); };
function mobRuf(S) { const M = S.mo; if (!M.los || M.auf) return; M.vor = M.vor ? 0 : 1; M.wg = ''; sagt44_(S, 'held', M.vor ? ['Geh vor. Langsam.', 'Vor mir. Nicht rennen.', 'Weiter, die Straße entlang.'][zuf(S) * 3 | 0] : ['Hinter mich.', 'Bleib dicht hinter mir.', 'Zu mir.'][zuf(S) * 3 | 0]); regie(S, M.vor ? 'vor44' : 'hinter44'); }
/* Mit wem kann er gerade reden? */
function mobArbeit(S) {
  const M = S.mo, h = S.held; if (!M.an || M.auf) return null; const m = S.tut.startsWith('red_') && S.leute.find(m => 'red_' + m.id === S.tut && !m.fort && m.z !== 'geht' && abst(m, h) < 118) || mobLeute(S).filter(m => (M.alarm ? 0 : mobDabei(m) && !(m.rk > S.t) || m.hilft && m.z === 'wartet' && M.los) && abst(m, h) < 88 && (blickt44(h, m, 1.15) || abst(m, h) < 34) && freiLinie44_(S, h, m)).sort((a, b) => abst(a, h) + (a.z === 'holt' ? -40 : 0) - abst(b, h) - (b.z === 'holt' ? -40 : 0))[0];
  return m ? { id: 'red_' + m.id, x: m.x, y: m.y, dauer: 1.5, takt: 1.6, laut: 0, knopf: 'ANSPRECHEN', b: 'ruf', nach: () => geredet44_(S, m) } : null;
}
function geredet44_(S, m) {
  const M = S.mo; m.r++; if (m.hetzt) { M.hz = 9; M.rz = Math.max(M.rz, 9); sagt44_(S, m.id, m.trotz[(m.r - 1) % m.trotz.length]); regie(S, 'streit44'); return; }
  if (m.hilft) { m.treu = 44; if (m.z !== 'schirm') { m.z = 'schirm'; sagt44_(S, m.id, m.gut); regie(S, 'hilft44'); } return; }
  m.w = klemm(m.w - (m.r === 1 ? .24 : m.r === 2 ? .42 : .3) * (1 + .4 * (m.zu?.[M.wort] || 0)), 0, 1); m.k = Math.max(m.k, 3.4); m.rk = S.t + 3.6; if (m.z === 'holt') { m.z = 'folgt'; regie(S, 'gesenkt44'); }
  if (m.w < .34 && (m.r > 1 || m.leicht)) umkehr44_(S, m); else sagt44_(S, m.id, m.trotz);
}
function umkehr44_(S, m, mit) { if (m.z === 'geht') return; m.z = 'geht'; S.mo.um++; if (!mit) sagt44_(S, m.id, m.gut); fx(S, 'senkt44', m.x, m.y); regie(S, 'um44'); regie(S, 'umid_' + m.id); for (const q of mobLeute(S)) if (q !== m && mobDabei(q) && !q.hetzt) { if (m.wirkt?.includes(q.id)) { q.w = Math.max(0, q.w - .45); if (q.w < .3) umkehr44_(S, q, 1); } else if (abst(q, m) < 170) q.w = Math.max(.1, q.w - .06); } }
function gastTrifft44_(S) { const M = S.mo, g = mobGast(S); if (S.t < (M.schon || 0) || M.auf) return; M.schon = S.t + 1.5; M.hp--; M.treff++; g.weh = S.t; fx(S, 'schlag44', g.x, g.y); for (const m of mobLeute(S)) if (mobDabei(m) && !m.hetzt && abst(m, g) < 230) m.w = klemm(m.w + (m.w > .6 ? .04 : -.09), 0, 1); regie(S, 'gast44'); if (M.hp <= 0) { mobzaehlt_(S); S.aus = 'tot'; } }
function beule44_(S) { const M = S.mo, h = S.held; if (S.t < (M.bs || 0)) return; M.bs = S.t + .9; M.beul++; h.druck = 1; fx(S, 'schlag44', h.x, h.y); regie(S, 'beule44'); if (M.beul >= S.D.mob44.beul) { mobzaehlt_(S); S.aus = 'nieder'; } }
/* Schritte in Richtung eines Ziels, um Ecken herum */
function geh44_(S, m, X, Y, v, dt) {
  const d = Math.hypot(X - m.x, Y - m.y); if (d < 5) { m.v *= Math.max(0, 1 - dt * 9); m.hak = 0; return d; } let a = Math.atan2(Y - m.y, X - m.x); if (m.um > S.t) a += m.ua; const x = m.x, y = m.y; v = Math.min(v, 16 + d * 3); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt);
  if (Math.hypot(m.x - x, m.y - y) < v * dt * .3 && !(m.um > S.t)) { m.um = S.t + .55; m.ua = (m.seit_ = -(m.seit_ || 1)) * 1.3; m.hak = (m.hak || 0) + 1; } m.ga = a; return d;
}
/* Zum Gefangenen: gerade, wenn man ihn sieht, sonst seinen Weg entlang */
function spurZiel44_(S, m, g) { const P = S.mo.gs; if (m.frei || P.length < 2) return [g.x, g.y]; let b = 0, bd = 1e9; for (let i = P.length - 1; i >= 0; i--) { const d = Math.hypot(P[i][0] - m.x, P[i][1] - m.y) - i * .5; if (d < bd) { bd = d; b = i; } } return P[Math.min(P.length - 1, b + 3)]; }
function gastTick44_(S, dt) {
  const M = S.mo, D = S.D.mob44, h = S.held, g = mobGast(S), K = S.karte; g.licht = hell(S, g.x, g.y, K.z(g.x, g.y) + 20); if (g.fort) return;
  if (!M.los) { g.hoch = 34; g.a = 1.57 + Math.sin(S.t * .8) * .35; return; }
  g.lage = 'steht'; g.hoch += (20 - (S.t - (g.weh ?? -9) < .6 ? 7 : 0) - g.hoch) * Math.min(1, dt * 8); const v0 = 27 + 23 * hochStufe44_(S), l = M.gs.at(-1); if (!l || Math.hypot(l[0] - g.x, l[1] - g.y) > 14) { M.gs.push([Math.round(g.x), Math.round(g.y)]); if (M.gs.length > 260) M.gs.shift(); }
  const s = M.sp.at(-1); if (!s || Math.hypot(s[0] - h.x, s[1] - h.y) > 9) { M.sp.push([h.x, h.y]); if (M.sp.length > 90) M.sp.shift(); }
  if (M.starr > S.t) { g.v *= Math.max(0, 1 - dt * 9); g.hoch += (13 - g.hoch) * Math.min(1, dt * 8); return; }
  if (M.auf) { if (geh44_(S, g, M.auf[0], M.auf[1], 60, dt) < 12) { g.fort = 1; regie(S, 'oben44'); } drehe(g, g.ga ?? g.a, dt, 7); return; }
  M.steht = h.v < 5 ? (M.steht || 0) + dt : 0;
  if (M.vor) {
    /* Vorgehen: den nächsten Weg entlang, solange Hannes da ist */
    if (!M.wg) { let b = 1e9; for (const k in D.wege) { const d = vonLinie(D.wege[k], g.x, g.y); if (d < b - 6) { b = d; M.wg = k; } } const W = D.wege[M.wg]; M.wi = W.length - 1; let bd = 1e9; for (let i = 1; i < W.length; i++) { const d = vonLinie([W[i - 1], W[i]], g.x, g.y); if (d < bd - 1) { bd = d; M.wi = i; } } }
    const W = D.wege[M.wg]; while (M.wi < W.length - 1 && Math.hypot(W[M.wi][0] - g.x, W[M.wi][1] - g.y) < 24) M.wi++; const [x, y] = W[M.wi], a = Math.atan2(y - g.y, x - g.x), sperrt = mobLeute(S).some(m => mobDabei(m) && m.w > .34 && abst(m, g) < 34 && Math.abs(winkel(Math.atan2(m.y - g.y, m.x - g.x) - a)) < .75); M.sperrt = sperrt ? 1 : 0;
    if (abst(g, h) < 104 && !sperrt && Math.hypot(x - g.x, y - g.y) > 8) { geh44_(S, g, x, y, v0, dt); drehe(g, g.ga, dt, 7); g.wand = 0; return; } g.v *= Math.max(0, 1 - dt * 9); if (abst(g, h) > 104) drehe(g, Math.atan2(h.y - g.y, h.x - g.x), dt, 4); return;
  }
  const d = abst(g, h); if (d > 38 && !(M.steht > .5 && d < 92)) { const P = M.sp; let i = P.length - 1; while (i > 0 && Math.hypot(P[i][0] - h.x, P[i][1] - h.y) < 32) i--; const q = P[i], nah = Math.hypot(q[0] - g.x, q[1] - g.y); let z = q; if (nah > 60) { let b = 1e9; for (let j = 0; j <= i; j++) { const e = Math.hypot(P[j][0] - g.x, P[j][1] - g.y); if (e < b + 4) { b = Math.min(b, e); z = P[Math.min(i, j + 2)]; } } } geh44_(S, g, z[0], z[1], v0 + (d > 90 ? 14 : 4), dt); drehe(g, g.ga, dt, 7); g.wand = 0; return; }
  /* Hannes steht: Er sucht sich eine Wand */
  if (M.steht > .5) { if (!g.wand) { let b = null; for (let i = 0; i < 16; i++) { const a = i * .3927; for (let r = 12; r < 64; r += 4) if (K.fest(g.x + Math.cos(a) * r, g.y + Math.sin(a) * r)) { if (!b || r < b[0]) b = [r, a]; break; } } g.wand = b ? [g.x + Math.cos(b[1]) * (b[0] - 13), g.y + Math.sin(b[1]) * (b[0] - 13), b[1] + Math.PI] : 1; if (b) regie(S, 'wand44'); } if (g.wand.length && geh44_(S, g, g.wand[0], g.wand[1], v0, dt) < 7) drehe(g, g.wand[2], dt, 6); else if (!g.wand.length) { g.v *= Math.max(0, 1 - dt * 9); drehe(g, h.a, dt, 2); } } else g.v *= Math.max(0, 1 - dt * 9);
}
function mobTick(S, E, dt) {
  const M = S.mo, D = S.D.mob44, h = S.held, g = mobGast(S), K = S.karte; if (h.tot || S.aus) return; gastTick44_(S, dt); if (M.wagen && M.wagen.t < M.wagen.d) M.wagen.t += dt;
  const L = mobLeute(S), an = L.filter(mobDabei), T = L.find(m => m.z === 'schirm'), rennt = h.v > 82 && abst(h, g) < 160; M.hz = Math.max(0, M.hz - dt);
  /* Reden: Was Hannes sagt, sagt er am Anfang */
  if (S.tut.startsWith('red_') && M.rd !== S.tut) { const m = L.find(m => 'red_' + m.id === S.tut); if (m) sagt44_(S, 'held', m.worte[m.hetzt ? m.r % m.worte.length : Math.min(m.r, m.worte.length - 1)]); } M.rd = S.tut;
  for (const m of L) {
    const dg = abst(m, g), dh = abst(m, h); if ((m.sz = (m.sz ?? zuf(S) * .2) - dt) <= 0) { m.sz = .24; m.frei = freiLinie44_(S, m, g); m.licht = hell(S, m.x, m.y, K.z(m.x, m.y) + 18); } m.k = Math.max(0, m.k - dt); m.hoch += (20 - m.hoch) * Math.min(1, dt * 8);
    if (m.z === 'drin') continue;
    if (m.z === 'wartet') { if (m.hilft) { drehe(m, Math.atan2(g.y - m.y, g.x - m.x), dt, 2); if (dh < 210 && !m.gs_ && M.los) { m.gs_ = 1; sagt44_(S, m.id, m.sagt[0]); } continue; } if (M.an && !M.alarm && (!m.ab || g.y < m.ab) && (dg < (m.nah || 250) && m.frei || m.ab && g.y < m.ab - 160)) m.z = 'folgt'; else { m.v = 0; drehe(m, Math.atan2(g.y - m.y, g.x - m.x) + Math.sin(S.t * .5 + m.nr) * .2, dt, 2); continue; } }
    if (m.z === 'geht') { if (geh44_(S, m, m.hx, m.hy, 46, dt) < 14 || dh > 430) { if (dh > 380) m.fort = 1; } drehe(m, m.ga ?? m.a, dt, 5); continue; }
    if (m.z === 'keller') { if (!m.tuer) m.tuer = D.tueren.map(q => [q, Math.hypot(q[0] - m.x, q[1] - m.y)]).sort((a, b) => a[1] - b[1])[0][0]; m.kz = (m.kz || 0) + dt; if (geh44_(S, m, m.tuer[0], m.tuer[1], m.hetzt ? 84 : 98, dt) < 22 || m.kz > 9 && dh > 300) { m.z = 'drin'; m.kz = 0; } drehe(m, m.ga ?? m.a, dt, 8); continue; }
    if (m.z === 'schirm') { m.treu -= dt; const a = Math.atan2(g.y - h.y, g.x - h.x), z = [g.x + Math.cos(a) * 30, g.y + Math.sin(a) * 30]; if (geh44_(S, m, z[0], z[1], 74, dt) < 14) drehe(m, a, dt, 4); else drehe(m, m.ga, dt, 6); if (m.treu <= 0 && dh > 0) { m.z = 'wartet'; m.gs_ = 1; m.hx = m.x; m.hy = m.y; const b = L.find(q => q.hetzt); if (b) sagt44_(S, b.id, 'Tewes! Weg von dem! Das hat ein Nachspiel!'); regie(S, 'hilftnicht44'); } continue; }
    /* Wut: Blicke, Rücken, Nachbarn */
    if (!m.hetzt && !M.alarm) { const sieht = blickt44(h, m) && dh < 178; m.an = misch(m.an || 0, sieht ? 1 : 0, Math.min(1, dt * 6)); let d = dg < 270 ? .006 * M.hs * 8 : 0; if (sieht) d = m.w > .2 ? -.075 : 0; else if (dh < 240 && Math.abs(winkel(Math.atan2(m.y - h.y, m.x - h.x) - h.a)) > 1.9) d += .024; if (rennt && dg < 270) d += .05; let n = 0, s = 0; for (const q of an) if (q !== m && !q.hetzt && abst(q, m) < 110) { n++; s += q.w; } if (n) d += (s / n - m.w) * .05; m.w = klemm(m.w + d * dt, 0, 1); }
    if (m.z === 'holt') {
      drehe(m, Math.atan2(g.y - m.y, g.x - m.x), dt, 8); m.v *= Math.max(0, 1 - dt * 9); m.ht -= dt; if (zwischen44_(h, m, g) || dh < 30 || T && zwischen44_(T, m, g, 15)) m.dk += dt; else if (blickt44(h, m, .32, 120)) m.dk += dt * .5;
      if (m.dk > .34 && m.w > .7 && zwischen44_(h, m, g) && zuf(S) < .55) { m.z = 'folgt'; m.k = 5.2; m.wurf = S.t; if (m.werf) { M.fl.push({ x: m.x, y: m.y, zx: g.x, zy: g.y, t: 0, d: .16 + dg / 430, wer: m.id }); fx(S, 'wurf', m.x, m.y); } else { m.w = Math.max(.1, m.w - .3); beule44_(S); } continue; }
      if (m.dk > .34) { m.z = 'folgt'; m.w = Math.max(.1, m.w - .13); m.k = 4.6; fx(S, 'senkt44', m.x, m.y); regie(S, 'gesenkt44'); continue; }
      if (m.ht <= 0) { m.z = 'folgt'; m.k = 5.2; m.wurf = S.t; if (m.werf) { M.fl.push({ x: m.x, y: m.y, zx: g.x, zy: g.y, t: 0, d: .16 + dg / 430, wer: m.id }); fx(S, 'wurf', m.x, m.y); regie(S, 'wurf44'); } else if (dg < 70) gastTrifft44_(S); } continue; }
    /* Ihr Platz im Ring: Wer wütend ist, geht nah heran und sucht die Lücke neben Hannes */
    let a = Math.atan2(m.y - g.y, m.x - g.x); const c = Math.atan2(h.y - g.y, h.x - g.x), w = winkel(a - c); if (m.w > .5 && !m.hetzt && Math.abs(w) < 1.5) a += (w < 0 ? -1 : 1) * .5; let R = m.hetzt ? 158 : m.werf ? 172 - 66 * m.w : m.w > .6 ? 50 : 156 - 90 * m.w; if (!M.los) R = Math.max(R, 62); let X = g.x + Math.cos(a) * R, Y = g.y + Math.sin(a) * R; for (let i = 1; i < 7 && K.fest(X, Y); i++) { const b = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .45 * (m.nr % 2 ? 1 : -1); X = g.x + Math.cos(b) * R; Y = g.y + Math.sin(b) * R; }
    if (!m.frei) [X, Y] = spurZiel44_(S, m, g); for (const q of L) if (q !== m && q.z !== 'drin') { const d = abst(q, m); if (d < 30 && d > .1) { X += (m.x - q.x) / d * (30 - d) * 2.2; Y += (m.y - q.y) / d * (30 - d) * 2.2; } } if (dh < 34) { X += (m.x - h.x) / (dh || 1) * (34 - dh) * 3; Y += (m.y - h.y) / (dh || 1) * (34 - dh) * 3; } if (dg < 32) { X += (m.x - g.x) / (dg || 1) * 40; Y += (m.y - g.y) / (dg || 1) * 40; }
    const e = Math.hypot(X - m.x, Y - m.y); if (e > 16) { geh44_(S, m, X, Y, dg > 260 ? 92 : m.k > 3 ? 30 : 68, dt); } else m.v *= Math.max(0, 1 - dt * 9); drehe(m, dg < 210 ? Math.atan2(g.y - m.y, g.x - m.x) : m.ga ?? m.a, dt, 6);
  }
  if (!M.an || M.alarm || M.auf) return;
  /* Einer hebt den Arm */
  const wild = an.filter(m => m.w > .6 && !m.hetzt).length; if (!M.auf && (M.am -= dt * klemm(.55 + wild * .16, .55, 1.5)) <= 0) { const q = an.filter(m => m.z === 'folgt' && !m.hetzt && m.w > .6 && m.k <= 0 && m.frei && (m.werf ? abst(m, g) > 56 && abst(m, g) < 236 : abst(m, g) < 62) && !zwischen44_(h, m, g, 20) && !(T && zwischen44_(T, m, g, 17)) && Math.abs(m.x - h.x) < 230 && Math.abs(m.y - h.y) < 300).sort((a, b) => b.w - a.w)[0]; if (q) { q.z = 'holt'; q.ht = q.werf ? 1.5 : 1.3; q.dk = 0; M.am = (2.7 + zuf(S) * 1.5) * klemm(1.2 - wild * .07, .5, 1.1); fx(S, 'heb44', q.x, q.y); regie(S, 'heb44'); } else M.am = .3; }
  for (const q of M.fl) if ((q.t += dt) >= q.d) { q.weg = 1; const a = { x: q.x, y: q.y }, b = { x: q.zx, y: q.zy }; fx(S, 'stein44', q.zx, q.zy); if (zwischen44_(h, a, b, 15)) { beule44_(S); const m = L.find(m => m.id === q.wer); if (m) m.w = Math.max(.1, m.w - .3); } else if (!(T && zwischen44_(T, a, b, 14)) && Math.hypot(g.x - q.zx, g.y - q.zy) < 19) gastTrifft44_(S); } M.fl = M.fl.filter(q => !q.weg);
  /* Der eine, der nicht wirft, sondern ruft */
  const B = an.find(m => m.hetzt); if (B && M.los && (M.rz -= dt) <= 0 && !M.hz && abst(B, g) < 330) { M.rz = 8.5 + zuf(S) * 4; const t = B.sagt[M.ri = ((M.ri ?? -1) + 1) % B.sagt.length]; sagt44_(S, B.id, t); fx(S, 'hetzt44', B.x, B.y); for (const m of an) if (m !== B && abst(m, B) < 270) m.w = klemm(m.w + M.hs, 0, 1); regie(S, 'hetzt44'); }
  if ((M.sz -= dt) <= 0) { M.sz = 2.7 + zuf(S) * 2; const l = an.filter(m => !m.hetzt && m.sagt && m.w > .3 && abst(m, h) < 300 && !S.rufe.some(q => q.wer === m.id && S.t - q.zeit < q.d)); if (l.length && !S.tut) { const m = l.sort((a, b) => (a.gz || 0) - (b.gz || 0))[0]; m.gz = S.t; sagt44_(S, m.id, m.sagt[(m.gi = (m.gi ?? -1) + 1) % m.sagt.length], 0); } }
}
function mobzaehlt_(S) { const M = S.mo; for (const m of ['mob_heil', 'mob_schlimm', 'mob_viele']) delete S.w[m]; if (M.treff === 0) S.w.mob_heil = 1; if (M.hp <= M.hp0 / 2) S.w.mob_schlimm = 1; if (M.um >= 7) S.w.mob_viele = 1; }
Object.assign(GERAETWENN, {
  gast44: (S, r) => { const g = mobGast(S); return Math.hypot(g.x - r[0], g.y - r[1]) < +r[2]; }, gastoben44: (S, r) => S.mo.los && mobGast(S).y < +r[0], gasthp44: (S, r) => S.mo.hp <= +r[0], um44: (S, r) => S.mo.um >= +r[0], umkehrt44: (S, r) => S.leute.some(m => m.id === r[0] && m.z === 'geht'), folgen44: (S, r) => mobLeute(S).filter(m => mobDabei(m) && !m.hetzt).length <= +r[0],
  wort44: (S, r) => S.mo.wort === r[0], wagenda44: S => !!S.mo.wagen && S.mo.wagen.t >= S.mo.wagen.d, hilft44: S => S.leute.some(m => m.z === 'schirm'), redet44: (S, r) => (S.leute.find(m => m.id === r[0])?.r || 0) >= +r[1],
});
Object.assign(GERAETTU, {
  mob44: (S, r) => { S.mo.an = r[0] === 'an' ? 1 : 0; S.mo.am = 6; }, los44: S => { const g = mobGast(S); S.mo.los = 1; S.mo.gs = [[g.x, g.y]]; S.mo.sp = [[S.held.x, S.held.y]]; g.y += 22; S.mo.rz = 5; fx(S, 'plumps44', g.x, g.y); },
  erstes44: (S, r) => { S.mo.wort = r[0]; for (const m of mobLeute(S)) if (!m.hetzt && !m.hilft) m.w = klemm(m.w - .16 * (m.zu?.[r[0]] || 0) - (r[0] === 'meiner' ? .1 : 0), 0, 1); }, wut44: (S, r) => { for (const m of mobLeute(S)) if (!m.hetzt && !m.hilft && (!r[1] || m.alt)) m.w = klemm(m.w + +r[0], .05, 1); }, hetze44: (S, r) => { S.mo.hs = +r[0]; }, staerkt44: (S, r) => { S.mo.hp = Math.min(S.mo.hp0, S.mo.hp + +r[0]); },
  sirene44: (S, r) => { const M = S.mo; M.alarm = r[0] === 'an' ? 1 : 0; if (M.alarm) M.starr = S.t + 5.6; for (const m of mobLeute(S)) { if (M.alarm) { if (mobDabei(m) || m.z === 'schirm') { if (m.z === 'schirm') m.hx = m.x; m.z = m.hilft ? 'schirm' : 'keller'; m.tuer = null; m.kz = 0; } else if (m.z === 'wartet' && !m.hilft) { m.z = 'keller'; m.vor_ = 1; m.tuer = null; m.kz = 0; } } else if (m.vor_) { m.vor_ = 0; m.z = 'wartet'; } else if (m.z === 'drin' || m.z === 'keller') { m.z = 'folgt'; m.w = klemm(m.w * .85 + .06, 0, 1); m.k = 3 + zuf(S) * 3; } } if (!M.alarm) { M.am = 5; M.rz = 3.5; } },
  fuhre44: (S, r) => { const [a, b, c, d, t] = r.map(Number); S.mo.wagen = { x0: a, y0: b, x1: c, y1: d, t: 0, d: t || 5 }; fx(S, 'lkw43', c, d); }, steigauf44: (S, r) => { S.mo.auf = r.map(Number); S.mo.vor = 0; }, mobzaehlt: S => mobzaehlt_(S),
});

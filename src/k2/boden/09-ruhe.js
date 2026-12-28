/* ===== ZU FUSS: Ruhe bewahren (seit 1943) =====
   Männer mit Gewehren, die nicht wissen, ob sie schießen sollen. Keiner von ihnen ist ein Gegner; jeder hat eine Unruhe zwischen 0 und 1, und bei 1 lädt er durch. Ohne Browser lauffähig; das Bild steht in 19-sassobild.js.
     ruhe { posten [{ id, tracht, x, y, a, n (Faktor, 1 = ruhiger Mann), hin [x, y] (dorthin geht er, wenn die Waffen weg sind) }, …],
       general { id, tracht, x, y, a, weg [[x, y], …] (bis zur Tür), rufe […] },
       junge [{ id, tracht, x, y, a, hin [x, y], ziel [x, y] }, …] (Eigene, die mit angelegter Waffe herumlaufen; ein Ruf von Hannes, und sie nehmen sie herunter),
       laeufer [{ tracht, x, y, weg [[x, y], …], v }, …] (rennen vorbei und verschwinden),
       segler [{ id, x, y, a, t (landet erst auf Anweisung), bruch, wenn, ohne (Merker) }, …], storch { von, steht, stein y, kante y, bis x }, verletzte [{ id, tracht, x, y, a, weg (Merker) }, …], bild [{ tracht, x, y, a, gewehr }, …] (stehen danach vor der Kamera), stapel [x, y] (dort lehnen danach die Gewehre) }
   Was die Männer unruhig macht (nur, solange sie ihn sehen; wer weggeht, zählt kaum): Rennen, Hannes vor dem General statt neben ihm, Hannes ganz allein vor ihren Gewehren, der Griff am Arm (er sieht aus wie das, was er ist), die Pistole, Eigene, die zielen, und jeder Segler, der noch herunterkommt.
   Was sie beruhigt: der italienische General in Sicht, seine Stimme, langsames Gehen, und zwei italienische Wörter aus Hannes' Mund (Merker worte_).
   Der General geht seinen Weg allein, solange Hannes in der Nähe ist. In zweitausend Metern Höhe bleibt er alle paar Schritte stehen. Am Arm (E.egon) geht er so schnell wie Hannes.
     wann: spannt .5 (der Unruhigste) · amziel (der General steht an der Tür) · amarm · gelandet id · storch kommt|steht|rollt|weg · zielt id (dieser Junge zielt noch)
     tu:   ruhe an|aus|los (der General geht) · general ruft · waffenweg · laeufer · segler id · junge id · storch kommt|rollt · trage an|aus · postenweg id … (die gehen jetzt mit ihm) · gondel
   Meldet: durchgeladen, nochmalgeladen, ruhig_id (ein Junge nimmt die Waffe herunter), general_steht, gelandet_id, storch_steht, storch_weg. */
function ruheNeu(S) {
  const D = S.D.ruhe; if (!D) return; const R = S.ru = { an: 0, arm: 0, max: 0, grund: '', mal: 0, rn: 0, wer: null, junge: {}, sg: [], st: null, stapel: 0, trage: 0, blick: 0, fest: 0 };
  R.p = D.posten.map(o => neuerMensch(S, { rp: 1, seite: 'b', leise: 1, nr: S.leute.length, un: .22, a0: o.a, sieht: 0, sicht: 1, ...o })); R.g = neuerMensch(S, { rp: 2, seite: 'b', leise: 1, nr: S.leute.length, a0: D.general.a, i: 0, geht: 0, ruft: 3, ...D.general, weg: 0 }); R.weg = D.general.weg; R.lauf = [];
  for (const q of D.segler) R.sg.push({ ...q, u: q.t ? 0 : 1, an: q.t ? 0 : 1 });
}
/* Nach einem Zwischenstand: Die Leute stehen in S.leute, hier wird wieder auf sie gezeigt */
function ruheLade(S) { const R = S.ru, f = m => m && S.leute.find(q => q.rp && q.nr === m.nr); R.p = R.p.map(f); R.g = f(R.g); R.lauf = R.lauf.map(f); for (const k in R.junge) R.junge[k] = f(R.junge[k]); R.wer = f(R.wer) || null; }
const sgDa = (S, q) => q.an && (!q.wenn || S.w[q.wenn]) && !S.w[q.ohne]; // welcher Segler dort liegt, hängt davon ab, wie Hannes gelandet ist
const ruPost = S => S.ru.p.filter(m => !m.fort), ruRuf = (S, wer, t, d = 1.9) => S.rufe.push({ wer, t, zeit: S.t, d, wichtig: 1 });
/* Ein Segler kommt herein: Weg vom Aufsetzpunkt zurückgerechnet, zuletzt rutscht er bergauf */
const seglerOrt = q => { const s = 1500 * (1 - q.u) ** 1.55; return [q.x + Math.sin(q.a) * -s, q.y + Math.cos(q.a) * s, Math.max(0, 1 - q.u * 1.28) * 130]; };
function beruhige(S, f, x, y, r) { for (const m of ruPost(S)) if (Math.hypot(m.x - x, m.y - y) < r) m.un = Math.max(0, m.un - f); }
function erschreckt(S, f, x, y, r) { for (const m of ruPost(S)) { const d = Math.hypot(m.x - x, m.y - y); if (d < r) m.un = Math.min(.97, m.un + f * (1 - d / r * .6) * Math.min(1.2, m.n)); } }
function ruheTick(S, E, dt) {
  const R = S.ru, D = S.D.ruhe, h = S.held, g_ = R.g, zwang = !!S.w.zwang_; g_.hoch = 22; if ((R.blick -= dt) <= 0) { R.blick = .2; for (const m of [...R.p, g_, ...R.lauf]) { m.licht = hell(S, m.x, m.y, boden(S, m) + 18); m.hoch = m.kniet ? 15 : 22; } for (const m of ruPost(S)) m.sieht = S.karte.frei(m.x, m.y, boden(S, m) + 24, h.x, h.y, boden(S, h) + h.hoch); }
  /* Hannes am Arm des Generals */
  const d = abst(h, g_); if (E.egon && R.an && R.geht && !R.ziel) { if (R.arm) R.arm = 0; else if (d < 58) { R.arm = 1; fx(S, 'kleid', h.x, h.y); regie(S, 'amarm'); } } if (R.arm && (d > 78 || h.liegt || h.tot)) R.arm = 0;
  /* Der General */
  let v = 0, z = null; if (R.an && R.geht && !R.ziel) {
    z = R.weg[g_.i]; if (z && Math.hypot(z[0] - g_.x, z[1] - g_.y) < (g_.i === R.weg.length - 1 ? 12 : 26)) z = R.weg[++g_.i]; if (!z) { R.ziel = 1; R.arm = 0; regie(S, 'general_steht'); }
    else if (R.arm) v = h.v > 8 ? Math.min(46, h.v + 4) : 0; else { g_.puste = (g_.puste ?? 6) - dt; if (g_.puste < -2.3) g_.puste = zwang ? 9 : 6; const bleibt = d > 165 || R.max > .66 || g_.puste < 0; if (bleibt && !g_.halt) regie(S, g_.puste < 0 ? 'general_puste' : d > 165 ? 'general_allein' : 'general_angst'); g_.halt = bleibt; v = bleibt ? 0 : zwang ? 33 : 24; }
    if (v) lauf(S, g_, z[0], z[1], v, dt); else { g_.v *= .8; drehe(g_, d > 165 ? Math.atan2(h.y - g_.y, h.x - g_.x) : -1.57, dt, 3); }
    g_.ruft -= dt * (R.max > .5 ? 1.7 : 1) * (R.arm ? .8 : 1); if (g_.ruft <= 0) { g_.ruft = zwang ? 8.5 : 5.6; g_.n_ = (g_.n_ || 0) + 1; ruRuf(S, g_.id, D.general.rufe[g_.n_ % D.general.rufe.length]); fx(S, 'ruf43', g_.x, g_.y); beruhige(S, S.w.vertraut_ ? .2 : zwang ? .1 : .14, g_.x, g_.y, 430); R.welle = { x: g_.x, y: g_.y, t: 0 }; }
  } else { g_.v = (g_.v || 0) * .8; drehe(g_, g_.a0, dt, 2); } if (R.welle && (R.welle.t += dt) > .8) R.welle = null;
  /* Seine eigene Stimme: Den Eigenen sagt sie: Waffe weg. Den anderen sagt sie nur etwas, wenn es ihre Wörter sind */
  if ((S.rufe_ || 0) > R.rn) { R.rn = S.rufe_; for (const k in R.junge) { const m = R.junge[k]; if (m.zielt && abst(m, h) < 340) { m.zielt = 0; m.kniet = 1; m.still = 1; regie(S, 'ruhig_' + k); } } const alt = S.t - (R.rt ?? -9) < 3.4; R.rt = S.t; if (S.w.worte_) beruhige(S, alt ? .04 : .15, h.x, h.y, 320); else erschreckt(S, .07, h.x, h.y, 260); }
  /* Die Jungen: laufen hinauf und zielen auf das Haus */
  for (const k in R.junge) { const m = R.junge[k], [x, y] = m.hin; m.hoch += ((m.kniet ? 15 : 24) - m.hoch) * Math.min(1, dt * 7); m.lage = m.kniet ? 'kniet' : 'steht'; if (Math.hypot(x - m.x, y - m.y) > 10 && !m.still) { lauf(S, m, x, y, 88, dt); m.kniet = 0; } else { m.v = 0; drehe(m, Math.atan2(m.ziel[1] - m.y, m.ziel[0] - m.x), dt, 5); if (!m.still) { m.kniet = 1; m.zielt = 1; } } m.licht ??= .8; }
  R.lauf = R.lauf.filter(m => { const z = m.pf[m.i]; if (!z) { m.fort = 1; return 0; } m.x += (z[0] - m.x) / Math.hypot(z[0] - m.x, z[1] - m.y) * m.v0 * dt; m.y += (z[1] - m.y) / Math.hypot(z[0] - m.x, z[1] - m.y) * m.v0 * dt; drehe(m, Math.atan2(z[1] - m.y, z[0] - m.x), dt, 8); m.v = m.v0; m.schritt += m.v0 * dt / 25; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 9) m.i++; return 1; });
  /* Die Unruhe */
  R.max = 0; const zielend = Object.values(R.junge).filter(m => m.zielt);
  for (const m of ruPost(S)) {
    if (R.weg_) { if (m.hin && Math.hypot(m.hin[0] - m.x, m.hin[1] - m.y) > 9) lauf(S, m, m.hin[0], m.hin[1], 44, dt); else { m.v = 0; drehe(m, m.a1 ?? m.a0, dt, 2); } m.un = 0; m.legt = 0; continue; }
    const dh = abst(m, h), dg = abst(m, g_), nah = klemm(1 - (dh - 60) / 400, 0, 1); let up = 0, gr = '', gm = 0; const dazu = (f, w) => { up += f; if (f > gm) { gm = f; gr = w; } }, ri = Math.atan2(h.y - m.y, h.x - m.x), hinten = Math.abs(winkel(ri - m.a0)) > 1.9 && dh > 84 && h.v < 70, geht = h.v > 8 && Math.cos(h.a - ri) > .1 ? .38 : 1; // wer hinter ihnen herumschleicht, fällt nicht auf, wer weggeht, macht keine Angst
    if (R.an && dh < 460 && m.sieht && !hinten && !h.tot) { up += .13 * nah * geht * (h.v < 8 ? .45 : 1); /* ein Fremder, der näher kommt */ if (h.v > 70) dazu(.46 * nah, 'lauf'); if (h.liegt) dazu(.13 * nah, 'liegt'); if (!R.arm && dh < dg - 34 && dh < 360) dazu((.05 + .13 * nah) * geht, d > 190 ? 'allein' : 'vorn'); if (R.arm) dazu(.085 * nah, 'arm'); if (zwang && d < 120) dazu(.045 * nah, 'zwang'); if (dh < 74) dazu(.12 * geht, 'nah'); }
    if (R.an) for (const j of zielend) if (abst(m, j) < 660) dazu(.075, 'junge'); let ab = .03; if (h.v < 50) ab += .02; if (dg < 340) ab += .03; if (!up) ab += .04; m.un = klemm(m.un + (up * m.n - ab / Math.sqrt(m.n)) * dt * (R.an ? 1 : 0), 0, 1); if (m.un > R.max) { R.max = m.un; R.grund = gr; R.wer = m; }
    const zu = dh < 480 && m.sieht ? h : zielend[0] || g_; drehe(m, dh < 520 || zielend.length ? Math.atan2(zu.y - m.y, zu.x - m.x) : m.a0, dt, m.un > .5 ? 4 : 1.6); m.legt = m.un > .6 || m.legt && m.un > .46 ? 1 : 0; m.v = 0;
    if (m.un >= 1 && !R.fest) { R.mal++; m.un = .7; R.fest = 4; fx(S, 'laden43', m.x, m.y); if (R.mal === 1) { S.w.geladen_ = 1; g_.ruft = Math.min(g_.ruft, .5); for (const q of ruPost(S)) if (q !== m) q.un *= .7; regie(S, 'durchgeladen'); } else { regie(S, 'nochmalgeladen'); S.aus = S.D.schwer; return; } }
  } R.fest = Math.max(0, R.fest - dt);
  /* Segler: kommen herein, setzen auf, rutschen. Wo sie liegen, geht man außen herum */
  for (const q of R.sg) { if (!sgDa(S, q)) continue; if (q.u < 1) { const vor = q.u; q.u = Math.min(1, q.u + dt / 4.2); if (vor < .78 && q.u >= .78) { const [x, y] = seglerOrt(q); fx(S, q.bruch ? 'bruch43' : 'setztauf43', x, y); } if (q.u >= 1) { erschreckt(S, q.bruch ? .3 : .17, q.x, q.y, 1100); regie(S, 'gelandet_' + q.id); if (R.st) continue; } else continue; } if (q.bruch) continue; const c = Math.cos(q.a), s = Math.sin(q.a), dx = h.x - q.x, dy = h.y - q.y, u = dx * c + dy * s, w = -dx * s + dy * c; if (Math.abs(w) < 104 && Math.abs(u) < 24) { const p = (24 - Math.abs(u)) * (u < 0 ? -1 : 1); h.x += p * c; h.y += p * s; } }
  /* Der Storch */
  const T = R.st; if (T) { T.t += dt; const P = D.storch; if (T.ph === 'kommt') { const u = Math.min(1, T.t / 6.5), e = 1 - (1 - u) ** 1.7; T.x = misch(P.von[0], P.steht[0], e); T.y = misch(P.von[1], P.steht[1], e); T.a = -1.57; T.l = Math.max(0, 1 - u * 1.5) * 90; T.v = (1 - u) * 260; if (u >= 1) { T.ph = 'steht'; T.t = 0; fx(S, 'setztauf43', T.x, T.y); regie(S, 'storch_steht'); } }
    else if (T.ph === 'steht') { T.v = 0; T.l = 0; drehe(T, 1.57, dt, .9); }
    else if (T.ph === 'rollt') { T.v = T.t < 1.6 ? 0 : Math.min(330, T.v + 64 * dt); T.y += T.v * dt; T.x += (P.bis - P.steht[0]) / (S.karte.h - P.steht[1]) * T.v * dt + Math.sin(T.t * 2.1) * 7 * dt; T.wackel = T.v ? Math.sin(T.t * 11) * Math.min(3, T.v / 60) : Math.sin(T.t * 40) * .8; if (T.t > 1.6 && !T.los) { T.los = 1; fx(S, 'los43', T.x, T.y); } if (!T.stoss && T.y > P.stein) { T.stoss = 1; fx(S, 'stoss43', T.x, T.y); regie(S, 'storch_stoss'); } T.l = T.y > P.kante ? -(T.y - P.kante) * .12 : 0; if (T.y > S.karte.h + 500) { T.ph = 'weg'; regie(S, 'storch_weg'); } if (T.v > 30 && h.y > T.y - 60 && h.y < T.y + 210 && Math.abs(h.x - T.x) < 60) h.x += (h.x < T.x ? -1 : 1) * 170 * dt; } }
}
/* Wo der Holm liegt und wer darunter: die Verletzten im zerbrochenen Segler liegen dort, bis sie jemand trägt */
Object.assign(GERAETWENN, {
  spannt: (S, r) => S.ru.max >= +r[0], amziel: S => !!S.ru.ziel, amarm: S => !!S.ru.arm, gelandet: (S, r) => S.ru.sg.some(q => q.id === r[0] && q.u >= 1), storch: (S, r) => r[0] === 'weg' ? S.ru.st?.ph === 'weg' : S.ru.st?.ph === r[0], zielt: (S, r) => !!S.ru.junge[r[0]]?.zielt,
});
Object.assign(GERAETTU, {
  ruhe: (S, r) => { if (r[0] === 'los') { S.ru.geht = 1; return; } S.ru.an = r[0] === 'an' ? 1 : 0; if (!S.ru.an) S.ru.arm = 0; }, general: S => { S.ru.g.ruft = 0; },
  waffenweg: S => { const R = S.ru; R.weg_ = 1; R.an = 0; R.max = 0; R.stapel = 1; for (const k in R.junge) Object.assign(R.junge[k], { zielt: 0, still: 1, kniet: 0 }); },
  laeufer: S => { for (const o of S.D.ruhe.laeufer) { const m = neuerMensch(S, { rp: 3, seite: 'd', leise: 1, nr: S.leute.length, i: 0, licht: .8, v0: o.v || 96, ...o, pf: o.weg, weg: 0 }); S.ru.lauf.push(m); } fx(S, 'rennen43', S.D.ruhe.laeufer[0]?.x, S.D.ruhe.laeufer[0]?.y); },
  segler: (S, r) => { const q = S.ru.sg.find(q => q.id === r[0]); if (q && !q.an) { q.an = 1; fx(S, 'sausen43', q.x, q.y); } }, junge: (S, r) => { const o = S.D.ruhe.junge.find(q => q.id === r[0]); if (o && !S.ru.junge[o.id]) S.ru.junge[o.id] = neuerMensch(S, { rp: 3, seite: 'd', leise: 1, nr: S.leute.length, zielt: 0, licht: .8, ...o }); },
  storch: (S, r) => { const R = S.ru, P = S.D.ruhe.storch; if (r[0] === 'kommt') { if (!R.st) R.st = { ph: 'kommt', t: 0, x: P.von[0], y: P.von[1], a: -1.57, l: 90, v: 260 }; } else if (R.st?.ph === 'steht') Object.assign(R.st, { ph: 'rollt', t: 0, a: 1.57, v: 0 }); }, trage: (S, r) => { S.ru.trage = r[0] === 'an' ? 1 : 0; }, postenweg: (S, r) => { for (const m of S.ru.p) if (r.includes(m.id)) m.fort = 1; }, gondel: S => { S.ru.gondel = S.t; },
});

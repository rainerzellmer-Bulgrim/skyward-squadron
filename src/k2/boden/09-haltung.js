/* ===== ZU FUSS: Haltung (seit 1944) =====
   Ein Haus voller Offiziere mit gezogenen Pistolen, und keiner weiß, wer zu wem gehört. Wer rennt, ist verdächtig, wer stehen bleibt, auch. Wer aufrecht geht, langsam, und grüßt, kommt vorbei. Ohne Browser lauffähig; das Bild steht in 19-zhaltungbild.js.
     haltung { posten [{ id, tracht, x, y, a, n (wie genau er hinsieht, 1 = gewöhnlich), r (so nah darf man ungegrüßt vorbei, sonst 56), gewehr, wenn: Merker, bis: Merker (dann ist er fort), geh [[x, y], …] (geht dort auf und ab), hin [[x, y], …] (geht dort einmal entlang und verschwindet), v,
                         kennt: 1 (kennt Egons Gesicht), stumm: 1 (fragt nie) }, …],
               egon { tracht, weg [[x, y], …] (sein Weg, wenn er abgeführt wird; [x, y, 1]: da geht er durch eine Tür und wartet dahinter) }, fragen […], weiter […], feuer [x0, y0, x1, y1] (in diesem Rechteck wird geschossen) }
   Verdacht (S.ha.v, 0 bis 1): rennen, stehen und schauen, ungegrüßt vorbeigehen, weitergehen, wenn einer „Halt“ ruft. Ruhiger Schritt und ein Gruß zur rechten Zeit nehmen ihn wieder weg. Bei 1 ist es vorbei (S.D.schwer).
   Egon: am Arm geht er so schnell wie Hannes, der Knopf SEITE wechselt, auf welcher Seite er geht; wer ihn kennt, darf sein Gesicht nicht sehen, also gehört Hannes dazwischen. Abgeführt geht er voraus, die Hände auf dem Rücken, und Hannes muss so dahinter bleiben, wie man hinter einem Gefangenen geht: nicht zu nah, nicht zu weit.
     wann: verdacht .5 · gegruesst n · gefragt (einer hat Halt gerufen) · egonda x y r · postenda id x y r
     tu:   haltung an|aus · verdacht +.2 · egon44 arm|ab [n: ab diesem Wegpunkt]|warte|geht|weg|steht x y · salve s (so lange wird auf jede schnelle Bewegung geschossen)
   Meldet: halt (einer ruft), durch (er lässt ihn weiter), gegruesst, salvetrifft. */
function haltungNeu(S) {
  const D = S.D.haltung; if (!D) return; const R = S.ha = { an: 0, v: 0, gruss: 0, n: 0, grund: '', frage: null, art: '', seite: 1, sch: 0, st: 0, blick: 0, steht: 0, wer: null, lage: '' };
  R.p = D.posten.map(o => neuerMensch(S, { rp: 3, seite: 'b', leise: 1, nr: S.leute.length, a0: o.a, n: 1, r: 56, i: 0, sieht: 0, sicht: 1, licht: .3, ...o, fort: o.wenn ? 1 : 0 }));
}
function haltungLade(S) { const R = S.ha, f = m => m && S.leute.find(q => q.rp === 3 && q.nr === m.nr); R.p = R.p.map(f); R.eg = f(R.eg) || null; R.wer = f(R.wer) || null; if (R.frage) R.frage.m = f(R.frage.m); }
const haDa = S => S.ha.p.filter(m => !m.fort), haSag = (S, m, l) => S.rufe.push({ wer: m.id, t: l[(S.ha.nr_ = (S.ha.nr_ || 0) + 1) % l.length], zeit: S.t, d: 2.2, wichtig: 1 });
/* Wo Egon am Arm geht: links oder rechts neben Hannes, und wo eine Wand ist, dahinter */
function armOrt(S) { const h = S.held, R = S.ha, a = h.a + 1.5 * R.seite; for (const [w, r] of [[a, 21], [a + .7 * R.seite, 21], [h.a + 3.14, 22]]) { const x = h.x + Math.cos(w) * r, y = h.y + Math.sin(w) * r; if (!S.karte.fest(x, y)) return [x, y]; } return [h.x - Math.cos(h.a) * 16, h.y - Math.sin(h.a) * 16]; }
function haltungTick(S, E, dt) {
  const R = S.ha, D = S.D.haltung, h = S.held, eg = R.eg, m_ = c => !!S.w[c];
  for (const m of R.p) { if (m.fort && m.wenn && !m.weg_ && m_(m.wenn)) m.fort = 0; if (!m.fort && m.bis && m_(m.bis)) { m.fort = 1; m.weg_ = 1; } }
  if ((R.blick -= dt) <= 0) { R.blick = .15; for (const m of haDa(S)) { m.licht = hell(S, m.x, m.y, boden(S, m) + 18); m.sieht = abst(m, h) < 330 && S.karte.frei(m.x, m.y, boden(S, m) + 22, h.x, h.y, boden(S, h) + 20); } if (eg) eg.licht = hell(S, eg.x, eg.y, boden(S, eg) + 18); }
  /* Egon */
  if (eg) {
    if (R.art === 'arm') { if (E.egon) { R.seite *= -1; fx(S, 'kleid', h.x, h.y); } const [x, y] = armOrt(S), d = Math.hypot(x - eg.x, y - eg.y); if (d > 260) { eg.x = x; eg.y = y; } eg.v = d > 2 ? h.v : 0; const k = Math.min(1, dt * 9); eg.x += (x - eg.x) * k; eg.y += (y - eg.y) * k; eg.schritt += h.v * dt / 25; drehe(eg, h.a, dt, 8); }
    else if (R.art === 'ab') { const z = D.egon.weg[eg.i], d = abst(eg, h); if (!z || eg.halt || d > 190) eg.v = 0; else { if (Math.hypot(z[0] - eg.x, z[1] - eg.y) < 12) { if (z[2]) { eg.durch = 1; eg.halt = 1; } eg.i++; } lauf(S, eg, z[0], z[1], S.w.bein_ ? 32 : 40, dt); } }
    else { eg.v = 0; if (weite_(eg, h) < 260) drehe(eg, Math.atan2(h.y - eg.y, h.x - eg.x), dt, 3); }
  }
  /* Der Gruß */
  R.gruss = Math.max(0, R.gruss - dt);
  if ((E.gruss || E.ruf) && R.gruss <= 0 && R.art !== 'ab') { R.gruss = 1.5; fx(S, 'gruss44', h.x, h.y); let n = 0; for (const m of haDa(S)) if (m.sieht && !m.gut && abst(m, h) < 172) { m.gut = 1; m.gr = 1.3; n++; } if (n) { R.n += n; R.v = Math.max(0, R.v - .12 * n); regie(S, 'gegruesst'); } else if (haDa(S).some(m => m.sieht && abst(m, h) < 240)) R.v = Math.min(.95, R.v + .03); /* Wer zweimal grüßt, fällt auf */ }
  /* Einer hat Halt gerufen: stehen bleiben, grüßen, weitergehen */
  if (R.frage) { const q = R.frage; q.t += dt; if (h.v > 22 && q.t > .9) { R.v += dt * .42; R.grund = 'weiter'; } if (R.gruss > 1.2 && h.v < 24 || R.art === 'ab' && h.v < 10 && q.t > 1.6 || q.t > 7) { R.v = Math.max(0, R.v - .14); haSag(S, q.m, D.weiter); q.m.gr = 1.2; R.frage = null; regie(S, 'durch'); } }
  /* Wer sieht was? */
  R.steht = h.v < 8 && !S.tut ? R.steht + dt : 0; let up = 0, gr = '', mx = 0; const dazu = (f, w) => { up += f; if (f > mx) { mx = f; gr = w; } };
  for (const m of haDa(S)) {
    const d = abst(m, h); m.gr = Math.max(0, (m.gr || 0) - dt);
    if (m.hin) { const z = m.hin[m.i]; if (!z) { m.fort = 1; m.weg_ = 1; continue; } lauf(S, m, z[0], z[1], m.v0 || 44, dt); if (Math.hypot(z[0] - m.x, z[1] - m.y) < 10) m.i++; }
    else if (m.geh && !(m.sieht && d < 110)) { const z = m.geh[m.i % m.geh.length]; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 10) m.i++; lauf(S, m, z[0], z[1], m.v0 || 30, dt); } else { m.v = 0; drehe(m, m.sieht && d < 240 ? Math.atan2(h.y - m.y, h.x - m.x) : m.a0, dt, 3.4); }
    if (!R.an || !m.sieht || d > 300 || h.tot) continue; const nah = klemm(1.15 - d / 300, 0, 1) * m.n;
    if (h.v > 70) dazu(.62 * nah, 'rennt'); else if (R.steht > 1.6 && !R.frage) dazu(.17 * nah, 'steht'); if (h.liegt) dazu(.5 * nah, 'liegt');
    if (R.art === 'arm' && m.kennt && d < 190 && Math.abs(winkel(Math.atan2(m.y - eg.y, m.x - eg.x) - eg.a)) < 1.7) { // nur wer das Gesicht sieht, von hinten erkennt ihn keiner
      const da_ = abst(m, eg), quer = Math.abs(winkel(Math.atan2(h.y - m.y, h.x - m.x) - Math.atan2(eg.y - m.y, eg.x - m.x))); if (!(d < da_ - 4 && quer < Math.atan2(13, Math.max(20, d)) + .06)) dazu(.62 * klemm(1.25 - d / 190, 0, 1), 'kennt'); }
    if (R.art === 'ab' && !eg.durch) { const e = abst(eg, h); if (e < 30) dazu(.12 * nah, 'nah'); else if (e > 112) dazu(.2 * nah, 'weit'); }
    if (!m.gut && !m.stumm && !R.frage && R.art !== 'ab' && d < m.r) { m.gut = 1; R.frage = { m, t: 0 }; R.v = Math.min(.96, R.v + .24 * m.n); R.grund = 'gruss'; haSag(S, m, D.fragen); fx(S, 'halt44', m.x, m.y); regie(S, 'halt'); }
  }
  if (up) { R.v += up * dt; R.grund = gr; } else R.v = Math.max(0, R.v - dt * (h.v > 18 && h.v < 64 ? .075 : .03)); R.lage = up > .02 ? gr : '';
  /* Schüsse auf dem Flur: auf alles, was schnell ist */
  R.hast = h.v > 66 || h.liegt ? (R.hast || 0) + dt : 0;
  if (R.sch > 0) { R.sch -= dt; R.st -= dt; const [a, b, c, d] = D.feuer, hier = h.x > a && h.x < c && h.y > b && h.y < d; if (R.st <= 0) { R.st = .16 + zuf(S) * .5; const x = a + 14 + zuf(S) * (c - a - 28), y0 = klemm(h.y + zuf2(S) * 300, b + 20, d - 20), auf = zuf(S) < .5; fx(S, 'flur44', auf ? a + 4 : c - 4, y0, { x1: x, y1: klemm(y0 + (zuf(S) < .5 ? -1 : 1) * (150 + zuf(S) * 160), b, d) }); if (hier && R.hast > .55) { treffer(S, h, 1, { a: 0, x: h.x, y: h.y }); regie(S, 'salvetrifft'); } } }
  if (R.v >= 1 && R.an && !S.aus) { R.v = 1; S.aus = S.D.schwer; }
}
const weite_ = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/* So schnell geht man höchstens, wenn einer am Arm hängt oder vor einem hergeht */
const haltungFuss = (S, v) => S.ha.art === 'arm' ? Math.min(v, S.w.bein_ ? 40 : 50) : S.ha.gruss > .7 && v > 44 ? 44 : v;
Object.assign(GERAETWENN, { verdacht: (S, r) => S.ha.v >= +r[0], gegruesst: (S, r) => S.ha.n >= (r[0] === undefined ? 1 : +r[0]), gefragt: S => !!S.ha.frage, postenda: (S, r) => { const m = S.leute.find(m => m.rp === 3 && m.id === r[0] && !m.fort); return !!m && Math.hypot(m.x - r[1], m.y - r[2]) < +r[3]; }, egonda: (S, r) => !!S.ha.eg && Math.hypot(S.ha.eg.x - r[0], S.ha.eg.y - r[1]) < +r[2] });
Object.assign(GERAETTU, {
  haltung: (S, r) => { S.ha.an = r[0] === 'an' ? 1 : 0; if (!S.ha.an) { S.ha.frage = null; S.ha.lage = ''; } }, verdacht: (S, r) => { S.ha.v = klemm(S.ha.v + +r[0], 0, .97); }, salve: (S, r) => { S.ha.sch = +r[0]; S.ha.st = .1; },
  egon44: (S, r) => { const R = S.ha, D = S.D.haltung.egon; if (r[0] === 'steht') { if (!R.eg) R.eg = neuerMensch(S, { rp: 3, id: 'egon44', seite: 'd', leise: 1, nr: S.leute.length, tracht: D.tracht, licht: .4, i: 0, a: 1.57 }); R.eg.x = +r[1]; R.eg.y = +r[2]; R.eg.fort = R.eg.durch = R.eg.halt = 0; R.art = ''; } else if (r[0] === 'weg') { if (R.eg) R.eg.fort = 1; R.eg = null; R.art = ''; } else if (!R.eg) return; else if (r[0] === 'warte') R.eg.halt = 1; else if (r[0] === 'geht') R.eg.halt = 0; else { R.art = r[0]; R.eg.halt = R.eg.durch = 0; R.eg.i = +r[1] || 0; } },
});

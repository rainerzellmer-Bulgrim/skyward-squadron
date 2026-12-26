/* ===== ZU FUSS: Beschatter und Straßenbahn (Berlin 1936) =====
   Ein Mann in trupps mit fried: 1 und spitzel: { name, ab, weit, geduld, nach, wieder, eng } jagt niemanden. Er geht Hannes in seiner Spur nach und will sehen, wen der trifft:
     ab Abstand, den er hält · weit so weit sieht er · geduld so viele Sekunden ohne Sicht, dann ist er abgehängt · nach so lange braucht er durch eine Tür (setz) · wieder so nah muss man ihm danach kommen, damit er einen wieder aufnimmt · eng [[x, y, r, ab], …] an diesen Stellen (Fahrstuhl) rückt er auf oder bleibt weiter weg.
   Wer abgehängt ist, geht die Punkte suche [[x, y], …] des Einsatzes ab, soweit sie im selben Teil der Karte liegen, und schaut sich dort um.
   Er sieht nichts durch Regale, Zäune und Straßenbahnen, in der Dunkelheit (Merker finster) fast nichts, und unter Leuten mit deckt: 1 verliert er einen aus den Augen. Verdacht (arg, 0 bis 1) steigt, wenn man vor seinen Augen rennt, kriecht oder auf ihn zugeht. Bei 1 greift er zu, dann ist er ein gewöhnlicher Verfolger.
     Wo er gerade steht (was): folgt, sucht, weg (abgehängt), tuer (kommt gleich nach).
     Bedingungen: beschattet, allein, schattennah r. Anweisungen: zeig id (jetzt erkennt man ihn) · verdacht .3 · abhaengen · streif id x y zx zy (der Abgehängte taucht hier auf und geht dorthin) · donner.
     Gemeldet (rufe, und als Bedingung war …): abgehaengt (keiner mehr da), einerweg, wieder, dichter, greift.
   tram { y, b, l, v, x0, x1, takt [von, bis] }: eine Straßenbahn quer über die Karte. Sie nimmt die Sicht und versperrt den Weg. Steht jemand auf den Schienen, klingelt und hält sie. */
const schatten_ = S => S.leute.filter(m => m.spitzel && da(m) && m.was !== 'weg');
function spitzelNeu(S) { if (S.D.tram) S.tram = { an: 0, t: 5, x: 0, v: 0, ri: 1, gl: 0 }; if (Object.values(S.D.trupps || {}).some(t => t.some(m => m.spitzel))) { S.hspur = [[S.held.x, S.held.y]]; S.hab = 0; } }
function siehtDich(S, e) {
  const h = S.held, P = e.spitzel, d = abst(e, h); if (d > (S.w.finster ? 46 : P.weit || 420) || d > 20 && inMenge(S, h) || S.D.zonen && zoneVon(S, e.x, e.y) !== zoneVon(S, h.x, h.y)) return false;
  return !(S.tram?.an && tramQuer(S, e, h)) && sieht(S, e, h);
}
const verliert_ = (S, e) => { if (e.was === 'weg') return; e.was = 'weg'; e.zl = [e.x, e.y]; e.wd = 0; fx(S, 'entwischt', S.held.x, S.held.y); regie(S, schatten_(S).length ? 'einerweg' : 'abgehaengt'); };
/* Hannes geht durch eine Tür: Wer ihn dabei sieht, kommt nach, wer nicht, steht davor und sucht */
function spitzelTuer(S, x, y) {
  if (!S.hspur) return; S.hab += S.hspur.length; S.hspur = [[x, y]];
  for (const e of schatten_(S)) if (e.zustand !== 'kampf' && e.was !== 'tuer' && (e.sah_ || e.ohne < 1.3)) Object.assign(e, { was: 'tuer', tw: (e.spitzel.nach || 4) + (e.nr % 3) * .8, tx: x, ty: y, sicht: 0 }); else if (e.zustand !== 'kampf') verliert_(S, e);
}
function spitzelTick(S, e, dt) {
  const h = S.held, P = e.spitzel, p = S.hspur, steh = (a, v = 2.4) => { e.v *= Math.max(0, 1 - dt * 9); drehe(e, a, dt, v); }; e.was ??= 'folgt'; e.arg ??= 0; e.ohne ??= 0; e.hoch += (24 - e.hoch) * Math.min(1, dt * 7); e.lage = 'steht';
  if (e.zustand !== 'wacht') { e.zustand = 'wacht'; e.was = 'sucht'; e.ohne = 3; e.arg = .75; e.fried = 1; } // nach einer Jagd geht er wieder nach
  if (e.was === 'tuer') { e.sicht = 0; if ((e.tw -= dt) > 0) return; Object.assign(e, { x: e.tx, y: e.ty, was: 'folgt', ohne: 0, sp: S.hab, letz: S.hab + p.length - 1 }); fx(S, 'tuerauf', e.x, e.y); }
  const s = e.sah_ = siehtDich(S, e), d = abst(e, h), zu = Math.atan2(h.y - e.y, h.x - e.x);
  if (e.was === 'weg') { // Er steht da und sucht. Wer ihm vor die Füße läuft, hat ihn wieder
    e.wd = s && d < (P.wieder || 150) && Math.cos(zu - e.a) > .1 ? (e.wd || 0) + dt : 0; if (e.wd > 1.1) { Object.assign(e, { was: 'folgt', ohne: 0, sp: undefined, arg: Math.min(.8, e.arg + .15) }); regie(S, 'wieder'); return; }
    if (e.zl && Math.hypot(e.zl[0] - e.x, e.zl[1] - e.y) > 9) { e.wt = 0; lauf(S, e, ...e.zl, TEMPO.weg * 1.4, dt); return; } steh((e.a0 ??= e.a) + Math.sin(S.t * .7 + e.nr) * 2.4);
    if ((e.wt = (e.wt || 0) + dt) > (e.zs ? 5 : 3.5)) { const Z = zoneVon(S, e.x, e.y), l = (S.D.suche || []).filter(q => zoneVon(S, ...q) === Z && Math.hypot(q[0] - e.x, q[1] - e.y) > 60); e.wt = 0; if (l.length) { e.zl = l[(e.zs = (e.zs || 0) + 1) % l.length]; e.a0 = undefined; } } return;
  }
  /* Was ihm auffällt */
  if (s) { e.ohne = 0; e.was = 'folgt'; e.letz = S.hab + p.length - 1; const alt = e.arg, auf = d < 66 && h.v > 20 && Math.cos(h.a - Math.atan2(e.y - h.y, e.x - h.x)) > .8; e.arg = klemm(e.arg + dt * (h.v > 70 ? .46 : h.liegt ? .3 : auf ? .34 : -.02), 0, 1); if (alt < .6 && e.arg >= .6) regie(S, 'dichter');
    if (e.arg >= 1) { e.fried = 0; e.offen = 1; regie(S, 'greift'); return alarm(S, e, h.x, h.y); } }
  else { e.ohne += dt; if (e.ohne > (P.geduld || 6.5)) return verliert_(S, e); }
  /* In der Spur nachgehen, Punkt für Punkt */
  if (e.sp === undefined || e.sp < S.hab || e.sp >= S.hab + p.length) { let b = 0, bw = 1e9; for (let j = p.length - 1; j >= 0; j--) { const q = Math.hypot(p[j][0] - e.x, p[j][1] - e.y); if (q < bw - 3) { bw = q; b = j; } } e.sp = S.hab + b; }
  const eng = (P.eng || []).find(q => Math.hypot(q[0] - h.x, q[1] - h.y) < q[2]), ab = (eng ? eng[3] : P.ab || 185) * (e.arg > .6 ? .62 : 1); let j = e.sp - S.hab; const ende = Math.min(p.length - 1, (e.letz ?? 1e9) - S.hab + (s || inMenge(S, h) ? 0 : 9)); while (j < ende && Math.hypot(p[j][0] - e.x, p[j][1] - e.y) < 14) j++; e.sp = S.hab + j;
  if (s && (d < ab + 8 || h.v < 5 && d < ab + 46)) { e.still = (e.still || 0) + dt; steh(e.still > .5 && d < ab + 70 ? zu + (e.nr % 2 ? 1.1 : -1.1) : zu); return; } e.still = 0; // Er bleibt stehen, wenn du stehst, und schaut ein Schaufenster an
  const z = p[j]; if (!z || j >= ende && Math.hypot(z[0] - e.x, z[1] - e.y) < 14) { e.was = s ? 'folgt' : 'sucht'; steh(s ? zu : (e.a0_ = (e.a0_ ?? e.a) + dt * 1.6), 4); return; } e.a0_ = undefined;
  const v = s ? klemm(36 + (d - ab) * .7, 36, 92) : 88, x = e.x, y = e.y; lauf(S, e, z[0], z[1], v, dt); if (Math.hypot(e.x - x, e.y - y) < v * dt * .2) { if ((e.fest = (e.fest || 0) + dt) > 1.2 && !S.tram?.an) { e.x = z[0]; e.y = z[1]; e.fest = 0; } } else e.fest = 0;
}
/* ----- Straßenbahn ----- */
const tramFest = (S, x, y) => { const T = S.tram, D = S.D.tram; return Math.abs(y - D.y) < D.b / 2 + 7 && Math.abs(x - T.x) < D.l / 2 + 7; };
const tramQuer = (S, a, b) => { const T = S.tram, D = S.D.tram; if ((a.y - D.y) * (b.y - D.y) > 0) return false; const x = a.x + (b.x - a.x) * (D.y - a.y) / (b.y - a.y || 1); return Math.abs(x - T.x) < D.l / 2; };
function tramTick(S, dt) {
  const T = S.tram, D = S.D.tram; if (!T.an) { if ((T.t -= dt) > 0) return; T.an = 1; T.ri = -T.ri; T.x = T.ri > 0 ? D.x0 : D.x1; T.v = D.v; fx(S, 'glocke', klemm(T.x, 0, S.karte.w), D.y); }
  const vor = S.leute.some(m => da(m) && Math.abs(m.y - D.y) < D.b / 2 + 14 && (m.x - T.x) * T.ri > D.l / 2 - 6 && (m.x - T.x) * T.ri < D.l / 2 + 84); T.v += klemm((vor ? 0 : D.v) - T.v, -260 * dt, 70 * dt); T.steht = vor && T.v < 6 ? (T.steht || 0) + dt : 0; if (vor && (T.gl -= dt) <= 0) { T.gl = 1.3; fx(S, 'glocke', T.x, D.y); }
  T.x += T.v * T.ri * dt; if (T.ri > 0 ? T.x > D.x1 : T.x < D.x0) { T.an = 0; T.t = D.takt[0] + zuf(S) * (D.takt[1] - D.takt[0]); }
}

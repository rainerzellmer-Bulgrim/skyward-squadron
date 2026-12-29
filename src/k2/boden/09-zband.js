/* ===== ZU FUSS: Eine Reihe Männer am weißen Band (seit 1944) =====
   Nacht, Regen, und jeder hält den Vordermann hinten am Kittel fest. Vorn geht Hannes und sucht das Band. Ohne Browser lauffähig; das Bild steht in 19-zbandbild.js.
     band { leute [{ id, tracht, x, y, v0 (so schnell kann er, ohne Angabe 60) }, …] (in dieser Reihenfolge), spur [[x, y], …] (das Band), fehlt [[von, bis], …] (Nummern der Punkte, zwischen denen es zerrissen ist), lose [[[x, y], …], …] (Enden, die im Wind wehen und irgendwohin zeigen),
            blitz [a, b] (alle a bis b Sekunden leuchtet das Geschützfeuer von drüben), linien [{ y, takt, dauer }, …] (ein MG, das blind immer dieselbe Linie abstreut, in Brusthöhe), antwort [Sätze auf Deutsch], gefangene [[x, y, a], …], zahlen [Wort je Nummer] }
   Wer zu schnell geht, spürt den Zug am Kittel und wird langsamer. Wer rennt, reißt die Reihe ab. Auch ein Einschlag in der Nähe reißt sie ab, und wer länger als zehn Sekunden steht, dem schläft einer im Stehen ein.
   Es sagt einem keiner. Zählen (Taste E.lied) geht flüsternd durch die Reihe und endet dort, wo sie endet. Die anderen stehen noch dort, wo sie abgerissen sind, und wer hingeht, hat sie wieder.
   Bei Licht steht man still: Wer sich nicht bewegt, sieht im Wald aus wie ein Baum. Ein Posten, der etwas merkt, ruft erst „Wer da?“. Dann bleiben drei Sekunden, um auf Deutsch zu antworten (E.ruf). Jeder glaubt es zweimal. Wer sie Englisch zählen hört oder im Licht die Helme sieht, glaubt es nie.
     wann: reihe44 n (mindestens n hängen dran) · dabei44 id (er hängt dran) · abgerissen44 · gezaehlt44 · geantwortet44 n
     tu:   schlaeft44 (einer schläft im Stehen ein) · reisst44 n (die Reihe reißt vor dem n-ten) · laesst44 id (er bleibt hier) · linien44 an|aus · boot44 x y (ein Boot kommt) · bandzaehlt (setzt acht_, sieben_ oder weniger_ und alle Merker für die Szene am Ufer)
   Meldet: abgerissen, zaehlen, fehlt, wiederda, werda, geantwortet, einerweg, bootda. */
const bandAn = S => S.ba.o.map(i => S.ba.l[i]).filter(m => !m.los && !m.fort && !m.bleibt), bandLos = S => S.ba.l.filter(m => m.los && !m.fort && !m.bleibt);
function bandNeu(S) {
  const D = S.D.band; if (!D) return; const R = S.ba = { zn: -1, zt: 0, gez: D.leute.length, gezT: 0, bz: 4, bl: 0, fr: null, antw: 0, tot: 0, rn: 0, steht: 0, zug: 0, ln: (D.linien || []).map((q, i) => ({ t: q.takt * (.4 + i * .3), n: 0 })), lan: 0, boot: null };
  R.l = D.leute.map((o, i) => neuerMensch(S, { bd: 1, seite: 'd', leise: 1, nr: S.leute.length, i, los: 0, sp: [], licht: .2, a: -1.57, wund: 0, hoch: 20, lage: 'steht', ...o })); R.o = R.l.map((_, i) => i);
}
function bandLade(S) { S.ba.l = S.ba.l.map(m => S.leute.find(q => q.bd && q.nr === m.nr)); }
/* Der Erste hängt an Hannes’ Kittel: Zieht die Reihe, geht er langsamer, außer er rennt */
function bandFuss(S, v) { const R = S.ba; if (v > 70 || !R.zug) return v; return Math.min(v, R.zug > 1 ? 34 : 47); }
function bandReisst(S, m, knall_) { const R = S.ba, k = R.o.indexOf(m.i); if (k < 0 || m.los) return; R.rn++; for (const i of R.o.slice(k)) { const q = R.l[i]; if (!q.los && !q.fort && !q.bleibt) { q.los = R.rn; q.sp = []; q.reiss = 0; q.seit_ = S.t; q.weg_ = null; if (knall_) { const w = Math.atan2(q.y - knall_[1], q.x - knall_[0]) + zuf2(S) * .5, d = 58 + zuf(S) * 46; q.weg_ = [klemm(q.x + Math.cos(w) * d, 30, S.karte.w - 30), q.y + Math.max(-14, Math.sin(w) * d)]; } } } S.war_riss = 1; regie(S, 'abgerissen'); }
function bandNimmt(S, m) { const R = S.ba, g = m.los, l = R.o.filter(i => R.l[i].los === g); R.o = [...R.o.filter(i => R.l[i].los !== g), ...l]; for (const i of l) { const q = R.l[i]; q.los = 0; q.sp = []; q.schlaf = 0; q.gnade = S.t + 7; } const los = R.o.filter(i => R.l[i].los); R.o = [...R.o.filter(i => !R.l[i].los), ...los]; S.rufe.push({ wer: m.id, t: m.schl_ ? 'Hm? Ja. Bin da.' : ['Gott sei Dank.', 'Da bist du ja.', 'Wir haben uns nicht gerührt.'][zuf(S) * 3 | 0], zeit: S.t, d: 1.7 }); m.schl_ = 0; fx(S, 'hand44', m.x, m.y); regie(S, 'wiederda'); }
function bandTrifft(S, m) { if (S.t < (m.schon || 0) || m.bleibt) return; m.schon = S.t + 1.4; m.wund++; fx(S, 'wund', m.x, m.y, { a: m.a }); if (m.wund > 1 && m.id !== 'kurt44') { m.bleibt = 1; m.lage = 'liegt'; m.hoch = 6; m.v = 0; S.ba.tot++; regie(S, 'einerweg'); } else regie(S, 'gastwund'); }
/* Kurz bevor ein Posten Alarm schlägt, fragt er. Wahr heißt: Er wartet noch */
function bandFragt(S, e) {
  const R = S.ba; if ((e.glaubt || 0) > S.t) { e.merk = Math.min(e.merk, .3); return true; } if (R.fr) { if (R.fr.nr === e.nr) return true; const f = S.leute.find(m => m.ki && m.nr === R.fr.nr); if (f?.trupp === e.trupp) { e.merk = .9; return true; } }
  if (e.engl || (e.gefragt || 0) > 1 || e.zustand === 'kampf') return false; e.gefragt = (e.gefragt || 0) + 1; R.fr = { nr: e.nr, t: 3.6 }; S.rufT = -9; ruf(S, e, e.gefragt > 1 ? 'Schon wieder! Wer ist da?' : 'Halt! Wer da?'); fx(S, 'alarm', e.x, e.y, { wer: e.id }); regie(S, 'werda'); return true;
}
function bandTick(S, E, dt) {
  const R = S.ba, D = S.D.band, h = S.held, K = S.karte, an = bandAn(S), kampf = S.leute.some(e => e.ki && da(e) && e.zustand === 'kampf' && abst(e, h) < 460);
  /* Die Reihe: Jeder geht dem nach, an dem er hängt */
  const heult = S.bomben.find(b => b.art === 'granate' && b.lunte - b.t < 1.25); let vor = h, zug = 0; R.steht = h.v < 3 && !h.liegt && !kampf ? R.steht + dt : 0;
  an.forEach((m, k) => {
    const s = m.sp, l = s.at(-1); if (!l || Math.hypot(l[0] - vor.x, l[1] - vor.y) > 8) s.push([vor.x, vor.y]); if (s.length > 40) s.shift(); const d = abst(m, vor), frisch = (m.gnade || 0) > S.t, wirft = heult && Math.hypot(heult.x - m.x, heult.y - m.y) < 210, liegt = h.liegt || kampf || wirft; if (wirft) m.lt = Math.max(m.lt || 0, .75); m.lt = misch(m.lt || 0, liegt ? 1 : 0, Math.min(1, dt * 14 / (k + 2)));
    m.lage = m.lt > .5 ? 'liegt' : 'steht'; m.hoch += ((m.lage === 'liegt' ? 6 : 21) - m.hoch) * Math.min(1, dt * 8);
    if (d > 25 && !m.schlaf) { while (s.length > 1 && Math.hypot(s[0][0] - m.x, s[0][1] - m.y) < 11) s.shift(); const max = m.lage === 'liegt' ? 30 : frisch ? 94 : (m.v0 || 60) - m.wund * 12, v = Math.min(max, 14 + (d - 25) * 5), z = s[0] || [vor.x, vor.y], x = m.x, y = m.y; lauf(S, m, z[0], z[1], v, dt); if (Math.hypot(m.x - x, m.y - y) < v * dt * .25 && (m.fest = (m.fest || 0) + dt) > .7) { m.fest = 0; s.length = 0; m.um = null; m.x += (vor.x - m.x) * .3; m.y += (vor.y - m.y) * .3; heraus44_(S, m); } } else { m.v *= Math.max(0, 1 - dt * 10); if (m.v < .5) m.v = 0; if (h.v < 4) drehe(m, Math.atan2(vor.y - m.y, vor.x - m.x), dt, 3); }
    if (d > 40 && !frisch) zug = Math.max(zug, d > 48 ? 2 : 1); m.reiss = d > (m.schlaf ? 46 : 56) && !frisch ? (m.reiss || 0) + dt : 0; if (m.reiss > (m.schlaf ? .05 : .8)) { if (m.schlaf) m.schl_ = 1; m.riss_ = 1; } vor = m; });
  R.zug = zug; const riss = an.find(m => m.riss_); if (riss) { for (const m of an) m.riss_ = 0; bandReisst(S, riss); }
  if (R.steht > 10.5) { R.steht = -7; GERAETTU.schlaeft44(S); }
  for (const m of bandLos(S)) { if (m.weg_ && S.t - m.seit_ < 2.2) { m.lage = 'steht'; m.hoch = 21; lauf(S, m, m.weg_[0], m.weg_[1], 74, dt); continue; } m.v = 0; m.lt = misch(m.lt || 0, 1, Math.min(1, dt * .5)); const f = m.y < 1010; m.lage = f ? 'liegt' : m.lt > .6 ? 'kniet' : 'steht'; m.hoch += ((f ? 6 : m.lage === 'kniet' ? 14 : 21) - m.hoch) * Math.min(1, dt * 5); if (abst(m, h) < 40 && S.t - m.seit_ > 1.2) { bandNimmt(S, m); break; } }
  for (const m of R.l) if (!m.fort && (m.l_ = (m.l_ || 0) - dt) <= 0) { m.l_ = .16; m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch * .8); m.auffaellig = m.licht * (m.v > 65 ? 1.6 : m.v > 5 ? .6 : .08) * (m.hoch < 9 ? .5 : 1); }
  if (h.v < 4) h.auffaellig *= .3; else if (h.v < 65) h.auffaellig *= 1.6;
  /* Durchzählen, geflüstert, auf Englisch */
  if (E.lied && R.zn < 0) { R.zn = 0; R.zt = .25; regie(S, 'zaehlen'); }
  if (R.zn >= 0 && (R.zt -= dt) <= 0) { const m = an[R.zn]; if (m && !m.schlaf) { R.zt = .34; fx(S, 'zahl44', m.x, m.y, { n: R.zn }); S.rufe.push({ wer: m.id, t: D.zahlen[R.zn], zeit: S.t, d: .8 }); for (const e of S.leute) if (e.ki && da(e) && abst(e, m) < 118 && !e.fried) { e.engl = 1; hoert(S, e, m.x, m.y, 'stimme', .8); } R.zn++; } else { R.gez = R.zn; R.gezT = S.t; R.zn = -1; S.gez44 = 1; if (R.gez < R.l.filter(m => !m.fort && !m.bleibt).length) regie(S, 'fehlt'); else regie(S, 'alleda'); } }
  /* Wer da? */
  if (R.fr) { const e = S.leute.find(m => m.ki && m.nr === R.fr.nr); R.fr.t -= dt; if (!e || !da(e)) R.fr = null; else { e.v *= .8; drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 5); const helm = [h, ...an].some(m => (m.licht || 0) > .5 && m.hoch > 9 && abst(m, e) < 190 && m.v > 5);
    if (E.ruf) { R.fr = null; R.antw++; h.redet = S.t; S.rufe.push({ wer: 'held', t: D.antwort[(R.antw - 1) % D.antwort.length], zeit: S.t, d: 2.6, wichtig: 1 }); if (helm) { S.rufT = -9; ruf(S, e, 'Das sind Tommys!'); alarm(S, e, h.x, h.y); } else { for (const g of S.leute) if (g.ki && da(g) && g.trupp === e.trupp) { g.glaubt = S.t + 32; g.merk = 0; if (g.zustand === 'horch' || g.zustand === 'such') { g.zustand = g.alt || 'weg'; g.seit = 0; } } R.nach = { nr: e.nr, t: 1.9, n: R.antw }; regie(S, 'geantwortet'); } }
    else if (R.fr.t <= 0) { R.fr = null; alarm(S, e, h.x, h.y); } } }
  if (R.nach && (R.nach.t -= dt) <= 0) { const e = S.leute.find(m => m.ki && m.nr === R.nach.nr); if (e && da(e)) { S.rufT = -9; ruf(S, e, D.glaubt[(R.nach.n - 1) % D.glaubt.length]); } R.nach = null; }
  /* Wer im Dreck liegt und beschossen wird, schießt zurück */
  if (kampf) for (const m of an) { if (m.lage !== 'liegt' || (m.ft = (m.ft ?? 1 + zuf(S) * 2) - dt) > 0) continue; m.ft = 1.5 + zuf(S) * 2.2; const e = S.leute.find(e => e.ki && da(e) && e.zustand === 'kampf' && abst(e, m) < 380 && K.frei(m.x, m.y, boden(S, m) + 12, e.x, e.y, boden(S, e) + 14)); if (e) { m.a = Math.atan2(e.y - m.y, e.x - m.x); feuer(S, m, 'enfield', m.a + zuf2(S) * .12, e.x, e.y, boden(S, e) + e.hoch * .6); } }
  /* Das Feuer von drüben: erst das Licht, dann der Ton */
  if (D.blitz) { R.bl = Math.max(0, R.bl - dt * 3.4); if ((R.bz -= dt) <= 0) { R.bz = D.blitz[0] + zuf(S) * (D.blitz[1] - D.blitz[0]); R.bl = 1; R.nb = 3; fx(S, 'geschuetz44', h.x, -400); } if (R.nb && R.bl < .35) { R.nb--; R.bl = .6 + zuf(S) * .4; } S.glimm = R.bl * .13; }
  /* Das MG streut blind seine Linie ab */
  if (R.lan) D.linien.forEach((q, i) => { const l = R.ln[i]; if (Math.abs(q.y - h.y) > 520) return; l.t -= dt; if (l.t <= 0) { l.t = q.takt; l.n = q.dauer; fx(S, 'mg44', K.w, q.y); } if (l.n > 0) { l.n -= dt; if ((l.k = (l.k || 0) - dt) <= 0) { l.k = .1; const y = q.y + zuf2(S) * 5; S.kugeln.push({ x: K.w - 6, y, z: K.z(klemm(h.x, 20, K.w - 20), klemm(y, 5, K.h - 5)) + 13 + zuf2(S) * 3, a: Math.PI + zuf2(S) * .006, vz: 0, rest: K.w + 40, von: 'mg', seite: 'b', w: 1, nah: [] }); } } });
  /* Wer im Wald zurückgeblieben ist, redet nicht mehr mit */
  if (S.rufe.length) S.rufe = S.rufe.filter(q => { const m = R.l.find(m => m.id === q.wer); return !m || !m.fort && !m.bleibt && !(m.los && abst(m, h) > 130); });
  if (R.boot && R.boot.u < 1) { R.boot.u = Math.min(1, R.boot.u + dt / 7); if (R.boot.u >= 1) regie(S, 'bootda'); }
}
function heraus44_(S, m) { if (!S.karte.fest(m.x, m.y)) return; for (let r = 6; r < 90; r += 6) for (let i = 0; i < 12; i++) { const x = m.x + Math.cos(i * .524) * r, y = m.y + Math.sin(i * .524) * r; if (!S.karte.fest(x, y)) { m.x = x; m.y = y; return; } } }
/* Ein Einschlag in der Nähe: Alle werfen sich hin, und irgendwo lässt einer los */
function bandKnall(S, x, y) { const an = bandAn(S); let b = null, bd = 190; for (const m of an) { const d = Math.hypot(m.x - x, m.y - y); if (d < bd && (m.gnade || 0) < S.t) { bd = d; b = m; } } if (b && zuf(S) < .75) bandReisst(S, b, [x, y]); }
Object.assign(GERAETWENN, { reihe44: (S, r) => bandAn(S).length >= +r[0], dabei44: (S, r) => bandAn(S).some(m => m.id === r[0]), abgerissen44: S => bandLos(S).length > 0, gezaehlt44: S => !!S.gez44, geantwortet44: (S, r) => S.ba.antw >= +(r[0] || 1) });
Object.assign(GERAETTU, {
  schlaeft44: S => { const l = bandAn(S).filter(m => !m.schlaf && (m.gnade || 0) < S.t && m.id !== 'kurt44'); if (!l.length) return; const m = l[zuf(S) * l.length | 0]; m.schlaf = 1; fx(S, 'schlaf44', m.x, m.y); }, reisst44: (S, r) => { const m = bandAn(S)[+r[0] - 1]; if (m) bandReisst(S, m); },
  laesst44: (S, r) => { const m = S.ba.l.find(q => q.id === r[0]); if (m && !m.bleibt) { m.fort = 1; m.los = 0; S.ba.o = S.ba.o.filter(i => i !== m.i); if (S.ba.gez > bandAn(S).length) S.ba.gez = bandAn(S).length; } }, linien44: (S, r) => { S.ba.lan = r[0] === 'an' ? 1 : 0; }, boot44: (S, r) => { S.ba.boot = { x: +r[0], y: +r[1], u: 0 }; },
  bandzaehlt: S => { const n = bandAn(S).length; S.ba.am = n; S.w[n >= 8 ? 'acht_' : n === 7 ? 'sieben_' : 'weniger_'] = 1; if (n < 8 && !S.w.band_haus) S.w.fehlt_ = 1; if (S.ba.tot) S.w.tot_ = 1; if (bandAn(S).some(m => m.id === 'kurt44')) S.w.kurt_ = 1; if (bandAn(S).some(m => m.id === 'tansley')) S.w.tansley_ = 1; },
});

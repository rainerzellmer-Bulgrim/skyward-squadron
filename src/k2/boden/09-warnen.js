/* ===== ZU FUSS: Leute warnen, und Wasser holen (seit 1944) =====
   Auf einem Feld arbeiten Leute und winken den Falschen zu. Hannes ruft; wer ihn oft genug gehört hat, glaubt ihm und läuft. Dann kommen die Segler. Ohne Browser lauffähig; das Bild steht in 19-zwarnenbild.js.
     warnen { gruppen [{ id, leute [{ id, tracht, x, y, a, ding }, …], glaube (so oft muss er rufen, aus der Nähe zählt ein Ruf doppelt), weg [[x, y], …] (dorthin laufen sie, der letzte Punkt ist Sicherheit), lacht [Sätze], glaubt Satz }, …],
              segler [{ id, x, y, a (0 kommt von unten), t (Sekunden nach „segler44“), bruch, trupp }, …], lager [[x, y, a], …] (dort liegen nachts die Geretteten), nacht: Merker (ab da ist Nacht) }
   Wer nicht glaubt, bis geschossen wird, legt sich hin und kommt nur noch weg, wenn Hannes ihn holt. Wer beim Laufen beschossen wird, kann fallen. Gezählt wird S.wr.heil und S.wr.tot.
   Volle Flaschen sind still, halb volle gluckern beim Gehen: Merker halb_ (bis er sie ganz füllt).
     wann: gewarnt gruppe · insicherheit n (so viele sind im Wald) · feldleer s (keiner ist mehr draußen, oder die Ersten sind seit s Sekunden gelandet)
     tu:   segler44 · alarm44 (die Schiene: zählt bei allen wie ein Ruf) · warnt gruppe (sie merken es selbst) · jagt44 trupp (ist sofort hinter ihm her) · warnzaehlt (Hannes ist im Wald: Wer noch läuft, kommt an, wer noch liegt, nicht; setzt alle_, viele_ oder wenige_) · lagerleute (die Geretteten liegen im Wald)
   Meldet: glaubt_<gruppe>, lachen, gelandet44, erster44. */
Object.assign(WAFFE, {
  sten44: { n: 'Sten', mag: 28, takt: .11, stoss: 4, laden: 2.2, streu: [.32, .06], ruhig: .55, weite: 400, laut: 620, w: 1, ton: 'pistole', lang: 1 }, // 32 passen hinein, wer klug ist, lädt 28
  fg44: { n: 'Fallschirmjägergewehr', mag: 20, takt: .1, salve: [3, 5], pause: 1.5, laden: 2.6, ziel: .7, streu: .11, weite: 720, laut: 760, w: 2, ton: 'lewis', lang: 1 }, mp44_: { n: 'Maschinenpistole 40', mag: 32, takt: .12, salve: [3, 6], pause: 1.4, laden: 2.2, ziel: .5, streu: .14, weite: 420, laut: 640, w: 1, ton: 'pistole' },
});
function warnNeu(S) {
  const D = S.D.warnen; if (!D) return; const R = S.wr = { n: {}, heil: 0, tot: 0, rn: 0, t: -1, sg: D.segler.map(q => ({ ...q, u: 0 })), gl: 0 };
  R.l = D.gruppen.flatMap((G, j) => G.leute.map((o, i) => neuerMensch(S, { rp: 4, seite: 'd', leise: 1, nr: S.leute.length, g: j, i, a0: o.a, st: 'arbeit', w: 0, licht: .9, ...o }))); for (const G of D.gruppen) R.n[G.id] = 0;
}
function warnLade(S) { S.wr.l = S.wr.l.map(m => S.leute.find(q => q.rp === 4 && q.nr === m.nr)); }
const wrGruppe = (S, id) => S.wr.l.filter(m => S.D.warnen.gruppen[m.g].id === id && !m.fort);
function warnGlaubt(S, G) { const R = S.wr; if (R.n[G.id] >= 9) return; R.n[G.id] = 9; const l = wrGruppe(S, G.id); l.forEach((m, i) => { m.st = 'laeuft'; m.wart = i * .32; m.i_ = 0; }); if (l[0]) S.rufe.push({ wer: l[0].id, t: G.glaubt, zeit: S.t + .3, d: 2.4, wichtig: 1 }); regie(S, 'glaubt_' + G.id); }
function warnTick(S, E, dt) {
  const R = S.wr, D = S.D.warnen, h = S.held, K = S.karte;
  /* Rufen: einmal laut, zweimal, oder ganz nah */
  if ((S.rufe_ || 0) > R.rn) { R.rn = S.rufe_; R.welle = S.t; for (const G of D.gruppen) { if (R.n[G.id] >= 9) continue; const l = wrGruppe(S, G.id); if (!l.length) continue; const d = Math.min(...l.map(m => abst(m, h))); if (d > S.D.ruf.r) continue;
    R.n[G.id] += d < 74 ? 2 : 1; if (R.n[G.id] >= (R.feuer ? 1 : G.glaube)) warnGlaubt(S, G); else { const m = l[R.rn % l.length]; for (const q of l) q.schaut = 1.6; S.rufe.push({ wer: m.id, t: G.lacht[(R.n[G.id] - 1) % G.lacht.length], zeit: S.t + .25, d: 1.9, wichtig: 1 }); regie(S, 'lachen'); } } }
  /* Die Segler */
  if (R.t >= 0) { R.t += dt; for (const q of R.sg) {
    if (R.t < q.t - 4.2) continue; if (q.u < 1) { const vor = q.u; q.u = Math.min(1, q.u + dt / 4.2); if (vor === 0) fx(S, 'sausen43', q.x, q.y); const [x, y, z] = seglerOrt(q); if (vor < .78 && q.u >= .78) fx(S, q.bruch ? 'bruch43' : 'setztauf43', x, y);
      if (z < 12 && !q.traf && Math.abs((h.x - x) * Math.cos(q.a) + (h.y - y) * Math.sin(q.a)) < 30 && Math.abs(-(h.x - x) * Math.sin(q.a) + (h.y - y) * Math.cos(q.a)) < 92) { q.traf = 1; h.x += (h.x < x ? -1 : 1) * 44; treffer(S, h, 1, { a: q.a, x, y }); }
      if (q.u >= 1) { q.raus = 1.1; regie(S, 'gelandet44'); } continue; }
    if (q.raus > 0 && (q.raus -= dt) <= 0 && q.trupp) { S.drin[q.trupp] = 1; for (const m of S.D.trupps[q.trupp]) mannRein(S, m, q.trupp); if (!R.feuer) { R.feuer = S.t; regie(S, 'erster44'); for (const m of R.l) if (m.st === 'arbeit') m.st = 'duckt'; } }
    const c = Math.cos(q.a), s = Math.sin(q.a); for (const m of [h, ...R.l]) { if (m.fort) continue; const dx = m.x - q.x, dy = m.y - q.y, u = dx * c + dy * s, w = -dx * s + dy * c; if (Math.abs(w) < 104 && Math.abs(u) < 22) { const p = (22 - Math.abs(u)) * (u < 0 ? -1 : 1); m.x += p * c; m.y += p * s; } } } }
  /* Die Leute */
  for (const m of R.l) { if (m.fort || m.liegt44) continue; const G = D.gruppen[m.g]; m.schaut = Math.max(0, (m.schaut || 0) - dt); m.hoch += ((m.st === 'duckt' ? 7 : 22) - m.hoch) * Math.min(1, dt * 7); m.lage = m.st === 'duckt' ? 'liegt' : 'steht';
    if (m.st === 'arbeit' || m.st === 'schaut') { m.v = 0; const q = R.t >= 0 && R.sg.find(q => R.t > q.t - 7); drehe(m, m.schaut > 0 ? Math.atan2(h.y - m.y, h.x - m.x) : q ? 1.57 : m.a0, dt, 4); }
    else if (m.st === 'duckt') { m.v = 0; if (abst(m, h) < 74 && R.feuer) { warnGlaubt(S, G); m.st = 'laeuft'; m.wart = .4; m.i_ = 0; } else if (R.feuer && (m.angst = (m.angst || 0) + dt) > 15 + m.i * 4) { m.liegt44 = 1; R.tot++; } }
    else if (m.st === 'laeuft') { if ((m.wart -= dt) > 0) continue; const z = G.weg[m.i_]; if (!z) { m.fort = 1; R.heil++; continue; } if (lauf(S, m, z[0] + (m.i % 3 - 1) * 15, z[1], m.v0 || 74, dt) || Math.hypot(z[0] - m.x, z[1] - m.y) < 26) m.i_++;
      if (R.feuer && !m.sicher && (m.bl_ = (m.bl_ || 0) - dt) <= 0) { m.bl_ = 1; const e = S.leute.find(e => e.ki && da(e) && abst(e, m) < 300 && K.frei(e.x, e.y, boden(S, e) + 20, m.x, m.y, boden(S, m) + 16)); if (e && zuf(S) < .2) { m.liegt44 = 1; m.lage = 'liegt'; m.hoch = 6; m.v = 0; R.tot++; feuer(S, e, e.waffe, Math.atan2(m.y - e.y, m.x - e.x) + .06, m.x, m.y, 14); } } } }
  /* Halb volle Flaschen gluckern */
  if (S.w.halb_ && h.v > 26 && (R.gl -= dt) <= 0) { R.gl = .62; laerm(S, h.x, h.y, h.v > 66 ? 210 : 128, h, 'schritt'); fx(S, 'gluck44', h.x, h.y); }
}
Object.assign(GERAETWENN, { gewarnt: (S, r) => S.wr.n[r[0]] >= 9, insicherheit: (S, r) => S.wr.heil >= +r[0], feldleer: (S, r) => S.wr.l.every(m => m.fort || m.liegt44) || S.wr.feuer && S.t - S.wr.feuer > +r[0] });
Object.assign(GERAETTU, {
  jagt44: (S, r) => { for (const e of S.trupps[r[0]] || S.leute.filter(m => m.trupp === r[0])) if (e.ki && da(e)) alarm(S, e, S.held.x, S.held.y); }, segler44: S => { S.wr.t = 0; }, alarm44: S => { for (const G of S.D.warnen.gruppen) if (S.wr.n[G.id] < 9 && ++S.wr.n[G.id] >= G.glaube) warnGlaubt(S, G); fx(S, 'schiene44', S.held.x, S.held.y); }, warnt: (S, r) => warnGlaubt(S, S.D.warnen.gruppen.find(G => G.id === r[0])),
  warnzaehlt: S => { const R = S.wr; for (const m of R.l) { if (m.fort || m.liegt44) continue; if (m.st === 'laeuft') { m.fort = 1; R.heil++; } else { m.liegt44 = 1; R.tot++; } } S.w[R.heil >= R.l.length - 1 ? 'alle_' : R.heil * 2 >= R.l.length ? 'viele_' : 'wenige_'] = 1; },
  lagerleute: S => { const R = S.wr, L = S.D.warnen.lager, da_ = R.l.filter(m => m.fort).slice(0, L.length); for (const m of R.l) if (!da_.includes(m)) m.fort = 1; da_.forEach((m, i) => Object.assign(m, { fort: 0, st: 'lager', x: L[i][0], y: L[i][1], a: L[i][2], lage: 'liegt', hoch: 7, v: 0 })); },
});

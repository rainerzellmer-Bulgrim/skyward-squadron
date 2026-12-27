/* ===== FLIEGEN: Sturzflug, schwere Fracht mit eigenem Willen, Eis, Starthilfe =====
   Regeln für die Jahre 1936 bis 1939, ohne Browser lauffähig. Gezeigt wird alles in 14-sturzbild.js.
   Am Flug (D):
     lastg 1          Im Sturz (steiler als 26 Grad) gibt der Knüppel das Lastvielfache vor: Loslassen heißt weiterstürzen, Ziehen fängt ab. Über etwa vier g wird es grau, dann schwarz, und solange es schwarz ist, führt niemand den Knüppel
     lampe 300        Kontakthöhenmesser: Im Sturz geht in dieser Höhe die Lampe an
     automat 1        Nach dem Ausklinken fängt der Automat ab, mit knapp sechs g, wenn „automat an“ gilt. Wer hineingreift, hat sie wieder selbst
     tier { wort, salat n } ein schweres Tier wandert in der Kabine und verschiebt den Schwerpunkt; der Knopf „salat“ lockt es in die Mitte
     heimlich 1       (an einer fremden Maschine) Pfeil und Klammern zeigen sie erst, wenn der Merker gem_ und ihr Name gesetzt ist (gem_r0): Man muss sie selbst sehen · punkt 1 ein ferner Punkt mit Flügeln auch bei eigenen
     eis 1            In der Wolke setzt Eis an, darunter taut es wieder. Eis macht schwer und langsam
   Am Datenblatt: steil (steilster Bahnwinkel im Bogenmaß, sonst 1.2), nmax (mehr Last gibt sie nicht her)
   Wörter für das Drehbuch — tu: automat an|aus · rakete 8 [links|rechts] (Starthilfe für so viele Sekunden, oder nur auf einer Seite) · tier vorn|hinten|mitte (dorthin will es jetzt)
     wann: imsturz · schwarz (gerade ohne Sicht) · abgefangen · last 5 (so viel g gerade) · vereist .6 · tiervorn .5 · tierhinten .5 · raketean */
const GRAU37 = 4.1, verborgen_ = (S, n) => !!S.D.andere?.[n]?.heimlich && !S.w['gem_' + n];
/* Vor der Physik: Was macht der Knüppel, wenn der Kopf leer ist oder der Automat zieht? */
function sturzHand(S, I) {
  const D = S.D, p = S.p; if (!D.lastg || p.boden || p.bruch) { p.nsoll = undefined; return I; } const st = p.g < -.45 || S.stz_ && p.g < -.1; S.stz_ = st ? 1 : 0;
  if (S.abf) { if (Math.abs(I.y) > .45 && p.g < -.25 && S.t - S.abf > .35 && !S.schwarz) { S.abf = 0; S.zahl.griff = (S.zahl.griff || 0) + 1; er(S, 'hineingefasst'); } else { p.nsoll = 5.8; return { ...I, x: lage(-p.q * 2, -1, 1), y: 0, gas: 1 }; } }
  if (S.schwarz > 0) { p.nsoll = p.g < -.05 ? 2.6 : 1; return { ...I, x: 0, y: 0 }; }
  p.nsoll = st ? lage(Math.cos(p.g) + (I.y > 0 ? I.y * 7.6 : I.y * 2.2), -1.5, p.m.nmax || 8.5) : undefined; return I;
}
function sturzTick(S, E, dt) {
  const D = S.D, p = S.p, M = MASCHINEN[p.id];
  if (D.lastg) {
    const n = p.boden || p.bruch ? 1 : Math.max(0, p.n), steil = !p.boden && p.g < -.62; S.nz = misch_(S.nz ?? 1, n, Math.min(1, dt * 9)); if (S.t > 1) S.zahl.g = Math.max(S.zahl.g || 0, S.nz);
    if (S.schwarz > 0) { S.schwarz -= dt; if (S.schwarz <= 0) { S.schwarz = 0; S.grau = .72; er(S, 'wiederda'); } } else { S.grau = lage((S.grau || 0) + dt * (S.nz > GRAU37 ? (S.nz - GRAU37) * .19 : -.34), 0, S.abf ? .9 : 1); if (S.grau >= 1) { S.schwarz = 2.4; S.zahl.schwarz = (S.zahl.schwarz || 0) + 1; er(S, 'schwarzwird'); } }
    if (steil && !S.brems) { S.brems = 1; p.m = { ...M, d0: M.d0 * 1.0, brems: 1 }; p.m.d0 = G / 150 ** 2; S.look = { ...S.look, offen: 1 }; er(S, 'ton', { k: 'klack' }); S.sth = p.h; S.zahl.stuerze = (S.zahl.stuerze || 0) + 1; } else if (S.brems && p.g > -.12) { S.brems = 0; p.m = M; S.look = { ...S.look, offen: 0 }; if (!p.boden) { S.zahl.tiefst = Math.round(p.h); er(S, 'abgefangen'); } }
    if (D.lampe) S.lampean = steil && p.h < D.lampe ? 1 : 0; if (S.abf && p.g > -.12) { S.abf = 0; er(S, 'automatfertig'); }
    if (S.autom && steil && S.saecke.length && !S.abf && S.saecke.some(s => !s.auto_)) { for (const s of S.saecke) s.auto_ = 1; S.abf = S.t; er(S, 'ton', { k: 'klack' }); er(S, 'automat'); }
  }
  if (D.tier) tierTick(S, dt);
  if (D.eis) { const w = (S.blind || 0) > .45 && !p.boden; S.eis = lage((S.eis || 0) + dt * (w ? 1 / (D.eis === 1 ? 34 : D.eis) : -1 / 46), 0, 1); if (S.eis > .02 && !p.boden && !p.bruch) { p.v = Math.max(p.m.vs * .7, p.v - S.eis * .8 * dt); p.vz -= 0; p.h = Math.max(.5, p.h - S.eis * S.eis * 1.6 * dt); } if (S.eis > .97 && !S.w.eisvoll_) { S.w.eisvoll_ = 1; er(S, 'vollereis'); } }
  if (S.rak) { S.rak.t -= dt; const zwei = !S.rak.s; if (!p.bruch) p.v += (zwei ? 2.6 : 1.4) * dt; if (!zwei) { if (p.boden) p.k += S.rak.s * -.16 * dt; else p.trimm = S.rak.s * -.2; } if (S.rak.t <= 0) { S.rak = null; if (!zwei) p.trimm = 0; er(S, 'raketeaus'); } }
}
/* Zweihundert Kilo, die spazieren gehen: vorn drückt sie die Nase, hinten hebt sie sie. In steiler Kurve rutscht sie */
function tierTick(S, dt) {
  const p = S.p, T = S.tier ??= { z: 0, x: 0, zz: 0, zx: 0, w: 5, salat: S.D.tier.salat ?? 4, lockt: 0 }; if (S.er.taste_salat !== undefined && S.er.taste_salat > (T.gab ?? -1)) { T.gab = S.er.taste_salat; T.salat--; T.lockt = 9; T.zz = 0; T.zx = 0; er(S, 'salat'); }
  T.lockt = Math.max(0, T.lockt - dt); T.w -= dt; if (T.w <= 0 && !T.lockt && S.w.wach_) { T.w = 7 + 6 * wuerfel(S); const v = wuerfel(S); T.zz = (v < .5 ? -1 : 1) * (.55 + .45 * wuerfel(S)); T.zx = (wuerfel(S) - .5) * 1.4; }
  const zieht = p.boden || p.bruch ? 0 : 1, rutscht = Math.abs(p.q) > .52, v = T.lockt ? .19 : .1; if (rutscht && zieht) { T.x = lage(T.x + Math.sign(p.q) * .8 * dt, -1, 1); if (!T.rt) { T.rt = 1; S.zahl.rutsch = (S.zahl.rutsch || 0) + 1; er(S, 'rutscht'); } } else { T.x += lage(T.zx * .8 - T.x, -v * dt, v * dt); if (Math.abs(p.q) < .3) T.rt = 0; } T.z += lage(T.zz - T.z, -v * dt, v * dt);
  if (zieht) { p.trimmy = -T.z * .15; p.trimm = T.x * .13; S.zahl.schief_ = Math.max(S.zahl.schief_ || 0, Math.abs(T.z)); }
}
function sturzMach(S, w, r, n) {
  switch (w) { case 'automat': S.autom = r[0] === 'an' ? 1 : 0; return 1; case 'rakete': S.rak = { t: n[0], s: r[1] === 'links' ? -1 : r[1] === 'rechts' ? 1 : 0, g: n[0] }; er(S, 'rakete'); return 1; case 'tier': { const T = S.tier; if (T) { T.zz = r[0] === 'vorn' ? 1 : r[0] === 'hinten' ? -1 : 0; T.w = 9; T.lockt = 0; } return 1; } }
  return 0;
}
function sturzGilt(S, w, r, n) {
  switch (w) { case 'imsturz': return !!S.brems; case 'schwarz': return S.schwarz > 0; case 'abgefangen': return S.er.abgefangen !== undefined && !S.brems; case 'last': return (S.nz || 1) >= n[0]; case 'vereist': return (S.eis || 0) >= n[0]; case 'tiervorn': return (S.tier?.z || 0) >= n[0]; case 'tierhinten': return -(S.tier?.z || 0) >= n[0]; case 'raketean': return !!S.rak; }
  return undefined;
}

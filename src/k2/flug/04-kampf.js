/* ===== FLIEGEN: Luftkampf =====
   Läuft ohne Browser. Geschosse fliegen wirklich: Wer trifft, hat vorgehalten. Der Zufall steckt im Flug (S.saat und S.wuerfel), darum verläuft ein Zwischenstand genau wie das Original.
   Am Flug (D):
     mg 'mg08' starres Gewehr, man zielt mit der ganzen Maschine · schuss Patronen (sonst wie in WAFFEN) · hemmung Faktor (0 nie) · hilfe 0…1 wie sehr die Hand geführt wird (sonst 1) · hart Faktor auf eigene Treffer
     schuetze { w Waffe, wer Name } der Beobachter schießt selbst, sobald der Gegner in seinem Schussfeld steht (bogen am Datenblatt) und die Maschine ruhig liegt
     flak [{ x, y, r Reichweite, n Schuss je Sekunde, s Seite }] Ballonabwehrkanonen: Wer geradeaus fliegt, den finden sie · graeben [{ p [x, y, …], h bis zu dieser Höhe, n }] Infanterie, die nach oben schießt
     beob { ort: { r, h [von, bis], s Sekunden } } ansehen, zeichnen, zählen: ruhig und in der richtigen Höhe darüber fliegen
     last { ziele { ort: r } } Bomben: saecke ist ihre Zahl, jede fällt wie ein Sack; Treffer zählt als bombe_ort · visier 1 zeigt den Fallpunkt
     nacht 1 dunkel, Mond · scheinwerfer [[x, y], …] suchen; wer im Licht steht, den trifft die Abwehr genauer, wer kurvt und drückt, entkommt
   An fremden Maschinen: seite 'd' oder 'e' (ohne: gehört nicht dazu) · mg · schuetze · kann 0…1 · heim [x, y] dorthin flieht sie
     auto: jagt wen kann (du, Name oder feind: der nächste) · folgt wen dx dy dh (Platz in der Rotte) · flieht x y h · dazu alles aus 03-regie.js
   Wörter für das Drehbuch — wann: faellt name · abstand name 200 (räumlich) · heil 10 / wund 10 (Treffer, die sie noch aushält) · leer (keine Patronen) · hemmt · feinde 0 (so viele sind höchstens noch da) · gesehen ort · angeschossen name · hinter name (sitzt im Nacken von name) · flieht name · neben name 40 (gleiche Richtung, so nah)
     tu: hemmt [name] · fertighemmt [name] (für immer) · flak an|aus · sicher an|aus (nicht schießen) · faellt name trudelt|brennt|bricht|gleitet · trifft (die eigene Maschine bekommt etwas ab) · beobaus · kann name .4 */
const WAFFEN = { // vo Mündungsgeschwindigkeit m/s · takt Schuss je Sekunde · vorrat Patronen · trommel und nach (Sekunden zum Wechseln) · streu in Bogenmaß · hemm Wahrscheinlichkeit je Schuss · weit Reichweite
  mg08: { n: 'Maschinengewehr', vo: 780, takt: 6.7, vorrat: 500, streu: .009, hemm: .0032, weit: 300 }, // durch den Propeller gesteuert, etwa 400 Schuss in der Minute
  zwei: { n: 'Zwei Maschinengewehre', vo: 780, takt: 12, vorrat: 1000, streu: .0105, hemm: .0026, weit: 320 }, // Albatros D.I und D.II
  hotch: { n: 'Hotchkiss', vo: 700, takt: 7, vorrat: 240, trommel: 24, nach: 6, streu: .011, hemm: 0, weit: 240 }, // Garros: Ladestreifen zu 24 Schuss, Stahlkeile am Propeller
  lewis1: { n: 'Lewis', vo: 740, takt: 9, vorrat: 188, trommel: 47, nach: 5, streu: .011, hemm: .003, weit: 260 }, // DH.2, Trommel zu 47
  lewis: { n: 'Lewis', vo: 740, takt: 9, vorrat: 940, trommel: 47, nach: 5, streu: .014, hemm: 0, weit: 260 }, para: { n: 'Parabellum', vo: 780, takt: 11, vorrat: 750, trommel: 250, nach: 7, streu: .013, hemm: 0, weit: 280 },
  karabiner: { n: 'Karabiner', vo: 850, takt: .75, vorrat: 40, trommel: 5, nach: 4, streu: .016, hemm: 0, weit: 170 }, pistole: { n: 'Pistole', vo: 400, takt: 1.6, vorrat: 24, trommel: 8, nach: 5, streu: .035, hemm: 0, weit: 80 },
};
const wuerfel = S => wurf_(S.wuerfel = (S.wuerfel || 0) + 1, 913, S.saat | 0), gauss_ = S => (wuerfel(S) + wuerfel(S) + wuerfel(S) - 1.5) * 1.15;
const nase = p => { const c = Math.cos(p.th); return [Math.sin(p.k) * c, Math.cos(p.k) * c, Math.sin(p.th)]; };
const bahn = p => { const c = p.v * Math.cos(p.g); return p.boden ? [Math.sin(p.k) * (p.rollt || 0), Math.cos(p.k) * (p.rollt || 0), 0] : [Math.sin(p.k) * c + (p.wx || 0), Math.cos(p.k) * c + (p.wy || 0), p.vz]; };
const hoehe = (S, p) => p.h + (S.K.D.huegel ? S.K.hoch(p.x, p.y) : 0);
const mitte_ = (S, p) => [p.x, p.y, hoehe(S, p) + 1.5];
const maschine = (S, n) => n === 'du' ? S.p : S.andere[n]?.p, seiteVon = (S, n) => n === 'du' ? 'd' : S.D.andere?.[n]?.seite;
const lebt = p => !!p && !p.bruch && !p.ende, raum = (S, a, b) => Math.hypot(a.x - b.x, a.y - b.y, hoehe(S, a) - hoehe(S, b));
const imKampf = S => S.kampf ?? (S.kampf = !!(S.D.mg || S.D.schuetze || S.D.flak || S.D.graeben || S.D.beob || S.D.last || S.D.scheinwerfer || Object.values(S.D.andere || {}).some(a => a.seite)) ? 1 : 0);
function ruesten(p, q, D = {}) { // Schaden und Waffen einer Maschine
  p.zelle = p.m.zaeh || 20; p.mot = 6; p.bes = 0; if (q.mg) { const w = WAFFEN[q.mg]; p.mg = { w: q.mg, rest: q.schuss ?? w.vorrat, tr: w.trommel || 0, t: 0, heiss: 0, hemmt: 0 }; } if (q.schuetze) p.sz = { ...(typeof q.schuetze === 'string' ? { w: q.schuetze } : q.schuetze), t: 0, an: 0, tr: 0, stoss: 0, ziel: '', da: 0 }; if (p.sz) { const w = WAFFEN[p.sz.w]; p.sz.rest = w.vorrat; p.sz.tr = w.trommel || w.vorrat; }
}
/* Alle, die gegen eine Seite stehen */
function gegner(S, seite, nur = lebt) { const o = []; if (seite === 'e' && nur(S.p) && !S.p.zufuss) o.push('du'); for (const n in S.andere) { const s = seiteVon(S, n); if (s && s !== seite && nur(S.andere[n].p)) o.push(n); } return o; }
function vorhalt(S, von, zu, vo) { // Zielpunkt mit Vorhalt und Fall, als Richtung und Entfernung
  const a = mitte_(S, von), b = mitte_(S, zu), va = bahn(von), vb = bahn(zu); let t = 0, d = 0, r; for (let i = 0; i < 3; i++) { r = [b[0] - a[0] + (vb[0] - va[0]) * t, b[1] - a[1] + (vb[1] - va[1]) * t, b[2] - a[2] + (vb[2] - va[2]) * t + 4.9 * t * t]; d = Math.hypot(...r); t = d / vo; } return { r: r.map(v => v / (d || 1)), d };
}
function schiesst(S, n, p, w, r, streu) { // eine Kugel aus der Maschine n in Richtung r
  const W = WAFFEN[w], v = bahn(p), m = mitte_(S, p), s = (W.streu + (streu || 0)), a = gauss_(S) * s, b = gauss_(S) * s, q = Math.hypot(r[0], r[1]) || 1, re = [r[1] / q, -r[0] / q, 0], au = [-r[2] * r[0] / q, -r[2] * r[1] / q, q], u = r.map((x, i) => x + re[i] * a + au[i] * b);
  S.kugeln.push({ x: m[0] + u[0] * 3, y: m[1] + u[1] * 3, h: m[2] + u[2] * 3, vx: u[0] * W.vo + v[0], vy: u[1] * W.vo + v[1], vh: u[2] * W.vo + v[2], t: 0, n, s: seiteVon(S, n) }); if (S.kugeln.length > 160) S.kugeln.shift();
}
/* Das starre Gewehr. an: Finger am Abzug */
function feuert(S, n, p, an, hilfe = 0, dt = .02) {
  const g = p.mg; if (!g) return 0; const W = WAFFEN[g.w]; g.t -= dt; g.heiss = Math.max(0, g.heiss - dt * .22); if (g.nach > 0) { g.nach -= dt; if (g.nach <= 0) g.tr = W.trommel; }
  if (!an || g.rest <= 0 || g.hemmt || g.nach > 0) { if (an && !g.klick) { g.klick = 1; if (n === 'du') er(S, g.hemmt ? 'klemmt' : 'leer'); } if (!an) g.klick = 0; g.dauer = 0; return 0; } if (g.t > 0) return 1;
  g.t += 1 / W.takt; if (g.t < 0) g.t = 0; g.rest--; g.dauer = (g.dauer || 0) + 1; g.heiss = Math.min(1.4, g.heiss + .032); let r = nase(p);
  if (hilfe) { let m = .085, z = null, m2 = 0; for (const f of gegner(S, seiteVon(S, n))) { const q = maschine(S, f), v = vorhalt(S, p, q, W.vo); if (v.d > W.weit * 1.15) continue; const w = Math.acos(lage(v.r[0] * r[0] + v.r[1] * r[1] + v.r[2] * r[2], -1, 1)); if (w < m) { m = w; z = v.r; m2 = v.d; } } if (z) { const u = Math.min(1, .026 * hilfe * lage(1.3 - m2 / 200, .15, 1) / Math.max(.001, m)); r = r.map((v, i) => v + (z[i] - v) * u); } }
  schiesst(S, n, p, g.w, r, g.heiss * .005); er(S, n === 'du' ? 'schuss' : 'schussfern', { x: p.x, y: p.y, h: hoehe(S, p), n }); if (n === 'du') S.zahl.schuesse = (S.zahl.schuesse || 0) + 1;
  if (W.trommel && --g.tr <= 0 && g.rest > 0) { g.nach = W.nach; if (n === 'du') er(S, 'trommel'); } if (g.rest > 0 && wuerfel(S) < W.hemm * (n === 'du' ? S.D.hemmung ?? 1 : 0) * (g.dauer < 8 ? .25 : .5 + g.dauer / 22) * (1 + g.heiss)) klemm(S, n, p); return 1;
}
function klemm(S, n, p, fuer = 3) { p.mg.hemmt = fuer; er(S, n === 'du' ? 'hemmung' : 'hemmung_' + n); }
/* Beobachter: Richtung zum Gegner im Rumpfrahmen */
function peilung(S, p, q) { const dx = q.x - p.x, dy = q.y - p.y, dh = hoehe(S, q) - hoehe(S, p), e = Math.hypot(dx, dy) || 1; let a = winkel(Math.atan2(dx, dy) - p.k), h = Math.atan2(dh, e) - p.th * Math.cos(a) + p.q * Math.sin(a); return [a / RAD, h / RAD, Math.hypot(e, dh)]; } // Schräglage hebt oder senkt die Seite
const imBogen = (B, a, h) => B.some(([v, b, u, o]) => a >= v && a <= b && h >= u && h <= o);
function beobachter(S, n, p, dt) {
  const z = p.sz, W = WAFFEN[z.w]; z.t -= dt; p.ruhe = misch_(p.ruhe || 0, Math.min(1, Math.abs(winkel(p.q - (p.qalt ?? p.q))) / dt * .9 + Math.abs(p.n - 1) * .8), Math.min(1, dt * 2)); p.qalt = p.q; if (z.nach > 0) { z.nach -= dt; z.da = 0; if (z.nach <= 0) z.tr = W.trommel; return; } if (z.rest <= 0 || p.boden || z.aus) return;
  let m = 1e9, ziel = ''; for (const f of gegner(S, seiteVon(S, n))) { const q = maschine(S, f), [a, h, d] = peilung(S, p, q); if (d < W.weit && d < m * (f === z.ziel ? 1.3 : 1) && imBogen(p.m.bogen || [[-180, 180, -30, 80]], a, h)) { m = d; ziel = f; } }
  if (ziel !== z.ziel) { z.ziel = ziel; z.da = 0; } if (!ziel) return; z.da += dt; if (z.da < (n === 'du' ? .55 : 1.1 - .5 * (z.kann ?? .5)) || S.sicher && n === 'du') return; if (z.t > 0) return; if (z.stoss <= 0) { z.stoss = W.takt > 3 ? 7 + (wuerfel(S) * 9 | 0) : 1; }
  const v = vorhalt(S, p, maschine(S, ziel), W.vo), kann = n === 'du' ? .75 : z.kann ?? .5; schiesst(S, n, p, z.w, v.r, (.006 + .03 * p.ruhe) * (1.5 - kann)); er(S, n === 'du' ? 'beobschuss' : 'schussfern', { x: p.x, y: p.y, h: hoehe(S, p), n, w: z.w }); z.rest--; z.stoss--; z.t = z.stoss > 0 ? 1 / W.takt : W.takt > 3 ? .5 + wuerfel(S) * .9 : 1 / W.takt; if (W.trommel && --z.tr <= 0) { z.nach = W.nach; if (n === 'du') er(S, 'beobnach'); }
}
/* Kugeln weiterfliegen lassen und mit jeder Maschine der anderen Seite vergleichen */
function kugeln(S, dt) {
  const M = [['du', S.p], ...Object.entries(S.andere).map(([n, a]) => [n, a.p])].filter(([n, p]) => seiteVon(S, n) && !p.bruch && !p.zufuss);
  for (const k of S.kugeln) { const x0 = k.x, y0 = k.y, h0 = k.h; k.t += dt; k.vh -= G * dt; k.x += k.vx * dt; k.y += k.vy * dt; k.h += k.vh * dt; if (k.t > .75 || k.h < (S.K.D.huegel ? S.K.hoch(k.x, k.y) : 0)) { k.weg = 1; continue; }
    for (const [n, p] of M) { if (n === k.n || seiteVon(S, n) === k.s) continue; const [mx, my, mh] = mitte_(S, p), v = bahn(p), ax = x0 - mx + v[0] * dt, ay = y0 - my + v[1] * dt, ah = h0 - mh + v[2] * dt, bx = k.x - mx, by = k.y - my, bh = k.h - mh, dx = bx - ax, dy = by - ay, dh = bh - ah, l = dx * dx + dy * dy + dh * dh || 1, t = lage(-(ax * dx + ay * dy + ah * dh) / l, 0, 1), X = ax + dx * t, Y = ay + dy * t, H_ = ah + dh * t, r = p.m.spann * .5; if (X * X + Y * Y + H_ * H_ > (r + 1.2) ** 2) continue;
      const c = Math.cos(p.k), s = Math.sin(p.k), u = X * c - Y * s, w = X * s + Y * c, hq = H_ * Math.cos(p.q) + u * Math.sin(p.q), uq = u * Math.cos(p.q) - H_ * Math.sin(p.q); let zone = 0; if (Math.abs(uq) < .85 && Math.abs(hq) < 1.05 && Math.abs(w) < p.m.spann * .4) zone = 'rumpf'; else if (Math.abs(uq) < r && Math.abs(hq) < 1.5 && Math.abs(w) < 1.8 && wuerfel(S) < .3) zone = 'flaeche'; if (zone) { k.weg = 1; trifft(S, n, p, zone, k.n); break; } } }
  S.kugeln = S.kugeln.filter(k => !k.weg);
}
/* Ein Treffer: Stoff, Zelle, Motor, Tank oder ein Mensch */
function trifft(S, n, p, zone, von) {
  const du = n === 'du', hart = du ? S.D.hart ?? .5 : 1, z = wuerfel(S); if (p.ende || p.bruch) return; p.vonwem = von; p.lz = S.t; const a = S.andere[n]; if (a) a.getr = (a.getr || 0) + 1; er(S, du ? 'getroffen' : 'treff', { x: p.x, y: p.y, h: hoehe(S, p), n, von }); if (von === 'du') S.zahl.treffer = (S.zahl.treffer || 0) + 1; if (du) S.zahl.loecher = (S.zahl.loecher || 0) + 1;
  if (zone === 'flaeche') { p.zelle -= .8 * hart; } else if (z < .3) p.zelle -= 2 * hart; else if (z < .56) { p.mot -= 1 * hart; p.kraft = p.kraft > 0 ? Math.min(p.kraft, lage(0.5 + p.mot * .09, .5, 1)) : 0; if (p.mot <= 0 && p.kraft > 0) { p.kraft = 0; er(S, du ? 'motortot' : 'motortot_' + n); } }
  else if (z < .68) { p.leck = (p.leck || 0) + hart; if (!du && wuerfel(S) < .13) return faellt(S, n, 'brennt'); } else if (z < .84) { p.zelle -= 1.2 * hart; if (wuerfel(S) < (du ? .5 * hart : .42)) { p.mann = (p.mann || 0) + 1; er(S, du ? 'verwundet' : 'wund_' + n); if (!du && p.mann > (p.m.mannschaft > 2 ? 4 : 1)) return faellt(S, n, 'trudelt'); } } else { p.zelle -= .9 * hart; if (p.m.mannschaft > 1 && wuerfel(S) < .5) { p.bes = (p.bes || 0) + hart; if (p.sz && !du && p.bes >= 1.5) p.sz.aus = 1; er(S, du ? 'beobwund' : 'beobwund_' + n); } }
  if (p.zelle <= 0) { if (du) { if (!p.lahm) { p.lahm = .45; p.trimm = (wuerfel(S) < .5 ? -1 : 1) * 7 * RAD; p.zelle = 6; p.kraft = Math.min(p.kraft, .55); er(S, 'zerschossen'); } else faellt(S, n, 'trudelt'); } else faellt(S, n, wuerfel(S) < .3 ? 'bricht' : 'trudelt'); } else if (!du && p.mot <= 0 && !p.ende) faellt(S, n, 'gleitet');
}
function faellt(S, n, wie) { const p = maschine(S, n); if (p.ende) return; p.ende = wie; p.endt = 0; p.kraft = wie === 'gleitet' ? 0 : p.kraft; if (wie !== 'gleitet') p.zug = wuerfel(S) < .5 ? -1 : 1; er(S, 'faellt', { x: p.x, y: p.y, h: hoehe(S, p), n, wie }); S.er['faellt_' + n] = S.t; if (p.vonwem === 'du') { S.zahl.siege = (S.zahl.siege || 0) + 1; S.w['ab_' + n] = 1; } }
/* Wer fällt, fällt lange: trudeln, brennen, auseinanderbrechen oder mit stehendem Motor hinunter */
function stuerzt(S, n, p, dt) {
  p.endt += dt; const w = { ...S.wind, boe: 0 }; if (p.ende === 'gleitet') { const h = S.D.andere?.[n]?.heim, E = autopilot(p, { kurs: h ? kursZu(p, h[0], h[1]) : p.k, h: 0, gas: 0 }); if (p.h < 5) E.y = lage((-.5 - p.vz) * .8, -.3, 1); else E.y = lage((p.v - p.m.vs * 1.35) * .12, -.6, .3); fliege(p, E, w, S.K, dt); return; }
  if (p.ende === 'bricht') { p.v = Math.max(8, p.v - 9 * dt); p.fallv = Math.min(52, (p.fallv || 0) + 8 * dt); p.x += Math.sin(p.k) * p.v * dt; p.y += Math.cos(p.k) * p.v * dt; const b0 = S.K.hoch(p.x, p.y), alt = p.bodenh ?? b0; p.bodenh = b0; p.h -= p.fallv * dt + (b0 - alt); p.q += p.zug * 3.1 * dt; p.th = misch_(p.th, -1.1, dt * .8); p.k += p.zug * 1.2 * dt; p.dreh = .2; if (p.h <= 0) { p.h = 0; bricht(p, 'sturz', 3); } return; }
  const steil = p.ende === 'brennt' ? p.endt > 5 : p.endt > .5; if (steil) { p.v = misch_(p.v, 30, dt * .5); p.fallv = Math.min(p.ende === 'brennt' ? 44 : 34, (p.fallv ?? 8) + 9 * dt); p.x += Math.sin(p.k) * p.v * .35 * dt; p.y += Math.cos(p.k) * p.v * .35 * dt; const b0 = S.K.hoch(p.x, p.y), alt = p.bodenh ?? b0; p.bodenh = b0; p.h -= p.fallv * dt + (b0 - alt); p.k += p.zug * 2.5 * dt; p.q = misch_(p.q, p.zug * .85, dt * 1.5); p.th = misch_(p.th, -1.05, dt * 1.2); p.dreh = misch_(p.dreh, .3, dt); if (p.h <= 0) { p.h = 0; bricht(p, 'sturz', 3); } }
  else fliege(p, { x: p.zug * .5, y: -.7, gas: 1 }, w, S.K, dt);
}
/* Jäger: sucht den Platz hinter dem Gegner, schießt erst nah, zieht durch und kommt wieder. kann bestimmt, wie eng er dreht, wie genau er zielt und wie schnell er merkt, was los ist */
function jagt(S, n, p, a, dt) {
  const kann = a.kann ?? .5; a.nd = (a.nd || 0) - dt; if (a.wen === 'feind' || a.wen === undefined || !lebt(maschine(S, a.ziel))) { if (a.nd <= 0 || !lebt(maschine(S, a.ziel))) { a.nd = 3; let m = 1e9, z = ''; for (const f of gegner(S, seiteVon(S, n))) { const q = maschine(S, f), d = raum(S, p, q) * (Object.values(S.andere).filter(o => o.p !== p && o.auto.ziel === f && seiteVon(S, f) !== o.seite).length * .35 + 1); if (d < m) { m = d; z = f; } } if (a.wen === 'feind' || a.wen === undefined || !lebt(maschine(S, a.wen))) a.ziel = z; } } if (a.wen !== 'feind' && a.wen !== undefined && lebt(maschine(S, a.wen))) a.ziel = a.wen;
  const q = maschine(S, a.ziel); if (!lebt(q)) { a.schiesst = 0; const h = S.D.andere?.[n]?.heim; return autopilot(p, h ? { kurs: kursZu(p, h[0], h[1]), h: Math.max(p.h, 120) } : { kurs: p.k + .3, h: Math.max(p.h, 90), eng: .5 }); }
  const d = raum(S, p, q), v = vorhalt(S, p, q, WAFFEN[p.mg?.w || 'mg08'].vo), az = winkel(Math.atan2(v.r[0], v.r[1]) - p.k), el = Math.asin(lage(v.r[2], -1, 1)), hinter = Math.abs(winkel(p.k - q.k)) < 1.2;
  a.seite ??= wuerfel(S) < .5 ? -1 : 1; if (a.weg > 0) { a.weg -= dt; a.schiesst = 0; return autopilot(p, { kurs: a.wegk, h: Math.max(60, q.h + (d < 90 ? 45 * a.seite : 25)), eng: 1 }); }
  const vb = bahn(p), vq = bahn(q), nahet = ((vb[0] - vq[0]) * (q.x - p.x) + (vb[1] - vq[1]) * (q.y - p.y)) / Math.max(1, d); a.kreist = Math.abs(az) > .3 && d < 260 ? (a.kreist || 0) + dt : Math.max(0, (a.kreist || 0) - dt * 3); // Kreisen beide nur noch umeinander, bricht einer aus
  if (a.kreist > 9 + 5 * wuerfel(S)) { a.kreist = 0; a.weg = 2 + 2 * wuerfel(S); a.wegk = p.k - Math.sign(p.q || 1) * (1 + wuerfel(S)); }
  else if ((d < 34 + (1 - kann) * 26 || nahet > 20 && d / nahet < 1.15) && Math.abs(az) < 1.2) { a.weg = 1.8 + (1 - kann) * 2.4; a.wegk = p.k + a.seite * (hinter ? .8 : 2.2); a.seite = -a.seite; }
  /* Sitzt mir selbst einer im Nacken? Dann hart drehen */
  a.schau = (a.schau || 0) - dt; if (a.schau <= 0) { a.schau = .5 + (1 - kann) * 1.6; a.not = ''; for (const f of gegner(S, seiteVon(S, n))) { const o = maschine(S, f), e = raum(S, p, o); if (e < 230 && Math.abs(winkel(Math.atan2(p.x - o.x, p.y - o.y) - o.k)) < .3 && Math.abs(winkel(kursZu(p, o.x, o.y) - p.k)) > 1.7) { a.not = f; a.kurve = Math.sign(winkel(kursZu(p, o.x, o.y) - p.k)) || 1; } } }
  a.schiesst = 0; if (a.not) return { x: a.kurve * (.7 + .3 * kann), y: lage(.25 + .35 * kann + (p.h < 60 ? .4 : 0) - Math.max(0, p.m.vs * 1.18 - p.v) * .25, -.6, .8), gas: 1 };
  const E = { x: lage(az * (Math.abs(az) < .25 ? 3.2 : 2.4), -1, 1) * (.55 + .45 * kann), y: 0, gas: d < 60 && hinter && p.v > q.v * 1.12 ? 0 : 1 }; const hoch = d > 260 ? lage((q.h + 45 * kann - p.h) / Math.max(120, d), -.35, .3) : el; E.y = lage((hoch - p.th) * 3.4 + hoch / (15 * RAD) * .55 + Math.abs(p.q) * .22, -.9, .8); if (p.v < p.m.vs * 1.16) E.y = Math.min(E.y, (p.v / p.m.vs - 1.05) * 3); if (p.h < 28) E.y = Math.max(E.y, .35);
  const w = Math.hypot(winkel(az), el - p.th), W = WAFFEN[p.mg?.w || 'mg08']; a.lauer = w < .05 + 6 / Math.max(40, d) && d < W.weit * (.5 + .4 * kann) ? (a.lauer || 0) + dt : 0; if (a.lauer > .5 - .35 * kann) a.schiesst = 1; return E;
}
/* Rottenplatz: Punkt neben dem Führer, das Gas macht den Rest */
function folgt(S, n, p, a) {
  const q = maschine(S, a.wen); if (!q || q.bruch || q.ende) { a.art = 'jagt'; a.wen = 'feind'; return autopilot(p, { kurs: p.k, h: p.h }); } const [dx, dy, dh] = a.n, c = Math.cos(q.k), s = Math.sin(q.k), X = q.x + dx * c + dy * s, Y = q.y - dx * s + dy * c, l = (X - p.x) * Math.sin(q.k) + (Y - p.y) * Math.cos(q.k), quer = (X - p.x) * Math.cos(q.k) - (Y - p.y) * Math.sin(q.k), kv = p.v * .9 + 14; if (Math.hypot(l, quer) > 420) return autopilot(p, { kurs: kursZu(p, X, Y), h: q.h + dh });
  p.kraft = p.mot > 0 ? lage(.72 + l * .012 + (q.v - p.v) * .05, .3, 1.12) : p.kraft; return autopilot(p, { kurs: q.k + lage(quer / kv, -.7, .7), h: q.h + dh + (q.boden ? 0 : 0), eng: .9 });
}
/* Zweisitzer und andere, die nur wegwollen: Schlangenlinien, sobald einer hinten sitzt */
function weicht(S, n, p, E, dt) { const a = S.andere[n].auto; a.pr = (a.pr || 0) - dt; if (a.pr <= 0) { a.pr = .7; a.eng = 0; for (const f of gegner(S, seiteVon(S, n))) { const o = maschine(S, f); if (raum(S, p, o) < 190 && Math.abs(winkel(Math.atan2(p.x - o.x, p.y - o.y) - o.k)) < .35) { a.eng = 1; a.t0 ??= S.t; } } if (S.t - (p.lz ?? -99) < 3.5) a.eng = 2; } if (a.eng) { const k = S.D.andere[n].kann ?? .4; E.x = lage(E.x * .4 + Math.sin((S.t - (a.t0 || 0)) * (.9 + k * .5)) * (.35 + .5 * k) * a.eng, -1, 1); } return E; }
/* Ballonabwehrkanonen: vier Sekunden Flugzeit, gezielt wird dorthin, wo die Maschine dann wäre */
function flak(S, dt) {
  const F = S.flakan === 0 ? [] : S.D.flak || []; F.forEach((f, i) => { const z = S.flakt[i] ??= { t: 1 + i * .7, gut: 0 }; z.t -= dt; if (z.t > 0) return; let m = f.r, n = ''; for (const q of gegner(S, f.s || 'e')) { const p = maschine(S, q), d = Math.hypot(p.x - f.x, p.y - f.y); if (d < m && p.h > (f.ab || 60)) { m = d; n = q; } } if (!n) { z.t = .5; z.gut = 0; return; }
    const p = maschine(S, n), T = 1.5 + Math.hypot(m, p.h) / 420, v = bahn(p), dreh = Math.abs(winkel(p.k - (z.k ?? p.k))) + Math.abs(p.h - (z.h ?? p.h)) / 60; z.gut = z.n === n ? lage(z.gut + .2 - dreh * 1.1, 0, .86) : 0; if (S.D.scheinwerfer) z.gut = Math.min(z.gut, S.erwischt > .3 ? .8 : .1); z.n = n; z.k = p.k; z.h = p.h; z.t = (1 / f.n) * (.7 + .6 * wuerfel(S)); const e = 70 * (1 - z.gut) + 8; S.granaten.push({ x: p.x + v[0] * T + gauss_(S) * e, y: p.y + v[1] * T + gauss_(S) * e, h: Math.max(30, hoehe(S, p) + v[2] * T * .6 + gauss_(S) * e * .55), t: T, s: f.s || 'e' }); er(S, 'abschussflak', { x: f.x, y: f.y, h: 0 }); });
  for (const g_ of S.granaten) { g_.t -= dt; if (g_.t > 0) continue; g_.weg = 1; er(S, 'sprengt', { x: g_.x, y: g_.y, h: g_.h, s: g_.s }); for (const n of gegner(S, g_.s)) { const p = maschine(S, n), d = Math.hypot(p.x - g_.x, p.y - g_.y, hoehe(S, p) - g_.h); if (d < 60 && n === 'du') { er(S, 'ruettelt', { u: 1 - d / 60 }); p.q += (wuerfel(S) - .5) * .5 * (1 - d / 60); } if (d < 26) for (let i = 0, N = Math.ceil((1 - d / 26) * 5); i < N; i++) if (n === 'du' || wuerfel(S) < .25) trifft(S, n, p, wuerfel(S) < .3 ? 'rumpf' : 'flaeche', 'flak'); } } S.granaten = S.granaten.filter(q => !q.weg);
  /* Infanterie schießt mit Gewehren nach oben, sobald man tief genug ist */
  for (const q of S.D.graeben || []) { const p = S.p; if (p.h > q.h || p.boden || p.bruch || S.flakan === 0) continue; const d = anLinie(q.p, p.x, p.y); if (d > 320) continue; const u = (1 - p.h / q.h) * (1 - d / 320) * (q.n || 1); if (wuerfel(S) < u * dt * 5) er(S, 'gewehr', { x: p.x + gauss_(S) * 60, y: p.y + gauss_(S) * 60, h: 0 }); if (wuerfel(S) < u * u * dt * 1.7) trifft(S, 'du', p, wuerfel(S) < .25 ? 'rumpf' : 'flaeche', 'boden'); }
}
/* Scheinwerfer: streichen über den Himmel, haben sie einen gefunden, halten sie ihn, bis er ihnen zu schnell ausweicht */
function leuchtet(S, dt) { S.licht ??= S.D.scheinwerfer.map(([x, y], i) => ({ x, y, a: i * 2.1, e: .8, i, hat: 0 })); const p = S.p; let hell = 0; for (const q of S.licht) { const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy), a = Math.atan2(dx, dy), e = Math.atan2(p.h, d); if (q.weg > 0) q.weg -= dt; const wach = d < 1300 && p.h > 25 && S.flakan !== 0; q.aus = d > 2600 || S.flakan === 0; let za = q.i * 2.1 + Math.sin(S.t * .23 + q.i * 1.9) * 1.6, ze = .75 + .4 * Math.sin(S.t * .31 + q.i); if (wach && !(q.weg > 0)) { if (q.hat) { za = a; ze = e; } else { za = a + Math.sin(S.t * .7 + q.i * 2) * .5; ze = e + Math.sin(S.t * .9 + q.i) * .3; } } const v = q.hat ? .42 : .5; q.a += lage(winkel(za - q.a), -v * dt, v * dt); q.e = lage(q.e + lage(ze - q.e, -v * dt, v * dt), .1, 1.5); const ab = Math.hypot(winkel(a - q.a) * Math.cos(e), e - q.e); if (wach && ab < .055) { if (!q.hat) { q.hat = 1; er(S, 'licht'); } hell = Math.max(hell, 1 - ab / .055 * .5); } else if (q.hat && ab > .13) { q.hat = 0; q.weg = 3.5; er(S, 'entwischt'); } } S.erwischt = misch_(S.erwischt || 0, hell, Math.min(1, dt * 4)); S.imLicht = hell > 0 ? (S.imLicht || 0) + dt : 0; }
/* Ansehen: ruhig, gerade und in der richtigen Höhe. S.bb: wie weit, S.bj: was gerade stört */
function schautAn(S, dt) { S.bj = null; if (S.beobaus) return; for (const n in S.D.beob) { const q = S.D.beob[n], p = S.p, [x, y] = ortVon(S, n); if ((S.bb[n] || 0) >= 1 || q.wenn && !S.w[q.wenn] || weg_(p.x, p.y, x, y) > q.r) continue; const w = p.h < q.h[0] ? 'tief' : p.h > q.h[1] ? 'hoch' : Math.abs(p.q) > (q.q || 16) * RAD ? 'schief' : ''; S.bj = { n, w }; if (!w) { S.bb[n] = Math.min(1, (S.bb[n] || 0) + dt / q.s); if (S.bb[n] >= 1) { er(S, 'beob'); S.er['beob_' + n] = S.t; S.zahl.gesehen = (S.zahl.gesehen || 0) + 1; } } return; } }

/* Ein Schritt Luftkampf für die eigene Maschine, nach dem Flug */
function kampfTick(S, E, dt) {
  const p = S.p, D = S.D; if (p.zelle === undefined && !p.zufuss) ruesten(p, { mg: D.mg, schuss: D.schuss, schuetze: D.schuetze }); if (!p.zufuss && !p.bruch) {
    if (E.lade && p.mg?.hemmt) { p.mg.hemmt--; er(S, 'laedt'); if (p.mg.hemmt <= 0) { p.mg.hemmt = 0; er(S, 'frei'); } } const an = E.feuer && !S.sicher && !p.boden && S.auto.art === 'los' || E.feuer && D.standschuss && p.boden; if (p.mg) feuert(S, 'du', p, an, D.hilfe ?? 1, dt);
    /* Zielhilfe: Ist der Gegner fast im Ring, dreht die Nase von selbst ein wenig mit */
    if (p.mg && !p.boden && (D.hilfe ?? 1) && S.auto.art === 'los') { let m = .2, z = null; for (const f of gegner(S, 'd')) { const v = vorhalt(S, p, maschine(S, f), 780); if (v.d > 360 || v.d < 14) continue; const a = winkel(Math.atan2(v.r[0], v.r[1]) - p.k), e = Math.asin(lage(v.r[2], -1, 1)) - p.th, w = Math.hypot(a, e); if (w < m) { m = w; z = [a, e, v.d]; } } S.imRing = z ? 1 - m / .2 : 0; S.ringd = z ? z[2] : 999; if (z) { const u = (D.hilfe ?? 1) * (E.feuer ? 1 : .55); p.k += lage(z[0], -.09, .09) * dt * 1.9 * u; p.trimmy = misch_(p.trimmy || 0, lage(z[1] * .8, -.07, .07) * u, Math.min(1, dt * 3)); } else p.trimmy = misch_(p.trimmy || 0, 0, Math.min(1, dt * 3)); }
    if (p.sz) beobachter(S, 'du', p, dt); if (p.leck && !p.boden) { p.leckt = (p.leckt || 0) + dt * p.leck; if (p.leckt > 55 && p.kraft > 0) { p.kraft = 0; er(S, 'motortot'); } }
    if (p.ende && !p.boden) { p.riss = Math.max(p.riss, .5); p.rissq = p.zug * 1.4; }
    for (const n in S.andere) { const q = S.andere[n].p; if (!q.boden && !p.boden && !q.bruch && raum(S, p, q) < (p.m.spann + q.m.spann) * .2 && seiteVon(S, n)) { bricht(p, 'zusammenstoss', 2); if (!q.ende) faellt(S, n, 'bricht'); } }
  }
  if (S.kugeln.length) kugeln(S, dt); if (D.flak || D.graeben) flak(S, dt); if (D.beob) schautAn(S, dt); if (D.scheinwerfer) leuchtet(S, dt);
}
/* Fremde Maschinen im Kampf: Knüppel je nach Auftrag, dann Waffen */
function anderer(S, n, a, dt) {
  const p = a.p, D = S.D.andere[n], z = a.auto; if (p.zelle === undefined) ruesten(p, D); if (p.ende) return stuerzt(S, n, p, dt); let E; if (z.art === 'jagt') E = jagt(S, n, p, z, dt); else if (z.art === 'folgt') E = folgt(S, n, p, z); else if (z.art === 'flieht') E = autopilot(p, { kurs: kursZu(p, z.n[0], z.n[1]), h: z.n[2] || 60 }); else E = steuere(S, p, z); if (z.an) E.gas = 1; if (z.art !== 'jagt' && z.art !== 'folgt' && z.art !== 'land' && z.art !== 'halt' && !p.boden && !D.stur) weicht(S, n, p, E, dt);
  if (z.zieh && p.k !== undefined) { E.x = z.zieh; } fliege(p, E, { ...S.wind, boe: 0 }, S.K, dt); if (p.leck) p.leckt = (p.leckt || 0) + dt; if (p.mg) feuert(S, n, p, z.art === 'jagt' && z.schiesst && !S.friede, .35 + .5 * (z.kann ?? .5), dt); if (p.sz && !S.friede) beobachter(S, n, p, dt);
}
function kampfGilt(S, w, r, n) {
  const p = S.p, a = S.andere[r[0]]; switch (w) {
    case 'faellt': return S.er['faellt_' + r[0]] !== undefined; case 'abstand': return !!a && raum(S, p, a.p) < n[1]; case 'heil': return (p.zelle ?? 99) >= n[0]; case 'wund': return (p.zelle ?? 99) < n[0] || !!p.lahm; case 'leer': return p.mg?.rest <= 0; case 'hemmt': return !!p.mg?.hemmt; case 'gesehen': return (S.bb?.[r[0]] || 0) >= 1; case 'angeschossen': return (a?.getr || 0) >= (n[1] || 1);
    case 'feinde': return gegner(S, 'd').filter(f => !S.D.andere[f].zaehltnicht).length <= n[0]; case 'hinter': { if (!a) return false; const q = a.p, d = raum(S, p, q); return d < (n[1] || 200) && Math.abs(winkel(kursZu(p, q.x, q.y) - p.k)) < .5 && Math.abs(winkel(p.k - q.k)) < 1; } case 'flieht': return a?.auto.art === 'flieht'; case 'neben': return !!a && raum(S, p, a.p) < (n[1] || 50) && Math.abs(winkel(p.k - a.p.k)) < .7; case 'verletzt': return (p.mann || 0) >= (n[0] || 1);
  }
}
function kampfMach(S, w, r, n, rest) {
  const p = S.p; switch (w) {
    case 'hemmt': klemm(S, r[0] || 'du', r[0] ? S.andere[r[0]].p : p); return 1; case 'fertighemmt': klemm(S, r[0] || 'du', r[0] ? S.andere[r[0]].p : p, 99); return 1; case 'flak': S.flakan = r[0] === 'aus' ? 0 : 1; return 1; case 'sicher': S.sicher = r[0] === 'aus' ? 0 : 1; return 1; case 'friede': S.friede = r[0] === 'aus' ? 0 : 1; return 1; case 'faellt': faellt(S, r[0], r[1]); return 1; case 'trifft': for (let i = 0; i < (n[0] || 1); i++) trifft(S, 'du', p, 'flaeche', 'e'); return 1; case 'beobaus': S.beobaus = 1; return 1; case 'beoban': S.beobaus = 0; return 1; case 'kann': S.andere[r[0]].auto.kann = n[1]; return 1; case 'gemeldet': return 1;
  }
}

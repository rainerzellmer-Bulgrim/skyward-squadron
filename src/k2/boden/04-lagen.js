/* ===== ZU FUSS: Lagen von 1919 und 1923 =====
   Was ein Einsatz außer Wächtern noch haben kann, alles als Daten:
     zonen [[x0, y0, x1, y1], …]: Teile der Karte, die nichts voneinander sehen (Hof, dritter Stock, Dächer). Das Bild bleibt in der Zone, in der Hannes ist; die Anweisung „setz x y“ bringt ihn samt Gefolge hinüber.
     zaehl { wer, bis, takt, ab }: Jemand zählt laut. Bedingung „zahl 60“, Anweisungen „zaehl an|aus|+20“. Wirft man etwas in seine Nähe (ab), hält er kurz inne, aber nur zweimal. Mit worte [[Anzeige, wer, Satz], …] zählt niemand, sondern es kommt etwas näher (Männer im Treppenhaus): Oben steht das Wort zur Zahl, und wer spricht den Satz dazu. „zaehl halt 15“ hält sie so viele Sekunden auf.
     schuss [{ x0, y0, x1, y1, von [x, y], z, vor, n, ruhe, wenn }]: Wer in diesem Rechteck den Kopf hebt, auf den schießt jemand von dort (durch ein Fenster). Mit immer: 1 fliegt es ohne Ansehen der Person, von irgendwo auf der Strecke von … bis bis … Wer liegt, liegt darunter.
     flieger { takt [von, bis], wenn, schiesst (0 oder eine Bedingung), typ ('i15', 'he51'), zahl }: Eine Maschine kommt immer wieder und schießt einen Streifen. Schornsteine halten ab, was sie abhalten.
     gruppen { name: [Mensch, …] }: Leute, die Hannes in seiner Spur nachgehen. Anweisung „kommt name x y“; „zug wartet|folgt“, „zug hin x y“ (sie gehen dorthin und sind in Sicherheit, S.heil). Bedingung „heil 5“, „gefolge 1“, „gefolgenah x y r“. laut n: macht alle n Sekunden ein Geräusch (ton, sonst Husten), das ruft t; ist der Merker stumm gesetzt, nicht mehr.
     Anweisung „brennt n“: Haus n (Nummer in kasten) brennt von jetzt an. „hinlegen trupp“, „auf trupp“, „egon da|fort“.
     Leute in trupps mit liegt: 1 liegen und bleiben liegen, mit blut: n verlieren sie Blut, bis die Arbeit mit derselben id getan ist, schiesst: 1 heißt, dass einer auf Flüchtende feuert. */
const ZAHLWORT = n => { const e = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], z = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], w = n > 99 ? 'hundert' : n < 20 ? n === 1 ? 'eins' : e[n] : (n % 10 ? e[n % 10] + 'und' : '') + z[n / 10 | 0]; return w[0].toUpperCase() + w.slice(1); };
const gaeste = S => S.leute.filter(m => m.gast && !m.fort && !m.heil);
function lagenNeu(S) { const D = S.D; spitzelNeu(S); if (D.zaehl) S.z = { n: 0, t: 0, an: 0, halt: 0, still: 0 }; if (D.schuss) S.sz = D.schuss.map(() => ({ m: 0, r: 0, n: 0, t: 0, e: 0 })); if (D.flieger) S.fl = { t: D.flieger.takt[0] * .6, an: 0 }; if (D.gruppen) { S.gspur = []; S.gfolgt = 1; S.heil = 0; S.verloren = 0; } }
function lagenTick(S, dt) {
  const D = S.D; if (S.tram) tramTick(S, dt); if (S.hspur) { const p = S.hspur, l = p.at(-1), h = S.held; if (Math.hypot(l[0] - h.x, l[1] - h.y) > 10) p.push([Math.round(h.x), Math.round(h.y)]); if (p.length > 420) { p.shift(); S.hab++; } }
  if (S.z) zaehlTick(S, dt); if (S.sz) schussTick(S, dt); if (S.fl) fliegerTick(S, dt); if (D.gruppen) gefolgeTick(S, dt);
  if (S.brand) for (const b of S.brand) { b.t += dt; const l = S.lichter.find(q => q.brand === b.k); if (l) l.k0 = Math.min(b.max, b.t * .16); }
  for (const m of S.leute) if (m.blut !== undefined && m.ki && !m.fort) { if (S.getan[m.kennt] !== undefined) m.ruhig = 1; else m.blut = Math.max(4, m.blut - dt * (m.rinnt || .5)); }
}
/* Er zählt. Ein Stein in seiner Nähe, und er hört auf den Stein */
function zaehlTick(S, dt) {
  const Z = S.z, D = S.D.zaehl; if (!Z.an || Z.n >= D.bis) return; if (Z.halt > 0) { Z.halt -= dt; if (Z.halt <= 0 && !D.worte) S.rufe.push({ wer: D.wer, t: `… ${ZAHLWORT(Z.n + 1)}.`, zeit: S.t, d: 2, wichtig: 1 }); return; }
  Z.t += dt; if (Z.t < D.takt) return; Z.t = 0; Z.n++; if (D.worte) { const w = D.worte[Z.n]; if (w?.[2]) S.rufe.push({ wer: w[1], t: w[2], zeit: S.t, d: 2 + w[2].length * .05, wichtig: 1 }); fx(S, 'zahl', S.held.x, S.held.y); return; } if (Z.n % 10 === 0 || Z.n > D.bis - 6) { S.rufe.push({ wer: D.wer, t: ZAHLWORT(Z.n) + '!', zeit: S.t, d: 2.2, wichtig: 1 }); fx(S, 'zahl', S.held.x, S.held.y); }
}
function zaehlHoert(S, x, y) { const Z = S.z, m = Z && S.leute.find(q => q.id === S.D.zaehl.wer); if (!Z?.an || S.D.zaehl.worte || Z.still >= 2 || !m || Math.hypot(m.x - x, m.y - y) > S.D.zaehl.ab) return; Z.still++; Z.halt = 9; S.rufe.push({ wer: m.id, t: Z.still > 1 ? 'Wer wirft hier? Ruhe, zum Donnerwetter!' : 'Was war das? Nachsehen!', zeit: S.t, d: 2.6, wichtig: 1 }); }
/* Feuer auf eine Stelle: erst wenn sich dort jemand zeigt, die erste Garbe liegt daneben */
function schussTick(S, dt) {
  S.D.schuss.forEach((q, i) => {
    const s = S.sz[i], h = S.held; if (!offen_(S, q)) { s.m = s.n = 0; return; }
    const drin = m => m.x > q.x0 && m.x < q.x1 && m.y > q.y0 && m.y < q.y1 && m.hoch > 12, wen = !q.immer && !h.tot && (drin(h) ? h : gaeste(S).find(drin)); s.r = Math.max(0, s.r - dt); s.m = wen ? s.m + dt : Math.max(0, s.m - dt * 1.6);
    if ((q.immer || s.m > (q.vor ?? .55)) && !s.n && !s.r) { s.n = q.n || 7; s.e++; s.t = 0; }
    if (!s.n || (s.t -= dt) > 0) return; s.t = q.takt || .1; if (!--s.n) s.r = (q.ruhe || 2.4) * (.8 + zuf(S) * .4);
    const v = q.bis ? [misch(q.von[0], q.bis[0], zuf(S)), misch(q.von[1], q.bis[1], zuf(S))] : q.von, z = wen || { x: misch(q.x0, q.x1, zuf(S)), y: misch(q.y0, q.y1, zuf(S)) }, a = Math.atan2(z.y - v[1], z.x - v[0]) + (s.e < 2 && !q.immer ? (s.n % 2 ? .22 : -.2) : 0) + zuf2(S) * (q.streu ?? .06), d = Math.hypot(z.x - v[0], z.y - v[1]), z0 = q.z ?? 22;
    S.kugeln.push({ x: v[0], y: v[1], z: z0, a, vz: ((q.zz ?? 17) + zuf2(S) * 3 - z0) / Math.max(60, d) * V0, rest: q.weit || d + 260, von: 'schuss' + i, seite: q.seite || 'b', w: 2, nah: [] }); fx(S, q.art === 'gewehr' ? 'gewehrfern' : 'mgfern', v[0], v[1]); if (q.immer && zuf(S) < .4) blitz(S, v[0], v[1], z0 + 3, .5, 120, .06);
  });
}
/* Die Maschine: Anflug mit Ton und Schatten, dann der Streifen, dann eine Kurve außer Sicht */
function fliegerTick(S, dt) {
  const D = S.D.flieger, F = S.fl, h = S.held; if (D.wenn && !wahrheit(S, D.wenn) && !F.an) return;
  if (!F.an) { F.t -= dt; if (F.t > 0) return; const quer = !D.laengs && zuf(S) < .5, v = zuf(S) < .5 ? 1 : -1; F.a = quer ? (v > 0 ? 0 : Math.PI) : v * 1.571; F.a += zuf2(S) * (D.laengs ? .05 : .3); F.an = 1; F.v = 330; F.l = -1050; F.zx = h.x; F.zy = h.y; F.n = (F.n || 0) + 1; F.s = 0; fx(S, 'flieger', h.x, h.y, { a: F.a }); S.fw = F.a; if (F.n < 3) S.tipps.push('flieger'); }
  if (F.l < -260) { F.zx += klemm(h.x - F.zx, -70 * dt, 70 * dt); F.zy += klemm(h.y - F.zy, -70 * dt, 70 * dt); } // bis kurz vorher zielt er nach
  F.l += F.v * dt; const c = Math.cos(F.a), s = Math.sin(F.a); F.x = F.zx + c * F.l; F.y = F.zy + s * F.l;
  if (F.l > -240 && F.l < 170 && !(D.laub && unterLaub(S)) && (typeof D.schiesst === 'string' ? wahrheit(S, D.schiesst) : D.schiesst !== 0)) { F.s -= dt; while (F.s <= 0) { F.s += .042; const q = (F.w = -(F.w || 1)) * (6 + zuf(S) * 5) + zuf2(S) * 5, l = F.l + 60, X = F.zx + c * l - s * q, Y = F.zy + s * l + c * q, d = 210, z = S.karte.z(X, Y); S.kugeln.push({ x: X - c * d, y: Y - s * d, z: 118, a: F.a, vz: (2 - 118) / d * V0, rest: 460, von: 'flieger', seite: 'b', w: 2, nah: [] }); if (S.t - (F.k || 0) > .09) { F.k = S.t; fx(S, 'mgfern', X, Y); } if (z < 0) continue; } }
  if (F.l > 1050) { F.an = 0; F.t = D.takt[0] + zuf(S) * (D.takt[1] - D.takt[0]); }
}
/* Leute, die ihm nachgehen: einer hinter dem anderen in seiner Spur */
function kommt(S, name, x, y) { S.D.gruppen[name].forEach((o, i) => neuerMensch(S, { seite: 'd', gast: 1, leise: 1, gruppe: name, id: o.id || name + i, nr: S.leute.length, a: 1.57, t0: 4 + i * 5, ...o, x: x + (i % 3 - 1) * 15, y: y + (i / 3 | 0) * 15 })); S.gfolgt = 1; }
function gefolgeTick(S, dt) { // jeder geht Punkt für Punkt durch dieselbe Spur, und wo Hannes gekrochen ist, kriecht er auch
  const h = S.held, p = S.gspur, l = p.at(-1); S.gab ??= 0; if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 9) p.push([Math.round(h.x), Math.round(h.y), h.liegt ? 1 : 0]); if (p.length > 420) { p.shift(); S.gab++; } let n = 0;
  for (const m of S.leute) { if (!m.gast || m.fort) continue; let z = null, v = 0, kriecht = 0; const kuh = m.tracht === 'kuh';
    if (m.hin) { z = m.hin; v = kuh ? 52 : 64; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 12) { m.hin = null; m.heil = 1; m.fort = 1; S.heil += m.zaehlt ?? 1; } }
    else if (S.gfolgt) { const ende = p.length - 1 - Math.round((26 + n++ * (S.D.abstand || 21)) / 9); if (m.sp === undefined || m.sp < S.gab || m.sp >= S.gab + p.length) { let b = 0, bw = 1e9; for (let j = p.length - 1; j >= 0 && bw > 45; j--) { const d = Math.hypot(p[j][0] - m.x, p[j][1] - m.y); if (d < bw) { bw = d; b = j; } } m.sp = S.gab + b; }
      let j = m.sp - S.gab; while (j < ende && Math.hypot(p[j][0] - m.x, p[j][1] - m.y) < 13) j++; m.sp = S.gab + j; kriecht = p[j][2]; if (j <= ende && Math.hypot(p[j][0] - m.x, p[j][1] - m.y) > 9) { z = p[j]; v = kriecht ? kuh ? 40 : 34 : Math.min(kuh ? 74 : m.v0 || 104, 34 + (ende - j) * 9); } if (h.liegt && !kuh) v = Math.min(v, 34); }
    if (z) { const a = Math.atan2(z[1] - m.y, z[0] - m.x), x = m.x, y = m.y; drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - x, m.y - y) < v * dt * .25) { m.fest = (m.fest || 0) + dt; if (m.fest > .5) { const w = a + (m.nr % 2 ? 1.4 : -1.4); bewege(S, m, Math.cos(w) * 60, Math.sin(w) * 60, dt); } if (m.fest > 2) { m.x = z[0]; m.y = z[1]; m.fest = 0; } } else m.fest = 0; } else m.v *= Math.max(0, 1 - dt * 10);
    const liegt = (h.liegt && S.gfolgt || kriecht) && !kuh && !m.hin; m.lage = liegt ? 'liegt' : 'steht'; m.hoch += ((liegt ? 6 : m.klein ? 14 : 20) - m.hoch) * Math.min(1, dt * 8);
    if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .15; m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch * .8); m.auffaellig = auffaellig(S, m) * .8; }
    if (m.laut && !m.kind && !m.hin && S.w[m.stumm] === undefined && (m.t0 -= dt) <= 0) { m.t0 = m.laut * (.8 + zuf(S) * .4); if (m.ruft) S.rufe.push({ wer: m.id, t: m.ruft[zuf(S) * m.ruft.length | 0], zeit: S.t, d: 1.7 }); laerm(S, m.x, m.y, m.weit || 170, { seite: 'd', id: m.id }, 'schritt'); fx(S, kuh ? 'glocke' : m.ton || 'husten', m.x, m.y); } }
}
/* Haus n brennt: Licht, das flackert und immer heller wird; die Flammen malt 14-lagenbild.js */
function brennt(S, n) { if ((S.brand ??= []).some(b => b.k === n)) return; const [a, b, c, d] = S.D.karte.kasten[n]; S.brand.push({ k: n, t: 0, max: 1.05 }); S.lichter.push({ art: 'lampe', brand: n, x: (a + c) / 2, y: (b + d) / 2, z: 74, k: 0, k0: .02, r: 430, fl: 1, t: 0 }); fx(S, 'brand', (a + c) / 2, (b + d) / 2); }
const zoneVon = (S, x, y) => S.D.zonen?.find(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);

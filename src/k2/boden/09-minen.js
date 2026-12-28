/* ===== ZU FUSS: Das Minenfeld (seit 1942) =====
   Klopfen statt suchen. Ein Stock schlägt auf gefrorenen Boden, und was darunterliegt, antwortet: Stein dumpf, Splitter hell, Eis über einem Hohlraum glasig, ein hölzerner Kasten tief und lange. Ohne Browser lauffähig; das Bild steht in 19-geigenbild.js.
     minen { saat, reihen [[y, x0, Abstand, Anzahl], …] (Kästen in Reihen), liste [[x, y, art], …] (k Kasten, g große Panzermine aus Holz, s Stein, e Splitter, h hohles Eis), leer [[x, y, r], …] (dort liegt nichts), streu Anzahl Steine und Splitter,
       feld [y oben, y unten], ab y (dort beginnt der Faden), bis y (dort ist er zu Ende), zu [[x, y], …] (Weg aus dem Graben zum Faden), fahnen n, uhr { von, bis Minuten seit Mitternacht, takt Minuten je Sekunde },
       leute [{ id, tracht, klein, sicher, gewehr }, …] (in dieser Reihenfolge), warten [x, y], sammel [[x, y], …] (dort stehen sie am Ende), zaehlt [wer, nach dem ersten Knall, nach dem zweiten, …] }
   Was man beim Klopfen nah genug trifft, merkt er sich (n: 1) und tritt nicht mehr darauf, solange er nicht rennt. Weiter weg hört man nur ungefähr, wo etwas ist. Im Liegen fühlt die Hand, was vor ihr liegt.
   Hinter ihm läuft ein roter Faden (S.mi.faden): genau seine Spur. Geht er zurück, wickelt er ihn wieder auf. Danach gehen Leute an diesem Faden entlang, jeder ein wenig daneben. Was näher als eine Armlänge am Faden liegt und kein Fähnchen hat, findet einer von ihnen.
     wann: heikel n (so viele Kästen ohne Fähnchen liegen zu nah am Faden) · uhr n · verluste n · fadenlang n · gezogen (sie gehen) · angekommen (alle sind am Ende) · stehtstill (nach einem Knall) · leutenah r
     tu:   minenleute (sie stehen da) · losgehen · horcht (setzt r0_, r1_, r2_ oder r3_) · keinlicht (keine Leuchtkugeln mehr) · uhrweg
   Meldet: klopft, gefunden_k, gefunden_g, gefunden_s, gefunden_e, gefunden_h, getastet, fahne, fahne_g, heraus, faden, tritt, verlust, weiter. */
function minenNeu(S) {
  const D = S.D.minen; if (!D) return; const K = S.karte, R = wuerfler(D.saat || 7), q = [], rein = (x, y, a) => q.push({ x: Math.round(x), y: Math.round(y), a, n: 0, f: 0 }), leer = (x, y) => D.leer.some(([a, b, r]) => Math.hypot(a - x, b - y) < r);
  for (const [y, x0, s, n] of D.reihen) for (let i = 0; i < n; i++) { const x = x0 + i * s + (R() - .5) * 9, Y = y + (R() - .5) * 9; if (!K.fest(x, Y) && !leer(x, Y)) rein(x, Y, 'k'); }
  for (const [x, y, a] of D.liste) rein(x, y, a);
  for (let i = 0, v = 0; i < D.streu && v < 900; v++) { const x = 40 + R() * (K.w - 80), y = D.feld[0] + R() * (D.feld[1] - D.feld[0]); if (K.fest(x, y) || q.some(p => Math.hypot(p.x - x, p.y - y) < 27)) continue; i++; rein(x, y, i % 2 ? 's' : 'e'); }
  S.mi = { q, echo: [], faden: [], fahnen: D.fahnen, kt: 0, welle: null, zug: 0, kopf: 0, halt: 0, rn: 0, tot: 0, fertig: 0, heraus: 0, uhr: D.uhr.von, tast: 0 };
}
const mzLeute = S => S.leute.filter(m => m.mz);
function klopft_(S) {
  const M = S.mi, h = S.held, R = h.v > 44 ? 66 : 126, x = h.x + Math.cos(h.a) * 15, y = h.y + Math.sin(h.a) * 15; M.kt = .7; M.welle = { x, y, r: R, t: 0 }; fx(S, 'klopf42', x, y); laerm(S, x, y, 215, h, 'schnitt'); regie(S, 'klopft');
  M.q.forEach((q, i) => { if (q.weg) return; const d = Math.hypot(q.x - x, q.y - y); if (d > R) return; const nah = d < 78, u = nah ? 0 : 7 + (d - 78) * .42; M.echo.push({ x: q.x + zuf2(S) * u, y: q.y + zuf2(S) * u, a: q.a, i, nah, t: -.05 - d / 330, los: 0 }); });
}
/* Was seine Hände tun können: ein Fähnchen, oder den Kasten herausnehmen */
function minenArbeit(S) {
  const M = S.mi, h = S.held; let b = null, bd = 36; for (const q of M.q) if (q.n && !q.weg && (q.a === 'k' || q.a === 'g')) { const d = Math.hypot(q.x - h.x, q.y - h.y) - (q.f ? 0 : 6); if (d < bd) { bd = d; b = q; } } if (!b || b.a === 'g' && b.f) return null;
  const o = (id, knopf, dauer, nach, r = {}) => ({ id: 'mi_' + id + M.q.indexOf(b), x: b.x, y: b.y, dauer, takt: .9, laut: 0, knopf, b: 'heben', flach: 1, nach, ...r });
  if (!b.f && M.fahnen > 0) return o('f', 'FÄHNCHEN', .9, () => { b.f = 1; M.fahnen--; fx(S, 'fahne42', b.x, b.y); regie(S, b.a === 'g' ? 'fahne_g' : 'fahne'); }, { b: 'fahne' });
  return b.a === 'k' ? o('h', 'HERAUSNEHMEN', 5.2, () => { if (b.f) M.fahnen++; b.weg = 1; b.raus = 1; M.heraus++; fx(S, 'heraus42', b.x, b.y); regie(S, 'heraus'); }) : null;
}
function minenknall(S, q) {
  const { x, y } = q, z = S.karte.z(x, y) + 5; q.weg = 1; S.taub = 1.6; blitz(S, x, y, z + 20, 1.2, 380, .3); fx(S, 'knall', x, y, {}); const r = 15; S.neu.push([x, y, r, 6, S.r]); S.karte.senke(x, y, r, 6, 0, wuerfler(S.r)); S.karte.stand++;
  for (const m of S.leute) if (m.ki && da(m) && !m.fried) hoert(S, m, x, y, 'stein', .5);
}
/* Der Weg der Leute: aus dem Graben zum Faden und an ihm entlang. Gibt Punkte mit der Länge bis dorthin */
function fadenweg(S) { const P = [...S.D.minen.zu, ...S.mi.faden], o = []; let l = 0; P.forEach((p, i) => { if (i) l += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); o.push([p[0], p[1], l]); }); return o; }
function aufFaden(P, s) { if (s <= 0) return [P[0][0], P[0][1] - s, -1.57]; let i = 1; while (i < P.length - 1 && P[i][2] < s) i++; const [x0, y0, a] = P[i - 1], [x1, y1, b] = P[i], u = klemm((s - a) / (b - a || 1), 0, 1); return [misch(x0, x1, u), misch(y0, y1, u), Math.atan2(y1 - y0, x1 - x0)]; }
const heikle = S => { const F = S.mi.faden; return S.mi.q.filter(q => q.a === 'k' && !q.weg && !q.f && F.some((p, i) => Math.hypot(p[0] - q.x, p[1] - q.y) < 20 || i && vonLinie([F[i - 1], p], q.x, q.y) < 19)); };
function minenTick(S, E, dt) {
  const M = S.mi, D = S.D.minen, h = S.held; M.uhr += dt * D.uhr.takt; M.kt = Math.max(0, M.kt - dt); if (M.welle && (M.welle.t += dt) > .6) M.welle = null; if (E.klopf && !M.kt && !S.tut) klopft_(S); E.klopf = 0;
  for (const e of M.echo) { const vor = e.t; e.t += dt; if (vor < 0 && e.t >= 0) { fx(S, 'echo42', e.x, e.y, { a: e.a, nah: e.nah }); if (e.nah) { const q = M.q[e.i]; if (!q.n) { q.n = 1; regie(S, 'gefunden_' + e.a); } } } } M.echo = M.echo.filter(e => e.t < (e.a === 'k' ? 2.4 : e.a === 'g' ? 3 : 1.3));
  /* Tasten: Im Liegen fühlt die Hand, was vor ihr im Schnee liegt */
  if (h.liegt && (M.tast -= dt) < 0) { M.tast = .25; for (const q of M.q) if (!q.n && !q.weg && q.a !== 's' && Math.hypot(q.x - h.x, q.y - h.y) < 31) { q.n = 1; fx(S, 'tast42', q.x, q.y); regie(S, 'getastet'); regie(S, 'gefunden_' + q.a); } }
  for (const q of M.q) { if (q.weg || q.a !== 'k') continue; const dx = h.x - q.x, dy = h.y - q.y, d = Math.hypot(dx, dy); if (d > 16) continue; if ((q.n || q.f) && h.v < 64) { const s = (16 - d) / (d || 1), X = h.x + dx * s, Y = h.y + dy * s; if (!S.karte.fest(X, Y)) { h.x = X; h.y = Y; } continue; } if (d < (h.liegt ? 8 : 12)) { fx(S, 'klick42', q.x, q.y); minenknall(S, q); fx(S, 'wund', h.x, h.y, { a: 0 }); h.wunden = 4; h.tot = 1; S.w.tritt_ = 1; regie(S, 'tritt'); S.aus = S.D.schwer; return; } }
  fadenTick(S); if (M.zug) leuteTick(S, dt);
}
function fadenTick(S) {
  const M = S.mi, D = S.D.minen, h = S.held, F = M.faden; if (!S.w.faden_ || M.fertig || h.y > D.ab + 6) return; const l = F.at(-1); if (l && Math.hypot(l[0] - h.x, l[1] - h.y) < 13) return;
  for (let i = 0; i < F.length - 4; i++) if (Math.hypot(F[i][0] - h.x, F[i][1] - h.y) < 17) { F.length = i + 1; return; } F.push([Math.round(h.x), Math.round(h.y)]); if (h.y < D.bis && F.length > 20) { M.fertig = 1; regie(S, 'faden'); }
}
function leuteTick(S, dt) {
  const M = S.mi, D = S.D.minen, h = S.held, L = mzLeute(S), P = fadenweg(S), lang = P.at(-1)[2]; if (M.zt > 0 && (M.zt -= dt) <= 0 && D.zaehlt) S.rufe.push({ wer: D.zaehlt[0], t: D.zaehlt[M.tot] || '…', zeit: S.t, d: 2.4, wichtig: 1 }); if (S.rufe_ > M.rn) { M.rn = S.rufe_; if (M.halt) { M.halt = 0; regie(S, 'weiter'); } }
  if (M.zug === 2 && !M.halt) { let sH = 0, d = 1e9; for (const p of P) { const e = Math.hypot(p[0] - h.x, p[1] - h.y); if (e < d - .1) { d = e; sH = p[2]; } } if (h.y < D.bis + 30) sH = lang + 360; const r = sH - M.kopf - 32; if (r > 0) M.kopf += Math.min(S.w.geige_ehrlich ? 33 : 42, 8 + r * .8) * dt; }
  L.forEach((m, i) => {
    if (m.fort) return; const ruhig = M.halt || M.zug < 2; if (m.da) { const [x, y] = D.sammel[i % D.sammel.length]; if (Math.hypot(x - m.x, y - m.y) > 9) lauf(S, m, x, y, 36, dt); else { m.v *= .8; drehe(m, m.a0 ?? 1.5, dt, 2); } m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); m.lage = 'steht'; return; }
    const s = M.kopf - i * 25, am = m.sicher || m.gewehr ? 0 : (3.5 + (i * 7 % 5) * 1.25) * (S.w.geige_ehrlich ? .55 : 1) * (M.tot ? .75 : 1), w = am * Math.sin(s * .055 + i * 2.1); let [x, y, a] = M.zug < 2 ? [D.warten[0] + i * 26 * (D.warten[2] || 1), D.warten[1] + i % 2 * 12, -1.57] : aufFaden(P, s); if (M.zug === 2) { x -= Math.sin(a) * w; y += Math.cos(a) * w; }
    const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (!ruhig && d > 1.2) { const v = Math.min(92, d * 5); drehe(m, d > 5 ? Math.atan2(dy, dx) : a, dt, 6); m.x += dx / d * v * dt; m.y += dy / d * v * dt; const n = m.letzt; m.v = v; m.weg += v * dt; m.schritt += v * dt / 25; if (Math.floor(m.schritt) !== n) { m.letzt = Math.floor(m.schritt); fx(S, 'schritt', m.x, m.y, { wer: m.id, v: 30, s: 0 }); } } else { m.v = 0; if (ruhig && !M.halt) drehe(m, -1.57 + Math.sin(S.t * .4 + i) * .5, dt, 1); }
    m.lage = M.halt ? 'kniet' : 'steht'; m.hoch += ((M.halt ? 15 : 24) - m.hoch) * Math.min(1, dt * 7); m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch);
    if (M.zug === 2 && M.fertig && s > lang - 6) { m.da = 1; return; }
    if (M.zug === 2 && !m.sicher && !m.gewehr) for (const q of M.q) if (!q.weg && !q.f && q.a === 'k' && Math.hypot(q.x - m.x, q.y - m.y) < 10.5) { minenknall(S, q); m.fort = 1; M.tot++; M.halt = 1; M.zt = 1.5; M.kopf -= 6; S.w['tot_' + m.id + '_'] = 1; regie(S, 'verlust'); return; }
  });
}
/* Wer nicht mehr dabei ist, für den gehen die anderen an seinem Faden weiter, und dahinter ohne ihn */
function minenRest(S) { const M = S.mi, n = S.D.minen.leute.filter(m => !m.gewehr).length; if (M.zug === 2 && mzLeute(S).some(m => m.da)) return M.tot; const F = M.faden, y = F.length ? F.at(-1)[1] : S.D.minen.ab, offen = M.fertig ? 0 : Math.ceil(Math.max(0, y - S.D.minen.bis) / 230); return Math.min(n - 2, Math.max(M.tot, Math.min(n, heikle(S).length)) + offen); }
Object.assign(GERAETWENN, {
  heikel: (S, r) => heikle(S).length >= +r[0], uhr: (S, r) => S.mi.uhr >= +r[0], verluste: (S, r) => S.mi.tot >= +r[0], fadenlang: (S, r) => S.mi.faden.length >= +r[0], gezogen: S => S.mi.zug === 2, angekommen: S => S.mi.zug === 2 && mzLeute(S).every(m => m.fort || m.da), stehtstill: S => !!S.mi.halt, leutenah: (S, r) => mzLeute(S).some(m => !m.fort && abst(m, S.held) < +r[0]),
});
Object.assign(GERAETTU, {
  minenleute: S => { const D = S.D.minen; if (S.mi.zug) return; S.mi.zug = 1; D.leute.forEach((o, i) => neuerMensch(S, { mz: 1, seite: 'd', leise: 1, x: D.warten[0] + i * 26 * (D.warten[2] || 1), y: D.warten[1] + i % 2 * 12, a: -1.57, a0: D.schaut ?? -1.57, licht: .4, letzt: 0, ...o })); },
  losgehen: S => { if (!S.mi.zug) GERAETTU.minenleute(S, []); if (S.mi.zug === 1) { S.mi.zug = 2; S.mi.kopf = 0; S.mi.rn = S.rufe_ || 0; } },
  horcht: S => { const n = Math.min(3, heikle(S).length); for (let i = 0; i < 4; i++) delete S.w[`r${i}_`]; S.w[`r${n}_`] = 1; }, keinlicht: S => { S.lt = 1e9; for (const q of S.lichter) if (q.art === 'leucht') q.weg = 1; }, uhrweg: S => { S.mi.ohneuhr = 1; },
});

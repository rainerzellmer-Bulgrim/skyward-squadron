/* ===== ZU FUSS: Mit der weißen Fahne (seit 1944) =====
   Hin ist es umgekehrt wie sonst: Wer aufrecht geht und gesehen wird, lebt. Wer rennt oder verschwindet, auf den wird geschossen. Zurück ist es wieder wie sonst. Ohne Browser lauffähig; das Bild steht in 19-zwegbild.js.
     weg44 { weg [[x, y, 'was die Stimme sagt, wenn man dort ist'], …] (der sichere Weg), breit (halbe Breite, in der nichts liegt), saat, takt [dx, dy], feld [y oben, y unten], leer [[x, y, r], …] (dort liegt nichts), platte [so lange spielt sie, so lange nicht], wer (die Stimme), schuetzen [[x, y], …], halt [Zurufe], daheim [x, y, r], leute [{ id, tracht, v0, wenn, trage }, …] (in dieser Reihenfolge) }
   Die Stimme von drüben kennt den Weg. Solange die Schallplatte läuft, hört man von ihr nur jeden zweiten Buchstaben, dafür hört man drüben die Schritte nicht. In den Pausen ist es umgekehrt. NOCH MAL (E.ruf) fragt nach dem letzten Satz und beruhigt.
   S.wg.n ist hin die Unruhe am Abzug, zurück der Verdacht. Hin: Rennen, Hinlegen und Gehen im Licht einer Leuchtkugel machen unruhig, Stehenbleiben beruhigt. Bei 1 fällt ein Schuss, der erste geht vorbei. Zurück: Gehen in den Pausen und alles Aufrechte im Licht verrät, Liegen beruhigt. Bei 1 schießt das MG.
   Es taut: In den Stapfen steht Wasser und glänzt im Licht (S.wg.sp). Zurück redet niemand mehr, da geht man in der eigenen Spur, und die Leute gehen genau in Hannes' Spur (S.wg.zug). Im Licht sieht man auch die Deckel der Minen in der Nähe, was man gesehen hat, vergisst man nicht (n: 1).
     wann: unruhe44 n · weg44 n (so viele Punkte hat er hinter sich) · schritt44 n · platte44 · alleda44 (alle, die noch gehen, sind am Ende) · nochda44 n (so viele gehen noch)
     tu:   platte44 an|aus|halt · zurueck44 (die Leute stehen da, ab jetzt gilt der Rückweg) · suchen44 (drüben haben sie es gemerkt: öfter Leuchtkugeln, mehr Verdacht) · wegzaehlt
   Meldet: platte, platteaus, gesagt, halt44, geschossen44, wund44, bleibt44, mg44, deckel. */
function wegNeu(S) {
  const D = S.D.weg44; if (!D) return; const R = wuerfler(D.saat), p = D.weg.map(q => [q[0], q[1]]), [dx, dy] = D.takt, m = []; for (let y = D.feld[0], j = 0; y < D.feld[1]; y += dy, j++) for (let x = 34 + (j % 3) * dx / 3; x < S.karte.w - 24; x += dx) { const X = Math.round(x + (R() - .5) * 26), Y = Math.round(y + (R() - .5) * 22); if (vonLinie(p, X, Y) > D.breit + 11 && !S.karte.fest(X, Y) && !D.leer.some(q => Math.hypot(q[0] - X, q[1] - Y) < q[2])) m.push({ x: X, y: Y, n: 0 }); }
  S.wg = { m, n: .2, ph: 0, i: 0, an: 0, mt: 1e9, sag: null, hz: 0, sz: 0, rz: 0, sch: 0, sp: [], zug: [], mg: null, such: 0, letzt: '' };
}
/* Was durch die Musik dringt: Jeder Buchstabe wird einmal ausgelost */
function durchMusik_(S, t) { return [...t].map(c => /[a-zäöüß]/i.test(c) && zuf(S) < .56 ? '·' : c).join(''); }
function sagtWeg_(S, t, d) { const W = S.wg, D = S.D.weg44, zu = W.an; S.rufe = S.rufe.filter(q => q.wer !== D.wer); S.rufe.push({ wer: D.wer, t: zu ? durchMusik_(S, t) : t, zeit: S.t, d: d || 2.4 + t.length * .055, wichtig: 1 }); if (t === W.letzt) W.unklar = zu; regie(S, 'gesagt'); }
const wegLeute = S => S.leute.filter(m => m.wg44), geht44 = m => !m.fort && !m.bleibt;
const kugel44_ = (S, von, x, y, z, streu, w) => { const a = Math.atan2(y - von[1], x - von[0]) + zuf2(S) * streu, r = Math.max(0, Math.hypot(x - von[0], y - von[1]) - 330); S.kugeln.push({ x: von[0] + Math.cos(a) * r, y: von[1] + Math.sin(a) * r, z, a, vz: 0, rest: 800, von: 'mg', seite: 'b', w, nah: [] }); };
function wegTrifft(S, m) { if (S.t < (m.schon || 0) || !geht44(m)) return; m.schon = S.t + 2.4; m.wund = (m.wund || 0) + 1; fx(S, 'wund', m.x, m.y, { a: m.a }); if (m.wund > 1 && !m.fest44) { m.bleibt = 1; m.lage = 'liegt'; m.hoch = 6; m.v = 0; regie(S, 'bleibt44'); } else regie(S, 'wund44'); }
function wegTick(S, E, dt) {
  const W = S.wg, D = S.D.weg44, h = S.held, K = S.karte; if (h.tot) return;
  /* Die Platte: spielen, abheben, umdrehen */
  if (!W.halt && (W.mt -= dt) <= 0) { W.an = W.an ? 0 : 1; W.mt = D.platte[W.an ? 0 : 1] * (.9 + zuf(S) * .2); regie(S, W.an ? 'platte' : 'platteaus'); if (!W.an && W.unklar && !W.ph && W.letzt) W.wdh = 1.1; }
  if (W.wdh > 0 && (W.wdh -= dt) <= 0 && !W.an) sagtWeg_(S, W.letzt);
  const licht = leuchtet(S), geht = h.v > 6, rennt = h.v > 70, daheim = Math.hypot(h.x - D.daheim[0], h.y - D.daheim[1]) < D.daheim[2];
  /* Seine Spur: ein Stapfen alle dreizehn Punkte, links, rechts */
  if (!W.ph) { const l = W.sp.at(-1); if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 13) { W.sp.push([Math.round(h.x), Math.round(h.y), Math.round(h.a * 100) / 100]); if (W.sp.length > 520) W.sp.shift(); W.sch++; } }
  /* Deckel im Tauwasser: im Licht zu sehen, aus der Nähe auch so */
  if ((W.dz = (W.dz || 0) - dt) <= 0) { W.dz = .2; for (const q of W.m) if (!q.n && !q.weg) { const d = Math.hypot(q.x - h.x, q.y - h.y); if (d < (h.liegt ? 40 : 25) || d < 190 && licht && hell(S, q.x, q.y, 12) > .42) { q.n = 1; regie(S, 'deckel'); } } }
  let nah = 1e9; for (const q of W.m) { if (q.weg) continue; const dx = h.x - q.x, dy = h.y - q.y, d = Math.hypot(dx, dy); if (d < nah) nah = d; if (d > 14) continue; if (q.n && h.v < 64) { const s = (14 - d) / (d || 1), X = h.x + dx * s, Y = h.y + dy * s; if (!K.fest(X, Y)) { h.x = X; h.y = Y; } continue; } if (d < (h.liegt ? 8 : 11)) { fx(S, 'klick42', q.x, q.y); minenknall(S, q); fx(S, 'wund', h.x, h.y, { a: 0 }); h.wunden = 4; h.tot = 1; S.w.tritt_ = 1; S.aus = S.D.schwer; return; } }
  W.hz = Math.max(0, W.hz - dt); W.rz = Math.max(0, W.rz - dt); W.ruhig = h.v < 4 && !h.liegt ? (W.ruhig || 0) + dt : 0;
  if (!W.ph) {
    /* Hin: Die Stimme sagt an, was als Nächstes kommt */
    const z = D.weg[W.i]; if (z && Math.hypot(z[0] - h.x, z[1] - h.y) < 48) { W.i++; W.letzt = z[2] || W.letzt; if (z[2]) sagtWeg_(S, z[2]); }
    if (nah < 40 && geht && !W.hz && vonLinie(D.weg, h.x, h.y) > D.breit - 6) { W.hz = 2.6; W.n = Math.min(.97, W.n + .06); S.rufe = S.rufe.filter(q => q.wer !== D.wer); S.rufe.push({ wer: D.wer, t: D.halt[zuf(S) * D.halt.length | 0], zeit: S.t, d: 1.9, wichtig: 1 }); regie(S, 'halt44'); }
    if (E.ruf && !W.rz) { W.rz = 3.2; h.redet = S.t; fx(S, 'ruf44', h.x, h.y); S.rufe.push({ wer: 'held', t: W.an ? 'Noch mal!' : D.fragt[W.fr = ((W.fr ?? -1) + 1) % D.fragt.length], zeit: S.t, d: 1.2 }); W.n = Math.max(0, W.n - .16); if (W.letzt) W.wdh_ = 1.5; } if (W.wdh_ > 0 && (W.wdh_ -= dt) <= 0) sagtWeg_(S, W.letzt);
    const l = licht && hell(S, h.x, h.y, K.z(h.x, h.y) + 20) > .34; if (!daheim && !S.frieden) W.n = klemm(W.n + (h.liegt ? .15 : rennt ? .3 : geht ? l ? .2 : W.an ? -.012 : .03 : l ? -.17 : -.075) * dt, 0, 1);
    if (W.n >= 1 && !W.sz) { W.n = .52; W.sz = .5; W.gs = (W.gs || 0) + 1; const [x, y] = D.schuetzen[zuf(S) * D.schuetzen.length | 0], vorbei = W.gs < 2 || W.ruhig > .4; fx(S, 'schuss', x, y, { ton: 'gewehr' }); kugel44_(S, [x, y], h.x + (vorbei ? (zuf(S) < .5 ? -1 : 1) * (30 + zuf(S) * 14) : 0), h.y, K.z(h.x, h.y) + (h.liegt ? 5 : 15), vorbei ? 0 : .012, 1); regie(S, 'geschossen44'); }
    W.sz = Math.max(0, W.sz - dt);
  } else {
    /* Zurück: Die Leute gehen genau in seiner Spur */
    const Z = W.zug, e = Z.at(-1); if (!e || Math.hypot(e[0] - h.x, e[1] - h.y) > 7) Z.push([Math.round(h.x * 10) / 10, Math.round(h.y * 10) / 10, e ? e[2] + Math.hypot(e[0] - h.x, e[1] - h.y) : 0]);
    const L = Z.at(-1)[2], an = wegLeute(S).filter(geht44); let vor = L + 4;
    an.forEach((m, i) => {
      m.lt = misch(m.lt || 0, h.liegt || W.mg ? 1 : 0, Math.min(1, dt * 9 / (i * .5 + 1.4))); m.lage = m.lt > .5 ? 'liegt' : 'steht'; m.hoch += ((m.lage === 'liegt' ? 6 : 20) - m.hoch) * Math.min(1, dt * 8); if (m.trage) m.hoch = Math.max(m.hoch, 6);
      const ziel = daheim && h.y > D.daheim[1] - 60 ? L + 3 : vor - 33, r = ziel - m.s, max = m.lage === 'liegt' ? 26 : (m.v0 || 54) * (m.wund ? .82 : 1), v = r > 2 ? Math.min(max, r * 4) : 0; m.s += v * dt; vor = m.s; const k = aufSpur44_(S, m.s, i); m.x = k[0]; m.y = k[1]; if (v > 3) drehe(m, k[2], dt, 7); m.v = v; m.weg += v * dt; m.schritt += v * dt / 25; const n = Math.floor(m.schritt); if (v > 3 && n !== m.letzt) { m.letzt = n; fx(S, 'schritt', m.x, m.y, { wer: m.id, v: 26, s: 0 }); } m.licht = hell(S, m.x, m.y, K.z(m.x, m.y) + m.hoch); });
    const hoch = [h, ...an].filter(m => m.hoch > 10), hellste = licht ? Math.max(0, ...hoch.map(m => hell(S, m.x, m.y, K.z(m.x, m.y) + 18))) : 0, laeuft = [h, ...an].some(m => m.v > 8 && m.hoch > 10); W.n = klemm(W.n + (hellste > .36 ? laeuft ? .52 : .3 : rennt ? .22 : laeuft ? W.an ? -.03 : .06 + W.such * .012 : -.1) * dt, 0, 1);
    if (S.lt > 11 - W.such * 2.5) S.lt = 8 - W.such * 2 + zuf(S) * 4;
    if (W.n >= 1 && !W.mg) { W.mg = { t: 2.4, s: .55, k: 0 }; W.n = .45; regie(S, 'mg44'); if (!licht) leucht(S, D.schuetzen[0][0], D.schuetzen[0][1], h.x + zuf2(S) * 90, h.y - 60, 6, 'd'); }
    if (W.mg) { const M = W.mg; if (M.s > 0) M.s -= dt; else { M.t -= dt; if ((M.k -= dt) <= 0) { M.k = .105; const l = [h, ...an].filter(m => m.hoch > 10), q = l.length ? l[(M.t * 3 | 0) % l.length] : an[(M.t * 3 | 0) % (an.length || 1)] || h; fx(S, 'mgfern', D.schuetzen[0][0], D.schuetzen[0][1]); kugel44_(S, D.schuetzen[0], q.x, q.y, K.z(q.x, q.y) + 15 + zuf2(S) * 4, .055, 1); } if (M.t <= 0) W.mg = null; } }
  }
}
/* Ein Punkt der Spur; vor dem Anfang stehen sie noch im Graben */
function aufSpur44_(S, s, i) { const Z = S.wg.zug; if (s <= 0) { const [x, y] = S.D.weg44.warten; return [x + (i % 4 - 1.5) * 20 * Math.min(1, -s / 30), y - (i >> 2) * 15 * Math.min(1, -s / 30), 1.57]; } let a = 0, b = Z.length - 1; while (b - a > 1) { const m = a + b >> 1; if (Z[m][2] < s) a = m; else b = m; } const p = Z[a], q = Z[b], u = klemm((s - p[2]) / (q[2] - p[2] || 1), 0, 1); return [misch(p[0], q[0], u), misch(p[1], q[1], u), Math.atan2(q[1] - p[1], q[0] - p[0])]; }
Object.assign(GERAETWENN, {
  unruhe44: (S, r) => S.wg.n >= +r[0], weg44: (S, r) => S.wg.i >= +r[0], schritt44: (S, r) => S.wg.sch >= +r[0], platte44: S => !!S.wg.an, nochda44: (S, r) => wegLeute(S).filter(geht44).length >= +r[0],
  alleda44: S => { const L = S.wg.zug.at(-1)?.[2] || 0, D = S.D.weg44; return S.wg.ph === 1 && Math.hypot(S.held.x - D.daheim[0], S.held.y - D.daheim[1]) < D.daheim[2] + 20 && wegLeute(S).filter(geht44).every((m, i) => L - m.s < 48 + i * 36 || Math.hypot(m.x - D.daheim[0], m.y - D.daheim[1]) < D.daheim[2] + 30); },
});
Object.assign(GERAETTU, {
  platte44: (S, r) => { const W = S.wg; if (r[0] === 'halt') { W.halt = 1; W.an = 0; return; } W.halt = 0; W.an = r[0] === 'an' ? 1 : 0; W.mt = S.D.weg44.platte[W.an ? 0 : 1]; regie(S, W.an ? 'platte' : 'platteaus'); },
  zurueck44: S => { const W = S.wg, D = S.D.weg44; if (W.ph) return; W.ph = 1; W.n = .1; W.letzt = ''; W.wdh = W.wdh_ = 0; W.zug = []; S.rufe = S.rufe.filter(q => q.wer !== D.wer); D.leute.filter(o => !o.wenn || o.wenn.split(' & ').every(c => wahrheit(S, c))).forEach((o, i) => { const s = -8 - i * 33, k = [D.warten[0] + (i % 4 - 1.5) * 20, D.warten[1] - (i >> 2) * 15]; neuerMensch(S, { wg44: 1, seite: 'd', leise: 1, nr: S.leute.length, s, x: k[0], y: k[1], a: 1.57, licht: .3, letzt: 0, ...o }); }); W.am = wegLeute(S).length; },
  suchen44: S => { S.wg.such = Math.min(2, S.wg.such + 1); S.wg.n = Math.max(S.wg.n, .4); S.lt = Math.min(S.lt, 1.2); },
  wegzaehlt: S => { const l = wegLeute(S).filter(geht44), n = l.length; S.wg.da = n; S.w[n === S.wg.am ? 'alle_' : n ? 'manche_' : 'keiner_'] = 1; for (const m of l) S.w['da_' + m.id] = 1; if (wegLeute(S).some(m => m.bleibt)) S.w.fiel_ = 1; },
});

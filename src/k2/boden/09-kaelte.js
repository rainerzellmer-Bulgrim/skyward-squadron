/* ===== ZU FUSS: Kälte (Cholm, Stalingrad) =====
   kalt { ab, aus, innen, ofen, holz, gabe, brot, mehr, voll }: Wer draußen ist, wird kalt. ab Sekunden dauert es von warm bis starr, wenn man geht. Wer still steht, friert schneller, wer im Schnee liegt, doppelt so schnell. In innen [[x0, y0, x1, y1], …] (Keller, Mauern im Windschatten) geht es halb so schnell. Klamme Hände arbeiten langsam, kalte Füße gehen langsam. Ist die Wärme bei null, kommt der Ausgang aus.
     ofen [{ id, x, y, r, an, wenn }]: Ein Feuer, das an Sekunden brennt und jeden im Umkreis r wärmt. Mit Holz auf dem Arm kann man nachlegen (HEIZEN, mehr Sekunden dazu, höchstens voll).
     holz [{ id, x, y, r, n, dauer, takt, laut, knopf, wenn }]: Hier gibt es n-mal einen Arm voll. Wer Holz trägt, geht langsam. Wer sich hinlegt oder wirft, lässt es fallen, und es bleibt liegen.
     gabe [{ id, x, y, r, max, knopf, wenn }]: Hier kann man eine Portion von dem abgeben, was man bei sich hat (brot).
     Bedingungen: warm .5 (so warm oder wärmer) · kalt .3 (kälter) · brennt_ id · aus_ id · holz (trägt Holz) · brot n (hat noch so viele) · brotunter n · gegeben id n · geheizt id n · geholt id n · licht_ (eine Leuchtkugel brennt).
     Anweisungen: waerme .2 · heiz id Sekunden · brot n (so viele hat er jetzt) · brotab n · mantel .7 (friert ab jetzt so viel langsamer) · holzab.
     Gemeldet (rufe, und als Bedingung war …): klamm, starr, wiederwarm, ofen_<id> (das Feuer ist aus), heizt_<id>, holz_<id>, gabe_<id>.
   schlitten { x, y, a, voll, leer }: Ein Bootsschlitten, den man am Seil hinter sich herzieht (E.egon). Beladen geht es langsam, und die Kufe kratzt. Anweisung: beladen n Wort · schlitten x y. Bedingungen: schlittennah x y r · zieht_ · beladen n. */
Object.assign(WAFFE, {
  ppsch: { n: 'PPSch-41', mag: 71, takt: .075, stoss: 5, salve: [4, 8], pause: 1.2, ziel: .45, laden: 3.2, streu: .13, weite: 420, laut: 660, w: 1, ton: 'lewis', lang: 1 }, // 71 Schuss in der Trommel, 900 in der Minute
  mosin: { n: 'Mosin-Nagant', mag: 5, takt: 1.5, laden: 2.4, ziel: .8, streu: .12, fstreu: .12, ruhig: 1, weite: 720, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  tt33: { n: 'Tokarew', mag: 8, takt: .45, ziel: .6, laden: 1.6, streu: .16, weite: 340, laut: 540, w: 1, ton: 'pistole' },
});
const istKalt = S => S.ka ? 1 - S.ka.w : 0, OFEN_K = .46;
function kaltNeu(S) {
  const D = S.D; if (D.kalt) { const o = {}; S.ka = { w: 1, f: 1, min: 1, o, n: {}, g: {}, h: {}, am: [], brot: D.kalt.brot || 0 }; for (const q of D.kalt.ofen || []) { o[q.id] = q.an || 0; S.lichter.push({ art: 'lampe', ofen: q.id, x: q.x, y: q.y, z: S.karte.z(q.x, q.y) + 14, k: 0, k0: OFEN_K, r: q.licht || 150, fl: 1, t: 0, aus: q.an ? 0 : 1 }); } }
  if (D.schlitten) S.sl = { x: D.schlitten.x, y: D.schlitten.y, a: D.schlitten.a || 0, an: 0, last: 0, was: '', v: 0, l: 0 };
}
const imKeller = (S, m) => (S.D.kalt?.innen || []).some(([a, b, c, d]) => m.x > a && m.x < c && m.y > b && m.y < d);
function kaltTick(S, dt) {
  if (S.sl) schlittenTick(S, dt); const k = S.ka, h = S.held, D = S.D.kalt; if (!k || h.tot) return;
  for (const q of D.ofen || []) if (k.o[q.id] > 0 && !q.immer) { k.o[q.id] = Math.max(0, k.o[q.id] - dt); const l = S.lichter.find(l => l.ofen === q.id), u = k.o[q.id]; if (l) { l.k0 = OFEN_K * Math.min(1, .35 + u / 60); l.aus = u ? 0 : 1; } if (!u) { regie(S, 'ofen_' + q.id); fx(S, 'kaltofen', q.x, q.y); } }
  const b = (D.ofen || []).find(q => k.o[q.id] > 0 && Math.hypot(q.x - h.x, q.y - h.y) < q.r); k.bei = b?.id || ''; k.innen = imKeller(S, h) ? 1 : 0; const vor = k.w;
  if (b) k.w = Math.min(1, k.w + dt / (D.auf || 10)); else k.w = Math.max(0, k.w - dt / D.ab * k.f * (k.innen ? .45 : 1) * (h.liegt ? 2 : h.v < 6 && !S.tut ? 1.35 : 1));
  k.min = Math.min(k.min, k.w); if (k.w < .5 && vor >= .5 && !k.k) { k.k = 1; regie(S, 'klamm'); } if (k.w < .24 && vor >= .24 && k.k < 2) { k.k = 2; regie(S, 'starr'); } if (k.k && k.w > .92) { k.k = 0; regie(S, 'wiederwarm'); }
  if (k.w <= 0) { S.aus = D.aus; S.tut = ''; }
}
/* Was die Kälte mit Händen und Füßen macht */
const klammeHand = S => S.ka ? .42 + .58 * Math.min(1, S.ka.w * 1.7) : 1, kalterFuss = S => S.ka ? .62 + .38 * Math.min(1, S.ka.w * 2.2) : 1;
/* Holz nehmen, nachlegen, Brot geben: Arbeit, die sich aus der Lage ergibt */
function kaltArbeit(S) {
  const k = S.ka, D = S.D.kalt, h = S.held; if (!k) return null; const t = h.traegt?.holz;
  if (t) { const q = (D.ofen || []).find(q => !q.immer && Math.hypot(q.x - h.x, q.y - h.y) < (q.nah || 46) && offen_(S, q)); if (q) return { id: 'of_' + q.id, x: q.x, y: q.y, dauer: 1.6, takt: .5, laut: 0, knopf: 'HEIZEN', b: 'feuer', nach(S) { k.o[q.id] = Math.min(D.voll || 260, k.o[q.id] + (D.mehr || 130)); k.h[q.id] = (k.h[q.id] || 0) + 1; h.traegt = null; const l = S.lichter.find(l => l.ofen === q.id); if (l) { l.aus = 0; l.k0 = OFEN_K; } fx(S, 'heizt', q.x, q.y); regie(S, 'heizt_' + q.id); } }; }
  if (!h.traegt) { const i = k.am.findIndex(q => Math.hypot(q.x - h.x, q.y - h.y) < 30); if (i >= 0) { const q = k.am[i]; return { id: 'am_', x: q.x, y: q.y, dauer: .5, takt: .4, laut: 0, knopf: 'HOLZ NEHMEN', b: 'heben', nach() { k.am.splice(i, 1); h.traegt = { holz: 1 }; h.liegt = 0; fx(S, 'holz', q.x, q.y); } }; }
    const q = (D.holz || []).find(q => (k.n[q.id] || 0) < (q.n || 1) && Math.hypot(q.x - h.x, q.y - h.y) < (q.r || 36) && offen_(S, q)); if (q) return { id: 'ho_' + q.id, x: q.x, y: q.y, dauer: q.dauer || 3, takt: q.takt || 1, laut: q.laut || 0, knopf: q.knopf || 'HOLZ', b: q.b || 'heben', nach() { k.n[q.id] = (k.n[q.id] || 0) + 1; h.traegt = { holz: 1 }; h.liegt = 0; if (q.merk) S.w[q.merk] = 1; fx(S, 'holz', q.x, q.y); regie(S, 'holz_' + q.id); } }; }
  if (k.brot > 0) { const q = (D.gabe || []).find(q => (k.g[q.id] || 0) < (q.max || 1) && Math.hypot(q.x - h.x, q.y - h.y) < (q.r || 38) && offen_(S, q)); if (q) return { id: 'ga_' + q.id, x: q.x, y: q.y, dauer: 1.2, takt: .9, laut: 0, knopf: q.knopf || 'BROT GEBEN', b: 'brot', nach() { k.brot--; k.g[q.id] = (k.g[q.id] || 0) + 1; if (q.merk) S.w[q.merk] = 1; fx(S, 'fund', q.x, q.y); regie(S, 'gabe_' + q.id); } }; }
  return null;
}
function holzAb(S) { const h = S.held; if (!h.traegt?.holz) return; S.ka.am.push({ x: klemm(h.x + Math.cos(h.a) * 14, 14, S.karte.w - 14), y: klemm(h.y + Math.sin(h.a) * 14, 14, S.karte.h - 14) }); if (S.karte.fest(S.ka.am.at(-1).x, S.ka.am.at(-1).y)) Object.assign(S.ka.am.at(-1), { x: h.x, y: h.y }); fx(S, 'holz', h.x, h.y); h.traegt = null; laerm(S, h.x, h.y, 90, h, 'stein_'); }
/* Der Bootsschlitten: ein Seil, vierundvierzig Punkte lang, und eine Kufe, die kratzt */
const SEIL_ = 44;
function schlittenRuf(S) { const s = S.sl, h = S.held; if (s.an) { s.an = 0; fx(S, 'kleid', s.x, s.y); return; } if (Math.hypot(s.x - h.x, s.y - h.y) < 66 && !h.traegt) { s.an = 1; h.zielt = 0; fx(S, 'kleid', s.x, s.y); regie(S, 'zieht'); } }
function schlittenTick(S, dt) {
  const s = S.sl, h = S.held; s.v *= Math.max(0, 1 - dt * 5); if (!s.an) return; if (h.zielt) { s.an = 0; return; } const d = Math.hypot(h.x - s.x, h.y - s.y); if (d <= SEIL_) return;
  const u = (d - SEIL_) / d, X = s.x + (h.x - s.x) * u, Y = s.y + (h.y - s.y) * u; s.v = Math.hypot(X - s.x, Y - s.y) / Math.max(dt, .001); s.l += Math.hypot(X - s.x, Y - s.y); s.x = X; s.y = Y; drehe(s, Math.atan2(h.y - s.y, h.x - s.x), dt, 6);
  if (s.l > 46) { s.l = 0; fx(S, 'kufe', s.x, s.y, { n: s.last }); laerm(S, s.x, s.y, s.last ? h.liegt ? 78 : 118 : 56, h, 'kufe'); }
}
Object.assign(GERAETWENN, {
  licht_: S => !!leuchtet(S), warm: (S, r) => S.ka.w >= +r[0], kalt: (S, r) => S.ka.w < +r[0], brennt_: (S, r) => S.ka.o[r[0]] > 0, aus_: (S, r) => !(S.ka.o[r[0]] > 0), holz: S => !!S.held.traegt?.holz, brot: (S, r) => S.ka.brot >= +r[0], brotunter: (S, r) => S.ka.brot < +r[0], gegeben: (S, r) => (S.ka.g[r[0]] || 0) >= +(r[1] || 1), geheizt: (S, r) => (S.ka.h[r[0]] || 0) >= +(r[1] || 1), geholt: (S, r) => (S.ka.n[r[0]] || 0) >= +(r[1] || 1),
  schlittennah: (S, r) => Math.hypot(S.sl.x - r[0], S.sl.y - r[1]) < +r[2], zieht_: S => !!S.sl.an, beladen: (S, r) => S.sl.last >= +r[0],
});
Object.assign(GERAETTU, {
  waerme: (S, r) => { S.ka.w = klemm(S.ka.w + +r[0], .02, 1); }, heiz: (S, r) => { S.ka.o[r[0]] = +r[1]; const l = S.lichter.find(l => l.ofen === r[0]); if (l) l.aus = +r[1] ? 0 : 1; }, brot: (S, r) => { S.ka.brot = +r[0]; }, brotab: (S, r) => { S.ka.brot = Math.max(0, S.ka.brot - r[0]); }, mantel: (S, r) => { S.ka.f = +r[0]; }, holzab: S => { if (S.held.traegt?.holz) S.held.traegt = null; },
  beladen: (S, r) => { S.sl.last = +r[0]; S.sl.was = r.slice(1).join(' '); }, schlitten: (S, r) => { S.sl.x = +r[0]; S.sl.y = +r[1]; },
});

/* ===== ZU FUSS: Gerät (Eben-Emael, Coventry, Straße nach Süden, Kreta) =====
   ladung { reich, lunte, kisten [{ id, x, y, r, art, n, wenn }], ziele [{ id, x, y, r, art, n (Teile), name, klopf: Text, wenn, loch [x0, y0, x1, y1, Höhe], blech }] }:
     Eine Ladung nehmen (Kiste), hintragen, ansetzen, Zünder abreißen, in Deckung gehen. Die große Hohlladung (50 kg) kommt in zwei Hälften, art 'gross', die kleine (12,5 kg) am Stück, art 'klein'.
     Wer trägt, geht langsam und schießt nicht; wer zielt oder sich hinlegt, legt sie ab. Nach lunte Sekunden wirkt sie in reich Punkten Umkreis auf jeden, der nicht hinter etwas liegt.
     Am Ziel mit klopf kann man vorher klopfen: Der Text sagt, wie es klingt (Merker klopf_<id>). Danach steht das Ziel in getan, die Kuppel mit blech fliegt einfach davon.
     Anweisungen: helfer <Ziel> (ein anderer bringt die nächste Hälfte) · Bedingungen: angesetzt <Ziel> n · zuendet · hatladung.
   sand { eimer [[x, y], …], brenn (Sekunden bis das Haus Feuer fängt) }: Brandbomben auf der Straße. Anweisung stab x y Haus: Eine fällt und brennt; wer Sand trägt, löscht sie. Bedingungen: geloescht n · verbrannt n.
   ruf { knopf, worte [..], r, arg, fremd [Trupp, …] }: laut rufen (E.ruf). Wer in r Punkten steht, wirft sich hin (S.duckt bis …). Jeder Ruf macht misstrauisch, wenn einer aus fremd ihn hört: S.arg 0 bis 1, bei 1 folgt fang. Bedingung: arg n · gerufen n.
   Wände, die sich neigen (Anweisung faellt aus 07-reihe.js), gehen auch ohne Kinderreihe.
   WAFFE mit stoss: Ein Druck gibt so viele Schuss nacheinander. */
Object.assign(WAFFE, {
  mp38: { n: 'Maschinenpistole 38', mag: 32, takt: .11, stoss: 4, laden: 2, streu: [.3, .055], ruhig: .55, weite: 470, laut: 640, w: 1, ton: 'pistole' }, // 32 Schuss im Stangenmagazin
  k98: { n: 'Karabiner 98k', mag: 5, takt: 1.1, laden: 2.1, ziel: .8, streu: [.26, .02], fstreu: .12, ruhig: 1, weite: 720, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  p38: { n: 'Pistole', mag: 8, takt: .3, laden: 1.5, streu: [.3, .03], ruhig: .9, weite: 480, laut: 560, w: 2, ton: 'pistole' },
  fn30: { n: 'FN-Maschinengewehr', takt: .1, salve: [5, 8], pause: 1.5, mag: 20, laden: 3.4, ziel: .6, streu: .1, weite: 760, laut: 800, w: 2, ton: 'lewis', lang: 1 }, // 20 Schuss im Kasten
});
function geraetNeu(S) { const D = S.D; if (D.ladung) S.gt = { am: [], teile: {}, zu: null, n: {} }; if (D.sand) S.eb = { l: [], gut: 0, weg: 0 }; if (D.ruf) { S.arg = 0; S.rufe_ = 0; } }
const ladZiel = (S, id) => S.D.ladung.ziele.find(z => z.id === id), offen_ = (S, q) => !q.wenn || q.wenn.split(' & ').every(c => wahrheit(S, c)), bei_ = (S, q, r = 40) => Math.hypot(q.x - S.held.x, q.y - S.held.y) < (q.r || r);
function geraetArbeit(S) {
  const h = S.held; if (h.zielt) return;
  if (S.gt) { const G = S.gt, L = S.D.ladung, t = h.traegt; if (G.zu) return;
    if (t?.lad) { const z = L.ziele.find(z => S.getan[z.id] === undefined && z.art === t.lad && (G.teile[z.id] || 0) < z.n && bei_(S, z) && offen_(S, z)); return z && { id: 'an_' + z.id, x: z.x, y: z.y, dauer: 1.5, takt: .5, laut: 60, knopf: 'ANSETZEN', b: 'heben', nach(S) { G.teile[z.id] = (G.teile[z.id] || 0) + 1; S.held.traegt = null; fx(S, 'eisen', z.x, z.y); regie(S, 'setztan'); } }; }
    const voll = L.ziele.find(z => S.getan[z.id] === undefined && (G.teile[z.id] || 0) >= z.n && bei_(S, z)); if (voll) return { id: 'zu_' + voll.id, x: voll.x, y: voll.y, dauer: .8, takt: .3, laut: 0, knopf: 'ZÜNDER ZIEHEN', b: 'messer', nach(S) { zuende(S, voll); } };
    const kl = L.ziele.find(z => z.klopf && !S.w['klopf_' + z.id] && S.getan[z.id] === undefined && !G.teile[z.id] && bei_(S, z) && offen_(S, z)); if (kl) return { id: 'kl_' + kl.id, x: kl.x, y: kl.y, dauer: .7, takt: .22, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', nach(S) { S.w['klopf_' + kl.id] = 1; fx(S, kl.blech ? 'blech' : 'eisen', kl.x, kl.y); S.tipps.push(kl.klopf); regie(S, 'klopft'); } };
    const am = G.am.findIndex(q => bei_(S, q, 34)); if (am >= 0) { const q = G.am[am]; return { id: 'am', x: q.x, y: q.y, dauer: .5, takt: .3, laut: 20, knopf: 'AUFHEBEN', b: 'heben', nach(S) { G.am.splice(am, 1); S.held.traegt = { lad: q.art, schwer: q.art === 'gross' ? 1 : 0 }; } }; }
    const k = L.kisten.find(q => (G.n[q.id] || 0) < q.n && bei_(S, q) && offen_(S, q)); if (k) return { id: 'ki_' + k.id, x: k.x, y: k.y, dauer: .8, takt: .3, laut: 30, knopf: 'LADUNG', b: 'heben', nach(S) { G.n[k.id] = (G.n[k.id] || 0) + 1; S.held.traegt = { lad: k.art, schwer: k.art === 'gross' ? 1 : 0 }; regie(S, 'nimmt'); } }; }
  if (S.eb) { const D = S.D.sand; if (h.traegt?.sand) { const b = S.eb.l.find(b => !b.aus && Math.hypot(b.x - h.x, b.y - h.y) < 40); return b && { id: 'sand' + b.i, x: b.x, y: b.y, dauer: .75, takt: .25, laut: 0, knopf: 'SAND DRAUF', b: 'heben', nach(S) { b.aus = S.t; S.eb.gut++; if (--S.held.traegt.sand <= 0) S.held.traegt = null; fx(S, 'loescht', b.x, b.y); regie(S, 'geloescht'); } }; }
    const e = !h.traegt && D.eimer.findIndex(([x, y]) => Math.hypot(x - h.x, y - h.y) < 40); if (e !== false && e >= 0) return { id: 'eimer' + e, x: D.eimer[e][0], y: D.eimer[e][1], dauer: .5, takt: .25, laut: 0, knopf: 'SANDEIMER', b: 'heben', nach(S) { S.held.traegt = { sand: D.voll || 2 }; } }; }
}
/* Er legt die Last ab, statt sie zu verlieren */
function lastAb(S) { const h = S.held, t = h.traegt; if (!(h.zielt || h.liegt)) return; if (t.lad) S.gt.am.push({ x: h.x + Math.cos(h.a) * 12, y: h.y + Math.sin(h.a) * 12, art: t.lad }); fx(S, 'eisen', h.x, h.y); h.traegt = null; }
function zuende(S, z) { S.gt.zu = { id: z.id, t: S.D.ladung.lunte, n: 99 }; fx(S, 'lunte40', z.x, z.y); regie(S, 'zuendet'); }
function geraetTick(S, E, dt) {
  const G = S.gt, h = S.held; if (h.stoss > 0 && h.takt <= 0) { if (h.mag > 0 && h.zielt !== undefined) { const W = WAFFE[h.waffe], q = zielpunkt(S, h, h.a); h.stoss--; h.mag--; h.takt = W.takt; feuer(S, h, h.waffe, winkel(q.a + zuf2(S) * h.streu * 1.25), q.x, q.y, q.z); if (!h.mag) { h.stoss = 0; if (h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } } else h.stoss = 0; }
  if (G?.zu) { const Z = G.zu; Z.t -= dt; const n = Math.ceil(Z.t); if (n < Z.n) { Z.n = n; fx(S, 'zuender', h.x, h.y, { n }); } if (Z.t <= 0) { G.zu = null; sprengt(S, ladZiel(S, Z.id)); } }
  if (S.eb) for (const b of S.eb.l) { if (b.aus) continue; b.t += dt; const l = S.lichter.find(q => q.stab === b.i); if (l) l.k0 = Math.min(.95, b.t * 1.2); if (b.t > S.D.sand.brenn) { b.aus = S.t; b.durch = 1; S.eb.weg++; if (l) l.weg = 1; if (b.haus >= 0) brennt(S, b.haus); regie(S, 'verbrannt'); } }
  if (S.eb) for (const l of S.lichter) if (l.stab !== undefined && S.eb.l[l.stab].aus) l.weg = 1;
  if (S.D.ruf) { S.duckt = Math.max(0, (S.duckt || 0) - dt); S.arg = Math.max(0, S.arg - dt * .011); if (E.ruf && S.t - (S.rufZ ?? -9) > 1.6) ruft(S); }
  if (S.neigt?.length && !S.lied) neigtTick(S, dt);
}
function sprengt(S, z) {
  const R = z.reich || S.D.ladung.reich, zz = S.karte.z(z.x, z.y) + 14, h = S.held; S.getan[z.id] = S.t; S.gt.teile[z.id] = 0; S.taub = 3; blitz(S, z.x, z.y, zz + 40, 1.7, 700, .5); fx(S, 'knall', z.x, z.y, { gross: 1 }); fx(S, 'stuerz', z.x, z.y, { b: 60, h: 60 });
  if (z.loch) hebe(S, z.loch.length > 5 ? z.loch : [...z.loch, z.blech ? 0 : 1, STOFF.schutt], 1);
  for (const m of S.leute) { if (!da(m) || m.fried) continue; const d = Math.hypot(m.x - z.x, m.y - z.y); if (d > R) continue; if (m.kam) { m.druck = 1; continue; } const frei = S.karte.frei(z.x + (m.x - z.x) / d * 26, z.y + (m.y - z.y) / d * 26, zz + 6, m.x, m.y, boden(S, m) + m.hoch * .6, 6); if (d > R * .3 && !frei) { m.druck = 1; continue; } const s = d < R * .5 ? 3 : m.lage === 'liegt' ? 1 : 2; if (m === h) { h.schon = 0; treffer(S, h, s, { a: Math.atan2(m.y - z.y, m.x - z.x), x: z.x, y: z.y }); regie(S, 'zunah'); } else treffer(S, m, s + 2, { a: Math.atan2(m.y - z.y, m.x - z.x), x: z.x, y: z.y }); }
  regie(S, 'gesprengt');
}
function stab(S, x, y, haus) { const i = S.eb.l.length; S.eb.l.push({ i, x, y, haus, t: 0, aus: 0 }); S.lichter.push({ art: 'lampe', stab: i, x, y, z: 26, k: 0, k0: .05, r: 210, fl: 1, t: 0 }); fx(S, 'stab', x, y); }
function ruft(S) {
  const R = S.D.ruf, h = S.held; S.rufZ = S.t; S.rufe_++; S.duckt = 6; const w = R.worte[S.rufe_ % R.worte.length]; S.rufe.push({ wer: 'held', t: w, zeit: S.t, d: 1.6, wichtig: 1 }); fx(S, 'ruf', h.x, h.y); laerm(S, h.x, h.y, R.r * .6, h, 'schritt');
  const o = S.leute.filter(m => R.fremd.includes(m.trupp) && da(m) && abst(m, h) < R.r); if (o.length) { S.arg = Math.min(1, S.arg + R.arg * (1 + (o.length - 1) * .2)); S.argWer = o[0].id; regie(S, 'argwohn'); if (S.arg >= 1) S.aus = S.D.fang || 'gefasst'; } regie(S, 'ruft');
}
function neigtTick(S, dt) { const h = S.held; for (const q of S.neigt) { q.t -= dt; if (q.t > 0) { if ((q.k = (q.k || 0) - dt) <= 0) { q.k = .35; fx(S, 'riesel', misch(q.r[0], q.r[2], zuf(S)), misch(q.r[1], q.r[3], zuf(S))); } continue; } const [a, b, c, d] = q.r, drin = m => m.x > a - 6 && m.x < c + 6 && m.y > b - 6 && m.y < d + 6, wen = S.leute.filter(m => !m.fort && !m.tot && drin(m)); hebe(S, [a, b, c, d, q.h, 1, STOFF.schutt], 1); fx(S, 'stuerz', (a + c) / 2, (b + d) / 2, { b: c - a, h: d - b }); for (const m of wen) { heraus_(S, m); if (m === h) treffer(S, h, 1, { a: 0, x: m.x, y: m.y }); } } S.neigt = S.neigt.filter(q => q.t > 0); }
/* Bedingungen und Anweisungen, die zu diesem Gerät gehören (03-regie.js fragt hier nach) */
const GERAETWENN = {
  /* phase id 30 0 15: Seit dem Ereignis id läuft ein Takt von 30 Sekunden, und gerade ist er zwischen 0 und 15 */
  phase: (S, r) => S.war[r[0]] !== undefined && ((S.t - S.war[r[0]]) % +r[1]) >= +r[2] && ((S.t - S.war[r[0]]) % +r[1]) < +r[3],
  angesetzt: (S, r) => (S.gt.teile[r[0]] || 0) >= +r[1], zuendet: S => !!S.gt.zu, hatladung: S => !!S.held.traegt?.lad, geloescht: (S, r) => S.eb.gut >= +r[0], verbrannt: (S, r) => S.eb.weg >= +r[0], staebe: (S, r) => S.eb.l.filter(b => !b.aus).length >= +r[0], arg: (S, r) => S.arg >= +r[0], gerufen: (S, r) => S.rufe_ >= +r[0], hatsand: S => !!S.held.traegt?.sand,
};
const GERAETTU = {
  helfer: (S, r) => { const z = ladZiel(S, r[0]); S.gt.teile[z.id] = Math.min(z.n, (S.gt.teile[z.id] || 0) + 1); fx(S, 'eisen', z.x, z.y); }, stab: (S, r) => stab(S, +r[0], +r[1], r[2] === undefined ? -1 : +r[2]), arg: (S, r) => { S.arg = klemm(S.arg + +r[0], 0, .97); }, lastab: S => { S.held.traegt = null; }, heil: (S, r) => { S.heil = (S.heil || 0) + (+r[0] || 1); }, waffe: (S, r) => { const h = S.held; h.waffe = r[0]; h.mag = WAFFE[r[0]].mag; h.vorrat = +r[1] || 0; h.laedt = 0; },
};

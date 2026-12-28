/* ===== ZU FUSS: Gerät (Eben-Emael, Coventry, Straße nach Süden, Kreta) =====
   ladung { reich, lunte, kisten [{ id, x, y, r, art, n, wenn }], ziele [{ id, x, y, r, art, n (Teile), name, klopf: Text, wenn, loch [x0, y0, x1, y1, Höhe], blech }] }:
     Eine Ladung nehmen (Kiste), hintragen, ansetzen, Zünder abreißen, in Deckung gehen. Die große Hohlladung (50 kg) kommt in zwei Hälften, art 'gross', die kleine (12,5 kg) am Stück, art 'klein'.
     Wer trägt, geht langsam und schießt nicht; wer zielt oder sich hinlegt, legt sie ab. Nach lunte Sekunden wirkt sie in reich Punkten Umkreis auf jeden, der nicht hinter etwas liegt.
     Am Ziel mit klopf kann man vorher klopfen: Der Text sagt, wie es klingt (Merker klopf_<id>). Danach steht das Ziel in getan, die Kuppel mit blech fliegt einfach davon.
     Anweisungen: helfer <Ziel> (ein anderer bringt die nächste Hälfte) · Bedingungen: angesetzt <Ziel> n · zuendet · hatladung.
   sand { eimer [[x, y], …], brenn (Sekunden bis das Haus Feuer fängt) }: Brandbomben auf der Straße. Anweisung stab x y Haus: Eine fällt und brennt; wer Sand trägt, löscht sie. Bedingungen: geloescht n · verbrannt n.
   ruf { knopf, worte [..], r, arg, fremd [Trupp, …] }: laut rufen (E.ruf). Wer in r Punkten steht, wirft sich hin (S.duckt bis …). Jeder Ruf macht misstrauisch, wenn einer aus fremd ihn hört: S.arg 0 bis 1, bei 1 folgt fang. Bedingung: arg n · gerufen n.
   Wände, die sich neigen (Anweisung faellt aus 07-reihe.js), gehen auch ohne Kinderreihe.
   Leute auf der Straße (trupps mit volk: 1): Sie gehen ihren Weg und werfen sich hin, wenn jemand ruft. Bedingungen: gewarnt n (so viele liegen rechtzeitig) · liegen n (so viele sind getroffen) · ueberflogen n · kommtan (gerade kommt ein Flugzeug).
   Ziegenherde (trupps mit ziege: 1): siehe unten bei ziegeTick. Bedingungen: herde n (so viele nah bei Hannes) · imrudel. Anweisungen: herde folgt|frisst · scheu n (n Sekunden lang erschrocken).
   Weitere Wörter — wann: phase id 30 0 15 (Seit dem Ereignis id läuft ein Takt von 30 Sekunden, gerade ist er zwischen 0 und 15) · staebe n (so viele Brandbomben brennen) · hatsand; tu: arg .2 (Misstrauen dazu oder weg) · lastab (legt ab, was er trägt) · heil n · fundgranaten n.
   WAFFE mit stoss: Ein Druck gibt so viele Schuss nacheinander. */
Object.assign(WAFFE, {
  mp38: { n: 'Maschinenpistole 38', mag: 32, takt: .11, stoss: 4, laden: 2, streu: [.3, .055], ruhig: .55, weite: 470, laut: 640, w: 1, ton: 'pistole' }, // 32 Schuss im Stangenmagazin
  bren: { n: 'Bren-MG', takt: .12, salve: [4, 7], pause: 1.3, mag: 30, laden: 3, ziel: .5, streu: .08, weite: 740, laut: 780, w: 2, ton: 'lewis', lang: 1 }, flinte: { n: 'Vogelflinte', takt: 2.6, ziel: .9, streu: .16, weite: 240, laut: 620, w: 1, ton: 'gewehr', lang: 1 },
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
function lastAb(S) { const h = S.held, t = h.traegt; if (!(h.zielt || h.liegt)) return; if (t.holz) return holzAb(S); if (t.lad) S.gt.am.push({ x: h.x + Math.cos(h.a) * 12, y: h.y + Math.sin(h.a) * 12, art: t.lad }); fx(S, 'eisen', h.x, h.y); h.traegt = null; }
function zuende(S, z) { S.gt.zu = { id: z.id, t: S.D.ladung.lunte, n: 99 }; fx(S, 'lunte40', z.x, z.y); regie(S, 'zuendet'); }
function geraetTick(S, E, dt) {
  const G = S.gt, h = S.held; if (h.stoss > 0 && h.takt <= 0) { if (h.mag > 0 && h.zielt !== undefined) { const W = WAFFE[h.waffe], q = zielpunkt(S, h, h.a); h.stoss--; h.mag--; h.takt = W.takt; feuer(S, h, h.waffe, winkel(q.a + zuf2(S) * h.streu * 1.25), q.x, q.y, q.z); if (!h.mag) { h.stoss = 0; if (h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } } else h.stoss = 0; }
  if (G?.zu) { const Z = G.zu; Z.t -= dt; const n = Math.ceil(Z.t); if (n < Z.n) { Z.n = n; fx(S, 'zuender', h.x, h.y, { n }); } if (Z.t <= 0) { G.zu = null; sprengt(S, ladZiel(S, Z.id)); } }
  if (S.eb) for (const b of S.eb.l) { if (b.aus) continue; b.t += dt; const l = S.lichter.find(q => q.stab === b.i); if (l) l.k0 = Math.min(.95, b.t * 1.2); if (b.t > S.D.sand.brenn) { b.aus = S.t; b.durch = 1; S.eb.weg++; if (l) l.weg = 1; if (b.haus >= 0) brennt(S, b.haus); regie(S, 'verbrannt'); } }
  if (S.eb) for (const l of S.lichter) if (l.stab !== undefined && S.eb.l[l.stab].aus) l.weg = 1;
  if (S.D.ruf) { S.duckt = Math.max(0, (S.duckt || 0) - dt); S.arg = Math.max(0, S.arg - dt * .011); if (E.ruf && (!S.D.ruf.wenn || S.D.ruf.wenn.split(' & ').every(q => wahrheit(S, q))) && S.t - (S.rufZ ?? -9) > 1.6) ruft(S); }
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
  const R = S.D.ruf, h = S.held; S.rufZ = S.t; S.rufe_++; S.duckt = 6; for (const m of S.leute) if (m.volk && da(m) && abst(m, h) < R.r) { if (!(m.unten > S.t) && S.fl?.an && S.fl.l < 100) S.gewarnt_ = (S.gewarnt_ || 0) + 1; lagUnten(S, m, 6.4 + zuf(S)); } const W_ = R.statt && S.w[R.statt[0]] ? R.statt.slice(1) : R.worte, w = W_[S.rufe_ % W_.length]; S.rufe.push({ wer: 'held', t: w, zeit: S.t, d: 1.6, wichtig: 1 }); fx(S, 'ruf', h.x, h.y); if (R.pfiff) S.pfiff_ = S.t; else laerm(S, h.x, h.y, R.r * .6, h, 'schritt');
  const o = S.leute.filter(m => R.fremd.includes(m.trupp) && da(m) && abst(m, h) < R.r); if (o.length) { S.arg = Math.min(1, S.arg + R.arg * (1 + (o.length - 1) * .2)); S.argWer = o[0].id; regie(S, 'argwohn'); if (S.arg >= 1) S.aus = S.D.fang || 'gefasst'; } regie(S, 'ruft');
}
function neigtTick(S, dt) { const h = S.held; for (const q of S.neigt) { q.t -= dt; if (q.t > 0) { if ((q.k = (q.k || 0) - dt) <= 0) { q.k = .35; fx(S, 'riesel', misch(q.r[0], q.r[2], zuf(S)), misch(q.r[1], q.r[3], zuf(S))); } continue; } const [a, b, c, d] = q.r, drin = m => m.x > a - 6 && m.x < c + 6 && m.y > b - 6 && m.y < d + 6, wen = S.leute.filter(m => !m.fort && !m.tot && drin(m)); hebe(S, [a, b, c, d, q.h, 1, STOFF.schutt], 1); fx(S, 'stuerz', (a + c) / 2, (b + d) / 2, { b: c - a, h: d - b }); for (const m of wen) { heraus_(S, m); if (m === h) treffer(S, h, 1, { a: 0, x: m.x, y: m.y }); } } S.neigt = S.neigt.filter(q => q.t > 0); }
/* Leute auf der Landstraße: trupps mit volk: 1, dazu strasse { graben: [x, …] } und ruf. Sie gehen mit v0 nach oben. Wer den Ruf hört, läuft in den nächsten Graben und legt sich hin; wer stehen bleibt, wenn die Garbe kommt, bleibt liegen. Gezeigt wird nur, dass er nicht mehr aufsteht. Kinder trifft es nie. */
const lagUnten = (S, m, d) => { m.unten = Math.max(m.unten || 0, S.t + d); m.gx ??= S.D.strasse.graben.reduce((b, x) => Math.abs(x - m.x) < Math.abs(b - m.x) ? x : b); };
function volkTick(S, m, dt) {
  const F = S.fl; m.licht = .8; m.sicht = 1; if (m.getr) { m.v = 0; m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 7); return; }
  if (F?.an && F.n !== m.sahn && F.l > -330) { m.sahn = F.n; if (F.n > 1 && zuf(S) < .3 || m.klein) lagUnten(S, m, 5); } /* beim zweiten Mal wissen es manche von selbst */
  if (m.unten > S.t) { const d = m.gx - m.x; if (Math.abs(d) > 7 && Math.abs(d) < 150) { drehe(m, d > 0 ? 0 : Math.PI, dt, 9); bewege(S, m, Math.sign(d) * 118, 0, dt); m.lage = 'steht'; m.hoch += (18 - m.hoch) * Math.min(1, dt * 8); } else { m.v = 0; m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 9); } return; }
  if (m.gx !== undefined) { const d = m.x0 - m.x; if (Math.abs(d) > 8 && (m.zur = (m.zur || 0) + dt) < 5) { m.lage = 'steht'; m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); drehe(m, d > 0 ? -.4 : Math.PI + .4, dt, 6); bewege(S, m, Math.sign(d) * 44, -16, dt); return; } delete m.gx; m.zur = 0; }
  m.lage = 'steht'; m.hoch += (24 - m.hoch) * Math.min(1, dt * 6); m.x0 ??= m.x; const halt = S.leute.some(q => q !== m && !q.fort && q.y < m.y && m.y - q.y < 24 && Math.abs(q.x - m.x) < 15) || m.y < (m.bis ?? 60); if (halt) { m.v = 0; return; } drehe(m, -1.57 + Math.sin(S.t * .7 + m.nr) * .12, dt, 3); bewege(S, m, Math.sin(S.t * .5 + m.nr) * 3, -(m.v0 || 26), dt); if (m.y < 40) m.fort = 1;
}
function volkTrifft(S, m) { if (m.getr || m.klein) return; m.getr = 1; S.volk_ = (S.volk_ || 0) + 1; fx(S, 'faellt', m.x, m.y, { wer: m.id }); regie(S, 'volkwund'); }
/* Ziegenherde: trupps mit ziege: 1, deckt: 1 (wer zwischen dreien geht, fällt nicht auf, siehe inMenge). Mit herde folgt gehen sie um Hannes herum mit, die Schwächeren hinten bei den Leuten. Bleibt er stehen, fressen sie und laufen auseinander; ein Pfiff (ruf mit pfiff: 1) holt sie wieder. Rennt er, erschrecken sie. */
function ziegeTick(S, m, dt) {
  const h = S.held; m.licht = hell(S, m.x, m.y, boden(S, m) + 14); m.sicht = klemm(m.sicht + dt * 3, 0, 1); m.lage = 'steht'; m.hoch = 13; m.i_ ??= S.leute.filter(q => q.ziege && q.nr < m.nr).length; m.glocke = m.i_ % 3 === 0;
  if (m.glocke && (m.gl_ = (m.gl_ ?? zuf(S) * 3) - dt) <= 0) { m.gl_ = (m.v > 6 ? .7 : 2.4) * (.7 + zuf(S)); fx(S, 'glocke', m.x, m.y); }
  const d = abst(m, h), ruht = h.v < 6 && S.hd_ === 'folgt'; m.ruh = ruht ? (m.ruh || 0) + dt : 0; if (S.pfiff_ && S.t - S.pfiff_ < 5) { m.eilt = S.t + 3; m.ruh = 0; }
  if (S.scheu_ > S.t && d < 200) { const a = Math.atan2(m.y - h.y, m.x - h.x) + Math.sin(m.i_ * 2) * .8; drehe(m, a, dt, 8); m.frisst = 0; return void bewege(S, m, Math.cos(a) * 84, Math.sin(a) * 84, dt); }
  let x = m.x, y = m.y, v = 0; if (S.hd_ === 'folgt') { const p = S.gspur || [], L = [h, ...gaeste(S)], w = m.i_ * 2.4, u = L.length > 1 ? m.i_ / Math.max(1, S.leute.filter(q => q.ziege).length - 1) * (L.length - 1) : 0, A = L[u | 0], B = L[Math.min(L.length - 1, (u | 0) + 1)], s = L.length > 1 ? 20 + m.i_ * 5 % 11 : 24 + m.i_ * 7 % 24; x = misch(A.x, B.x, u % 1) + Math.cos(w) * s; y = misch(A.y, B.y, u % 1) + Math.sin(w) * s; const D = Math.hypot(x - m.x, y - m.y); if (D > 110 && p.length > 6) { let b = -1, bw = 1e9; for (let j = p.length - 1; j >= 0; j -= 2) { const w = Math.hypot(p[j][0] - m.x, p[j][1] - m.y); if (w < bw) { bw = w; b = j; } } if (b >= 0 && b < p.length - 5) { const z = p[bw > 40 ? b : b + 4]; x = z[0] + Math.sin(m.i_ * 2) * 7; y = z[1] + Math.cos(m.i_ * 2) * 7; } } const e = Math.hypot(x - m.x, y - m.y); v = e > 14 ? Math.min(m.eilt > S.t ? 112 : D > 70 ? 92 : 74, 22 + e * 1.1) : 0; if (m.ruh > 5) { const w = Math.sin(S.t * .23 + m.i_ * 1.9) * 3 + m.i_; x = m.x + Math.cos(w) * 30; y = m.y + Math.sin(w) * 30; v = m.ruh % 9 < 4 && d < 230 ? 17 : 0; } } else if (S.hd_) { const w = Math.sin(S.t * .19 + m.i_ * 2.3) * 3; x = m.x + Math.cos(w) * 30; y = m.y + Math.sin(w) * 30; v = (S.t + m.i_ * 1.7) % 8 < 3 ? 14 : 0; }
  m.frisst = v < 20 ? 1 : 0; if (v > 0) { const a = Math.atan2(y - m.y, x - m.x), X = m.x, Y = m.y; drehe(m, a, dt, 5); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - X, m.y - Y) < v * dt * .25 && v > 20) { const w = a + (m.i_ % 2 ? 1.3 : -1.3); bewege(S, m, Math.cos(w) * 60, Math.sin(w) * 60, dt); } } else m.v *= Math.max(0, 1 - dt * 8);
}
/* Bedingungen und Anweisungen, die zu diesem Gerät gehören (03-regie.js fragt hier nach) */
const GERAETWENN = {
  herde: (S, r) => S.leute.filter(m => m.ziege && da(m) && abst(m, S.held) < 95).length >= +r[0], imrudel: S => inMenge(S, S.held),
  /* phase id 30 0 15: Seit dem Ereignis id läuft ein Takt von 30 Sekunden, und gerade ist er zwischen 0 und 15 */
  gewarnt: (S, r) => (S.gewarnt_ || 0) >= +r[0], liegen: (S, r) => (S.volk_ || 0) >= +r[0], ueberflogen: (S, r) => (S.fl?.n || 0) >= +r[0] && !(S.fl.an && S.fl.l < 240), kommtan: S => !!S.fl?.an && S.fl.l < -240,
  phase: (S, r) => S.war[r[0]] !== undefined && ((S.t - S.war[r[0]]) % +r[1]) >= +r[2] && ((S.t - S.war[r[0]]) % +r[1]) < +r[3],
  angesetzt: (S, r) => (S.gt.teile[r[0]] || 0) >= +r[1], zuendet: S => !!S.gt.zu, hatladung: S => !!S.held.traegt?.lad, geloescht: (S, r) => S.eb.gut >= +r[0], verbrannt: (S, r) => S.eb.weg >= +r[0], staebe: (S, r) => S.eb.l.filter(b => !b.aus).length >= +r[0], arg: (S, r) => S.arg >= +r[0], gerufen: (S, r) => S.rufe_ >= +r[0], hatsand: S => !!S.held.traegt?.sand,
};
const GERAETTU = {
  herde: (S, r) => { S.hd_ = r[0]; }, scheu: (S, r) => { S.scheu_ = S.t + (+r[0] || 4); },
  helfer: (S, r) => { const z = ladZiel(S, r[0]); S.gt.teile[z.id] = Math.min(z.n, (S.gt.teile[z.id] || 0) + 1); fx(S, 'eisen', z.x, z.y); }, stab: (S, r) => stab(S, +r[0], +r[1], r[2] === undefined ? -1 : +r[2]), arg: (S, r) => { S.arg = klemm(S.arg + +r[0], 0, .97); }, lastab: S => { S.held.traegt = null; }, heil: (S, r) => { S.heil = (S.heil || 0) + (+r[0] || 1); }, fundgranaten: (S, r) => { S.held.granaten = (S.held.granaten || 0) + +r[0]; }, verbandzeug: (S, r) => { S.held.verband = (S.held.verband || 0) + +r[0]; }, waffe: (S, r) => { const h = S.held; h.waffe = r[0]; h.mag = WAFFE[r[0]].mag; h.vorrat = +r[1] || 0; h.laedt = 0; },
};

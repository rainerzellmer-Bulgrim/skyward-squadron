/* ===== ZU FUSS: Das Landefeld (seit 1942) =====
   Nachts ein Feld für ein einziges kleines Flugzeug herrichten. Ohne Browser lauffähig; das Bild steht in 19-mondbild.js.
     feld { x (Mitte der Bahn), enden [y unten, y oben], y0, y1 (dazwischen muss die Bahn frei sein), s (Punkte je Schritt), weit [von, bis] und quer [von, bis] in Schritten, helfer [Kamerad für Lampe B, für Lampe C],
       ruft (Buchstabe vom Boden als '.-..'), antwort (der des Flugzeugs), warte (so lange wartet der Pilot am Boden), mieten [[x, y], …] (dort wartet man im Schatten), koffer (so viele kommen heraus) }
   Der Wind (S.lf.w = 1 weht nach unten, -1 nach oben) steht in keiner Anzeige: Rauch und Gras zeigen ihn. Gelandet wird gegen den Wind. Lampe A steht dort, wo die Räder aufsetzen, B am anderen Ende, C rechts davon, vom Flugzeug aus gesehen; ein L, das auf dem Kopf steht.
   Falsch herum: Er setzt mit Rückenwind spät auf und rollt weit. C auf der falschen Seite: Er wendet dorthin, wo es weich ist, und steckt fest, bis jemand schiebt.
   Kühe: trupps mit kuh: 1. Die erste ist die Leitkuh mit der Glocke, die anderen gehen ihr nach. Arbeit am Strick: nehmen und loslassen. Über die Radspuren getrieben, treten sie sie aus.
     wann: kuehefrei · amstrick · beimiete · flug Phase · amboden n · a_unten · truppnah trupp r · getreten n (Teil der Spuren, 0 bis 1) · a_oben · gesteckt a|b|c · nichts_ (keine Lampe steht) · rueckenwind · falscheseite · imfeld
     tu:   feldziel miete|a|b|leiter|heck Text · leute miete|leiter|heck|aus|x,y Namen (Kameraden gehen dorthin; aus: sie steigen aus dem Flugzeug) · motor 1|2 · morse an|aus · lampenaus · startet · dreht (er fliegt heim)
   Meldet: lampe_a, lampe_b, lampe_c, gras, gesendet, vertippt, antwort, lampen, gelandet, fest, frei, steht, geladen, gestartet, strick, strickab, reisst. */
const LETTER41 = { '.-..': 'L', '-..': 'D', '-.-': 'K' };
function feldNeu(S) { const D = S.D.feld; if (!D) return; S.lf = { w: D.wind || (zuf(S) < .5 ? 1 : -1), a: null, b: null, c: null, dir: 0, n: 0, richtig: 1, morse: 0, m: '', mt: 0, blink: 0, sag: null, an: 0, motor: 0, mott: 0, flug: null, uhr: 0, spur: [], laden: null, gras: [] }; S.kuh_ = 0; }
const schritt_ = (S, x, y) => { const L = S.lf, D = S.D.feld; return L.b ? Math.abs(x - L.b[0]) / D.s : L.a ? (y - L.a[1]) * L.dir / D.s : 0; };
const rechts_ = S => -S.lf.dir; // wer nach oben fliegt, hat rechts, wo x wächst
const leiter_ = S => { const f = S.lf.flug, c = Math.cos(f.a), s = Math.sin(f.a); return [f.x - c * 30 + s * 26, f.y - s * 30 - c * 26]; }; // links am Rumpf, hinter der Fläche
const heck_ = S => { const f = S.lf.flug; return [f.x - Math.cos(f.a) * 92, f.y - Math.sin(f.a) * 92]; };
function feldLicht(S) { for (const q of [S.lf.a, S.lf.b, S.lf.c]) S.lichter.push({ art: 'lampe', feld: 1, x: q[0], y: q[1], z: 16, k: 0, k0: .5, r: 120, t: 0 }); S.lf.an = 1; }
const kuehe_ = S => S.leute.filter(m => m.kuh && !m.fort);
/* Was seine Hände auf dem Feld tun können */
function feldArbeit(S) {
  const L = S.lf, D = S.D.feld, h = S.held, nah = (x, y, r) => Math.hypot(h.x - x, h.y - y) < r, o = (id, knopf, x, y, dauer, nach, r = {}) => ({ id: 'lf_' + id, x, y, dauer, takt: .5, laut: 0, knopf, b: 'heben', nach, ...r }), f = L.flug;
  if (f?.ph === 'steht') { const [x, y] = leiter_(S), z = L.laden?.[0]; return z && nah(x, y, 50) ? o('laden', z[1], f.x, f.y, z[2], () => { L.laden.shift(); if (z[0]) S.w[z[0]] = 1; if (z[3]) { const m = S.kam?.find(q => q.id === z[3]) || S.leute.find(q => q.id === z[3]); if (m) { m.fort = 1; L.drin = (L.drin || 0) + 1; } } fx(S, 'leiter43', x, y); if (!L.laden.length) regie(S, z[4] || 'geladen'); }, { laut: 40 }) : null; }
  if (f?.ph === 'fest') { const [x, y] = heck_(S); return nah(x, y, 60) ? o('schub', 'SCHIEBEN', f.x, f.y, 4.6, () => { f.ph = 'rollt'; f.i = 0; regie(S, 'frei'); }, { takt: .8, laut: 140 }) : null; }
  if (L.antwort && !L.an && nah(...L.a, 64)) return o('an', 'LAMPEN AN', ...L.a, .5, () => { feldLicht(S); fx(S, 'schalter', h.x, h.y); regie(S, 'lampen'); });
  const k = kuehe_(S)[0]; if (k && S.kuh_ === 'folgt' && !f && imWeide_(S, h.x, h.y) || k && S.kuh_ === 'folgt' && f) return o('ab', 'LOSLASSEN', k.x, k.y, .5, () => { S.kuh_ = 0; for (const m of kuehe_(S)) m.posten = [m.x, m.y]; regie(S, 'strickab'); }, { b: 'heben' });
  if (k && S.kuh_ !== 'folgt' && nah(k.x, k.y, 46) && !(f && f.ph !== 'weg') && (!imWeide_(S, k.x, k.y) || f?.ph === 'weg')) return o('strick', 'AN DEN STRICK', k.x, k.y, .9, () => { S.kuh_ = 'folgt'; regie(S, 'strick'); });
  if (f || L.motor || !S.w.feld_) return null;
  if (!L.a) { const i = D.enden.findIndex(y => nah(D.x, y, 44)); if (i >= 0) return o('a', 'LAMPE A HIER', D.x, D.enden[i], 1.2, () => { L.a = [D.x, D.enden[i]]; L.ende = i; L.dir = i ? 1 : -1; fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_a'); }); }
  else if (nah(...L.a, 34)) return o('neu', L.b ? 'ALLES NEU' : 'AUFNEHMEN', ...L.a, .8, () => { L.a = L.b = L.c = null; L.dir = 0; regie(S, 'neu'); });
  else if (!L.b) { const n = schritt_(S, h.x, h.y); if (Math.abs(h.x - D.x) < 60 && n >= D.weit[0] && n <= D.weit[1]) return o('b', 'LAMPE B HIER', h.x, h.y + L.dir * 9, 1, () => { L.b = [Math.round(misch(h.x, D.x, .6)), Math.round(h.y)]; L.n = Math.round(n); schick_(S, D.helfer[0], L.b); fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_b'); }); }
  else if (!L.c) { const n = schritt_(S, h.x, h.y); if (Math.abs(h.y - L.b[1]) < 70 && n >= D.quer[0] && n <= D.quer[1]) return o('c', 'LAMPE C HIER', h.x, h.y + 9, 1, () => { L.c = [Math.round(h.x), L.b[1]]; L.seite = Math.sign(h.x - L.b[0]); L.richtig = L.seite === rechts_(S) ? 1 : 0; schick_(S, D.helfer[1], L.c); fx(S, 'stock43', h.x, h.y); regie(S, 'lampe_c'); }); }
  if (!L.c && imFeld_(S, h.x, h.y)) return o('gras', 'GRAS WERFEN', h.x, h.y - 10, .5, () => { fx(S, 'gras43', h.x, h.y, { a: L.w }); regie(S, 'gras'); });
  return null;
}
const schick_ = (S, id, [x, y]) => { const m = S.kam?.find(q => q.id === id); if (m) { m.fort = 0; m.px = x + 12; m.py = y; } };
const imFeld_ = (S, x, y) => { const D = S.D.feld; return Math.abs(x - D.x) < 400 && y > D.y0 && y < D.y1; }, imWeide_ = (S, x, y) => { const [a, b, c, d] = S.D.feld.weide; return x > a && x < c && y > b && y < d; };
/* Ein Strom von kurz und lang. Passt das Ende zum verabredeten Buchstaben, antwortet er */
function feldMorse(S, E) {
  const L = S.lf, D = S.D.feld, h = S.held; if (!L.morse) return; for (const [k, z] of [['kurz', '.'], ['lang', '-']]) if (E[k] && L.mt < 90) { E[k] = 0; L.m += z; L.mt = 1.7; L.blink = z === '.' ? .16 : .48; fx(S, 'blink43', h.x, h.y, { lang: z === '-' }); S.lichter.push({ art: 'blitz', x: h.x, y: h.y, z: 24, k: .5, k0: .5, r: 130, t: 0, dauer: L.blink }); }
  if (!L.m) return; if (L.m === D.ruft) { L.m = ''; L.gesendet = (L.gesendet || 0) + 1; regie(S, 'gesendet'); if (L.motor === 2) { L.morse = 0; L.antwort_ = S.t + 1.6; } return; } if (!D.ruft.startsWith(L.m)) { L.m = ''; L.falsch = S.t; regie(S, 'vertippt'); }
}
function feldTick(S, E, dt) {
  const L = S.lf, D = S.D.feld, h = S.held, f = L.flug; L.mt = Math.max(0, L.mt - dt); if (L.m && !L.mt) { L.m = ''; L.falsch = S.t; } L.blink = Math.max(0, L.blink - dt); feldMorse(S, E); if (L.motor) L.mott += dt;
  if (L.antwort_ && S.t > L.antwort_) { L.antwort_ = 0; L.antwort = S.t; fx(S, 'blink43', h.x, h.y, { d: 1 }); regie(S, 'antwort'); }
  if (!f) { if (L.an && !L.heim && S.t - L.ant > 3.5) { const y = L.a[1] - L.dir * 1500; L.flug = { ph: 'anflug', x: L.a[0] + 40 * rechts_(S), y, a: L.dir * Math.PI / 2, h: 300, v: 210, t: 0, i: 0 }; } else if (L.an) L.ant ??= S.t; return; }
  f.t += dt; const wind = L.dir === -L.w, x0 = L.a[0] + 40 * L.seite, S2 = 150 * L.seite, auf = L.a[1] + L.dir * (wind ? 130 : 640), dreh = L.b[1] + L.dir * (wind ? -20 : 120), geh = (v, a = f.a) => { f.v = v; f.a = a; f.x += Math.cos(a) * v * dt; f.y += Math.sin(a) * v * dt; if (f.h < 1) { const l = L.spur.at(-1); if (!l || Math.hypot(l[0] - f.x, l[1] - f.y) > 18) L.spur.push([Math.round(f.x), Math.round(f.y), +f.a.toFixed(2), 0]); } }, weit = y => (y - f.y) * L.dir;
  /* Wer vor dem Flugzeug steht, springt zur Seite */
  if (f.h < 12 && ['anflug', 'aus', 'wende', 'rollt', 'kehre', 'start'].includes(f.ph)) for (const m of [h, ...S.leute.filter(m => m.gast && !m.fort)]) { const dx = m.x - f.x, dy = m.y - f.y, u = dx * Math.cos(f.a) + dy * Math.sin(f.a), v = dy * Math.cos(f.a) - dx * Math.sin(f.a); if (u > -20 && u < 150 && Math.abs(v) < 60) { const s = (v < 0 ? -1 : 1) * 170 * dt; bewege(S, m, -Math.sin(f.a) * s / dt, Math.cos(f.a) * s / dt, dt); if (m === h) regie(S, 'beiseite'); } }
  if (f.ph === 'anflug') { const r = weit(auf); f.h = Math.max(0, Math.min(300, r * .24)); geh(misch(170, 214, klemm(r / 900, 0, 1))); if (r <= 0) { f.ph = 'aus'; f.h = 0; fx(S, 'aufsetz43', f.x, f.y); regie(S, 'gelandet'); } }
  else if (f.ph === 'aus') { const r = weit(dreh); geh(Math.max(46, Math.min(170, 40 + r * (wind ? .16 : .2)))); if (r <= 0) { f.ph = 'wende'; f.wa = f.a; f.s = 0; } }
  else if (f.ph === 'wende' || f.ph === 'kehre') { const s = f.ph === 'wende' ? L.seite * L.dir * -1 : L.seite * L.dir * -1; f.s += dt * 46 / 72; geh(46, f.wa + s * Math.min(Math.PI, f.s)); if (f.ph === 'wende' && !L.richtig && f.s > 1.5 && !f.los) { f.los = 1; f.ph = 'fest'; f.v = 0; fx(S, 'fest43', f.x, f.y); regie(S, 'fest'); } else if (f.s >= Math.PI) { f.v = 0; f.a = f.wa + s * Math.PI; if (f.ph === 'wende') { f.ph = 'rollt'; f.i = 1; } else { f.ph = 'steht'; f.v = 0; L.uhr = 0; L.laden = Array.from({ length: D.koffer }, (_, i) => ['', 'KOFFER RAUS', 1.3, '', i === D.koffer - 1 ? 'entladen' : '']); regie(S, 'steht'); } } }
  else if (f.ph === 'rollt') { if (!f.i) { f.ph = 'wende'; return; } const r = (f.y - (L.a[1] + L.dir * 150)) * L.dir; geh(Math.min(150, 50 + r * .3)); if (r <= 0) { f.ph = 'kehre'; f.wa = f.a; f.s = 0; } }
  else if (f.ph === 'start') { f.v = Math.min(230, f.v + dt * 62); const v = f.v; geh(v); if (v > 190) f.h += dt * 60; if (f.y < -260 || f.y > S.karte.h + 260) { f.ph = 'weg'; L.motor = 0; regie(S, 'gestartet'); } }
  if (['aus', 'wende', 'rollt', 'kehre', 'steht', 'fest'].includes(f.ph)) L.uhr += dt; if (f.ph === 'steht' && L.uhr > D.warte && !L.eile) { L.eile = 1; regie(S, 'eile'); }
  if (L.spur.length && f.ph === 'weg') for (const m of kuehe_(S)) if (m.v > 4) for (const q of L.spur) if (!q[3] && Math.abs(q[0] - m.x) < 54 && Math.abs(q[1] - m.y) < 42) q[3] = 1;
}
const feldstart_ = S => { const f = S.lf.flug; if (f && f.ph === 'steht') { f.ph = 'start'; f.v = 20; S.lf.laden = null; S.tut = ''; } };
/* Kühe: die Leitkuh am Strick, die anderen im Gänsemarsch. Allein grasen sie */
function kuhTick(S, m, dt) {
  const h = S.held, l = kuehe_(S), i = l.indexOf(m), vor = i ? l[i - 1] : h; m.licht = hell(S, m.x, m.y, boden(S, m) + 20); m.sicht = klemm(m.sicht + dt * 3, 0, 1); m.lage = 'steht'; m.hoch = 20; let v = 0, x = m.x, y = m.y;
  if (S.kuh_ === 'folgt') { const d = abst(m, vor), soll = i ? 62 : 44; if (d > soll) { v = Math.min(i ? 74 : 60, 14 + (d - soll) * 1.5); x = vor.x; y = vor.y; } if (!i && d > 150) { S.kuh_ = 0; m.posten = [m.x, m.y]; regie(S, 'reisst'); } }
  else { m.gr_ = (m.gr_ ?? zuf(S) * 6) - dt; if (m.gr_ < 0) { m.gr_ = 4 + zuf(S) * 7; const w = zuf(S) * 6.28, r = 12 + zuf(S) * 38; m.zg = [m.posten[0] + Math.cos(w) * r, m.posten[1] + Math.sin(w) * r]; } if (m.zg && Math.hypot(m.zg[0] - m.x, m.zg[1] - m.y) > 10) { [x, y] = m.zg; v = 13; } }
  if (v) lauf(S, m, x, y, v, dt); else m.v *= Math.max(0, 1 - dt * 8); m.schritt += m.v * dt / 30;
  if (!i && !S.w.glocke_ && (m.gl_ = (m.gl_ ?? 1) - dt) <= 0) { m.gl_ = (m.v > 6 ? .8 : 3) * (.7 + zuf(S) * .6); fx(S, 'glocke', m.x, m.y); if (m.v > 6) laerm(S, m.x, m.y, 260, m, 'schnitt'); }
}
Object.assign(GERAETWENN, {
  kuehefrei: S => S.kuh_ !== 'folgt' && kuehe_(S).length > 0 && kuehe_(S).every(m => imWeide_(S, m.x, m.y)), amstrick: S => S.kuh_ === 'folgt', beimiete: S => S.D.feld.mieten.some(([x, y]) => Math.hypot(x - S.held.x, y - S.held.y) < 74 && (!S.lf.a || Math.abs(y - S.lf.a[1]) < 420)), flug: (S, r) => S.lf.flug?.ph === r[0], amboden: (S, r) => S.lf.flug?.ph === 'steht' && S.lf.uhr >= +r[0], imfeld: S => imFeld_(S, S.held.x, S.held.y),
  getreten: (S, r) => { const p = S.lf.spur; return p.length > 0 && p.filter(q => q[3]).length / p.length >= +r[0]; }, a_oben: S => !!S.lf.a && S.lf.a[1] < S.karte.h / 2, gesteckt: (S, r) => !!S.lf[r[0]], nichts_: S => !S.lf.a, rueckenwind: S => !!S.lf.dir && S.lf.dir === S.lf.w, falscheseite: S => !!S.lf.c && !S.lf.richtig, a_unten: S => !!S.lf.a && S.lf.a[1] > S.karte.h / 2, truppnah: (S, r) => S.leute.some(m => m.trupp === r[0] && da(m) && abst(m, S.held) < +r[1]),
});
Object.assign(GERAETTU, {
  feldziel: (S, r) => { const L = S.lf, D = S.D.feld; if (!L.a || !L.flug && ['leiter', 'heck'].includes(r[0])) return; const q = r[0] === 'a' ? L.a : r[0] === 'b' ? [L.a[0], L.a[1] + L.dir * 1460] : r[0] === 'leiter' ? leiter_(S) : r[0] === 'heck' ? heck_(S) : D.mieten.slice().sort((p, q) => Math.abs(p[1] - L.a[1]) - Math.abs(q[1] - L.a[1]))[0]; S.ende = { x: Math.round(q[0]), y: Math.round(q[1]), t: r.slice(1).join(' ') }; },
  leute: (S, r) => { const L = S.lf, [wo, ...ids] = r; if (!L.a && !wo.includes(',') || !L.flug && ['leiter', 'heck', 'aus'].includes(wo)) return; const m0 = wo === 'miete' || wo === 'aus' ? S.D.feld.mieten.slice().sort((p, q) => Math.abs(p[1] - L.a[1]) - Math.abs(q[1] - L.a[1]))[0] : wo === 'leiter' ? leiter_(S) : wo === 'heck' ? heck_(S) : wo.split(',').map(Number); ids.forEach((id, i) => { const m = S.kam.find(q => q.id === id); if (!m) return; if (wo === 'aus') { [m.x, m.y] = leiter_(S); m.fort = 0; } if (m.fort) return; const f = L.flug, v = wo === 'leiter' ? [Math.sin(f.a) * (16 + i * 20), -Math.cos(f.a) * (16 + i * 20)] : [(i % 2 ? -20 : 16) + (i > 1 ? 34 : 0), 44 + (i % 2) * 14]; m.px = m0[0] + v[0]; m.py = m0[1] + v[1]; m.a0 = wo === 'leiter' ? f.a + 1.57 : -1.57; }); },
  motor: (S, r) => { S.lf.motor = +r[0]; S.lf.mott = 0; if (!+r[0]) S.lf.morse = 0; }, morse: (S, r) => { S.lf.morse = r[0] === 'an' ? 1 : 0; S.lf.m = ''; }, lampenaus: S => { S.lf.an = 0; for (const l of S.lichter) if (l.feld) l.weg = 1; S.lf.heim = 1; }, startet: feldstart_, dreht: S => { S.lf.heim = 1; S.lf.motor = 0; S.lf.morse = 0; },
  laden: (S, r) => { S.lf.laden = r.join(' ').split(', ').map(q => { const [t, id, m, z] = q.split('|'); return [m || '', t, 1.9, id || '', z || '']; }); },
});

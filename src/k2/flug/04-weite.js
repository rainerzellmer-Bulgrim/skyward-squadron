/* ===== FLIEGEN: Weites Land, 1941 bis 1943 =====
   Läuft ohne Browser, das Bild dazu steht in 14-weitbild.js.
   Am Flug (D):
     roehren { wer Funker, wen Name oder [Namen], weit m, boden Faktor, takt s } Lichtenstein-Gerät: drei Röhren zeigen Entfernung, höher oder tiefer, links oder rechts. Der Boden gibt ein Echo in Höhe mal boden: Was weiter weg ist, geht darin unter, wer tief fliegt, sieht also weniger weit. Der Funker liest mit und ist immer ein paar Sekunden zu spät. „roehren an|aus“ schaltet, bei „roehren still“ sagt er nichts mehr, an ist es von Anfang an nicht
     fuehrt { wen, weit m, zu Ort } einen anderen, der nichts sieht, mit Worten führen: vier Knöpfe LINKS, GERADE, RECHTS, HÖHER. Er folgt mit Verzögerung, kommt von selbst vom Kurs ab und sinkt. Weiter weg als weit sieht man nicht, was er tut, dann nützt kein Wort. „fuehrt an|aus“
     paar { wen, leise m, laut m } zwei Maschinen gegen Scheinwerfer: Licht und Flak suchen die, deren Motor läuft. „paar an|aus“, das Feld laut am andern sagt, wer gerade lockt: „lockt name|du“
     sporn { ab, bis km/h } ein Strahlflugzeug mit Spornrad: Der Strahl trifft die Bahn, das Höhenruder greift nicht. Erst ein kurzer Tritt auf die Bremse zwischen ab und bis hebt den Schwanz
     flamme .3 das Triebwerk geht aus, wenn man den Gashebel hochreißt (so viel vom Weg verträgt es je Sekunde); „NEU ZÜNDEN“ braucht Fahrt
     zapf { n Liter je Sekunde, l Liter im Tank, s Sekunden Flug bei vollem Tank } am Boden Benzin abgeben: Knopf halten (Feld zapfen), es fehlt nachher in der Luft
   Wörter — tu: roehren an|aus · fuehrt an|aus · paar an|aus · lockt name|du · schwerer 1.15 (so viel schwerer als vorgesehen: Fahrt, Rollstrecke und Steigen ändern sich) · zapfen an|aus · vorn name rechts vorn [Grad] (stellt eine Figur vor die eigene Maschine, Meter nach rechts und nach vorn) · gehvorn name rechts vorn Tempo (schickt sie dorthin)
     wann: echo 3 (so lange ein Ziel in den Röhren) · echonah 200 · gerade 12 (so lange fliegt der Geführte richtig) · geklebt (der Schwanz ist noch unten) · flammaus · zapfl 400 (so viele Liter abgegeben) · jenseits 2500 (weiter im Norden als y) · tempo 90 (schneller als km/h)
     tu, 1943: zielkarte an|weg (die britische Karte von Berlin liegt über dem Bild, S.zielk) · steiglicht (setzt S.rakt auf null, der Flug zeichnet das Licht selbst) */
const KLAR43 = ['einhundert', 'zweihundert', 'dreihundert', 'vierhundert', 'fünfhundert', 'sechshundert', 'siebenhundert', 'achthundert', 'neunhundert'];
const weitZahl = d => d < 950 ? KLAR43[lage(Math.round(d / 100) - 1, 0, 8)] : (d / 1000).toFixed(1).replace('.', ',') + ' Kilometer';
/* ----- Lichtenstein ----- */
function roehrTick(S, dt) {
  const D = S.D.roehren, L = S.li ??= { da: 0, t: 0 }, p = S.p; if (!S.roehr || p.boden || p.bruch) { L.z = null; L.da = 0; return; } const grenze = L.grenze = Math.min(D.weit || 4000, hoehe(S, p) * (D.boden || 8)); let b = null;
  for (const n of [].concat(D.wen)) { const q = S.andere[n]?.p; if (!q || q.ende || q.bruch) continue; const [a, h, d] = peilung(S, p, q); if (d > grenze || d < 60 || Math.abs(a) > 62 || Math.abs(h) > 50) continue; if (!b || d < b.d) b = { n, a, h, d }; } if (b) { L.da = L.n === b.n ? L.da + dt : dt; L.n = b.n; L.z = b; L.alt = S.t; S.zahl.echo = (S.zahl.echo || 0) + dt; if (!S.er.echo) er(S, 'echo'); } else { if (L.z) er(S, 'echoweg'); L.z = null; L.da = 0; }
  /* Der Funker sieht dasselbe, spricht aber erst danach */
  L.t -= dt; if (L.t > 0 || S.roehrstill || S.rufe.some(r => r.wer !== D.wer && S.t - r.zeit < 2.2)) return; L.t = D.takt || 5; const z = L.z; if (!z) { if (L.alt && S.t - L.alt < 14 && !L.weg) { L.weg = 1; mach(S, `sag ${D.wer} ${D.weg || 'Zacke weg. Zurück, dahin, wo du sie zuletzt hattest.'}`); } return; } L.weg = 0;
  mach(S, `sag ${D.wer} ${weitZahl(z.d)}${Math.abs(z.a) < 5 ? ', genau voraus' : z.a > 0 ? Math.abs(z.a) > 22 ? ', weit rechts' : ', rechts' : Math.abs(z.a) > 22 ? ', weit links' : ', links'}${Math.abs(z.h) < 5 ? '' : z.h > 0 ? ', höher' : ', tiefer'}.`);
}
/* ----- Einen führen, der nichts sieht ----- */
function fuehrTick(S, E, dt) {
  const D = S.D.fuehrt, a = S.andere[D.wen], p = S.p; if (!a || a.p.bruch || a.p.ende || !S.fuehrt) return; const q = a.p, F = S.fu ??= { dreh: 0, warte: [], irr: 0, hebt: 0, gut: 0 }, d = raum(S, p, q); F.d = d; F.nah = d < (D.weit || 220);
  if (E.ruf) { F.wort = E.ruf; F.wt = S.t; S.zahl.worte = (S.zahl.worte || 0) + 1; er(S, 'taste_ruf'); const W = { l: 'Links. Links, Jochen.', r: 'Rechts. Mehr rechts.', g: 'Gerade. So bleiben.', h: 'Zieh. Du sinkst. Zieh.' }; mach(S, `sag held ${D.worte?.[E.ruf] || W[E.ruf]}`); if (F.nah) F.warte.push([S.t + 1.1 + wuerfel(S) * .9, E.ruf]); else if (!S.w.fern_) { S.w.fern_ = 1; mach(S, 'tipp Du bist zu weit weg, um zu sehen, was er tut. Flieg dicht neben ihn.'); } }
  F.warte = F.warte.filter(([t, w]) => { if (S.t < t) return true; if (w === 'h') F.hebt = 3.2; else { F.dreh = w === 'l' ? -1 : w === 'r' ? 1 : 0; F.dt = S.t; if (w === 'g') F.irr = 0; } return false; });
  if (F.dreh && S.t - F.dt > 5.5) F.dreh = 0; F.ni = (F.ni ?? 4) - dt; if (F.ni <= 0) { F.ni = 5 + wuerfel(S) * 5; if (!F.seite || wuerfel(S) < .3) F.seite = wuerfel(S) < .5 ? -1 : 1; F.irr = F.seite * (.35 + wuerfel(S) * .65); } if (F.hebt > 0) F.hebt -= dt; const [x, y] = ortVon(S, D.zu), ab = F.ab = winkel(kursZu(q, x, y) - q.k); if (Math.abs(ab) < .3) { F.gut += dt; S.zahl.gelotst = (S.zahl.gelotst || 0) + dt; } else F.gut = 0; S.zahl.geflogen = (S.zahl.geflogen || 0) + dt;
  F.k = (F.k ?? q.k) + (F.dreh * .16 + F.irr * .055) * dt; F.h = lage((F.h ?? q.h) + (F.hebt > 0 ? 9 : -2.1 - (D.sinkt || 0)) * dt, D.unten || 60, D.oben || 420);
}
/* Der Geführte: hält den Kurs, den er im Kopf hat */
function gefuehrt(S, p) { const F = S.fu; return autopilot(p, { kurs: F?.k ?? p.k, h: F?.h ?? p.h, eng: .5 }); }
/* ----- Paartaktik: Wer locken will, lässt den Motor laufen ----- */
const paarZiel = S => { const D = S.D.paar; if (!D || !S.paar) return null; const q = S.andere[D.wen]?.p; return q && lebt(q) && S.lockt !== 'du' && !S.p.an ? q : S.lockt === D.wen && q && lebt(q) && weg_(q.x, q.y, S.p.x, S.p.y) < 2600 && !S.p.an ? q : null; };
/* ----- Spornrad und Strahltriebwerk ----- */
function duesenTick(S, E, dt) {
  const p = S.p, D = S.D, q = D.sporn; if (q) { if (p.boden && !p.bruch) { const v = p.v * 3.6; if (p.klebt === undefined) p.klebt = 1; if (p.klebt && p.an && v > q.ab * .72 && S.auto.art === 'los') S.bremsk = 1; if (E.bremse && S.bremsk) { er(S, 'bremst'); if (v >= q.ab && v <= q.bis) { p.klebt = 0; S.bremsk = 0; p.v *= .97; S.zahl.kipp = Math.round(v); er(S, 'schwanzhoch'); } else { p.v *= v < q.ab ? .82 : .9; er(S, 'kippt_nicht'); S.zahl.fehltritt = (S.zahl.fehltritt || 0) + 1; mach(S, `tipp ${v < q.ab ? 'Zu früh: Der Schwanz fällt zurück. Erst bei rund ' + q.ab + ' km/h.' : 'Zu spät: Sie ist zu schnell, die Nase schlägt durch.'}`); } } } else { S.bremsk = 0; if (!p.boden) p.klebt = 0; } }
  /* Das Triebwerk kommt nur langsam mit: hf_ läuft dem Hebel hinterher (flamme je Sekunde). Wer ihn weiter als ein halbes Quadrant davonreißt, dem erlischt die Flamme */ if (D.flamme) { const g_ = S.gas || 0, h_ = S.hf_ ?? g_; S.hf_ = p.boden || S.gasauto ? g_ : Math.min(g_, h_ + D.flamme * dt); }
  if (S.ramp_) { S.gas = Math.min(1, S.gas + (D.flamme || 1) * .97 * dt); if (S.gas >= 1 || p.kraft <= 0) S.ramp_ = 0; }
  if (D.flamme && p.boden && S.knopf?.k === 'zuend') S.knopf = null; if (D.flamme && !p.boden && !p.bruch) { if (S.gas - S.hf_ > .5 && p.kraft > 0 && S.auto.art === 'los') { p.kraft = 0; S.gas = 0; er(S, 'flammaus'); S.zahl.flammaus = (S.zahl.flammaus || 0) + 1; } if (p.kraft <= 0 && S.er.flammaus !== undefined && S.t - S.er.flammaus > 2 && !S.knopf && !p.ende) S.knopf = { k: 'zuend', t: 'NEU ZÜNDEN' }; if (S.er.taste_zuend !== undefined && S.er.taste_zuend !== S.zuendt) { S.zuendt = S.er.taste_zuend; if (p.v > p.m.vs * 1.35) { p.kraft = 1; S.gas = S.hf_ = .35; er(S, 'gezuendet'); } else mach(S, 'tipp Zu langsam zum Zünden. Nase runter, Fahrt holen.'); } }
}
/* ----- Benzin abgeben ----- */
function zapfTick(S, E, dt) {
  const D = S.D.zapf; if (!S.zapfen) return; S.zapfl ??= 0; if (E.zapft && S.zapfl < D.l) { S.zapfl = Math.min(D.l, S.zapfl + D.n * dt); S.zapft = 1; } else S.zapft = 0; S.zahl.zapf = Math.round(S.zapfl); S.tank = Math.max(0, D.s * (1 - S.zapfl / D.l)); S.tankv ||= D.s;
}
function schwerer(S, f) { const m = MASCHINEN[S.p.id]; S.p.m = { ...m, kg: m.kg * f, vs: m.vs * Math.sqrt(f), vmax: m.vmax * (1.02 - .06 * f), traege: m.traege * f, hart: m.hart / f, nmax_: m.nmax_ / f, p_: m.p_ / f, ...(m.kn ? { t0: m.t0 / f } : {}), d0: m.d0 / f, k: m.k * f, steig: Math.max(.4, (m.steig + G * (m.d0 * m.vst ** 2 + m.k / m.vst ** 2) * m.vst / G / G) / f - (m.d0 * m.vst ** 2 / f + m.k * f / m.vst ** 2) * m.vst / G) }; S.last43 = f; } // dieselben Motoren und Flächen, nur mehr Gewicht
function weitTick(S, E, dt) {
  const D = S.D; if (S.last43 && S.p.m === MASCHINEN[S.p.id] && S.last43 > 1) schwerer(S, S.last43); // nach einem Schnitt oder Zwischenstand
  if (D.roehren) roehrTick(S, dt); if (D.fuehrt) fuehrTick(S, E, dt); if (D.sporn || D.flamme) duesenTick(S, E, dt); if (D.zapf) zapfTick(S, E, dt);
}
function weitMach(S, w, r, n) {
  const an = r[0] === 'an' ? 1 : 0; switch (w) {
    case 'roehren': if (r[0] === 'still') { S.roehrstill = 1; return 1; } S.roehrstill = 0; S.roehr = an; if (S.li) { S.li.t = 1; S.li.weg = 1; } return 1; case 'fuehrt': S.fuehrt = an; return 1; case 'paar': S.paar = an; return 1; case 'lockt': S.lockt = r[0]; return 1; case 'schwerer': schwerer(S, n[0]); return 1; case 'zielkarte': S.zielk = an; if (an) er(S, 'ton', { k: 'f_stoff' }); return 1; case 'steiglicht': S.rakt = 0; er(S, 'ton', { k: 'f_strahl' }); return 1; case 'zapfen': S.zapfen = an; if (!an) S.zapft = 0; return 1;
    case 'vorn': case 'gehvorn': { const p = S.p, c = Math.cos(p.k), s = Math.sin(p.k), x = p.x + n[1] * c + n[2] * s, y = p.y - n[1] * s + n[2] * c; if (w === 'vorn') S.figuren[r[0]] = { ...S.D.figuren[r[0]], x, y, k: p.k + (n[3] ?? 180) * RAD, n: r[0] }; else if (S.figuren[r[0]]) { const f = S.figuren[r[0]]; f.zu = [x, y]; f.tempo = n[3] || f.tempo || 1.5; } return 1; }
  }
}
function weitGilt(S, w, r, n) { switch (w) { case 'echo': return (S.li?.da || 0) >= n[0]; case 'echonah': return !!S.li?.z && S.li.z.d < n[0]; case 'gerade': return (S.fu?.gut || 0) >= n[0]; case 'geklebt': return !!S.p.klebt; case 'flammaus': return S.p.kraft <= 0 && S.er.flammaus !== undefined; case 'zapfl': return (S.zapfl || 0) >= n[0]; case 'jenseits': return S.p.y > n[0]; case 'tempo': return S.p.v * 3.6 > n[0]; } }
/* Kolonnen 1941 bis 1943: reihe41 sind Menschen zu Fuß mit Gepäck; die Modelle stehen als TROSS in 10-netzz1941.js */
Object.assign(KOL, { t34: 11, t34w: 12, reihe41: 30, lkw41: 13 });

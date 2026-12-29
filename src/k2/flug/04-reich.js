/* ===== FLIEGEN: Der Himmel über dem Reich, 1943 und 1944 =====
   Läuft ohne Browser, das Bild dazu steht in 14-reichbild.js.
   Am Flug (D):
     rakete { s Sekunden Schub bei vollem Hebel, voll 2.05 so viel schwerer mit vollen Tanks, wagen 1 } Me 163: Der Treibstoff ist fast das halbe Gewicht. Sie wird beim Steigen leichter, dann ist Schluss, und den Rest segelt sie. wagen: Der Startwagen fällt auf Knopfdruck. Zu tief abgeworfen springt er zurück, wer ihn behält, hat keine Kufe zum Landen
     werfer { t Sekunden bis zum Zünder, r Meter } zwei Werfergranaten, 21 cm, beide auf einmal: Knopf WERFEN. Sie fliegen gerade in Richtung der Nase, der Fall ist eingerechnet, und zerlegen sich nach t Sekunden. Wer im Umkreis r fliegt, bekommt etwas ab und fällt aus dem Verband
     schraeg { wen [Namen] } Kanonen, die siebzig Grad nach oben zeigen (mg 'schraeg'): Man fliegt unter den Bomber, das Visier sitzt über dem Kopf. S.sm sagt, was gerade im Kreuz steht. Fläche trifft Tanks, Rumpf trifft Menschen und die Bomben, und dann fliegt der Schütze mit (bomben 1, solange er noch welche hat)
     esse { x, y, r, sog, auf, boe } Feuersturm: sog m/s Wind zur Mitte hin, auf m/s Aufwind darüber, strom [x, y, Kurs, Höhe, Zahl] so viele Bomber ziehen dunkel davor vorbei
     dom { x, y, r, n, h } Lichtdom: n Scheinwerfer im Kreis, oben in h Metern treffen sie sich. Fängt niemanden, zeigt nur, wo der Platz ist
     kond 1 (an einer fremden Maschine) zieht Kondensstreifen
     stoert [wer, …] deren Worte zerfallen, solange „stoer .5“ gilt (so viele Buchstaben fehlen)
   Wörter — tu: flitter 1|weg (Streifen aus Stanniol fallen) · stoer .5|weg · dom an|weg · werfer 1 (Rohre laden)|weg · rakete .6 (Rest im Tank)
     wann: brennschluss · rakrest .5 (weniger als so viel im Tank) · sprengnah 2 (so viele hat die Werfergranate erwischt) · unterihm name (du stehst schussgerecht darunter) */
const schraegauf_ = (p, g_) => { const e = g_ * RAD + p.th, c = Math.cos(e); return [Math.sin(p.k) * c, Math.cos(p.k) * c, Math.sin(e)]; };
/* ----- Rakete ----- */
function raketeTick(S, dt) {
  const D = S.D.rakete, p = S.p; if (S.rk === undefined) { S.rk = 1; if (D.wagen) { S.wagen = 1; mach(S, 'sieht du wagen 1'); } schwerer(S, D.voll); }
  if (p.an && p.kraft > 0 && S.gas > .02 && S.auto.art === 'los' && S.rk > 0) { S.rk = Math.max(0, S.rk - dt / D.s * (.28 + .72 * S.gas)); const u = Math.ceil(S.rk * 24); if (u !== S.rku) { S.rku = u; schwerer(S, 1 + (D.voll - 1) * S.rk); } if (S.rk <= 0) { p.kraft = 0; S.gas = 0; er(S, 'brennschluss'); er(S, 'motortot'); } }
  if (!S.wagen) { if (p.boden && !p.bruch) p.kufe = 3.1; return; }
  if (!p.boden && p.h > 2 && !S.knopf && S.auto.art === 'los') S.knopf = { k: 'wagen', t: 'WAGEN ABWERFEN' };
  if (S.er.taste_wagen !== undefined && !p.boden) { S.wagen = 0; S.knopf = null; S.zahl.wagenh = Math.round(p.h); mach(S, 'sieht du wagen 0'); mach(S, 'sieht du kufe 1'); S.figuren.wagen_ = { x: p.x - Math.sin(p.k) * 8, y: p.y - Math.cos(p.k) * 8, k: p.k, ding: 'startwagen', n: 'wagen_' }; if (p.h < 4.5) { p.zelle = (p.zelle ?? p.m.zaeh) * .6; p.th += .05; S.zahl.prallt = 1; er(S, 'ruettelt', { u: 1 }); er(S, 'wagenprallt'); } else er(S, 'wagenab'); }
  if (S.wagen && p.boden && p.luft > 3) bricht(p, 'ueberschlag', 2); // mit dem Wagen kann man nicht landen
}
/* ----- Werfergranaten ----- */
function werfTick(S, dt) {
  const D = S.D.werfer, p = S.p; if (S.werfn > 0 && !S.knopf && !p.boden && S.auto.art === 'los' && !S.sicher) S.knopf = { k: 'werf', t: 'WERFERGRANATEN' };
  if (S.er.taste_werf !== undefined && S.er.taste_werf !== S.werft) { S.werft = S.er.taste_werf; if (S.werfn > 0) { S.werfn = 0; S.knopf = null; const v = bahn(p), r = nase(p), m = mitte_(S, p), c = Math.cos(p.k), s = Math.sin(p.k); S.werf = [-2.7, 2.7].map(q => ({ x: m[0] + c * q, y: m[1] - s * q, h: m[2] - .7, vx: r[0] * 320 + v[0], vy: r[1] * 320 + v[1], vh: r[2] * 320 + v[2], t: 0, spur: [] })); mach(S, 'sieht du werfer 0'); S.zahl.geworfen = 1; er(S, 'wirft'); } }
  if (!S.werf?.length) return; for (const q of S.werf) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.h += q.vh * dt; if ((q.sp = (q.sp || 0) - dt) <= 0) { q.sp = .09; q.spur.push([q.x, q.y, q.h]); } if (q.t < D.t) continue; q.weg = 1; for (let i = 0; i < 4; i++) er(S, 'sprengt', { x: q.x + gauss_(S) * 9, y: q.y + gauss_(S) * 9, h: q.h + gauss_(S) * 9, s: 'd' }); er(S, 'grossknall', { x: q.x, y: q.y, h: q.h });
    for (const n of gegner(S, 'd')) { const a = S.andere[n], o = a.p, d = Math.hypot(o.x - q.x, o.y - q.y, hoehe(S, o) - q.h); if (d > D.r || a.verletzt_) continue; a.verletzt_ = 1; o.vonwem = 'du'; S.zahl.versprengt = (S.zahl.versprengt || 0) + 1; o.zelle *= .3; if (d < D.r * .34) faellt(S, n, 'brennt'); else { o.kraft = .62; o.flammt = [o.m.spann * .11, 1.6, .8]; const [x, y] = [o.x + Math.sin(o.k + .5) * 9000, o.y + Math.cos(o.k + .5) * 9000]; mach(S, `anderauto ${n} weg ${x | 0} ${y | 0} ${Math.max(300, o.h - 700) | 0}`); } } }
  S.werfspur = S.werf.filter(q => q.weg).length ? S.werf.map(q => ({ spur: q.spur, t: S.t })) : S.werfspur; S.werf = S.werf.filter(q => !q.weg);
}
/* ----- Schräge Kanonen ----- */
function schraegTick(S) {
  const D = S.D.schraeg, p = S.p; S.sm = null; if (p.boden || p.bruch) return; let b = null; for (const n of D.wen) { const q = S.andere[n]?.p; if (!q || q.ende || q.bruch) continue; const dh = hoehe(S, q) - hoehe(S, p); if (dh < 12 || dh > 240) continue; const c = Math.cos(p.k), s = Math.sin(p.k), X = q.x - p.x, Y = q.y - p.y, re = X * c - Y * s, vo = X * s + Y * c, l = dh / Math.tan(70 * RAD + p.th); if (Math.hypot(re, vo) > 190) continue; const o = { n, dh, re: -re, vo: l - vo, ab: winkel(q.k - p.k) }; if (!b || Math.hypot(o.re, o.vo) < Math.hypot(b.re, b.vo)) b = o; } if (!b) return;
  const a = Math.abs(b.re), z = S.andere[b.n].p.m.spann / 2; b.nah = b.dh > 28 && b.dh < 105; b.was = Math.abs(b.vo) < 3.6 && a < z ? a < 1.6 ? 'rumpf' : a < z * .62 ? 'tank' : 'flaeche' : a < 1.6 && Math.abs(b.vo) < 9 ? 'rumpf' : ''; S.sm = b;
  for (const n of D.wen) { const q = S.andere[n]?.p, f = S.zahl['flaeche_' + n] || 0, r = S.zahl['rumpf_' + n] || 0; if (!q || q.ende || !(f || r)) continue; if (r >= 5) { q.vonwem = 'du'; S.w['rumpfschuss_'] = 1; faellt(S, n, D.bomben && !S.w['leer_' + n] ? 'bricht' : 'trudelt'); if (D.bomben && !S.w['leer_' + n]) { er(S, 'grossknall', { x: q.x, y: q.y, h: q.h }); for (let i = 0; i < 6; i++) er(S, 'sprengt', { x: q.x + gauss_(S) * 14, y: q.y + gauss_(S) * 14, h: q.h + gauss_(S) * 12, s: 'e' }); const d = raum(S, p, q); if (d < 110) { S.w.mitgerissen_ = 1; for (let i = 0; i < 5; i++) trifft(S, 'du', p, i % 2 ? 'rumpf' : 'flaeche', 'flak'); p.riss = .6; p.rissq = 1.2; } } } else if (f >= 6) { q.vonwem = 'du'; S.w['tankschuss_'] = 1; faellt(S, n, 'brennt'); } else if (!q.flammt && f >= 3) q.flammt = [z * .3 * (b.re > 0 ? 1 : -1), 1, .5]; }
}
/* ----- Feuersturm ----- */
function esseTick(S) { const D = S.D.esse, p = S.p; S.wind0_ ??= { ...S.wind }; const d = weg_(p.x, p.y, D.x, D.y), u = p.h > 3500 ? .3 : 1; if (S.esseaus || d > D.r * 3.4 || p.boden) { if (S.inesse) { S.wind = { ...S.wind0_ }; S.inesse = 0; } return; } S.inesse = lage(1.6 - d / D.r, 0, 1) * u; const n = lage(1.45 - d / (D.r * 2.6), 0, 1); S.wind = { ...S.wind, w: S.wind0_.w + D.sog * n * u, a: kursZu(p, D.x, D.y) / RAD, boe: (S.wind0_.boe || 0) + D.boe * n * u, auf: [[D.x, D.y, D.r, D.auf * u, 0, 9000]] }; if (S.inesse > .3) S.zahl.esse = (S.zahl.esse || 0) + .02; }
/* ----- Lichtdom ----- */
const domBau = D => Array.from({ length: D.n }, (_, i) => { const a = i / D.n * TAU_; return { x: D.x + Math.sin(a) * D.r, y: D.y + Math.cos(a) * D.r, a: a + Math.PI, e: Math.atan2(D.h, D.r), i, hat: 0, fest: 1 }; });
/* ----- Störung: Buchstaben, die im Rauschen untergehen ----- */
const stoerT_ = (S, t) => { S.stn_ = (S.stn_ || 0) + 1; return [...t].map((c, i) => /[a-zäöüß]/i.test(c) && wurf_(i, S.stn_, 61) < S.stoer ? '·' : c).join(''); };
function reichTick(S, E, dt) { const D = S.D; if (D.rakete) raketeTick(S, dt); if (D.werfer) werfTick(S, dt); if (D.schraeg) schraegTick(S); if (D.esse) esseTick(S); if (S.stoer) for (const q of S.rufe) if (!q.st && (D.stoert || []).includes(q.wer)) { q.st = 1; q.t = stoerT_(S, q.t); } }
function reichMach(S, w, r, n) {
  switch (w) { case 'flitter': S.flitter = r[0] === 'weg' ? 0 : n[0] || 1; return 1; case 'stoer': S.stoer = r[0] === 'weg' ? 0 : n[0]; return 1; case 'dom': S.licht = r[0] === 'an' ? domBau(S.D.dom) : null; return 1; case 'werfer': S.werfn = r[0] === 'weg' ? 0 : 1; mach(S, `sieht du werfer ${S.werfn}`); return 1; case 'rakete': if (S.rk === undefined) raketeTick(S, 0); S.rk = n[0]; S.rku = -1; schwerer(S, 1 + (S.D.rakete.voll - 1) * S.rk); return 1; }
}
function reichGilt(S, w, r, n) { switch (w) { case 'brennschluss': return S.rk !== undefined && S.rk <= 0; case 'rakrest': return S.rk !== undefined && S.rk < n[0]; case 'sprengnah': return (S.zahl.versprengt || 0) >= n[0]; case 'unterihm': return S.sm?.n === r[0] && S.sm.nah && !!S.sm.was; } }
/* Kolonnen 1944; die Modelle stehen als TROSS in 10-netzz1943.js */
Object.assign(KOL, { panje: 9, bauern: 30 });

/* ===== ZU FUSS: Wer nichts hört, fühlt =====
   Regeln für einen brennenden Keller und eine Frau ohne Gehör. Alles hängt an stille am Einsatz:
     stille { schlag [von, bis] (Sekunden zwischen zwei Einschlägen, erst nach „schlaege an“), warnt: 'baruth' (wer ihr die Hand drückt, bevor es einschlägt), glas [[x0, y0, x1, y1], …] (dort fliegen Scherben),
       luft: 150 (so viele Sekunden reicht die Luft, erst nach „luft an“), kerzen [[x, y, Schwelle], …] (geht aus, sobald die Luft unter die Schwelle sinkt),
       feuer [{ id, x, y, r, max, w (wächst je Sekunde), an (schon da) }], rauch [{ x0, y0, x1, y1, wenn }] (wer darin steht, hustet, wer kriecht, bekommt Luft),
       pfuetze [x0, y0, x1, y1] (wer hindurchwatet, ist nass),
       zittern [{ id, x, y, takt, wenn, n (Schläge), k (Stärke) }] (etwas klopft oder rauscht; aus der Nähe sieht man, wo, sonst fühlt man es nur unter den Füßen) }
   Sie hört nie etwas: kein Ton im ganzen Einsatz. Was andere sagen, liest sie von den Lippen, also nur nah, im Licht und wenn sie sie ansehen. Fehlende Wörter kommen als Striche.
   Bedingungen: luft .5 (die Luft ist unter der Hälfte) · nass (sie trägt die nasse Decke) · heissnah x y r.
   Anweisungen: schlaege an|aus · luft an|aus|+20 · nass (Decke über den Kopf, 26 Sekunden) · fuehl x y heiss|warm|kuehl|zug|nass|klopft|nichts (der Abdruck ihrer Hand bleibt an der Tür) · stich x y (Stichflamme: Wunde, zurückgeworfen) · tuerauf name [schutt] (der Kasten mit diesem Namen an neunter Stelle ist offen) · gehzu wer x y · brand id (Feuer beginnt) · loesch id · beben k (ein Einschlag gleich nebenan) · schau wer. */
function stilleNeu(S) {
  const D = S.D.stille; if (!D) return; S.si = { b: 0, an: 0, vor: 0, luft: 1, la: 0, nass: 0, hust: 0, hitze: 0, wellen: [], haende: [], aus: {}, f: (D.feuer || []).map(f => ({ ...f, an: f.an ? 1 : 0, t: f.an ? 9 : 0, q: f.an ? f.r : 0 })), z: (D.zittern || []).map((z, i) => ({ t: .4 + i * .3 })) };
  for (const f of S.si.f) S.lichter.push({ art: 'lampe', x: f.x, y: f.y, z: 26, k: 0, k0: 0, r: 230, fl: 1, t: 0, fid: f.id });
  S.lichter.push({ art: 'laterne', wer: 'held', x: S.held.x, y: S.held.y, z: 20, k: .5, k0: .5, r: 190, t: 0 });
  (D.kerzen || []).forEach(([x, y], i) => S.lichter.push({ art: 'lampe', x, y, z: 14 + i * 9, k: .42, k0: .42, r: 210, fl: 1, t: 0, kid: i }));
}
const welle_ = (S, x, y, k) => { S.si.wellen.push({ x, y, k, t: 0 }); fx(S, 'ruettelt', x, y, { k }); };
function einschlag_(S, k, x, y) {
  const h = S.held, Q = S.si, D = S.D.stille; x ??= h.x + zuf2(S) * 420; y ??= h.y - 300 + zuf2(S) * 260; welle_(S, x, y, .5 + k * .5); fx(S, 'putz', h.x, h.y, { k });
  for (const m of gaeste(S)) if (S.t > (m.duckt || 0)) m.druck = 1; if (h.liegt) { Q.gut = (Q.gut || 0) + 1; return; }
  const glas = (D.glas || []).some(q => h.x > q[0] && h.x < q[2] && h.y > q[1] && h.y < q[3]); Q.um = .9; h.liegt = 1; h.druck = 1; S.tut = ''; if (glas || k > .82) treffer(S, h, 1, { a: 0, x: h.x, y: h.y }); regie(S, 'umgeworfen');
}
const warnt_ = S => { const m = S.D.stille.warnt && S.leute.find(q => q.id === S.D.stille.warnt); return m && !m.fort && !m.hin && abst(m, S.held) < 96 && (m.gast ? S.gfolgt : 1) ? m : null; };
function stilleTick(S, E, dt) {
  const Q = S.si, D = S.D.stille, h = S.held; for (const w of Q.wellen) w.t += dt; Q.wellen = Q.wellen.filter(w => w.t < 1.5);
  /* Einschläge: Er hört sie kommen und drückt ihre Hand, sie sieht, wohin */
  if (Q.an) { Q.b -= dt; if (!Q.vor && Q.b < 1.9) { Q.vor = 1; if (warnt_(S)) { Q.druck = 1.9; fx(S, 'druckt', h.x, h.y); regie(S, 'druckt'); } } if (Q.b <= 0) { Q.vor = 0; const [a, b] = D.schlag; Q.b = a + zuf(S) * (b - a); Q.schlaege = (Q.schlaege || 0) + 1; einschlag_(S, .3 + zuf(S) * .6); } }
  if (Q.an && Q.b < .6 && Q.b + dt >= .6) fx(S, 'riesel', h.x, h.y); /* Ohne ihn bleibt ihr nur der Putz, der eine halbe Sekunde vorher rieselt */
  const P = D.pfuetze; if (P && h.x > P[0] && h.x < P[2] && h.y > P[1] && h.y < P[3]) Q.nass = Math.max(Q.nass, 13);
  Q.druck = Math.max(0, (Q.druck || 0) - dt); Q.um = Math.max(0, (Q.um || 0) - dt); Q.nass = Math.max(0, Q.nass - dt);
  for (const f of Q.f) { if (!f.an) continue; f.t += dt; f.q = Math.min(f.max || f.r, Math.max(f.q, Math.min(f.r, f.t * f.r)) + (f.w || 0) * dt); const l = S.lichter.find(l => l.fid === f.id); if (l) l.k0 = Math.min(.95, f.t * .8) * (.5 + f.q / 90); }
  /* Hitze: Die nasse Decke hält eine Weile */
  const nah = Q.f.find(f => f.an && Math.hypot(f.x - h.x, f.y - h.y) < f.q + 9); Q.hitze = klemm(Q.hitze + (nah ? dt * (Q.nass > 0 ? .28 : 1.5) : -dt * .7), 0, 1.2); if (nah && Q.nass > 0) Q.nass = Math.max(0, Q.nass - dt * 1.5);
  if (nah) { const a = Math.atan2(h.y - nah.y, h.x - nah.x); if (!Q.nass && !S.karte.fest(h.x + Math.cos(a) * 5, h.y + Math.sin(a) * 5)) { h.x += Math.cos(a) * 46 * dt; h.y += Math.sin(a) * 46 * dt; } if (Q.hitze > 1) { Q.hitze = .35; treffer(S, h, 1, { a, x: h.x, y: h.y }); regie(S, 'brennt'); } }
  /* Rauch steht oben, die Luft liegt unten */
  Q.rauch = (D.rauch || []).some(q => h.x > q.x0 && h.x < q.x1 && h.y > q.y0 && h.y < q.y1 && (!q.wenn || q.wenn.split(' & ').every(c => wahrheit(S, c)))); if (Q.rauch && h.hoch > 11) { Q.hust += dt * (Q.nass > 0 ? .16 : .34); if (!Q.gehustet || S.t - Q.gehustet > 2.4) { Q.gehustet = S.t; regie(S, 'rauch'); } } else Q.hust = Math.max(0, Q.hust - dt * .4);
  if (Q.hust > 1) { Q.hust = .45; treffer(S, h, 1, { a: 0, x: h.x, y: h.y }); regie(S, 'erstickt'); }
  /* Luft im Keller: Die Kerzen sagen, wie viel noch da ist */
  if (Q.la) { Q.luft = Math.max(0, Q.luft - dt / D.luft * (1 + gaeste(S).length * .012) * (S.tut && !S.tut.startsWith('wand') ? 1.25 : 1)); (D.kerzen || []).forEach((k, i) => { if (Q.luft < k[2] && !Q.aus[i]) { Q.aus[i] = 1; const l = S.lichter.find(l => l.kid === i); if (l) l.aus = 1; fx(S, 'kerzeaus', k[0], k[1]); regie(S, 'kerze' + i); } }); }
  (D.zittern || []).forEach((z, i) => { const q = Q.z[i]; if (z.wenn && !z.wenn.split(' & ').every(c => wahrheit(S, c))) return; q.t -= dt; if (q.t > 0) return; q.n = (q.n || 0) + 1; const d = Math.hypot(z.x - h.x, z.y - h.y); if (q.n >= (z.n || 1)) { q.n = 0; q.t = z.takt; } else q.t = .34; if (d < 170) welle_(S, z.x, z.y, (z.k || .3) * (1.7 - d / 170)); else if (d < 460) welle_(S, h.x, h.y, (z.k || .3) * .55 * (1 - d / 700)); });
  /* Wer mit ihr spricht, den sieht sie an, solange sie steht */
  if (h.v < 6 && !S.tut) { const r = S.rufe.find(r => r.wer !== 'held' && S.t < r.zeit + r.d), m = r && S.leute.find(q => q.id === r.wer && !q.fort); if (m && abst(m, h) < 200) drehe(h, Math.atan2(m.y - h.y, m.x - h.x), dt, 6); }
}
/* Lippen lesen: Wie viel sie versteht, hängt an Abstand, Licht und Blick. Entschieden wird es einmal, wenn der Satz beginnt */
function lippen_(S, m, t) {
  const h = S.held, d = abst(m, h), l = Math.max(m.licht ?? 0, hell(S, m.x, m.y, boden(S, m) + 18)), zu = Math.abs(winkel(Math.atan2(h.y - m.y, h.x - m.x) - m.a)); let s = d < 74 ? 1 : d < 120 ? .72 : d < 185 ? .4 : .08; if (l < .16) s *= .45; if (zu > 1.5 && d > 40) s *= .55; if (h.v > 40 && d > 60) s *= .7;
  if (s > .93 || t[0] === '(') return t; const w = t.split(' '); if (s < .12) return '(Der Mund bewegt sich.)'; let n = 0; const o = w.map((x, i) => (Math.imul(i * 7 + t.length, 2654435761) >>> 0) / 4294967296 < s ? x : (n++, '–')); return n === w.length ? '– – –' : o.join(' ').replace(/(– ){3,}/g, '– – ');
}
function lippenLesen_(S) { for (const r of S.rufe) { if (r.gl || S.t < r.zeit) continue; r.gl = 1; if (r.wer === 'held' || r.hand) continue; const m = S.leute.find(q => q.id === r.wer) || S.leute.find(q => q.trupp === r.wer && da(q)); if (m) r.t = lippen_(S, m, r.t); } }
Object.assign(GERAETWENN, { luft: (S, r) => S.si.luft < +r[0], nass: S => S.si.nass > 0, heissnah: (S, r) => S.si.f.some(f => f.an && Math.hypot(f.x - r[0], f.y - r[1]) < +r[2]), liegt: S => !!S.held.liegt });
Object.assign(GERAETTU, {
  schlaege: (S, r) => { S.si.an = r[0] === 'an' ? 1 : 0; S.si.b = S.D.stille.schlag[0] * .8; S.si.vor = 0; S.si.druck = 0; }, luft: (S, r) => { if (/^[+-]/.test(r[0])) S.si.luft = klemm(S.si.luft + r[0] / S.D.stille.luft, 0, 1); else S.si.la = r[0] === 'an' ? 1 : 0; },
  nass: S => { S.si.nass = 26; fx(S, 'nass', S.held.x, S.held.y); }, fuehl: (S, r) => { S.si.haende = S.si.haende.filter(q => q.x !== +r[0] || q.y !== +r[1]); S.si.haende.push({ x: +r[0], y: +r[1], art: r[2], t: S.t }); fx(S, 'fuehlt', +r[0], +r[1], { was: r[2] }); },
  stich: (S, r) => { const h = S.held, x = +r[0], y = +r[1], a = Math.atan2(h.y - y, h.x - x); fx(S, 'stich', x, y, { a }); welle_(S, x, y, .7); for (let i = 0; i < 9; i++) if (!S.karte.fest(h.x + Math.cos(a) * 5, h.y + Math.sin(a) * 5)) { h.x += Math.cos(a) * 5; h.y += Math.sin(a) * 5; } h.liegt = 1; S.si.um = 1; if (!S.si.nass) treffer(S, h, 1, { a, x, y }); else S.si.nass = Math.max(1, S.si.nass - 12); },
  tuerauf: (S, r) => { const n = S.D.karte.kasten.findIndex(q => q[8] === r[0]), [a, b, c, d] = S.D.karte.kasten[n]; hebe(S, [a - 1, b - 1, c + 1, d + 1, r[1] ? 2 : 0, 0, r[1] ? STOFF.schutt : STOFF.diele], r[1] ? 1 : 0); fx(S, 'tuerauf', (a + c) / 2, (b + d) / 2); if (!r[1]) S.si.auf = [...(S.si.auf || []), n]; },
  gehzu: (S, r) => { const m = S.leute.find(m => m.id === r[0] && !m.fort); if (m) { m.fix = 0; m.pfad = [[+r[1], +r[2], 999]]; m.pi = 0; m.rast = 0; m.rund = 0; m.posten = [+r[1], +r[2]]; m.zustand = 'weg'; } },
  brand: (S, r) => { const f = S.si.f.find(f => f.id === r[0]); f.an = 1; fx(S, 'brandan', f.x, f.y); }, loesch: (S, r) => { const f = S.si.f.find(f => f.id === r[0]); f.an = 0; f.q = 0; const l = S.lichter.find(l => l.fid === f.id); if (l) l.k0 = 0; },
  beben: (S, r) => einschlag_(S, +r[0]), welle: (S, r) => welle_(S, +r[0], +r[1], +r[2] || .5),
});

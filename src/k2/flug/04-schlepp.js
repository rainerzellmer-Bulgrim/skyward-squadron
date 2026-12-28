/* ===== FLIEGEN: Leitstrahl, Schleppseil, Banner, Staffel, Flugblätter, Fahrgäste auf den Beinen =====
   Regeln für die Jahre 1933 bis 1936, ohne Browser lauffähig. Gezeigt wird alles in 14-schleppbild.js.
   Am Flug (D):
     strahl { p [x, y] Platzgrenze, k Kurs, vor m, haupt m }  Landefunkfeuer von Lorenz: Links vom Strahl hört man Punkte, rechts Striche, in der Mitte einen Dauerton. Zwei Einflugzeichen, 3000 und 300 m vor dem Platz
     seil { von name, l m }        Hannes hängt als Segler hinter dieser Maschine am Seil. Zieht es ruckartig an, reißt es; der große Knopf „klinke“ löst es
     zieht { art 'banner'|'sack', l m, w Widerstand in m/s², ab km/h } Hannes zieht etwas hinter sich her. Über „ab“ reißt der Stoff ein
     zettel { n Pakete, ziele { ort: r }, sinkt m/s } Flugblätter: Sie treiben mit dem Wind, so weit, wie sie Zeit haben. Wer das erste Paket hat fallen sehen, kennt die Abdrift
       auf(S)                      nur solange das gilt, liest jemand, was dort ankommt (Ereignis zettelfrueh, wenn nicht)
     gaeste n                      so viele Leute sitzen in der Kabine; laufen sie auf eine Seite, hängt die Maschine
   Fremde Maschinen mit auto „staffel dx dy dh“ halten ihren Platz neben Hannes und machen alles ein wenig später und ein wenig heftiger nach
   Wörter für das Drehbuch — tu: gaeste links|rechts|sitzen|halb · strahl an|aus · klinke (Seil lösen) · seil name l (einhängen) · zettel n (so viele Pakete sind jetzt an Bord) · bandab (das Banner fällt ab)
     wann: aufstrahl 3 (so viele Sekunden am Stück im Dauerton) · vorsig · hauptsig (Einflugzeichen gehört) · seilriss · amseil · unruhe .6 (so sehr schaukelt die Staffel, bei 1 berühren sich zwei) · verteilt ort 2 (so viele Pakete kamen dort an) · pakete 0 (so viele sind höchstens noch da) · bandriss .8 */

/* ----- Leitstrahl: Der Sender steht am hinteren Ende des Platzes, darum wird der Dauerton schmal, je näher man kommt ----- */
const TON_BREIT = 1.3, SENDER_ = 1500;
function strahlTick(S, dt) {
  const q = S.D.strahl, p = S.p; if (!q || S.strahlaus) { S.strahl = null; return; } const k = q.k * RAD, dx = p.x - q.p[0], dy = p.y - q.p[1], l = -(dx * Math.sin(k) + dy * Math.cos(k)), quer = dx * Math.cos(k) - dy * Math.sin(k), ab = Math.atan2(quer, l + SENDER_) / RAD, alt = S.strahl?.l ?? l;
  const art = l < -700 ? '' : Math.abs(ab) < TON_BREIT ? 'dauer' : ab > 0 ? 'striche' : 'punkte'; S.strahl = { l, quer, ab, art }; S.aufs = art === 'dauer' && !p.boden ? (S.aufs || 0) + dt : 0; if (art === 'dauer') S.zahl.dauer = (S.zahl.dauer || 0) + dt;
  const v = q.vor || 3000, h = q.haupt || 300; if (alt > v && l <= v && Math.abs(ab) < 9) er(S, 'vorsig'); if (alt > h && l <= h && Math.abs(ab) < 9) er(S, 'hauptsig'); S.marke = Math.abs(l - v) < 130 && Math.abs(ab) < 9 ? 1 : Math.abs(l - h) < 90 && Math.abs(ab) < 9 ? 2 : 0;
}

/* ----- Am Seil: nur Zug, kein Druck. Wer dem Schlepper nachläuft, bekommt ein loses Seil und danach den Ruck ----- */
function seilTick(S, dt) {
  const c = S.seil; S.schieb = 0; if (!c) return; const q = S.andere[c.von]?.p, p = S.p; if (!q || q.bruch || p.bruch) { S.seil = null; return; } const dx = q.x - p.x, dy = q.y - p.y, dz = hoehe(S, q) - hoehe(S, p), d = Math.hypot(dx, dy, dz) || 1, vor = c.d ?? d; c.d = d; const s = d - c.l, rel = (d - vor) / (dt || 1), a = s > 0 ? lage(s * .5 + rel * .55, 0, 26) : 0, wk = winkel(Math.atan2(dx, dy) - p.k);
  c.zug = misch_(c.zug || 0, a, Math.min(1, dt * 14)); c.lose = s < -3; S.schieb = a * Math.max(0, Math.cos(wk)) * d / Math.max(d, Math.hypot(dx, dy)); if (!p.boden) p.k += wk * Math.min(1, dt * a * .05); S.zahl.zug = Math.max(S.zahl.zug || 0, c.zug); q.kraft = misch_(q.kraft, lage(1 - a * .02, .6, 1), dt);
  if (c.zug > 12 || Math.abs(wk) > 1.1 && s > 0 || dz < -28 || dz > 46) { S.seil = null; S.seilwar = 1; er(S, 'seilriss'); }
}

/* ----- Etwas hinter sich herziehen: Was man schleppt, bremst, und Stoff hält nicht jede Fahrt aus ----- */
function ziehTick(S, dt) {
  const z = S.D.zieht, p = S.p; if (!z || S.ohneband) return; const H = S.spur_ ??= []; S.spurz = (S.spurz || 0) + dt; if (S.spurz > .1) { S.spurz = 0; H.push([p.x, p.y, p.h]); if (H.length > 80) H.shift(); } if (p.boden) return;
  p.v = Math.max(8, p.v - z.w * (p.v / p.m.vs) ** 2 * dt); const u = (p.v * 3.6 - z.ab) / 30; S.bandr = lage((S.bandr || 0) + dt * (u > 0 ? .04 + u * .22 : 0), 0, 1); if (S.bandr >= 1) { S.ohneband = 1; er(S, 'bandweg'); }
}
/* Ort eines Punktes, der l Meter hinter der Maschine auf ihrer Spur hängt: [x, y, h, Kurs] */
function hinten_(S, l) { const H = S.spur_ || [], p = S.p; let x = p.x, y = p.y, h = p.h, r = l; for (let i = H.length - 1; i >= 0; i--) { const [a, b, c] = H[i], d = Math.hypot(a - x, b - y, c - h); if (d >= r && d > .01) { const u = r / d; return [x + (a - x) * u, y + (b - y) * u, h + (c - h) * u, Math.atan2(x - a, y - b)]; } r -= d; x = a; y = b; h = c; } return [x - Math.sin(p.k) * r, y - Math.cos(p.k) * r, h, p.k]; }

/* ----- Staffel führen: Jeder sieht nur, was vor ihm geschieht, und macht es ein wenig später nach. Was vorn ein Wackeln ist, ist hinten ein Schlag ----- */
function spurTick(S, dt) { if (!S.staffel) return; const p = S.p, H = S.sh ??= []; S.shz = (S.shz || 0) + dt; if (S.shz >= .08) { S.shz = 0; H.push([S.t, p.k, p.q, p.h, p.vz]); if (H.length > 60) H.shift(); } S.unruhe = Math.max(0, (S.unruhe || 0) - dt * .12); }
const vorhin = (S, t) => { const H = S.sh; if (!H?.length) return [0, S.p.k, S.p.q, S.p.h, S.p.vz]; for (let i = H.length - 1; i > 0; i--) if (H[i][0] <= t) return H[i]; return H[0]; };
function staffelt(S, n, a, dt) {
  S.staffel = 1; const [dx, dy, dh = 0] = a.auto.n, q = a.p, p = S.p, r = Math.max(1, Math.round(Math.hypot(dx, dy) / 20)), v = vorhin(S, S.t - r * .3), w = 1.5, D = .85; a.e ??= 0; a.ev ??= 0; a.f ??= 0; a.fv ??= 0;
  a.ev += (-w * w * a.e - D * a.ev + (p.q - v[2]) * (9 + 8 * r)) * dt; a.e += a.ev * dt; a.fv += (-w * w * a.f - D * a.fv + (p.vz - v[4]) * (.5 + .4 * r)) * dt; a.f += a.fv * dt; const u = Math.max(Math.abs(a.e) / 9, Math.abs(a.f) / 8); if (u > (S.unruhe || 0)) S.unruhe = u; S.zahl.unruhe = Math.max(S.zahl.unruhe || 0, u * 100);
  const k = v[1], c = Math.cos(k), s = Math.sin(k); q.x = p.x + (dx + a.e) * c + dy * s; q.y = p.y - (dx + a.e) * s + dy * c; q.h = Math.max(4, v[3] + dh + a.f); q.k = k; q.q = v[2] + lage(a.ev * .05, -.5, .5); q.th = p.th + a.fv * .02; q.g = p.g; q.v = p.v; q.vz = p.vz; q.boden = 0; q.dreh = 1; q.an = 1;
  if (u > 1.05 && !S.beruehrt_) { S.beruehrt_ = S.t; S.zahl.beruehrt = (S.zahl.beruehrt || 0) + 1; a.auto = liesAuto(['weg', String(q.x + dx * 40), String(q.y - 1500), '60']); er(S, 'beruehrt', { x: q.x, y: q.y, h: q.h }); } if (S.beruehrt_ && S.t - S.beruehrt_ > 6) S.beruehrt_ = 0;
}

/* ----- Flugblätter ----- */
function zettelTick(S, E, dt) {
  const Z = S.D.zettel, p = S.p; if (!Z) return; S.pakete ??= Z.n; S.blatt ??= []; S.liegtz ??= []; if (E.sack && S.pakete > 0 && S.auto.art === 'los' && !p.boden && !p.bruch) { S.pakete--; const vh = p.v * Math.cos(p.g); S.blatt.push({ x: p.x, y: p.y, h: p.h, x0: p.x, y0: p.y, h0: p.h, vx: Math.sin(p.k) * vh, vy: Math.cos(p.k) * vh, r: 3, t: 0 }); er(S, 'zettel'); }
  for (const b of S.blatt) { b.t += dt; const [wx, wy] = windBei({ ...S.wind, boe: 0 }, b.x, b.y, b.h, b.t), f = Math.min(1, dt * 1.7); b.vx = misch_(b.vx, wx, f); b.vy = misch_(b.vy, wy, f); b.x += b.vx * dt; b.y += b.vy * dt; b.h -= (Z.sinkt || 2.6) * dt; b.r += dt * .75;
    if (b.h <= 0) { b.weg = 1; let da = ''; for (const o in Z.ziele) { const [x, y] = ortVon(S, o); if (weg_(b.x, b.y, x, y) < Z.ziele[o] + b.r * .3) da = o; } S.liegtz.push([b.x, b.y, b.r]); S.drift = [(b.x - b.x0) / b.h0, (b.y - b.y0) / b.h0]; if (da && Z.auf && !Z.auf(S)) er(S, 'zettelfrueh'); else if (da) { S.zahl['zu_' + da] = (S.zahl['zu_' + da] || 0) + 1; S.zahl.zettel = (S.zahl.zettel || 0) + 1; er(S, 'zettelda', { x: b.x, y: b.y, h: 0 }); } else er(S, 'zettelweg', { x: b.x, y: b.y, h: 0 }); } }
  S.blatt = S.blatt.filter(b => !b.weg);
}

/* ----- Fahrgäste, die aufstehen: Vierzehn Leute wiegen eine Tonne, und sie steht dort, wo es etwas zu sehen gibt ----- */
function gaesteTick(S, dt) { const n = S.D.gaeste; if (!n) return; S.gz ??= { ziel: 0, x: Array.from({ length: n }, (_, i) => i % 2 ? .62 : -.62) }; let m = 0; S.gz.x.forEach((x, i) => { const sitz = i % 2 ? .62 : -.62, z = S.gz.ziel ? wurf_(i, 3, S.saat) < (S.gz.halb ? .5 : .93) ? S.gz.ziel * (.8 + .16 * wurf_(i, 5, 1)) : sitz : sitz; S.gz.x[i] = x + lage(z - x, -dt * (.35 + .4 * wurf_(i, 7, 2)), dt * (.35 + .4 * wurf_(i, 7, 2))); m += S.gz.x[i]; }); S.hang = m / n; if (!S.p.boden && !S.p.bruch) S.p.trimm = S.hang * 13 * RAD; }

function schleppTick(S, E, dt) { if (S.D.strahl) strahlTick(S, dt); if (S.D.zieht) ziehTick(S, dt); if (S.staffel) spurTick(S, dt); if (S.D.zettel) zettelTick(S, E, dt); if (S.D.gaeste) gaesteTick(S, dt); if (S.seil && S.er.taste_klinke !== undefined && S.er.taste_klinke > (S.seil.seit || 0)) { S.seil = null; S.seilwar = 1; er(S, 'ausgeklinkt'); } }
function schleppMach(S, w, r, n) {
  switch (w) {
    case 'gaeste': S.gz ??= { ziel: 0, x: Array.from({ length: S.D.gaeste || 0 }, (_, i) => i % 2 ? .62 : -.62) }; if (r[0] === 'halb') S.gz.halb = 1; else { S.gz.ziel = r[0] === 'links' ? -1 : r[0] === 'rechts' ? 1 : 0; S.gz.halb = r[1] === 'halb'; } return 1;
    case 'strahl': S.strahlaus = r[0] === 'aus' ? 1 : 0; return 1; case 'klinke': if (S.seil) { S.seil = null; S.seilwar = 1; er(S, 'ausgeklinkt'); } return 1; case 'seil': S.seil = { von: r[0], l: n[1] || 70, seit: S.t }; return 1; case 'zettel': S.pakete = n[0]; return 1; case 'bandab': S.ohneband = 1; er(S, 'bandab'); return 1;
  }
  return 0;
}
function schleppGilt(S, w, r, n) {
  switch (w) {
    case 'aufstrahl': return (S.aufs || 0) >= n[0]; case 'vorsig': case 'hauptsig': return S.er[w] !== undefined; case 'seilriss': return S.er.seilriss !== undefined; case 'amseil': return !!S.seil; case 'unruhe': return (S.unruhe || 0) >= n[0];
    case 'verteilt': return (S.zahl['zu_' + r[0]] || 0) >= n[1]; case 'pakete': return (S.pakete ?? S.D.zettel?.n ?? 0) <= n[0]; case 'bandriss': return (S.bandr || 0) >= n[0];
  }
  return undefined;
}

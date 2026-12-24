/* ===== ZU FUSS: Drehbuch =====
   Ein Einsatz ist reine Daten:
     { id, name, ort, wann, karte (siehe 00-karte.js), mond [Anfang, Ende, Sekunden], held { x, y }, egon { x, y, blut }, trupps { name: [Mann, …] },
       dinge [{ art, x, y, n, t }], leucht { takt, alarm, b, d }, mg { x, y, z }, stoer { y0, y1, takt }, ablauf [Ereignis, …], rufe { anlass: [Satz, …] },
       szenen { name: Text wie in den Akten } }
   Ereignis { id, wann, tu, oft (nach so vielen Sekunden wieder möglich) }: wann ist eine Liste von Bedingungen, alle müssen gelten, tu eine Liste von Anweisungen, beides als Wörter.
     wann: zeit 5 · seit id 4 · oben 2000 (Hannes ist nördlich davon) · unten 2000 · nah egon 40 · nah x y r · egonnah x y r · egonoben 200 · merk name · nicht name · ruhig · fertig trupp (tot oder geflohen) · war anlass (einmal gemeldet) · zieht
     tu:   sag wer Text · ziel Text · tipp Text · punkt (hier geht es nach einem Scheitern weiter) · blatt name (Szene) · merk name · rein trupp · leucht x0 y0 x y Dauer · granate x y · geh trupp x y · stoer an|aus · aus heim|gefangen
   Szenen setzen Tatsachen; die gelten als Merker (merk). Ins Logbuch kommen nur die, die einen Satz in fakten haben. Was vorher und nachher geschieht, steht in der Akte (Zeile „! name“, siehe kern/03-text.js). */
function wahrheit(S, c) {
  const [w, ...r] = c.split(' '), h = S.held, e = S.egon, n = r.map(Number);
  switch (w) {
    case 'zeit': return S.t >= n[0]; case 'seit': return S.war[r[0]] !== undefined && S.t - S.war[r[0]] >= n[1]; case 'oben': return h.y < n[0]; case 'unten': return h.y > n[0];
    case 'nah': return r[0] === 'egon' ? e.da && !e.fort && abst(h, e) < n[1] : Math.hypot(h.x - n[0], h.y - n[1]) < n[2]; case 'egonnah': return e.da && !e.fort && Math.hypot(e.x - n[0], e.y - n[1]) < n[2];
    case 'egonoben': return e.da && !e.fort && e.y < n[0]; case 'merk': return !!S.w[r[0]]; case 'nicht': return !S.w[r[0]]; case 'ruhig': return !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'); case 'fertig': return !!S.drin[r[0]] && !S.leute.some(m => m.trupp === r[0] && da(m)); case 'war': return S.er[r[0]] !== undefined; case 'zieht': return !!h.zieht;
    default: throw new Error('Bedingung unbekannt: ' + c);
  }
}
function tu(S, a) {
  const i = a.indexOf(' '), w = i < 0 ? a : a.slice(0, i), rest = i < 0 ? '' : a.slice(i + 1), r = rest.split(' '), n = r.map(Number);
  switch (w) {
    case 'sag': S.rufe.push({ wer: r[0], t: rest.slice(r[0].length + 1), zeit: S.t, d: 1.9 + rest.length * .062, wichtig: 1 }); S.rufT = S.t + 1; break;
    case 'ziel': S.ziel = rest; S.zielT = S.t; break; case 'tipp': S.tipps.push(rest); break; case 'merk': S.w[rest] = 1; break; case 'punkt': S.punkt = 1; break; case 'blatt': S.szene = rest; S.held.zieht = S.held.zieht || 0; break;
    case 'rein': S.drin[rest] = 1; for (const m of S.D.trupps[rest]) mannRein(S, m, rest); break;
    case 'leucht': leucht(S, n[0], n[1], n[2], n[3], n[4] || 7.5, n[1] < S.karte.h / 2 ? 'd' : 'b'); break; case 'granate': S.bomben.push({ art: 'granate', x: n[0], y: n[1], z: 0, t: 0, lunte: 1.9 }); fx(S, 'heult', n[0], n[1]); break;
    case 'geh': for (const m of S.leute) if (m.trupp === r[0] && da(m)) { m.pfad = [[n[1], n[2], 2]]; m.pi = 0; if (m.zustand === 'wacht') m.zustand = 'weg'; } break;
    case 'stoer': S.stoer = r[0] === 'an' ? 1.5 : 0; break; case 'aus': S.aus = rest; break;
    default: throw new Error('Anweisung unbekannt: ' + a);
  }
}
const mannRein = (S, m, trupp) => neuerMensch(S, { ki: 1, seite: 'b', id: trupp + S.leute.length, nr: S.leute.length, trupp, merk: 0, mut: 1, sicht: 0, zustand: m.pfad ? 'weg' : 'wacht', mag: WAFFE[m.waffe].mag, granaten: 0, lage: m.pfad ? 'steht' : 'kniet', ...m, a: m.a ?? -1.57, a0: m.a ?? -1.57, pi: 0 });
/* Etwas ist passiert (alarm, wund, gefallen, zieht …): merken, und wer dabei ist, sagt vielleicht etwas dazu */
function regie(S, was) {
  S.er[was] = S.t; const l = S.D.rufe?.[was]; if (!l) return; const n = S.gesagt[was] || 0; if (n >= l.length || S.t - (S.rufE || -9) < 5) return; const m = l[n].match(/^(\w+): (.*)$/); if (m[1] === 'egon' && (S.egon.fort || !S.egon.da)) return;
  S.gesagt[was] = n + 1; S.rufE = S.t; S.rufe.push({ wer: m[1], t: m[2], zeit: S.t + .35, d: 1.9 + m[2].length * .06, wichtig: 1 });
}

function neuerEinsatz(D, saat = 1) {
  const S = { D, karte: new Karte(D.karte), t: 0, r: saat | 0, mond: D.mond[0], leute: [], kugeln: [], bomben: [], lichter: [], laut: [], fx: [], rufe: [], tipps: [], w: {}, er: {}, war: {}, drin: {}, trupps: {}, gesagt: {}, neu: [], schnitte: [], weg: {}, taub: 0, alarme: 0, schuesse: 0, gefallen: 0, geflohen: 0, verschont: 0, lt: D.leucht.takt[0], mgT: 0, stoer: 0, ziel: '', zielT: 0, aus: '', szene: '' };
  S.held = neuerMensch(S, { id: 'held', seite: 'd', druck: .4, mag: 8, vorrat: 8, granaten: 0, verband: 0, takt: 0, ...D.held }); S.held.liegt = 1; S.held.lage = 'liegt'; S.held.hoch = 6;
  S.egon = neuerMensch(S, { id: 'egon', seite: 'd', lage: 'liegt', da: 1, blut: 100, mg: 0, takt: 0, a: 2.2, ...D.egon }); return S;
}
/* Zwischenstand: alles außer Karte und Daten; die Karte entsteht neu und bekommt ihre Einschläge und Schnitte zurück */
const sichere = S => { const { D, karte, held, egon, fx: f, ...o } = S; return JSON.stringify({ ...o, punkt: 0 }); };
function lade(D, txt) {
  const S = { D, karte: new Karte(D.karte), fx: [], ...JSON.parse(txt) }; S.held = S.leute.find(m => m.id === 'held'); S.egon = S.leute.find(m => m.id === 'egon');
  for (const [x, y, r, t, z] of S.neu) S.karte.senke(x, y, r, t, 0, wuerfler(z)); for (const q of S.schnitte) S.karte.schneide(...q); return S;
}

function tick(S, E, dt) {
  if (S.aus || S.szene) return; S.t += dt; const D = S.D, h = S.held; S.taub = Math.max(0, S.taub - dt); S.mond = misch(D.mond[0], D.mond[1], klemm(S.t / D.mond[2], 0, 1));
  lichtTick(S, dt); heldTick(S, E, dt); egonTick(S, dt);
  for (const m of S.leute) if (m.ki && da(m)) gegnerTick(S, m, dt); else if (m.tot) m.hoch += (4 - m.hoch) * Math.min(1, dt * 6);
  for (const a of S.leute) if (a.ki && da(a) && !a.fix) for (const b of S.leute) if (b !== a && b.ki && da(b)) { const d = abst(a, b); if (d < 24 && d > .1) { const s = (24 - d) * dt * 1.6; if (!S.karte.fest(a.x + (a.x - b.x) / d * s, a.y + (a.y - b.y) / d * s)) { a.x += (a.x - b.x) / d * s; a.y += (a.y - b.y) / d * s; } } }
  kugelTick(S, dt); bombeTick(S, dt); for (const q of S.laut) q.t += dt; S.laut = S.laut.filter(q => q.t < 1);
  /* Fundstücke */
  D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; if (Math.hypot(q.x - h.x, q.y - h.y) < 24) { S.weg[i] = 1; if (q.art === 'mg') S.egon.mg = q.n; else if (q.art === 'magazin') h.vorrat += q.n; else h[q.art] = (h[q.art] || 0) + (q.n || 1); S.tipps.push(q.t); fx(S, 'fund', q.x, q.y); regie(S, 'fund_' + q.art); } });
  /* Leuchtkugeln: von beiden Seiten, bei Alarm öfter. Nie zwei auf einmal */
  if (!S.lichter.some(q => q.art === 'leucht')) S.lt -= dt; if (S.lt <= 0) { const L = D.leucht, kampf = S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'), [a, b] = kampf ? L.alarm : L.takt; S.lt = a + zuf(S) * (b - a); const d = zuf(S) < h.y / S.karte.h ? 'b' : 'd', y0 = L[d]; leucht(S, klemm(h.x + zuf2(S) * 260, 40, S.karte.w - 40), y0, klemm(h.x + zuf2(S) * 190, 30, S.karte.w - 30), h.y + (d === 'b' ? 1 : -1) * (30 + zuf(S) * 150), 6.5 + zuf(S) * 2.5, d); }
  /* Das schwere MG im englischen Graben: Wer im Licht der Leuchtkugel steht, ist sein Ziel */
  if (D.mg) { const M = D.mg, z = S.karte.z(h.x, h.y), an = leuchtet(S) && !h.tot && h.hoch > 12 && (h.licht || 0) > .3 && S.karte.frei(M.x, S.karte.h - 2, z + M.z, h.x, h.y, z + h.hoch * .85); S.mgT = klemm(S.mgT + (an ? dt : -dt * .7), 0, 1.4); if (S.mgT > 1.1 && !S.mgS) { S.mgS = 16; S.mgN = 0; S.mgW = S.mgL > S.t - 14 ? 0 : (zuf(S) < .5 ? -1 : 1) * .085; S.mgL = S.t; regie(S, 'mg'); } // die erste Garbe geht vorbei
    if (S.mgS) { S.mgN -= dt; if (S.mgN <= 0) { S.mgN = .1; S.mgS--; const x = M.x, y = S.karte.h + 120, a = Math.atan2(h.y - y, h.x - x) + (S.mgW || 0) + zuf2(S) * .05, d = Math.hypot(h.x - x, h.y - y), r = Math.max(0, d - 330), X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; S.kugeln.push({ x: X, y: Y, z: z + 22 + zuf2(S) * 5, a, vz: -V0 * .012, rest: 900, von: 'mg', seite: 'b', w: 2, nah: [] }); fx(S, 'mgfern', x, y); } } }
  /* Störfeuer */
  if (S.stoer) { S.stoer -= dt; if (S.stoer <= 0) { const [a, b] = D.stoer.takt; S.stoer = a + zuf(S) * (b - a); const w = zuf(S) * 6.28, r = 95 + zuf(S) * 150; tu(S, `granate ${Math.round(klemm(h.x + Math.cos(w) * r, 40, S.karte.w - 40))} ${Math.round(klemm(h.y - 60 + Math.sin(w) * r, D.stoer.y0, D.stoer.y1))}`); } }
  for (const q of D.ablauf) if ((S.war[q.id] === undefined || q.oft && S.t - S.war[q.id] > q.oft) && q.wann.every(c => wahrheit(S, c))) { S.war[q.id] = S.t; for (const a of q.tu) tu(S, a); if (S.aus || S.szene) return; }
}

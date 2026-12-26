/* ===== ZU FUSS: Drehbuch =====
   Ein Einsatz ist reine Daten:
     { id, name, ort, wann, karte (siehe 00-karte.js), mond [Anfang, Ende, Sekunden], held { x, y }, egon { x, y, blut }, trupps { name: [Mann, …] },
       dinge [{ art, x, y, n, t }], leucht { takt, alarm, b, d }, mg { x, y, z }, stoer { y0, y1, takt }, ablauf [Ereignis, …], rufe { anlass: [Satz, …] },
       szenen { name: Text wie in den Akten }, ausgaenge [Marken in der Szene], tafel { ausgang: [Titel, Satz] } (hält an und bietet einen neuen Versuch an), ende { y, t } (Ziel für die Meterzahl oben), bericht(S, w, aus) }
     Ohne Waffe (ohne: 1): Rechter Daumen wirft Kohle statt zu schießen, Entdeckte werden gejagt und gefasst (Ausgang gefasst). tarn: 1 heißt, dass aufrechtes Gehen kaum auffällt, scharf (sonst 1), wie genau die Leute hinsehen. Dazu:
       arbeit [{ id, x, y, r, dauer, takt, laut, knopf, wenn, licht }] (was Hannes mit den Händen tut, siehe 01-regeln.js), brav: 1 (nur gehen: kein Hinlegen, kein Werfen, das Gefolge bleibt immer dabei), wurf { n Name, nie: 1 } (was er wirft; mit nie wirft er nicht, sondern verbraucht es bei der Arbeit), tag: 1 (heller Tag, man sieht Leute von Weitem), sonne: 1 (warmes Licht statt Mondlicht), fang (Ausgang, wenn ihn jemand greift), Leute mit bleibt: 1 (Posten, der nicht nachläuft, sondern Leuchtkugeln schießt), fried: 1 (sieht und tut nichts), deckt: 1 (zwischen dreien davon fällt man nicht auf) oder geht: 1 (verschwindet am Ende seines Wegs),
       lampen [[x, y, Höhe, Kraft, Reichweite, flackert]], winden [[x, y, Reichweite, Ruhe, Lauf]] (Lärm, der Schritte schluckt), mit { id, x, y } ein Begleiter, der in Hannes' Spur geht, rufen { anlass: [Ruf, …] };
       Leute in trupps mit tracht (siehe TRACHT) und licht: 1 (trägt eine Laterne). leucht, mg, stoer und egon dürfen dann fehlen.
   Ereignis { id, wann, tu, oft (nach so vielen Sekunden wieder möglich) }: wann ist eine Liste von Bedingungen, alle müssen gelten, tu eine Liste von Anweisungen, beides als Wörter.
     wann: zeit 5 · seit id 4 · oben 2000 (Hannes ist nördlich davon) · unten 2000 · nah egon 40 · nah x y r · egonnah x y r · egonoben 200 · merk name · nicht name · ruhig · fertig trupp (tot oder geflohen) · war anlass (einmal gemeldet) · zieht · mitnah x y r · folgt (der Begleiter geht mit) · winde n (läuft gerade) · getan arbeit · tut arbeit, nichttut arbeit (er ist gerade dabei) · fertige n (so viele Arbeiten sind getan) · gesehen (jemand jagt dich) · zahl n · heil n · gefolge n · fort wer (weggebracht) · gefolgenah x y r (siehe 04-lagen.js)
     tu:   sag wer Text · ziel Text · tipp Text · punkt (hier geht es nach einem Scheitern weiter) · blatt name (Szene) · merk name · vergiss name · rein trupp · leucht x0 y0 x y Dauer · granate x y · geh trupp x y · stoer an|aus · mit folgt|wartet|weg · mitgeh x y (danach wartet er) · lampe n an|aus · fort trupp · frieden trupp|alle (niemand sucht mehr, auch wer erst noch kommt) · tracht wer name · winde n aus · lass arbeit (er hört damit auf und fängt später von vorn an) · last trupp (zieht eine Zeltbahn hinter sich her) · ende y Text oder ende x,y Text (neues Ziel für die Meterzahl) · setz x y · zaehl an|aus|+20|halt 15 · kommt gruppe x y · zug folgt|wartet|hin x y · brennt n · hinlegen|auf trupp · egon da · mond n · aus heim|gefangen
   Szenen setzen Tatsachen; die gelten als Merker (merk). Ins Logbuch kommen nur die, die einen Satz in fakten haben. Was vorher und nachher geschieht, steht in der Akte (Zeile „! name“, siehe kern/03-text.js). */
function wahrheit(S, c) {
  const [w, ...r] = c.split(' '), h = S.held, e = S.egon, n = r.map(Number);
  switch (w) {
    case 'zeit': return S.t >= n[0]; case 'seit': return S.war[r[0]] !== undefined && S.t - S.war[r[0]] >= n[1]; case 'oben': return h.y < n[0]; case 'unten': return h.y > n[0];
    case 'nah': return r[0] === 'egon' ? e.da && !e.fort && abst(h, e) < n[1] : Math.hypot(h.x - n[0], h.y - n[1]) < n[2]; case 'egonnah': return e.da && !e.fort && Math.hypot(e.x - n[0], e.y - n[1]) < n[2];
    case 'egonoben': return e.da && !e.fort && e.y < n[0]; case 'merk': return !!S.w[r[0]]; case 'nicht': return !S.w[r[0]]; case 'ruhig': return !S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'); case 'fertig': return !!S.drin[r[0]] && !S.leute.some(m => m.trupp === r[0] && da(m)); case 'war': return S.er[r[0]] !== undefined; case 'zieht': return !!h.zieht;
    case 'getan': return S.getan[r[0]] !== undefined; case 'tut': return S.tut === r[0]; case 'nichttut': return S.tut !== r[0]; case 'fertige': return Object.keys(S.getan).length >= n[0]; case 'mitnah': return !!S.mit && !S.mit.fort && Math.hypot(S.mit.x - n[0], S.mit.y - n[1]) < n[2]; case 'folgt': return !!S.mit?.folgt; case 'winde': return !!S.wi?.[n[0]].an; case 'gesehen': return S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf');
    case 'zahl': return !!S.z && S.z.n >= n[0]; case 'heil': return (S.heil || 0) >= n[0]; case 'fort': return S.leute.some(m => m.id === r[0] && m.fort && !m.heil); case 'gefolge': return gaeste(S).length >= n[0]; case 'gefolgenah': return gaeste(S).some(m => Math.hypot(m.x - n[0], m.y - n[1]) < n[2]);
    case 'beschattet': return schatten_(S).length > 0; case 'allein': return !schatten_(S).length; case 'schattennah': return schatten_(S).some(e => e.was === 'folgt' && abst(e, h) < n[0]);
    default: throw new Error('Bedingung unbekannt: ' + c);
  }
}
function tu(S, a) {
  const i = a.indexOf(' '), w = i < 0 ? a : a.slice(0, i), rest = i < 0 ? '' : a.slice(i + 1), r = rest.split(' '), n = r.map(Number);
  switch (w) {
    case 'sag': if (S.leute.find(m => m.id === r[0])?.fort) break; S.rufe.push({ wer: r[0], t: rest.slice(r[0].length + 1), zeit: S.t, d: 1.9 + rest.length * .062, wichtig: 1 }); S.rufT = S.t + 1; break;
    case 'ziel': S.ziel = rest; S.zielT = S.t; break; case 'tipp': S.tipps.push(rest); break; case 'merk': S.w[rest] = 1; break; case 'vergiss': delete S.w[rest]; break; case 'punkt': S.punkt = 1; break; case 'blatt': S.szene = rest; S.held.zieht = S.held.zieht || 0; break;
    case 'rein': S.drin[rest] = 1; for (const m of S.D.trupps[rest]) mannRein(S, m, rest); break;
    case 'leucht': leucht(S, n[0], n[1], n[2], n[3], n[4] || 7.5, n[1] < S.karte.h / 2 ? 'd' : 'b'); break; case 'granate': S.bomben.push({ art: 'granate', x: n[0], y: n[1], z: 0, t: 0, lunte: 1.9 }); fx(S, 'heult', n[0], n[1]); break;
    case 'geh': for (const m of S.leute) if (m.trupp === r[0] && da(m)) { m.pfad = [[n[1], n[2], 2]]; m.pi = 0; m.rast = 0; m.rund = 0; m.posten = [n[1], n[2]]; if (m.zustand === 'wacht') m.zustand = 'weg'; } break;
    case 'stoer': S.stoer = r[0] === 'an' ? 1.5 : 0; break; case 'aus': S.aus = rest; break;
    case 'lass': S.tut = ''; if (S.werk) delete S.werk[rest]; break; case 'mit': { const m = S.mit; m.folgt = rest === 'folgt' ? 1 : 0; m.ziel = null; if (m.folgt) S.spur = []; if (rest === 'weg') m.fort = 1; break; } case 'mitgeh': S.mit.folgt = 0; S.mit.ziel = [n[0], n[1]]; break;
    case 'lampe': S.lichter.filter(q => q.art === 'lampe')[n[0]].aus = r[1] === 'aus' ? 1 : 0; break; case 'winde': Object.assign(S.wi[n[0]], { an: 0, zu: 1 }); fx(S, 'lageaus', 0, 0); break; case 'last': for (const m of S.leute) if (m.trupp === r[0]) m.last = 1; break; case 'ende': S.ende = { x: r[0].includes(',') ? +r[0].split(',')[0] : undefined, y: +r[0].split(',').at(-1), t: rest.slice(r[0].length + 1) }; break; case 'fort': for (const m of S.leute) if (m.trupp === r[0]) m.fort = 1; break;
    case 'frieden': if (rest === 'alle') S.frieden = 1; for (const m of S.leute) if (m.ki && (rest === 'alle' || m.trupp === rest)) { m.fried = 1; m.merk = 0; if (['kampf', 'horch', 'such'].includes(m.zustand)) m.zustand = m.pfad ? 'weg' : 'wacht'; } break; case 'tracht': S.leute.find(m => m.id === r[0]).tracht = r[1]; break;
    case 'zeig': for (const m of S.leute) if (m.id === rest) m.offen = 1; break; case 'verdacht': for (const m of schatten_(S)) m.arg = klemm((m.arg || 0) + n[0], 0, .95); break; case 'abhaengen': for (const m of schatten_(S)) verliert_(S, m); break; case 'streif': { const m = S.leute.find(q => q.id === r[0]); if (m?.was === 'weg') Object.assign(m, { x: n[1], y: n[2], zl: [n[3], n[4]], wd: 0 }); break; } case 'donner': S.donner = S.t; blitz(S, S.held.x + zuf2(S) * 200, S.held.y - 160, 60, 1.1, 700, .22); fx(S, 'donner', S.held.x, S.held.y); break;
    case 'setz': { spitzelTuer(S, n[0], n[1]); const h = S.held; h.x = n[0]; h.y = n[1]; h.liegt = 0; for (const m of gaeste(S)) if (S.gfolgt && !m.hin) { m.x = n[0] + (m.nr % 2 ? 9 : -9); m.y = n[1] + 5; } if (S.gspur) { S.gab = (S.gab || 0) + S.gspur.length; S.gspur = [[n[0], n[1], 0]]; for (const m of gaeste(S)) delete m.sp; } S.kugeln = []; fx(S, 'setz', n[0], n[1]); break; }
    case 'zaehl': if (r[0] === 'halt') S.z.halt = n[1]; else if (r[0] === 'an') S.z.an = 1; else if (r[0] === 'aus') S.z.an = 0; else S.z.n = Math.min(S.D.zaehl.bis - 1, S.z.n + n[0]); break; case 'kommt': kommt(S, r[0], n[1], n[2]); break; case 'brennt': brennt(S, n[0]); break; case 'mond': S.mond_ = n[0]; break;
    case 'zug': if (r[0] === 'hin') { for (const m of gaeste(S)) if (abst(m, S.held) < 330) m.hin = [n[1] + (m.nr % 5 - 2) * 13, n[2] + (m.nr % 3 - 1) * 13]; } else S.gfolgt = r[0] === 'folgt' ? 1 : 0; break; case 'egon': if (r[0] === 'da') S.egon.da = 1; else { S.egon.fort = 1; S.held.zieht = 0; } break;
    case 'hinlegen': case 'auf': for (const m of S.leute) if (m.trupp === rest) { m.liegt = w === 'hinlegen' ? 1 : 0; if (m.liegt) { m.a += zuf2(S) * .9; m.pfad = null; m.zustand = 'wacht'; } } break;
    default: throw new Error('Anweisung unbekannt: ' + a);
  }
}
const mannRein = (S, m, trupp) => { const e = neuerMensch(S, { ki: 1, seite: 'b', id: trupp + S.leute.length, nr: S.leute.length, trupp, merk: 0, mut: 1, sicht: 0, zustand: m.pfad ? 'weg' : 'wacht', mag: WAFFE[m.waffe].mag, granaten: 0, lage: m.pfad || S.D.ohne ? 'steht' : 'kniet', posten: [m.x, m.y], ...m, a: m.a ?? -1.57, a0: m.a ?? -1.57, pi: 0 }); if (S.frieden) e.fried = 1; if (m.licht) { delete e.licht; S.lichter.push({ art: 'laterne', wer: e.id, x: e.x, y: e.y, z: 15, k: .6, k0: .6, r: 175, t: 0 }); } };
/* Etwas ist passiert (alarm, wund, gefallen, zieht …): merken, und wer dabei ist, sagt vielleicht etwas dazu */
function regie(S, was) {
  S.er[was] = S.t; const l = S.D.rufe?.[was]; if (!l) return; const n = S.gesagt[was] || 0; if (n >= l.length || S.t - (S.rufE || -9) < 5) return; const m = l[n].match(/^(\w+): (.*)$/); if (m[1] === 'egon' && (S.egon.fort || !S.egon.da)) return;
  S.gesagt[was] = n + 1; S.rufE = S.t; S.rufe.push({ wer: m[1], t: m[2], zeit: S.t + .35, d: 1.9 + m[2].length * .06, wichtig: 1 });
}

function neuerEinsatz(D, saat = 1) {
  const S = { D, karte: new Karte(D.karte), t: 0, r: saat | 0, mond: D.mond[0], leute: [], kugeln: [], bomben: [], lichter: [], laut: [], fx: [], rufe: [], tipps: [], w: {}, er: {}, war: {}, drin: {}, trupps: {}, gesagt: {}, neu: [], schnitte: [], weg: {}, taub: 0, alarme: 0, schuesse: 0, gefallen: 0, geflohen: 0, verschont: 0, lt: D.leucht ? D.leucht.takt[0] : 0, mgT: 0, stoer: 0, getan: {}, werk: {}, tut: '', ziel: '', zielT: 0, aus: '', szene: '' };
  S.held = neuerMensch(S, { id: 'held', seite: 'd', druck: .4, mag: 8, vorrat: 8, granaten: 0, verband: 0, takt: 0, ...D.held }); if (!D.tarn) { S.held.liegt = 1; S.held.lage = 'liegt'; S.held.hoch = 6; }
  S.egon = neuerMensch(S, { id: 'egon', seite: 'd', lage: 'liegt', da: D.egon ? 1 : 0, fort: D.egon ? 0 : 1, blut: 100, mg: 0, takt: 0, a: 2.2, ...D.egon });
  if (D.ohne) { Object.assign(S.held, { mag: 0, vorrat: 0, kohle: D.ohne > 1 ? D.ohne : 3 }); for (const [x, y, z, k, r, fl] of D.lampen || []) S.lichter.push({ art: 'lampe', x, y, z, k, k0: k, r, fl, t: 0 }); if (D.winden) S.wi = D.winden.map(w => ({ an: 0, t: w[3] * .6 })); if (D.mit) { S.mit = neuerMensch(S, { seite: 'd', leise: 1, folgt: 1, ...D.mit }); S.spur = []; } }
  lagenNeu(S); return S;
}
/* Der Begleiter geht in der Spur, die Hannes gelegt hat, und legt sich hin, wenn der sich hinlegt */
function mitTick(S, dt) {
  const m = S.mit, h = S.held; if (!m || m.fort) return; const p = S.spur, l = p.at(-1); if (!l || Math.hypot(l[0] - h.x, l[1] - h.y) > 11) p.push([h.x, h.y]); if (p.length > 90) p.shift(); let z = null, v = 0, d = abst(m, h);
  if (m.ziel) { z = m.ziel; v = 34; if (Math.hypot(z[0] - m.x, z[1] - m.y) < 9) { m.ziel = null; z = null; } } else if (m.folgt && d > 40) { while (p.length > 1 && Math.hypot(p[0][0] - m.x, p[0][1] - m.y) < 12) p.shift(); z = p[0]; v = Math.min(100, 26 + (d - 40) * 1.6); if (h.liegt) v = Math.min(v, 32); if (d > 420) { m.x = p[Math.max(0, p.length - 5)][0]; m.y = p[Math.max(0, p.length - 5)][1]; } }
  m.lage = h.liegt && m.folgt ? 'liegt' : v || !m.folgt ? 'steht' : 'kniet'; m.hoch += ((m.lage === 'liegt' ? 6 : m.lage === 'kniet' ? 15 : 20) - m.hoch) * Math.min(1, dt * 8);
  if (z) { const a = Math.atan2(z[1] - m.y, z[0] - m.x); drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); } else { m.v *= Math.max(0, 1 - dt * 10); drehe(m, Math.atan2(h.y - m.y, h.x - m.x), dt, 2); } m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch);
}
/* Zwischenstand: alles außer Karte und Daten; die Karte entsteht neu und bekommt ihre Einschläge und Schnitte zurück */
const sichere = S => { const { D, karte, held, egon, mit, fx: f, ...o } = S; return JSON.stringify({ ...o, punkt: 0 }); };
function lade(D, txt) {
  const S = { D, karte: new Karte(D.karte), fx: [], ...JSON.parse(txt) }; S.held = S.leute.find(m => m.id === 'held'); S.egon = S.leute.find(m => m.id === 'egon'); if (D.mit) S.mit = S.leute.find(m => m.id === D.mit.id);
  for (const [x, y, r, t, z] of S.neu) S.karte.senke(x, y, r, t, 0, wuerfler(z)); for (const q of S.schnitte) S.karte.schneide(...q); return S;
}

function tick(S, E, dt) {
  if (S.aus || S.szene) return; if (S.D.brav) E.runter = E.zug = E.zielt = E.schuss = 0; S.t += dt; const D = S.D, h = S.held; S.taub = Math.max(0, S.taub - dt); S.mond = S.mond_ ?? misch(D.mond[0], D.mond[1], klemm(S.t / D.mond[2], 0, 1));
  lichtTick(S, dt); if (S.wi) windeTick(S, dt); heldTick(S, E, dt); egonTick(S, dt); mitTick(S, dt); lagenTick(S, dt);
  for (const m of S.leute) if (m.ki && da(m)) gegnerTick(S, m, dt); else if (m.tot) m.hoch += (4 - m.hoch) * Math.min(1, dt * 6);
  for (const a of S.leute) if (a.ki && da(a) && !a.fix) for (const b of S.leute) if (b !== a && b.ki && da(b)) { const d = abst(a, b); if (d < 24 && d > .1) { const s = (24 - d) * dt * 1.6; if (!S.karte.fest(a.x + (a.x - b.x) / d * s, a.y + (a.y - b.y) / d * s)) { a.x += (a.x - b.x) / d * s; a.y += (a.y - b.y) / d * s; } } }
  kugelTick(S, dt); bombeTick(S, dt); for (const q of S.laut) q.t += dt; S.laut = S.laut.filter(q => q.t < 1);
  /* Fundstücke */
  D.dinge.forEach((q, i) => { if (S.weg[i] || q.wenn && !wahrheit(S, q.wenn)) return; if (Math.hypot(q.x - h.x, q.y - h.y) < 24) { S.weg[i] = 1; if (q.art === 'mg') S.egon.mg = q.n; else if (q.art === 'magazin') h.vorrat += q.n; else h[q.art] = (h[q.art] || 0) + (q.n || 1); S.tipps.push(q.t); fx(S, 'fund', q.x, q.y); regie(S, 'fund_' + q.art); } });
  /* Leuchtkugeln: von beiden Seiten, bei Alarm öfter. Nie zwei auf einmal */
  if (D.leucht && !S.lichter.some(q => q.art === 'leucht')) S.lt -= dt; if (D.leucht && S.lt <= 0) { const L = D.leucht, kampf = S.leute.some(m => m.ki && da(m) && m.zustand === 'kampf'), [a, b] = kampf ? L.alarm : L.takt; S.lt = a + zuf(S) * (b - a); const d = zuf(S) < h.y / S.karte.h ? 'b' : 'd', y0 = L[d]; leucht(S, klemm(h.x + zuf2(S) * 260, 40, S.karte.w - 40), y0, klemm(h.x + zuf2(S) * 190, 30, S.karte.w - 30), h.y + (d === 'b' ? 1 : -1) * (30 + zuf(S) * 150), 6.5 + zuf(S) * 2.5, d); }
  /* Das schwere MG im englischen Graben: Wer im Licht der Leuchtkugel steht, ist sein Ziel */
  if (D.mg) { const M = D.mg, z = S.karte.z(h.x, h.y), an = leuchtet(S) && !h.tot && h.hoch > 12 && (h.licht || 0) > .3 && S.karte.frei(M.x, M.oben ? 2 : S.karte.h - 2, z + M.z, h.x, h.y, z + h.hoch * .85); S.mgT = klemm(S.mgT + (an ? dt : -dt * .7), 0, 1.4); if (S.mgT > 1.1 && !S.mgS) { S.mgS = 16; S.mgN = 0; S.mgW = S.mgL > S.t - 14 ? 0 : (zuf(S) < .5 ? -1 : 1) * .085; S.mgL = S.t; regie(S, 'mg'); } // die erste Garbe geht vorbei
    if (S.mgS) { S.mgN -= dt; if (S.mgN <= 0) { S.mgN = .1; S.mgS--; const x = M.x, y = M.oben ? -120 : S.karte.h + 120, a = Math.atan2(h.y - y, h.x - x) + (S.mgW || 0) + zuf2(S) * .05, d = Math.hypot(h.x - x, h.y - y), r = Math.max(0, d - 330), X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; S.kugeln.push({ x: X, y: Y, z: z + 22 + zuf2(S) * 5, a, vz: -V0 * .012, rest: 900, von: 'mg', seite: 'b', w: 2, nah: [] }); fx(S, 'mgfern', x, y); } } }
  /* Störfeuer */
  if (S.stoer) { S.stoer -= dt; if (S.stoer <= 0) { const [a, b] = D.stoer.takt; S.stoer = a + zuf(S) * (b - a); const w = zuf(S) * 6.28, r = 95 + zuf(S) * 150; tu(S, `granate ${Math.round(klemm(h.x + Math.cos(w) * r, 40, S.karte.w - 40))} ${Math.round(klemm(h.y - 60 + Math.sin(w) * r, D.stoer.y0, D.stoer.y1))}`); } }
  for (const q of D.ablauf) if ((S.war[q.id] === undefined || q.oft && S.t - S.war[q.id] > q.oft) && q.wann.every(c => wahrheit(S, c))) { S.war[q.id] = S.t; for (const a of q.tu) tu(S, a); if (S.aus || S.szene) return; }
}

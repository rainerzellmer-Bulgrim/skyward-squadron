/* ===== FLIEGEN: Drehbuch =====
   Ein Flug ist reine Daten:
     { id, name, ort, wann, karte (Name aus 05-karten.js), zeit (Jahreszeit), dazu [Dinge zusätzlich zur Karte], kalk (Kreidezeichen), sonne, wind { w, a wohin in Grad, boe }, orte { name: [x, y] },
       masch, start { x, y, k Grad, h, v }, leute [{}, …] wer drinsitzt, zufuss 1 (kein Flug, Hannes läuft), andere { name: { m, x, y, k, h, auto } } fremde Maschinen (bei [rechts, vorn, höher] statt x y k h: erscheint neben Hannes), figuren { name: { x, y, k, art } } Menschen am Boden (an 'du' und dx dy dz statt x y: hängt an der Maschine),
       kreis [x, y, r] Zielkreis für Säcke, saecke n, pumpe Sekunden (Handpumpe für den Benzindruck), kolonne { p Straße, v, von, teile(S) } (Teile stehen in KOL, lauf sind Fliehende ohne Ordnung), rauch [[x, y], …] Rauch aus Schornsteinen, helfer(S) wer mit „sag helfer“ gemeint ist, init(S, Zufall), takt(S, dt), ablauf [Ereignis, …], szenen { name: Text wie in den Akten }, tipps { name: [Finger, Tastatur] },
       fuer(L) liefert Änderungen je nach Leben: L.stn Station, L.hat(Tatsache), L.kennt(Person), L.w Werte }
   Ereignis { id, wann, tu, oft }: wann ist eine Liste von Bedingungen, alle müssen gelten, tu eine Liste von Anweisungen, beides als Wörter.
     wann: zeit 5 · seit id 4 · hoch 50 · tief 5 · nah ort 200 · fern ort 200 · luft · boden · steht · schnell 10 · bruch · an · aus · merk x · nicht x · war ereignis · taste name · runde ort 1.5 (so oft herumgeflogen) · blickt ort · fertig (die Hilfe hat ihren Weg geflogen)
           zahl name 3 · weniger name 3 · kehre -90 (seit umlauf um so viele Grad gedreht, minus heißt links) · grund roggen hafer (was unter dir liegt) · frisch ereignis 2 (vor höchstens so vielen Sekunden) · andernah name ort r · andertief name 4 · figur name ort r · gegen 1 (Wind von vorn) · quer 20 (Schräglage) · rechtsab|linksab ort ort 300 (so weit neben der Linie vom ersten zum zweiten) · allein
     tu:   sag wer Text · ziel Text · tipp Name oder Text · punkt (hier geht es nach einem Fehler weiter) · blatt name · merk x · knopf name TEXT · knopf weg · zeig ort Text · zeig weg · auto … · motor aus|an|stirbt|spuckt 3 · wind w a boe · zahl name 1
           sprung x y h k Text (Schnitt: schwarz, dann dort) · rein name (fremde Maschine) · anderauto name … · geh name x y [Tempo] · ton name · umlauf (Runden neu zählen) · schau name|weg (Hannes dreht den Kopf dorthin, zu Fuß) · sicht m (Dunst, 0 wie am Anfang) · ohnegas [weg] · figurbei name bei dx dy · kurs 25|weg (Messingmarke am Kompass) · hell .7 (Dämmerung) · besatzung raus|rein (die Sitze sind leer) · kamera 200 .6 .8|weg (um so viele Grad herum, so viel näher, so viel flacher) · lampen an|aus (nur wenn am Flug lampenaus steht) · aus name
     Luftkampf, Abwehrfeuer, Bomben, Beobachten: Wörter und Felder oben in 04-kampf.js
     karte name (andere Landkarte, gleich danach ein sprung; am Flug karten { name: { karte, zeit, dazu, … } }) · sieht wer feld wert (Aussehen ändert sich, etwa: sieht du riss 1) · trimm grad (sie hängt zur Seite) · lahm .5 (Querruder greift nur noch so weit)
     auto (wer sonst fliegt): weg x y h x y h … · kreis x y r h · land x y kurs · halt · los (Hannes hat das Steuer) · sturz · kunst x y h · schueler (fliegt, wie schueler(S, p, a) am Flug es sagt)
   Am Flug dazu: wolken [[x, y, h, r, n], …] Wolkenhaufen (n Ballen) */
const ZAHL_ = /^-?\d/;
function ortVon(S, n) { const o = S.D.orte?.[n]; if (o) return o; if (n === 'du') return [S.p.x, S.p.y]; const a = S.andere[n]?.p || S.figuren[n]; if (a) return [a.x, a.y]; if (S.D.figuren?.[n] || S.D.andere?.[n]) return [1e6, 1e6]; throw new Error('Ort unbekannt: ' + n); }
const weg_ = (a, b, x, y) => Math.hypot(a - x, b - y);
function gilt(S, c) {
  const [w, ...r] = c.split(' '), p = S.p, n = r.map(Number);
  switch (w) {
    case 'zeit': return S.t >= n[0]; case 'seit': return S.war[r[0]] !== undefined && S.t - S.war[r[0]] >= n[1]; case 'hoch': return p.h > n[0]; case 'tief': return p.h < n[0]; case 'nah': return weg_(p.x, p.y, ...ortVon(S, r[0])) < n[1]; case 'fern': return weg_(p.x, p.y, ...ortVon(S, r[0])) > n[1];
    case 'luft': return !p.boden && !p.bruch; case 'boden': return !!p.boden && !p.bruch; case 'steht': return !!p.boden && !p.bruch && (p.rollt || 0) < .6; case 'schnell': return p.rollt > n[0]; case 'bruch': return !!p.bruch; case 'an': return !!p.an; case 'aus': return !p.an; case 'merk': return !!S.w[r[0]]; case 'nicht': return !S.w[r[0]]; case 'war': return S.er[r[0]] !== undefined;
    case 'frisch': return S.er[r[0]] !== undefined && S.t - S.er[r[0]] <= n[1]; case 'taste': return S.er['taste_' + r[0]] !== undefined; case 'runde': return Math.abs(S.rund[r[0]]?.s || 0) >= n[1] * TAU_; case 'blickt': return (S.blickt[r[0]] || 0) > .55; case 'fertig': return !!S.auto?.fertig; case 'zahl': return (S.zahl[r[0]] || 0) >= n[1];
    case 'andernah': { const a = S.andere[r[0]]?.p, o = ortVon(S, r[1]); return !!a && weg_(a.x, a.y, ...o) < n[2]; } case 'andertief': { const a = S.andere[r[0]]?.p; return !!a && a.h < n[1]; } case 'figur': { const f = S.figuren[r[0]]; return !!f && weg_(f.x, f.y, ...ortVon(S, r[1])) < n[2]; }
    case 'rechtsab': case 'linksab': { const [a, b] = ortVon(S, r[0]), [c, d] = ortVon(S, r[1]), q = ((p.x - a) * (d - b) - (p.y - b) * (c - a)) / (Math.hypot(c - a, d - b) || 1); return (w === 'rechtsab' ? q : -q) > n[2]; }
    case 'gegen': return -((p.wx || 0) * Math.sin(p.k) + (p.wy || 0) * Math.cos(p.k)) > n[0]; case 'quer': return Math.abs(p.q) / RAD > n[0]; case 'du': return S.auto.art === 'los';
    case 'kehre': return n[0] < 0 ? S.kehr / RAD <= n[0] : S.kehr / RAD >= n[0]; case 'grund': return r.includes(S.K.grund(p.x, p.y)); case 'weniger': return (S.zahl[r[0]] || 0) < n[1];
    default: { const k = kampfGilt(S, w, r, n); if (k === undefined) throw new Error('Bedingung unbekannt: ' + c); return k; }
  }
}
const liesAuto = r => { const [art, ...z] = r, n = z.map(Number); return art === 'weg' ? { art, p: Array.from({ length: n.length / 3 | 0 }, (_, i) => n.slice(i * 3, i * 3 + 3)), i: 0 } : art === 'jagt' ? { art, wen: z[0] || 'feind', kann: n[1] || .5 } : art === 'folgt' ? { art, wen: z[0], n: n.slice(1) } : { art, n }; };
function mach(S, a) {
  const i = a.indexOf(' '), w = i < 0 ? a : a.slice(0, i), rest = i < 0 ? '' : a.slice(i + 1), r = rest.split(' '), n = r.map(Number), p = S.p;
  switch (w) {
    case 'sag': if (r[0] === 'helfer') return mach(S, `sag ${S.D.helfer(S)} ${rest.slice(7)}`); S.rufe = S.rufe.filter(q => q.wer !== r[0]); S.rufe.push({ wer: r[0], t: rest.slice(r[0].length + 1), zeit: S.t, d: 2 + rest.length * .062 }); break; case 'ziel': S.ziel = rest; S.zielT = S.t; break; case 'tipp': S.tipps.push(rest); break; case 'punkt': S.punkt = 1; break; case 'blatt': S.szene = rest; break;
    case 'merk': S.w[rest] = 1; break; case 'vergiss': delete S.w[rest]; break; case 'knopf': S.knopf = r[0] === 'weg' ? null : { k: r[0], t: rest.slice(r[0].length + 1) }; break; case 'zeig': S.zeigt = r[0] === 'weg' ? null : { o: r[0], t: rest.slice(r[0].length + 1) }; break;
    case 'auto': S.auto = liesAuto(r); if (r[0] === 'los') S.hand = 1; p.hier = undefined; break; case 'motor': if (r[0] === 'stirbt') { p.kraft = 0; er(S, 'motortot'); } else if (r[0] === 'spuckt') S.spuckt = n[1]; else if (r[0] === 'heil') p.kraft = 1; else S.gas = r[0] === 'an' ? 1 : 0; break;
    case 'wind': S.wind = { w: n[0], a: n[1] * RAD, boe: n[2] || 0 }; break; case 'zahl': S.zahl[r[0]] = (S.zahl[r[0]] || 0) + n[1]; break; case 'umlauf': S.rund = {}; S.kehr = 0; break; case 'schau': S.schaut = r[0] === 'weg' ? '' : r[0]; break; case 'sicht': S.sicht = n[0]; break; case 'ohnegas': S.ohnegas = r[0] !== 'weg'; break; case 'kurs': S.kursm = r[0] === 'weg' ? undefined : n[0]; break; case 'hell': S.hell = n[0]; break; case 'besatzung': S.leer = r[0] === 'raus' ? 1 : 0; break; case 'kamera': S.kam = r[0] === 'weg' ? 0 : [n[0], n[1] || 1, n[2] || 1]; break; case 'lampen': S.lampen = r[0] === 'an' ? 1 : 0; break;
    case 'figurbei': { const q = S.D.figuren[r[0]], o = ortVon(S, r[1]); S.figuren[r[0]] = { ...q, k: (q.k || 0) * RAD, n: r[0], x: o[0] + n[2], y: o[1] + n[3] }; break; } case 'ton': er(S, 'ton', { k: rest }); break; case 'aus': S.aus = rest; break;
    case 'sprung': { S.schnitt = { t: rest.split(' ').slice(4).join(' ') }; const o = neueMaschine(p.id, { x: n[0], y: n[1], h: n[2], k: n[3] * RAD, saat: p.saat, trimm: p.trimm, kraft: p.bruch ? 1 : p.kraft }); if (n[2] > 0) { o.boden = 0; o.v = o.m.vs * 1.45; o.dreh = 1; } else o.v = 0; S.p = o; S.gas = n[2] > 0 ? 1 : 0; S.rufe = []; S.blick = [0, 0]; S.kehr = 0; S.spuckt = 0; binde(S); break; }
    case 'rein': rein(S, rest); break; case 'raus': delete S.andere[rest]; break; case 'anderauto': { const q = S.andere[r[0]]; q.auto = liesAuto(r.slice(1)); q.p.hier = undefined; break; } case 'geh': { const f = S.figuren[r[0]]; f.zu = ZAHL_.test(r[1]) ? [n[1], n[2]] : r[1]; f.tempo = (ZAHL_.test(r[1]) ? n[3] : n[2]) || f.tempo || 1.5; break; }
    case 'figur': { const q = S.D.figuren[r[0]]; S.figuren[r[0]] = { ...q, x: q.x ?? p.x, y: q.y ?? p.y, k: (q.k || 0) * RAD, n: r[0] }; break; } case 'figurweg': delete S.figuren[r[0]]; break;
    case 'karte': S.kn = r[0]; S.K = karteVon(S.D, S.kn); break; case 'sieht': { const o = r[0] === 'du' ? S : S.andere[r[0]]; o.look = { ...o.look, [r[1]]: r[2] === undefined ? 1 : ZAHL_.test(r[2]) ? n[2] : r[2] }; break; } case 'trimm': p.trimm = n[0] * RAD; break; case 'lahm': p.lahm = n[0]; break;
    default: if (!kampfMach(S, w, r, n, rest)) throw new Error('Anweisung unbekannt: ' + a);
  }
}
/* Marschkolonne: Länge der Teile in Metern, Ort auf der Straße */
const KOL = { zug: 34, lauf: 30, geschuetz: 17, wagen: 13, reiter: 7, luecke: 26 };
function kolOrt(S, s) { const P = S.D.kolonne.p; for (let i = 0; i + 3 < P.length; i += 2) { const dx = P[i + 2] - P[i], dy = P[i + 3] - P[i + 1], l = Math.hypot(dx, dy); if (s <= l || i + 5 > P.length) return [P[i] + dx * s / l, P[i + 1] + dy * s / l, Math.atan2(dx, dy)]; s -= l; } }
const er = (S, was, o = {}) => { S.er[was] = S.t; S.fx.push({ art: was, x: S.p.x, y: S.p.y, h: S.p.h, ...o }); };
function rein(S, n) { let q = S.D.andere[n]; if (q.bei) { const d = S.p, [a, b, h] = q.bei, c = Math.cos(d.k), s = Math.sin(d.k); q = { ...q, x: d.x + a * c + b * s, y: d.y - a * s + b * c, h: Math.max(40, d.h + h), k: d.k / RAD, v: Math.max(1.2, d.v / MASCHINEN[q.m].vs) }; } const p = neueMaschine(q.m, { x: q.x, y: q.y, h: q.h || 0, k: (q.k || 0) * RAD, saat: n.length * 7 }); if (p.h > 0) { p.boden = 0; p.v = p.m.vs * (q.v || 1.4); p.dreh = 1; } S.andere[n] = { p, auto: liesAuto((q.auto || 'halt').split(' ')), n: q.n, leute: q.leute, seite: q.seite }; }

function neuerFlug(D, saat = 1, L = null) {
  if (D.fuer && L) D = { ...D, ...D.fuer(L) }; const st = D.start, S = { D, K: karteFuer(D), t: 0, saat, wind: D.wind ? { w: D.wind.w, a: D.wind.a * RAD, boe: D.wind.boe || 0 } : { w: 0, a: 0, boe: 0 }, p: null, auto: liesAuto((D.auto || 'los').split(' ')), hand: 0, gas: D.gas || 0, blick: [0, 0], blickt: {}, w: { ...(D.w || {}) }, er: {}, war: {}, zahl: { ...(D.zahl || {}) }, rund: {}, kehr: 0, sicht: 0, schaut: '', rufe: [], tipps: [], fx: [], andere: {}, figuren: {}, saecke: [], einschlag: [], vorrat: D.saecke || 0, druck: 1, spuckt: 0, ziel: '', aus: '', szene: '', knopf: null, zeigt: null, kugeln: [], granaten: [], flakt: [], bb: {}, wuerfel: 0 };
  S.p = D.zufuss ? { zufuss: 1, x: st.x, y: st.y, h: 0, k: (st.k || 0) * RAD, v: 0, boden: 1, rollt: 0, q: 0, th: 0, t: 0, dreh: 0 } : neueMaschine(D.masch, { x: st.x, y: st.y, h: st.h || 0, k: (st.k || 0) * RAD, saat: saat % 97, trimm: D.trimm || 0, kraft: 1, mild: D.mild ?? (D.mg || D.schuetze || D.last ? .75 : 0) }); if (st.h) { S.p.boden = 0; S.p.v = S.p.m.vs * 1.45; S.p.dreh = 1; } S.p.steht = D.zufuss ? 0 : 0; binde(S);
  for (const n in D.figuren || {}) if (!D.figuren[n].spaeter) { const q = D.figuren[n]; S.figuren[n] = { ...q, k: (q.k || 0) * RAD, n }; } for (const n in D.andere || {}) if (!D.andere[n].spaeter) rein(S, n);
  if (D.init) D.init(S, reihe_(saat)); if (D.kolonne) { S.kol = D.kolonne.teile(S).map((a, i, l) => ({ a, s: l.slice(0, i).reduce((q, b) => q + KOL[b], 0) })); S.kols = D.kolonne.von; } return S;
}
const KARTEN_ = new Map(); // fertige Karten bleiben liegen, sie zu bauen dauert einen Moment
function karteFuer(D) { const k = D.karte + '|' + D.zeit + '|' + JSON.stringify([D.dazu, D.kalk, D.flaechen]); let K = KARTEN_.get(k); if (!K) { if (KARTEN_.size > 2) KARTEN_.clear(); const Q = KARTEN[D.karte]; KARTEN_.set(k, K = new Landkarte({ ...Q, zeit: D.zeit || Q.zeit, dinge: [...Q.dinge, ...(D.dazu || [])], flaechen: [...Q.flaechen, ...(D.flaechen || [])], kalk: [...(Q.kalk || []), ...(D.kalk || [])] })); } return K; }
const karteVon = (D, kn) => karteFuer(kn && D.karten?.[kn] ? { zeit: D.zeit, ...D.karten[kn] } : D);
const binde = S => { if (!S.p.zufuss) S.p.er = was => er(S, was); };
/* Zwischenstand: Karte und Daten entstehen neu, Maschinen bekommen ihr Datenblatt zurück */
const sichere = S => JSON.stringify({ ...S, D: 0, K: 0, fx: [], punkt: 0 }, (k, v) => k === 'm' && v && v.vs ? undefined : v);
function lade(D, K, txt) { const S = { ...JSON.parse(txt), D, K }; S.K = karteVon(D, S.kn); for (const q of [S.p, ...Object.values(S.andere).map(a => a.p)]) if (!q.zufuss) q.m = MASCHINEN[q.id]; binde(S); return S; }

/* Wer nicht selbst fliegt: die Hilfe, die andern */
function steuere(S, p, a) {
  if (a.art === 'weg') { const z = a.p[Math.min(a.i, a.p.length - 1)], d = weg_(p.x, p.y, z[0], z[1]); if (d < 60 + p.v * 1.6) { if (a.i < a.p.length - 1) a.i++; else a.fertig = 1; } return autopilot(p, { kurs: kursZu(p, z[0], z[1]), h: z[2] }); }
  if (a.art === 'kreis') { const [x, y, r, h] = a.n, dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1, s = Math.sign(r) || 1, R = Math.abs(r); return autopilot(p, { kurs: Math.atan2(dx, dy) + s * (Math.PI / 2 + lage((d - R) / R, -1, 1) * 1.1), h }); }
  if (a.art === 'land') { const E = landepilot(p, a.n[0], a.n[1], a.n[2] * RAD); if (p.boden && p.rollt < .5) a.fertig = 1; return E; }
  if (a.art === 'sturz') { a.t = (a.t || 0) + .02; if (a.t > .9 && p.h > 0 && !p.boden) { p.riss = .5; p.rissq = 1.15; } return { x: .4, y: a.t < .9 ? 1 : -.2, gas: a.t < 1.2 ? 1 : 0 }; } // zieht zu steil, reißt ab, trudelt
  if (a.art === 'schueler') return S.D.schueler(S, p, a);
  return { x: 0, y: p.boden ? .6 : 0, gas: 0 };
}
/* Kunstflug wird nicht gerechnet, sondern gezogen: Looping auf der Stelle, dazwischen Kreise */
function kunst(p, a, dt) { const [x, y, h] = a.n, R = 34, v = 30; a.t = (a.t || 0) + dt; const T = TAU_ * R / v, U = 9, n = a.t % (T + U); p.boden = 0; p.dreh = 1; p.v = v; if (n < T) { const w = n / T * TAU_; p.th = w > Math.PI ? w - TAU_ : w; p.thv = w; p.h = h + R * (1 - Math.cos(w)); p.x = a.lx + Math.sin(p.k) * R * Math.sin(w); p.y = a.ly + Math.cos(p.k) * R * Math.sin(w); p.q *= .9; } else { p.thv = 0; const z = a.zu || (a.zu = 0); p.q = misch_(p.q, .75, dt * 3); p.k += TAU_ / U * dt; p.th = 0; p.h = misch_(p.h, h, dt); p.x += Math.sin(p.k) * v * dt; p.y += Math.cos(p.k) * v * dt; a.lx = p.x; a.ly = p.y; } if (a.lx === undefined) { a.lx = p.x; a.ly = p.y; } }

/* E: x, y Knüppel (-1 bis 1), gas umschalten, knopf gedrückt, pumpe, sack, bx/by Blick */
function tick(S, E, dt) {
  if (S.aus || S.szene || S.schnitt) return; S.t += dt; const { D, p, K } = S; if (E.knopf && S.knopf) { er(S, 'taste_' + S.knopf.k); S.knopf = null; }
  if (p.zufuss) laeuft(S, E, dt); else {
    if (E.gas && S.auto.art === 'los' && p.kraft > 0 && !S.ohnegas) { S.gas = S.gas ? 0 : 1; er(S, S.gas ? 'gasan' : 'gasweg'); }
    /* Benzindruck: Wer nicht pumpt, dem bleibt der Motor weg */
    if (D.pumpe && !p.boden && S.auto.art === 'los') { S.druck = Math.max(0, S.druck - dt / D.pumpe); if (E.pumpe) { S.druck = Math.min(1, S.druck + .3); er(S, 'pumpt'); } }
    if (S.spuckt > 0) S.spuckt -= dt; const huste = S.spuckt > 0 || D.pumpe && S.druck < .22; if (p.kraft > 0 && huste !== !!S.hustet) { S.hustet = huste; if (huste) er(S, 'hustet'); } const kraft = p.kraft; if (huste && kraft) p.kraft = D.pumpe && S.druck <= 0 ? .001 : Math.sin(S.t * 13) + Math.sin(S.t * 7.7) > .2 ? kraft : .25;
    let I = S.auto.art === 'los' ? p.ende ? { x: 0, y: 0, gas: 0 } : { x: E.x, y: E.y, gas: S.gas } : steuere(S, p, S.auto); if (S.auto.art !== 'los') S.gas = I.gas; if (p.m.lauf && p.boden && S.gas) I.schieb = p.rollt < 5.4 ? 5 : 0; if (p.bruch) wrack(p, K, dt); else fliege(p, I, S.wind, K, dt); if (huste && kraft) p.kraft = kraft; S.I = I;
    if (E.sack && S.vorrat > 0 && !p.boden && !p.bruch) { S.vorrat--; const vh = p.v * Math.cos(p.g); S.saecke.push({ x: p.x, y: p.y, h: p.h, vx: Math.sin(p.k) * vh + (p.wx || 0), vy: Math.cos(p.k) * vh + (p.wy || 0), vz: p.vz }); er(S, 'sack'); }
    if (S.auto.art !== 'los' || E.bx !== undefined) { if (E.bx !== undefined) { S.blick[0] = lage(S.blick[0] + E.bx, -2.6, 2.6); S.blick[1] = lage(S.blick[1] + E.by, -.35, .5); } }
    const k = p.k + S.blick[0]; for (const n of D.suche || []) { const [x, y] = ortVon(S, n), a = Math.abs(winkel(kursZu(p, x, y) - k)); S.blickt[n] = a < .24 ? (S.blickt[n] || 0) + dt : 0; }
  }
  if (imKampf(S)) kampfTick(S, E, dt);
  for (const s of S.saecke) { s.vz -= G * dt; s.vx *= 1 - .03 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.h += s.vz * dt; if (s.h <= 0) { s.weg = 1; if (D.last) { S.einschlag.push({ x: s.x, y: s.y, t: S.t, bombe: 1 }); S.zahl.wuerfe = (S.zahl.wuerfe || 0) + 1; for (const o in D.last.ziele) if (weg_(s.x, s.y, ...ortVon(S, o)) < D.last.ziele[o]) { S.zahl['bombe_' + o] = (S.zahl['bombe_' + o] || 0) + 1; S.er['bombe_' + o] = S.t; } er(S, 'bombe', { x: s.x, y: s.y, h: 0 }); continue; } const d = D.kreis ? weg_(s.x, s.y, D.kreis[0], D.kreis[1]) : 0; S.einschlag.push({ x: s.x, y: s.y, d, t: S.t }); S.zahl.wuerfe = (S.zahl.wuerfe || 0) + 1; if (D.kreis && d <= D.kreis[2]) S.zahl.treffer = (S.zahl.treffer || 0) + 1; er(S, D.kreis && d <= D.kreis[2] ? 'treffer' : 'daneben', { x: s.x, y: s.y, h: 0, d }); } } S.saecke = S.saecke.filter(s => !s.weg);
  for (const n in S.andere) { const a = S.andere[n], q = a.p; if (a.auto.art === 'kunst') { kunst(q, a.auto, dt); continue; } if (a.auto.art === 'halt' && q.boden && q.rollt < .1) { q.rollt = q.v = 0; q.dreh = Math.max(0, q.dreh - dt); continue; } const vor = q.bruch; if (q.bruch) wrack(q, K, dt); else if (a.seite) anderer(S, n, a, dt); else fliege(q, a.auto.an ? { ...steuere(S, q, a.auto), gas: 1 } : steuere(S, q, a.auto), { ...S.wind, boe: 0 }, K, dt); if (q.bruch && !vor) er(S, 'bruch_' + n, { x: q.x, y: q.y, h: q.h, fern: 1 }); }
  if (S.kol) S.kols += (D.kolonne.v || 1.3) * dt; if (!p.zufuss) { S.kehr += winkel(p.k - (S.kalt ?? p.k)); S.kalt = p.k; S.zahl.hoch = Math.max(S.zahl.hoch || 0, p.h); }
  for (const n in S.figuren) geht(S, S.figuren[n], dt); if (D.takt) D.takt(S, dt);
  for (const n in D.orte || {}) { const o = D.orte[n], a = Math.atan2(p.x - o[0], p.y - o[1]), z = S.rund[n]; if (!z) S.rund[n] = { a, s: 0 }; else { z.s += winkel(a - z.a); z.a = a; } }
  if (S.t > .2) for (const e of D.ablauf) { if (S.war[e.id] !== undefined && !(e.oft && S.t - S.war[e.id] >= e.oft)) continue; if (!e.wann.every(c => gilt(S, c))) continue; S.war[e.id] = S.t; for (const a of e.tu) mach(S, a); if (S.szene || S.aus || S.schnitt) break; }
  S.rufe = S.rufe.filter(q => S.t < q.zeit + q.d);
}
/* Menschen am Boden: gehen zu einem Ort oder hinter jemandem her */
function geht(S, f, dt) { f.t = (f.t || 0) + dt; if (f.an) { const q = f.an === 'du' ? S.p : S.andere[f.an]?.p; if (q) { const c = Math.cos(q.k), s = Math.sin(q.k); f.x = q.x + f.dx * c + f.dy * s; f.y = q.y - f.dx * s + f.dy * c; f.k = q.k + (f.kk || 0) * RAD; f.h = q.h; } f.v = 0; return; } if (!f.zu) { f.v = 0; return; } const [x, y] = Array.isArray(f.zu) ? f.zu : ortVon(S, f.zu), dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy), halt = f.halt ?? 1.2; if (d < halt) { f.v = 0; f.da = 1; return; } f.da = 0; f.v = Math.min(f.tempo, d); f.k += winkel(Math.atan2(dx, dy) - f.k) * Math.min(1, dt * 6); f.x += dx / d * f.v * dt; f.y += dy / d * f.v * dt; }
/* Hannes zu Fuß: Der Daumen gibt die Richtung im Bild vor, viel Ausschlag heißt rennen. Durch Zäune und Leute geht es nicht */
function laeuft(S, E, dt) {
  const p = S.p, l = Math.min(1, Math.hypot(E.x, E.y)), v = l < .12 ? 0 : 1.2 + l * 4.6; if (v) { const k = (S.kamk ?? 0) + Math.atan2(E.x, E.y); p.k += winkel(k - p.k) * Math.min(1, dt * 9); } p.v = misch_(p.v, v, Math.min(1, dt * 7)); p.rollt = p.v; p.t += dt;
  const X = p.x + Math.sin(p.k) * p.v * dt, Y = p.y + Math.cos(p.k) * p.v * dt, frei = (x, y) => !S.K.stoesst(x, y, .5, .5) && !S.K.menschNah(x, y, .55); if (frei(X, Y) || !frei(p.x, p.y)) { p.x = X; p.y = Y; } else if (frei(X, p.y)) p.x = X; else if (frei(p.x, Y)) p.y = Y; for (const n in S.figuren) { const f = S.figuren[n], d = weg_(p.x, p.y, f.x, f.y); if (d < .8 && d > .01) { const s = f.leicht ? .8 : .2; f.x += (f.x - p.x) / d * (.8 - d) * s; f.y += (f.y - p.y) / d * (.8 - d) * s; p.x += (p.x - f.x) / d * (.8 - d) * (1 - s); p.y += (p.y - f.y) / d * (.8 - d) * (1 - s); if (p.v > 1.5) f.gestossen = S.t; } }
}

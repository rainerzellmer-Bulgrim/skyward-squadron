/* ===== WERKBANK: Das Wappen =====
   1917 malte jeder Jagdflieger etwas auf seinen Rumpf, damit die Kameraden ihn in der Luft erkannten. Viktor zeichnet die Kreide vor, gemalt wird mit dem Finger.
   D = { werk: 'farbe' }. S.zeichen kommt aus dem Leben (wappen_falke, sonst schluessel), dieselben Formen wie am Flugzeug (MARKE3, gezeichnet in 10-netzspaet.js).
   Das Feld ist ein Raster: S.innen, was bemalt werden soll, S.dick, wie viel Farbe wo steht. Ein voller Pinsel ist breit, ein leerer schmal. Wer stehen bleibt, bekommt eine Nase. Der Lappen nimmt alles weg, auch das Richtige.
   Ist die Lampe leer, ist Schluss. Zeichen und Farbe trägt die Maschine danach auch in der Luft (wappenVon). */
/* Zeichen an der Rumpfseite, wie die Staffelmaler sie malten. Alles in Strichen und wenigen Flächen, von hinten soll man es auf hundert Meter erkennen */
const MARKE3 = {
  schluessel(P, f) { f([[-1, -.16], [.55, -.16], [.55, .16], [-1, .16]]); f([[.5, -.42], [1, -.42], [1, -.14], [.72, -.14], [.72, .14], [1, .14], [1, .42], [.5, .42], [.36, 0]]); },
  falke(P, f) { f([[1, .1], [.62, .3], [.3, .12], [-.2, .2], [-1, .05], [-.2, -.12], [.4, -.1]]); f([[.25, .1], [-.3, .95], [-.62, .75], [-.3, .1]]); f([[.2, 0], [-.45, -.8], [-.7, -.6], [-.3, 0]]); },
  taube(P, f) { f([[1, 0], [-.1, .16], [-1, .5], [-.62, 0], [-1, -.5], [-.1, -.16]]); },
  stern(P, f) { const p = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .42 : 1; p.push([Math.sin(a) * r, Math.cos(a) * r]); } f([p[9], p[0], p[1]]); f([p[1], p[2], p[3]]); f([p[3], p[4], p[5]]); f([p[5], p[6], p[7]]); f([p[7], p[8], p[9]]); f([p[1], p[3], p[5], p[7], p[9]]); },
  glocke(P, f) { f([[-.16, .9], [.16, .9], [.4, .5], [.5, -.3], [.85, -.6], [-.85, -.6], [-.5, -.3], [-.4, .5]]); f([[-.2, -.66], [.2, -.66], [.2, -.95], [-.2, -.95]]); },
};
FLUEGE.farbe = { id: 'farbe', werk: 'farbe', name: 'Das Wappen', ort: 'In der Halle, nach Dienst', wann: 'Frühjahr 1917', helfer: 'viktor' };
const FBW = 60, FBH = 56, FBZ = 7, FBX = 30, FBY = 146, FBM = [210, 192], FBR = 168, LACK = { weiss: ['#ece4d0', 'Weiß'], gelb: ['#e7bd42', 'Gelb'], rot: ['#a3352a', 'Rot'] };
const zeichenFlaechen = was => { const o = []; MARKE3[was](null, p => o.push(p.map(([u, v]) => [FBM[0] + u * FBR, FBM[1] - v * FBR]))); return o; };
const imVieleck = (p, x, y) => { let q = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) q ^= 1; return q; };
/* Was der Flieger dieses Lebens am Rumpf trägt, für aussehen.marke */
const wappenVon = L => { const w = ['schluessel', 'falke'].find(k => L?.hat?.('wappen_' + k)); return w && [w, LACK[['gelb', 'rot'].find(k => L.hat('wappen_' + k)) || 'weiss'][0]]; };
const FBREDE = {
  schluessel: [[.16, 'viktor', 'Nicht drücken. Der Pinsel weiß, wohin er will.'], [.32, 'viktor', 'Vor dem Krieg habe ich eine Kirchendecke gemalt. Vierzehn Engel. Der Pfarrer sagte, so kann keiner fliegen. Er hatte recht.'], [.5, 'viktor', 'Woher kennen Sie so einen Schlüssel so genau?'], [.5, 'du', 'Mein Vater hat ihn in der Hand, seit ich denken kann.'], [.7, 'viktor', 'Wollen wir Du sagen? Mit Farbe an den Fingern redet es sich schlecht förmlich.'], [.86, 'viktor', 'Du hältst die Luft an. Das tue ich auch, wenn es wichtig ist.']],
  falke: [[.16, 'viktor', 'Nicht drücken. Der Pinsel weiß, wohin er will.'], [.4, 'viktor', 'Sehr stolz. Solche haben wir hier schon vier. Und einen Adler, der aussieht wie ein Huhn.'], [.66, 'viktor', 'Vor dem Krieg habe ich eine Kirchendecke gemalt. Vierzehn Engel. Die konnten auch nicht fliegen.'], [.86, 'viktor', 'Der Flügel noch. Dann kann er los.']],
};
const lackStand = S => { let i = 0, a = 0; for (let k = 0; k < S.dick.length; k++) if (S.dick[k] > .1) S.innen[k] === 1 ? i++ : S.innen[k] || a++; return { deckt: i / S.voll, klecks: a / S.voll }; };
function tupf(S, x, y, r, mehr, weg) {
  const x0 = Math.max(0, (x - r) / FBZ | 0), x1 = Math.min(FBW - 1, (x + r) / FBZ | 0), y0 = Math.max(0, (y - r) / FBZ | 0), y1 = Math.min(FBH - 1, (y + r) / FBZ | 0); let dick = 0;
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) if (Math.hypot((i + .5) * FBZ - x, (j + .5) * FBZ - y) <= r) { const k = j * FBW + i; S.dick[k] = weg ? 0 : Math.max(S.dick[k], .3) + mehr; dick = Math.max(dick, S.dick[k]); }
  S.tupfer.push([x, y, r, weg ? 1 : 0]); if (S.tupfer.length > 900) S.tupfer.splice(0, 300); return dick;
}
WERK.farbe = {
  neu(S, R, L) {
    const zeichen = L?.hat?.('wappen_falke') ? 'falke' : 'schluessel', P = zeichenFlaechen(zeichen), innen = new Uint8Array(FBW * FBH); for (let j = 0; j < FBH; j++) for (let i = 0; i < FBW; i++) if (P.some(p => imVieleck(p, (i + .5) * FBZ, (j + .5) * FBZ))) innen[j * FBW + i] = 1;
    const voll = innen.reduce((a, b) => a + b, 0); for (let j = 1; j < FBH - 1; j++) for (let i = 1; i < FBW - 1; i++) { const k = j * FBW + i; if (!innen[k] && [1, -1, FBW, -FBW, FBW + 1, FBW - 1, 1 - FBW, -1 - FBW].some(d => innen[k + d] === 1)) innen[k] = 2; }
    return Object.assign(S, { ph: 'malen', zeichen, innen, voll, dick: new Float32Array(FBW * FBH), nass: 0, topf: '', mit: 'pinsel', nasen: [], tupfer: [], lampe: 1, redet: 0, deckt: 0, klecks: 0 });
  },
  /* { topf } eintauchen, { lappen }, { pinsel: [x, y] } im Feld, solange er aufliegt, { fertig } */
  tick(S, E, dt) {
    const h = S.D.helfer, eins = (k, t) => { if (!S['s_' + k]) { S['s_' + k] = 1; wsagt(S, h, t); } }; if (!S.war) { S.war = 1; S.ziel = 'Tauch den Pinsel ein und mal die Kreide aus'; wsagt(S, h, 'Die Kreide habe ich schon gezogen. Erst in den Topf, dann auf das Holz. Eine Farbe, nicht zwei, sonst wird es Suppe.'); }
    if (S.endet) { if (S.t - S.endet > 5) S.aus = S.erg; return; }
    if (E.topf && E.topf !== S.topf && S.deckt > .02) { eins('suppe', 'Eine Farbe, habe ich gesagt. Suppe malen wir morgen.'); E.topf = S.topf; } if (E.topf) { if (!S.topf || E.topf !== S.topf) wsagt(S, h, { weiss: 'Weiß. Das sieht man noch, wenn es schmutzig ist. Und schmutzig wird es.', gelb: 'Gelb. Das sieht man von hier bis Paris.', rot: 'Rot. Das ist in diesem Jahr sehr in Mode.' }[E.topf]); S.topf = E.topf; S.nass = 1; S.mit = 'pinsel'; S.fx.push('tauch'); S.t0 ??= S.t; }
    if (E.lappen) { S.mit = 'lappen'; S.fx.push('klack'); }
    if (S.t0 !== undefined) { S.lampe = Math.max(0, 1 - (S.t - S.t0) / 170); if (S.lampe < .22) eins('lampe', 'Die Lampe hat Durst, und mehr Petroleum gibt es nicht. Mach fertig.'); }
    if (E.pinsel) {
      const [x, y] = E.pinsel, [a, b] = S.hand || E.pinsel, d = Math.hypot(x - a, y - b), n = Math.max(1, Math.ceil(d / 4)); S.hand = [x, y];
      if (S.mit === 'lappen') { for (let i = 1; i <= n; i++) tupf(S, a + (x - a) * i / n, b + (y - b) * i / n, 15, 0, 1); S.nasen = S.nasen.filter(q => Math.hypot(q.x - x, q.y - y) > 20); }
      else if (S.nass > .03) for (let i = 1; i <= n && S.nass > .03; i++) { const r = 7 + 9 * S.nass, steht = d < 40 * dt; const v = tupf(S, a + (x - a) * i / n, b + (y - b) * i / n, r, steht ? dt * 1.1 * S.nass : 0); S.nass -= Math.max(d / n, .3) / 430; if (v > 1.15 && S.nass > .25) { S.nasen.push({ x: x + (S.t * 97 % 9) - 4, y: y + r * .6, v: 1 }); tupf(S, x, y, r, 0); for (let k = 0; k < S.dick.length; k++) S.dick[k] = Math.min(S.dick[k], .5); S.fx.push('nase'); eins('nase', 'Er weint. Bleib nicht stehen. Nimm den Lappen, solange es nass ist.'); } }
      if (S.nass <= .03 && S.mit === 'pinsel' && S.topf) eins('leer', 'Der Pinsel ist leer. Mit einem trockenen streichelt man nur.');
    } else S.hand = null;
    for (const q of S.nasen) if (q.v > 0) { q.y += 26 * dt; q.v -= dt * .42; tupf(S, q.x, q.y, 3.4, 0); }
    if ((S.zaehl = (S.zaehl || 0) + 1) % 6 === 0) Object.assign(S, lackStand(S)); if (S.klecks > .07) eins('klecks', 'Daneben ist auch eine Richtung. Der Lappen liegt da.');
    const q = FBREDE[S.zeichen][S.redet]; if (q && S.deckt > q[0] && !S.rufe.length) { S.redet++; wsagt(S, q[1], q[2]); }
    if (S.deckt > .93) S.ziel = 'Noch etwas nachziehen, oder fertig?';
    if (E.fertig || S.lampe <= 0) { Object.assign(S, lackStand(S)); S.erg = S.deckt < .88 ? 'halb' : S.klecks < .06 ? 'sauber' : 'krumm'; if (S.erg !== 'halb') S.w['wappen_' + S.erg] = 1; S.topf ||= 'weiss'; if (S.topf !== 'weiss') S.w['wappen_' + S.topf] = 1; S.endet = S.t; S.ziel = ''; S.hand = null; const s = S.zeichen === 'schluessel'; wsagt(S, h, S.erg === 'sauber' ? (s ? 'Den erkenne ich auf tausend Meter. Und dann weiß ich, wer es ist.' : 'Schön. Wirklich schön. Mehr fällt mir dazu nicht ein.') : S.erg === 'krumm' ? (s ? 'Er ist schief. Lass ihn so. Gerade kann jeder.' : 'Er hat zwei Schwänze. Aber er fliegt.') : s ? 'Da fehlt noch etwas. Dann musst du eben wiederkommen.' : 'Ein halber Falke. Die andere Hälfte male ich morgen, wenn Sie schlafen.'); }
  },
  vor(E) { if (A.malt && A.malt.y < 596) E.pinsel = [A.malt.x - FBX, A.malt.y - (A.touch ? 46 : 0) - FBY]; },
  ab(x, y, id) { const S = A.S, E = A.E; if (S.endet) return; if (y > 596) { if (x > 352) E.fertig = 1; else { const i = lage((x - 14) / 82 | 0, 0, 3); if (i === 3) E.lappen = 1; else { E.topf = ['weiss', 'gelb', 'rot'][i]; } } } A.malt = { id, x, y }; },
  zieh(x, y, id) { if (A.malt?.id === id) { A.malt.x = x; A.malt.y = y; } }, los(x, y, id) { if (A.malt?.id === id) A.malt = null; },
  taste(c) { const E = A.E, i = ['Digit1', 'Digit2', 'Digit3'].indexOf(c); if (i >= 0) E.topf = ['weiss', 'gelb', 'rot'][i]; else if (c === 'KeyL') E.lappen = 1; else if (c === 'Enter') E.fertig = 1; },
  blase: b => [420, 62],
  ton(f) { if (f === 'tauch') snd('f_pumpe', { v: .5, r: 1.5 }); else if (f === 'nase') snd('f_stoff', { v: .3, r: 1.8 }); else return 0; return 1; },
  bild(S) {
    const wand = stueck('sperrholz', 480, 460, k => { const q = k.createLinearGradient(0, 0, 0, 460); q.addColorStop(0, '#d2a468'); q.addColorStop(.45, '#c0904f'); q.addColorStop(1, '#7d5a32'); k.fillStyle = q; k.fillRect(0, 0, 480, 460); const R = reihe_(9); for (let i = 0; i < 60; i++) { const y = R() * 460, x = R() * 380; W2.strich(k, [[x, y], [x + 50 + R() * 60, y + R() * 5 - 2], [x + 140 + R() * 90, y]], .8 + R(), 'spitz', 'rgba(92,58,26,.28)'); } for (const y of [8, 448]) { W2.linie(k, 0, y, 480, y, 2.2, 'gleich', 'rgba(50,30,14,.6)'); for (let x = 12; x < 480; x += 26) W2.flaeche(k, W2.rund(x, y + (y < 99 ? 9 : -9), 2), 'rgba(50,30,14,.7)'); } W2.linie(k, 452, 8, 448, 448, 2, 'gleich', 'rgba(50,30,14,.5)'); }),
      kreide = stueck('kreide_' + S.zeichen, 420, 392, k => { const P = zeichenFlaechen(S.zeichen), pfad = p => { k.beginPath(); p.forEach(([x, y]) => k.lineTo(x, y)); k.closePath(); }; k.strokeStyle = 'rgba(244,236,216,.9)'; k.lineWidth = 6; k.lineJoin = 'round'; for (const p of P) { pfad(p); k.stroke(); } k.globalCompositeOperation = 'destination-out'; for (const p of P) { pfad(p); k.fill(); } const R = reihe_(4); for (let i = 0; i < 1500; i++) { k.fillStyle = `rgba(0,0,0,${R() * .9})`; k.fillRect(R() * 420, R() * 392, 1.6, 1.6); } });
    g.fillStyle = '#231c16'; g.fillRect(0, -XT, W, VH());
    /* Halle, Rücken des Rumpfs mit Sitzausschnitt, Lampe am Haken */ const o = 112; g.fillStyle = '#17120e'; for (let i = 0; i < 6; i++) g.fillRect(i * 96 - 6, -XT, 9, o + XT); g.fillRect(0, 6, W, 7); g.fillStyle = '#6d4e2c'; g.beginPath(); g.moveTo(0, o + 4); g.lineTo(0, 74); g.quadraticCurveTo(150, 62, 236, 66); g.quadraticCurveTo(248, 96, 292, 98); g.quadraticCurveTo(352, 98, 366, 60); g.lineTo(480, 56); g.lineTo(480, o + 4); g.fill(); g.strokeStyle = '#17110c'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#3c2413'; g.lineWidth = 9; g.beginPath(); g.moveTo(238, 68); g.quadraticCurveTo(250, 95, 292, 97); g.quadraticCurveTo(350, 97, 364, 63); g.stroke();
    leg(wand, 240, 342); g.fillStyle = '#5b4023'; g.beginPath(); g.moveTo(0, 571); g.lineTo(480, 571); g.lineTo(480, 640); g.quadraticCurveTo(240, 742, 0, 760); g.fill(); g.strokeStyle = '#17110c'; g.lineWidth = 3; g.beginPath(); g.moveTo(480, 640); g.quadraticCurveTo(240, 742, 0, 760); g.stroke();
    if (!A.lack || A.lackS !== S) { A.lack = W2.leinwand(840, 784); A.lackS = S; } const k = W2.stift(A.lack), f = LACK[S.topf || 'weiss'][0];
    if (S.lackf !== f) { S.lackf = f; } for (const [x, y, r, weg] of S.tupfer) { k.globalCompositeOperation = weg ? 'destination-out' : 'source-over'; k.fillStyle = weg ? 'rgba(0,0,0,.8)' : f; k.beginPath(); k.arc(x * 2, y * 2, r * 2, 0, 7); k.fill(); if (!weg && r > 5) for (let i = 0; i < 3; i++) { const w = i * 2.1 + x * .3 + y * .7; k.fillStyle = i ? 'rgba(255,250,235,.12)' : 'rgba(40,24,12,.09)'; k.fillRect((x + Math.sin(w) * r * .6) * 2, (y + Math.cos(w) * r * .6) * 2, 5, 3); } } S.tupfer.length = 0;
    g.drawImage(kreide, FBX, FBY, 420, 392); g.drawImage(A.lack, FBX, FBY, 420, 392); if (S.hand && !S.endet) pinselBild(S, S.hand[0] + FBX, S.hand[1] + FBY);
    /* Lampenlicht: wird kleiner, je leerer sie ist */ const fl = .94 + .06 * Math.sin(S.t * 9) * Math.sin(S.t * 5.3), li = (.35 + .65 * S.lampe) * fl, q = g.createRadialGradient(200, 300, 60, 220, 330, 200 + 330 * li); q.addColorStop(0, 'rgba(24,16,10,0)'); q.addColorStop(.6, `rgba(24,16,10,${.34 - li * .2})`); q.addColorStop(1, `rgba(24,16,10,${.93 - li * .3})`); g.fillStyle = q; g.fillRect(0, -XT, W, VH());
    if (S.endet) return; W2.rahmen(8, 588, 464, 122, 'rgba(241,231,208,.95)');
    ['weiss', 'gelb', 'rot'].forEach((t, i) => { const x = 55 + i * 82, an = S.mit === 'pinsel' && S.topf === t; leg(stueck('topf_' + t, 80, 80, k => { blech(k, W2.rund(40, 40, 32), '#7c776b', 3); W2.flaeche(k, W2.rund(40, 41, 26), LACK[t][0]); W2.strich(k, [[24, 34], [34, 26], [46, 27]], 3, 'spitz', 'rgba(255,250,235,.6)'); }), x, 634, 0, an ? 1.06 : .94); W2.schreib(LACK[t][1], x, 692, 14.5, 'jost', INK_, 'center', an ? 800 : 400); });
    leg(stueck('lappen', 90, 80, k => blech(k, [[8, 30], [26, 12], [50, 20], [78, 10], [84, 40], [70, 68], [44, 60], [18, 70]], '#c9bfa8', 2.4)), 302, 634, 0, S.mit === 'lappen' ? 1.06 : .9); W2.schreib('Lappen', 302, 692, 14.5, 'jost', INK_, 'center', S.mit === 'lappen' ? 800 : 400);
    W2.rahmen(354, 604, 108, 52, 'rgba(143,58,38,.94)'); W2.schreib('FERTIG', 408, 636, 16.5, 'jost', BLASS, 'center', 800); W2.schreib('Pinsel', 356, 682, 12.5, 'jost', INK_, 'left', 800); g.fillStyle = 'rgba(34,29,26,.25)'; g.fillRect(400, 673, 62, 9); g.fillStyle = S.topf ? LACK[S.topf][0] : '#fff'; g.fillRect(400, 673, 62 * Math.max(0, S.nass), 9); g.strokeStyle = INK_; g.lineWidth = 1.4; g.strokeRect(400, 673, 62, 9); W2.schreib('Lampe', 356, 700, 12.5, 'jost', INK_, 'left', 800); g.fillStyle = 'rgba(34,29,26,.25)'; g.fillRect(400, 691, 62, 9); g.fillStyle = '#c98a2c'; g.fillRect(400, 691, 62 * S.lampe, 9); g.strokeRect(400, 691, 62, 9);
  },
};
function pinselBild(S, x, y) {
  if (S.mit === 'lappen') return leg(stueck('lappen', 90, 80, () => 0), x + 4, y + 8, .3, .62); const r = 7 + 9 * S.nass; g.save(); g.translate(x, y); g.rotate(-.5); g.fillStyle = '#3a2a1c'; g.beginPath(); g.moveTo(-r * .8, 0); g.quadraticCurveTo(0, -r * 1.2, r * .8, 0); g.lineTo(8, 26); g.lineTo(-8, 26); g.fill(); if (S.nass > .03) { g.fillStyle = LACK[S.topf || 'weiss'][0]; g.beginPath(); g.moveTo(-r * .8, 0); g.quadraticCurveTo(0, -r * 1.2, r * .8, 0); g.lineTo(6, 6 + 12 * S.nass); g.lineTo(-6, 6 + 12 * S.nass); g.fill(); }
  g.fillStyle = '#a39d8d'; g.fillRect(-8, 26, 16, 16); g.fillStyle = '#8c5a34'; g.beginPath(); g.moveTo(-6, 42); g.lineTo(6, 42); g.lineTo(3, 150); g.lineTo(-3, 150); g.fill(); g.strokeStyle = INK_; g.lineWidth = 1.6; g.strokeRect(-8, 26, 16, 16); g.restore();
}

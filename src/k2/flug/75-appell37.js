/* ===== WERKBANK: Elf Uhr vierzig =====
   Sachsenhausen, ein Sonntag im Januar 1937. Beim Morgenappell fehlt einer. Alle stehen, bis er gefunden ist, von sieben bis kurz nach zwölf. Links neben Hannes steht Lorenz, einer der Ersten aus dem Moor, und kann nicht mehr.
   Zwei Menschen als zwei umgekehrte Pendel. Der Finger verlagert Hannes' Gewicht. Lehnt er sich hinüber, wenn der andere kippt, hält Schulter an Schulter. Geht der Posten vorn vorbei, muss man gerade stehen. Ist er weit weg, kann man flüstern: Das hält Lorenz wach, und man erfährt, wer er ist.
   Um 11.40 Uhr fliegt die Linie nach Kopenhagen vorbei. Dann sehen alle hinauf, auch der Posten.
   D = { werk: 'appell' }. Ausgänge: stehen, gefallen, selbst, gemeldet. Merker appell_steht, appell_gefallen, appell_selbst, appell_gemeldet, appell_tochter (er hat gesagt, wo seine Tochter ist). Zahl wort.
   Belegt: Sachsenhausen wurde ab Juli 1936 von Häftlingen aus dem Moorlager Esterwegen gebaut; Appelle, die Stunden dauern, sind aus dem Lager überliefert. Dieser Sonntag, Lorenz und seine Tochter sind erfunden. */
const APZ = 104, APUHR = s => { const m = 7 * 60 + s / APZ * 304; return `${m / 60 | 0}.${String(m % 60 | 0).padStart(2, '0')} Uhr`; }, APWORT = [
  ['Wie heißt du?', 'Lorenz. Setzer. Drei Jahre Moor.'], ['Was hast du gesetzt?', 'Zeitung. Fahrpläne. Einmal ein Kochbuch.'], ['Sag was aus dem Kochbuch.', 'Königsberger Klopse. Kapern … Kapern erst zum Schluss.'], ['Hast du Kinder?', 'Eins. Grete. Die wird im März vierzehn.'], ['Wo ist sie?', 'Bei meiner Schwester. Rostock, Wokrenterstraße neun. Merk dir das. Neun.'], ['Wokrenterstraße neun.', 'Wenn ich umfalle, schreibst du ihr, dass ich gestanden habe.'], ['Du stehst doch.', 'Ich hänge an dir. Das ist was anderes.']];
FLUEGE.appell = { id: 'appell', werk: 'appell', name: 'Elf Uhr vierzig', ort: 'Sachsenhausen, Appellplatz', wann: 'Januar 1937, elf Grad unter null', helfer: 'du', namen: { du: 'DU', lorenz: 'LORENZ', posten: 'DER POSTEN', laut_: 'LAUTSPRECHER' }, fuer: L => ({ linie_: L?.wenn?.('kam.lh33 | kam.lh35 | kam.lh') ? 1 : 0 }) };
WERK.appell = {
  neu(S, R) { return Object.assign(S, { ph: 'steht', x: 0, vx: 0, lx: 0, lv: 0, soll: 0, kraft: 1, lk: .9, auf: 0, px: 1.25, pr: -1, pw: 0, wort: 0, redet: 0, R_: R() * 6, w1: R() * 6, w2: R() * 6 }); },
  /* E.neig -1 (zu ihm) .. 1 (weg), { fluester } */
  tick(S, E, dt) {
    const eins = (k, t, w = 'du') => { if (!S['s_' + k]) { S['s_' + k] = 1; wsagt(S, w, t); } }, zufall = () => (S.R_ = (S.R_ * 7.31 + 1.73) % 6) / 6;
    if (!S.war) { S.war = 1; S.ziel = 'Bleib stehen. Und halte den neben dir: Lehn dich zu ihm, wenn er kippt'; wsagt(S, 'laut_', 'Einer fehlt. Alles bleibt stehen, bis der eine da ist.'); }
    if (S.endet) { if (S.erg === 'gefallen') S.fall = Math.min(1, (S.fall || 0) + dt * 1.6); if (S.erg === 'selbst') S.fall2 = Math.min(1, (S.fall2 || 0) + dt * 1.6); if (S.t - S.endet > 8) S.aus = S.erg; return; }
    const s = S.t, luft = s > 89 && s < 98; S.himmel = luft ? 1 : 0;
    /* Der Posten geht vorn die Reihe ab, bleibt stehen, dreht um */
    if (S.pw > 0) S.pw -= dt; else if (!luft) { S.px += S.pr * dt * .115; if (S.pr < 0 && S.px < -1.3 || S.pr > 0 && S.px > 1.3) { S.pr *= -1; S.pw = 2 + zufall() * 3; } else if (Math.abs(S.px) < .02 && !S.st && zufall() < .5) { S.st = 1; S.pw = 1.8; } if (Math.abs(S.px) > .5) S.st = 0; }
    const nah = Math.max(0, 1 - Math.abs(S.px) / .62) * (luft ? 0 : 1); S.nah = nah; if (nah > .1 && !S.wn) { S.wn = 1; S.fx.push('stiefel'); } if (nah < .02) S.wn = 0;
    /* Zwei Pendel. Kälte und Müdigkeit wachsen, die Böen sind für beide gleich */
    S.soll += ((E.neig || 0) - S.soll) * Math.min(1, dt * 7); const boe = Math.sin(s * .7 + S.w1) * .5 + Math.sin(s * 1.9 + S.w2) * .3, last = Math.min(1, s / 60), naehe = S.x < -.12 && S.lx > S.x + .0 ? 1 : 0;
    S.vx += (S.x * .45 + S.soll * 2.4 + boe * .2 * last - S.vx * 2.9) * dt; S.x = lage(S.x + S.vx * dt, -1.1, 1.1);
    const druck = Math.max(0, S.lx - S.x - .15) * (S.x < -.1 ? 1 : .35); /* Schulter an Schulter: er lehnt nach rechts, du nach links */
    S.lv += (S.lx * (1.5 + last * .5) * (1.35 - S.lk * .5) + (.34 + boe * .55) * (.4 + last * .75) * (1.3 - S.lk) - druck * 5.2 - S.lv * 1.5 - (S.redet > 0 ? S.lx * 1.6 : 0)) * dt; S.lx = lage(S.lx + S.lv * dt, -1.1, 1.2); if (S.lx < -.05) S.lv += (-.05 - S.lx) * 6 * dt; S.halt = druck > .02 ? 1 : 0;
    S.lk = Math.max(.05, S.lk - dt * .0125); S.kraft = Math.max(0, S.kraft - dt * (.0035 + (S.halt ? .006 : 0))); if (S.redet > 0) S.redet -= dt;
    /* Was der Posten sieht */ const krumm = Math.max(0, Math.abs(S.x) - .22) + (S.redet > 0 ? .5 : 0); S.auf = lage(S.auf + (nah > .1 ? krumm * nah * .85 : -.03) * dt, 0, 1); if (S.auf > .45) eins('a', 'Da vorn! Der Dritte von links! Steht der, oder lehnt der?', 'posten');
    if (E.fluester && S.redet <= 0 && S.wort < APWORT.length) { const [ich, er] = APWORT[S.wort]; S.wort++; S.zahl.wort = S.wort; S.redet = 3.2; S.lk = Math.min(1, S.lk + .17); S.fx.push('hauch'); S.antwort = { t: er, z: s + 1.5 }; wsagt(S, 'du', ich); if (S.wort === 5) S.w.appell_tochter = 1; }
    if (S.antwort && s > S.antwort.z) { wsagt(S, 'lorenz', S.antwort.t); S.antwort = null; }
    if (s > 9 && !S.wort) eins('w', 'Mein Nachbar atmet, als zählte er. Wenn der Posten weit weg ist, flüstere ich ihm etwas zu.');
    if (S.lx > .5) eins('k', 'Er kippt. Schulter hinüber, ganz leicht. Es darf nicht nach Hilfe aussehen.'); if (s > 50 && !S.s_f && nah < .05 && S.redet <= 0 && !S.antwort) eins('f', 'Vor uns ist eine Lücke in der Reihe. Da liegt einer. Der Schnee unter ihm schmilzt nicht.');
    if (luft && !S.s_l) { S.fx.push('motoren'); eins('l', S.D.linie_ ? 'Elf Uhr vierzig. Die Junkers nach Kopenhagen. Ich kenne den mittleren Motor.' : 'Elf Uhr vierzig. Die Linie nach Kopenhagen. Da oben gibt es jetzt Kaffee.'); S.lk = Math.min(1, S.lk + .2); S.auf = Math.max(0, S.auf - .25); }
    if (S.auf >= 1) { S.w.appell_gemeldet = 1; return schluss('gemeldet', 'posten', 'Ihr zwei! Vortreten! In die Hocke, Arme nach vorn, bis ich müde bin!'); }
    if (S.lx > 1.08) { S.w.appell_gefallen = 1; return schluss('gefallen', 'du', S.wort > 4 ? 'Er ist gefallen, wie man ein Buch zuklappt. Ich darf nicht hinsehen. Wokrenterstraße neun.' : 'Er ist gefallen, ganz leise. Ich darf nicht hinsehen. Ich habe ihn nicht einmal nach allem gefragt.'); }
    if (Math.abs(S.x) > 1.04) { S.w.appell_selbst = 1; return schluss('selbst', 'lorenz', 'Steh auf. Steh auf, Junge. Nimm meine Schulter. Drei Jahre Moor, die hält noch einen.'); }
    if (s > APZ) { S.w.appell_steht = 1; return schluss('stehen', 'laut_', 'Der Fehlende ist gefunden. Wegtreten.'); }
    function schluss(e, w, t) { S.erg = e; S.endet = S.t; S.ziel = ''; wsagt(S, w, t); wphase(S, 'ende'); S.fx.push(e === 'stehen' ? 'gong' : 'schnee'); }
  },
  vor(E) { if (A.zieht) E.neig = lage((A.zieht.x - 240) / 150, -1, 1); else if (A.lehnt?.bis > A.S.t) E.neig = A.lehnt.v; },
  ab(x, y, id) { if (A.S.endet) return; if (knTipp(x, y) === 'fluester') A.E.fluester = 1; else if (y > 200) A.zieht = { id, x }; },
  zieh(x, y, id) { if (A.zieht?.id === id) A.zieht.x = x; }, los(x, y, id) { if (A.zieht?.id === id) A.zieht = null; },
  taste(c) { if (c === 'Space' || c === 'KeyF') A.E.fluester = 1; else if (c === 'ArrowLeft' || c === 'KeyA' || c === 'ArrowRight' || c === 'KeyD') A.lehnt = { v: c === 'ArrowLeft' || c === 'KeyA' ? -.8 : .8, bis: A.S.t + .4 }; },
  blase: () => [424, 62, 142],
  ton(f) { if (f === 'stiefel') for (let i = 0; i < 6; i++) snd('f_stoff', { v: .2 + Math.min(i, 5 - i) * .08, r: .7, dl: i * .55 }); else if (f === 'hauch') snd('f_stoff', { v: .16, r: 2.6 }); else if (f === 'motoren') for (let i = 0; i < 26; i++) snd('f_auf', { v: .05 + Math.sin(i / 26 * 3.14) * .13, r: .42, dl: i * .3 }); else if (f === 'schnee') { snd('f_stoff', { v: .7, r: .5 }); snd('f_auf', { v: .5, r: .5, dl: .1 }); } else if (f === 'gong') snd('f_glocke', { v: .4, r: .8 }); else return 0; return 1; },
  bild: appellBild,
};
/* Der Platz: grauer Himmel, Kiefernwald, Baracken, davor die Reihen von hinten gesehen */
const apPlatz = () => stueck('ap_platz', 480, 420, k => {
  const v = k.createLinearGradient(0, 0, 0, 230); v.addColorStop(0, '#7d8790'); v.addColorStop(1, '#b9bdb8'); k.fillStyle = v; k.fillRect(0, 0, 480, 230); const R = W2.wuerfler(53);
  for (let x = -10; x < 490; x += 9) { const h = 34 + R() * 34; W2.flaeche(k, [[x, 196], [x + 7 + R() * 4, 196 - h], [x + 16, 196]], '#3f4a48'); } k.fillStyle = '#3f4a48'; k.fillRect(0, 188, 480, 16);
  for (const [x, w] of [[24, 104], [150, 96], [268, 90], [380, 104]]) { blech(k, eck_(x, 184, w, 26), '#6a5a4a', 1.8); blech(k, [[x - 5, 186], [x + 10, 168], [x + w - 10, 168], [x + w + 5, 186]].flatMap(p => [p, p]), '#d9dcd8', 1.8); for (let i = 0; i < 4; i++) { k.fillStyle = '#2b2724'; k.fillRect(x + 12 + i * (w - 22) / 4, 192, 9, 9); } }
  k.fillStyle = '#d3d6d2'; k.fillRect(0, 208, 480, 212); for (let i = 0; i < 90; i++) { k.fillStyle = i % 2 ? 'rgba(90,100,106,.13)' : 'rgba(255,255,255,.3)'; k.fillRect(R() * 480, 212 + R() * 208, 20 + R() * 50, 1.6); }
  /* Zaun links und Turm */ for (let i = 0; i < 9; i++) { const x = 4 + i * 60; W2.linie(k, x, 170, x, 210, 2, 'gleich', '#2b2724'); } for (let j = 0; j < 4; j++) W2.linie(k, 0, 174 + j * 9, 480, 174 + j * 9, .8, 'gleich', 'rgba(30,28,26,.6)'); blech(k, eck_(214, 122, 40, 32), '#5a4a3c', 2); blech(k, [[208, 124], [234, 106], [260, 124]].flatMap(p => [p, p]), '#3b3631', 2); for (const x of [218, 246]) W2.linie(k, x, 154, x, 206, 3, 'gleich', '#3b3631'); k.fillStyle = '#e0c48a'; k.fillRect(224, 130, 20, 9);
  /* Die vorderen Reihen */ for (const [y, s, n, f] of [[232, .32, 24, '#6f7678'], [250, .42, 18, '#666d6f'], [278, .58, 13, '#5c6365']]) for (let i = 0; i < n; i++) { const x = (i + .5 + (R() - .5) * .16) * 480 / n; if (y === 278 && i === 9) { W2.flaeche(k, [[x - 18, 282], [x + 16, 278], [x + 20, 285], [x - 16, 289]], '#4a5052'); continue; } apRuecken(k, x, y, s, f, R() * .04 - .02); }
});
/* Ein Mann von hinten: Drillich, Mütze, hochgezogene Schultern. y ist die Schulterhöhe */
function apRuecken(k, x, y, s, f, nei = 0, nah = 0) {
  k.save(); k.translate(x, y + 150 * s); k.rotate(nei); k.scale(s, s); k.translate(0, -150);
  W2.flaeche(k, [[-46, 160], [-42, 40], [-34, 8], [-14, -4], [14, -4], [34, 8], [42, 40], [46, 160]], f); if (nah) { W2.umriss(k, [[-46, 160], [-42, 40], [-34, 8], [-14, -4], [14, -4], [34, 8], [42, 40], [46, 160]], 3); W2.strich(k, [[0, 6], [2, 60], [-1, 158]], 1.6, 'gleich', 'rgba(20,22,22,.5)'); for (const q of [-1, 1]) W2.strich(k, [[q * 30, 30], [q * 28, 84], [q * 31, 156]], 2, 'gleich', 'rgba(20,22,22,.6)'); for (let i = 0; i < 9; i++) W2.strich(k, [[-30 + i * 7, 18 + i % 3 * 26], [-24 + i * 7, 30 + i % 3 * 26]], 1.4, 'spitz', 'rgba(20,22,22,.32)'); blech(k, eck_(-13, 34, 26, 13), '#e6dcc2', 1.6); }
  W2.flaeche(k, W2.rund(0, -22, 17, 21), '#cdb394'); if (nah) W2.umriss(k, W2.rund(0, -22, 17, 21), 2.4); for (const q of [-1, 1]) { W2.flaeche(k, W2.rund(q * 18, -20, 4, 6), nah ? '#d9907a' : '#cdb394'); if (nah) W2.umriss(k, W2.rund(q * 18, -20, 4, 6), 1.6); }
  W2.flaeche(k, [[-19, -24], [-18, -40], [0, -47], [18, -40], [19, -24], [0, -20]], nah ? '#4f5658' : f); if (nah) { W2.umriss(k, [[-19, -24], [-18, -40], [0, -47], [18, -40], [19, -24], [0, -20]], 2.4); W2.strich(k, [[-13, -6], [0, -2], [13, -6]], 2, 'gleich', 'rgba(20,22,22,.6)'); } k.restore();
}
const apMann = i => stueck('ap_mann' + i, 200, 330, k => apRuecken(k, 100, 90, 1.42, i ? '#5f676a' : '#6a7174', 0, 1)), apPosten = () => stueck('ap_posten', 60, 100, k => { blech(k, [[16, 34], [44, 34], [48, 74], [12, 74]].flatMap(p => [p]), '#23262a', 1.8); for (const x of [20, 34]) blech(k, eck_(x, 72, 8, 24), '#141414', 1.4); blech(k, W2.rund(30, 22, 8, 10), '#d9bfa0', 1.5); blech(k, [[18, 17], [21, 6], [39, 6], [42, 17]].flatMap(p => [p, p]), '#23262a', 1.6); W2.linie(k, 14, 62, 47, 62, 2.4, 'gleich', '#0f0e0d'); W2.linie(k, 46, 28, 50, 70, 2.6, 'gleich', '#3b2a1c'); });
function appellBild(S) {
  g.fillStyle = '#d3d6d2'; g.fillRect(0, -XT, W, VH()); g.fillStyle = '#7d8790'; g.fillRect(0, -XT, W, XT + 130); A.kn = []; const Y = 128; g.drawImage(apPlatz(), 0, Y, 480, 420); g.fillStyle = '#d3d6d2'; g.fillRect(0, Y + 420, 480, 400);
  /* Das Flugzeug */ if (S.t > 88 && S.t < 100) { const u = (S.t - 88) / 11, x = -40 + u * 560, y = Y + 56 - u * 14; leg(stueck('ap_ju', 90, 34, k => { blech(k, [[4, 14], [60, 11], [82, 16], [80, 21], [58, 23], [4, 18]], '#5a6468', 1.6); blech(k, [[30, 15], [50, 15], [44, 30], [36, 30]], '#6a7478', 1.4); blech(k, [[4, 15], [2, 4], [11, 4], [16, 14]], '#5a6468', 1.4); }), x, y, -.02, .9); }
  /* Der Posten vor der Reihe */ if (Math.abs(S.px) < 1.24) { const x = 240 + S.px * 215, s = .92, gang = S.pw > 0 || S.himmel ? 0 : Math.sin(S.t * 6) * 2; g.save(); g.translate(x, Y + 236 + gang); if (S.nah > .1) { g.fillStyle = `rgba(143,58,38,${.12 + S.nah * .12})`; g.beginPath(); g.moveTo(0, -30); g.lineTo(-70 - x + 240, 160); g.lineTo(70 - x + 240, 160); g.fill(); } g.drawImage(apPosten(), -27 * s, -78 * s, 54 * s, 90 * s); g.restore(); }
  /* Nachbarn ganz rechts und links, dann ihr zwei */ g.save(); g.globalAlpha = 1; for (const [x, i] of [[-34, 0], [514, 1]]) g.drawImage(apMann(i), x - 100, 412, 200, 330);
  const mann = (x, nei, fall, i) => { g.save(); g.translate(x, 742 + fall * 60); g.rotate(nei * .3 + fall * 1.2 * (i ? -1 : 1)); g.drawImage(apMann(i), -100, -330, 200, 330); g.restore(); }; mann(158, S.lx, S.erg === 'gefallen' ? S.fall || 0 : 0, 0); mann(304, S.x, S.erg === 'selbst' ? S.fall2 || 0 : 0, 1); g.restore();
  /* Atem */ for (const [x, l, v] of [[158, S.lx, 1.9], [304, S.x, 2.6]]) { const u = (S.t / v) % 1; g.fillStyle = `rgba(255,255,255,${.42 * (1 - u)})`; g.beginPath(); g.arc(x + l * 90 - 20 - u * 16, 486 - u * 26, 7 + u * 15, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const x = (i * 71 + S.t * (22 + i % 5 * 7)) % 520 - 20, y = (i * 53 + S.t * (38 + i % 4 * 11)) % 660 + 120; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x, y, 1.2 + i % 3 * .6, 0, 7); g.fill(); }
  /* Anzeigen */ g.fillStyle = 'rgba(34,29,26,.9)'; g.fillRect(0, 716, W, 200); W2.schreib(APUHR(Math.min(S.t, APZ)), 240, 744, 20, 'jost', BLASS, 'center', 800); const leiste = (x, t, v, f) => { W2.schreib(t, x, 740, 12, 'jost', '#d8c8a4', 'left', 700); g.fillStyle = 'rgba(241,231,208,.2)'; g.fillRect(x, 746, 132, 7); g.fillStyle = f; g.fillRect(x, 746, 132 * lage(v, 0, 1), 7); }; leiste(20, 'Lorenz steht', 1 - Math.max(0, S.lx) / 1.08, S.lx > .55 ? '#c05a3a' : '#8aa07a'); leiste(328, 'Auffallen', S.auf, '#c05a3a');
  if (!S.endet) kn_('fluester', 120, 758, 240, 38, S.wort >= APWORT.length ? 'ALLES GESAGT' : 'FLÜSTERN', '', S.redet <= 0 && S.wort < APWORT.length, S.nah > .1 ? '#6a3322' : '#3b4a66');
}

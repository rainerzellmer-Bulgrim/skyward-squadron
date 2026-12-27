/* ===== WERKBANK: Durchschlag =====
   Burgos, 28. April 1937. Zwei Tage nach Guernica will der Stab einen Bericht, sechs Zeilen lang. Um sechs fliegt die Kuriermaschine nach Berlin, bis dahin liest der Oberst jede Fassung und streicht mit dem Rotstift.
   Jede Zeile hat drei Fassungen, w = [Text, k (wie viel man daraus erfährt, 0 bis 3), a (wie sehr es den Oberst ärgert)]. Was a >= 2 hat, streicht er immer. Von den Sätzen mit a = 1 lässt er drei stehen. Man sucht also die Sätze, die durchgehen und trotzdem etwas sagen.
   Ein Blatt Blaupapier liegt in der Schublade: Von einer einzigen Fassung gibt es einen Durchschlag. In der zweiten Runde bietet der Oberst einen Satz an, der alle sechs ersetzt: Wegen Nebels sei nicht geflogen worden.
   D = { werk: 'bericht' }. Ausgänge: lesbar, glatt, nebel, fremd. Merker bericht_lesbar, bericht_glatt, bericht_nebel, bericht_fremd, durchschlag_klar, durchschlag_matt. Zahl runden.
   Belegt: Franco-Spanien behauptete, am 26. April sei wegen schlechten Wetters nicht geflogen worden; getroffen wurde die Stadt, nicht die Brücke; es fielen Spreng- und Brandbomben. Der Oberst, dieser Bericht und sein Durchschlag sind erfunden. */
const BR = [
  ['ZIEL', [['Straßen und Brücke ostwärts der Stadt.', 0, 0], ['Die Brücke. Sie steht noch.', 2, 1], ['Die Stadt Guernica.', 3, 3]], 'Das Ziel war die Brücke. Was dabei herauskommt, ist nicht das Ziel.'],
  ['SICHT', [['Ziel durch Rauch verdeckt.', 0, 0], ['Gut. Rauch erst nach der ersten Welle.', 2, 1], ['So gut, dass man die Kirche sah.', 2, 2]], 'Seit wann schreiben Flieger von Kirchen?'],
  ['ABWEHR', [['Gering.', 0, 0], ['Keine.', 2, 1], ['Es hat niemand auf uns geschossen.', 3, 2]], 'Das klingt, als täte es Ihnen leid.'],
  ['ABWURF', [['Bombenlast planmäßig.', 0, 0], ['Spreng und Brand, gemischt.', 2, 1], ['Brandbomben, auf eine steinerne Brücke.', 3, 3]], 'Die Zusammensetzung kennt Berlin. Berlin hat sie bestellt.'],
  ['WIRKUNG', [['Gut.', 0, 0], ['Brände, nicht zu zählen.', 2, 1], ['Brücke: kein Treffer. Stadt: weg.', 3, 3]], 'Weg ist kein militärischer Ausdruck.'],
  ['BESONDERES', [['Keine Vorkommnisse.', 0, 0], ['Viel Verkehr auf den Straßen, kein Militär.', 3, 2], ['Es war Markttag.', 3, 1]], 'Verkehr ist Verkehr. Wer sagt Ihnen, dass das kein Militär war?'],
], BRNEBEL = 'Am 26. April wurde wegen Nebels nicht geflogen.', BRUHR = ['14.10 Uhr', '15.05 Uhr', '16.00 Uhr', '16.55 Uhr'];
FLUEGE.bericht = { id: 'bericht', werk: 'bericht', name: 'Durchschlag', ort: 'Burgos, Stab der Bomber', wann: '28. April 1937, nachmittags', helfer: 'du', namen: { du: 'DU', oberst: 'DER OBERST', schreiber: 'SCHREIBER' } };
WERK.bericht = {
  neu(S) { return Object.assign(S, { ph: 'schreib', runde: 0, z: BR.map(() => 0), tipp: BR.map((_, i) => -i * 9), rot: BR.map(() => ({})), blau: 0, kopie: null, nebel: 0, auge: -1 }); },
  /* { zeile: 0..5 } nächste Fassung, { blau } Blaupapier, { abgeben }, { nebel: 1|0 } Angebot des Obersts, { weiter } */
  tick(S, E, dt) {
    const eins = (k, t, w = 'du') => { if (!S['s_' + k]) { S['s_' + k] = 1; wsagt(S, w, t); } }, seit = S.t - S.phT;
    if (!S.war) { S.war = 1; S.ziel = 'Schreib den Bericht: Tipp eine Zeile an, um sie anders zu fassen'; wsagt(S, 'oberst', 'Sechs Zeilen, Wieland. Die Kuriermaschine geht um sechs. Und keine Literatur.'); }
    if (S.endet) { if (S.t - S.endet > 8) S.aus = S.erg; return; }
    for (let i = 0; i < 6; i++) { const n = brText(S, i).length, a = S.tipp[i]; if (a < n) { S.tipp[i] = Math.min(n, a + dt * 26); if (a >= 0 && (S.tipp[i] | 0) > (a | 0)) S.fx.push('taste'); if (S.tipp[i] >= n) S.fx.push('klingel'); break; } }
    if (S.ph === 'schreib') {
      if (E.zeile !== undefined) { const i = E.zeile, l = BR[i][1]; for (let n = 1; n < 4; n++) { const k = (S.z[i] + n) % 3; if (!S.rot[i][k]) { if (k !== S.z[i]) { S.z[i] = k; S.tipp[i] = 0; S.fx.push('wagen'); } break; } } if (l[S.z[i]][2] > 1) eins('mut', 'Das stimmt. Es sieht auf dem Papier nur viel lauter aus.'); }
      if (E.blau && !S.kopie) { S.blau = S.blau ? 0 : 1; S.fx.push('papier'); eins('blau', 'In der Schublade liegt noch ein Blatt Blaupapier. Eins. Von welcher Fassung will ich etwas übrig behalten?'); }
      if (seit > 16) eins('blau', 'In der Schublade liegt ein Blatt Blaupapier. Ein einziges.');
      if (E.abgeben) { if (S.blau && !S.kopie) { S.kopie = { z: [...S.z], runde: S.runde, k: S.z.reduce((a, k, i) => a + BR[i][1][k][1], 0) }; S.blau = 0; } S.tipp = S.z.map((_, i) => brText(S, i).length); S.auge = -1; S.str = []; wphase(S, 'liest'); S.ziel = ''; S.fx.push('papier'); }
      return;
    }
    if (S.ph === 'liest') {
      const i = Math.floor((seit - .8) / .62); if (i > S.auge && i < 6) { S.auge = i; const a = BR[i][1][S.z[i]][2], ein = S.z.filter((k, j) => j < i && BR[j][1][k][2] === 1).length; if (a > 1 || a === 1 && ein >= 3) { S.str.push(i); S.fx.push('rot'); } }
      if (i >= 7) { if (!S.str.length) return fertig(); for (const j of S.str) S.rot[j][S.z[j]] = 1; S.runde++; if (S.runde >= 4) { S.w.bericht_fremd = 1; return schluss('fremd', 'oberst', 'Danke. Den Bericht hat jetzt der Schreiber getippt. Sie müssen nur noch unterschreiben. Hier unten, neben dem Stempel.'); }
        const j = S.str[0], k = S.z[j]; wsagt(S, 'oberst', BR[j][1][k][2] === 1 ? 'Einzeln ginge das. Zusammen liest es sich wie eine Anklage.' : BR[j][2]); wphase(S, 'zurueck'); } return; }
    if (S.ph === 'zurueck') { if (seit > 5 || E.weiter && seit > .8) { for (const j of S.str) { S.z[j] = [0, 1, 2].find(k => !S.rot[j][k]) ?? 0; S.tipp[j] = 0; } S.str = []; if (S.runde === 1) { wsagt(S, 'oberst', 'Ich will es Ihnen leicht machen. In Salamanca haben sie schon etwas herausgegeben. Ein Satz. Der ersetzt alle sechs.'); return wphase(S, 'angebot'); } S.ziel = `Noch ${4 - S.runde === 1 ? 'eine Fassung' : 4 - S.runde + ' Fassungen'} bis sechs Uhr`; wphase(S, 'schreib'); } return; }
    if (S.ph === 'angebot' && E.nebel !== undefined) { if (E.nebel) { S.nebel = 1; S.w.bericht_nebel = 1; return schluss('nebel', 'oberst', 'Sehen Sie. Acht Wörter. Sie werden es noch weit bringen, Wieland.'); } wsagt(S, 'du', 'Am Montag war kein Nebel. Man konnte bis zum Meer sehen.'); S.ziel = 'Noch 3 Fassungen bis sechs Uhr'; wphase(S, 'schreib'); }
    function fertig() { const k = S.z.reduce((a, q, i) => a + BR[i][1][q][1], 0); S.zahl.klar = k; if (k >= 5) { S.w.bericht_lesbar = 1; schluss('lesbar', 'oberst', 'Trocken. Sachlich. So will ich das haben.'); } else { S.w.bericht_glatt = 1; schluss('glatt', 'oberst', 'Na also. Glatt wie ein Billardtisch. Geht so nach Berlin.'); } }
    function schluss(e, w, t) { S.erg = e; S.zahl.runden = S.runde + 1; if (S.blau && !S.kopie && e !== 'nebel') S.kopie = null; if (S.kopie) S.w[S.kopie.k >= 7 ? 'durchschlag_klar' : 'durchschlag_matt'] = 1; S.endet = S.t; S.ziel = ''; wsagt(S, w, t); S.fx.push('stempel_'); wphase(S, 'ende'); }
  },
  vor() {},
  ab(x, y) { const S = A.S, E = A.E, q = knTipp(x, y); if (S.endet) return; if (q) { const [a, b] = q.split(':'); E[a] = b === undefined ? 1 : +b; } else E.weiter = 1; },
  zieh() {}, los() {},
  taste(c) { const S = A.S, E = A.E, n = +(/^(?:Digit|Numpad)(\d)$/.exec(c)?.[1] || 0); if (S.ph === 'schreib') { if (n && n < 7) E.zeile = n - 1; else if (c === 'KeyB') E.blau = 1; else if (c === 'Enter') E.abgeben = 1; } else if (S.ph === 'angebot') { if (n === 1) E.nebel = 1; else if (n === 2) E.nebel = 0; } else E.weiter = 1; },
  blase: () => [408, 62, 142],
  ton(f) { if (f === 'taste') snd('klack', { v: .3, r: 1.7, rj: .16 }); else if (f === 'klingel') snd('f_glocke', { v: .16, r: 2.6 }); else if (f === 'wagen') { snd('f_stoff', { v: .4, r: 2.4 }); snd('klack', { v: .5, r: .8, dl: .16 }); } else if (f === 'papier') snd('f_stoff', { v: .45, r: 1.5 }); else if (f === 'rot') { snd('f_stoff', { v: .6, r: 2.8 }); snd('f_stoff', { v: .5, r: 2.5, dl: .1 }); } else if (f === 'stempel_') snd('f_auf', { v: .7, r: 1.1 }); else return 0; return 1; },
  bild: berichtBild,
};
const brText = (S, i) => BR[i][1][S.z[i]][0];
/* Die Maschine: Wagen, Walze, Typenkorb, vier Reihen Tasten */
const brMaschine = () => stueck('br_maschine', 440, 180, k => {
  blech(k, [[16, 30], [424, 30], [436, 172], [4, 172]].flatMap(p => [p, p, p]), '#23221f', 3); blech(k, eck_(2, 6, 436, 26), '#3b3833', 2.4); blech(k, eck_(26, 10, 388, 16), '#1a1917', 1.6); for (const x of [4, 424]) blech(k, eck_(x, 4, 12, 30), '#6a675e', 1.8);
  W2.linie(k, 6, 8, -4, -4, 4, 'gleich', '#8f8a7c'); W2.flaeche(k, [[150, 36], [290, 36], [262, 66], [178, 66]], '#0f0e0d'); for (let i = 0; i < 17; i++) W2.linie(k, 160 + i * 7.4, 38, 196 + i * 2.9, 64, 1.1, 'gleich', '#8f8a7c'); for (const x of [96, 330]) { k.fillStyle = '#0f0e0d'; k.beginPath(); k.arc(x, 50, 17, 0, 7); k.fill(); k.strokeStyle = '#6a675e'; k.lineWidth = 2; k.stroke(); k.beginPath(); k.arc(x, 50, 5, 0, 7); k.stroke(); }
  ['QWERTZUIOP', 'ASDFGHJKL', 'YXCVBNM'].forEach((z, r) => [...z].forEach((c, i) => { const x = 74 + i * 32 + r * 13, y = 88 + r * 27; k.fillStyle = '#0f0e0d'; k.beginPath(); k.arc(x, y + 2, 11.5, 0, 7); k.fill(); k.fillStyle = '#e6dcc2'; k.beginPath(); k.arc(x, y, 10, 0, 7); k.fill(); k.strokeStyle = '#8f8a7c'; k.lineWidth = 1.8; k.stroke(); k.font = '800 12px "K2 Jost", Futura, sans-serif'; k.textAlign = 'center'; k.fillStyle = '#23201d'; k.fillText(c, x, y + 4.4); }));
});
function berichtBild(S) {
  werkbank(); A.kn = []; const lese = S.ph === 'liest' || S.ph === 'zurueck', yo = lese ? -4 : 0, X = 30, Y = 172 + yo, B = 420;
  /* Blatt, darunter das blaue und der Durchschlag */
  if (S.blau) { W2.rahmen(X + 10, Y - 5, B - 6, 342, '#2f3f63'); W2.rahmen(X + 5, Y - 2, B - 3, 342, '#e9e2cd'); } W2.rahmen(X, Y, B, 344, '#f1e8d2'); W2.schreib('GEHEIM', X + B - 16, Y + 24, 15, 'jost', 'rgba(143,58,38,.85)', 'right', 800); W2.schreib('Gefechtsbericht, 26. April 1937', X + 16, Y + 25, 15, 'jost', INK_, 'left', 800); g.fillStyle = 'rgba(34,29,26,.5)'; g.fillRect(X + 16, Y + 33, B - 32, 1.4);
  const px = 16, tipp_ = (t, x, y, f = '#23262e') => { W2.schrift(px, 'typ', 400); g.textAlign = 'left'; g.fillStyle = f; g.fillText(t, x, y); };
  if (S.nebel) { const z = ['Am 26. April wurde', 'wegen Nebels', 'nicht geflogen.']; z.forEach((t, i) => tipp_(t, X + 24, Y + 90 + i * 30)); }
  else BR.forEach(([n, l], i) => { const y = Y + 40 + i * 47, k = S.z[i], t = S.erg === 'fremd' ? l[0][0] : brText(S, i), wahl = S.ph === 'schreib'; if (wahl) { A.kn.push(['zeile:' + i, X + 6, y, B - 12, 45]); g.fillStyle = 'rgba(184,132,47,.10)'; g.fillRect(X + 8, y + 2, B - 16, 42); for (let q = 0; q < 3; q++) { g.fillStyle = S.rot[i][q] ? '#a5361f' : q === k ? INK_ : 'rgba(34,29,26,.22)'; g.beginPath(); g.arc(X + B - 46 + q * 13, y + 13, 3.6, 0, 7); g.fill(); } } W2.schreib(n, X + 18, y + 16, 11.5, 'jost', '#7a6a50', 'left', 800); tipp_(S.erg === 'fremd' ? t : t.slice(0, Math.max(0, S.tipp[i] | 0)), X + 18, y + 35); if (S.str?.includes(i)) { W2.schrift(px, 'typ', 400); const w = g.measureText(t).width; W2.linie(g, X + 14, y + 32, X + 24 + w, y + 28, 3.4, 'spitz', '#a5361f'); W2.linie(g, X + 18, y + 27, X + 20 + w, y + 33, 2.2, 'spitz', '#a5361f'); } else if (S.ph === 'liest' && S.auge >= i) W2.schreib('✓', X + B - 24, y + 34, 18, 'jost', '#a5361f', 'center', 800); });
  W2.schreib(S.runde < 4 ? BRUHR[S.runde] : '18.00 Uhr', X + 16, Y + 336, 13, 'jost', '#6a5a44', 'left', 700); W2.schreib(S.kopie ? 'Ein Durchschlag liegt in der Kartentasche' : '', X + B - 16, Y + 336, 13, 'jost', '#3b4a66', 'right', 700);
  if (S.ph === 'schreib' || S.ph === 'angebot') g.drawImage(brMaschine(), 20, 522, 440, 176);
  if (S.ph === 'schreib') { kn_('blau', 16, 706, 222, 54, S.kopie ? 'KEIN BLAUPAPIER MEHR' : S.blau ? 'BLAUPAPIER LIEGT DRIN' : 'BLAUPAPIER EINLEGEN', S.kopie ? 'der Durchschlag ist gemacht' : 'einmal, von dieser Fassung', !S.kopie, S.blau ? '#3b4a66' : '#221d1a'); kn_('abgeben', 242, 706, 222, 54, 'ABGEBEN', 'der Oberst liest', 1, '#3b5638'); }
  else if (S.ph === 'angebot') { kn_('nebel:1', 16, 698, 448, 40, '„… WEGEN NEBELS NICHT GEFLOGEN.“', '', 1, '#5f5f86'); kn_('nebel:0', 16, 744, 448, 40, 'BEI DEN SECHS ZEILEN BLEIBEN', ''); }
  else { let c = WB.get('br_o'); if (c === undefined) { try { c = K2.tuBild(K2.liesBild('amt +tisch | oberst37 l nah ernst +buch | merz37 62 weit | du r leder barhaupt'), A.leben, '1937-04-28', { saat: 12, s: 1.4 }); } catch (e) { c = null; } WB.set('br_o', c); } if (c) { W2.rahmen(16, 520, 448, 250, 'rgba(241,231,208,.96)'); const hh = 440 * c.height / c.width; g.save(); g.beginPath(); g.rect(20, 524, 440, 242); g.clip(); g.drawImage(c, 20, 524 - Math.max(0, hh - 242) * .3, 440, hh); g.restore(); } }
}

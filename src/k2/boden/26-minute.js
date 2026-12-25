/* ===== Einsatz „Eine Minute“, München, 9. November 1923 =====
   Belegt: Gegen 12.45 Uhr trifft der Zug der Putschisten in der Residenzstraße, neben der Feldherrnhalle, auf die Landespolizei. Weniger als eine Minute lang wird geschossen. Vier Polizisten, dreizehn Putschisten und ein Zuschauer sterben dort. Göring wird angeschossen und in die Einfahrt der Residenzstraße 25 getragen, wo ihn Robert Ballin aufnimmt; dessen Frau Bella war Krankenschwester.
   Durch die schmale Gasse hinter der Feldherrnhalle ging man später, um vor der Tafel für die Putschisten nicht den Arm heben zu müssen.
   Erfunden: Hannes, der Junge Toni, der Polizist Huber und der Mann mit der Fahne. Wer an diesem Tag starb, stirbt auch hier, und niemand davon ist unter den dreien. Hitler ist nicht zu sehen.
   Das Feuer kommt von beiden Seiten und meint keinen. Wer liegt, liegt darunter. Danach reicht das Verbandzeug für zwei. */
const reihe23 = (n, y, tracht, extra = {}) => Array.from({ length: n }, (_, i) => ({ waffe: 'knueppel', fried: 1, tracht, x: 292 + i * 136 / Math.max(1, n - 1), y, a: -1.57, ...extra }));
EINSAETZE.minute = {
  id: 'minute', name: 'Eine Minute', ort: 'München, Residenzstraße', wann: '9. November 1923, Viertel vor eins', mond: [.92, .92, 300], tag: 1, ohne: 2, tarn: 1, scharf: .4, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Binden', nie: 1 }, blutab: 'still',
  karte: {
    w: 720, h: 1560, saat: 911, wellen: [[190, .8], [64, .5], [21, .3]], pflaster: [[250, 230, 480, 1560], [0, 30, 720, 250], [0, 560, 250, 606], [60, 960, 250, 1024]],
    kasten: [[0, 0, 720, 30, 60, 'haus'], [0, 250, 250, 560, 60, 'halle_'], [0, 606, 250, 900, 60, 'palais'], [0, 900, 250, 960, 60, 'haus'], [0, 960, 60, 1024, 60, 'haus'], [0, 1024, 250, 1230, 60, 'haus'], [0, 1230, 250, 1560, 60, 'haus'], [480, 250, 720, 1560, 60, 'palais'],
      [436, 660, 480, 690, 26, 'loewe'], [436, 780, 480, 810, 26, 'loewe'], [436, 1010, 480, 1040, 26, 'loewe'], [436, 1130, 480, 1160, 26, 'loewe'], [100, 966, 140, 984, 20, 'karren']],
  },
  held: { x: 276, y: 1080, a: -1, tracht: 'zivil19h' }, egon: { da: 0, x: 322, y: 764, blut: 100, n: 'Toni', tracht: 'junge23', klein: 1 }, lampen: [],
  schuss: [
    { x0: 262, y0: 640, x1: 470, y1: 1180, von: [276, 520], bis: [462, 520], n: 5, takt: .11, ruhe: .55, streu: .05, zz: 13, immer: 1, art: 'gewehr', weit: 900, wenn: 'merk odeon_feuer' },
    { x0: 262, y0: 460, x1: 470, y1: 560, von: [276, 1240], bis: [462, 1240], n: 3, takt: .16, ruhe: .9, streu: .06, zz: 13, immer: 1, art: 'gewehr', weit: 900, wenn: 'merk odeon_feuer' },
  ],
  trupps: {
    kette: [276, 302, 328, 354, 380, 406, 432, 458].map((x, i) => ({ waffe: 'enfield', fried: 1, fix: 1, schwenk: .1, tracht: 'polizei23', x, y: 500 + i % 2 * 8, a: 1.57 })),
    zug: [0, 1, 2, 3].flatMap(r => [300, 336, 372, 408].map((x, i) => ({ waffe: 'knueppel', fried: 1, tracht: 'marsch', x: x + r % 2 * 6, y: 1290 + r * 44, a: -1.57, pfad: [[x + r % 2 * 6, 640 + r * 44 + i % 2 * 10, 60]] }))),
    menge: [[270, 1120, 'buerger'], [266, 1150, 'dame'], [292, 1132, 'buerger'], [262, 1190, 'alter'], [286, 1176, 'dame'], [462, 960, 'buerger'], [458, 986, 'dame'], [462, 1060, 'buerger'], [454, 1096, 'alter'], [264, 930, 'buerger'], [262, 900, 'dame']].map(([x, y, tracht], i) => ({ waffe: 'knueppel', fried: 1, fix: 1, deckt: 1, schwenk: .3, tracht, x, y, a: x > 400 ? 2.6 : -.4 + i * .05 })),
    bub: [{ id: 'toni', waffe: 'knueppel', fried: 1, tracht: 'junge23', klein: 1, x: 300, y: 1064, a: -1.2 }],
    wund: [{ id: 'huber', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'polizei23', x: 318, y: 590, a: 1.9, blut: 92, rinnt: .95, kennt: 'huber' }, { id: 'fahne', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'marsch', x: 384, y: 742, a: -.6, blut: 88, rinnt: .85, kennt: 'fahne' }],
    goering: [{ id: 'goering', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'leder23', x: 456, y: 832, a: 2.7, blut: 84, rinnt: .7, kennt: 'goering' }],
    hof: [{ id: 'goering2', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'leder23', x: 92, y: 1002, a: 0 }, { id: 'ballin', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .2, tracht: 'dame', x: 112, y: 1006, a: 3.1 }, { waffe: 'knueppel', fried: 1, fix: 1, schwenk: .2, tracht: 'buerger', x: 84, y: 980, a: 1.4 }],
    bubda: [{ id: 'toni2', waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht: 'junge23', klein: 1, x: 182, y: 978, a: .4 }],
    raeumt: [276, 322, 368, 414, 460].map(x => ({ waffe: 'enfield', fried: 1, tracht: 'polizei23', x, y: 440, a: 1.57, pfad: [[x === 460 ? 424 : x, 640, 1], [x === 460 ? 424 : x, 1500, 60]] })),
  },
  arbeit: [
    { id: 'huber', x: 318, y: 590, r: 40, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still' }, { id: 'fahne', x: 384, y: 742, r: 38, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still' },
    { id: 'goering', x: 456, y: 832, r: 38, dauer: 4.2, takt: .8, laut: 0, nimmt: 1, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk odeon_still & nicht odeon_getragen' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.4'], tu: ['ziel Am Rand stehen und zusehen', 'rein kette', 'rein menge', 'rein bub', 'rein zug', 'tipp rand'] },
    { id: 'toni1', wann: ['seit los 1.6'], tu: ['sag toni Ich seh nix! Sehen Sie was? Ich heiß Toni. Ich soll eigentlich Brot holen.'] },
    { id: 'vorn', wann: ['seit los 6.5'], tu: ['sag held Vorn stehen Stahlhelme quer über die Straße.'] },
    { id: 'toni2', wann: ['seit los 9'], tu: ['geh bub 322 770', 'sag toni Von da vorn sieht man besser!'] },
    { id: 'feuer', wann: ['seit los 15'], tu: ['merk odeon_feuer', 'hinlegen zug', 'hinlegen menge', 'hinlegen kette', 'fort bub', 'egon da', 'rein wund', 'rein goering', 'ziel Runter! Und den Jungen von der Straße holen', 'ende 322,764 zu Toni', 'tipp liegen'] },
    { id: 'ruft', wann: ['seit feuer 5'], tu: ['sag egon Sie! Mein Arm ist ganz warm!', 'tipp holen'] },
    { id: 'hat', wann: ['zieht'], tu: ['ziel In die Einfahrt, links', 'ende 170,992 bis in die Einfahrt', 'sag held Kopf unten lassen. Nicht den Arm ansehen. Mich ansehen.'] },
    { id: 'drin', wann: ['egonnah 160 992 66'], tu: ['merk odeon_junge', 'egon fort', 'rein bubda', 'sag toni2 Das Brot! Ich hab das Brotgeld noch in der Hand.', 'ziel Hier in der Einfahrt ist man sicher'] },
    { id: 'still', wann: ['seit feuer 42'], tu: ['vergiss odeon_feuer', 'merk odeon_still', 'punkt', 'auf menge', 'geh menge 370 1540', 'fort kette', 'ziel Zwei Binden. Wem hilfst du?', 'ende 50,583 bis zur Gasse', 'tipp binden'] },
    { id: 'stille', wann: ['seit still 2.5'], tu: ['sag held Vorbei. Irgendwo schlägt eine Uhr.'] },
    { id: 'flucht', wann: ['seit still 5'], tu: ['auf zug', 'geh zug 370 1540'] }, { id: 'leer', wann: ['seit still 19'], tu: ['fort zug', 'fort menge'] },
    { id: 'beihuber', wann: ['nah 318 590 90', 'merk odeon_still', 'nicht odeon_polizist'], tu: ['sag huber Bin ich tot? Sagen Sie es mir.'] }, { id: 'beifahne', wann: ['nah 384 742 70', 'merk odeon_still', 'nicht odeon_fahne'], tu: ['sag fahne Es hat doch geheißen, die schießen nicht.'] },
    { id: 'beigoering', wann: ['nah 456 832 70', 'merk odeon_still', 'nicht odeon_getragen', 'nicht goering_geholfen'], tu: ['sag goering Abbinden. Hier oben.'] },
    { id: 'hatpoli', wann: ['getan huber'], tu: ['merk odeon_polizist', 'sag huber Huber. Alois. Falls wer fragt.'] }, { id: 'hatfahne', wann: ['getan fahne'], tu: ['merk odeon_fahne', 'sag fahne Ich bin Bäcker. Ich hab um vier wieder Teig.'] }, { id: 'hatgoering', wann: ['getan goering'], tu: ['merk goering_geholfen', 'sag held Das ist Göring. Mein letzter Kommandeur … oder der von irgendwem.'] },
    { id: 'fertig', wann: ['fertige 2'], tu: ['ziel Kein Verbandzeug mehr. Weg hier, durch die Gasse', 'sag held Das war die letzte Binde.'] },
    { id: 'tragen', wann: ['seit still 27'], tu: ['merk odeon_getragen', 'fort goering', 'rein hof', 'sag held Sie tragen Göring in die Einfahrt. Eine Frau hilft ihm.'] },
    { id: 'raeumen', wann: ['seit still 40'], tu: ['rein raeumt', 'sag held Jetzt sperren sie die Straße ab. Wer noch hier ist, wird mitgenommen.', 'tipp gasse'] },
    { id: 'zuspaet', wann: ['seit still 72'], tu: ['aus gefasst'] }, { id: 'gasse', wann: ['nah 50 583 44', 'seit feuer 3'], tu: ['aus heim'] },
  ],
  tipps: {
    rand: ['Linker Daumen: gehen. Die Hauswände und die Einfahrt links geben Deckung.', 'W A S D: gehen. Die Hauswände und die Einfahrt links geben Deckung.'],
    liegen: ['HINLEGEN! Sie schießen in Brusthöhe. Wer liegt, liegt darunter.', 'Hinlegen mit der Leertaste! Sie schießen in Brusthöhe. Wer liegt, liegt darunter.'],
    holen: ['Zu dem Jungen kriechen und ZIEHEN. Hinter den Steinlöwen kommt nichts durch.', 'Zu dem Jungen kriechen und mit E ziehen. Hinter den Steinlöwen kommt nichts durch.'],
    binden: ['Du hast zwei Binden: eine aus dem Krieg und deinen Schal. Der Balken zeigt, wie viel Zeit einer noch hat.', 'Du hast zwei Binden: eine aus dem Krieg und deinen Schal. Der Balken zeigt, wie viel Zeit einer noch hat.'],
    gasse: ['Hinter der Feldherrnhalle geht links eine schmale Gasse ab.', 'Hinter der Feldherrnhalle geht links eine schmale Gasse ab.'],
  },
  ausgaenge: ['heim', 'gefasst', 'getroffen'], tafel: { gefasst: ['Festgehalten', '„Mitkommen. Alle, die hier noch stehen.“'], getroffen: ['Getroffen', 'Niemand hat auf dich gezielt.'] }, ende: { y: 860, t: 'bis zur Kette' },
  bericht(S, w, aus) { for (const k of ['odeon_feuer', 'odeon_still', 'odeon_getragen']) delete w[k]; if (aus === 'getroffen') for (const k of ['odeon_junge', 'odeon_polizist', 'odeon_fahne', 'goering_geholfen']) delete w[k]; },
  rufen: { horch: ['He!'], alarm: ['Halt!'], verloren: ['Weiter.'] }, rufe: { wund: ['held: Das war keiner, der mich meinte.', 'held: Unten bleiben. Unten bleiben.'], egonwund: ['egon: Au! Schon wieder!'] },
  szenen: {},
};

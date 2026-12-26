/* ===== Einsatz „Der Schatten“, Berlin, Juli 1936 =====
   Belegt: Am 16. Juli 1936 brachte die Polizei rund sechshundert Sinti und Roma aus der ganzen Stadt auf ein früheres Rieselfeld in Marzahn, damit Berlin vor den Olympischen Spielen „zigeunerfrei“ sei. Verlassen durften sie den Platz nur mit Erlaubnis der Polizei.
   Kaufhaus Wertheim am Leipziger Platz, der Verkehrsturm und die Baugrube der S-Bahn auf dem Potsdamer Platz, Haus Vaterland mit Rheinterrasse und künstlichem Gewitter, die Saarlandstraße (so hieß die Stresemannstraße von 1935 bis 1947), die Prinz-Albrecht-Straße mit der Gestapo, Europahaus, Hotel Excelsior und sein Tunnel zum Anhalter Bahnhof. Schilder gegen Juden wurden in diesen Wochen abgenommen.
   Erfunden: Nanni, Miss Abbott, der Mann mit dem Eis, der Weg und dass es an diesem Abend auf der Rheinterrasse gewitterte.
   Fünf Teile der Karte, von unten nach oben: Kaufhaus, Straße, Rheinterrasse, Tunnel, Bahnhofshalle. Regeln für die Männer, die einem nachgehen, in 05-spitzel.js. */
const mensch36 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .35, tracht, x, y, a, ...o });
const geher36 = (tracht, pfad, o = {}) => ({ waffe: 'knueppel', fried: 1, tracht, x: pfad[0][0], y: pfad[0][1], a: 0, rund: 1, pfad: pfad.slice(1).concat([pfad[0]]), ...o });
const riege36 = f => [[-13, 0], [13, 4], [-13, 30], [13, 34], [-13, 60], [13, 64], [-13, 90], [13, 94]].map(([u, v], i) => f(i % 3 ? 'turner36' : 'turner36b', 540 + u, 2004 + v));
const SPITZEL36 = { ab: 175, weit: 430, geduld: 5.5, nach: 4, wieder: 170 };
const fenster36 = (x0, x1, y) => [[x0, y, x1, y + 12, 44, 'haus36']];
EINSAETZE.schatten = {
  id: 'schatten', name: 'Der Schatten', ort: 'Berlin, Leipziger Platz', wann: 'Juli 1936, zwanzig vor sieben am Abend', mond: [.8, .8, 400], tag: 1, sonne: 1, ohne: 2, tarn: 1, scharf: .8, fang: 'gefasst', brav: 1, wurf: { nie: 1 }, flucht: 'Er greift zu! Weg hier',
  gruppenwort: ['Neben dir:'], zonen: [[20, 2760, 740, 3400], [0, 1180, 760, 2700], [20, 620, 740, 1120], [20, 470, 740, 590], [20, 20, 740, 440]],
  suche: [[380, 2940], [560, 3060], [330, 3180], [366, 1500], [300, 1690], [440, 2130], [530, 1560], [420, 1030], [150, 1020], [640, 1020], [380, 380], [280, 200], [560, 390]],
  tram: { y: 2400, b: 46, l: 300, v: 150, x0: -260, x1: 1020, takt: [7, 12] },
  karte: {
    w: 760, h: 3440, saat: 636, wellen: [[190, .5], [64, .3], [21, .2]],
    fliesen: [[36, 2776, 724, 3384, '#b3a78d', '#8f8570'], [36, 636, 724, 1104, '#7b5b40', '#6a4c34'], [36, 486, 724, 574, '#9c9688', '#7f7a6d'], [36, 36, 724, 424, '#8d8778', '#777163']],
    gehweg: [[0, 2520, 760, 2640], [130, 1430, 250, 2140], [480, 1330, 600, 2140], [250, 1330, 480, 1430], [600, 1330, 760, 1480]], asphalt: [[0, 2140, 760, 2520], [250, 1430, 480, 2140], [0, 1430, 130, 1480], [0, 1800, 130, 1880]], schienen: [[2400, 0, 760]],
    teppich: [[336, 2790, 424, 3370, '#6e2f27'], [60, 700, 124, 1080, '#39494a']], stufen: [[60, 652, 124, 700], [636, 1072, 700, 1104]],
    laub: [[150, 1980, 26, 0], [150, 1580, 28, 1], [580, 1560, 28, 2], [300, 1362, 30, 1], [440, 1362, 28, 2]],
    kasten: [
      /* Kaufhaus: vorn Regale, in der Mitte der Lichthof mit dem Brunnen, links Hüte, rechts der Fahrstuhl */
      [20, 2752, 340, 2776, 60, 'wand'], [340, 2752, 420, 2766, 60, 'gtuer'], [420, 2752, 740, 2776, 60, 'wand'], [20, 2776, 36, 3400, 60, 'wand'], [724, 2776, 740, 3010, 60, 'wand'], [690, 3010, 740, 3090, 60, 'lift'], [724, 3090, 740, 3400, 60, 'wand'], [36, 3384, 340, 3400, 60, 'wand'], [340, 3388, 420, 3400, 60, 'gtuer'], [420, 3384, 724, 3400, 60, 'wand'],
      [90, 3292, 290, 3318, 40, 'regal'], [474, 3292, 660, 3318, 14, 'theke'], [90, 3204, 290, 3230, 40, 'regal'], [470, 3204, 670, 3230, 40, 'regal'], [36, 3096, 44, 3150, 30, 'spiegel'], [110, 3104, 240, 3130, 14, 'theke'],
      [262, 3134, 286, 3158, 60, 'saeule36'], [474, 3134, 498, 3158, 60, 'saeule36'], [262, 2944, 286, 2968, 60, 'saeule36'], [474, 2944, 498, 2968, 60, 'saeule36'], [320, 2996, 440, 3104, 16, 'springbrunnen'], [118, 2990, 230, 3026, 14, 'theke'],
      [80, 2890, 300, 2916, 40, 'regal'], [460, 2890, 690, 2916, 40, 'regal'], [80, 2824, 240, 2850, 14, 'theke'], [520, 2824, 690, 2850, 14, 'theke'],
      /* Straße: unten das Kaufhaus, dann der Platz mit Verkehrsturm, Straßenbahn und Baugrube, dann die Saarlandstraße */
      [0, 2640, 760, 2752, 60, 'kaufhaus'], [340, 2632, 420, 2644, 60, 'gtuer'], [600, 2632, 660, 2644, 60, 'gtuer'], ...[60, 180, 480, 700].map(x => [x - 5, 2556, x + 5, 2566, 40, 'mast36']), [270, 2540, 300, 2570, 40, 'saeule'], [520, 2570, 580, 2584, 14, 'bank36'],
      [346, 2246, 414, 2314, 50, 'turm36'], [470, 2180, 670, 2192, 36, 'bauzaun'], [470, 2192, 482, 2340, 36, 'bauzaun'], [658, 2192, 670, 2340, 36, 'bauzaun'], [470, 2340, 670, 2352, 36, 'bauzaun'], [500, 2214, 560, 2300, 24, 'kiste'], [584, 2220, 636, 2320, 30, 'schuppen'],
      [150, 2200, 204, 2346, 40, 'bus36'], [60, 2220, 104, 2318, 22, 'auto36'], [250, 2452, 344, 2496, 22, 'auto36'], [560, 2450, 660, 2496, 22, 'auto36'],
      [600, 1740, 760, 2136, 60, 'vaterland'], [636, 2128, 700, 2142, 60, 'gtuer'], [594, 1770, 604, 1830, 60, 'gtuer'], [0, 1880, 130, 2140, 60, 'haus36'], [0, 1480, 130, 1800, 60, 'europa36'], [600, 1480, 760, 1740, 60, 'haus36'], [0, 1180, 250, 1430, 60, 'hotel36'], [90, 1422, 150, 1434, 60, 'gtuer'], [420, 1180, 760, 1330, 60, 'portal36'], [250, 1180, 420, 1330, 60, 'haus36'],
      ...[2060, 1900, 1720, 1540].flatMap(y => [[238, y - 5, 248, y + 5, 40, 'mast36'], [482, y + 45, 492, y + 55, 40, 'mast36']]), [140, 1660, 166, 1686, 40, 'saeule'], [562, 1900, 590, 1928, 40, 'saeule'], [262, 1960, 304, 2060, 22, 'auto36'], [262, 1740, 304, 1836, 22, 'auto36'], [412, 1590, 456, 1690, 22, 'auto36'], [620, 1370, 680, 1440, 14, 'bank36'], [230, 1436, 244, 1450, 40, 'latern36'], [486, 1440, 500, 1454, 40, 'latern36'],
      /* Rheinterrasse: hinten das Bild mit dem Rhein, davor Tische, links die Treppe zum Seitenausgang */
      [20, 620, 740, 636, 60, 'wand'], [20, 636, 36, 1120, 60, 'wand'], [724, 636, 740, 1120, 60, 'wand'], [36, 1104, 636, 1120, 60, 'wand'], [636, 1108, 700, 1120, 60, 'gtuer'], [700, 1104, 724, 1120, 60, 'wand'], [140, 636, 724, 730, 30, 'rhein'], [300, 748, 460, 800, 10, 'podium'],
      ...[[200, 850], [310, 880], [430, 860], [560, 830], [660, 880], [190, 970], [330, 990], [470, 960], [590, 970], [200, 1070], [380, 1080], [520, 1070]].map(([x, y]) => [x - 19, y - 19, x + 19, y + 19, 14, 'gtisch']), [262, 910, 286, 934, 60, 'saeule36'], [524, 900, 548, 924, 60, 'saeule36'], [120, 760, 132, 900, 34, 'gelaender'],
      /* Tunnel unter der Saarlandstraße mit fünf Läden */
      [20, 470, 740, 486, 60, 'wand'], [20, 486, 36, 590, 60, 'wand'], [724, 486, 740, 590, 60, 'wand'], [36, 574, 724, 590, 60, 'wand'], [36, 486, 724, 516, 30, 'laden36'],
      /* Bahnhofshalle: hinten der Zug, davor die Sperre */
      [20, 20, 740, 36, 60, 'wand'], [20, 36, 36, 440, 60, 'wand'], [724, 36, 740, 440, 60, 'wand'], [36, 424, 80, 440, 60, 'wand'], [80, 428, 150, 440, 60, 'gtuer'], [150, 424, 340, 440, 60, 'wand'], [340, 428, 420, 440, 60, 'gtuer'], [420, 424, 724, 440, 60, 'wand'],
      [40, 48, 720, 98, 44, 'dzug36'], [36, 126, 444, 138, 18, 'sperre36'], [500, 126, 724, 138, 18, 'sperre36'], [230, 250, 256, 276, 60, 'saeule36'], [500, 250, 526, 276, 60, 'saeule36'], [600, 330, 724, 372, 40, 'schalter36'], [100, 210, 170, 230, 14, 'bank36'], [330, 300, 392, 326, 24, 'kiste'], [40, 300, 90, 370, 40, 'bude'],
    ],
  },
  held: { x: 380, y: 3336, a: -1.57, tracht: 'held36' },
  lampen: [[160, 860, 50, .5, 300], [420, 900, 50, .5, 320], [640, 1000, 50, .5, 300], [260, 1040, 50, .45, 260], [110, 536, 44, .5, 170], [380, 536, 44, .5, 170], [650, 536, 44, .5, 170]],
  winden: [],
  gruppen: { nanni: [{ id: 'nanni', tracht: 'nanni36', klein: 1, v0: 100 }] },
  trupps: {
    jagd1: [{ waffe: 'knueppel', tracht: 'herr36', x: 380, y: 2800, a: 1.57, merk: .98 }, { waffe: 'knueppel', tracht: 'herr36b', x: 620, y: 3040, a: 3, merk: .98 }], jagd2: [{ waffe: 'knueppel', tracht: 'ledermantel', x: 150, y: 1846, a: 0, merk: .98 }, { waffe: 'knueppel', tracht: 'herr36', x: 40, y: 1450, a: 0, merk: .98 }, { waffe: 'knueppel', tracht: 'schupo', x: 420, y: 2300, a: 1.57, merk: .98 }], jagd4: [{ waffe: 'knueppel', tracht: 'schupo', x: 300, y: 180, a: 1.57, merk: .98 }, { waffe: 'knueppel', tracht: 'schupo', x: 650, y: 200, a: 1.57, merk: .98 }],
    laden: [
      mensch36('verk36', 566, 3334, -1.57, { id: 'verk' }), mensch36('dame36', 530, 3276, 1.5), mensch36('verk36', 170, 3144, -1.57), mensch36('dame36b', 216, 3090, 1.57),
      mensch36('dame36', 132, 2972, 1.4, { deckt: 1, klein: 1 }), mensch36('dame36c', 164, 2968, 1.6, { deckt: 1 }), mensch36('dame36b', 200, 2972, 1.7, { deckt: 1 }), mensch36('frau19', 140, 3044, -1.4, { deckt: 1 }), mensch36('dame36', 186, 3046, -1.6, { deckt: 1 }), mensch36('dame36c', 222, 3040, -1.8, { deckt: 1 }), mensch36('kind36', 246, 3008, 3, { deckt: 1, klein: 1 }),
      mensch36('kind36', 452, 3070, 3.1, { klein: 1 }), mensch36('herr36b', 470, 3044, 3.1), mensch36('verk36', 600, 2812, 1.57), mensch36('dame36c', 570, 2866, -1.5), mensch36('verk36', 150, 2812, 1.57), mensch36('herr36', 200, 2866, -1.6),
      geher36('dame36b', [[330, 3180, 1], [330, 2940, 2], [310, 2930, 1]]), geher36('herr36', [[560, 3180, 2], [560, 2960, 3], [440, 2936, 1], [452, 3170, 1]]), geher36('dame36', [[60, 2870, 2], [330, 2872, 1], [330, 2800, 3]]),
    ],
    eis: [{ waffe: 'knueppel', fried: 1, id: 'eis', tracht: 'eis36', x: 380, y: 3376, a: -1.57, seh: 900, spitzel: { name: 'Der mit dem Eis', ...SPITZEL36, eng: [[664, 3050, 130, 62], [70, 3130, 90, 240]] } }],
    platz: [
      mensch36('schupo', 380, 2326, 1.57, { id: 'schupo' }), mensch36('buerger', 322, 2556, 3, { id: 'schild' }), mensch36('stroh36', 104, 2590, 0, { deckt: 1 }), mensch36('dame36b', 132, 2576, 3, { deckt: 1 }), mensch36('stroh36', 128, 2606, -2, { deckt: 1, id: 'gast' }), mensch36('kind36', 96, 2616, .4, { deckt: 1, klein: 1 }),
      geher36('herr36', [[720, 2600, 2], [470, 2604, 1], [40, 2560, 2]]), geher36('dame36c', [[30, 2620, 1], [560, 2612, 3], [730, 2570, 1]]), geher36('herr36b', [[160, 2120, 0], [170, 1900, 3], [160, 1450, 2]]), geher36('dame36', [[210, 1470, 1], [190, 1790, 2], [200, 2110, 1]]), geher36('stroh36', [[570, 1460, 1], [576, 1700, 2], [520, 2110, 1]]), geher36('dame36b', [[520, 1640, 2], [530, 1440, 1], [320, 1390, 3]]),
      mensch36('kind36', 470, 1396, 1, { klein: 1, deckt: 1 }), mensch36('dame36', 446, 1384, .4, { deckt: 1 }), mensch36('herr36', 494, 1372, 2.2, { deckt: 1 }), mensch36('herr36b', 640, 2164, -1, { schwenk: .8 }),
    ],
    zeitung0: [mensch36('zeitung36', 112, 1846, 0, { id: 'zeitung0', schwenk: .1 })], zeitung: [{ waffe: 'knueppel', fried: 1, id: 'zeitung', tracht: 'zeitung36', x: 112, y: 1846, a: 0, seh: 900, spitzel: { name: 'Der mit der Zeitung', ab: 215, weit: 390, geduld: 4.5, nach: 6, wieder: 150 } }],
    zivil: [{ waffe: 'knueppel', fried: 1, id: 'zivil', tracht: 'stroh36', x: 380, y: 414, a: -1.57, seh: 900, spitzel: { name: 'Der vom Portal', ab: 165, weit: 380, geduld: 4.5, nach: 5, wieder: 140 } }],
    riege0: riege36((t, x, y) => mensch36(t, x, y, -1.4, { deckt: 1, schwenk: .6 })), riege: riege36((t, x, y) => ({ waffe: 'knueppel', fried: 1, deckt: 1, geht: 1, tracht: t, x, y, a: -1.57, pfad: [[x, y - 410, 0, 1.45], [x + 14, 1390 + (y - 2004) * .5, 9, 1.45], [582 + (x - 540) * .6, 1342, 0, 1.45]] })),
    posten: [mensch36('ss36', 556, 1350, 1.9, { id: 'posten', schwenk: .5 }), mensch36('kind36', 528, 1372, -.4, { klein: 1 })],
    gaeste: [
      mensch36('kellner36', 380, 822, 1.57, { id: 'kellner' }), geher36('kellner36', [[260, 820, 2], [260, 1030, 2], [430, 1020, 2], [500, 800, 2]]), mensch36('herr36', 176, 846, 0), mensch36('dame36', 224, 846, 3.1), mensch36('dame36b', 286, 880, 0), mensch36('herr36b', 334, 880, 3.1), mensch36('herr36', 536, 830, 0), mensch36('dame36c', 584, 830, 3.1), mensch36('stroh36', 166, 970, 0), mensch36('dame36', 214, 970, 3.1), mensch36('dame36b', 446, 960, 0), mensch36('herr36', 494, 960, 3.1), mensch36('herr36b', 566, 970, 0), mensch36('dame36c', 614, 970, 3.1), mensch36('dame36', 356, 1080, 0), mensch36('kind36', 404, 1080, 3.1, { klein: 1 }),
    ],
    gang: [geher36('dame36b', [[640, 548, 2], [90, 552, 2]]), geher36('herr36', [[120, 536, 3], [690, 538, 2]]), mensch36('dame36', 330, 532, -1.57, { deckt: 1 }), mensch36('herr36b', 362, 530, -1.57, { deckt: 1 }), mensch36('stroh36', 392, 534, -1.4, { deckt: 1 }), mensch36('kind36', 350, 554, -1.5, { deckt: 1, klein: 1 })],
    halle: [
      mensch36('beamter36', 472, 118, 1.57, { id: 'beamter' }), mensch36('abbott36', 566, 170, 2.2, { id: 'abbott', seh: 900, schwenk: .7 }), mensch36('herr36', 150, 300, .4, { deckt: 1 }), mensch36('dame36b', 182, 290, 2.6, { deckt: 1 }), mensch36('kind36', 160, 332, -.6, { deckt: 1, klein: 1 }), mensch36('herr36b', 190, 330, -2, { deckt: 1 }), mensch36('dame36', 170, 262, 1.4, { deckt: 1 }),
      mensch36('stroh36', 420, 236, .6, { deckt: 1 }), mensch36('dame36c', 448, 252, 3, { deckt: 1 }), mensch36('kind36', 426, 270, -.5, { deckt: 1, klein: 1 }), mensch36('herr36', 398, 258, .2, { deckt: 1 }), mensch36('herr36b', 640, 316, 1.57), mensch36('dame36', 676, 312, 1.57), geher36('dame36b', [[60, 170, 2], [330, 170, 2], [330, 390, 1], [200, 400, 1]]), geher36('herr36', [[690, 200, 2], [560, 400, 2], [420, 390, 1]]),
    ],
  },
  arbeit: [{ id: 'spiegel', x: 66, y: 3122, r: 40, dauer: 2, takt: .8, laut: 0, knopf: 'HUT PROBIEREN', b: 'heben', wenn: 'nicht spiegel_' }, { id: 'zaun', x: 440, y: 2360, r: 30, dauer: 1.6, takt: .8, laut: 0, knopf: 'DURCHSCHAUEN', b: 'heben', wenn: 'nicht zaun_' }],
  dinge: [],
  ablauf: [
    /* Kaufhaus */
    { id: 'los', wann: ['zeit .3'], tu: ['kommt nanni 380 3356', 'rein laden', 'ziel Durch das Kaufhaus zum Leipziger Platz', 'ende 380,2786 zum Ausgang', 'tipp gehen'] },
    { id: 'n1', wann: ['seit los 1.6'], tu: ['sag nanni Darf ich was anfassen?'] }, { id: 'n2', wann: ['seit los 4.6'], tu: ['sag held Nur gucken. Und wenn ich stehen bleibe, bleibst du auch stehen.'] },
    { id: 'eis', wann: ['seit los 4'], tu: ['rein eis'] }, { id: 'steh', wann: ['seit los 9'], tu: ['tipp steh'] }, { id: 'gong', wann: ['seit los 17', 'unten 2760'], tu: ['sag verk Die Herrschaften, wir schließen um sieben!'] },
    { id: 'hut', wann: ['unten 2760', 'nah 110 3140 110', 'nicht spiegel_'], tu: ['tipp spiegel'] },
    { id: 'spiegel', wann: ['getan spiegel'], tu: ['merk spiegel_', 'blatt spiegel'] }, { id: 'spiegel2', wann: ['merk gesehen_'], tu: ['zeig eis', 'tipp auge'] },
    { id: 'selbst', wann: ['seit eis 19', 'nicht gesehen_', 'beschattet'], tu: ['zeig eis', 'merk gesehen_', 'sag nanni Der Mann da hinten isst sein Eis gar nicht.'] },
    { id: 'lift1', wann: ['unten 2760', 'nah 640 3050 90'], tu: ['tipp lift'] },
    { id: 'lift', wann: ['nah 664 3050 26', 'schattennah 150', 'nicht lift_'], tu: ['merk lift_', 'blatt lift'] }, { id: 'lift0', wann: ['nah 664 3050 26', 'nicht lift_'], tu: ['merk lift_', 'merk runter_', 'sag nanni Der hat extra eine Uniform an, bloß zum Knöpfedrücken.'] },
    { id: 'lab', wann: ['merk lift_ab_'], tu: ['zeig eis', 'verdacht .25', 'abhaengen', 'merk runter_'] }, { id: 'lmit', wann: ['merk lift_mit_'], tu: ['zeig eis', 'merk runter_'] },
    { id: 'runter', wann: ['merk runter_'], tu: ['setz 630 2600'] }, { id: 'tuer', wann: ['nah 380 2790 24'], tu: ['setz 380 2600'] },
    /* Greift einer zu, sind sofort mehr da, und am Bahnhof wissen sie Bescheid */
    { id: 'jagd1', wann: ['war greift', 'unten 2760'], tu: ['rein jagd1'] }, { id: 'jagd2', wann: ['war greift', 'oben 2700', 'unten 1180'], tu: ['fort zeitung0', 'fort posten', 'rein jagd2', 'merk gejagt_', 'sag held Am Portal wissen sie jetzt Bescheid. Wir müssen anders hinein.', 'ziel Durch den Tunnel im Hotel Excelsior', 'ende 120,1440 zum Hotel Excelsior'] }, { id: 'jagd4', wann: ['war greift', 'oben 440'], tu: ['rein jagd4'] },
    /* Platz */
    { id: 'strasse', wann: ['oben 2700'], tu: ['fort laden', 'rein platz', 'rein zeitung0', 'rein riege0', 'rein posten', 'mond .96', 'punkt', 'ziel Über den Platz zum Anhalter Bahnhof', 'ende 590,1346 zum Bahnhof'] },
    { id: 's1', wann: ['seit strasse 1.5'], tu: ['sag nanni So viele Fahnen. Hat wer Geburtstag?'] }, { id: 's2', wann: ['seit strasse 5'], tu: ['sag held Besuch kommt. Die ganze Welt kommt zu Besuch.'] },
    { id: 'schild', wann: ['oben 2700', 'nah 322 2556 120'], tu: ['sag schild Weisung von oben. Die Schilder gegen die Juden kommen runter, solange die Ausländer da sind. Nachher häng ick se wieder hin.'] }, { id: 'gast', wann: ['oben 2700', 'nah 120 2596 120'], tu: ['sag gast Such friendly people. And so clean!'] },
    { id: 'tram', wann: ['oben 2520', 'unten 2300'], tu: ['tipp tram'] }, { id: 'schupo', wann: ['nah 380 2400 90', 'seit tram 4'], tu: ['sag schupo Bitte nicht auf den Schienen spazieren, mein Herr! Danke sehr!'] }, { id: 'zaun', wann: ['getan zaun'], tu: ['merk zaun_', 'sag nanni Da wohnt keiner. Da ist bloß ein Loch.'] },
    { id: 'fruehweg', wann: ['allein', 'oben 2700', 'unten 2240'], tu: ['merk frueh_'] },
    { id: 'hinweis', wann: ['oben 2150', 'unten 1980'], tu: ['sag held Links kommt die Prinz-Albrecht-Straße. Da sitzt die Gestapo. Lieber auf der rechten Seite gehen.'] },
    { id: 'vater', wann: ['nah 650 2170 100', 'unten 2130'], tu: ['tipp vater', 'sag nanni Da steht, hier gewittert es.'] },
    { id: 'streif', wann: ['merk frueh_', 'oben 1990', 'unten 1780', 'allein', 'nicht rhein_'], tu: ['streif eis 366 1470 366 1580', 'zeig eis', 'sag nanni Da vorn. Der mit dem Eis. Der hat uns überholt.', 'tipp vorbei'] },
    { id: 'zwei', wann: ['nah 150 1846 150', 'oben 2100', 'unten 1600', 'beschattet', 'nicht rhein_'], tu: ['fort zeitung0', 'rein zeitung', 'zeig zeitung', 'merk zwei_', 'sag held Noch einer. Der mit der Zeitung liest sie verkehrt herum.'] },
    { id: 'riege1', wann: ['nah 540 2050 130', 'oben 2180', 'unten 1900'], tu: ['fort riege0', 'rein riege', 'tipp riege'] },
    /* Haus Vaterland */
    { id: 'rhein', wann: ['nah 668 2154 26', 'nicht rhein_'], tu: ['merk rhein_', 'merk drin_', 'rein gaeste', 'mond .6', 'setz 668 1070', 'ziel Zur Treppe auf der anderen Seite', 'ende 92,690 zur Treppe'] },
    { id: 'gew0', wann: ['merk drin_', 'seit rhein 4'], oft: 34, tu: ['merk gewitter36', 'sag kellner Meine Herrschaften, bitte bleiben Sie sitzen: das Gewitter!', 'tipp dunkel'] },
    { id: 'gew1', wann: ['merk drin_', 'seit gew0 2.2'], oft: 34, tu: ['merk finster', 'mond .1', 'lampe 0 aus', 'lampe 1 aus', 'lampe 2 aus', 'lampe 3 aus', 'donner'] }, { id: 'gew2', wann: ['merk drin_', 'seit gew0 4.6'], oft: 34, tu: ['donner'] }, { id: 'gew3', wann: ['merk drin_', 'seit gew0 7.6'], oft: 34, tu: ['donner'] }, { id: 'gew4', wann: ['merk drin_', 'seit gew0 11'], oft: 34, tu: ['donner'] },
    { id: 'gew5', wann: ['merk drin_', 'seit gew0 14'], oft: 34, tu: ['vergiss finster', 'mond .6', 'lampe 0 an', 'lampe 1 an', 'lampe 2 an', 'lampe 3 an'] },
    { id: 'nass', wann: ['merk drin_', 'seit gew0 8.6'], tu: ['sag nanni Man wird ja gar nicht nass.'] },
    { id: 'raus', wann: ['merk drin_', 'nah 92 690 26'], tu: ['vergiss drin_', 'vergiss finster', 'fort gaeste', 'mond .96', 'setz 570 1800', 'ziel Weiter zum Anhalter Bahnhof', 'ende 590,1346 zum Bahnhof'] },
    /* Bahnhof: durch das Portal oder durch den Tunnel */
    { id: 'wahl', wann: ['oben 1640', 'unten 1430'], tu: ['punkt', 'tipp tunnel'] }, { id: 'excel', wann: ['nah 120 1470 90', 'unten 1430'], tu: ['ziel Durch das Portal oder durch den Tunnel im Hotel Excelsior'] },
    { id: 'portal', wann: ['nah 590 1352 34', 'nicht gejagt_'], tu: ['blatt portal'] }, { id: 'portal0', wann: ['nah 590 1352 34', 'merk gejagt_'], tu: ['aus gefasst'] }, { id: 'portal2', wann: ['merk portal_'], tu: ['setz 380 400'] },
    { id: 'gang', wann: ['nah 120 1444 24'], tu: ['rein gang', 'mond .55', 'setz 66 540', 'ziel Unter der Straße hindurch', 'ende 700,540 zum Bahnhof'] }, { id: 'gang1', wann: ['seit gang 2'], tu: ['sag nanni Hier unten kann man ihn im Fenster sehen.'] }, { id: 'gang2', wann: ['nah 700 540 28', 'unten 460'], tu: ['fort gang', 'setz 115 398'] },
    { id: 'halle', wann: ['oben 445'], tu: ['fort platz', 'fort zeitung0', 'fort riege', 'fort riege0', 'fort posten', 'rein halle', 'mond .62', 'punkt', 'ziel Miss Abbott wartet an der Sperre. Bring ihr keinen mit', 'ende 540,196 zu Miss Abbott'] },
    { id: 'zivil', wann: ['merk posten_', 'seit halle 4', 'nicht zwei_'], tu: ['rein zivil', 'zeig zivil', 'sag nanni Der von der Tür ist auch da. Ohne Uniform.'] },
    { id: 'uhr', wann: ['seit halle 2.5'], tu: ['sag abbott …', 'sag held Sie tut, als läse sie den Fahrplan.'] },
    { id: 'gabe', wann: ['allein', 'nah 546 196 62', 'oben 440'], tu: ['blatt sperre'] }, { id: 'zug', wann: ['merk ab_'], tu: ['aus zug'] },
    { id: 'frage', wann: ['beschattet', 'nah 546 196 70', 'oben 440'], tu: ['blatt frage'] }, { id: 'umweg', wann: ['merk umweg_'], tu: ['ziel Häng ihn ab. Dann zu Miss Abbott', 'tipp menge'] }, { id: 'frage2', wann: ['merk umweg_', 'beschattet', 'seit frage 14', 'nah 546 196 70'], tu: ['blatt frage2'] },
    { id: 'weg', wann: ['fort nanni'], tu: ['aus gefasst'] }, { id: 'allein', wann: ['merk nanni_allein36'], tu: ['aus allein'] }, { id: 'mit', wann: ['merk mit_'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Nanni geht in deiner Spur. Wer hier rennt, fällt auf.', 'W A S D: gehen. Nanni geht in deiner Spur. Wer hier rennt (Umschalt), fällt auf.'], steh: ['Bleib einmal stehen. Wer dann auch stehen bleibt, gehört zu dir.', 'Bleib einmal stehen. Wer dann auch stehen bleibt, gehört zu dir.'],
    spiegel: ['Links steht ein Spiegel bei den Hüten. Darin sieht man, wer hinter einem steht.', 'Links steht ein Spiegel bei den Hüten. Darin sieht man, wer hinter einem steht.'], auge: ['Das Auge über ihm ist offen, solange er dich sieht. Regale, Leute und Türen schließen es. Bleibt es lange genug zu, hat er dich verloren.', 'Das Auge über ihm ist offen, solange er dich sieht. Regale, Leute und Türen schließen es. Bleibt es lange genug zu, hat er dich verloren.'],
    lift: ['Der Fahrstuhl fährt bis zum Nebenausgang hinunter.', 'Der Fahrstuhl fährt bis zum Nebenausgang hinunter.'], tram: ['Eine Straßenbahn ist dreißig Meter lang. Was hinter ihr geschieht, sieht vor ihr keiner.', 'Eine Straßenbahn ist dreißig Meter lang. Was hinter ihr geschieht, sieht vor ihr keiner.'],
    vater: ['Haus Vaterland: vorn hinein, an der Seite wieder hinaus. Und dazwischen machen sie Wetter.', 'Haus Vaterland: vorn hinein, an der Seite wieder hinaus. Und dazwischen machen sie Wetter.'], riege: ['Turnerinnen, zwei und zwei. Geh langsam mitten zwischen ihnen mit, dann sieht dich keiner.', 'Turnerinnen, zwei und zwei. Geh mitten zwischen ihnen mit, dann sieht dich keiner.'],
    vorbei: ['Er sucht euch. Geh an der Hauswand vorbei, wenn er in die andere Richtung schaut, oder in einer Gruppe.', 'Er sucht euch. Geh an der Hauswand vorbei, wenn er in die andere Richtung schaut, oder in einer Gruppe.'], dunkel: ['Gleich geht das Licht aus. Dann zur Treppe links oben.', 'Gleich geht das Licht aus. Dann zur Treppe links oben.'],
    tunnel: ['Vor dem Portal steht einer in Schwarz. Links im Hotel Excelsior geht ein Tunnel unter der Straße hindurch bis in den Bahnhof.', 'Vor dem Portal steht einer in Schwarz. Links im Hotel Excelsior geht ein Tunnel unter der Straße hindurch bis in den Bahnhof.'], menge: ['Stell dich mitten in eine Reisegruppe und warte. Er sucht einen, der geht.', 'Stell dich mitten in eine Reisegruppe und warte. Er sucht einen, der geht.'],
  },
  ausgaenge: ['zug', 'allein', 'gefasst'],
  tafel: { gefasst: ['„Kommen Sie mal mit“', 'Eine Hand auf deiner Schulter, eine auf Nannis Koffer. Sie fragen dich nichts. Sie fragen Nanni, wie sie heißt.'] },
  ende: { y: 2786, t: 'zum Ausgang' },
  bericht(S, w, aus) { if (aus === 'gefasst') delete w.nanni_allein36; },
  rufen: { alarm: ['Halt! Sie da!', 'Stehen bleiben!'], verloren: ['Verflucht.', 'Weg.'], horch: ['Moment mal.'] },
  rufe: { einerweg: ['nanni: Der eine ist weg. Der andere nicht.'], abgehaengt: ['nanni: Jetzt ist er weg.', 'nanni: Wieder weg. Der kann das nicht gut.', 'held: Nicht umdrehen. Weitergehen.'], wieder: ['nanni: Er ist wieder da.', 'held: Da ist er wieder.'], dichter: ['held: Langsamer. Er kommt näher.', 'nanni: Er guckt nicht mehr so nett.'], greift: ['held: Lauf, Nanni!'], entkommen: ['nanni: Sein Eis ist runtergefallen.'] },
  szenen: {
    spiegel: `
@ kaufhaus | eismann36 26 weit +eis | nanni36 62 +koffer | du r nah
> Du setzt einen Strohhut auf, der dir nicht steht. Im Spiegel siehst du dich, darunter Nanni, und hinter euch, zwischen den Damenhüten, einen Mann in einem hellen Anzug. Er hält ein Eis in der Hand.
nanni36: Der isst das gar nicht.
> Sie hat recht. Es tropft ihm auf den Schuh, und er merkt es nicht.
{dann eismann36, gesehen_}`,
    lift: `
@ kaufhaus | junge36 l | eismann36 44 nah +eis | nanni36 66 +koffer | du r nah
> Der Fahrstuhl hat ein Gitter aus Messing und einen Jungen in Uniform. Er will gerade schließen, da schiebt sich noch jemand herein: ein Mann in einem hellen Anzug, mit einem Eis in der Hand. Es tropft ihm auf den Schuh, und er merkt es nicht.
nanni36: I am very pleased to meet you.
> Der Mann sieht zu ihr hinunter. Dann lüftet er den Hut. Er sieht aus wie jemand, der sich Geburtstage merkt.
junge36: Erster Stock! Stoffe, Kurzwaren, Handschuhe!
> Das Gitter geht auf. Der Mann tritt einen halben Schritt zur Seite und wartet, dass ihr zuerst aussteigt.
?? Er will hinter euch bleiben. Was tust du?
? „Bitte, nach Ihnen.“ Und du bleibst stehen. {eismann36, gesehen_, lift_ab_} -> nach
? Aussteigen und so tun, als suchtest du Handschuhe. {eismann36, gesehen_, lift_mit_} -> mit
:nach
> Er zögert. Hinter euch warten drei Damen mit Paketen, und die vorderste sagt: „Nun gehen Sie schon, Mann.“ Er geht. Der Junge in Uniform zieht das Gitter zu.
> Durch das Messing seht ihr ihn kleiner werden. Er hebt das Eis ein wenig, als wollte er euch zuprosten.
junge36: Abwärts! Leipziger Platz!
-> ende
:mit
> Ihr geht einmal um den Tisch mit den Handschuhen. Er geht auch einmal um den Tisch. Dann fahrt ihr wieder hinunter, alle drei, und keiner sagt etwas. Nanni zählt die Knöpfe an der Uniform.
junge36: Erdgeschoss! Leipziger Platz!`,
    portal: `
@ bahnhof | posten36 l nah froh +faehnchen | nanni36 mr nah +koffer | du r nah
> Vor dem Portal verteilt ein junger Mann in Schwarz Fähnchen an die Kinder. In allen Zeitungen steht, man soll zu den Gästen freundlich sein. Er ist es gern. Er geht vor Nanni in die Hocke.
posten36 (froh): Na, kleines Fräulein? Wo soll es denn hingehen?
nanni36: I am very pleased to meet you.
posten36 (froh): England! Mensch! Welcome!
> Er drückt ihr ein Fähnchen in die Hand, das rote, mit dem Haken. Nanni macht einen Knicks, wie Miss Abbott es ihr gezeigt hat. Dann richtet er sich auf und sieht dich an.
posten36: Und Sie gehören dazu?
?? Sie hat gerade Englisch gesprochen. Was bist du für sie?
? „Ich bringe sie nur zu ihrer Tante. An den Zug.“ {faehnchen36, portal_} -> tante
? „Das ist meine Tochter.“ {faehnchen36, portal_, posten_} -> tochter
:tante
posten36 (froh): Dann beeilen Sie sich. Grüßen Sie England von uns!
> Er hält euch die Tür auf.
-> ende
:tochter
> Er sieht Nanni an, dann dich, dann noch einmal Nanni.
posten36: Ihre Tochter spricht aber gut Englisch.
> Er hält euch die Tür auf. Im Glas siehst du, wie er jemandem zunickt.`,
    sperre: `
@ bahnhof | abbott l nah | sperre36 40 weit | nanni36 60 nah +koffer | du r nah
> Miss Abbott geht in die Knie und rückt Nanni den Hut gerade, als hätte sie das schon hundertmal getan.
abbott: There you are, darling.
> Das ist für den Mann mit der Zange. Er sieht die Fahrkarten an und dann das Mädchen.
sperre36: Und das Fräulein reist nach Basel? So spät noch?
> Miss Abbott übersetzt es ihr, laut und langsam, wie man mit einem Kind spricht, das kein Deutsch kann. Nanni holt Luft.
nanni36: I am very pleased to meet you.
sperre36 (froh): Ganz meinerseits.
> Er knipst zweimal.
{dann ab_}`,
    frage: `
@ bahnhof | abbott l | leute 40 60 s80 | nanni36 64 nah +koffer | du r nah
> Miss Abbott steht an der Sperre, zwei Fahrkarten in der Hand. Sie sieht euch kommen. Dann sieht sie, wer hinter euch kommt, und liest wieder den Fahrplan.
> Wer jetzt zu ihr geht, dessen Zug fährt nicht weit. In zehn Minuten geht der nach Basel.
?? Nanni sieht zu dir hoch. Was tust du?
? Sie allein gehen lassen und den Mann von ihr wegziehen. {nanni_allein36} -> weg
? Noch einmal mit ihr zurück unter die Leute und ihn abhängen. {umweg_} -> umweg
? Zusammen hingehen. In einem Bahnhof voller Ausländer greift er nicht zu. {mit_} -> mit
:weg
held: Siehst du die Frau mit dem grauen Hut? Du gehst hin und sagst deinen Satz.
nanni36: Und du?
held: Ich rede mit dem Herrn.
> Du drehst dich um und gehst geradewegs auf ihn zu.
-> ende
:umweg
> Du gehst an Miss Abbott vorbei, als wäre sie eine Säule. Sie blättert um.
-> ende
:mit
> Er greift nicht zu. Er stellt sich neben euch, zieht den Hut und fragt Nanni auf Deutsch, wie ihre Mama heißt. Und Nanni sagt es ihm, weil man auf so eine Frage antwortet.`,
    frage2: `
@ bahnhof | abbott l | leute 40 60 s80 | nanni36 64 nah +koffer | du r nah
> Er ist immer noch da. Auf dem Bahnsteig rufen sie: „Einsteigen!“ Miss Abbott hat das Kursbuch zugeklappt.
?? Länger kannst du nicht warten. Was tust du?
? Sie allein gehen lassen und den Mann von ihr wegziehen. {nanni_allein36} -> weg
? Zusammen hingehen. In einem Bahnhof voller Ausländer greift er nicht zu. {mit_} -> mit
:weg
held: Siehst du die Frau mit dem grauen Hut? Lauf hin und sag deinen Satz.
nanni36: Und du?
held: Ich rede mit dem Herrn.
> Du drehst dich um und gehst geradewegs auf ihn zu.
-> ende
:mit
> Er greift nicht zu. Er stellt sich neben euch, zieht den Hut und fragt Nanni auf Deutsch, wie ihre Mama heißt. Und Nanni sagt es ihm, weil man auf so eine Frage antwortet.`,
  },
};

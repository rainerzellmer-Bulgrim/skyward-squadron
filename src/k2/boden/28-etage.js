/* ===== Einsatz „Vierte Etage“, Berlin-Treptow, 30. Juni 1934 =====
   Belegt: Am 30. Juni 1934 ließ Hitler die Führung der SA verhaften und ermorden. In Berlin leiteten Göring, Himmler und Heydrich die Aktion, Greifkommandos der SS, des SD, der Gestapo und der Landespolizei fuhren mit Listen durch die Stadt. Etwa neunzig Tote sind mit Namen bekannt, viele wurden in der Kaserne in Lichterfelde erschossen.
   Vom 21. bis 26. Juni 1933 hatte die SA in Köpenick bis zu 500 Menschen in Sturmlokale verschleppt und gefoltert, mindestens 24 starben. Leichen in Säcken trieben an der Grünauer Fähre an. Für den Juli 1934 war die ganze SA beurlaubt.
   Erfunden: das Haus, die Lauben, Herr Nickel, Frau Zabel und ihr Sohn Fritz, Sturmführer Reichelt, das Wachbuch, die Sperre am Bahnhof und dass Willi auf einer Liste stand.
   Drei Teile der Karte: Straße, Höfe und Lauben (unten), der vierte Stock, der Trockenboden (oben). Oben am Rand steht, wie nah sie sind. Es kommt keiner von selbst auf den Boden, der Willis Stiefel nicht hört. */
const garten_ = (x0, y0, x1, y1, tore) => { const l = [], kante = (quer, fest, a, b, t) => { let v = a; for (const [s, e] of t) { if (s > v) l.push(quer ? [v, fest, s, fest + 12, 26, 'hecke'] : [fest, v, fest + 12, s, 26, 'hecke']); v = e; } if (v < b) l.push(quer ? [v, fest, b, fest + 12, 26, 'hecke'] : [fest, v, fest + 12, b, 26, 'hecke']); }; kante(1, y0, x0, x1, tore.n || []); kante(1, y1 - 12, x0, x1, tore.s || []); kante(0, x0, y0 + 12, y1 - 12, tore.w || []); kante(0, x1 - 12, y0 + 12, y1 - 12, tore.o || []); return l; };
const BAEUME34 = [[210, 2832, 34], [390, 2832, 36], [500, 2832, 33], [664, 2934, 34], [250, 2070, 40], [90, 1980, 32], [510, 2060, 38], [640, 2140, 36], [120, 1790, 34], [480, 1770, 36], [660, 1690, 40], [330, 2440, 48]];
const mensch34 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht, x, y, a, ...o });
EINSAETZE.etage = {
  id: 'etage', name: 'Vierte Etage', ort: 'Berlin-Treptow', wann: '30. Juni 1934, zehn nach fünf am Nachmittag', mond: [.9, .9, 400], tag: 1, sonne: 1, ohne: 2, tarn: 1, scharf: .5, fang: 'gefasst', wurf: { n: 'Steine' }, flucht: 'Gesehen! Weg hier',
  gruppenwort: ['Bei dir:'], laut: 'Die S-Bahn: Man hört dich kaum', zugbahn: { y: 1312, x0: -420, x1: 1180 },
  zonen: [[0, 1280, 760, 3000], [60, 700, 700, 1240], [20, 40, 740, 620]],
  zaehl: { wer: 'held', bis: 8, takt: 15, worte: [
    ['bei Nummer 14', '', ''], ['vor dem Haus', 'held', 'Eine Wagentür schlägt.'], ['im ersten Stock', 'held', 'Sie sind im Haus.'], ['im zweiten Stock', 'held', 'Zweiter Stock. Sie klingeln nicht, sie klopfen.'], ['im dritten Stock', 'willi', 'Das ist bei Schröters. Ein Stockwerk noch.'], ['vor der Tür', 'held', 'Sie sind da.'], ['in der Wohnung', 'willi', 'Jetzt sind sie bei mir drin.'], ['auf dem Trockenboden', 'willi', 'Sie kommen herauf!'], ['überall', '', '']] },
  karte: {
    w: 760, h: 3000, saat: 634, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2800, 760, 2950], [640, 2640, 700, 2800], [0, 1344, 760, 1460]], kohle: [[60, 2400, 22, 9]],
    dielen: [[76, 716, 684, 1224], [36, 56, 724, 604]], stufen: [[540, 1130, 664, 1218], [556, 722, 652, 784], [286, 536, 356, 602], [640, 536, 716, 602]],
    weg: [[338, 1460, 422, 1862], [338, 1918, 422, 2292], [0, 1862, 760, 1918], [0, 2292, 760, 2350]], wiese: [[42, 1492, 326, 1848], [434, 1492, 718, 1848], [42, 1932, 326, 2278], [434, 1932, 718, 2278]],
    beete: [[60, 1620, 118, 1760, 'kohl'], [250, 1500, 316, 1560, 'blumen'], [450, 1690, 600, 1740, 'kohl'], [450, 1510, 590, 1560, 'stangen'], [180, 1950, 310, 1990, 'blumen'], [190, 2150, 312, 2210, 'kohl'], [450, 1950, 540, 2000, 'stangen'], [600, 2190, 700, 2260, 'kohl'], [570, 1950, 700, 1984, 'blumen']],
    laub: BAEUME34.map(([x, y, r], i) => [x, y, r, i]),
    kasten: [
      /* Straße: Häuserzeile mit Nummer 14, 20, 22, dazwischen eine Einfahrt; der Wagen steht vor Nummer 14 */
      [0, 2950, 760, 3000, 60, 'haus'], [0, 2640, 170, 2800, 60, 'haus'], [170, 2640, 420, 2800, 60, 'haus'], [420, 2640, 640, 2800, 60, 'haus'], [700, 2640, 760, 2800, 60, 'haus'], [64, 2788, 104, 2800, 60, 'eingang'], [292, 2788, 332, 2800, 60, 'eingang'], [520, 2788, 560, 2800, 60, 'eingang'], [28, 2862, 134, 2906, 24, 'auto34'], [566, 2812, 592, 2838, 40, 'saeule'],
      /* Zwei Höfe mit Hintertüren, dahinter die Mauer zu den Gärten */
      [0, 2350, 20, 2640, 60, 'haus'], [740, 2350, 760, 2640, 60, 'haus'], [20, 2350, 560, 2366, 30, 'mauer'], [622, 2350, 740, 2366, 30, 'mauer'], [424, 2366, 434, 2470, 30, 'mauer'], [424, 2534, 434, 2640, 30, 'mauer'], [292, 2632, 332, 2640, 60, 'wtuer'], [540, 2632, 580, 2640, 60, 'wtuer'],
      [40, 2560, 90, 2600, 24, 'kiste'], [96, 2566, 140, 2600, 24, 'kiste'], [150, 2430, 220, 2436, 20, 'stange'], [360, 2600, 416, 2632, 24, 'kiste'], [450, 2400, 530, 2440, 30, 'schuppen'], [690, 2430, 738, 2470, 20, 'karren'], [470, 2520, 610, 2528, 40, 'waesche'],
      ...garten_(30, 1480, 338, 1860, { s: [[140, 200]], o: [[1636, 1696]] }), ...garten_(30, 1920, 338, 2290, { n: [[140, 200]], s: [[236, 296]] }), ...garten_(422, 1480, 730, 1860, { w: [[1580, 1640]], s: [[560, 620]] }), ...garten_(422, 1920, 730, 2290, { n: [[560, 620]], s: [[560, 620]] }),
      [60, 1510, 150, 1590, 40, 'laube'], [176, 1722, 300, 1730, 40, 'waesche'], [214, 1580, 262, 1612, 14, 'tisch'], [622, 1506, 712, 1586, 40, 'laube'], [60, 2170, 160, 2256, 40, 'laube'], [440, 2170, 540, 2256, 40, 'laube'], [130, 2050, 178, 2082, 14, 'tisch'], [660, 2020, 706, 2060, 24, 'kiste'],
      ...BAEUME34.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']),
      /* S-Bahn: der Viadukt und der Eingang */
      [0, 1280, 760, 1344, 60, 'hochbahn'], [100, 1332, 150, 1346, 60, 'eingang'], [560, 1360, 640, 1404, 34, 'bude'],
      /* Vierter Stock: links Willis Wohnung mit Küche und Kammer, rechts die Treppe und die Tür von Frau Zabel */
      [60, 700, 700, 716, 60, 'wand'], [60, 700, 76, 1240, 60, 'wand'], [684, 700, 700, 1240, 60, 'wand'], [60, 1224, 130, 1240, 60, 'wand'], [130, 1224, 200, 1240, 11, 'fenster'], [200, 1224, 300, 1240, 60, 'wand'], [300, 1224, 370, 1240, 11, 'fenster'], [370, 1224, 700, 1240, 60, 'wand'],
      [508, 716, 520, 898, 60, 'wand'], [508, 952, 520, 1224, 60, 'wand'], [428, 716, 440, 822, 60, 'wand'], [428, 878, 440, 1048, 60, 'wand'], [428, 1108, 440, 1224, 60, 'wand'], [76, 960, 428, 972, 60, 'wand'], [677, 892, 684, 950, 60, 'wtuer'],
      [80, 976, 134, 1030, 34, 'ofen'], [216, 1086, 312, 1140, 14, 'tisch'], [290, 974, 410, 998, 40, 'schrank'], [80, 730, 124, 860, 18, 'bett'], [300, 718, 416, 744, 40, 'schrank'], [186, 720, 240, 752, 16, 'kiste'],
      /* Trockenboden: links Nummer 20, rechts Nummer 22, dazwischen die Brandmauer mit der eisernen Tür */
      [20, 40, 740, 56, 60, 'wand'], [20, 40, 36, 620, 60, 'wand'], [724, 40, 740, 620, 60, 'wand'], [20, 604, 740, 620, 60, 'wand'], [376, 56, 396, 298, 60, 'mauer'], [376, 298, 396, 350, 60, 'btuer'], [376, 350, 396, 604, 60, 'mauer'],
      [178, 296, 226, 344, 60, 'schlot'], [560, 270, 608, 318, 60, 'schlot'], [40, 470, 140, 600, 44, 'verschlag'], [440, 60, 560, 150, 44, 'verschlag'], [444, 450, 570, 600, 44, 'verschlag'], [300, 60, 350, 90, 24, 'kiste'], [650, 60, 716, 130, 44, 'verschlag'],
      [184, 480, 262, 488, 40, 'waesche'], [64, 404, 170, 412, 40, 'waesche'], [232, 404, 348, 412, 40, 'waesche'], [64, 246, 160, 254, 40, 'waesche'], [250, 236, 350, 244, 40, 'waesche'], [130, 160, 250, 168, 40, 'waesche'], [470, 214, 600, 222, 40, 'waesche'], [640, 380, 716, 388, 40, 'waesche'],
    ],
  },
  held: { x: 716, y: 2888, a: 3.14, tracht: 'held34' },
  lampen: [[165, 1214, 44, .55, 300], [335, 1214, 44, .55, 300], [600, 830, 40, .4, 260], [250, 780, 34, .4, 260], [110, 200, 50, .5, 230], [280, 330, 50, .45, 230], [660, 200, 50, .5, 230], [500, 380, 50, .5, 250]],
  winden: [[380, 1312, 900, 15, 8, 'bahn']],
  gruppen: { willi: [{ id: 'willi', tracht: 'willi34h', laut: 11, weit: 190, stumm: 'vier_socken', ton: 'aufschlag', ruft: ['Die Stiefel. Ich kann nicht leiser.', 'Verdammte Nägel.', 'Ich tret ja schon auf Zehen.'] }] },
  trupps: {
    wagen: [mensch34('schwarz34', 148, 2882, 3.0), { ...mensch34('gefang34', 84, 2812, 1.57), fix: 0, geht: 1, pfad: [[84, 2826, 3], [92, 2852, 1.4]] }, { ...mensch34('schwarz34', 62, 2812, 1.57), fix: 0, pfad: [[60, 2830, 4], [20, 2852, 99]] }, { ...mensch34('ledermantel', 108, 2812, 1.57), fix: 0, pfad: [[118, 2830, 4], [150, 2850, 99]] }],
    wart: [mensch34('nickel34', 262, 2818, 1.4)],
    hof: [mensch34('kind34', 120, 2500, .4, { deckt: 1, klein: 1 }), mensch34('kind34', 170, 2520, 2.8, { deckt: 1, klein: 1 }), mensch34('kind34', 140, 2470, 1.3, { deckt: 1, klein: 1 })],
    willi0: [mensch34('willi34', 264, 1066, 1.57)], zabel0: [mensch34('zabel34', 660, 921, 3.14)],
    greifer: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 580, y: 1196, a: -1.57, merk: .9, pfad: [[580, 1000, 0], [470, 926, 0], [380, 1078, 2], [260, 1020, 9]] }, { waffe: 'knueppel', tracht: 'ledermantel', x: 620, y: 1206, a: -1.57, merk: .9, pfad: [[620, 1010, 0], [476, 920, 0], [380, 850, 2], [220, 820, 9]] }],
    boden: [{ waffe: 'laterne', licht: 1, tracht: 'schwarz34', x: 322, y: 590, a: -1.57, pfad: [[320, 510, .6], [210, 440, 1], [200, 370, 1.4], [60, 340, 1.4], [200, 210, 1.4], [90, 100, 2], [290, 120, 2], [350, 324, 30]] }, { waffe: 'laterne', licht: 1, tracht: 'ledermantel', x: 300, y: 594, a: -1.57, pfad: [[300, 500, 1.6], [200, 440, .6], [350, 370, 2], [350, 324, 40]] }],
    nach: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 416, y: 324, a: 0, merk: .5, pfad: [[500, 340, .6], [620, 344, .4], [678, 570, 20]] }, { waffe: 'laterne', licht: 1, tracht: 'ledermantel', x: 420, y: 340, a: 0, merk: .5, pfad: [[480, 400, 1], [620, 420, 1], [650, 500, 20]] }],
    hof2: [mensch34('laubnerin34', 520, 2560, -1.5, { deckt: 1 }), mensch34('kind34', 660, 2560, 2.4, { deckt: 1, klein: 1 }), mensch34('kind34', 690, 2520, 2.8, { deckt: 1, klein: 1 })],
    streife: [{ waffe: 'enfield', tracht: 'schwarz34', x: 380, y: 1640, a: 1.57, rund: 1, pfad: [[372, 2250, 2.4], [372, 1500, 2.4]] }, { waffe: 'enfield', tracht: 'schwarz34', x: 690, y: 1890, a: 3.14, rund: 1, pfad: [[60, 1890, 2.6], [690, 1890, 2.6]] }],
    lauben: [mensch34('laubner34', 238, 1562, 1.57, { deckt: 1, id: 'laubner', seh: 900 }), mensch34('laubnerin34', 196, 1598, 0, { deckt: 1, id: 'laubnerin', seh: 900 }), mensch34('laubner34', 280, 1604, 3.14, { deckt: 1 }), mensch34('laubner34', 110, 2064, 0, { deckt: 1, id: 'skat' }), mensch34('laubner34', 198, 2066, 3.14, { deckt: 1 }), mensch34('laubnerin34', 152, 2104, -1.57, { deckt: 1 }), mensch34('laubnerin34', 560, 2090, -1.2), mensch34('laubner34', 620, 1770, -2, { id: 'giesser' }), mensch34('kind34', 520, 1620, .5, { klein: 1 }), mensch34('kind34', 550, 1640, 2.5, { klein: 1 })],
    sperre: [mensch34('schwarz34', 344, 1416, 1.57, { id: 'posten', seh: 900 }), mensch34('schwarz34', 418, 1412, 1.57)],
    jagd: [{ waffe: 'knueppel', tracht: 'schwarz34', x: 392, y: 1398, a: 1.57, merk: .97 }, { waffe: 'knueppel', tracht: 'schwarz34', x: 430, y: 1412, a: 1.57, merk: .97 }],
  },
  arbeit: [
    { id: 'ofen', x: 112, y: 1050, r: 34, dauer: 5, takt: 1.2, laut: 0, knopf: 'VERBRENNEN', b: 'heben', wenn: 'merk vier_ofen_' },
    { id: 'buch', x: 214, y: 776, r: 34, dauer: 2.2, takt: .8, laut: 0, knopf: 'BUCH NEHMEN', b: 'heben', wenn: 'merk vier_auf_' },
    { id: 'hemd', x: 96, y: 118, r: 36, dauer: 2.2, takt: .8, laut: 0, knopf: 'ABNEHMEN', b: 'heben', wenn: 'nicht vier_hemd' }, { id: 'hemd2', x: 238, y: 1752, r: 40, dauer: 2.2, takt: .8, laut: 0, knopf: 'ABNEHMEN', b: 'heben', wenn: 'nicht vier_hemd' },
    { id: 'tuer', x: 352, y: 324, r: 30, dauer: 1.4, takt: .7, laut: 40, knopf: 'AUFSCHLIESSEN', b: 'heben', wenn: 'merk vier_key' }, { id: 'brich', x: 352, y: 324, r: 30, dauer: 7, takt: 1, laut: 200, knopf: 'AUFBRECHEN', b: 'heben', wenn: 'merk vier_brich' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Zu Willi. Nummer 20, vierter Stock', 'ende 312,2812 vor Nummer 20', 'rein wagen', 'rein wart', 'rein hof', 'tipp gehen'] },
    { id: 'l1', wann: ['seit los 2'], tu: ['sag held Der Wagen steht erst bei Nummer 14. Sie holen Reichelt. Im Schlafanzug.'] }, { id: 'uhr', wann: ['seit los 9'], tu: ['zaehl an', 'tipp uhr'] },
    { id: 'wart', wann: ['nah 290 2822 58', 'nicht vier_hinten_', 'nicht vier_rein'], tu: ['blatt wart'] }, { id: 'hinten', wann: ['merk vier_hinten_'], tu: ['ziel Durch die Einfahrt in den Hof, zur Hintertür', 'ende 312,2620 zur Hintertür'] }, { id: 'hintertuer', wann: ['nah 312 2616 32', 'nicht vier_rein'], tu: ['merk vier_rein', 'sag held Die Hintertür ist nur angelehnt.'] },
    { id: 'krause', wann: ['merk vier_krause_'], tu: ['zaehl +1'] },
    { id: 'spaet', wann: ['zahl 5', 'nicht vier_rein'], tu: ['aus gefasst'] },
    { id: 'drin', wann: ['merk vier_rein'], tu: ['setz 600 1150', 'mond .5', 'fort hof', 'fort wart', 'fort wagen', 'rein willi0', 'punkt', 'ziel Links, in die Küche', 'ende 264,1100 in der Küche'] },
    { id: 'willi', wann: ['nah 290 1066 82', 'merk vier_rein'], tu: ['blatt willi'] },
    { id: 'auf', wann: ['merk vier_auf_'], tu: ['fort willi0', 'kommt willi 264 1062', 'punkt', 'tipp haus', 'ende 640,921 ins Treppenhaus'] }, { id: 'ofen1', wann: ['merk vier_ofen_'], tu: ['ziel Die Uniform in den Ofen, dann ins Treppenhaus'] }, { id: 'ofen2', wann: ['merk vier_liegen_'], tu: ['ziel Ins Treppenhaus'] },
    { id: 'buch1', wann: ['seit auf 1.6'], tu: ['sag willi Das Wachbuch! In der Kammer, in der Kiste. Da steht alles drin vom Juni 33.', 'tipp buch'] },
    { id: 'verbrannt', wann: ['getan ofen'], tu: ['merk vier_asche_', 'sag willi Am heißesten Tag des Jahres. Das sieht doch jeder, dass bei mir der Schornstein raucht.', 'ziel Ins Treppenhaus'] },
    { id: 'buch2', wann: ['getan buch'], tu: ['merk vier_buch', 'sag held Das Heft ist schwer. Schwarzes Wachstuch, und innen lauter Uhrzeiten.'] },
    { id: 'gang', wann: ['merk vier_auf_', 'nah 540 924 26'], tu: ['rein zabel0'] }, { id: 'zabel', wann: ['merk vier_auf_', 'nah 610 924 60', 'gefolgenah 610 924 150'], tu: ['blatt zabel'] },
    { id: 'wahr', wann: ['merk zabel_wahr'], tu: ['zaehl +1'] }, { id: 'hoch', wann: ['merk vier_hoch_'], tu: ['ziel Hinauf auf den Trockenboden', 'ende 604,752 zur Bodentreppe'] },
    { id: 'fuenf', wann: ['zahl 5', 'merk vier_zabel_'], tu: ['zaehl halt 13', 'sag willi Die klopfen bei der Zabel! Nicht bei mir!'] },
    { id: 'greif', wann: ['zahl 5', 'merk vier_rein', 'nicht vier_oben_'], tu: ['rein greifer'] },
    { id: 'sechs', wann: ['zahl 6', 'merk vier_asche_'], tu: ['zaehl halt 16', 'sag held Sie suchen die Uniform. Sollen sie suchen.'] },
    { id: 'boden', wann: ['merk vier_hoch_', 'nah 604 752 32'], tu: ['merk vier_oben_', 'fort zabel0', 'setz 320 570', 'mond .34', 'punkt', 'ziel Zur eisernen Tür, hinüber ins Nebenhaus', 'ende 352,324 zur eisernen Tür', 'tipp boden'] },
    { id: 'waesche', wann: ['seit boden 1.5'], tu: ['sag held Wäsche. Hinten links hängt etwas, das ihm passen könnte.'] },
    { id: 'hemd', wann: ['getan hemd'], tu: ['merk vier_hemd', 'tracht willi willi34z', 'sag willi Die Hose ist von Schröter. Der ist einen Kopf kleiner als ich.'] },
    { id: 'sieben', wann: ['zahl 7', 'merk vier_oben_', 'nicht vier_drueben_'], tu: ['rein boden', 'tipp suche'] },
    { id: 'tuerauf', wann: ['getan tuer'], tu: ['merk vier_drueben_', 'setz 424 324', 'punkt', 'zaehl aus', 'sag willi Abschließen. Von dieser Seite.', 'ziel Zur Treppe von Nummer 22', 'ende 678,560 zur Treppe'] },
    { id: 'tuerbrich', wann: ['getan brich'], tu: ['merk vier_drueben_', 'merk vier_offen_', 'setz 424 324', 'zaehl aus', 'sag willi Das haben sie bis Köpenick gehört!', 'ziel Schnell! Zur Treppe von Nummer 22', 'ende 678,560 zur Treppe'] }, { id: 'nach', wann: ['seit tuerbrich 3', 'nicht vier_hof_'], tu: ['rein nach'] },
    { id: 'unten', wann: ['merk vier_drueben_', 'nah 678 566 30'], tu: ['merk vier_hof_', 'setz 560 2600', 'mond .9', 'frieden nach', 'frieden boden', 'rein hof2', 'rein streife', 'rein lauben', 'rein sperre', 'punkt', 'ziel Durch die Gärten zur S-Bahn', 'ende 380,1440 zur S-Bahn'] },
    { id: 'zivil', wann: ['merk vier_hemd', 'merk vier_hof_'], tu: ['frieden streife', 'tipp zivil'] }, { id: 'nackt', wann: ['seit unten 1.4', 'nicht vier_hemd'], tu: ['sag willi So kann ich nicht auf die Straße. Unterhemd und Stiefelhose, das riecht jeder.', 'ziel Hose und Hemd von einer Leine in den Gärten', 'ende 238,1752 zur Leine', 'tipp leine'] },
    { id: 'hemd2', wann: ['getan hemd2'], tu: ['merk vier_hemd', 'tracht willi willi34z', 'ziel Zur S-Bahn', 'ende 380,1440 zur S-Bahn', 'sag laubnerin Erich! Da nimmt einer deine Hose!'] }, { id: 'hemd3', wann: ['seit hemd2 2.6'], tu: ['sag laubner Lass ihn. Ich hab die Stiefel gesehen.'] },
    { id: 'skat', wann: ['merk vier_hof_', 'nah 160 2080 210'], tu: ['sag skat Seit Mittag fahren lauter schwarze Wagen durch die Stadt. Achtzehn, zwanzig, weg.'] }, { id: 'giess', wann: ['merk vier_hof_', 'nah 600 1780 200'], tu: ['sag giesser Räumen se bei den Braunen auf? Wird aber ooch Zeit.'] }, { id: 'kaffee', wann: ['merk vier_hemd', 'nah 238 1600 190'], tu: ['sag laubner Setzt euch doch! Ist ja noch Kaffee da.'] },
    { id: 'mauer', wann: ['merk vier_hof_', 'oben 2330'], tu: ['punkt'] },
    { id: 'halt', wann: ['merk vier_hof_', 'nicht vier_hemd', 'nah 380 1470 70'], tu: ['sag held So kommt er da nicht vorbei. Erst eine Hose.'], oft: 9 },
    { id: 'kontrolle', wann: ['merk vier_hemd', 'nah 380 1436 56', 'gefolgenah 380 1440 130'], tu: ['blatt kontrolle'] },
    { id: 'durch', wann: ['merk vier_name'], tu: ['ziel Langsam. Zum Eingang', 'ende 125,1362 zum Eingang', 'sag willi Hinten sehen sie uns nach. Sehen sie uns nach?'] }, { id: 'renn', wann: ['merk vier_renn'], tu: ['fort sperre', 'rein jagd', 'ziel LAUF! Der Zug steht oben', 'ende 125,1362 zum Eingang', 'sag willi Hannes!'] },
    { id: 'zug', wann: ['merk vier_hemd', 'nah 125 1366 34', 'gefolgenah 125 1366 90'], tu: ['aus bahn'] },
    { id: 'weg', wann: ['fort willi'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du. Hier rennt heute sonst keiner.', 'W A S D: gehen. Mit Umschalt rennst du. Hier rennt heute sonst keiner.'], uhr: ['Rechts oben steht, wie weit sie sind. Sie gehen eine Liste durch, Haus für Haus, Stock für Stock.', 'Rechts oben steht, wie weit sie sind. Sie gehen eine Liste durch, Haus für Haus, Stock für Stock.'],
    haus: ['Willi geht in deiner Spur. Wo du etwas tun kannst, erscheint ein Knopf.', 'Willi geht in deiner Spur. Wo du etwas tun kannst, drückst du E.'], buch: ['Das Buch liegt in der Kammer nebenan. Es kostet ein paar Sekunden. Ob es das wert ist, weißt du nicht.', 'Das Buch liegt in der Kammer nebenan. Es kostet ein paar Sekunden. Ob es das wert ist, weißt du nicht.'],
    boden: ['Hinter den Laken sieht dich keiner. Aber Dielen knarren, wenn man rennt.', 'Hinter den Laken sieht dich keiner. Aber Dielen knarren, wenn man rennt.'], suche: ['Zwei Lampen. Immer ein Laken zwischen dir und ihnen lassen. Ein Steinchen in die andere Ecke hilft.', 'Zwei Lampen. Immer ein Laken zwischen dir und ihnen lassen. Ein Steinchen in die andere Ecke hilft.'],
    zivil: ['Zwei Männer im Hemd an einem heißen Sonnabend. Geh einfach. Nicht rennen.', 'Zwei Männer im Hemd an einem heißen Sonnabend. Geh einfach. Nicht rennen.'], leine: ['Zwei Mann gehen Streife. Die Hecken sind hoch genug, wenn du dich duckst (HINLEGEN).', 'Zwei Mann gehen Streife. Die Hecken sind hoch genug, wenn du dich hinlegst (Leertaste).'], kohle: ['Kohlen, zum Werfen.', 'Kohlen, zum Werfen.'],
  },
  ausgaenge: ['bahn', 'gefasst'],
  tafel: { gefasst: ['Sie haben ihn', '„Krause, Wilhelm? Mitkommen.“ Er dreht sich auf der Treppe noch einmal um.'] },
  ende: { y: 2812, t: 'vor Nummer 20' },
  bericht(S, w, aus) { if (aus !== 'bahn') { delete w.zabel_wahr; delete w.name_zabel; delete w.vier_buch; } },
  rufen: { horch: ['Da ist doch wer.', 'Ruhe mal.', 'Was war das?'], alarm: ['Da sind sie!', 'Stehen bleiben! Krause!', 'Halt!'], verloren: ['Weg.', 'Die sind nicht weit.'] },
  rufe: { alarm: ['held: Los! Los!', 'willi: Hannes!'], entkommen: ['willi: Ich hab immer gedacht, ich bin der, der klopft.'] },
  szenen: {
    wart: `
@ strasse | nickel34 l nah +brief | auto 78 70 s80 | du r hemd barhaupt
> Vor Nummer 20 sitzt Herr Nickel auf einem Küchenstuhl in der Sonne, im Unterhemd, ein Schulheft auf den Knien. Er ist der Blockwart. Er schreibt auf, wer ins Haus geht und wann er wieder herauskommt.
nickel34: Siebzehn Uhr zwölf. Zu wem, bitte?
> Neben der Tür hängen die Klingelschilder. Vierter Stock: links Krause, rechts Zabel.
?? Was er aufschreibt, liest heute noch jemand. Was sagst du ihm?
? „Zu Krause.“ {vier_rein, vier_krause_} -> krause
? „Zu Frau Zabel. Ich bringe ihr etwas.“ {vier_rein, vier_zabel_} -> zabel
? Nichts. Du nimmst den Weg über den Hof. {vier_hinten_} -> hinten
:krause
nickel34: Vierter links. Der ist ja beliebt heute. Nach dem haben die Herren vorhin auch schon gefragt.
> Er unterstreicht den Namen. Dann hebt er die Hand und winkt dem Wagen vor Nummer 14, freundlich, als hätte er einen freien Tisch gefunden.
-> ende
:zabel
nickel34: Die kriegt doch nie Besuch.
> Er schreibt es auf, mit Uhrzeit, und ruft ins Treppenhaus: „Zabel! Besuch!“ Der Name steht jetzt in seinem Heft. Daran hast du nicht gedacht.
-> ende
:hinten
nickel34: Siebzehn Uhr zwölf. Niemand.
> Er schreibt es trotzdem auf.`,
    willi: `
@ kueche +tisch | willi l nah sa barhaupt +flasche froh | du r nah hemd barhaupt
> Willi sitzt am Küchentisch, in Uniform bis auf die Mütze, vor sich ein Bier und einen Prospekt von Rügen. Das Fenster steht offen.
willi (froh): Hannes! Weißt du es schon? Ab morgen hat die ganze SA Urlaub. Vier Wochen! Befehl vom Stabschef.
held (ernst): Deinen Stabschef haben sie heute früh verhaftet. Und unten holen sie gerade Reichelt, im Schlafanzug.
{wenn blatt_willi}willi: Du warst das am Telefon! Ich hab gedacht, da will mich einer auf den Arm nehmen.
> Er lacht, weil es ein Witz sein muss. Dann sieht er dein Gesicht.
willi (angst): Ich hab doch nichts gemacht.
> Er denkt nach. Es dauert eine Weile.
willi: Denen jedenfalls nicht.
?? In dem braunen Hemd kommt er keine zehn Schritte weit. Was wird aus der Uniform?
? In den Ofen. Dann suchen sie in der Wohnung erst einmal nach ihr. {vier_ofen_, vier_auf_} -> ofen
? Liegen lassen, wo sie hinfällt. Das spart Zeit. {vier_liegen_, vier_auf_} -> liegen
:ofen
> Er zieht alles aus, was braun ist, und legt es dir über den Arm, gefaltet, wie er es gelernt hat. Dann steht er da in Unterhemd und Stiefelhose.
-> anzug
:liegen
> Er lässt das Hemd auf den Boden fallen und sieht es an, als könnte es noch etwas sagen. Dann steht er da in Unterhemd und Stiefelhose.
-> anzug
:anzug
held: Hast du einen Anzug?
willi: Im Leihhaus. Seit Mai. Hier ist der Zettel.
> Er zeigt ihn dir, als müsstest du es prüfen: ein Anzug, grau, vier Mark fünfzig. Dann steckt er ihn sorgfältig in die Hosentasche.
willi: Raus geht es nur oben rum. Über den Trockenboden ins Nebenhaus. Den Schlüssel hat die Zabel, gegenüber.
held: Dann klingeln wir.
willi (angst): Bei der kann ich nicht klingeln.`,
    zabel: `
@ treppe | zabel34 l nah ernst +schluessel | willi mr hemd barhaupt angst | du r hemd barhaupt
> Die Tür gegenüber ist schon offen. Frau Zabel steht darin, in Schwarz, trotz der Hitze. Sie sieht Willi an, das Unterhemd, die Stiefelhose. Sie ist nicht überrascht.
{wenn vier_zabel_}zabel34: Herr Nickel ruft durchs ganze Haus, ich hätte Besuch. Ich bekomme sonst keinen.
zabel34: Vier sind es. Voriges Jahr im Juni waren es sechs. Da haben sie bei mir geklingelt.
> Willi sieht auf seine Stiefel. In ihrer Hand hat sie den Bodenschlüssel, den großen, mit dem Holzstück daran.
?? Von unten kommen Schritte. Frau Zabel wartet, aber nicht auf dich. Was tust du?
? „Bitte geben Sie uns den Schlüssel. Sonst bringen sie ihn um.“ {vier_key, vier_hoch_} -> bitte
? Willi ansehen, bis er es selbst sagt. Das kostet Zeit. {vier_key, zabel_wahr, vier_socken, vier_hoch_} -> wahr
? Ohne Schlüssel hinauf. Die Tür bricht auch so. {vier_brich, vier_hoch_} -> brich
:bitte
zabel34: Ja. Das habe ich damals auch gesagt. Genau so.
> Sie hält dir den Schlüssel hin, am ausgestreckten Arm, und lässt ihn los, bevor du ihn richtig hast. Dann schließt sie die Tür und legt die Kette vor.
-> ende
:wahr
willi (traurig): Der Fritz. Das war bei uns im Lokal. Ich hab nicht … ich stand an der Tür, Frau Zabel. Drei Nächte. Er wollte Wasser. Ich hab gesagt, gleich.
zabel34: Auf dem Schein stand Herzschlag.
willi (traurig): Es war kein Herzschlag.
> Es ist still im Treppenhaus, bis auf die Schritte. Dann gibt sie den Schlüssel nicht dir, sondern ihm.
zabel34: Ziehen Sie die Stiefel aus. Ich habe den Boden gestern gewischt.
> Erst auf der Bodentreppe verstehst du sie. Barfuß hört man ihn nicht.
-> ende
:brich
> Du ziehst Willi an ihr vorbei zur Bodentreppe. Sie sagt nichts. Sie macht die Tür auch nicht zu. Du hörst sie hinter euch atmen, einen Absatz lang.`,
    kontrolle: `
@ bahnhof | posten34 l nah ss schirm +brief | wache 30 weit ss schirm | willi mr nah hemd barhaupt angst | du r hemd barhaupt
> Vor dem Eingang zur S-Bahn stehen zwei in Schwarz. Der eine hat eine Liste, vier Blatt, mit der Maschine geschrieben. Der andere hat einen Sonnenbrand.
posten34: Moment, die Herren. Wohin?
held: Nach Grünau. Baden.
{wenn vier_socken}> Er sieht auf Willis nackte Füße. Halb Treptow läuft heute barfuß. Das stört ihn nicht.
{wenn vier_socken}-> name
> Er sieht auf Willis Füße. Marschstiefel, frisch gewichst, bei dreißig Grad, und darüber eine Hose, die zu kurz ist.
posten34: Schöne Stiefel. Wo hat er die her?
?? Willi macht den Mund auf und wieder zu. Was sagst du für ihn?
? „Aus dem Leihhaus. Zeig ihm den Zettel.“ {vier_zettel_} -> zettel
? „Vom Militär. Er war Soldat.“ {vier_renn} -> militaer
:zettel
> Er liest den Zettel zweimal. „Hier steht ein Anzug“, sagt er.
held: Eben. Den Anzug hat er dagelassen. Für die Stiefel.
> Der mit dem Sonnenbrand lacht. Der andere überlegt noch, und dann lacht er auch.
-> name
:militaer
posten34: Dann hat er einen Militärpass.
> Willi greift in eine fremde Hosentasche und sucht sehr lange. Der mit der Liste legt sie langsam auf den Boden, damit er beide Hände frei hat.
-> ende
:name
posten34: Und der Herr heißt?
?? Du kannst die Liste verkehrt herum lesen. Drittes Blatt, oben: Krause, Wilhelm. Was sagst du?
{wenn zabel_wahr}? „Fritz Zabel. Mein Schwager.“ {vier_name, name_zabel} -> zabel
? „Schulze. Otto Schulze.“ {vier_name} -> schulze
? Nichts. Willi soll selbst antworten. {vier_renn} -> selbst
:zabel
> Er fährt mit dem Finger alle vier Blatt hinunter, bis ganz nach hinten, zum Z. Fritz Zabel steht nicht darauf. Der stand auf einer anderen Liste, voriges Jahr.
posten34: In Ordnung. Viel Spaß beim Baden, Herr Zabel.
> Willi nickt. Er ist so weiß im Gesicht, dass der mit dem Sonnenbrand ihn fragt, ob er die Hitze nicht verträgt.
-> ende
:schulze
> Er fährt mit dem Finger die Liste hinunter. Einen Schulze hat er, aber der heißt Kurt.
posten34: Schulze. Davon hatte ich heute schon drei. Gehen Sie.
-> ende
:selbst
willi: Krause.
> Er sagt es laut und deutlich, wie er es gelernt hat. Dann hört er sich selbst.`,
  },
};

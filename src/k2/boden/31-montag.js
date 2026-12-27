/* ===== Einsatz „Montag“, Guernica, 26. April 1937 =====
   Belegt: Gegen 16:20 läuteten die Glocken von Andra Mari, gegen 16:30 kam das erste Flugzeug allein. Danach Welle auf Welle bis gegen 19:30, nach einer Pause ab etwa 18:15 die Ju 52, dazu Tiefflieger, die auf Flüchtende schossen.
   Der größte Unterstand stand in der Calle Santa María: Sandsäcke auf Holzbalken. Er stürzte nach Treffern zum Teil ein. Die Brücke von Rentería, die Casa de Juntas und die Eiche blieben heil, von der Stadt der größte Teil nicht.
   Erfunden: Itziar Olabarri, ihre Klasse, das Zahlenlied und ihr Weg. Die Karte ist stark zusammengerückt.
   Drei Teile, von unten nach oben auf dem Blatt: Schule, Markt und Gasse (unten), der Unterstand (ganz unten für sich), die brennende Stadt (oben). Regeln für die Kinder in 07-reihe.js.
   Kinder werden nie getroffen und nie gezählt. Itziar erzählt das 1937 Hannes, darum geht sie in jedem Ausgang. */
const PLATANEN37 = [[664, 728, 66, 0], [668, 588, 64, 1], [662, 456, 62, 2], [664, 158, 60, 0]], GEM37 = 'nicht drin_';
const wer37 = (x, y, tracht, pfad, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a: pfad ? Math.atan2(pfad[0][1] - y, pfad[0][0] - x) : 1.57, fried: 1, ...(pfad ? { geht: 1, pfad, eile: 1 } : { fix: 1, schwenk: .3 }), ...o });
EINSAETZE.montag = {
  id: 'montag', name: 'Montag', ort: 'Guernica', wann: '26. April 1937, zwanzig nach vier', mond: [1, .94, 200], tag: 1, sonne: 1, tarn: 1, ohne: 1, wer: 'Itziar', schwer: 'erzaehlt', fang: 'erzaehlt', wurf: { nie: 1, n: '' },
  zonen: [[0, 1156, 900, 2420], [0, 0, 900, 1152], [256, 2460, 644, 2880]],
  karte: {
    w: 900, h: 2900, saat: 2604, wellen: [[170, 3], [60, 1.4]], laub: PLATANEN37.concat([[238, 176, 88, 1], [110, 300, 52, 2], [372, 300, 50, 0], [360, 2196, 44, 1]]),
    pflaster: [[392, 1160, 508, 2420], [508, 1880, 640, 1952], [600, 1556, 876, 1960], [380, 900, 520, 1152], [120, 776, 780, 916], [160, 372, 272, 776], [272, 500, 500, 612], [430, 612, 500, 776], [610, 344, 716, 776], [256, 2460, 644, 2880]],
    wiese: [[40, 40, 436, 372], [505, 40, 900, 236]], wasser: [[505, 244, 900, 344]], bruecke: [[612, 232, 716, 356]],
    kasten: [
      /* Schulhof und Gasse */
      [96, 2304, 392, 2420, 92, 'schule37'], [96, 2130, 112, 2304, 26, 'mauer37'], [112, 2130, 392, 2142, 26, 'mauer37'], [380, 2142, 392, 2200, 26, 'mauer37'], [380, 2256, 392, 2304, 26, 'mauer37'],
      [96, 1912, 392, 2128, 92, 'casa37'], [96, 1690, 392, 1900, 92, 'casa37'], [96, 1470, 392, 1680, 92, 'casa37'], [96, 1356, 392, 1460, 92, 'casa37'], [180, 1196, 384, 1340, 34, 'refugio37'], [0, 1156, 96, 2420, 92, 'casa37'], [96, 1156, 392, 1186, 92, 'casa37'],
      [508, 1960, 900, 2420, 92, 'casa37'], [508, 1690, 598, 1872, 92, 'casa37'], [508, 1440, 900, 1548, 92, 'casa37'], [508, 1156, 900, 1432, 92, 'casa37'], [880, 1548, 900, 1960, 92, 'casa37'], [392, 1156, 508, 1176, 40, 'wagen37'],
      /* Markt: Stände, Pferche, Wagen */
      [640, 1580, 720, 1612, 20, 'stand37'], [760, 1584, 840, 1616, 20, 'stand37'], [640, 1730, 712, 1762, 20, 'stand37'], [756, 1756, 850, 1764, 12, 'zaun'], [756, 1660, 764, 1764, 12, 'zaun'], [842, 1660, 850, 1764, 12, 'zaun'], [776, 1836, 860, 1868, 20, 'stand37'], [650, 1850, 712, 1880, 18, 'karren'], [806, 1906, 862, 1940, 22, 'heu'],
      /* Oben: Platz mit Brunnen, die Gasse zur Eiche, die Straße zur Brücke */
      [96, 926, 380, 1152, 92, 'casa37'], [520, 926, 804, 1152, 92, 'casa37'], [404, 1120, 496, 1152, 34, 'refugio37'], [548, 826, 588, 866, 16, 'springbrunnen'], [0, 372, 24, 1152, 92, 'casa37'], [804, 776, 900, 1152, 92, 'casa37'], [24, 776, 110, 1152, 92, 'casa37'],
      [24, 566, 160, 776, 92, 'casa37'], [272, 614, 428, 776, 92, 'casa37'], [24, 384, 160, 556, 92, 'casa37'], [272, 384, 430, 498, 92, 'casa37'], [502, 560, 606, 776, 92, 'casa37'], [502, 356, 606, 552, 92, 'casa37'], [722, 604, 900, 776, 92, 'casa37'], [784, 356, 900, 590, 92, 'casa37'],
      [40, 372, 160, 382, 24, 'mauer37'], [272, 372, 440, 382, 24, 'mauer37'], [437, 24, 505, 500, 60, 'gebuesch37'], [44, 44, 190, 122, 80, 'juntas37'], [300, 60, 420, 84, 30, 'baenke37'], [716, 344, 726, 590, 22, 'mauer37'],
      ...PLATANEN37.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 60, 'stamm']), [229, 167, 247, 185, 60, 'stamm'], [105, 295, 115, 305, 60, 'stamm'], [367, 295, 377, 305, 60, 'stamm'], [355, 2191, 365, 2201, 60, 'stamm'],
      /* Unterstand von innen: Sandsäcke, Stützen, Bänke */
      [256, 2460, 408, 2484, 60, 'sack37'], [492, 2460, 644, 2484, 60, 'sack37'], [408, 2460, 492, 2470, 60, 'tuer37'], [256, 2484, 280, 2856, 60, 'sack37'], [620, 2484, 644, 2856, 60, 'sack37'], [256, 2856, 408, 2880, 60, 'sack37'], [492, 2856, 644, 2880, 60, 'sack37'], [408, 2870, 492, 2880, 60, 'tuer37'],
      ...[2560, 2660, 2760].flatMap(y => [[356, y, 372, y + 16, 60, 'pfosten37'], [528, y, 544, y + 16, 60, 'pfosten37']]), [286, 2510, 302, 2640, 12, 'bank37'], [286, 2676, 302, 2820, 12, 'bank37'], [598, 2510, 614, 2640, 12, 'bank37'], [598, 2676, 614, 2820, 12, 'bank37'],
    ],
  },
  held: { x: 330, y: 2232, a: 0, tracht: 'itziar37', druck: 0 }, lampen: [[450, 2620, 30, .85, 330, 1], [450, 2790, 30, .6, 260, 1]],
  gruppen: { klasse: [['josu', .85], ['edurne', .9], ['inaki', .7], ['peio', .7], ['begona', .75], ['koldo', .85], ['miren', .8], ['arantxa', .7], ['andoni', .65]].map(([id, mut], i) => ({ id, kind: 1, zahl: i + 1, mut, tracht: 'kind37' + (i % 5), klein: 1, v0: 112 })) },
  reihe: {
    lied: ['Bat', 'Bi', 'Hiru', 'Lau', 'Bost', 'Sei', 'Zazpi', 'Zortzi', 'Bederatzi'],
    nester: [[430, 1220], [414, 1690], [486, 1450], [486, 1900], [560, 1916], [660, 1790], [800, 1800], [700, 1920], [860, 1700], [650, 1660], [140, 2180], [300, 2160], [414, 2330], [490, 2100],
      [130, 850], [540, 900], [760, 880], [480, 640], [330, 556], [176, 800], [180, 440], [690, 560], [630, 700], [700, 860], [80, 200], [340, 200], [140, 330], [560, 120], [770, 140], [840, 200],
      [330, 2570], [570, 2560], [330, 2830], [572, 2836], [390, 2740], [510, 2620]],
  },
  trupps: {
    gasse: [wer37(420, 2060, 'frau37', [[424, 1300, 1]]), wer37(470, 1980, 'alter37', [[420, 1310, 1]], { eile: 0 }), wer37(440, 2380, 'baske37', [[440, 1290, 1]]), wer37(480, 1700, 'frau37b', [[430, 1290, 1]])],
    markt: [wer37(800, 1712, 'kuh', 0, { id: 'kalb1', a: .4 }), wer37(792, 1690, 'kuh', 0, { id: 'kalb2', a: 2.8 }), wer37(736, 1690, 'baske37', 0, { id: 'bauer', a: .2 }), wer37(690, 1630, 'frau37', 0, { a: 1.2 }), wer37(790, 1640, 'frau37b', 0, { a: 1.8 })],
    marktweg: [wer37(700, 1836, 'baske37', [[620, 1916, 0], [450, 1910, 0], [440, 1300, 1]]), wer37(760, 1890, 'frau37', [[620, 1916, 0], [450, 1900, 0], [430, 1300, 1]])],
    tuer: [wer37(402, 1236, 'wart37', 0, { id: 'wart', a: .4 })],
    drin: [[314, 2530, 0], [316, 2612, .2], [314, 2700, 0], [316, 2784, -.2], [586, 2524, 3.1], [584, 2600, 3], [586, 2710, 3.2], [584, 2794, 3.1]].map(([x, y, a], i) => wer37(x, y, ['frau37', 'alter37', 'frau37b', 'baske37', 'frau37b', 'frau37', 'alter37', 'frau37'][i], 0, { a, id: 'drin' + i })).concat(wer37(500, 2500, 'wart37', 0, { id: 'wart2', a: 2 })),
    oben: [wer37(300, 860, 'frau37b', [[216, 760, 0], [216, 520, 0], [216, 300, 0], [100, 250, 1]]), wer37(560, 890, 'baske37', [[666, 780, 0], [690, 420, 0], [664, 260, 0], [780, 70, 1]]), wer37(420, 880, 'alter37', [[660, 840, 0], [640, 660, 0], [640, 260, 0], [560, 70, 1]], { eile: 0 })],
  },
  dinge: [],
  arbeit: [420, 450, 480].map((x, i) => ({ id: 'g' + i, x, y: 2538, r: 26, dauer: 2.6, takt: .5, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'merk graben_' })),
  stoer: { y0: 1230, y1: 2280, takt: [6, 10] },
  flieger: { takt: [6, 10], wenn: 'merk tief_', typ: 'he51', zahl: 2, laub: 1 },
  ablauf: [
    { id: 'los', wann: ['zeit 0.3'], tu: ['kommt klasse 280 2226', 'losreissen 4 706 1796', 'losreissen 7 812 1816', 'merk laeuten_', 'rein gasse', 'rein markt', 'rein tuer', 'ziel Zum Unterstand in der Calle Santa María', 'ende 420,1262 bis zum Unterstand', 'tipp gehen', 'sag held Die Glocken. Aufstellen, jeder hält den vor sich am Kittel!'] },
    { id: 'zaehl', wann: ['seit los 7'], tu: ['tipp singen', 'sag held Und jetzt das Zahlenlied, dann weiß ich, wer da ist.'] },
    { id: 'fehlt', wann: ['gesungen', 'los 1', GEM37], tu: ['merk weiss_', 'sag held Vier fehlt. Und sieben. Peio und Miren.', 'tipp markt'] },
    { id: 'petzt', wann: ['seit los 24', 'los 1', 'nicht weiss_'], tu: ['merk weiss_', 'sag edurne Andereño, Peio und Miren sind auf dem Markt. Ich durfte es nicht sagen.', 'tipp markt'] },
    { id: 'bauer', wann: ['nah 720 1800 130', 'los 1'], tu: ['sag bauer Die zwei? Die zählen mir seit einer Stunde die Kälber.'] },
    { id: 'stille', wann: ['seit los 46'], tu: ['vergiss laeuten_', 'sag held Die Glocken haben aufgehört.'] },
    { id: 'eins', wann: ['seit los 54', GEM37], tu: ['merk brumm_', 'sag josu Ein Flugzeug! Andereño, nur eins!', 'rein marktweg'] },
    { id: 'faellt1', wann: ['seit los 61', GEM37], tu: ['bombe 700 1660 3.2', 'bombe 820 1900 3.8', 'bombe 470 2360 3.4', 'tipp bombe'] },
    { id: 'wand1', wann: ['seit los 68', GEM37], tu: ['faellt 604 1700 676 1850 26 4', 'fort markt'] }, { id: 'welle', wann: ['seit los 74', GEM37], tu: ['stoer an', 'sag held Mehr. Das sind mehr.'] },
    { id: 'wand2', wann: ['seit los 92', GEM37], tu: ['faellt 396 1560 452 1660 26 4'] },
    { id: 'zu', wann: ['nah 420 1262 46', 'reihe'], tu: ['merk drin_', 'merk montag_markt', 'sag wart Sind das alle? Rein, rein, rein!'] },
    { id: 'offen', wann: ['nah 420 1262 46', 'los 1', GEM37], tu: ['blatt fehlen'], oft: 15 }, { id: 'ohne', wann: ['merk montag_ohne', GEM37], tu: ['merk drin_', 'ohnesie'] },
    /* Im Unterstand */
    { id: 'hinein', wann: ['merk drin_'], tu: ['stoer aus', 'vergiss laeuten_', 'vergiss brumm_', 'zug folgt', 'mond .1', 'merk keller_', 'rein drin', 'fort gasse', 'setz 450 2830', 'ziel Setzt euch dicht zusammen', 'ende 450,2650 bis zur Mitte', 'punkt', 'sag wart2 Nach hinten durchgehen! Da kommen noch mehr!'] },
    { id: 'k0', wann: ['seit hinein 5'], tu: ['tipp keller'] }, ...[[9, .16], [15, .2], [21, .24], [28, .2], [35, .26]].map(([t, s], i) => ({ id: 'schlag' + i, wann: ['seit hinein ' + t], tu: ['schlag ' + s] })),
    { id: 'k1', wann: ['seit hinein 12'], tu: ['sag drin2 Sandsäcke. Das sind nur Sandsäcke auf Balken.'] }, { id: 'k2', wann: ['seit hinein 24'], tu: ['sag drin5 Man bekommt keine Luft.', 'lampe 1 aus'] }, { id: 'k3', wann: ['seit hinein 31'], tu: ['sag koldo Andereño, die Lampe wird kleiner.'] },
    { id: 'k4', wann: ['seit hinein 41'], tu: ['sag held Hört ihr? Nichts.'] }, { id: 'k5', wann: ['seit hinein 44'], tu: ['blatt luft'] },
    { id: 'k6', wann: ['seit k5 .1', 'merk montag_raus'], tu: ['ziel Alle zur hinteren Tür hinaus', 'ende 450,2512 bis zur hinteren Tür'] }, { id: 'k7', wann: ['seit k6 3', 'los 1', 'nicht nord_'], tu: ['sag held Noch nicht. Es fehlt jemand.'], oft: 12 },
    { id: 'raus', wann: ['merk montag_raus', 'nah 450 2512 48', 'reihe'], tu: ['merk nord_', 'merk tief_'] },
    { id: 'b0', wann: ['seit k5 .1', 'merk montag_keller'], tu: ['ziel Bleib bei ihnen und halt sie ruhig', 'ende 450,2600 bis zur Mitte'] }, ...[[4, .26], [9, .3], [14, .34], [19, .3]].map(([t, s], i) => ({ id: 'schwer' + i, wann: ['seit b0 ' + t], tu: ['schlag ' + s] })),
    { id: 'b1', wann: ['seit b0 12'], tu: ['sag drin3 Der Balken. Seht euch den Balken an.'] }, { id: 'b2', wann: ['seit b0 16'], tu: ['faellt 284 2690 616 2850 34 5', 'sag wart2 Weg von der vorderen Tür! Alle nach hinten!', 'ziel Weg von der vorderen Tür!', 'tipp balken'] },
    { id: 'b3', wann: ['seit b0 22'], tu: ['fort drin', 'sag held Alle hierher. Zu mir. Zu mir!'] }, { id: 'b4', wann: ['seit b0 25'], tu: ['merk graben_', 'merk hintenzu_', 'schlag .1', 'ziel Grab die hintere Tür frei', 'ende 450,2540 bis zur hinteren Tür', 'sag held Hinten ist noch Luft. Helft mir, mit den Händen!'] },
    { id: 'spaet', wann: ['getan g0', 'getan g1', 'getan g2', 'reihe'], tu: ['merk nord_', 'merk spaet_'] }, { id: 'spaetlos', wann: ['getan g0', 'getan g1', 'getan g2', 'los 1', 'nicht nord_'], tu: ['sag held Offen! Aber es fehlt noch jemand.'], oft: 12 },
    /* Die brennende Stadt */
    { id: 'nord', wann: ['merk nord_'], tu: ['vergiss keller_', 'zug folgt', 'mond .82', 'rein oben', 'setz 450 1084', 'ziel Hinaus aus der Stadt', 'ende 450,850 bis zum Platz', 'punkt', 'brennt 35', 'brennt 36'] },
    { id: 'n_f', wann: ['seit nord .2', 'nicht spaet_'], tu: ['sag held Zehn nach sechs. So still.'] }, { id: 'n_s', wann: ['seit nord .2', 'merk spaet_'], tu: ['mond .5', 'brennt 27', 'brennt 28', 'brennt 34', 'brennt 37', 'brennt 38', 'brennt 40', 'sag held Es ist halb acht, und es ist hell. Das ist das Feuer.'] },
    { id: 'gabel', wann: ['nah 450 850 110'], tu: ['sag held Links hinauf zur Eiche. Oder rechts über die Brücke.', 'ziel Links zur Eiche oder rechts zur Brücke', 'ende 170 bis aus der Stadt'] }, { id: 'gab2', wann: ['seit gabel 4', 'nicht spaet_'], tu: ['tipp gabel'] }, { id: 'gab3', wann: ['seit gabel 4', 'merk spaet_'], tu: ['tipp gabelspaet'] },
    { id: 'w1', wann: ['nah 216 742 46'], tu: ['faellt 162 622 270 706 28 3.6', 'brennt 34', 'sag held Die Wand kommt! Zurück!', 'tipp wand'] }, { id: 'w1b', wann: ['seit w1 6'], tu: ['sag begona Da, Andereño, zwischen den Häusern durch!'] }, { id: 'w2', wann: ['nah 330 556 60'], tu: ['brennt 37', 'sag held Dicht bei mir. In der Mitte bleiben.'] },
    { id: 'w3', wann: ['nah 216 520 50'], tu: ['faellt 214 396 270 480 26 3.2', 'sag held Links! Ganz links!'] },
    { id: 'r1', wann: ['nah 660 770 60', 'nicht spaet_'], tu: ['sag held Unter die Bäume. Von Baum zu Baum.'] }, { id: 'r2', wann: ['nah 664 330 60'], tu: ['sag held Die Brücke steht. Kein Kratzer.'] }, { id: 'r3', wann: ['nah 664 640 90', 'merk spaet_'], tu: ['faellt 612 500 676 560 24 3.4', 'sag held Vorsicht, die Mauer!'] },
    { id: 'eiche0', wann: ['nah 226 262 52', 'los 1', 'nicht montag_luecke'], tu: ['blatt zaehlen'], oft: 16 }, { id: 'brueck0', wann: ['nah 664 116 56', 'los 1', 'nicht montag_luecke'], tu: ['blatt zaehlen'], oft: 16 },
    { id: 'eiche1', wann: ['nah 226 262 60', 'reihe'], tu: ['aus eiche'] }, { id: 'eiche2', wann: ['nah 226 262 90', 'merk montag_luecke'], tu: ['aus eiche'] }, { id: 'brueck1', wann: ['nah 664 116 60', 'reihe'], tu: ['aus bruecke'] }, { id: 'brueck2', wann: ['nah 664 116 90', 'merk montag_luecke'], tu: ['aus bruecke'] },
  ],
  tipps: {
    gehen: ['Du bist Itziar. Linker Daumen: gehen. Die Kinder kommen in deiner Spur nach.', 'Du bist Itziar. W A S D: gehen. Die Kinder kommen in deiner Spur nach.'],
    singen: ['SINGEN: Jedes Kind singt seine Zahl. Bleibt eine aus, fehlt dieses Kind. Ist es in der Nähe, antwortet es, und du siehst, woher.', 'F: singen. Jedes Kind singt seine Zahl. Bleibt eine aus, fehlt dieses Kind. Ist es in der Nähe, antwortet es, und du siehst, woher.'],
    markt: ['Der Markt liegt rechts, durch die Quergasse. Der Unterstand liegt oben links. Wie viel Zeit bleibt, weiß niemand.', 'Der Markt liegt rechts, durch die Quergasse. Der Unterstand liegt oben links. Wie viel Zeit bleibt, weiß niemand.'],
    bombe: ['Wo der Schatten wächst, schlägt es ein. Weg davon, und weg von den Hauswänden. HINLEGEN nimmt den Kindern die halbe Angst.', 'Wo der Schatten wächst, schlägt es ein. Weg davon, und weg von den Hauswänden. Leertaste: hinlegen, das nimmt den Kindern die halbe Angst.'],
    los: ['Ein Kind hat sich losgerissen. Es ruft nicht. Sing, dann antwortet es mit seiner Zahl.', 'Ein Kind hat sich losgerissen. Es ruft nicht. Sing (F), dann antwortet es mit seiner Zahl.'],
    keller: ['Jeder Schlag nimmt den Kindern Mut. Singen gibt ihn zurück, aber hier drin reicht die Luft nicht lange.', 'Jeder Schlag nimmt den Kindern Mut. Singen (F) gibt ihn zurück, aber hier drin reicht die Luft nicht lange.'],
    balken: ['Der Schatten zeigt, wohin die Decke fällt. Alle nach oben, zur hinteren Tür.', 'Der Schatten zeigt, wohin die Decke fällt. Alle nach oben, zur hinteren Tür.'],
    gabel: ['Links brennt es, aber der Rauch verdeckt euch. Rechts ist der Himmel frei: Unter den Kronen der Platanen sehen euch die Flieger nicht.', 'Links brennt es, aber der Rauch verdeckt euch. Rechts ist der Himmel frei: Unter den Kronen der Platanen sehen euch die Flieger nicht.'],
    gabelspaet: ['Die Flieger sind fort. Jetzt ist es das Feuer: Bleibt in der Mitte der Straße.', 'Die Flieger sind fort. Jetzt ist es das Feuer: Bleibt in der Mitte der Straße.'],
    wand: ['Wo der Schatten liegt, fällt die Wand hin. Danach ist dort kein Weg mehr.', 'Wo der Schatten liegt, fällt die Wand hin. Danach ist dort kein Weg mehr.'],
    flieger: ['Tiefflieger! Hinlegen oder unter die Bäume. Sie folgen der Straße.', 'Tiefflieger! Hinlegen (Leertaste) oder unter die Bäume. Sie folgen der Straße.'],
  },
  ausgaenge: ['eiche', 'bruecke', 'erzaehlt'], tafel: { erzaehlt: ['Hier hört sie auf', 'Ab hier, sagt Itziar, weiß sie es nur aus Erzählungen.'] }, ende: { y: 1262, t: 'an der Tür' },
  rufe: { losriss: ['held: Bleib da! Bleib bei mir!', 'held: Nein, nicht dorthin!', 'held: Komm zurück!', 'held: Nicht loslassen!'], alleda: ['held: Da bist du ja. Jetzt sind wir alle.', 'held: Alle. Es sind alle da.'], hand: ['held: Komm. Meine Hand. So.', 'held: Ich habe dich.'], luftweg: ['held: Einen Moment. Ich muss atmen.'], heiss: ['held: Zu nah. Weg vom Feuer!'], wund: ['held: Nichts. Es ist nichts. Weiter.', 'held: Nicht hinsehen. Weitergehen.'] },
  rufen: {},
  szenen: {
    fehlen: `
@ strasse | wart37 l nah hebt | itziar r angst
> Der Mann mit der Armbinde hält die Tür mit der Schulter auf. Hinter ihm ist es dunkel und voll. Über den Dächern brummt es, und es wird lauter.
wart37: Andereño, ich muss zumachen. Sind das alle?
> Du hast eben gesungen. Es waren nicht alle.
?? Die Kinder hinter dir halten sich am Kittel fest. Was tust du?
? Hineingehen, mit denen, die da sind. {montag_ohne} -> hinein
? Noch einmal hinaus und die Fehlenden suchen. {montag_zurueck} -> hinaus
:hinein
wart37: Andere bringen sie mit. Da draußen laufen noch genug Leute.
> Er sagt es freundlich. Er sieht dich dabei nicht an.
-> ende
:hinaus
wart37: Ich lasse sie einen Spalt offen. Beeilen Sie sich.
> Die Kinder drehen sich mit dir um. Keines fragt, warum.`,
    luft: `
@ keller | kind37 l nah angst | itziar r muede
> Die Kerze brennt klein und blau. Es riecht nach nassem Jutesack und nach Menschen. Zum ersten Mal seit anderthalb Stunden ist draußen nichts zu hören.
> Der Mann mit der Armbinde hat das Ohr an der hinteren Tür. „Sie sind weg“, sagt einer. „Sie kommen wieder“, sagt eine Frau, die ihren Hut noch aufhat.
kind37: Andereño, warum knackt das Holz?
?? Über euch liegen vier Lagen Sandsäcke auf ein paar Balken. Draußen brennt die Stadt, aber es ist still. Was tust du?
? Jetzt hinaus, solange es still ist. {montag_raus} -> raus
? Bleiben. Hier sind wenigstens Wände. {montag_keller} -> bleiben
:raus
> Du klopfst zweimal in die Hände, wie nach der Pause. Die Köpfe gehen hoch. Es ist zu dunkel, um sie zu zählen.
-> ende
:bleiben
> Du setzt dich so hin, dass du alle berühren kannst, wenn du die Arme ausstreckst. Dann fängt es wieder an, und es ist ein anderer Ton als vorher. Tiefer.`,
    zaehlen: `
@ strasse rauch | glut 78 60 s60 | kind37 30 traurig | itziar r nah angst
> Hier ist Gras. Hier brennt nichts. Du drehst dich um und zählst, und dann zählst du noch einmal von der anderen Seite.
> Das letzte Kind hält die Hand noch nach hinten, als ginge dort jemand.
?? Hinter euch ist die Straße, durch die ihr gekommen seid. Was tust du?
? Noch einmal zurück. {montag_zurueck} -> zurueck
? Diese hier in Sicherheit bringen. {montag_luecke} -> weiter
:zurueck
> „Ihr kommt mit“, sagst du, denn hier steht niemand, bei dem du sie lassen könntest.
-> ende
:weiter
> Du gehst als Letzte. So siehst du alle, die vor dir sind, und niemand sieht dich.`,
  },
};

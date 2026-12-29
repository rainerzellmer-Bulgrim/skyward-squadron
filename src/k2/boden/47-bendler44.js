/* ===== Einsatz „Festen Schrittes“, Berlin, Bendlerstraße, 20. Juli 1944, ab 22.45 Uhr =====
   Belegt: Das Oberkommando des Heeres saß in der Bendlerstraße. Von dort lief ab 16 Uhr der Staatsstreich. Gegen 23 Uhr drangen Offiziere, die zu Hitler hielten, mit Pistolen und Maschinenpistolen in den Flur ein, und es kam zu einer Schießerei.
   Major Friedrich Georgi, Schwiegersohn des Generals Olbricht, verabschiedete sich um 23.05 Uhr. Aus jeder Tür, schreibt er noch in derselben Nacht, habe ein Offizier auf jede Bewegung geschossen. Er selbst „ging aufrecht, langsam und festen Schrittes den Korridor entlang“ und legte an jedem die Hand an die Mütze. Keiner hielt ihn an, auch die Wache nicht (dhm.de, LeMO).
   Um Mitternacht traf das Wachbataillon ein. Wenige Minuten später wurden vier Offiziere im Hof vor einem Sandhaufen im Licht eines Lastwagens erschossen. Das wird hier nicht gezeigt.
   Erfunden: Egon in diesem Haus, der Panzerschrank mit vierzig Namen, Hannes, alle anderen Offiziere, der Kohlenschacht. Lage der Zimmer und des Hofs sind vereinfacht. Es war Neumond.
   Drei Teile: Egons Zimmer unten auf der Karte, der Flur, der Hof. Die Regeln stehen in 09-haltung.js: Niemand schleicht hier. */
const offz44_ = (id, x, y, a, o = {}) => ({ id, tracht: 'offz44', gewehr: 'p08', x, y, a, ...o });
EINSAETZE.bendler44 = {
  id: 'bendler44', name: 'Festen Schrittes', ort: 'Berlin, Bendlerstraße', wann: '20. Juli 1944, Viertel vor elf in der Nacht', mond: [.24, .22, 300], ohne: 1, brav: 1, tarn: 1, scharf: .2, fang: 'gefasst', schwer: 'gefasst', wurf: { n: '', nie: 1 }, laut: '',
  zonen: [[30, 1870, 730, 2450], [30, 760, 730, 1840], [30, 30, 730, 710]],
  zaehl: { wer: 'held', kopf: 'Es ist', bis: 13, takt: 17, worte: [['22.45', '', ''], ['22.50', '', ''], ['22.55', '', ''], ['23.00', '', ''], ['23.05', '', ''], ['23.10', '', ''], ['23.20', '', ''], ['23.30', '', ''], ['23.40', '', ''], ['23.50', '', ''], ['0.00', '', ''], ['0.10', '', ''], ['0.10', '', '']] },
  fuer: L => ({ ...(L.hat('nl_bein') || L.hat('nl_beinab') ? { bein_: 1 } : {}), ...(L.hat('nl_beinab') ? { holz_: 1 } : {}) }),
  haltung: {
    egon: { tracht: 'egon44', weg: [[380, 1700], [380, 1500], [380, 1300], [380, 1100], [380, 930], [380, 836, 1], [380, 560], [380, 430], [380, 250], [380, 120], [380, 34, 1]] },
    fragen: ['Halt! Für oder gegen?', 'Halt! Wohin so stumm?', 'Halt! Kennt man sich nicht mehr?', 'Halt! Zu wem gehören Sie?'], weiter: ['Schon gut. Weiter.', 'Na also. Gehen Sie.', 'In Ordnung. Weiter.'], feuer: [320, 780, 440, 1836],
    posten: [
      offz44_('streife', 90, 1922, 0, { wenn: 'streife_', bis: 'streifeweg_', geh: [[168, 1926], [168, 1986], [238, 2030], [250, 2108], [250, 2108]], v0: 46, stumm: 1, r: 10 }),
      offz44_('o1', 334, 1588, 0, { n: 1 }), offz44_('o2', 428, 1428, 3.1, { n: 1.1 }), { id: 'brille', tracht: 'brille44', x: 336, y: 1206, a: 0, kennt: 1, n: 1 }, offz44_('o4', 426, 1064, 3.1, { kennt: 1 }), offz44_('o5', 344, 858, 1.2, { gewehr: 'mp40_', n: 1.15 }), offz44_('o6', 418, 866, 1.8, { gewehr: 'mp40_', n: .9 }),
      { id: 'oberst', tracht: 'oberst44', x: 436, y: 1560, a: 3, wenn: 'schuss_', stumm: 1, r: 0, n: 0, v0: 58, hin: [[384, 1548], [376, 1480], [380, 1380], [380, 1236], [312, 1202], [250, 1200]] }, offz44_('hinter1', 466, 1572, 3, { wenn: 'schuss_', stumm: 1, r: 0, n: 0, v0: 58, hin: [[430, 1560], [396, 1520], [396, 1400], [392, 1262], [330, 1210], [250, 1190]] }), offz44_('hinter2', 486, 1560, 3, { wenn: 'schuss_', stumm: 1, r: 0, n: 0, v0: 56, hin: [[440, 1556], [372, 1540], [368, 1400], [368, 1262], [322, 1216], [250, 1214]] }),
      offz44_('hptm', 470, 420, 2.6, { kennt: 1, n: 1.2, r: 74 }), offz44_('fahrer', 236, 520, 0, { tracht: 'wache44', gewehr: '', n: .7, r: 40 }), offz44_('w1', 326, 116, 1.3, { tracht: 'wache44', gewehr: 'enfield', n: 1, bis: 'zu_' }), offz44_('w2', 436, 116, 1.8, { tracht: 'wache44', gewehr: 'enfield', n: 1, bis: 'zu_' }),
      ...[[300, 96], [340, 82], [420, 82], [460, 96]].map(([x, y], i) => offz44_('b' + i, x, y, 1.57, { tracht: 'wache44', gewehr: 'enfield', n: 1.1, wenn: 'zu_', r: 90 })), ...[[250, 330], [250, 372], [282, 352]].map(([x, y], i) => offz44_('l' + i, x, y, 0, { tracht: 'wache44', gewehr: 'enfield', n: .8, wenn: 'zu_', stumm: 1 })),
    ],
  },
  karte: {
    w: 760, h: 2480, saat: 2007, wellen: [[190, .8], [64, .4], [21, .3]], pflaster: [[56, 56, 704, 700]],
    dielen: [[56, 1896, 704, 2430], [56, 776, 704, 1830]], stufen: [[330, 776, 430, 836], [342, 676, 418, 704]],
    kasten: [
      /* Unten: das Flurstück, das Vorzimmer, Egons Zimmer mit Panzerschrank und Ofen */
      [40, 1880, 720, 1896, 60, 'wand'], [40, 1896, 56, 2440, 60, 'wand'], [704, 1896, 720, 2440, 60, 'wand'], [40, 2424, 130, 2440, 60, 'wand'], [130, 2424, 230, 2440, 60, 'verdunkelt44'], [230, 2424, 420, 2440, 60, 'wand'], [420, 2424, 540, 2440, 60, 'verdunkelt44'], [540, 2424, 720, 2440, 60, 'wand'],
      [56, 1954, 138, 1966, 60, 'wand'], [198, 1954, 704, 1966, 60, 'wand'], [286, 1966, 298, 2080, 60, 'wand'], [286, 2136, 298, 2424, 60, 'wand'],
      [80, 2040, 200, 2092, 14, 'schreib44'], [66, 2200, 96, 2380, 40, 'akten44'], [160, 2396, 270, 2420, 40, 'akten44'], [212, 2200, 270, 2300, 18, 'sofa43'],
      [600, 1974, 696, 2030, 34, 'tresor44'], [310, 2356, 372, 2420, 34, 'ofen'], [430, 2150, 580, 2224, 14, 'schreib44'], [480, 2236, 520, 2266, 12, 'stuhl'], [668, 2120, 702, 2320, 40, 'akten44'], [330, 1970, 470, 1984, 40, 'karte44'],
      /* Der Flur mit den Zimmern links und rechts */
      [40, 760, 720, 776, 60, 'wand'], [40, 776, 56, 1836, 60, 'wand'], [704, 776, 720, 1836, 60, 'wand'], [40, 1830, 720, 1846, 60, 'wand'],
      [308, 776, 320, 900, 60, 'wand'], [308, 900, 320, 954, 60, 'btuer44', 0, 'r'], [308, 954, 320, 1176, 60, 'wand'], [308, 1232, 320, 1560, 60, 'wand'], [308, 1614, 320, 1830, 60, 'wand'],
      [440, 776, 452, 1036, 60, 'wand'], [440, 1092, 452, 1400, 60, 'wand'], [440, 1456, 452, 1530, 60, 'wand'], [440, 1586, 452, 1700, 60, 'wand'], [440, 1700, 452, 1754, 60, 'btuer44', 0, 'l'], [440, 1754, 452, 1830, 60, 'wand'],
      [56, 1090, 308, 1102, 60, 'wand'], [56, 1380, 308, 1392, 60, 'wand'], [452, 1240, 704, 1252, 60, 'wand'], [452, 1500, 704, 1512, 60, 'wand'], [452, 1660, 704, 1672, 60, 'wand'], [452, 960, 704, 972, 60, 'wand'],
      [110, 1500, 230, 1560, 14, 'schreib44'], [66, 1420, 96, 1600, 40, 'akten44'], [120, 1700, 260, 1760, 14, 'tisch'], [100, 1160, 220, 1220, 14, 'schreib44'], [66, 1240, 96, 1370, 40, 'akten44'], [120, 860, 250, 930, 14, 'tisch'], [530, 1080, 650, 1140, 14, 'schreib44'], [670, 1000, 700, 1200, 40, 'akten44'], [540, 1350, 660, 1410, 14, 'schreib44'], [670, 1280, 700, 1480, 40, 'akten44'], [540, 1560, 650, 1610, 14, 'schreib44'], [540, 1720, 660, 1780, 14, 'tisch'],
      /* Der Hof */
      [30, 40, 320, 56, 60, 'mauer44'], [440, 40, 730, 56, 60, 'mauer44'], [40, 56, 56, 720, 60, 'mauer44'], [704, 56, 720, 720, 60, 'mauer44'], [40, 704, 342, 720, 60, 'mauer44'], [418, 704, 720, 720, 60, 'mauer44'],
      [84, 290, 214, 368, 34, 'lkw44'], [560, 268, 668, 372, 16, 'sand44'], [90, 560, 180, 610, 20, 'auto34'], [90, 630, 180, 680, 20, 'auto34'], [560, 130, 650, 180, 20, 'auto34'], [560, 200, 650, 250, 20, 'auto34'], [90, 120, 180, 170, 20, 'auto34'], [636, 610, 700, 662, 3, 'schacht44'],
    ],
  },
  held: { x: 420, y: 2100, a: -.6, tracht: 'held44b' },
  lampen: [[505, 2180, 46, .85, 430], [140, 2060, 40, .4, 230], [168, 1510, 40, .55, 250], [160, 1180, 40, .55, 250], [600, 1110, 40, .55, 250], [600, 1380, 40, .55, 250], [380, 800, 50, .5, 260], [380, 70, 50, .5, 240], [232, 312, 26, .95, 620], [232, 346, 26, .95, 620], [600, 1590, 40, .5, 230], [340, 2350, 16, .7, 260, 1], [380, 1690, 56, .42, 260], [380, 1330, 56, .42, 260], [380, 1010, 56, .42, 240]],
  arbeit: [
    { id: 'nimm', x: 648, y: 2050, r: 42, dauer: 1.1, takt: .6, laut: 0, knopf: 'BÜNDEL NEHMEN', b: 'buch', wenn: 'nicht hat_ & nicht b4_' }, { id: 'brenn', x: 384, y: 2388, r: 40, dauer: 5.2, takt: .9, laut: 0, knopf: 'VERBRENNEN', b: 'ofen', wenn: 'merk hat_' },
    { id: 'schacht', x: 640, y: 636, r: 56, dauer: 3.2, takt: .9, laut: 30, knopf: 'KLAPPE HEBEN', b: 'heben' },
  ],
  dinge: [], gruppen: {}, trupps: {},
  ablauf: [
    { id: 'los', wann: ['zeit .1'], tu: ['egon44 steht 590 2076', 'lampe 8 aus', 'lampe 9 aus', 'lampe 11 aus'] }, { id: 'l1', wann: ['zeit .5'], tu: ['ziel Vierzig Namen. Vom Panzerschrank in den Ofen', 'ende 648,2050 zum Panzerschrank', 'zaehl an', 'tipp papier', 'sag egon44 Vier Bündel, nach dem Alphabet. Zehn Namen in jedem. Unten schließen sie bald das Tor.'] },
    { id: 'nimmt', wann: ['getan nimm'], tu: ['merk hat_', 'ende 384,2388 zum Ofen', 'nochmal nimm', 'nochmal brenn'], oft: .5 },
    { id: 'an', wann: ['tut brenn'], tu: ['lampe 11 an'], oft: .4 },
    { id: 'v4', wann: ['getan brenn', 'merk hat_', 'merk b3_'], tu: ['merk b4_', 'vergiss hat_', 'merk fertig_', 'sag egon44 Von Sauer bis Zwehl. Das war der Letzte.', 'ziel Zu Egon', 'ende 590,2076 zu Egon'] }, { id: 'v3', wann: ['getan brenn', 'merk hat_', 'merk b2_', 'nicht b3_'], tu: ['merk b3_', 'vergiss hat_', 'nochmal brenn', 'nochmal nimm', 'ende 648,2050 zum Panzerschrank', 'sag egon44 Dreißig. Bis R. Bei Rantzau war noch der Kaffeefleck drauf.'] },
    { id: 'v2', wann: ['getan brenn', 'merk hat_', 'merk b1_', 'nicht b2_'], tu: ['merk b2_', 'vergiss hat_', 'nochmal brenn', 'nochmal nimm', 'ende 648,2050 zum Panzerschrank', 'sag egon44 Zwanzig. Papier brennt langsam, wenn man es eilig hat.'] }, { id: 'v1', wann: ['getan brenn', 'merk hat_', 'nicht b1_'], tu: ['merk b1_', 'vergiss hat_', 'nochmal brenn', 'nochmal nimm', 'ende 648,2050 zum Panzerschrank', 'sag egon44 Das waren A bis F. Der Erste auf der Liste hat sechs Kinder.', 'tipp gehen'] },
    /* Einer geht von Zimmer zu Zimmer */
    { id: 'hoert', wann: ['zahl 1', 'unten 1870'], tu: ['sag egon44 Schritte. Weg vom Ofen! Steh einfach da!', 'tipp schritte'] }, { id: 'kommt', wann: ['seit hoert 1.6', 'unten 1870'], tu: ['merk streife_', 'merk blick1_'] },
    { id: 'ertappt', wann: ['merk blick1_', 'postenda streife 250 2108 30', 'nah 384 2388 76'], tu: ['merk ertappt_', 'vergiss blick1_', 'blatt riecht'] }, { id: 'ertappt2', wann: ['merk blick1_', 'postenda streife 250 2108 30', 'merk hat_', 'nicht ertappt_'], tu: ['merk ertappt_', 'vergiss blick1_', 'blatt riecht'] },
    { id: 'gut', wann: ['merk blick1_', 'postenda streife 250 2108 14', 'nicht ertappt_'], tu: ['vergiss blick1_', 'sag streife Alles ruhig hier? … Es riecht nach Ofen. Im Juli.'] }, { id: 'gut2', wann: ['seit gut 2'], tu: ['sag egon44 Meine Knochen, Herr Hauptmann. Flandern.', 'merk streifeweg_'] }, { id: 'erl', wann: ['seit ertappt .1'], tu: ['merk streifeweg_'] }, { id: 'erl2', wann: ['seit ertappt2 .1'], tu: ['merk streifeweg_'] },
    /* Schüsse, dann hinaus */
    { id: 'schuss', wann: ['zahl 4'], tu: ['merk schuss_', 'salve 15'] }, { id: 'sch0', wann: ['seit schuss .4', 'unten 1870'], tu: ['sag egon44 Jetzt schießen sie auf dem Flur. Auf alles, was sich schnell bewegt.', 'ziel Zu Egon. Ihr müsst reden', 'ende 590,2076 zu Egon'] }, { id: 'sch1', wann: ['seit schuss .4', 'oben 1860', 'unten 740'], tu: ['sag held Nicht rennen. Bloß nicht rennen.', 'tipp salve'] },
    { id: 'spaet', wann: ['zahl 7', 'unten 1870'], tu: ['sag egon44 Halb zwölf. Wenn du jetzt nicht gehst, gehst du nicht mehr.', 'ziel Zu Egon', 'ende 590,2076 zu Egon'] },
    { id: 'rede', wann: ['nah 590 2076 66', 'merk fertig_'], tu: ['blatt egon'] }, { id: 'rede2', wann: ['nah 590 2076 66', 'merk schuss_', 'nicht hat_', 'nicht fertig_', 'nicht weg_'], tu: ['blatt egon'] }, { id: 'tuer', wann: ['nah 168 1940 40', 'nicht weg_'], tu: ['blatt egon'] },
    { id: 'w1', wann: ['merk weg_', 'merk arm_'], tu: ['merk geht_', 'egon44 arm'] }, { id: 'w2', wann: ['merk weg_', 'merk ab_'], tu: ['merk geht_', 'egon44 steht 380 1770', 'egon44 ab'] }, { id: 'w3', wann: ['merk weg_', 'nicht arm_', 'nicht ab_'], tu: ['merk geht_', 'egon44 weg'] },
    { id: 'flur', wann: ['merk geht_'], tu: ['setz 380 1806', 'punkt', 'haltung an', 'merk flur_'] }, { id: 'f1', wann: ['seit flur .3', 'nicht ab_'], tu: ['ziel Den Flur entlang. Aufrecht, langsam, grüßen', 'ende 380,830 zur Treppe', 'tipp gruss'] }, { id: 'f2', wann: ['seit flur .3', 'merk ab_'], tu: ['ziel Führ ihn ab. Drei Schritte dahinter', 'ende 380,830 zur Treppe', 'tipp ab'] }, { id: 'f3', wann: ['seit flur 7', 'merk arm_'], tu: ['sag egon44 Der mit der Brille da vorn. Wir haben im Kasino Schach gespielt. Geh dazwischen.', 'tipp arm'] },
    { id: 'bl', wann: ['gefragt'], tu: ['tipp halt'] }, { id: 'ob', wann: ['war schuss', 'seit schuss 4', 'oben 1700', 'unten 1100'], tu: ['sag held Der Oberst. Er blutet am Arm. Er sieht mich an und dann an mir vorbei.'] },
    { id: 'wen', wann: ['merk ab_', 'nah 428 1428 92'], tu: ['egon44 warte', 'blatt wen'] }, { id: 'wen2', wann: ['seit wen .2'], tu: ['egon44 geht'] }, { id: 'wen3', wann: ['merk frech_'], tu: ['verdacht -.3'] }, { id: 'wen4', wann: ['merk stumm_'], tu: ['verdacht +.22'] },
    { id: 'treppe', wann: ['nah 380 838 34', 'merk flur_'], tu: ['setz 380 676', 'punkt', 'merk hof_', 'ziel Über den Hof zum Tor', 'ende 380,60 zum Tor'] }, { id: 'nach', wann: ['seit treppe .1', 'merk ab_'], tu: ['egon44 steht 380 624', 'egon44 ab', 'egon44 ab 6'] },
    { id: 'h1', wann: ['seit treppe 1.2'], tu: ['sag held Wagen an Wagen. Und keiner weiß, wem sie gehören.', 'tipp hof'] },
    { id: 'gibher', wann: ['merk ab_', 'merk hof_', 'nah 470 420 118'], tu: ['egon44 warte', 'blatt hof'] }, { id: 'gib2', wann: ['merk hergegeben_'], tu: ['egon44 weg', 'merk bendler_her', 'ziel Zum Tor'] }, { id: 'gib3', wann: ['seit gibher .2', 'nicht hergegeben_'], tu: ['egon44 geht'] }, { id: 'gib4', wann: ['merk taub_'], tu: ['verdacht +.45'] }, { id: 'gib5', wann: ['merk befehl_'], tu: ['verdacht -.1'] },
    { id: 'zu', wann: ['zahl 9'], tu: ['merk zu_'] }, { id: 'zu1', wann: ['seit zu .2', 'oben 740'], tu: ['lampe 8 an', 'lampe 9 an', 'ziel Das Tor ist zu. Der Kohlenschacht!', 'ende 640,636 zum Kohlenschacht', 'sag held Das Wachbataillon. Sie schließen das Tor.', 'tipp schacht'] }, { id: 'zu2', wann: ['merk hof_', 'war zu', 'seit treppe .3'], tu: ['lampe 8 an', 'lampe 9 an', 'ziel Das Tor ist zu. Der Kohlenschacht!', 'ende 640,636 zum Kohlenschacht', 'tipp schacht'] },
    { id: 'raus', wann: ['nah 380 66 46', 'merk hof_', 'nicht zu_', 'nicht gefragt'], tu: ['merk bendler_tor', 'merk draussen_'] }, { id: 'raus2', wann: ['getan schacht', 'merk hof_'], tu: ['merk bendler_schacht', 'merk draussen_'] },
    { id: 'e1', wann: ['merk draussen_', 'merk arm_'], tu: ['aus mitegon'] }, { id: 'e2', wann: ['merk draussen_', 'merk ab_', 'nicht hergegeben_'], tu: ['aus mitegon'] }, { id: 'e3', wann: ['merk draussen_'], tu: ['aus heim'] },
    { id: 'ende', wann: ['zahl 11'], tu: ['sag held Zu spät. Sie gehen Zimmer für Zimmer.'] }, { id: 'ende2', wann: ['seit ende 2'], tu: ['aus gefasst'] },
  ],
  tipps: {
    papier: ['Hol ein Bündel aus dem Panzerschrank und verbrenn es im Ofen. In diesem Zimmer darfst du rennen.', 'Hol ein Bündel aus dem Panzerschrank (E) und verbrenn es im Ofen (E). In diesem Zimmer darfst du rennen.'],
    schritte: ['Einer sieht in jedes Zimmer. Geh vom Ofen weg und hab kein Papier in der Hand, wenn er hereinschaut.', 'Einer sieht in jedes Zimmer. Geh vom Ofen weg und hab kein Papier in der Hand, wenn er hereinschaut.'],
    gehen: ['Du kannst jederzeit gehen: durch das Vorzimmer auf den Flur. Was nicht verbrannt ist, bleibt liegen.', 'Du kannst jederzeit gehen: durch das Vorzimmer auf den Flur. Was nicht verbrannt ist, bleibt liegen.'],
    gruss: ['Schieb nur halb, dann gehst du. Neben jedem Offizier: GRÜSSEN, bevor er dich fragt.', 'Geh, ohne zu laufen. Neben jedem Offizier: grüßen (R), bevor er dich fragt.'],
    ab: ['Egon geht voraus. Bleib drei Schritte dahinter, nicht näher und nicht weiter weg. Grüßen musst du jetzt keinen.', 'Egon geht voraus. Bleib drei Schritte dahinter, nicht näher und nicht weiter weg. Grüßen musst du jetzt keinen.'],
    arm: ['Wer Egon kennt, darf sein Gesicht nicht sehen. SEITE wechselt, auf welcher Seite er geht. Du gehörst dazwischen.', 'Wer Egon kennt, darf sein Gesicht nicht sehen. E wechselt, auf welcher Seite er geht. Du gehörst dazwischen.'],
    halt: ['Stehen bleiben. GRÜSSEN. Dann weiter.', 'Stehen bleiben. Grüßen (R). Dann weiter.'], salve: ['Sie schießen auf jede schnelle Bewegung. Geh. Langsam und aufrecht.', 'Sie schießen auf jede schnelle Bewegung. Geh. Langsam und aufrecht.'],
    hof: ['Im Hof gilt dasselbe: gehen, grüßen, nicht stehen bleiben.', 'Im Hof gilt dasselbe: gehen, grüßen (R), nicht stehen bleiben.'], schacht: ['Rechts neben der Treppe liegt der Kohlenschacht. KLAPPE HEBEN, solange keiner nahe steht.', 'Rechts neben der Treppe liegt der Kohlenschacht. Klappe heben (E), solange keiner nahe steht.'],
  },
  ausgaenge: ['heim', 'mitegon', 'gefasst'], ende: { y: 830, t: 'hinaus' },
  tafel: { gefasst: ['Kommen Sie mit', '„Zu wem gehören Sie?“, fragt der mit der Pistole noch einmal. Es ist die einzige Frage, die heute Nacht zählt.'] },
  zahlen: S => ({ namen: ['b1_', 'b2_', 'b3_', 'b4_'].filter(q => S.w[q]).length * 10 }),
  bericht(S, w, aus) { const n = ['b1_', 'b2_', 'b3_', 'b4_'].filter(q => w[q]).length; if (n === 4) w.bendler_alle = 1; else if (n) w.bendler_rest = 1; else w.bendler_keine = 1; if (aus === 'mitegon') { if (w.ab_) w.bendler_ab = 1; else w.bendler_arm = 1; } },
  rufen: { horch: [], alarm: [], verloren: [], bombe: [], laden: [], vor: [], unten: [], haende: [], weg: [] }, rufe: { salvetrifft: ['held: Nicht rennen!'] },
  szenen: {
    riecht: `
@ buero nacht | offizier l zeigt | egon m muede | du r nah
offizier: Es riecht nach Papier. Was brennt hier?
> Der Hauptmann steht in der Tür, die Pistole hält er am Bein. Hinter dir knackt der Ofen.
?? Er will eine Antwort, und er will sie schnell. Was sagst du?
? „Verschlusssachen, Herr Hauptmann. Befehl. Falls der Russe kommt.“ {luege_}
?> „Der Russe“, sagt er. „In der Bendlerstraße.“ Er überlegt so lange, dass Egon anfängt zu husten. Dann geht er weiter, ins nächste Zimmer, zu den nächsten Leuten, denen er nicht glaubt.
? „Liebesbriefe.“ {luege_, liebes_}
?> Er sieht Egon an, dann dich, dann den Ofen. Sein Gesicht wird rot. „Machen Sie das Fenster auf“, sagt er und schließt die Tür von außen.`,
    egon: `
@ buero nacht +schreibtisch | egon ml | du r nah
{wenn b4_}egon: Vierzig Namen, und keiner mehr da, den man fragen könnte. Danke.
{wenn b1_ & !b4_}egon: Der Rest bleibt liegen. Merk dir nicht, welche Buchstaben das sind.
{wenn !b1_}egon: Alle vierzig noch da. Dann sieht wenigstens jemand, wer dagegen war.
{wenn holz_}egon (muede): Du siehst mein Bein an. Ich hab es gehört, seit du hereingekommen bist, wie du es ansiehst.
{wenn bein_ & !holz_}egon (muede): Mit dem Stock hört man mich drei Zimmer weit. Einmal hast du mich schon getragen, Hannes. Das reicht für ein Leben.
> Auf dem Flur schlägt eine Tür. Bis zur Treppe sind es sechzig Schritte.
?? Allein kommst du leichter hinaus. Was tust du mit Egon?
? Ihn hierlassen, wie er es will, und allein gehen. {weg_} -> bleibt
? Ihn unterhaken, wie einen, der zu viel getrunken hat. {weg_, arm_} -> arm
? Die Pistole ziehen und ihn abführen, als hättest du ihn verhaftet. {weg_, ab_} -> ab
:bleibt
egon: Mach die Tür zu, wenn du gehst. Es zieht.
-> ende
:arm
egon: Ich habe seit März nichts getrunken.
held: Dann musst du es spielen.
-> ende
:ab
> Er versteht es sofort. Er knöpft die Jacke auf, reißt sich die Schulterstücke ab und legt die Hände auf den Rücken.
egon: Du musst wütend aussehen. Das hast du nie gekonnt. Lern es bis zur Treppe.`,
    wen: `
@ treppe nacht | offizier l zeigt | egon m barhaupt | du r nah zorn
offizier: Wen haben Sie da?
> Der Lauf zeigt erst auf Egon und dann auf dich. Er ist sehr jung, und er schwitzt.
?? Er will es wissen, bevor er euch vorbeilässt. Was antwortest du?
? „Einen, der zu Ihnen wollte. Aus dem Weg!“ {frech_}
?> Er macht einen Schritt zurück und stößt sich an der Klinke. Wer brüllt, gehört heute Nacht zu den Richtigen, das hat er schon gelernt.
? Nichts. Weitergehen. {stumm_}
?> Du spürst den Lauf im Rücken, bis ihr an der nächsten Tür vorbei seid.`,
    hof: `
@ hof nacht | offizier l zeigt | egon m barhaupt | du r nah
offizier: Der da kommt zu mir. Drüben am Sandhaufen sammeln wir.
> An der Mauer steht ein Lastwagen, und davor liegt Sand für die Brandbomben. Zwei Mann ziehen gerade die Plane von den Scheinwerfern.
?? Er streckt die Hand nach Egons Arm aus. Was tust du?
? „Der wird vernommen. Befehl vom Generaloberst. Wollen Sie ihn anrufen?“ {befehl_}
?> Er sieht zu den Fenstern hinauf, hinter denen der Generaloberst sitzt. Er will ihn nicht anrufen. Heute Nacht will niemand jemanden anrufen.
? Weitergehen, als hättest du es nicht gehört. {taub_}
?> „Sie da!“, ruft er. Egon geht weiter, also gehst du auch weiter. Zwischen den Schulterblättern wird dir kalt.
? Ihm Egon geben. {hergegeben_}
?> Egon dreht sich nicht um. „Gut gespielt“, sagt er leise, als er an dir vorbeigeht. Du weißt nicht, ob er den Weg bis hierher meint oder das jetzt.`,
  },
};

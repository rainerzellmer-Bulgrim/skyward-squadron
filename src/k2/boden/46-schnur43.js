/* ===== Einsatz „Die Schnur“, Berlin, eine Nacht zwischen August 1943 und Dezember 1944 =====
   Belegt: Aneinandergebaute Häuser hatten im Luftschutzkeller einen Durchbruch zum Nachbarhaus, nur dünn zugemauert, damit man ihn im Ernstfall einschlagen konnte. In Stuttgart stand 2005 noch die Kerze auf dem Türrahmen eines Kellers, mit der man den Sauerstoff prüfte.
   Die Luftschutzraum-Ordnung vom 18. September 1942 verbot sowjetischen Kriegsgefangenen und Zwangsarbeitern den Zugang zu den Schutzräumen (Museum Berlin-Karlshorst). Die gelbe Armbinde mit drei schwarzen Punkten trugen Taube und Blinde, seit 1934 polizeilich gestempelt.
   Rund 15.000 gehörlose Menschen wurden zwischen 1933 und 1945 zwangsweise unfruchtbar gemacht, manche waren Kinder.
   Erfunden: das Haus, Herr Kalinke, der Luftschutzwart Nötzel, Olena, der Melder, der Verlauf der Nacht.
   Man ist Lene. Es gibt in diesem Einsatz keinen Ton. Vier Teile: die Wohnung im dritten Stock, der zweite Stock mit der Hintertreppe, der Luftschutzkeller, der Keller nebenan. Wer eine Tür öffnet, ohne sie vorher zu fühlen, wettet. */
const mensch43_ = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .25, tracht, x, y, a, ...o });
const tuer43_ = (id, x, y, was, o = {}) => [{ id: 'f_' + id, x, y, r: 34, dauer: 1.1, takt: .5, laut: 0, knopf: 'HAND AUFLEGEN', b: 'hand', wenn: o.wenn }, { id: 'a_' + id, x, y, r: 34, dauer: .7, takt: .5, laut: 0, knopf: 'ÖFFNEN', b: 'klopfen', wenn: `getan f_${id}${o.wenn ? ' & ' + o.wenn : ''}` }];
EINSAETZE.schnur = {
  id: 'schnur', name: 'Die Schnur', ort: 'Berlin', wann: 'Nacht, das Haus brennt', mond: [.3, .24, 160], ohne: 1, tarn: 1, scharf: .1, wer: 'Lene', fang: 'oben', schwer: 'oben', schwer2: ['merk keller_', 'keller'], wurf: { n: '', nie: 1 }, gruppenwort: ['Bei dir:'], laut: '',
  zonen: [[30, 30, 730, 470], [30, 560, 730, 1070], [30, 1150, 730, 1760], [30, 1850, 730, 2450]],
  zaehl: { wer: 'held', kopf: 'Das Feuer ist', bis: 8, takt: 17, worte: [['im Dach', '', ''], ['über dir', 'held', 'Die Decke ist warm.'], ['im Treppenhaus', '', ''], ['an deiner Tür', 'held', 'An der Wohnungstür läuft die Farbe herunter.'], ['im Flur', '', ''], ['hinter dir', 'held', 'Weiter. Nicht umdrehen.'], ['ein Stockwerk über dir', '', ''], ['überall', 'held', 'Es geht nicht mehr.'], ['überall', '', '']] },
  stille: {
    schlag: [11, 17], warnt: 'kalinke', luft: 185, kerzen: [[352, 1392, .66], [376, 1392, .33], [400, 1392, .03]],
    glas: [[56, 56, 300, 130], [312, 56, 500, 130], [56, 576, 300, 650], [540, 640, 704, 700]],
    feuer: [{ id: 'flur', x: 70, y: 392, r: 30, max: 96, w: 1.5 }, { id: 'stube', x: 404, y: 300, r: 44, max: 90, w: 1.2 }, { id: 'treppe', x: 662, y: 872, r: 40, max: 62, w: .32, an: 1 }, { id: 'kohle1', x: 300, y: 2020, r: 62, max: 78, w: .2, an: 1 }, { id: 'kohle2', x: 430, y: 2310, r: 50, max: 62, w: .16, an: 1 }, { id: 'nord', x: 630, y: 2017, r: 50, max: 84, w: .8 }],
    rauch: [{ x0: 56, y0: 342, x1: 500, y1: 440, wenn: 'zahl 2' }, { x0: 56, y0: 342, x1: 500, y1: 440, wenn: 'getan a_stube' }, { x0: 420, y0: 800, x1: 704, y1: 1000 }, { x0: 220, y0: 1884, x1: 520, y1: 2424 }],
    zittern: [{ id: 'stock', x: 396, y: 730, takt: 3.4, n: 2, k: .34, wenn: 'unten 540 & nicht blind_ & oben 1100' }, { id: 'wand', x: 696, y: 1640, takt: 4.4, n: 3, k: .3, wenn: 'merk keller_ & nicht durch_' }, { id: 'rohr', x: 210, y: 1722, takt: 1.5, n: 1, k: .16, wenn: 'merk keller_ & nicht durch_' }],
    pfuetze: [120, 2130, 640, 2210],
  },
  karte: {
    w: 760, h: 2480, saat: 4308, wellen: [[190, .8], [64, .4], [21, .3]],
    dielen: [[56, 56, 704, 440], [56, 576, 704, 1050]], keller: [[56, 1176, 704, 1740], [56, 1876, 704, 2440]], stufen: [[560, 580, 690, 640], [560, 960, 690, 1046], [560, 1180, 640, 1250], [590, 2376, 690, 2438]], kohle: [[640, 1590, 26, 9], [300, 2020, 52, 12], [430, 2310, 44, 10]], schutt: [[560, 2110, 700, 2210, 7]],
    kasten: [
      /* Dritter Stock: Schlafzimmer, Stube, Flur, Küche */
      [40, 40, 84, 56, 60, 'wand'], [84, 40, 164, 56, 11, 'fenster'], [164, 40, 340, 56, 60, 'wand'], [340, 40, 460, 56, 11, 'fenster'], [460, 40, 560, 56, 60, 'wand'], [560, 40, 640, 56, 11, 'fenster'], [640, 40, 720, 56, 60, 'wand'],
      [40, 40, 56, 366, 60, 'wand'], [40, 366, 56, 418, 60, 'wtuer43', 0, 'l', 'haustuer'], [40, 418, 56, 456, 60, 'wand'], [704, 40, 720, 456, 60, 'wand'], [40, 440, 588, 456, 60, 'wand'], [588, 440, 642, 456, 60, 'wtuer43', 0, 'u', 'hinten'], [642, 440, 720, 456, 60, 'wand'],
      [300, 56, 312, 330, 60, 'wand'], [500, 56, 512, 366, 60, 'wand'], [500, 366, 512, 418, 60, 'wtuer43', 0, 'r', 'kueche'], [500, 418, 512, 440, 60, 'wand'],
      [56, 330, 200, 342, 60, 'wand'], [252, 330, 380, 342, 60, 'wand'], [380, 330, 432, 342, 60, 'wtuer43', 0, 'o', 'stube'], [432, 330, 500, 342, 60, 'wand'],
      [66, 74, 146, 194, 18, 'bett'], [66, 206, 100, 236, 16, 'tisch'], [180, 60, 292, 86, 40, 'schrank'], [224, 250, 296, 322, 14, 'naeh43'], [330, 76, 420, 130, 18, 'sofa43'], [440, 200, 494, 316, 40, 'schrank'],
      [520, 60, 552, 170, 26, 'ausguss43', 0, 0, 'ausguss'], [640, 180, 700, 250, 34, 'ofen'], [548, 262, 620, 316, 14, 'tisch'], [660, 340, 702, 430, 40, 'schrank'], [120, 424, 190, 440, 40, 'garderobe43'],
      /* Zweiter Stock: Hintertreppe, Absatz, die Wohnung von Herrn Kalinke */
      [40, 560, 720, 576, 60, 'wand'], [40, 560, 56, 1066, 60, 'wand'], [704, 560, 720, 1066, 60, 'wand'], [40, 1050, 720, 1066, 60, 'wand'], [408, 576, 420, 704, 60, 'wand'], [408, 704, 420, 756, 60, 'wtuer43', 0, 'r', 'kalinke'], [408, 756, 420, 1050, 60, 'wand'], [420, 640, 546, 652, 60, 'wand'], [546, 576, 558, 652, 60, 'wand'], [540, 940, 552, 1050, 60, 'wand'],
      [66, 600, 176, 640, 40, 'brett43'], [66, 690, 130, 800, 18, 'bett'], [230, 610, 300, 660, 14, 'radio43'], [70, 880, 210, 940, 14, 'tisch'], [360, 610, 402, 694, 40, 'gekippt43', 0, 0, 'schrank'], [240, 930, 340, 1040, 40, 'schrank'],
      /* Der Luftschutzkeller: Bänke, Stützen, Betten, dahinter der Verschlag mit den Kohlen */
      [40, 1160, 720, 1176, 60, 'mauer'], [40, 1160, 56, 1756, 60, 'mauer'], [40, 1740, 720, 1756, 60, 'mauer'], [704, 1160, 720, 1606, 60, 'mauer'], [704, 1606, 720, 1674, 60, 'duenn43', 0, 0, 'wand'], [704, 1674, 720, 1756, 60, 'mauer'],
      [520, 1176, 532, 1250, 60, 'mauer'], [530, 1250, 580, 1262, 60, 'mauer'], [580, 1250, 636, 1262, 60, 'stahl43', 0, 0, 'stahl'], [636, 1250, 704, 1262, 60, 'mauer'],
      [540, 1500, 552, 1590, 44, 'latten43'], [540, 1500, 704, 1510, 44, 'latten43'], [540, 1652, 552, 1740, 44, 'latten43'],
      [66, 1190, 100, 1330, 12, 'bank43'], [120, 1186, 300, 1214, 12, 'bank43'], [66, 1540, 156, 1730, 30, 'stock43'], [336, 1380, 416, 1404, 14, 'kerzen43'], [230, 1330, 246, 1346, 60, 'stuetze43'], [470, 1330, 486, 1346, 60, 'stuetze43'], [230, 1560, 246, 1576, 60, 'stuetze43'], [470, 1470, 486, 1486, 60, 'stuetze43'], [400, 1700, 500, 1732, 20, 'eimer43'], [600, 1700, 700, 1736, 22, 'holz'],
      /* Der Keller nebenan */
      [40, 1860, 720, 1876, 60, 'mauer'], [40, 1860, 56, 2110, 60, 'mauer'], [40, 2190, 56, 2456, 60, 'mauer'], [40, 2440, 720, 2456, 60, 'mauer'], [704, 1860, 720, 2456, 60, 'mauer'],
      [560, 1876, 572, 1990, 60, 'mauer'], [560, 1990, 572, 2044, 60, 'wtuer43', 0, 'r', 'nord'], [560, 2044, 572, 2114, 60, 'mauer'], [572, 2068, 704, 2080, 60, 'mauer'],
      [560, 2220, 572, 2280, 60, 'mauer'], [560, 2280, 572, 2334, 60, 'stahl43', 0, 's', 'aus'], [560, 2334, 572, 2440, 60, 'mauer'], [572, 2220, 704, 2232, 60, 'mauer'],
      [560, 2114, 572, 2168, 60, 'wtuer43', 0, 'r', 'ost'], [560, 2168, 572, 2220, 60, 'mauer'],
      [70, 1890, 160, 1960, 40, 'latten43'], [390, 1886, 470, 1960, 24, 'kiste'], [80, 2320, 180, 2430, 30, 'fass43_'], [230, 2390, 320, 2434, 24, 'kiste'], [340, 2090, 356, 2106, 60, 'stuetze43'],
    ],
  },
  held: { x: 172, y: 150, a: 1.57, tracht: 'lene43', gewehr: 'laterne' },
  lampen: [],
  arbeit: [
    { id: 'schnur', x: 226, y: 306, r: 44, dauer: 1.4, takt: .5, laut: 0, knopf: 'SCHNUR EINHOLEN', b: 'faden' },
    ...tuer43_('haustuer', 74, 392), ...tuer43_('stube', 406, 356), ...tuer43_('kueche', 486, 392), ...tuer43_('hinten', 614, 424),
    { id: 'decke', x: 572, y: 112, r: 44, dauer: 2.2, takt: .6, laut: 0, knopf: 'DECKE NASS MACHEN', b: 'tropfen' },
    { id: 'f_kalinke', x: 440, y: 730, r: 38, dauer: 1.1, takt: .5, laut: 0, knopf: 'HAND AUFLEGEN', b: 'hand', wenn: 'nicht blind_' }, { id: 'stemm', x: 440, y: 730, r: 38, dauer: 4.4, takt: .8, laut: 0, knopf: 'TÜR AUFSTEMMEN', b: 'heben', wenn: 'getan f_kalinke & nicht blind_' },
    { id: 'kinder', x: 180, y: 1610, r: 46, dauer: 2.4, takt: .8, laut: 0, knopf: 'KINDER HOCH', b: 'heben', wenn: 'merk kerze0_ & nicht kerze1_' },
    ...[['west', 72, 1430], ['nord', 400, 1192], ['sued', 210, 1722], ['kohle', 688, 1640]].map(([i, x, y]) => ({ id: 'wand_' + i, x, y, r: 36, dauer: 1.3, takt: .5, laut: 0, knopf: 'HAND AUFLEGEN', b: 'hand', wenn: 'merk suche_' })),
    { id: 'hacke', x: 688, y: 1640, r: 50, dauer: 17, takt: .9, laut: 0, knopf: 'ZUSCHLAGEN', b: 'heben', wenn: 'merk hacke1_' }, { id: 'hacke_', x: 688, y: 1640, r: 50, dauer: 9, takt: .9, laut: 0, knopf: 'ZUSCHLAGEN', b: 'heben', wenn: 'merk hacke2_' },
    ...tuer43_('nord', 542, 2017), ...tuer43_('ost', 542, 2141), ...tuer43_('aus', 542, 2307),
  ],
  dinge: [],
  gruppen: {
    blind: [{ id: 'kalinke', tracht: 'kalinke43', v0: 74 }],
    keller: [{ tracht: 'frau43' }, { tracht: 'peter43', klein: 1, kind: 1, mut: 1 }, { tracht: 'mirjam43', klein: 1, kind: 1, mut: 1 }, { tracht: 'baer43', v0: 66 }, { tracht: 'baerin43', v0: 64 }, { tracht: 'olena43' }, { tracht: 'noetzel43' }],
  },
  trupps: {
    unten: [mensch43_('noetzel43', 330, 1300, 1.2, { id: 'noetzel' }), mensch43_('frau43', 120, 1510, .4, { id: 'mutter' }), mensch43_('peter43', 182, 1560, 2.8, { klein: 1, id: 'kind1' }), mensch43_('mirjam43', 186, 1660, 3, { klein: 1, id: 'kind2' }), mensch43_('baer43', 200, 1236, 1.57, { id: 'alt1' }), mensch43_('baerin43', 240, 1238, 1.7), mensch43_('olena43', 600, 1670, -2, { id: 'olena' })],
    melder: [mensch43_('melder43', 108, 2080, 1.9, { id: 'melder' })],
  },
  ablauf: [
    { id: 'los', wann: ['zeit .3'], tu: ['ziel Etwas hat das Bett verschoben. Hol die Schnur ein', 'ende 226,306 zur Schnur', 'tipp ton', 'welle 180 40 .9'] }, { id: 'l1', wann: ['seit los 4.5'], tu: ['sag held Die Schnur hängt still. Sonst zieht er dreimal.', 'schlaege an', 'zaehl an'] },
    { id: 'schnur', wann: ['getan schnur'], tu: ['merk schnurda_', 'sag held Das Ende ist schwarz. Und warm.', 'ziel Such einen Weg hinaus. Fühl die Türen, bevor du sie öffnest', 'ende 486,392 durch den Flur', 'punkt', 'tipp tuer'] },
    { id: 'ohneschnur', wann: ['nah 300 392 90', 'nicht schnurda_'], tu: ['ziel Such einen Weg hinaus. Fühl die Türen, bevor du sie öffnest', 'ende 486,392 durch den Flur', 'tipp tuer'] },
    { id: 'rauch', wann: ['zahl 2', 'oben 470'], tu: ['tipp rauch'] },
    /* Vier Türen im dritten Stock */
    { id: 'fh', wann: ['getan f_haustuer'], tu: ['fuehl 58 392 heiss', 'sag held Sie brennt mir in der Hand.'] }, { id: 'ah', wann: ['getan a_haustuer'], tu: ['tuerauf haustuer', 'brand flur', 'stich 58 392', 'sag held Das Treppenhaus ist ein Ofen.', 'zaehl +1'] },
    { id: 'fs', wann: ['getan f_stube'], tu: ['fuehl 406 340 warm', 'sag held Warm. Nicht heiß. Das kann noch werden.'] }, { id: 'as', wann: ['getan a_stube'], tu: ['tuerauf stube', 'brand stube', 'stich 406 330', 'sag held Die Vorhänge. Das Fenster ist weg.', 'zaehl +1'] },
    { id: 'fk', wann: ['getan f_kueche'], tu: ['fuehl 502 392 kuehl', 'sag held Kühl. Kühl ist gut.'] }, { id: 'ak', wann: ['getan a_kueche'], tu: ['tuerauf kueche', 'punkt', 'ziel Durch die Küche zur Hintertreppe', 'ende 614,424 zur Hintertür', 'tipp decke'] },
    { id: 'fi', wann: ['getan f_hinten'], tu: ['fuehl 614 444 kuehl', 'sag held Kühl. Und es zieht.'] }, { id: 'ai', wann: ['getan a_hinten'], tu: ['tuerauf hinten', 'merk hinten_'] },
    { id: 'nass', wann: ['getan decke'], tu: ['nass', 'nochmal decke', 'sag held Aus dem Hahn kommt noch ein Rest.'], oft: 3 },
    { id: 'runter', wann: ['merk hinten_', 'nah 614 440 30'], tu: ['setz 626 672', 'punkt', 'ziel Die Hintertreppe hinunter', 'ende 625,1010 zur Treppe', 'merk zwei_'] },
    /* Zweiter Stock: Jemand klopft auf den Fußboden, und sie fühlt es */
    { id: 'z1', wann: ['seit runter 1.6'], tu: ['sag held Der Boden klopft. Zweimal, Pause, zweimal.', 'tipp klopft'] }, { id: 'fka', wann: ['getan f_kalinke'], tu: ['fuehl 414 730 klopft', 'sag held Kalinke! Kriegsblind, zweiter Stock. Er ist es, der an der Schnur zieht. Seine Tür klemmt.'] },
    { id: 'tk', wann: ['getan stemm'], tu: ['tuerauf kalinke', 'blatt kalinke'] }, { id: 'tk2', wann: ['merk blind_'], tu: ['kommt blind 400 730', 'punkt', 'ziel Zu zweit die Treppe hinunter', 'tipp blind'] },
    { id: 'tr', wann: ['nah 560 880 90'], tu: ['sag held Die Gasleitung brennt. An der Wand entlang.', 'tipp feuer'] },
    { id: 'ab', wann: ['nah 625 1016 34'], tu: ['merk keller_', 'zaehl aus', 'schlaege aus', 'rein unten', 'setz 608 1230'] }, { id: 'ab0', wann: ['seit ab .1', 'nicht blind_'], tu: ['merk schnur_allein'] }, { id: 'ab1', wann: ['seit ab .1', 'merk blind_'], tu: ['merk schnur_blind'] },
    /* Der Keller */
    { id: 'k1', wann: ['seit ab .5'], tu: ['tuerauf stahl', 'punkt', 'ziel Zu den anderen', 'ende 380,1330 zu den Kerzen'] }, { id: 'k2', wann: ['merk keller_', 'nah 400 1340 90'], tu: ['stuerz 566 1180 700 1290 34', 'beben .6', 'ziel Die Kellertreppe ist weg. Was sagt der Luftschutzwart?', 'ende 330,1300 zu Herrn Nötzel'] },
    { id: 'k3', wann: ['seit k2 2.6', 'nah 330 1300 80'], tu: ['blatt keller'] }, { id: 'k5', wann: ['merk luft_weg_'], tu: ['luft -40'] }, { id: 'k4', wann: ['merk suche_'], tu: ['luft an', 'punkt', 'schlaege an', 'ziel Fühl die Wände ab. Irgendwo ist ein Weg', 'ende 380,1430 die Kerzen im Blick behalten', 'tipp kerzen'] },
    { id: 'wohin', wann: ['seit k4 26', 'nicht wand_da_'], tu: ['sag held Es klopft wieder. Dreimal. Wo?', 'tipp wo'] },
    { id: 'w1', wann: ['getan wand_west'], tu: ['fuehl 58 1430 heiss', 'sag held Heiß. Dahinter brennt Nummer sieben.'] }, { id: 'w2', wann: ['getan wand_nord'], tu: ['fuehl 400 1178 nichts', 'sag held Nichts. Erde.'] }, { id: 'w3', wann: ['getan wand_sued'], tu: ['fuehl 210 1738 nass', 'sag held Sie zittert, aber immer gleich. Wasser. Dahinter läuft ein Rohr aus.'] },
    { id: 'w4', wann: ['getan wand_kohle'], tu: ['fuehl 702 1640 klopft', 'merk wand_da_', 'sag held Dreimal. Pause. Dreimal. Da ist jemand!'] }, { id: 'w5', wann: ['seit w4 2.2'], tu: ['blatt wand'] },
    { id: 'wa', wann: ['merk schnur_hand'], tu: ['gehzu noetzel 664 1604', 'merk hacke2_', 'ziel Schlag die dünne Stelle ein', 'ende 688,1640 zur Wand', 'punkt'] }, { id: 'wb', wann: ['merk schnur_olena'], tu: ['gehzu olena 664 1672', 'merk hacke2_', 'ziel Schlag die dünne Stelle ein', 'ende 688,1640 zur Wand', 'punkt'] }, { id: 'wc', wann: ['merk schnur_selbst'], tu: ['merk hacke1_', 'ziel Schlag die dünne Stelle ein', 'ende 688,1640 zur Wand', 'punkt'] },
    { id: 'ha', wann: ['seit wa 2.4'], tu: ['sag noetzel Da ist wirklich einer! Geben Sie her. Noch mal, zusammen!'] }, { id: 'hb', wann: ['seit wb 2.4'], tu: ['sag olena Ich schlagen. Du fühlen.'] },
    { id: 'd1', wann: ['getan hacke'], tu: ['merk durch_'] }, { id: 'd2', wann: ['getan hacke_'], tu: ['merk durch_'] },
    { id: 'durch', wann: ['merk durch_'], tu: ['tuerauf wand schutt', 'welle 700 1640 1', 'luft +40', 'vergiss hacke1_', 'vergiss hacke2_', 'sag held Luft!', 'fort unten', 'kommt keller 560 1620', 'ziel Durch das Loch', 'ende 712,1640 hinüber'] },
    { id: 'kz0', wann: ['luft .66'], tu: ['merk kerze0_', 'sag mutter Die unterste ist aus. Die Kinder!', 'tipp kinder'] }, { id: 'kh', wann: ['getan kinder'], tu: ['merk schnur_kinder', 'sag kind1 Hier oben riecht es nach Kuchen.'] }, { id: 'kz1', wann: ['luft .33'], tu: ['merk kerze1_', 'sag noetzel Die zweite. Ruhig atmen. Alle ruhig atmen.'] },
    { id: 'kz2', wann: ['luft .03'], tu: ['aus keller'] },
    { id: 'hinueber', wann: ['merk durch_', 'nah 712 1640 17'], tu: ['setz 84 2150', 'luft aus', 'rein melder', 'punkt', 'merk neben_', 'ziel Durch den Nachbarkeller ins Freie', 'ende 542,2307 zur Treppe'] },
    /* Der Keller nebenan */
    { id: 'n1', wann: ['seit hinueber 1'], tu: ['sag melder Hinten links die Tür zur Treppe! Die Stahltür! Nicht die hölzerne, da ist alles eingestürzt!'] }, { id: 'n2', wann: ['seit hinueber 6'], tu: ['tipp pfuetze'] },
    { id: 'fn', wann: ['getan f_nord'], tu: ['fuehl 558 2017 heiss', 'sag held Heiß.'] }, { id: 'an', wann: ['getan a_nord'], tu: ['tuerauf nord', 'brand nord', 'stich 558 2017', 'sag held Kohlen. Der ganze Vorrat brennt.'] },
    { id: 'fo', wann: ['getan f_ost'], tu: ['fuehl 558 2141 kuehl', 'sag held Kühl. Aber es zieht nicht.'] }, { id: 'ao', wann: ['getan a_ost'], tu: ['tuerauf ost', 'sag held Steine bis unter die Decke. Zurück.', 'beben .3'] },
    { id: 'fa', wann: ['getan f_aus'], tu: ['fuehl 558 2307 zug', 'sag held Eisen, kalt. Und unter der Tür zieht es an den Füßen.'] }, { id: 'aa', wann: ['getan a_aus'], tu: ['tuerauf aus', 'ende 640,2410 hinauf'] },
    { id: 'frei', wann: ['nah 640 2404 40', 'merk neben_'], tu: ['merk schnur_raus', 'aus raus'] },
    /* Zu spät */
    { id: 'spaet', wann: ['zahl 7', 'nicht keller_'], tu: ['sag held Es geht nicht mehr. Dann setze ich mich hin und warte.'] }, { id: 'spaet2', wann: ['seit spaet 3', 'nicht keller_'], tu: ['aus oben'] },
  ],
  tipps: {
    ton: ['Dein Handy ist in Ordnung: Lene hört nichts, also hörst du auch nichts. Was der Boden weitergibt, siehst du als Ringe.', 'Der Ton ist in Ordnung: Lene hört nichts, also hörst du auch nichts. Was der Boden weitergibt, siehst du als Ringe.'],
    tuer: ['An jeder Tür: erst HAND AUFLEGEN, dann entscheiden. Heiß heißt Feuer dahinter.', 'An jeder Tür: erst Hand auflegen (E), dann entscheiden. Heiß heißt Feuer dahinter.'],
    rauch: ['Rauch steigt. HINLEGEN und kriechen, unten ist noch Luft.', 'Rauch steigt. Hinlegen (Leertaste) und kriechen, unten ist noch Luft.'],
    decke: ['Am Ausguss kannst du eine DECKE NASS MACHEN. Sie hält die Hitze eine Weile ab. Die Zeit läuft aber mit.', 'Am Ausguss kannst du eine Decke nass machen (E). Sie hält die Hitze eine Weile ab. Die Zeit läuft aber mit.'],
    klopft: ['Wo das Klopfen herkommt, siehst du erst aus der Nähe. Bis dahin spürst du nur, dass es klopft.', 'Wo das Klopfen herkommt, siehst du erst aus der Nähe. Bis dahin spürst du nur, dass es klopft.'],
    blind: ['Herr Kalinke hört die Bomben kommen. Drückt er deine Hand, dann HINLEGEN.', 'Herr Kalinke hört die Bomben kommen. Drückt er deine Hand, dann hinlegen (Leertaste).'],
    feuer: ['Rechts brennt es. Halte dich links, und kriech, wo der Rauch steht.', 'Rechts brennt es. Halte dich links, und kriech, wo der Rauch steht.'],
    kerzen: ['Drei Kerzen, drei Höhen. Geht die unterste aus, müssen die Kinder hoch. Geht die mittlere aus, müssen alle hinaus.', 'Drei Kerzen, drei Höhen. Geht die unterste aus, müssen die Kinder hoch. Geht die mittlere aus, müssen alle hinaus.'],
    wo: ['Vier Wände. Leg an jeder die Hand auf. Auch dort, wo die anderen nicht sitzen.', 'Vier Wände. Leg an jeder die Hand auf (E). Auch dort, wo die anderen nicht sitzen.'],
    kinder: ['Geh zu den Betten: KINDER HOCH. Oben ist die Luft besser.', 'Geh zu den Betten: Kinder hoch (E). Oben ist die Luft besser.'],
    pfuetze: ['Eine Leitung ist gebrochen. Wer durch das Wasser geht, ist nass, und wer nass ist, kommt an der Glut vorbei.', 'Eine Leitung ist gebrochen. Wer durch das Wasser geht, ist nass, und wer nass ist, kommt an der Glut vorbei.'],
  },
  ausgaenge: ['raus', 'oben', 'keller'], ende: { y: 392, t: 'hinaus' },
  tafel: { oben: ['Sie setzt sich hin', 'Lene geht zurück ins Schlafzimmer, zieht den Mantel an und wartet. Jemand wird kommen.'], keller: ['Die letzte Kerze', 'Im Dunkeln legt sie noch einmal die Hand an die Wand. Es klopft. Jetzt von der anderen Seite.'] },
  zahlen: S => ({ leute: gaeste(S).length }),
  rufen: { horch: [], alarm: [], verloren: [], bombe: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { umgeworfen: ['held: Den habe ich nicht kommen sehen.', 'held: Auf. Wieder auf.'], brennt: ['held: Zu nah!'], erstickt: ['held: Runter. Auf den Boden.'], druckt: ['kalinke: (drückt deine Hand)', 'kalinke: (drückt deine Hand)', 'kalinke: (drückt deine Hand)'] },
  szenen: {
    kalinke: `
@ treppe nacht rauch | kalinke43 ml +stock | lene mr nah
> Die Tür springt auf. Herr Kalinke steht dahinter, im Mantel, den Stock in der Hand. Ein Schrank ist umgefallen, er hat ihn mit den Händen gefunden. An seinem Ärmel sitzt die gelbe Binde mit den drei Punkten. An Lenes Mantel ist die gleiche angenäht.
kalinke43: Fräulein Wieland? Ich habe gezogen! Dreimal, wie immer! Und dann hatte ich nur noch die Schnur in der Hand.
> Er dreht das Gesicht zu ihr, damit sie den Mund sehen kann. Das macht er seit neun Jahren so.
?? Er kennt die Treppe und hört, wo etwas fällt. Aber er sieht kein Feuer. Was tust du?
? Ihm die Hand geben. {blind_} -> hand
? Ihm sagen, dass du Hilfe holst. {blind_nein_} -> allein
:hand
kalinke43: Sie sehen, ich höre. Wenn ich drücke, dann runter mit dem Kopf. Zusammen sind wir eine ganze Person.
-> ende
:allein
kalinke43: Natürlich. Gehen Sie. Vier Stufen, Absatz, dann neunmal zwei. Ich komme hinterher, sobald ich meine Brille habe.
> Das ist ein alter Witz von ihm. Sie haben beide immer darüber gelacht.`,
    keller: `
@ keller nacht +lampe | noetzel43 ml zeigt streng | mutterk43 l sitzt | lene r nah
> Hinter dir ist die Treppe nicht mehr da. Sieben Gesichter, und alle bewegen den Mund. Du musst dir einen aussuchen. Herr Nötzel trägt den Helm, also ihn.
noetzel43: Ruhe bewahren! Die Feuerwehr weiß, dass wir hier sitzen. Vorschrift ist: sitzen bleiben, wenig sprechen, warten.
lene: Wie lange?
noetzel43: Bis die unterste Kerze ausgeht. Dann die Kinder nach oben. Geht die mittlere aus, müssen wir hier raus.
lene: Und wo raus?
> Er sieht zur Treppe. Dann sieht er weg, und das versteht sie auch ohne Worte. Es gibt einen Durchbruch zum Nachbarhaus, dünn zugemauert, das ist Pflicht. Aber der Plan hing oben im Flur, und jemand hat Kohlen davor geschüttet.
?? Alle warten auf die Feuerwehr. Was tust du?
? Aufstehen und die Wände abfühlen. {suche_} -> los
? Dich zu den anderen setzen und warten. {suche_, luft_weg_} -> warten
:los
> Einer lacht, das sieht sie an den Schultern. Eine Taube, die an die Wand klopft. Sie klopft nicht. Sie legt die Hand auf.
-> ende
:warten
> Lene setzt sich. Der Boden unter der Bank zittert, und nach einer Weile merkt sie, dass er nicht irgendwie zittert. Dreimal, Pause, dreimal. Die anderen hören nur das Feuer. Sie steht wieder auf.`,
    wand: `
@ keller nacht +schutt | olena43 l sitzt +eimer | lene m nah | noetzel43 r verschraenkt streng
> Hinter dem Lattenzaun, bei den Kohlen, sitzt noch jemand. Ein Mädchen mit einem blauen Flicken auf der Jacke, OST steht darauf. Sie heißt Olena, sie putzt bei Nötzels. In den Schutzraum darf sie nicht, das ist verboten, also sitzt sie einen Meter davor.
lene: Hier klopft jemand! Von drüben!
noetzel43: Unsinn. Das würde ich hören.
> Neben den Kohlen lehnt eine Spitzhacke.
?? Hinter dieser Wand ist jemand, und nur du weißt es. Wie bringst du sie zum Schlagen?
? Herrn Nötzels Hand nehmen und an die Wand legen. {schnur_hand} -> hand
? Olena die Hacke geben. {schnur_olena} -> olena
? Die Hacke nehmen und selbst zuschlagen. {schnur_selbst} -> selbst
:hand
> Er will sie wegziehen. Sie hält fest. Dreimal, Pause, dreimal. Man kann sehen, wie es bei ihm ankommt, erst in der Hand, dann im Gesicht.
-> ende
:olena
> Das Mädchen legt selbst die Hand an die Wand, nickt und nimmt die Hacke, als hätte sie die ganze Zeit darauf gewartet.
noetzel43: Die darf hier gar nicht sein!
> Keiner antwortet ihm. Die mittlere Kerze ist schon klein.
-> ende
:selbst
> Sie spuckt in die Hände, wie es der Vater in der Werkstatt gemacht hat. Beim ersten Schlag hört hinter ihr das Reden auf. Das sieht sie an den Schatten.`,
  },
};

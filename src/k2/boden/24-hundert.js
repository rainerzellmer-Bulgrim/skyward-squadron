/* ===== Einsatz „Bis hundert“, Berlin-Lichtenberg, 12. März 1919 =====
   Belegt: Vom 3. bis 8. März 1919 wurde in Berlin gestreikt, bis zum 12. März kämpften Regierungstruppen und Freikorps um die Barrikaden an der Frankfurter Allee und in Lichtenberg, mit Artillerie, Minenwerfern, Maschinengewehren und Flugzeugen.
   Am 9. März befahl Reichswehrminister Noske, jeden zu erschießen, der mit der Waffe in der Hand kämpfend angetroffen wurde. Freikorps erschossen danach auch Leute, in deren Wohnung nur eine Waffe lag. Etwa 1.200 Menschen starben, 75 auf der Seite der Regierung.
   Erfunden: das Haus, der Hauptmann, der zählt, Erwin, Frau Pohl und ihr Kind, der Schütze gegenüber und dieser Weg über die Dächer.
   Drei Teile der Karte: Straße und Höfe (unten), die Wohnung im dritten Stock (Mitte), die Dächer (oben). Hannes hat keine Waffe. Er hat, was von hundert übrig ist. */
const liegt_ = (id, tracht, x, y, a) => ({ id, waffe: 'knueppel', fried: 1, fix: 1, liegt: 1, tracht, x, y, a, lage: 'liegt' });
EINSAETZE.hundert = {
  id: 'hundert', name: 'Bis hundert', ort: 'Berlin-Lichtenberg', wann: 'März 1919, gegen sechs Uhr abends', mond: [.44, .26, 300], ohne: 2, tarn: 1, scharf: .55, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Steine' }, flucht: 'Gesehen! Um die nächste Ecke',
  gruppenwort: ['Bei dir:'],
  zonen: [[0, 1900, 720, 2760], [80, 1010, 640, 1660], [0, 0, 720, 920]],
  zaehl: { wer: 'hauptmann', bis: 100, takt: 1.4, ab: 230 },
  karte: {
    w: 720, h: 2760, saat: 312, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2400, 720, 2630], [90, 2250, 180, 2400]], kohle: [[600, 2200, 26, 11], [60, 1960, 24, 9]],
    dielen: [[84, 1014, 636, 1636]], stufen: [[500, 1262, 600, 1326]],
    schacht: [[0, 0, 720, 920]], dach: [[400, 640, 700, 900], [60, 620, 360, 900], [40, 330, 330, 560], [400, 300, 690, 580], [40, 30, 690, 270]],
    steg: [[354, 690, 406, 712], [96, 554, 118, 626], [540, 574, 562, 646], [324, 400, 406, 420], [240, 264, 262, 336], [600, 264, 622, 306]],
    kasten: [
      /* Straße: links Nachbarhaus mit Einfahrt, in der Mitte das Haus, rechts die Straßensperre */
      [0, 2630, 720, 2760, 60, 'haus'], [0, 2250, 90, 2400, 60, 'haus'], [180, 2250, 640, 2400, 60, 'haus'], [380, 2388, 420, 2400, 60, 'eingang'], [650, 2404, 714, 2626, 26, 'sperre'], [460, 2560, 484, 2590, 16, 'mg08'], [120, 2596, 176, 2626, 24, 'lkw'],
      /* Zwei Höfe */
      [0, 1900, 720, 1930, 60, 'haus'], [0, 1930, 20, 2250, 60, 'haus'], [690, 1930, 720, 2400, 60, 'haus'], [326, 1930, 336, 2060, 30, 'mauer'], [326, 2112, 336, 2250, 30, 'mauer'], [190, 2130, 244, 2160, 24, 'kiste'], [60, 2090, 120, 2118, 20, 'karren'], [220, 1970, 290, 2010, 26, 'holz'], [370, 2150, 420, 2180, 24, 'kiste'], [440, 1960, 520, 2010, 30, 'schuppen'], [560, 2080, 620, 2110, 20, 'karren'], [470, 2230, 506, 2250, 4, 'klappe'],
      /* Dritter Stock: hinten Flur und Kammer, vorn drei Zimmer mit Fenstern zur Straße */
      [84, 1014, 636, 1030, 60, 'wand'], [84, 1014, 100, 1636, 60, 'wand'], [620, 1014, 636, 1636, 60, 'wand'], [84, 1620, 150, 1636, 60, 'wand'], [210, 1620, 300, 1636, 60, 'wand'], [360, 1620, 470, 1636, 60, 'wand'], [530, 1620, 636, 1636, 60, 'wand'], [150, 1620, 210, 1636, 11, 'fenster'], [300, 1620, 360, 1636, 11, 'fenster'], [470, 1620, 530, 1636, 11, 'fenster'],
      [100, 1330, 120, 1342, 60, 'wand'], [166, 1330, 560, 1342, 60, 'wand'], [606, 1330, 620, 1342, 60, 'wand'], [400, 1342, 412, 1476, 60, 'wand'], [400, 1530, 412, 1620, 60, 'wand'], [250, 1342, 262, 1396, 60, 'wand'], [250, 1450, 262, 1620, 60, 'wand'], [468, 1030, 480, 1330, 60, 'wand'],
      [430, 1350, 468, 1400, 34, 'ofen'], [566, 1500, 612, 1550, 14, 'tisch'], [276, 1350, 380, 1384, 40, 'schrank'], [272, 1560, 290, 1614, 18, 'bett'], [106, 1470, 140, 1560, 18, 'bett'], [440, 1200, 466, 1320, 40, 'schrank'], [110, 1050, 200, 1094, 18, 'bett'], [330, 1200, 380, 1240, 14, 'tisch'], [494, 1040, 610, 1064, 40, 'schrank'],
      /* Dächer */
      [470, 700, 500, 770, 44, 'schlot'], [590, 740, 640, 762, 44, 'schlot'], [250, 660, 275, 730, 44, 'schlot'], [130, 780, 200, 802, 44, 'schlot'], [150, 660, 176, 700, 44, 'schlot'], [196, 440, 262, 462, 44, 'schlot'], [80, 370, 104, 430, 44, 'schlot'], [480, 480, 550, 502, 44, 'schlot'], [630, 370, 654, 440, 44, 'schlot'], [440, 330, 464, 380, 44, 'schlot'], [150, 160, 220, 182, 44, 'schlot'], [330, 90, 354, 160, 44, 'schlot'], [470, 170, 540, 192, 44, 'schlot'], [590, 80, 614, 140, 44, 'schlot'], [410, 60, 460, 100, 8, 'oberlicht'], [300, 820, 340, 860, 8, 'oberlicht'],
    ],
  },
  held: { x: 52, y: 2470, a: 0, tracht: 'held19' },
  lampen: [[600, 2606, 46, .4, 220, 1], [150, 1210, 26, .55, 240, 1], [560, 1200, 30, .35, 200], [380, 2070, 34, .3, 180]],
  schuss: [
    { x0: 446, y0: 1345, x1: 554, y1: 1616, von: [500, 1750], z: 24, zz: 19 }, { x0: 276, y0: 1388, x1: 384, y1: 1616, von: [330, 1750], z: 24, zz: 19 }, { x0: 126, y0: 1345, x1: 234, y1: 1616, von: [180, 1750], z: 24, zz: 19 },
    { x0: 404, y0: 390, x1: 626, y1: 476, von: [716, 300], z: 60, zz: 17, n: 1, ruhe: 1.6, vor: .9, art: 'gewehr', wenn: 'merk hundert_oben' },
  ],
  flieger: { takt: [13, 19], wenn: 'merk hundert_oben' },
  gruppen: {
    tuer: [{ id: 'willi', tracht: 'willi19j', laut: 0 }, { id: 'erwin', tracht: 'erwin0', klein: 1 }], dach: [{ id: 'willi', tracht: 'willi19' }, { id: 'erwin', tracht: 'erwin', klein: 1 }],
    mutter: [{ id: 'pohl', tracht: 'frau19' }, { id: 'kind', tracht: 'kind', klein: 1, laut: 9, ruft: ['Mama?', 'Wann sind wir da?'] }],
  },
  trupps: {
    front: [{ id: 'hauptmann', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .15, tracht: 'hauptmann', x: 330, y: 2540, a: -1.2 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .2, tracht: 'freikorps', x: 474, y: 2610, a: -1.57 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 440, y: 2578, a: -1.4 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 260, y: 2590, a: -1 }, { waffe: 'enfield', fried: 1, fix: 1, schwenk: .4, tracht: 'freikorps', x: 560, y: 2520, a: -2 }],
    menge: [['frau19', 24, 2520], ['alter', 48, 2540], ['zivil19', 22, 2566], ['frau19', 60, 2574]].map(([tracht, x, y], i) => ({ waffe: 'knueppel', fried: 1, fix: 1, deckt: 1, schwenk: .3, tracht, x, y, a: -.1 + i * .05 })),
    einfahrt: [{ waffe: 'enfield', tracht: 'freikorps', x: 136, y: 2330, a: 1.57, rund: 1, pfad: [[130, 2330, 3], [130, 2342, 3]] }],
    hof: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 280, y: 2080, a: 3.14, rund: 1, pfad: [[150, 2060, 2.4], [150, 1960, 3.4], [290, 2086, 2.6]] }],
    hinterhof: [{ waffe: 'enfield', tracht: 'freikorps', x: 650, y: 2040, a: 3, rund: 1, pfad: [[650, 2210, 2.6], [650, 1960, 4], [560, 1990, 2]] }],
    leute: [{ id: 'willi0', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht: 'willi19', x: 250, y: 1130, a: 1.2 }, { id: 'erwin0', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .4, tracht: 'erwin', x: 300, y: 1160, a: 1.7, klein: 1 }],
    mutter: [liegt_('pohl0', 'frau19', 390, 1436, 2.6), liegt_('kind0', 'kind', 388, 1460, 2.2)], alter: [liegt_('alter0', 'alter', 586, 1440, 1.4)],
    jaeger: [{ waffe: 'enfield', tracht: 'freikorps', schiesst: 1, x: 640, y: 870, a: -2.4, pfad: [[430, 700, .4], [330, 700, .4], [110, 640, .4], [110, 540, .4], [250, 346, .4], [250, 250, .4], [120, 100, 9]] }, { waffe: 'enfield', tracht: 'freikorps', schiesst: 1, x: 600, y: 872, a: -1.8, pfad: [[552, 660, .6], [552, 566, .6], [610, 320, .6], [610, 250, .6], [240, 120, 9]] }],
  },
  arbeit: [{ id: 'klappe', x: 488, y: 2222, r: 34, dauer: 3.4, takt: .8, laut: 100, knopf: 'HEBEN', b: 'heben' }],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Zu Willi, dritter Stock', 'ende 400,2420 vor der Haustür', 'rein front', 'rein menge', 'rein einfahrt', 'rein hof', 'rein hinterhof', 'tipp gehen'] },
    { id: 'zaehlt', wann: ['seit los 2.4'], tu: ['zaehl an', 'sag hauptmann Ich zähle bis hundert. Dann räumen wir das Haus!'] },
    { id: 'wege', wann: ['seit los 6'], tu: ['sag held Vorn steht ein Maschinengewehr. Links geht es in den Hof, und jedes Haus hier hat hinten einen Kohlenkeller.', 'tipp wege'] },
    { id: 'haupt', wann: ['nah 330 2540 92', 'nicht hundert_tor', 'nicht hundert_oben', 'nicht hundert_raus'], tu: ['blatt haupt'], oft: 14 }, { id: 'haupt2', wann: ['nah 400 2424 30', 'nicht hundert_tor', 'nicht hundert_raus'], tu: ['blatt haupt'], oft: 14 },
    { id: 'tor', wann: ['merk hundert_tor'], tu: ['zaehl +18', 'frieden einfahrt', 'ziel Hinein, die Tür steht offen'] },
    { id: 'hof', wann: ['oben 2240'], tu: ['punkt', 'ziel Zur Kellerklappe hinter dem Haus', 'ende 488,2222 an der Klappe'] },
    { id: 'durchtor', wann: ['merk hundert_tor', 'nah 400 2416 26'], tu: ['merk hundert_rein'] }, { id: 'keller', wann: ['getan klappe'], tu: ['merk hundert_rein', 'merk hundert_keller'] },
    { id: 'rein', wann: ['merk hundert_rein'], tu: ['setz 580 1290', 'mond .95', 'rein leute', 'rein mutter', 'rein alter', 'punkt', 'ziel Zu Willi, durch die drei Zimmer', 'ende 270,1150 in der Kammer', 'tipp kriechen'] },
    { id: 'alter', wann: ['seit rein 3'], tu: ['sag alter0 Runter mit dem Kopf! Die schießen auf alles, was sich am Fenster zeigt.'] },
    { id: 'pohl', wann: ['nah 390 1440 76', 'nicht hundert_tuer'], tu: ['sag pohl0 Ich trau mich nicht am Fenster vorbei. Nicht mit dem Kind.'] },
    { id: 'hoert', wann: ['nah 140 1300 60'], tu: ['sag erwin0 Willi! Da kommt einer!'] },
    { id: 'willi', wann: ['nah 270 1150 86'], tu: ['blatt willi'] },
    /* Durch die Tür: alles noch einmal zurück, mit vier Leuten */
    { id: 'tuer', wann: ['merk hundert_tuer'], tu: ['fort leute', 'kommt tuer 250 1140', 'tracht held zivil19h', 'punkt', 'ziel Zurück zur Treppe, alle hinter dir', 'ende 560,1290 auf der Treppe', 'tipp gefolge'] },
    { id: 'mutter', wann: ['merk hundert_tuer', 'nah 384 1440 92'], tu: ['fort mutter', 'kommt mutter 390 1440', 'sag pohl Wenn Sie kriechen, dann krieche ich auch.', 'merk hundert_mutter'] },
    { id: 'treppe', wann: ['merk hundert_tuer', 'nah 570 1290 40', 'gefolge 1', 'gefolgenah 570 1290 110'], tu: ['blatt treppe'] },
    { id: 'raus', wann: ['merk hundert_treppe'], tu: ['merk hundert_raus', 'frieden alle', 'setz 400 2424', 'mond .36', 'ziel Langsam. An ihnen vorbei bis zur Ecke', 'ende 52,2480 bis zur Ecke', 'sag willi Nicht rennen. Bloß nicht rennen.'] },
    { id: 'pruefung', wann: ['merk hundert_raus', 'nah 320 2480 90'], tu: ['blatt pruefung'] },
    { id: 'ecke', wann: ['merk hundert_geprueft', 'nah 52 2480 52'], tu: ['aus tuer'] },
    /* Über die Dächer */
    { id: 'dach', wann: ['merk hundert_dach'], tu: ['fort leute', 'kommt dach 250 1140', 'ziel Zur Leiter hinter dem Bett', 'ende 270,1060 an der Leiter', 'sag willi Am Ofenrohr geht eine Leiter hoch. Dritte Sprosse fehlt.'] },
    { id: 'leiter', wann: ['merk hundert_dach', 'nah 270 1060 28'], tu: ['merk hundert_oben', 'setz 640 850', 'mond .85', 'punkt', 'ziel Über die Dächer zum Kohlenhof', 'ende 70,70 am Kohlenhof', 'tipp dach'] },
    { id: 'schuetze', wann: ['merk hundert_oben', 'nah 520 520 90'], tu: ['sag willi Vom Kirchturm schießt einer. Der hat schon gestern auf Laken geschossen.'] },
    { id: 'halb', wann: ['merk hundert_oben', 'oben 300'], tu: ['punkt', 'sag erwin Dahinten! Da ist der Kohlenhof!'] },
    { id: 'sturm', wann: ['merk hundert_oben', 'zahl 100'], tu: ['rein jaeger', 'sag willi Hundert. Jetzt sind sie im Haus.'] },
    { id: 'einerfort', wann: ['fort erwin'], tu: ['merk erwin_gefasst', 'sag willi Sie haben den Jungen!'] }, { id: 'williweg', wann: ['fort willi'], tu: ['aus spaet'] },
    { id: 'sprung', wann: ['merk hundert_oben', 'nah 70 70 34', 'gefolgenah 70 70 120'], tu: ['aus dach'] },
    { id: 'wund', wann: ['war gastwund'], tu: ['merk hundert_wund'] },
    { id: 'spaet', wann: ['zahl 100', 'nicht hundert_oben', 'nicht hundert_raus'], tu: ['aus spaet'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Rechter Daumen: einen Stein werfen. Wer ihn hört, sieht nach.', 'W A S D: gehen. Maustaste halten: zielen, loslassen wirft einen Stein. Wer ihn hört, sieht nach.'],
    wege: ['Du kannst mit dem Hauptmann reden, aber er zählt dabei weiter. Oder du gehst links durch die Einfahrt und die Höfe.', 'Du kannst mit dem Hauptmann reden, aber er zählt dabei weiter. Oder du gehst links durch die Einfahrt und die Höfe.'],
    kriechen: ['Vor den Fenstern HINLEGEN und kriechen. Wer liegt, liegt unter der Fensterbank.', 'Vor den Fenstern mit der Leertaste hinlegen und kriechen. Wer liegt, liegt unter der Fensterbank.'],
    gefolge: ['Sie gehen in deiner Spur und legen sich hin, wenn du dich hinlegst. Mit WARTET bleiben sie, wo sie sind.', 'Sie gehen in deiner Spur und legen sich hin, wenn du dich hinlegst. Mit Q bleiben sie, wo sie sind.'],
    dach: ['Wenn die Maschine kommt: hinter einen Schornstein. Über die Lücken führen Bretter.', 'Wenn die Maschine kommt: hinter einen Schornstein. Über die Lücken führen Bretter.'], flieger: ['Eine Maschine! Schornstein zwischen dich und sie, oder flach hinlegen und hoffen.', 'Eine Maschine! Schornstein zwischen dich und sie, oder flach hinlegen und hoffen.'],
    kohle: ['Kohlen. Zum Werfen besser als Steine, zum Heizen sowieso.', 'Kohlen. Zum Werfen besser als Steine, zum Heizen sowieso.'],
  },
  ausgaenge: ['tuer', 'dach', 'spaet', 'gefasst', 'getroffen'],
  tafel: { gefasst: ['Festgehalten', '„Hinter die Absperrung!“ Und er zählt weiter.'], getroffen: ['Getroffen', 'Du sitzt an einer Wand und hörst ihn zählen.'], spaet: ['Hundert', 'Sie räumen das Haus.'] },
  ende: { y: 2420, t: 'vor der Haustür' },
  bericht(S, w, aus) { if (aus === 'tuer') { w.erwin_geholt = 1; delete w.erwin_gefasst; } if (aus === 'dach' && !w.erwin_gefasst) w.erwin_geholt = 1; if (!['tuer', 'dach'].includes(aus)) { delete w.erwin_gefasst; delete w.erwin_binde; delete w.hundert_mutter; } if (aus === 'dach') delete w.hundert_mutter; },
  rufen: { horch: ['Wer da?', 'Ist da einer?', 'Was war das?'], alarm: ['Halt! Stehen bleiben!', 'Zivilist! Zurück!', 'Da läuft einer!'], verloren: ['Wo ist er hin?', 'Weg ist er.'] },
  rufe: { alarm: ['held: Weg hier!', 'held: Um die Ecke!'], entkommen: ['held: Er zählt immer noch.'], wund: ['held: Es ist nur der Arm. Es ist nur der Arm.', 'held: Nicht stehen bleiben.'], gastwund: ['willi: Den Jungen hat es gestreift!', 'willi: Weiter. Weiter!'] },
  szenen: {
    haupt: `
@ strasse rauch | hauptmann l nah helm | freikorps 78 weit helm | du r nah leder
{wenn !hundert_nein & !hundert_tor}> Der Hauptmann zählt in einem Ton, in dem man Pferde zählt. Er sieht deine Fliegerjacke an und spricht zwischen zwei Zahlen.
{wenn hundert_nein}> Der Hauptmann sieht dich kommen, zum zweiten Mal. Er zählt weiter, während er dich ansieht.
hauptmann: Zivilisten hinter die Absperrung.
?? Er redet mit dir, aber er zählt dabei weiter. Was sagst du ihm?
? „Wieland, Flieger. Da oben sitzt ein Freund von mir.“ {hundert_tor, hundert_freund} -> freund
? „Meine Mutter wohnt im dritten Stock.“ {hundert_tor, hundert_luege} -> mutter
? Nichts. Einen anderen Weg suchen. {hundert_nein} -> nein
:freund
hauptmann: Da oben haben wir keine Freunde. Sie haben bis hundert, wie alle anderen auch.
> Er tritt zur Seite. Beim Reden ist er achtzehn Zahlen weitergekommen.
-> ende
:mutter
hauptmann: Dann holen Sie Ihre Mutter. Und sagen Sie ihr, sie soll die Hände oben lassen.
> Er tritt zur Seite. Beim Reden ist er achtzehn Zahlen weitergekommen.
-> ende
:nein
> Du hebst die Hände und gehst drei Schritte zurück. Er sieht dir nicht nach. Er hat eine Zahl zu sagen.`,
    willi: `
@ stube`,
    treppe: `
@ treppe abend | erwin ml nah barhaupt angst | willi l weit leder | du r nah
> Auf dem letzten Absatz bleibt Erwin stehen. Er macht die Faust auf. Darin liegt seine rote Armbinde, ganz klein zusammengefaltet.
erwin: Die hat meine Schwester genäht.
willi (zorn): Bist du verrückt? Wenn sie die finden, stellen sie dich an die Wand.
?? Draußen zählt es weiter. Was machst du mit der Binde?
? In den Briefschlitz einer fremden Tür stecken. {hundert_treppe} -> schlitz
? Sie ihm unter die Mütze schieben. {hundert_treppe, erwin_binde} -> muetze
:schlitz
> Sie fällt auf der anderen Seite auf die Dielen, so leise, dass es keiner von euch hört. Erwin sieht den Schlitz an. An der Tür steht „Hollmann“. Er sagt den Namen zweimal, damit er ihn behält.
-> ende
:muetze
> Du schiebst sie ihm unter die Mütze und ziehst sie ihm in die Stirn. Willi sagt nichts mehr. Er ist weiß wie die Wand.`,
    pruefung: `
@ strasse rauch | hauptmann l nah helm | freikorps 26 weit helm | willi 58 halb leder angst | erwin 68 halb angst | du r nah
{wenn hundert_luege & hundert_mutter}hauptmann: Das ist Ihre Mutter? Sie ist jünger als Sie.
{wenn hundert_luege & !hundert_mutter}hauptmann: Ihre Mutter hat sich verändert.
{wenn !hundert_luege & hundert_tor}hauptmann: Das ist also der Freund. Und der Kleine?
{wenn !hundert_tor}hauptmann: Wo kommen Sie denn her? Sie habe ich nicht hineingehen sehen.
?? Er sieht Willi an, dann die Fliegerjacke an Willi, dann Erwin. Für einen Augenblick zählt er nicht. Was sagst du?
? „Das ist mein Mechaniker, und das ist sein Bruder.“ {hundert_geprueft} -> ja
? Nichts. Du gehst weiter. {hundert_geprueft} -> geht
:ja
> Er nimmt Willis Hand, dreht sie um und riecht daran, nach Pulver. Sie riecht nach Maschinenöl. Das tut sie seit elf Jahren.
-> kopf
:geht
> „Halt“, sagt er. Er nimmt Willis Hand, dreht sie um und riecht daran, nach Pulver. Sie riecht nach Maschinenöl. Das tut sie seit elf Jahren.
:kopf
> Dann klopft er Erwin die Taschen ab. Zuletzt legt er ihm die Hand auf die Mütze.
{wenn erwin_binde}> Er lässt sie dort liegen. Er muss es fühlen, unter dem Stoff, etwas Gefaltetes. Er sieht dich an. Dann klopft er zweimal, wie man einem Jungen auf den Kopf klopft.
{wenn !erwin_binde}> Er klopft zweimal, wie man einem Jungen auf den Kopf klopft.
{wenn hundert_mutter}> Frau Pohl sieht er gar nicht an. Das Kind winkt dem Maschinengewehr.
hauptmann: Zur Ecke. Nicht umdrehen.`,
  },
};
EINSAETZE.hundert.szenen.willi = `
@ stube abend | willi l nah schieber | erwin ml halb angst | du r nah leder
> Willi sitzt in der Kammer auf dem Boden, den Rücken am Schrank. Er hat eine rote Binde am Arm und kein Gewehr mehr. Daneben hockt ein Junge mit der gleichen Binde. Er ist fünfzehn.
willi (muede): Hannes. Du kommst immer, wenn aufgeräumt werden muss.
willi: Ohne Erwin gehe ich nicht. Der hat hier nur Wasser getragen.
> Hinter dem Bett führt eine Leiter zur Dachluke. Unten vor der Haustür steht das Maschinengewehr. Vorn in der Stube liegt noch Frau Pohl mit ihrem Kind auf dem Boden und kommt nicht am Fenster vorbei.
?? Es gibt zwei Wege aus diesem Haus. Welchen nehmt ihr?
? Durch die Haustür. Willi bekommt deine Fliegerjacke. {hundert_tuer} -> tuer
? Über die Dächer, dorthin, wo keiner zählt. {hundert_dach} -> dach
:tuer
> Du hängst ihm die Jacke um und reißt ihm die Binde vom Arm. Auf Fliegerjacken wird noch nicht geschossen.
willi: Und wenn sie mich fragen, was ich geflogen habe?
held: Dann sagst du: Meistens runter.
> Alles, was hier noch lebt, kann diesen Weg mitgehen. Auch Frau Pohl, wenn ihr sie an den Fenstern vorbeibringt.
-> ende
:dach
willi: Dach ist gut. Vom Dach aus sieht das alles kleiner aus.
> Frau Pohl kann den Weg nicht mitgehen, nicht mit einem Kind auf dem Arm. Willi ruft ihr durch die Wand zu, sie soll unten bleiben und die Tür offen lassen. Wer eine offene Tür hat, der hat nichts zu verbergen. Hoffentlich.`;

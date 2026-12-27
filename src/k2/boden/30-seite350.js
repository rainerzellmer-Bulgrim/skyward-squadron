/* ===== Einsatz „Seite 350“, Madrid, November 1936 =====
   Belegt: In der Universitätsstadt wurde vom 15. bis 23. November 1936 um einzelne Stockwerke gekämpft. Die Philosophische Fakultät war Stab der XI. Internationalen Brigade, im Clínico nebenan saßen Francos Leute, Marokkaner und Legionäre.
   Britische Freiwillige bauten Barrikaden aus den Büchern der Bibliothek; einer nannte die Bände über indische Metaphysik und deutsche Philosophie kugelsicher. Über der Stadt flogen seit dem 4. November I-15, genannt Chatos.
   Erfunden: Hannes, Cathcart, Marcel, der Leihschein, die Stoffbahnen auf diesem Dach, Hamido auf der Treppe. Dass die Kugeln immer bis Seite 350 kamen, ist eine Anekdote.
   Drei Teile der Karte, von oben nach unten: Lesesaal mit dem Gelände davor, Treppenhaus, Dach. Regeln für Bücher und Kameraden in 06-buecher.js. */
const maure = (x, y, pfad, o = {}) => ({ waffe: 'mauser', tracht: 'regular36', x, y, a: 1.57, mut: .95, pfad, ...o });
const KIEFERN36 = [[70, 120, 0], [210, 90, 1], [330, 230, 2], [500, 90, 0], [640, 240, 1], [700, 110, 2], [90, 300, 1]];
EINSAETZE.seite350 = {
  id: 'seite350', name: 'Seite 350', ort: 'Madrid, Philosophische Fakultät', wann: '21. November 1936, vormittags', mond: [.72, .82, 300], tag: 1, sonne: 1, flucht: 1, schwer: 'verwundet',
  fuer: L => L.hat('erwin_geholt') ? { erwin_: 1 } : L.wenn('willi.da & willi.weg = rot') ? { willi_: 1 } : {},
  zonen: [[0, 0, 760, 960], [140, 1000, 620, 1410], [0, 1440, 760, 2310]],
  karte: {
    w: 760, h: 2310, saat: 336, wellen: [[190, 5], [64, 2], [21, .6]],
    trichter: [[120, 376, 34, 13], [232, 306, 30, 12], [342, 396, 32, 13], [430, 300, 34, 13], [528, 384, 32, 13], [646, 330, 30, 12], [180, 196, 30, 11], [384, 190, 32, 12], [566, 186, 30, 11], [300, 110, 28, 10], [456, 104, 30, 11], [690, 200, 28, 10]],
    tannen: KIEFERN36, dielen: [[36, 484, 724, 936]], fliesen: [[156, 1130, 604, 1396, '#9d937d', '#857b67'], [310, 1016, 450, 1130, '#9d937d', '#857b67'], [450, 1100, 604, 1130, '#9d937d', '#857b67']], stufen: [[156, 1016, 296, 1130], [464, 1016, 604, 1100]], dach: [[14, 1454, 746, 2296]],
    kasten: [
      ...KIEFERN36.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'tanne']),
      [20, 468, 112, 484, 60, 'wand'], [188, 468, 262, 484, 60, 'wand'], [338, 468, 422, 484, 60, 'wand'], [498, 468, 572, 484, 60, 'wand'], [648, 468, 740, 484, 60, 'wand'], [20, 484, 36, 952, 60, 'wand'], [724, 484, 740, 952, 60, 'wand'], [36, 936, 350, 952, 60, 'wand'], [420, 936, 724, 952, 60, 'wand'], [350, 940, 420, 952, 60, 'gtuer'],
      [36, 560, 54, 704, 44, 'bregal'], [706, 560, 724, 704, 44, 'bregal'], [250, 752, 512, 780, 44, 'bregal'], [570, 884, 706, 906, 44, 'bregal'], [60, 884, 236, 906, 44, 'bregal'], [340, 596, 420, 624, 14, 'ltisch'], [120, 800, 214, 824, 14, 'ltisch'], [596, 786, 680, 812, 14, 'ltisch'], [180, 640, 204, 664, 60, 'saeule36'], [556, 640, 580, 664, 60, 'saeule36'],
      /* Treppenhaus: links geht es hinunter, rechts aufs Dach, in der Mitte die Sperre aus Tischen */
      [140, 1000, 620, 1016, 60, 'wand'], [140, 1016, 156, 1410, 60, 'wand'], [604, 1016, 620, 1410, 60, 'wand'], [156, 1396, 340, 1410, 60, 'wand'], [410, 1396, 604, 1410, 60, 'wand'], [340, 1400, 410, 1410, 60, 'gtuer'], [296, 1016, 310, 1130, 30, 'gelaender'], [450, 1016, 464, 1100, 30, 'gelaender'], [214, 1240, 300, 1258, 14, 'ltisch'], [326, 1230, 420, 1248, 14, 'ltisch'], [470, 1250, 540, 1268, 14, 'ltisch'], [332, 1330, 432, 1346, 14, 'ltisch'], [372, 1130, 396, 1154, 60, 'saeule36'],
      /* Dach: Brüstung, Schornsteine, Oberlichter, ein Aufbau für den Fahrstuhl */
      [14, 1454, 746, 1466, 9, 'brust'], [14, 1466, 26, 2296, 9, 'brust'], [734, 1466, 746, 2296, 9, 'brust'], [26, 2284, 734, 2296, 9, 'brust'], [340, 2210, 420, 2270, 40, 'aufbau'],
      [120, 2070, 210, 2104, 34, 'schlot'], [330, 2030, 430, 2062, 34, 'schlot'], [556, 2080, 646, 2112, 34, 'schlot'], [214, 1890, 306, 1922, 34, 'aufbau'], [470, 1880, 566, 1914, 34, 'aufbau'], [70, 1760, 160, 1790, 34, 'schlot'], [336, 1726, 430, 1756, 34, 'schlot'], [604, 1738, 694, 1768, 34, 'schlot'], [214, 1590, 296, 1620, 34, 'schlot'], [466, 1584, 556, 1614, 34, 'schlot'], [40, 1900, 130, 1990, 12, 'oberlicht'], [620, 1900, 710, 1990, 12, 'oberlicht'],
    ],
  },
  buecher: {
    hoch: [6, 11, 16, 20], waende: [[112, 468, 188, 484], [262, 468, 338, 484], [422, 468, 498, 484], [572, 468, 648, 484]],
    regale: [
      { x: 66, y: 632, r: 46, n: 7, seiten: 150, titel: ['Gedichte', 'Sonette', 'Liebeslieder', 'Oden'] }, { x: 694, y: 632, r: 46, n: 7, seiten: 330, titel: ['Romane', 'Don Quijote', 'Reisen', 'Novellen'] },
      { x: 318, y: 740, r: 44, n: 5, seiten: 620, titel: ['Hegel', 'Kant', 'Fichte', 'Schelling', 'Schopenhauer'] }, { x: 448, y: 740, r: 44, n: 5, seiten: 580, titel: ['Indische Metaphysik', 'Upanischaden', 'Veda'] },
      { x: 638, y: 866, r: 46, n: 4, seiten: 1150, schwer: 1, titel: ['Enzyklopädie, A bis C', 'Enzyklopädie, D bis G', 'Enzyklopädie, H bis M'] }, { x: 380, y: 644, r: 40, n: 5, seiten: 80, titel: ['Zeitungen von gestern'] },
    ],
  },
  kameraden: [{ id: 'cath', x: 150, y: 508, tracht: 'cath36' }, { id: 'marcel', x: 300, y: 508, tracht: 'marcel36' }, { id: 'freund', x: 610, y: 508, tracht: 'erwin36' }],
  tuecher: [{ id: 't1', x: 170, y: 1664, l: 120, a: 2.5 }, { id: 't2', x: 382, y: 1530, l: 120, a: 1.571 }, { id: 't3', x: 590, y: 1664, l: 120, a: .64 }],
  held: { x: 385, y: 896, a: -1.57, tracht: 'hannes36', liegt: 0, lage: 'steht', verband: 3, druck: 0 },
  arbeit: ['t1', 't2', 't3'].map((id, i) => ({ id, x: [170, 382, 590][i], y: [1664, 1530, 1664][i], r: 40, dauer: 2.4, takt: .6, laut: 0, knopf: 'AUSLEGEN', b: 'heben', flach: 1, wenn: 'merk dach_' })).concat({ id: 'verw', x: 506, y: 1150, r: 44, dauer: .4, takt: .4, laut: 0, knopf: 'HINKNIEN', b: 'verband', wenn: 'merk frei_' }),
  dinge: [{ art: 'gewehr', x: 540, y: 560, w: 'mauser', n: 30, t: 'gewehr' }, { art: 'magazin', x: 250, y: 560, n: 15, t: 'Ein Gurt mit Ladestreifen, fünfzehn Schuss. Marcel hat ihn dir hingelegt.' }, { art: 'verband', x: 100, y: 720, n: 1, t: 'Ein Verbandpäckchen aus einem Kasten an der Wand' }, { art: 'magazin', x: 230, y: 1300, n: 15, t: 'Noch fünfzehn Schuss, aus einem Brotbeutel' }, { art: 'verband', x: 560, y: 1330, n: 2, t: 'Zwei Verbandpäckchen in einer Schublade, unter Karteikarten' }],
  schuss: [
    ...[[112, 188], [262, 338], [422, 498], [572, 648]].map(([x0, x1], i) => ({ x0: x0 + 8, y0: 500, x1: x1 - 8, y1: 520, von: [330, 30], bis: [430, 40], z: 26, zz: 11, n: 5, ruhe: 11 + i * 2.3, takt: .1, streu: .03, immer: 1, wenn: 'merk mg_' })),
    { x0: 26, y0: 1470, x1: 734, y1: 2210, von: [640, 1450], z: 46, zz: 17, art: 'gewehr', n: 1, vor: 1, ruhe: 2.2, streu: .035, wenn: 'merk dach_' },
  ],
  flieger: { takt: [1, 2], wenn: 'merk kette_', schiesst: 'nicht tuch_da', typ: 'i15', zahl: 3 },
  zaehl: { kopf: 'Die Flugzeuge', wer: 'freund', bis: 6, takt: 20, worte: [['kommen um zehn'], ['kommen um zehn'], ['sind zu hören', 'cath', 'Hören Sie? Ihre Freunde sind pünktlich.'], ['sind zu sehen', 'cath', 'Drei Stück. Über dem Park.'], ['drehen ein', 'cath', 'Sie drehen ein! Ist alles ausgelegt?'], ['sind da']] },
  trupps: {
    w1: [maure(150, 60, [[170, 180, .4], [180, 260, .4]]), maure(400, 44, [[384, 170, .4], [400, 280, .3]], { tracht: 'regular36b' }), maure(560, 60, [[560, 170, .3], [540, 280, .4]]), maure(650, 50, [[650, 200, .4], [640, 290, .3]], { tracht: 'tercio36' })],
    w2: [maure(110, 60, [[110, 260, .3]]), maure(260, 50, [[236, 280, .3]], { granaten: 1, tracht: 'regular36b' }), maure(400, 40, [[430, 260, .3]], { tracht: 'tercio36', granaten: 1 }), maure(520, 60, [[540, 240, .3]]), maure(690, 60, [[660, 280, .3]], { tracht: 'regular36b' })],
    treppe: [maure(220, 1050, null, { mut: .8, bisy: 1052 }), maure(264, 1090, null, { mut: .8, bisy: 1052, tracht: 'regular36b' }), maure(430, 1040, null, { mut: .75, bisy: 1052, tracht: 'tercio36' })],
    junge: [{ id: 'hamido', waffe: 'keule', tracht: 'hamido36', fried: 1, liegt: 1, x: 506, y: 1140, a: 2.6 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['ziel Bücher in die Fenster stapeln', 'ende 484 bis zu den Fenstern', 'tipp gehen', 'sag cath Sie sind der Flieger? Gut. Nehmen Sie etwas Schweres.'] },
    { id: 'wer1', wann: ['seit start 5', 'merk erwin_'], tu: ['sag freund Hollmann! Nee, Wieland. Ich zähl für Sie, wie früher.'] },
    { id: 'wer2', wann: ['seit start 5', 'merk willi_'], tu: ['sag freund Hannes! Komm vom Fenster weg, du bist hier nicht im Himmel.'] },
    { id: 'wer3', wann: ['seit start 5', 'nicht erwin_', 'nicht willi_'], tu: ['sag freund Schorsch, aus Altona. Fenster drei ist frei, da zieht es.'] },
    { id: 'nimmt', wann: ['war nimmt'], tu: ['blatt schein'] },
    { id: 'nachschein', wann: ['seit nimmt .5'], tu: ['tipp stapeln', 'ziel Bücher in die Fenster stapeln, bis sie kommen'] },
    { id: 'erste', wann: ['war stapelt', 'seiten 500'], tu: ['merk dick_', 'sag cath Sehr schön. Das versteht auch eine Kugel nicht.', 'tipp seiten'] }, { id: 'erste2', wann: ['war stapelt', 'nicht dick_'], tu: ['merk dick_', 'sag marcel La poésie, non. Da kommt alles durch.', 'tipp seiten'] },
    { id: 'gewehr', wann: ['seit start 20', 'nicht gew_'], tu: ['sag freund Da liegt ein Gewehr, neben der Säule. Dem es gehört hat, der braucht es nicht mehr.', 'merk gew_'] },
    { id: 'mg', wann: ['seit nachschein 36'], tu: ['merk mg_', 'sag cath Jetzt räuspert sich das Clínico. Unten bleiben!', 'tipp mg'] },
    { id: 'an1', wann: ['seit nachschein 46'], tu: ['punkt', 'rein w1', 'ziel Halte den Lesesaal', 'sag freund Da kommen sie. Von Loch zu Loch.', 'tipp schiessen'] },
    { id: 'aus1', wann: ['fertig w1'], tu: ['merk pause_'] }, { id: 'aus1b', wann: ['seit an1 70'], tu: ['flieh w1', 'merk pause_'] },
    { id: 'pause', wann: ['merk pause_'], tu: ['punkt', 'vergiss mg_', 'ziel Flick die Fenster, sie kommen wieder', 'sag marcel Fenster zwei, da fehlt ein Band. Vite!'] },
    { id: 'pause2', wann: ['seit pause 6', 'merk erwin_'], tu: ['sag freund Einundneunzig, zweiundneunzig … Ich hab mal gelernt, wie lang hundert ist.'] },
    { id: 'pause3', wann: ['seit pause 6', 'nicht erwin_'], tu: ['sag freund Wer das hier mal abstauben muss, der tut mir leid.'] },
    { id: 'an2', wann: ['seit pause 24'], tu: ['punkt', 'merk mg_', 'rein w2', 'ziel Halte den Lesesaal', 'sag cath Zweiter Akt. Diesmal mit Handgranaten.'] },
    { id: 'aus2', wann: ['fertig w2'], tu: ['merk haus_'] }, { id: 'aus2b', wann: ['seit an2 75'], tu: ['flieh w2', 'merk haus_'] },
    { id: 'haus', wann: ['merk haus_'], tu: ['punkt', 'vergiss mg_', 'ziel Durch die Tür ins Treppenhaus', 'ende 385,930 bis zur Tür', 'sag freund Ruhig! Hört ihr das? Die sind im Haus. Auf der Treppe!', 'tipp tuer'] },
    { id: 'tuer', wann: ['merk haus_', 'nah 385 916 44'], tu: ['setz 376 1372', 'rein treppe', 'kam freund 300 1376 gleich', 'ziel Mach das Treppenhaus frei', 'ende 526,1040 bis zur Dachtreppe', 'sag freund Eine Etage gehört uns, eine denen. Die Treppe gehört keinem.', 'punkt'] },
    { id: 'frei', wann: ['fertig treppe'], tu: ['merk frei_'] }, { id: 'weg2', wann: ['seit tuer 40'], tu: ['flieh treppe'] }, { id: 'frei2', wann: ['seit tuer 55'], tu: ['merk frei_', 'fort treppe'] },
    { id: 'liegt', wann: ['merk frei_'], tu: ['punkt', 'rein junge', 'ziel Die rechte Treppe hinauf aufs Dach', 'sag freund Da liegt noch einer. Neben der Treppe. Der lebt.', 'zaehl an'] },
    { id: 'agua', wann: ['seit liegt 4'], tu: ['sag hamido Agua. Paisa … agua.'] },
    { id: 'knien', wann: ['getan verw'], tu: ['blatt hamido'] },
    { id: 'schulter', wann: ['merk madrid_getragen', 'seit knien .3'], tu: ['zaehl +1', 'fort junge', 'sag freund Den Umweg hättest du dir sparen können. Schnell jetzt!'] },
    { id: 'hoch', wann: ['merk frei_', 'nah 526 1064 34'], tu: ['merk dach_', 'setz 380 2186', 'hinlegen niemand', 'kam cath 330 2240 gleich -1.57', 'kam freund 300 1376', 'ziel Drei Stoffbahnen auslegen, zusammen ein Pfeil', 'ende 1530 bis zum letzten Tuch', 'tipp dach', 'punkt', 'sag cath Der Mann mit dem Zielfernrohr sitzt da oben rechts. Er frühstückt nie.'] },
    { id: 'tuch', wann: ['getan t1'], tu: ['merk tuch_'] }, { id: 'tuchb', wann: ['getan t2'], tu: ['merk tuch_'] }, { id: 'tuchc', wann: ['getan t3'], tu: ['merk tuch_'] },
    { id: 'eins', wann: ['merk tuch_'], tu: ['sag cath Von oben sieht das hoffentlich nicht aus wie Wäsche.'] },
    { id: 'alle', wann: ['getan t1', 'getan t2', 'getan t3'], tu: ['merk tuch_da', 'ziel Liegen bleiben, sie kommen', 'sag cath Alle drei! Und jetzt Kopf runter.', 'zaehl aus'] },
    { id: 'kommt1', wann: ['seit alle 4'], tu: ['merk kette_'] }, { id: 'gut', wann: ['seit kommt1 5'], tu: ['sag cath Sie haben es gesehen! Sie nehmen sich das Clínico vor!'] }, { id: 'ausgut', wann: ['seit kommt1 11'], tu: ['aus dach'] },
    { id: 'zuspaet', wann: ['zahl 5', 'nicht tuch_da'], tu: ['merk kette_', 'ziel In Deckung! Sie halten uns für die anderen', 'sag cath Sie sehen den Pfeil nicht! Deckung!', 'merk spaet_'] },
    { id: 'ausspaet', wann: ['seit zuspaet 17'], tu: ['aus spaet'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Am Regal steht unten ein Knopf: Bücher. Schwere Bände halten mehr auf, aber sie machen dich langsam.', 'W A S D: gehen. Am Regal: E nimmt Bücher. Schwere Bände halten mehr auf, aber sie machen dich langsam.'],
    stapeln: ['Trag sie an ein Fenster und stapel sie dort. Drei Lagen passen hinein.', 'Trag sie an ein Fenster, dort stapelt E. Drei Lagen passen hinein.'],
    seiten: ['Unter jedem Fenster steht, wie viele Seiten darin liegen. Unter 200 kommt jede Kugel durch, über 500 keine.', 'Unter jedem Fenster steht, wie viele Seiten darin liegen. Unter 200 kommt jede Kugel durch, über 500 keine.'],
    mg: ['Das MG drüben schießt auf die Fenster. Steh nicht davor. Hinter den Büchern bist du kniend sicher.', 'Das MG drüben schießt auf die Fenster. Steh nicht davor. Hinter den Büchern bist du kniend sicher.'],
    gewehr: ['Ein Mauser-Gewehr, fünf Schuss im Kasten. Es trifft weiter als die Pistole, aber es braucht Zeit zwischen zwei Schüssen.', 'Ein Mauser-Gewehr, fünf Schuss im Kasten. Es trifft weiter als die Pistole, aber es braucht Zeit zwischen zwei Schüssen.'],
    schiessen: ['Rechter Daumen: zielen, Loslassen schießt. Er richtet sich nur so weit auf, wie er muss.', 'Maustaste halten: zielen. Loslassen schießt. Er richtet sich nur so weit auf, wie er muss.'],
    tuer: ['Die Tür ist unten in der Mitte. Wer liegt, blutet: Verbinde ihn vorher, wenn du etwas dabeihast.', 'Die Tür ist unten in der Mitte. Wer liegt, blutet: Verbinde ihn vorher (V), wenn du etwas dabeihast.'],
    dach: ['Kriech, dann sieht er dich nicht. Hinter einem Schornstein kannst du aufstehen. Auslegen geht im Liegen.', 'Kriech (Leertaste), dann sieht er dich nicht. Hinter einem Schornstein kannst du aufstehen. Auslegen (E) geht im Liegen.'],
  },
  ausgaenge: ['dach', 'spaet', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Sie tragen dich auf einem Bibliothekswagen hinaus.'] }, ende: { y: 484, t: 'bis zu den Fenstern' },
zahlen: S => ({ seite: S.seite || 350 }), bericht(S, w, aus) { if (aus === 'verwundet') for (const k of ['madrid_wasser', 'madrid_vorbei', 'madrid_getragen']) delete w[k]; },
  rufen: { horch: ['¿Qué ha sido eso?'], alarm: ['¡Allí, en la ventana!', '¡Fuego!', '¡Adelante!'], bombe: ['¡Granada!'], verloren: ['¿Dónde está?'], laden: ['¡Cargando!'], vor: ['¡Cúbreme!', '¡Voy!'], unten: ['¡Al suelo!'], haende: ['¡No tires, paisa!', '¡No tires!'], weg: ['¡Atrás, atrás!'] },
  rufe: { steckt: ['cath: Steckt! Lesen Sie mir die Seite vor.', 'marcel: Encore une. Der Deutsche hält gut.', 'cath: Kant ist kugelsicher. Bei Fichte bin ich nicht überzeugt.'], durch: ['marcel: Das war durch! Mehr Papier!', 'cath: Zu dünn. Wie die meisten Romane.'], buchweg: ['cath: Der Band ist ausgelesen.', 'freund: Da ist wieder ein Loch!'], kamwund: ['marcel: Merde. Nur der Arm.', 'freund: Geht schon. Geht schon!'], kamaus: ['cath: Es hat ihn erwischt! Haben Sie Verbandzeug?', 'cath: Noch einer liegt!'], wund: ['freund: Du blutest! Verbinden, Mensch!', 'cath: Runter vom Fenster!'], verband: ['cath: Danke. Das ist sehr unphilosophisch von Ihnen.'], gefallen: ['marcel: Einer weniger.'] },
  szenen: {
    schein: `
@ bibliothek | cath36 l nah +brief | du r leder barhaupt
> Der junge Engländer legt sein Gewehr weg und holt einen Block aus der Tasche. Darauf steht: Universidad Central, Biblioteca, Leihschein.
cath36: Cathcart, Cambridge. Verzeihen Sie mein Deutsch, ich habe es aus Hegel. Ich kann über den Weltgeist sprechen, aber ich kann kein Bier bestellen.
cath36: Wir sind keine Diebe. Wer hier Bücher entnimmt, unterschreibt. Titel, Datum, Zweck.
> Auf den Scheinen vor deinem steht unter Zweck immer dasselbe Wort: Fenster.
?? Der Bleistift hängt an einer Schnur. Welchen Namen schreibst du auf den Leihschein?
? Den richtigen: Wieland, Hannes, Berlin-Treptow. {leihschein_echt} -> echt
? Immanuel Kant, Königsberg. {leihschein_kant} -> kant
? Gar keinen. Hier ist jeder Name gefährlich. {leihschein_leer} -> leer
:echt
cath36: Berlin. Das ist mutig. Oder unvorsichtig, ich verwechsle die beiden Wörter immer.
> Er reißt den Schein ab und steckt ihn in das oberste Buch, zwischen den Deckel und die erste Seite.
-> ende
:kant
> Er liest es, und dann freut er sich so sehr, dass er sich hinsetzen muss.
cath36: Herr Kant. Ihre Frist beträgt vier Wochen. Ich fürchte, Sie werden sie versäumen.
-> ende
:leer
cath36: Dann unterschreibe ich für Sie. Ein Deutscher, unbekannt, zurückgegeben: vielleicht.`,
    hamido: `
@ treppe | hamido36 l nah liegt verband angst | du r leder barhaupt
> Er ist vielleicht sechzehn. Die rote Mütze liegt neben ihm auf der Stufe. Sein Bein hat jemand mit einem Gewehrriemen abgebunden, vermutlich er selbst.
hamido36: Agua. Agua, paisa.
{wenn hamido_raus | hamido_zurueck}> Du kennst solche Gesichter. Vierzig davon hast du einmal über das Meer geflogen.
> An deinem Gürtel hängt die Feldflasche. In den Boden ist dein Name gekratzt, damit sie auf dem Platz keiner vertauscht. Es ist die letzte, in der noch etwas ist: Die Leitung im Haus ist seit Tagen tot.
?? Die Flugzeuge sind in ein paar Minuten hier, und auf dem Dach liegt noch kein Tuch. Der Junge sieht auf deine Flasche. Was tust du?
? Ihm die Flasche geben und weitergehen. {madrid_wasser} -> gibt
? Ihn hinunter zum Verbandplatz tragen. Das kostet Zeit. {madrid_wasser, madrid_getragen} -> traegt
? Weitergehen. Er hat gerade noch auf euch geschossen. {madrid_vorbei} -> vorbei
:gibt
> Er trinkt nicht sofort. Er hält sie erst mit beiden Händen fest, als wäre sie das, worum es geht.
-> ende
:traegt
> Er wiegt fast nichts. Auf dem Treppenabsatz macht einer mit Rotkreuzbinde große Augen. „Der gehört doch zu denen“, sagt er. „Im Moment gehört er hierher“, sagst du.
-> ende
:vorbei
> Er sagt es noch einmal, leiser. Dann sagt er nichts mehr und sieht nur zu, wie du die Treppe hinaufgehst.`,
  },
};

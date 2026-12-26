/* ===== Einsatz „Licht aus“, Berlin-Wedding, Kösliner Straße, 2. Mai 1929 =====
   Belegt: Der Polizeipräsident Zörgiebel (SPD) hatte alle Umzüge zum 1. Mai verboten, die KPD rief trotzdem dazu auf. Drei Tage lang riegelte die Polizei die Kösliner Straße im Wedding und Teile von Neukölln ab, mit Panzerwagen und Maschinengewehren. Es gab Barrikaden aus Baumaterial, Haussuchungen und das „Verkehrs- und Lichtverbot“: Fenster zu, kein Licht zur Straße. Auf Fenster wurde geschossen.
   Etwa 33 Zivilisten starben, viele davon in ihrer Wohnung oder vor der Haustür. Die Polizei verschoss rund 11.000 Patronen, keiner ihrer Leute wurde nachweislich von Demonstranten erschossen, kein Polizist kam vor Gericht.
   Erfunden: die Ärztin Rosa Hirsch, Erna Lemke und ihre Mutter, der alte Mann am Fenster, der Wachtmeister, der Baugraben an dieser Stelle und Hannes' Weg.
   Hannes hat keine Waffe, sondern eine Ärztin bei sich. Zwei Teile der Karte: Höfe und Straße, die Küche im zweiten Stock. */
EINSAETZE.lichtaus = {
  id: 'lichtaus', name: 'Licht aus', ort: 'Berlin-Wedding, Kösliner Straße', wann: '2. Mai 1929, kurz vor Mitternacht', mond: [.2, .2, 300], ohne: 2, tarn: 1, scharf: .7, fang: 'gefasst', schwer: 'getroffen', wurf: { n: 'Steine' }, flucht: 'Gesehen! In den Schatten',
  gruppenwort: ['Bei dir:'],
  zonen: [[0, 876, 720, 2320], [100, 100, 620, 660]],
  karte: {
    w: 720, h: 2320, saat: 529, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 1180, 720, 1480], [320, 1480, 390, 1660], [440, 1130, 500, 1180], [60, 1130, 120, 1180]], kohle: [[640, 1720, 24, 10], [70, 1760, 22, 9]],
    dielen: [[110, 110, 610, 640]], graben: [{ p: [[250, 1476], [300, 1400], [400, 1290], [470, 1186]], b: 62, t: 27, wall: 8 }], draht: [],
    kasten: [
      /* Südlicher Block: zwei Höfe, eine Durchfahrt zur Straße */
      [0, 2270, 720, 2320, 60, 'haus'], [0, 1660, 24, 2150, 60, 'haus'], [696, 1660, 720, 2270, 60, 'haus'], [0, 1480, 320, 1660, 60, 'haus'], [390, 1480, 720, 1660, 60, 'haus'], [350, 1660, 362, 1860, 30, 'mauer'], [350, 1930, 362, 2270, 30, 'mauer'],
      [24, 1960, 210, 1990, 30, 'schuppen'], [150, 2090, 200, 2130, 24, 'kiste'], [236, 2110, 296, 2150, 20, 'karren'], [250, 1790, 310, 1830, 26, 'holz'], [130, 1840, 180, 1872, 24, 'kiste'], [440, 2010, 500, 2050, 26, 'holz'], [560, 1880, 640, 1920, 30, 'schuppen'], [430, 1760, 480, 1792, 24, 'kiste'], [600, 2110, 660, 2140, 20, 'karren'],
      /* Straße: Panzerwagen, Reste der Barrikade, Kanalrohre */
      [628, 1290, 716, 1356, 40, 'panzerwagen'], [130, 1330, 210, 1390, 22, 'sperre'], [500, 1400, 560, 1452, 22, 'rohre'], [330, 1210, 384, 1250, 22, 'rohre'],
      /* Nördlicher Block: Haustür rechts, zweite Haustür links, dahinter ein Hof */
      [0, 1100, 60, 1180, 60, 'haus'], [120, 1100, 440, 1180, 60, 'haus'], [500, 1100, 720, 1180, 60, 'haus'], [0, 880, 130, 916, 60, 'haus'], [190, 880, 720, 916, 60, 'haus'], [130, 876, 190, 884, 60, 'haus'], [0, 916, 20, 1100, 60, 'haus'], [700, 916, 720, 1100, 60, 'haus'], [280, 960, 330, 996, 24, 'kiste'], [560, 1010, 620, 1046, 26, 'holz'], [380, 1040, 420, 1076, 20, 'karren'], [622, 902, 662, 916, 60, 'eingang'], [130, 902, 190, 916, 11, 'fenster'],
      /* Küche im zweiten Stock */
      [100, 100, 620, 116, 60, 'wand'], [100, 100, 116, 660, 60, 'wand'], [604, 100, 620, 660, 60, 'wand'], [100, 640, 200, 660, 60, 'wand'], [270, 640, 440, 660, 60, 'wand'], [510, 640, 620, 660, 60, 'wand'], [200, 640, 270, 660, 11, 'fenster'], [440, 640, 510, 660, 11, 'fenster'],
      [330, 330, 420, 384, 14, 'tisch'], [120, 120, 170, 170, 34, 'ofen'], [230, 118, 340, 146, 40, 'schrank'], [560, 200, 602, 320, 18, 'bett'],
    ],
  },
  held: { x: 60, y: 2210, a: -.3, tracht: 'zivil19' },
  lampen: [[330, 1200, 46, .5, 230, 1], [160, 925, 26, .6, 240], [560, 1322, 34, .62, 330], [350, 300, 34, 0, 330], [560, 160, 26, .16, 240]],
  schuss: [
    { x0: 30, y0: 1192, x1: 622, y1: 1472, von: [640, 1322], z: 26, zz: 17, n: 10, ruhe: .7, vor: .5, streu: .045, wenn: 'nicht licht_frei_' },
    { x0: 134, y0: 906, x1: 186, y1: 920, von: [250, 1070], z: 22, zz: 24, n: 3, ruhe: 30, art: 'gewehr', immer: 1, wenn: 'merk licht_peng_' },
    { x0: 340, y0: 380, x1: 410, y1: 440, von: [236, 760], z: 24, zz: 17, n: 7, ruhe: .3, immer: 1, wenn: 'merk licht_leck0_' }, { x0: 340, y0: 380, x1: 410, y1: 440, von: [474, 760], z: 24, zz: 17, n: 7, ruhe: .3, immer: 1, wenn: 'merk licht_leck1_' },
  ],
  gruppen: { arzt: [{ id: 'rosa', tracht: 'aerztin', laut: 26, weit: 70, ruft: ['Moment. Die Tasche.', 'Ich bin hinter Ihnen.'] }], bahre: [{ id: 'mutter', tracht: 'frau19' }] },
  trupps: {
    hof1: [{ waffe: 'laterne', licht: 1, tracht: 'schupo', x: 240, y: 1900, a: 3, rund: 1, pfad: [[80, 1890, 5], [240, 1890, 2], [230, 2050, 3], [230, 1880, 1]] }],
    hof2: [{ waffe: 'enfield', tracht: 'schupo', x: 660, y: 1990, a: -1.6, rund: 1, pfad: [[660, 1700, 3], [660, 2200, 3.4], [540, 2220, 2.4]] }],
    wagen: [{ waffe: 'enfield', fix: 1, bleibt: 1, schwenk: .5, tracht: 'schupo', x: 690, y: 1390, a: 3 }, { id: 'wacht', waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht: 'schupo', x: 648, y: 1250, a: 2.8 }],
    hof3: [{ id: 'streife', waffe: 'laterne', licht: 1, tracht: 'schupo', x: 280, y: 1070, a: -2.6, rund: 1, pfad: [[240, 1066, 6], [440, 960, 2.4], [650, 1070, 6], [440, 960, 2]] }],
    alter: [{ id: 'paul', waffe: 'knueppel', fried: 1, fix: 1, tracht: 'alter', x: 160, y: 894, a: 1.57 }],
    kueche: [liegt_('erna', 'frau19', 376, 356, 0), { id: 'lemke', waffe: 'knueppel', fried: 1, fix: 1, tracht: 'frau19', x: 440, y: 330, a: 2.9 }],
  },
  arbeit: [
    { id: 'klopf', x: 160, y: 944, r: 32, dauer: 2, takt: .7, laut: 90, knopf: 'KLOPFEN', b: 'heben' },
    { id: 'decke0', x: 236, y: 610, r: 36, dauer: 3, takt: 1, laut: 0, knopf: 'DECKE VOR', b: 'heben', wenn: 'merk licht_tisch' }, { id: 'decke1', x: 474, y: 610, r: 36, dauer: 3, takt: 1, laut: 0, knopf: 'DECKE VOR', b: 'heben', wenn: 'merk licht_tisch' },
    { id: 'lampe', x: 376, y: 412, r: 34, dauer: 15, takt: 3, laut: 0, knopf: 'LAMPE HALTEN', b: 'heben', wenn: 'merk licht_tisch' },
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Mit der Ärztin durch die Höfe zur Kösliner Straße', 'ende 355,1600 an der Durchfahrt', 'rein hof1', 'rein hof2', 'rein wagen', 'rein hof3', 'rein alter', 'kommt arzt 40 2224', 'tipp gehen'] },
    { id: 'l1', wann: ['seit los 1.5'], tu: ['sag rosa Zweiter Stock, drüben, Hinterhaus. Das Mädchen verliert seit einer Stunde Blut.'] }, { id: 'l2', wann: ['seit los 8'], tu: ['sag rosa Ich habe es mit der weißen Binde versucht. Sie haben gesagt, heute gibt es hier keine Ärzte.'] },
    { id: 'mauer', wann: ['oben 1930'], tu: ['punkt'] }, { id: 'tor', wann: ['nah 355 1600 60'], tu: ['punkt', 'ziel Über die Straße, zur offenen Haustür', 'ende 470,1150 zur Haustür', 'sag held Ein Panzerwagen. Der Scheinwerfer steht still, das Gewehr nicht.', 'tipp strasse'] },
    { id: 'graben', wann: ['nah 290 1420 60'], tu: ['sag rosa Ein Rohrgraben. Seit März. Ich habe mich jeden Tag über den geärgert.'] },
    { id: 'drueben', wann: ['nah 470 1140 40', 'gefolgenah 470 1140 130'], tu: ['punkt', 'ziel Über den Hof zur Treppe', 'ende 642,930 zur Treppe', 'sag rosa Hinten rechts ist die Treppe.'] },
    { id: 'fenster', wann: ['seit drueben 3'], tu: ['sag streife Fenster zu! Licht aus! Zum letzten Mal!'] }, { id: 'fenster2', wann: ['seit drueben 7', 'nicht licht_klopf'], tu: ['sag rosa Das ist der alte Paul. Der hört nichts. Der hat noch nie etwas gehört.', 'tipp klopfen'] },
    { id: 'klopft', wann: ['getan klopf', 'nicht licht_schuss'], tu: ['merk licht_klopf', 'lampe 1 aus', 'sag paul Wie? … Ach so. Ach so. Danke, junger Mann.', 'fort alter'] },
    { id: 'klopft2', wann: ['seit klopft 4', 'nicht licht_drin'], tu: ['geh hof3 120 1076', 'sag streife Na also. Geht doch.'] }, { id: 'peng', wann: ['seit drueben 46', 'nicht licht_klopf'], tu: ['merk licht_schuss', 'merk licht_peng_', 'sag streife Licht aus!'] }, { id: 'peng2', wann: ['seit peng 1.1'], tu: ['vergiss licht_peng_', 'lampe 1 aus', 'fort alter', 'geh hof3 120 1076'] }, { id: 'peng3', wann: ['seit peng 3.4'], tu: ['sag rosa Er hat die Zeitung gelesen. Er hat nur die Zeitung gelesen.'] },
    { id: 'treppe', wann: ['nah 642 930 30', 'gefolgenah 642 930 110'], tu: ['merk licht_drin', 'setz 560 560', 'mond .5', 'rein kueche', 'punkt', 'ziel Zum Tisch', 'ende 376,412 am Tisch'] }, { id: 'eilig', wann: ['seit treppe .1', 'nicht licht_klopf', 'nicht licht_schuss'], tu: ['merk licht_vorbei', 'sag held Im Hof fällt ein Schuss. Dann wird es dunkel da unten.', 'merk licht_schuss'] },
    { id: 'tisch', wann: ['nah 376 412 70', 'merk licht_drin'], tu: ['blatt kueche'] },
    { id: 'naehen', wann: ['merk licht_tisch'], tu: ['ziel Erst die Decken vor beide Fenster, dann die Lampe halten', 'ende 236,610 am linken Fenster', 'sag rosa Ohne Licht kann ich nicht nähen. Mit Licht schießen sie. Also: Decken.', 'tipp decken', 'punkt'] },
    { id: 'd0', wann: ['getan decke0'], tu: ['merk licht_d0_', 'vergiss licht_leck0_'] }, { id: 'd1', wann: ['getan decke1'], tu: ['merk licht_d1_', 'vergiss licht_leck1_'] }, { id: 'd2', wann: ['merk licht_d0_', 'merk licht_d1_'], tu: ['ziel Halt ihr die Lampe', 'ende 376,412 am Tisch', 'sag lemke Das ist mein Brautbett, das da hängt.'] },
    { id: 'an', wann: ['tut lampe'], tu: ['lampe 3 an'], oft: 1 }, { id: 'tiefer', wann: ['tut lampe', 'merk licht_d0_', 'merk licht_d1_'], tu: ['sag rosa Tiefer. Noch tiefer. Und jetzt nicht atmen, Herr Wieland, das wackelt.'] }, { id: 'leck0', wann: ['tut lampe', 'nicht licht_d0_'], tu: ['merk licht_leck0_', 'sag streife Da oben! Licht aus!'], oft: 6 }, { id: 'leck1', wann: ['tut lampe', 'nicht licht_d1_'], tu: ['merk licht_leck1_', 'sag streife Da oben! Licht aus!'], oft: 6 }, { id: 'lecka', wann: ['merk licht_leck0_', 'seit leck0 1.6'], tu: ['lass lampe', 'lampe 3 aus', 'vergiss licht_leck0_', 'sag rosa Aus! Machen Sie aus! Erst die Fenster!'], oft: 1 }, { id: 'leckb', wann: ['merk licht_leck1_', 'seit leck1 1.6'], tu: ['lass lampe', 'lampe 3 aus', 'vergiss licht_leck1_'], oft: 1 },
    { id: 'fertig', wann: ['getan lampe'], tu: ['vergiss licht_leck0_', 'vergiss licht_leck1_', 'sag rosa Neun Stiche. Sie können jetzt atmen. Sie auch, Erna.', 'ziel '] }, { id: 'fertig2', wann: ['seit fertig 4.5'], tu: ['aus tisch'] },
    { id: 'raus', wann: ['merk licht_laken'], tu: ['fort kueche', 'merk licht_frei_', 'frieden alle', 'setz 90 1200', 'kommt bahre 70 1190', 'mond .25', 'ziel Mitten auf der Straße. Langsam bis zum Wagen', 'ende 560,1300 bis zum Wagen', 'sag wacht Halt! Wer da? Stehen bleiben!'] },
    { id: 'raus2', wann: ['seit raus 5'], tu: ['sag rosa Ärztin! Eine Verwundete! Schießen Sie ruhig, dann haben Sie drei!'] }, { id: 'raus3', wann: ['merk licht_laken', 'nah 380 1300 90'], tu: ['sag held Das Laken zittert. Das bin ich.'] }, { id: 'raus4', wann: ['merk licht_laken', 'nah 560 1300 84'], tu: ['blatt wagen'] }, { id: 'raus5', wann: ['merk licht_durch'], tu: ['aus laken'] },
    { id: 'weg', wann: ['fort rosa'], tu: ['aus gefasst'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Rechter Daumen: einen Stein werfen, der sie weglockt. Sie geht in deiner Spur.', 'W A S D: gehen. Maustaste: einen Stein werfen, der sie weglockt. Sie geht in deiner Spur.'],
    strasse: ['Wer aufrecht über die Straße geht, auf den schießen sie. HINLEGEN und durch den Rohrgraben kriechen.', 'Wer aufrecht über die Straße geht, auf den schießen sie. Mit der Leertaste hinlegen und durch den Rohrgraben kriechen.'],
    klopfen: ['Links leuchtet ein Fenster. Du kannst hingehen und klopfen. Oder gleich zur Treppe, das Mädchen wartet.', 'Links leuchtet ein Fenster. Du kannst hingehen und klopfen. Oder gleich zur Treppe, das Mädchen wartet.'],
    decken: ['An jedem Fenster den Knopf drücken und warten. Wer die Lampe vorher anmacht, den sieht man von unten.', 'An jedem Fenster E halten. Wer die Lampe vorher anmacht, den sieht man von unten.'], kohle: ['Kohlen, zum Werfen.', 'Kohlen, zum Werfen.'],
  },
  ausgaenge: ['tisch', 'laken', 'gefasst', 'getroffen'],
  tafel: { gefasst: ['Festgehalten', '„Hier ist Sperrgebiet!“ Die Tasche mit den Instrumenten nehmen sie als Beweis.'], getroffen: ['Getroffen', 'Rosa Hirsch bindet dir den Arm ab. Mit dem Verband, der für Erna war.'] },
  ende: { y: 1600, t: 'an der Durchfahrt' },
  bericht(S, w, aus) { if (!['tisch', 'laken'].includes(aus)) { delete w.licht_klopf; delete w.licht_schuss; delete w.licht_tisch; delete w.licht_laken; } if (w.licht_klopf) delete w.licht_schuss; },
  rufen: { horch: ['Wer da?', 'Fenster zu!', 'War da was?'], alarm: ['Halt! Stehen bleiben!', 'Da läuft einer!', 'Hände hoch!'], verloren: ['Weg ist er.', 'Wieder eine Katze.'] },
  rufe: { alarm: ['held: Hinter mich!', 'rosa: Nicht stehen bleiben!'], entkommen: ['rosa: Ich bin zu alt für so etwas. Ich bin vierunddreißig.'], wund: ['held: Es geht. Weiter.', 'rosa: Das sehe ich mir nachher an.'], gastwund: ['rosa: Nur der Mantel. Weiter!'] },
  szenen: {
    kueche: `
@ stube nacht | erna29 ml liegt barhaupt | lemke29 l nah angst | rosa29 r nah ernst | du mr hinten schieber
> Erna Lemke liegt auf dem Küchentisch, neunzehn Jahre alt, Näherin. Sie wollte das Fenster zumachen, wie befohlen. Die Kugel ist durch die Schulter gegangen und in der Kaffeemühle stecken geblieben.
lemke29: Sie haben „Fenster zu“ gerufen. Sie hat es doch zugemacht!
> Rosa Hirsch sieht unter das Handtuch und legt es wieder hin.
rosa29: Eine Ader. Bis zum Morgen hält sie das nicht aus. Entweder ich nähe hier, dann brauche ich Licht. Oder wir tragen sie hinaus, dann brauchen wir Glück.
?? Unten geht die Streife vorbei. Was macht ihr?
? Hier nähen. Decken vor die Fenster, und du hältst die Lampe. {licht_tisch} -> tisch
? Ein weißes Laken an den Besen, und dann mitten auf der Straße zum Wagen. {licht_laken} -> laken
:tisch
rosa29: Gut. Haben Sie eine ruhige Hand?
held: Früher schon.
-> ende
:laken
rosa29: Aufrecht und langsam. Wer rennt, ist einer von denen. Wer kriecht, auch.
> Frau Lemke zieht das Laken von ihrem eigenen Bett. Es ist geflickt, aber es ist weiß.`,
    wagen: `
@ strasse nacht | wacht29 l nah ernst | lemke29 26 weit angst | rosa29 ml nah zorn | du r nah schieber
> Der Scheinwerfer ist so hell, dass du den Mann dahinter nur hörst. Dann tritt er davor. Er ist Wachtmeister, um die fünfzig, unrasiert. Er sieht das Laken an und dann das Blut darauf.
wacht29: Was ist mit der?
rosa29 (zorn): Sie hat das Fenster zugemacht.
?? Er sagt nichts. Hinter ihm liegt einer am Gewehr und wartet, was er sagt. Was sagst du?
? „Drei Straßen weiter ist ein Krankenhaus. Wir wollen nur vorbei.“ {licht_durch} -> vorbei
? „Waren Sie im Krieg?“ {licht_durch, licht_krieg_} -> krieg
? Nichts. Du gehst weiter, um ihn herum. {licht_durch} -> herum
:vorbei
wacht29: Namen. Alle vier.
> Er schreibt sie auf, mit einem Bleistift, den er zweimal anleckt. Dann ruft er nach hinten, man soll nicht schießen. Er muss es zweimal rufen.
-> ende
:krieg
wacht29: Verdun.
held: Dann wissen Sie, was ein Laken ist.
> Er braucht eine Weile. Dann dreht er sich um und stellt sich vor das Gewehr, mit dem Rücken zu euch, bis ihr vorbei seid. Eure Namen schreibt ein Jüngerer auf.
-> ende
:herum
> Du machst einen Bogen um ihn wie um eine Laterne. „Halt“, sagt er, aber leise, als hätte er es nur sagen müssen. Ein Jüngerer läuft euch nach und schreibt eure Namen auf.`,
  },
};

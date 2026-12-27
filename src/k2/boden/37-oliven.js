/* ===== Einsatz „Unter den Ölbäumen“, östlich des Tavronitis, Kreta, 20. Mai 1941 =====
   Belegt: Am 20. Mai 1941 gegen acht Uhr sprangen deutsche Fallschirmjäger bei Maleme ab, etwa fünfzig Lastensegler landeten im trockenen Bett des Tavronitis und an der Höhe 107. Das III. Bataillon des Sturmregiments wurde östlich des Platzes über neuseeländischen Stellungen abgesetzt und verlor am ersten Tag etwa 400 von 600 Mann.
   Die Springer trugen nur Pistole und Messer. Gewehre, MG und Verbandzeug fielen in eigenen Behältern an Schirmen in verschiedenen Farben; viele starben, bevor sie einen erreichten. Auch Leute aus den Dörfern kämpften, mit alten Flinten, Äxten und Sensen. (Wikipedia „Battle of Crete“, „Battle of Maleme“; nzhistory.govt.nz.)
   Erfunden: Hannes’ Segler, der Gefreite Bahr, der alte Mann mit der Flinte, welche Farbe was bedeutet und was in den Behältern liegt, die Lage der Terrassen.
   Kräfte: allein mit einer Pistole; vor ihm zwei Neuseeländer, die den Segler suchen, ein Bren-Posten an der offenen Terrasse, eine Streife von zwei Mann, später noch eine. Man kann schleichen: Unter den Kronen wird man schlechter gesehen (schattig). Von unten geht es nach oben, nach Westen ins Flussbett. */
const kiwi_ = (x, y, a, o = {}) => ({ waffe: 'enfield', tracht: 'kiwi41', x, y, a, mut: .9, ...o }), OEL41 = [[90, 2290], [250, 2330], [640, 2320], [820, 2260], [150, 2150], [330, 2120], [560, 2160], [740, 2110], [80, 1990], [240, 1960], [430, 1990], [650, 1950], [830, 1970], [140, 1800], [330, 1790], [520, 1830], [760, 1790], [70, 1640], [220, 1620], [390, 1660], [620, 1680], [830, 1630], [90, 1470], [190, 1380], [90, 1250], [820, 1450], [840, 1260], [330, 1130], [120, 980], [300, 960], [470, 1000], [690, 1010], [840, 1040], [90, 800], [230, 760], [380, 810], [740, 800], [850, 700], [150, 620], [320, 600], [470, 640], [650, 600], [780, 540]];
EINSAETZE.oliven = {
  id: 'oliven', name: 'Unter den Ölbäumen', ort: 'Östlich von Maleme, Kreta', wann: '20. Mai 1941, halb neun am Morgen', mond: [.8, .9, 260], tag: 1, sonne: 1, tarn: 1, scharf: .42, schattig: .4, schwer: 'verwundet',
  gruppenwort: ['Bei dir:'], fuer: L => L.wenn('kalle.lebt & kalle.weg = segler') ? { kalle_: 1 } : {},
  stimmen: { haenger: ['Stimme', 236, 1930], mgmann: ['Deutsches MG', 430, 70], kallerst: ['Unter dem Segler', 556, 830] },
  karte: {
    w: 900, h: 2420, saat: 2041, wellen: [[190, 6], [64, 2.4], [21, .8]], wiese: [[0, 470, 900, 2420]], kiesbett: [[0, 0, 900, 472]], oliv: 1, laub: OEL41.map(([x, y], i) => [x, y, 50 + i * 7 % 13, i]),
    trichter: [[560, 1480, 34, 12], [330, 1400, 34, 12], [470, 1290, 34, 12], [660, 1370, 32, 11], [260, 1280, 32, 11], [420, 480, 36, 13], [640, 450, 36, 13], [200, 460, 34, 12]], segler: [[430, 2316, -.5], [560, 776, .5]],
    seide: [[210, 1716, 42, '#d9d2bd', .8], [700, 1716, 42, '#c39a3f', 2.6], [470, 1420, 44, '#8f3226', 1.2], [752, 1160, 42, '#5c6b45', 3.4], [262, 1938, 40, '#6d765a', .2], [640, 940, 38, '#6d765a', 2], [120, 1120, 38, '#6d765a', 1]],
    kasten: [...OEL41.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']), [418, 2210, 442, 2412, 24, 'segler40'], [548, 676, 572, 868, 24, 'segler40'],
      [0, 2060, 380, 2070, 13, 'trocken41'], [470, 2060, 900, 2070, 13, 'trocken41'], [0, 1880, 180, 1890, 13, 'trocken41'], [300, 1880, 720, 1890, 13, 'trocken41'], [150, 1540, 560, 1550, 13, 'trocken41'], [660, 1540, 900, 1550, 13, 'trocken41'], [360, 1196, 760, 1206, 15, 'trocken41'], [0, 900, 160, 910, 13, 'trocken41'], [260, 900, 520, 910, 13, 'trocken41'], [620, 900, 900, 910, 13, 'trocken41'], [0, 500, 330, 510, 13, 'trocken41'], [450, 500, 900, 510, 13, 'trocken41'],
      [250, 1660, 310, 1682, 14, 'behaelter41', '#d9d2bd'], [610, 1760, 670, 1782, 14, 'behaelter41', '#c39a3f'], [390, 1356, 412, 1416, 14, 'behaelter41', '#8f3226'], [690, 1100, 750, 1122, 14, 'behaelter41', '#5c6b45'], [30, 1040, 150, 1130, 54, 'huette41'], [196, 1090, 230, 1124, 16, 'brunnen'], [560, 1176, 600, 1196, 16, 'sack37'], [640, 1176, 680, 1196, 16, 'sack37'], [380, 40, 480, 70, 16, 'sack37']],
  },
  held: { x: 392, y: 2260, a: -1.57, tracht: 'held41', waffe: 'p38', mag: 8, vorrat: 8, verband: 1, granaten: 0, druck: 0, liegt: 0, lage: 'steht' },
  ruf: { knopf: 'RUFEN', worte: ['Nicht schießen! Eigene!', 'Deutsche! Nicht schießen!', 'Hier Wieland! Eigene!'], r: 520, arg: 0, fremd: [], wenn: 'merk rufbar_' },
  arbeit: [
    { id: 'schneiden', x: 236, y: 1948, r: 44, dauer: 4, takt: 1.3, laut: 60, knopf: 'LOSSCHNEIDEN', b: 'schneiden' },
    { id: 'weiss', x: 280, y: 1696, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'gelb', x: 640, y: 1796, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'rot', x: 428, y: 1388, r: 42, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' }, { id: 'gruen', x: 720, y: 1138, r: 40, dauer: 2.2, takt: 1, laut: 40, knopf: 'ÖFFNEN', b: 'klopfen' },
    { id: 'heben', x: 520, y: 806, r: 46, dauer: 5, takt: 1.2, laut: 70, knopf: 'ANHEBEN', b: 'heben', wenn: 'merk hilf_' },
  ],
  dinge: [{ art: 'magazin', x: 130, y: 1170, n: 8, t: 'Acht Schuss für die Pistole. Sie stecken noch in einem Gurtzeug, das leer ist.' }, { art: 'magazin', x: 640, y: 966, n: 8, t: 'Ein volles Pistolenmagazin, in Seide gewickelt' }, { art: 'verband', x: 470, y: 930, n: 1, t: 'Ein Verbandpäckchen, von irgendwem' }], gruppen: { kalle: [{ id: 'kalle', tracht: 'kalle41', v0: 56, trupp: 'kalle' }], bahr2: [{ id: 'bahr2', tracht: 'bahr41', v0: 56, trupp: 'bahr2' }] },
  kameraden: [{ id: 'bahr', x: 236, y: 1930, tracht: 'bahr41', waffe: 'p38', fort: 1 }],
  schuss: [{ x0: 40, y0: 90, x1: 860, y1: 470, von: [420, 60], bis: [440, 60], z: 18, zz: 14, n: 7, ruhe: 3.4, takt: .06, streu: .09, vor: .5, immer: 1, wenn: 'merk bett_ & nicht rief_' }],
  trupps: {
    sucher: [kiwi_(800, 2080, 2.8, { pfad: [[600, 2110, 2], [470, 2160, 4], [360, 2200, 3], [160, 2110, 2]] }), kiwi_(846, 2050, 2.8, { tracht: 'kiwi41b', pfad: [[660, 2080, 3], [520, 2210, 4], [300, 2240, 3], [120, 2170, 3]] })],
    bren: [{ waffe: 'bren', tracht: 'kiwi41', x: 620, y: 1164, a: 1.7, fix: 1, mut: 1, schwenk: .55, bisy: 700 }, kiwi_(500, 1172, 1.7, { tracht: 'kiwi41b', fix: 1, schwenk: .5 })],
    streife: [kiwi_(840, 960, 3, { mut: .7, pfad: [[640, 960, 2], [420, 960, 3], [190, 960, 3], [420, 970, 2], [700, 960, 3]] }), kiwi_(880, 940, 3, { tracht: 'kiwi41b', pfad: [[700, 950, 2], [470, 950, 3], [240, 950, 3], [470, 950, 2], [750, 950, 3]] })],
    spaete: [kiwi_(880, 760, 3, { mut: .6, pfad: [[700, 740, 1], [600, 700, 3]] }), kiwi_(890, 820, 3, { mut: .6, tracht: 'kiwi41b', pfad: [[720, 830, 1], [640, 780, 3]] })],
    alter: [{ waffe: 'flinte', tracht: 'kreter41b', x: 182, y: 1076, a: 1.4, fried: 1, fix: 1, schwenk: .2, seh: 260 }],
    bett: [{ waffe: 'k98', tracht: 'bahr41', x: 400, y: 32, a: 1.5, fried: 1, fix: 1, schwenk: .3 }, { waffe: 'k98', tracht: 'bahr41', x: 460, y: 30, a: 1.6, fried: 1, fix: 1, schwenk: .3 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['ziel Nach Westen, ins Flussbett', 'ende 1900 bis zur Mauer', 'tipp gehen', 'sag haenger Kamerad! He, Kamerad! Hier oben! Mach mich los!'] },
    { id: 'suchen', wann: ['seit start 3'], tu: ['rein sucher'] }, { id: 'start2', wann: ['seit start 9'], tu: ['sag haenger Die kommen! Schneid mich ab, Mensch, die schießen uns im Baum ab wie die Krähen!', 'tipp schatten'] },
    { id: 'bahrda', wann: ['getan schneiden'], tu: ['kam bahr 236 1960 gleich', 'merk oliven_bahr', 'sag bahr Bahr. Gefreiter. Danke. Ich hab mir in die Hose gemacht, sag’s keinem.'] },
    { id: 'bahr1', wann: ['seit bahrda 4'], tu: ['kam bahr 270 1840', 'sag bahr Die Behälter! Rot sind Gewehre, gelb Verbandzeug. Oder umgekehrt. Weiß ist wichtig, hat der Spieß gesagt.', 'tipp kisten'] },
    { id: 'kisten', wann: ['oben 1860', 'nicht bahrda_'], tu: ['punkt', 'ziel Such dir einen Behälter. Vier Farben, und keiner hat dir gesagt, was sie heißen', 'ende 1210 über die offene Terrasse', 'rein bren', 'rein alter', 'tipp kisten'] },
    { id: 'weiss', wann: ['getan weiss'], tu: ['merk oliven_formular', 'sag held Vordrucke. „Verlustmeldung.“ Vierhundert Blatt. Und eine Ziehharmonika.'] },
    { id: 'gelb', wann: ['getan gelb'], tu: ['verbandzeug 2', 'sag held Verbandzeug. Und Wasser. Es ist warm wie Suppe, aber es ist Wasser.'] },
    { id: 'rot', wann: ['getan rot'], tu: ['waffe mp38 64', 'merk oliven_waffe', 'sag held Gewehre. Und eine Maschinenpistole, noch im Ölpapier.'] },
    { id: 'gruen', wann: ['getan gruen'], tu: ['fundgranaten 3', 'sag held Handgranaten. Zwanzig Stück, und kein Gewehr dazu.'] },
    { id: 'bahr2', wann: ['oben 1700', 'merk oliven_bahr'], tu: ['kam bahr 330 1570', 'sag bahr Da vorn ist alles offen. Das Bren steht hinter der Mauer, siehst du es? Links am Haus vorbei ginge es auch.'] },
    { id: 'offen', wann: ['oben 1530'], tu: ['tipp offen'] }, { id: 'bahr3', wann: ['oben 1330', 'merk oliven_bahr'], tu: ['kam bahr 190 1300'] },
    { id: 'alter', wann: ['nah 184 1090 66', 'nicht alter_'], tu: ['merk alter_', 'blatt alter'] },
    { id: 'alt2', wann: ['merk oliven_nimmt'], tu: ['fort alter'] }, { id: 'alt3', wann: ['merk oliven_gruss'], tu: ['sag alter Fíge! Fíge apó dó!'] },
    { id: 'ober', wann: ['oben 1150'], tu: ['punkt', 'rein streife', 'ziel Weiter nach Westen, unter den Bäumen', 'ende 880 bis zur nächsten Mauer'] }, { id: 'bahr4', wann: ['oben 1030', 'merk oliven_bahr'], tu: ['kam bahr 210 1010'] },
    { id: 'segler', wann: ['oben 1000'], tu: ['merk hilf_', 'ziel Da liegt noch ein Segler', 'ende 520,806 bis zum Segler'] },
    { id: 'ruftk', wann: ['oben 990', 'merk kalle_'], tu: ['sag kallerst Hannes? Hannes, bist du das? Sag was Berlinerisches!'] }, { id: 'ruftb', wann: ['oben 990', 'nicht kalle_'], tu: ['sag kallerst Hierher! Hilfe! Ich komm nicht raus!'] },
    { id: 'hebt', wann: ['tut heben', 'merk kalle_'], tu: ['sag kallerst Langsam. Lang-sam! Das ist mein Bein, nicht deins!'] },
    { id: 'frei', wann: ['getan heben'], tu: ['punkt', 'merk frei_'] },
    { id: 'freik', wann: ['merk frei_', 'merk kalle_'], tu: ['blatt kalle'] }, { id: 'freib', wann: ['merk frei_', 'nicht kalle_'], tu: ['blatt fremder'] },
    { id: 'spaet', wann: ['seit frei 7'], tu: ['rein spaete'] },
    { id: 'mitk', wann: ['merk oliven_kalle'], tu: ['kommt kalle 520 812', 'merk rufbar_', 'ziel Ins Flussbett, und nicht schneller, als er humpeln kann', 'ende 100 bis zu den Eigenen'] },
    { id: 'mitb', wann: ['merk oliven_fremder'], tu: ['kommt bahr2 520 812', 'merk rufbar_', 'ziel Ins Flussbett, und nicht schneller, als er humpeln kann', 'ende 100 bis zu den Eigenen'] },
    { id: 'ohne', wann: ['merk oliven_lass'], tu: ['merk rufbar_', 'ziel Ins Flussbett, einen Sanitäter holen', 'ende 100 bis zu den Eigenen'] },
    { id: 'bett', wann: ['oben 640', 'merk frei_'], tu: ['merk bett_', 'rein bett', 'tipp rufen', 'sag mgmann Halt! Parole!', 'kam bahr 240 560'] },
    { id: 'rief', wann: ['war ruft', 'merk bett_'], tu: ['punkt', 'merk rief_', 'sag mgmann Das sind Eigene! Feuer einstellen! Einer allein redet so nicht!'] },
    { id: 'da', wann: ['oben 120', 'merk rief_'], tu: ['merk da_'] }, { id: 'da0', wann: ['oben 96', 'nicht rief_', 'merk frei_'], tu: ['merk da_', 'merk rief_', 'sag mgmann Mensch, warum sagst du denn nichts?'] },
    { id: 'schluss', wann: ['merk da_', 'nicht oliven_lass', 'gefolgenah 430 110 110'], tu: ['heil 1', 'aus bett'] }, { id: 'schluss2', wann: ['merk da_', 'merk oliven_lass'], tu: ['aus bett'] },
    { id: 'schluss3', wann: ['seit da 40'], tu: ['aus bett'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Langsam sieht man dich schlechter. Du hast eine Pistole mit acht Schuss und acht in der Tasche.', 'W A S D: gehen, langsam mit Umschalt. Du hast eine Pistole mit acht Schuss und acht in der Tasche.'],
    schatten: ['Unter den Kronen, geduckt oder liegend, sehen sie dich erst, wenn sie fast vor dir stehen.', 'Unter den Kronen, liegend, sehen sie dich erst, wenn sie fast vor dir stehen.'],
    kisten: ['Die Schirme der Behälter haben Farben: weiß, gelb, rot, grün. Geh hin und mach einen auf. Was drin ist, weißt du dann.', 'Die Schirme der Behälter haben Farben: weiß, gelb, rot, grün. Geh hin und mach einen auf (E). Was drin ist, weißt du dann.'],
    offen: ['Auf der Terrasse stehen keine Bäume, und das Bren schaut darüber. Der rote Schirm liegt mittendrin. Links, am Steinhaus vorbei, ist es länger und dunkler.', 'Auf der Terrasse stehen keine Bäume, und das Bren schaut darüber. Der rote Schirm liegt mittendrin. Links, am Steinhaus vorbei, ist es länger und dunkler.'],
    rufen: ['Das eigene MG schießt auf alles, was aus den Bäumen kommt. RUFEN, bevor du auf den Kies gehst.', 'Das eigene MG schießt auf alles, was aus den Bäumen kommt. Ruf (R), bevor du auf den Kies gehst.'],
  },
  ausgaenge: ['bett', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Ein Neuseeländer schneidet dir den Ärmel auf und schüttelt den Kopf über den Verband. „You’re a bit old for this, mate“, sagt er. Das hast du verstanden.'] }, ende: { y: 1900, t: 'bis zur Mauer' },
  zahlen: S => ({ schuesse: S.schuesse, alarme: S.alarme }), bericht(S, w) { if (!S.schuesse) w.oliven_still = 1; },
  rufe: { gastwund: ['kalle: Weiter! Das ist dasselbe Bein!'], kamwund: ['bahr: Gestreift! Nur gestreift!'], wund: ['held: Verdammt.'] },
  szenen: {
    alter: `
@ dorf +zaun | bauer41 l nah alt | du r nah
> Vor dem Steinhaus steht ein alter Mann mit weißem Schnurrbart. Er hat eine Vogelflinte, die älter ist als du, und er zielt auf deinen Bauch. Seine Hände zittern kein bisschen.
bauer41: Germanós.
?? Der Alte steht auf seinem eigenen Hof und zielt auf dich. Hinter dir suchen Neuseeländer. Was tust du?
? Die Pistole in den Gürtel stecken, die Hände heben und rückwärts gehen. {oliven_gruss} -> gruss
? Auf den Brunnen zeigen: Darf ich trinken? {oliven_wasser} -> wasser
? Ihm die Flinte aus der Hand schlagen. {oliven_nimmt} -> nimmt
:gruss
> Er sieht dir zu, Schritt für Schritt. Als du an der Mauer bist, senkt er den Lauf um eine Handbreit. Dann sagt er etwas und zeigt mit dem Kinn, wohin du verschwinden sollst. Es ist die richtige Richtung.
-> ende
:wasser
> Er denkt so lange nach, dass eine Eidechse über die Mauer läuft und wieder zurück. Dann hebt er mit dem Fuß den Eimer an und schiebt ihn dir hin. Der Lauf bleibt, wo er ist.
> Du trinkst. Er wartet, bis du fertig bist, nimmt den Eimer und gießt den Rest auf die Steine. Aus dem trinkt jetzt keiner mehr.
-> ende
:nimmt
> Es geht ganz leicht, er wiegt ja nichts. Die Flinte ist mit Draht geflickt, und im Lauf steckt eine einzige Patrone, für Wachteln.
> Er setzt sich auf die Schwelle und sieht dich an, ohne ein Wort. Du nimmst ihm die Flinte weg und wirfst sie in den Brunnen. Man hört lange nichts, dann das Wasser.`,
    kalle: `
@ dorf rauch | kalle ml sitzt verbunden nah | du mr nah
kalle: Das Bein ist hin. Mach nicht so ein Gesicht, ich hab ja noch eins.
> Er hat eine Gipsform aus dem Winter in der Brusttasche, die kleine Kuppel, die er dir schenken wollte. Sie ist nicht einmal angeschlagen. Von rechts kommen Stimmen, englische.
kalle: Hau ab, Hannes. Du bist dreiundvierzig. Zu zweit sind wir so schnell wie eine Beerdigung.
?? Kalle kann kaum auftreten, und die Streife ist gleich da. Was tust du?
? „Leg den Arm um mich. Und halt die Klappe.“ {oliven_kalle} -> mit
? Ihn unter die Tragfläche legen und einen Sanitäter holen. {oliven_lass} -> lass
:mit
kalle: Das hat noch nie einer geschafft.
> Er meint die Klappe. Du ziehst ihn hoch, und er beißt in seinen Ärmel, damit es die Stimmen nicht hören.
-> ende
:lass
> Du legst zwei Äste über ihn und den Rest von einem Schirm. Er hebt die Hand, so weit es geht.
kalle: Wenn du mit einem Sani kommst, bring auch was zu trinken mit. Und wenn nicht, dann auch.`,
    fremder: `
@ dorf rauch | jaeger40 ml sitzt verbunden nah | du mr nah
> Unter der Fläche liegt ein Junge, neunzehn vielleicht. Er trägt den Sprunghelm noch, und er hält einen Stiefel in der Hand, seinen eigenen.
jaeger40: Der Segler war voll. Zehn Mann. Ich glaub, ich bin der Einzige, der redet.
?? Der Junge kann kaum auftreten, und von rechts kommen englische Stimmen. Was tust du?
? Ihm unter den Arm greifen und ihn mitnehmen. {oliven_fremder} -> mit
? Ihn unter die Tragfläche legen und einen Sanitäter holen. {oliven_lass} -> lass
:mit
> Er ist leichter, als er aussieht. Nach drei Schritten fragt er, ob du Vater bist.
-> ende
:lass
> Du legst ihm einen Schirm über die Beine. Er nickt, sehr höflich. „Ich warte dann hier“, sagt er.`,
  },
};

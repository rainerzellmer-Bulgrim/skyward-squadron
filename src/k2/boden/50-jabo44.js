/* ===== Einsatz „Jagdbomber“, zwischen Brionne und der Seine, 25. August 1944 =====
   Belegt: Nach dem Kessel von Falaise zogen sich die Deutschen über die Seine zurück, unterhalb von Rouen auf Fähren, Kähnen und Flößen, unter ständigen Luftangriffen. Die Straßen hießen „Jabo-Rennstrecken“. Eine britische Meldung vom 21. August 1944 sagt, auf fast jeder Art von Fahrzeug sei ein rotes Kreuz gemalt.
     Die Raketen der Typhoon trafen selten ein einzelnes Fahrzeug, bei Panzern nur etwa vier von hundert; die Fahrer liefen trotzdem weg. Rouen wurde am 30. August frei.
   Erfunden: das Bergungskommando, Hannes am Steuer, Grischa, der Maler Pütz, der Stabsarzt, die Familie unter den Ulmen und dieser Nachmittag.
   Drei Straßenstücke nebeneinander auf einer Karte (links, Mitte, rechts), dazwischen vergehen Stunden. Alle Entfernungen sind echt. Regeln für Wagen und Himmel in 09-zjabo.js.
   Die Entscheidung auf dem Dach dreht das Spiel um: Mit Zweigen versteckt man sich, mit einem Kreuz muss man offen stehen, damit es jemand liest. */
const W44A = [[230, 3490], [230, 3200], [180, 2900], [250, 2560], [290, 2260], [262, 1960], [264, 1620], [262, 1260], [290, 900], [230, 520], [230, 20]], W44B = [[700, 3490], [700, 2700], [690, 2050], [700, 1640], [712, 1000], [700, 20]], W44C = [[1170, 3490], [1170, 3060], [1120, 2640], [1210, 2200], [1230, 1800], [1160, 1420], [1170, 1060], [1170, 260]];
const xAuf44 = (w, y) => { for (let i = 1; i < w.length; i++) { const [ax, ay] = w[i - 1], [bx, by] = w[i]; if (y <= ay && y >= by) return ax + (bx - ax) * (ay - y) / (ay - by || 1); } return w.at(-1)[0]; };
/* Bäume zu beiden Seiten, von y0 hinauf bis y1 */
const allee44 = (w, l, ab = 66, r = 60) => l.flatMap(([y0, y1], j) => { const o = []; for (let y = y0, i = 0; y > y1; y -= 74, i++) for (const s of [-1, 1]) o.push([Math.round(xAuf44(w, y - s * 14) + s * (ab + (i * 7 + j * 5) % 9)), y - s * 14, r + (i * 5 + j * 3 + (s > 0 ? 2 : 0)) % 8, (i + j + (s > 0 ? 1 : 0)) % 3]); return o; });
const BAUM44 = [...allee44(W44A, [[3450, 3230], [2790, 2590], [2200, 2010], [1080, 900], [330, 10]]), ...allee44(W44B, [[3440, 3260], [2700, 2500], [1730, 1540], [700, 560], [190, 10]], 74, 66), ...allee44(W44C, [[3460, 3180], [3000, 2700], [2560, 2300], [2140, 1960], [1800, 1430]], 80, 66), [1010, 690, 62, 0], [1010, 610, 64, 1], [1080, 650, 60, 2], [1010, 530, 60, 0], [1076, 566, 62, 1]];
/* was sonst noch grün ist: Apfelbäume abseits der Straße, Waldrand rechts */
const GRUEN44 = [[60, 3340, 40, 1], [70, 3180, 38, 0], [400, 3380, 42, 2], [404, 3220, 38, 1], [54, 2480, 40, 0], [60, 2380, 38, 2], [410, 2060, 40, 1], [52, 1980, 42, 0], [408, 1000, 40, 2], [60, 860, 38, 1], [404, 760, 36, 0], ...[3400, 3270, 3120, 2960, 2830, 2690, 2540, 2400, 2260, 2110, 1980, 1840, 1700, 1560, 1440].flatMap((y, i) => [[966 + i * 13 % 24, y, 56, i % 3], [1376 - i * 11 % 22, y - 50, 54, (i + 1) % 3]])];
const l44_ = (x, y, a, tracht, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a, weich: 1, fried: 1, fix: 1, schwenk: .2, ...o });
EINSAETZE.jabo44 = {
  id: 'jabo44', name: 'Jagdbomber', ort: 'Zwischen Brionne und der Seine', wann: '25. August 1944, ab zwei Uhr nachmittags', mond: [.94, .84, 235], tag: 1, sonne: 1, ohne: 1, tarn: 1, scharf: .5, wer: 'Hannes', schwer: 'gefangen', fang: 'gefangen', wurf: { nie: 1, n: '' }, zoom: .84, laut: '',
  zonen: [[0, 0, 462, 3500], [470, 0, 932, 3500], [940, 0, 1400, 3500]],
  jabo: { a: -1.571, leute: 14, graben: 80, posten: 'grischa44', dach: [[24, 1420, 196, 1610], [786, 1060, 912, 1262]], wracks: [[620, 2230], [790, 2100], [612, 1990], [630, 940], [1276, 2060]] },
  karte: {
    w: 1400, h: 3500, saat: 8244, wellen: [[210, 4], [70, 1.8], [21, .7]], wiese: [[0, 0, 466, 3500], [466, 2440, 936, 3500], [466, 0, 936, 300], [936, 420, 1400, 3500]], stoppel: [[474, 1760, 612, 2430], [776, 1300, 930, 2400], [474, 320, 610, 1480], [780, 320, 930, 1040]],
    fahrweg: [{ p: W44A, b: 88, sand: 1 }, { p: [[262, 1524], [110, 1516]], b: 84, sand: 1 }, { p: W44B, b: 104 }, { p: [[474, 1640], [930, 1640]], b: 62, sand: 1 }, { p: [[712, 1160], [850, 1160]], b: 66, sand: 1 }, { p: W44C, b: 128 }],
    trichter: [[560, 2320, 30, 11], [846, 1900, 34, 12], [560, 860, 32, 11], [838, 760, 30, 11], [1050, 1240, 34, 12], [1300, 1000, 30, 11], [1290, 640, 32, 11]], wasser: [[940, 0, 1400, 214]], dielen: [[1108, 190, 1232, 300]],
    laub: [...BAUM44, ...GRUEN44],
    kasten: [...BAUM44.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 44, 'stamm']), ...GRUEN44.map(([x, y]) => [x - 5, y - 5, x + 5, y + 5, 40, 'stamm']),
      /* links: Mauer, Gatter, die Scheune ist nach rechts offen */
      [18, 1412, 200, 1422, 40, 'scheunw44'], [18, 1608, 200, 1618, 40, 'scheunw44'], [14, 1412, 24, 1618, 40, 'scheunw44'], [330, 1480, 440, 1590, 60, 'haus'], [40, 2700, 150, 2790, 60, 'haus'], [330, 480, 380, 500, 14, 'milch44'],
      /* Mitte: ausgebrannte Wagen, ein Karren unter den Ulmen, das Heu, die Scheune nach links offen */
      [586, 2172, 632, 2286, 30, 'wrack44'], [772, 2040, 816, 2154, 30, 'wrack44'], [594, 1930, 640, 2044, 30, 'wrack44'], [610, 888, 656, 1000, 30, 'wrack44'], [656, 2120, 690, 2160, 12, 'gaul44'], [796, 2560, 838, 2650, 26, 'karren44b'], [600, 1580, 646, 1690, 26, 'heu44'],
      [776, 1052, 920, 1062, 40, 'scheunw44'], [776, 1260, 920, 1270, 40, 'scheunw44'], [910, 1052, 920, 1270, 40, 'scheunw44'],
      /* rechts: die Schlange, der Sanka, Kisten am Kai */
      [1214, 2330, 1256, 2440, 32, 'steht44'], [1236, 2180, 1278, 2292, 32, 'steht44', 1], [1254, 2004, 1298, 2116, 32, 'sanka44'], [1262, 1840, 1304, 1952, 32, 'steht44', 2], [1240, 1690, 1282, 1800, 32, 'steht44'], [1204, 1540, 1246, 1650, 32, 'steht44', 1],
      [1290, 420, 1334, 530, 32, 'steht44', 2], [1290, 300, 1334, 408, 32, 'steht44'], [960, 270, 1030, 330, 22, 'kiste40'], [1040, 258, 1080, 290, 18, 'kiste40'], [1106, 20, 1234, 190, 20, 'faehre44'], [1240, 296, 1284, 330, 20, 'bude'],
    ],
  },
  held: { x: 230, y: 3330, a: -1.571, tracht: 'fahrer44', druck: 0, verband: 2 }, lampen: [], gruppen: {}, dinge: [],
  trupps: {
    winkt: [l44_(330, 1290, 2.6, 'verw44', { id: 'winkt44', schwenk: .5 }), l44_(352, 1316, 2.8, 'verw44b')],
    familie: [l44_(800, 2718, 2.6, 'alter', { id: 'alter44', weich: 0 }), l44_(834, 2712, 3, 'fluecht40b', { weich: 0 }), l44_(806, 2746, 2.7, 'odile40', { klein: 1, weich: 0 }), l44_(830, 2744, 2.9, 'odile40', { klein: 1, weich: 0 }), l44_(862, 2722, 3.1, 'fluecht40d', { weich: 0 })],
    arzt: [l44_(716, 1540, 1.57, 'arzt44c', { id: 'arzt44c', weich: 0 }), l44_(660, 1700, -.6, 'sani44', { weich: 0 }), l44_(592, 1560, .4, 'sani44', { weich: 0 })],
    schlange: [l44_(1190, 2392, 3, 'landser44c'), l44_(1196, 2226, 3.2, 'landser44d'), l44_(1214, 2150, 2.9, 'landser44c', { id: 'schlange44' }), l44_(1240, 1900, 3.1, 'landser44d'), l44_(1222, 1740, 3, 'landser44c'), l44_(1184, 1600, 3.3, 'landser44d')],
    kai: [l44_(1130, 330, 1.57, 'gend44', { id: 'gend44', weich: 0 }), l44_(1214, 322, 1.7, 'gend44', { weich: 0 }), l44_(1062, 330, .8, 'landser44c'), l44_(1010, 360, .2, 'verw44', { weich: 0 }), l44_(984, 384, .4, 'verw44b', { weich: 0 }), l44_(1022, 396, -.2, 'verw44', { weich: 0 })],
  },
  ablauf: [
    /* ----- links: hinter Brionne ----- */
    { id: 'start', wann: ['zeit .3'], tu: ['blatt dach', 'rein winkt', 'ziel Nach Norden, zur Seine', 'ende 60 bis zum Waldrand'] },
    { id: 'kr', wann: ['merk jabo_kreuz', 'seit start .1'], tu: ['kreuz44', 'tipp kreuz'] }, { id: 'zw', wann: ['merk jabo_zweige', 'seit start .1'], tu: ['zweige44', 'tipp zweige'] },
    { id: 'los', wann: ['seit start .2'], tu: ['luft44 9 13 2 0 .07', 'tipp fahren', 'sag grischa44 Ich sitze auf dem Kotflügel. Ich höre. Du fährst.'] },
    { id: 'erste', wann: ['war kreist'], tu: ['tipp himmel'] }, { id: 'erster', wann: ['war sturz'], tu: ['tipp sturz'] }, { id: 'staub', wann: ['seit los 9'], tu: ['sag puetz44 Herr Hauptmann, wir ziehen Staub wie ein Komet.'] },
    { id: 'gerufen', wann: ['nah 264 1330 190', 'merk jabo_kreuz'], tu: ['sag winkt44 Sanka! Hier! Halt! Hierher!'] }, { id: 'gerufen2', wann: ['seit gerufen 3'], tu: ['sag puetz44 Nicht hinsehen. Fahren Sie. Fahren Sie doch.'] },
    { id: 'scheune', wann: ['oben 1900'], tu: ['punkt', 'sag grischa44 Links ist Scheune. Tor offen.'] },
    { id: 'gelesen', wann: ['gelesen44 1'], tu: ['sag grischa44 Er hat gelesen. Er hat die Hand gehoben. Ich habe Gesicht gesehen.'] }, { id: 'gelesen2', wann: ['gelesen44 2', 'nicht jabo_wahr'], tu: ['sag grischa44 Der war ganz tief. Der hat unter die Plane gesehen.', 'tipp plane'] },
    { id: 'schaden', wann: ['tr44 .6'], tu: ['sag puetz44 Der Kühler! Wir verlieren Wasser!'] },
    /* ----- Mitte: die Rennstrecke ----- */
    { id: 'mitte', wann: ['oben 66'], tu: ['spaet44 Zwei Stunden später, hinter Bourgtheroulde', 'luft44 aus', 'wagen44 700 3390 -90', 'rein familie', 'rein arzt', 'fort winkt', 'ziel Über die Hochfläche, von Baum zu Baum', 'ende 60 bis zum Wald', 'punkt'] },
    { id: 'mitte2', wann: ['seit mitte 3'], tu: ['luft44 7 10 2 2 .15', 'sag puetz44 Das ist sie. Die Rennstrecke. Hier hat’s vorige Woche die halbe Division erwischt.'] },
    { id: 'ulmen', wann: ['nah 700 2610 74', 'steht .4'], tu: ['blatt ulmen'] }, { id: 'ulmen0', wann: ['seit mitte 1', 'oben 2540', 'nicht ulmen_'], tu: ['merk ulmen_'] },
    { id: 'raus', wann: ['merk jabo_hinaus', 'seit ulmen .1'], tu: ['merk ulmen_', 'kommt44', 'tipp hinaus', 'sag alter44 Merci. Allez! Vite!'] }, { id: 'bleibt', wann: ['merk jabo_geblieben', 'seit ulmen .1'], tu: ['merk ulmen_', 'sturz44'] },
    { id: 'karren', wann: ['merk jabo_geblieben', 'seit bleibt 4.4'], tu: ['sag alter44 Jeanne! Paul! Simone!', 'sag puetz44 Fahren Sie. Bitte, Herr Hauptmann. Fahren Sie jetzt.'] },
    { id: 'wrack', wann: ['seit mitte 1', 'oben 2330'], tu: ['tipp wrack', 'sag grischa44 Halt neben den toten Autos. Von oben sind alle gleich.'] },
    { id: 'kreuzung', wann: ['nah 700 1660 74'], tu: ['punkt', 'blatt arzt'] },
    { id: 'wahr', wann: ['merk jabo_wahr', 'nicht wahr_'], tu: ['merk wahr_', 'echt44', 'fort arzt', 'tipp echt', 'sag arzt44c Fahren Sie langsam. Jedes Loch ist ein Schrei.'] }, { id: 'voll', wann: ['merk jabo_vorbei', 'nicht voll_'], tu: ['merk voll_', 'stell44 arzt44c 640 1556', 'sag arzt44c Name! Ihr Name, Herr Hauptmann!'] },
    { id: 'heu', wann: ['seit mitte 1', 'oben 1420'], tu: ['sag grischa44 Rechts noch eine Scheune. Dann lange nichts.'] }, { id: 'nichts', wann: ['seit mitte 1', 'oben 1010'], tu: ['luft44 6 9 2 3 .16'] },
    /* ----- rechts: hinunter zum Fluss ----- */
    { id: 'rechts', wann: ['seit mitte .5', 'oben 66'], tu: ['spaet44 Halb acht, der Wald über der Seine', 'luft44 aus', 'wagen44 1170 3390 -90', 'merk wald_', 'rein schlange', 'rein kai', 'fort familie', 'fort arzt', 'ziel Durch den Wald, hinunter zur Fähre', 'ende 1170,350 bis zur Fähre', 'punkt'] },
    { id: 'rechts2', wann: ['seit rechts 3'], tu: ['luft44 8 12 2 2 .08', 'sag puetz44 Da steht alles. Links vorbei, sonst stehen wir morgen noch.'] },
    { id: 'sanka', wann: ['nah 1230 2130 150'], tu: ['sag schlange44 Das war einer mit Kreuz. Mit einem richtigen. Die schießen jetzt auf alles.'] }, { id: 'sanka2', wann: ['seit sanka 3.4', 'merk jabo_kreuz', 'nicht jabo_wahr'], tu: ['sag grischa44 Warum glauben sie nicht mehr? … Ach so.'] },
    { id: 'kurz', wann: ['war kurz44'], tu: ['sag grischa44 Er hat aufgehört. Mitten im Schießen hat er aufgehört.'] },
    { id: 'hang', wann: ['seit rechts 1', 'oben 1660'], tu: ['punkt', 'luft44 6 9 3 3 .2', 'sag grischa44 Gleich kommt Hang. Kein Baum. Oben sind drei Stück.', 'tipp hang'] },
    { id: 'kai', wann: ['nah 1170 350 80', 'nicht kai_'], tu: ['merk kai_', 'dreht44', 'blatt faehre'] },
    { id: 'hinueber', wann: ['merk jabo_wahr', 'merk kai_', 'seit kai .1'], tu: ['luft44 aus', 'echt44', 'sag gend44 Tragen zuerst! Fahren, fahren, fahren!'] }, { id: 'hinueber2', wann: ['seit hinueber 2.6'], tu: ['aus faehre'] },
    { id: 'warten', wann: ['merk jabo_schlange', 'seit kai .1'], tu: ['spaet44 Ihr wartet auf die Nacht', 'wagen44 1044 610 -90', 'ziel Warten, bis es dunkel ist', 'ende 1044,610 bis unter die Kastanien', 'luft44 3 4 2 2 .3'] },
    { id: 'warten2', wann: ['seit warten 3.4'], tu: ['kommt44', 'sag grischa44 Sie kommen für die Fähre. Nicht für uns. Aber sie kommen.', 'tipp warten'] }, { id: 'warten3', wann: ['seit warten 9'], tu: ['sturz44'] }, { id: 'warten4', wann: ['seit warten 24'], tu: ['kommt44'] },
    { id: 'warten5', wann: ['seit warten 46', 'frei44'], tu: ['luft44 aus', 'aus faehre'] }, { id: 'warten6', wann: ['seit warten 62'], tu: ['aus faehre'] },
    { id: 'brennt', wann: ['brennt44'], tu: ['luft44 aus', 'ziel Weg vom Wagen', 'sag puetz44 Weg da! Der Tank! Weg!'] }, { id: 'brennt2', wann: ['seit brennt 3.6'], tu: ['aus zufuss'] },
  ],
  tipps: {
    fahren: ['Linker Daumen: lenken und Gas geben. Je weiter gezogen, desto schneller, und desto mehr Staub. Nach hinten gezogen setzt der Wagen zurück.', 'W A S D: lenken und Gas geben, mit Umschalt schneller. Je schneller, desto mehr Staub.'],
    zweige: ['Unter Bäumen sieht euch keiner. Im Freien sieht man zuerst den Staub, dann die Bewegung.', 'Unter Bäumen sieht euch keiner. Im Freien sieht man zuerst den Staub, dann die Bewegung.'],
    kreuz: ['Ein Kreuz hilft nur, wenn es jemand lesen kann: Stürzt einer, dann im Freien stehen bleiben. Unter Bäumen liest er nichts.', 'Ein Kreuz hilft nur, wenn es jemand lesen kann: Stürzt einer, dann im Freien stehen bleiben. Unter Bäumen liest er nichts.'],
    himmel: ['Der Kreis oben rechts ist, was Grischa hört: ihr in der Mitte, sie außen herum. Je näher, desto besser sehen sie.', 'Der Kreis oben rechts ist, was Grischa hört: ihr in der Mitte, sie außen herum. Je näher, desto besser sehen sie.'],
    sturz: ['Er zielt dorthin, wo ihr gleich sein werdet. Hart bremsen oder von der Straße. Oder RAUS, dann liegen alle im Graben.', 'Er zielt dorthin, wo ihr gleich sein werdet. Hart bremsen oder von der Straße. Oder Leertaste: alle raus in den Graben.'],
    plane: ['Zweimal hat das Kreuz geholfen. Ein drittes Mal wird es keiner glauben.', 'Zweimal hat das Kreuz geholfen. Ein drittes Mal wird es keiner glauben.'],
    hinaus: ['Weg von den Ulmen, damit sie euch sehen und nicht die da.', 'Weg von den Ulmen, damit sie euch sehen und nicht die da.'],
    wrack: ['Wer still neben einem Wrack steht, sieht von oben aus wie eines.', 'Wer still neben einem Wrack steht, sieht von oben aus wie eines.'],
    echt: ['Jetzt stimmt das Kreuz. Die Verwundeten können nicht in den Graben springen. Stürzt einer, dann steht offen und still, damit er es lesen kann.', 'Jetzt stimmt das Kreuz. Die Verwundeten können nicht in den Graben springen. Stürzt einer, dann steht offen und still, damit er es lesen kann.'],
    hang: ['Bis zu den Kastanien unten steht kein Baum mehr. Wartet am Waldrand, bis sie wegfliegen, dann Vollgas.', 'Bis zu den Kastanien unten steht kein Baum mehr. Wartet am Waldrand, bis sie wegfliegen, dann Vollgas.'],
    warten: ['Unter den Kastanien sieht man euch nicht. Aber sie treffen, was sie nicht sehen. RAUS!', 'Unter den Kastanien sieht man euch nicht. Aber sie treffen, was sie nicht sehen. Leertaste: raus!'],
  },
  ausgaenge: ['faehre', 'zufuss', 'gefangen'], ende: { y: 60, t: 'bis zum Waldrand' },
  tafel: { zufuss: ['Ausgebrannt', 'Ihr steht am Straßenrand und seht zu. Dann nimmt jeder, was er tragen kann.'], gefangen: ['Getroffen', 'Du siehst den Himmel, sehr blau und jetzt ganz leer. Jemand sagt auf Englisch, du sollst liegen bleiben.'] },
  zahlen: S => ({ heil: S.jb.heil, liegend: S.jb.lieg, treffer: S.jb.n }),
  bericht(S, w, aus) { const J = S.jb; if (J.heil >= 14) w.jabo_alle = 1; else if (J.heil < 9) w.jabo_wenige = 1; if (aus === 'faehre' && !w.jabo_wahr) w.jabo_motor = 1; if (w.jabo_wahr && J.lieg >= 6) w.jabo_leben = 1; if (J.gelesen) { if (w.jabo_wahr) w.jabo_gelesen = 1; else w.jabo_geglaubt = 1; } },
  stimmen: { grischa44: 'Grischa', puetz44: 'Pütz', winkt44: 'Am Straßenrand', alter44: 'Der alte Mann', arzt44c: 'Der Stabsarzt', schlange44: 'Aus der Schlange', gend44: 'Feldgendarm' },
  rufe: { wund44: ['puetz44: Den Reimers hat es!', 'puetz44: Verband! Wer hat Verband?', 'puetz44: Weiter! Er lebt! Weiter!'], raus44: ['puetz44: Alles raus!', 'puetz44: In den Graben!'], drauf44: ['puetz44: Alle drauf!', 'puetz44: Aufsitzen, aufsitzen!'], rempel: ['puetz44: Vorsicht, Herr Hauptmann. Den Wagen brauchen wir noch.'] },
  szenen: {
    dach: `
@ gut | puetz44 l nah reicht +eimer | grischa44 30 weit | du r nah luftwaffe
> Der Lastwagen steht unter Apfelbäumen. Auf der Ladefläche liegt ein Sternmotor, den ihr aus einem Wrack geholt habt, darauf sitzen vierzehn Mann. Zur Seine sind es dreißig Kilometer, und am Himmel ist seit dem Morgen immer jemand.
puetz44: Weiß hab ich noch. Rot auch. Damit hab ich sonst die Striche auf die Leitwerke gemalt, Herr Hauptmann. Einen für jeden.
> Gefreiter Pütz ist der Maler der Staffel. Er sieht zum Dach hinauf.
puetz44: Ein Kreis und zwei Balken, das ist in fünf Minuten trocken. Die anderen machen es auch.
?? Unter einem roten Kreuz dürfen nur Verwundete fahren. Ihr habt keinen einzigen. Was kommt auf das Dach?
? Ein rotes Kreuz. {jabo_kreuz}
?> Er malt es sehr ordentlich, mit einer Schnur als Zirkel. Keiner der vierzehn sagt etwas dazu. Einer hält ihm den Eimer.
? Zweige, so viel draufgeht. {jabo_zweige}
?> Ihr schneidet halbe Apfelbäume ab, mit den Äpfeln daran. Der Bauer steht in der Tür und zählt die Äste. Pütz schraubt den Deckel wieder auf die Farbe und sieht fast erleichtert aus.`,
    ulmen: `
@ dorf | handwagen 78 86 s110 | alter44 l nah | frau 26 weit | kind 34 weit | kind 40 weit | du r nah luftwaffe
> Unter den Ulmen steht schon jemand: ein Karren mit Matratzen, ein alter Mann, eine Frau, drei Kinder. Der Alte sieht nicht dich an. Er sieht in den Himmel und dann auf euren Lastwagen.
alter44: Monsieur. Partez, je vous en prie. Sie suchen nicht uns.
{wenn loire_}> Du kennst das. Vor vier Jahren hast du selbst auf so einer Straße gelegen, zwischen solchen Karren.
{wenn oben_}> Du kennst das. Vor vier Jahren bist du über so eine Straße geflogen, und unten standen solche Karren.
?? Unter diesen Bäumen ist Platz für beide. Aber wo ihr steht, wird geschossen. Was tust du?
? Wieder hinausfahren, in die Sonne. {jabo_hinaus}
?> Du legst den Gang ein. Auf der Ladefläche sagt keiner etwas. Das kleinste Kind winkt, weil es noch bei jedem Auto winkt.
? Stehen bleiben und den Motor abstellen. {jabo_geblieben}
?> Der Alte sieht dich noch eine Weile an. Dann nimmt er das Pferd am Halfter und versucht zu wenden. Der Karren ist lang, und der Weg ist schmal.`,
    arzt: `
@ dorf | handwagen 30 84 s130 | arzt44c l nah hebt | landser 30 weit liegt verband | landser 42 weit liegt verband | du r nah luftwaffe
> An der Kreuzung steht ein Stabsarzt mitten auf der Straße, beide Arme oben. Hinter ihm ein Heuwagen ohne Pferde, darauf liegen acht Mann unter Decken.
{wenn jabo_kreuz}arzt44c: Endlich! Ich habe seit Mittwoch keinen Sanka mehr gesehen. Acht Liegende, zwei davon müssen heute noch auf den Tisch.
{wenn jabo_kreuz}> Er geht um den Wagen herum und hebt die Plane. Er sieht vierzehn gesunde Männer und einen Flugmotor. Er lässt die Plane wieder fallen, ganz vorsichtig, als wäre jemand dahinter eingeschlafen.
{wenn !jabo_kreuz}arzt44c: Halten Sie. Bitte. Acht Liegende, zwei davon müssen heute noch auf den Tisch. Ich habe seit Mittwoch keinen Sanka mehr gesehen, und wenn, dann saßen Leute mit Gewehren darin.
> Für acht Tragen müsste der Motor herunter, und die Hälfte von euch müsste laufen. Auf dem Zettel an der Kiste steht: Rückführung unbedingt.
?? Er sieht auf die Uhr, nicht auf dich. Was tust du?
? „Motor runter. Sieben Mann gehen zu Fuß.“ {jabo_wahr}
?> Der Motor fällt in den Graben und bleibt liegen wie ein totes Tier. [jabo_kreuz ? Pütz sieht zum Dach hinauf. „Na also“, sagt er, „jetzt stimmt es wenigstens.“ | Für das Kreuz nimmt der Arzt zwei Bettlaken und eine Flasche Jod. Es wird mehr braun als rot, aber es ist ein Kreuz.]
? „Wir haben Befehl. Wir sind voll.“ {jabo_vorbei}
?> Er tritt zur Seite und nimmt dabei die Hacken zusammen, so genau, dass es keine Höflichkeit ist. Im Spiegel siehst du ihn noch lange. Er schreibt sich etwas auf den Ärmel.`,
    faehre: `
@ hafen abend rauch | gend44 l nah helm | boot 70 80 s120 | landser 34 weit | landser 44 weit liegt verband | du r nah luftwaffe
> Die Fähre ist ein Kahn mit einer Rampe. Davor stehen zweihundert Wagen und zwei Feldgendarmen mit blanken Blechschildern vor der Brust. Verwundete zuerst, dann Panzer, dann der Rest. Der Rest wartet seit gestern.
{wenn !jabo_wahr}-> pruefen
gend44: Sanka! Durchlassen! Macht Platz, ihr Hammel!
> Er hebt die Plane, sieht hinein und lässt sie wieder los. Dann legt er zwei Finger an den Helm. Er meint nicht dich.
-> ende
:pruefen
{wenn jabo_kreuz}gend44: Plane auf.
{wenn jabo_kreuz}> Er leuchtet hinein. Dann leuchtet er dir ins Gesicht. „Der vierte heute“, sagt er. „Dafür gibt es ein Kriegsgericht. Wenn es noch eines gäbe.“
{wenn !jabo_kreuz}gend44: Was haben Sie da? Einen Motor? Hinten anstellen. Morgen, übermorgen.
> Neben der Rampe liegen acht Mann auf Türen, die jemand aus einem Haus gehoben hat. Bei ihnen steht keiner.
?? Mit denen auf der Ladefläche wärt ihr in fünf Minuten drüben. Der Motor müsste ins Wasser. Was tust du?
? „Motor in die Seine. Nehmt die Türen gleich mit.“ {jabo_wahr}
?> Es gibt einen großen Platsch, und irgendwo lacht einer. Die acht sind schwerer als der Motor, sagt Pütz, obwohl das nicht stimmen kann. Eine Tür hat noch die Klinke.
? Mit dem Motor in der Schlange warten, bis es dunkel ist. {jabo_schlange}
?> Ihr stellt euch unter die Kastanien am Hang. Von dort sieht man die acht auf ihren Türen, solange das Licht reicht.`,
  },
  fuer: L => ({ ...L.wenn('strasse_fuhre | strasse_lustig | strasse_ohne | strasse_wasser') ? { loire_: 1 } : L.wenn('strasse_schuss | strasse_nein | strasse_quer | strasse_drueber | strasse_gemeldet') ? { oben_: 1 } : {} }),
};

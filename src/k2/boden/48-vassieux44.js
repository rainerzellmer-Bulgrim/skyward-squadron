/* ===== Einsatz „Die Falschen“, Vassieux-en-Vercors, 21. und 23. Juli 1944 =====
   Belegt (Wikipedia „Battle of Vercors“, nach den Tagesmeldungen des Oberbefehlshabers West und Peter Lieb): Am 21. Juli 1944 schleppten Do 17 von Lyon-Bron 22 Lastensegler DFS 230 auf die Hochebene, in jedem ein Pilot und neun Mann, zusammen etwa 200.
   Zwei Segler zerbrachen, acht landeten zu weit weg, die erste Welle war etwa hundert Mann stark. Die Maquisards hatten auf Hilfe der Alliierten gewartet und am Feld gearbeitet. In den Wochen danach starben 659 Kämpfer und 201 Einwohner.
   Die Hochebene ist aus Kalk, Wasser gibt es kaum. Die Deutschen besetzten die Quellen und lauerten denen auf, die trinken wollten.
   53 afrikanische Soldaten waren am 23. Juni aus der Kaserne La Doua in Lyon befreit worden und kämpften mit (defense.gouv.fr).
   Erfunden: alle Namen, die achtzehn Leute hier, die Parole, der Posten Erwin, Hannes’ Weg. Das Feld ist auf ein paar hundert Schritte zusammengerückt, gezeigt werden vier Segler von zweiundzwanzig.
   Kräfte: 18 Leute ohne Ahnung und Hannes mit einer Sten gegen drei Trupps zu fünf. Kämpfen kann man, gewinnen nicht. Nachts am Trog zwei Posten, eine Streife zu zweit, einer auf dem Rückweg.
   Zwei Teile: oben auf der Karte der Wald in der Nacht zum 24. Juli, unten das Feld am Morgen des 21. */
const TANNE44 = [[70, 1130], [180, 1080], [300, 1150], [820, 1120], [900, 1060], [700, 1160], [90, 970], [230, 930], [380, 990], [620, 1000], [760, 960], [930, 900], [60, 840], [190, 790], [330, 850], [470, 800], [640, 850], [800, 800], [900, 740], [120, 660], [270, 690], [700, 690], [840, 620], [60, 540], [200, 560], [330, 600], [650, 560], [930, 500], [110, 420], [260, 440], [400, 470], [560, 430], [820, 420], [60, 300], [190, 290], [330, 330], [470, 270], [90, 160], [240, 140], [400, 130], [540, 160], [930, 200], [920, 330]];
const RAND44 = [[60, 1330], [170, 1300], [290, 1340], [400, 1296], [610, 1300], [720, 1340], [830, 1300], [930, 1330], [110, 1250], [240, 1246], [350, 1254], [660, 1250], [790, 1246], [900, 1256]];
const fj44_ = (x, y, a, o = {}) => ({ waffe: 'mp44_', tracht: 'fj44', x, y, a, mut: 1.1, ...o }), jg44_ = (x, y, a, o = {}) => ({ waffe: 'k98', tracht: 'jaeger44', x, y, a, mut: 1, ...o });
EINSAETZE.vassieux44 = {
  id: 'vassieux44', name: 'Die Falschen', ort: 'Vassieux-en-Vercors', wann: '21. Juli 1944, am Morgen', mond: [.78, .84, 200], tag: 1, sonne: 1, tarn: 1, scharf: .7, schwer: 'wund', laut: '',
  zonen: [[0, 0, 1000, 1200], [0, 1220, 1000, 2520]],
  stimmen: { bastien: ['Bastien'], wz2: ['An der Walze'], wz3: ['An der Walze'], wz4: ['An der Walze'], jeannot: ['Jeannot'], st2: ['Ein Student'], st3: ['Ein Student'], st4: ['Ein Student'], diop44: ['Sergeant Diop'], odette: ['Odette'], ku2: ['Am Suppenwagen'], ku3: ['Am Suppenwagen'], marcel: ['Marcel'], tu2: ['Am Landezeichen'], tu3: ['Am Landezeichen'], feld44: ['Der Feldwebel'], erwin: ['Der Junge'] },
  warnen: {
    tuch: [[560, 1560, 720, 1596], [626, 1520, 654, 1690]],
    nacht: 'nacht_', lager: [[420, 1106, .4], [470, 1140, 2.6], [380, 1150, 1.2], [560, 1130, 3.4], [520, 1090, .2], [600, 1090, 2]],
    gruppen: [
      { id: 'walze', glaube: 3, leute: [{ id: 'bastien', tracht: 'maqui44', x: 470, y: 2252, a: -1.4 }, { id: 'wz2', tracht: 'maqui44b', x: 530, y: 2256, a: -1.7 }, { id: 'wz3', tracht: 'maqui44c', x: 446, y: 2196, a: 0 }, { id: 'wz4', tracht: 'maqui44', x: 556, y: 2190, a: 3 }], weg: [[560, 1980], [560, 1640], [500, 1400], [500, 1236]], lacht: ['Die Amerikaner! Endlich!', 'Ja, ja! Wink mit, Hannes!'], glaubt: 'Merde. In den Wald!' },
      { id: 'stein', glaube: 3, leute: [{ id: 'jeannot', tracht: 'maqui44b', x: 246, y: 2010, a: .6 }, { id: 'st2', tracht: 'maqui44c', x: 300, y: 2040, a: 2.4 }, { id: 'st3', tracht: 'maqui44', x: 222, y: 2070, a: -.6 }, { id: 'st4', tracht: 'maqui44b', x: 316, y: 1976, a: 2 }], weg: [[300, 1840], [330, 1600], [480, 1400], [500, 1236]], lacht: ['Sie winken zurück, schau!', 'Das sind Waco, die kenne ich!'], glaubt: 'Balkenkreuze! Lauft!' },
      { id: 'diop', glaube: 1, leute: [{ id: 'diop44', tracht: 'tirail44', x: 772, y: 1960, a: 2.6 }, { id: 'di2', tracht: 'tirail44', x: 820, y: 1986, a: 3 }, { id: 'di3', tracht: 'tirail44b', x: 744, y: 2016, a: .4 }, { id: 'di4', tracht: 'tirail44', x: 836, y: 1930, a: 2.2 }], weg: [[770, 1760], [700, 1560], [520, 1400], [500, 1236]], lacht: ['Wie bitte?'], glaubt: 'Verstanden. Ihr da, mir nach!' },
      { id: 'kueche', glaube: 3, leute: [{ id: 'odette', tracht: 'odette44', x: 172, y: 1702, a: .2 }, { id: 'ku2', tracht: 'maqui44c', x: 130, y: 1660, a: .8 }, { id: 'ku3', tracht: 'maqui44b', x: 214, y: 1650, a: 2 }], weg: [[270, 1580], [296, 1396], [480, 1330], [500, 1236]], lacht: ['Holt die guten Becher!', 'Für die reicht die Suppe nie!'], glaubt: 'Lass den Topf! Lass ihn!' },
      { id: 'tuch', glaube: 4, leute: [{ id: 'marcel', tracht: 'marcel44', x: 640, y: 1610, a: 1.6, sicher: 1 }, { id: 'tu2', tracht: 'maqui44', x: 690, y: 1640, a: 2.6 }, { id: 'tu3', tracht: 'maqui44b', x: 594, y: 1636, a: .6 }], weg: [[600, 1500], [520, 1390], [500, 1236]], lacht: ['Hilf mit, zieh das Tuch glatt!', 'Sechs Wochen warten wir, Hannes!'], glaubt: 'Du hast recht. Mon Dieu, du hast recht.' },
    ],
    segler: [{ id: 'a', x: 500, y: 1980, a: .05, t: 22, trupp: 'erste' }, { id: 'b', x: 250, y: 1860, a: .16, t: 27, trupp: 'zweite' }, { id: 'c', x: 850, y: 1760, a: -.2, t: 31, bruch: 1 }, { id: 'd', x: 660, y: 1790, a: -.08, t: 35, trupp: 'dritte' }],
  },
  karte: {
    w: 1000, h: 2520, saat: 7214, wellen: [[210, 5], [70, 2], [21, .7]], wiese: [[0, 0, 1000, 2520]], weg: [[430, 1500, 586, 2520]], tannen: [...TANNE44, ...RAND44].map(([x, y], i) => [x, y, i]),
    trichter: [[340, 2180, 34, 11], [700, 2100, 36, 12], [380, 1760, 34, 11], [800, 1640, 34, 11], [120, 1900, 32, 10], [600, 2340, 34, 11]],
    graben: [{ p: [[730, 1986], [800, 1956], [880, 1960]], b: 26, t: 16, wall: 5 }],
    kasten: [
      [468, 2206, 532, 2246, 20, 'walze44'], [262, 1996, 292, 2030, 10, 'karren44'], [186, 2030, 220, 2060, 8, 'steine44'], [320, 2020, 356, 2052, 8, 'steine44'], [146, 1612, 200, 1684, 20, 'kueche44'],
      [0, 1430, 250, 1440, 14, 'trocken41'], [340, 1430, 430, 1440, 14, 'trocken41'], [580, 1430, 760, 1440, 14, 'trocken41'], [860, 1430, 1000, 1440, 14, 'trocken41'], [40, 1790, 50, 1990, 14, 'trocken41'], [920, 1700, 930, 1900, 14, 'trocken41'], [0, 2300, 200, 2310, 14, 'trocken41'], [780, 2280, 1000, 2290, 14, 'trocken41'],
      /* Der Wald: die Hütte, der Trog, Felsen, dazwischen der Durchgang */
      [572, 2106, 596, 2114, 24, 'gong44'], [600, 60, 760, 180, 54, 'huette41'], [778, 210, 836, 240, 14, 'trog44'], [300, 730, 430, 770, 34, 'fels44'], [540, 720, 660, 764, 34, 'fels44'], [0, 740, 40, 790, 34, 'fels44'], [880, 330, 960, 380, 34, 'fels44'], [440, 340, 520, 380, 26, 'fels44'], [140, 480, 210, 520, 26, 'fels44'], [740, 900, 810, 940, 26, 'fels44'],
    ],
  },
  held: { x: 640, y: 2080, a: -1.57, tracht: 'held44m', waffe: 'sten44', mag: 28, vorrat: 28, verband: 1, granaten: 0, druck: 0, liegt: 0, lage: 'steht' },
  ruf: { knopf: 'WARNEN', worte: ['Das sind Deutsche!', 'In den Wald! Los!', 'Planeurs allemands!', 'Das sind die Falschen!'], r: 206, arg: 0, fremd: [], wenn: 'nicht nacht_' },
  arbeit: [
    { id: 'schiene', x: 584, y: 2122, r: 40, dauer: 2, takt: .5, laut: 0, knopf: 'ALARM', b: 'klopfen', wenn: 'nicht nacht_' },
    { id: 'horch', x: 582, y: 150, r: 34, dauer: 9, takt: 3, laut: 0, flach: 1, knopf: 'ZUHÖREN', b: 'horchen', wenn: 'merk nacht_' },
    { id: 'trog1', x: 852, y: 224, r: 30, dauer: 3.4, takt: 1, laut: 46, flach: 1, knopf: 'FLASCHEN FÜLLEN', b: 'eimer', wenn: 'merk nacht_ & nicht halb_ & nicht voll_' }, { id: 'trog2', x: 852, y: 224, r: 30, dauer: 3.4, takt: 1, laut: 46, flach: 1, knopf: 'GANZ FÜLLEN', b: 'eimer', wenn: 'merk halb_' },
    { id: 'fels1', x: 922, y: 396, r: 34, dauer: 8, takt: 2, laut: 0, flach: 1, knopf: 'TROPFEN SAMMELN', b: 'eimer', wenn: 'merk nacht_ & nicht halb_ & nicht voll_' }, { id: 'fels2', x: 922, y: 396, r: 34, dauer: 8, takt: 2, laut: 0, flach: 1, knopf: 'GANZ FÜLLEN', b: 'eimer', wenn: 'merk halb_' },
  ],
  dinge: [{ art: 'magazin', x: 880, y: 2080, n: 28, t: 'Ein volles Magazin für die Sten, in Wachspapier' }, { art: 'verband', x: 330, y: 1480, n: 1, t: 'Ein Verbandpäckchen, amerikanisch, vom Abwurf am vierzehnten Juli' }], gruppen: {},
  trupps: {
    erste: [fj44_(462, 1950, -2.4, { pfad: [[360, 1880, 2], [330, 1640, 2]] }), fj44_(540, 1950, -.6, { waffe: 'fg44', pfad: [[620, 1840, 2], [560, 1600, 3]] }), fj44_(466, 2010, 2.6, { pfad: [[380, 2100, 3], [470, 2300, 3]] }), fj44_(536, 2020, .6, { tracht: 'fj44b', pfad: [[650, 2080, 2], [780, 2040, 3]] }), fj44_(500, 1870, -1.57, { pfad: [[500, 1700, 2], [480, 1520, 4]] })],
    zweite: [fj44_(214, 1830, 3, { pfad: [[150, 1740, 3], [240, 1540, 3]] }), fj44_(290, 1830, 0, { waffe: 'fg44', pfad: [[340, 1700, 2], [360, 1500, 4]] }), fj44_(220, 1890, 2.4, { tracht: 'fj44b', pfad: [[240, 2040, 3]] }), fj44_(290, 1900, .4, { pfad: [[380, 1960, 3], [420, 1700, 3]] })],
    dritte: [fj44_(622, 1760, 3, { pfad: [[560, 1560, 3], [470, 1480, 4]] }), fj44_(700, 1760, 0, { waffe: 'fg44', pfad: [[760, 1560, 3]] }), fj44_(626, 1820, 2.6, { tracht: 'fj44b', pfad: [[560, 1900, 3]] }), fj44_(700, 1820, .5, { pfad: [[800, 1880, 3]] })],
    trog: [jg44_(742, 268, 2.2, { id: 'erwin', fix: 1, schwenk: .5, bleibt: 1 }), jg44_(712, 212, 1.8, { id: 'feld44', fix: 1, schwenk: .6, bleibt: 1, tracht: 'jaeger44b' })],
    streife: [jg44_(420, 640, 0, { pfad: [[480, 640, 2], [700, 620, 3], [600, 480, 3], [300, 500, 2], [240, 640, 2], [430, 650, 4]] }), jg44_(390, 660, 0, { tracht: 'jaeger44b', pfad: [[452, 660, 2], [670, 640, 3], [570, 500, 3], [330, 520, 2], [262, 660, 2], [400, 668, 4]] })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['ziel Das sind nicht die Amerikaner. Warn sie', 'ende 1250 bis zum Wald', 'segler44', 'sag held Diese Flügel kenne ich. Das sind DFS. Das sind Deutsche.', 'tipp warnen'] },
    { id: 's2', wann: ['seit start 6'], tu: ['tipp nah'] }, { id: 'alarm', wann: ['getan schiene'], tu: ['alarm44', 'sag held Alarm! In den Wald, nicht in den Graben!'] },
    { id: 'bald', wann: ['seit start 15'], tu: ['sag held Sie klinken aus. Gleich sind sie unten.'] },
    { id: 'erst', wann: ['war erster44'], tu: ['ziel Lauf. In den Wald', 'sag held Raus aus dem Feld! Lauft!', 'tipp lauf'] },
    { id: 'marcelx', wann: ['seit erst 5', 'nicht gewarnt tuch'], tu: ['warnt tuch'] },
    { id: 'rand', wann: ['oben 1300', 'nicht nacht_'], tu: ['ziel Warte auf die anderen. Wer noch liegt, den musst du holen', 'ende 1250 am Waldrand'] },
    { id: 'wald', wann: ['oben 1300', 'feldleer 11', 'nicht nacht_'], tu: ['warnzaehlt', 'blatt wald', 'merk nacht_'] },
    { id: 'nacht', wann: ['merk nacht_'], tu: ['frieden erste', 'frieden zweite', 'frieden dritte', 'fort erste', 'fort zweite', 'fort dritte', 'mond .15', 'setz 500 1060', 'punkt', 'lagerleute', 'rein trog', 'rein streife', 'ziel Zur Quelle. Drei Feldflaschen', 'ende 852,224 zur Quelle', 'tipp nacht'] },
    { id: 'n2', wann: ['seit nacht 3'], tu: ['sag marcel Seit drei Tagen. Leck nicht an den Blättern, davon wird es schlimmer.'] },
    { id: 'n3', wann: ['nah 600 300 200'], tu: ['tipp horchen'] },
    { id: 'h1', wann: ['tut horch'], tu: ['sag feld44 Um zwei löst uns die Vierte ab. Parole ist Edelweiß.'] }, { id: 'h2', wann: ['seit h1 3.2', 'tut horch'], tu: ['sag erwin Und wenn einer kommt und nur trinken will, Herr Feldwebel?'] }, { id: 'h3', wann: ['seit h2 3', 'tut horch'], tu: ['sag feld44 Dann lässt du ihn trinken. Dann zielst du besser.'] },
    { id: 'h4', wann: ['getan horch'], tu: ['merk parole_', 'sag held Edelweiß. Das ist meine Sprache. Hier oben hilft sie mir zum ersten Mal.', 'tipp fels'] },
    { id: 'f1', wann: ['getan trog1'], tu: ['merk halb_', 'tipp halb'] }, { id: 'f2', wann: ['getan fels1'], tu: ['merk halb_', 'tipp halb'] }, { id: 'f3', wann: ['getan trog2'], tu: ['vergiss halb_', 'merk voll_', 'sag held Voll bis zum Rand. Jetzt gluckert nichts mehr.'] }, { id: 'f4', wann: ['getan fels2'], tu: ['vergiss halb_', 'merk voll_', 'sag held Voll bis zum Rand. Jetzt gluckert nichts mehr.'] },
    { id: 'heim1', wann: ['merk halb_'], tu: ['merk hat_', 'ziel Zurück zu den anderen', 'ende 1080 bis zum Lager'] }, { id: 'heim2', wann: ['merk voll_'], tu: ['merk hat_', 'ziel Zurück zu den anderen', 'ende 1080 bis zum Lager'] },
    { id: 'halt', wann: ['merk hat_', 'unten 600', 'oben 760', 'ruhig'], tu: ['blatt halt'] },
    { id: 'hw', wann: ['merk lauf_'], tu: ['rein verfolger', 'jagt44 verfolger', 'vergiss lauf_'] },
    { id: 'da', wann: ['merk hat_', 'unten 1010'], tu: ['merk vassieux_wasser', 'aus heim'] }, { id: 'leer', wann: ['merk nacht_', 'seit nacht 240', 'nicht hat_'], tu: ['sag held Es wird hell. Es ist zu spät.'] }, { id: 'leer2', wann: ['seit leer 2.5'], tu: ['aus durst'] },
  ],
  tipps: {
    warnen: ['WARNEN, wo Leute stehen. Beim ersten Mal lachen sie. Ruf noch einmal, oder geh ganz nah heran, dann glauben sie dir sofort.', 'Warnen (R), wo Leute stehen. Beim ersten Mal lachen sie. Ruf noch einmal, oder geh ganz nah heran, dann glauben sie dir sofort.'],
    nah: ['An der Straße hängt eine Eisenschiene für den Fliegeralarm. Die hören alle.', 'An der Straße hängt eine Eisenschiene für den Fliegeralarm (E). Die hören alle.'],
    lauf: ['Du kannst schießen, aber es sind zu viele. Lauf zum Wald. Wer noch liegt, steht nur auf, wenn du ihn holst.', 'Du kannst schießen, aber es sind zu viele. Lauf zum Wald. Wer noch liegt, steht nur auf, wenn du ihn holst.'],
    nacht: ['Die Deutschen sitzen an der Quelle und warten auf Durstige. Leg dich hin, wo es offen ist, und lauf nicht.', 'Die Deutschen sitzen an der Quelle und warten auf Durstige. Leg dich hin (Leertaste), wo es offen ist, und lauf nicht.'],
    horchen: ['Sie reden. Links an der Hütte kannst du zuhören. Du bist der Einzige hier oben, der sie versteht.', 'Sie reden. Links an der Hütte kannst du zuhören (E). Du bist der Einzige hier oben, der sie versteht.'],
    fels: ['Am Trog sitzen zwei. Weiter unten rechts tropft es aus dem Fels. Das dauert länger, aber dort sitzt keiner.', 'Am Trog sitzen zwei. Weiter unten rechts tropft es aus dem Fels. Das dauert länger, aber dort sitzt keiner.'],
    halb: ['Halb volle Flaschen gluckern bei jedem Schritt. Füll sie ganz, oder kriech.', 'Halb volle Flaschen gluckern bei jedem Schritt. Füll sie ganz, oder kriech.'],
  },
  ausgaenge: ['heim', 'durst', 'wund'], ende: { y: 1250, t: 'bis zum Wald' },
  tafel: { wund: ['Getroffen', 'Du kommst noch bis zu den ersten Bäumen. Dann hebt dich jemand auf.'], durst: ['Es wird hell', 'Ohne Wasser kommst du zurück. Keiner sagt etwas, sie haben zu trockene Lippen dafür.'] },
  zahlen: S => ({ heil: S.wr.heil, tot: S.wr.tot }),
  bericht(S, w) { if (!S.w.nacht_) GERAETTU.warnzaehlt(S); const n = S.wr.heil; if (n >= 17) w.vassieux_alle = 1; else if (n >= 9) w.vassieux_viele = 1; else w.vassieux_wenige = 1; if (S.wr.l.some(m => m.id === 'diop44' && !m.liegt44)) w.vassieux_diop = 1; },
  rufen: { horch: ['Da war was.', 'Hast du gehört?', 'Still mal.'], alarm: ['Da! Da rennt einer!', 'Feuer!', 'Halt, stehen bleiben!'], verloren: ['Weg ist er.', 'Lass ihn, der kommt wieder. Die haben alle Durst.'], bombe: ['Deckung!'], laden: ['Magazin!'], vor: ['Links herum!', 'Deckt mich!'], unten: ['Runter!'], haende: ['Nicht schießen!'], weg: ['Zurück!'] },
  rufe: { wund: ['held: Weiter. Nicht stehen bleiben.'] },
  szenen: {
    wald: `
@ wald rauch | marcel l ruft | du r nah
> Unter den Tannen ist es dunkel wie in einem Keller. Hinter euch brennt etwas, und jemand ruft einen Namen, immer denselben.
marcel: Zählt durch. Leise.
{wenn alle_}> Siebzehn Stimmen, und dann noch eine, ganz außer Atem. Alle, die auf dem Feld waren. Marcel zählt trotzdem noch einmal, weil er es nicht glaubt.
{wenn viele_}> Die Stimmen kommen einzeln aus dem Dunkel. Es sind nicht achtzehn. Marcel fragt nicht, wer fehlt, denn er hört es.
{wenn wenige_}> Es antworten so wenige, dass Marcel denkt, sie hätten ihn nicht verstanden. Er sagt es noch einmal. Es antworten dieselben.
> Dann geht ihr tiefer in den Wald, und keiner fragt, wohin.
@ wald mondlos | marcel l sitzt muede | du r sitzt muede
> Drei Tage. Auf dem Vercors versickert jeder Regen im Kalk, und an den paar Quellen sitzen jetzt die Deutschen. Am dritten Abend sagt einer im Halbschlaf „Suppe“, und niemand lacht.
marcel: Oben bei der Schäferhütte steht ein Trog. Drei Flaschen haben wir. Du bist der Einzige, der versteht, was sie reden.`,
    halt: `
@ wald mondlos | jaeger44_ l zorn +gewehr | du r nah
jaeger44_: Halt! Parole!
> Er steht auf einmal zwischen den Stämmen, drei Schritte vor dir. Er kann höchstens neunzehn sein. Der Lauf zeigt auf deinen Bauch, und zwischen euch hängen drei Flaschen Wasser.
?? Er hat Deutsch gesprochen, und du auch, dein Leben lang. Was sagst du?
{wenn parole_}? „Edelweiß. Und schrei nicht so, Mensch, oder willst du die Franzosen wecken?“ {vassieux_parole}
{wenn parole_}?> Er nimmt den Lauf herunter. „’tschuldigung“, sagt er. „Hast du Wasser geholt?“ Du sagst ja. Es ist nicht einmal gelogen.
? „Ich hab Durst, Kamerad. Nur Durst.“ {vassieux_durst}
?> Er schweigt so lange, dass du seinen Atem zählst. „Dann geh“, sagt er schließlich. „Und komm morgen nicht wieder. Morgen steht ein anderer hier.“ Er dreht sich um, damit er dich nicht gesehen hat.
? Nichts. Du läufst. {lauf_}
?> Der erste Schuss geht in den Baum neben dir. Danach hört man nur noch dich.`,
  },
};
EINSAETZE.vassieux44.trupps.verfolger = [jg44_(486, 700, -1.2, { pfad: [[486, 900, 1], [500, 1000, 3]] }), jg44_(460, 660, -1.2, { tracht: 'jaeger44b', pfad: [[470, 860, 2]] })];

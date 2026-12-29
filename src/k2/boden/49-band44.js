/* ===== Einsatz „Weißes Band“, Oosterbeek, 25. September 1944 =====
   Belegt (Wikipedia „Battle of Arnhem“, „Operation Berlin (Arnhem)“, „Operation Pegasus“; Liberation Route „Operation Berlin“): Von rund 10.000 britischen und polnischen Soldaten, die ab dem 17. September bei Arnheim landeten, hielten am 25. noch etwa 2.500 einen Kessel um das Hotel Hartenstein.
   In der Nacht gingen sie über den Rhein zurück. Die Stiefel waren mit Stoff umwickelt, Segelflieger hatten weißes Band durch den Wald gelegt, es regnete in Strömen, die Geschütze von drüben sollten den Lärm zudecken. Pioniere aus Kanada und England holten 2.163 Briten, 160 Polen und 75 Mann vom Dorset-Regiment herüber. 95 Mann fielen, etwa 300 blieben am Nordufer zurück. Um fünf Uhr fuhr das letzte Boot.
   In der Division dienten Freiwillige aus Deutschland und Österreich, meist Juden, unter englischen Namen (Jewish Virtual Library: mindestens 26 in der 21st Independent Parachute Company; Louis Hagen aus Potsdam flog als „Lewis Haig“ einen Lastensegler).
   Im Pfarrhaus neben der alten Kirche versorgte Kate ter Horst etwa 250 Verwundete und las ihnen aus der Bibel vor.
   Erfunden: Kurt Lang, die acht Mann, der Feldwebel auf dem Tennisplatz, Tansley, der Bootsführer, die acht Plätze und Hannes’ Weg. Der Weg ist von etwa zwölfhundert auf hundertfünfzig Schritte zusammengerückt.
   Kräfte: neun müde Männer gegen einen Horchposten zu zweit, eine Streife zu dritt, zwei Mann an der Gartenmauer und zwei am Deich. Schießen hilft wenig, Reden hilft viel. */
const SPUR44 = [[540, 2700], [506, 2610], [456, 2510], [470, 2400], [556, 2300], [620, 2190], [600, 2080], [520, 2000], [430, 1930], [360, 1830], [350, 1720], [410, 1610], [510, 1530], [560, 1440], [520, 1340], [470, 1250], [470, 1130], [500, 1010]];
const WALD45 = [[640, 2600], [730, 2660], [860, 2590], [930, 2680], [400, 2480], [330, 2420], [220, 2470], [100, 2400], [560, 2480], [660, 2430], [770, 2490], [900, 2440], [380, 2320], [270, 2260], [150, 2300], [60, 2200], [480, 2240], [700, 2300], [820, 2330], [940, 2260], [520, 2140], [400, 2130], [300, 2090], [190, 2130], [90, 2040], [710, 2080], [790, 2180], [930, 2120], [640, 1960], [740, 1930], [850, 1880], [940, 1820], [300, 1960], [210, 1970], [540, 1880], [470, 1800], [620, 1790], [720, 1760], [830, 1730], [260, 1760], [160, 1820], [70, 1760], [250, 1600], [140, 1660], [470, 1700], [590, 1650], [330, 1560], [180, 1530], [60, 1580], [700, 1620], [900, 1640], [430, 1500], [630, 1540]];
const hoch44_ = (x, y, a, o = {}) => ({ waffe: 'k98', tracht: 'heer44', x, y, a, mut: 1, ...o });
EINSAETZE.band44 = {
  id: 'band44', name: 'Weißes Band', ort: 'Oosterbeek, zwischen Hotel und Rhein', wann: '25. September 1944, zehn Uhr abends', mond: [.1, .1, 1], tarn: 1, scharf: .76, schwer: 'wund', laut: '', regen: 1,
  stimmen: { kurt44: ['Kurt'], reeves: ['Reeves'], moss: ['Moss'], dai: ['Dai'], tansley: ['Tansley'], wilk: ['Wilk'], collins: ['Collins'], hobbs: ['Sergeant Hobbs'], haberl: ['Auf dem Tennisplatz', 330, 2640], funker: ['Im Pfarrgarten', 330, 1290], kanadier: ['Der Bootsführer', 470, 150] },
  band: {
    spur: SPUR44, fehlt: [[5, 7], [10, 12]], lose: [[[620, 2190], [690, 2166], [768, 2110], [822, 2050]], [[350, 1720], [296, 1668], [222, 1640]]],
    leute: [{ id: 'kurt44', tracht: 'para44k', x: 560, y: 2831, v0: 62 }, { id: 'reeves', tracht: 'para44', x: 560, y: 2856 }, { id: 'moss', tracht: 'para44b', x: 560, y: 2881 }, { id: 'dai', tracht: 'para44', x: 560, y: 2906 }, { id: 'tansley', tracht: 'para44v', x: 560, y: 2931, v0: 52 }, { id: 'wilk', tracht: 'para44p', x: 560, y: 2956 }, { id: 'collins', tracht: 'para44b', x: 560, y: 2981, v0: 57 }, { id: 'hobbs', tracht: 'para44h', x: 560, y: 3006, v0: 62 }],
    zahlen: ['One.', 'Two.', 'Three.', 'Four.', 'Five.', 'Six.', 'Seven.', 'Eight.'], blitz: [5, 11],
    antwort: ['Schrei nicht so, du Rindvieh! Oder willst du die Artillerie herlocken?', 'Zweite Kompanie, Essenholer. Und mach die Funzel aus!', 'Verwundete! Platz da, Mensch, oder trägst du sie selber?', 'Leitungstrupp. Wenn du auf mein Kabel trittst, melde ich dich.'],
    glaubt: ['’tschuldigung, Herr Feldwebel.', 'Bringt uns was mit, wenn’s warm ist.', 'Ist ja gut. Man sieht ja nichts.', 'Jawohl.'],
    linien: [{ y: 860, takt: 9.4, dauer: 1.7 }, { y: 560, takt: 10.6, dauer: 1.9 }],
    gefangene: [[150, 2590, .4], [186, 2604, 1.2], [226, 2588, 2], [268, 2606, .2], [304, 2592, 2.8], [340, 2610, 3.4], [160, 2650, 5], [204, 2664, .8], [248, 2648, 1.9], [292, 2668, 2.6], [334, 2654, 3], [172, 2712, .3], [222, 2722, 5.6], [276, 2714, 1], [326, 2726, 2.9]],
    schlange: [[250, 236, -1.4], [282, 246, -1.7], [312, 238, -1.5], [628, 240, -1.6], [660, 250, -1.4], [692, 240, -1.8], [724, 252, -1.5]],
  },
  karte: {
    w: 1000, h: 3120, saat: 4425, wellen: [[230, 4], [80, 2], [22, .6]], nachtlaub: 1, wiese: [[0, 160, 1000, 1290]], weg: [[446, 960, 520, 1330], [500, 2700, 600, 3010]], pflaster: [[0, 1330, 1000, 1384]], tannen: WALD45.map(([x, y], i) => [x, y, i]),
    laub: [[130, 1450, 64], [820, 1470, 70], [900, 1290, 60], [380, 1070, 52], [560, 1090, 46], [700, 2830, 70], [60, 2860, 66]],
    trichter: [[596, 2116, 50, 18], [556, 2052, 34, 12], [420, 1660, 44, 16], [300, 2380, 34, 12], [760, 2560, 36, 12], [620, 1010, 40, 14], [360, 930, 36, 13], [520, 790, 44, 16], [700, 740, 38, 13], [300, 700, 40, 14], [430, 620, 34, 12], [600, 470, 42, 15], [380, 420, 38, 13], [760, 400, 36, 12], [500, 330, 34, 11]],
    graben: [{ p: [[0, 700], [260, 690], [470, 704], [700, 692], [1000, 706]], b: 24, t: 13, wall: 3 }],
    wasser: [[0, 0, 1000, 170]],
    kasten: [
      [250, 3020, 760, 3120, 60, 'hotel44'], [112, 2552, 398, 2558, 9, 'masche44'], [112, 2768, 398, 2774, 9, 'masche44'], [112, 2558, 118, 2768, 9, 'masche44'], [392, 2558, 398, 2768, 9, 'masche44'], [640, 2880, 712, 2924, 22, 'jeep44'],
      [96, 1110, 316, 1274, 56, 'pfarr44'], [640, 1070, 850, 1220, 60, 'kirche44'], [676, 1220, 744, 1290, 90, 'turm44'], [330, 1296, 440, 1306, 16, 'hecke'], [560, 1296, 660, 1306, 16, 'hecke'], [640, 1404, 900, 1414, 18, 'gmauer44'], [60, 1404, 380, 1414, 18, 'gmauer44'],
      [150, 1040, 158, 1090, 10, 'hecke'], [0, 1020, 340, 1030, 14, 'hecke'], [640, 1020, 1000, 1030, 14, 'hecke'], [120, 760, 134, 774, 26, 'weide44'], [880, 780, 894, 794, 26, 'weide44'], [620, 650, 634, 664, 26, 'weide44'], [200, 480, 214, 494, 26, 'weide44'], [840, 330, 854, 344, 26, 'weide44'], [90, 300, 104, 314, 26, 'weide44'],
    ],
  },
  lampen: [[326, 1236, 14, .5, 120, 1]],
  leucht: { takt: [13, 21], alarm: [5, 8], b: 60, d: 2400 }, stoer: { y0: 380, y1: 900, takt: [14, 23] },
  held: { x: 560, y: 2806, a: -1.57, tracht: 'held44p', waffe: 'sten44', mag: 28, vorrat: 0, verband: 1, granaten: 0, druck: 0, liegt: 0, lage: 'steht' },
  arbeit: [{ id: 'boot', x: 470, y: 196, r: 54, dauer: 1.6, takt: .6, laut: 0, flach: 1, knopf: 'INS BOOT', b: 'boot', wenn: 'merk bootda_' }],
  dinge: [{ art: 'verband', x: 240, y: 1644, n: 1, t: 'Hier ist das Band zu Ende. Es hing nur im Busch. Darunter liegt ein Verbandpäckchen' }], gruppen: {},
  trupps: {
    horch: [hoch44_(884, 1986, 2.7, { fix: 1, bleibt: 1, schwenk: .8 }), hoch44_(910, 2016, 2.9, { fix: 1, bleibt: 1, schwenk: .5, tracht: 'heer44b' })],
    streife: [hoch44_(80, 1880, 0, { waffe: 'mp44_', rund: 1, pfad: [[300, 1884, 1], [470, 1880, 2.4], [760, 1836, 3], [950, 1800, 2], [760, 1840, 1], [440, 1890, 3], [90, 1880, 5]] }), hoch44_(56, 1896, 0, { tracht: 'heer44b', rund: 1, pfad: [[276, 1902, 1], [446, 1898, 2.4], [736, 1854, 3], [926, 1818, 2], [784, 1858, 1], [464, 1908, 3], [66, 1896, 5]] }), hoch44_(34, 1876, 0, { rund: 1, pfad: [[254, 1880, 1], [424, 1876, 2.4], [714, 1832, 3], [904, 1796, 2], [806, 1836, 1], [486, 1886, 3], [44, 1876, 5]] })],
    zaun: [hoch44_(60, 2500, 0, { waffe: 'mp44_', pfad: [[250, 2510, 1], [430, 2470, 4], [540, 2400, 3], [260, 2380, 2], [60, 2360, 9]] }), hoch44_(36, 2516, 0, { tracht: 'heer44b', pfad: [[226, 2526, 1], [406, 2486, 4], [516, 2416, 3], [240, 2396, 2], [40, 2370, 9]] })],
    mauer: [hoch44_(626, 1436, 2.7, { fix: 1, schwenk: .7 }), hoch44_(652, 1456, 3, { fix: 1, schwenk: .6, tracht: 'heer44b' })],
    deich: [hoch44_(960, 650, 3.14, { waffe: 'mp44_', rund: 1, pfad: [[660, 640, 4], [960, 640, 9]] }), hoch44_(976, 668, 3.14, { tracht: 'heer44b', rund: 1, pfad: [[684, 656, 4], [980, 656, 9]] })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['ziel Zum Tennisplatz, dort fängt das Band an', 'ende 540,2700 zum Band', 'rein horch', 'rein mauer', 'sag hobbs Jeder hält den Vordermann am Kittel. Wer loslässt, ist weg.', 'tipp reihe'] },
    { id: 's2', wann: ['seit start 4.5'], tu: ['sag kurt44 Ick hab Ihren Kittel. Gehn Sie nich so schnell, sonst hab ick nur noch den Kittel.'] },
    { id: 'platz', wann: ['oben 2744'], tu: ['blatt tennis'] },
    { id: 'verrat', wann: ['merk band_luege'], tu: ['rein zaun', 'sag haberl Die hauen ab! Die Tommys hauen ab!'] }, { id: 'husten', wann: ['merk band_wahr'], tu: ['husten44'] },
    { id: 'band', wann: ['seit platz .5'], tu: ['ziel Dem weißen Band nach, bis zum Fluss', 'ende 180 bis zum Rhein', 'tipp band'] },
    { id: 'ein1', wann: ['oben 2470'], tu: ['granate 700 2400', 'tipp licht'] }, { id: 'ein2', wann: ['seit ein1 2.6'], tu: ['reisst44 6'] }, { id: 'ein3', wann: ['seit ein1 6'], tu: ['sag kurt44 Zählen Sie mal durch. Ick spür da hinten nüscht mehr.', 'tipp zaehlen'] },
    { id: 'riss', wann: ['oben 2210'], tu: ['punkt', 'sag held Hier ist es zerrissen.', 'tipp lose'] }, { id: 'str', wann: ['oben 2140'], tu: ['rein streife'] },
    { id: 'frag', wann: ['war werda'], tu: ['tipp werda'] },
    { id: 'wald2', wann: ['oben 1700'], tu: ['sag kurt44 Schon wieder ab, das Ding.'] },
    { id: 'str2', wann: ['oben 1500'], tu: ['punkt', 'sag reeves Voices. Ahead, right.'] }, { id: 'str3', wann: ['oben 1500', 'nah 620 1450 190'], tu: ['sag kurt44 An der Mauer. Zwei. Die reden über Kartoffeln.'] },
    { id: 'hausa', wann: ['oben 1326', 'dabei44 tansley'], tu: ['merk tansley_', 'blatt haus', 'punkt'] }, { id: 'hausb', wann: ['oben 1326', 'nicht tansley_', 'nicht band_haus'], tu: ['blatt haus', 'punkt'] },
    { id: 'hausw', wann: ['merk band_haus'], tu: ['laesst44 tansley', 'vergiss tansley_'] },
    { id: 'wiese', wann: ['oben 1010'], tu: ['linien44 an', 'stoer an', 'rein deich', 'punkt', 'ziel Über die Wiese zum Fluss', 'tipp linie'] },
    { id: 'ufer', wann: ['oben 300'], tu: ['ziel Hinlegen und auf ein Boot warten', 'boot44 470 150', 'sag held Hinlegen. Und keiner drängelt.'] },
    { id: 'boot', wann: ['war bootda'], tu: ['merk bootda_', 'ziel Ein Boot. Hast du alle?', 'ende 470,190 zum Boot', 'sag kanadier Evening, gents. Mind the paint.', 'tipp boot'] },
    { id: 'eile', wann: ['seit boot 70', 'nicht ufer_'], tu: ['sag kanadier Ten seconds, then I’m off!'] }, { id: 'weg', wann: ['seit boot 88', 'nicht ufer_'], tu: ['merk band_spaet', 'aus bleibt'] },
    { id: 'rein', wann: ['getan boot'], tu: ['merk ufer_', 'bandzaehlt', 'blatt ufer'] },
    { id: 'fertig', wann: ['seit rein .4', 'merk band_platz'], tu: ['aus bleibt'] }, { id: 'fertig2', wann: ['seit rein .4', 'nicht band_platz'], tu: ['aus heim'] },
    { id: 'hell', wann: ['seit start 500', 'nicht bootda_'], tu: ['merk band_spaet', 'sag held Fünf Uhr. Das war das letzte.'] }, { id: 'hell2', wann: ['seit hell 3'], tu: ['aus bleibt'] },
  ],
  tipps: {
    reihe: ['Acht Mann hängen hinter dir. Geh langsam. Wenn du rennst, reißt die Reihe.', 'Acht Mann hängen hinter dir. Geh langsam. Wenn du rennst (Umschalt), reißt die Reihe.'],
    band: ['Man sieht das Band nur aus der Nähe, oder wenn drüben die Geschütze leuchten.', 'Man sieht das Band nur aus der Nähe, oder wenn drüben die Geschütze leuchten.'],
    licht: ['Steigt eine Leuchtkugel, dann bleib stehen. Wer sich nicht rührt, ist ein Baum.', 'Steigt eine Leuchtkugel, dann bleib stehen. Wer sich nicht rührt, ist ein Baum.'],
    zaehlen: ['ZÄHLEN geht flüsternd nach hinten. Hört es zu früh auf, dann geh zurück. Sie stehen noch dort, wo sie losgelassen haben.', 'Zählen (F) geht flüsternd nach hinten. Hört es zu früh auf, dann geh zurück. Sie stehen noch dort, wo sie losgelassen haben.'],
    lose: ['Das eine Ende weht im Wind, das hat die Granate weggeworfen. Such das, das ruhig am Boden liegt.', 'Das eine Ende weht im Wind, das hat die Granate weggeworfen. Such das, das ruhig am Boden liegt.'],
    werda: ['ANTWORTE, schnell. Du bist der Einzige, der es ohne Akzent kann.', 'Antworte (R), schnell. Du bist der Einzige, der es ohne Akzent kann.'],
    linie: ['Geh los, wenn die Garbe gerade vorbei ist. Wer liegt, über den geht sie weg.', 'Geh los, wenn die Garbe gerade vorbei ist. Wer liegt (Leertaste), über den geht sie weg.'],
    boot: ['Zähl noch einmal, bevor du einsteigst. Lange wartet er nicht.', 'Zähl noch einmal (F), bevor du einsteigst (E). Lange wartet er nicht.'],
  },
  ausgaenge: ['heim', 'bleibt', 'wund'], ende: { y: 2700, t: 'zum Band' },
  tafel: { wund: ['Getroffen', 'Jemand fasst dich unter den Armen und hält dir den Mund zu. Du hast auf Deutsch geschrien.'], bleibt: ['Kein Boot mehr', 'Der Motor wird leiser. Dann hört man nur noch den Regen auf dem Wasser.'] },
  zahlen: S => ({ da: S.ba.am ?? bandAn(S).length, tot: S.ba.tot }),
  bericht(S, w, aus) { const n = S.ba.am ?? bandAn(S).length; if (n >= (S.w.band_haus ? 7 : 8)) w.band_alle = 1; else if (n >= 4) w.band_viele = 1; else w.band_wenige = 1; if (S.ba.antw) w.band_ruf = 1; if (!S.w.band_kurt && !bandAn(S).some(m => m.id === 'kurt44')) w.band_kurtweg = 1; },
  rufen: { horch: ['Da war was.', 'Hast du gehört?', 'Pst.'], alarm: ['Tommys! Da sind Tommys!', 'Feuer!', 'Da, im Wald!'], verloren: ['Weg.', 'Ich seh nichts bei dem Regen.'], bombe: ['Deckung!'], laden: ['Magazin!'], vor: ['Rechts herum!', 'Deckt mich!'], unten: ['Runter!'], haende: ['Nicht schießen!'], weg: ['Zurück!'] },
  rufe: { wund: ['kurt44: Sind Sie getroffen? Na, dann sagen Sie doch was.'], gastwund: ['moss: I’m hit. I’m all right. Keep going.'], einerweg: ['hobbs: Lasst ihn. Lasst ihn, sag ich.', 'hobbs: Weiter. Nicht hinsehen.'], fehlt: ['kurt44: Da fehlt wer.', 'kurt44: Dit war zu kurz.', 'kurt44: Da kommt nüscht mehr.'], alleda: ['kurt44: Alle dran.'], geantwortet: ['kurt44: Rindvieh. So hat mein Mathelehrer jeredet.', 'kurt44: Sie können det richtig, wa?'], wiederda: ['kurt44: Jetz aber festhalten.'] },
  szenen: {
    tennis: `
@ gut nacht regen +zaun | haberl44 l nah muede | landser 44 weit sitzt barhaupt | du r nah baske brite
> Auf dem Tennisplatz neben dem Hotel sitzen die deutschen Gefangenen im Regen. Seit acht Tagen übersetzt du, was sie sagen. Meistens sagen sie, dass sie Hunger haben, und meistens übersetzt du, dass die anderen auch welchen haben.
haberl44: He. Dolmetscher. Ihr habt euch Decken um die Stiefel gebunden.
> Er sagt es leise. Er ist Feldwebel und Schreiner in Passau, und er hat Augen im Kopf.
haberl44: Ihr haut ab. Stimmt’s?
?? Wenn er jetzt schreit, hört ihn der halbe Wald. Was sagst du?
? „Ja. Bleibt liegen, bis es hell ist. Dann seid ihr frei.“ {band_wahr}
?> Er nickt eine ganze Weile. Dann dreht er sich zu den anderen um und fängt an zu husten. Der Nächste hustet auch, und dann husten sie alle, so laut sie können. Dahinter hört man euch nicht.
? „Ablösung. Die Decken sind gegen die Kälte.“ {band_luege}
?> Er sieht auf deine Stiefel und dann in dein Gesicht. „Ach so“, sagt er. Als ihr zwischen den ersten Bäumen seid, hörst du ihn rufen.
? Den Finger auf den Mund legen und weitergehen. {band_stumm}
?> Er sieht dir nach. Er ruft nicht. Er sagt nur zu seinem Nachbarn, ganz ruhig: „Rück mal. Gleich haben wir mehr Platz.“`,
    haus: `
@ dorf nacht regen | terhorst44 ml +buch | paras44 22 weit sitzt verband | paras44 34 weit liegt | du r nah baske brite
> Neben der alten Kirche steht das Pfarrhaus. Drinnen liegen sie auf der Treppe, im Flur und unter dem Klavier, an die zweihundertfünfzig Mann. Eine Frau geht mit einer Taschenlampe und einer Bibel von einem zum anderen. Es ist ihr Haus. Ihre Kinder sind im Keller.
> Sie liest auf Englisch, und sie hebt die Stimme nicht, auch nicht, wenn es draußen einschlägt.
terhorst44: „… dass du nicht erschrecken müssest vor dem Grauen der Nacht, vor den Pfeilen, die des Tages fliegen.“
{wenn !tansley_}-> ohne
> Hinter dir steht die Reihe still. Tansley hat einen Splitter in der Hüfte und seit dem Nachmittag kein Wort gesagt.
tansley44: Sir? Hier ist es trocken.
?? Wer hierbleibt, ist morgen früh Gefangener. Wer mitkommt, muss noch über die Wiese. Er sieht dich an, weil du vorn gehst. Was sagst du?
? „Dann bleib hier, Tansley. Wir sehen uns nach dem Krieg.“ {band_haus}
?> Er gibt dir seinen Rasierpinsel. Er hat sich heute Mittag noch rasiert, sagt er, er wollte drüben ordentlich aussehen. Dann setzt er sich auf die unterste Stufe, ganz vorsichtig, damit er niemanden weckt.
? „Nein. Halt dich an Dai fest. Es ist nicht mehr weit.“ {band_mit}
?> „Yes, sir“, sagt er. Er sagt es zu schnell, wie einer, der sich schämt, gefragt zu haben. Dai nimmt ihm die Decke ab.
-> ende
:ohne
> Hinter dir steht die Reihe still, und alle hören zu, bis der Vers zu Ende ist. Dann zieht Kurt einmal an deinem Kittel. Weiter.`,
    ufer: `
@ strand mondlos regen | boot 62 86 s150 | kanada44 l nah | paras44 40 weit | paras44 48 weit | du r nah baske brite
> Das Boot ist aus Segeltuch und Sperrholz, flach und lang, und es steht schon Wasser darin. Der Bootsführer ist Kanadier. Er fährt seit zehn Uhr, der Außenbordmotor ist im Regen abgesoffen, und jetzt paddeln sie mit Gewehrkolben. Fünf Verwundete liegen auf dem Boden.
kanada44: Acht. Keinen mehr, sonst gehen wir alle schwimmen.
{wenn sieben_ & band_haus}> Ihr seid acht, weil Tansley im Pfarrhaus sitzt. Es passt genau. Moss sagt es laut, und dann sagt lange keiner mehr etwas.
{wenn sieben_ & fehlt_}> Ihr seid acht. Es passt genau. Einer fehlt, und keiner sagt, wer.
{wenn weniger_}> Platz genug. Er sieht dich an und dann hinter dich, in den Regen, und wartet noch eine Weile. Dann fragt er nicht.
{wenn !acht_}-> ende
> Ihr seid neun. Du zählst noch einmal, weil du hoffst, dass du dich verzählt hast. Die ganze Nacht hast du Angst gehabt, dass einer fehlt.
?? Der Kanadier hält das Boot mit dem Fuß fest. Was tust du?
? „Ich nehme das nächste.“ {band_platz}
?> „Es gibt vielleicht kein nächstes“, sagt er. Er sagt es freundlich. Du hilfst schieben, bis dir das Wasser in die Stiefel läuft, und dann noch ein Stück.
? Dich außen an den Bootsrand hängen. {band_aussen}
?> Das Wasser ist so kalt, dass du zuerst denkst, es sei heiß. Kurt hält dich am Kragen, den ganzen Rhein lang, mit beiden Händen, und schimpft dabei auf Berlinisch.
? Fragen, wer freiwillig wartet. {band_kurt}
?> Moss sieht auf seine Hände. Reeves sieht auf den Fluss. „Ick bleib“, sagt Kurt. Er sagt es auf Deutsch, damit außer dir keiner versteht, was er da gerade getan hat.`,
  },
};
Object.assign(GERAETTU, { husten44: S => { S.ba.hust = S.t; for (const e of S.leute) if (e.ki) e.wach = .55; fx(S, 'husten44', 260, 2660); } });

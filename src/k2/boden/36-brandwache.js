/* ===== Einsatz „Brandwache“, Coventry, 14. auf 15. November 1940 =====
   Belegt: 515 deutsche Bomber griffen in einer hellen Vollmondnacht an, von etwa 19.20 Uhr bis zur Entwarnung um 6.15 Uhr. Zuerst fielen Leucht- und Brandbomben. Telefon, Wasser, Gas und Strom fielen früh aus, die Feuerwehr stand an leeren Hydranten. Auf der Kathedrale St. Michael wachten vier Mann, gegen zwanzig Uhr brannte ihr Dach, sie war nicht zu retten.
   Etwa 568 Menschen starben. 79 öffentliche Schutzräume gaben 33.000 Menschen Platz. Kleine Brandbomben konnte man mit Sand ersticken, wenn man in den ersten Minuten da war. (Wikipedia „Coventry Blitz“, Historic England zur Kathedrale.)
   Erfunden: Hannes in dieser Straße, die Luftschutzwartin Mrs. Alcott, der Meldejunge Dennis, der Feuerwehrmann, Mr. Finch und sein Keller, der Verlauf der Straße.
   Drei Abschnitte von unten nach oben: Sand, Wasser, Hände. Es gibt keinen Gegner, den man sieht. Was brennt und wen man findet, hängt daran, wohin man zuerst läuft. Tote werden nicht gezeigt. */
const haus40 = (y0, y1) => [[0, y0, 300, y1, 60, 'haus'], [500, y0, 800, y1, 60, 'haus']], m40 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .3, tracht, x, y, a, ...o });
EINSAETZE.brandwache = {
  id: 'brandwache', name: 'Brandwache', ort: 'Coventry', wann: '14. November 1940, zwanzig vor acht am Abend', mond: [.7, .6, 200], ohne: 1, tarn: 1, scharf: .1, fang: 'verwundet', schwer: 'verwundet', wurf: { n: '', nie: 1 }, gruppenwort: ['Bei dir:'],
  karte: {
    w: 800, h: 2420, saat: 1411, wellen: [[190, 1.2], [64, .6], [21, .3]], asphalt: [[300, 0, 500, 2420], [0, 1580, 800, 1700], [0, 780, 800, 880]], pflaster: [[0, 2360, 800, 2420], [0, 420, 300, 780], [500, 460, 800, 780], [0, 1040, 300, 1080], [500, 1040, 800, 1080], [0, 2110, 300, 2160], [500, 2110, 800, 2160], [0, 1880, 300, 1930], [500, 1880, 800, 1930], [0, 1280, 300, 1330], [500, 1280, 800, 1330]],
    schutt: [[30, 430, 286, 690, 40], [520, 470, 780, 730, 40], [366, 330, 486, 430, 20]], wiese: [[0, 0, 300, 420], [500, 0, 800, 460]],
    kasten: [...haus40(2160, 2360), ...haus40(1930, 2110), ...haus40(1700, 1880), ...haus40(1330, 1580), ...haus40(1080, 1280), ...haus40(880, 1040),
      [318, 40, 482, 116, 40, 'bunker40'], [0, 60, 236, 360, 96, 'dom40'], [590, 40, 770, 200, 60, 'haus'], [312, 2050, 324, 2062, 50, 'latern36'], [476, 1810, 488, 1822, 50, 'latern36'], [312, 1450, 324, 1462, 50, 'latern36'], [448, 1130, 490, 1236, 24, 'auto38'], [306, 1620, 372, 1662, 30, 'spritze38'], [470, 780, 490, 800, 24, 'hydrant40']],
  },
  held: { x: 400, y: 2330, a: -1.57, tracht: 'held40a', druck: 0, verband: 1 },
  lampen: [], sand: { eimer: [[324, 2300], [476, 2030], [324, 1770], [476, 1640]], brenn: 25, voll: 2 },
  arbeit: [
    { id: 'schlauch', x: 400, y: 1450, r: 46, dauer: 15, takt: 3, laut: 0, knopf: 'SCHLAUCH', b: 'heben', wenn: 'merk wasser_', strahl: [270, 1240] },
    { id: 'hoer1', x: 300, y: 640, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' }, { id: 'hoer2', x: 508, y: 660, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' }, { id: 'hoer3', x: 426, y: 450, r: 40, dauer: 2.4, takt: 1.2, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'merk haende_' },
    { id: 'grab1', x: 300, y: 640, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer1' }, { id: 'grab2', x: 508, y: 660, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer2 & nicht hatsie_' }, { id: 'grab3', x: 426, y: 450, r: 40, dauer: 9, takt: 1.1, laut: 0, knopf: 'GRABEN', b: 'heben', wenn: 'getan hoer3 & nicht hatsie_' },
  ],
  dinge: [],
  gruppen: { keller1: [{ tracht: 'frau40' }, { tracht: 'kind34', klein: 1, kind: 1, mut: 1 }, { tracht: 'alter' }], keller2: [{ id: 'finch', tracht: 'finch40', v0: 70 }, { tracht: 'frau40' }, { tracht: 'magd38' }, { tracht: 'kind34', klein: 1, kind: 1, mut: 1 }] },
  trupps: {
    warte: [m40('warden40', 350, 2280, -.6, { id: 'alcott' })], junge: [m40('dennis40', 452, 2300, 2.4, { id: 'dennis' })],
    wehr: [m40('tommy40', 360, 1500, -.9, { id: 'tommy' }), m40('tommy40', 428, 1500, -2)], eimerkette: [m40('mann38b', 340, 1960, .2), m40('frau38', 462, 1850, 3)],
    dom: [m40('tommy40', 250, 400, -2.4), m40('tommy40', 270, 330, -2.8), m40('alter', 262, 290, 3.1)], tuer: [m40('warden40', 442, 160, 2, { id: 'tuerwart' })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein warte', 'rein junge', 'rein eimerkette', 'ziel Lösch die Brandstäbe mit Sand, bevor sie durchbrennen', 'ende 1700 die Straße hinauf', 'sag alcott Sie da! Haben Sie zwei Hände? Dann nehmen Sie einen Eimer!', 'tipp sand'] },
    { id: 's1', wann: ['seit start 3'], tu: ['stab 380 2220 0', 'stab 452 2180 1', 'stab 250 2138 2', 'sag dennis Brandbomben! Drei! Eine im Hof!'] },
    { id: 's2', wann: ['seit s1 19'], tu: ['stab 420 2000 3', 'stab 552 1906 5', 'stab 340 1950 2', 'sag alcott Weiter oben! Laufen Sie!'] },
    { id: 's3', wann: ['seit s2 21'], tu: ['stab 400 1800 5', 'stab 248 1908 4', 'stab 460 1730 5', 'stab 356 1716 4', 'sag dennis Da kommen noch welche! Das sind ja Hunderte!'] },
    { id: 'gut1', wann: ['geloescht 3'], tu: ['sag alcott Sehen Sie? Das ist wie Kuchen backen. Nur eiliger.'] }, { id: 'schlecht1', wann: ['verbrannt 1'], tu: ['sag alcott Da drin wohnt Mrs. Pratt. Wohnte. Sie ist bei ihrer Schwester, Gott sei Dank.'] },
    { id: 'spreng', wann: ['seit s3 14'], tu: ['bombe 620 1640 2.6', 'sag dennis Das war kein Brandstab! Das war eine richtige!'] },
    { id: 'wasser', wann: ['seit s3 27'], tu: ['punkt', 'merk wasser_', 'rein wehr', 'brennt 6', 'brennt 9', 'ziel Hilf am Schlauch', 'ende 400,1450 bis zur Feuerwehr', 'sag tommy Hierher! Allein kann ich ihn nicht halten! Da drüben sind noch Leute im Haus!', 'tipp schlauch'] },
    { id: 'halt1', wann: ['tut schlauch'], tu: ['sag tommy Auf die Tür! Halten Sie auf die Tür!'] },
    { id: 'raus', wann: ['seit halt1 7', 'tut schlauch'], tu: ['kommt keller1 316 1268', 'zug hin 400 1610', 'merk raus_'] },
    { id: 'druck', wann: ['getan schlauch'], tu: ['merk brand_leute', 'merk trocken_', 'sag tommy Der Druck fällt. Das war’s. Das ist alles Wasser, das Coventry noch hat.'] },
    { id: 'ohne', wann: ['seit wasser 46', 'nicht trocken_'], tu: ['merk trocken_', 'lass schlauch', 'sag tommy Kein Wasser mehr! Der Schlauch ist leer!'] },
    { id: 'wand', wann: ['merk trocken_'], tu: ['faellt 300 1340 384 1430 14 7', 'ziel Die Straße hinauf, zum Schutzraum. Vorsicht, die Mauer links', 'ende 440,900 bis zur Kreuzung', 'vergiss wasser_'] },
    { id: 'kreuz', wann: ['oben 1060', 'merk trocken_'], tu: ['punkt', 'rein dom', 'rein tuer', 'brennt 13', 'ziel Unter den Trümmern sind Leute. Geh an einen Haufen und horch', 'ende 400,560 bis zu den Trümmern', 'merk haende_', 'sag dennis Mister! Da oben sind drei Häuser weg! In einem hat es geklopft!', 'tipp horch', 'bombe 700 830 3.2'] },
    { id: 'dom', wann: ['seit kreuz 5'], tu: ['sag tommy Die Kathedrale brennt. Seit acht schon. Da ist auch kein Wasser.'] },
    { id: 'h1', wann: ['getan hoer1'], tu: ['sag held Klopfen. Drei, Pause, drei. Hier!'] }, { id: 'h2', wann: ['getan hoer2'], tu: ['sag held Es tropft. Oder klopft es? Nein. Immer gleich.'] }, { id: 'h3', wann: ['getan hoer3'], tu: ['sag held Nichts. Es zischt nur. Das ist Gas.'] },
    { id: 'g2', wann: ['getan grab2'], tu: ['sag held Ein Wasserrohr. Nur ein Wasserrohr.'] }, { id: 'g3', wann: ['getan grab3'], tu: ['sag held Hier ist keiner.'] },
    { id: 'mauer', wann: ['seit kreuz 26'], tu: ['faellt 300 700 390 770 16 6', 'sag dennis Mister! Die Wand!'] }, { id: 'b2', wann: ['seit kreuz 34'], tu: ['bombe 440 720 3'] },
    { id: 'fund', wann: ['getan grab1'], tu: ['punkt', 'merk hatsie_', 'merk brand_keller', 'blatt keller', 'kommt keller2 316 656'] },
    { id: 'heim', wann: ['seit fund .4'], tu: ['ziel Bring sie zum Schutzraum', 'ende 400,140 bis zum Schutzraum', 'sag finch Meine Brille ist noch unten. Macht nichts. Ich will das gar nicht sehen.', 'faellt 300 440 372 540 14 5'] },
    { id: 'b3', wann: ['seit heim 3'], tu: ['bombe 540 300 3.2'] },
    { id: 'da', wann: ['gefolgenah 400 160 70', 'nah 400 160 60'], tu: ['zug hin 400 128', 'sag tuerwart Herein, herein. Köpfe runter. Es ist noch Platz neben dem Pfarrer.'] },
    { id: 'fertig40', wann: ['seit da 4'], tu: ['aus morgen'] },
    { id: 'zuspaet', wann: ['seit kreuz 95', 'nicht hatsie_'], tu: ['merk brand_still', 'sag dennis Mister. Es klopft nicht mehr.', 'lass grab1'] },
    { id: 'leer', wann: ['seit zuspaet 5'], tu: ['aus morgen'] },
  ],
  tipps: {
    sand: ['Die roten Eimer stehen am Straßenrand. Ein Eimer reicht für zwei Stäbe. Wer sie in den ersten Sekunden erwischt, rettet das Haus daneben.', 'Die roten Eimer stehen am Straßenrand (E). Ein Eimer reicht für zwei Stäbe. Wer sie in den ersten Sekunden erwischt, rettet das Haus daneben.'],
    schlauch: ['Geh an den SCHLAUCH und bleib stehen. Solange du hältst, kommen die Leute an der Tür vorbei.', 'Geh an den Schlauch (E) und bleib stehen. Solange du hältst, kommen die Leute an der Tür vorbei.'],
    horch: ['An jedem Haufen kannst du HORCHEN. Graben dauert, also grab dort, wo jemand klopft. Und sieh nach oben: Mauern neigen sich, bevor sie fallen.', 'An jedem Haufen kannst du horchen (E). Graben dauert, also grab dort, wo jemand klopft. Und sieh nach oben: Mauern neigen sich, bevor sie fallen.'],
  },
  ausgaenge: ['morgen', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Mrs. Alcott bindet dir ein Geschirrtuch um den Kopf. Darauf steht: Gruß aus Blackpool.'] }, ende: { y: 1700, t: 'die Straße hinauf' },
  zahlen: S => ({ staebe: S.eb.gut, haeuser: S.eb.weg }), bericht(S, w) { if (S.eb.gut >= 7) w.brand_sand = 1; },
  rufen: { horch: [], alarm: [], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { wund: ['dennis: Mister, Sie bluten!'], verbrannt: ['alcott: Lassen Sie das! Das nächste!'] },
  szenen: {
    keller: `
@ ruinen nacht rauch +schutt | finch40 m sitzt muede | frau40 l sitzt | du r nah
> Unter dem letzten Balken ist eine Küche. Vier Leute sitzen unter dem Tisch, grau von oben bis unten. Ein alter Mann hält einen Löffel in der Hand. Damit hat er geklopft.
finch40: Finch. Eisenwaren. Sie haben sich Zeit gelassen, junger Mann.
held: Es ging nicht schneller. Kommen Sie, sachte, zuerst das Kind.
> Er bleibt sitzen und legt den Kopf schief. Über euch schwillt das Brummen an und ab, an und ab.
finch40: Sagen Sie das noch einmal. „Sachte.“ Sie sprechen wie die da oben.
?? Mr. Finch hört, dass du Deutscher bist. Die Frau neben ihm zieht das Kind an sich. Was sagst du ihm?
? Die Wahrheit: „Ja. Ich komme aus Berlin.“ {brand_wahr} -> wahr
? „Ich bin Holländer.“ {brand_luege} -> luege
? Nichts. Ihm nur die Hand hinhalten. -> hand
:wahr
finch40: Aus Berlin. Und was tun Sie dann hier unten?
held: Graben.
> Er denkt darüber nach, länger, als man in dieser Straße nachdenken sollte. Dann reicht er dir den Löffel, damit er beide Hände frei hat.
-> ende
:luege
finch40: Holländer. Ja, natürlich.
> Er lächelt, und du weißt nicht, ob über dich oder über die Holländer. Dann lässt er sich hochziehen.
-> ende
:hand
> Er schaut deine Hand an. Sie blutet an drei Fingern. Das scheint ihm als Antwort zu genügen.`,
  },
};

/* ===== Einsatz „Siebzehn Meter tiefer“, Eben-Emael, 10. Mai 1940, gegen sechs Uhr =====
   Belegt: Durch die aufgesprengten Scharten stiegen Trupps in die Werke Maastricht 1 und 2 und schossen in die Treppenhäuser hinunter. Unten verschloss die Besatzung den Zugang: zwei schwere Stahltüren, dahinter eiserne Träger in Nuten, zwischen den Türen Sandsäcke. An den Türen sprengten die Deutschen mit Hohlladungen.
   Weiter hinein kamen sie nicht, die Festung ergab sich erst am 11. Mai gegen 12.30 Uhr, als draußen das Pionierbataillon 51 stand. In den Gängen saßen etwa 750 Mann. (Wikipedia „Battle of Fort Eben-Emael“, tracesofwar.com „Bunker Maastricht 1“.)
   Erfunden: Hannes, Kluge, Noack, der Kanonier Jules Remacle und sein Bruder Lambert, das Gespräch durch die Tür und der Takt der Träger. Für das Werk 26 ist nicht überliefert, dass jemand hinabstieg.
   Drei Teile der Karte: Geschützraum (unten), Treppenhaus, Gang mit der Stahltür (oben). An der Tür kann man HORCHEN: Fünfzehn Sekunden lang setzen sie dahinter Träger ein, fünfzehn holen sie neue. Der Zünder braucht zwölf. Wer die Tür sprengt und wann, ist seine Sache; dass die zweite Tür hält, steht fest. */
const liegt40_ = (id, x, y, a, o = {}) => ({ id, waffe: 'k98', tracht: 'belg40m', fried: 1, fix: 1, liegt: 1, lage: 'liegt', x, y, a, ...o });
EINSAETZE.werk = {
  id: 'werk', name: 'Siebzehn Meter tiefer', ort: 'Fort Eben-Emael, im Innern', wann: '10. Mai 1940, gegen sechs Uhr', mond: [.34, .34, 9], schwer: 'verwundet',
  zonen: [[0, 0, 620, 640], [0, 700, 620, 1260], [0, 1320, 620, 1900]],
  fuer: L => ({ ...L.wenn('kalle.lebt & kalle_gelehrt') && { kalle_: 1 }, ...L.hat('dach_ruf') && { gerufen_: 1 } }),
  karte: {
    w: 620, h: 1900, saat: 1026, wellen: [[190, .4], [64, .3], [21, .2]], beton: [[0, 0, 620, 640], [0, 700, 620, 1260], [0, 1320, 620, 1900]], stufen: [[470, 1336, 604, 1440], [16, 1124, 150, 1244], [420, 840, 604, 1112], [16, 716, 150, 800], [262, 540, 358, 624]],
    schutt: [[60, 1790, 196, 1884, 24], [30, 940, 190, 1010, 18]], damm: [{ p: [[436, 806], [588, 806]], b: 12, h: 11 }],
    kasten: [
      /* Geschützraum: das linke Rohr liegt am Boden, dort ist das Loch */
      [0, 1320, 620, 1336, 60, 'beton40'], [0, 1336, 16, 1900, 60, 'beton40'], [604, 1336, 620, 1900, 60, 'beton40'], [16, 1884, 84, 1900, 60, 'beton40'], [172, 1884, 604, 1900, 60, 'beton40'], [276, 1796, 344, 1876, 30, 'kanone40'], [456, 1796, 524, 1876, 30, 'kanone40'],
      [450, 1336, 466, 1470, 60, 'beton40'], [16, 1360, 58, 1500, 30, 'mun40'], [16, 1600, 58, 1720, 30, 'mun40'], [562, 1530, 604, 1700, 30, 'mun40'], [262, 1336, 352, 1400, 60, 'lift40'], [196, 1610, 250, 1640, 14, 'kiste40'], [380, 1560, 430, 1586, 14, 'kiste40'],
      /* Treppenhaus: Es geht außen herum, links ist die Treppe verschüttet */
      [0, 700, 620, 716, 60, 'beton40'], [0, 716, 16, 1260, 60, 'beton40'], [604, 716, 620, 1260, 60, 'beton40'], [16, 1244, 604, 1260, 60, 'beton40'], [190, 850, 420, 1112, 60, 'beton40'], [16, 1010, 190, 1026, 40, 'sperre'], [240, 1210, 290, 1244, 24, 'kiste40'],
      /* Gang: vorn die Tür, links und rechts je eine Nische, die der Druck nicht erreicht */
      [0, 0, 620, 16, 60, 'beton40'], [0, 16, 180, 330, 60, 'beton40'], [440, 16, 620, 226, 60, 'beton40'], [180, 60, 262, 80, 60, 'beton40'], [358, 60, 440, 80, 60, 'beton40'], [262, 58, 358, 82, 60, 'stahl40'], [0, 330, 16, 640, 60, 'beton40'], [604, 226, 620, 640, 60, 'beton40'], [16, 454, 180, 640, 60, 'beton40'], [440, 350, 604, 640, 60, 'beton40'], [180, 624, 262, 640, 60, 'beton40'], [358, 624, 440, 640, 60, 'beton40'],
      [524, 238, 596, 300, 30, 'motor40'], [24, 400, 70, 446, 24, 'kiste40'], [190, 200, 214, 262, 18, 'kiste40'],
    ],
  },
  held: { x: 128, y: 1800, a: -1.57, tracht: 'held40', waffe: 'mp38', mag: 32, vorrat: 64, granaten: 1, verband: 2, druck: 0, liegt: 0, lage: 'steht' },
  lampen: [[310, 1500, 52, .62, 330], [96, 1220, 46, .3, 190], [512, 980, 50, .85, 260], [84, 760, 46, .3, 200], [310, 330, 48, .5, 330, 1], [310, 560, 46, .3, 200]],
  kameraden: [{ id: 'kluge', x: 180, y: 1760, tracht: 'kluge40', waffe: 'k98' }, { id: 'noack', x: 110, y: 1840, tracht: 'noack40', waffe: 'k98' }, { id: 'kalle', x: 150, y: 1860, tracht: 'kalle40', waffe: 'k98', fort: 1 }],
  stimmen: { tuer: ['Hinter der Tür', 310, 70], jules: ['Der Kanonier', 118, 1546] },
  ladung: { reich: 560, lunte: 12, kisten: [{ id: 'g1', x: 222, y: 1660, art: 'gross', n: 2 }], ziele: [{ id: 'tuer', x: 324, y: 108, r: 34, art: 'gross', n: 2, name: 'Stahltür', am: [-10, -16], reich: 560, wenn: 'merk unten_', loch: [264, 58, 356, 82, 7] }] },
  arbeit: [
    { id: 'jules', x: 110, y: 1552, r: 44, dauer: 4, takt: .9, laut: 0, knopf: 'VERBINDEN', b: 'heben' },
    { id: 'schalter', x: 404, y: 1176, r: 42, dauer: .6, takt: .3, laut: 20, knopf: 'LICHT AUS', b: 'heben', wenn: 'nicht treppe_' },
    { id: 'horch', x: 226, y: 106, r: 38, dauer: 999, takt: 60, laut: 0, knopf: 'HORCHEN', b: 'klopfen', wenn: 'nicht laut_' }, { id: 'klopf', x: 404, y: 106, r: 38, dauer: 1.6, takt: .32, laut: 60, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht laut_' },
  ],
  dinge: [{ art: 'verband', x: 590, y: 1500, n: 1, t: 'Ein Verbandkasten an der Wand. Auf dem Deckel steht eine Liste mit Namen und Blutgruppen' }, { art: 'magazin', x: 40, y: 1226, n: 32, t: 'Ein Magazin, das einer von euch verloren hat' }],
  trupps: {
    wund: [liegt40_('jules', 110, 1536, .6)],
    treppe: [{ waffe: 'k98', tracht: 'belg40', x: 540, y: 778, a: 1.57, fix: 1, mut: 1, schwenk: .2, geht: 1 }, { waffe: 'k98', tracht: 'belg40m', x: 480, y: 776, a: 1.57, fix: 1, mut: .8, schwenk: .2, geht: 1 }],
    traeger: [{ waffe: 'k98', tracht: 'belg40m', x: 290, y: 210, a: -1.57, fried: 1, fix: 1, geht: 1, mut: .2 }, { waffe: 'k98', tracht: 'belg40', x: 334, y: 190, a: -1.57, fried: 1, fix: 1, geht: 1, mut: .2 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein wund', 'ziel Nimm die große Ladung und such die Treppe', 'ende 222,1660 bis zur Ladung', 'tipp gehen', 'kam kluge 330 1700', 'kam noack 270 1720', 'sag kluge Kein Licht, kein Laut, kein Geschütz. Die sind alle hinunter. Runter, bevor sie unten zumachen!'] },
    { id: 'kalle0', wann: ['seit start 4', 'merk kalle_'], tu: ['kam kalle 160 1720', 'sag kalle Im Gips war hier eine Leiter. Eine Leiter! Das ist ein ganzes Haus!'] },
    { id: 'stoehnt', wann: ['nah 110 1536 210'], tu: ['sag jules Aidez-moi … Hilfe. Bitte.'] },
    { id: 'jules2', wann: ['getan jules'], tu: ['merk werk_verband', 'blatt jules'] },
    { id: 'hat', wann: ['war nimmt'], tu: ['ziel Trag die Ladung die Treppe hinunter', 'ende 536,1400 bis zur Treppe', 'sag noack Ich nehm die andere Hälfte. Fünfundzwanzig Kilo jeder, wie die Wassereimer daheim.', 'kam noack 440 1520', 'kam kluge 500 1500'] },
    { id: 'zu_b', wann: ['nah 536 1384 44'], oft: 1.5, tu: ['setz 84 1164', 'kam kluge 60 1200 gleich -.4', 'kam noack 120 1216 gleich -.4', 'merk haus_'] },
    { id: 'zurueck_a', wann: ['nah 40 1226 22'], oft: 1.5, tu: ['setz 536 1448', 'kam kluge 500 1500 gleich', 'kam noack 540 1500 gleich'] },
    { id: 'haus', wann: ['merk haus_'], tu: ['punkt', 'rein treppe', 'ziel Hinunter. Rechts brennt Licht', 'ende 84,760 bis zum unteren Absatz', 'sag kluge Halt. Da vorn brennt eine Lampe, und wo eine Lampe brennt, wartet einer.', 'tipp licht'] },
    { id: 'dunkel', wann: ['getan schalter'], tu: ['lampe 2 aus', 'merk dunkel_', 'sag treppe La lumière ! Qui a éteint ?', 'mond .22'] },
    { id: 'dunkel2', wann: ['seit dunkel 7', 'nicht treppe_'], tu: ['frieden treppe', 'geh treppe 84 748', 'sag treppe On descend ! Fermez la porte !', 'merk treppe_'] },
    { id: 'frei', wann: ['fertig treppe'], tu: ['merk treppe_', 'kam kluge 500 1080', 'kam noack 470 1180'] },
    { id: 'nach', wann: ['merk treppe_'], tu: ['kam kluge 520 1100', 'kam noack 480 1190'] },
    { id: 'zu_c', wann: ['nah 84 748 40', 'merk treppe_'], oft: 1.5, tu: ['setz 310 566', 'merk unten_', 'kam kluge 280 600 gleich', 'kam noack 340 604 gleich'] },
    { id: 'zurueck_b', wann: ['nah 310 622 24'], oft: 1.5, tu: ['setz 120 800', 'kam kluge 60 800 gleich', 'kam noack 180 780 gleich'] },
    { id: 'unten', wann: ['merk unten_'], tu: ['punkt', 'rein traeger', 'ziel Leise', 'sag kluge Da! Zwei!'] },
    { id: 'traeger1', wann: ['seit unten 1.6'], tu: ['geh traeger 310 98', 'sag traeger Ils sont là ! Fermez !', 'merk weglauf_'] },
    { id: 'zu', wann: ['seit unten 5'], tu: ['fort traeger', 'schlag 1', 'ziel Setz die Ladung an die Tür. Zwei Hälften', 'ende 324,108 bis zur Tür', 'sag noack Zu. Und jetzt bauen sie dahinter. Hörst du das?', 'tipp horchen', 'kam kluge 250 470', 'kam noack 290 330'] },
    { id: 'takt', wann: ['seit zu 1'], tu: ['merk takt_'] },
    { id: 'h0', wann: ['tut horch', 'phase takt 30 0 6', 'nicht weg_'], oft: 5.4, tu: ['sag tuer Schritte, viele. Etwas Schweres wird gezogen. Eisen auf Beton.', 'merk gehorcht_'] },
    { id: 'h1', wann: ['tut horch', 'phase takt 30 6 12', 'nicht weg_'], oft: 5.4, tu: ['sag tuer « Pousse, Lambert, pousse ! » Der Träger fällt in die Nut.', 'merk gehorcht_', 'merk name_'] },
    { id: 'h2', wann: ['tut horch', 'phase takt 30 12 15', 'nicht weg_', 'nicht bleib_'], oft: 4, tu: ['sag tuer « Encore une ! » Sie laufen weg, den nächsten holen.', 'merk gehorcht_'] },
    { id: 'h3', wann: ['tut horch', 'phase takt 30 15 27', 'nicht weg_', 'nicht bleib_'], oft: 5.4, tu: ['sag tuer Nichts. Nur ein Lüfter.', 'merk gehorcht_', 'merk leer_'] },
    { id: 'h4', wann: ['tut horch', 'phase takt 30 27 30', 'nicht weg_', 'nicht bleib_'], oft: 4, tu: ['sag tuer Weit hinten Schritte. Sie kommen wieder.', 'merk gehorcht_'] },
    { id: 'h5', wann: ['tut horch', 'merk weg_'], oft: 6, tu: ['sag tuer Nichts. Kein Schritt. Kein Lüfter.', 'merk gehorcht_'] },
    { id: 'h6', wann: ['tut horch', 'merk bleib_', 'phase takt 30 12 30'], oft: 6, tu: ['sag tuer Jemand atmet. Ganz nah, auf der anderen Seite.', 'merk gehorcht_'] },
    { id: 'sagt1', wann: ['seit h3 1', 'merk leer_'], tu: ['sag kluge Zwölf Sekunden hat der Zünder. Rechne dir selber aus, wer dann dasteht.'] },
    { id: 'klopft', wann: ['getan klopf'], tu: ['blatt tuer'] },
    { id: 'gew', wann: ['merk werk_gewarnt'], tu: ['merk weg_'] }, { id: 'dro', wann: ['merk werk_droht'], tu: ['merk bleib_', 'sag tuer « Tous à la porte ! »'] },
    { id: 'halb', wann: ['angesetzt tuer 1'], tu: ['kam noack 372 150', 'sag noack Halt fest. Jetzt meine.'] },
    { id: 'halb2', wann: ['seit halb 3', 'nicht ganz_'], tu: ['merk ganz_', 'helfer tuer', 'ziel Zieh den Zünder, wann du willst, und dann in eine Nische', 'tipp nische', 'kam noack 540 320', 'kam kluge 60 380'] },
    { id: 'ganz2', wann: ['angesetzt tuer 2'], tu: ['merk ganz_'] },
    { id: 'brennt', wann: ['war zuendet'], tu: ['merk laut_', 'ende 100,390 in Deckung', 'sag kluge Weg von der Tür! In die Nische!'] },
    { id: 'bumm', wann: ['getan tuer', 'nicht weg_', 'nicht werk_leer', 'phase takt 30 0 15'], tu: ['merk werk_tot'] },
    { id: 'bumm2', wann: ['getan tuer', 'nicht weg_', 'nicht werk_leer', 'merk bleib_'], tu: ['merk werk_tot'] },
    { id: 'bumm3', wann: ['getan tuer', 'nicht werk_tot'], tu: ['merk werk_leer'] },
    { id: 'staub', wann: ['getan tuer'], tu: ['punkt', 'lampe 4 aus', 'mond .26', 'ziel Sieh nach, wie weit es geht', 'ende 310,96 bis zum Loch', 'sag noack Ist noch jemand da? Sagt einer was!'] },
    { id: 'hinter', wann: ['getan tuer', 'nah 310 104 46', 'seit staub 2'], tu: ['blatt hinter'] },
    { id: 'feucht', wann: ['merk werk_feucht'], tu: ['merk laut_', 'ziel Hinauf. Hier ist nichts mehr zu tun', 'ende 310,616 bis zur Treppe', 'kam kluge 300 560', 'kam noack 330 520'] },
    { id: 'aus1', wann: ['seit hinter 1'], tu: ['aus werk'] }, { id: 'aus2', wann: ['seit feucht 3', 'nah 310 610 60'], tu: ['aus oben'] },
    { id: 'draengt', wann: ['seit zu 75', 'nicht laut_'], tu: ['sag kluge Willst du da einziehen, Wieland?'] },
    { id: 'ohr', wann: ['war zunah'], tu: ['merk dach_ohr', 'sag kluge Wieland! WIELAND! Hörst du mich?'] },
  ],
  tipps: {
    gehen: ['Links an der Wand liegt ein Verwundeter, in der Mitte die Ladung. Bei beidem erscheint unten ein Knopf.', 'Links an der Wand liegt ein Verwundeter, in der Mitte die Ladung. Bei beidem hilft E.'],
    licht: ['An der Wand links vom Licht ist ein Schalter. Im Dunkeln treffen die Leute oben an den Sandsäcken nichts. Du aber auch nicht.', 'An der Wand links vom Licht ist ein Schalter (E). Im Dunkeln treffen die Leute oben an den Sandsäcken nichts. Du aber auch nicht.'],
    horchen: ['Links neben der Tür kannst du HORCHEN: Wer steht dahinter, und wann holen sie den nächsten Träger? Rechts kannst du KLOPFEN. Vor der Tür selbst setzt du die Ladung an.', 'Links neben der Tür kannst du mit E horchen: Wer steht dahinter, und wann holen sie den nächsten Träger? Rechts kannst du klopfen. Vor der Tür selbst setzt du die Ladung an.'],
    nische: ['Zwölf Sekunden vom Zünder bis zum Knall. Die Nischen links und rechts im Gang schützen, der Gang selbst nicht.', 'Zwölf Sekunden vom Zünder bis zum Knall. Die Nischen links und rechts im Gang schützen, der Gang selbst nicht.'],
  },
  ausgaenge: ['werk', 'oben', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Kluge zieht dich an den Hosenträgern die Treppe hinauf, Stufe für Stufe. Die Lampe unten geht aus, dann wieder an.'] }, ende: { y: 1660, t: 'bis zur Ladung' },
  rufen: { horch: ['Qui est là ?'], alarm: ['Ils descendent !', 'Feu !'], bombe: ['Grenade !'], verloren: ['Je ne vois rien !'], laden: ['Je recharge !'], vor: ['En bas !'], unten: ['Attention !'], haende: ['Ne tirez pas !'], weg: ['On se replie !'] },
  rufe: { kamwund: ['noack: Aua. Schon wieder ich.'], kamaus: ['kluge: Einer liegt! Verbinden!'], wund: ['kluge: Wieland, du blutest!'], gefallen: ['noack: Der ist hin.'] },
  szenen: {
    jules: `
@ keller nacht +schutt | jules40 m sitzt trauer | du l kniet
> Es ist ein Kanonier, vielleicht zwanzig, mit einem Splitter in der Schulter. Er hält beim Verbinden so still, als dürfte er sonst nicht mehr mitmachen.
jules40: Remacle, Jules. Aus Lüttich. Mein Großvater war Deutscher. Er hat es nie gern gesagt.
{wenn gerufen_}jules40: Jemand hat „weg“ gerufen, durch das Loch. Da sind sie alle gelaufen. Alle bis auf mich, ich war zu langsam.
jules40: Unten an der Tür ist mein Bruder. Lambert. Er ist siebzehn, er hat bei der Musterung gelogen. Er trägt die Balken.
> Er sieht die Ladung neben dir an und dann dich. Er fragt nicht. Er macht nur die Augen zu.`,
    tuer: `
@ keller nacht | du m nah helm
> Du klopfst mit dem Griff der Pistole gegen den Stahl. Dreimal. Dahinter hört sofort alles auf, das Schieben, das Rufen, sogar der Husten.
> Dann klopft es zurück. Dreimal, genauso schnell. Eine Stimme, sehr jung, sehr nah.
stimme40: Wer ist da? C’est qui ?
?? Hinter der Tür stehen Männer und warten auf eine Antwort. Die Ladung ist für diese Tür bestimmt. Was sagst du ihnen?
? „Wir sprengen. Geht weg von der Tür, alle.“ {werk_gewarnt} -> warnt
{wenn werk_verband}? „Lambert? Jules lebt. Er ist verbunden. Nimm die anderen und geh.“ {werk_gewarnt, werk_lambert} -> lambert
? „Macht auf und ergebt euch, sonst fliegt ihr in die Luft!“ {werk_droht} -> droht
? Nichts. Die Hand wieder von der Tür nehmen. -> nichts
? Nichts sagen und Kluge erklären, der Zünder sei nass geworden. {werk_feucht} -> feucht
:warnt
stimme40: Combien de temps ?
held: Zwei Minuten.
> Du hast nicht mit Kluge darüber geredet. Hinter der Tür läuft jemand, dann laufen alle. Kluge steht neben dir und sagt nichts, und das ist bei ihm viel.
-> ende
:lambert
> Hinter der Tür ist es so lange still, dass du glaubst, sie sind schon fort.
stimme40: Er lebt? Sie schwören?
held: Er sitzt oben und friert. Geh jetzt.
> Etwas rutscht am Stahl herunter, vielleicht eine Hand. Dann ruft die Stimme etwas nach hinten, sehr laut und sehr hoch, und alle laufen.
-> ende
:droht
> Einen Augenblick lang geschieht nichts. Dann lacht drüben einer. Und dann ruft einer, und es kommen Stiefel gelaufen, aber sie laufen nicht weg, sie laufen her.
kluge40: Großartig. Jetzt stehen sie alle dahinter.
-> ende
:nichts
> Es klopft noch einmal. Dann, etwas leiser, zum dritten Mal. Dann nimmt drüben jemand wieder einen Balken auf.
-> ende
:feucht
held: Der Zünder ist nass. Der brennt nicht.
> Kluge nimmt ihn dir aus der Hand. Er hält ihn an die Lampe, und er ist trocken, das sieht jeder. Er dreht ihn ein paarmal um.
kluge40: Nass. So eine Sauerei. Na, dann machen wir von außen zu. Die kommen ja auch nicht raus.
> Er steckt ihn in die Tasche. Auf der Treppe geht er vor dir und dreht sich kein einziges Mal um.`,
    hinter: `
@ keller nacht +schutt | rauch 50 40 s50 | du m nah helm
> Die Tür hängt in einem Scharnier. Dahinter liegen Träger, Sand und Staub, so dicht, dass die Taschenlampe nur eine weiße Wand zeigt.
{wenn werk_tot}> Als er sich setzt, siehst du, dass hinter der Tür vier Männer gestanden haben. Einer hält noch immer das Ende eines Trägers. Er ist so jung, dass er sich noch nicht rasiert hat.
{wenn werk_tot & werk_verband}> Du suchst nicht nach dem Namen. Du weißt, wie er heißt.
{wenn werk_leer}> Als er sich setzt, ist niemand da. Am Boden liegen ein Handschuh und ein halbes Brot, in das jemand sehr ordentlich sein Messer gesteckt hat.
> Und hinter dem Sand, drei Schritt weiter, ist noch eine Tür. Genauso groß, genauso grau. Auf der anderen Seite schiebt schon jemand den nächsten Träger ein.
kluge40: Zwei Türen. Das hat uns der Gips auch nicht gesagt.
noack40: Wie viele sind da unten?
kluge40: Siebenhundert. Und wir sind drei. Komm, wir gehen rauf und machen den Deckel zu.`,
  },
};

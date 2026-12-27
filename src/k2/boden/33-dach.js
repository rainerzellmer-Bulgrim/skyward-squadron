/* ===== Einsatz „Das Dach“, Eben-Emael, 10. Mai 1940, 5.25 Uhr deutscher Zeit =====
   Belegt (Wikipedia „Battle of Fort Eben-Emael“, Studie des DTIC): Elf Lastensegler mit 85 Mann sollten auf der Festung landen, neun kamen an; Oberleutnant Witzigs Segler ging bei Köln verloren, Oberfeldwebel Wenzel führte.
   Hohlladungen zu 50 kg (zwei Hälften mit Traggriffen) und 12,5 kg, hier zum ersten Mal im Krieg. Werk 26 mit drei 7,5-cm-Geschützen wurde gesprengt, schoss wieder und musste ein zweites Mal genommen werden. Zwei Kuppeln (15 und 16) waren Attrappen aus Blech.
   Fla-MG der Belgier schossen auf die Segler. Danach Gegenstöße ohne Artillerievorbereitung und das Feuer der Nachbarwerke auf das eigene Dach. Deutsche: 6 Tote, 19 Verwundete; Belgier: 23 Tote, 59 Verwundete. Die Segelflieger kämpften nach der Landung als Infanteristen mit.
   Erfunden: Hannes, Kluge, Noack, ihr zwölfter Segler, die Lage von Werk, Kuppeln und MG zueinander (das Dach war 900 mal 700 Meter groß, 18 Punkte sind hier ein Meter) und das Gespräch am Loch.
   Kräfte: drei Mann mit Hannes, vier an der Flakstellung, drei aus der Baracke, später zwei Gegenstöße zu fünf und sechs Mann. Von unten geht es nach oben. Regeln für Ladungen in 09-geraet.js */
const belg = (x, y, pfad, o = {}) => ({ waffe: 'k98', tracht: 'belg40', x, y, a: 1.57, mut: .9, pfad, ...o });
EINSAETZE.dach = {
  id: 'dach', name: 'Das Dach', ort: 'Fort Eben-Emael, Belgien', wann: '10. Mai 1940, 5.25 Uhr', mond: [.5, .74, 200], tag: 1, sonne: 1, flucht: 1, schwer: 'verwundet',
  fuer: L => ({ ...L.wenn('kalle.lebt & kalle_gelehrt') && { kalle_: 1 }, ...L.hat('schlepp_wiese') && { spaet_: 1 } }),
  karte: {
    w: 900, h: 1800, saat: 1005, wellen: [[190, 5], [64, 2], [21, .7]], wiese: [[0, 0, 900, 1800]], weg: [[430, 960, 476, 1800], [0, 1076, 430, 1112]], segler: [[300, 1628, 0], [760, 1508, 0]],
    trichter: [[190, 1500, 34, 11], [410, 1470, 32, 10], [560, 1440, 34, 11], [330, 1350, 36, 12], [200, 1290, 34, 11], [500, 1300, 32, 11], [760, 1330, 34, 11], [400, 1190, 34, 12], [250, 1170, 30, 10], [800, 1130, 34, 11], [110, 940, 32, 11], [780, 930, 32, 11], [300, 460, 36, 12], [450, 400, 34, 11], [600, 480, 36, 12], [180, 330, 34, 11], [720, 330, 34, 11], [400, 620, 32, 11], [540, 640, 32, 11], [460, 240, 34, 11], [90, 700, 34, 11], [820, 720, 34, 11], [300, 190, 32, 11], [620, 200, 32, 11]],
    damm: [{ p: [[566, 1156], [562, 1216], [620, 1232], [680, 1216], [676, 1156]], b: 12, h: 10 }],
    draht: [{ p: [[262, 716], [640, 712]], b: 40, luecke: [] }],
    kasten: [[288, 1560, 312, 1762, 24, 'segler40'], [748, 1440, 772, 1642, 24, 'segler40'], [240, 780, 660, 930, 60, 'werk40'], [676, 496, 764, 584, 40, 'kuppel40'], [126, 516, 214, 604, 40, 'attrappe40'], [40, 1120, 210, 1186, 46, 'baracke40'], [606, 1170, 634, 1198, 10, 'fla40'], [548, 1000, 596, 1020, 12, 'kiste40'], [700, 1180, 740, 1200, 12, 'kiste40']],
  },
  held: { x: 356, y: 1706, a: -1.57, tracht: 'held40', waffe: 'mp38', mag: 32, vorrat: 64, granaten: 2, verband: 2, druck: 0, liegt: 0, lage: 'steht' },
  kameraden: [{ id: 'kluge', x: 420, y: 1690, tracht: 'kluge40', waffe: 'k98' }, { id: 'noack', x: 230, y: 1690, tracht: 'noack40', waffe: 'k98' }, { id: 'kalle', x: 820, y: 1700, tracht: 'kalle40', waffe: 'k98', fort: 1 }],
  ladung: {
    reich: 150, lunte: 10,
    kisten: [{ id: 'k1', x: 352, y: 1640, art: 'klein', n: 1 }, { id: 'g1', x: 500, y: 1284, art: 'gross', n: 2, wenn: 'merk gross_' }, { id: 'k2', x: 706, y: 960, art: 'klein', n: 1, wenn: 'merk kuppel_' }],
    ziele: [
      { id: 'mitte', x: 450, y: 966, r: 44, art: 'klein', n: 1, name: 'mittlere Scharte', am: [0, -14] }, { id: 'links', x: 310, y: 966, r: 44, art: 'gross', n: 2, name: 'linke Scharte', am: [0, -16], reich: 190, wenn: 'merk gross_', loch: [284, 898, 338, 930, 14] },
      { id: 'kuppelr', x: 720, y: 608, r: 46, art: 'klein', n: 1, name: 'rechte Kuppel', am: [0, -34], wenn: 'merk kuppel_', klopf: 'Es klingt wie ein Amboss. Nichts gibt nach, und unter der Hand zittert etwas: Da läuft ein Lüfter. Die ist echt.' },
      { id: 'kuppell', x: 170, y: 628, r: 46, art: 'klein', n: 1, name: 'linke Kuppel', am: [0, -34], wenn: 'merk kuppel_', blech: 1, klopf: 'Es klingt wie ein Waschzuber. Blech, darunter Luft. Die ganze Kuppel ist eine Attrappe.', loch: [130, 520, 210, 600, 5, 0] },
    ],
  },
  dinge: [{ art: 'magazin', x: 640, y: 1140, n: 32, t: 'Ein volles Magazin. Es lag neben den Sandsäcken und gehört einem von euch.' }, { art: 'verband', x: 226, y: 1212, n: 1, t: 'Ein belgisches Verbandpäckchen, sauber in Wachspapier' }, { art: 'magazin', x: 700, y: 880, n: 32, t: 'Noch ein Magazin, zweiunddreißig Schuss' }, { art: 'verband', x: 200, y: 900, n: 1, t: 'Ein Verbandpäckchen' }],
  schuss: [{ x0: 220, y0: 1010, x1: 400, y1: 1310, von: [306, 954], bis: [314, 954], z: 20, zz: 13, n: 9, ruhe: 5, takt: .015, streu: .06, immer: 1, wenn: 'merk rohr_' }],
  trupps: {
    flak: [{ waffe: 'fn30', tracht: 'belg40', x: 620, y: 1210, a: 1.57, fix: 1, mut: 1, schwenk: .5, bisy: 1012 }, belg(656, 1196, null, { fix: 1, tracht: 'belg40m', bisy: 1012 })],
    baracke: [belg(232, 1150, [[200, 1290, 1], [330, 1350, 2]], { tracht: 'belg40m', mut: .7, bisy: 1012 }), belg(236, 1200, [[200, 1300, 2], [330, 1360, 2]], { mut: .7, bisy: 1012 }), belg(120, 1230, [[110, 1330, 2]], { mut: .6, tracht: 'belg40m', bisy: 1210 })],
    west: [belg(120, 60, [[180, 330, .4], [300, 460, .4]]), belg(260, 44, [[300, 200, .3], [300, 440, .3]]), belg(420, 50, [[460, 250, .4], [450, 400, .4]], { tracht: 'belg40m' }), belg(560, 60, [[600, 220, .3], [600, 470, .4]]), belg(740, 50, [[720, 330, .4], [820, 700, .3]])],
    west2: [belg(90, 50, [[180, 330, .3], [90, 690, .4]]), belg(220, 40, [[300, 200, .2], [300, 450, .3]], { granaten: 1 }), belg(380, 50, [[450, 250, .2], [450, 400, .3]]), belg(520, 50, [[600, 210, .2], [540, 620, .3]], { granaten: 1, tracht: 'belg40m' }), belg(660, 40, [[720, 330, .2], [600, 480, .3]]), belg(810, 60, [[720, 340, .3], [820, 700, .3]])],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein flak', 'ziel Hol eine Ladung aus dem Segler', 'ende 1640 bis zu den Ladungen', 'tipp gehen', 'sag kluge Raus! Raus! Zehn Minuten hat der Major gesagt, und eine ist weg!'] },
    { id: 'kalle0', wann: ['seit start 5', 'merk kalle_'], tu: ['kam kalle 700 1600', 'sag kalle Hannes! Der zweite Segler ist meiner! Ich komm rüber!'] },
    { id: 'spaet', wann: ['seit start 5', 'nicht kalle_', 'merk spaet_'], tu: ['sag noack Genau auf der Wiese. Im Gips war da Leim.'] },
    { id: 'hat', wann: ['war nimmt'], tu: ['ziel Trag die Ladung zum Werk 26, an die mittlere Scharte', 'ende 450,966 bis zur mittleren Scharte', 'tipp tragen', 'kam kluge 560 1444', 'kam noack 190 1502', 'sag noack Zwölfeinhalb Kilo. Nicht fallen lassen. Oder doch, der ist egal, hat der Zeugwart gesagt.'] },
    { id: 'mg', wann: ['seit hat 4'], tu: ['punkt', 'sag kluge Das MG in den Sandsäcken! Einer muss die beschäftigen, sonst kommt keiner über die Wiese.', 'tipp schiessen', 'rein baracke'] },
    { id: 'wurf40', wann: ['seit mg 44', 'nicht flak_'], tu: ['sag kluge Runter mit dem Kopf, ich werf eine Eierhandgranate!', 'granate 616 1204', 'kam kluge 600 1330'] }, { id: 'wurf41', wann: ['seit wurf40 3', 'nicht flak_'], tu: ['flieh flak'] },
    { id: 'flakweg', wann: ['fertig flak'], tu: ['punkt', 'merk flak_', 'kam kluge 590 1130', 'sag kluge Die sind weg. Jetzt lauf, Wieland!'] },
    { id: 'naeher', wann: ['oben 1240'], tu: ['kam noack 250 1174', 'kam kluge 590 1130'] },
    { id: 'sitzt', wann: ['angesetzt mitte 1'], tu: ['ziel Zieh den Zünder und such dir Deckung', 'sag noack Sitzt! Abreißen, und dann weg! Zehn Sekunden!', 'tipp zuender'] },
    { id: 'brennt1', wann: ['war zuendet'], tu: ['ende 1130 in Deckung', 'sag kluge Köpfe runter! Mund auf!'] },
    { id: 'eins', wann: ['getan mitte'], tu: ['punkt', 'ziel Warte, bis der Rauch weg ist', 'ende 1190 zu den anderen', 'sag noack Neun, zehn. Wie im Buch.'] },
    { id: 'eins2', wann: ['seit eins 5'], tu: ['sag kluge Werk 26 erledigt. Zigarette?'] },
    { id: 'wieder', wann: ['seit eins 10'], tu: ['merk rohr_', 'sag noack Die schießt! Die linke schießt wieder!'] },
    { id: 'gross', wann: ['seit wieder 4'], tu: ['punkt', 'merk gross_', 'ziel Trag die große Ladung an die linke Scharte. Es sind zwei Hälften', 'ende 310,966 bis zur linken Scharte', 'sag kluge Die Fünfziger! Liegt in der Mulde rechts vom Weg. Und nicht vor dem Rohr herumlaufen, geh an der Wand lang!', 'tipp gross'] },
    { id: 'halb', wann: ['angesetzt links 1'], tu: ['sag noack Ich hab die andere Hälfte! Ich komm!', 'kam noack 366 966'] },
    { id: 'halb2', wann: ['seit halb 6', 'nicht ganz_'], tu: ['merk ganz_', 'helfer links', 'sag noack Fünfundzwanzig Kilo. Und meine Mutter sagt, ich trag nie was raus.', 'ziel Zieh den Zünder und such dir Deckung', 'kam noack 640 1010'] },
    { id: 'halbselbst', wann: ['angesetzt links 2'], tu: ['merk ganz_', 'kam noack 640 1010', 'ziel Zieh den Zünder und such dir Deckung'] },
    { id: 'zwei', wann: ['getan links'], tu: ['punkt', 'vergiss rohr_', 'ziel Sieh nach, was von der Scharte übrig ist', 'ende 310,966 bis zum Loch', 'sag kluge Jetzt ist Ruhe. Geh nachsehen, Wieland.'] },
    { id: 'kalle1', wann: ['seit zwei 3', 'merk kalle_'], tu: ['kam kalle 250 970', 'sag kalle Genau wie im Gips. Nur dass im Gips keiner gehustet hat.'] },
    { id: 'loch', wann: ['getan links', 'nah 310 968 62', 'seit zwei 2', 'nicht traegt'], tu: ['blatt loch'] },
    { id: 'schacht', wann: ['merk dach_schacht'], tu: ['stuerz 270 850 352 900 30', 'schlag 1', 'sag noack Da hustet jetzt keiner mehr.'] },
    { id: 'kuppel', wann: ['seit loch .5'], tu: ['punkt', 'merk kuppel_', 'ziel Zwei Kuppeln im Norden, aber nur noch eine Ladung', 'ende 460,560 zu den Kuppeln', 'sag kluge Da oben sind noch zwei dicke Kuppeln. Wir haben eine Ladung. Such dir eine aus, aber die richtige!', 'tipp klopfen', 'kam noack 240 750', 'kam kluge 690 760'] },
    { id: 'blech', wann: ['merk klopf_kuppell'], tu: ['merk dach_blech', 'sag noack Blech? Ein halbes Jahr haben wir die im Gips gesprengt!'] },
    { id: 'falsch', wann: ['getan kuppell'], tu: ['merk dach_attrappe', 'vergiss dach_blech', 'sag kluge Das ist weggeflogen wie ein Hut. Das war ein Hut!', 'merk fertig_'] },
    { id: 'richtig', wann: ['getan kuppelr'], tu: ['merk dach_kuppel', 'sag noack Die guckt keinem mehr nach.', 'merk fertig_'] },
    { id: 'zulang', wann: ['seit kuppel 75'], tu: ['merk fertig_'] },
    { id: 'gegen', wann: ['merk fertig_'], tu: ['punkt', 'rein west', 'ziel Sie kommen herauf. Halt das Dach', 'ende 700 bis zu den Mulden vor dem Draht', 'sag kluge Bewegung am Nordhang! Das sind keine von uns!', 'tipp gegen', 'kam noack 190 700', 'kam kluge 700 700'] },
    { id: 'eigen', wann: ['seit gegen 12'], tu: ['granate 420 300', 'sag noack Die schießen auf ihr eigenes Dach!'] }, { id: 'eigen2', wann: ['seit gegen 16'], tu: ['granate 580 560'] }, { id: 'eigen3', wann: ['seit gegen 20'], tu: ['granate 280 660'] }, { id: 'eigen4', wann: ['seit gegen 25'], tu: ['granate 500 440'] },
    { id: 'ruhe1', wann: ['fertig west'], tu: ['merk welle_'] }, { id: 'ruhe1b', wann: ['seit gegen 50'], tu: ['flieh west', 'merk welle_'] },
    { id: 'pause', wann: ['merk welle_'], tu: ['punkt', 'ziel Verbinde, wen es erwischt hat. Sie kommen wieder', 'sag kluge Magazin wechseln. Trinken. Das war die Vorspeise.'] },
    { id: 'gegen2', wann: ['seit pause 16'], tu: ['rein west2', 'ziel Halt das Dach', 'sag noack Da sind sie wieder. Mehr.', 'granate 360 520'] }, { id: 'eigen5', wann: ['seit gegen2 6'], tu: ['granate 640 380'] }, { id: 'eigen6', wann: ['seit gegen2 11'], tu: ['granate 240 420'] },
    { id: 'ruhe2', wann: ['fertig west2'], tu: ['merk aus_'] }, { id: 'ruhe2b', wann: ['seit gegen2 58'], tu: ['flieh west2', 'merk aus_'] },
    { id: 'witzig', wann: ['merk aus_'], tu: ['frieden alle', 'ziel Es ist vorbei. Fürs Erste', 'sag kluge Hört ihr das? Noch ein Segler. Der Chef ist da, zweieinhalb Stunden zu spät.'] },
    { id: 'schluss', wann: ['seit witzig 6'], tu: ['aus dach'] },
    { id: 'ohr', wann: ['war zunah'], tu: ['merk dach_ohr', 'sag kluge Wieland! WIELAND! Hörst du mich?'] },
    { id: 'verb', wann: ['war verband'], tu: ['merk verb_'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Neben dem Segler liegt eine Ladung, dort erscheint unten ein Knopf.', 'W A S D: gehen. Neben dem Segler liegt eine Ladung, E nimmt sie auf.'],
    tragen: ['Mit der Ladung im Arm kannst du nicht rennen und nicht schießen. Wer zielt oder sich hinlegt, legt sie ab und kann sie wieder aufheben.', 'Mit der Ladung im Arm kannst du nicht rennen und nicht schießen. Wer zielt (Maustaste) oder sich hinlegt (Leertaste), legt sie ab und kann sie wieder aufheben (E).'],
    schiessen: ['Rechter Daumen: zielen, Loslassen gibt einen kurzen Feuerstoß. In den Mulden bist du sicher, wenn du liegst.', 'Maustaste halten: zielen. Loslassen gibt einen kurzen Feuerstoß. In den Mulden bist du sicher, wenn du liegst (Leertaste).'],
    zuender: ['ZÜNDER ZIEHEN, dann hast du zehn Sekunden. Der gestrichelte Kreis zeigt, wie weit es reicht. Eine Mulde schützt, freies Feld nicht.', 'E zieht den Zünder, dann hast du zehn Sekunden. Der gestrichelte Kreis zeigt, wie weit es reicht. Eine Mulde schützt, freies Feld nicht.'],
    gross: ['Die linke Scharte schießt mit Kartätschen geradeaus. Geh rechts vorbei bis an die Betonwand und dann an ihr entlang.', 'Die linke Scharte schießt mit Kartätschen geradeaus. Geh rechts vorbei bis an die Betonwand und dann an ihr entlang.'],
    klopfen: ['Die letzte Ladung liegt rechts neben dem Werk. An jeder Kuppel kannst du vorher KLOPFEN und hören, was darunter ist.', 'Die letzte Ladung liegt rechts neben dem Werk. An jeder Kuppel kannst du vorher klopfen (E) und hören, was darunter ist.'],
    gegen: ['Leg dich in eine Mulde. Wer liegt, trifft besser und wird schlechter getroffen. Verwundete Kameraden kannst du verbinden.', 'Leg dich in eine Mulde (Leertaste). Wer liegt, trifft besser und wird schlechter getroffen. Verwundete Kameraden kannst du verbinden (V).'],
  },
  ausgaenge: ['dach', 'verwundet'], tafel: { verwundet: ['Getroffen', 'Noack zieht dich in die Mulde neben den Segler. Von da siehst du nur noch den Himmel.'] }, ende: { y: 1640, t: 'bis zu den Ladungen' },
  zahlen: S => ({ verbunden: S.kamheil || 0 }), bericht(S, w, aus) { if (S.kamheil) w.dach_verbunden = 1; },
  rufen: { horch: ['Qu’est-ce que c’est ?'], alarm: ['Là ! Les Allemands !', 'Feu !', 'Sur le toit !'], bombe: ['Grenade !'], verloren: ['Où est-il ?'], laden: ['Je recharge !'], vor: ['Couvrez-moi !', 'En avant !'], unten: ['À terre !'], haende: ['Ne tirez pas !', 'Je me rends !'], weg: ['Repliez-vous !', 'Au bois !'] },
  rufe: { kamwund: ['noack: Aua. Nur der Arm. Der linke, den brauch ich nicht.', 'kluge: Streifschuss. Weiter.'], kamaus: ['kluge: Einer liegt! Verbinden!'], verband: ['noack: Danke. Sie machen das besser als landen.'], wund: ['kluge: Wieland, du blutest!'], gefallen: ['noack: Einer liegt.', 'kluge: Weiter! Nicht hinsehen!'], ruft: [] },
  szenen: {
    loch: `
@ huegel | kluge40 l nah helm | explosion 70 60 s60 | du r nah helm
> Wo die Scharte war, ist ein Loch, so groß wie eine Kellertür. Es riecht nach verbranntem Haar. Dahinter geht ein Schacht hinunter, und von unten kommt Rauch und mit dem Rauch ein Geräusch.
> Es hustet jemand. Dann hustet noch einer. Dann sagt eine junge Stimme ganz deutlich ein Wort, das in jeder Sprache gleich klingt.
kluge40: Der Aufzugsschacht. Da geht es siebzehn Meter runter, direkt zu den Granaten. Im Gips haben wir da jedes Mal eine hineingeworfen.
> Er hält dir eine geballte Ladung hin. Er ist zweiundzwanzig, und er sieht dabei auf deine Hand und nicht in dein Gesicht.
?? Kluge will, dass ihr eine Sprengladung in den Schacht werft, so wie ihr es geübt habt. Unten sitzen Leute. Was machst du?
? Sie hinunterwerfen. So haben wir es geübt. {dach_schacht, schuld +2} -> wirft
? Hinunterrufen, dass sie weg sollen, und dann erst werfen. {dach_ruf} -> ruft
? Kluge die Ladung aus der Hand nehmen und sie neben das Loch legen. {dach_still} -> still
:wirft
> Du zählst bis sieben. Unten schlägt eine Tür, dann hebt sich der Boden ein kleines Stück, als hätte jemand darunter Luft geholt.
> Danach hustet niemand mehr. Kluge nickt und sagt: Wie im Gips. Er sagt es so leise, dass er es noch einmal sagen muss.
-> ende
:ruft
held: Raus da! Weg! Allez, weg! Es kommt noch eine!
> Unten ist es einen Augenblick still. Dann laufen Schritte, viele Schritte, Eisen auf Eisen, und eine schwere Tür fällt zu.
> Du zählst bis zwanzig statt bis sieben. Kluge zählt mit und verzieht das Gesicht. Dann wirfst du.
kluge40: Das schreib ich nicht in den Bericht. Aber ich hab es auch nicht gehört. Ich bin nämlich taub.
-> ende
:still
kluge40: Was wird das? Das ist ein Befehl.
held: Die schießen nicht mehr.
> Er sieht das Loch an und dann die Ladung im Gras. Dann hebt er sie auf, steckt sie in den Beutel zurück und spuckt aus.
kluge40: Wenn da nachher einer rauskommt, Wieland, dann ist das deiner.`,
  },
};

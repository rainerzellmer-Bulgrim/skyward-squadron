/* ===== Einsatz „À terre!“, Landstraße zur Loire, 16. Juni 1940 =====
   Belegt: Im Mai und Juni 1940 flohen acht bis zehn Millionen Menschen nach Süden, zu Fuß, mit Karren, Kinderwagen und Matratzen auf dem Autodach („l’Exode“). Deutsche Flugzeuge griffen auch Straßen voller Flüchtender an, die Zahl der Toten ist nicht bekannt. Paris fiel am 14. Juni. Die Brücken über die Loire wurden in diesen Tagen von französischen Pionieren gesprengt, manche, während noch Menschen kamen.
   Die Angst vor der „Fünften Kolonne“ war groß: Wer mit fremdem Akzent sprach, wurde festgehalten. Bauern verkauften den Flüchtenden Wasser glasweise.
   Erfunden: Hannes, Madame Perrin, Odile, der Zahnarzt Lustig und sein Kinderwagen, die Straße, die Sperre und die Brücke.
   Man führt drei Leute und ruft den anderen. Wer rechtzeitig ruft, rettet die, die ihn hören; wer es bei der Sperre tut, verrät sich. Getroffene Menschen werden nicht gezeigt, nur dass sie liegen bleiben. Kinder trifft es nicht. Regeln für die Leute auf der Straße in 09-geraet.js */
const VOLK40 = ['fluecht40', 'fluecht40b', 'fluecht40c', 'fluecht40d', 'dame36c', 'herr36b', 'alter'], volk_ = (n, y0, y1, v) => Array.from({ length: n }, (_, i) => ({ volk: 1, seite: 'z', fried: 1, waffe: 'knueppel', tracht: VOLK40[(i * 3 + (y0 / 100 | 0)) % 7], x: 372 + (i * 37 + (y0 | 0)) % 84, y: y0 + (y1 - y0) * (i + .5) / n, a: -1.57, v0: v + (i * 5) % 9, bis: 30 })), PAPPEL40 = [...Array(8)].flatMap((_, i) => [[268, 2920 - i * 190, 40], [632, 2850 - i * 190, 42]]);
EINSAETZE.strasse = {
  id: 'strasse', name: 'À terre!', ort: 'Landstraße zur Loire', wann: '16. Juni 1940, am Nachmittag', mond: [.92, .8, 260], tag: 1, sonne: 1, ohne: 1, tarn: 1, scharf: .4, fang: 'gefasst', schwer: 'verwundet', wurf: { n: '', nie: 1 },
  gruppenwort: ['Bei dir:'],
  karte: {
    w: 900, h: 3000, saat: 1640, wellen: [[190, 4], [64, 1.6], [21, .6]], wiese: [[0, 0, 900, 40], [0, 300, 900, 3000]], asphalt: [[350, 330, 550, 3000]], weg: [[0, 1700, 350, 1760]], wasser: [[0, 40, 900, 300]], bruecke: [[366, 20, 534, 334]],
    graben: [{ p: [[314, 3000], [314, 1790]], b: 30, t: 14, wall: 2 }, { p: [[314, 1680], [314, 420]], b: 30, t: 14, wall: 2 }, { p: [[586, 3000], [586, 420]], b: 30, t: 14, wall: 2 }],
    trichter: [[690, 2360, 34, 13], [210, 980, 36, 14], [700, 700, 38, 14]], laub: PAPPEL40.map(([x, y, r], i) => [x, y, r, i]), beete: [[40, 2200, 210, 2560, 'kohl'], [690, 1900, 860, 2180, 'stangen']],
    kasten: [...PAPPEL40.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 40, 'stamm']),
      [486, 2220, 540, 2316, 24, 'fuhre40'], [470, 2610, 514, 2716, 24, 'auto40'], [596, 1980, 640, 2086, 24, 'auto40'], [488, 1010, 532, 1116, 24, 'auto40'], [240, 640, 284, 746, 24, 'auto40'],
      [30, 1540, 200, 1660, 60, 'haus'], [70, 1780, 180, 1850, 44, 'schuppen'], [226, 1716, 256, 1746, 18, 'brunnen'], [476, 1318, 610, 1334, 20, 'holz'], [612, 1290, 690, 1360, 34, 'bude'], [560, 1360, 604, 1390, 24, 'kiste40'],
      [350, 20, 366, 334, 26, 'gelaender'], [534, 20, 550, 334, 26, 'gelaender'], [300, 356, 344, 384, 18, 'kiste40'], [556, 356, 600, 384, 18, 'kiste40']],
  },
  held: { x: 420, y: 2900, a: -1.57, tracht: 'held40z', druck: 0, verband: 1 }, lampen: [],
  ruf: { knopf: 'RUFEN', worte: ['À terre!', 'Alle runter! À terre!', 'In den Graben! Au fossé!', 'Couchez-vous!'], r: 235, arg: .2, fremd: ['gend'], name: 'Akzent' }, strasse: { graben: [314, 586] },
  gruppen: { familie: [{ id: 'odile', tracht: 'odile40', klein: 1, kind: 1, mut: 1, v0: 104 }, { id: 'perrin', tracht: 'perrin40', v0: 58, trupp: 'perrin' }, { id: 'lustig', tracht: 'lustig40', v0: 66, trupp: 'lustig' }], wieder: [{ id: 'lustig3', tracht: 'herr36b', v0: 82, trupp: 'lustig3' }] },
  arbeit: [{ id: 'fuhre', x: 470, y: 2268, r: 40, dauer: 6, takt: 1, laut: 60, knopf: 'ANHEBEN', b: 'heben', wenn: 'merk fuhre_' }, { id: 'pumpe', x: 268, y: 1732, r: 44, dauer: 5, takt: .8, laut: 40, knopf: 'PUMPEN', b: 'heben', wenn: 'merk wasser_pumpt' }, { id: 'lustig', x: 432, y: 790, r: 44, dauer: 1.2, takt: .5, laut: 20, knopf: 'MITNEHMEN', b: 'heben', wenn: 'merk zurueck_' }],
  dinge: [], flieger: { takt: [7, 10], wenn: 'merk stuka_', typ: 'ju87', zahl: 1, laengs: 1 },
  trupps: {
    v1: volk_(9, 2500, 2860, 24), v2: volk_(10, 1900, 2380, 20), v3: volk_(8, 1380, 1760, 15), v4: volk_(10, 640, 1240, 22),
    gend: [{ waffe: 'k98', tracht: 'gend40', x: 486, y: 1352, a: 2.6, fried: 1, fix: 1, schwenk: .5 }, { waffe: 'k98', tracht: 'gend40', x: 336, y: 1304, a: 1.2, fried: 1, fix: 1, schwenk: .5 }, { waffe: 'k98', tracht: 'poilu40', x: 560, y: 1286, a: 2.2, fried: 1, fix: 1, schwenk: .4 }],
    bauer: [{ waffe: 'knueppel', tracht: 'pump40', x: 262, y: 1762, a: .3, fried: 1, fix: 1, schwenk: .3 }], fuhr: [{ waffe: 'knueppel', tracht: 'fluecht40c', x: 470, y: 2322, a: -.4, fried: 1, fix: 1, schwenk: .2 }],
    pion: [{ waffe: 'k98', tracht: 'poilu40', x: 380, y: 356, a: 1.57, fried: 1, fix: 1, schwenk: .4 }, { waffe: 'k98', tracht: 'poilu40', x: 520, y: 352, a: 1.9, fried: 1, fix: 1, schwenk: .4 }],
    lustig2: [{ waffe: 'knueppel', tracht: 'lustig40', x: 432, y: 770, a: 1.4, fried: 1, fix: 1, schwenk: .1 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['kommt familie 420 2934', 'rein v1', 'rein v2', 'rein fuhr', 'ziel Nach Süden, zur Loire', 'ende 2300 bis zur Kreuzung', 'tipp gehen', 'sag lustig Vorsicht mit dem Kinderwagen, Herr Wieland! Da ist meine Bohrmaschine drin!'] },
    { id: 'deutsch', wann: ['seit start 5'], tu: ['sag perrin Sagen Sie dem Herrn Zahnarzt, er soll nicht so laut deutsch sprechen.'] },
    { id: 'erst', wann: ['oben 2740'], tu: ['merk stuka_', 'sag odile Monsieur, was ist das für ein Vogel?', 'tipp ruf'] },
    { id: 'nach1', wann: ['ueberflogen 1', 'merk stuka_'], tu: ['punkt', 'sag perrin Weiter. Nicht hinsehen, Odile. Sieh auf den Käfig.'] },
    { id: 'fuhre', wann: ['nah 440 2330 150'], tu: ['merk fuhre_', 'sag fuhr Monsieur! Un coup de main! Nur kurz anheben, das Rad!', 'tipp fuhre'] },
    { id: 'fuhre2', wann: ['getan fuhre'], tu: ['merk strasse_fuhre', 'fort perrin', 'heil 1', 'sag fuhr Merci, mon vieux. Die Großmutter kann aufsitzen. Wir kommen gleich nach.'] },
    { id: 'hof', wann: ['oben 1960'], tu: ['punkt', 'rein v3', 'rein bauer', 'rein gend', 'ziel Links ist ein Brunnen, geradeaus eine Sperre', 'ende 1330 bis zur Sperre', 'vergiss stuka_', 'sag lustig Wasser! Da ist Wasser!'] },
    { id: 'wasser', wann: ['nah 268 1740 74', 'nicht wasser_'], tu: ['merk wasser_', 'blatt wasser'] },
    { id: 'pump2', wann: ['getan pumpe'], tu: ['merk strasse_wasser', 'sag odile Der Vogel trinkt auch!'] },
    { id: 'spricht', wann: ['nah 440 1340 210', 'nicht sperre_'], tu: ['sag lustig Herr Wieland, fragen Sie die Herren doch, ob hier ein Zug geht!', 'arg +.25', 'tipp akzent'] },
    { id: 'sperre', wann: ['nah 410 1372 66', 'nicht sperre_'], tu: ['merk sperre_', 'blatt sperre'] },
    { id: 'umweg', wann: ['oben 1290', 'nicht sperre_'], tu: ['merk sperre_', 'merk strasse_umweg', 'arg +.4', 'sag gend Hé! Vous là-bas! Halte!'] },
    { id: 'fest', wann: ['merk strasse_fest'], tu: ['aus gefasst'] },
    { id: 'offen', wann: ['merk sperre_', 'oben 1240'], tu: ['punkt', 'rein v4', 'merk stuka_', 'ziel Kein Baum mehr. Bis zur Brücke', 'ende 330 bis zur Brücke', 'sag lustig Ab hier sind wir auf dem Teller.'] },
    { id: 'bombe1', wann: ['oben 960'], tu: ['bombe 640 720 3.4', 'bombe 470 640 4.2', 'sag held Bomben! In den Graben!'] }, { id: 'bombe2', wann: ['oben 740'], tu: ['bombe 250 470 3', 'bombe 610 420 3.8'] },
    { id: 'rad', wann: ['oben 600'], tu: ['rein pion', 'fort lustig', 'rein lustig2', 'ziel Über die Brücke, bevor sie gesprengt wird', 'ende 40 über die Loire', 'sag pion Dernier passage! In einer halben Minute geht sie hoch! Courez!'] },
    { id: 'rad2', wann: ['seit rad 2.4'], tu: ['sag lustig2 Das Rad! Herr Wieland! Das Rad ist ab!'] },
    { id: 'bruecke', wann: ['nah 450 420 90', 'nicht frage_'], tu: ['merk frage_', 'blatt bruecke'] },
    { id: 'zurueck', wann: ['merk strasse_zurueck'], tu: ['merk zurueck_', 'ziel Zurück zu Lustig, und dann laufen', 'ende 432,790 bis zu Lustig'] },
    { id: 'hatihn', wann: ['getan lustig'], tu: ['fort lustig2', 'kommt wieder 432 800', 'merk hatihn_', 'ziel Lauf!', 'ende 40 über die Loire', 'sag lustig3 Der Bohrer bleibt da. Er bleibt da! Ich hab es gesagt, ich hab es gesagt.'] },
    { id: 'eile', wann: ['seit bruecke 18', 'nicht drueben_'], tu: ['sag pion Quinze secondes!', 'schlag .2'] },
    { id: 'heran', wann: ['oben 46'], tu: ['merk drueben_', 'heil 2'] },
    { id: 'mitihm', wann: ['merk drueben_', 'merk hatihn_'], tu: ['merk strasse_lustig'] }, { id: 'ohneihn', wann: ['merk drueben_', 'nicht hatihn_'], tu: ['merk strasse_ohne'] },
    { id: 'schluss', wann: ['merk drueben_'], tu: ['aus bruecke'] },
    { id: 'hoch', wann: ['seit bruecke 34', 'nicht drueben_'], tu: ['vergiss stuka_', 'bombe 450 180 .3', 'schlag 1', 'merk weg_', 'sag held Runter!'] },
    { id: 'hoch2', wann: ['seit hoch 3'], tu: ['stuerz 366 90 534 250 14', 'ziel Die Brücke ist fort'] },
    { id: 'hoch3', wann: ['seit hoch2 2', 'merk hatihn_'], tu: ['merk strasse_lustig'] }, { id: 'ufer', wann: ['seit hoch2 3'], tu: ['aus ufer'] },
    { id: 'wund', wann: ['war volkwund'], tu: ['merk liegen_'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Odile, Madame Perrin und Herr Lustig gehen dir nach.', 'W A S D: gehen. Odile, Madame Perrin und Herr Lustig gehen dir nach.'],
    ruf: ['Die Sirene kommt vor dem Flugzeug. RUFEN, sofort: Wer dich hört, läuft in den Graben. Dann selber in den Graben und HINLEGEN.', 'Die Sirene kommt vor dem Flugzeug. R ruft: Wer dich hört, läuft in den Graben. Dann selber in den Graben und hinlegen (Leertaste).'],
    fuhre: ['Am Karren kannst du ANHEBEN. Es dauert sechs Sekunden, und du kannst jederzeit loslassen.', 'Am Karren kannst du mit E anheben. Es dauert sechs Sekunden, und du kannst jederzeit loslassen.'],
    akzent: ['Vor Gendarmen verrät dich jedes laute Wort. Der Balken oben zeigt, was sie von dir halten.', 'Vor Gendarmen verrät dich jedes laute Wort. Der Balken oben zeigt, was sie von dir halten.'],
    flieger: ['Sirene! RUFEN und in den Graben.', 'Sirene! Rufen (R) und in den Graben.'],
  },
  ausgaenge: ['bruecke', 'ufer', 'gefasst', 'verwundet'], tafel: { gefasst: ['Festgenommen', '„Il parle comme un Boche.“ Mehr braucht es nicht. Sie führen dich in den Schuppen hinter der Sperre.'], verwundet: ['Getroffen', 'Du liegst im Graben und siehst Pappeln. Eine Frau in Schwarz hält dir einen Vogelkäfig vors Gesicht, damit du nicht einschläfst.'] }, ende: { y: 2300, t: 'bis zur Kreuzung' },
  zahlen: S => ({ gewarnt: S.gewarnt_ || 0, liegen: S.volk_ || 0 }), bericht(S, w) { if ((S.gewarnt_ || 0) >= 8) w.strasse_gerufen = 1; if (S.volk_) w.strasse_liegen = 1; },
  rufen: { horch: ['Qui est-ce ?'], alarm: ['Halte !'], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { volkwund: ['perrin: Komm, Odile. Komm weiter. Er schläft.', 'lustig: Ich bin Zahnarzt. Ich bin nur Zahnarzt.'], gastwund: ['lustig: Das ist nichts. Ein Kratzer. Weiter.'], wund: ['odile: Monsieur, Sie bluten.'] },
  szenen: {
    wasser: `
@ dorf +zaun | pump40 m nah | alte40 ml muede | du r
> Der Bauer steht an seiner Pumpe wie an einer Kasse. Vor ihm stehen zwanzig Leute, und jeder hat Kleingeld in der Hand.
pump40: Deux francs le verre. Zwei Francs das Glas. Der Krieg ist teuer.
> Madame Perrin zählt ihre Münzen. Es reicht für ein Glas, und sie hält es Odile hin. Odile gibt dem Kanarienvogel davon.
?? Der Bauer verkauft Wasser aus seinem Brunnen, und die Leute haben kein Geld mehr. Er sieht dich an: Du bist der Einzige hier, der größer ist als er. Was tust du?
? Selber an den Schwengel gehen und für alle pumpen. {wasser_pumpt, arg_} -> pumpt
? Bezahlen, für euch vier, und weitergehen. -> zahlt
? Ihn fragen, was das Glas kostet, wenn die Deutschen kommen. {strasse_wasser} -> fragt
:pumpt
> Du schiebst ihn zur Seite, nicht grob, nur so, wie man einen Stuhl wegstellt. Er sagt etwas von Gendarmen. Zwanzig Leute sehen ihn an, und er sagt nichts mehr.
-> ende
:zahlt
> Acht Francs. Er beißt in jede Münze. Hinter euch rechnet eine Frau laut aus, wie oft sie ihren Ehering teilen kann.
-> ende
:fragt
pump40: Wieso? Sind sie denn schon da?
held: Morgen. Übermorgen. Die trinken umsonst.
> Er schaut die Straße hinauf. Dann nimmt er die Hand vom Schwengel und geht ins Haus. Die Pumpe lässt er stehen. Die Leute drängen sich nicht einmal, so sehr wundern sie sich.`,
    sperre: `
@ strasse +zaun | gend40 l nah | poilu40 ml helm | du r nah
gend40: Papiere.
> Du hast einen Lagerausweis aus Colombes. Darauf steht: ressortissant ennemi, feindlicher Ausländer. Die Straße ist voll von Gerüchten über Deutsche in Nonnenkleidern, die den Fliegern winken.
gend40: Sie sagen ja nichts, Monsieur. Von wo sind Sie?
?? Der Gendarm will hören, wie du sprichst. Hinter ihm steht ein Soldat mit dem Gewehr. Wie kommst du an ihm vorbei?
? Die Wahrheit sagen: Deutscher, aus Berlin, auf der Flucht vor den Deutschen. {strasse_wahr} -> wahr
{wenn strasse_fuhre}? Nichts sagen und auf Madame Perrin zeigen, die oben auf dem Karren sitzt. -> perrin
{wenn !strasse_fuhre}? Odile auf den Arm nehmen und nichts sagen. -> odile
? Auf Französisch lügen: Elsässer, aus Straßburg. -> luege
:wahr
> Er liest den Ausweis zweimal. Dann liest er Lustigs Ausweis, auf dem dasselbe steht. Hinter euch hupt es.
{wenn strasse_wasser}gend40: Die Leute vom Brunnen reden von einem Großen, der gepumpt hat. Waren Sie das?
{wenn strasse_wasser}> Er gibt dir den Ausweis zurück, gefaltet, mit der Schrift nach innen. „Den zeigen Sie besser keinem mehr“, sagt er.
{wenn !strasse_wasser}gend40: Vor Hitler geflohen. Das sagen sie alle. Warten Sie dort drüben.
{wenn !strasse_wasser}> Du wartest zwei Minuten. Dann kommt die Sirene, alles springt, und als er den Kopf wieder hebt, geht ihr schon.
-> ende
:perrin
> Madame Perrin sieht von ihrem Karren herunter wie von einer Kanzel.
perrin40: Das ist mein Neffe. Er ist taubstumm. Und der Herr mit dem Kinderwagen ist sein Arzt.
> Der Gendarm sieht den Kinderwagen an, aus dem ein Pedal ragt. Er überlegt sichtlich, ob er danach fragen will. Dann winkt er.
-> ende
:odile
> Odile hält den Käfig hoch. „Er heißt Maurice“, sagt sie. „Nach Maurice Chevalier. Aber er singt nicht mehr, seit Paris.“
> Der Gendarm beugt sich vor und pfeift dem Vogel etwas vor. Der Vogel sieht ihn an. Dann winkt er euch durch, alle vier, und Maurice zuerst.
-> ende
:luege
held: Strasbourg. Alsacien.
gend40: Ach. Ich auch. Welche Straße?
> Du sagst die einzige Straße, die es in jeder Stadt gibt. Er lächelt, und du weißt, dass er dir nicht glaubt.
{wenn strasse_wasser}> Aber neben ihm flüstert eine Frau etwas und zeigt zurück, zum Brunnen. Er seufzt und winkt.
{wenn !strasse_wasser}> Er schreibt etwas in ein Heft, sehr lange. Es kostet euch eine Viertelstunde. Dann kommt ein Oberst im Auto, der auch nach Süden will, und die Sperre geht für alle auf.`,
    bruecke: `
@ strasse rauch | poilu40 l nah helm | du r
> Der Leutnant der Pioniere hat eine Uhr in der einen Hand und die Zündmaschine in der anderen. Unter dem Geländer laufen Drähte.
poilu40: Allez, allez! Sie sind die Letzten. In dreißig Sekunden ist hier Schluss.
> Dreihundert Schritt hinter dir steht Lustig neben seinem Kinderwagen und versucht, ein Rad anzuschrauben. Er hat den Hut in den Nacken geschoben wie bei der Arbeit.
?? Lustig kommt nicht los von seiner Bohrmaschine, und die Brücke wartet nicht. Was machst du?
? Zurücklaufen und ihn holen. {strasse_zurueck}
? Odile an die Hand nehmen und über die Brücke gehen. {strasse_vor}`,
  },
};

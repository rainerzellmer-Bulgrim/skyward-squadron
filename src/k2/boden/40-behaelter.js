/* ===== Einsatz „Zwischen den Linien“, Cholm, Nacht zum 6. Februar 1942 =====
   Belegt: Cholm am Lowat war vom 21. Januar bis zum 5. Mai 1942 eingeschlossen, bei bis zu 46 Grad Kälte. Der Landeplatz lag unter Beschuss vor der eigenen Linie; am 3. Februar gingen dort drei Ju 52 verloren, danach wurde abgeworfen und mit Lastenseglern versorgt.
   Was abgeworfen wurde, fiel oft zwischen die Linien, und beide Seiten holten es sich nachts. In den Kellern lagen Verwundete und Einwohner nebeneinander.
   „Anna und Marta baden“ stand in sowjetischen Deutschbüchern; Deutsch war dort bis 1941 die häufigste Fremdsprache.
   Erfunden: die Begegnung, Mitja, der Unterarzt, der Posten und der Behälter.
   Die Regel ist die Kälte (09-kaelte.js), dazu ein Schlitten und eine Last, die einer allein nicht bewegt. */
const cholm_ = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .16, tracht, x, y, a, seh: 260, ...o });
EINSAETZE.behaelter = {
  id: 'behaelter', name: 'Zwischen den Linien', ort: 'Cholm', wann: '6. Februar 1942, kurz vor Mitternacht, einundvierzig Grad Kälte', mond: [.44, .52, 400], schnee: { sturm: .25 }, ohne: 1, tarn: 1, scharf: .55, fang: 'gefangen', schwer: 'verwundet', wurf: { n: 'Eis' }, laut: '', grenze: [0, 1500],
  karte: {
    w: 900, h: 2040, saat: 4202, wellen: [[210, 4], [70, 2.4], [22, .9]], keller: [[300, 1740, 600, 1950]], stufen: [[424, 1690, 478, 1740]], verschneit: 1,
    schutt: [[60, 1580, 210, 1680, 20], [690, 1590, 860, 1690, 20]], draht: [{ p: [[40, 1412], [210, 1404], [370, 1418]], b: 30 }, { p: [[540, 1408], [700, 1416], [870, 1402]], b: 30 }, { p: [[80, 480], [240, 474], [400, 486]], b: 30 }, { p: [[560, 450], [700, 458], [830, 446]], b: 30 }],
    trichter: [[470, 640, 62, 17], [330, 760, 34, 11], [600, 820, 36, 12], [280, 930, 36, 12], [430, 930, 30, 10], [720, 960, 34, 11], [200, 1120, 34, 11], [330, 1270, 36, 12], [560, 1330, 32, 10], [700, 1300, 34, 11], [180, 700, 34, 11], [690, 640, 34, 11], [560, 520, 32, 10], [360, 560, 30, 10]],
    kasten: [
      [286, 1726, 424, 1740, 34, 'mauer43'], [478, 1726, 614, 1740, 34, 'mauer43'], [286, 1740, 300, 1964, 34, 'mauer43'], [600, 1740, 614, 1964, 34, 'mauer43'], [286, 1950, 614, 1964, 34, 'mauer43'], [0, 1740, 286, 2040, 44, 'ruine43'], [614, 1740, 900, 2040, 44, 'ruine43'], [286, 1964, 614, 2040, 40, 'ruine43'],
      [535, 1772, 565, 1802, 22, 'fass43'], [40, 1510, 424, 1536, 24, 'wall42'], [486, 1510, 870, 1536, 24, 'wall42'],
      [440, 985, 496, 1290, 38, 'ju43_', 0, 'rumpf'], [496, 1056, 760, 1132, 18, 'ju43_', 0, 'flaeche'], [372, 1062, 440, 1128, 18, 'ju43_', 0, 'stumpf'],
      [428, 628, 506, 652, 14, 'bombe42', 0, .1], [540, 560, 640, 628, 3, 'schirm42']],
  },
  held: { x: 470, y: 1840, a: -1.57, tracht: 'held43', druck: 0, verband: 0 }, schlitten: { x: 452, y: 1640, a: -1.57 },
  kalt: {
    ab: 88, auf: 5.5, mehr: 90, voll: 200, aus: 'erfroren', innen: [[300, 1740, 600, 1950], [496, 1132, 760, 1236]],
    ofen: [{ id: 'keller', x: 550, y: 1787, r: 100, an: 1, immer: 1 }, { id: 'dose', x: 640, y: 1172, r: 78, an: 0, nah: 1, licht: 90 }], holz: [], gabe: [],
  },
  leucht: { takt: [11, 18], alarm: [6, 9], b: 30, d: 6.5 },
  schuss: [{ x0: 60, y0: 480, x1: 860, y1: 1480, von: [290, 150], bis: [320, 160], z: 60, zz: 15, n: 7, vor: 1, ruhe: 2.6, takt: .1, streu: .055, wenn: 'licht_ & nicht behaelter_hand' }, { x0: 60, y0: 480, x1: 860, y1: 1480, von: [680, 150], z: 60, zz: 15, n: 6, vor: .7, ruhe: 1.6, takt: .1, streu: .045, wenn: 'licht_ & merk behaelter_pistole' }],
  arbeit: [
    { id: 'dose', x: 640, y: 1172, r: 40, dauer: 2.6, takt: .9, laut: 0, knopf: 'BENZIN ANZÜNDEN', b: 'feuer' },
    { id: 'allein', x: 470, y: 668, r: 42, dauer: 2.2, takt: .8, laut: 70, knopf: 'UMDREHEN', b: 'heben' },
    { id: 'zusammen', x: 470, y: 668, r: 46, dauer: 3.4, takt: .85, laut: 120, knopf: 'UMDREHEN', b: 'heben', wenn: 'merk zuzweit_' },
  ],
  dinge: [],
  trupps: {
    arzt: [cholm_('sani43', 520, 1830, 2.6, { id: 'wessel' }), cholm_('kessel43c', 330, 1780, 0, { liegt: 1 }), cholm_('kessel43', 332, 1826, .1, { liegt: 1 }), cholm_('kessel43b', 330, 1872, -.1, { liegt: 1 }), cholm_('baba43', 334, 1916, 0, { liegt: 1 }), cholm_('kolja43', 380, 1922, -.4), cholm_('kessel43c', 570, 1880, 3.1, { liegt: 1 }), cholm_('kessel43', 566, 1922, 3.2, { liegt: 1 })],
    wache: [cholm_('posten42', 404, 1556, -1.4, { id: 'posten', waffe: 'k98' }), cholm_('posten42', 560, 1558, -1.7, { waffe: 'k98' })],
    mitja: [cholm_('mitja42', 470, 600, 1.57, { id: 'mitja' })],
    holer: [{ waffe: 'ppsch', tracht: 'rot43', x: 300, y: 380, a: 1.2, id: 'starschina', mut: 1, rund: 1, pfad: [[360, 500, 2], [450, 580, 6], [610, 520, 4], [420, 700, 4]] }, { waffe: 'ppsch', tracht: 'rot43', x: 600, y: 370, a: 1.9, mut: 1, rund: 1, pfad: [[580, 520, 2], [520, 590, 6], [380, 620, 4], [560, 720, 4]] }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein arzt', 'rein wache', 'ziel Hol den Behälter', 'ende 452,1650 zum Schlitten', 'tipp schlitten'] },
    { id: 's1', wann: ['seit start 1.6'], tu: ['sag wessel Fünf sind gefallen. Einer liegt draußen, hinter Ihrer Ju. Verbandzeug, wenn wir Glück haben.'] }, { id: 's2', wann: ['seit s1 5.5'], tu: ['sag wessel Seit gestern verbinde ich mit Gardinen.'] },
    { id: 'raus', wann: ['oben 1700'], tu: ['punkt'] }, { id: 'hat', wann: ['zieht_'], tu: ['ende 470,690 bis zum Behälter', 'tipp kalt'] },
    { id: 'wall', wann: ['nah 455 1570 70'], tu: ['sag posten Parole ist Narwa. Merk sie dir, ich merk mir nichts mehr.'] },
    { id: 'feld', wann: ['oben 1490'], tu: ['punkt', 'tipp feld'] },
    { id: 'ju', wann: ['nah 600 1190 170', 'oben 1400'], tu: ['sag held Da ist sie. Am Dienstag hab ich dich noch gelandet.', 'tipp dose'] },
    { id: 'brennt', wann: ['getan dose'], tu: ['heiz dose 34', 'sag held Dreißig Sekunden Sprit. Mehr war nicht mehr drin.'] },
    { id: 'da', wann: ['nah 470 668 90'], tu: ['punkt', 'sag held Der Deckel liegt unten. Natürlich.'] },
    { id: 'gehtnicht', wann: ['getan allein'], tu: ['sag held Zwei Zentner. Und er ist angefroren.', 'rein mitja'] },
    { id: 'mitja', wann: ['seit gehtnicht 2.4'], tu: ['blatt mitja'] },
    { id: 'zuz', wann: ['merk behaelter_hand'], tu: ['merk zuzweit_', 'ziel Umdrehen, zusammen', 'waerme .25'] }, { id: 'zuz2', wann: ['merk behaelter_pistole'], tu: ['merk zuzweit_', 'ziel Umdrehen lassen', 'waerme .25'] },
    { id: 'zaehlt', wann: ['tut zusammen', 'merk behaelter_hand'], tu: ['sag mitja Ras. Dwa.'] }, { id: 'zaehlt2', wann: ['seit zaehlt 1.4'], tu: ['sag held Drei.'] },
    { id: 'offen', wann: ['getan zusammen', 'merk behaelter_hand'], tu: ['blatt teilen'] }, { id: 'offen2', wann: ['getan zusammen', 'merk behaelter_pistole'], tu: ['blatt nehmen'] },
    { id: 'suchen', wann: ['seit mitja 24', 'oben 900'], tu: ['rein holer', 'sag starschina Mitja! Gdje ty tam?'] }, { id: 'suchen2', wann: ['seit suchen 2.6', 'merk behaelter_hand'], tu: ['sag mitja Geh. Geh!'] },
    { id: 'voll', wann: ['seit offen .4', 'schlittennah 470 640 190'], tu: ['beladen 2 Verbandzeug', 'merk voll_', 'geh mitja 470 300'] }, { id: 'voll2', wann: ['seit offen2 .4', 'schlittennah 470 640 190'], tu: ['beladen 4 alles', 'merk voll_', 'geh mitja 470 300'] },
    { id: 'fehlt', wann: ['seit mitja .5', 'nicht voll_', 'nicht behaelter_fort', 'getan zusammen'], tu: ['sag held Der Schlitten steht noch hinten. Ohne den geht nichts.', 'ziel Hol erst den Schlitten her'] },
    { id: 'ab', wann: ['merk voll_'], tu: ['punkt', 'ziel Zieh den Schlitten heim', 'ende 452,1660 bis zum Keller', 'tipp heim'] }, { id: 'ab2', wann: ['merk behaelter_fort'], tu: ['punkt', 'merk behaelter_leer', 'waerme .3', 'ziel Zurück in den Keller', 'ende 452,1660 bis zum Keller'] },
    { id: 'still', wann: ['seit ab 5', 'merk behaelter_hand', 'licht_', 'unten 760'], tu: ['sag held Er sieht mich. Er muss mich sehen. Warum schießt er nicht?'] }, { id: 'still2', wann: ['seit still 9', 'licht_'], tu: ['sag held Der Gurt. Vielleicht ist nur der Gurt gefroren.'] },
    { id: 'eins', wann: ['seit ab 3', 'merk behaelter_pistole'], tu: ['bombe 520 900 2.4', 'bombe 400 1080 4'] }, { id: 'mitn', wann: ['schlittennah 452 1470 60', 'merk voll_'], tu: ['merk nahda_'] },
    { id: 'parole', wann: ['unten 1452', 'merk voll_', 'nah 455 1500 120'], tu: ['punkt', 'blatt parole'] }, { id: 'parole2', wann: ['unten 1452', 'merk behaelter_fort', 'nah 455 1500 120'], tu: ['blatt parole'] },
    { id: 'wart', wann: ['merk behaelter_wartet'], tu: ['waerme -.32'] },
    { id: 'ziel', wann: ['merk voll_', 'schlittennah 452 1650 74', 'seit parole .3'], tu: ['aus zurueck'] }, { id: 'ziel2', wann: ['seit parole2 .3', 'unten 1700'], tu: ['aus zurueck'] },
    { id: 'verg', wann: ['merk voll_', 'unten 1700', 'nicht nahda_'], tu: ['sag wessel Und wo ist der Schlitten?'] },
  ],
  tipps: {
    schlitten: ['Draußen steht ein Bootsschlitten. Stell dich daneben und tippe auf ZIEHEN. Mit dem Seil in der Hand kannst du nicht laufen.', 'Draußen steht ein Bootsschlitten. Stell dich daneben und drück E zum Ziehen. Mit dem Seil in der Hand kannst du nicht laufen.'],
    kalt: ['Einundvierzig Grad. Du hast gut eine Minute, dann brauchst du Wärme oder Windschatten.', 'Einundvierzig Grad. Du hast gut eine Minute, dann brauchst du Wärme oder Windschatten.'],
    feld: ['Wenn eine Leuchtkugel brennt, schießen sie. HINLEGEN, in einen Trichter oder hinter das Wrack. Aber im Schnee liegen kühlt doppelt so schnell aus.', 'Wenn eine Leuchtkugel brennt, schießen sie. Hinlegen (Leertaste), in einen Trichter oder hinter das Wrack. Aber im Schnee liegen kühlt doppelt so schnell aus.'],
    dose: ['Unter der Tragfläche ist Windschatten. Im Tank ist noch ein Rest Benzin: Eine Konservendose voll davon brennt eine halbe Minute. Einmal.', 'Unter der Tragfläche ist Windschatten. Im Tank ist noch ein Rest Benzin: Eine Konservendose voll davon (E) brennt eine halbe Minute. Einmal.'],
    heim: ['Beladen ist der Schlitten langsam, und die Kufen hört man weit. Nimm das Seil wieder auf (ZIEHEN).', 'Beladen ist der Schlitten langsam, und die Kufen hört man weit. Nimm das Seil wieder auf (E).'],
  },
  ausgaenge: ['zurueck', 'erfroren', 'verwundet', 'gefangen'], tafel: { erfroren: ['Der Schnee ist weich', 'Du wolltest nur kurz liegen bleiben. Es wird warm, und das stimmt nicht.'], verwundet: ['Getroffen', 'Der Schlitten rutscht noch ein Stück ohne dich weiter.'], gefangen: ['Eine Zunge', 'Sie sind zu zweit und leiser als der Schnee. Der eine flucht, der andere hebt deine Mütze auf und setzt sie dir wieder auf.'] }, ende: { y: 1500, t: 'durch den Schneewall' },
  bericht() { },
  rufen: { horch: ['Tscho eto?', 'Slýschisch?'], alarm: ['Fritz! Derschí jewó!', 'Stoj!'], bombe: [], verloren: ['Uschól.', 'Gdje on?'], laden: [], vor: ['Obchodí!'], unten: [], haende: [], weg: ['Nasád!'] },
  rufe: { klamm: ['held: Die Finger. Ich hab keine Finger mehr.'], starr: ['held: Nicht hinsetzen. Bloß nicht hinsetzen.'], wund: ['held: Mich hat’s. Weiter, weiter.'], wiederwarm: ['held: Jetzt tut es weh. Gut so.'] },
  szenen: {
    mitja: `
@ schnee nacht | mitja42 l | du r nah pelzmuetze
> Auf der anderen Seite des Trichters liegt einer. Er liegt da schon länger, auf seiner Mütze ist Schnee, der nicht schmilzt. Neben ihm ein Schlitten wie deiner, nur kleiner. Er sieht den Behälter an, dann dich, und beide seht ihr dasselbe: Der Deckel liegt unten.
> Er ist höchstens achtzehn. Sein Gewehr steckt mit dem Lauf im Schnee. Deine Pistole ist in der Jacke, an der warmen Seite.
mitja42: Anna und Marta baden.
> Du glaubst, du hast dich verhört.
mitja42: Anna badet. Marta badet. Das ist Schule. Fünfte Klasse.
> Mehr Deutsch hat er nicht, und dir fällt kein russisches Wort ein, das man zu jemandem sagen kann. Eure Atemwolken stehen über dem Behälter und werden eine.
?? Allein bekommt ihn keiner von euch herum. Was tust du?
? Auf den Behälter zeigen und die Hände anhauchen. „Umdrehen. Zusammen.“ {behaelter_hand} -> hand
? Die Pistole ziehen. „Du drehst. Ich sehe zu.“ {behaelter_pistole} -> pistole
? Rückwärts aus dem Trichter kriechen, ganz langsam. {behaelter_fort} -> fort
:hand
mitja42: Um-dre-hen.
> Er probiert das Wort wie etwas Heißes. Dann zieht er die Fäustlinge aus, zeigt auf die Griffe und sagt auch eines: „Wmeste.“ Du verstehst es sofort.
-> ende
:pistole
> Er sieht auf die Pistole und nicht erschrocken, eher enttäuscht, wie in der Schule, wenn einer abschreibt. Dann zieht er die Fäustlinge aus, weil man mit Fäustlingen die Griffe nicht fassen kann.
-> ende
:fort
> Er rührt sich nicht. Du auch nicht, außer rückwärts. Als du über den Rand bist, liegt er immer noch da, und du weißt, dass er jetzt allein davorliegt und genauso wenig weggehen kann wie du vorhin.`,
    teilen: `
@ schnee nacht | mitja42 l | kiste 50 92 s90 | du r nah pelzmuetze
> Er kippt mit einem Laut, den man bis Moskau hört. Ihr liegt beide flach und wartet. Nichts.
> Unter dem Deckel ein Zettel: „Haltet aus! Eure Fliegerhorstkompanie.“ Darunter vier Pakete Verbandzeug, zwei Säcke Hartbrot, ein Sack Handschuhe und zwei Kästen Munition für das Maschinengewehr.
> Mitja zeigt auf sich, damit du weißt, dass er so heißt. Dann zeigt er auf die Säcke, auf dich, auf sich, und hebt die Schultern.
?? Wie teilt ihr?
? Das Verbandzeug für dich, das Brot für ihn. {behaelter_verband} -> verband
? Von allem jedem die Hälfte. {behaelter_haelfte} -> haelfte
:verband
> Er schüttelt den Kopf, bricht einen Sack auf und stopft dir vier Scheiben Hartbrot in die Jacke. Du nimmst ein Verbandpäckchen und stopfst es in seine. Mehr Verhandlung gibt es nicht.
-> kasten
:haelfte
> Zwei Pakete, ein Sack. Zwei Pakete, ein Sack. Die Handschuhe teilt ihr paarweise, und einmal lacht er, weil er zwei linke erwischt hat, und dann hält er sich selbst den Mund zu.
-> kasten
:kasten
> Bleiben die zwei Kästen. Sechshundert Schuss. Ihr seht beide lange hin.
?? Was wird mit der Munition?
? In den Schnee damit, und Schnee darüber. {behaelter_vergraben} -> grab
? Einen auf deinen Schlitten heben. Den anderen soll er haben. {behaelter_munition} -> munition
:grab
> Ihr grabt mit den Händen, jeder auf seiner Seite. Es geht schnell. Als die Kästen weg sind, klopft er den Schnee fest wie ein Beet.
mitja42: Anna und Marta baden.
held: Ja. Genau.
-> ende
:munition
> Er nimmt seinen und du deinen. Keiner sieht den anderen dabei an. Ihr habt gerade dafür gesorgt, dass morgen auf beiden Seiten wieder geschossen werden kann, und das wisst ihr.`,
    nehmen: `
@ schnee nacht | mitja42 l | kiste 50 92 s90 | du r nah pelzmuetze
> Er kippt ihn allein, mit der Schulter und mit den bloßen Händen. Es dauert, und an der einen Stelle, wo er festgehalten hat, bleibt etwas am Metall. Er sagt nichts. Er sieht nur nach.
> Vier Pakete Verbandzeug, zwei Säcke Hartbrot, ein Sack Handschuhe, zwei Kästen Munition. Er lädt alles auf deinen Schlitten, ordentlich, das Schwere nach unten. Seine Fäustlinge liegen noch im Schnee.
?? Er steht da mit leeren Händen und wartet, was du jetzt tust. Und?
? Ihm ein Paar Handschuhe und einen Sack Brot hinwerfen. {behaelter_handschuh} -> gibt
? Nichts. Rückwärts gehen, die Pistole oben. {behaelter_alles} -> nichts
:gibt
> Er fängt sie nicht auf. Er lässt sie liegen, bis du über den Rand bist. Dann hörst du, wie er sie anzieht.
-> ende
:nichts
mitja42: Anna badet. Marta badet.
> Er sagt es sehr leise. Du wünschst dir, er hätte geflucht.`,
    parole: `
@ schnee nacht | posten42 l | du r pelzmuetze
> Hinter der Schneemauer klickt etwas, das du gut kennst.
posten42: Parole!
held: Narwa!
posten42: Falsch. Seit Mitternacht gilt eine neue.
> Es ist eine Minute nach zwölf, vielleicht zwei. Er heißt Ewald und hat seit vier Tagen nicht geschlafen, und sein Finger liegt da, wo er nicht liegen sollte.
?? Die neue kennst du nicht. Was rufst du?
? „Ick hab keene neue. Ick hab ’n Schlitten, und ick hab die Schnauze voll.“ {behaelter_berlin} -> berlin
? „Ewald. Vor zwei Stunden hast du mir selbst gesagt, dass du dir nichts merkst.“ {behaelter_ewald} -> ewald
? Nichts. Hinlegen und warten, bis die Ablösung kommt. {behaelter_wartet} -> wartet
:berlin
> Es ist lange still.
posten42: Welcher Bezirk?
held: Treptow. Kiefholzstraße. Hinterhaus.
posten42: So flucht kein Russe. Komm rein.
-> ende
:ewald
> Es klickt noch einmal, diesmal in die andere Richtung.
posten42: Ich weiß die neue auch nicht. Ich weiß nur, dass es eine gibt.
> Dann lacht er, und es klingt, als würde er gleich damit aufhören und mit etwas anderem anfangen.
-> ende
:wartet
> Zwanzig Minuten. Du zählst Zehen und kommst nicht mehr auf zehn. Dann eine zweite Stimme, ausgeruht und verärgert: „Mensch, Ewald, das ist der Flieger!“`,
  },
};

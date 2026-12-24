/* ===== FLIEGEN: Aufklärer in Masuren, Februar 1915 =====
   Winterschlacht in Masuren: Vom 7. bis 22. Februar 1915 umfassten zwei deutsche Armeen im Schneesturm die russische Zehnte. Ihr XX. Korps blieb im Wald von Augustów stecken und ergab sich am 21. Februar, ohne Brot und ohne Patronen. Am 14. Februar war Lyck wieder deutsch */
FLUEGE.verirrt = {
  id: 'verirrt', name: 'Verirrt', ort: 'Flugplatz Lyck', wann: '17. Februar 1915', karte: 'masuren', zeit: 'schnee', sonne: [.6, -.6, .4], wind: { w: 3, a: 92, boe: .2 }, masch: 'albb2', start: { x: 1090, y: -545, k: 270 }, leute: ZU_ZWEIT, saecke: 1, sackart: 1, kreis: [4430, -1830, 70], hart: .5, fuer: EGON,
  kalk: [['kreuz', 4430, -1830, 16, '#8a2f28']], dazu: ['zelt 4330 -1880 90', 'wagen 4350 -1850 40', 'wagen 4362 -1846 40', 'heu 4225 1165', 'heu 4236 1158'], kolonne: { p: [7500, 200, 8300, 0, 9200, -100, 10600, -400], v: .16, von: 2700, teile: () => ['zug', 'wagen', 'geschuetz', 'geschuetz', 'zug', 'zug', 'wagen', 'geschuetz', 'zug', 'reiter', 'wagen', 'wagen', 'zug', 'geschuetz', 'geschuetz', 'geschuetz', 'zug', 'zug', 'wagen', 'zug', 'geschuetz', 'zug', 'wagen', 'zug', 'zug', 'geschuetz', 'geschuetz', 'zug', 'wagen', 'zug', 'zug', 'reiter', 'zug', 'wagen', 'zug', 'geschuetz', 'zug', 'zug', 'wagen', 'wagen', 'zug', 'zug', 'geschuetz', 'zug', 'zug', 'wagen', 'zug', 'zug', 'zug', 'reiter', 'wagen', 'zug', 'zug', 'geschuetz', 'zug', 'zug'] }, graeben: [{ p: [8100, 40, 9200, -100, 10500, -380], h: 190, n: .8 }],
  rauch: [[4290, 1310], [4345, 1262, .7]], orte: { platz: [820, -540], raigrod: [4000, -2000], hof: [4300, 1300], wald1: [8800, -60], wald2: [9850, -240], stab: [4430, -1830] }, hochs: { hof: 5, wald1: 4, wald2: 4, stab: 3, raigrod: 8 }, beob: { wald1: { r: 430, h: [130, 460], s: 6, t: 'zählt Geschütze' }, wald2: { r: 430, h: [130, 460], s: 6, t: 'zählt Regimenter', wenn: 'g1_' } },
  figuren: { bauer: { x: 4300, y: 1215, k: 180, art: 'russe', spaeter: 1 }, stab1: { x: 4350, y: -1862, k: 60, art: 'offizier' }, stab2: { x: 4346, y: -1857, k: 70, art: 'feldgrau' } },
  szenen: { bauer: `
@ dorf schnee | alter_ l zeigt pelzmuetze | du mr leder haube | [egon.kennt ? egon | offizier] r nah leder haube +brief
> Ein alter Mann mit Pelzmütze. Er sieht die Kreuze auf den Flügeln an, dann euch, und entscheidet sich für höflich.
held: Guten Tag. Wo ist der Krieg?
> Er zeigt nach Osten. Dann zeigt er nach Westen. Dann zeigt er auf sein Dach, in dem ein Loch ist.
?? Für mehr als eine Frage reicht sein Deutsch nicht. Was fragst du?
? „Wo ist Augustów?“ {nach_bahn} -> bahn
? „Wer ist im Wald?“ {nach_wald} -> wald
:bahn
alter_: Die Bahn. Immer die Bahn.
> Er malt mit dem Stiefel einen Strich in den Schnee und am Ende ein Kreuz. Es ist die beste Karte, die ihr heute gesehen habt.
-> ende
:wald
alter_: Viele. Alle hungrig. Sie fragen auch, wo der Krieg ist.
> Er hält die Hand vor den Mund und macht das Kauen nach. Dann schüttelt er den Kopf und zeigt an der Bahn entlang nach Osten.
` },
  tafel: { bruch: ['Bruch', 'Es ist sehr still, und es schneit auf den warmen Motor. Bis jemand kommt, vergeht die halbe Nacht.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Heb ab und steig auf vierzig Meter', 'sag egon Der Stab sucht ein russisches Korps. Er hat es seit drei Tagen verlegt.', 'tipp motor'] }, { id: 'oben', wann: ['luft', 'hoch 6'], tu: ['merk oben'] },
    { id: 'raus', wann: ['hoch 38', 'luft', 'nicht drin_'], tu: ['merk drin_', 'sprung 1500 -800 170 116 Zwanzig Minuten später, über gefrorenen Seen', 'motor an', 'ziel Folge der Straße nach Raigród', 'zeig raigrod Raigród', 'punkt'] },
    { id: 'vor', wann: ['seit raus 9'], tu: ['sag egon Sehen Sie das Weiße dort hinten? Das ist kein Wald.'] }, { id: 'schnee', wann: ['seit raus 14'], tu: ['schneit an', 'sicht 900', 'wind 6 70 .7'] },
    { id: 'schnee2', wann: ['seit schnee 6'], tu: ['sicht 250', 'zeig weg', 'ziel Halt sie gerade, auch wenn du nichts siehst', 'sag du Ich sehe den Boden nicht mehr.'] }, { id: 'schnee3', wann: ['seit schnee2 7'], tu: ['sag egon Ich auch nicht. Die Karte ist sehr schön. Wir sind nur nicht darauf.'] },
    { id: 'verlor', wann: ['seit schnee2 17', 'luft', 'nicht aus_kaputt'], tu: ['merk hof_', 'sprung 3480 700 95 52 Eine halbe Stunde später. Keine Straße, kein See, kein Mensch.', 'motor an', 'sicht 400', 'wind 3 70 .4', 'ziel Such ein Dach, unter dem jemand wohnt', 'punkt'] },
    { id: 'rauch', wann: ['merk hof_', 'nah hof 560'], tu: ['merk hofda_', 'zeig hof Ein Hof', 'ziel Lande neben dem Hof und frag, wo ihr seid', 'sag egon Rauch! Da heizt jemand. Hinunter, wir fragen.', 'tipp Auf Schnee rollt sie weit. Setz früh auf und halte sie gerade.'] }, { id: 'rauch2', wann: ['seit verlor 40', 'nah hof 2500', 'nicht hofda_'], tu: ['zeig hof Rauch'] },
    { id: 'unten_', wann: ['steht', 'merk hof_', 'nicht geredet_', 'nicht aus_', 'nicht aus_kaputt', 'nah hof 900'], tu: ['merk bauer_gefragt', 'motor aus', 'ziel ', 'zeig weg', 'figurbei bauer du 26 14', 'geh bauer du 3', 'sag egon Da kommt einer. Lächeln Sie, Wieland.'] }, { id: 'rede', wann: ['seit unten_ 7'], tu: ['blatt bauer'] },
    { id: 'rede2', wann: ['seit rede .1'], tu: ['merk geredet_', 'sicht 900', 'ziel Starte wieder', 'tipp Motor an, und hinauf. Der Schnee bremst, gib ihr Zeit.', 'punkt'] }, { id: 'rede3', wann: ['seit rede2 2', 'merk nach_wald'], tu: ['sag egon „Viele.“ Das schreibe ich nicht. Der Stab will Zahlen.'] }, { id: 'rede4', wann: ['seit rede2 2', 'merk nach_bahn'], tu: ['sag egon Immer die Bahn. Der Mann gehört in den Generalstab.'] },
    { id: 'wieder', wann: ['merk geredet_', 'luft', 'hoch 28', 'nicht wieder_'], tu: ['merk wieder_', 'schneit weg', 'sicht 0', 'wind 2.5 92 .2', 'sprung 7650 -230 260 80 Hinter Augustów hört der Schnee auf, als hätte jemand eine Tür zugemacht', 'motor an', 'ziel Flieg über die Straße im Wald, nicht unter zweihundert Meter', 'zeig wald1 Waldstraße', 'punkt'] },
    { id: 'schuesse', wann: ['merk wieder_', 'nah wald1 620'], tu: ['sag egon Sie schießen mit Gewehren. Sehr viele. Bleiben Sie oben, Wieland.'] },
    { id: 'g1', wann: ['gesehen wald1'], tu: ['merk g1_', 'ziel Weiter die Straße entlang', 'zeig wald2 Waldstraße', 'sag egon Geschütze, Rad an Rad. Und kaum Pferde davor.', 'punkt'] }, { id: 'g1b', wann: ['seit g1 7'], tu: ['sag du Überall Feuer. Sie kochen etwas.'] }, { id: 'g1c', wann: ['seit g1 10'], tu: ['sag egon Jetzt weiß ich auch, wo die Pferde sind.'] },
    { id: 'g2', wann: ['gesehen wald2'], tu: ['merk masuren_korps', 'zeig weg', 'ziel ', 'sag egon Das ist kein Regiment. Das ist das ganze Korps, und es steht. Es weiß nicht, wohin.', 'punkt'] },
    { id: 'schreibt', wann: ['seit g2 8', 'luft'], tu: ['sag egon Ich schreibe. Halten Sie sie gerade, mir frieren die Finger ab.'] },
    { id: 'zumstab', wann: ['seit g2 13', 'luft', 'nicht aus_kaputt'], tu: ['merk stab_', 'sprung 5250 -1270 130 236 Vor Raigród. Neben den Zelten liegt ein rotes Tuch im Schnee.', 'motor an', 'ziel Wirf die Meldetasche beim roten Tuch ab', 'zeig stab Stab', 'tipp Die Tasche fällt nicht senkrecht, sie fliegt ein Stück mit. Wer sie nicht abwerfen will, fliegt weiter.', 'punkt'] },
    { id: 'wurf', wann: ['zahl wuerfe 1', 'merk stab_'], tu: ['merk geworfen_', 'zeig weg', 'ziel ', 'geh stab1 4430 -1830 4.5', 'geh stab2 4427 -1834 5'] }, { id: 'wurf2', wann: ['seit wurf 5'], tu: ['merk los_', 'sag egon Sie haben sie. Einer rennt schon zum Telefon.'] },
    { id: 'behalten', wann: ['seit zumstab 75', 'nicht geworfen_', 'luft'], tu: ['merk los_', 'zeig weg', 'ziel ', 'sag egon Sie sind zweimal darübergeflogen, Wieland. Gut. Dann heim.'] }, { id: 'frueh', wann: ['zahl wuerfe 1', 'nicht stab_', 'nicht weggeworfen_'], tu: ['merk weggeworfen_', 'sag egon Wieland! Das war unsere Meldetasche!'] },
    ...HEIM('los_', 'Vor Lyck. Der Himmel ist gelb, morgen taut es.', 1880, -545, 75, 'Lyck'), { id: 'da2', wann: ['seit daheim 2.5', 'merk geworfen_'], tu: ['aus gemeldet'] }, { id: 'da3', wann: ['seit daheim 2.6'], tu: ['aus stumm'] }, ...NOTENDE('not').filter(e => !/^(bruch|steht)d/.test(e.id)), // im Osten gibt es keine Front, hinter der man gefangen wird
  ],
};

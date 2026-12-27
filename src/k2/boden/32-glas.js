/* ===== Einsatz „Glas“, Berlin, 9. und 10. November 1938 =====
   Belegt: In der Fasanenstraße brannte die Synagoge, die Feuerwehr schützte nur die Nachbarhäuser, davor stand eine stumme Menge. Auf dem Kurfürstendamm schlugen Trupps die Schaufenster der jüdischen Geschäfte ein. Ab etwa vier Uhr früh wurden Männer verhaftet, in ganz Deutschland rund 30 000.
   Erfunden: die Fahrt, die fünf im Wagen, die Sperre an der Halenseer Brücke, der Mann mit den Löffeln und der zweite Wagen. Die Karte ist stark zusammengerückt, oben ist Westen.
   Zwei Teile: die Stadt (unten) mit drei Wegen nach Westen, der Kurfürstendamm voller Scherben, die dunkle Lietzenburger Straße links, dazwischen die Querstraßen; dann der Grunewald (oben). Gefahren wird mit 08-wagen.js.
   Was den Menschen im Wagen droht, wird gesagt, nicht gezeigt. */
const WALD38 = [{ p: [[480, 1470], [480, 1250], [340, 1090], [250, 920], [320, 750], [520, 640], [680, 520], [704, 370], [570, 236], [420, 176], [330, 120], [330, 40]], b: 88 }, { p: [[482, 1210], [640, 1110], [770, 950], [760, 780], [660, 690], [596, 610]], b: 58, sand: 1 }, { p: [[270, 880], [150, 850], [84, 770], [84, 700]], b: 60, sand: 1 }, { p: [[330, 742], [210, 630], [170, 520], [176, 440]], b: 60, sand: 1 }, { p: [[700, 430], [830, 420], [890, 340], [892, 270]], b: 60, sand: 1 }];
const HAEUSER38 = [[104, 1262, 300, 1410, 80, 'villa38'], [660, 1262, 860, 1410, 80, 'villa38'], [396, 0, 620, 92, 80, 'villa38']], s38 = (x, y, a = 0, o = {}) => ({ waffe: 'knueppel', tracht: 'sa38', x, y, a, sa: 1, fried: 1, fix: 1, schwenk: .3, ...o }), l38 = (x, y, tracht, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a: 1.57, weich: 1, fried: 1, fix: 1, schwenk: .15, ...o }), pfad38 = (p, o = {}) => ({ geht: 1, fix: 0, pfad: p, ...o });
EINSAETZE.glas = {
  id: 'glas', name: 'Glas', ort: 'Berlin', wann: '10. November 1938, kurz nach drei', mond: [.2, .18, 200], tarn: 1, ohne: 1, wer: 'Wagen', schwer: 'gestellt', fang: 'gestellt', wurf: { nie: 1, n: '' }, zoom: .86,
  zonen: [[0, 1484, 960, 3500], [0, 0, 960, 1476]],
  karte: {
    w: 960, h: 3500, saat: 911, wellen: [[190, 1], [64, .5]],
    asphalt: [[0, 3246, 960, 3394], [386, 1484, 634, 3500], [96, 1890, 214, 3246], [0, 2780, 960, 2900], [0, 2350, 960, 2462], [0, 1890, 960, 2020]],
    gehweg: [[0, 3224, 386, 3246], [634, 3224, 960, 3246], [0, 3394, 386, 3416], [634, 3394, 960, 3416], ...[[2900, 3224], [2462, 2780], [2020, 2350], [1720, 1890]].flatMap(([a, b]) => [[356, a, 386, b], [634, a, 664, b]])],
    wiese: [[0, 0, 960, 1476]], fahrweg: WALD38, wasser: [[700, 0, 960, 150]], gleis: [[[0, 1560], [380, 1560]], [[0, 1610], [380, 1610]], [[640, 1560], [960, 1560]], [[640, 1610], [960, 1610]]],
    scherben: [[388, 2910, 470, 3230, 1], [470, 2910, 498, 3230, .3], [556, 2910, 634, 3230, .8], [388, 2470, 466, 2770, .9], [552, 2470, 634, 2770, .7], [466, 2470, 552, 2770, .22], [388, 2030, 480, 2340, .5], [540, 2050, 634, 2340, .9], [560, 3260, 700, 3390, .5]],
    tannen: waldNeben(WALD38, [16, 170, 944, 1440], 118, 77, [...HAEUSER38, [240, 0, 420, 170]]), kahl: 1, laub: [3170, 3080, 2990, 2720, 2630, 2540, 2300, 2210, 2110].map((y, i) => [510, y, 26 + i % 3 * 3, i % 3]),
    kasten: [
      /* Fasanenstraße: unten die Synagoge, davor die Feuerwehr */
      [664, 3416, 940, 3500, 96, 'synagoge38'], [98, 2196, 138, 2246, 16, 'haufen38'], [0, 3416, 386, 3500, 92, 'miet38'], [400, 3440, 620, 3480, 34, 'lkw38'], [770, 3352, 876, 3390, 30, 'spritze38'], [0, 3270, 84, 3310, 30, 'spritze38'],
      /* Kurfürstendamm und Lietzenburger Straße */
      [214, 2900, 356, 3224, 92, 'miet38'], [214, 2462, 356, 2780, 92, 'miet38'], [214, 2020, 356, 2350, 92, 'miet38'], [0, 2900, 96, 3224, 92, 'miet38'], [0, 2462, 96, 2780, 92, 'miet38'], [0, 2020, 96, 2350, 92, 'miet38'], [0, 1720, 356, 1890, 92, 'miet38'],
      [664, 2900, 960, 3224, 92, 'miet38'], [664, 2462, 960, 2780, 92, 'miet38'], [664, 2020, 960, 2350, 92, 'miet38'], [664, 1720, 960, 1890, 92, 'miet38'],
      ...[[2904, 3000, 'MODEN'], [3006, 3110, 'PELZE'], [3116, 3220, 'CAFÉ'], [2466, 2560, 'HÜTE'], [2566, 2660, 'PORZELLAN'], [2666, 2776, 'SCHUHE'], [2030, 2130, 'KLAVIERE'], [2136, 2240, 'BLUSEN']].flatMap(([a, b, n], i) => [[348, a, 358, b, 40, 'laden38', i % 2 ? '' : n], [662, a, 672, b, 40, 'laden38', i % 2 ? n : '']]),
      ...[3170, 3080, 2990, 2720, 2630, 2540, 2300, 2210, 2110].map(y => [505, y - 5, 515, y + 5, 60, 'stamm']), ...[3224, 2890, 2470, 2030].flatMap(y => [[372, y - 14, 380, y - 6, 50, 'latern36'], [640, y - 14, 648, y - 6, 50, 'latern36']]), [612, 2800, 640, 2828, 40, 'saeule'],
      [100, 3090, 134, 3172, 26, 'auto38'], [178, 2966, 212, 3048, 26, 'auto38'], [100, 2560, 148, 2690, 32, 'moebel38'], [176, 2110, 210, 2192, 26, 'auto38'], [560, 2130, 600, 2230, 32, 'lkw38'], [130, 1900, 240, 1934, 26, 'auto38'], [100, 2780, 136, 2860, 26, 'auto38'],
      /* Halenseer Brücke: Geländer, darunter die Ringbahn */
      [374, 1500, 386, 1720, 30, 'gelaender'], [634, 1500, 646, 1720, 30, 'gelaender'], [386, 1624, 478, 1636, 18, 'schranke38'], [548, 1624, 634, 1636, 18, 'schranke38'], [650, 1660, 730, 1694, 26, 'auto38'],
      /* Grunewald */
      ...HAEUSER38, [96, 1420, 404, 1428, 22, 'mauer37'], [556, 1420, 880, 1428, 22, 'mauer37'], [186, 990, 250, 1108, 32, 'lkw38'], [240, 92, 286, 102, 26, 'mauer37'], [374, 92, 470, 102, 26, 'mauer37'], [272, 84, 288, 104, 40, 'pfeiler38'], [372, 84, 388, 104, 40, 'pfeiler38'],
    ],
  },
  held: { x: 820, y: 3318, a: Math.PI, tracht: 'fahrer38', druck: 0 }, wagen: { a: Math.PI, km: [.03, .15], folger: { weg: [[480, 1452], ...WALD38[0].p.slice(1, 10), [240, 150], [20, 170]] } },
  lampen: [...[3210, 2880, 2460, 2020].flatMap(y => [[384, y, 52, .7, 240, 0], [636, y, 52, .7, 240, 0]]), [150, 2840, 40, .45, 170, 0], [512, 1690, 44, .75, 260, 0], [250, 1050, 34, .6, 200, 1], [330, 90, 30, .5, 130, 0]],
  gruppen: {}, brennt: 0,
  trupps: {
    menge: [[704, 3350], [676, 3372], [652, 3334], [640, 3376], [628, 3300], [716, 3268], [560, 3372], [590, 3262], [668, 3310], [600, 3336], [610, 3290], [566, 3318]].map(([x, y], i) => l38(x, y, ['mann38', 'frau38', 'mann38b', 'frau38b'][i % 4], { a: .5 })),
    wehr: [l38(760, 3340, 'wehr38', { a: 2.4 }), l38(884, 3336, 'wehr38', { a: 2.6 }), l38(748, 3400, 'wehr38', { a: 1.2, weich: 0 })],
    kudamm: [s38(396, 3140, 3.1, { id: 'sa1' }), s38(392, 3050, 3.1), s38(404, 2960, 3), s38(396, 2700, 3.1), s38(392, 2600, 3), s38(622, 2620, .1), s38(620, 2520, 0), s38(616, 2270, 0, { id: 'sa2' }), s38(624, 2090, 0)],
    gaffer: [[452, 3076], [444, 3010], [592, 2960], [446, 2660], [596, 2560], [448, 2230]].map(([x, y], i) => l38(x, y, ['frau38', 'mann38b', 'frau38b', 'mann38'][i % 4], { a: i % 2 ? 0 : 3.1 })),
    schupo: [s38(156, 2330, 1.57, { tracht: 'schupo38', id: 'schupo', ...pfad38([[156, 2060, 3], [156, 2330, 0], [300, 2406, 3], [156, 2406, 0], [156, 2480, 2]], { rund: 1 }) }), s38(178, 2350, 1.57, { tracht: 'schupo38' })],
    moebel: [s38(166, 2676, 3.1, { id: 'moebel' }), s38(170, 2570, 3)], haufen: [s38(158, 2262, 4), s38(176, 2206, 2.9, { id: 'haufen' })], fackel: [s38(300, 2840, 0, pfad38([[560, 2850, 0], [300, 2850, 0]], { rund: 1 })), s38(276, 2826, 0, pfad38([[540, 2828, 0], [276, 2828, 0]], { rund: 1 }))],
    gast: [s38(452, 1962, 1.5, { id: 'gast' })], sperre: [s38(496, 1652, 1.6, { id: 'posten' }), s38(536, 1650, 1.6), s38(660, 1640, 2.8)],
    villa: [s38(262, 1016, .4, { id: 'villa' }), s38(268, 1070, .2), s38(300, 1040, .3)], sechs: [l38(318, 2360, 'mann38c', { id: 'sechs', a: 1.57, weich: 0 })], tor: [l38(330, 66, 'magd38', { id: 'magd', a: 1.57 })],
  },
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.3'], tu: ['rein menge', 'rein wehr', 'rein kudamm', 'rein gaffer', 'rein schupo', 'rein moebel', 'rein haufen', 'brennt 1', 'rein fackel', 'brennt 0', 'ziel Hinaus nach Wannsee', 'ende 512,1660 bis zur Halenseer Brücke', 'tipp lenken', 'sag oma Fahren Sie. Bitte. Es ist ganz gleich, wohin.'] },
    { id: 'k1', wann: ['seit los 6'], tu: ['tipp koepfe', 'sag sohn Meine Schwester hat ein Haus am Wannsee. Wenn wir bis dahin kommen.'] }, { id: 'k2', wann: ['seit los 17'], tu: ['sag kind Oma, warum löscht die Feuerwehr nur das Haus daneben?'] }, { id: 'k3', wann: ['seit los 22'], tu: ['sag oma Leg den Kopf runter, Hanna.'] },
    { id: 'glas1', wann: ['nah 510 3070 170'], tu: ['tipp scherben'] }, { id: 'glas2', wann: ['nah 432 3070 60'], tu: ['sag mieter Hören Sie das? Das ist Porzellan. Das ist kein Fensterglas.'] },
    { id: 'lietz', wann: ['nah 156 3130 90'], tu: ['sag sohn Hier ist es dunkel. Dunkel ist gut.'] }, { id: 'hauf', wann: ['nah 156 2330 90'], tu: ['sag mieter Bücher. Sie verbrennen Bücher und einen Kinderwagen.'] }, { id: 'moeb', wann: ['nah 156 2800 120'], tu: ['sag frau Die tragen ein Klavier heraus. Das ist bei Wolffs. Da habe ich Stunden gegeben.'] },
    { id: 'sechs', wann: ['oben 2760'], tu: ['rein sechs'] }, { id: 'sechs1', wann: ['nah 318 2400 215', 'oben 2600'], tu: ['sag frau Da steht einer in der Haustür. Links. Mit einem Hut in der Hand.'] }, { id: 'sechs2', wann: ['nah 318 2400 74', 'steht .3'], tu: ['blatt sechster'] }, { id: 'sechs3', wann: ['merk glas_sechs'], tu: ['fort sechs', 'vornsitz', 'sag perl Ich habe nur die Uhr mitgenommen. Entschuldigen Sie. Sie tickt etwas laut.'] },
    { id: 'halt', wann: ['merk halt_', 'nicht schon_'], tu: ['merk schon_', 'blatt halt'] }, { id: 'halt2', wann: ['seit halt 1', 'merk halt_', 'nicht frisch_'], tu: ['merk glas_gestellt', 'aus gestellt'] },
    { id: 'frisch', wann: ['seit halt .1'], tu: ['merk frisch_', 'aufsehen .15'] }, { id: 'frisch2', wann: ['seit frisch 9'], tu: ['vergiss frisch_', 'aufsehen .1'] },
    { id: 'platt', wann: ['platt'], tu: ['tipp rad', 'sag sohn Was ist? Warum fahren wir so langsam?'] }, { id: 'fest', wann: ['liegtfest', 'nicht wald_'], tu: ['blatt kein_rad'] }, { id: 'fest2', wann: ['liegtfest', 'merk wald_'], tu: ['merk glas_zufuss', 'aus zufuss'] }, { id: 'fest3', wann: ['seit fest .1'], tu: ['merk glas_zufuss', 'aus zufuss'] },
    { id: 'olivaer', wann: ['oben 2300'], tu: ['rein gast', 'rein sperre'] }, { id: 'winkt0', wann: ['nah 480 1956 170', 'merk glas_sechs'], tu: ['sag gast Schon besetzt? Verdammt.'] }, { id: 'winkt', wann: ['nah 480 1956 150', 'nicht glas_sechs'], tu: ['sag gast Anhalten! He, du! Ein Volksgenosse will nach Hause!', 'blatt winker'] },
    { id: 'mit', wann: ['merk glas_gast'], tu: ['gast an', 'fort gast', 'aufsehen 0', 'tipp gast', 'sag sa_gast Halensee, über die Brücke, dann links. Und fahr nicht wie ein Leichenwagen.'] }, { id: 'mit2', wann: ['seit mit 9'], tu: ['sag sa_gast Das war eine Nacht, was? Ich habe die Hand voller Splitter.'] },
    { id: 'ohne', wann: ['seit winkt .1', 'nicht glas_gast'], tu: ['aufsehen +.25', 'sag gast Dann eben nicht! Die Nummer merk ich mir!'] },
    { id: 'sperre', wann: ['nah 512 1664 74'], tu: ['blatt sperre'] },
    /* Grunewald */
    { id: 'wald', wann: ['seit sperre .1'], tu: ['merk wald_', 'mond .07', 'fort kudamm', 'fort sperre', 'setz 480 1436', 'wagen -90', 'aufsehen 0', 'rein villa', 'ziel Durch den Grunewald zum Wannsee', 'ende 330,100 bis zum Gartentor', 'punkt'] },
    { id: 'w0', wann: ['seit wald .6', 'merk glas_gast'], tu: ['blatt loeffel'] }, { id: 'w1', wann: ['seit w0 .1'], tu: ['gast aus'] }, { id: 'w2', wann: ['seit wald 1.5', 'nicht glas_gast'], tu: ['sag kind Jetzt sieht man die Sterne.'] },
    { id: 'w3', wann: ['nah 480 1270 90'], tu: ['tipp gabel', 'sag sohn Da vorn links steht einer von ihren Lastwagen. Rechts ist nur ein Waldweg.'] },
    { id: 'hinten', wann: ['nah 330 760 120', 'nicht hinten_'], tu: ['merk hinten_', 'folger', 'tipp spiegel', 'sag sohn Da ist jemand hinter uns. Zwei Lichter.'] }, { id: 'hinten2', wann: ['nah 640 660 110', 'nicht hinten_'], tu: ['merk hinten_', 'folger', 'tipp spiegel', 'sag sohn Da ist jemand hinter uns. Zwei Lichter.'] },
    { id: 'h2', wann: ['merk hinten_', 'abseits 90', 'dunkel', 'steht 1'], tu: ['sag oma Jetzt atmen wir alle nicht.'] }, { id: 'h3', wann: ['merk hinten_', 'merk neben_', 'abseits 80', 'dunkel'], tu: ['merk gesehen_', 'sag frau Da liegen Mäntel auf der Rückbank. Haben Sie das gesehen? Der eine Mantel hat Hände.'] },
    { id: 'ein', wann: ['merk spiegel_', 'nicht vorbei_'], tu: ['blatt zweite'] }, { id: 'tor0', wann: ['merk hinten_', 'nah 330 130 110', 'nicht vorbei_', 'nicht spiegel_'], tu: ['sag oma Nicht hier. Nicht zu ihr, mit denen hinter uns.'], oft: 9 },
    { id: 'vorbei', wann: ['merk vorbei_'], tu: ['ziel Zum Gartentor', 'sag kind Sind die auch weggefahren, Oma?'] }, { id: 'torleute', wann: ['nah 330 200 190'], tu: ['rein tor'] },
    { id: 'tor1', wann: ['nah 330 126 66', 'merk vorbei_'], tu: ['merk glas_heim', 'aus heim'] }, { id: 'tor2', wann: ['nah 330 126 66', 'merk spiegel_'], tu: ['merk glas_heim', 'aus heim'] },
  ],
  tipps: {
    lenken: ['Linker Daumen: lenken und Gas geben. Weit gezogen fährt der Wagen schnell. Nach hinten gezogen setzt er zurück.', 'W A S D: lenken und Gas geben, mit Umschalt schneller. Gegen die Fahrtrichtung setzt der Wagen zurück.'],
    koepfe: ['KÖPFE RUNTER: Dann sieht niemand, wer hinten sitzt. Das Kind hält das nicht lange aus, achte auf die Luft.', 'C: Köpfe runter. Dann sieht niemand, wer hinten sitzt. Das Kind hält das nicht lange aus, achte auf die Luft.'],
    scherben: ['Glas frisst Reifen, langsam weniger als schnell. In der Mitte bei den Bäumen liegt am wenigsten.', 'Glas frisst Reifen, langsam weniger als schnell. In der Mitte bei den Bäumen liegt am wenigsten.'],
    rad: ['Ein Reifen ist platt. Anhalten, möglichst wo niemand steht, und RAD WECHSELN. Es gibt nur ein Ersatzrad.', 'Ein Reifen ist platt. Anhalten, möglichst wo niemand steht, dann E: Rad wechseln. Es gibt nur ein Ersatzrad.'],
    auffallen: ['Sie sehen her. Auffällig ist, wer rast, wer kein Licht hat und wer so langsam rollt, dass man hineinsehen kann.', 'Sie sehen her. Auffällig ist, wer rast, wer kein Licht hat und wer so langsam rollt, dass man hineinsehen kann.'],
    gast: ['Solange er vorn sitzt, hält euch niemand an. Hinten liegen fünf unter einer Decke. Wenn das Kind hustet, dreht er sich um.', 'Solange er vorn sitzt, hält euch niemand an. Hinten liegen fünf unter einer Decke. Wenn das Kind hustet, dreht er sich um.'],
    gabel: ['Links ist die Straße breit, aber dort stehen welche. Rechts ist der Waldweg schmal und ohne Laterne.', 'Links ist die Straße breit, aber dort stehen welche. Rechts ist der Waldweg schmal und ohne Laterne.'],
    spiegel: ['Such einen Seitenweg, fahr hinein, LICHT AUS und halt an. Dann fahren sie vielleicht vorbei.', 'Such einen Seitenweg, fahr hinein, L: Licht aus, und halt an. Dann fahren sie vielleicht vorbei.'],
  },
  ausgaenge: ['heim', 'gestellt', 'zufuss'], tafel: { gestellt: ['Aussteigen', 'Zwei Männer stehen vor dem Kühler, einer hat die Tür schon in der Hand.'] }, ende: { y: 1660, t: 'an der Brücke' },
  rufe: { halt: ['sa: Halt! Anhalten!', 'sa: Stehen bleiben! Was fährst du da?', 'sa: He! Licht auf den Wagen!'], husten: ['oma: Pst, Hanna. In den Ärmel.', 'kind: Ich kann nicht mehr, Oma.'], platt: ['mieter: Das war ein Reifen.'], rad: ['sohn: Fertig? Dann los. Bitte.'], rempel: ['frau: Vorsicht!', 'sohn: Um Gottes willen.'], hustengast: ['sa_gast: Was war das?'] },
  stimmen: { oma: 'Großmutter', sohn: 'Ihr Sohn', frau: 'Seine Frau', kind: 'Hanna', mieter: 'Herr Aronson', sa_gast: 'SA-Mann', perl: 'Herr Perl' }, fuer: L => L.wenn('taxi') ? { taxi_: 1 } : {},
  szenen: {
    sechster: `
@ strasse nacht | perl38 l nah angst | auto 76 94 s120
> Er steht in der offenen Haustür, im Mantel, mit einem kleinen Koffer, und tut so, als warte er auf jemanden. Nachts um halb vier wartet niemand auf jemanden.
perl38: Bitte. Fahren Sie weiter. Ich sehe ja, Sie sind voll.
> Hinten liegen fünf. Vorn neben dir ist ein Sitz frei. Wer vorn sitzt, den sieht jeder, also muss er aussehen, als gehöre er da hin.
?? Er macht schon einen Schritt zurück in den Flur. Was sagst du?
? „Vorn einsteigen. Hut auf. Sie sind mein Schwager.“ {glas_sechs} -> rein
? Weiterfahren, der Wagen ist voll. {glas_vorbei} -> weg
:rein
> Er setzt sich, stellt den Koffer auf die Knie und den Hut gerade. Seine Hände zittern, also legt er sie unter den Koffer. Aus dem Koffer tickt es.
-> ende
:weg
> Er nickt und hebt den Hut, wie man sich in einer Straßenbahn verabschiedet. Im Rückspiegel siehst du, wie er das Licht im Hausflur ausmacht.`,
    winker: `
@ strasse nacht | sa38g l nah lacht hebt | auto 74 94 s120
> Ein SA-Mann tritt vor den Kühler und legt beide Hände darauf. Er ist betrunken, und er ist allein. In der Manteltasche klirrt etwas, wenn er schwankt.
{wenn hier.taxi_}sa38g: Halensee, Westfälische. Das Schild steht auf Frei, also bist du frei.
{wenn !hier.taxi_}sa38g: Halensee, Westfälische. Du fährst doch sowieso da lang. Alle fahren da lang.
> Hinten hat die alte Frau die Wagendecke über alle fünf gezogen. Zwischen vorn und hinten ist eine Scheibe, und die Scheibe ist beschlagen.
?? Er wartet nicht auf eine Antwort, er sucht schon den Griff der vorderen Tür. Was tust du?
? Ihn vorn einsteigen lassen. {glas_gast} -> rein
? Zurücksetzen und an ihm vorbeifahren. -> weg
:rein
> Er lässt sich auf den Sitz fallen, dass der Wagen wippt. Neben dir riecht es nach Schnaps und nach Rauch. Er sieht nach vorn. Alle Betrunkenen sehen nach vorn.
-> ende
:weg
> Er schlägt mit der flachen Hand auf das Dach, als du an ihm vorbeiziehst. Unter der Decke fährt jemand zusammen.`,
    halt: `
@ strasse nacht | sa38 l nah zorn | sa38 38 weit | auto 78 94 s120
sa38: Motor aus. Was hast du da hinten drin?
> Er hat eine Eisenstange in der Hand und Glassplitter im Haar. Im Rückspiegel siehst du fünf Paar Augen.
?? Er bückt sich schon zum Fenster hinunter. Was sagst du?
? „Fünf Schnapsleichen vom Kameradschaftsabend.“ {glas_feier_} -> feier
? Nichts. Du hältst ihm zwanzig Mark hin. {glas_geld_} -> geld
? Gas geben. {glas_nummer_, nummer_} -> gas
:feier
> Am 9. November feiern sie jedes Jahr ihren Putsch, jeder Wirt in Berlin weiß das. Er leuchtet hinein. Und da fängt die alte Frau an zu singen, laut und falsch, vom schönen Westerwald.
sa38: Mensch, macht, dass ihr ins Bett kommt.
-> ende
:geld
> Er sieht das Geld an, dann die Straße hinauf. Das Geld verschwindet.
sa38: Ich hab dich nicht gesehen. Aber der Nächste, der sieht dich.
-> ende
:gas
> Er springt zur Seite. Etwas trifft den Kofferraum, das klingt wie ein Gong. Dann schreit einer hinter euch Zahlen, laut und deutlich, es ist deine Nummer.`,
    sperre: `
@ strasse nacht | sa38p l nah | sa38 40 weit | auto 78 94 s120
{wenn hier.glas_gast}sa38g: Heil Hitler, Kamerad! Der fährt mich heim, mach auf!
{wenn hier.glas_gast}> Der Posten sieht den Mann neben dir und hebt die Schranke, ohne einen Schritt näher zu kommen. Mehr als ein SA-Mann auf dem Vordersitz muss heute Nacht keiner sehen.
{wenn hier.glas_gast}-> ende
> Eine Schranke, ein Feuer im Fass, zwei Männer. Einer kommt mit der Taschenlampe an deine Tür.
sa38p: Wohin um diese Zeit?
{wenn hier.nummer_}?? Er blättert in einem Heft. Jemand hat von unten Nummern durchgegeben, und eine davon ist deine. Was sagst du?
{wenn !hier.nummer_}?? Der Lichtkegel wandert schon zum hinteren Fenster. Was sagst du?
{wenn hier.nummer_}? „Falsch gehört. Das war eine Sieben, keine Eins.“ {glas_sieben_} -> sieben
{wenn !hier.nummer_}? „Leer. Ich fahre nach Hause.“ {glas_leer_} -> leer
? „Zum Wannsee, eine Frau in den Wehen.“ {glas_wehen_} -> wehen
:sieben
> Er hält das Heft schräg ins Licht. Es ist seine eigene Schrift, und er kann sie nicht lesen. Hinter dir hupt ein Lastwagen.
sa38p: Fahr schon. Fahr.
-> ende
:leer
> Er leuchtet hinein. Auf dem Boden liegt eine Decke, unter der es sehr still ist. Der Lichtkegel bleibt darauf stehen, zwei Atemzüge lang, vielleicht drei. Dann geht er aus.
sa38p: Leer. Gut. Dann fahr leer nach Hause.
> Du weißt bis heute nicht, was er gesehen hat.
-> ende
:wehen
> Die junge Frau stöhnt, ehe du ausgesprochen hast. Der Posten macht einen Schritt zurück, als wäre es ansteckend.
sa38p: Dann stehen Sie hier nicht rum!`,
    loeffel: `
@ strasse nacht | sa38g l nah lacht | auto 76 94 s120
> Hinter der Brücke, am Henriettenplatz, will er aussteigen. Er klopft seine Taschen ab, eine nach der anderen. Dann hält er dir eine Handvoll Silber hin.
sa38g: Geld hab ich keins. Aber das ist mehr wert. Such dir einen aus.
> Es sind Löffel. In jeden Stiel ist ein W graviert. Hinter der beschlagenen Scheibe rührt sich nichts.
?? Er schwankt und wartet und findet dich auf einmal sehr sympathisch. Was tust du?
? Einen Löffel nehmen. {glas_loeffel} -> nimmt
? „Lass stecken, Kamerad. Fahrt geht aufs Haus.“ -> nichts
:nimmt
> Er ist noch warm von seiner Tasche. Als die Tür zu ist, sagt die alte Frau hinter der Scheibe: „Das ist von Wolffs. Zweiter Stock.“
-> ende
:nichts
> Er salutiert, trifft seine Stirn beim zweiten Versuch und geht. Man hört ihn noch lange klirren.`,
    kein_rad: `
@ strasse nacht | mann38x l nah angst nachthemd barhaupt | auto 74 94 s120
> Das war der zweite Reifen, und ein drittes Rad gibt es nicht. Der Wagen steht schief am Randstein wie ein Tier, das nicht mehr will.
mann38x: Und jetzt?
> Du ziehst deinen Mantel aus und hängst ihn über seinen Schlafanzug. Er ist ihm zu groß. Dann nimmst du die Taschenlampe, machst sie nicht an und gehst voraus.`,
    zweite: `
@ wald nacht | frau38f l nah angst | auto 76 94 s120
> Die Lichter ziehen neben dich. Du siehst geradeaus. Dann wird drüben ein Fenster heruntergekurbelt, und es ist eine Frau, allein am Steuer, mit einem Hut, den man für Beerdigungen hat.
frau38f: Haben Sie auch welche?
> Auf ihrer Rückbank liegen Mäntel. Einer der Mäntel hat Hände.
?? Seit zehn Minuten hattet ihr Angst voreinander. Was antwortest du?
? „Fünf.“ {glas_zweite} -> fuenf
? „Ich fahre nach Hause. Sonst nichts.“ -> nichts
:fuenf
frau38f: Ich habe vier. Fahren Sie nicht über Schlachtensee, da stehen sie.
> Dann kurbelt sie das Fenster wieder hoch. Sie winkt nicht, sie macht nur einmal kurz das Licht aus und wieder an.
-> ende
:nichts
> Sie nickt, als hätte sie nichts anderes erwartet. „Ich auch“, sagt sie und fährt weiter. Es hätte ihr geholfen zu wissen, dass ihr zu zweit seid.`,
  },
};

/* ===== Einsatz „Sechzig Gramm“, Stalingrad, Nacht zum 22. Januar 1943 =====
   Belegt: Die eingeschlossene 6. Armee bekam zuletzt sechzig Gramm Brot am Tag. In den letzten Januartagen wurde befohlen, Verwundete nicht mehr zu verpflegen (Spartacus Educational, ohne genaues Datum); im Einsatz kommt ein Zahlmeister dem Befehl zuvor.
   In den Kellern der Stadt lebten bis zum Schluss Tausende Einwohner, aus vielen Kellern waren sie vertrieben worden. Nach der Schlacht zählte man in der Innenstadt und den Vororten noch rund zehntausend Zivilisten. Sowjetische Lautsprecher spielten eine tickende Uhr und den Satz „Alle sieben Sekunden stirbt ein deutscher Soldat“ (Beevor); die Zahl ist Propaganda.
   Der Brunnen mit den sechs tanzenden Kindern und dem Krokodil stand am Bahnhof. Flugplatz Gumrak ging am 22. und 23. Januar verloren.
   Erfunden: der Keller, die neunzehn Mann, Lüdtke und das Klavier, die Klavierlehrerin Praskowja Andrejewna und ihre Familie, Anton Huber, der Zahlmeister, die beiden Feldgendarmen, der Verlauf der Straßen.
   Die Regel ist die Kälte (09-kaelte.js): Man geht von Ofen zu Ofen. Holz und Brot reichen nicht für alle, und jedes Stück, das man nimmt oder gibt, fehlt jemandem. Kein Weg wird gelobt. */
const m43 = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .16, tracht, x, y, a, seh: 260, ...o }), liegt43 = (x, y, a, i) => m43(['kessel43', 'kessel43b', 'kessel43c'][i % 3], x, y, a, { liegt: 1 }), rot43_ = (x, y, a, o = {}) => ({ waffe: 'ppsch', tracht: 'rot43', x, y, a, mut: 1, ...o });
EINSAETZE.sechzig = {
  id: 'sechzig', name: 'Sechzig Gramm', ort: 'Stalingrad', wann: '22. Januar 1943, ein Uhr nachts, achtundzwanzig Grad Kälte', mond: [.4, .5, 400], schnee: { sturm: .5 }, ohne: 1, tarn: 1, scharf: .62, fang: 'gefangen', schwer: 'verwundet', wurf: { n: 'Ziegel' }, laut: '', gruppenwort: ['Bei dir:'],
  karte: {
    w: 900, h: 2620, saat: 4301, wellen: [[190, 3], [64, 1.6], [21, .8]], gleis: [[[0, 1540], [900, 1540]]], keller: [[250, 2250, 650, 2560], [640, 1760, 880, 1960], [40, 980, 250, 1140], [330, 180, 580, 380]], stufen: [[424, 2206, 478, 2250]],
    verschneit: 1, schutt: [[20, 1700, 270, 2040, 46], [310, 1720, 420, 1960, 20], [500, 1700, 596, 1840, 14], [560, 900, 700, 980, 14], [300, 1180, 360, 1500, 12]],
    trichter: [[430, 1580, 34, 11], [250, 1420, 34, 11], [560, 1330, 36, 12], [330, 1120, 34, 11], [470, 1060, 34, 11], [760, 1330, 34, 11], [600, 1030, 32, 10], [820, 1120, 34, 11], [200, 1240, 30, 10], [400, 900, 32, 10]],
    kasten: [
      [236, 2236, 424, 2250, 34, 'mauer43'], [478, 2236, 664, 2250, 34, 'mauer43'], [236, 2250, 250, 2574, 34, 'mauer43'], [650, 2250, 664, 2574, 34, 'mauer43'], [250, 2560, 650, 2574, 34, 'mauer43'], [0, 2236, 236, 2620, 44, 'ruine43'], [664, 2236, 900, 2620, 44, 'ruine43'], [236, 2574, 664, 2620, 30, 'mauer43'],
      [560, 2400, 590, 2430, 22, 'fass43'], [296, 2264, 392, 2296, 26, 'klavier43'],
      [0, 2050, 60, 2064, 30, 'mauer43'], [130, 2050, 300, 2064, 30, 'mauer43'], [286, 1716, 300, 2050, 34, 'mauer43'], [0, 1640, 300, 1654, 34, 'mauer43'], [0, 1880, 150, 1892, 22, 'mauer43'], [214, 1880, 286, 1892, 22, 'mauer43'],
      [600, 1640, 900, 1746, 44, 'ruine43'], [600, 1974, 900, 2064, 44, 'ruine43'], [626, 1746, 640, 1838, 34, 'mauer43'], [626, 1892, 640, 1974, 34, 'mauer43'], [640, 1746, 900, 1760, 34, 'mauer43'], [640, 1960, 900, 1974, 34, 'mauer43'], [880, 1760, 900, 1960, 34, 'mauer43'], [785, 1785, 815, 1815, 22, 'fass43'],
      [535, 2095, 565, 2125, 18, 'fass43'], [380, 1220, 520, 1360, 20, 'brunnen43'], [570, 1470, 790, 1512, 30, 'tram43'], [640, 1130, 706, 1248, 30, 't34_', 0, .7], [742, 806, 776, 840, 34, 'laut43'], [350, 846, 364, 1010, 24, 'mauer43'], [350, 1190, 364, 1340, 24, 'mauer43'], [350, 1420, 364, 1510, 24, 'mauer43'],
      [0, 1154, 300, 1170, 40, 'mauer43'], [0, 966, 264, 980, 34, 'mauer43'], [250, 980, 264, 1036, 34, 'mauer43'], [250, 1088, 264, 1154, 34, 'mauer43'], [0, 980, 40, 1154, 34, 'mauer43'], [40, 1140, 250, 1154, 34, 'mauer43'], [0, 600, 300, 966, 44, 'ruine43'], [78, 1006, 102, 1030, 20, 'fass43'],
      [0, 420, 340, 600, 44, 'ruine43'], [560, 420, 900, 760, 44, 'ruine43'], [316, 166, 594, 180, 34, 'mauer43'], [316, 180, 330, 394, 34, 'mauer43'], [580, 180, 594, 394, 34, 'mauer43'], [330, 380, 428, 394, 34, 'mauer43'], [482, 380, 580, 394, 34, 'mauer43'], [0, 60, 316, 420, 44, 'ruine43'], [594, 60, 900, 420, 44, 'ruine43'], [0, 0, 900, 60, 44, 'ruine43'],
      [398, 226, 512, 254, 20, 'ausgabe43'], [530, 200, 560, 230, 22, 'fass43']],
  },
  held: { x: 470, y: 2440, a: -.2, tracht: 'held43', druck: 0, verband: 0 },
  kalt: {
    ab: 76, auf: 6.5, mehr: 120, voll: 240, aus: 'erfroren', brotwort: 'Brot', innen: [[250, 2250, 650, 2560], [640, 1760, 880, 1960], [40, 980, 250, 1140], [330, 180, 580, 380], [0, 1654, 286, 2050]],
    ofen: [{ id: 'keller', x: 575, y: 2415, r: 96, an: 70 }, { id: 'tonne', x: 550, y: 2110, r: 74, an: 1, immer: 1 }, { id: 'lazarett', x: 800, y: 1800, r: 100, an: 1, immer: 1 }, { id: 'frau', x: 90, y: 1018, r: 92, an: 0 }, { id: 'ausgabe', x: 545, y: 215, r: 100, an: 1, immer: 1 }],
    holz: [{ id: 'klavier', x: 344, y: 2318, bx: 404, by: 2282, r: 40, n: 2, dauer: 2.4, takt: .8, laut: 0, knopf: 'KLAVIER ZERHACKEN', b: 'klopfen', merk: 'sechzig_klavier' }, { id: 'rueck', x: 404, y: 2312, unsichtbar: 1, r: 30, n: 1, dauer: 2.6, takt: .9, laut: 0, knopf: 'RÜCKWAND LÖSEN', b: 'klopfen', wenn: 'merk sechzig_ehrlich & nicht geholt klavier' }, { id: 'dach', x: 190, y: 1760, r: 38, n: 2, dauer: 4, takt: 1, laut: 74, knopf: 'BALKEN LOSBRECHEN', b: 'klopfen' }, { id: 'bahn', x: 680, y: 1530, r: 38, n: 2, dauer: 3.4, takt: 1, laut: 84, knopf: 'SITZBANK LOSBRECHEN', b: 'klopfen' }, { id: 'vorrat', x: 220, y: 1112, r: 34, n: 1, dauer: .8, takt: .6, laut: 0, knopf: 'IHR HOLZ NEHMEN', merk: 'sechzig_holz_genommen' }],
    gabe: [{ id: 'anton', x: 706, y: 1896, r: 40, max: 2, merk: 'sechzig_anton' }, { id: 'frau', x: 160, y: 1076, r: 40, max: 3, merk: 'sechzig_frau' }],
  },
  leucht: { takt: [10, 17], alarm: [5, 8], b: 60, d: 6.5 }, stimmen: { laut: ['Lautsprecher', 759, 850] }, grenze: [800, 1650],
  winden: [[759, 850, 420, 12, 9, 'ticken'], [344, 2280, 330, 1.5, 14.4, 'klavier']],
  schuss: [{ x0: 320, y0: 880, x1: 880, y1: 1470, von: [872, 780], z: 60, zz: 15, n: 2, vor: 1.1, ruhe: 3.6, takt: .9, streu: .05, art: 'gewehr', wenn: 'licht_' }, { x0: 366, y0: 840, x1: 880, y1: 1640, von: [716, 930], z: 30, zz: 15, n: 14, vor: .3, ruhe: .6, takt: .08, streu: .03, wenn: 'merk entdeckt_' }],
  dinge: [],
  trupps: {
    luedtke: [m43('kessel43b', 344, 2310, -1.57, { id: 'luedtke', schwenk: .05 })], neunzehn: [liegt43(300, 2380, .1, 0), liegt43(296, 2424, -.1, 1), liegt43(304, 2470, .05, 2), liegt43(298, 2516, 0, 0), liegt43(610, 2476, 3.1, 1), liegt43(604, 2520, 3.2, 2), liegt43(400, 2524, -1.5, 0), liegt43(450, 2528, -1.6, 1), m43('kessel43', 530, 2460, -1), m43('kessel43c', 612, 2352, 2), m43('kessel43b', 520, 2370, .8), m43('kessel43', 500, 2516, -1.4)],
    kette: [m43('kette43', 500, 2090, 1.2, { id: 'kette' }), m43('kette43', 604, 2112, 2.8, { id: 'karl' })],
    sani: [m43('sani43', 760, 1850, 2.8, { id: 'brack' }), m43('anton43', 706, 1914, -1.2, { id: 'anton' }), liegt43(690, 1800, .2, 2), liegt43(700, 1836, 0, 0), liegt43(850, 1870, 3, 1), liegt43(846, 1906, 3.1, 2), liegt43(800, 1930, -1.5, 0), liegt43(760, 1930, -1.6, 2)],
    familie: [m43('praskowja', 184, 1032, .4, { id: 'praskowja' }), m43('baba43', 70, 1100, 0, { liegt: 1 }), m43('sina43', 128, 1062, .3, { id: 'sina' }), m43('kolja43', 108, 1090, -.2, { id: 'kolja' })],
    amt: [m43('zahl43', 455, 208, 1.57, { id: 'zahl' }), m43('kette43', 366, 330, .2), m43('kessel43c', 548, 300, 2.6), m43('kessel43', 556, 340, 2.8)],
    zunge: [rot43_(880, 1010, 3.1, { id: 'serschant', rund: 1, pfad: [[700, 1040, 2], [560, 1000, 3], [440, 1130, 4], [410, 1420, 3], [560, 1420, 3], [760, 1060, 2]] }), rot43_(890, 1050, 3.1, { tracht: 'rot43b', rund: 1, pfad: [[740, 1076, 2], [600, 1040, 3], [480, 1100, 4], [420, 1452, 3], [540, 1452, 3], [800, 1090, 2]] }), rot43_(716, 940, 2.7, { waffe: 'mosin', fix: 1, schwenk: .5 })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein luedtke', 'rein neunzehn', 'rein kette', 'ziel Leg Holz nach. Dann hol das Brot', 'ende 344,2320 zum Holz', 'tipp holz'] },
    { id: 's1', wann: ['seit start 2.5'], tu: ['sag luedtke Eins noch. Dann kannst du die Axt nehmen.'] },
    { id: 's2', wann: ['seit s1 5', 'nicht sechzig_klavier'], tu: ['sag luedtke Sonst liegt noch Holz oben in der Ruine. Oder in der Straßenbahn. Da schießen sie aber.'] },
    { id: 'hackt', wann: ['geholt klavier'], tu: ['winde 1 aus', 'sag luedtke Die Seitenwand zuerst. Das a behalte ich.'] }, { id: 'hackt2', wann: ['geholt klavier 2'], tu: ['sag luedtke Das waren die Hämmer. Filz brennt schlecht.'] },
    { id: 'warmda', wann: ['geheizt keller'], tu: ['merk warmda_', 'sag luedtke Zwei Minuten hält das. Vielleicht drei, wenn keiner die Tür aufmacht.', 'tipp raus', 'ende 454,2220 die Treppe hinauf'] },
    { id: 'drauss', wann: ['oben 2226'], tu: ['punkt', 'rein sani', 'ziel Zur Ausgabe hinter dem Bahnhof', 'ende 454,360 bis zur Ausgabe', 'tipp kalt'] },
    { id: 'zettel', wann: ['nah 540 2070 130', 'nicht geholt_'], tu: ['sag kette Halt! Zettel!'] }, { id: 'zettel2', wann: ['seit zettel 2.6'], tu: ['sag held Keller elf. Verpflegung für neunzehn Mann.'] }, { id: 'zettel3', wann: ['seit zettel2 3'], tu: ['sag karl Neunzehn. Das wird den Zahlmeister freuen. Wärmen Sie sich, wenn Sie wollen, die Tonne ist umsonst.'] },
    { id: 'laza', wann: ['nah 470 1880 170'], tu: ['sag brack Rechts, Mann! Hier ist ein Ofen!'] },
    { id: 'anton', wann: ['nah 706 1896 48'], tu: ['blatt anton'] }, { id: 'zeitung', wann: ['seit anton .3'], tu: ['mantel .72', 'tipp zeitung'] },
    { id: 'platz', wann: ['oben 1640'], tu: ['punkt', 'rein familie', 'tipp platz', 'sag laut Alle sieben Sekunden stirbt ein deutscher Soldat. Stalingrad, Massengrab.'] }, { id: 'platz2', wann: ['seit platz 26'], tu: ['sag laut Eins. Zwei. Drei. Vier. Fünf. Sechs.'] },
    { id: 'licht', wann: ['seit platz 9', 'oben 1500'], tu: ['sag praskowja Sie da! Von dort wird geschossen, wenn Licht ist. Kommen Sie herein, oder gehen Sie weg.'] },
    { id: 'frau', wann: ['nah 170 1060 76'], tu: ['blatt praskowja'] },
    { id: 'brot1', wann: ['gegeben frau'], tu: ['sag sina Mama. Is’ das für alle?'] }, { id: 'brot2', wann: ['gegeben frau 2'], tu: ['sag praskowja Sagen Sie Ihren Leuten nicht, dass Sie das getan haben. Ich sage es meinen auch nicht.'] },
    { id: 'klau', wann: ['geholt vorrat'], tu: ['sag praskowja Das ist für drei Nächte.'] }, { id: 'heizf', wann: ['geheizt frau'], tu: ['merk sechzig_geheizt', 'sag praskowja Sie haben Holz über den Platz getragen, für uns. Setzen Sie sich, bis Ihre Hände wieder Ihnen gehören.'] },
    { id: 'gasse', wann: ['oben 800'], tu: ['punkt', 'rein amt'] },
    { id: 'amt', wann: ['nah 455 300 60'], tu: ['punkt', 'merk geholt_', 'blatt ausgabe'] },
    { id: 'n7', wann: ['merk brot7_'], tu: ['brot 7'] }, { id: 'n10', wann: ['merk brot10_'], tu: ['brot 10'] }, { id: 'n8', wann: ['merk brot8_'], tu: ['brot 8'] },
    { id: 'zurueck', wann: ['seit amt .5'], tu: ['punkt', 'rein zunge', 'ziel Bring das Brot in den Keller', 'ende 500,2380 zurück in den Keller', 'tipp zunge'] },
    { id: 'entd', wann: ['war alarm', 'unten 840'], tu: ['merk entdeckt_'] }, { id: 'entd2', wann: ['seit entd 14'], tu: ['vergiss entdeckt_'] },
    { id: 'zwei', wann: ['seit zurueck 6'], tu: ['sag laut Kommt herüber. Es gibt Suppe. Wer morgen noch lebt, der kommt nach Hause.'] }, { id: 'werfer', wann: ['seit zurueck 4', 'unten 860'], tu: ['bombe 430 1110 2.6', 'bombe 690 1290 3.8'] },
    { id: 'antongibt', wann: ['gegeben anton'], tu: ['sag anton Ist das von Ihnen? Oder von oben?'] }, { id: 'antongibt2', wann: ['gegeben anton 2'], tu: ['sag brack Den Rest gebe ich dem Neuen. Er weiß noch nicht, dass er nichts mehr kriegt.'] },
    { id: 'streife', wann: ['nah 540 2050 150', 'merk geholt_', 'brot 1'], tu: ['blatt streife'] }, { id: 'weg2', wann: ['merk sechzig_abgabe'], tu: ['brotab 2'] }, { id: 'warten', wann: ['merk sechzig_brief'], tu: ['waerme -.22'] },
    { id: 'aus1', wann: ['aus_ keller', 'zeit 20'], tu: ['merk aus1_'] }, { id: 'kalt2', wann: ['seit aus1 55', 'aus_ keller'], tu: ['merk sechzig_zwei'] },
    { id: 'heim', wann: ['merk geholt_', 'unten 2262'], tu: ['merk heim_'] }, { id: 'heimk', wann: ['merk heim_', 'aus_ keller'], tu: ['sag luedtke Er ist aus. Schon eine Weile.'] },
    { id: 'viel', wann: ['merk heim_', 'brot 7'], tu: ['merk viel_'] }, { id: 'halb', wann: ['merk heim_', 'brot 3', 'brotunter 7'], tu: ['merk halb_'] }, { id: 'kaum', wann: ['merk heim_', 'brot 1', 'brotunter 3'], tu: ['merk kaum_'] }, { id: 'keins', wann: ['merk heim_', 'brotunter 1'], tu: ['merk keins_', 'merk sechzig_leer'] },
    { id: 'teilen', wann: ['seit heim .6', 'nah 500 2390 120'], tu: ['blatt teilen'] }, { id: 'ende', wann: ['seit teilen .5'], tu: ['aus keller'] },
  ],
  tipps: {
    holz: ['Der Ofen im Keller brennt noch eine gute Minute. Holz gibt es am KLAVIER, gleich hier. Oder draußen, in der Ruine und in der Straßenbahn.', 'Der Ofen im Keller brennt noch eine gute Minute. Holz gibt es am Klavier (E), gleich hier. Oder draußen, in der Ruine und in der Straßenbahn.'],
    raus: ['Oben ist es achtundzwanzig Grad kalt. Rechts siehst du, wie viel Wärme du noch hast. Geh von Feuer zu Feuer.', 'Oben ist es achtundzwanzig Grad kalt. Rechts siehst du, wie viel Wärme du noch hast. Geh von Feuer zu Feuer.'],
    kalt: ['Stehen kühlt aus, Liegen noch schneller. Laufen spart Zeit, aber man hört dich. Wird der Rand weiß, brauchst du einen Ofen.', 'Stehen kühlt aus, Liegen noch schneller. Laufen (Umschalt) spart Zeit, aber man hört dich. Wird der Rand weiß, brauchst du einen Ofen.'],
    zeitung: ['Zeitung unter dem Mantel: Du frierst jetzt langsamer.', 'Zeitung unter dem Mantel: Du frierst jetzt langsamer.'],
    platz: ['Solange eine Leuchtkugel brennt, schießt von rechts oben jemand auf alles, was steht. Duck dich hinter den Brunnen, den Panzer oder in einen Trichter, bis es dunkel ist. Aber nicht zu lange.', 'Solange eine Leuchtkugel brennt, schießt von rechts oben jemand auf alles, was steht. Duck dich (Leertaste) hinter den Brunnen, den Panzer oder in einen Trichter, bis es dunkel ist. Aber nicht zu lange.'],
    zunge: ['Auf dem Platz sind jetzt Rotarmisten in Schneehemden. Sie suchen einen, den sie ausfragen können. Ein ZIEGEL lockt sie weg. Wenn der Lautsprecher tickt, hört man deine Schritte nicht.', 'Auf dem Platz sind jetzt Rotarmisten in Schneehemden. Sie suchen einen, den sie ausfragen können. Ein Ziegel (G) lockt sie weg. Wenn der Lautsprecher tickt, hört man deine Schritte nicht.'],
  },
  ausgaenge: ['keller', 'erfroren', 'verwundet', 'gefangen'], tafel: { erfroren: ['Eingeschlafen', 'Es wird warm, ganz plötzlich. Das ist kein gutes Zeichen.'], verwundet: ['Getroffen', 'Links oben, unter dem Schlüsselbein. Der Schnee ist angenehm kühl.'], gefangen: ['Eine Zunge', 'So nennen sie einen, den sie lebend holen. Einer hält dir den Mund zu. Seine Handschuhe riechen nach Machorka.'] }, ende: { y: 2060, t: 'die Straße hinauf' },
  zahlen: S => ({ brot: S.ka.brot }), bericht() { },
  rufen: { horch: ['Tscho eto?', 'Tíche!', 'Slýschisch?'], alarm: ['Fritz! Schiwýom!', 'Stoj! Ruki!', 'Wot on!'], bombe: [], verloren: ['Uschól.', 'Gdje on?'], laden: [], vor: ['Obchodí!'], unten: [], haende: [], weg: ['Nasád!'] },
  rufe: { klamm: ['held: Ich spüre die Finger nicht mehr.'], starr: ['held: Nur kurz hinsetzen. Nein. Nicht hinsetzen.'], wund: ['held: Mich hat’s erwischt. Weiter.'], ofen_keller: ['luedtke: Das war das letzte Scheit.'] },
  szenen: {
    anton: `
@ lazarett nacht | anton43 m sitzt muede | sani43 l | du r nah
> Er sitzt auf einer Munitionskiste und hat Zeitungspapier um die Füße gewickelt, mit Schnur. Seine Stiefel, sagt der Sanitäter, trägt jetzt einer, der noch gehen kann.
anton43: Sie sind Flieger. Ich seh’s am Kragen. Kommen heute noch welche?
> Du hast sie gezählt, so wie jede Nacht. Sieben sind gekommen, drei haben abgeworfen, ohne zu landen. Man hört das am Motor.
?? Er ist neunzehn, er heißt Anton Huber, und er wartet auf einen Platz. Was sagst du ihm?
? „Sieben. Aber kaum einer landet noch.“ {sechzig_wahrheit} -> wahr
? „Sieben. Morgen kommen sicher mehr.“ {sechzig_trost} -> trost
:wahr
anton43: Danke. Der Sani sagt immer, morgen.
> Er zieht zwei Zeitungen unter sich hervor und hält sie dir hin.
-> zeitung
:trost
anton43: Morgen. Das sagt der Sani auch.
> Er glaubt dir nicht, aber er ist höflich. Er zieht zwei Zeitungen unter sich hervor und hält sie dir hin.
-> zeitung
:zeitung
anton43: Unter den Mantel damit, vorn und hinten. Lesen brauchen Sie’s nicht. Da steht, dass es uns gut geht.`,
    praskowja: `
@ keller nacht | praskowja43 l ernst | baba43 mr sitzt | sina43 m | du r nah
> Eine Kellertür, dahinter eine Frau in zwei Mänteln, eine Alte auf einer Matratze und zwei Kinder, die dich ansehen, wie man einen Hund ansieht, den man nicht kennt. Der Ofen ist kalt. Daneben liegt ein Bündel Holz, ordentlich verschnürt.
praskowja43: Machen Sie die Tür zu, bitte. Was hier an Wärme ist, gehört uns.
> Sie spricht Deutsch wie aus einem alten Buch. Sie hat es von den Noten, sagt sie später. „Nicht schnell“, „etwas zurückhaltend“. Sie war Klavierlehrerin.
praskowja43: Sie kommen aus dem Keller Nummer elf, mit dem runden Treppengeländer. Das ist mein Keller. Im November hat ein Offizier uns hinausgeschickt. Für eine Nacht, hat er gesagt.
?? Sie sieht auf deine Hände. „Steht das Klavier noch?“, fragt sie. Was sagst du?
{wenn hier.sechzig_klavier}? „Nein. Wir haben es verheizt.“ {sechzig_wahr} -> wahr
{wenn hier.sechzig_klavier}? „Ja. Es steht noch.“ {sechzig_luege} -> luege
{wenn !hier.sechzig_klavier}? „Ja. Jemand spielt jede Nacht darauf.“ {sechzig_gehoert} -> spielt
{wenn !hier.sechzig_klavier}? „Ja. Aber es ist das letzte Holz, das wir haben.“ {sechzig_ehrlich} -> holz
? Nichts. -> still
:wahr
> Sie nickt, als hätte sie es schon gerochen.
praskowja43: Ein Becker, aus Petersburg. Mein Vater hat dafür zwei Kühe verkauft. Hat es wenigstens gut gebrannt?
held: Ja.
praskowja43: Das freut mich. Es hat bei mir immer geklemmt.
-> ende
:luege
praskowja43: Sie haben Lack am Ärmel.
> Schwarzen, und er ist geschmolzen. Du siehst hin und sie auch. Sie sagt nichts mehr dazu, und das ist schlimmer als alles, was sie sagen könnte.
-> ende
:spielt
praskowja43: Schumann. Ich weiß. Man hört es bis hierher, wenn der Lautsprecher schweigt. Die Kinder schlafen dabei ein.
> Zum ersten Mal sieht sie dich an und nicht deine Uniform.
praskowja43: Sagen Sie ihm, er spielt das hohe F zu laut. Es ist eine Frage, keine Antwort.
-> ende
:holz
> Sie denkt nach. Dann zeichnet sie mit dem Finger ein Rechteck auf den Tisch.
praskowja43: Die Rückwand. Fünf Bretter, mit Haken. Da ist kein Ton darin. Nehmen Sie die Rückwand, dann haben Sie eine Nacht, und es bleibt ein Klavier.
-> ende
:still
praskowja43: Also nicht.
> Sie zieht dem Kleinen die Mütze über die Ohren. „Wärmen Sie sich nicht zu lange“, sagt sie. „Es ist nichts da, woran.“`,
    ausgabe: `
@ keller nacht | kolbe43 l | kiste 24 92 s80 | soldat mr muede | du r nah
> Drei Hindenburglichter, eine Briefwaage, ein Pelzkragen. Oberzahlmeister Kolbe wiegt jedes Stück zweimal. Es ist gefroren und klingt auf der Waage wie Holz.
kolbe43: Keller elf. Neunzehn Mann. Wie viele davon schießen?
held: Sieben. Die anderen sind verwundet oder haben Fieber.
kolbe43: Dann sieben Portionen zu sechzig Gramm. Wer nicht kämpft, steht nicht mehr auf der Liste. Das kommt in den nächsten Tagen ohnehin von oben. Ich fange nur früher an, damit es sich ausgeht.
> Er sagt es nicht böse. Er sagt es wie einer, der seit Wochen dieselbe Rechnung macht, und sie geht nie auf.
?? Sieben Portionen für neunzehn Mann. Was tust du?
? Sie nehmen und gehen. {brot7_} -> sieben
? „Ich habe mich verzählt. Es sind zehn, die schießen.“ {brot10_, sechzig_zehn} -> zehn
? „Schreiben Sie auf, dass zwölf nichts bekommen. Und unterschreiben Sie.“ {brot8_, sechzig_unterschrift} -> schrift
:sieben
> Sieben Stück, in ein Fußlappentuch gewickelt. Zusammen wiegen sie weniger als deine Stiefel.
-> ende
:zehn
> Er sieht dich lange an. Dann legt er drei Stück dazu.
kolbe43: Um sieben Uhr früh komme ich zählen. Zehn Mann, stehend, mit Gewehr.
-> ende
:schrift
> Er hat den Stift schon in der Hand. Dann legt er ihn hin, sehr vorsichtig, als wäre er geladen.
kolbe43: Das unterschreibt mir oben auch keiner.
> Er legt ein achtes Stück dazu, ohne es zu wiegen, und sieht dabei zur Seite.`,
    streife: `
@ ruinen nacht +schutt | kette43 l | karl43 ml | glut 30 100 s50 | du r nah
kette43: Halt. Was haben Sie da unter dem Mantel?
held: Brot. Für neunzehn Mann.
kette43: Verpflegung wird eingesammelt und neu verteilt. Zwei Portionen bleiben hier.
> Der andere sieht ins Feuer. Er heißt Karl, und er hat vorhin gesagt, die Tonne sei umsonst.
?? Sie haben Maschinenpistolen und Hunger. Was tust du?
? Zwei Stück hinlegen und weitergehen. {sechzig_abgabe} -> gibt
? „Zeigen Sie mir den Befehl dafür.“ {sechzig_brief} -> befehl
:gibt
> Du legst zwei Stück auf den Rand der Tonne. Keiner greift danach, solange du hinsiehst.
-> ende
:befehl
> Es gibt keinen. Alle drei wisst ihr es. Der Schnee fällt in die Tonne und zischt, und niemand sagt etwas, bis dir die Knie zittern.
karl43: Lass ihn, Ernst. Das ist ein Flieger. Vielleicht kommt der hier noch raus.
> Er zieht einen Brief aus dem Handschuh. Er ist ganz weich vom Tragen.
karl43: An meine Frau. Falls Sie einen Platz kriegen. Sonst werfen Sie ihn in den Ofen, dann war er wenigstens zu etwas gut.`,
    teilen: `
@ keller nacht | luedtke43 l | klavier 70 88 s80 | landser m liegt muede | du r nah
{wenn hier.sechzig_zwei}> Der Ofen ist aus gewesen, zu lange. Zwei sind eingeschlafen und nicht wieder aufgewacht. Man hat ihnen die Decken gelassen, noch.
{wenn hier.keins_}> Du wickelst das Tuch auf, und es ist leer. Keiner fragt, wo das Brot ist. Lüdtke sagt nur: „Dann eben Musik.“
{wenn hier.keins_}-> ende
{wenn hier.viel_}> Du wickelst das Tuch auf. Sie zählen mit den Augen, alle, auch die mit Fieber.
{wenn hier.halb_}> Du wickelst das Tuch auf. Es sind weniger, als auf dem Zettel stehen. Das sehen alle, und keiner fragt.
{wenn hier.kaum_}> Du wickelst das Tuch auf. Es ist kaum mehr als eine Handvoll. Einer lacht leise, und dann hustet er lange.
luedtke43: Sieben stehen auf der Liste. Also, wie machen wir’s?
?? Er hat eine Klaviersaite zwischen zwei Holzstücke gespannt. Damit schneidet er Brot, sagt er, dünner als jedes Messer. Wie teilst du?
? Nach der Liste. Wer morgen schießen muss, der isst. {sechzig_liste} -> liste
? In gleiche Teile, für jeden, der atmet. {sechzig_gleich} -> gleich
? Zuerst die mit Fieber, die anderen warten bis morgen. {sechzig_kranke} -> kranke
:liste
> Die auf der Liste essen mit dem Gesicht zur Wand. Es ist sehr still, man hört jeden Zahn. Dann bricht einer sein Stück durch, legt die Hälfte auf die Decke neben sich und dreht sich wieder um. Niemand hat etwas gesehen.
-> ende
:gleich
> Lüdtke schneidet. Die Scheiben sind so dünn, dass der Schein vom Ofen durchgeht. Niemand sagt danke, und niemand sagt, dass es nicht reicht. Sie kauen sehr lange.
-> ende
:kranke
> Zwei können nicht mehr schlucken. Einer gibt es dir zurück, ganz höflich, wie etwas, das ihm nicht gehört. Einer hält es bis zum Morgen in der Hand. Die sieben von der Liste sehen zu und sagen nichts, und das kostet sie mehr als das Schießen.`,
  },
};

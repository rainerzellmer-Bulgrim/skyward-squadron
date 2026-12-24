/* ===== FLIEGEN: Flüge über Johannisthal =====
   Schreibweise oben in 03-regie.js. Was vorher und nachher geschieht, steht in akte/01.js. Echte Personen (Beese, Fokker) sagen hier nur kurze Dienstsätze. */
const FLUEGE = {};
const PLATZLEBEN = ['taube 286 552 200', 'spinne 560 505 220', 'farman -620 480 160', 'wagen 352 548 30', 'wagen -520 560 80', 'wagen 250 560 100']; // was auf dem Platz herumsteht
const START = { x: 430, y: 482, k: 266 }; // am Schuppen, Blick die Tribünen entlang nach Westen
const RUNTER = (wer, t) => [{ id: 'bruch', wann: ['bruch'], tu: ['ziel ', 'zeig weg', `sag ${wer} ${t}`] }, { id: 'bruch2', wann: ['seit bruch 3.4'], tu: ['aus bruch'] }]; // jeder Bruch endet gleich: Stille, ein Satz, die Tafel

/* 1. Der erste Flug, als Fluggast auf einem Brett zwischen Drähten. Rundflüge mit Bekannten waren 1910 üblich, dieser ist erfunden */
FLUEGE.mitflug = {
  id: 'mitflug', name: 'Der erste Flug', ort: 'Flugplatz Johannisthal', wann: 'Sommer 1910, gegen Abend', karte: 'johannisthal', zeit: 'sommer', sonne: [-.55, -.5, .8], wind: { w: 1, a: 80, boe: .1 }, masch: 'farman', mit: 1, start: START, leute: [{ hut: '#5b3d2a' }, { hut: '#2e2b29' }, { klein: 1 }],
  dazu: [...PLATZLEBEN.slice(3), 'farman 520 540 190'], orte: { start: [430, 482], platz: [0, 400], hallen: [-815, -100], spree: [600, 2930] }, hochs: { mutter: 6 }, suche: ['hallen', 'mutter'], auto: 'halt',
  figuren: { monteur: { x: 436, y: 471, k: 300, art: 'willi' }, mutter: { x: -2140, y: 2950, k: 90, art: 'dame', winkt: 1, tuch: 1, spaeter: 1 } },
  ablauf: [
    { id: 'los', wann: ['zeit .6'], tu: ['ziel Du sitzt auf einem Brett zwischen Drähten', 'sag august Halt dich fest. Nicht an mir, an der Strebe.', 'tipp umsehen'] },
    { id: 'an', wann: ['seit los 4.4'], tu: ['sag flieger Frei! Und die Mützen festhalten!', 'auto weg -250 440 13 -640 380 34 -900 760 58 -420 1400 82 560 1900 96 600 2700 104 -700 3000 104'] },
    { id: 'hoppel', wann: ['schnell 9', 'boden'], tu: ['sag du Es rüttelt! Es rüttelt alles!'] },
    { id: 'ab', wann: ['hoch 1.5'], tu: ['sag du … Jetzt nicht mehr.', 'ziel Du fliegst. Sieh dich um.', 'tipp umsehen'] },
    { id: 'ang', wann: ['seit ab 9'], tu: ['sag august Der Motor läuft fett. Das sind die Kerzen. Wenn er nur nicht … nein. Läuft.'] },
    { id: 'hallen', wann: ['luft', 'hoch 26', 'nicht fern_'], tu: ['merk fern_', 'zeig hallen Luftschiffhalle', 'sag flieger Links, Kleiner! Da drin schlafen die dicken Zigarren!'] },
    { id: 'hallen2', wann: ['blickt hallen', 'nah hallen 1100'], tu: ['sag du Da passt ja die ganze Schule hinein!', 'zeig weg'] },
    { id: 'hallen3', wann: ['seit hallen 14'], tu: ['zeig weg'] },
    { id: 'bahn', wann: ['seit hallen 20'], tu: ['sag du Vater! Die Leute haben keine Beine mehr!'] }, { id: 'bahn2', wann: ['seit bahn 4'], tu: ['sag august Doch, doch. Die haben noch welche.'] },
    { id: 'schnitt', wann: ['seit hallen 32'], tu: ['sprung -900 3010 82 283 Eine Viertelstunde später, über der Spree bei Treptow.', 'auto weg -1700 3090 74 -2300 3020 72 -3000 2700 80', 'figur mutter', 'ziel Da unten wohnt ihr. Such deine Mutter.', 'sag august Um halb sieben, hat sie gesagt. Auf dem Hof an der Spree. Sie winkt.'] },
    { id: 'hilf', wann: ['seit schnitt 17', 'nicht haus_gesehen'], tu: ['zeig mutter Etwas Weißes', 'tipp Sieh nach unten: Ziehen, bis der Pfeil verschwindet.'] },
    { id: 'gesehen', wann: ['blickt mutter', 'seit schnitt 5'], tu: ['merk haus_gesehen', 'zeig weg', 'sag du Da! Da ist sie! Sie winkt mit dem Bettlaken!'] }, { id: 'gesehen2', wann: ['seit gesehen 3.4'], tu: ['sag august Mit dem guten. Das wird sie noch bereuen.'] },
    { id: 'frage', wann: ['seit schnitt 46'], tu: ['zeig weg', 'sag flieger Na, Kleiner? Willst du mal?', 'ziel Der Pilot dreht sich um und zeigt auf das Steuer', 'knopf steuer GREIFEN'] },
    { id: 'frage2', wann: ['seit frage 5', 'nicht greift'], tu: ['sag august Hannes …'] },
    { id: 'greift', wann: ['taste steuer'], tu: ['merk greift', 'ohnegas', 'auto los', 'umlauf', 'tipp knueppel', 'ziel Du fliegst! Leg sie in eine Kurve.', 'sag flieger Nicht drücken. Streicheln.'] },
    { id: 'lebt', wann: ['seit greift 6'], tu: ['sag du Es zittert. Als ob es lebt.'] },
    { id: 'kurve', wann: ['merk greift', 'kehre -80', 'nicht rum'], tu: ['merk rum', 'sag flieger Schau an. Der kann das.'] }, { id: 'kurver', wann: ['merk greift', 'kehre 80', 'nicht rum'], tu: ['merk rum', 'sag flieger Schau an. Der kann das.'] },
    { id: 'zutief', wann: ['merk greift', 'nicht zurueck', 'tief 32'], tu: ['merk zurueck', 'ziel ', 'auto weg -3000 2400 90 -3000 1000 90', 'sag flieger Meiner! Die Spree ist nass, Kleiner!'] },
    { id: 'genug', wann: ['merk rum', 'seit greift 24', 'nicht zurueck'], tu: ['merk zurueck', 'ziel ', 'auto weg -3000 2400 90 -3000 1000 90', 'sag flieger So. Jetzt wieder ich. Sonst will dein Vater auch.'] }, { id: 'genug2', wann: ['seit greift 40', 'nicht zurueck'], tu: ['merk rum', 'merk zurueck', 'ziel ', 'auto weg -3000 2400 90 -3000 1000 90', 'sag flieger So. Jetzt wieder ich.'] },
    { id: 'heim', wann: ['merk zurueck', 'zeit 60'], tu: ['merk heim_'] },
    { id: 'strebe', wann: ['seit frage 12', 'nicht greift'], tu: ['merk still_', 'knopf weg', 'ziel ', 'sag flieger Auch gut. Einer muss ja die Strebe halten.'] },
    { id: 'angst', wann: ['seit strebe 4'], tu: ['sag du Vater? Siehst du nicht runter?'] }, { id: 'angst2', wann: ['seit angst 4'], tu: ['sag august Ich höre auf den Motor.'] }, { id: 'heim2', wann: ['seit angst2 5'], tu: ['merk heim_'] },
    { id: 'schnitt2', wann: ['merk heim_', 'nicht unten_'], tu: ['merk unten_', 'ohnegas weg', 'sprung 900 420 46 268 Zurück über Johannisthal. Der Motor wird abgestellt, jetzt singen nur noch die Drähte.', 'ziel Zurück über Johannisthal', 'auto land 40 440 268', 'figurweg mutter'] },
    { id: 'singt', wann: ['seit schnitt2 4'], tu: ['sag du Hör mal. Es singt.'] },
    { id: 'steht', wann: ['steht', 'merk unten_', 'seit schnitt2 8'], tu: ['sag august So.'] }, { id: 'ende1', wann: ['seit steht 3', 'merk greift'], tu: ['aus steuer'] }, { id: 'ende2', wann: ['seit steht 3', 'nicht greift'], tu: ['aus strebe'] },
  ],
};

/* 2. Flugwoche, zu Fuß. Die Flugwoche (24. September bis 1. Oktober 1911) und ein tödlicher Absturz darin sind belegt, auch dass Zuschauer Teile als Andenken mitnahmen. Dieser Flieger ist erfunden */
FLUEGE.flugwoche = {
  id: 'flugwoche', name: 'Flugwoche', ort: 'Flugplatz Johannisthal', wann: 'Flugwoche, Ende September 1911', karte: 'johannisthal', zeit: 'herbst', sonne: [-.5, -.62, .5], wind: { w: 2, a: 60, boe: .2 }, zufuss: 1, start: { x: 40, y: 604, k: 215 }, w: { kanne: 1 }, menge: [-240, 610], kapelle: [-190, 604], zahl: { teile: 0 },
  dazu: [...PLATZLEBEN.slice(0, 2), 'menge -400 606 -80 616 13 330', 'menge -70 612 -30 610 12 60', 'menge -560 590 -440 604 14 90', 'fahne -60 600 11', 'fahne -160 598 11', 'fahne -300 598 11', 'taube 150 520 200', 'wagen 90 590 20', 'zelt 100 612 80', 'mensch 86 604 200', 'mensch 112 603 160', 'pylon -640 60', 'pylon 420 40'],
  andere: { pilot: { m: 'farman', x: -10, y: 545, k: 262, auto: 'halt' } }, orte: { seil: [-60, 592], kapelle: [-190, 604] }, hochs: { seil: 2, pilot: 4, flieger: 2, verletzt: 2 },
  figuren: { flieger: { x: -3, y: 551, k: 60, art: 'flieger' }, willi: { x: -16, y: 552, k: 90, art: 'willi' }, wurst: { x: -52, y: 594, k: 200, art: 'herr2' }, verletzt: { x: 0, y: 0, k: 40, art: 'flieger', liegt: 1, spaeter: 1 }, ...Object.fromEntries([['jaeger1', -96, 'herr'], ['jaeger2', -142, 'dame'], ['jaeger3', -200, 'herr2'], ['jaeger4', -250, 'herr'], ['jaeger5', -300, 'herr2'], ['jaeger6', -118, 'herr']].map(([n, x, art]) => [n, { x, y: 590, k: 200, art, spaeter: 1, leicht: 1, jagt: 1 }])), sani1: { x: 96, y: 590, k: 230, art: 'sani', spaeter: 1 }, sani2: { x: 99, y: 592, k: 230, art: 'sani', spaeter: 1 } },
  /* Andenkenjäger: Sie gehen zum Wrack und reißen sich etwas ab. Wer sie anrempelt, schickt sie fort */
  takt(S, dt) {
    if (!S.w.sucher) return; for (const n in S.figuren) { const f = S.figuren[n]; if (!f.jagt || f.fort) continue; if (f.gestossen) { f.fort = 1; f.zu = [f.x + (f.x - S.p.x) * 40, 600]; f.tempo = 2.4; f.beugt = 0; S.zahl.fort = (S.zahl.fort || 0) + 1; mach(S, `sag ${n} ${['Na, na! Man wird doch noch …', 'Frechheit! Rotzlöffel!', 'Ist ja gut, Junge. Ist ja gut.', 'Das bezahlt doch keiner!'][S.zahl.fort % 4]}`); continue; }
      if (f.da) { f.beugt = 1; f.reisst = (f.reisst || 0) + dt; if (f.reisst > 7) { f.fort = 1; f.beugt = 0; f.traegt = 1; f.zu = [f.x - 60, 604]; f.tempo = 2; S.zahl.teile++; mach(S, `sag ${n} ${['Ein Stück Leinwand! Für den Jungen zu Hause.', 'Sieh mal, eine Rippe. Echt Esche.', 'Der Splitter kommt unter Glas.'][S.zahl.teile % 3]}`); er(S, 'ton', { k: 'f_stoff' }); } } }
  },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Bring die Benzinkanne zur Maschine', 'zeig flieger Kanne', 'sag willi Wieland! Kanne! Der Herr möchte fliegen, bevor es Weihnachten wird!', 'tipp laufen'] },
    { id: 'da', wann: ['nah flieger 5'], tu: ['vergiss kanne', 'sag flieger Danke, Wieland. Und jetzt hinters Seil, sonst rasiert sie dich.', 'ziel Zurück ans Seil', 'zeig seil Seil', 'punkt'] },
    { id: 'zurueck', wann: ['seit da 3', 'nah seil 15'], tu: ['zeig weg', 'ziel Sieh zu', 'schau pilot', 'figurweg flieger', 'anderauto pilot weg -330 500 16 -500 390 34 -480 210 46 -280 120 52 -90 480 56 200 480 56', 'sag wurst Setz dich, Junge, du stehst im Bild. Wurst?'] },
    { id: 'trotzdem', wann: ['seit da 22', 'nicht startet'], tu: ['sag willi Hannes! Weg da! Hinters Seil!'], oft: 14 },
    { id: 'startet', wann: ['seit zurueck 9'], tu: ['merk startet', 'sag wurst Der dreht heute drei Runden, steht im Programm.'] },
    { id: 'preis', wann: ['seit startet 13'], tu: ['sag wurst Fünfzig Pfennig Eintritt, und man darf den ganzen Tag nach oben sehen.'] }, { id: 'preis2', wann: ['seit startet 25'], tu: ['sag du Er zieht zu früh. In der Kurve darf man nicht ziehen.'] },
    { id: 'haengt', wann: ['merk startet', 'andernah pilot seil 235', 'seit zurueck 30'], tu: ['anderauto pilot weg -120 400 90', 'sag wurst Oho. Steil.'] },
    { id: 'faellt', wann: ['seit haengt 3.2'], tu: ['anderauto pilot sturz', 'ton f_aah', 'sag wurst Gehört das so?'] },
    { id: 'aufschlag', wann: ['frisch bruch_pilot 1'], tu: ['merk stille', 'ziel ', 'figurbei verletzt pilot 5 3'] },
    { id: 'frage', wann: ['seit aufschlag 2.4'], tu: ['merk sucher', 'ziel Hinlaufen oder stehen bleiben', 'zeig verletzt Wrack', 'sag du …', 'schau weg', 'punkt'] },
    { id: 'kommen', wann: ['seit frage 4'], tu: ['figur jaeger1', 'figur jaeger2', 'geh jaeger1 pilot 2.6', 'geh jaeger2 pilot 2.4', 'sag jaeger1 Kommen Sie, kommen Sie! Bevor die anderen …'] },
    { id: 'bleibt', wann: ['seit frage 24', 'fern verletzt 60', 'nicht hier'], tu: ['merk steht_', 'zeig weg', 'ziel ', 'vergiss stille', 'sag wurst Na also. Die Kapelle spielt weiter. Dann war es nicht so schlimm.'] }, { id: 'bleibt2', wann: ['seit bleibt 5'], tu: ['aus steh'] },
    { id: 'hier', wann: ['nah verletzt 9', 'nicht steht_'], tu: ['merk hier', 'zeig weg', 'ziel Halte die Leute vom Wrack weg, bis die Trage kommt', 'sag verletzt Der Motor … war gut. Schreib das auf. Der Motor war gut.', 'tipp Lauf in sie hinein, dann weichen sie.', 'figur jaeger3', 'geh jaeger3 pilot 2.6'] },
    { id: 'mehr', wann: ['seit hier 6'], tu: ['figur jaeger4', 'figur jaeger6', 'geh jaeger4 pilot 2.8', 'geh jaeger6 pilot 2.4'] }, { id: 'mehr2', wann: ['seit hier 15'], tu: ['figur jaeger5', 'geh jaeger5 pilot 2.8', 'sag verletzt Wie heißt du? … Wieland. Sag ihnen, ich heiße …', 'vergiss stille'] },
    { id: 'trage', wann: ['seit hier 21'], tu: ['figur sani1', 'figur sani2', 'geh sani1 verletzt 4.6', 'geh sani2 verletzt 4.4', 'sag sani1 Platz da! Platz!'] },
    { id: 'traegtweg', wann: ['figur sani1 verletzt 3.5', 'merk hier'], tu: ['sag sani1 Lass los, Junge. Wir haben ihn.', 'ziel '] }, { id: 'ende', wann: ['seit traegtweg 4.5', 'weniger teile 2'], tu: ['merk andenken_verhindert', 'aus hin'] }, { id: 'ende2', wann: ['seit traegtweg 4.6'], tu: ['aus hin'] },
  ],
};

/* 3. Sprünge: das erste Selberfliegen. Drei Hüpfer geradeaus, jeder höher als der davor. Geflogen wurde, wenn ein Taschentuch in der Luft nicht flatterte (belegt) */
FLUEGE.huepfer = {
  id: 'huepfer', name: 'Drei Sprünge', ort: 'Flugplatz Johannisthal', wann: 'Frühjahr 1912, sechs Uhr früh', karte: 'johannisthal', zeit: 'fruehling', sonne: [.7, -.4, .62], wind: { w: .6, a: 86, boe: 0 }, masch: 'schultaube', start: START, leute: [{}],
  dazu: [...PLATZLEBEN, 'fahne 180 505 6', 'fahne 180 425 6', 'fahne -130 484 6', 'fahne -130 404 6', 'fahne -470 460 6', 'fahne -470 380 6'], kalk: [['strich', 180, 505, 180, 425], ['strich', -130, 484, -130, 404], ['strich', -470, 460, -470, 380]],
  orte: { start: [430, 482], mitte: [-40, 40] }, figuren: { lehrer: { x: 423, y: 467, k: 290, art: 'flieger' }, willi: { x: 436, y: 499, k: 240, art: 'willi' } },
  fuer: L => ({ masch: L.stn === 'fokker' ? 'spinne' : 'schultaube', figuren: { ...FLUEGE.huepfer.figuren, lehrer: { x: 423, y: 467, k: 290, art: L.stn === 'fokker' ? 'fokker' : L.stn === 'beese' ? 'beese' : 'flieger' } } }),
  tafel: { bruch: ['Bruch', 'Eine Strebe, zwei Rippen, eine Schraube. Du bist heil, und Holz gibt es auch morgen noch.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .3'], tu: ['ziel Erster Sprung: abheben, geradeaus, vor der zweiten Fahne wieder unten sein', 'sag willi Das Tuch hängt. Kein Wind!', 'tipp motor'] },
    { id: 'an', wann: ['an', 'boden'], tu: ['tipp abheben', 'sag lehrer Laufen lassen, bis sie leicht wird. Dann nur denken, nicht reißen.'] },
    { id: 'hoch1', wann: ['hoch 3', 'nicht zwei'], tu: ['tipp landen', 'sag lehrer Genug! Gas weg!', 'merk oben1'] },
    { id: 'zuhoch', wann: ['hoch 16', 'nicht zwei'], tu: ['sag willi He! Ein Sprung, hat es geheißen!'] },
    { id: 'eins', wann: ['steht', 'merk oben1', 'nicht zwei'], tu: ['merk zwei', 'zahl heil 1', 'sag willi Er steht. Er steht wirklich!'] },
    { id: 'dreh1', wann: ['seit eins 2.6'], tu: ['sprung 430 482 0 266 Willi und der Meister drehen die Maschine um und schieben sie zurück. Du bleibst sitzen, weil dir die Knie zittern.', 'wind 1.6 86 .15', 'punkt'] },
    { id: 'los2', wann: ['seit dreh1 .5'], tu: ['ziel Zweiter Sprung: höher als zehn Meter, dann landen', 'sag lehrer Diesmal höher. Und sehen Sie nach vorn, nicht auf Ihre Füße.'] },
    { id: 'hoch2', wann: ['hoch 10', 'merk zwei', 'nicht drei'], tu: ['merk oben2', 'sag du Zehn Meter. Der Schatten ist auf einmal klein.', 'ziel Motor aus und landen'] },
    { id: 'zwei', wann: ['steht', 'merk oben2', 'nicht drei'], tu: ['merk drei', 'zahl heil 1', 'sag willi Wie ein Alter!'] },
    { id: 'flach2', wann: ['steht', 'merk zwei', 'nicht oben2', 'seit los2 9', 'fern start 200'], oft: 30, tu: ['sag lehrer Das war Autofahren. Noch einmal.', 'sprung 430 482 0 266 Zurück an den Start.'] },
    { id: 'dreh2', wann: ['seit zwei 2.6'], tu: ['sprung 430 482 0 266 Inzwischen steht die Sonne höher. Das Taschentuch bewegt sich.', 'wind 3 86 .35', 'punkt', 'vergiss oben3'] },
    { id: 'los3', wann: ['seit dreh2 .5'], tu: ['ziel Dritter Sprung: eine ganze Runde links herum', 'sag willi Es weht. Ein bisschen weht es.', 'umlauf'] },
    { id: 'los3b', wann: ['seit los3 4'], tu: ['sag lehrer Links herum, flach in die Kurve. Wenn sie weich wird: Nase runter.'] },
    { id: 'kurve', wann: ['luft', 'hoch 18', 'merk drei'], tu: ['tipp knueppel'] },
    { id: 'rund', wann: ['runde mitte .55', 'merk drei', 'luft'], tu: ['merk oben3', 'ziel Motor aus und landen, irgendwo auf dem Platz', 'sag du Von hier oben sieht man, wie klein der Zaun ist.'] },
    { id: 'drei', wann: ['steht', 'merk oben3'], tu: ['zahl heil 1', 'sag willi Drei! Drei von drei!'] },
    { id: 'kurz3', wann: ['steht', 'merk drei', 'nicht oben3', 'seit los3 9', 'fern start 150'], oft: 30, tu: ['sag lehrer Eine Runde, Wieland. Kein Spaziergang.', 'sprung 430 482 0 266 Zurück an den Start.', 'umlauf'] },
    { id: 'aus', wann: ['seit drei 3'], tu: ['aus heil'] }, ...RUNTER('willi', 'Hannes! Hannes, sag was!'),
  ],
};

/* 5. Allein. Prüfungsregel von 1911: drei geschlossene Rundflüge, Landung mit abgestelltem Motor höchstens 150 Meter vom Punkt (belegt) */
FLUEGE.allein = {
  id: 'allein', name: 'Allein', ort: 'Flugplatz Johannisthal', wann: 'Ende Februar 1913', karte: 'johannisthal', zeit: 'winter', sonne: [.6, -.62, .5], wind: { w: 2, a: 86, boe: .15 }, masch: 'schultaube', start: START, leute: [{}],
  dazu: [...PLATZLEBEN.slice(0, 3), 'pylon -470 20', 'pylon 390 -20', 'menge -186 596 -130 594 5 16'], kalk: [['kreuz', -60, 440, 14], ['ring', -60, 440, 150]], orte: { start: [430, 482], kreuz: [-60, 440], west: [-470, 20], ost: [390, -20] }, hochs: { kreuz: 1, west: 18, ost: 18 },
  figuren: { zeuge: { x: -66, y: 466, k: 180, art: 'herr' }, kaethe: { x: -58, y: 468, k: 180, art: 'beese' }, willi: { x: 436, y: 499, k: 240, art: 'willi' } },
  fuer: L => ({ masch: L.stn === 'fokker' ? 'spinne' : 'schultaube', trimm: L.hat('draehte_schief') ? .07 : L.hat('draehte_gut') ? 0 : .03, w: { schief: L.hat('draehte_schief') ? 1 : 0 } }),
  tafel: { bruch: ['Bruch', 'Der Sportzeuge klappt sein Buch zu. Du kletterst selbst heraus, das ist die gute Nachricht.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['ziel Runde eins: links herum um beide Türme, dann landen', 'sag willi Der zweite Sitz ist leer. Sie steigt also besser. Erschrick nicht.', 'tipp motor'] },
    { id: 'leicht', wann: ['hoch 6'], tu: ['sag du Leer. Es ist wirklich keiner da.', 'zeig west Wendeturm'] },
    { id: 'schief', wann: ['hoch 25', 'merk schief'], tu: ['sag du Sie zieht nach rechts. Die Drähte. Ich habe sie selbst gespannt.'] },
    { id: 'west', wann: ['nah west 230', 'luft'], tu: ['merk w1', 'zeig ost Wendeturm', 'sag du Kaltes Wasser in den Augen. Weiter.'] },
    { id: 'ost', wann: ['merk w1', 'nah ost 230', 'luft'], tu: ['merk o1', 'zeig kreuz Kreidekreuz', 'ziel Motor aus, landen: höchstens 150 Meter vom Kreuz', 'tipp landen'] },
    { id: 'eins', wann: ['steht', 'merk o1', 'nicht zwei', 'nah kreuz 150'], tu: ['merk zwei', 'zeig weg', 'zahl gut 1', 'sag zeuge Zulässig. Zwei noch.'] }, { id: 'einsweit', wann: ['steht', 'merk o1', 'nicht zwei', 'fern kreuz 150'], tu: ['merk zwei', 'zeig weg', 'sag zeuge Das zählt nicht, junger Mann. Aber fliegen Sie ruhig weiter.'] },
    { id: 'halb', wann: ['steht', 'nicht o1', 'zeit 14', 'fern start 220', 'nicht zwei'], oft: 40, tu: ['sag zeuge Um beide Türme, wenn ich bitten darf.', 'sprung 430 482 0 266 Zurück an den Start.', 'vergiss w1', 'zeig west Wendeturm'] },
    { id: 'schnitt', wann: ['seit eins 3'], tu: ['merk weiter_'] }, { id: 'schnittb', wann: ['seit einsweit 3'], tu: ['merk weiter_'] },
    { id: 'schnitt2', wann: ['merk weiter_'], tu: ['sprung 430 482 0 266 Die zweite Runde. Dann die dritte. Beim dritten Mal frischt der Wind auf, und niemand sagt etwas.', 'wind 4.4 100 .45', 'umlauf', 'vergiss w1', 'vergiss o1', 'punkt'] },
    { id: 'los3', wann: ['seit schnitt2 .5'], tu: ['ziel Die dritte Runde, bei Wind', 'zeig west Wendeturm', 'sag willi Er kommt von vorn. Zum Landen ist das gut. In den Kurven nicht.'] },
    { id: 'west3', wann: ['merk weiter_', 'nah west 230', 'luft', 'seit los3 6'], tu: ['merk w3', 'zeig ost Wendeturm'] }, { id: 'ost3', wann: ['merk w3', 'nah ost 230', 'luft'], tu: ['merk o3', 'zeig kreuz Kreidekreuz', 'ziel Motor aus, landen: höchstens 150 Meter vom Kreuz', 'sag du Gegenwind. Also später ausmachen als vorhin.'] },
    { id: 'halb3', wann: ['steht', 'merk weiter_', 'nicht o3', 'seit los3 12', 'fern start 220'], oft: 40, tu: ['sag zeuge Um beide Türme.', 'sprung 430 482 0 266 Zurück an den Start.', 'vergiss w3', 'zeig west Wendeturm'] },
    { id: 'gut', wann: ['steht', 'merk o3', 'nah kreuz 150', 'nicht aus_'], tu: ['merk aus_', 'zeig weg', 'ziel ', 'sag zeuge Zulässig. Name? … Wieland. Geboren? … Aha.'] }, { id: 'gut2', wann: ['seit gut 4.4'], tu: ['aus schein'] },
    { id: 'weit', wann: ['steht', 'merk o3', 'fern kreuz 150', 'nicht aus_'], tu: ['merk aus_', 'zeig weg', 'ziel ', 'sag willi Hundertfünfzig Meter! Bis zu dir muss man ja mit der Droschke!'] }, { id: 'weit2', wann: ['seit weit 4'], tu: ['aus daneben'] }, ...RUNTER('willi', 'Hannes! Bleib sitzen, wir kommen!'),
  ],
};

/* 4. Motorprobe mit dem Vater: Über den Feldern bei Altglienicke bleibt der Motor stehen. Wo, ist jedes Mal anders. Erfunden, wie der Bauer */
FLUEGE.motorprobe = {
  id: 'motorprobe', name: 'Motorprobe', ort: 'Flugplatz Johannisthal', wann: 'August 1913, Erntezeit', karte: 'johannisthal', zeit: 'ernte', sonne: [-.4, -.6, .8], wind: { w: 3, a: 60, boe: .25 }, masch: 'taube', start: { x: -420, y: -300, k: 104 }, leute: [{}, { hut: '#2e2b29' }],
  dazu: [...PLATZLEBEN], orte: { start: [-420, -300], glienicke: [800, -2260], platz: [0, 0] }, hochs: { glienicke: 34, bauer: 2 }, figuren: { bauer: { x: 0, y: 0, k: 0, art: 'bauer', spaeter: 1, tempo: 3.4 }, willi: { x: -428, y: -285, k: 100, art: 'willi' } },
  fuer: L => ({ w: { ohr: L.hat('motor_gehoert') || L.w.motor >= 4 ? 1 : 0 } }), init(S, R) { S.zahl.ab = 1500 + R() * 900; },
  takt(S) { const d = weg_(S.p.x, S.p.y, -420, -300); if (d > S.zahl.ab - 330) S.w.bald = 1; if (d > S.zahl.ab) S.w.jetzt = 1; const a = S.p.auf; if (a && S.w.tot && S.p.boden) S.zahl.mark = Math.max(3, Math.round(weg_(S.p.x, S.p.y, a.x, a.y) * .16)); },
  tafel: { bruch: ['Bruch', 'Dein Vater sitzt neben dem Wrack im Feld und hält die Uhr ans Ohr. Sie geht noch.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['ziel Den neuen Motor probieren: aufsteigen, über hundert Meter', 'sag august Ich höre zu, du fliegst. Umgekehrt wäre es schlimmer.', 'tipp motor'] },
    { id: 'oben', wann: ['hoch 45'], tu: ['ziel Nach Süden, zum Kirchturm von Altglienicke', 'zeig glienicke Altglienicke', 'sag august Rund läuft er. Höher, Hannes. Höhe ist wie Geld auf der Kasse.'] },
    { id: 'schau', wann: ['seit oben 14'], tu: ['sag du Drüben mähen sie schon den Roggen.'] }, { id: 'schau2', wann: ['seit schau 4.4'], tu: ['sag august Stoppeln sind gut. Merk dir immer eine Wiese. Immer.'] },
    { id: 'warnt', wann: ['merk bald', 'merk ohr', 'luft', 'hoch 30'], tu: ['sag august Hörst du das? Der dritte lügt. Such dir ein Feld, jetzt gleich.', 'motor spuckt 1.4'] }, { id: 'warnt2', wann: ['merk bald', 'nicht ohr', 'luft', 'hoch 30'], tu: ['motor spuckt .7'] },
    { id: 'tot', wann: ['merk jetzt', 'luft', 'hoch 30'], tu: ['merk tot', 'motor stirbt', 'zeig weg', 'ziel Kein Motor. Such dir ein Feld und lande', 'sag august … Jetzt ist er still.', 'tipp Gelbe Stoppeln und Wiesen tragen. Hohes Korn wirft dich um. Am besten gegen den Wind.', 'punkt'] },
    { id: 'rat', wann: ['seit tot 7', 'luft'], tu: ['sag august Nicht ziehen! Lass sie laufen, dann trägt sie.'] },
    { id: 'platz', wann: ['steht', 'merk tot', 'nah platz 760', 'nicht unten_'], tu: ['merk unten_', 'ziel ', 'sag august Bis nach Hause. Mit einem toten Motor bis nach Hause.'] }, { id: 'platz2', wann: ['seit platz 4.5'], tu: ['merk notlandung_heil', 'aus platz'] },
    { id: 'steht', wann: ['steht', 'merk tot', 'fern platz 760', 'nicht unten_'], tu: ['merk unten_', 'ziel ', 'sag august Alles dran? … Bei mir auch.', 'figurbei bauer du 34 26', 'geh bauer du 3.6'] },
    { id: 'korn', wann: ['figur bauer du 5', 'merk unten_', 'grund roggen hafer kartoffel saat', 'nicht sagt_'], tu: ['merk sagt_', 'merk korn_', 'sag bauer Mein Korn! Seht euch das an, eine Schneise wie von einem Dampfpflug!'] },
    { id: 'gras', wann: ['figur bauer du 5', 'merk unten_', 'nicht sagt_'], tu: ['merk sagt_', 'sag bauer Ist einer tot? Nein? Dann nehmt das Ding von meinem Feld.'] },
    { id: 'korn2', wann: ['seit korn 5'], tu: ['sag august Was macht das?'] }, { id: 'korn3', wann: ['seit korn2 2.6'], tu: ['merk notlandung_heil', 'aus korn'] }, { id: 'gras2', wann: ['seit gras 5'], tu: ['merk notlandung_heil', 'aus feld'] },
    { id: 'frueh', wann: ['steht', 'zeit 20', 'fern start 200', 'nicht tot'], oft: 30, tu: ['sag august Das war kein Probieren, das war Spazierenfahren. Noch einmal.', 'sprung -420 -300 0 104 Zurück an den Start.', 'zeig weg'] }, ...RUNTER('august', 'Hannes? … Hannes!'),
  ],
};

/* 7. Vorführung vor Offizieren, Frühsommer 1914. Fokker führte seinen M.5 wirklich in Johannisthal vor; die Sandsäcke, der Kreis und Hannes sind erfunden */
FLUEGE.saecke = {
  id: 'saecke', name: 'Drei Sandsäcke', ort: 'Flugplatz Johannisthal', wann: 'Frühsommer 1914', karte: 'johannisthal', zeit: 'sommer', sonne: [-.35, -.6, .85], wind: { w: 1.6, a: 86, boe: .15 }, masch: 'taube', start: START, leute: [{}], saecke: 3, kreis: [-40, 60, 26],
  dazu: [...PLATZLEBEN.slice(0, 1), 'menge -300 598 -90 604 10 70', 'mensch -60 300 180', 'mensch -52 303 190', 'mensch -46 299 170'], kalk: [['ring', -40, 60, 26], ['ring', -40, 60, 9], ['kreuz', -40, 60, 26]], orte: { start: [430, 482], kreis: [-40, 60], platz: [0, 150], herren: [-56, 300] }, hochs: { kreis: 1, major: 2 },
  andere: { fokker: { m: 'm5', x: -200, y: 220, k: 90, h: 90, auto: 'kunst -200 220 80' } }, figuren: { major: { x: -56, y: 304, k: 180, art: 'offizier' }, haupt: { x: -66, y: 303, k: 170, art: 'offizier' }, willi: { x: 436, y: 499, k: 240, art: 'willi' } },
  tafel: { bruch: ['Bruch', 'Die Offiziere sehen höflich in eine andere Richtung.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Fokker turnt noch. Dann bist du dran.', 'zeig fokker Fokker', 'sag willi Sieh dir das an. Er legt sie auf den Rücken, und die Herren vergessen das Rauchen.', 'schau fokker'] },
    { id: 'dran', wann: ['zeit 9'], tu: ['anderauto fokker weg 500 -100 60 900 -900 60 2600 -2600 60', 'zeig weg', 'ziel Aufsteigen und die Säcke in den Kreidekreis setzen', 'sag willi Und jetzt du. Drei Säcke Sand, zwanzig Pfund das Stück. Nur Sand, haben sie gesagt.', 'tipp motor'] },
    { id: 'hin', wann: ['hoch 20'], tu: ['zeig kreis Kreis', 'tipp Aus fünfzig Metern fällt ein Sack gut drei Sekunden und fliegt dabei weiter mit. Früher loslassen, als man denkt.', 'umlauf'] },
    { id: 'eins', wann: ['zahl wuerfe 1'], tu: ['sag haupt Und wenn das kein Sand wäre?'] }, { id: 'zwei', wann: ['zahl wuerfe 2'], tu: ['sag major Notieren Sie: Höhe, Abstand, Anzahl.'] },
    { id: 'alle', wann: ['zahl wuerfe 3'], tu: ['zeig platz Platz', 'ziel Landen', 'merk fertig_'] }, { id: 'alleg', wann: ['seit alle .6', 'zahl treffer 2'], tu: ['merk sack_treffer', 'sag major Ausgezeichnet. Der Junge ist ausgezeichnet.'] }, { id: 'alled', wann: ['seit alle .6', 'weniger treffer 2'], tu: ['merk sack_daneben', 'sag major Nun ja. Das lässt sich üben.'] },
    { id: 'steht', wann: ['steht', 'merk fertig_'], tu: ['zeig weg', 'ziel '] }, { id: 'aus', wann: ['seit steht 2.4'], tu: ['aus unten'] },
    { id: 'zufrueh', wann: ['steht', 'zeit 30', 'fern start 150', 'nicht fertig_'], oft: 30, tu: ['sag willi Du hast noch Säcke! Noch einmal hinauf!'] }, ...RUNTER('willi', 'Weg da! Lasst mich durch!'),
  ],
};

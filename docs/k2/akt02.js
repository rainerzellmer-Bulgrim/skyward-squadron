(() => {
'use strict';
/* Akt II: Die Ritter, 1914–1916. Zeitraffer-Fassung. */
K2.akt({ nr: 2, titel: 'Die Ritter', zeit: '1914-11..1916-12', frage: 'Haben Sie freiwillig gedient?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1914-12-24': ['Der erste Heilige Abend im Krieg. An der Front schießt seit Mittag kaum jemand. Einer aus eurer Abteilung sitzt drüben in Gefangenschaft, und ihr habt ein Paket für ihn geschnürt. In der Scheune hat jemand eine Tanne aufgestellt.', 'Wo bist du an diesem Abend?'],
},
fakten: {
  weihnachtspaket: 'Du hast an Weihnachten 1914 ein Paket über einem feindlichen Platz abgeworfen.', gas_gesehen: 'Du hast das Gas bei Ypern von oben gesehen und gemeldet.', gas_verschwiegen: 'Du hast das Gas bei Ypern gesehen und „Dunst“ geschrieben.',
  harlow_verschont: 'Du hast 1916 einen Engländer mit Ladehemmung ziehen lassen.', harlow_tot: 'Du hast 1916 einen Engländer mit Ladehemmung abgeschossen.', nummernblech: 'Über deinem Bett hängt das Nummernblech eines englischen Flugzeugs.',
  boelcke_regeln: 'Boelcke hat dir seine Regeln beigebracht.', sieg_verschenkt: 'Du hast einem Neuling deinen Luftsieg geschenkt.', sieg_behalten: 'Du hast einen strittigen Luftsieg für dich beansprucht.',
  judenzaehlung: 'Du hast 1916 die Liste der Judenzählung ausgefüllt.', zaehlung_verweigert: 'Du hast 1916 die Liste der Judenzählung leer zurückgegeben.', englisch: 'Du hast Englisch gelernt.', brief_kurz: 'Jonas hat dir lang geschrieben, und du hast eine Karte geschickt.',
  gewinkt: 'Du hast im Februar 1915 einem englischen Flieger zurückgewinkt.', weihnacht_gemeldet: 'Du hast Weihnachten 1914 gemeldet, dass die Soldaten zwischen den Gräben zusammenstanden.', weihnacht_nebel: 'Du hast Weihnachten 1914 den Frieden zwischen den Gräben gesehen und „Nebel“ geschrieben.',
  gas_lunge: 'Du bist am 22. April 1915 bei Ypern in das Gas geraten.', stahlkeile: 'Du hast im April 1915 die Stahlkeile am Propeller von Roland Garros gesehen.', bauer_gefragt: 'Du bist im Schneetreiben neben einem Hof gelandet und hast einen alten Mann gefragt, wo der Krieg ist.', masuren_korps: 'Du hast im Februar 1915 im Wald von Augustów ein eingeschlossenes russisches Korps gefunden.', masuren_gesehen: 'Du hast zugesehen, wie das russische Korps aus dem Wald von Augustów kam.',
  werk_schuss: 'Du hast 1915 bei einer Vorführung in Douai als Zivilist ein französisches Flugzeug abgeschossen.', werk_nicht: 'Du hattest 1915 bei einer Vorführung in Douai einen Franzosen vor dem Gewehr und hast nicht geschossen.',
  erster_sieg: 'Du hast im Herbst 1915 über Lens deinen ersten Gegner abgeschossen.', gegner_hand: 'Du bist 1915 neben deinem ersten Gegner gelandet und hast ihm den Arm verbunden.', brief_drueben: 'Du hast den Brief eines toten Engländers über seinem eigenen Flugplatz abgeworfen.', brief_stab: 'Du hast den Brief eines toten Engländers beim Stab abgegeben.',
  eindecker_drueben: 'Dein Fokker mit dem geheimen Gewehr ist den Engländern in die Hände gefallen.', immelmann_blatt: 'Du hast gesehen, wie Immelmanns Propeller brach, bevor er fiel.', fe_sieg: 'Du hast an Immelmanns letztem Abend einen englischen Zweisitzer abgeschossen.', takt_gemeldet: 'Du hast gemeldet, dass Immelmann sich wohl selbst den Propeller zerschossen hat.', takt_verschwiegen: 'Du hast über Immelmanns Propeller den Mund gehalten.',
  marcoing_sieg: 'Du hast am 17. September 1916 über Marcoing unter Boelckes Augen einen Engländer abgeschossen.', zu_frueh: 'Du bist über Marcoing losgeflogen, bevor Boelcke das Zeichen gab.', becher: 'Du hast dir für einen Luftsieg einen silbernen Becher machen lassen.',
  junge_mit: 'Du hast im Februar 1915 einen verwundeten Musketier aus der Champagne herausgeflogen. Er hieß Mertens und hat sein Bein behalten.', platten_mit: 'Du hast im Februar 1915 die Bilder von den französischen Batterien aus der Champagne herausgeflogen.', platten_geholt: 'Du bist nachts zu Fuß zurückgegangen und hast die Fotoplatten geholt.',
  feuerschiff: 'Du hast 1915 mitten in der Nordsee ein holländisches Feuerschiff gefunden, nur nach Kompass und Uhr.', hindenburg: 'Eine Brieftaube namens Hindenburg hat dich 1915 aus der Nordsee gerettet.', motor_see: 'Du hast 1915 mitten in der Nordsee auf dem Schwimmer gestanden und den Motor repariert.',
  see_sieg: 'Du hast im September 1916 vor Zeebrugge ein englisches Seeflugzeug abgeschossen.', geborgen: 'Du bist neben zwei abgeschossenen Engländern gewassert und hast sie auf deinen Schwimmern in den Hafen gebracht.', see_liegen: 'Du hast zwei Engländer auf einem sinkenden Flugzeug stehen sehen und bist weitergeflogen.', ames_zettel: 'Du hast über Dünkirchen einen Zettel abgeworfen: Ames und Doyle leben.',
  bahnhof_getroffen: 'Du hast im Mai 1916 bei Verdun nachts einen Bahnhof voller Granaten getroffen.', lazarett_getroffen: 'Du hast im Mai 1916 bei Verdun nachts Bomben auf ein Lazarett geworfen.', bomben_mit: 'Du hast im Mai 1916 vier Bomben wieder mit nach Hause gebracht, weil neben dem Bahnhof ein Lazarett stand.', lazarett_karte: 'Du hast dafür gesorgt, dass ein französisches Lazarett auf eure Karte kam.', lazarett_gesagt: 'Du hast gemeldet, dass du ein Lazarett getroffen hast. Aufgeschrieben hat es niemand.', lazarett_verschwiegen: 'Du hast ein Lazarett getroffen und „Zielraum“ gemeldet.',
  schlok: 'Du hast im August 1916 mit dem Riesenflugzeug den Bahnhof Schlok getroffen.', motor_flug: 'Du bist 1916 im Flug auf den Flügel eines Riesenflugzeugs geklettert und hast den Motor repariert.', krahl_haende: 'Der Motorenwart Krahl hat sich 1916 die Hände verbrannt, weil du den heißen Motor nicht abgestellt hast.', krahl_ehrlich: 'Du hast Krahl gesagt, dass du seinen Zettel gelesen hattest.', krahl_gelogen: 'Du hast Krahl gesagt, man habe seinen Zettel nicht lesen können.',
  nl_bein: 'Du hast Egon von Rathen 1916 durch das Niemandsland getragen, und er hat sein Bein behalten.', nl_beinab: 'Du hast Egon von Rathen 1916 durch das Niemandsland getragen. Sein Bein war nicht zu retten.',
  nl_egonweg: 'Egon von Rathen ist am 16. November 1916 im Niemandsland geblieben, und du bist ohne ihn heimgekommen.', nl_gefangen: 'Du bist am 16. November 1916 zwischen den Gräben gefangen genommen worden.',
  nl_wasser: 'Du hast einem Engländer im Trichter dein Wasser gegeben. Er hieß Arthur.', nl_granaten: 'Du hast einem Engländer im Trichter die Handgranaten genommen und das Wasser behalten.',
  takt_gut: 'Du hast im Winter 1915 den Takt eines Maschinengewehrs so eingestellt, dass jede Kugel zwischen den Propellerblättern durchging.', takt_schief: 'Du hast im Winter 1915 beim Einstellen den letzten Propeller im Schuppen zerschossen.', takt_maschine: 'Du hast einen Mechaniker vor der Infanterie bewahrt, weil du gesagt hast, dass das Teil schuld war und nicht er.', takt_mann: 'Ein Mechaniker kam im Winter 1915 zur Infanterie, weil du gesagt hast, er hätte den Fehler hören müssen.',
  flucht_heim: 'Du bist im Dezember 1916 aus englischer Gefangenschaft geflohen, durch den Hafen von Goole und in den Kohlen eines holländischen Dampfers.', flucht_gefasst: 'Du bist im Dezember 1916 aus englischer Gefangenschaft geflohen und im Hafen von Goole gefasst worden.', goole_ungesehen: 'Du bist durch den ganzen Hafen von Goole gekommen, ohne dass dich jemand gesehen hat.',
  goole_gesagt: 'Du hast dem Luftschiffer Tiedens gesagt, dass seine Bomben 1915 nicht Hull getroffen haben, sondern Goole. Sechzehn Menschen sind dort gestorben.', goole_verschwiegen: 'Der Luftschiffer Tiedens glaubt, dass er 1915 Hull getroffen hat. Du weißt, dass es Goole war, und hast es ihm nicht gesagt.', goole_stellt: 'Der Luftschiffer Tiedens hat sich in Goole einem Schutzmann gestellt, damit du an Bord gehen konntest.', goole_bericht: 'Du hast nach deiner Flucht geschrieben, dass die Marine 1915 nicht Hull getroffen hat, sondern Goole. Man hat es durchgestrichen.', goole_strich: 'Du hast nach deiner Flucht im Bericht über Goole einen Strich gemacht.',
  nl_wehrlos: 'Du hast im Niemandsland auf einen Mann geschossen, der die Hände oben hatte.', nl_keinschuss: 'Du hast im Niemandsland keinen einzigen Schuss abgegeben.', nl_wunden: 'Du hast im Niemandsland selbst mehr als eine Kugel abbekommen.',
},
einsaetze: { // Flüge (src/k2/flug) und Nächte zu Fuß (src/k2/boden): meldet = was er in die Akte schreiben kann, raffer = wie er ausgeht, wenn man ihn nur erzählt bekommt (g Gewicht, aus Marke)
  douai: { modul: 'flug', n: 'Vorführung', art: 'Flug', wahl: ['Einsteigen und vorführen.', 'Die Vorführung nur erzählen lassen.'], laedt: 'Die Herren treten hinter die Kalklinie …', probe: { stn: 'lehrw', kennt: 'otto' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Juni 1915, wenn er für das Werk von Flugplatz zu Flugplatz reist. Er ist da noch Zivilist.', meldet: 'werk_schuss werk_nicht', raffer: [
    { g: 2, aus: 'schuss', w: 'werk_schuss', zahl: { siege: 1 }, t: 'Zwei Anflüge auf die alten Tragflächen, und die Offiziere liegen im Gras, weil die Querschläger pfeifen. Dann steigt eine weiße Leuchtkugel, und alle zeigen nach Westen. Ein Franzose, allein, mit einem Zeichenbrett. Du sitzt hinter ihm. Es ist wirklich ganz leicht.' },
    { g: 3, aus: 'nicht', w: 'werk_nicht', zahl: {}, t: 'Zwei Anflüge auf die alten Tragflächen, und die Offiziere liegen im Gras, weil die Querschläger pfeifen. Dann steigt eine weiße Leuchtkugel, und alle zeigen nach Westen. Ein Franzose, allein. Du sitzt hinter ihm und siehst sein kariertes Halstuch. Du drehst ab.' },
    { g: 1, aus: 'fort', w: '', zahl: { treffer: 4 }, t: 'Zwei Anflüge auf die alten Tragflächen, und die Offiziere liegen im Gras, weil die Querschläger pfeifen. Dann kommt ein Franzose. Du schießt, er schlägt einen Haken, und dann ist er über seinen Gräben.' },
    { g: 1, aus: 'bruch', w: '', zahl: {}, t: 'Beim zweiten Anflug siehst du zu lange auf das Ziel und zu spät auf die Wiese.' } ] },
  eindecker: { modul: 'flug', n: 'Der Eindecker', art: 'Flug', wahl: ['Einsteigen. Heute bist du dran.', 'Den Morgen nur erzählen lassen.'], laedt: 'Zwei Mann halten das Leitwerk …', probe: { stn: 'eind', kennt: 'otto' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Herbst 1915, wenn er zu Fokkers Eindeckern gegangen ist. Es ist sein erster Luftkampf.', meldet: 'erster_sieg', raffer: [
    { g: 2, aus: 'neben', w: 'erster_sieg', zahl: { siege: 1 }, t: 'Die schwarzen Wolken der eigenen Flak zeigen dir, wo er ist. Er fliegt geradeaus wie eine Straßenbahn. Nach zwanzig Schuss steht sein Propeller, und er gleitet auf eine Wiese. Du landest daneben.' },
    { g: 2, aus: 'grab', w: 'erster_sieg', zahl: { siege: 1 }, t: 'Die schwarzen Wolken der eigenen Flak zeigen dir, wo er ist. Er fliegt geradeaus wie eine Straßenbahn. Dann fällt er, viel langsamer, als du gedacht hast. Du landest daneben.' },
    { g: 3, aus: 'heim', w: 'erster_sieg', zahl: { siege: 1 }, t: 'Die schwarzen Wolken der eigenen Flak zeigen dir, wo er ist. Er fliegt geradeaus wie eine Straßenbahn. Dann fällt er. Du fliegst heim, ohne dich umzusehen, und siehst dich dreimal um.' },
    { g: 2, aus: 'entkommen', w: '', zahl: {}, t: 'Die schwarzen Wolken der eigenen Flak zeigen dir, wo er ist. Du schießt zu früh. Er kurvt nach Westen, und an den Gräben musst du umkehren.' },
    { g: 1, aus: 'not', w: '', zahl: { wunde: 1 }, t: 'Du bist fast hinter ihm, da dreht sich der Beobachter um und schießt über den Kopf seines Piloten hinweg. Dein Motor stirbt zuerst. Du findest eine Wiese.' },
    { g: .5, aus: 'gefangen', w: '', zahl: {}, t: 'Du jagst ihn nach Westen, bis er fällt. Erst dann siehst du, dass die Gräben hinter dir liegen und dass der Motor kein Benzin mehr hat.' },
    { g: .5, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Du siehst nur noch ihn. Den Kirchturm siehst du nicht.' } ] },
  winken: { modul: 'flug', n: 'Winken', art: 'Flug', wahl: ['Einsteigen. Du fliegst, er zählt.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Jemand kratzt Eis von den Flächen …', probe: { stn: 'ffwest', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Februar 1915, wenn er als Aufklärer nach Flandern gegangen ist.', meldet: 'gewinkt', raffer: [
    { g: 3, aus: 'heim', w: 'gewinkt', zahl: { gezaehlt: 1 }, t: 'Vier Geschütze, vierunddreißig Wagen, eine Straße voller Londoner Omnibusse. Dann fliegt ein Engländer neben euch und winkt, und du winkst zurück. Der zweite Engländer hebt auch den Arm. Das ist aber kein Arm. Ihr kommt mit elf Löchern heim.' },
    { g: 1, aus: 'heim', w: '', zahl: { gezaehlt: 1, karabiner: 1 }, t: 'Vier Geschütze, vierunddreißig Wagen, eine Straße voller Londoner Omnibusse. Dann fliegt ein Engländer neben euch und winkt. Ihr schießt mit dem Karabiner auf ihn und trefft den Himmel. Der zweite Engländer winkt nicht mehr. Er hat ein Maschinengewehr.' },
    { g: 1, aus: 'heim', w: '', zahl: { gezaehlt: 1, stur: 1 }, t: 'Vier Geschütze, vierunddreißig Wagen, eine Straße voller Londoner Omnibusse. Dann fliegt ein Engländer neben euch und winkt. Du siehst geradeaus, bis er die Schultern hebt und abdreht. Der zweite Engländer hat ein Maschinengewehr.' },
    { g: .5, aus: 'not', w: 'gewinkt', zahl: { gezaehlt: 1 }, t: 'Ein Engländer fliegt neben euch und winkt, und du winkst zurück. Der zweite hebt auch den Arm. Das ist aber kein Arm. Danach läuft euch das Kühlwasser in den Kragen, und du suchst eine Wiese.' },
    { g: .2, aus: 'gefangen', w: 'gewinkt', zahl: {}, t: 'Ein Engländer fliegt neben euch und winkt, und du winkst zurück. Der zweite hebt auch den Arm. Als der Motor steht, bist du noch über Ypern.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Beim Zählen seht ihr beide nach unten. Einer von euch hätte nach vorn sehen sollen.' } ] },
  paket: { modul: 'flug', n: 'Das Paket', art: 'Flug', wahl: ['Einsteigen und das Paket hinüberfliegen.', 'Den Flug nur erzählen lassen.'], laedt: 'Der Stollen kommt zuletzt ins Paket …', probe: { stn: 'ffwest', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Flug am 24. Dezember 1914, wenn er an der Westfront ist und nicht in der Scheune bleibt.', meldet: '', raffer: [
    { g: 4, aus: 'da', w: '', zahl: {}, t: 'Zwischen den Gräben stehen Leute, aufrecht, und rauchen. Über dem englischen Platz gehst du auf fünfzig Meter und lässt das Paket los. Es fällt mitten auf das Rollfeld. Sie laufen hin, und einer nimmt die Mütze ab. Dann steigt eine Maschine auf und begleitet euch bis an die Gräben. Sie schießt nicht.' },
    { g: 2, aus: 'weit', w: '', zahl: {}, t: 'Zwischen den Gräben stehen Leute, aufrecht, und rauchen. Über dem englischen Platz lässt du das Paket zu spät los, und es fällt in eine Hecke. Sechs Engländer suchen darin, so gründlich wie nach Ostereiern.' },
    { g: .4, aus: 'nicht', w: '', zahl: {}, t: 'Zwischen den Gräben stehen Leute, aufrecht, und rauchen. Du siehst so lange hinunter, dass es dunkel wird, bevor ihr den Platz findet. Das Paket fliegt wieder mit nach Hause.' },
    { g: .3, aus: 'not', w: '', zahl: {}, t: 'Auf dem Rückweg friert der Vergaser ein. Du landest auf einem Rübenacker hinter Menin, und das Letzte, was heil bleibt, ist die Rumflasche.' },
    { g: .1, aus: 'gefangen', w: '', zahl: {}, t: 'Über dem englischen Platz friert der Vergaser ein. Du landest neben dem Paket.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Du siehst zu lange zu den Leuten zwischen den Gräben hinunter und zu kurz auf den Höhenmesser.' } ] },
  garros: { modul: 'flug', n: 'Der nach vorn schießt', art: 'Flug', wahl: ['Weiterfliegen. Er kommt genau auf euch zu.', 'Den Abend nur erzählen lassen.'], laedt: 'Ein Punkt über Menin, der größer wird …', probe: { stn: 'ffwest', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 18. April 1915, wenn er in Flandern Aufklärer ist. Garros gerät an diesem Abend in jedem Fall in Gefangenschaft.', meldet: '', raffer: [
    { g: 3, aus: 'propeller', w: '', zahl: {}, t: 'Er schießt durch den eigenen Propeller, und du kurvst, bis dir schlecht ist. Dann lässt er euch los und fliegt nach Osten, und du fliegst ihm nach. Bei Kortrijk wirft er Bomben auf einen Zug, und bei Ingelmunster bleibt sein Motor stehen. Du landest eine Wiese weiter.' },
    { g: 3, aus: 'heim', w: '', zahl: {}, t: 'Er schießt durch den eigenen Propeller, und du kurvst, bis dir schlecht ist. Dann lässt er euch los und fliegt nach Osten. Du zählst neunzehn Löcher und fliegst heim.' },
    { g: 1, aus: 'not', w: '', zahl: {}, t: 'Er schießt durch den eigenen Propeller. Du verstehst es erst, als dein Motor steht. Unten sucht ihr eine Wiese, und oben fliegt er weiter nach Osten, als hätte er noch etwas vor.' },
    { g: .3, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Er schießt durch den eigenen Propeller. Du drückst, bis du die Pappeln siehst, und dann siehst du nur noch Pappeln.' },
    { g: .1, aus: 'gefangen', w: '', zahl: { wunde: 1 }, t: 'Er schießt durch den eigenen Propeller. Du kurvst nach der falschen Seite, immer weiter, und als dein Motor steht, liegen die Gräben im Osten.' } ] },
  wolke: { modul: 'flug', n: 'Die Wolke', art: 'Flug', wahl: ['Einsteigen. Um fünf sollt ihr über Langemarck sein.', 'Den Abend nur erzählen lassen.'], laedt: 'Der Wind hat gedreht, er kommt von Nordosten …', probe: { stn: 'ffwest', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 22. April 1915, wenn er in Flandern Aufklärer ist. Was er danach schreibt, liest man ihm Jahre später wieder vor.', meldet: 'gas_lunge', raffer: [
    { g: 5, aus: 'heim', w: '', zahl: {}, t: 'Um fünf steigen drei rote Leuchtkugeln. Aus den eigenen Gräben kriecht eine gelbgrüne Wolke, sechs Kilometer breit, und läuft über das Land wie Wasser. Dahinter schießt keiner mehr. Auf der Straße nach Ypern laufen Menschen ohne Gewehre, und einer läuft in die falsche Richtung.' },
    { g: 1.5, aus: 'heim', w: 'gas_lunge', zahl: { gas: 4 }, t: 'Um fünf steigen drei rote Leuchtkugeln. Aus den eigenen Gräben kriecht eine gelbgrüne Wolke, und du willst sehen, was das ist. Du siehst es. Es brennt in den Augen und dann in der Brust, und danach weißt du nicht mehr genau, wie ihr heimgekommen seid.' },
    { g: .4, aus: 'not', w: 'gas_lunge', zahl: { gas: 8 }, t: 'Aus den eigenen Gräben kriecht eine gelbgrüne Wolke, und du fliegst hinein, um zu sehen, was das ist. Der Motor hustet zuerst. Ihr kommt gerade noch bis auf eine Wiese hinter Poelkapelle.' },
    { g: .2, aus: 'bruch', w: 'gas_lunge', zahl: { gas: 8 }, t: 'Aus den eigenen Gräben kriecht eine gelbgrüne Wolke, und du fliegst hinein. Nach zehn Sekunden kannst du die Augen nicht mehr aufmachen.' },
    { g: .1, aus: 'gefangen', w: 'gas_lunge', zahl: { gas: 8 }, t: 'Aus den eigenen Gräben kriecht eine gelbgrüne Wolke, und du fliegst hinein und auf der anderen Seite wieder heraus. Es ist die falsche Seite.' } ] },
  verirrt: { modul: 'flug', n: 'Verirrt', art: 'Flug', wahl: ['Einsteigen. Der Stab sucht ein ganzes Korps.', 'Den Tag nur erzählen lassen.'], laedt: 'Der Motor will heißes Wasser, bevor er anspringt …', probe: { stn: 'ffost', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 17. Februar 1915, wenn er als Aufklärer nach Ostpreußen gegangen ist.', meldet: 'bauer_gefragt masuren_korps', raffer: [
    { g: 5, aus: 'gemeldet', w: 'bauer_gefragt, masuren_korps', zahl: {}, t: 'Schneetreiben. Erst ist der Horizont weg, dann der Boden. Ihr landet neben einem Hof und fragt einen alten Mann, wo der Krieg ist, und er zeigt in beide Richtungen. Hinter Augustów hört der Schnee auf. Auf der Waldstraße steht ein ganzes Armeekorps und weiß nicht, wohin. Ihr werft die Meldetasche beim Stab ab.' },
    { g: 1, aus: 'stumm', w: 'bauer_gefragt, masuren_korps', zahl: {}, t: 'Schneetreiben. Ihr landet neben einem Hof und fragt einen alten Mann, wo der Krieg ist, und er zeigt in beide Richtungen. Hinter Augustów steht auf der Waldstraße ein ganzes Armeekorps und weiß nicht, wohin. Über dem Stab hast du die Meldetasche in der Hand. Du fliegst zweimal darüber und wirfst sie nicht ab.' },
    { g: 1, aus: 'not', w: 'bauer_gefragt', zahl: {}, t: 'Schneetreiben. Ihr landet neben einem Hof und fragt einen alten Mann, wo der Krieg ist, und er zeigt in beide Richtungen. Als ihr ihn findet, schießt er mit tausend Gewehren nach oben. Du bringst sie noch bis hinter die eigenen Schlitten.' },
    { g: .4, aus: 'bruch', w: '', zahl: {}, t: 'Schneetreiben. Oben ist weiß, unten ist weiß, und dann ist unten sehr plötzlich da.' } ] },
  hemmung: { modul: 'flug', n: 'Hemmung', art: 'Flug', wahl: ['Den Kampf annehmen.', 'Den Kampf nur erzählen lassen.'], laedt: 'Er kommt aus der Sonne …', probe: { stn: 'eind' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag 1916, wenn er Jagdflieger ist, über Land oder über der Nordsee. Was er mit Harlow macht, entscheidet noch zweiundzwanzig Jahre später über andere Leute.', meldet: '', raffer: [
    { g: 1, aus: 'frage', w: '', zahl: {}, t: 'Ihr kreist umeinander, bis unten alles gleich aussieht. Er ist gut, besser als du. Einmal hängt er dreißig Meter hinter dir, und du wartest auf die Kugeln. Es kommen keine.' },
    { g: .08, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Ihr kreist umeinander, immer tiefer, und jeder sieht nur noch den anderen. Er zieht über den Baumreihen hoch. Du nicht.' },
    { g: .12, aus: 'gefangen', w: '', zahl: {}, t: 'Ihr kreist umeinander, und bei jedem Kreis trägt euch der Wind ein Stück nach Westen. Dann bleibt dein Motor stehen, und du siehst, worüber ihr die ganze Zeit gekreist seid.' } ] },
  immelmann: { modul: 'flug', n: 'Der Adler von Lille', art: 'Flug', wahl: ['Einsteigen. Du fliegst mit.', 'Den Abend nur erzählen lassen.'], laedt: 'Es ist gleich halb zehn, und es wird nicht dunkel …', probe: { stn: 'eind', kennt: 'otto' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 18. Juni 1916, wenn er in Douai den Eindecker fliegt. Immelmann stirbt in jedem Fall. Woran, haben schon die Zeugen verschieden erzählt.', meldet: 'immelmann_blatt fe_sieg', raffer: [
    { g: 3, aus: 'heim', w: 'immelmann_blatt', zahl: {}, t: 'Vier Eindecker gegen sieben englische Zweisitzer, im letzten Licht. Immelmann holt einen herunter. Dann bockt seine Maschine. Du bist nah genug und siehst, dass ihm der halbe Propeller fehlt, bevor das Leitwerk bricht.' },
    { g: 3, aus: 'heim', w: '', zahl: {}, t: 'Vier Eindecker gegen sieben englische Zweisitzer, im letzten Licht. Einer fällt, noch einer fällt, und der zweite ist keiner von ihnen. Erst am Boden erfahrt ihr, wer fehlt.' },
    { g: 1, aus: 'heim', w: 'immelmann_blatt, fe_sieg', zahl: { siege: 1 }, t: 'Vier Eindecker gegen sieben englische Zweisitzer. Einen davon triffst du. Als du aufsiehst, um es jemandem zu zeigen, bricht hundert Meter weiter Immelmanns Maschine auseinander.' },
    { g: 1, aus: 'not', w: '', zahl: { wunde: 1 }, t: 'Vier Eindecker gegen sieben englische Zweisitzer, im letzten Licht. Der Mann im Bug des letzten schießt gut. Du bringst die Maschine auf eine Wiese und siehst von dort aus, wie Immelmann fällt.' },
    { g: .4, aus: 'gefangen', w: '', zahl: { wunde: 1 }, t: 'Vier Eindecker gegen sieben englische Zweisitzer. Als dein Motor stehen bleibt, bist du auf der falschen Seite der Gräben, und es wird dunkel.' },
    { g: .4, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Vier Eindecker gegen sieben englische Zweisitzer, im letzten Licht. Du siehst Immelmann fallen, und du siehst ihm zu lange nach.' } ] },
  marcoing: { modul: 'flug', n: 'Boelckes Schule', art: 'Flug', wahl: ['Einsteigen. Dein Platz ist rechts neben Boelcke.', 'Den Mittag nur erzählen lassen.'], laedt: 'Sieben Motoren laufen warm …', probe: { stn: 'eind', kennt: 'boelcke' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 17. September 1916, wenn er den Eindecker geflogen hat. Ob er warten kann, sieht Boelcke sofort.', meldet: 'marcoing_sieg zu_frueh', raffer: [
    { g: 3, aus: 'heim', w: 'marcoing_sieg', zahl: { siege: 1, platz_gehalten: 1 }, t: 'Vierzehn Engländer über dem Bahnhof von Marcoing. Boelcke wartet, bis die Bomben gefallen sind und die Flak schweigt. Dann wackelt er mit den Flächen. Du gehst so nah heran, wie er es gesagt hat, und schießt erst dann.' },
    { g: 3, aus: 'heim', w: '', zahl: { platz_gehalten: 1 }, t: 'Vierzehn Engländer über dem Bahnhof von Marcoing. Boelcke wartet, bis die Bomben gefallen sind. Dann geht alles durcheinander, und als du endlich hinter einem sitzt, klemmen beide Gewehre.' },
    { g: 2, aus: 'heim', w: 'zu_frueh', zahl: { zuweit: 1 }, t: 'Vierzehn Engländer über dem Bahnhof von Marcoing, und Boelcke fliegt im Kreis. Du hältst es nicht aus und stürzt allein hinunter. Du schießt auf dreihundert Meter und triffst den Himmel.' },
    { g: 1, aus: 'not', w: '', zahl: { wunde: 1 }, t: 'Vierzehn Engländer über dem Bahnhof von Marcoing. Du siehst den vor dir und nicht den daneben. Der Motor fängt an zu klopfen, und du suchst dir ein Stoppelfeld.' },
    { g: .4, aus: 'gefangen', w: '', zahl: {}, t: 'Du jagst den letzten nach Westen, immer noch ein Stück. Boelcke hat gesagt: der Rückweg. Es fällt dir ein, als der Motor steht.' },
    { g: .3, aus: 'bruch', w: 'zu_frueh', zahl: { wunde: 1 }, t: 'Vierzehn Engländer über dem Bahnhof von Marcoing, und Boelcke fliegt im Kreis. Du hältst es nicht aus. Einer von vierzehn sieht dich kommen, das genügt.' } ] },
  bergung: { modul: 'flug', n: 'Hinter dem Wäldchen', art: 'Flug', wahl: ['Einsteigen. Du bist Monteur, aber du kannst es.', 'Den Morgen nur erzählen lassen.'], laedt: 'Im Osten wird es grau …', probe: { stn: 'montf', kennt: 'otto' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Februar 1915, wenn er als Monteur in die Champagne gegangen ist.', meldet: 'junge_mit platten_mit', raffer: [
    { g: 3, aus: 'heim', w: 'junge_mit', zahl: {}, t: 'Vor dem Start bringen Krankenträger einen Jungen aus dem Graben, Mertens, achtzehn, das Bein abgebunden. Für ihn und die Kamera zugleich ist die Maschine zu schwach. Du hebst die Kamera hinaus. Hinter euch schlagen Granaten ein, und eine halbe Stunde später geht vor dem Lazarett von Vouziers die Sonne auf.' },
    { g: 3, aus: 'heim', w: 'platten_mit', zahl: {}, t: 'Vor dem Start bringen Krankenträger einen Jungen aus dem Graben, Mertens, achtzehn, das Bein abgebunden. Für ihn und die Kamera zugleich ist die Maschine zu schwach. Er wartet auf den Wagen. Du fliegst mit achtzehn Fotoplatten.' },
    { g: 1.5, aus: 'heim', w: 'junge_mit, platten_mit', zahl: {}, t: 'Vor dem Start bringen Krankenträger einen Jungen aus dem Graben, Mertens, achtzehn, das Bein abgebunden. Du nimmst ihn mit und die Kamera auch. Die Maschine braucht den ganzen Acker und dann noch den Graben. Sie fliegt.' },
    { g: .5, aus: 'graben', w: '', zahl: {}, t: 'Du gibst Gas, und die Kreide klebt an den Rädern. Der Acker hört früher auf, als du dachtest.' },
    { g: .5, aus: 'bruch', w: 'platten_mit', zahl: {}, t: 'Ein Voisin hängt sich an dich, mit einem Maschinengewehr, so groß wie eine Nähmaschine. Du siehst nach hinten. Vorn steht eine Kiefer.' } ] },
  kompass: { modul: 'flug', n: 'Nach Kompass', art: 'Flug', wahl: ['Einsteigen und das Schiff suchen.', 'Den Tag nur erzählen lassen.'], laedt: 'Carstens prüft den Korb mit der Taube …', probe: { stn: 'seef' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Frühjahr 1915, wenn er zu den Seefliegern nach Zeebrugge gegangen ist.', meldet: 'feuerschiff hindenburg motor_see', raffer: [
    { g: 3, aus: 'heim', w: 'feuerschiff, motor_see', zahl: { genau: 2 }, t: 'Der Wind schiebt euch nach Osten, und du hältst dagegen, bis aus dem Dunst ein rotes Schiff kommt. Die Holländer halten eine Tafel hoch: „Koffie?“ Auf dem Heimweg stirbt der Motor. Du kletterst hinaus auf den Schwimmer und wechselst die Kerzen, und Carstens hält dich am Gürtel.' },
    { g: 1.5, aus: 'taube', w: 'feuerschiff, hindenburg', zahl: { genau: 2 }, t: 'Aus dem Dunst kommt das rote Schiff, genau dort, wo es sein soll. Auf dem Heimweg stirbt der Motor. Ihr sitzt auf dem Wasser, und Carstens lässt Hindenburg fliegen. Er fliegt in die falsche Richtung.' },
    { g: 1.5, aus: 'taube', w: 'hindenburg', zahl: { genau: 1 }, t: 'Ihr sucht das Feuerschiff, bis es das Benzin nicht mehr erlaubt. Dann stirbt der Motor. Ihr sitzt auf dem Wasser, und Carstens lässt Hindenburg fliegen. Er fliegt in die falsche Richtung.' },
    { g: 1.5, aus: 'schiff', w: 'feuerschiff', zahl: { genau: 1 }, t: 'Aus dem Dunst kommt das rote Schiff, ein Stück weiter rechts als gedacht. Auf dem Heimweg stirbt der Motor. Ihr sitzt auf dem Wasser, und im Westen raucht etwas. Du schießt Rot, zweimal.' },
    { g: .4, aus: 'kiel', w: 'feuerschiff, hindenburg', zahl: {}, t: 'Auf dem Heimweg stirbt der Motor. Du setzt sie aufs Wasser, quer zur Welle, und dann hängt ihr kopfüber in den Gurten, und alles ist grün.' },
    { g: .3, aus: 'bruch', w: 'feuerschiff', zahl: {}, t: 'Ihr findet das Schiff und ihr findet auch zurück. Nur die letzten zwanzig Meter vor der Mole findet ihr schlecht.' } ] },
  seekampf: { modul: 'flug', n: 'Der dritte Zylinder', art: 'Flug', wahl: ['Zur Maschine laufen und starten.', 'Den Morgen nur erzählen lassen.'], laedt: 'Zwei Mann schieben dich von der Rampe …', probe: { stn: 'seej' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im September 1916, wenn er in Zeebrugge ein Jagdflugzeug auf Schwimmern fliegt.', meldet: 'see_sieg geborgen see_liegen', raffer: [
    { g: 3, aus: 'geborgen', w: 'see_sieg, geborgen', zahl: { siege: 1 }, t: 'Du kommst von unten, wo der Beobachter nicht hinschießen kann. Der Propeller bleibt stehen, und die Short gleitet aufs Wasser und fängt an zu sinken. Zwei Männer stehen auf dem Rumpf. Du landest daneben. Jeder bekommt einen Schwimmer, und ihr rollt zur Mole.' },
    { g: 2, aus: 'heim', w: 'see_sieg, see_liegen', zahl: { siege: 1 }, t: 'Du kommst von unten, wo der Beobachter nicht hinschießen kann. Der Propeller bleibt stehen, und die Short gleitet aufs Wasser und fängt an zu sinken. Zwei Männer stehen auf dem Rumpf. Einer winkt. Du fliegst einen Kreis und dann nach Hause.' },
    { g: 2, aus: 'heim', w: '', zahl: { mole: 1 }, t: 'Der Beobachter schießt gut, und du kommst nicht nah genug heran. Drei Bomben fallen auf die Mole. Dann sind sie im Dunst.' },
    { g: 1, aus: 'heim', w: '', zahl: {}, t: 'Sie sehen dich kommen und werfen ihre Bomben ins Wasser. Dann sind sie im Dunst.' },
    { g: 1, aus: 'not', w: '', zahl: { wunde: 1 }, t: 'Der Beobachter schießt gut. Dein Motor steht zuerst, und dann sitzt du auf dem Wasser.' },
    { g: .3, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Du siehst nur noch die Short. Die Welle siehst du nicht.' } ] },
  nachtflug: { modul: 'flug', n: 'Dem Fluss nach', art: 'Flug', wahl: ['Einsteigen. Vier Bomben, kein Licht.', 'Die Nacht nur erzählen lassen.'], laedt: 'Die Lampen brennen nur, bis ihr in der Luft seid …', probe: { stn: 'kag', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Mai 1916, wenn er bei einer Kampfstaffel vor Verdun fliegt.', meldet: 'bahnhof_getroffen lazarett_getroffen bomben_mit', raffer: [
    { g: 3, aus: 'heim', w: 'bahnhof_getroffen', zahl: {}, t: 'Ihr fliegt die Maas hinauf, und unten blinkt die Front. Vor den Scheinwerfern stellst du den Motor ab und gleitest. Neben dem Bahnhof stehen Zelte, und im Gras liegt ein weißes Kreuz. Du wirfst sehr genau. Hinter euch fliegt ein Munitionszug in die Luft, einen Wagen nach dem anderen.' },
    { g: 2, aus: 'heim', w: 'bomben_mit', zahl: {}, t: 'Ihr fliegt die Maas hinauf, und unten blinkt die Front. Vor den Scheinwerfern stellst du den Motor ab und gleitest. Neben dem Bahnhof stehen Zelte, und im Gras liegt ein weißes Kreuz. Du nimmst die Hand vom Bombenhebel und fliegst nach Hause.' },
    { g: 1.5, aus: 'heim', w: 'lazarett_getroffen', zahl: {}, t: 'Ihr fliegt die Maas hinauf, und unten blinkt die Front. Dann hat euch der Scheinwerfer. Du siehst nichts mehr und wirfst trotzdem. Als es dunkel wird, siehst du die Zelte und das weiße Kreuz davor.' },
    { g: 1, aus: 'heim', w: '', zahl: {}, t: 'Ihr fliegt die Maas hinauf, und unten blinkt die Front. Vor den Scheinwerfern stellst du den Motor ab und gleitest. Neben dem Bahnhof stehen Zelte mit einem weißen Kreuz davor. Du wirfst früh, weil du an die Zelte denkst, und triffst einen Acker.' },
    { g: .4, aus: 'bruch', w: 'bahnhof_getroffen', zahl: { wunde: 1 }, t: 'Der Bahnhof brennt hinter euch bis nach Hause. Vor euch ist es dunkel. Du nimmst eine Wiese für den Platz.' },
    { g: .3, aus: 'drueben', w: '', zahl: { wunde: 1 }, t: 'Der Scheinwerfer hält euch fest, und du drückst, um herauszukommen. Du drückst zu lange.' } ] },
  riese: { modul: 'flug', n: 'Der Riese', art: 'Flug', wahl: ['Einsteigen. Du sitzt am Steuer.', 'Die Nacht nur erzählen lassen.'], laedt: 'Drei Motoren laufen warm, einer nach dem anderen …', probe: { stn: 'ries' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im August 1916, wenn er zu den Riesenflugzeugen gegangen ist.', meldet: 'schlok motor_flug krahl_haende', raffer: [
    { g: 2, aus: 'heim', w: 'schlok, motor_flug', zahl: {}, t: 'Kurz vor der Front läutet Krahl zweimal. Der linke Motor läuft heiß. Du gibst dem zweiten Piloten das Steuer und kletterst hinaus auf den Flügel, dreihundert Meter über Kurland. Es ist die Ölleitung. Krahl klopft, du gießt nach. Eine halbe Stunde später fallen acht Bomben auf Schlok.' },
    { g: 2, aus: 'heim', w: 'schlok', zahl: {}, t: 'Kurz vor der Front läutet Krahl zweimal. Der linke Motor läuft heiß. Du stellst ihn ab und fliegst mit zweien weiter, bis er wieder anspringt. Er klingt beleidigt. Acht Bomben fallen auf Schlok.' },
    { g: 1.5, aus: 'heim', w: 'schlok, krahl_haende', zahl: {}, t: 'Kurz vor der Front läutet Krahl zweimal. Der linke Motor läuft heiß. Ihr fliegt weiter, denn es sind nur noch zwölf Minuten. Nach den Bomben brennt das Lager. Krahl löscht es, bevor jemand fragt, womit.' },
    { g: 2, aus: 'umkehr', w: '', zahl: {}, t: 'Kurz vor der Front läutet Krahl zweimal. Der linke Motor läuft heiß. Der Kommandant sieht dich an, und du drehst um.' },
    { g: .5, aus: 'not', w: 'schlok', zahl: {}, t: 'Der Bahnhof brennt, und auf dem Heimweg bleibt erst der linke Motor stehen und dann der rechte. Mit einem kann man nur noch aussuchen, wo.' },
    { g: .3, aus: 'bruch', w: 'schlok', zahl: { wunde: 1 }, t: 'Ihr kommt bis über den eigenen Platz. Der Riese fängt langsamer ab, als du denkst.' },
    { g: .3, aus: 'drueben', w: '', zahl: {}, t: 'Der linke Motor brennt, der rechte hat Splitter. Ihr kommt nicht mehr bis an die eigenen Gräben. Unten ist Sumpf, und der ist weich.' } ] },
  takt: { modul: 'flug', n: 'Der Takt', art: 'Handwerk', wahl: ['An die Werkbank. Du stellst den Takt selbst ein.', 'Die Nacht im Schuppen nur erzählen lassen.'], laedt: 'Jemand malt Propellerblätter auf eine Holzscheibe …', probe: { stn: 'eind', kennt: 'otto' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Winter 1915, wenn er in Douai den Eindecker fliegt.', meldet: 'takt_gut takt_schief', raffer: [
    { g: 3, aus: 'gut', w: 'takt_gut', zahl: {}, t: 'Ihr schießt auf eine Holzscheibe, erst langsam, dann mit Vollgas. Die Löcher liegen durcheinander, und du suchst, bis du das kaputte Teil hast. Danach sitzt jedes Loch genau zwischen den Blättern.' },
    { g: 3, aus: 'knapp', w: '', zahl: {}, t: 'Ihr schießt auf eine Holzscheibe, erst langsam, dann mit Vollgas. Um drei Uhr früh sitzt jedes Loch zwischen den Blättern. Manche sitzen sehr knapp. Ihr seid müde und lasst es gut sein.' },
    { g: 1.5, aus: 'schief', w: 'takt_schief', zahl: {}, t: 'Ihr schießt auf eine Holzscheibe, und langsam stimmt alles. Mit Vollgas probiert ihr es gleich am richtigen Propeller. Es klingt, als klopfe jemand an.' } ] },
  goole: { modul: 'boden', n: 'Sechzehn Namen', art: 'zu Fuß', wahl: ['Losgehen. Du führst Hannes selbst, ohne Waffe.', 'Die Nacht nur erzählen lassen.'], laedt: 'Irgendwo läuft eine Kohlenwinde …', probe: { stn: 'gefa' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Dezember 1916, wenn er in englischer Gefangenschaft ist. Was du Tiedens dabei gesagt hast, begegnet dir Jahre später noch einmal.', meldet: 'goole_gesagt goole_verschwiegen goole_stellt goole_ungesehen', raffer: [
    { g: 3, aus: 'heim', w: 'goole_gesagt, goole_stellt', zahl: { goole_hand: 1 }, t: 'In einer Straße fehlt eine ganze Häuserreihe. Eine Frau mit einer Kerze erzählt dir, wer dort gewohnt hat und dass es ein Zeppelin war, der nach Hull wollte. Du übersetzt es Tiedens, Wort für Wort. Er sagt lange nichts. Am Kai rückt er seine Jacke zurecht, geht zu dem Schutzmann vor dem Schiff und stellt sich vor.' },
    { g: 1.5, aus: 'heim', w: 'goole_gesagt, goole_stellt, goole_ungesehen', zahl: {}, t: 'Ihr geht von Schatten zu Schatten, und niemand dreht sich um. Vor dem Schiff hängt eine Tafel mit sechzehn Namen. Tiedens will wissen, was darauf steht, und du sagst es ihm. „Einer muss doch einmal hingehen und klingeln“, sagt er. Dann geht er zu dem Schutzmann unter der Laterne.' },
    { g: 3, aus: 'heim', w: 'goole_verschwiegen', zahl: { goole_rutsche: 1 }, t: 'In einer Straße fehlt eine ganze Häuserreihe. Eine Frau mit einer Kerze erzählt dir, wer dort gewohnt hat und dass es ein Zeppelin war, der nach Hull wollte. Tiedens fragt, was sie gesagt hat. Dass es kalt ist, sagst du. Dann lauft ihr über die Schleuse und durch das Holzlager, und am Schiff rutscht ihr mit der Kohle in den Bunker.' },
    { g: 1.5, aus: 'heim', w: 'goole_verschwiegen, goole_ungesehen', zahl: {}, t: 'Ihr geht von Schatten zu Schatten, und niemand dreht sich um. Vor dem Schiff hängt eine Tafel mit sechzehn Namen. Tiedens will wissen, was darauf steht. Dass man nicht in den Hafen spucken soll, sagst du. Er findet das vernünftig.' },
    { g: 2.5, aus: 'gefasst', w: 'goole_verschwiegen', zahl: { gesehen: 3 }, t: 'Eine Frau mit einer Kerze erzählt dir, warum hier eine ganze Häuserreihe fehlt. Du sagst Tiedens nicht, was sie gesagt hat. Auf der Brücke stoßt ihr mit einem Mann zusammen, der eine Laterne trägt und eine Pfeife.' },
    { g: 2, aus: 'gefasst', w: 'goole_gesagt', zahl: { gesehen: 2 }, t: 'Eine Frau mit einer Kerze erzählt dir, warum hier eine ganze Häuserreihe fehlt. Du übersetzt es Tiedens. Danach geht er nicht mehr im Schatten, sondern mitten auf der Straße. Weit kommt ihr so nicht.' },
    { g: 1.5, aus: 'gefasst', w: '', zahl: { gesehen: 1 }, t: 'Ihr kommt bis zu den Güterwagen. Du trittst auf ein Stück Kohle, und jemand sagt: „Who’s there?“ Tiedens antwortet, bevor du ihn festhalten kannst. Auf Deutsch.' } ] },
  niemandsland: { modul: 'boden', n: 'Niemandsland', art: 'zu Fuß', wahl: ['Losgehen. Du führst Hannes selbst, zu Fuß.', 'Die Nacht nur erzählen lassen.'], laedt: 'Es wird Nacht …', probe: { kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht, wenn er im November 1916 an der Westfront fliegt und Egon kennt. Was in ihr geschieht, steht danach in seiner Akte, bis 1955.',
    meldet: 'nl_bein nl_beinab nl_egonweg nl_wasser nl_granaten nl_wehrlos nl_keinschuss nl_wunden', raffer: [
    { g: 4, aus: 'heim', w: 'nl_bein, nl_wasser', zahl: { zeit: 55, schuesse: 3 }, t: 'In einem Trichter liegt ein Engländer mit einem Bauchschuss. Er heißt Arthur. Du gibst ihm dein letztes Wasser, und er zeigt dir, wo das Maschinengewehr steht. Dann ziehst du Egon weiter, von Loch zu Loch.' },
    { g: 3, aus: 'heim', w: 'nl_bein, nl_keinschuss', zahl: { zeit: 70 }, t: 'Du ziehst Egon von Trichter zu Trichter. Steigt eine Leuchtkugel, seid ihr zwei Tote unter vielen. Einmal geht eine Streife so nah vorbei, dass du ihren Tabak riechst.' },
    { g: 3, aus: 'heim', w: 'nl_beinab, nl_granaten', zahl: { zeit: 85, schuesse: 11, tote: 2, wunden: 1 }, t: 'In einem Trichter bittet ein Engländer um Wasser. Du nimmst seine Handgranaten, und am Maschinengewehr brauchst du sie. Danach suchen sie euch überall. Ihr liegt zu lange still, und Egon friert nicht mehr. Das ist das schlechte Zeichen.' },
    { g: 1, aus: 'heim', w: 'nl_beinab, nl_wehrlos', zahl: { zeit: 60, schuesse: 9, tote: 3 }, t: 'Ein englischer Suchtrupp findet das Wrack und dann euch. Es geht schnell. Der Letzte wirft das Gewehr weg und hebt die Hände. Du hast schon abgedrückt.' },
    { g: 3, aus: 'allein', w: 'nl_egonweg', zahl: { zeit: 40, schuesse: 5 }, t: 'Vor dem zweiten Draht kommt eine Streife. Egon sagt: Laufen Sie. Diesmal hörst du auf ihn.' },
    { g: 3, aus: 'gefangen', w: 'nl_wunden', zahl: {}, t: 'Kurz vor dem eigenen Draht steigt eine Leuchtkugel, und du liegst nicht schnell genug.' },
  ] },
},
stationen: {
ffwest: { n: 'Aufklärer im Westen', zeit: '1914-11..1915-06', ort: 'Flandern', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Westfront.', ruf: 'Aufklärung über Flandern: Du fliegst, vor dir sitzt ein Beobachter und zählt, was unten marschiert.', weiter: 'eind kag gefa', t: `
@ luft | doppel 38 56 s140 g-24 | brite 80 26 s80 g200
> Du fliegst. Vor dir sitzt der Beobachter und zählt, was unten marschiert. Gewehre sind nicht eingebaut. Begegnet ihr einem Engländer, winkt ihr, und er winkt zurück.
offizier (ernst): Zählen Sie Pferde, Wieland. Geschütze kann man anmalen. Pferde muss man füttern.
{wenn erschossen}> Auf dem Papier bist du schon einmal gefallen, in Döberitz, um 9 Uhr 40. Du trägst das Blatt noch bei dir. Es hat niemandem wehgetan.`, weg: `
@ zelt | offizier l zeigt | du mr leder barhaupt | flieger r weit
> Seit dem Frühjahr winkt keiner mehr in der Luft. Die Franzosen schießen jetzt nach vorn, und eure Zweisitzer sind langsam. Vier Besatzungen fehlen, das Feldbett neben deinem ist frei.
offizier: So geht es nicht weiter. Fokker hat ein Gewehr gebaut, das durch den Propeller schießt, ohne ihn zu treffen. Dafür suchen sie Flieger. Und die neuen Kampfstaffeln suchen welche, die Bomben tragen.
> Er schiebt dir zwei Listen hin. Auf einer davon soll dein Name stehen.
?? Willst du jagen oder Bomben fliegen?` },
ffost: { n: 'Aufklärer im Osten', zeit: '1914-11..1915-06', ort: 'Ostpreußen', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Ostfront.', ruf: 'Ostpreußen und Polen: weite Wege, kaum Karten, und unten eine Front, die sich jeden Tag bewegt.', weiter: 'eind kag ries', t: `
@ land schnee | doppel 66 66 s105 boden steht | offizier l +brief | du mr leder haube
> Hier gibt es keine Linie, nur Straßen, auf denen sich etwas bewegt. Eure Karte ist von 1893. Der Wald darauf stimmt, die Dörfer sind umgezogen.
offizier (ernst): Merken Sie sich die Eisenbahn, Wieland. Sie ist das Einzige hier, das morgen noch an derselben Stelle liegt.`, weg: `
@ scheune +tisch | offizier l | du r leder barhaupt
> Der Osten ist zu groß für den Krieg, den ihr führt. Ihr meldet Kolonnen, und bis jemand die Meldung liest, sind sie fort. Dann kommt ein Befehl aus Berlin: Erfahrene Flieger werden abgegeben.
offizier: Drei Plätze. Fokkers neue Jagdeinsitzer im Westen. Eine Kampfstaffel, die Bomben wirft. Und in Staaken bauen sie etwas mit drei Motoren, das sie Riesenflugzeug nennen. Ich würde ja das nehmen, das am meisten Motoren hat.
?? Welchen Platz nimmst du?` },
seef: { n: 'Seeflieger', zeit: '1914-11..1915-06', ort: 'Zeebrugge', bei: 'front1 aufkl1 flug soldat', tuer: 'Zur neuen Station in Zeebrugge.', ruf: 'Lange Flüge über der Nordsee. Wer dort einen Motorschaden hat, muss auf dem Wasser warten.', weiter: 'seej gefa', t: `
@ meer | see 56 40 s180 g-24
> Vier Stunden Wasser, dann die Küste, wenn der Kompass recht hat. Im Schwimmer liegen Zwieback, eine Leuchtpistole und eine Brieftaube, die ihr Hindenburg nennt, weil sie nie zugibt, dass sie sich verflogen hat.`, weg: `
@ hafen regen | offizier l | du mr leder haube | see 70 62 s100 boden steht
> Die englischen Flugboote haben jetzt Maschinengewehre, ihr habt eine Brieftaube. Zwei Besatzungen sind in diesem Monat nicht von draußen zurückgekommen.
offizier: Ab Juli bekommen wir eigene Jagdmaschinen. Einsitzer, auf Schwimmern. Sie fliegen eine davon.
> Er sagt es, wie man jemandem einen Mantel hinhält.` },
montf: { n: 'Monteur an der Front', zeit: '1914-11..1915-06', ort: 'Champagne', bei: 'front1', tuer: 'Monteur bleiben und mit an die Front ziehen.', ruf: 'Du reparierst nachts, was am Tag zerschossen wird. Fliegen tun die anderen, vorerst.', dann: 'motor +1', weiter: 'eind kag ries', t: `
@ zelt | doppel 62 76 s110 boden steht kaputt | du l kittel +schluessel | flieger r nah muede
> Du schraubst, sie fliegen. An den Löchern im Flügel siehst du, wie es war, und du fragst nicht. Einer der Piloten schenkt dir Flugstunden.
flieger (muede): Nimm du das Steuer. Ich starte nicht mehr so gern.`, weg: `
@ zelt abend | flieger l muede | unteroffizier m weit | du r kittel barhaupt +schluessel
> Der Pilot, der dir das Fliegen beigebracht hat, ist seit einer Woche krank. Er zittert, sobald ein Motor anspringt. Seitdem fliegst du seine Maschine ein, und jeder weiß es.
unteroffizier: Der Hauptmann will das jetzt richtig haben, mit Papieren und Abzeichen. Du fliegst, also bist du Flieger.
> Man lässt dich sogar aussuchen: Fokkers neue Eindecker, eine Kampfstaffel, die nachts Bomben wirft, oder die Riesenflugzeuge in Staaken. Dort klettert im Flug ein Monteur zu den Motoren.
?? Wo willst du fliegen?` },
lehrw: { n: 'Werkpilot auf Frontreise', zeit: '1914-11..1915-06', ort: 'Douai', bei: 'front1 flug', tuer: 'Für das Werk zu den Flugplätzen an der Front reisen.', ruf: 'Du zeigst Offizieren, wie man die neuen Maschinen fliegt. Halb Vertreter, halb Soldat.', dann: 'kunst +1, ruf_presse +1', weiter: 'eind ries', t: `
@ flugplatz | eindecker 60 66 s105 boden steht | offizier l kinn | offizier ml verschraenkt | du r leder haube
> Du führst Offizieren vor, was die neue Maschine kann. Sie nennen dich „der Junge vom Werk“ und lassen dich trotzdem nicht aus den Augen.`, weg: `
@ zelt +tisch | offizier l +brief | du r leder barhaupt
> Ein halbes Jahr lang warst du „der Junge vom Werk“. Du hast vorgeführt, und dann sind andere damit losgeflogen. Zwei von ihnen hast du selbst eingewiesen, bevor sie gefallen sind.
{wenn werk_schuss}offizier: Einen haben Sie ja schon. Der zählt nur leider nicht.
{wenn werk_nicht}offizier: Jetzt sind Sie kein Zivilist mehr, Wieland. Jetzt gilt das nicht mehr als Ausrede.
offizier: Das Werk braucht Sie nicht mehr hier draußen. Wir schon. Ihre Einberufung ist da.
> Du darfst wählen, was du fliegst: den neuen Eindecker, den keiner besser kennt als du, oder eines der Riesenflugzeuge mit drei Motoren, die in Staaken gebaut werden.
?? Was willst du fliegen?` },
eind: { n: 'Fokker-Eindecker', zeit: '1915-07..1916-12', ort: 'Douai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu Fokkers Eindeckern.', ruf: 'Die ersten echten Jagdflugzeuge. Du sitzt allein darin und schießt durch den eigenen Propeller.', dann: 'orden +1', weiter: 'boel richt jasta laz schl', zuege: 3, t: `
@ luft | eindecker 34 58 s170 g-24 | brite 80 28 s80 g-30
> Das Gewehr schießt zwischen den Propellerblättern hindurch. Du zielst mit dem ganzen Flugzeug. Dein erster Gegner sieht sich nicht einmal um.
{wenn stahlkeile}> An Garros’ Propeller hast du gesehen, wie man es mit Gewalt macht. Das hier ist mit Takt gemacht.`, weg: `
@ messe abend +tisch | offizier l +brief | du mr feldgrau barhaupt | flieger r muede
> Die Eindecker sind alt geworden. Was im Sommer 1915 alle erschreckt hat, holt jetzt jeder Engländer ein. Zum Jahreswechsel werden sie abgegeben und die Flieger neu verteilt.
offizier: Es gibt jetzt Jagdstaffeln, zwölf Mann, zwölf Maschinen. Boelckes Staffel sucht Ersatz, obwohl ihn dort keiner ersetzen kann.
{wenn frei.richt}offizier: Und ein gewisser Richthofen übernimmt eine Staffel bei Douai. Er hat nach Ihnen gefragt. Er hat genau gefragt.
offizier: Es gibt auch Staffeln, über die keine Zeitung schreibt. Oder die Schlachtflieger, die ganz unten über den Gräben fliegen. Da werden immer Plätze frei.
{wenn frei.laz}> Er sieht auf deine Hände und schiebt noch ein Papier dazu: Lazarett Berlin, danach Fluglehrer. Das wäre keine Schande, sagt er.
?? Wohin lässt du dich versetzen?` },
kag: { n: 'Kampfstaffel, Bomben', zeit: '1915-07..1916-12', ort: 'Verdun', bei: 'front1 bomben1 flug soldat', tuer: 'Zu einer Kampfstaffel.', ruf: 'Zu zweit bei Nacht Bomben auf Bahnhöfe und Lager hinter der Front werfen.', dann: 'mehrmot +1, blind +1', weiter: 'gotha jasta schl laz', t: `
@ front nacht | doppel 60 24 s150 g-24 | explosion 24 78 s50
> Hinter Verdun leuchtet der Himmel die ganze Nacht. Ihr werft Bomben auf Bahnhöfe und sagt euch die Namen der Bahnhöfe nicht.
{wenn sack_treffer}> In Johannisthal waren es Sandsäcke, und ein Major hat dich gelobt. Man lässt auch jetzt früher los, als man denkt.
{wenn sack_daneben}> In Johannisthal waren es Sandsäcke, und du hast dreimal danebengeworfen. Das lässt sich üben, hat ein Major gesagt. Er hatte recht.`, weg: `
@ zelt nacht | offizier l | du mr leder barhaupt | flieger r
> Verdun ist vorbei. Niemand hat gewonnen, und eure Staffel wird aufgelöst. Von den Bahnhöfen, die ihr getroffen habt, fahren die Züge längst wieder.
offizier: Das neue Geschwader in Gent bekommt Bomber mit zwei Motoren. Das Ziel heißt London. Mehr sage ich nicht, sonst schreiben Sie es nach Hause.
> Wer keine Bomben mehr werfen will, kann zu einer Jagdstaffel oder zu den Schlachtfliegern, die tief über die Gräben fliegen.
{wenn frei.laz}> Der Arzt hat dir einen eigenen Zettel gegeben. Darauf steht: Berlin, Lazarett, danach Lehrer. Du hast ihn zweimal gelesen.
?? Was machst du nach Verdun?` },
seej: { n: 'Seekampfflieger', zeit: '1915-07..1916-12', ort: 'Zeebrugge', bei: 'front1 jagd1 flug soldat', tuer: 'Ein Jagdflugzeug auf Schwimmern.', ruf: 'Du fliegst allein über der Nordsee und schützt die Aufklärer, die dein Leben gerettet haben.', weiter: 'mjs laz lager17', t: `
@ meer | see 40 56 s160 g-20 r14 | brite 78 26 s80 | boot 80 84 s50
> Die Maschine ist schwer und trägt statt Rädern zwei Boote. Wer getroffen wird, landet auf dem Wasser und wartet, wer zuerst kommt.`, weg: `
@ hafen | offizier l zeigt | du mr leder haube | see 72 62 s90 boden steht
> Die Schwimmer machen euch langsam, und die Engländer kommen jetzt mit Landflugzeugen über die Küste. Die Marine zieht den Schluss, den ihr seit einem Jahr zieht.
offizier: Räder statt Schwimmer. Es gibt jetzt eine Marine-Jagdstaffel, gleich hinter den Dünen.
{wenn frei.laz}> Dem Arzt gefällt nicht, wie du schläfst. Er würde dich lieber nach Berlin schicken, ins Lazarett und danach zu den Flugschülern.
?? Bleibst du an der Küste?` },
ries: { n: 'Riesenflugzeug', zeit: '1915-07..1916-12', ort: 'Staaken', bei: 'front1 bomben1 flug soldat', tuer: 'Zu den Riesenflugzeugen nach Staaken.', ruf: 'Drei Motoren, sieben Mann an Bord. Im Flug klettert einer hinaus und hört die Motoren ab.', dann: 'mehrmot +2, motor +1', weiter: 'gotha laz jasta', t: `
@ kabine | motor 56 82 s130 | du r seite ohr haube leder
> Im Flug klettert ein Mann zu den Motoren und hört sie ab. Meistens bist du das. [motor >= 3 ? Du hörst das kranke Lager, bevor die Nadel es zeigt. | Du verstehst nicht jedes Geräusch, aber du sagst es nicht.]`, weg: `
@ halle | offizier l +brief | du mr leder barhaupt | gotha 70 58 s170 boden steht
> Eure Riesenmaschine hat in einem Jahr elf Flüge gemacht und fünf davon mit allen drei Motoren beendet. Am letzten Morgen steht sie schief im Schnee, und niemand will unterschreiben, warum.
offizier: Bis die nächste fertig ist, vergeht ein halbes Jahr. So lange sitzen Sie mir nicht herum. In Gent stellen sie ein Geschwader für England auf, und die Jagdstaffeln nehmen jeden, der geradeaus fliegen kann.
{wenn frei.laz}> Der Arzt hat auch einen Vorschlag. Er heißt Berlin, Lazarett, und danach Schüler unterrichten.
?? Wohin gehst du, solange der Riese steht?` },
gefa: { n: 'Gefangen in England', zeit: '1915-07..1916-12', ort: 'Donington Hall', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch', weiter: 'lager17 mjs jasta', t: `
@ gut birken +zaun | englaender l | du mr feldgrau barhaupt | offizier r weit
> Man nimmt dir die Pistole ab und gibt dir dafür eine Zigarette. Dann ein Schiff und ein Zug mit verhängten Fenstern. Für dich ist der Krieg vorerst zu Ende.
> Das Lager ist ein Landschloss mit Hirschen im Park und Stacheldraht davor. Ihr bekommt Tee. Du lernst Englisch aus der Times, die zwei Tage alt ist und mehr weiß als eure Briefe.`, weg: `
@ messe abend +tisch | offizier l +brief | du mr feldgrau barhaupt | flieger r froh
> Zu Weihnachten sitzt du in einer warmen Messe in Berlin, und alle wollen hören, wie es drüben war. Du erzählst von den Kohlen und vom Koch. Nach Goole fragt keiner.
offizier: Nach England lassen wir Sie so schnell nicht wieder. Aber fliegen müssen Sie. Die Marine sucht Jagdflieger, die Armee auch.
?? Wo fliegst du nach der Flucht?` },
},
szenen: [
{ id: 'egon', art: 'fest', zeit: '1914-12..1915-08', rolle: { beobachter: 'neu: egon' }, dann: 'trifft beobachter', bei: 'front1', t: `
@ flugplatz | doppel 64 66 s110 boden steht | beobachter l lacht leder haube | du r leder haube
> Leutnant Egon von Rathen steigt vor dir ein, ohne zu fragen, wer am Steuer sitzt. Nach der Landung hat er ein Loch im Mantel und lacht darüber eine Spur zu lange.
beobachter: Sie fliegen ordentlich, Wieland. Wie alt sind Sie eigentlich?
? „Alt genug, Herr Leutnant.“ {egon.bez +1} -> genug
{wenn luege_datum}? Ihm die Wahrheit sagen: $alter. {egon.bez +2, luege_datum ~egon} -> wahr
? Fragen, ob das Loch wehtut. {egon.bez +1, egon.schuld +1}
beobachter (froh): Nur dem Mantel.
-> ende
:genug
beobachter (froh): Das sagen hier alle, die es nicht sind.
-> ende
:wahr
beobachter: Dann vergesse ich jetzt, dass ich gefragt habe.
` },
{ id: 'otto', art: 'fest', zeit: '1914-12..1916-06', rolle: { alter: 'neu: otto' }, dann: 'trifft alter', bei: 'front1', t: `
@ zelt | motor 54 76 s110 | alter l seite ohr | du r leder
> Otto Pohl ist der älteste Mechaniker der Staffel. Er legt das Ohr an den Zylinder und dann den Finger auf eine Stelle, an der nichts zu sehen ist.
alter: Da reißt er. Morgen. Vielleicht übermorgen. Ich höre das.
?? In zehn Minuten sollst du starten. Glaubst du ihm?
? Ja. Die Maschine bleibt stehen, bis der Zylinder getauscht ist. {otto.bez +2, motor +1}
?> Beim Ausbauen bricht der Zylinder in Ottos Händen, genau an der Stelle. Er hält dir die beiden Hälften hin und sagt nichts.
? Nein. Man sieht ja nichts. Du fliegst. {nerven +1} -> flieg
-> ende
:flieg
@ flugplatz | doppel 60 66 s110 boden steht | alter l +schluessel | du r muede
> Es hält. Es hält genau bis zum eigenen Platz. Otto hat schon das Ersatzteil in der Hand und sagt nichts.
` },
{ id: 'weihnacht14', art: 'tag', zeit: '1914-12-24', bei: 'ffwest seef lehrw', wahl: 'Das Paket hinüberfliegen und über dem feindlichen Flugplatz abwerfen.', t: `
# Das Paket
@ flugplatz schnee | doppel 62 66 s120 boden steht | [egon.kennt ? egon | offizier] l leder haube | du r leder haube | kiste 46 84 s34
> 24. Dezember 1914. Seit Wochen hat es geregnet, heute Nacht hat es gefroren. Leutnant Hennig sitzt seit November drüben in Gefangenschaft. Socken, Tabak, ein Bild von seiner Frau, ein Stollen.
{wenn stn != ffwest}> Die Maschine habt ihr euch bei den Feldfliegern in Moorslede geliehen. Sie haben nicht gefragt, wofür. Sie haben eine Flasche Rum dazugelegt.
{wenn egon.kennt}egon: Der Hauptmann weiß davon nichts. Er lässt ausrichten, wir sollen uns warm anziehen.
{wenn !egon.kennt}offizier: Der Hauptmann weiß davon nichts. Er lässt ausrichten, wir sollen uns warm anziehen.
> Der englische Platz liegt bei Bailleul. Du bist oft genug daran vorbeigeflogen, um zu wissen, wo ihre Kanonen stehen.
! paket
:da
{dann weihnachtspaket ~egon, nerven -1}
-> frage
:weit
{dann weihnachtspaket ~egon}
-> frage
:nicht
@ scheune nacht | [egon.kennt ? egon | offizier] l barhaupt | du r leder barhaupt | kiste 48 84 s34
> Das Paket steht auf dem Tisch, und keiner setzt sich daneben. Nach Neujahr bringt es das Rote Kreuz hinüber. Es braucht sieben Wochen.
-> frage
:not
@ land abend schnee | doppel 66 70 s120 boden steht kaputt | du l leder haube | bauer mr +lampe
{wenn hier.wuerfe}{dann weihnachtspaket ~egon}
> Der Bauer, auf dessen Acker ihr steht, hat an diesem Abend nicht mit euch gerechnet. Er zählt seine Teller und stellt zwei dazu.
-> frage
:bruch
{dann nerven +1}
@ front nacht schnee | bruch 60 80 s100 | soldat l +lampe | du mr verband muede
> Die Infanterie zieht euch aus dem Leinen. Einer hat eine Zigarette hinter dem Ohr. Sie ist englisch, sagt er, und wird dabei rot.
-> frage
:gefangen
{dann weihnachtspaket ~egon, nerven +1, nach gefa}
@ messe nacht +glaeser | englaender l reicht +glas | du r leder barhaupt
> Sie holen dich aus der Kälte und setzen dich an ihren Tisch. Es gibt Gans. Einer schneidet deinen Stollen auf und gibt dir das erste Stück. Verhört wirst du am 27.
-> ende
:frage
@ scheune nacht +tisch | offizier l +brief | du mr leder barhaupt
> Am Abend braucht der Hauptmann trotzdem eine Meldung. Er hat gehört, dass vor Ploegsteert den ganzen Tag kein Schuss gefallen ist. Fraternisieren steht unter Strafe.
offizier: Sie sind darübergeflogen, Wieland. Was haben Sie zwischen den Gräben gesehen?
? „Leute, Herr Hauptmann. Sie standen zusammen und haben geraucht.“ {weihnacht_gemeldet, wissen +1}
?> Er schreibt es auf und liest es noch einmal durch. Dann fragt er, ob man von oben die Regimentsnummern erkennen konnte. Man konnte nicht.
? „Nebel.“ {weihnacht_nebel, ruf_truppe +1}
?> Er sieht zur Tür hinaus. Die Nacht ist so klar, dass man die Sterne zählen könnte. „Nebel“, sagt er und schreibt es hin.
= druck
# Was davon stimmt
> An Weihnachten 1914 kamen an vielen Stellen zwischen Ypern und La Bassée Soldaten beider Seiten aus den Gräben, begruben ihre Toten, tauschten Tabak und sangen. Die Stäbe verboten es danach. Dass Flieger über feindlichen Plätzen Nachrichten und Päckchen für Gefangene abwarfen, ist oft bezeugt. Leutnant Hennig und dieser Flug sind erfunden.
` },
{ id: 'weihnacht14b', art: 'tag', zeit: '1914-12-24', bei: 'ffwest montf seef lehrw', wahl: 'In der Scheune bleiben und mit den anderen singen.', t: `
@ scheune nacht | soldat l spricht | flieger ml lacht +glas | soldat mr barhaupt | du r
> Einer hat eine Mundharmonika, einer hat Rum. Um elf singen alle. Um zwölf hört man von drüben dasselbe Lied mit anderen Worten.
?? Was tust du?
? Mitsingen. {ruf_truppe +1}
?> Dein Nachbar singt falsch und weint dabei. Morgen früh wird es der Rum gewesen sein.
? Hinausgehen und denen drüben zuhören. {wissen +1}
?> Drüben singen sie etwas langsamer. Bei der letzten Strophe sind beide Seiten gleich weit.
` },
{ id: 'winken', art: 'fest', zeit: '1915-02-10..1915-02-27', bei: 'ffwest', t: `
# Winken
@ flugplatz schnee | doppel 62 66 s120 boden steht | [egon.kennt ? egon | offizier] l leder haube +brief | du r leder haube
> Februar 1915. Ihr startet zu dritt: ein Bleistift, ein Schreibblock und ein Karabiner, der im Rumpf klappert.
{wenn egon.kennt}egon: Drei Dinge heute. Eine Batterie, ein Bahnhof, eine Straße. Sie halten die Maschine still, und ich zähle.
{wenn !egon.kennt}offizier: Drei Dinge heute. Eine Batterie, ein Bahnhof, eine Straße. Sie halten die Maschine still, und ich zähle.
> Er sitzt vor dir, mit dem Rücken zu dir. Wenn er etwas will, dreht er sich um und brüllt. Wenn er gute Laune hat, dreht er sich um und brüllt leiser.
! winken
:heim
@ zelt abend +tisch | offizier l +brief | du mr leder barhaupt
> Der Hauptmann liest eure Zahlen und nickt bei jeder. Dann legt er den Stift hin.
offizier: Die Infanterie hat aus dem Graben zugesehen. Neben Ihnen flog eine Weile ein Engländer. Davon steht hier nichts.
?? Was sagst du ihm?
{wenn hier.gewinkt}? „Er hat gewinkt. Wir auch.“ {ruf_truppe +1} -> wahr
{wenn hier.karabiner}? „Wir haben auf ihn geschossen. Mit dem Karabiner.“ {nerven +1} -> karabiner
{wenn !hier.gewinkt & !hier.karabiner}? „Er hat gewinkt. Ich habe geradeaus gesehen.“ -> gerade
? „Welcher Engländer?“ {wissen +1} -> welcher
:wahr
offizier: Aha. Und der andere?
held: Der andere hatte ein Maschinengewehr.
> Er schreibt nur das Maschinengewehr auf. Am nächsten Morgen fragt dich ein Pilot, den du kaum kennst, wie der Engländer gewinkt hat. Mit der linken Hand oder mit der rechten. Als käme es darauf an.
-> nachwort
:karabiner
offizier: Getroffen?
held: Den Himmel, Herr Hauptmann.
> Er nickt und schreibt auch das auf. In der Nacht denkst du an das Gesicht des Mannes. Er sah nicht wütend aus. Er sah aus, als hättest du ihn mit jemandem verwechselt.
-> nachwort
:gerade
offizier: Das ist auch eine Antwort.
> Er meint es nicht böse. Es ist nur keine, die man in ein Formular schreiben kann.
-> nachwort
:welcher
offizier: Der, den Sie nicht gesehen haben, hat ein Maschinengewehr an einem Stock. Gestern hat er zwei von uns geholt. Es wäre mir lieb, wenn Sie ihn sehen.
-> nachwort
:not
{dann nerven +1}
@ land schnee | doppel 66 68 s120 boden steht kaputt | [egon.kennt ? egon | offizier] l leder haube +brief | du r leder haube
> Ihr steht auf einer Wiese hinter den eigenen Gräben. Dein Beobachter steckt den Bleistift in ein Loch nach dem anderen und zählt leise weiter, weil er gerade dabei ist.
-> nachwort
:bruch
{dann nerven +1}
@ land schnee | bruch 60 80 s100 | [egon.kennt ? egon | offizier] l verband +brief | du r muede
> Der Schreibblock ist heil geblieben. Der Hauptmann sagt, das sei die Hauptsache. Er sagt es so, dass man nicht weiß, ob es ein Witz ist.
-> nachwort
:gefangen
{dann nerven +1, nach gefa}
@ front schnee | tommy l +gewehr | tommy ml +gewehr | du mr leder haube
> Die Ersten, die bei euch ankommen, sind höflich und frieren. Einer nimmt dir den Karabiner aus dem Rumpf, sieht ihn an und lacht.
tommy: Dafür seid ihr heraufgekommen?
:nachwort
= druck
# Was davon stimmt
> Im ersten Kriegswinter flogen die Aufklärer beider Seiten meist unbewaffnet. Viele Erinnerungen erzählen, dass man einander grüßte, und alle erzählen, dass es bald aufhörte: Erst kamen Pistolen und Karabiner mit, im Frühjahr 1915 dann Maschinengewehre. Londoner Omnibusse fuhren seit dem Herbst 1914 Truppen an die Front bei Ypern. Dieser Flug ist erfunden.
` },
{ id: 'verirrt', ort: 'Lyck', art: 'fest', zeit: '1915-02-17', bei: 'ffost', t: `
# Verirrt
@ flugplatz schnee | doppel 62 66 s120 boden steht | [egon.kennt ? egon | offizier] l leder haube +brief | du r leder haube
> 17. Februar 1915. Vor zehn Tagen hat die Winterschlacht mit einem Schneesturm angefangen, und seitdem laufen zwei deutsche Armeen den Russen hinterher. Die Pferde versinken bis zum Bauch. Lyck ist seit drei Tagen wieder deutsch, was davon übrig ist.
{wenn egon.kennt}egon: Zwischen hier und Grodno liegt ein Wald, so groß wie das Fürstentum Lippe. Darin soll ein russisches Armeekorps sein. Wir sollen nachsehen.
{wenn !egon.kennt}offizier: Zwischen hier und Grodno liegt ein Wald, so groß wie das Fürstentum Lippe. Darin soll ein russisches Armeekorps sein. Wir sollen nachsehen.
held: Und wenn es da ist?
> Er zeigt auf die Meldetasche aus Leder, mit einem langen roten Band daran.
! verirrt
:gemeldet
@ zelt abend +tisch | offizier l +brief | du mr leder barhaupt
> Eure Meldung geht von Zelt zu Zelt, und mit jedem Zelt wird sie kürzer. Am Ende ist sie ein Kreuz auf einer Karte. Noch in der Nacht fahren die Geschütze los.
-> wald
:stumm
@ zelt abend +tisch | [egon.kennt ? egon | offizier] l leder barhaupt +brief | du mr leder barhaupt
> Dein Beobachter nimmt dir die Meldetasche aus der Hand. Er fragt nicht. Er gibt sie dem Fahrer eines Schlittens, und der Schlitten braucht bis zum Morgen. Auf den Krieg wartet man nicht, aber manchmal wartet er auf einen.
-> wald
:not
{dann nerven +1}
@ land schnee | doppel 66 70 s120 boden steht kaputt | [egon.kennt ? egon | offizier] l leder haube +brief | du r leder haube
> Ihr geht zu Fuß, sechs Stunden, von Telegrafenmast zu Telegrafenmast. Als ihr beim Stab ankommt, hat ein Husar schon gemeldet, was ihr gesucht habt.
-> wald
:bruch
{dann nerven +1}
@ land nacht schnee | bruch 60 80 s100 | alter_ l +lampe pelzmuetze | du mr verband muede
> Ein alter Mann findet euch, weil sein Hund euch gefunden hat. Er zieht euch auf einem Schlitten zu einem Haus mit einem Loch im Dach. Er fragt, wer gewinnt.
:wald
> Vier Tage lang schießt es im Wald von Augustów. Am fünften hört es auf.
@ zelt schnee | [egon.kennt ? egon | offizier] l leder haube | du mr leder haube
{wenn egon.kennt}egon: Sie kommen heraus. Der ganze Stab fährt hin, um es anzusehen. Es ist noch Platz im Wagen.
{wenn !egon.kennt}offizier: Sie kommen heraus. Der ganze Stab fährt hin, um es anzusehen. Es ist noch Platz im Wagen.
?? Willst du sehen, was du von oben gesucht hast?
? Mitfahren. {masuren_gesehen, wissen +1, nerven +1} -> hin
? Am Platz bleiben und den Motor einpacken. {motor +1}
?> Du wickelst Decken um die Zylinder und hörst den Wagen am Abend zurückkommen. Keiner singt. Sonst singen sie immer.
-> nachwort
:hin
@ land schnee birken | rotarmist l muede pelzmuetze | rotarmist ml muede pelzmuetze | rotarmist m weit pelzmuetze | wache mr weit +gewehr | du r leder haube
> Sie kommen zwischen den Kiefern hervor, zu viert nebeneinander, mit erhobenen Händen. Nach einer Stunde kommen sie immer noch. Manche haben Strohbündel um die Füße. Keiner sieht nach oben.
> Einer bleibt vor dir stehen und zeigt auf deine Fliegerhaube, dann in den Himmel. Er macht mit der Hand einen Kreis, ganz langsam, wie ihr ihn geflogen seid. Dann geht er weiter.
:nachwort
= druck
# Was davon stimmt
> Die Winterschlacht in Masuren begann am 7. Februar 1915 im Schneesturm. Das russische XX. Armeekorps deckte den Rückzug der anderen, wurde im Wald von Augustów eingeschlossen und ergab sich am 21. Februar, ohne Brot und fast ohne Patronen. Mit ihm endete die russische Zehnte Armee dort. Dass Flieger landeten, um nach dem Weg zu fragen, war im Osten nicht selten. Der alte Mann, der Hof und dieser Flug sind erfunden.
` },
{ id: 'stahlkeil', ort: 'Über Menin', art: 'fest', zeit: '1915-04-18', bei: 'ffwest', t: `
# Der nach vorn schießt
@ luft abend | doppel 34 58 s150 g-20 | eindecker 82 28 s70 g200
> 18. April 1915, gegen Abend. Ihr kommt von der Lys zurück. Seit drei Wochen erzählt man sich in den Zelten von einem Franzosen, der nach vorn schießt, mitten durch den eigenen Propeller. Zwei Besatzungen soll er geholt haben. Keiner von ihnen kann es noch erzählen, und darum glaubt es auch keiner.
! garros
:propeller
{dann stahlkeile, motor +1}
@ land abend | eindecker 62 72 s130 boden steht | soldat l +gewehr | flieger ml barhaupt ernst | du r seite leder haube
> Das Leinen brennt, aber es brennt schlecht. Zwei Landwehrmänner halten einen Mann mit Öl im Gesicht am Arm. Er steht sehr gerade. Du hast sein Bild in der Zeitung gesehen, lange vor dem Krieg: Garros, der als Erster über das Mittelmeer geflogen ist.
> Er sieht, wohin du siehst, und macht die Augen kurz zu.
@ land abend | keile 34 92 s110 | du r seite nah leder haube
> Auf jedem Blatt des Propellers sitzt ein Keil aus Stahl, genau vor der Mündung, blank geschossen. Die meisten Kugeln gehen zwischen den Blättern hindurch. Die anderen prallen ab. Mehr ist es nicht. Man muss nur mutig genug sein, auf den eigenen Propeller zu schießen.
@ land nacht | lkw 72 74 s110 | offizier l zeigt | du mr leder haube
> Noch in der Nacht kommt ein Lastwagen mit einem Offizier aus Berlin. Er lässt den Propeller abschrauben und in eine Decke wickeln wie ein Kind.
offizier: Sie verstehen etwas von Motoren, höre ich. Kann man das nachbauen?
? „Ja. Aber es wird Propeller kosten.“ {ruf_presse +1}
?> Er schreibt es auf. Ihr bekommt drei Propeller mit Stahlkeilen zur Probe. Der erste zerspringt nach neun Schuss. Unsere Kugeln haben einen Mantel aus Stahl, seine waren aus Kupfer.
? „Man sollte es besser machen. Das Gewehr müsste warten, bis das Blatt vorbei ist.“ {motor +1, wissen +1}
?> Er sieht dich lange an. Dann sagt er, ein Holländer in Schwerin sage dasselbe, und ob ihr euch kennt.
? „Man sollte es ins Meer werfen.“ {nerven +1}
?> Er lacht, weil er es für einen Scherz hält. Der Franzose, zwei Schritte weiter, lacht nicht. Er versteht offenbar Deutsch.
-> nachwort
:heim
{dann nerven +1}
@ messe +tisch | flieger l lacht +glas | flieger ml lacht | [egon.kennt ? egon | offizier] mr leder barhaupt | du r leder barhaupt
> Ihr erzählt es beim Essen. „Durch den Propeller“, sagt einer, und der Tisch lacht. Dein Beobachter lacht nicht. Er stellt seinen Helm auf den Tisch und steckt den Finger durch das Loch, vorn hinein und hinten heraus.
> Am Morgen lacht auch der Tisch nicht mehr. Bei Ingelmunster hat die Landwehr in der Nacht einen Franzosen aus einem Graben geholt. An seinem Propeller sitzen Keile aus Stahl.
-> nachwort
:not
{dann nerven +1}
@ land abend | doppel 66 70 s120 boden steht kaputt | [egon.kennt ? egon | offizier] l leder haube | du r leder haube
> Ihr geht um die Maschine herum. Alle Löcher sind von vorn.
> Zwei Tage später liest du den Namen in der Zeitung. Garros, in deutscher Gefangenschaft, der Motor. An seinem Propeller sitzen Keile aus Stahl. Ihr wart die Letzten, auf die er damit geschossen hat.
-> nachwort
:bruch
{dann nerven +1}
@ land nacht | bruch 60 80 s100 | soldat l +lampe | du mr verband muede
> Im Feldlazarett glaubt dir der Arzt das mit dem Propeller nicht. Er schreibt „Gehirnerschütterung“. Zwei Tage später bringt er dir eine Zeitung und entschuldigt sich.
-> nachwort
:gefangen
{dann nerven +1, nach gefa}
@ front abend | tommy l +gewehr | tommy ml +gewehr | du mr leder haube
> Sie nehmen dir die Handschuhe ab und geben sie dir wieder, weil es kalt ist. Du sagst immer nur: durch den Propeller. Sie nicken, wie man einem Kind zunickt.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Roland Garros schoss am 1., 15. und 18. April 1915 mit einer Morane, deren Propeller mit Stahlkeilen gepanzert war, drei deutsche Flugzeuge ab. Am Abend des 18. April landete er nach einem Bombenflug mit stehendem Motor bei Ingelmunster und wurde gefangen genommen. Den Propeller bekam Fokker zu sehen. Wenige Wochen später führte er eine Steuerung vor, die das Gewehr im Takt des Motors schießen lässt; an solchen Steuerungen hatten andere schon vor dem Krieg gearbeitet. Garros floh 1918 aus der Gefangenschaft und fiel fünf Wochen vor dem Ende des Krieges. Dass Hannes ihm begegnet, ist erfunden.
` },
{ id: 'gelbe_wolke', art: 'fest', zeit: '1915-04-22', bei: 'ffwest', t: `
# Die Wolke
@ flugplatz abend | doppel 62 66 s120 boden steht | offizier l +brief | du r leder haube
> 22. April 1915. Der Tag war warm. Seit Wochen erzählen die Pioniere von Flaschen, die sie nachts in den vordersten Graben tragen, und dass man nicht darüber reden soll. Dann reden sie darüber.
offizier: Um fünf über Langemarck. Sie beobachten und melden.
held: Was beobachten wir, Herr Hauptmann?
offizier: Den Wind.
! wolke
:heim
-> meldung
:not
{dann nerven +1}
@ land abend | doppel 66 68 s120 boden steht | [egon.kennt ? egon | offizier] l leder haube muede | du r leder haube muede
> Ihr sitzt neben der Maschine im Gras. Eine Kompanie kommt vorbei, die nach vorn soll. Sie haben nasse Binden vor dem Mund und fragen euch, ob es dort hell genug sei.
-> meldung
:bruch
{dann nerven +1, verwundet +1}
@ zelt nacht | schwester l | du mr verband muede
> Im Lazarettzelt liegen auch zwölf Pioniere. Eine Granate hat ihre Flaschen getroffen, bevor der Wind gut war. Sie liegen halb aufrecht, weil sie anders keine Luft bekommen.
-> meldung
:gefangen
{dann nerven +1, nach gefa}
@ front abend rauch | poilu l muede | poilu ml zu | du mr leder haube muede
> Niemand nimmt dich gefangen. Sie laufen an dir vorbei. Einer setzt sich neben dich ins Gras und hält sich den Hals. Du gibst ihm deine Feldflasche. Erst eine Stunde später kommt ein Engländer und fragt, zu wem du gehörst.
-> ende
:meldung
{wenn hier.gas_lunge}> Deine Augen tränen noch. Du hustest in den Ärmel, und auf dem Ärmel ist etwas, das du nicht ansiehst.
{wenn weihnacht_nebel}> An Weihnachten hast du schon einmal etwas anderes geschrieben, als du gesehen hast. Damals war es leicht.
@ zelt nacht +tisch | [egon.kennt ? egon | offizier] l leder barhaupt +brief | du mr leder barhaupt
{wenn egon.kennt}egon (muede): Ich habe nur einen Satz. Wir haben beide etwas gesehen. Was haben wir gesehen, Wieland?
{wenn !egon.kennt}offizier (muede): Ich habe nur einen Satz. Wir haben beide etwas gesehen. Was haben wir gesehen, Wieland?
= maschine
# Meldung, 22. April 1915, 18.40 Uhr:
?? Was steht in eurer Meldung?
? „Wolke aus eigener Stellung. Keine Bewegung beim Gegner.“ {gas_gesehen ~egon #meldung, wissen +2}
?> Die Meldung geht nach oben. Zurück kommt nur eine Frage: ob die Wolke auch weit genug gezogen sei.
? „Starker Dunst, keine Sicht.“ {gas_verschwiegen ~egon #meldung, wissen +2, schuld +1}
?> Der Stab ist zufrieden. Nachts riecht deine Jacke nach etwas, das du nicht kennst, und du hängst sie vor das Zelt.
= druck
# Was davon stimmt
> Am 22. April 1915 ließen deutsche Pioniere bei Ypern etwa 150 Tonnen Chlor aus fast sechstausend Flaschen ab. Es war der erste große Gasangriff des Krieges und ein Bruch der Haager Ordnung. Gegenüber lagen Franzosen und Algerier. Die Lücke in ihrer Front war sechs Kilometer breit, aber die Angreifer hatten kaum Reserven und fürchteten das Gas selbst. Wie viele Menschen erstickten, ist bis heute umstritten. Der Flug und die Meldung sind erfunden.
` },
/* Zwei Wege zur selben Frage: Wer sich den Kampf erzählen lässt, antwortet hier (:frage), wer selbst fliegt, antwortet mit dem Knüppel */
{ id: 'harlow', art: 'fest', zeit: '1916-03..1916-10', bei: 'jagd1', wenn: '!harlow.kennt', gew: 3, t: `
# Hemmung
@ luft | brite 76 28 s110 g200 | [stn = seej ? see | eindecker] 26 72 s120 g-20
{wenn stn = seej}> Die Engländer aus Dünkirchen kommen jetzt mit Rädern über die Küste, in kleinen schnellen Nieuports. Deine Maschine trägt zwei Boote unter dem Bauch.
{wenn stn != seej}> Die Engländer haben jetzt ein Flugzeug, das dem Fokker gewachsen ist. Der Propeller sitzt hinten, das Gewehr ganz vorn, und dazwischen sitzt einer, der zielen kann.
> Heute kommt nur einer. Er hat dich zuerst gesehen und nimmt sich Zeit.
! hemmung
:frage
@ luft | brite 66 46 s190 g200 r12 | [stn = seej ? see | eindecker] 20 74 s90 g-20
> Jetzt siehst du, warum. Er schlägt mit der Faust auf sein Gewehr, einmal, noch einmal. Hemmung. Er sieht zu dir herüber und hebt die leeren Hände.
?? Er kann sich nicht wehren. Was tust du?
? Schießen. -> schuss
? Neben ihm herfliegen, bis er über seinen Linien ist, damit ihn kein anderer abschießt. -> neben
? Abdrehen und ihn sich selbst überlassen. -> ab
:schuss
{dann harlow_tot ~otto, siege +1, gemeldet +1, orden +1, ruf_presse +1, stirbt harlow, folge bruder_harlow 1940-08..1941-05}
@ messe +glaeser | offizier l lacht reicht barhaupt | du mr ernst barhaupt
> Er ist lange gefallen. Am Abend liegen seine Papiere auf dem Tisch: Edward Harlow, zwanzig Jahre, Kent. Man gratuliert dir. Es ist dein erster Orden.
offizier (froh): Und? Hat er sich gewehrt?
> Du sagst, er sei gut gewesen. Das stimmt, und es ist keine Antwort.
-> nachwort
:neben
{dann harlow_verschont, harlow.kennt = 1, harlow.schuld +2, harlow.bez +2, folge harlow_buergschaft 1938-11-15..1939-08-20}
@ luft | brite 66 38 s140 g-24 | [stn = seej ? see | eindecker] 34 62 s140 g-24
{wenn gewinkt}> Du hast seit dem Februar 1915 keinem mehr zugewinkt. Ihr habt es alle nicht mehr getan.
> Flügel an Flügel bis über seine Linien. Zum Abschied hat er mit der Hand an die Haube gegriffen, wie man vor einem Laden grüßt. Zu Hause meldest du „Gegner entkommen“.
> Der Kamerad, der euch gesehen hat, sagt beim Essen nichts. Er reicht dir das Salz, bevor du danach fragst.
-> nachwort
:ab
{dann harlow_verschont, harlow.kennt = 1, harlow.schuld +1, harlow.bez +1}
@ luft | [stn = seej ? see | eindecker] 40 56 s170 g40 r30 | brite 84 26 s50
> Hinter dir ist er kleiner geworden, dann war er weg. Du hast den Grund nicht ins Formular geschrieben, weil es dafür keine Zeile gibt.
-> nachwort
:bruch
{dann harlow.kennt = 1, harlow.bez +1, nerven +1}
@ [stn = seej ? hafen | flugplatz] | unteroffizier l +brief | du r verband muede
> Er hat dich nicht getroffen. Der Boden hat dich getroffen. Drei Tage später fällt über eurem Platz eine Blechdose vom Himmel, mit einem Band daran, damit man sie findet.
~ Dem Piloten vom Donnerstag: Mein Gewehr hatte geklemmt. Ich hoffe, Sie leben noch. E. Harlow
unteroffizier: Was heißt das, Herr Wieland?
held: Dass er höflich ist.
:gefangen
{dann harlow.kennt = 1, harlow.bez +2, nerven +1, nach gefa}
{wenn stn = seej}@ meer | boot 70 78 s90 | harlow l nah leder haube | du mr nah leder haube muede
{wenn stn != seej}@ land | brite 70 66 s120 boden steht | harlow l nah leder haube | du mr nah leder haube muede
{wenn stn = seej}> Du treibst auf der falschen Seite der Sandbänke. Er kreist über dir, bis ein Boot kommt, und im Hafen steht er am Kai und wartet.
{wenn stn != seej}> Der Erste, der bei dir ankommt, ist nicht die Infanterie. Er ist auf derselben Wiese gelandet und hat noch die Handschuhe an.
harlow: Harlow.
> Er zeigt auf sich. Dann ahmt er ein Gewehr nach, das nicht schießt, und zuckt mit den Schultern. Es ist die höflichste Entschuldigung, die du in diesem Krieg bekommen wirst.
-> ende
:nachwort
{wenn hier.wunde}{dann verwundet +1}
{wenn hier.wunde}> Der Arzt zieht dir einen Splitter aus dem Oberarm und legt ihn in eine Schale. Er ist kleiner, als er sich angefühlt hat.
= druck
# Was davon stimmt
> Die D.H.2 mit dem Propeller im Rücken kam im Februar 1916 an die Front und beendete die Zeit, in der nur die Fokker durch den Propeller schossen. Ihre Gewehre hatten oft Hemmungen. Botschaften, die man dem Gegner über dem Flugplatz abwarf, gab es auf beiden Seiten. Edward Harlow und dieser Kampf sind erfunden.
` },
{ id: 'harlow_lager', art: 'fest', zeit: '1916-02..1916-11', bei: 'gefa', wenn: 'harlow.lebt & !harlow.kennt', t: `
@ salon +tisch | harlow l brite schirm | du r
> Der Wachoffizier ist selbst Flieger, mit steifem Knie seit dem letzten Absturz. Er heißt Harlow und bringt ein Schachbrett mit. Er hält dir beide Farben hin.
?? Spielst du mit dem Mann, der dich bewacht?
? Du nimmst Weiß. {harlow.kennt = 1, harlow.bez +2, harlow.schuld +1} -> weiss
? Nein. {harlow.kennt = 1}
?> Er stellt die Figuren trotzdem auf und spielt gegen sich selbst. Morgen Abend, sagt er, sei er wieder hier.
-> ende
:weiss
harlow (froh): Gut. Ich verliere ungern gegen jemanden, der nur höflich ist.
` },
{ id: 'takt', ort: 'Douai', art: 'fest', zeit: '1915-12-01..1916-02-20', bei: 'eind', t: `
# Der Takt
@ flugplatz schnee | eindecker 60 66 s120 boden steht kaputt | leutnant l zorn | monteur ml traurig | hauptmann r
> Heute Morgen hat sich ein Leutnant beim Probeschießen den eigenen Propeller zerschossen, über dem eigenen Platz. Er ist im Schnee gelandet und schreit seitdem seinen Mechaniker an.
> Euer Gewehr schießt durch den laufenden Propeller. Eine Nocke am Motor stößt eine Stange an, und die Stange drückt den Abzug, immer dann, wenn kein Blatt vor dem Lauf steht. Das nennt ihr den Takt. Nach jedem neuen Propeller muss man ihn neu einstellen.
hauptmann: Wieland, Sie sind doch vom Fach. Stellen Sie das bis morgen richtig. Und dann will ich wissen, ob es der Mann war oder die Maschine.
@ halle nacht | eindecker 58 66 s120 boden steht | [otto.kennt ? otto | monteur] l +lampe | du r kittel barhaupt
{wenn otto.kennt}otto: Hier drin sage ich du. Draußen sind Sie dann wieder der Herr Flieger.
{wenn !otto.kennt}monteur: Ich habe alles dreimal nachgesehen, Ehrenwort. Ich lese dir vor, und du schraubst.
! takt
:gut
{dann motor +1, ruf_truppe +1}
@ flugplatz | eindecker 60 66 s120 boden steht | leutnant l | hauptmann ml | du r leder barhaupt
> Am Morgen schießt du hundert Schuss in den Sandhügel. Der Hauptmann geht danach selbst um den Propeller herum und fährt mit dem Handschuh über jedes Blatt. Am Mittag stehen noch vier Maschinen vor eurem Schuppen.
-> frage
:knapp
@ flugplatz | eindecker 60 66 s120 boden steht | leutnant l | hauptmann ml | du r leder barhaupt
> Am Morgen schießt du hundert Schuss in den Sandhügel. Es geht gut. An einem Blatt findest du danach eine Rinne, so lang wie ein Finger. Du legst deinen hinein. Er passt.
-> frage
:schief
{dann nerven +1, motor +1}
@ halle | leutnant l verschraenkt | hauptmann ml | monteur mr traurig +propeller | du r kittel barhaupt
> Drei Löcher in einem Propeller aus sieben Lagen Holz, und es war der letzte im Schuppen. Jemand nagelt ihn über die Tür und schreibt das Datum darunter. Eine Woche lang fliegt hier gar nichts.
:frage
hauptmann: Und? War es der Mann oder die Maschine?
> Der Mechaniker steht an der Wand und dreht die Mütze in den Händen. Ein Teil in der Steuerung war kaputt. Hören konnte man das nicht. Oder nur, wenn man sehr gut hört.
?? Wer war schuld? Was sagst du dem Hauptmann?
? „Die Maschine. Das Teil war kaputt, das sieht man von außen nicht.“ {ruf_truppe +1, takt_maschine}
?> Der Hauptmann schreibt einen Brief an das Werk. Der Leutnant sieht dich eine Woche lang nicht an. Der Mechaniker putzt am nächsten Morgen deine Maschine, obwohl sie nicht seine ist.
? „Der Mann. Er hätte es hören müssen.“ {nerven +1, schuld +1, takt_mann}
?> Der Mechaniker packt noch am selben Abend. Er kommt zur Infanterie, vor Arras. Beim Einsteigen nickt er dir zu, als hättest du ihm etwas erklärt.
= druck
# Was davon stimmt
> Fokkers Steuerung von 1915 arbeitete mit Nocke und Stange, und nach jedem Wechsel des Propellers musste sie neu eingestellt werden. Dazu setzte man eine Holzscheibe vor den Motor und sah nach, wo die Kugeln trafen. Saß der Takt falsch, zerschoss das Gewehr den eigenen Propeller. Max Immelmann ist das am 31. Mai 1916 geschehen, und vielleicht noch einmal achtzehn Tage später. Der Leutnant, der Mechaniker und die Nacht im Schuppen sind erfunden.
` },
{ id: 'immelmann', art: 'tag', zeit: '1916-06-18', bei: 'eind', wahl: 'Am Abend noch einmal starten, mit Immelmann.', t: `
# Der Adler von Lille
@ flugplatz abend | eindecker 60 66 s120 boden steht | immelmann l haube seite | du r leder haube
> 18. Juni 1916. Oberleutnant Immelmann hat am Nachmittag schon einen abgeschossen. Es ist gleich halb zehn, einer der längsten Tage im Jahr, und über Lens steht wieder die Flak am Himmel.
> Die Zeitungen nennen ihn den Adler von Lille. Hier am Platz fällt nur auf, dass er dünn geworden ist und beim Essen den Teller wegschiebt.
immelmann: Wir sind vier. Wer einen Motor hat, kommt mit.
> Vor drei Wochen hat er sich selbst ein Stück vom Propeller abgeschossen und ist gerade noch heruntergekommen. Der Takt, in dem das Gewehr zwischen den Blättern hindurchschießt, war verrutscht. Seitdem hören die Mechaniker jeden Abend nach. Heute war dafür keine Zeit.
! immelmann
:not
{dann nerven +1}
@ land abend | eindecker 66 66 s120 boden steht kaputt | du l muede leder haube
> Du stehst neben deiner Maschine in einer Wiese und hörst sie noch eine Weile, dann nicht mehr. Ein Bauer kommt mit einer Laterne und fragt, ob du der bist, der gefallen ist.
> So erfährst du es.
-> blatt
:bruch
{dann nerven +1}
@ land nacht | bruch 60 80 s100 | soldat l +lampe | du mr verband muede
> Sie finden dich gegen Mitternacht. Zuerst sind sie an dir vorbeigelaufen, weil sie einen anderen gesucht haben.
-> blatt
:gefangen
{dann eindecker_drueben, nerven +1, nach gefa}
@ graben abend | tommy l nah | du mr nah leder haube muede | tommy r
> Du bist auf der falschen Seite der Gräben. Die Engländer haben es auch gesehen, sie zeigen nach oben, wo nichts mehr ist.
tommy: Who was that? The other one?
> Zwei Tage später steht der Name in ihren Zeitungen. Ein Wachposten bringt dir das Blatt und sieht dir beim Lesen zu. Seine Leute wollen einen Kranz für ihn abwerfen, sagt er. Man merkt, dass er es anständig findet.
-> ende
:heim
{wenn fe_sieg}{dann siege +1, gemeldet +1}
@ flugplatz nacht | eindecker 60 66 s110 boden steht | soldat l +lampe | du r leder haube muede
> Laternen im Gras, wie an einem Sommerfest. Drei Maschinen sind zurück. Die Mechaniker der vierten stehen auf ihrem Platz und lassen die Lampe an.
{wenn fe_sieg}> Du hast einen abgeschossen. Du sagst es niemandem, und als es Tage später jemand in die Liste einträgt, siehst du weg.
:blatt
@ wald | eindecker 66 76 s120 boden steht kaputt n-30 | du l +propeller
> Am Morgen fährst du hinaus. Die einen sagen, ein Engländer war es. Die anderen sagen, die eigene Flak. Und einer sagt leise: der Takt. Dann haben ihn die eigenen Kugeln umgebracht.
> Im Gras liegt ein Propellerblatt, wie abgesägt.
{wenn immelmann_blatt}> Du musst niemanden fragen. Du hast gesehen, was zuerst gebrochen ist.
{wenn takt_schief}> Im Winter hast du selbst einen Propeller zerschossen, im Schuppen, mit beiden Füßen auf dem Boden. Die Bruchstelle sah genauso aus.
{wenn takt_gut}> Im Winter haben sie dir ihre Maschinen vor den Schuppen gestellt, damit du den Takt prüfst. Immelmanns war nicht dabei. Er hatte seine eigenen Leute.
?? Dieselbe Maschine fliegt ihr alle. Was machst du mit dem Blatt?
? Es dem Kommandeur zeigen. {takt_gemeldet, wissen +1}
?> Er fährt mit dem Daumen über die glatte Kante. Am nächsten Tag lässt er an allen Maschinen den Takt der Gewehre neu einstellen. Einen Grund nennt er nicht.
{wenn immelmann_blatt}?> Deine Aussage schreibt niemand mit. Er bedankt sich dafür, dass du müde warst und dich im Dämmerlicht leicht getäuscht haben kannst.
? Es liegen lassen. Niemand will das hören. {takt_verschwiegen, ruf_truppe +1}
?> In der Zeitung steht, kein Gegner habe ihn je besiegt. Das stimmt vielleicht sogar.
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Max Immelmann fiel am 18. Juni 1916 gegen Viertel vor zehn am Abend bei Lens, nach einem Kampf mit englischen Zweisitzern der 25. Squadron. Die Engländer schrieben den Sieg der Besatzung McCubbin und Waller zu. Auf deutscher Seite war von der eigenen Flak die Rede und davon, dass sein Gewehr den Propeller zerschossen habe, wie schon am 31. Mai. Geklärt ist es nicht. Hannes, sein Flug und das Blatt im Gras sind erfunden.
` },
/* Erst der Unterricht und der 17. September (marcoing), dann der 28. Oktober und die Tafel (boelcke) */
{ id: 'marcoing', ort: 'Bertincourt', art: 'fest', zeit: '1916-09-17', bei: 'eind', t: `
# Boelckes Schule
@ messe | boelcke l zeigt | tafel 50 62 s110 | flieger r hinten barhaupt | du mr hinten
> Hauptmann Boelcke stellt eine Jagdstaffel zusammen und sucht selbst aus, wer hineinkommt. In Douai hat er dir beim Landen zugesehen und nur gefragt, ob du gut schläfst.
> Zwei Wochen lang darf keiner von euch an die Front. Ihr sitzt im Kreis, und er zeichnet mit Kreide auf ein Brett.
boelcke: Die Sonne im Rücken. Nah heran, dann erst schießen. Den Gegner nie aus den Augen lassen. Und drüben: den Rückweg nicht vergessen.
> Gestern sind die neuen Albatros gekommen, mit zwei Gewehren statt einem. Heute ist der 17. September, und er nimmt euch zum ersten Mal mit.
@ flugplatz | doppel 60 62 s120 boden steht | boelcke l haube | du r leder haube
boelcke: Wir greifen zusammen an. Wer allein losfliegt, fliegt danach woanders.
! marcoing
:heim
@ messe abend +glaeser | boelcke l barhaupt | flieger ml lacht barhaupt | du r barhaupt
{wenn marcoing_sieg}{dann siege +1, gemeldet +1, orden +1, nerven +1}
{wenn !marcoing_sieg & !zu_frueh}{dann ruf_truppe +1}
{wenn zu_frueh}{dann ruf_truppe -1}
> Alle sieben sind zurück. Boelcke hat euch in der Luft gezählt und zählt euch am Tisch noch einmal.
{wenn zu_frueh}boelcke: Sie waren vor mir unten, Wieland.
{wenn zu_frueh}> Mehr sagt er nicht. Es wird still am Tisch, und jemand schiebt sehr langsam seinen Stuhl zurück.
{wenn !zu_frueh & hier.platz_gehalten}boelcke: Sie haben gewartet. Das ist das Schwerste daran.
{wenn hier.zuweit}boelcke: Auf dreihundert Meter schießt man, um sich Mut zu machen.
{wenn !marcoing_sieg}> Einer von den Neuen, ein Freiherr aus Schlesien, hat seinen ersten abgeschossen. Er will sich in Berlin einen kleinen silbernen Becher bestellen und das Datum eingravieren lassen. Er redet davon wie ein Junge.
{wenn !marcoing_sieg}-> nachwort
> Einer von den Neuen, ein Freiherr aus Schlesien, hat heute auch seinen ersten abgeschossen. Er will sich in Berlin einen kleinen silbernen Becher bestellen, mit Datum. Er fragt, ob er für dich einen mitbestellen soll.
?? Willst du auch einen Becher?
? Ja. Mit dem Datum von heute. {becher #becher}
?> Er kommt nach drei Wochen mit der Feldpost, in Holzwolle. Zwei Fingerbreit hoch. Du trinkst nie daraus.
? Nein. Du weißt das Datum auch so. {nerven -1}
?> Er sieht dich an, als hättest du einen Witz gemacht, den er nicht versteht. In den nächsten Wochen bestellt er noch fünf.
-> nachwort
:not
@ land | doppel 64 66 s120 boden steht kaputt | bauer l | du r leder haube
> Ein Stoppelfeld, drei Kühe, ein Bauer, der kein Deutsch spricht und dir trotzdem ein Glas Milch bringt. Am Abend holt dich ein Lastwagen. Boelcke steht an der Straße und hat eine Laterne in der Hand.
boelcke: Sieben. Gut.
{wenn marcoing_sieg}{dann siege +1, gemeldet +1, orden +1}
{wenn marcoing_sieg}> Erst dann gratuliert er dir. In dieser Reihenfolge.
-> nachwort
:bruch
{dann nerven +1}
@ land | bruch 60 80 s100 | soldat l | du mr verband muede
> Du wachst auf einer Trage auf. Jemand hat dir die Haube vom Kopf geschnitten, und jemand anderes sagt, dass sechs zurück sind.
{wenn marcoing_sieg}{dann siege +1, gemeldet +1}
{wenn zu_frueh}> Am nächsten Morgen kommt Boelcke. Er fragt nicht, warum du allein losgeflogen bist. Er rückt nur dein Kissen gerade.
{wenn !zu_frueh}> Am nächsten Morgen kommt Boelcke und bringt dir Schokolade. Er sagt, du sollst schnell gesund werden, er habe nur sieben Maschinen und sechs Dickköpfe.
-> nachwort
:gefangen
@ front | tommy l | du mr leder haube muede | tommy r
> Du hast den letzten noch erwischen wollen. Er war schon über den Gräben. Du auch.
{wenn marcoing_sieg}{dann siege +1}
{dann nerven +1, nach gefa}
> Der Rückweg, hat er gesagt. Es war der einzige Satz, den er zweimal unterstrichen hat.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Am 17. September 1916 führte Boelcke fünf Schüler seiner Jagdstaffel 2 zum ersten Mal geschlossen an die Front. Über Marcoing trafen sie auf vierzehn englische Maschinen: acht mit Bomben, sechs als Schutz. Boelcke ließ sie werfen und griff dann erst an. Manfred von Richthofen errang seinen ersten bestätigten Luftsieg und bestellte sich danach wirklich einen silbernen Becher. Boelckes Regeln sind überliefert. Der siebte Mann ist erfunden, und was Boelcke hier sagt, auch, bis auf den Sinn der Regeln.
` },
{ id: 'boelcke', art: 'fest', zeit: '1916-10-29..1916-11-06', bei: 'eind', t: `
@ messe nacht | tafel 40 66 s130 | flieger r hinten barhaupt | du ml hinten barhaupt
> Am 28. Oktober ist Boelcke gefallen. Kein Engländer hat ihn getroffen. In der Luft hat ihn die Maschine eines Freundes gestreift, nicht stärker, als man an einer Tür hängen bleibt. Er hatte es eilig und war nicht angeschnallt.
> Der Freund heißt Böhme. Man hat ihm die Pistole weggenommen und lässt ihn nicht allein.
> In der Messe steht noch das Brett mit Boelckes Kreideschrift.
?? Morgen wird aufgeräumt. Was nimmst du von ihm mit?
? Das Brett mit seiner Kreideschrift. {boelcke_regeln #kreidetafel}
?> Du trägst es vorsichtig hinaus, damit die Kreide nicht verwischt. Den doppelten Strich unter „Rückweg“ sieht man noch lange.
? Die Regeln. Du lernst sie auswendig. {boelcke_regeln}
?> Es sind acht. Du sagst sie vor jedem Start auf, wie andere das Vaterunser.
` },
/* Vorführung (lehrw) und erster Luftkampf (eind) */
{ id: 'vorf_douai', ort: 'Douai', art: 'fest', zeit: '1915-05-28..1915-06-25', bei: 'lehrw', t: `
# Vorführung
@ flugplatz | eindecker 62 62 s130 boden steht | offizier l kinn | major ml verschraenkt | du r leder haube
> Im Gras von Douai steht Fokkers neuer Eindecker, und vor dem Sitz ist ein Maschinengewehr festgeschraubt. Es zeigt genau auf den eigenen Propeller. Die Offiziere gehen darum herum wie um ein Pferd, das man ihnen zu billig anbietet.
major: Und der Propeller?
held: Bleibt ganz, Herr Major. Eine Nocke am Motor zieht den Abzug, und zwar immer dann, wenn kein Blatt vor dem Lauf ist.
major: Das hat uns schon einmal einer erzählt.
> Auf der Wiese hinter der Straße haben sie drei alte Tragflächen ausgelegt und einen Kreis aus Kalk darum gezogen. Die Herren stellen sich dicht daneben, damit ihnen nichts entgeht.
! douai
:schuss
{dann schuld +1, nerven +1, ruf_presse +1}
@ land | farman 66 74 s120 boden steht kaputt | major l zeigt | du mr leder barhaupt
> Am Nachmittag fahren sie dich im Auto hinaus. Zwei Mann. Auf dem Zeichenbrett ist der Bahnhof von Hénin fast fertig, nur das Dach fehlt noch.
major (froh): Wir nehmen Ihre Maschine. So viele, wie das Werk bauen kann.
> Du bist Zivilist. Im Formular gibt es dafür kein Feld, also trägt der Schreiber den Abschuss bei der Flak ein.
-> nachwort
:nicht
@ flugplatz | major l verschraenkt | offizier ml | du r leder haube
major: Sie hatten ihn. Wir haben es alle gesehen.
held: Ich verkaufe das Gewehr, Herr Major. Ich bin Zivilist.
major: Das lässt sich ändern.
> Drei Tage später steigt ein Leutnant in dieselbe Maschine. Er kommt nach einer halben Stunde zurück und sagt, es sei ganz leicht gewesen. Er sagt es zweimal.
-> nachwort
:fort
@ flugplatz | major l verschraenkt | offizier ml | du r leder haube
{wenn hier.gefeuert}> Er ist davongekommen, mit Löchern. Die Herren haben es durch ihre Gläser verfolgt und sind höflich.
{wenn hier.gefeuert}held: Das Gewehr war es nicht, Herr Major. Das war ich.
{wenn !hier.gefeuert}> Der Franzose ist fort, bevor du an ihm dran warst. Die Herren klappen ihre Gläser zu.
major: Wir haben genug gesehen. Lassen Sie die Maschine hier.
-> nachwort
:bruch
{dann nerven +1}
@ flugplatz | bruch 58 80 s100 | major l | du mr verband
major: Der Propeller ist hin.
held: Aber nicht vom Gewehr, Herr Major.
> Er lacht als Einziger. Am Abend bestellen sie vier Stück.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Anthony Fokker führte sein gesteuertes Maschinengewehr im Mai 1915 in Döberitz und danach an der Front vor. In seinen Erinnerungen von 1931 erzählt er, er habe dabei einen französischen Zweisitzer vor dem Gewehr gehabt, sei umgekehrt und habe gesagt, das sollten sie selbst erledigen. Ob es so war, weiß nur er. Dass Zuschauer vor Querschlägern davonliefen, steht auch dort. Hannes und sein Flug sind erfunden.
` },
{ id: 'eindecker', ort: 'Douai', art: 'fest', zeit: '1915-08-20..1915-11-20', bei: 'eind', t: `
# Der Eindecker
@ flugplatz | eindecker 60 64 s130 boden steht | [otto.kennt ? otto | unteroffizier] l | du r leder haube
> In Douai gibt es nur eine Handvoll Eindecker, und sie sind so geheim, dass du damit nicht über die Front darfst. Fällt einer drüben herunter, bauen die anderen ihn nach.
> Dafür kommen die Engländer zu euch. Jeden Morgen fotografiert einer die Bahn zwischen Lens und Hénin, um dieselbe Zeit, auf derselben Strecke. Die Flieger in der Messe haben ein Wort für diese Maschinen. Sie sagen: kaltes Fleisch.
{wenn werk_schuss}> Du hast schon einmal einen heruntergeholt, damals ohne Uniform. Es steht nirgends. Also gilt das heute als dein erstes Mal.
{wenn werk_nicht}> Vor ein paar Monaten hast du abgedreht. Damals warst du Zivilist.
{wenn otto.kennt}otto: Er sieht nach vorn und nach unten. Nach hinten sieht er nicht. Machen Sie es kurz, das ist für beide besser.
{wenn !otto.kennt}unteroffizier: Er sieht nach vorn und nach unten. Nach hinten sieht er nicht. Machen Sie es kurz, das ist für beide besser.
! eindecker
:neben
{dann siege +1, gemeldet +1, orden +1}
@ land | brite 68 70 s130 boden steht kaputt | tommy l sitzt wunde | du mr leder haube
> Du läufst mit der Pistole in der Hand über das Feld und weißt nicht, was du damit willst. Der Pilot sitzt im Gras und hält sich den linken Arm. Sein Beobachter sucht im Klee nach seiner Brille. Sie sind so alt wie du.
> Du kannst kein Wort Englisch. Du sagst: Bonjour. Der mit dem Arm fängt an zu lachen, und dann wird er weiß im Gesicht.
?? In ein paar Minuten ist die Infanterie da. Was tust du?
? Ihm mit deinem Schal den Arm abbinden und auf das Lazarettauto warten. {gegner_hand, nerven -1, folge dose_drueben 1915-12-10..1916-05-20}
?> Es dauert eine Stunde. Er gibt dir eine Zigarette, du gibst ihm Feuer. Zum Abschied streckt er dir die Hand hin, die gute, und du nimmst sie.
? Die Papiere und die Fotoplatten einsammeln. Dafür haben sie dich hergeschickt. {ruf_truppe +1, wissen +1}
?> Auf den Platten ist der Bahnhof von Lens, zwölfmal. Als du aufsiehst, haben sie den Mann schon weggetragen.
-> nachwort
:grab
{dann siege +1, gemeldet +1, orden +1, nerven +2}
@ land | brite 66 72 s120 boden steht kaputt n-30 | du l kniet barhaupt | soldat r weit
> Du bist vor allen anderen da. Es riecht nach Benzin und nach Klee. Zwei Mann, und keinem ist mehr zu helfen.
> Dem einen steckt ein Brief in der Jacke, adressiert, frankiert, nicht zugeklebt. An eine Miss Ellen Price in Hereford.
?? Was machst du mit dem Brief?
? Ihn in eine Blechdose stecken und in der Nacht über ihrem Flugplatz abwerfen. {brief_drueben, nerven -1, ruf_truppe -1}
?> Du darfst nicht über die Front. Du fliegst in einem alten Zweisitzer, und wer am Platz die Startzeiten aufschreibt, hat an dem Abend gerade seinen Bleistift verlegt.
? Ihn beim Stab abgeben, wie es Vorschrift ist. {brief_stab}
?> Ein Dolmetscher liest ihn durch, unterstreicht nichts und heftet ihn ab.
-> nachwort
:heim
{dann siege +1, gemeldet +1, orden +1}
@ flugplatz +zaun | offizier l lacht reicht | eindecker 62 66 s110 boden steht | du mr leder haube
> Sie heben dich aus dem Sitz, bevor der Propeller steht. Einer hat einen Fotoapparat. Du sollst dich noch einmal hineinsetzen und nach oben sehen, als käme gerade einer.
offizier: Gemeldet ist es schon. Sauber gemacht, Wieland. Wie war es?
held: Kurz.
> Am Nachmittag sagt jemand, der eine habe noch gelebt. Am Abend sagt jemand, nein.
-> nachwort
:entkommen
{dann nerven +1}
@ flugplatz | eindecker 60 64 s120 boden steht | [otto.kennt ? otto | unteroffizier] l verschraenkt | du r leder haube
> „Luftkampf ohne Ergebnis“, schreibst du. Das Formular hat dafür eine eigene Zeile, sie ist die längste.
{wenn otto.kennt}otto: Morgen um dieselbe Zeit kommt er wieder. Oder sein Bruder.
{wenn !otto.kennt}unteroffizier: Morgen um dieselbe Zeit kommt er wieder. Oder sein Bruder.
> Er kommt nicht wieder. Von jetzt an kommen sie zu dritt.
-> nachwort
:not
{dann nerven +1}
@ land | eindecker 64 66 s130 boden steht kaputt | bauer l +stock | du r leder haube
{wenn erster_sieg}{dann siege +1, gemeldet +1}
{wenn erster_sieg}> Du hast ihn heruntergeholt, und dann hat dich dein eigener Motor heruntergeholt. Zwischen euch liegen zwei Kilometer Rüben. Bis du drüben ankommst, haben sie ihn schon fortgebracht.
{wenn !erster_sieg}> Der Bauer geht einmal um die Maschine und zählt die Löcher, auf Französisch, laut. Bei elf hört er auf und bietet dir einen Apfel an.
-> nachwort
:bruch
{dann nerven +1}
@ land | bruch 60 80 s100 | soldat l | du mr verband
{wenn erster_sieg}{dann siege +1, gemeldet +1}
> Aus deiner Maschine bauen sie zwei Tage später die Teile aus, die noch gerade sind. Das Gewehr nehmen sie zuerst. Es wird bewacht, bis ein Offizier unterschrieben hat. Dich hat keiner bewacht.
{wenn erster_sieg}> Den Engländer hast du trotzdem. Man trägt ihn dir ins Lazarett nach, auf einem Durchschlag.
-> nachwort
:gefangen
@ graben | tommy l nah | du mr nah leder haube muede | englaender r schirm
{wenn erster_sieg}{dann siege +1}
{dann eindecker_drueben, nerven +1, nach gefa}
> Sie sehen dich kaum an. Sie sehen das Gewehr an, dann den Propeller, dann die kleine Stange dazwischen. Einer holt einen Offizier, der Offizier holt einen Fotografen.
englaender: Well, well. So that's how it's done.
> Du verstehst die Wörter nicht, aber du verstehst den Satz.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Ab dem Sommer 1915 schossen die Fokker-Eindecker als Erste durch den laufenden Propeller. Sie durften nicht über die feindlichen Linien, damit die Steuerung nicht in fremde Hände fiel; im April 1916 geschah es doch. Die B.E.2c flog so ruhig, dass sie sich kaum wehren konnte, und der Beobachter saß vorn mitten zwischen den Drähten. Max Immelmann landete am 1. August 1915 neben seinem ersten Gegner und ließ ihn ins Lazarett bringen. Hannes, sein Gegner und der Brief sind erfunden.
` },
{ id: 'dose_drueben', art: 'folge', zeit: '1915-12-10..1916-05-20', bei: 'eind', wenn: 'gegner_hand', t: `
@ flugplatz | kiste 46 80 s40 | soldat l kniet | [otto.kennt ? otto | unteroffizier] ml | du r leder haube
> Ein Engländer fliegt einmal quer über den Platz, sehr hoch, und wirft etwas ab. Alle liegen flach. Es ist eine Keksdose mit einem roten Band.
> Darin sind vierzig Zigaretten, dein Schal, gewaschen, und ein Zettel.
~ Der Arm ist dran. Er schreibt aus Hannover, dass der Pudding dort furchtbar ist. Seine Mutter dankt. Seine Staffel auch.
{wenn otto.kennt}otto: Und morgen schießen Sie wieder auf die.
{wenn !otto.kennt}unteroffizier: Und morgen schießen Sie wieder auf die.
held: Ja.
> Ihr raucht die Zigaretten zu fünft. Sie sind besser als eure, und das ärgert alle.
` },
{ id: 'lohmann', art: 'fest', zeit: '1916-08..1916-12', bei: 'jagd1', rolle: { neuling: 'neu: lohmann' }, dann: 'trifft neuling', t: `
@ flugplatz | neuling l froh leder haube | du r leder haube | doppel 58 66 s90 boden steht
> Der Neue heißt Lohmann, ist siebzehn und hat beim ersten Einsatz mitgeschossen. Ein Engländer ist gefallen. Du weißt, dass es dein Treffer war. Lohmann weiß es nicht.
neuling: War ich das? Habe ich den?
? „Der gehört dir, Lohmann.“ {sieg_verschenkt ~otto, lohmann.bez +3, lohmann.schuld +2} -> gib
? Den Sieg für dich eintragen lassen. {sieg_behalten ~lohmann, siege +1, gemeldet +1, lohmann.bez -2}
?> „Ach so“, sagt er. Dann hilft er den Mechanikern beim Putzen, bis es dunkel ist.
-> ende
:gib
@ zelt nacht +tisch | neuling m +pinsel froh
> Er schreibt noch am selben Abend nach Hause. Du siehst durch die Zeltplane, wie er das Wort „ich“ unterstreicht.
` },
{ id: 'blech', zeit: '1916-05..1916-12', bei: 'jagd1', wenn: 'siege >= 1', t: `
@ front nacht | brite 66 74 s130 boden steht kaputt n-30 r14 | du l kniet weit
> Ohne Beweis wird dir kein Luftsieg anerkannt. Du kriechst nachts zu dem Wrack und schneidest das Blech mit der Nummer heraus. Der Pilot sitzt noch darin.
?? Mit dem Blech ist der Sieg deiner. Was tust du?
? Ihm die Augen schließen und das Blech mitnehmen. {nummernblech #nummernblech, nerven +1}
?> Auf dem Rückweg drückt die Kante gegen deine Rippen. Der Sieg wird anerkannt, mit Datum und Stempel.
? Das Blech dalassen und zurückkriechen. Dann zählt er nicht. {gemeldet +1}
?> In der Liste steht: nicht bestätigt. Drüben werden sie ihn noch eine Weile vermisst nennen.
` },
{ id: 'judenzaehlung', art: 'fest', zeit: '1916-11-01..1916-11-10', wenn: 'jonas.lebt & !bei.haft', t: `
= formular
@ amt +schreibtisch | offizier l zeigt | du mr +pinsel barhaupt
> Das Kriegsministerium will wissen, wie viele Juden an der Front stehen. Es heißt, sie drückten sich. Du hast eine saubere Handschrift, also legt man dir die Liste hin. Auf deiner Seite steht ein Name, den du kennst: Herzfeld, Jonas.
?? Was machst du mit der Liste?
? Ausfüllen, wie befohlen. {judenzaehlung ~egon #liste, jonas.bez -2, wissen +1}
?> Du schreibst seinen Namen so sauber wie die anderen. Das Ergebnis der Zählung wird nie veröffentlicht. Es passt nicht zu dem, was sie beweisen wollten.
? Die Liste leer zurückgeben. {zaehlung_verweigert ~egon, jonas.bez +2, jonas.schuld +1}
?> Der Schreiber fragt, ob du krank bist. Dann legt er sie dem Nächsten hin, und der hat auch eine saubere Handschrift.
` },
{ id: 'jonas_feldpost', zeit: '1915-05..1916-12', wenn: 'jonas.lebt & !bei.haft', t: `
= brief
@ flugplatz | jonas ml froh leder haube | doppel 70 66 s110 boden steht
~ Ich fliege jetzt selbst. Beim Vater hängt mein Bild im Wartezimmer, zwischen den Zeugnissen. Er sagt, jetzt kann niemand mehr etwas gegen uns sagen.
~ Dein Jonas
?? Du hast eine halbe Stunde, bis die Feldpost geht. Was schreibst du ihm?
? Einen langen Brief, sechs Seiten. {jonas.bez +1}
?> Auf Seite vier erklärst du ihm, wie man den Wind an den Kühen abliest. Auf Seite sechs bittest du ihn, niemandem etwas zu beweisen.
? Eine Karte: „Pass auf dich auf.“ {brief_kurz}
?> Es passt alles darauf. Erst als die Post fort ist, fällt dir ein, was gefehlt hat.
` },
/* Zu Fuß. Belegt sind der Tag und der Verlust der drei Zweisitzer (siehe src/k2/boden/20-niemandsland.js), alles andere steht im Nachwort der Szene. */
/* Hinter dem Wäldchen (montf), Nach Kompass (seef), Der dritte Zylinder (seej), Dem Fluss nach (kag), Der Riese (ries) */
{ id: 'bergung', ort: 'Tahure', art: 'fest', zeit: '1915-02-18..1915-02-28', bei: 'montf', t: `
# Hinter dem Wäldchen
@ land nacht regen | doppel 62 70 s120 boden steht kaputt | du l kittel +schluessel | flieger r muede leder haube
> Februar 1915, in der Champagne. Gestern Mittag ist der Pilot, dessen Maschine du wartest, hinter einem Wäldchen bei Tahure notgelandet, tausend Meter vor den französischen Gräben. Sein Beobachter ist mit einem Streifschuss ins Lazarett gefahren. Die Kamera steht noch im Rumpf.
> Du hast die ganze Nacht geschraubt, unter einer Zeltbahn, mit der Taschenlampe zwischen den Zähnen. Der Boden ist Kreide und klebt wie Teig. Im Tank ist ein Loch, darin steckt jetzt ein Holzpfropfen. Der Motor läuft.
> Bald wird es hell. Dann sieht man euch von drüben.
flieger (muede): Ich kann nicht, Wieland. Ich sehe den Graben da vorn und kann nicht. Flieg du.
held: Ich bin Monteur.
flieger: Das weiß die Maschine nicht.
! bergung
:heim
{wenn hier.junge_mit & hier.platten_mit}-> beides
{wenn hier.junge_mit}-> junge
@ zelt | offizier l +brief | du mr kittel barhaupt
> Der Hauptmann hält die Platten gegen das Licht, eine nach der anderen. Am Nachmittag schießt die eigene Artillerie, und man hört bis hierher, dass sie jetzt weiß, wohin.
@ dorf regen | lkw 50 78 s110 | sani l | du r kittel barhaupt
> Der Wagen mit Mertens kommt um ein Uhr. Du hilfst beim Ausladen. Er lebt. Das Bein hat nicht so lange gewartet.
mertens (muede): Haben die Bilder was genützt?
? „Ja.“ {nerven +1}
?> Er denkt darüber nach. „Dann ist es ja gut“, sagt er und meint es auch noch so.
? „Ich weiß es nicht.“ {wissen +1}
?> „Sagen Sie es mir, wenn Sie es wissen“, sagt er. Du hast es ihm nie gesagt, weil es dir auch keiner gesagt hat.
-> nachwort
:junge
@ lazarett | arzt l | mertens m liegt | du r kittel barhaupt
arzt: Eine Stunde später, und ich hätte nur noch sägen können.
mertens (froh): Ich habe heute als Erster die Sonne gesehen. Vor allen in Köln. Das glaubt mir keiner.
@ zelt | offizier l zorn | du mr kittel barhaupt
> Dem Hauptmann ist es gleich, wer die Sonne gesehen hat.
offizier (zorn): Achtzehn Platten, Wieland. Die liegen jetzt hinter einem Wäldchen im Dreck. Wissen Sie, was die wert sind?
? „Nein, Herr Hauptmann. Was ist ein Bein wert?“ {ruf_truppe +1}
?> Er sieht dich lange an. Du bekommst drei Tage Arrest, und am ersten Abend steht eine Flasche Rotwein vor der Tür. Es ist die Marke, die der Hauptmann trinkt.
? „Jawohl. Ich hole sie heute Nacht.“ {motor +1, nerven +1, platten_geholt}
?> Du gehst zu Fuß, mit einem Krankenträger, der den Weg kennt. Drei Platten sind heil. Auf der dritten sieht man die Batterie, die auf euch geschossen hat.
-> nachwort
:beides
{dann ruf_truppe +1}
@ lazarett | arzt l | mertens m liegt | du r kittel barhaupt +kamera
> Es dauert eine Weile, bis man ihn von der Kamera löst. Er hat sie den ganzen Weg mit beiden Armen festgehalten.
mertens (froh): Mir hat einer gesagt, die ist mehr wert als ich. Da hab ich aufgepasst.
arzt: Eine Stunde später, und ich hätte nur noch sägen können.
> Der Hauptmann schreibt ins Dienstbuch, die Maschine sei überladen gewesen. Dann streicht er es wieder durch.
-> nachwort
:graben
{dann nerven +1}
@ land rauch | bruch 58 80 s110 | flieger l | du mr verband muede
> Die Maschine steht mit der Nase im eigenen Graben. Elf Stunden Arbeit, und dann vierzig Meter zu wenig Acker.
{wenn hier.junge_mit}> Mertens liegt schon wieder auf der Trage. „Beinahe“, sagt er. Der Wagen bringt ihn weg, und das Bein hält gerade so lange.
flieger: Ich hätte es auch nicht geschafft.
> Er sagt es, damit es dir besser geht. Ein bisschen hilft es.
-> nachwort
:bruch
{dann nerven +1}
@ land rauch | bruch 58 80 s110 | sani l | du mr verband muede
{wenn hier.junge_mit}> Mertens ist weich gefallen, nämlich auf dich. Die Sanitäter ziehen euch auseinander und fragen, wer von euch beiden der Verwundete ist.
{wenn !hier.junge_mit}> Zwei Sanitäter ziehen dich heraus. Die Kamera ist heil. Der Hauptmann kommt selbst, um sie abzuholen.
:nachwort
= druck
# Was davon stimmt
> Die Winterschlacht in der Champagne dauerte vom 16. Februar bis zum 20. März 1915. Gekämpft wurde auf nassem Kreideboden um ein paar Hügel zwischen Perthes und Beauséjour, und verschoben wurde die Front dabei kaum. Flugzeuge, die zwischen Front und Artillerie notgelandet waren, holte man oft bei Nacht heraus. Dass ein Verwundeter mitflog, war 1915 eine seltene Ausnahme. Mertens, die Platten und dieser Flug sind erfunden.
` },
{ id: 'kompass', art: 'fest', zeit: '1915-04-06..1915-05-28', bei: 'seef', t: `
# Nach Kompass
@ hafen | see 50 72 s110 boden steht | carstens l leder haube +brief | du r leder haube
{wenn egon.kennt}> Frühjahr 1915. Egon von Rathen kann Pferde zählen, aber keine Wellen. Für die weiten Flüge gibt man dir Obermaat Carstens mit. Er kommt von der Insel Föhr und ist auf einem Krabbenkutter groß geworden.
{wenn !egon.kennt}> Frühjahr 1915. Für die weiten Flüge gibt man dir Obermaat Carstens mit. Er kommt von der Insel Föhr und ist auf einem Krabbenkutter groß geworden.
carstens: Hier sind wir. Und hier liegt ein holländisches Feuerschiff. Dazwischen sind fünfzig Kilometer Wasser, zwei Tonnen und kein einziges Wirtshaus.
held: Und was machen wir dort?
carstens: Finden. Mehr nicht. Wer das Schiff findet, findet auch zurück. Erst danach schicken sie Sie dahin, wo einer schießt.
> Funk habt ihr keinen. Ihr habt einen Kompass, eine Uhr, eine Karte und im Korb die Brieftaube Hindenburg.
! kompass
:heim
@ hafen abend | offizier l +brief | carstens ml lacht leder barhaupt | du r leder barhaupt
> Ihr seid zwei Stunden überfällig. An der Mole steht der Kapitänleutnant mit der Uhr in der Hand und tut, als stünde er immer dort.
{wenn hier.genau >= 2}carstens (froh): Auf den Strich, Herr Kapitänleutnant. Beide Male. Ich habe es mit Tinte eingetragen.
{wenn hier.genau < 2}carstens: Wir haben es gefunden, Herr Kapitänleutnant. Es lag nur nicht da, wo wir zuerst waren.
offizier: Und die zwei Stunden?
held: Die waren wir auf dem Wasser. Obendrauf.
> Er sieht deine schwarzen Hände an, dann den Motor. Dann zieht er seine Handschuhe aus und gibt sie dir. Er sagt nichts dazu, und du sollst offenbar auch nichts sagen.
-> nachwort
:taube
@ meer abend | see 56 62 s150 | carstens l nah muede leder haube | du r nah leder haube
> Danach gibt es nichts mehr zu tun als zu schöpfen. Carstens erzählt von Föhr, vom Walfang und von seiner Frau, und nach der dritten Stunde von allen dreien gleichzeitig.
{wenn hier.genau >= 2}> Nach fünf Stunden kommt ein Torpedoboot, genau auf euch zu. Das Kreuz auf der Karte war auf eine halbe Meile richtig.
{wenn hier.genau < 2}> Nach elf Stunden kommt ein Torpedoboot. Es hat euch sechs davon dort gesucht, wo auf der Karte das Kreuz war.
@ hafen nacht | matrose l +lampe | carstens mr leder barhaupt | du r leder barhaupt
> Im Taubenschlag sitzt Hindenburg mit dickem Hals und tut, als wäre nichts gewesen.
matrose: Er war erst in Ostende. Da haben sie ihn weitergeschickt.
-> nachwort
:schiff
% holland 3, trawler 1 kann.gefangen
:holland
@ meer | schiff 66 60 s130 | matrose l weit | carstens ml leder haube | du r leder haube
> Das Schiff dreht bei. Am Heck steht in weißen Buchstaben „Vlissingen“. Der Kapitän beugt sich über die Reling und sieht erst das Kreuz auf eurem Flügel an und dann, sehr lange, den Himmel.
fremder: Ik heb niemand gezien.
> Holland ist neutral. Eigentlich müsste er euch mitnehmen, und ihr säßet dort bis zum Ende des Krieges hinter Draht. Stattdessen lässt er eine Kanne Kaffee am Seil herunter und schleppt euch bis vor die Küste. Dann wirft er die Leine los und fährt weiter. Er hat ja niemanden gesehen.
-> nachwort
:trawler
{dann nerven +1, nach gefa}
@ meer | boot 58 60 s120 | tommy l +gewehr | carstens mr leder barhaupt | du r leder barhaupt
> Erst auf hundert Meter siehst du die Flagge und die kleine Kanone am Bug. Es ist ein Fischdampfer, aber er fischt nicht mehr.
englaender: Morning, gentlemen. Any luck?
> Sie holen euch an Bord. Carstens hat nur eine Bitte: Er möchte den Vogel fliegen lassen. Die Engländer beraten. Dann schreibt der Kapitän selbst etwas auf den Zettel am Bein. „Both well.“ Zwei Tage später weiß man in Zeebrugge, dass ihr lebt.
-> nachwort
:kiel
{dann nerven +1}
@ meer abend | see 58 66 s140 kaputt | carstens l nah muede leder barhaupt | du r nah muede leder barhaupt
> Die Maschine schwimmt auf dem Rücken, und ihr sitzt darauf. Carstens hat Hindenburg losgelassen, bevor er sich selbst festgehalten hat. In der ersten Stunde redet ihr. In der vierten zählt ihr abwechselnd bis hundert, damit keiner einschläft.
> Das Torpedoboot kommt kurz vor der Dunkelheit. Der Bootsmann fragt, wer von euch „hundert“ gerufen hat.
-> nachwort
:bruch
{dann nerven +1}
@ hafen regen | matrose l +lampe | carstens ml verband muede | du r verband
> Man holt euch mit dem Bootshaken heraus, einen nach dem anderen, dann den Korb. Der Taubenwart nimmt nur den Korb.
:nachwort
= druck
# Was davon stimmt
> Von der Mole in Zeebrugge aus flog die Marine seit Dezember 1914 mit Schwimmerflugzeugen über die südliche Nordsee, nach Kompass, Uhr und Schaumstreifen. Das holländische Feuerschiff Schouwenbank lag dort als neutraler Punkt auf See. Funk hatten 1915 erst wenige Maschinen, darum flogen Brieftauben mit. Wer mit totem Motor aufs Wasser musste, konnte nur warten, wer ihn zuerst fand. Carstens, die Taube Hindenburg und dieser Flug sind erfunden.
` },
{ id: 'seekampf', art: 'fest', zeit: '1916-09-04..1916-09-28', bei: 'seej', t: `
# Der dritte Zylinder
@ hafen | see 50 72 s110 boden steht | matrose l zeigt | du r leder haube +glas
> September 1916. Seit dem Sommer habt ihr eigene Jagdmaschinen auf Schwimmern. Die Engländer kommen trotzdem und werfen ihre Bomben auf die Mole, hinter der die U-Boote ein- und auslaufen.
> Du sitzt auf einer Kiste und frühstückst. Da läutet am Molenkopf die Glocke.
matrose (ruft): Zwei! Von Norden! Dick wie Milchkannen!
! seekampf
:geborgen
{dann ruf_truppe +1, nerven -1}
@ hafen | ames l barhaupt | doyle ml barhaupt | matrose m weit | du r leder barhaupt
> Auf der Mole stehen vierzig Matrosen und klatschen. Man weiß nicht genau, für wen. Ames, der Pilot, ist aus Norwich und friert. Doyle, der Beobachter, hat schon eine Zigarette.
ames: You fly rather well, you know. For a man in a wardrobe.
doyle (lacht): Er sagt, Sie fliegen gut. Den Rest übersetze ich nicht.
offizier: Sie haben mit einer Maschine, die dem Kaiser gehört, auf offener See gehalten, Wieland. Dafür kann ich Sie einsperren oder vorschlagen.
> Er entscheidet sich für keins von beidem. Bevor man die zwei fortbringt, dreht Ames sich noch einmal um. Seine Frau wird heute Abend ein Telegramm bekommen, sagt Doyle. Darin wird „vermisst“ stehen.
?? Was tust du für die beiden?
? Morgen früh über Dünkirchen fliegen und einen Zettel abwerfen: „Ames und Doyle leben.“ {ames_zettel, ruf_truppe +1}
?> Du gehst auf hundert Meter hinunter. Keiner schießt. Ein Mann hebt die Hülse auf, liest und schwenkt die Mütze. Der Kapitänleutnant erfährt es aus einer englischen Zeitung und streicht dich von einer Liste.
? Den Zettel dem Roten Kreuz mitgeben. {wissen +1}
?> Es geht über die Schweiz und braucht fünf Wochen. In diesen fünf Wochen hat Frau Ames ihr Haus in Norwich zum Vermieten angezeigt.
-> nachwort
:heim
{wenn hier.see_liegen}-> liegen
@ hafen | matrose l | offizier ml +brief | du r leder barhaupt
{wenn hier.mole}> Auf der Mole räumen sie Steine beiseite. Zwei Mann liegen unter einer Plane, und der Obermaat bindet die Ecken fest.
{wenn !hier.mole}> Auf der Mole ist nichts zu sehen als drei neue Krater im Wasser, und die sind schon wieder glatt.
offizier: Weg?
held: Weg, Herr Kapitänleutnant.
> Er schreibt es auf. „Weg“ ist ein kurzes Wort. In die Spalte passt es gerade so.
-> nachwort
:liegen
% gefunden 2, leer 2
:gefunden
@ hafen | matrose l | ames ml barhaupt muede | doyle m barhaupt | du r leder haube
> Nach zwei Stunden läuft das Torpedoboot ein. Unter den Decken sitzen zwei Männer. Einer hebt den Arm, genau so, wie er es auf dem sinkenden Rumpf getan hat. Du bist nicht sicher, ob es ein Gruß ist.
-> nachwort
:leer
{dann nerven +2, schuld +1}
@ hafen regen | matrose l +hut | du mr leder barhaupt
> Das Torpedoboot findet einen Schwimmer, einen Ölfleck und eine Lederkappe. Der Bootsmann legt sie dir hin, denn es ist ja dein Luftsieg. Innen steht mit Tinte ein Name: Ames.
-> nachwort
:not
@ hafen | boot 50 72 s100 | matrose l lacht | du r leder barhaupt
> Ein Boot schleppt dich herein. Der Obermaat steht am Bug und erklärt dir den ganzen Weg, was eine Möwe besser gemacht hätte.
-> nachwort
:bruch
{dann nerven +1}
@ hafen regen | matrose l | du mr verband muede
> Dich holen sie mit dem Haken heraus. Die Maschine holt keiner.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Ab dem Sommer 1916 schützten einsitzige Rumpler-Seeflugzeuge die deutschen Stationen in Zeebrugge und Ostende. Am 31. August 1916 schoss ein Flieger der Station damit eine englische Short ab. Dass Seeflieger neben ihren Gegnern wasserten und sie bargen, kam auf beiden Seiten vor, ebenso Zettel über dem feindlichen Hafen, wer noch lebt. Ames, Doyle und dieser Kampf sind erfunden.
` },
{ id: 'nachtflug', ort: 'Stenay', art: 'fest', zeit: '1916-05-06..1916-05-30', bei: 'kag', t: `
# Dem Fluss nach
@ zelt nacht +tisch | offizier l zeigt +lampe | [egon.kennt ? egon | flieger] ml leder haube | du r leder haube
> Mai 1916. Seit Februar wird um Verdun gekämpft. Alles, was die Franzosen dort brauchen, kommt über eine Straße und eine schmale Bahn.
offizier: Bahnhof Baleycourt, westlich der Stadt. Dort laden sie nachts Granaten aus. Vier Bomben. Kein Licht an Bord. Und wenn Sie heimkommen, schießen Sie Grün, sonst schießen wir.
{wenn egon.kennt}egon: Was steht neben dem Bahnhof?
{wenn !egon.kennt}flieger: Was steht neben dem Bahnhof?
offizier: Auf meiner Karte steht da nichts.
! nachtflug
:heim
{wenn hier.lazarett_getroffen}-> zelte
{wenn hier.bomben_mit}-> mit
{wenn hier.bahnhof_getroffen}-> zuege
@ zelt | offizier l +brief | du mr leder barhaupt
> Vier Löcher in einem Rübenacker. In eurem Bericht werden daraus „Einschläge im Zielraum“, denn ein Rübenacker ist ja auch ein Raum. In der nächsten Nacht fliegen andere.
-> nachwort
:zuege
@ zelt | offizier l +kamera | du mr leder barhaupt
> Am Mittag steht der Rauch noch immer über den Hügeln. Ein Aufklärer bringt ein Bild mit. Wo der Bahnhof war, ist ein Loch. Daneben stehen, sauber in vier Reihen, die Zelte. Mit der Lupe erkennt man das Kreuz.
offizier (froh): Saubere Arbeit. Was sind das für Zelte?
? „Ein Lazarett. Es gehört auf die Karte, Herr Hauptmann.“ {lazarett_karte, wissen +1}
?> Er malt ein kleines Kreuz auf die Karte und bläst die Tinte trocken. Danach fliegt eure Staffel den Bahnhof nicht mehr an. Eine andere Staffel hat eine andere Karte.
? „Zelte eben.“ {nerven +1}
?> Er klebt das Bild ins Buch. Dein Beobachter hat dir zugehört und schraubt sehr langsam seine Feldflasche zu.
-> nachwort
:mit
@ zelt | offizier l +brief | du mr leder barhaupt
offizier: Vier Bomben hin, vier Bomben zurück. Was war?
? „Nebel über dem Ziel.“ {nerven -1}
?> Er schlägt die Zeltbahn zurück. Man sieht jeden Hügel bis Verdun. „Nebel“, schreibt er. [weihnacht_nebel ? Es ist nicht das erste Mal, dass du ihn siehst. | Er hat eine sehr ordentliche Schrift.]
? „Neben dem Bahnhof steht ein Lazarett.“ {lazarett_karte, wissen +1}
?> „Dann muss man eben genauer werfen.“ Zwei Nächte später fliegt eine andere Besatzung hin. Beim Frühstück fragst du, ob sie die Zelte gesehen haben. Einer fragt zurück: Welche Zelte?
-> nachwort
:zelte
{dann nerven +3, schuld +2}
@ flugplatz abend | doppel 64 70 s120 boden steht | [egon.kennt ? egon | flieger] ml leder haube muede | du mr leder haube muede
> Der Motor steht seit einer halben Stunde, und keiner von euch ist ausgestiegen. Der Wart klopft an den Rumpf und fragt, ob jemand verletzt ist.
@ zelt | offizier l +brief | du mr leder barhaupt
offizier: Hier steht, Sie haben getroffen. Was haben Sie getroffen?
? „Zelte. Davor lag ein weißes Kreuz.“ {lazarett_gesagt, folge zelte_zeitung 1916-06-10..1916-10-30}
?> Er legt den Stift hin. „Das können Sie bei Nacht nicht gesehen haben“, sagt er. Es ist kein Vorwurf. Es ist ein Angebot. Du nimmst es nicht an, und er schreibt es trotzdem so auf.
? „Den Zielraum.“ {lazarett_verschwiegen, folge zelte_zeitung 1916-06-10..1916-10-30}
?> Er nickt sofort. Dein Beobachter steht auf und geht hinaus. Zum Essen kommt er nicht.
-> nachwort
:bruch
{dann nerven +1}
@ land nacht | bruch 60 80 s110 | soldat l +lampe | du mr verband muede
> Eine Feldküche findet euch. Der Koch leuchtet erst auf das Kreuz am Rumpf, dann auf euch, und stellt den Kaffee auf den Flügel.
-> nachwort
:drueben
{dann nerven +2, ruf_truppe +1}
@ front nacht | [egon.kennt ? egon | flieger] l muede barhaupt | du mr muede barhaupt
> Es sind drei Kilometer, und ihr braucht zwei Nächte. Am Tag liegt ihr in einem Keller ohne Haus. In der zweiten Nacht fragt euch jemand auf Deutsch nach der Parole. Ihr kennt sie nicht. Dein Beobachter sagt ihm so lange, was er von ihm hält, bis der Posten überzeugt ist.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Vor Verdun lagen 1916 zeitweise vier deutsche Kampfgeschwader. Sie bombardierten Bahnhöfe, Lager und Straßen hinter der Front, bei Tag und immer öfter bei Nacht. In Baleycourt nahmen die Franzosen täglich bis zu zweitausend Verwundete auf, der Schriftsteller Georges Duhamel hat dort operiert. Dass das Lager dicht am Bahnhof lag, war gewollt: Von dort fuhren die Lazarettzüge ab. Das Lazarett im nahen Vadelaincourt wurde im August 1917 wirklich von deutschen Fliegern getroffen. Der Angriff in dieser Szene ist erfunden.
` },
{ id: 'zelte_zeitung', art: 'folge', zeit: '1916-06-10..1916-10-30', bei: 'kag', wenn: 'lazarett_gesagt | lazarett_verschwiegen', t: `
@ messe +tisch | flieger l lacht +glas | [egon.da ? egon | offizier] ml barhaupt +zeitung | du r barhaupt
> In der Messe liegt eine Schweizer Zeitung, zwei Wochen alt. Dein Beobachter hat eine Seite nach außen gefaltet und sie neben deinen Teller gelegt. Sechs Zeilen. „Fliegerangriff auf ein Lazarett bei Verdun.“ Darunter steht eine Zahl.
?? Was machst du mit dem Blatt?
? Die Zahl lesen. {nerven +1, wissen +1}
?> Du liest sie einmal. Danach weißt du sie, und du wirst sie noch wissen, wenn du die Namen der Bahnhöfe längst vergessen hast.
? Den Teller daraufstellen. {nerven +2}
?> Der Teller hat einen nassen Rand. Als du aufstehst, klebt das Blatt daran, mit der Zahl nach oben.
` },
{ id: 'riese', ort: 'Alt-Auz', art: 'fest', zeit: '1916-08-08..1916-08-30', bei: 'ries', t: `
# Der Riese
@ flugplatz nacht | gotha 62 62 s190 boden steht | krahl l +kanne | offizier ml | du r leder haube
> August 1916, in Kurland. Das Riesenflugzeug ist so breit wie ein Mietshaus und hat drei Motoren. In den Gondeln zwischen den Flügeln sitzt die ganze Nacht je ein Wart neben seinem Motor und hört zu. Reden kann man bei dem Lärm nicht. Darum gibt es eine Glocke und Zettel.
krahl (froh): Einmal Glocke heißt: gut. Zweimal heißt: nicht gut. Dreimal habe ich noch nie gebraucht, Herr Wieland.
offizier: Bahnhof Schlok, hinter der russischen Front. Acht Bomben. Es ist unser erster Einsatz mit dem Ding. Bringen Sie es bitte wieder mit.
! riese
:heim
{wenn hier.schlok}> Drei Tage lang fährt durch Schlok kein Zug. Am vierten fährt wieder einer.
{wenn !hier.schlok}> Von den acht Bomben sind die meisten im Fluss gelandet. In Schlok gibt es am nächsten Tag vermutlich viel Fisch.
{wenn hier.krahl_haende}-> haende
{wenn hier.motor_flug}-> motor
@ flugplatz abend | krahl l lacht +kanne | du mr leder barhaupt
> Krahl tätschelt den linken Motor wie eine Kuh.
krahl: Man muss sie abkühlen lassen, wenn sie sich aufregen. Meine Frau macht das mit mir auch so.
-> nachwort
:motor
{dann ruf_truppe +1}
@ flugplatz abend | krahl l lacht +flasche | offizier ml | du mr leder barhaupt
> Der Kommandant erzählt es in der Messe, und mit jedem Mal wird der Flügel länger, auf dem du gestanden hast. Krahl erzählt nichts. Er stellt dir ein Bier hin und läutet dreimal mit dem Löffel ans Glas.
krahl: Dreimal. Das ist jetzt Ihres.
-> nachwort
:haende
{dann nerven +1, schuld +1}
@ lazarett | krahl l sitzt verband muede | du mr leder barhaupt
> Krahl hat beide Hände in Verbänden, so dick wie Boxhandschuhe. Der Arzt sagt, sie heilen. Er sagt nicht, wozu man sie danach noch brauchen kann.
krahl: Zehn Minuten oder gar nicht mehr. Das habe ich doch geschrieben, oder?
? „Ja. Ich habe es gelesen.“ {krahl_ehrlich, ruf_truppe +1}
?> Er nickt. „Dann war es wenigstens leserlich“, sagt er. Du bleibst, bis es dunkel ist, und hältst ihm die Zigarette.
? „Man konnte es kaum lesen.“ {krahl_gelogen, nerven +1}
?> Er sieht auf seine Verbände. „Ölfinger“, sagt er. „Tut mir leid.“
-> nachwort
:umkehr
@ flugplatz abend | offizier l | krahl ml lacht | du mr leder barhaupt
> Sieben Mann und acht Bomben sind wieder da. Am Morgen baut Krahl das Lager aus und legt es dem Kommandanten auf den Frühstückstisch. Es ist in drei Teilen.
offizier: Gut. Ich ziehe das Wort „vorsichtig“ zurück.
-> nachwort
:not
{dann nerven +1}
@ land nacht | bruch 60 78 s130 | krahl l +lampe | du mr muede leder haube
> Der Riese steht in einem Haferfeld und ist höher als das Bauernhaus. Der Bauer nimmt die Mütze ab. Dann fragt er, wer den Hafer bezahlt.
-> nachwort
:bruch
{dann nerven +1}
@ land nacht | bruch 60 80 s140 | krahl l +lampe verband | du mr verband muede
> Der Kommandant weiß, was ein Riesenflugzeug kostet. Er rechnet es laut vor, auf dem Weg zum Verbandplatz, Zylinder für Zylinder. Es scheint ihn zu beruhigen.
-> nachwort
:drueben
{dann nerven +2, ruf_truppe +1}
@ land nacht regen birken | krahl l muede +lampe | offizier ml muede | du r muede leder haube
> Zwischen euch und den eigenen Gräben liegt der Tirulsumpf. Man geht ihn in einer Reihe und tritt genau dahin, wo der Vordermann gestanden hat. Krahl geht als Erster. Er hat die Glocke abgeschraubt und mitgenommen. Einmal heißt: gut.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Das Riesenflugzeug V.G.O. II lag im Sommer 1916 in Alt-Auz in Kurland und flog im August seine ersten Angriffe gegen Bahnanlagen hinter der russischen Front, darunter Schlok. Es hatte drei Motoren zu 240 PS, 42 Meter Spannweite und in jeder Gondel einen Wart, der die Motoren im Flug abhörte und flickte. Verständigt hat man sich mit Glocken, Zeichen und Zetteln. Krahl, der Zettel und dieser Flug sind erfunden.
` },
{ id: 'goole', ort: 'Goole', art: 'fest', zeit: '1916-12-08..1916-12-14', bei: 'gefa', t: `
# Sechzehn Namen
@ salon abend +tisch | tiedens l +zeitung | du r feldgrau barhaupt
> In eurem Zimmer wohnt ein Oberleutnant zur See. Er heißt Tiedens, kann nach den Sternen steuern und kein Wort Englisch. Jeden Abend hält er dir die Times hin, und du übersetzt, was du kannst.
> Im August 1915 ist er auf dem Luftschiff L 9 mitgefahren. Wenn er davon erzählt, rückt immer jemand seinen Stuhl heran.
tiedens (froh): Die Docks von Hull, Wieland. Mitten hinein. Den Brand hat man noch von See aus gesehen.
> Von seinem alten Kommandanten erzählt er nur einmal. Da war Tiedens schon bei den U-Booten. Das neue Luftschiff trieb in der Nordsee, sechzehn Mann saßen oben auf der Hülle. Ein englischer Fischdampfer kam heran, sah sie sich an und fuhr weiter.
tiedens (zorn): Sechzehn. Mit jedem habe ich am selben Tisch gegessen.
@ dorf nacht | lkw 64 78 s110 | tiedens l nah | du mr nah feldgrau barhaupt
> Im Dezember werden zwanzig von euch verlegt, in ein Barackenlager weiter im Norden. Unterwegs hält der Lastwagen in einem Dorf, und der Posten geht um die Ecke. Tiedens sieht dich an.
tiedens: Jetzt.
@ land nacht | tiedens ml mantel schieber | du mr mantel schieber
> Von einer Leine nehmt ihr zwei Arbeitsjacken. Tiedens hängt seinen Uniformrock dafür hin, ordentlich, mit denselben Klammern.
> Aus diesem Lager ist bisher ein Einziger bis nach Hause gekommen, ein Marineflieger namens Plüschow. Er ging in London an Bord eines Holländers, und seitdem durchsuchen sie dort jedes Schiff. Ihr geht nach Osten, zu einem Hafen, an den hoffentlich keiner denkt. Zwei Nächte lang, immer neben den Gleisen her.
@ bahnhof nacht | bremser l +lampe zeigt | du mr mantel schieber | tiedens r weit mantel schieber
> In der dritten Nacht riecht es nach Kohle und Wasser. Du fragst einen Bremser nach dem Weg. Ganz hinten am Kai, sagt er, liegt ein Holländer, die „Zeemeeuw“. Sie läuft mit der Morgenflut aus. Er sagt auch, dass du redest wie die Zeitung.
> Zwischen euch und dem Schiff liegt der ganze Hafen, mit Wächtern, Laternen und einer Streife. Waffen habt ihr keine. Wer gesehen wird, muss laufen.
! goole
:heim
{dann flucht_heim, ruf_presse +1, station endet}
@ keller | du m sitzt nah mantel schieber muede
{wenn hier.goole_rutsche}> Die Rutsche wirft dich in den Bunker. Ein halber Kasten Kohle kommt hinterher. Danach bist du so schwarz, dass man dich nur noch am Husten findet.
{wenn !hier.goole_rutsche}> Du gehst die Planke hinauf wie einer, der hier arbeitet. Im Kohlenbunker ziehst du dir die Kohle über die Beine wie eine Decke.
{wenn goole_ungesehen}> Im ganzen Hafen hat euch niemand gesehen. Du hättest es gern jemandem erzählt.
{wenn goole_stellt}-> einer
{wenn !goole_verschwiegen}-> see
@ keller | tiedens ml sitzt nah mantel schieber froh | koch r +lampe
> Tiedens liegt neben dir. Es ist eng und eiskalt, und er ist so vergnügt wie noch nie. Dem Koch, der euch am Morgen findet, erzählt er als Erstes von den Docks von Hull.
koch: Hull? Da war ich, in jenem August. Da hat nichts gebrannt.
> Der Koch spricht Deutsch. Tiedens lacht, klopft ihm auf die Schulter und erklärt ihm, wo er damals gestanden haben muss.
-> see
:einer
@ hafen nacht | bobby 60 weit hinten +lampe | tiedens 74 weit hinten mantel schieber
> Durch ein Loch in der Bordwand siehst du eine Laterne, die den Kai hinuntergeht. Daneben geht ein Schutzmann, und daneben geht Tiedens. Keiner hält den anderen fest.
{wenn hier.goole_hand}> Ihr habt euch die Hand gegeben. Gesagt habt ihr nichts, auch nicht Auf Wiedersehen.
{wenn !hier.goole_hand}> „Damit wird keiner wieder lebendig“, hast du zu ihm gesagt. Es war richtig, und du hättest gern etwas anderes gesagt.
:see
@ kabine | koch l +kanne | du r muede mantel schieber
{wenn goole_verschwiegen}> Als die Küste weg ist, holt euch der Koch trotzdem aus den Kohlen und stellt zwei Becher Kaffee hin. Er will von Hull nichts mehr hören. Er fragt nur: Milch?
{wenn !goole_verschwiegen}> Als die Küste weg ist, findet dich der Koch und stellt einen Becher Kaffee auf die Kohlen. Er fragt nicht, wen er da vor sich hat. Er fragt: Milch?
{wenn feuerschiff}> In der Nacht tutet draußen ein Schiff, das sich nicht bewegt. Schouwenbank, sagt der Koch. Er versteht nicht, warum du lachst.
@ bahnhof schnee | offizier l reicht froh | du mr mantel schieber | herr r weit +zeitung
> Eine Woche später stehst du in Berlin auf dem Bahnsteig. Einer von der Zeitung schreibt mit. Ein Offizier gibt dir die Hand und danach ein Formular.
offizier: Nur noch der Bericht. Hier unten: Haben Sie drüben Schäden gesehen, von unseren Luftschiffen?
{wenn !goole_gesagt & !goole_verschwiegen}held: Nein.
{wenn !goole_gesagt & !goole_verschwiegen}-> nachwort
?? Die Marine hat Hull gemeldet. Du warst in Goole. Was schreibst du in die Zeile?
? „Goole: eine Häuserreihe, sechzehn Tote. Es war nicht Hull.“ {goole_bericht, wissen +1}
?> Der Offizier liest es zweimal. Dann streicht er alles durch bis auf das letzte Wort und schreibt dahinter: Docks zerstört.
? Einen Strich. {goole_strich, nerven +1}
?> Der Offizier nickt. Ein Strich, sagt er, sei in dieser Spalte das Übliche.
-> nachwort
:gefasst
{dann flucht_gefasst, nerven +1, station endet}
@ amt nacht | bobby l | tiedens m mantel schieber | du r mantel schieber
> Der Schutzmann ist so alt wie dein Vater. Er hält dich am Ärmel wie einen, der Äpfel gestohlen hat.
bobby: And where might you be from, lad?
held: Donington Hall, sir.
> Er überlegt, ob das ein Witz ist. Dann setzt er Wasser auf. Es gibt Tee mit Milch, für alle drei.
{wenn goole_gesagt}> An der Wand hängt ein Zettel mit sechzehn Namen. Tiedens stellt sich davor und nimmt die Mütze ab. Der Schutzmann sieht ihm eine Weile zu, dann trägt er ihm den Tee dorthin.
{wenn goole_verschwiegen}tiedens: Fragen Sie ihn, wie weit es von hier nach Hull ist.
{wenn goole_verschwiegen}> Du fragst ihn. Der Schutzmann sieht an die Wand, dort hängt ein Zettel mit sechzehn Namen. Dann sieht er Tiedens an und stellt die Kanne sehr leise hin.
{wenn goole_gesagt | goole_verschwiegen}-> zurueck
> An der Wand hängt ein Zettel. Sechzehn Namen und ein Datum, der neunte August 1915. Darunter steht, dass die Deutschen in jener Nacht nach Hull wollten.
tiedens: Was steht da?
?? Er kann kein Englisch, und in jener Nacht saß er in dem Luftschiff. Was sagst du ihm?
? Die Wahrheit: Es war nicht Hull. Es war hier. {goole_gesagt}
?> „Wie viele?“, fragt er. Du sagst es ihm. Er stellt sich vor den Zettel und liest jeden Namen mit dem Finger, bis der Lastwagen kommt.
? „Entlaufene Hunde.“ {goole_verschwiegen}
?> „So viele“, sagt er und schüttelt den Kopf.
:zurueck
@ lager | tommy l nah tellerhelm | du mr nah feldgrau barhaupt
> Im neuen Lager bekommt ihr für die Flucht vier Wochen Einzelzelle. Durch die Wand klopft jemand das Alphabet. Du klopfst zurück, dass du es schon kannst.
:nachwort
= druck
# Was davon stimmt
> In der Nacht zum 10. August 1915 warf das Marineluftschiff L 9 unter Odo Loewe seine Bomben auf Goole und meldete Hull. Sechzehn Menschen starben, darunter eine Witwe mit zwei Töchtern. Seit 1922 liegt auf dem Friedhof ein steinernes Buch mit ihren Namen. Loewe trieb im Februar 1916 mit dem Wrack von L 19 in der Nordsee, sechzehn Mann. Der Fischdampfer King Stephen nahm sie nicht auf, und alle ertranken.
> Gunther Plüschow gilt als der Einzige, der in diesem Krieg aus England bis nach Hause entkam. Hannes und seine Flucht, Tiedens, die Frau mit der Kerze, die Tafel und die „Zeemeeuw“ sind erfunden.
` },
{ id: 'niemandsland', ort: 'An der Ancre', art: 'fest', zeit: '1916-11-16', bei: 'eind kag', wenn: 'egon.da', t: `
# Niemandsland
@ luft abend | doppel 36 56 s120 g-24 | brite 80 22 s76 g-30 | brite 92 44 s56 g-30
> 16. November 1916, über der Ancre. [stn = eind ? Für die Eindecker ist die Zeit vorbei, man hat dich wieder in einen Zweisitzer gesetzt. | Eure Staffel ist von Verdun an die Somme verlegt.] Hinter dir sitzt Egon von Rathen, wie am Anfang.
> Drei deutsche Zweisitzer sollen die englischen Artillerieflieger vertreiben. Sechs Engländer sind dagegen.
@ luft abend flach | egon l nah leder haube | du r nah leder haube
egon (ruft): Motor, Wieland! Der Motor!
held: Ich höre es.
> Das heißt: Du hörst ihn nicht mehr. Du hast die Wahl zwischen zwei Gräben und landest dazwischen.
{wenn notlandung_heil}> Ohne Motor hast du schon einmal gelandet, mit deinem Vater, bei Altglienicke. Damals stand ein Bauer am Feldrand.
@ front nacht | bruch 52 88 s90 | egon l nah wunde leder haube | du r nah leder haube
> Bis zum Dunkelwerden liegt ihr unter der Tragfläche und rührt euch nicht. Egon hat eine Kugel im Oberschenkel. Er macht Witze, bis ihm keine mehr einfallen.
egon (muede): Gehen Sie allein. Das ist ein Befehl.
?? Allein kämst du bis zum eigenen Graben. Mit ihm ist es viermal so weit. Was antwortest du?
? „Den habe ich nicht gehört, Herr Leutnant.“ {egon.bez +1}
? „Jawohl.“ Und ihn trotzdem am Gurt packen. {egon.schuld +1}
@ front nacht flach
> Hundertdreißig Meter nach Norden bis zum eigenen Graben. Der Boden ist gefroren, jeder Schritt knirscht. Gegen elf geht der Mond auf, dann sieht man euch.
! niemandsland
:heim
@ graben nacht | soldat l nah helm | egon 50 nah wunde muede leder haube | du r nah leder haube muede
> Vier Hände ziehen euch über den Rand. Jemand gibt dir Kaffee, der nach Benzin schmeckt. Du trinkst ihn aus.
@ lazarett | egon 34 nah verband | arzt 78
{wenn nl_bein}{dann egon.bez +2, egon.schuld +2, nerven +1}
{wenn nl_bein}arzt: Eine Stunde später, und das Bein wäre ab gewesen.
{wenn nl_bein}egon (lacht): Meine Schwester wird Sie kennenlernen wollen, Wieland.
{wenn nl_beinab}{dann egon.bez +1, egon.schuld +2, nerven +2}
{wenn nl_beinab}arzt: Das Bein ist nicht zu retten. Er schon.
{wenn nl_beinab}egon (muede): Sagen Sie nichts, Wieland. Ich habe ohnehin schlecht getanzt.
{wenn nl_wasser}> Du fragst, ob jemand den Engländer aus dem Trichter holen kann.
{wenn nl_wasser}arzt: Welchen?
{wenn nl_granaten}> In deiner Feldflasche ist noch ein halber Becher Wasser. Du gießt ihn aus.
{wenn nl_wehrlos}> Einer hatte die Hände oben. Das steht in keinem Bericht.
{wenn nl_wunden}> Erst jetzt merkt jemand, dass nicht alles Blut an dir von Egon ist.
{wenn nl_keinschuss}> Du reinigst die Pistole. Es sind noch alle Patronen da.
= formular
# Meldung
> 16. November 1916, Rückkehr zu Fuß. Dauer §zeit Minuten. Abgegebene Schüsse: §schuesse. Gefallene Gegner: §tote. Eigene Wunden: §wunden.
-> nachwort
:allein
{dann fort egon, egon.bez -3, schuld +1, nerven +2}
@ graben nacht | du 50 nah leder haube muede
> Am Morgen wird gezählt, wer fehlt. Du sagst ihnen, wo er liegt. In der nächsten Nacht gehen zwei Mann los und finden einen Handschuh.
{wenn nl_wehrlos}> Von dem Engländer, der die Hände oben hatte, sagst du ihnen nichts.
= brief
~ Leutnant v. Rathen, verwundet, in englischer Gefangenschaft.
~ Machen Sie sich nichts daraus, Wieland. Es war ja ein Befehl.
= formular
# Meldung
> 16. November 1916, Rückkehr zu Fuß, allein. Dauer §zeit Minuten. Abgegebene Schüsse: §schuesse. Gefallene Gegner: §tote.
-> nachwort
:gefangen
@ graben nacht | tommy l nah | du 50 nah wunde barhaupt leder zu | tommy r nah
> Als du wieder etwas hörst, ist es Englisch.
tommy: Easy, Jerry. We got you.
> Sie tragen dich zu viert durch den Draht, der dich aufgehalten hat. Auf der zweiten Trage liegt Egon. Er hebt zwei Finger an eine Mütze, die er nicht mehr hat. Im Hafen kommt ihr auf verschiedene Schiffe.
{dann nl_gefangen, fort egon, nerven +1, nach gefa}
:nachwort
{wenn nl_wunden}{dann verwundet +1}
= druck
# Was davon stimmt
> Belegt sind der Tag, der Verlust der drei deutschen Zweisitzer, das klare Frostwetter, die Waffen und die Posten in den Trichtern. Hannes, Egon, der Mann im Trichter und dieser Weg sind erfunden, auch dass jemand das Maschinengewehr aus dem Wrack ausbaut.
` },
] });
})();

(() => {
'use strict';
/* Akt II: Die Ritter, 1914–1916. Zeitraffer-Fassung. */
K2.akt({ nr: 2, titel: 'Die Ritter', zeit: '1914-11..1916-12', frage: 'Haben Sie freiwillig gedient?',
fakten: {
  weihnachtspaket: 'Du hast an Weihnachten 1914 ein Paket über einem feindlichen Platz abgeworfen.', gas_gesehen: 'Du hast das Gas bei Ypern von oben gesehen und gemeldet.', gas_verschwiegen: 'Du hast das Gas bei Ypern gesehen und „Dunst“ geschrieben.',
  harlow_verschont: 'Du hast 1916 einen Engländer mit Ladehemmung ziehen lassen.', harlow_tot: 'Du hast 1916 einen Engländer mit Ladehemmung abgeschossen.', nummernblech: 'Über deinem Bett hängt das Nummernblech eines englischen Flugzeugs.',
  boelcke_regeln: 'Boelcke hat dir seine Regeln beigebracht.', sieg_verschenkt: 'Du hast einem Neuling deinen Luftsieg geschenkt.', sieg_behalten: 'Du hast einen strittigen Luftsieg für dich beansprucht.',
  judenzaehlung: 'Du hast 1916 die Liste der Judenzählung ausgefüllt.', zaehlung_verweigert: 'Du hast 1916 die Liste der Judenzählung leer zurückgegeben.', englisch: 'Du hast Englisch gelernt.', brief_kurz: 'Jonas hat dir lang geschrieben, und du hast eine Karte geschickt.',
  nl_bein: 'Du hast Egon von Rathen 1916 durch das Niemandsland getragen, und er hat sein Bein behalten.', nl_beinab: 'Du hast Egon von Rathen 1916 durch das Niemandsland getragen. Sein Bein war nicht zu retten.',
  nl_egonweg: 'Egon von Rathen ist am 16. November 1916 im Niemandsland geblieben, und du bist ohne ihn heimgekommen.', nl_gefangen: 'Du bist am 16. November 1916 zwischen den Gräben gefangen genommen worden.',
  nl_wasser: 'Du hast einem Engländer im Trichter dein Wasser gegeben. Er hieß Arthur.', nl_granaten: 'Du hast einem Engländer im Trichter die Handgranaten genommen und das Wasser behalten.',
  nl_wehrlos: 'Du hast im Niemandsland auf einen Mann geschossen, der die Hände oben hatte.', nl_keinschuss: 'Du hast im Niemandsland keinen einzigen Schuss abgegeben.', nl_wunden: 'Du hast im Niemandsland selbst mehr als eine Kugel abbekommen.',
},
einsaetze: { // Nächte zu Fuß (src/k2/boden): meldet = was er in die Akte schreiben kann, raffer = wie er ausgeht, wenn man ihn nur erzählt bekommt (g Gewicht, aus Marke)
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
ffwest: { n: 'Aufklärer im Westen', zeit: '1914-11..1915-06', ort: 'Flandern', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Westfront.', weiter: 'eind kag gefa', t: `
@ luft | taube 36 56 s130 g-24 | brite 80 26 s80 g200
> Du fliegst, der Beobachter zählt, was unten marschiert. Am Anfang winkt ihr den anderen in der Luft noch zu.
offizier (ernst): Winken Sie nicht mehr. Der da hat einen Karabiner.
{wenn erschossen}> Auf dem Papier bist du schon einmal gefallen, in Döberitz, um 9 Uhr 40. Du trägst das Blatt noch bei dir. Es hat niemandem wehgetan.` },
ffost: { n: 'Aufklärer im Osten', zeit: '1914-11..1915-06', ort: 'Ostpreußen', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Ostfront.', weiter: 'eind kag ries', t: `
@ dorf | taube 66 66 s95 boden steht | bauer l zeigt | du r leder haube
> Hier gibt es keine Linie, nur Straßen, auf denen sich etwas bewegt. Ihr verfliegt euch, landet und fragt einen Bauern, wo der Krieg ist. Er zeigt in beide Richtungen.` },
seef: { n: 'Seeflieger', zeit: '1914-11..1915-06', ort: 'Zeebrugge', bei: 'front1 aufkl1 flug soldat', tuer: 'Hinaus auf die Nordsee.', weiter: 'seej gefa', t: `
@ meer | see 56 40 s180 g-24
> Vier Stunden Wasser, dann die Küste, wenn der Kompass recht hat. Im Schwimmer liegen Zwieback, eine Leuchtpistole und eine Brieftaube, die ihr Hindenburg nennt, weil sie nie zugibt, dass sie sich verflogen hat.` },
montf: { n: 'Monteur an der Front', zeit: '1914-11..1915-06', ort: 'Champagne', bei: 'front1', tuer: 'Bei den Motoren bleiben.', dann: 'motor +1', weiter: 'eind kag ries', t: `
@ zelt | doppel 62 76 s110 boden steht kaputt | du l kittel +schluessel | flieger r nah muede
> Du schraubst, sie fliegen. An den Löchern im Flügel siehst du, wie es war, und du fragst nicht. Einer der Piloten schenkt dir Flugstunden.
flieger (muede): Nimm du das Steuer. Ich starte nicht mehr so gern.` },
lehrw: { n: 'Werkpilot auf Frontreise', zeit: '1914-11..1915-06', ort: 'Douai', bei: 'front1 flug', tuer: 'Mit dem Werk zu den Flugplätzen an der Front.', dann: 'kunst +1, ruf_presse +1', weiter: 'eind ries', t: `
@ flugplatz | eindecker 60 66 s105 boden steht | offizier l kinn | offizier ml verschraenkt | du r leder haube
> Du führst Offizieren vor, was die neue Maschine kann. Sie nennen dich „der Junge vom Werk“ und lassen dich trotzdem nicht aus den Augen.` },
eind: { n: 'Fokker-Eindecker', zeit: '1915-07..1916-12', ort: 'Douai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu den Eindeckern, die durch den Propeller schießen.', dann: 'orden +1', weiter: 'boel richt jasta laz schl', zuege: 3, t: `
@ luft | eindecker 34 58 s170 g-24 | brite 80 28 s80 g-30
> Das Gewehr schießt zwischen den Propellerblättern hindurch. Du zielst mit dem ganzen Flugzeug. Dein erster Gegner sieht sich nicht einmal um.` },
kag: { n: 'Kampfstaffel, Bomben', zeit: '1915-07..1916-12', ort: 'Verdun', bei: 'front1 bomben1 flug soldat', tuer: 'Zur Kampfstaffel, Bomben bei Nacht.', dann: 'mehrmot +1, blind +1', weiter: 'gotha jasta schl laz', t: `
@ front nacht | doppel 60 24 s150 g-24 | explosion 24 78 s50
> Hinter Verdun leuchtet der Himmel die ganze Nacht. Ihr werft Bomben auf Bahnhöfe und sagt euch die Namen der Bahnhöfe nicht.
{wenn sack_treffer}> In Johannisthal waren es Sandsäcke, und ein Major hat dich gelobt. Man lässt auch jetzt früher los, als man denkt.
{wenn sack_daneben}> In Johannisthal waren es Sandsäcke, und du hast dreimal danebengeworfen. Das lässt sich üben, hat ein Major gesagt. Er hatte recht.` },
seej: { n: 'Seekampfflieger', zeit: '1915-07..1916-12', ort: 'Zeebrugge', bei: 'front1 jagd1 flug soldat', tuer: 'Ein Jagdflugzeug auf Schwimmern.', weiter: 'mjs laz lager17', t: `
@ meer | see 40 56 s160 g-20 r14 | brite 78 26 s80 | boot 80 84 s50
> Die Maschine ist schwer und trägt statt Rädern zwei Boote. Wer getroffen wird, landet auf dem Wasser und wartet, wer zuerst kommt.` },
ries: { n: 'Riesenflugzeug', zeit: '1915-07..1916-12', ort: 'Staaken', bei: 'front1 bomben1 flug soldat', tuer: 'Zu den Riesen: vier Motoren, neun Mann.', dann: 'mehrmot +2, motor +1', weiter: 'gotha laz jasta', t: `
@ kabine | motor 56 82 s130 | du r seite ohr haube leder
> Im Flug klettert ein Mann zu den Motoren und hört sie ab. Meistens bist du das. [motor >= 3 ? Du hörst das kranke Lager, bevor die Nadel es zeigt. | Du verstehst nicht jedes Geräusch, aber du sagst es nicht.]` },
gefa: { n: 'Gefangen in England', zeit: '1915-07..1916-12', ort: 'Donington Hall', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch', weiter: 'lager17 mjs jasta', t: `
@ gut | tommy l | du r nah +zeitung | offizier 60 weit barhaupt
> Ein Landschloss mit Hirschen im Park und Stacheldraht davor. Ihr bekommt Tee. Du lernst Englisch aus der Times, die zwei Tage alt ist und mehr weiß als eure Briefe.` },
},
szenen: [
{ id: 'egon', art: 'fest', zeit: '1914-12..1915-08', rolle: { beobachter: 'neu: egon' }, dann: 'trifft beobachter', bei: 'front1', t: `
@ flugplatz | doppel 64 66 s110 boden steht | beobachter l lacht leder haube | du r leder haube
> Leutnant Egon von Rathen steigt hinter dir ein, ohne zu fragen, wer am Steuer sitzt. Nach der Landung hat er ein Loch im Mantel und lacht darüber eine Spur zu lange.
beobachter: Sie fliegen ordentlich, Wieland. Wie alt sind Sie eigentlich?
? „Alt genug, Herr Leutnant.“ {egon.bez +1} -> genug
{wenn luege_datum}? Ihm die Wahrheit sagen: sechzehn. {egon.bez +2, luege_datum ~egon} -> wahr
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
alter: Da reißt er. Morgen. Vielleicht übermorgen.
? Die Maschine stehen lassen. {otto.bez +2, motor +1}
? Trotzdem fliegen. {nerven +1} -> flieg
-> ende
:flieg
@ flugplatz | doppel 60 66 s110 boden steht | alter l +schluessel | du r muede
> Es hält. Es hält genau bis zum eigenen Platz. Otto hat schon das Ersatzteil in der Hand und sagt nichts.
` },
{ id: 'weihnacht14', art: 'tag', zeit: '1914-12-24', bei: 'ffwest seef lehrw', wahl: 'Das Paket über dem feindlichen Platz abwerfen.', t: `
@ front schnee | taube 58 30 s150 g-24 r16 | kiste 44 62 s30
> Einer von euch sitzt drüben in Gefangenschaft. Ihr schnürt ein Paket: Socken, Tabak, ein Bild. Du wirfst es über ihrem Flugplatz ab und wackelst mit den Flügeln. Niemand schießt.
? Noch eine Runde drehen. {weihnachtspaket ~egon, nerven -1}
? Schnell nach Hause. {weihnachtspaket ~egon}
` },
{ id: 'weihnacht14b', art: 'tag', zeit: '1914-12-24', bei: 'ffwest montf seef lehrw', wahl: 'In der Scheune bleiben und mit den anderen singen.', t: `
@ scheune nacht | soldat l spricht | flieger ml lacht +glas | soldat mr barhaupt | du r
> Einer hat eine Mundharmonika, einer hat Rum. Um elf singen alle. Um zwölf hört man von drüben dasselbe Lied mit anderen Worten.
? Mitsingen. {ruf_truppe +1}
? Hinausgehen und zuhören. {wissen +1}
` },
{ id: 'gelbe_wolke', art: 'fest', zeit: '1915-04-22', bei: 'ffwest', t: `
@ front abend | rauch 20 78 s90 | rauch 44 80 s110 | rauch 70 78 s90 | taube 76 18 s60
> Bei Ypern kriecht gegen Abend eine gelbgrüne Wolke aus den eigenen Gräben. Sie bleibt am Boden, als wüsste sie, wohin. Hinter ihr bewegt sich nichts mehr. Es ist Gas, aber das Wort kennt hier noch niemand.
= maschine
# Meldung, 22. April 1915, 18.40 Uhr:
? „Wolke aus eigener Stellung. Keine Bewegung beim Gegner.“ {gas_gesehen ~egon #meldung, wissen +2}
? „Starker Dunst, keine Sicht.“ {gas_verschwiegen ~egon #meldung, wissen +2, schuld +1}
` },
{ id: 'harlow', art: 'fest', zeit: '1916-03..1916-10', bei: 'jagd1', wenn: '!harlow.kennt', gew: 3, t: `
@ luft | brite 66 46 s190 g200 r12 | eindecker 20 74 s90 g-20
> Der Engländer ist gut, besser als du. Dann schlägt er mit der Faust auf sein Gewehr, einmal, noch einmal. Hemmung. Er sieht zu dir herüber und hebt die leeren Hände.
? Schießen. {harlow_tot ~otto, siege +1, gemeldet +1, orden +1, ruf_presse +1, stirbt harlow, folge bruder_harlow 1940-08..1941-05} -> schuss
? Neben ihm fliegen, bis er über seinen Linien ist. {harlow_verschont, harlow.kennt = 1, harlow.schuld +2, harlow.bez +2, folge harlow_buergschaft 1938-11-15..1939-08-20} -> neben
? Abdrehen. {harlow_verschont, harlow.kennt = 1, harlow.schuld +1, harlow.bez +1} -> ab
:schuss
@ messe +glaeser | offizier l lacht reicht barhaupt | du mr ernst barhaupt
> Er fällt lange. Am Abend liegen seine Papiere auf dem Tisch: Edward Harlow, zwanzig Jahre, Kent. Man gratuliert dir. Es ist dein erster Orden.
-> ende
:neben
@ luft | brite 66 38 s140 g-24 | eindecker 34 62 s140 g-24
> Zwanzig Minuten Flügel an Flügel. Über seinem Graben grüßt er mit der Hand an der Haube. Zu Hause meldest du „Gegner entkommen“.
-> ende
:ab
@ luft | eindecker 40 56 s170 g40 r30 | brite 84 26 s50
> Hinter dir wird er kleiner. Du hast den Grund nicht ins Formular geschrieben, weil es dafür keine Zeile gibt.
` },
{ id: 'harlow_lager', art: 'fest', zeit: '1916-02..1916-11', bei: 'gefa', wenn: 'harlow.lebt & !harlow.kennt', t: `
@ salon +tisch | harlow l brite schirm | du r
> Der Wachoffizier ist selbst Flieger, mit steifem Knie seit dem letzten Absturz. Er heißt Harlow und bringt ein Schachbrett mit.
? Weiß nehmen. {harlow.kennt = 1, harlow.bez +2, harlow.schuld +1} -> weiss
? Ablehnen. {harlow.kennt = 1}
-> ende
:weiss
harlow (froh): Gut. Ich verliere ungern gegen jemanden, der nur höflich ist.
` },
{ id: 'immelmann', art: 'tag', zeit: '1916-06-18', bei: 'eind', wahl: 'Hinausfahren und nach dem Wrack sehen.', t: `
@ wald | eindecker 66 76 s120 boden steht kaputt n-30 | du l +propeller
> Immelmann ist gefallen. Die einen sagen, ein Engländer war es. Die anderen sagen, sein eigener Propeller. Du findest ein Propellerblatt, wie abgesägt.
? Es dem Kommandeur zeigen. {wissen +1}
? Es liegen lassen. {ruf_truppe +1}
` },
{ id: 'boelcke', art: 'fest', zeit: '1916-09..1916-10-20', bei: 'eind', t: `
@ messe | boelcke l zeigt | tafel 50 62 s110 | flieger r hinten barhaupt | du mr hinten
> Hauptmann Boelcke wählt selbst aus, wer zu ihm kommt. Am Abend sitzt ihr im Kreis, und er zeichnet mit Kreide auf ein Brett: Sonne im Rücken. Nah heran. Den Gegner nie aus den Augen lassen. Keinen Rückweg vergessen.
> Am 28. Oktober stößt er in der Luft mit einem seiner besten Freunde zusammen und stirbt.
? Das Brett aufheben. {boelcke_regeln #kreidetafel}
? Die Regeln auswendig lernen. {boelcke_regeln}
` },
{ id: 'lohmann', art: 'fest', zeit: '1916-08..1916-12', bei: 'jagd1', rolle: { neuling: 'neu: lohmann' }, dann: 'trifft neuling', t: `
@ flugplatz | neuling l froh leder haube | du r leder haube | doppel 58 66 s90 boden steht
> Der Neue heißt Lohmann, ist siebzehn und hat beim ersten Einsatz mitgeschossen. Ein Engländer ist gefallen. Du weißt, dass es dein Treffer war. Lohmann weiß es nicht.
neuling: War ich das? Habe ich den?
? „Der gehört dir, Lohmann.“ {sieg_verschenkt ~otto, lohmann.bez +3, lohmann.schuld +2} -> gib
? Den Sieg für dich eintragen lassen. {sieg_behalten ~lohmann, siege +1, gemeldet +1, lohmann.bez -2}
-> ende
:gib
@ zelt nacht +tisch | neuling m +pinsel froh
> Er schreibt noch am selben Abend nach Hause. Du siehst durch die Zeltplane, wie er das Wort „ich“ unterstreicht.
` },
{ id: 'blech', zeit: '1916-05..1916-12', bei: 'jagd1', wenn: 'siege >= 1', t: `
@ front nacht | brite 66 74 s130 boden steht kaputt n-30 r14 | du l kniet weit
> Ohne Beweis wird dir kein Luftsieg anerkannt. Du kriechst nachts zu dem Wrack und schneidest das Blech mit der Nummer heraus. Der Pilot sitzt noch darin.
? Ihm die Augen schließen und das Blech mitnehmen. {nummernblech #nummernblech, nerven +1}
? Das Blech dalassen. {gemeldet +1}
` },
{ id: 'judenzaehlung', art: 'fest', zeit: '1916-11-01..1916-11-10', wenn: 'jonas.lebt & !bei.haft', t: `
= formular
@ amt +schreibtisch | offizier l zeigt | du mr +pinsel barhaupt
> Das Kriegsministerium will wissen, wie viele Juden an der Front stehen. Du hast eine saubere Handschrift, also legt man dir die Liste hin. Auf deiner Seite steht ein Name, den du kennst: Herzfeld, Jonas.
? Ausfüllen, wie befohlen. {judenzaehlung ~egon #liste, jonas.bez -2, wissen +1}
? Die Liste leer zurückgeben. {zaehlung_verweigert ~egon, jonas.bez +2, jonas.schuld +1}
` },
{ id: 'jonas_feldpost', zeit: '1915-05..1916-12', wenn: 'jonas.lebt', t: `
= brief
@ flugplatz | jonas ml froh leder haube | doppel 70 66 s110 boden steht
~ Ich fliege jetzt selbst. Beim Vater hängt mein Bild im Wartezimmer, zwischen den Zeugnissen. Er sagt, jetzt kann niemand mehr etwas gegen uns sagen.
~ Dein Jonas
? Lang zurückschreiben. {jonas.bez +1}
? Eine Karte schicken. {brief_kurz}
` },
/* Zu Fuß. Belegt sind der Tag und der Verlust der drei Zweisitzer (siehe src/k2/boden/20-niemandsland.js), alles andere steht im Nachwort der Szene. */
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

(() => {
'use strict';
/* Akt II: Die Ritter, 1914–1916. Zeitraffer-Fassung. */
K2.akt({ nr: 2, titel: 'Die Ritter', zeit: '1914-11..1916-12', frage: 'Haben Sie freiwillig gedient?',
fakten: {
  weihnachtspaket: 'Du hast an Weihnachten 1914 ein Paket über einem feindlichen Platz abgeworfen.', gas_gesehen: 'Du hast das Gas bei Ypern von oben gesehen und gemeldet.', gas_verschwiegen: 'Du hast das Gas bei Ypern gesehen und „Dunst“ geschrieben.',
  harlow_verschont: 'Du hast 1916 einen Engländer mit Ladehemmung ziehen lassen.', harlow_tot: 'Du hast 1916 einen Engländer mit Ladehemmung abgeschossen.', nummernblech: 'Über deinem Bett hängt das Nummernblech eines englischen Flugzeugs.',
  boelcke_regeln: 'Boelcke hat dir seine Regeln beigebracht.', sieg_verschenkt: 'Du hast einem Neuling deinen Luftsieg geschenkt.', sieg_behalten: 'Du hast einen strittigen Luftsieg für dich beansprucht.',
  judenzaehlung: 'Du hast 1916 die Liste der Judenzählung ausgefüllt.', zaehlung_verweigert: 'Du hast 1916 die Liste der Judenzählung leer zurückgegeben.', englisch: 'Du hast Englisch gelernt.', brief_kurz: 'Jonas hat dir lang geschrieben, und du hast eine Karte geschickt.',
},
stationen: {
ffwest: { n: 'Aufklärer im Westen', zeit: '1914-11..1915-06', ort: 'Flandern', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Westfront.', weiter: 'eind kag gefa', t: `
> Du fliegst, der Beobachter zählt. Am Anfang winkt ihr den anderen noch zu. Dann nimmt einer einen Karabiner mit.` },
ffost: { n: 'Aufklärer im Osten', zeit: '1914-11..1915-06', ort: 'Ostpreußen', bei: 'front1 aufkl1 flug soldat', tuer: 'An die Ostfront.', weiter: 'eind kag ries', t: `
> Hier gibt es keine Linie, nur Straßen, auf denen sich etwas bewegt. Ihr verfliegt euch und fragt einen Bauern nach dem Krieg. Er zeigt in beide Richtungen.` },
seef: { n: 'Seeflieger', zeit: '1914-11..1915-06', ort: 'Zeebrugge', bei: 'front1 aufkl1 flug soldat', tuer: 'Hinaus auf die Nordsee.', weiter: 'seej gefa', t: `
> Vier Stunden Wasser, dann die Küste, wenn der Kompass recht hat. Im Schwimmer liegen Zwieback, eine Leuchtpistole und eine Brieftaube, die ihr Hindenburg nennt.` },
montf: { n: 'Monteur an der Front', zeit: '1914-11..1915-06', ort: 'Champagne', bei: 'front1', tuer: 'Bei den Motoren bleiben.', dann: 'motor +1', weiter: 'eind kag ries', t: `
> Du schraubst, sie fliegen. An den Löchern siehst du, wie es war, und du fragst nicht. Ein Flugzeugführer schenkt dir Flugstunden, weil er selbst nicht mehr gern startet.` },
lehrw: { n: 'Werkpilot auf Frontreise', zeit: '1914-11..1915-06', ort: 'Douai', bei: 'front1 flug', tuer: 'Mit dem Werk zu den Flugplätzen an der Front.', dann: 'kunst +1, ruf_presse +1', weiter: 'eind ries', t: `
> Du führst Offizieren vor, was die neue Maschine kann. Sie nennen dich „der Junge vom Werk“ und lassen dich trotzdem nicht aus den Augen.` },
eind: { n: 'Fokker-Eindecker', zeit: '1915-07..1916-12', ort: 'Douai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu den Eindeckern, die durch den Propeller schießen.', dann: 'orden +1', weiter: 'boel richt jasta laz schl', zuege: 3, t: `
> Das Gewehr schießt zwischen den Propellerblättern hindurch. Du zielst mit dem ganzen Flugzeug. Dein erster Gegner sieht sich nicht einmal um.` },
kag: { n: 'Kampfstaffel, Bomben', zeit: '1915-07..1916-12', ort: 'Verdun', bei: 'front1 bomben1 flug soldat', tuer: 'Zur Kampfstaffel, Bomben bei Nacht.', dann: 'mehrmot +1, blind +1', weiter: 'gotha jasta schl laz', t: `
> Hinter Verdun leuchtet der Himmel die ganze Nacht. Ihr werft Bomben auf Bahnhöfe und sagt euch die Namen der Bahnhöfe nicht.` },
seej: { n: 'Seekampfflieger', zeit: '1915-07..1916-12', ort: 'Zeebrugge', bei: 'front1 jagd1 flug soldat', tuer: 'Ein Jagdflugzeug auf Schwimmern.', weiter: 'mjs laz lager17', t: `
> Die Maschine ist schwer und trägt zwei Boote. Wer getroffen wird, landet auf dem Wasser und wartet, wer zuerst kommt.` },
ries: { n: 'Riesenflugzeug', zeit: '1915-07..1916-12', ort: 'Staaken', bei: 'front1 bomben1 flug soldat', tuer: 'Zu den Riesen: vier Motoren, neun Mann.', dann: 'mehrmot +2, motor +1', weiter: 'gotha laz jasta', t: `
> Im Flug klettert ein Mann zu den Motoren und hört sie ab. Meistens bist du das. [motor >= 3 ? Du hörst das kranke Lager, bevor die Nadel es zeigt. | Du verstehst nicht jedes Geräusch, aber du sagst es nicht.]` },
gefa: { n: 'Gefangen in England', zeit: '1915-07..1916-12', ort: 'Donington Hall', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch', weiter: 'lager17 mjs jasta', t: `
> Ein Landschloss mit Hirschen im Park und Stacheldraht davor. Ihr bekommt Tee. Du lernst Englisch aus der Times, die zwei Tage alt ist und mehr weiß als eure Briefe.` },
},
szenen: [
{ id: 'egon', art: 'fest', zeit: '1914-12..1915-08', rolle: { beobachter: 'neu: egon' }, dann: 'trifft beobachter', bei: 'front1', t: `
> Leutnant Egon von Rathen steigt ein, ohne zu fragen, wer am Steuer sitzt. Nach der Landung hat er ein Loch im Mantel und lacht darüber eine Spur zu lange.
beobachter: Sie fliegen ordentlich, Wieland. Wie alt sind Sie eigentlich?
? „Alt genug, Herr Leutnant.“ {egon.bez +1}
{wenn luege_datum}? Ihm die Wahrheit sagen. {egon.bez +2, luege_datum ~egon}
? Fragen, ob das Loch wehtut. {egon.bez +1, egon.schuld +1}
` },
{ id: 'otto', art: 'fest', zeit: '1914-12..1916-06', rolle: { alter: 'neu: otto' }, dann: 'trifft alter', bei: 'front1', t: `
> Otto Pohl ist der älteste Mechaniker der Staffel. Er legt das Ohr an den Zylinder und dann den Finger auf eine Stelle, an der nichts zu sehen ist.
alter: Da. Morgen. Vielleicht übermorgen.
? Die Maschine stehen lassen. {otto.bez +2, motor +1}
? Trotzdem fliegen. {nerven +1} -> flieg
-> ende
:flieg
> Es hält. Es hält genau bis zum eigenen Platz. Otto hat schon das Ersatzteil in der Hand und sagt nichts.
` },
{ id: 'weihnacht14', art: 'tag', zeit: '1914-12-24', bei: 'ffwest seef lehrw', wahl: 'Das Paket über dem feindlichen Platz abwerfen.', t: `
> Drüben sitzt einer von euch in Gefangenschaft. Ihr schnürt ein Paket: Socken, Tabak, ein Bild. Du wirfst es über ihrem Flugplatz ab und wackelst mit den Flügeln. Niemand schießt.
? Noch eine Runde drehen. {weihnachtspaket ~egon, nerven -1}
? Schnell nach Hause. {weihnachtspaket ~egon}
` },
{ id: 'weihnacht14b', art: 'tag', zeit: '1914-12-24', bei: 'ffwest montf seef lehrw', wahl: 'In der Scheune bleiben und mit den anderen singen.', t: `
> Einer hat eine Mundharmonika, einer hat Rum. Um elf singen alle. Um zwölf hört man von drüben dasselbe Lied mit anderen Worten.
? Mitsingen. {ruf_truppe +1}
? Hinausgehen und zuhören. {wissen +1}
` },
{ id: 'gelbe_wolke', art: 'fest', zeit: '1915-04-22', bei: 'ffwest', t: `
> Bei Ypern kriecht gegen Abend eine gelbgrüne Wolke aus den eigenen Gräben. Sie bleibt am Boden, als wüsste sie, wohin. Dahinter bewegt sich nichts mehr.
= maschine
# Meldung, 22. April 1915, 18.40 Uhr:
? „Wolke aus eigener Stellung. Keine Bewegung beim Gegner.“ {gas_gesehen ~egon #meldung, wissen +2}
? „Starker Dunst, keine Sicht.“ {gas_verschwiegen ~egon #meldung, wissen +2, schuld +1}
` },
{ id: 'harlow', art: 'fest', zeit: '1916-03..1916-10', bei: 'jagd1', wenn: '!harlow.kennt', gew: 3, t: `
> Er ist gut. Dann schlägt er mit der Faust auf sein Gewehr, einmal, noch einmal. Hemmung. Er sieht zu dir herüber und hebt die leeren Hände.
? Schießen. {harlow_tot ~otto, siege +1, gemeldet +1, orden +1, ruf_presse +1, stirbt harlow, folge bruder_harlow 1940-08..1941-05} -> schuss
? Neben ihm fliegen, bis er über seinen Linien ist. {harlow_verschont, harlow.kennt = 1, harlow.schuld +2, harlow.bez +2, folge harlow_buergschaft 1938-11-15..1939-08-20} -> neben
? Abdrehen. {harlow_verschont, harlow.kennt = 1, harlow.schuld +1, harlow.bez +1} -> ab
:schuss
> Er fällt lange. Am Abend liegen seine Papiere auf dem Tisch: Edward Harlow, zwanzig Jahre, Kent. Man gratuliert dir. Es ist dein erster Orden.
-> ende
:neben
> Zwanzig Minuten Flügel an Flügel. An seinem Graben grüßt er mit der Hand an der Haube. Zu Hause meldest du „Gegner entkommen“.
-> ende
:ab
> Hinter dir wird er kleiner. Du hast den Grund nicht ins Formular geschrieben, weil es dafür keine Zeile gibt.
` },
{ id: 'harlow_lager', art: 'fest', zeit: '1916-02..1916-11', bei: 'gefa', wenn: '!harlow.kennt', t: `
> Der Wachoffizier ist selbst Flieger, mit steifem Knie. Er heißt Harlow und bringt ein Schachbrett mit.
? Weiß nehmen. {harlow.kennt = 1, harlow.bez +2, harlow.schuld +1}
? Ablehnen. {harlow.kennt = 1}
` },
{ id: 'immelmann', art: 'tag', zeit: '1916-06-18', bei: 'eind', wahl: 'Hinausfahren und nach dem Wrack sehen.', t: `
> Immelmann ist gefallen. Die einen sagen, ein Engländer war es. Die anderen sagen, sein eigener Propeller. Du findest ein Propellerblatt, glatt durchgeschnitten.
? Es dem Kommandeur zeigen. {wissen +1}
? Es liegen lassen. {ruf_truppe +1}
` },
{ id: 'boelcke', art: 'fest', zeit: '1916-09..1916-10-20', bei: 'eind', t: `
> Hauptmann Boelcke wählt selbst aus, wer zu ihm kommt. Am Abend sitzt ihr im Kreis, und er zeichnet mit Kreide auf ein Brett: Sonne im Rücken. Nah heran. Den Gegner nie aus den Augen lassen. Keinen Rückweg vergessen.
> Am 28. Oktober stößt er in der Luft mit einem seiner besten Freunde zusammen und stirbt.
? Das Brett aufheben. {boelcke_regeln #kreidetafel}
? Die Regeln auswendig lernen. {boelcke_regeln}
` },
{ id: 'lohmann', art: 'fest', zeit: '1916-08..1916-12', bei: 'jagd1', rolle: { neuling: 'neu: lohmann' }, dann: 'trifft neuling', t: `
> Der Neue heißt Lohmann, ist siebzehn und hat beim ersten Einsatz mitgeschossen. Der Engländer ist gefallen. Du weißt, dass es deiner war. Er weiß es nicht.
? „Der gehört dir, Lohmann.“ {sieg_verschenkt ~otto, lohmann.bez +3, lohmann.schuld +2} -> gib
? Den Sieg eintragen lassen. {sieg_behalten ~lohmann, siege +1, gemeldet +1, lohmann.bez -2}
-> ende
:gib
> Er schreibt noch am selben Abend nach Hause. Du siehst durch das Fenster, wie er das Wort „ich“ unterstreicht.
` },
{ id: 'blech', zeit: '1916-05..1916-12', bei: 'jagd1', wenn: 'siege >= 1', t: `
> Ohne Beweis kein Sieg. Du kriechst nachts zu dem Wrack und schneidest das Blech mit der Nummer heraus. Der Pilot sitzt noch darin.
? Ihm die Augen schließen und das Blech mitnehmen. {nummernblech #nummernblech, nerven +1}
? Das Blech dalassen. {gemeldet +1}
` },
{ id: 'judenzaehlung', art: 'fest', zeit: '1916-11-01..1916-11-10', wenn: 'jonas.lebt & !bei.haft', t: `
= formular
> Das Kriegsministerium will wissen, wie viele Juden an der Front stehen. Du hast eine saubere Handschrift, also legt man dir die Liste hin. Auf deiner Seite steht ein Name, den du kennst: Herzfeld, Jonas.
? Ausfüllen, wie befohlen. {judenzaehlung ~egon #liste, jonas.bez -2, wissen +1}
? Die Liste leer zurückgeben. {zaehlung_verweigert ~egon, jonas.bez +2, jonas.schuld +1}
` },
{ id: 'jonas_feldpost', zeit: '1915-05..1916-12', wenn: 'jonas.lebt', t: `
= brief
~ Ich fliege jetzt selbst. Beim Vater hängt mein Bild im Wartezimmer, zwischen den Zeugnissen. Er sagt, jetzt können sie nichts mehr sagen.
~ Dein Jonas
? Lang zurückschreiben. {jonas.bez +1}
? Eine Karte schicken. {brief_kurz}
` },
] });
})();

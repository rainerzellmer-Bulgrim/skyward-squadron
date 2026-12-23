(() => {
'use strict';
/* Akt IX: Blitz, 1939–1941. Zeitraffer-Fassung. */
K2.akt({ nr: 9, titel: 'Blitz', zeit: '1939-09..1941-06-21', frage: 'Einheiten und Einsatzorte',
fakten: {
  warschau: 'Du warst im September 1939 über Warschau.', fornebu: 'Du bist am 9. April 1940 in Norwegen gelandet.', landstrasse: 'Du hast 1940 auf eine Straße voller Flüchtlinge geschossen.', landstrasse_nein: 'Du hast 1940 eine Straße voller Flüchtlinge nicht angegriffen.',
  rotterdam: 'Du warst am 14. Mai 1940 über Rotterdam.', rotterdam_gedreht: 'Du hast am 14. Mai 1940 die roten Leuchtkugeln gesehen und abgedreht.', coventry: 'Du warst am 14. November 1940 über Coventry.', coventry_gehoert: 'Du hast den Angriff auf Coventry aus England miterlebt.',
  eben_emael: 'Du kennst den Hergang von Eben-Emael aus erster Hand.', kalle_tot: 'Kalle Jessen ist gefallen.', kreta_dorf: 'Du warst dabei, als auf Kreta ein Dorf bestraft wurde.', kreta_gewarnt: 'Du hast auf Kreta ein Dorf gewarnt.',
  harlow_verhoer: 'George Harlow hat dich nach seinem Bruder gefragt.', harlow_wahrheit: 'Du hast George Harlow gesagt, wie sein Bruder gestorben ist.', versteck: 'In deiner Wohnung haben Menschen gelebt, die nicht gemeldet waren.', versteck_nein: 'Du hast 1941 jemanden an der Tür abgewiesen.',
  davids_schirm: 'Du hast David Harlow am Fallschirm nicht beschossen.', strafversetzt: 'Du wurdest strafversetzt.', schueler_bestanden: 'Du hast Schülern beigebracht, wie man sich vor dem Befehl versteckt.',
  brief_kalle: 'Dein letzter Brief an Kalle ist zurückgekommen.', abgehoert: 'Man hat dich in England abgehört.', karikatur: 'Ernst Udet hat dich gezeichnet, mit großen Ohren.',
},
stationen: {
jag: { n: 'Jäger im Westen', zeit: '1939-09..1940-06', ort: 'Jever', bei: 'front2 jagd2 flug soldat', tuer: 'Zu den Jägern. Man braucht Alte, die den Jungen zeigen, wie es geht.', dann: 'ruf_truppe +1', weiter: 'kanal nj pow40 ostv', t: `
> Eine Messerschmitt ist enger als ein Sarg und schneller als jede Erinnerung. Neben dir sitzt Osterkamp, der auch schon das letzte Mal dabei war. Ihr seid die Einzigen, die nicht singen.` },
kg: { n: 'Kampfgeschwader', zeit: '1939-09..1940-06', ort: 'Delmenhorst', bei: 'front2 bomben2 flug soldat', tuer: 'Zum Kampfgeschwader.', dann: 'mehrmot +1', weiter: 'blitz nj pow40 ostv', t: `
> Vier Mann hinter Glas. Der Beobachter liegt vorn auf dem Bauch und sieht als Erster, was ihr trefft. Er wird im Lauf des Winters sehr still.` },
stuka: { n: 'Stuka', zeit: '1939-09..1940-06', ort: 'Neudorf', bei: 'front2 bomben2 flug soldat', tuer: 'Zu den Sturzkampffliegern.', dann: 'kunst +1, nerven +1', weiter: 'kanal kreta ostv pow40', t: `
> Du kippst sie über die Fläche, siebzig Grad, und der Boden kommt dir entgegen wie damals als Kind. An den Fahrwerksbeinen sitzen Sirenen. Sie sind für die unten. Du hörst sie auch.` },
tg: { n: 'Transport', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'front2 transport2 flug soldat', tuer: 'Zum Transportgeschwader, die alte Tante Ju fliegen.', wenn: '!kam.rep & !kam.lager', dann: 'mehrmot +1', weiter: 'kreta ug41 lehrer', t: `
> Es ist dasselbe Flugzeug wie bei der Lufthansa. Man hat die Sitze herausgenommen und die Vorhänge vergessen.` },
ll: { n: 'Luftlande', zeit: '1939-09..1940-06', ort: 'Hildesheim', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern, von denen niemand wissen darf.', dann: 'segel +1', weiter: 'kreta lehrer', t: `
> Seit November übt ihr ein einziges Dach. Niemand sagt, wo es steht. In der Halle liegt es als Modell, aus Gips, und jeder kennt seine Kuppel mit Nummer.` },
auf: { n: 'Fernaufklärer', zeit: '1939-09..1940-06', ort: 'Fritzlar', bei: 'front2 flug soldat', tuer: 'Zu den Fernaufklärern.', dann: 'wissen +2', weiter: 'blitz pow40 ostv ug41', t: `
> Achttausend Meter, Sauerstoff aus dem Schlauch, zwei Kameras. Du fotografierst Häfen, bevor es sie auf den Listen gibt. [englisch ? Den Funk der anderen verstehst du. Sie reden vom Wetter. | ]` },
kur: { n: 'Kurier und Lufthansa', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Kurierflüge, Berlin–Stockholm–Lissabon.', dann: 'geld +1, wissen +1', weiter: 'ug41 lehrer kreta', t: `
> In Lissabon brennt abends Licht. Am Flughafen stehen Engländer und Deutsche an derselben Kaffeebar und bestellen aneinander vorbei. Du kaufst Orangen, für zwei Haushalte.` },
ata: { n: 'In England', zeit: '1939-09..1940-06', ort: 'London', bei: 'england', tuer: 'Bleiben und sich nützlich machen.', dann: 'englisch', weiter: 'ata41', t: `
> Ein Ausschuss aus drei Herren prüft, ob du ein feindlicher Ausländer bist oder ein freundlicher. Im Mai 1940 ist das egal. Man bringt euch auf die Isle of Man, hinter Draht, in eine Pension mit Meerblick.` },
frk: { n: 'In Frankreich', zeit: '1939-09..1940-06', ort: 'Colombes', bei: 'frankreich haft', tuer: 'In Frankreich bleiben.', dann: 'nerven +1', weiter: 'ata41 resf', t: `
> Man sperrt euch in ein Stadion, alle Deutschen, auch die, die vor Deutschland geflohen sind. Es gibt Leberpastete aus Dosen, neun Tage lang. Im Juni öffnet jemand das Tor und ruft: Lauft.` },
bew: { n: 'Strafeinheit', zeit: '1939-10..1940-06', ort: 'Torgau', bei: 'soldat front2 straf', tuer: 'Sich in Uniform bewähren. So nennen sie es.', dann: 'strafversetzt #wehrpass, nerven +1', weiter: 'ostv ug41', t: `
> Kein Koppel, keine Schulterklappen, dafür Minen. Der Mann neben dir war Orchestermusiker und zählt die Schritte im Takt.` },
ug: { n: 'Doppelleben', zeit: '1939-09..1940-06', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'In Berlin leben, mit zwei Gesichtern.', dann: 'ruf_grund +1', weiter: 'ug41 lehrer', erbe: 'ug41', einstieg: 1, t: `
> [held = hannes ? Tagsüber fliegst du Maschinen ein. | Tagsüber stehst du an der Maschine.] [held = lene ? Abends sitzt ihr zu zweit unter einer Decke am Radio, und du liest London von fremden Lippen. | Abends hörst du London, unter einer Decke, mit dem Ohr am Stoff.] Auf der Straße ist es seit September dunkel, und das ist nützlich.` },
kanal: { n: 'Kanal', zeit: '1940-07..1941-06-21', ort: 'Wissant', bei: 'front2 jagd2 flug soldat', tuer: 'An den Kanal.', dann: 'nerven +1', weiter: 'jost afr nj42 rech pow42', zuege: 3, t: `
> Drüben sind die Kreidefelsen. Hinüber eine halbe Stunde, zehn Minuten Kampf, dann leuchtet die rote Lampe, und unter dir ist nur Wasser. Die Jungen nennen es Kanalkrankheit, wenn einer morgens Bauchweh hat.` },
blitz: { n: 'Nächte über England', zeit: '1940-07..1941-06-21', ort: 'Vannes', bei: 'front2 bomben2 flug soldat', tuer: 'Nächte über England.', dann: 'blind +1, nerven +1', weiter: 'kost nj42 pow42 rech', zuege: 3, t: `
> Ihr folgt einem Ton im Kopfhörer. Solange er gleichmäßig klingt, seid ihr richtig. Wenn er sich ändert, zählt ihr bis zehn. [poplar ? London, wieder London. Der Fluss liegt noch genau dort. | ]` },
kreta: { n: 'Kreta', zeit: '1941-05..1941-06-21', ort: 'Tanagra', bei: 'front2 transport2 flug soldat', tuer: 'Nach Griechenland, wo etwas vorbereitet wird.', dann: 'nerven +1', weiter: 'demj afr kost', t: `
> Staub, so dicht, dass die zweite Welle nicht starten kann, solange die erste landet. Unter den Olivenbäumen liegen Fallschirme wie Wäsche, die niemand abgenommen hat.` },
nj: { n: 'Nachtjagd', zeit: '1940-07..1941-06-21', ort: 'Leeuwarden', bei: 'front2 nacht2 flug soldat', tuer: 'Zur Nachtjagd, die gerade erst erfunden wird.', wenn: 'blind >= 1 | siege >= 1', dann: 'blind +1', weiter: 'nj42 rech', t: `
> Man gibt dir Karotten und eine rote Brille. Am Boden malt eine junge Frau mit Leuchtstift einen Punkt auf Glas. Der Punkt bist du.` },
lehrer: { n: 'Fluglehrer', zeit: '1940-07..1941-06-21', ort: 'Berlin-Gatow', bei: 'berlin flug lehrer', tuer: 'Fluglehrer werden.', dann: 'ruf_truppe +1', weiter: 'demj rech ug42 strf', t: `
> Früher hattest du für einen Schüler ein Jahr. Jetzt hast du neun Wochen. Du lehrst sie zuerst, wie man landet, wenn alles andere schiefgegangen ist.` },
pow40: { n: 'Gefangen in England', zeit: '1940-07..1941-06-21', ort: 'Cockfosters', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch, wissen +1', weiter: 'pow42', t: `
> Ein Zimmer für zwei, saubere Bettwäsche, ein Zellengenosse, der gern redet. Zu gern. [motor >= 3 ? In der Wand läuft ein Gerät. Man hört es, wenn man Motoren kennt. | Du wunderst dich, wie gut die Vernehmer Bescheid wissen.]` },
ata41: { n: 'Überführungsflieger', zeit: '1940-07..1941-06-21', ort: 'White Waltham', bei: 'england', tuer: 'Heraus aus dem Lager und etwas tun.', dann: 'englisch, ruf_truppe +1', weiter: 'ata42', t: `
> [held.fliegt & (harlow.bez >= 1 | harlow_post) ? Harlow unterschreibt für dich. Du fliegst neue Maschinen vom Werk zum Platz, ohne Funk, ohne Waffen, in dunkelblauer Uniform. Nach der Landung nimmst du die Mütze ab, damit niemand auf deinen Akzent achtet. | Man lässt dich nicht an Flugzeuge heran. Du schweißt Rümpfe in Castle Bromwich, und bei Alarm bleibst du an der Maschine, wie die anderen.]` },
ug41: { n: 'Versteck', zeit: '1940-07..1941-06-21', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'Nach Hause, nach Berlin. Dort wird es enger.', dann: 'ruf_grund +1', weiter: 'ug42 demj strf', erbe: 'ug42', einstieg: 1, zuege: 3, t: `
> Zwei Zimmer, Küche, Hängeboden. [versteckt >= 1 ? Der Hängeboden ist bewohnt. Man geht in Socken und zieht die Spülung nur, wenn du zu Hause bist. | Der Hängeboden ist leer. Du hast ihn trotzdem ausgefegt.]` },
ostv: { n: 'Vorbereitung Ost', zeit: '1941-02..1941-07-20', ort: 'Warschau', bei: 'front2 soldat osten', tuer: 'Nach Osten verlegen, ohne Angabe von Gründen.', dann: 'wissen +1', weiter: 'jost kost demj sugef strf', t: `
> Im Mai stehen so viele Flugzeuge auf den Wiesen bei Warschau, dass die Lerchen fortziehen. Offiziell ist es ein Manöver. Der Schlachter im Dorf fragt, wann es losgeht, er brauche mehr Därme.` },
resf: { n: 'Résistance', zeit: '1940-07..1941-06-21', ort: 'Toulouse', bei: 'frankreich geheim', tuer: 'Im Süden bleiben und sich denen anschließen, die nicht aufhören.', dann: 'ruf_grund +2, franzoesisch', weiter: 'res42 ata42', t: `
> Am Anfang sind es vier Leute und ein Vervielfältiger. Du verstehst Flugzeuge, also zählst du sie: wie viele, welche, wohin. [marcel.kennt ? Der Mann, der die Zettel abholt, ist Marcel. Er sagt nur: Ta magnéto? | Der Mann, der die Zettel abholt, sagt nie seinen Namen.]` },
},
szenen: [
{ id: 'warschau', art: 'fest', zeit: '1939-09-22..1939-09-27', bei: 'tg kg stuka auf', t: `
> Warschau. Aus Transportmaschinen schaufeln Soldaten Brandbomben aus der Tür, mit Kohlenschaufeln. Der Rauch steht so hoch wie ihr.
? Weiterfliegen. {warschau @Warschau ~otto, schuld +2}
? Abdrehen, „wegen Rauch“. {warschau @Warschau, akte +1, nerven +1}
` },
{ id: 'fornebu', art: 'fest', zeit: '1940-04-09', bei: 'tg jag', t: `
> Fornebu, 8.30 Uhr. Der Platz sollte erobert sein und ist es nicht. Der Tank reicht für zwanzig Minuten, der Rückweg dauert zwei Stunden.
? Landen, mitten hinein. {fornebu @Oslo, orden +1, nerven +1}
? Auf das Eis daneben. {fornebu @Oslo, ruf_truppe +1}
` },
{ id: 'dach', art: 'fest', zeit: '1940-05-10', bei: 'll', t: `
> Zwanzig nach vier, noch dunkel. Elf Segler am Seil, neun kommen an. Du setzt auf einer Wiese auf, unter der ein Fort liegt. Nach zwanzig Minuten schweigen die Kuppeln. Danach wartet ihr einen Tag, bis jemand kommt.
{wenn kalle.lebt & kalle_gelehrt}kalle: Genau wie im Gips. Nur dass im Gips keiner geschrien hat.
? Bei den Verwundeten bleiben. {eben_emael ~kalle, orden +1, ruf_truppe +1}
? Hinunter ins Werk, bis zur Panzertür. {eben_emael ~kalle, orden +2, nerven +2, schuld +1}
` },
{ id: 'kalle_dach', art: 'folge', zeit: '1940-05-12..1940-06', wenn: 'kalle.lebt & !bei.haft & stn != ll', t: `
= brief
~ Ich darf nicht schreiben, wo ich gelandet bin, aber es war ein Dach. Ohne das, was Du mir auf der Rhön gezeigt hast, wäre ich daneben gestanden. Oder darunter.
~ Dein Kalle
{wenn kalle_verantwortung}~ PS: Du hast gesagt, man haftet. Ich denke daran öfter, als mir lieb ist.
? „Ich bin stolz auf dich.“ {eben_emael ~kalle, kalle.bez +1}
? „Lass dich an eine Schule versetzen.“ {eben_emael ~kalle, kalle.vorsichtig = 1}
` },
{ id: 'rotterdam', art: 'fest', zeit: '1940-05-14', bei: 'kg', t: `
> Rotterdam, halb zwei. Am Boden verhandeln sie noch. Von der Maasinsel steigen rote Leuchtkugeln in den Rauch: abbrechen. Du siehst sie, oder du siehst Feuer.
? Abdrehen. {rotterdam_gedreht @Rotterdam #bordbuch} -> ab
? Auslösen. {rotterdam @Rotterdam #bordbuch, schuld +3} -> los
:ab
> Deine Gruppe dreht ab. Die andere hat nichts gesehen. Es genügt.
-> ende
:los
> Das Öl aus der Margarinefabrik läuft brennend durch die Straßen. Am Abend heißt es, Holland habe kapituliert, vor zwei Stunden.
` },
{ id: 'landstrasse', art: 'fest', zeit: '1940-05-18..1940-06-20', bei: 'jag stuka auf', t: `
> Befehl: Straße angreifen, damit sie verstopft. Auf der Straße sind Karren, Matratzen, ein Kinderwagen. Dazwischen drei Soldaten.
? Angreifen. {landstrasse @Frankreich #schiesskamera, schuld +3, nerven +1}
? Danebenschießen, in den Acker. {landstrasse_nein, nerven +1}
? Melden, die Straße sei leer. {landstrasse_nein, akte +1, ruf_grund +1}
` },
{ id: 'david', zeit: '1940-08..1941-04', bei: 'kanal', gew: 2, wenn: 'harlow.kennt | harlow_tot', t: `
> Ein Fallschirm neben dir, zwanzig Meter. Der Mann daran ist zwanzig und hat ein Gesicht, das du schon einmal gesehen hast, mit Ledernhaube und leeren Händen. [harlow_tot ? Du hast es auf einem Papier gesehen, am Abend, neben deinem Orden. | Auf seinem Fliegeranzug steht: Harlow.]
? Kreisen, bis der Rettungskutter ihn hat. {davids_schirm @Kanal, harlow.schuld +1, harlow.bez +1, nerven -1}
? Weiterfliegen. {}
` },
{ id: 'bruder_harlow', art: 'folge', zeit: '1940-08..1944', wenn: 'harlow_tot & bei.england', rolle: { captain: 'neu: harlow_bruder' }, t: `
> Der Vernehmer trägt Zivil und hat eine einzige Seite vor sich. Er spricht gutes Deutsch und stellt sich vor, was nicht üblich ist.
captain: George Harlow. Sie haben 1916 bei Bapaume meinen Bruder abgeschossen. Ich möchte nur eines wissen: Hat er sich gewehrt?
? „Er hatte eine Ladehemmung. Ich habe es gesehen.“ {harlow_verhoer ~harlow_bruder, harlow_wahrheit ~harlow_bruder, nerven +1, schuld -1} -> wahr
? „Ja. Er war gut.“ {harlow_verhoer ~harlow_bruder} -> luege
{wenn nummernblech}? Ihm das Nummernblech geben. {harlow_verhoer ~harlow_bruder, harlow_wahrheit ~harlow_bruder, schuld -1} -> wahr
:wahr
> Er schreibt nichts auf. Er bringt dir am nächsten Tag Tabak, und danach siehst du ihn nie wieder.
-> ende
:luege
captain: Danke. Meine Mutter wird das gern hören.
> An der Tür dreht er sich noch einmal um. Er hat die Akte gelesen. Er weiß es.
` },
{ id: 'coventry', art: 'fest', zeit: '1940-11-14', bei: 'blitz', t: `
> Unternehmen Mondscheinsonate. 515 Bomber, zehn Stunden lang, einer nach dem anderen. Du bist die Nummer 340 und brauchst kein Funkfeuer mehr. Man sieht die Stadt vom Kanal aus.
? Auslösen. {coventry @Coventry #bordbuch, schuld +3, orden +1}
? Über dem dunklen Rand auslösen. {coventry @Coventry #bordbuch, schuld +1, nerven +2}
` },
{ id: 'coventry_boden', art: 'fest', zeit: '1940-11-14', bei: 'england', wenn: 'held.fliegt', t: `
> Man hört sie die ganze Nacht, ein An- und Abschwellen, nicht synchron. Heinkel, sagst du. Der Mann neben dir fragt, woher du das weißt.
? Es ihm sagen. {coventry_gehoert @England, ruf_truppe +1}
? Mit ihm die Schläuche ausrollen. {coventry_gehoert @England, gerettet +1}
` },
{ id: 'kreta_dorf', art: 'fest', zeit: '1941-06-02..1941-06-12', bei: 'kreta', t: `
> In Kondomari haben Bauern sich gewehrt, mit Flinten und Sensen. Jetzt sollen alle Männer auf den Platz. Ein Offizier fotografiert. Auch die nächste Straße steht auf der Liste.
? Zusehen. {kreta_dorf @Kreta #foto, schuld +3, wissen +2}
? In der Nacht in das nächste Dorf gehen und warnen. {kreta_gewarnt @Kreta, gerettet +2, akte +1, ruf_grund +1}
? Auf dem Platz bleiben und Motoren richten. {kreta_dorf @Kreta, schuld +1, wissen +1}
` },
{ id: 'kalle_kreta', art: 'still', zeit: '1941-05-20..1941-05-28', held: 'alle', chance: .4, wenn: 'kalle.lebt & kalle.weg = segler & !kalle.vorsichtig', dann: 'stirbt kalle Kreta, kalle_tot, folge kalle_nachricht 1941-06..1942-03' },
{ id: 'kalle_nachricht', art: 'folge', zeit: '1941-06..1942-12', wenn: 'kalle_gelehrt', t: `
= brief
> Ein Brief kommt zurück, deiner. Auf dem Umschlag steht mit Blaustift: „Gefallen für Großdeutschland“. Innen steht noch: „Lieber Kalle, wenn du das liest, bist du wieder gelandet.“
? Ihn der Mutter nach Flensburg schicken. {ruf_truppe +1}
? Hinfahren. {nerven +1, ruf_truppe +1}
? Ihn behalten. {brief_kalle #brief}
` },
{ id: 'tuer', art: 'fest', zeit: '1940-09..1941-05', bei: 'berlin', held: 'alle', wenn: 'jonas.da | dora.da | ruth.da', rolle: { gast: 'jude & da' }, t: `
> Es klopft, zweimal kurz. $gast steht im Treppenhaus, ohne Koffer, damit niemand einen Koffer sieht.
gast: Nur eine Nacht.
? Zur Seite treten. {versteck ~kasulke, versteckt +1, gast.versteckt = 1, gast.bez +2, ruf_grund +2} -> ja
? „Morgen. Heute geht es nicht.“ {versteck_nein, gast.bez -2, schuld +2} -> nein
:ja
> Es ist die erste Nacht von sehr vielen. Um sechs geht gegenüber die Tür. Frau Kasulke holt die Milch und sieht auf zwei Paar Schuhe.
-> ende
:nein
> [held = lene ? Du legst die Hand an die Wand und spürst jede Stufe, auch die, die knarrt. | Die Schritte gehen hinunter. Du hörst jede Stufe und auch die, die knarrt.]
` },
{ id: 'schueler_rat', zeit: '1940-07..1941-06', bei: 'lehrer', t: `
> Ein Schüler fragt nach dem Unterricht, was man macht, wenn der Befehl falsch ist. Er flüstert, und trotzdem hören alle auf zu packen.
? „Motor stottern lassen. Das kann man üben.“ {schueler_bestanden, ruf_grund +1, akte +1}
? „Befehl ist Befehl.“ {ruf_partei +1, schuld +1}
? „Fragen Sie mich das unter vier Augen.“ {schueler_bestanden, ruf_truppe +1}
` },
{ id: 'otto_akte', ort: 'Berlin', zeit: '1939-09..1941-05', wenn: 'otto.da & akte >= 1', t: `
> Otto Pohl legt dir den Finger auf die Motorhaube, wie früher.
otto: [wahr.otto = partei ? Ich habe geschrieben, dass du zuverlässig bist. Frag mich nicht, wem. | Da hat einer nach dir gefragt. Ich habe ihm vom Vergaser erzählt, eine Stunde lang.]
? Ihm die Hand geben. {otto.bez +1}
? Fragen, wer gefragt hat. {wissen +1}
` },
{ id: 'udet', zeit: '1940-07..1941-06', bei: 'berlin stab', wenn: 'ruf_presse >= 3 | siege >= 5', t: `
> Ernst Udet, inzwischen Generalluftzeugmeister, zeichnet auf der Rückseite eines Produktionsplans Karikaturen. Auf einer bist du, mit großen Ohren. Er sieht aus wie jemand, der nicht mehr schläft.
udet: Bleiben Sie noch. Der Kaffee ist echt.
? Bis zum Morgen mit ihm sitzen. {karikatur #zeichnung, ruf_presse +1}
? Ihn fragen, ob die Zahlen auf der Vorderseite stimmen. {wissen +2, karikatur #zeichnung}
` },
{ id: 'kind_einberufen', ort: 'Berlin', art: 'fest', zeit: '1939-10..1941-05', held: 'alle', wenn: 'kind1.lebt & held != kind1 & kind1.alter >= 18 & kind1.mann', t: `
= formular
> Einberufung. $kind1 hält das Blatt so, dass du es nicht lesen musst. [kind1.fliegt ? Zur Luftwaffe, steht darauf. | Infanterie, steht darauf.]
? „Komm zurück.“ {kind1.bez +1, kind1.front = 1}
? Ihm zeigen, wie man sich krank macht. {kind1.bez +1, kind1.front = 0, akte +1}
? Ihm die Hand geben. {kind1.front = 1}
` },
{ id: 'juni22', art: 'fest', zeit: '1941-06-22', bei: 'ostv', t: `
> Viertel nach drei, Morgendämmerung. Auf den Plätzen drüben stehen die Maschinen in Reihen, blank geputzt, und an der letzten Halle hängt jemand Wäsche auf.
? Mitfliegen. {nerven +1, wissen +1} -> mit
? Den Motor nicht anspringen lassen. {akte +1, ruf_grund +1} -> aus
:mit
% heil 74, gefangen 14 kann.haft, wund 8, gefallen 4
:heil
> Fünfmal an einem Tag. Am Abend stehen die Lerchen wieder über der Wiese, und jemand sagt: bis Weihnachten.
-> ende
:gefangen
{dann gefangen = 1}
> Eine einzige Kugel, von unten, aus einem Gewehr. Du landest in einem Haferfeld, das höher ist als du.
-> ende
:wund
{dann verwundet +1}
> Der Motor kocht, und du kochst mit. Du kommst bis zum eigenen Platz und nicht weiter.
-> ende
:gefallen
{dann stirbt held Osten}
> Am ersten Tag, vor dem Frühstück.
-> ende
:aus
> Der Wart sieht dich an, sieht die Zündkerzen an und schreibt „Feuchtigkeit“. Um Mittag springt er wieder an.
` },
{ id: 'isle_of_man', art: 'fest', zeit: '1940-05-20..1940-06', bei: 'ata', held: 'alle', t: `
> Hinter dem Draht auf der Isle of Man gibt es eine Universität, ein Streichquartett und einen Mann, der jeden Morgen Hitler nachmacht, um die Leute zum Aufstehen zu bringen. Die Posten finden es komisch. Ihr auch, bis zehn Uhr.
? Einen Kurs geben: Warum ein Flugzeug fliegt. {ruf_truppe +1, wissen +1}
? Am Zaun stehen und die Hurricanes zählen. {wissen +1}
` },
{ id: 'stadion', art: 'fest', zeit: '1939-09-10..1939-10', bei: 'frk', held: 'alle', t: `
> Neben dir schläft ein Philosoph auf seiner Aktentasche. Er lässt sie nicht einmal beim Essen los. Darin sei ein Manuskript, sagt er, es sei wichtiger als er.
? Sie ihm eine Nacht lang bewachen. {ruf_truppe +1}
? Ihm sagen, dass nichts wichtiger ist als er. {ruf_grund +1}
` },
{ id: 'feld_zaehlen', art: 'fest', zeit: '1940-09..1941-05', bei: 'resf', held: 'alle', t: `
> Du zählst Flugzeuge am Platz von Francazal und schreibst sie als Kochrezept auf: zwölf Eier, zwei Hähnchen, ein Kilo Mehl. Der Bote fragt, was das Mehl bedeutet.
? „Dass sie nach Süden fliegen.“ {ruf_grund +1, wissen +1}
? „Dass wir auch Hunger haben.“ {ruf_truppe +1}
` },
{ id: 'cockfosters', art: 'fest', zeit: '1940-09..1941-06', bei: 'pow40', t: `
> Der Vernehmer weiß, wann du zuletzt Urlaub hattest und dass in eurer Messe der Kühlschrank kaputt ist. Er bietet dir eine Zigarette an und sagt, er wolle gar nichts wissen, er wolle sich nur unterhalten.
? Dich unterhalten. {ruf_truppe -1, wissen +1, abgehoert #abhoerprotokoll}
? Name, Dienstgrad, Nummer. {ruf_truppe +1}
{wenn poplar}? Ihn nach einer Schule in Poplar fragen. {nerven +1, wissen +1, poplar ~harlow_bruder}
` },
{ id: 'erbe_40', zeit: '1939-09..1941-06', bei: 'berlin', held: 'erben', t: `
> Auf dem Amt für Lebensmittelkarten sitzt Maaß' Neffe. Er zählt die Köpfe in eurem Haushalt und kommt auf einen weniger als die Brotkrümel.
? „Wir haben Mäuse.“ {ruf_grund +1}
? Ihm eine Marke zu viel hinlegen. {geld -1}
` },
] });
})();

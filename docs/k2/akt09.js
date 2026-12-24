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
@ flugplatz | me109 64 66 s130 boden steht | oberst l | flieger ml froh | du r
> Eine Messerschmitt ist enger als ein Sarg und schneller als jede Erinnerung. Neben dir sitzt Osterkamp, der auch schon das letzte Mal dabei war. Die Jungen singen. Ihr zwei nicht.` },
kg: { n: 'Kampfgeschwader', zeit: '1939-09..1940-06', ort: 'Delmenhorst', bei: 'front2 bomben2 flug soldat', tuer: 'Zum Kampfgeschwader.', dann: 'mehrmot +1', weiter: 'blitz nj pow40 ostv', t: `
@ luft | he111 52 48 s210 g-24
> Vier Mann hinter Glas. Der Beobachter liegt vorn auf dem Bauch und sieht als Erster, was ihr trefft. Er wird im Lauf des Winters sehr still.` },
stuka: { n: 'Stuka', zeit: '1939-09..1940-06', ort: 'Neudorf', bei: 'front2 bomben2 flug soldat', tuer: 'Zu den Sturzkampffliegern.', dann: 'kunst +1, nerven +1', weiter: 'kanal kreta ostv pow40', t: `
@ luft | ju87 60 44 s180 g-20 n-50 | du l nah haube leder
> Du kippst sie über die Fläche, siebzig Grad, und der Boden kommt dir entgegen wie damals als Kind. An den Fahrwerksbeinen sitzen Sirenen. Sie sind für die unten. Du hörst sie auch.` },
tg: { n: 'Transport', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'front2 transport2 flug soldat', tuer: 'Zum Transportgeschwader, die alte Tante Ju fliegen.', wenn: '!kam.rep & !kam.lager', dann: 'mehrmot +1', weiter: 'kreta ug41 lehrer', t: `
@ flugplatz | ju52 60 62 s180 boden steht | soldat l helm +gewehr | du r
> Es ist dasselbe Flugzeug wie bei der Lufthansa. Man hat die Sitze herausgenommen. Die Vorhänge hat man vergessen.` },
ll: { n: 'Luftlande', zeit: '1939-09..1940-06', ort: 'Hildesheim', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern, von denen niemand wissen darf.', dann: 'segel +1', weiter: 'kreta lehrer', t: `
@ halle | tafel 50 74 s130 | soldat l helm zeigt | soldat ml helm | du r
> Seit November übt ihr die Landung auf einem einzigen Dach. Niemand sagt, wo es steht. In der Halle liegt es als Modell, aus Gips, und jeder kennt seine Kuppel mit Nummer.` },
auf: { n: 'Fernaufklärer', zeit: '1939-09..1940-06', ort: 'Fritzlar', bei: 'front2 flug soldat', tuer: 'Zu den Fernaufklärern.', dann: 'wissen +2', weiter: 'blitz pow40 ostv ug41', t: `
@ luft | he111 54 44 s190 g-24 h20
> Achttausend Meter, Sauerstoff aus dem Schlauch, zwei Kameras. Du fotografierst Häfen, bevor es sie auf den Listen gibt. [englisch ? Den Funk der anderen verstehst du. Sie reden vom Wetter. | ]` },
kur: { n: 'Kurier und Lufthansa', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Kurierflüge, Berlin–Stockholm–Lissabon.', dann: 'geld +1, wissen +1', weiter: 'ug41 lehrer kreta', t: `
@ flugplatz abend | herr l +glas homburg | herr ml +glas offizier schirm | du r schirm anzug
> In Lissabon brennt abends Licht. Am Flughafen stehen Engländer und Deutsche an derselben Kaffeebar und bestellen aneinander vorbei. Du kaufst Orangen, für zwei Haushalte.` },
ata: { n: 'In England', zeit: '1939-09..1940-06', ort: 'London', bei: 'england', tuer: 'Bleiben und sich nützlich machen.', dann: 'englisch', weiter: 'ata41', t: `
@ amt | herr l barhaupt | herr ml kinn barhaupt | tommy m schirm | du r
> Ein Ausschuss aus drei Herren prüft, ob du ein feindlicher Ausländer bist oder ein freundlicher. Im Mai 1940 ist das egal. Man bringt euch auf die Isle of Man, hinter Draht, in eine Pension mit Meerblick.` },
frk: { n: 'In Frankreich', zeit: '1939-09..1940-06', ort: 'Colombes', bei: 'frankreich haft', tuer: 'In Frankreich bleiben.', dann: 'nerven +1', weiter: 'ata41 resf', t: `
@ tribuene | herr l sitzt muede | alter_ ml sitzt | poilu 72 weit helm | du r
> Man sperrt euch in ein Stadion, alle Deutschen, auch die, die vor Deutschland geflohen sind. Es gibt Leberpastete aus Dosen, neun Tage lang. Im Juni öffnet jemand das Tor und ruft: Lauft.` },
bew: { n: 'Strafeinheit', zeit: '1939-10..1940-06', ort: 'Torgau', bei: 'soldat front2 straf', tuer: 'Sich in Uniform bewähren. So nennen sie es.', dann: 'strafversetzt #wehrpass, nerven +1', weiter: 'ostv ug41', t: `
@ land rauch | soldat 24 weit kniet | soldat 44 weit kniet | du r nah
> Kein Koppel, keine Schulterklappen, dafür Minen, die ihr mit der Hand räumt. Der Mann neben dir war Orchestermusiker und zählt die Schritte im Takt.` },
ug: { n: 'Doppelleben', zeit: '1939-09..1940-06', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'In Berlin leben, mit zwei Gesichtern.', dann: 'ruf_grund +1', weiter: 'ug41 lehrer', erbe: 'ug41', einstieg: 1, t: `
@ stube nacht +tisch | grammophon 62 92 s80 | du ml nah ohr
> [held = hannes ? Tagsüber fliegst du Maschinen ein. | Tagsüber stehst du an der Maschine.] [held = lene ? Abends sitzt ihr zu zweit unter einer Decke am Radio, und du liest London von fremden Lippen. | Abends hörst du London, unter einer Decke, mit dem Ohr am Stoff.] Darauf steht Zuchthaus. Auf der Straße ist es seit September dunkel, und das ist nützlich.` },
kanal: { n: 'Kanal', zeit: '1940-07..1941-06-21', ort: 'Wissant', bei: 'front2 jagd2 flug soldat', tuer: 'An den Kanal.', dann: 'nerven +1', weiter: 'jost afr nj42 rech pow42', zuege: 3, t: `
@ meer | me109 34 34 s140 g-24 | me109 72 54 s180 g-24
> Drüben sind die Kreidefelsen. Hinüber eine halbe Stunde, zehn Minuten Kampf, dann leuchtet die rote Lampe für den Sprit, und unter dir ist nur Wasser. Die Jungen nennen es Kanalkrankheit, wenn einer morgens Bauchweh hat.` },
blitz: { n: 'Nächte über England', zeit: '1940-07..1941-06-21', ort: 'Vannes', bei: 'front2 bomben2 flug soldat', tuer: 'Nächte über England.', dann: 'blind +1, nerven +1', weiter: 'kost nj42 pow42 rech', zuege: 3, t: `
@ luft nacht | he111 50 42 s190 g-24 | scheinwerfer 30 104 | scheinwerfer 78 104
> Ihr folgt einem Ton im Kopfhörer. Solange er gleichmäßig klingt, seid ihr richtig. Wenn er sich ändert, zählt ihr bis zehn. [poplar ? London, wieder London. Der Fluss liegt noch genau dort. | ]` },
kreta: { n: 'Kreta', zeit: '1941-05..1941-06-21', ort: 'Tanagra', bei: 'front2 transport2 flug soldat', tuer: 'Nach Griechenland, wo etwas vorbereitet wird.', dann: 'nerven +1', weiter: 'demj afr kost', t: `
@ dorf rauch | fallschirm 26 60 s80 | fallschirm 60 44 s60 | ju52 74 24 s90 g-20
> Staub, so dicht, dass die zweite Welle nicht starten kann, solange die erste landet. Unter den Olivenbäumen liegen Fallschirme wie Wäsche, die niemand abgenommen hat.` },
nj: { n: 'Nachtjagd', zeit: '1940-07..1941-06-21', ort: 'Leeuwarden', bei: 'front2 nacht2 flug soldat', tuer: 'Zur Nachtjagd, die gerade erst erfunden wird.', wenn: 'blind >= 1 | siege >= 1', dann: 'blind +1', weiter: 'nj42 rech', t: `
@ amt nacht | frau ml zeigt | tafel 50 70 s120 | du r
> Für die Augen gibt man dir Karotten und eine rote Brille. Am Boden malt eine junge Frau mit Leuchtstift einen Punkt auf Glas. Der Punkt bist du.` },
lehrer: { n: 'Fluglehrer', zeit: '1940-07..1941-06-21', ort: 'Berlin-Gatow', bei: 'berlin flug lehrer', tuer: 'Fluglehrer werden.', dann: 'ruf_truppe +1', weiter: 'demj rech ug42 strf', t: `
@ flugplatz | cub 60 66 s110 boden steht | flieger l haube angst leder | du r
> Früher hattest du für einen Schüler ein Jahr. Jetzt hast du neun Wochen. Du lehrst sie zuerst, wie man landet, wenn alles andere schiefgegangen ist.` },
pow40: { n: 'Gefangen in England', zeit: '1940-07..1941-06-21', ort: 'Cockfosters', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch, wissen +1', weiter: 'pow42', t: `
@ zelle | herr l lacht barhaupt pullover | du r pullover barhaupt
> Ein Zimmer für zwei, saubere Bettwäsche, ein Zellengenosse, der gern redet. Zu gern. Vielleicht gehört er zu ihnen. [motor >= 3 ? In der Wand läuft ein Gerät. Man hört es, wenn man Motoren kennt. | Du wunderst dich, wie gut die Vernehmer Bescheid wissen.]` },
ata41: { n: 'Überführungsflieger', zeit: '1940-07..1941-06-21', ort: 'White Waltham', bei: 'england', tuer: 'Heraus aus dem Lager und etwas tun.', dann: 'englisch, ruf_truppe +1', weiter: 'ata42', t: `
@ flugplatz | spitfire 60 64 s140 boden steht | du r
> [held.fliegt & (harlow.bez >= 1 | harlow_post) ? Harlow unterschreibt für dich. Du fliegst neue Maschinen vom Werk zum Platz, ohne Funk, ohne Waffen, in dunkelblauer Uniform. Nach der Landung nimmst du die Mütze ab, damit niemand auf deinen Akzent achtet. | Man lässt dich nicht an Flugzeuge heran. Du schweißt Rümpfe in Castle Bromwich, und bei Alarm bleibst du an der Maschine, wie die anderen.]` },
ug41: { n: 'Versteck', zeit: '1940-07..1941-06-21', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'Nach Hause, nach Berlin. Dort wird es enger.', dann: 'ruf_grund +1', weiter: 'ug42 demj strf', erbe: 'ug42', einstieg: 1, zuege: 3, t: `
@ stube nacht | du ml seite
> Zwei Zimmer, Küche, darüber ein Hängeboden, gerade hoch genug zum Liegen. [versteckt >= 1 ? Der Hängeboden ist bewohnt. Man geht in Socken und zieht die Spülung nur, wenn du zu Hause bist. | Der Hängeboden ist leer. Du hast ihn trotzdem ausgefegt.]` },
ostv: { n: 'Vorbereitung Ost', zeit: '1941-02..1941-07-20', ort: 'Warschau', bei: 'front2 soldat osten', tuer: 'Nach Osten verlegen, ohne Angabe von Gründen.', dann: 'wissen +1', weiter: 'jost kost demj sugef strf', t: `
@ land | me109 24 66 s70 boden steht | me109 48 70 s80 boden steht | he111 76 62 s90 boden steht | meister l schuerze | du r
> Im Mai stehen so viele Flugzeuge auf den Wiesen bei Warschau, dass die Lerchen fortziehen. Offiziell ist es ein Manöver. Der Schlachter im Dorf weiß es besser:
meister: Wann geht es denn los gegen die Russen? Ich brauche mehr Därme für die Wurst.` },
resf: { n: 'Résistance', zeit: '1940-07..1941-06-21', ort: 'Toulouse', bei: 'frankreich geheim', tuer: 'Im Süden bleiben und sich denen anschließen, die nicht aufhören.', dann: 'ruf_grund +2, franzoesisch', weiter: 'res42 ata42', t: `
@ huegel | du ml kniet +buch | marcel r schieber
> Am Anfang sind es vier Leute und ein Vervielfältiger. Du verstehst Flugzeuge, also zählst du sie: wie viele, welche, wohin. [marcel.kennt ? Der Mann, der die Zettel abholt, ist Marcel. Er sagt nur: „Ta magnéto?“ Wie geht es deinem Magneten? Er hat dich nicht vergessen. | Der Mann, der die Zettel abholt, sagt nie seinen Namen.]` },
},
szenen: [
{ id: 'warschau', art: 'fest', zeit: '1939-09-22..1939-09-27', bei: 'tg kg stuka auf', t: `
@ kabine | soldat l helm hebt | soldat ml helm haelt | kiste 54 94 s90 | du r nah
> Warschau. Aus Transportmaschinen schaufeln Soldaten Brandbomben aus der Tür, mit Kohlenschaufeln. Der Rauch steht so hoch, wie ihr fliegt.
? Weiterfliegen. {warschau @Warschau ~otto, schuld +2}
? Abdrehen, „wegen Rauch“. {warschau @Warschau, akte +1, nerven +1}
` },
{ id: 'fornebu', art: 'fest', zeit: '1940-04-09', bei: 'tg jag', t: `
@ flugplatz schnee | ju52 62 56 s140 g-24 | explosion 26 84 s60 | bruch 82 88 s60
> Fornebu, 8.30 Uhr. Der Flugplatz von Oslo sollte erobert sein und ist es nicht. Der Tank reicht für zwanzig Minuten, der Rückweg dauert zwei Stunden.
? Landen, mitten hinein. {fornebu @Oslo, orden +1, nerven +1}
? Auf das Eis daneben. {fornebu @Oslo, ruf_truppe +1}
` },
{ id: 'dach', art: 'fest', zeit: '1940-05-10', bei: 'll', t: `
@ huegel nacht | segler 66 70 s150 boden steht | kanone 26 80 s80 | soldat 40 weit helm geht | soldat 52 weit helm geht | du l nah helm
> Zwanzig nach vier, noch dunkel. Elf Segler am Seil, neun kommen an. Du setzt auf einer Wiese auf, unter der ein Fort liegt: Eben-Emael, der Schlüssel zu Belgien. Nach zwanzig Minuten schweigen die Kuppeln. Danach wartet ihr einen Tag, bis jemand kommt.
{wenn kalle.lebt & kalle_gelehrt}kalle: Genau wie im Gips. Nur dass im Gips keiner geschrien hat.
? Bei den Verwundeten bleiben. {eben_emael ~kalle, orden +1, ruf_truppe +1}
? Hinunter ins Werk, bis zur Panzertür. {eben_emael ~kalle, orden +2, nerven +2, schuld +1}
` },
{ id: 'kalle_dach', art: 'folge', zeit: '1940-05-12..1940-06', wenn: 'kalle.lebt & !bei.haft & stn != ll', t: `
= brief
@ zelt | du ml +brief
~ Ich darf nicht schreiben, wo ich gelandet bin, aber es war ein Dach. Ohne das, was Du mir auf der Rhön gezeigt hast, wäre ich daneben gelandet. Oder ich läge darunter.
~ Dein Kalle
{wenn kalle_verantwortung}~ PS: Du hast gesagt, oben trägt man selbst die Verantwortung. Ich denke daran öfter, als mir lieb ist.
? „Ich bin stolz auf dich.“ {eben_emael ~kalle, kalle.bez +1}
? „Lass dich an eine Schule versetzen.“ {eben_emael ~kalle, kalle.vorsichtig = 1}
` },
{ id: 'rotterdam', art: 'fest', zeit: '1940-05-14', bei: 'kg', t: `
@ luft rauch | glut 60 104 s70 | he111 62 34 s150 g-24 | du l nah haube leder
> Rotterdam, halb zwei. Am Boden verhandeln sie noch. Von der Maasinsel steigen rote Leuchtkugeln in den Rauch: abbrechen. Du siehst sie, oder du siehst Feuer.
? Abdrehen. {rotterdam_gedreht @Rotterdam #bordbuch} -> ab
? Auslösen. {rotterdam @Rotterdam #bordbuch, schuld +3} -> los
:ab
@ luft | he111 52 44 s190 g150 r24
> Deine Gruppe dreht ab. Die andere hat nichts gesehen. Eine genügt für eine Stadt.
-> ende
:los
@ ruinen brand
> Das Öl aus der Margarinefabrik läuft brennend durch die Straßen. Am Abend heißt es, Holland habe kapituliert, vor zwei Stunden.
` },
{ id: 'landstrasse', art: 'fest', zeit: '1940-05-18..1940-06-20', bei: 'jag stuka auf', t: `
@ land | pferd 22 78 s60 | alter_ 32 weit geht | frau 44 weit geht +koffer | kind 52 weit geht | soldat 66 weit geht | me109 78 26 s90 g200
> Befehl: Straße angreifen, damit sie verstopft. Auf der Straße sind Karren, Matratzen, ein Kinderwagen. Dazwischen drei Soldaten.
? Angreifen. {landstrasse @Frankreich #schiesskamera, schuld +3, nerven +1}
? Danebenschießen, in den Acker. {landstrasse_nein, nerven +1}
? Melden, die Straße sei leer. {landstrasse_nein, akte +1, ruf_grund +1}
` },
{ id: 'david', zeit: '1940-08..1941-04', bei: 'kanal', gew: 2, wenn: 'harlow.kennt | harlow_tot', t: `
@ luft | fallschirm 64 60 s130 | du l nah haube leder
> Ein Fallschirm neben dir, zwanzig Meter. Der Mann daran ist zwanzig und hat ein Gesicht, das du schon einmal gesehen hast, unter einer Lederhaube, mit leeren Händen. [harlow_tot ? Du hast es auf einem Papier gesehen, am Abend, neben deinem Orden. | Auf seinem Fliegeranzug steht: Harlow.]
? Kreisen, bis der Rettungskutter ihn hat. {davids_schirm @Kanal, harlow.schuld +1, harlow.bez +1, nerven -1}
? Weiterfliegen. {}
` },
{ id: 'bruder_harlow', art: 'folge', zeit: '1940-08..1944', wenn: 'harlow_tot & bei.england', rolle: { captain: 'neu: harlow_bruder' }, t: `
@ amt +schreibtisch | captain l | du r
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
@ luft nacht | glut 50 88 s110 | he111 24 26 s90 g-24 | he111 56 44 s140 g-24 | he111 84 24 s70 g-24
> Unternehmen Mondscheinsonate. 515 Bomber, zehn Stunden lang, einer nach dem anderen. Du bist die Nummer 340 und brauchst kein Funkfeuer mehr. Man sieht Coventry vom Kanal aus brennen.
? Auslösen. {coventry @Coventry #bordbuch, schuld +3, orden +1}
? Über dem dunklen Rand auslösen. {coventry @Coventry #bordbuch, schuld +1, nerven +2}
` },
{ id: 'coventry_boden', art: 'fest', zeit: '1940-11-14', bei: 'england', wenn: 'held.fliegt', t: `
@ strasse nacht | scheinwerfer 24 90 | tommy l helm ohr | du r
> Man hört sie die ganze Nacht, ein An- und Abschwellen.
held: Heinkel. Die Motoren laufen nicht synchron.
tommy: Und woher wissen Sie das?
? Es ihm sagen. {coventry_gehoert @England, ruf_truppe +1}
? Mit ihm die Schläuche ausrollen. {coventry_gehoert @England, gerettet +1}
` },
{ id: 'kreta_dorf', art: 'fest', zeit: '1941-06-02..1941-06-12', bei: 'kreta', t: `
@ dorf | bauer 24 weit hebt | alter_ 34 weit hebt | bauer 44 weit hebt | soldat 60 weit helm +gewehr | offizier 72 weit +kamera | du r nah
> In Kondomari haben Bauern sich gewehrt, mit Flinten und Sensen. Jetzt sollen alle Männer auf den Platz. Ein Offizier fotografiert. Auch die nächste Straße steht auf der Liste.
? Zusehen. {kreta_dorf @Kreta #foto, schuld +3, wissen +2}
? In der Nacht in das nächste Dorf gehen und warnen. {kreta_gewarnt @Kreta, gerettet +2, akte +1, ruf_grund +1}
? Auf dem Platz bleiben und Motoren richten. {kreta_dorf @Kreta, schuld +1, wissen +1}
` },
{ id: 'kalle_kreta', art: 'still', zeit: '1941-05-20..1941-05-28', held: 'alle', chance: .4, wenn: 'kalle.lebt & kalle.weg = segler & !kalle.vorsichtig', dann: 'stirbt kalle Kreta, kalle_tot, folge kalle_nachricht 1941-06..1942-03' },
{ id: 'kalle_nachricht', art: 'folge', zeit: '1941-06..1942-12', wenn: 'kalle_gelehrt', t: `
= brief
@ stube | du ml +brief traurig
> Ein Brief kommt zurück, deiner. Auf dem Umschlag steht mit Blaustift: „Gefallen für Großdeutschland“. Innen steht noch: „Lieber Kalle, wenn du das liest, bist du wieder gelandet.“
? Ihn der Mutter nach Flensburg schicken. {ruf_truppe +1}
? Hinfahren. {nerven +1, ruf_truppe +1}
? Ihn behalten. {brief_kalle #brief}
` },
{ id: 'tuer', art: 'fest', zeit: '1940-09..1941-05', bei: 'berlin', held: 'alle', wenn: 'jonas.da | dora.da | ruth.da', rolle: { gast: 'jude & da' }, t: `
@ treppe nacht | gast l nah angst mantel | du r
> Es klopft, zweimal kurz. $gast steht im Treppenhaus, ohne Koffer, damit niemand einen Koffer sieht.
gast: Nur eine Nacht.
? Zur Seite treten. {versteck ~kasulke, versteckt +1, gast.versteckt = 1, gast.bez +2, ruf_grund +2} -> ja
? „Morgen. Heute geht es nicht.“ {versteck_nein, gast.bez -2, schuld +2} -> nein
:ja
@ stube nacht | gast 34 sitzt mantel muede | du r
> Es ist die erste Nacht von sehr vielen. Um sechs geht gegenüber die Tür. Frau Kasulke holt die Milch und sieht auf zwei Paar Schuhe.
-> ende
:nein
@ treppe nacht | gast 34 weit hinten geht mantel
> [held = lene ? Du legst die Hand an die Wand und spürst jede Stufe, auch die, die knarrt. | Die Schritte gehen hinunter. Du hörst jede Stufe und auch die, die knarrt.]
` },
{ id: 'schueler_rat', zeit: '1940-07..1941-06', bei: 'lehrer', t: `
@ klasse | schueler l luftwaffe barhaupt angst | flieger 40 weit barhaupt | flieger 54 weit barhaupt | du r
> Nach dem Unterricht bleibt einer stehen. Er flüstert, und trotzdem hören alle auf zu packen.
schueler (angst): Was macht man, wenn der Befehl falsch ist?
? „Motor stottern lassen. Das kann man üben.“ {schueler_bestanden, ruf_grund +1, akte +1}
? „Befehl ist Befehl.“ {ruf_partei +1, schuld +1}
? „Fragen Sie mich das unter vier Augen.“ {schueler_bestanden, ruf_truppe +1}
` },
{ id: 'otto_akte', ort: 'Berlin', zeit: '1939-09..1941-05', wenn: 'otto.da & akte >= 1', t: `
@ halle | motor 56 78 s120 | otto l | du r
> Otto Pohl legt dir den Finger auf die Motorhaube, wie früher.
otto: [wahr.otto = partei ? Ich habe geschrieben, dass du zuverlässig bist. Frag mich nicht, wem. | Da hat einer nach dir gefragt. Ich habe ihm vom Vergaser erzählt, eine Stunde lang.]
? Ihm die Hand geben. {otto.bez +1}
? Fragen, wer gefragt hat. {wissen +1}
` },
{ id: 'udet', zeit: '1940-07..1941-06', bei: 'berlin stab', wenn: 'ruf_presse >= 3 | siege >= 5', t: `
@ buero nacht +schreibtisch | udet ml +pinsel muede | du r
> Ernst Udet, inzwischen Generalluftzeugmeister, zeichnet auf der Rückseite eines Produktionsplans Karikaturen. Auf einer bist du, mit großen Ohren. Er sieht aus wie jemand, der nicht mehr schläft.
udet: Bleiben Sie noch. Der Kaffee ist echt.
? Bis zum Morgen mit ihm sitzen. {karikatur #zeichnung, ruf_presse +1}
? Ihn fragen, ob die Zahlen auf der Vorderseite stimmen. {wissen +2, karikatur #zeichnung}
` },
{ id: 'kind_einberufen', ort: 'Berlin', art: 'fest', zeit: '1939-10..1941-05', held: 'alle', wenn: 'kind1.lebt & held != kind1 & kind1.alter >= 18 & kind1.mann', t: `
= formular
@ kueche +tisch | kind1 l +brief | du r
> Einberufung. $kind1 hält das Blatt so, dass du es nicht lesen musst. [kind1.fliegt ? Zur Luftwaffe, steht darauf. | Infanterie, steht darauf.]
? „Komm zurück.“ {kind1.bez +1, kind1.front = 1}
? Ihm zeigen, wie man sich krank macht. {kind1.bez +1, kind1.front = 0, akte +1}
? Ihm die Hand geben. {kind1.front = 1}
` },
{ id: 'juni22', art: 'fest', zeit: '1941-06-22', bei: 'ostv', t: `
@ flugplatz | me109 60 26 s130 g-24 | me109 84 14 s80 g-24 | du l nah haube leder
> Viertel nach drei, Morgendämmerung. Es geht gegen die Sowjetunion. Auf den Plätzen drüben stehen die Maschinen in Reihen, blank geputzt, und an der letzten Halle hängt jemand Wäsche auf.
? Mitfliegen. {nerven +1, wissen +1} -> mit
? Den Motor nicht anspringen lassen. {akte +1, ruf_grund +1} -> aus
:mit
% heil 74, gefangen 14 kann.haft, wund 8, gefallen 4
:heil
> Fünfmal an einem Tag. Am Abend stehen die Lerchen wieder über der Wiese, und jemand sagt: bis Weihnachten.
-> ende
:gefangen
{dann gefangen = 1}
@ land rauch | rotarmist l +gewehr | rotarmist 34 weit +gewehr | du r hebt wunde
> Eine einzige Kugel, von unten, aus einem Gewehr. Du landest in einem Haferfeld, das höher ist als du.
-> ende
:wund
{dann verwundet +1}
@ lazarett | du ml nah verband
> Der Motor kocht, und du kochst mit. Du kommst bis zum eigenen Platz und nicht weiter.
-> ende
:gefallen
{dann stirbt held Osten}
@ land rauch flach | bruch 60 90 s110
> Am ersten Tag, vor dem Frühstück.
-> ende
:aus
@ flugplatz | me109 60 66 s120 boden steht | meister l kinn | du r
> Der Wart sieht dich an, sieht die Zündkerzen an und schreibt „Feuchtigkeit“. Um Mittag springt der Motor wieder an.
` },
{ id: 'isle_of_man', art: 'fest', zeit: '1940-05-20..1940-06', bei: 'ata', held: 'alle', t: `
@ lager | herr l hebt zorn mantel barhaupt | alter_ 40 weit lacht | herr 52 weit lacht | tommy 72 weit helm lacht | du r
> Hinter dem Draht auf der Isle of Man gibt es eine Universität, ein Streichquartett und einen Mann, der jeden Morgen Hitler nachmacht, um die Leute zum Aufstehen zu bringen. Die Posten finden es komisch. Ihr auch, bis zehn Uhr.
? Einen Kurs geben: Warum ein Flugzeug fliegt. {ruf_truppe +1, wissen +1}
? Am Zaun stehen und die Hurricanes zählen. {wissen +1}
` },
{ id: 'stadion', art: 'fest', zeit: '1939-09-10..1939-10', bei: 'frk', held: 'alle', t: `
@ tribuene nacht | alter_ 38 sitzt zu tasche | du r sitzt
> Neben dir schläft ein Philosoph auf seiner Aktentasche. Er lässt sie nicht einmal beim Essen los. Darin sei ein Manuskript, sagt er, es sei wichtiger als er.
? Sie ihm eine Nacht lang bewachen. {ruf_truppe +1}
? Ihm sagen, dass nichts wichtiger ist als er. {ruf_grund +1}
` },
{ id: 'feld_zaehlen', art: 'fest', zeit: '1940-09..1941-05', bei: 'resf', held: 'alle', t: `
@ kueche +tisch | fremder l | du r +buch
> Du zählst Flugzeuge am Platz von Francazal und schreibst sie als Kochrezept auf: zwölf Eier, zwei Hähnchen, ein Kilo Mehl.
fremder: Eier und Hähnchen verstehe ich. Und was bedeutet das Mehl?
? „Dass sie nach Süden fliegen.“ {ruf_grund +1, wissen +1}
? „Dass wir auch Hunger haben.“ {ruf_truppe +1}
` },
{ id: 'cockfosters', art: 'fest', zeit: '1940-09..1941-06', bei: 'pow40', t: `
@ amt +schreibtisch | tommy l schirm froh reicht | du r pullover barhaupt
> Der Vernehmer weiß, wann du zuletzt Urlaub hattest und dass in eurer Messe der Kühlschrank kaputt ist. Er bietet dir eine Zigarette an.
tommy (froh): Ich will gar nichts wissen. Ich will mich nur unterhalten.
? Dich unterhalten. {ruf_truppe -1, wissen +1, abgehoert #abhoerprotokoll}
? Name, Dienstgrad, Nummer. {ruf_truppe +1}
{wenn poplar}? Ihn nach einer Schule in Poplar fragen. {nerven +1, wissen +1, poplar ~harlow_bruder}
` },
{ id: 'erbe_40', zeit: '1939-09..1941-06', bei: 'berlin', held: 'erben', t: `
@ amt fahne +schreibtisch | beamter l +buch | du r
> Auf dem Amt für Lebensmittelkarten sitzt Maaß' Neffe. Er zählt die Köpfe in eurem Haushalt und kommt auf einen weniger, als bei euch essen.
? „Wir haben Mäuse.“ {ruf_grund +1}
? Ihm eine Marke zu viel hinlegen. {geld -1}
` },
] });
})();

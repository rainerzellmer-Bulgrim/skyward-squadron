(() => {
'use strict';
/* Akt IX: Blitz, 1939–1941. Zeitraffer-Fassung. */
K2.akt({ nr: 9, titel: 'Blitz', zeit: '1939-09..1941-06-21', frage: 'Einheiten und Einsatzorte',
fakten: {
  ames_buerge: 'Der Engländer Ames, den du 1916 abgeschossen und aus dem Meer geholt hast, hat 1939 in London für dich gebürgt.',
  hull: 'Du hast im Mai 1941 Hull brennen sehen. Diesmal war es wirklich Hull.', warschau: 'Du warst im September 1939 über Warschau.', fornebu: 'Du bist am 9. April 1940 in Norwegen gelandet.', landstrasse: 'Du hast 1940 auf eine Straße voller Flüchtlinge geschossen.', landstrasse_nein: 'Du hast 1940 eine Straße voller Flüchtlinge nicht angegriffen.',
  rotterdam: 'Du warst am 14. Mai 1940 über Rotterdam.', rotterdam_gedreht: 'Du hast am 14. Mai 1940 die roten Leuchtkugeln gesehen und abgedreht.', coventry: 'Du warst am 14. November 1940 über Coventry.', coventry_gehoert: 'Du hast den Angriff auf Coventry aus England miterlebt.',
  eben_emael: 'Du kennst den Hergang von Eben-Emael aus erster Hand.', kalle_tot: 'Kalle Jessen ist gefallen.', kreta_dorf: 'Du warst dabei, als auf Kreta ein Dorf bestraft wurde.', kreta_gewarnt: 'Du hast auf Kreta ein Dorf gewarnt.',
  harlow_verhoer: 'George Harlow hat dich nach seinem Bruder gefragt.', harlow_wahrheit: 'Du hast George Harlow gesagt, wie sein Bruder gestorben ist.', versteck: 'In deiner Wohnung haben Menschen gelebt, die nicht gemeldet waren.', versteck_nein: 'Du hast 1941 jemanden an der Tür abgewiesen.',
  davids_schirm: 'Du hast David Harlow am Fallschirm nicht beschossen.', strafversetzt: 'Du wurdest strafversetzt.', schueler_bestanden: 'Du hast Schülern beigebracht, wie man sich vor dem Befehl versteckt.',
  brief_kalle: 'Dein letzter Brief an Kalle ist zurückgekommen.', abgehoert: 'Man hat dich in England abgehört.', karikatur: 'Ernst Udet hat dich gezeichnet, mit großen Ohren.',
},
stationen: {
jag: { n: 'Jäger im Westen', zeit: '1939-09..1940-06', ort: 'Jever', bei: 'front2 jagd2 flug soldat', tuer: 'Zu den Jägern.', ruf: 'Du fliegst eine Messerschmitt und passt auf die Jungen auf, die noch singen.', dann: 'ruf_truppe +1', weiter: 'kanal nj pow40 ostv', t: `
@ flugplatz | me109 64 66 s130 boden steht | oberst l | flieger ml froh | du r
> Eine Messerschmitt ist enger als ein Sarg und schneller als jede Erinnerung. Neben dir sitzt Osterkamp, der auch schon das letzte Mal dabei war. Die Jungen singen. Ihr zwei nicht.`, weg: `
@ messe abend +tisch | offizier l +glas | du mr | flieger r lacht
> Sechs Wochen, dann ist Frankreich geschlagen. Im letzten Krieg habt ihr vier Jahre lang um denselben Acker gekämpft. Die Jungen glauben jetzt, dass es immer so geht. Es ist Juni 1940.
offizier: Als Nächstes kommt England. Die Jäger gehen an den Kanal, an die schmalste Stelle.
{wenn frei.nj}offizier: Und jemand muss die Bomber abfangen, die nachts zu uns kommen. Das gab es noch nie, Jagd im Dunkeln. Sie können Blindflug, oder?
> Er hat noch einen dritten Zettel, über den er selbst nichts weiß. Darauf steht nur: Verlegung nach Osten. Dabei ist im Osten Frieden.
?? Wohin verlegst du?` },
kg: { n: 'Kampfgeschwader', zeit: '1939-09..1940-06', ort: 'Delmenhorst', bei: 'front2 bomben2 flug soldat', tuer: 'Zu den Bombern.', ruf: 'Ein Kampfgeschwader, vier Mann an Bord. Zuerst Polen, dann der Westen.', dann: 'mehrmot +1', weiter: 'blitz nj pow40 ostv', t: `
@ luft | he111 52 48 s210 g-24
> Vier Mann hinter Glas. Der Beobachter liegt vorn auf dem Bauch und sieht als Erster, was ihr trefft. Er wird im Lauf des Winters sehr still.`, weg: `
@ messe abend +tisch | oberst l +buch | du mr | flieger r muede
> Warschau, Rotterdam, die Straßen in Frankreich. Der Beobachter hat im Juni 1940 um eine Versetzung gebeten und als Grund „Augen“ angegeben. Dabei sieht er ausgezeichnet.
oberst: Jetzt England! Bei Tag wird das teuer, also fliegen wir nachts. Ich brauche Besatzungen, die im Dunkeln eine Stadt finden.
{wenn frei.nj}> Du könntest auch auf die andere Seite dieser Rechnung wechseln: zur Nachtjagd. Die soll verhindern, dass die Engländer nachts Berlin finden.
> Und auf einem dritten Zettel steht: Verlegung nach Osten, ohne Begründung.
?? Was fliegst du nach diesem Sommer?` },
stuka: { n: 'Stuka', zeit: '1939-09..1940-06', ort: 'Neudorf', bei: 'front2 bomben2 flug soldat', tuer: 'Zu den Sturzkampffliegern.', ruf: 'Senkrecht auf das Ziel zu, mit heulender Sirene. Ihr öffnet den Panzern den Weg.', dann: 'kunst +1, nerven +1', weiter: 'kanal kreta ostv pow40', t: `
@ luft | ju87 60 44 s180 g-20 n-50 | du l nah haube leder
> Du kippst sie über die Fläche, siebzig Grad, und der Boden kommt dir entgegen wie damals als Kind. An den Fahrwerksbeinen sitzen Sirenen. Sie sind für die unten. Du hörst sie auch.`, weg: `
@ zelt abend | offizier l +brief | du mr | flieger r muede
> In Frankreich sind die Leute von der Straße gerannt, sobald sie die Sirenen hörten. Über Dünkirchen aber waren auf einmal Spitfires da, und in zehn Minuten hat die Staffel fünf Mann verloren. Im Sturz ist man schnell. Danach ist man es nicht mehr.
offizier: Am Kanal brauchen sie Leute für Schiffe und Jäger. Im Mittelmeer etwas anderes, das darf ich nicht sagen. Und dann gibt es noch die Verlegung nach Osten, die keiner versteht.
?? Wohin gehst du mit deinem Geschwader?` },
tg: { n: 'Transport', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'front2 transport2 flug soldat', tuer: 'Zu den Transportfliegern.', ruf: 'Die alte Ju 52, ohne Sitze und mit Soldaten darin. Du wirfst nichts ab außer Fracht und Menschen.', wenn: '!kam.rep & !kam.lager', dann: 'mehrmot +1', weiter: 'kreta ug41 lehrer', t: `
@ flugplatz | ju52 60 62 s180 boden steht | soldat l helm +gewehr | du r
> Es ist dasselbe Flugzeug wie bei der Lufthansa. Man hat die Sitze herausgenommen. Die Vorhänge hat man vergessen.`, weg: `
@ halle | ju52 66 64 s160 boden steht | offizier l | du mr
> Über Holland hat euch die Flak in einer Stunde halbiert. Die Fallschirmjäger, die du abgesetzt hast, waren so alt wie deine Schüler von früher. Im Juni 1940 flickt ihr noch immer Löcher.
offizier: Wer das überlebt hat, soll es anderen beibringen. In Gatow suchen sie Fluglehrer. Oder Sie bleiben. Es kommt noch eine Insel, irgendwo im Süden.
{wenn frei.ug41}> Und ein Flugzeugwerk in Berlin hat angefragt, ob du ihre Maschinen einfliegen kannst. Dann wärst du abends zu Hause. In dem Haus, in dem gerade jeder jeden zählt.
?? Bleibst du bei den Transporten?` },
ll: { n: 'Luftlande', zeit: '1939-09..1940-06', ort: 'Hildesheim', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern.', ruf: 'Streng geheim. Ihr übt seit Monaten, lautlos auf dem Dach einer Festung zu landen.', dann: 'segel +1', weiter: 'kreta lehrer', t: `
@ halle | tafel 50 74 s130 | soldat l helm zeigt | soldat ml helm | du r
> Seit November übt ihr die Landung auf einem einzigen Dach. Niemand sagt, wo es steht. In der Halle liegt es als Modell, aus Gips, und jeder kennt seine Kuppel mit Nummer.`, weg: `
@ messe abend +tisch | offizier l froh +glas | du mr
> Das Dach gehörte zur Festung Eben-Emael in Belgien. Neun Segler sind im Morgengrauen darauf gelandet, fünfundachtzig Mann, und am nächsten Tag haben tausend aufgegeben. Seitdem hält man euch für unbesiegbar. Das ist das Gefährlichste, was einem passieren kann.
offizier: Es kommt eine Insel. Größer als alles bisher. Da brauchen sie jeden Segler und jeden Transporter.
> Du kannst auch Lehrer werden. Die Hälfte derer, die jetzt anfangen, hat noch nie ohne Motor in der Luft gesessen.
?? Bist du bei der Insel dabei?` },
auf: { n: 'Fernaufklärer', zeit: '1939-09..1940-06', ort: 'Fritzlar', bei: 'front2 flug soldat', tuer: 'Zu den Fernaufklärern.', ruf: 'Sehr hoch, ganz allein, nur mit Kameras bewaffnet. Du siehst alles, bevor es geschieht.', dann: 'wissen +2', weiter: 'blitz pow40 ostv ug41', t: `
@ luft | he111 54 44 s190 g-24 h20
> Achttausend Meter, Sauerstoff aus dem Schlauch, zwei Kameras. Du fotografierst Häfen, bevor es sie auf den Listen gibt. [englisch ? Den Funk der anderen verstehst du. Sie reden vom Wetter. | ]`, weg: `
@ buero +schreibtisch | offizier l +brief | du r | flieger r weit
> Du hast die Häfen fotografiert, die im April besetzt wurden, und die Straßen, die im Mai voll waren. Die Bilder waren gut. Jedes Mal hast du gewusst, was in drei Wochen darauf zu sehen sein wird.
offizier: Drei Anforderungen. Die Nachtbomber gegen England brauchen Leute, die navigieren können. Im Osten soll jemand russische Flugplätze fotografieren, obwohl wir mit den Russen einen Vertrag haben.
{wenn frei.ug41}offizier: Und ein Werk in Berlin sucht einen Einflieger. Wenn Sie genug gesehen haben.
?? Hast du genug gesehen?` },
kur: { n: 'Kurier und Lufthansa', zeit: '1939-09..1940-06', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Kurierflieger bei der Lufthansa bleiben.', ruf: 'Zivil nach Stockholm und Lissabon, mitten im Krieg. In den Aktentaschen steckt mehr als in deinem Kopf.', dann: 'geld +1, wissen +1', weiter: 'ug41 lehrer kreta', t: `
@ flugplatz abend | herr l +glas homburg | herr ml +glas offizier schirm | du r schirm anzug
> In Lissabon brennt abends Licht. Am Flughafen stehen Engländer und Deutsche an derselben Kaffeebar und bestellen aneinander vorbei. Du kaufst Orangen, für zwei Haushalte.`, weg: `
@ flugplatz | herr l homburg +koffer | du mr leder barhaupt | ju52 74 62 s130 boden steht
> Im Juni 1940 ist halb Europa besetzt, und dein Streckennetz passt auf eine Serviette. In Lissabon hat dich gestern ein Mann gefragt, ob du etwas mitnehmen würdest. In Berlin hat dich heute einer gefragt, ob dich gestern jemand gefragt hat.
herr: Kuriere, die gefragt werden, ziehen wir aus dem Verkehr. Sie werden Fluglehrer. Oder Sie melden sich zu den Transportfliegern, im Süden wird etwas vorbereitet.
{wenn frei.ug41}> Du kannst dich auch als Einflieger in ein Berliner Werk melden. Unauffälliger geht es nicht. Und in Berlin kennst du Leute, die gerade sehr unauffällig sein müssen.
?? Wo fragt man dich am wenigsten?` },
ata: { n: 'In England', zeit: '1939-09..1940-06', ort: 'London', bei: 'england', tuer: 'In England bleiben.', ruf: 'Du bist jetzt ein feindlicher Ausländer. Du willst trotzdem gegen Hitler helfen, wenn sie dich lassen.', dann: 'englisch', weiter: 'ata41', t: `
@ amt | herr l barhaupt | herr ml kinn barhaupt | tommy m schirm | du r
> Ein Ausschuss aus drei Herren prüft, ob du ein feindlicher Ausländer bist oder ein freundlicher. Freundlich, schreiben sie am Ende in dein Papier. Der älteste der drei entschuldigt sich für die Frage.`, weg: `
@ lager +zaun | englaender l +brief | du mr
> Im Mai 1940 hat das freundliche Papier nichts mehr genützt. Man hat euch auf die Isle of Man gebracht, in eine Pension mit Meerblick und Draht davor. Das Lager ist voller Professoren, Köche und Musiker, die vor Hitler geflohen sind und jetzt seinetwegen eingesperrt werden. Es gibt Vorträge über Kant und jeden Tag Hering. Nach dem Fall von Frankreich braucht England dann plötzlich jede Hand.
englaender: Wir haben Ihre Papiere noch einmal gelesen. Flugzeugbau, das können Sie? Dann verschwenden wir Sie hier.
> Er hält dir das Tor selbst auf und entschuldigt sich für den Hering.` },
frk: { n: 'In Frankreich', zeit: '1939-09..1940-06', ort: 'Colombes', bei: 'frankreich haft', tuer: 'In Paris bleiben, was immer kommt.', ruf: 'Wenn Krieg ist, sperren sie alle Deutschen ein. Dich auch. Aber es ist die Stadt, in der du Freunde hast.', dann: 'nerven +1', weiter: 'ata41 resf', t: `
@ tribuene | herr l sitzt muede | alter_ ml sitzt | poilu 72 weit helm | du r
> Man sperrt euch in ein Stadion, alle Deutschen, auch die, die vor Deutschland geflohen sind. Es gibt Leberpastete aus Dosen, neun Tage lang. Danach kommt ein Lager auf dem Land, dann noch eines.`, weg: `
@ strasse rauch | poilu l muede | du mr +koffer | frau r weit
> Im Juni 1940 öffnet jemand das Tor und ruft: Lauft. Ganz Frankreich ist zu Fuß unterwegs, nach Süden, mit Matratzen und Kinderwagen. Hinter euch marschieren die Deutschen in Paris ein. Wenn sie dich finden, weißt du, was geschieht.
poilu: In Bordeaux liegt noch ein englisches Schiff. Kohle, kein Komfort. Oder Sie gehen nach Toulouse. Da sitzen ein paar Leute, die finden, dass der Krieg nicht vorbei ist.
?? Wohin läufst du?` },
bew: { n: 'Strafeinheit', zeit: '1939-10..1940-06', ort: 'Torgau', bei: 'soldat front2 straf', tuer: 'In die Strafeinheit, sich „bewähren“.', ruf: 'Ein Bataillon für Vorbestrafte. Wer überlebt, soll seine Bürgerrechte zurückbekommen. So steht es auf dem Papier.', dann: 'strafversetzt #wehrpass, nerven +1', weiter: 'ostv ug41', t: `
@ land rauch | soldat 24 weit kniet | soldat 44 weit kniet | du r nah
> Kein Koppel, keine Schulterklappen, dafür Minen, die ihr mit der Hand räumt. Der Mann neben dir war Orchestermusiker und zählt die Schritte im Takt.`, weg: `
@ zelt | unteroffizier l | du mr feldgrau feld | soldat r muede
> Von den vierzig, mit denen du im Herbst angefangen hast, sind elf übrig. Der Musiker hat sich verzählt, ein einziges Mal. Im Juni 1940 fällt einem Schreiber auf, dass du Pilot bist und hier nur Minen räumst.
unteroffizier: Wieland! Du sollst wieder zur Fliegertruppe. Als einfacher Soldat, Bodenpersonal. Irgendwo im Osten. Pack deine Sachen, das ist einer.
{wenn frei.ug41}> Du kommst durch Berlin. Vier Stunden Aufenthalt. In deiner Tasche ist ein Schein mit einem Stempel, den der Musiker nachgemacht hat, einen Monat vor seinem Fehler. Damit könntest du einfach aussteigen und in einem Werk anfangen.
?? Steigst du in Berlin aus?` },
ug: { n: 'Doppelleben', zeit: '1939-09..1940-06', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'In Berlin bleiben und heimlich weiterhelfen.', ruf: '[held = hannes ? Mit einem Attest als Einflieger in ein Berliner Werk. | Tagsüber in der Fabrik, abends eine zweite Tür.] Die Liste der Leute, die Hilfe brauchen, wird länger.', dann: 'ruf_grund +1', weiter: 'ug41 lehrer', erbe: 'ug41', einstieg: 1, t: `
@ stube nacht +tisch | grammophon 62 92 s80 | du ml nah ohr
> [held = hannes ? Tagsüber fliegst du Maschinen ein. | Tagsüber stehst du an der Maschine.] [held = lene ? Abends sitzt ihr zu zweit unter einer Decke am Radio, und du liest London von fremden Lippen. | Abends hörst du London, unter einer Decke, mit dem Ohr am Stoff.] Darauf steht Zuchthaus. Auf der Straße ist es seit September dunkel, und das ist nützlich.`, weg: `
@ kueche nacht +tisch | kasulke l | du mr | wache r fern
> Im Juni 1940 läuten eine Stunde lang alle Glocken, weil Paris gefallen ist. In deiner Küche sitzt jemand, der dabei die Hände über die Ohren legt. Er hat den dritten Tag nichts gegessen, denn seine Karten haben ein J und gelten nur von vier bis fünf.
kasulke: Sie haben wieder Besuch? Man sieht zwei Tassen am Fenster. Ich sage es nur.
{wenn frei.lehrer & held = hannes}> Am nächsten Morgen kommt ein Brief: Fluglehrer gesucht, in Gatow, mit Dienstwohnung. Weit weg von diesem Fenster und von dieser Küche.
> Über deiner Küche ist ein Hängeboden, gerade hoch genug zum Liegen. Du hast ihn heute Nacht ausgemessen.
?? Lässt du jemanden hinein?` },
kanal: { n: 'Kanal', zeit: '1940-07..1941-06-21', ort: 'Wissant', bei: 'front2 jagd2 flug soldat', tuer: 'An den Kanal, gegen England.', ruf: 'Die Luftschlacht um England. Zehn Minuten Kampf, dann muss der Sprit für den Rückweg über das Wasser reichen.', dann: 'nerven +1', weiter: 'jost afr nj42 rech pow40 pow42', zuege: 3, t: `
@ meer | me109 34 34 s140 g-24 | me109 72 54 s180 g-24
> Drüben sind die Kreidefelsen. Hinüber eine halbe Stunde, zehn Minuten Kampf, dann leuchtet die rote Lampe für den Sprit, und unter dir ist nur Wasser. Die Jungen nennen es Kanalkrankheit, wenn einer morgens Bauchweh hat.`, weg: `
@ messe abend +tisch | offizier l muede +brief | du mr
> Ein ganzes Jahr habt ihr nach England gesehen und seid nicht hinübergekommen. Im Juni 1941 werden auf einmal alle Geschwader verlegt, nachts, mit übermalten Zeichen. Niemand spricht es aus.
offizier: Osten. Ich weiß, wir haben einen Vertrag mit denen. Fragen Sie mich nicht.
> Eine Staffel bleibt und geht nach Afrika, zu Rommel. In Holland bauen sie die Nachtjagd aus. Und in Rechlin suchen sie jemanden, der neue Maschinen erprobt und danach ehrlich Bericht schreibt. Die Stelle ist schon länger frei.
?? Wohin gehst du, bevor sie dich schicken?` },
blitz: { n: 'Nächte über England', zeit: '1940-07..1941-06-21', ort: 'Vannes', bei: 'front2 bomben2 flug soldat', tuer: 'Nachts nach England.', ruf: 'Bomben auf London, Coventry und die Häfen. Neun Stunden Dunkelheit, geführt von einem Funkton.', dann: 'blind +1, nerven +1', weiter: 'kost nj42 pow40 pow42 rech', zuege: 3, t: `
@ luft nacht | he111 50 42 s190 g-24 | scheinwerfer 30 104 | scheinwerfer 78 104
> Ihr folgt einem Ton im Kopfhörer. Solange er gleichmäßig klingt, seid ihr richtig. Wenn er sich ändert, zählt ihr bis zehn. [poplar ? London, wieder London. Der Fluss liegt noch genau dort. | ]`, weg: `
@ messe nacht +tisch | oberst l +brief | du mr | flieger r muede
> Sechsundsiebzig Nächte über London. Die Stadt steht noch und heizt mit den Dachbalken. Im Juni 1941 sollt ihr den Koffer packen, das ganze Geschwader. In die Karten vom Osten ist Moskau schon eingezeichnet.
oberst: Dort gibt es keine Flak, die diesen Namen verdient. In acht Wochen sind wir fertig.
> Wer nicht mitwill, braucht einen guten Grund. Die Nachtjagd nimmt erfahrene Blindflieger, die wissen, wie ein Bomber denkt. Rechlin nimmt Testpiloten. Beides gilt als guter Grund.
?? Fliegst du mit nach Osten?` },
kreta: { n: 'Kreta', zeit: '1941-05..1941-06-21', ort: 'Tanagra', bei: 'front2 transport2 flug soldat', tuer: 'Mit nach Süden, wo eine Insel erobert werden soll.', ruf: 'Fallschirmjäger, Lastensegler und fünfhundert alte Transporter. Mehr verrät man euch nicht.', dann: 'nerven +1', weiter: 'demj afr kost', t: `
@ dorf rauch | fallschirm 26 60 s80 | fallschirm 60 44 s60 | ju52 74 24 s90 g-20
> Staub, so dicht, dass die zweite Welle nicht starten kann, solange die erste landet. Unter den Olivenbäumen liegen Fallschirme wie Wäsche, die niemand abgenommen hat.`, weg: `
@ zelt abend | offizier l muede | du mr | landser r muede
> Kreta ist genommen. Auf dem Feld bei Maleme liegen mehr als hundert Transporter, manche noch mit Vorhängen. Die Fallschirmjäger, die du abgesetzt hast, haben beim Appell zu dritt auf einen ganzen Zug geantwortet. Der General hat geweint, erzählt man.
offizier: So etwas machen wir nie wieder. Der Rest geht nach Osten, da wird jede Maschine gebraucht. Ein paar gehen nach Afrika.
> Du kannst Transporter fliegen oder Bomber, sagt er. Er meint: Du kannst dir aussuchen, was du trägst.
?? Wohin nach Kreta?` },
nj: { n: 'Nachtjagd', zeit: '1940-07..1941-06-21', ort: 'Leeuwarden', bei: 'front2 nacht2 flug soldat', tuer: 'Zur Nachtjagd.', ruf: 'Englische Bomber im Dunkeln finden, geführt von einer Stimme am Boden. Unter dir liegen deutsche Städte.', wenn: 'blind >= 1 | siege >= 1', dann: 'blind +1', weiter: 'nj42 rech', t: `
@ amt nacht | frau ml zeigt | tafel 50 70 s120 | du r
> Für die Augen gibt man dir Karotten und eine rote Brille. Am Boden malt eine junge Frau mit Leuchtstift einen Punkt auf Glas. Der Punkt bist du.`, weg: `
@ buero nacht | offizier l | du mr | funker r weit
> Ihr seid jetzt gut darin. Nach einem Jahr findest du einen Bomber an der Hitze seines Auspuffs, vier kleine blaue Punkte. Du denkst nicht daran, dass hinter jedem Punkt einer friert.
offizier: Die anderen gehen nach Osten, wir bleiben hier. Es werden mehr, jede Woche. Ich brauche Sie in Venlo.
> Oder Rechlin. Dort bauen sie ein Gerät, das im Dunkeln sehen kann, und brauchen jemanden, der weiß, wie dunkel es dort oben ist.
?? Bleibst du in der Nacht?` },
lehrer: { n: 'Fluglehrer', zeit: '1940-07..1941-06-21', ort: 'Berlin-Gatow', bei: 'berlin flug lehrer', tuer: 'Fluglehrer werden, in Gatow bei Berlin.', ruf: 'Du bringst Achtzehnjährigen das Landen bei. Wohin sie danach fliegen, steht nicht im Lehrplan.', dann: 'ruf_truppe +1', weiter: 'demj rech ug42 strf', t: `
@ flugplatz | cub 60 66 s110 boden steht | flieger l haube angst leder | du r
> Früher hattest du für einen Schüler ein Jahr. Jetzt hast du neun Wochen. Du lehrst sie zuerst, wie man landet, wenn alles andere schiefgegangen ist.`, weg: `
@ flugplatz | schueler l froh | schueler ml | du mr | offizier r weit
> Der letzte Jahrgang hat acht Wochen bekommen statt neun. Im Juni 1941 fahren sie singend nach Osten, und auf dem Bahnsteig gibt dir einer sein Taschenmesser. Zum Aufheben, sagt er.
offizier: Man braucht jetzt auch die Lehrer. Transportflieger für den Osten, Testpiloten für Rechlin. Aussuchen dürfen Sie noch.
{wenn frei.ug42}> Und es gibt etwas Drittes, von dem der Offizier nichts weiß. Es hat eine Adresse in Berlin und einen Hängeboden, und seit gestern wohnt dort jemand, der nicht auf die Straße darf. Ein Werk in Johannisthal nimmt dich als Einflieger, dann bist du jeden Abend da.
?? Was machst du ohne deine Schüler?` },
pow40: { n: 'Gefangen in England', zeit: '1940-07..1941-06-21', ort: 'Cockfosters', bei: 'haft england', fall: 'gefangen >= 1', dann: 'englisch, wissen +1', weiter: 'pow42', t: `
@ zug | tommy l helm | du mr zu barhaupt
> Der Polizist entschuldigt sich für die Handschellen. Im Zug sind die Fenster verhängt, und auf dem Bahnsteig hat jemand alle Ortsnamen übermalt.
@ zelle | flieger l froh | du r
> Bei London bekommst du ein Zimmer für zwei, saubere Bettwäsche und einen Zellengenossen, der gern redet. Zu gern. Vielleicht gehört er zu ihnen. [motor >= 3 ? In der Wand läuft ein Gerät. Man hört es, wenn man Motoren kennt. | Du wunderst dich, wie gut die Vernehmer Bescheid wissen.]`, weg: `
@ hafen abend | schiff 66 60 s160 | englaender l | du mr
> Im Juni 1941 werdet ihr eingeschifft. Die Insel ist zu klein für so viele Gefangene, und London will nicht, dass ihr bei einer Landung befreit werdet. Es wird keine geben, seit gestern kämpft Hitler gegen Russland.
englaender: Kanada. Man sagt, es sei sehr viel davon da.` },
ata41: { n: 'Überführungsflieger', zeit: '1940-07..1941-06-21', ort: 'White Waltham', bei: 'england', tuer: 'Aus dem Lager heraus und etwas tun.', ruf: '[held.fliegt ? Die Engländer prüfen, ob sie einen Deutschen an ihre Flugzeuge lassen können. | Die Engländer brauchen Hände für ihre Flugzeugfabriken. Auch deutsche.]', dann: 'englisch, ruf_truppe +1', weiter: 'ata42', t: `
@ flugplatz | spitfire 60 64 s140 boden steht | du r
> [held.fliegt & (harlow.bez >= 1 | harlow_post) ? Harlow unterschreibt für dich. Du fliegst neue Maschinen vom Werk zum Platz, ohne Funk, ohne Waffen, in dunkelblauer Uniform. Nach der Landung nimmst du die Mütze ab, damit niemand auf deinen Akzent achtet. | Man lässt dich nicht an Flugzeuge heran. Du schweißt Rümpfe in Castle Bromwich, und bei Alarm bleibst du an der Maschine, wie die anderen.]`, weg: `
@ strasse rauch | englaender l muede +zeitung | du mr
> Siebenundfünfzig Nächte hintereinander fielen Bomben auf London, und du hast am Morgen mit den anderen Glas gefegt. Dein Akzent hat dabei niemanden gestört. Im Juni 1941 marschiert Hitler in Russland ein, und auf einmal ist England nicht mehr allein.
englaender: Jetzt hat er sich übernommen. Das dauert noch drei, vier Jahre. Sie bleiben doch?
> Du merkst, dass er wirklich fragt.` },
ug41: { n: 'Versteck', zeit: '1940-07..1941-06-21', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: '[held = hannes ? Nach Berlin zurück, als Einflieger in ein Werk. | In der Wohnung bleiben und jemanden verstecken.]', ruf: 'Über deiner Küche ist ein Hängeboden, gerade hoch genug zum Liegen. Es gibt Leute, die ihn brauchen.', dann: 'ruf_grund +1', weiter: 'ug42 demj strf', erbe: 'ug42', einstieg: 1, zuege: 3, t: `
@ stube nacht | du ml seite
> Zwei Zimmer, Küche, darüber ein Hängeboden, gerade hoch genug zum Liegen. [versteckt >= 1 ? Der Hängeboden ist bewohnt. Man geht in Socken und zieht die Spülung nur, wenn du zu Hause bist. | Der Hängeboden ist leer. Du hast ihn trotzdem ausgefegt.]`, weg: `
@ kueche abend +tisch | arbeiter l | du mr | wache r fern
> Im Juni 1941 fällt auf, dass auf den Bahnhöfen wieder Panzer nach Osten fahren. In den Judenhäusern müssen die Leute Listen schreiben, was sie besitzen, bis hin zu den Löffeln. Wer so genau zählt, hat etwas vor.
arbeiter: Es werden bald mehr, die weg müssen. Ihr Hängeboden ist gut. Aber Sie müssen da sein. Jeden Tag, vielleicht jahrelang.
{wenn frei.demj & held = hannes}> In deiner Jackentasche steckt die andere Möglichkeit, ein Einberufungsbefehl zu den Transportfliegern, Ziel Osten. Das Werk könnte Einspruch erheben. Du müsstest darum bitten, heute noch.
?? Bist du da?` },
ostv: { n: 'Vorbereitung Ost', zeit: '1941-02..1941-07-20', ort: 'Warschau', bei: 'front2 soldat osten', tuer: 'Die Verlegung nach Osten annehmen.', ruf: 'Polen, viele Flugzeuge, kein Grund. Mit Russland haben wir einen Vertrag, sagt jeder, ohne gefragt zu werden.', dann: 'wissen +1', weiter: 'jost kost demj sugef strf', t: `
@ land | me109 24 66 s70 boden steht | me109 48 70 s80 boden steht | he111 76 62 s90 boden steht | meister l schuerze | du r
> Jede Woche kommen neue Flugzeuge. Bald stehen auf den Wiesen bei Warschau so viele, dass die Lerchen fortziehen. Offiziell ist es ein Manöver. Der Schlachter im Dorf weiß es besser:
meister: Wann geht es denn los gegen die Russen? Ich brauche mehr Därme für die Wurst.`, weg: `
@ zelt abend | offizier l +brief | du mr | flieger r weit
> Seit dem 22. Juni 1941 wisst ihr es. Um drei Uhr fünfzehn seid ihr über die Grenze geflogen, und die russischen Maschinen standen in Reihen auf dem Gras, wie auf einem Foto. In den ersten Wochen kommt niemand dazu, sich etwas dabei zu denken.
offizier: Das Geschwader wird geteilt. Jäger gehen nach Smolensk, Kampfflieger nach Orscha. Und wer Transporter fliegen kann, versorgt die Panzer. Die sind schneller als ihr eigenes Benzin.
> Im Zelt nebenan schreibt einer nach Hause, zu Weihnachten sei er zurück. Den Satz kennst du.
?? Wie ziehst du nach Osten?` },
resf: { n: 'Résistance', zeit: '1940-07..1941-06-21', ort: 'Toulouse', bei: 'frankreich geheim', tuer: 'Nach Toulouse, zu denen, die weitermachen.', ruf: 'Vier Leute und ein Vervielfältiger gegen die deutsche Besatzung. Sie können jemanden brauchen, der Flugzeuge kennt.', dann: 'ruf_grund +2, franzoesisch', weiter: 'res42 ata42', t: `
@ huegel | du ml kniet +buch | marcel r schieber
> Am Anfang sind es vier Leute und ein Vervielfältiger. Du verstehst Flugzeuge, also zählst du sie: wie viele, welche, wohin. [marcel.kennt ? Der Mann, der die Zettel abholt, ist Marcel. Er sagt nur: „Ta magnéto?“ Wie geht es deinem Magneten? Er hat dich nicht vergessen. | Der Mann, der die Zettel abholt, sagt nie seinen Namen.]`, weg: `
@ keller nacht | frau l | du mr | arbeiter r weit
> Aus vier Leuten sind zwanzig geworden. Eine Frau aus Lyon sitzt auf der Kohlenkiste und hört sich an, was du über die Flugplätze weißt. Sie schreibt nichts auf.
frau: London will Sie sprechen. Selbst, nicht auf Papier. Nächste Woche geht ein Boot, und drüben brauchen sie Leute, die beides verstehen, die Flugzeuge und die Deutschen. Aber wir brauchen Sie auch. In Lyon.
?? Gehst du nach London?` },
},
szenen: [
{ id: 'warschau', art: 'fest', zeit: '1939-09-22..1939-09-27', bei: 'tg kg stuka', t: `
@ kabine | soldat l helm hebt | soldat ml helm haelt | kiste 54 94 s90 | du r nah
> Warschau. Aus Transportmaschinen schaufeln Soldaten Brandbomben aus der Tür, mit Kohlenschaufeln. Der Rauch steht so hoch, wie ihr fliegt.
?? Eure Kiste ist auch voll. Was tust du?
? Weiterfliegen, wie befohlen. {warschau @Warschau ~otto, schuld +2}
?> Zwei Tage später ergibt sich die Stadt. Den Ruß bekommst du eine Woche lang nicht von den Händen.
? Abdrehen, „wegen Rauch“. {warschau @Warschau, akte +1, nerven +1}
?> Ihr leert die Kiste über einem Sumpf. Im Bericht steht: Ziel nicht gefunden. Der Rauch war siebzig Kilometer weit zu sehen.
` },
{ id: 'fornebu', art: 'fest', zeit: '1940-04-09', bei: 'tg jag', t: `
@ flugplatz schnee | ju52 62 56 s140 g-24 | explosion 26 84 s60 | bruch 82 88 s60
> Fornebu, 8.30 Uhr. Der Flugplatz von Oslo sollte erobert sein und ist es nicht. Der Tank reicht noch für zwanzig Minuten, der Rückweg dauert zwei Stunden. Du musst hinunter.
?? Auf der Bahn brennt es, und am Rand blitzen Maschinengewehre. Wo landest du?
? Auf der Bahn, mitten hinein. {fornebu @Oslo, orden +1, nerven +1}
?> Ihr rollt durch den Rauch bis an den Waldrand, und keiner ist getroffen. Am Nachmittag marschieren ein paar Hundert Mann in Oslo ein, vorn eine Kapelle.
? Auf einem zugefrorenen See daneben. Vielleicht trägt das Eis. {fornebu @Oslo, ruf_truppe +1}
?> Es trägt. Es knackt bis zum Ufer, und dort steht ein Junge auf Skiern und sieht euch an, als kämt ihr vom Mond.
` },
{ id: 'dach', art: 'fest', zeit: '1940-05-10', bei: 'll', t: `
@ huegel nacht | segler 66 70 s150 boden steht | kanone 26 80 s80 | soldat 40 weit helm geht | soldat 52 weit helm geht | du l nah helm
> Zwanzig nach vier, noch dunkel. Elf Segler am Seil, neun kommen an. Du setzt auf einer Wiese auf, unter der ein Fort liegt: Eben-Emael, der Schlüssel zu Belgien. Nach zwanzig Minuten sind die Geschütze oben gesprengt. Unter euch sitzt noch die ganze Besatzung. Bis Hilfe kommt, dauert es einen Tag.
{wenn kalle.lebt & kalle_gelehrt}kalle: Genau wie im Gips. Nur dass im Gips keiner geschrien hat.
?? Deine Arbeit als Pilot ist getan. Was machst du bis dahin?
? Oben bei den Verwundeten bleiben. {eben_emael ~kalle, orden +1, ruf_truppe +1}
?> Ihr teilt das letzte Wasser. Am nächsten Mittag kommen Pioniere über den Graben, und aus dem Tor unten kommt eine weiße Fahne.
? Mit den anderen hinunter in das Fort, bis zur Panzertür. {eben_emael ~kalle, orden +2, nerven +2, schuld +1}
?> Hinter der Stahltür hört man die Belgier reden. Dann zündet einer die Ladung, und man hört nichts mehr. Am nächsten Mittag gibt das Fort auf.
` },
{ id: 'kalle_dach', art: 'folge', zeit: '1940-05-12..1940-06', wenn: 'kalle.lebt & !bei.haft & !bei.england & !bei.frankreich & stn != ll', t: `
= brief
@ zelt | du ml +brief
~ Ich darf nicht schreiben, wo ich gelandet bin, aber es war ein Dach. Ohne das, was Du mir auf der Rhön gezeigt hast, wäre ich daneben gelandet. Oder ich läge darunter.
~ Dein Kalle
{wenn kalle_verantwortung}~ PS: Du hast gesagt, oben trägt man selbst die Verantwortung. Ich denke daran öfter, als mir lieb ist.
?? Du hast ihm das Fliegen beigebracht. Was schreibst du ihm?
? „Ich bin stolz auf dich.“ {eben_emael ~kalle, kalle.bez +1}
?> Er antwortet, den Satz habe er ausgeschnitten. Er trägt ihn in der Brieftasche.
? „Lass dich an eine Schule versetzen.“ {eben_emael ~kalle, kalle.vorsichtig = 1}
?> Er antwortet, darüber denke er nach. Das ist mehr, als du in seinem Alter getan hast.
` },
{ id: 'rotterdam', art: 'fest', zeit: '1940-05-14', bei: 'kg', t: `
@ luft rauch | glut 60 104 s70 | he111 62 34 s150 g-24 | du l nah haube leder
> Rotterdam, halb zwei. Am Boden verhandeln sie noch. Von der Maasinsel steigen rote Leuchtkugeln in den Rauch: abbrechen. Oder ist das Feuer? Es sind noch zehn Sekunden.
?? Hast du sie gesehen?
? Ja. Du drehst ab. {rotterdam_gedreht @Rotterdam #bordbuch} -> ab
? Nein. Du löst aus. {rotterdam @Rotterdam #bordbuch, schuld +3} -> los
:ab
@ luft | he111 52 44 s190 g150 r24
> Deine Gruppe dreht ab. Die andere hat nichts gesehen. Eine genügt für eine Stadt.
-> ende
:los
@ ruinen brand
> Das Öl aus der Margarinefabrik läuft brennend durch die Straßen. Am Abend heißt es, Holland habe kapituliert, vor zwei Stunden.
` },
{ id: 'zwei_bilder', art: 'fest', zeit: '1939-09-25..1939-10-10', bei: 'auf', t: `
@ buero nacht +tisch | offizier l +buch | du mr leder barhaupt
> Auf dem Leuchttisch liegen zwei Bilder von Warschau, beide von dir, aus sechstausend Metern Höhe. Auf dem ersten hat das Viertel am Fluss noch Dächer. Dazwischen liegen elf Tage.
?? Der Stab will nur das neue. Was machst du mit dem alten?
? Es dazulegen, ohne ein Wort. {ruf_grund +1, akte +1}
?> Es kommt zurück, mit einem Stempel: „Überholt“.
? Es ins Archiv geben. Es stimmt ja nicht mehr. {schuld +1, nerven +1}
?> Dort bekommt es eine Nummer. In die Spalte „Bemerkungen“ schreibt jemand: Gebäude nicht mehr vorhanden.
` },
{ id: 'lupe', art: 'fest', zeit: '1940-05-20..1940-06-20', bei: 'auf', t: `
@ buero +tisch | offizier l +buch | du mr leder barhaupt
> Du hast eine Straße in Nordfrankreich fotografiert, sie ist voll bis zum Horizont. Unter der Lupe sind es Karren, Matratzen, ein Kinderwagen. Der Auswerter hat den Stift schon in der Hand. Was er an den Rand schreibt, liest danach die Stukagruppe.
?? Er fragt dich, was das ist. Was antwortest du?
? „Flüchtlinge. Nichts als Flüchtlinge.“ {ruf_grund +1, akte +1}
?> Er schreibt es klein und mit Bleistift. Die Stukas starten trotzdem, aber eine Stunde später und zu einer anderen Straße.
? „Verkehr. Ich fotografiere nur.“ {schuld +2, nerven +1}
?> „Verkehr“, schreibt er. Am nächsten Morgen fotografierst du dieselbe Straße noch einmal. Sie ist leer, und neben ihr sind Krater.
? „Das Bild ist verwackelt. Ich fliege noch einmal.“ {nerven +1, wissen +1}
?> Er hält es gegen das Licht. Es ist gestochen scharf. Er wirft es weg.
` },
{ id: 'landstrasse', art: 'fest', zeit: '1940-05-18..1940-06-20', bei: 'jag stuka', t: `
@ land | pferd 22 78 s60 | alter_ 32 weit geht | frau 44 weit geht +koffer | kind 52 weit geht | soldat 66 weit geht | me109 78 26 s90 g200
> Der Befehl lautet: Straße angreifen, damit sie verstopft und keine Truppen mehr durchkommen. Auf der Straße sind Karren, Matratzen, ein Kinderwagen. Dazwischen drei Soldaten.
?? Du bist schon im Sturz. Was tust du?
? Angreifen. {landstrasse @Frankreich #schiesskamera, schuld +3, nerven +1}
?> Vier Sekunden. Danach ist die Straße verstopft, wie befohlen. Den Film der Schießkamera sehen sich am Abend alle an. Bei einem Bild sieht jeder auf seine Schuhe.
? Danebenschießen, in den Acker. {landstrasse_nein, nerven +1}
?> Der Acker spritzt hoch, und alle rennen in den Graben. Einer der drei Soldaten sieht dir nach. Er schießt nicht.
? Hochziehen und melden, die Straße sei leer. {landstrasse_nein, akte +1, ruf_grund +1}
?> „Leer?“, fragt der Kommandeur. Dein Rottenflieger sieht dich an. „Leer“, sagt er. In deiner Akte steht ein Fragezeichen dahinter.
` },
{ id: 'folkestone40', ort: 'Wissant', art: 'fest', zeit: '1940-07-15..1940-09', bei: 'kanal', wenn: 'folkestone', t: `
@ meer | leutnant l zeigt | du r leder barhaupt
> Am Abend ist die Luft so klar, dass man von den Dünen aus England sieht. Ein weißer Strich, und links davon, wo er aufhört, ein paar Dächer. Der junge Leutnant neben dir hat eine Karte auf den Knien.
leutnant: Folkestone. Wie spricht man das eigentlich aus? Waren Sie da schon einmal?
? „Ja. Am 25. Mai 1917, gegen zwanzig nach sechs.“ {wissen +1, nerven +1}
?> Er rechnet nach, wie alt er da war: noch gar nicht auf der Welt. „Und? Getroffen?“ „Sie standen nach Kartoffeln an“, sagst du. Er faltet die Karte zusammen, obwohl er noch nicht fertig war.
? „Keine Ahnung, wie man das ausspricht.“ {nerven +2}
?> Darüber habt ihr euch schon einmal gestritten, beim Sekt, vor dreiundzwanzig Jahren. Er probiert es selbst, dreimal. Beim dritten Mal ist es richtig.
` },
{ id: 'david', zeit: '1940-08..1941-04', bei: 'kanal', gew: 2, wenn: 'harlow.kennt | harlow_tot', t: `
@ luft | fallschirm 64 60 s130 | du l nah haube leder
> Ein Fallschirm neben dir, zwanzig Meter. Der Mann daran ist zwanzig und hat ein Gesicht, das du schon einmal gesehen hast, unter einer Lederhaube, mit leeren Händen. [harlow_tot ? Du hast es auf einem Papier gesehen, am Abend, neben deinem Orden. Er könnte sein Neffe sein. | Auf seinem Fliegeranzug steht: Harlow. Es ist der Sohn.]
?? Unter ihm ist nur Wasser. Was tust du?
? Über ihm kreisen, bis der Rettungskutter ihn hat. {davids_schirm @Kanal, harlow.schuld +1, harlow.bez +1, nerven -1}
?> Nach zwanzig Minuten ist das Boot da. Er hebt eine Hand aus dem Wasser, nicht sehr hoch. Du kommst mit dem letzten Tropfen Sprit nach Hause.
? Weiterfliegen. {}
?> Im Bereitschaftsraum hängt eine Tabelle, wie lange man es bei welcher Wassertemperatur aushält. Du siehst an diesem Abend nicht hin.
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
?? Noch eine Minute. Wo wirfst du?
? Ins Feuer, wie die dreihundert vor dir. {coventry @Coventry #bordbuch, schuld +3, orden +1}
?> Das Flugzeug macht einen Satz nach oben, als wäre es froh. Der Bordschütze sieht noch eine halbe Stunde lang das Licht.
? Weiter draußen, wo es noch dunkel ist. {coventry @Coventry #bordbuch, schuld +1, nerven +2}
?> Es fällt auf Felder, hoffst du. Im Bordbuch steht: Stadtmitte.
` },
{ id: 'hull', ort: 'Über dem Humber', art: 'fest', zeit: '1941-05-09..1941-05-12', bei: 'ata41', wenn: 'held = hannes & held.fliegt & (goole_gesagt | goole_verschwiegen)', dann: 'hull', t: `
@ luft rauch | spitfire 38 34 s130 g-6 | rauch 74 90 s150
> Mai 1941. Du bringst eine Spitfire nach Yorkshire. Das Wetter ist klar, und trotzdem siehst du den Humber nicht. Er liegt unter Rauch. Zwei Nächte hintereinander waren die deutschen Bomber da. Die Docks brennen, der Bahnhof, die Innenstadt.
> Du fliegst einen Bogen nach Westen. Hinter dem Rand der Wolke liegt eine kleine Stadt an einer Flussschleife, mit einem Hafen mitten darin. Von hier oben ist sie ein dunkler Fleck an einem Fluss. Sie ist heil.
{wenn goole_stellt}> Tiedens hat gesagt, von oben sehe man nur einen Fleck. Er hatte recht. Man muss schon unten gewesen sein.
{wenn goole_spaet}> Irgendwo in Berlin steckt eine Nadel. Du fragst dich, wie viele Leute sie wohl von einer Karte auf die nächste übertragen haben.
{wenn goole_prost}> Du denkst an einen nassen Finger auf einem Wirtshaustisch und an den Fluss, den er gezeichnet hat.
@ flugplatz | englaender l +zeitung | du r leder barhaupt
> Am Platz liegt die Zeitung. Den Namen darf sie nicht drucken. Schwere Angriffe, steht da, auf „eine Stadt an der Nordostküste“. Darunter, klein: Berlin behaupte, es sei Hull gewesen.
> Diesmal stimmt es.
englaender: Sie kennen die Gegend?
held: Nur bei Nacht.
= druck
> In den Nächten vom 7. auf den 8. und vom 8. auf den 9. Mai 1941 starben in Hull rund vierhundert Menschen. Die Zeitungen durften den Namen zunächst nicht nennen und schrieben „eine Stadt an der Nordostküste“, wie bei anderen Städten auch.
` },
{ id: 'coventry_boden', ort: 'Coventry', art: 'fest', zeit: '1940-11-14', bei: 'england', wenn: 'held.fliegt & !bei.haft', t: `
@ strasse nacht | scheinwerfer 24 90 | tommy l helm ohr | du r
> [harlow.bez >= 1 | harlow_post ? Du hast am Nachmittag ein Flugzeug nach Coventry gebracht, und der letzte Zug zurück ist fort. | Dein Werk hat dich für zwei Tage nach Coventry geschickt, Rümpfe schweißen.] Nach Einbruch der Dunkelheit kommen fast fünfhundert deutsche Bomber, einer nach dem anderen. Man hört sie die ganze Nacht, ein An- und Abschwellen.
held: Heinkel. Die Motoren laufen nicht synchron.
tommy: Und woher wissen Sie das?
?? Er hat eine Schlauchrolle unter dem Arm, und zwei Straßen weiter brennt es. Was tust du?
? Es ihm sagen: Du bist Deutscher. {coventry_gehoert @England, ruf_truppe +1}
?> Er sieht dich lange an. „Dann sagen Sie mir wenigstens, wann sie fertig sind“, sagt er.
? Mit ihm die Schläuche ausrollen. {coventry_gehoert @England, gerettet +1}
?> Der Druck reicht bis zum ersten Stock. Um Mitternacht kommt kein Wasser mehr, und ihr fangt an, Leute zu tragen.
` },
{ id: 'kreta_dorf', art: 'fest', zeit: '1941-06-02..1941-06-12', bei: 'kreta', t: `
@ dorf | bauer 24 weit hebt | alter_ 34 weit hebt | bauer 44 weit hebt | soldat 60 weit helm +gewehr | offizier 72 weit +kamera | du r nah
> In Kondomari haben Bauern sich gewehrt, mit Flinten und Sensen. Zur Strafe sollen jetzt alle Männer auf den Platz und erschossen werden. Ein Offizier fotografiert. Auch das nächste Dorf steht auf der Liste.
?? Du bist Flieger, dich hat keiner eingeteilt. Was tust du?
? Stehen bleiben und zusehen. {kreta_dorf @Kreta #foto, schuld +3, wissen +2}
?> Es dauert nicht lange. Die Bilder des Offiziers wird es noch geben, wenn alle anderen sagen, sie wüssten von nichts.
? In der Nacht in das nächste Dorf gehen und warnen. {kreta_gewarnt @Kreta, gerettet +2, akte +1, ruf_grund +1}
?> Am Morgen finden die Soldaten dort nur Ziegen und eine alte Frau, die Kaffee kocht. Beim Frühstück fragt ein Offizier, wer in der Nacht unterwegs war.
? Zum Flugplatz zurückgehen und Motoren richten. {kreta_dorf @Kreta, schuld +1, wissen +1}
?> Du hörst es trotzdem, bis hierher. Eine Schraube ziehst du dreimal fest.
` },
{ id: 'kalle_kreta', art: 'still', zeit: '1941-05-20..1941-05-28', held: 'alle', chance: .4, wenn: 'kalle.lebt & kalle.weg = segler & !kalle.vorsichtig', dann: 'stirbt kalle Kreta, kalle_tot, folge kalle_nachricht 1941-06..1942-03' },
{ id: 'kalle_nachricht', art: 'folge', zeit: '1941-06..1942-12', wenn: 'kalle_gelehrt & !bei.haft & !bei.england & !bei.frankreich', t: `
= brief
@ stube | du ml +brief traurig
> Ein Brief kommt zurück, deiner. Auf dem Umschlag steht mit Blaustift: „Gefallen für Großdeutschland“. Kalle ist tot. Innen steht noch, was du ihm geschrieben hast: „Lieber Kalle, wenn du das liest, bist du wieder gelandet.“
?? Was machst du mit dem Brief?
? Ihn seiner Mutter nach Flensburg schicken. {ruf_truppe +1}
?> Sie antwortet mit einer Karte, schwarzer Rand. Unten steht: „Ihre Briefe hat er mir immer vorgelesen.“
{wenn !bei.fern}? Nach Flensburg fahren und ihn ihr selbst geben. {nerven +1, ruf_truppe +1}
?> Sie macht Tee und fragt, ob er gern geflogen ist. Das kannst du beantworten.
? Ihn behalten. {brief_kalle #brief}
?> Er liegt in der Schublade bei den anderen. Er ist der einzige darin, den du selbst geschrieben hast.
` },
{ id: 'tuer', art: 'fest', zeit: '1940-09..1941-05', bei: 'berlin', held: 'alle', wenn: 'jonas.da | ruth.da | (dora.da & ehe != dora)', rolle: { gast: 'jude & da & !partner & !emil' }, t: `
@ treppe nacht | gast l nah angst mantel | du r
> Es klopft, zweimal kurz. $gast steht im Treppenhaus, ohne Koffer, damit niemand einen Koffer sieht. Heute war die Gestapo bei $ihm(gast). $Er(gast) war nicht zu Hause und kann nicht zurück.
gast: Nur eine Nacht.
?? Wer Juden versteckt, kommt selbst ins Lager. Lässt du $ihn(gast) herein?
? Ja. Du trittst zur Seite. {versteck ~kasulke, versteckt +1, gast.versteckt = 1, gast.bez +2, ruf_grund +2} -> ja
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
?> Alle schreiben mit. Dann fällt ihnen ein, dass man so etwas besser nicht aufschreibt, und sechs Seiten werden herausgerissen.
? „Befehl ist Befehl.“ {ruf_partei +1, schuld +1}
?> Er nickt sehr schnell. Er wollte eine Antwort, und jetzt hat er eine.
? „Fragen Sie mich das unter vier Augen.“ {schueler_bestanden, ruf_truppe +1}
?> Er kommt am selben Abend. Vier andere kommen auch, ganz zufällig.
` },
{ id: 'otto_akte', ort: 'Berlin', zeit: '1939-09..1941-05', wenn: 'otto.da & akte >= 1', t: `
@ halle | motor 56 78 s120 | otto l | du r
> Otto Pohl, dein Mechaniker aus dem ersten Krieg, legt den Finger auf die Motorhaube, wie früher. Heute spricht er leise.
otto: [wahr.otto = partei ? Ich habe geschrieben, dass du zuverlässig bist. Frag mich nicht, wem. | Da hat einer nach dir gefragt. Ich habe ihm vom Vergaser erzählt, eine Stunde lang.]
?? Jemand sammelt also, was man über dich weiß. Was tust du?
? Ihm die Hand geben und nicht weiter fragen. {otto.bez +1}
?> Sie ist rau und schwarz wie 1916. Er drückt zu, etwas länger als sonst.
? Fragen, wer das war. {wissen +1}
?> [wahr.otto = partei ? „Einer, der sehr höflich war“, sagt er. „Er kannte den Namen deiner Mutter.“ | „Graue Handschuhe“, sagt er. „Vom Vergaser hat er nichts verstanden. Er hat trotzdem alles mitgeschrieben.“]
` },
{ id: 'vier_finger40', art: 'fest', zeit: '1940-08-20..1940-10-20', bei: 'kanal pow40', wenn: 'held = hannes & (war.spanien_kasino | schwarm_gemeldet)', t: `
@ messe +tisch | brite40 l nah verband | du r barhaupt
{wenn stn = kanal}> Ein englischer Pilot hat bei Wissant im Wasser gelegen, vier Stunden lang. Bevor sie ihn abholen, sitzt er bei euch am Tisch, in einer trockenen Hose von dir. Er ist zwanzig und will wissen, wie ihr das macht.
{wenn stn = pow40}> Im Lager teilt ihr euch den Tisch mit einem englischen Wachoffizier, der selbst geflogen ist. Er hat eine Hand verbunden und kann sie nicht mehr gebrauchen. Er will wissen, wie ihr das macht.
brite40: We flew in threes. Very pretty. The two on the sides looked at the leader's wing, and none of us looked at the sky.
> Er legt die Hand auf den Tisch, zieht den Daumen ein und spreizt die Finger.
brite40 (froh): Now we do this. Finger four. We learned it from you. It was rather expensive.
{wenn schwarm_verlust}> Du siehst auf die vier Finger. An den zweiten von außen denkst du manchmal. Er hieß Voigt.
{wenn !schwarm_verlust}> Du siehst auf die vier Finger, und du siehst ein Tischtuch in einem Gasthof vor Madrid, und einen Kellner, der Gläser zählt.
?? Er lässt die Hand liegen und wartet, ob du etwas dazu sagst. Was tust du?
? Deine danebenlegen, auch vier Finger. {nerven -1, englisch}
?> Eine Weile liegen acht Finger auf dem Tisch. Dann bringt jemand Tee, und ihr braucht die Hände wieder.
? Ihm sagen, wer sie euch beigebracht hat. {wissen +1, nerven +1}
?> „Ein Oberleutnant“, sagst du. „Er hat es sich selbst ausgedacht.“ Der Engländer fragt, ob er noch lebt. Du weißt es nicht. Er sagt, seiner auch nicht.
` },
{ id: 'udet', zeit: '1940-07..1941-06', bei: 'berlin stab', wenn: 'ruf_presse >= 3 | siege >= 5', t: `
@ buero nacht +schreibtisch | udet ml +pinsel muede | du r
> Ernst Udet, inzwischen Generalluftzeugmeister, zeichnet auf der Rückseite eines Produktionsplans Karikaturen. Auf einer bist du, mit großen Ohren. Er sieht aus wie jemand, der nicht mehr schläft.
udet: Bleiben Sie noch. Der Kaffee ist echt.
?? Du weißt, dass viel zu wenige Flugzeuge gebaut werden und dass man ihm die Schuld geben wird. Was tust du?
? Bis zum Morgen mit ihm sitzen. {karikatur #zeichnung, ruf_presse +1}
?> Um vier zeichnet er sich selbst, von hinten. Das Blatt mit den großen Ohren schenkt er dir.
? Ihn fragen, ob die Zahlen auf der Vorderseite stimmen. {wissen +2, karikatur #zeichnung}
?> Er dreht das Blatt um, sieht die Zahlen an und dreht es wieder zurück. Dann schenkt er es dir.
` },
{ id: 'kind_einberufen', ort: 'Berlin', art: 'fest', zeit: '1939-10..1941-05', held: 'alle', wenn: 'kind1.lebt & held != kind1 & kind1.alter >= 18 & kind1.mann', t: `
= formular
@ kueche +tisch | kind1 l +brief | du r
> Einberufung. $kind1 hält das Blatt so, dass du es nicht lesen musst. [kind1.fliegt ? Zur Luftwaffe, steht darauf. | Infanterie, steht darauf.]
?? In einer Stunde geht der Zug. Was gibst du $ihm(kind1) mit?
? Einen Satz: „Komm zurück.“ {kind1.bez +1, kind1.front = 1}
?> „Zu Befehl“, sagt $kind1 und lacht. Dann fährt der Zug, und das Lachen fährt mit.
? Einen Rat: wie man Fieber bekommt, wenn man es braucht. {kind1.bez +1, kind1.front = 0, akte +1}
?> $kind1 sagt nicht Ja und nicht Nein. Beim Einsteigen fasst $er(kind1) sich an die Stirn, wie zur Probe.
? Nichts. Du gibst $ihm(kind1) die Hand. {kind1.front = 1}
?> Sie ist warm und trocken. Erst zu Hause fällt dir ein, was du hättest sagen können.
` },
{ id: 'juni22', art: 'fest', zeit: '1941-06-22', bei: 'ostv', t: `
@ flugplatz | me109 60 26 s130 g-24 | me109 84 14 s80 g-24 | du l nah haube leder
> Viertel nach drei, Morgendämmerung. Es geht gegen die Sowjetunion. Auf den Plätzen drüben stehen die Maschinen in Reihen, blank geputzt, und an der letzten Halle hängt jemand Wäsche auf.
?? Es hat keine Kriegserklärung gegeben. Was tust du?
? Mitfliegen, wie alle. {nerven +1, wissen +1} -> mit
? Dafür sorgen, dass dein Motor heute nicht anspringt. {akte +1, ruf_grund +1} -> aus
:mit
% heil 74, gefangen 14 kann.gefangen, wund 8, gefallen 4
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
{ id: 'ames_zeuge', art: 'fest', zeit: '1939-10-10..1939-12-15', bei: 'ata', wenn: 'geborgen', t: `
@ amt | herr l barhaupt | herr ml kinn barhaupt | tommy m weit schirm | du r
> Der Ausschuss will dich noch einmal sehen. In deinen Papieren steht, dass du im letzten Krieg auf Engländer geschossen hast. Ob es jemanden gebe, einen Engländer am besten, der trotzdem für dich spricht?
> Du hast einen Namen aufgeschrieben und nicht geglaubt, dass es ihn noch gibt. Dann geht die Tür auf.
ames39: This man shot me down in September 1916.
> Der Schreiber hört auf zu schreiben.
ames39: Then he came down and fetched us out of the sea. He still had breakfast on his sleeve.
doyle39 (lacht): Und sein dritter Zylinder klopfte.
{wenn ames_zettel}ames39: And he dropped a note over Dunkirk. My wife had it framed.
> Die drei Herren stecken die Köpfe zusammen. Es dauert nicht einmal eine Minute. Auf der Treppe setzt Ames den Hut auf und sieht dabei auf seine Schuhe. In Norwich hat er ein Haus mit einem leeren Zimmer. Sein Sohn ist seit September bei den Fliegern.
?? Nimmst du das Zimmer an, für die Sonntage?
? Ja. {ames_buerge, nerven -2}
?> Es gibt Tee und einen Kuchen, der nach nichts schmeckt und nach allem riecht. [ames_zettel ? Über dem Kamin hängt dein Zettel, hinter Glas. Die Schrift ist die eines Achtzehnjährigen. | Über dem Kamin hängt ein Stück Schwimmer. Es ist von deiner Maschine, und du fragst nicht, wie er daran gekommen ist.]
? „Danke. Sie haben genug getan.“ {ames_buerge, nerven +1}
?> Er nickt. „So did you“, sagt er. Doyle übersetzt es nicht. Er zieht nur den Hut.
` },
{ id: 'isle_of_man', art: 'fest', zeit: '1940-05-20..1940-06', bei: 'ata', held: 'alle', t: `
@ lager | herr l hebt zorn mantel barhaupt | alter_ 40 weit lacht | herr 52 weit lacht | tommy 72 weit helm lacht | du r
> England hat auch die Deutschen eingesperrt, die vor Hitler geflohen sind, man kann ja nie wissen. Hinter dem Draht auf der Isle of Man gibt es eine Universität, ein Streichquartett und einen Mann, der jeden Morgen Hitler nachmacht, um die Leute zum Aufstehen zu bringen. Die Posten finden es komisch. Ihr auch, bis zehn Uhr.
?? Der Tag hat danach noch vierzehn Stunden. Was machst du mit ihnen?
? Einen Kurs geben: Warum ein Flugzeug fliegt. {ruf_truppe +1, wissen +1}
?> Es kommen ein Bäcker, zwei Rabbiner und ein junger Chemiker, der alles besser weiß. Am Ende wissen sie es alle, und fort kann trotzdem keiner.
? Am Zaun stehen und die Hurricanes zählen. {wissen +1}
?> An manchen Tagen sind es zwölf, an manchen neun. Du hoffst auf zwölf, und das überrascht dich.
` },
{ id: 'stadion', art: 'fest', zeit: '1939-09-10..1939-10', bei: 'frk', held: 'alle', t: `
@ tribuene nacht | alter_ 38 sitzt zu tasche | du r sitzt
> Frankreich sammelt alle Deutschen im Stadion, auch die Flüchtlinge. Neben dir schläft ein Philosoph auf seiner Aktentasche. Er lässt sie nicht einmal beim Essen los. Darin sei ein Manuskript, sagt er, es sei wichtiger als er.
?? Er schreckt bei jedem Schritt hoch, weil er fürchtet, dass man sie ihm stiehlt. Was tust du?
? Die Tasche bewachen, damit er eine Nacht durchschlafen kann. {ruf_truppe +1}
?> Er schläft sieben Stunden. Am Morgen fragt er, ob du hineingesehen hast. Nein, sagst du, und er ist ein wenig enttäuscht.
? Ihm sagen, dass nichts wichtiger ist als er. {ruf_grund +1}
?> Er sieht dich freundlich an. „Das steht auch darin“, sagt er und schläft endlich ein, die Tasche im Arm.
` },
{ id: 'feld_zaehlen', art: 'fest', zeit: '1940-09..1941-05', bei: 'resf', held: 'alle', t: `
@ kueche +tisch | fremder l | du r +buch
> Du zählst Flugzeuge am Platz von Francazal und schreibst sie als Kochrezept auf: zwölf Eier, zwei Hähnchen, ein Kilo Mehl.
fremder: Eier und Hähnchen verstehe ich. Und was bedeutet das Mehl?
? „Dass sie nach Süden fliegen.“ {ruf_grund +1, wissen +1}
?> Er faltet das Rezept klein zusammen und steckt es in den Hutrand. Zehn Tage später liegt es in London.
? „Dass wir auch Hunger haben.“ {ruf_truppe +1}
?> Er lacht, bricht sein Brot durch und nimmt dafür das Rezept mit.
` },
{ id: 'cockfosters', art: 'fest', zeit: '1940-09..1941-06', bei: 'pow40', t: `
@ amt +schreibtisch | tommy l schirm froh reicht | du r pullover barhaupt
> Der Vernehmer weiß, wann du zuletzt Urlaub hattest und dass in eurer Messe der Kühlschrank kaputt ist. Er bietet dir eine Zigarette an.
tommy (froh): Ich will gar nichts wissen. Ich will mich nur unterhalten.
?? Du sollst nur sagen, wer du bist, mehr nicht. Was tust du?
? Dich mit ihm unterhalten. {ruf_truppe -1, wissen +1, abgehoert #abhoerprotokoll}
?> Ihr redet über Kühlschränke, Motoren und das Wetter über Kent. Am Abend füllt jemand damit acht Seiten.
? Name, Dienstgrad, Nummer. Sonst nichts. {ruf_truppe +1}
?> Er schreibt es auf und steckt den Stift ein. „Schade“, sagt er. „Der Tee wäre noch besser geworden.“
{wenn poplar | poplar_weiss | kam.lager17}? Ihn nach einer Schule in Poplar fragen. {nerven +1, wissen +1} -> schule
-> ende
:schule
{wenn poplar}{dann poplar ~harlow_bruder}
> Er lächelt nicht mehr. „Achtzehn Kinder“, sagt er. „Fragen Sie das hier niemanden sonst.“
` },
{ id: 'erbe_40', zeit: '1939-09..1941-06', bei: 'berlin', held: 'erben', t: `
@ amt fahne +schreibtisch | beamter l +buch | du r
> Auf dem Amt für Lebensmittelkarten sitzt Maaß' Neffe. Er zählt die Köpfe in eurem Haushalt und kommt auf einen weniger, als bei euch essen. Einer isst bei euch mit, der keine Karte hat, und das darf er nicht merken.
?? Er will wissen, wo das ganze Brot bleibt. Was sagst du?
? „Wir haben Mäuse.“ {ruf_grund +1}
?> Er sieht dich lange an, über die Brille. „Dann stellen Sie eine Falle auf“, sagt er und stempelt.
? Nichts. Du lässt eine Fleischmarke auf seinem Tisch liegen. {geld -1}
?> Er sieht sie nicht an und legt den Ellenbogen darauf. Dann stimmt euer Haushalt wieder.
` },
{ id: 'peeters40', ort: 'Dinant', art: 'folge', zeit: '1940-05-25..1941-05', wenn: 'hannes.lebt & held = hannes & bei.soldat & bei.front2 & !bei.haft', t: `
@ bahnhof | alter_ l nah +stock | landser 60 weit | du r +koffer
> Der Zug steht in Dinant und fährt nicht weiter. Auf der Bank sitzt ein alter Mann mit einem Stock und sieht in den Himmel. Seine Lippen bewegen sich. Er zählt.
alter_: Einundsechzig heute. Wissen Sie, wie viele es 1921 waren, in ganz Deutschland? Null. Ich habe es selbst aufgeschrieben.
{wenn komm_nichts}> Du erkennst ihn an der Art, wie er dabei riecht, nicht dich an, sondern die Luft um dich. Commandant Peeters. Zweimal Zucker.
{wenn komm_teile}> Du erkennst ihn an der Hand, mit der er das Kreuz in die Luft macht, bei jeder Maschine eins. Commandant Peeters. Er hatte Kreide dabei.
?? Er hat dich nicht erkannt. Sagst du ihm, wer du bist?
{wenn komm_nichts}? Ja. „Der Motor stand immer genau einen Raum hinter Ihnen.“ {peeters_ja, nerven +1}
?> Er lacht nicht. Er nickt, als hätte ihm jemand nach neunzehn Jahren eine Rechnung bestätigt. Ich habe es gerochen, sagt er. Ich war nur müde.
{wenn komm_teile}? Ja. „Sie haben bei uns einen Motor zerschlagen lassen.“ {nerven +1}
?> Einen, sagt er. Er sieht wieder nach oben. Einen.
? Nein. Du nimmst deinen Koffer. {schuld +1}
?> Als der Zug anfährt, zählt er noch. Du siehst an seinem Finger, dass er dich mitgezählt hat.
` },
] });
})();

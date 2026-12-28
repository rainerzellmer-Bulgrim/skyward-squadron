(() => {
'use strict';
/* Akt XI: Zielgebiet, 1943–1944. Zeitraffer-Fassung. */
K2.akt({ nr: 11, titel: 'Zielgebiet', zeit: '1943-07..1944', frage: 'Haben Sie Widerstand geleistet?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1944-07-20': ['Kurz vor ein Uhr mittags ist in Hitlers Hauptquartier eine Bombe explodiert. Die einen sagen, er ist tot. Die anderen sagen, er lebt. In Berlin versuchen Offiziere, die Regierung zu stürzen.', 'Wo bist du an diesem Nachmittag?'],
},
fakten: {
  brand_gesagt: 'Du hast dem Vater eines Bordfunkers gesagt, dass du wusstest, wie die He 177 brennt.',
  sultanine_kohl: 'Du hast der Schildkröte Sultanine 1943 einen Lastwagen voll Kohl besorgt.', sultanine_karten: 'Du hast dem Wärter Lüdecke 1943 deine Lebensmittelkarten für die Schildkröte gegeben.',
  hamburg: 'Du hast im Juli 1943 Hamburg brennen sehen.', name_am_rumpf: 'Du hast einen Bomber abgeschossen, dessen Namen du lesen konntest.', juli20: 'Du warst am 20. Juli 1944 dabei.', juli20_zuschauer: 'Du hast am 20. Juli 1944 abgewartet.', liste_verbrannt: 'Du hast am 20. Juli 1944 eine Liste verbrannt.',
  egon_verraten: 'Du hast Egon von Rathen 1944 belastet.', egon_tot: 'Egon von Rathen wurde hingerichtet.', vassieux: 'Du warst im Juli 1944 in Vassieux.', normandie: 'Du bist am 6. Juni 1944 über den Strand geflogen.', nowotny: 'Du hast das erste Düsenjagdkommando fliegen sehen.', agentin: 'Du hast eine Agentin abgesetzt und den Ort falsch angegeben.',
  lautsprecher: 'Du hast 1944 über Lautsprecher zur eigenen Front gesprochen.', untergetaucht: 'Du hast 1944 ohne Namen in Berlin gelebt.', brot_geteilt: 'Im Lager hat jemand sein Brot mit dir geteilt.', dresden_hamburg_lene: 'Du hast Lene aus einem brennenden Haus geholt.', beutefallschirm: 'Du hast einen abgesprungenen Amerikaner vor dem Mob geschützt.', mob: 'Du hast zugesehen, wie ein abgesprungener Flieger erschlagen wurde.',
},
stationen: {
rv: { n: 'Reichsverteidigung', zeit: '1943-07..1944-12', ort: 'Störmede', bei: 'front2 jagd2 flug soldat', tuer: 'Als Jäger gegen die amerikanischen Bomber.', ruf: 'Sie kommen am hellen Tag, tausend auf einmal. Von den Neuen in deiner Gruppe überlebt kaum einer den Monat.', dann: 'nerven +2', weiter: 'bod jv fahn berl', zuege: 3, t: `
@ luft | me109 70 50 s170 g-24 | me109 32 28 s110 g-24
> Sie kommen bei Tag, tausend Motoren auf einmal, und man spürt sie im Kaffee, bevor man sie hört. Deine Leute fallen so schnell, dass du dir die Namen der Neuen auf Heftpflaster schreibst.`, weg: `
@ buero schnee | offizier l muede +brief | du mr | flieger r weit
> Im Dezember 1944 bist du mit sechsundvierzig Jahren der Älteste, der hier noch fliegt. Die Neuen haben dreißig Flugstunden, und in den Tanks ist Sprit für einen einzigen großen Einsatz. Jemand hebt ihn auf, für Neujahr.
{wenn frei.jv}offizier: Galland stellt in München einen Verband mit Düsenjägern auf, nur aus alten Leuten. Alle, die sich mit Göring gestritten haben. Sie passen da hinein.
offizier: Sonst gibt es hier noch genau zwei Richtungen. Zu Fuß nach Berlin, als Infanterie, das ist ein Befehl. Oder Sie verschwinden irgendwo in Mecklenburg, das habe ich nicht gesagt.
?? Was machst du mit dem letzten Rest des Krieges?` },
wild: { n: 'Wilde Sau und Nachtjagd', zeit: '1943-07..1944-12', ort: 'Bonn-Hangelar', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd ohne Geräte, über brennenden Städten.', ruf: 'Man nennt es „Wilde Sau“. Das Feuer unten ist so hell, dass du die Bomber darüber siehst.', dann: 'blind +1, nerven +1', weiter: 'bod berl fahn ostsee', zuege: 3, t: `
@ luft nacht | glut 42 90 s130 | scheinwerfer 84 104 | me109 60 34 s150 g-24
> Über der brennenden Stadt sieht man sie von oben wie Käfer auf einem beleuchteten Tisch. Die eigene Flak schießt weiter. Sie soll nur bis zu einer bestimmten Höhe schießen, aber dein Höhenmesser lügt.`, weg: `
@ flugplatz nacht | offizier l | du mr | funker r weit
> Im Dezember 1944 startet ihr noch jede dritte Nacht. In den anderen fehlt der Sprit, und ihr steht am Zaun und seht zu, wie eine Stadt hinter dem Horizont rot wird. Dein Funker sagt die Namen der Städte, wie man Bahnhöfe ansagt.
offizier: Der Rest wird verteilt. Die Einsitzer kommen zum Geschwader, für einen Angriff an Neujahr. Wer Mehrmotorige fliegt, soll an die Ostsee, Leute herausholen. Wer gar nichts mehr hat, kommt als Infanterie nach Berlin.
> Mecklenburg erwähnt er nicht. Dabei weißt du, dass seine Frau dort in einem Dorf sitzt und dass er manchmal auf die Karte sieht.
?? Wohin im letzten Winter?` },
kg200: { n: 'Kampfgeschwader 200', zeit: '1944-02..1944-12', ort: 'Finow', bei: 'flug soldat geheim nacht', tuer: 'Zu einem Geschwader, über das man nicht spricht.', ruf: 'Erbeutete amerikanische Flugzeuge, Agenten mit Fallschirm. Du fliegst nur nachts, und nichts davon steht im Flugbuch.', wenn: 'mehrmot >= 1 | blind >= 2 | segel >= 2', dann: 'wissen +2', weiter: 'ostsee berl fahn', t: `
@ halle nacht | fremder l +koffer mantel | frau ml +koffer mantel | du r
> In der Halle steht eine amerikanische B-17 mit deutschem Kreuz. Ihr setzt Leute ab, nachts, mit Koffern. Agenten. Beim Einsteigen haben sie einen Vornamen, beim Absprung keinen mehr.`, weg: `
@ halle nacht | offizier l homburg mantel | du mr | he111 74 62 s120 boden steht
> Im Dezember 1944 springt der letzte Agent ab, ein Junge mit einem Pappkoffer. Er hat gefragt, ob das unten Holland ist oder Deutschland. Du warst selbst nicht mehr sicher. In der Halle verbrennen sie die Karten.
offizier: Wir haben noch zwei große Maschinen, die können hundert Leute tragen. In Ostpreußen stehen Tausende am Wasser. Oder Sie nehmen Ihre Papiere, die echten, und schlagen sich nach Berlin durch.
> Von Finow sind es auch nur drei Tagesmärsche bis zu den Dörfern in Mecklenburg. Dort soll es noch Kühe geben und niemanden, der Fragen stellt.
?? Was tust du mit deiner letzten Maschine?` },
me: { n: 'Erprobungskommando', zeit: '1944-01..1944-12', ort: 'Achmer', bei: 'front2 flug soldat erprobung', tuer: 'Zur ersten Einheit mit Düsenjägern.', ruf: 'Achthundertsiebzig Kilometer in der Stunde. Gefährlich ist nur die Landung, da warten die Mustangs auf euch.', wenn: 'motor >= 2 | kunst >= 2 | siege >= 5', dann: 'orden +1, nerven +1', weiter: 'jv berl fahn', t: `
@ flugplatz | me262 58 60 s180 boden steht | meister l | du r
> Achthundertsiebzig Kilometer in der Stunde. Im Landeanflug bist du langsam wie alle, und das wissen die Mustangs. Sie kreisen über dem Platz und warten.`, weg: `
@ flugplatz schnee | me262 66 70 s160 boden steht | offizier l | du mr
> Im Dezember 1944 stehen zwanzig der schnellsten Jäger der Welt im Schnee, weil die Bahn kein Petroleum mehr bringt. Man zieht sie mit Kühen an den Start. Der Kommandeur sagt, das sei die ganze Geschichte dieses Krieges in einem Bild.
{wenn frei.jv}offizier: Galland sammelt die Letzten in München. Kein Befehl, eine Einladung. Er sagt, man müsse der Welt noch zeigen, was dieses Flugzeug kann. Ich weiß nicht, ob man das muss.
offizier: Sonst werden wir Infanterie, für Berlin. Oder wir werden Bauern. In Mecklenburg fehlen Männer.
?? Fliegst du bis zum Schluss?` },
norm: { n: 'Normandie', zeit: '1943-08..1944-12', ort: 'Lille', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Nordfrankreich, wo die Landung erwartet wird.', ruf: 'Ein gutes Quartier am Meer. Alle wissen, dass die Alliierten kommen, nur nicht, wo.', dann: 'nerven +2', weiter: 'abh gef45 bod berl', zuege: 3, t: `
@ strasse | wirt l schuerze | du r schirm
> Ein gutes Quartier, ein schlechtes Gewissen beim Bäcker, der trotzdem grüßt. Alle wissen, dass die Landung kommt, und alle zeigen auf Calais.`, weg: `
@ strasse regen | landser l muede | du mr verband | landser r weit
> Sie kamen in der Normandie, mit allem, was schwimmt, und ihr hattet an dem Morgen zwei Flugzeuge in der Luft. Im Dezember 1944 bist du zurück am Rhein, zu Fuß, mit einem Fahrrad ohne Reifen.
landser: Drüben sitzen die Amis und kochen richtigen Kaffee. Man riecht es, wenn der Wind steht. Ich gehe heute Nacht hinüber. Mit einem weißen Taschentuch.
> In deiner Tasche ist ein Marschbefehl zum Geschwader, für einen großen Angriff an Neujahr. Und in Berlin suchen sie Leute, die mit einer Panzerfaust umgehen können oder das lernen wollen.
?? Wohin gehst du?` },
stab44: { n: 'Stab und Verschwörung', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'In einen Stab nach Berlin.', ruf: 'Hinter den Karten mit den Fähnchen reden manche Offiziere leise davon, dass Hitler wegmuss.', wenn: 'egon.da | orden >= 1 | wissen >= 3', dann: 'wissen +2', weiter: 'hing gef45 berl', zuege: 3, t: `
@ salon | oberst l | offizier ml | tafel 58 60 s80 | du r
> Zimmer mit Teppich, Karten mit Fähnchen, die alle in dieselbe Richtung wandern. Einige Herren schweigen, wenn du eintrittst. Andere fangen dann erst an zu reden.`, weg: `
@ buero nacht +schreibtisch | schreiber l | offizier ml | du r
{wenn juli20 & egon.lebt}> Nach dem 20. Juli haben sie sieben Zimmer auf diesem Flur versiegelt. Du bist zweimal verhört worden. Beide Male hat dich der Beamte gefragt, ob du etwas vergessen hast, und beide Male hast du dir Zeit gelassen mit dem Nein.
{wenn !juli20}> Seit dem 20. Juli, seit der Bombe, die Hitler überlebt hat, sind sieben Zimmer auf diesem Flur versiegelt. Im Dezember 1944 hängen an den Haken noch Mützen, die niemand mehr abholt.
offizier: Der Stab wird aufgelöst. Die Papiere kommen in den Ofen und wir an die Front. Bei Remagen fehlt einer mit Rang. Oder Sie bleiben in Berlin, bei der Verteidigung. So heißt es noch.
> Bei Remagen stehen auf der anderen Seite die Amerikaner. Er sagt es, ohne dich anzusehen, und gibt dir einen Fahrschein, in dem das Ziel noch nicht eingetragen ist.
?? Was trägst du ein?` },
bao44: { n: 'Lautsprecher an der Front', zeit: '1943-07..1944-12', ort: 'Tscherkassy', bei: 'haft osten politik', tuer: '[stn = kess ? Den Zettel dem Nächsten geben. | An die Front, vor den Lautsprecher.]', ruf: '[stn = kess ? Du bleibst bei den anderen im Keller. In ein paar Tagen seid ihr Gefangene der Russen. | Du sollst den Deutschen drüben sagen, dass sie als Gefangene am Leben bleiben.]', dann: 'lautsprecher, ruf_grund +1', weiter: 'tribo', t: `
@ schnee nacht | russe l | du mr ruft | panzer 78 74 s90
{wenn stalingrad & (sechzig_frau | sechzig_geheizt | sechzig_ehrlich)}> Am 2. Februar 1943 steht auf der Kellertreppe die Frau in den zwei Mänteln. Sie sagt dem russischen Leutnant einen Satz, den ihr nicht versteht, und er lässt euch die Decken. Dann geht sie an euch vorbei, zu ihrem Klavier[sechzig_klavier ? . Es ist nicht mehr da. Sie bleibt trotzdem eine Weile stehen. | , und legt die Hand auf das Holz.]
{wenn kam.kess}> Von den Neunzehn aus dem Keller leben im Sommer noch vier. Der Junge, dem du den Zettel gegeben hast, ist ausgeflogen worden. Im Lager fragt jemand, wer bereit ist, den Deutschen an der Front zu erzählen, wie es in Stalingrad war.
> Du sprichst nachts mit einem Lautsprecher über ein Feld, zu den Deutschen drüben. „Hier spricht Wieland.“ Drüben steigt eine Leuchtkugel auf, dann kommt eine Granate. Dann ruft jemand deinen Vornamen.`, weg: `
@ schnee abend | russe l | du mr pelzmuetze | panzer 74 70 s120
> Im Dezember 1944 steht dein Lautsprecherwagen an der Weichsel. Gezählt haben sie dreihundert, die auf dein Wort hin herübergekommen sind. Von denen, die es nicht getan haben, steht nirgends eine Zahl.
russe: In vier Wochen geht es weiter, bis nach Berlin. Ich brauche einen, der übersetzt. Und einen, der mir erklärt, wie man bei Ihnen eine Haustür aufschließt.
> Er lacht. Du auch. Danach seht ihr beide auf die Panzer.` },
abh: { n: 'Abgehört', zeit: '1943-07..1944-12', ort: 'Cockfosters', bei: 'haft england', tuer: '[karam_gewarnt ? Weiterspielen und über Tennis reden. | Weiterspielen und nichts sagen.]', fall: 'gefangen >= 1', wenn: 'bei.haft', ruf: '[karam_gewarnt ? Alle wissen von den Mikrofonen. Unten im Keller warten sie, dass sich einer vergisst. | In den Lampen stecken Mikrofone. Du weißt es, die anderen Offiziere wissen es nicht.]', dann: 'abgehoert #abhoerprotokoll, wissen +1', weiter: 'gef45', t: `
@ salon | offizier l +zeitung | offizier ml barhaupt | du r
{wenn !kam.trent}> [kam.norm ? Ein Landungsboot bringt dich über den Kanal, in die falsche Richtung. | In Tunis stehst du mit einer Viertelmillion anderer Gefangener in der Sonne und wartest, dass jemand Zeit für euch hat.] Weil du Dinge weißt, schickt man dich in ein Herrenhaus bei London. Billard, Rosen, und in den Lampen Mikrofone.
{wenn datum <= 1944-07-20}> Abends spielt ihr Billard und redet über den Krieg, als hätten ihn andere angefangen. Die Lampe hört zu.
{wenn datum >= 1944-07-21}> In der Zeitung steht noch jeden Tag etwas vom 20. Juli: In Berlin wollten Offiziere Hitler töten. Seitdem sitzen hier zwei Gruppen an zwei Tischen, und niemand spielt mehr mit dem anderen Tisch.`, weg: `
@ buero +tisch | englaender l +buch | du mr
> Im Dezember 1944 zeigt man dir ein Protokoll. Es ist deine eigene Stimme, auf Papier, [kam.norm ? einen Herbst lang | ein Jahr lang], jeden Abend. Du hast weniger gesagt als die meisten. Trotzdem liest du es bis zum Ende im Stehen.
{wenn !karam_gewarnt}englaender: Sie haben gewusst, dass wir zuhören, und es keinem gesagt. Das merken wir uns. Bald sind wir am Rhein, dort brauchen wir jemanden, der mit Gefangenen reden kann.
{wenn karam_gewarnt}englaender: Sie haben den Herren von den Lampen erzählt. Drei Wochen lang gab es hier nur Tennis. Vergessen habe ich das nicht. Aber bald sind wir am Rhein, und dort brauchen wir jeden, der mit Gefangenen reden kann. Sogar Sie.` },
aeu: { n: 'Befreier', zeit: '1943-07..1944-12', ort: 'Paris', bei: 'befreier', tuer: 'Mit den Alliierten zurück auf den Kontinent.', ruf: 'Dolmetscher in fremder Uniform. Ihr landet in Frankreich, und von da an geht es nach Hause.', dann: 'ruf_truppe +1', weiter: 'heim45', t: `
@ menge | herr ml froh haelt barhaupt | poilu l lacht | du r
> [held = hannes ? In fremder Uniform durch Orte, die du vom letzten Mal kennst. | In fremder Uniform durch Orte, die du aus seinen Briefen kennst.] Ein Bürgermeister küsst dich auf beide Wangen. Dann sagst du etwas, er erkennt den Akzent und tritt einen Schritt zurück.`, weg: `
@ strasse schnee | englaender l +zeitung | du mr | auto 74 84 s110
> Im Dezember 1944 steht ihr vor der deutschen Grenze, dann kommen noch einmal deutsche Panzer durch die Ardennen, und alle sind sehr müde. Zu Weihnachten bekommst du Truthahn aus der Dose und einen eigenen Jeep.
englaender: Im Frühjahr sind wir drüben. Aachen haben wir schon. Zittern Sie, weil Ihnen kalt ist, oder weil Sie sich freuen?
> Du sagst, dir sei kalt.` },
vers44: { n: 'Untergetaucht', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin geheim versteck', tuer: 'Selbst untertauchen.', ruf: 'Eine Laube in Britz ohne Ofen. Auf der Liste der Bombentoten steht dann ein Name mehr, deiner.', dann: 'untergetaucht, nerven +2', weiter: 'bef berl hing', erbe: 'bef berl hing', einstieg: 1, zuege: 3, t: `
@ stube nacht | du ml nah mantel muede
> Eine Laube in Britz, im Winter mit Eis an der Innenwand. Nach einem Luftangriff hast du deinen Namen selbst auf die Liste der Toten geschrieben. Du bist tot. Es ist ruhiger so.`, weg: `
@ schnee abend | alte l +kanne | du mr mantel
> Im Dezember 1944 friert in der Laube das Waschwasser. Einmal in der Woche stellt eine alte Frau eine Kanne Suppe an den Zaun, ohne dass ihr je darüber gesprochen hättet. Heute bleibt sie zum ersten Mal stehen.
alte: Die Russen sind bald da, sagen sie. Und bei uns suchen sie jetzt jeden, der noch laufen kann. Heute haben sie in der Kolonie nebenan zwei geholt. Deserteure.
> Du kannst dich ganz still verhalten und hoffen, dass die Front schneller ist als die Streifen. Oder du gehst dahin, wo in dem Durcheinander keiner mehr nach Papieren fragt, in die Stadt, zu denen, die dort noch jemanden brauchen.
?? Bleibst du in der Laube?` },
maq: { n: 'Vercors', zeit: '1943-07..1944-12', ort: 'Vassieux-en-Vercors', bei: 'frankreich geheim zufuss', tuer: 'Auf der Hochebene bleiben.', ruf: 'Viertausend Leute wollen auf dem Vercors eine freie Republik ausrufen und auf die Alliierten warten.', dann: 'ruf_grund +1', weiter: 'bef heim45', t: `
@ berg | trikolore 46 78 s90 | poilu l +gewehr schieber froh | poilu 40 weit hebt schieber | du r
> Ein Winter mit Schnee bis an die Fenster, vierhundert Leute und ein Radio. Im nächsten Sommer sind es viertausend. Am 3. Juli 1944 ruft ihr auf dem Berg eine Republik aus und baut eine Landebahn für die Flugzeuge, die euch helfen werden.`, weg: `
@ berg schnee rauch | partisan l muede | du mr baske | kreuz 78 84 s60
> Auf der Landebahn, die ihr gebaut habt, sind am 21. Juli 1944 deutsche Lastensegler gelandet. Von den viertausend haben sich die meisten durch die Wälder gerettet. Vassieux gibt es nicht mehr. Im Dezember stellt ihr dort Kreuze auf, und niemand sieht dich dabei an.
partisan: Die Amerikaner nehmen Dolmetscher, bis nach Deutschland hinein. Dann kannst du nach Hause.
> Es gibt auch das andere. Du hast noch einen falschen deutschen Pass und eine Adresse in Berlin, wo jemand wartet, der seit einem Jahr nicht mehr auf die Straße kann. Man käme vor den Panzern dort an.
?? Wie kommst du nach Hause?` },
kz44: { n: 'Konzentrationslager', zeit: '1943-07..1944-12', ort: 'Mittelbau-Dora', bei: 'haft kz', fall: 'akte >= 5 | stn = lag43 | stn = kess | ruf_grund >= 8', chance: .3, dann: 'nerven +4, wissen +4', weiter: 'bef hing', erbe: 'bef', t: `
@ keller | haeftling l nah | wache r fern | du mr
{wenn kam.kess}> Du nimmst den Zettel und fliegst die Maschine hinaus. Im Lazarett erzählst du, was du in Stalingrad gesehen hast, laut und mit Zahlen. Nach drei Wochen holen sie dich vom Bett weg. Wehrkraftzersetzung, sagt der Richter.
{wenn kam.lag43}> In Buchenwald fragen sie, wer mit Metall umgehen kann, und du trittst vor. Es heißt, wer Arbeit hat, lebt länger. Der Lastwagen fährt nur zwei Stunden.
{wenn !kam.kess & !kam.lag43}> Sie sind zu viert, und sie wissen den Namen, unter dem dich nur sechs Leute kennen. Du denkst in den Nächten danach nicht an die Schläge, sondern daran, welcher von den sechs es war. Dann kommt der Zug.
> Das Lager liegt in einem Stollen im Harz, Staub, Schweißfunken, kein Tag und keine Nacht. [motor >= 3 ? Du siehst an den Teilen, dass sie nicht fliegen werden wie ein Flugzeug. Sie werden nur ankommen: Raketen. | Was sie hier bauen, ist lang wie ein Eisenbahnwagen und spitz.] Du drehst die Schrauben um eine Umdrehung zu wenig. Alle tun das. Niemand sagt es.`, weg: `
@ lager schnee rauch | haeftling l nah | du mr | haeftling r weit
> Im Dezember 1944 spürt ihr nachts ein Grollen im Boden, und es ist kein Gewitter. Die Wachen verbrennen Papiere. Morgens fehlen mehr als sonst, und man lässt sie einfach liegen.
haeftling: Halt noch durch. Iss den Schnee nicht. Geh nie als Letzter in der Reihe. Es dauert nicht mehr lange.
> Er sagt es jeden Abend, zu jedem, der noch steht.` },
ost44: { n: 'Rückzug im Osten', zeit: '1943-07..1944-12', ort: 'Minsk', bei: 'front2 transport2 flug soldat osten', tuer: '[stn = kess ? Den Zettel nehmen und fliegen. | Transportflieger im Osten bleiben.]', ruf: '[stn = kess ? Du bringst die letzte Maschine heraus, mit Verwundeten bis unter das Dach. Er bleibt hier. | Die Front läuft euch jetzt entgegen, und ihr räumt Platz um Platz.]', dann: 'nerven +2', weiter: 'ostsee berl fahn gef45', t: `
@ land brand | lkw 60 80 s90 | soldat 30 weit geht helm | soldat 20 weit geht helm | du r nah
> Ihr räumt Plätze, die ihr vor drei Jahren erobert habt, in umgekehrter Reihenfolge. Hinter euch gehen die Dörfer an. Das ist jetzt ein Befehl, mit Formular.`, weg: `
@ scheune schnee | offizier l muede | du mr pelzmuetze | landser r muede
{wenn kam.kess}> Den Jungen ohne Schuhe siehst du seit zwei Jahren fast jede Nacht. Er fragt nichts, er rückt nur zur Seite, damit du Platz hast.
> Im Dezember 1944 steht ihr dort, wo ihr 1939 losgeflogen seid. Hinter euch laufen die Straßen voll mit Wagen, Betten und Kindern. Der Kommandeur teilt den Rest der Einheit auf, und er macht es schnell, weil er ohnehin nichts mehr davon hat.
offizier: Wer noch eine Maschine hat, fliegt an die Ostsee und holt Leute heraus. Wer keine hat, wird Infanterie und geht nach Berlin.
> Beim Hinausgehen sagt er noch, dass die Amerikaner am Rhein stehen und dass Mecklenburg ein ruhiges Land ist. Es klingt wie eine Wetterauskunft.
?? Wo willst du sein, wenn es zu Ende geht?` },
},
szenen: [
{ id: 'hamburg', ort: 'Hamburg', art: 'fest', zeit: '1943-07-27', bei: 'wild rv njr', t: `
@ luft nacht | glut 58 86 s170 | du l nah haube leder angst
> Hamburg. Das Radar zeigt tausend Flugzeuge, wo keine sind, Streifen aus Stanniol. Unten entsteht ein Wind, der Bäume in das Feuer zieht. Du riechst es in viertausend Metern. In dieser Stadt sterben gerade Zehntausende.
?? Dein Sprit reicht noch für zwanzig Minuten. Was tust du?
? Bis zum letzten Tropfen kreisen und schießen. {hamburg @Hamburg, siege +1, gemeldet +1, nerven +3}
?> Einer fällt in das Feuer, das er geworfen hat. Als du landest, riecht deine Jacke nach der Stadt.
? Landen und mit den anderen löschen fahren. {hamburg @Hamburg, gerettet +1, nerven +3}
?> Ihr kommt bis zum ersten Kanal. Dort zieht ihr Leute aus dem Wasser, bis es Morgen ist. Hell wird es vor lauter Rauch nicht.
` },
{ id: 'rumpfname', zeit: '1943-08..1944-12', bei: 'nacht2', gew: 1, t: `
@ luft nacht | lancaster 54 28 s150 g-20 h-20 | me109 44 80 s110 g-20 n14
> Ihr fliegt sechzig Meter unter einem Bomber, eure Kanonen zeigen schräg nach oben. Er sieht euch nicht. Im Licht der Stadt liest du, was auf den Rumpf gemalt ist: „Edna May“. Sieben Mann sitzen darin. Der Heckschütze singt, sagt später jemand, der es im Funk gehört hat. Du hast den Daumen am Knopf.
?? Eine Salve genügt. Wohin zielst du?
? In die Fläche, zwischen die Motoren. Dann brennt sie, und sie können springen. {name_am_rumpf ~otto, siege +1, gemeldet +1, nerven +1}
?> Sechs Fallschirme. Du zählst weiter, bis die Maschine unten ist, aber es bleiben sechs.
? In den Rumpf. Dann ist es sofort vorbei. {name_am_rumpf ~otto, siege +1, gemeldet +1, schuld +2}
?> Es geht so schnell, dass niemand im Funk etwas sagt. Die Schrift liest du noch einmal, im Fallen.
? Nirgendwohin. Du meldest: „Kein Kontakt.“ {akte +1, ruf_grund +1}
?> Ihr fliegt noch zehn Minuten unter ihnen her. Dann nimmst du das Gas weg. „Kein Kontakt“, sagt auch dein Funker und sieht dabei nach unten.
` },
{ id: 'mob', zeit: '1943-12..1944-12', bei: 'rv berlin me wild', gew: 1, held: 'alle', t: `
@ dorf | fallschirm 58 50 s90 | bauer l zorn hebt | bauer 30 zorn | ami 60 weit angst hebt barhaupt | du r
> Ein amerikanischer Flieger hängt mit dem Schirm in einem Apfelbaum. Darunter stehen zwanzig Leute mit Schaufeln. Der Mann von der Partei hat gesagt, die Polizei werde nicht kommen. Sie sollen mit ihm machen, was sie wollen.
?? Er sieht dich an, weil du keine Schaufel hast. Was tust du?
? Dazwischentreten. {beutefallschirm @Deutschland, gerettet +1, akte +1, ruf_grund +1}
?> „Kriegsgefangener“, sagst du, so dienstlich du kannst. Es ist nur ein Wort. Erst lassen zwei die Schaufel sinken, dann alle. Den Schirm lässt er dir da.
? Weitergehen. {mob @Deutschland, schuld +2}
?> Nach fünfzig Schritten drehst du dich doch um. Er hängt nicht mehr im Baum.
` },
{ id: 'invasion', art: 'fest', zeit: '1944-06-06', bei: 'norm', t: `
@ meer rauch | schiff 24 40 s50 | schiff 46 38 s40 | schiff 72 40 s60 | me109 60 72 s130 g-24
> Sechster Juni. Die Amerikaner, Engländer und Kanadier landen in der Normandie. Am Vormittag gibt es am ganzen Strand zwei deutsche Jäger, und du siehst sie starten. Du fliegst am Nachmittag. Das Meer hat keine Farbe mehr, nur Schiffe.
?? Für jeden von euch sind dort hundert andere in der Luft. Was tust du?
? Einmal im Tiefflug den Strand hinunter und schießen. {normandie @Normandie, nerven +2, orden +1} -> los
? Im Dunst bleiben, die Schiffe zählen und melden. {normandie @Normandie, wissen +1, nerven +1}
?> Bei achthundert hörst du auf zu zählen. „Unmöglich“, sagt der Stab. Sie sollen aus dem Fenster sehen, sagst du.
-> ende
:los
% heil 72, wund 12, gefangen 10 kann.gefangen, gefallen 6
:heil
> Vier Sekunden, dann bist du durch. Sie haben nicht einmal alle nach oben gesehen.
-> ende
:wund
{dann verwundet +1}
> Durch die Hand. Du landest auf einer Straße, zwischen Pappeln.
-> ende
:gefangen
@ meer +sand | schiff 30 44 s50 | me109 78 78 s110 steht kaputt n-6 | tommy l helm froh reicht | du mr hebt leder barhaupt
{dann gefangen = 1}
> Beim zweiten Schiff steht der Motor. Du rutschst auf dem Bauch durch den nassen Sand, zwischen lauter fremde Stiefel. Ein Kanadier gibt dir Schokolade und nimmt dir die Uhr ab.
-> ende
:gefallen
{dann stirbt held Normandie}
> Tausend Rohre schießen, und es gibt nur ein Ziel: dich.
` },
{ id: 'juli_flug', art: 'tag', zeit: '1944-07-20', bei: 'stab44', wahl: 'Den Kurierflug übernehmen. Egon hat darum gebeten, ohne Erklärung.', t: `
@ flugplatz | offizier l reicht +umschlag | cub 60 66 s110 boden steht | du r
> Du ahnst, was in Egons Umschlag steht: Befehle für einen Staatsstreich. Du bist zwei Stunden in der Luft und hast keinen Funk. Beim Start heißt es, Hitler sei tot, eine Bombe. Bei der Landung heißt es, er lebe.
?? Der Umschlag liegt unter deiner Jacke. Was machst du damit?
? Ihn trotzdem abgeben, wie Egon es wollte. {juli20 ~egon, akte +3, ruf_grund +3, egon.bez +2}
?> Der Oberst liest, wird grau und hält das Papier über eine Kerze. Dich habe er nie gesehen, sagt er.
? Ihn auf dem Klo verbrennen. {juli20 ~egon, liste_verbrannt ~egon, ruf_grund +1, gerettet +1, akte +1}
?> Es brennt schlecht, weil Siegellack daran ist, und du ziehst dreimal. Draußen fragt einer, ob dir schlecht ist. „Ja“, sagst du.
? Nichts. Du steigst wieder ein und bringst ihn zurück. {juli20_zuschauer, akte +1}
?> In Berlin nimmt ihn dir niemand mehr ab. Egons Büro ist leer, und alle Schubladen stehen offen.
` },
{ id: 'juli_haus', art: 'tag', zeit: '1944-07-20', bei: 'berlin', wenn: 'egon.da & egon.bez >= 1', wahl: 'In die Bendlerstraße gehen, ins Oberkommando. Dort sitzt Egon.', t: `
@ buero nacht | egon ml reicht +umschlag | offizier l weit | du r
> Der Hof ist voller Wagen, die Flure voller Leute, die plötzlich keinen mehr kennen. Hitler hat die Bombe überlebt. Egon steht an einem Panzerschrank und reicht dir ein Bündel Papier.
egon: Da stehen vierzig Namen. Mach sie zu Asche, ehe das Tor zugeht.
{wenn nl_bein | nl_beinab}egon (muede): Und denk nicht daran, mich zu tragen. Einmal reicht für ein Leben.
{wenn nl_egonweg}egon (muede): Und dann geh. Diesmal ist es wirklich ein Befehl.
?? Unten schließen sie schon das Tor. Was tust du?
? Sie verbrennen und durch den Kohlenkeller hinaus. {juli20 ~egon, liste_verbrannt ~egon, gerettet +2, ruf_grund +2, akte +1}
?> Papier brennt langsam, wenn man es eilig hat. Egon zündet sich am letzten Blatt eine Zigarette an und bleibt am Schrank stehen. Vom Kohlenkeller aus hörst du Schüsse im Hof.
? Egon mitnehmen und das Papier liegen lassen. {juli20 ~egon, egon.weg = entkommen, egon.schuld +3, akte +3, schuld +1}
?> Ihr geht Arm in Arm durch das Tor wie zwei Betrunkene, und der Posten grüßt. Oben liegt das Papier auf dem Tisch, vierzig Namen, sehr leserlich.
? Umdrehen und gehen, mit leeren Händen. {juli20_zuschauer, egon.bez -2}
?> Er nickt, als hätte er damit gerechnet. Hinter dir geht das Tor zu. In der Nacht spricht Hitler im Radio, und du hast Egons Blick noch im Rücken.
` },
{ id: 'juli_warten', art: 'tag', zeit: '1944-07-20', bei: 'stab44 berlin', held: 'alle', wahl: 'Am Radio sitzen und warten, wer gewinnt.', t: `
@ stube nacht +tisch | grammophon 60 92 s90 | du ml nah
> [held = lene ? Alle sitzen um das Radio, und du liest in ihren Gesichtern: Marschmusik. Um eins in der Nacht sitzen sie auf einmal gerade. Hitler spricht. | Marschmusik. Dann Marschmusik. Um eins in der Nacht spricht Hitler, heiser, aber er ist es.] Der Anschlag ist gescheitert. Im Haus geht irgendwo ein Licht aus.
?? Morgen werden sie fragen, wo jeder heute war. Was tust du?
? Das Radio ausschalten. {juli20_zuschauer, wissen +1}
?> Eine Weile sitzen alle noch da, die Hände im Schoß. Dann geht einer nach dem anderen, und keiner sagt, was er gehofft hat.
? Sitzen bleiben, bis die Marschmusik wieder anfängt. {juli20_zuschauer, nerven +1}
?> Gegen Morgen wird es hell wie an jedem anderen Tag. Vor dem Nebenhaus steht ein Wagen, den keiner kennt.
` },
{ id: 'egon_prozess', ort: 'Berlin', art: 'fest', zeit: '1944-08..1944-11', wenn: 'egon.da & !egon.weg & egon.bez > -4 & !bei.haft & !untergetaucht', t: `
@ gericht | egon ml anzug barhaupt muede | polizist l | du r
> [wahr.egon = verschwoerung ? Egon steht vor dem Volksgerichtshof, ohne Gürtel, eine Hand am Hosenbund. | Egon steht vor dem Volksgerichtshof, weil sein Name auf einer falschen Liste stand. Er ruft, er sei immer treu gewesen, und das ist wahr.] Du bist als Zeuge geladen. Retten kannst du ihn nicht mehr, das Urteil steht schon fest. Belasten kannst du ihn noch, oder dich.
{wenn nl_beinab}> Das Holzbein haben sie ihm gelassen. Den Stock haben sie ihm abgenommen.
?? Der Vorsitzende brüllt, was du über den Angeklagten weißt. Was sagst du?
{wenn nl_bein | nl_beinab}? „Er ist einmal hundertdreißig Meter mit mir gekrochen. Mehr weiß ich nicht.“ {akte +1, egon.bez +1, stirbt egon hingerichtet, egon_tot} -> stumm
? „Er hat nie etwas gesagt.“ {akte +1, egon.bez +1, stirbt egon hingerichtet, egon_tot} -> stumm
{wenn war.egon_krise}? Was er 1938 gesagt hat, über die Offiziere und Hitler. {egon_verraten #protokoll, schuld +3, stirbt egon hingerichtet, egon_tot, ruf_partei +1} -> stumm
{wenn !war.egon_krise}? Dass er seit Jahren schlecht über Hitler redet. {egon_verraten #protokoll, schuld +3, stirbt egon hingerichtet, egon_tot, ruf_partei +1} -> stumm
:stumm
> Das Urteil fällt nach vierzig Minuten: Tod. Die Rechnung für die Hinrichtung geht an die Familie, mit Porto.
` },
{ id: 'egon_abschied', ort: 'Berlin', zeit: '1943-07..1944-06', wenn: 'egon.da & egon.bez >= 2', t: `
{wenn nl_beinab | nl_egonweg | nl_gefangen}@ salon nacht | egon l +stock | du r
{wenn !nl_beinab & !nl_egonweg & !nl_gefangen}@ salon nacht | egon l nah | du r
> [nl_beinab ? Man hört Egon schon auf der Treppe, einen Schritt aus Leder und einen aus Holz. | [nl_bein | nl_egonweg | nl_gefangen ? Egon hinkt stärker als früher. | Egon ist grau geworden. Früher hat er eine Spur zu lange gelacht, jetzt lacht er gar nicht.]]
egon: Weißt du noch, wie man eine Maschine ohne Startbefehl startet?
? „Das verlernt man nicht.“ {egon.bez +1, wissen +1}
?> Er nickt und sieht auf den Kalender. Seine Handschuhe lässt er bei dir liegen, und er kommt nicht zurück, um sie zu holen.
? „Frag mich nicht, dann muss ich nicht lügen.“ {}
?> „Gut“, sagt er. „Dann frage ich dich nach dem Wetter.“ Darüber redet ihr, bis der Kaffee kalt ist.
` },
{ id: 'nowotny', art: 'fest', zeit: '1944-11-08', bei: 'me', t: `
@ flugplatz | me262 64 44 s150 g-24 | oberst l | du r
> Achmer. General Galland steht am Platz. Ihr fliegt die ersten Düsenjäger der Welt, und ihre Triebwerke halten selten länger als zwanzig Stunden. Major Nowotny startet mit einer, die am Vortag gebrannt hat. Nach zwölf Minuten hört man ihn im Funk, dann hört man ein Triebwerk, dann keines mehr. Er stürzt hinter dem Zaun auf.
?? Der General sieht auf den Zaun, dann zu euch. Was tust du?
? Als Nächster starten. {nowotny ~otto, nerven +2, orden +1}
?> Dein rechtes Triebwerk hält zwölf Minuten, das linke etwas länger. Als du ausrollst, zählt Otto die Schaufeln. Es fehlen drei.
? Dem General sagen, dass die Triebwerke nicht halten. {nowotny ~otto, ruf_truppe +2, wissen +1}
?> Er nickt. Er weiß es. Ein paar Tage später zieht man den ganzen Verband von der Front ab.
` },
{ id: 'agentin', art: 'fest', zeit: '1944-03..1944-10', bei: 'kg200', t: `
@ kabine nacht | frau ml +koffer mantel | fremder l +koffer mantel | du r leder haube
> Drei Passagiere, eine Frau darunter. Im Schein der Bordlampe erkennst du sie: Sie hat früher bei Tiedge an der Schreibmaschine gesessen. Unter ihr soll ein Partisanendorf liegen. Sie soll dort Vertrauen erwerben und dann melden, wo die Leute sind.
?? Du entscheidest, wann das grüne Licht kommt. Wo setzt du sie ab?
? Wo der Punkt auf der Karte ist. {schuld +2, orden +1}
?> Sie springt, ohne dich anzusehen. Vier Wochen später gibt es das Dorf nicht mehr.
? Zwanzig Kilometer daneben, wo niemand ist. Du meldest „Absprung nach Plan“. {agentin #bordbuch, ruf_grund +2, akte +1}
?> Sie springt in einen leeren Wald. Nach elf Tagen meldet sie sich über Funk: keine Partisanen.
` },
{ id: 'vassieux', art: 'fest', zeit: '1944-07-21', bei: 'maq', t: `
@ berg | segler 30 26 s90 g-24 | segler 62 18 s70 g-24 | segler 84 34 s90 g-24 | poilu 26 weit winkt | poilu 38 weit winkt | du r
> Ihr habt hier oben eine Landebahn gebaut und wartet seit Wochen auf die Amerikaner. Die ersten Segler tauchen aus den Wolken, und die Leute winken. Du siehst die Form der Flügel. Du kennst sie, [segel >= 2 ? du hast sie geflogen. | man hat sie dir einmal gezeichnet.] Es sind nicht die Amerikaner. Es sind deutsche Lastensegler, und darin sitzt die SS.
?? In einer halben Minute sind sie unten. Was tust du?
? Die anderen warnen, schreien und mit ihnen ins Unterholz laufen. {vassieux @Vassieux ~marcel, nerven +2, gerettet +1}
?> Einer winkt noch und lacht. Dann laufen sie alle. Drei Tage liegt ihr im Wald, ohne Wasser. Als ihr zurückkommt, ist das Dorf nicht mehr da.
? Stehen bleiben und auf die Segler schießen, bevor die Türen aufgehen. {vassieux @Vassieux ~marcel, nerven +2, ruf_grund +1} -> los
-> ende
:los
% heil 80, wund 12, gefallen 8
:heil
@ ruinen
> Drei Tage im Wald, ohne Wasser. Auf dem Rückweg ist das Dorf nicht mehr da.
-> ende
:wund
@ keller | poilu l haelt | du r wunde muede
{dann verwundet +1}
> Marcel, oder jemand mit seinen Händen, trägt dich in eine Höhle, in der schon dreißig liegen.
-> ende
:gefallen
{dann stirbt held Vercors}
> Auf einer Landebahn, die ihr selbst gebaut habt.
` },
{ id: 'willi_lautsprecher', art: 'fest', zeit: '1944-02..1944-11', bei: 'bao44', t: `
@ front nacht | landser ml hebt barhaupt angst | rotarmist l | du r
> Du stehst mit einem Lautsprecher vor den deutschen Gräben und sagst ihnen, dass der Krieg verloren ist. Eine Stimme von drüben fragt, ob du der Hannes seist, der den Fokker auf den Rücken gelegt habe. Dann kommt lange nichts. Dann kommt einer herüber, die Hände oben, neunzehn Jahre alt, mit einem Brief von einem, der sich nicht getraut hat.
?? Hinter ihm bewegt sich noch etwas im Graben. Was tust du?
? Dem Jungen entgegengehen und ihn an der Hand nehmen. {gerettet +1, ruf_grund +1}
?> Seine Hand ist kalt und voller Lehm. Er fragt, ob er jetzt gefangen ist. Ja, sagst du, und das sei die gute Nachricht.
? Weitersprechen, bis der Strom ausgeht. Vielleicht kommt noch einer. {gerettet +2, nerven +2}
?> Gegen Morgen kommt noch einer, ohne Schuhe. Dann schießt jemand auf den Lautsprecher.
` },
{ id: 'brot', art: 'fest', zeit: '1943-08..1944-11', bei: 'kz44', held: 'alle', t: `
@ lager | haeftling l reicht muede | du r
> Ein Mann aus dem Nachbarblock teilt sein Brot mit dir, genau in der Mitte. Er hat eine Schnur zum Abmessen. Er war Uhrmacher in Łódź.
?? Niemand hier teilt sonst. Was gibst du ihm dafür?
? Deinen Namen. Hier haben alle nur Nummern. {brot_geteilt, ruf_truppe +1}
?> Er spricht ihn zweimal nach, sehr vorsichtig. Dann sagt er dir seinen. Ihr benutzt sie nur, wenn niemand in der Nähe ist.
? Beim nächsten Mal das größere Stück. {brot_geteilt, nerven -1}
?> Er misst nach und schüttelt den Kopf. Genau in der Mitte, zeigt er dir an der Schnur, sonst gilt es nicht.
` },
{ id: 'zoo43', ort: 'Berlin', art: 'folge', zeit: '1943-11-24..1943-12-20', wenn: 'war.schildkroete37 & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Das Reptilienhaus
@ ruinen brand | menge 60 60 s50 | landser 24 weit | du r
> Ende November 1943. Zwei Nächte lang haben sie die Stadt bombardiert, und der Zoo lag mittendrin. Auf dem Kurfürstendamm sind Krokodile gesehen worden, sagt einer an der Haltestelle. Ein anderer sagt, das sage man nach jedem Zoo.
@ ruinen schnee | luedecke43 l nah muede | du r
> Vom Aquarium steht noch die Treppe. Zwischen den Scherben geht ein alter Mann mit einer Schubkarre und sammelt Steine ein, einen nach dem anderen. Auf dem Kopf hat er etwas, das einmal ein Hut war und jetzt eine Scheibe ist.
{wenn luedecke_gesagt}> Es ist Lüdecke. Er hat anderthalb Jahre gesessen und sieht dich lange an. Er weiß, wessen Name in der Urteilsbegründung steht. Er hat sie abschreiben müssen.
{wenn luedecke_gesagt}luedecke43: Sie suchen Sultanine, oder? Mich ja wohl nicht.
{wenn luedecke_offen}> Es ist Lüdecke. Vier Monate Plötzensee haben ihn zwanzig Kilo gekostet, und er hat sie nie wieder zugenommen.
{wenn luedecke_offen}luedecke43: Sie haben nicht zugehört damals. Das war anständig gemeint, glaube ich. Kommen Sie.
{wenn luedecke_gedeckt}> Es ist Lüdecke. Er setzt den Hut ab, um dich zu begrüßen, und dann schnell wieder auf, weil es schneit.
{wenn luedecke_gedeckt}luedecke43: Der Herr Kapitän! Der Direktor hat es übrigens wirklich am Magen. Kommen Sie, sie wird sich freuen. Man sieht es ihr nur nicht an.
@ keller | schildkroete 46 92 s90 | luedecke43 l nah +lampe | du r
> Im Heizungskeller sitzt Sultanine neben einem Kanonenofen und schläft. Über ihr sind drei Stockwerke eingestürzt. Auf dem Panzer hat sie einen weißen Kratzer. Lüdecke hat sie allein hier heruntergebracht, mit einem Brett, einem Seil und Mohrrüben. Es hat elf Stunden gedauert. Der Angriff nur eine halbe.
luedecke43: Neunzehn Kilo Grünzeug braucht sie im Winter jeden Tag. Ich kriege Karten für einen Mann.
?? Er sagt es nicht, um zu betteln. Er rechnet nur. Was tust du?
? Bei der Truppe Kohl besorgen, einen Lastwagen voll. {sultanine_kohl, akte +1, nerven -1}
?> Auf dem Lieferschein steht „Tarnmaterial“. Lüdecke stapelt die Köpfe an der Wand bis unter die Decke. Sultanine macht ein Auge auf, das linke, und du meinst, dass sie dich erkennt.
? Ihm deine Lebensmittelkarten geben. {sultanine_karten, geld -1}
?> Er steckt sie in das Futter vom Hut. „Die Leberwurst behalten Sie aber“, sagt er. „Sie wissen ja.“
? Ihm sagen, dass Menschen auch hungern. {schuld +1}
?> „Ja“, sagt er. „Die können aber weglaufen.“ Dann legt er Kohlen nach. Beim Hinausgehen denkst du darüber nach, wer von euch eigentlich weglaufen kann.
= druck
# Was davon stimmt
> In den Nächten um den 22. November 1943 wurden große Teile des Berliner Zoos zerstört, auch das Aquarium. Von rund viertausend Tieren lebten nach der Schlacht um Berlin noch 91. Sultanine und Lüdecke sind erfunden.
` },
{ id: 'lene_keller', ort: 'Berlin', zeit: '1943-08..1944-12', bei: 'berlin rv wild stab44', held: 'alle', wenn: 'lene.da & held != lene', t: `
@ treppe brand | du ml hinten
> Lene hört die Sirene nicht. Sie hat eine Schnur um das Handgelenk, die durch das Schlüsselloch in den Flur führt. Wenn Alarm ist, zieht jemand daran. Heute zieht niemand, denn der Flur brennt. Du stehst unten auf der Straße.
?? Sie schläft da oben. Was tust du?
? Hinauflaufen. {dresden_hamburg_lene ~lene, lene.bez +3, lene.schuld +2, nerven +1} -> hoch
? Auf die Feuerwehr warten. {schuld +2, stirbt lene Luftangriff, nerven +2} -> warten
:hoch
@ stube brand | lene ml nachthemd | du r
> Sie sitzt angezogen auf dem Bett, die Schnur in der Hand. Sie hat gewusst, dass jemand kommt. Sie hat nur nicht gewusst, dass du es bist.
-> ende
:warten
> Die Feuerwehr kommt um fünf. Da steht das Haus nicht mehr.
` },
{ id: 'schutzbrief', zeit: '1943-07..1944-12', held: 'alle', bei: 'versteck', wenn: 'versteckt >= 1', gew: 1, t: `
@ stube nacht | junge_ l sitzt | du r
> Ein Kohlkopf für drei, eine Kerze für die ganze Laube. Unter den Dielen ist ein Loch, darin schläft am Tag ein Junge, der hier nicht sein darf. Er hat eine Mundharmonika und darf nicht spielen. Er hält sie an die Lippen und bläst nicht hinein.
?? Er hat seit vier Monaten keinen Ton gespielt. Wie hilfst du ihm?
? Ihn spielen lassen, während die Bomben fallen. Da hört es niemand. {gerettet +1, ruf_grund +1, nerven -1}
?> Er spielt ein Kinderlied, während die Flak schießt und die Fensterläden klappern. Du bewegst die Lippen mit.
? Ihm Papier geben, damit er aufschreibt, was er spielen wird. {gerettet +1, wissen +1}
?> Am Ende sind es neunzehn Lieder, der Reihe nach, mit Pausen zum Klatschen.
` },
{ id: 'gasse', art: 'fest', zeit: '1944-08-24..1944-09-10', bei: 'aeu', held: 'alle', t: `
@ strasse | frau ml sitzt traurig | poilu l +schere zorn schieber | ami 72 weit helm | du r
> Paris feiert. In einer Seitenstraße scheren sie einer Frau den Kopf, weil sie einen Deutschen geliebt hat. Sie sagt etwas, immer wieder. Ein amerikanischer Sergeant fragt dich, ob du das übersetzen kannst.
?? Es hören zwanzig Leute zu. Was tust du?
? Es übersetzen: „Sie sagt, er hieß Karl und hatte Heimweh.“ {ruf_truppe +1}
?> Einen Augenblick lang ist es still. Der Sergeant schiebt die Leute auseinander und setzt der Frau seinen Helm auf.
? Dem Mann mit der Schere die Hand auf den Arm legen. {gerettet +1, nerven +1}
?> Er ist so überrascht, dass er aufhört. Sie hat noch auf einer Seite Haare, und sie läuft.
` },
{ id: 'billard', art: 'fest', zeit: '1944-07-21..1944-07-30', bei: 'abh', t: `
@ salon | offizier l salut barhaupt | offizier ml +glas barhaupt | du r
> Seit dem Anschlag auf Hitler grüßt die eine Hälfte des Hauses mit dem Hitlergruß und die andere mit Guten Morgen. Ein Oberst will wissen, zu welchem Tisch du dich setzt.
?? Es ist Frühstück, und alle sehen zu. Zu welchem setzt du dich?
? Zu denen, die Guten Morgen sagen. {ruf_grund +1, ruf_partei -2}
?> Sie rücken zusammen, und einer schiebt dir die Marmelade hin. Am anderen Tisch schreibt jemand deinen Namen in ein Heft, für nach dem Krieg.
? Zu keinem. Du frühstückst im Stehen. {nerven +1}
?> Der Tee ist lauwarm, und beide Tische reden über dich.
` },
{ id: 'rueckzug', art: 'fest', zeit: '1944-01..1944-10', bei: 'ost44', t: `
@ land rauch | lkw 34 74 s60 | soldat 50 weit geht helm | bauer 62 weit geht | pferd 74 84 s70 | rauch 88 60 s60
> Du sollst die Brücke hinter der letzten Kolonne aus der Luft zerstören. Aber auf der Brücke ist noch die letzte Kolonne, und hinter ihr laufen Bauern mit Kühen.
?? Am Horizont stehen schon die russischen Panzer. Was tust du?
? Kreisen und warten, bis alle hinüber sind oder der Sprit knapp wird. {gerettet +1, nerven +1, akte +1}
?> Die letzte Kuh will nicht, ein Soldat schiebt sie. Dann wirfst du und landest mit leerem Tank auf einem Acker. Der Kommandeur schreibt auf, wie lange du gewartet hast.
? Jetzt werfen, wie es im Befehl steht. {schuld +2, nerven +1}
?> Die Brücke fällt beim ersten Mal. Im Bericht steht: Auftrag ausgeführt. Von der Kolonne steht nichts darin.
` },
{ id: 'egon_haft', art: 'still', zeit: '1944-08..1944-11', chance: .7, held: 'alle', wenn: 'egon.lebt & !egon.weg & wahr.egon = verschwoerung & (bei.haft | held != hannes)', dann: 'stirbt egon hingerichtet' },
{ id: 'kind_flak', ort: 'Berlin', zeit: '1943-07..1944-12', held: 'alle', wenn: 'kind2.lebt & held != kind2 & kind2.alter >= 15 & !untergetaucht', t: `
@ kueche nacht +tisch | kind2 ml schlaf | du r
> $kind2 kommt für eine Nacht nach Hause, riecht nach Öl und schläft im Sitzen. [kind2.mann ? Er bedient | Sie bedient] einen Scheinwerfer. Man sucht damit nach Leuten, die so alt sind wie [kind2.mann ? er | sie].
?? Um fünf geht der Zug zurück. Was kannst du tun?
? Die Küchenuhr zurückstellen, damit der Schlaf eine Stunde länger dauert. {kind2.bez +2}
?> $kind2 merkt es an der Kirchturmuhr und sagt nichts. Der Zug hat ohnehin zwei Stunden Verspätung.
? Einen Arzt suchen, der eine Krankheit bescheinigt. {kind2.bez +1, akte +1}
?> Der dritte findet eine Blinddarmreizung. Sie hält zwei Wochen.
` },
{ id: 'brand44', ort: 'Rechlin', art: 'folge', zeit: '1944-01..1944-05', wenn: 'he177_unterschrift & held = hannes & !bei.haft & !bei.fern', t: `
@ buero +schreibtisch | vater44 l nah mantel barhaupt +brief | du r
> Ein Mann im Sonntagsmantel, Tischler aus Celle, hat zwei Tage gebraucht, um bis zu dir vorgelassen zu werden. Auf der Fahrt hat er einen Umschlag auf den Knien gehalten, und jetzt will er ihn nicht loslassen.
vater44: Mein Sohn war Bordfunker auf der He 177. Man hat uns geschrieben: Feindeinwirkung. Sein Kamerad hat uns geschrieben, sie seien noch über dem eigenen Platz gewesen.
> Aus dem Umschlag kommt ein Durchschlag, die Kopie einer Kopie. Der Kamerad muss ihn gestohlen haben. „Dauerleistung zehn Minuten. Ohne Beanstandung.“ Darunter steht deine Unterschrift. Man kann sie gut lesen.
vater44: Ich mache Treppen. Unter jede schreibe ich meinen Namen, unten, wo es keiner sieht. Wenn eine bricht, weiß man, zu wem man gehen muss. Darum bin ich gekommen.
?? Er ist nicht laut geworden. Er wartet. Was sagst du ihm?
? „Sie hat gebrannt. Ich habe es gewusst.“ {brand_gesagt, akte +1, nerven +2, schuld -1}
?> Er faltet das Blatt zusammen, an den alten Kanten. „Das wollte ich hören“, sagt er. „Seine Mutter glaubt, er hätte etwas falsch gemacht.“ An der Tür gibt er dir die Hand. Du hättest lieber gehabt, er hätte es nicht getan.
? „Als ich sie flog, hat sie gehalten.“ {luegen +1, schuld +2}
?> „Zehn Minuten“, sagt er. „Ja. Steht ja da.“ Er sieht sich in deinem Büro um, als suche er etwas, und fährt dann mit der Hand am Türrahmen entlang. „Fichte“, sagt er. „Schlecht verleimt.“
` },
] });
})();

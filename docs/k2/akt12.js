(() => {
'use strict';
/* Akt XII: Letzte Runde, 1945. Zeitraffer-Fassung. */
K2.akt({ nr: 12, titel: 'Letzte Runde', zeit: '1945-01..1945-05', frage: 'Wo befanden Sie sich am 8. Mai 1945?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1945-02-13': ['Auf deinem Zettel mit Stempel steht: [held.fliegt ? eine Kiste Ersatzteile | zwei Koffer mit Akten], von Görlitz nach Leipzig, dringend. Hinter dir ist die Front, um dich herum sind Flüchtlinge. Ein Zug fährt über Dresden, der andere macht den Umweg über Cottbus. Beide sind überfüllt.', 'Welchen nimmst du?'],
},
fakten: {
  bodenplatte: 'Du bist am 1. Januar 1945 mit Schülern über Holland geflogen.', dresden: 'Du warst am 13. Februar 1945 in Dresden.', rammen_verhindert: 'Du hast im April 1945 Achtzehnjährige am Boden gehalten.', rammen_erlaubt: 'Du hast im April 1945 Achtzehnjährige starten lassen.', weisse_fahne: 'Du hast ein Dorf übergeben.', ostsee_gerettet: 'Du hast 1945 Flüchtlinge über die Ostsee geflogen.',
  willi_1945: 'Du hast Willi in den letzten Kriegstagen wiedergetroffen.', achter_mai: 'Du weißt noch, was du am 8. Mai 1945 gegessen hast.', verstecktes_leben: 'Menschen, die bei dir versteckt waren, haben überlebt.', todesmarsch: 'Du bist auf dem Marsch aus einem Lager in den Wald gelaufen.',
},
stationen: {
bod: { n: 'Bodenplatte', zeit: '1945-01..1945-05', ort: 'Fürstenau', bei: 'front2 jagd2 flug soldat', tuer: 'Beim Geschwader bleiben.', ruf: 'Für den Neujahrsmorgen 1945 ist ein letzter großer Angriff geplant. Fast tausend Flugzeuge, halbe Kinder darin.', dann: 'nerven +2', weiter: 'spr sow grab', t: `
@ flugplatz nacht | me109 62 64 s130 boden steht | flieger l angst haube leder | flieger ml angst haube leder | du r
> Silvester ohne Alkohol, das hat es noch nie gegeben. Um drei Uhr früh werdet ihr geweckt. Neunhundert Flugzeuge sollen auf einmal angreifen, die meisten mit Leuten darin, die kaum fliegen gelernt haben.`, weg: `
@ flugplatz rauch | landser l | du mr barhaupt | me109 70 66 s110 boden steht kaputt
> Im Mai 1945 sprengt ihr die letzten Flugzeuge selbst. Es sind mehr Flugzeuge als Leute. Danach sitzt ihr im Gras, und zum ersten Mal seit sechs Jahren hört man Lerchen.
landser: Und jetzt? Am Rathaus hängt ein Anschlag. Alle Soldaten sollen sich bei der Kommandantur melden, wegen der Papiere. Dauert fünf Minuten, steht da.
> Die Kommandantur ist die russische. Die Amerikaner sind einen Tagesmarsch weiter westlich, dort bekommt man auch Papiere und dazu einen Fragebogen: Was haben Sie von 1933 bis heute getan?
{wenn frei.grab}> Du bist siebenundvierzig und sehr müde. Du könntest auch einfach nach Hause gehen und gar niemandem mehr antworten.
?? Wem antwortest du?` },
jv: { n: 'Jagdverband 44', zeit: '1945-01..1945-05', ort: 'München-Riem', bei: 'front2 jagd2 flug soldat', tuer: 'Nach München, zu Gallands Düsenjägern.', ruf: 'Der Verband der alten Leute, die Göring loswerden will. Zum ersten Mal fragt niemand mehr nach Befehlen.', wenn: 'siege >= 5 | orden >= 3 | stn = me', dann: 'orden +1', weiter: 'spr usa sued46', t: `
@ flugplatz | me262 60 60 s170 boden steht | oberst l | du r
> Galland sammelt Leute, die das Fliegen noch können und die Göring loswerden will. Es gibt mehr Ritterkreuze als Kaffeetassen. Ihr startet zwischen Bombentrichtern und fragt euch nicht, wofür.`, weg: `
@ flugplatz | me262 66 70 s150 boden steht brennt | ami l | du mr barhaupt
> Als die amerikanischen Panzer auf den Platz fahren, steckt ihr die Triebwerke in Brand, eins nach dem anderen. Ein Leutnant im Jeep sieht zu, bis das letzte brennt, und bietet dir dann eine Zigarette an.
ami: Schade darum. In Ohio hätten sie gern eins gehabt. Auch jemanden, der es fliegen kann.
> Er meint es ernst. Ein Kamerad hat eine andere Adresse, ein Kloster in Genua, von dort gehen Schiffe nach Argentinien, und keiner fragt. Hier dagegen fragen sie jeden. Ein Bogen mit 131 Fragen liegt schon auf dem Kühler des Jeeps.
?? Wohin nach dem letzten Flug?` },
ostsee: { n: 'Ostsee, letzte Flüge', zeit: '1945-01..1945-05', ort: 'Pillau', bei: 'front2 transport2 flug soldat', tuer: 'An die Ostsee, Flüchtlinge ausfliegen.', ruf: 'Ostpreußen ist abgeschnitten. Am Kai stehen Tausende, und in deine Maschine passen zwanzig.', dann: 'nerven +1', weiter: 'spr sow bruecke zeuge', t: `
@ hafen schnee | see 60 62 s140 boden steht | frau l kopftuch mantel +koffer | kind 26 mantel | alte 38 weit mantel kopftuch | du r
> Ein Flugboot für zwanzig, hundert am Kai. Auf dem Haff fahren Wagen in einer langen Reihe über das Eis, und manchmal ist in der Reihe eine Lücke, und das Eis ist dort dunkel.`, weg: `
@ hafen rauch | frau l muede | du mr | schiff 74 60 s130
> Am 8. Mai 1945 fliegst du zum letzten Mal, mit achtzig Leuten in einer Maschine für zwanzig. Hinter dir legt noch ein Schiff ab. Hinter dem Schiff stehen die, für die keines mehr kommt.
frau: Sie könnten uns drüben gleich dalassen, ja? Irgendwo, wo kein Krieg mehr ist.
> In Schleswig-Holstein sitzen die Engländer und verteilen Fragebögen. Du könntest auch noch einmal umkehren. Die Russen sind schon im Hafen, sie registrieren alle, die dort geblieben sind. Dort drüben sind noch Leute, die auf dich warten.
{wenn frei.zeuge}> Ein Engländer hat dich gefragt, was du über die Schiffe weißt, die im Januar gesunken sind, und über alles davor. Er hat gesagt, in Nürnberg werde man Zeugen brauchen.
> Oder du gehst nach Berlin, wo es im Augenblick gar nichts gibt. Nicht einmal Fragen.
?? Wohin nach dem letzten Flug?` },
berl: { n: 'Berlin zu Fuß', zeit: '1945-01..1945-05', ort: 'Berlin', bei: 'berlin zufuss', tuer: '[bei.berlin ? In Berlin bleiben, zwischen den Trümmern. | Zu Fuß nach Berlin, in die Trümmer.]', ruf: 'Dort kämpfen jetzt Jungen und Großväter. Es ist die Stadt, in der du zu Hause bist.', dann: 'nerven +2', weiter: 'sow spr ddr grab', erbe: 'spr ddr grab', einstieg: 1, t: `
@ keller | frau l kopftuch +koffer | du r +lampe
> Die Keller sind verbunden, durch Löcher in den Brandmauern. Man kann von der Kantstraße bis zum Savignyplatz gehen, ohne den Himmel zu sehen. Dort oben ist nur Rauch.`, weg: `
@ ruinen rauch | rotarmist l | du mr | frau r weit
> Am 2. Mai 1945 hört das Schießen auf, mitten in einem Satz. Aus den Kellern kommen Leute und blinzeln. Auf der Straße steht eine russische Feldküche, und davor eine Schlange, als wäre nie etwas gewesen.
{wenn frei.sow & held = hannes}rotarmist: Du Soldat? Kommandantur. Registrieren. Fünf Minuten!
{wenn frei.sow & held = hannes}> Er sagt es freundlich. An der Tür der Kommandantur gehen seit heute Morgen Männer hinein. Du stehst eine Stunde davor und hast noch keinen herauskommen sehen.
> In Johannisthal, bei den Russen, suchen sie schon Leute, die die Hallen aufräumen. Im Westen der Stadt sollen bald die Amerikaner einziehen, und die bringen einen Bogen mit 131 Fragen mit.
{wenn frei.grab & held = hannes}> Und du bist müde wie noch nie. Sollen andere aufschreiben, wer du warst.
{wenn frei.grab & held != hannes}> Und auf dem Friedhof, auf dem Hannes liegt, ist kein Stein umgefallen. Du hast nachgesehen, noch bevor du Wasser geholt hast.
?? Wo fängst du an?` },
fahn: { n: 'Weiße Fahne', zeit: '1945-02..1945-05', ort: 'Mecklenburg', bei: 'zufuss', tuer: 'Sich in ein Dorf in Mecklenburg durchschlagen.', ruf: 'Desertion, darauf steht der Tod. In dem Dorf haben alle ein weißes Laken bereitgelegt und warten.', dann: 'nerven +1', weiter: 'spr zeuge bruecke sow', t: `
@ dorf | pimpf ml verschraenkt helm | alter_ l weit | frau 62 weit kopftuch | du r
> Ein Dorf mit einer Kirche, zwei Panzersperren und einem Kommandanten von sechzehn Jahren. Alle haben ein Bettlaken bereitgelegt. Niemand hängt es als Erster hinaus.`, weg: `
@ dorf | alter_ l | du mr | kind r weit
> Zwei Tage lang hängen Laken an allen Häusern, dann kommen amerikanische Panzer. Einer der Fahrer sagt, dass sie bald wieder abziehen. Das Dorf gehört dann den Russen, so ist es ausgemacht. Die sitzen schon auf der anderen Seite des Sees.
alter_: Alle ehemaligen Offiziere sollen sich bei den Russen melden, morgen um acht. Nur für die Papiere, sagen sie. Mein Sohn hat das letztes Mal auch geglaubt.
> Der Zug nach Westen fährt heute Nacht noch. In der britischen Zone gibt es Lebensmittelkarten gegen einen Fragebogen, 131 Fragen. Berlin liegt dazwischen, und dort gibt es nichts als Steine.
{wenn frei.zeuge}> In deinem Rucksack sind noch Papiere, die du nicht verbrannt hast. In Nürnberg, sagt das Radio, wollen sie die Schuldigen anklagen und suchen Leute, die etwas wissen.
?? Was machst du heute Nacht?` },
gef45: { n: 'Gefangen', zeit: '1945-01..1945-05', ort: 'Remagen', bei: 'haft', tuer: '[stn = abh ? Mit den Engländern an den Rhein. | An den Rhein und sich ergeben.]', ruf: '[stn = abh ? Dort warten Hunderttausende deutsche Gefangene, und jemand muss übersetzen. | Ein weißes Taschentuch, die Hände oben, und auf der anderen Seite stehen Amerikaner.]', dann: 'nerven +1', weiter: 'spr engl usa', t: `
@ lager regen | ami l +buch | du mr | landser r weit
{wenn kam.abh}> Du kommst als Dolmetscher und schläfst trotzdem auf derselben Wiese. Papiere für einen wie dich gibt es nicht.
> Eine Wiese am Rhein, Regen, hunderttausend Mann ohne Zelt. Man gräbt sich mit der Konservendose ein Loch. Ein amerikanischer Leutnant mit Wiener Akzent fragt nach deinem Beruf. Er ist 1938 aus Wien geflohen, das sagt er nicht, das hörst du.`, weg: `
@ lager +tisch | ami l +buch | du mr barhaupt
> Im Mai 1945 sitzt der Leutnant mit dem Wiener Akzent an einem Klapptisch und entlässt einen nach dem anderen. Als du an der Reihe bist, legt er den Stift hin.
ami: Flieger und Techniker. Für Sie habe ich drei Zettel. Entlassung nach Hause, mit Fragebogen. Erntehelfer in England, die sind knapp. Oder Ohio. Unsere Luftwaffe sammelt Leute wie Schmetterlinge.
> Er schiebt sie nebeneinander, sehr gerade, wie einer, der früher Beamter werden wollte.
?? Welchen Zettel nimmst du?` },
heim45: { n: 'Heimkehr in fremder Uniform', zeit: '1945-01..1945-05', ort: 'Aachen', bei: 'befreier', tuer: 'Über die Grenze nach Deutschland.', ruf: 'In der Uniform der Sieger kommst du nach Hause. Vor dir weht an jedem Haus ein weißes Laken.', dann: 'wissen +2', weiter: 'bruecke engl zeuge', t: `
@ ruinen | frau ml kopftuch hebt | du r
> Am ersten deutschen Haus hängt ein Laken. Eine Frau sagt dir, sie habe von nichts gewusst. Du hast sie nicht gefragt.`, weg: `
@ strasse | englaender l +brief | du mr | frau r weit
> Am 8. Mai 1945 trinken sie im Kasino auf dich, weil du der einzige Deutsche im Raum bist und trotzdem gewonnen hast. Du gehst früh hinaus. Auf der anderen Straßenseite sieht eine Frau erst auf die Uniform und dann in dein Gesicht.
englaender: Ihr Vertrag ist zu Ende, die Einbürgerung wäre eine Formsache. In Kent sucht jemand einen Verwalter. Oder wollen Sie wirklich hierbleiben?
> Berlin wäre hier. Es soll dort keine Straße mehr geben, die man wiedererkennt.
{wenn frei.zeuge}englaender: Oder Nürnberg. Da stellen wir die Herren vor Gericht. Wir brauchen Leute, die gesehen haben, was war. Und die Sprache können, in der es befohlen wurde.
?? Wo gehörst du hin?` },
bef: { n: 'Befreit', zeit: '1945-01..1945-05', ort: 'Berlin', bei: 'befreit', tuer: '[bei.kz ? Durchhalten, bis jemand das Tor aufmacht. | Stillhalten, bis das Schießen aufhört.]', ruf: '[bei.kz ? Nachts hört man die Front. Manche wetten ihr Brot darauf, wer zuerst da ist, die Russen oder die Amerikaner. | Die Front kommt jeden Tag näher. Wer jetzt noch entdeckt wird, wird erschossen.]', dann: 'nerven +1', weiter: 'zeuge usa ddr bruecke', erbe: 'zeuge usa ddr', einstieg: 1, t: `
@ ruinen | rotarmist l +gewehr | du mr
> [untergetaucht ? Ein sowjetischer Soldat mit Ohrenklappen steht in der Laube und zielt auf dich. Du sagst deinen Namen, den richtigen, zum ersten Mal seit einem Jahr. | [kam.maq ? Du bist noch vor den Panzern in Berlin. Zehn Wochen lang sitzt ihr zu dritt in einem Keller, dann geht die Tür auf, und ein sowjetischer Soldat zielt auf euch. Du hebst die Hände und den Pass, den falschen. | Das Tor steht offen, und keiner geht hinaus. Ein Panzer hält davor. Der Mann darin nimmt die Mütze ab.]]`, weg: `
@ amt +tisch | dame l +buch | du mr
> Im Mai 1945 gibt es eine Stelle für Leute wie dich, ein Zimmer mit einem Tisch und einer Karteikarte. „Opfer des Faschismus“, das ist jetzt eine Berufsbezeichnung. Man bekommt dafür die größere Brotkarte.
dame: Wohin möchten Sie? Ich muss etwas eintragen. In Johannisthal gibt es Arbeit, unter den Russen. Im Westen gibt es bald Amerikaner. Mancher will auch nur ganz weit weg.
> Weit weg wäre Amerika. Dort nimmt eine Hilfsorganisation Leute auf, wenn jemand für sie bürgt.
{wenn frei.zeuge}dame: Und dann ist da noch das Gericht in Nürnberg. Die suchen Zeugen. Aber ich verstehe, wenn Sie nicht darüber reden möchten.
?? Was soll sie eintragen?` },
hing: { n: 'Standgericht', zeit: '1945-01..1945-05-02', ort: 'Berlin', bei: 'haft berlin', fall: 'akte >= 5 | juli20 | stn = kz44', chance: .4, dann: 'nerven +4', weiter: 'grab zeuge', erbe: 'zeuge', t: `
@ treppe nacht | wache l +lampe | kriminaler ml | du r
{wenn juli20}> Dein Name stand auf einer Liste, die im Futter eines Mantels steckte. Der Mantel gehörte einem, der seit dem 20. Juli nicht mehr lebt. Sie haben ein halbes Jahr gebraucht, um ihn aufzutrennen.
{wenn kam.vers44 & !juli20}> Die Streife klopft nicht an die Laube, sie tritt sie ein. Einer hält deine Hände ins Licht und sagt: [held.mann ? Der | Die] ist nicht tot.
{wenn kam.kz44 & !juli20}> Man holt dich aus dem Stollen und fährt dich nach Berlin. Irgendein Prozess braucht noch einen Angeklagten mehr.
{wenn kam.stab44 & !juli20}> Jemand im Stab hat deine Papiere gelesen, alle auf einmal, von vorn bis hinten. Danach war es keine Frage mehr, nur noch ein Datum.
@ zelle nacht | wache l weit +lampe | du mr
> Lehrter Straße, Zellentrakt. Nachts holen sie welche. Sie rufen die Namen falsch aus, und jeder überlegt, ob er gemeint ist.`, weg: `
@ treppe rauch | haeftling l | du mr
> In der letzten Aprilwoche 1945 geht eine Wache nach der anderen nach Hause. Am Morgen des 25. steht deine Zellentür offen. Auf dem Gang liegt ein Schlüsselbund, und keiner traut sich, ihn aufzuheben.
haeftling: Die von heute Nacht haben sie noch erschossen, drüben auf dem Trümmergrundstück. Ich habe die Namen aufgeschrieben. Jemand muss das irgendwann sagen, vor einem Gericht.
{wenn frei.grab}> Du hältst dich am Geländer fest. Du willst nichts mehr sagen und nichts mehr hören. Du willst nur in einen Garten.
?? Trägst du die Namen weiter?` },
tribo: { n: 'Zurück mit der Roten Armee', zeit: '1945-01..1945-05', ort: 'Küstrin', bei: 'osten politik', tuer: 'Mit der Roten Armee nach Westen.', ruf: 'Als Dolmetscher für einen Major. Es ist der einzige Weg nach Hause, den du hast.', dann: 'wissen +1', weiter: 'ddr spr zeuge', t: `
@ land | panzer 70 86 s110 | rotarmist l offizier schirm | du r
> Du übersetzt für einen Major, der Heine auswendig kann. In den Dörfern verstecken sich die Frauen vor den Soldaten, mit denen du kommst. Der Major sieht es und sieht weg. Du kennst das von der anderen Seite.`, weg: `
@ dorf abend | russe l | du mr | frau r fern
> Am 9. Mai 1945 schießt die ganze Division in die Luft. Der Major hat eine Flasche und zwei Gläser mitgebracht und sagt dir das Ende eines Gedichts von Heine auf, das du nicht kanntest.
russe: Wir bauen hier einen neuen Staat. Es gibt Posten für Leute, die auf der richtigen Seite waren. Johannisthal liegt bei uns, das ist doch Ihre Gegend?
> Im Westen der Stadt nennen sie einen wie dich Verräter. Dort müsstest du einen Fragebogen ausfüllen, und auf keine der 131 Fragen passt, was du getan hast.
{wenn frei.zeuge}russe: Oder Nürnberg. Wir schicken auch Zeugen. Sie würden sagen, was Sie gesehen haben. Alles, was die Deutschen getan haben. Nur das.
?? Wo steigst du aus?` },
},
szenen: [
{ id: 'bodenplatte', art: 'fest', zeit: '1945-01-02', bei: 'bod', t: `
@ land schnee | me109 30 24 s90 g-24 | me109 62 38 s140 g-24 | flak 84 88 s70
> Am Neujahrsmorgen seid ihr in Baumhöhe nach Holland geflogen, um die feindlichen Flugzeuge am Boden zu zerstören. Die eigene Flak wusste von nichts und schoss gut. Hinter dir waren elf Schüler. Gelandet bist du mit vier.
?? Morgen soll wieder geflogen werden. Was tust du heute Abend?
? Den sieben Müttern schreiben. {bodenplatte @Holland, nerven +2, ruf_truppe +1}
?> Du schreibst siebenmal, dass es schnell ging. Beim vierten Brief glaubst du es nicht mehr.
? Den vieren zeigen, wie man einen Motorschaden hat und am Boden bleibt. {bodenplatte @Holland, gerettet +2, akte +1}
?> Am nächsten Morgen springt bei vieren der Motor nicht an. Der Kommandeur sieht dich an und sagt, das müsse am Frost liegen.
` },
{ id: 'dresden', ort: 'Dresden', art: 'tag', zeit: '1945-02-13', bei: 'berl ostsee', wahl: 'In Dresden umsteigen. Dort war noch nie etwas.', held: 'alle', t: `
@ strasse nacht | kind ml froh | kind 40 froh | du r
> Faschingsdienstag, Kinder mit Papphüten. Um 22.13 Uhr fällt das erste Licht, eine grüne Leuchtbombe. Auf dem Flugplatz draußen sitzen Nachtjäger angeschnallt und warten auf einen Startbefehl, der nicht kommt.
?? [held = lene ? Alle rennen. | Die Sirenen heulen.] Wohin läufst du?
? In den nächsten Keller, wie alle. {dresden @Dresden, nerven +3}
?> Um halb zwei kommen sie ein zweites Mal. Gegen Morgen schlagt ihr die Wand zum Nachbarkeller ein und kommt drei Häuser weiter heraus. Viele andere kommen nicht heraus.
? Hinunter zur Elbe, auf die offenen Wiesen. {dresden @Dresden, nerven +3, gerettet +1}
?> Das Gras ist nass und kalt, und das rettet euch. Um halb zwei kommen sie ein zweites Mal. Am Morgen fällt Asche, dazwischen ganze Buchseiten.
` },
{ id: 'dresden_nicht', ort: 'Vor Leipzig', art: 'tag', zeit: '1945-02-13', bei: 'berl ostsee', wahl: 'Den Zug über Leipzig nehmen.', held: 'alle', t: `
@ zug nacht | du l nah seite | herr r zu
> Kurz vor Leipzig ist der Himmel im Südosten rot, obwohl die Sonne seit fünf Stunden fort ist. Dort liegt Dresden. Im Abteil redet jemand über Kaninchen.
?? In dem anderen Zug hättest du jetzt gesessen. Was tust du?
? Aus dem Fenster sehen, bis es nicht mehr zu sehen ist. {wissen +1}
?> Es verschwindet erst, als der Zug in eine Kurve geht. Ein Sonnenuntergang, sagt einer im Abteil. Niemand widerspricht.
? Die Augen zumachen und schlafen. {}
?> Es ist auch hinter den Lidern rot.
` },
{ id: 'rammen', art: 'fest', zeit: '1945-04-05..1945-04-07', bei: 'bod jv', t: `
@ klasse | pimpf l froh leder haube | pimpf 30 ernst leder haube | pimpf 43 angst leder haube | du r
> Freiwillige für einen Sondereinsatz, achtzehn Jahre alt, rosige Ohren. Sie sollen Bomber rammen und danach aussteigen, wenn es geht. Man bittet dich, ihnen vorher etwas Aufmunterndes zu sagen.
?? Zwanzig Gesichter sehen dich an. Was sagst du?
? „Eure Zündkerzen sind heute alle feucht. Ich habe nachgesehen.“ {rammen_verhindert ~otto, gerettet +3, akte +2, ruf_truppe +2}
?> Es bleibt ganz still. Dann fängt der Erste an zu grinsen. Man droht dir mit dem Kriegsgericht, aber drei Tage später ist die Front da, und keiner fragt mehr nach Kerzen.
? Das Aufmunternde. {rammen_erlaubt, schuld +3}
?> Sie stehen sehr gerade. Am Nachmittag kommen elf zurück.
` },
{ id: 'ostsee_flug', art: 'fest', zeit: '1945-02..1945-04', bei: 'ostsee', t: `
@ hafen schnee | kind l mantel angst | kind 24 mantel | schwester 36 | herr 55 mantel homburg +koffer | [riga_kolonne & held = hannes ? handwagen 70 60 s50 | koffer 70 60 s50] | du r
> Mit dem Flugboot holst du Menschen aus dem Kessel über die Ostsee. Zwanzig Kinder aus einem Heim, eine Schwester und ein Mann mit goldenem Parteiabzeichen, der zuerst einsteigt. Das Boot liegt schon bis zu den Fenstern im Wasser. Es ist einer zu viel.
{wenn riga_kolonne & held = hannes}> Am Kai steht ein Handwagen quer, mit Bettzeug darauf und einer Küchenuhr. Es ist nicht derselbe. Riga ist sechsundzwanzig Jahre her.
?? Am Ufer schlagen Granaten ein. Was tust du?
? Den Mann mit dem Abzeichen wieder hinauswerfen. {ostsee_gerettet ~martha, gerettet +4, akte +1, ruf_truppe +1} -> flug
? Alle mitnehmen und hoffen, dass es abhebt. {ostsee_gerettet ~martha, gerettet +4, nerven +2} -> schwer
:schwer
% flug 84, wrack 16
:wrack
{dann verwundet +1, schuld +1}
> Eine Welle zu viel. Ihr treibt vier Stunden, bis ein Minensucher kommt. Du zählst am Ende noch einmal und noch einmal.
-> ende
:flug
@ meer schnee | see 56 44 s170 g-24
> Bei der dritten Welle löst sie sich vom Wasser. Ein Kind fragt, ob das schon der Himmel sei.
` },
{ id: 'laken', art: 'fest', zeit: '1945-04-20..1945-05-05', bei: 'fahn bod jv berl', t: `
@ dorf | auto 40 88 s110 | ss l | pimpf 58 weit angst | du r
{wenn stn = bod}> Der Rest der Staffel ist nach Norden ausgewichen, von Wiese zu Wiese, bis das Benzin alle war. Jetzt liegt ihr in einem Dorf in Holstein, Flieger ohne Flugzeuge.
{wenn stn = jv}> Der Verband ist nach Salzburg verlegt worden. Du bist mit zwei Warten und einem Lastwagen ohne Reifen zurückgeblieben, in einem Dorf in Oberbayern.
{wenn stn = berl}> Der Volkssturm hat euch nach Marienfelde geschickt, ganz im Süden. Das gehört seit fünfundzwanzig Jahren zu Berlin und ist immer noch ein Dorf.
> Auf der Chaussee stehen feindliche Panzer. Sehen sie bis vier Uhr ein weißes Laken, schießen sie nicht. Von der anderen Seite kommt ein Wagen mit einem Standgericht, drei Mann und ein Strick, für jeden, der eines heraushängt. Es ist zehn vor vier.
?? In zehn Minuten schießen die einen, und die anderen sind gleich da. Was tust du?
{wenn !tuch}? Das Laken selbst hinaushängen, am Kirchturm. {weisse_fahne ~willi, gerettet +3, nerven +1} -> los
{wenn tuch}? Kein Laken. Das graue Tuch aus dem April 1917 hinaushängen, am Kirchturm. {weisse_fahne ~willi, gerettet +3, nerven -1} -> los
{wenn tuch}?> Es war einmal weiß, und es ist voller Löcher. Du hast es achtundzwanzig Jahre lang mitgenommen, von einem Koffer in den nächsten, und nie gewusst, wozu.
? Dem Wagen entgegengehen und das Standgericht in das falsche Dorf schicken. {weisse_fahne, gerettet +2, schuld +1}
?> „Links“, sagst du, „immer links.“ Um vier hängt hier aus jedem Fenster ein Laken. Aus dem falschen Dorf hoffentlich keines.
-> ende
:los
% heil 82, wund 10, gefallen 8
:heil
> Das Standgericht kommt vier Minuten zu spät. Der Kommandant von sechzehn weint und bekommt einen Apfel.
-> ende
:wund
{dann verwundet +1}
> Einer schießt noch, aus dem Fahren. Es ist die letzte Kugel in diesem Dorf.
-> ende
:gefallen
{dann stirbt held Standgericht}
> Das Laken hängt. Es hängt noch, als die Panzer kommen.
` },
{ id: 'willi_45', ort: 'Berlin', art: 'fest', zeit: '1945-04-23..1945-05-01', bei: 'berlin zufuss', wenn: 'willi.lebt & willi.weg != keine & willi.kennt & !bei.haft', gew: 2, rolle: { alt: 'willi' }, t: `
@ keller | alt ml sitzt muede | du r
> [willi.weg = braun ? In einem Keller sitzt ein Volkssturmmann mit einer Armbinde und einem Fahrrad ohne Reifen. | In einem Keller sitzt ein Mann mit einer roten Armbinde, noch feucht von der Farbe.] Er teilt drei Zigaretten in sechs Teile. Es ist Willi.
{wenn willi_geholt | gewarnt34}alt: Du hast mich mal aus einem Haus geholt. Jetzt zeig ich dir eins, wo keiner drin sucht.
{wenn willi_gelassen}alt: Bis achtzig hast du gewartet. Ich hab mitgezählt.
?? Draußen kämpfen sie um jede Straße. Was gibst du Willi, was nimmst du von ihm?
? Du nimmst eine halbe Zigarette und setzt dich zu ihm. {willi_1945 ~willi, willi.bez +1}
?> Ihr raucht sie, bis sie an den Fingern brennt. „Weißt du noch, der Zaun in Johannisthal“, sagt er, und mehr braucht ihr nicht.
? Du gibst ihm deinen Mantel. Mit der Binde am Arm erschießen ihn die einen oder die anderen. {willi_1945 ~willi, willi.bez +2, willi.schuld +1}
?> Er ist ihm zu lang. Er krempelt die Ärmel hoch, lässt dir die Zigaretten da, alle sechs Teile, und geht durch den Hinterausgang.
` },
{ id: 'keller', art: 'fest', zeit: '1945-04-22..1945-05-02', bei: 'berl', held: 'alle', t: `
@ keller | frau l sitzt kopftuch | alte 34 weit sitzt | du r
> Von Haus zu Haus. In einem Keller backt jemand Brot. Im nächsten hängen zwei Soldaten an der Heizung, mit Schildern um den Hals: Feigling. Im dritten [kasulke.lebt & kasulke.kennt ? sitzt Frau Kasulke auf ihrem Koffer und sagt: „Sie schon wieder.“ | sitzt eine Frau auf ihrem Koffer und wartet auf die U-Bahn.]
?? Die Schilder hat die eigene Seite geschrieben, und sie ist noch in der Nähe. Was tust du?
? Hier unten bleiben und helfen, das Wasser zu tragen. {gerettet +1, nerven +1} -> los
?> Zwölfmal gehst du zur Pumpe und zwölfmal zurück. Dazwischen zählst du die Einschläge.
? Weiter, von Keller zu Keller, bis zur eigenen Haustür. {nerven +1} -> los
?> Du steigst durch Löcher in den Wänden, über Betten, Kohlen und Leute, die nicht aufsehen.
:los
% heil 86, wund 8, gefallen 6
:heil
> Als du deine Haustür wiedersiehst, steht sie noch. Nur das Haus darum herum hat sich verändert.
-> ende
:wund
{dann verwundet +1}
> Ein Splitter, so groß wie ein Fingernagel. Er bleibt drin, dein Leben lang.
-> ende
:gefallen
{dann stirbt held Berlin}
> Auf dem Weg über einen Hof, zwanzig Schritte vor dem nächsten Keller.
` },
{ id: 'versteck_ende', art: 'fest', zeit: '1945-05-02..1945-05-08', bei: 'berlin befreit', held: 'alle', wenn: 'versteckt >= 1', t: `
@ treppe | fremder ml seite muede | du r
> Der Krieg ist hier vorbei. [held = hannes & (kam.kz44 | kam.lag43 | kam.hing) ? Als sie dich geholt haben, hat ein anderer aus dem Haus den Schlüssel genommen und weitergemacht. Wer es war, erfährst du erst heute. | ]Einer von denen, die ihr versteckt habt, geht zum ersten Mal seit [versteck.jahre >= 3 ? vier | zwei] Jahren bei Tag die Treppe hinunter. Laut, mit Schuhen. Unten bleibt er stehen und kommt wieder herauf, weil es so hell ist.
?? Unten steht die Haustür offen. Was tust du?
? Mit hinuntergehen. {verstecktes_leben ~kasulke, nerven -2}
?> In der Haustür bleibt ihr beide stehen. Dann geht er den ersten Schritt, und nach zehn Metern zieht er die Jacke aus, so warm ist es.
? Am Fenster stehen bleiben und zusehen. {verstecktes_leben ~kasulke, nerven -1}
?> Er geht bis zur Ecke und wieder zurück. Beim dritten Mal geht er um die Ecke.
` },
{ id: 'marsch', ort: 'Auf dem Marsch', art: 'fest', zeit: '1945-04-10..1945-04-28', bei: 'bef', held: 'alle', wenn: '!untergetaucht & (war.brot | akte >= 5)', t: `
@ wald schnee | haeftling 18 weit geht | haeftling 30 weit geht muede | haeftling 42 weit geht | ss 74 weit helm +gewehr | du r nah
> Vor der Befreiung kam der Marsch. Die SS räumt das Lager und treibt euch vor der Front her, zu fünft in der Reihe, in Holzschuhen. Wer stehen bleibt, wird erschossen. An einer Kurve steht der Wald drei Schritte neben der Straße, und der Posten sieht gerade nach vorn. Neben dir geht [war.brot ? der | ein] Uhrmacher aus Łódź. Allein kann er nicht mehr.
?? Drei Schritte, dann wärst du zwischen den Bäumen. Was tust du?
? Die drei Schritte. {todesmarsch, nerven +2}
?> Ein Schuss fällt, aber da liegst du schon. Im selben Augenblick ist der Uhrmacher gestolpert, und alle haben zu ihm gesehen. Du weißt bis heute nicht, ob das ein Versehen war.
? Den Uhrmacher stützen und weitergehen. {gerettet +1, nerven +2, ruf_truppe +1}
?> Er zählt eure Schritte mit den Lippen, wie Sekunden. Am dritten Morgen ist der Posten fort, und auf der Straße stehen Panzer mit einem Stern, dem richtigen.
` },
{ id: 'wiese', art: 'fest', zeit: '1945-04-18..1945-05-06', bei: 'gef45', t: `
@ lager regen | landser ml kniet weit | du r nah muede
> Es regnet den neunten Tag. Neben dir gräbt ein Junge. Er hat einen Pilotenschein und ist noch nie allein geflogen. Er will wissen, ob du auch Angst hattest, damals, am Anfang.
?? Was sagst du ihm?
? „Jedes Mal.“ {ruf_truppe +1, nerven -1}
?> „Gut“, sagt er und gräbt weiter. Nach einer Weile sagt er: „Dann hätte ich es gekonnt.“
? Nichts. Du leihst ihm deine Konservendose, damit gräbt es sich leichter. {ruf_truppe +1}
?> Am Abend sitzt er bis zu den Schultern in der Erde und lacht zum ersten Mal, weil es dort nicht zieht.
` },
{ id: 'laken_aachen', art: 'fest', zeit: '1945-02..1945-04', bei: 'heim45', held: 'alle', t: `
@ amt | herr l barhaupt angst | du r
> Du sollst ein Rathaus räumen. Im Vorzimmer hängt an der Wand ein helles Rechteck, wo Hitlers Bild war, am Boden liegt noch der Rahmen, und der Bürgermeister sagt, er sei eigentlich Organist und nie dafür gewesen.
?? Draußen warten die Leute darauf, wer hier jetzt etwas zu sagen hat. Was machst du mit ihm?
? Du gehst mit ihm in die Kirche und lässt ihn spielen. {wissen +1}
?> Er spielt Bach, im Mantel, denn das Dach fehlt. Nach und nach kommen Leute herein und setzen sich. Bürgermeister wird ein anderer.
? Du drückst ihm den leeren Rahmen in die Hand und zeigst zur Tür. {ruf_grund +1}
?> Er hält ihn vor sich wie ein Fenster. Draußen wartet schon der Nächste, der nie dafür gewesen ist.
` },
{ id: 'major', art: 'fest', zeit: '1945-02..1945-04', bei: 'tribo', t: `
@ kueche +tisch | rotarmist l offizier schirm sitzt | du r
> In einem Gutshaus steht noch das Kaffeegeschirr auf dem Tisch, sieben Gedecke. Der Major setzt sich, gießt kalten Kaffee ein und sagt Heine auf, auf Deutsch: „Ich weiß nicht, was soll es bedeuten.“ Aus dem Stall schreit eine Frau.
?? Er ist dein Vorgesetzter. Was tust du?
? Hinausgehen und dich vor die Stalltür stellen. {gerettet +1, nerven +1, akte +1}
?> Die Tür geht auf, und zwei Soldaten kommen heraus, ohne dich anzusehen. Die Frau bleibt drin. Du bleibst davor stehen, bis es hell wird.
? Den Major ansehen, bis er hinausgeht. {gerettet +1}
?> Er stellt die Tasse genau auf ihren Ring. Dann geht er hinaus, sagt ein einziges Wort, und es wird still.
? Den Kaffee trinken und so tun, als hörtest du nichts. {schuld +2}
?> Er kann alle sechs Strophen.
` },
{ id: 'achter_mai', art: 'fest', zeit: '1945-05-08', held: 'alle', t: `
@ land | du ml nah zu
> Der Krieg ist aus. Es ist ein Dienstag, und es ist warm. [bei.haft ? Im Lager klopfen welche mit Löffeln auf Dosen. | [bei.befreier ? In der Messe singen sie, und du bestellst nur Tee. | [held = lene ? Irgendwo hat jemand ein Grammophon ins Fenster gestellt, und die Leute wippen mit den Füßen. | Irgendwo spielt ein Grammophon eine Platte, die einen Sprung hat.]]] [held = lene ? Zum ersten Mal läuft der Schatten eines Flugzeugs über die Straße, und keiner sieht nach oben. | Zum ersten Mal hörst du ein Flugzeug und siehst nicht nach oben.]
?? Es ist drei Uhr nachmittags, und niemand schießt. Was tust du mit dem ersten Tag?
? Etwas essen. {achter_mai}
?> Es ist Brot. Du kaust es so langsam, dass es süß wird.
? Schlafen. {nerven -1}
?> Du schläfst vierzehn Stunden. Nichts weckt dich, und davon wachst du auf.
` },
] });
})();

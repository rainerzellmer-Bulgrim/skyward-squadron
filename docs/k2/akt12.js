(() => {
'use strict';
/* Akt XII: Letzte Runde, 1945. Zeitraffer-Fassung. */
K2.akt({ nr: 12, titel: 'Letzte Runde', zeit: '1945-01..1945-05', frage: 'Wo befanden Sie sich am 8. Mai 1945?',
fakten: {
  bodenplatte: 'Du bist am 1. Januar 1945 mit Schülern über Holland geflogen.', dresden: 'Du warst am 13. Februar 1945 in Dresden.', rammen_verhindert: 'Du hast im April 1945 Achtzehnjährige am Boden gehalten.', rammen_erlaubt: 'Du hast im April 1945 Achtzehnjährige starten lassen.', weisse_fahne: 'Du hast ein Dorf übergeben.', ostsee_gerettet: 'Du hast 1945 Flüchtlinge über die Ostsee geflogen.',
  willi_1945: 'Du hast Willi in den letzten Kriegstagen wiedergetroffen.', achter_mai: 'Du weißt noch, was du am 8. Mai 1945 gegessen hast.', verstecktes_leben: 'Menschen, die bei dir versteckt waren, haben überlebt.', todesmarsch: 'Du bist auf dem Marsch aus einem Lager in den Wald gelaufen.',
},
stationen: {
bod: { n: 'Bodenplatte', zeit: '1945-01..1945-05', ort: 'Fürstenau', bei: 'front2 jagd2 flug soldat', tuer: 'Beim Geschwader bleiben.', dann: 'nerven +2', weiter: 'spr sow grab', t: `
@ flugplatz nacht | me109 62 64 s130 boden steht | flieger l angst haube leder | flieger ml angst haube leder | du r
> Silvester ohne Alkohol, das hat es noch nie gegeben. Um drei Uhr früh werdet ihr geweckt. Neunhundert Flugzeuge sollen auf einmal angreifen, die meisten mit Leuten darin, die kaum fliegen gelernt haben.` },
jv: { n: 'Jagdverband 44', zeit: '1945-01..1945-05', ort: 'München-Riem', bei: 'front2 jagd2 flug soldat', tuer: 'Zum letzten Verband, den man sich aussuchen kann.', wenn: 'siege >= 5 | orden >= 3 | stn = me', dann: 'orden +1', weiter: 'spr usa sued46', t: `
@ flugplatz | me262 60 60 s170 boden steht | oberst l | du r
> Galland sammelt Leute, die das Fliegen noch können und die Göring loswerden will. Es gibt mehr Ritterkreuze als Kaffeetassen. Ihr startet zwischen Bombentrichtern und fragt euch nicht, wofür.` },
ostsee: { n: 'Ostsee, letzte Flüge', zeit: '1945-01..1945-05', ort: 'Pillau', bei: 'front2 transport2 flug soldat', tuer: 'An die Ostsee, wo Leute auf dem Eis stehen.', dann: 'nerven +1', weiter: 'spr sow bruecke zeuge', t: `
@ hafen schnee | see 60 62 s140 boden steht | frau l kopftuch mantel +koffer | kind 26 mantel | alte 38 weit mantel kopftuch | du r
> Ein Flugboot für zwanzig, hundert am Kai. Auf dem Haff fahren Wagen in einer langen Reihe über das Eis, und manchmal ist in der Reihe eine Lücke, und das Eis ist dort dunkel.` },
berl: { n: 'Berlin zu Fuß', zeit: '1945-01..1945-05', ort: 'Berlin', bei: 'berlin zufuss', tuer: 'Nach Berlin, zu Fuß, wenn es sein muss.', dann: 'nerven +2', weiter: 'sow spr ddr grab', erbe: 'spr ddr grab', einstieg: 1, t: `
@ keller | frau l kopftuch +koffer | du r +lampe
> Die Keller sind verbunden, durch Löcher in den Brandmauern. Man kann von der Kantstraße bis zum Savignyplatz gehen, ohne den Himmel zu sehen. Dort oben ist nur Rauch.` },
fahn: { n: 'Weiße Fahne', zeit: '1945-02..1945-05', ort: 'Mecklenburg', bei: 'zufuss', tuer: 'Dorthin, wo noch ein Dorf steht.', dann: 'nerven +1', weiter: 'spr zeuge bruecke sow', t: `
@ dorf | pimpf ml verschraenkt helm | alter_ l weit | frau 62 weit kopftuch | du r
> Ein Dorf mit einer Kirche, zwei Panzersperren und einem Kommandanten von sechzehn Jahren. Alle haben ein Bettlaken bereitgelegt. Niemand hängt es als Erster hinaus.` },
gef45: { n: 'Gefangen', zeit: '1945-01..1945-05', ort: 'Remagen', bei: 'haft', tuer: 'Die Hände heben.', dann: 'nerven +1', weiter: 'spr engl usa', t: `
@ lager regen | landser 24 weit sitzt | landser 38 weit sitzt | landser 50 weit kniet | ami l helm | du r muede
> Eine Wiese am Rhein, Regen, hunderttausend Mann ohne Zelt. Man gräbt sich mit der Konservendose ein Loch. Ein amerikanischer Leutnant mit Wiener Akzent fragt nach deinem Beruf. Er ist 1938 aus Wien geflohen, das sagt er nicht, das hörst du.` },
heim45: { n: 'Heimkehr in fremder Uniform', zeit: '1945-01..1945-05', ort: 'Aachen', bei: 'befreier', tuer: 'Mit den anderen über die Grenze, nach Hause.', dann: 'wissen +2', weiter: 'bruecke engl zeuge', t: `
@ ruinen | frau ml kopftuch hebt | du r
> Am ersten deutschen Haus hängt ein Laken. Eine Frau sagt dir, sie habe von nichts gewusst. Du hast sie nicht gefragt.` },
bef: { n: 'Befreit', zeit: '1945-01..1945-05', ort: 'Berlin', bei: 'befreit', tuer: 'Warten, bis das Schießen aufhört.', dann: 'nerven +1', weiter: 'zeuge usa ddr bruecke', erbe: 'zeuge usa ddr', einstieg: 1, t: `
@ ruinen | rotarmist l | rotarmist 34 weit | du r hebt muede
> [untergetaucht ? Ein sowjetischer Soldat mit Ohrenklappen steht in der Laube und zielt auf dich. Du sagst deinen Namen, den richtigen, zum ersten Mal seit einem Jahr. | Das Tor steht offen, und keiner geht hinaus. Ein Panzer hält davor. Der Mann darin nimmt die Mütze ab.]` },
hing: { n: 'Standgericht', zeit: '1945-01..1945-05-02', ort: 'Berlin', bei: 'haft berlin', fall: 'akte >= 5 | juli20 | stn = kz44', chance: .4, dann: 'nerven +4', weiter: 'grab zeuge', erbe: 'zeuge', t: `
@ zelle nacht | du ml seite angst
> Lehrter Straße, Zellentrakt. Nachts holen sie welche. Sie rufen die Namen falsch aus, und jeder überlegt, ob er gemeint ist.` },
tribo: { n: 'Zurück mit der Roten Armee', zeit: '1945-01..1945-05', ort: 'Küstrin', bei: 'osten politik', tuer: 'Mit nach Westen, nach Hause.', dann: 'wissen +1', weiter: 'ddr spr zeuge', t: `
@ land | panzer 70 86 s110 | rotarmist l offizier schirm | du r
> Du übersetzt für einen Major, der Heine auswendig kann. In den Dörfern verstecken sich die Frauen vor den Soldaten, mit denen du kommst. Der Major sieht es und sieht weg. Du kennst das von der anderen Seite.` },
},
szenen: [
{ id: 'bodenplatte', art: 'fest', zeit: '1945-01-02..1945-01-06', bei: 'bod', t: `
@ land schnee | me109 30 24 s90 g-24 | me109 62 38 s140 g-24 | flak 84 88 s70
> Am Neujahrsmorgen fliegt ihr in Baumhöhe nach Holland. Die eigene Flak weiß von nichts und schießt gut. Hinter dir waren elf Schüler. Du landest mit vier.
? Den sieben Müttern schreiben. {bodenplatte @Holland, nerven +2, ruf_truppe +1}
? Den vieren zeigen, wie man morgen einen Motorschaden hat und am Boden bleibt. {bodenplatte @Holland, gerettet +2, akte +1}
` },
{ id: 'dresden', art: 'tag', zeit: '1945-02-13', bei: 'zufuss ostsee', wahl: 'In Dresden umsteigen. Dort war noch nie etwas.', held: 'alle', t: `
@ strasse nacht | kind ml froh | kind 40 froh | du r
> Faschingsdienstag, Kinder mit Papphüten. Um 22.13 Uhr fällt das erste Licht, eine grüne Leuchtbombe. Auf dem Flugplatz draußen sitzen Nachtjäger angeschnallt und warten auf einen Startbefehl, der nicht kommt.
? In den Keller. {dresden @Dresden, nerven +3}
? Zur Elbe. {dresden @Dresden, nerven +3, gerettet +1}
` },
{ id: 'dresden_nicht', art: 'tag', zeit: '1945-02-13', bei: 'zufuss ostsee', wahl: 'Den Zug über Leipzig nehmen.', held: 'alle', t: `
@ zug nacht | du l nah seite | herr r zu
> Hinter Leipzig ist der Himmel im Süden rot, obwohl die Sonne seit fünf Stunden fort ist. Im Abteil redet jemand über Kaninchen.
? Aus dem Fenster sehen. {wissen +1}
? Schlafen. {}
` },
{ id: 'rammen', art: 'fest', zeit: '1945-04-05..1945-04-07', bei: 'bod jv', t: `
@ klasse | pimpf l froh leder haube | pimpf 30 ernst leder haube | pimpf 43 angst leder haube | du r
> Freiwillige für einen Sondereinsatz, achtzehn Jahre alt, rosige Ohren. Sie sollen Bomber rammen und danach aussteigen, wenn es geht. Man bittet dich, ihnen vorher etwas Aufmunterndes zu sagen.
? „Eure Zündkerzen sind heute alle feucht. Ich habe nachgesehen.“ {rammen_verhindert ~otto, gerettet +3, akte +2, ruf_truppe +2}
? Ihnen das Aufmunternde sagen. {rammen_erlaubt, schuld +3}
` },
{ id: 'ostsee_flug', art: 'fest', zeit: '1945-02..1945-04', bei: 'ostsee', t: `
@ hafen schnee | kind l mantel angst | kind 24 mantel | schwester 36 | herr 55 mantel homburg +koffer | du r
> Zwanzig Kinder aus einem Heim, eine Schwester und ein Mann mit goldenem Parteiabzeichen, der zuerst einsteigt. Das Boot liegt schon bis zu den Fenstern im Wasser.
? Den Mann hinauswerfen. {ostsee_gerettet ~martha, gerettet +4, akte +1, ruf_truppe +1} -> flug
? Alle mitnehmen. {ostsee_gerettet ~martha, gerettet +4, nerven +2} -> schwer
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
{ id: 'laken', art: 'fest', zeit: '1945-04-20..1945-05-05', bei: 'fahn', t: `
@ dorf | auto 40 88 s110 | ss l | pimpf 58 weit angst | du r
> Auf der Chaussee stehen feindliche Panzer. Sehen sie bis vier Uhr ein weißes Laken, schießen sie nicht. Von der anderen Seite kommt ein Wagen mit einem Standgericht, drei Mann und ein Strick, für jeden, der eines heraushängt. Es ist zehn vor vier.
? Das Laken selbst hinaushängen. {weisse_fahne ~willi, gerettet +3, nerven +1} -> los
? Dem Standgericht den Weg in das Nachbardorf zeigen. {weisse_fahne, gerettet +2, schuld +1}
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
{ id: 'willi_45', ort: 'Berlin', zeit: '1945-01..1945-05', bei: 'berlin zufuss', wenn: 'willi.lebt & willi.weg != keine & willi.kennt', gew: 2, rolle: { alt: 'willi' }, t: `
@ keller | alt ml sitzt muede | du r
> [willi.weg = braun ? In einem Keller sitzt ein Volkssturmmann mit einer Armbinde und einem Fahrrad ohne Reifen. | In einem Keller sitzt ein Mann mit einer roten Armbinde, noch feucht von der Farbe.] Er teilt drei Zigaretten in sechs Teile. Es ist Willi.
{wenn willi_geholt | gewarnt34}alt: Du hast mich mal aus einem Haus geholt. Jetzt zeig ich dir eins, wo keiner drin sucht.
{wenn willi_gelassen}alt: Bis achtzig hast du gewartet. Ich hab mitgezählt.
? Eine nehmen. {willi_1945 ~willi, willi.bez +1}
? Ihm deinen Mantel geben. {willi_1945 ~willi, willi.bez +2, willi.schuld +1}
` },
{ id: 'keller', art: 'fest', zeit: '1945-04-22..1945-05-02', bei: 'berl', held: 'alle', t: `
@ keller | frau l sitzt kopftuch | alte 34 weit sitzt | du r
> Von Haus zu Haus. In einem Keller backt jemand Brot. Im nächsten hängen zwei Soldaten an der Heizung, mit Schildern um den Hals: Feigling. Im dritten [kasulke.lebt & kasulke.kennt ? sitzt Frau Kasulke auf ihrem Koffer und sagt: „Sie schon wieder.“ | sitzt eine Frau auf ihrem Koffer und wartet auf die U-Bahn.]
? Bleiben und helfen, das Wasser zu tragen. {gerettet +1, nerven +1} -> los
? Weiter, zur eigenen Haustür. {nerven +1} -> los
:los
% heil 86, wund 8, gefallen 6
:heil
> Die Tür steht noch. Nur das Haus darum herum hat sich verändert.
-> ende
:wund
{dann verwundet +1}
> Ein Splitter, so groß wie ein Fingernagel. Er bleibt drin, dein Leben lang.
-> ende
:gefallen
{dann stirbt held Berlin}
> Auf dem Weg zur Pumpe, mit zwei Eimern.
` },
{ id: 'versteck_ende', art: 'fest', zeit: '1945-05-02..1945-05-08', bei: 'berlin befreit', held: 'alle', wenn: 'versteckt >= 1', t: `
@ treppe | fremder ml seite muede | du r
> Jemand geht zum ersten Mal seit [versteck.jahre >= 3 ? vier | zwei] Jahren bei Tag die Treppe hinunter. Laut, mit Schuhen. Unten bleibt er stehen und kommt wieder herauf, weil es so hell ist.
? Mit hinuntergehen. {verstecktes_leben ~kasulke, nerven -2}
? Am Fenster stehen bleiben und zusehen. {verstecktes_leben ~kasulke, nerven -1}
` },
{ id: 'marsch', art: 'fest', zeit: '1945-04-10..1945-04-28', bei: 'bef', held: 'alle', wenn: '!untergetaucht & (war.brot | akte >= 5)', t: `
@ wald schnee | haeftling 18 weit geht | haeftling 30 weit geht muede | haeftling 42 weit geht | ss 74 weit helm +gewehr | du r nah
> Vor der Befreiung kam der Marsch. Zu fünft in der Reihe, Holzschuhe, wer stehen bleibt, bleibt liegen. An einer Kurve steht der Wald drei Schritte neben der Straße.
? Drei Schritte. {todesmarsch, nerven +2}
? Den Uhrmacher stützen und weitergehen. {gerettet +1, nerven +2, ruf_truppe +1}
` },
{ id: 'wiese', art: 'fest', zeit: '1945-04-18..1945-05-06', bei: 'gef45', t: `
@ lager regen | landser ml kniet weit | du r nah muede
> Es regnet den neunten Tag. Neben dir gräbt ein Junge. Er hat einen Pilotenschein und ist noch nie allein geflogen. Er will wissen, ob du auch Angst hattest, damals, am Anfang.
? „Jedes Mal.“ {ruf_truppe +1, nerven -1}
? Ihm deine Konservendose leihen. {ruf_truppe +1}
` },
{ id: 'laken_aachen', art: 'fest', zeit: '1945-02..1945-04', bei: 'heim45', held: 'alle', t: `
@ amt | herr l barhaupt angst | du r
> Du sollst ein Rathaus räumen. Im Vorzimmer hängt an der Wand ein helles Rechteck, wo Hitlers Bild war, am Boden liegt noch der Rahmen, und der Bürgermeister sagt, er sei eigentlich Organist.
? Ihn etwas spielen lassen. {wissen +1}
? Ihm den Rahmen in die Hand drücken. {ruf_grund +1}
` },
{ id: 'major', art: 'fest', zeit: '1945-02..1945-04', bei: 'tribo', t: `
@ kueche +tisch | rotarmist l offizier schirm sitzt | du r
> In einem Gutshaus steht noch das Kaffeegeschirr auf dem Tisch, sieben Gedecke. Der Major setzt sich, gießt kalten Kaffee ein und sagt Heine auf, auf Deutsch: „Ich weiß nicht, was soll es bedeuten.“ Aus dem Stall schreit eine Frau.
? Hinausgehen und dich vor die Stalltür stellen. {gerettet +1, nerven +1, akte +1}
? Den Major ansehen, bis er hinausgeht. {gerettet +1}
? Den Kaffee trinken. {schuld +2}
` },
{ id: 'achter_mai', art: 'fest', zeit: '1945-05-08', held: 'alle', t: `
@ land | du ml nah zu
> Der Krieg ist aus. Es ist ein Dienstag, und es ist warm. [bei.haft ? Im Lager klopfen welche mit Löffeln auf Dosen. | [bei.befreier ? In der Messe singen sie, und du bestellst nur Tee. | Irgendwo spielt ein Grammophon eine Platte, die einen Sprung hat.]] Zum ersten Mal hörst du ein Flugzeug und siehst nicht nach oben.
? Etwas essen. {achter_mai}
? Schlafen. {nerven -1}
` },
] });
})();

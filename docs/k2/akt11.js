(() => {
'use strict';
/* Akt XI: Zielgebiet, 1943–1944. Zeitraffer-Fassung. */
K2.akt({ nr: 11, titel: 'Zielgebiet', zeit: '1943-07..1944', frage: 'Haben Sie Widerstand geleistet?',
fakten: {
  hamburg: 'Du hast im Juli 1943 Hamburg brennen sehen.', name_am_rumpf: 'Du hast einen Bomber abgeschossen, dessen Namen du lesen konntest.', juli20: 'Du warst am 20. Juli 1944 dabei.', juli20_zuschauer: 'Du hast am 20. Juli 1944 abgewartet.', liste_verbrannt: 'Du hast am 20. Juli 1944 eine Liste verbrannt.',
  egon_verraten: 'Du hast Egon von Rathen 1944 belastet.', egon_tot: 'Egon von Rathen wurde hingerichtet.', vassieux: 'Du warst im Juli 1944 in Vassieux.', normandie: 'Du bist am 6. Juni 1944 über den Strand geflogen.', nowotny: 'Du hast das erste Düsenjagdkommando fliegen sehen.', agentin: 'Du hast eine Agentin abgesetzt und den Ort falsch angegeben.',
  lautsprecher: 'Du hast 1944 über Lautsprecher zur eigenen Front gesprochen.', untergetaucht: 'Du hast 1944 ohne Namen in Berlin gelebt.', brot_geteilt: 'Im Lager hat jemand sein Brot mit dir geteilt.', dresden_hamburg_lene: 'Du hast Lene aus einem brennenden Haus geholt.', beutefallschirm: 'Du hast einen abgesprungenen Amerikaner vor dem Mob geschützt.', mob: 'Du hast zugesehen, wie ein abgesprungener Flieger erschlagen wurde.',
},
stationen: {
rv: { n: 'Reichsverteidigung', zeit: '1943-07..1944-12', ort: 'Störmede', bei: 'front2 jagd2 flug soldat', tuer: 'Zur Reichsverteidigung.', dann: 'nerven +2', weiter: 'bod jv fahn berl', zuege: 3, t: `
> Sie kommen bei Tag, tausend Motoren auf einmal, und man spürt sie im Kaffee, bevor man sie hört. Dein Schwarm wechselt so oft, dass du die Namen auf Pflaster schreibst.` },
wild: { n: 'Wilde Sau und Nachtjagd', zeit: '1943-07..1944-12', ort: 'Bonn-Hangelar', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd über den Städten.', dann: 'blind +1, nerven +1', weiter: 'bod berl fahn ostsee', zuege: 3, t: `
> Über der brennenden Stadt sieht man sie von oben wie Käfer auf einem beleuchteten Tisch. Die eigene Flak schießt weiter, sie hat eine Höhengrenze, und du hast einen Höhenmesser, der lügt.` },
kg200: { n: 'Kampfgeschwader 200', zeit: '1944-02..1944-12', ort: 'Finow', bei: 'flug soldat geheim nacht', tuer: 'Zu einem Geschwader, über das man nicht spricht.', wenn: 'mehrmot >= 1 | blind >= 2 | segel >= 2', dann: 'wissen +2', weiter: 'ostsee berl fahn', t: `
> In der Halle steht eine amerikanische B-17 mit deutschem Kreuz. Ihr setzt Leute ab, nachts, mit Koffern. Sie steigen mit Vornamen ein und mit gar keinem aus.` },
me: { n: 'Erprobungskommando', zeit: '1944-01..1944-12', ort: 'Achmer', bei: 'front2 flug soldat erprobung', tuer: 'Zum Düsenjäger, der jetzt in den Krieg soll.', wenn: 'motor >= 2 | kunst >= 2 | siege >= 5', dann: 'orden +1, nerven +1', weiter: 'jv berl fahn', t: `
> Achthundertsiebzig Kilometer in der Stunde. Im Landeanflug bist du langsam wie alle, und das wissen sie. Sie kreisen über dem Platz und warten.` },
norm: { n: 'Normandie', zeit: '1943-08..1944-12', ort: 'Lille', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Frankreich, wo man auf etwas wartet.', dann: 'nerven +2', weiter: 'gef45 bod berl', zuege: 3, t: `
> Ein gutes Quartier, ein schlechtes Gewissen beim Bäcker, der trotzdem grüßt. Alle wissen, dass sie kommen, und alle zeigen auf Calais.` },
stab44: { n: 'Stab und Verschwörung', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'In einen Stab nach Berlin.', wenn: 'egon.da | orden >= 1 | wissen >= 3', dann: 'wissen +2', weiter: 'hing gef45 berl', zuege: 3, t: `
> Zimmer mit Teppich, Karten mit Fähnchen, die alle in dieselbe Richtung wandern. Einige Herren schweigen, wenn du eintrittst. Andere fangen dann erst an zu reden.` },
bao44: { n: 'Lautsprecher an der Front', zeit: '1943-07..1944-12', ort: 'Tscherkassy', bei: 'haft osten politik', tuer: 'Mit dem Lautsprecherwagen nach vorn.', dann: 'lautsprecher, ruf_grund +1', weiter: 'tribo', t: `
> Du sprichst nachts über ein Feld. „Hier spricht Wieland.“ Drüben schießt eine Leuchtkugel, dann eine Granate. Dann ruft jemand deinen Vornamen.` },
abh: { n: 'Abgehört', zeit: '1943-07..1944-12', ort: 'Cockfosters', bei: 'haft england', tuer: 'Weiter Billard spielen.', dann: 'abgehoert #abhoerprotokoll, wissen +1', weiter: 'gef45', t: `
> Am 20. Juli bringt der Aufseher die Zeitung persönlich. Am Abend sitzen zwei Gruppen an zwei Tischen, und niemand spielt mehr mit dem anderen Tisch.` },
aeu: { n: 'Befreier', zeit: '1943-07..1944-12', ort: 'Paris', bei: 'befreier', tuer: 'Mit den Armeen hinüber, die kommen.', dann: 'ruf_truppe +1', weiter: 'heim45', t: `
> [held = hannes ? In fremder Uniform durch Orte, die du vom letzten Mal kennst. | In fremder Uniform durch Orte, die du aus seinen Briefen kennst.] Ein Bürgermeister küsst dich auf beide Wangen. Dann sagst du etwas, und er tritt einen Schritt zurück.` },
vers44: { n: 'Untergetaucht', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin geheim versteck', tuer: 'Selbst verschwinden.', dann: 'untergetaucht, nerven +2', weiter: 'bef berl hing', erbe: 'bef berl hing', einstieg: 1, zuege: 3, t: `
> Eine Laube in Britz, im Winter mit Eis an der Innenwand. Dein Name ist nach einem Luftangriff auf eine Liste gekommen, auf die du ihn selbst geschrieben hast. Du bist tot. Es ist ruhiger so.` },
maq: { n: 'Vercors', zeit: '1943-07..1944-12', ort: 'Vassieux-en-Vercors', bei: 'frankreich geheim zufuss', tuer: 'Auf der Hochebene bleiben.', dann: 'ruf_grund +1', weiter: 'bef heim45', t: `
> Am 3. Juli 1944 ruft ihr eine Republik aus, viertausend Leute auf einem Berg. Ihr baut eine Landebahn für die Flugzeuge, die euch helfen werden.` },
kz44: { n: 'Konzentrationslager', zeit: '1943-07..1944-12', ort: 'Mittelbau-Dora', bei: 'haft', fall: 'akte >= 5 | stn = lag43 | stn = kess | ruf_grund >= 8', chance: .3, dann: 'nerven +4, wissen +4', weiter: 'bef hing', erbe: 'bef', t: `
> Ein Stollen im Harz, Staub, Schweißfunken. [motor >= 3 ? Du siehst an den Teilen, dass sie nicht fliegen werden wie ein Flugzeug. Sie werden nur ankommen. | Was sie hier bauen, ist lang wie ein Eisenbahnwagen und spitz.] Du drehst die Schrauben um eine Umdrehung zu wenig. Alle tun das. Niemand sagt es.` },
ost44: { n: 'Rückzug im Osten', zeit: '1943-07..1944-12', ort: 'Minsk', bei: 'front2 transport2 flug soldat osten', tuer: 'Im Osten bleiben, der näher kommt.', dann: 'nerven +2', weiter: 'ostsee berl fahn gef45', t: `
> Ihr räumt Plätze, die ihr vor drei Jahren erobert habt, in umgekehrter Reihenfolge. Hinter euch gehen die Dörfer an. Das ist jetzt ein Befehl, mit Formular.` },
},
szenen: [
{ id: 'hamburg', ort: 'Hamburg', art: 'fest', zeit: '1943-07-27', bei: 'wild rv njr', t: `
> Hamburg. Das Radar zeigt tausend Flugzeuge, wo keine sind, Streifen aus Stanniol. Unten entsteht ein Wind, der Bäume in das Feuer zieht. Du riechst es in viertausend Metern.
? Bis zum letzten Tropfen kreisen und schießen. {hamburg @Hamburg, siege +1, gemeldet +1, nerven +3}
? Landen und mit den anderen löschen fahren. {hamburg @Hamburg, gerettet +1, nerven +3}
` },
{ id: 'rumpfname', zeit: '1943-08..1944-12', bei: 'nacht2', gew: 1, t: `
> Unter dem Bomber, sechzig Meter, eure Kanonen zeigen nach oben. Im Licht der Stadt liest du, was auf den Rumpf gemalt ist: „Edna May“. Der Heckschütze singt, sagt später jemand, der es im Funk gehört hat.
? Zwischen die Motoren zielen, damit sie springen können. {name_am_rumpf ~otto, siege +1, gemeldet +1, nerven +1}
? Auf den Rumpf zielen. {name_am_rumpf ~otto, siege +1, gemeldet +1, schuld +2}
? „Kein Kontakt.“ {akte +1, ruf_grund +1}
` },
{ id: 'mob', zeit: '1943-12..1944-12', bei: 'rv berlin me wild', gew: 1, held: 'alle', t: `
> Ein amerikanischer Flieger hängt mit dem Schirm in einem Apfelbaum. Darunter stehen zwanzig Leute mit Schaufeln. Der Ortsgruppenleiter hat gesagt, die Polizei werde nicht kommen.
? Dazwischentreten. {beutefallschirm @Deutschland, gerettet +1, akte +1, ruf_grund +1}
? Weitergehen. {mob @Deutschland, schuld +2}
` },
{ id: 'invasion', art: 'fest', zeit: '1944-06-06', bei: 'norm', t: `
> Sechster Juni. Am Vormittag gibt es am ganzen Strand zwei deutsche Jäger, und du siehst sie starten. Du fliegst am Nachmittag. Das Meer hat keine Farbe mehr, nur Schiffe.
? Einmal den Strand hinunter. {normandie @Normandie, nerven +2, orden +1} -> los
? Im Dunst bleiben und zählen. {normandie @Normandie, wissen +1, nerven +1}
-> ende
:los
% heil 72, wund 12, gefangen 10 kann.haft, gefallen 6
:heil
> Vier Sekunden, dann bist du durch. Sie haben nicht einmal alle nach oben gesehen.
-> ende
:wund
{dann verwundet +1}
> Durch die Hand. Du landest auf einer Straße, zwischen Pappeln.
-> ende
:gefangen
{dann gefangen = 1}
> Ein Kanadier gibt dir Schokolade und nimmt dir die Uhr ab.
-> ende
:gefallen
{dann stirbt held Normandie}
> Zu viele Rohre, ein Flugzeug.
` },
{ id: 'juli_flug', art: 'tag', zeit: '1944-07-20', bei: 'stab44', wahl: 'Den Kurierflug übernehmen. Egon hat darum gebeten, ohne Erklärung.', t: `
> Du bist zwei Stunden in der Luft und hast keinen Funk. Als du startest, ist er tot, sagt der eine. Als du landest, steht ein anderer am Platz und sagt, er lebe.
? Den Umschlag trotzdem abgeben. {juli20 ~egon, akte +3, ruf_grund +3, egon.bez +2}
? Den Umschlag auf dem Klo verbrennen. {juli20 ~egon, liste_verbrannt ~egon, ruf_grund +1, gerettet +1, akte +1}
? Umkehren. {juli20_zuschauer, akte +1}
` },
{ id: 'juli_haus', art: 'tag', zeit: '1944-07-20', bei: 'berlin', wenn: 'egon.da & egon.bez >= 1', wahl: 'In die Bendlerstraße gehen, wo Egon ist.', t: `
> Der Hof ist voller Wagen, die Flure voller Leute, die plötzlich keinen mehr kennen. Egon steht an einem Panzerschrank und reicht dir ein Bündel Papier.
egon: Da stehen vierzig Namen. Mach sie zu Asche, ehe das Tor zugeht.
? Sie verbrennen und durch den Kohlenkeller hinaus. {juli20 ~egon, liste_verbrannt ~egon, gerettet +2, ruf_grund +2, akte +1}
? Egon mitnehmen und das Papier liegen lassen. {juli20 ~egon, egon.weg = entkommen, egon.schuld +3, akte +3, schuld +1}
? Umdrehen. {juli20_zuschauer, egon.bez -2}
` },
{ id: 'juli_warten', art: 'tag', zeit: '1944-07-20', bei: 'stab44 berlin', held: 'alle', wahl: 'Am Radio sitzen und warten, wer gewinnt.', t: `
> Marschmusik. Dann Marschmusik. Um eins in der Nacht die Stimme, heiser, aber seine. Im Haus geht irgendwo ein Licht aus.
? Ausschalten. {juli20_zuschauer, wissen +1}
? Sitzen bleiben. {juli20_zuschauer, nerven +1}
` },
{ id: 'egon_prozess', ort: 'Berlin', art: 'fest', zeit: '1944-08..1944-11', wenn: 'egon.da & !egon.weg & egon.bez > -4 & !bei.haft', t: `
> [wahr.egon = verschwoerung ? Egon steht vor dem Volksgerichtshof, ohne Gürtel, eine Hand am Hosenbund. | Egon steht vor dem Volksgerichtshof, weil sein Name auf einer falschen Liste stand. Er ruft, er sei immer treu gewesen, und das ist wahr.] Du bist als Zeuge geladen.
? „Er hat nie etwas gesagt.“ {akte +1, egon.bez +1, stirbt egon hingerichtet, egon_tot} -> stumm
? Sagen, was er 1938 gesagt hat. {egon_verraten #protokoll, schuld +3, stirbt egon hingerichtet, egon_tot, ruf_partei +1} -> stumm
:stumm
> Es dauert vierzig Minuten. Die Rechnung für die Hinrichtung geht an die Familie, mit Porto.
` },
{ id: 'egon_abschied', ort: 'Berlin', zeit: '1943-07..1944-06', wenn: 'egon.da & egon.bez >= 2', t: `
> Egon hinkt stärker als früher. Er will wissen, ob du noch weißt, wie man eine Maschine ohne Startbefehl startet.
? „Das verlernt man nicht.“ {egon.bez +1, wissen +1}
? „Frag mich nicht, dann muss ich nicht lügen.“ {}
` },
{ id: 'nowotny', art: 'fest', zeit: '1944-11-08', bei: 'me', t: `
> Achmer. General Galland steht am Platz. Major Nowotny startet mit einer, die am Vortag gebrannt hat. Nach zwölf Minuten hört man ihn im Funk, dann hört man ein Triebwerk, dann keines mehr. Er stürzt hinter dem Zaun auf.
? Als Nächster starten. {nowotny ~otto, nerven +2, orden +1}
? Dem General sagen, dass die Triebwerke nicht halten. {nowotny ~otto, ruf_truppe +2, wissen +1}
` },
{ id: 'agentin', art: 'fest', zeit: '1944-03..1944-10', bei: 'kg200', t: `
> Drei Passagiere, eine Frau darunter. Im Schein der Bordlampe erkennst du sie: Sie hat früher bei Tiedge an der Schreibmaschine gesessen. Unter ihr soll ein Partisanendorf liegen. Sie soll dort Vertrauen erwerben.
? Sie absetzen, wo der Punkt ist. {schuld +2, orden +1}
? Sie absetzen, wo niemand ist, und „Absprung nach Plan“ melden. {agentin #bordbuch, ruf_grund +2, akte +1}
` },
{ id: 'vassieux', art: 'fest', zeit: '1944-07-21', bei: 'maq', t: `
> Die ersten Segler tauchen aus den Wolken, und die Leute auf der Landebahn winken. Du siehst die Form der Flügel. Du kennst sie, [segel >= 2 ? du hast sie geflogen. | man hat sie dir einmal gezeichnet.] Es sind nicht die Amerikaner.
? Schreien und ins Unterholz laufen. {vassieux @Vassieux ~marcel, nerven +2, gerettet +1}
? Auf die Kufen schießen. {vassieux @Vassieux ~marcel, nerven +2, ruf_grund +1} -> los
-> ende
:los
% heil 80, wund 12, gefallen 8
:heil
> Drei Tage im Wald, ohne Wasser. Auf dem Rückweg ist das Dorf nicht mehr da.
-> ende
:wund
{dann verwundet +1}
> Marcel, oder jemand mit seinen Händen, trägt dich in eine Höhle, in der schon dreißig liegen.
-> ende
:gefallen
{dann stirbt held Vercors}
> Auf einer Landebahn, die ihr selbst gebaut habt.
` },
{ id: 'willi_lautsprecher', art: 'fest', zeit: '1944-02..1944-11', bei: 'bao44', t: `
> Die Stimme von drüben fragt, ob du der Hannes seist, der den Fokker auf den Rücken gelegt habe. Dann kommt lange nichts. Dann kommt einer herüber, die Hände oben, neunzehn Jahre alt, mit einem Brief von einem, der sich nicht getraut hat.
? Ihn an der Hand nehmen. {gerettet +1, ruf_grund +1}
? Weitersprechen, bis das Aggregat leer ist. {gerettet +2, nerven +2}
` },
{ id: 'brot', art: 'fest', zeit: '1943-08..1944-11', bei: 'kz44', held: 'alle', t: `
> Ein Mann aus dem Nachbarblock teilt sein Brot mit dir, genau in der Mitte. Er hat eine Schnur zum Abmessen. Er war Uhrmacher in Łódź.
? Ihm deinen Namen sagen. {brot_geteilt, ruf_truppe +1}
? Ihm beim nächsten Mal das größere Stück geben. {brot_geteilt, nerven -1}
` },
{ id: 'lene_keller', ort: 'Berlin', zeit: '1943-08..1944-12', bei: 'berlin rv wild stab44', held: 'alle', wenn: 'lene.da & held != lene', t: `
> Lene hört die Sirene nicht. Sie hat eine Schnur um das Handgelenk, die durch das Schlüsselloch in den Flur führt. Heute zieht niemand daran, denn der Flur brennt.
? Hinauf. {dresden_hamburg_lene ~lene, lene.bez +3, lene.schuld +2, nerven +1} -> hoch
? Auf die Feuerwehr warten. {schuld +2, stirbt lene Luftangriff, nerven +2} -> warten
:hoch
> Sie sitzt angezogen auf dem Bett, die Schnur in der Hand. Sie hat gewusst, dass jemand kommt. Sie hat nur nicht gewusst, wer.
-> ende
:warten
> Die Feuerwehr kommt um fünf.
` },
{ id: 'schutzbrief', zeit: '1943-07..1944-12', held: 'alle', bei: 'versteck', wenn: 'versteckt >= 1', gew: 1, t: `
> Ein Kohlkopf für drei, eine Glühbirne für zwei Zimmer. Der Junge im Hängeboden hat eine Mundharmonika und darf nicht spielen. Er hält sie an die Lippen und atmet nicht.
? Ihm nachts, während des Alarms, sagen: jetzt. {gerettet +1, ruf_grund +1, nerven -1}
? Ihm Papier geben, damit er aufschreibt, was er spielen wird. {gerettet +1, wissen +1}
` },
{ id: 'gasse', art: 'fest', zeit: '1944-08-24..1944-09-10', bei: 'aeu', held: 'alle', t: `
> Paris feiert. In einer Seitenstraße scheren sie einer Frau den Kopf. Ein Sergeant fragt dich, ob du übersetzen kannst, was sie sagt.
? „Sie sagt, er hieß Karl und hatte Heimweh.“ {ruf_truppe +1}
? Dem Mann mit der Schere die Hand auf den Arm legen. {gerettet +1, nerven +1}
` },
{ id: 'billard', art: 'fest', zeit: '1944-07-21..1944-07-30', bei: 'abh', t: `
> Seit gestern grüßt die eine Hälfte des Hauses mit dem Hitlergruß und die andere mit Guten Morgen. Ein Oberst will wissen, zu welchem Tisch du dich setzt.
? „Guten Morgen.“ {ruf_grund +1, ruf_partei -2}
? Im Stehen frühstücken. {nerven +1}
` },
{ id: 'rueckzug', art: 'fest', zeit: '1944-01..1944-10', bei: 'ost44', t: `
> Du sollst die Brücke hinter der letzten Kolonne aus der Luft zerstören. Auf der Brücke ist noch die letzte Kolonne, und hinter ihr sind Bauern mit Kühen.
? Kreisen, bis der Sprit knapp ist. {gerettet +1, nerven +1, akte +1}
? Werfen, wie es im Befehl steht. {schuld +2, nerven +1}
` },
{ id: 'egon_haft', art: 'still', zeit: '1944-08..1944-11', chance: .7, held: 'alle', wenn: 'egon.lebt & !egon.weg & wahr.egon = verschwoerung & (bei.haft | held != hannes)', dann: 'stirbt egon hingerichtet' },
{ id: 'kind_flak', ort: 'Berlin', zeit: '1943-07..1944-12', held: 'alle', wenn: 'kind2.lebt & held != kind2 & kind2.alter >= 15', t: `
> $kind2 kommt für eine Nacht nach Hause, riecht nach Öl und schläft im Sitzen. [kind2.mann ? Er bedient | Sie bedient] einen Scheinwerfer. Man sucht damit nach Leuten, die so alt sind wie [kind2.mann ? er | sie].
? Die Uhr eine Stunde zurückstellen. {kind2.bez +2}
? Fragen, ob man sich nicht krankschreiben lassen kann. {kind2.bez +1, akte +1}
` },
] });
})();

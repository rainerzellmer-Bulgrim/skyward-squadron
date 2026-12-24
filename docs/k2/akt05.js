(() => {
'use strict';
/* Akt V: Splitter, 1919–1923. Zeitraffer-Fassung.
   erbe: Wege für alle, die nach dem Tod von Hannes die Akte weiterführen (Lene, Partner, Kinder). */
K2.akt({ nr: 5, titel: 'Splitter', zeit: '1919-02..1923', frage: 'Wovon haben Sie gelebt?',
fakten: {
  dorf: 'Du warst dabei, als im Baltikum ein Dorf angezündet wurde.', dorf_gegangen: 'Du bist im Baltikum desertiert, als ein Dorf brennen sollte.', schmuggel: 'Du hast 1921 geschmuggelt.', kartoffeln: 'Du hast im Winter 1923 deine Kartoffeln mit Frau Kasulke geteilt.', kartoffeln_nein: 'Du hast im Winter 1923 Frau Kasulke vor der Tür stehen lassen.',
  willi_geholt: 'Du hast Willi 1919 aus einem umstellten Haus geholt.', willi_gelassen: 'Du hast Willi 1919 in einem umstellten Haus gelassen.', spanisch: 'Du hast in Kolumbien Spanisch gelernt.', interview: 'Dora Lewin hat über dich geschrieben.',
  odeonsplatz: 'Du warst am 9. November 1923 am Odeonsplatz.', vorstrafe: 'Du bist wegen Schmuggels vorbestraft.', helm_gesehen: 'Du hast 1920 zum ersten Mal das Zeichen auf den Helmen gesehen.', russisch: 'Du hast in Moskau Russisch gelernt.', geige: 'Du hast ein Wohnzimmer voller Sachen, die andere 1923 verkaufen mussten.',
},
stationen: {
post: { n: 'Luftpost Berlin–Weimar', zeit: '1919-02-06..1920-03', ort: 'Johannisthal', bei: 'berlin flug zivil', tuer: 'Luftpost fliegen, für die Deutsche Luft-Reederei.', dann: 'geld +1, blind +1', weiter: 'kol junk zirk werkst', t: `
@ luft | doppel 54 50 s180 g-24
> In Weimar tagt die Nationalversammlung, und die Zeitungen sollen vor dem Mittagessen dort sein. Du sitzt offen im Wind, auf dem alten Beobachterplatz stapeln sich die Säcke. Zum ersten Mal wirfst du etwas ab, worauf unten jemand wartet.` },
balt: { n: 'Baltikum', zeit: '1919-02..1920-03', ort: 'Riga', bei: 'flug soldat rechts ausland', tuer: 'Mit einem Freikorps ins Baltikum.', dann: 'ruf_partei +1, geld +1', weiter: 'kol osth zirk fabr', t: `
@ wald abend | freikorps l lacht +glas | freikorps ml froh | pferd 58 88 s80 | du r
> Der Krieg ist aus, aber hier hat es niemandem jemand gesagt. Die Regierung heißt jede Woche anders. Am Lagerfeuer verteilen sie schon das Land, das ihnen nicht gehört.` },
poli: { n: 'Polizeiflieger', zeit: '1919-02..1920-03', ort: 'Berlin', bei: 'berlin flug soldat', tuer: 'Zur Polizeiflieger-Staffel.', dann: 'geld +1', weiter: 'junk zirk fabr mosk', t: `
@ strasse | doppel 56 22 s90 g-20 | menge 34 92 s110 vorn | august 78 nah ernst
> Die alte Maschine, neue Farbe. Du kreist über Demonstrationen und meldest Kopfzahlen. Manchmal ist dein Vater einer der Köpfe.` },
barr: { n: 'Barrikaden Berlin', zeit: '1919-02..1920-03', ort: 'Berlin-Lichtenberg', bei: 'berlin links zufuss', tuer: 'In Berlin bleiben, wo geschossen wird.', dann: 'ruf_grund +1', weiter: 'fabr werkst mosk', t: `
@ strasse rauch | litfass 40 88 s90 | freikorps l weit helm zeigt | freikorps 28 weit helm | arbeiter 58 weit kniet | du r nah
> Im März gilt in Lichtenberg der Schießbefehl. Hinter der Litfaßsäule liegen Pflastersteine, davor steht ein Flammenwerfer. Den Mann, der ihn trägt, kennst du aus der Champagne.` },
schm: { n: 'Schmuggelflüge', zeit: '1919-02..1920-03', ort: 'Königsberg', bei: 'flug grau', tuer: 'Nachts über die Grenze, gegen bar.', dann: 'geld +2, blind +1', weiter: 'osth kol zirk werkst', t: `
@ huegel nacht | doppel 60 34 s110 g200 h8 | fremder l +lampe | kiste 40 92 s80
> Kaffee hinaus, Fett herein, dazwischen Kisten, über die man nicht spricht. Zwei Taschenlampen auf einer Wiese sind der Flughafen.` },
arb: { n: 'Ohne Arbeit', zeit: '1919-02..1920-03', ort: 'Berlin', bei: 'berlin arm', tuer: 'Arbeit suchen, irgendeine.', dann: 'schulden +1', weiter: 'fabr zirk werkst osth', erbe: 'fabr werkst', t: `
@ amt +schreibtisch | beamter ml barhaupt | du r muede
> [held = hannes ? Flugzeugführer, 21, ledig, sucht. Der Mann am Schalter fragt, was du außer Fliegen kannst. | Ihr seid einer weniger am Tisch, und die Miete ist dieselbe. Die Mutter näht jetzt Hemden aus Tragflächenleinen, und du nähst mit.]` },
kol: { n: 'Kolumbien, SCADTA', zeit: '1920-06..1923', ort: 'Barranquilla', bei: 'ausland flug zivil', tuer: 'Nach Kolumbien, wo Deutsche Flugzeuge auf Schwimmer stellen.', dann: 'spanisch, geld +2', weiter: 'sued lh eig film', t: `
@ fluss | see 58 40 s150 g-24 | krokodil 40 88 s90
> Der Fluss ist die Karte. Eine Junkers auf Schwimmern bringt Post in acht Stunden dorthin, wohin der Dampfer acht Tage braucht. Auf dem Fluss treiben Baumstämme, die Augen haben.` },
junk: { n: 'Junkers-Luftverkehr', zeit: '1920-06..1923', ort: 'Dessau', bei: 'flug zivil', tuer: 'Zu Junkers. Blech statt Leinwand.', dann: 'mehrmot +1, geld +1', weiter: 'lh eig lip dvs', t: `
@ flugplatz | f13 60 64 s170 boden steht | dame l froh | herr ml +koffer | du r leder haube
> Ein Flugzeug ganz aus Metall, mit einer Kabine, in der man den Hut aufbehalten kann. Die Fahrgäste bekommen Watte für die Ohren und eine Tüte. Du bekommst einen Fahrplan.` },
zirk: { n: 'Flugzirkus', zeit: '1920-06..1923', ort: 'Leipzig', bei: 'flug zivil presse', tuer: 'Mit einem Flugzirkus über die Dörfer.', dann: 'kunst +2, ruf_presse +1', weiter: 'film eig seg lh', t: `
@ tribuene | doppel 70 30 s130 g-30 r170 | menge 40 98 s90 vorn
> Zehntausend Leute wollen sehen, dass nichts passiert, und die Hälfte hofft auf das Gegenteil. Ein Kollege hebt mit der Flügelspitze ein Taschentuch auf. Beim dritten Mal bleibt das Taschentuch liegen, und er auch.` },
fabr: { n: 'Fabrik und Inflation', zeit: '1920-06..1923', ort: 'Berlin', bei: 'berlin arm links', tuer: 'In die Fabrik, an die Werkbank.', dann: 'motor +1, august.bez +1', weiter: 'bau seg lh', erbe: 'bau seg', einstieg: 1, t: `
@ fabrik | arbeiter l | du ml kittel | arbeiter r weit
> [held = hannes ? Du drehst Bolzen für Maschinen, die nicht fliegen. | Sie nehmen dich, weil deine Hände schnell sind und du nicht schwatzt.] Im Herbst 1923 wird der Lohn zweimal am Tag gezahlt, in Waschkörben, und du rennst damit zum Bäcker.` },
osth: { n: 'Schwarzer Handel', zeit: '1920-06..1923', ort: 'Danzig', bei: 'grau flug', tuer: 'In einen Handel, der keine Rechnungen schreibt.', dann: 'geld +3, schuld +1', weiter: 'eig lip film', t: `
@ salon | klavier 60 90 s110 | herr l nah traurig | du r anzug homburg
> Wer Dollar hat, kauft ein Haus. Du hast Dollar. Der Mann, der dir seines verkauft, trägt seinen besten Anzug und bittet dich, das Klavier stehen zu lassen.` },
mosk: { n: 'Junkers in Moskau', zeit: '1920-06..1923', ort: 'Fili bei Moskau', bei: 'ausland flug osten', tuer: 'Nach Moskau, wo Junkers heimlich Flugzeuge bauen will.', dann: 'russisch, wissen +1', weiter: 'lip bau lh', t: `
@ halle schnee | f13 60 70 s110 boden steht | arbeiter l kittel pelzmuetze | arbeiter ml muede | du r mantel pelzmuetze
> Eine leere Halle, dreihundert Arbeiter, die Hunger haben, und ein Vertrag, den es offiziell nicht gibt. Am Abend spielt jemand auf dem Dach Ziehharmonika. Du lernst Russisch von einem Schmied.` },
werkst: { n: 'Eigene Werkstatt', zeit: '1920-06..1923', ort: 'Johannisthal', bei: 'berlin werkstatt', tuer: 'Mit dem Vater eine eigene Werkstatt aufmachen.', dann: 'motor +1, august.bez +2, schulden +1', weiter: 'eig bau seg film', erbe: 'bau seg', t: `
@ werkstatt +werkbank | motor 54 56 s70 | august l froh | du r
> [held = hannes ? Auf dem Schild steht „Wieland & Sohn“. Dein Vater hat es selbst gemalt und steht jeden Morgen kurz davor. | Auf dem Schild steht „Wieland & Sohn“. Niemand nimmt es ab. Du machst die Bücher und lernst, einen Vergaser zu reinigen.] Ihr repariert Motorräder, Pumpen und einmal eine Orgel.` },
},
szenen: [
{ id: 'willi_haus', art: 'fest', zeit: '1919-03-06..1919-03-13', bei: 'berlin', wenn: 'willi.lebt & willi.kennt', t: `
@ strasse rauch | freikorps l zeigt helm | freikorps ml helm | freikorps m weit | du r
> Willi sitzt im dritten Stock eines Hauses in Lichtenberg, bei den Aufständischen. Davor stehen Männer, die du aus dem Krieg kennst.
freikorps (zorn): Ich zähle bis hundert. Dann räumen wir das Haus.
? Hineingehen und ihn holen. {willi_geholt ~august, willi.bez +2, willi.schuld +2, willi.weg = keine} -> hol
? Ihm durch das Fenster zurufen, er soll über das Dach. {willi.weg = rot, willi.bez +1, willi.schuld +1, ruf_grund +1} -> dach
? Weitergehen. {willi_gelassen, willi.bez -3, willi.weg = braun, schuld +1} -> weg
:hol
@ strasse rauch | freikorps l helm seite | willi m weit leder geht angst | du 62 weit geht anzug | freikorps r helm
> Du legst ihm deinen Mantel um und gehst mit ihm zwischen ihnen hindurch. Niemand schießt auf eine Fliegerjacke. Heute noch nicht.
-> ende
:dach
> Er springt zwei Dächer weiter in einen Kohlenhof. Am Abend liegt ein Zettel unter deiner Tür:
~ Genosse wäre zu viel gesagt. Danke. W.
-> ende
:weg
@ strasse rauch | freikorps 40 weit helm | willi 52 weit hebt angst | freikorps 64 weit helm | du r nah
> Bei achtzig drehst du dich um. Sie führen ihn heraus, die Hände oben, und er sieht dich.
` },
{ id: 'willi_fern', zeit: '1919-04..1920-12', bei: 'balt schm post kol junk zirk osth mosk', wenn: 'willi.lebt & willi.kennt & !willi.weg', gew: 2, t: `
= brief
@ strasse | willi ml nah muede | arbeiter 74 weit ruft | freikorps 88 weit helm
~ Hier teilt sich alles in zwei Seiten. Die einen haben rote Binden, die anderen haben welche mit Haken dran. Beide zahlen Suppe. Was meinst du?
~ Willi
? „Komm zu mir, ich finde etwas.“ {willi.weg = keine, willi.bez +1, willi.schuld +1}
? „Zu denen, die Brot verteilen.“ {willi.weg = rot, willi.bez +1}
? Keine Zeit für eine Antwort. {willi.weg = braun, willi.bez -1}
` },
{ id: 'dorf', art: 'fest', zeit: '1919-05..1919-11', bei: 'balt', rolle: { fuehrer: 'neu: dietz' }, dann: 'trifft fuehrer', t: `
@ dorf abend | fuehrer l zeigt | freikorps ml helm | du r
> Aus einem Haus am Waldrand ist geschossen worden, sagt Dietz. Aus welchem, weiß er nicht. Einer seiner Leute hat einen Fotoapparat dabei.
fuehrer: Dann eben alle.
? Mitgehen. {dorf ~dietz #foto, schuld +3, nerven +2, folge dorf_erpressung 1934-01..1934-11} -> mit
? An den Pferden bleiben und nicht hinsehen. {dorf ~dietz #foto, schuld +2, folge dorf_erpressung 1934-01..1934-11} -> pferde
? In der Nacht gehen, ohne Sold. {dorf_gegangen, nerven +1, dietz.bez -3} -> weg
:mit
@ dorf brand | freikorps 30 weit helm | fuehrer 42 weit | du 18 weit ernst
> Man hört erst die Tiere. Auf dem Foto stehst du links, die Mütze im Nacken. Hinter dir ist der Himmel weiß vom Rauch.
-> ende
:pferde
@ dorf brand | pferd 34 92 s110 | du 58 halb traurig
> Du hältst die Zügel und zählst Knöpfe. Auf dem Foto sieht man dich trotzdem.
-> ende
:weg
@ land abend | glut 24 42 s60 | du 72 weit hinten geht
> Vierzig Kilometer bis zur Bahn. Am Morgen siehst du hinter dir den Rauch und weißt, dass du nichts verhindert hast.
` },
{ id: 'dora', ort: 'Berlin', art: 'fest', zeit: '1919-04..1922', rolle: { reporterin: 'neu: dora' }, dann: 'trifft reporterin', wenn: '!bei.ausland', t: `
@ luft | reporterin l nah haube leder froh | du r nah haube leder
> Eine Reporterin der Vossischen will mitfliegen. Sie heißt Dora Lewin, trägt Männerschuhe und schreibt im Sturzflug weiter.
reporterin: Was denken Sie da oben?
? „Dass der Motor halten soll.“ {dora.bez +2, interview #zeitung}
? „Schreiben Sie, dass es herrlich ist.“ {dora.bez +1, ruf_presse +1, interview #zeitung}
? „Nichts für die Zeitung.“ {dora.bez +2}
` },
{ id: 'egon_zurueck', ort: 'Berlin', art: 'fest', zeit: '1920-02..1923-06', wenn: 'egon.lebt & egon.fort', t: `
@ strasse regen | egon l mantel barhaupt froh +stock | du r
{dann egon.fort = 0}
> Vor dem Haus steht einer in einem englischen Mantel ohne Abzeichen. Du erkennst ihn erst am Lachen. Egon von Rathen hat drei Jahre Lager hinter sich. Das Bein ist noch dran, es biegt sich nur nicht mehr.
{wenn nl_egonweg}egon: Guten Tag, Wieland. Ich komme zu Fuß. Das letzte Stück kannte ich ja noch nicht.
{wenn !nl_egonweg}egon (lacht): Sie haben vier Mann getragen, Wieland, mich nur zwei. Das nehme ich Ihnen übel.
{wenn nl_egonweg}? „Ich hätte nicht gehen dürfen.“ {egon.bez +4, schuld -1} -> reue
{wenn nl_egonweg}? „Es war ein Befehl.“ {egon.bez -1} -> befehl
{wenn !nl_egonweg}? „Beim nächsten Mal tauschen wir.“ {egon.bez +2} -> ofen
? Ihm den Stuhl am Ofen hinschieben. {egon.bez +1} -> ofen
:reue
egon: Doch. Ich hätte es auch getan. Haben Sie Kaffee?
-> ofen
:befehl
egon (ernst): Ja. Mein eigener. Das ist ja das Dumme daran.
-> ende
:ofen
@ stube regen +tisch | egon l nah barhaupt | du r nah
> Er streckt das Bein zum Ofen und trinkt langsam. Ihr redet über Motoren. Über den November redet ihr nicht.
` },
{ id: 'elsbeth', ort: 'Gut Rathen', zeit: '1919-04..1923', wenn: 'egon.da & egon.bez >= 1 & !elsbeth.kennt', rolle: { schwester: 'neu: elsbeth' }, dann: 'trifft schwester', t: `
{wenn nl_beinab | nl_egonweg | nl_gefangen}@ gut | egon l lacht +stock | schwester ml +gewehr | du r
{wenn !nl_beinab & !nl_egonweg & !nl_gefangen}@ gut | egon l lacht | schwester ml +gewehr | du r
> Egon lädt dich auf das Gut ein. Seine Schwester Elsbeth schießt besser als er und langweilt sich besser als alle anderen.
{wenn nl_bein}schwester: Sie sind der mit den Händen. Egon sagt, er verdankt Ihnen ein Bein.
{wenn nl_beinab}schwester: Sie sind der mit den Händen. Egon sagt, er verdankt Ihnen alles bis auf ein Bein.
{wenn nl_gefangen}schwester: Sie sind der mit den Händen. Egon sagt, Sie haben ihn bis zum letzten Draht gezogen.
{wenn nl_egonweg}schwester: Sie sind der, der weitergegangen ist. Egon sagt, es war ein Befehl. Er lügt immer, wenn er jemanden mag.
{wenn !nl_bein & !nl_beinab & !nl_gefangen & !nl_egonweg}schwester: Sie sind der mit den Händen. Egon sagt, Sie hören einen Motor husten, bevor er krank ist.
? Den Abend bei ihr sitzen. {elsbeth.bez +3}
? Mit Egon über Geschäfte reden. {egon.bez +1, geld +1, elsbeth.bez +1}
` },
{ id: 'martha_frieden', ort: 'Berlin', zeit: '1919-02..1923', wenn: 'martha.da & martha.bez >= 1 & !ehe', t: `
@ strasse | martha ml muede | du mr
> Martha arbeitet jetzt an der Charité. Ihr esst Brot auf einer Bank, und sie sagt, wie viele diese Woche gestorben sind.
? Sie am nächsten Tag wieder abholen. {martha.bez +2}
{wenn morphium >= 1}? Sie um ein Rezept bitten. {morphium +1, martha.bez -1}
? Zuhören. {martha.bez +1}
` },
{ id: 'helme', art: 'fest', zeit: '1920-03-13', bei: 'berlin', t: `
@ strasse | soldat l helm seite | soldat 32 helm seite | soldat 47 helm seite | du r nah
> Die Marine-Brigade Ehrhardt marschiert durch das Brandenburger Tor. Auf den Stahlhelmen ist mit weißer Farbe ein Hakenkreuz gemalt. Du hast das Zeichen schon irgendwo gesehen, auf einer Kachel vielleicht.
? Stehen bleiben und zusehen. {helm_gesehen}
{wenn august.lebt}? Mit dem Vater zum Generalstreik gehen. {helm_gesehen, august.bez +2, ruf_grund +1}
` },
{ id: 'maass', art: 'fest', zeit: '1921-02..1921-11', bei: 'osth schm werkst zirk', rolle: { kommissar: 'neu: maass' }, dann: 'trifft kommissar', wenn: 'geld >= 2 | scheune', t: `
@ halle nacht | kommissar ml | kiste 56 92 s110 | du r leder
> Eine Ladung für Kaunas. Auf dem Zettel steht „Nähmaschinen“, aber so schwer sind Nähmaschinen nicht. Du hast sie trotzdem geflogen. Bei der Rückkehr steht ein Kriminalkommissar an der Halle. Er heißt Maaß, putzt sich die Brille und wartet, bis du von selbst redest.
? Schweigen. {schmuggel ~maass #akte, maass.weiss = 1} -> still
? Einen Namen nennen, der nicht deiner ist. {schmuggel ~maass #akte, schuld +1, maass.weiss = 2}
? Gestehen. {schmuggel ~maass #akte, vorstrafe #strafregister, geld -1}
-> ende
:still
kommissar: Gut. Dann lege ich das einmal zu den Sachen, die Zeit haben.
` },
{ id: 'kasulke', art: 'fest', zeit: '1923-11-10..1923-12-20', bei: 'berlin', held: 'alle', rolle: { nachbarin: 'neu: kasulke' }, dann: 'trifft nachbarin', t: `
@ treppe | nachbarin l | du r tasche
> Frau Kasulke von gegenüber steht im Treppenhaus. Sie bittet nicht. Sie sieht nur auf den Sack, den du die Treppe hochträgst.
? Ihr die Hälfte der Kartoffeln geben. {kartoffeln ~kasulke, kasulke.bez +3}
? Guten Abend sagen und aufschließen. {kartoffeln_nein ~kasulke, kasulke.bez -2}
` },
{ id: 'odeonsplatz', ort: 'München', art: 'tag', zeit: '1923-11-09', bei: 'zirk junk', wahl: 'In München sein, wo etwas geschehen soll.', t: `
@ strasse rauch | goering ml weit sitzt wunde mantel | polizist 62 weit liegt | sa l weit | du r nah angst
> Vor der Feldherrnhalle fallen Schüsse, eine Minute lang. Hitlers Leute wollten die Macht, die Polizei hat die Straße gesperrt. Ein Mann schleppt sich mit einer Wunde in der Hüfte hinter einen Steinlöwen. Es ist Göring[goering.merkt ? , dein letzter Kommandeur].
? Ihm einen Arzt holen. {odeonsplatz, goering_geholfen, goering.merkt = 2}
? Dem jungen Polizisten helfen, der neben dir liegt. {odeonsplatz, ruf_truppe +1}
? Weggehen. {odeonsplatz}
` },
{ id: 'november23', art: 'tag', zeit: '1923-11-09', bei: 'zirk junk', wahl: 'Den Lohn abholen, bevor er nichts mehr wert ist.', t: `
@ strasse | du ml tasche geht weit | koffer 40 92 s110 | koffer 52 92 s110 | frau r
> Der Lohn füllt zwei Säcke. Am Mittag kaufst du dafür Schuhe, am Abend wären es Schnürsenkel gewesen.
? Schuhe für Lene. {lene.bez +1}
? Schuhe für dich. {}
` },
{ id: 'fluss', art: 'fest', zeit: '1920-09..1923', bei: 'kol', t: `
@ fluss | see 66 36 s110 g200 | krokodil 40 90 s100 | fremder 22 weit hemd barhaupt winkt
> Der Magdalena führt Hochwasser. Auf einer Sandbank winkt ein Mann mit einem Hemd, und neben ihm liegt etwas, das ein Baumstamm sein könnte und keiner ist.
? Auf dem Wasser aufsetzen. {gerettet +1, kunst +1} -> ja
? Den Postsack abwerfen, damit er etwas zum Werfen hat. {ruf_truppe +1}
-> ende
:ja
> Er heißt Aurelio, hat Fieber und ein Notizbuch voller Käfer. Einen davon schenkt er dir. Der Käfer sitzt noch heute auf dem Armaturenbrett.
` },
{ id: 'schmied', art: 'fest', zeit: '1922-06..1923', bei: 'mosk', t: `
@ werkstatt schnee | arbeiter l lacht pelzmuetze | du r
> Der Schmied, von dem du Russisch lernst, hat sieben Wörter für Hunger und eines für Aluminium. Heute bringt er dir das Wort für „morgen“ bei. Er lacht dabei.
? Ihm dein Brot geben. {ruf_truppe +1, wissen +1}
? Ihm das Schweißen von Duralumin zeigen. {motor +1}
` },
{ id: 'schacher', zeit: '1922-06..1923', wenn: 'geld >= 4', t: `
@ stube | alte ml +geige traurig | du r mantel homburg
> Eine Witwe verkauft dir eine Geige für Butter.
alte: Werden Sie sie manchmal spielen?
? „Ja“, sagen. {geige, schuld +1}
? Ihr die Butter schenken. {geld -1, ruf_truppe +1}
` },
] });
})();

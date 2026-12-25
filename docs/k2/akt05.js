(() => {
'use strict';
/* Akt V: Splitter, 1919–1923. Zeitraffer-Fassung.
   erbe: Wege für alle, die nach dem Tod von Hannes die Akte weiterführen (Lene, Partner, Kinder). */
K2.akt({ nr: 5, titel: 'Splitter', zeit: '1919-02..1923', frage: 'Wovon haben Sie gelebt?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1923-11-09': ['Ein Brot kostet heute zweihundert Milliarden Mark, und morgen kostet es mehr. In München haben Hitler und seine Leute in der Nacht die Regierung für abgesetzt erklärt. Mittags wollen sie durch die Stadt marschieren.', 'Was tust du an diesem Freitag?'],
},
fakten: {
  beute_post: 'Du hast der Mutter von Aske die letzte Seite aus seinem Notizbuch geschickt.', beute_offen: 'Du hast der Mutter von Aske geschrieben, dass du ihn abgeschossen hast. Sie hat geantwortet.',
  tiedens_besuch: 'Der Luftschiffer Tiedens war 1922 an dem Stein für die sechzehn Toten von Goole und danach bei dir in Berlin.', tiedens_ohne: 'Der Luftschiffer Tiedens hat dir 1922 vom Stein in Goole geschrieben, und du hast nicht geantwortet.',
  becher_brot: 'Du hast 1923 deinen silbernen Siegesbecher gegen zwei Brote getauscht.',
  dorf: 'Du warst dabei, als im Baltikum ein Dorf angezündet wurde.', dorf_gegangen: 'Du bist im Baltikum desertiert, als ein Dorf brennen sollte.', schmuggel: 'Du hast 1921 geschmuggelt.', kartoffeln: 'Du hast im Winter 1923 deine Kartoffeln mit Frau Kasulke geteilt.', kartoffeln_nein: 'Du hast im Winter 1923 Frau Kasulke vor der Tür stehen lassen.',
  willi_geholt: 'Du hast Willi 1919 aus einem umstellten Haus geholt.', willi_gelassen: 'Du hast Willi 1919 in einem umstellten Haus gelassen.', spanisch: 'Du hast in Kolumbien Spanisch gelernt.', interview: 'Dora Lewin hat über dich geschrieben.',
  odeonsplatz: 'Du warst am 9. November 1923 am Odeonsplatz.', vorstrafe: 'Du bist wegen Schmuggels vorbestraft.', helm_gesehen: 'Du hast 1920 zum ersten Mal das Zeichen auf den Helmen gesehen.', russisch: 'Du hast in Moskau Russisch gelernt.', geige: 'Du hast ein Wohnzimmer voller Sachen, die andere 1923 verkaufen mussten.',
},
stationen: {
post: { n: 'Luftpost Berlin–Weimar', zeit: '1919-02-06..1920-03', ort: 'Johannisthal', bei: 'berlin flug zivil', tuer: 'Luftpost fliegen.', ruf: 'Die Deutsche Luft-Reederei bringt Briefe und Zeitungen von Berlin nach Weimar. Zum ersten Mal fliegst du für den Frieden.', dann: 'geld +1, blind +1', weiter: 'kol junk zirk werkst', t: `
@ luft | doppel 54 50 s180 g-24
> In Weimar tagt die Nationalversammlung, und die Zeitungen sollen vor dem Mittagessen dort sein. Du sitzt offen im Wind, auf dem alten Beobachterplatz stapeln sich die Säcke. Zum ersten Mal wirfst du etwas ab, worauf unten jemand wartet.`, weg: `
@ flugplatz regen | herr l +brief | du mr leder barhaupt | doppel 72 64 s100 boden steht
> Im März 1920 putschen Offiziere in Berlin, vier Tage lang steht alles still. Danach fehlt das Benzin, und die Sieger verbieten den Deutschen den Flugzeugbau. Dein Chef lässt die Säcke mit der letzten Post stehen und bezahlt dich aus der eigenen Tasche.
herr: Junkers in Dessau baut trotzdem weiter, ganz aus Metall. Und in Kolumbien suchen Deutsche einen, der Post über den Urwald fliegt. Drüben fragt keiner, wer den Krieg verloren hat.
> Am Zaun wirbt ein Flugzirkus für den Sommer. Und dein Vater hat einen Schuppen gemietet, größer als der alte. Er hat dir noch nichts davon gesagt, aber das Schild ist schon bestellt.
?? Wie geht es weiter?` },
balt: { n: 'Baltikum', zeit: '1919-02..1920-03', ort: 'Riga', bei: 'flug soldat rechts ausland', tuer: 'Mit einem Freikorps ins Baltikum.', ruf: 'Freiwillige, die nach dem Krieg weiterkämpfen, gegen die Rote Armee und bald gegen alle. Man verspricht euch Land.', dann: 'ruf_partei +1, geld +1', weiter: 'kol osth zirk fabr', t: `
@ wald abend | freikorps l lacht +glas | freikorps ml froh | pferd 58 88 s80 | du r
> Der Krieg ist aus, aber hier hat es niemandem jemand gesagt. Die Regierung heißt jede Woche anders. Am Lagerfeuer verteilen sie schon das Land, das ihnen nicht gehört.`, weg: `
@ bahnhof schnee | offizier l | du mr leder barhaupt | freikorps r muede
> Das Land, das sie euch versprochen haben, bekommt ihr nicht. Die Letten jagen euch hinaus, und die eigene Regierung will von euch nichts mehr wissen. Im Winter geht ihr zu Fuß über die Grenze nach Ostpreußen, und hinter euch brennen die Höfe.
offizier: Der Handel in Danzig nimmt Leute wie uns. Keine Fragen, gute Preise. Oder Sie gehen ganz weit fort. In Kolumbien fliegen Deutsche die Post.
> Ein Flugzirkus sucht jemanden für die Loopings. Und in Berlin suchen die Fabriken Dreher. Dort müsstest du nur erklären, wo du im letzten Jahr gewesen bist.
?? Wo fängst du neu an?` },
poli: { n: 'Polizeiflieger', zeit: '1919-02..1920-03', ort: 'Berlin', bei: 'berlin flug soldat', tuer: 'Zu den Fliegern der Polizei.', ruf: 'Dieselbe Maschine wie im Krieg, nur grün gestrichen. Du beobachtest Berlin von oben.', dann: 'geld +1', weiter: 'junk zirk fabr mosk', t: `
@ strasse | doppel 56 22 s90 g-20 | menge 34 92 s110 vorn | august 78 nah ernst
> Die alte Maschine, neue Farbe. Du kreist über Demonstrationen und meldest Kopfzahlen. Manchmal ist dein Vater einer der Köpfe.`, weg: `
@ buero | offizier l +brief | du mr leder barhaupt
> Im Friedensvertrag steht: keine deutschen Militärflugzeuge. Nun haben die Sieger gemerkt, dass eure Polizeimaschinen auch welche sind. Die Staffel wird aufgelöst, die Flugzeuge werden zersägt.
offizier: Junkers sucht Piloten für ein Verkehrsflugzeug aus Blech. Ein anderes Angebot habe ich nicht aufgeschrieben. Junkers baut nämlich auch in Moskau, und davon weiß ich nichts.
> Am Zaun hängt das Plakat eines Flugzirkus. Und die Fabriken stellen ein, schlecht bezahlt, aber mit Dach.
?? Was machst du ohne Staffel?` },
barr: { n: 'Barrikaden Berlin', zeit: '1919-02..1920-03', ort: 'Berlin-Lichtenberg', bei: 'berlin links zufuss', tuer: 'Mit dem Vater nach Lichtenberg, auf die Barrikaden.', ruf: 'Arbeiter gegen Freikorps, mitten in Berlin. Du bist zu Fuß, und du kennst manche auf der anderen Seite.', dann: 'ruf_grund +1', weiter: 'fabr werkst mosk', t: `
@ strasse rauch | litfass 40 88 s90 | freikorps l weit helm zeigt | freikorps 28 weit helm | arbeiter 58 weit kniet | du r nah
> Im März gilt in Lichtenberg der Schießbefehl. Hinter der Litfaßsäule liegen Pflastersteine, davor steht ein Flammenwerfer. Den Mann, der ihn trägt, kennst du aus der Champagne.`, weg: `
@ strasse nacht | arbeiter l | du mr mantel schieber | august r muede
> Die Barrikaden sind fort, die Löcher in den Hauswänden sind noch da. In Lichtenberg haben sie Leute an die Friedhofsmauer gestellt, manche nur wegen einer Armbinde. Du trägst deine seit März nicht mehr und wechselst trotzdem die Straßenseite.
arbeiter: Junkers sucht Leute für Moskau. Ein Werk für Flugzeuge, bei den Sowjets. Da wärst du weit weg, und die Papiere machen sie dir auch.
august: Oder du bleibst. Ich habe einen Schuppen gemietet. Und wenn es der nicht wird, nimmt dich die Fabrik.
?? Bleibst du in Berlin?` },
schm: { n: 'Schmuggelflüge', zeit: '1919-02..1920-03', ort: 'Königsberg', bei: 'flug grau', tuer: 'Nachts über die Grenze fliegen, gegen bar.', ruf: 'Schmuggel. Der Herr mit dem Pelzkragen zahlt in Dollar und will nur wissen, ob du im Dunkeln landen kannst.', dann: 'geld +2, blind +1', weiter: 'osth kol zirk werkst', t: `
@ huegel nacht | doppel 60 34 s110 g200 h8 | fremder l +lampe | kiste 40 92 s80
> Kaffee hinaus, Fett herein, dazwischen Kisten, über die man nicht spricht. Zwei Taschenlampen auf einer Wiese sind der Flughafen.`, weg: `
@ scheune nacht | herr l +glas | du mr leder barhaupt | auto 74 70 s110
> Im Februar brennen auf der Wiese drei Taschenlampen statt zwei. Du ziehst wieder hoch, bevor die Räder das Gras berühren, und hinter dir schießt die Grenzpolizei in die Luft. Zum Glück nur in die Luft.
herr: Schade um die Wiese. In Danzig brauche ich jemanden am Boden, der rechnen kann. Dieselbe Ware, nur mit Schreibtisch.
> Du kannst auch aufhören. In Kolumbien fliegen Deutsche ganz legal die Post, ein Flugzirkus sucht einen Kunstflieger, und dein Vater schreibt, er habe einen Schuppen gemietet und brauche dich.
?? Machst du mit dem Herrn weiter?` },
arb: { n: 'Ohne Arbeit', zeit: '1919-02..1920-03', ort: 'Berlin', bei: 'berlin arm', tuer: 'In Berlin bleiben und Arbeit suchen.', ruf: 'Es gibt keine. Vor dem Amt stehen Hunderte Flieger, Matrosen und Leutnants in derselben Schlange.', dann: 'schulden +1', weiter: 'fabr zirk werkst osth', erbe: 'fabr werkst', t: `
@ amt +schreibtisch | beamter ml barhaupt | du r muede
> [held = hannes ? Flugzeugführer, 21, ledig, sucht. Der Mann am Schalter fragt, was du außer Fliegen kannst. | Ihr seid einer weniger am Tisch, und die Miete ist dieselbe. Die Mutter näht jetzt Hemden aus Tragflächenleinen, und du nähst mit.]`, weg: `
@ amt | beamter l +buch | du r
{wenn held = hannes}> Ein Jahr lang hast du jeden Dienstag einen Stempel bekommen. An diesem Dienstag sieht der Mann am Schalter zum ersten Mal hoch.
{wenn held = hannes}beamter: Sie sind doch der mit den Motoren. Die Fabrik in Oberschöneweide stellt Dreher ein. Sie müssten morgen früh um sechs dort sein.
{wenn held = hannes}> Um sechs kannst du auch woanders sein. Ein Flugzirkus zieht über die Dörfer und sucht jemanden, der sich auf den Kopf stellt. In Danzig handelt ein alter Kamerad mit Dingen, über die er nicht schreibt. Und dein Vater hat einen Schuppen gemietet und tut so, als sei das Zufall.
{wenn held != hannes}> Von der Unterstützung wird keiner satt. Ein Brief von der Fabrik sagt, dass sie Frauen nehmen, für die Hälfte des Lohns. Und da ist der Schuppen, den August gemietet hat, als er noch zwei Leute dafür hatte. Jemand muss die Bücher führen und bald mehr als das.
?? Wovon wollt ihr leben?` },
kol: { n: 'Kolumbien, SCADTA', zeit: '1920-06..1923', ort: 'Barranquilla', bei: 'ausland flug zivil', tuer: 'Nach Kolumbien, Post fliegen.', ruf: 'Deutsche Flieger haben dort eine Linie gegründet. Schwimmerflugzeuge, Urwald, ein Fluss als Landkarte.', dann: 'spanisch, geld +2', weiter: 'sued lh eig film', t: `
@ fluss | see 58 40 s150 g-24 | krokodil 40 88 s90
> Der Fluss ist die Karte. Eine Junkers auf Schwimmern bringt Post in acht Stunden dorthin, wohin der Dampfer acht Tage braucht. Auf dem Fluss treiben Baumstämme, die Augen haben.`, weg: `
@ hafen | kellner r weit +glas | herr l +brief | du mr hemd barhaupt
> Im Dezember 1923 kommt ein Brief von zu Hause mit Marken für vier Milliarden Mark. Eine Woche später kommt der nächste: Die Mark ist wieder eine Mark, die Leute kaufen Brot, ohne zu rennen, und in Berlin reden sie von einer großen Fluggesellschaft.
herr: Bleiben Sie, Wieland. Wir wollen über die Anden. Das hat noch niemand mit Fahrgästen gemacht.
> Mit dem Geld, das du hier gespart hast, könntest du in Deutschland eine eigene kleine Fluglinie aufmachen oder bei einer großen als Pilot anfangen. Oder du gehst zum Film. Ein Regisseur aus Babelsberg hat gefragt, ob du auch abstürzen kannst.
?? Bleibst du in Südamerika?` },
junk: { n: 'Junkers-Luftverkehr', zeit: '1920-06..1923', ort: 'Dessau', bei: 'flug zivil', tuer: 'Zu Junkers, Fahrgäste fliegen.', ruf: 'Das erste Verkehrsflugzeug ganz aus Metall. Vier Leute in einer Kabine, und vorn im Freien sitzt du.', dann: 'mehrmot +1, geld +1', weiter: 'lh eig lip dvs', t: `
@ flugplatz | f13 60 64 s170 boden steht | dame l froh | herr ml +koffer | du r leder haube
> Ein Flugzeug ganz aus Metall, mit einer Kabine, in der man den Hut aufbehalten kann. Die Fahrgäste bekommen Watte für die Ohren und eine Tüte. Du bekommst einen Fahrplan.`, weg: `
@ buero | herr l +brief | du mr leder barhaupt | ju52 74 62 s120 boden steht
> Dein Flugbuch ist voll. In drei Jahren hast du zweitausend Menschen befördert und nur einmal einen Hut verloren. Nun redet Berlin davon, alle Fluglinien zu einer einzigen zusammenzulegen.
herr: Wer dann einen Platz im Cockpit will, sollte sich früh hinsetzen. Oder Sie machen eine eigene Linie auf. Eine Maschine, ein Schalter. Rechnen können Sie ja.
> Zwei andere Angebote stehen in keiner Zeitung. Die Verkehrsfliegerschule sucht Lehrer und bildet dort auffällig viele junge Männer aus. Und ein Major ohne Uniform hat gefragt, ob du Russland kennst.
?? Was machst du als Nächstes?` },
zirk: { n: 'Flugzirkus', zeit: '1920-06..1923', ort: 'Leipzig', bei: 'flug zivil presse', tuer: 'Mit einem Flugzirkus über die Dörfer ziehen.', ruf: 'Loopings, Taschentücher, Fallschirme. Du bekommst Geld dafür, dass es gefährlich aussieht.', dann: 'kunst +2, ruf_presse +1', weiter: 'film eig seg lh', t: `
@ tribuene | doppel 70 30 s130 g-30 r170 | menge 40 98 s90 vorn
> Zehntausend Leute wollen sehen, dass nichts passiert, und die Hälfte hofft auf das Gegenteil. Ein Kollege hebt mit der Flügelspitze ein Taschentuch auf. Beim dritten Mal bleibt das Taschentuch liegen, und er auch.`, weg: `
@ zelt abend +tisch | regisseur l zeigt | du mr leder barhaupt | flieger r muede
> Als das Geld nichts mehr wert war, kamen trotzdem alle und bezahlten mit Eiern. Jetzt hat das Geld wieder einen Wert, und niemand gibt es aus. Der Direktor verkauft das Zelt. Am letzten Abend sitzt ein Mann aus Babelsberg in der ersten Reihe.
regisseur: Können Sie das noch einmal machen, nur näher an der Kamera? Und beim zweiten Mal bitte abstürzen.
> Dein Kollege will in die Rhön. Dort fliegen Studenten ohne Motor, sagt er, weil man ihnen das nicht verbieten kann. Du könntest auch Fahrgäste fliegen, mit Fahrplan und Krawatte. Oder von deinem Anteil eine Maschine kaufen und eine eigene Linie aufmachen, Berlin–Ostsee.
?? Was kommt nach dem Zirkus?` },
fabr: { n: 'Fabrik und Inflation', zeit: '1920-06..1923', ort: 'Berlin', bei: 'berlin arm links', tuer: 'In die Fabrik, an die Drehbank.', ruf: 'Jeden Morgen um sechs. Der Lohn reicht für die Woche, solange das Geld die Woche übersteht.', dann: 'motor +1, august.bez +1', weiter: 'bau seg lh', erbe: 'bau seg', einstieg: 1, t: `
@ fabrik | arbeiter l | du ml kittel | arbeiter r weit
> [held = hannes ? Du drehst Bolzen für Maschinen, die nicht fliegen. | Sie nehmen dich, weil deine Hände schnell sind und du nicht schwatzt.] Am Freitag gibt es die Lohntüte. Sie wird jeden Monat dicker, und was man dafür bekommt, wird jeden Monat weniger.`, weg: `
@ fabrik abend | arbeiter l | du mr
> Im Herbst 1923 wird der Lohn zweimal am Tag gezahlt, in Waschkörben, und du rennst damit zum Bäcker. Im November kostet ein Brot zweihundert Milliarden Mark. Im Dezember kostet es dreißig Pfennig, und in der Fabrik ist es plötzlich ruhig. Wer Arbeit hat, wird gezählt.
arbeiter: Die Hälfte muss gehen. Zwei Straßen weiter macht eine kleine Flugzeugfabrik auf. Seit letztem Jahr darf man wieder bauen, wenn der Motor klein genug ist.
{wenn held = hannes}> Sie suchen einen, der zeichnen und rechnen kann. In deiner Schublade liegt ein eigener Entwurf. In der Rhön fliegen Studenten ohne Motor und brauchen einen, der es ihnen zeigt. Und die Linien, die Fahrgäste fliegen, suchen Piloten. Seit drei Jahren hast du nicht mehr am Steuer gesessen.
{wenn held != hannes}> Dort suchen sie Näherinnen für die Bespannung. Und auf der Wasserkuppe in der Rhön bauen junge Leute Segelflugzeuge. Sie suchen jemanden, der sauber nähen und leimen kann, und dort oben kostet das Leben nichts.
?? Wohin gehst du, wenn sie dich nicht mehr brauchen?` },
osth: { n: 'Schwarzer Handel', zeit: '1920-06..1923', ort: 'Danzig', bei: 'grau flug', tuer: 'Nach Danzig, in den schwarzen Handel.', ruf: 'Dollar, Zigaretten, Häuser. In der Inflation wird reich, wer keine Mark annimmt.', dann: 'geld +3, schuld +1', weiter: 'eig lip film', t: `
@ salon | klavier 60 90 s110 | herr l nah traurig | du r anzug homburg
> Wer Dollar hat, kauft ein Haus. Du hast Dollar. Der Mann, der dir seines verkauft, trägt seinen besten Anzug und bittet dich, das Klavier stehen zu lassen.`, weg: `
@ salon abend | herr l +glas | du mr anzug barhaupt | klavier 78 88 s80
> Am 15. November gibt es eine neue Mark, und über Nacht ist dein Geschäft keines mehr. Deine Partner haben Danzig verlassen, einer davon durch das Fenster. Du hast noch Dollar im Klavier.
herr: Nehmen Sie das Geld und werden Sie anständig. Kaufen Sie ein Flugzeug und machen Sie eine Linie auf. Oder gehen Sie zum Film, das ist fast dasselbe wie Handel.
> Er weiß noch etwas Drittes. Die Reichswehr schickt heimlich Flieger nach Russland, in einen Ort namens Lipezk. Dort zahlt man gut, und niemand fragt nach dem Klavier.
?? Was machst du mit dem Rest?` },
mosk: { n: 'Junkers in Moskau', zeit: '1920-06..1923', ort: 'Fili bei Moskau', bei: 'ausland flug osten', tuer: 'Nach Moskau, zu Junkers.', ruf: 'Dort entsteht ein Flugzeugwerk, das es offiziell nicht gibt. Deutschland darf nicht bauen, Russland kann es noch nicht.', dann: 'russisch, wissen +1', weiter: 'lip bau lh', t: `
@ halle schnee | f13 60 70 s110 boden steht | arbeiter l kittel pelzmuetze | arbeiter ml muede | du r mantel pelzmuetze
> Eine leere Halle, dreihundert Arbeiter, die Hunger haben, und ein Vertrag, den es offiziell nicht gibt. Am Abend spielt jemand auf dem Dach Ziehharmonika. Du lernst Russisch von einem Schmied.`, weg: `
@ fabrik schnee | russe l | du mr mantel pelzmuetze | herr r +brief
> Das Werk läuft schlecht. Moskau zahlt zu spät, Berlin zahlt gar nicht, und beide sagen, die anderen seien schuld. Der Schmied, von dem du Russisch gelernt hast, bringt dir zum Abschied ein Messer.
herr: Ich schließe hier bald ab. Aber vierhundert Kilometer weiter richtet die Reichswehr eine Fliegerschule ein. Geheim. Sie können Russisch und halten den Mund, beides sucht man dort.
> Du kannst auch nach Hause. In Berlin darf man wieder kleine Flugzeuge bauen, und in deiner Schublade liegt ein Entwurf. Oder du fliegst Fahrgäste. Alle reden davon, dass die vielen kleinen Linien bald eine einzige große werden.
?? Bleibst du in Russland?` },
werkst: { n: 'Eigene Werkstatt', zeit: '1920-06..1923', ort: 'Johannisthal', bei: 'berlin werkstatt', tuer: 'Mit dem Vater eine eigene Werkstatt aufmachen.', ruf: 'Motorräder, Pumpen, alles mit einem Motor. Auf dem Schild steht „Wieland & Sohn“.', dann: 'motor +1, august.bez +2, schulden +1', weiter: 'eig bau seg film', erbe: 'bau seg', t: `
@ werkstatt +werkbank | motor 54 56 s70 | august l froh | du r
> [held = hannes ? Auf dem Schild steht „Wieland & Sohn“. Dein Vater hat es selbst gemalt und steht jeden Morgen kurz davor. | Auf dem Schild steht „Wieland & Sohn“. Niemand nimmt es ab. Du machst die Bücher und lernst, einen Vergaser zu reinigen.] Ihr repariert Motorräder, Pumpen und einmal eine Orgel.`, weg: `
@ werkstatt abend | august l +schluessel | du mr
> Ihr habt die Inflation überstanden, weil ihr in Eiern, Kohlen und einmal in einem Klavier bezahlt worden seid. Seit Dezember ist das Geld wieder etwas wert. Jetzt wollen alle ihre Rechnungen bezahlen, und niemand hat welches.
{wenn august.lebt & held = hannes}august: Der Schuppen trägt einen von uns, nicht zwei. Du hast noch einen Entwurf in der Schublade, ich habe ihn gesehen. Bau das Ding.
{wenn august.lebt & held != hannes}august: Der Schuppen trägt einen von uns, nicht zwei. Geh du. Du hast noch etwas vor dir.
{wenn held = hannes}> Eine kleine Fabrik würde dich als Konstrukteur nehmen. Mit einem Kredit könntest du auch eine eigene Fluglinie aufmachen, eine Maschine, ein Schalter. In der Rhön fliegen sie ohne Motor. Und ein Filmmann, dessen Wagen du repariert hast, braucht einen Flieger, der abstürzen kann.
{wenn held != hannes}> Eine kleine Flugzeugfabrik sucht Näherinnen für die Bespannung. In der Rhön bauen Studenten Segelflugzeuge und brauchen Hände, die nähen und leimen können.
?? Wohin gehst du?` },
},
szenen: [
{ id: 'willi_haus', art: 'fest', zeit: '1919-03-06..1919-03-13', bei: 'berlin', wenn: 'willi.lebt & willi.kennt', t: `
@ strasse rauch | freikorps l zeigt helm | freikorps ml helm | freikorps m weit | du r
> Willi sitzt im dritten Stock eines Hauses in Lichtenberg, bei den Aufständischen. Davor stehen Männer, die du aus dem Krieg kennst.
freikorps (zorn): Ich zähle bis hundert. Dann räumen wir das Haus.
?? Bis hundert ist nicht viel Zeit. Was tust du?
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
?? Willi will wissen, zu wem er gehen soll. Was schreibst du ihm?
? „Komm zu mir, ich finde etwas.“ {willi.weg = keine, willi.bez +1, willi.schuld +1}
?> Er antwortet mit einem einzigen Wort: „Wann?“
? „Zu denen, die Brot verteilen.“ {willi.weg = rot, willi.bez +1}
?> Er antwortet, Brot hätten sie beide. Aber die mit den roten Binden würden wenigstens nicht dazu singen.
? Nichts. Du kommst nicht dazu. {willi.weg = braun, willi.bez -1}
?> Im nächsten Brief steht keine Frage mehr. Er habe jetzt Stiefel, schreibt er, neue.
` },
{ id: 'dorf', art: 'fest', zeit: '1919-05..1919-11', bei: 'balt', rolle: { fuehrer: 'neu: dietz' }, dann: 'trifft fuehrer', t: `
@ dorf abend | fuehrer l zeigt | freikorps ml helm | du r
> Aus einem Haus am Waldrand ist geschossen worden, sagt Dietz. Aus welchem, weiß er nicht. Einer seiner Leute hat einen Fotoapparat dabei.
fuehrer: Dann eben alle Häuser.
?? Sie holen Benzin. Was tust du?
? Mitgehen, wie befohlen. {dorf ~dietz #foto, schuld +3, nerven +2, folge dorf_erpressung 1934-01..1934-11} -> mit
? An den Pferden bleiben und nicht hinsehen. {dorf ~dietz #foto, schuld +2, folge dorf_erpressung 1934-01..1934-11} -> pferde
? Dietz verlassen, noch in dieser Nacht und ohne Sold. {dorf_gegangen, nerven +1, dietz.bez -3} -> weg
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
?> Am Sonntag steht es in der Vossischen, als Überschrift. Es ist der erste Satz über das Fliegen, den in deiner Straße alle verstehen.
? „Schreiben Sie, dass es herrlich ist.“ {dora.bez +1, ruf_presse +1, interview #zeitung}
?> Sie schreibt es auf und malt ein Fragezeichen dahinter. Gedruckt wird es ohne.
? „Nichts für die Zeitung.“ {dora.bez +2}
?> Sie klappt das Heft zu und steckt sich den Stift hinter das Ohr. „Dann erzählen Sie es eben mir“, sagt sie.
` },
{ id: 'goole_stein', art: 'fest', zeit: '1922-02-25..1922-08', wenn: 'goole_stellt & held = hannes', t: `
= brief
@ hafen | tiedens22 l +brief | schiff 70 60 s90
> Ein Brief aus Hamburg, in der Schrift eines Mannes, der Logbücher geführt hat. Es ist Tiedens. Seit Goole hast du nichts mehr von ihm gehört.
~ Lieber Wieland, ich fahre jetzt als Steuermann auf einem Holzdampfer. Im Februar lagen wir in Goole. Ich hatte mir den Hafen nicht ausgesucht, aber ich habe auch nicht widersprochen.
@ friedhof regen | tiedens22 l weit hinten | hafenfrau mr | alter_ r weit
~ Auf dem Friedhof haben sie einen Stein enthüllt, ein aufgeschlagenes Buch aus weißem Marmor, mit sechzehn Namen. Ich habe mich ganz hinten hingestellt. Eine Frau hat mich lange angesehen und gesagt: „Sie sind der, der sich damals gemeldet hat.“ Ich habe Ja gesagt, auf Englisch. Das kann ich jetzt.
~ Sie hat mir nicht die Hand gegeben. Sie ist einen Schritt zur Seite gegangen, damit ich besser sehe.
?? Er schreibt nicht, ob er eine Antwort erwartet. Was tust du?
? Ihm schreiben: „Kommen Sie vorbei, wenn Sie in Berlin sind. Es gibt Kaffee mit Milch.“ {nerven -1, tiedens_besuch}
?> Er kommt im Herbst, in einem Mantel, der nach Teer riecht. Ihr redet über das Wetter und über Holzpreise. Beim Gehen gibt er dir die Hand, wie damals am Kai.
? Den Brief zu deinen Papieren legen und nicht antworten. {tiedens_ohne}
?> Du liest ihn noch zweimal in diesem Jahr. Im nächsten steht der Name des Holzdampfers in der Zeitung, unter „Vermisst“.
= druck
> Den Stein gibt es wirklich. Er wurde am 12. Februar 1922 auf dem Friedhof von Goole enthüllt. Tiedens und sein Brief sind erfunden.
` },
{ id: 'beute_mutter', ort: 'Berlin', art: 'fest', zeit: '1920-01..1921-10', wenn: 'beute_seite & held = hannes & !bei.fern & !bei.haft', t: `
@ stube nacht +tisch | du mr sitzt +brief | bett 24 94 s80
> Im Futter deiner alten Fliegerjacke knistert etwas. Es ist die Seite aus dem Notizbuch von Aske, dem Beobachter, den du im April 1917 abgeschossen hast. „An Mutter: Hier oben ist es ganz sicher.“ Auf der Rückseite steht die Adresse in Norwich.
> Post nach England geht wieder.
?? Seine Mutter hat das hier nie bekommen. Was tust du mit der Seite?
? Sie hinschicken, ohne Absender. {beute_post}
?> Du kaufst einen Umschlag und gehst dreimal am Briefkasten vorbei. Danach hörst du nichts mehr davon. Das wolltest du ja.
? Sie hinschicken und dazuschreiben, wer du bist. {beute_post, beute_offen, nerven +1}
?> Nach sieben Wochen kommt ein Brief, mit Lineal geschrieben, damit die Zeilen gerade werden. „Er hat mir immer geschrieben, es sei sicher. Ich habe es ihm nie geglaubt. Hat er Angst gehabt?“ Du schreibst zurück, er habe bis zuletzt gezählt. Das ist wahr.
? Sie zurück ins Futter stecken und die Naht zunähen. {}
?> Du nähst schlecht. Man fühlt die Stelle mit dem Daumen, wenn man weiß, wo sie ist.
` },
{ id: 'egon_zurueck', ort: 'Berlin', art: 'fest', zeit: '1920-02..1923-06', wenn: 'egon.lebt & egon.fort', t: `
@ strasse regen | egon l mantel barhaupt froh +stock | du r
{dann egon.fort = 0}
> Vor dem Haus steht einer in einem englischen Mantel ohne Abzeichen. Du erkennst ihn erst am Lachen. Egon von Rathen hat drei Jahre Lager hinter sich[datum >= 1920-07-01 ? , und danach hat es noch gedauert, bis er dich gefunden hat. | .] Das Bein ist noch dran, es biegt sich nur nicht mehr.
{wenn nl_egonweg}egon: Guten Tag, Wieland. Ich komme zu Fuß. Das letzte Stück kannte ich ja noch nicht.
{wenn !nl_egonweg}egon (lacht): Sie haben vier Mann getragen, Wieland, mich nur zwei. Das nehme ich Ihnen übel.
?? Er steht noch in der Tür. Was antwortest du ihm?
{wenn nl_egonweg}? „Ich hätte nicht gehen dürfen.“ {egon.bez +4, schuld -1} -> reue
{wenn nl_egonweg}? „Es war ein Befehl.“ {egon.bez -1} -> befehl
{wenn !nl_egonweg}? „Beim nächsten Mal tauschen wir.“ {egon.bez +2} -> ofen
? Nichts. Du schiebst ihm den Stuhl am Ofen hin. {egon.bez +1} -> ofen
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
?? Sie rückt auf dem Sofa ein Stück zur Seite. Egon winkt dich zum Schreibtisch. Zu wem gehst du?
? Zu ihr, den ganzen Abend. {elsbeth.bez +3}
?> Sie gewinnt beim Schach, beim Rauchen und beim Schweigen. Um Mitternacht sagt sie, du dürfest wiederkommen.
? Zu Egon. Es geht um Geschäfte. {egon.bez +1, geld +1, elsbeth.bez +1}
?> Es geht um drei Flugzeuge, die es offiziell nicht gibt. Als ihr fertig seid, ist das Sofa leer. Auf deinem Platz liegt ihr Buch, aufgeschlagen.
` },
{ id: 'martha_frieden', ort: 'Berlin', zeit: '1919-02..1923', wenn: 'martha.da & martha.bez >= 1 & !ehe', t: `
@ strasse | martha ml muede | du mr
> Martha arbeitet jetzt an der Charité. Ihr esst Brot auf einer Bank, und sie sagt, wie viele diese Woche gestorben sind.
?? Sie sieht dich an, zum ersten Mal an diesem Abend. Was tust du?
? Sie fragen, ob du sie morgen wieder abholen darfst. {martha.bez +2}
?> „Um sieben“, sagt sie. „Und bring Brot mit. Meins ist alle.“
{wenn morphium >= 1}? Sie um ein Rezept für Morphium bitten. {morphium +1, martha.bez -1}
?> Sie schreibt es aus, auf dem Knie, sehr leserlich. Dann steht sie auf, bevor das Brot gegessen ist.
? Zuhören und nichts sagen. {martha.bez +1}
?> Nach einer Weile redet sie von denen, die leben. Es sind mehr, als man denkt.
` },
{ id: 'helme', art: 'fest', zeit: '1920-03-13', bei: 'berlin', t: `
@ strasse | soldat l helm seite | soldat 32 helm seite | soldat 47 helm seite | du r nah
> Die Marine-Brigade Ehrhardt marschiert durch das Brandenburger Tor. Auf den Stahlhelmen ist mit weißer Farbe ein Hakenkreuz gemalt. Du hast das Zeichen schon irgendwo gesehen, auf einer Kachel vielleicht. Sie wollen die Regierung stürzen. Die Gewerkschaften rufen zum Generalstreik auf: Keiner arbeitet, bis sie wieder abziehen.
?? [august.lebt ? Dein Vater hat die Werkstatt schon abgeschlossen. | Die Straßenbahn fährt schon nicht mehr.] Was tust du?
? Stehen bleiben und zusehen. {helm_gesehen}
?> Nach vier Tagen ziehen sie wieder ab. Das Zeichen auf den Helmen behalten sie.
{wenn august.lebt}? Mit deinem Vater streiken. {helm_gesehen, august.bez +2, ruf_grund +1}
?> Vier Tage lang gibt es kein Licht, kein Wasser und keine Bahn. Dann ziehen sie ab. Dein Vater schließt die Werkstatt auf und sagt, so viel habe er noch nie mit Nichtstun erreicht.
` },
{ id: 'maass', art: 'fest', zeit: '1921-02..1921-11', bei: 'osth schm werkst zirk', rolle: { kommissar: 'neu: maass' }, dann: 'trifft kommissar', wenn: 'geld >= 2 | scheune', t: `
@ halle nacht | kommissar ml | kiste 56 92 s110 | du r leder
> Eine Ladung für Kaunas. Auf dem Zettel steht „Nähmaschinen“, aber so schwer sind Nähmaschinen nicht. Du hast sie trotzdem geflogen. Bei der Rückkehr steht ein Kriminalkommissar an der Halle. Er heißt Maaß, putzt sich die Brille und wartet, bis du von selbst redest.
?? Er weiß, dass etwas in den Kisten war, aber nicht was: Gewehre. Was sagst du ihm?
? Nichts. {schmuggel ~maass #akte, maass.weiss = 1} -> still
? Den Namen eines anderen. {schmuggel ~maass #akte, schuld +1, maass.weiss = 2}
?> Er schreibt ihn auf. Er schreibt auch auf, wie lange du gezögert hast.
? Die Wahrheit. Du hast geflogen, und du hast es geahnt. {schmuggel ~maass #akte, vorstrafe #strafregister, geld -1}
?> Er setzt die Brille auf und schreibt mit. Es gibt eine Geldstrafe und einen Eintrag im Strafregister. Zum Abschied gibt er dir die Hand.
-> ende
:still
kommissar: Gut. Dann lege ich das einmal zu den Sachen, die Zeit haben.
` },
{ id: 'kasulke', art: 'fest', zeit: '1923-11-10..1923-12-20', bei: 'berlin', held: 'alle', rolle: { nachbarin: 'neu: kasulke' }, dann: 'trifft nachbarin', t: `
@ treppe | nachbarin l | du r tasche
> Frau Kasulke von gegenüber steht im Treppenhaus. Sie bittet nicht. Sie sieht nur auf den Sack Kartoffeln, den du die Treppe hochträgst. Ihre Ersparnisse reichen seit letzter Woche noch für ein Brot.
?? Was tust du?
? Ihr die Hälfte der Kartoffeln geben. {kartoffeln ~kasulke, kasulke.bez +3}
?> Sie hält die Schürze auf und zählt nicht nach. Am Abend riecht das ganze Treppenhaus nach Bratkartoffeln.
? Guten Abend sagen und aufschließen. {kartoffeln_nein ~kasulke, kasulke.bez -2}
?> Als du dich umdrehst, ist ihre Tür schon zu. Am nächsten Tag grüßt sie nicht.
` },
{ id: 'odeonsplatz', ort: 'München', art: 'tag', zeit: '1923-11-09', bei: 'zirk junk', wahl: 'In München sein, wo etwas geschehen soll.', t: `
@ strasse rauch | goering ml weit sitzt wunde mantel | polizist 62 weit liegt | sa l weit | du r nah angst
> Vor der Feldherrnhalle fallen Schüsse, eine Minute lang. Hitlers Leute wollten die Macht, die Polizei hat die Straße gesperrt. Ein Mann schleppt sich mit einer Wunde in der Hüfte hinter einen Steinlöwen. Es ist Göring[goering.merkt ? , dein letzter Kommandeur].
?? Der Lärm ist vorbei, und niemand kümmert sich um die Verwundeten. Was tust du?
? Für Göring einen Arzt holen. {odeonsplatz, goering_geholfen, goering.merkt = 2}
?> Bis der Arzt kommt, hat ihn die Frau aus dem Haus nebenan schon verbunden. Sie heißt Ballin und ist Jüdin.
? Dem jungen Polizisten helfen, der vor dir auf dem Pflaster liegt. {odeonsplatz, ruf_truppe +1}
?> Er fragt, ob er tot ist. Nein, sagst du. Vier seiner Kameraden sind es.
? Weggehen. {odeonsplatz}
?> Hitler wird zu fünf Jahren verurteilt und ist nach neun Monaten wieder frei. Alle halten die Sache damit für erledigt.
` },
{ id: 'becher23', art: 'fest', zeit: '1923-08-20..1923-11-05', wenn: 'becher & !bei.fern & !bei.haft', t: `
@ stube +tisch | herr l barhaupt +glas | du mr
> Der silberne Becher für deinen Luftsieg hat einmal ein halbes Monatsgehalt gekostet. Der Pfandleiher stellt ihn auf die Waage und dreht ihn zum Licht. Die Gravur drückt den Preis, sagt er. Namen will niemand kaufen.
herr: Zwei Brote. Morgen sind es anderthalb.
?? Gibst du ihn her?
? Ja. Zwei Brote sind zwei Brote. {becher_brot}
?> Er schabt vor deinen Augen den Namen heraus. Es dauert keine Minute. Das Datum lässt er stehen, das stört nicht.
? Nein. Du nimmst ihn wieder mit. {nerven +1}
?> Zu Hause trinkst du Wasser daraus, denn sonst ist nichts da. Es schmeckt nach Silber.
` },
{ id: 'november23', art: 'tag', zeit: '1923-11-09', bei: 'zirk junk', wahl: 'Den Lohn abholen, bevor er nichts mehr wert ist.', t: `
@ strasse | du ml tasche geht weit | koffer 40 92 s110 | koffer 52 92 s110 | frau r
> Der Lohn füllt zwei Säcke. Jetzt am Mittag reicht er für ein Paar Schuhe, am Abend nur noch für Schnürsenkel.
?? Der Händler hat noch zwei Paar. Welches nimmst du?
? Das kleine, für Lene. {lene.bez +1}
?> Es ist zwei Nummern zu groß. Lene stopft Zeitung hinein und zieht es drei Tage lang nicht aus.
? Das große, für dich. {}
?> Auf dem Preiszettel stehen zwölf Nullen. Die Schuhe halten sieben Jahre.
` },
{ id: 'fluss', art: 'fest', zeit: '1920-09..1923', bei: 'kol', t: `
@ fluss | see 66 36 s110 g200 | krokodil 40 90 s100 | fremder 22 weit hemd barhaupt winkt
> Der Magdalena führt Hochwasser. Auf einer Sandbank winkt ein Mann mit einem Hemd. Neben ihm liegt etwas, das ein Baumstamm sein könnte und keiner ist. Es ist ein Krokodil.
?? Du fliegst die Post, und das Wasser treibt voller Holz. Wie hilfst du ihm?
? Auf dem Wasser aufsetzen und ihn holen. {gerettet +1, kunst +1} -> ja
? Ihm den Postsack hinunterwerfen, damit er sich wehren kann, und Hilfe schicken. {ruf_truppe +1}
?> Du siehst noch, dass er trifft. Am Abend holt ihn ein Boot. Sieben Briefe haben Bissspuren.
-> ende
:ja
> Er heißt Aurelio, hat Fieber und ein Notizbuch voller Käfer. Einen davon schenkt er dir. Der Käfer sitzt noch heute auf dem Armaturenbrett.
` },
{ id: 'schmied', art: 'fest', zeit: '1922-06..1923', bei: 'mosk', t: `
@ werkstatt schnee | arbeiter l lacht pelzmuetze | du r
> Der Schmied, von dem du Russisch lernst, hat sieben Wörter für Hunger und eines für Aluminium. Heute bringt er dir das Wort für „morgen“ bei. Er lacht dabei. Er hat heute noch nichts gegessen, das merkst du daran, wie er dein Brot ansieht.
?? Was gibst du ihm dafür?
? Dein Brot. {ruf_truppe +1, wissen +1}
?> Er bricht es in zwei Hälften und schiebt dir die größere zurück.
? Etwas, das ihm länger hilft: Du zeigst ihm, wie man Flugzeugblech nietet. {motor +1}
?> Am Abend hat er es heraus. Von Montag an nietet er in der Flugzeughalle, und dort gibt es Mittagessen.
` },
{ id: 'schacher', zeit: '1922-06..1923', wenn: 'geld >= 4 & !bei.fern', t: `
@ stube | alte ml +geige traurig | du r mantel homburg
> Eine Witwe verkauft dir eine Geige für Butter.
alte: Werden Sie sie manchmal spielen?
? „Ja“, sagen. {geige, schuld +1}
?> Sie glaubt es und geht. Die Geige hängt von da an an der Wand, und wer fragt, dem sagst du, sie sei verstimmt.
? Ihr die Butter schenken. {geld -1, ruf_truppe +1}
?> Dafür spielt sie dir etwas vor, im Stehen, im Mantel. Dann legt sie die Butter in den Geigenkasten.
` },
{ id: 'klara_brief', art: 'folge', zeit: '1919-03..1921-06', wenn: 'grippe_klara & held = hannes & hannes.lebt', t: `
= brief
@ [bei.haft ? lager | stube] | du ml +brief barhaupt
~ Sehr geehrter Herr Wieland, ich bin die Schwester, die Sie nicht mitnehmen sollten. Ich arbeite wieder, in Osnabrück, auf der Kinderstation.
~ Ich habe Bett für Bett aufgeschrieben, was in dem Zelt war. Der Junge auf der Trage hieß Anton Vogt. Er ist in derselben Nacht gestorben, gegen vier. Das schreibe ich nicht, um Ihnen wehzutun. Ich wollte nur nicht die Einzige sein, die es weiß.
~ Hier liegen heute vierzehn Kinder. Neun davon gehen am Sonntag nach Hause. Klara Brandt
?? Du musst nichts darauf antworten. Was tust du mit dem Brief?
? Du schreibst ihr, dass du es noch einmal so machen würdest. {nerven -1}
?> Zu Weihnachten kommt ein Blatt mit vierzehn Kinderhänden, in blauer Tinte. Eine davon hat sechs Finger, weil das Kind gewackelt hat.
? Du schreibst dir den Namen auf: Anton Vogt. {wissen +1, nerven +1}
?> Er steht auf einem Zettel in deinem Portemonnaie, hinter den Fahrscheinen. Wenn du das Portemonnaie wechselst, wechselt er mit.
` },
{ id: 'vogt_brief', art: 'folge', zeit: '1919-03..1921-06', wenn: 'grippe_vogt & held = hannes & hannes.lebt', t: `
= brief
@ [bei.haft ? lager | stube] | du ml +brief barhaupt
~ Lieber Herr Leutnant! Hier schreibt Anton Vogt, der hinten drin lag. Ich habe nur noch eine Lunge, aber die ist gut. Ich lerne Uhrmacher, da braucht man nicht viel Luft.
~ Eins, drei, fünf, sieben. Zwei, vier, sechs. Das sage ich mir heute noch auf, wenn ich nicht schlafen kann.
~ Ich habe nach der Schwester gefragt, die damals am Pfosten stand. Klara Brandt hieß sie. Sie ist am nächsten Morgen gestorben, zwischen zwei Betten. Meine Mutter hat für Sie beide eine Kerze angezündet, für die Schwester und für Sie. Ich habe ihr gesagt, dass Sie noch leben. Sie sagt, das macht nichts.
> In dem Päckchen liegt eine Taschenuhr, alt und geputzt. Sie geht zwei Minuten vor. Auf einem Zettel steht: „Absicht. Dann kommen Sie nie zu spät.“
{dann nerven -1}
` },
{ id: 'seide_brief', art: 'folge', zeit: '1919-09..1922-12', wenn: 'schirm_seide & held = hannes & hannes.lebt', t: `
= brief
@ [bei.haft ? lager | stube] | du ml +brief barhaupt froh
> Ein Umschlag ohne Absender, mit einer Fotografie darin. Ein kleiner Mann im geliehenen Anzug, neben ihm eine Frau, die einen Kopf größer ist als er. Ihr Kleid ist weiß und hat ungewöhnlich viele Nähte. Sie laufen alle oben zusammen, wie bei einem Regenschirm.
~ Es hat für das Kleid gereicht, für zwei Hemden und für ein Taufkissen. Der Pfarrer hat gefragt, woher so viel Seide kommt. Wir haben gesagt: von oben. Anna und Emil
{dann nerven -2}
> Du siehst dir das Kleid lange an. Unten am Saum, dort, wo er im Schatten liegt, ist ein kleiner Brandfleck. Sie hat ihn nicht herausgeschnitten.
` },
{ id: 'paulsen_rhoen', ort: 'Wasserkuppe, Rhön', art: 'folge', zeit: '1922-08-10..1922-09-10', wenn: '(kiste_gelandet | kiste_umgefallen) & held = hannes & hannes.lebt', t: `
@ huegel | segler 62 34 s130 g-6 | paulsen20 l nah froh | junge_ ml | [bei.fern | bei.haft ? junge_ | du] r weit
{wenn bei.fern | bei.haft}> Eine Ansichtskarte erreicht dich über drei Adressen: ein kahler Berg, viele Zelte, ein Segelflugzeug. Paulsen hat eine Lupe nötig gehabt, um so klein zu schreiben.
{wenn !bei.fern & !bei.haft}> Die Karte war sehr kurz: „Wasserkuppe, Sonntag. Kommen Sie.“ Auf dem kahlen Berg stehen Zelte und Segelflugzeuge aus Latten und Leinwand. Motoren hat man den Deutschen verboten. Wind nicht. Vor einem der Zelte verkauft ein Bäcker Rundstücke.
paulsen20: Zwanzig Sekunden, Herr Leutnant! Ich bin zwanzig Sekunden geflogen! Ganz ohne Kiste!
{wenn kiste_gelandet}paulsen20: Und beim Landen hab ich gewartet, bis das Gras einzelne Halme hatte. Genau wie Sie gerufen haben.
{wenn kiste_umgefallen}paulsen20: Und beim Landen bin ich umgefallen. Genau wie bei Ihnen. Aber diesmal war es richtig.
{dann nerven -2, motor +1}
{wenn !bei.fern & !bei.haft}> Am Abend sitzt er mit zwanzig Studenten am Feuer und zeigt ihnen, wie man sich in die Kurve legt. Er hat dafür eine Kiste mitgebracht.
{wenn bei.fern | bei.haft}> Auf dem Rand steht noch ein Satz, quer: „Die Studenten hier haben kein Geld für Flugstunden. Ich habe ihnen eine Kiste hingestellt.“
` },
] });
})();

(() => {
'use strict';
/* Akt VI: Linienverkehr, 1924–1932. Zeitraffer-Fassung. */
K2.akt({ nr: 6, titel: 'Linienverkehr', zeit: '1924..1932', frage: 'Mitgliedschaften',
fakten: {
  lipezk: 'Du warst in der geheimen Fliegerschule in Lipezk.', falscher_name: 'In Moskau liegt eine Akte mit deinem falschen Namen.', maschinenteile: 'Du hast einen Sarg als „Maschinenteile“ nach Hause begleitet.', mutter_gesagt: 'Du hast einer Mutter gesagt, wo ihr Sohn wirklich gestorben ist.',
  kalle_gelehrt: 'Du hast Kalle Jessen das Fliegen beigebracht.', kalle_verantwortung: 'Du hast Kalle gesagt, dass man für das haftet, was man fliegt.', kalle_gehorsam: 'Du hast Kalle gesagt, dass ein guter Flieger nicht fragt.', wahlflug: 'Deine Firma hat 1932 ein Flugzeug für den Wahlkampf der NSDAP vermietet.', wahlflug_nein: 'Du hast 1932 den Wahlflug abgelehnt.',
  tiedge_teilhaber: 'Hermann Tiedge ist dein Teilhaber.', entwurf: 'Du hast ein eigenes Flugzeug entworfen.', motorschaden: 'Du hast 1932 über einem Kartoffelacker einen Motorschaden vorgetäuscht.', himmelswort: 'Du hast ein politisches Wort in den Himmel geschrieben.', beese_grab: 'Du warst 1925 an Melli Beeses Grab.', konkurs: 'Deine Firma ist pleitegegangen.', taxi: 'Du fährst Taxi in Berlin.', entwurf_durchgewinkt: 'Du hast deinen Entwurf durchwinken lassen, obwohl etwas zitterte.', bild_viktor: 'In deinem Flur hängt ein Bild von Viktor Sand.',
},
stationen: {
lh: { n: 'Luft Hansa', zeit: '1924-02..1928', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Zum Linienverkehr, aus dem 1926 die Luft Hansa wird.', dann: 'blind +2, geld +2', weiter: 'lhk pol gehr', zuege: 3, t: `
> Am 6. April 1926 startet die Luft Hansa. Die Fahrgäste bekommen Decken und Schokolade. Einer betet laut bis Zürich. Danach bucht er den Rückflug.` },
eig: { n: 'Eigene Fluglinie', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin flug zivil firma', tuer: 'Wieland Luftverkehr: eine Maschine, ein Schalter, die Ostsee.', dann: 'schulden +1, ruf_presse +1', weiter: 'plei gross pol', zuege: 3, t: `
> Berlin–Sellin, dreimal die Woche, wenn das Wetter will. Deine Mutter näht die Kopfkissenbezüge. Im August seid ihr ausgebucht. Im November sitzt nur ein Vertreter für Hutnadeln darin.` },
lip: { n: 'Lipezk', zeit: '1925-06..1928', ort: 'Lipezk', bei: 'ausland flug soldat osten geheim', tuer: 'Nach Russland, an einen Ort, den es nicht gibt.', dann: 'lipezk ~nina #akte, falscher_name #akte, folge nina_verhoer 1943-02..1943-06', weiter: 'gehr lhk pol', zuege: 3, t: `
> Vor der Abreise trittst du aus dem Heer aus, in dem du nicht bist. Auf dem Pass steht ein anderer Name. Vierhundert Kilometer südlich von Moskau stehen Fokker-Jäger im Birkenwald, und alle reden Deutsch.` },
film: { n: 'Film und Kunstflug', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin flug zivil presse', tuer: 'Zum Film. Abstürzen gegen Honorar.', dann: 'kunst +2, geld +2, ruf_presse +2', weiter: 'star plei segl', zuege: 3, t: `
> Du stürzt siebenmal ab, bis der Regisseur zufrieden ist. Ernst Udet macht so etwas auch, und bei ihm sieht es aus, als hätte er gerade gefrühstückt.` },
seg: { n: 'Segelflugschule', zeit: '1924-02..1928', ort: 'Wasserkuppe', bei: 'flug zivil segeln', tuer: 'Auf die Wasserkuppe, fliegen ohne Motor.', dann: 'segel +2', weiter: 'segl pol plei', erbe: 'segl pol', t: `
> Was der Vertrag verbietet, hat einen Motor. Also fliegt ihr ohne. Junge Leute ziehen am Gummiseil, und einer von ihnen ist nach vier Minuten noch oben.` },
bau: { n: 'Flugzeugbau', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin firma werkstatt', tuer: 'Flugzeuge bauen.', dann: 'schulden +1, motor +1', weiter: 'gross plei gehr', erbe: 'gross plei', zuege: 3, t: `
> [held = hannes ? Auf dem Reißbrett liegt dein eigener Entwurf, zweisitzig, sparsam, gutmütig. Nachts stehst du auf und änderst den Flügel. | Du sitzt an der langen Nähmaschine in der Bespannerei, zwölf Meter Leinen am Stück. Die Konstrukteure gehen vorbei, ohne zu grüßen, und reden dabei deutlich genug.]` },
dvs: { n: 'Verkehrsfliegerschule', zeit: '1925-04..1928', ort: 'Schleißheim', bei: 'flug zivil lehrer geheim', tuer: 'An die Verkehrsfliegerschule, als Lehrer.', dann: 'blind +2, wissen +1', weiter: 'lhk gehr segl', t: `
> Die Schüler lernen Linienflug. Warum künftige Flugkapitäne Verbandsflug und Kartenlesen aus viertausend Metern brauchen, steht nicht im Lehrplan. Du unterschreibst den Lehrplan.` },
sued: { n: 'Südamerika bleibt', zeit: '1924-02..1928', ort: 'Barranquilla', bei: 'ausland flug zivil', tuer: 'In Südamerika bleiben.', dann: 'geld +2', weiter: 'lhk plei star', t: `
> Du hast ein Haus mit Veranda und einen Papagei, der auf Spanisch flucht und auf Deutsch grüßt. Die Briefe von zu Hause brauchen sechs Wochen. Du merkst, dass du sie später öffnest als früher.` },
lhk: { n: 'Flugkapitän', zeit: '1929..1932', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Flugkapitän werden.', dann: 'blind +1, geld +2, ruf_presse +1', weiter: 'tarn lh33 still wid', zuege: 3, t: `
> Vier Streifen gibt es noch nicht, aber der Oberkellner im Flughafenrestaurant kennt deinen Tisch. Nachts fliegst du nach Königsberg, eine Kette von Lichtern entlang. Dann hört die Kette auf.` },
plei: { n: 'Pleite', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin arm', tuer: 'Durchhalten, solange es geht.', fall: 'schulden >= 2 & geld <= 1', chance: .5, dann: 'konkurs #gerichtsakte, geld = 0, taxi', weiter: 'tarn werk33 still wid haft', erbe: 'still wid werk33', t: `
> Der Gerichtsvollzieher klebt einen Vogel aus Papier auf den Propeller. [held = hannes ? Du fährst jetzt Taxi. Du kennst jeden Hinterhof in Berlin, und die Leute erzählen dir von hinten ihr Leben. | Du lernst Auto fahren und bekommst Vaters Mütze und eine Taxe auf Raten.]` },
gross: { n: 'Gerettete Firma', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Die Firma vergrößern, mit fremdem Geld.', dann: 'geld +2, tiedge_teilhaber ~tiedge, trifft tiedge', weiter: 'werk33 rlm still', erbe: 'werk33 still', zuege: 3, t: `
> Hermann Tiedge kauft sich ein, mit einem Scheck und einem Witz. [held = hannes ? Du hast jetzt achtzig Arbeiter und einen Prokuristen, der „wir“ sagt. | Er nennt dich „die Seele des Betriebs“ und gibt dir Prokura für alles unter hundert Mark.]` },
gehr: { n: 'Geheime Rüstung', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin geheim soldat', tuer: 'Zu den Herren in Zivil, die Listen führen.', dann: 'wissen +2, egon.bez +1, geld +2', weiter: 'tarn rlm werk33', t: `
> Das Büro heißt „Fliegerzentrale“ und steht in keinem Verzeichnis. Auf Karteikarten steht, wer noch fliegen kann. Deine Karte ist Nummer 212.` },
star: { n: 'Filmstar', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin flug zivil presse geldig', tuer: 'Den eigenen Namen auf das Plakat setzen lassen.', wenn: 'ruf_presse >= 2', dann: 'ruf_presse +2, geld +3', weiter: 'rlm lh33 still', t: `
> Auf der Litfaßsäule bist du drei Meter groß und siehst nach oben. In Wirklichkeit stand dort eine Leiter mit einem Beleuchter.` },
segl: { n: 'Rhön', zeit: '1929..1932', ort: 'Wasserkuppe', bei: 'flug zivil segeln lehrer', tuer: 'Schüler ausbilden, oben auf der Rhön.', dann: 'segel +1', weiter: 'tarn still werk33', erbe: 'still werk33', t: `
> Im Sommer kommen sie zu Hunderten, schlafen in Zelten und reden bis spät. In einem Jahr singen in jedem Zelt andere, im nächsten singen alle dasselbe.` },
pol: { n: 'Politik der Straße', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin links zufuss', tuer: 'Sich einmischen. Es ist nicht mehr zu übersehen.', wenn: 'ruf_grund >= 1 | willi.weg = rot | august.bez >= 2 | held != hannes', dann: 'ruf_grund +2, akte +1', weiter: 'tarn wid haft rlm', erbe: 'wid haft', t: `
> Saalschlacht am Wedding, jeden Donnerstag. Stühle, Biergläser, dann die Polizei. Du lernst, wo die Hinterausgänge sind, und wer davor steht.` },
},
szenen: [
{ id: 'beese_grab', ort: 'Berlin', art: 'fest', zeit: '1925-12-27..1926-01-10', bei: 'berlin', t: `
> Melli Beese hat sich erschossen, vier Tage vor Weihnachten. Auf dem Friedhof stehen neun Leute. Einer liest vor, sie habe geschrieben: Fliegen ist notwendig, leben nicht.
? Bis zum Schluss bleiben. {beese_grab ~kaethe, kaethe.bez +1}
? Ihre Schuld bezahlen, die noch beim Schlosser steht. {beese_grab, geld -1}
` },
{ id: 'nina', art: 'fest', zeit: '1925-08..1928-10', bei: 'lip', rolle: { uebersetzerin: 'neu: nina' }, dann: 'trifft uebersetzerin', t: `
> Die Übersetzerin heißt Nina Sorokina und ist jünger, als ihr Blick behauptet. Sie weiß, dass der Name in deinem Pass falsch ist. Du weißt, dass sie es weiß.
uebersetzerin: Wie soll ich Sie rufen, wenn ein Flugzeug brennt?
? „Hannes.“ {nina.bez +3, nina.weiss = 1}
? Den Namen aus dem Pass sagen. {nina.bez +1}
? Sie bitten, dir Russisch beizubringen. {nina.bez +2, russisch}
` },
{ id: 'maschinenteile', zeit: '1926..1928', bei: 'lip', gew: 1, t: `
> Ein Schüler ist abgestürzt. Die Kiste geht mit dem Dampfer nach Stettin. Auf dem Frachtbrief darf nicht stehen, was darin ist. Seine Mutter fragt, warum der Sarg nach Öl riecht.
? „Er ist auf der Ostsee verunglückt.“ {maschinenteile #frachtbrief, schuld +1}
? Es ihr sagen. {maschinenteile #frachtbrief, mutter_gesagt, akte +1, ruf_truppe +1}
` },
{ id: 'kalle', art: 'fest', zeit: '1931-06..1932-09', bei: 'segeln segl lhk star', rolle: { junge: 'neu: kalle' }, dann: 'trifft junge', t: `
> Kalle Jessen ist dreizehn und mit dem Fahrrad von Flensburg gekommen. Er hat zwei Brote, einen Kompass und keine Erlaubnis.
junge: Ich kann schieben. Ich kann alles schieben.
? Ihn hinten mitfliegen lassen und ihm sagen, wofür man haftet. {kalle_gelehrt ~kalle, kalle_verantwortung, kalle.bez +3}
? Ihn mitfliegen lassen und ihm zeigen, dass man tut, was der Lehrer sagt. {kalle_gelehrt ~kalle, kalle_gehorsam, kalle.bez +2}
? Ihn mit dem Zug nach Hause schicken. {kalle.bez -1, kalle.weg = heim}
` },
{ id: 'tiedge', zeit: '1926..1932', bei: 'firma lhk star', wenn: '!tiedge.kennt', rolle: { fabrikant: 'neu: tiedge' }, dann: 'trifft fabrikant', t: `
> Hermann Tiedge macht in Schrauben und in Beziehungen. Er zahlt das Essen und fragt dabei, was dein Entwurf tragen könnte, falls einmal jemand fragt.
? „Zwei Leute und Gepäck.“ {tiedge.bez +1}
? „Mehr, als im Katalog steht.“ {tiedge.bez +2, geld +1, wissen +1}
` },
{ id: 'entwurf', art: 'fest', zeit: '1926..1929-06', bei: 'firma', wenn: '!entwurf', t: `
> Dein Entwurf steht auf dem Rollfeld, und der Prüfer der Versuchsanstalt schnallt sich an. [wahr.entwurf = fluegel & motor <= 4 ? Bei hundertachtzig zittert der Knüppel. | [wahr.entwurf = motor & motor <= 4 ? Nach zwanzig Minuten riecht es nach heißem Metall. | Er fliegt, wie du ihn gezeichnet hast.]]
? Den Flug abbrechen und noch einmal rechnen. {entwurf #zeichnung, schulden +1, motor +1}
? Ihn durchwinken lassen. {entwurf #zeichnung, geld +2, entwurf_durchgewinkt}
` },
{ id: 'himmelsschrift', zeit: '1928..1932', bei: 'eig film star plei', t: `
> Reklame aus Rauch, ein Buchstabe ist einen Kilometer hoch. Bisher war es Waschpulver. Heute will der Kunde ein anderes Wort und zahlt das Dreifache.
? Schreiben. {himmelswort #zeitung, geld +2, ruf_partei +1}
? Beim ersten Buchstaben den Rauch ausgehen lassen. {geld -1, ruf_grund +1}
? Ablehnen. {}
` },
{ id: 'wahlflug', art: 'fest', zeit: '1932-04..1932-10', bei: 'firma plei lhk', t: `
> Die NSDAP will ein Flugzeug mieten, vier Wochen, zwanzig Städte. Bezahlt wird bar und im Voraus. Du sollst selbst am Steuer sitzen.
? Annehmen. {wahlflug ~tiedge #rechnung, geld +4, schulden = 0, ruf_partei +3} -> an
? Ablehnen. {wahlflug_nein ~otto, ruf_partei -1, ruf_grund +1} -> ab
? Annehmen und unterwegs einen Motorschaden haben. {wahlflug #rechnung, motorschaden, geld +2, ruf_partei +1, ruf_grund +1, akte +1} -> schaden
:an
> Der Kandidat grüßt nicht und fliegt nicht gern. In jeder Stadt steht unten dasselbe Meer aus Händen. Die Firma ist gerettet.
-> ende
:ab
> Tiedge nennt dich einen Kindskopf. In der Woche darauf fliegt die Konkurrenz.
-> ende
:schaden
> Du setzt ihn auf einem Kartoffelacker bei Uelzen ab. Er wartet vierzig Minuten im Wagen und nimmt das nächste Flugzeug.
` },
{ id: 'viktor_atelier', ort: 'Berlin', zeit: '1924..1932', wenn: 'viktor.da & viktor.bez >= 1', t: `
> Viktor hat ein Atelier in der Motzstraße und eine Ausstellung, über die man streitet. Auf keinem Bild ist ein Flugzeug.
? Bis zum Morgen bleiben. {viktor.bez +2, liebe_viktor}
? Ein Bild kaufen. {viktor.bez +1, geld -1, bild_viktor #bild}
? Ihn bitten, dich nicht zu malen. {viktor.bez -1}
` },
{ id: 'jonas_flug', ort: 'Müggelsee', zeit: '1924..1932', wenn: 'jonas.lebt & jonas.kennt & !bei.ausland', t: `
> Jonas ist Arzt geworden wie der Vater. Am Sonntag fliegt ihr zusammen einen geliehenen Doppelsitzer über den Müggelsee, ohne Ziel.
{wenn jonas_versprochen}jonas: Wir haben es uns mit zwölf versprochen. Du schuldest mir noch einen Gleiter.
? Ihn landen lassen. {jonas.bez +2}
? Über die Zeitung von heute reden. {jonas.bez +1, wissen +1}
` },
{ id: 'kaethe_flug', ort: 'Berlin', zeit: '1926..1932', wenn: 'kaethe.lebt & kaethe.kennt', t: `
> Käthe fliegt Reklame, Post und Fallschirmspringer, nur Linie darf sie nicht. „Fahrgäste würden aussteigen“, hat der Direktor gesagt. Ausgestiegen ist dann sie.
? Ihr deinen Platz auf der nächsten Strecke geben und krank sein. {kaethe.bez +2, kaethe.schuld +1}
? Mit ihr auf den Direktor trinken. {kaethe.bez +1}
` },
{ id: 'kasulke_gruss', zeit: '1924-11..1932', bei: 'berlin', wenn: 'kasulke.kennt', t: `
> [kasulke.bez >= 1 ? Frau Kasulke nimmt deine Pakete an und stellt sie dir vor die Tür. | Wenn du die Treppe hochgehst, bewegt sich gegenüber die Gardine.]
? Ihr aus Königsberg Marzipan mitbringen. {kasulke.bez +1}
? Weitergehen. {}
` },
{ id: 'papagei', zeit: '1924-06..1928', bei: 'sued', t: `
= brief
~ Wir haben jetzt eine Regierung, die bis Mittwoch hält, und Licht bis zehn. Lene hat ein Kleid mit kurzen Ärmeln. Wann kommst du?
~ Mutter
? „Zu Weihnachten.“ {mathilde.bez +1, lene.bez +1}
? „Bald.“ {mathilde.bez -1}
` },
{ id: 'schauspieler', zeit: '1924-04..1932', bei: 'film star', t: `
> Der Hauptdarsteller will wissen, wie man guckt, wenn man abgeschossen wird. Er hat drei Vorschläge und führt sie vor.
? „Man guckt auf den Höhenmesser.“ {ruf_truppe +1}
? „Der zweite war gut.“ {ruf_presse +1, geld +1}
` },
{ id: 'erbe_brief', zeit: '1924..1932', held: 'erben', t: `
= brief
~ Ich war in seiner Staffel. Er hat mir einmal den Platz im Unterstand überlassen. Wenn Sie etwas brauchen, schreiben Sie.
? Antworten und fragen, wie er war. {ruf_truppe +1, wissen +1}
? Den Brief zu den anderen legen. {}
` },
] });
})();

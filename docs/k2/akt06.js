(() => {
'use strict';
/* Akt VI: Linienverkehr, 1924–1932. Zeitraffer-Fassung. */
K2.akt({ nr: 6, titel: 'Linienverkehr', zeit: '1924..1932', frage: 'Mitgliedschaften',
fakten: {
  krahl_ohr: 'Du hast dem Motorenwart Krahl Arbeit am Prüfstand besorgt, wo man Ohren braucht und keine Hände.',
  arras: 'Du hast 1932 in Arras vor der Wand mit den Namen der Flieger gestanden, die kein Grab haben.', splitter_gesagt: 'Du hast Garland 1932 gesagt, dass nicht du seinen Freund abgeschossen hast, sondern die Flak.',
  lipezk: 'Du warst in der geheimen Fliegerschule in Lipezk.', falscher_name: 'In Moskau liegt eine Akte mit deinem falschen Namen.', maschinenteile: 'Du hast einen Sarg als „Maschinenteile“ nach Hause begleitet.', mutter_gesagt: 'Du hast einer Mutter gesagt, wo ihr Sohn wirklich gestorben ist.',
  kalle_gelehrt: 'Du hast Kalle Jessen das Fliegen beigebracht.', kalle_verantwortung: 'Du hast Kalle gesagt, dass man für das haftet, was man fliegt.', kalle_gehorsam: 'Du hast Kalle gesagt, dass ein guter Flieger nicht fragt.', wahlflug: 'Deine Firma hat 1932 ein Flugzeug für den Wahlkampf der NSDAP vermietet.', wahlflug_nein: 'Du hast 1932 den Wahlflug abgelehnt.',
  tiedge_teilhaber: 'Hermann Tiedge ist dein Teilhaber.', entwurf: 'Du hast ein eigenes Flugzeug entworfen.', motorschaden: 'Du hast 1932 über einem Kartoffelacker einen Motorschaden vorgetäuscht.', himmelswort: 'Du hast ein politisches Wort in den Himmel geschrieben.', thiepval: 'Du hast 1932 an der Somme unter siebzigtausend Namen einen gesucht.', beese_grab: 'Du warst 1925 an Melli Beeses Grab.', konkurs: 'Deine Firma ist pleitegegangen.', taxi: 'Du fährst Taxi in Berlin.', entwurf_durchgewinkt: 'Du hast deinen Entwurf durchwinken lassen, obwohl etwas zitterte.', bild_viktor: 'In deinem Flur hängt ein Bild von Viktor Sand.',
},
stationen: {
lh: { n: 'Luft Hansa', zeit: '1924-02..1928', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Fahrgäste fliegen, als Linienpilot.', ruf: 'Erst bei einer der kleinen Linien, ab 1926 bei der neuen Luft Hansa. Fahrplan, Krawatte, festes Gehalt.', dann: 'blind +2, geld +2', weiter: 'lhk pol gehr', zuege: 3, t: `
@ flugplatz | f13 62 62 s170 boden steht | dame l | herr ml zu +hut | du r leder haube
> Noch gibt es zwei große Linien, die einander die Fahrgäste wegnehmen. 1926 macht man daraus eine einzige, die Luft Hansa. Decken und Schokolade gibt es vorher wie nachher. Ein Fahrgast betet laut bis Zürich. Danach bucht er den Rückflug.`, weg: `
@ buero | herr l +brief | du mr leder barhaupt | ju52 74 62 s120 boden steht
> Vier Jahre lang hast du Leute dorthin gebracht, wo sie hinwollten, und fast immer pünktlich. Zu Weihnachten 1928 legt dir der Betriebsleiter eine Karte hin, auf der die Strecken mit roter Tinte eingezeichnet sind.
herr: Nachtflug nach Königsberg. Wer das kann, wird Flugkapitän.
> Am selben Abend ruft Egon von Rathens Büro an. Ein „Verein für Luftfahrt“ suche Leute mit Erfahrung. Den Verein findest du in keinem Adressbuch. Es ist die Reichswehr.
{wenn frei.pol}> Und wenn du zu Fuß nach Hause gehst, siehst du die Marschkolonnen, jede Woche längere. Auf beiden Straßenseiten stehen Leute, die du kennst.
?? Was machst du aus dem nächsten Jahr?` },
eig: { n: 'Eigene Fluglinie', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin flug zivil firma', tuer: 'Eine eigene Fluglinie gründen.', ruf: '„Wieland Luftverkehr“: eine Maschine auf Kredit, ein Schalter, im Sommer Badegäste an die Ostsee.', dann: 'schulden +1, ruf_presse +1', weiter: 'plei gross pol', zuege: 3, t: `
@ flugplatz | f13 64 64 s150 boden steht | mathilde l +koffer | du ml leder haube
> Berlin–Sellin, dreimal die Woche, wenn das Wetter will. Deine Mutter näht die Kopfkissenbezüge. Im August seid ihr ausgebucht. Im November fliegt nur noch ein Vertreter für Hutnadeln mit.`, weg: `
@ buero abend | herr l +brief | du mr anzug barhaupt | mathilde r
> Ein schöner Sommer, ein nasser Herbst, und im Dezember sitzt der Mann von der Bank an deinem Schreibtisch. Die Luft Hansa fliegt dieselbe Strecke jetzt zum halben Preis. Den Rest zahlt ihr der Staat.
herr: Die Rate für die Maschine ist seit Oktober offen, Herr Wieland. Ich verlängere sie. Einmal.
> Vor der Tür wartet schon der Nächste, Hermann Tiedge, Fabrikant. Er will sich beteiligen. Er hat sich schon hingesetzt.
{wenn frei.pol}> Dein Monteur hat gekündigt. Er sagt, es gebe jetzt Wichtigeres als Badegäste, und gibt dir einen Zettel mit einer Adresse im Wedding.
?? Wie rettest du dich?` },
lip: { n: 'Lipezk', zeit: '1925-06..1928', ort: 'Lipezk', bei: 'ausland flug soldat osten geheim', tuer: 'Heimlich nach Lipezk in Russland.', ruf: 'Die Reichswehr bildet dort Kampfflieger aus, weil Deutschland keine haben darf. Falscher Name, gutes Geld.', dann: 'lipezk ~nina #akte, falscher_name #akte, folge nina_verhoer 1943-02..1943-06', weiter: 'gehr lhk pol', zuege: 3, t: `
@ wald birken | doppel 60 74 s120 boden steht | offizier l anzug barhaupt | du r leder
> Deutschland darf keine Luftwaffe haben. Also übt sie hier. Vor der Abreise trittst du aus einem Heer aus, in dem du offiziell nie warst. Auf dem Pass steht ein anderer Name. Vierhundert Kilometer südlich von Moskau stehen Fokker-Jäger im Birkenwald, und alle reden Deutsch.`, weg: `
@ bahnhof schnee | offizier l anzug homburg +brief | du mr mantel pelzmuetze | koffer 60 92 s70
> Im Dezember fährst du nach Hause, als Vertreter für Landmaschinen. So steht es im Pass. Am Schlesischen Bahnhof holt dich ein Herr ab, der auch keiner ist.
offizier: In Berlin entsteht ein Büro, das Buch führt über alle, die fliegen können. Es hat keinen Namen. Da wären Sie richtig. Wenn Sie genug davon haben: Die Luft Hansa nimmt jeden von uns, das ist geregelt.
{wenn frei.pol}> Auf dem Heimweg gerätst du in eine Schlägerei, rote Fahnen gegen braune Hemden. In Lipezk hast du von alldem nichts gehört. Hier reden alle davon.
?? Was wirst du in Berlin?` },
film: { n: 'Film und Kunstflug', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin flug zivil presse', tuer: 'Zum Film, als Sturzflieger.', ruf: 'In Babelsberg zahlt man für Abstürze, die man überlebt. Kunstflug vor der Kamera.', dann: 'kunst +2, geld +2, ruf_presse +2', weiter: 'star plei segl', zuege: 3, t: `
@ flugplatz | kamera 34 94 s110 | regisseur l ruft | doppel 72 70 s130 boden steht kaputt n-26 r14 | du 58 weit leder haube
> Du stürzt siebenmal ab, bis der Regisseur zufrieden ist. Ernst Udet macht so etwas auch, und bei ihm sieht es aus, als hätte er gerade gefrühstückt.`, weg: `
@ atelier | regisseur l ruft | du mr leder barhaupt | kamera 74 84 s80
> Der Tonfilm kommt. Auf einmal muss man in Babelsberg reden können, und die Stürze dreht man mit Modellen aus Pappe.
{wenn frei.star}regisseur: Aber Ihr Gesicht kennen die Leute! Wir nehmen Sie nicht mehr als Flugzeug, wir nehmen Sie als Mensch. Mit Namen auf dem Plakat.
{wenn !frei.star}regisseur: Sie waren immer von hinten zu sehen, Wieland. Das ist beim Tonfilm ein Problem.
> In der Rhön suchen sie Fluglehrer. Dort oben gibt es keine Kamera und kaum Geld.
{wenn frei.plei}> Und es liegt eine Mahnung da. Für das Flugzeug, das du dir von der ersten Gage gekauft hast, sind noch elf Raten offen.
?? Was machst du nach den Stürzen?` },
seg: { n: 'Segelflugschule', zeit: '1924-02..1928', ort: 'Wasserkuppe', bei: 'flug zivil segeln', tuer: 'Auf die Wasserkuppe, zu den Segelfliegern.', ruf: 'In der Rhön fliegt man ohne Motor, weil nur das noch erlaubt ist. Junge Leute, kaum Geld, viel Wind.', dann: 'segel +2', weiter: 'segl pol plei', erbe: 'segl pol', t: `
@ huegel | segler 56 28 s170 g-24 | schueler 14 weit hinten | schueler 24 weit hinten | schueler 34 weit hinten
> Der Friedensvertrag verbietet Flugzeuge mit Motor. Also fliegt ihr ohne. Junge Leute ziehen am Gummiseil, und einer von ihnen ist nach vier Minuten noch oben.
{wenn gleiter_weit & held = hannes}> Unter seinem Flügel steht mit Bleistift eine Zahl. Du fragst nicht, was sie bedeutet. Das weißt du noch.`, weg: `
@ huegel abend | flieger l | du mr pullover barhaupt | gleiter 72 66 s120 boden
> Als du herkamst, blieb man vier Minuten oben. In diesem Sommer waren es Stunden. Jetzt kommen die Schüler mit Sonderzügen, und der Verein braucht richtige Lehrer.
flieger: Bleib. Du bist der einzige ruhige Mensch hier oben.
{wenn frei.pol}> Aber abends streiten sie in den Zelten, bis die Lampe ausgeht, und nicht mehr über Flügel. Zwei tragen seit dem Herbst braune Hemden. Du liest die Berliner Zeitung und hast das Gefühl, auf dem falschen Berg zu sitzen.
{wenn frei.plei}> Und von unten kommen Mahnungen. Für das kleine Motorflugzeug, mit dem du die Schüler hochziehst, sind noch achtzehn Raten offen.
?? Bleibst du auf dem Berg?` },
bau: { n: 'Flugzeugbau', zeit: '1924-02..1928', ort: 'Berlin', bei: 'berlin firma werkstatt', tuer: 'Flugzeuge bauen, in einer kleinen Fabrik.', ruf: '[held = hannes ? Dein eigener Entwurf soll endlich in die Luft. Dafür unterschreibst du einen Kredit. | In der Bespannerei brauchen sie geschickte Hände. Es ist laut, aber es ist ein Anfang.]', dann: 'schulden +1, motor +1', weiter: 'gross plei gehr', erbe: 'gross plei', zuege: 3, t: `
@ buero nacht +schreibtisch | du ml +pinsel muede
> [held = hannes ? Auf dem Reißbrett liegt dein eigener Entwurf, zweisitzig, sparsam, gutmütig. Nachts stehst du auf und änderst den Flügel. | Du sitzt an der langen Nähmaschine in der Bespannerei, zwölf Meter Leinen am Stück. Die Konstrukteure gehen vorbei, ohne zu grüßen, und reden dabei deutlich genug.]`, weg: `
@ halle abend | tiedge l froh | du mr | gleiter 74 62 s110 boden
> Das Flugzeug fliegt. Elf Stück sind verkauft, und gebaut habt ihr zwanzig. Im Dezember 1928 steht die Halle voll mit Maschinen, die bezahlt werden müssten.
> Da kommt Hermann Tiedge, Fabrikant, sieht sich eine Viertelstunde um und fragt nach dem Preis. Nicht für ein Flugzeug. Für die Hälfte der Firma.
tiedge: Ich verstehe nichts vom Fliegen. Aber ich verstehe, wann jemand Geld braucht.
{wenn frei.plei}> Ohne ihn reicht es noch bis zum Frühjahr, wenn nichts dazwischenkommt.
{wenn frei.gehr & held = hannes}> Und dann war noch ein Herr da, der sich als Ingenieur ausgab und wie ein Major ging. Er wollte wissen, ob du auch zeichnen würdest, was nicht im Katalog steht.
?? Nimmst du Tiedges Geld?` },
dvs: { n: 'Verkehrsfliegerschule', zeit: '1925-04..1928', ort: 'Schleißheim', bei: 'flug zivil lehrer geheim', tuer: 'Als Lehrer an die Verkehrsfliegerschule.', ruf: 'Offiziell bildet sie Linienpiloten aus. Auffällig viele Schüler grüßen wie Soldaten.', dann: 'blind +2, wissen +1', weiter: 'lhk gehr segl', t: `
@ klasse | du l zeigt | schueler mr hinten weit | schueler r hinten weit | schueler m hinten weit
> Die Schüler lernen Linienflug. Warum künftige Flugkapitäne Verbandsflug und Kartenlesen aus viertausend Metern brauchen, steht nicht im Lehrplan. Du unterschreibst den Lehrplan.`, weg: `
@ flugplatz | offizier l anzug homburg +brief | du mr leder barhaupt | schueler r weit
> Dein dritter Jahrgang ist fertig. Von vierzig Linienpiloten geht genau einer zur Linie. Die anderen fahren nach Russland und schicken Ansichtskarten ohne Ortsnamen.
offizier: Sie haben sich das natürlich längst gedacht. Dann können Sie auch gleich bei uns im Büro arbeiten. Wir führen Listen.
> Du kannst auch wirklich Linie fliegen, die Luft Hansa sucht Kapitäne für die Nachtstrecken. Oder du gehst in die Rhön und unterrichtest Leute, die einfach nur fliegen wollen.
?? Wem bringst du das Fliegen bei?` },
sued: { n: 'Südamerika bleibt', zeit: '1924-02..1928', ort: 'Barranquilla', bei: 'ausland flug zivil', tuer: 'In Südamerika bleiben.', ruf: 'Neue Strecken über die Anden, ein Haus mit Veranda, und Deutschland ist sechs Wochen weit weg.', dann: 'geld +2', weiter: 'lhk plei star', t: `
@ fluss | papagei 74 98 s160 | du ml hemd barhaupt +brief
> Du hast ein Haus mit Veranda und einen Papagei, der auf Spanisch flucht und auf Deutsch grüßt. Die Briefe von zu Hause brauchen sechs Wochen. Du merkst, dass du sie jedes Jahr ein paar Tage später öffnest.`, weg: `
@ hafen abend | papagei 26 40 s60 | herr l +glas | du mr hemd barhaupt
> Ein Freund ist in den Anden geblieben, eine zweite Maschine im Fluss. Als im Dezember die Post kommt, ist ein Bild deiner Mutter darin, und du erkennst sie nicht sofort.
herr: Sie fahren. Ich sehe es Ihnen an. Das sehe ich jedes Jahr bei einem.
> Die Luft Hansa sucht Flugkapitäne. Ein Produzent will einen Film über die Flieger am Fluss drehen und braucht einen, der dabei war.
{wenn frei.plei}> Und ein Freund in Berlin hat mit deinem Ersparten eine Firma gegründet. Seine letzten beiden Briefe waren sehr kurz.
?? Womit fängst du in Deutschland an?` },
lhk: { n: 'Flugkapitän', zeit: '1929..1932', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Flugkapitän bei der Luft Hansa werden.', ruf: 'Nachtflüge nach Königsberg, Fahrgäste mit Pelzkragen und ein Beruf, um den dich jeder beneidet.', dann: 'blind +1, geld +2, ruf_presse +1', weiter: 'tarn lh33 still wid', zuege: 3, t: `
@ luft nacht | ju52 56 48 s190 g-24
> Eine Uniform mit Streifen gibt es noch nicht, aber der Oberkellner im Flughafenrestaurant kennt deinen Tisch. Nachts fliegst du nach Königsberg, eine Kette von Lichtern entlang. Dann hört die Kette auf.`, weg: `
@ flugplatz abend | ju52 66 64 s170 boden steht | herr l +brief | du mr leder barhaupt
> Sechs Millionen sind arbeitslos, und du fliegst halb leere Maschinen durch die Nacht. Unter dir ziehen Fackeln durch die kleinen Städte. Die einen sagen, im Januar wird Hitler Kanzler. Die anderen lachen darüber, aber leiser als im Sommer.
herr: Uns kann das gleich sein, Herr Kapitän. Die Leute fliegen unter jedem Kanzler.
> Ein anderer fragt genauer. Er sucht Piloten für eine Staffel, die Reklame am Himmel fliegen soll, und bezahlt dafür doppelt so viel wie die Luft Hansa. Kein Bier der Welt ist das wert.
{wenn frei.wid}> Und in deiner Manteltasche steckt ein Flugblatt gegen die Nazis. Du weißt nicht, wer es hineingetan hat. Auf der Rückseite steht eine Uhrzeit.
?? Wo willst du stehen, wenn es so kommt?` },
plei: { n: 'Pleite', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin arm', tuer: '[stn = sued ? Die Firma deines Freundes retten. | Ohne fremdes Geld weitermachen.]', ruf: '[stn = sued ? Er hat Schulden gemacht, auch auf deinen Namen. Du zahlst sie | Du zahlst deine Schulden selbst] ab, Rate für Rate. Wenn nichts dazwischenkommt, reicht es.', fall: 'schulden >= 2 & geld <= 1', chance: .5, dann: 'konkurs #gerichtsakte, geld = 0, taxi', weiter: 'tarn werk33 still wid haft', erbe: 'still wid werk33', t: `
@ halle | f13 66 72 s130 boden steht | beamter l homburg +buch | du ml traurig
> Zehn Monate lang zahlst du pünktlich. Dann kommt etwas dazwischen: Im Oktober 1929 bricht in New York die Börse zusammen, und im Winter kündigen in Berlin die Banken einen Kredit nach dem anderen. Auch deinen.
> Der Gerichtsvollzieher klebt einen Vogel aus Papier auf den Propeller, den Kuckuck. [held = hannes ? Du fährst jetzt Taxi. Du kennst jeden Hinterhof in Berlin, und die Leute erzählen dir von hinten ihr Leben. | Du lernst Auto fahren und bekommst eine zu große Mütze und eine Taxe auf Raten.]`, weg: `
@ strasse abend regen | auto 62 88 s130 | herr l | du mr mantel schieber
> Vier Jahre fährst du jetzt durch Berlin. Früher wollten die Leute in die Oper, jetzt wollen sie zum Pfandleiher, und seit dem Herbst wollen viele zu Versammlungen. Auf dem Rücksitz bleiben Zeitungen und Flugblätter liegen, von allen Parteien. Im Januar, sagt jeder zweite Fahrgast, kommt Hitler an die Macht.
herr: Sie haben früher mit Flugzeugen zu tun gehabt? Dann kommen Sie zu uns. In der Flugzeugfabrik wird bald sehr viel zu tun sein.
{wenn frei.tarn}> Ein anderer lässt seine Karte da. Er sucht Piloten für eine Staffel, die Reklame fliegt. Du hättest nicht gedacht, dass dich noch einmal jemand ans Steuer lässt.
{wenn frei.wid}> Und einer steigt aus, ohne zu bezahlen, und sagt leise eine Adresse im Wedding. Dort drucken sie gegen die Nazis und brauchen jemanden, der jede Seitenstraße kennt.
?? Was machst du mit dem neuen Jahr?` },
gross: { n: 'Gerettete Firma', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Hermann Tiedge in die Firma holen.', ruf: 'Der Fabrikant bezahlt alle Schulden, dafür gehört ihm die Hälfte. Die Firma wird gerettet und groß.', dann: 'geld +2, tiedge_teilhaber ~tiedge, trifft tiedge', weiter: 'werk33 rlm still', erbe: 'werk33 still', zuege: 3, t: `
@ buero +schreibtisch | tiedge l lacht reicht | du r
> Hermann Tiedge kauft sich ein, mit einem Scheck und einem Witz. [held = hannes ? Du hast jetzt achtzig Arbeiter und einen Prokuristen, der „wir“ sagt. | Er nennt dich „die Seele des Betriebs“ und gibt dir Prokura für alles unter hundert Mark.]`, weg: `
@ buero +schreibtisch | tiedge l lacht +glas | du r
> Ihr habt die schlechten Jahre überstanden, und Tiedge weiß auch, wie es weitergeht. Er isst jetzt regelmäßig mit Leuten zu Abend, die im Januar regieren wollen.
tiedge: Wenn Hitler Kanzler wird, wird gerüstet. Flugzeuge, Wieland, Hunderte! Man muss den Mann nicht mögen. Man muss nur pünktlich liefern.
{wenn frei.rlm & held = hannes}tiedge: Und Sie gehören in ein Ministerium. Einer von uns sollte dort sitzen, wo die Aufträge geschrieben werden.
> Du kannst dir auch deinen Anteil auszahlen lassen. Es ist nicht viel, aber es reicht für eine Wohnung und dafür, nichts damit zu tun zu haben.
?? Baust du für die neuen Herren?` },
gehr: { n: 'Geheime Rüstung', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin geheim soldat', tuer: 'In das Büro ohne Namen.', ruf: 'Die Reichswehr führt dort heimlich Buch über alle, die im Ernstfall fliegen können. Zivilanzug, gutes Gehalt.', dann: 'wissen +2, egon.bez +1, geld +2', weiter: 'tarn rlm werk33', t: `
@ buero | beamter l +buch | herr ml verschraenkt barhaupt | du r
> Das Büro heißt „Fliegerzentrale“ und steht in keinem Verzeichnis. Auf Karteikarten steht, wer noch fliegen kann. Deine Karte ist Nummer 212.`, weg: `
@ buero nacht +schreibtisch | egon l | offizier ml anzug barhaupt | du r
> Zwölftausend Karten stehen in den Kästen, und du hast die meisten selbst geschrieben. Es fehlt nur noch jemand, der die Leute auch ruft. Im Dezember 1932 tun alle im Büro so, als wüssten sie, wer das sein wird.
offizier: Wenn Hitler im Januar Kanzler wird, bekommen wir Geld. Dann fliegen wir wieder, erst mit Reklame auf dem Rumpf und bald ohne.
{wenn frei.rlm}offizier: Oder Sie gehen gleich ins Ministerium. Es gibt noch keins für die Luftfahrt, aber die Türschilder sind schon bestellt.
> Auch die Fabriken fragen nach dir. Sie wollen wissen, was sie demnächst bauen dürfen, und du bist der, der es weiß.
?? Welchen Platz nimmst du?` },
star: { n: 'Filmstar', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin flug zivil presse geldig', tuer: 'Filmstar werden.', ruf: 'Dein Name auf dem Plakat, dein Gesicht auf der Litfaßsäule. Fliegen musst du nur noch in der Nahaufnahme.', wenn: 'ruf_presse >= 2', dann: 'ruf_presse +2, geld +3', weiter: 'rlm lh33 still', t: `
@ strasse abend | litfass 62 92 s130 | du l nah homburg mantel
> Auf der Litfaßsäule bist du drei Meter groß und siehst nach oben. In Wirklichkeit stand dort eine Leiter mit einem Beleuchter.`, weg: `
@ salon abend +tisch | regisseur l +glas | dame ml | du r frack barhaupt
> Beim Presseball im Winter sitzt du an einem Tisch mit zwei Ministern von gestern und einem, der es im Januar werden will. Alle wollen ein Autogramm. Der Letzte will ein Foto mit dir.
regisseur: Die neuen Leute lieben Flieger. Wenn die drankommen, drehen wir nur noch Flieger! Sie werden unsterblich, oder wenigstens beschäftigt.
{wenn frei.rlm}> Der mit dem Foto lässt fragen, ob du dir ein Amt vorstellen kannst. Ein Luftfahrtministerium, mit deinem Gesicht im Vorzimmer.
> Die Luft Hansa würde dich auch nehmen, als Flugkapitän mit bekanntem Namen. Oder du verschwindest einfach aus den Zeitungen. Das hat noch keiner versucht.
?? Was fängst du mit deinem Gesicht an?` },
segl: { n: 'Rhön', zeit: '1929..1932', ort: 'Wasserkuppe', bei: 'flug zivil segeln lehrer', tuer: 'Lehrer auf der Wasserkuppe bleiben.', ruf: 'Segelfliegen unterrichten, im Sommer im Zelt, im Winter in der Werkstatt. Du bringst ihnen bei, was der Wind will.', dann: 'segel +1', weiter: 'tarn still werk33', erbe: 'still werk33', t: `
@ huegel abend | schueler l ruft | schueler ml ruft | schueler mr ruft | du r
> Im Sommer kommen sie zu Hunderten, schlafen in Zelten und reden bis spät. In einem Jahr singt jedes Zelt ein anderes Lied, im nächsten singen alle dasselbe.`, weg: `
@ huegel schnee | flieger l | du mr pullover barhaupt | gleiter 74 62 s110 boden
> Zum Jahresende ist die Kuppe leer. Im Lehrerzimmer sitzt ein Besuch aus Berlin, der sehr höflich ist und sehr genau wissen will, welche Schüler Talent haben.
flieger: Die brauchen bald richtige Flieger, mit Motor. Sie sagen, im Januar kommt Hitler, und dann ist hier Schluss mit dem Zelten. Dann wird das ein Dienst.
{wenn frei.tarn}> Für dich hätte der Besuch auch etwas: eine Staffel in Berlin, die Reklame fliegt und dafür erstaunlich viele Lehrer braucht.
> Eine Flugzeugfabrik in Berlin stellt schon Leute ein. Du kannst auch einfach nach Hause fahren und die Tür hinter dir zumachen.
?? Wem bringst du dein Können?` },
pol: { n: 'Politik der Straße', zeit: '1929..1932', ort: 'Berlin', bei: 'berlin links zufuss', tuer: 'Auf die Straße gehen und sich einmischen.', ruf: 'Im Wedding kämpfen Arbeiter gegen die Braunhemden, mit Stuhlbeinen und Flugblättern. Zusehen reicht dir nicht mehr.', wenn: 'ruf_grund >= 1 | willi.weg = rot | august.bez >= 2 | held != hannes', dann: 'ruf_grund +2, akte +1', weiter: 'tarn wid haft rlm', erbe: 'wid haft', t: `
@ messe +glaeser | sa l zorn ruft | arbeiter mr zorn hebt | du r
> Saalschlacht am Wedding, jeden Donnerstag. Stühle, Biergläser, dann die Polizei. Du lernst, wo die Hinterausgänge sind, und wer davor steht.`, weg: `
@ keller nacht | arbeiter l | du mr mantel schieber | arbeiter r weit
> Im Dezember redet ihr nicht mehr davon, ob Hitler Kanzler wird, sondern wann. In der Kneipe, in der ihr euch trefft, ist die Fensterscheibe jetzt aus Pappe.
arbeiter: Wenn die drankommen, holen sie uns der Reihe nach. Wir müssen vorher von der Straße verschwinden. Andere Namen, andere Wohnungen, kleine Gruppen. Bist du dabei?
{wenn frei.tarn}> Es gäbe auch einen anderen Weg. Ein alter Kamerad sucht Piloten für eine Reklamestaffel. Er sagt, dort frage niemand, wo du donnerstags warst.
{wenn frei.rlm}> Und einer, der dich vom Krieg her kennt, hat dir ein Amt angeboten. Von innen sehe man mehr, sagt er. Du weißt nicht, ob das eine Falle ist oder ein Rat.
?? Was tust du, wenn sie an die Macht kommen?` },
},
szenen: [
{ id: 'kadow_flug', ort: 'Berlin-Tempelhof', art: 'folge', zeit: '1926-05..1932-09', wenn: '!bei.haft & !bei.ausland & !bei.fern', t: `
@ flugplatz | f13 66 62 s130 boden steht | kadow26 l nah lacht barhaupt | du r mantel
> Auf dem Flughafen Tempelhof steigt ein Flugzeugführer der Lufthansa aus einer Junkers, sieht dich und bleibt stehen. Dann nimmt er mitten unter den Reisenden Haltung an.
kadow26 (froh): Flieger Kadow. Zwei Meter zu hoch, Herr Leutnant!
{wenn freigabe_nein}> Vierzehn Tage hast du ihn 1917 auf den Stempel warten lassen, als alle anderen an die Front durften. Er hat drei Jahre lang schlecht von dir geredet, sagt er. Dann hat er zusammengezählt, wer aus seinem Kurs noch da ist, und aufgehört.
{wenn freigabe_gut}> Du hast ihm 1917 den Stempel für die Front gegeben, zwei Wochen zu früh. Er sei dann eben unterwegs fertig geworden, sagt er. Von den drei anderen aus seinem Kurs erzählt er nichts. Du fragst auch nicht.
kadow26: Ich muss gleich nach Königsberg, vier Reisende. Der Platz neben mir ist frei. Kommen Sie mit?
? Einsteigen und die Hände in den Schoß legen. {nerven -2}
?> Er fliegt so ruhig, dass ein Reisender beim Essen einschläft. In Königsberg hört man das Aufsetzen kaum. „Einen halben Meter zu hoch“, sagst du. Er strahlt den ganzen Abend.
? „Danke. Ich weiß ja, wie Sie fliegen.“ {nerven -1}
?> Er lacht und drückt dir eine Tüte in die Hand, Brötchen vom Onkel. Bevor er einsteigt, geht er dreimal um die Maschine und fasst sie überall an.
` },
{ id: 'kolbe_dach', ort: 'Berlin', zeit: '1924-04..1932-10', wenn: 'kolbe_arzt & !bei.haft & !bei.ausland & !bei.fern', gew: 1, t: `
@ strasse | kolbe l nah lacht hemd schieber | du r mantel
> Vom Dach eines Mietshauses fliegt ein Ziegel und zerspringt vor deinen Füßen. Oben sitzt ein Mann rittlings auf dem First.
kolbe (lacht): Zwei Meter zu kurz! Mit zehn Fingern hätte ich Sie getroffen, Herr Leutnant!
> Vizefeldwebel Kolbe, Dachdecker aus Erfurt, zurzeit in Berlin, wegen der vielen neuen Dächer. Er klettert herunter und gibt dir die Hand mit den acht Fingern. Genauer: die mit den dreien.
kolbe: Im Mai achtzehn ist mein Nachfolger mit der ganzen Besatzung vor London geblieben. Ich war da gerade im Lazarett und habe auf Sie geschimpft.
?? Er sieht dich an, als wäre das noch nicht erledigt. Was antwortest du?
? „Schimpfen Sie ruhig weiter.“ {nerven -2, ruf_truppe +1}
?> „Jeden Winter“, sagt er. Dann zeigt er dir sein Dach. Man sieht von dort bis zu den Hallen von Johannisthal, und er kennt jeden Ziegel dazwischen.
? Ihn auf ein Bier einladen. {nerven -1, geld -1}
?> Beim dritten erzählt er den Nachbartischen, wie ihr eine Gotha auf einem Motor nach Hause getragen habt. Beim fünften war es ohne.
` },
{ id: 'mccudden_buch', art: 'folge', zeit: '1930-09..1932-12', wenn: '!bei.haft', t: `
@ stube +tisch | du ml nah +buch hemd barhaupt
> [harlow.lebt & harlow.kennt ? Harlow hat dir ein Buch geschickt, ohne Brief, nur mit einem Lesezeichen darin. | Auf einem Bücherkarren liegt ein englisches Buch, auf dem Umschlag kämpfen Doppeldecker. Du nimmst es mit, weil es nichts kostet.] Der Verfasser heißt James McCudden. Er war dreiundzwanzig, als er es schrieb, und tot, bevor es im Laden lag.
> Du suchst den 23. September 1917. Er war einer von den sieben. „Solange ich lebe, werde ich meine Bewunderung für diesen deutschen Flieger nicht vergessen, der ganz allein zehn Minuten lang gegen sieben von uns gekämpft hat.“ So schreibt er über Voss.
> Daneben steht mit Bleistift, in einer kleinen englischen Schrift: „Nicht ganz allein. [wappen_schluessel ? Da war noch eine Albatros mit roter Nase und einem Schraubenschlüssel am Rumpf. | Da war noch eine Albatros mit roter Nase.] Keiner weiß, wer.“
?? Neben dem Satz ist noch Platz. Schreibst du etwas dazu?
? Ein Wort: „Ich.“ {nerven -1, nase_ich #buch}
?> Es ist das kleinste Wort auf der Seite. Du bläst den Staub vom Bleistift weg und stellst das Buch ins Regal, mit dem Rücken zur Wand.
? Nichts. {nerven +1}
?> Voss war zwanzig. Du bist jetzt $alter, und bei Kälte spannt dir immer noch die Haut im Gesicht. Eine Minute lang wart ihr zwei. Das muss keiner wissen.
` },
{ id: 'beese_grab', ort: 'Berlin', art: 'fest', zeit: '1925-12-27..1926-01-10', bei: 'berlin', t: `
@ friedhof schnee | pfarrer 24 weit seite | kaethe ml traurig hinten | sarg 52 78 s80 | du 72
> Melli Beese hat sich erschossen, vier Tage vor Weihnachten. Auf dem Friedhof stehen neun Leute. Einer liest vor, was sie zuletzt geschrieben hat: Fliegen ist notwendig, leben nicht.
?? [kam.beese ? Bei ihr hast du fliegen gelernt. | In Johannisthal kannte sie jeder, auch du.] Was kannst du noch für sie tun?
? Bis zum Schluss bleiben. {beese_grab ~kaethe, kaethe.bez +1}
?> Am Ende steht nur noch Käthe neben dir[kaethe.kennt ? . | , ihre alte Flugschülerin.] Sie legt ihre Handschuhe auf die Erde und friert auf dem ganzen Heimweg.
? Die Rechnung bezahlen, die sie beim Schlosser offen hat. {beese_grab, geld -1}
?> Der Schlosser nimmt nur die Hälfte. Für sie, sagt er, habe er gern gearbeitet.
` },
{ id: 'hindenburg25', art: 'fest', zeit: '1925-04-27..1925-05-12', wenn: 'hindenburg & !bei.fern & !bei.ausland', t: `
@ strasse | herr l homburg | dame ml | du mr barhaupt lacht
> Hindenburg ist Reichspräsident geworden. An jeder Litfaßsäule hängt der viereckige Kopf. In der ganzen Schlange an der Haltestelle bist du der Einzige, der lachen muss.
herr (zorn): Was gibt es da zu lachen?
? „Ich verdanke ihm mein Leben. Er war grau und hatte rote Füße.“ {nerven -1}
?> Der Herr stellt sich an das andere Ende der Schlange. Die Dame rückt einen Schritt näher und fragt, ob er auch gegurrt habe.
? „Nichts. Ein alter Bekannter.“
?> Der Herr nimmt vor dir den Hut ab. Auf dem Haltestellenschild sitzt eine Taube und sieht in die falsche Richtung.
` },
{ id: 'krahl25', art: 'fest', zeit: '1925-06..1928-09', wenn: 'krahl_haende & !bei.fern & !bei.ausland', t: `
@ bahnhof | krahl25 l sitzt +koffer | du mr
> Vor dem Bahnhof verkauft ein Mann Streichhölzer und Schnürsenkel aus einem Bauchladen. Er trägt Handschuhe, obwohl es warm ist. Du bist schon vorbei, als dir einfällt, woher du ihn kennst.
krahl25: Nehmen Sie die Schnürsenkel, Herr Wieland. Die Streichhölzer taugen nichts.
{wenn krahl_ehrlich}krahl25: Alle haben mir gesagt, es war der Motor. Sie haben gesagt, dass Sie es gelesen haben. Das habe ich mir gemerkt.
{wenn krahl_gelogen}krahl25: Ich übe seitdem schreiben, wissen Sie. Mit den Handschuhen. Damit man es lesen kann.
?? Was machst du?
? Ihm eine Stelle am Prüfstand besorgen. Dort braucht man Ohren und keine Hände. {krahl_ohr, nerven -1}
?> Er sitzt jetzt auf einem Stuhl neben den Motoren und hört zu. Neben ihm steht eine Glocke. Einmal heißt: gut.
? Alle Schnürsenkel kaufen, die er hat. {geld -1}
?> Es sind vierzig Paar. Er zählt sie dir einzeln vor, mit zwei Fingern, und es dauert eine halbe Stunde. Du hast nie wieder welche kaufen müssen.
` },
{ id: 'nina', art: 'fest', zeit: '1925-08..1928-10', bei: 'lip', rolle: { uebersetzerin: 'neu: nina' }, dann: 'trifft uebersetzerin', t: `
@ wald birken | uebersetzerin l nah | du r | doppel 60 76 s80 boden steht
> Die Übersetzerin heißt Nina Sorokina und ist jünger, als ihr Blick behauptet. Sie weiß, dass der Name in deinem Pass falsch ist. Du weißt, dass sie es weiß.
uebersetzerin: Wie soll ich Sie rufen, wenn ein Flugzeug brennt?
? „Hannes.“ {nina.bez +3, nina.weiss = 1}
?> Im Russischen gibt es kein H. Von da an heißt du bei ihr Gannes.
? Den Namen aus dem Pass sagen. {nina.bez +1}
?> „Gut“, sagt sie. „Dann rufe ich den. Aber drehen Sie sich dann auch um?“
? Sie bitten, dir Russisch beizubringen. {nina.bez +2, russisch}
?> Das erste Wort, das sie dir beibringt, heißt „Vorsicht“. Das zweite heißt „schade“.
` },
{ id: 'maschinenteile', zeit: '1926..1928', bei: 'lip', gew: 1, t: `
@ hafen | kiste 46 92 s150 | alte l traurig | du r
> Ein Schüler ist abgestürzt. Seine Leiche geht in einer Kiste mit dem Dampfer nach Stettin. Auf dem Frachtbrief steht „Maschinenteile“, denn deutsche Militärflieger darf es nach dem Friedensvertrag nicht geben, auch nicht heimlich in Russland. Du begleitest die Kiste. Seine Mutter fragt, warum der Sarg nach Öl riecht.
?? Du hast unterschrieben, dass du schweigst. Was sagst du ihr?
? „Er ist auf der Ostsee verunglückt.“ {maschinenteile #frachtbrief, schuld +1}
?> Sie nickt. Dann legt sie die Hand auf das Holz. „Auf See riecht es nicht nach Öl“, sagt sie.
? Du sagst ihr, wo er wirklich gestorben ist. {maschinenteile #frachtbrief, mutter_gesagt, akte +1, ruf_truppe +1}
?> Sie sagt lange nichts. Dann will sie wissen, ob es dort Bäume gibt. Vier Wochen später fragt in Berlin jemand, wer geredet hat.
` },
{ id: 'kalle', art: 'fest', zeit: '1931-06..1932-09', bei: 'segeln segl lhk star', rolle: { junge: 'neu: kalle' }, dann: 'trifft junge', t: `
@ huegel | fahrrad 40 92 s130 | junge l froh | du r | segler 72 26 s90 g-24
> Kalle Jessen ist dreizehn und mit dem Fahrrad von Flensburg gekommen. Er hat zwei Brote, einen Kompass und keine Erlaubnis.
junge (froh): Ich kann schieben. Ich kann alles schieben.
?? Seine Eltern wissen von nichts. Was machst du mit ihm?
? Ihn mitfliegen lassen und ihm sagen: Oben trägst du die Verantwortung, sonst keiner. {kalle_gelehrt ~kalle, kalle_verantwortung, kalle.bez +3} -> flug
? Ihn mitfliegen lassen und ihm sagen: Oben tut man, was der Lehrer befiehlt. {kalle_gelehrt ~kalle, kalle_gehorsam, kalle.bez +2} -> flug
? Ihn mit dem Zug nach Hause schicken. {kalle.bez -1, kalle.weg = heim}
junge (traurig): Ich komme wieder. Mit Erlaubnis.
-> ende
:flug
@ luft | segler 52 46 s210 g-24 r14
> Er schreit den ganzen Weg hinauf. Oben ist er still. Den Satz merkt er sich.
` },
{ id: 'thiepval', art: 'fest', zeit: '1932-08-03..1932-11', wenn: 'nl_wasser | nl_granaten', t: `
= zeitung
@ huegel | thiepval 56 74 s100 | herr 16 weit hinten barhaupt | dame 24 weit hinten
> Über der Ancre haben die Engländer ein Tor aus Ziegeln gebaut, fünfundvierzig Meter hoch, für alle, die an der Somme gefallen sind und die man nie gefunden hat. Am 1. August hat es der französische Präsident eingeweiht. Siebzigtausend Namen stehen darauf. Von dort oben sieht man hinunter zu eurem Trichter.
?? Es sind zwei Tage mit der Bahn. Was tust du?
? Hinfahren und nach ihm suchen. {geld -1, thiepval} -> hin
? Die Zeitung zusammenfalten. Es ist sechzehn Jahre her. {nerven +1}
?> Am Abend faltest du sie wieder auf und liest die Zahl noch einmal.
-> ende
:hin
@ huegel abend | thiepval 50 92 s190 | du 24 weit hinten barhaupt
{wenn nl_wasser}> Die Namen stehen nach Regimentern geordnet. Du suchst einen Arthur und findest Hunderte. Nach dem Nachnamen hast du damals nicht gefragt.
{wenn nl_granaten}> Die Namen stehen nach Regimentern geordnet. Du liest zwei Stunden lang. Er hätte dir seinen wohl gesagt, wenn du geblieben wärst.
> Ein alter Gärtner mit englischer Mütze stellt die Gießkanne ab und fragt, welches Regiment.
?? Du hast auf der anderen Seite gelegen. Was antwortest du ihm?
? „Das andere.“ {nerven -1, wissen +1}
?> Er nickt, als käme das öfter vor. Dann gibt er dir die Gießkanne, denn es fehlen noch zwei Reihen.
? Den Kopf schütteln und gehen. {nerven +1}
?> Am Tor drehst du dich um. Er gießt schon weiter.
` },
{ id: 'arras32', art: 'fest', zeit: '1932-08-10..1932-12', wenn: '(nummer_hilfe | nummer_lassen | nummer_fang) & !bei.haft & !bei.fern & !bei.ausland', t: `
{wenn nummer_hilfe}-> brief
= zeitung
@ stube +tisch | du ml nah +zeitung hemd barhaupt
> In Arras haben die Engländer eine Wand eingeweiht. Darauf stehen die Namen der Flieger, die in Frankreich gefallen sind und kein Grab haben. Es sind neunhunderteinundneunzig.
> Einen von ihnen hast du liegen sehen, in der Nacht vor Bullecourt, mit einer Lederjacke über dem Gesicht. Pryce.
?? Mit der Bahn ist es ein Tag. Fährst du hin, um nachzusehen, ob er daraufsteht?
? Hinfahren. {geld -1, arras} -> hin
? Nicht fahren. Du weißt, was daraufsteht. {nerven +1}
?> Du schneidest den Artikel aus und legst ihn in ein Buch. In welches, weißt du bald nicht mehr. Dass er da ist, weißt du.
-> ende
:hin
@ friedhof abend | tafel 60 78 s170 | du 26 nah hinten barhaupt
> Die Namen sind nach Buchstaben geordnet. Unter P, ziemlich weit unten: PRYCE D. Es hat ihn also nie jemand herausgeholt. Im Sommer 1917 ging der Krieg noch ein Dutzend Mal über diese Stelle.
{wenn nummer_fang}-> mann
> Allein hat Garland ihn damals nicht aus dem Sitz bekommen. Es haben zwei Hände gefehlt. Du hattest zwei.
?? Neben der Wand liegt ein Buch, in das Besucher ihren Namen schreiben. Schreibst du deinen hinein?
? Ja. Und dahinter: „21. Juni 1917.“ {nerven -1}
?> Im Frühjahr kommt ein Brief aus England, eine einzige Zeile. „Jetzt weiß ich, wen ich fragen könnte. Garland.“ Er fragt nie.
? Nein. Du blätterst nur zurück. {nerven +1}
?> Auf der ersten Seite steht in kleiner Schrift: „Sorry it took so long, Davy. R. G.“
-> ende
:mann
@ friedhof abend | tafel 60 78 s130 | garland32 34 nah +hut | du 74 nah barhaupt mantel
> Neben dir steht ein Mann mit dem Hut in der Hand. Er sieht erst die Wand an, dann dich, dann noch einmal dich.
garland32: Anderthalb Jahre war ich bei euch hinter Draht. Daher mein Deutsch. Ihr Kamerad hat drei Tage Urlaub für mich bekommen. Ich habe mich oft gefragt, ob sie schön waren.
{wenn nummer_zettel}garland32: Ihr Zettel ist angekommen. Davys Mutter hat ihn noch. Sie hat meine Rechtschreibung erkannt.
?? Er wartet. Was sagst du ihm?
? „Ich hätte Ihnen helfen sollen.“ {nerven -2}
?> „Ja“, sagt er. Mehr nicht. Aber er bleibt neben dir stehen, bis der Wärter das Tor schließt.
{wenn nummer_splitter}? „Ich war es nicht. In seinem Motor steckte ein Splitter der Flak.“ {splitter_gesagt, nerven -1}
?> [nummer_behalten ? „Und das haben Sie damals gemeldet?“, fragt er. Du schüttelst den Kopf. „Dann haben Sie ihn also doch noch behalten“, sagt er und setzt den Hut auf. | „Fünfzehn Jahre habe ich Sie gehasst“, sagt er. „Das war ziemlich viel Arbeit.“ Dann hält er dir die Hand hin.]
? „Rieck ist im März 1918 gefallen.“
?> Er überlegt, wer das war. Dann nimmt er den Hut wieder ab, den er gerade aufsetzen wollte.
-> ende
:brief
= brief
@ stube +tisch | du ml nah +brief hemd barhaupt
> Aus England kommt ein Brief mit einem Zeitungsbild. Man sieht eine Wand voller Namen, in Arras. [garland_brief ? Den Strumpf von damals hast du noch. | Es ist fünfzehn Jahre her, aber du erkennst die Schrift.]
~ Lieber Herr Wieland, das Wörterbuch habe ich noch. Sie haben jetzt eine Wand für die Flieger, die kein Grab haben, neunhunderteinundneunzig. Ich bin hingefahren und habe unter P gesucht. David steht nicht darauf. Er hat ja eins. Ich habe laut gelacht, und eine Dame hat mich angesehen.
~ Garland
> Du liest es zweimal. Zum ersten Mal freust du dich über einen Namen, der fehlt.
?? Er hat seine Adresse dazugeschrieben. Was antwortest du ihm?
? „Kommen Sie nach Berlin. Ich zeige Ihnen einen Himmel ohne Flak.“ {nerven -1}
?> Er will im Frühjahr kommen. Im Frühjahr 1933 schreibt er, er warte lieber noch ein Jahr.
{wenn nummer_splitter}? „Ich war es nicht. In seinem Motor steckte ein Splitter der Flak.“ {splitter_gesagt, nerven -2}
?> Die Antwort kommt mit der nächsten Post. „Ich weiß“, schreibt er. „Ich hatte auch eine Taschenlampe.“
? Nichts. Du weißt nicht, wie man so einen Brief beantwortet. {nerven +1}
?> Er liegt bei den anderen, die man beantworten müsste. Es werden mehr.
` },
{ id: 'tiedge', zeit: '1926..1932', bei: 'firma lhk star', wenn: '!tiedge.kennt', rolle: { fabrikant: 'neu: tiedge' }, dann: 'trifft fabrikant', t: `
@ salon +glaeser | fabrikant l lacht | du r
> Hermann Tiedge macht in Schrauben und in Beziehungen. Er zahlt das Essen.
fabrikant (froh): Was könnte Ihr Entwurf tragen? Nur falls einmal jemand fragt.
?? Er meint Bomben, sagt es aber nicht. Was antwortest du?
? „Zwei Leute und Gepäck.“ {tiedge.bez +1}
?> Er wiederholt es und schreibt auf die Speisekarte: dreihundert Kilo.
? „Mehr, als im Katalog steht.“ {tiedge.bez +2, geld +1, wissen +1}
?> Er bestellt Cognac. Die Zahl, die er danach nennt, steht in keinem Katalog.
` },
{ id: 'entwurf', art: 'fest', zeit: '1926..1929-06', bei: 'firma', wenn: '!entwurf', t: `
@ flugplatz | cub 62 66 s120 boden steht | beamter l +buch leder haube | du r
> Dein Entwurf steht auf dem Rollfeld, und der Prüfer der Versuchsanstalt schnallt sich an. [wahr.entwurf = fluegel & motor <= 4 ? Bei hundertachtzig Kilometern in der Stunde zittert der Steuerknüppel. | [wahr.entwurf = motor & motor <= 4 ? Nach zwanzig Minuten riecht es nach heißem Metall. | Er fliegt, wie du ihn gezeichnet hast.]]
?? Der Prüfer fragt, ob du etwas anmerken möchtest. Wenn er unterschreibt, darf sie verkauft werden. Was tust du?
? Den Flug abbrechen und noch einmal rechnen. {entwurf #zeichnung, schulden +1, motor +1}
?> Drei Nächte lang rechnest du. [wahr.entwurf = fluegel & motor <= 5 ? Dann findest du es: Ein Holm ist vier Millimeter zu dünn. Bei zweihundert wäre er gebrochen. | [wahr.entwurf = motor & motor <= 5 ? Dann findest du es: Die Ölleitung liegt zu dicht am Auspuff. Eine Stunde länger, und sie hätte gebrannt. | Es stimmt alles. Die Bank will trotzdem ihre Zinsen.]]
? Nichts sagen und die Zulassung nehmen. Sie fliegt ja. {entwurf #zeichnung, geld +2, entwurf_durchgewinkt}
?> Stempel, Unterschrift, Handschlag. Im Herbst sind die ersten drei verkauft, und bei jedem Anruf nach neun Uhr abends stehst du schnell auf.
` },
{ id: 'himmelsschrift', zeit: '1928..1932', bei: 'eig film star plei', t: `
@ buero +schreibtisch | herr l reicht | du r leder
> Reklame aus Rauch, ein Buchstabe ist einen Kilometer hoch. Bisher war es Waschpulver. Heute will der Kunde, dass du HITLER schreibst, und zahlt das Dreifache.
?? Die Rauchkanister sind schon voll. Nimmst du den Auftrag an?
? Ja. Buchstaben sind Buchstaben. {himmelswort #zeitung, geld +2, ruf_partei +1}
?> Das R verweht zuerst. Unten bleiben die Leute stehen und lesen laut mit, auch die Kinder.
? Ja, aber nach dem ersten Buchstaben geht dir leider der Rauch aus. {geld -1, ruf_grund +1}
?> Am Himmel steht ein großes H und sonst nichts. Der Kunde zahlt nicht. Die Leute raten bis zum Abend, wofür es wirbt.
? Nein. {}
?> Es macht ein anderer. Du siehst ihm von unten zu und findest, das L sitzt schief.
` },
{ id: 'wahlflug', art: 'fest', zeit: '1932-04..1932-10', bei: 'firma plei lhk', t: `
@ flugplatz | ju52 60 64 s150 boden steht | sa l | herr ml reicht mantel homburg | du r leder
> [stn = plei ? Dein altes Flugzeug steht noch in der Halle, mit dem Kuckuck auf dem Propeller. Die NSDAP will es auslösen und mieten, vier Wochen, zwanzig Städte. | Die NSDAP will ein Flugzeug mieten, vier Wochen, zwanzig Städte.] Bezahlt wird bar und im Voraus. Du sollst selbst am Steuer sitzen, und hinter dir sitzt der Kandidat.
?? Der Kandidat heißt Hitler. Übernimmst du den Auftrag?
? Ja. {wahlflug ~tiedge #rechnung, geld +4, schulden = 0, ruf_partei +3} -> an
? Nein. {wahlflug_nein ~otto, ruf_partei -1, ruf_grund +1} -> ab
? Ja. Und unterwegs hast du einen Motorschaden. {wahlflug #rechnung, motorschaden, geld +2, ruf_partei +1, ruf_grund +1, akte +1} -> schaden
:an
@ flugplatz | ju52 66 40 s120 g-24 h10 | menge 40 98 s130 vorn | menge 70 99 s130 vorn
> Hitler grüßt nicht und fliegt nicht gern. In jeder Stadt steht unten dasselbe Meer aus Händen. [stn = lhk ? Am Ende bekommst du einen Umschlag, darin sind drei Monatsgehälter. | [stn = plei ? Der Kuckuck ist ab, und das Flugzeug gehört wieder dir. | Die Firma ist gerettet.]]
-> ende
:ab
> [tiedge.kennt ? Tiedge | Der Herr von der Partei] nennt dich einen Kindskopf. In der Woche darauf fliegt die Konkurrenz.
-> ende
:schaden
@ land regen | ju52 62 70 s140 boden steht | du l nah leder froh
> Du setzt die Maschine auf einen Kartoffelacker bei Uelzen. Er wartet vierzig Minuten im Wagen und nimmt das nächste Flugzeug.
` },
{ id: 'viktor_atelier', ort: 'Berlin', zeit: '1924..1932', wenn: 'viktor.da & viktor.bez >= 1', t: `
@ atelier | viktor l nah froh | du r
> Viktor hat ein Atelier in der Motzstraße und eine Ausstellung, über die man streitet. Auf keinem Bild ist ein Flugzeug[wappen_schluessel ? , aber auf dreien ein Schraubenschlüssel. | .] Als die Letzten gehen, schließt er nicht ab.
?? Du hast den Hut schon in der Hand. Was tust du?
? Ihn wieder hinhängen und bis zum Morgen bleiben. {viktor.bez +2, liebe_viktor}
?> Am Morgen liegt Licht auf allen Bildern. Er sagt, du sollst die Hintertreppe nehmen. Er sagt es wie jemand, der das schon oft gesagt hat.
? Ein Bild kaufen und gehen. {viktor.bez +1, geld -1, bild_viktor #bild}
?> Auf dem Bild ist ein leerer Stuhl am Fenster. Du hängst es so, dass nur du es siehst.
? Ihn bitten, dich nie zu malen. Man würde dich erkennen. {viktor.bez -1}
?> Er sagt, das habe er längst getan, dreimal. Dann dreht er drei Bilder mit dem Gesicht zur Wand.
` },
{ id: 'jonas_flug', ort: 'Müggelsee', zeit: '1924..1932', wenn: 'jonas.lebt & jonas.kennt & !bei.ausland', t: `
@ luft | cub 52 52 s200 g-24
> Jonas ist Arzt geworden wie der Vater. Am Sonntag fliegt ihr zusammen einen geliehenen Doppelsitzer über den Müggelsee, ohne Ziel.
{wenn jonas_versprochen}jonas: Wir haben es uns mit zwölf versprochen. Du schuldest mir noch einen Gleiter.
?? Unten beginnt morgen wieder die Woche. Was macht ihr mit der letzten halben Stunde?
? Du gibst ihm das Steuer. Er darf landen. {jonas.bez +2}
?> Er setzt dreimal auf, bevor sie unten bleibt. „Prellungen“, sagt er, „sonst nichts“, und strahlt.
? Ihr redet über die Zeitung von heute und darüber, was sie über Juden schreibt. {jonas.bez +1, wissen +1}
?> Er sagt, das gehe vorüber wie ein Schnupfen. Dann sagt er lange nichts, und das ist seine eigentliche Diagnose.
` },
{ id: 'kaethe_flug', ort: 'Berlin', zeit: '1926..1932', wenn: 'kaethe.lebt & kaethe.kennt', t: `
@ messe +glaeser | kaethe l nah barhaupt | du r
> Käthe fliegt Reklame, Post und Fallschirmspringer, nur Linie darf sie nicht. „Fahrgäste würden aussteigen“, hat der Direktor gesagt. Gegangen ist dann sie.
?? Sie lacht nicht dabei. Was tust du?
? Ihr deinen nächsten Auftrag überlassen und dich krankmelden. {kaethe.bez +2, kaethe.schuld +1}
?> Sie fliegt ihn, bei schlechtem Wetter und ohne einen Kratzer. Der Kunde schreibt, er habe selten einen so guten Piloten gehabt.
? Mit ihr ein Glas auf den Direktor trinken. {kaethe.bez +1}
?> Nach dem zweiten Glas macht sie ihn nach, mit Bauch und Uhrkette. Morgen fliegt sie wieder Waschpulver.
` },
{ id: 'kasulke_gruss', zeit: '1924-11..1932', bei: 'berlin', wenn: 'kasulke.kennt', t: `
@ treppe | kasulke l seite | du r
> [kasulke.bez >= 1 ? Frau Kasulke nimmt deine Pakete an und stellt sie dir vor die Tür. | Wenn du die Treppe hochgehst, bewegt sich gegenüber die Gardine.]
?? Du kommst von einem Flug und hast noch den Koffer in der Hand. Hältst du an?
? Ja. Du hast ihr Marzipan aus Königsberg mitgebracht. {kasulke.bez +1}
?> Sie dreht die Schachtel um, liest den Preis und sagt, das wäre nicht nötig gewesen. Dann macht sie die Tür weiter auf als sonst.
? Nein. Du bist müde. {}
?> Die Gardine bewegt sich noch einmal. Dann ist es im Treppenhaus wieder still.
` },
{ id: 'papagei', zeit: '1924-06..1928', bei: 'sued', t: `
= brief
@ fluss | papagei 66 98 s170 | du ml +brief hemd barhaupt
~ Wir haben jetzt eine Regierung, die bis Mittwoch hält, und Licht bis zehn. Lene hat ein Kleid mit kurzen Ärmeln. Wann kommst du?
~ Mutter
?? Der Brief war sechs Wochen unterwegs. Was antwortest du deiner Mutter?
? „Zu Weihnachten.“ {mathilde.bez +1, lene.bez +1}
?> Sie streicht den Tag im Kalender an. Das schreibt dir Lene, mit drei Ausrufezeichen.
? „Bald.“ {mathilde.bez -1}
?> Das hat in jedem deiner Briefe gestanden. Sie schreibt zurück, sie kenne das Wort.
` },
{ id: 'schauspieler', zeit: '1924-04..1932', bei: 'film star', t: `
@ atelier | kamera 74 98 s120 | herr l angst hebt leder haube | du mr verschraenkt
> Der Hauptdarsteller will wissen, was für ein Gesicht man macht, wenn man abgeschossen wird. Er hat drei Vorschläge und führt sie vor.
?? Er wartet auf dein Urteil. Du weißt, wie es wirklich ist. Was sagst du?
? „Man macht keins. Man guckt auf den Höhenmesser.“ {ruf_truppe +1}
?> Er denkt lange darüber nach. Im Film macht er dann doch eines, und das Publikum weint.
? „Das zweite war gut.“ {ruf_presse +1, geld +1}
?> Er macht es noch einmal, mit etwas mehr Schmerz. Du hältst ihm die Lampe.
` },
{ id: 'erbe_brief', zeit: '1924..1932', held: 'erben', t: `
= brief
@ stube | du ml +brief
~ Ich war mit Hannes Wieland in einer Staffel. Er hat mir einmal den Platz im Unterstand überlassen. Wenn Sie etwas brauchen, schreiben Sie.
?? Was machst du mit dem Brief?
? Antworten und fragen, wie er war. {ruf_truppe +1, wissen +1}
?> Die Antwort hat vier Seiten. Auf der dritten steht, dass Hannes im Schlaf Motoren nachgemacht hat.
? Den Brief zu den anderen legen. {}
?> Es werden mit den Jahren mehr. Alle schreiben, er sei ein guter Kamerad gewesen. Keiner schreibt, was das heißt.
` },
{ id: 'zettel_wieder', ort: 'Berlin', art: 'folge', zeit: '1928-03..1932-12', wenn: 'nebel_zettel & held = hannes & hannes.lebt', t: `
= brief
@ stube | du ml +brief barhaupt
~ Dear Sir, mein Name ist Whitlock. Am 21. März 1918 war ich Gefreiter im sechzehnten Manchester. Eine Stelle in Potsdam hat mir geschrieben, dass an diesem Tag wohl nur eine Besatzung in Frage kommt.
~ Sie haben uns damals einen Zettel geschickt. Ich habe ihn aufgehoben, weil ich gerade nichts zu lesen hatte. Er lag vierzehn Monate im Lager in meinem Brotbeutel und liegt jetzt in meiner Bibel, beim Buch Hiob, wo ich nie weiterkomme.
~ Mein Sohn lernt Deutsch und sagt, der Satz sei voller Fehler. Ich habe ihm gesagt, es war der höflichste Satz, den ich an diesem Tag gelesen habe.
?? Er bittet dich um nichts. Antwortest du ihm?
? Ja. Du berichtigst die Fehler und schickst ihm den Satz zurück. {englisch, nerven -1}
?> Zu Weihnachten kommt eine Karte. Der Sohn hat eine Eins bekommen. In Deutsch, schreibt er, nicht in Geschichte.
? Du legst den Brief zu den anderen, die du nicht beantwortest. {nerven +1}
?> Manchmal, beim Suchen nach etwas anderem, fällt er dir in die Hand. Dann liest du ihn noch einmal und legst ihn wieder nach unten.
` },
{ id: 'rehm_wieder', art: 'folge', zeit: '1926-04..1932-12', wenn: 'neuling_lebt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ flugplatz | doppel 60 60 s130 boden steht | rehm27 l nah froh | du r mantel
> Ein Verkehrsflieger der Lufthansa steigt aus, nimmt die Mütze ab und bleibt vor dir stehen. Er ist breiter geworden. Aber er steckt zwei Finger durch einen Ärmel, der gar kein Loch hat, und wackelt damit.
rehm27: Vierhunderttausend Kilometer, Herr Leutnant. Und bei Rot halte ich an, das hab ich mir gemerkt.
> Er hat eine Frau, zwei Töchter und eine Glatze. Die ältere Tochter heißt Hanna. Er sagt, das sei Zufall, und wird rot dabei.
?? Er fragt, ob du mitkommen willst, nach Königsberg, ein Platz ist frei. Fliegst du mit?
? Ja, vorn, neben ihm. {nerven -2, blind +1}
?> Ihr redet drei Stunden lang über Zündkerzen. Beim Aussteigen gibt er dir die Hand, und keiner von euch erwähnt den Kerl mit dem weißen Flugzeug.
? Nein. Du hast hier zu tun. {nerven -1}
?> Er versteht das. Beim Start wackelt er mit den Flächen, genau so lange, wie es die Vorschrift gerade noch nicht verbietet.
` },

{ id: 'heimfeuer', ort: 'Berlin', art: 'folge', zeit: '1926-01..1932-10', wenn: 'riese_bombe & lene.lebt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube nacht | lene l nah froh | grammophon 50 82 s80 | du r nah barhaupt
> Der Rundfunk überträgt an diesem Abend aus London. Ein Männerchor singt etwas Langsames, auf Englisch. Lene hat die flache Hand auf den Lautsprecher gelegt. So hört sie Musik, und sie sagt, bei Chören summt es am schönsten.
> Dann spricht der Ansager. Das Lied heißt „Keep the Home Fires Burning“, haltet die Feuer zu Hause am Brennen. Den Text schrieb eine Mrs. Lena Ford. Sie starb am 7. März 1918 in ihrem Haus in London, mit ihrem Sohn, durch eine deutsche Bombe.
> Der Chor fängt noch einmal von vorn an. Lene hat dein Gesicht gesehen. Sie schreibt auf den Rand der Programmzeitung: „Was singen sie?“
?? Es war dieselbe Nacht, und es war eine einzige große Bombe. Ob es deine war, wird dir nie jemand sagen. Was schreibst du ihr auf?
? Alles: die Wolke, den Hebel, das Licht. {lene.bez +1, nerven -1, schuld +1}
?> Sie liest es zweimal. Dann nimmt sie deine Hand, legt sie auf den Lautsprecher und ihre darüber, bis das Lied zu Ende ist.
? „Ein Lied über das Heimkommen.“ {nerven +1}
?> Sie nickt und lächelt. Es stimmt ja auch. Sie lässt die Hand auf dem Lautsprecher liegen, bis das Summen aufhört.
` },
{ id: 'schulze27', ort: 'Berlin-Tempelhof', art: 'folge', zeit: '1926-05..1928', wenn: '(fahrgaeste_ruhig | fahrgaeste_elend) & (stn = lh | stn = eig) & held = hannes & hannes.lebt', t: `
@ flugplatz | schulze l nah froh +koffer | maedchen ml | du r leder barhaupt
> An der Sperre steht eine alte Frau mit einem Koffer, den du kennst, und einem Hut, den du auch kennst. Frau Schulze aus Roßlau. Dein erster Winter mit Fahrgästen ist lange her, aber den Dackel im Gewitter vergisst man nicht.
schulze: Meine Enkelin wollte es nicht glauben. Jetzt habe ich zwei Karten gekauft. Fliegen Sie heute wieder so schön[fahrgaeste_elend ? durcheinander | langweilig]?
{dann nerven -1}
> Das Mädchen sitzt am Fenster und sagt vierzig Minuten lang kein Wort. Bei der Landung fragt es, ob man das lernen kann oder ob man dafür ein Mann sein muss. Frau Schulze antwortet, bevor du es kannst.
schulze: Lernen, Kind. Der hier hat es doch auch gelernt.
` },
{ id: 'resi_wieder', ort: 'Berlin', art: 'folge', zeit: '1926-04..1932', wenn: 'flugtag_gestoppt & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ flugplatz | resi ml nah leder froh | doppel 74 64 s110 boden steht | du r leder barhaupt
> Auf der Rückseite der Zeitung ist ein Bild von Resi Thaler, kopfüber, in Chicago. Zwei Wochen später steht sie vor dir, richtig herum. Sie trägt einen Pelz und darunter dieselbe alte Lederjacke.
resi: Siebenhundert Loopings seit Leipzig. Ich habe mitgezählt. Der erste, den ich nicht geflogen bin, war der beste.
> Sie hat einen kleinen Rahmen dabei. Hinter Glas liegt ein Stück Draht, mittendurch geschnitten. Die andere Hälfte, sagt sie, hängt bei ihr, über dem Bett, neben ihrer Mutter.
{dann resi_wieder #draht, nerven -2, ruf_presse +1}
` },
{ id: 'resi_haube', ort: 'Leipzig', art: 'folge', zeit: '1924-08..1930', wenn: 'flugtag_absturz & held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ [bei.ausland ? stube | friedhof] | frau l weit | [bei.ausland ? kiste 60 90 s60 | du r nah barhaupt]
~ Sehr geehrter Herr Wieland, ich räume die Sachen meiner Schwester Theresia auf. Ich habe ein Heft gefunden, in dem sie jeden Flug bewertet hat, mit Schulnoten. Bei Ihnen steht meistens eine Zwei. Einmal steht: „Hannes sieht alles. Beruhigend.“
~ Man hat uns gesagt, es sei ein Draht gewesen, und niemand habe es sehen können. Ich wollte Sie fragen, ob das stimmt.
?? Du bist neben ihr geflogen und hast den Draht gesehen. Was schreibst du ihrer Schwester?
? Dass es stimmt. Niemand hat es sehen können. {schuld +2}
?> Sie bedankt sich mit einer Karte. Es sei gut, das zu wissen. Du legst sie so weg, dass du sie nicht versehentlich findest.
? Dass es nicht stimmt. {schuld -2, nerven +1}
?> Es kommt kein Brief mehr. Nach einem Jahr kommt das Heft, ohne ein Wort dazu. Auf der letzten Seite steht der Tag in Leipzig, von Resi am Morgen eingetragen. Das Feld für die Note ist leer.
` },
{ id: 'kaefer', art: 'folge', zeit: '1926..1931', t: `
= brief
@ [bei.haft ? zelle | stube] +tisch | du mr +brief froh
> Ein dicker Umschlag aus Bogotá, mit elf Briefmarken, auf jeder ein Flugzeug. Darin liegt ein Sonderdruck in Spanisch und Latein, „Neue Käfer vom unteren Magdalena“, Seite 212 bis 230. Auf Seite 219 ist einer rot angestrichen.
# Phanaeus wielandi, nov. spec.
> „Benannt nach dem Flieger Juan Wieland, der das einzige bekannte Stück in seiner Brusttasche transportierte. Glänzend, kräftig, etwas schwerfällig im Flug.“
~ Lieber Freund, ich bin jetzt Assistent am Museum. Der Käfer ist ein Mistkäfer, das hätte ich Ihnen vielleicht damals schon sagen sollen. Ihr Aurelio
{dann kaefer #sonderdruck, nerven -2}
> Du liest den Satz mit dem Flug noch einmal. Schwerfällig. Der Mann ist nur einmal mit dir geflogen, und er hatte Fieber.
` },
{ id: 'naehmantel', art: 'folge', zeit: '1924-01..1924-12', wenn: 'hannes.lebt & held = hannes', t: `
= brief
@ [bei.haft ? zelle | stube] | kiste 66 88 s60 | du ml nah +brief
> Ein Paket von der Näherin, deren Maschine du im Oktober umsonst gerichtet hast. Darin liegt ein Wintermantel, aus einer Pferdedecke geschneidert. Er passt, obwohl sie nie Maß genommen hat.
~ Damit wir quitt sind. Das Futter war das Billigste, was ich hatte.
> Du drehst ihn um. Das Futter ist aus Tausendmarkscheinen, sauber versäubert, Kante an Kante. Auf jedem sieht dich derselbe Mann mit Pelzkragen an.
{dann mantel_geld #mantel, nerven -2}
` },
{ id: 'marta26', art: 'folge', zeit: '1926-02..1928', wenn: 'dorf_gewarnt & held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ klasse | marta26 l nah +brief | kind 58 weit | kind 70 weit | kind 82 weit
~ Sehr geehrter Herr Wieland, ich weiß Ihren Namen von der Bahnstation, Sie haben dort unterschrieben. Wir haben wieder eine Schule, aus Stein. Lettland ist jetzt ein Staat und schickt uns Kreide.
{wenn dorf_kind}~ Der Säugling von damals ist sieben. Er spricht spät und langsam, aber er spricht. Die Mutter hat nie wieder Mohn im Haus gehabt.
{wenn dorf_kuh}~ Die Kuh hat noch vier Winter gelebt. Der Bauer hat ihr einen Namen gegeben, den ich Ihnen nicht übersetze. Es ist Ihrer.
~ Von den anderen Häusern wissen wir nichts. Es hat danach geregnet, viele Tage. Die Kinder schreiben eine Chronik und fragen mich, wer der Deutsche war. Was soll ich ihnen sagen?
~ Marta Ozola
?? Du liest den Brief am Fenster, zweimal. Was antwortest du?
? „Einer, der bei denen war und dann nicht mehr.“ {nerven -1}
?> Sie schickt dir eine Abschrift der Seite. Dein Satz steht darin, auf Lettisch und auf Deutsch. Jemand hat eine Kuh danebengezeichnet.
? „Schreiben Sie lieber die Namen der anderen auf.“ {nerven +1, wissen +1}
?> Die Seite, die sie dir schickt, ist eine Liste. Es sind elf Namen. Ganz unten, mit Bleistift, steht noch ein zwölfter: „H. W., kam zu spät und kam.“
? Du antwortest nicht. {schuld +1}
?> Du hebst den Brief auf. Wegen der Marke, sagst du. Darauf ist eine Sonne mit drei Sternen.
` },
] });
})();

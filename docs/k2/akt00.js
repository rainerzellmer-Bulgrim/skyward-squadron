(() => {
'use strict';
/* Allgemein: Szenen, die über mehrere Akte hinweg vorkommen (Frontzeit, Familie, Briefe). Immer geladen.
   Frontzeit steht im Zeitraffer für die Missionen, die noch nicht gebaut sind: eine Haltung wählen, dann das Schicksal. */
K2.akt({ nr: 0, zeit: '1910..1955', fakten: {
  verheiratet: 'Du hast geheiratet.', kind_da: 'Du bist Vater geworden.', brief_unbeantwortet: 'Du hast einen Brief aus England nicht beantwortet.',
  meldung_ehrlich: 'Du hast in einer Meldung eine Lücke gelassen, wo du nichts gesehen hattest.', hat_mitgenommen: 'Du hast jemanden mitgenommen, der auf keiner Liste stand.',
  liebe_viktor: 'Du bist über Nacht bei Viktor geblieben.', harlow_post: 'Du schreibst dir mit Edward Harlow.', grossvater_brief: 'Du hast den Umschlag deiner Mutter geöffnet.', grossvater_verbrannt: 'Du hast den Umschlag deiner Mutter ungelesen verbrannt.',
}, stationen: { start: { n: 'Der leere Bogen', zeit: '1910-05', ort: 'Berlin', t: '> .', zuege: 0, weiter: 'werk platz schule', weg: `
# Womit alles anfängt
@ flugplatz +zaun | farman 62 30 s130 g-26 | august l halb zeigt froh | du ml halb hemd schieber
> Du heißt Hannes Wieland, bist zwölf und wohnst in Berlin-Treptow. Dein Vater ist Motorenschlosser. Am Sonntag seid ihr zu Fuß nach Johannisthal gegangen, zu dem neuen Flugplatz, weil dort Menschen fliegen sollen.
> Es stimmt. Ein Doppeldecker kam so tief über den Zaun, dass euch die Mützen vom Kopf flogen. Dein Vater hat ihm noch nachgesehen, als er längst gelandet war. Seitdem schläft er nicht mehr.
@ kueche nacht +tisch | august ml kinn | du mr hemd barhaupt | mathilde r
> Heute Abend schiebt er seinen Teller weg.
august: Ich habe am Flugplatz einen Schuppen gemietet. Für Flugmotoren. Da könnte ich nachmittags einen Jungen brauchen, der hinhören kann.
mathilde: Der Rektor war hier. Hannes soll aufs Gymnasium, die Schule zahlt es ihm. Als Einzigem aus der Klasse.
> Davon hat dir niemand etwas gesagt. Und du hast auch etwas verschwiegen: Am Zaun hat dich ein Flieger gefragt, ob du Botengänge für ihn machst, zehn Pfennig das Stück.
> Sie sehen dich an, alle beide. Zum ersten Mal fragen sie dich.
?? Was willst du?` } },
szenen: [
{ id: 'fz_jagd1', zeit: '1915-08..1918-10', bei: 'jagd1', oft: 4, t: `
@ messe | flieger l nah barhaupt offizier muede | du mr | kellner r weit
> [jahr = 1918 ? In der Messe hängen mehr Bilder von Toten als Mäntel von Lebenden. Der Tommy hat jetzt Schokolade im Notpaket, und ihr habt Rüben. | [war.fz_jagd1 >= 3 ? Jemand hat angefangen, die Stühle in der Messe zu zählen und nicht mehr die Leute. Es sind neun Stühle zu viel. | [war.fz_jagd1 >= 2 ? Wieder drei Wochen. Auf der Tafel stehen neue Namen, und du hast dir die alten kaum gemerkt. | Zwischen zwei Tagen, an die man sich erinnert, liegen zwanzig andere.]]]
?? Drei Wochen Dienst an der Front liegen vor dir. Wie fliegst du sie?
? Jagen, wo es geht. -> jagen
? Bei den Neuen bleiben und auf sie achten. -> neue
? Fliegen, was befohlen ist, und schlafen. -> ruhe
:jagen
{dann nerven +2}
% zwei 14, sieg 34, nichts 30, wund 9, gefangen 5 kann.gefangen, gefallen 5
:neue
{dann nerven +1, ruf_truppe +1}
% sieg 14, neuer 60, verloren 14, wund 6, gefangen 3 kann.gefangen, gefallen 2
:ruhe
% nichts 86, sieg 6, wund 5, gefangen 2 kann.gefangen, gefallen 1
:zwei
@ luft | brite 70 62 s100 g40 n-30 r40 brennt | brite 24 30 s70 g-60 n-24 r20 brennt | doppel 46 24 s90 g20 r-20
{dann siege +2, gemeldet +2, ruf_presse +1}
> Zwei an einem Vormittag. Beim zweiten siehst du das Gesicht.
-> ende
:sieg
@ land | brite 66 58 s110 g30 n-34 r60 brennt | doppel 28 28 s90 g30 r20
{dann siege +1, gemeldet +1}
> [siege >= 3 ? Er kippt weg wie jemand, der sich im Schlaf umdreht. Du wartest auf das Gefühl vom ersten Mal. | Einer fällt, und die Infanterie bestätigt ihn. Du schreibst Ort und Uhrzeit auf. Der Name steht nicht im Formular.]
-> ende
:nichts
@ flugplatz regen | doppel 70 66 s100 boden steht | du l nah muede barhaupt
{dann gemeldet +1}
> [war.fz_jagd1 >= 2 ? Regen, dann Nebel, dann ein Alarm, der keiner war. Jemand gewinnt beim Skat drei Monatssolde und verliert sie bis zum Abend. | Du schießt auf einen, der im Dunst verschwindet. Gemeldet, nicht anerkannt.]
-> ende
:neuer
@ luft | doppel 34 56 s140 g-24 r8 | doppel 76 34 s90 g-24
> Der Neue neben dir kommt jedes Mal zurück. Er weiß nicht, warum, und du sagst es ihm nicht.
-> ende
:verloren
@ zelt nacht | bett 64 94 s110 | koffer 62 82 s90 | du l traurig barhaupt
{dann nerven +1}
> [war.fz_jagd1 >= 2 ? Er hatte sich gerade angewöhnt, dich zu duzen. | Du hast nach links gesehen. Rechts war der Neue, und dann war rechts niemand.]
-> ende
:wund
@ land abend | doppel 70 74 s110 steht kaputt n-14 g30 boden | du 30 weit sitzt wunde
{dann verwundet +1, nerven +1}
> Ein Schlag ins Bein, warm bis in den Stiefel. Du landest auf einem Rübenacker und wartest vier Stunden auf den Wagen.
-> ende
:gefangen
@ front | doppel 72 64 s100 boden steht kaputt | tommy l nah ruft | tommy ml | du r hebt
{dann gefangen = 1}
> Der Motor steht. Unter dir laufen Männer in der falschen Farbe aus einem Graben und winken dich herunter.
-> ende
:gefallen
@ luft rauch | doppel 50 50 s130 g30 n-44 r70 brennt
{dann stirbt held Luftkampf}
> Du hast ihn nicht gesehen. Die meisten sehen ihn nicht.
` },
{ id: 'fz_aufkl1', zeit: '1914-10..1918-10', bei: 'aufkl1', oft: 4, t: `
@ front | doppel 60 24 s130 g-26 | flak 44 34 s80
> [war.fz_aufkl1 >= 4 ? Wo im letzten Jahr ein Wald war, zeichnest du jetzt einzelne Stämme ein. Auf der neuen Karte fehlen sie. | [war.fz_aufkl1 >= 3 ? Dein neuer Beobachter hat gestern noch in der Schule gesessen. Er zählt laut mit und fragt, ob er das darf. | [war.fz_aufkl1 >= 2 ? Du kennst jeden Schornstein zwischen hier und dort, und bei jedem Flug fehlt einer. | Zählen, zeichnen, melden. Gräben sehen von oben aus wie Risse in einem Teller.]]]
?? Was von unten auf dich geschossen wird, siehst du immer erst danach. Wie machst du deine Arbeit?
? Tiefer gehen, um sicher zu sein. -> tief
? Oben bleiben und schreiben, was man sieht. -> hoch
? Eine Lücke lassen, wo man nichts sehen konnte. -> luecke
:tief
@ front | doppel 54 32 s170 g-20 r12 | explosion 20 78 s50 | flak 76 40 s70
{dann nerven +1, ruf_truppe +1}
% heil 74, wund 12, gefangen 9 kann.gefangen, gefallen 5
:hoch
@ land | doppel 56 34 s120 g24
% heil 92, gefangen 5 kann.gefangen, wund 2, gefallen 1
:luecke
@ amt nacht +schreibtisch | offizier ml zorn haelt | du r muede
{dann meldung_ehrlich #meldung}
> Am Abend schickt der Stab die Karte zurück. Auf der Lücke steht ein Fragezeichen in roter Tinte.
-> ende
:heil
@ front | explosion 30 76 s90 | explosion 62 70 s60 | doppel 78 22 s60
> [war.fz_aufkl1 >= 2 ? Alles steht noch dort, wo es gestern stand, nur die Bäume nicht. | Die Meldung stimmt. Drei Stunden später schießt die eigene Artillerie dorthin, wo du das Kreuz gemacht hast.]
-> ende
:wund
@ luft | offizier l nah haube angst | du r nah leder zu
{dann verwundet +1}
> Splitter von unten durch den Sitz. Der Beobachter bindet dir im Flug das Bein ab.
-> ende
:gefangen
@ land rauch | doppel 66 74 s120 boden steht brennt | du 20 weit hinten | offizier 32 weit hinten
{dann gefangen = 1}
> Ein Loch im Tank, und der Wind steht falsch. Ihr verbrennt die Maschine, bevor sie bei euch sind.
-> ende
:gefallen
@ luft | flak 52 46 s130 | doppel 50 56 s120 n-30 r50 brennt
{dann stirbt held Flakfeuer}
> Eine einzelne Granate, für niemanden bestimmt.
` },
{ id: 'fz_bomben1', zeit: '1915-08..1918-10', bei: 'bomben1', oft: 4, t: `
@ luft nacht | gotha 52 48 s190 g-26
> [war.fz_bomben1 >= 3 ? Es ist derselbe Bahnhof wie im letzten Monat. Sie haben ihn repariert, und die Häuser daneben auch. | [war.fz_bomben1 >= 2 ? Noch ein Bahnhof, noch eine Nacht. Der Ort hat einen Namen, aber auf der Karte steht nur eine Nummer, und um den Bahnhof herum wohnen Leute. | Am Anfang wirft man die Bomben mit der Hand. Dann kommen Schienen, dann Listen. Heute Nacht steht ein Bahnhof darauf, und um ihn herum wohnen Leute.]]
?? Von unten schießt die Flak. Wie wirfst du?
? Tief anfliegen, damit es den Bahnhof trifft. -> tief
? Aus der Höhe werfen wie die anderen. -> hoch
? Auf das Feld werfen und umkehren. -> feld
:tief
@ bahnhof nacht | lok 26 90 s80 | gotha 56 26 s120 g-20
{dann nerven +2}
% heil 72, wund 12, gefangen 8 kann.gefangen, gefallen 8
:hoch
@ strasse nacht | explosion 30 86 s80 | glut 60 60 | gotha 60 18 s70
{dann nerven +1, schuld +1}
> Neben den Gleisen geht eine Häuserzeile an. Keiner sagt etwas.
% heil 88, gefangen 6 kann.gefangen, wund 3, gefallen 3
:feld
@ land nacht | explosion 40 78 s50 | gotha 64 30 s120 g20
{dann nerven +1}
> Der Bordschütze sieht dich an und schreibt „Ziel getroffen“. Er hat drei Kinder.
-> ende
:heil
@ flugplatz abend | gotha 30 66 s90 boden steht | gotha 62 64 s80 boden steht | gotha 74 24 s60 | du l nah muede
> Ihr landet im ersten Licht. Von sechs Maschinen stehen vier auf dem Platz, eine kommt noch.
-> ende
:wund
@ wald nacht | gotha 60 60 s150 n-16 r14 kaputt | du l wunde
{dann verwundet +1}
> Die Landelampe brennt nicht. Du triffst den Platz, aber auch die Pappeln davor.
-> ende
:gefangen
@ meer abend | gotha 60 62 s150 kaputt steht n-6 | englaender l | du ml hebt barhaupt
{dann gefangen = 1}
> Ein Motor weniger, und der Gegenwind frisst den Rest. Ihr geht auf einem Strand nieder, der nicht euer Strand ist.
-> ende
:gefallen
@ wald nacht rauch | gotha 58 46 s140 n-20 r30
{dann stirbt held Absturz bei Nacht}
> Im Nebel über dem eigenen Platz, dreihundert Meter vor dem Licht.
` },
{ id: 'fz_jagd2', zeit: '1936-11..1945-04', bei: 'jagd2', oft: 5, held: 'alle', t: `
@ flugplatz | me109 66 62 s130 boden steht g-34 | flieger l nah barhaupt luftwaffe | du mr leder
> [war.fz_jagd2 >= 5 ? Die Neuen haben weniger Flugstunden, als du Dienstjahre hast. Einer fragt, wo hier der Notausgang ist. Er meint die Kabinenhaube. | [war.fz_jagd2 >= 4 ? Der Spieß sammelt die Postkarten ein, die noch an Leute kommen, die nicht mehr da sind. Er bindet sie mit einem Schnürsenkel zusammen. | [war.fz_jagd2 >= 3 ? Auf dem Schwarzen Brett stehen die Namen für morgen. Du liest sie von unten nach oben, weil unten die Jüngsten stehen. | [war.fz_jagd2 >= 2 ? Zwei aus deinem Schwarm sind neu. Du merkst dir zuerst ihre Rufzeichen und erst nach zwei Wochen ihre Namen. | [alter >= 43 ? Du bist $alter. Die Jungen nennen dich hinter deinem Rücken Großvater, und in der Kurve wird dir vor ihnen schwarz vor Augen. | [held = hannes ? Du bist $alter und fliegst mit Leuten, die bei deinem ersten Start noch nicht geboren waren. | Du bist $alter und trägst einen Namen, den hier jeder kennt.]]]]]]
?? Du führst einen Schwarm, vier Maschinen. Wie fliegst du in den nächsten Wochen?
? Vorn fliegen. -> jagen
? Den Schwarm so führen, dass alle heimkommen. -> neue
? Am Boden bleiben, sooft der Arzt es erlaubt. -> ruhe
:jagen
@ luft | me109 54 46 s190 g-26 r20
{dann nerven +2}
% sieg 40, nichts 32, wund 11, gefangen 6 kann.gefangen, gefallen 9
:neue
@ luft | me109 28 66 s110 g-20 | me109 50 48 s110 g-20 | me109 74 58 s110 g-20 | me109 70 26 s90 g-20
{dann nerven +1, ruf_truppe +1}
% neuer 60, sieg 12, verloren 16, wund 6, gefangen 4 kann.gefangen, gefallen 4
:ruhe
% nichts 92, wund 4, gefallen 1
:sieg
@ luft | spitfire 34 66 s100 g40 n-30 brennt | me109 70 24 s100 r30 | fallschirm 60 74 s60
{dann siege +1, gemeldet +1, ruf_presse +1}
> [war.fz_jagd2 >= 4 ? Er brennt nicht. Er wird nur langsamer und fliegt in einem flachen Bogen in den Boden, als wollte er dort landen. | [war.fz_jagd2 >= 2 ? Kein Fallschirm. Du fliegst trotzdem einen Kreis. | Ein Fallschirm geht auf. Du fliegst einen Kreis um ihn, und er hebt die Hand, oder er hält sich nur fest.]]
-> ende
:nichts
@ flugplatz | me109 72 62 s110 boden steht | flieger l sitzt weit | flieger ml sitzt weit | du mr halb verschraenkt
> [war.fz_jagd2 >= 4 ? Drei Wochen Regen. Einer hat einen Hund angeschleppt, und plötzlich reden alle wieder miteinander. | [war.fz_jagd2 >= 2 ? Kein Gegner, kein Sprit, kein Kaffee. Ihr sitzt in Liegestühlen und seht Wolken an. | Kondensstreifen, die sich kreuzen und wieder auflösen. Am Ende zählt jeder die Maschinen auf dem Platz.]]
-> ende
:neuer
@ flugplatz | flieger l froh luftwaffe barhaupt | du mr zeigt | me109 78 60 s90 boden steht
> [war.fz_jagd2 >= 3 ? Alle vier zurück. Keiner hat etwas getroffen. Der Kommandeur sagt, das sei kein Ergebnis. Du sagst, es seien vier. | Alle vier zurück. Einer von ihnen ist neunzehn und fragt, wie man das macht. Du zeigst es ihm mit den Händen.]
-> ende
:verloren
@ stube nacht +schreibtisch | du ml +pinsel traurig barhaupt | koffer 80 84 s120
{dann nerven +2}
> [war.fz_jagd2 >= 3 ? Du schreibst den Brief. Beim dritten Satz merkst du, dass es derselbe Brief ist wie der letzte. Du fängst noch einmal an. | Sein Koffer war noch nicht ausgepackt. Du schreibst der Mutter und lässt das weg.]
-> ende
:wund
@ lazarett | arzt l zeigt | du mr verband wunde
{dann verwundet +1}
> Glassplitter im Gesicht. Der Arzt sagt, das Auge bleibt.
-> ende
:gefangen
{wenn bei.osten}@ dorf | fallschirm 54 40 s110 | posten l weit russe helm | posten 30 weit russe helm
{wenn !bei.osten}@ dorf | fallschirm 54 40 s110 | tommy l weit helm | tommy 30 weit helm
{dann gefangen = 1}
> Du steigst aus und hängst zehn Minuten in der Stille. Unten warten sie schon.
-> ende
:gefallen
@ luft rauch | me109 52 50 s150 g30 n-46 r60 brennt | spitfire 78 22 s70
{dann stirbt held Luftkampf}
> Zu langsam. Früher wärst du schneller gewesen.
` },
{ id: 'fz_bomben2', zeit: '1940-05..1943-06', bei: 'bomben2', oft: 4, held: 'alle', wenn: 'stn != stuka', t: `
@ kabine nacht | landser l nah haube | du ml haube leder | funker mr haube | landser r haube
> [war.fz_bomben2 >= 4 ? Der Funker hat eine Liste der Städte in den Deckel seiner Brotdose geritzt. Der Deckel ist voll, er nimmt jetzt den Boden. | [war.fz_bomben2 >= 3 ? Zwei der vier in der Kanzel sind neu. Sie atmen schneller. | [war.fz_bomben2 >= 2 ? Dieselbe Heinkel, dieselben vier Mann, eine andere Stadt. Keiner fragt mehr, wie sie heißt. | Vier Mann in der Kanzel einer Heinkel. Jeder kennt den Atem der anderen über die Bordsprechanlage.]]] Unter euch liegt eine Stadt, und der Bombenschütze wartet auf dein Zeichen.
?? Was sagst du ihm?
? „Über dem Ziel, wie befohlen.“ -> ziel
? „Jetzt.“ Da sind unter euch noch Felder. -> frueh
? „Der linke Motor läuft unrund. Wir kehren um.“ -> um
:ziel
@ land nacht | explosion 26 80 s60 | explosion 48 72 s50 | glut 40 50 | he111 60 28 s150
{dann schuld +2, nerven +1}
> [war.fz_bomben2 >= 3 ? Auf dem Rückweg zieht der Bombenschütze die Handschuhe aus und sieht seine Hände an, erst die eine, dann die andere. | [war.fz_bomben2 >= 2 ? Es brennt schon, als ihr kommt. Man braucht nicht zu zielen. Man wirft es einfach dazu. | Unter dir geht eine Stadt an. Von oben hat Feuer keine Geräusche.]]
{wenn poplar_weiss}> Du weißt, wie es unten aussieht. Du hast es gelesen, vor langer Zeit, in einer englischen Zeitung.
% heil 80, wund 6, gefangen 8 kann.gefangen, gefallen 7
:frueh
@ land nacht | he111 56 40 s180 g-24
{dann nerven +2}
> [war.fz_bomben2 >= 2 ? Wieder zehn Sekunden zu früh. „Abgedriftet“, sagt der Beobachter, bevor jemand fragt. Er trägt einen Wind ein, den es nicht gibt. | Zehn Sekunden zu früh, dunkles Land. Der Beobachter schaltet die Lampe aus und sagt nichts.]
% heil 84, gemeldet 8, gefangen 5 kann.gefangen, gefallen 4
:um
@ luft nacht | he111 52 50 s190 g40 r24
{dann nerven +1}
% heil 74, gemeldet 26
:heil
@ flugplatz abend | he111 62 62 s130 boden steht | meister l +pinsel seite | du mr muede
> [war.fz_bomben2 >= 3 ? Ihr landet als Dritte. Vor euch stehen zwei Maschinen, hinter euch kommt keine mehr. | [war.fz_bomben2 >= 2 ? Ihr landet. In der Baracke sind noch vier Teller gedeckt, die niemand abräumt. | Ihr landet. Der Wart zählt Löcher und malt Kreidekreise darum.]]
-> ende
:gemeldet
@ buero +schreibtisch | oberst ml froh kinn | du r ernst
{dann akte +1}
> Jemand hat es gemeldet. Der Kommandeur fragt nur einmal, und er fragt freundlich.
-> ende
:wund
@ kabine nacht | funker 24 74 halb liegt zu | du mr nah wunde angst
{dann verwundet +1}
> Der Funker ist tot, und du fliegst mit einer Hand.
-> ende
:gefangen
{wenn bei.osten}@ land rauch | he111 66 70 s150 steht kaputt boden | rotarmist l +gewehr | rotarmist 34 weit +gewehr | du r hebt
{wenn !bei.osten}@ meer | boot 50 78 s130 | schiff 76 50 s50 | du 46 50 weit sitzt | landser 56 50 weit sitzt
> [bei.osten ? Ein Rübenfeld, weit hinter der Front. Ihr lauft im Nebel nach Westen, zwei Tage lang. Am dritten Morgen gibt es keinen Nebel. | Wasser, Schlauchboot, dann ein Kutter mit einem Mann, der euch Tee gibt.]
{dann gefangen = 1}
-> ende
:gefallen
@ meer nacht | he111 56 44 s150 n-24 r20 brennt
{dann stirbt held Feindflug}
> Das Meer ist nachts schwarz. Man merkt den Unterschied erst beim Aufschlag.
` },
{ id: 'fz_transport2', zeit: '1939-09..1945-04', bei: 'transport2', oft: 4, held: 'alle', wenn: 'stn != kreta | datum >= 1941-05-23', t: `
@ flugplatz | ju52 58 64 s170 boden steht g-30 | landser l haelt | du r
> [war.fz_transport2 >= 4 ? Am Rand des Feldes stehen die Maschinen, aus denen man Teile holt. Es sind inzwischen mehr als die, in die man sie einbaut. | [war.fz_transport2 >= 3 ? Die Ladelisten schreibt jetzt ein anderer. Der alte steht seit gestern selbst auf einer. | [war.fz_transport2 >= 2 ? Zwanzigster Flug, oder dreißigster. Die Ju 52 klappert wie ein Küchenwagen. | Du fliegst Kisten hinein und Verwundete hinaus.]]] Es warten immer mehr, als hineinpassen.
?? Wie belädst du die Maschine?
? Mehr laden, als erlaubt ist. -> mehr
? Nach Vorschrift laden. -> recht
? Dazu einen mitnehmen, der nicht auf der Liste steht und nicht hier sein dürfte. -> einer
:mehr
@ kabine | kiste 30 92 s120 | kiste 70 94 s140 | landser m weit
{dann ruf_truppe +1, nerven +1}
% heil 78, gefallen 8, wund 8, gefangen 4 kann.gefangen
:recht
@ flugplatz | kiste 40 92 s80 | feldwebel l +buch | du r | ju52 70 60 s110 boden steht
% heil 91, gefallen 4, wund 4, gefangen 3 kann.gefangen
:einer
@ kabine | haeftling l mantel schieber angst | du r seite ernst
{dann ruf_grund +1, nerven +1}
% einerheil 76, gemeldet 14, gefallen 4, wund 4
:heil
@ kabine nacht | landser 26 82 halb liegt verband | landser m weit sitzt verband | schwester r nah
> [war.fz_transport2 >= 4 ? Einer fragt den ganzen Flug über, ob das da unten schon Deutschland ist. Beim fünften Mal sagst du ja. | [war.fz_transport2 >= 3 ? Hinten halten zwei einander fest, die sich nicht kennen. Beim Ausladen muss man ihnen die Hände auseinandernehmen. | [war.fz_transport2 >= 2 ? Auf dem Rückflug singt hinten jemand. Dann singt er nicht mehr, und niemand fragt. | Achtzehn Tragen, zwanzig Männer. Der Letzte hält deinen Ärmel, bis die Tür zu ist.]]]
-> ende
:einerheil
@ flugplatz abend | ju52 26 62 s120 boden steht | fremder 74 weit hinten geht tasche
{dann gerettet +1, hat_mitgenommen ~otto}
> [war.fz_transport2 >= 3 ? Beim Ausrollen springt jemand aus der Ladetür, noch bevor du stehst. In der Kabine liegt danach ein Handschuh, sauber zusammengelegt. | Er steigt ganz hinten aus, hebt eine Kiste an, als gehöre er dazu, und geht über das Feld davon.]
-> ende
:gemeldet
@ flugplatz | polizist l zeigt zorn helm | landser m weit | landser 60 weit | du r
{dann akte +2}
> Beim Ausladen steht ein Feldgendarm. Er zählt zweimal.
-> ende
:wund
@ schnee rauch | ju52 66 74 s150 steht kaputt boden n-10 brennt | du 24 weit kniet wunde | landser 38 weit liegt
{dann verwundet +1}
> Bruchlandung. Du ziehst drei heraus und dann niemanden mehr.
-> ende
:gefangen
{wenn bei.osten}@ schnee | ju52 70 64 s110 boden steht | rotarmist l nah zeigt | rotarmist ml | du mr hebt
{wenn !bei.osten}@ flugplatz | ju52 70 64 s110 boden steht | tommy l nah helm zeigt | tommy ml helm | du mr hebt
{dann gefangen = 1}
> Der Platz gehört seit heute früh den anderen.
-> ende
:gefallen
@ luft rauch | ju52 52 52 s180 n-26 r24 brennt
{dann stirbt held Transportflug}
> Langsam, schwer und allein am Himmel.
` },
{ id: 'fz_nacht2', zeit: '1940-07..1945-04', bei: 'nacht2', oft: 4, held: 'alle', t: `
@ luft nacht | he111 52 50 s150 g-20 | scheinwerfer 24 104
> [war.fz_nacht2 >= 4 ? Die Frauenstimme ist eine andere. Die alte sei ausgebombt, heißt es. Die Zahlen sind dieselben. | [war.fz_nacht2 >= 3 ? Sie sagt die Zahlen heute schneller. Hinter ihr in der Leitung reden drei andere, jeder mit einem eigenen Schwarm von Zahlen. | [war.fz_nacht2 >= 2 ? Dieselbe Frauenstimme, dieselben Zahlen. Du weißt inzwischen, wann sie Luft holt. | Eine Frauenstimme sagt dir Zahlen ins Ohr: Kurs, Höhe, Abstand.]]] Dann ist da ein Bomber, nur ein Schatten, dunkler als der Himmel.
?? Du hast ihn vor dir. Er hat dich nicht gesehen. Was tust du?
? Schießen. -> schuss
? Näher heran, bis man ihn erkennt. -> nah
? „Kontakt verloren“ melden. -> weg
:schuss
@ kabine nacht | du ml nah haube zorn steuer
{dann nerven +1}
% sieg 52, nichts 30, wund 8, gefallen 7
:nah
@ luft nacht | brite 56 44 s230 g-20 | du l nah haube leder
{dann nerven +2}
> [war.fz_nacht2 >= 3 ? So nah, dass du den Heckschützen siehst. Er isst etwas. | [war.fz_nacht2 >= 2 ? In der Kanzel brennt eine kleine Lampe über einer Karte. Eine Hand deckt sie ab. | Am Rumpf ist ein Name aufgemalt. Du kannst ihn lesen.]]
% sieg 46, nichts 28, wund 11, gefallen 10
:weg
@ luft nacht | me109 56 50 s150 g40 r20
{dann akte +1}
> Pause in der Leitung. „Verstanden“, sagt die Stimme. Sie klingt fast erleichtert.
-> ende
:sieg
@ land nacht | brite 62 40 s130 n-30 r30 brennt | fallschirm 28 50 s40 | fallschirm 40 66 s50
{dann siege +1, gemeldet +1}
> [war.fz_nacht2 >= 3 ? Er fällt lange. Als er aufschlägt, siehst du für einen Augenblick jeden Baum. | [war.fz_nacht2 >= 2 ? Er brennt und fliegt geradeaus weiter, damit die anderen springen können. Fünf Schirme. Dann keiner mehr. | Es wird hell, dann dunkler als zuvor. Du zählst die Fallschirme und kommst auf zwei von sieben.]]
-> ende
:nichts
@ strasse nacht | glut 40 60 | me109 62 20 s80
> [war.fz_nacht2 >= 2 ? Er kippt weg wie ein Kork und ist fort. Du suchst zwanzig Minuten, dann fliegst du dem Feuer nach, wie die anderen. | Er dreht weg und ist nicht mehr da. Unter euch brennt ein Stadtteil, den du kennst.]
-> ende
:wund
@ flugplatz nacht | me109 66 66 s120 boden steht kaputt | du l verband
{dann verwundet +1}
> Der Heckschütze war wach. Du landest blind auf einem Auge, für eine Woche.
-> ende
:gefallen
@ luft nacht | me109 52 52 s150 n-40 r40 brennt
{dann stirbt held Nachtjagd}
> Leuchtspur, sehr nah, sehr langsam.
` },
{ id: 'fz_erde2', zeit: '1941-06-22..1945-04', bei: 'erde2', oft: 3, held: 'alle', t: `
{wenn monat > 3 & monat < 11}@ land nacht | landser l nah muede | du r nah helm luftwaffe
{wenn !(monat > 3 & monat < 11)}@ schnee nacht | landser l nah muede | du r nah helm luftwaffe
> [war.fz_erde2 >= 3 ? Das Loch habt ihr von denen geerbt, die gestern darin saßen. Ein Löffel steckt noch in der Wand. | [war.fz_erde2 >= 2 ? [monat > 3 & monat < 11 ? Ein anderes Loch, dieselben Läuse. Es hat geregnet, und das Wasser steht euch bis an die Knöchel. | Ein anderes Loch, dieselbe Kälte. Zum Wärmen verbrennt ihr die Leitpfosten der Straße.] | [bei.straf ? Zwischen den Minen liegt ihr in Löchern, die ihr mit dem Kochgeschirr gegraben habt. [monat > 3 & monat < 11 ? Mücken, Läuse, Wasser aus dem Graben. | Kälte, Läuse, Brot mit Eis darin.] | [stn = kess ? Tagsüber weist du Flugzeuge ein, nachts fehlen Leute im Graben. Man hat dir ein Gewehr gegeben und ein Loch gezeigt. Kälte, Läuse, Brot mit Eis darin. | Sie haben dich zur Infanterie geschickt. [monat > 3 & monat < 11 ? Mücken, Läuse, Wasser aus dem Graben. | Kälte, Läuse, Brot mit Eis darin.] Was oben fliegt, geht dich nichts mehr an.]]]] Neben dir im Loch hockt ein Junge, der seit gestern nichts gegessen hat. Du hast noch einen Kanten Brot.
?? Was machst du mit dem Brot?
? Mit dem Jungen teilen. -> teilen
? Es behalten. Morgen gibt es vielleicht keines. -> behalten
:teilen
{dann ruf_truppe +1}
> Er isst es in kleinen Stücken und hält die Mütze darunter, damit nichts in den [monat > 3 & monat < 11 ? Dreck | Schnee] fällt.
% heil 86, wund 6, tot 8
:behalten
{dann nerven +1}
> Du isst es mit dem Rücken zu ihm. Er sieht nicht hin. Er sieht so genau nicht hin, dass du es merkst.
% heil 90, wund 5, tot 5
:heil
{wenn monat > 3 & monat < 11}@ land | landser ml weit sitzt | du 48 weit sitzt helm luftwaffe | kiste 74 88 s80
{wenn !(monat > 3 & monat < 11)}@ schnee abend | landser ml weit sitzt | du 48 weit sitzt helm luftwaffe | kiste 74 88 s80
> [war.fz_erde2 >= 3 ? Am Morgen sagt er dir seinen Vornamen. Das tut man hier sonst nicht. | [war.fz_erde2 >= 2 ? Gegen vier schläft er an deiner Schulter ein. Du bewegst dich nicht, bis es hell ist. | Am Morgen lebt ihr noch, alle beide.]]
-> ende
:wund
@ lazarett | du 50 80 halb liegt luftwaffe barhaupt | arzt l
{dann verwundet +1}
> [monat > 3 & monat < 11 ? Ein Splitter im Fuß. Es hätte das Bein sein können. | Zwei Zehen. Es hätte der Fuß sein können.]
-> ende
:tot
{wenn monat > 3 & monat < 11}@ land regen | landser 30 fern hinten geht | landser 42 fern hinten geht | landser 54 fern hinten geht | kreuz 82 86 s60
{wenn !(monat > 3 & monat < 11)}@ schnee schnee | landser 30 fern hinten geht | landser 42 fern hinten geht | landser 54 fern hinten geht | kreuz 82 86 s60
{dann stirbt held Osten}
> Es [monat > 3 & monat < 11 ? regnet | schneit] die ganze Nacht. Am Morgen geht der Zug weiter, und einer fehlt.
` },
/* Familie */
{ id: 'hochzeit_dora', ort: 'Berlin', zeit: '1920..1932-12', wenn: 'dora.da & dora.bez >= 3 & !ehe', gew: 2, t: `
@ stube | dora l nah huefte | du r
> Dora sagt, sie wolle dir eine Frage stellen, und du sollst nicht wie im Interview antworten.
dora: Heiraten wir, oder reden wir weiter davon, dass wir nicht heiraten?
? Wir heiraten. {ehe = dora, verheiratet ~lene+august, dora.bez +1} -> ja
? Wir reden weiter. {dora.bez -1} -> nein
:ja
@ amt +schreibtisch | beamter l +buch | dora m froh damenhut | du r froh barhaupt
> Standesamt, vier Gäste, Kartoffelsalat. Im Familienbuch steht hinter ihrem Namen „mosaisch“. Heute kümmert das niemanden.
-> ende
:nein
> Sie lacht und zündet sich eine Zigarette an. Sie fragt kein zweites Mal.
` },
{ id: 'hochzeit_elsbeth', ort: 'Gut Rathen', zeit: '1919-06..1932', wenn: 'elsbeth.da & elsbeth.bez >= 3 & !ehe', gew: 1, t: `
@ salon | herr l reicht barhaupt frack | du m | elsbeth r seite froh
> Der alte Rathen gibt dir die Hand, als prüfe er ein Pferd. Elsbeth sieht aus dem Fenster und lächelt nur dir zu.
?? Ihr kennt euch jetzt lange genug. Was sagst du dem alten Rathen?
? Du hältst um ihre Hand an. {ehe = elsbeth, verheiratet ~egon, geld +3, egon.bez +1} -> ja
? Nichts. Es bleibt bei Besuchen. {elsbeth.bez -2, egon.bez -1}
?> Der alte Rathen ist erleichtert und zeigt es. Elsbeth sieht weiter aus dem Fenster, aber sie lächelt nicht mehr.
-> ende
:ja
elsbeth (froh): Fragen Sie nicht ihn. Fragen Sie mich.
` },
{ id: 'hochzeit_martha', ort: 'Berlin', zeit: '1918-06..1932', wenn: 'martha.da & martha.bez >= 3 & !ehe', gew: 1, t: `
@ lazarett abend | martha l nah verschraenkt | du r barhaupt
martha: Ich habe dich gesehen, als du geschrien hast. Schlimmer wird es nicht. Also kannst du mich auch heiraten.
?? Was antwortest du Martha?
? „Ja.“ {ehe = martha, verheiratet ~lene+mathilde, nerven -2}
?> Auf dem Standesamt dauert es elf Minuten. Martha hat Nachtdienst und geht um acht zur Arbeit.
? „Noch nicht.“ {martha.bez -2}
?> Sie nickt und bindet sich die Schürze um. Sie fragt nicht, wie lange „noch“ ist.
` },
{ id: 'kind_eins', ort: 'Berlin', zeit: '1919-10..1934', wenn: 'ehe.lebt & !kind1.lebt', gew: 2, t: `
@ treppe nacht | schwester l haelt froh | du r barhaupt angst
> Es ist drei Uhr früh, und du stehst auf einem Flur. Auf dem Flugplatz hattest du nie solche Hände.
schwester (froh): Ein Junge.
> Er schreit wie ein Umlaufmotor, den jemand falsch gedrosselt hat.
?? Wie soll dein Sohn heißen?
? Karl. {kind m Karl, kind_da}
?> Karl also. Die Schwester schreibt es auf ein Pflaster und klebt es an das Bett.
? August, nach deinem Vater. {kind m August, kind_da, august.bez +1}
?> [august.lebt ? Dein Vater sagt, das wäre nicht nötig gewesen. Dann muss er dringend in die Werkstatt. | Dein Vater erfährt es nicht mehr. Du sagst es ihm trotzdem, am Sonntag, auf dem Friedhof.]
? [jonas.lebt ? Jonas, nach deinem Freund. | Jonas, nach deinem toten Freund.] {kind m Jonas, kind_da, jonas.bez +1}
?> [jonas.lebt ? Jonas schreibt, er hoffe für das Kind, dass es mit dem Namen weiter kommt als er. | Als du den Namen zum ersten Mal rufst, drehst du dich selbst um.]
` },
{ id: 'kind_zwei', ort: 'Berlin', zeit: '1921..1935', wenn: 'ehe.lebt & kind1.alter >= 2 & !kind2.lebt', gew: 1, t: `
@ lazarett nacht | bett 40 94 s120 | ehe 40 58 halb zu nachthemd barhaupt | schwester r haelt | du l barhaupt
> Diesmal ein Mädchen. $Ihm(ehe) stehen Schweißperlen auf der Stirn, und alle im Zimmer sind sehr leise, damit das Kind schläft.
?? Wie soll deine Tochter heißen?
? Anna. {kind w Anna}
?> Anna, das liest sich von vorn und von hinten gleich. So findet sie immer nach Hause, sagt $ehe.
? Mathilde, nach deiner Mutter. {kind w Mathilde, mathilde.bez +1}
?> [mathilde.lebt ? Deine Mutter sagt, so heiße heute niemand mehr. Dann strickt sie drei Nächte lang. | Deine Mutter hätte gesagt, so heiße heute niemand mehr, und drei Nächte lang gestrickt.]
? Ilse. {kind w Ilse}
?> Ilse verschläft die Taufe, den Fotografen und jedes Gewitter.
` },
{ id: 'kind_drei', ort: 'Berlin', zeit: '1924..1935', wenn: 'ehe.lebt & kind2.alter >= 2 & !kind3.lebt & geld >= 1', t: `
@ lazarett | ehe l haelt froh barhaupt | du mr froh barhaupt
> Das dritte Kind kommt acht Wochen zu früh und bleibt trotzdem am Leben.
?? Was ist es, und wie soll es heißen?
? Paul. Es ist ein Junge. {kind m Paul}
?> Sie legen ihn in eine Zigarrenkiste mit Watte und stellen sie neben den Ofen. Nach sechs Wochen passt er nicht mehr hinein.
? Grete. Es ist ein Mädchen. {kind w Grete}
?> Sie legen sie in eine Zigarrenkiste mit Watte und stellen sie neben den Ofen. Nach sechs Wochen passt sie nicht mehr hinein.
` },
{ id: 'viktor_brief', ort: 'Berlin', zeit: '1920..1934', wenn: 'viktor.da & viktor.bez >= 3 & !ehe', gew: 1, t: `
= brief
~ Komm am Samstag. Ich habe das Atelier geheizt. Bring nichts mit. Und sag niemandem, wohin du fährst, du kennst den Paragrafen.
~ V.
?? Er meint den Paragrafen 175. Wenn Männer einander lieben, steht darauf Gefängnis. Was machst du am Samstag?
? Hinfahren. -> hin
? Den Brief verbrennen und nicht fahren. {viktor.bez -2} -> nicht
:hin
{dann viktor.bez +1, liebe_viktor}
@ atelier abend | viktor l +pinsel hemd | du 78 weit hinten hemd barhaupt sitzt
> Er malt, während du schläfst. Am Morgen ist auf der Leinwand kein Gesicht, nur ein Rücken und Licht.
-> ende
:nicht
@ kueche nacht | du ml +brief traurig hemd barhaupt
> Papier brennt schnell. Der Geruch bleibt den ganzen Abend im Zimmer.
` },
{ id: 'dora_cafe', ort: 'Berlin', zeit: '1920..1931', wenn: 'dora.da & dora.bez >= 1 & !ehe', gew: 1, oft: 2, t: `
@ messe +glaeser | dora l nah kinn | du r | kellner mr weit
> Dora sitzt im Romanischen Café mit dem Rücken zur Wand und sieht dich zuerst.
dora: Setz dich. Du siehst aus wie jemand, der gleich wieder geht.
?? Wie lange bleibst du?
? Bis zum Schluss bleiben. {dora.bez +1}
?> Um halb eins stellen die Kellner die Stühle auf die Tische. Eure beiden lassen sie stehen.
? Nach einem Kaffee gehen, morgen ist Start. {}
?> Sie nickt, als hätte sie darauf gewettet. Als du dich an der Tür umdrehst, schreibt sie schon wieder.
` },
{ id: 'entzug', ort: 'Berlin', zeit: '1919-02..1932', wenn: 'morphium >= 2', gew: 1, oft: 2, t: `
@ amt nacht +tisch | arzt l reicht | du r traurig
> Seit dem Krieg brauchst du Morphium, um zu schlafen. Der Apotheker in der Kochstraße nimmt für das Morphium inzwischen den doppelten Preis und sieht dir dabei nicht mehr ins Gesicht.
?? Er schiebt dir die Ampulle hin und wartet. Was tust du?
? Sie liegen lassen und aufhören. Eine Woche in einem abgeschlossenen Zimmer. {morphium -2, nerven +1} -> auf
? Zahlen. {geld -1, morphium +1}
?> Er zählt zweimal nach. In dieser Nacht schläfst du. Nächste Woche stehst du wieder hier.
-> ende
:auf
@ stube nacht | bett 58 94 s130 | du 48 74 halb liegt angst hemd barhaupt
> Am fünften Tag hörst du einen Motor laufen, der nicht da ist. Am achten schläfst du.
` },
{ id: 'lene_arbeit', ort: 'Berlin', zeit: '1920..1932', wenn: 'lene.lebt & lene_liest', t: `
@ messe +glaeser | herr 14 weit | herr 26 weit | lene mr nah seite < | du r nah
> Lene ist $jahr nicht mehr das Kind am Fenster. Sie sitzt neben dir im Café, sieht zwei Herren am anderen Ende des Saals beim Reden zu und schreibt mit. Bis hierher dringt kein Wort. Sie braucht auch keines, sie liest ihnen von den Lippen. Dann schiebt sie dir den Zettel hin.
?? Was machst du mit dem Zettel?
? Lesen, was die Herren gesagt haben. {wissen +1, lene.bez +1, lene.hilft = 1}
?> Auf dem Zettel steht der Name eines Mannes, der am Montag entlassen wird und es noch nicht weiß. Lene zerreißt ihn in sehr kleine Stücke.
? Ihn zurückschieben. Man belauscht keine Fremden. {lene.bez -1}
?> Lene steckt ihn ein und zuckt die Schultern. Sie belauscht niemanden, soll das heißen. Sie sieht nur hin.
` },
{ id: 'harlow_karte', zeit: '1919-12..1932', wenn: 'harlow_verschont & harlow.lebt', t: `
= brief
{wenn monat >= 12}@ dorf schnee | harlow ml froh +propeller | hund 72 92 s120
{wenn monat < 12}@ dorf | harlow ml froh +propeller | hund 72 92 s120
~ [monat >= 12 ? Merry Christmas | Greetings] from Kent. I still have the propeller. The dog has eaten the rest. E. H.
> Eine [monat >= 12 ? Weihnachtskarte | Karte] aus England. [wahr.harlow = ja ? Unten steht, klein und auf Deutsch: „Die Hemmung war echt.“ | Er schreibt, als hättet ihr euch auf einer Reise kennengelernt.]
?? Harlow ist der Engländer, den du nicht abgeschossen hast. Schreibst du ihm zurück?
? Ja, noch heute Abend. {harlow.schuld +1, harlow.kennt = 1, harlow_post #briefe}
?> Du brauchst drei Anläufe und ein Wörterbuch. Am Ende sind es vier Sätze, und einer handelt vom Hund.
? Nein. Die Karte kommt in die Schublade. {brief_unbeantwortet}
?> Dort liegt sie obenauf. Jedes Mal, wenn du eine Schere suchst, liest du sie noch einmal.
` },
{ id: 'august_stirbt', art: 'still', zeit: '1924..1944', chance: .45, held: 'alle', wenn: 'august.lebt', dann: 'stirbt august Herzschlag, folge nachricht_eltern +30t' },
{ id: 'mathilde_stirbt', art: 'still', zeit: '1927..1945', chance: .5, held: 'alle', wenn: 'mathilde.lebt', dann: 'stirbt mathilde Krankheit, folge nachricht_eltern +30t' },
{ id: 'otto_stirbt', art: 'still', zeit: '1940..1950', chance: .5, held: 'alle', wenn: 'otto.lebt', dann: 'stirbt otto Alter' },
{ id: 'nachricht_eltern', art: 'folge', oft: 2, zeit: '1924-01..1946', held: 'alle', wenn: 'august.tot | mathilde.tot', t: `
{wenn bei.haft}@ lager | wache 20 weit | du 58 nah traurig +brief
{wenn !bei.haft & bei.fern}@ stube nacht | du ml nah traurig +brief
{wenn !bei.fern}@ friedhof regen | pfarrer l seite | lene ml traurig damenmantel damenhut | du mr traurig hinten
{wenn (held = hannes | held = lene) & august.tot & mathilde.tot}> Beide sind jetzt fort, der Vater und die Mutter.
{wenn (held = hannes | held = lene) & august.tot & !mathilde.tot}> Dein Vater ist tot. Er hat bis zuletzt gehört, ob ein Motor rund läuft.
{wenn held = hannes & motor_gehoert & august.tot & !mathilde.tot}> In der Werkstatt hat er jahrelang erzählt, dass du mit zwölf beim ersten Hinhören den richtigen Zylinder genannt hast. Dir hat er es nie gesagt.
{wenn !bei.fern & lene.lebt & held = hannes & orgel_gut & august.tot & !mathilde.tot}> In der Kirche spielt die Orgel, die ihr 1922 gestimmt habt. Lene legt die Hand an das Holz. Still, sagt sie mit den Fingern. Sie steht noch ganz still.
{wenn !bei.fern & lene.lebt & held = hannes & orgel_schief & august.tot & !mathilde.tot}> In der Kirche jault die Orgel, einmal in jeder Strophe, an derselben Stelle wie 1922. Lene sieht es an deinem Gesicht. Dann lacht ihr beide, in Schwarz, in der ersten Reihe, und könnt nicht aufhören.
{wenn (held = hannes | held = lene) & mathilde.tot & !august.tot}> Deine Mutter ist tot.
{wenn !(held = hannes | held = lene)}> [august.tot & mathilde.tot ? August und Mathilde Wieland liegen jetzt nebeneinander. | [august.tot ? August Wieland ist tot. Er hat bis zuletzt gehört, ob ein Motor rund läuft. | Mathilde Wieland ist tot. Den Nähkorb will niemand wegstellen.]]
{wenn held = hannes & mathilde.tot & !grossvater_brief & !grossvater_verbrannt}> [bei.fern ? Zur Beerdigung kommst du nicht. Auf Umwegen erreicht dich, was in ihrem Nähkorb lag: ein verschlossener Umschlag | In ihrem Nähkorb liegt ein verschlossener Umschlag], auf dem dein Name steht.
{wenn held = hannes & mathilde.tot & !grossvater_brief & !grossvater_verbrannt}?? Was machst du mit dem Umschlag?
{wenn !(held = hannes & mathilde.tot & !grossvater_brief & !grossvater_verbrannt)}?? Was bleibt noch zu tun?
{wenn mathilde.tot & held = hannes & !grossvater_brief & !grossvater_verbrannt}? Den Umschlag öffnen. {grossvater_brief #brief} -> auf
{wenn mathilde.tot & held = hannes & !grossvater_brief & !grossvater_verbrannt}? Den Umschlag ungelesen verbrennen. {grossvater_verbrannt} -> zu
{wenn held = hannes & mathilde.tot & !grossvater_brief & !grossvater_verbrannt}? Nichts. Heute nicht. -> ende
?> [bei.fern ? Du steckst ihn in die Jacke. Dort bleibt er. | Du legst ihn in den Korb zurück. Der Korb kommt auf den Schrank, wo du ihn jeden Tag siehst.]
{wenn !(held = hannes & mathilde.tot & !grossvater_brief & !grossvater_verbrannt)}? [bei.fern ? Eine Kerze suchen und sie anzünden. | Am Grab stehen und schweigen.] -> ende
?> [bei.fern ? Sie brennt eine halbe Stunde. So lange sagst du nichts. | Dann gehen alle nach Hause, und keiner geht voran.]
:auf
@ stube nacht | du ml nah +brief
> [wahr.grossvater = musiker ? „Dein Großvater spielte Geige und hieß Samuel. Sag es keinem.“ | [wahr.grossvater = unbekannt ? Ein leeres Blatt, viermal gefaltet. | [wahr.grossvater = straefling ? „Dein Großvater hat in Moabit gesessen und war ein guter Mensch. Man hätte es dir nur vorgehalten.“ | „Dein Großvater war der Gutsherr. Er hat nie nach uns gefragt.“]]]
{dann wissen +1}
-> ende
:zu
> Es brennt mit kleiner Flamme. Vielleicht war es nur ein Rezept.
` },
] });
})();

(() => {
'use strict';
/* Allgemein: Szenen, die über mehrere Akte hinweg vorkommen (Frontzeit, Familie, Briefe). Immer geladen.
   Frontzeit steht im Zeitraffer für die Missionen, die noch nicht gebaut sind: eine Haltung wählen, dann das Schicksal. */
K2.akt({ nr: 0, zeit: '1910..1955', fakten: {
  verheiratet: 'Du hast geheiratet.', kind_da: 'Du bist Vater geworden.', brief_unbeantwortet: 'Du hast einen Brief aus England nicht beantwortet.',
  meldung_ehrlich: 'Du hast in einer Meldung eine Lücke gelassen, wo du nichts gesehen hattest.', hat_mitgenommen: 'Du hast jemanden mitgenommen, der auf keiner Liste stand.',
  liebe_viktor: 'Du bist über Nacht bei Viktor geblieben.', harlow_post: 'Du schreibst dir mit Edward Harlow.', grossvater_brief: 'Du hast den Umschlag deiner Mutter geöffnet.', grossvater_verbrannt: 'Du hast den Umschlag deiner Mutter ungelesen verbrannt.',
}, stationen: { start: { n: 'Der leere Bogen', zeit: '1910-05', ort: 'Berlin', t: '> .', zuege: 0, weiter: 'werk platz schule' } },
szenen: [
{ id: 'fz_jagd1', zeit: '1915-08..1918-10', bei: 'jagd1', oft: 4, t: `
> [jahr = 1918 ? In der Messe hängen mehr Bilder als Mäntel. Der Tommy hat jetzt Schokolade im Notpaket, und ihr habt Rüben. | [war.fz_jagd1 >= 2 ? Wieder drei Wochen. Auf der Tafel stehen neue Namen, und du hast dir die alten kaum gemerkt. | Zwischen zwei Tagen, an die man sich erinnert, liegen zwanzig andere.]]
? Jagen, wo es geht. -> jagen
? Bei den Neuen bleiben. -> neue
? Fliegen, was befohlen ist, und schlafen. -> ruhe
:jagen
{dann nerven +2}
% zwei 14, sieg 34, nichts 30, wund 9, gefangen 5 kann.haft, gefallen 5
:neue
{dann nerven +1, ruf_truppe +1}
% sieg 14, neuer 60, verloren 14, wund 6, gefangen 3 kann.haft, gefallen 2
:ruhe
% nichts 86, sieg 6, wund 5, gefangen 2 kann.haft, gefallen 1
:zwei
{dann siege +2, gemeldet +2, ruf_presse +1}
> Zwei an einem Vormittag. Beim zweiten siehst du das Gesicht.
-> ende
:sieg
{dann siege +1, gemeldet +1}
> [siege >= 3 ? Er kippt weg wie jemand, der sich im Schlaf umdreht. Du wartest auf das Gefühl vom ersten Mal. | Einer fällt, und die Infanterie bestätigt ihn. Du schreibst Ort und Uhrzeit auf. Der Name steht nicht im Formular.]
-> ende
:nichts
{dann gemeldet +1}
> [war.fz_jagd1 >= 2 ? Regen, dann Nebel, dann ein Alarm, der keiner war. Jemand gewinnt beim Skat drei Monatssolde und verliert sie bis zum Abend. | Du schießt auf einen, der im Dunst verschwindet. Gemeldet, nicht anerkannt.]
-> ende
:neuer
> Der Neue neben dir kommt jedes Mal zurück. Er weiß nicht, warum, und du sagst es ihm nicht.
-> ende
:verloren
{dann nerven +1}
> [war.fz_jagd1 >= 2 ? Er hatte sich gerade angewöhnt, dich zu duzen. | Du hast nach links gesehen. Rechts war der Neue, und dann war rechts niemand.]
-> ende
:wund
{dann verwundet +1, nerven +1}
> Ein Schlag ins Bein, warm bis in den Stiefel. Du landest auf einem Rübenacker und wartest vier Stunden auf den Wagen.
-> ende
:gefangen
{dann gefangen = 1}
> Der Motor steht. Unter dir laufen Männer in der falschen Farbe aus einem Graben und winken dich herunter.
-> ende
:gefallen
{dann stirbt held Luftkampf}
> Du hast ihn nicht gesehen. Die meisten sehen ihn nicht.
` },
{ id: 'fz_aufkl1', zeit: '1914-10..1918-10', bei: 'aufkl1', oft: 4, t: `
> [war.fz_aufkl1 >= 2 ? Du kennst jeden Schornstein zwischen hier und dort, und bei jedem Flug fehlt einer. | Zählen, zeichnen, melden. Gräben sehen von oben aus wie Risse in einem Teller.]
? Tiefer gehen, um sicher zu sein. -> tief
? Oben bleiben und schreiben, was man sieht. -> hoch
? Eine Lücke lassen, wo man nichts sehen konnte. -> luecke
:tief
{dann nerven +1, ruf_truppe +1}
% heil 74, wund 12, gefangen 9 kann.haft, gefallen 5
:hoch
% heil 92, gefangen 5 kann.haft, wund 2, gefallen 1
:luecke
{dann meldung_ehrlich #meldung}
> Am Abend schickt der Stab die Karte zurück. Auf der Lücke steht ein Fragezeichen in roter Tinte.
-> ende
:heil
> [war.fz_aufkl1 >= 2 ? Alles steht noch dort, wo es gestern stand, nur die Bäume nicht. | Die Meldung stimmt. Drei Stunden später schießt die eigene Artillerie dorthin, wo du das Kreuz gemacht hast.]
-> ende
:wund
{dann verwundet +1}
> Splitter von unten durch den Sitz. Der Beobachter bindet dir im Flug das Bein ab.
-> ende
:gefangen
{dann gefangen = 1}
> Ein Loch im Tank, und der Wind steht falsch. Ihr verbrennt die Maschine, bevor sie bei euch sind.
-> ende
:gefallen
{dann stirbt held Flakfeuer}
> Eine einzelne Granate, für niemanden bestimmt.
` },
{ id: 'fz_bomben1', zeit: '1915-08..1918-10', bei: 'bomben1', oft: 4, t: `
> [war.fz_bomben1 >= 2 ? Noch ein Bahnhof, noch eine Nacht. Der Ort hat einen Namen, aber auf der Karte steht nur eine Nummer. | Am Anfang wirft man sie mit der Hand. Dann kommen Schienen, dann Listen.]
? Tief anfliegen, damit es den Bahnhof trifft. -> tief
? Aus der Höhe werfen wie die anderen. -> hoch
? Auf das Feld werfen und umkehren. -> feld
:tief
{dann nerven +2}
% heil 72, wund 12, gefangen 8 kann.haft, gefallen 8
:hoch
{dann nerven +1, schuld +1}
> Neben den Gleisen geht eine Häuserzeile an. Keiner sagt etwas.
% heil 88, gefangen 6 kann.haft, wund 3, gefallen 3
:feld
{dann nerven +1}
> Der Bordschütze sieht dich an und schreibt „Ziel getroffen“. Er hat drei Kinder.
-> ende
:heil
> Ihr landet im ersten Licht. Von sechs Maschinen stehen vier auf dem Platz, eine kommt noch.
-> ende
:wund
{dann verwundet +1}
> Die Landelampe brennt nicht. Du triffst den Platz, aber auch die Pappeln davor.
-> ende
:gefangen
{dann gefangen = 1}
> Ein Motor weniger, und der Gegenwind frisst den Rest. Ihr geht auf einem Strand nieder, der nicht euer Strand ist.
-> ende
:gefallen
{dann stirbt held Absturz bei Nacht}
> Im Nebel über dem eigenen Platz, dreihundert Meter vor dem Licht.
` },
{ id: 'fz_jagd2', zeit: '1936-11..1945-04', bei: 'jagd2', oft: 5, held: 'alle', t: `
> [alter >= 43 ? Du bist $alter. Die Jungen nennen dich hinter deinem Rücken Großvater, und in der Kurve wird dir vor ihnen schwarz vor Augen. | [held = hannes ? Du bist $alter und fliegst mit Leuten, die bei deinem ersten Start noch nicht geboren waren. | Du bist $alter und trägst einen Namen, den hier jeder kennt.]]
? Vorn fliegen. -> jagen
? Den Schwarm so führen, dass alle heimkommen. -> neue
? Am Boden bleiben, sooft der Arzt es erlaubt. -> ruhe
:jagen
{dann nerven +2}
% sieg 40, nichts 32, wund 11, gefangen 6 kann.haft, gefallen 9
:neue
{dann nerven +1, ruf_truppe +1}
% neuer 60, sieg 12, verloren 16, wund 6, gefangen 4 kann.haft, gefallen 4
:ruhe
% nichts 92, wund 4, gefallen 1
:sieg
{dann siege +1, gemeldet +1, ruf_presse +1}
> [war.fz_jagd2 >= 2 ? Kein Fallschirm. Du fliegst trotzdem einen Kreis. | Ein Fallschirm geht auf. Du fliegst einen Kreis um ihn, und er hebt die Hand, oder er hält sich nur fest.]
-> ende
:nichts
> [war.fz_jagd2 >= 2 ? Kein Gegner, kein Sprit, kein Kaffee. Ihr sitzt in Liegestühlen und seht Wolken an. | Kondensstreifen, die sich kreuzen und wieder auflösen. Am Ende zählt jeder die Maschinen auf dem Platz.]
-> ende
:neuer
> Alle vier zurück. Einer von ihnen ist neunzehn und fragt, wie man das macht. Du zeigst es ihm mit den Händen.
-> ende
:verloren
{dann nerven +2}
> Sein Koffer war noch nicht ausgepackt. Du schreibst der Mutter und lässt das weg.
-> ende
:wund
{dann verwundet +1}
> Glassplitter im Gesicht. Der Arzt sagt, das Auge bleibt.
-> ende
:gefangen
{dann gefangen = 1}
> Du steigst aus und hängst zehn Minuten in der Stille. Unten warten sie schon.
-> ende
:gefallen
{dann stirbt held Luftkampf}
> Zu langsam. Früher wärst du schneller gewesen.
` },
{ id: 'fz_bomben2', zeit: '1939-09..1943-06', bei: 'bomben2', oft: 4, held: 'alle', t: `
> Vier Mann in einer Kanzel. Jeder kennt den Atem der anderen über die Bordsprechanlage.
? Über dem befohlenen Ziel auslösen. -> ziel
? Zu früh auslösen. -> frueh
? Den Motor krank melden und umkehren. -> um
:ziel
{dann schuld +2, nerven +1}
> Unter dir geht eine Stadt an. Von oben hat Feuer keine Geräusche.
{wenn poplar_weiss}> Du weißt, wie es unten aussieht. Du hast es gelesen, vor langer Zeit, in einer englischen Zeitung.
% heil 80, wund 6, gefangen 8 kann.haft, gefallen 7
:frueh
{dann nerven +2}
> Zehn Sekunden zu früh, dunkles Land. Der Beobachter schaltet die Lampe aus und sagt nichts.
% heil 84, gemeldet 8, gefangen 5 kann.haft, gefallen 4
:um
{dann nerven +1}
% heil 74, gemeldet 26
:heil
> Ihr landet. Der Wart zählt Löcher und malt Kreidekreise darum.
-> ende
:gemeldet
{dann akte +1}
> Jemand hat es gemeldet. Der Kommandeur fragt nur einmal, und er fragt freundlich.
-> ende
:wund
{dann verwundet +1}
> Der Funker ist tot, und du fliegst mit einer Hand.
-> ende
:gefangen
{dann gefangen = 1}
> Wasser, Schlauchboot, dann ein Kutter mit einem Mann, der euch Tee gibt.
-> ende
:gefallen
{dann stirbt held Feindflug}
> Das Meer ist nachts schwarz. Man merkt den Unterschied erst beim Aufschlag.
` },
{ id: 'fz_transport2', zeit: '1939-09..1945-04', bei: 'transport2', oft: 4, held: 'alle', t: `
> [war.fz_transport2 >= 2 ? Zwanzigster Flug, oder dreißigster. Die Ju klappert wie ein Küchenwagen. | Hinein mit Kisten, hinaus mit Menschen.]
? Mehr laden, als erlaubt ist. -> mehr
? Nach Vorschrift laden. -> recht
? Einen mitnehmen, der nicht auf der Liste steht. -> einer
:mehr
{dann ruf_truppe +1, nerven +1}
% heil 78, gefallen 8, wund 8, gefangen 4 kann.haft
:recht
% heil 91, gefallen 4, wund 4, gefangen 3 kann.haft
:einer
{dann ruf_grund +1, nerven +1}
% einerheil 76, gemeldet 14, gefallen 4, wund 4
:heil
> [war.fz_transport2 >= 2 ? Auf dem Rückflug singt hinten jemand. Dann singt er nicht mehr, und niemand fragt. | Achtzehn Tragen, zwanzig Männer. Der Letzte hält deinen Ärmel, bis die Tür zu ist.]
-> ende
:einerheil
{dann gerettet +1, hat_mitgenommen ~otto}
> Er steigt ganz hinten aus, hebt eine Kiste an, als gehöre er dazu, und geht über das Feld davon.
-> ende
:gemeldet
{dann akte +2}
> Beim Ausladen steht ein Feldgendarm. Er zählt zweimal.
-> ende
:wund
{dann verwundet +1}
> Bruchlandung. Du ziehst drei heraus und dann niemanden mehr.
-> ende
:gefangen
{dann gefangen = 1}
> Der Platz gehört seit heute früh den anderen.
-> ende
:gefallen
{dann stirbt held Transportflug}
> Langsam, schwer und allein am Himmel.
` },
{ id: 'fz_nacht2', zeit: '1940-07..1945-04', bei: 'nacht2', oft: 4, held: 'alle', t: `
> Eine Frauenstimme sagt dir Zahlen ins Ohr: Kurs, Höhe, Abstand. Dann ist da ein Schatten, dunkler als der Himmel.
? Schießen. -> schuss
? Näher heran, bis man ihn erkennt. -> nah
? „Kontakt verloren“ melden. -> weg
:schuss
{dann nerven +1}
% sieg 52, nichts 30, wund 8, gefallen 7
:nah
{dann nerven +2}
> Am Rumpf ist ein Name aufgemalt. Du kannst ihn lesen.
% sieg 46, nichts 28, wund 11, gefallen 10
:weg
{dann akte +1}
> Pause in der Leitung. „Verstanden“, sagt die Stimme. Sie klingt fast erleichtert.
-> ende
:sieg
{dann siege +1, gemeldet +1}
> Es wird hell, dann dunkler als zuvor. Du zählst die Fallschirme und kommst auf zwei von sieben.
-> ende
:nichts
> Er dreht weg und ist nicht mehr da. Unter euch brennt ein Stadtteil, den du kennst.
-> ende
:wund
{dann verwundet +1}
> Der Heckschütze war wach. Du landest blind auf einem Auge, für eine Woche.
-> ende
:gefallen
{dann stirbt held Nachtjagd}
> Leuchtspur, sehr nah, sehr langsam.
` },
{ id: 'fz_erde2', zeit: '1941-06-22..1945-04', bei: 'erde2', oft: 3, held: 'alle', t: `
> Kälte, Läuse, Brot mit Eis darin. Was oben fliegt, geht dich nichts mehr an.
? Mit dem Jungen neben dir teilen. -> teilen
? Alles behalten. -> behalten
:teilen
{dann ruf_truppe +1}
% heil 86, wund 6, tot 8
:behalten
{dann nerven +1}
% heil 90, wund 5, tot 5
:heil
> Am Morgen lebt ihr noch, alle beide.
-> ende
:wund
{dann verwundet +1}
> Zwei Zehen. Es hätte der Fuß sein können.
-> ende
:tot
{dann stirbt held Osten}
> Es schneit die ganze Nacht. Am Morgen geht der Zug weiter, und einer fehlt.
` },
/* Familie */
{ id: 'hochzeit_dora', ort: 'Berlin', zeit: '1920..1932-12', wenn: 'dora.da & dora.bez >= 3 & !ehe', gew: 2, t: `
> Dora sagt, sie wolle dir eine Frage stellen, und du sollst nicht wie im Interview antworten.
dora: Heiraten wir, oder reden wir weiter davon, dass wir nicht heiraten?
? Wir heiraten. {ehe = dora, verheiratet ~lene+august, dora.bez +1} -> ja
? Wir reden weiter. {dora.bez -1} -> nein
:ja
> Standesamt, vier Gäste, Kartoffelsalat. Im Familienbuch steht hinter ihrem Namen ein Wort, das 1920 noch niemanden kümmert.
-> ende
:nein
> Sie lacht und zündet sich eine Zigarette an. Sie fragt kein zweites Mal.
` },
{ id: 'hochzeit_elsbeth', ort: 'Gut Rathen', zeit: '1919-06..1932', wenn: 'elsbeth.da & elsbeth.bez >= 3 & !ehe', gew: 1, t: `
> Der alte Rathen gibt dir die Hand, als prüfe er ein Pferd. Elsbeth sieht aus dem Fenster und lächelt nur dir zu.
? Um ihre Hand anhalten. {ehe = elsbeth, verheiratet ~egon, geld +3, egon.bez +1}
? Es bei Besuchen lassen. {elsbeth.bez -2, egon.bez -1}
` },
{ id: 'hochzeit_martha', ort: 'Berlin', zeit: '1918-06..1932', wenn: 'martha.da & martha.bez >= 3 & !ehe', gew: 1, t: `
martha: Ich habe dich gesehen, als du geschrien hast. Schlimmer wird es nicht. Also kannst du mich auch heiraten.
? Ja. {ehe = martha, verheiratet ~lene+mathilde, nerven -2}
? Noch nicht. {martha.bez -2}
` },
{ id: 'kind_eins', ort: 'Berlin', zeit: '1919-10..1934', wenn: 'ehe.lebt & !kind1.lebt', gew: 2, t: `
> Es ist drei Uhr früh, und du stehst auf einem Flur. Auf dem Flugplatz hattest du nie solche Hände.
> Ein Junge. Er schreit wie ein Umlaufmotor, den jemand falsch gedrosselt hat.
? Er soll Karl heißen. {kind m Karl, kind_da}
? Er soll August heißen, nach deinem Vater. {kind m August, kind_da, august.bez +1}
? [jonas.lebt ? Er soll Jonas heißen. | Er soll Jonas heißen, nach dem Toten.] {kind m Jonas, kind_da, jonas.bez +1}
` },
{ id: 'kind_zwei', ort: 'Berlin', zeit: '1921..1935', wenn: 'ehe.lebt & kind1.alter >= 2 & !kind2.lebt', gew: 1, t: `
> Diesmal ein Mädchen. $Ihm(ehe) stehen Schweißperlen auf der Stirn, und alle im Zimmer sind leise.
? Sie soll Anna heißen. {kind w Anna}
? Sie soll Mathilde heißen. {kind w Mathilde, mathilde.bez +1}
? Sie soll Ilse heißen. {kind w Ilse}
` },
{ id: 'kind_drei', ort: 'Berlin', zeit: '1924..1935', wenn: 'ehe.lebt & kind2.alter >= 2 & !kind3.lebt & geld >= 1', t: `
> Das dritte Kind kommt zu früh und bleibt trotzdem.
? Er soll Paul heißen. {kind m Paul}
? Sie soll Grete heißen. {kind w Grete}
` },
{ id: 'viktor_brief', ort: 'Berlin', zeit: '1920..1934', wenn: 'viktor.da & viktor.bez >= 3 & !ehe', gew: 1, t: `
= brief
~ Komm am Samstag. Ich habe das Atelier geheizt. Bring nichts mit und sag niemandem etwas, das ist inzwischen eine Gewohnheit.
~ V.
? Hinfahren. -> hin
? Den Brief verbrennen und nicht fahren. {viktor.bez -2} -> nicht
:hin
{dann viktor.bez +1, liebe_viktor}
> Er malt, während du schläfst. Am Morgen ist auf der Leinwand kein Gesicht, nur ein Rücken und Licht.
-> ende
:nicht
> Papier brennt schnell. Der Geruch bleibt den ganzen Abend im Zimmer.
` },
{ id: 'dora_cafe', ort: 'Berlin', zeit: '1920..1931', wenn: 'dora.da & dora.bez >= 1 & !ehe', gew: 1, oft: 2, t: `
> Dora sitzt im Romanischen Café mit dem Rücken zur Wand und sieht dich zuerst.
? Bis zum Schluss bleiben. {dora.bez +1}
? Nach einem Kaffee gehen, morgen ist Start. {}
` },
{ id: 'entzug', ort: 'Berlin', zeit: '1919-02..1932', wenn: 'morphium >= 2', gew: 1, oft: 2, t: `
> Der Apotheker in der Kochstraße nimmt inzwischen den doppelten Preis und sieht dir dabei nicht mehr ins Gesicht.
? Aufhören. Eine Woche in einem abgeschlossenen Zimmer. {morphium -2, nerven +1} -> auf
? Zahlen. {geld -1, morphium +1}
-> ende
:auf
> Am fünften Tag hörst du einen Motor laufen, der nicht da ist. Am achten schläfst du.
` },
{ id: 'lene_arbeit', ort: 'Berlin', zeit: '1920..1932', wenn: 'lene.lebt & lene_liest', t: `
> Lene ist $jahr nicht mehr das Kind am Fenster. Sie sitzt neben dir im Café, sieht zwei Herren am anderen Ende des Saals beim Reden zu und schreibt mit.
? Lesen, was sie geschrieben hat. {wissen +1, lene.bez +1, lene.hilft = 1}
? Ihr sagen, dass man das nicht tut. {lene.bez -1}
` },
{ id: 'harlow_karte', zeit: '1919-12..1932', wenn: 'harlow_verschont & harlow.lebt', t: `
= brief
~ Merry Christmas from Kent. I still have the propeller. The dog has eaten the rest. E. H.
> Eine Weihnachtskarte aus England. [wahr.harlow = ja ? Unten steht, klein und auf Deutsch: „Die Hemmung war echt.“ | Er schreibt, als hättet ihr euch auf einer Reise kennengelernt.]
? Antworten. {harlow.schuld +1, harlow.kennt = 1, harlow_post #briefe}
? Die Karte in die Schublade legen. {brief_unbeantwortet}
` },
{ id: 'august_stirbt', art: 'still', zeit: '1924..1944', chance: .45, held: 'alle', wenn: 'august.lebt', dann: 'stirbt august Herzschlag, folge nachricht_eltern +30t' },
{ id: 'mathilde_stirbt', art: 'still', zeit: '1927..1945', chance: .5, held: 'alle', wenn: 'mathilde.lebt', dann: 'stirbt mathilde Krankheit, folge nachricht_eltern +30t' },
{ id: 'otto_stirbt', art: 'still', zeit: '1940..1950', chance: .5, held: 'alle', wenn: 'otto.lebt', dann: 'stirbt otto Alter' },
{ id: 'nachricht_eltern', art: 'folge', oft: 2, zeit: '1924-01..1946', held: 'alle', wenn: 'august.tot | mathilde.tot', t: `
> [august.tot & mathilde.tot ? Beide sind jetzt fort, der Vater und die Mutter. | [august.tot ? Dein Vater ist tot. Er hat bis zuletzt gehört, ob ein Motor rund läuft. | Deine Mutter ist tot. In ihrem Nähkorb liegt ein Umschlag, auf dem dein Name steht.]]
{wenn mathilde.tot & held = hannes & !grossvater_brief}? Den Umschlag öffnen. {grossvater_brief #brief} -> auf
{wenn mathilde.tot & held = hannes & !grossvater_brief}? Den Umschlag ungelesen verbrennen. {grossvater_verbrannt} -> zu
? [bei.haft | bei.ausland | bei.england | bei.frankreich ? Eine Kerze suchen. | Hinfahren und schweigen.] -> ende
:auf
> [wahr.grossvater = musiker ? „Er spielte Geige und hieß Samuel. Sag es keinem.“ | [wahr.grossvater = unbekannt ? Ein leeres Blatt, viermal gefaltet. | [wahr.grossvater = straefling ? „Er kam aus Moabit und war ein guter Mensch. Man hätte es dir nur vorgehalten.“ | „Er wohnte im großen Haus. Er hat nie gefragt.“]]]
{dann wissen +1}
-> ende
:zu
> Es brennt mit kleiner Flamme. Vielleicht war es nur ein Rezept.
` },
] });
})();

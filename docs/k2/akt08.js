(() => {
'use strict';
/* Akt VIII: Generalprobe, 1936–1939. Zeitraffer-Fassung. */
K2.akt({ nr: 8, titel: 'Generalprobe', zeit: '1936-08..1939-08', frage: 'Auslandsaufenthalte',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1938-11-09': ['In Paris hat ein jüdischer Junge auf einen deutschen Diplomaten geschossen. Am Abend ist der Diplomat tot. Nach Mitternacht fahren in Berlin Männer mit Äxten und Benzinkanistern los, zu den Synagogen, den Geschäften und den Wohnungen der Juden.', 'Was tust du in dieser Nacht?'],
},
fakten: {
  leihschein_echt: 'Du hast 1936 in Madrid Bücher auf deinen eigenen Namen ausgeliehen, um sie in ein Fenster zu stapeln.', leihschein_kant: 'Du hast 1936 in Madrid einen Leihschein mit Immanuel Kant unterschrieben.', leihschein_leer: 'Du hast 1936 in Madrid Bücher ausgeliehen, ohne zu unterschreiben.', madrid_wasser: 'Du hast 1936 in Madrid einem verwundeten Marokkaner deine Feldflasche gegeben.', madrid_getragen: 'Du hast 1936 in Madrid einen verwundeten Gegner zum Verbandplatz getragen.', madrid_vorbei: 'Du bist 1936 in Madrid an einem Verwundeten vorbeigegangen, der um Wasser bat.', madrid_dach: 'Du hast 1936 mit drei Bettlaken einen Pfeil auf ein Dach in Madrid gelegt.', madrid_lehrer: 'Du wolltest 1936 nicht zu Fuß auf das Dach in Madrid. Ein Zeichenlehrer ist gegangen.', zugluft: 'Du hast der Gestapo erklärt, dass Kant gegen Zugluft hilft.',
  tetuan_hoch: 'Du bist mit vierzig Mann in großer Höhe über die Meerenge geflogen, wo die Schiffsgeschütze nicht hinkamen.', tetuan_tief: 'Du bist mit vierzig Mann so tief über die Meerenge geflogen, dass Salz an der Scheibe klebte.', tetuan_zurueck: 'Du bist mit vierzig Mann nach Tetuan umgekehrt.', hamido_zurueck: 'Du hast 1936 den Soldaten Hamido wieder nach Marokko mitgenommen und gesagt, die Maschine sei leer.', hamido_raus: 'Du hast 1936 den Jungen Hamido aus deinem Flugzeug gerufen. Er musste in den Krieg.',
  zivil_treffer: 'Du hast im Januar 1937 über Spanien einen Polikarpow-Jäger angeschossen.', zivil_kamerad: 'Du bist im Januar 1937 hinter Leutnant Brandt geblieben, bis die anderen abdrehten.', zivil_allein: 'Leutnant Brandt ist im Januar 1937 gefallen, während du einem anderen nachflogst.', brandt_luege: 'Du hast Brandts Mutter geschrieben, er sei an der Ostsee verunglückt.', brandt_muenze: 'Du hast Brandts Mutter eine spanische Münze in den Brief gelegt.', brandt_versprochen: 'Du hast Brandt versprochen, seiner Mutter die Wahrheit zu sagen.', brandt_abgelehnt: 'Brandt hat dich um etwas gebeten, und du hast nicht zugehört.', brandt_gesagt: 'Du hast Brandts Mutter 1939 erzählt, wie ihr Sohn wirklich gestorben ist.',
  manz_fall: 'Du hast im November 1936 über Madrid eine Ju 52 abgeschossen.', manz_lueders: 'Du hast über Madrid in einer Ju 52 deinen alten Kollegen Lüders erkannt.', manz_weg: 'Die Bomber haben an diesem Novembermorgen Madrid nicht erreicht.', lueders_genannt: 'Du hast 1936 den Namen von Günther Lüders verraten. Er lag in Genf auf dem Tisch.', lueders_verschwiegen: 'Du hast 1936 gesagt, du kennst keinen der Flieger auf dem Bild.',
  schwarm_gemeldet: 'Du hast 1937 im Schwarm die Gegner zuerst gesehen und gemeldet.', schwarm_verlust: 'Du hast 1937 im Schwarm einen Gegner zu spät gemeldet. Voigt musste abspringen.', schwarm_allein: 'Du hast 1937 den Schwarm verlassen, um einem allein nachzufliegen.', kellner_still: 'Du hast gewusst, dass der Kellner die Flugzeuge zählt, und nichts gesagt.', kellner_gemeldet: 'Du hast einen Kellner gemeldet, der die Flugzeuge zählte. Am nächsten Morgen kam ein anderer.',
  guernica_stadt: 'Du hast deinen Beobachter über den Häusern von Guernica auslösen lassen.', guernica_bruecke: 'Du hast in Guernica auf die Brücke gezielt. Sie wurde nicht getroffen.', guernica_umkehr: 'Du bist am 26. April 1937 vor Guernica umgekehrt.',
  pyr_durch: 'Du hast 1937 Flüchtlinge aus Bilbao nach Frankreich geflogen.', pyr_beschossen: 'Deutsche Jäger haben 1937 auf dein Flugzeug voller Flüchtlinge geschossen.', pyr_strand: 'Du bist 1937 mit Flüchtlingen am Strand notgelandet.', pyr_zurueck: 'Du bist 1937 mit Flüchtlingen nach Bilbao umgekehrt und am nächsten Tag noch einmal geflogen.', calder_name: 'Eine englische Zeitung hat 1937 gedruckt, dass der Flieger Wieland deutsche Bomben aus Guernica erkannt hat.', calder_ohne: 'Du wolltest 1937 nicht, dass dein Name in der Zeitung steht.',
  schild_ruhig: 'Du hast 1937 eine Riesenschildkröte so ruhig nach Berlin geflogen, dass sie beim Landen gekaut hat.', schild_sitz: 'Die Riesenschildkröte Sultanine hat sich im Flug auf ihren Wärter gesetzt.', luedecke_gedeckt: 'Du hast den Wärter Lüdecke wegen eines Witzes nicht verraten.', luedecke_offen: 'Du hast gesagt, du hättest Lüdeckes Witz nicht gehört. Er kam für vier Monate ins Gefängnis.', luedecke_gesagt: 'Du hast den Wärter Lüdecke wegen eines Witzes ans Messer geliefert.',
  sturz_schwarz: 'Dir ist 1937 in der Ju 87 beim Hochziehen schwarz vor Augen geworden.', sturz_treffer: 'Du hast 1937 im Sturzflug die Mitte des Zielkreises getroffen.', sturz_automat: 'Der Abfangautomat hat 1937 die Maschine ohne dich hochgezogen.', sturz_hand: 'Du hast 1937 beim Abfangen selbst in den Knüppel gegriffen.', sturz_ehrlich: 'Du hast im Formular angegeben, wie lange du im Sturz bewusstlos warst.', sturz_strich: 'Du hast im Formular verschwiegen, dass man im Sturz bewusstlos wird.',
  aspern_gesperrt: 'Du hast dich am 12. März 1938 in Aspern vor das letzte Flugzeug nach Prag gestellt.', aspern_luecke: 'Du hast am 12. März 1938 in Aspern das letzte Flugzeug nach Prag entkommen lassen.', aspern_verbrannt: 'Du hast in Wien eine Liste mit dreiundzwanzig Namen verbrannt.', aspern_liste: 'In Wien ist eine Liste mit dreiundzwanzig Namen bei der Gestapo gelandet. Du hättest sie verbrennen können.',
  stempel_berlin: 'Du hast Emils Stempel in der Nacht nach Berlin geflogen, vier Minuten vor der Abfahrt.', stempel_stendal: 'Du hast den Zug mit Ruth und Emil in Stendal eingeholt.', stempel_spaet: 'Du bist mit Emils Stempel zu spät gekommen.',
  prag_durch: 'Du hast am 15. März 1939 ein Flugzeug voller Leute über das Erzgebirge gebracht.', prag_eis: 'Über dem Erzgebirge ist dir 1939 der Flügel zugefroren.', prag_zurueck: 'Du bist am 15. März 1939 nach Prag umgekehrt, wo schon die Wehrmacht stand.', prag_junge: 'Du hast den letzten Platz aus Prag einem Jungen gegeben, der Tomáš hieß.', prag_geld: 'Du hast den letzten Platz aus Prag dem Mann mit dem Geld gegeben.', prag_leer: 'Du hast in Prag einen Sitz leer gelassen, weil keiner auf der Liste stand.',
  vorf_schoen: 'Du hast 1939 vor der Führung so geflogen, dass niemand den Fehler sah.', vorf_wahr: 'Du bist 1939 vor der ganzen Führung mit einer qualmenden Rakete stehen geblieben.',
  goole_spaet: 'Du hast dem Luftschiffer Tiedens erst nach über zwanzig Jahren gesagt, dass seine Bomben Goole getroffen haben. Er plante da schon den nächsten Krieg.', goole_prost: 'Du hast vor dem Krieg mit Tiedens auf Hull angestoßen, obwohl du wusstest, dass es Goole war.',
  glas_heim: 'Am 10. November 1938, nach drei Uhr früh, hast du die Familie Liebrecht und ihren Untermieter durch Berlin bis zum Wannsee gefahren.', glas_gestellt: 'In der Nacht zum 10. November 1938 haben sie deinen Wagen angehalten und den Mann im Schlafanzug herausgeholt.', glas_zufuss: 'In der Nacht zum 10. November 1938 sind dir im Glas zwei Reifen geplatzt. Den Rest seid ihr zu Fuß gegangen.', glas_gast: 'Auf dem Vordersitz saß ein betrunkener SA-Mann, während hinten fünf unter der Decke lagen.', glas_loeffel: 'Du hast als Fahrgeld einen silbernen Löffel genommen, der einer Familie Wolff gehörte.', glas_sechs: 'Du hast in dieser Nacht noch einen sechsten mitgenommen, den Uhrmacher Perl.', glas_vorbei: 'In einer Haustür stand einer mit Hut und Koffer. Der Wagen war voll, du bist vorbeigefahren.', glas_zweite: 'Im Grunewald ist dir ein zweiter Wagen begegnet, mit einer Frau am Steuer und vier Leuten unter Mänteln.',
  montag_markt: 'Itziar hat dir erzählt, wie sie am 26. April 1937 zwei ihrer Kinder noch vom Markt geholt hat.', montag_ohne: 'Itziar ist am 26. April 1937 in den Unterstand gegangen, ohne dass alle ihre Kinder da waren.', montag_raus: 'Itziar hat ihre Klasse in der Pause zwischen den Angriffen aus dem Unterstand geführt.', montag_keller: 'Itziar ist mit ihrer Klasse im Unterstand geblieben, bis die Decke kam.', montag_zurueck: 'Itziar ist in Guernica noch einmal umgekehrt, weil ein Kind fehlte.', montag_luecke: 'Itziar hat Guernica verlassen, ohne dass alle hinter ihr waren.',
  bericht_lesbar: 'Du hast nach Guernica einen Bericht geschrieben, in dem man lesen konnte, was geschehen war.', bericht_glatt: 'Du hast nach Guernica einen Bericht geschrieben, an dem niemand hängen blieb.', bericht_nebel: 'Du hast unterschrieben, dass am 26. April 1937 wegen Nebels nicht geflogen wurde.', bericht_fremd: 'Du hast 1937 einen Bericht über Guernica unterschrieben, den ein anderer geschrieben hatte.', durchschlag_klar: 'Von deinem Bericht über Guernica gab es einen Durchschlag, und auf dem stand, was geschehen war.', durchschlag_matt: 'Von deinem Bericht über Guernica gab es einen Durchschlag. Viel stand nicht darauf.', durchschlag_gezeigt: 'Vor der Spruchkammer hast du dem Oberst aus Burgos den Durchschlag gezeigt.', nebel_bezeugt: 'Du hast vor der Spruchkammer bezeugt, dass über Guernica Nebel war.',
  papiere_alle: 'Du hast der Familie Blumenfeld acht Papiere besorgt. Alle vier sind im Frühjahr 1939 nach England gekommen.', papiere_kinder: 'Gerda und Heinz Blumenfeld sind 1939 allein nach England gefahren.', papiere_keiner: 'Du hast für die Familie Blumenfeld die Papiere nicht rechtzeitig zusammenbekommen.', papiere_gefasst: 'An der Grenze in Bentheim haben sie einen deiner Stempel gegen das Licht gehalten und die Blumenfelds aus dem Zug geholt.', papiere_schleifbank: 'Der Optiker Blumenfeld hat seine Schleifbank nach England mitgenommen.', papiere_sparbuch: 'Du hast den Blumenfelds Geld von deinem Sparbuch gegeben.', papiere_kinderzug: 'Du hast Gerda und Heinz Blumenfeld mit dem Kinderzug vorausgeschickt.', brille_neu: 'Du trägst eine Brille aus Manchester.', brille_alt: 'Du hast die alte Brille von Herrn Blumenfeld behalten.',
  inventar_geschickt: 'Du hast der Familie Marcuse 1938 heimlich eine Kiste nach Amsterdam geschickt.', inventar_dachboden: 'Du hast eine Kiste mit Sachen der Familie Marcuse auf dem Dachboden versteckt.', inventar_irre: 'Du hast eine Kiste mit Sachen der Familie Marcuse an die falsche Adresse geschickt. Sie kam über das Finanzamt zurück.', inventar_leer: 'Du hast 1938 zugesehen, wie in deiner neuen Wohnung der Hausrat der Familie Marcuse aufgeschrieben wurde, und nichts beiseitegelegt.', inventar_ertappt: 'Der Mann vom Finanzamt hat dich 1938 erwischt, als du Sachen der Familie Marcuse beiseitelegen wolltest.', inventar_heft: 'Du hast das Schulheft von Eva Marcuse beiseitegelegt.', inventar_fluegel: 'Du hast den Flügel der Familie Marcuse zum Schätzpreis gekauft.', inventar_rahmen: 'Du hast den Türrahmen mit den Strichen der Marcuse-Kinder nicht streichen lassen.', inventar_gestrichen: 'Du hast den Türrahmen mit den Strichen der Marcuse-Kinder weiß streichen lassen.', liste_wahr: 'Du hast Eva Marcuse 1950 gesagt, was mit den Sachen ihrer Eltern geschehen ist.', liste_schweigt: 'Du hast Eva Marcuse 1950 auf das Amt verwiesen.',
  appell_steht: 'Du hast im Januar 1937 auf dem Appellplatz fünf Stunden lang neben Lorenz gestanden. Ihr seid beide stehen geblieben.', appell_gefallen: 'Der Setzer Lorenz ist im Januar 1937 auf dem Appellplatz neben dir umgefallen.', appell_selbst: 'Du bist im Januar 1937 auf dem Appellplatz zusammengebrochen. Lorenz hat dich gehalten.', appell_gemeldet: 'Der Posten hat gesehen, dass du Lorenz auf dem Appellplatz gestützt hast.', appell_tochter: 'Lorenz hat dir im Stehen die Adresse seiner Tochter gesagt, Rostock, Wokrenterstraße neun.', grete_gestanden: 'Du hast Grete gesagt, dass ihr Vater gestanden hat.', grete_gefallen: 'Du hast Grete gesagt, wie ihr Vater gefallen ist.',
  liverpool_alle: 'Du hast 1939 in einer Turnhalle an der Liverpool Street übersetzt, und fast alle Kinder wurden abgeholt.', liverpool_einige: 'Du hast 1939 in einer Turnhalle an der Liverpool Street übersetzt. Einige Kinder hat niemand abgeholt.', liverpool_zusammen: 'Du hast 1939 falsch übersetzt, damit Inge und Fritz Stern zusammenbleiben.', liverpool_getrennt: 'Du hast 1939 übersetzt, dass nur Inge mitgeht. Ihr Bruder Fritz blieb auf der Bank sitzen.', liverpool_wahr: 'Du hast einem Kind an der Liverpool Street gesagt, dass niemand weiß, wann die Eltern kommen.', liverpool_sanft: 'Du hast einem Kind an der Liverpool Street gesagt, die Eltern kämen bald.', satz_gestanden: 'Du hast Inge Stern geschrieben, dass der Satz von 1939 von dir war.', satz_gelogen: 'Du hast Inge Stern geschrieben, du könntest dich nicht erinnern.',
  guernica: 'Du warst am 26. April 1937 über Guernica.', guernica_frueh: 'Du hast am 26. April 1937 vor der Brücke ausgelöst.', itziar_brief: 'Eine Lehrerin aus Guernica hat dir geschrieben.', buergschaft: 'Harlow hat für einen Flüchtling gebürgt.',
  november_geholfen: 'Du hast am 9. November 1938 fünf Menschen durch Berlin gefahren.', november_gesehen: 'Du hast am 9. November 1938 zugesehen.', kindertransport: 'Ruth und Emil sind 1939 mit dem Zug nach England gekommen.', ruth_blieb: 'Ruth und Emil sind 1939 in Berlin geblieben.',
  jonas_draussen: 'Jonas ist entkommen.', jonas_geblieben: 'Jonas ist in Berlin geblieben.', wien: 'Du warst im März 1938 in Wien.', prag: 'Du hast im März 1939 jemanden aus Prag hinausgeflogen.', visum_verweigert: 'Man hat dir 1936 das Visum verweigert.', protokoll: 'Du hast 1939 geschrieben, dass die neue Waffe nicht fertig ist.', protokoll_schoen: 'Du hast 1939 einen Testbericht geschönt.',
  tetuan: 'Du hast 1936 Francos Truppen über die Meerenge geflogen.', willi_madrid: 'Du hast Willi in Madrid wiedergesehen.', dora_draussen: 'Dora ist nach London entkommen.', eigenes_visum: 'Du hast Harlows Bürgschaft für dich selbst benutzt.', jonas_karte: 'Du hast Jonas die Schiffskarte bezahlt.', egon_gemeldet: 'Du hast Egon 1938 gemeldet.', franzoesisch: 'Du sprichst Französisch.',
},
einsaetze: {
  bericht: { modul: 'flug', n: 'Durchschlag', art: 'Werkbank', wahl: ['Das erste Blatt einspannen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Jemand spannt Papier ein, und in der Schublade liegt noch ein Blatt Blaupapier …', probe: { stn: 'condk', hat: 'guernica guernica_stadt' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag am 28. April 1937, zwei Tage nach Guernica.', meldet: 'bericht_lesbar bericht_glatt bericht_nebel bericht_fremd durchschlag_klar durchschlag_matt', raffer: [
    { g: 1.6, aus: 'lesbar', w: 'bericht_lesbar, durchschlag_klar', zahl: { runden: 3 }, t: 'Der Oberst streicht mit dem Rotstift, und du schreibst es anders hin. „Der Markt“ geht durch, weil er das für eine Ortsangabe hält. Beim dritten Mal nickt er. In der Schublade hat inzwischen ein Blatt Blaupapier gearbeitet.' },
    { g: 1.4, aus: 'glatt', w: 'bericht_glatt, durchschlag_klar', zahl: { runden: 3 }, t: 'Zuerst schreibst du hin, was war. Davon machst du einen Durchschlag. Dann streicht der Oberst Zeile um Zeile, bis nichts mehr übrig ist, das jemand fragen könnte. „Ziel erreicht“ steht da jetzt. Der Durchschlag ist noch der alte.' },
    { g: 1.4, aus: 'glatt', w: 'bericht_glatt', zahl: { runden: 1 }, t: 'Du schreibst gleich so, wie er es haben will. Er liest es im Stehen und findet nichts. „Na also“, sagt er. Du hast keine zehn Minuten gebraucht.' },
    { g: 1.6, aus: 'nebel', w: 'bericht_nebel, durchschlag_matt', zahl: { runden: 2 }, t: 'Nach der zweiten Fassung schiebt er dir einen fertigen Satz hin. Wegen Nebels sei nicht geflogen worden. Er ersetzt alle sechs Zeilen. Du unterschreibst, es ist ja nur ein Satz.' },
    { g: 1, aus: 'fremd', w: 'bericht_fremd, durchschlag_klar', zahl: { runden: 4 }, t: 'Viermal schreibst du es hin, und viermal streicht er. Dann ist es sechs Uhr, und der Schreiber hat längst einen anderen Bericht getippt. Er ist sehr sauber. Unten ist Platz für deinen Namen.' } ] },
  papiere: { modul: 'flug', n: 'Ein Papier zu wenig', art: 'Werkbank', wahl: ['Die Schublade aufmachen und anfangen.', 'Die vier Monate nur erzählen lassen.'], laedt: 'Auf dem Küchentisch liegen acht Papiere, und nur drei davon gibt es schon …', probe: { stn: 'retter' },
    schluss: 'Im Leben von Hannes Wieland kommen diese vier Monate im Winter 1938 auf 1939, wenn er Verfolgten aus dem Land hilft.', meldet: 'papiere_alle papiere_kinder papiere_keiner papiere_gefasst papiere_schleifbank papiere_sparbuch papiere_kinderzug', raffer: [
    { g: 1.8, aus: 'alle', w: 'papiere_alle, papiere_schleifbank, papiere_sparbuch', zahl: { stempel: 2 }, t: 'Du lernst, dass man die Unbedenklichkeit zweimal holen muss und das Visum zuletzt. Den Laden verkauft er am letzten Tag des Jahres für ein Fünftel, das Klavier geht für die Steuer drauf. Zweimal hilft dir ein Stempel aus der Schublade. Ende März gelten alle Papiere zur selben Zeit, zwölf Tage lang.' },
    { g: 1.2, aus: 'alle', w: 'papiere_alle, papiere_kinderzug', zahl: { stempel: 1 }, t: 'Im Februar bietet Miss Abbott zwei Plätze in einem Kinderzug an. Gerda und Heinz fahren voraus. Für die Eltern fehlt noch das Visum, und seit Prag steht die halbe Stadt davor. Die Schleifbank wird verkauft, davon bezahlt ihr die Fahrkarten. Im April stehen am Kai in Harwich zwei Kinder und winken.' },
    { g: 1.8, aus: 'kinder', w: 'papiere_kinder, papiere_kinderzug', zahl: { stempel: 1 }, t: 'Im Februar bietet Miss Abbott zwei Plätze in einem Kinderzug an. Gerda und Heinz fahren. Für die Eltern gilt immer eines der Papiere gerade nicht mehr, wenn das nächste kommt. Mitte April läuft die Frist ab, und auf dem Tisch liegen sieben Papiere, die alle einmal richtig waren.' },
    { g: 1, aus: 'keiner', w: 'papiere_keiner, papiere_sparbuch', zahl: { stempel: 0 }, t: 'Die Kinder allein schicken wollen sie nicht. Also vier Pässe, vier Visa, vier Fahrkarten. Jedes Mal fehlt eins. Als das Visum kommt, ist die Unbedenklichkeit seit fünf Tagen abgelaufen. Mitte April ist die Frist um.' },
    { g: .7, aus: 'gefasst', w: 'papiere_gefasst', zahl: { stempel: 3 }, t: 'Drei Papiere sind abgelaufen, und drei Stempel machst du selbst. In Bentheim hält der Beamte eines davon gegen das Licht. Es ist das falsche. Oder das richtige, je nachdem, wer es erzählt.' } ] },
  inventar: { modul: 'flug', n: 'Fünf Zimmer', art: 'Werkbank', wahl: ['Mit ihm durch die Zimmer gehen.', 'Den Tag nur erzählen lassen.'], laedt: 'Ein Mann mit Klemmbrett zieht sich an der Tür die Handschuhe aus …', probe: { stn: 'mit' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Januar 1938, wenn er mitmacht und die Wohnung mit den fünf Zimmern nimmt.', meldet: 'inventar_geschickt inventar_dachboden inventar_irre inventar_leer inventar_ertappt inventar_heft inventar_fluegel inventar_rahmen inventar_gestrichen', raffer: [
    { g: 1.4, aus: 'geschickt', w: 'inventar_geschickt, inventar_heft, inventar_rahmen', zahl: { beiseite: 4 }, t: 'Im Uhrenkasten steckt eine Postkarte: Das Zimmer in der Rozengracht ist frei. Aus dem Schulatlas ist das Blatt mit Holland herausgetrennt. Wenn Zühlke schreibt, legst du kleine Dinge beiseite, eine Puppe, ein Album, ein Schulheft. Die Kiste geht nach Amsterdam. Den Türrahmen mit den Bleistiftstrichen lässt du, wie er ist.' },
    { g: 1.4, aus: 'dachboden', w: 'inventar_dachboden, inventar_heft, inventar_gestrichen', zahl: { beiseite: 3 }, t: 'Wenn Zühlke schreibt, legst du kleine Dinge beiseite. Wohin die Familie gegangen ist, bekommst du nicht heraus. Also kommt die Kiste auf den Dachboden, hinter den Schornstein. Den Türrahmen streicht der Maler am nächsten Tag.' },
    { g: 1.6, aus: 'leer', w: 'inventar_leer, inventar_fluegel, inventar_gestrichen', zahl: { gekauft: 3 }, t: 'Den Flügel nimmst du zum Schätzpreis, die Standuhr und das Silber auch. Es ist ja alles schon aufgeschrieben. Zühlke sagt, das sei ein guter Griff. Der Maler streicht den Türrahmen, zweimal, weil Bleistift durchkommt.' },
    { g: .8, aus: 'irre', w: 'inventar_irre, inventar_rahmen', zahl: { beiseite: 3 }, t: 'In einer Schublade liegt eine Quittung für vier Überfahrten nach Montevideo. Dass sie storniert sind, liest du erst hinterher. Die Kiste kommt nach neun Wochen zurück, und das Finanzamt hat sie schon aufgemacht.' },
    { g: .8, aus: 'ertappt', w: 'inventar_ertappt', zahl: { beiseite: 1 }, t: 'Zweimal legst du etwas unter den Mantel, und beim zweiten Mal sieht Zühlke gerade auf. Er sagt nicht viel. Er nimmt ein neues Blatt.' } ] },
  appell: { modul: 'flug', n: 'Elf Uhr vierzig', art: 'Aushalten', wahl: ['Stehen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Auf dem Platz hört das Husten auf …', probe: { stn: 'lg' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Sonntag im Januar 1937, wenn er in Sachsenhausen ist.', meldet: 'appell_steht appell_gefallen appell_selbst appell_gemeldet appell_tochter', raffer: [
    { g: 2, aus: 'stehen', w: 'appell_steht, appell_tochter', zahl: { wort: 6 }, t: 'Wenn der Posten weit weg ist, fragst du ihn etwas. Er ist Setzer. Er hat Zeitungen gesetzt, Fahrpläne und einmal ein Kochbuch. Kapern erst zum Schluss, sagt er. Wenn er kippt, lehnst du dich gegen ihn, ganz leicht, damit es nicht nach Hilfe aussieht. Um 11.40 Uhr fliegt die Linie nach Kopenhagen vorbei. Um kurz nach zwölf dürft ihr wegtreten.' },
    { g: 1.2, aus: 'gefallen', w: 'appell_gefallen, appell_tochter', zahl: { wort: 6 }, t: 'Wenn der Posten weit weg ist, fragst du ihn etwas. Er ist Setzer, seine Tochter Grete wohnt in Rostock, Wokrenterstraße neun. Merk dir das, sagt er. Gegen elf geht der Posten zweimal hintereinander vorn vorbei, und du musst gerade stehen. Als er fort ist, ist der Platz neben dir leer.' },
    { g: 1, aus: 'gefallen', w: 'appell_gefallen', zahl: { wort: 1 }, t: 'Du siehst geradeaus, wie es verlangt wird. Neben dir atmet einer, als zählte er. Einmal fragst du ihn, wie er heißt. Lorenz, sagt er. Dann kommt der Posten, und dann ist es zu spät für die nächste Frage.' },
    { g: 1, aus: 'gemeldet', w: 'appell_gemeldet, appell_tochter', zahl: { wort: 5 }, t: 'Er kippt gegen dich, und du hältst ihn. Schulter an Schulter geht es eine ganze Weile. Dann bleibt der Posten vor euch stehen und sieht, dass da zwei Mann stehen, aber nur auf drei Beinen.' },
    { g: .8, aus: 'selbst', w: 'appell_selbst', zahl: { wort: 2 }, t: 'Du hast auf den neben dir geachtet und nicht auf dich. Um halb zehn wird der Platz auf einmal hell, dann sehr leise. Als du wieder stehst, hängst du an einer Schulter, und es ist seine.' } ] },
  liverpool: { modul: 'flug', n: 'Liverpool Street', art: 'Werkbank', wahl: ['Hineingehen und übersetzen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Unter dem Bahnhof riecht es nach Bohnerwachs und nassen Mänteln …', probe: { stn: 'ex39' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Frühjahr 1939, wenn er in London im Exil ist.', meldet: 'liverpool_alle liverpool_einige liverpool_zusammen liverpool_getrennt liverpool_wahr liverpool_sanft', raffer: [
    { g: 1.8, aus: 'alle', w: 'liverpool_alle, liverpool_zusammen, liverpool_wahr', zahl: { kinder: 6 }, t: 'Die Liste ist falsch, zwei Nummern sind vertauscht, und getippt hat sie jemand, der kein Deutsch kann. Du fragst jedes Kind zweimal. Der Junge mit der Geige geht mit dem Musiklehrer, das stille Mädchen mit der Bibliothekarin. Mrs Dale hat nur um die Schwester gebeten. Du übersetzt ihr einen Satz, den niemand gesagt hat: beide oder keins. Sie nimmt beide.' },
    { g: 1.4, aus: 'alle', w: 'liverpool_alle, liverpool_getrennt, liverpool_sanft', zahl: { kinder: 5 }, t: 'Die Liste ist falsch, und du fragst jedes Kind zweimal, bis die Schilder stimmen. Fünf gehen mit jemandem durch die Tür. Mrs Dale hat nur um ein Mädchen gebeten. Du übersetzt, was sie sagt. Fritz bleibt auf der Bank und glaubt, seine Schwester bringe nur die Tasche weg.' },
    { g: 1.2, aus: 'einige', w: 'liverpool_einige, liverpool_wahr', zahl: { kinder: 3 }, t: 'Du hältst dich an die Liste, und die Liste ist falsch. Bis du es merkst, haben zwei Paare den falschen Namen gehört und den Kopf geschüttelt. Um sieben hupt der Bus. Drei Kinder steigen ein, eins nach dem anderen, und halten sich am Mantel des vorderen fest.' },
    { g: .6, aus: 'spaet', w: 'liverpool_einige', zahl: { kinder: 1 }, t: 'Alle reden auf einmal, auf Englisch und auf Wienerisch, und du übersetzt immer den, der am lautesten ist. Die Kinder sind nicht laut. Um sieben hupt der Bus, und die Bank ist noch fast voll.' } ] },
  glas: { modul: 'boden', n: 'Glas', art: 'Einsatz im Wagen', wahl: ['Losfahren, nach Westen.', 'Die Fahrt nur erzählen lassen.'], laedt: 'Hinten zieht jemand die Wagendecke über fünf Köpfe …', probe: { stn: 'heim', hat: 'taxi' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Fahrt am 9. November 1938, wenn er in Berlin ist und anhält.', meldet: 'glas_heim glas_gestellt glas_zufuss glas_gast glas_loeffel glas_sechs glas_vorbei glas_zweite', raffer: [
    { g: 2, aus: 'heim', w: 'glas_heim, glas_sechs', zahl: {}, t: 'Du nimmst die dunkle Parallelstraße, das Glas liegt auf dem Kurfürstendamm. Vor jeder Uniform sagst du „runter“, und hinten werden fünf Köpfe zu einer Decke. In einer Haustür steht einer mit Hut und Koffer. Du setzt ihn nach vorn, als wäre er dein Schwager. An der Brücke leuchtet ein Posten hinein und sagt, du seist leer. Im Grunewald macht ihr zehn Minuten lang das Licht aus, bis ein anderer Wagen vorbei ist.' },
    { g: 1.6, aus: 'heim', w: 'glas_heim, glas_gast, glas_loeffel', zahl: {}, t: 'Am Olivaer Platz tritt ein betrunkener SA-Mann vor den Kühler und steigt ein. Vorn sitzt er und erzählt, hinten liegen fünf unter einer Decke und hören zu. Solange er neben dir sitzt, hält euch niemand an. Er zahlt mit einem silbernen Löffel, in den ein W graviert ist.' },
    { g: 1.4, aus: 'heim', w: 'glas_heim, glas_zweite', zahl: {}, t: 'Einmal rufen sie „Halt“, und die alte Frau singt so falsch vom Westerwald, dass sie euch für Betrunkene halten. Im Grunewald ist ein Wagen hinter euch, zwei Lichter, die nicht weggehen. Dann zieht er neben dich. Es ist eine Frau allein am Steuer. Auf ihrer Rückbank liegen Mäntel, und einer der Mäntel hat Hände.' },
    { g: 1, aus: 'zufuss', w: 'glas_zufuss', zahl: {}, t: 'Das Glas liegt auf der ganzen Breite. Der erste Reifen hält bis zur Uhlandstraße, das Ersatzrad bis zum Olivaer Platz. Dann steht der Wagen schief am Randstein, und es ist erst halb vier.' },
    { g: .8, aus: 'gestellt', w: 'glas_gestellt, glas_vorbei', zahl: {}, t: 'In einer Haustür steht einer mit Hut und Koffer. Der Wagen ist voll, du fährst vorbei. Zwei Straßen weiter stehen sie auf der Fahrbahn, und diesmal glaubt euch niemand, dass ihr von einer Feier kommt.' } ] },
  montag: { modul: 'boden', n: 'Montag, von unten', art: 'Einsatz zu Fuß', wahl: ['Mitgehen, von unten.', 'Nur zuhören.'], laedt: 'Sie zählt an den Fingern ab, wer in der ersten Reihe saß …', probe: { stn: 'condk', hat: 'guernica', r: { lehrerin: 'itziar' } },
    schluss: 'Im Leben von Hannes Wieland erzählt ihm Itziar Olabarri das im Sommer 1937, in einem Lazarett.', meldet: 'montag_markt montag_ohne montag_raus montag_keller montag_zurueck montag_luecke', raffer: [
    { g: 2, aus: 'eiche', w: 'montag_markt, montag_raus', zahl: {}, t: 'Die Glocken, sagt sie, und beim Zahlenlied fehlten Vier und Sieben. Die standen auf dem Markt bei den Kälbern. Sie hat beide geholt. Dann saßen sie im Unterstand, Sandsäcke auf Balken, anderthalb Stunden lang. In der Pause ist sie mit allen hinaus, durch die Gasse zwischen den brennenden Häusern, hinauf zur Eiche. Hinter ihnen kamen die großen Flugzeuge.' },
    { g: 1.6, aus: 'bruecke', w: 'montag_markt, montag_keller', zahl: {}, t: 'Beim Zahlenlied fehlten Vier und Sieben, sagt sie. Sie hat sie vom Markt geholt. In der Pause zwischen den Angriffen ist sie im Unterstand geblieben, weil es dort wenigstens Wände gab. Dann kam die Decke. Sie haben die hintere Tür mit den Händen freigegraben, Itziar und ein paar Kinder, und sind über die Brücke gegangen, die ganz war.' },
    { g: 1.4, aus: 'eiche', w: 'montag_ohne, montag_raus', zahl: {}, t: 'Der Mann an der Tür fragte, ob das alle sind, sagt sie. Sie hat Ja gesagt. Im Unterstand haben sie gesungen, damit man die Schläge nicht hört. Bei Vier und bei Sieben war jedes Mal eine kleine Pause im Lied, und jedes Mal hat eines der Kinder dort Luft geholt, als wollte es einspringen.' },
    { g: 1.2, aus: 'bruecke', w: 'montag_markt, montag_raus, montag_luecke', zahl: {}, t: 'Bis in den Unterstand hatte sie alle, sagt sie, und auch noch, als sie in der Pause hinausliefen. Auf der Straße zur Brücke kamen die Tiefflieger. Danach hat sie gezählt. Sie hat noch einmal von der anderen Seite gezählt. Dann ist sie mit denen weitergegangen, die da waren.' },
    { g: 1, aus: 'erzaehlt', w: 'montag_ohne, montag_keller', zahl: {}, t: 'Sie erzählt vom Markt, von den Kälbern, von der Tür. Sie erzählt, dass sie im Unterstand geblieben ist, weil es draußen brannte. Von dem Balken erzählt sie zweimal. Danach kommt nichts mehr.' } ] },
  seite350: { modul: 'boden', n: 'Seite 350', art: 'Einsatz zu Fuß', wahl: ['Hineingehen. Drei Laken, ein Dach.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Im Lesesaal zieht jemand die Vorhänge zur Seite. Es sind keine mehr da …', probe: { stn: 'rep', hat: 'erwin_geholt' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im November 1936, wenn er in Madrid für die Republik fliegt.', meldet: 'leihschein_echt leihschein_kant leihschein_leer madrid_wasser madrid_getragen madrid_vorbei', raffer: [
    { g: 2, aus: 'dach', w: 'leihschein_kant, madrid_wasser', zahl: { seite: 350 }, t: 'Ein junger Engländer lässt dich jedes Buch quittieren. Du unterschreibst mit Immanuel Kant. Dann stapelt ihr Kant ins Fenster, und Hegel obendrauf. Zweimal kommen sie über das offene Feld, von Loch zu Loch. Die Kugeln stecken in den Büchern. Auf der Treppe liegt danach ein Junge mit roter Mütze und sagt „Agua“. Er bekommt deine Flasche. Oben auf dem Dach kriechst du von Schornstein zu Schornstein und rollst drei Laken aus.' },
    { g: 1.6, aus: 'dach', w: 'leihschein_echt, madrid_wasser, madrid_getragen', zahl: { seite: 347 }, t: 'Ein junger Engländer lässt dich jedes Buch quittieren, mit richtigem Namen. Die Gedichte taugen nichts, da kommt alles durch. Die Philosophen halten. Als die beiden Angriffe vorbei sind, liegt auf der Treppe ein Junge mit roter Mütze und bittet um Wasser. Du trägst ihn hinunter. Für das Dach bleiben dir danach neun Minuten. Es reicht genau.' },
    { g: 1.2, aus: 'dach', w: 'leihschein_leer, madrid_vorbei', zahl: { seite: 351 }, t: 'Einen Leihschein willst du nicht unterschreiben, also unterschreibt der Engländer für dich. Zweimal kommen sie, und zweimal hält die Wand aus Büchern. Auf der Treppe bittet einer um Wasser. Du hast drei Laken unter dem Arm und keine Zeit. Auf dem Dach denkst du die ganze Zeit an die Flasche an deinem Gürtel.' },
    { g: 1, aus: 'spaet', w: 'leihschein_echt, madrid_wasser', zahl: { seite: 344 }, t: 'Ihr stapelt Philosophie, bis die Fenster zu sind. Zwei Angriffe bleiben davor liegen. Auf der Treppe liegt ein Junge und bittet um Wasser. Du kniest dich hin. Als du auf dem Dach das zweite Laken ausrollst, sind die Flugzeuge schon da.' },
    { g: .8, aus: 'verwundet', w: 'leihschein_kant', zahl: { seite: 352 }, t: 'Ihr stapelt Philosophie, bis die Fenster fast zu sind. Fast. Beim zweiten Angriff kommt eine Kugel über Hegel hinweg. Du sitzt auf dem Boden und wunderst dich, wie warm es auf einmal ist.' } ] },
  tetuan: { modul: 'flug', n: 'Die Fracht betet', art: 'Flug', wahl: ['Einsteigen. Vierzig Mann warten auf dem Blech.', 'Den Flug nur erzählen lassen.'], laedt: 'Kruse zieht die Tür zu, es braucht drei Mann dafür …', probe: { stn: 'lbr' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im August 1936, wenn er den Frachtauftrag in Marokko annimmt.', meldet: 'tetuan_hoch tetuan_tief tetuan_zurueck', raffer: [
    { g: 2.4, aus: 'heim', w: 'tetuan_hoch', zahl: {}, t: 'Die Maschine braucht den ganzen Platz und ein Stück vom nächsten. Über der Meerenge beten hinten vierzig Mann, alle dasselbe Wort. Du steigst, bis es so kalt ist, dass die Schiffe unten aussehen wie Spielzeug. Kruse schwört, sie schießen. Es kommt nichts an.' },
    { g: 2, aus: 'heim', w: 'tetuan_tief', zahl: {}, t: 'Über der Meerenge beten hinten vierzig Mann, alle dasselbe Wort. Dann liegen zwei Kriegsschiffe quer vor euch, und zum Steigen ist es zu spät. Du gehst hinunter, bis das Salz an die Scheibe spritzt. So tief können sie ihre Kanonen nicht drehen.' },
    { g: .8, aus: 'not', w: 'tetuan_zurueck', zahl: {}, t: 'Als alle vierzig ans Fenster laufen, weil sie das Meer noch nie gesehen haben, kippt dir die Maschine weg. Du fängst sie und fliegst zurück. Kruse nagelt danach ein Seil an die Wand, zum Festhalten.' },
    { g: .5, aus: 'not', w: '', zahl: {}, t: 'Über der spanischen Küste geht der rechte Motor aus, dann wird der mittlere heiß. Mit vierzig Mann fliegt eine Ju 52 auf zwei Motoren nur in eine Richtung, nämlich hinunter. Du suchst dir den Olivenhain mit den größten Lücken aus.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Beim Aufsetzen laufen hinten alle nach vorn, weil sie hinaus wollen. Die Maschine steht auf der Nase, bevor du etwas tun kannst.' } ] },
  zivil: { modul: 'flug', n: 'Zivilkleidung', art: 'Luftkampf', wahl: ['Starten. Brandt winkt schon.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Der Wart dreht die Kurbel, der Motor will nicht, es ist zu kalt …', probe: { stn: 'condj' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Januar 1937, wenn er mit den Jägern der Legion Condor nach Spanien geht.', meldet: 'zivil_treffer zivil_kamerad zivil_allein', raffer: [
    { g: 2.4, aus: 'heim', w: 'zivil_kamerad', zahl: {}, t: 'Vier Polikarpows kommen aus der Sonne. Ihr könnt nicht weg, sie sind schneller. Also fliegt ihr im Kreis, Brandt hinter dir und du hinter Brandt, immer enger, fünf Minuten lang. Dann drehen sie ab, weil sie kein Benzin mehr haben oder weil es Mittag ist.' },
    { g: 1.2, aus: 'heim', w: 'zivil_kamerad, zivil_treffer', zahl: {}, t: 'Vier Polikarpows kommen aus der Sonne. Ihr fliegt im Kreis, damit immer einer den anderen deckt. Einem von ihnen setzt du eine Garbe in den Motor. Er geht mit einer dünnen Fahne nach Hause, und die anderen gehen mit.' },
    { g: 1.8, aus: 'heim', w: 'zivil_allein', zahl: {}, t: 'Vier Polikarpows kommen aus der Sonne. Einen siehst du wegtauchen und fliegst ihm nach, eine halbe Minute nur. Im Kopfhörer ruft Brandt deinen Namen, dreimal. Als du dich umdrehst, ist da nur noch ein Strich Rauch, sehr gerade.' },
    { g: .5, aus: 'not', w: 'zivil_kamerad', zahl: {}, t: 'Vier Polikarpows kommen aus der Sonne. Ihr haltet den Kreis, bis sie abdrehen. Dein Motor hat dabei etwas abbekommen, und er sagt es erst zehn Kilometer vor dem Platz.' },
    { g: .3, aus: 'gefangen', w: 'zivil_allein', zahl: {}, t: 'Vier Polikarpows kommen aus der Sonne. Brandt geht als Erster hinunter. Du kommst noch bis zu einem Feld, und du hältst es für das richtige, bis du die Armbinden siehst.' },
    { g: .2, aus: 'bruch', w: 'zivil_kamerad', zahl: {}, t: 'Ihr haltet den Kreis, bis die Polikarpows abdrehen. Beim Landen liegt unter dem Schnee ein Stein, so groß wie ein Brot.' } ] },
  manzanares: { modul: 'flug', n: 'Über dem Manzanares', art: 'Luftkampf', wahl: ['Starten. Man hört sie schon.', 'Den Morgen nur erzählen lassen.'], laedt: 'Iwan hebt drei Finger und zeigt nach Westen …', probe: { stn: 'rep' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im November 1936, wenn er für die Republik fliegt.', meldet: 'manz_fall manz_lueders manz_weg', raffer: [
    { g: 2, aus: 'heim', w: 'manz_weg, manz_lueders', zahl: {}, t: 'Drei Junkers, darüber drei Heinkel. Du fliegst von vorn in die Dicken hinein, so nah, dass du Gesichter siehst. Eines davon kennst du. Sie werfen ihre Bomben in den Park vor der Stadt und drehen um. Auf den Dächern von Madrid winken sie mit Bettlaken.' },
    { g: 1.6, aus: 'heim', w: 'manz_weg, manz_fall', zahl: {}, t: 'Drei Junkers, darüber drei Heinkel. Du setzt dich hinter die erste und schießt, bis ein Motor brennt. Die Bomben fallen auf eine leere Wiese. Die Maschine kommt noch bis hinter den Fluss.' },
    { g: 1.2, aus: 'heim', w: 'manz_lueders', zahl: {}, t: 'Drei Junkers, darüber drei Heinkel. Die Heinkel halten dich auf, eine Minute nur. Du kommst noch an eine der Dicken heran und siehst den Piloten, der dich auch sieht. Dann werfen sie. Unten ist ein Markt.' },
    { g: .5, aus: 'not', w: 'manz_weg', zahl: {}, t: 'Drei Junkers drehen um, und du hast ein Loch im Tank. Der Motor hustet das letzte Benzin über den Weinbergen aus.' },
    { g: .35, aus: 'gefangen', w: 'manz_weg', zahl: {}, t: 'Drei Junkers drehen um. Einer Heinkel gefällt das nicht. Du bringst die Maschine noch hinunter, auf eine lange, gerade Straße, und auf der falschen Seite.' },
    { g: .2, aus: 'bruch', w: 'manz_weg', zahl: {}, t: 'Drei Junkers drehen um. Beim Landen bricht das linke Rad, das man dir gestern mit Draht geflickt hat.' } ] },
  schwarm: { modul: 'flug', n: 'Vier Finger', art: 'Luftkampf', wahl: ['Mitfliegen, als Vierter, ganz rechts.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Der Oberleutnant hält die Hand aus der Kabine, alle fünf Finger, dann vier …', probe: { stn: 'condj' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Juli 1937, wenn er mit den Jägern der Legion Condor nach Spanien geht.', meldet: 'schwarm_gemeldet schwarm_verlust schwarm_allein', raffer: [
    { g: 2.4, aus: 'heim', w: 'schwarm_gemeldet', zahl: {}, t: 'Vier Messerschmitts, so weit auseinander, dass man einander gerade noch erkennt. Zweimal meldest du etwas, und es sind Krähen. Beim dritten Mal sind es keine. „Gute Augen“, sagt der Oberleutnant. Von unten hat keiner heraufgeschaut.' },
    { g: 1.6, aus: 'heim', w: 'schwarm_verlust', zahl: {}, t: 'Vier Messerschmitts, so weit auseinander, dass man einander gerade noch erkennt. Du siehst etwas blitzen und denkst an die Krähen von vorhin. Es sind keine Krähen. Voigt springt ab, von ihm bleibt ein weißer Schirm, der sehr langsam über die falsche Seite treibt.' },
    { g: 1.2, aus: 'heim', w: 'schwarm_gemeldet, schwarm_allein', zahl: {}, t: 'Vier Messerschmitts, weit auseinander. Du siehst sie zuerst und meldest es. Dann siehst du einen, der wegtaucht, und tauchst nach. Eine Minute lang bist du ganz allein in einem sehr großen Himmel.' },
    { g: .4, aus: 'not', w: 'schwarm_gemeldet', zahl: {}, t: 'Du siehst sie zuerst und meldest es. Auf dem Heimweg kocht das Kühlwasser, einundvierzig Grad im Schatten, und oben ist kein Schatten.' },
    { g: .3, aus: 'gefangen', w: 'schwarm_verlust', zahl: {}, t: 'Du siehst etwas blitzen und hältst es für Krähen. Voigt springt ab. Dann klopft es an deinen Rumpf, viermal, wie an eine Tür.' },
    { g: .2, aus: 'bruch', w: 'schwarm_gemeldet', zahl: {}, t: 'Du siehst sie zuerst und meldest es. Die Messerschmitt hat ein schmales Fahrwerk und mag keinen Seitenwind. Das sagt dir jeder, hinterher.' } ] },
  guernica: { modul: 'flug', n: 'Montag', art: 'Flug', wahl: ['Starten. Der Kurs ist Nord.', 'Den Abend nur erzählen lassen.'], laedt: 'Die Warte schieben die letzten Kisten in den Schacht …', probe: { stn: 'condk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Montag, wenn er mit den Bombern der Legion Condor nach Spanien geht.', meldet: 'guernica_stadt guernica_bruecke guernica_frueh guernica_umkehr', raffer: [
    { g: 3, aus: 'heim', w: '', zahl: {}, t: 'Vom Meer her fliegt ihr zehn Kilometer das grüne Tal hinauf. Vor euch waren schon andere da. Zuerst seht ihr nur einen Strich über den Hügeln, dann eine Säule, dann keine Hügel mehr.' },
    { g: .1, aus: 'bruch', w: 'guernica_frueh', zahl: {}, t: 'Über dem Tal bleibt ein Motor stehen. Mit den Bomben im Schacht kommt ihr nicht über die Berge, also lässt Merz sie fallen, auf einen Hang mit Farn. Es reicht trotzdem nicht ganz bis nach Hause.' } ] },
  pyrenaeen: { modul: 'flug', n: 'Air Pyrénées', art: 'Flug ohne Waffen', wahl: ['Starten, solange die Wolken tief hängen.', 'Den Flug nur erzählen lassen.'], laedt: 'Mikel zählt die Passagiere und klopft bei jedem auf die Lehne …', probe: { stn: 'fremd' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Mai 1937, wenn er im Exil in Paris lebt.', meldet: 'pyr_durch pyr_beschossen pyr_strand pyr_zurueck', raffer: [
    { g: 2.4, aus: 'heim', w: 'pyr_durch', zahl: {}, t: 'Ihr fliegt unter den Klippen, so tief, dass die Möwen ausweichen. Oben gehen zwei Heinkel spazieren. Miss Calder schreibt die ganze Zeit. In Hendaye steht auf einem Dach in großen Buchstaben FRANCE, und der Kleine liest es vor, dreimal.' },
    { g: 1.8, aus: 'heim', w: 'pyr_durch, pyr_beschossen', zahl: {}, t: 'Zwei Heinkel sehen euch, eine Minute vor der Grenze. Die Envoy hat kein Gewehr an Bord. Du fliegst um einen Leuchtturm herum, dann noch einmal, bis ihnen das Benzin ausgeht. In der Rückwand sind danach elf Löcher, alle über Kopfhöhe eines Kindes.' },
    { g: 1, aus: 'not', w: 'pyr_beschossen, pyr_strand', zahl: {}, t: 'Zwei Heinkel sehen euch. Der linke Motor brennt. Unter den Felsen liegt ein Streifen Sand, der bei Ebbe hundertfünfzig Meter lang ist. Es ist Ebbe.' },
    { g: .6, aus: 'not', w: 'pyr_zurueck', zahl: {}, t: 'Vor der Küste stehen die Heinkel genau dort, wo ihr hinmüsst. Du drehst um. Der Kleine fragt, ob das schon Frankreich ist, und seine Mutter sagt: „Fast.“' },
    { g: .2, aus: 'bruch', w: 'pyr_beschossen', zahl: {}, t: 'Zwei Heinkel sehen euch. Du kommst mit einem Motor noch über den Grenzfluss. Dahinter steht ein Berg, den auf deiner Karte jemand mit dem Daumen verwischt hat.' } ] },
  schildkroete: { modul: 'flug', n: 'Die Schildkröte', art: 'Flug', wahl: ['Einsteigen. Sie schläft gerade.', 'Den Flug nur erzählen lassen.'], laedt: 'Vier Mann heben, Lüdecke hebt den Salat …', probe: { stn: 'heim' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Juli 1937, wenn er in Berlin bleibt und seine Arbeit tut.', meldet: 'schild_ruhig schild_sitz', raffer: [
    { g: 2.4, aus: 'heim', w: 'schild_ruhig', zahl: {}, t: 'Über Wittenberge wacht sie auf. Sie will nach vorn, ans Licht, und die Nase der Maschine geht hinunter. Lüdecke wirft Salat nach hinten, und die Nase geht wieder hinauf. So fliegt ihr nach Berlin, wie ein Schiff bei leichtem Seegang.' },
    { g: 2, aus: 'heim', w: 'schild_sitz', zahl: {}, t: 'Über Wittenberge wacht sie auf und geht nach hinten, wo Lüdecke sitzt. Dann setzt sie sich, auf seinen Hut und auf sein Bein. Zweihundertzwanzig Kilo im Heck. Du fliegst den Rest des Wegs mit beiden Knien am Knüppel.' },
    { g: .5, aus: 'not', w: '', zahl: {}, t: 'Über Wittenberge wacht sie auf. Nach neununddreißig Salatköpfen ist sie noch immer wach. Du landest, solange du noch bestimmen kannst, wo.' },
    { g: .2, aus: 'bruch', w: 'schild_sitz', zahl: {}, t: 'Beim Aufsetzen in Tempelhof spielt eine Blaskapelle. Sultanine hasst Blechmusik. Sie läuft los, so schnell hat noch niemand eine Schildkröte laufen sehen, und zwar nach vorn.' } ] },
  sturz: { modul: 'flug', n: 'Der Sturz', art: 'Erprobung', wahl: ['Einsteigen und auf viertausend Meter steigen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Hallwachs zieht seine Stoppuhr auf …', probe: { stn: 'test' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Sommer 1937, wenn er Testpilot in Rechlin wird.', meldet: 'sturz_schwarz sturz_treffer sturz_automat sturz_hand', raffer: [
    { g: 2, aus: 'heim', w: 'sturz_schwarz, sturz_automat', zahl: {}, t: 'Fünfundsiebzig Grad fühlen sich an wie neunzig. Beim Hochziehen kommt der Vorhang von den Seiten, erst grau, dann schwarz. Du hörst Hallwachs zählen. Beim dritten Sturz lässt du die Hände im Schoß, und die Maschine tut es allein.' },
    { g: 1.8, aus: 'heim', w: 'sturz_treffer, sturz_automat', zahl: {}, t: 'Beim zweiten Sturz liegt die Bombe mitten im Kreis. Beim dritten zieht der Apparat, und du sitzt daneben wie ein Fahrgast. Der Oberst unten hat vor Freude den Hut verloren.' },
    { g: 1.4, aus: 'heim', w: 'sturz_schwarz, sturz_hand', zahl: {}, t: 'Beim Hochziehen kommt der Vorhang von den Seiten, erst grau, dann schwarz. Beim dritten Sturz sollst du nichts anfassen. Der Boden wird so groß, dass du es doch tust.' },
    { g: .3, aus: 'not', w: 'sturz_schwarz', zahl: {}, t: 'Beim zweiten Sturz bist du drei Sekunden lang nicht da. Danach ist der See an einer anderen Stelle, und der Motor hat aufgehört.' },
    { g: .2, aus: 'bruch', w: 'sturz_schwarz, sturz_treffer', zahl: {}, t: 'Beim zweiten Sturz triffst du den Kreis, weil du ihn nicht rechtzeitig loslässt. Ihr kommt noch einmal hoch, über einen Zaun, und über den nächsten nicht.' } ] },
  blumen: { modul: 'flug', n: 'Blumen', art: 'Flug', wahl: ['Mitfliegen. Ein Befehl steckt links, einer rechts.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Unter euch hängen aus jedem Fenster Fahnen …', probe: { stn: 'einm' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag, wenn er mit der Luftwaffe nach Österreich geht.', meldet: 'aspern_gesperrt aspern_luecke', raffer: [
    { g: 2, aus: 'heim', w: 'aspern_gesperrt', zahl: {}, t: 'Auf der Landebahn stehen Leute mit Körben und werfen Tulpen. Du findest ein Loch zwischen ihnen. Dann ruft der Kommandeur, du sollst dich quer vor eine Junkers stellen, die nach Prag will. Du rollst hin und stellst den Motor ab. Es sind nur vierzig Meter.' },
    { g: 1.8, aus: 'heim', w: 'aspern_luecke', zahl: {}, t: 'Auf der Landebahn stehen Leute mit Körben und werfen Tulpen. Der Kommandeur ruft, du sollst dich quer vor eine Junkers stellen, die nach Prag will. Du rollst sehr langsam. An deinen Rädern hängen Blumen, und man will ja niemanden überfahren. Die Junkers hebt ab, zwei Meter vor dem Zaun.' },
    { g: .5, aus: 'not', w: '', zahl: {}, t: 'Auf der Landebahn stehen so viele Leute mit Körben, dass du noch eine Runde drehst und dann noch eine. Bei der dritten geht das Benzin aus.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Auf der Landebahn stehen Leute mit Körben. Ein Mädchen läuft los, um dir als Erste etwas zu geben. Du ziehst die Maschine herum. Das Mädchen bleibt heil.' } ] },
  stempelflug: { modul: 'flug', n: 'Der Stempel', art: 'Flug bei Nacht', wahl: ['Starten. In anderthalb Stunden pfeift der Zug.', 'Die Nacht nur erzählen lassen.'], laedt: 'Der Nachtwächter leuchtet dir mit seiner Laterne die Bahn aus …', probe: { stn: 'retter', kennt: 'ruth' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Jahr 1939, wenn er Verfolgten aus dem Land hilft.', meldet: 'stempel_berlin stempel_stendal stempel_spaet', raffer: [
    { g: 2.4, aus: 'heim', w: 'stempel_berlin', zahl: {}, t: 'Alle dreißig Kilometer dreht sich ein Feuer, bis nach Berlin. Du springst von einem zum nächsten, unter dir Nebel, unter der Jacke das Papier. In Tempelhof steht ein Taxi mit laufendem Motor und Miss Abbott, die mit beiden Armen winkt.' },
    { g: 1.6, aus: 'heim', w: 'stempel_stendal', zahl: {}, t: 'Der Gegenwind ist stärker als auf dem Papier. Um elf bist du noch über der Altmark, und in Berlin pfeift jetzt der Zug. Du landest auf einer Wiese in Stendal. Der Nachtwächter sagt, in einer Stunde und ein bisschen kommt er hier durch, zum Wassernehmen.' },
    { g: .7, aus: 'not', w: 'stempel_spaet', zahl: {}, t: 'Im Nebel verlierst du ein Feuer und suchst es, zehn Minuten lang. Als du in Tempelhof landest, ist es zwölf nach elf.' },
    { g: .15, aus: 'bruch', w: '', zahl: {}, t: 'Im Nebel hältst du die Lampe eines Bauernhofs für ein Drehfeuer. Der Bauer war noch einmal nach den Kühen sehen.' } ] },
  pragflug: { modul: 'flug', n: 'Prag im Schnee', art: 'Flug', wahl: ['Starten. Der Tower antwortet nicht mehr.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Behrend schließt die Tür, sie klemmt vom Eis …', probe: { stn: 'lh39' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im März 1939, wenn er noch Linie fliegt oder Verfolgten aus dem Land hilft.', meldet: 'prag_durch prag_eis prag_zurueck', raffer: [
    { g: 2.2, aus: 'heim', w: 'prag_durch', zahl: {}, t: 'Hinter den Hallen fahren die Lastwagen auf, einer hinter dem anderen, mit Licht. Du startest ohne Freigabe. Über dem Erzgebirge liegen die Wolken auf dem Kamm, und du suchst das Tal, Berg links, Berg rechts. Behrend macht die Augen zu und sagt Zahlen auf. Dann kommen Schornsteine.' },
    { g: 1.8, aus: 'heim', w: 'prag_durch, prag_eis', zahl: {}, t: 'Hinter den Hallen fahren die Lastwagen auf, mit Licht. Du startest ohne Freigabe. Im Gebirge musst du in die Wolken, und dort friert alles zu. Das Eis fliegt von den Luftschrauben und trommelt an den Rumpf. Ein alter Herr fragt, ob der Flügel weiß gehört.' },
    { g: .7, aus: 'not', w: 'prag_zurueck', zahl: {}, t: 'Du startest ohne Freigabe. Im Gebirge ist das Tal zu, und in den Wolken wird der Flügel weiß. Du drehst um, weil du sonst nicht mehr umdrehen könntest.' },
    { g: .15, aus: 'bruch', w: 'prag_eis', zahl: {}, t: 'Du startest ohne Freigabe. In den Wolken wird der Flügel weiß, dann schwer. Behrend ruft eine Höhe, dann eine kleinere, dann keine mehr.' } ] },
  vorfuehrung: { modul: 'flug', n: 'Vorführung', art: 'Erprobung', wahl: ['Einsteigen. Die Herrschaften sitzen schon.', 'Den Mittag nur erzählen lassen.'], laedt: 'Kröger klopft zweimal an die linke Rakete, wie an eine Tür …', probe: { stn: 'ers' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 3. Juli 1939, wenn er neue Flugzeuge erprobt.', meldet: 'vorf_schoen vorf_wahr', raffer: [
    { g: 2.2, aus: 'heim', w: 'vorf_schoen', zahl: {}, t: 'Es schiebt, als hätte euch einer getreten. Auf halber Strecke geht die linke Rakete aus. Du fängst die Maschine mit dem ganzen Bein. Danach will die Flugleitung noch einen Vorbeiflug, tief und gerade, und du fliegst ihn. Auf der Tribüne klatschen sie.' },
    { g: 1.6, aus: 'heim', w: 'vorf_wahr', zahl: {}, t: 'Es schiebt, dann hustet die linke, genau wie Kröger gesagt hat. Du nimmst alles heraus. Der Bomber steht mitten vor der Tribüne auf dem gekämmten Rasen und qualmt. Es ist sehr still. Nur die Rakete zischt noch ein wenig.' },
    { g: 1, aus: 'heim', w: '', zahl: {}, t: 'Die linke geht aus, und du bist mit einer Rakete in der Luft, schief wie ein Krebs. Bis du wieder gerade fliegst, sind die Herrschaften beim nächsten Punkt.' },
    { g: .3, aus: 'not', w: '', zahl: {}, t: 'Die linke geht aus, die rechte nicht. Du kommst noch über den Wald. Dahinter ist eine Wiese, und dahinter ist nichts mehr, was dich interessiert.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Die linke geht aus, bevor du Fahrt hast. Der Flügel nimmt den Rasen mit, den sie heute früh gekämmt haben.' } ] },
},
stationen: {
condj: { n: 'Legion Condor, Jäger', zeit: '1936-11..1937-12', ort: 'Vitoria', bei: 'ausland flug soldat spanien jagd2', tuer: 'Mit den Jägern nach Spanien.', ruf: 'Als Zivilist verkleidet für General Franco kämpfen, gegen die Republik. Hinterher sagen alle, ihr wärt nie dort gewesen.', dann: 'orden +1, kunst +1', weiter: 'einm mit retter ers', t: `
@ strasse | flieger l anzug homburg +koffer | flieger ml anzug homburg +koffer | du m anzug homburg +koffer | kind 82 zeigt lacht
> Ihr reist als Urlauber, dreihundert Mann mit gleichen Koffern. An den Flugzeugen ist ein schwarzer Kreis, wo zu Hause das Hakenkreuz wäre. Niemand soll wissen, wer ihr seid. Die Kinder in Vitoria rufen euch „Alemanes!“ nach.`, weg: `
@ zelt abend +tisch | offizier l +brief | du mr | flieger r +glas
> Nach einem Jahr kommt die Ablösung, dreihundert Neue mit gleichen Koffern. In Berlin bekommst du einen Orden, den du nicht tragen, und eine Prämie, über die du nicht reden darfst. Du hast gelernt, wie man es heute macht: zu viert, weit auseinander, aus der Sonne.
offizier: Sie übernehmen eine Staffel. Halten Sie sich das Frühjahr frei. Wir fahren wahrscheinlich nach Wien.
{wenn frei.ers}offizier: Oder die Erprobung. Die haben Maschinen, die fliegen schneller, als wir rechnen können.
{wenn frei.mit}> Die Partei lädt dich auch ein. Spanienkämpfer machen sich gut auf einem Podium. Dazu gäbe es einen Posten und eine Wohnung mit fünf Zimmern.
{wenn frei.retter}> Und da ist noch Guernica. Du hast die Stadt nur von oben gesehen, am Tag danach. Seitdem suchst du etwas, das du wiedergutmachen kannst.
?? Was machst du mit deiner Erfahrung?` },
condk: { n: 'Legion Condor, Bomber', zeit: '1936-11..1937-12', ort: 'Burgos', bei: 'ausland flug soldat spanien', tuer: 'Mit den Bombern nach Spanien.', ruf: 'Heimlich für General Franco. Zum ersten Mal probiert jemand aus, was ein Luftangriff mit einer Stadt macht.', dann: 'mehrmot +1, wissen +1', weiter: 'einm mit retter', t: `
@ flugplatz | ju52 62 62 s170 boden steht | oberst l +buch | du r
> Transportmaschinen mit Bombenschächten. Im Stab spricht man von Erfahrungen, die man hier sammelt. Du sammelst sie.`, weg: `
@ messe abend +tisch | oberst l froh +buch | du mr | flieger r muede
> Im Dezember 1937 fährst du nach Hause. Der Oberst hat aus euren Einsätzen eine Tabelle gemacht, Gewicht der Bomben links, Zahl der Häuser rechts. Eine Spalte für Menschen gibt es nicht, du hast nachgesehen.
oberst: Hervorragende Arbeit! Sie bekommen eine eigene Staffel. Im Frühjahr brauchen wir Leute mit Erfahrung, und es geht nicht nach Spanien.
{wenn frei.mit}> Auch die Partei hat Verwendung für dich. Vorträge, ein Posten, eine Wohnung mit fünf Zimmern, die gerade frei geworden ist.
{wenn frei.retter}> In Berlin wohnt in deinem Haus jetzt eine Familie im Keller, mit zwei Kindern. Sie brauchen Papiere. Der Kleine hat dich gefragt, ob du der bist, der die Flugzeuge fliegt.
?? Was machst du mit deiner Erfahrung?` },
lbr: { n: 'Luftbrücke nach Spanien', zeit: '1936-08..1937-12', ort: 'Tetuan', bei: 'ausland flug zivil spanien', tuer: 'Den Frachtauftrag in Marokko annehmen.', ruf: 'Die Fracht sind Soldaten. Du fliegst General Francos Truppen nach Spanien, in Zivil, für doppeltes Geld.', dann: 'tetuan, geld +1', weiter: 'lh39 retter mit', t: `
@ kabine | soldat l sitzt angst | soldat ml sitzt zu | soldat mr sitzt angst | du r
> Die Fracht sind Francos Soldaten mit ihren Gewehren, vierzig in einer Kabine für siebzehn. Sie sind noch nie geflogen und beten mit offenen Augen. Drüben steigen sie aus, und du fliegst die nächsten holen.`, weg: `
@ flugplatz | ju52 68 62 s160 boden steht | herr l +brief | du mr leder barhaupt
> Über hundertmal bist du hin- und hergeflogen, und unten ist aus einem Putsch ein Krieg geworden. Im Dezember 1937 holt die Lufthansa ihre Maschinen zurück. In der Kabine riecht es noch nach Schafsleder und Angst.
herr: Willkommen zu Hause, Herr Kapitän. London, wie früher. Über das andere reden wir nicht.
{wenn frei.mit}> Andere reden sehr gern darüber. Jemand von der Partei schüttelt dir die Hand, hält sie fest und bietet dir einen Posten an. Dazu gehört eine Wohnung mit fünf Zimmern.
{wenn frei.retter}> Am Schalter nach London stehen jetzt jeden Tag dieselben Leute und haben jeden Tag ein Papier zu wenig. Miss Abbott, die Quäkerin, sucht jemanden, der weiß, welches.
?? Wie lebst du in diesem Berlin?` },
rep: { n: 'Für die Republik', zeit: '1936-10..1937-12', ort: 'Madrid', bei: 'ausland flug soldat spanien links jagd2', tuer: 'Nach Spanien, für die Republik fliegen.', ruf: 'Als Freiwilliger gegen Franco und gegen die deutschen Flieger, die ihm heimlich helfen.', wenn: 'ruf_grund >= 2 | stn = lager | akte >= 3', dann: 'ruf_grund +2, spanisch', weiter: 'ex39p lg39 ex39', t: `
@ luft | he111 66 34 s150 g200 | du l nah haube leder
> Eine geflickte Polikarpow, die Anzeigen auf Russisch. Über Madrid kommen dir Flugzeuge entgegen, deren Motoren du am Klang erkennst. Mit manchem dieser Piloten hast du getrunken.`, weg: `
@ zug nacht | poilu l | du mr mantel schieber
> Im Dezember 1937 ist euer Flugplatz ein Acker mit Löchern. Von zwölf Maschinen fliegen zwei. Man schickt die Freiwilligen nach Hause, aber du hast keines. An der französischen Grenze nehmen sie dir die Pistole ab und stempeln dir die Hand wie bei einem Tanzabend.
poilu: Allemand? Dann sind Sie hier verkehrt. Hier darf man Sie nicht behalten, und dort will man Sie nicht.
> In Paris könntest du bei Freunden schlafen, ohne Papiere. In London nimmt eine Hilfsorganisation Spanienkämpfer auf, da bekommst du welche.
?? Wo bleibst du?` },
heim: { n: 'Dienst daheim', zeit: '1936-08..1937-12', ort: 'Berlin', bei: 'berlin', tuer: 'In Berlin bleiben und seine Arbeit tun.', ruf: '[held = hannes ? Flugschüler, Kurierflüge, nichts Großes. Du willst sehen, wie weit man damit durchkommt. | Arbeit, Schlangestehen, Kohlen holen. Du willst sehen, wie weit man damit durchkommt.]', dann: 'geld +1', weiter: 'einm mit retter lh39', erbe: 'retter mit', einstieg: 1, t: `
@ strasse | arbeiter ml hinten hebt | tafel 44 60 s60 | du r
> Während der Olympischen Spiele verschwinden die Schilder „Für Juden verboten“ von den Bänken, sechzehn Tage lang. Danach werden sie wieder angeschraubt, an denselben Löchern. [held = hannes ? Du fliegst Schüler, Kuriere und einmal eine Schildkröte für den Zoo. | Du arbeitest, stehst an und merkst dir, wer grüßt.]`, weg: `
@ kueche schnee +tisch | kasulke l +zeitung | du mr
> Im Dezember 1937 bekommt jeder im Haus Post. Bei dir sind es zwei Briefe auf einmal. In dem einen lädt die Partei dich ein: Man vergibt Posten und Wohnungen an Leute, die bisher nicht aufgefallen sind.
kasulke: Eine mit fünf Zimmern, stellen Sie sich vor! Die Herrschaften sind verreist.
{wenn frei.einm & held = hannes}> Der andere kommt von der Luftwaffe. Reserveoffiziere werden eingezogen, im Frühjahr ist etwas vor.
{wenn frei.lh39 & held = hannes}> Die Lufthansa hat auch gefragt. Sie verliert Piloten an die Uniform und nimmt jeden, der den Weg nach London kennt.
{wenn frei.retter}> Und unter der Tür lag noch ein Zettel, ohne Umschlag. Eine Frau aus dem Keller fragt, ob du jemanden kennst, der jemanden kennt. Ihre Kinder heißen Ruth und Emil.
?? Was machst du im neuen Jahr?` },
test: { n: 'Testpilot', zeit: '1936-08..1937-12', ort: 'Rechlin', bei: 'flug geheim erprobung', tuer: 'Testpilot in Rechlin werden.', ruf: 'Du fliegst neue Flugzeuge so lange, bis etwas bricht. Dann wissen die anderen, wo.', wenn: 'motor >= 2 | kunst >= 2 | segel >= 2', dann: 'motor +1, nerven +1, wissen +1', weiter: 'ers mit retter', t: `
@ messe +glaeser | flieger l barhaupt muede | du r barhaupt
> Am Mittwoch ein Sturzflug, am Donnerstag ein Begräbnis, am Freitag ein neuer Sturzflug. Im Kasino hängt ein Brett mit Haken für die Mützen. Es sind immer ein paar Haken frei.`, weg: `
@ messe +tisch | offizier l +brief | du mr leder barhaupt | flieger r muede
> Im Dezember 1937 hängen im Kasino wieder drei Mützen weniger. Du hast vierzig Typen geflogen, neun davon gibt es nicht mehr. Der Kommandeur legt dir ein Papier hin, auf dem der Ort geschwärzt ist.
offizier: An der Ostsee probieren sie Antriebe aus, für die es noch kein Wort gibt. Da brauchen sie jemanden, der nicht sofort aussteigt.
{wenn frei.mit}> Man bietet dir auch das Gegenteil an: ein Büro in Berlin, einen Parteiposten, eine Wohnung mit fünf Zimmern. Testpiloten sind beliebt, solange sie leben.
{wenn frei.retter}> Beim letzten Urlaub hat dich in Berlin eine Quäkerin angesprochen, Miss Abbott. Sie holt Kinder aus dem Land und braucht Leute mit guten Nerven. Deine sind noch ganz gut.
?? Wofür riskierst du weiter etwas?` },
lg: { n: 'Im Lager', zeit: '1936-08..1937-12', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lager', chance: .8, dann: 'nerven +3, wissen +2', weiter: 'lg39 ex39', t: `
@ lager | haeftling l nah hinten | haeftling ml | du r
> Im Sommer 1936 bringt man euch von der Lichtenburg in den Wald bei Oranienburg, nördlich von Berlin. Dort steht noch nichts. Ihr baut das Lager selbst, in dem ihr dann seid. Es heißt Sachsenhausen.
> Über der Baustelle fliegt die Linie nach Kopenhagen, jeden Tag um 11.40 Uhr. Ihr seht hinauf, solange der Posten wegsieht.`, weg: `
@ lager schnee | beamter l +brief | du mr
> Im Dezember 1937 steht dein Name auf einer Liste, die ausnahmsweise eine gute ist. Miss Abbotts Quäker haben in London jemanden gefunden, der für dich bürgt.
beamter: Sie verlassen das Reich binnen vierzehn Tagen. Bei Rückkehr lebenslang. Haben Sie das verstanden?
> In deinem Koffer liegt das Hemd, in dem sie dich geholt haben. Es ist noch gebügelt.` },
fremd: { n: 'In der Fremde', zeit: '1936-08..1937-12', ort: 'Paris', bei: 'ausland exil', tuer: 'Weiter nach Paris.', ruf: 'Noch ein Land, noch eine Sprache. In Paris sitzen Tausende Deutsche ohne Papiere und warten.', dann: 'englisch', weiter: 'ex39 ex39p', t: `
@ kueche | alter_ l schuerze barhaupt | du r schuerze barhaupt
> Dein Pass ist abgelaufen, und das Konsulat, das ihn verlängern könnte, will dich lieber sehen als verlängern. Du wäschst Teller mit einem Professor für Römisches Recht.`, weg: `
@ zelle regen +tisch | polizist l +buch | du mr
> Im Dezember 1937 läuft auch dein französisches Papier ab. Auf der Präfektur sitzt man auf langen Bänken und wird jede Woche für eine Woche verlängert.
polizist: Entweder Sie finden eine Arbeit, die kein Franzose will. Oder Sie finden ein anderes Land.
> Ein anderes Land gäbe es. Miss Abbotts Freunde in London suchen Deutsche, denen sie trauen können, und kümmern sich um das Visum. In Paris hast du dafür ein Zimmer, einen Wirt, der anschreibt, und zum ersten Mal wieder Freunde.
?? Bleibst du?` },
einm: { n: 'Einmarsch', zeit: '1938-03..1939-08', ort: 'Bad Aibling', bei: 'flug soldat', tuer: 'Staffelführer bei der Luftwaffe.', ruf: 'Im März 1938 marschiert ihr in Österreich ein, im Oktober ins Sudetenland. Noch fällt kein Schuss.', dann: 'wien, ruf_partei +1', weiter: 'jag kg stuka tg ll auf', t: `
@ buero +tisch | offizier l +brief | du r
> Anfang März 1938 führst du eine Staffel, zwölf Maschinen in Oberbayern. Vom Platz aus sieht man die Alpen. Dahinter liegt Österreich, und im Kasino reden sie davon wie von einem Urlaubsort. Im Kartenschrank fehlt das Blatt Wien. Der Kommandeur hat es sich geholt. Zum Wandern, sagt er.`, weg: `
@ buero nacht +tisch | egon l | offizier ml +brief | du r
> Dreimal seid ihr in ein Land geflogen, und dreimal haben Leute Blumen geworfen. In Wien standen schon in der ersten Woche Schlangen vor den Konsulaten, dreimal um den Block. Dort hat keiner geworfen. Diesmal liegen auf dem Tisch Karten von Polen, und niemand hat Blumen erwähnt. Es ist Ende August 1939.
offizier: In ein paar Tagen ist Krieg. Bis morgen früh will ich wissen, wo Sie fliegen. Danach entscheide ich das.
{wenn egon.lebt}egon: Sie waren im letzten Krieg dabei, Wieland. Sie wissen, was man überlebt.
> Jäger, Kampfgeschwader, Stukas, Transport, Fernaufklärer. Und eine Sache mit Lastenseglern, über die er nur den Kopf schüttelt.
?? Womit gehst du in diesen Krieg?` },
retter: { n: 'Papiere und Kinder', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin helfer geheim', tuer: 'Verfolgten aus dem Land helfen.', ruf: 'Miss Abbott bringt jüdische Familien nach England. Sie braucht jemanden mit einer Wohnung, guten Nerven und Zeit.', wenn: 'ruf_grund >= 1 | dora.da | jonas.lebt | held != hannes', dann: 'ruf_grund +2, trifft abbott, trifft ruth, trifft emil', weiter: 'tg kur ug auf', erbe: 'ug', zuege: 3, t: `
@ kueche nacht +tisch | du ml +umschlag seite
> Die Schublade in deiner Küche hat einen zweiten Boden. Darin liegen elf Fotos, vier Stempel und eine Liste mit Zugabfahrten. Auf der Straße gehst du jetzt langsamer, damit niemand denkt, du hättest es eilig.`, weg: `
@ bahnhof nacht | abbott l | du mr | wache r fern
> Der letzte Kinderzug steht für den 1. September im Fahrplan. Ende August glaubt keiner mehr, dass er fährt. Miss Abbott muss heute noch ausreisen, sonst sitzt sie als Engländerin im Feindesland fest.
abbott: Es sind noch so viele Namen auf der Liste. Ich nehme sie mit, aber die Menschen kann ich nicht mitnehmen.
{wenn held = hannes}> Dein Einberufungsbefehl liegt auf dem Küchentisch. Du kannst dich noch schnell irgendwohin melden, wo es weniger schlimm ist: Transporte, Aufklärung. Oder zu den Kurierfliegern der Lufthansa, die auch im Krieg nach Schweden fliegen.
{wenn held = hannes}> Oder ein Arzt schreibt dir ein Herz auf, das nicht mehr mitmacht. Dann bleibst du hier, mit der Liste.
{wenn held != hannes}> Du hast sie abgeschrieben. Jetzt liegt sie im zweiten Boden deiner Schublade, und du bist die Adresse, die darauf fehlt.
?? Was wird aus der Liste, wenn Krieg ist?` },
lh39: { n: 'Letzte Linienflüge', zeit: '1938-01..1939-08', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Weiter Linie fliegen.', ruf: 'Solange es noch Linien gibt. Am Schalter nach London stehen Menschen mit einem Koffer und zehn Mark.', dann: 'geld +1', weiter: 'tg kur auf ug', zuege: 3, t: `
@ amt | herr l +koffer traurig | dame ml +koffer | kind 50 +koffer | du r schirm anzug
> Der neue Flughafen ist so groß, dass man darin die Stadt vergisst. Am Schalter nach London stehen die, die gehen müssen, mit einem Koffer pro Person und zehn Mark, mehr ist nicht erlaubt.`, weg: `
@ halle abend | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> Am 25. August 1939 fliegst du zum letzten Mal nach London. Auf dem Rückweg ist die Kabine leer. In Tempelhof streichen sie schon Tarnfarbe auf die Flügel, und der Mann mit dem Eimer fragt dich, ob du kurz aufstehen könntest.
herr: Krieg, noch diese Woche. Die Luftwaffe übernimmt unsere Maschinen mitsamt den Kapitänen. Ein paar behalten wir, für Schweden und Portugal. Wen soll ich aufschreiben?
> Transport oder Fernaufklärung, das wäre die Uniform. Kurier, das wäre weiter der Anzug.
{wenn frei.ug}> Und wenn du morgen beim Arzt ein schwaches Herz hättest, wäre es gar nichts von alldem. In deinem Haus gibt es Leute, die froh wären, wenn du bliebst.
?? Was soll er aufschreiben?` },
ers: { n: 'Erprobung', zeit: '1938-01..1939-08', ort: 'Peenemünde', bei: 'flug geheim erprobung', tuer: 'Zur geheimen Erprobung an die Ostsee.', ruf: 'Raketen und Strahltriebwerke. Man sagt dir, was du fliegen sollst, aber nicht, ob es fliegen kann.', dann: 'motor +1, wissen +2, orden +1', weiter: 'jag ll auf kur', t: `
@ flugplatz | oberst l kinn | arbeiter ml ohr | du r
> Auf dem Prüfstand am Wasser brüllt etwas, das keinen Propeller hat. Die Möwen sind längst weggezogen. Ihr sitzt hinter Beton und schreibt auf, nach wie vielen Sekunden es zerspringt.`, weg: `
@ halle nacht | offizier l | du mr leder barhaupt | flieger r weit
> Am 27. August 1939 ist in Rostock ein Flugzeug ohne Propeller geflogen, sieben Minuten lang, das erste Strahlflugzeug der Welt. Vier Tage später sitzt ihr im Kasino, und keiner redet davon. Alle hören Radio. In Polen soll geschossen worden sein, und jeder am Tisch weiß, wer angefangen hat.
offizier: Die Zukunft ist gestrichen. Berlin sagt, dieser Krieg wird mit dem gewonnen, was wir schon haben. Wir geben Leute ab. Suchen Sie sich etwas aus, bevor ein Schreiber das tut.
> Jäger. Fernaufklärer. Oder die Lastensegler, die auch geheim sind, nur billiger. Die Lufthansa behält ein paar Kurierflieger für das Ausland, da müsstest du nicht einmal die Jacke wechseln.
?? Was fliegst du im Krieg?` },
ex39: { n: 'Exil in London', zeit: '1938-01..1939-08', ort: 'London', bei: 'ausland exil england', tuer: 'Nach London.', ruf: 'Eine Bürgschaft, ein Zimmer, jede Woche zur Polizei. Du bist jetzt der Deutsche, der hier sicher ist.', dann: 'englisch', weiter: 'ata', t: `
@ strasse regen | polizist l tellerhelm +buch | du r
> Du meldest dich jede Woche bei der Polizei. Der Constable buchstabiert „Wieland“ mit zwei L und fragt, ob es bei euch auch so regnet. Im Hyde Park heben sie Gräben aus.`, weg: `
@ strasse regen +tisch | englaender l +zeitung | du mr
> Ende August 1939 verteilen sie Gasmasken, auch an dich. Dein Vermieter stellt Eimer mit Sand ins Treppenhaus. Er entschuldigt sich dafür, als wäre es deinetwegen.
englaender: Wenn es losgeht, holen sie zuerst die Deutschen. Sagen Sie einfach, Sie seien Schweizer.
> Du sagst es nicht. Du meldest dich am ersten Kriegstag selbst, mit Pass und Zahnbürste.` },
ex39p: { n: 'Exil in Paris', zeit: '1938-01..1939-08', ort: 'Paris', bei: 'ausland exil frankreich', tuer: 'In Paris bleiben.', ruf: 'Keine Papiere, aber Freunde. Ein Hotel ohne Aufzug und ein Wirt, der dich „mon Boche“ nennt.', dann: 'franzoesisch', weiter: 'frk ata', t: `
@ treppe | wirt l lacht | du r +koffer
> Hotel ohne Aufzug, sechster Stock. Am 14. Juli singen alle die Marseillaise, und du [held = lene ? liest die Worte mit | kennst nur die Melodie]. Der Wirt nennt dich „mon Boche“, mein Deutscher, und inzwischen meint er es freundlich.`, weg: `
@ salon | wirt l +glas | du mr mantel barhaupt | polizist r fern
> Ende August 1939 trägt der Wirt das Radio in die Küche und macht die Tür zu. Wenn Krieg kommt, werden alle Deutschen eingesperrt, das steht schon in der Zeitung. Es steht nicht dabei, dass du vor denselben Leuten geflohen bist, gegen die sie dann kämpfen.
wirt: Ich habe Sie nicht gesehen, mon Boche. Aber lange kann ich Sie nicht nicht sehen.
> In Calais fährt noch ein Schiff nach England. Miss Abbotts Freunde haben ein Visum für dich. Es gilt bis Sonntag.
?? Fährst du oder bleibst du?` },
lg39: { n: 'Entlassen oder nicht', zeit: '1938-01..1939-08', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lg | stn = rep', chance: .7, dann: 'nerven +1, akte +1', weiter: 'bew ug tg', erbe: 'ug', t: `
@ lager schnee | wache r fern | du ml
> [kam.rep & !kam.lg ? Zu Weihnachten 1937 wolltest du heimlich nach Hause. An der Grenze hatten sie eine Liste, und dein Name stand darauf, richtig geschrieben. Jetzt trägst du in Sachsenhausen Steine. | Ein zweiter Winter in Sachsenhausen. Dein Name steht auf keiner Liste, die nach draußen führt. Ihr klopft die Steine kleiner, die ihr im letzten Jahr getragen habt.]`, weg: `
@ amt +schreibtisch | beamter l +brief | du mr
> Im April 1939, zu Hitlers Geburtstag, haben sie einige gehen lassen, dich auch. Du hast unterschrieben, dass du nichts gesehen hast und dich jeden Montag meldest. Dein Mantel ist dir zu groß geworden.
> Ende August stehst du wie jeden Montag auf dem Revier. Diesmal stempelt der Mann nicht. Er liest.
{wenn frei.bew}beamter: Es gibt Krieg. Leute wie Sie bekommen eine Gelegenheit. Eine Einheit für Vorbestrafte, ganz vorn. Wer da durchhält, bekommt seine Ehre zurück. So steht es hier.
{wenn frei.tg}> Du bist auch noch Flieger, das hat er im Papier übersehen. Beim Transportgeschwader fehlen Piloten für die Ju 52, und dort fragt einer, den du kennst, nicht nach dem Lager.
{wenn frei.ug & held = hannes}> Und es gibt eine Tür in Berlin, an der sie nicht nach dir suchen würden. Du müsstest nur am nächsten Montag wieder hier stehen und lügen.
{wenn held != hannes}beamter: Es gibt Krieg. Arbeiten Sie, seien Sie still, dann vergessen wir Sie vielleicht.
> Du gehst nach Hause und weißt schon auf der Treppe, dass du nicht still sein wirst.
?? Wie überlebst du diesen Krieg?` },
mit: { n: 'Mitgemacht', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin geldig', tuer: 'Mitmachen und davon haben.', ruf: 'Ein Posten durch die Partei, ein Dienstwagen und eine Wohnung mit fünf Zimmern, deren Besitzer „verreist“ sind.', dann: 'ruf_partei +2, geld +2, schuld +1', weiter: 'jag kg stuka auf', erbe: 'ug', t: `
@ salon | herr l homburg reicht | du r
> Die neue Wohnung hat fünf Zimmer und Stuck. An der Tür sieht man noch den hellen Fleck, wo ein anderes Namensschild war. Der Hausmeister sagt, die Leute seien verreist.`, weg: `
@ salon abend +tisch | dame ml +glas | offizier l lacht +glas | du r
> Ende August 1939 gebt ihr ein Essen in der neuen Wohnung. Jemand hat gehört, dass es in dieser Woche losgeht. Alle sehen dich an, als hättest du es ihnen eingebrockt oder müsstest sie davor bewahren.
{wenn held = hannes}offizier: Ein Mann mit Ihrem Namen kann sich aussuchen, wo er dabei ist! Jäger? Bomber? Stukas? Ich telefoniere morgen früh.
{wenn held = hannes}> Es gäbe auch die Fernaufklärer. Die schießen nicht, sie fotografieren nur. Du denkst an den hellen Fleck an der Wohnungstür.
{wenn held != hannes}offizier: Sie haben es gut. Sie bleiben hier, im Trockenen.
{wenn held != hannes}> Als alle gegangen sind, findest du beim Aufräumen hinter der Heizung ein Kinderheft. Vorn steht ein Name, derselbe wie auf dem hellen Fleck an der Tür. Du liest es ganz. Danach willst du nicht mehr hier wohnen wie vorher.
?? Was machst du jetzt?` },
},
szenen: [
{ id: 'guernica', ort: 'Guernica', art: 'fest', zeit: '1937-04-26', bei: 'condk', dann: 'wissen +2', t: `
# Montag
@ amt +tisch | oberst37 l +buch | merz37 40 | du r leder barhaupt
> Montag, 26. April 1937. In Burgos liegt eine Karte vom Baskenland auf dem Tisch. Die Front rückt auf Bilbao zu. Dazwischen liegt eine kleine Stadt, durch die sich die Basken zurückziehen werden. Sie hat eine Kirche, eine Waffenfabrik, zwei Straßen und eine Brücke.
oberst37: Straßen, Brücke, der Vorort östlich der Brücke. Da darf nichts mehr durch.
> Die Brücke ist aus Stein und fünfundzwanzig Meter lang. Dafür habt ihr rund zwanzig Junkers, Sprengbomben und kistenweise kleine Stäbe, die mit zweitausend Grad brennen. Steine brennen nicht. Das sagt aber keiner.
> Merz, dein Beobachter, sagt etwas anderes. In seinem Reiseführer steht: Montag ist dort Markt.
{wenn poplar_weiss}> Du denkst an eine Schule in London, an drei Stockwerke. Damals hieß das Ziel auch anders.
! guernica
:heim
{wenn hier.guernica_stadt | hier.guernica_bruecke | hier.guernica_frueh | hier.guernica_umkehr}-> weiter
@ luft rauch | ju52 40 30 s110 g-24 | ju52 72 44 s150 g-24 | rauch 30 100 s90
> Halb sieben am Abend. Vor euch ist schon Rauch, so breit wie die Stadt. Die Brücke liegt am Rand, unberührt. Merz liegt über dem Zielgerät und sieht nur Dächer.
?? Er fragt, ob er auslösen soll. Was sagst du?
? „Ja.“ Die anderen tun es auch. {guernica @Guernica ~egon #bordbuch, guernica_stadt, schuld +3} -> stadt
? „Jetzt schon.“ Da sind unter euch noch Felder. {guernica_frueh @Guernica #bordbuch, schuld +1, nerven +2, akte +1} -> feld
? Nichts. Du drehst um. {guernica_umkehr, nerven +2, akte +2} -> umkehr
:weiter
{wenn hier.guernica_stadt}{dann guernica @Guernica ~egon #bordbuch, schuld +3}
{wenn hier.guernica_stadt}-> stadt
{wenn hier.guernica_bruecke}{dann guernica @Guernica ~egon #bordbuch, schuld +2}
{wenn hier.guernica_bruecke}-> bruecke
{wenn hier.guernica_frueh}{dann schuld +1, nerven +2, akte +1}
{wenn hier.guernica_frueh}-> feld
{wenn hier.guernica_umkehr}{dann nerven +2, akte +2}
{wenn hier.guernica_umkehr}-> umkehr
-> nachwort
:bruch
{dann verwundet +1, nerven +2}
@ land rauch | bruch 66 66 s120 | merz37 l wunde | du mr verband
> Die Maschine liegt am Hang, auf eurer Seite der Front. Merz sitzt daneben und hält sich den Arm. Im Norden ist der Himmel rot, obwohl die Sonne im Westen untergeht.
-> weiter
:stadt
@ ruinen brand | frau 36 weit hinten | kind 44 weit hinten
> Die Stadt brennt drei Tage. In der Meldung steht „Straßen und Brücke“. Die Brücke steht noch heute.
@ messe abend +glaeser | flieger l froh +glas | merz37 ml muede | du r leder barhaupt
> Im Kasino gibt es Sekt, weil alle zurückgekommen sind. Merz trinkt nicht. Er hat den Reiseführer vor sich liegen, die Seite mit den Markttagen, und reißt sie sehr langsam heraus.
-> nachwort
:bruecke
@ bach rauch | explosion 70 74 s60 | rauch 26 100 s90 | ju52 40 24 s90 g-24
> Ihr habt auf die Brücke gezielt. Zwölf Bomben, und sie liegen links und rechts davon, im Wasser und in den Gärten. In den Gärten waren Leute, die aus der Stadt gelaufen waren. Merz schreibt: „Lage gut.“ Die Kette hinter euch zielt nicht mehr auf die Brücke. Die zielt auf den Rauch.
-> nachwort
:feld
@ huegel rauch | explosion 40 80 s70 | ju52 70 26 s100 g-24
> Deine Bomben reißen einen Hang auf. Es ändert nichts, die Stadt brennt trotzdem. Merz schreibt „Fehlwurf“ und unterstreicht es. Dann streicht er es durch, damit es aussieht wie Pech.
-> nachwort
:umkehr
@ flugplatz abend | oberst37 l zorn | ju52 54 58 s110 boden steht | du 88 leder haube
> „Motorschaden“ steht im Bordbuch. Der Wart lässt alle drei Motoren laufen, eine halbe Stunde lang. Dann sieht er dich an und schreibt auch „Motorschaden“. Die Bomben hängen noch in den Schächten, jede an ihrem Haken. Am nächsten Tag fliegen sie woandershin.
oberst37: So einen Schaden hatten Sie noch nie, Wieland.
:nachwort
= druck
# Was davon stimmt
> Am 26. April 1937 griffen deutsche und italienische Flugzeuge drei Stunden lang die Stadt Guernica an, baskisch Gernika. Am Abend warfen rund zwanzig Ju 52 der Legion Condor in Wellen Spreng- und Brandbomben. Etwa drei Viertel der Stadt wurden zerstört. Die Brücke, die Waffenfabriken und die alte Eiche, unter der die Basken ihre Rechte beschworen, blieben stehen.
> Wie viele Menschen starben, ist bis heute umstritten. Forscher aus Gernika haben über einhundertfünfzig Tote mit Namen gefunden, viele Historiker schätzen zweihundert bis dreihundert. Die baskische Regierung nannte damals 1654. Franco ließ verbreiten, die Basken hätten ihre Stadt selbst angezündet. Erst 1997 hat ein deutscher Bundespräsident, Roman Herzog, sich zur deutschen Beteiligung bekannt.
> Ob an diesem Montag Markt gehalten wurde, darüber streiten die Quellen. Dass jemand auf dem Feld ausgelöst hat oder umgekehrt ist, ist nicht belegt. Merz und der Oberst sind erfunden.
` },
{ id: 'bericht37', ort: 'Burgos', art: 'fest', zeit: '1937-04-28', bei: 'condk', wenn: 'held = hannes & (guernica | guernica_frueh | guernica_umkehr)', t: `
# Sechs Zeilen
@ amt +tisch | oberst37 l +brief | schreiber37 44 sitzt | du r leder barhaupt
> Zwei Tage nach Guernica steht es in London in der Zeitung, mit dem Namen der Stadt und mit dem Wort deutsch. Aus Berlin haben sie dreimal angerufen. Sie wollen wissen, was am Montag war. Schriftlich.
{wenn guernica_umkehr}oberst37: Das schreiben Sie, Wieland. Sie waren nicht über der Stadt. Wer nichts gesehen hat, schreibt sachlich.
{wenn !guernica_umkehr}oberst37: Das schreiben Sie, Wieland. Merz kann ich nicht nehmen. Der schreibt mir seinen Reiseführer ab.
{wenn guernica_umkehr}> Die anderen Besatzungen haben dir erzählt, was sie gesehen haben. Merz hat mitgeschrieben, auf der Rückseite einer Speisekarte.
> Man setzt dich vor die Schreibmaschine. Sechs Zeilen, sagt der Oberst, um sechs geht die Kuriermaschine. Dann schraubt er seinen Rotstift auf.
! bericht
:lesbar
@ flugplatz abend | ju52 60 58 s120 boden steht | feldwebel 24 weit +brief | du 88 leder barhaupt
> Um sechs rollt die Kuriermaschine an den Start. In der Tasche liegen sechs Zeilen, trocken wie Zwieback. In Berlin wird sie jemand abheften, der nicht merkt, was darin steht. Oder einer, der es merkt und trotzdem abheftet.
-> kopie
:glatt
@ flugplatz abend | ju52 60 58 s120 boden steht | feldwebel 24 weit +brief | du 88 leder barhaupt
> Um sechs rollt die Kuriermaschine an den Start. In der Tasche liegen sechs Zeilen, an denen keiner hängen bleibt. Wer sie in hundert Jahren liest, erfährt, dass an einem Montag im April eine Straße nicht befahrbar war.
-> kopie
:nebel
{dann luegen +1}
@ flugplatz | wart37 l nah +buch | du r leder barhaupt
> Der Satz ist nicht einmal von dir. Du hast ihn nur unterschrieben. Draußen scheint die Sonne auf Burgos, wie am Montag auf Guernica.
> Am Abend spricht dich der Mann vom Wetterdienst an. Er hat gehört, dass es Nebel gab. Er fragt, wo genau. Er würde ihn gern eintragen.
-> kopie
:fremd
{dann schuld +1}
@ amt +tisch | oberst37 l reicht +brief | schreiber37 44 sitzt | du r leder barhaupt
> Der Bericht, der nach Berlin geht, ist nicht von dir. Er ist besser getippt als deiner, und an einer Stelle steht „vorbildlich“. Unten steht dein Name, es fehlt nur der Strich darüber. Du machst den Strich. Er sieht aus wie immer.
:kopie
{dann folge durchschlag46 1946-03..1950}
{wenn hier.durchschlag_klar | hier.durchschlag_matt}@ messe abend +tisch | merz37 l nah +buch | du r leder barhaupt
{wenn hier.durchschlag_klar}> Den Durchschlag gibst du Merz. Er liest ihn, blau auf dünnem Papier, und liest ihn noch einmal. Dann schlägt er seinen Reiseführer auf und legt ihn hinein, zu den Markttagen.
{wenn hier.durchschlag_matt}> Den Durchschlag gibst du Merz. Er hält ihn gegen die Lampe. Viel steht nicht darauf. Er legt ihn trotzdem in seinen Reiseführer, zu den Markttagen.
{wenn hier.durchschlag_klar | hier.durchschlag_matt}merz37: Ein Buch, das keiner aufschlägt. Nach Burgos kommt ja jetzt kein Reisender mehr.
{wenn !hier.durchschlag_klar & !hier.durchschlag_matt}> Das Blatt Blaupapier liegt am Abend noch in der Schublade, unbenutzt. Der Schreiber macht damit seine Urlaubsscheine.
= druck
# Was davon stimmt
> Am 28. April 1937 druckte die Londoner Times den Bericht ihres Reporters George Steer. Er schrieb, dass deutsche Flugzeuge Guernica zerstört hatten. Francos Seite bestritt es. Einem englischen Reporter ließ sie ausrichten, sie habe an dem Tag wegen Nebels kein Flugzeug in der Luft gehabt. Zeugen erinnerten sich an klaren Himmel. Die Lüge, die Basken hätten ihre Stadt selbst angezündet, hielt sich in Spanien jahrzehntelang.
> Der Oberst, sein Rotstift, dieser Bericht und der Durchschlag sind erfunden.
` },
{ id: 'itziar', art: 'fest', zeit: '1937-07..1937-11', bei: 'spanien', wenn: 'guernica | guernica_frueh | guernica_umkehr | stn = rep', rolle: { lehrerin: 'neu: itziar' }, dann: 'trifft lehrerin', t: `
@ lazarett | lehrerin l nah verband traurig | du r
> In einem Lazarett [stn = rep ? in Barcelona, in dem Flüchtlinge aus dem Baskenland liegen, | bei Bilbao] triffst du eine Lehrerin. Itziar Olabarri kommt aus Guernica, der Stadt, die im April unter deutschen Bomben verbrannt ist. Sie unterrichtet dort eine Klasse, die Kleinsten.
> Jemand hat ihr gesagt, dass du Deutscher bist und dass du fliegst. Sie steht trotzdem nicht auf.
lehrerin: Sie sind Flieger. Dann wissen Sie, wie es von oben aussieht. Ich weiß es nur von unten.
@ klasse | itziar l nah | kind37 70 | kind37b 88
lehrerin: Es war Montag, die Schule war fast aus. Bei mir saßen noch die, die singen. Neun. Jeder hat eine Zahl, und jeder singt seine Zahl. Wenn einer fehlt, hört man es.
> Sie sieht auf ihre Hände, während sie redet, als läge dort eine Liste.
! montag
:eiche
@ huegel abend | glut 70 58 s110 | rauch 70 40 | itziar l nah verband
{wenn hier.spaet_}lehrerin: Oben unter der Eiche war Gras. Es war halb neun am Abend und so hell, dass man die Blätter zählen konnte.
{wenn !hier.spaet_}lehrerin: Oben unter der Eiche war Gras. Wir saßen im Gras, und unten kamen die Großen, immer drei nebeneinander. Von da oben sah es ordentlich aus.
-> danach
:bruecke
@ huegel abend | glut 30 58 s110 | rauch 30 40 | itziar r nah verband
lehrerin: Die Brücke war ganz. Kein Kratzer. Später hat mir ein Engländer von der Zeitung gesagt, wegen der Brücke seien sie gekommen. Ich habe ihn gebeten, das noch einmal zu sagen.
-> danach
:erzaehlt
@ lazarett | lehrerin l nah verband traurig | du r
> An dieser Stelle hört sie auf. Sie sieht zur Tür, als käme gleich jemand herein.
lehrerin: Von hier an weiß ich es nur aus Erzählungen. Ein Bäcker aus der Calle San Juan hat mich getragen. Er sagt, die Kinder seien hinter ihm hergegangen, in einer Reihe, und eines habe gezählt.
:danach
@ lazarett | lehrerin l nah verband traurig | du r
{wenn hier.montag_ohne | hier.montag_luecke}> Leise macht sie dir das Lied vor. Bat, bi, hiru. An manchen Stellen macht sie nur den Mund auf. Du fragst nicht, an welchen.
{wenn !hier.montag_ohne & !hier.montag_luecke}> Leise macht sie dir das Lied vor, von bat bis bederatzi, ohne eine einzige Pause. Dann sagt sie: „Neun. In der Klasse waren einunddreißig.“ Die anderen waren schon nach Hause gegangen.
lehrerin: So. Und jetzt Sie. Wie sieht es von oben aus?
?? Sie hält deinen Blick fest. Was tust du?
? Es ihr sagen, so genau du kannst. {itziar.bez +1, itziar.weiss = 1, folge itziar_brief 1946..1950}
?> Sie hört zu, bis du fertig bist. „Von unten war es ein Montag“, sagt sie dann. „Es war Markt.“
{wenn stn != rep}? „Ich war nicht dort.“ {itziar.weiss = 0, schuld +1}
?> Sie nickt langsam. „Nein“, sagt sie. „Von euch war niemand dort.“
{wenn stn = rep}? „Ich war nicht dort. Ich fliege gegen die, die es waren.“ {itziar.weiss = 0}
?> „Dann kennen Sie sie“, sagt sie. Du überlegst, wie viele von ihnen dir einmal ein Bier bezahlt haben.
? Aufstehen und gehen. {nerven +1}
?> An der Tür hörst du, wie sie zu zählen anfängt. Sie zählt auf Baskisch und fängt immer wieder bei eins an.
= druck
# Was davon stimmt
> Am 26. April 1937 läuteten in Guernica gegen zwanzig nach vier die Glocken von Andra Mari. Zuerst kam ein einzelnes Flugzeug, dann Welle auf Welle bis gegen halb acht. Nach einer Pause am frühen Abend kamen die Ju 52. Jäger und Tiefflieger schossen auf Menschen, die aus der Stadt liefen.
> Die Stadt hatte Unterstände. Der größte, in der Calle Santa María, bestand aus Sandsäcken auf Holzbalken. Er stürzte nach Treffern zum Teil ein. Wie viele dort starben, ist nicht sicher. Die Brücke nach Rentería, das Haus der Versammlung und die Eiche blieben stehen.
> Itziar Olabarri, ihre neun Sänger und ihr Weg sind erfunden, die Straßen haben wir enger zusammengerückt. Dass Jäger Menschen unter Bäumen nicht sahen, ist eine Regel dieses Spiels, kein Zeugnis.
` },
{ id: 'erwin36', ort: 'Berlin', art: 'folge', zeit: '1936-07..1937-03', wenn: 'erwin_geholt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube abend | erwin36 l nah | koffer 50 94 s60 | du r pullover barhaupt
> Ein Mann um die dreißig steht vor der Tür, mit einem Pappkoffer. Über dem Arm trägt er eine alte Fliegerjacke. [willi_geholt ? Es ist deine. | Es ist die von Willi, und Willi hatte sie nie bezahlt.]
erwin36: Lemke, Erwin. Bis hundert, wissen Sie noch? Von Willi soll ich Ihnen die Jacke bringen. Da, wo ich hinfahre, ist es warm.
> Er sagt nicht, wohin. In den Zeitungen steht seit dem Sommer jeden Tag etwas über Spanien. Es ist nicht erlaubt, dorthin zu fahren, jedenfalls nicht auf seiner Seite.
{wenn erwin_binde}> Er nimmt die Mütze ab. Im Futter steckt ein Stück roter Stoff, so klein gefaltet, dass es jeder für einen Flicken hält. „Der Hauptmann hat sie gefühlt“, sagt er. „Ich denke jeden Tag darüber nach.“
?? Sein Zug nach Paris geht um zehn, und ihm fehlen vierzig Mark. Was tust du?
? Ihm das Geld geben. {geld -1, ruf_grund +1, akte +1}
?> Er schreibt dir einen Schuldschein. Im Februar kommt eine Karte ohne Absender, mit einer Zeichnung darauf: eine Hand, die bis fünf zählt.
? Ihm die Jacke zurückgeben. „Nachts ist es dort kalt.“ {nerven -1}
?> Er zieht sie an, noch im Treppenhaus. Von hinten sieht er aus wie jemand, der du einmal warst.
? Ihm sagen, dass du davon nichts wissen willst. {schuld +1}
?> „Verstehe“, sagt er und meint es auch so. Er hängt die Jacke an die Klinke. Du findest sie erst am Morgen.
` },
{ id: 'willi_madrid', zeit: '1936-11..1937-12', bei: 'rep', wenn: 'willi.lebt & willi.weg = rot', gew: 2, t: `
@ graben | willi l lacht +gewehr | du r leder
> Willi liegt mit dem Thälmann-Bataillon am Manzanares. Er hat einen Zahn weniger und lacht deshalb mit der Hand vor dem Mund.
willi: Du oben, ich unten. Wie auf dem Rummel.
?? Morgen früh musst du zurück auf den Platz und er in den Graben. Was gibst du ihm?
? [knopf ? Den Messingknopf von 1914. | Einen Knopf von deiner Jacke.] Er soll ihn dir nach dem Krieg wiederbringen. {willi_madrid, willi.bez +2, willi.knopf = 1}
?> Er befestigt ihn mit Draht an seiner Mütze. „Rückgabe nach dem Sieg“, sagt er. Wessen Sieg, sagt er nicht.
? Deine Zigaretten. Und du bleibst bis zum Morgen. {willi_madrid, willi.bez +2}
?> Gegen vier schläft er mitten im Satz ein. Du rauchst die letzte allein und passt auf sein Gewehr auf.
` },
{ id: 'fracht36', ort: 'Tetuan', art: 'fest', zeit: '1936-08-10..1936-08-28', bei: 'lbr', wenn: 'held = hannes', t: `
# Die Fracht betet
@ flugplatz | kruse36 l nah +koffer | ju52 54 58 s110 boden steht | du 88 leder barhaupt
> Tetuan in Spanisch-Marokko, August 1936. Auf deinem Fahrschein steht „Erholungsreise“. Kruse, dein Bordwart, trägt einen hellen Anzug und einen Strohhut, damit er wie ein Tourist aussieht. Er ist der einzige Tourist auf dem Platz mit Motoröl unter den Fingernägeln.
> General Franco hat seine besten Soldaten hier in Marokko, und er bekommt sie nicht nach Spanien. Die Kriegsschiffe in der Meerenge halten zur Republik. Also sollt ihr die Soldaten darüber hinwegfliegen. In eine Ju 52 passen siebzehn Fahrgäste. Kruse hat die Sitze ausgebaut.
kruse36: Vierzig, wenn keiner tief Luft holt. Der Platzchef hat gefragt, wer das verantwortet. Ich habe gesagt: Das sind Touristen.
@ kabine | hamido36 l sitzt angst | regular36 ml sitzt zu | regular36b mr sitzt angst +gewehr | du r leder barhaupt
> Sie sitzen auf dem Blech, das Gewehr zwischen den Knien. Keiner von ihnen war je in einem Flugzeug. Neben der Tür hockt ein Junge, dem der Fes zu groß ist. Er hält sich an deinem Hosenbein fest und merkt es nicht.
! tetuan
:heim
@ flugplatz | hamido36 24 weit hinten | regular36 34 weit | ju52 60 58 s100 boden steht | du 90 leder barhaupt
> Jerez de la Frontera, ein Stoppelfeld mit einem Windsack. Die Männer steigen aus und stellen die Füße hin, als wäre der Boden neu. Einige bücken sich und fassen ihn an.
{wenn hier.tetuan_tief}> Kruse kratzt mit dem Fingernagel Salz von der Frontscheibe, kostet und nickt. Zwei Handbreit tiefer, sagt er, und ihr hättet Fische mitgebracht.
{wenn hier.tetuan_hoch}> Hinten liegen die Decken, alle gefaltet, Kante auf Kante. In zweitausendfünfhundert Metern hatten sie sich je vier eine geteilt.
> Ein spanischer Hauptmann zählt die Köpfe und macht Striche. Er kommt auf neununddreißig.
-> junge
:not
@ land | ju52 58 60 s110 boden steht | regular36 36 weit | kruse36 l zorn | du 88 leder barhaupt
{wenn hier.tetuan_zurueck}> Du bist umgekehrt. Der Hauptmann mit der Liste sagt kein Wort. Er zeigt auf die nächste Maschine, und die vierzig steigen um. Am Nachmittag fliegst du doch, und diesmal kommt ihr an.
{wenn !hier.tetuan_zurueck}> Ihr steht in einem Olivenhain. Drei Motoren, zwei Räder, vierzig Mann, alles noch da. Bis zum Flugplatz sind es elf Kilometer, und die Männer gehen sie lieber zu Fuß.
> Drüben zählt ein spanischer Hauptmann die Köpfe und macht Striche. Er kommt auf neununddreißig.
-> junge
:bruch
{dann verwundet +1, nerven +2}
@ land rauch | bruch 66 66 s120 | regular36 24 weit traurig | kruse36 ml wunde | du mr verband
> Ihr wart zu schwer, und das Feld war zu kurz. Vor dem Wrack setzen sich die Männer in eine Reihe, weil es ihnen jemand befohlen hat. Der Hauptmann zählt die, die sitzen, und dann die, die liegen. Einer fehlt ihm.
:junge
kruse36: Einer zu wenig? Unterwegs kann ja schlecht einer ausgestiegen sein.
@ kabine | hamido36 l nah sitzt angst | du r leder barhaupt
> Kruse sieht im Heck nach. Unter der Plane mit den Bremsklötzen schaut ein Schuh hervor. Es ist der Junge von der Tür. Er heißt Hamido, und wenn er sechzehn ist, dann seit gestern. Sein Gewehr hat er neben sich gelegt, ganz ordentlich, wie man etwas zurückgibt.
hamido36: Raïs. Zurück. Bitte.
> Er hat sich die Worte unterwegs von Kruse geholt. Draußen ruft der Hauptmann, ob noch einer in der Maschine ist. Wer hier davonläuft, wird erschossen, das hat er vor dem Abflug allen vierzig vorgelesen.
?? Der Hauptmann wartet auf Antwort. Was rufst du hinaus?
? „Leer!“ Der Junge bleibt unter der Plane und fliegt mit zurück. {hamido_zurueck, nerven -1, akte +1} -> nachwort
?> In Tetuan springt er hinaus, bevor du stehst, und läuft über den Platz, ohne sich umzusehen. Sein Gewehr legt Kruse bei der nächsten Fuhre dazu. Vierzig Mann und einundvierzig Gewehre, das fällt keinem auf.
? „Einer noch!“ {hamido_raus, schuld +1} -> nachwort
?> Der Junge steht auf und setzt den Fes gerade. Er sagt danke, weil man ihm das so beigebracht hat. Dann läuft er den anderen nach, sehr schnell, damit es aussieht, als wäre er nur langsam gewesen.
:nachwort
= druck
# Was davon stimmt
> Von Ende Juli bis Oktober 1936 brachten deutsche und italienische Flugzeuge über dreizehntausend Soldaten Francos von Marokko nach Spanien. Es war die erste große Luftbrücke der Geschichte. In eine Ju 52 für siebzehn Fahrgäste kamen bis zu vierzig Mann. Der Einsatz war geheim, die Deutschen reisten als Zivilisten ein.
> In Francos Armee kämpften viele Tausend Marokkaner, die meisten aus armen Dörfern. Dieser Flug, Kruse und Hamido sind erfunden.
` },
{ id: 'rueckfracht', ort: 'Über der Meerenge', art: 'fest', zeit: '1937-11-10..1937-12-05', bei: 'lbr', wenn: 'held = hannes & (hamido_raus | hamido_zurueck)', t: `
# Rückfracht
@ kabine | regular36 20 weit liegt verband | regular36b 40 weit liegt verband zu | kruse36 ml | du r leder barhaupt
> Im November 1937 fliegst du dieselbe Strecke mit derselben Maschine, aber andersherum. Kruse hat die Sitze nie wieder eingebaut. Jetzt hängen dort Tragen, in drei Lagen übereinander.
kruse36: Hin waren es vierzig, stehend. Zurück sind es zwölf, liegend. Ich rechne immer noch.
{wenn hamido_raus}@ kabine | hamido37 l nah liegt verband | du r leder barhaupt
{wenn hamido_raus}> Auf der Trage neben der Tür liegt Hamido. Er ist siebzehn und sieht aus wie jemand, der nie sechzehn war. Unter der Decke ist links weniger als rechts. Voriges Jahr hat über dem Meer der ganze Rumpf gebetet. Heute betet keiner.
{wenn hamido_raus}hamido37: Einer noch. Das hast du gerufen. Ich habe es mir gemerkt. Was heißt das, einer noch?
{wenn hamido_zurueck}@ strasse | hamido37z l nah angst | du mr leder barhaupt | alter_ 82 weit
{wenn hamido_zurueck}> Am Tor von Tetuan verkauft ein Junge Orangen. Er erkennt dich sofort und gibt dir eine, aber er sieht an dir vorbei, auf die Tragen, auf jede einzeln.
{wenn hamido_zurueck}> Einer, der Spanisch kann, übersetzt es dir. Als Hamido damals nicht drüben ankam, sind sie in sein Dorf gefahren. Vierzig hatte man bestellt. Also haben sie seinen Bruder mitgenommen.
{wenn hamido_zurueck}hamido37z: Ist er dabei? Er ist kleiner als ich.
{wenn hamido_raus}?? Er wartet auf seine Übersetzung. Was sagst du ihm?
{wenn hamido_zurueck}?? Sein Bruder ist nicht dabei. Du weißt nicht einmal, ob du ihn geflogen hast. Was sagst du?
{wenn hamido_raus}? „Das heißt: Ich hätte den Mund halten sollen.“ {schuld -1, nerven +1}
?> Er denkt eine Weile darüber nach. „Das ist viel für zwei Wörter“, sagt er. Dann bittet er dich um Wasser, und du hältst ihm den Becher bis Tetuan.
{wenn hamido_raus}? „Das sagt man, wenn man zählt.“ {schuld +1}
?> „Ja“, sagt er. „Drüben haben sie auch jeden Morgen gezählt.“ Auf der Ladeliste steht er als Nummer acht.
{wenn hamido_zurueck}? „Ich habe sie alle geflogen. Ihn auch.“ {schuld +1, nerven +1}
?> Der Übersetzer zögert, bevor er es sagt. Hamido nimmt dir die Orange wieder aus der Hand, schält sie und gibt dir die Hälfte zurück.
{wenn hamido_zurueck}? „Er kommt bestimmt mit der nächsten.“ {schuld +1}
?> Er nickt und setzt sich ans Tor, mit dem Gesicht zum Platz. Kruse sagt, da habe er gestern auch schon gesessen.
` },
{ id: 'zivil37', ort: 'Hinter Ávila', art: 'fest', zeit: '1937-01-10..1937-01-24', bei: 'condj', wenn: 'held = hannes', t: `
# Zivilkleidung
@ zelt | brandt37 l nah lacht +brief | du r leder haube
> Januar 1937, ein Feldplatz hinter Ávila, elfhundert Meter hoch. Zwischen zwei Zelten hängen sechs dunkle Anzüge auf der Leine. Damit seid ihr eingereist. Wer fällt, fährt in seinem wieder nach Hause.
> Leutnant Brandt ist dreiundzwanzig und kommt aus Rostock. Seine Mutter glaubt, er sei auf einem Lehrgang an der Ostsee. Jeden Sonntag schreibt er ihr das Wetter von Rügen, das er sich ausdenkt.
brandt37 (froh): Heute hat es dort geschneit. Ich bin beim Schlittern hingefallen. Sie macht sich gern ein wenig Sorgen, das hält sie jung.
> Ihr fliegt die Heinkel 51. Auf den Paraden zu Hause war sie der Stolz der Luftwaffe. Drüben fliegen sie die Polikarpow aus Moskau, klein und dick wie eine Hummel. Sie ist schneller, sie dreht enger, und sie hat vier Maschinengewehre statt zwei.
! zivil
:heim
{wenn hier.zivil_allein}@ flugplatz schnee | feldwebel l traurig | du mr leder haube muede
{wenn hier.zivil_allein}> Du stellst die Maschine neben eine leere Stelle im Schnee, mit zwei Radspuren, die hinausführen. Der Wart hat schon den Anzug von der Leine genommen. Er weiß nicht, ob er ihn bügeln soll.
{wenn !hier.zivil_allein}@ flugplatz schnee | brandt37 l lacht | he51 52 60 s80 boden steht | du 86 leder haube
{wenn !hier.zivil_allein}> Brandt klettert heraus und zählt die Löcher in seiner Tragfläche. Bei zwanzig hört er auf und fragt, ob jemand Tee hat. Seine Hand wackelt so, dass du ihm die Tasse hältst.
-> brief
:not
@ land schnee | he51 52 62 s80 boden steht | bauer l | du 86 leder haube
> Du bist auf der richtigen Seite heruntergekommen, zwischen Steinen und Schafen. Ein Hirte bringt dir Brot und fragt, von welcher Armee du bist. Du sagst, von keiner, du seist im Urlaub. Er lacht, bis er husten muss. Am Abend bist du zurück auf dem Platz.
-> brief
:bruch
{dann verwundet +1, nerven +2}
@ lazarett | schwester l | du r verband
> Zwei Wochen liegst du in einem Kloster, das jetzt ein Lazarett ist. Auf deiner Karte steht unter Beruf „Handelsvertreter“. Dann darfst du zurück auf den Platz.
-> brief
:gefangen
{dann nerven +2, akte +1}
@ dorf | partisan l +gewehr | bauer ml +gewehr | du mr leder barhaupt
> Ein Bauer nimmt dir die Armbanduhr ab. Dann bringt er dir einen Stuhl. In Madrid fragen sie dich drei Tage lang, was du bist. „Tourist“, sagst du. Nach elf Wochen tauschen sie dich auf einer Brücke gegen einen Russen, der auch ein Tourist ist.
:brief
{wenn hier.zivil_allein}@ messe +tisch | offizier l +brief | du mr leder barhaupt
{wenn hier.zivil_allein}> Der Staffelkapitän legt dir einen Bogen hin. Die Worte sind vorgedruckt, man setzt nur den Namen ein: „verunglückt bei einer Übung über der Ostsee“. Weil du neben ihm geflogen bist, sollst du etwas Persönliches darunterschreiben.
{wenn hier.zivil_allein}offizier: Kein Wort von Spanien. Seine Mutter ist stolz auf ihn. Das soll sie bleiben.
{wenn !hier.zivil_allein}@ zelt abend | brandt37 l nah ernst +brief | du r leder barhaupt
{wenn !hier.zivil_allein}> Am Abend sitzt Brandt auf seiner Kiste und schreibt vom Wetter auf Rügen. Dann legt er den Stift hin.
{wenn !hier.zivil_allein}brandt37: Ich habe den Vordruck gesehen. Wenn einer fällt, steht darauf: verunglückt bei einer Übung über der Ostsee. Würden Sie ihr sagen, wo ich wirklich war?
{wenn hier.zivil_allein}?? Seine Mutter wird diesen Brief aufheben, solange sie lebt. Was schreibst du?
{wenn !hier.zivil_allein}?? Er hält dir die Adresse hin. Was antwortest du?
{wenn hier.zivil_allein}? Dass er am Schluss noch von Rügen gesprochen hat. {brandt_luege, schuld +1, folge parade39 1939-06-06} -> nachwort
?> Du schreibst fünf Sätze. Es ist der beste Brief deines Lebens, und bis auf die Unterschrift stimmt nichts davon.
{wenn hier.zivil_allein}? Dasselbe. Aber in den Umschlag schiebst du eine spanische Münze. {brandt_muenze, akte +1, folge parade39 1939-06-06} -> nachwort
?> Zehn Céntimos, abgegriffen. Auf der Rückseite ist ein Löwe, den hier alle für einen Hund halten. Der Zensor liest nur, was geschrieben ist.
{wenn !hier.zivil_allein}? „Ja. Ich fahre hin.“ {brandt_versprochen, folge parade39 1939-06-06} -> nachwort
?> Er gibt dir einen Zettel mit der Straße in Rostock, dritter Stock links, und zweimal klingeln. Brandt bleibt, als du nach Hause fährst. Im September 1938 fällt er am Ebro.
{wenn !hier.zivil_allein}? „Reden Sie nicht solches Zeug.“ {brandt_abgelehnt, folge parade39 1939-06-06} -> nachwort
?> „Stimmt“, sagt er und nimmt den Stift wieder auf. Auf Rügen lässt er an diesem Abend die Sonne scheinen. Brandt bleibt, als du nach Hause fährst. Im September 1938 fällt er am Ebro.
:nachwort
= druck
# Was davon stimmt
> Die Legion Condor kämpfte seit November 1936 für Franco, und die Reichsregierung stritt es ab. Die Männer reisten in Zivil. Die Heinkel 51 war den sowjetischen Polikarpow I-15 unterlegen und wurde bald nur noch gegen Ziele am Boden eingesetzt. Erst mit der Messerschmitt 109 änderte sich das im Frühjahr 1937.
> Leutnant Brandt, seine Mutter, der Vordruck und dieser Kampf sind erfunden.
` },
{ id: 'parade39', ort: 'Berlin', art: 'folge', zeit: '1939-06-06', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Die Tafeln
@ strasse fahne | menge 40 60 s70 | soldat 24 weit | soldat 34 weit | du r schirm
> Dienstag, der 6. Juni 1939. Auf einmal seid ihr dort gewesen. Die Legion Condor marschiert durch das Brandenburger Tor, mit Musik, und was ihr drei Jahre lang nicht sagen durftet, steht heute auf jeder Titelseite. Du hast einen Platz auf der Tribüne bekommen und einen Orden, den man jetzt sehen darf.
@ strasse fahne | namentafeln 54 76 s110 | mutter39 l nah traurig | du 90 schirm
> Im Lustgarten stehen Hitlerjungen in langen Reihen. Jeder hält eine Tafel an einem Stock, auf jeder steht der Name eines Gefallenen. Neben dir ist eine Frau aus der Menge nach vorn gekommen. Sie liest die Tafeln, eine nach der anderen, wie man Klingelschilder liest. In der dritten Reihe bleibt sie stehen. Auf der Tafel steht BRANDT.
{wenn brandt_luege}mutter39: Ostsee, hat man mir geschrieben. Und am Schluss hat er von Rügen gesprochen. Ein Herr Wieland war so freundlich.
{wenn brandt_muenze}> Sie macht die Hand auf. Darin liegt eine abgegriffene Münze mit einem Löwen.
{wenn brandt_muenze}mutter39: Die lag im Umschlag. Ich war damit bei einem Münzhändler in Rostock. Seit zwei Jahren weiß ich, wo er war. Ich weiß nur nicht, wem ich dafür danken soll.
{wenn brandt_versprochen}mutter39: Ostsee, hat man mir im September geschrieben. Bei einer Übung.
{wenn brandt_versprochen}> In deiner Brieftasche steckt noch der Zettel. Rostock, dritter Stock links, zweimal klingeln. Du hast es ihm versprochen. Dreimal hast du eine Fahrkarte gekauft.
{wenn brandt_abgelehnt}mutter39: Ostsee, hat man mir im September geschrieben. Bei einer Übung. Und jetzt hält ein Junge ihn an einem Stock.
> Vorn am Pult spricht einer von Heldentum. Der Junge mit der Tafel ist vielleicht vierzehn. Ihm werden die Arme schwer, und der Name fängt an zu wackeln.
?? Sie weiß nicht, wer neben ihr steht. Was tust du?
? Dich vorstellen und ihr alles erzählen, auch das Wetter auf Rügen. {brandt_gesagt, schuld -1, nerven +1}
?> Ihr sitzt bis zum Abend auf einer Bank im Tiergarten. Beim Schlittern muss sie lachen. „Er ist nie hingefallen“, sagt sie. „Er konnte das schon mit vier.“
? Dem Jungen die Tafel abnehmen und sie gerade halten, bis es vorbei ist. {nerven +1, ruf_truppe +1}
?> Es dauert noch vierzig Minuten. Sie stellt sich neben dich und legt die Hand an den Stock, unter deine. Gesagt hast du nichts. Am Abend wünschst du dir, sie hätte gefragt.
? Zurück auf die Tribüne gehen. {schuld +2}
?> Von oben sind die Tafeln so klein, dass man die Namen nicht lesen kann. Es sind etwa dreihundert. Man sieht, dass sie sehr gerade stehen.
= druck
# Was davon stimmt
> Am 6. Juni 1939 zog die Legion Condor in Berlin ein, bis dahin hatte das Reich den Einsatz abgestritten. Bei der Feier im Lustgarten hielten Hitlerjungen Schilder mit den Namen der Gefallenen. Frau Brandt und ihr Sohn sind erfunden.
` },
{ id: 'seite350', ort: 'Madrid', art: 'fest', zeit: '1936-11-20..1936-11-23', bei: 'rep', wenn: 'held = hannes', t: `
# Seite 350
@ ruinen rauch | ivan36 l nah | du r nah leder barhaupt
> Madrid, die Universitätsstadt. Seit einer Woche wird hier um einzelne Häuser gekämpft und in den Häusern um einzelne Stockwerke. In der Klinik sitzen Francos Leute. Ein paar Hundert Schritte weiter, in der Philosophischen Fakultät, sitzen eure.
ivan36: Von oben ist alles Dach. Dach, Dach, Dach. Gestern wir haben geschossen auf eigenes.
> Jemand muss dort hinauf und aus weißen Tüchern einen Pfeil legen, der auf die Klinik zeigt. Jemand, der weiß, was ein Flieger sieht. Iwan darf nicht, ihn gibt es offiziell nicht.
ivan36: Dich gibt es auch nicht. Aber du bist besser verboten.
?? In der Fakultät wird geschossen, und du bist Flieger, kein Infanterist. Gehst du hin?
? „Gib mir die Laken. Um zehn liegt der Pfeil.“ -> gehen
? „Nein. Ich kann fliegen, alles andere kann ich nicht.“ {madrid_lehrer, schuld +1} -> nein
:gehen
@ bibliothek rauch | cath36 l nah +buch | schorsch36 70 weit hinten hebt | du r nah leder barhaupt
> Um halb acht kriechst du durch einen Heizungskeller hinauf. Drei Bettlaken hast du um den Bauch gewickelt, sie riechen nach Krankenhaus. Oben liegt der Lesesaal. Vor jedem Fenster steht jemand und baut eine Mauer.
> Sie haben keine Sandsäcke. Sie haben eine Bibliothek.
{wenn erwin_geholt}erwin36: Hollmann? Nee. Wieland! Na, heute zähle ich mal für Sie.
{wenn willi.da & willi.weg = rot & !erwin_geholt}willi: Hannes! Mach die Tür zu, es zieht. Ach so. Es gibt keine mehr.
cath36: Bitte leise. Es ist ein Lesesaal.
! seite350
:dach
{dann madrid_dach, ruf_grund +2, wissen +1}
@ luft rauch | doppel 46 34 s120 | doppel 76 22 s70 | doppel 22 20 s60
> Sie kommen zu dritt über den Park und wackeln mit den Flächen. Sie haben den Pfeil gesehen. Dann nehmen sie sich die Klinik vor, so tief, dass du Iwans Gesicht erkennst. Er lacht. Er ist geheim und winkt.
@ bibliothek rauch | cath36 l nah lacht +buch | du r nah leder barhaupt
> Die Klinik fällt an diesem Tag nicht. Sie fällt auch im Winter nicht. Die Front bleibt genau hier stehen, zwischen zwei Instituten, bis zum Ende des Krieges.
-> buch
:spaet
{dann madrid_dach, nerven -2, schuld +1}
@ luft rauch | doppel 46 34 s120 | doppel 76 22 s70
> Sie kommen zu dritt über den Park, und sie sehen ein Dach mit einem Mann darauf und keinem Pfeil. Sie tun, was du an ihrer Stelle auch getan hättest.
> Als sie zum dritten Mal anfliegen, zieht der Vorderste plötzlich hoch. Er hat die Laken gesehen. Du liegst hinter einem Schornstein und hältst die Hände über den Kopf, als ob das etwas hülfe.
@ flugplatz abend | ivan36 l nah traurig | du r nah leder barhaupt
ivan36: Ich habe dich gesehen, durch das Visier. Kleine Jacke, sehr schnell. Ich dachte: Dieser Faschist kriecht wie Hannes.
> Er lacht nicht. Er gibt dir seine Schokolade, die ganze Tafel, und geht schlafen, ohne die Stiefel auszuziehen.
-> buch
:verwundet
{dann nerven -2}
@ lazarett | arzt36 l nah | du r nah liegt verband
> Sie schieben dich auf dem Wagen hinaus, mit dem sonst die Bücher aus dem Magazin geholt werden. Er quietscht. Ein Schild daran bittet um Ruhe.
arzt36: Glatter Durchschuss. Bei Ihnen hat etwas gebremst. Was war das?
held: Hegel.
> Der Arzt schreibt es auf. Auf das Dach ist Cathcart gegangen. Iwan sagt, der Pfeil war tadellos, nur habe der Engländer mit Ziegeln noch etwas danebengeschrieben. Aus dreihundert Metern Höhe hieß es: „Please“.
:buch
@ bibliothek abend | cath36 l nah +buch | du r nah leder barhaupt
> Am Abend sammelt Cathcart Geschosse ein. Er zieht sie mit einer Pinzette aus den Bänden und schreibt auf, auf welcher Seite sie stehen geblieben sind.
cath36: Es ist sehr merkwürdig. Seite 350. Immer etwa Seite 350. Egal, wer es geschrieben hat.
held: Bei mir war es Seite §seite.
cath36: Dann haben Sie einen schlecht gebundenen Kant erwischt.
> Er steckt das Buch in seinen Rucksack. Wenn das hier vorbei ist, sagt er, bringt er es zurück.
{wenn leihschein_echt}{dann akte +1, folge leihschein39 1939-04..1939-08, folge mahnung54 1954-03..1954-10}
{wenn !leihschein_echt}{dann folge mahnung54 1954-03..1954-10}
-> ende_
:nein
@ luft rauch | doppel 46 34 s120 | rauch 78 78
> Es geht ein Zeichenlehrer aus Valencia. Um zehn liegt auf dem Dach ein Pfeil, sehr ordentlich, mit sauberer Spitze. Ihr trefft die Klinik. Beim Abdrehen siehst du, dass neben dem Pfeil einer liegt, der nicht aufsteht.
ivan36: Guter Pfeil.
> Das ist alles, was jemals darüber gesagt wird.
:ende_
= druck
# Was davon stimmt
> Ab dem 15. November 1936 wurde in der Madrider Universitätsstadt um einzelne Räume und Treppenhäuser gekämpft. In der Philosophischen Fakultät lagen die Internationalen Brigaden. Freiwillige bauten dort Brustwehren aus den Büchern der Bibliothek. Der Brite John Sommerfield schrieb, die Bände über indische Metaphysik und deutsche Philosophie seien völlig kugelsicher gewesen.
> Dass die Kugeln immer bis Seite 350 kamen, wird bis heute erzählt. Belegt ist es nicht. Die Front blieb dort bis zum März 1939 stehen.
> Cathcart, Marcel, die Leihscheine, der Pfeil aus Laken und Hannes’ Weg auf das Dach sind erfunden.
` },
{ id: 'leihschein39', ort: 'Berlin', art: 'folge', bei: 'haft', zeit: '1939-04..1939-08', wenn: 'stn = lg39 & held = hannes', t: `
# Zweck: Fenster
@ amt +schreibtisch | beamter l nah +brief | du r nah
> Du wirst aus der Baracke geholt und in ein Zimmer mit Teppich gestellt. Seit März gehört Madrid Franco, und Franco schickt Berlin, was er in den Kellern findet. Vor dem Beamten liegt ein Zettel, klein, gelb, sauber abgeheftet.
beamter: Universidad Central, Biblioteca. Wieland, Hannes, Berlin-Treptow. Ist das Ihre Schrift?
> Es ist deine Schrift. Titel: Kant. Datum: November 1936. Zweck: Fenster.
beamter: Fenster. Was ist das für ein Deckwort?
?? Er hat den Bleistift schon angesetzt. Was sagst du ihm?
? „Kein Deckwort. Kant hilft gegen Zugluft.“ {zugluft, nerven -1} -> zugluft
? „Das ist nicht meine Schrift.“ {nerven -2} -> schrift
? Nichts. {akte +1, nerven -1} -> nichts
:zugluft
> Er schreibt es Wort für Wort auf. Drei Wochen später holt dich ein anderer Beamter in dasselbe Zimmer. Er ist müde und hat eine sehr lange Liste.
beamter: Wer ist Zugluft?
-> ende
:schrift
> Er lässt dich das Wort „Fenster“ zwanzigmal schreiben. Du schreibst es, wie deine Mutter schreibt, mit einem Schwung im F. Bei neunzehn Fenstern gelingt es dir. Das zwanzigste ist deins. Er zählt nicht nach.
-> ende
:nichts
> Er wartet eine Minute lang, dann schreibt er: „Verweigert Auskunft über Fenster.“ Der Zettel kommt in eine Mappe, die Mappe in einen Schrank. In diesem Haus geht nichts verloren, außer Menschen.
` },
{ id: 'drei_motoren', ort: 'Madrid', art: 'fest', zeit: '1936-11-12..1936-11-16', bei: 'rep', wenn: 'held = hannes', t: `
# Drei Motoren
@ flugplatz | ivan36 l nah lacht | doppel 54 60 s80 boden steht | du 88 leder haube
> November 1936, ein Acker im Osten von Madrid. Franco steht am Stadtrand. Du fliegst eine Polikarpow I-15, die hier alle „Chato“ nennen, Stupsnase. Sie hat vier Maschinengewehre und russische Anzeigen. Der Rottenführer heißt Iwan. Alle Russen heißen hier Iwan, das ist ein Befehl.
ivan36: Name ist geheim. Frau ist geheim. Kind ist auch geheim. Aber sehr schön, das Kind.
@ strasse | kind l zeigt | maedchen ml | du r leder
> In Madrid haben die Kinder gelernt, am Klang zu hören, was kommt. Drei Motoren heißt: in den Keller. Ein Motor heißt: Fenster auf und winken. Der eine Motor, das seid ihr.
> Die mit den drei Motoren sind Junkers 52. Du hast auf ihnen Fahrgäste nach Königsberg geflogen. Jetzt haben sie Bombenschächte.
! manzanares
:heim
@ strasse | menge 40 62 s70 | kind l lacht | du r leder barhaupt
{wenn hier.manz_weg}> Als du am Nachmittag in die Stadt kommst, küsst dich eine alte Frau auf beide Wangen und schenkt dir ein halbes Brot. Sie hat seit drei Tagen nichts anderes gehabt.
{wenn !hier.manz_weg}> In der Stadt brennen zwei Häuser am Markt. Eine alte Frau sieht deine Lederjacke, kommt über die Straße und klopft dir auf die Brust, nicht sehr fest. Dann geht sie weiter Wasser holen.
-> foto
:not
@ land | doppel 52 62 s80 boden steht | bauer l lacht | du 86 leder haube
> Du stehst in einem Weinberg vor der Stadt. Drei Männer mit Heugabeln kommen auf dich zu, und erst als sie den roten Streifen am Rumpf sehen, legen sie die Gabeln hin. Einer hat Wein dabei. Es ist sein Weinberg.
-> foto
:bruch
{dann verwundet +1, nerven +2}
@ lazarett | schwester l | du r verband
> Im Hotel Palace liegen jetzt Verwundete unter Kronleuchtern. Neben dir hängt noch das Schild, dass man um Ruhe nach 22 Uhr bittet. Am dritten Tag brauchen sie das Bett für einen, dem es schlechter geht, und du humpelst hinaus.
-> foto
:gefangen
{dann akte +3, nerven +2, nach lg}
@ amt +schreibtisch | kriminaler l +brief | offizier ml | du mr leder barhaupt
> Du bist auf der falschen Seite heruntergekommen. Ein spanischer Hauptmann blättert in deinem Pass und telefoniert. Am nächsten Tag kommen zwei Herren in Hüten. Sie sprechen Berlinerisch.
kriminaler: Herr Wieland. Wir haben Sie schon vermisst.
> Sie fliegen dich in einer Ju 52 nach Hause. Du kennst die Maschine. Der Platz am Fenster, Reihe zwei, hat immer schon geklappert.
-> nachwort
:foto
@ amt nacht +tisch | stab36 l nah +brief | du r leder barhaupt
> Am Abend kommt ein Mann vom Stab mit einem Umschlag. Berlin behauptet vor aller Welt, in Spanien gebe es keinen einzigen deutschen Flieger. In einem Wrack hat man einen Film gefunden. Auf einem Bild stehen sechs Männer vor einer Junkers und essen Melone.
{wenn hier.manz_lueders}> Der zweite von links trägt ein weißes Halstuch. Du hast es heute früh gesehen, von vorn, auf fünfzig Meter.
{wenn !hier.manz_lueders}> Der zweite von links trägt ein weißes Halstuch. Du kennst nur einen, der im Sommer eins trägt.
> Es ist Lüders, Lufthansa, Berlin–Königsberg, Sommer 1928. Er hat dir einmal zwanzig Mark geliehen, und du hast sie ihm nie zurückgegeben.
stab36: Ein Name genügt uns. Den legen wir in Genf auf den Tisch, beim Völkerbund. Dann müssen sie lügen, und alle sehen zu.
?? Lüders hat in Berlin eine Frau und zwei Kinder. Was sagst du dem Mann vom Stab?
? „Der zweite von links heißt Günther Lüders.“ {lueders_genannt #foto, wissen +1, ruf_presse +1, akte +1, folge lueders46 1946-03..1949} -> nachwort
?> Er schreibt es auf die Rückseite. In Genf liegt das Bild eine Woche lang auf einem Tisch, zwischen anderen Bildern. Berlin erklärt, der Herr sei verreist, und das Halstuch beweise es.
? „Keinen. Ich kenne keinen.“ {lueders_verschwiegen, schuld +1, folge lueders46 1946-03..1949} -> nachwort
?> Er sieht dich an, dann noch einmal das Bild. „Melone im November?“, fragt er. „Das Bild ist vom August“, sagst du, und erst danach merkst du, dass du das nicht wissen kannst.
:nachwort
= druck
# Was davon stimmt
> Im November 1936 griffen Junkers 52 der Legion Condor Madrid an, bei Tag und bei Nacht. Dagegen flogen sowjetische Piloten unter Decknamen und Freiwillige aus vielen Ländern. Berlin stritt ab, dass überhaupt Deutsche dort waren.
> Deutsche Piloten auf der Seite der Republik waren sehr selten. Hannes, Iwan, Lüders und das Bild sind erfunden.
` },
{ id: 'ueber_die_berge', ort: 'Biarritz', art: 'fest', zeit: '1937-05-15..1937-05-24', bei: 'fremd', wenn: 'held = hannes', t: `
# Air Pyrénées
@ kueche | mikel37 l baske | du r schuerze barhaupt
> Mai 1937. Durch die Hintertür des Restaurants, in dem du Teller wäschst, kommt ein Mann mit Baskenmütze. Er sucht Piloten. Bilbao ist eingeschlossen, zu Land und zur See. Eine kleine Firma fliegt trotzdem hin, von Biarritz aus, mit Post und Zeitungen hinüber und mit Menschen zurück.
mikel37: Wir stellen Ihnen keine Fragen. Nur eine: Können Sie landen, wenn Heinkel zusehen?
@ kabine | calder37 l nah +buch | arrieta37 44 | kind 54 sitzt | du r leder haube
> Drei Wochen nach Guernica stehst du in Bilbao auf einem Platz voller Trichter und nimmst Leute an Bord. Eine englische Reporterin hat eine Tasche, die sie nicht aus der Hand gibt. Eine Frau Arrieta hat einen Sohn und keinen Koffer. Ihr wart bis zum April in Guernica, sagt sie. Es klingt wie: bis zum letzten Jahrhundert.
! pyrenaeen
:heim
@ flugplatz | arrieta37 l | kind 30 zeigt | calder37 mr nah +buch | du r leder haube
> Biarritz. Neben der Bahn spielen Leute in Weiß Golf. Der Kleine hebt einen Ball auf und fragt, ob der noch losgeht.
-> name
:not
@ huegel | calder37 l +buch | arrieta37 ml haelt | du r leder barhaupt
{wenn hier.pyr_strand}> Ihr sitzt alle unter einem Felsen, nass bis zu den Hüften, vollzählig. Über euch drehen die Heinkel noch zwei Runden. In der Nacht holt euch ein Fischer. Zwei Tage später kommt ihr in Biarritz an, in einem Boot, das nach Sardinen riecht.
{wenn !hier.pyr_strand}> An diesem Tag kommt ihr nicht hinüber. Am nächsten Morgen, im Nebel, sitzen alle wieder auf denselben Plätzen, und diesmal geht es.
-> name
:bruch
{dann verwundet +1, nerven +2}
@ huegel rauch | bruch 66 66 s110 | calder37 l wunde | mikel37 ml | du mr verband
> Mikel zieht einen nach dem anderen aus dem Rumpf und zählt auf Baskisch. Er kommt auf die richtige Zahl. Der Kleine hat eine Beule und zeigt sie jedem. Ein Milchwagen bringt euch über die Grenze.
:name
@ messe +tisch | calder37 l nah +buch | du r leder barhaupt
> Miss Calder stellt ihre Tasche auf den Tisch im Café und macht sie auf. Darin liegt eine Brandbombe, die nicht gebrannt hat, zwei Pfund schwer. Unten ist ein deutsches Wort eingeprägt.
calder37: Franco sagt, die Basken hätten ihre Stadt selbst angezündet. Morgen drucke ich, wo Rheindorf liegt. Darf ich schreiben, wer es mir gesagt hat? Ein deutscher Kriegsflieger, mit Namen. Das ist mehr wert als die Bombe.
?? In Berlin lesen sie auch englische Zeitungen. Dort wohnen noch Leute, die Wieland heißen. Was sagst du?
? „Schreiben Sie ihn. Wieland, mit ie.“ {calder_name #zeitung, ruf_presse +2, akte +2, ruf_grund +1, folge calder46 1946-03-20..1947-06} -> nachwort
?> Er steht auf Seite elf. Im Juli steht er noch einmal in der Zeitung, im Reichsanzeiger, auf der Liste der Leute, die keine Deutschen mehr sind. Du stehst zwischen einem Bäcker und einem Dichter.
? „Schreiben Sie: ein Reisender.“ {calder_ohne, schuld +1, folge calder46 1946-03-20..1947-06} -> nachwort
?> „Ein Reisender, der die Gegend kennt“, schreibt sie. In Salamanca antworten sie, ein Reisender sei kein Zeuge. In deiner Familie bekommt niemand Besuch.
:nachwort
= druck
# Was davon stimmt
> Die Fluggesellschaft Air Pyrénées flog im Frühjahr 1937 zwischen Biarritz und Bilbao. Am 26. Mai 1937 schossen Jäger eine ihrer Maschinen ab, eine Airspeed Envoy. Der Pilot Léo Galy brachte sie auf den Strand, alle an Bord überlebten.
> Britische Reporter fanden in Guernica Brandbomben mit deutschen Prägungen und schrieben darüber, auch über das Werk Rheindorf. Miss Calder, Mikel, Frau Arrieta und dieser Flug sind erfunden.
` },
{ id: 'weltausstellung', ort: 'Paris', art: 'fest', zeit: '1937-07-14..1937-10-20', bei: 'fremd', held: 'alle', t: `
# Weltausstellung
@ strasse fahne | menge 40 60 s70 | wirt l lacht | du r
> Sommer 1937, Weltausstellung in Paris. Am Fluss stehen sich zwei Türme gegenüber. Auf dem deutschen sitzt ein Adler mit einem Hakenkreuz, auf dem sowjetischen stürmen zwei Riesen mit Hammer und Sichel los. Sie sehen einander an und warten.
> Fast im Schatten des deutschen Turms steht ein kleines Haus aus Glas und Stahl. Es gehört der spanischen Republik, die gerade verliert.
@ salon | guernicabild 50 66 s120 | kind 20 weit hinten | arrieta37 30 weit hinten | du 82 weit hinten
> Innen hängt ein Bild, fast acht Meter breit, grau, schwarz und weiß wie eine Zeitung. Ein Pferd schreit. Eine Frau hält ein Kind. Jemand streckt eine Lampe aus einem Fenster. Der Maler heißt Picasso, und das Bild heißt Guernica.
{wenn war.ueber_die_berge}> Davor steht Frau Arrieta mit ihrem Sohn. Sie kommen jeden Sonntag, sagt sie, es koste nur für Erwachsene Eintritt. Der Kleine kennt inzwischen jede Hand auf dem Bild.
{wenn !war.ueber_die_berge}> Davor steht eine Frau mit einem Jungen, vielleicht sieben Jahre alt. Sie sind von dort. Sie kommen jeden Sonntag, sagt sie, es koste nur für Erwachsene Eintritt.
> Der Junge zieht dich am Ärmel. Er sagt, der Maler habe etwas vergessen. Die Flugzeuge.
?? Er meint es ernst. Man sucht das ganze Bild ab und findet keines. Was sagst du ihm?
? „Vielleicht hat er nicht hinaufgesehen.“ {wissen +1}
?> „Ich schon“, sagt er. Er zeigt dir mit dem Finger, wo sie hinmüssten: oben links, oben rechts und in der Mitte, wo die Lampe ist.
? „Wenn sie drauf wären, würden alle nur die Flugzeuge anschauen.“ {nerven -1, wissen +1}
?> Er denkt nach, dann sieht er sich um. Zwei Herren stehen mit dem Rücken zum Bild und reden über den deutschen Turm. Er nickt.
{wenn held = hannes}? „Ich habe solche geflogen.“ {schuld -1, nerven +1}
?> Er sieht dich lange an, von oben bis unten, so wie er das Bild ansieht. „Aber du bist doch gar nicht grau“, sagt er.
= druck
# Was davon stimmt
> Pablo Picasso malte „Guernica“ im Mai und Juni 1937 für das Haus der spanischen Republik auf der Pariser Weltausstellung. Das Bild ist 7,77 Meter breit. Flugzeuge sind darauf nicht zu sehen. Es hängt heute in Madrid. Die Frau und der Junge sind erfunden.
` },
{ id: 'schildkroete37', ort: 'Berlin-Tempelhof', art: 'fest', zeit: '1937-07-05..1937-07-24', bei: 'heim', wenn: 'held = hannes', t: `
# Die Schildkröte
@ flugplatz | luedecke37 l nah lacht | f13 60 56 s80 boden steht | schildkroete 52 94 s70 | du 90 leder barhaupt
> Juli 1937. In Hamburg ist für den Berliner Zoo eine Riesenschildkröte angekommen, mit dem Schiff von den Seychellen. Die Bahn will sie nicht nehmen, weil sie weder Vieh noch Möbel ist. Du hast gerade nichts zu tun und eine alte Junkers F 13.
> Mit der Schildkröte kommt Lüdecke, Wärter im Reptilienhaus seit 1911. Er hat ihr für die Reise vierzig Salatköpfe eingepackt und für sich zwei Stullen.
luedecke37: Sultanine heißt sie. Hundertzehn Jahre alt, sagt der Händler. Sie ist wirklich ganz ruhig. Außer sie ist wach.
! schildkroete
:heim
{wenn hier.schild_ruhig}@ flugplatz | luedecke37 l nah lacht | schildkroete 50 92 s70 | menge 78 62 s50 | du r leder barhaupt
{wenn hier.schild_ruhig}> Der Direktor des Zoos ist gekommen, mit einer Blaskapelle. Sultanine schiebt den Kopf aus der Tür, kaut und sieht der Tuba in den Trichter. Dann zieht sie den Kopf wieder ein. Lüdecke sagt, das sei Beifall.
{wenn !hier.schild_ruhig}@ flugplatz | luedecke37 l nah barhaupt | schildkroete 50 92 s70 | arbeiter 74 hebt | du r leder barhaupt
{wenn !hier.schild_ruhig}> Vier Mann, ein Flaschenzug und eine Brechstange. Es dauert länger als der Flug. Die Blaskapelle hat alle ihre Stücke gespielt und fängt wieder von vorn an. Lüdeckes Hut ist jetzt eine Scheibe. Er setzt ihn trotzdem auf.
-> witz
:not
@ land | f13 60 58 s80 boden steht | luedecke37 l | schildkroete 52 94 s70 | bauer 36 weit | du 90 leder haube
> Ihr steht zwischen Bohnenstangen. Sultanine ist ausgestiegen, bevor es jemand verhindern konnte, und frisst sich durch ein fremdes Beet. Es dauert bis zum Abend, bis ein Lastwagen kommt, und bis dahin ist das Beet leer. Der Zoo ersetzt neun Mark achtzig.
-> witz
:bruch
{dann verwundet +1, geld -1, nerven +1}
@ flugplatz | bruch 60 64 s90 | luedecke37 l wunde | schildkroete 52 94 s70 | du 90 verband
> Die Maschine ist hin, Lüdecke hat ein blaues Auge und du eine gebrochene Hand. Unter den Trümmern kommt langsam etwas hervor, sieht sich um und beißt in ein Stück Seitenruder. Sultanine hat nicht einmal einen Kratzer.
:witz
@ messe +tisch | luedecke37 l lacht +glas | herr36z 30 weit seite +zeitung | du r leder barhaupt
> Hinterher sitzt ihr in der Kantine. Lüdecke erzählt es jedem, der vorbeikommt, die Salatköpfe, den Hut, alles. Und dass sie Napoleon knapp verpasst hat.
luedecke37 (lacht): Und den Jetzigen, sage ich zu dem Herrn Kapitän, den Jetzigen übersteht die auch!
> Alle lachen. Am Nebentisch faltet einer die Zeitung zusammen. Er hat ein Abzeichen am Aufschlag. Als Lüdecke hinausgeht, um nach Sultanine zu sehen, setzt er sich zu dir und legt ein Notizbuch auf den Tisch.
herr36z: Den Jetzigen. Wen hat der Mann damit gemeint? Sie waren ja dabei, in der Luft. Hat er das dort auch gesagt?
?? Für einen Witz über Hitler kann man ins Gefängnis kommen. Er hat den Bleistift schon angesetzt. Was antwortest du?
? „Den jetzigen Direktor. Der hat es am Magen.“ {luedecke_gedeckt, akte +1, folge zoo43 1943-11-24..1943-12, folge zoo55 1954-04..1955-10} -> nachwort
?> Er sieht dich an, dann schreibt er „Magen“. In der nächsten Woche bekommt der Zoodirektor einen besorgten Brief von der Partei und eine Schachtel Natron.
? „Ich habe nicht zugehört. Ich bin geflogen.“ {luedecke_offen, schuld +1, folge zoo43 1943-11-24..1943-12, folge zoo55 1954-04..1955-10} -> nachwort
?> „Schade“, sagt er. Er findet andere, die zugehört haben, die Kantine war voll. Lüdecke sitzt vier Monate in Plötzensee. Danach darf er wieder ins Reptilienhaus, zum Ausmisten.
? „Ja. Das hat er gesagt.“ {luedecke_gesagt, ruf_partei +1, schuld +2, folge zoo43 1943-11-24..1943-12, folge zoo55 1954-04..1955-10} -> nachwort
?> Er lässt sich den Namen buchstabieren. Lüdecke bekommt ein Jahr und sechs Monate. In der Urteilsbegründung steht dein Name und einmal, falsch geschrieben, Sultanine.
:nachwort
= druck
# Was davon stimmt
> Wer im nationalsozialistischen Staat einen Witz über die Führung machte, konnte seit 1934 nach dem „Heimtückegesetz“ angezeigt und verurteilt werden. Oft waren es Nachbarn und Kollegen, die ihn meldeten.
> Riesenschildkröten von den Seychellen können weit über hundert Jahre alt werden. Diese hier, Lüdecke und der Flug sind erfunden.
` },
{ id: 'sturz37', ort: 'Rechlin', art: 'fest', zeit: '1937-06-10..1937-08-28', bei: 'test', wenn: 'held = hannes', t: `
# Der Sturz
@ flugplatz | hallwachs37 l nah +buch | ju87 54 58 s100 boden steht | du 88 leder haube
> Sommer 1937, die Erprobungsstelle Rechlin an der Müritz. Die Ju 87 ist kein schönes Flugzeug. Sie hat geknickte Flügel und feste Beine, und sie kann nur eines: senkrecht hinunter, auf einen Punkt zu, und kurz vorher eine Bombe loslassen.
> Schwierig ist das Danach. Beim Hochziehen wiegt ein Mensch für ein paar Sekunden sechsmal so viel wie sonst. Das Blut läuft ihm in die Beine, und ihm wird schwarz vor Augen. Manche werden erst wieder wach, wenn es zu spät ist.
hallwachs37: Doktor Hallwachs, Statik. Die Zelle hält das aus, das habe ich gerechnet. Den Piloten kann ich nicht rechnen. Den müssen wir ausprobieren.
> Darum gibt es einen Apparat, der die Maschine von selbst abfängt, sobald die Bombe fällt. Hallwachs sitzt hinter dir, mit Stoppuhr und Notizblock. Drei Stürze sollt ihr machen, zwei von Hand, einen mit dem Apparat.
! sturz
:heim
@ flugplatz | hallwachs37 l nah +buch | ju87 54 58 s100 boden steht | du 88 leder barhaupt
{wenn hier.sturz_schwarz}> Du bleibst noch eine Weile sitzen, weil du deinen Knien nicht traust. Auf Hallwachs' Block stehen drei Kurven und eine Lücke. Die Lücke bist du.
{wenn !hier.sturz_schwarz}> Du steigst aus und hast nur an den Rändern grau gesehen. Hallwachs hat Nasenbluten. Er hat es nicht bemerkt und zieht damit eine rote Linie durch seine Kurven.
{wenn hier.sturz_treffer}> Am Rand des Zielkreises sucht ein Oberst noch immer seinen Hut.
-> bericht
:not
-> gefangen
:gefangen
@ land | ju87 54 60 s100 boden steht | hallwachs37 l +buch | du 88 leder haube
> Ihr steht in einem Rübenacker am See. Hallwachs klettert heraus, misst mit Schritten die Spur und schreibt sie auf. Er sagt, eine Landung ohne Landeplatz sei auch ein Wert.
-> bericht
:bruch
{dann verwundet +2, nerven +2}
@ flugplatz | bruch 68 66 s130 | sani 24 | hallwachs37 ml verband | du mr verband
> Zwei Wochen Lazarett. Hallwachs liegt im Bett daneben und rechnet auf der Bettdecke weiter. Im Kasino hat jemand deine Mütze schon einmal vom Haken genommen, aus Versehen, sagt er, und hängt sie wieder auf.
:bericht
@ amt abend +tisch | hallwachs37 l nah +brief | du r leder barhaupt
> Am Abend schiebt dir Hallwachs das Formular hin. Feld sieben: „Dauer der Bewusstseinsstörung, in Sekunden“. Darunter ist Platz für eine Zahl.
{wenn hier.sturz_automat}hallwachs37: Heute hat der Apparat gezogen, und Sie saßen daneben. Schreiben Sie, wie lange Sie sonst weg waren, dann bauen sie ihn in jede Maschine ein. Dann überlebt das auch ein Anfänger.
{wenn !hier.sturz_automat}hallwachs37: Schreiben Sie, wie lange Sie weg waren, dann bauen sie den Apparat in jede Maschine ein. Dann überlebt das auch ein Anfänger.
hallwachs37: Wenn Sie nichts schreiben, bleibt es eine Waffe für Künstler. Davon gibt es vielleicht dreißig. Mit dem Apparat gibt es dreitausend.
?? Er sagt das ohne Betonung, wie zwei Werte in einer Tabelle. Was schreibst du in Feld sieben?
? Die Wahrheit, mit einer Stelle hinter dem Komma. {sturz_ehrlich #protokoll, wissen +1, schuld +1, folge neuhammer39 1939-08-15} -> nachwort
?> „2,4“, schreibst du. Der Apparat kommt in jede Maschine. Hallwachs schickt dir ein Jahr später eine Karte: Bei der Ausbildung fallen kaum noch welche herunter. Unter das Wort „Ausbildung“ hat er einen Strich gemacht.
? Einen Strich. {sturz_strich #protokoll, nerven +1, schuld +1, folge neuhammer39 1939-08-15} -> nachwort
?> Der Apparat kommt trotzdem, ein halbes Jahr später, weil andere Leute andere Zahlen schreiben. In diesem halben Jahr hängen im Kasino sieben Mützen weniger. Du hast sie gekannt.
:nachwort
= druck
# Was davon stimmt
> Die Junkers 87 stürzte mit sechzig bis neunzig Grad. Ab etwa dem Fünffachen des Körpergewichts sahen die Piloten grau, dann schwarz. Ein Automat fing die Maschine nach dem Abwurf ab. In Deutschland nannte man sie später nur nach ihrer Aufgabe: Stuka, Sturzkampfflugzeug.
> Erprobt wurde auch in Rechlin. Dr. Hallwachs, das Formular und die Zahlen darauf sind erfunden.
` },
{ id: 'neuhammer39', ort: 'Berlin', art: 'folge', zeit: '1939-08-15', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Neuhammer
@ amt abend +tisch | hallwachs39 l nah muede +brief | du r
> Mitte August 1939 steht Doktor Hallwachs vor dir, ohne Hut, mit Erde an den Schuhen. Er kommt aus Schlesien, vom Übungsplatz Neuhammer. Heute früh hat man den Generälen dort gezeigt, was die Stukas können.
hallwachs39: Ich habe mit ihnen im Gras gestanden, mit der Stoppuhr. Wolken bis neunhundert Meter, hatte man den Piloten gesagt. Darunter sei es klar. In der Zwischenzeit war Nebel aufgekommen.
> Sie kamen senkrecht aus der Wolke, einer neben dem anderen, genau in der Ordnung, die man geübt hatte. Die meisten sahen den Boden erst, als er da war. Dreizehn Maschinen, sechsundzwanzig Mann.
{wenn sturz_ehrlich}hallwachs39: Der Apparat war in jeder drin. Er fängt ab, wenn die Bombe fällt. Er weiß nicht, wo der Boden ist. Das stand in keinem Feld, danach hat niemand gefragt. Ich auch nicht.
{wenn sturz_strich}hallwachs39: Sie haben damals einen Strich gemacht. Ich habe Ihnen das übel genommen. Heute wäre ich froh, es gäbe nur dreißig, die das können.
> Er legt dir seine Stoppuhr auf den Tisch. Er hat sie gedrückt, als die erste durch die Wolke kam, und dann vergessen anzuhalten. Sie läuft noch.
?? In zwei Wochen, sagt er, brauchen sie diese Maschinen. Was tust du mit der Uhr?
? Sie anhalten. {nerven +1, wissen +1}
?> Neun Stunden, einundvierzig Minuten. Hallwachs schreibt es auf, aus Gewohnheit. Dann reißt er das Blatt ab und isst mit dir zu Abend, ohne ein Wort über Flugzeuge.
? Sie laufen lassen und ihm zurückgeben. {schuld +1}
?> Er steckt sie ein. Man hört sie durch den Stoff. Am nächsten Morgen, schreibt er dir später, hat man ihn gefragt, bis wann Ersatz geliefert werden kann.
= druck
# Was davon stimmt
> Am 15. August 1939 stürzten beim Übungsplatz Neuhammer in Schlesien dreizehn Ju 87 im Verband durch die Wolken in den Boden, alle sechsundzwanzig Männer starben. Unter den Zuschauern war Wolfram von Richthofen. Die Einheit bekam neue Flugzeuge und flog am 1. September gegen Polen. Dr. Hallwachs ist erfunden.
` },
{ id: 'blumen38', ort: 'Wien-Aspern', art: 'fest', zeit: '1938-03-12', bei: 'einm', wenn: 'held = hannes', t: `
# Blumen
@ zelt | major38 l nah +buch | du r leder haube | flieger 50 weit
> 12. März 1938. Deutsche Truppen sind über die österreichische Grenze gefahren, und niemand hat geschossen. Eure Staffel soll in Aspern landen, dem Flughafen von Wien. Der Kommandeur hat zwei Befehle in der Tasche, einen für den Fall, dass sie schießen, und einen für den Fall, dass sie winken.
major38: Den zweiten habe ich selbst schreiben müssen. Dafür gab es kein Muster.
! blumen
:heim
{wenn hier.aspern_gesperrt}@ flugplatz | blumen38k 20 | wienerin38 40 nah barhaupt angst | ss 58 weit | du r leder barhaupt
{wenn hier.aspern_gesperrt}> Die Junkers steht mit der Nase vor deinem Flügel. Dreiundzwanzig Leute klettern heraus, und Mädchen in Dirndln werfen ihnen Blumen zu, weil sie denken, die gehörten auch zu euch. Eine Frau aus dem letzten Fenster bekommt eine Tulpe an die Schulter. Sie hebt sie auf und bedankt sich.
{wenn hier.aspern_luecke}@ flugplatz | major38 l zorn | mechw38 40 weit | ju52 78 24 s90 g-10 | du r leder barhaupt
{wenn hier.aspern_luecke}> Die Junkers ist über den Zaun, mit dreiundzwanzig Leuten auf siebzehn Sitzen. Der Kommandeur geht um deine Räder herum. Er zieht eine Nelke aus der Bremse, sieht sie an und wirft sie weg. Mehr sagt er nicht dazu.
{wenn !hier.aspern_gesperrt & !hier.aspern_luecke}@ flugplatz | major38 l | ss 40 weit | du r leder barhaupt
{wenn !hier.aspern_gesperrt & !hier.aspern_luecke}> Als deine Maschine steht, ist die letzte Zivilmaschine nach Prag schon entschieden. Zwei Lastwagen haben sich vor sie gestellt.
-> liste
:not
-> gefangen
:gefangen
@ land schnee | me109 58 62 s90 boden steht | menge 26 62 s50 | du 88 leder haube
> Du kommst auf einem Feld an der Donau herunter. Ein Bauer, seine Frau und elf Kinder bringen dir Schnaps und eine Fahne, an der noch der Faden hängt. Sie haben sie in der Nacht genäht, und das Zeichen ist verkehrt herum. Am Nachmittag fährt dich ein Milchwagen nach Aspern.
-> liste
:bruch
{dann verwundet +1, nerven +1}
@ flugplatz | bruch 66 66 s110 | blumen38k 24 | mechw38 40 | du mr verband
> Am Rand der Bahn liegt deine Messerschmitt auf dem Rücken, zwischen Tulpen. Der Mechaniker, der dich losschneidet, ist Wiener und heißt Swoboda. Er entschuldigt sich. Er weiß nicht, wofür.
:liste
@ halle abend | mechw38 l nah angst +brief | ss 56 weit seite | du 86 leder barhaupt
> Am Abend trinken sie in der Flugleitung auf das neue Reich. Swoboda, der Mechaniker, zieht dich hinter eine Kiste. Er hat ein Blatt unter dem Hemd: die Passagierliste der Maschine nach Prag, dreiundzwanzig Namen mit Wiener Adressen.
{wenn hier.aspern_luecke}mechw38: Die sind weg, Gott sei Dank. Aber die Familien sind noch da. Der Herr im schwarzen Mantel will das haben. Er ist heute um fünf in der Früh gelandet, noch vor euch.
{wenn !hier.aspern_luecke}mechw38: Der Herr im schwarzen Mantel will das haben. Er ist heute um fünf in der Früh gelandet, noch vor euch. Die Leute haben s' schon. Jetzt wollen s' wissen, wer daheim auf sie wartet.
> Der Herr geht zwischen den Schreibtischen umher und fragt jeden, freundlich. Gleich ist er bei euch.
?? Swoboda hält dir das Blatt hin. Ein Österreicher darf heute alles verlieren, sagt er, ein deutscher Offizier nichts. Was tust du?
? Das Blatt nehmen und den Tee damit anheizen. {aspern_verbrannt, wien, ruf_grund +1, akte +1, folge aspern46 1946-04..1949} -> nachwort
?> Der Ofen zieht gut. „Welche Liste?“, sagst du zu dem Herrn, und er schreibt sich deinen Namen auf. Swoboda bringt dir einen Tee, in dem mehr Rum ist als Tee.
? „Geben Sie es ihm. Es bringt doch nichts.“ {aspern_liste, wien, schuld +2, folge aspern46 1946-04..1949} -> nachwort
?> Swoboda sieht auf das Blatt, dann geht er damit durch den ganzen Raum. Er geht langsam. Der Herr bedankt sich und reicht ihm eine Zigarette. In dieser Nacht fahren in Wien viele Autos.
:nachwort
= druck
# Was davon stimmt
> Am 12. März 1938 marschierte die Wehrmacht in Österreich ein. Aspern gehörte zu den ersten Orten, die von der Luftwaffe besetzt wurden. Gegen fünf Uhr früh war dort Heinrich Himmler gelandet, der Chef von SS und Polizei. In den nächsten Wochen wurden Zehntausende verhaftet, vor allem Juden und politische Gegner. In ganz Wien zwang man jüdische Bürger, Straßen zu schrubben, und viele sahen zu und lachten.
> Die Maschine nach Prag, Swoboda und die Liste sind erfunden.
` },
{ id: 'visum', art: 'fest', zeit: '1936-08..1936-12', bei: 'berlin', wenn: 'arm_unten & held.fliegt', t: `
@ treppe | dame l homburg froh | du r
> Dein Antrag auf ein Visum kommt zurück. Kein Grund, nur ein Bleistiftstrich neben deinem Namen. Zwei Tage später steht eine Frau mit Hut im Hausflur. Sie fragt nach einer Straße, und es ist die, in der ihr schon steht. Sie will etwas anderes: Sie hilft Leuten hinaus, die nicht mehr hinausdürfen, und sucht andere, die helfen.
?? Die Tür des Hauswarts steht offen. Was antwortest du ihr?
? „Ich zeige Ihnen den Weg.“ Draußen, wo keiner zuhört. {visum_verweigert #akte, trifft abbott, ruf_grund +2}
?> Im Park sagt sie dir ihren Namen, Abbott, und was sie braucht: Adressen, Geld und Leute, die fliegen können und schweigen. Der Hauswart hat euch beiden nachgesehen.
? „Fragen Sie den Hauswart.“ {visum_verweigert #akte}
?> Sie bedankt sich und geht. Der Hauswart schreibt auf, wie ihr Hut aussah.
` },
{ id: 'november_taxi', art: 'tag', zeit: '1938-11-09', bei: 'berlin', wahl: 'Mit dem Wagen durch die Stadt fahren.', held: 'alle', t: `
@ strasse nacht | glut 78 62 s60 | alte 22 weit mantel | herr 34 weit nachthemd barhaupt | kind 43 weit | auto 74 94 s130
> Glas auf der Fasanenstraße, so viel, dass [held = lene ? der Wagen darauf rutscht | es unter den Reifen singt]. Die Schaufenster der jüdischen Geschäfte sind eingeschlagen, und die Synagoge brennt. Vor einem Hoftor stehen fünf Menschen, einer davon im Schlafanzug.
?? Sie wissen nicht, wohin. Was tust du?
? Anhalten und alle fünf einsteigen lassen. {november_geholfen ~kasulke, gerettet +2, ruf_grund +2, akte +1, folge fahrgeld47 1947-08..1948-03} -> auf
? Vorbeifahren. {november_gesehen, schuld +2, wissen +2} -> vorbei
:auf
@ strasse nacht | oma38 l nah angst | hanna38 ml | mann38x 60 nah nachthemd barhaupt angst | du r
> Die alte Frau heißt Liebrecht. Der im Schlafanzug ist ihr Sohn, dann kommen seine Frau und das Kind, Hanna, neun Jahre alt. Der fünfte ist der Untermieter, Herr Aronson, er hat noch die Serviette vom Abendbrot am Kragen. Fünf passen hinein, wenn einer liegt.
oma38: Meine Tochter hat ein Haus am Wannsee. Da fragt heute Nacht keiner.
{wenn held = lene}-> erzaehlt
> Es ist drei Uhr früh. Auf dem Kurfürstendamm stehen die Trupps, dahinter liegt der Grunewald. Du drehst den Schlüssel um.
! glas
:heim
@ gut nacht | oma38 l nah reicht | hanna38 ml muede | du r
> Das Tor geht auf, ohne dass jemand geläutet hätte. Hinter dem Tor brennt eine einzige Kerze. Sie steigen aus, einer nach dem anderen, und keiner schlägt eine Wagentür zu.
{wenn hier.glas_sechs}> Der Mann mit dem Koffer steigt als Letzter aus. Er nimmt den Hut ab. „Perl, Uhrmacher“, sagt er. „Wenn Sie einmal etwas haben, das nicht mehr geht.“
{wenn hier.glas_vorbei}> Die junge Frau sagt: „In der Haustür, vorhin, der mit dem Koffer.“ Dann sagt sie nichts mehr.
oma38: Was macht das, bitte?
> Sie will kein Geschenk. Sie zählt dir das Fahrgeld in die Hand, Groschen für Groschen, im Licht der Kerze.
-> ende
:zufuss
@ wald nacht | mann38x l nah nachthemd barhaupt | oma38 ml | hanna38 m muede | du r
> Den Wagen lasst ihr stehen. Bis zum Wannsee sind es zu Fuß vier Stunden. Ihr geht hintereinander, das Kind trägt abwechselnd jeder. Als es hell wird, fegen die Leute vor ihren Häusern das Laub zusammen und sehen nicht hoch.
> Am Gartentor gibt dir die alte Frau trotzdem Fahrgeld. Es ist abgezählt. „Für den Weg, den Sie gefahren sind“, sagt sie.
-> ende
:gestellt
@ strasse nacht | sa38 l nah zorn | mann38x 40 nachthemd barhaupt | oma38 66 angst | sa38p 86
> „Der da“, sagt der mit der Taschenlampe. Sie wollen nur den Mann. Er steigt aus, barfuß in Hausschuhen, und zieht den Schlafanzug gerade, als käme es darauf an. „Fahren Sie die anderen“, sagt er zu dir. Er sagt es so ruhig, dass du es tust.
> Am Gartentor am Wannsee zählt dir die alte Frau das Fahrgeld in die Hand. Sie zählt zweimal. Es ist für fünf.
-> ende
:erzaehlt
@ strasse nacht | alte ml reicht | du r
> Du fährst, wie du es immer tust, du siehst mehr als andere. Im Rückspiegel siehst du an den Lippen, dass vorn an der Brücke jemand Halt ruft, und biegst ab, bevor er winkt. An der letzten Ecke gibt dir die alte Frau das Fahrgeld, abgezählt.
-> ende
:vorbei
@ strasse nacht | glut 78 62 s60 | alte 26 weit mantel | herr 38 weit nachthemd barhaupt | kind 47 weit
> Im Rückspiegel sehen sie dir nach. Sie haben nicht gewinkt. Das ist es, was du später erzählst.
:ende
= druck
# Was davon stimmt
> In der Nacht zum 10. November 1938 brannte in der Fasanenstraße die Synagoge. Die Feuerwehr stand dabei und schützte nur die Nachbarhäuser, davor stand eine Menge, von der Zeugen sagen, sie sei stumm gewesen. Auf dem Kurfürstendamm schlugen Männer mit Eisenstangen die Schaufenster ein. Der Schriftsteller Erich Kästner fuhr in dieser Nacht mit dem Taxi durch den Westen Berlins. Dreimal wollte er aussteigen, und dreimal schickte ihn ein Mann in Zivil zurück in den Wagen. Es waren Kriminalbeamte.
> Gegen vier Uhr früh begannen die Verhaftungen. In ganz Deutschland kamen rund 30 000 jüdische Männer in Lager, fast 6000 davon nach Sachsenhausen. Viele wurden erst entlassen, wenn sie unterschrieben, dass sie auswandern.
> Die Familie Liebrecht, Herr Aronson, Herr Perl, der Mann mit den Löffeln, die Sperre an der Halenseer Brücke und diese Fahrt sind erfunden. Der Weg ist im Spiel viel kürzer als in Wirklichkeit.
` },
{ id: 'november_jonas', art: 'tag', zeit: '1938-11-09', bei: 'berlin', wenn: 'jonas.lebt & jonas.kennt & !jonas_draussen', wahl: 'Zu Jonas gehen. Bei ihm brennt noch Licht.', t: `
@ lazarett | sa 78 weit hebt | jonas l arzt | herr 40 sitzt verband muede | du r
> Die Praxis ist offen, weil es keine Tür mehr gibt. Jonas verbindet jemanden, während hinter ihm einer mit dem Hammer die Instrumente zerschlägt.
?? Der mit dem Hammer hat dich noch nicht gesehen. Was tust du?
? [bei.helfer ? Den alten Fliegermantel zuknöpfen, den schwarzen, und dich wie ein Beamter neben Jonas stellen. | Die Uniformjacke zuknöpfen und dich neben Jonas stellen.] {jonas.bez +3, jonas.schuld +1, akte +2}
?> Der Mann sieht [bei.helfer ? den Mantel | die Uniform], dann dich, dann lässt er den Hammer sinken. „Falsche Adresse“, sagst du. Beim Gehen schreibt einer deinen Namen auf.
? Ihn hinten hinausziehen und zu dir bringen. {jonas.bez +2, versteckt +1, november_geholfen, ruf_grund +1}
?> Ihr geht über den Hof und durch den Kohlenkeller. Bei dir auf dem Sofa merkt er, dass er noch den Verband in der Hand hält.
` },
{ id: 'november_zuhause', art: 'tag', zeit: '1938-11-09', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben und die Vorhänge zuziehen.', t: `
@ treppe nacht | kasulke l nachthemd | herr ml nachthemd barhaupt | du r
> Im Treppenhaus stehen alle im Morgenrock und reden vom Wetter. Frau Kasulke sagt, das gehe zu weit, und schließt schnell die Tür.
?? Du bist wieder in der Wohnung. Von der Straße kommt Rauch. Was tust du?
? Das Fenster öffnen und hinsehen. {november_gesehen, wissen +2, nerven +1}
?> Über den Dächern brennt die Synagoge. Die Feuerwehr steht daneben und gibt acht, dass die anderen Häuser nichts abbekommen.
? [held = lene ? Das Fenster schließen und alle Lampen anmachen. | Das Fenster schließen und das Radio lauter stellen.] {november_gesehen, schuld +1}
?> [held = lene ? Es ist so hell wie am Weihnachtsabend. Am Rand des Vorhangs flackert es trotzdem. | Es kommt Tanzmusik. In den Pausen klirrt es von unten.]
` },
{ id: 'harlow_buergschaft', ort: 'Berlin', art: 'folge', zeit: '1938-11-15..1939-08-20', wenn: 'harlow.lebt & !bei.haft & (dora.da | jonas.lebt | ruth.kennt)', t: `
= brief
@ stube nacht +tisch | du ml +brief kinn
~ I am told you need a signature. I owe you twenty minutes over Bapaume. Give me one name. I can only do one. E. H.
> Harlow bürgt in England für einen Menschen. Ein Name, eine Ausreise. Du hast mehr als einen.
?? Wessen Namen schreibst du ihm?
{wenn dora.da & !dora_draussen}? Dora. {buergschaft ~harlow #brief, dora_draussen, gerettet +1, fort dora, dora.exil = 1} -> weg
{wenn jonas.lebt & jonas.kennt & !jonas_draussen}? Jonas. {buergschaft ~harlow #brief, jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1} -> weg
{wenn ruth.kennt}? Die Kinder Baumann, beide auf einem Namen. {buergschaft ~harlow #brief, kindertransport ~abbott, gerettet +2, fort ruth, fort emil, folge ruth47 1946-06..1949} -> weg
? Deinen eigenen. {buergschaft ~harlow #brief, schuld +2, eigenes_visum}
?> Harlow schickt das Papier nach neun Tagen. Er hat nur eine Zeile dazugeschrieben: „Are you sure?“
-> ende
:weg
@ bahnhof | du r hinten
> Am Bahnhof Friedrichstraße darf man nicht auf den Bahnsteig. Du stehst hinter der Sperre und siehst eine Hand, die eine beschlagene Scheibe freiwischt.
` },
{ id: 'appell37', ort: 'Sachsenhausen', art: 'fest', zeit: '1937-01-17', bei: 'lg', wenn: 'held = hannes', t: `
# Einer fehlt
@ lager schnee | wache 70 weit | lorenz37 l nah | haeftling ml hinten | du r barhaupt
> Sonntag, der 17. Januar 1937. Um sieben Uhr früh steht das ganze Lager auf dem Platz und wird gezählt. Beim zweiten Mal stimmt die Zahl immer noch nicht. Einer fehlt.
> So lange einer fehlt, stehen alle. Das ist die Regel. Es sind elf Grad unter null, und ihr tragt graues Drillichzeug, das für den Sommer gemacht ist.
> Links neben dir steht einer, den du nur vom Sehen kennst. Er war drei Jahre im Moor, im Lager Esterwegen, bevor er herkam. Seine Schulter berührt deine. Du merkst, dass er sich nicht anlehnt. Er schwankt.
! appell
:stehen
{dann nerven +1, folge lorenz46 1946-03..1947-09}
@ scheune +betten | lorenz37 l nah | haeftling 62 weit | du r
> Den Fehlenden haben sie in einem Holzstapel gefunden. Er war eingeschlafen. Ob er noch einmal aufgewacht ist, sagt keiner.
{wenn hier.appell_tochter}> In der Baracke zieht Lorenz dir die Schuhe aus, weil du es selbst nicht kannst. „Wie ist die Adresse?“, fragt er. „Wokrenterstraße neun“, sagst du. Er nickt. Dann reibt er dir die Füße, bis es wehtut.
{wenn !hier.appell_tochter}> In der Baracke zieht der neben dir dir die Schuhe aus, weil du es selbst nicht kannst. „Lorenz“, sagt er. „Setzer.“ Dann reibt er dir die Füße, bis es wehtut.
-> nachwort
:selbst
{dann nerven +2, verwundet +1, folge lorenz46 1946-03..1947-09}
@ scheune +betten | lorenz37 l nah | du r
> Du warst höchstens zehn Sekunden am Boden. In der elften hättest du liegen bleiben müssen, sagt er, dann hätte der Posten angefangen zu zählen. Er heißt Lorenz, er ist Setzer, und er hat dich an deinem Hosenbund hochgezogen und bis zwölf Uhr daran festgehalten.
lorenz37: Ich dachte die ganze Zeit, ich halte mich an dir fest. Merkt man gar nicht, wer da wen hält.
-> nachwort
:gemeldet
{dann nerven +2, folge lorenz46 1946-03..1947-09}
@ lager schnee | wache 74 weit | lorenz37 l nah sitzt | du mr sitzt
> Ihr hockt vorn im Schnee, die Arme ausgestreckt, bis der Posten müde ist. Er ist jung und ausgeschlafen. Hinter euch stehen einige tausend Mann und sehen weg, weil Hinsehen verboten ist.
{wenn hier.appell_tochter}> „Wokrenterstraße“, sagt Lorenz neben dir, ohne die Lippen zu bewegen. „Neun“, sagst du. So kommt ihr durch die Zeit.
{wenn !hier.appell_tochter}> „Kapern“, sagt Lorenz neben dir, ohne die Lippen zu bewegen. „Butter. Zwei Eier.“ So kommt ihr durch die Zeit.
-> nachwort
:gefallen
{dann nerven +2, wissen +1, folge grete46 1946-05..1947-10}
@ scheune +betten | haeftling l nah traurig | haeftling 60 hinten | du r
> Sie haben ihn erst nach dem Wegtreten hinübergetragen, in den Krankenbau. Am Mittwoch ist seine Pritsche leer, und am Donnerstag liegt ein anderer darauf. In dem Brief an die Familie steht Herzschwäche. Das steht immer da, es ist vorgedruckt.
{wenn hier.appell_tochter}> Rostock, Wokrenterstraße neun. Du sagst es dir jeden Abend vor. Aufschreiben darf man nichts.
{wenn !hier.appell_tochter}> Lorenz, Setzer. Mehr weißt du nicht. Du hättest fünf Stunden Zeit gehabt, ihn zu fragen.
:nachwort
= druck
# Was davon stimmt
> Sachsenhausen entstand ab Juli 1936 im Wald bei Oranienburg. Gebaut haben es Häftlinge aus dem Lager Esterwegen im Emsland, wo sie im Moor hatten arbeiten müssen. Der Platz, auf dem sie morgens und abends gezählt wurden, war der Mittelpunkt des Lagers. Stimmte die Zahl nicht, standen alle.
> Überliefert sind solche Strafappelle in der Kälte aus Sachsenhausen vor allem für den Winter 1939 auf 1940. Dieser Sonntag, Lorenz und seine Tochter sind erfunden.
` },
{ id: 'liverpool39', ort: 'London', art: 'fest', zeit: '1939-03-20..1939-06-20', bei: 'ex39', held: 'alle', t: `
# Liverpool Street
@ strasse regen | pryce39 l nah +umschlag | du r
> Die Quäker im Bloomsbury House suchen Leute, die Deutsch und Englisch können. Am Bahnhof Liverpool Street kommen Kinder an, zweimal in der Woche, jüdische Kinder aus Berlin und Wien, ohne Eltern. England nimmt sie auf, wenn jemand für sie bürgt.
pryce39: Sie werden abgeholt. Also, die meisten. Sie sitzen auf der einen Seite, die Leute auf der anderen, und dazwischen fehlt jedes Mal jemand, der beide versteht.
{wenn held = lene}-> lene
> Unter dem Bahnhof ist eine Turnhalle. Quer durch die Mitte hängt ein Seil.
! liverpool
:alle
{dann gerettet +1}
@ strasse regen | pryce39 l lacht | du r
> Draußen regnet es. Miss Pryce teilt mit dir ein Käsebrot, das ein Kind auf der Bank vergessen hat. In das Papier hat jemand etwas geschrieben, mit Bleistift, auf Deutsch: Iss langsam.
-> danach
:einige
{dann nerven +1}
@ strasse nacht regen | pryce39 20 weit | kind 44 weit hinten | kind 52 weit hinten | auto 78 94 s120 | du 92
> Der Bus fährt in ein Heim an der Küste. Letzten Sommer haben dort noch Badegäste Tennis gespielt. Als er anfährt, winken sie. Sie winken nicht dir, sie winken der ganzen Straße, weil man ihnen gesagt hat, dass Engländer das mögen.
-> danach
:spaet
{dann nerven +2, schuld +1}
@ turnhalle nacht | pryce39 l traurig +brief | du r
> Die Leute sind gegangen, manche waren böse und die meisten nur müde. Miss Pryce hängt das Seil ab und wickelt es über den Ellbogen auf. Sie sagt, morgen kommt der nächste Zug. Sie sagt nicht, dass du wiederkommen sollst.
:danach
{dann folge inge46 1946-04..1948-03}
-> nachwort
:lene
{dann gerettet +1, nerven -1}
@ turnhalle | mimi39 l nah +handschuh | wells39 48 | du r
> Du sagst ihr, dass du nicht hörst. Miss Pryce wird rot und will sich entschuldigen, da siehst du das Kind auf der Bank. Mimi ist sechs, auf ihrem Zettel steht: spricht nicht. Du setzt dich daneben und sprichst auch nicht.
> Nach einer Weile zeigst du auf ihren Bären und machst mit den Händen das Zeichen für schlafen. Sie schüttelt den Kopf und macht ein eigenes. Du verstehst: Er ist Arzt, er hat Dienst. Als die Bibliothekarin kommt, die sie abholen soll, zeigt ihr das Kind, wie man in dieser Sprache Guten Tag sagt.
:nachwort
= druck
# Was davon stimmt
> Zwischen Dezember 1938 und September 1939 kamen fast zehntausend meist jüdische Kinder nach Großbritannien. Viele stiegen an der Liverpool Street in London aus. In einer Turnhalle am Bahnhof saßen sie auf Bänken, ein Schild mit einer Nummer um den Hals. Ein Seil teilte die Halle, und dann wurde immer ein Name von der einen und einer von der anderen Seite aufgerufen. Wer keine Familie bekam, fuhr in ein Heim.
> Geschwister wurden oft getrennt. Die Kinder, Miss Pryce und die Leute auf der anderen Seite des Seils sind erfunden.
` },
{ id: 'kindertransport', art: 'fest', zeit: '1939-01..1939-08', bei: 'helfer', held: 'alle', wenn: 'ruth.kennt & !kindertransport', t: `
# Der Stempel
@ kueche +tisch | abbott l nah +brief | du r
> Ruth ist neun und Emil fünf. Für die beiden gibt es zwei Plätze in einem Zug nach Hoek van Holland und von dort auf ein Schiff. England nimmt jüdische Kinder auf, ohne die Eltern. Jedes darf einen Koffer mitnehmen, zehn Mark und nichts, was Geld wert ist.
abbott: Auf Emils Bogen fehlt ein Stempel. Den gibt nur das Amt in Hannover, und das macht um sechs zu. Der Zug fährt heute um 23 Uhr. Die beiden Plätze bekomme ich kein zweites Mal.
@ stube | ruth ml +koffer | emil 48 angst | du r
> Ruth hat ihrem Bruder den Mantel zugeknöpft und seine Nummer umgehängt. Dann ihre. Ohne ihn, sagt sie, fährt sie nicht.
?? Es ist halb drei am Nachmittag. Was tust du?
{wenn held = hannes & held.fliegt}? Mit einer Kuriermaschine nach Hannover fliegen und den Stempel selbst holen. {nerven +1, akte +1} -> los
? Den Stempel aus einer Kartoffel schneiden. {kindertransport ~abbott, gerettet +2, fort ruth, fort emil, akte +1, folge ruth47 1946-06..1949} -> kartoffel
? Auf einen späteren Zug warten. {ruth_blieb, schuld +1} -> nein
:los
@ amt +schreibtisch | beamter l +brief | du r leder barhaupt
> Hannover, fünf vor sechs. Der Beamte stempelt, sieht auf die Uhr und dann auf dich. Draußen regnet es, und der Platz hat keine Lampen. Um halb zehn klart es endlich auf. Der Zug fährt um elf. Wenn du ihn verpasst, bleibt noch Stendal. Dort nimmt die Lokomotive Wasser.
! stempelflug
:heim
{dann kindertransport ~abbott, gerettet +2, fort ruth, fort emil, folge ruth47 1946-06..1949}
{wenn hier.stempel_berlin}@ bahnhof nacht | abbott 20 weit lacht | ruth ml +koffer | emil 46 | du r leder barhaupt
{wenn hier.stempel_berlin}> Du rennst die Treppe hinauf, zwei Stufen auf einmal, das Papier in der Hand. Vier Minuten vor elf. Der Mann an der Sperre sieht den Stempel an, wischt mit dem Daumen darüber und hat blaue Farbe daran.
{wenn hier.stempel_stendal}@ bahnhof nacht | lok 30 74 s80 | bremser 48 weit +lampe | du r leder barhaupt
{wenn hier.stempel_stendal}> Stendal, zwanzig nach zwölf. Der Zug hält vier Minuten. Im dritten Wagen klebt Ruths Gesicht am Fenster. Sie hat Emil unter der Bank versteckt, seit Berlin, unter ihrem Mantel. Jetzt darf er herauskommen. Du reichst das Papier hinein und einen Kaffee ohne Kaffee.
{wenn !hier.stempel_berlin & !hier.stempel_stendal}@ bahnhof nacht | abbott 20 weit | ruth ml +koffer | emil 46 | du r leder barhaupt
{wenn !hier.stempel_berlin & !hier.stempel_stendal}> Das Papier kommt an, im letzten Augenblick, und mit ihm der Stempel.
-> ab
:kartoffel
@ kueche nacht +tisch | abbott l nah +lampe | du r +pinsel
> Die erste Kartoffel wird ein Adler, der aussieht wie ein Huhn. Miss Abbott hält die Lampe. Die dritte wird gut. Danach esst ihr das Huhn mit Salz, weil man keine Beweise aufhebt.
:ab
@ bahnhof nacht | ruth 24 hinten +koffer | emil 38 seite
> Ruth hält Emil an der Kapuze fest. Er fragt, ob es in England auch einen Funkturm gibt. Sie dreht sich nicht um, weil man ihr gesagt hat, dass das hilft.
-> nachwort
:not
{dann ruth_blieb, schuld +2, nerven +2}
@ bahnhof nacht | frau 30 weit | ruth ml +koffer sitzt | emil 46 sitzt schlaf | du r leder barhaupt
> Der Bahnsteig ist leer. Auf der letzten Bank sitzen zwei Kinder mit Nummern um den Hals. Emil schläft. Ruth hat den Zug abfahren lassen, mit ihrem Platz darin. Sie sagt dir, das mache nichts. Sie sagt es sehr höflich.
-> nein
:bruch
{dann ruth_blieb, verwundet +1, schuld +2, nerven +2}
@ land nacht | bruch 66 66 s110 | bauer l +lampe | du mr verband
> Du liegst in einem Rübenfeld, das Papier unter der Jacke. Der Stempel ist trocken geblieben. Als dich jemand findet, ist es zwei Uhr, und der Zug ist fort. Ruth ist ohne ihren Bruder nicht eingestiegen.
:nein
@ treppe nacht | ruth ml hinten +koffer | emil 48 hinten | du r
> Ein späterer Zug steht für den 1. September 1939 auf der Liste. Er kommt nicht mehr hinaus, an diesem Tag beginnt der Krieg. Ruth packt den Koffer aus und legt die beiden Nummern in die Schublade. Man weiß nie, sagt sie.
:nachwort
= druck
# Was davon stimmt
> Zwischen Dezember 1938 und September 1939 brachten Helfer fast zehntausend meist jüdische Kinder nach Großbritannien. Sie fuhren mit dem Zug nach Holland und mit dem Schiff nach Harwich. Viele sahen ihre Eltern nie wieder. Die britischen Quäker gehörten zu denen, die es möglich machten.
> An den Nachtstrecken der Lufthansa standen alle dreißig Kilometer Drehfeuer. Dass ein einzelner Stempel nur in Hannover zu bekommen war, dieser Flug und Miss Abbott sind erfunden.
` },
{ id: 'papiere39', ort: 'Berlin', art: 'fest', zeit: '1939-04-16..1939-04-28', bei: 'retter', held: 'alle', t: `
# Ein Papier zu wenig
@ keller +tisch | blum38 l nah | blumf38 ml | gerda38 58 weit | heinz38 66 weit | du r
> In deiner Küchenschublade liegt ein Kalender, in dem jede Woche durchgestrichen ist, bis Mitte April. Angefangen hat er am 19. Dezember. An dem Abend stand Kurt Blumenfeld in deinem Keller, mit Frau, zwei Kindern und fünf Koffern.
> Er war Optiker in der Kantstraße, schon sein Vater war es. Nach dem 9. November haben sie ihn nach Sachsenhausen gebracht. Entlassen wurde er, weil er unterschrieben hat, dass er bis zum 15. April aus Deutschland verschwunden ist. Den Hut nimmt er nicht ab, auch im Keller nicht. Darunter ist er geschoren.
blumf38: Der Staat will, dass wir gehen. Er lässt uns nur nicht.
> Acht Papiere braucht man, um hinauszukommen. Fast jedes gilt nur ein paar Wochen, und für fast jedes muss man ein anderes vorlegen, das gerade abgelaufen ist.
> Dann sieht er die Brille, die oben auf deiner Zeitung liegt. Er dreht sie zweimal um.
blum38: Die ist von mir. Die habe ich Ihnen geschliffen. Sie tragen sie nicht, stimmt’s?
! papiere
:alle
{dann gerettet +4, folge gerda46 1946-04..1947-10}
@ kueche +tisch | brieftraeger l +brief | du r
> Das Telegramm aus Harwich hängt wochenlang an deinem Küchenschrank. Miss Abbott sagt, so etwas verbrennt man. Du verbrennst es erst, als du es auswendig kannst.
{wenn hier.papiere_schleifbank}> In Manchester steht jetzt in einer Garage eine Schleifbank aus der Kantstraße. Der Zoll hat sie für eine Nähmaschine gehalten.
> Seitdem setzt du die Brille beim Zeitunglesen auf. Es stimmt, was er gesagt hat. Man hatte sich nur daran gewöhnt, dass alles ein wenig unscharf ist.
-> nachwort
:kinder
{dann gerettet +2, nerven +1, folge gerda46 1946-04..1947-10}
@ keller +tisch | blum38 l sitzt | blumf38 ml traurig | du r
> Zwei von den vier Betten im Keller sind leer. Frau Blumenfeld macht sie trotzdem jeden Morgen. Sonntags kommt ein Brief aus England, Gerda schreibt ihn und Heinz malt darunter ein Schiff.
> Im Juli ziehen die beiden aus. Sie wollen dich nicht länger in Gefahr bringen, sagt er. Man hat ihnen ein Zimmer zugewiesen, bei Leuten, die auch warten.
blum38: Sie haben alles richtig gemacht. Es war nur nie alles am selben Tag richtig.
-> nachwort
:keiner
{dann schuld +2, nerven +1, folge gerda46 1946-04..1947-10}
@ keller +tisch | blum38 l sitzt | blumf38 ml traurig | gerda38 58 weit | heinz38 66 weit | du r
> Der Kalender ist zu Ende. Auf dem Tisch liegen sieben Papiere, und jedes davon war einmal gültig. Die Frist verlängern sie bis August. Im August stellt das Konsulat keine Visa mehr aus, weil alle dasselbe wollen.
> Im Juli ziehen sie aus. Man hat ihnen ein Zimmer zugewiesen, bei Leuten, die auch warten. Heinz lässt dir einen Zettel da. Darauf steht, welche Kohlen im Keller nach Gesichtern aussehen.
-> nachwort
:gefasst
{dann schuld +2, akte +1, nerven +2, folge gerda46 1946-04..1947-10}
@ zug nacht | grenz38 l +lampe | blum38 ml | blumf38 58 angst
> Der Zug fährt ohne sie weiter nach Holland. Herr Blumenfeld hat gesagt, den Stempel habe er selbst gemacht, er sei schließlich Optiker. Geglaubt hat ihm das keiner. Gesagt hat er es bis zum Schluss.
{wenn hier.papiere_kinder | hier.papiere_kinderzug}> Gerda und Heinz sind da schon in Manchester. Sie stehen an dem Tag am Bahnhof, von mittags bis abends.
> Zu dir kommen sie zweimal und sehen in die Schublade. Den zweiten Boden finden sie nicht. Darin liegen noch ein Stempel und eine Brille.
:nachwort
= druck
# Was davon stimmt
> Nach dem 9. November 1938 ließ man viele Männer nur aus den Lagern, wenn sie unterschrieben, dass sie auswandern. Zugleich nahm der Staat ihnen fast alles: Eine Strafsteuer kostete zwanzig Prozent des Vermögens, in vier Raten. Dazu kamen die Reichsfluchtsteuer und eine Abgabe auf das Umzugsgut. Was übrig blieb, lag auf Sperrkonten. Mitnehmen durfte jeder zehn Mark.
> Ab dem 1. Januar 1939 durften Juden keine Läden mehr führen und mussten die Vornamen Israel oder Sara tragen. In ihre Pässe kam ein rotes J. Im Februar 1939 mussten sie Schmuck und Silber abliefern.
> Familie Blumenfeld, die genauen Fristen und Preise und deine Schublade sind erfunden. In Wirklichkeit waren es oft noch mehr Papiere.
` },
{ id: 'inventar38', ort: 'Berlin', art: 'fest', zeit: '1938-01-10..1938-01-28', bei: 'mit', wenn: 'held = hannes', t: `
# Fünf Zimmer
@ treppe | zuehlke38 l nah +buch | du r
> Im Januar steht ein Herr mit einem Klemmbrett vor deiner neuen Wohnungstür. Er heißt Zühlke und kommt vom Finanzamt. Er putzt sich die Schuhe ab, sehr gründlich, obwohl es noch gar nicht deine Fußmatte ist.
zuehlke38: Die Familie Marcuse, Kinderarzt, Frau, zwei Kinder. Über Nacht ausgewandert, ohne die Reichsfluchtsteuer zu bezahlen. Der Hausrat gehört jetzt dem Reich. Ich schreibe auf, was es ist.
> Reichsfluchtsteuer nennt man das Geld, das der Staat von denen verlangt, die er vertreibt. Du hattest gehört, die Leute seien verreist. In der Garderobe hängen noch vier Haken, zwei davon sehr weit unten.
zuehlke38: Kommen Sie, Herr Wieland. Es sind nur fünf Zimmer.
! inventar
:geschickt
{dann schuld -1, akte +1, folge eva50 1950-02..1951-05}
@ salon abend | du mr | kiste 40 90 s90
> Am Donnerstag kommen vierzig Leute und kaufen den Rest. Eine Frau aus dem dritten Stock nimmt die Säuglingswaage, für Kuchen. Am Abend hallt es in den Zimmern, wenn du gehst. Du gehst trotzdem noch einmal durch alle fünf.
-> nachwort
:dachboden
{dann folge eva50 1950-02..1951-05}
@ treppe nacht | du ml | kiste 66 90 s80
> Die Kiste steht jetzt hinter dem Schornstein. Du hast ein Tuch darübergelegt. Einmal im Jahr, wenn die Kaminkehrer kommen, denkst du daran. Dann denkst du: Ich hebe es nur auf.
-> nachwort
:irre
{dann akte +1, geld -1, folge eva50 1950-02..1951-05}
@ amt +schreibtisch | zuehlke38 l +brief | du r
> Die Fragen dauern einen Vormittag. Warum schickt man einer Familie nach, was sie nicht mehr besitzt? Du sagst, du hättest aufgeräumt. Er schreibt es hin. Die Puppe und das Album liegen auf seinem Tisch, mit je einer Nummer. Die Strafe ist genauso hoch wie der Schätzpreis.
-> nachwort
:leer
{dann schuld +1, geld +1, folge eva50 1950-02..1951-05}
@ salon abend +tisch | du mr
> Am Donnerstag kommen vierzig Leute und kaufen den Rest. Es ist wie auf einem Jahrmarkt, nur leiser. Danach gehört die Wohnung dir. Die Fußmatte tauschst du noch am selben Abend aus.
{wenn hier.inventar_fluegel}> Manchmal stellst du ein Glas auf den Flügel. Spielen kannst du nicht. Einmal schlägst du ein Kinderbuch voll Noten auf. „Eva, nicht so laut“, steht da mit Bleistift, und du nimmst das Glas wieder herunter.
-> nachwort
:ertappt
{dann akte +1, geld -1, folge eva50 1950-02..1951-05}
@ amt +schreibtisch | zuehlke38 l +brief | du r
> Du darfst die Wohnung behalten. Man rechnet dir nur an, dass du neu bist. Auf dem Blatt, das Zühlke anlegt, steht „Unterschlagung zum Nachteil des Reiches“. Gemeint sind eine Puppe und ein Hörrohr.
:nachwort
= druck
# Was davon stimmt
> Wer das Land verließ, musste seit 1931 eine Reichsfluchtsteuer zahlen. Gedacht war sie einmal gegen Steuerflucht. Ab 1934 galt sie schon für Vermögen ab 50 000 Mark, und ein Viertel davon war fällig. So wurde daraus eine Steuer auf Verfolgung. Wer ohne zu zahlen ging, wurde gesucht, und der Staat nahm, was er zurückließ.
> Im Großen räumten die Finanzämter die Wohnungen erst ab Oktober 1941 leer, als die Deportationen begannen. Familie Marcuse, Herr Zühlke und diese Wohnung sind erfunden.
` },
{ id: 'jonas_gehen', ort: 'Berlin', zeit: '1936-09..1939-08', wenn: 'jonas.lebt & jonas.kennt & !jonas_draussen & !bei.ausland & !bei.haft', gew: 1, t: `
@ lazarett | jonas l arzt muede | du r
> Jonas will nach Amerika. Er hat einen Bürgen und die Wartenummer 41 832, das heißt zwei oder drei Jahre. [zaehlung_verweigert ? Er sagt, er denke manchmal an ein leeres Formular von 1916, das ein Freund nicht ausgefüllt hat. | [judenzaehlung ? Er sagt, die Liste von 1916 liege sicher noch irgendwo. Sie sei ja sehr sauber geschrieben gewesen. | Er sagt, die Praxis gehe noch, wenn man von hinten hereinkomme.]]
?? So lange kann er nicht warten. Was tust du?
{wenn held.fliegt & geld >= 1}? Ihn als deinen Mechaniker verkleidet nach Kopenhagen fliegen. {jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1, akte +1, jonas.schuld +2}
?> In Kopenhagen zieht er den Overall aus, darunter trägt er seinen besten Anzug. Er winkt erst, als du schon rollst.
? Ihm Geld für ein Schiff geben, das keine Nummer verlangt. {geld -2, jonas.bez +1, jonas_karte}
?> Er zählt es nicht. Er schreibt dir eine Quittung, weil sich das so gehört.
? Ihm sagen, dass es sich bis dahin wieder legt. {jonas_geblieben, schuld +1, jonas.bez -1}
?> „Bestimmt“, sagt er. Denselben Satz hat er heute schon zu elf Patienten gesagt.
` },
{ id: 'prag', ort: 'Prag', art: 'fest', zeit: '1939-03-15', bei: 'lh39 retter', wenn: 'held = hannes & held.fliegt', t: `
# Prag im Schnee
@ flugplatz schnee | behrend39 l nah | ju52 54 58 s110 boden steht | du 88 schirm mantel
> 15. März 1939, acht Uhr früh. Um sechs sind deutsche Truppen über die Grenze gekommen, im Schneetreiben, und jetzt fahren sie auf Prag zu. Du bist gestern mit einer Ju 52 aus London gekommen und solltest um neun zurück. Behrend, dein Funker, hat die Nachricht im Hotel gehört, vom Kellner. Der Kellner hat dabei geweint und den Kaffee trotzdem eingeschenkt.
behrend39: Ab heute Mittag brauchen die hier alle einen Stempel von uns, wenn sie hinauswollen. Und wer ihn braucht, der kriegt ihn nicht. Noch ist es acht.
@ flugplatz schnee | frau39 l haelt angst | herr39 38 +koffer | junge39 54 angst | menge 74 62 s60 | du 88 schirm mantel
> Auf dem Platz stehen Leute, die in der Nacht ihre Koffer gepackt haben, und einige ohne Koffer. Siebzehn Sitze hast du. Sechzehn sind vergeben. Am Fuß der Leiter stehen drei: ein Junge von vierzehn, den seine Mutter dir hinhält. Ein Herr, der ein Bündel Pfundnoten in der Hand hat und nicht weiß, wem er es geben soll. Und der Angestellte der Gesellschaft mit einer Liste, auf der keiner von beiden steht.
?? Die Mutter hat ihrem Jungen schon den Schal gebunden. Wer bekommt den letzten Platz?
? Der Junge. {prag_junge, akte +1} -> los
?> Sie küsst ihn auf die Mütze, damit er es nicht merkt. „Er heißt Tomáš“, sagt sie zu dir. „Er wird sagen, er heißt Tom. Lassen Sie ihn nicht.“
? Der Herr mit dem Geld. {prag_geld, geld +3} -> los
?> Er setzt sich, legt die Tasche auf die Knie und sieht hinaus, bis er die Mutter sieht. Danach sieht er nicht mehr hinaus.
? Keiner von beiden. Die Liste ist die Liste. {prag_leer, schuld +2} -> los
?> Der Mann mit der Liste nickt. Sitz siebzehn bleibt frei. Du schnallst den Gurt über dem leeren Polster zu, damit er nicht klappert.
:los
! pragflug
:heim
{dann prag, gerettet +2, folge tomas46 1946..1949}
@ flugplatz abend | behrend39 l lacht | frau39b 34 haelt kopftuch | kind 44 | herr39b 58 +koffer | du r schirm mantel
{wenn hier.prag_eis}> In Croydon klopft dir der alte Herr das letzte Eis vom Flügel, mit dem Spazierstock, sehr vorsichtig. Er nimmt ein Stück davon in die Hand und wartet, bis es geschmolzen ist.
{wenn !hier.prag_eis}> Croydon, fünf Uhr nachmittags. Der alte Herr steigt aus, setzt den Hut auf und nimmt ihn wieder ab, vor niemandem.
{wenn prag_junge}> Tomáš geht als Letzter. Eine Frau vom Hilfskomitee sagt Tom zu ihm. „Tomáš“, sagst du. Sie versucht es dreimal.
{wenn prag_geld}> Der Herr mit dem Geld gibt dir die Hand und sagt, er habe gar keine Familie. Er sagt es wie eine Entschuldigung, und du weißt nicht, wofür.
{wenn prag_leer}> Behrend geht durch die leere Kabine und macht den Gurt an Sitz siebzehn auf. Er sagt nichts. Das ist bei ihm immer das Schlimmste.
-> nachwort
:not
@ flugplatz schnee | landser 24 weit | frau39b ml haelt | behrend39 50 muede | du r schirm mantel
{wenn hier.prag_zurueck}> Du bist umgekehrt. Als ihr in Prag wieder steht, ist auf dem Platz schon ein Schlagbaum. Ein junger Soldat zählt die Leute, die aussteigen, und wünscht jedem einen guten Morgen.
{wenn !hier.prag_zurueck}> Ihr steht auf einem Schneefeld im Gebirge, zwei Kilometer vor der falschen Seite. Es dauert keine Stunde, bis Soldaten kommen, sehr freundlich, mit Tee.
{wenn prag_junge}> Hinter dem Zaun steht noch immer die Mutter. Sie hat gewartet, bis man euch nicht mehr hörte, und dann noch ein wenig. Tomáš geht über den Schnee zu ihr, so langsam, wie man geht, wenn man sich schämt.
> Zwei von den siebzehn kommen später doch noch hinaus. Von den anderen hörst du nichts. Du hörst nur manchmal, wie einer „Wir stehen“ sagt.
{dann schuld +1, nerven +2}
-> nachwort
:bruch
{dann verwundet +1, nerven +3, schuld +1}
@ wald schnee | bruch 60 68 s130 | behrend39 l wunde +lampe | du mr verband
> Der Wald hat euch langsam aufgefangen, Baum für Baum. Behrend geht mit der Taschenlampe von Sitz zu Sitz und fragt nach den Namen. Die meisten antworten.
:nachwort
= druck
# Was davon stimmt
> Am 15. März 1939 gegen sechs Uhr früh überschritt die Wehrmacht die Grenze, mitten im Schneetreiben. Gegen halb zehn stand sie im Zentrum von Prag. In den Tagen davor flogen Helfer noch Kinder und Verfolgte aus der Stadt. Am Abend vorher brachte eine Maschine den Chef des tschechischen Geheimdienstes und zehn Offiziere nach London. Bis zum Sommer fuhren dann Züge mit Kindern nach England.
> Dass an diesem Morgen noch eine deutsche Maschine hinauskam, ist nicht belegt. Dieser Flug, Behrend und seine Fahrgäste sind erfunden.
` },
{ id: 'goole_nadel', ort: 'Berlin', art: 'fest', zeit: '1938-04..1939-07', wenn: 'goole_verschwiegen & held = hannes & !bei.fern & !bei.haft', t: `
@ strasse | tiedens38 l nah lacht reicht | du r
> Am Potsdamer Platz ruft jemand deinen Namen. Es ist Tiedens, grau geworden, in der Uniform eines Majors der Luftwaffe. Er zieht dich in die nächste Wirtschaft und bestellt, bevor du etwas sagen kannst.
@ messe abend +tisch | tiedens38 l froh | du r
{wenn flucht_heim}> Vom Koch auf der „Zeemeeuw“ will er reden, der nicht wusste, wo er in jener Nacht gestanden hatte. Dann rückt er näher.
{wenn !flucht_heim}> Vom Schutzmann in Goole will er reden, der euch Tee gekocht hat. Dann rückt er näher.
tiedens38: Und raten Sie, was ich jetzt mache. Karten! Die ganze englische Ostküste. Falls es einmal so weit kommt.
> Er zeichnet mit dem nassen Finger einen Fluss auf den Tisch, der sich zum Meer hin öffnet.
tiedens38 (froh): Die Nadel für Hull habe ich selbst gesteckt. Ich bin ja der Einzige im Haus, der schon dort war.
?? Mehr als zwanzig Jahre lang hast du ihm nicht gesagt, dass es Goole war. Sagst du es ihm jetzt?
? „Es war nie Hull. Es war Goole. Es waren sechzehn Leute, die geschlafen haben.“ {goole_spaet, wissen +1}
?> Er lacht noch einen Augenblick weiter, weil sein Gesicht es später merkt als er. Dann wischt er den Tisch trocken. Wochen danach erfährst du, dass er eine Nadel aus der Karte gezogen hat. Er hat sie nicht weggelegt. Er hat sie ein Stück weiter westlich wieder hineingesteckt.
? Mit ihm anstoßen. {goole_prost, nerven +1}
?> Er zahlt alles. Auf dem Tisch trocknet der Fluss, zuerst an der Mündung.
` },
{ id: 'protokoll', ort: 'Rechlin', art: 'fest', zeit: '1939-07-03', bei: 'erprobung stab', wenn: 'held = hannes', t: `
# Vorführung
@ flugplatz | kroeger39 l nah +schluessel | he111 54 58 s110 boden steht | du 88 leder haube
> 3. Juli 1939, Rechlin. Heute wird der Führung gezeigt, was die Luftwaffe bald haben soll. Der Rasen ist gekämmt. Man hat Schafe verkauft, weil sie auf den Fotos gestört hätten.
> Du sollst einen Bomber mit zwei Raketen unter den Flügeln in die Luft bringen. Sie schieben dreißig Sekunden lang wie ein Dutzend Pferde und tropfen danach eine Lauge, die Leder auflöst. Kröger, der Monteur, trägt Holzschuhe.
kroeger39: Die linke hustet. Ich habe es gemeldet. Dann hat einer gefragt, ob sie auch hustet, wenn der Führer zusieht.
! vorfuehrung
:heim
{wenn hier.vorf_wahr}@ flugplatz | he111 58 58 s110 boden steht | kroeger39 l verschraenkt | oberst 36 weit zorn | du 88 leder haube
{wenn hier.vorf_wahr}> Die linke hat gehustet, und du hast das Gas herausgenommen. Vor den Augen der ganzen Führung stand der Bomber auf dem Rasen, qualmend und schief. Vier Minuten lang hat niemand gewusst, wohin er schauen soll.
{wenn hier.vorf_schoen}@ flugplatz fahne | oberst l lacht reicht | kroeger39 40 weit | du r leder haube
{wenn hier.vorf_schoen}> Sie haben geklatscht. Dass die linke auf halbem Weg ausgegangen ist, hat von der Tribüne aus ausgesehen wie eine elegante Kurve. Kröger hält einen Eimer unter den Flügel und sieht dich nicht an.
{wenn !hier.vorf_wahr & !hier.vorf_schoen}@ flugplatz | oberst l +buch | kroeger39 40 weit | du r leder haube
{wenn !hier.vorf_wahr & !hier.vorf_schoen}> Die Herren waren schon beim nächsten Punkt. Ein Jäger mit einer Kanone hat geschossen, bis sie klemmte. Gesehen hat das nur, wer nahe genug stand.
-> frage
:not
-> gefangen
:gefangen
@ land | he111 54 60 s110 boden steht | kroeger39 l | du 88 leder haube
> Der Bomber liegt hinter dem Wald auf einer Wiese. Von der Tribüne aus sah es so aus, als wärst du einfach weitergeflogen. Man hat dir nachgewinkt.
-> frage
:bruch
{dann verwundet +2, nerven +2}
@ flugplatz | bruch 66 66 s130 | sani 24 | kroeger39 ml zorn | du mr verband
> Man hat die Musik lauter gespielt. Als sie dich herausziehen, führt man die Gäste gerade in ein Zelt mit Erdbeeren.
:frage
@ messe +tisch | oberst l nah +buch | kroeger39 82 weit | du r barhaupt
> Am Nachmittag sitzt ein Oberst mit dem Protokoll vor dir. Hitler ist abgefahren und glaubt, das alles gebe es bald in Serie: die Raketen, die Kanonen, das Flugzeug ganz ohne Propeller. Nichts davon läuft länger als zehn Minuten.
oberst: Haben Sie noch etwas anzumerken, Herr Wieland? Danach wird gerechnet. Stückzahlen, Termine.
?? Er meint: ob du unterschreibst. Was sagst du?
? „Nichts davon ist fertig. Schreiben Sie das so hin.“ {protokoll #protokoll, ruf_partei -1, ruf_truppe +1} -> nachwort
?> Der Oberst schreibt: „Kleinere Nacharbeiten.“ In Berlin rechnen sie schon damit. Kröger hat es am Türrahmen gehört. Er bringt dir am Abend ein Paar Holzschuhe.
? „Beeindruckend, Herr Oberst.“ {protokoll_schoen #protokoll, ruf_partei +1, orden +1} -> nachwort
?> Er strahlt und klappt das Buch zu. Draußen tropft es in Krögers Eimer. Es hört sich an wie eine Uhr.
:nachwort
= druck
# Was davon stimmt
> Am 3. Juli 1939 führte die Luftwaffe Hitler in Rechlin ihre neuesten Waffen vor, darunter die Heinkel 176, ein Flugzeug mit Raketenantrieb. Vieles davon war noch Jahre von der Front entfernt oder kam nie dorthin.
> Starthilfen mit Walter-Raketen wurden seit 1937 an der Heinkel 111 erprobt. Ob eine an diesem Tag gezeigt wurde, ist nicht belegt. Dieser Start, Kröger und der Oberst sind erfunden.
` },
{ id: 'egon_krise', ort: 'Berlin', art: 'fest', zeit: '1938-08..1938-10', wenn: 'egon.da & egon.bez >= 2', t: `
@ salon | egon l nah +glas | du r
> Egon trinkt den Cognac im Stehen[nl_beinab ? , auf dem einen Bein, das ihm gehört | ]. Es gebe Offiziere, sagt er, die Hitler verhaften wollen, wenn er wegen der Tschechen einen Krieg anfängt. Dann lacht er und sagt, er habe einen Witz erzählt.
?? Es war kein Witz. Was sagst du?
? „Einen guten.“ {egon.bez +1, egon.weiss = 1, wissen +1}
?> Er stellt das Glas ab und nennt dir leise zwei Namen. Sobald der Krieg beginne, sagt er, gehe es los. Der Krieg kommt in diesem Herbst nicht.
? „Ich habe nichts gehört.“ {}
?> „Gut“, sagt er. „Dann habe ich auch nichts gesagt.“ Er trinkt aus, und ihr redet über Pferde.
? Es melden. {egon.bez -5, ruf_partei +2, schuld +2, egon_gemeldet}
?> Der Beamte am Telefon lässt sich den Namen buchstabieren. Drei Tage später weiß Egon, dass ihn jemand gemeldet hat. Er weiß auch, wer.
` },
{ id: 'nina_weg', art: 'still', zeit: '1937-06..1938-12', chance: .4, held: 'alle', wenn: 'nina.lebt & nina.kennt & wahr.nina = nein', dann: 'fort nina' },
{ id: 'kalle_segler', art: 'still', zeit: '1938-01..1938-12', held: 'alle', wenn: 'kalle_gelehrt & kalle.lebt', dann: 'kalle.weg = segler, folge kalle_dach 1940-05-12..1940-06' },
{ id: 'kind_uniform', zeit: '1936-08..1939-08', wenn: 'kind1.lebt & kind1.alter >= 10 & bei.berlin', t: `
@ kueche +tisch | kind1 l verschraenkt | du r
> $kind1 kommt in der Uniform der Hitlerjugend an den Tisch, das Halstuch richtig gebunden. [kind1.mann ? Er | Sie] will wissen, warum bei euch keine Fahne aus dem Fenster hängt. Bei allen anderen hängt eine.
?? Was antwortest du?
? „Dann kaufen wir eben eine.“ {ruf_partei +1, kind1.bez +1, kind1.weg = treu}
?> Am Sonntag hängt sie. $kind1 grüßt sie, beim Weggehen und beim Heimkommen.
? „Weil wir im dritten Stock wohnen.“ {kind1.weg = zweifel}
?> $kind1 denkt darüber nach. Krügers wohnen im vierten, und bei denen hängt eine.
? Du erklärst, was diese Fahne für [jonas.kennt ? Jonas | die Baumanns im Nebenhaus] bedeutet. {kind1.weg = zweifel, kind1.bez +1, kind1.weiss = 1}
?> $kind1 löst langsam das Halstuch und fragt, ob man das in der Schule sagen darf. Nein, sagst du.
` },
{ id: 'kind_segelt', ort: 'Berlin', zeit: '1936-08..1939-08', wenn: 'kind1.alter >= 14 & held.fliegt & !bei.haft & !bei.ausland', t: `
@ huegel | segler 50 36 s140 g-24 | kind1 l zeigt froh | du r
> $kind1 will fliegen. Natürlich. Die Hitlerjugend hat dafür eigene Gruppen, umsonst, mit Uniform. Danach kommt die Luftwaffe.
?? Was sagst du?
? „Dann lernst du es bei mir.“ {kind1.fliegt = 1, kind1.bez +2}
?> Beim ersten Versuch sind es elf Sekunden. $kind1 strahlt. Der Brief von der Hitlerjugend kommt im Herbst trotzdem.
? „Nein. Ich weiß, wozu sie dich brauchen.“ {kind1.bez -1}
?> „Du durftest“, sagt $kind1. Dann geht die Tür zu.
` },
{ id: 'exil_pass', zeit: '1936-08..1939-08', bei: 'exil', held: 'alle', oft: 2, t: `
@ amt +schreibtisch | beamter ml barhaupt | du r muede
> [war.exil_pass >= 2 ? Dieselbe Bank, derselbe Beamte, dieselbe Frage. Er kennt inzwischen die Antwort und fragt trotzdem, das ist sein Beruf. | [bei.england ? In der Bow Street, bei der Meldestelle für Ausländer, | Auf der Präfektur] sitzen vierzig Leute auf zwanzig Stühlen. Der Beamte fragt nach deiner Nationalität und hält den Stift schon über das Feld „keine“. Ohne Papiere darfst du nicht arbeiten und nicht bleiben.]
?? Was tust du?
? Du sagst: „Flieger.“ {ruf_truppe +1}
?> Er schreibt in das eine Feld „keine“ und in das andere „Flieger“. Du darfst acht Tage bleiben.
? Den Stuhl einer Frau mit Kind geben und morgen wiederkommen. {gerettet +1}
?> Das Kind gibt dir dafür einen Bonbon, halb gelutscht. Morgen sitzt ihr wahrscheinlich alle wieder hier.
? Ihm eine Schachtel Zigaretten auf die Akte legen. {geld -1, wissen +1}
?> Er sieht sie nicht an. Nach einer Weile liegt sie nicht mehr da, und auf deinem Papier ist ein Stempel, gültig bis zum Monatsende.
` },
{ id: 'spanien_kasino', ort: 'Vor Madrid', art: 'fest', zeit: '1937-07-08..1937-07-26', bei: 'condj', t: `
# Vier Finger
@ messe +glaeser | kellner 30 weit angst | ober37 l zeigt barhaupt | du r leder barhaupt
> Juli 1937. In dem Gasthof, in dem ihr esst, serviert ein Kellner, der bei jedem deutschen Wort zusammenzuckt. Ein junger Oberleutnant zeichnet mit dem Fingernagel vier Flugzeuge auf das Tischtuch, wie die Fingerspitzen einer Hand. So müsse man fliegen, sagt er, nicht zu dritt wie bei Paraden.
ober37: Bei dreien schauen zwei nur auf den Flügel vom ersten. Bei vieren schauen alle vier in den Himmel. Morgen um zwei. Kommen Sie mit?
?? Es klingt vernünftig, und dem Kellner fällt ein Glas herunter. Wem wendest du dich zu?
? Dem Oberleutnant. Du willst alles über die vier Finger wissen. {kunst +1, ruf_truppe +1}
?> Er redet eine Stunde. Danach weißt du, dass bei allem, was du über Formationen gelernt hast, immer einer zu viel war. Und einer zu wenig.
? Dem Kellner. Warum zuckt er bei jedem deutschen Wort? {wissen +2}
?> Er sagt, er habe eine Schwester in Durango gehabt. Dann hebt er die Scherben auf, eine nach der anderen. Der Oberleutnant ruft herüber, es bleibe bei zwei Uhr.
! schwarm
:heim
@ zelt | ober37 l nah barhaupt | du r leder barhaupt | flieger 50 weit
{wenn hier.schwarm_verlust}> Voigts Kiste steht offen, eine Hose hängt heraus. Der Oberleutnant legt sie zusammen, dann nimmt er sie wieder auseinander. Drei Finger, sagt er, das sei keine Hand.
{wenn hier.schwarm_gemeldet & !hier.schwarm_verlust}> Voigt stellt eine Flasche vor dich hin, warm wie Suppe. Du hast sie zuerst gesehen, das ist hier jetzt eine Währung. Der Oberleutnant zeichnet schon wieder auf ein Tischtuch.
{wenn !hier.schwarm_gemeldet & !hier.schwarm_verlust}> Es ist niemand gefallen, und niemand kann genau sagen, warum nicht. Der Oberleutnant schreibt alles auf. In einer Woche soll es jeder können.
{wenn hier.schwarm_allein}> Dass du allein hinter einem hergeflogen bist, sagt er dir unter vier Augen. Er sagt es sehr freundlich. Es ist das Unangenehmste, was dir in Spanien einer gesagt hat.
-> kellner
:not
@ land | me109 54 64 s90 boden steht | kind l zeigt | du 88 leder haube
> Die Messerschmitt liegt in einem Melonenfeld, fast ohne Kratzer. Bis die Unseren mit dem Lastwagen kommen, bewacht sie ein Junge mit einem Stock. Er verlangt dafür deine Fliegerbrille und bekommt sie.
-> kellner
:bruch
{dann verwundet +1, nerven +1}
@ lazarett | schwester l | du r verband
> Zehn Tage unter einem Ventilator, der sich nicht dreht. Dann bringt dich ein Lastwagen zurück zu den Zelten und zum Gasthof.
-> kellner
:gefangen
{dann nerven +2}
@ dorf | partisan l +gewehr | menge 60 62 s50 | du mr leder barhaupt
> Sie ziehen dich aus dem Weizen. Die neue Messerschmitt sehen sie sich genauer an als dich. Um sie herum steht bald das ganze Dorf, und ein Russe misst mit einem Zollstock die Flügel. Im Herbst tauscht man dich aus. Das Flugzeug behalten sie.
-> nachwort
:kellner
@ messe abend +glaeser | kellner l nah +glas seite | du mr leder barhaupt | ober37 86 weit barhaupt
> Am Abend steht der Kellner am Fenster und putzt Gläser, die schon sauber sind. Er sieht zum Flugplatz hinüber. Du brauchst eine Weile, bis du es merkst: Er zählt. Für jede Maschine, die am Mittag hinausgeflogen ist, steht ein Glas auf der Fensterbank. [hier.schwarm_verlust ? Eines davon hat er umgedreht. | Jetzt räumt er sie ein, eines nach dem anderen.]
> Irgendwer auf der anderen Seite weiß jede Nacht, wie viele ihr noch seid.
?? Der Oberleutnant sitzt zwei Tische weiter. Was tust du?
? Ein Tuch nehmen und mitputzen. {kellner_still, nerven -1, akte +1} -> nachwort
?> Ihr putzt sechs Gläser, ohne ein Wort. Am nächsten Morgen stehen neben deiner Tasse vier Oliven auf einem Teller. Sonst hat keiner welche.
? Es dem Oberleutnant sagen. {kellner_gemeldet, ruf_truppe +1, schuld +2} -> nachwort
?> „Gute Augen“, sagt er. Am nächsten Morgen bringt ein anderer den Kaffee. Er zuckt bei keinem Wort.
:nachwort
= druck
# Was davon stimmt
> Die Formation zu vieren, weit auseinander und auf verschiedenen Höhen, entstand bei den deutschen Jägern in Spanien. Werner Mölders, der sie berühmt machte, kam erst im April 1938 dorthin. Der Oberleutnant in dieser Szene ist darum keiner, den es gab. Alle großen Luftwaffen der Welt haben die vier Finger später übernommen, zuerst die Gegner.
> Durango wurde am 31. März 1937 bombardiert, über dreihundert Menschen starben. Der Kellner und dieser Flug sind erfunden.
` },
{ id: 'madrid_kinder', art: 'fest', zeit: '1936-11..1937-06', bei: 'rep', t: `
@ ruinen | junge_ l zeigt | kind ml | du r leder
> Kinder sammeln Bombensplitter und tauschen sie wie Glanzbilder. Ein Junge hat einen mit deutscher Schrift und will wissen, was darauf steht. „Rheinmetall“, liest du vor. Das ist die Fabrik, die sie gebaut hat. Er fragt, ob das ein Name ist.
?? Was sagst du dem Jungen?
? „Ja. Ein Familienname.“ {wissen +1}
?> Er sagt ihn zweimal vor sich hin. Dann tauscht er den Splitter gegen zwei andere, ohne Namen.
? Nichts. Du gibst ihm für den Splitter eine Orange. {ruf_truppe +1}
?> Er schält sie sofort, mit den Zähnen. Den Splitter steckst du ein, und er schneidet dir ein Loch in die Tasche.
` },
{ id: 'erbe_38', zeit: '1936-08..1939-08', bei: 'berlin', held: 'erben', t: `
@ amt fahne +schreibtisch | beamter l | du r
> Im Amt fragt man nach der Urkunde des gefallenen Fliegers Wieland. Man wolle eine Straße benennen. Dafür brauche man nur noch den Nachweis, dass alle seine Großeltern „arisch“ waren. Du weißt, dass in seinen Papieren an einer Stelle ein Strich steht.
?? Der Beamte wartet mit dem Stift. Was tust du?
? Danken und sagen, der Name reiche schon für die Familie. {akte +1}
?> Der Beamte legt den Stift hin. Die Straße bekommt den Namen eines anderen Fliegers, mit vollständigen Großeltern.
? Versprechen, dass du den Nachweis bringst, und hoffen, dass der Strich niemandem auffällt. {ruf_partei +1}
?> Zweimal mahnen sie. Dann kommt der nächste Krieg, und niemand benennt mehr Straßen nach den Toten des letzten.
` },
{ id: 'boot_kiel', art: 'folge', zeit: '1936-08-04..1937-06', wenn: 'boote_gewinkt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube | englaender36 l nah froh | du r barhaupt
> Ein Engländer sucht dich, seit er in Kiel bei den olympischen Regatten zugesehen hat. Er ist braun gebrannt und zieht ein Bein nach. Er hat ein Stück Holz unter dem Arm, in Packpapier gewickelt.
englaender36: Sie sind in Borkum gewesen, im August achtzehn? Ein Zweisitzer, ganz tief? Sie haben nach Süden gezeigt.
> In dem Papier ist ein Bodenbrett. An einem Ende ist es ausgefranst, weil man damit vier Stunden gepaddelt hat. Drei Namen sind hineingeschnitzt.
englaender36: Wir haben gewettet, ob Sie uns herausholen oder umbringen. Ich habe verloren. Zehn Schilling.
?? Er fragt, warum du nicht geschossen hast. Was antwortest du?
? „Sie hatten kein Hemd an.“ {nerven -2, englisch}
?> Er lacht so laut, dass im Nebenzimmer jemand die Tür aufmacht. Das Brett lässt er dir da. Es lehnt jahrelang neben dem Ofen, und keiner verheizt es.
? „Ich weiß es nicht.“ {nerven -1}
?> Er nickt, als wäre das die richtige Antwort gewesen. Dann stellt er dir zehn Schilling auf den Tisch, in vier Türmchen.
` },
] });
})();

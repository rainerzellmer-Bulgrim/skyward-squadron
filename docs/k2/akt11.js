(() => {
'use strict';
/* Akt XI: Zielgebiet, 1943–1944. Zeitraffer-Fassung. */
K2.akt({ nr: 11, titel: 'Zielgebiet', zeit: '1943-07..1944', frage: 'Haben Sie Widerstand geleistet?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1944-07-20': ['Kurz vor ein Uhr mittags ist in Hitlers Hauptquartier eine Bombe explodiert. Die einen sagen, er ist tot. Die anderen sagen, er lebt. In Berlin versuchen Offiziere, die Regierung zu stürzen.', 'Wo bist du an diesem Nachmittag?'],
},
fakten: {
  bendler_alle: 'In der Nacht des 20. Juli 1944 hast du in der Bendlerstraße vierzig Namen verbrannt.', bendler_rest: 'In der Nacht des 20. Juli 1944 hast du in der Bendlerstraße einen Teil von vierzig Namen verbrannt. Der Rest blieb liegen.', bendler_keine: 'In der Nacht des 20. Juli 1944 blieben in der Bendlerstraße vierzig Namen auf dem Papier.',
  bendler_arm: 'Du hast Egon in dieser Nacht untergehakt und an den Pistolen vorbeigeführt wie einen Betrunkenen.', bendler_ab: 'Du hast Egon in dieser Nacht zum Schein verhaftet und aus dem Haus geführt.', bendler_tor: 'Du bist in dieser Nacht durch das Tor hinausgegangen, die Hand an der Mütze.', bendler_schacht: 'Du hast in dieser Nacht im Kohlenkeller gelegen, während im Hof geschossen wurde.', bendler_her: 'Du hast Egon im Hof der Bendlerstraße einem Hauptmann übergeben.',
  seinestrasse: 'Du bist im August 1944 am Steuer eines Lastwagens über die Seine zurückgegangen.', jabo_kreuz: 'Du hast ein rotes Kreuz auf einen Lastwagen malen lassen, in dem gesunde Männer saßen.', jabo_zweige: 'Du hast auf dem Rückzug zur Seine kein rotes Kreuz auf den Lastwagen malen lassen.', jabo_hinaus: 'Du bist unter den Ulmen hinausgefahren, damit die Jagdbomber nicht die Familie treffen.', jabo_geblieben: 'Du bist 1944 mit dem Lastwagen unter den Ulmen stehen geblieben, neben einer Familie mit drei Kindern.', jabo_wahr: 'Du hast an der Seine einen Flugmotor weggeworfen, um acht Verwundete mitzunehmen.', jabo_vorbei: 'Du hast an einer Kreuzung vor der Seine acht Verwundete liegen lassen.', jabo_schlange: 'Du hast an der Seine auf die Nacht gewartet und acht Verwundete am Ufer liegen sehen.', jabo_alle: 'Von deinen vierzehn Mann ist auf der Straße zur Seine keiner getroffen worden.', jabo_wenige: 'Auf der Straße zur Seine ist mehr als ein Drittel deiner Leute verwundet worden.', jabo_motor: 'Du hast 1944 einen Flugmotor über die Seine gerettet, den niemand mehr brauchte.', jabo_leben: 'Die Verwundeten, die du im August 1944 über die Seine gebracht hast, haben die Fahrt überlebt.', jabo_geglaubt: 'Ein englischer Flieger hat deinem falschen roten Kreuz geglaubt.', jabo_gelesen: 'Ein englischer Flieger hat das rote Kreuz auf deinem Dach gelesen und nicht geschossen.',
  grischa_weg: 'Du hast Grischa an der Seine laufen lassen.', grischa_mit: 'Du hast Grischa über die Seine mitgenommen.', kreuz_gesagt: 'Du hast einem englischen Flieger gesagt, dass dein rotes Kreuz falsch war.', kreuz_gelogen: 'Du hast einem englischen Flieger gesagt, dein rotes Kreuz sei echt gewesen.',
  drvar: 'Du hast im Mai 1944 in Drvar einen Lastensegler mit neun Mann der Waffen-SS gelandet, die Tito suchen sollten.', haus_ohne: 'Du hast im Spital von Drvar deine Pistole abgegeben. Sie ist in einem Waschkessel gelandet.', haus_alle: 'Im Spital von Drvar haben alle den Tag überlebt, die dort im Bett lagen.', haus_viele: 'Im Spital von Drvar haben die meisten den Tag überlebt, die dort im Bett lagen.', haus_wenige: 'Im Spital von Drvar waren am Abend die meisten Betten leer.', haus_matz: 'Du hast Matz aus dem zerbrochenen Segler ins Spital von Drvar gezogen, und er hat überlebt.', haus_josip: 'Du hast in Drvar einen verwundeten Partisanen ins Haus geholt. Er heißt Josip.', pinto_gedeckt: 'Du hast in Drvar für eine jüdische Ärztin gelogen. Seitdem steht sie auf einem Zettel der SS als Frau Pichler.', pinto_stumm: 'Du hast in Drvar geschwiegen, als ein SS-Mann eine Ärztin nach ihrem Namen fragte. Sie hat ihn selbst gesagt: Pinto.',
  drvar_mit: 'Du bist am Abend von Drvar mit den anderen zum Friedhof gelaufen.', drvar_blieb: 'Du bist am Abend von Drvar im Spital geblieben, als die Partisanen zurückkamen.', drvar_weg: 'Das Spital von Drvar ist von Granaten getroffen worden, weil aus seinen Fenstern geschossen wurde.', drvar_getragen: 'Du hast als Gefangener der Partisanen eine Trage von Drvar bis in die Wälder am Grmeč getragen.', drvar_matz: 'Du bist in Drvar bei den deutschen Verwundeten geblieben, bis die eigenen Leute kamen.', drvar_kolbe: 'Kolbe von der SS hat in Drvar gesagt, er habe dich an dem Tag nicht gesehen.',
  zweihundert: 'Du bist im Februar 1944 mit einer weißen Fahne zu einem deutschen Graben hinübergegangen.', weg_nein: 'Du bist im Februar 1944 nicht zu dem deutschen Graben hinübergegangen, aus dem dich einer beim Namen gerufen hat.', weg_wahr: 'Du hast im Graben die Wahrheit über die Gefangenschaft gesagt.', weg_schoen: 'Du hast im Graben von der Gefangenschaft nur erzählt, was auf dem Flugblatt steht.', weg_zettel: 'Du hast im Graben nichts versprochen, nur die Passierscheine hingelegt.',
  weg_ostap: 'Du hast Ostap aus Moryntsi mit herübergenommen, als Obergefreiten Otto Stapf.', weg_ostap_da: 'Du hast Ostap, der den Weg durch die Minen kannte, im deutschen Graben gelassen.', weg_ostap_tot: 'Ostap aus Moryntsi ist auf dem Feld geblieben, unter dem Namen Otto Stapf.', weg_kalina: 'Du hast dir das Wort Kalina gemerkt.', weg_himbeere: 'Du hast dem Posten die falsche Beere gesagt. Seitdem nannten sie dich Malina.', weg_alle: 'Alle, die dir über das Feld gefolgt sind, sind angekommen.', weg_krohn: 'Auch Krohn, der dich hängen wollte, ist dir über das Feld gefolgt.', weg_priebe: 'Du hast Priebe über das Feld gebracht. Sein Vater hat einmal deinen Fokker umgedreht.', weg_brief: 'Ein Arzt hat dir im Graben einen Brief an seine Frau in Husum mitgegeben.',
  brodskaja_gesagt: 'Du hast Brodskaja gesagt, dass du an jenem Montag über Kiew geflogen bist.', brodskaja_stumm: 'Du hast Brodskaja nicht gesagt, dass du an jenem Montag über Kiew geflogen bist.', stapf_luege: 'Du hast behauptet, dass du Otto Stapf aus Glogau kennst.', stapf_wahr: 'Du hast Brodskaja gesagt, wer Otto Stapf wirklich ist. Sie hat trotzdem Stapf geschrieben.',
  weisses_band: 'Du bist im September 1944 in einem Lastensegler nach Oosterbeek gekommen, als Henry Wayland.', band_mitte: 'In Oosterbeek hast du Kurt Lang vorn gehen lassen.', band_wahr: 'In Oosterbeek hast du einem Gefangenen gesagt, dass ihr geht. Er hat gehustet.', band_luege: 'In Oosterbeek hast du einen Gefangenen belogen, und er hat Alarm geschlagen.', band_stumm: 'In Oosterbeek hast du nur den Finger auf den Mund gelegt.', band_haus: 'Tansley ist im Pfarrhaus von Oosterbeek geblieben, im Trockenen.', band_mit: 'Tansley wollte im Pfarrhaus von Oosterbeek bleiben. Du hast Nein gesagt.', band_platz: 'Am Rhein hast du deinen Platz im Boot hergegeben.', band_aussen: 'Du bist außen an einem Sturmboot über den Rhein gekommen.', band_kurt: 'Am Rhein hat Kurt Lang seinen Platz im Boot hergegeben.', band_alle: 'Am weißen Band hast du keinen verloren.', band_viele: 'Am weißen Band hast du nicht alle bis zum Fluss gebracht.', band_wenige: 'Am weißen Band hast du die meisten im Wald verloren.', band_ruf: 'In Oosterbeek hast du deutsche Posten angeschnauzt, und sie haben sich entschuldigt.', band_kurtweg: 'Kurt Lang ist im Wald bei Oosterbeek stehen geblieben, und du bist ohne ihn weitergegangen.', band_spaet: 'Am Rhein war das letzte Boot schon weg.', band_arzt_wahr: 'Ein deutscher Stabsarzt in Apeldoorn wusste, wer du bist, und hat es nicht aufgeschrieben.', band_arzt_stumm: 'In Apeldoorn hast du vier Wochen lang geschwiegen, auch als dich einer auf Deutsch gefragt hat.',
  vassieux_alle: 'In Vassieux hast du alle achtzehn Leute vom Landefeld in den Wald gebracht.', vassieux_viele: 'In Vassieux hast du die meisten Leute vom Landefeld in den Wald gebracht.', vassieux_wenige: 'In Vassieux haben nur wenige vom Landefeld den Wald erreicht.', vassieux_diop: 'In Vassieux hat Sergeant Diop dir beim ersten Ruf geglaubt.', vassieux_wasser: 'Auf dem Vercors hast du nachts Wasser geholt, an den deutschen Posten vorbei.', vassieux_parole: 'Auf dem Vercors hat dich ein deutscher Posten für einen Kameraden gehalten.', vassieux_durst: 'Auf dem Vercors hat dich ein deutscher Posten trinken und gehen lassen.',
  liste44_wahr: 'Du hast Frau Wendt gesagt, warum man nur die Namen vom Ende des Alphabets geholt hat.', liste44_stumm: 'Du hast Frau Wendt gesagt, du wüsstest nichts von einer Liste.',
  schnur_raus: 'Lene kam in der Nacht, in der das Haus brannte, durch den Keller des Nachbarhauses ins Freie.', schnur_blind: 'Lene brachte den kriegsblinden Herrn Kalinke aus dem brennenden Haus.', schnur_allein: 'Im zweiten Stock hatte jemand geklopft. Lene ging weiter.', schnur_kinder: 'Als die unterste Kerze ausging, hob Lene die Kinder ins obere Bett.', schnur_hand: 'Lene legte die Hand des Luftschutzwarts an die Wand, bis er das Klopfen spürte.', schnur_olena: 'Lene gab der Ostarbeiterin Olena die Hacke, obwohl Olena nicht im Schutzraum sein durfte.', schnur_selbst: 'Lene schlug die Kellerwand selbst ein, weil ihr keiner glaubte.',
  noetzel_schein: 'Lene bescheinigte dem Luftschutzwart Nötzel, was er sich wünschte.', noetzel_wahr: 'Lene bescheinigte dem Luftschutzwart Nötzel genau das, was gewesen war.', noetzel_nichts: 'Lene gab dem Luftschutzwart Nötzel den Zettel leer zurück.',
  ham_ab: 'Du hast über dem brennenden Hamburg einen Bomber abgeschossen.', ham_geruch: 'Du hast das brennende Hamburg aus viertausend Metern gerochen.', ham_jagt: 'Du bist in der Hamburger Feuernacht oben geblieben, bis der Tank leer war.', ham_landet: 'Du bist in der Hamburger Feuernacht in Stade gelandet, um löschen zu fahren.',
  herta_kind: 'Du hast im Juli 1943 in Hamburg ein Kind aus einem Kanal gebracht.', herta_beide: 'Du hast im Juli 1943 in Hamburg eine Frau und ein Kind aus einem Kanal geholt.', herta_gesagt: 'Du hast dem Suchdienst gesagt, was das Kind aus dem Kanal damals gerufen hat.',
  nebel_beide: 'Du hast im Dezember 1943 mit Radeke im Nebel nach einem Landeplatz gesucht.', nebel_allein: 'Du hast Radeke im Dezember 1943 springen lassen und bist allein in den Nebel gegangen.', nebel_sprung: 'Du bist im Dezember 1943 über dem Nebel mit dem Fallschirm ausgestiegen.', nebel_see: 'Du hast deine Maschine in einen See fliegen lassen, damit sie niemandem auf das Dach fällt.', nebel_radeke: 'Radeke ist dir in den Nebel gefolgt und nicht angekommen.', wilde_sau_namen: 'Du hast 1943 neunundzwanzig Namen unter einen Bericht gesetzt.',
  edna_gelesen: 'Du hast im März 1944 den Namen „Edna May“ an einem Bomber gelesen.', edna_flaeche: 'Du hast der „Edna May“ in die Fläche geschossen. Sechs von sieben sind ausgestiegen.', edna_rumpf: 'Du hast der „Edna May“ in die Mitte geschossen.', edna_lass: 'Du hast die „Edna May“ nach Hause fliegen lassen.', edna_zettel: 'Du hast einen Zettel mit dem Namen „Edna May“ und einer Uhrzeit aufgehoben.', edna_grab: 'Durch deinen Zettel hat ein Grab bei Gießen einen Namen bekommen.',
  schwein_werfer: 'Du hast bei Schweinfurt Raketen in einen Bomberpulk geschossen.', schwein_vorn: 'Du hast deinen Schwarm bei Schweinfurt von vorn in die Bomber geführt.', schwein_hinten: 'Du hast deinen Schwarm bei Schweinfurt von hinten in die Bomber geführt.', schwein_zilken: 'Zilken ist an seinem vierten Tag brennend abgesprungen.', schwein_schuss: 'Du hast auf einen Bomber geschossen, der die Räder ausgefahren hatte.', schwein_raeder: 'Du bist neben einem Bomber hergeflogen, der die Räder ausgefahren hatte, bis alle draußen waren.',
  harmonika_krause: 'Frau Krause von nebenan hat Weihnachten 1943 gehört, wie in der Laube jemand Mundharmonika spielt, und nichts gesagt.', harmonika_kreide: 'Mahnke hat an die Tür der Laube ein Kreuz aus Kreide gemacht.', harmonika_gedeckt: 'Frau Krause hat Mahnke gesagt, sie habe selbst gesungen.', harmonika_choral: 'Achims Lied zu Chanukka ist in der Bombennacht für Mahnke zu einem Choral von Luther geworden.', harmonika_fenster: 'Achim hat eine Bombennacht lang bei Frau Krause gesessen, und keiner von beiden hat etwas gesagt.',
  harmonika_bleibt: 'Achim ist in der Laube in Britz geblieben, und freitags stand Suppe am Zaun.', harmonika_fort: 'Du hast Achim an Heiligabend 1943 zu einer Buchbinderin nach Moabit gebracht.', harmonika_dank: 'Achim hat Frau Krause das vierte Stück der Kerze in die Suppenkanne gelegt.',
  nadel_gehoert: 'Der Mann im Keller von Trent Park hat gehört, was Kessenich dir über den Zug aus Breslau erzählt hat.', nadel_kaunas: 'Was Kessenich über Kowno erzählt hat, liegt in London auf einer Schallplatte.', nadel_rakete: 'Von welchem Bahnhof die Raketen auf London kamen, hat der Mann im Keller mitgeschnitten.', nadel_zement: 'Auf einer Platte in London erzählt ein Kapitän von den Häftlingen, die in Farge Zement tragen, bis sie umfallen.', nadel_archiv: 'Die Aussage über den Zug aus Breslau liegt in einem Schrank, der geheim ist.', nadel_abschrift: 'Sergeant Arnold hat Kessenichs Worte abgeschrieben und im Schuh aus dem Haus getragen.', nadel_tuer: 'Sergeant Arnold ist aus dem Keller heraufgekommen, um Kessenichs Gesicht zu sehen.', nadel_nein: 'Du hast Kessenich gesagt, dass es nicht unter euch bleibt.', nadel_lampe: 'Du hast Kessenich auf die Lampe hingewiesen.', nadel_salz: 'Du hast mit Kessenich weiter gefrühstückt.',
  dreissig_viele: 'Im Herbst 1944 hatten sechs Neue in deiner Gruppe dreißig Stunden Benzin. Im November lebten noch mindestens vier.', dreissig_wenige: 'Von den sechs Neuen im Herbst 1944 waren im November nur noch wenige da.', dreissig_keiner: 'Von den sechs Neuen im Herbst 1944 lebte im November keiner mehr.', dreissig_gemeldet: 'Du hast der Division gesagt, warum du weniger Maschinen meldest, als befohlen war.', dreissig_motor: 'Du hast der Division Motorschäden gemeldet, die es nicht gab, damit die Neuen nicht fliegen mussten.', dreissig_ertappt: 'Ein Prüfer hat sich deine Motorschäden angesehen und keine gefunden.', dreissig_alle: 'Du hast die Neuen losgeschickt, weil es befohlen war.', dreissig_polczyk: 'Der Gefreite Polczyk aus Kattowitz hat den Herbst 1944 überlebt.', dreissig_mueck: 'Der Gefreite Mückenhaupt, der auf dem Telefonbuch von Dortmund saß, hat den Herbst 1944 überlebt.', dreissig_zahl: 'Du hast den Eltern geschrieben, wie viele Übungsstunden ihr Sohn hatte.', dreissig_vordruck: 'Den Eltern der gefallenen Neuen hast du den Vordruck geschickt.',
  gej_flak: 'Die eigene Flak hat dich im Mai 1944 getroffen.', gej_deckt: 'Du hast deinen Rottenflieger im Mai 1944 beim Landen gedeckt.', gej_zuerst: 'Du bist im Mai 1944 vor deinem Rottenflieger gelandet.', gej_kahle: 'Kahle ist im Mai 1944 in einem Kohlfeld gelandet.', gej_kahle_tot: 'Kahle ist im Mai 1944 beim Landen abgeschossen worden.', gej_bahn: 'Du bist im Mai 1944 auf einer Autobahn gelandet.', gej_lockt: 'Du hast drei Mustangs hinter dir hergezogen, damit dein Rottenflieger landen kann.',
  nor_strand: 'Du bist am 6. Juni 1944 den Strand entlanggeflogen und hast geschossen.', nor_zaehlt: 'Du hast am 6. Juni 1944 Schiffe gezählt.', nor_gezaehlt: 'Du hast am 6. Juni 1944 achthundert Schiffe gemeldet, dann war der Bleistift ab.', nor_hinrichs: 'Hinrichs hat seine Maschine am 6. Juni 1944 zwischen die Landungsboote gesetzt und die Hände gehoben.',
  praefektur: 'Du bist am 24. August 1944 über das besetzte Paris geflogen.', ten_hof: 'Du hast einen Zettel in den Hof der Pariser Polizeipräfektur geworfen.', ten_dach: 'Dein Zettel für die Pariser Polizeipräfektur ist auf einem Dach gelandet.', ten_ampullen: 'Ein Beutel Morphium ist heil im Garten des Hôtel-Dieu angekommen.', ten_scherben: 'Ein Beutel Morphium ist vor dem Hôtel-Dieu auf dem Pflaster zersprungen.', ten_heim: 'Du hast das Morphium für das Hôtel-Dieu wieder mit nach Hause gebracht.',
  warschau_david: 'David Harlow hat dir 1944 von Warschau erzählt.', warschau_kanal: 'David Harlow ist 1944 durch die Kanäle von Warschau geführt worden, von einem Kind mit einer Kerze.', war_platz: 'David Harlows zwölf Behälter sind auf dem Krasiński-Platz gelandet.', war_stadt: 'David Harlows Behälter sind zwei Straßen neben dem Lampenkreuz gelandet.', war_daneben: 'David Harlows Behälter sind bei den Deutschen gelandet.', war_ab: 'David Harlow hat seine Behälter über Warschau im Notwurf verloren.', war_vorbei: 'David Harlow hat seine Behälter aus Warschau wieder nach Italien gebracht.',
  kom_prall: 'Der Startwagen einer Me 163 ist dir gegen den Bauch der Maschine gesprungen.', kom_treffer: 'Du hast mit einem Raketenflugzeug getroffen.', kom_vorbei: 'Du bist mit einem Raketenflugzeug an einem Bomber vorbeigeschossen.', kom_laesst: 'Du hast mit einem Raketenflugzeug über einem lahmen Bomber abgedreht.', kom_heim: 'Du hast ein Raketenflugzeug ohne Motor nach Hause gebracht.',
  now_treffer: 'Du hast mit einem Düsenjäger einen Bomber abgeschossen.', now_gasse: 'Du bist mit einem Düsenjäger durch die Flakgasse von Achmer gelandet.', now_hesepe: 'Du bist mit einem Düsenjäger nach Hesepe ausgewichen.', now_schirm: 'Du bist aus einem Düsenjäger ausgestiegen.', now_flak: 'Die eigenen Kanoniere haben deinen Düsenjäger getroffen.', now_aus: 'Dir ist über Achmer ein Triebwerk ausgegangen.', brannigan_freund: 'Du hast dem Amerikaner Brannigan gesagt, dass du der mit der gelben Nase warst.', scherhorn_briefe: 'Du hast zwanzig Familien geschrieben, dass es die Kampfgruppe Scherhorn nie gegeben hat.', fetzen_wahr: 'Du hast Marie Kučerová geschrieben, wessen Namen in ihrem Glas liegen.', edna_ja: 'Du hast nach dem Krieg zugegeben, dass du die „Edna May“ abgeschossen hast.', edna_gesagt: 'Du hast dem Piloten der „Edna May“ gesagt, wer damals unter ihm hing.', raeder_ja: 'Du hast dem Amerikaner Brannigan gesagt, dass der mit der gelben Nase es gewusst hat.', kahle_gesagt: 'Du hast Kahles Vater gesagt, dass du oben hättest bleiben müssen.', schaufeln: 'Du hast einem General drei hohle Turbinenschaufeln auf den Tisch gelegt.',
  ag_punkt: 'Du hast drei Agenten genau auf ein Partisanendorf abgesetzt. Vier Wochen später war das Dorf verbrannt.', ag_wald: 'Du hast drei Agenten über einem leeren Wald abgesetzt.', ag_weit: 'Du bist an den drei Feuern eines Partisanendorfs vorbeigeflogen.', ag_heim: 'Du hast drei Agenten wieder nach Hause gebracht und „Nebel“ gemeldet.',
  raeder_zweifel: 'Du hast gesehen, dass die Leuchtspuren bei Scherhorn alle in dieselbe Richtung gingen.', raeder_durch: 'Du hast den Tausendfüßler auf vier Metern Höhe wieder hochgezogen, als die Lampen ausgingen.', raeder_weg: 'Du bist über den zweiundzwanzig Lampen umgekehrt.', raeder_gelandet: 'Du bist bei der erfundenen Kampfgruppe Scherhorn gelandet.', scherhorn_fehler: 'Du hast den Russen einen Funkspruch mit einem Fehler geschrieben, den niemand verstanden hat.', scherhorn_theater: 'Du hast gemeldet, dass die Kampfgruppe Scherhorn ein Theater ist.',
  jul_stern: 'Du hast Theresienstadt aus der Luft gesehen.', jul_gelesen: 'Du hast am 20. Juli 1944 einen versiegelten Umschlag geöffnet. Dein eigener Name stand darin.', jul_zerrissen: 'Du hast am 20. Juli 1944 eine Liste mit vierzig Namen über Böhmen zerrissen.', jul_gewartet: 'Du hast am 20. Juli 1944 über Wien auf grünes Licht gewartet.', jul_rot: 'Du bist am 20. Juli 1944 in Wien bei Rot gelandet.',
  br_sofort: 'Eine Brücke über die Beresina ist gesprengt worden, während noch Verwundete drüben waren.', br_bauern: 'Eine Brücke über die Beresina ist gesprengt worden, nachdem die Sanitätswagen herüben waren.', br_gewartet: 'Du hast mit einem Sprengbefehl gewartet, bis der Letzte über die Beresina war.', br_daneben: 'Dein Sprengbefehl ist in die Beresina gefallen.', br_zuspaet: 'Du hast mit einem Sprengbefehl so lange gewartet, bis die Panzer auf der Brücke waren.', br_gelogen: 'Du hast an der Beresina einen Befehl vom Korps erfunden.', br_gegeben: 'Du hast Feldwebel Runge den Sprengbefehl in die Hand gegeben.', runge_frei: 'Du hast dich vor einem Kriegsrichter vor Feldwebel Runge gestellt.', runge_weg: 'Du hast vor einem Kriegsrichter geschwiegen. Feldwebel Runge kam in eine Strafkompanie.',
  st_zwei: 'Nina hat zehn Kinder von einem zugefrorenen See geholt.', st_rest: 'Nina hat acht Kinder von einem zugefrorenen See geholt und zwei für die nächste Maschine dagelassen.', st_leise: 'Nina ist mit Kindern an Bord lautlos über die Front geglitten.', st_treffer: 'Ninas Maschine ist mit Kindern an Bord getroffen worden.', st_heim: 'Nina hat die Kinder aus Polozk nach Hause gebracht.', stern_erzaehlt: 'Nina hat dir von den Kindern aus Polozk erzählt.', stern_gesagt: 'Du hast den Deutschen über Lautsprecher von den Kindern aus Polozk erzählt.',
  brand_gesagt: 'Du hast dem Vater eines Bordfunkers gesagt, dass du wusstest, wie die He 177 brennt.',
  sultanine_kohl: 'Du hast der Schildkröte Sultanine 1943 einen Lastwagen voll Kohl besorgt.', sultanine_karten: 'Du hast dem Wärter Lüdecke 1943 deine Lebensmittelkarten für die Schildkröte gegeben.',
  hamburg: 'Du hast im Juli 1943 Hamburg brennen sehen.', name_am_rumpf: 'Du hast einen Bomber abgeschossen, dessen Namen du lesen konntest.', juli20: 'Du warst am 20. Juli 1944 dabei.', juli20_zuschauer: 'Du hast am 20. Juli 1944 abgewartet.', liste_verbrannt: 'Du hast am 20. Juli 1944 eine Liste verbrannt.',
  egon_verraten: 'Du hast Egon von Rathen 1944 belastet.', egon_tot: 'Egon von Rathen wurde hingerichtet.', vassieux: 'Du warst im Juli 1944 in Vassieux.', normandie: 'Du bist am 6. Juni 1944 über den Strand geflogen.', nowotny: 'Du hast das erste Düsenjagdkommando fliegen sehen.', agentin: 'Du hast eine Agentin abgesetzt und den Ort falsch angegeben.',
  lautsprecher: 'Du hast 1944 über Lautsprecher zur eigenen Front gesprochen.', untergetaucht: 'Du hast 1944 ohne Namen in Berlin gelebt.', brot_geteilt: 'Im Lager hat jemand sein Brot mit dir geteilt.', dresden_hamburg_lene: 'Du hast Lene aus einem brennenden Haus geholt.', beutefallschirm: 'Du hast einen abgesprungenen Amerikaner vor dem Mob geschützt.', mob: 'Du bist weitergegangen, als Leute aus einem Dorf einen abgesprungenen Flieger erschlagen haben.',
  mob_tot: 'Du hast im Spätsommer 1944 einen Amerikaner aus einem Apfelbaum geschnitten, und er ist auf der Dorfstraße gestorben.', mob_nieder: 'Du hast dich 1944 in Kleinenholte vor einen Amerikaner gestellt, bis dich ein Stein umgeworfen hat. Danach haben sie ihn erschlagen.', mob_platt: 'Leo Hegemann aus Quincy hat auf der Straße von Kleinenholte Platt gesprochen, weil du es ihm geraten hast.', mob_stumm: 'Du hast Leo Hegemann gesagt, er soll in Kleinenholte kein Platt sprechen.', mob_huels: 'Frau Hülsmann hat dir den Namen ihrer Tochter gesagt und ist mit ihrem Spaten nach Hause gegangen.', mob_tewes: 'Tewes von der Landwacht ist neben euch hergegangen, was nicht verboten war.', mob_wessel: 'Der Schmied von Kleinenholte hat seinen Hammer sinken lassen, wegen seines Sohns.', mob_viele: 'In Kleinenholte sind die meisten umgekehrt, wenn man sie einzeln angesprochen hat.', mob_schlimm: 'Leo Hegemann ist in Kleinenholte schwer verletzt worden.', mob_heil: 'Leo Hegemann ist fast unverletzt durch Kleinenholte gekommen.', mob_notiz: 'Du hast den Namen des Ortsgruppenleiters Bökamp auf einem Zettel im Soldbuch.', mob_gemeldet: 'Bökamp hat dich gemeldet, weil du einen Flieger geschützt hast.', mob_bericht: 'Du hast den Feldwebel „erschlagen“ schreiben lassen, mit Bleistift, an den Rand.', mob_luege: 'Du hast gesagt, der Amerikaner in Kleinenholte sei abgestürzt.',
},
einsaetze: { // Einsätze am Akt: Schreibweise in 01.js
  mob44: { modul: 'boden', n: 'Der Apfelbaum', art: 'Einsatz zu Fuß', wahl: ['Selbst zum Baum gehen.', 'Die Stunde nur erzählen lassen.'], laedt: 'Ein Dorf in Westfalen, ein Fallschirm in einem Apfelbaum, und zwanzig Leute mit dem, was gerade in der Nähe war …', probe: { stn: 'rv' }, schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Spätsommer 1944, wenn er in Berlin, in der Reichsverteidigung, bei den Strahlflugzeugen oder bei den Wilden Sauen ist. Zwei Jahre später fragt ein Gericht in Dachau, wer unter dem Baum gestanden hat.', meldet: 'mob_platt mob_stumm mob_huels mob_tewes mob_wessel mob_viele mob_schlimm mob_heil mob_notiz mob_gemeldet', raffer: [
    { g: 1.2, aus: 'lebt', w: 'mob_platt, mob_huels, mob_wessel, mob_viele, mob_heil, mob_notiz', t: 'Du schneidest ihn los, und dann gehst du rückwärts durch ein ganzes Dorf. Du redest mit jedem einzeln: nach dem Namen der Tochter, nach dem Knecht, nach dem Sohn bei Witebsk. Einer nach dem anderen hat plötzlich zu Hause zu tun. Als die Sirene geht, steht ihr zwei allein auf der Straße, und er spricht das Platt seiner Großmutter. An der Milchrampe hält ein Wagen vom Fliegerhorst.' },
    { g: 1, aus: 'lebt', w: 'mob_stumm, mob_tewes, mob_schlimm, mob_gemeldet', t: 'Du schreist etwas von Befehl und Luftwaffe, und bis zum Spritzenhaus hilft es. Danach helfen nur noch deine Schultern. Zwei Steine sind für ihn, drei für dich. Ein alter Mann mit einer Jagdflinte geht neben euch her und schwört, dass er nichts tut. Als der Wagen kommt, müsst ihr ihn zu zweit hinaufheben.' },
    { g: .8, aus: 'tot', w: 'mob_platt, mob_wessel', t: 'Bis zur Kirche geht es gut. Dann kommt Entwarnung, und sie kommen aus den Häusern, und es sind mehr als vorher. Er redet mit ihnen, in ihrem eigenen Platt, und ein paar bleiben stehen. Einer steht hinter ihm. Du siehst den Arm, und du bist auf der falschen Seite.' },
    { g: .5, aus: 'nieder', w: 'mob_stumm', t: 'Du stellst dich vor ihn, und sie treffen dich, einmal, zweimal, dann hörst du auf zu zählen. Es ist keine Wut in deinem Rücken, nur Leute. Das Letzte, was du siehst, ist ein Paar Holzschuhe, sauber geputzt.' }] },
  lazarett44: { modul: 'boden', n: 'Zwei Türen', art: 'Einsatz zu Fuß', wahl: ['Matz selbst hineinziehen.', 'Den Tag nur erzählen lassen.'], laedt: 'Ein Schulhaus, neun Betten, und auf jeder Seite des Hauses eine andere Armee …', probe: { stn: 'kg200' }, schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Mai 1944, wenn er Lastensegler fliegen kann und in Berlin oder bei den Sonderaufträgen sitzt. Was er im Haus getan hat, liegt nach dem Krieg auf einem Schreibtisch und steckt in einem Brief aus Haifa.', meldet: 'haus_ohne haus_alle haus_viele haus_wenige haus_matz haus_josip pinto_gedeckt pinto_stumm', raffer: [
    { g: 1.2, aus: 'geblieben', w: 'haus_ohne, haus_viele, haus_matz, haus_josip, pinto_gedeckt', t: 'Du ziehst Betten. Erst klirrt es, dann kommen die Schüsse, und dazwischen liegt eine Sekunde, in der man ein Bett einen Meter weit bekommt. Du redest einen Maschinengewehrtrupp aus dem Haus, dann noch einen. Drei Pistolen kochen im Waschkessel. Am Abend wechselt die Tür, durch die sie kommen, und du siehst unter die Decken deiner eigenen Leute.' },
    { g: .7, aus: 'geblieben', w: 'haus_alle, haus_matz, haus_josip, pinto_gedeckt', t: 'Bis Mittag stehen alle Betten im Flur, Kopf an Fuß, wie Boote in einem Hafen. Mittags holst du Josip von hinten herein und einen von euch von vorn, und Milka legt sie nebeneinander, weil sonst kein Platz ist. Als Kolbe geht, bleibst du stehen. Danach kommt dieselbe Durchsuchung noch einmal, nur auf Serbokroatisch.' },
    { g: 1.1, aus: 'mit', w: 'haus_ohne, haus_viele, haus_matz, haus_josip, pinto_gedeckt', t: 'Den ganzen Tag gehst du zwischen Küche und Flur hin und her, mit Wasser, mit Laken, mit fremden Pistolen. Zweimal fällt Putz von der Decke. Gegen vier ruft Kolbe zum Abmarsch, und du läufst mit ihm über die Wiese zum Friedhof. Hinter dir macht jemand die Tür zu, damit es nicht zieht.' },
    { g: 1, aus: 'mit', w: 'haus_viele, haus_matz, pinto_stumm', t: 'Du ziehst Matz ins Haus und dann ein Bett nach dem anderen in den Flur. Als der mit dem Foto nach dem Namen der Ärztin fragt, sagst du nichts, und das hört man sehr gut. Am Nachmittag läufst du mit Kolbe zum Friedhof und siehst dich nicht um.' },
    { g: .7, aus: 'mit', w: 'haus_wenige, pinto_stumm', t: 'Du kommst nicht nach. Wenn du an einem Fenster fertig bist, klirrt das nächste. Aus der Küche schießt eine Stunde lang ein Maschinengewehr, und die Antwort darauf bekommen die Betten. Gegen Abend sind mehr Betten leer als belegt.' },
    { g: .4, aus: 'getroffen', w: 'haus_wenige, pinto_stumm', t: 'Dreimal schießt jemand aus diesem Haus, und dreimal kommt eine Granate zurück. Nach der dritten hat es keine Vorderseite mehr und auch keine Hintertür.' },
    { g: .4, aus: 'verwundet', w: 'haus_viele, haus_matz, pinto_gedeckt', t: 'Du ziehst gerade ein Bett, als es klirrt, und du bist nicht schnell genug. Danach liegst du im Flur, zwischen denen, die du selbst dort hingezogen hast.' } ] },
  weg44: { modul: 'boden', n: 'Zweihundert Schritte', art: 'Einsatz zu Fuß', wahl: ['Selbst über das Feld gehen.', 'Nur erzählen lassen.'], laedt: 'Tauwetter, ein Feld voller Minen, und hinter dir läuft ein Tango …', probe: { stn: 'bao44' }, schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Februar 1944, wenn er nach der Gefangennahme im Osten durch den Lautsprecher spricht. Was er im Graben gesagt hat, bekommt er nach dem Krieg zurück: in Husum, in Johannisthal und am Bahnhof Zoo.', meldet: 'weg_wahr weg_schoen weg_zettel weg_ostap weg_ostap_da weg_ostap_tot weg_kalina weg_himbeere weg_alle weg_krohn weg_priebe weg_brief', raffer: [
    { g: 1.2, aus: 'heim', w: 'weg_wahr, weg_ostap, weg_kalina, weg_alle, weg_krohn, weg_priebe, weg_brief', t: 'Du gehst aufrecht, die Fahne hoch, und bleibst stehen, sobald es hell wird. Priebe ruft dir den Weg zu, Stück für Stück, um ein Pferd herum und an einem Panzer vorbei. Im Graben fragen sie, wie es bei den Russen ist, und du sagst es ihnen. Danach stellt der, der dich hängen wollte, sein Gewehr an die Wand. Zurück geht ihr in deinen eigenen Stapfen, darin steht Wasser, und das glänzt. Einer sagt den ganzen Weg lang einen Namen vor sich hin, der nicht seiner ist.' },
    { g: 1, aus: 'heim', w: 'weg_schoen, weg_ostap, weg_himbeere, weg_alle, weg_priebe, weg_brief', t: 'Zweihundert Schritte, und bei jedem hörst du die Platte. Im Graben erzählst du von Brot und einem Arzt, und drei ganz Junge greifen nach ihren Rucksäcken. Zurück geht ihr in deinen Stapfen. Am russischen Draht fragt ein Posten nach der Beere, und du nimmst die falsche.' },
    { g: 1, aus: 'heim', w: 'weg_schoen, weg_ostap_da, weg_kalina, weg_alle, weg_priebe, weg_brief', t: 'Einer im Graben kennt jede Mine, denn er hat sie legen müssen. Er ist aus dem Dorf hinter dem Wald, und für ihn gilt dein Passierschein nicht. Er zeichnet dir den Rückweg in den Lehm. Als ihr auf halbem Weg seid und die Platte aussetzt, hörst du ihn drüben husten.' },
    { g: 1, aus: 'heim', w: 'weg_zettel, weg_ostap, weg_himbeere, weg_priebe, weg_brief', t: 'Du versprichst ihnen nichts und legst nur die Passierscheine auf eine Kiste. Zurück geht es gut, bis zum Trichter. Dann geht eine Leuchtkugel auf, und einer bleibt nicht liegen, sondern läuft. Die anderen steigen von da an noch genauer in deine Stapfen.' },
    { g: .6, aus: 'heim', w: 'weg_wahr, weg_ostap_tot, weg_kalina, weg_krohn, weg_priebe, weg_brief', t: 'Im Graben sagst du die Wahrheit, und danach kommen weniger mit, als du gehofft hast. Auf dem Rückweg schießt das Maschinengewehr zweimal über euch weg und einmal nicht. Ostap war der Letzte in der Reihe. Er hat bis zuletzt aufgepasst, dass keiner danebentritt.' },
    { g: .5, aus: 'allein', w: 'weg_wahr, weg_ostap_tot, weg_kalina, weg_brief', t: 'Zurück gehst du zu schnell. Du hörst sie hinter dir, dann hörst du sie nicht mehr, und du denkst, das ist die Musik. Am russischen Draht drehst du dich um.' },
    { g: .7, aus: 'verwundet', w: '', t: 'Es wird hell, und du bleibst nicht stehen. Du denkst, die paar Schritte noch. Drüben schreit jemand: „Nicht schießen!“, und jemand anders hat schon.' },
    { g: .5, aus: 'verwundet', w: 'weg_schoen, weg_ostap, weg_brief', t: 'Sieben Mann gehen hinter dir, in deinen Stapfen. Drüben haben sie es gemerkt. Als die Leuchtkugel steigt, rufst du: „Hinlegen!“, und alle liegen. Nur du stehst noch und siehst nach, ob alle liegen.' },
  ] },
  jabo44: { modul: 'boden', n: 'Jagdbomber', art: 'Am Steuer, von oben', wahl: ['Selbst fahren.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Ein Lastwagen, dreißig Kilometer bis zur Seine, und ein Himmel ohne eine einzige Wolke …', probe: { stn: 'norm' }, schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag, wenn er 1944 bei den Jägern in Nordfrankreich ist. Was auf dem Dach gestanden hat, fragt ihn 1948 ein englischer Flieger, zwischen zwei Säcken Kohle.', meldet: 'jabo_kreuz jabo_zweige jabo_hinaus jabo_geblieben jabo_wahr jabo_vorbei jabo_schlange jabo_alle jabo_wenige jabo_motor jabo_leben jabo_geglaubt jabo_gelesen', raffer: [
    { g: 2, aus: 'faehre', w: 'jabo_kreuz, jabo_hinaus, jabo_vorbei, jabo_schlange, jabo_geglaubt, jabo_motor, jabo_alle', t: 'Das Kreuz auf dem Dach ist mit dem Zirkel gezogen. Beim ersten Mal steht ihr offen auf der Straße, die Hände auf den Knien, und die Maschine zieht hoch, ohne zu schießen. An der Kreuzung hält euch ein Stabsarzt an, mit acht Mann auf einem Heuwagen. Er hebt die Plane. Danach fahrt ihr weiter, und bis zur Fähre redet keiner.' },
    { g: 2, aus: 'faehre', w: 'jabo_kreuz, jabo_geblieben, jabo_wahr, jabo_gelesen, jabo_leben, jabo_alle', t: 'Unter den Ulmen bleibt ihr stehen, neben einem Karren mit drei Kindern. Danach ist es still, und dann ruft eine Frau drei Namen. An der Kreuzung liegen acht Mann auf einem Heuwagen. Du lässt den Motor in den Graben kippen. Von da an stimmt das Kreuz. Im Wald über der Seine hört einer mitten im Schießen auf.' },
    { g: 2, aus: 'faehre', w: 'jabo_zweige, jabo_hinaus, jabo_wahr, jabo_gelesen, jabo_leben', t: 'Ihr fahrt von Baum zu Baum, halbe Apfelbäume auf dem Dach. Als eine Familie unter denselben Ulmen steht, fahrt ihr wieder hinaus. An der Kreuzung nimmt ein Arzt zwei Bettlaken und eine Flasche Jod, und aus dem Lastwagen wird ein Sanka. Beim nächsten Mal steht ihr offen auf der Straße und seht dem Flieger entgegen. Er sieht zurück.' },
    { g: 2, aus: 'zufuss', w: 'jabo_zweige, jabo_geblieben, jabo_vorbei, jabo_wenige', t: 'Der Dritte trifft den Tank. Ihr liegt im Graben und seht zu, wie der Wagen brennt, und die Äpfel auf dem Dach platzen in der Hitze, einer nach dem anderen. Am Abend seid ihr zu Fuß in einem Wald voller stehender Wagen, und neun von euch gehen, und die anderen werden getragen.' },
    { g: 1, aus: 'zufuss', w: 'jabo_kreuz, jabo_hinaus, jabo_vorbei, jabo_geglaubt', t: 'Zweimal glauben sie dem Kreuz. Beim zweiten Mal fliegt er so tief, dass du seine Brille siehst, und er sieht unter die Plane. Beim dritten Mal kommt er von hinten. Als der Wagen brennt, steht auf dem Dach das Kreuz noch eine ganze Weile, bis die Plane nachgibt.' },
    { g: 1, aus: 'gefangen', w: 'jabo_zweige, jabo_hinaus, jabo_vorbei, jabo_wenige', t: 'Auf der offenen Straße siehst du den Schatten zu spät. Es klingt, als würfe jemand Kies gegen das Blech. Dann liegst du neben dem Wagen und wunderst dich, dass der Himmel auf einmal so still ist.' },
  ] },
  band44: { modul: 'boden', n: 'Weißes Band', art: 'Einsatz zu Fuß', wahl: ['Selbst vorn gehen.', 'Nur erzählen lassen.'], laedt: 'Regen, ein Wald bei Oosterbeek, und hinter dir acht Mann, von denen jeder einen Kittel festhält …', probe: { stn: 'aeu' }, schluss: 'Im Leben von Hannes Wieland kommt diese Nacht, wenn er 1944 mit den Alliierten auf den Kontinent zurückgeht. Kurt Lang kennt er dann vielleicht schon, aus einer Turnhalle in London. Wer ins Boot steigt und wer nicht, das steht 1946 in Berlin wieder vor seiner Tür.', meldet: 'band_wahr band_luege band_stumm band_haus band_mit band_platz band_aussen band_kurt band_alle band_viele band_wenige band_ruf band_spaet band_kurtweg', raffer: [
    { g: 1, aus: 'heim', w: 'band_wahr, band_mit, band_aussen, band_alle, band_ruf', t: 'Auf dem Tennisplatz husten die Gefangenen, damit man eure Stiefel nicht hört. Zweimal ist das Band zerrissen, zweimal fehlen hinten welche, und du gehst jedes Mal zurück. Am Waldrand ruft einer: „Halt! Wer da?“ Du nennst ihn ein Rindvieh, und er entschuldigt sich. Am Ufer seid ihr neun, und im Boot ist Platz für acht. Du hängst dich außen an.' },
    { g: 1, aus: 'heim', w: 'band_stumm, band_haus, band_alle, band_ruf', t: 'Der Feldwebel auf dem Tennisplatz hat euch gesehen und sagt nichts. Du gehst vorn, eine Hand am Band. Vor dem Pfarrhaus lasst ihr Tansley auf der untersten Stufe sitzen, im Trockenen. Einen Posten schreist du an, bis er strammsteht. Am Ufer ist Platz für acht. Ihr seid acht.' },
    { g: 1.2, aus: 'heim', w: 'band_luege, band_mit, band_viele', t: 'Hinter euch schreit der Feldwebel, dass die Tommys abhauen, und im Wald gehen Leuchtkugeln hoch. Als du das zweite Mal durchzählen lässt, hört das Flüstern bei fünf auf. Du gehst zurück und findest einen. Den anderen findest du nicht.' },
    { g: .8, aus: 'heim', w: 'band_wahr, band_mit, band_kurt, band_alle, band_ruf', t: 'Du bringst alle acht an den Fluss, und im Boot ist Platz für acht. Mit dir seid ihr neun. Du fragst, wer freiwillig wartet. Moss sieht auf seine Hände. „Ick bleib“, sagt Kurt, auf Deutsch, damit außer dir keiner versteht, was er da gerade getan hat.' },
    { g: 1, aus: 'bleibt', w: 'band_wahr, band_mit, band_platz, band_alle, band_ruf', t: 'Du bringst alle acht an den Fluss, und im Boot ist Platz für acht. Du sagst, du nimmst das nächste. Du hilfst schieben, bis dir das Wasser in die Stiefel läuft. Dann wartest du auf das nächste Boot, mit dreihundert anderen, bis es hell wird.' },
    { g: .7, aus: 'bleibt', w: 'band_luege, band_mit, band_wenige, band_spaet, band_kurtweg', t: 'Ihr verliert das Band, dann einander und dann die Zeit. Als du aus dem Wald kommst, ist der Himmel über dem Fluss schon grau. Am anderen Ufer legt das letzte Boot an.' },
    { g: 1, aus: 'wund', w: 'band_stumm, band_mit, band_viele', t: 'Ihr seid schon auf der Wiese. Das Maschinengewehr schießt immer dieselbe Linie, in Brusthöhe, und du hast gezählt. Einmal hast du dich verzählt.' },
  ] },
  vassieux44: { modul: 'boden', n: 'Die Falschen', art: 'Einsatz zu Fuß', wahl: ['Selbst laufen und rufen.', 'Nur erzählen lassen.'], laedt: 'Ein Feld auf dem Vercors, und der ganze Himmel voll Motoren …', probe: { stn: 'maq' }, schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen, wenn er 1944 bei der Résistance auf dem Vercors ist. Wem er dort begegnet, der meldet sich Jahre später, mancher aus Dakar und mancher mit einem Glas Wasser.', meldet: 'vassieux_alle vassieux_viele vassieux_wenige vassieux_diop vassieux_wasser vassieux_parole vassieux_durst', raffer: [
    { g: .5, aus: 'heim', w: 'vassieux_alle, vassieux_diop, vassieux_wasser, vassieux_parole', t: 'Du schlägst mit dem Hammer auf die Alarmschiene, bis dir die Hand taub wird, und dann rennst du von einem zum anderen und schreist. Zuerst lachen sie. Sergeant Diop lacht nicht. Er sieht einmal hoch und nimmt seine Leute mit. Als die Türen der Segler aufgehen, ist das Feld leer. In der dritten Nacht gehst du mit drei Flaschen zur Quelle, hörst zwei Posten zu und weißt danach, wie die Parole heißt.' },
    { g: 1.3, aus: 'heim', w: 'vassieux_viele, vassieux_diop, vassieux_wasser, vassieux_durst', t: 'Du rufst, und sie winken weiter. Beim dritten Mal hört dir die Hälfte zu, beim vierten Mal gehen schon die Türen auf. Die Letzten holst du einzeln aus dem Gras. In der dritten Nacht kriechst du mit drei Flaschen zum Fels, wo es tropft. Auf dem Rückweg steht ein Junge vor dir und will die Parole hören, und du weißt sie nicht.' },
    { g: 1, aus: 'heim', w: 'vassieux_wenige, vassieux_wasser, vassieux_durst', t: 'Sie glauben dir erst, als geschossen wird. Du bist schon am Waldrand und drehst dich um, und da liegen sie alle flach im Gras, und keiner steht mehr auf. In der dritten Nacht holst du Wasser für die, die noch da sind. Ein Posten hält dich an. Du sagst, dass du Durst hast.' },
    { g: .6, aus: 'durst', w: 'vassieux_viele, vassieux_diop', t: 'Die meisten kommen in den Wald. In der dritten Nacht liegst du vier Stunden lang hundert Schritte vor einem Trog und hörst das Wasser laufen. Zwei Mann sitzen davor und rauchen. Als der Himmel grau wird, kriechst du zurück.' },
    { g: .7, aus: 'wund', w: 'vassieux_viele, vassieux_diop', t: 'Du holst die Letzten aus dem Gras, einen nach dem anderen. Beim vierten Mal schlägt dir etwas gegen die Hüfte, wie ein Hammer, und das Gras ist auf einmal sehr nah und sehr genau.' },
    { g: .4, aus: 'wund', w: 'vassieux_wenige', t: 'Du bleibst stehen und schreist, auch als du schon weißt, dass dich keiner mehr hört. Dann liegst du selbst im Gras.' },
  ] },
  bendler44: { modul: 'boden', n: 'Festen Schrittes', art: 'Einsatz zu Fuß', wahl: ['Selbst gehen. Hier hilft kein Verstecken, nur Haltung.', 'Nur erzählen lassen.'], laedt: 'Bendlerstraße, Viertel vor elf in der Nacht …', probe: { stn: 'berlin' }, schluss: 'Im Leben von Hannes Wieland ist das der 20. Juli 1944, wenn er in Berlin ist und Egon ihm noch vertraut. Wie viele der vierzig Namen verbrennen, entscheidet, wer im Herbst an seiner Tür steht.', meldet: 'bendler_alle bendler_rest bendler_keine bendler_arm bendler_ab bendler_tor bendler_schacht bendler_her', raffer: [
    { g: 1.3, aus: 'heim', w: 'bendler_alle, bendler_tor', t: 'Vier Bündel, vier Mal vom Schrank zum Ofen. Einmal schaut ein Hauptmann herein und riecht, dass es brennt, und du sagst: Liebesbriefe. Dann bist du auf dem Flur. In jeder offenen Tür steht einer mit einer Pistole. Du gehst aufrecht und langsam in der Mitte und legst an jedem die Hand an die Mütze. Hinter dir fallen Schüsse. Du drehst dich nicht um.' },
    { g: 1, aus: 'heim', w: 'bendler_alle, bendler_schacht', t: 'Du verbrennst alles, auch das vierte Bündel, und das dauert zu lange. Als du auf den Hof kommst, rollen schon die Lastwagen des Wachbataillons durch das Tor. Einer lässt seine Scheinwerfer an. Neben der Treppe liegt eine Eisenklappe, darunter ist es schwarz.' },
    { g: 1, aus: 'heim', w: 'bendler_rest, bendler_tor', t: 'Zwei Bündel schaffst du, dann fallen auf dem Flur die ersten Schüsse. Egon sagt, du sollst gehen. Du gehst, aufrecht und langsam, die Hand an der Mütze, an jeder Tür. Der Posten am Tor fragt nichts.' },
    { g: .9, aus: 'mitegon', w: 'bendler_rest, bendler_arm, bendler_tor', t: 'Du hakst ihn unter, und er lässt den Kopf hängen, wie einer, der seit Stunden trinkt. Der Major mit der Brille hat mit ihm Schach gespielt. Du schiebst dich dazwischen, bis ihr vorbei seid, und Egon summt ein Lied, das es nicht gibt.' },
    { g: .7, aus: 'mitegon', w: 'bendler_alle, bendler_ab, bendler_tor', t: 'Er reißt sich die Schulterstücke ab und legt die Hände auf den Rücken. Du gehst drei Schritte hinter ihm, die Pistole in der Hand, und brüllst jeden an, der im Weg steht. Es ist erschreckend leicht. Im Hof will ein Hauptmann ihn dir abnehmen. „Befehl vom Generaloberst“, sagst du, und niemand will den Generaloberst anrufen.' },
    { g: .4, aus: 'gefasst', w: 'bendler_rest', t: 'Auf halbem Weg fällt hinter dir ein Schuss, und du rennst. Es sind nur vier Schritte, aber wer rennt, gehört in dieser Nacht zu den Falschen.' },
  ] },
  schnur: { modul: 'boden', n: 'Die Schnur', art: 'Einsatz zu Fuß', wahl: ['Selbst gehen, als Lene.', 'Nur erzählen lassen.'], laedt: 'Dritter Stock, das Dach brennt, und es ist vollkommen still …', probe: { stn: 'berlin' }, schluss: 'Im Leben von Hannes Wieland kommt diese Nacht zwischen August 1943 und Dezember 1944, wenn Lene noch in Berlin wohnt. Wen sie mitnimmt, der klingelt Jahre später bei ihr, obwohl sie die Klingel nicht hört.', meldet: 'schnur_raus schnur_blind schnur_allein schnur_kinder schnur_hand schnur_olena schnur_selbst', raffer: [
    { g: 1.5, aus: 'raus', w: 'schnur_raus, schnur_blind, schnur_kinder, schnur_hand', t: 'Lene fühlt an jeder Tür, bevor sie sie öffnet, und geht dort, wo es kühl ist. Im zweiten Stock klopft der Fußboden. Sie bricht die Tür auf und nimmt Herrn Kalinke an der Hand: Er hört, sie sieht. Im Keller sagen alle, man müsse warten. Sie legt die Hände an die Wände, bis eine antwortet, und dann legt sie die Hand des Luftschutzwarts dorthin, und hält sie fest, bis er es auch spürt.' },
    { g: 1.2, aus: 'raus', w: 'schnur_raus, schnur_blind, schnur_olena', t: 'Sie geht die Hintertreppe hinunter, Herrn Kalinke an der Hand. Drückt er zu, legen sich beide hin, und eine Sekunde später bebt das Haus. Im Keller geht die unterste Kerze aus. Hinter dem Kohlenverschlag zittert eine Wand, dreimal, Pause, dreimal. Davor sitzt Olena, die nicht in den Schutzraum darf. Lene gibt ihr die Hacke.' },
    { g: .8, aus: 'raus', w: 'schnur_raus, schnur_allein, schnur_selbst', t: 'Sie läuft die Hintertreppe hinunter. Im zweiten Stock zittert der Boden, zweimal, Pause, zweimal, und sie versteht erst im Keller, was das war. Da ist die Treppe schon verschüttet. Die Wand hinter den Kohlen schlägt sie selbst ein, weil ihr keiner glaubt, dass dahinter jemand klopft.' },
    { g: 1.1, aus: 'oben', w: '', t: 'Die Schnur kommt ohne Zug herein, das Ende ist schwarz. Die Wohnungstür ist heiß, die Stube brennt, und im Flur steht der Rauch bis zur Türklinke. Lene geht zurück ins Schlafzimmer, stellt die Laterne auf den Nachttisch und zieht den Mantel an.' },
    { g: .6, aus: 'keller', w: 'schnur_blind, schnur_kinder', t: 'Im Keller geht die unterste Kerze aus, dann die mittlere. Lene hebt die Kinder ins obere Bett. An der Wand hinter den Kohlen klopft jemand, das fühlt sie, aber der Luftschutzwart sagt, man habe zu warten. Als auch die letzte Kerze ausgeht, legt sie sich auf den Boden, das Gesicht an die Fugen.' },
  ] },
  stanniol43: { modul: 'flug', n: 'Stanniol', art: 'Flug', wahl: ['Selbst fliegen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Vier Tonnen Silberpapier, ein Radio und ein Feuer, das man bis Lübeck sieht …', probe: { stn: 'wild' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 27. Juli 1943, wenn er die „Wilde Sau“ fliegt, Nachtjäger ist oder am Tag gegen die Amerikaner.', meldet: 'ham_ab ham_geruch ham_jagt ham_landet', raffer: [
    { g: 1.4, aus: 'heim', w: 'ham_ab, ham_geruch, ham_jagt', zahl: { ab: 1 }, t: 'Du suchst sie nicht am Himmel, du suchst sie vor dem Feuer. Schwarze Kreuze auf Rot, eines nach dem anderen. Einer fällt in das, was er geworfen hat. In viertausend Metern riecht es nach Holz, dann nach Teer, dann nach etwas, das du nicht aufschreibst.' },
    { g: 1.4, aus: 'heim', w: 'ham_geruch, ham_landet', zahl: { ab: 0 }, t: 'Der Mann im Radio liest Straßennamen vor. Bei der zwölften hört er auf und liest wieder von vorn, weil sie schon alle dran waren. Über der Stadt wackelt die Maschine, obwohl kein Wind geht. Du nimmst das Gas weg und suchst die Lampen von Stade.' },
    { g: .7, aus: 'heim', w: 'ham_ab, ham_geruch, ham_landet', zahl: { ab: 1 }, t: 'Einer brennt schon, als du ihn findest, und du schießt trotzdem. Danach geht dein Blick nach unten, und du siehst nicht wieder auf. Der Tank reicht noch für zwanzig Minuten. Du brauchst drei davon bis Stade.' },
    { g: .4, aus: 'not', w: 'ham_geruch, ham_jagt', zahl: { ab: 0 }, t: 'Du bist so lange geblieben, dass der Motor zuerst aufhört. Es ist sehr still in viertausend Metern. Man hört das Feuer.' },
    { g: .3, aus: 'bruch', w: 'ham_geruch, ham_landet', zahl: { ab: 0 }, t: 'Stade hat Lampen, aber durch die Asche sieht man sie erst, als man schon daneben ist.' } ] },
  nebel43: { modul: 'flug', n: 'Sechzig Meter Nebel', art: 'Flug', wahl: ['Selbst landen, wenn man es so nennen kann.', 'Nur erzählen lassen.'], laedt: 'Drei Leuchtkugeln, ein Mann mit Kopfhörern und ein Tank, der leer wird …', probe: { stn: 'wild' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 16. Dezember 1943, wenn er die „Wilde Sau“ fliegt.', meldet: 'nebel_beide nebel_allein nebel_sprung nebel_see nebel_radeke', raffer: [
    { g: 1.2, aus: 'heim', w: 'nebel_beide', zahl: {}, t: 'Ein Mann steht unten im Nebel und hört dir zu. „Links. Noch links. Jetzt Gas weg.“ Er sieht dich nicht, und du siehst ihn nicht. Der Boden ist da, bevor du ihn glaubst. Radeke kommt eine Minute danach herein, auf demselben Weg, mit derselben Stimme im Ohr.' },
    { g: 1, aus: 'heim', w: 'nebel_beide, nebel_radeke', zahl: {}, t: 'Du sagst Radeke, er soll bei dir bleiben. „Ich mache, was Sie machen“, sagt er. Der Mann mit den Kopfhörern holt dich herunter wie an einem Faden. Du stehst schon, da hörst du ihn rufen: „Rechts! Rechts halten!“ Er meint nicht dich.' },
    { g: 1.2, aus: 'heim', w: 'nebel_allein', zahl: {}, t: 'Du lässt Radeke springen, über einem Wald, solange er noch Höhe hat. Er zählt laut bis drei. Danach landest du allein, und als du stehst, weißt du nicht, in welche Richtung die Maschine zeigt.' },
    { g: 1, aus: 'schirm', w: 'nebel_sprung, nebel_beide', zahl: {}, t: 'Dreimal gehst du hinein, dreimal ist unten nichts. Dann steigt ihr noch einmal, bis die Sterne wieder da sind, und springt. Die Maschinen fliegen ohne euch weiter, eine Weile sogar geradeaus.' },
    { g: .5, aus: 'schirm', w: 'nebel_sprung, nebel_allein, nebel_see', zahl: {}, t: 'Radeke springt über dem Wald. Du drehst deine Maschine zum See, damit sie niemandem auf das Dach fällt, und gehst hinterher. Das Wasser hört man noch im Fallen.' },
    { g: .4, aus: 'bruch', w: 'nebel_beide', zahl: {}, t: 'Es war doch noch ein Meter. Oder zwei. Drei Taschenlampen kommen auf dich zu, jede aus einer anderen Richtung.' } ] },
  schraeg44: { modul: 'flug', n: 'Edna May', art: 'Flug', wahl: ['Selbst fliegen, mit Lohse und Bartsch.', 'Die Nacht nur erzählen lassen.'], laedt: 'Halbmond, achthundert weiße Streifen und zwei Kanonen, die nach oben zeigen …', probe: { stn: 'wild' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 30. März 1944, wenn er Nachtjäger ist.', meldet: 'edna_gelesen edna_flaeche edna_rumpf edna_lass', raffer: [
    { g: 1.4, aus: 'heim', w: 'edna_gelesen, edna_flaeche', zahl: { ab: 1 }, t: 'Sie zieht ihre weißen Streifen quer über den Mond. Du gehst darunter, bis sie über dir hängt wie eine Zimmerdecke. Mit Mondlicht kann man lesen: „Edna May“, mit einem Herz dahinter. Du zielst zwischen die Motoren. Sechs Schirme zählt Bartsch.' },
    { g: 1, aus: 'heim', w: 'edna_gelesen, edna_rumpf', zahl: { ab: 1 }, t: 'Lohse liest den Namen vor. Da hast du schon gedrückt, in die Mitte, dorthin, wo es am schnellsten geht. Es wird taghell. Danach ist da kein Flugzeug mehr und auch kein Name.' },
    { g: 1.2, aus: 'heim', w: 'edna_gelesen, edna_lass', zahl: { ab: 0 }, t: 'Du hängst fünf Minuten unter ihr. Jemand hat ihren Namen mit Schwung gemalt und sich Zeit gelassen. Dann nimmst du das Gas zurück, und sie zieht über euch weg nach Süden. „Kein Kontakt“, sagst du. „Kein Kontakt“, wiederholt Lohse. Sein Vater hat ein Boot, das heißt „Lisbeth“.' },
    { g: .4, aus: 'not', w: 'edna_gelesen, edna_flaeche', zahl: { ab: 1 }, t: 'Sechs Schirme. Aber etwas von ihr ist auf dem Weg nach unten durch euren linken Motor gegangen.' },
    { g: .3, aus: 'bruch', w: '', zahl: { ab: 0 }, t: 'Ihr findet keine. Dann findet euch einer, der auch keine gefunden hat, einer von den Eigenen.' } ] },
  schwein43: { modul: 'flug', n: 'Räder heraus', art: 'Flug', wahl: ['Selbst fliegen.', 'Den Tag nur erzählen lassen.'], laedt: 'Zwei Ofenrohre, sechzig Kondensstreifen und ein Neuer, der tapfer sein will …', probe: { stn: 'rv' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 14. Oktober 1943, wenn er als Jäger gegen die amerikanischen Bomber fliegt.', meldet: 'schwein_werfer schwein_vorn schwein_hinten schwein_zilken schwein_schuss schwein_raeder', raffer: [
    { g: 1.2, aus: 'heim', w: 'schwein_werfer, schwein_vorn, schwein_raeder', zahl: { ab: 1 }, t: 'Eure Raketen reißen ein Loch in den Pulk, und ihr fliegt von vorn hinein, zwei Sekunden lang. Danach ist eine zurückgeblieben, allein. Aus ihrem Bauch kommen zwei Räder. Du setzt dich daneben. Neun springen, einer nach dem anderen. Der Letzte winkt.' },
    { g: 1, aus: 'heim', w: 'schwein_vorn, schwein_schuss', zahl: { ab: 1 }, t: 'Von vorn, zwei Sekunden, dann bist du durch. Eine bleibt zurück und fährt die Räder aus. „Was macht er da?“, fragt Zilken. Du hast schon den Daumen auf dem Knopf. Vier kommen heraus, von zehn.' },
    { g: .7, aus: 'heim', w: 'schwein_werfer, schwein_hinten, schwein_zilken, schwein_raeder', zahl: { ab: 0 }, t: 'Von hinten hat man mehr Zeit. Sie auch. Zilken fliegt neben dir und sagt, es sei ganz warm. Hoppe schreit, bis der Junge springt. Später fährt eine lahme Boeing die Räder aus, und du hast keine Lust mehr zu schießen.' },
    { g: .7, aus: 'heim', w: 'schwein_hinten, schwein_zilken, schwein_schuss', zahl: { ab: 1 }, t: 'Zilken brennt, und Hoppe schreit, bis er springt. Als eine Viertelstunde danach eine Boeing vor dir die Räder ausfährt, siehst du sie sehr genau. Du schießt trotzdem.' },
    { g: .5, aus: 'not', w: 'schwein_werfer, schwein_vorn', zahl: { ab: 0 }, t: 'Ihr fliegt von vorn hinein, und in den zwei Sekunden trifft jemand deinen Kühler. Zwanzig Kilometer schaffst du noch, dann kocht der Motor.' },
    { g: .3, aus: 'bruch', w: 'schwein_hinten, schwein_zilken', zahl: { ab: 0 }, t: 'Zilken springt, brennend. Du siehst zu lange hin. Das Rübenfeld ist weicher, als es aussah.' } ] },
  dreissig44: { modul: 'flug', n: 'Dreißig Stunden', art: 'Wirtschaft', wahl: ['Die Stunden selbst verteilen.', 'Nur erzählen lassen, wie es ausging.'], laedt: 'Sechs Neue, vier Wochen, dreißig Stunden Benzin. Der Kleinste hat ein Telefonbuch dabei …', probe: { stn: 'rv' },
    schluss: 'Im Leben von Hannes Wieland kommen diese Wochen im Herbst 1944, wenn er als Jäger gegen die amerikanischen Bomber fliegt.', meldet: 'dreissig_viele dreissig_wenige dreissig_keiner dreissig_gemeldet dreissig_motor dreissig_ertappt dreissig_alle dreissig_polczyk dreissig_mueck dreissig_zahl dreissig_vordruck', raffer: [
    { g: 1.2, aus: 'viele', w: 'dreissig_viele, dreissig_gemeldet, dreissig_polczyk, dreissig_mueck, dreissig_zahl', zahl: { leben: 4, geuebt: 17 }, t: 'Dreißig Stunden Benzin für sechs Neue, für vier Wochen. Siebzehn davon verübst du mit ihnen: landen, umsehen, abspringen. Der Division sagst du es am Telefon, und sie zieht es dir ab. Von den Maschinen, die befohlen sind, meldest du immer die Hälfte. Am Ende leben vier. An die Eltern der beiden anderen schreibst du, wie viele Stunden ihre Söhne hatten.' },
    { g: 1, aus: 'wenige', w: 'dreissig_wenige, dreissig_motor, dreissig_ertappt, dreissig_alle, dreissig_mueck, dreissig_vordruck', zahl: { leben: 3, geuebt: 12 }, t: 'Zwölf Stunden verübst du mit den Neuen, und der Division meldest du dafür Motorschäden. Beim dritten Motorschaden schickt sie einen Ingenieur mit einem Stethoskop. Er hört sich alles an und bleibt am Startplatz stehen, bis sechs Maschinen in der Luft sind. Drei kommen zurück. Für die anderen gibt es einen Vordruck.' },
    { g: 1, aus: 'wenige', w: 'dreissig_wenige, dreissig_alle, dreissig_polczyk, dreissig_vordruck', zahl: { leben: 1, geuebt: 4 }, t: 'Die Division befiehlt vier Maschinen, dann fünf, dann sechs, und du meldest vier, dann fünf, dann sechs. Zum Üben bleiben vier Stunden, alle in der ersten Woche. Im November sitzt von den Neuen noch einer am Tisch. Er heißt Polczyk und sieht sich um, sogar beim Essen.' },
    { g: .7, aus: 'keiner', w: 'dreissig_keiner, dreissig_alle, dreissig_vordruck', zahl: { leben: 0, geuebt: 0 }, t: 'Jede Stunde Benzin geht in den Einsatz, genau wie befohlen. Am 2. November fliegen die letzten beiden, mit halb leeren Tanks. In der Baracke liegt danach ein Telefonbuch von Dortmund auf einem Bett. Du unterschreibst den sechsten Vordruck, und im Kasten liegen noch genug.' } ] },
  harmonika44: { modul: 'flug', n: 'Ohne Ton', art: 'Werkbank', wahl: ['Mit Achim zusammen auf den Lärm warten.', 'Nur erzählen lassen, wie die Nacht war.'], laedt: 'Zehn Löcher, siebenundvierzig Töne, und keiner darf sie hören …', probe: { stn: 'vers44' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 23. Dezember 1943, wenn er in Berlin untergetaucht ist.', meldet: 'harmonika_krause harmonika_kreide harmonika_gedeckt harmonika_choral harmonika_fenster', raffer: [
    { g: 1, aus: 'ganz', w: '', zahl: { toene: 47, laut: 1 }, t: 'Um vier Uhr früh ist die Flak so laut, dass man sein eigenes Wort nicht hört. Achim spielt nur, solange es kracht, und hält den Atem an, wenn es still wird. Die letzte Zeile spielt er unter der Entwarnung, die eine Minute lang über der ganzen Stadt heult. Es sind siebenundvierzig Töne, und draußen hat sie keiner gehört.' },
    { g: 1, aus: 'ganz', w: 'harmonika_krause', zahl: { toene: 47, laut: 14 }, t: 'Um vier Uhr früh ist die Flak so laut, dass man sein eigenes Wort nicht hört. Achim spielt, solange es kracht. Einmal ist er zu früh dran, und zwei Töne stehen ganz allein in der Nacht. Er spielt das Lied trotzdem zu Ende. Nebenan geht danach leise ein Fenster zu.' },
    { g: .8, aus: 'halb', w: '', zahl: { toene: 31, laut: 2 }, t: 'Achim spielt nur, solange die Flak lauter ist als er. Er ist vorsichtig, und die Pausen sind lang. Als die Flugzeuge abfliegen, ist er in der vierten Zeile. Den Rest hat er im Kopf, sagt er, da sei er sowieso schöner.' },
    { g: .4, aus: 'still', w: '', zahl: { toene: 0, laut: 0 }, t: 'Achim hat die Mundharmonika die ganze Nacht an den Lippen. Es blitzt, es kracht, das Glas auf dem Tisch wandert bis zur Kante. Er spielt nicht. „Nächstes Mal“, sagt er, als es still ist.' },
    { g: .5, aus: 'klopft', w: 'harmonika_krause, harmonika_gedeckt', zahl: { toene: 26, laut: 45 }, t: 'Achim kommt zu früh wieder herein, und Mahnke steht vor der Tür. Ihr rührt euch nicht. Da geht nebenan eine Tür. „Das bin ich, Mahnke“, sagt Frau Krause. „Ich singe, wenn ich Angst habe.“ Sie sagt ihm auch noch, wie der Choral heißt und dass er ihn natürlich nicht kennt.' },
    { g: .4, aus: 'klopft', w: 'harmonika_kreide', zahl: { toene: 21, laut: 5 }, t: 'Achim spielt in eine Pause hinein, und auf dem Weg ist Mahnke. Er klopft dreimal. Ihr sitzt im Dunkeln und atmet nicht. Nach einer Weile kratzt etwas über das Holz, dann geht er. Bei Tageslicht ist an der Tür ein Kreuz aus Kreide.' },
    { g: .5, aus: 'klopft', w: 'harmonika_choral', zahl: { toene: 23, laut: 5 }, t: 'Achim spielt in eine Pause hinein, und Mahnke klopft. Das Lied ist nicht mehr zu verstecken, also bekommt es einen anderen Text, den aus der Kirche. Mahnke hört sich eine Strophe an. „Ausgebombt?“, fragt er durch die Tür. Nach den Feiertagen will er einen Schein sehen.' },
    { g: .4, aus: 'klopft', w: 'harmonika_fenster', zahl: { toene: 21, laut: 6 }, t: 'Achim spielt in eine Pause hinein, und Mahnke klopft. Der Junge klettert hinten hinaus und steht im Grünkohl. Nebenan geht ein Fenster auf und bleibt offen, ohne dass jemand etwas sagt. Den Rest der Nacht sitzt er auf Frau Krauses Bett, unter einem Federbett, das nach Äpfeln riecht.' } ] },
  nadel44: { modul: 'flug', n: 'Die Nadel', art: 'Werkbank', wahl: ['Den Kopfhörer aufsetzen.', 'Nur erzählen lassen, was auf den Platten ist.'], laedt: 'Vier Zimmer, ein Kopfhörer, eine Nadel. Was sie nicht schneidet, hat keiner gesagt …', probe: { stn: 'abh' },
    schluss: 'Im Leben von Hannes Wieland beginnt diese Geschichte am 8. September 1944, wenn er in Trent Park gefangen sitzt.', meldet: 'nadel_gehoert nadel_kaunas nadel_rakete nadel_zement nadel_archiv nadel_abschrift nadel_tuer', raffer: [
    { g: .7, aus: 'beide', w: 'nadel_gehoert, nadel_kaunas, nadel_rakete, nadel_zement, nadel_tuer', zahl: { platten: 9, worte: 210 }, t: 'In der dritten Nacht reden zwei auf einmal. Im Billardraum sagt einer, von welchem Bahnhof die Raketen kommen. In Zimmer 7 erzählt einer von einem Zug aus Breslau. Arnold steckt um, hin und her, und bekommt von beidem genug. Danach geht er zum ersten Mal die Treppe hinauf und sieht nach, wie der Mann aussieht.' },
    { g: 1.1, aus: 'kaunas', w: 'nadel_gehoert, nadel_kaunas, nadel_zement, nadel_archiv', zahl: { platten: 8, worte: 205 }, t: 'In der dritten Nacht soll Arnold nur den Billardraum abhören. Er bleibt in Zimmer 7, weil dort jemand „Breslau“ gesagt hat. Er hält den Hebel mit beiden Händen fest, bis die Platte voll ist. Dann schreibt er das Zeichen für Verbrechen auf das Etikett und trägt sie in den eisernen Schrank.' },
    { g: 1, aus: 'rakete', w: 'nadel_rakete', zahl: { platten: 7, worte: 170 }, t: 'In der dritten Nacht soll Arnold nur den Billardraum abhören, und das tut er. Er bekommt den Bahnhof, von dem die Raketen kommen. Die Lampe von Zimmer 7 flackert eine Stunde lang. Er schreibt es ordentlich in das Dienstbuch: zwei Stimmen, nicht mitgehört.' },
    { g: .8, aus: 'nichts', w: 'nadel_gehoert, nadel_abschrift', zahl: { platten: 6, worte: 90 }, t: 'In der dritten Nacht hört Arnold in Zimmer 7 das Wort „Breslau“, und seine Hand zittert so, dass die Nadel aus der Rille springt. Auf der Platte ist fast nur Kratzen. Er schreibt aus dem Kopf auf, was er gehört hat, und nimmt es im Schuh mit nach Hause. Dafür kommt man vor ein Gericht.' } ] },
  gejagt44: { modul: 'flug', n: 'Die Gejagten', art: 'Flug', wahl: ['Selbst landen.', 'Nur erzählen lassen.'], laedt: 'Sieben Minuten Benzin, vier Mustangs und ein Rottenflieger mit neun Stunden …', probe: { stn: 'rv' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 24. Mai 1944, wenn er als Jäger gegen die amerikanischen Bomber fliegt.', meldet: 'gej_flak gej_deckt gej_zuerst gej_kahle gej_kahle_tot gej_bahn gej_lockt', raffer: [
    { g: 1.2, aus: 'heim', w: 'gej_deckt, gej_kahle', zahl: { ab: 0 }, t: 'Sie warten über dem Platz, silbern, zu viert. Du schickst Kahle zuerst hinunter und stellst dich dazwischen. Er landet quer über die Startbahn, durch einen Zaun und in ein Kohlfeld. Dann landest du, mit dem letzten Rest und ohne nach hinten zu sehen.' },
    { g: .9, aus: 'heim', w: 'gej_zuerst, gej_kahle_tot', zahl: { ab: 0 }, t: 'Dein Tank ist leerer als seiner. Du gehst zuerst hinunter. Als du ausrollst, schreien sie auf dem Platz alle auf einmal, und nicht deinen Namen.' },
    { g: .8, aus: 'bahn', w: 'gej_lockt, gej_kahle, gej_bahn', zahl: { ab: 0 }, t: 'Du ziehst drei von ihnen hinter dir her, bis über die Hügel. Dann ist der Tank leer. Unter dir liegt die Autobahn, gerade und vollkommen leer bis auf ein Fahrrad.' },
    { g: .5, aus: 'heim', w: 'gej_lockt, gej_flak, gej_kahle', zahl: { ab: 0 }, t: 'Du lockst sie über die eigene Flak. Die trifft zuerst dich, dann einen von ihnen. Kahle ist da schon unten und sitzt im Kohl.' },
    { g: .3, aus: 'not', w: 'gej_deckt, gej_kahle', zahl: { ab: 0 }, t: 'Kahle ist unten. Für dich reicht es noch bis zu einem Kleefeld.' },
    { g: .3, aus: 'bruch', w: 'gej_zuerst, gej_kahle_tot', zahl: { ab: 0 }, t: 'Du gehst zuerst hinunter, zu schnell, mit einem Rad. Kahle hättest du den Rücken frei halten sollen. Du siehst von unten zu.' } ] },
  zwei44: { modul: 'flug', n: 'Zwei', art: 'Flug', wahl: ['Selbst fliegen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Zwei Maschinen, siebentausend Schiffe und ein Bleistift …', probe: { stn: 'norm' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 6. Juni 1944, wenn er am Kanal liegt.', meldet: 'nor_strand nor_zaehlt nor_gezaehlt nor_hinrichs', raffer: [
    { g: 1, aus: 'heim', w: 'nor_strand', zahl: {}, t: 'Es ist, als hätte jemand das Meer zugedeckt. Ihr fliegt den Strand entlang, in Kopfhöhe, anderthalb Minuten lang. Alles, was drei Länder an Kanonen über den Kanal gebracht haben, schießt auf euch zwei. Danach zittert der Knüppel, und es ist nicht der Motor.' },
    { g: 1.2, aus: 'heim', w: 'nor_zaehlt, nor_gezaehlt', zahl: {}, t: 'Ihr sollt zählen, also zählt ihr. Hinrichs schreibt auf sein Hosenbein. Bei achthundert bricht der Bleistift ab, und dahinter fängt es erst an.' },
    { g: .8, aus: 'heim', w: 'nor_strand, nor_hinrichs', zahl: {}, t: 'Bei der zweiten Mole sagt Hinrichs: „Mich hat’s.“ Er klingt fast erleichtert. Du siehst noch, wie er seine Maschine zwischen zwei Booten ins flache Wasser setzt, aussteigt und die Hände hebt. Es sieht aus, als winke er.' },
    { g: .8, aus: 'gefangen', w: 'nor_strand', zahl: {}, t: 'Du kommst bis zur dritten Mole. Dann steht der Propeller, und vor dir liegt der längste Strand deines Lebens, voll mit Leuten.' },
    { g: .3, aus: 'not', w: 'nor_zaehlt', zahl: {}, t: 'Ihr habt sie gezählt, bis keine Zahl mehr da war. Auf dem Rückweg zählen sie euch. Zwölf gegen zwei.' },
    { g: .2, aus: 'bruch', w: 'nor_strand', zahl: {}, t: 'Der Platz hat seit heute früh vierzig neue Löcher. Du findest eins davon.' } ] },
  tenez44: { modul: 'flug', n: 'Tenez bon', art: 'Flug', wahl: ['Selbst fliegen, mit Faure hinten.', 'Den Flug nur erzählen lassen.'], laedt: 'Eine Piper, fünfundsechzig Pferdestärken und ein Satz auf einem Zettel …', probe: { stn: 'aeu' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 24. August 1944, wenn er mit den Alliierten nach Frankreich zurückkehrt.', meldet: 'ten_hof ten_dach ten_ampullen ten_scherben ten_heim', raffer: [
    { g: 1.4, aus: 'heim', w: 'ten_hof, ten_ampullen', zahl: {}, t: 'Du fliegst die Seine hinauf, unter den Dachrinnen, damit sie dich vom Eiffelturm aus nicht treffen. Der Zettel fällt in den Hof der Präfektur. Den zweiten Beutel legt Faure den Schwestern vor die Füße, im Garten des Krankenhauses nebenan. Keine einzige Ampulle ist kaputt.' },
    { g: .8, aus: 'heim', w: 'ten_hof, ten_scherben', zahl: {}, t: 'Der Zettel sitzt. Der zweite Beutel nicht. Er fällt auf das Pflaster vor dem Krankenhaus, und eine Schwester kniet sich hin und sucht mit der Schürze nach dem, was noch ganz ist.' },
    { g: .8, aus: 'heim', w: 'ten_dach, ten_ampullen', zahl: {}, t: 'Der Zettel bleibt auf einem Dach liegen. Es dauert keine Minute, dann klettert jemand hinauf. Der zweite Beutel fällt in den Garten, genau in die Rosen.' },
    { g: .8, aus: 'heim', w: 'ten_hof, ten_heim', zahl: {}, t: 'Der Zettel fällt in den Hof, und man hört sie bis hier oben. Dann fängt das Maschinengewehr auf dem Senat an. Faure sagt: „Nach Hause.“ Der zweite Beutel fliegt wieder mit.' },
    { g: .3, aus: 'not', w: 'ten_hof', zahl: {}, t: 'Der Zettel sitzt. Eine Kugel auch, im Vergaser. Du landest auf einer breiten Straße mit sehr vielen Barrikaden.' },
    { g: .2, aus: 'bruch', w: 'ten_dach', zahl: {}, t: 'Der Zettel liegt auf einem Dach, und zehn Minuten später liegt ihr auch auf einem. Es ist zum Glück das von einem Bus.' } ] },
  warschau44: { modul: 'flug', n: 'Vier Brücken', art: 'Flug', wahl: ['Seine Nacht mitfliegen.', 'Nur zuhören.'], laedt: 'Elf Stunden Flug, zwölf Behälter und eine Stadt, die man an den Brücken abzählt …', probe: { stn: 'aeu' },
    schluss: 'Im Leben von Hannes Wieland erzählt David Harlow im Herbst 1944 von dieser Nacht, wenn Hannes mit den Alliierten in Paris ist.', meldet: 'war_platz war_stadt war_daneben war_ab war_vorbei', raffer: [
    { g: 1.3, aus: 'heim', w: 'war_platz', zahl: {}, t: 'Die Weichsel hinauf, so tief, dass der Bugschütze die Brücken von unten sieht. Nach der vierten rechts. Dort, zwischen lauter Feuern, liegt ein Kreuz aus kleinen Lampen, ganz still. Er wirft. Zwölf Schirme, und alle auf dem Platz.' },
    { g: 1, aus: 'heim', w: 'war_stadt', zahl: {}, t: 'Er zählt die Brücken, eins, zwei, drei, vier. Hinter der vierten ist zu viel Rauch. Er wirft, als er meint, das Kreuz gesehen zu haben. Der Heckschütze sagt, die Schirme gehen auf die Stadt hinunter, nur ein Stück daneben.' },
    { g: .7, aus: 'heim', w: 'war_daneben', zahl: {}, t: 'Bei der dritten Brücke brennt der Motor außen links. Er wirft, solange er noch gerade fliegt. Es ist der falsche Stadtteil. Seit gestern früh, das weiß da noch keiner.' },
    { g: .6, aus: 'heim', w: 'war_vorbei', zahl: {}, t: 'Er sucht das Kreuz, zweimal hin und zweimal zurück. Dann sagt Tully, dass sie fliegen müssen, wenn sie noch über die Berge wollen. Die Behälter sind noch da.' },
    { g: .5, aus: 'not', w: 'war_platz', zahl: {}, t: 'Zwölf Schirme auf dem Platz. Eine Minute später hat er noch zwei Motoren, und davon läuft einer rückwärts. Er setzt sie in einen Park, zwischen zwei Teiche.' } ] },
  komet44: { modul: 'flug', n: 'Das Kraftei', art: 'Flug', wahl: ['Einsteigen.', 'Es sich nur erzählen lassen.'], laedt: 'Zwei Tankwagen, die sich nie begegnen dürfen, und sieben Minuten …', probe: { stn: 'me' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 29. Mai 1944, wenn er bei den Düsenflugzeugen gelandet ist.', meldet: 'kom_prall kom_treffer kom_vorbei kom_laesst kom_heim', raffer: [
    { g: .5, aus: 'heim', w: 'kom_treffer, kom_heim', zahl: { ab: 1 }, t: 'Du fällst nach oben. Nach drei Minuten ist der Himmel schwarz, und die Rakete geht aus. Du kommst mit neunhundert von oben, hast für einen Schuss zwei Sekunden, und einer von den zweien trifft. Dann ist es still, und du bist ein Segelflieger.' },
    { g: 1.3, aus: 'heim', w: 'kom_vorbei, kom_heim', zahl: {}, t: 'Drei Minuten, zehntausend Meter. Der Bomber wächst so schnell, dass du beim Zielen schon vorbei bist. Danach gleitest du heim, mit einem Tank voller Dampf, und machst die Kufe so sanft auf, als stündest du auf Eiern.' },
    { g: .9, aus: 'heim', w: 'kom_laesst, kom_heim', zahl: {}, t: 'Die Boeing hinkt, zwei Motoren, der Heckschütze schläft oder ist tot. Du bist über ihr, lautlos. Dann drehst du ab, das kostet dich nur den Daumen. Du gleitest die ganze Strecke bis zum Zwischenahner Meer.' },
    { g: .5, aus: 'heim', w: 'kom_prall, kom_vorbei, kom_heim', zahl: {}, t: 'Der Startwagen springt vom Beton zurück und schlägt dir gegen den Bauch. Es zischt nichts. Du fliegst trotzdem hinauf, weil man damit nicht wieder landen kann, solange es voll ist.' },
    { g: .4, aus: 'not', w: 'kom_vorbei', zahl: {}, t: 'Du bist zu weit weg, als die Rakete ausgeht. Ein Segelflugzeug kommt so weit, wie es kommt. Es kommt bis zu einer Weide.' },
    { g: .3, aus: 'bruch', w: 'kom_vorbei', zahl: {}, t: 'Die Kufe ist nicht ganz draußen. Du rutschst, und hinter dir schwappt noch ein Eimer voll von dem Zeug.' } ] },
  nowotny44: { modul: 'flug', n: 'Zwölf Minuten', art: 'Flug', wahl: ['Einsteigen.', 'Nur erzählen lassen.'], laedt: 'Zwei Triebwerke, achtundfünfzig Schaufeln, wo einundsechzig sein sollten …', probe: { stn: 'me' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 8. November 1944, wenn er bei den Düsenflugzeugen ist.', meldet: 'now_treffer now_gasse now_hesepe now_schirm now_flak now_aus', raffer: [
    { g: .9, aus: 'heim', w: 'now_treffer, now_gasse', zahl: { ab: 1 }, t: 'Du bist hundertfünfzig schneller als alles, was sie haben. Eine Garbe, und eine Liberator verliert eine Fläche. Dann geht dir ein Triebwerk aus, und auf einmal sind die anderen schneller. Du kommst durch die Flakgasse nach Hause, zwischen vierzig Rohren hindurch, die dich mögen.' },
    { g: 1, aus: 'heim', w: 'now_gasse, now_aus, now_flak', zahl: {}, t: 'Rechts leuchtet es zu hell, dann gar nicht mehr. Du ziehst mit einem Triebwerk heim, langsam wie eine Kuh, und hinter dir haben sie es gemerkt. Die Kanoniere lassen dich durch und die Mustangs nicht.' },
    { g: .8, aus: 'heim', w: 'now_hesepe, now_aus', zahl: {}, t: 'Über Achmer warten sechs. Du drehst ab und landest in Hesepe, wo niemand auf dich gefasst ist. Zwei Lastwagen fahren eben noch zur Seite.' },
    { g: .8, aus: 'schirm', w: 'now_schirm, now_aus', zahl: {}, t: 'Erst geht das rechte aus, dann das linke. Es ist so still wie vorher bei Nowotny. Du wirfst die Haube ab und drehst die Maschine auf den Rücken.' },
    { g: .3, aus: 'not', w: 'now_aus', zahl: {}, t: 'Beide aus, kein Platz in Reichweite. Ein Strahlflugzeug segelt etwa so gut wie ein Klavier.' },
    { g: .2, aus: 'bruch', w: 'now_treffer, now_aus', zahl: { ab: 1 }, t: 'Einen hast du getroffen. Dann kommst du mit zweihundertfünfzig herein, und das Bugrad ist gegen dich.' } ] },
  agentin44: { modul: 'flug', n: 'Grünes Licht', art: 'Flug', wahl: ['Selbst fliegen, mit Senger an der Luke.', 'Die Nacht nur erzählen lassen.'], laedt: 'Vier amerikanische Motoren, drei Passagiere und ein Punkt auf der Karte …', probe: { stn: 'kg200' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im April 1944, wenn er beim Kampfgeschwader 200 fliegt.', meldet: 'ag_punkt ag_wald ag_weit ag_heim', raffer: [
    { g: 1, aus: 'heim', w: 'ag_punkt', zahl: {}, t: 'Drei Feuer auf einer Lichtung, wie auf der Karte. Fräulein Kiesow steht an der Luke und sieht hinunter, dann sieht sie dich an. „Da sind Kinder“, sagt sie. Dann wird das Licht grün, und sie springt, weil es grün ist.' },
    { g: 1.2, aus: 'heim', w: 'ag_wald, ag_weit', zahl: {}, t: 'Du siehst die drei Feuer und fliegst daran vorbei. Zehn, zwanzig, dreißig Kilometer. Dann gibst du Grün, über einem Wald, in dem niemand wohnt. Senger sagt, er sehe nachts sehr schlecht. Fräulein Kiesow sagt gar nichts. Sie nickt.' },
    { g: 1, aus: 'heim', w: 'ag_heim', zahl: {}, t: '„Nebel über dem Ziel“, sagst du. Man kann unter euch jeden Baum zählen. „Dichter Nebel“, sagt Senger und schreibt es auf. Die beiden Männer fluchen. Fräulein Kiesow setzt sich wieder hin und hält ihren Koffer auf den Knien.' },
    { g: .3, aus: 'not', w: 'ag_heim', zahl: {}, t: 'Ihr dreht um. Über der Front hält euch die eigene Flak für das, wonach ihr klingt.' },
    { g: .3, aus: 'bruch', w: 'ag_wald', zahl: {}, t: 'Der Absprung war dreißig Kilometer zu weit. Die Landung ist zehn Meter zu kurz.' } ] },
  raeder44: { modul: 'flug', n: 'Zweiundzwanzig Lampen', art: 'Flug', wahl: ['Den Tausendfüßler selbst fliegen.', 'Nur erzählen lassen.'], laedt: 'Zweiundzwanzig kleine Räder, ein Arzt und ein Funkspruch ohne einen einzigen Fehler …', probe: { stn: 'kg200' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Oktober 1944, wenn er beim Kampfgeschwader 200 fliegt.', meldet: 'raeder_zweifel raeder_durch raeder_weg raeder_gelandet', raffer: [
    { g: 1, aus: 'heim', w: 'raeder_zweifel, raeder_weg', zahl: {}, t: 'Unten stehen Lampen, so gerade wie auf einem Plan. Daneben schießt es, aber alles schießt schräg nach oben, und keiner schießt zurück. Du bleibst eine Runde darüber und siehst zu. Dann drehst du ab. Doktor Faber nennt dich einen Feigling. Er sagt es sehr höflich.' },
    { g: 1.2, aus: 'heim', w: 'raeder_durch', zahl: {}, t: 'Du gehst hinunter, die Räder sind draußen, alle zweiundzwanzig. Auf vier Meter gehen die Lampen aus. Es wird still. Du gibst Gas, weil dein Bauch schneller ist als dein Kopf.' },
    { g: .8, aus: 'gefangen', w: 'raeder_zweifel, raeder_gelandet', zahl: {}, t: 'Die Lampen gehen aus, aber du bist schon zu tief. Ihr rollt aus, sehr weich, auf zweiundzwanzig Rädern. Doktor Faber macht die Klappe auf und ruft: „Wo sind die Verwundeten?“ Jemand lacht.' },
    { g: .3, aus: 'not', w: 'raeder_weg', zahl: {}, t: 'Ihr dreht ab, und eines von den vielen Leuchtspurgeschossen war doch ernst gemeint. Über die Front kommt ihr noch.' },
    { g: .2, aus: 'bruch', w: 'raeder_durch', zahl: {}, t: 'Ihr zieht im letzten Augenblick hoch. Die Birke steht trotzdem da. Mit einem halben Leitwerk schafft ihr es eben noch über die Front.' } ] },
  juli44: { modul: 'flug', n: 'Zwei Stunden ohne Nachricht', art: 'Flug', wahl: ['Selbst fliegen.', 'Den Flug nur erzählen lassen.'], laedt: 'Eine kleine Messerschmitt, ein rotes Siegel und ein Radio, das Märsche spielt …', probe: { stn: 'stab44' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 20. Juli 1944, wenn er im Stab in Berlin arbeitet und Egon ihn darum bittet.', meldet: 'jul_stern jul_gelesen jul_zerrissen jul_gewartet jul_rot', raffer: [
    { g: 1.2, aus: 'heim', w: 'jul_stern, jul_gewartet', zahl: {}, t: 'Drei Stunden nach Süden, die Elbe entlang. Hinter Leitmeritz liegt eine Stadt wie ein Stern, frisch gestrichen, und auf dem Platz stehen Leute und sehen herauf. Keiner winkt. Im Radio spielen sie Märsche. In Wien ist die Lampe rot, dann wird sie grün.' },
    { g: 1.2, aus: 'heim', w: 'jul_stern, jul_gelesen, jul_zerrissen, jul_gewartet', zahl: {}, t: 'Du brichst das Siegel mit dem Daumen auf. Befehle, und vierzig Namen, der siebzehnte ist deiner. Zwei Jäger kommen, sehen dich an, machen eine Handbewegung und verschwinden. Um halb sieben sagt das Radio, er lebt. Du kurbelst die Scheibe herunter und zerreißt es, Zeile für Zeile, über einem Kleefeld.' },
    { g: .8, aus: 'heim', w: 'jul_gelesen, jul_rot', zahl: {}, t: 'Du liest es, weil du wissen willst, wofür du fliegst. Dein eigener Name steht auf Platz siebzehn. Du steckst alles wieder zurück und klebst es mit Spucke zu. In Wien ist die Lampe rot. Du landest trotzdem.' },
    { g: .3, aus: 'not', w: 'jul_stern', zahl: {}, t: 'Einer von den zwei Jägern, die dich begleiten, hat einen anderen Befehl als der andere. Es ist nur eine kurze Garbe. Sie reicht für den Motor.' },
    { g: .2, aus: 'bruch', w: 'jul_gelesen', zahl: {}, t: 'Du liest, als du nach vorn sehen solltest. In Wien weiß man heute auch nicht, wo die Landebahn ist.' } ] },
  bruecke44: { modul: 'flug', n: 'Die Brücke', art: 'Flug', wahl: ['Selbst fliegen, mit Paproth hinten.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Ein Storch, eine Meldetasche und sechzehn Meter Fluss …', probe: { stn: 'ost44' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 29. Juni 1944, wenn er Transportflieger im Osten geblieben ist.', meldet: 'br_sofort br_bauern br_gewartet br_daneben br_zuspaet br_gelogen br_gegeben', raffer: [
    { g: 1, aus: 'heim', w: 'br_sofort', zahl: {}, t: 'Du wirfst die Tasche ab, wie es befohlen ist, neben die Brücke, vor die Füße von Runge. Er liest, sieht herauf und rennt. Die Sanitätswagen sind noch drüben. Dann springt das Holz in die Luft, sehr langsam, und fällt ins Wasser.' },
    { g: 1.1, aus: 'heim', w: 'br_bauern', zahl: {}, t: 'Du kreist, bis der letzte Sanitätswagen herüben ist. „Und die da?“, fragt Paproth. Die da sind Bauern, mit Kühen und Betten. Die ersten Panzer sind schon am Waldrand. Du wirfst.' },
    { g: 1, aus: 'heim', w: 'br_gewartet', zahl: {}, t: 'Du kreist, bis die Brücke leer ist. Paproth zählt die Panzer am Waldrand, dann hört er auf zu zählen und hält nur noch die Tasche fest. Als ein Mann mit einem Pferd als Letzter ans Ufer kommt, wirfst du.' },
    { g: .8, aus: 'heim', w: 'br_gelogen', zahl: {}, t: 'Du landest am Damm und steigst aus. „Mündlich vom Korps“, sagst du zu Runge. „Erst, wenn der Letzte drüben ist.“ Er sieht dich an, dann die Tasche unter deinem Arm. „Die ist nass geworden“, sagst du. „Ist recht“, sagt er. „Nass.“' },
    { g: .5, aus: 'heim', w: 'br_zuspaet', zahl: {}, t: 'Du kreist und wartest, erst auf die Wagen, dann auf die Bauern, dann auf einen, der sein Rad schiebt. Als du wieder hinsiehst, fährt ein Panzer auf der Brücke, und es ist keiner von euren. Die Tasche liegt noch auf Paproths Knien.' },
    { g: .5, aus: 'heim', w: 'br_daneben', zahl: {}, t: 'Du wirfst, und der Wind nimmt die Tasche mit. Sie schwimmt eine Weile. Paproth sieht ihr nach. „Flussabwärts sind auch noch Leute“, sagt er.' },
    { g: .5, aus: 'heim', w: 'br_gegeben, br_sofort', zahl: {}, t: 'Du landest am Damm und gibst Runge die Tasche in die Hand. Er liest den Zettel zweimal. „Da sind noch welche drauf“, sagt er. „Das steht da nicht“, sagst du. Er geht zu seinem Kasten.' },
    { g: .3, aus: 'not', w: '', zahl: {}, t: 'Zwei Iljuschins finden euch vor der Brücke. Der Storch ist langsam genug, um in jeder Pfütze zu landen, und er landet in einer.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Zwei Kilometer vor dem Fluss streift ihr eine Leitung, die gestern noch nicht da war. Paproth hält die Tasche hoch. „Die ist trocken geblieben“, sagt er.' } ] },
  stern44: { modul: 'flug', n: 'Kleiner Stern', art: 'Flug', wahl: ['Ihre Nacht mitfliegen.', 'Nur zuhören.'], laedt: 'Ein alter Doppeldecker, ein zugefrorener See und zehn Kinder mit einer Katze …', probe: { stn: 'bao44' },
    schluss: 'Im Leben von Hannes Wieland erzählt Nina Sorokina im April 1944 von dieser Nacht, wenn er für die Russen vor dem Lautsprecher steht.', meldet: 'st_zwei st_rest st_leise st_treffer st_heim', raffer: [
    { g: 1.2, aus: 'heim', w: 'st_zwei, st_leise, st_heim', zahl: {}, t: 'Sie landet auf dem Eis zwischen zwei Reihen Laternen. Acht passen hinein, zehn stehen da. Tante Wera schiebt sie zusammen wie Brote. Über der Front nimmt Nina das Gas weg und gleitet, und hinten zählt Schura die Leuchtkugeln, ganz leise.' },
    { g: 1.2, aus: 'heim', w: 'st_rest, st_heim', zahl: {}, t: 'Acht passen hinein, zehn stehen da. Petja und Lida und die Katze bleiben auf dem Eis. „Onkel Sascha kommt gleich“, sagt Nina. Beim Start sieht sie, wie Lida der Katze die Ohren zuhält.' },
    { g: .6, aus: 'heim', w: 'st_zwei, st_treffer, st_heim', zahl: {}, t: 'Alle zehn. Über der Front finden die Scheinwerfer sie zweimal. Durch den Boden kommt ein Loch, zwischen zwei Kindern hindurch. Schura meldet es, wie man in der Schule etwas meldet.' },
    { g: .4, aus: 'not', w: 'st_rest, st_treffer', zahl: {}, t: 'Der Tank hat ein Loch. Sie kommt noch über die Gräben und setzt sie in den tiefen Schnee dahinter. Acht Kinder steigen aus und klopfen sich ab.' },
    { g: .2, aus: 'bruch', w: 'st_zwei', zahl: {}, t: 'Zehn sind zwei zu viel für ein Fahrwerk von 1930. Die Maschine legt sich auf die Seite. Alle sind ganz, auch die Katze.' } ] },
},
stationen: {
rv: { n: 'Reichsverteidigung', zeit: '1943-07..1944-12', ort: 'Störmede', bei: 'front2 jagd2 flug soldat', tuer: 'Als Jäger gegen die amerikanischen Bomber.', ruf: 'Sie kommen am hellen Tag, tausend auf einmal. Von den Neuen in deiner Gruppe überlebt kaum einer den Monat.', dann: 'nerven +2', weiter: 'bod jv fahn berl', zuege: 3, t: `
@ luft | me109 70 50 s170 g-24 | me109 32 28 s110 g-24
> Sie kommen bei Tag, tausend Motoren auf einmal, und man spürt sie im Kaffee, bevor man sie hört. Deine Leute fallen so schnell, dass du dir die Namen der Neuen auf Heftpflaster schreibst.`, weg: `
@ buero schnee | offizier l muede +brief | du mr | flieger r weit
> Im Dezember 1944 bist du mit sechsundvierzig Jahren der Älteste, der hier noch fliegt. Die Neuen haben dreißig Flugstunden, und in den Tanks ist Sprit für einen einzigen großen Einsatz. Jemand hebt ihn auf, für Neujahr.
{wenn frei.jv}offizier: Galland stellt in München einen Verband mit Düsenjägern auf, nur aus alten Leuten. Alle, die sich mit Göring gestritten haben. Sie passen da hinein.
offizier: Sonst gibt es hier noch genau zwei Richtungen. Zu Fuß nach Berlin, als Infanterie, das ist ein Befehl. Oder Sie verschwinden irgendwo in Mecklenburg, das habe ich nicht gesagt.
?? Was machst du mit dem letzten Rest des Krieges?` },
wild: { n: 'Wilde Sau und Nachtjagd', zeit: '1943-07..1944-12', ort: 'Bonn-Hangelar', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd ohne Geräte, über brennenden Städten.', ruf: 'Man nennt es „Wilde Sau“. Das Feuer unten ist so hell, dass du die Bomber darüber siehst.', dann: 'blind +1, nerven +1', weiter: 'bod berl fahn ostsee', zuege: 3, t: `
@ luft nacht | glut 42 90 s130 | scheinwerfer 84 104 | me109 60 34 s150 g-24
> Über der brennenden Stadt sieht man sie von oben wie Käfer auf einem beleuchteten Tisch. Die eigene Flak schießt weiter. Sie soll nur bis zu einer bestimmten Höhe schießen, aber dein Höhenmesser lügt.`, weg: `
@ flugplatz nacht | offizier l | du mr | funker r weit
> Im Dezember 1944 startet ihr noch jede dritte Nacht. In den anderen fehlt der Sprit, und ihr steht am Zaun und seht zu, wie eine Stadt hinter dem Horizont rot wird. Dein Funker sagt die Namen der Städte, wie man Bahnhöfe ansagt.
offizier: Der Rest wird verteilt. Die Einsitzer kommen zum Geschwader, für einen Angriff an Neujahr. Wer Mehrmotorige fliegt, soll an die Ostsee, Leute herausholen. Wer gar nichts mehr hat, kommt als Infanterie nach Berlin.
> Mecklenburg erwähnt er nicht. Dabei weißt du, dass seine Frau dort in einem Dorf sitzt und dass er manchmal auf die Karte sieht.
?? Wohin im letzten Winter?` },
kg200: { n: 'Kampfgeschwader 200', zeit: '1944-02..1944-12', ort: 'Finow', bei: 'flug soldat geheim nacht', tuer: 'Zu einem Geschwader, über das man nicht spricht.', ruf: 'Erbeutete amerikanische Flugzeuge, Agenten mit Fallschirm. Du fliegst nur nachts, und nichts davon steht im Flugbuch.', wenn: 'mehrmot >= 1 | blind >= 2 | segel >= 2', dann: 'wissen +2', weiter: 'ostsee berl fahn', t: `
@ halle nacht | fremder l +koffer mantel | frau ml +koffer mantel | du r
> In der Halle steht eine amerikanische B-17 mit deutschem Kreuz. Ihr setzt Leute ab, nachts, mit Koffern. Agenten. Beim Einsteigen haben sie einen Vornamen, beim Absprung keinen mehr.`, weg: `
@ halle nacht | offizier l homburg mantel | du mr | he111 74 62 s120 boden steht
> Im Dezember 1944 springt der letzte Agent ab, ein Junge mit einem Pappkoffer. Er hat gefragt, ob das unten Holland ist oder Deutschland. Du warst selbst nicht mehr sicher. In der Halle verbrennen sie die Karten.
offizier: Wir haben noch zwei große Maschinen, die können hundert Leute tragen. In Ostpreußen stehen Tausende am Wasser. Oder Sie nehmen Ihre Papiere, die echten, und schlagen sich nach Berlin durch.
> Von Finow sind es auch nur drei Tagesmärsche bis zu den Dörfern in Mecklenburg. Dort soll es noch Kühe geben und niemanden, der Fragen stellt.
?? Was tust du mit deiner letzten Maschine?` },
me: { n: 'Erprobungskommando', zeit: '1944-01..1944-12', ort: 'Achmer', bei: 'front2 flug soldat erprobung', tuer: 'Zur ersten Einheit mit Düsenjägern.', ruf: 'Achthundertsiebzig Kilometer in der Stunde. Gefährlich ist nur die Landung, da warten die Mustangs auf euch.', wenn: 'motor >= 2 | kunst >= 2 | siege >= 5', dann: 'orden +1, nerven +1', weiter: 'jv berl fahn', t: `
@ flugplatz | me262 58 60 s180 boden steht | meister l | du r
> Achthundertsiebzig Kilometer in der Stunde. Im Landeanflug bist du langsam wie alle, und das wissen die Mustangs. Sie kreisen über dem Platz und warten.`, weg: `
@ flugplatz schnee | me262 66 70 s160 boden steht | offizier l | du mr
> Im Dezember 1944 stehen zwanzig der schnellsten Jäger der Welt im Schnee, weil die Bahn kein Petroleum mehr bringt. Man zieht sie mit Kühen an den Start. Der Kommandeur sagt, das sei die ganze Geschichte dieses Krieges in einem Bild.
{wenn frei.jv}offizier: Galland sammelt die Letzten in München. Kein Befehl, eine Einladung. Er sagt, man müsse der Welt noch zeigen, was dieses Flugzeug kann. Ich weiß nicht, ob man das muss.
offizier: Sonst werden wir Infanterie, für Berlin. Oder wir werden Bauern. In Mecklenburg fehlen Männer.
?? Fliegst du bis zum Schluss?` },
norm: { n: 'Normandie', zeit: '1943-08..1944-12', ort: 'Lille', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Nordfrankreich, wo die Landung erwartet wird.', ruf: 'Ein gutes Quartier am Meer. Alle wissen, dass die Alliierten kommen, nur nicht, wo.', dann: 'nerven +2', weiter: 'abh gef45 bod berl', zuege: 3, t: `
@ strasse | wirt l schuerze | du r schirm
> Ein gutes Quartier, ein schlechtes Gewissen beim Bäcker, der trotzdem grüßt. Alle wissen, dass die Landung kommt, und alle zeigen auf Calais.`, weg: `
@ strasse regen | landser l muede | du mr verband | landser r weit
> Sie kamen in der Normandie, mit allem, was schwimmt, und ihr hattet an dem Morgen zwei Flugzeuge in der Luft. Im Dezember 1944 bist du zurück am Rhein, zu Fuß, mit einem Fahrrad ohne Reifen.
landser: Drüben sitzen die Amis und kochen richtigen Kaffee. Man riecht es, wenn der Wind steht. Ich gehe heute Nacht hinüber. Mit einem weißen Taschentuch.
> In deiner Tasche ist ein Marschbefehl zum Geschwader, für einen großen Angriff an Neujahr. Und in Berlin suchen sie Leute, die mit einer Panzerfaust umgehen können oder das lernen wollen.
?? Wohin gehst du?` },
stab44: { n: 'Stab und Verschwörung', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'In einen Stab nach Berlin.', ruf: 'Hinter den Karten mit den Fähnchen reden manche Offiziere leise davon, dass Hitler wegmuss.', wenn: 'egon.da | orden >= 1 | wissen >= 3', dann: 'wissen +2', weiter: 'hing gef45 berl', zuege: 3, t: `
@ salon | oberst l | offizier ml | tafel 58 60 s80 | du r
> Zimmer mit Teppich, Karten mit Fähnchen, die alle in dieselbe Richtung wandern. Einige Herren schweigen, wenn du eintrittst. Andere fangen dann erst an zu reden.`, weg: `
@ buero nacht +schreibtisch | schreiber l | offizier ml | du r
{wenn juli20 & egon.lebt}> Nach dem 20. Juli haben sie sieben Zimmer auf diesem Flur versiegelt. Du bist zweimal verhört worden. Beide Male hat dich der Beamte gefragt, ob du etwas vergessen hast, und beide Male hast du dir Zeit gelassen mit dem Nein.
{wenn !juli20}> Seit dem 20. Juli, seit der Bombe, die Hitler überlebt hat, sind sieben Zimmer auf diesem Flur versiegelt. Im Dezember 1944 hängen an den Haken noch Mützen, die niemand mehr abholt.
offizier: Der Stab wird aufgelöst. Die Papiere kommen in den Ofen und wir an die Front. Bei Remagen fehlt einer mit Rang. Oder Sie bleiben in Berlin, bei der Verteidigung. So heißt es noch.
> Bei Remagen stehen auf der anderen Seite die Amerikaner. Er sagt es, ohne dich anzusehen, und gibt dir einen Fahrschein, in dem das Ziel noch nicht eingetragen ist.
?? Was trägst du ein?` },
bao44: { n: 'Lautsprecher an der Front', zeit: '1943-07..1944-12', ort: 'Tscherkassy', bei: 'haft osten politik', tuer: '[stn = kess ? Den Zettel dem Nächsten geben. | An die Front, vor den Lautsprecher.]', ruf: '[stn = kess ? Du bleibst bei den anderen im Keller. In ein paar Tagen seid ihr Gefangene der Russen. | Du sollst den Deutschen drüben sagen, dass sie als Gefangene am Leben bleiben.]', dann: 'lautsprecher, ruf_grund +1', weiter: 'tribo', t: `
@ schnee nacht | russe l | du mr ruft | panzer 78 74 s90
{wenn stalingrad & (sechzig_frau | sechzig_geheizt | sechzig_ehrlich)}> Am 2. Februar 1943 steht auf der Kellertreppe die Frau in den zwei Mänteln. Sie sagt dem russischen Leutnant einen Satz, den ihr nicht versteht, und er lässt euch die Decken. Dann geht sie an euch vorbei, zu ihrem Klavier[sechzig_klavier ? . Es ist nicht mehr da. Sie bleibt trotzdem eine Weile stehen. | , und legt die Hand auf das Holz.]
{wenn raeder_gelandet}> Nach drei Wochen brauchen sie dich am Funkgerät nicht mehr. Der Offizier, der dir damals seine Uhr hingelegt hat, bringt dich selbst an die Front, in einem amerikanischen Jeep. „Sie haben eine gute Stimme“, sagt er. „Heute dürfen Sie sogar die Wahrheit sagen.“
{wenn kam.kess}> Von den Neunzehn aus dem Keller leben im Sommer noch vier. Der Junge, dem du den Zettel gegeben hast, ist ausgeflogen worden. Im Lager fragt jemand, wer bereit ist, den Deutschen an der Front zu erzählen, wie es in Stalingrad war.
> Du sprichst nachts mit einem Lautsprecher über ein Feld, zu den Deutschen drüben. „Hier spricht Wieland.“ Drüben steigt eine Leuchtkugel auf, dann kommt eine Granate. Dann ruft jemand deinen Vornamen.`, weg: `
@ schnee abend | russe l | du mr pelzmuetze | panzer 74 70 s120
> Im Dezember 1944 steht dein Lautsprecherwagen an der Weichsel. Gezählt haben sie dreihundert, die auf dein Wort hin herübergekommen sind. Von denen, die es nicht getan haben, steht nirgends eine Zahl.
russe: In vier Wochen geht es weiter, bis nach Berlin. Ich brauche einen, der übersetzt. Und einen, der mir erklärt, wie man bei Ihnen eine Haustür aufschließt.
> Er lacht. Du auch. Danach seht ihr beide auf die Panzer.` },
abh: { n: 'Abgehört', zeit: '1943-07..1944-12', ort: 'Cockfosters', bei: 'haft england', tuer: '[karam_gewarnt ? Weiterspielen und über Tennis reden. | Weiterspielen und nichts sagen.]', fall: 'gefangen >= 1', wenn: 'bei.haft', ruf: '[karam_gewarnt ? Alle wissen von den Mikrofonen. Unten im Keller warten sie, dass sich einer vergisst. | In den Lampen stecken Mikrofone. Du weißt es, die anderen Offiziere wissen es nicht.]', dann: 'abgehoert #abhoerprotokoll, wissen +1', weiter: 'gef45', t: `
@ salon | offizier l +zeitung | offizier ml barhaupt | du r
{wenn !kam.trent}> [kam.norm ? Ein Landungsboot bringt dich über den Kanal, in die falsche Richtung. | In Tunis stehst du mit einer Viertelmillion anderer Gefangener in der Sonne und wartest, dass jemand Zeit für euch hat.] Weil du Dinge weißt, schickt man dich in ein Herrenhaus bei London. Billard, Rosen, und in den Lampen Mikrofone.
{wenn datum <= 1944-07-20}> Abends spielt ihr Billard und redet über den Krieg, als hätten ihn andere angefangen. Die Lampe hört zu.
{wenn datum >= 1944-07-21}> In der Zeitung steht noch jeden Tag etwas vom 20. Juli: In Berlin wollten Offiziere Hitler töten. Seitdem sitzen hier zwei Gruppen an zwei Tischen, und niemand spielt mehr mit dem anderen Tisch.`, weg: `
@ buero +tisch | englaender l +buch | du mr
> Im Dezember 1944 zeigt man dir ein Protokoll. Es ist deine eigene Stimme, auf Papier, [kam.norm ? einen Herbst lang | ein Jahr lang], jeden Abend. Du hast weniger gesagt als die meisten. Trotzdem liest du es bis zum Ende im Stehen.
{wenn !karam_gewarnt}englaender: Sie haben gewusst, dass wir zuhören, und es keinem gesagt. Das merken wir uns. Bald sind wir am Rhein, dort brauchen wir jemanden, der mit Gefangenen reden kann.
{wenn karam_gewarnt}englaender: Sie haben den Herren von den Lampen erzählt. Drei Wochen lang gab es hier nur Tennis. Vergessen habe ich das nicht. Aber bald sind wir am Rhein, und dort brauchen wir jeden, der mit Gefangenen reden kann. Sogar Sie.` },
aeu: { n: 'Befreier', zeit: '1943-07..1944-12', ort: 'Paris', bei: 'befreier', tuer: 'Mit den Alliierten zurück auf den Kontinent.', ruf: 'Dolmetscher in fremder Uniform. Ihr landet in Frankreich, und von da an geht es nach Hause.', dann: 'ruf_truppe +1', weiter: 'heim45', t: `
@ menge | herr ml froh haelt barhaupt | poilu l lacht | du r
> [held = hannes ? In fremder Uniform durch Orte, die du vom letzten Mal kennst. | In fremder Uniform durch Orte, die du aus seinen Briefen kennst.] Ein Bürgermeister küsst dich auf beide Wangen. Dann sagst du etwas, er erkennt den Akzent und tritt einen Schritt zurück.`, weg: `
@ strasse schnee | englaender l +zeitung | du mr | auto 74 84 s110
> Im Dezember 1944 steht ihr vor der deutschen Grenze, dann kommen noch einmal deutsche Panzer durch die Ardennen, und alle sind sehr müde. Zu Weihnachten bekommst du Truthahn aus der Dose und einen eigenen Jeep.
englaender: Im Frühjahr sind wir drüben. Aachen haben wir schon. Zittern Sie, weil Ihnen kalt ist, oder weil Sie sich freuen?
> Du sagst, dir sei kalt.` },
vers44: { n: 'Untergetaucht', zeit: '1943-07..1944-12', ort: 'Berlin', bei: 'berlin geheim versteck', tuer: 'Selbst untertauchen.', ruf: 'Eine Laube in Britz ohne Ofen. Auf der Liste der Bombentoten steht dann ein Name mehr, deiner.', dann: 'untergetaucht, nerven +2', weiter: 'bef berl hing', erbe: 'bef berl hing', einstieg: 1, zuege: 3, t: `
@ stube nacht | du ml nah mantel muede
> Eine Laube in Britz, im Winter mit Eis an der Innenwand. Nach einem Luftangriff hast du deinen Namen selbst auf die Liste der Toten geschrieben. Du bist tot. Es ist ruhiger so.`, weg: `
@ schnee abend | alte l +kanne | du mr mantel
> Im Dezember 1944 friert in der Laube das Waschwasser. Einmal in der Woche stellt eine alte Frau eine Kanne Suppe an den Zaun, ohne dass ihr je darüber gesprochen hättet. Heute bleibt sie zum ersten Mal stehen.
alte: Die Russen sind bald da, sagen sie. Und bei uns suchen sie jetzt jeden, der noch laufen kann. Heute haben sie in der Kolonie nebenan zwei geholt. Deserteure.
> Du kannst dich ganz still verhalten und hoffen, dass die Front schneller ist als die Streifen. Oder du gehst dahin, wo in dem Durcheinander keiner mehr nach Papieren fragt, in die Stadt, zu denen, die dort noch jemanden brauchen.
?? Bleibst du in der Laube?` },
maq: { n: 'Vercors', zeit: '1943-07..1944-12', ort: 'Vassieux-en-Vercors', bei: 'frankreich geheim zufuss', tuer: '[stn = ata43 ? Zu den Leuten auf dem Berg, nachts, mit dem Fallschirm. | Auf der Hochebene bleiben.]', ruf: 'Viertausend Leute wollen auf dem Vercors eine freie Republik ausrufen und auf die Alliierten warten.', dann: 'ruf_grund +1', weiter: 'bef heim45', t: `
@ berg | trikolore 46 78 s90 | poilu l +gewehr schieber froh | poilu 40 weit hebt schieber | du r
{wenn kam.ata43}> Du springst in einer Nacht mit halbem Mond, mit einem Pass auf den Namen Hans Meier aus Straßburg und zwei Päckchen Tee. Unten brennen drei Feuer. Der Erste, der dich findet, hält dir das Gewehr hin, damit du es ihm hältst, während er deinen Fallschirm zusammenlegt. Seide, sagt er, die nimmt seine Schwester.
> Ein Winter mit Schnee bis an die Fenster, vierhundert Leute und ein Radio. Im nächsten Sommer sind es viertausend. Am 3. Juli 1944 ruft ihr auf dem Berg eine Republik aus und baut eine Landebahn für die Flugzeuge, die euch helfen werden.`, weg: `
@ berg schnee rauch | partisan l muede | du mr baske | kreuz 78 84 s60
> Auf der Landebahn, die ihr gebaut habt, sind am 21. Juli 1944 deutsche Lastensegler gelandet. Von den viertausend haben sich die meisten durch die Wälder gerettet. Vassieux gibt es nicht mehr. Im Dezember stellt ihr dort Kreuze auf, und niemand sieht dich dabei an.
partisan: Die Amerikaner nehmen Dolmetscher, bis nach Deutschland hinein. Dann kannst du nach Hause.
> Es gibt auch das andere. Du hast noch einen falschen deutschen Pass und eine Adresse in Berlin, wo jemand wartet, der seit einem Jahr nicht mehr auf die Straße kann. Man käme vor den Panzern dort an.
?? Wie kommst du nach Hause?` },
kz44: { n: 'Konzentrationslager', zeit: '1943-07..1944-12', ort: 'Mittelbau-Dora', bei: 'haft kz', fall: 'akte >= 5 | stn = lag43 | stn = kess | ruf_grund >= 8', chance: .3, dann: 'nerven +4, wissen +4', weiter: 'bef hing', erbe: 'bef', t: `
@ keller | haeftling l nah | wache r fern | du mr
{wenn kam.kess}> Du nimmst den Zettel und fliegst die Maschine hinaus. Im Lazarett erzählst du, was du in Stalingrad gesehen hast, laut und mit Zahlen. Nach drei Wochen holen sie dich vom Bett weg. Wehrkraftzersetzung, sagt der Richter.
{wenn kam.lag43}> In Buchenwald fragen sie, wer mit Metall umgehen kann, und du trittst vor. Es heißt, wer Arbeit hat, lebt länger. Der Lastwagen fährt nur zwei Stunden.
{wenn !kam.kess & !kam.lag43}> Sie sind zu viert, und sie wissen den Namen, unter dem dich nur sechs Leute kennen. Du denkst in den Nächten danach nicht an die Schläge, sondern daran, welcher von den sechs es war. Dann kommt der Zug.
> Das Lager liegt in einem Stollen im Harz, Staub, Schweißfunken, kein Tag und keine Nacht. [motor >= 3 ? Du siehst an den Teilen, dass sie nicht fliegen werden wie ein Flugzeug. Sie werden nur ankommen: Raketen. | Was sie hier bauen, ist lang wie ein Eisenbahnwagen und spitz.] Du drehst die Schrauben um eine Umdrehung zu wenig. Alle tun das. Niemand sagt es.`, weg: `
@ lager schnee rauch | haeftling l nah | du mr | haeftling r weit
> Im Dezember 1944 spürt ihr nachts ein Grollen im Boden, und es ist kein Gewitter. Die Wachen verbrennen Papiere. Morgens fehlen mehr als sonst, und man lässt sie einfach liegen.
haeftling: Halt noch durch. Iss den Schnee nicht. Geh nie als Letzter in der Reihe. Es dauert nicht mehr lange.
> Er sagt es jeden Abend, zu jedem, der noch steht.` },
ost44: { n: 'Rückzug im Osten', zeit: '1943-07..1944-12', ort: 'Minsk', bei: 'front2 transport2 flug soldat osten', tuer: '[stn = kess ? Den Zettel nehmen und fliegen. | Transportflieger im Osten bleiben.]', ruf: '[stn = kess ? Du bringst die letzte Maschine heraus, mit Verwundeten bis unter das Dach. Er bleibt hier. | Die Front läuft euch jetzt entgegen, und ihr räumt Platz um Platz.]', dann: 'nerven +2', weiter: 'ostsee berl fahn gef45', t: `
@ land brand | lkw 60 80 s90 | soldat 30 weit geht helm | soldat 20 weit geht helm | du r nah
> Ihr räumt Plätze, die ihr vor drei Jahren erobert habt, in umgekehrter Reihenfolge. Hinter euch gehen die Dörfer an. Das ist jetzt ein Befehl, mit Formular.`, weg: `
@ scheune schnee | offizier l muede | du mr pelzmuetze | landser r muede
{wenn kam.kess}> Den Jungen ohne Schuhe siehst du seit zwei Jahren fast jede Nacht. Er fragt nichts, er rückt nur zur Seite, damit du Platz hast.
> Im Dezember 1944 steht ihr dort, wo ihr 1939 losgeflogen seid. Hinter euch laufen die Straßen voll mit Wagen, Betten und Kindern. Der Kommandeur teilt den Rest der Einheit auf, und er macht es schnell, weil er ohnehin nichts mehr davon hat.
offizier: Wer noch eine Maschine hat, fliegt an die Ostsee und holt Leute heraus. Wer keine hat, wird Infanterie und geht nach Berlin.
> Beim Hinausgehen sagt er noch, dass die Amerikaner am Rhein stehen und dass Mecklenburg ein ruhiges Land ist. Es klingt wie eine Wetterauskunft.
?? Wo willst du sein, wenn es zu Ende geht?` },
},
szenen: [
{ id: 'hamburg', ort: 'Hamburg', art: 'fest', zeit: '1943-07-27', bei: 'wild rv njr', t: `
@ flugplatz nacht | kdr44 l | me109 66 62 s150 boden steht | du r leder haube
> Vor drei Nächten haben die Engländer Silberpapier abgeworfen, Tonnen davon, in schmalen Streifen. Seitdem zeigt jedes Funkmessgerät zwischen Husum und Köln Flugzeuge, wo keine sind. Die Nachtjäger mit ihren teuren Geräten fliegen im Kreis, und die Flak schießt auf Papier. Hamburg brennt seit Sonntag.
{wenn stn = wild}> Euch macht das nichts. Ihr hattet nie ein Gerät. Ihr sitzt in Tagjägern, einsitzig, und sucht die Bomber mit bloßem Auge vor dem Feuer, das sie selbst gemacht haben. Man nennt es „Wilde Sau“.
{wenn stn = rv}> Du fliegst sonst am Tag. Aber die von der „Wilden Sau“ haben keine eigenen Maschinen, sie leihen sich nachts eure, und heute hat der Kommandeur gefragt, wer seine selbst fliegen will. Man braucht dafür kein Gerät. Man sucht die Bomber mit bloßem Auge vor dem Feuer, das sie selbst gemacht haben.
{wenn stn = njr}> Auf deinem Bildschirm ist seit Sonntag nur noch Schnee. Also hat man dir eine einsitzige Messerschmitt hingestellt, ohne Funker und ohne Gerät. Du sollst die Bomber mit bloßem Auge suchen, vor dem Feuer, das sie selbst gemacht haben.
kdr44: Die Führung sagt Ihnen, was sie weiß. Das ist nichts. Fliegen Sie dorthin, wo es hell ist.
! stanniol43
:not
:gefangen
:bruch
@ land nacht | glut 70 60 s120 | bauer l +eimer | du r leder barhaupt
{dann hamburg @Hamburg, nerven +2}
> Zu Fuß bis zur nächsten Straße. Über der Elbe ist der Himmel so hell, dass du einen Schatten wirfst, mitten in der Nacht, und er zeigt von der Stadt weg. Ein Bauer hat Eimer auf einen Wagen geladen. Er fragt nicht, woher du kommst. Er fragt, ob du lenken kannst.
-> stadt
:heim
{dann hamburg @Hamburg, nerven +2}
{wenn hier.ham_ab}{dann siege +1, gemeldet +1, nerven +1}
{wenn hier.ham_landet}-> fahrt
@ flugplatz nacht | mechw44 l +lampe | du r leder haube muede
> In Stade wischt der Wart mit dem Ärmel über deine Haube und sieht sich dann den Ärmel an. Es ist schwarz und fettig, und es geht nicht ab.
{wenn hier.ham_ab}> Auf dem Leitwerk ist Platz für einen Strich. Der Wart hat den Pinsel schon in der Hand. Du sagst, das habe Zeit bis morgen.
mechw44: Ich hab die Frau in Hammerbrook. Süderstraße, zweiter Stock. … Sie waren doch darüber. Wie sieht es denn aus?
?? Du bist über Hammerbrook geflogen. Es gibt dort keine Süderstraße mehr. Was sagst du?
? „Da steht noch was.“ {luegen +1, schuld +1}
?> Er bedankt sich, dreimal. Dann tankt er deine Maschine auf, bis es überläuft. Am Mittag ist er fort, mit einem Fahrrad, und eine Woche später schickt jemand das Fahrrad zurück.
? Ihm sagen, was du gesehen hast. {nerven +2, ruf_truppe +1}
?> Er nickt bei jedem Wort. „Danke“, sagt er. „Die anderen haben gesagt, da steht noch was.“ Dann fragt er, ob er heute Nacht trotzdem deine Maschine machen darf. Er weiß sonst nicht, wohin mit den Händen.
-> nachwort
:fahrt
@ flugplatz nacht | mechw44 l +lampe | du r leder haube
> Du bist der Einzige, der heute Nacht freiwillig in Stade landet. Der Wart wischt mit dem Ärmel über deine Haube und sieht sich dann den Ärmel an. Auf dem Hof steht ein Lastwagen mit Schläuchen. Hinten ist noch Platz zwischen zwei Lehrlingen von der Berufsfeuerwehr.
:stadt
@ bach nacht brand rauch | glut 52 50 s170 | feuerwehr44 l helm +eimer | du r barhaupt muede
> Ihr kommt bis zum ersten Kanal. Weiter geht es nicht, die Straße dahinter ist flüssig. Der Wind kommt von hinten und geht in das Feuer hinein, so stark, dass die Lehrlinge sich an den Händen halten. Er nimmt mit, was nicht festgemacht ist.
@ bach nacht brand | glut 50 46 s150 | frau43 l nah angst | kind43 ml traurig | du r nah barhaupt
> An der Mauer steht eine Frau bis zum Hals im Wasser. Auf den Schultern hat sie ein Kind. Sie hält sich mit beiden Händen an einem Eisenring fest.
frau43: Nehmen Sie das Kleine. Ich kann nicht loslassen. Es geht nicht. Ich habe es versucht.
?? Über euch rutscht das erste Dach. In den Kahn passt noch jemand. Was tust du?
? Das Kind nehmen und ihr sagen, dass du wiederkommst. {gerettet +1, nerven +2, herta_kind, folge herta46 1946-03..1949}
?> Du brauchst vier Minuten hin und zurück. Der Ring ist noch da. Du rufst, bis dir jemand die Hand auf die Schulter legt. Eine Stunde später steht sie am anderen Ufer, in einer Decke, die ihr nicht gehört, und hat keine Ahnung, wie sie dorthin gekommen ist.
? Mit ihr reden, bis die Hände aufgehen. {gerettet +2, nerven +2, verwundet +1, herta_beide, folge herta46 1946-03..1949}
?> Du fragst sie nach allem, was dir einfällt: nach der Straße, dem Bäcker, dem Hund. Beim Hund lässt sie los. Deine Jacke raucht, als ihr um die Ecke seid, und an den Händen hast du noch im Winter neue Haut. „Das Kleine gehört gar nicht zu mir“, sagt sie im Kahn. „Das stand da.“
? Den Kahn umdrehen. Das Dach kommt. {schuld +3, nerven +3}
?> Das Dach kommt, genau dorthin, wo ihr gewesen wärt. Das sagen dir alle. Es ist auch wahr.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In der Nacht zum 28. Juli 1943 warfen 787 britische Flugzeuge ihre Bomben auf den Osten Hamburgs. Nach einem heißen, trockenen Tag wuchsen die Brände zusammen und sogen die Luft aus den Straßen wie in einen Kamin. Etwa 18.500 Menschen starben in dieser Nacht, in den zehn Tagen der „Operation Gomorrha“ zwischen 34.000 und 40.000. Über das Silberpapier wussten auch die Deutschen Bescheid. Sie hatten dasselbe erfunden und es geheim gehalten, damit der Gegner nicht darauf kommt.
> Den Luftkrieg gegen Städte hatte Deutschland begonnen, mit Warschau, Rotterdam, London und Coventry. Der Wart, die Frau am Ring, das Kind und Hannes sind erfunden.
` },
{ id: 'schweinfurt', art: 'fest', zeit: '1943-10-14', bei: 'rv', t: `
@ flugplatz | me109 50 56 s170 boden steht | hoppe43 l | zilken43 ml lacht | du r leder haube
> Unter deinen Flächen hängen zwei Ofenrohre. Darin stecken Raketen für einen Granatwerfer der Infanterie. Man schießt sie aus tausend Metern in den Pulk, damit er auseinandergeht, und dann fliegt man hinein. Mit den Rohren fliegt sich eine Messerschmitt wie ein Kleiderschrank.
> Hoppe ist seit Spanien dabei. Zilken ist seit Montag dabei. Er hat dir ein Foto von seinem Hund gezeigt, und du hast dir den Namen von dem Hund gemerkt und nicht seinen.
hoppe43: Ein Schwarm hält so lange, bis der Neue etwas Tapferes tut. Zilken? Tu heute nichts Tapferes.
zilken43: Jawohl, Herr Oberfeldwebel.
! schwein43
:not
:gefangen
:bruch
@ land | du mr leder barhaupt verband | bauer l
{dann verwundet +1, nerven +1}
> Am Abend findet dich Hoppe. Er ist mit einem Milchwagen gekommen. Auf dem Heimweg zählt ihr elf Wracks, vier von uns und sieben von ihnen. Dann hört ihr auf, weil der Milchmann mitzählt.
-> abend
:heim
@ flugplatz abend | hoppe43 l | du r leder haube muede
:abend
{wenn hier.schwein_werfer}{dann siege +1, gemeldet +1}
{wenn hier.schwein_zilken}{dann schuld +1, nerven +2}
{wenn hier.schwein_schuss}{dann siege +1, gemeldet +1, schuld +2, nerven +1, folge raeder47 1946-10..1951}
{wenn hier.schwein_raeder}{dann gerettet +1, akte +1, folge raeder47 1946-10..1951}
{wenn hier.schwein_zilken}> Zilken liegt im Krankenhaus in Würzburg. Der Schirm ist halb aufgegangen, und die Fichten haben den Rest gemacht. Sie sagen, er wird wieder. Sie sagen nicht, was.
{wenn !hier.schwein_zilken}> Zilken sitzt auf einer Kiste und hält sein Brot mit beiden Händen fest. Er hat die Augen zugemacht, als sie auf ihn zukamen. Er erzählt es jedem, ungefragt.
{wenn hier.schwein_raeder}hoppe43: Neun Schirme. Ich habe dem Gefechtsschreiber gesagt, wir hätten den letzten Rest verschossen, darum. Ich habe gesagt, die Räder habe ich nicht gesehen. … Der Letzte hat gewinkt, das habe ich gesehen.
{wenn hier.schwein_schuss}hoppe43: Der Gefechtsschreiber fragt, ob an der letzten etwas Besonderes war. Ich habe gesagt: nein.
{wenn hier.schwein_schuss}> Dann sieht er dich an, länger, als ein Oberfeldwebel einen Hauptmann ansehen darf. „In Spanien hat das gegolten“, sagt er. „Räder heraus. Auf beiden Seiten.“
> In der Messe lassen sie sechzig Bomber hochleben. Von den Neuen, die am Montag gekommen sind, sitzen drei am Tisch. Am Montag waren es acht.
?? Sie haben für die fünf keine Stühle weggeräumt. Der Kommandeur winkt dich zu sich, du sollst etwas sagen. Was sagst du?
? Fünf Namen. Du hast sie dir am Montag auf Heftpflaster geschrieben. {ruf_truppe +2, nerven +1}
?> Bei Kowalski stockst du, weil das Pflaster nass geworden ist. Hoppe hilft dir. Danach singt keiner mehr, und der Kommandeur trinkt sein Glas im Stehen aus.
? „Sechzig. Das machen die nicht noch einmal.“ {ruf_partei +1, luegen +1}
?> Alle klopfen auf den Tisch. So weit kommen sie vier Monate lang nicht wieder. Dann kommen sie mit Jägern, die bis Berlin mitfliegen, und danach machen sie es jeden Tag.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 14. Oktober 1943 starteten 291 amerikanische B-17, um die Kugellagerwerke in Schweinfurt zu zerstören. Begleitjäger hatten sie nur bis zur deutschen Grenze. Sechzig wurden abgeschossen, viele weitere kamen als Wracks nach Hause. In Amerika heißt der Tag „Schwarzer Donnerstag“. Die deutschen Jäger verloren zwischen 35 und 38 Maschinen. Raketen aus Rohren unter den Flächen gab es wirklich. Sie trafen selten und zerrissen doch die Verbände.
> Dass ausgefahrene Räder „Ich gebe auf“ hießen, haben Flieger beider Seiten erzählt. Eine Regel stand nirgends. Von einem amerikanischen Geschwader hieß es sogar, eine Besatzung habe die Räder ausgefahren und dann doch geschossen. Die deutschen Piloten, die man Jahre später fragte, wussten davon nichts. Hoppe, Zilken und die Neun an den Schirmen sind erfunden.
` },
{ id: 'gejagt', art: 'fest', zeit: '1944-05-24', bei: 'rv', t: `
@ flugplatz | kahle44 l | du mr leder haube +stock | me109 70 64 s130 boden steht
> Im Februar sind sie mit eigenen Jägern gekommen, silbernen Mustangs, die bis Berlin mitfliegen und zurück. Bis dahin hast du gejagt. Jetzt warten sie über deinem Platz, bis dein Tank leer ist und du herunterkommen musst.
> Dein Rottenflieger heißt Kahle. Er ist der siebte in diesem Jahr. Hundertzwölf Flugstunden, davon neun auf der Messerschmitt. In seinem Alter hattest du mehr und hast gedacht, das sei wenig.
kahle44: Ist es schlimm, wenn ich beim Start nach links ziehe, Herr Hauptmann?
held: Es ist die Maschine. Sie zieht bei allen. Bleib hinter mir und sag mir, wenn etwas leuchtet.
! gejagt44
:not
:gefangen
:bruch
@ land | bauer l | du mr leder barhaupt verband
{dann verwundet +1}
:bahn
:heim
{wenn hier.gej_bahn}@ land | junge44 l | me109 62 64 s150 boden steht | du r leder haube
{wenn hier.gej_bahn}> Seit letztem Herbst dürfen auf der Autobahn Fahrräder fahren, weil sonst keiner mehr kommt. Der Junge fragt, ob du überholen willst. Dann fährt er zwölf Kilometer, um für dich zu telefonieren.
{wenn !hier.gej_bahn}@ flugplatz abend | platzwart44 l | du mr leder haube muede
{wenn hier.gej_flak}> Die eigene Flak hat dir ein Loch in das Seitenruder geschossen. Der Kanonier kommt selbst, um es sich anzusehen. Er ist sechzehn. Er entschuldigt sich.
{wenn hier.gej_kahle_tot}{dann schuld +2, nerven +3, folge kahle_vater 1946-04..1950}
{wenn hier.gej_kahle & !hier.gej_kahle_tot}{dann gerettet +1, nerven +1, folge kahle47 1946-10..1950}
{wenn !(hier.gej_kahle | hier.gej_kahle_tot)}{dann nerven +2}
{wenn hier.gej_kahle_tot}> Kahle liegt hinter der Hecke am Ostrand. In seinem Spind sind zwei Hemden, ein Rasierapparat, den er noch nicht gebraucht hat, und ein angefangener Brief: „Liebe Eltern, mein Hauptmann sagt, es ist die Maschine.“
{wenn hier.gej_kahle & !hier.gej_kahle_tot}@ messe abend | kahle44 l lacht | du r leder barhaupt
{wenn hier.gej_kahle & !hier.gej_kahle_tot}> Kahle hat Erde in den Haaren, und er hat Hunger. Er isst drei Teller Kohl. Es ist Kohl aus dem Feld, in dem er stand. Der Koch hat darauf bestanden.
{wenn !(hier.gej_kahle | hier.gej_kahle_tot)}> Von Kahle hört man am Abend. Er ist in einer Wiese bei Lippstadt gelandet und hat vergessen, wie sein Platz heißt.
platzwart44: Morgen kommen zwei Neue. Der eine hat hundertsechs Stunden, der andere bringt ein Akkordeon mit.
?? Du darfst der Gruppe eine Schulstunde geben, eine einzige, bevor sie fliegen. Was bringst du ihnen bei?
? Landen, tief und schnell, mit einem Mustang im Rücken. {ruf_truppe +2, gerettet +1}
?> Ihr übt es über einem Kornfeld, mit dir als Mustang. Der mit dem Akkordeon überlebt dreimal so lange wie der Durchschnitt. Das sind neun Tage.
? Aussteigen. Wie man es überlebt, und wo. {ruf_truppe +1, ruf_partei -1, gerettet +1, akte +1}
?> Du sagst ihnen, eine Maschine sei in zwei Tagen gebaut. Du sagst, dass man achtzehn Jahre brauche für das andere. Jemand schreibt das mit und gibt es weiter, und der Kommandeur bittet dich, solche Sätze zu lassen.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Seit Anfang 1944 begleiteten amerikanische Mustangs die Bomber bis nach Berlin. Im Frühjahr durften sie die Verbände verlassen und die deutschen Jäger suchen, wo sie sie fanden, auch bei Start und Landung. Allein von Januar bis Mai 1944 verlor die deutsche Jagdwaffe über zweitausend Piloten. Die Neuen kamen mit immer weniger Stunden an die Front, am Ende mit etwa einem Drittel dessen, was ein Amerikaner geflogen hatte.
> Autobahnen dienten gegen Kriegsende wirklich als Behelfsplätze, und ab Herbst 1943 durften dort Radfahrer fahren. Kahle, der Junge und Hannes' Landungen sind erfunden.
` },
{ id: 'dreissig', art: 'fest', zeit: '1944-09-04..1944-09-18', bei: 'rv', t: `
@ flugplatz | behnke44 l salut | mueck44 ml +buch | siebert44 44 weit | du r leder barhaupt
> Der Kommandeur ist im August gefallen und sein Vertreter neun Tage danach. Seit Montag führst du die Gruppe, weil du der Älteste bist, der noch da ist. Vor der Baracke stehen sechs Neue, der Größe nach. Der Kleinste hat ein Telefonbuch unter dem Arm.
behnke44: Sechs Mann zur Stelle, Herr Hauptmann. Ich habe durchgezählt.
> Flugzeuge hast du genug. Unter den Bäumen stehen vierzig, und die Farbe riecht noch. Was fehlt, ist das Benzin. Einmal in der Woche kommt ein Tankwagen, und jedes Mal ist weniger darin. Davon sollen die sechs lernen, wie man das hier überlebt. Und davon sollen sie es tun.
> Die Division ruft an, bevor du ihre Namen weißt.
! dreissig44
:viele
{dann vergeht 1944-11-08}
{dann gerettet +2, ruf_truppe +2, nerven +1}
{wenn hier.dreissig_mueck}@ messe abend | mueck44 l lacht barhaupt | du r leder barhaupt
{wenn !hier.dreissig_mueck}@ messe abend | platzwart44 l | du r leder barhaupt
> Es ist November, und am Tisch der Neuen sitzen immer noch Neue. In der Gruppe erzählt man sich, das gebe es sonst nirgends. Man erzählt es leise, denn dahinter stecken Stunden, für die es keinen Beleg gibt.
-> folgen
:wenige
{dann vergeht 1944-11-08}
{dann schuld +1, nerven +2}
@ messe abend | platzwart44 l | du r leder barhaupt muede
> Es ist November. Der Platzwart hat die Stühle am Tisch der Neuen enger gestellt, damit es nicht so aussieht. Dann hat er sie wieder auseinandergestellt, weil am Montag die Nächsten kommen.
-> folgen
:keiner
{dann vergeht 1944-11-08}
{dann schuld +3, nerven +3}
@ stube +betten | platzwart44 l haelt +buch | du r leder barhaupt muede
> Es ist November. Der Platzwart räumt die Stube der Neuen aus. Sechs Koffer, sechs Paar Schuhe, ein Telefonbuch.
platzwart44: Wohin damit, Herr Hauptmann? Der Post kann ich das nicht geben. Da steht ja jeder drin.
-> folgen
:folgen
{wenn hier.dreissig_gemeldet}{dann akte +1, ruf_partei -1}
{wenn hier.dreissig_ertappt}{dann akte +2}
{wenn hier.dreissig_zahl}{dann akte +1, schuld -1}
{wenn hier.dreissig_vordruck}{dann luegen +1}
{wenn hier.dreissig_gemeldet}> Bei der Division hängt ein Zettel mit deinem Namen, darauf steht „schwierig“. Er hängt über dem Tisch, an dem das Benzin verteilt wird.
{wenn hier.dreissig_ertappt}> Der Prüfer hat drei Seiten über deine Motoren geschrieben. Auf der dritten steht das Wort „Wehrkraft“.
{wenn hier.dreissig_zahl}> Ein Brief von dir ist geöffnet worden, bevor er ankam. Du weißt es, weil dich seitdem ein Herr aus Soest freundlich grüßt.
> An der Wand hängt noch das Fernschreiben vom großen Schlag. Zweitausend Jäger an einem Tag. Jemand hat mit Bleistift daruntergeschrieben: „Und wer fliegt sie?“
{dann folge telefonbuch46 1946-04..1949, folge polczyk47 1946-09..1949}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Neue deutsche Jagdflieger hatten 1944 noch 111 Flugstunden, davon zwanzig auf der Maschine, mit der sie in den Kampf mussten. Schuld war vor allem das Benzin. Seit dem 12. Mai 1944 griffen die Amerikaner die Werke an, die es aus Kohle machten. Im April lieferten diese Werke 175.000 Tonnen Flugbenzin, im Juli 30.000 und im September 5.000. Zugleich baute die Industrie mehr Jäger als je zuvor.
> Um die Werke zu reparieren und unter die Erde zu verlegen, setzte das Regime 350.000 Menschen ein, darunter etwa 100.000 Häftlinge aus Konzentrationslagern. Viele starben daran. Jeder Tropfen, der in diesem Spiel verteilt wird, kam auch von ihnen.
> Die Angriffe vom 12. und 28. September, vom 7. Oktober und vom 2. November 1944 haben stattgefunden. Den „Großen Schlag“ mit zweitausend Jägern plante Adolf Galland, der General der Jagdflieger, und er sparte dafür Maschinen und Benzin. Hitler verbrauchte beides für die Offensive in den Ardennen und für den Angriff am Neujahrsmorgen. Die sechs Neuen, der Prüfer und die Rechnung mit den Stunden sind erfunden. Wer in Oberschlesien wohnte, konnte 1941 wirklich durch ein Formular Deutscher und Soldat werden.
` },
{ id: 'lichtdom', ort: 'Brandenburg-Briest', art: 'fest', zeit: '1943-12-16', bei: 'wild', t: `
@ flugplatz nacht rauch | radeke43 l | du r leder haube | me109 60 60 s130 boden steht
> Im Sommer seid ihr hundertzwanzig gewesen, in drei Geschwadern. Im Herbst kam das schlechte Wetter, und keiner hat den Befehl geändert. Man hat euch das Fliegen bei Nacht beigebracht. Das Landen im Nebel sollte später kommen.
> Der Neue heißt Radeke. Er ist neunzehn, hat vierzig Nachtstunden und schreibt sich auf, was du sagst.
radeke43: Herr Hauptmann, im Heft steht: „Bei Nebel über allen Plätzen ist die Maschine aufzugeben.“ Heißt das, man springt? Im Dunkeln?
{wenn kunst >= 2}held: Es heißt, dass eine Messerschmitt acht Wochen braucht und ein Fallschirm acht Mark kostet. Und dich haben sie vergessen dazuzuschreiben.
{wenn !(kunst >= 2)}held: Das heißt es. Heute nicht. Heute ist es klar.
> Um acht heißt es: fünfhundert Bomber auf Berlin. Um neun steht der Nebel.
! nebel43
:bruch
:not
:gefangen
@ flugplatz nacht rauch | horch43 l +lampe | du r verband leder
{dann verwundet +1, nerven +2}
{wenn hier.nebel_allein}> Du sitzt im Gras und blutest aus der Augenbraue. Der Mann mit den Kopfhörern reicht dir seinen Schal. Radeke rufen sie um halb elf an, aus einem Gasthof in Pritzerbe. Er hat eine Beule und will wissen, wer den Fallschirm bezahlt.
{wenn hier.nebel_beide}> Du sitzt im Gras und blutest aus der Augenbraue. Radeke sitzt neben dir. Er hat seine Maschine eine Minute nach dir in dieselbe Wiese gesetzt, auf den Bauch, weil er dachte, das gehöre so.
-> danach
:schirm
@ land nacht rauch | fallschirm 34 60 s110 | du mr leder barhaupt
{dann nerven +2}
{wenn hier.nebel_allein}> Du findest Radeke auf einer Schafweide, zwei Kilometer weiter. Er hat gehört, wie jemand auf Deutsch flucht, und ist darauf zugegangen.
{wenn !hier.nebel_allein}> Ihr findet einander, weil Radeke singt. Er sagt, das habe seine Mutter ihm beigebracht, für den Fall, dass er sich im Wald verläuft.
{wenn hier.nebel_see}> Deine Maschine liegt im See. Eine Woche lang fischt der Fischer Benzin.
-> danach
:heim
@ flugplatz nacht rauch | horch43 l +lampe | du r leder haube muede
{dann nerven +1}
{wenn hier.nebel_radeke}> Man hat ihn gehört, sagt der Mann mit den Kopfhörern. Er war zwanzig Meter zu weit links, und dort steht die Werfthalle. Der Mann hat die Kopfhörer noch in der Hand und will sie dir geben, als gehörten sie dir.
{wenn hier.nebel_radeke}{dann schuld +2, nerven +2}
{wenn hier.nebel_radeke}> Radeke hat gesagt: Ich mache, was Sie machen. In seinem Heft steht als Letztes deine Landegeschwindigkeit, zweimal unterstrichen.
{wenn !hier.nebel_radeke & hier.nebel_beide}> Radeke steht schon, als du aus der Maschine kletterst. Er war vor dir unten. Er hat es selbst nicht gemerkt.
{wenn hier.nebel_allein}> Um halb elf ruft Radeke an, aus einem Gasthof in Pritzerbe. Er ist durch ein Gewächshaus gefallen. Er will wissen, wer das bezahlt.
:danach
@ messe nacht | kdr44 l +brief | du mr leder
> Am nächsten Morgen liegt die Rechnung auf dem Tisch. Sechs Maschinen hat der Gegner gekostet. Neunundzwanzig hat der Nebel gekostet. Der Kommandeur soll einen Bericht nach oben schreiben und fragt dich, ob du mit unterschreibst.
kdr44: Ich könnte schreiben: „Feindeinwirkung.“ Dann fliegen wir morgen wieder.
?? Er hält dir den Füller hin. Was soll darüberstehen?
? „Wetter.“ Und alle neunundzwanzig Namen. {ruf_truppe +2, ruf_partei -1, akte +1, wilde_sau_namen}
?> Er schreibt sie von Hand, damit es langsamer geht. Vom General kommt der Bericht zurück, mit einem Fragezeichen am Rand. Im Januar wird es ruhiger, und im März löst man euch auf. Ob es an den Namen liegt, sagt keiner.
? „Feindeinwirkung.“ Es steht ja nur auf Papier. {luegen +1, schuld +1}
?> In der nächsten Nacht ist wieder Nebel, und ihr startet wieder.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die „Wilde Sau“ war ein Einfall des Bomberfliegers Hajo Herrmann. Im Sommer 1943 hatte sie Erfolg. Im Winter verlor sie mehr Maschinen durch das Wetter als durch den Feind, und viele Piloten stiegen aus, weil sie keinen Platz mehr sahen. Im Frühjahr 1944 gab man sie auf.
> Am 16. Dezember 1943 griffen 483 Lancaster Berlin an. 25 wurden abgeschossen. 29 weitere gingen in England verloren, auf dem Heimweg, im Nebel. In dieser Nacht suchten auf beiden Seiten der Nordsee müde junge Männer dieselben paar Meter Boden. Radeke, der Horcher und die Zahlen des Kommandeurs sind erfunden.
` },
{ id: 'rumpfname', art: 'fest', zeit: '1944-03-30', bei: 'nacht2', t: `
@ halle nacht | lohse44 l | bartsch44 ml | bf110 70 58 s150 boden steht | du r leder haube
> Seit dem Winter fliegst du zu dritt, in einer zweimotorigen Messerschmitt. Vorn du, dahinter Lohse mit dem Suchgerät, hinten Bartsch, der die Augen hat. Im Rücken der Kabine stecken zwei Kanonen, die schräg nach oben zeigen. Man fliegt damit unter einen Bomber, dorthin, wo er keinen Schützen hat und nichts sieht, und schießt ihm in den Bauch.
lohse44: Das nennen sie „Schräge Musik“. Ich habe früher in einem Tanzorchester gespielt. Ich finde den Namen nicht lustig.
> Heute ist Halbmond, und es ist klar bis hinunter. Lohse sagt, bei dem Wetter kommt keiner, der bei Verstand ist. Um elf melden sie achthundert.
! schraeg44
:not
:gefangen
:bruch
@ land nacht | lohse44 l | bartsch44 ml verband | du mr leder barhaupt
{dann verwundet +1}
:heim
@ flugplatz nacht | bf110 60 60 s130 boden steht | lohse44 l muede | bartsch44 ml | du r leder haube
{wenn hier.edna_flaeche}{dann name_am_rumpf, siege +1, gemeldet +1, nerven +1, folge edna47 1946-09..1951}
{wenn hier.edna_rumpf}{dann name_am_rumpf, siege +1, gemeldet +1, schuld +2, nerven +1, folge edna47 1946-09..1951}
{wenn hier.edna_lass}{dann akte +1, ruf_grund +1, folge edna48 1948-07..1949-04}
{wenn hier.edna_flaeche}> „Sechs“, sagt Bartsch beim Aussteigen. Er sagt es, wie man eine Hausnummer sagt. In so einer Lancaster sitzen sieben.
{wenn hier.edna_rumpf}> Bartsch hat etwas im Ärmel stecken. Es ist ein Stück Blech, gelb gestrichen, mit einem halben Buchstaben darauf. Es könnte ein E sein. Er will es wegwerfen und tut es dann nicht.
{wenn hier.edna_lass}> „Kein Kontakt“, schreibt Lohse in das Bordbuch, in Schönschrift. Der Bordbuchoffizier zählt neunzig Abschüsse in dieser Nacht. Er fragt, wie man in so einer Nacht keinen Kontakt haben kann.
{wenn !(hier.edna_flaeche | hier.edna_rumpf | hier.edna_lass)}{dann nerven +1}
{wenn !(hier.edna_flaeche | hier.edna_rumpf | hier.edna_lass)}> Es ist nichts geworden heute Nacht. Lohse legt die Kopfhörer weg und sagt, er habe noch nie so viele Feuer auf einmal gesehen, und keines davon sei seins.
> Beim Frühstück haben sie das Radio an. Es ist die beste Nacht, die eure Nachtjagd je hatte. Einer singt. Lohse steht auf und geht hinaus.
{wenn hier.edna_gelesen}lohse44: Edna May. Meinen Sie, das ist die Frau vom Piloten? Oder die Mutter?
{wenn !hier.edna_gelesen}lohse44: Manche haben Namen auf den Rumpf gemalt. Haben Sie das gewusst? Frauennamen.
?? Er steht am Zaun und raucht, obwohl er nicht raucht. Was sagst du?
? „Schreib es auf. Den Namen und die Uhrzeit.“ {edna_zettel, nerven +1}
?> Er schreibt es auf die Rückseite einer Zigarettenschachtel: Edna May, 0.41 Uhr, südlich von Gießen. Er weiß nicht, wem er den Zettel geben soll. Also gibt er ihn dir.
? „Wir schießen auf Flugzeuge, Lohse. Nicht auf Namen.“ {nerven -1, schuld +1}
?> „Jawohl“, sagt er. Dann lacht er kurz. „Ich lese ab jetzt nicht mehr“, sagt er. „Ich war ohnehin nie ein großer Leser.“
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In der Nacht zum 31. März 1944 flogen 795 britische Bomber nach Nürnberg, bei Mond, in einer langen geraden Linie. 95 kamen nicht zurück. Es war die verlustreichste Nacht der britischen Bomberflotte. In Nürnberg selbst fielen wenige Bomben, weil Wind und Wolken die Verbände zerstreuten.
> Schräg eingebaute Kanonen gab es wirklich, und die Besatzungen der Bomber ahnten lange nicht, was sie traf. Auch die Namen am Rumpf gab es. „Edna May“, Lohse und Bartsch sind erfunden. Von den rund 125.000 Männern der britischen Bomberflotte fielen im ganzen Krieg mehr als 55.000.
` },
{ id: 'mob', ort: 'Kleinenholte, Westfalen', zeit: '1944-08..1944-10', bei: 'rv berlin me wild', gew: 3, held: 'alle', t: `
{wenn held != hannes}-> alt
# Der Apfelbaum
@ zug | landser l weit | du r nah luftwaffe schirm
> Spätsommer 1944, eine Dienstreise nach Westfalen. Der Zug hält auf freier Strecke, denn die nächste Brücke liegt seit heute Mittag im Kanal. Der Schaffner sagt, das könne bis morgen dauern. Also gehst du zu Fuß weiter, eine Stunde über Feldwege.
> An jedem Dorfplatz hängt ein Kasten mit derselben Zeitung. Darin steht seit Mai, was man von abgesprungenen Fliegern zu halten hat und dass die Polizei nicht dazu da ist, sie vor dem Volk zu schützen. Wer das liest, weiß Bescheid. Es steht nirgends, dass man jemanden totschlagen soll. Es steht nur da, dass nichts passieren wird.
@ dorf | fallschirm 58 50 s100 | huels44 l geht weit | du r nah luftwaffe schirm
> Hinter den Häusern von Kleinenholte hängt etwas Weißes über den Obstbäumen. Du hältst es für Wäsche. Dann laufen Leute an dir vorbei, und eine Frau hat einen Spaten in der Hand, mit dem sie eben noch Kartoffeln ausgemacht hat.
?? Es sind hundert Schritte über die Wiese. Zum Bahnhof geht es geradeaus. Was tust du?
? Du gehst ihnen nach. -> hin
? Du gehst weiter zum Bahnhof. {mob @Kleinenholte, schuld +2} -> weg
:hin
! mob44
:lebt
{dann folge apfel46 1946-04..1947-10, folge apfel47 1947-02..1949}
{dann beutefallschirm @Kleinenholte, gerettet +1, akte +1, ruf_grund +1}
@ dorf abend | lkw 66 70 s110 | haberk44 l +zeitung | leo44 40 weit sitzt muede | du r nah luftwaffe schirm
haberk44: Das ist heute der Dritte aus derselben Maschine. Die ersten zwei waren schon tot, drüben in Ahlenkamp.
held: Abgestürzt?
haberk44: So steht es bei mir.
> Leo versteht „tot“, das heißt überall so ähnlich. Er fragt nach zwei Namen, nach Miller und nach Kowalski. Der Feldwebel holt zwei Blechmarken aus der Brusttasche, liest sie und nickt zweimal.
{wenn hier.mob_schlimm}> Er blutet aus dem Haar, und ein Arm hängt anders als der andere. Auf der ganzen Fahrt hält er ihn fest, als gehörte er jemandem, dem er ihn wiederbringen muss.
{wenn !hier.mob_schlimm}> Er hat ein paar Schrammen und nur einen Schuh. Die ganze Fahrt über schaut er auf den Fuß ohne Schuh.
> Am Fliegerhorst muss er unterschreiben, dass er einen Gürtel, ein Messer und sieben Zigaretten abgegeben hat. Morgen kommt er nach Oberursel, dort werden alle verhört, und danach in ein Lager. Er gibt dir die Hand, und weil ihm nichts einfällt, sagt er „Moin“. Das hat seine Großmutter auch am Abend gesagt.
@ dorf abend | huels44 l weit | du r nah luftwaffe schirm
> Zurück zum Zug führt nur der Weg durch dasselbe Dorf. Der Schirm hängt noch im Apfelbaum. Man kann daraus drei Kleider nähen, und keiner hat ihn angerührt. Du holst ihn herunter.
{wenn hier.mob_huels}huels44: Grete hätte sich daraus eine Bluse gemacht. Nehmen Sie ihn mit. Ich will ihn nicht im Dorf haben.
{wenn !hier.mob_huels}> Frau Hülsmann steht am Zaun und sieht dir zu. Sie macht in der ganzen Zeit nur einmal den Mund auf, und dann sagt sie doch nichts.
{wenn hier.mob_gemeldet}> Nach neun Tagen liegt Bökamps Meldung bei deinem Vorgesetzten: „Angehöriger der Luftwaffe schützt Terrorflieger“. Er liest sie dir vor, dann fragt er, ob du an dem Tag überhaupt in Westfalen warst. „Der Zug stand“, sagst du. „Eben“, sagt er und legt das Blatt in eine Schublade, die er abschließt. Du weißt nicht, ob er sie für dich abschließt oder für später.
{wenn hier.mob_gemeldet}{dann akte +1}
{wenn hier.mob_notiz}> Im Zug nimmst du den Zettel aus dem Soldbuch. „Bökamp, Friedrich, Ortsgruppenleiter, Kleinenholte.“ Es gibt im ganzen Reich keine Stelle, bei der man so einen Zettel abgeben kann. Du steckst ihn wieder ein.
{wenn hier.mob_viele}> Vor dem Einschlafen zählst du die, die umgekehrt sind. Keiner von ihnen war danach ein anderer Mensch, sie sind nur nach Hause gegangen. Mehr war nicht nötig.
-> druck
:tot
{dann folge apfel46 1946-04..1947-10, folge apfel47 1947-02..1949}
{dann mob_tot @Kleinenholte, schuld +1, nerven +2}
@ dorf | leo44 40 86 liegt schlaf | ott44 l geht weit | du r kniet luftwaffe schirm
> Du kniest neben ihm, und auf einmal haben alle etwas vor. Der Briefträger hat Post auszutragen. Bauer Rump muss melken. In einer Minute ist die Straße leer, und nur die Schule hat noch ein Gesicht am Fenster.
-> wagen
:nieder
{dann folge apfel46 1946-04..1947-10, folge apfel47 1947-02..1949}
{dann mob_nieder @Kleinenholte, nerven +2}
@ dorf | tewes44 l nah kniet | du r sitzt barhaupt luftwaffe verband
> Als du wieder klar siehst, sitzt du an einer Hauswand, und der Alte von der Landwacht hält dir ein Taschentuch an die Stirn. Seine Flinte lehnt neben dir, geladen und unbenutzt.
held: Wo ist er?
tewes44: Bleiben Sie sitzen. Da müssen Sie jetzt nicht mehr hin.
> Du gehst hin.
-> wagen
:wagen
@ dorf abend | lkw 66 70 s110 | haberk44 l +zeitung | du r nah barhaupt luftwaffe muede
> Nach einer Viertelstunde kommt ein Wagen vom Fliegerhorst. Der Feldwebel steigt aus, sieht unter die Plane, die jemand über ihn gelegt hat, und dann sieht er dich an. Er hat einen Vordruck dabei und einen Bleistift.
haberk44: Das ist heute der Dritte aus derselben Maschine. Abgestürzt?
?? Auf dem Vordruck stehen drei Möglichkeiten: abgestürzt, auf der Flucht erschossen, im Lazarett verstorben. Was sagst du ihm?
? „Erschlagen. Von zwanzig Leuten, um halb fünf, und ich war dabei.“ {mob_bericht, akte +1}
?> Er sieht auf den Vordruck, dann die Straße hinunter, dann wieder auf den Vordruck. „Dafür habe ich kein Kästchen“, sagt er. Er schreibt es mit Bleistift an den Rand, so klein, dass man es für einen Fleck halten kann.
? „Ja. Abgestürzt.“ {mob_luege, luegen +1}
?> „Die fallen dieses Jahr alle so schlecht“, sagt er und macht sein Kreuz in das erste Kästchen. Er wartet noch einen Augenblick, ob du etwas dazu sagst. Dann schraubt er den Bleistift zu.
> In der Brusttasche von Leos Jacke steckt eine Karte für den Notfall, mit dem Namen seiner Mutter und einer Straße in Quincy, Illinois. Du liest sie so oft, dass du sie nicht mehr abschreiben musst.
-> druck
:weg
{dann folge apfel46 1946-04..1947-10}
@ dorf | fallschirm 24 40 s60 | du r nah luftwaffe schirm
> Du gehst geradeaus. Hinter dir ruft jemand etwas auf Englisch, drei, vier Mal dasselbe Wort. Es ist „Please“, das hast du in der Schule gelernt. Dann hört es auf.
> Nach zweihundert Schritten drehst du dich doch um. Der Schirm hängt noch im Baum. Er hängt nicht mehr daran.
@ zug abend | landser l schlaf | du r nah luftwaffe schirm muede
> Am Abend im Zug erzählt einer, in Ahlenkamp hätten sie heute auch zwei erwischt. Er sagt „erwischt“ wie bei einem Kinderspiel. Alle im Abteil sehen aus dem Fenster, und es ist draußen schon dunkel.
-> druck
:alt
@ dorf | fallschirm 58 50 s90 | bauer l zorn hebt | bauer 30 zorn | ami 60 weit angst hebt barhaupt | du r
> Ein amerikanischer Flieger hängt mit dem Schirm in einem Apfelbaum. Darunter stehen zwanzig Leute mit Schaufeln. Der Mann von der Partei hat gesagt, die Polizei werde nicht kommen. Sie sollen mit ihm machen, was sie wollen.
?? Er sieht dich an, weil du keine Schaufel hast. Was tust du?
? Dazwischentreten. {beutefallschirm @Deutschland, gerettet +1, akte +1, ruf_grund +1}
?> „Kriegsgefangener“, sagst du, so dienstlich du kannst. Es ist nur ein Wort. Erst lassen zwei die Schaufel sinken, dann alle. Den Schirm lässt er dir da.
? Weitergehen. {mob @Deutschland, schuld +2}
?> Nach fünfzig Schritten drehst du dich doch um. Er hängt nicht mehr im Baum.
-> ende
:druck
= druck
# Was davon stimmt
> Von 1943 bis 1945 wurden in Deutschland abgesprungene Flieger der Alliierten erschlagen und erschossen, von Zivilisten, Parteileuten, Polizisten und Soldaten. Rund 225 Fälle sind einzeln nachgewiesen. Wie viele es waren, weiß niemand genau: Die Schätzungen reichen von 350 bis über tausend Tote, eine neuere Arbeit rechnet mit mindestens dreitausend Übergriffen.
> Himmler wies die Polizei im August 1943 an, sich nicht einzumischen. Goebbels schrieb Ende Mai 1944 in der Zeitung, deutsche Polizei und Soldaten seien nicht dafür da, Flieger vor der Volkswut zu schützen, und Bormann unterrichtete die Partei. Einen Befehl zum Töten brauchte es nicht.
> In Rüsselsheim gingen am 26. August 1944 acht gefangene Amerikaner mit zwei Bewachern durch die Stadt. Leute mit Steinen, Hämmern und Schaufeln fielen über sie her, sechs starben. Die Bewacher griffen nicht ein. Zwei Männer überlebten, weil Fliegeralarm kam.
> Quincy in Illinois wurde zu einem guten Teil von Einwanderern aus Westfalen gebaut. Kleinenholte, Ahlenkamp, alle Leute darin, Leo Hegemann und Hannes’ Weg durch das Dorf sind erfunden.
` },
{ id: 'invasion', art: 'fest', zeit: '1944-06-06', bei: 'norm', t: `
@ flugplatz | landser l +brief | hinrichs44 mr | du r leder haube
> Zwei Tage vor der Landung hat man die Gruppen aus Lille ins Hinterland verlegt, wegen der Bomben. Die Werkstätten sind noch auf der Straße. Am Morgen des sechsten Juni ist der Kommodore mit seinem Rottenflieger den Strand hinuntergeflogen, zu zweit, weil sonst niemand da war. Mittags kommt ein Kradmelder und sagt, sie seien zurück. Er erzählt es wie einen Witz, und keiner lacht.
> Jetzt ist es vier. Es sind wieder zwei Maschinen klar. Die eine ist deine. Vor der anderen steht Hinrichs, einundzwanzig, und hat die Karte falsch herum.
hinrichs44: Herr Hauptmann, der Wart sagt, wir finden den Strand ganz leicht. Wir sollen einfach dorthin fliegen, wo keiner mehr ist, der uns hilft.
! zwei44
:not
:bruch
@ dorf | du mr leder barhaupt verband | bauer l
{dann verwundet +1, normandie @Normandie}
> Ein Straßengraben bei Évreux. Die Bauern kommen aus dem Haus, sehen das Kreuz auf der Fläche und gehen wieder hinein. Nach einer Weile bringt ein Kind Wasser. Es stellt den Becher zehn Schritte vor dir ab.
-> abend
:gefangen
@ strand | schiff 30 44 s50 | schiff 62 42 s34 | me109 78 78 s110 steht kaputt n-6 | tommy l helm froh reicht | du mr hebt leder barhaupt
{dann gefangen = 1, normandie @Normandie, nerven +1}
> Du rutschst auf dem Bauch durch den nassen Sand, zwischen lauter fremde Stiefel. Ein Kanadier gibt dir Schokolade und nimmt dir die Uhr ab. Dann stellt er sie auf englische Zeit um und zeigt sie dir. Es sieht aus, als wollte er helfen.
> Um dich herum laden sie aus, und keiner sieht her. Bis zum Abend steigen hundertfünfzigtausend Mann aus dem Wasser. Du sitzt auf einer Kiste mit der Aufschrift „Pfirsiche“ und siehst zu, wie der Krieg zu Ende geht.
-> nachwort
:heim
@ flugplatz abend | mechw44 l | du r leder haube muede
{dann normandie @Normandie, nerven +1}
{wenn hier.nor_strand}{dann orden +1, nerven +1}
{wenn hier.nor_strand}> Der Wart zählt die Löcher und hört bei vierzig auf. Eins davon geht durch deine Kartentasche. Du hast anderthalb Minuten gebraucht. An der Schreibmaschine will einer wissen, was du getroffen hast. Sand, sagst du. Er schreibt: „Mit guter Wirkung.“
{wenn hier.nor_gezaehlt}{dann wissen +2}
{wenn hier.nor_gezaehlt}> Hinrichs hat auf sein Hosenbein geschrieben. Achthundert, dann ist der Bleistift gebrochen. Der Stab glaubt es nicht. Hinrichs zieht die Hose aus und schickt sie mit dem Kradmelder hin.
{wenn hier.nor_zaehlt & !hier.nor_gezaehlt}{dann wissen +1}
{wenn hier.nor_hinrichs}{dann folge hinrichs47 1947-08..1950}
{wenn hier.nor_hinrichs}> Hinrichs ist drüben geblieben. Du hast gesehen, wie er im flachen Wasser stand und die Hände hob. Auf seinem Bett liegt eine Karte vom Ärmelkanal. Richtig herum.
:abend
@ messe nacht | mechw44 l | du mr leder barhaupt
> Am Abend sitzt ihr vor dem Radio. Der Bericht sagt, der Feind sei an einigen Stellen gelandet, die Gegenmaßnahmen seien im Gange.
mechw44: Mein Junge ist achtzehn, der liegt da irgendwo in einem Bunker. Sie haben es doch gesehen. Kommt der da raus?
?? Er fragt es leise, damit es die anderen nicht hören. Was sagst du?
? „Wenn er schlau ist, hebt er die Hände.“ {ruf_partei -1, ruf_truppe +1, akte +1}
?> Er sieht sich um, dann nickt er. „Schlau ist er nicht“, sagt er. „Aber faul.“ Es ist das erste Mal an diesem Tag, dass jemand lacht.
? „Bunker halten viel aus.“ {luegen +1, nerven +1}
?> „Ja“, sagt er. „Die Bunker.“ Er schraubt das Radio auf, obwohl es geht, und setzt es wieder zusammen.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 6. Juni 1944 setzten die Alliierten rund 156.000 Mann in der Normandie an Land, mit fast 7.000 Schiffen und Booten und über 11.000 Flugzeugen. Zwei deutsche Jäger flogen am Vormittag den Strand hinunter: Josef Priller und sein Rottenflieger Heinz Wodarczyk. Es waren nicht die einzigen deutschen Flugzeuge an diesem Tag, wie man später in einem Film sehen konnte, aber es waren wenige. Zwischen den Abschnitten „Sword“ und „Juno“ klaffte am Nachmittag wirklich eine Lücke von mehreren Kilometern.
> Hinrichs, seine Hose und Hannes' Flug sind erfunden.
` },
{ id: 'praefektur', ort: 'Paris', art: 'fest', zeit: '1944-08-24', bei: 'aeu', t: `
@ land | faure44 l | cub 66 62 s130 boden steht | du r
> Longjumeau, fünfzehn Kilometer vor Paris. Seit fünf Tagen schießt in der Stadt die Polizei auf die Deutschen, mit Pistolen und mit einem Lastwagen voller Champagnerflaschen, in denen Benzin ist. Sie halten die Präfektur gegenüber von Notre-Dame. Heute früh hat ihr Telefon noch funktioniert. Sie haben gesagt, dass ihnen die Munition ausgeht.
> General Leclercs Panzer sind in den Vororten steckengeblieben, weil an jeder Ecke jemand mit Blumen steht. Bis zum Abend schaffen sie es, oder sie schaffen es nicht. Zwei Artilleriebeobachter sind mit einer Piper hineingeflogen und haben einen Zettel abgeworfen.
faure44: Ich brauche jemanden, der langsam fliegen kann und keine Angst vor Dächern hat. Man hat mir gesagt, da gebe es einen. Der spreche Französisch wie ein preußischer Steuerbeamter.
> Faure hat denselben Satz noch einmal abgetippt. „Le général Leclerc vous fait dire: Tenez bon, nous arrivons.“ General Leclerc lässt euch sagen: Haltet durch, wir kommen. Dazu gibt er dir einen zweiten Beutel, mit Morphium.
! tenez44
:not
:gefangen
:bruch
@ strasse | frau ml froh | poilu l lacht +gewehr | du r verband leder
{dann verwundet +1, praefektur @Paris}
> Eine Barrikade aus Pflastersteinen, einer Badewanne und einem halben Omnibus. Sie wollen dich küssen. Dann hören sie dich reden und wollen dich erschießen. Faure schreit eine Weile, danach küssen sie dich doch. Bis zum Abend seid ihr wieder in Longjumeau, auf einem Milchkarren. Faure sagt, so schnell sei er noch nie aus Paris hinausgekommen.
-> nacht
:heim
@ land abend | faure44 l froh | du r leder haube
{dann praefektur @Paris, ruf_truppe +1}
{wenn hier.ten_hof}{dann gerettet +1}
{wenn hier.ten_dach}> Der Zettel ist auf ein Dach gefallen. Eine halbe Stunde später weiß es trotzdem jeder in der Straße. Ein Dachdecker hat ihn sich angesteckt wie einen Orden.
{wenn hier.ten_hof}> Der Zettel ist in den Hof gefallen, vor die Füße eines Mannes, der ihn dreimal vorgelesen hat. Beim dritten Mal haben sie das „wir“ mitgeschrien.
{wenn hier.ten_ampullen}{dann gerettet +1, folge ampulle46 1946-02..1949}
{wenn hier.ten_scherben}{dann schuld +1, folge ampulle46 1946-02..1949}
{wenn hier.ten_heim}{dann schuld +1}
{wenn hier.ten_heim}> Der zweite Beutel liegt noch auf dem Sitz. Faure nimmt ihn, wiegt ihn in der Hand und steckt ihn ein. „Vielleicht fährt nachher einer“, sagt er.
:nacht
@ strasse nacht | poilu l lacht | menge 60 66 s60 | du r
> Um halb zehn stehen drei Panzer vor dem Rathaus, geführt von einem Hauptmann aus Leclercs Division. Dann läuten sie. Zuerst eine Glocke, dann die nächste, dann Notre-Dame. Vier Jahre lang durften sie nicht. Man hört es bis hinaus zu eurer Wiese.
faure44: Hören Sie das? … Kommen Sie morgen mit hinein? Ich warne Sie. Wenn Sie den Mund aufmachen, sind Sie wieder ein Boche.
?? Es ist die erste Hauptstadt, die sie von deinen Leuten befreien. Kommst du mit?
? Ja, und den Mund halten. {nerven -1}
?> Du gehst den ganzen Tag durch die Stadt und sagst kein Wort. Eine alte Frau gibt dir eine Pflaume. Du nickst. Sie sieht dich an und sagt auf Deutsch, mit einem Akzent aus Wien: „Es schmeckt trotzdem.“
? Ja, und reden. {ruf_grund +1, nerven +1}
?> Beim dritten „Pardon“ wird es still um dich. Ein Junge spuckt dir auf den Schuh. Der Polizist, der dich mitnimmt, hat einen Zettel an der Mütze stecken, und du kannst ihn auswendig.
? Nein. Du bleibst bei der Maschine. {nerven +1}
?> Du sitzt auf dem Rad und hörst den Glocken zu, bis sie aufhören. Faure bringt dir am Morgen eine Zeitung mit. Die Druckerschwärze ist noch nass, und auf der ersten Seite steht nur ein Wort.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am Nachmittag des 24. August 1944 flogen Hauptmann Jean Callet und Leutnant Étienne Mantoux mit einer Piper von Longjumeau über Paris und warfen über der Polizeipräfektur einen Beutel ab. Der Wortlaut des Zettels ist überliefert. Am Abend erreichte Hauptmann Raymond Dronne mit drei Panzern und einigen Halbkettenfahrzeugen das Rathaus. In vielen davon saßen Spanier, die schon in Madrid gegen Franco gekämpft hatten. Mantoux fiel acht Tage vor Kriegsende in Bayern.
> Ein zweiter Flug an diesem Tag, Faure und das Morphium sind erfunden.
` },
{ id: 'seinestrasse', ort: 'Zwischen Brionne und Rouen', art: 'fest', zeit: '1944-08-25', bei: 'norm', t: `
# Jagdbomber
@ dorf rauch | landser 24 weit geht muede | landser 32 weit geht verband | pferd 66 84 s90 | grischa44 ml nah | du r nah luftwaffe muede
> Es gibt keine Staffel mehr. Es gibt vier Maschinen in Beauvais und eine Straße voller Leute, die nach Osten wollen. Was hinter euch liegt, heißt seit einer Woche nur noch „der Kessel“. Wer herausgekommen ist, redet nicht darüber. Er riecht danach.
> Du führst einen Lastwagen. Darin sitzen vierzehn Mechaniker auf einem Flugmotor, den ihr aus einem Wrack gezogen habt. Der Befehl kommt vom Geschwader und hat drei Unterschriften: Rückführung unbedingt.
@ dorf | grischa44 l nah ohr | puetz44 40 weit +eimer | du r nah luftwaffe
> Auf dem linken Kotflügel sitzt Grischa. Er war Lehrer in Poltawa und ist seit drei Jahren gefangen. Im ersten Winter sind in seinem Lager neun von zehn gestorben. Danach hat man ihn gefragt, ob er Reifen wechseln will.
> Er hört einen Motor, ehe ihn ein anderer hört. Darum darf er vorn sitzen. Runterfallen darf er auch.
grischa44: Herr Hauptmann. Von oben: Was sieht man zuerst?
> Das kannst du ihm sagen. Du bist oft genug oben gewesen. Zuerst den Staub. Dann, was sich bewegt. Und zuletzt erst, was es ist.
{dann seinestrasse @Normandie}
! jabo44
:faehre
@ hafen nacht | boot 60 80 s130 | landser 22 weit sitzt | arzt44c 36 weit +lampe | du r nah luftwaffe muede
{wenn jabo_wahr}{dann gerettet +2, nerven -1}
{wenn jabo_wahr}> Drüben steht ein Arzt mit einer Lampe und zählt die Tragen. Dann geht er um den Wagen herum und leuchtet auf das Dach. „Das ist seit Falaise der erste, bei dem es stimmt“, sagt er.
{wenn jabo_leben}> Zwei kommen noch in der Nacht auf den Tisch. Einer von den acht hat die ganze Fahrt über deinen Ärmel festgehalten. Den Knopf hat er jetzt noch.
{wenn jabo_wahr & !jabo_leben}> Nicht alle acht muss man noch hineintragen. Der Arzt sagt, das liege nicht an der Fahrt. Er sagt es ein wenig zu schnell.
{wenn jabo_schlange}{dann schuld +2, nerven +1}
{wenn jabo_schlange}> Als ihr endlich an der Reihe seid, liegen die Türen noch neben der Rampe. Auf dreien hat jemand die Decke hochgezogen. Pütz sieht nicht hin. Er sieht so nicht hin, dass man genau weiß, wo sie liegen.
{wenn jabo_motor}> Am nächsten Tag ladet ihr den Motor in Beauvais ab. Der Werkmeister hebt die Plane, liest das Schild und sagt, von denen habe er drei. Was ihm fehle, sei Benzin. Der Motor bleibt auf dem Hof liegen, bis die Engländer kommen.
-> ulmen
:zufuss
@ wald nacht | landser 24 weit geht | landser 34 weit hebt | grischa44 ml geht | du r nah luftwaffe muede geht
{dann nerven +2}
> Ihr geht durch den Wald hinunter, an Wagen vorbei, die Stoßstange an Stoßstange stehen und in denen keiner mehr sitzt. In einem spielt noch ein Radio. Pütz trägt den Farbeimer. Keiner fragt ihn, warum.
> Über die Fähre kommen nur Räder und Tragen. Ihr bindet Scheunentore an leere Benzinfässer und stoßt euch ab. Neben euch schwimmen Pferde. Am anderen Ufer zählst du, und diesmal zählst du laut.
{wenn jabo_alle}> Vierzehn. Du zählst noch einmal, weil es nicht sein kann.
{wenn jabo_wenige}> Es dauert nicht lange.
-> ulmen
:gefangen
@ lazarett | landser 26 weit liegt verband | kanada44 l nah reicht | du r verband liegt
{dann gefangen = 1, verwundet +1, nerven +1}
> Die Kanadier finden dich am nächsten Vormittag. Einer schneidet dir die Jacke auf, sieht sich an, was darunter ist, und pfeift durch die Zähne. Dann malt er dir mit einem Kopierstift ein M auf die Stirn, für Morphium.
> Der Sanka, in den sie dich schieben, hat ein Kreuz auf dem Dach. Du fragst, ob es echt ist. Er versteht dich nicht. Er sagt: „Sure, sure.“
-> namen
:ulmen
@ wald nacht | grischa44 l nah ernst | du r nah luftwaffe muede
> Am Ufer kommt Grischa zu dir. Er hat seine Decke schon gerollt.
grischa44: Die Engländer sind morgen hier. Wenn sie mich in dieser Jacke finden, geben sie mich zurück. Zu Hause bin ich dann einer, der den Deutschen Reifen gewechselt hat.
{wenn jabo_wahr}grischa44: Heute hat das Kreuz gestimmt. An so einem Tag kann man vielleicht fragen.
?? Er sieht nicht zur Straße, er sieht in den Wald. Wer einen Gefangenen laufen lässt, wird erschossen, und er fragt dich trotzdem. Was sagst du?
? „Zieh die Jacke aus und geh.“ {grischa_weg, ruf_grund +1, akte +1}
?> Du gibst ihm dein Hemd, dein Brot und die Karte von der Straße, auf der ihr heute gewesen seid. Er faltet sie so, dass man Rouen nicht mehr sieht. In die Meldung schreibst du: Bei Luftangriff verschollen. Pütz unterschreibt als Zeuge, ohne zu lesen.
? „Bleib bei uns. Allein schießt dich jeder ab, der dich sieht.“ {grischa_mit, nerven +1}
?> Er nickt, als hätte er es gewusst. Im Mai 1945 steht er in einer Reihe auf einem Bahnhof in Thüringen, vor einem Zug mit grünen Zweigen und einem Bild von Stalin an der Lokomotive. Er dreht sich noch einmal um. Er hört etwas, ehe es ein anderer hört.
:namen
{wenn jabo_geblieben}{dann schuld +2}
{wenn jabo_geblieben}> Von der Familie unter den Ulmen weißt du nichts. Du hast drei Namen gehört, Jeanne, Paul und Simone. Antworten hast du zwei gehört.
{wenn jabo_hinaus}{dann ruf_grund +1}
{wenn jabo_hinaus}> Pütz hat nach hinten gesehen, als ihr unter den Ulmen hinausgefahren seid. Er sagt, das kleinste Kind habe noch gewinkt, als der Erste schon im Sturz war.
{wenn jabo_vorbei}{dann schuld +1}
{wenn jabo_kreuz & !jabo_wahr}{dann schuld +2}
{wenn jabo_kreuz & !jabo_wahr}> Auf der Waldstraße stand ein ausgebrannter Sanka mit einem richtigen Kreuz. Du weißt nicht, ob er vor euch dort stand oder euretwegen. Man könnte es ausrechnen. Du rechnest es nicht aus.
{wenn jabo_geglaubt | jabo_gelesen}{dann folge kreuz48 1948-08..1949-04}
= druck
# Was davon stimmt
> Nach dem Kessel von Falaise ging der Rest der deutschen Truppen in Nordfrankreich über die Seine zurück, unterhalb von Rouen auf Fähren, Kähnen und Flößen. Viele schwammen. Am Kai von Rouen standen danach Hunderte ausgebrannter Wagen. Die Landstraßen nannte man „Jabo-Rennstrecken“, nach den Jagdbombern.
> Britische Flieger meldeten im August 1944, die Deutschen hätten auf fast jede Art von Fahrzeug rote Kreuze gemalt, und man wisse nicht mehr, worauf man schießen dürfe. Unter diesem Zeichen dürfen nach dem Genfer Abkommen nur Verwundete, Kranke und ihre Pfleger fahren. Wer es missbraucht, nimmt es denen weg, die es brauchen.
> Eine Typhoon trug vier Kanonen und acht Raketen. Von den Raketen traf nur etwa jede fünfundzwanzigste einen Panzer. Die Fahrer liefen trotzdem weg.
> Mehr als drei Millionen sowjetische Kriegsgefangene ließ die Wehrmacht verhungern, erfrieren oder erschießen, die meisten im ersten Winter. Hunderttausende andere arbeiteten für sie als „Hilfswillige“, viele, weil sie sonst gestorben wären. Nach dem Krieg schickten die Westmächte sie zurück, auch gegen ihren Willen. In der Heimat galten sie als Verräter.
> Grischa, Pütz, der Stabsarzt, die Familie und Hannes am Steuer sind erfunden.
` },
{ id: 'weisses_band', ort: 'Oosterbeek', art: 'fest', zeit: '1944-09-25', bei: 'aeu', t: `
# Weißes Band
@ dorf regen rauch | hobbs44 l nah muede +brief | kurt44 40 weit sitzt | du r baske brite muede
> Vor acht Tagen hat sich der Dolmetscher einer britischen Division den Knöchel gebrochen, und du bist für ihn in einen Lastensegler gestiegen. Es sollte zwei Tage dauern. Dann sollten die Panzer da sein, und der Krieg wäre zu Weihnachten vorbei gewesen.
> Die Panzer stehen auf der anderen Seite des Rheins. Auf dieser Seite, um ein Hotel in Oosterbeek, liegen noch zweieinhalbtausend von zehntausend. In deinem Soldbuch steht, du heißt Henry Wayland und bist in Hull geboren. Wenn sie dich fangen und hören, wie du redest, bist du kein Gefangener.
hobbs44: Heute Nacht gehen wir über den Fluss. Ich habe weißes Band durch den Wald gelegt. Jeder hält den Vordermann am Kittel. Wir brauchen vorn einen, der Deutsch kann, falls uns einer anspricht.
@ dorf regen | kurt44 ml nah sitzt +schere | du r baske brite
> Neben dir schneidet ein Junge eine Hoteldecke in Streifen und wickelt sie sich um die Stiefel. In seinem Soldbuch steht Ken Long. Er flucht leise, und er flucht auf Berlinisch.
{wenn war.liverpool39}kurt44: Liverpool Street, Neununddreißig, die Turnhalle. Nummer hundertachtzehn. Sie haben mir zu dem Bauern mit den Kühen geschickt, Mister Hollis.
{wenn !war.liverpool39}kurt44: Kurt Lang. Wedding, Kösliner Straße. Mit fünfzehn rüber, Kühe gemolken, und denn hab ick jesagt, ick will zurück. Aber mit Fallschirm.
> Er ist jetzt zwanzig. Er wollte zweihundert Pfund verdienen, für die Bürgschaft, damit sein Vater nachkommen kann. Im März 1941 hatte er sie zusammen, sagt er. Da war seit anderthalb Jahren Krieg.
kurt44: Ick kann auch Deutsch, aber mir hört man den Wedding an und die Angst. Ihnen glauben die alles. Sie reden wie einer, der sich beschwert.
?? Hobbs wartet. Hinter ihm stehen sechs Mann im Regen und sehen dich an. Wo gehst du?
? Vorn. {weisses_band @Oosterbeek, nerven +1} -> vorn
? In der Mitte, und Kurt geht vorn. {weisses_band @Oosterbeek, band_mitte, schuld +1} -> mitte
:vorn
! band44
:heim
@ strand regen abend | paras44 24 weit +kanne | paras44 34 weit | kanada44 ml nah | du r nah muede baske brite
{wenn band_aussen}> Auf der anderen Seite kannst du die Finger nicht mehr aufmachen. Kurt biegt sie einzeln vom Bootsrand, einen nach dem anderen, und zählt dabei bis zehn.
> Hinter dem Deich steht ein Lastwagen, und ein Koch gießt jedem Tee ein, in den er vorher etwas anderes gegossen hat. Ein Pionier hat eine Liste und einen Bleistift. Er fragt nicht, wer da ist. Er liest die Namen vor und wartet jedes Mal gleich lange.
{wenn band_alle & !band_kurt}> Bei deiner Reihe muss er kein einziges Mal länger warten.
{wenn band_alle & band_haus}> Bei Tansley sagst du: „Im Trockenen.“ Er schreibt es so hin.
{wenn band_kurtweg}> „Long, Kenneth“, liest er. Du sagst, er sei gleich hinter dir gewesen. Das stimmt sogar.
{wenn band_viele}> Bei deiner Reihe kommt zweimal keine Antwort. Er macht einen Strich, sehr dünn, als könne man ihn noch ausradieren.
{wenn band_wenige}> Bei deiner Reihe antworten fast nur der Regen und du.
{wenn band_kurt}kanada44: Long, Kenneth.
{wenn band_kurt}> Niemand sagt etwas. Über den Fluss hört man ein Maschinengewehr, das immer noch dieselbe Linie schießt.
{wenn band_wahr}> Am Morgen erzählt jemand, die Deutschen hätten bis zum Mittag nicht gemerkt, dass keiner mehr da ist. Du denkst an fünfzehn Mann auf einem Tennisplatz, die sich die Lunge aus dem Leib gehustet haben.
{wenn band_alle}{dann gerettet +3, nerven -1}
{wenn band_viele}{dann gerettet +2, nerven +1}
{wenn band_wenige}{dann gerettet +1, nerven +2}
{wenn band_kurt}{dann schuld +2}
{dann folge kurt46 1946-03..1948}
-> druck
:bleibt
@ strand regen abend | paras44 20 weit sitzt | paras44 30 weit sitzt | paras44 62 weit sitzt | du mr sitzt muede baske brite
{wenn band_platz}{dann ruf_grund +2, gerettet +3}
{wenn band_spaet}{dann nerven +2}
> Als es hell wird, sitzen an die dreihundert Mann am Ufer und sehen auf das Wasser. Einige ziehen die Stiefel aus und schwimmen. Die meisten sehen ihnen nach, und dann sehen sie nicht mehr hin.
> Du ziehst den Kittel aus, vergräbst Henry Wayland unter einer Weide und gehst den Deich entlang, wie ein Mann, der seine Kuh sucht.
@ kueche nacht +tisch | bakkerin44 ml reicht +kanne | bakker44 26 | du r sitzt pullover barhaupt
{dann vergeht 1944-10-23}
> Ein Bauer namens Bakker findet dich in seinem Heu und sagt drei Tage lang nichts. Dann bringt seine Frau Suppe. Unter dem Boden der Scheune liegen schon zwei Engländer. Du bist der Dritte und der Einzige, mit dem sie nicht reden wollen, weil du sprichst wie die, die ihren Sohn geholt haben.
> Am vierzehnten Tag stellt sie dir einen Stuhl hin. In der Nacht zum 23. Oktober geht ihr zum Fluss, hundertneununddreißig Mann in einer Reihe durch den Wald. Diesmal gehst du in der Mitte. Jemand hält dich am Kittel fest.
{dann nerven +1, folge kurt46 1946-03..1948}
-> druck
:wund
@ lazarett | arzt44b 26 weit +lampe | paras44 l weit liegt | du r verband liegt
{dann verwundet +1}
{wenn band_kurtweg}> Du siehst nicht, wer dich trägt. Du hörst dich auf Deutsch schreien, und jemand hält dir den Mund zu, bis die Tür vom Pfarrhaus aufgeht.
{wenn !band_kurtweg}> Der Mann, der dich trägt, ist Kurt. Er trägt dich bis zum Pfarrhaus und nicht weiter, weil du auf Deutsch schreist und er dir den Mund zuhalten muss und beides zusammen nicht geht.
> Ein englischer Arzt versteht sofort. Er wickelt dir einen Verband um den Kopf, vom Kinn bis über die Ohren, und schreibt auf den Zettel: Kiefer. Spricht nicht.
> So kommst du nach Apeldoorn, in eine Kaserne, in der gefangene Ärzte tausend und mehr Verwundete pflegen. Am Tag schweigst du, das ist leicht. In der Nacht binden sie dir den Verband fester, weil du im Schlaf redest.
@ lazarett nacht | arzt44b l nah +lampe | du r verband sitzt angst
> In der neunten Nacht steht ein deutscher Stabsarzt an deinem Bett. Er löst den Verband und sieht sich mit der Lampe den Kiefer an, dem nichts fehlt.
arzt44b: Sie haben vorhin nach einer Lene gerufen. Was ist Lene für ein Name, in Hull?
?? Er sagt es auf Deutsch und so leise, dass die anderen weiterschlafen. Was tust du?
? „Meine Schwester. Sie ist gehörlos.“ {band_arzt_wahr, nerven +1}
?> Er denkt nach, die Lampe in der Hand. „Dann hat es ja keinen Zweck, dass Sie so schreien“, sagt er. Er wickelt den Verband wieder herum, fester als vorher. Auf den Zettel schreibt er: Bruch bestätigt. Vier Wochen.
? Den Kopf schütteln und auf den Kiefer zeigen. {band_arzt_stumm, nerven +2}
?> Er sieht dich sehr lange an. „Schade“, sagt er. „Ich hätte gern mit jemandem geredet.“ Dann wickelt er den Verband wieder herum und schreibt auf den Zettel: Bruch bestätigt. Vier Wochen.
{dann vergeht 1944-10-23}
> Zwei Wochen später steigst du mit einem Schotten durch ein Waschküchenfenster. Ein Bäcker fährt euch unter den Broten nach Ede. In der Nacht zum 23. Oktober geht ihr zum Fluss, hundertneununddreißig Mann in einer Reihe. Als am anderen Ufer jemand fragt, wer da sei, musst du erst überlegen, in welcher Sprache.
{dann folge kurt46 1946-03..1948}
-> druck
:mitte
@ wald mondlos regen | kurt44 26 nah hinten | paras44 40 hinten | du r haelt baske brite angst
{dann nerven +2, folge kurt46 1946-03..1948}
> Du gehst in der Mitte und hältst einen Kittel fest. Nach vorn siehst du nichts, nach hinten auch nicht. Einmal ruft einer: „Halt! Wer da?“ Kurt antwortet zu schnell und zu hoch, und der andere fragt noch einmal.
> Ehe du etwas sagen kannst, lacht der Posten. „Wedding, wa?“, ruft er. „Ick bin aus der Ackerstraße. Haut bloß ab hier, die Tommys schießen auf alles.“ Kurt geht weiter. Der Kittel in deiner Hand zittert bis zum Fluss.
> Im Boot sitzt ihr nebeneinander. Er sagt, vielleicht hätten sie zusammen Murmeln gespielt.
:druck
= druck
# Was davon stimmt
> In der Nacht zum 26. September 1944 zog sich der Rest der 1. britischen Luftlandedivision aus Oosterbeek über den Rhein zurück. Die Stiefel waren mit Stoff umwickelt, weißes Band markierte den Weg durch den Wald, es regnete in Strömen. Pioniere aus Kanada und England holten bis zum Morgen fast 2.400 Mann mit Sturmbooten herüber. 95 fielen in dieser Nacht, etwa 300 blieben am Ufer zurück. Von gut zehntausend, die bei Arnheim gelandet waren, kam weniger als ein Viertel heim.
> In britischen Einheiten dienten deutsche und österreichische Flüchtlinge, die meisten Juden. Sie bekamen englische Namen und erfundene Geburtsorte. In der Kompanie, zu der Kurt hier gehört, waren es bei Arnheim mindestens fünfundzwanzig.
> Im Pfarrhaus pflegte Kate ter Horst rund 250 Verwundete und las ihnen aus der Bibel vor. Es heißt, es sei der 91. Psalm gewesen. In Apeldoorn führten gefangene britische Ärzte unter deutscher Bewachung ein Lazarett, aus dem viele flohen.
> In der Nacht zum 23. Oktober brachten Niederländer 138 Versteckte über den Fluss. Wer Soldaten verbarg und gefasst wurde, den erschossen die Deutschen oft, die Soldaten kamen in Lager. Nach der Schlacht mussten die Bewohner ihre Dörfer verlassen. Im Winter hungerte der Westen des Landes, mindestens zwanzigtausend Menschen starben.
> Hannes, Kurt, Hobbs, Tansley, die Bakkers, der Stabsarzt und das Husten auf dem Tennisplatz sind erfunden.
` },
{ id: 'vier_bruecken', ort: 'Paris', art: 'fest', zeit: '1944-10..1944-12', bei: 'aeu', wenn: 'harlow_sohn.lebt', t: `
@ salon | harlow_sohn l muede | du r
> David Harlow hat drei Tage Urlaub und weiß nicht, was man damit macht. [harlow.kennt ? Du kennst seinen Vater seit einem Krieg, in dem man sich noch zugewinkt hat. | Sein Vater ist im letzten Krieg geflogen, auf der anderen Seite.] Er ist aus Italien gekommen, er fliegt eine viermotorige Liberator, und er bestellt Tee und trinkt ihn nicht.
harlow_sohn: Sie sind doch Deutscher. Ich darf niemandem davon erzählen, also erzähle ich es Ihnen. Sie glaubt ohnehin keiner.
> Er nimmt vier Zuckerstücke und legt sie nebeneinander auf den Tisch. Das sind die Brücken, sagt er. Dahinter lag Warschau.
! warschau44
:not
:gefangen
:bruch
@ salon | harlow_sohn l traurig | du r
{wenn harlow_sohn.lebt}harlow_sohn: Sie haben uns durch den Kanal gebracht, bis zu den Hüften im Dreck. Ein Mädchen ging voraus, zwölf vielleicht, mit einer Kerze. Sie hat die ganze Zeit gesungen, damit wir ihr nachgehen. Ich habe sie nie bei Licht gesehen.
{dann harlow_sohn.bez +2, warschau_kanal, warschau_david}
-> frage
:heim
@ salon | harlow_sohn l muede | du r
{dann harlow_sohn.bez +1, warschau_david}
{wenn hier.war_platz}harlow_sohn: Zwölf Behälter, und alle auf dem Platz. Wir waren so stolz. Drei Wochen später habe ich gehört, wie viel das ist. Es ist ungefähr ein Vormittag.
{wenn hier.war_stadt}harlow_sohn: Zwei Straßen daneben. Zwei Straßen! In London ist das um die Ecke. In dieser Stadt waren es zwei Länder.
{wenn hier.war_daneben | hier.war_ab}harlow_sohn: Wir haben sie den Falschen gegeben. Die haben uns noch am selben Abend mit unserer eigenen Leuchtmunition nachgeschossen. Ich habe die Farbe erkannt.
{wenn hier.war_vorbei}harlow_sohn: Ich habe zu lange gewartet. Ich wollte es ganz genau machen. Wir haben alles wieder mitgenommen, bis Italien. Zwieback, Verbandzeug und zweitausend Schuss. Zu Hause hat einer unterschrieben, dass es vollständig ist.
harlow_sohn: Zwanzig Kilometer dahinter standen die Russen und haben zugesehen. Wir durften bei denen nicht landen. … Von acht Besatzungen in unserem Zelt sind noch drei da.
:frage
> Er legt die Zuckerstücke zurück in die Dose, eins nach dem anderen. Beim vierten hält er inne. Am 2. Oktober haben die Warschauer aufgegeben. Jetzt sprengen die Deutschen dort Haus für Haus. Es steht in der Zeitung, unter dem Theaterprogramm.
harlow_sohn: Sagen Sie mir etwas. Ganz egal. War es das wert?
?? Er fragt es, als hättest du die Antwort in der Tasche. Was sagst du?
? „Ihr seid gekommen. Das haben sie gesehen.“ {harlow_sohn.bez +1, nerven -1, folge lampe46 1946-03..1950}
?> Er sieht dich lange an. „Wenn ich die Augen zumache, sehe ich Lampen“, sagt er dann. „Ganz kleine. Ich wüsste gern, wer sie gehalten hat.“ Er trinkt den kalten Tee in einem Zug.
? „Nein. Aber das wusste keiner von euch vorher.“ {harlow_sohn.bez +2, ruf_truppe +1, folge lampe46 1946-03..1950}
?> „Danke“, sagt er. „Mein Kommandeur hat gesagt, ja, und dabei auf die Uhr geschaut.“ Dann schläft er im Sessel ein, mitten im Café, und der Kellner stellt das Radio leiser.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 1. August 1944 erhob sich in Warschau die polnische Heimatarmee gegen die Deutschen. Vom 4. August an flogen britische, südafrikanische und polnische Besatzungen aus Süditalien Waffen und Medikamente in die brennende Stadt, elf Stunden hin und zurück, zuletzt in Dachhöhe die Weichsel entlang. Etwa jede sechste Maschine kam nicht wieder. Stalin verbot ihnen fast die ganze Zeit, hinter der sowjetischen Front zu landen.
> Ein Zeitzeuge, Zygmunt Zaremba, hat berichtet, dass sich Frauen auf dem Krasiński-Platz als Kreuz aufstellten und Lampen in den Händen hielten, damit die Flieger das Ziel fanden. Der Aufstand dauerte 63 Tage. Etwa 150.000 bis 200.000 Zivilisten kamen um, viele wurden von deutschen Einheiten ermordet. David Harlow und seine Besatzung sind erfunden.
` },
{ id: 'juli_flug', art: 'tag', zeit: '1944-07-20', bei: 'stab44', wahl: 'Den Kurierflug übernehmen. Egon hat darum gebeten, ohne Erklärung.', t: `
@ strasse | egon l reicht +umschlag | du r
> Egon steht um halb vier vor deinem Büro und sieht aus, als hätte er schon drei Tage hinter sich. Er gibt dir einen Umschlag mit rotem Siegel. Kein Name darauf, kein Absender. In Rangsdorf steht eine kleine Messerschmitt für dich. In Wien wartet ein Oberst.
{wenn egon.da}egon: Frag mich nichts. Wenn es gutgeht, erkläre ich es dir heute Abend. Wenn es nicht gutgeht, hast du nur einen Brief geflogen.
> Du ahnst, was darin steht. Seit Wochen reden sie bei Egon über das Wetter, auch wenn das Fenster offen ist.
! juli44
:not
:gefangen
:bruch
@ land abend | bauer l +kanne | me109 66 62 s100 boden steht | du r leder barhaupt
{dann verwundet +1, nerven +1}
> Ein Rübenfeld. Der Bauer gibt dir Wasser und sagt, im Radio sei etwas mit einer Bombe. Der Umschlag ist noch unter deiner Jacke. Er hat einen Knick quer durch das Siegel. Bis Wien nimmt dich ein Milchwagen mit.
-> oberst
:heim
@ flugplatz abend | swo44 l | du r leder haube
{wenn hier.jul_rot}> Du bist bei Rot gelandet. Zwei Posten haben dich mit dem Gewehr vom Rollfeld geholt. Der Platzmeister hat gesagt, das sei der Hauptmann mit der Wetterkarte, und sie haben es geglaubt, weil sie etwas glauben wollten.
{wenn hier.jul_gewartet}> Du hast gewartet, bis die Lampe grün wurde. Es hat eine Runde gedauert. In dieser Runde hat in Wien jemand telefoniert.
swo44: Um halb sieben war er tot. Um acht war er wieder lebendig. Bitte, Herr Hauptmann, ich lass die Fahne jetzt einfach auf halber Höhe. Da ist sie für beides richtig.
:oberst
@ buero abend +tisch | oberst44w l +lampe | du r leder
> Der Oberst sitzt in einem Zimmer voller Fernschreiben. Auf den oberen steht: Der Führer ist tot, das Heer übernimmt die Macht. Auf den unteren steht: Der Führer lebt. Im Hotel Imperial sind die Herren von der Partei und der SS eingesperrt worden, auf Befehl aus Berlin, mit Kognak und Zigarren. Jetzt weiß keiner, wie man sie wieder herauslässt.
{wenn hier.jul_zerrissen}> Du legst ihm den Umschlag hin. Er bricht das Siegel, das du mit Spucke zugeklebt hast. Er sieht hinein, dreht ihn um und schüttelt ihn. Es fällt nichts heraus. Er schaut auf, und zum ersten Mal an diesem Tag sieht dich jemand mit Hoffnung an.
{wenn hier.jul_gelesen & !hier.jul_zerrissen}> Der Umschlag liegt unter deiner Jacke. Du weißt, was darin steht: Befehle für einen Staatsstreich und vierzig Namen. Der siebzehnte ist deiner.
{wenn !hier.jul_gelesen}> Der Umschlag liegt noch unter deiner Jacke. Das Siegel ist nicht erbrochen. Du kannst dir denken, was darin steht: Befehle für einen Staatsstreich. Und Namen, denn für so etwas braucht man Namen.
{wenn hier.jul_zerrissen}oberst44w: Wo ist der Inhalt, Herr Hauptmann?
{wenn hier.jul_zerrissen}{dann juli20 ~egon, liste_verbrannt ~egon, gerettet +1, akte +1, folge fetzen47 1946-09..1949}
{wenn hier.jul_gelesen}{dann wissen +1}
?? Draußen fährt ein Wagen vor. Man hört Stiefel im Hof. Was tust du?
{wenn hier.jul_zerrissen}? „Über Böhmen. Ungefähr vierzig Quadratkilometer.“ {ruf_grund +2, egon.bez +1}
?> Er setzt sich. Dann lacht er, ohne einen Ton, und wischt sich die Augen. „Da können sie lange suchen“, sagt er. Bevor sie ihn abholen, hat er noch Zeit, seine Frau anzurufen. Er sagt ihr, wo der Schlüssel liegt.
{wenn hier.jul_zerrissen}? „Welcher Inhalt?“ {luegen +1, nerven +1}
?> „Richtig“, sagt er. „Welcher Inhalt.“ Er schreibt auf den leeren Umschlag „Wetterkarte“ und gibt dir eine Quittung dafür, mit Stempel. Sie ist das Einzige, was von diesem Tag in deinen Papieren steht.
{wenn !hier.jul_zerrissen}? Ihn abgeben, wie Egon es wollte. {juli20 ~egon, akte +3, ruf_grund +3, egon.bez +2}
?> Der Oberst liest, wird grau und hält das Papier über eine Kerze. Bei der dritten Seite geht die Tür auf. Vierzig Namen sind es gewesen. Siebenundzwanzig hat er geschafft. Dich habe er nie gesehen, sagt er zu den Herren.
{wenn !hier.jul_zerrissen}? Ihn auf dem Klo verbrennen. {juli20 ~egon, liste_verbrannt ~egon, ruf_grund +1, gerettet +1, akte +1}
?> Es brennt schlecht, weil Siegellack daran ist, und du ziehst dreimal. Draußen fragt einer, ob dir schlecht ist. „Ja“, sagst du.
{wenn !hier.jul_zerrissen}? Nichts. Du steigst wieder ein und bringst ihn zurück. {juli20_zuschauer, akte +1}
?> In Berlin nimmt ihn dir niemand mehr ab. Egons Büro ist leer, und alle Schubladen stehen offen.
{wenn hier.jul_stern}@ stube nacht | du ml sitzt
{wenn hier.jul_stern}> In der Nacht spricht Hitler im Radio. Du liegst wach und denkst nicht an ihn. Du denkst an die Stadt, die wie ein Stern aussah. Frisch gestrichen, und alle Leute standen still und sahen herauf.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 20. Juli 1944 um 12.42 Uhr explodierte in Hitlers Hauptquartier in Ostpreußen die Bombe des Obersten Claus von Stauffenberg. Er flog nach Berlin zurück, landete in Rangsdorf und glaubte, Hitler sei tot. Erst ab dem späten Nachmittag gingen aus der Bendlerstraße die Befehle für den Umsturz hinaus. Da hatte Hitler schon Mussolini zum Tee empfangen. Nur in Paris und in Wien führte man sie ernsthaft aus. In Wien ließ Oberst Heinrich Kodré die Spitzen von Partei und SS festsetzen. Er kam ins Konzentrationslager Mauthausen und überlebte.
> Theresienstadt war ein Ghetto. Für einen Besuch des Roten Kreuzes am 23. Juni 1944 hatte die SS es streichen und bepflanzen lassen und einen Musikpavillon aufgestellt. Damit es nicht so voll aussah, schickte sie vorher 7.500 Menschen nach Auschwitz. Im Herbst folgten 18.400 weitere, auch fast alle, die für den Besuch gespielt und gesungen hatten. Der Kurierflug, der Umschlag, der Oberst und Egon sind erfunden.
` },
{ id: 'juli_haus', art: 'tag', zeit: '1944-07-20', bei: 'berlin', wenn: 'egon.da & egon.bez >= 1', wahl: 'In die Bendlerstraße gehen, ins Oberkommando. Dort sitzt Egon.', t: `
@ buero nacht | egon ml reicht +umschlag | offizier l weit | du r
> Der Hof ist voller Wagen, die Flure voller Leute, die plötzlich keinen mehr kennen. Hitler hat die Bombe überlebt. Egon steht an einem Panzerschrank und reicht dir ein Bündel Papier.
egon: Da stehen vierzig Namen. Mach sie zu Asche, ehe das Tor zugeht.
{wenn nl_bein | nl_beinab}egon (muede): Und denk nicht daran, mich zu tragen. Einmal reicht für ein Leben.
{wenn nl_egonweg}egon (muede): Und dann geh. Diesmal ist es wirklich ein Befehl.
?? Unten schließen sie schon das Tor. Was tust du?
? Bleiben und die Namen verbrennen. -> haus
? Umdrehen und gehen, mit leeren Händen. {juli20_zuschauer, egon.bez -2} -> leer
:leer
> Er nickt, als hätte er damit gerechnet. Hinter dir geht das Tor zu. In der Nacht spricht Hitler im Radio, und du hast Egons Blick noch im Rücken.
-> ende
:haus
> Du ziehst die Tür hinter dir zu. Der Ofen ist noch warm von heute Nachmittag, da hat schon einmal jemand etwas verbrannt.
! bendler44
:heim
{wenn bendler_tor}@ strasse mondlos | du m geht | wache44_ l weit
{wenn bendler_tor}> Der Posten am Tor grüßt, und du grüßt zurück. Bis zur Brücke über den Kanal gehst du aufrecht und langsam. Auf der Brücke hältst du dich am Geländer fest, weil deine Knie erst jetzt merken, wo sie waren.
{wenn bendler_schacht}@ keller nacht +schutt | du m kniet
{wenn bendler_schacht}> Du liegst auf den Kohlen und wagst nicht, dich zu bewegen, weil sie dann rutschen. Oben im Hof läuft ein Motor. Einer ruft einen Satz, du verstehst nur das Wort „Deutschland“. Dann kommt die Salve, und nach einer Weile noch eine. Du zählst nicht mit. Du zählst später, in jeder Nacht, in der du nicht schläfst.
{wenn bendler_her}> Egon hast du im Hof zurückgelassen, mit einem Hauptmann, der eine Hand an seinem Ärmel hatte. „Gut gespielt“, hat er gesagt. Du suchst den Satz seither nach einem zweiten Sinn ab.
{wenn !bendler_her}> Egon ist in seinem Zimmer geblieben. Um halb zwei holen sie ihn dort ab. Er soll am Fenster gestanden und gefragt haben, ob es morgen wieder so heiß wird.
{wenn !bendler_her}{dann juli20 ~egon, akte +1}
{wenn bendler_her}{dann juli20 ~egon, egon.bez -3, schuld +3, nerven -1}
-> papier
:mitegon
@ strasse mondlos | egon ml barhaupt muede | du r nah
{wenn bendler_ab}> Erst hinter der zweiten Ecke bleibt Egon stehen. Er sieht auf deine Hand.
{wenn bendler_ab}egon: Du kannst die Pistole jetzt einstecken.
{wenn bendler_ab}> Du kannst es nicht, die Finger gehen nicht auf. Er macht sie dir auf, einen nach dem anderen. Dann legt er dir seine Schulterstücke in die Hand. Er braucht sie nicht mehr, und bei ihm sollen sie sie nicht finden.
{wenn bendler_arm}> Ihr geht noch Arm in Arm, als schon längst niemand mehr zusieht. Auf der Brücke über den Kanal lässt du ihn los, und er schwankt weiter.
{wenn bendler_arm}egon: Ich glaube, jetzt bin ich wirklich betrunken.
> Von der Bendlerstraße her hört man Schüsse, viele auf einmal, wie ein Fensterladen, der zuschlägt. Er nimmt eine Mütze ab, die er gar nicht mehr aufhat. Am Morgen sitzt er in einem Milchwagen nach Brandenburg. Sein Bild hängt ab August in jedem Bahnhof.
{dann juli20 ~egon, egon.weg = entkommen, egon.schuld +3, akte +2}
-> papier
:gefasst
@ zelle nacht +gitter | du m sitzt gesicht
> Sie fragen neun Tage lang, zu wem du gehörst. Sie fragen es freundlich, sie fragen es laut, und einmal fragen sie es überhaupt nicht und lassen nur das Licht an. Am zehnten Tag geben sie dir deinen Gürtel zurück.
> Egon hat ausgesagt, er kenne dich vom Wegsehen. So hat er es gesagt, und so steht es im Protokoll: ein Bekannter, der bei allem immer weggesehen habe. Es ist das Netteste, was er dir antun konnte.
{dann juli20 ~egon, akte +4, nerven -3, egon.schuld +2, vergeht 1944-07-30}
:papier
{wenn bendler_alle}> Vierzig Namen sind Asche. Vierzig Leute werden in dieser Nacht wach liegen und nie erfahren, warum es bei ihnen nicht geklopft hat.
{wenn bendler_rest}> Nicht alle Bündel sind verbrannt. Der Rest lag am Morgen noch im Panzerschrank, sauber gelocht, nach dem Alphabet.
{wenn bendler_keine}> Das Papier lag am Morgen noch im Panzerschrank. Vierzig Namen, sauber gelocht, sehr leserlich.
{wenn bendler_alle}{dann liste_verbrannt ~egon, gerettet +2, ruf_grund +2}
{wenn bendler_rest}{dann gerettet +1, ruf_grund +1, folge liste44 1944-08-20..1944-12}
{wenn bendler_keine}{dann schuld +2}
{wenn bendler_ab}{dann folge schulter46 1946-05..1949}
{wenn bendler_arm}{dann folge schulter46 1946-05..1949}
= druck
# Was davon stimmt
> Der Staatsstreich vom 20. Juli 1944 wurde aus der Bendlerstraße geführt. Gegen 23 Uhr gingen Offiziere, die zu Hitler hielten, mit gezogenen Pistolen in den Flur, und es wurde geschossen. Der Major Friedrich Georgi war dort und schrieb es noch am nächsten Tag auf: Aus jeder Tür habe ein Offizier auf jede Bewegung gefeuert. Er sei aufrecht, langsam und festen Schrittes den Korridor entlanggegangen, die Hand an der Mütze, und niemand habe ihn aufgehalten.
> Kurz nach Mitternacht wurden Stauffenberg, Olbricht, Mertz von Quirnheim und Haeften im Hof erschossen, im Licht eines Lastwagens. Ludwig Beck war schon tot. Rund 700 Menschen wurden als Mitwisser verhaftet, mehr als 110 hingerichtet. Im August holte die Gestapo noch etwa 5.000 weitere, die früher einmal in der falschen Partei gewesen waren.
> Egon, sein Panzerschrank, die vierzig Namen, der Kohlenschacht und Hannes sind erfunden. Zimmer und Hof sind vereinfacht.
` },
{ id: 'juli_warten', art: 'tag', zeit: '1944-07-20', bei: 'stab44 berlin', held: 'alle', wahl: 'Am Radio sitzen und warten, wer gewinnt.', t: `
@ stube nacht +tisch | grammophon 60 92 s90 | du ml nah
> [held = lene ? Alle sitzen um das Radio, und du liest in ihren Gesichtern: Marschmusik. Um eins in der Nacht sitzen sie auf einmal gerade. Hitler spricht. | Marschmusik. Dann Marschmusik. Um eins in der Nacht spricht Hitler, heiser, aber er ist es.] Der Anschlag ist gescheitert. Im Haus geht irgendwo ein Licht aus.
?? Morgen werden sie fragen, wo jeder heute war. Was tust du?
? Das Radio ausschalten. {juli20_zuschauer, wissen +1}
?> Eine Weile sitzen alle noch da, die Hände im Schoß. Dann geht einer nach dem anderen, und keiner sagt, was er gehofft hat.
? Sitzen bleiben, bis die Marschmusik wieder anfängt. {juli20_zuschauer, nerven +1}
?> Gegen Morgen wird es hell wie an jedem anderen Tag. Vor dem Nebenhaus steht ein Wagen, den keiner kennt.
` },
{ id: 'liste44', ort: 'Berlin', art: 'folge', zeit: '1944-08-20..1944-12', bei: 'berlin', wenn: 'bendler_rest', t: `
@ treppe | wendt44 ml +koffer | du r
> Vor deiner Tür steht eine Frau im guten Mantel, neben sich einen Koffer mit Männerwäsche. Den nehmen sie ihr in der Prinz-Albrecht-Straße seit fünf Wochen nicht ab.
wendt44: Man hat Sie an dem Abend gesehen, auf dem Flur. Ich verlange nichts. Ich möchte nur etwas verstehen. Im Warteraum sitzen jeden Tag dieselben Frauen. Wir haben uns bekannt gemacht. Voigt, Wagner, Weber, Wolf, Zimmer. Ich heiße Wendt.
> Sie wartet, ob du es von allein merkst.
wendt44: Mein Mann hatte Freunde, die heißen Albers und Brandt und Fischer. Die sitzen zu Hause. Warum holt man die Leute von hinten?
> Du weißt, warum. Du siehst den Ofen vor dir und das Bündel, das noch im Schrank lag.
?? Sie könnte geschickt worden sein. Sie sieht nicht so aus. Was sagst du ihr?
? „Weil ich vorn angefangen habe.“ {liste44_wahr, akte +1, ruf_grund +1, nerven -1}
?> Sie sagt lange nichts. Dann stellt sie den Koffer ab und gibt dir die Hand. „Dann war es wenigstens ein Anfang“, sagt sie. Bis zum ersten Treppenabsatz hält sie sich gerade.
? „Ich weiß nichts von einer Liste.“ {liste44_stumm, schuld +2}
?> „Von einer Liste habe ich nichts gesagt“, sagt sie. Sie nimmt den Koffer und geht hinunter, und auf jeder Stufe stößt er an.
= druck
> Nach dem 20. Juli 1944 verhaftete die Gestapo auch die Familien der Verschwörer. Die meisten Männer, die auf den Listen für die Zeit nach Hitler standen, hatten nicht gewusst, dass sie darauf standen. Frau Wendt ist erfunden.
` },
{ id: 'egon_prozess', ort: 'Berlin', art: 'fest', zeit: '1944-08..1944-11', wenn: 'egon.da & !egon.weg & egon.bez > -4 & !bei.haft & !untergetaucht', t: `
@ gericht | egon ml anzug barhaupt muede | polizist l | du r
> [wahr.egon = verschwoerung ? Egon steht vor dem Volksgerichtshof, ohne Gürtel, eine Hand am Hosenbund. | Egon steht vor dem Volksgerichtshof, weil sein Name auf einer falschen Liste stand. Er ruft, er sei immer treu gewesen, und das ist wahr.] Du bist als Zeuge geladen. Retten kannst du ihn nicht mehr, das Urteil steht schon fest. Belasten kannst du ihn noch, oder dich.
{wenn nl_beinab}> Das Holzbein haben sie ihm gelassen. Den Stock haben sie ihm abgenommen.
?? Der Vorsitzende brüllt, was du über den Angeklagten weißt. Was sagst du?
{wenn nl_bein | nl_beinab}? „Er ist einmal hundertdreißig Meter mit mir gekrochen. Mehr weiß ich nicht.“ {akte +1, egon.bez +1, stirbt egon hingerichtet, egon_tot} -> stumm
? „Er hat nie etwas gesagt.“ {akte +1, egon.bez +1, stirbt egon hingerichtet, egon_tot} -> stumm
{wenn war.egon_krise}? Was er 1938 gesagt hat, über die Offiziere und Hitler. {egon_verraten #protokoll, schuld +3, stirbt egon hingerichtet, egon_tot, ruf_partei +1} -> stumm
{wenn !war.egon_krise}? Dass er seit Jahren schlecht über Hitler redet. {egon_verraten #protokoll, schuld +3, stirbt egon hingerichtet, egon_tot, ruf_partei +1} -> stumm
:stumm
> Das Urteil fällt nach vierzig Minuten: Tod. Die Rechnung für die Hinrichtung geht an die Familie, mit Porto.
` },
{ id: 'egon_abschied', ort: 'Berlin', zeit: '1943-07..1944-06', wenn: 'egon.da & egon.bez >= 2', t: `
{wenn nl_beinab | nl_egonweg | nl_gefangen}@ salon nacht | egon l +stock | du r
{wenn !nl_beinab & !nl_egonweg & !nl_gefangen}@ salon nacht | egon l nah | du r
> [nl_beinab ? Man hört Egon schon auf der Treppe, einen Schritt aus Leder und einen aus Holz. | [nl_bein | nl_egonweg | nl_gefangen ? Egon hinkt stärker als früher. | Egon ist grau geworden. Früher hat er eine Spur zu lange gelacht, jetzt lacht er gar nicht.]]
egon: Weißt du noch, wie man eine Maschine ohne Startbefehl startet?
? „Das verlernt man nicht.“ {egon.bez +1, wissen +1}
?> Er nickt und sieht auf den Kalender. Seine Handschuhe lässt er bei dir liegen, und er kommt nicht zurück, um sie zu holen.
? „Frag mich nicht, dann muss ich nicht lügen.“ {}
?> „Gut“, sagt er. „Dann frage ich dich nach dem Wetter.“ Darüber redet ihr, bis der Kaffee kalt ist.
` },
{ id: 'nowotny', art: 'fest', zeit: '1944-11-08', bei: 'me', wenn: 'otto.lebt', t: `
@ flugplatz | me262 64 60 s150 boden steht | otto l | du r leder haube
> Achmer bei Osnabrück. Hier stehen die ersten Düsenjäger der Welt, die in den Kampf fliegen. Anfang Oktober waren es dreißig, jetzt kann man meistens drei davon starten. Die Triebwerke halten zwanzig Stunden. Es fehlt am Nickel für den Stahl, und an Zeit fehlt es auch.
@ flugplatz | kdr44 l | me262 70 40 s120 g-24 | du r leder haube
> Um halb zwei stürzt Major Nowotny hinter dem Zaun ab. Er war dreiundzwanzig und hatte 258 Abschüsse. Man hat ihn noch im Funk gehört, dann ein Triebwerk, dann keines mehr. General Galland hat vor der Baracke gestanden und zugesehen. Jetzt steht er immer noch da.
> Über dem Rauch fliegen amerikanische Verbände nach Hause. Es ist noch genau eine Maschine klar. Es ist deine.
otto: Du musst nicht. Es hat dich keiner gefragt.
! nowotny44
:schirm
@ land | bauer l zorn | fallschirm 40 60 s90 | du mr leder barhaupt
{dann nerven +2, nowotny ~otto}
> Der Bauer hat dich mit der Mistgabel zu seiner Frau gebracht, und seine Frau hat dich mit Suppe zum Bahnhof gebracht. Es ist der dritte Fallschirm in diesem Monat, sagt sie. Aus den ersten beiden hat sie Blusen genäht.
-> general
:not
:gefangen
:bruch
@ land | otto l | du r leder barhaupt verband
{dann verwundet +1, nerven +2, nowotny ~otto}
> Otto kommt mit dem Fahrrad. Er sieht nicht dich an, sondern die Schaufeln. Dann sieht er dich an.
-> general
:heim
@ flugplatz abend | otto l | me262 66 64 s150 boden steht | du r leder haube muede
{dann nerven +2, orden +1, nowotny ~otto}
{wenn hier.now_treffer}{dann siege +1, gemeldet +1}
{wenn hier.now_flak}> Die Kanoniere in der Flakgasse haben eine Mustang getroffen und dir ein Stück vom Querruder abgeschossen. Sie winken. Du winkst mit dem Stück zurück.
{wenn hier.now_hesepe}> Hesepe hat dich zwischen zwei Lastwagen hindurchgelassen. Ein Traktor bringt dich heim, und die Maschine auch. Es dauert länger als der Flug.
> Zwei Triebwerke, das Stück siebenhundert Arbeitsstunden. Otto macht die Klappe auf, sieht hinein und macht sie sehr leise wieder zu.
:general
@ buero abend | oberst l | kdr44 ml | du r leder barhaupt
> Der General sitzt an Nowotnys Schreibtisch, die Mütze neben sich. Auf dem Tisch liegt noch ein angebissener Apfel. Er schiebt ihn nicht weg.
> In deiner Jackentasche klappert es. Otto hat dir im Vorbeigehen etwas zugesteckt, in Zeitungspapier: drei Schaufeln aus einem Triebwerk, alle drei gebrochen.
oberst: Sie sind der Älteste hier. Was fehlt?
?? Er hat einen Stab, der ihm jeden Tag sagt, dass nichts fehlt. Was sagst du?
? „Nickel, Benzin und jemand, der die Landung deckt.“ {ruf_truppe +2, wissen +1}
?> Er schreibt es auf, in dieser Reihenfolge. Vier Tage später wird der Verband von der Front abgezogen, zur Umschulung. Danach stellt man vor jeden Düsenplatz Propellerjäger, die bei der Landung aufpassen. Nickel gibt es keinen.
? Du legst ihm die drei Schaufeln auf den Tisch. {ruf_truppe +1, nerven -1, schaufeln}
?> Er wickelt sie aus und legt sie nebeneinander. Eine rollt vom Tisch. „Die sind ja hohl“, sagt er. „Ja“, sagst du. „Alles.“ Eine Sekunde lang glaubst du, er lacht.
? „Jemand, der damit aufhört.“ {ruf_partei -2, akte +2, ruf_grund +1}
?> Es dauert einen Moment. Dann steht er auf und macht die Tür zu. „Das habe ich nicht gehört“, sagt er. „Aber sagen Sie es nicht noch einmal. Der Nächste hört besser.“
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Walter Nowotny stürzte am 8. November 1944 bei Epe ab, während General Adolf Galland auf dem Platz in Achmer war. Ob er abgeschossen wurde oder ein Triebwerk versagte, ist bis heute nicht sicher. Sein Verband meldete in sieben Wochen 24 Abschüsse. In derselben Zeit wurden 28 seiner eigenen Maschinen zerstört oder beschädigt, viele davon beim Starten und Landen. Wenige Tage später zog man ihn aus der Front.
> Die Triebwerke der Me 262 mussten ohne die Metalle auskommen, die Hitze aushalten. Man nahm dünnes Blech, hohl gebogen und mit Luft gekühlt. Es hielt zehn bis fünfundzwanzig Stunden. Gebaut wurden viele Teile von Häftlingen und Zwangsarbeitern, auch unter Tage. Was der General zu Hannes sagt, ist erfunden.
` },
{ id: 'kraftei', ort: 'Bad Zwischenahn', art: 'fest', zeit: '1944-05-29', bei: 'me', wenn: 'otto.lebt', t: `
@ flugplatz | me163 54 62 s150 boden steht | otto l | dallmann44 ml | du r leder barhaupt
> Bad Zwischenahn. Man hat dich für eine Woche ausgeliehen, weil du Segelflieger bist und beim Landen keinen Motor brauchst. Das hier hat nämlich keinen mehr, wenn es landet. Es ist sechs Meter lang, sieht aus wie ein Ei mit Flügeln und fliegt mit einer Rakete.
> Es gibt zwei Tankwagen, und sie dürfen sich nie begegnen. In dem einen ist das, was brennt, in dem anderen das, womit es brennt. Beides zusammen braucht kein Streichholz. Dallmann vom Löschzug hat eine Gummischürze an und spricht sehr leise.
dallmann44: Wenn etwas auf Sie tropft, rufen Sie nicht nach dem Arzt. Rufen Sie nach mir. Ich habe den Schlauch.
otto: Vorgestern hat einer beim Tanken geniest. Ich sag das nicht, um dir Angst zu machen. Ich sag es, damit du nicht niest.
! komet44
:not
:gefangen
:bruch
@ land | otto l | dallmann44 ml | du r leder barhaupt verband
{dann verwundet +1, nerven +2}
> Dallmann war schneller bei dir als der Arzt. Du bist durchnässt bis auf die Haut, und an den Kühen auf der Weide ist kein Haar versengt. Otto geht um die Maschine herum, mit den Händen auf dem Rücken, wie man um ein schlafendes Pferd geht.
-> frage
:heim
@ flugplatz | me163 52 62 s130 boden steht | otto l | dallmann44 ml | du r leder barhaupt muede
{dann nerven +1, orden +1}
{wenn hier.kom_treffer}{dann siege +1, gemeldet +1}
{wenn hier.kom_treffer}> Sie haben sieben Schirme gezählt. Der Eisverkäufer ist hinausgerudert. Vier haben sich an seinen Kahn gehängt, und einer hat mit Dollars bezahlen wollen.
{wenn hier.kom_laesst | hier.kom_vorbei}> Die Boeing ist über die See nach Hause gehumpelt. Im Bericht steht: „Ziel nach Brennschluss verloren.“ Es klingt, als hättest du es fallen lassen.
{wenn hier.kom_prall}> Im Bauch der Maschine ist ein Loch, so groß wie ein Suppenteller. Der Startwagen ist vom Boden zurückgesprungen. Otto zeigt dir, wo der Tank anfängt: vier Finger daneben.
:frage
@ werkstatt | otto l | kdr44 ml | du r
> Am Nachmittag wartet ein Herr vom Ministerium. Er hat eine Mappe mit und will hören, wie sich der Apparat an der Front bewährt. Dreihundert Stück sind schon bestellt. Der Kommandeur steht hinter ihm und schüttelt ganz leicht den Kopf, aber du weißt nicht, zu welcher Antwort.
?? Der Herr schraubt den Füller auf. Was sagst du ihm?
? „Schneller als alles, was fliegt.“ {ruf_partei +1, schuld +1}
?> Das ist nicht gelogen. Er unterstreicht es. Bis zum Kriegsende schießen alle dreihundert zusammen etwa neun Flugzeuge ab. Wie viele von euren Leuten beim Landen sterben, steht in einer anderen Mappe.
? „Fragen Sie Dallmann, wozu er die Gummischürze hat.“ {ruf_truppe +2, wissen +1, akte +1}
?> Er fragt ihn wirklich. Dallmann erzählt es ihm, leise, mit Namen und Uhrzeit. Nach dem vierten Namen macht der Herr den Füller zu. Er hat nichts mehr geschrieben, seit Dallmann redet.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die Messerschmitt Me 163 war das einzige Raketenflugzeug, das je in größerer Zahl gekämpft hat. Sie stieg in gut drei Minuten auf zwölf Kilometer, dann war der Treibstoff verbraucht, und sie musste als Segelflugzeug heim. Ihre beiden Treibstoffe entzündeten sich, sobald sie sich berührten, und einer davon löste Stoff und Haut auf. Rund 370 Maschinen wurden gebaut. Je nach Zählung schossen sie neun bis achtzehn Bomber ab. Mehr Piloten starben bei Unfällen als im Kampf.
> Der Erprobungsverband lag von August 1943 bis August 1944 in Bad Zwischenahn. Dallmann, der Eisverkäufer und Hannes' Flug sind erfunden.
` },
{ id: 'agentin', art: 'fest', zeit: '1944-04-08', bei: 'kg200', t: `
@ flugplatz nacht | b17 52 56 s170 boden steht | senger44 l | du r leder haube
> Die B-17 ist in Frankreich notgelandet, und ihr habt sie geflickt und ein Kreuz daraufgemalt. Am Boden sieht das jeder. In der Luft, bei Nacht, hört man nur vier amerikanische Motoren. Das ist der Zweck.
> Heute sind es drei Passagiere. Zwei Männer in Bauernjacken und eine Frau mit einem Rotkreuzkoffer. Ein Herr im Ledermantel hat dir einen Punkt auf die Karte gemacht, siebzig Kilometer hinter der Front, in einem Wald in Weißrussland. In diesem Wald leben Partisanen. Und Frauen, Kinder und Alte, denen man die Dörfer angezündet hat.
senger44: Früher habe ich Schrankwände ausgeliefert. Da hat man gewusst, wohin es kommt.
! agentin44
:not
:gefangen
:bruch
@ land nacht | senger44 l | du r leder barhaupt
{dann verwundet +1, nerven +1}
> Ihr seid noch auf der richtigen Seite der Front heruntergekommen, wenn man das so nennen will. Der Herr im Ledermantel ist vor dem Sanitätswagen da.
-> herr
:heim
{wenn hier.ag_punkt}{dann schuld +2, orden +1}
{wenn hier.ag_wald}{dann agentin #bordbuch, ruf_grund +2, akte +1, gerettet +1, folge kiesow46 1946-02..1950}
{wenn hier.ag_heim}{dann akte +2, ruf_grund +1, folge kiesow46 1946-02..1950}
{wenn hier.ag_wald}@ halle nacht | senger44 l | du r leder haube muede
{wenn hier.ag_wald}> Im Bordbuch steht: „Absprung nach Plan.“ Senger hat unterschrieben, ohne hinzusehen. Er sagt noch einmal, dass er nachts sehr schlecht sieht.
{wenn hier.ag_heim}@ halle nacht | kiesow44 l | senger44 ml | du r leder haube muede
{wenn hier.ag_heim}> Drei steigen wieder aus. Die beiden Männer sind enttäuscht. Fräulein Kiesow gibt dir die Hand, wie man sie in einem Büro gibt. „Nächste Woche ist Neumond“, sagt sie. „Da hilft Ihnen auch der Nebel nichts mehr.“
{wenn hier.ag_punkt}@ halle nacht | senger44 l | du r leder haube muede
{wenn hier.ag_punkt}> Auf dem Sitz am Fenster liegt ein Taschentuch mit einem Monogramm, E. K. Senger hebt es auf, faltet es und weiß nicht, in welche Liste das gehört.
:herr
@ buero | kriminaler l +zeitung | du r
{wenn hier.ag_punkt}> Vier Wochen später liegt ein Foto auf dem Tisch. Eine Lichtung aus der Luft, mit schwarzen Vierecken darauf, sechzehn Stück, ordentlich in zwei Reihen. Der Herr im Ledermantel sagt, die Typhuskranken hätten sie zuerst gefunden. Fräulein Kiesow bekommt ein Kreuz. Man weiß nur nicht, wohin man es schicken soll.
{wenn hier.ag_punkt}kriminaler: Sehr sauber abgesetzt. Auf hundert Meter. Nächsten Dienstag wieder?
{wenn hier.ag_wald}> Nach elf Tagen kommt ein Funkspruch von Fräulein Kiesow: Wald leer, keine Partisanen, Suche geht weiter. Nach dreiundzwanzig Tagen kommt derselbe Spruch noch einmal. Der Herr im Ledermantel legt beide nebeneinander.
{wenn hier.ag_wald}kriminaler: Sie findet da niemanden. Seit Wochen. Dabei brennen dort jede Nacht drei Feuer. Können Sie mir das erklären, Herr Hauptmann?
{wenn hier.ag_heim}kriminaler: Nebel. Bei Vollmond. Der Wetterdienst in Minsk weiß von keinem Nebel. Können Sie mir das erklären, Herr Hauptmann?
{wenn !(hier.ag_punkt | hier.ag_wald | hier.ag_heim)}kriminaler: Drei Verletzte, eine zerstörte Maschine und kein Absprung. Können Sie mir das erklären, Herr Hauptmann?
?? Er hat Zeit. Er legt sogar den Hut ab. Was sagst du?
{wenn hier.ag_punkt}? „Dienstag bin ich krank.“ {akte +1, ruf_grund +1, nerven -1}
?> Du bist drei Dienstage hintereinander krank. Danach fragt er einen anderen. Der ist nie krank.
{wenn hier.ag_punkt}? „Dienstag.“ {schuld +2, nerven +1}
?> Er hakt etwas ab. Beim Hinausgehen siehst du die Liste. Es sind neun Dienstage.
{wenn !hier.ag_punkt}? „Nein.“ {ruf_grund +1, akte +1, nerven +1}
?> Er wartet. Du wartest auch. In einer Behörde gewinnt, wer länger sitzen kann. „Der Nächste fliegt genauer“, sagt er dann und nimmt den Hut.
{wenn !hier.ag_punkt}? „Der Kompass in der Boeing weicht ab. Es ist eine amerikanische.“ {luegen +1, ruf_partei +1}
?> Er schreibt „Kompass“ auf. Drei Tage lang baut ein Techniker den Kompass aus und ein und findet zwei Grad. Du bist sehr dankbar für diese zwei Grad.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Das Kampfgeschwader 200 flog tatsächlich mit erbeuteten B-17 und setzte nachts Agenten hinter den Fronten ab. In Belarus kämpften 1944 mehrere Hunderttausend Partisanen. Deutsche Einheiten brannten dort bei der „Bandenbekämpfung“ mehr als fünftausend Dörfer nieder, über sechshundert davon mitsamt den Bewohnern. Etwa jeder vierte Einwohner des Landes kam im Krieg ums Leben.
> Fräulein Kiesow, Senger, das Dorf mit den sechzehn Hütten und dieser Flug sind erfunden.
` },
{ id: 'scherhorn', art: 'fest', zeit: '1944-10-20', bei: 'kg200', t: `
@ flugplatz abend | ar232 52 56 s170 boden steht | kdr44 l +brief | senger44 ml | du r leder
> Seit August kommen Funksprüche aus einem Sumpf östlich von Minsk. Dort sitzt ein Oberstleutnant Scherhorn mit zweitausendfünfhundert Mann, abgeschnitten, seit im Sommer die ganze Heeresgruppe zusammengebrochen ist. Sechzig können nicht mehr gehen. Man hat ihnen Verbandzeug, Funkgeräte und einen Arzt versprochen.
kdr44: Der Führer lässt sich jeden Morgen berichten. Es ist die einzige gute Nachricht von dort. Sie nehmen den Tausendfüßler. Der hat zweiundzwanzig kleine Räder unter dem Bauch und landet auf jedem Kartoffelacker.
> Der Arzt heißt Faber. Er ist aus Tübingen und hat sich freiwillig gemeldet. Sein Koffer ist so schwer, dass ihr ihn zu zweit hebt.
{wenn wissen >= 6}> In den Sprüchen ist kein einziger Tippfehler. Seit neun Wochen nicht. Das fällt dir auf, wie einem eine Uhr auffällt, die nicht tickt.
! raeder44
:gefangen
@ wald nacht | russe l +lampe | arzt44 ml angst | du mr leder hebt
{dann gefangen = 1, nerven +3, folge faber50 1949-10..1953}
> Die Männer an den Lampen tragen deutsche Mäntel und reden Deutsch miteinander, als hätten sie es in der Schule gelernt. Einige haben es dort gelernt. Einer ist wirklich Scherhorn. Er steht zwischen zwei anderen und sieht auf den Boden.
russe: Bitte. Sie setzen sich hier. Sie funken: „Gut gelandet. Schickt mehr.“ Der Doktor hat große Kiste mitgebracht. Danke für Kiste.
?? Er legt dir den Text hin. Daneben legt er seine Uhr. Deine Leute in Finow kennen deine Hand beim Funken. Was funkst du?
? Genau, was dasteht. {schuld +2, nach bao44}
?> „Schickt mehr“, funkst du. Sie schicken mehr, bis in den Mai. Einmal kommt eine Kiste mit Orden. Der Offizier verteilt sie unter seinen Leuten, und alle salutieren und lachen. Dich braucht er bald nicht mehr. Dafür ein anderer, mit einem Lautsprecher.
? Das, was dasteht, mit einem Fehler darin. {nerven +2, ruf_truppe +1, scherhorn_fehler, nach bao44}
?> Du machst aus „gut“ ein „gud“, mit einer Pause, die in zwanzig Jahren niemand bei dir gehört hat. In Finow sagt ein Funker, da stimme etwas nicht. Man sagt ihm, er solle sich nicht wichtig machen, und schickt mehr. Der Offizier sieht dich lange an. „Gud“, sagt er. „Sie sind müde. Wir haben andere Arbeit für Sie.“
-> nachwort
:not
:bruch
@ land nacht | senger44 l | du r leder barhaupt verband
{dann verwundet +1, nerven +1}
> Es ist ein polnischer Acker, noch eben auf eurer Seite. Senger trägt den Koffer von Doktor Faber. Doktor Faber trägt nichts mehr. Er sieht nach Osten.
-> bericht
:heim
@ halle nacht | arzt44 l zorn | senger44 ml | du r leder haube muede
{dann nerven +1}
{wenn hier.raeder_weg}> Doktor Faber hat seit drei Stunden nicht mit dir gesprochen. Jetzt sagt er ein einziges Wort, und er sagt es dem Kommandeur.
{wenn hier.raeder_durch}> Ihr wart auf vier Meter unten, als die Lampen ausgingen. Doktor Faber sitzt auf seinem Koffer. Er will nächste Nacht noch einmal hin.
:bericht
@ buero nacht +tisch | kdr44 l | arzt44 ml | du r leder muede
kdr44: „Angriff abgewehrt, Bahn zerstört, kommt wieder.“ Das ist ihr letzter Spruch. Tapfere Kerle. … Was schreibe ich dem Führerhauptquartier?
{wenn hier.raeder_zweifel}> Du hast hingesehen. Alle Leuchtspuren gingen schräg nach oben, alle in dieselbe Richtung, und niemand schoss zurück. Es sah aus wie auf einer Bühne, von der Seite.
?? Wenn du recht hast, sitzt dort kein einziger freier Deutscher. Beweisen kannst du es nicht. Was sagst du?
? „Schreiben Sie: Es ist ein Theater.“ {akte +2, ruf_grund +1, ruf_partei -2, wissen +2, scherhorn_theater, folge faber50 1949-10..1953}
?> „Defätismus“, sagt der Kommandeur, freundlich, wie man „Gesundheit“ sagt. Er schreibt es nicht. Im März bekommt Scherhorn im Sumpf das Ritterkreuz, über Funk. Doktor Faber fliegt nicht mehr mit. Das hast du erreicht, mehr nicht.
? „Schreiben Sie, dass wir es noch einmal versuchen.“ {schuld +2, luegen +1, folge faber50 1949-10..1953}
?> Ihr versucht es noch zweimal, mit Kisten an Fallschirmen. Doktor Faber springt beim zweiten Mal hinterher, mit seinem Koffer. Eine Woche später funkt der Mann mit der schönen Hand: „Arzt gut angekommen. Schickt Chloroform.“
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die Kampfgruppe Scherhorn hat es nie gegeben. Der sowjetische Geheimdienst erfand sie im Sommer 1944, zwang den gefangenen Oberstleutnant Heinrich Scherhorn, seinen Namen herzugeben, und funkte neun Monate lang mit der deutschen Führung. Einmal ließ man zwei Transportflugzeuge über einem beleuchteten Platz kreisen, spielte ihnen ein Gefecht vor und löschte die Lampen, damit sie umkehrten und davon erzählten. Bis zuletzt kamen Kisten, Geld und Agenten vom Himmel. Im März 1945 bekam Scherhorn über Funk das Ritterkreuz. Der letzte Funkspruch ging Anfang Mai ein.
> Einige im deutschen Generalstab hatten Zweifel. Man hörte nicht auf sie. Doktor Faber, Senger und Hannes' Flug sind erfunden.
` },
{ id: 'vassieux', art: 'fest', zeit: '1944-07-21', bei: 'maq', t: `
@ berg | segler 30 26 s90 g-24 | segler 62 18 s70 g-24 | segler 84 34 s90 g-24 | poilu 26 weit winkt | poilu 38 weit winkt | du r
> Ihr habt hier oben eine Landebahn gebaut und wartet seit Wochen auf die Amerikaner. [marcel.kennt ? Marcel hat aus Bettlaken ein weißes Kreuz genäht, damit sie das Feld finden. Er ist zweiundfünfzig und näht wie ein Mechaniker, mit Draht. | Marcel, ein Mechaniker aus Clermont, hat aus Bettlaken ein weißes Kreuz genäht, damit sie das Feld finden.] Am Morgen steht der ganze Himmel voll Motoren, und die Leute winken.
> Dann siehst du die Form der Flügel. Du kennst sie, [segel >= 2 ? du hast sie geflogen. | man hat sie dir einmal gezeichnet.] Es sind nicht die Amerikaner. Es sind deutsche Lastensegler, und in jedem sitzen zehn Mann mit entsicherten Waffen.
?? In einer halben Minute sind sie unten. Was tust du?
? Die anderen warnen, schreien und mit ihnen ins Unterholz laufen. {vassieux @Vassieux ~marcel, nerven +2} -> feld
?> Achtzehn Leute stehen auf dem Feld, und jeder hat beide Arme in der Luft.
? Stehen bleiben und auf die Segler schießen, bevor die Türen aufgehen. {vassieux @Vassieux ~marcel, nerven +2, ruf_grund +1} -> los
:feld
! vassieux44
:heim
@ wald mondlos | marcel ml sitzt muede | du r reicht +flasche
{wenn vassieux_alle}> Drei Flaschen für alle, die auf dem Feld waren. Es reicht für jeden zu vier Schlucken. Marcel zählt mit, laut, und wer schluckt, hört auf ihn wie ein Kind.
{wenn vassieux_viele}> Drei Flaschen. Es reicht für jeden zu sechs Schlucken. Marcel rechnet es vor und wird dabei immer leiser. Am Morgen vor drei Tagen hätte es nur zu vier gereicht.
{wenn vassieux_wenige}> Drei Flaschen für eine Handvoll Leute. Zum ersten Mal seit drei Tagen kann jeder trinken, bis er nicht mehr will. Keiner trinkt viel.
{wenn vassieux_parole}> Du hast heute Nacht einem Jungen aus deiner eigenen Armee gute Wache gewünscht, und er hat sich bedankt.
{wenn vassieux_durst}> Du erzählst ihnen, dass dich einer gehen ließ. Odette sagt, dann sei er wohl kein Deutscher gewesen. Du sagst, doch. Das macht es für keinen von euch leichter.
-> dorf
:durst
@ wald | marcel ml sitzt muede | poilu l schlaf | du r muede +flasche
> Du kommst mit leeren Flaschen zurück, und sie sehen es schon daran, wie sie klappern. In der nächsten Nacht gehen zwei von den Studenten selbst zur Quelle. Man hört von dort zwei Schüsse, mit einer Pause dazwischen.
{dann nerven +2, schuld +1}
:dorf
@ ruinen rauch | marcel ml weit | du r
{wenn vassieux_alle}{dann gerettet +3, ruf_grund +2}
{wenn vassieux_viele}{dann gerettet +2, ruf_grund +1}
{wenn vassieux_wenige}{dann gerettet +1, nerven +2}
{wenn vassieux_durst}{dann folge erwin48 1947-05..1952}
{wenn vassieux_diop}{dann folge diop49 1949-06..1953}
> Als ihr aus dem Wald kommt, ist das Dorf nicht mehr da. Nur der Kirchturm steht noch zur Hälfte, und auf dem Feld liegen die Segler, die Flügel gebrochen, wie weggeworfenes Spielzeug. In einem hat jemand mit Bleistift an die Wand geschrieben, wie viele Tage es noch bis zu seinem Urlaub waren.
> Unter dem Dorf fangen die Höfe an. Dort hat keiner jemanden gewarnt.
-> druck
:los
% heil 80, getroffen 12, gefallen 8
:heil
@ ruinen
> Du schießt, bis das Magazin leer ist, und dann läufst du wie alle anderen. Drei Tage liegt ihr im Wald, ohne Wasser. Auf dem Rückweg ist das Dorf nicht mehr da.
-> druck
:getroffen
:wund
@ keller | marcel l haelt | du r wunde muede
{dann verwundet +1}
{wenn vassieux_alle}{dann gerettet +2}
{wenn vassieux_viele}{dann gerettet +1}
{wenn vassieux_diop}{dann folge diop49 1949-06..1953}
> Marcel trägt dich in eine Höhle, in der schon dreißig liegen. Es ist kühl dort, und von der Decke tropft Wasser, das keiner von euch gezählt hat. Eine Schwester verbindet dich mit Streifen aus einem Fallschirm.
> In der fünften Nacht weckt dich Marcel und trägt dich wieder hinaus. Er sagt, die Höhle gefalle ihm nicht, sie habe nur einen Ausgang. Zwei Tage später finden die Deutschen den Eingang. Die Verwundeten hatten ein Rotkreuztuch davorgehängt.
-> druck
:gefallen
{dann stirbt held Vercors}
> Auf einer Landebahn, die ihr selbst gebaut habt.
:druck
= druck
# Was davon stimmt
> Auf der Hochebene des Vercors riefen Widerstandskämpfer am 3. Juli 1944 eine freie Republik aus und bauten bei Vassieux eine Landebahn für alliierte Flugzeuge. Am 21. Juli landeten dort deutsche Lastensegler, 22 waren in Lyon gestartet. Zwei stürzten ab, acht setzten zu weit entfernt auf. Wer am Feld arbeitete, hielt sie zuerst für die erwartete Hilfe.
> Auf dem Vercors versickert der Regen im Kalk. Die Deutschen besetzten die Wasserstellen und lauerten denen auf, die trinken wollten. Bis Mitte August starben 659 Kämpfer und 201 Einwohner. Vassieux wurde fast ganz zerstört. Am 27. Juli fanden deutsche Soldaten das Lazarett in der Höhle La Luire, ermordeten die Verwundeten und verschleppten die Schwestern.
> Zu den Verteidigern gehörten 53 afrikanische Soldaten. Sie waren seit 1940 in deutscher Gefangenschaft, bis Widerstandskämpfer sie am 23. Juni aus einer Kaserne in Lyon holten.
> Hannes, die achtzehn Leute auf dem Feld, das Gespräch am Trog, die Parole und der Posten sind erfunden. Das Feld ist auf wenige hundert Schritte zusammengerückt.
` },
{ id: 'drvar', ort: 'Drvar, Bosnien', art: 'fest', zeit: '1944-05-25', bei: 'kg200 stab44', wenn: 'held = hannes & segel >= 1', t: `
# Zwei Türen
@ flugplatz | segler 60 66 s150 boden steht | kolbe44 l verschraenkt | matz44 ml | du r leder haube
> Mai 1944, ein Feldflugplatz bei Zagreb. Man hat dich ausgeliehen wie eine Leiter: Es fehlen Leute, die einen Lastensegler auf eine Wiese setzen können, und in deiner Akte steht, dass du das kannst.
> Deine Fracht sind neun Mann von einem Bataillon der Waffen-SS. Die Hälfte ist freiwillig da, die andere Hälfte kommt aus dem Straflager und soll sich hier bewähren. Kolbe, der Gruppenführer, war einmal mehr als Gruppenführer. „Ich habe in Russland einen Befehl nicht verstanden“, sagt er. Mehr erzählt er davon nicht.
> Neben dir sitzt Matz, dein zweiter Mann am Steuer, neunzehn Jahre alt. Er hat elf Landungen, und bei allen war gutes Wetter.
@ zelt | such44 l reicht +umschlag | kolbe44 34 weit | du r leder haube
> Kurz vor dem Start bekommt jeder ein Foto. Ein Mann mit breitem Gesicht und einer Mütze. Das ist Tito, der die Partisanen führt. Sein Hauptquartier liegt in den Bergen, bei einem Ort, der Drvar heißt.
matz44: Und die Leute, die da wohnen?
such44: Die fragen wir, wo er ist.
@ luft | segler 50 60 s170 g8 | segler 80 40 s80 g6
> Es sind vierunddreißig Segler. Um sieben Uhr früh löst du das Seil. Unten brennt es schon, denn die Sturzbomber waren vor euch da, und durch den Rauch siehst du die Wiese erst, als du sie schon hast.
@ dorf brand +schutt | segler 66 76 s150 g-14 boden steht | matz44 l liegt angst verband | du r leder haube
{dann drvar}
> Der linke Flügel nimmt einen Birnbaum mit. Neun Mann springen heraus und laufen. Matz bleibt sitzen und sieht auf sein Bein, als gehörte es zum Flugzeug.
> Hundert Schritte weiter steht ein Schulhaus. Aus einem Fenster neben der Tür hängt ein Bettlaken, darauf hat jemand mit Jod ein Kreuz gemalt.
! lazarett44
:geblieben
{dann drvar_blieb, schuld -1, nerven +2}
{wenn hier.haus_matz}{dann gerettet +1}
{wenn hier.haus_alle | hier.haus_viele}{dann gerettet +3}
@ klasse nacht | pinto44 l kniet +lampe | milka44 34 weit sitzt schlaf | du r kniet barhaupt muede
> Die ganze Nacht schießen sie um den Friedhof, fünfhundert Schritte weiter. Dann bringen sie die nächsten herein, und wieder die nächsten. Du hältst die Lampe, du hältst Beine fest, du holst Wasser. Um drei Uhr sagt Dr. Pinto zu dir „Schere“ und nicht mehr „Herr Flieger“.
> Gegen fünf kommen deutsche Flugzeuge, und dann hört man Motoren auf der Straße im Norden. Die Partisanen ziehen ab. Alles, was man heben kann, kommt auf Ochsenkarren und Tragen, denn sie wissen, was mit einem Spital geschieht, das dableibt.
komesar44: Der Flieger trägt.
pinto44: Der Flieger entscheidet das selbst. Ich habe zwei Bewacher und elf Tragen. Heute bewacht hier niemand jemanden.
> Die deutschen Verwundeten lassen sie da, mit einem Eimer Wasser zwischen den Betten[hier.haus_matz ? . Matz liegt am nächsten dran und sieht dich an. | .]
?? An der Hintertür steht eine Trage, an der vorn noch einer fehlt. Was tust du?
? Du nimmst die Trage. {drvar_getragen, gerettet +1} -> tragen
? Du bleibst bei den Deutschen, bis eure Leute da sind. {drvar_matz} -> warten
:tragen
@ wald | milka44 l geht | pinto44 34 weit geht +koffer | du r geht barhaupt muede
> Es geht bergauf, vier Tage lang, nur nachts und in den Morgenstunden. Der Mann auf deiner Trage wiegt am ersten Tag sechzig Kilo und am vierten hundert. Wenn Flugzeuge kommen, legt ihr euch unter die Bäume, du neben die, die auf diese Flugzeuge schießen würden, wenn sie Patronen hätten.
> Danach bist du Gefangener, in einem Wald, in einer Hütte mit einem Dach aus Farn. Man gibt dir so viel zu essen wie allen anderen, also wenig.
{dann vergeht 1944-07-06, gefangen = 0}
@ dorf | komesar44 l | offizier 34 weit | du r barhaupt mantel muede
> Im Juli führt man dich mit verbundenen Augen an eine Straße südlich von Zagreb. Dort liegt ein Dorf, in dem beide Seiten nicht schießen, weil sie sich da gegenseitig die Gefangenen verkaufen. Du bist einen Bataillonskommandeur wert, oder jedenfalls ein Drittel davon.
komesar44: Von der Doktorin. Sie sagt, Sie haben schon Schlimmeres getragen.
> Es ist eine Schere. Auf der Klinge steht: Wien, Garnisongasse.
{dann akte +1, ruf_grund +1}
> Bei euch wirst du zwei Tage lang gefragt, was du dort gesehen hast. Bäume, sagst du.
-> druck
:warten
@ klasse +schutt | matz44 l liegt muede barhaupt | such44 34 weit zorn | du r barhaupt muede
{wenn hier.haus_matz}> Bis Mittag seid ihr allein, sechs Männer und ein Eimer. Matz fragt alle zehn Minuten, ob jemand kommt, und du sagst alle zehn Minuten ja. Um Viertel vor eins stimmt es.
{wenn !hier.haus_matz}> Bis Mittag seid ihr allein, fünf Männer und ein Eimer. Einer fragt alle zehn Minuten, ob jemand kommt, und du sagst alle zehn Minuten ja. Um Viertel vor eins stimmt es.
> Hinter den Panzergrenadieren kommt der mit dem Foto. Er hat seit gestern früh nicht geschlafen, und er sieht zuerst auf die leeren Betten und dann auf dich.
such44: Hier haben gestern Banditen gelegen. Wo sind sie? Und warum leben Sie noch?
@ klasse +schutt | kolbe44 l verband muede | such44 34 weit zorn | du r barhaupt muede
> Kolbe lehnt an der Tür, einen Arm in der Schlinge. Von seinen neun Mann sind drei übrig.
kolbe44: Den habe ich hierher befohlen. Zu den Verwundeten. Haben Sie sonst noch Fragen?
{dann drvar_kolbe, akte +1, ruf_truppe +1}
> Der mit dem Foto hat keine. Draußen fragst du Kolbe, warum. Er denkt lange nach. „Diesen Befehl hätte ich verstanden“, sagt er.
-> druck
:mit
{dann drvar_mit, nerven +3, orden +1}
{wenn hier.haus_matz}{dann gerettet +1}
@ friedhof nacht | kolbe44 l kniet +gewehr | such44 34 weit | du r kniet barhaupt angst
> Auf dem Friedhof liegt ihr hinter den Grabsteinen, die Lebenden und die anderen. Es kommen vier Angriffe. Beim letzten, um halb vier, sind sie schon über der Mauer. Vom Schulhaus sieht man nur ein Fenster, darin brennt die ganze Nacht Licht, und niemand schießt darauf, von keiner Seite.
@ friedhof | such44 l +umschlag | kolbe44 34 weit verband | du r barhaupt muede
> Am Mittag des 26. Mai kommt eine deutsche Kolonne durch. Tito ist seit gestern Vormittag fort. Gefunden haben sie eine Uniform von ihm, neu, beim Schneider. Von denen, die gestern früh gelandet sind, stehen noch etwa zweihundert.
> Du gehst zum Schulhaus. Die Betten der Partisanen sind leer und glatt gestrichen. Im Flur liegen die deutschen Verwundeten, frisch verbunden, zwischen sich einen Eimer Wasser.
{wenn hier.haus_matz}matz44: Sie hat gesagt, ich soll das Bein hochlegen und Ihnen ausrichten, dass Sie die Tür nicht zugemacht haben.
{wenn hier.pinto_gedeckt}> Der mit dem Foto kommt am Nachmittag und sucht eine Frau Doktor Pichler. Er fragt im ganzen Ort nach ihr. Niemand hat den Namen je gehört, und man sieht, dass das zum ersten Mal die Wahrheit ist.
{wenn hier.pinto_stumm}> Der mit dem Foto kommt am Nachmittag wieder. Auf seinem Zettel ist ein Name unterstrichen. Gegen Abend ist dahinter ein Haken. Du fragst nicht, was der Haken heißt, und er sagt es nicht.
-> druck
:getroffen
{dann drvar_weg, nerven +4, schuld +2}
@ ruinen | milka44 l kniet angst | kolbe44 34 weit ruft | du r kniet barhaupt muede
> Man kann einem Haus nicht ansehen, wer aus dem Fenster schießt. Das ist kein Vorwurf an die, die geworfen haben. Es ist nur der Grund.
> Du gräbst mit Milka, mit einem Bettbrett als Schaufel, bis Kolbe dich am Kragen nimmt und zum Friedhof zieht. Als du dich umdrehst, gräbt sie weiter. Neben ihr kniet eine Frau mit hochgekrempelten Ärmeln. Der Waschkessel steht ganz allein mitten in der Wiese und dampft.
-> druck
:verwundet
{dann verwundet +1, nerven +2}
@ friedhof | kolbe44 l | matz44 34 weit sitzt barhaupt | du r liegt verband muede
> Wie du auf den Friedhof gekommen bist, kann dir hinterher keiner genau sagen. Kolbe meint, eine Frau mit hochgekrempelten Ärmeln habe dich auf einer Tür bis ans Gartentor gezogen und auf Deutsch gerufen: „Den hier, und zwar bald!“
> Mit dem kleinen Flugzeug, das Tito hätte abholen sollen, bringen sie am Abend Verwundete heraus. Auf dem Platz, der für ihn gedacht war, liegst du.
:druck
{wenn (hier.pinto_gedeckt | hier.pinto_stumm) & !hier.drvar_weg}{dann folge milka47 1947-02..1948-06}
{wenn hier.pinto_gedeckt | hier.drvar_blieb}{dann folge pinto50 1950-02..1952}
= druck
# Was davon stimmt
> Am 25. Mai 1944 landeten bei Drvar 654 Mann des SS-Fallschirmjägerbataillons 500, gut die Hälfte davon in vierunddreißig Lastenseglern. Sie gingen mit einem Foto von Haus zu Haus und misshandelten Einwohner, um zu erfahren, wo Tito war. Er entkam am Vormittag. Am Abend wurden die Angreifer auf dem Friedhof eingeschlossen, am nächsten Mittag kam Entsatz. Etwa zweihundert waren da noch einsatzfähig. Wie viele Einwohner an diesem Tag getötet wurden, haben wir nicht zuverlässig gefunden.
> In Drvar gab es ein Spital der Partisanen; was am 25. Mai darin geschah, ist uns nicht bekannt. Viele Ärzte der Partisanen in Bosnien waren Juden. Zagreb hatte sie 1941 zum Kampf gegen die Syphilis dorthin geschickt, und viele von ihnen gingen später in die Wälder. In der Gegend von Pisarovina bei Zagreb tauschten beide Seiten 1944 Gefangene aus. Dr. Pinto, Milka, Matz, Kolbe, das Schulhaus und Hannes' Segler sind erfunden.
` },
{ id: 'zweihundert', ort: 'Südlich von Korsun', art: 'fest', zeit: '1944-02-11', bei: 'bao44', wenn: 'held = hannes', t: `
# Zweihundert Schritte
@ front mondlos schnee | panzer 78 74 s90 | rotarmist l +gewehr | brodskaja44 32 weit | du r barhaupt mantel
> Februar 1944. Südlich von Korsun sind sechs deutsche Divisionen eingeschlossen, fast sechzigtausend Mann. Vor drei Tagen ist ein sowjetischer Offizier mit einer weißen Fahne hinübergegangen und hat ihnen die Übergabe angeboten. Er ist mit einem Nein zurückgekommen. Gestern hat ein gefangener deutscher General ins Mikrofon gesprochen. Auch darauf kam nichts.
> Heute Nacht ist dein Abschnitt dran: zweihundert Schritte Schlamm zwischen zwei Gräben. Es taut. Am Plattenspieler im Lautsprecherwagen ist die Feder kaputt, und es gibt noch zwei Platten.
gluschko44: Eins ist Tango. Eins ist Rede. Bei Tango sie schießen nicht.
@ front mondlos | brodskaja44 l nah +buch | du r nah mantel barhaupt
> Den Wagen führt Oberleutnant Brodskaja. Vor dem Krieg hat sie an der Universität in Kiew über Heine gelehrt. Sie verbessert deine Texte, und sie fängt bei den Kommas an.
brodskaja44: „Euch geschieht nichts.“ Das streichen Sie. Im September einundvierzig hing in Kiew ein Plakat, alle Juden der Stadt, Montag, acht Uhr, mit warmer Kleidung. Meine Mutter hat gedacht, es geht zu einem Zug. Meine Schwester hat ihr den Koffer getragen. Versprechen Sie denen da drüben nur, was Sie selbst tragen können.
{wenn !kiew_reihe}-> stimme
> An diesem Montag bist du über Kiew geflogen. Du hast die Reihe gesehen, die nach Nordwesten hinausging, mit Koffern und Kinderwagen. Du weißt es noch, als wäre es heute früh gewesen.
?? Brodskaja radiert schon im nächsten Satz. Sagst du es ihr?
? „Ich war an dem Tag darüber. Ich habe sie gehen sehen.“ {brodskaja_gesagt, nerven +2, schuld -1}
?> Sie hört auf zu radieren. „Ein brauner Koffer“, sagt sie. „Mit einem Gürtel darum.“ Du sagst, dass es sehr viele Koffer waren. Sie nickt und beugt sich wieder über das Blatt, aber sie schreibt nichts mehr. Nach einer Stunde sagt sie: „Von oben. So hat es mir noch keiner erzählt.“
? Nichts. {brodskaja_stumm, schuld +2}
?> Sie gibt dir das Blatt zurück. Es sind elf Kommas dazugekommen. Du liest den Text dreimal, ohne ein Wort davon zu behalten.
:stimme
@ graben mondlos | gluschko44 l +lampe | du mr ruft barhaupt mantel
> Um halb zwei sprichst du. Hier spricht Hannes Wieland, Flieger, geboren in Treptow. Du sagst, wie die Front steht. Du sagst nicht, dass ihnen nichts geschieht. Dann ist es sehr still, und dann ruft drüben jemand, eine junge Stimme.
@ graben mondlos | priebe44 l nah ruft | landser 34 weit
priebe44: Bist du der Hannes, der den Fokker auf den Rücken gelegt hat?
> Johannisthal, vor dem ersten Krieg. Du hättest ihn nur über den Platz rollen sollen. Davon wissen auf der Welt vielleicht noch fünf Leute.
held: Wer fragt das?
priebe44: Priebe! Mein Vater hat ihn wieder umgedreht! … Komm herüber und sag uns das ins Gesicht! Allein, ohne Waffe! Ich sag dir, wo die Minen liegen!
@ front mondlos | brodskaja44 l nah | gluschko44 34 weit +stock | du r nah mantel barhaupt
brodskaja44: Der Letzte, der hinübergegangen ist, liegt noch draußen. Das hier kann Ihnen niemand befehlen, Wieland. Ich auch nicht.
> Gluschko hat schon ein Laken vom Feldbett gezogen und bindet es an einen Besenstiel.
?? Drüben warten sie. Was tust du?
? Die Fahne nehmen und hinübergehen. {zweihundert} -> geh
? Hierbleiben und weiterreden. Mehr als reden kannst du nicht versprechen. {weg_nein, schuld +1} -> nein
:nein
> Priebe ruft noch zweimal deinen Namen, dann ruft er nicht mehr.
@ front mondlos | landser ml hebt barhaupt angst | rotarmist l | du r
> Gegen Morgen kommt einer allein herüber, die Hände oben, neunzehn Jahre alt, ohne Schuhe. Zwei sind mit ihm losgegangen. Er hat einen Brief dabei, von einem Arzt an eine Frau in Husum. „Priebe hat gesagt, einer muss ja zuerst gehen“, sagt er. „Dann ist er zuerst gegangen.“
{dann gerettet +1, nerven +2}
-> druck
:geh
! weg44
:heim
@ keller +tisch | gluschko44 l +kanne | priebe44 32 sitzt muede | landser 46 weit sitzt verband | du r nah barhaupt muede
{dann gerettet +3, nerven +1}
> Um vier sitzt ihr im Keller hinter dem Lautsprecherwagen, und Gluschko schneidet Brot. Er schneidet es dick. Priebe sieht aus wie sein Vater, nur dünner. Seine Hände hören erst nach einer Stunde auf zu zittern.
{wenn weg_krohn}> Krohn isst nicht. Er teilt seine Scheibe in sechs Streifen und wickelt fünf davon in Zeitungspapier. Dann macht er mit dem Messer einen Strich in den Stiefelschaft. „Eins“, sagt er.
{wenn weg_schoen}> Die Jungen essen alles auf einmal auf. Dann fragt der jüngste, ob es morgen auch so viel gibt. Gluschko sieht dich an, und du siehst in deinen Becher.
{wenn weg_zettel}> Einer legt den nassen Passierschein vor jeden hin, der hereinkommt, auch vor die Katze.
{wenn weg_himbeere}> Der Posten kommt herein, zeigt auf dich und sagt „Malina“, und die Russen lachen, bis sie husten. So heißt du von da an.
{wenn !weg_alle}> Einen Becher hat Gluschko zu viel hingestellt. Keiner nimmt ihn weg.
{wenn weg_ostap_da}> Priebe sagt, dass Ostap am Drahtverhau stehen geblieben ist, die Schaufel in der Hand, und euch nachgesehen hat, bis die Platte aus war.
{wenn weg_ostap_tot}> Das Soldbuch von Otto Stapf ist zum zweiten Mal leer.
{wenn !weg_ostap}-> druck
@ keller +tisch | brodskaja44 l nah sitzt +buch | ostap44 34 weit | du r nah barhaupt
> Brodskaja schreibt die Namen auf. Ostap macht alles richtig: Stapf, Otto, Obergefreiter, Glogau an der Oder. Sie hebt den Kopf. Sie hat acht Jahre lang Studenten aus der ganzen Ukraine das deutsche R beigebracht, und sie hört, woher er kommt, beinahe auf das Dorf genau.
brodskaja44: Woher kennen Sie den Obergefreiten Stapf, Wieland?
> Ein Ukrainer in deutscher Jacke, der auf diese Seite kommt, ist ein Verräter. Dafür gibt es ein Gericht, das keine zehn Minuten braucht.
?? Sie hat den Stift noch in der Hand. Was sagst du?
? „Aus Glogau.“ {stapf_luege, luegen +1}
?> Sie schreibt: Glogau. Hinter den Namen macht sie einen Punkt, an eine Stelle, an die kein Punkt gehört. „Sie lügen schlecht“, sagt sie. „Das hat Ihnen offenbar niemand beigebracht. Bei uns lernen es die Kinder.“ Ostap hat den Punkt gesehen.
? „Er hat die Minen gelegt. Und er hat uns hindurchgebracht.“ {stapf_wahr, nerven +2}
?> Sie legt den Stift hin und fragt ihn etwas auf Ukrainisch, einen einzigen Satz: wo er im September einundvierzig war. Denn am Rand der Schlucht bei Kiew standen auch Ukrainer in deutschem Dienst. „Uman“, sagt er. „In der Grube.“ Das war die Lehmgrube, in der fünfzigtausend Gefangene unter freiem Himmel saßen. Sie sieht ihn so lange an, dass Gluschko aufhört zu kauen. Dann schreibt sie: Stapf, Otto. „Reden Sie möglichst wenig, Obergefreiter“, sagt sie.
-> druck
:allein
@ graben mondlos | brodskaja44 l nah | gluschko44 34 weit | du r nah barhaupt muede
{dann nerven +4, schuld +2}
> Gluschko lässt die Platte laufen, bis es hell wird, immer wieder dieselbe Seite. Falls einer sich nur verlaufen hat. Um sechs liegt Nebel über dem Feld, und als er aufgeht, sieht man die Stapfen. Deine kommen hier an. Die anderen nicht.
brodskaja44: Sie sind losgegangen, weil Sie da waren. Das ist nicht Ihre Schuld.
> Sie überlegt einen Augenblick.
brodskaja44: Doch. Aber es ist die bessere von zwei Sorten.
-> druck
:verwundet
@ lazarett | landser l liegt verband | du r liegt verband muede
{dann nerven +3}
{wenn !weg_brief}> Du bist nie drüben angekommen. Wer dich hereingeholt hat, sagt man dir erst nach drei Tagen: Priebe ist mit einem Handtuch in der Luft auf das Feld gelaufen, und hinter ihm ein Arzt. Sie haben dich bis an den russischen Draht geschleift. Der Arzt ist wieder zurückgegangen. Er hatte noch zwölf im Keller.
{wenn weg_brief}> Das Maschinengewehr hat dich vor allen anderen erwischt, denn du warst vorn. Priebe[weg_ostap ? und der, der jetzt Otto Stapf heißt, haben | hat] dich das letzte Stück an den Mantelschößen gezogen, in deinen eigenen Stapfen, nur rückwärts.
> In der Schulter und im Bein, sagt die Ärztin. Es wird wieder. Sie hat aus dem Laken Verbandstreifen gemacht, denn das war das sauberste Stück Stoff im ganzen Dorf.
{wenn weg_ostap}> Zwei Betten weiter liegt ein Obergefreiter mit Fieber und redet im Schlaf. Du sagst der Schwester, das sei Schlesisch.
:druck
{wenn weg_brief}{dann folge husum46 1946-09..1948-11}
{wenn weg_priebe}{dann folge priebe49 1950-01-10..1950-06}
{wenn weg_ostap}{dann folge stapf50 1950-02..1951-10}
= druck
# Was davon stimmt
> Vom 24. Januar an waren zwei deutsche Korps westlich von Tscherkassy eingeschlossen. Anfang Februar forderten sowjetische Parlamentäre sie unter weißer Fahne zur Übergabe auf, die Führung lehnte ab. Kriegsgefangene vom Nationalkomitee „Freies Deutschland“ und vom Bund Deutscher Offiziere kamen an die Front, am 10. Februar auch die Generäle von Seydlitz, von Daniels und Korfes. Lautsprecherwagen, Flugblätter und Passierscheine sind belegt. In der Nacht zum 17. Februar brach der Kessel nach Westen aus. Etwa 1.450 Verwundete, die nicht gehen konnten, blieben in Schanderowka, mit Ärzten und Sanitätern, die freiwillig bei ihnen blieben. Was aus ihnen wurde, haben wir nicht sicher herausfinden können.
> Im Kessel waren mehrere tausend sowjetische „Hilfswillige“ in deutschem Dienst, oft Gefangene, die sonst verhungert wären. In der Lehmgrube von Uman waren im August 1941 rund fünfzigtausend Gefangene eingesperrt. In der Schlucht Babyn Jar bei Kiew ermordeten Deutsche mit Hilfe ukrainischer Polizisten am 29. und 30. September 1941 mehr als dreiunddreißigtausend Juden.
> Erfunden sind Priebe, Krohn, Doktor Ohlsen, Ostap, Brodskaja, Gluschko, sein Tango und dein Weg über das Feld.
` },
{ id: 'willi_lautsprecher', art: 'fest', zeit: '1944-02-12..1944-11', bei: 'bao44', wenn: '!war.zweihundert', t: `
@ front nacht | landser ml hebt barhaupt angst | rotarmist l | du r
> Du stehst mit einem Lautsprecher vor den deutschen Gräben und sagst ihnen, dass der Krieg verloren ist. Eine Stimme von drüben fragt, ob du der Hannes seist, der den Fokker auf den Rücken gelegt habe. Dann kommt lange nichts. Dann kommt einer herüber, die Hände oben, neunzehn Jahre alt, mit einem Brief von einem, der sich nicht getraut hat.
?? Hinter ihm bewegt sich noch etwas im Graben. Was tust du?
? Dem Jungen entgegengehen und ihn an der Hand nehmen. {gerettet +1, ruf_grund +1}
?> Seine Hand ist kalt und voller Lehm. Er fragt, ob er jetzt gefangen ist. Ja, sagst du, und das sei die gute Nachricht.
? Weitersprechen, bis der Strom ausgeht. Vielleicht kommt noch einer. {gerettet +2, nerven +2}
?> Gegen Morgen kommt noch einer, ohne Schuhe. Dann schießt jemand auf den Lautsprecher.
` },
{ id: 'brot', art: 'fest', zeit: '1943-08..1944-11', bei: 'kz44', held: 'alle', t: `
@ lager | haeftling l reicht muede | du r
> Ein Mann aus dem Nachbarblock teilt sein Brot mit dir, genau in der Mitte. Er hat eine Schnur zum Abmessen. Er war Uhrmacher in Łódź.
?? Niemand hier teilt sonst. Was gibst du ihm dafür?
? Deinen Namen. Hier haben alle nur Nummern. {brot_geteilt, ruf_truppe +1}
?> Er spricht ihn zweimal nach, sehr vorsichtig. Dann sagt er dir seinen. Ihr benutzt sie nur, wenn niemand in der Nähe ist.
? Beim nächsten Mal das größere Stück. {brot_geteilt, nerven -1}
?> Er misst nach und schüttelt den Kopf. Genau in der Mitte, zeigt er dir an der Schnur, sonst gilt es nicht.
` },
{ id: 'zoo43', ort: 'Berlin', art: 'folge', zeit: '1943-11-24..1943-12-20', wenn: 'war.schildkroete37 & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Das Reptilienhaus
@ ruinen brand | menge 60 60 s50 | landser 24 weit | du r
> Ende November 1943. Zwei Nächte lang haben sie die Stadt bombardiert, und der Zoo lag mittendrin. Auf dem Kurfürstendamm sind Krokodile gesehen worden, sagt einer an der Haltestelle. Ein anderer sagt, das sage man nach jedem Zoo.
@ ruinen schnee | luedecke43 l nah muede | du r
> Vom Aquarium steht noch die Treppe. Zwischen den Scherben geht ein alter Mann mit einer Schubkarre und sammelt Steine ein, einen nach dem anderen. Auf dem Kopf hat er etwas, das einmal ein Hut war und jetzt eine Scheibe ist.
{wenn luedecke_gesagt}> Es ist Lüdecke. Er hat anderthalb Jahre gesessen und sieht dich lange an. Er weiß, wessen Name in der Urteilsbegründung steht. Er hat sie abschreiben müssen.
{wenn luedecke_gesagt}luedecke43: Sie suchen Sultanine, oder? Mich ja wohl nicht.
{wenn luedecke_offen}> Es ist Lüdecke. Vier Monate Plötzensee haben ihn zwanzig Kilo gekostet, und er hat sie nie wieder zugenommen.
{wenn luedecke_offen}luedecke43: Sie haben nicht zugehört damals. Das war anständig gemeint, glaube ich. Kommen Sie.
{wenn luedecke_gedeckt}> Es ist Lüdecke. Er setzt den Hut ab, um dich zu begrüßen, und dann schnell wieder auf, weil es schneit.
{wenn luedecke_gedeckt}luedecke43: Der Herr Kapitän! Der Direktor hat es übrigens wirklich am Magen. Kommen Sie, sie wird sich freuen. Man sieht es ihr nur nicht an.
@ keller | schildkroete 46 92 s90 | luedecke43 l nah +lampe | du r
> Im Heizungskeller sitzt Sultanine neben einem Kanonenofen und schläft. Über ihr sind drei Stockwerke eingestürzt. Auf dem Panzer hat sie einen weißen Kratzer. Lüdecke hat sie allein hier heruntergebracht, mit einem Brett, einem Seil und Mohrrüben. Es hat elf Stunden gedauert. Der Angriff nur eine halbe.
luedecke43: Neunzehn Kilo Grünzeug braucht sie im Winter jeden Tag. Ich kriege Karten für einen Mann.
?? Er sagt es nicht, um zu betteln. Er rechnet nur. Was tust du?
? Bei der Truppe Kohl besorgen, einen Lastwagen voll. {sultanine_kohl, akte +1, nerven -1}
?> Auf dem Lieferschein steht „Tarnmaterial“. Lüdecke stapelt die Köpfe an der Wand bis unter die Decke. Sultanine macht ein Auge auf, das linke, und du meinst, dass sie dich erkennt.
? Ihm deine Lebensmittelkarten geben. {sultanine_karten, geld -1}
?> Er steckt sie in das Futter vom Hut. „Die Leberwurst behalten Sie aber“, sagt er. „Sie wissen ja.“
? Ihm sagen, dass Menschen auch hungern. {schuld +1}
?> „Ja“, sagt er. „Die können aber weglaufen.“ Dann legt er Kohlen nach. Beim Hinausgehen denkst du darüber nach, wer von euch eigentlich weglaufen kann.
= druck
# Was davon stimmt
> In den Nächten um den 22. November 1943 wurden große Teile des Berliner Zoos zerstört, auch das Aquarium. Von rund viertausend Tieren lebten nach der Schlacht um Berlin noch 91. Sultanine und Lüdecke sind erfunden.
` },
{ id: 'lene_keller', ort: 'Berlin', zeit: '1943-08..1944-12', bei: 'berlin rv wild stab44', held: 'alle', wenn: 'lene.da & held != lene', gew: 1.4, t: `
@ stube nacht | lene ml nachthemd | bett 78 84 s120
> Lene hört die Sirene nicht. Darum schläft sie mit einer Schnur um das Handgelenk. Die Schnur läuft durch das Schlüsselloch in das Treppenhaus und ein Stockwerk tiefer, zu Herrn Kalinke. Er ist seit dem Ersten Weltkrieg blind, und er hört alles. Wenn Alarm ist, zieht er dreimal.
@ strasse nacht brand | glut 50 24 s70 | feuerwehr44 l hinten | du r
> Heute Nacht hat er gezogen. Dann ist die Schnur gerissen, denn sie brennt. Du stehst unten auf der Straße und zählst die Fenster ab. Drittes von links, dritter Stock. Dahinter bewegt sich ein Licht.
! schnur
:raus
@ strasse nacht rauch | glut 74 20 s60 | lene ml mantel | du r
> Jemand tippt dir auf die Schulter. Sie steht hinter dir, schwarz im Gesicht, eine Laterne in der Hand. Sie ist nicht durch die Haustür gekommen, sondern aus der Haustür von nebenan.
lene: Worauf wartest du?
{wenn schnur_blind}@ strasse nacht rauch | kalinke43 ml +stock | lene m nah | du r
{wenn schnur_blind}kalinke43: Ist es noch da? Unser Haus? Nein, sagen Sie nichts. Man hört es ja.
{wenn schnur_allein}> Sie sieht die Leute durch, die nach ihr aus dem Keller kommen, einen nach dem anderen. Herr Kalinke ist nicht dabei. Sie hat den Rest der Schnur noch um das Handgelenk.
{wenn schnur_kinder}> Zwei Kinder in Decken gehen vorbei. Das kleinere winkt ihr zu, mit der ganzen Hand, wie man jemandem winkt, der nichts hört.
{wenn schnur_olena}noetzel43: Die Ostarbeiterin ist mit durchgekommen. Das haben Sie gesehen, ja? Ich habe das nicht genehmigt.
{wenn schnur_olena}> Olena sitzt auf dem Bordstein und hält die Hacke fest. Bis es hell wird, traut sich keiner, sie ihr abzunehmen.
{wenn schnur_hand}> Der Luftschutzwart kommt als Letzter. Er sieht auf seine rechte Hand, als gehörte sie ihm nicht.
{wenn schnur_selbst}> Ihre Hände bluten durch die Handschuhe. Als du sie nehmen willst, zieht sie sie weg. Sie braucht sie zum Reden.
{wenn schnur_blind}{dann folge kalinke51 1950..1954}
{wenn schnur_olena | schnur_hand}{dann folge noetzel46 1946-03..1948}
{dann dresden_hamburg_lene ~lene, lene.bez +2, nerven +1}
-> nachwort
:oben
@ strasse nacht brand | glut 46 28 s110 | feuerwehr44 l zeigt | du r
> Das Licht hinter dem Fenster bewegt sich nicht mehr. Es steht jetzt still, in der Höhe, in der ein Nachttisch steht. Der Mann von der Feuerwehr sagt, die Leiter sei in Schöneberg.
?? Sie ist da oben, und sie wartet darauf, dass jemand kommt. Was tust du?
? Hinauflaufen. {dresden_hamburg_lene ~lene, lene.bez +3, lene.schuld +2, nerven +1} -> hoch
? Auf die Feuerwehr warten. {schuld +2, stirbt lene Luftangriff, nerven +2} -> warten
:hoch
@ stube nacht rauch | glut 8 50 s60 | lene ml mantel | du r
> Sie sitzt angezogen auf dem Bett, die Schnur in der Hand. Sie hat gewusst, dass jemand kommt. Sie hat nur nicht gewusst, dass du es bist.
-> nachwort
:warten
> Die Feuerwehr kommt um fünf. Da steht das Haus nicht mehr.
-> nachwort
:keller
@ keller nacht +schutt | noetzel43 l liegt | lene ml sitzt | du r nah +lampe
> Du weißt, dass es im Keller von nebenan eine dünne Stelle gibt, weil in jedem Haus der Straße eine ist. Zu dritt schlagt ihr sie von außen ein, ein Feuerwehrmann, ein Junge mit Helm und du. Dahinter ist es dunkel. Dann greift eine Hand durch das Loch und hält deinen Ärmel fest.
> Lene hat auf dem Boden gelegen, das Gesicht an der Wand, da kam noch Luft durch die Fugen. Die beiden Alten von der hintersten Bank wachen nicht mehr auf.
{wenn schnur_kinder}> Die Kinder leben. Sie lagen oben im Bett, da, wo sie sie hingelegt hat.
{dann dresden_hamburg_lene ~lene, lene.bez +2, lene.schuld +1, nerven +2}
{wenn schnur_blind}{dann folge kalinke51 1950..1954}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Wo Häuser aneinanderstanden, gab es im Luftschutzkeller einen Durchbruch zum Nachbarn, nur dünn zugemauert, damit man ihn im Ernstfall einschlagen konnte. Eine Kerze auf dem Türrahmen zeigte, ob noch genug Luft da war; drei Kerzen in drei Höhen sind unsere Vereinfachung. Zwangsarbeitern aus der Sowjetunion verbot eine Ordnung vom September 1942 den Schutzraum.
> Das Haus, Herr Kalinke, der Luftschutzwart, Olena und diese Nacht sind erfunden. Rund 15.000 gehörlose Menschen wurden zwischen 1933 und 1945 zwangsweise unfruchtbar gemacht, viele hatte die eigene Schule gemeldet.
` },
{ id: 'schutzbrief', art: 'fest', zeit: '1943-12-23', held: 'alle', bei: 'versteck', t: `
# Ohne Ton
@ scheune nacht +tisch | achim43 l | du r mantel +kerze
> Unter den Dielen der Laube ist ein Loch, und darin wohnt seit August ein Junge. Achim ist dreizehn. Sein Vater hat ihn mit einem Rucksack und einer Mundharmonika bis an den Zaun gebracht, ist umgekehrt und wurde zwei Straßen weiter angehalten. Mehr weiß Achim nicht, und er fragt auch nicht.
> Er spielt jeden Tag eine Stunde. Er bläst nur nicht hinein. Nebenan wohnt Frau Krause, eine alte Frau, die euch nie gegrüßt hat, und auf dem Weg geht Mahnke, der in dieser Kolonie den Obmann macht.
achim43: Heute ist das dritte Licht. Da haben wir immer gesungen.
> Es gibt eine Kerze. Die nächste Nacht gehört ihm. Du stehst darin nur am Fenster.
! harmonika44
:ganz
-> morgen
:halb
-> morgen
:still
-> morgen
:klopft
-> morgen
:morgen
@ dorf | du mr nah mantel haelt +kanne
{wenn hier.harmonika_kreide}> Bei Tageslicht siehst du das Kreuz an der Tür. Mahnke zeichnet so die Lauben an, die sich nach den Feiertagen einer ansehen soll. Er sitzt jetzt beim Frühstück, und das Frühstück dauert an Heiligabend länger.
{wenn hier.harmonika_choral | hier.harmonika_fenster}> Nach den Feiertagen will Mahnke einen Schein sehen, auf dem steht, dass du ausgebombt bist. Das sind vier Tage. Es gibt Leute, die für ein Pfund Butter solche Scheine schreiben. Du hast kein Pfund Butter.
{wenn hier.harmonika_krause | hier.harmonika_fenster}> Am Zaun steht eine Kanne Suppe, in ein Tuch gewickelt. Darin stecken zwei Löffel, ein großer und ein kleiner. Frau Krause ist nirgends zu sehen. Sie weiß also nicht nur, dass hier jemand ist, sie weiß auch, wie viele.
{wenn !hier.harmonika_krause & !hier.harmonika_fenster}> Am Zaun steht eine Kanne Suppe, in ein Tuch gewickelt. Ein Löffel steckt darin. Frau Krause ist nirgends zu sehen. Vielleicht stellt sie an Heiligabend jedem etwas hin. Vielleicht hat sie bei der letzten Bombe den Feuerschein gesehen und dahinter, am Spalt, dein Gesicht.
achim43: Ist das gut oder schlecht?
?? Jemand weiß von euch. Was machst du mit der Kanne?
? Die Suppe essen und hierbleiben. {harmonika_bleibt, gerettet +1, ruf_grund +1} -> bleibt
? Achim noch heute woanders hinbringen. {harmonika_fort, gerettet +1, nerven +1} -> fort
? Die Kanne leer zurückstellen und etwas hineinlegen. {harmonika_dank, gerettet +1, nerven -1} -> dank
:bleibt
@ scheune nacht | achim43 l | du r sitzt mantel
> Ihr esst zu zweit aus der Kanne, bis der Boden kommt. Es ist Erbsensuppe, und unten liegt ein Stück Speck, das keiner von euch allein essen will.
{wenn hier.harmonika_kreide}> Das Kreuz wischst du mit dem Ärmel ab. Am nächsten Morgen ist es wieder da, und du wischst es wieder ab. Beim dritten Mal kommt es nicht mehr. An Mahnkes Zaun hat jemand einen Zettel gesteckt, in alter, steiler Schrift: Das da drüben ist Familie. Krause.
{wenn hier.harmonika_choral | hier.harmonika_fenster}> Mahnke kommt am 28. Dezember nicht. An seinem Zaun steckt ein Zettel, in alter, steiler Schrift: Das da drüben ist Familie, ausgebombt in Köpenick. Krause. Du hast bis dahin nicht gewusst, dass ihr verwandt seid.
> Von da an steht jeden Freitag eine Kanne am Zaun. Geredet wird darüber nicht.
-> nachwort
:fort
@ strasse | achim43 m geht | du mr geht mantel
> Du bringst ihn noch am Vormittag durch die halbe Stadt, zu einer Buchbinderin in Moabit, die eine Kammer hinter dem Papierlager hat. Heiligabend ist gut dafür, alle tragen Pakete und keiner sieht hoch. Im Zug legt er die Mundharmonika an die Lippen, ohne zu blasen, und eine Frau gegenüber sagt: Spiel doch, Junge.
> Er schüttelt den Kopf. Die Kanne stellst du abends allein zurück. Am nächsten Freitag steht wieder eine da, mit einem Löffel.
-> nachwort
:dank
@ dorf abend | krause43 l haelt +kanne | du mr weit mantel
> Hineinlegen kann man nicht viel. Achim nimmt das vierte Stück der Kerze, das, mit dem man die anderen anzündet, und wickelt es in das Tuch. Als es dunkel wird, holt Frau Krause die Kanne. Sie macht das Tuch auf, sieht es lange an und steckt es ein.
> Am Abend steht hinter ihrer Verdunkelung ein Licht. Man sieht es nur, wenn man weiß, wo der Spalt ist. Am nächsten Freitag steht wieder eine Kanne am Zaun. Geredet wird darüber nicht.
-> nachwort
:nachwort
{dann folge harmonika46 1946-12-20..1949-12}
= druck
# Was davon stimmt
> „Maos Zur“ ist das Lied zu den Lichtern von Chanukka. Seine bekannteste Melodie war im 15. Jahrhundert ein deutsches Volkslied. Luther machte daraus einen seiner ersten Choräle, „Nun freut euch, lieben Christen g’mein“, und die Juden in Deutschland sangen darauf ihr Lied. Seitdem gehört sie beiden. Die Griffe in dieser Nacht sind die einer gewöhnlichen Mundharmonika in C.
> 1943 fiel das dritte Licht auf den 23. Dezember. Kurz nach Mitternacht starteten in England 379 Bomber nach Berlin.
> In Berlin tauchten mehrere Tausend Juden unter, um den Deportationen zu entgehen. Die meisten wurden verraten oder gefasst, etwa 1.700 erlebten dort das Ende des Krieges. Einer von ihnen war Hans Rosenthal, den später jeder aus dem Fernsehen kannte. Er lebte ab März 1943 in einer Laube in Lichtenberg, versorgt von drei Frauen, und konnte nur nachts hinaus, wenn Fliegeralarm war. Achim, Frau Krause, Mahnke und die Laube in Britz sind erfunden.
` },
{ id: 'gasse', art: 'fest', zeit: '1944-08-24..1944-09-10', bei: 'aeu', held: 'alle', t: `
@ strasse | frau ml sitzt traurig | poilu l +schere zorn schieber | ami 72 weit helm | du r
> Paris feiert. In einer Seitenstraße scheren sie einer Frau den Kopf, weil sie einen Deutschen geliebt hat. Sie sagt etwas, immer wieder. Ein amerikanischer Sergeant fragt dich, ob du das übersetzen kannst.
?? Es hören zwanzig Leute zu. Was tust du?
? Es übersetzen: „Sie sagt, er hieß Karl und hatte Heimweh.“ {ruf_truppe +1}
?> Einen Augenblick lang ist es still. Der Sergeant schiebt die Leute auseinander und setzt der Frau seinen Helm auf.
? Dem Mann mit der Schere die Hand auf den Arm legen. {gerettet +1, nerven +1}
?> Er ist so überrascht, dass er aufhört. Sie hat noch auf einer Seite Haare, und sie läuft.
` },
{ id: 'billard', art: 'fest', zeit: '1944-07-21..1944-07-30', bei: 'abh', t: `
@ salon | offizier l salut barhaupt | offizier ml +glas barhaupt | du r
> Seit dem Anschlag auf Hitler grüßt die eine Hälfte des Hauses mit dem Hitlergruß und die andere mit Guten Morgen. Ein Oberst will wissen, zu welchem Tisch du dich setzt.
?? Es ist Frühstück, und alle sehen zu. Zu welchem setzt du dich?
? Zu denen, die Guten Morgen sagen. {ruf_grund +1, ruf_partei -2}
?> Sie rücken zusammen, und einer schiebt dir die Marmelade hin. Am anderen Tisch schreibt jemand deinen Namen in ein Heft, für nach dem Krieg.
? Zu keinem. Du frühstückst im Stehen. {nerven +1}
?> Der Tee ist lauwarm, und beide Tische reden über dich.
` },
{ id: 'nadel', art: 'fest', zeit: '1944-09-08', bei: 'abh', t: `
# Der Mann im Keller
@ salon abend | offizier l sitzt +glas barhaupt | offizier ml barhaupt | du r
> Um Viertel vor sieben klirren die Gläser im Schrank. Erst kommt ein Knall, und als er schon vorbei ist, ein Rauschen vom Himmel. Alle sehen zur Decke. Nur zwei Herren am Billardtisch sehen einander an, und einer lächelt.
> Unter diesem Zimmer liegt ein Keller, in dem du nie gewesen bist. Dort sitzt ein Mann mit einem Kopfhörer. Er kennt deine Stimme, deinen Husten und das Fenster, das du nachts offen lässt. Du hast ihn nie gesehen.
> Die nächsten Seiten gehören ihm. Du kommst darin nur als Stimme vor.
! nadel44
:beide
-> morgen
:kaunas
-> morgen
:rakete
-> morgen
:nichts
-> morgen
:morgen
{dann vergeht 1944-11-30}
@ salon +tisch | kessenich44 l lacht | du r muede
> Du hast in dieser Nacht nicht geschlafen, denn du bist der Hauptmann aus Zimmer 7. Dein neuer Nachbar hat gut geschlafen. Er heißt Kessenich. Gestern Abend hat er dir von Kowno erzählt, von fünf Zügen mit Juden aus Deutschland, und von einem alten Herrn, der auf dem Bahnsteig wissen wollte, ob es im Lager eine Schule gibt. Jetzt köpft er ein Ei.
{wenn hier.nadel_tuer}> Den Morgentee hat heute ein Sergeant gebracht, den hier keiner kennt. Er trug keine Schürze, und er hat Kessenich so lange angesehen, dass der Tee überlief.
kessenich44: Was ich Ihnen da gestern erzählt habe, Wieland. Das bleibt unter uns, ja?
?? Er hält dir das Salz hin. Was antwortest du ihm?
? „Nein.“ {nadel_nein, schuld -1, ruf_grund +1}
?> Er lacht, weil er es für einen Witz hält. Dann isst er weiter, aber langsamer. Von da an redet er mit dir nur noch über das Wetter, und wenn du ins Zimmer kommst, dreht er sich zur Wand.
? „Unter uns sind noch ein paar Herren mehr“, und zur Lampe hinaufsehen. {nadel_lampe, nerven -1}
?> Er sieht auch hinauf. Das Ei bleibt stehen. „Ach was“, sagt er. An diesem Tag hustet er zum ersten Mal, und nachts hörst du, wie er unter dem Bett nach einem Draht sucht.
? Das Salz nehmen. {nadel_salz, schuld +1, nerven +1}
?> Du nimmst es und sagst danke. Es ist gutes Salz. Er erzählt dir an dem Tisch noch viel, bis Weihnachten, meistens von seinen Kindern.
{wenn hier.nadel_rakete}> Am 11. Dezember bombardiert die Royal Air Force den Bahnhof von Leiden, über den die Raketen kommen. In den Straßen daneben sterben vierundfünfzig Niederländer. Die Raketen kommen eine Weile seltener und dann wieder öfter. Im Haus erfährt das niemand, und im Keller auch nicht.
{wenn !hier.nadel_rakete}> In London schlagen weiter Raketen ein, jeden Tag. Ob es eine weniger geworden wäre, kann keiner sagen. Der Mann im Keller denkt trotzdem darüber nach.
{dann folge stimme50 1949-04..1952}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In Trent Park und zwei anderen Häusern hörte der britische Geheimdienst die Gespräche deutscher Gefangener ab. Im Keller saßen vor allem Flüchtlinge aus Deutschland und Österreich, die meisten von ihnen Juden. Sie steckten sich an einem Schaltbrett in die Zimmer ein, und wenn es sich lohnte, senkten sie mit einem Hebel die Nadel auf eine Platte. Abschriften über Verbrechen bekamen eine besondere Kennzeichnung und wurden aufgehoben. Reden durften die Zuhörer darüber jahrzehntelang nicht. Freigegeben wurden die Protokolle 1996.
> Die erste V2 auf London fiel am 8. September 1944 in Chiswick, die Regierung sprach zunächst von Gasleitungen. In New Cross tötete eine Rakete am 25. November 168 Menschen. Bei dem Angriff auf den Bahnhof von Leiden starben am 11. Dezember 54 Menschen.
> Fünf Züge mit Juden aus Berlin, München, Frankfurt, Wien und Breslau kamen im November 1941 nach Kaunas, auf Deutsch Kowno. Ein Lager gab es für sie nicht. Am 25. und 29. November ermordete ein Kommando der SS im Neunten Fort alle 4.934 Menschen, darunter den Breslauer Lehrer und Historiker Willy Cohn mit seiner Familie. Arnold, Hollis, Kessenich und alle Gespräche in diesem Haus sind erfunden.
` },
{ id: 'rueckzug', art: 'fest', zeit: '1944-06-29', bei: 'ost44', t: `
@ bach rauch | paproth44 l | storch 62 64 s120 boden steht | du r leder schiff
> Vor einer Woche hat die Rote Armee angegriffen, auf siebenhundert Kilometern. Die Front, an der ihr drei Jahre lang gestanden habt, gibt es nicht mehr. Alles, was von ihr übrig ist, will über die Beresina, und dafür gibt es drei Brücken.
> Weil du einen Storch fliegen kannst, bist du heute Briefträger. In der Meldetasche ist ein versiegelter Befehl für ein Sprengkommando. Du sollst ihn abwerfen, bei einer Holzbrücke unterhalb von Borissow. Der Major sagt, es eile.
paproth44: Steht drin, was ich denke?
> Es steht drin, was er denkt.
! bruecke44
:not
:gefangen
:bruch
@ land | paproth44 l | du r leder barhaupt verband
{dann verwundet +1, nerven +2}
> Zu Fuß braucht ihr zwei Stunden bis zum Fluss. Als ihr ankommt, liegt die Brücke im Wasser. Runge hat nicht auf einen Befehl gewartet. Er hat gewartet, bis er nicht mehr warten konnte, und dann hat er die Augen zugemacht.
-> gericht
:heim
{wenn hier.br_sofort}{dann schuld +3, nerven +2, folge runge46 1946-05..1951}
{wenn hier.br_bauern}{dann gerettet +2, nerven +1, akte +1, folge runge46 1946-05..1951}
{wenn hier.br_gewartet}{dann gerettet +1, nerven +2, akte +1, folge runge46 1946-05..1951}
{wenn hier.br_zuspaet | hier.br_daneben}{dann nerven +2, akte +2, ruf_grund +1, folge runge46 1946-05..1951}
{wenn hier.br_gelogen}{dann gerettet +2, luegen +1, akte +2, ruf_grund +2, folge runge46 1946-05..1951}
@ bach abend rauch | explosion 52 50 s70 | paproth44 l muede | du r leder schiff
{wenn hier.br_sofort}> Sechs Sanitätswagen, etwa dreihundert Mann und die Bauern. Paproth hat sie gezählt, obwohl ihn niemand gefragt hat. Auf der anderen Seite des Flusses hat jemand ein weißes Laken an eine Deichsel gebunden.
{wenn hier.br_bauern}> Die Sanitätswagen sind herüben. Die Bauern sind drüben geblieben. Eine halbe Stunde lang hat keiner auf sie geschossen, von keiner Seite. Sie sind mit ihren Kühen umgekehrt und nach Hause gegangen, in ein Dorf, das heute früh abgebrannt ist.
{wenn hier.br_gewartet}> Alle sind herüben, auch die Bauern. Man hat sie von der Brücke weg gleich weitergetrieben, nach Westen. In drei Wochen graben sie Stellungen in Ostpreußen. Eine Kuh ist übrig geblieben. Paproth hat sie an den Damm gebunden, und dann hat er sie wieder losgemacht.
{wenn hier.br_zuspaet | hier.br_daneben}> Am Abend fahren russische Panzer über eine deutsche Brücke. Man sieht ihre Lichter. Sie machen sich nicht die Mühe, sie auszuschalten.
{wenn hier.br_gelogen}> Runge hat gewartet, bis der Letzte drüben war, und dann noch fünf Minuten, für den, der sein Pferd gesucht hat. Danach hat er dich gefragt, wie man deinen Namen schreibt. Er wolle ihn sich merken, für den einen Fall oder für den anderen.
:gericht
@ scheune nacht | richter44 l +brief | paproth44 ml | du r leder barhaupt
> In der Nacht sitzt ein Kriegsrichter in einer Scheune und verhandelt auf einer Kiste. Er hat heute schon vier gehabt. Er will wissen, wann genau der Befehl übergeben worden ist. Paproth hat die Uhrzeit aufgeschrieben. Das gehört zu seinem Dienst.
{wenn hier.br_sofort}richter44: Sechzehn Uhr elf. Vorbildlich. Ich werde Sie als Beispiel nehmen, Herr Hauptmann. Ich habe hier nämlich einen Feldwebel, dem war das zu schnell.
{wenn !hier.br_sofort}richter44: Der Befehl war um sechzehn Uhr zehn am Fluss. Gesprengt wurde viel später, oder gar nicht. Ich brauche einen, der das zu verantworten hat. Es war ein Feldwebel Runge.
?? In einer Ecke sitzt Runge auf einem Strohballen, ohne Koppel. Er sieht nicht herüber. Was sagst du?
? „Der Feldwebel hat getan, was ich ihm gesagt habe.“ {gerettet +1, akte +2, ruf_grund +2, ruf_truppe +2, runge_frei}
?> Der Richter schreibt es auf und braucht dafür lange, denn er hat keine Lust auf einen Hauptmann. Bis er fertig ist, schießt es im Osten so nahe, dass der Kerzenständer umfällt. „Vertagt“, sagt er. Runge hebt sein Koppel auf und geht hinaus, ohne ein Wort. Draußen übergibt er sich.
? Nichts. {schuld +3, nerven +1, runge_weg}
?> Es ist still. Paproth sieht dich an, dann sein Heft. Er reißt die Seite mit der Uhrzeit heraus, isst sie auf und sagt, er habe sich geirrt, seine Uhr gehe falsch. Der Richter lässt Runge trotzdem hinausführen. Zu einer Strafkompanie, sagt er. Das sei heute das Mildeste.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Im Juni 1944 zerschlug die Rote Armee in Belarus die Heeresgruppe Mitte. In fünf Wochen verlor die Wehrmacht dort etwa 400.000 Mann, mehr als in Stalingrad. Auf dem Rückzug wurden Dörfer, Mühlen und Brunnen zerstört und die Bewohner nach Westen getrieben. „Verbrannte Erde“ hieß der Befehl. Deutsche Kriegsgerichte verhängten im ganzen Krieg rund 30.000 Todesurteile.
> Diese Brücke, Runge, Paproth, der Richter und die Kolonne sind erfunden. An den wirklichen Brücken der Beresina stauten sich in diesen Tagen Zehntausende.
` },
{ id: 'kleiner_stern', art: 'fest', zeit: '1944-04-20', bei: 'bao44', wenn: 'nina.lebt', t: `
@ stube nacht +tisch | nina l +glas | du r muede
{wenn nina.kennt}> Nina Sorokina steht auf einmal in der Tür der Bauernstube, in der ihr auf den Lautsprecherwagen wartet. Sie hat die linke Hand verbunden. Du hast sie seit [war.nina42 ? der Küche im Lager | Lipezk] nicht gesehen.
{wenn !nina.kennt}> In der Bauernstube, in der ihr auf den Lautsprecherwagen wartet, sitzt eine Fliegerin mit einer verbundenen Hand. Sie heißt Nina Sorokina, spricht Deutsch und hat seit einer Stunde nichts gesagt.
> Über den Lautsprecher sollst du heute sagen, dass es für die Deutschen drüben besser ist, aufzuhören. Du hast dir Gründe aufgeschrieben. Sie nimmt dir den Zettel aus der Hand und liest ihn.
nina: Zahlen. Kessel. Kohlsuppe. … Sagen Sie denen etwas anderes. Ich erzähle es Ihnen, und Sie suchen sich aus, was davon auf Deutsch geht.
> Bei Polozk, hinter der deutschen Front, hat es ein Kinderheim gegeben. Die Deutschen brauchten Blut für ihre Lazarette. Die Kinder waren gesund. Mehr sagt sie dazu nicht. Partisanen haben das ganze Heim im Winter bei Nacht herausgeholt, hundertfünfzig Kinder. Danach mussten sie fort, über die Front, mit Flugzeugen, die auf einem zugefrorenen See landeten. Es war April.
! stern44
:not
:gefangen
:bruch
:heim
@ stube nacht +tisch | nina l muede | du r
{dann nina.bez +1, stern_erzaehlt}
{wenn hier.st_heim}nina: Acht habe ich hinuntergehoben. [hier.st_zwei ? Und dann noch zwei. | Zwei hatte ich dagelassen, für die nächste Maschine.] Dann hat mich der Wart am Ärmel gezogen.
{wenn !hier.st_heim}nina: Ich bin nicht bis zu unserem Platz gekommen. Schnee, ein Wald, dann unsere Laternen. Alle haben gelebt. Schura hat gezählt, bis man ihr den Mund zugehalten hat. Und dann haben wir es gesehen, am Himmel.
nina: Alexander Mamkin. Wir haben ihn Sascha genannt. Die Deutschen haben ihn über der Front angezündet. Die Kabine hat gebrannt, seine Stiefel haben gebrannt. Er hatte zehn Kinder hinten, die Erzieherin und zwei Verwundete. Man springt dann. Man darf dann springen.
> Sie dreht das Glas auf dem Tisch, immer um eine Vierteldrehung.
nina: Er ist nicht gesprungen. Er hat sie auf einen See gesetzt, auf unserer Seite. Er ist ausgestiegen und hat gefragt: „Leben die Kinder?“ Dann ist er umgefallen. Alle haben gelebt. Er noch sechs Tage.
{wenn hier.st_rest}nina: Petja und Lida waren bei ihm drin. Ich hatte gesagt: mit der nächsten. … Sie haben mir erzählt, er hat ihnen beim Einsteigen Zucker gegeben.
?? Draußen lässt jemand den Motor vom Lautsprecherwagen warmlaufen. Sie gibt dir deinen Zettel zurück. Was sagst du heute Nacht den Deutschen?
? Die Geschichte, so wie sie sie erzählt hat. {ruf_grund +1, ruf_truppe +1, nerven +1, stern_gesagt, folge schura54 1952-05..1955}
?> Es dauert vier Minuten. Niemand schießt. Am Ende ist es drüben so still, dass du denkst, sie seien abgezogen. Dann ruft einer: „Lüge!“ Eine Weile später ruft ein anderer: „Halt's Maul, Schulze.“
? Die Zahlen. Über die Kinder sagst du nichts. {nerven +1, nina.bez -1, folge schura54 1952-05..1955}
?> „Warum nicht?“, fragt sie danach. Weil sie es drüben nicht glauben würden, sagst du. „Nein“, sagt sie. „Weil sie es glauben würden.“
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Das Kinderheim Nr. 1 aus Polozk lebte unter deutscher Besatzung in einem Dorf bei der Stadt. Überlebende und sowjetische Berichte sagen, die Kinder hätten Blut für verwundete Deutsche geben sollen. Im Februar 1944 holten Partisanen das ganze Heim in ihr Gebiet. Von Ende März an flogen Transportflieger die Kinder vom Eis des Sees Wetschelje aus. Die Aktion hieß „Swjosdotschka“, Sternchen.
> In der Nacht zum 11. April 1944 wurde die R-5 von Alexander Mamkin über der Front in Brand geschossen. Er landete sie mit brennenden Beinen auf einem See hinter der Front. Zehn Kinder, ihre Erzieherin und zwei Partisanen lebten. Er starb am 17. April. Nina, Schura, Petja und Lida sind erfunden.
` },
{ id: 'egon_haft', art: 'still', zeit: '1944-08..1944-11', chance: .7, held: 'alle', wenn: 'egon.lebt & !egon.weg & wahr.egon = verschwoerung & (bei.haft | held != hannes)', dann: 'stirbt egon hingerichtet' },
{ id: 'kind_flak', ort: 'Berlin', zeit: '1943-07..1944-12', held: 'alle', wenn: 'kind2.lebt & held != kind2 & kind2.alter >= 15 & !untergetaucht', t: `
@ kueche nacht +tisch | kind2 ml schlaf | du r
> $kind2 kommt für eine Nacht nach Hause, riecht nach Öl und schläft im Sitzen. [kind2.mann ? Er bedient | Sie bedient] einen Scheinwerfer. Man sucht damit nach Leuten, die so alt sind wie [kind2.mann ? er | sie].
?? Um fünf geht der Zug zurück. Was kannst du tun?
? Die Küchenuhr zurückstellen, damit der Schlaf eine Stunde länger dauert. {kind2.bez +2}
?> $kind2 merkt es an der Kirchturmuhr und sagt nichts. Der Zug hat ohnehin zwei Stunden Verspätung.
? Einen Arzt suchen, der eine Krankheit bescheinigt. {kind2.bez +1, akte +1}
?> Der dritte findet eine Blinddarmreizung. Sie hält zwei Wochen.
` },
{ id: 'brand44', ort: 'Rechlin', art: 'folge', zeit: '1944-01..1944-05', wenn: 'he177_unterschrift & held = hannes & !bei.haft & !bei.fern', t: `
@ buero +schreibtisch | vater44 l nah mantel barhaupt +brief | du r
> Ein Mann im Sonntagsmantel, Tischler aus Celle, hat zwei Tage gebraucht, um bis zu dir vorgelassen zu werden. Auf der Fahrt hat er einen Umschlag auf den Knien gehalten, und jetzt will er ihn nicht loslassen.
vater44: Mein Sohn war Bordfunker auf der He 177. Man hat uns geschrieben: Feindeinwirkung. Sein Kamerad hat uns geschrieben, sie seien noch über dem eigenen Platz gewesen.
> Aus dem Umschlag kommt ein Durchschlag, die Kopie einer Kopie. Der Kamerad muss ihn gestohlen haben. „Dauerleistung zehn Minuten. Ohne Beanstandung.“ Darunter steht deine Unterschrift. Man kann sie gut lesen.
vater44: Ich mache Treppen. Unter jede schreibe ich meinen Namen, unten, wo es keiner sieht. Wenn eine bricht, weiß man, zu wem man gehen muss. Darum bin ich gekommen.
?? Er ist nicht laut geworden. Er wartet. Was sagst du ihm?
? „Sie hat gebrannt. Ich habe es gewusst.“ {brand_gesagt, akte +1, nerven +2, schuld -1}
?> Er faltet das Blatt zusammen, an den alten Kanten. „Das wollte ich hören“, sagt er. „Seine Mutter glaubt, er hätte etwas falsch gemacht.“ An der Tür gibt er dir die Hand. Du hättest lieber gehabt, er hätte es nicht getan.
? „Als ich sie flog, hat sie gehalten.“ {luegen +1, schuld +2}
?> „Zehn Minuten“, sagt er. „Ja. Steht ja da.“ Er sieht sich in deinem Büro um, als suche er etwas, und fährt dann mit der Hand am Türrahmen entlang. „Fichte“, sagt er. „Schlecht verleimt.“
` },
] });
})();

(() => {
'use strict';
/* Akt V: Splitter, 1919 bis 1923. Zehn Flüge, drei Einsätze zu Fuß und drei Handwerksspiele; je nach Station kommen andere davon vor.
   erbe: Wege für alle, die nach dem Tod von Hannes die Akte weiterführen (Lene, Partner, Kinder). */
K2.akt({ nr: 5, titel: 'Splitter', zeit: '1919-02..1923', frage: 'Wovon haben Sie gelebt?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1923-11-09': ['Ein Brot kostet heute hundertvierzig Milliarden Mark, und morgen kostet es mehr. In München haben Hitler und seine Leute in der Nacht die Regierung für abgesetzt erklärt. Mittags wollen sie durch die Stadt marschieren.', 'Was tust du an diesem Freitag?'],
},
fakten: {
  beute_post: 'Du hast der Mutter von Aske die letzte Seite aus seinem Notizbuch geschickt.', beute_offen: 'Du hast der Mutter von Aske geschrieben, dass du ihn abgeschossen hast. Sie hat geantwortet.',
  tiedens_besuch: 'Der Luftschiffer Tiedens war 1922 an dem Stein für die sechzehn Toten von Goole und danach bei dir in Berlin.', tiedens_ohne: 'Der Luftschiffer Tiedens hat dir 1922 vom Stein in Goole geschrieben, und du hast nicht geantwortet.',
  becher_brot: 'Du hast 1923 deinen silbernen Siegesbecher gegen zwei Brote getauscht.',
  dorf_gewarnt: 'Du hast 1919 im Baltikum nachts an die Türen eines Dorfes geklopft und Leute in den Wald geführt, bevor es brannte.', dorf_kuh: 'Du hast 1919 auch eine Kuh gerettet.', dorf_kind: 'Du hast 1919 einem Säugling Mohnsaft geben lassen, damit er nicht weint.', dorf_vorbei: 'Du bist 1919 an den Häusern eines Dorfes vorbeigegangen, das brennen sollte.', dorf_versucht: 'Du wolltest 1919 ein Dorf warnen und bist dabei erwischt worden.',
  dorf: 'Du warst dabei, als im Baltikum ein Dorf angezündet wurde.', dorf_gegangen: 'Du bist im Baltikum desertiert, als ein Dorf brennen sollte.', schmuggel: 'Du hast 1921 geschmuggelt.', kartoffeln: 'Du hast im Winter 1923 deine Kartoffeln mit Frau Kasulke geteilt.', kartoffeln_nein: 'Du hast im Winter 1923 Frau Kasulke vor der Tür stehen lassen.',
  willi_geholt: 'Du hast Willi 1919 aus einem umstellten Haus geholt.', willi_dach: 'Du bist 1919 mit Willi über die Dächer von Lichtenberg geflohen.', willi_abgefuehrt: 'Willi ist im März 1919 vor deinen Augen abgeführt worden. Du hattest versucht, ihn zu holen.',
  hundert_mutter: 'Du hast 1919 in Lichtenberg eine Frau mit ihrem Kind unter den Fenstern hindurch aus einem umstellten Haus gebracht.', erwin_geholt: 'Du hast 1919 in Lichtenberg einen Jungen namens Erwin vor dem Standrecht gerettet.', erwin_gefasst: 'Der Junge Erwin Lemke ist im März 1919 auf einem Dach in Lichtenberg hinter dir zurückgeblieben.', erwin_binde: 'Du hast Erwin 1919 seine rote Armbinde unter die Mütze geschoben, statt sie wegzuwerfen.', willi_gelassen: 'Du hast Willi 1919 in einem umstellten Haus gelassen.', spanisch: 'Du hast in Kolumbien Spanisch gelernt.', interview: 'Dora Lewin hat über dich geschrieben.',
  odeonsplatz: 'Du warst am 9. November 1923 am Odeonsplatz.', odeon_junge: 'Du hast am 9. November 1923 einen Jungen namens Toni aus dem Feuer gezogen.', odeon_polizist: 'Du hast am 9. November 1923 den Polizisten Alois Huber verbunden.', odeon_fahne: 'Du hast am 9. November 1923 einen Bäcker verbunden, der die Fahne der Putschisten getragen hat.', vorstrafe: 'Du bist wegen Schmuggels vorbestraft.', helm_gesehen: 'Du hast 1920 zum ersten Mal das Zeichen auf den Helmen gesehen.', russisch: 'Du hast in Moskau Russisch gelernt.', geige: 'Du hast ein Wohnzimmer voller Sachen, die andere 1923 verkaufen mussten.',
  post_zeitung: 'Du hast im Februar 1919 mitten im Streik Zeitungen über Wittenberg abgeworfen.', post_durch: 'Du bist im Februar 1919 mit der ersten Luftpost durch den Schnee geflogen.', post_gewartet: 'Du hast im Februar 1919 mit der Luftpost auf einem Feld gewartet, bis der Schnee vorbei war.',
  kopf_bombe: 'Du hast am 6. März 1919 eine Bombe auf die Frankfurter Allee geworfen.', kopf_tor: 'Deine Bombe hat am 6. März 1919 eine Sperre getroffen, hinter der hundert Menschen standen.', kopf_zettel: 'Du hast am 6. März 1919 die Leute hinter einer Barrikade gewarnt, mit einem Zettel um deinen Schraubenschlüssel.', kopf_mit: 'Du hast am 6. März 1919 über Berlin den Bombenhebel nicht gezogen und gesagt, er klemme.',
  dora_werkstatt: 'Dora Lewin hat 1920 aus der Luft fotografiert, wie dein Vater feilt.', dora_mauer: 'Dora Lewin hat 1920 mit dir die Friedhofsmauer von Lichtenberg fotografiert, an der im März 1919 Menschen erschossen wurden.', dora_brot: 'Dora Lewin hat 1920 mit dir die Brotschlange von oben fotografiert.',
  riga_kolonne: 'Du hast im Mai 1919 hinter Riga eine Straße beschossen, auf der auch Flüchtlinge gingen.', riga_gelassen: 'Du hast im Mai 1919 hinter Riga nicht auf die Straße geschossen, auf der auch Flüchtlinge gingen.',
  kaunas_geliefert: 'Du hast 1921 Gewehre nach Litauen geflogen und gewusst, dass es Gewehre sind.', kaunas_memel: 'Du hast 1921 vier Kisten Gewehre in die Memel geworfen.', kaunas_zurueck: 'Du hast 1921 vier Kisten Gewehre zurückgebracht.', kaunas_wache: 'Die litauische Grenzwache hat dich 1921 mit Gewehren an Bord erwischt.',
  fahrgaeste_durch: 'Du bist 1922 mit vier Fahrgästen durch ein Gewitter geflogen.', fahrgaeste_ruhig: 'Du hast 1922 vier Fahrgäste so ruhig geflogen, dass sie es kaum gemerkt haben.', fahrgaeste_elend: 'Bei dir haben 1922 alle vier Fahrgäste die Tüte gebraucht.',
  lohn_frueh: 'Du hast am 9. November 1923 den Lohn für ein ganzes Werk gebracht, bevor er verfiel.', lohn_spaet: 'Du hast am 9. November 1923 den Lohn für ein ganzes Werk gebracht, als er schon verfallen war.',
  fluss_geholt: 'Du hast auf dem Magdalena einen Käfersammler von einer Sandbank geholt.', fluss_post: 'Du hast auf dem Magdalena einem Mann den Postsack zugeworfen, und er hat damit ein Krokodil vertrieben.', fluss_vorbei: 'Du bist auf dem Magdalena an einem Mann vorbeigeflogen, der um Hilfe winkte.',
  flugtag_gestoppt: 'Du hast 1922 die Kunstfliegerin Resi Thaler heruntergewinkt, bevor ihr die Fläche brach.', flugtag_absturz: 'Du hast 1922 gesehen, dass an Resi Thalers Maschine ein Draht gerissen war. Sie ist abgestürzt.', flugtag_leine: 'Du bist 1922 unter einer Wimpelleine hindurchgeflogen.', flugtag_mehl: 'Du hast 1922 vor Publikum einen Mehlsack genau in den Kreis geworfen.',
  kufen_serum: 'Du hast im Februar 1923 Serum in ein eingeschneites russisches Dorf geflogen. Fünf Kinder hatten Diphtherie.', kufen_kalt: 'Dir ist im Februar 1923 in einem russischen Dorf der Motor eingefroren.',
  komm_nichts: 'Die Kommission hat 1921 in eurer Werkstatt nichts gefunden, obwohl alles da war.', komm_teile: 'Die Kommission hat 1921 in eurer Werkstatt verbotene Flugzeugteile gefunden.',
  orgel_gut: 'Du hast 1922 mit deinem Vater und Lene eine Orgel gestimmt. Sie klang rein.', orgel_schief: 'Du hast 1922 mit deinem Vater und Lene eine Orgel gestimmt. Nicht jede Pfeife stimmte danach.',
  bill_kasulke: 'Du hast Frau Kasulke 1923 ihre zweihundert Mark in Kohlen und Kartoffeln zurückgezahlt, nach dem alten Wert.', bill_papier: 'Du hast Frau Kasulke 1923 ihre zweihundert Mark in Papier zurückgezahlt, als sie nichts mehr wert waren.', bill_offen: 'Du bist Frau Kasulke 1923 zweihundert Mark schuldig geblieben.',
  bill_witwe: 'Du hast 1923 einer Näherin die Maschine umsonst gerichtet.', bill_klavier: 'Du hast 1923 eine Orgel repariert und dafür ein Klavier bekommen.', bill_dollar: 'Bei euch wurden 1923 verbotene Dollars gefunden.', peeters_ja: 'Du hast dem Belgier Peeters 1940 gesagt, wo ihr 1921 den Motor versteckt hattet.', mantel_geld: 'In deinem Wintermantel ist ein Futter aus Tausendmarkscheinen.',
  resi_wieder: 'Resi Thaler hat dir die Hälfte des Drahtes geschenkt, der sie 1922 fast umgebracht hätte.', kaefer: 'In Bogotá steckt ein Käfer im Museum, der nach dir heißt.', ei: 'Ein Arzt im Lager war eines der fünf Kinder, denen du 1923 das Serum gebracht hast.', schluessel_heim: 'Dein Schraubenschlüssel aus der Frankfurter Allee ist zu deinem Vater zurückgekommen.',
},
einsaetze: {
  post19: { modul: 'flug', n: 'Post nach Weimar', art: 'Flug', wahl: ['Einsteigen. Zwei Säcke, ein Bündel, immer den Gleisen nach.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Jemand knotet die Säcke mit Hosenträgern fest …', probe: { stn: 'post' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag am 26. Februar 1919, wenn er zur Luftpost gegangen ist.', meldet: 'post_zeitung post_durch post_gewartet', raffer: [
    { g: 4, aus: 'heim', w: 'post_zeitung, post_durch', zahl: {}, t: 'Kein Zug fährt, kein Schlot raucht. Über Wittenberg wirfst du das Zeitungsbündel ab, und ein Junge fängt es auf der Wiese. Dann kommt der Schnee wie eine Wand. Irgendwo darin stehen neun Schlote, hundert Meter hoch. Du siehst sie, als du sie riechst. In Weimar ist es fast Mittag.' },
    { g: 2, aus: 'spaet', w: 'post_zeitung, post_gewartet', zahl: {}, t: 'Kein Zug fährt, kein Schlot raucht. Über Wittenberg wirfst du das Zeitungsbündel ab. Dann kommt der Schnee wie eine Wand. Du landest auf einem Acker, sitzt eine Stunde unter der Fläche und isst Rübensirup mit einem Bauern. In Weimar ist es Abend, als du ankommst.' },
    { g: 0.6, aus: 'not', w: 'post_durch', zahl: {}, t: 'Im Schnee verlierst du die Gleise. Als der Motor zu stottern beginnt, nimmst du das erste Feld, das weit genug ist.' },
    { g: 0.3, aus: 'bruch', w: '', zahl: {}, t: 'Im Schnee siehst du das Feld, die Hecke aber erst danach.' } ] },
  koepfe: { modul: 'flug', n: 'Kopfzahlen', art: 'Flug', wahl: ['Einsteigen und zählen.', 'Den Mittag nur erzählen lassen.'], laedt: 'Der Hauptmann spitzt seinen Bleistift …', probe: { stn: 'poli' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 6. März 1919, wenn er zu den Fliegern der Polizei gegangen ist.', meldet: 'kopf_bombe kopf_tor kopf_zettel kopf_mit', raffer: [
    { g: 2, aus: 'heim', w: 'kopf_mit', zahl: {}, t: 'Du kreist über der Frankfurter Allee, und der Hauptmann zählt. Vor einer umgestürzten Straßenbahn soll der Zug der Arbeiter stehen bleiben, und unter deinen Flächen hängen zwei Bomben. Der Hebel klemmt, sagst du. Er schreibt es auf, und deinen Namen daneben.' },
    { g: 1.5, aus: 'heim', w: 'kopf_zettel', zahl: {}, t: 'Du kreist über der Frankfurter Allee, und der Hauptmann zählt. Hinter einer umgestürzten Straßenbahn stehen hundert Mann. Unter deinen Flächen hängen zwei Bomben. Du wickelst einen Zettel um deinen Schraubenschlüssel und wirfst den. Von oben siehst du, wie einer ihn aufhebt und wie sie anfangen zu laufen.' },
    { g: 1.2, aus: 'heim', w: 'kopf_bombe, kopf_tor', zahl: {}, t: 'Du kreist über der Frankfurter Allee, und der Hauptmann zählt. Hinter einer umgestürzten Straßenbahn stehen hundert Mann. Er zeigt auf den Hebel. Du ziehst ihn. Wo eben noch Leute standen, ist ein heller Fleck auf dem Pflaster.' },
    { g: .7, aus: 'heim', w: 'kopf_bombe', zahl: {}, t: 'Du kreist über der Frankfurter Allee, und der Hauptmann zählt. Hinter einer umgestürzten Straßenbahn stehen hundert Mann. Er zeigt auf den Hebel. Du ziehst ihn, eine halbe Sekunde zu spät. Sie schlägt in ein Dach. Da wohnt jemand, sagt der Hauptmann, schade.' },
    { g: .4, aus: 'not', w: '', zahl: {}, t: 'Aus einem Dachfenster schießt jemand auf euch, und er trifft den Kühler. Ihr kommt bis zu einem Rieselfeld.' },
    { g: 0.3, aus: 'bruch', w: '', zahl: {}, t: 'Aus einem Dachfenster schießt jemand auf euch. Du kommst bis zum Platz, aber nicht ganz auf ihn hinauf.' } ] },
  dora: { modul: 'flug', n: 'Vier Platten', art: 'Flug', wahl: ['Einsteigen und ihr Berlin zeigen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Sie bindet sich die Haube zu, falsch herum …', probe: { stn: 'werkst', r: { reporterin: 'dora' } },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag zwischen 1920 und 1922, wenn er in der Nähe von Berlin ist.', meldet: 'dora_werkstatt dora_mauer dora_brot', raffer: [
    { g: 2, aus: 'heim', w: 'dora_werkstatt, dora_mauer', zahl: {}, t: 'Vier Platten, eine halbe Stunde Benzin. Du zeigst ihr den Hof in Treptow, in dem dein Vater feilt und nicht hochsieht. Dann fragt sie nach der Friedhofsmauer in Lichtenberg. Davor liegen Blumen. Darin sind Löcher, in Brusthöhe. Noch einmal, sagt sie. Tiefer.' },
    { g: 2, aus: 'heim', w: 'dora_werkstatt, dora_brot', zahl: {}, t: 'Vier Platten, eine halbe Stunde Benzin. Du zeigst ihr den Hof in Treptow, in dem dein Vater feilt und nicht hochsieht. Dann eine Schlange vor einem Bäcker, um zwei Ecken herum. Die vorn stehen, stehen seit fünf, sagt sie. Sie stand gestern selbst dort.' },
    { g: 1.5, aus: 'heim', w: 'dora_mauer, dora_brot', zahl: {}, t: 'Vier Platten, eine halbe Stunde Benzin. Sie will die Friedhofsmauer in Lichtenberg sehen, mit den Löchern in Brusthöhe, und danach die Schlange vor einem Bäcker, um zwei Ecken herum. Vom Rest der Stadt fotografiert sie nur deinen Hinterkopf.' },
    { g: 0.5, aus: 'not', w: 'dora_mauer', zahl: {}, t: 'Sie sagt: noch einmal, tiefer. Du fliegst noch einmal, tiefer. Danach ist der Tank leer, und ihr steht auf einem Kartoffelfeld und lacht, sie zuerst.' },
    { g: 0.2, aus: 'bruch', w: '', zahl: {}, t: 'Beim Landen reißt ein Rad ab. Ihr Apparat ist heil, denn sie hat sich darum herumgelegt.' } ] },
  riga19: { modul: 'flug', n: 'Die Brücke', art: 'Flug', wahl: ['Einsteigen, mit Osse hinten am Gewehr.', 'Den Mittag nur erzählen lassen.'], laedt: 'Das Wellblech ist heiß von der Sonne …', probe: { stn: 'balt' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 22. Mai 1919, wenn er ins Baltikum gegangen ist. Riga fällt an diesem Tag in jedem Fall.', meldet: 'riga_kolonne riga_gelassen', raffer: [
    { g: 3, aus: 'heim', w: 'riga_gelassen', zahl: {}, t: 'Die Holzbrücke über die Düna steht noch. Ihr haltet die Gewehre am Ufer nieder, und unter euch läuft die Landeswehr hinüber. Dahinter ist die Landstraße voll. Osse sagt, das seien Rote. Du siehst einen Handwagen, Bettzeug und eine Frau mit einem Kind. Du sagst, das Gewehr klemmt.' },
    { g: 2.5, aus: 'heim', w: 'riga_kolonne', zahl: {}, t: 'Die Holzbrücke über die Düna steht noch. Ihr haltet die Gewehre am Ufer nieder, und unter euch läuft die Landeswehr hinüber. Dahinter ist die Landstraße voll. Osse sagt, das seien Rote, und du fliegst der Länge nach darüber. Ein Handwagen bleibt quer stehen. Daneben steht jemand, der nicht in den Graben gelaufen ist.' },
    { g: 0.5, aus: 'not', w: 'riga_gelassen', zahl: {}, t: 'Über der Brücke trifft euch das dritte Gewehr. Ihr landet auf einer Wiese bei den eigenen Leuten.' },
    { g: 0.3, aus: 'bruch', w: '', zahl: {wunde: 1}, t: 'Über der Brücke trifft euch das dritte Gewehr. Wellblech brennt nicht, sagt Osse, als ihr daneben im Gras liegt. Es verbiegt sich nur.' } ] },
  kaunas: { modul: 'flug', n: 'Ladung für Kaunas', art: 'Flug', wahl: ['Einsteigen, ohne Licht.', 'Die Nacht nur erzählen lassen.'], laedt: 'Vier Kisten, und der Schwanz hängt durch …', probe: { stn: 'osth', r: { kommissar: 'maass' } },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht 1921, wenn er knapp bei Kasse ist oder zu gut bei Kasse. Danach steht Kommissar Maaß an der Halle.', meldet: 'kaunas_geliefert kaunas_memel kaunas_zurueck kaunas_wache', raffer: [
    { g: 3, aus: 'heim', w: 'kaunas_geliefert', zahl: {}, t: 'Über der Grenze macht es hinter dir klonk. Eine Kiste ist aufgegangen, und darin liegen keine Nähmaschinen, sondern Gewehre. Drei Lampen brennen im Dreieck auf einer Wiese. Du landest. Keiner sagt etwas. Vier Kisten, vier Mal ein Ächzen, ein Umschlag.' },
    { g: 2, aus: 'heim', w: 'kaunas_memel', zahl: {}, t: 'Über der Grenze macht es hinter dir klonk. Eine Kiste ist aufgegangen, und darin liegen keine Nähmaschinen, sondern Gewehre. Über der Memel ziehst du den Riegel. Eins, zwei, drei, vier. Von oben hört man nicht einmal, wie es klatscht.' },
    { g: 1.5, aus: 'heim', w: 'kaunas_zurueck', zahl: {}, t: 'Über der Grenze macht es hinter dir klonk. Eine Kiste ist aufgegangen, und darin liegen keine Nähmaschinen, sondern Gewehre. Du drehst um. Soll er sie selbst hinübertragen, seine Nähmaschinen.' },
    { g: 1, aus: 'erwischt', w: 'kaunas_wache', zahl: {}, t: 'Drei Lampen im Dreieck, hat der Mann gesagt. Es sind zwei. Du siehst es, als die Räder schon rollen. Dahinter stehen Männer mit einem Reiter auf der Mütze.' },
    { g: 0.4, aus: 'not', w: '', zahl: {}, t: 'Der Motor verträgt hundertfünfzig Kilo zu viel nicht. Er setzt über einem Rübenfeld aus, zum Glück diesseits der Grenze.' },
    { g: 0.2, aus: 'bruch', w: '', zahl: {}, t: 'Mit so viel Last am Schwanz kommt das Ende der Wiese früher, als du gedacht hast.' } ] },
  fahrgaeste: { modul: 'flug', n: 'Vier Fahrgäste', art: 'Flug', wahl: ['Einsteigen. Hinten sitzen Leute.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Vier Tüten, vier Portionen Watte …', probe: { stn: 'junk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Juli 1922, wenn er bei Junkers Fahrgäste fliegt.', meldet: 'fahrgaeste_durch fahrgaeste_ruhig fahrgaeste_elend', raffer: [
    { g: 3, aus: 'heim', w: 'fahrgaeste_ruhig', zahl: {}, t: 'Über dem Fläming steht es schwarz, genau auf der Linie. Du fliegst außen herum. Der Kommerzienrat sieht auf die Uhr, der Dackel schläft, und Frau Schulze entdeckt den Müggelsee.' },
    { g: 2, aus: 'heim', w: 'fahrgaeste_durch, fahrgaeste_elend', zahl: {}, t: 'Über dem Fläming steht es schwarz, genau auf der Linie. Der Kommerzienrat hat um fünf einen Termin, also fliegst du hindurch. Danach fragt er nicht mehr nach der Uhr. Er fragt nach einer Bank zum Sitzen.' },
    { g: 0.5, aus: 'not', w: '', zahl: {}, t: 'Über dem Fläming schlägt der Hagel den Vergaser zu. Du setzt alle vier auf eine Wiese. Frau Schulze pflückt Kamille, bis der Mechaniker kommt.' },
    { g: 0.2, aus: 'bruch', w: 'fahrgaeste_elend', zahl: {}, t: 'Zu schräg, zu schnell, zu spät. Die Kabine hält. Das ist das Gute an Wellblech.' } ] },
  lohngeld: { modul: 'flug', n: 'Lohngeld', art: 'Flug', wahl: ['Einsteigen. Um zwei kommt der neue Kurs.', 'Den Mittag nur erzählen lassen.'], laedt: 'Neun Kisten, und die Farbe klebt noch …', probe: { stn: 'junk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 9. November 1923, wenn er bei Junkers ist und nicht nach München fährt.', meldet: 'lohn_frueh lohn_spaet', raffer: [
    { g: 3, aus: 'heim', w: 'lohn_frueh', zahl: {brote: 8000}, t: 'Neun Kisten voller Geld, und jede Minute ist es weniger wert. Über dem Fläming liegt die Wolke auf den Bäumen. Du fliegst darunter hindurch, dicht über den Wipfeln, und hinten schneit es Milliarden. Fünf Minuten vor dem neuen Kurs rollst du vor das Tor.' },
    { g: 2, aus: 'heim', w: 'lohn_spaet', zahl: {brote: 5000}, t: 'Neun Kisten voller Geld, und jede Minute ist es weniger wert. Über dem Fläming liegt die Wolke auf den Bäumen. Du fliegst im Norden herum. Als du vor das Tor rollst, hat der Bäcker gerade die Tafel gewischt.' },
    { g: 0.5, aus: 'not', w: 'lohn_spaet', zahl: {brote: 2000}, t: 'Im Nebel nimmst du die erste Lichtung. Der Kassierer hält einen Bauern mit Pferdewagen an und bietet ihm zwei Billionen. Der Bauer will lieber seine Schuhe.' },
    { g: 0.2, aus: 'bruch', w: 'lohn_spaet', zahl: {brote: 0}, t: 'Zwischen den Tannen war Platz für ein Flugzeug. Zwischen der letzten und der vorletzten nicht.' } ] },
  magdalena: { modul: 'flug', n: 'Río Magdalena', art: 'Flug', wahl: ['Einsteigen, den Fluss hinauf.', 'Den Morgen nur erzählen lassen.'], laedt: 'Der Mechaniker zählt die Schwimmer, es sind zwei …', probe: { stn: 'kol' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen zwischen 1920 und 1923, wenn er nach Kolumbien gegangen ist.', meldet: 'fluss_geholt fluss_post fluss_vorbei', raffer: [
    { g: 3, aus: 'heim', w: 'fluss_geholt', zahl: {}, t: 'Du setzt auf dem braunen Wasser auf, zwischen treibenden Stämmen, und stellst den Motor ab, damit er sich herantraut. Der Mann watet los. Etwas neben ihm watet auch. Ihr zieht ihn auf den Schwimmer, mitsamt seinem Buch.' },
    { g: 2, aus: 'heim', w: 'fluss_post', zahl: {}, t: 'Zu viel Holz im Wasser. Du fliegst tief über die Sandbank und wirfst ihm den Postsack zu, zwanzig Kilo Briefe. Er schwingt ihn wie einen Hammer. In Calamar schicken sie ein Boot.' },
    { g: 0.8, aus: 'heim', w: 'fluss_vorbei', zahl: {}, t: 'Zu viel Holz im Wasser, zu viel Post an Bord. Du wackelst mit den Flächen, damit er weiß, dass ihr ihn gesehen habt. In Calamar schicken sie ein Boot.' },
    { g: 0.4, aus: 'not', w: '', zahl: {}, t: 'Der Motor setzt aus. Ein Fluss ist eine lange Landebahn. Vier Stunden später schleppt euch ein Raddampfer ab, und der Kapitän spricht von Fracht.' },
    { g: 0.2, aus: 'bruch', w: '', zahl: {}, t: 'Einer der Stämme war länger, als er aussah.' } ] },
  flugtag: { modul: 'flug', n: 'Flugtag', art: 'Flug', wahl: ['Einsteigen. Zehntausend sehen zu.', 'Den Sonntag nur erzählen lassen.'], laedt: 'Die Kapelle stimmt, der Direktor auch, seine Stimme …', probe: { stn: 'zirk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Sonntag im August 1922, wenn er mit dem Flugzirkus zieht.', meldet: 'flugtag_gestoppt flugtag_absturz flugtag_leine flugtag_mehl', raffer: [
    { g: 3, aus: 'heim', w: 'flugtag_gestoppt, flugtag_mehl', zahl: {}, t: 'Vier Ballons, ein Mehlsack genau in den Kreis. Dann fliegst du neben Resi her und siehst den Draht, der flattert, wo keiner flattern dürfte. Daumen nach unten. Noch einmal, größer. Sie hört auf zu lachen und landet.' },
    { g: 1.5, aus: 'heim', w: 'flugtag_absturz, flugtag_leine', zahl: {}, t: 'Vier Ballons, einmal unter der Wimpelleine durch. Dann fliegst du neben Resi her und siehst den Draht, der flattert, wo keiner flattern dürfte. Du denkst, sie weiß es. Sie zieht hoch zum Looping, und oben faltet sich die Fläche zusammen wie ein Brief.' },
    { g: 0.4, aus: 'not', w: '', zahl: {}, t: 'Der dritte Ballon wickelt sich um deinen Vergaser. Die Menge hält es für einen Teil des Programms.' },
    { g: 0.2, aus: 'bruch', w: 'flugtag_leine', zahl: {}, t: 'Unter der Wimpelleine durch. Die Leine kommt mit.' } ] },
  kufen: { modul: 'flug', n: 'Auf Kufen', art: 'Flug', wahl: ['Einsteigen. Eine Ärztin, eine Kiste, einunddreißig Grad Kälte.', 'Den Tag nur erzählen lassen.'], laedt: 'Das Öl kommt vom Ofen und riecht nach Suppe …', probe: { stn: 'mosk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Februar 1923, wenn er für Junkers nach Moskau gegangen ist.', meldet: 'kufen_serum kufen_kalt', raffer: [
    { g: 3, aus: 'heim', w: 'kufen_serum', zahl: {}, t: 'Oben weiß, unten weiß, und der Höhenmesser ist eingefroren. Die Ärztin wirft Tannenzweige ab, damit du siehst, wo unten ist. Neben den Zweigen setzt du auf. Du lässt den Motor laufen, bis sie bei allen fünf Kindern war. Zum Abschied legt dir ein Alter ein Ei in den Schoß, noch warm.' },
    { g: 1.5, aus: 'bleibt', w: 'kufen_serum, kufen_kalt', zahl: {}, t: 'Oben weiß, unten weiß. Neben den Tannenzweigen setzt du auf. Du stellst den Motor ab, um zu tragen zu helfen, und danach dreht er sich nicht mehr, als hätte ihn jemand in Beton gegossen.' },
    { g: 0.5, aus: 'not', w: '', zahl: {}, t: 'Der Vergaser vereist über dem Wald. Du setzt auf einen zugefrorenen Fluss, und die Ärztin geht die letzten Werst zu Fuß, die Kiste unter dem Mantel.' },
    { g: 0.2, aus: 'bruch', w: '', zahl: {}, t: 'Weiß ist keine Farbe, in der man Entfernungen sieht.' } ] },
  kommission: { modul: 'flug', n: 'Die Kommission', art: 'Handwerk', wahl: ['Tragen helfen, immer einen Raum voraus.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Ein Wagen mit belgischem Wimpel biegt in den Hof …', probe: { stn: 'werkst' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Juni 1921, wenn er mit seinem Vater die Werkstatt hat oder in Berlin in der Fabrik arbeitet.', meldet: 'komm_nichts komm_teile', raffer: [
    { g: 2.5, aus: 'sauber', w: 'komm_nichts', zahl: { fund: 0 }, t: 'Er geht von der Halle ins Lager, vom Lager in den Keller, vom Keller in die Schmiede. Ihr geht immer einen Raum voraus, mit einem Motor zwischen euch. Zweimal bietet dein Vater ihm Kaffee an. Er nimmt beide Male Zucker.' },
    { g: 3, aus: 'halb', w: 'komm_teile', zahl: { fund: 2 }, t: 'Ihr tragt einen Motor zweimal im Kreis um ihn herum. Beim dritten Mal dreht er sich um und sieht zur falschen Tür. Zwei Kreidekreuze.' },
    { g: 1, aus: 'voll', w: 'komm_teile', zahl: { fund: 4 }, t: 'Ihr stellt alles in den Kohlenkeller, und dort geht er zuerst hin.' } ] },
  orgel: { modul: 'flug', n: 'Pfeifen aus Zink', art: 'Handwerk', wahl: ['Selbst stimmen. Man kann es hören, und man kann es sehen.', 'Den Abend auf der Empore nur erzählen lassen.'], laedt: 'Lene legt die Hand an die größte Pfeife …', probe: { stn: 'werkst' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Herbst 1922, wenn er mit seinem Vater die Werkstatt hat oder in Berlin in der Fabrik arbeitet.', meldet: 'orgel_gut orgel_schief', raffer: [
    { g: 3, aus: 'rein', w: 'orgel_gut', zahl: { schief: 0 }, t: 'Zwei Töne, die streiten, zittern. Du schiebst den Ring, und das Zittern wird langsamer, bis es atmet, und dann steht es still. Lene hat die Hand an der Pfeife und nickt jedes Mal ein wenig früher, als dein Vater es hört.' },
    { g: 1.5, aus: 'schief', w: 'orgel_schief', zahl: { schief: 1 }, t: 'Zwei Töne, die streiten, zittern. Bei der letzten Pfeife sind deine Hände müde, und das Zittern hört nicht ganz auf. Lene hebt einen Finger. Es wird dunkel, und morgen ist Erntedank.' } ] },
  billionen: { modul: 'flug', n: 'Billionen', art: 'Wirtschaft', wahl: ['Das Kassenbuch aufschlagen und selbst rechnen.', 'Das Jahr nur erzählen lassen.'], laedt: 'Dein Vater spitzt den Bleistift und schreibt eine Null …', probe: { stn: 'werkst', r: { nachbarin: 'kasulke' } },
    schluss: 'Im Leben von Hannes Wieland kommt dieses Buch im November 1923, wenn er mit seinem Vater die Werkstatt hat oder in Berlin in der Fabrik arbeitet.', meldet: 'bill_kasulke bill_papier bill_offen bill_witwe bill_klavier bill_dollar', raffer: [
    { g: 2, aus: 'satt', w: 'bill_kasulke, bill_witwe', zahl: { gold: 31 }, t: 'Acht Kunden zwischen Januar und November. Ihr nehmt Kartoffeln, Kohlen und Draht, und was an Geld kommt, ist vor zwölf wieder draußen. Frau Kasulke bekommt ihre zweihundert Mark in Kohlen, Zentner für Zentner.' },
    { g: 2, aus: 'knapp', w: 'bill_papier, bill_klavier', zahl: { gold: 15 }, t: 'Acht Kunden zwischen Januar und November. Der Fabrikant zahlt mit einem Scheck, und als die Bank ihn einlöst, reicht es für einen Hering. Der Pfarrer zahlt mit einem Klavier. Frau Kasulke bekommt ihre zweihundert Mark auf den Tisch. Eine Briefmarke kostet hundert Millionen.' },
    { g: 1.5, aus: 'knapp', w: 'bill_kasulke, bill_dollar', zahl: { gold: 11 }, t: 'Acht Kunden zwischen Januar und November. Einmal sind es sechs Dollar, und am selben Abend stehen zwei Herren in der Werkstatt und sehen in den Vergaser. Aber Frau Kasulke hat ihre Kohlen da schon im Keller.' },
    { g: 1.2, aus: 'pleite', w: 'bill_offen', zahl: { gold: 1 }, t: 'Acht Kunden zwischen Januar und November. Ihr nehmt Geld, weil es Geld ist, und legt es in die Kasse, weil man das so macht. Im Oktober passt es nicht mehr hinein. Im November braucht man es zum Anheizen.' } ] },
  hundert: { modul: 'boden', n: 'Bis hundert', art: 'zu Fuß', wahl: ['Losgehen. Du führst Hannes selbst, ohne Waffe, und die Zeit läuft.', 'Den Abend nur erzählen lassen.'], laedt: 'Jemand räuspert sich und sagt: Eins …', probe: { stn: 'fabr', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im März 1919, wenn er in Berlin ist und Willi noch lebt.', meldet: 'erwin_geholt erwin_gefasst erwin_binde hundert_mutter', raffer: [
    { g: 2.5, aus: 'tuer', w: 'erwin_geholt, erwin_binde, hundert_mutter', zahl: { zahl: 91 }, t: 'Du redest mit dem Hauptmann, und er zählt dabei weiter. Drei Zimmer weit kriechst du unter den Fenstern durch, bis in die Kammer. Willi geht nur, wenn der Junge mitgeht. Er bekommt deine Fliegerjacke. Dann geht ihr hinaus, vorn, zu fünft, an dem Maschinengewehr vorbei. Der Hauptmann riecht an Willis Händen. Bei einundneunzig sagt er: Zur Ecke. Nicht umdrehen.' },
    { g: 1, aus: 'tuer', w: 'erwin_geholt', zahl: { zahl: 96 }, t: 'Du sagst dem Hauptmann, deine Mutter wohne im dritten Stock. Er glaubt es nicht, aber er tritt zur Seite. Zurück kommst du mit Willi in deiner Fliegerjacke und einem Jungen von fünfzehn Jahren. „Ihre Mutter hat sich verändert“, sagt der Hauptmann. Dann zählt er weiter, ab sechsundneunzig.' },
    { g: 2.5, aus: 'dach', w: 'erwin_geholt', zahl: { zahl: 100 }, t: 'Durch den Hof, durch einen Kohlenkeller, drei Stockwerke hoch. Hinter Willis Bett geht eine Leiter zur Dachluke. Von Dach zu Dach liegen Bretter. Einmal kommt eine Maschine so tief, dass ihr euch zu dritt hinter einen Schornstein drückt. Als unter euch „hundert“ gerufen wird, seht ihr schon den Kohlenhof.' },
    { g: 0.8, aus: 'dach', w: 'erwin_gefasst', zahl: { zahl: 100 }, t: 'Durch den Hof, durch einen Kohlenkeller, drei Stockwerke hoch und über die Dachluke hinaus. Bei hundert kommen sie hinter euch aus der Luke. Du siehst dich nicht um. Auf dem letzten Dach seid ihr nur noch zu zweit.' },
    { g: 2, aus: 'spaet', w: '', zahl: { zahl: 100 }, t: 'Du redest mit dem Hauptmann, und er zählt dabei weiter. Du bist im zweiten Zimmer, unter dem Fenster, als es draußen still wird.' },
    { g: 0.8, aus: 'gefasst', w: '', zahl: { zahl: 40 }, t: 'Du versuchst es hinten herum, durch den Hof. Dort steht auch einer.' },
    { g: 0.6, aus: 'getroffen', w: '', zahl: { zahl: 60 }, t: 'Im zweiten Zimmer richtest du dich auf, nur einen Augenblick, weil dir das Knie einschläft. Unter dem Fenster steht ein Maschinengewehr, und der Mann daran hat auf diesen Augenblick gewartet.' } ] },
  dorfweg: { modul: 'boden', n: 'Das Dorf', art: 'zu Fuß', wahl: ['Losgehen. Du führst Hannes selbst, von Tür zu Tür.', 'Die Nacht nur erzählen lassen.'], laedt: 'Im Lager wird die nächste Flasche aufgemacht …', probe: { stn: 'balt', r: { fuehrer: 'dietz' } },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Herbst 1919, wenn er mit den Freikorps ins Baltikum gegangen ist.', meldet: 'dorf_kuh dorf_kind', raffer: [
    { g: 2.5, aus: 'wald', w: '', zahl: { heil: 5 }, t: 'In dem Haus mit Licht wohnt eine Lehrerin, die Schiller gelesen hat. Sie ruft durch die Türen, und du klopfst. Zwei Alte wollen ihr Bettzeug mitnehmen. Zwei Kinder kommen allein. Ihr geht hintereinander am Waldrand entlang, und jeder tritt in die Spur des anderen.' },
    { g: 1.5, aus: 'wald', w: 'dorf_kuh, dorf_kind', zahl: { heil: 8 }, t: 'In dem Haus mit Licht wohnt eine Lehrerin, die Schiller gelesen hat. Sie ruft durch die Türen, und du klopfst. Einer geht nicht ohne seine Kuh. Eine Frau hat einen Säugling, und du sagst, man solle ihm einen Tropfen Mohnsaft geben. Zweimal gehst du vom Wald zurück ins Dorf. Beim zweiten Mal brennt das erste Dach.' },
    { g: 1.5, aus: 'allein', w: '', zahl: { heil: 0 }, t: 'Du klopfst an die erste Tür. „Kas tur?“, fragt jemand. Du sagst Feuer, du sagst Wald, du zeigst, obwohl dich niemand sieht. Du klopfst an die zweite. Dann kommt eine Laterne die Straße herunter, und du läufst.' },
    { g: 2, aus: 'gefasst', w: '', zahl: { heil: 0 }, t: 'Du kommst bis zu dem Haus mit Licht. Du hebst die Hand, um zu klopfen, und hinter dir sagt jemand deinen Namen.' } ] },
  minute: { modul: 'boden', n: 'Eine Minute', art: 'zu Fuß', wahl: ['Dabeistehen. Du führst Hannes selbst.', 'Den Mittag nur erzählen lassen.'], laedt: 'Der Gesang kommt näher …', probe: { stn: 'zirk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 9. November 1923, wenn er mit dem Flugzirkus oder für Junkers unterwegs ist und nach München geht.', meldet: 'odeon_junge odeon_polizist odeon_fahne goering_geholfen', raffer: [
    { g: 2, aus: 'heim', w: 'odeon_junge, odeon_polizist', zahl: {}, t: 'Der Junge läuft nach vorn, um besser zu sehen. Dann knallt es, und alle liegen. Du kriechst zu ihm, packst ihn am Kragen und ziehst ihn in eine Einfahrt. Eine Uhr schlägt. Du hast zwei Binden, eine davon ist dein Schal. Vor dir auf dem Pflaster fragt ein junger Polizist, ob er tot ist.' },
    { g: 1.5, aus: 'heim', w: 'goering_geholfen, odeon_polizist', zahl: {}, t: 'Es knallt, und alle liegen. Du liegst in einer Einfahrt und zählst bis zweiundvierzig. Danach hast du zwei Binden für eine ganze Straße. Die eine bekommt ein Polizist. Die andere bekommt ein Mann im Ledermantel hinter einem Steinlöwen. Es ist Göring.' },
    { g: 1.2, aus: 'heim', w: 'odeon_fahne, odeon_junge', zahl: {}, t: 'Der Junge läuft nach vorn, um besser zu sehen. Dann knallt es. Du ziehst ihn an den Füßen hinter einen Steinlöwen und dann in eine Einfahrt. Danach verbindest du den, der am nächsten liegt. Er hat eine Fahne unter sich und sagt, er sei Bäcker.' },
    { g: 2, aus: 'heim', w: '', zahl: {}, t: 'Es knallt, und alle liegen. Du kriechst an der Hauswand entlang, bis die Hauswand aufhört. Hinter dir ruft ein Kind. Du bist schon um die Ecke, als du merkst, dass es dich gemeint hat.' },
    { g: 0.8, aus: 'gefasst', w: 'odeon_polizist', zahl: {}, t: 'Es knallt, und alle liegen. Danach verbindest du einen Polizisten mit deinem Schal. Als du fertig bist, stehen fünf andere Polizisten um dich herum.' },
    { g: 0.5, aus: 'getroffen', w: '', zahl: {}, t: 'Es knallt. Alle werfen sich hin. Du bleibst einen Augenblick zu lange stehen, weil du sehen willst, wer schießt.' } ] },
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
> [held = hannes ? Auf dem Schild steht „Wieland & Sohn“. Dein Vater hat es selbst gemalt und steht jeden Morgen kurz davor. | Auf dem Schild steht „Wieland & Sohn“. Niemand nimmt es ab. Du machst die Bücher und lernst, einen Vergaser zu reinigen.] Ihr repariert Motorräder, Pumpen und Nähmaschinen.`, weg: `
@ werkstatt abend | august l +schluessel | du mr
> Ihr habt die Inflation überstanden, weil ihr in Eiern, Kohlen und einmal in einem Klavier bezahlt worden seid. Seit Dezember ist das Geld wieder etwas wert. Jetzt wollen alle ihre Rechnungen bezahlen, und niemand hat welches.
{wenn august.lebt & held = hannes}august: Der Schuppen trägt einen von uns, nicht zwei. Du hast noch einen Entwurf in der Schublade, ich habe ihn gesehen. Bau das Ding.
{wenn august.lebt & held != hannes}august: Der Schuppen trägt einen von uns, nicht zwei. Geh du. Du hast noch etwas vor dir.
{wenn held = hannes}> Eine kleine Fabrik würde dich als Konstrukteur nehmen. Mit einem Kredit könntest du auch eine eigene Fluglinie aufmachen, eine Maschine, ein Schalter. In der Rhön fliegen sie ohne Motor. Und ein Filmmann, dessen Wagen du repariert hast, braucht einen Flieger, der abstürzen kann.
{wenn held != hannes}> Eine kleine Flugzeugfabrik sucht Näherinnen für die Bespannung. In der Rhön bauen Studenten Segelflugzeuge und brauchen Hände, die nähen und leimen können.
?? Wohin gehst du?` },
},
szenen: [
{ id: 'post19', ort: 'Johannisthal', art: 'fest', zeit: '1919-02-26', bei: 'post', t: `
# Post nach Weimar
@ flugplatz schnee | monteur ml reicht +koffer | doppel 74 66 s110 boden steht | du l leder haube
> 26. Februar 1919. Die Nationalversammlung ist nach Weimar gezogen, weil in Berlin geschossen wird. Seit drei Wochen fliegt die Deutsche Luft-Reederei ihr jeden Tag Briefe und Zeitungen hinterher, mit Maschinen, die bis November Bomben getragen haben.
> Seit Montag wird in Halle gestreikt, und nun fährt auch die Bahn nicht mehr. Was in Weimar heute gelesen wird, liegt in zwei Säcken auf dem Platz des Beobachters. Der Mechaniker hat sie angeschnallt.
monteur: Den Mann hätte man wecken müssen, wenn er einschläft. Die Säcke sind pflegeleicht.
! post19
:heim
@ flugplatz schnee | beamter l nah mantel +brief | arbeiter mr weit | doppel 80 62 s90 boden steht | du m leder muede
{wenn hier.post_durch}> Fünfzig Minuten durch eine weiße Wand, und im Mund schmeckt es noch nach Ruß. Der Beamte quittiert dir zwei Säcke, einmal nass, einmal sehr nass.
{wenn !hier.post_durch}> Der Beamte quittiert dir zwei Säcke.
-> zaun
:spaet
@ flugplatz abend schnee | beamter l nah mantel +lampe | arbeiter mr weit | doppel 80 62 s90 boden steht | du m leder muede
> Es ist schon fast dunkel. Der Beamte hat eine Laterne auf einen Pfahl gehängt und zwei Stunden daneben gestanden. Die Zeitungen von heute Morgen werden nun die von gestern sein. Er unterschreibt trotzdem, als hättest du ihm Brot gebracht.
:zaun
> Am Zaun steht ein Eisenbahner mit einer roten Binde am Arm und sieht zu, wie sie die Säcke abladen.
arbeiter: Kein Zug fährt, weil wir es so wollen. Und dann kommst du oben drüber. Weißt du, wie man so einen nennt?
?? Er meint es ernst. Was sagst du ihm?
? „In den Säcken steht auch, warum ihr streikt.“ {ruf_grund +1, wissen +1}
?> Er lässt sich eine Zeitung geben und sucht die Stelle. Sie steht auf der vierten Seite, unter den Pferdemärkten. Er faltet das Blatt sehr klein zusammen. „Dann bring morgen eine andere“, sagt er.
? „Mein Vater hätte dasselbe gefragt.“ {august.bez +1}
?> „Und was hättest du dem gesagt?“ Du weißt es nicht. Er gibt dir Feuer. Mehr wird an diesem Tag zwischen euch nicht verhandelt.
? „Einen, der Miete zahlt.“ {geld +1, ruf_grund -1}
?> Er spuckt aus, aber höflich, zur Seite. Auf dem Rückflug liegen in Halle Steine auf der Landewiese, in einer sauberen Reihe.
-> nachwort
:not
@ land schnee | doppel 70 62 s110 boden steht | bauer l | du ml leder haube +koffer
> Ein Bauer leiht dir seinen Schlitten und sein zweitbestes Pferd. Du kommst in der Nacht nach Weimar, mit zwei Säcken auf den Knien. Der Beamte hat schon das Licht gelöscht. Er macht es wieder an.
-> nachwort
:bruch
{dann nerven +1}
@ land schnee | bruch 66 78 s110 | bauer l | du ml leder verband
> Die Säcke sind heil. Du ziehst sie unter der Fläche hervor und setzt dich darauf, bis jemand kommt. Es kommt lange niemand. Du liest drei Zeitungen und einen Brief, der nicht zugeklebt war. Er ist von einem Abgeordneten an seine Frau und handelt von Socken.
:nachwort
= druck
# Was davon stimmt
> Ab dem 6. Februar 1919 flog die Deutsche Luft-Reederei täglich Post zwischen Berlin-Johannisthal und Weimar, als dort die Nationalversammlung zusammentrat. Benutzt wurden umgebaute Kriegsflugzeuge, darunter die LVG C.VI. Am 24. Februar begann in Halle und im mitteldeutschen Bergbau ein Generalstreik, dem sich auch Eisenbahner anschlossen. Hannes, sein Flug und das Bündel für Wittenberg sind erfunden.
` },
{ id: 'koepfe', ort: 'Berlin', art: 'fest', zeit: '1919-03-06', bei: 'poli', t: `
# Kopfzahlen
@ flugplatz | hauptmann l nah +brief | doppel 74 66 s110 boden steht | du mr leder haube
> 6. März 1919. Seit Montag ist in Berlin Generalstreik, seit Dienstag wird geschossen. Regierungstruppen und Freikorps rücken Straße um Straße nach Osten vor. Eure Staffel heißt jetzt Polizei. Die Maschinen sind dieselben wie im November, nur die Kreuze sind übermalt.
> Der Hauptmann, der heute hinten sitzt, war im Krieg Beobachter bei Verdun. Er hat drei Bleistifte dabei und zwei Bomben unter die Flächen hängen lassen.
hauptmann: Aufklärung, Wieland. Wir zählen nur. Die beiden Dinger sind für den Fall, dass uns einer nicht zählen lässt.
{wenn august.lebt}> Dein Vater ist um sechs aus dem Haus gegangen. Er hat nicht gesagt, wohin. Du hast ihm auch nicht gesagt, wohin du gehst.
! koepfe
:heim
@ flugplatz abend | hauptmann l nah +brief | doppel 74 66 s110 boden steht | du mr leder barhaupt muede
{wenn hier.kopf_bombe}{dann schuld +2, nerven +1}
{wenn hier.kopf_bombe}> Der Hauptmann schreibt noch im Stehen. „Eine Bombe, gut liegend“, liest er vor. Auf dem Blatt steht nicht, worauf.
{wenn hier.kopf_zettel}{dann ruf_truppe -1}
{wenn hier.kopf_zettel}> Der Hauptmann sagt kein Wort, bis der Propeller steht. Dann sagt er, ein Schraubenschlüssel sei Eigentum des Reiches und werde dir vom Sold abgezogen. Es war der deines Vaters. Das sagst du ihm nicht.
{wenn hier.kopf_mit}> Der Mechaniker prüft den Bombenhebel. Er zieht ihn dreimal, und dreimal geht er. „Klemmt“, sagt er zu dem Hauptmann und sieht dich dabei nicht an.
> Dann hält dir der Hauptmann die Meldung hin. „Vor Lichtenberg rund dreitausend Bewaffnete“, steht darin.
hauptmann: Unterschreiben Sie, Wieland. Sie haben es ja gesehen.
?? Du hast dreitausend Menschen gesehen und vielleicht hundert Gewehre. Nach diesem Blatt richtet sich morgen die Artillerie. Unterschreibst du?
? Ja. Es ist seine Zahl, nicht deine. {schuld +2, ruf_truppe +1}
?> Drei Tage später gibt der Minister Noske bekannt, dass jeder erschossen wird, den man mit einer Waffe antrifft. In der Begründung steht etwas von starken bewaffneten Banden. Woher er die Zahl hat, steht nicht dabei.
? Du streichst „Bewaffnete“ und schreibst „Leute“ darüber. {ruf_truppe -1, ruf_grund +1}
?> Er nimmt das Blatt, liest es und schreibt es ab, mit seinem Wort. Deines wirft er in den Ofen. „Schöne Handschrift“, sagt er.
? Nein. Du gehst nach Hause. {ruf_truppe -2, nerven -1}
?> Du bekommst eine Woche keinen Flug. In dieser Woche sterben in Berlin mehr als tausend Menschen, und du musst keinen davon zählen.
{wenn august.lebt}@ kueche nacht +tisch | august l nah muede | du r barhaupt
{wenn august.lebt}> Dein Vater sitzt am Küchentisch, noch im Mantel. In seinem Haar ist weißer Staub, wie von Putz.
{wenn august.lebt}august: Um halb eins ist einer über uns gekreist. Ganz langsam. Er hatte einen Motor, der auf dem dritten Zylinder schlecht zündet. Den solltest du dir morgen ansehen.
{wenn hier.kopf_zettel & august.lebt}{dann folge schluessel19 1919-04..1920-02}
-> nachwort
:not
{dann nerven +1}
@ land rauch | doppel 70 62 s110 boden steht | hauptmann l nah +brief | du ml leder haube
> Der Hauptmann steht bis zu den Knöcheln in einem Rieselfeld und zählt weiter. Vierhundert, sagt er, vierhundertfünfzig. Du siehst niemanden. Nach einer Weile verstehst du, dass er nicht aufhören kann.
-> nachwort
:bruch
{dann nerven +1, verwundet +1}
@ flugplatz | bruch 66 78 s110 | hauptmann l verband +brief | du ml leder verband
> Man zieht euch beide aus dem Rumpf. Der Hauptmann hält seine Zettel hoch, damit kein Öl darankommt.
:nachwort
= druck
# Was davon stimmt
> Vom 3. bis 8. März 1919 wurde in Berlin gestreikt. Regierungstruppen und Freikorps kämpften bis zum 12. März um den Osten der Stadt, mit Artillerie, Panzerwagen und Flugzeugen, die auch Bomben warfen. Am 9. März erließ der Reichswehrminister Gustav Noske den Befehl, jeden zu erschießen, der mit der Waffe in der Hand kämpfend angetroffen werde. Etwa 1.200 Menschen starben, 75 davon auf der Seite der Regierung. Der Hauptmann, die Straßenbahn und dieser Flug sind erfunden.
` },
{ id: 'schluessel19', ort: 'Berlin', art: 'folge', zeit: '1919-04..1920-02', wenn: 'kopf_zettel & held = hannes & august.lebt & !bei.fern', t: `
@ werkstatt +werkbank | august ml +schluessel | arbeiter l barhaupt | du r
> In der Werkstatt steht ein Mann mit einem steifen Arm. Er legt einen Schraubenschlüssel auf die Bank. In den Griff ist ein W geschlagen, mit einem krummen Fuß. So schlägt es nur einer.
arbeiter: Der kam im März vom Himmel. Mit einem Zettel darum. Wir sind dann gelaufen, hundert Mann. Zehn Minuten später gab es die Barrikade nicht mehr. Ich gehe seitdem jede Schlosserei ab und frage, wem er gehört.
> Dein Vater dreht den Schlüssel um und legt ihn an seinen Platz an der Wand. Dort war seit März ein leerer Umriss.
august: Den hat mein Sohn verlegt.
{dann schluessel_heim ~august, august.bez +2, nerven -1}
> Als der Mann fort ist, feilt er weiter, als sei nichts gewesen. Am Abend steht an deinem Platz das Bier, das sonst an seinem steht.
` },
{ id: 'willi_haus', ort: 'Berlin', art: 'fest', zeit: '1919-03-08..1919-03-13', bei: 'berlin', wenn: 'willi.lebt & willi.kennt', t: `
# Bis hundert
@ kueche | mathilde l | pohl_krause ml nah angst | du r
> Der Streik ist vorbei, aber in Lichtenberg wird noch geschossen. Willis Mutter sitzt bei euch in der Küche und hält eine Tasse, aus der sie nicht trinkt.
pohl_krause: Er ist in der Möllendorffstraße, dritter Stock. Bei denen mit den roten Binden. Sie sagen, wer da drin ist, wird erschossen. Du kennst doch solche Leute, Hannes. Vom Krieg.
@ strasse rauch | freikorps l zeigt helm | freikorps ml helm | freikorps m weit | du r leder
> Du kennst solche Leute. Ein Freikorps hat die Straße abgesperrt, vor dem Haus steht ein Maschinengewehr. Der Hauptmann will die Aufständischen herausholen. Er wird laut zählen, sagt er, bis hundert, und dann hineingehen.
?? Willi sitzt im dritten Stock, und bis hundert ist nicht viel Zeit. Was tust du?
? Hineingehen und ihn holen. -> hinein
? Weitergehen. {willi_gelassen, willi.bez -3, willi.weg = braun, schuld +1} -> weg
:hinein
! hundert
:tuer
{dann willi_geholt ~august, willi.bez +2, willi.schuld +2, willi.weg = keine, folge erwin36 1936-07..1936-12}
@ strasse abend | willi ml nah leder barhaupt | erwin 46 halb | du r nah
> Zwei Ecken weiter bleibt Willi stehen und übergibt sich gegen eine Litfaßsäule. Hinter euch zählt es noch. Dann zählt es nicht mehr.
{wenn hier.hundert_mutter}> Frau Pohl gibt dir die Hand. Das Kind fragt, warum der Mann nicht weiter als hundert zählen kann.
{wenn !hier.hundert_mutter}> Frau Pohl und das Kind sind oben geblieben. Willi sagt, denen tun sie nichts. Er sagt es dreimal.
{wenn hier.hundert_wund}> Erst jetzt seht ihr, dass Erwin blutet, am Arm. Er hat es nicht gesagt, weil keiner gefragt hat.
{wenn hier.erwin_binde}> Erwin nimmt die Mütze ab und sieht hinein. Die Binde ist noch da. Er setzt sie wieder auf, sehr gerade.
{wenn !hier.erwin_binde}> „Hollmann“, sagt Erwin noch einmal. Drei Wochen später klingelt er dort und fragt nach seiner Binde. Sie haben einen Topflappen daraus gemacht und schenken ihm den.
willi (muede): Die Jacke behalte ich noch. Bis Treptow.
> Er behält sie sehr viel länger.
-> nachwort
:dach
{dann willi_dach, willi.weg = rot, willi.bez +1, willi.schuld +1, ruf_grund +1}
{wenn !hier.erwin_gefasst}{dann folge erwin36 1936-07..1936-12}
@ hof abend | willi l nah schieber | du r nah leder
> Vier Meter tief, und unten liegen Kohlen. Willi springt zuerst, ohne hinzusehen. Danach seht ihr alle gleich aus.
{wenn !hier.erwin_gefasst}> Erwin lacht, zum ersten Mal, und hält sich gleich die Hand vor den Mund. [hier.hundert_wund ? Die Hand ist rot. | Hinter euch auf den Dächern leuchtet jemand mit einer Lampe in die Schornsteine.]
{wenn hier.erwin_gefasst}{dann schuld +2, nerven +2}
{wenn hier.erwin_gefasst}> Ihr wartet. Es springt keiner mehr. Willi zählt, ohne es zu merken, und bei hundert hört er auf.
{wenn hier.erwin_gefasst}> Im Mai hängt an allen Säulen in Lichtenberg ein Zettel: Wer hat Erwin Lemke gesehen, fünfzehn Jahre, Schiebermütze. Im Juni hängt er immer noch dort.
> Zu Hause findest du abends eine Nachricht unter der Tür:
~ Genosse wäre zu viel gesagt. Danke. W.
-> nachwort
:getroffen
{dann verwundet +1}
@ strasse rauch | freikorps l helm | du ml nah liegt verband | freikorps r helm
> Ein Sanitäter legt dich auf den Gehsteig und bindet dir den Arm ab. Er fragt, zu wem du gehörst. Du weißt es nicht. Er schreibt „Zivilist“.
-> haus
:gefasst
@ strasse rauch | freikorps l helm haelt | du ml nah | freikorps r helm
> Zwei Mann stellen dich hinter die Absperrung, zu den Leuten, die zusehen. Einer von ihnen hält dich am Ärmel fest, aus Vorsicht, oder damit ihr beide etwas zu tun habt.
-> haus
:spaet
@ strasse rauch | hauptmann l helm | freikorps ml helm | du r nah angst
> „Hundert“, sagt der Hauptmann, nicht lauter als die anderen Zahlen. Dann laufen sie an dir vorbei ins Treppenhaus.
:haus
{dann willi_abgefuehrt, willi.weg = rot, schuld +1, nerven +1, folge willi_frei 1919-05..1919-09}
@ strasse rauch | freikorps 34 weit helm | willi 48 weit hebt angst | erwin 60 weit hebt angst | freikorps 74 weit helm | du r nah
> Sie führen sie heraus, einen nach dem anderen, die Hände oben. Hinter Willi geht ein Junge mit Schiebermütze, vielleicht fünfzehn. Der Hauptmann teilt sie in zwei Reihen. Nach welcher Ordnung, kann man von hier nicht erkennen. Willi kommt in die linke, der Junge in die rechte.
> Willi sieht dich. Er schüttelt den Kopf, ganz wenig: Du kennst mich nicht. Die linke Reihe geht nach Moabit. Wohin die rechte geht, fragt keiner laut.
-> nachwort
:weg
@ strasse rauch | freikorps 40 weit helm | willi 52 weit hebt angst | freikorps 64 weit helm | du r nah
> Bei achtzig drehst du dich um. Sie führen ihn heraus, die Hände oben, und er sieht dich.
:nachwort
= druck
# Was davon stimmt
> Im März 1919 streikte Berlin, und bis zum 12. März wurde um Friedrichshain und Lichtenberg gekämpft, mit Artillerie, Minenwerfern und Flugzeugen. Eine Zeitung meldete, die Aufständischen hätten sechzig Polizisten ermordet. Das war falsch. Am 9. März befahl Reichswehrminister Gustav Noske, jeden sofort zu erschießen, der mit der Waffe in der Hand kämpfend angetroffen werde. Freikorps erschossen auch Leute, in deren Wohnung sie nur eine alte Handgranate fanden. Etwa 1.200 Menschen starben, 75 davon auf der Seite der Regierung. Das Haus, der Hauptmann, Erwin und der Weg über die Dächer sind erfunden.
` },
{ id: 'willi_frei', ort: 'Berlin', art: 'folge', zeit: '1919-05..1920-06', wenn: 'willi_abgefuehrt & willi.lebt & held = hannes & !bei.fern & !bei.haft', t: `
@ strasse | willi l nah barhaupt muede | du r
> Willi steht vor der Tür. Man hat ihm den Kopf geschoren, und vorn fehlen ihm zwei Zähne. Er war in Moabit, in einer Zelle für einen, zu sechst. Angeklagt haben sie ihn nie.
willi: Du warst an dem Tag da. Ich hab dich gesehen. Du bist losgegangen.
> Er sagt es nicht wie einen Vorwurf. Er hat es sich die ganze Zeit aufgehoben, um es dir zu sagen.
willi: Der Junge hinter mir, das war Erwin. Er hat nur Wasser getragen. Er stand in der anderen Reihe. Ich war bei seiner Schwester. Ich hab gesagt, ich weiß nichts.
?? Er sieht dich an, als könntest du ihm das abnehmen. Was sagst du?
? „Du musst es ihr sagen.“ {willi.bez +1, nerven +1}
?> Ihr geht zusammen hin. Sie hat es gewusst, sagt sie. Sie hat nur gewartet, ob es jemand ausspricht. Dann macht sie Kaffee, aus Gerste.
? „Du kannst nichts dafür. Komm erst mal rein.“ {willi.bez +1, willi.schuld +1}
?> Er isst vier Teller Suppe und schläft im Sitzen ein. Im Schlaf hebt er die Hände.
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
{ id: 'riga19', ort: 'Riga', art: 'fest', zeit: '1919-05-22', bei: 'balt', t: `
# Die Brücke
@ flugplatz | osse l nah +brief | doppel 74 66 s110 boden steht | freikorps ml weit | du mr leder haube
> 22. Mai 1919. Der Krieg ist seit einem halben Jahr vorbei, nur nicht hier. In Riga sitzen seit Januar die Bolschewiki. Davor stehen eine deutsche Division, die niemand mehr bezahlt, baltische Freiwillige und ihr, mit den neuesten Flugzeugen der Welt. In Deutschland müssten sie verschrottet werden.
> Osse, dein Beobachter, war Lehrer für Erdkunde. Er zeigt auf einen Strich in seiner Karte, der über einen sehr breiten blauen Strich führt.
osse: Das ist alles. Eine einzige Holzbrücke. Haben wir die, haben wir Riga.
! riga19
:heim
@ strasse abend rauch | freikorps l weit helm froh | osse ml nah leder froh +flasche | menge 40 94 s90 | du r leder barhaupt
> Am Abend läuten in Riga alle Glocken. Leute küssen Soldaten, die sie nicht kennen. Aus dem Zentralgefängnis kommen die, die noch leben. Einige hat man in der letzten Stunde erschossen, darunter Pfarrer.
{wenn hier.riga_kolonne}{dann schuld +3, nerven +1}
{wenn hier.riga_kolonne}> In Osses Meldung steht: „Kolonne auf der Landstraße mit gutem Erfolg angegriffen.“ Von einem Handwagen steht nichts darin.
{wenn hier.riga_gelassen}> In Osses Meldung steht: „Ladehemmung.“ Er hat dich dabei angesehen, nicht böse. Eher wie einen Schüler, der sich verrechnet hat.
osse: Kommen Sie mit in die Stadt? Dort wird jetzt aufgeräumt. Es gibt Listen.
?? Von der Zitadelle her hörst du Salven, in gleichmäßigen Abständen. Was tust du?
? Mitgehen. Du willst wissen, was sie mit den Listen machen. {schuld +1, wissen +1, nerven +1}
?> Ein Fähnrich, höchstens siebzehn, liest Namen vor und macht Häkchen. Eine Frau mit kurzen Haaren steht in der Reihe, weil sie kurze Haare hat. Als du ihn fragst, was sie getan habe, sieht er auf die Liste, dann auf die Haare, dann auf dich.
? Bei der Maschine bleiben. {nerven +1}
?> Du liegst unter der Fläche und zählst die Pausen zwischen den Salven. Gegen drei werden sie länger. Um vier hört es auf, und dann singt eine Amsel, unverschämt laut.
? Allein hinausgehen, zu der Landstraße hinter der Stadt. {nerven +1, schuld -1} -> strasse
-> nachwort
:strasse
@ land nacht | alte l | handwagen 60 88 s100 | du r leder barhaupt
{wenn hier.riga_kolonne}> Der Handwagen liegt noch da. Jemand hat das Bettzeug mitgenommen und die Uhr dagelassen, eine Küchenuhr, sie geht. Du stellst den Wagen wieder auf die Räder. Es ist das Einzige, was dir einfällt.
{wenn !hier.riga_kolonne}> Am Straßenrand sitzt eine alte Frau auf einem Handwagen und wartet darauf, dass es hell wird. Sie bietet dir ein Stück Brot an. Sie hält dich für jemanden, der auch auf der Flucht ist.
-> nachwort
:not
@ land rauch | doppel 70 62 s110 boden steht | osse ml leder haube | freikorps l helm | du r leder haube
> Vom Feld aus hört ihr, wie die Stadt genommen wird. Es klingt wie ein Gewitter, das nicht weiterzieht. Dann läuten Glocken. Dann kommt wieder etwas, in gleichmäßigen Abständen, und Osse sagt, das seien keine Glocken.
{dann nerven +1}
-> nachwort
:bruch
{dann verwundet +1, nerven +1}
@ lazarett +betten | osse l verband | du r verband
> Im Lazarett liegt neben euch einer von der Brücke. Er war der Dritte, der drüben ankam. Der Erste, erzählt er, war ein Leutnant, der hat noch „Hurra“ gerufen und sich dann hingesetzt.
:nachwort
= druck
# Was davon stimmt
> Am 22. Mai 1919 nahmen die Baltische Landeswehr und deutsche Freikorps Riga im Handstreich. Eine kleine Abteilung lief über die Holzbrücke der Düna, bevor sie zerstört werden konnte. Das Kampfgeschwader Sachsenberg flog dort Junkers-Flugzeuge ganz aus Metall. Kurz vorher hatten die Bolschewiki noch Geiseln erschossen. Danach erschossen die Sieger Tausende, oft nach Listen oder ganz ohne. Osse, der Flug und die Kolonne sind erfunden.
` },
{ id: 'dorf', ort: 'Kurland', art: 'fest', zeit: '1919-07..1919-11', bei: 'balt', rolle: { fuehrer: 'neu: dietz' }, dann: 'trifft fuehrer', t: `
# Das Dorf
@ dorf abend | fuehrer l zeigt | freikorps ml helm | du r
> Am Nachmittag ist aus einem Haus am Waldrand geschossen worden, sagt Dietz. Er führt den Trupp, dem man dich zugeteilt hat. Aus welchem Haus, weiß er nicht. Es sind sechs.
fuehrer: Dann eben alle.
> Das Benzin kommt mit dem Lastwagen, nach Mitternacht. Bis dahin wird getrunken. Einer hat einen Fotoapparat dabei.
{wenn held = hannes}> Zwischen dem Lager und den Häusern liegen dreihundert Meter Wiese. In einem Fenster brennt noch Licht.
?? In einer Stunde zünden sie das Dorf an. Was tust du?
{wenn held = hannes}? Jetzt hinübergehen und klopfen, bevor sie kommen. -> klopfen
? Mitgehen, wie befohlen. {dorf ~dietz #foto, schuld +3, nerven +2, folge dorf_erpressung 1934-01..1934-11} -> mit
? An den Pferden bleiben und nicht hinsehen. {dorf ~dietz #foto, schuld +2, folge dorf_erpressung 1934-01..1934-11} -> pferde
? Dietz verlassen, noch in dieser Nacht und ohne Sold. {dorf_gegangen, nerven +1, dietz.bez -3} -> weg
:mit
@ dorf brand | freikorps 30 weit helm | fuehrer 42 weit | du 18 weit ernst
> Man hört erst die Tiere. Auf dem Foto stehst du links, die Mütze im Nacken. Hinter dir ist der Himmel weiß vom Rauch.
-> nachwort
:pferde
@ dorf brand | pferd 34 92 s110 | du 58 halb traurig
> Du hältst die Zügel und zählst Knöpfe. Auf dem Foto sieht man dich trotzdem.
-> nachwort
:weg
@ land abend | glut 24 42 s60 | du 72 weit hinten geht
> Vierzig Kilometer bis zur Bahn. Am Morgen siehst du hinter dir den Rauch und weißt, dass du nichts verhindert hast.
-> nachwort
:klopfen
! dorfweg
:wald
{dann dorf_gewarnt, dorf_gegangen, nerven +1, dietz.bez -3, folge marta26 1926-02..1927-05}
@ wald nacht brand | marta19 l nah +lampe | lettin 44 halb | kind 56 weit | du r nah barhaupt
> Hinter dem Wald liegt ein Moor, und im Moor gibt es einen Damm, den kein Deutscher kennt. Von hier sieht man über den Bäumen einen hellen Fleck. Er wird größer, dann wird er kleiner. Es dauert bis zum Morgen.
{wenn hier.dorf_kuh}> Die Kuh ist die Einzige, die sich nicht umdreht. Um fünf muss sie gemolken werden. Alle trinken aus derselben Schulglocke.
marta19: Mit mir sind es §§heil.
{wenn hier.dorf_verloren}> Sie zählt zweimal. Beim zweiten Mal lässt sie an einer Stelle eine Lücke.
> Sie nennt die Namen von allen, die nicht hier sind, einen nach dem anderen, leise, in der Reihenfolge der Häuser. Du verstehst kein Lettisch. Du verstehst, dass es eine Liste ist.
{wenn hier.dorf_muetze}> Am Morgen hängt deine Mütze noch auf dem Zaunpfahl, erzählt später einer. Ringsum war alles schwarz.
> Zu Dietz kannst du nicht zurück. Marta zeigt dir den Weg zur Bahn. Vierzig Kilometer. Sie gibt dir eine Joppe, die niemandem mehr gehört.
-> nachwort
:allein
{dann dorf_gegangen, dorf_vorbei, nerven +2, schuld +1, dietz.bez -3}
@ land abend | glut 24 42 s60 | du 72 weit hinten geht
> Du bist an den Häusern vorbeigekommen und nicht stehen geblieben, oder du hast geklopft, und es hat keiner aufgemacht. In vierzig Kilometern wirst du nicht mehr genau wissen, wie es war.
> Am Morgen siehst du hinter dir den Rauch.
-> nachwort
:gefasst
{dann dorf ~dietz #foto, dorf_versucht, schuld +1, nerven +2, dietz.bez -2, folge dorf_erpressung 1934-01..1934-11}
@ dorf brand | fuehrer l nah lacht +flasche | du ml nah barhaupt zorn | freikorps r helm +kamera
fuehrer: Der Wieland wollte wohl allein anfangen! So einen Eifer lob ich mir.
> Alle lachen. Er legt dir den Arm um die Schultern, fest, und dreht dich zum Apparat. Er weiß genau, was du dort gewollt hast. Er sagt es nur dir ins Ohr.
fuehrer: Jetzt bist du mit drauf.
> Hinter euch geht das erste Dach hoch. Auf dem Foto sieht es aus, als hättest du gelacht.
:nachwort
= druck
# Was davon stimmt
> Nach dem Waffenstillstand kämpften deutsche Freikorps im Baltikum weiter, erst mit Billigung der Alliierten gegen die Bolschewiki, seit dem Sommer 1919 gegen Letten und Esten und gegen den Befehl aus Berlin. Man hatte ihnen Land versprochen. Beim Vormarsch auf Riga im Oktober und auf dem Rückzug im November plünderten sie und brannten Höfe nieder. Der Schriftsteller Ernst von Salomon, der dabei war, hat das später selbst beschrieben. Dieses Dorf, Dietz, Marta Ozola und Hannes' Gang von Tür zu Tür sind erfunden.
` },
{ id: 'dora', ort: 'Berlin', art: 'fest', zeit: '1920-03..1922', rolle: { reporterin: 'neu: dora' }, dann: 'trifft reporterin', wenn: '!bei.ausland & !bei.haft & held = hannes', t: `
# Vier Platten
@ flugplatz | reporterin l nah haube leder froh +kamera | doppel 74 66 s110 boden steht | du mr leder haube
> Eine Reporterin der Vossischen Zeitung will mitfliegen. Sie heißt Dora Lewin, ist kaum älter als zwanzig und trägt Männerschuhe. Um den Hals hängt ihr ein Apparat, der so viel wiegt wie ein Backstein. Die Maschine habt ihr euch geliehen, das Benzin hat sie bezahlt.
reporterin: Alle schreiben, wie Berlin aussieht, wenn man darin herumläuft. Ich will wissen, wie es aussieht, wenn man nichts mehr machen kann, nur noch hinschauen.
! dora
:heim
@ flugplatz | reporterin l nah barhaupt froh +kamera | doppel 78 64 s100 boden steht | du mr leder barhaupt
{wenn hier.dora_mauer}{dann dora.bez +1}
{wenn hier.dora_mauer}> Sie ist still geworden. Die Platte mit der Friedhofsmauer hat sie in ihr Halstuch gewickelt, getrennt von den anderen.
{wenn !hier.dora_mauer}> Sie steigt aus wie jemand, der aus der Badewanne steigt, und tropft auch so. Der Kühler hat geleckt, die ganze Zeit, auf ihr Heft.
{wenn hier.dora_werkstatt & august.lebt}> Das Bild von deinem Vater, wie er feilt und nicht hochsieht, will sie dir schenken, wenn es etwas geworden ist.
-> frage
:not
@ land | reporterin l nah barhaupt lacht +kamera | doppel 72 62 s110 boden steht | du mr leder barhaupt froh
> Der Tank ist leer. Ihr geht vier Kilometer zu Fuß bis zur nächsten Straßenbahn, du trägst den Apparat und sie die Schuhe. Unterwegs schreibt sie.
:frage
reporterin: Eine Frage noch. Was denken Sie da oben?
? „Dass der Motor halten soll.“ {dora.bez +2, interview #zeitung}
?> Am Sonntag steht es in der Vossischen, als Überschrift. Es ist der erste Satz über das Fliegen, den in deiner Straße alle verstehen.
? „Schreiben Sie, dass es herrlich ist.“ {dora.bez +1, ruf_presse +1, interview #zeitung}
?> Sie schreibt es auf und malt ein Fragezeichen dahinter. Gedruckt wird es ohne.
? „Nichts für die Zeitung.“ {dora.bez +2}
?> Sie klappt das Heft zu und steckt sich den Stift hinter das Ohr. „Dann erzählen Sie es eben mir“, sagt sie.
{wenn hier.dora_mauer}= zeitung
{wenn hier.dora_mauer}# Vossische Zeitung, Seite 7
{wenn hier.dora_mauer}> Ihr Bild von der Mauer erscheint nicht. Der Redakteur findet, man müsse die Dinge auch einmal ruhen lassen. Es erscheint ein anderes, von einem Fliederbusch, mit der Unterschrift „Frühling in Lichtenberg“. Wenn man weiß, wo man hinsehen muss, sieht man dahinter die Löcher.
-> nachwort
:bruch
{dann verwundet +1, dora.bez +1}
@ flugplatz | bruch 66 78 s110 | reporterin l nah verband froh +kamera | du ml leder verband
> Sie hat sich um den Apparat herumgelegt wie um ein Kind. Die Platten sind heil, ihr Schlüsselbein nicht. „Jetzt weiß ich, was Sie da oben denken“, sagt sie. „Sie denken: hoffentlich nicht.“
{dann interview #zeitung}
:nachwort
= druck
# Was davon stimmt
> An der Mauer des Friedhofs in Berlin-Lichtenberg wurden im März 1919 gefangene Arbeiter und Matrosen erschossen. Eine Tafel erinnert heute an die „Blutmauer“. Die Vossische Zeitung gab es bis 1934. Dass die Deutschen ihre Kriegsflugzeuge zerlegen mussten und dass jemand die Haufen kontrollierte, stimmt auch. Dora Lewin, ihre Platten und dieser Flug sind erfunden.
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
{ id: 'maass', ort: 'Königsberg', art: 'fest', zeit: '1921-02..1921-11', bei: 'osth schm werkst zirk', rolle: { kommissar: 'neu: maass' }, dann: 'trifft kommissar', wenn: '(geld >= 2 | scheune) & held = hannes', t: `
# Ladung für Kaunas
@ halle nacht | herr l nah homburg +lampe | kiste 56 92 s110 | kiste 70 92 s100 | du r leder
> 1921. Ein Herr mit Pelzkragen hat dir einen Brief geschrieben, den man nach dem Lesen verbrennen sollte. [scheune ? Er weiß, dass du mit einem Flugzeug umgehen kannst, das es nicht geben dürfte. | Er weiß, dass du nachts landen kannst.] Für einen Flug über die Grenze bietet er so viel, wie dein Vater in einem Jahr verdient, und zwar in Dollar.
herr: Vier Kisten für Kaunas. Nähmaschinen. Die Litauer haben jetzt einen Staat und keine Hosen.
> Zu dritt hebt ihr die erste in den Rumpf. Du hast in einer Schlosserei gelernt, was Eisen wiegt. Du sagst nichts. Er auch nicht.
! kaunas
:heim
@ halle nacht | kommissar ml | [hier.kaunas_zurueck ? kiste 56 92 s110 | doppel 60 70 s90 boden steht] | du r leder
{wenn hier.kaunas_geliefert}{dann geld +2, schuld +1, folge memel23 1923-01-16..1923-02-20}
{wenn hier.kaunas_geliefert}> Du bist zurück, bevor es hell wird. In deinem Handschuh steckt ein Umschlag, und an der Halle steht einer, der nicht der Herr mit dem Pelzkragen ist.
{wenn hier.kaunas_memel}{dann nerven -1, folge memel23 1923-01-16..1923-02-20}
{wenn hier.kaunas_memel}> Du bist zurück, bevor es hell wird, leicht wie eine Feder. An der Halle steht einer, der nicht der Herr mit dem Pelzkragen ist. Der ist, wie sich herausstellt, schon verhaftet.
{wenn hier.kaunas_zurueck}> Du rollst vor die Halle, mit allen vier Kisten. Dort steht einer, der nicht der Herr mit dem Pelzkragen ist. Er sieht zu, wie du aussteigst, und dann sieht er die Kisten an.
> Er heißt Maaß, ist Kriminalkommissar und putzt sich die Brille. Er wartet, bis du von selbst redest.
-> frage
:erwischt
{dann geld -2, nerven +2}
@ zelle | grenzer l weit | du r muede
> Drei Wochen sitzt du in Kaunas in einer Zelle mit einem Mann, der Pferde gestohlen hat, und einem Pferd, das er nicht hergeben wollte. Dann tauscht man dich gegen einen litauischen Schmuggler aus, mitten auf einer Brücke.
@ halle nacht | kommissar ml | du r leder
> Auf der deutschen Seite wartet ein Kriminalkommissar. Er heißt Maaß, putzt sich die Brille und wartet, bis du von selbst redest.
-> frage
:not
@ land nacht | kommissar ml +lampe | doppel 74 62 s110 boden steht | du l leder
> Gegen Morgen kommt jemand mit einer Laterne über das Rübenfeld. Er heißt Maaß und ist Kriminalkommissar. Er leuchtet in den Rumpf, sieht die Kisten, putzt sich die Brille und wartet, bis du von selbst redest.
-> frage
:bruch
{dann verwundet +1}
@ lazarett +betten | kommissar l | du r verband
> Als du aufwachst, sitzt ein Mann an deinem Bett. Er heißt Maaß und ist Kriminalkommissar. Er putzt sich die Brille und wartet, bis du von selbst redest.
:frage
?? Er weiß, dass etwas in den Kisten war, und er weiß, dass es Gewehre waren. Er weiß nur noch nicht, ob du es gewusst hast. Was sagst du ihm?
? Nichts. {schmuggel ~maass #akte, maass.weiss = 1} -> still
? Den Namen des Herrn mit dem Pelzkragen. {schmuggel ~maass #akte, schuld +1, maass.weiss = 2}
?> Er schreibt ihn auf. Er schreibt auch auf, wie lange du gezögert hast.
? Die Wahrheit. Du bist geflogen, und du hast es geahnt. {schmuggel ~maass #akte, vorstrafe #strafregister, geld -1}
?> Er setzt die Brille auf und schreibt mit. Es gibt eine Geldstrafe und einen Eintrag im Strafregister. Zum Abschied gibt er dir die Hand.
-> nachwort
:still
kommissar: Gut. Dann lege ich das einmal zu den Sachen, die Zeit haben.
:nachwort
= druck
# Was davon stimmt
> Deutschland musste nach dem Krieg Millionen Gewehre abliefern. Viele verschwanden vorher. Litauens Schützenbund, eine Miliz aus Freiwilligen, kaufte in Deutschland Waffen, wo er konnte, und ein Reiter ist wirklich das Wappen des Landes. Der Herr mit dem Pelzkragen, die Kisten und Kommissar Maaß sind erfunden.
` },
{ id: 'memel23', art: 'folge', zeit: '1923-01-16..1923-02-20', wenn: '(kaunas_geliefert | kaunas_memel) & held = hannes & hannes.lebt', t: `
= zeitung
@ [bei.fern ? stube schnee | strasse schnee] | fremder l weit +gewehr | fremder 30 weit +gewehr | fremder 44 weit +gewehr | du r +zeitung
# Memel von bewaffneten Zivilisten besetzt. Frankreichs Garnison übergibt die Stadt
> Tausend Männer sind über die Grenze gekommen, heißt es, in Bauernmänteln, mit grünen Bändern am Arm. Sie sagen, sie seien Aufständische aus der Gegend. Sie sprechen aber alle Litauisch, wie man es in Kaunas spricht. Die Gewehre, schreibt der Berichterstatter, seien deutsche.
{wenn kaunas_geliefert}> Du liest den Satz zweimal. Zwanzig Tote stehen darunter, von drei Seiten. Vierzig, fünfzig Gewehre waren in deinen Kisten. Man kann es nicht ausrechnen. Du versuchst es trotzdem.
{wenn kaunas_geliefert}{dann nerven +1}
{wenn kaunas_memel}> Du liest den Satz zweimal. Ein paar Gewehre fehlen ihnen dort. Die liegen dreißig Kilometer weiter im Fluss, und die Hechte wissen nichts damit anzufangen.
= druck
> Im Januar 1923 besetzten litauische Freiwillige das Memelland, das unter französischer Verwaltung stand. Litauen gab sie als Aufständische aus. 1.500 Gewehre dafür hatte der Schützenbund billig in Deutschland gekauft, mit Wissen der Reichswehr.
` },
{ id: 'kasulke', art: 'fest', zeit: '1923-11-10..1923-12-20', bei: 'berlin', held: 'alle', rolle: { nachbarin: 'neu: kasulke' }, dann: 'trifft nachbarin', t: `
@ treppe | nachbarin l | du r tasche
> Frau Kasulke von gegenüber steht im Treppenhaus. [kopf_bombe & !kopf_tor ? Sie wohnt erst seit vier Jahren hier. Vorher hatte sie eine Dachwohnung an der Frankfurter Allee. |] Sie bittet nicht. Sie sieht nur auf den Sack Kartoffeln, den du die Treppe hochträgst. [bill_kasulke ? Kohlen hat sie. Essen kann man sie nicht. | Ihre Ersparnisse reichen seit letzter Woche noch für ein Brot.]
?? Was tust du?
? Ihr die Hälfte der Kartoffeln geben. {kartoffeln ~kasulke, kasulke.bez +3}
?> Sie hält die Schürze auf und zählt nicht nach. Am Abend riecht das ganze Treppenhaus nach Bratkartoffeln.
? Guten Abend sagen und aufschließen. {kartoffeln_nein ~kasulke, kasulke.bez -2}
?> Als du dich umdrehst, ist ihre Tür schon zu. Am nächsten Tag grüßt sie nicht.
` },
{ id: 'odeonsplatz', ort: 'München', art: 'tag', zeit: '1923-11-09', bei: 'zirk junk', wahl: 'In München sein, wo etwas geschehen soll.', t: `
# Eine Minute
@ strasse | buerger23 l | toni23 ml nah froh | frau r weit | du mr
> In München ist an diesem Mittag die halbe Stadt auf der Straße. Vom Marienplatz kommt der Zug, zweitausend Mann, sagen die Leute, mit Hakenkreuzfahnen, und vorn der General Ludendorff. Du stehst in der Residenzstraße am Rand, neben einem Jungen mit einem leeren Einkaufsnetz.
> Sie singen. Vorn, wo die Straße auf den Odeonsplatz mündet, stehen Polizisten mit Stahlhelmen quer über das Pflaster.
! minute
:heim
{dann odeonsplatz}
{wenn hier.goering_geholfen}{dann goering.merkt = 2}
{wenn hier.odeon_polizist}{dann ruf_truppe +1}
{wenn hier.odeon_polizist | hier.odeon_junge}{dann folge gassl35 1934-04..1937-10}
@ strasse | frau 30 weit hinten | du 70 weit hinten geht
> Hinter der Feldherrnhalle führt eine schmale Gasse in die nächste Straße. Dort kauft jemand Kastanien. Er hat es knallen gehört und dachte, es sei eine Fehlzündung.
{wenn hier.odeon_junge}> Der Junge, der Toni heißt, hat einen Durchschuss im Oberarm und zwanzig Milliarden Mark in der Faust. Die Frau aus dem ersten Stock hat ihn verbunden. Sie ist einmal Krankenschwester gewesen. Dann hat sie den Nächsten verbunden, der hereingetragen wurde.
{wenn hier.goering_geholfen}> Du hast Göring das Bein abgebunden, bis sie ihn in die Einfahrt trugen. Er hat dich angesehen, als müsste er sich etwas merken. Bei Göring weiß man nie, ob das gut ist.
{wenn !hier.goering_geholfen}> Göring haben sie in eine Einfahrt getragen. Dort wohnt ein Möbelfabrikant namens Ballin. Er ist Jude. Er hat die Tür aufgemacht, und seine Frau hat den Mann verbunden.
{wenn hier.odeon_polizist}> Der Polizist Huber lebt. Vier seiner Kameraden leben nicht.
{wenn hier.odeon_fahne}> Der Mann mit der Fahne ist Bäcker. Um vier hat er keinen Teig gemacht, das weißt du, denn du hast ihn verbunden. Du hast nicht gefragt, was auf der Fahne steht.
{wenn hier.odeon_polizist & hier.odeon_fahne}> Einen von dieser und einen von jener Seite. Es war Zufall, sie lagen am nächsten. So wirst du es jedenfalls erzählen.
-> nachwort
:gefasst
{dann odeonsplatz, akte +1, nerven +1}
{wenn hier.goering_geholfen}{dann goering.merkt = 2}
{wenn hier.odeon_polizist}{dann ruf_truppe +1}
{wenn hier.odeon_polizist | hier.odeon_junge}{dann folge gassl35 1934-04..1937-10}
@ amt | beamter l | polizist r | du ml nah
> Bis zum Abend sitzt du auf einer Bank im Polizeipräsidium, zwischen einem Studenten mit Hakenkreuzbinde und einer Frau, die nur ihren Hund gesucht hat. Ein Beamter fragt jeden: Auf welcher Seite haben Sie gestanden?
held: Auf dem Gehsteig.
> Er schreibt es auf. Dann lässt er dich gehen.
-> nachwort
:getroffen
{dann odeonsplatz, verwundet +1, nerven +2}
@ lazarett +betten | schwester l | du m nah liegt hemd verband
> In der Klinik liegen sie nebeneinander, die mit den Binden und die mit den Helmen. Der Arzt geht von Bett zu Bett und fragt nicht, zu wem einer gehört.
> Dich hat eine Kugel im Arm getroffen, und niemand weiß, von welcher Seite. In der Zeitung zählen beide dich zu den anderen.
:nachwort
> Hitler wird zu fünf Jahren verurteilt und ist nach neun Monaten wieder frei. Alle halten die Sache damit für erledigt.
= druck
# Was davon stimmt
> Am 9. November 1923, gegen 12.45 Uhr, trafen in der Münchner Residenzstraße die Putschisten auf die Landespolizei. Wer zuerst schoss, wurde nie geklärt. Es dauerte weniger als eine Minute. Vier Polizisten, dreizehn Putschisten und ein Zuschauer starben dort, zwei weitere Putschisten beim Wehrkreiskommando. Göring wurde angeschossen und in das Haus des jüdischen Möbelfabrikanten Robert Ballin getragen. Dessen Frau Bella, eine frühere Krankenschwester, versorgte ihn. Die Ballins kamen 1938 trotzdem nach Dachau. Göring ließ sie nach einigen Tagen frei. Erst 1942 konnten sie Deutschland verlassen, und Bella Ballin starb im Januar 1943 auf dem Schiff. Hannes, Toni, Huber und der Bäcker sind erfunden.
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
{ id: 'november23', art: 'tag', zeit: '1923-11-09', bei: 'zirk', wahl: 'Den Lohn abholen, bevor er nichts mehr wert ist.', t: `
@ strasse | du ml tasche geht weit | koffer 40 92 s110 | koffer 52 92 s110 | frau r
> Der Lohn füllt zwei Säcke. Jetzt am Mittag reicht er für ein Paar Schuhe, am Abend nur noch für Schnürsenkel.
?? Der Händler hat noch zwei Paar. Welches nimmst du?
? Das kleine, für Lene. {lene.bez +1}
?> Es ist zwei Nummern zu groß. Lene stopft Zeitung hinein und zieht es drei Tage lang nicht aus.
? Das große, für dich. {}
?> Auf dem Preiszettel stehen zwölf Nullen. Die Schuhe halten sieben Jahre.
` },
{ id: 'kommission', ort: 'Johannisthal', art: 'fest', zeit: '1921-06', bei: 'werkst fabr', wenn: 'august.lebt & held = hannes', t: `
# Die Kommission
@ werkstatt | august l nah +schluessel | kiste 60 88 s110 | du r
> Juni 1921. In der Werkstatt deines Vaters steht ein Flugmotor von Mercedes. Er steht dort nicht, sagt dein Vater. Nach dem Friedensvertrag hätte er längst zerschlagen sein müssen, so wie die Tragfläche im Kohlenkeller und das Gewehr, das ein Kunde nie abgeholt hat.
{wenn stn = fabr}> Du bist am Sonnabend nach der Schicht gekommen, um beim Tragen zu helfen. Er will alles aufs Land bringen, nächste Woche.
> Dann hält ein Wagen im Hof. Ein belgischer Offizier steigt aus, mit einer Liste. In ganz Deutschland gehen sie so von Tür zu Tür.
august: Er sieht einen Raum nach dem anderen an. Wir haben vier. Verstehst du, was ich sage?
! kommission
:sauber
@ werkstatt | peeters l +buch | august ml froh | du r
> Er steht im Hof und sieht noch einmal zurück, auf vier Türen, die alle offen sind. Dein Vater hat Schweiß auf der Oberlippe und hält eine leere Tasse.
peeters: Ich komme nicht wieder. Es sind zu viele Türen in diesem Land. Aber ich weiß, wie ein Motor riecht, Herr Wieland.
> Am Abend wickelt ihr den Mercedes in Öltuch. Dein Vater redet dabei mit ihm.
{dann motor +1, geld +1, folge peeters40 1940-05-25..1941-05}
-> nachwort
:halb
@ werkstatt | peeters l +buch | august ml ernst | du r
> Zwei Männer mit einem Vorschlaghammer kommen am Nachmittag. Dein Vater besteht darauf, den Hammer selbst zu nehmen. Er schlägt einmal, daneben, und dann gibt er ihn dir.
{dann nerven +1, folge peeters40 1940-05-25..1941-05}
-> nachwort
:voll
@ werkstatt | peeters l +buch | gendarm ml weit | august 60 traurig | du r
> Es dauert bis zum Abend, alles zu zerschlagen, und dann kommt noch eine Rechnung über die Strafe. Dein Vater hängt sie neben das Schild „Wieland & Sohn“.
august: Eingerahmt hätte ich sie, wenn der Rahmen nicht so teuer wäre.
{dann schulden +1, nerven +1, folge peeters40 1940-05-25..1941-05}
:nachwort
= druck
# Was davon stimmt
> Nach dem Vertrag von Versailles musste Deutschland alle Militärflugzeuge und Flugmotoren abliefern. Offiziere aus den Siegerländern suchten danach, über 33.000 Mal, an manchen Tagen dreißigmal. Vieles wurde versteckt, in Scheunen, Kellern und unter Heu. Der Commandant Peeters und dieser Vormittag sind erfunden. Dinant ist es nicht: Dort erschossen deutsche Truppen im August 1914 mehr als sechshundert Einwohner.
` },
{ id: 'orgel', ort: 'Johannisthal', art: 'fest', zeit: '1922-09-20..1922-10-01', bei: 'werkst fabr', wenn: 'august.lebt & lene.lebt & held = hannes', t: `
# Pfeifen aus Zink
@ kirche abend | pfarrer l nah | august ml +schluessel | du r | lene 62 weit
> Die Kirche hat seit fünf Jahren eine Lücke. 1917 kamen Männer mit Säcken und nahmen die Zinnpfeifen aus der Orgel mit, für den Krieg. Jetzt hat die Gemeinde neue gekauft, aus Zink, weil Zinn niemand bezahlen kann.
> Das Gebläse habt ihr gerichtet, dein Vater und du. Der Orgelbauer für den Rest hat abgesagt, sein Preis galt nur bis Dienstag.
pfarrer: Morgen ist Erntedank. Sie hören doch auch, ob ein Motor rund läuft, Herr Wieland?
> Lene ist mitgekommen. Sie hört die Orgel nicht. Aber sie legt die flache Hand an das Holz, wie man eine Hand an ein Pferd legt, und wartet.
! orgel
:rein
@ kirche | lene l nah froh | august 34 weit | pfarrer 56 weit | du r
> Am Sonntag sitzt ihr in der letzten Reihe. Die Orgel fängt an, und es ist, als ginge irgendwo eine Tür auf. Lene hat beide Hände auf der Bank vor ihr, und du siehst an ihren Fingern, was gespielt wird.
lene (froh): Das Tiefe ist im Holz. Das Hohe ist nur in den Zähnen.
> Dein Vater sagt nichts. Er sieht auf seine Schuhe, und seine Uhr hat er zum ersten Mal zu Hause gelassen.
{dann nerven -2, august.bez +1, lene.bez +2}
-> nachwort
:schief
@ kirche | lene l nah lacht | august 34 weit | pfarrer 56 weit | du r
> Am Sonntag sitzt ihr in der letzten Reihe. Bei „Nun danket alle Gott“ jault es, einmal in jeder Strophe, immer an derselben Stelle. Der Pfarrer singt lauter.
> Lene merkt es an den Gesichtern. Sie beißt sich in den Handschuh, dann dein Vater, dann du. Ihr müsst vor dem Segen hinausgehen.
{dann nerven -1, august.bez +1, lene.bez +2}
:nachwort
= druck
# Was davon stimmt
> 1917 beschlagnahmte die Heeresverwaltung die sichtbaren Zinnpfeifen vieler Orgeln, und auch die Glocken holte sie. Danach setzte man oft billigere Pfeifen aus Zink ein. Stimmen zwei Töne fast überein, schwillt ihr Klang an und ab, das nennt man Schwebung. Man kann sie mit der Hand spüren, und Orgeln werden bis heute danach gestimmt. Diese Orgel und dieser Abend sind erfunden.
` },
{ id: 'billionen', ort: 'Johannisthal', art: 'fest', zeit: '1923-11-15..1923-11-22', bei: 'werkst fabr', wenn: 'august.lebt & held = hannes', rolle: { nachbarin: 'neu: kasulke' }, dann: 'trifft nachbarin', t: `
# Billionen
@ werkstatt abend +tisch | august l nah +buch | du r
> November 1923. Seit dem 15. gibt es eine neue Mark, und für eine davon wollen sie eine Billion von den alten. Dein Vater schlägt das Kassenbuch zu. Vorher blättert er es noch einmal durch, von Januar an.
{wenn stn = fabr}> Du kennst jede Seite. Abends nach der Fabrik hast du bei ihm weitergearbeitet, weil ein Lohn allein nicht mehr reichte.
> Ein Name steht vorn auf dem Deckel, mit Bleistift. Frau Kasulke von gegenüber hat ihm im Sommer 1920 zweihundert Mark geliehen, ihr ganzes Sterbegeld. Damals bekam man dafür elf Zentner Kohlen.
august: Geld zurückgeben ist leicht, Hannes. Die Frage war das ganze Jahr nur, welches.
! billionen
:satt
@ werkstatt | august l froh +schluessel | mathilde ml | du r
> Ihr macht Inventur. Es sind Dinge da, die man anfassen kann. Dein Vater schreibt sie auf eine neue Seite, und die Zahlen sind auf einmal so kurz, dass er hinter jede einen Strich macht, damit sie nicht so allein dasteht.
{dann geld +2, schulden -1, august.bez +1}
-> folgen
:knapp
@ werkstatt | august l muede +schluessel | mathilde ml | du r
> Ihr macht Inventur, und sie dauert nicht lange. Das Schild hängt noch. Deine Mutter hat ihren Ehering noch, das hatte sie im Oktober schon anders beschlossen.
{dann august.bez +1}
-> folgen
:pleite
@ werkstatt | august l traurig | mathilde ml traurig | kiste 60 88 s80 | du r
> Mit dem Papier aus der Kasse kann man den Ofen genau einen Abend lang heizen. Es brennt schlecht, sagt deine Mutter, das sei die Farbe. Die Drehbank holt am Montag ein Händler.
{dann geld -2, schulden +1, nerven +1}
:folgen
{wenn hier.bill_dollar}> Wegen der Dollars kommt noch ein Brief vom Amt. Die Strafe steht in alter Mark darin. Dein Vater bezahlt sie mit einem einzigen Schein und lässt sich eine Quittung geben.
{wenn hier.bill_dollar}{dann akte +1}
{wenn hier.bill_klavier}> Das Klavier steht jetzt in der Küche, weil die Treppe es nicht weiter hinaufließ. Deine Mutter kann drei Lieder. Sie spielt sie leise, und bei jedem Fehler sagt sie Entschuldigung.
{wenn hier.bill_klavier}{dann mathilde.bez +1}
{wenn hier.bill_witwe}{dann ruf_grund +1, folge naehmantel 1924-01..1924-12}
{wenn hier.bill_kasulke}@ treppe | nachbarin l nah | du r | kiste 60 88 s60
{wenn hier.bill_kasulke}> Frau Kasulke hat im Keller einen Zettel an die Kohlen gehängt: „Bezahlt. Wieland.“ Es sieht aus, als wäre es eine Warnung.
{wenn hier.bill_kasulke}{dann nachbarin.bez +3, geld -1}
{wenn hier.bill_papier}@ treppe | nachbarin l nah traurig | du r
{wenn hier.bill_papier}> Frau Kasulke hat die zwei Hunderter in ihren Türrahmen geklebt, von innen, gegen den Zug. Man sieht sie, wenn sie die Tür aufmacht. Sie macht sie jetzt selten auf.
{wenn hier.bill_papier}{dann nachbarin.bez -3, schuld +1}
{wenn hier.bill_offen}> Frau Kasulke hat nicht noch einmal gefragt. Dein Vater radiert ihren Namen auf dem Deckel nicht aus.
{wenn hier.bill_offen}{dann nachbarin.bez -1, schuld +1}
= druck
# Was davon stimmt
> Die Dollarkurse am Morgen sind die echten, die am Nachmittag geschätzt. Viele Geschäfte schlossen über Mittag und öffneten mit neuen Preisen. Handwerker ließen sich in Kohlen, Eiern und Klavieren bezahlen. Vor Gericht galt fast bis zuletzt: Mark ist gleich Mark. Wer Schulden hatte, war sie los, und wer gespart hatte, stand vor dem Nichts. Erst 1925 gab ein Gesetz den Gläubigern einen kleinen Teil zurück. Das Kassenbuch und die Kunden sind erfunden.
` },
{ id: 'lohngeld', ort: 'Dessau', art: 'tag', zeit: '1923-11-09', bei: 'junk', wahl: 'Das Lohngeld fliegen, von Berlin nach Dessau, bevor es nichts mehr wert ist.', t: `
# Lohngeld
@ flugplatz | kassierer l nah | kiste 40 92 s100 | kiste 52 92 s90 | f13 76 66 s120 boden steht | du mr leder haube
> 9. November 1923. In Dessau warten die Arbeiter der Junkers-Werke auf ihren Lohn. Er liegt in Berlin in der Reichsbank, in neun Waschkörben, die der Kassierer in Kisten umgepackt hat. Mit der Bahn käme er am Abend an. Dann wäre er noch die Hälfte wert.
kassierer: Um zwei wird der Dollar neu festgesetzt. Bis dahin ist das hier Brot. Danach ist es Tapete.
> Er steigt ein und setzt sich auf zwölfhundert Billionen. An seinen Schuhen fehlen die Sohlen, er hat Pappe hineingelegt.
! lohngeld
:heim
@ fabrik | pfoertner l weit | menge 40 94 s90 | kassierer mr | du r leder barhaupt
{wenn hier.lohn_frueh}{dann ruf_truppe +2, ruf_grund +1}
{wenn hier.lohn_frueh}> Sie bilden eine Kette vom Flugzeug bis zum Tor. Der Kassierer zahlt im Laufen aus, bündelweise, ohne zu zählen, denn Zählen dauert zu lange. Die Frauen stehen mit Körben bereit und rennen. Als um zwei die Tafel beim Bäcker gewischt wird, ist sein Laden schon leer. §brote Brote. Eine der Frauen gibt dir im Vorbeirennen einen Kuss und einen Kanten.
{wenn hier.lohn_spaet}> Der Bäcker hat den Schwamm noch in der Hand. Auf der Tafel steht die neue Zahl, sie passt nicht mehr in eine Zeile. Der Kassierer zahlt aus. Niemand rennt. Eine Frau legt ihr Bündel in den Kinderwagen und deckt es zu, als könnte es frieren. §brote Brote sind es noch.
> Als alle fort sind, findest du unter dem hinteren Sitz ein Bündel, das aus der offenen Kiste gerutscht ist. Es sind drei Billionen.
?? Niemand vermisst es. In vier Tagen ist es Papier. Was machst du damit?
? Dem Kassierer hinterhertragen. {ruf_truppe +1}
?> Er steht im leeren Büro und rechnet. Drei Billionen haben ihm gefehlt, und er hätte sie morgen von seinem Gehalt ersetzt. Er sagt nicht danke. Er setzt sich.
? Davon Schuhe kaufen, bevor der Laden schließt. {lene.bez +1, schuld +1}
?> Es ist ein kleines Paar, das einzige, das er noch hat. Du schickst es Lene. Sie stopft Zeitung hinein und zieht es drei Tage lang nicht aus.
? Dem Kassierer davon Sohlen machen lassen und ihm sagen, es sei von allen. {geld -1, ruf_truppe +1, nerven -1}
?> Er trägt die Schuhe am Montag und geht darin wie auf Eiern. Am Dienstag fragt er, wer „alle“ seien. Du sagst, du hättest die Liste verlegt.
-> nachwort
:not
@ land rauch | f13 70 66 s120 boden steht | kassierer l weit geht +koffer | bauer 34 weit | pferd 46 88 s80 | du r leder haube
> Der Kassierer fährt auf dem Mistwagen mit den Kisten davon, aufrecht wie ein General. Am Abend schickt er dir ein Telegramm: „Angekommen. Reicht für Streichhölzer. Danke.“ Das Telegramm hat fünfzig Milliarden gekostet.
-> nachwort
:bruch
{dann verwundet +1, nerven +1}
@ wald | bruch 66 82 s110 | kassierer l verband | du r leder verband
> Zwischen den Bäumen hängen Geldscheine, tausende, bis hoch in die Wipfel. Am Nachmittag kommen Kinder und lesen sie auf, zum Basteln.
:nachwort
= druck
# Was davon stimmt
> Am 9. November 1923 kostete ein Dollar 628 Milliarden Mark, am 15. November 4,2 Billionen. Löhne wurden in Körben ausgezahlt, zuletzt jeden Tag, und mittags warteten die Familien am Werkstor. Hunderte Städte und Firmen druckten sich eigenes Notgeld, weil das staatliche nicht reichte. Dieser Flug und der Kassierer sind erfunden. Sechs Tage später kam die Rentenmark: eine neue für eine Billion alte.
` },
{ id: 'fahrgaeste', ort: 'Dessau', art: 'fest', zeit: '1922-07', bei: 'junk', t: `
# Vier Fahrgäste
@ flugplatz | rat l nah +hut | schulze 32 nah froh | dame 47 | f13 76 66 s120 boden steht | du r leder haube
> Juli 1922, kurz vor vier. Vier Leute steigen in dein Flugzeug: ein Kommerzienrat, der um fünf in Berlin sein muss. Ein Filmschauspieler mit Schal. Eine Dame mit Dackel. Und Frau Schulze aus Roßlau, siebzig, die noch nie im Leben Eisenbahn gefahren ist. Den Flug hat ihr der Schwiegersohn geschenkt. Er hofft nichts, sagt er, er meint es gut.
schulze: Wo kann man hier das Fenster aufmachen?
! fahrgaeste
:heim
@ flugplatz | rat l nah zorn | schulze ml froh | dame 48 weit | f13 78 64 s100 boden steht | du r leder barhaupt
{wenn hier.fahrgaeste_elend}{dann ruf_presse -1}
{dann folge schulze27 1926-05..1928}
{wenn hier.fahrgaeste_elend}> Der Filmschauspieler küsst den Boden, so wie er es in „Der schwarze Falke“ gemacht hat, nur echter. Der Dackel läuft im Kreis. Frau Schulze ist die Einzige, die noch Farbe hat.
{wenn hier.fahrgaeste_ruhig}{dann ruf_presse +1}
{wenn hier.fahrgaeste_ruhig}> Der Dackel muss geweckt werden. Der Filmschauspieler gibt dir ein Autogramm, um das du nicht gebeten hast.
{wenn !hier.fahrgaeste_durch}> Aber es ist zehn nach fünf, und der Kommerzienrat steht vor dir, die Uhr in der Hand.
{wenn !hier.fahrgaeste_durch}rat: Dieser Termin war vierhunderttausend Mark wert, junger Mann! Was gedenken Sie dazu zu sagen?
{wenn hier.fahrgaeste_durch}> Es ist zehn vor fünf. Der Kommerzienrat ist pünktlich. Er steht vor dir und hält den Hut so, dass man seine Weste nicht sieht.
{wenn hier.fahrgaeste_durch}rat: So kann ich mich dort nicht zeigen! Was gedenken Sie dazu zu sagen?
? „Ihr Hut sitzt tadellos.“ {ruf_presse +1}
?> Er öffnet den Mund, schließt ihn, setzt den Hut auf und geht. Am Zaun dreht er sich um. „Dienstag“, ruft er. „Dieselbe Uhrzeit. Und ohne den Hund!“
? Dich entschuldigen und ihm die Fahrt zur Bank bezahlen. {geld -1, ruf_presse +1}
?> Die Droschke kostet dich einen halben Wochenlohn. Im August steht in der Zeitung, dass die Bank, bei der er war, geschlossen hat. Er schickt dir eine Kiste Zigarren ohne Brief.
? „Der Himmel hat keinen Fahrplan, Herr Kommerzienrat. Nur wir.“ {}
?> Der Satz spricht sich herum. Im Herbst hängt er im Büro in Dessau an der Wand, und der Direktor behauptet, er sei von ihm.
@ flugplatz | schulze ml nah froh | du mr leder barhaupt
schulze: Und wann geht es zurück? Mein Schwiegersohn holt mich nämlich nicht ab. Der hat gar nicht damit gerechnet.
-> nachwort
:not
@ land regen | f13 72 66 s120 boden steht | rat l zorn | schulze ml froh | du r leder haube
> Der Kommerzienrat geht auf der Wiese auf und ab und schreibt im Kopf Briefe. Der Filmschauspieler hält die Kuh für einen Stier. Frau Schulze findet, so eine Landpartie hätte sie sich allein nie geleistet.
-> nachwort
:bruch
{dann nerven +1, ruf_presse -1}
@ flugplatz | f13 66 74 s120 boden steht kaputt | schulze l | rat ml verband zorn | du r leder verband
> Alle vier gehen auf eigenen Beinen davon, der Dackel voran. Frau Schulze gibt dir die Hand. „Das nächste Mal machen Sie es bestimmt besser“, sagt sie. Du merkst, dass sie das wirklich glaubt.
:nachwort
= druck
# Was davon stimmt
> Die Junkers F 13 von 1919 war das erste Verkehrsflugzeug ganz aus Metall. Vier Fahrgäste saßen in einer geheizten Kabine mit Gurten und Polstern, die beiden Flieger davor im Freien. Ein Flugschein kostete mehr als eine Bahnkarte erster Klasse. Tüten lagen bereit. Der Flug, die Fahrgäste und der Film sind erfunden.
` },
{ id: 'fluss', ort: 'Río Magdalena', art: 'fest', zeit: '1920-10..1923', bei: 'kol', t: `
# Río Magdalena
@ hafen | mecha l nah | see 72 66 s120 boden steht | du mr hemd barhaupt
> Der Magdalena führt Hochwasser und trägt halbe Wälder zum Meer. Ihr fliegt trotzdem. Unter dem Sitz liegen vierzig Kilo Post, für die der Dampfer eine Woche braucht. Oben bekommt sie nasse Ecken, unten bekäme sie Krokodile.
mecha: Wenn ein Baumstamm Augen hat, Hannes, dann ist es keiner. Das ist die ganze Navigation.
! magdalena
:heim
{wenn hier.fluss_geholt}-> geholt
{wenn hier.fluss_post}-> post
{dann nerven +1}
@ fluss abend | mecha l | du r hemd barhaupt
> In Calamar schicken sie ein Boot. Es kommt am nächsten Morgen zurück, leer. Auf der Sandbank habe ein Hemd gelegen, sagen sie, ordentlich zusammengefaltet. Vielleicht hat ihn ein Fischer geholt. Man sagt dir das so oft, bis du aufhörst zu fragen.
-> nachwort
:post
{dann ruf_truppe +1}
@ fluss | fremder l weit hemd barhaupt | krokodil 60 88 s90 | du r hemd barhaupt
> Am Abend holt ihn ein Boot. Er sitzt auf dem Postsack und will ihn nicht hergeben. Sieben Briefe haben Bissspuren. Du stempelst sie selbst: „Durch Krokodil beschädigt.“ Zwei Empfänger lassen sie rahmen.
-> nachwort
:geholt
{dann gerettet +1, kunst +1}
@ hafen abend | aurelio l sitzt nah +buch | mecha ml | du r hemd barhaupt
> Er heißt Aurelio, ist Lehrer in Mompox und sammelt Käfer. Sein Boot ist gekentert, seine Leute sind weitergerudert. Er hat vier Tage auf der Sandbank gesessen und die Zeit genutzt: In dem Notizbuch sind dreiundvierzig Käfer, jeder mit der Lupe gezeichnet, jeder mit einer Nadel an seiner Seite.
> Einen schenkt er dir, grün wie eine Flasche. Er sitzt noch heute auf dem Armaturenbrett. Den vierundvierzigsten hält er lange ins Licht.
aurelio: Den hier kennt niemand. Er müsste nach Bogotá, ins Museum. Aber für ein Paket habe ich kein Geld, señor. Nicht einmal für einen Brief.
?? Fremde Fracht ohne Marke ist verboten, und du hast drei Kilo zu viel an Bord. Nimmst du den Käfer mit?
? Ja, in deiner Brusttasche. {folge kaefer 1926-03..1931, ruf_truppe +1}
?> In einer Streichholzschachtel, mit einem Zettel: „Zerbrechlich. Hat Flügel, darf nicht fliegen.“ Du gibst sie in Girardot dem Schaffner der Bahn, und der trägt sie weiter, ebenfalls in der Brusttasche.
? Nein. Vorschrift ist Vorschrift. {}
?> Er nickt und legt den Käfer zurück ins Buch, zwischen zwei Seiten. „Er hat Zeit“, sagt er. „Er ist sehr alt, als Art.“
-> nachwort
:not
@ fluss | see 70 64 s110 boden steht | mecha l | du ml hemd barhaupt
> Der Kapitän des Raddampfers zieht euch an einem Tau hinter sich her und lässt an Deck Kaffee servieren. Er hat acht Jahre lang gehört, dass Flugzeuge die Zukunft sind. Er fährt so langsam, wie es nur geht.
-> nachwort
:bruch
{dann verwundet +1, nerven +1}
@ fluss | bruch 66 76 s110 | mecha l | du ml hemd verband
> Ihr sitzt auf dem einen Schwimmer, der noch oben ist, und singt, damit nichts näher kommt. Euch gehen die Lieder aus, kurz bevor das Boot da ist.
:nachwort
= druck
# Was davon stimmt
> Die SCADTA, 1919 in Barranquilla von Deutschen und Kolumbianern gegründet, war eine der ersten Fluggesellschaften der Welt. Ihre Junkers F 13 auf Schwimmern folgten dem Magdalena ins Landesinnere und brauchten dafür Stunden, die Dampfer eine Woche und mehr. Aurelio, seine Käfer und die Bissspuren sind erfunden.
` },
{ id: 'flugtag', ort: 'Leipzig', art: 'fest', zeit: '1922-08', bei: 'zirk', t: `
# Flugtag
@ tribuene | direktor l nah spricht | resi ml nah leder froh | menge 46 98 s90 vorn | du r leder haube
> Ein Sonntag im August 1922 auf der Wiese von Mockau. Zehntausend Leute, eine Kapelle, Bier. Auf dem Plakat stehst du oben und Resi Thaler darunter, obwohl sie besser fliegt. Sie ist dreiundzwanzig und hat das Fliegen gelernt, indem sie zwei Jahre lang Flugzeuge geputzt hat.
direktor: Ballons, Mehl, Leine, dann ihr beide zusammen, dann der Looping! Ohne Looping keine Gage! Der Looping steht auf dem Plakat!
resi (froh): Er sagt das jeden Sonntag. Wenn er stirbt, schreiben wir es ihm auf den Stein.
! flugtag
:heim
{wenn hier.flugtag_absturz}-> absturz
{wenn hier.flugtag_gestoppt}-> draht
@ zelt abend +tisch | direktor l nah | resi ml leder | du r leder barhaupt
> Der Direktor zählt Scheine und ist mit der Hälfte zufrieden. Mehr war er noch nie.
-> nachwort
:draht
{dann folge resi_wieder 1926-04..1932}
@ flugplatz | resi ml nah leder ernst | direktor l zorn | doppel 76 64 s100 boden steht | du r leder barhaupt
> Resi steht neben ihrer Maschine und hält den Draht in der Hand. Er war bis auf zwei Fasern durch. Hinter dem Zaun pfeift das Publikum. Man will den Looping sehen oder das Geld.
direktor (zorn): Zehntausend Leute! Wer bezahlt mir das?
? „Ich. Zieh es mir ab.“ {geld -1, ruf_presse +1}
?> Er zieht es dir ab, bis auf den letzten Pfennig. Abends steht vor deinem Wohnwagen ein Teller mit Spiegeleiern, darauf eine Serviette mit einem Kreuz aus Draht.
? Auf den Kasten steigen und den Leuten den Draht zeigen. {kunst +1, ruf_presse +2}
?> Du hältst ihn hoch und sagst nur, was es ist. Es wird sehr still. Dann fängt einer an zu klatschen, ein Dachdecker, wie sich herausstellt. Er hat gewusst, was das heißt.
? „Du. Und den neuen Draht auch.“ {geld -1, ruf_truppe +1}
?> Er kürzt dir die Gage und kauft den Draht. Er kauft den billigsten. Resi bringt ihn zurück und kauft einen anderen.
-> nachwort
:absturz
{dann nerven +2, schuld +2, folge resi_haube 1924-08..1930}
@ tribuene | menge 40 98 s90 vorn | direktor l nah angst | bruch 66 70 s80 | du r leder barhaupt
> Die Kapelle spielt weiter, weil ihr niemand gesagt hat, dass sie aufhören soll. Auf der Wiese stehen vier Männer mit einer Plane. Ein Kind fragt, ob das zum Programm gehört.
direktor: Sie müssen noch einmal hinauf, Wieland. Irgendetwas. Eine Runde. Man kann die Leute doch nicht so nach Hause schicken!
?? Er weint, während er es sagt. Was tust du?
? Du fliegst eine Runde. Ganz ohne Kunst. {nerven +1, kunst +1}
?> Eine einzige, flach und langsam. Unten nehmen sie die Hüte ab, erst ein paar, dann alle. Von oben sieht es aus, als würde die Wiese heller.
? Nein. Du gehst zu der Plane. {nerven +1}
?> Ihre rote Haube liegt daneben, ganz sauber. Du nimmst sie mit, weil sonst jemand darauftritt.
-> nachwort
:not
@ land | doppel 70 62 s110 boden steht | junge_ l lacht | du ml leder haube
> Am Vergaser klebt ein Fetzen blauer Gummi. Zwanzig Kinder kommen über das Feld gerannt und wollen wissen, wie der Trick geht. Resi fliegt ihren Looping an diesem Tag nicht, weil sie dich suchen geht. Am Abend findet sie den Draht.
-> nachwort
:bruch
{dann verwundet +1}
@ tribuene | bruch 64 74 s110 | menge 40 98 s90 vorn | resi l nah leder | du ml leder verband
> Du hängst kopfüber in den Gurten, geschmückt wie ein Weihnachtsbaum. Das Publikum tobt. Resi schneidet dich los und findet dabei an ihrer eigenen Maschine einen Draht, der auch fast durch ist.
:nachwort
= druck
# Was davon stimmt
> Nach 1919 zogen arbeitslose Kampfflieger als Kunstflieger durch das Land, mit alten Maschinen, für die es keine Ersatzteile gab. Zehntausende kamen, und Abstürze vor Publikum waren häufig. Auch Frauen flogen Kunstflug, Thea Rasche und Liesel Bach ein paar Jahre später mit großem Erfolg. Resi Thaler, der Direktor und dieser Sonntag sind erfunden.
` },
{ id: 'kufen', ort: 'Fili bei Moskau', art: 'fest', zeit: '1923-02', bei: 'mosk', t: `
# Auf Kufen
@ halle schnee | wera l nah +koffer | arbeiter ml kittel pelzmuetze +kanne | f13 72 70 s120 boden steht | du r mantel pelzmuetze
> Februar 1923, einunddreißig Grad Kälte. Am Hallentor steht eine Ärztin mit einer Kiste, in Watte gepackt. Wera Pawlowna ist vier Stunden durch den Schnee gegangen. In einem Dorf hinter Swenigorod haben fünf Kinder Diphtherie, eine Krankheit, bei der einem der Hals zuwächst. In der Kiste ist Serum. Der Schlitten dorthin braucht zwei Tage. Die Kinder haben einen.
> Der Werkleiter ist in Moskau. Fragen kann man ihn nicht. Der Schmied gießt schon heißes Öl in den Motor.
! kufen
:heim
{dann gerettet +1, nerven -1, folge sow_ei 1945-12..1948-12}
@ buero schnee | herr l nah | reporter ml +brief | du r mantel pelzmuetze
> Drei Tage später sitzt der Werkleiter hinter seinem Schreibtisch, und neben ihm steht ein Mann von der Zeitung. In Moskau erzählt man sich, ein Flugzeug ohne Räder habe fünf Kinder gerettet.
herr: Ich habe dem Genossen schon erklärt, dass es hier kein Flugzeugwerk gibt und folglich auch kein Flugzeug. Nicht wahr, Herr Wieland? Wo waren Sie am Mittwoch?
-> frage
:bleibt
{dann gerettet +1, nerven -1, folge sow_ei 1945-12..1948-12}
@ stube schnee | alter_ l | mutter_ ml | kind m sitzt froh | du r mantel barhaupt
> Vier Tage bist du eingeschneit. Du schläfst auf dem Ofen, zwischen einem Huhn und einem Großvater. Am zweiten Tag trinkt der Kleinste wieder. Am dritten sitzt er auf deinem Schoß und dreht an deiner Fliegerbrille. Am vierten machen zwölf Männer unter dem Motor ein Feuer, tragen ihn beinahe, und er springt an.
@ buero schnee | herr l nah | reporter ml +brief | du r mantel pelzmuetze
> In Fili sitzt der Werkleiter hinter seinem Schreibtisch, und neben ihm steht ein Mann von der Zeitung.
herr: Ich habe dem Genossen schon erklärt, dass es hier kein Flugzeugwerk gibt und folglich auch kein Flugzeug. Nicht wahr, Herr Wieland? Wo waren Sie die ganze Woche?
:frage
?? Der Mann von der Zeitung hat den Bleistift gespitzt. Der Werkleiter sieht dich an wie jemand, der gleich niest. Was sagst du?
? „Im Bett. Ich hatte Schnupfen.“ {ruf_truppe +1}
?> Der Mann von der Zeitung schreibt es auf. Er heißt Mischa, erfährst du beim Hinausgehen, und seine Schwester wohnt hinter Swenigorod. Er schüttelt dir die Hand, bis sie wehtut.
? „In einem Dorf. Fragen Sie Wera Pawlowna.“ {ruf_presse +1, ruf_truppe -1}
?> Am Sonntag steht es in der Zeitung, mit einer Zeichnung, auf der das Flugzeug lacht. Die Siegermächte fragen in Berlin an, was für ein Flugzeug das sei. Berlin antwortet, die Russen hätten schon immer viel Phantasie gehabt.
? „Wenn es kein Flugzeug gibt, war ich auch nirgends.“ {kunst +1}
?> Der Mann von der Zeitung lacht als Erster. Der Werkleiter überlegt noch zwei Tage, ob das jetzt frech war.
-> nachwort
:not
@ schnee | f13 70 66 s110 boden steht | wera l weit geht +koffer | du r mantel pelzmuetze
> Sie ist die ganze Nacht gegangen. Eines der Kinder hat sie nicht mehr rechtzeitig erreicht, die anderen vier leben. Sie schreibt dir das auf einer Karte und setzt darunter: „Zu Fuß wären es fünf gewesen.“ Du brauchst eine Weile, bis du verstehst, dass sie sich bedankt.
-> nachwort
:bruch
{dann verwundet +1, nerven +1}
@ schnee | bruch 66 78 s110 | wera l nah +koffer | du ml mantel verband
> Wera Pawlowna klettert aus dem Schnee, schüttelt die Kiste, horcht und nickt. Nichts zerbrochen. Dann verbindet sie dir den Kopf und geht los. Bauern holen sie unterwegs mit einem Schlitten ein. Vier der fünf Kinder leben.
:nachwort
= druck
# Was davon stimmt
> Junkers unterschrieb im Dezember 1922 in Moskau einen Vertrag und übernahm in Fili eine leere Fabrik, um dort Flugzeuge für die Rote Armee zu bauen. In Deutschland war das verboten. Beide Seiten hielten es so geheim, wie es ging. Die F 13 gab es mit Rädern, Schwimmern und Kufen, und in Russland flog sie auch als Ambulanz. An Diphtherie starben damals jedes Jahr Zehntausende Kinder, das Serum gab es seit 1894. Wera Pawlowna, das Dorf und dieser Flug sind erfunden.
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

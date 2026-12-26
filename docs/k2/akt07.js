(() => {
'use strict';
/* Akt VII: Gleichschritt, 1933–1936.
   Das Hakenkreuz wird genannt und gezeigt, wo es damals zu sehen war. */
K2.akt({ nr: 7, titel: 'Gleichschritt', zeit: '1933..1936-07', frage: 'Waren Sie Mitglied der NSDAP? Seit wann?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1934-06-30': ['Hitlers eigene Schlägertruppe, die SA, ist ihm zu mächtig geworden. Seit dem Morgen werden ihre Führer verhaftet und erschossen. In Berlin ist es heiß, und die Leute packen die Badesachen ein.', 'Was tust du an diesem Samstag?'],
},
fakten: {
  nanni_fort36: 'Du hast 1936 ein Mädchen namens Nanni quer durch Berlin zum Zug gebracht, bevor sie nach Marzahn musste.', nanni_allein36: 'Am Anhalter Bahnhof bist du 1936 auf den Mann zugegangen, der euch folgte, und Nanni ging allein durch die Sperre.', nanni_marzahn36: 'Das Mädchen Nanni kam 1936 auf das Rieselfeld in Marzahn, zu ihrer Mutter.', nanni_nein36: 'Du hast 1936 abgelehnt, ein Mädchen namens Nanni zum Zug zu bringen.',
  eismann36: 'Im Kaufhaus Wertheim stand 1936 ein Mann hinter dir, dem das Eis auf den Schuh tropfte.', gewitter36: 'Im Haus Vaterland hast du 1936 ein Gewitter hinter Glas gesehen, während dich einer suchte.', faehnchen36: 'Ein SS-Mann hat Nanni 1936 am Bahnhof ein Hakenkreuzfähnchen geschenkt, weil er sie für eine Engländerin hielt.',
  rosa_fort: 'Die Ärztin Rosa Hirsch ist 1933 nach Haifa gegangen, und du hast sie zum Zug gebracht.', rosa_blieb: 'Die Ärztin Rosa Hirsch ist 1933 in Berlin geblieben.', himmel_foto: 'In der Bibel deiner Mutter liegt ein Foto vom Himmel, auf dem HUNGER steht.',
  pahl_schwester: 'In einem Göttinger Kino hat dich die Schwester von Leutnant Pahl gefragt, wie ihr Bruder starb.', pahl_kino: 'Leutnant Pahl hatte nach dem Krieg ein Kino in Göttingen und starb dort jeden Abend um acht.',
  akte_gelesen: 'Du hast deine eigene Akte gelesen, weil ein Beamter für fünf Minuten Wasser holen ging.',
  parteibuch: 'Du bist in die NSDAP eingetreten.', kein_parteibuch: 'Du hast den Aufnahmeantrag der NSDAP nicht unterschrieben.', arm_oben: 'Du hast 1934 den Arm gehoben.', arm_unten: 'Du hast 1934 als Einziger in der Reihe den Arm nicht gehoben.',
  columbia_gesehen: 'Du hast vom Flugzeug aus in den Hof des Columbia-Hauses gesehen.', august_haft: 'Dein Vater war 1933 in Haft.', august_geholfen: 'Du hast für deinen Vater 1933 bei einem alten Kommandeur vorgesprochen.', lene_gerettet: 'Der alte Arztbrief hat Lene 1934 vor der Zwangssterilisation bewahrt.', lene_operiert: 'Lene wurde 1934 zwangssterilisiert.',
  lene_versteckt: 'Du hast Lene 1934 aus Berlin fortgebracht, bevor der Bescheid kam.', dorf_bezahlt: 'Du hast 1934 für das Foto aus dem Baltikum bezahlt.', dorf_akte: 'Das Foto aus dem Baltikum liegt bei deiner Personalakte.', datum_entdeckt: 'Ein Beamter hat 1935 dein falsches Geburtsdatum entdeckt.', ahnen_sauber: 'Dein Ahnenpass ist vollständig.', ahnen_gefaelscht: 'In deinem Ahnenpass steht ein erfundener Großvater.', ahnen_luecke: 'In deinem Ahnenpass fehlt ein Großvater.',
  vier_buch: 'Du hast am 30. Juni 1934 das Wachbuch aus Willis Kammer mitgenommen.', wachbuch34: 'Du hast das Wachbuch aus Willis Sturmlokal versteckt, mit allen Namen vom Juni 1933.', buch_wasser34: 'Das Wachbuch aus Willis Sturmlokal liegt seit 1934 in der Dahme.', zabel_wahr: 'Willi hat Frau Zabel 1934 gesagt, wie ihr Sohn gestorben ist.', name_zabel: 'Willi ist 1934 unter dem Namen eines Toten durch die Sperre gekommen: Fritz Zabel.', willi_haft34: 'Willi saß nach dem 30. Juni 1934 im Keller der Kaserne in Lichterfelde und hat überlebt.',
  koffer: 'Du hast 1933 einen Koffer über die Grenze geflogen, der dir nicht gehörte.', gewarnt34: 'Du hast in der Nacht des 30. Juni 1934 jemanden gewarnt.', goering_tuer: 'Göring weiß, dass du sein Geheimnis kennst.', viktor_haft: 'Viktor wurde nach § 175 verurteilt.', viktor_gewarnt: 'Du hast Viktor 1935 rechtzeitig gewarnt.', p175: 'In deiner Akte steht ein Vermerk nach § 175.',
  nuernberg: 'Deine Ehe heißt seit 1935 „Mischehe“.', scheidung_dora: 'Du hast dich 1935 von Dora scheiden lassen.', schueler_verteidigt: 'Du hast einen Flugschüler starten lassen, der nicht mehr starten durfte.', stauffel_plakat: 'Dein Gesicht hing 1935 in Schulen.', scheune_abgegeben: 'Dein altes Jagdflugzeug hängt in einem Museum der Partei.', scheune_leer: 'Du hast gesagt, die Scheune sei leer.', ausgebuergert: 'Deutschland hat dir 1935 die Staatsbürgerschaft entzogen.',
  fackel_runde: 'Du bist am 30. Januar 1933 mit vierzehn Fahrgästen eine Runde über den Fackelzug geflogen.', fackel_gerade: 'Du bist am 30. Januar 1933 am Fackelzug vorbeigeflogen, obwohl ein Fahrgast eine Runde verlangte.', fackel_dunkel: 'Du bist am 30. Januar 1933 in Tempelhof ohne Licht gelandet.',
  lehmann_gemeldet: 'Du hast den Wart Lehmann aufgeschrieben, weil die Lampen aus waren.', lehmann_gedeckt: 'Du hast den Wart Lehmann nicht aufgeschrieben, obwohl die Lampen aus waren.', sommerfeld_rat: 'Du hast dem Kerzenhändler Sommerfeld 1933 geraten, Geld für eine Fahrkarte wegzulegen.', sommerfeld_london: 'Der Kerzenhändler Sommerfeld ist 1935 mit deiner Maschine nach England gekommen.', sommerfeld_holland: 'Der Kerzenhändler Sommerfeld ist 1935 in Holland geblieben, und du hast nichts gemeldet.', behrend_ton: 'Du hast deinem alten Funker Behrend in London von seinem Dauerton erzählt.',
  zettel_witz: 'Auf deinen Flugblättern stand 1933: „Diesen kannst du aufheben.“', zettel_namen: 'Auf deinen Flugblättern standen 1933 neun Namen aus dem Columbia-Haus.', zettel_streik: 'Auf deinen Flugblättern stand 1933: „Hitler heißt Krieg.“', zettel_da: 'Du hast 1933 über Siemensstadt Flugblätter abgeworfen, und sie kamen an.', zettel_alle: 'Deine Flugblätter fielen 1933 vor alle drei Tore von Siemensstadt.', zettel_erkannt: 'Ein Pförtner in Siemensstadt hat 1933 dein Flugzeug erkannt.', zettel_weiter: 'Ihr habt weiter Flugblätter gedruckt, nachdem der Dreher Noack verhaftet worden war.', noack_geld: 'Du hast der Frau des verhafteten Drehers Noack Geld gebracht.',
  august_tor: 'Du hast 1933 zweiundvierzig Tage lang am Tor des Columbia-Hauses nach deinem Vater gefragt.', august_wart: 'Du hast nichts getan, als dein Vater 1933 in Haft war.', hof_zeichen: 'Du hast deinem Vater 1933 mit dem Gashebel ein Zeichen in den Hof gegeben.', hof_dritt: 'Wegen deines Zeichens mussten die Gefangenen im Columbia-Haus stehen, bis es dunkel war.', hof_still: 'Du bist 1933 still über den Hof des Columbia-Hauses geflogen.',
  klopf_tot: 'Du hast im Columbia-Haus einem Unbekannten durch die Wand geklopft, dass sein Bruder tot ist.', klopf_lebt: 'Du hast im Columbia-Haus einem Unbekannten durch die Wand geklopft, dass sein Bruder lebt. Er war tot.', klopf_still: 'Im Columbia-Haus hat dich ein Unbekannter durch die Wand nach seinem Bruder gefragt, und du hast nicht geantwortet.', klopf_ertappt: 'Du hast im Columbia-Haus geklopft, während der Posten vor der Tür stand.', klopf_nein: 'Im Columbia-Haus hat es an deine Wand geklopft, und du hast nicht zurückgeklopft.',
  ei_drei: '1935 haben du, ein Drucker und fünf Eier drei Pässe gestempelt. Alle drei hielten.', ei_zug: 'Du bist 1935 mit einem schlechten Pass im selben Zug gefahren, damit ihn keiner genau ansieht.', ei_wartet: 'Du hast 1935 einen schlechten Pass verbrennen lassen, statt ihn zu wagen.', ei_wagt: 'Du hast 1935 jemanden mit einem schlechten Pass zur Grenze fahren lassen.',
  schicht_unfall: 'In deinem Werk hat 1934 die dritte Schicht einen Mann die Hand gekostet.', schicht_heil: 'In deinem Werk ist 1934 niemand in eine Maschine geraten.', schicht_namen: 'Du hast dem Betriebsobmann 1934 drei Namen genannt.', schicht_schweigt: 'Du hast dem Betriebsobmann 1934 gesagt, bei dir meckere keiner.', schicht_papier: 'Ende 1934 lag dein Schrank voller Wechsel einer Firma, die es nicht gab.', schacht_gesagt: 'Du hast deinen Arbeitern 1934 gesagt, wofür das Loch im Schulflugzeug ist.', schacht_karten: 'Du hast deinen Arbeitern 1934 gesagt, das Loch im Schulflugzeug sei für die Kartentasche.', lehmkuhl_tor: 'Du hast Lehmkuhl, der an deiner Presse die Hand verlor, ans Werktor gesetzt.',
  blatt_willi: 'Du hast Willi 1934 aus dem Gedächtnis gewarnt, weil sein Name auf einem braunen Blatt stand.', blatt_sa: 'Du hast 1934 auch einen Mann von der SA gewarnt.', blatt_kind: 'Du hast 1934 am Telefon einem Kind buchstabiert, dass sein Vater fortfahren muss.', blatt_aerztin: 'Du hast 1934 die Ärztin Hella Marcus gewarnt.', blatt_weg: 'Du hast 1934 im Luftfahrtministerium ein Blatt aus einer Geheimakte gegessen.', blatt_falsch: 'Du hast 1934 am Telefon den Falschen gewarnt.', stimme_ertappt: 'Das Forschungsamt hat 1934 deine Stimme mit einem abgehörten Anruf verglichen.',
  koffer_batterie: 'Der Koffer von Dr. Kronthal lag im Batteriekasten der Ju 52.', koffer_heck: 'Der Koffer von Dr. Kronthal lag hinten im Rumpf der Ju 52.', koffer_post: 'Der Koffer von Dr. Kronthal steckte in einem Postsack.', koffer_ranzen: 'Die Löffel von Dr. Kronthal lagen im Schulranzen seines Sohnes.', koffer_gefunden: 'Der Zollfahnder Quast hat im Flug den Koffer von Dr. Kronthal gefunden.', koffer_drueben: 'Du hast den Koffer von Dr. Kronthal in die Schweiz gebracht.', koffer_trotz: 'Du bist weiter in die Schweiz geflogen, obwohl ein Zollfahnder verlangte, dass du umkehrst.', koffer_zurueck: 'Du bist umgekehrt, und Dr. Kronthal wurde in Böblingen verhaftet.', loeffel: 'In der Schublade deiner Mutter liegt ein silberner Löffel, der zu keinem anderen passt.',
  fracht_gewitter: 'Du bist in der Nacht zum 2. Juli 1934 mit Absicht durch ein Gewitter geflogen.', fracht_befehl: 'Ein Sturmführer der SS hat dir 1934 selbst befohlen, in Erfurt zu landen.', fracht_spaet: 'Du hast sechs Gefangene erst am 2. Juli 1934 nach Berlin gebracht, als nicht mehr geschossen wurde.', fracht_ausrede: 'Du hast 1934 einen Öldruckfehler ins Bordbuch geschrieben, den es nicht gab.', fracht_frueh: 'Du hast am 1. Juli 1934 sechs Gefangene pünktlich nach Berlin geflogen.', wuttke_lebt: 'Der SA-Mann Wuttke lebt, weil du 1934 zu spät gekommen bist.', wuttke_tot: 'Der SA-Mann Wuttke wurde in Lichterfelde erschossen. Du hast ihn hingeflogen.',
  grenz_drueben: 'Du bist 1934 mit einem Segelflugzeug in der Tschechoslowakei gelandet.', grenz_diesseits: 'Du bist 1934 mit einem Segelflugzeug kurz vor der tschechischen Grenze gelandet.', grenz_kuppe: 'Peters letzter Flug hat 1934 fünf Minuten gedauert.', grenz_weg: 'Du hast deinen Schüler Peter 1934 ohne Motor über die Grenze gebracht.', peter_drueben: 'Dein Schüler Peter ist 1934 in Eger geblieben.', peter_bahn: 'Dein Schüler Peter ist 1934 mit der Bahn nach Prag gefahren.',
  bier_foto: 'Ein Mann in einem Boot hat 1934 dein Jagdflugzeug mit dem Bierbanner fotografiert.', bier_fern: 'Du hast 1934 einen Bogen um einen Mann mit einer langen Linse gemacht.', bier_band: 'Dein Bierbanner ist 1934 über dem Wannsee gerissen.', bier_verraten: 'Du hast deinem Staffelkapitän von dem Mann im Boot erzählt.', bier_bild: 'In deiner Schublade liegt ein Foto, auf dem du mit einem Bierbanner fliegst und winkst.',
  neun_ruhig: 'Du hast 1935 neun Jagdflugzeuge sauber über Kreuzberg geführt.', neun_beruehrt: 'Zwei Maschinen deiner Staffel sind 1935 über Kreuzberg zusammengestoßen.', neun_gemeldet: 'Du hast 1935 ein helles Fenster in Kreuzberg gemeldet.', neun_schweigt: 'Du hast 1935 ein helles Fenster in Kreuzberg gesehen und nichts gesagt.', lene_schnur: 'Du hast Lene 1935 eine Schnur gespannt, an der jemand zieht, wenn die Sirene geht.', lene_gemeldet: 'Du hast 1935 Lenes Fenster gemeldet, und sie haben ihr die Tür eingetreten.',
  kiste_ziel: 'Du bist 1935 mit einem Segler lautlos vor vier Generälen gelandet.', kiste_daneben: 'Du hast 1935 mit einem Segler den Kreidekreis vor den Generälen verfehlt.', kiste_seil: 'Beim Vorführen in Griesheim ist 1935 das Schleppseil gerissen.', kiste_ja: 'Du hast den Generälen gesagt, dass man zehn Mann lautlos hinter einer Front absetzen kann.', kiste_nein: 'Du hast den Generälen erzählt, vier von zehn würden die Landung nicht überleben.', kiste_frag: 'Du hast den Generälen gesagt, sie sollen die zehn Mann fragen.',
  dauer_gelandet: 'Du bist im Dezember 1935 im Nebel nach einem Funkton in London gelandet.', dauer_umgekehrt: 'Du bist im Dezember 1935 vor London umgekehrt, weil du den Ton nicht gefunden hast.',
  stern_spaet: 'Du bist am 30. Juli 1936 zu spät in Rangsdorf gelandet und wurdest aufgeschrieben.', stern_papiere: 'Ein Mann mit einer Liste hat 1936 in Rangsdorf deinen falschen Pass gesehen.', stern_gruss: 'Du hast 1936 zwei deutschen Jägern zugewinkt, mit einer Gesuchten an Bord.', stern_verdacht: 'Zwei deutsche Jäger haben sich 1936 die Nummer deines Flugzeugs aufgeschrieben.', stern_raus: 'Du hast 1936 einen Menschen aus Berlin herausgeflogen, vor den Augen der Olympiagäste.', stern_verfehlt: 'Du hast 1936 den Flughafen Rangsdorf nicht rechtzeitig gefunden.', rosa_prag: 'Du hast die Ärztin Rosa Hirsch 1936 aus Berlin herausgeflogen.', berger_prag: 'Du hast 1936 eine Schreibkraft der Gestapo mit 211 Durchschlägen aus Berlin herausgeflogen.',
},
einsaetze: {
  schatten: { modul: 'boden', n: 'Der Schatten', art: 'Einsatz zu Fuß', wahl: ['Losgehen. In fünfzig Minuten fährt der Zug.', 'Den Abend nur erzählen lassen.'], laedt: 'Nanni drückt die Nase an die Glastür vom Kaufhaus Wertheim …', probe: { stn: 'netz' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Juli 1936, wenn er in Berlin Verfolgten hilft.', meldet: 'eismann36 gewitter36 faehnchen36 nanni_allein36', raffer: [
    { g: 2, aus: 'zug', w: 'eismann36, gewitter36', zahl: {}, t: 'Im Spiegel bei den Damenhüten siehst du ihn: ein Mann in einem hellen Anzug, dem das Eis auf den Schuh tropft. Er folgt euch über den Potsdamer Platz bis in das Haus Vaterland. Dort machen sie auf der Rheinterrasse ein Gewitter, mit Blitz, Donner und ohne Licht. Als es wieder hell wird, sitzt er vor einem leeren Tisch.' },
    { g: 1.6, aus: 'zug', w: 'eismann36, faehnchen36', zahl: {}, t: 'Ein Mann in einem hellen Anzug geht euch nach. Im Fahrstuhl steht er neben euch, ein Eis in der Hand. Im ersten Stock sagst du „Bitte, nach Ihnen“, und das Gitter geht hinter ihm zu. Vor dem Bahnhof verteilt ein junger SS-Mann Fähnchen an Kinder. Er hält Nanni für eine Engländerin und schenkt ihr eins.' },
    { g: 1.2, aus: 'zug', w: 'eismann36', zahl: {}, t: 'Einer geht euch nach. Vor dem Haus Vaterland marschieren Turnerinnen in Weiß, zwei und zwei, und ihr geht mitten zwischen ihnen mit. Durch den Tunnel vom Hotel Excelsior kommt ihr in den Bahnhof. Hinter euch kommt keiner.' },
    { g: 1.2, aus: 'allein', w: 'eismann36, nanni_allein36', zahl: {}, t: 'Einer geht euch nach, über den Potsdamer Platz, die ganze Saarlandstraße hinauf. Du wirst ihn nicht los. In der Bahnhofshalle steht Miss Abbott und liest den Fahrplan, weil sie ihn auch gesehen hat. Du sagst Nanni, wohin sie gehen soll, und drehst dich um.' },
    { g: .8, aus: 'gefasst', w: '', zahl: {}, t: 'Vor dem Potsdamer Platz fängt Nanni an zu rennen, weil die Straßenbahn klingelt, und du rennst ihr nach. In dieser Woche rennt in Berlin sonst niemand. An der Ecke Prinz-Albrecht-Straße legt dir einer die Hand auf die Schulter.' } ] },
  etage: { modul: 'boden', n: 'Vierte Etage', art: 'Einsatz zu Fuß', wahl: ['Hinaufgehen. Der Wagen steht noch bei Nummer 14.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Vor Nummer 14 bringen sie einen im Schlafanzug heraus …', probe: { stn: 'lh33', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag am 30. Juni 1934, wenn er in Berlin lebt und Willi zur SA gegangen ist.', meldet: 'vier_buch zabel_wahr name_zabel', raffer: [
    { g: 2, aus: 'bahn', w: '', zahl: {}, t: 'Willi sitzt in Uniform am Küchentisch und freut sich auf den Urlaub. Die Uniform kommt in den Ofen. Frau Zabel von gegenüber gibt dir den Schlüssel zum Trockenboden, und ihr geht zwischen den Laken hindurch ins Nebenhaus. Durch die Lauben kommt ihr zur S-Bahn. Er trägt eine Hose, die zwei Handbreit zu kurz ist.' },
    { g: 1.6, aus: 'bahn', w: 'zabel_wahr, name_zabel, vier_buch', zahl: {}, t: 'Willi sitzt in Uniform am Küchentisch und freut sich auf den Urlaub. Frau Zabel von gegenüber hat den Schlüssel zum Trockenboden. Sie gibt ihn erst her, als er ihr gesagt hat, wie ihr Sohn gestorben ist. Barfuß geht er über den Boden. An der Sperre fragt einer mit einer Liste nach seinem Namen, und du sagst: „Fritz Zabel.“' },
    { g: 1.2, aus: 'bahn', w: 'vier_buch', zahl: {}, t: 'Willi sitzt in Uniform am Küchentisch und freut sich auf den Urlaub. Er nimmt nichts mit außer einem schwarzen Heft. Die Tür zum Nebenhaus tretet ihr ein, das hört das ganze Haus. Durch die Hecken der Lauben kommt ihr zur S-Bahn, in einer fremden Hose.' },
    { g: 1, aus: 'gefasst', w: '', zahl: {}, t: 'Willi glaubt dir nicht. Er lacht, dann sucht er seinen Anzug, und dann fällt ihm ein, dass der im Leihhaus ist. Als ihr endlich auf der Treppe steht, kommen sie euch im dritten Stock entgegen.' } ] },
  fackelflug: { modul: 'flug', n: 'Das Lichtband', art: 'Flug bei Nacht', wahl: ['Weiterfliegen. Berlin liegt vor euch, sehr hell.', 'Den Abend nur erzählen lassen.'], laedt: 'Behrend dreht an seinem Empfänger, Tempelhof antwortet nicht …', probe: { stn: 'lh33' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 30. Januar 1933, wenn er für die Lufthansa fliegt.', meldet: 'fackel_runde fackel_gerade fackel_dunkel', raffer: [
    { g: 3, aus: 'heim', w: 'fackel_gerade', zahl: {}, t: 'Ein Band aus Licht zieht durch die Stadt, vom Tiergarten bis zur Wilhelmstraße. Der Herr mit dem Abzeichen möchte eine Runde darüber. Du sagst, dafür reiche der Sprit nicht. In Tempelhof brennt keine einzige Lampe, bis Behrend jemanden ans Gerät bekommt.' },
    { g: 2.4, aus: 'heim', w: 'fackel_runde', zahl: {}, t: 'Ein Band aus Licht zieht durch die Stadt, vom Tiergarten bis zur Wilhelmstraße. Der Herr mit dem Abzeichen möchte eine Runde darüber. Du legst die Maschine in die Kurve. Danach ist Tempelhof schwarz, und es dauert, bis jemand die Lampen findet.' },
    { g: 1.2, aus: 'heim', w: 'fackel_gerade, fackel_dunkel', zahl: {}, t: 'Ein Band aus Licht zieht durch die Stadt. Du fliegst daran vorbei. In Tempelhof brennt keine einzige Lampe. Der Sprit reicht nicht für eine lange Suche, also suchst du die Dächer und lässt dich dahinter hinunter.' },
    { g: 0.5, aus: 'not', w: 'fackel_runde', zahl: {}, t: 'Ein Band aus Licht zieht durch die Stadt. Du drehst eine Runde und dann noch eine, weil Tempelhof schwarz bleibt. Über Britz husten die Motoren, einer nach dem anderen.' },
    { g: 0.2, aus: 'bruch', w: 'fackel_dunkel', zahl: {}, t: 'Ein Band aus Licht zieht durch die Stadt. Tempelhof ist schwarz. Du setzt auf, wo der Platz sein muss, und dort ist er auch. Nur der Gerätewagen steht darauf.' } ] },
  zettelflug: { modul: 'flug', n: 'Zettel vom Himmel', art: 'Flug', wahl: ['Einsteigen. Es wird gleich hell.', 'Den Morgen nur erzählen lassen.'], laedt: 'Mieze klettert auf den Vordersitz und setzt sich auf acht Pakete …', probe: { stn: 'wid', hat: 'zettel_witz' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Juli 1933, wenn er in den Untergrund geht.', meldet: 'zettel_da zettel_alle zettel_erkannt', raffer: [
    { g: 3, aus: 'heim', w: 'zettel_da', zahl: { zettel: 8 }, t: 'Um sechs heulen die Sirenen von Siemensstadt, und die Tore gehen auf. Mieze wirft, du rechnest den Wind dazu. Von oben sieht es aus, als blieben die Leute stehen, weil es schneit.' },
    { g: 1.5, aus: 'heim', w: 'zettel_da, zettel_alle', zahl: { zettel: 8 }, t: 'Um sechs heulen die Sirenen von Siemensstadt, und die Tore gehen auf. Drei Tore, drei Anflüge, acht Pakete. Beim letzten wirft Mieze mit beiden Händen und lacht so laut, dass du es durch den Motor hörst.' },
    { g: 1.2, aus: 'heim', w: 'zettel_da, zettel_erkannt', zahl: { zettel: 7 }, t: 'Um sechs heulen die Sirenen von Siemensstadt, und die Tore gehen auf. Der erste Anflug sitzt zu weit links, also fliegst du ihn noch einmal, tiefer. So tief, dass unten einer die Hand über die Augen legt.' },
    { g: 1.2, aus: 'heim', w: '', zahl: { zettel: 5 }, t: 'Um sechs heulen die Sirenen von Siemensstadt. Der Wind steht anders als auf der Wiese. Das Papier nimmt ihn an und treibt in die Jungfernheide, wo um diese Zeit niemand arbeitet.' },
    { g: 0.5, aus: 'not', w: 'zettel_da', zahl: { zettel: 6 }, t: 'Um sechs gehen in Siemensstadt die Tore auf, und das Papier kommt an. Auf dem Heimweg stottert der Motor. Er hat zu lange in einem Schuppen gestanden.' },
    { g: 0.2, aus: 'bruch', w: '', zahl: { zettel: 3 }, t: 'Um sechs gehen in Siemensstadt die Tore auf. Du siehst nach unten, wo das Papier hinfällt, und nicht nach vorn, wo die Kiefern stehen.' } ] },
  hofflug: { modul: 'flug', n: 'Der Hof', art: 'Flug', wahl: ['Einsteigen. Um drei haben sie Hofgang.', 'Die Woche nur erzählen lassen.'], laedt: 'Der Kopilot sieht auf die Uhr und stellt die Trimmung ein …', probe: { stn: 'lh33', hat: 'august_haft august_tor' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Woche im Sommer 1933, wenn er für die Lufthansa fliegt und der Vater noch lebt.', meldet: 'hof_zeichen hof_dritt hof_still', raffer: [
    { g: 3, aus: 'heim', w: 'hof_zeichen, hof_still', zahl: {}, t: 'Am Montag nimmst du über dem Hof dreimal kurz das Gas weg. Einer unten kommt aus dem Tritt. Am Mittwoch wieder. Am Freitag früh erzählt dir der Wart Lehmann, was sie mit denen machen, die hinaufsehen. Am Freitag um drei fliegst du ruhig darüber.' },
    { g: 1.6, aus: 'heim', w: 'hof_zeichen, hof_dritt', zahl: {}, t: 'Am Montag nimmst du über dem Hof dreimal kurz das Gas weg. Einer unten kommt aus dem Tritt. Am Mittwoch wieder. Am Freitag sagt dir der Wart Lehmann etwas, aber da hat er das Zeichen schon dreimal gehört, und du willst, dass er es ein viertes Mal hört.' },
    { g: 1.4, aus: 'heim', w: 'hof_still', zahl: {}, t: 'Dreimal in dieser Woche fliegst du über den Hof, und dreimal hast du die Hand am Gashebel. Der Kopilot neben dir stellt die Trimmung ein. Du lässt die Motoren laufen, wie sie laufen.' },
    { g: 0.3, aus: 'not', w: 'hof_zeichen', zahl: {}, t: 'Am Montag nimmst du über dem Hof dreimal kurz das Gas weg. Beim dritten Mal kommt der mittlere Motor nicht wieder.' },
    { g: 0.15, aus: 'bruch', w: 'hof_zeichen', zahl: {}, t: 'Am Montag nimmst du über dem Hof dreimal kurz das Gas weg. Du siehst dabei hinunter. Man soll beim Landen nicht hinuntersehen.' } ] },
  klopf: { modul: 'flug', n: 'Klopfzeichen', art: 'Werkbank', wahl: ['Zuhören, zählen und zurückklopfen.', 'Die Nächte nur erzählen lassen.'], laedt: 'Im Gang geht das Licht aus …', probe: { stn: 'haft' },
    schluss: 'Im Leben von Hannes Wieland kommen diese Nächte 1933 oder 1934, wenn er im Columbia-Haus sitzt.', meldet: 'klopf_tot klopf_lebt klopf_still klopf_ertappt', raffer: [
    { g: 1.6, aus: 'tot', w: 'klopf_tot', zahl: {}, t: 'Links sitzt ein Alter, der fragt, wer du bist. Rechts fragt einer nach Paul, und der Alte weiß es: tot. Du sitzt dazwischen, eine ganze Stunde lang. Dann klopfst du nach rechts drei Buchstaben.' },
    { g: 1.4, aus: 'lebt', w: 'klopf_lebt', zahl: {}, t: 'Links sitzt ein Alter, der fragt, wer du bist. Rechts fragt einer nach Paul, und der Alte weiß es: tot. Du sitzt dazwischen, eine ganze Stunde lang. Dann klopfst du nach rechts vier Buchstaben: lebt.' },
    { g: 1, aus: 'still', w: 'klopf_still', zahl: {}, t: 'Links sitzt ein Alter, der fragt, wer du bist. Rechts fragt einer nach Paul, und der Alte weiß es: tot. Du legst die Hand an die rechte Wand und klopfst nicht.' },
    { g: .8, aus: 'ertappt', w: 'klopf_ertappt', zahl: {}, t: 'Links sitzt ein Alter, der fragt, wer du bist. Du bist so stolz auf deinen ersten ganzen Satz, dass du den Posten vor der Tür nicht bemerkst.' } ] },
  ei: { modul: 'flug', n: 'Das Ei', art: 'Werkbank', wahl: ['Die Ärmel hochkrempeln und stempeln.', 'Die Nacht nur erzählen lassen.'], laedt: 'Das Wasser kocht …', probe: { stn: 'netz' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht 1935 oder 1936, wenn er Verfolgten hilft.', meldet: 'ei_drei', raffer: [
    { g: 1.2, aus: 'gut', w: 'ei_drei', zahl: { gut: 3, schlecht: -1 }, t: 'Das Ei muss hart sein und warm, und die Hand darf nicht zittern. Es hebt den Stempel von einem echten Papier ab und legt ihn auf ein falsches. Um drei Uhr früh liegen drei Pässe auf dem Tisch, und an keinem sieht man etwas.' },
    { g: 2, aus: 'knapp', w: '', zahl: { gut: 2, schlecht: 1 }, t: 'Das Ei muss hart sein und warm, und die Hand darf nicht zittern. Beim zweiten Pass zittert sie. Der Kreis hat einen Knick, genau dort, wo das Foto anfängt.' },
    { g: 1.2, aus: 'knapp', w: '', zahl: { gut: 1, schlecht: 0 }, t: 'Das Ei muss hart sein und warm, und die Hand darf nicht zittern. Du brauchst zwei Eier, um das zu lernen. Danach reicht es noch für einen guten Pass.' },
    { g: .5, aus: 'schlecht', w: '', zahl: { gut: 0, schlecht: 0 }, t: 'Das Ei muss hart sein und warm, und die Hand darf nicht zittern. Um drei Uhr früh habt ihr fünf Eier gegessen und keinen Pass.' } ] },
  schicht: { modul: 'flug', n: 'Drei Schichten', art: 'Werkbank', wahl: ['Das Jahr selbst einteilen.', 'Das Jahr nur erzählen lassen.'], laedt: 'Die Sirene ruft zur Frühschicht …', probe: { stn: 'werk33' },
    schluss: 'Im Leben von Hannes Wieland kommt dieses Jahr 1934, wenn er im Flugzeugwerk arbeitet.', meldet: 'schicht_unfall schicht_heil schicht_namen schicht_schweigt schicht_papier', raffer: [
    { g: 1.6, aus: 'soll', w: 'schicht_unfall, schicht_schweigt', zahl: { ruempfe: 208, unfaelle: 1 }, t: 'Ab Mai laufen drei Schichten. Im August gerät früh um halb fünf ein Mann mit der Hand in die Presse. Er heißt Lehmkuhl. Im Dezember stehen zweihundertacht Rümpfe in der Halle.' },
    { g: 1, aus: 'soll', w: 'schicht_unfall, schicht_namen', zahl: { ruempfe: 214, unfaelle: 1 }, t: 'Ab Mai laufen drei Schichten. Der Betriebsobmann will drei Namen von Leuten, die meckern, und du nennst sie ihm. Im August gerät früh um halb fünf ein Mann mit der Hand in die Presse. Im Dezember stehen zweihundertvierzehn Rümpfe in der Halle.' },
    { g: 1.4, aus: 'fehlt', w: 'schicht_heil, schicht_schweigt', zahl: { ruempfe: 163, unfaelle: 0 }, t: 'Du lässt Gitter vor die Pressen schrauben und bleibst bei zwei Schichten. Der Betriebsobmann will Namen und bekommt keine. Im Dezember stehen hundertdreiundsechzig Rümpfe in der Halle, und jeder im Werk hat noch alle Finger.' },
    { g: .7, aus: 'leer', w: 'schicht_papier, schicht_schweigt', zahl: { ruempfe: 121, unfaelle: 0 }, t: 'Das Ministerium zahlt mit Wechseln, und du legst sie in den Schrank, weil sie Zinsen bringen. Im Oktober ist der Schrank voll und die Lohnkasse leer.' } ] },
  blatt: { modul: 'flug', n: 'Braune Blätter', art: 'Werkbank', wahl: ['Lesen, merken und den Hut nehmen.', 'Die drei Abende nur erzählen lassen.'], laedt: 'Der Registrator schließt den Schrank auf …', probe: { stn: 'rlm' },
    schluss: 'Im Leben von Hannes Wieland kommen diese Abende im Juni 1934, wenn er im Luftfahrtministerium sitzt.', meldet: 'blatt_willi blatt_sa blatt_kind blatt_aerztin blatt_weg blatt_falsch', raffer: [
    { g: 1.2, aus: 'gut', w: 'blatt_sa, blatt_kind, blatt_aerztin, blatt_weg', zahl: { gewarnt: 7, falsch: 0 }, t: 'Drei Abende lang trägst du Namen und Hausnummern im Kopf durch die Kontrolle und rufst sie aus einer Zelle am Potsdamer Platz an. Am dritten Abend geht ein Kind ans Telefon, und du buchstabierst ihm „fortfahren“. Es sind sieben von elf.' },
    { g: 1.6, aus: 'knapp', w: 'blatt_aerztin', zahl: { gewarnt: 4, falsch: 0 }, t: 'Drei Abende lang trägst du Namen und Hausnummern im Kopf durch die Kontrolle und rufst sie aus einer Zelle am Potsdamer Platz an. Es sind vier von elf. Die anderen sieben kannst du bis heute auswendig.' },
    { g: 1, aus: 'knapp', w: 'blatt_falsch', zahl: { gewarnt: 2, falsch: 2 }, t: 'Drei Abende lang trägst du Namen und Hausnummern im Kopf durch die Kontrolle. Zweimal verwechselst du eine Straße, und einmal sagt am anderen Ende jemand: Das werde ich melden.' },
    { g: .8, aus: 'erkannt', w: 'blatt_kind, blatt_sa, blatt_falsch', zahl: { gewarnt: 5, falsch: 1 }, t: 'Drei Abende lang rufst du aus derselben Zelle am Potsdamer Platz an. Am zweiten Abend liegt dein eigener Anruf als braunes Blatt auf deinem Tisch, am dritten steht am Rand: Stimme vergleichen.' } ] },
  versteck: { modul: 'flug', n: 'Unter Sitz 4', art: 'Werkbank', wahl: ['Das Werkzeug nehmen und ein Versteck suchen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Behrend hängt eine Decke vor das Fenster …', probe: { stn: 'lh33' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Sommer 1933, wenn er für die Lufthansa fliegt.', meldet: 'koffer_batterie koffer_heck koffer_post koffer_ranzen', raffer: [
    { g: 2, aus: 'gut', w: 'koffer_batterie', zahl: {}, t: 'Unter dem Gang liegt der Kasten für die Batterien, und eine davon ist ausgebaut. Du legst die Löffel in Filz, damit nichts klappert, und schraubst den Deckel mit denselben alten Schrauben zu, Schlitz an Schlitz. Es ist halb zwei.' },
    { g: 1.4, aus: 'gut', w: 'koffer_heck', zahl: {}, t: 'Hinter der letzten Kabinenwand wird der Rumpf so eng, dass nur du hineinpasst. Du bindest den Koffer dort fest, weit weg von den Steuerseilen. Schwanzlastig wird sie davon ein wenig. Es ist halb zwei.' },
    { g: 1.2, aus: 'knapp', w: 'koffer_post', zahl: {}, t: 'Du steckst den Koffer in einen Postsack und nähst ihn zu. Die Plombe borgt sich Behrend von einem anderen Sack. Wenn jemand nur zählt, stimmt es nicht.' },
    { g: 1, aus: 'knapp', w: '', zahl: {}, t: 'Du probierst den Batteriekasten, aber der Koffer ist zu hoch, und auf den neuen Schrauben sieht man jeden Kratzer. Am Ende kommt er unter Sitz 4, hinter eine Decke. Es ist halb eins, und um sechs kommt die Frühschicht.' } ] },
  kofferflug: { modul: 'flug', n: 'Sitz 4', art: 'Flug', wahl: ['Einsteigen. Hinter dem Rhein ist die Schweiz.', 'Den Flug nur erzählen lassen.'], laedt: 'Herr Quast nimmt vorn Platz und schlägt eine Zeitung auf, die er nicht liest …', probe: { stn: 'lh33', hat: 'koffer_batterie' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Flug im Sommer 1933, wenn er für die Lufthansa fliegt und den Koffer nimmt.', meldet: 'koffer_gefunden koffer_drueben koffer_trotz koffer_zurueck', raffer: [
    { g: 3, aus: 'heim', w: 'koffer_drueben', zahl: {}, t: 'Hinter Böblingen fängt Herr Quast an zu suchen. Vor euch stehen Gewitterwolken über dem Schwarzwald, schön und schlecht. Du fliegst darunter hindurch, nicht daran vorbei. Nach der dritten Böe sitzt er wieder, sehr still, die Tüte auf den Knien. Dann kommt der Rhein.' },
    { g: 1.2, aus: 'heim', w: 'koffer_gefunden, koffer_drueben, koffer_trotz', zahl: {}, t: 'Hinter Böblingen fängt Herr Quast an zu suchen, und er ist gründlich. Er findet den Koffer zwanzig Kilometer vor der Grenze und verlangt, dass du umkehrst. Du zeigst auf deine Ohren und auf die Motoren. Dann kommt der Rhein.' },
    { g: 1, aus: 'zurueck', w: 'koffer_gefunden, koffer_zurueck', zahl: {}, t: 'Hinter Böblingen fängt Herr Quast an zu suchen, und er ist gründlich. Er findet den Koffer zwanzig Kilometer vor der Grenze und verlangt, dass du umkehrst. Du siehst nach hinten, zu dem Kleinen am Fenster. Dann legst du die Maschine in die Kurve.' },
    { g: 0.3, aus: 'not', w: '', zahl: {}, t: 'Über dem Schwarzwald stehen Gewitterwolken, schön und schlecht. Du fliegst mitten hinein, damit Herr Quast sitzen bleibt. Hinter der dritten bleibt der linke Motor stehen, und da unten ist eine Wiese.' },
    { g: 0.15, aus: 'bruch', w: '', zahl: {}, t: 'Über dem Schwarzwald stehen Gewitterwolken, schön und schlecht. Du fliegst darunter hindurch, damit Herr Quast sitzen bleibt. Unter der dritten ist weniger Platz, als du gedacht hast.' } ] },
  nachtfracht: { modul: 'flug', n: 'Nachtfracht', art: 'Flug bei Nacht', wahl: ['Starten. Hinter dir sitzen zehn Mann, die nicht reden.', 'Die Nacht nur erzählen lassen.'], laedt: 'Hinten schließt jemand die Tür, und jemand anderes prüft, ob sie zu ist …', probe: { stn: 'lh33', hat: 'august_haft' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 1. Juli 1934, wenn er für die Lufthansa fliegt.', meldet: 'fracht_gewitter fracht_befehl fracht_spaet fracht_ausrede fracht_frueh', raffer: [
    { g: 2.4, aus: 'erfurt', w: 'fracht_gewitter, fracht_befehl, fracht_spaet', zahl: {}, t: 'Hinter dem Main steht eine Wand aus Blitzen. Rechts sieht man Sterne. Du fliegst links. Nach der zweiten Zelle hat der Sturmführer kein Gesicht mehr, nach der dritten befiehlt er selbst, zu landen. In Erfurt bringt man ihm einen Eimer.' },
    { g: 1.4, aus: 'erfurt', w: 'fracht_spaet, fracht_ausrede', zahl: {}, t: 'Hinter dem Main steht eine Wand aus Blitzen. Du sagst, der Öldruck falle. Er fällt nicht. Der Sturmführer schreibt sich das Wort auf und lässt dich in Erfurt landen.' },
    { g: 2.6, aus: 'berlin', w: 'fracht_frueh', zahl: {}, t: 'Hinter dem Main steht eine Wand aus Blitzen. Rechts sieht man Sterne, und du fliegst dorthin, wo die Sterne sind. So macht man das. Um zwei Uhr früh landest du in Tempelhof, pünktlich.' },
    { g: 0.3, aus: 'not', w: 'fracht_gewitter, fracht_spaet', zahl: {}, t: 'Hinter dem Main steht eine Wand aus Blitzen, und du fliegst hinein. In der dritten Zelle bekommt der rechte Motor Wasser. Unter dir ist Wald, und in dem Wald ist eine Wiese.' },
    { g: 0.15, aus: 'bruch', w: 'fracht_gewitter, fracht_spaet', zahl: {}, t: 'Hinter dem Main steht eine Wand aus Blitzen, und du fliegst hinein. In der dritten Zelle bekommt der rechte Motor Wasser. Unter dir ist Wald.' } ] },
  grenzflug: { modul: 'flug', n: 'Der weite Weg', art: 'Segelflug', wahl: ['Einsteigen. Der Wind steht nach Osten.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Vier Mann ziehen das Gummiseil aus, Peter schließt die Haube unter dem Kinn …', probe: { stn: 'still' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Sommer 1934, wenn er sich aus allem heraushält und segeln kann.', meldet: 'grenz_drueben grenz_diesseits grenz_kuppe', raffer: [
    { g: 3, aus: 'drueben', w: 'grenz_drueben', zahl: {}, t: 'Am Hang geht es hinauf, und unter der ersten Wolke geht es weiter. Du fliegst von einer zur nächsten wie über Steine in einem Bach. Nach vier Stunden sind die Kirchtürme unten rund und nicht mehr spitz. Peter hat es noch vor dir verstanden.' },
    { g: 1.4, aus: 'diesseits', w: 'grenz_diesseits', zahl: {}, t: 'Du fliegst von einer Wolke zur nächsten wie über Steine in einem Bach. Am Nachmittag werden die Steine weniger. Es reicht bis fast an die Grenze. Fast ist noch Deutschland.' },
    { g: 1, aus: 'heim', w: 'grenz_kuppe', zahl: {}, t: 'Am Hang geht es hinauf, aber unter den Wolken ist nichts. Du kreist und kreist und bist nach jeder Runde ein Stück tiefer. Nach fünf Minuten steht ihr wieder oben auf der Wiese.' },
    { g: 0.15, aus: 'bruch', w: '', zahl: {}, t: 'Unter der dritten Wolke ist nichts mehr, nur Wald. Du suchst die Lichtung mit den meisten Kühen aus und triffst die daneben.' } ] },
  bierbanner: { modul: 'flug', n: 'Trinkt Bier', art: 'Flug', wahl: ['Einsteigen. Zehntausend Leute warten auf ein Bier.', 'Den Sonntag nur erzählen lassen.'], laedt: 'Vier Mann rollen ein Banner aus, der fünfte streicht es glatt …', probe: { stn: 'tarn' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Sonntag im Juni 1934, wenn er zur getarnten Luftwaffe geht.', meldet: 'bier_foto bier_fern bier_band', raffer: [
    { g: 2.6, aus: 'heim', w: 'bier_foto', zahl: {}, t: 'Dreißig Meter hoch und langsam wie eine Straßenbahn, damit das Banner nicht reißt. Am Strand winken sie mit Handtüchern. Einer im Ruderboot winkt nicht, er hat beide Hände an einer langen Linse. Du bist schon vorbei, als es dir auffällt.' },
    { g: 2, aus: 'heim', w: 'bier_fern', zahl: {}, t: 'Am Strand winken sie mit Handtüchern. Einer im Ruderboot winkt nicht, er hat beide Hände an einer langen Linse. Du machst einen Bogen um ihn, so weit das Banner es erlaubt, und wendest ihm nur den Auspuff zu.' },
    { g: 1, aus: 'heim', w: 'bier_band, bier_foto', zahl: {}, t: 'Das schnellste Jagdflugzeug des Landes soll langsam fliegen, und das kann es nicht. Vor dem Strandbad macht es hinter dir einen Knall wie ein nasses Bettlaken. Das halbe Banner segelt in den Wannsee. Auf dem Rest steht: Trinkt.' },
    { g: 0.3, aus: 'not', w: '', zahl: {}, t: 'So langsam und so tief wird der Motor zu heiß. Über dem Grunewald steigt weißer Dampf aus der Haube.' },
    { g: 0.15, aus: 'bruch', w: '', zahl: {}, t: 'So langsam und so tief trägt sie gerade noch. In der zweiten Kurve trägt sie nicht mehr.' } ] },
  neun: { modul: 'flug', n: 'Neun', art: 'Zwei Flüge', wahl: ['Einsteigen. Acht Mann sehen auf deine Fläche.', 'Den Tag nur erzählen lassen.'], laedt: 'Neun Motoren springen an, einer nach dem anderen …', probe: { stn: 'gesch', kennt: 'lene' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 19. März 1935, wenn er Offizier in der neuen Luftwaffe wird.', meldet: 'neun_ruhig neun_beruehrt neun_gemeldet neun_schweigt', raffer: [
    { g: 2.6, aus: 'heim', w: 'neun_ruhig, neun_schweigt', zahl: {}, t: 'Neun Maschinen über Kreuzberg, Fläche an Fläche, so tief, dass die Wäsche weht. Am Abend fliegst du noch einmal, allein, und zählst Lichter. Drei meldest du. Das vierte ist ein Fenster im dritten Stock, und du weißt, wessen Fenster es sein könnte. Du sagst: Alles dunkel.' },
    { g: 1.2, aus: 'heim', w: 'neun_ruhig, neun_gemeldet', zahl: {}, t: 'Neun Maschinen über Kreuzberg, Fläche an Fläche, so tief, dass die Wäsche weht. Am Abend fliegst du noch einmal, allein, und zählst Lichter. Vier sind es, und du meldest vier.' },
    { g: 1, aus: 'heim', w: 'neun_beruehrt, neun_schweigt', zahl: {}, t: 'Neun Maschinen über Kreuzberg. In der Kurve ziehst du zu hart, und der Jüngste hat nur auf deine Fläche gesehen. Es kracht, nicht laut. Beide kommen herunter. Am Abend fliegst du allein über die dunkle Stadt und meldest kein einziges Licht.' },
    { g: 0.2, aus: 'not', w: 'neun_schweigt', zahl: {}, t: 'Am Abend fliegst du allein über die dunkle Stadt und zählst Lichter. Bei der dritten Runde bleibt der Motor stehen, und es gibt keins mehr, zu dem du hinkönntest.' },
    { g: 0.1, aus: 'bruch', w: 'neun_beruehrt', zahl: {}, t: 'Neun Maschinen über Kreuzberg. In der Kurve ziehst du zu hart. Acht Mann sehen auf deine Fläche, und dann ist sie nicht mehr da.' } ] },
  gleitkiste: { modul: 'flug', n: 'Man hört nichts', art: 'Segelflug', wahl: ['Einsteigen und das Seil einhängen lassen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Das Seil liegt achtzig Meter lang im Gras …', probe: { stn: 'dfs' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Oktober 1935, wenn er an das Institut nach Darmstadt geht.', meldet: 'kiste_ziel kiste_daneben kiste_seil', raffer: [
    { g: 2.4, aus: 'ziel', w: 'kiste_ziel', zahl: {}, t: 'In zweihundertvierzig Metern klinkst du aus. Das Brummen der Junkers wird kleiner, und dann ist da nur noch Wind. Du machst einen weiten Bogen um die Tribüne und kommst von hinten. Die Kufe berührt den Kreidestrich, so leise wie eine Schublade.' },
    { g: 2, aus: 'daneben', w: 'kiste_daneben', zahl: {}, t: 'In zweihundertvierzig Metern klinkst du aus. Dann ist da nur noch Wind. Vor dir liegt der Kreis, und die Obs schwebt darüber hinweg, als hätte sie es sich anders überlegt. Oder du.' },
    { g: 0.6, aus: 'daneben', w: 'kiste_daneben, kiste_seil', zahl: {}, t: 'Die Junkers zieht in die Kurve, du kommst nicht schnell genug nach, und das Seil wird schlaff. Als es sich strafft, reißt es. Du landest, wo es geht.' },
    { g: 0.15, aus: 'bruch', w: 'kiste_seil', zahl: {}, t: 'Die Junkers zieht in die Kurve, das Seil wird schlaff und reißt. Hundert Meter sind nicht viel für sechsundzwanzig Meter Spannweite.' } ] },
  dauerton: { modul: 'flug', n: 'Der Dauerton', art: 'Blindflug', wahl: ['Die Kopfhörer aufsetzen und dem Ton folgen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Links Punkte, rechts Striche, in der Mitte ein Ton …', probe: { stn: 'lh35', kennt: '', hat: 'sommerfeld_rat' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Dezember 1935, wenn er als Flugkapitän nach London fliegt.', meldet: 'dauer_gelandet dauer_umgekehrt', raffer: [
    { g: 3.2, aus: 'heim', w: 'dauer_gelandet', zahl: {}, t: 'Punkte, Punkte, dann der Ton. Dann Striche, und du nimmst die Maschine ein wenig nach links, bis er wieder da ist, ganz ruhig. Einmal piept es tief, einmal hoch. Dann kommen aus der Watte zwei Reihen Lampen, und du bist genau dazwischen.' },
    { g: 1.4, aus: 'amsterdam', w: 'dauer_umgekehrt', zahl: {}, t: 'Punkte, Striche, Punkte. Du bekommst den Ton nicht zu fassen, und unter dir stehen Häuser, die du nicht siehst. In hundert Metern schiebst du die Hebel nach vorn. Hinter dir sagt niemand etwas.' },
    { g: 0.4, aus: 'not', w: 'dauer_gelandet', zahl: {}, t: 'Der Ton reißt ab, und als du etwas siehst, ist es Rasen. Sehr gepflegter Rasen mit drei Stäben darin.' },
    { g: 0.15, aus: 'bruch', w: '', zahl: {}, t: 'Der Ton ist sauber bis zuletzt. Nur ein Schornstein hält sich nicht daran.' } ] },
  sternflug: { modul: 'flug', n: 'Der Sternflug', art: 'Flug', wahl: ['Einsteigen. Um vier wird der Platz geschlossen.', 'Den Tag nur erzählen lassen.'], laedt: 'Dobrý den. Děkuji. Motor klepe …', probe: { stn: 'exil', hat: 'rosa_blieb' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 30. Juli 1936, wenn er ins Exil geht.', meldet: 'stern_spaet stern_papiere stern_gruss stern_verdacht stern_raus stern_verfehlt', raffer: [
    { g: 2.4, aus: 'raus', w: 'stern_raus, stern_gruss', zahl: {}, t: 'Fahnen aus sechzehn Ländern und dazwischen immer dieselbe. Du rollst ans Ende der Reihe und lässt den Motor laufen, weil er angeblich klopft. Sie kommt über das Gras, als wollte sie nur schauen. Als der Mann mit der Liste bei euch ist, seid ihr schon in der Luft. Über dem See begleiten euch zwei Jäger. Du winkst.' },
    { g: 1.2, aus: 'raus', w: 'stern_raus, stern_papiere, stern_verdacht', zahl: {}, t: 'Der Mann mit der Liste ist schneller, als du gedacht hast. Er blättert in deinem Pass und fragt nach dem Wetter in Pardubitz. Du sagst: Mein Motor klopft. Da steigt sie schon ein. Er schreibt noch, als ihr abhebt.' },
    { g: 0.8, aus: 'raus', w: 'stern_raus, stern_spaet, stern_gruss', zahl: {}, t: 'Es ist vier Uhr vorbei, als du aufsetzt, und du wirst aufgeschrieben. Danach interessiert sich keiner mehr für dich. Wer schon aufgeschrieben ist, gilt als erledigt. Sie steigt ein, und ihr rollt los.' },
    { g: 0.6, aus: 'not', w: 'stern_raus', zahl: {}, t: 'Sie steigt ein, und ihr rollt los. Zwanzig Kilometer hinter dem Platz ruckt der Motor und bleibt stehen. Jetzt klopft er wirklich.' },
    { g: 0.6, aus: 'leer', w: 'stern_verfehlt', zahl: {}, t: 'Aus der Luft sieht ein neuer Flugplatz aus wie eine Wiese, und eine Wiese sieht aus wie ein neuer Flugplatz.' },
    { g: 0.15, aus: 'bruch', w: '', zahl: {}, t: 'Fahnen aus sechzehn Ländern. Du siehst nach der Frau mit dem Koffer und nicht nach dem Rollwagen.' } ] },
},
stationen: {
tarn: { n: 'Getarnte Luftwaffe', zeit: '1933-01-29..1934-12', ort: 'Berlin-Staaken', bei: 'berlin flug soldat geheim', tuer: 'Zu der Staffel, die Reklame fliegt.', ruf: 'Bierwerbung auf dem Rumpf, Halterungen für Bomben darunter. Deutschland baut heimlich eine Luftwaffe auf.', dann: 'ruf_partei +1, geld +2', weiter: 'gesch stab dfs', zuege: 3, t: `
@ flugplatz | he51 62 66 s120 boden steht | meister l kinn | flieger ml anzug barhaupt salut | du r
> Auf dem Rumpf steht Werbung für Bier. Unter dem Rumpf sind Halterungen, für die der Mechaniker keinen Namen hat. Dort passen Bomben hinein. Alle tragen Zivil und grüßen wie Leutnants.`, weg: `
@ halle | offizier l anzug barhaupt +brief | du mr leder barhaupt | he51 74 64 s110 boden steht
> Zu Weihnachten 1934 kratzt ihr die Bierwerbung vom Rumpf. Bald soll jeder wissen dürfen, was ihr seid. In einem Schrank hängen Uniformen in eurer Größe, sogar die Orden sind schon angenäht.
offizier: Im Frühjahr sind wir die Luftwaffe, ganz offiziell. Sie bekommen eine Staffel im neuen Geschwader. Oder einen Schreibtisch im Stab, wenn Sie lieber wissen wollen, wozu.
> Ein drittes Papier kommt aus Darmstadt. Dort wollen sie ein Segelflugzeug für zehn Mann bauen und verraten nicht, wo es landen soll.
?? Welche Uniform nimmst du aus dem Schrank?` },
lh33: { n: 'Lufthansa unter Milch', zeit: '1933-01-29..1934-12', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Weiter Linie fliegen, für die Lufthansa.', ruf: 'Derselbe Platz, dieselben Strecken. Nur auf dem Leitwerk klebt jetzt ein Hakenkreuz.', dann: 'geld +2, blind +1', weiter: 'lh35 gesch exil netz', zuege: 3, t: `
@ flugplatz | ju52 58 64 s170 boden steht g-150 | du l nah
> Erhard Milch wechselt ins Ministerium und nimmt die besten Karten mit. Auf dem Seitenleitwerk der Ju 52 klebt jetzt ein roter Streifen mit Hakenkreuz. Im Flug sitzt du davor und siehst ihn nicht. Beim Aussteigen siehst du ihn.`, weg: `
@ flugplatz | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> Der Funker Behrend fehlt seit dem Sommer, ein Buchhalter seit dem Herbst. Behrend war Jude, und zuletzt hat auch sein Eisernes Kreuz nichts mehr geholfen. Der Buchhalter hat einen Witz erzählt. In der Kantine fragt keiner. An deinem Haken hängt ein Zettel, du sollst zum Betriebsleiter.
herr: London, dreimal die Woche. Unsere beste Strecke. Dafür brauchen wir Leute, auf die wir uns verlassen können.
> Er legt noch etwas daneben, ohne es zu erklären. Die Luftwaffe sucht Offiziere. Wer unterschreibt, wird Hauptmann.
{wenn frei.netz}> Auf dem Vorfeld hat dich gestern eine Frau gefragt, ob in deiner Maschine nach London noch ein Umschlag Platz hätte. Es gehe um Pässe. Sie hat dir angesehen, dass du nicht sofort Nein sagst.
{wenn frei.exil}> Und manchmal denkst du in London daran, einfach nicht mehr einzusteigen. Zu Hause packst du den Koffer jedes Mal ein bisschen voller.
?? Fliegst du für sie weiter?` },
werk33: { n: 'Rüstungsbetrieb', zeit: '1933-01-29..1934-12', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'In die Flugzeugfabrik, die jetzt Aufträge hat.', ruf: 'Der Staat bestellt, ohne zu sagen, wofür. Es gibt gutes Geld und drei Schichten.', dann: 'geld +3, ruf_partei +1', weiter: 'werk35 stab netz exil', erbe: 'werk35 netz exil', zuege: 3, t: `
@ fabrik | fahne 82 72 s90 | arbeiter l | du ml +brief
> Der Auftrag kommt in einem Umschlag ohne Absender. Zweihundert Rümpfe, Zweck: Schulflug. [held = hannes ? Du kannst rechnen, wie viele Schüler das wären. | Die Näherei macht drei Schichten, und du teilst sie ein.] Am Tor hängt eine neue Fahne.`, weg: `
@ fabrik | tiedge l froh +brief | du mr | arbeiter r weit
> Vor zwei Jahren wart ihr hundert, jetzt seid ihr sechshundert. Die „Schulflugzeuge“ haben Bombenschächte. Im Dezember 1934 lädt Tiedge die Belegschaft zu Würstchen ein und nimmt dich beiseite.
tiedge: [held = hannes ? Einer muss das Werk leiten, wenn wir nächstes Jahr nicht mehr so tun müssen als ob. Ich denke an Sie. | Ich brauche jemanden, der den Laden zusammenhält, wenn wir nächstes Jahr nicht mehr so tun müssen als ob. Ich denke an Sie.]
{wenn frei.stab & held = hannes}> Der Herr vom Ministerium hat auch an dich gedacht. Im Stab planen sie, was mit den Flugzeugen geschehen soll.
{wenn frei.netz}> Beim Hinausgehen hält dich einer aus der Schlosserei fest. Seine Schwiegereltern brauchen Papiere, um aus dem Land zu kommen. Er hat gehört, du könntest schweigen.
{wenn frei.exil}> Und du selbst? An der Grenze nach Prag kontrollieren sie noch nicht so genau. Der Zug fährt um 22 Uhr 10. Du hast nachgesehen, nur so.
?? Was wird aus dir in diesem Betrieb?` },
rlm: { n: 'Luftfahrtministerium', zeit: '1933-04..1934-12', ort: 'Berlin', bei: 'berlin geheim stab', tuer: 'In das neue Luftfahrtministerium.', ruf: 'Göring baut ein Ministerium für Flugzeuge, die es nicht geben darf. Du bekommst ein Zimmer und Einblick.', wenn: 'ruf_partei >= 1 | siege >= 5 | goering.merkt = 2 | ruf_presse >= 4', dann: 'wissen +2, ruf_partei +1, geld +2', weiter: 'stab werk35 netz', zuege: 3, t: `
@ treppe | oberst l froh | du r
> Lange Flure, junge Männer, und jede zweite Tür hat noch kein Schild. Im Vorzimmer erkennt dich einer vom Plakat, oder von früher, oder er tut nur so.`, weg: `
@ buero +schreibtisch | egon l | offizier ml +brief | du r anzug barhaupt
> Zwei Jahre lang hast du Papiere mit dem Stempel „Geheim“ gelesen. Du weißt jetzt, wie viele Bomber es geben wird und dass niemand in diesem Haus fragt, warum so viele. Im Dezember wird umverteilt.
offizier: Der Stab zieht um. Die planen, wohin das alles fliegt. Oder Sie übernehmen eines der Werke. Da sehen Sie wenigstens, was Sie angerichtet haben.
{wenn frei.netz}> Auf deinem Tisch liegt noch eine andere Akte, versehentlich. Es ist eine Liste mit Namen und Adressen, von Leuten, die abgeholt werden sollen. Du liest sie zweimal. Du hast ein gutes Gedächtnis.
?? Was machst du mit dem, was du weißt?` },
still: { n: 'Der stille Weg', zeit: '1933-01-29..1934-12', ort: 'Berlin', bei: 'berlin zivil', tuer: 'Sich aus allem heraushalten.', ruf: 'Keine Partei, keine Uniform, keine Meinung im Treppenhaus. Du hoffst, dass es vorbeigeht.', weiter: 'lh35 exil dfs netz', erbe: 'netz exil', zuege: 3, t: `
@ treppe | kasulke l seite | du r +zeitung
> Du grüßt so, dass es nach einem Gruß aussieht. Du liest die Zeitung von hinten. [taxi ? Als Fahrer erfährst du genug. | Im Treppenhaus wird es leiser, wenn jemand die Tür unten öffnet.]`, weg: `
@ treppe abend | kasulke l | du mr | pimpf r weit
> Es ist nicht vorbeigegangen. Du hast zwei Jahre nichts gesagt, und jetzt fällt genau das auf. Im Treppenhaus hängt eine Liste, wer zum Fest geflaggt hat. Hinter deinem Namen ist ein Strich.
kasulke: Man fragt schon nach Ihnen. Ich sage immer, Sie sind eben ein stiller Mensch.
{wenn frei.lh35 & held = hannes}> Die Lufthansa sucht wieder Piloten für die Strecke nach London. Zwei Nächte in der Woche wärst du nicht hier.
{wenn frei.dfs & held = hannes}> In Darmstadt sucht ein Institut jemanden, der sich mit Segelflugzeugen auskennt. Reine Forschung, schreiben sie. Drei Wörter weiter steht „geheim“.
{wenn frei.netz}> Und im dritten Stock wohnt eine Familie, die Besuch von einer Engländerin mit flachen Schuhen bekommt. Die Engländerin hat gestern auch bei dir geklopft. Sie sucht Leute, die stille Menschen sind.
{wenn frei.exil}> Oder du gehst. Nach Prag braucht man noch kein Visum. Nur einen Koffer und den Mut, ihn über den Hof zu tragen.
?? Kannst du weiter still sein?` },
wid: { n: 'Untergrund', zeit: '1933-01-29..1934-12', ort: 'Berlin-Wedding', bei: 'berlin links geheim', tuer: 'In den Untergrund gehen.', ruf: 'Flugblätter gegen Hitler drucken und verteilen. Falsche Namen, wechselnde Wohnungen. Darauf steht Gefängnis.', wenn: 'ruf_grund >= 1 | held != hannes', dann: 'ruf_grund +2, akte +2', weiter: 'netz lager exil', erbe: 'netz lager exil', zuege: 3, t: `
@ keller | arbeiter ml +brief | frau mr | du r
> Fünf Leute kennen fünf Leute. Du kennst nur Decknamen und einen Briefkasten in der Pankstraße. [held.fliegt ? Flugblätter wiegen nichts, und aus der Luft fallen sie weit. | Das Papier riecht nach Spiritus, und du riechst danach auch.]`, weg: `
@ keller nacht | arbeiter l | du mr | haeftling r fern
> Von den fünf, die du kanntest, sitzen drei. Einer hat geredet, das kann man ihm nicht vorwerfen, du hast seine Hände gesehen. Der Briefkasten in der Pankstraße ist übermalt.
arbeiter: So geht es nicht weiter. Flugblätter retten keinen. Es gibt Leute, die beschaffen Pässe und bringen Menschen über die Grenze. Eine Engländerin ist dabei. Das ist still, aber es hilft.
{wenn frei.exil}arbeiter: Oder du gehst selbst. Dein Name steht auf einer Liste, seit Montag. Der Zug nach Prag fährt abends.
?? Bleibst du in Berlin?` },
haft: { n: 'Columbia-Haus', zeit: '1933-07..1934-12', ort: 'Berlin-Tempelhof', bei: 'haft', fall: 'akte >= 1 | ruf_grund >= 2', chance: .4, dann: 'akte +2, nerven +3, columbia_gesehen', weiter: 'lager exil lh35', erbe: 'lager exil', t: `
@ treppe nacht | kriminaler l | kriminaler ml | du r
> Sie kommen um fünf Uhr früh, zu zweit, und klingeln wie der Milchmann. [ruf_grund >= 2 ? Jemand hat eine Adresse verraten, unter der man dich gesehen hat. | Jemand hat gemeldet, was du gesagt hast.] Du darfst dir die Schuhe binden. Sie sagen nicht, wohin es geht, aber die Fahrt ist kurz.
@ zelle | du m sitzt
> Das Columbia-Haus ist ein Gefängnis der SS, gegenüber vom Flughafen. [held = lene ? Durch das Gitter siehst du die Flugzeuge starten. Du zählst sie, bis die Tür wieder aufgeht. | Von deiner Zelle hörst du die Flugzeuge starten. Du erkennst die Motoren und sagst dir ihre Namen vor, bis die Tür wieder aufgeht.]`, weg: `
@ zelle +gitter | beamter l +brief | du mr
> Im Dezember rufen sie deinen Namen, und du gehst eine Treppe hinunter statt hinauf. Unten liegt dein Mantel. Ein Beamter schiebt dir ein Papier hin.
beamter: Sie unterschreiben, dass Sie gut behandelt worden sind. Und dass Sie wissen, was beim nächsten Mal passiert.
> Draußen schneit es. Du kannst jetzt gehen, aber es ist nicht mehr dieselbe Stadt. In jedem Schaufenster siehst du nach, ob jemand hinter dir geht.
{wenn frei.lh35 & held = hannes}> Ein alter Kollege hat für dich gebürgt. Bei der Lufthansa würdest du wieder fliegen dürfen, nach London, unter Aufsicht.
{wenn frei.exil}> Und um 22 Uhr 10 fährt ein Zug nach Prag. Du hast noch einen gültigen Pass. Sie haben vergessen, ihn dir abzunehmen.
?? Was machst du mit der Freiheit?` },
gesch: { n: 'Geschwader', zeit: '1935-03..1936-07', ort: 'Döberitz', bei: 'flug soldat', tuer: 'Offizier in der neuen Luftwaffe werden.', ruf: 'Die Tarnung ist vorbei. Du führst eine Staffel junger Leute, die von dir hören wollen, wie Krieg ist.', dann: 'ruf_truppe +1, ruf_partei +1', weiter: 'condj condk heim test', t: `
@ flugplatz | he51 66 66 s110 boden steht | flieger l froh luftwaffe schiff | flieger ml froh luftwaffe schiff | du r
> Im März 1935 wird die Luftwaffe öffentlich. Aus den Bierfliegern werden über Nacht Offiziere. Die Jungen wollen von dir hören, wie Richthofen war, und warten auf nur eine Antwort.`, weg: `
@ buero | egon l +brief | du mr barhaupt
> In Spanien putscht ein General gegen seine eigene Republik, und in Berlin werden die Fahnen für die Olympischen Spiele gebügelt. Egon von Rathen schließt die Tür, bevor er sich setzt.
egon: Der General heißt Franco und hat um Flugzeuge gebeten. Wir schicken auch Leute, die sie fliegen. Offiziell sind es Touristen. Man kommt mit einer Sonderzulage zurück und mit Erfahrung.
> Es gibt Plätze bei den Jägern und bei den Bombern. Wer nicht will, muss es heute sagen. Danach weiß er zu viel.
{wenn frei.test}egon: In Rechlin suchen sie auch noch Testpiloten. Das ist gefährlicher als Spanien, aber man schläft im eigenen Bett.
?? Gehst du als „Tourist“ nach Spanien?` },
lh35: { n: 'Flugkapitän', zeit: '1935-01..1936-07', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Nach London fliegen, für die Lufthansa.', ruf: 'Berlin, Amsterdam, London. An Bord sitzen Geschäftsleute und Menschen, die nicht zurückkommen werden.', dann: 'geld +1', weiter: 'lbr heim test', t: `
@ kabine | herr l seite traurig | dame ml seite traurig | du r schirm anzug
> Berlin, Amsterdam, London. Manche Fahrgäste kaufen nur die Hinfahrt. Sie sehen bis zur Grenze nicht aus dem Fenster und danach sehr lange.`, weg: `
@ buero abend | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> In Spanien haben Generäle geputscht. Drei Tage später nimmt die Lufthansa zwanzig Ju 52 aus dem Fahrplan, ohne zu sagen, warum. Dich ruft man nach Feierabend.
herr: Eine Frachtstrecke. Marokko nach Spanien und zurück. Zivile Papiere, doppeltes Geld. Mehr erfahren Sie dort.
> Du kannst Nein sagen. Dann fliegst du von Berlin aus weiter, was übrig bleibt.
{wenn frei.test}> Oder du gehst zur Erprobungsstelle nach Rechlin. Dort suchen sie Leute, die einen Motor verstehen, bevor er ausfällt.
?? Fliegst du nach Marokko?` },
stab: { n: 'Stab', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'An einen Schreibtisch im Stab.', ruf: 'Dort planen sie, wohin die neue Luftwaffe fliegen soll. Du siehst die Karten, bevor es Befehle sind.', dann: 'wissen +2, egon.bez +1', weiter: 'condk heim', t: `
@ buero nacht +schreibtisch | oberst l zeigt | tafel 58 62 s90 | du r
> Auf dem Tisch liegen Studien über Städte, die ihr nicht besitzt. Jemand hat mit Lineal berechnet, wie breit eine Straße sein muss, damit Feuer nicht hinüberspringt.`, weg: `
@ buero nacht +schreibtisch | egon l | oberst ml +brief | du r
> Seit zwei Jahren rechnest du aus, wie viele Bomben eine Stadt braucht. In Spanien ist jetzt Bürgerkrieg, und ein General namens Franco hat um Hilfe gebeten. Der Oberst sieht aus wie jemand, der Geburtstag hat.
oberst: Endlich können wir nachprüfen, was wir rechnen! Wir schicken eine Kampfgruppe. Sie fliegen mit, Wieland, und schreiben mir auf, was unten ankommt.
egon: Oder er bleibt hier. Jemand muss ja das Telefon hüten.
> Er sagt es leichthin. Aber er sieht dich dabei an, als wäre das der bessere Rat.
?? Willst du sehen, was unten ankommt?` },
dfs: { n: 'Lastensegler', zeit: '1935-01..1936-07', ort: 'Darmstadt', bei: 'flug segeln geheim', tuer: 'An das Segelflug-Institut in Darmstadt.', ruf: 'Reine Forschung, heißt es. Dort planen sie ein Segelflugzeug, das zehn Mann lautlos hinter eine Front bringt.', wenn: 'segel >= 1 | kunst >= 2 | stn = tarn', dann: 'segel +1, wissen +1', weiter: 'heim test', t: `
@ flugplatz | segler 60 62 s170 boden steht | oberst l +buch | du r
> So einen großen Segler hast du noch nie gesehen. Er ist für Wetterforscher gebaut und trägt drei Mann. Der Oberst mit dem Notizbuch fragt, ob das auch mit zehn ginge, nachts, und auf einer Wiese. Du sagst, dann fliege er wie eine Kiste. Er schreibt auf: fliegt.`, weg: `
@ halle | gleiter 62 66 s150 boden steht | offizier l +buch | du mr leder barhaupt
> In der Halle bauen sie den neuen Segler in voller Größe, erst einmal aus Latten und Packpapier. Zehn Soldaten setzen sich hinein, einer hinter dem anderen, das Gewehr zwischen den Knien. Ein General nimmt die Zeit, bis alle wieder draußen sind.
offizier: Ab heute ist hier alles geheim, auch Ihr Name. Bleiben Sie, kommen Sie nicht mehr heraus. Gehen Sie, dann jetzt.
> Du gehst. In Berlin gibt es Arbeit bei den Fliegerschulen, nichts Großes.
{wenn frei.test}> Und in Rechlin suchen sie Testpiloten, für alles, was einen Motor hat. Sie haben schon angerufen. Woher sie die Nummer haben, sagen sie nicht.
?? Wo fliegst du weiter?` },
werk35: { n: 'Werkleiter', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Das Flugzeugwerk leiten.', ruf: 'Neunhundert Arbeiter, ein Dienstwagen und Bomber am Fließband. Jeder in Berlin kennt jetzt deine Unterschrift.', dann: 'geld +2, wissen +1', weiter: 'heim test', erbe: 'heim', t: `
@ fabrik +tisch | arbeiter l weit sitzt | du r nah
> Neunhundert Arbeiter, Betriebsappell um sieben. In der Kantine sitzt immer einer allein, und du weißt, warum die anderen sich nicht dazusetzen.`, weg: `
@ fabrik abend | tiedge l ernst | du mr | arbeiter r weit
> In Spanien ist Bürgerkrieg, und am nächsten Tag verlangt das Ministerium zwanzig Flugzeuge, sofort, ohne Hoheitszeichen. Du sollst unterschreiben, dass sie verschrottet wurden.
tiedge: Fragen Sie nicht. Und wenn Sie fragen müssen, dann bitte nicht hier.
> Am Abend räumst du deinen Schreibtisch auf, gründlicher als sonst. Es gibt in Berlin noch Arbeit, bei der man nur für das unterschreibt, was man gesehen hat. Schlecht bezahlt, aber es gibt sie.
{wenn frei.test}> Oder du fliegst die Maschinen wieder selbst. Rechlin sucht Testpiloten. Dann wüsstest du wenigstens, was sie können, bevor sie jemand auf eine Stadt loslässt.
?? Bist du noch der Richtige an diesem Schreibtisch?` },
exil: { n: 'Exil', zeit: '1935-01..1936-07', ort: 'Prag', bei: 'ausland exil', tuer: 'Aus Deutschland fortgehen.', ruf: 'Mit zwei Koffern über die Grenze nach Prag. Zurück geht es nur, wenn sich in Deutschland alles ändert.', wenn: 'akte >= 2 | ruf_grund >= 2 | dora.da & ehe = dora | viktor.bez >= 4 | held = dora | stn = still', dann: 'geld -2', weiter: 'rep fremd', erbe: 'fremd', t: `
@ stube regen | koffer 40 92 s120 | koffer 54 94 s100 | du l traurig
> Zwei Koffer, ein Zimmer zum Hof, ein Wörterbuch. Im Café sitzen dreißig Leute, die alle bald zurückkehren. Nach einem halben Jahr sagt das keiner mehr.`, weg: `
@ salon regen +tisch | herr l +zeitung | du mr | dame r weit
> Im Café reden sie nur noch von Spanien. Dort haben Generäle gegen die Republik geputscht, und aus Berlin bekommen sie Flugzeuge. Zwei am Nachbartisch zahlen und gehen packen.
{wenn frei.rep}herr: Die Republik nimmt jeden, der fliegen kann. Da unten kann man zum ersten Mal auf sie schießen, statt vor ihnen wegzulaufen. Und in Paris geben sie Ihnen die Papiere dafür.
> Prag ist klein geworden. Die deutsche Gesandtschaft lässt fotografieren, wer im Café sitzt, und dein Visum läuft im August ab. Alle, die es sich leisten können, fahren weiter nach Paris.
?? Wohin von hier?` },
lager: { n: 'Lager', zeit: '1935-01..1936-07', ort: 'Lichtenburg', bei: 'haft kz', fall: 'akte >= 3', chance: .35, dann: 'nerven +3, akte +1, wissen +2', weiter: 'lg rep', erbe: 'lg fremd', t: `
@ treppe nacht | kriminaler l | kriminaler ml | du r
{wenn kam.haft}> Statt der Entlassung kommt ein Lastwagen. Vierzehn Leute auf der Pritsche, keiner sagt etwas. In Prettin steht ein altes Schloss, die Lichtenburg, und an der Einfahrt nehmen sie dir den Namen ab und geben dir eine Nummer.
{wenn !kam.haft}> Sie holen dich vor dem Briefkasten ab, bei dem du seit Wochen kein gutes Gefühl hattest. Zwei Verhöre, eine Unterschrift, dann ein Lastwagen. In Prettin steht ein altes Schloss, die Lichtenburg, und an der Einfahrt geben sie dir eine Nummer.
@ lager | du ml
> Schutzhaft heißt es, ohne Datum am Ende. Ihr tragt Steine von links nach rechts. Neben dir gehen ein Pfarrer, ein Schriftsetzer und ein Mann, der über die falsche Sache gelacht hat.`, weg: `
@ lager regen | haeftling l nah | du mr | wache r fern
> Vor den Olympischen Spielen lassen sie einige frei, weil Besuch aus dem Ausland kommt. Man gibt dir deinen Mantel und eine Fahrkarte. Der Schriftsetzer drückt dir beim Abschied etwas in die Hand, einen Zettel, so klein wie ein Fingernagel.
{wenn frei.rep}haeftling: In Spanien schießen sie auf Faschisten. Die Adresse ist in Paris. Lern sie auswendig und iss sie auf.
{wenn !frei.rep}haeftling: Die Adresse ist in Paris. Lern sie auswendig und iss sie auf.
> In Berlin musst du dich jeden Tag bei der Polizei melden. Am dritten Tag gehst du nicht mehr hin.` },
netz: { n: 'Netzwerk', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'Menschen helfen, die fortmüssen.', ruf: 'Ein paar Leute besorgen Pässe, Stempel und Fahrkarten für Verfolgte. Jemand hat deinen Namen genannt.', wenn: 'arm_unten | ruf_grund >= 1 | lene_gerettet | lene_versteckt | koffer | jonas.bez >= 2 | dora.bez >= 3 | held != hannes', dann: 'ruf_grund +2, trifft abbott', weiter: 'lbr heim rep', erbe: 'heim fremd', t: `
@ stube +glaeser | abbott l | herr ml barhaupt | du r
> Niemand nennt es so. Eine Quäkerin, ein Drucker, ein Beamter, der Stempel verlegt. Man trifft sich zum Tee. Die Listen lernt ihr auswendig und esst danach den Zettel.`, weg: `
@ kueche abend +tisch | abbott l | du mr | herr r weit
> Berlin putzt sich für die Olympischen Spiele heraus, und in deiner Küche sitzt Miss Abbott vor einer kalten Tasse Tee. Zwei aus eurer Gruppe sind verhaftet. Sie hat alle Listen im Kopf und streicht sie dort durch.
abbott: Wir müssen eine Weile still sein. Niemand trifft niemanden. Sie sollten etwas ganz Gewöhnliches tun.
{wenn frei.lbr & held = hannes}> Gewöhnlich wäre zum Beispiel ein Auftrag der Lufthansa: Fracht von Marokko nach Spanien, wo seit einer Woche Bürgerkrieg ist. Wer dort fliegt, steht in Berlin auf keiner Liste.
{wenn frei.rep & held = hannes}> Nicht gewöhnlich wäre, was der Drucker vorhat. Er will nach Spanien, auf die Seite der Republik. Die suchen Flieger.
{wenn frei.fremd}abbott: Oder Sie gehen selbst. Ich habe noch einen Pass, er sieht Ihnen beinahe ähnlich. Der Zug nach Paris fährt am Donnerstag.
?? Was tust du, bis es wieder sicher ist?` },
},
szenen: [
{ id: 'fackeln', art: 'fest', zeit: '1933-01-30..1933-01-30', bei: 'berlin', wenn: 'stn != lh33', t: `
@ strasse nacht | menge 40 88 s90 vorn | menge 66 92 s110 vorn | rauch 60 70 s60 | sa 86 weit
> [bei.flug ? Beim Landeanflug auf Tempelhof siehst du es zuerst | Aus dem Dachfenster siehst du es zuerst]: Ein Lichtband zieht durch das Brandenburger Tor. Es sind Fackeln, Hitler ist Kanzler. Von weitem sieht es schön aus. Man hört nichts.
?? Morgen steht es in allen Zeitungen. Was tust du heute Abend?
? Hingehen und am Straßenrand zusehen. {wissen +1}
?> Aus der Nähe riecht es nach Pech. Neben dir hebt ein Vater seinen Jungen auf die Schultern, damit er sich später daran erinnert.
{wenn august.lebt}? Mit dem Vater vor dem Radio sitzen. {august.bez +1}
?> Er sagt den ganzen Abend nichts. Als sie zu singen anfangen, dreht er am Knopf, bis es knackt.
? [bei.flug ? Schlafen, der Flug geht früh. | Das Fenster schließen und schlafen gehen.] {nerven -1}
?> Am Morgen klebt schwarzes Pech auf der Straße. Es geht schwer ab.
` },
{ id: 'lichtband', ort: 'Berlin-Tempelhof', art: 'fest', zeit: '1933-01-30', bei: 'lh33', t: `
# Das Lichtband
@ kabine nacht | sommerfeld33 l seite +zeitung | maedchen33 40 seite | du r schirm anzug
> Montag, der 30. Januar 1933. Du fliegst die Abendmaschine aus Frankfurt. Es ist eine Ju 52 mit drei Motoren, und sie trägt vierzehn Fahrgäste, als wäre es nichts.
@ kabine nacht | behrend l nah | du r schirm anzug
> Neben dir sitzt Behrend, der Funker. Er hat das Eiserne Kreuz, eine Frau, die gut kocht, und seit heute Mittag schlechte Laune. Um eins kam eine Nachricht aus Berlin: Hitler ist Reichskanzler.
behrend: Das ist der vierte in neun Monaten. Der hält auch nicht länger als die anderen.
> In der letzten Reihe sitzt Herr Sommerfeld, der mit Kerzen handelt und jeden Monat mitfliegt. Zu Weihnachten bekommt jeder auf dem Flughafen eine Schachtel von ihm. Hinter Potsdam wird es im Norden hell.
! fackelflug
:heim
{wenn hier.fackel_runde}@ flugplatz nacht | herr l lacht homburg | maedchen33 ml | du mr schirm
{wenn hier.fackel_runde}> Der Herr mit dem Abzeichen steckt dir beim Aussteigen fünf Mark in die Brusttasche. Er hat Tränen in den Augen. Das Mädchen will wissen, wo eigentlich die Frauen gewesen sind.
{wenn hier.fackel_gerade}@ flugplatz nacht | herr l zorn homburg +buch | dame ml | du mr schirm
{wenn hier.fackel_gerade}> Der Herr mit dem Abzeichen lässt sich deinen Namen buchstabieren. Die Dame mit dem Hut gibt dir die Hand und hält sie einen Augenblick zu lange fest.
{wenn hier.fackel_dunkel}> Du hast die Maschine im Dunkeln aufgesetzt. Die vierzehn hinten haben es nicht gemerkt. Behrend hat es gemerkt, er hat noch immer die Hand am Sitz.
-> lampen
:not
@ land nacht | ju52 62 62 s150 boden steht | herr 20 weit homburg | dame 32 weit | du r schirm
> Ihr steht auf einem Acker vor der Stadt, heil und nass bis zu den Knien. Vierzehn Leute gehen im Gänsemarsch zur Straße. Als ihr am Flughafen seid, ist es elf.
-> lampen
:bruch
{dann verwundet +1, nerven +1, geld -1}
@ flugplatz nacht | bruch 62 66 s110 | behrend l wunde | du r schirm
> Ein Schlüsselbein, zwei Rippen und eine blutige Nase, verteilt auf sechzehn Leute. Das ist wenig für so viel Blech. Es dauert zwanzig Minuten, bis jemand kommt. Sie haben alle in die andere Richtung gesehen.
:lampen
@ flugplatz nacht | lehmann33 l nah angst +lampe | du mr schirm +buch
> Einer kommt mit einer Taschenlampe über den Platz gelaufen, ohne Mütze. Es ist Lehmann, der Wart. Heute war er für die Lampen eingeteilt.
lehmann33 (angst): Ich war nur zehn Minuten auf dem Dach. Alle waren auf dem Dach, wegen dem Umzug. Ich hab nicht mehr dran gedacht, dass noch einer kommt.
> Du hattest vierzehn Leute an Bord, und der Platz war schwarz. Im Bordbuch gibt es dafür eine Zeile, sie heißt „Besondere Vorkommnisse“. Lehmann hat drei Kinder und sieht auf deinen Bleistift.
?? Was schreibst du in die Zeile?
? „Platz ohne Licht. Eingeteilt war Lehmann.“ {lehmann_gemeldet, nerven -1} -> tram
?> Er bekommt eine Verwarnung und vier Wochen Nachtdienst. Du hattest recht. Die Lampen brennen von da an immer.
? „Keine.“ {lehmann_gedeckt} -> tram
?> Er liest das Wort im Licht seiner Taschenlampe, zweimal. „Das vergess ich Ihnen nicht“, sagt er. Das sagen viele. Er meint es.
:tram
@ strasse nacht | sommerfeld33 l nah | du mr mantel schirm | rauch 74 60 s50
> Vor dem Flughafen steht Herr Sommerfeld an der Haltestelle. Die Straßenbahn fährt heute nicht, die Stadt ist voll. Man hört sie singen, sogar hier.
sommerfeld33: Mein Prokurist hat mich in Frankfurt angerufen, so hat er sich gefreut. Sechs Zentner Paraffin, bar bezahlt. Er hat gefragt, ob es für eine Kirche ist. Sie haben gelacht.
> Er heißt Siegfried Sommerfeld und geht an den hohen Feiertagen in die Synagoge in der Fasanenstraße. Achthundert Mark liegen in seiner Kasse. Von denen, sagt er.
?? Er fragt dich, was er mit dem Geld machen soll. Was sagst du?
? „Geld ist Geld. In vier Wochen redet keiner mehr davon.“ {} -> nachwort
?> „Das sagt mein Prokurist auch“, sagt er. Er geht zu Fuß nach Hause, den ganzen Weg am Umzug entlang, weil es keinen anderen gibt.
? „Legen Sie es weg. Für eine Fahrkarte.“ {sommerfeld_rat} -> nachwort
?> Er lacht, dann nicht mehr. „Einfach oder hin und zurück?“, fragt er. Er wartet deine Antwort nicht ab.
:nachwort
= druck
# Was davon stimmt
> Am Abend des 30. Januar 1933 zogen SA, SS und der Soldatenbund Stahlhelm mit Fackeln durch das Brandenburger Tor zur Reichskanzlei. Wie viele es waren, weiß niemand genau. Die Zeitungen der Partei nannten sehr hohe Zahlen, Schätzungen gehen von etwa zwanzigtausend aus. Viele der Bilder, die man heute kennt, wurden später nachgestellt, mit mehr Fackeln.
> Die Ju 52 flog damals schon für die Lufthansa. Dieser Flug, der dunkle Platz, Behrend, Lehmann und Herr Sommerfeld sind erfunden.
` },
{ id: 'parteibuch', art: 'fest', zeit: '1933-04..1933-04-30', wenn: '!bei.fern & !bei.links', t: `
= formular
@ buero +schreibtisch | herr l froh reicht barhaupt | du r
> Ab dem ersten Mai nimmt die NSDAP niemanden mehr auf. Der Kollege hat das Formular schon ausgefüllt, mit deinem Namen, in schöner Schrift. Unten ist eine Linie.
?? Ein Parteibuch hilft beim Fliegen, das weiß jeder. Unterschreibst du?
? Ja. {parteibuch #parteibuch, ruf_partei +2, geld +1} -> ja
? Nein. Du legst den Stift hin. {kein_parteibuch, ruf_partei -1, akte +1} -> nein
? „Ich habe mein Soldbuch vergessen.“ Das ist eine Ausrede. {kein_parteibuch} -> spaeter
:ja
> Es ist nur Papier. Der Kollege pustet die Tinte trocken und nennt dich zum ersten Mal beim Vornamen.
-> ende
:nein
> Er nimmt das Formular wieder an sich. Er zerreißt es nicht. Er legt es in eine Mappe.
-> ende
:spaeter
herr: Dann morgen.
> Morgen bist du in Königsberg und übermorgen ist die Liste geschlossen.
` },
{ id: 'rosa33', ort: 'Berlin', art: 'folge', zeit: '1933-04-24..1933-09', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ treppe | rosa29 l nah ernst +koffer | sa mr weit | du r mantel
> Wiesenstraße, dritter Stock. Du bist auf der Treppe, weil Erna Lemke dir geschrieben hat. Das Schild „Dr. med. R. Hirsch, alle Kassen“ hängt noch, aber jemand hat die letzten zwei Wörter überklebt. Seit dem 22. April dürfen jüdische Ärzte nicht mehr für die Krankenkassen arbeiten. Im Wedding hat niemand Geld für einen Arzt ohne Kasse.
{wenn licht_laken}> Auf dem Bescheid steht noch etwas: „betätigte sich im Mai 1929 für die Kommune“. Sie hat damals ein Laken durch einen Scheinwerfer getragen, und einer hat ihren Namen aufgeschrieben. Die Liste hat die Regierung überlebt, die sie angelegt hat.
{wenn licht_tisch}> „Von dem Küchentisch damals weiß keiner“, sagt sie. „Das hilft mir nicht. Für das, was sie mir vorwerfen, musste ich nichts tun.“
rosa29: Eine Kollegin in Haifa schreibt, sie brauchen dort Chirurgen. Eine in Prag schreibt, sie brauchen keine. Ich habe elf Frauen, die im Sommer niederkommen. Was meinen Sie?
?? Sie meint die Frage ernst. Unten vor dem Haus steht ein SA-Mann und liest die Türschilder. Was rätst du ihr?
? „Haifa. Ich bringe Sie zum Zug.“ {rosa_fort, geld -1, ruf_grund +1, folge rosa46 1946-05..1947-06}
?> Am Anhalter Bahnhof stehen neun von den elf Frauen, die meisten sehr rund. Sie gibt jeder einen Zettel mit einer Adresse. Dir gibt sie ihre weiße Binde. „Falls Sie wieder einmal wo durchmüssen.“
? „Bis zum Herbst ist der Spuk vorbei.“ {rosa_blieb, folge rosa46 1946-05..1947-06}
?> Sie nickt langsam, wie bei einem Kranken, der sagt, es gehe ihm schon besser. Dann schließt sie die Tür auf und ruft die Nächste herein.
? „Ich weiß es nicht.“ {rosa_blieb, nerven +1, folge rosa46 1946-05..1947-06}
?> „Danke“, sagt sie. „Alle anderen wussten es.“ Sie bringt in diesem Sommer alle elf Kinder zur Welt. Für neun bekommt sie Kartoffeln.
` },
{ id: 'himmel33', ort: 'Berlin', art: 'folge', zeit: '1933-03..1933-08', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ treppe | sa l nah | sa ml weit | du r hemd barhaupt
{wenn schrift_hunger}-> hunger
> Zwei Männer in Braun stehen vor der Tür. Du brauchst einen Moment, bis du merkst, dass sie sich freuen.
sa: Sie sind das! Der vom Tempelhofer Feld! Sie haben ihn an den Himmel geschrieben, als es noch etwas gekostet hat!
> Zum Erntedank soll er wieder dort stehen, größer. Sie haben eine Urkunde dabei. Auf der Treppe über euch bleibt jemand stehen und geht dann sehr leise weiter.
?? Sie halten dir die Urkunde hin und warten auf ein Datum. Was sagst du?
? Die Urkunde nehmen und sagen, du hättest es an der Lunge. Vom Rauch. {ruf_partei +1, schuld +1, luegen +1}
?> Sie wünschen gute Besserung. Von da an grüßt dich das halbe Haus freundlicher und die andere Hälfte gar nicht mehr.
? „Ich habe es für das Dreifache geschrieben. Für nichts anderes.“ {ruf_partei -1, nerven +1}
?> Der Jüngere lacht, weil er es für einen Witz hält. Der Ältere rollt die Urkunde wieder zusammen.
-> ende
:hunger
> Zwei Männer in Braun stehen vor der Tür. Einer hat ein Zeitungsfoto in der Hand. Darauf ist der Himmel über Tempelhof und das Wort HUNGER.
sa: Schöne Handschrift. Wir haben fast ein Jahr gesucht. Ihr Kunde von damals sitzt jetzt im Rathaus.
{dann akte +1, verwundet +1}
> Es dauert nicht lange. Sie sind nicht einmal wütend. Danach fegt Frau Kasulke von gegenüber das Glas auf, ohne ein Wort zu sagen, und bringt dir ein Stück Fleisch für das Auge. Es ist Sonntag, sie hat nur das eine.
?? Der Ältere hat das Foto auf der Treppe verloren. Was machst du damit?
? Verbrennen. {nerven +1}
?> Es brennt grün, wegen der Druckfarbe. Das Wort bleibt am längsten stehen.
? Aufheben. {himmel_foto #zeitung, ruf_grund +1}
?> Du legst es in die Bibel. Dort sieht nie jemand nach, sagt deine Mutter immer.
` },
{ id: 'kessler34', ort: 'Berlin', art: 'folge', zeit: '1934-01..1935-12', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ amt | kessler34 l nah +buch | du r mantel barhaupt
> Eine Vorladung ohne Grund. Hinter dem Schreibtisch sitzt der junge Mann, der im April 1932 neben dir im Flugzeug saß. Er trägt jetzt Schwarz und hat ein Vorzimmer.
kessler34: Kessler. Sie erinnern sich? Ich habe damals gesagt, wir haben Zeit.
{wenn motorschaden}> Er schlägt eine Mappe auf. Darin liegt ein Gutachten über zwei Ölhähne, eine Karte mit einem Kartoffelacker und deine Unterschrift von 1932, vergrößert.
{wenn wahl_ertappt}> Er schlägt eine Mappe auf. Darin liegt eine einzige Seite, eng beschrieben, mit Datum und Uhrzeit. Er hat sie damals im Flugzeug angefangen.
{wenn !motorschaden & !wahl_ertappt}> Er schlägt eine Mappe auf. Darin liegt ein Foto deines Flugzeugs in einer Hecke bei Lüneburg. Er fragt sich seit zwei Jahren, sagt er, wie viel Wind das eigentlich war.
kessler34: Es ist ein Glücksfall, dass ihm nichts passiert ist. Für Deutschland und für Sie. Ich könnte das weitergeben. Oder ich könnte hier unten eine Ablage haben, in der es liegen bleibt. Das kommt darauf an, was für ein Mensch Sie heute sind.
?? Er schiebt dir ein leeres Blatt hin. Er will wissen, wer von den alten Fliegern so redet wie du. Was schreibst du?
? Deinen eigenen Namen. Sonst nichts. {akte +1, ruf_grund +1, nerven +2}
?> Er liest ihn und lächelt zum ersten Mal. „Das ist wenigstens leserlich“, sagt er und legt das Blatt in die Mappe. Die Mappe bleibt auf dem Tisch. Du weißt bis zuletzt nicht, in welche Ablage sie kommt.
? Drei Namen von Leuten, die schon tot sind. {luegen +1, nerven +1, wissen +1}
?> Er wird es merken, aber es dauert. In Behörden dauert es immer am längsten, bis jemand merkt, dass einer tot ist.
? Zwei Namen von Leuten, die leben. {schuld +3, akte -1, ruf_grund -2}
?> Er bedankt sich und bringt dich selbst zur Tür. Einen der beiden siehst du im Sommer auf der anderen Straßenseite. Er grüßt dich. Er weiß es nicht.
` },
{ id: 'august_haft', ort: 'Berlin', art: 'fest', zeit: '1933-07..1933-09', held: 'alle', wenn: 'august.lebt', t: `
@ stube nacht | mathilde l traurig haelt | lene ml traurig | du r
> Sie haben den Vater aus der Werkstatt geholt. Er sitzt im Columbia-Haus, dem Gefängnis der Gestapo neben dem Flughafen. Die Mutter hat ihm ein sauberes Hemd gebracht und das alte zurückbekommen. Sie hat es in den Ofen gesteckt, bevor du es sehen konntest.
?? Wie bekommst du ihn frei?
{wenn goering.merkt = 2 | siege >= 10 | egon.da}? Bei einem alten Kommandeur aus dem Krieg vorsprechen, der jetzt etwas zu sagen hat. {august_haft, august_geholfen ~egon, ruf_partei +1, egon.schuld -1} -> zeit
? Jeden Tag am Tor stehen und nach ihm fragen. {august_haft, august_tor, akte +1, august.bez +2} -> zeit
? Gar nicht. Er ist Sozialdemokrat, kein Verbrecher. Das legt sich. {august_haft, august_wart, august.bez -2, schuld +1} -> zeit
:zeit
{wenn stn != lh33 | held != hannes}-> frei
@ kabine | behrend l seite | du r nah schirm
> Bis dahin musst du fliegen. Das Columbia-Haus steht am Rand deines Flughafens, und der Anflug führt so dicht daran vorbei, dass man in den Hof sieht. Um drei Uhr haben sie Hofgang. Sie gehen im Kreis. Der mit den kurzen Schritten ist er.
> Der Vater kann nicht heraufsehen, das ist verboten. Aber er hat dreißig Jahre lang Motoren gehört. Wenn einer drei Mal aussetzt und jedes Mal wieder kommt, ist das kein Fehler. Dann sitzt da oben jemand, der den Gashebel in der Hand hat.
! hofflug
:heim
{wenn hier.hof_dritt}{dann ruf_grund +1, akte +1}
@ halle | lehmann33 l nah | du mr leder schirm | ju52 74 62 s120 boden steht
{wenn lehmann_gedeckt}lehmann33: Das Bordbuch im Januar. Ich hab gesagt, das vergess ich nicht. Darum sag ich Ihnen das mit dem Hof. Den anderen hätt ich es nicht gesagt.
{wenn lehmann_gemeldet}lehmann33: Sie haben mich im Januar aufgeschrieben. Das war richtig. Das mit dem Hof sag ich Ihnen trotzdem.
{wenn hier.hof_dritt}> Du hast das Zeichen auch am Freitag gegeben. Lehmanns Schwager strich gerade eine Tür. Sie haben gestanden, bis es dunkel war, alle, sagt er, und keiner hat ein Wort zu deinem Vater gesagt.
{wenn hier.hof_still & hier.hof_zeichen}> Am Freitag bist du ruhig darübergeflogen, drei Motoren wie jeden Tag. Es hat länger gedauert als alle anderen Tage. Du hast nicht hinuntergesehen.
{wenn hier.hof_still & !hier.hof_zeichen}> Du hast ihm kein Zeichen gegeben, an keinem der Tage. Wer hinaufsieht, wird bestraft, das hattest du dir schon gedacht. Ob er deine Maschine erkannt hat, weißt du nicht.
-> frei
:not
@ land | ju52 62 62 s150 boden steht | behrend l | du r schirm
> Drei Motoren und eine Landung im Kartoffelacker, zwei Kilometer hinter dem Hof. Im Bericht steht: Vergaserstörung. Der Herr vom Luftamt hat eine eigene Meinung dazu und schreibt sie auf.
{dann akte +1}
-> frei
:bruch
{dann verwundet +1, nerven +1}
@ flugplatz | bruch 62 66 s110 | du r verband schirm
> Zwischen der Mauer und dem Rollfeld liegt eine Ju 52 auf dem Bauch. Es ist niemand gestorben. Drüben im Hof haben sie den Kreis angehalten, damit keiner etwas sieht. So hat er wenigstens gestanden.
:frei
{wenn august_geholfen}-> raus
{wenn august_wart}-> wart
-> tor
:raus
@ kueche nacht +tisch | august ml muede wunde barhaupt | mathilde l traurig | du r
> Er kommt nach neun Tagen. Er will wissen, was du dafür unterschrieben hast. Er isst mit der linken Hand.
{wenn (achsel_vater | achsel_durch) & held = hannes}august: Achtzehn, auf der Brücke, da hatte ich die Schere. Weißt du noch? Ich hab mich so gefürchtet, dass einer davon meiner ist.
-> name
:tor
@ strasse | august ml muede barhaupt mantel | du mr
> Nach sechs Wochen lassen sie ihn gehen. Du hast an zweiundvierzig Tagen am Tor gestanden und nach ihm gefragt. Man hat es ihm jeden Abend ausgerichtet, sagt er, auf ihre Art.
{wenn (achsel_vater | achsel_durch) & held = hannes}august: Achtzehn, auf der Brücke, da hab ich auf dich gewartet. Jetzt sind wir quitt.
-> name
:wart
@ werkstatt | august l seite muede barhaupt | du r
> Er kommt im November. Er legt sein Werkzeug neu zurecht, alles für die linke Hand, und fragt nicht, wo du warst.
:name
{wenn hier.hof_dritt}august: Am Freitag haben wir gestanden, bis es dunkel war. Elf Mann, wegen drei Fehlzündungen. … Mach das nie wieder. Es war der beste Tag da drin.
{wenn hier.hof_still & hier.hof_zeichen}august: Montag und Mittwoch warst du das. Am Freitag bist du still drüber. Da wusst ich: Jemand hat es ihm gesagt. Wir waren um acht im Bett.
{wenn hier.hof_still & !hier.hof_zeichen}august: Um drei kam immer eine Junkers. Der mittlere Motor läuft unrund, sag denen das. … Ich hab gedacht: Da oben sitzt einer, der gar nichts weiß.
> Von einem Aufseher spricht er, ein einziges Mal. Wuttke hieß er. Er sagt den Namen, wie man die Größe einer Schraube sagt.
{wenn stn = lh33 & held = hannes}-> nachwort
-> ende
:nachwort
= druck
# Was davon stimmt
> Das Columbia-Haus stand am Nordrand des Flughafens Tempelhof. Spätestens seit Juli 1933 war es ein Gefängnis der Gestapo, von Ende 1934 bis 1936 ein Konzentrationslager. Etwa zehntausend Menschen waren dort. Wer in Tempelhof landete, flog daran vorbei.
> Der Vater, sein Aufseher Wuttke, das Zeichen mit dem Gashebel und die Strafe danach sind erfunden.
` },
{ id: 'zettel33', ort: 'Berlin', art: 'fest', zeit: '1933-07-03..1933-07-21', bei: 'wid', wenn: 'held.fliegt', t: `
# Zettel vom Himmel
@ keller | mieze33 l nah barhaupt kleid | arbeiter 42 weit | du r
> Am 23. Juni stand in allen Zeitungen, fremde Flugzeuge hätten über Berlin Flugblätter gegen die Regierung abgeworfen. Göring verlangte sofort Polizeiflugzeuge. Kein Mensch in Berlin hat ein Flugzeug gesehen. Kein Mensch hat ein Flugblatt gefunden.
> Mieze ist Setzerin, vierundzwanzig, und eine von den fünf, die du kennst. Sie hat die Zeitung aufgehoben.
mieze33 (lacht): Die behaupten, es gibt Flieger mit Zetteln. Und ich denk mir: Eigentlich kein schlechter Einfall.
> In einem Schuppen an der Havel steht ein kleines Sportflugzeug, eine Klemm. Der Verein ist verboten, und der Schlüssel hängt noch am selben Nagel. Das Papier hat sie auch, viertausend Blatt, vom Rest einer Kinoreklame.
@ keller | mieze33 ml seite barhaupt kleid | tafel 70 62 s80 | du r
> Sie steht am Setzkasten und wartet. Mehr als drei Zeilen passen nicht auf den Zettel.
?? Um sechs Uhr früh ist bei Siemens Schichtwechsel. Was sollen die Leute lesen?
? „Am 23. Juni sollen Flieger Zettel abgeworfen haben. Niemand hat sie gesehen. Diesen kannst du aufheben.“ {zettel_witz} -> flug
?> Mieze setzt es und kichert, bis ihr eine Zeile umfällt. „Dafür kommt man doch nicht ins Lager“, sagt sie. Dann denkt sie nach und sagt es nicht noch einmal.
? Neun Namen. Darunter: „Sie sitzen im Columbia-Haus. Fragt nach ihnen.“ {zettel_namen, ruf_grund +1} -> flug
?> Sie setzt jeden Namen doppelt nach, auf Fehler. Beim siebten hört sie kurz auf. Es ist ihr Bruder.
? „Hitler heißt Krieg. Streikt, solange ihr könnt.“ {zettel_streik} -> flug
?> „Das haben wir im Januar auch schon gedruckt“, sagt sie. „Da hatten wir noch besseres Papier.“
:flug
@ land abend | mieze33 l haube +koffer | du mr | klemm 72 64 s110 boden steht
> Zwei Nächte später klebt ihr die Nummer am Rumpf mit Zeitung zu. Acht Pakete liegen auf dem Vordersitz, und auf den Paketen sitzt Mieze.
! zettelflug
:heim
@ land | mieze33 l nah lacht haube | du mr leder haube
{wenn hier.zettel_alle}> Alle drei Tore. Auf dem Rückweg hat Mieze gesungen, gegen den Motor, das ganze Lied und dann noch einmal. Erst auf der Wiese merkt sie, dass ihr Hände und Lippen blau sind.
{wenn hier.zettel_da & !hier.zettel_alle}> Es waren nicht alle Tore, aber es lagen Leute auf den Knien und sammelten. §zettel Pakete, zählt Mieze. Den Rest habe die Heide gelesen.
{wenn !hier.zettel_da}> Der Wind hat das Papier genommen und in die Kiefern gehängt. „Dann lesen es die Eichhörnchen“, sagt Mieze. Sie wischt sich mit dem Handschuh über das Gesicht, es ist der falsche, der mit dem Öl.
{wenn hier.zettel_erkannt}{dann akte +2}
{wenn hier.zettel_erkannt}> Beim zweiten Anflug hat ein Pförtner die Hand über die Augen gelegt und lange heraufgesehen. Die Zeitung am Rumpf hatte sich im Wind gelöst. Zwei Tage später brennt der Schuppen an der Havel, und zwei Herren gehen die Mitgliederliste des Vereins durch.
-> abend
:not
@ land | mieze33 l haube | du mr leder haube
> Ihr steht in einem Rübenfeld, und bis zur Wiese sind es zwei Stunden zu Fuß. Die Klemm bleibt unter einer Plane und unter Zweigen. Mieze trägt ihr letztes Paket unter dem Kleid nach Hause, wie ein Kind.
-> abend
:bruch
{dann verwundet +1, akte +1}
@ wald | bruch 60 66 s90 | mieze33 l wunde | du r verband
> Ihr sammelt zwei Stunden lang Papier aus den Bäumen, du mit einer Hand. Was ihr nicht findet, findet am Mittag die Polizei. Im Bericht steht: Flugblätter, erstmals tatsächlich.
:abend
{wenn !hier.zettel_da}-> nachwort
@ keller nacht | arbeiter l nah angst | mieze33 ml barhaupt kleid | du r
> Am Abend kommt einer aus dem Schaltwerk. Der Werkschutz hat die Nachtschicht im Hof antreten und die Stiefel ausziehen lassen. Einer hatte ein Blatt darin, ein Dreher, Noack heißt er. Sie haben ihn in einem Auto weggefahren.
arbeiter: Der hatte mit nichts zu tun. Der hat es nur aufgehoben.
?? Mieze hat noch Papier für tausend Stück. Sie sieht dich an. Was macht ihr?
? Weiter. „Sonst hat er es umsonst aufgehoben.“ {ruf_grund +1, akte +1, zettel_weiter, folge zettel46 1946-04..1948} -> nachwort
?> Ihr druckt bis drei. Noack kommt im Oktober nach Hause. Er spricht nicht darüber, aber er lässt sich jetzt die Stiefel eine Nummer größer geben.
? Aufhören, bis man weiß, was mit Noack ist. {nerven +1, folge zettel46 1946-04..1948} -> nachwort
?> Mieze legt die Buchstaben zurück in den Kasten, jeden in sein Fach. Es dauert die halbe Nacht. Noack kommt im Oktober nach Hause.
? Noacks Frau finden und ihr Geld bringen. {geld -1, ruf_grund +1, akte +1, noack_geld, folge zettel46 1946-04..1948} -> nachwort
?> Sie wohnt in der Siemensstadt, vier Kinder, und lässt dich nicht herein. Den Umschlag nimmt sie durch den Türspalt. „Schmeißen Sie das nächste Mal Kohlen“, sagt sie.
:nachwort
= druck
# Was davon stimmt
> Am 23. Juni 1933 meldete die Regierung wirklich, ausländische Flugzeuge hätten über Berlin Flugblätter abgeworfen. Reporter suchten nach Zeugen und fanden niemanden, der ein Flugzeug oder ein Flugblatt gesehen hatte. Eine Londoner Zeitung nannte die Geschichte Unsinn. Göring bestellte sofort zwei Polizeiflugzeuge, für ein Land, das nach dem Friedensvertrag keine bewaffneten haben durfte.
> Mieze, Noack und die Klemm von der Havel sind erfunden. Flugblätter gegen Hitler wurden 1933 in vielen Berliner Betrieben verteilt, meist aus der Manteltasche. Wer mit einem erwischt wurde, kam ins Gefängnis oder ins Lager.
` },
{ id: 'columbia', ort: 'Berlin-Tempelhof', zeit: '1933-07..1934-12', bei: 'lh33 tarn', wenn: '!august_haft | stn = tarn', gew: 1, t: `
@ kabine | flieger l seite anzug schirm | du r nah
> Beim Anflug liegt das Gefängnis der Gestapo unter der linken Fläche, das Columbia-Haus. Wer sich vorbeugt, sieht in den Hof. Dein Kopilot stellt die Trimmung ein, sehr lange.
?? In zwanzig Sekunden seid ihr vorbei. Wohin siehst du?
? Hinunter in den Hof. {columbia_gesehen, wissen +2, nerven +1}
?> Zwölf Männer gehen im Kreis. Einer fällt hin, und der Kreis geht weiter. Beim nächsten Anflug siehst du wieder hin.
? Auf die Instrumente. {}
?> Höhe, Fahrt, Kurs, alles stimmt. Der Kopilot ist mit der Trimmung fertig und bedankt sich bei dir. Er sagt nicht, wofür.
` },
{ id: 'koffer', art: 'fest', ort: 'Berlin-Tempelhof', zeit: '1933-06..1933-08', bei: 'lh33', t: `
# Sitz 4
@ halle nacht | kronthal l nah +koffer | du r schirm anzug | ju52 74 62 s120 boden steht
> Am Abend vor dem Flug nach Zürich steht ein Fahrgast in der Halle, wo Fahrgäste nichts zu suchen haben. Dr. Kronthal, Zahnarzt aus Wilmersdorf, zwei Söhne, vier Flugkarten. Für die Rückreise hat er auch vier. Man hat am Schalter darauf bestanden.
> Sie werden nicht zurückfliegen. Das weiß der Schalter, das weißt du, und das weiß die Zollfahndung.
kronthal: Es sind Löffel. Zwölf Stück, von meiner Mutter, und ihr Gebetbuch. Es ist nicht viel wert. Aber es steht auf keiner Liste, und wenn es auf keiner Liste steht, ist es Schmuggel.
@ halle nacht | behrend 24 weit | kronthal ml +koffer | du r nah schirm
> Morgen fliegt einer von der Zollfahndung mit, als Fahrgast. Behrend hat den Namen auf der Liste erkannt: Quast. Er sucht gern im Flug, da kann keiner weglaufen.
?? Der kleine Koffer steht zwischen euch auf dem Boden. Nimmst du ihn?
? Ja. Du weißt, wo man in einer Ju 52 etwas verstecken kann. -> bank
?> Er will dir danken und findet kein Wort. Dann putzt er seine Brille und geht, bevor ihn jemand sieht.
? „Ich bin Flugkapitän. Ich darf das nicht wissen.“ {schuld +1} -> nein
?> „Natürlich“, sagt er. „Entschuldigen Sie.“ Er nimmt den Koffer wieder auf und hält ihn wie etwas, das schläft.
:bank
@ halle nacht +werkbank | behrend l nah | du r kittel | koffer 50 88 s80
> Behrend schließt das Tor und hängt eine Decke vor das Fenster. Quast ist gründlich, sagt er, aber er ist auch nur ein Mensch: Er sucht dort zuerst, wo er selbst etwas verstecken würde.
! versteck
:gut
> Als das Tor wieder aufgeht, sieht man nichts. Behrend geht trotzdem noch einmal um die Maschine herum. „Schläft“, sagt er.
-> flug
:knapp
{wenn hier.koffer_post}> Sieben Säcke stehen in der Reihe, und einer davon klingt, wenn man ihn wirft. Behrend schreibt mit Kreide „Nicht werfen“ darauf. Dann wischt er es wieder weg.
{wenn hier.koffer_ranzen}> Dr. Kronthal hört am Morgen zu und wird grau. Dann geht er mit dem Kleinen ans andere Ende der Halle und hockt sich vor ihn hin. Der Kleine nickt sehr ernst.
{wenn !hier.koffer_post & !hier.koffer_ranzen}> Es ist nicht gut, aber es ist halb zwei, und um sechs kommt die Frühschicht. Der Koffer steht unter Sitz 4, hinter einer Decke. Behrend rückt die Decke noch dreimal gerade.
:flug
@ kabine | kronthalin l seite damenhut | bub33 34 froh | quast33 mr weit +zeitung | du r schirm nah
> Berlin, Leipzig, Stuttgart, alles ruhig. In Böblingen steigt Herr Quast um, von der letzten Reihe in die erste. Hinter dem Schwarzwald liegt der Rhein, und hinter dem Rhein liegt ein anderes Land.
! kofferflug
:heim
{wenn hier.koffer_trotz}-> trotz
{dann koffer, ruf_grund +2, gerettet +1, folge loeffel46 1946-05..1949}
@ flugplatz | kronthal l nah muede +koffer | bub33 36 | kronthalin 48 weit traurig | du r schirm
> Zürich-Dübendorf. Quast geht als Erster von Bord, sehr weiß im Gesicht, und verlangt ein Glas Wasser. Du holst den Koffer, als die Halle leer ist.
> Dr. Kronthal macht ihn auf und zählt. Es sind zwölf. Einen wickelt er aus dem Seidenpapier und hält ihn dir hin.
kronthal: Elf sind auch eine Aussteuer. Bitte. Sonst muss ich mich bedanken, und das kann ich heute nicht.
?? Der Löffel ist dünn und auf der Rückseite graviert. Nimmst du ihn?
? Ja. {loeffel #loeffel} -> nachwort
?> Zu Hause legt ihn deine Mutter in die Schublade zu den anderen. Er passt zu keinem davon. Sie deckt ihn jeden Sonntag mit.
? „Zwölf sind zwölf.“ {ruf_grund +1} -> nachwort
?> Er nickt und packt ihn wieder ein, genauso sorgfältig wie vorher. Der Kleine fragt, ob sie jetzt nach Hause fahren.
:trotz
{dann koffer, ruf_grund +2, akte +2, gerettet +1, folge loeffel46 1946-05..1949}
@ flugplatz | quast33 l nah +buch zorn | du mr schirm | kronthalin 84 weit
> Zürich-Dübendorf. Quast hat den Koffer gefunden und das Land dazu verloren. Er darf ihn hier nicht einmal tragen. Zwei Schweizer Zöllner sehen ihm dabei zu, sehr freundlich.
quast33: Wieland mit ie. Sie kommen ja wieder zurück, Herr Wieland. Ich habe Zeit. Ich kann in Berlin auf Sie warten.
> Er wartet wirklich. Es kostet dich zwei Vorladungen und die Strecke nach Zürich. Im Protokoll steht: „Böen.“
-> nachwort
:zurueck
{dann schuld +2, nerven +1}
@ flugplatz | quast33 l nah +koffer | kronthal ml traurig | bub33 46 | du r schirm
> Böblingen. Auf einem Tisch in der Halle liegt Seidenpapier, und auf dem Seidenpapier liegen zwölf Löffel, einzeln, wie ein Gebiss. Quast schreibt sie auf: Löffel, Silber, zwölf.
kronthal: Schreiben Sie bitte dazu, dass der Flugkapitän nichts gewusst hat.
> Sie behalten ihn drei Monate, dazu die Pässe. Im Winter fahren seine Frau und die Söhne mit der Bahn über die Grenze, ohne ihn. Er kommt im Frühjahr nach, mit einem Handkoffer und einem anderen Gesicht.
?? Quast schließt sein Buch. „Stimmt das?“, fragt er dich. „Sie haben nichts gewusst?“
? „Der Koffer gehört mir.“ {koffer, akte +3, ruf_grund +2} -> nachwort
?> Er lacht nicht. „Seit wann sind Sie Zahnarzt?“, sagt er und schreibt es trotzdem auf. Dr. Kronthal sieht dich an und schüttelt ganz leicht den Kopf.
? „Ja. Ich habe nichts gewusst.“ {schuld +1, luegen +1} -> nachwort
?> Dr. Kronthal atmet aus. Er hat dir gerade geholfen, und du wirst dir das lange nicht verzeihen.
:not
@ land | ju52 62 62 s150 boden steht | quast33 l zorn | du r schirm
> Ihr steht auf einer Bergwiese irgendwo hinter der Alb. Quast hat sich zweimal übergeben und sucht nichts mehr. Als die Bauern mit den Pferden kommen, trägt der kleine Kronthal seinen Schulranzen selbst. Er ist auffallend schwer.
{dann koffer, ruf_grund +1, gerettet +1, folge loeffel46 1946-05..1949}
> Sie nehmen den Zug, von einem Bahnhof, an dem niemand auf sie wartet.
-> nachwort
:bruch
{dann verwundet +1, nerven +2, akte +1}
@ land | bruch 62 66 s110 | bub33 l angst | kronthal ml wunde | du r verband
> Alle leben. Rings um das Leitwerk liegen Löffel im Gras. Der Kleine sammelt sie ein und zählt laut, und Quast sitzt auf einem Stein und hört ihm zu und schreibt nichts auf. Es sind elf.
-> nachwort
:nein
@ kabine | kronthal l seite | quast33 ml +buch | du r nah schirm
> Am nächsten Tag über Stuttgart steht Herr Quast auf und vertritt sich die Beine. Unter Sitz 4 findet er einen kleinen Koffer, der auf keiner Liste steht.
quast33: Wem gehört der?
?? Niemand antwortet. Dr. Kronthal sieht aus dem Fenster. Quast sieht nach vorn zu dir.
? „Der gehört mir.“ {koffer, ruf_grund +2, akte +2, gerettet +1, folge loeffel46 1946-05..1949} -> nachwort
?> Er passt nicht zu deiner Uniform, und das sieht Quast auch. Er schreibt lange. Zwei Wochen später fragt in Zürich jemand am Schalter nach einem Herrn Wieland.
? „Den muss jemand vergessen haben.“ {schuld +1} -> nachwort
?> Quast öffnet ihn auf dem Klapptisch. Obenauf liegen die Löffel, einzeln in Seidenpapier. Dr. Kronthal sagt noch immer nichts, aber er hat die Hand seiner Frau losgelassen.
:nachwort
= druck
# Was davon stimmt
> Wer 1933 aus Deutschland fortging, verlor einen großen Teil seines Vermögens. Die Reichsfluchtsteuer gab es schon seit 1931, sie nahm ein Viertel. Was man an Geld mitnehmen durfte, wurde jedes Jahr weniger. Eine jüdische Nachrichtenagentur berichtete 1933, die Lufthansa verkaufe Juden Karten ins Ausland nur zusammen mit der Rückreise.
> Die Strecke Berlin–Stuttgart–Zürich gab es, der Zürcher Flugplatz lag in Dübendorf. Dr. Kronthal, Herr Quast, die Löffel und das Versteck sind erfunden.
` },
{ id: 'dorf_erpressung', ort: 'Berlin', art: 'folge', zeit: '1934', rolle: { mann: 'dietz' }, t: `
@ buero +schreibtisch | mann l nah froh | du r
> Dietz, dein Führer aus dem Baltikum, trägt jetzt die schwarze Uniform der SS und hat zugenommen. Er legt ein Foto auf den Tisch: das Dorf im Baltikum, es brennt. Du stehst links[dorf.jahre >= 14 ? , fünfzehn Jahre jünger].
mann (froh): Schöner Himmel, damals. Das gehört doch in ein Album. Oder in eine Akte.
{wenn dorf_versucht}mann: Du und ich, wir wissen, was du dort wirklich wolltest. Aber auf dem Bild sieht man es nicht. Bilder sind dumm.
?? Er will Geld dafür, dass das Bild in seiner Tasche bleibt. Was tust du?
? Zahlen. {dorf_bezahlt ~dietz, geld -2, schulden +1}
?> Er zählt nicht nach. Beim nächsten Mal, sagt er, bringe er den Rahmen mit.
? „Dann häng es auf. Du stehst auch darauf.“ {dorf_akte ~dietz #foto, dietz.bez +1}
?> Er lacht, steckt das Bild ein und sagt, du hättest dich nicht verändert. Zwei Monate später liegt es in deiner Akte.
? Ihm einen Posten im Werk versprechen. {dorf_bezahlt ~dietz, dietz.schuld +1, ruf_partei +1, schuld +1}
?> Am Ersten sitzt er in der Personalabteilung und liest Akten. Er fängt bei W an.
` },
{ id: 'lene_formular', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'alle', wenn: 'held != lene & lene.lebt', t: `
= formular
@ kueche +tisch | lene ml nah +brief angst | du r
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Wer erblich taub ist, wird unfruchtbar gemacht, so will es das neue Gesetz. Lene war nicht immer taub. Sie liest das Blatt, liest dann dein Gesicht und setzt sich.
?? Verhandelt wird in drei Wochen. Was tust du?
{wenn arztbrief}? Den alten Arztbrief aus der Blechdose holen. Darin steht: vorher gesund. {lene_gerettet #arztbrief, lene.bez +2} -> brief
? Lene in derselben Nacht aufs Land bringen. {lene_versteckt ~willi, lene.bez +2, akte +1, ruf_grund +1} -> land
? Nichts. Du vertraust auf das Gericht. {lene_operiert, lene.bez -1, schuld +2} -> gericht
:brief
@ gericht | lene l hinten weit | du r +brief
richter: Nach Krankheit. Vorher gesund.
> Er liest es zweimal und sieht enttäuscht aus. Der Umschlag ist dreiundzwanzig Jahre alt und hat einen Ölfleck.
-> ende
:land
@ land nacht | auto 40 88 s110 | lene r nah
> Eine Tante in Mecklenburg, die keine Fragen stellt. Lene winkt nicht. Sie macht das Zeichen für „danke“ und dann das für „Idiot“.
-> ende
:gericht
@ lazarett | lene ml nah traurig nachthemd | du r traurig
> Die Verhandlung dauert elf Minuten. Vier Wochen später kommt sie aus der Klinik. Sie spricht mit niemandem, auch nicht mit den Händen.
` },
{ id: 'lene_selbst', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'erben', wenn: 'held = lene', t: `
= formular
@ amt fahne +schreibtisch | beamter l zeigt | lene r
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Wer erblich taub ist, wird unfruchtbar gemacht, so will es das neue Gesetz. Du bist es durch eine Krankheit geworden. Sie schreiben es dir auf, in großen Buchstaben, als wärst du ein Kind.
?? Verhandelt wird in drei Wochen. Was tust du?
{wenn arztbrief}? Den alten Arztbrief aus der Blechdose holen. Darin steht: vorher gesund. {lene_gerettet #arztbrief}
?> Der Richter liest die Zeile zweimal: vorher gesund. Was nicht erblich ist, geht ihn nichts an. Er klappt die Akte zu, und du darfst gehen.
? In derselben Nacht aufs Land fahren. {lene_versteckt ~willi, akte +1, ruf_grund +1}
?> Über einem Stall in der Mark ist eine Kammer frei, und niemand stellt Fragen. Drei Wochen später rufen sie in Berlin deinen Namen auf, und keiner steht auf.
? Hingehen und es ihnen selbst erklären. {lene_operiert, nerven +3}
?> Du sprichst langsam und deutlich. Sie sehen dir zu wie einem Kunststück. Das Urteil ist da schon getippt. Zehn Tage später liegst du im Krankenhaus.
` },
{ id: 'mertens_amt', ort: 'Berlin', art: 'fest', zeit: '1934-10..1936-05', wenn: 'junge_mit & !bei.fern & !bei.haft', t: `
@ amt fahne | mertens_amt l +stock | du mr
> Du brauchst einen Stempel. Der Beamte hinter dem Schalter liest deinen Namen, dann noch einmal, und steht auf. Er zieht das rechte Bein nach.
mertens_amt: Musketier Mertens. Sie haben mir einmal die Sonne gezeigt.
> Er schließt die Tür. Dann nimmt er eine Mappe aus einem Schrank, der nicht zu diesem Schalter gehört, und legt sie vor dich hin. Auf dem Deckel steht dein Name.
mertens_amt: Ich hole mir jetzt ein Glas Wasser. Mit dem Bein dauert das fünf Minuten.
?? Du bist allein mit deiner Akte. Was tust du?
? Lesen. {akte_gelesen, wissen +1}
?> Drei Blätter. Auf dem zweiten steht, wen du besuchst und wie lange du bleibst. Die Uhrzeiten stimmen auf die Minute. Von heute an gehst du zu verschiedenen Zeiten nach Hause.
? Das oberste Blatt herausnehmen und einstecken. {akte -1, nerven +1}
?> Mertens kommt zurück und zählt nach. Es fehlt eins. „Vollständig“, schreibt er unten auf den Deckel und drückt den Stempel darauf.
? Nichts anfassen. Es könnte eine Falle sein.
?> Er kommt mit einem vollen Glas zurück und sieht, dass die Mappe noch genauso liegt. „Dann eben so“, sagt er und schließt sie weg. Das Wasser hat er dir mitgebracht.
` },
{ id: 'arm', ort: 'Berlin', art: 'fest', zeit: '1934-05..1934-09', wenn: '!bei.haft', t: `
@ menge | fahne 20 74 s110 | fahne 88 74 s110 | herr 7 > gruss | dame 27 > gruss | herr 90 < gruss | du 57 verschraenkt nah
> Eine Halle, viertausend Leute, das Horst-Wessel-Lied. Alle Arme gehen hoch, wie Halme bei Wind. Deine Nachbarn sehen nach vorn und aus den Augenwinkeln zu dir.
?? Es sind nur noch wenige Arme unten. Was tust du?
? Den Arm heben. {arm_oben, ruf_partei +1}
?> Nach der ersten Strophe wird er schwer. Es sind zwei Lieder, und keiner will der Erste sein, der ihn sinken lässt.
? Den Arm unten lassen. {arm_unten ~otto #vermerk, akte +1, ruf_partei -2, ruf_grund +1} -> unten
? Husten, dich bücken, die Schuhe binden. {}
?> Als du wieder hochkommst, ist das Lied vorbei. So fest haben die Schuhe noch nie gesessen.
-> ende
:unten
@ strasse | alte ml | du mr | herr l weit +buch
> Niemand sagt etwas. Beim Hinausgehen berührt dich eine alte Frau kurz am Ärmel. Ein Mann schreibt etwas auf seine Zigarettenschachtel.
` },
{ id: 'klopfzeichen', art: 'fest', ort: 'Columbia-Haus', zeit: '1933-07..1934-12', bei: 'haft', held: 'alle', wenn: 'stn = haft', t: `
# Klopfzeichen
@ zelle nacht | du m sitzt
> Nach der letzten Zählung wird es im Columbia-Haus dunkel, aber nicht still. In den Putz neben deiner Pritsche hat jemand ein Kästchen gekratzt, fünf mal fünf Buchstaben. Darunter steht: Erst Reihe, dann Platz.
> Du hast es für Langeweile gehalten. Heute Nacht [held = lene ? zittert unter deiner Hand der Putz. Einmal, zweimal, Pause | klopft es links von dir. Einmal, zweimal, Pause]. Das Kästchen ist ein Alphabet.
?? Wen sie beim Klopfen erwischen, den holen sie in den Keller. Antwortest du?
? Ja. Du legst die Knöchel an die Wand. -> wand
?> Der Putz ist kalt und ein wenig feucht. Du bist nicht der Erste, der hier klopft: An der Stelle ist er blank.
? Nein. Du ziehst dir die Decke über den Kopf. {klopf_nein, nerven +1} -> nein
?> Es klopft noch eine Weile. Dann klopft es woanders.
:wand
! klopf
:tot
{dann klopf_tot, wissen +1, nerven +1}
{wenn held = hannes}{dann folge paul46 1946-02..1948}
@ zelle | du m sitzt
> Am nächsten Morgen holen sie ihn von rechts zum Verhör, und am übernächsten auch. Er kommt jedes Mal zurück und klopft ein einziges Wort: DA. Mehr will er nicht sagen, und du fragst nicht.
> Am Freitag bleibt seine Tür offen. Du siehst im Vorbeigehen eine gefaltete Decke, so ordentlich, als käme jemand Neues.
-> nachwort
:lebt
{dann klopf_lebt, nerven +2}
{wenn held = hannes}{dann folge paul46 1946-02..1948}
@ zelle nacht | du m sitzt
> Er klopft jetzt jeden Abend, immer dasselbe: NACHT PAUL. Weil du nicht weißt, wohin damit, gibst du es nach links weiter. Der Alte wartet jedes Mal einen Augenblick, dann antwortet er: NACHT.
> Nach neun Abenden bleibt die rechte Wand stumm. Der Alte klopft trotzdem weiter gute Nacht, und du auch.
-> nachwort
:still
{dann klopf_still, nerven +2, schuld +1}
{wenn held = hannes}{dann folge paul46 1946-02..1948}
@ zelle | du m sitzt
> Im Waschraum stehst du am nächsten Morgen neben vier Männern. Einer von ihnen muss es sein. Sie waschen sich die Gesichter, einer nach dem anderen, und jeder sieht dich kurz an. Reden ist verboten. Du bist froh darüber und schämst dich dafür.
-> nachwort
:ertappt
{dann akte +1, nerven +2}
@ keller nacht | ss l nah | du mr sitzt
> Drei Nächte im Keller, ohne Pritsche, ohne Licht. Als sie dich wieder nach oben bringen, sind deine Knöchel verbunden, damit du es nicht noch einmal versuchst.
> In der ersten Nacht klopft es links, sehr leise: DA. Du nimmst den Ellbogen.
-> nachwort
:nein
@ zelle | du m sitzt
> Eine Woche später liegt in deiner Suppe ein kleines Stück Papier. Darauf steht mit Bleistift: „Macht nichts. Ich habe am Anfang auch nicht.“
:nachwort
# Was davon stimmt
> Das Columbia-Haus hatte 156 Zellen. Seit Juli 1933 hielt die Gestapo dort Menschen fest, die meisten ohne Urteil, und misshandelte sie. Manche haben es nicht überlebt.
> Das Klopfalphabet mit fünf mal fünf Feldern ist aus vielen Gefängnissen überliefert, zuerst aus dem Russland der Zaren. Dass es im Columbia-Haus benutzt wurde, ist nicht belegt. Beide Nachbarn und Paul sind erfunden.
` },
{ id: 'ei35', art: 'fest', ort: 'Berlin-Moabit', zeit: '1935-02..1936-06', bei: 'berlin', held: 'alle', wenn: 'stn = netz', t: `
# Das Ei
@ kueche nacht +tisch | wenzel35 l nah | abbott 34 weit | du r
> Moabit, vier Treppen hoch, die Vorhänge sind zu. Auf dem Herd steht ein Topf mit Wasser, auf dem Tisch liegen drei Pässe. Sie sind echt. Drei Leute haben sie Miss Abbott geschenkt und danach bei der Polizei gemeldet, sie hätten sie verloren.
> Die Fotos darin sind neu, und auf jedem Foto fehlt ein Stück vom Stempel. An der Grenze sehen sie genau dorthin.
wenzel35: Man nimmt ein hartes Ei. Warm hebt es die Farbe ab, von einem echten Stempel, und legt sie woanders wieder hin. Ich habe früher Hochzeitskarten gedruckt. Da war ich auch schon gegen Pfuscherei.
> Er hält die Hände über den Dampf. Sie sind krumm von der Gicht, und sie zittern. Dann sieht er deine an.
?? Am Donnerstag fahren drei Menschen damit. Machst du es?
? Ja. „Zeigen Sie mir, wie.“ -> topf
?> Er legt fünf Eier ins Wasser, sehr vorsichtig. „Fünf für drei“, sagt er. „Mehr hatte die Frau vom Milchladen nicht, und sie hat schon komisch gefragt.“
? „Ich verderbe es nur. Machen Sie es selbst.“ {nerven +1} -> selbst
?> „Dann halten Sie wenigstens die Lampe“, sagt er.
:topf
! ei
:gut
{dann gerettet +3, ruf_grund +1}
{wenn held = hannes}{dann folge ilse46 1946-08..1947}
@ bahnhof abend | behnke35 26 +koffer | rosenow35 46 +koffer | silber35 64 +koffer | du r weit
> Am Donnerstagabend stehen auf Bahnsteig drei ein Karl Ahrens, eine Grete Thiel und ein Otto Wendland, jeder für sich, und kennen einander nicht. Du kaufst dir am Kiosk eine Zeitung und siehst zu, wie der Zug abfährt.
> In der Woche darauf bekommt Miss Abbott drei Ansichtskarten aus Straßburg. Auf jeder steht nur: Das Wetter ist schön.
-> nachwort
:knapp
{wenn hier.gut = 2}{dann gerettet +2}
{wenn hier.gut = 1}{dann gerettet +1}
{wenn held = hannes}{dann folge ilse46 1946-08..1947}
@ kueche nacht +tisch | abbott l nah | wenzel35 ml weit | du r
{wenn hier.gut = 2}> Zwei Pässe sind gut. Der dritte hat einen Fehler, den man sieht, wenn man ihn sucht.
{wenn hier.gut = 1}> Ein Pass ist gut. Die beiden anderen haben Fehler, die man sieht, wenn man sie sucht.
abbott: Der Zug fährt am Donnerstag. Der nächste Schleuser hat erst in zwei Wochen wieder Zeit. Und jeden Tag kann jemand klingeln.
?? Sie sieht dich an, weil es deine Hand war. Was soll mit dem schlechten Pass geschehen?
? „Verbrennen. Wir machen einen neuen.“ {ei_wartet, nerven +1, gerettet +1} -> nachwort
?> Sechzehn Tage im Papierlager, zwischen Hochzeitskarten. Am vierzehnten fragt die Hauswartsfrau, wer da nachts hustet. Am sechzehnten ist der neue Pass fertig, und er ist gut.
? „Er wird benutzt, und ich fahre im selben Abteil mit.“ {ei_zug, akte +1, ruf_grund +2, gerettet +1} -> nachwort
?> An der Grenze fällt dir der Koffer aus dem Netz, dem Beamten genau vor die Füße: elf Paar Socken, ein Glas Senf und kein Deckel. Er stempelt den schlechten Pass mit einer Hand und wischt sich mit der anderen den Senf vom Stiefel.
? „Er wird benutzt. Hierbleiben ist auch gefährlich.“ {ei_wagt, schuld +2} -> nachwort
?> In der Woche darauf fehlt eine Ansichtskarte. Miss Abbott stellt die anderen auf das Fensterbrett und lässt eine Lücke.
:schlecht
{dann nerven +2}
@ kueche nacht | abbott l nah | wenzel35 ml weit | du r
> Miss Abbott legt die drei Pässe in den Ofen, einen nach dem anderen, und wartet, bis sie ganz schwarz sind. Dann kocht sie Tee. „In drei Wochen“, sagt sie. Es sind dann nur noch zwei, die einen brauchen.
-> nachwort
:selbst
{dann gerettet +2}
@ kueche nacht +tisch | wenzel35 l nah | du r
> Er braucht für jeden Pass fast eine Stunde, und bei jedem hält er den Atem an. Zwei werden gut. Den dritten hält er lange unter die Lampe, dann reißt er ihn durch. Einer muss warten, und du hast die Lampe gehalten.
:nachwort
# Was davon stimmt
> Nach 1933 halfen viele kleine Gruppen Verfolgten über die Grenzen, darunter die Quäker mit ihrem Büro in Berlin. Pässe wurden gefälscht, geliehen und als verloren gemeldet.
> Dass man einen Stempel mit einem warmen Ei übertragen kann, wird oft erzählt. Einen Beleg für einen bestimmten Fall in Berlin haben wir nicht gefunden. Wenzel und die drei Reisenden sind erfunden.
` },
{ id: 'schicht34', art: 'fest', ort: 'Berlin', zeit: '1934-12-10..1934-12-22', bei: 'berlin', wenn: 'stn = werk33', t: `
# Drei Schichten
@ fabrik +tisch | tiedge l nah froh +brief | grothe34 ml weit | du r anzug
> Im Dezember 1934 liegt das ganze Jahr als Stapel auf deinem Tisch: acht Einteilungen, eine für je sechs Wochen, mit Bleistift geschrieben. Wie viele Schichten, wie viele Leute, was das Werk mit seinem Geld macht.
> Angefangen hat es im Januar. Zweihundert Rümpfe wollte das Ministerium bis Weihnachten.
tiedge: Bezahlt wird mit Wechseln, von einer Metallurgischen Forschungsgesellschaft. Suchen Sie die nicht im Telefonbuch. Die Reichsbank kennt sie, das genügt.
> Es ist eine Firma, die es nur auf dem Papier gibt. So sieht im Ausland niemand, wie viel hier für Waffen ausgegeben wird.
?? Meister Grothe sah damals nicht Tiedge an, sondern dich. Tiedge fragte: „Wer teilt mir das ein?“ Was hast du geantwortet?
? „Ich. Einer muss rechnen, der die Maschinen kennt.“ -> halle
?> Grothe gab dir seinen Bleistift. „Den werden Sie brauchen“, sagte er. „Hinten ist ein Radiergummi dran. Den auch.“
? „Ich bin Flieger, kein Buchhalter.“ {ruf_partei -1} -> nein
?> Tiedge zuckte mit den Schultern. Dann machte es eben einer, der die Maschinen nicht kannte.
:halle
! schicht
:soll
{dann geld +3, ruf_partei +1}
@ fabrik | fahne 80 74 s90 | tiedge l nah froh +glas | grothe34 ml weit ernst | du r anzug
> Jetzt stehen §ruempfe Rümpfe in der Halle, mehr als bestellt. Tiedge hält eine Rede, in der achtmal das Wort „Schulflug“ vorkommt. Bei jedem Mal lachen zwei Herren aus dem Ministerium.
-> ende_
:fehlt
{dann ruf_partei -1}
@ fabrik | tiedge l nah zorn +brief | grothe34 ml weit | du r anzug
> Jetzt stehen §ruempfe Rümpfe in der Halle, zweihundert waren bestellt. Tiedge bekommt einen Brief aus dem Ministerium und liest ihn dir im Stehen vor. Die Leute gehen trotzdem um vier nach Hause.
-> ende_
:leer
{dann geld -2, nerven +1}
@ fabrik abend | arbeiter 20 weit | arbeiter 34 weit | tiedge ml nah angst | du r anzug
> Zwei Freitage lang gab es keinen Lohn. Dann schickte die Reichsbank einen Herrn mit einer Tasche, und Tiedge unterschrieb, dass ihm das Werk nur noch zur Hälfte gehört. Die andere Hälfte gehört jetzt jemandem, der ganz sicher keine Schulflugzeuge baut.
:ende_
{wenn hier.schicht_namen}{dann folge wirsing46 1946-03..1947}
{wenn hier.schicht_namen}> Von den dreien, deren Namen du aufgeschrieben hast, war einer nach zwei Wochen wieder da. Er redet mit niemandem mehr. Die Plätze der beiden anderen sind neu besetzt.
{wenn hier.schicht_unfall}-> hand
@ fabrik abend +tisch | grothe34 l nah +brief | arbeiter 40 weit | arbeiter 54 weit | du r anzug
grothe34: Die Leute fragen, was das Loch im Boden soll. Vier Bomben passen da hinein. Was sag ich ihnen?
?? Auf der Zeichnung steht nichts. In der Halle sind vierhundert Leute. Was sagst du ihm?
? „Kartentasche.“ {schacht_karten, schuld +1} -> nachwort
?> Er schreibt es mit Kreide an den ersten Rumpf. Am nächsten Morgen hat jemand darunter geschrieben: „Für sehr große Karten.“
? „Die Wahrheit. Sie nieten sie ja schon.“ {schacht_gesagt, akte +1, ruf_grund +1} -> nachwort
?> Er sagt es ihnen in der Pause. Keiner legt den Hammer weg. Einer fragt, ob es für Bomben eine Zulage gibt. Dann lacht er als Einziger.
:hand
{dann folge lehmkuhl46 1946-02..1947}
@ fabrik schnee | lehmkuhl34 l traurig | du r anzug nah
> Kurz vor Weihnachten steht Lehmkuhl am Werktor, den rechten Ärmel mit einer Sicherheitsnadel zugesteckt. Ein Nieter mit einer Hand ist kein Nieter, hat Tiedge gesagt. Die Versicherung schreibt, er sei eingeschlafen.
lehmkuhl34: Ich will nichts geschenkt. Aber ich kann nicht zu Hause sitzen, bis die Kinder groß sind.
?? Du hast die dritte Schicht eingeteilt. Was sagst du ihm?
? „Fangen Sie Montag als Pförtner an.“ {lehmkuhl_tor, ruf_grund +1} -> nachwort
?> Tiedge tobt eine Viertelstunde. Danach grüßt er jeden Morgen einen Pförtner, der die Mütze mit der linken Hand zieht.
? Ihm geben, was du in der Tasche hast. {geld -1} -> nachwort
?> Er zählt es nicht. Er sagt danke und geht, und du weißt, dass du ihm damit gesagt hast, er soll nicht wiederkommen.
? „Die Versicherung hat recht. Sie sind eingeschlafen.“ {schuld +2} -> nachwort
?> „Ja“, sagt er. „In der elften Nacht.“ Dann setzt er sich die Mütze auf, was mit einer Hand eine Weile dauert.
:nein
@ fabrik abend | arbeiter 20 weit | arbeiter 36 weit | tiedge ml +brief | du r
> Der neue Mann kam aus einer Schuhfabrik und teilte drei Schichten ein. Seit dem Herbst fehlt einem Nieter die rechte Hand. Du warst an dem Tag auf dem Platz und hast eine der Maschinen eingeflogen. Am Boden der Kabine ist ein Loch, für das es keine Bezeichnung gibt.
:nachwort
# Was davon stimmt
> Das Reich bezahlte einen großen Teil der Aufrüstung mit Mefo-Wechseln, benannt nach einer Scheinfirma. Sie liefen sechs Monate, wurden immer wieder verlängert und tauchten in keinem öffentlichen Haushalt auf. Die Gewerkschaften waren seit dem 2. Mai 1933 zerschlagen.
> Bomber wurden anfangs als Verkehrs- oder Schulflugzeuge bestellt. Das Werk, seine Zahlen, Grothe, Lehmkuhl und der Obmann sind erfunden.
` },
{ id: 'blatt34', art: 'fest', ort: 'Berlin', zeit: '1934-06-27', bei: 'berlin', wenn: 'stn = rlm', t: `
# Braune Blätter
@ buero abend +schreibtisch | registratur34 l +brief | du r anzug barhaupt
> Unter dem Dach des Luftfahrtministeriums sitzt eine Abteilung, die Forschungsamt heißt und nicht forscht. Sie hört Telefone ab. Was sie hört, wird auf braunes Papier getippt.
registratur34: Zwei von meinen Leuten haben Masern. Sie sind als zuverlässig gemeldet, Herr Wieland. Drei Abende, nur abheften. Und nicht lesen.
> Du liest das oberste Blatt, während er noch redet. Ein Name, eine Straße, eine Hausnummer. Am Rand steht mit Bleistift: Zugriff morgen, 5 Uhr.
?? Mitnehmen kann man hier nichts, am Tor sehen sie in jede Tasche. In den Kopf sehen sie nicht. Was tust du?
? Lesen, merken und danach telefonieren. -> tisch
?> Du sagst dir den Namen vor, wie früher die Vokabeln. Straße, Nummer, Straße, Nummer. Der Registrator wünscht dir einen ruhigen Abend.
? Abheften. Nicht lesen. {schuld +1, wissen +1} -> ordentlich
?> Es geht erstaunlich leicht. Man muss die Blätter nur umdrehen, bevor man sie locht.
:tisch
! blatt
:gut
{dann ruf_grund +2, gerettet +2, nerven +1}
-> sonnabend
:knapp
{dann ruf_grund +1, gerettet +1, nerven +1}
-> sonnabend
:erkannt
{dann stimme_ertappt, akte +2, nerven +2}
@ buero nacht +schreibtisch | kriminaler l nah +brief | beamter 34 weit | du r anzug barhaupt
> Ein Zimmer mit Teppich an den Wänden. Du sollst einen Satz vorlesen: „Fahren Sie heute noch.“ Du liest ihn viermal. Ein Mann mit Kopfhörern schreibt jedes Mal etwas auf, und beim vierten Mal sieht er dich an.
kriminaler: Ihre Hand zittert, Herr Wieland.
?? Auf dem Tisch liegt ein braunes Blatt, die Schrift nach unten. Was sagst du?
? „Masern. Die gehen hier um.“ {nerven +1} -> sonnabend
?> Die beiden rücken mit ihren Stühlen zurück. Der mit den Kopfhörern schreibt: ähnlich, aber nicht sicher. Es bleibt in deiner Akte, mit Bleistift.
? „Das ist ein scheußlicher Satz. Bei Ihnen zittert keiner?“ {akte +1, ruf_grund +1} -> sonnabend
?> Es ist sehr still in dem Zimmer mit den Teppichen. Der mit den Kopfhörern nimmt sie ab. Er streicht etwas durch, du siehst nicht, was. „Gehen Sie nach Hause“, sagt er.
:sonnabend
{wenn hier.blatt_kind | hier.blatt_aerztin}{dann folge blatt46 1946-04..1948}
@ strasse | auto 24 80 s100 | auto 44 78 s90 | du r anzug barhaupt
> Am Sonnabend, dem 30. Juni, fahren um fünf Uhr früh die Wagen los. Es sind mehr, als auf deinen Blättern standen.
{wenn hier.blatt_sa}> Auch vor der Tür eines Mannes von der SA warten sie vergeblich. Du hast ihn gewarnt wie die anderen. Im letzten Sommer hat er selbst noch Leute aus ihren Wohnungen geholt.
{wenn hier.blatt_falsch}> Einer von den Falschen hat deinen Anruf wirklich gemeldet. Er wird dafür einen Brief mit Dank bekommen und zwei Karten für die Oper.
{wenn hier.gewarnt < 11}> Von denen, die du nicht erreicht hast, weißt du noch jede Hausnummer. Du sagst sie dir vor, beim Rasieren.
-> nachwort
:ordentlich
@ strasse | auto 24 80 s100 | du r anzug barhaupt
> Am Sonnabend, dem 30. Juni, fahren die Wagen los. Du hast keinen einzigen Namen gelesen, das sagst du dir beim Rasieren. Dann fällt dir ein, dass du gezählt hast, wie viele es waren: elf.
:nachwort
# Was davon stimmt
> Görings Forschungsamt wurde im April 1933 gegründet und hörte Telefone ab, bis zum Kriegsende. Seine Berichte hießen nach der Farbe des Papiers Braune Blätter. Ab dem 30. Juni 1934 ließ die Führung politische Gegner und Leute aus der SA ermorden, etwa neunzig sind mit Namen bekannt. Am 3. Juli erklärte ein Gesetz mit einem einzigen Satz alles für rechtens.
> Dass Hannes dort saß, die Namen auf den Blättern, die Anrufe und der Stimmenvergleich sind erfunden.
` },
{ id: 'juni30', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wenn: 'willi.lebt & willi.weg = braun', wahl: 'Willi warnen. Er ist bei der SA, und sie räumen auf.', t: `
# Vierte Etage
@ strasse | auto 20 80 s90 | du r hemd barhaupt ernst
> [bei.flug ? Seit Mittag weißt du es aus dem Funkraum | Seit Mittag sagt es einer dem anderen, sehr leise]: Hitler lässt die Führung der SA verhaften, und manche kommen nirgends an. Es ist der heißeste Tag des Jahres.
> Willi trägt ihre Uniform. Er wohnt in Treptow, Nummer 20, vierter Stock. Als du um zehn nach fünf in seine Straße kommst, steht dort schon ein schwarzer Wagen. Er steht noch nicht vor seinem Haus. Er steht vor Nummer 14, bei Reichelt. Das ist sein Sturmführer.
?? Sie gehen eine Liste durch, Haus für Haus. Wie warnst du ihn?
? Hinaufgehen und ihn holen. {} -> hinauf
? Unten zweimal hupen, wie früher, und weiterfahren. {gewarnt34, willi.bez +1} -> hupen
:hinauf
! etage
:bahn
{dann gewarnt34 ~willi, willi.schuld +2, willi.bez +3, akte +1}
@ bahnhof | willi l nah hemd barhaupt muede | kind 62 weit | dame 80 weit | du r nah hemd barhaupt
> Die S-Bahn ist voll. Kinder mit Eimern, Frauen mit Schüsseln auf dem Schoß, alle wollen ans Wasser. Willi hält sich mit beiden Händen an der Stange fest.
{wenn hier.name_zabel}willi (traurig): Herr Zabel, hat er gesagt. Viel Spaß beim Baden, Herr Zabel. Und ich hab genickt.
{wenn hier.name_zabel}> Danach sagt er bis Grünau kein Wort.
{wenn !hier.name_zabel}willi (angst): Reichelt hat immer gesagt, auf so eine Liste kommen nur die anderen.
> Hinter Schöneweide sieht man die Hallen von Johannisthal. Dort hat er als Lehrling zwei Brote gegessen und das dritte gespart. Er schaut nicht hin.
{wenn !hier.vier_buch}@ meer | boot 26 74 s80 | willi ml hemd barhaupt muede | du r nah hemd barhaupt
{wenn !hier.vier_buch}> In Grünau sitzt ihr bis zum Dunkelwerden am Ufer, zwischen lauter Leuten, die sich freuen, dass Sonnabend ist.
{wenn !hier.vier_buch}-> danach
@ bach | boot 24 76 s80 | willi ml nah hemd barhaupt traurig +buch | du r nah hemd barhaupt
> In Grünau geht ihr bis zur Fähre. Willi hat das Wachbuch unter dem Hemd hervorgeholt. Es ist das Heft aus seinem Sturmlokal, Juni 1933. Jede Nacht hat eine Seite: wer gebracht wurde, wer Dienst hatte.
willi (traurig): Hier haben sie voriges Jahr die Säcke aus dem Wasser geholt. Ich hab es in der Zeitung gelesen. Als ob mich das nichts angeht.
willi: Ich steh auch drin. Elfmal. Krause, Tür.
?? Er hält es über das Geländer und wartet, dass du etwas sagst. Was wird aus dem Buch?
? „Gib es mir. Irgendwann fragt einer danach.“ {wachbuch34 ~willi, akte +1, folge blutwoche50 1950-06-05..1950-07-15} -> danach
?> Er gibt es dir sofort, als wäre es heiß. Du schlägst es in Wachstuch ein. Es zieht mit dir um, jedes Mal, und jedes Mal suchst du ein besseres Versteck.
? „Lass los.“ {buch_wasser34 ~willi, willi.bez +1} -> danach
?> Es schwimmt eine Weile, das hättet ihr beide nicht gedacht. Dann geht es unter. Der Fährmann hat euch zugesehen. Er sagt nur, hier dürfe man nichts hineinwerfen.
:danach
@ treppe | zabel34 l traurig | willi mr hemd +kanne | du r
> Zwei Wochen schläft Willi in einer Laube. Am 2. Juli ist die Liste zu Ende, und nach dem, der durchgerutscht ist, fragt keiner mehr. Der neue Sturmführer trägt ihn im Dienstplan ein, als wäre er krank gewesen.
{wenn zabel_wahr}> Vom Herbst an trägt er Frau Zabel jeden Morgen die Kohlen in den vierten Stock. Sie macht ihm auf, zeigt auf die Kiste und macht wieder zu. Bedankt hat sie sich nie.
{wenn !zabel_wahr}> Frau Zabel hätte ihm die Tür zumachen können, und sie hat es nicht getan. Seitdem grüßt er sie auf der Treppe zuerst und geht dann schneller.
-> nachwort
:gefasst
{dann willi_haft34 ~willi, willi.schuld +1, willi.bez +3, akte +1}
@ strasse | wache ml ss schirm | willi 44 hemd barhaupt angst | posten34 58 +brief | du r hemd barhaupt
posten34: Krause, Wilhelm. Und Sie?
> Du sagst deinen Namen. Er sucht ihn auf allen vier Blatt und findet ihn nicht. Er sieht beinahe enttäuscht aus. Dich lassen sie stehen.
@ keller | willi l nah hemd barhaupt muede | leute 70 94 s60
> Sie fahren Willi nach Lichterfelde, in die Kaserne. Der Keller ist voll. Alle halbe Stunde geht die Tür auf, und einer wird aufgerufen. Danach hört man es vom Hof, und danach geht die Tür wieder auf.
> Am Montag geht sie nicht mehr auf. Es ist der 2. Juli, und Hitler hat gesagt, es sei genug. Willi wäre der Nächste gewesen, sagt er. Vielleicht der Übernächste.
@ treppe | willi l hemd barhaupt muede | du r
> Im August sitzt er auf deiner Treppe, acht Kilo leichter.
willi: Weißt du, was die gerufen haben, da oben an der Mauer? Heil Hitler haben sie gerufen. Manche. Die haben gedacht, es ist ein Irrtum.
-> nachwort
:hupen
@ strasse | auto 24 80 s90 | auto 78 74 s90 | du r hemd barhaupt
> Im vierten Stock geht ein Fenster zu. Zehn Minuten später hält der schwarze Wagen vor Nummer 20. Die Männer gehen hinauf und kommen ohne Willi wieder herunter. Einer hält eine braune Mütze in der Hand und weiß nicht, wohin damit.
> Am Mittwoch steckt ein Zettel in deinem Briefkasten, ohne Umschlag.
~ Du hupst immer noch zu lang. W.
:nachwort
# Was davon stimmt
> Am 30. Juni 1934 und an den zwei Tagen danach ließ Hitler die Führung der SA, konservative Gegner und Leute ermorden, mit denen noch jemand eine Rechnung offen hatte. Etwa neunzig sind mit Namen bekannt. In Berlin fuhren Kommandos von SS, SD, Gestapo und Landespolizei mit Listen durch die Stadt, und in der Kaserne in Lichterfelde wurde erschossen. Dass einer der Führer dabei „Heil Hitler“ rief, stand damals in Zeitungen im Ausland, sicher belegt ist es nicht. Für den Juli hatte die ganze SA Urlaub.
> Im Juni 1933 hatte die SA in Köpenick Hunderte in ihre Lokale verschleppt und gefoltert, mindestens vierundzwanzig starben. In der Dahme trieben nahe der Grünauer Fähre Leichen in Säcken an.
> Willi Krause, Reichelt, Herr Nickel, Frau Zabel und ihr Sohn Fritz sind erfunden, ebenso das Haus, die Sperre am Bahnhof und das Wachbuch. Ein SA-Führer namens Krause wurde damals wirklich erschossen. Mit Willi hat er nichts zu tun.
` },
{ id: 'juni30b', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wahl: 'An den See fahren. Es ist der heißeste Tag des Jahres.', t: `
@ meer | boot 28 74 s90 | herr ml froh +glas barhaupt hemd | du r
> Am Abend heißt es im Radio, der Führer habe in der SA durchgegriffen. Von Toten sagen sie nichts. Am Nebentisch atmet jemand auf: Endlich räumt einer mit den Schlägern auf. Er bestellt eine Runde für alle.
?? Vor dir steht ein volles Glas. Was tust du?
? Mittrinken. {}
?> Es ist gutes Bier. Drei Tage später steht im Gesetzblatt, dass alles rechtens war. Das Gesetz hat einen einzigen Satz.
? Dein Bier zahlen und gehen. {wissen +1}
?> Der Wirt zählt dir langsam heraus. „Schon müde?“, sagt der Mann mit der Runde, und alle drehen sich nach dir um.
{wenn blatt_willi & willi.lebt}{dann gewarnt34 ~willi, willi.schuld +2, willi.bez +2}
{wenn blatt_willi & willi.lebt}> Als du heimkommst, sitzt Willi auf deiner Treppe, in Hemd und fremder Hose, eine Zahnbürste in der Brusttasche. „Du hast am Telefon eine furchtbare Stimme“, sagt er. „Ich hab erst gedacht, es ist ein Witz.“
` },
{ id: 'nachtfracht', art: 'fest', zeit: '1934-07-01', bei: 'lh33', t: `
# Nachtfracht
@ flugplatz abend | auto 22 80 s90 | reimers34 l nah +brief | wuttke34 48 weit barhaupt | wache 58 weit ss schirm | du r schirm anzug
> Sonntag, der 1. Juli 1934, München. In der Zeitung steht, der Führer habe in der SA aufgeräumt. Wie viele Tote es sind, steht nicht darin. Du solltest mit einer leeren Maschine nach Berlin zurück.
> Um neun fahren zwei Wagen bis an die Tragfläche. Sechs Männer steigen aus, in braunen Hemden, ohne Gürtel und ohne Schnürsenkel. Hinter ihnen gehen vier in Schwarz.
reimers34: Sturmführer Reimers. Tempelhof, ohne Halt. In Ihrem Flugplan steht Post, sechs Sack.
@ kabine nacht | behrend l nah | du r nah schirm
behrend: Sechs Sack Post. Einer davon hat mich gerade um ein Glas Wasser gebeten.
{wenn august_haft}> Der dritte ist an der Tür stehen geblieben und hat das Schild an deiner Jacke gelesen. Er hat große Hände. Er wollte etwas sagen, aber sie haben ihn weitergeschoben.
! nachtfracht
:erfurt
@ messe nacht +glaeser | reimers34 l traurig barhaupt | wuttke34 mr barhaupt | wirt 84 weit | du 55 schirm
> Reimers liegt im Gasthaus auf der Bank, ein nasses Tuch im Gesicht. Die sechs sitzen um den Stammtisch, die Handschellen unter der Tischdecke. Die Wirtin hat nicht gefragt. Sie hat sechs Teller Suppe hingestellt und die Löffel dazu, und dann hat sie es verstanden.
{wenn hier.fracht_ausrede}> Du hast „Öldruck“ ins Bordbuch geschrieben. Behrend hat eine Stunde lang am Motor geschraubt, damit es stimmt.
-> morgen
:not
@ wald nacht regen | ju52 62 62 s140 boden steht | reimers34 l traurig | du r schirm
> Ihr steht auf einer Waldwiese, irgendwo in Thüringen. Es regnet durch die Kabinentür. Kein Mensch weiß, wo ihr seid, und das Funkgerät, sagt Behrend, sei leider nass geworden.
-> morgen
:bruch
{dann verwundet +1, nerven +1}
@ wald regen | bruch 62 64 s110 | wuttke34 l wunde barhaupt | reimers34 36 muede barhaupt | du r verband
> Es ist niemand tot. Männer mit Handschellen und Männer mit Pistolen sitzen nebeneinander auf einer Tragfläche und warten auf denselben Arzt.
:morgen
{dann wuttke_lebt, folge wuttke46 1946-03..1950}
@ flugplatz | reimers34 l muede | wuttke34 mr nah barhaupt | du r schirm
> Um sieben Uhr früh kommt ein Anruf aus Berlin. Reimers hört zu und sagt sehr oft „Jawohl“. In der Nacht ist der Befehl gekommen, Schluss zu machen. Es wird keiner mehr erschossen. Wer jetzt noch da ist, bleibt übrig.
> Er schließt die Handschellen selbst auf. Er wirkt beleidigt.
{wenn august_haft}wuttke34: Ich hab letzten Sommer im Columbia die Schlüssel gehabt. Sie wissen doch, wer ich bin. Sie haben das doch mit Absicht gemacht. Warum denn?
{wenn !august_haft}wuttke34: Rechts war alles frei, das hab ich gesehen. Da waren Sterne. Sie sind links geflogen. Warum denn?
?? Er steht vor dir und reibt sich die Handgelenke. Er will es wirklich wissen. Was sagst du?
{wenn august_haft}? „Mein Vater hätte es auch getan. Leider.“ {august.bez +1, nerven +1} -> nachwort
?> Er wird rot bis zum Kragen. Das hättest du ihm nicht zugetraut. Dann fragt er, ob dem Vater die Hand noch wehtut.
? „Es war das Gewitter.“ {luegen +1} -> nachwort
?> Er nickt lange. „Das Gewitter“, sagt er. Du merkst, dass er dir das nie glauben und es überall erzählen wird.
? „Damit einer übrig bleibt, der es erzählen kann.“ {ruf_grund +1, akte +1} -> nachwort
?> „Wem denn?“, sagt er. Er sieht sich auf dem leeren Platz um, als könnte dort jemand stehen.
:berlin
{dann wuttke_tot, schuld +2, nerven +1}
@ flugplatz nacht | auto 60 80 s110 | reimers34 l | wuttke34 78 weit hinten barhaupt | du 40 schirm
> Der Wagen steht am Rand des Platzes, der Motor läuft. Sie steigen ein wie Leute, die in die Oper fahren und spät dran sind. Bis zur alten Kadettenanstalt in Lichterfelde sind es zwanzig Minuten.
> Am Dienstag steht im Gesetzblatt ein einziger Satz: Was am 30. Juni, am 1. und am 2. Juli geschehen ist, war „als Staatsnotwehr rechtens“. Am Montag früh hatten sie aufgehört. Wer erst am Montag ankam, lebt noch.
{wenn august_haft & august.lebt}-> vater
@ buero nacht | behrend l nah +buch | du r schirm
behrend: Ich muss den Flug eintragen. Sechs Sack Post. Oder was?
?? Er hält dir das Bordbuch hin. Was soll darin stehen?
? „Sechs Sack Post.“ {luegen +1, nerven +1} -> nachwort
?> Er schreibt es hin. Unter „Empfänger“ lässt er die Zeile leer. Jahre später wird jemand mit dem Finger darauf zeigen.
? „Sechs Mann.“ {akte +2, ruf_grund +1} -> nachwort
?> Er schreibt es hin, in Blockschrift, damit man es lesen kann. Am Mittwoch fehlt die Seite. Sie ist mit einem Lineal herausgetrennt.
:vater
@ kueche abend +tisch | august l nah barhaupt | du r
> Der Vater hat die Zeitung vor sich, zusammengefaltet. Namen stehen keine darin. Er rührt mit der linken Hand in seinem Kaffee.
august: Da sind auch welche aus dem Columbia dabei gewesen, sagt man. Einer hieß Wuttke. Weißt du was davon?
?? Er sieht nicht auf. Was sagst du ihm?
? „Ich habe ihn hingeflogen.“ {august.bez +1, nerven -1} -> nachwort
?> Er rührt weiter, obwohl kein Zucker darin ist. „Der hat immer Angst gehabt, der Wuttke“, sagt er. „Darum hat er ja so zugehauen.“
? „Nein.“ {luegen +1, nerven +1} -> nachwort
?> „Dann ist gut“, sagt er. Er glaubt dir kein Wort. Am Abend hängt er deine Uniformjacke auf und riecht kurz daran.
:nachwort
= druck
# Was davon stimmt
> Am 30. Juni 1934 begann Hitler, die Führung der SA und andere Gegner ermorden zu lassen. Etwa neunzig Tote sind mit Namen bekannt, vermutlich waren es mehr. Zeitungen im Ausland meldeten, dass Gefangene aus München mit Flugzeugen in Tempelhof landeten und nach Lichterfelde gebracht wurden. Dort wurde in der alten Kadettenanstalt geschossen.
> Am 2. Juli kam der Befehl, aufzuhören. Der SA-Führer Karl Schreyer überlebte nur, weil der Befehl eintraf, bevor er an der Reihe war. Am 3. Juli erklärte ein Gesetz mit einem einzigen Artikel alles für rechtens. Dieser Flug, Wuttke und Reimers sind erfunden.
` },
{ id: 'grenz34', art: 'fest', ort: 'Wasserkuppe, Rhön', zeit: '1934-07-14..1934-08-20', bei: 'still', wenn: 'segel >= 1 & held.fliegt', t: `
# Der weite Weg
@ huegel | segler 60 70 s150 boden steht | peter34 l nah froh | du r pullover barhaupt
> An den Wochenenden bist du Fluglehrer auf der Wasserkuppe. Es ist der einzige Ort, an dem du noch laut redest. Peter ist siebzehn und dein bester Schüler. Er fliegt, als hätte ihm nie jemand gesagt, dass es schwer ist.
@ huegel | neuer34 l nah +buch | peter34 48 weit | du r pullover barhaupt
> Seit Mai gibt es einen Neuen, der die Listen führt. Peter steht auf keiner mehr. Seine Großmutter ist Jüdin gewesen, und wer nicht arisch ist, darf in Deutschland nicht mehr fliegen, auch nicht ohne Motor.
neuer34: Ein letzter Schulflug, mit Ihnen vorn. Fünf Minuten. Dann gibt er die Haube ab.
> In deiner Tasche steckt seit gestern ein Brief von Peters Vater. Peter weiß nichts davon. Der Vater hat einen Bruder in Prag, und er fragt, ob es einen Weg gibt, der nicht über einen Bahnhof führt.
> Es gibt einen. Vor drei Wochen ist hier einer gestartet und hinter der tschechischen Grenze gelandet, ohne Motor, dreihundertfünfundsiebzig Kilometer weit. Er bekam dafür eine Medaille.
! grenzflug
:drueben
{dann grenz_weg}
@ land | segler 66 70 s130 boden steht | gendarm34 l nah +buch | peter34 40 | du r pullover haube
> Eine Wiese bei Eger, Kühe, ein Bach. Der Gendarm kommt mit dem Fahrrad und einem Vordruck. Er hat in diesem Sommer schon zwei Deutsche hier gehabt, sagt er, die waren auch nur auf Weltrekord aus.
> Dann braucht er noch den Grund der Landung. Und er fragt, für wie viele er die Rückfahrkarte ausstellen soll.
?? Peter hat die Haube noch auf. Er sieht nach Westen, dann zu dir. Was sagst du dem Gendarmen?
? „Eine. Der Junge hat sich den Fuß verstaucht. Das dauert.“ {luegen +1, gerettet +1, peter_drueben, folge peter46 1946-02..1947} -> zurueck
?> Der Gendarm sieht sich den Fuß an, den linken, dann den rechten. „Das dauert Jahre“, schreibt er. Er ist Vater von dreien.
? „Eine. Zu Hause darf er nicht mehr fliegen.“ {ruf_grund +1, akte +1, gerettet +1, peter_drueben, folge peter46 1946-02..1947} -> zurueck
?> Der Gendarm streicht „Wind“ durch und lässt die Zeile frei. Dann nimmt er Peter auf dem Gepäckträger mit, weil es nach Eger noch sieben Kilometer sind.
:zurueck
@ bahnhof | peter34 l nah traurig +hut | du r mantel
> Peter gibt dir die Hand, wie ein Erwachsener, und lässt sie dann nicht los. Die Haube will er dir zurückgeben. Du sagst, die gehört ihm, die habe er sich ersessen.
> Auf der Wasserkuppe steht im Buch: Doppelsitzer, Schulflug, fünf Minuten. Geplant. Der Neue hat eine Seite dazugeschrieben.
{dann akte +1}
-> nachwort
:diesseits
@ land | segler 66 70 s130 boden steht | neuer34 l zorn | peter34 40 | du r pullover haube
> Eine Wiese in Franken, sechs Kilometer zu früh. Der Neue landet mit seiner Klemm daneben und kommt über das Gras gestapft. Er nimmt Peter die Haube ab, faltet sie und steckt sie in die eigene Tasche.
neuer34: Verflogen. Mit Rückenwind. In Richtung Osten. Das möchte ich gern von Ihnen hören, Herr Wieland, laut.
?? Peter sieht dich an. Er hat jetzt verstanden, wohin es gehen sollte. Was sagst du?
? „Ich habe mich verflogen.“ {luegen +1, peter_bahn, akte +1, folge peter46 1946-02..1947} -> nachwort
?> Peter fährt im Herbst mit der Bahn, mit einem Schülerausweis und einem Tennisschläger. An der Grenze fragt man ihn nach dem Turnier. Er sagt, er habe verloren.
? „Er fliegt besser als Sie und ich. Das wollte ich noch einmal sehen.“ {schueler_verteidigt, ruf_grund +1, akte +2, peter_bahn, folge peter46 1946-02..1947} -> nachwort
?> Der Neue schreibt es Wort für Wort auf. Du bist danach kein Fluglehrer mehr. Peter fährt im Herbst mit der Bahn nach Prag, und seine Mutter winkt nicht, damit es nach Ferien aussieht.
:heim
@ huegel | neuer34 l nah froh +hut | peter34 46 weit hinten | segler 74 70 s110 boden steht | du r pullover haube
> Fünf Minuten, genau wie es im Buch steht. Du hast den Aufwind gesucht und nicht gefunden, oder du hast ihn gefunden und an die Grenze gedacht. Peter gibt die Haube selbst ab. Er bedankt sich für die Stunden.
{dann schuld +1}
?? Der Brief des Vaters steckt noch in deiner Tasche. Peter geht den Hang hinunter zum Bus. Was tust du?
? Ihm nachlaufen und den Brief geben. {peter_bahn, nerven -1, folge peter46 1946-02..1947} -> nachwort
?> Er liest ihn im Bus, zweimal, und versteht dann, warum ihr so lange nach Osten gesehen habt. Im Herbst fährt er mit der Bahn nach Prag. Er schickt eine Karte ohne Absender.
? Nichts. Vielleicht wird es ja nicht so schlimm. {schuld +2} -> nachwort
?> Er winkt aus dem Rückfenster. Den Brief verbrennst du, damit ihn keiner findet. Dem Vater schreibst du, der Wind habe nicht gereicht.
:bruch
{dann verwundet +1, akte +1}
@ wald | bruch 60 66 s80 | peter34 l wunde | du r verband
> Sperrholz, Leinwand und zwei Leute mit Schrammen. Bis zum Abend findet euch der Neue. Peter muss die Haube abgeben, und du deinen Lehrerschein. Im Herbst fährt Peter mit der Bahn nach Prag. Er hinkt ein wenig, das hilft beim Lügen.
{dann peter_bahn, folge peter46 1946-02..1947}
:nachwort
= druck
# Was davon stimmt
> Im Juli 1934 flog Heini Dittmar von der Wasserkuppe dreihundertfünfundsiebzig Kilometer weit bis in die Tschechoslowakei. Ein Jahr später kamen vier Segelflieger sogar bis Brünn. Wer jüdische Großeltern hatte, durfte seit 1933 in keinem deutschen Fliegerverein mehr sein. Der Rekordflieger Robert Kronfeld, der Jude war, ging ins Ausland.
> Peter, der Neue und dieser Flug sind erfunden. Dass jemand mit einem Segelflugzeug aus Deutschland geflohen wäre, ist nicht belegt.
` },
{ id: 'bier34', art: 'fest', ort: 'Döberitz', zeit: '1934-06-03..1934-06-24', bei: 'tarn', t: `
# Trinkt Bier
@ flugplatz | chef34 l nah | he51 70 66 s130 boden steht | du mr leder barhaupt
> Ein Sonntag im Juni 1934. Seit dem ersten Mai heißt ihr „Reklamestaffel Mitteldeutschland“. Ihr fliegt den schnellsten Jagddoppeldecker, den es in Deutschland gibt, und offiziell macht ihr damit Werbung.
> Heute wird es ernst. Eine Brauerei hat wirklich einen Auftrag geschickt, und irgendjemand in der Verwaltung hat ihn angenommen.
chef34: Wir haben ein Banner nähen lassen. Vierunddreißig Meter. Wenn einer fragt, was wir hier tun, zeigen wir ab heute den Leuten im Strandbad, dass sie Bier trinken sollen. Sie fliegen, Wieland. Sie haben das nötige Alter.
@ flugplatz | meister l nah +pinsel | he51 66 66 s140 boden steht | du r leder haube
> Auf der Motorhaube sind zwei Löcher, eine Handbreit auseinander. Der Mechaniker klebt Leinwand darüber und streicht sie grau. Am Montag kommen die Maschinengewehre.
! bierbanner
:heim
{wenn hier.bier_band}@ meer | boot 74 70 s80 | kind l lacht | dame 34 weit | du r leder barhaupt
{wenn hier.bier_band}> Das Banner ist über dem Wannsee gerissen. Am Abend zieht die Wasserwacht siebzehn Meter Leinwand aus dem Schilf. Zwei Jungen haben sich aus dem T ein Zelt gebaut.
{wenn !hier.bier_band}> Zweimal am Strand vorbei, zehntausend Leute, und alle haben gewinkt. Die Brauerei schickt am Montag vier Kästen und eine Rechnung für das Banner.
@ flugplatz abend | chef34 l nah ernst | du mr leder barhaupt
{wenn hier.bier_foto}-> foto
> Beim Abendessen erzählst du von dem Mann im Boot, mit der langen Linse. Der Kapitän legt die Gabel hin.
chef34: Mit wem haben Sie darüber gesprochen? Hat er die Haube gesehen?
?? Er hat die Haube nicht gesehen, du bist weit genug weggeblieben. Aber der Mann sitzt vielleicht noch in seinem Boot. Was sagst du?
? „Ein Vogelkundler. Er hatte ein Buch mit Enten dabei.“ {luegen +1, ruf_grund +1} -> nachwort
?> „Dann soll er Enten fotografieren“, sagt der Kapitän und isst weiter. Das Buch hast du erfunden. Am nächsten Sonntag ist das Boot nicht mehr da.
? „Ein kleines grünes Ruderboot, Nummer 114.“ {bier_verraten, ruf_partei +1, schuld +1} -> nachwort
?> Am Montag wissen sie, wem das Boot gehört. Es war ein Lehrer aus Zehlendorf. Er hat wirklich Flugzeuge gesammelt, sagt man später, auf Postkarten.
:foto
> Der Mann im Boot hat dich von ganz nah auf dem Bild, tief und langsam, mit zwei hellen Flecken auf der Haube. Du hast ihm sogar gewinkt.
chef34: Wenn das in einer Zeitung erscheint, haben wir eine Luftwaffe, die wir nicht haben dürfen. Ist Ihnen etwas aufgefallen?
?? Er sieht dich an und wartet. Was sagst du?
? „Nein. Nur Badegäste.“ {luegen +1, folge bierfoto35 1935-03-10..1935-12} -> nachwort
?> Drei Wochen später hängt im Dienstzimmer eine Seite aus einer Pariser Zeitung. Das Bild ist gut geworden. Man sieht jede Niete, und man sieht, dass du lachst.
? „Ein Mann in einem Boot. Ich dachte, er sei vom Verein.“ {akte +1, bier_verraten, folge bierfoto35 1935-03-10..1935-12} -> nachwort
?> Sie suchen drei Tage lang den Wannsee ab, mit einem Motorboot und einem Hund. Das Boot finden sie. Es ist sauber geputzt und innen trocken.
:not
@ land | he51 62 66 s140 boden steht | kind l froh | kind 30 weit | du r leder haube
> Du stehst auf einer Lichtung zwischen Kiefern, und um dich herum stehen elf Kinder in Badehosen. Eines hat den Finger schon durch die Leinwand auf der Haube gebohrt.
kind: Da ist ein Loch! Ist da das Bier drin?
{dann akte +1}
> Bis die Lastwagen kommen, setzt du dich auf die Haube. Du sitzt vier Stunden.
-> nachwort
:bruch
{dann verwundet +1, akte +1}
@ wald | bruch 62 66 s100 | sani l | du r verband
> Die geheime deutsche Luftwaffe liegt in einem Kiefernwald neben dem Strandbad Wannsee, und auf ihr steht BIER. Es dauert zwei Stunden, bis genug Polizisten da sind, um alle wegzuschicken, die es gesehen haben. Es sind einige Hundert.
:nachwort
= druck
# Was davon stimmt
> Deutschland durfte nach dem Friedensvertrag keine Militärflugzeuge haben. Am 1. Mai 1934 wurde in Döberitz trotzdem eine Jagdstaffel aufgestellt, und sie hieß wirklich „Reklamestaffel Mitteldeutschland“. Geflogen wurde unter anderem die neue Heinkel He 51, mit zivilen Kennzeichen. Bewaffnet war sie später mit zwei Maschinengewehren.
> Das Banner, die Brauerei, der Mann im Boot und dieser Sonntag sind erfunden.
` },
{ id: 'bierfoto35', art: 'folge', ort: 'Berlin', zeit: '1935-03-10..1935-12', wenn: 'bier_foto & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ stube | du ml nah +brief
> Ein Umschlag ohne Absender, abgestempelt in Straßburg. Es ist eine Fotografie, sehr scharf: ein Doppeldecker dicht über dem Wasser, ein Banner, zwei helle Flecken auf der Haube und ein Pilot, der winkt.
~ Sehr geehrter Herr, jetzt darf es ja jeder wissen. Mir war es am 10. Juni schon klar. Sie fliegen sehr ruhig. Mit Dank für die Zusammenarbeit, ein Sammler.
{wenn bier_verraten}> Unten steht noch eine Zeile. „Der Lehrer aus Zehlendorf war übrigens wirklich nur ein Lehrer.“
?? Seit März ist die Luftwaffe kein Geheimnis mehr. Was tust du mit dem Bild?
? In die Schublade damit. {bier_bild #foto}
?> Es ist das beste Bild, das es von dir gibt. Du kannst es niemandem zeigen.
? Verbrennen. {nerven +1}
?> Das Papier rollt sich ein, zuerst das Wort BIER, dann du.
` },
{ id: 'neun35', art: 'fest', ort: 'Berlin', zeit: '1935-03-19', bei: 'gesch', t: `
# Neun
@ flugplatz | kruse35 l nah froh | flieger 30 weit luftwaffe schiff | flieger 40 weit luftwaffe schiff | du r leder | he51 74 64 s100 boden steht
> Dienstag, der 19. März 1935. Seit fünf Tagen heißt ihr „Jagdgeschwader Richthofen“. Heute spielt ganz Berlin Krieg. Vormittags greifen Bomber an, nachts soll die Stadt so dunkel sein, dass kein Flieger sie findet.
> Die Bomber seid ihr. Neun Maschinen, tief über Kreuzberg, damit auch der Letzte in den Keller geht. Du führst.
kruse35: Herr Hauptmann, werfen wir auch etwas ab? Die Kinder hätten bestimmt gern etwas zum Aufheben.
{wenn lene.da & held != lene}@ stube abend | lene ml seite haelt | du r leder barhaupt
{wenn lene.da & held != lene}> Gestern Abend warst du bei Lene. Du hast ihr aufgeschrieben, dass sie am Dienstag um halb zehn die Lampe ausmachen muss. Sie hat genickt und weitergenäht. Sie näht jetzt auch nachts, die Aufträge kommen von der Wehrmacht.
! neun
:heim
{wenn hier.neun_beruehrt}@ lazarett | flieger l nah wunde barhaupt | du r leder
{wenn hier.neun_beruehrt}> Zwei von deinen Jungen sind über der Oranienstraße zusammengestoßen. Beide sind gelandet, einer mit gebrochener Hand. Unten haben sie geklatscht, weil sie dachten, es gehöre dazu.
{wenn hier.neun_ruhig}@ flugplatz abend | kruse35 l lacht | du mr leder barhaupt
{wenn hier.neun_ruhig}kruse35: Wie auf Schienen, Herr Hauptmann! Bis Kreuzberg hab ich nur auf Ihre linke Fläche gesehen. Ich weiß gar nicht, wie Berlin aussieht.
{wenn hier.neun_gemeldet}-> gemeldet
{wenn !lene.da | held = lene}-> still
@ stube nacht | lene ml nah angst | du r leder barhaupt
> Du bist um Mitternacht bei ihr. Im dritten Stock brennt noch immer das Licht. Sie sitzt an der Maschine und erschrickt, als du auf einmal im Zimmer stehst. Das ganze Haus ist schwarz, und sie hat es nicht gemerkt. Keiner hat sie geholt.
> Du zeigst ihr, was in der Stadt los war: ein Fenster, dunkel, dunkel, dunkel. Dann zeigst du auf ihres. Sie wird weiß.
?? Es wird noch mehr solche Nächte geben. Was machst du?
? Eine Schnur vom Nachbarn zu ihrer Lampe spannen, die beim Alarm zieht. {lene_schnur, lene.bez +2} -> nachwort
?> Es ist eine Arbeit von zwei Stunden. Wenn unten die Sirene geht, zieht Frau Kasulkes Neffe an der Schnur, und Lenes Lampe schwankt. Sie probiert es elf Mal. Beim zwölften Mal lacht sie.
? Ihr eine Decke vor das Fenster nageln. {lene.bez +1} -> nachwort
?> Sie hängt sie am nächsten Morgen wieder ab, weil sie beim Nähen Tageslicht braucht. Auf den Tisch legt sie dir einen Zettel: „Und wer sagt mir, wann?“
:still
{wenn hier.neun_schweigt}@ stube nacht | alter_ l sitzt barhaupt +buch | du r mantel
{wenn hier.neun_schweigt}> Du gehst um Mitternacht zu Fuß durch Kreuzberg, um nachzusehen. Du findest das Haus. Im dritten Stock sitzt ein alter Mann im hellen Zimmer und liest. Er hat das Radio nicht an, darum hat er nichts gewusst. Er bietet dir einen Stuhl an.
-> nachwort
:gemeldet
{wenn !lene.da | held = lene}@ strasse nacht | polizist l weit | alter_ 40 weit angst | du r mantel
{wenn !lene.da | held = lene}> Sie haben den Mann aus dem dritten Stock geholt, einen Buchbinder, zweiundsiebzig. Er hatte das Radio nicht an und wusste von nichts. Er bekommt fünfzig Mark Strafe und steht am nächsten Morgen im Hausflur auf einer Liste.
{wenn !lene.da | held = lene}{dann schuld +1}
{wenn !lene.da | held = lene}-> nachwort
{dann lene_gemeldet, schuld +2, lene.bez -1}
@ stube nacht | lene ml nah traurig wunde | du r leder barhaupt
> Du hast das Fenster erkannt und trotzdem auf den Knopf gedrückt. Vielleicht warst du sicher, dass man ihr nichts tut. Sie haben gegen die Tür geschlagen. Sie hat es nicht gehört. Dann haben sie die Tür eingetreten.
> Am Boden liegen Knöpfe. Sie zeigt dir den Zettel, den sie ihr hingelegt haben, und fragt mit den Händen, woher die das wussten.
?? Sie sieht auf deinen Mund. Was sagst du ihr?
? „Von mir.“ {lene.bez -2, nerven -1} -> nachwort
?> Sie macht das Zeichen nicht nach, das sie sonst immer macht, wenn sie etwas verstanden hat. Sie hebt die Knöpfe auf, einen nach dem anderen, und lässt sich nicht helfen.
? „Vom Turm aus. Da sitzt einer mit einem Fernglas.“ {luegen +1, nerven +1} -> nachwort
?> Sie nickt. Von da an sieht sie jedes Mal zum Rathausturm hinauf, wenn sie das Licht anmacht. Jedes Mal, jahrelang.
:not
@ land nacht | he51 62 66 s130 boden steht | du r leder haube
> Du stehst auf einem Feld bei Mariendorf, und um dich herum ist es so dunkel, wie sie es sich gewünscht haben. Ein Bauer kommt mit einer Laterne, macht sie aber gleich wieder aus. Er will keine Anzeige.
-> nachwort
:bruch
{dann verwundet +1, nerven +1}
@ flugplatz | bruch 62 66 s100 | sani l | du r verband
> Zwei Sanitäter vom Luftschutz legen dich auf eine Trage. An deinem Knopf hängt schon ein Zettel von der Übung: „Tot, Volltreffer“. Der Arzt streicht ihn durch und schreibt „Schlüsselbein“.
:nachwort
= druck
# Was davon stimmt
> Im März 1935 gab Deutschland zu, dass es wieder eine Luftwaffe hatte. Am 14. März bekam das erste Jagdgeschwader den Namen Richthofen. Am 19. März übte Berlin den Luftschutz, mit neun Flugzeugen tief über Kreuzberg, mit fünfzigtausend Helfern und am Abend mit einer Verdunkelung der ganzen Stadt.
> Leutnant Kruse, der Zusammenstoß und das helle Fenster sind erfunden.
` },
{ id: 'kiste35', art: 'fest', zeit: '1935-10-02..1935-10-24', bei: 'dfs', t: `
# Man hört nichts
@ halle | statiker35 l nah +buch | segler 64 66 s170 boden steht | du r leder barhaupt
> Oktober 1935, Griesheim bei Darmstadt. Euer großer Segler heißt „Obs“, er war für Wetterforscher gebaut. Nun sollen heute vier Generäle zusehen, wie er landet. Keiner von ihnen interessiert sich für das Wetter.
statiker35: Hinter einer Front, haben sie gefragt. Ob man das hört. Ich habe gesagt, ich rechne nur, ob es hält.
> Auf dem Reißbrett liegt schon der nächste, schmaler und für zehn Mann. Der Zeichner hat die Köpfe eingezeichnet, damit man sieht, wie eng es wird. Sie haben alle dasselbe Gesicht, nämlich keins.
> Eine Ju 52 zieht euch hoch. Vor der Tribüne ist mit Kreide ein Kreis gestreut. Landest du darin, sagt der Statiker, dann bauen sie den mit den zehn Köpfen. Landest du daneben, bauen sie ihn später.
! gleitkiste
:ziel
@ flugplatz | general35 l nah | general35b 34 weit | du mr leder | segler 74 70 s120 boden steht
> Du stehst im Kreis. Einer der vier Generäle hat noch mitten im Satz geredet, mit dem Rücken zu dir. Als er sich umdreht, lässt er die Zigarre fallen.
general35: Ich habe nichts gehört. Meine Herren, hat einer von Ihnen etwas gehört?
> Keiner hat etwas gehört. Sie sind begeistert. Einer geht mit großen Schritten um die Maschine und zählt dabei bis zehn.
-> frage
:daneben
@ flugplatz | general35 l nah ernst | general35b 34 weit | du mr leder | segler 78 66 s90 boden steht
> Du stehst daneben, weit genug, dass sie ihre Ferngläser gebraucht haben. Der Statiker klopft dir auf die Schulter. Man weiß nicht, ob es Trost ist oder Dank.
{wenn hier.kiste_seil}> Das Seil hängt noch an der Junkers. Einer der Herren fragt, ob das immer reißt.
:frage
general35: Sie sind doch Praktiker. Zehn Mann, nachts, ohne Motor, auf eine Wiese, die keiner kennt. Geht das?
?? Alle vier sehen dich an. Was sagst du?
? „Ja. Aber es holt sie niemand wieder ab.“ {wissen +1, ruf_truppe +1, kiste_ja} -> nachwort
?> Der General nickt freundlich. „Das ist dann nicht mehr Ihre Abteilung“, sagt er. Der Statiker rechnet auf seinem Zettel etwas aus und streicht es wieder durch.
? „Nein. Vier von zehn überleben die Landung nicht.“ {luegen +1, ruf_grund +1, akte +1, kiste_nein} -> nachwort
?> Die Zahl hast du erfunden. Sie schreiben sie auf. „Sechs“, sagt einer nachdenklich. „Sechs würden reichen.“
? „Fragen Sie die zehn.“ {ruf_grund +1, akte +1, kiste_frag} -> nachwort
?> Es wird sehr still. Dann lacht einer, und die anderen lachen mit, weil es ein Witz gewesen sein muss. Beim Essen sitzt du allein.
:bruch
{dann verwundet +1}
@ flugplatz | bruch 62 66 s110 | statiker35 l wunde | du r verband
> Sechsundzwanzig Meter Spannweite, in zwei Teilen. Die Generäle sind schon beim Wagen. Einer von ihnen kommt noch einmal zurück und gibt dem Statiker sein Taschentuch.
> „Wann ist der nächste fertig?“, fragt er.
:nachwort
= druck
# Was davon stimmt
> Das dreisitzige Segelflugzeug „Obs“ wurde um 1932 für die Wetterforschung gebaut und kam mit dem Institut nach Darmstadt. Dort entstand daraus die Idee für einen Lastensegler. 1936 stand die Attrappe, 1937 flog der erste, die DFS 230 für zehn Mann. Am 10. Mai 1940 landeten solche Segler auf der belgischen Festung Eben-Emael.
> Diese Vorführung, der Statiker und die vier Generäle sind erfunden.
` },
{ id: 'dauerton35', art: 'fest', ort: 'London', zeit: '1935-12-02..1935-12-19', bei: 'lh35', t: `
# Der Dauerton
@ kabine | sommerfeld33 l nah +koffer | dame 36 weit seite | du r schirm anzug
> Berlin, Amsterdam, London. In Amsterdam steigen drei Leute aus, die eigentlich weiterwollten, denn über England liegt Nebel. Elf bleiben sitzen.
{wenn war.lichtband}> Einer davon ist Herr Sommerfeld, Kerzen en gros. Du hast ihn fast drei Jahre nicht gesehen. Er ist dünner geworden, und er hat nur einen Handkoffer dabei. Das Lager gehört jetzt seinem Prokuristen.
{wenn !war.lichtband}> Einer davon ist ein Herr Sommerfeld. Er hat in Berlin mit Kerzen gehandelt, bis zum Sommer. Das Lager gehört jetzt seinem Prokuristen. Er hat nur einen Handkoffer dabei.
{wenn sommerfeld_rat}sommerfeld33: Einfach. Nicht hin und zurück. Ich habe die achthundert Mark damals weggelegt, Sie wissen schon.
sommerfeld33: Das Visum gilt bis heute. Morgen ist es ein Stück Papier. Ich sage es nur, damit Sie wissen, warum ich so freundlich zum Wetter bin.
@ kabine nacht | jansen35 l nah | du r schirm nah
> In London-Croydon steht seit Kurzem eine Bake für Blindlandungen. Lorenz in Berlin hat sie gebaut. Wer im Kopfhörer Punkte hört, ist zu weit links. Bei Strichen ist er zu weit rechts. In der Mitte werden beide zu einem einzigen Ton, der nicht aufhört.
jansen35: In der Übung ging es immer. Da hatte ich allerdings auch die Augen offen.
! dauerton
:heim
@ flugplatz regen | sommerfeld33 l nah froh +koffer | du mr schirm | ju52 76 62 s120 boden steht
> Du siehst die Lampen erst, als du zwischen ihnen stehst. Hinten klatscht jemand, ganz allein, dann hört er verlegen auf. Es ist Herr Sommerfeld.
{dann gerettet +1, sommerfeld_london, folge sommer46 1946-02..1948}
-> pass
:not
{dann gerettet +1, sommerfeld_london, folge sommer46 1946-02..1948}
@ land regen | sommerfeld33 l nah +koffer | bobby 40 weit | du r schirm
> Es ist ein Kricketfeld. Ein Platzwart kommt mit einem Regenschirm über den Rasen gelaufen und weint fast wegen der Reifenspuren. Dahinter kommt ein Schutzmann auf dem Fahrrad.
sommerfeld33: Ist das England? Dann, mein Herr, möchte ich gern einreisen. Hier. Jetzt. Bitte sehen Sie auf die Uhr.
:pass
@ amt | beamter l +brief | sommerfeld33 ml +koffer | du r schirm
> Der Beamte an der Passkontrolle liest das Visum, dann den Kalender an der Wand. Er stempelt sehr langsam und sehr genau. Es ist zwanzig Minuten vor fünf.
{wenn !kam.lh33}-> nachwort
@ strasse regen | behrend35 l nah +zeitung | du r mantel schirm
> Draußen vor dem Zaun steht ein Mann mit einem Stapel Zeitungen unter dem Arm. Du kennst ihn. Es ist Behrend, der früher dein Funker war. Er war Jude, aber er hatte das Eiserne Kreuz, und bis zum Sommer vierunddreißig hat das gereicht.
behrend35: Ich stehe hier jeden Tag um diese Zeit. Wenn die Berliner kommt. Sagen Sie, der Ton, war der sauber? Von draußen kann ich es ja nicht hören.
?? Er sieht an dir vorbei zu den drei Motoren. Was sagst du ihm?
? „Wie ein Finger auf einem Weinglas.“ {behrend_ton, nerven -1} -> nachwort
?> Er macht die Augen zu. „Ja“, sagt er. „So hab ich ihn eingestellt, in Tempelhof, im Versuch. Vierunddreißig.“ Dann verkauft er dir eine Zeitung und nimmt kein Geld.
? „Kommen Sie, ich zeige Ihnen die Anlage.“ {behrend_ton, akte +1, ruf_grund +1} -> nachwort
?> Er setzt sich an seinen alten Platz und legt die Hände auf die Knie, um nichts anzufassen. Nach fünf Minuten kommt Jansen zurück. Er sieht Behrend an, dann wieder aus der Tür, und bleibt noch eine Weile im Regen stehen.
:amsterdam
@ flugplatz abend | sommerfeld33 l nah +koffer hinten | du r schirm
> Über Amsterdam ist klarer Himmel. Elf Leute steigen gesund aus. Zehn von ihnen fluchen über den Fahrplan.
> Herr Sommerfeld sitzt auf einer Bank im Flughafen und wartet auf Mitternacht. Um Mitternacht wartet er weiter. Das nächste englische Visum dauert vier Monate, und die Holländer geben ihm drei Tage.
?? Morgen früh fliegst du zurück nach Berlin. Sein Platz ist gebucht. Was tust du?
? Ihn auf der Liste durchstreichen und nichts melden. {sommerfeld_holland, akte +1, ruf_grund +1} -> nachwort
?> Im Buch steht: Fahrgast nicht erschienen. Er sitzt noch auf der Bank, als du startest, und hebt die Hand, nicht hoch. Er kommt in Holland bei Verwandten unter. Das ist gut bis zum Mai 1940.
? Ihn zurückfliegen. Es ist die Vorschrift. {schuld +2} -> nachwort
?> Er sitzt auf demselben Platz. Bis zur Grenze sieht er aus dem Fenster und danach nicht mehr. In Tempelhof bedankt er sich für den ruhigen Flug.
:bruch
{dann verwundet +1, nerven +2}
@ strasse regen | bruch 62 66 s110 | dame l | sommerfeld33 38 wunde +koffer | du r verband
> Du liegst in einem Vorgarten in Croydon. Es ist niemand gestorben, und eine Dame in Pantoffeln verteilt Tee. Herr Sommerfeld blutet an der Stirn und fragt sie als Erstes nach der Uhrzeit.
{dann sommerfeld_london, folge sommer46 1946-02..1948}
> Der Schutzmann stempelt ihm das Visum auf einem Gartentisch. Dem Buchstaben nach ist er eingereist, durch eine Hecke.
:nachwort
= druck
# Was davon stimmt
> Die Berliner Firma Lorenz entwickelte seit 1932 in Tempelhof eine Funkbake für Landungen im Nebel. Links von der Bahn hörte man Punkte, rechts Striche, in der Mitte einen Dauerton. Dazu kamen zwei Einflugzeichen, drei Kilometer und dreihundert Meter vor dem Platz. Die Lufthansa flog ab 1934 damit. In den Jahren danach bekam auch London eine Anlage. Wann genau, wissen wir nicht, vielleicht erst nach diesem Winter.
> Dieser Flug, Herr Sommerfeld, Behrend und Jansen sind erfunden. Seit 1933 kamen Tausende Flüchtlinge mit solchen Maschinen nach London. Wer kein Visum hatte, wurde oft mit der nächsten zurückgeschickt.
` },
{ id: 'schatten', art: 'fest', ort: 'Berlin', zeit: '1936-07-22', bei: 'berlin', wenn: 'stn = netz', t: `
# Der Schatten
@ kueche +tisch | abbott l nah | nanni36 46 nah +koffer | du r nah
> Mittwoch, der 22. Juli 1936. In zehn Tagen beginnen in Berlin die Olympischen Spiele. An deinem Küchentisch sitzt Miss Abbott, und neben ihr sitzt ein Mädchen mit einem Pappkoffer. Es trägt einen Strohhut mit blauem Band, wie ihn englische Schulmädchen tragen.
abbott: Das ist Nanni. Sie ist neun, und seit gestern ist sie meine Nichte.
@ rieselfeld regen | schupo36 24 weit | leute 46 96 s60
> Vorigen Donnerstag hat die Polizei in ganz Berlin die Sinti abgeholt, aus ihren Wohnwagen und aus ihren Wohnungen. Über sechshundert Menschen stehen seitdem in Marzahn auf einem alten Rieselfeld, neben einem Friedhof. Es gibt dort drei Wasserhähne und zwei Aborte. In den Papieren heißt es Rastplatz. Wer hinauswill, muss die Polizei fragen. Die Stadt soll sauber aussehen, wenn die Welt zu Besuch kommt.
@ kueche +tisch | abbott l nah | nanni36 46 nah +koffer | du r nah
> Nanni hat in jener Nacht bei einer Freundin geschlafen. Sie steht noch auf keiner Liste. Ihre Mutter ist in Marzahn, und sie hat Miss Abbott gebeten, das Kind fortzubringen, solange das so ist.
nanni36: I am very pleased to meet you.
> Es ist ihr einziger englischer Satz.
nanni36: Das heißt, ich freu mich. Das sagt man da immer, auch wenn's nicht stimmt.
abbott: Um halb acht fährt am Anhalter Bahnhof ein Zug nach Basel. Von dort bringe ich sie nach London. Aber vor meinem Haus steht seit Montag ein Mann. Heute bin ich durch den Kohlenkeller gegangen. Das glückt in meinem Alter nur einmal.
?? Jemand anderes muss Nanni zum Bahnhof bringen, quer durch die Stadt. Bringst du sie hin?
? „Ja. Wir treffen Sie an der Sperre.“ -> gehen
? „Nein. Wenn sie mich mit ihr sehen, sind wir alle dran.“ {nanni_nein36, nanni_marzahn36, schuld +2} -> nein
?> Nanni sieht von dir zu Miss Abbott und wieder zurück. Dann sagt sie zu dir: „I am very pleased to meet you.“
:gehen
@ strasse | nanni36 l nah +koffer | menge 50 82 | du r nah
> Um zwanzig vor sieben geht ihr durch die hintere Tür in das Kaufhaus Wertheim. Das ist kein Umweg. Zwischen Regalen und Spiegeln merkt man am schnellsten, ob einem jemand nachgeht.
held: Wenn uns einer fragt, sagst du deinen Satz.
nanni36: Und wenn er noch was fragt?
held: Dann sagst du ihn noch mal.
! schatten
:zug
{dann nanni_fort36 ~abbott, gerettet +1, ruf_grund +1, folge nanni54 1954-05..1954-08}
{wenn hier.faehnchen36}@ bahnhof abend | abbott l nah | nanni36 46 nah +faehnchen | du r nah
{wenn !hier.faehnchen36}@ bahnhof abend | abbott l nah | nanni36 46 nah | du r nah
> Der Zug steht unter Dampf. Der Koffer liegt schon im Netz. Nanni gibt dir die Hand, so wie Miss Abbott es ihr gezeigt hat.
nanni36: I am very pleased to meet you.
held: Stimmt es denn?
> Sie denkt nach.
nanni36 (froh): Diesmal schon.
{wenn hier.faehnchen36}> Miss Abbott will das Fähnchen mit dem Haken in den Papierkorb stecken. „Erst hinter der Grenze“, sagt Nanni.
-> karte
:allein
{dann nanni_fort36 ~abbott, gerettet +1, ruf_grund +1, akte +2, folge nanni54 1954-05..1954-08}
{wenn hier.eismann36}@ bahnhof abend | eismann36 l nah +eis | nanni36 62 fern +koffer | du r nah
{wenn !hier.eismann36}@ bahnhof abend | herr36s l nah | nanni36 62 fern +koffer | du r nah
> Du stellst dich genau vor ihn und fragst, von welchem Gleis der Zug nach Dresden geht. Er weiß es nicht. Du fragst, ob er es für dich nachsehen kann. Hinter seiner Schulter bleibt ein Strohhut vor dem Mann mit der Zange stehen, dann ist er durch die Sperre. Er dreht sich nicht um. Das hat ihr keiner gesagt, das weiß sie von allein.
{wenn hier.eismann36}eismann36: Und das Mädchen?
{wenn !hier.eismann36}herr36s: Und das Mädchen?
held: Welches Mädchen?
@ amt nacht | amtmann36 l nah +buch | du r nah
> Bis Mitternacht sitzt du auf der Wache und erzählst von Dresden. Sie lassen dich gehen, denn in dieser Woche sind viele Zeitungsleute in der Stadt. Aber es gibt jetzt ein Blatt, auf dem dein Name steht.
:karte
@ kueche | du mr nah +brief
> Im August kommt eine Ansichtskarte aus London. Vorn ist ein Autobus mit zwei Stockwerken darauf. Hinten steht ein einziges Wort, in Druckbuchstaben.
~ DA
> Miss Abbott ist da schon wieder in Berlin. Sie fährt einmal in der Woche nach Marzahn hinaus, mit einem Sack Kartoffeln, und zeigt Nannis Mutter die Karte.
-> nachwort
:gefasst
{dann nanni_marzahn36, schuld +1, akte +2, nerven +1, folge nanni54 1954-05..1954-08}
@ amt nacht | amtmann36 l nah +brief | nanni36 48 nah | du r nah
> Sie brauchen keine zehn Minuten. Einer fragt Nanni auf Deutsch, wie ihre Mama heißt, und sie sagt es ihm.
amtmann36: Das Kind gehört auf den Rastplatz. Dort ist für alles gesorgt.
nanni36: I am very pleased to meet you.
> Er schreibt es nicht auf.
@ rieselfeld | schupo36 l | nanni36 46 weit +koffer | leute 66 98 s60
> Noch in der Nacht bringen sie Nanni nach Marzahn. Dich behalten sie drei Tage. Dann lassen sie dich gehen, weil Miss Abbott bei ihrer Botschaft vorgesprochen hat, und eine Engländerin, die laut wird, kann in dieser Woche keiner brauchen. Für dich hat es gereicht. Für Nanni ist die Botschaft nicht zuständig.
-> nachwort
:nein
{dann folge nanni54 1954-05..1954-08}
@ rieselfeld | schupo36 l | nanni36 46 weit +koffer | leute 66 98 s60
> Miss Abbott findet in zwei Tagen niemand anderen. Am Freitag fährt sie mit Nanni nach Marzahn hinaus. Der Schupo am Weg fragt, was die Kleine hier will. „Zu meiner Mama“, sagt Nanni. Er lässt sie durch. Hinaus lässt er sie nicht mehr.
> Den Strohhut bringt Miss Abbott dir zurück. „Für die Nächste“, sagt sie.
:nachwort
# Was davon stimmt
> Am 16. Juli 1936 nahm die Berliner Polizei mehr als sechshundert Sinti und Roma fest und brachte sie auf ein früheres Rieselfeld in Marzahn. Ein Gesetz dafür gab es nicht. In der Verwaltung hieß das Lager „Rastplatz“. Im ersten Jahr kamen einige Familien wieder fort, manche ins Ausland. Fast alle anderen wurden im Frühjahr 1943 nach Auschwitz gebracht. Die Bilder für Leni Riefenstahls Film „Tiefland“ entstanden auch mit Häftlingen aus Marzahn.
> Wertheim, der Verkehrsturm, die Baugrube der S-Bahn, die Gestapo in der Prinz-Albrecht-Straße, das Hotel Excelsior und sein Tunnel lagen so, wie du gegangen bist. Vor den Spielen ließ die Regierung viele Schilder gegen Juden abnehmen und rief zur Freundlichkeit gegen Ausländer auf. Im Haus Vaterland gab es eine Rheinterrasse, auf der es nach Fahrplan gewitterte. In den Dreißigerjahren geschah das nur noch manchmal, und ob an diesem Abend, wissen wir nicht.
> Nanni, Miss Abbott und der Mann mit dem Eis sind erfunden. Ein Kind, das auf diese Weise aus Marzahn nach England kam, ist uns nicht bekannt.
` },
{ id: 'stern36', art: 'fest', ort: 'Prag und Rangsdorf', zeit: '1936-07-30', bei: 'exil', wenn: 'held.fliegt', t: `
# Der Sternflug
@ salon +tisch | flieger36 l nah +zeitung | herr 40 weit | du r
> Donnerstag, der 30. Juli 1936. Übermorgen beginnen in Berlin die Olympischen Spiele. Zur Feier wird südlich der Stadt ein neuer Flughafen eröffnet, Rangsdorf. Sportflieger aus ganz Europa sind eingeladen, vierundfünfzig Flugzeuge aus sechzehn Ländern.
flieger36: Fünf davon kommen aus der Tschechoslowakei. Ich bin einer. Wenn es sechs sind, zählt da keiner nach. Sie wollen doch, dass alle kommen.
> Er hat ein kleines rotes Flugzeug mit zwei Sitzen und den Pass eines Zahnarztes aus Pardubitz, der dieses Wochenende im Bett bleibt. Er sieht dir ein wenig ähnlich, wenn man es eilig hat.
{wenn rosa_blieb}@ stube | du ml nah +brief
{wenn rosa_blieb}> In Berlin wartet Rosa Hirsch. Drei Jahre lang wollte sie nicht fort, wegen ihrer Patientinnen. Jetzt haben sie ihr den Pass abgenommen und die Praxis auch. Sie hat geschrieben: „Ich fahre am Donnerstag zum Baden nach Rangsdorf.“
{wenn !rosa_blieb}@ stube | du ml nah +brief
{wenn !rosa_blieb}> In Berlin wartet eine Frau Berger. Sie hat bei der Gestapo Totenscheine getippt und von jedem einen Durchschlag behalten. Vorige Woche hat jemand die Kohlebogen gezählt. Sie hat geschrieben: „Ich fahre am Donnerstag zum Baden nach Rangsdorf.“
> Landen darf man nur zwischen zwei und vier Uhr. Wer später kommt, wird aufgeschrieben. Und auf dem Platz geht ein Mann mit einer Liste von Flugzeug zu Flugzeug.
?? Du bist ausgebürgert, und in Deutschland wartet das Lager auf dich. Der Tscheche hält dir die Schlüssel hin. Fliegst du?
? Ja. -> los
?> „Drei Sätze Tschechisch“, sagt er. „Guten Tag. Danke. Mein Motor klopft. Mehr hat noch kein Pilot gebraucht.“
? Nein. Du schickst ihn mit einem Zettel. {nerven +1} -> bote
?> Er nimmt den Zettel und zuckt die Achseln. „Mir steigt sie nicht ein“, sagt er. „Mich kennt sie nicht.“
:los
! sternflug
:raus
{wenn hier.stern_papiere}{dann akte +1}
{wenn rosa_blieb}{dann rosa_prag, gerettet +1, ruf_grund +2}
{wenn !rosa_blieb}{dann berger_prag, gerettet +1, ruf_grund +2, wissen +1, folge berger46 1946-04..1950}
@ land abend | [rosa_blieb ? rosa29 | berger36] l nah +koffer | praga 74 66 s110 boden steht | du r leder haube
{wenn hier.stern_gruss}> Zwei Jäger haben euch bis über den See begleitet und gewinkt. Ihr habt zurückgewinkt. Eine halbe Stunde lang sagt keiner von euch ein Wort.
{wenn hier.stern_verdacht}> Die beiden Jäger haben euch bis über den See begleitet und auf einen Gruß gewartet. Du hast ihn vergessen. Sie haben sich eure Nummer aufgeschrieben, und die gehört nun einem Zahnarzt, der im Bett liegt. Er zieht noch in derselben Woche um.
> Hinter dem Erzgebirge landest du auf einer Wiese, weil der Tank leer ist und weil es geht. Es riecht nach Heu.
{wenn rosa_blieb}rosa29: Neben mir standen drei Herren und haben sich über das schöne neue Deutschland unterhalten. Am Tor war ein heller Fleck an der Wand. Da hing bis letzte Woche das Schild, dass ich nicht hineindarf.
{wenn !rosa_blieb}berger36: Am Tor war ein heller Fleck an der Wand. Da hing bis letzte Woche ein Schild für die Juden. Sie haben es abgeschraubt, für die Gäste. Die Schrauben haben sie stecken lassen.
?? Sie sieht zurück nach Norden. „Und am Montag hängt es wieder“, sagt sie. „Fliegen Sie noch einmal?“
? „Nein. Einmal war schon zu viel.“ {nerven -1} -> nachwort
?> Sie nickt. Dann holt sie aus dem Koffer zwei Butterbrote, in eine Berliner Zeitung gewickelt. Auf der Zeitung lacht ein Sportler. Ihr esst beide.
? „Fragen Sie mich morgen.“ {ruf_grund +1} -> nachwort
?> Am nächsten Morgen fragt sie wirklich. Da ist der Mann mit der Liste schon in Prag angerufen worden, und das rote Flugzeug hat eine neue Nummer.
:not
{wenn rosa_blieb}{dann rosa_prag, gerettet +1, ruf_grund +2}
{wenn !rosa_blieb}{dann berger_prag, gerettet +1, ruf_grund +2, wissen +1, folge berger46 1946-04..1950}
@ land abend | [rosa_blieb ? rosa29 | berger36] l nah +koffer | praga 74 66 s110 boden steht | du r leder barhaupt
> Der Motor hat euch zwanzig Kilometer weit gebracht, dann war Schluss. Ihr lasst die Maschine unter einer Pappel stehen und geht wie zwei Leute, die baden waren. Ein Drucker in Dresden gibt euch zwei Fahrkarten und eine Kanne Kaffee.
> In der Nacht zum Sonntag geht ihr bei Zinnwald über die Grenze. Hinter euch läuten sie überall die Glocken, für die Spiele.
-> nachwort
:leer
{dann schuld +2, nerven +1}
@ land | praga 62 66 s120 boden steht | du r leder haube
> Du bist auf dem falschen Feld gelandet, zu früh, zu weit, zu vorsichtig. Bis der Motor wieder läuft, ist es fünf. In Rangsdorf stehen jetzt alle Flugzeuge in einer Reihe und werden gezählt.
> Über den Wäldern fliegst du nach Hause, so tief, dass du die Rehe siehst. Unten am See sitzt jemand auf einem Badetuch und wartet, bis es dunkel wird.
-> nachwort
:bruch
{dann verwundet +1, schuld +2, akte +1}
@ flugplatz | bruch 60 66 s80 | menge 86 92 s80 vorn | flieger36 l nah angst | du mr verband
> Aus dem Sperrholz zieht dich der Tscheche, noch bevor der Mann mit der Liste da ist. Er redet laut auf dich ein, in seiner Sprache, und du nickst. Er setzt dich in seine eigene Maschine, auf den Boden hinter den Sitz.
> Zwischen den Zuschauern steht eine Frau mit einem Koffer und sieht nicht her. Sie macht das sehr gut.
-> nachwort
:bote
{dann schuld +1}
@ salon abend +tisch | flieger36 l nah muede | du r
> Er kommt am Freitag zurück. Sie hat den Zettel gelesen und ist nicht eingestiegen. „Sie hat gesagt, sie wartet auf jemanden, den sie kennt“, sagt er. „Und dann hat sie mir Glück gewünscht.“
:nachwort
= druck
# Was davon stimmt
> Am 30. Juli 1936 wurde der Flughafen Rangsdorf mit einem Sternflug für ausländische Sportflieger eröffnet. Vierundfünfzig Flugzeuge waren gemeldet, landen durfte man zwischen vierzehn und sechzehn Uhr. Für die Olympischen Spiele nahm man in und um Berlin viele judenfeindliche Schilder ab. Zur selben Zeit wurden die Berliner Sinti und Roma in ein Lager in Marzahn gesperrt, und bei Oranienburg bauten Häftlinge das Lager Sachsenhausen.
> Der sechste Tscheche, der Mann mit der Liste und [rosa_blieb ? diese Flucht | Frau Berger mit ihren Durchschlägen] sind erfunden.
` },
{ id: 'goering_augen', zeit: '1933-06..1935', bei: 'rlm tarn stab', wenn: 'morphium_sucht | morphium_erst', gew: 1, t: `
@ salon | goering l nah lacht | dame 60 weit | du r
> Empfang im Ministerium. Göring lacht sehr laut, schwitzt und hat Pupillen wie Stecknadeln. Das ist Morphium, du kennst das. Er sieht, dass du es kennst.
?? Wer es weiß, hat etwas in der Hand oder etwas zu fürchten. Was machst du damit?
? Ihm einen Arzt nennen, der schweigt. {goering_tuer, goering.merkt = 2, ruf_partei +1}
?> Er lacht noch lauter und schlägt dir auf die Schulter. Am nächsten Tag hält ein großer Wagen vor dem Haus des Arztes.
? Nichts. Du siehst weg. {}
?> Er sieht dir nach, bis du aus dem Saal bist. Er weiß nicht, was du gesehen hast, und das mag er nicht.
? Es Egon erzählen. {goering_tuer, egon.bez +1, akte +1}
?> Egon pfeift durch die Zähne und sagt, so etwas schreibe man nicht auf. Irgendjemand hat es trotzdem aufgeschrieben.
` },
{ id: 'ariernachweis', ort: 'Berlin', art: 'folge', zeit: '1935..1936-07', t: `
= formular
@ amt fahne +schreibtisch | beamter l kinn | du r
> Für den Ariernachweis braucht das Amt Urkunden bis zu den Großeltern. Der Beamte legt dein Soldbuch neben das Kirchenbuch. Im Soldbuch bist du 1896 geboren, im Kirchenbuch 1898. Er sieht auf. In der Zeile „Großvater mütterlicherseits“ steht ein Strich. Ein Strich könnte heißen: Jude.
?? Er wartet auf eine Erklärung. Was sagst du?
? Zum Geburtsjahr: „Der Junge wollte unbedingt fliegen.“ Zum Strich: nichts. {datum_entdeckt #akte, ahnen_luecke #ahnenpass, akte +1} -> ehrlich
? Zum Strich: „Ein Gutsherr. Man sprach nicht darüber.“ Das ist erfunden. {datum_entdeckt #akte, ahnen_gefaelscht ~mathilde #ahnenpass} -> luege
{wenn siege >= 5 | parteibuch}? Nichts. Du legst deinen Orden und die Mitgliedsnummer auf den Tisch. {datum_entdeckt #akte, ahnen_sauber #ahnenpass, ruf_partei +1} -> glanz
:ehrlich
> Er lächelt, zum ersten Mal. Dann zeigt er auf den Strich.
beamter: Das andere müssen wir klären.
-> ende
:luege
> Es klingt überraschend echt. Er schreibt es hinein und sagt, die Unterlagen könne man nachreichen. Bis dahin liegt das Blatt oben.
-> ende
:glanz
> Er steht auf, während er stempelt.
` },
{ id: 'scheune_reliquie', ort: 'Berlin', art: 'folge', zeit: '1935-03..1936-06', wenn: 'willi.lebt & scheune', t: `
@ scheune | doppel 60 74 s150 boden steht | herr l froh | du r
> Ein Herr vom Museum hat gehört, es gebe noch eine echte Fokker. Er will sie in einer Halle aufhängen, mit Beleuchtung. Er hat eine Urkunde und einen Fotografen dabei.
{wenn scheune_gesehen}> Den Hinweis hat er aus einem alten Dienstbuch der Gendarmerie: „Licht in Scheune, angeblich Kuh.“
?? Es ist die Fokker, die du 1918 mit Willi versteckt hast. Was sagst du ihm?
? Du zeigst sie ihm und gibst sie her. {scheune_abgegeben #urkunde, ruf_partei +2, ruf_presse +2}
?> Sie hängt jetzt an Stahlseilen, frisch gestrichen, in den falschen Farben. [scheune_halb ? Was fehlte, hat ein Bühnentischler aus Pappe ergänzt. | Es fehlt keine einzige Schraube.] Auf dem Schild steht dein Name.
? „Die Scheune ist leer. Bis auf die Ratten.“ {scheune_leer ~willi, akte +1}
?> Er sieht auf das Stroh an deinem Ärmel und schreibt etwas in sein Buch. Der Fotograf macht ein Bild von der Scheune, von außen.
` },
{ id: 'viktor_p175', ort: 'Berlin', art: 'fest', zeit: '1935-09..1936-05', wenn: 'viktor.da & viktor.bez >= 1', t: `
@ messe | viktor l nah angst | du r | kellner 56 weit
> Seit September ist der Paragraf 175 verschärft. Männern, die Männer lieben, kann jetzt ein Blick das Gefängnis bringen. Im Café in der Motzstraße hängt ein anderes Schild. Maaß' Abteilung hat Viktors Adressbuch, und auf Seite 11 steht eine Nummer, die deine ist.
?? Morgen früh fangen sie mit Seite eins an. Was tust du?
? Viktor noch in der Nacht zum Zug nach Kopenhagen bringen. {viktor_gewarnt ~viktor, viktor.bez +2, viktor.schuld +2, fort viktor, akte +1} -> zug
? Nichts. Du hoffst, dass sie nicht bis Seite 11 kommen. {viktor_haft, viktor.bez -2, p175 #adressbuch, schuld +2, akte +1, fort viktor} -> nichts
? Selbst hingehen und aussagen, er sei nur ein Kamerad aus dem Krieg. {viktor_haft, viktor.bez -1, schuld +1, fort viktor} -> aussage
:zug
@ bahnhof nacht | viktor ml +koffer mantel homburg traurig | du r
> Kopenhagen, einfache Fahrt. Er lässt alles im Atelier außer einem Bild, und das gibt er dir. [liebe_viktor ? Es zeigt einen Rücken und Licht. | Es zeigt einen Schlüssel.]
-> ende
:nichts
@ zelle | viktor 40 weit sitzt haeftling barhaupt traurig
> Achtzehn Monate Gefängnis, danach Lager. In der Zeitung stehen nur die Anfangsbuchstaben.
-> ende
:aussage
@ gericht | viktor l nah | du r
> Man dankt dir für die klare Auskunft. Viktor sitzt auf der anderen Seite des Saals und hört aufmerksam zu.
` },
{ id: 'nuernberg', ort: 'Berlin', art: 'fest', zeit: '1935-09-16..1935-11', wenn: 'ehe = dora & dora.da', t: `
@ kueche nacht +tisch | dora l nah | du r
> Nürnberg hat ein Gesetz beschlossen. Weil Dora Jüdin ist, heißt eure Ehe jetzt Mischehe. Der Vorgesetzte rät dir unter vier Augen und sehr freundlich zu einer sauberen Lösung. Er meint die Scheidung.
dora: Du musst mir nichts versprechen. Du musst es nur wissen, bevor du heimkommst.
?? Solange ihr verheiratet seid, ist sie ein wenig geschützt. Was tust du?
? Verheiratet bleiben, auch wenn es dich die Stelle kostet. {nuernberg #familienbuch, dora.bez +2, akte +1, ruf_partei -2}
?> Die Stelle behältst du, vorerst. Die Beförderung nicht. „Dann müssen wir wohl zusammen alt werden“, sagt Dora.
? Dich scheiden lassen, „nur auf dem Papier“. {scheidung_dora #urteil, ehe = keine, dora.bez -3, schuld +2, ruf_partei +1}
?> Das Gericht braucht neun Minuten. Dora packt zwei Koffer. „Nur auf dem Papier“, sagst du an der Tür noch einmal, und sie nickt höflich.
` },
{ id: 'dora_beruf', ort: 'Berlin', zeit: '1933-04..1934', wenn: 'dora.da', t: `
@ stube +schreibtisch | dora ml seite muede
> Dora darf nicht mehr schreiben. Das neue Schriftleitergesetz verbietet es Juden. Sie sitzt an der Schreibmaschine und tippt den Wetterbericht ab, jeden Tag, damit die Finger es nicht verlernen.
?? Du siehst ihr eine Weile zu. Was schlägst du ihr vor?
? „Schreib weiter. Wir geben es unter meinem Namen ab.“ {dora.bez +2, ruf_presse +1, wissen +1}
?> Du lieferst zwei Spalten im Monat ab. Der Redakteur lobt deinen neuen Stil.
? „Geh ins Ausland, solange sie dich lassen.“ {dora.bez +1}
?> „Und wer schreibt dann den Wetterbericht?“, sagt sie. Am Abend liegt der Atlas aufgeschlagen auf dem Tisch.
` },
{ id: 'jonas_schild', art: 'fest', zeit: '1933-04-01', bei: 'berlin', wenn: 'jonas.lebt & jonas.kennt', t: `
@ strasse | sa l verschraenkt | jonas ml arzt | sa mr verschraenkt | du r mantel
> Vor Jonas' Praxis stehen zwei SA-Männer mit einem Schild: „Meidet jüdische Ärzte!“ Er hat sich das Eiserne Kreuz angesteckt und steht im weißen Kittel daneben.
?? Er hat dich gesehen. Die beiden mit dem Schild auch. Was tust du?
? Hineingehen und dir den Rachen ansehen lassen. {jonas.bez +2, akte +1}
?> Einer der beiden schreibt deinen Namen auf. Jonas sieht dir lange in den Hals und sagt sehr ernst: „Kerngesund.“
? Von der anderen Straßenseite grüßen. {jonas.bez -1}
?> Er hebt die Hand ein wenig, nur bis zum Gürtel, damit es keiner sieht.
? Weitergehen und ihn am Abend anrufen. {}
?> Am Abend ist die Leitung besetzt. Viele haben ihn heute gesehen und rufen lieber an.
` },
{ id: 'startverbot', zeit: '1933-06..1936-07', bei: 'dfs gesch', wenn: 'segel >= 1', t: `
@ huegel | segler 62 74 s120 boden steht | schueler l angst haube | sa ml zeigt | du r
> Ein Schüler steht am Start und ist nicht mehr auf der Liste.
sa: Seine Großmutter ist Jüdin.
> Der Junge hat schon die Haube auf. Alle warten auf dein Zeichen.
?? Du bist der Lehrer. Was tust du?
? Ihn starten lassen. {schueler_verteidigt, akte +1, ruf_grund +1} -> flug
? Ihm die Haube abnehmen. {schuld +1}
?> Er faltet sie zusammen und bedankt sich. Du hast nichts getan, wofür man sich bedanken könnte.
-> ende
:flug
> Er bleibt fünf Stunden oben. Alle stehen unten und sehen hinauf, auch der Neue.
` },
{ id: 'pahl_wieder', ort: 'Göttingen', art: 'fest', zeit: '1934-02..1936-06', wenn: '(pahl_still | pahl_filmweg | zirkus_schild) & held = hannes & !bei.haft & !bei.fern & !bei.ausland', t: `
{wenn zirkus_schild}-> lebt
@ kino | brite 68 30 s120 g30 r-14 kaputt | pahlin l traurig | du r
{wenn pahl_still}> Im Vorprogramm läuft jetzt oft „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg, neu geschnitten. Sie haben Marschmusik darunter gelegt und Motorenlärm. Du siehst es in Göttingen, weil dein Zug erst um zehn geht.
{wenn pahl_still}> Und da fällt er wieder, die Maschine mit den englischen Kreisen. Jetzt hört man sie sogar.
{wenn pahl_still}> In der Reihe vor dir steht eine Frau auf. Sie trägt eine Brosche in Form eines Propellers. Sie sieht nicht auf die Leinwand, sie sieht dich an.
{wenn pahl_filmweg}> In Göttingen läuft im Vorprogramm „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg. Du siehst es, weil dein Zug erst um zehn geht. Pahl ist kurz im Bild, auf dem Bahnsteig, und lacht. Den Rest gibt es nicht, dafür hast du gesorgt.
{wenn pahl_filmweg}> In der Reihe vor dir steht eine Frau auf. Sie trägt eine Brosche in Form eines Propellers. Sie hat dich im Bild daneben erkannt.
pahlin: Sie sind doch der andere. Der neben meinem Bruder auf dem Bahnsteig steht. Man hat uns geschrieben, er sei im Luftkampf gefallen. Stimmt das?
? „Nein. Es war unsere eigene Flak. Es war ein Irrtum.“ {pahl_schwester, nerven -1, akte +1}
?> [pahl_still ? „Und das eben?“, fragt sie. Du sagst, das sei er. Sie setzt sich wieder und bleibt für die nächste Vorstellung, und für die übernächste. | „Ein Irrtum“, sagt sie. Sie sagt es noch ein paar Mal, um zu hören, wie es klingt.] Dein Zug fährt ohne dich.
? „Ja. Er hat nichts gemerkt.“ {pahl_schwester, schuld +1}
?> „Danke“, sagt sie. „Das hat der Pfarrer auch gesagt.“ Sie sieht dir an, dass es nicht stimmt, und gibt dir trotzdem die Hand.
-> ende
:lebt
@ kino | brite 68 30 s120 g20 r-14 | pahl34 l lacht | du r
> Leutnant Pahl hat in Göttingen ein Kino. Du findest es, weil dein Zug erst um zehn geht und draußen sein Name leuchtet. Im Vorprogramm läuft jetzt oft „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg, mit Marschmusik darunter.
pahl34: Ich sterbe jeden Abend um acht. Sonntags zweimal.
> Ihr seht es euch zusammen an. Er macht das entsetzte Gesicht noch einmal, im Dunkeln, genau im selben Moment wie auf der Leinwand.
pahl34 (ernst): Aus Berlin wollen sie, dass ich vor dem Film ein paar Worte sage. Als Frontkämpfer. Wie schön es war. Was sagst du denn, wenn dich einer fragt?
? „Dass meine Stiefel nass waren.“ {nerven -1, pahl_kino}
?> Er lacht. Am nächsten Abend stellt er sich vor die Leinwand und sagt: „Guten Abend. Meine Stiefel waren nass.“ Dann geht das Licht aus. Beschwert hat sich keiner, sie haben gedacht, das gehöre zum Film.
? „Sag ihnen, was sie hören wollen. Du hast ein Kino zu verlieren.“ {pahl_kino, schuld +1}
?> Er macht es, zweihundert Abende lang. Er sagt, mit der Zeit wisse er nicht mehr, was davon gespielt gewesen sei.
` },
{ id: 'zeuge_41', ort: 'Berlin', art: 'fest', zeit: '1935-04..1936-05', wenn: 'april_zeuge & !bei.haft & !bei.fern & !bei.ausland', t: `
@ buero +schreibtisch | herr ml barhaupt +buch | du r barhaupt
> Ein Herr von einem Verlag macht ein Jugendbuch über Richthofen. Achtzig Luftsiege, eine Seite für jeden. Vor ihm liegt ein altes Formular vom 13. April 1917. Unten links steht dein Name.
herr: Nummer einundvierzig. Sie waren der Zeuge! Wie war das, so ein Ringen Mann gegen Mann?
? „Sechs Fotografen ohne Begleitschutz. Es hat fünf Minuten gedauert.“ {wissen +1, nerven -1, ruf_partei -1}
?> Er schreibt es auf, liest es noch einmal und streicht es durch. Im Buch steht später: „ein heißer Kampf gegen sechs“. Das stimmt sogar, wenn man nicht nachfragt.
? „Schreiben Sie, was Sie brauchen. Unterschrieben habe ich ja schon.“ {ruf_presse +1, nerven +1}
?> Im Buch kämpft ihr zwanzig Minuten lang. Es gibt auch ein Bild dazu, in Farbe. Du bist das kleine Flugzeug rechts oben, das nichts tut.
{wenn april_falsch}? „Ich habe es gar nicht gesehen. Ich hatte zu tun.“ {nerven -2, ruf_truppe +1}
?> Er lacht und legt den Stift hin. „Wissen Sie, wie viele mir das schon gesagt haben?“ Dann nimmt er den Stift wieder auf und schreibt weiter.
` },
{ id: 'plakat', ort: 'Berlin', art: 'fest', zeit: '1935-03..1936-07', wenn: 'siege >= 5', t: `
@ klasse | pimpf l | pimpf ml | herr m weit barhaupt | du r
> Die alte Siegesliste hängt jetzt in den Schulen, frisch gedruckt. Dein Name steht darauf, daneben ein Gesicht, das dir ähnlich sieht, nur ohne die Müdigkeit.
?? Eine Schule hat dich eingeladen, zweihundert Jungen warten in der Aula. Was erzählst du ihnen?
? Was sie hören wollen. {stauffel_plakat, ruf_presse +2, ruf_partei +2}
?> Sie klatschen, dass die Fenster zittern. Nach der Stunde melden sich elf Jungen zum Segelfliegen. Danach kommt die Luftwaffe, das wissen alle.
? Wie es war. {stauffel_plakat, akte +1, ruf_truppe +1} -> wahr
-> ende
:wahr
@ klasse | pimpf ml nah angst | du r
> Ein Junge fragt, ob es wehtut, wenn man brennt. Der Lehrer bedankt sich und öffnet das Fenster.
` },
{ id: 'kommunist_otto', art: 'still', zeit: '1933-03..1934', chance: .3, wenn: 'otto.lebt & wahr.otto = kommunisten', dann: 'fort otto' },
{ id: 'ausbuergerung', art: 'fest', zeit: '1935-03..1936-07', bei: 'exil', held: 'alle', t: `
= zeitung
@ stube | du ml nah +zeitung
> Im Reichsanzeiger steht eine Liste, alphabetisch, mit Geburtsort. Dreizehn Zeilen vor dem Ende: Wieland. Sie haben dir die Staatsbürgerschaft genommen. Von heute an bist du von nirgendwo.
?? Was machst du mit der Zeitung?
? Die Seite ausschneiden und einrahmen. Du bist in guter Gesellschaft. {ausgebuergert #zeitung, ruf_grund +1}
?> Ein paar Zeilen über dir steht ein Dichter, den du nie zu Ende gelesen hast. Jetzt kaufst du dir ein Buch von ihm.
? Alle Namen lesen und nachsehen, wen du kennst. {ausgebuergert #zeitung, wissen +1}
?> Du kennst fünf davon. Einem schreibst du eine Karte: „Guten Tag, Landsmann.“
` },
{ id: 'juni30_zelle', art: 'fest', zeit: '1934-07-01', bei: 'haft', held: 'alle', wenn: 'stn = haft & held != lene', t: `
@ zelle nacht | sa l angst | du r
> In der Nacht bringen sie neue Häftlinge, und sie tragen braune Hemden. Hitler lässt die Führer seiner eigenen Schlägertruppe erschießen. Einer von ihnen kommt in deine Zelle. Er war dabei, als sie im letzten Sommer Leute von der Straße geholt haben. Jetzt fragt er dich, was hier mit einem gemacht wird.
?? Unten im Hof läuft schon ein Motor. Was antwortest du?
? Die Wahrheit. Er soll nicht unvorbereitet sein. {wissen +1, nerven +1}
? „Das weißt du doch.“ {ruf_grund +1}
? Nichts. Du rückst auf der Pritsche ein Stück zur Seite. {nerven +1}
> Um vier holen sie ihn. Seine Mütze bleibt liegen, und am Morgen nimmt sie jemand mit, ohne dich anzusehen.
` },
{ id: 'appell', zeit: '1934-06..1943-06', bei: 'haft', wenn: '!bei.england & !bei.osten & !bei.frankreich', held: 'alle', oft: 2, t: `
@ lager schnee | haeftling 16 weit | haeftling 28 weit muede | haeftling 40 weit | haeftling 52 weit zu | ss r nah
> [war.appell >= 2 ? Heute zählen sie viermal, weil einer fehlt. Er fehlt nicht. Er liegt in der dritten Reihe [monat <= 3 | monat >= 11 ? im Schnee | auf der Erde]. | Sie zählen euch zweimal am Tag, als könntet ihr mehr werden.]
?? Es dauert schon drei Stunden, und neben dir schwankt einer. Was tust du?
? Den Nebenmann stützen, damit er steht, solange gezählt wird. {ruf_truppe +1, nerven +1}
?> Er wiegt kaum etwas. Als die Zahl stimmt, lässt du los, und er steht von allein.
? Geradeaus sehen. {nerven +1}
?> Nach vier Stunden stimmt die Zahl. Neben dir ist eine Lücke, und du hast nicht gesehen, seit wann.
? Leise mit den Lippen einen Motor nachmachen, bis jemand lächelt. {nerven -1, ruf_grund +1}
?> Zwei neben dir pressen die Lippen zusammen. Eine Minute lang sind sie woanders.
` },
{ id: 'erbe_33', zeit: '1933-03..1936-07', held: 'erben', wenn: '!bei.fern', t: `
@ treppe | sa l froh | du r
> Im Treppenhaus wird gesammelt, für den Winter, für das Volk, für irgendetwas. Ein Mann in SA-Uniform hält dir die Büchse hin und schreibt auf, wer nichts gibt.
sa (froh): Der Hannes Wieland, der hätte das verstanden.
?? Er klappert mit der Büchse. Was tust du?
? Einen Groschen geben. {ruf_partei +1}
?> Er macht einen Haken hinter euren Namen und steckt dir ein Abzeichen an. Es ist aus Blech und wiegt fast nichts.
? „Der Hannes Wieland hat Ihnen einmal Geld geliehen.“ {ruf_grund +1, akte +1}
?> Er blättert in seiner Liste, wird rot und findet nichts. Dann schreibt er etwas auf, und es ist länger als euer Name.
` },
{ id: 'kalle_wieder', ort: 'Berlin', art: 'folge', zeit: '1933-10..1936-07', wenn: 'achsel_junge & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube | kalle33 l froh | kiste 50 94 s60 | du r barhaupt
> Ein junger Mann in brauner Uniform steht vor der Tür. Er heißt Karl, sagt er, und ihr kennt euch aus der Schlesischen Straße. Unter dem Arm hat er eine Zigarrenkiste.
> Sie liegen noch alle darin, nach Rang sortiert, jeder in seinem Fach. Deine auch. Er hat sie jedes Jahr mit Backpulver geputzt.
kalle33: Flieger hab ich nie wieder einen gekriegt. Und jetzt dürfen Sie die ja bald wieder tragen. Da hab ich gedacht, ich bring sie zurück.
> Er sagt es stolz, wie einer, der einen gefundenen Geldbeutel abgibt. Er wartet darauf, dass du dich freust.
?? Er legt dir die beiden Achselstücke auf den Tisch. Was sagst du?
? „Behalt sie, Kalle. Sie sind bei dir gut aufgehoben.“ {nerven -1}
?> Er sieht enttäuscht aus, und dann wieder zehn Jahre alt. An der Tür dreht er sich um. „Die Rübe“, sagt er, „die hab ich damals allein gegessen. Das wollt ich Ihnen immer sagen.“
? Du nimmst sie und dankst ihm. {ruf_partei +1, nerven +1}
?> Sie sind blanker als an dem Tag, an dem du sie bekommen hast. Du legst sie in die Schublade, ganz nach hinten, und hörst sie dort noch eine Weile.
? „Wo sind die anderen elf Leutnants jetzt?“ {wissen +1, akte +1}
?> Er denkt nach. Dann zählt er sie auf, einen nach dem anderen: Bankangestellter, tot, Standartenführer, Oranienburg. Beim letzten Wort merkt er, was er gesagt hat, und klappt die Kiste zu.
` },
{ id: 'gassl35', ort: 'München', art: 'folge', zeit: '1934-04..1937-12', wenn: 'odeonsplatz & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Die Gasse
@ strasse fahne | posten35 24 weit | posten35 38 weit | dame 58 weit hinten | du r nah mantel
> Du hast einen Tag in München zu tun. An der Feldherrnhalle hängt jetzt eine Tafel für die Putschisten von 1923, mit sechzehn Namen. Zwei Posten der SS stehen davor, und wer vorbeigeht, muss den rechten Arm heben.
> Kurz davor geht links die schmale Gasse ab. Du kennst sie. Heute gehen dort auffällig viele Leute hindurch, die es eilig haben. Die Münchner nennen sie das Drückebergergassl.
{wenn odeon_junge}@ strasse fahne | toni35 l nah | posten35 30 weit | du r mantel
{wenn odeon_junge}> Dann siehst du den linken Posten an. Er ist zweiundzwanzig. Er hält den linken Arm ein wenig steif, und er sieht geradeaus, so wie man es ihnen beibringt. Es ist Toni.
{wenn odeon_junge}> Einmal bewegt er die Augen. Er hat dich auch erkannt.
?? Hinter dir warten Leute. Welchen Weg nimmst du?
? Geradeaus, mit erhobenem Arm. {schuld +1, ruf_partei +1} -> tafel
? Links durch die Gasse. {ruf_grund +1} -> links
? Geradeaus, die Hände in den Taschen. {akte +2, ruf_grund +1} -> taschen
:tafel
> Es ist nur ein Arm. Er wiegt vier Kilo, hat dir einmal ein Arzt gesagt. [odeon_junge ? Toni sieht geradeaus. Sein Mund wird schmal, als hättest du ihn enttäuscht oder als hätte er gehofft, dass du es nicht tust. | Auf der Tafel suchst du vier Namen, die von den Polizisten. Sie stehen nicht darauf.]
-> ende
:links
{wenn odeon_polizist}@ strasse | huber35 l nah | du r nah mantel
{wenn odeon_polizist}> Am anderen Ende der Gasse steht ein Polizist mit einem Notizbuch. Er schreibt auf, wer hier zu oft geht. Er sieht dich an, dann deinen Schal, dann wieder dich.
{wenn odeon_polizist}huber35: Huber, Alois. Sie haben damals gesagt, ich bin nicht tot.
{wenn odeon_polizist}> Er klappt das Notizbuch zu. Der Bleistift war sowieso stumpf, sagt er. Er ist seit zwölf Jahren jeden Tag hier. Vier von seinen Leuten sind auf dem Platz geblieben, und über die darf man nicht mehr reden.
{wenn !odeon_polizist}{dann akte +1}
{wenn !odeon_polizist}@ strasse | polizist l nah | du r nah mantel
{wenn !odeon_polizist}> Am anderen Ende der Gasse steht ein Polizist mit einem Notizbuch. Er fragt nach deinem Namen und schreibt ihn auf. Du hättest es wohl eilig, sagt er. Heute hätten es alle eilig.
-> ende
:taschen
{wenn odeon_junge}> Der rechte Posten macht einen Schritt auf dich zu. Der linke sagt etwas, leise, ohne den Kopf zu bewegen. Der rechte bleibt stehen.
{wenn odeon_junge}> Du gehst weiter. Zwölf Jahre, denkst du. Dafür hat er zwölf Jahre lang eine Schuld aufgehoben, und jetzt hat er sie für eine Handbreit Hosentasche ausgegeben.
{wenn !odeon_junge}> Der rechte Posten macht einen Schritt auf dich zu und fragt, ob du krank bist. Ja, sagst du, am Arm, seit dem Krieg. Er lässt sich den Ausweis zeigen und liest ihn sehr langsam.
` },
] });
})();

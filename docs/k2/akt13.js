(() => {
'use strict';
/* Epilog: Der Fragebogen, 1945–1955. Zeitraffer-Fassung.
   Die Szenen bogen_* sind Fragen aus dem Leben: wahr, gelogen oder leer. Eine Lüge hält, solange kein Zeuge lebt und kein Beleg auftaucht. */
const LUEGE = f => `
:luege
{dann luegen +1}
{wenn ${f}.zeuge}-> zeuge
{wenn ${f}.beleg}-> beleg
> Der Vorsitzende hakt ab. Es war nie jemand da, der es besser weiß. Außer dir.
-> ende
:zeuge
{dann ertappt +1}
> „Dazu haben wir eine Aussage“, sagt der Beisitzer und nennt einen Namen, den du kennst. Er liest nicht vor. Er schiebt dir das Blatt hin.
-> ende
:beleg
{dann ertappt +1}
> Aus dem Umschlag fällt etwas auf den Tisch. Alle sehen es an. Du auch.
-> ende
:leer
> Du lässt die Zeile frei. Der Vorsitzende wartet, dann malt er ein kleines Fragezeichen an den Rand.
`;
K2.akt({ nr: 13, titel: 'Der Fragebogen', zeit: '1945-06..1955', frage: 'Bemerkungen',
fakten: {
  kolbe_genannt: 'Du hast der jugoslawischen Militärmission gesagt, wo Kolbe wohnt.', kolbe_verschwiegen: 'Du hast der jugoslawischen Militärmission nicht gesagt, wer den Mann mit dem Foto kennt.', apfel_gemeldet: 'Du hast dich 1946 als Zeuge für Kleinenholte gemeldet, obwohl niemand wusste, dass du dort warst.', apfel_vorbei: 'Du bist 1946 an dem Aushang vorbeigegangen, der nach Zeugen für Kleinenholte gesucht hat.', apfel_einer: 'Du hast vor dem Militärgericht in Dachau nur Bökamp genannt.', apfel_alle: 'Du hast vor dem Militärgericht in Dachau jeden genannt, der unter dem Apfelbaum stand.', apfel_keiner: 'Du hast vor dem Militärgericht in Dachau gesagt, du hättest niemanden erkannt.', apfel_grete: 'Leo Hegemann weiß von dir, wer Grete Hülsmann war.', apfel_schweigt: 'Du hast Leo Hegemann nicht gesagt, wer in Hamm gestorben ist.', apfel_wahr: 'Du hast Leos Mutter geschrieben, wie er gestorben ist.', apfel_luege: 'Du hast Leos Mutter geschrieben, es sei schnell gegangen.', apfel_stumm: 'Du hast Leos Mutter nie geantwortet.',
  pinto_wahr: 'Du hast Dr. Pinto geschrieben, dass du die Männer mit dem Foto selbst nach Drvar gebracht hast.', pinto_dienst: 'Du hast Dr. Pinto geschrieben, du seist nach Drvar abkommandiert gewesen.',
  husum_wahr: 'Du hast Frau Ohlsen in Husum gesagt, was auf der dritten Seite gestanden hat.', husum_leer: 'Du hast Frau Ohlsen in Husum nicht gesagt, was auf der dritten Seite gestanden hat.', priebe_geholt: 'Du hast dem alten Priebe gesagt, du hättest seinen Sohn aus dem Graben geholt.', priebe_gegangen: 'Du hast dem alten Priebe gesagt, dass sein Sohn selbst gerufen hat.', stapf_bahnhof: 'Du bist mit Ostap zum Bahnhof Zoo gegangen, zu der Frau, deren Mann er fünf Jahre lang geheißen hat.', stapf_fort: 'Du hast Ostap Geld gegeben, damit er nicht am Bahnhof steht.', stapf_brief: 'Du hast Frau Stapf geschrieben, dass in der Liste ein Fehler steht.',
  kurt_buerge: 'Kurt Lang hat mit den zweihundert Pfund für seinen Vater für einen Fünfzehnjährigen gebürgt.', kurt_stein: 'Kurt Lang hat seinem Vater in Weißensee einen Stein gesetzt. Ein Datum fehlt.', kurt_behalten: 'Kurt Lang hat das Geld für die Bürgschaft behalten und ist Bauer geworden.',
  erwin_gefragt: 'Du hast den Posten vom Vercors gefragt, was am Tag danach war.', erwin_getrunken: 'Der Posten vom Vercors hat dir ein Glas Wasser gebracht, und du hast nicht weiter gefragt.', diop_zeuge: 'Du hast bezeugt, dass Sergeant Diop auf dem Vercors gekämpft hat.', diop_brief: 'Du hast Sergeant Diop erklärt, warum du nicht für ihn unterschreibst.',
  paul_wahr: 'Du hast Paul geschrieben, dass ihr ihn mit Absicht zurückgelassen habt.', paul_vergessen: 'Du hast Paul geschrieben, ihr hättet ihn im Durcheinander vergessen.', uhrmacher_name: 'Du hast die alte Quittung mit deinem richtigen Namen unterschrieben.', uhrmacher_bezahlt: 'Du hast Madame Faure drei Sack Mehl aus eigener Tasche bezahlt.', tabak_bezahlt: 'Du hast den Tabak aus Saint-Martin bezahlt.', tabak_stolz: 'Du hast dem Tabakhändler geschrieben, dass du es wieder tun würdest.',
  opitz_ja: 'Du hast Opitz gesagt, dass du ihm die Zahl auch dann genannt hättest, wenn du die zweite gekannt hättest.', opitz_nein: 'Du hast Opitz gesagt, dass du geschwiegen hättest, wenn du gewusst hättest, wie wenige zurückkommen.', opitz_warum: 'Du hast Opitz erklärt, warum du damals geschwiegen hast.', opitz_leugnet: 'Du hast Opitz gesagt, du hättest damals nichts gewusst.',
  gedeck_angst: 'Du hast Lilo gesagt, dass ihr nur eine Nacht bleiben konntet, weil du Angst hattest.', gedeck_grund: 'Du hast Lilo die Gründe aufgezählt, warum sie nur eine Nacht bleiben konnte.', gedeck_handschuh: 'Lilo trägt die Handschuhe ihrer Großmutter.',
  karam_zeuge: 'Du hast unterschrieben, was General von Brühn dir in Trent Park erzählt hat.', karam_schweig: 'Du hast nicht unterschrieben, was General von Brühn dir in Trent Park erzählt hat.', karam_eingestellt: 'Das Verfahren gegen General von Brühn wurde eingestellt.',
  minna_geflustert: 'Du hast Paul Kortmann zehn Jahre später noch einmal das eine Wort zugeflüstert.', minna_ruf: 'Du hast Paul Kortmann sein Wort quer durch einen vollen Saal zugerufen.', minna_buch: 'Paul Kortmann hat den Satz, bei dem der Vorhang fiel, in deiner Küche zu Ende gesagt.',
  ruf_fragebogen: 'Uli Maurer hat in seinen Fragebogen geschrieben, dass er übergelaufen ist, und du hast es bezeugt.', ruf_fragebogen_nein: 'Uli Maurer hat in seinen Fragebogen geschrieben, er sei gefangen genommen worden.', ruf_heinz: 'Heinz Kadur lag 1943 drüben im Graben und hat dich gehört. Er ist nicht gekommen.',
  wem_brot: 'Kolb aus Jelabuga ist Bäcker geworden. An deinem Tisch hat er sich zur Wand gedreht und Namen gesagt.', wem_mutter: 'Du hast Kolbs Mutter erzählt, dass ihr Sohn gehungert hat und dass man ihm sein Brot stahl.', wem_mutter_leicht: 'Du hast Kolbs Mutter gesagt, ihr Sohn sei an einer Lungenentzündung gestorben, warm und satt.', riedl_gesagt: 'Du hast vor zweihundert Heimkehrern gesagt, wer in Jelabuga das Brot gestohlen hat.', riedl_geschwiegen: 'Du hast Hauptmann Riedl über Kameradschaft reden lassen.',
  zahlen_richtig: 'In dem Buch über die Luftbrücke steht seit 1951 eine Fußnote von dir, mit der richtigen Zahl.', zahlen_steht: 'In dem Buch über die Luftbrücke steht eine Zahl, die du gemeldet hast und die nicht stimmt.', zahlen_dorf: 'Du hast einem Historiker den Namen des Dorfes Kowylnaja gesagt.',
  timofej_zettel: 'Im Treptower Park hast du 1949 einen Namen unter den Stein gelegt, der auf keinem Stein steht.', timofej_deckel: 'Der Kistendeckel aus dem Dezember 1941 liegt im Sockel der Blumenschale im Treptower Park.', timofej_behalten: 'Den Kistendeckel hast du behalten.',
  nello_gewusst: 'Du hast Nello gesagt, dass du es im Segler erfahren hast und trotzdem geflogen bist.', nello_befehl: 'Du hast Nello gesagt, dass es ein Befehl war. Er kannte den Satz.', nello_bild: 'Nello hat das Bild vom Gran Sasso zerschnitten. Dein Gesicht hat er dir geschenkt.', nello_tuer: 'Im Hotel auf dem Gran Sasso hängt die Tür von Zimmer 214 wieder in den Angeln.',
  geige_zurueckgeschickt: 'Du hast Kreidler den Stimmstock nach Mittenwald geschickt.', geige_hingebracht: 'Du hast Kreidler den Stimmstock selbst nach Mittenwald gebracht.', geige_neu: 'Du hast für Kreidlers Geige einen Stimmstock geschnitten, krumm und zu lang, und er hat gepasst.', geige_verloren: 'Du hast Kreidler geschrieben, dass der Stimmstock im Lager geblieben ist.',
  mond_wahr: 'Du hast Lotte aus Mannheim geschrieben, dass ihre Mutter nicht zurückkommt.', mond_zettel: 'Du hast Lotte aus Mannheim nur geschrieben, was auf dem Zettel ihrer Mutter stand.',
  posten_schein: 'Du hast für den Wachtmeister unterschrieben, der in der Rosenstraße an der Tür stand.', posten_tuer: 'Du hast aufgeschrieben, dass der Wachtmeister Rautenberg die Tür der Rosenstraße bewacht hat.', posten_beides: 'Du hast über den Wachtmeister Rautenberg beides aufgeschrieben, den Schlüssel und die Tür.',
  tueren_zuletzt: 'Auf einer Karteikarte im Jüdischen Krankenhaus steht, wer die Verschwundenen zuletzt gesehen hat: du.', tueren_hut: 'Die Tochter des Justizrats in Haifa weiß jetzt, dass ihr Vater den Hut aufhatte.', peter_zeuge: 'Du hast Peter Marcus bezeugt, dass er zwei Jahre lang verborgen gelebt hat.',
  mitja_wieder: 'Du hast den Rotarmisten von Cholm in Berlin wiedergesehen.',
  zucker_gesagt: 'Du hast einer Frau aus Leningrad gesagt, dass du am 8. September 1941 über ihrer Stadt warst.', zucker_weg: 'Du hast einer Frau aus Leningrad gesagt, du seist im Osten gewesen.', lettau_zahl: 'In Lettaus Buch steht eine Fußnote mit deiner Frage.', hoffer_gast: 'Hoffer, der Leutnant mit dem Brot, hat nach zwölf Jahren Gefangenschaft bei dir gewohnt.',
  pjotr_bleibt: 'Pjotr hat sich 1946 bei euch vor der Rückführung versteckt.', pjotr_fort: 'Pjotr ist 1946 mit dem Zug in die Sowjetunion zurückgefahren, mit deinen Handschuhen.', liste_gesagt: 'Du hast der Mutter von Werner Fromm gesagt, dass er nicht wiederkommt.', rauch_rand: 'In einigen Exemplaren von Skorzenys Erinnerungen steht am Rand, wie es war.',
  harmonika_aelter: 'In der Dorfkirche von Britz haben sie auf eine Melodie zwei Texte gesungen, und du hast es dem Mann davor erklärt.', harmonika_zugedeckt: 'In der Dorfkirche von Britz hast du Achim noch einmal versteckt, ohne es zu wollen.', harmonika_selbst: 'Achim hat in der Dorfkirche von Britz selbst geantwortet, was er da singt.', nadel_gesagt: 'Du hast Arnold erzählt, was Kessenich über den Zug aus Breslau gesagt hat.', nadel_wetter: 'Du hast Arnold gesagt, in Zimmer 7 sei es nur um das Wetter gegangen.', nadel_koblenz: 'Du bist mit Arnold nach Koblenz gefahren, und er hat Kessenich gefragt.', nadel_bleibt: 'Du hast Arnold geraten, nicht zu Kessenich zu fahren. Er ist allein gefahren.',
  telefon_punkt: 'Mückenhaupt hat von deiner Küche aus die Eltern der anderen angerufen.', telefon_still: 'Du hast Mückenhaupt geraten, die Eltern der anderen nicht anzurufen.', telefon_mutter: 'Du hast der Mutter von Mückenhaupt erzählt, dass er auf ihrem Telefonbuch saß.', telefon_wahr: 'Du hast der Mutter von Mückenhaupt gesagt, dass es zu wenig war und dass du es gewusst hast.', polczyk_papier: 'Du hast Polczyk ein Papier geschrieben, damit er in Schottland bleiben darf.', polczyk_bruder: 'Der Bruder von Polczyk war bei dir, in englischer Uniform.',
  halina_feuer: 'Halinas Feuerzeug liegt bei dir.', karte_gelesen: 'Der Navigator, der Lenes Haus kannte, hat bei ihr in der Küche gesessen.',
  klopse: 'Lorenz hat dir das Rezept für Königsberger Klopse gesetzt. Kapern erst zum Schluss.',
  hanna_wahr: 'Du hast Hanna Liebrecht erzählt, wie ihr Vater am 10. November 1938 aus deinem Wagen gestiegen ist.', hanna_schuld: 'Du hast Hanna Liebrecht gesagt, dass du in jener Nacht hättest Gas geben können.', fahrgeld_stimmt: 'Hanna Liebrecht hat dir nach neun Jahren die zwei Mark gebracht, die ihre Großmutter dir zu wenig gegeben hatte.', fahrgeld_zurueck: 'Hanna Liebrecht wollte dir nach neun Jahren zwei Mark nachzahlen. Du hast sie nicht genommen.', loeffel_wolff: 'Du hast Hanna Liebrecht den Löffel der Familie Wolff gegeben.',
  mahnung_zurueck: 'Du hast ein Buch aus Madrid nach achtzehn Jahren zurückgegeben, samt der Kugel.', mahnung_wartet: 'Du hast ein Buch aus Madrid, das du erst zurückgibst, wenn Franco weg ist.', mahnung_seite: 'In deinem Regal steht ein Kant mit einer Kugel darin.',
  rheindorf: 'Auf deinem Fensterbrett steht eine Brandbombe aus Guernica, die nicht gebrannt hat.', nummern: 'In deiner Schublade liegt die Nummer, mit der Ruth 1939 nach England gefahren ist.',
  nanni_zeuge54: 'Du hast 1954 beim Entschädigungsamt für Nanni ausgesagt, was in Marzahn geschah.', nanni_eis54: 'Du hast 1954 im Entschädigungsamt den Sachverständigen gefragt, ob ihm 1936 sein Eis geschmeckt hat.', nanni_stumm54: 'Du hast 1954 im Entschädigungsamt nichts gesagt.',
  wachbuch_ganz50: 'Du hast 1950 das Wachbuch vor Gericht gelegt, ganz, mit Willis Namen darin.', willi_aussage50: 'Willi hat 1950 vor Gericht gesagt, dass er an der Tür stand.', wachbuch_seiten50: 'Du hast 1950 elf Seiten aus dem Wachbuch getrennt, bevor du es abgegeben hast.',
  colley_wieder: 'Nach dem Krieg saß vor der Kammer ein englischer Major, den du im April 1917 nach Hause gewinkt hattest.',
  sow_name: 'Du hast im Lager im Osten einen Kameraden verraten.',
  persilschein: 'Du hast jemandem einen Persilschein geschrieben.', persil_nein: 'Du hast einen Persilschein verweigert.', itziar_antwort: 'Du hast der Lehrerin aus Guernica geantwortet.', luftbruecke: 'Du hast 1948 für Berlin Kohlen geflogen.', prozess: 'Du hast als Zeuge ausgesagt.', erzaehlt: 'Du hast deinem Kind alles erzählt.',
  dora_wieder: 'Du hast Dora wiedergesehen.', jonas_wieder: 'Du hast Jonas wiedergesehen.', harlow_wieder: 'Du hast Harlow wiedergesehen.', bemerkung: 'Du hast unter „Bemerkungen“ etwas geschrieben.', leer_abgegeben: 'Du hast „Bemerkungen“ leer gelassen.',
  wielun_gesagt: 'Du hast vor der Kammer den Namen Wieluń buchstabiert.', wielun_weg: 'Du hast vor der Kammer gesagt, man könne Wieluń weglassen.', roske_heft: 'Bei dir liegt Roskes Heft: alles, was er nach hinten gesehen hat.', harms_aussage: 'Du hast mit Harms beschworen, dass über Rotterdam rote Leuchtkugeln standen.',
  arkwright_brief: 'Du hast Tom Arkwrights Mutter geschrieben, wie er gestorben ist.', schirm46: 'Fred aus Moabit hat den Regenschirm seines Vaters wieder.', niemand_brief: 'Aus Kreta kam 1946 ein Paket für den Mann, der Niemand heißt.', fingerhut45: 'Du hast den Fingerhut, mit dem Anders seinen Motor stottern ließ.', helga_name: 'Das Mädchen Helga hat ihren richtigen Namen wieder.',
},
stationen: {
spr: { n: 'Spruchkammer', zeit: '1946-03..1955', ort: 'Berlin', bei: 'bogen gericht', tuer: 'Nach Hause und den Fragebogen ausfüllen.', ruf: '131 Fragen: Wer waren Sie, was haben Sie getan? Danach urteilt eine Kammer aus Nachbarn.', zuege: 3, t: `
= druck
@ amt +schreibtisch | beamter ml barhaupt | herr 44 weit | du r
# Fragebogen. 131 Fragen. Zutreffendes ist auszufüllen, Unzutreffendes ist zu streichen. Falsche Angaben sind strafbar.
> [held = hannes ? Sechs Seiten, dünnes Papier. Vor dir hat jemand seinen Ellbogen in Tinte gelegt. Du drehst den Bogen um und fängst mit der letzten Frage an. | Der Fragebogen ist auf seinen Namen ausgestellt. Man hat vergessen, dass er tot ist. Du füllst ihn trotzdem aus.]` },
sow: { n: 'Lager im Osten', zeit: '1945-07..1949-09', ort: 'Workuta', bei: 'haft osten', tuer: 'Sich bei den Russen melden, wie es verlangt wird.', ruf: 'Wegen der Papiere. Es dauert fünf Minuten, steht auf dem Anschlag.', zuege: 2, dann: 'nerven +2', weiter: 'spaeth', t: `
= maschine
@ schnee | rotarmist r fern | du ml
> Aus den fünf Minuten werden vier Winter. Hinter der Kommandantur stand ein Lastwagen, und hinter dem Lastwagen ein Zug, und der Zug ist drei Wochen lang nach Norden gefahren.
> Holz, wieder Holz. Der Fragebogen hier hat nur eine Frage, und sie wird nachts gestellt, von einem Mann, der sehr müde ist. Er will wissen, wer du warst.`, weg: `
@ lager schnee | rotarmist l +brief | du r
> Im September 1949 liest einer in der Tür der Baracke Namen vor. Er liest sie falsch, und beim dritten Mal verstehst du, dass es deiner ist. Die anderen sehen dich an. Du siehst auf ihre Schuhe.
rotarmist: Domoi. Nach Hause.
?? Darfst du das glauben?` },
spaeth: { n: 'Spät heimgekehrt', zeit: '1949-10..1955', ort: 'Berlin', bei: 'bogen gericht berlin', tuer: 'In den Zug steigen.', ruf: 'Drei Wochen nach Westen, in einem Güterwagen mit offener Tür. Auf der Hinfahrt war sie zu.', zuege: 3, t: `
= maschine
@ bahnhof | frau l mantel +brief | frau 30 weit mantel | du mr muede mantel
> Auf dem Bahnsteig in Frankfurt an der Oder stehen Frauen und halten Fotos hoch. Sie fragen jeden, der aussteigt, ob er diesen einen gesehen hat. Du sagst vierzigmal Nein.
> In Berlin bekommst du eine Jacke, fünfzig Mark und einen Fragebogen, 131 Fragen: Wer waren Sie, was haben Sie getan? Die anderen haben ihn vor drei Jahren ausgefüllt und reden schon nicht mehr davon. Für dich holt die Kammer den Stempel noch einmal aus der Schublade.` },
engl: { n: 'Bleibt in England', zeit: '1946..1955', ort: 'Kent', bei: 'england bogen', tuer: 'Nach England gehen.', ruf: 'Hopfen, Regen und ein Zimmer über dem Pub. Dort kennt dich niemand, und der Krieg ist gewonnen.', zuege: 2, t: `
= maschine
@ stube +tisch | polizist l tellerhelm froh reicht +brief | du r
> Hopfenernte, ein Zimmer über dem Pub. Der Konstabler bringt den Fragebogen aus Deutschland persönlich vorbei und fragt, ob er helfen kann, er habe Erfahrung mit Formularen. Verhandelt wird darüber in Deutschland. Du fährst hin, mit dem Schiff und zwei Zügen, öfter, als du wolltest.` },
usa: { n: 'Neue Welt', zeit: '1946..1955', ort: 'Dayton, Ohio', bei: 'ausland bogen', tuer: 'Nach Amerika.', ruf: 'Dort nehmen sie Leute aus Deutschland, manche wegen ihres Wissens. Es ist sehr weit weg, und das ist der Vorteil.', zuege: 2, t: `
= maschine
@ strasse | auto 50 88 s130 | ami l schieber | du r
> [motor >= 4 | kunst >= 4 ? Ein Schreibtisch, eine Klimaanlage, eine Baracke voller deutscher Zeichnungen. An deinem Namen auf der Liste steckte eine Büroklammer. Das hieß: brauchbar, nicht weiter fragen. | Eine Tankstelle an der Route 40. [held = lene ? Du spürst jeden Lastwagen in den Sohlen, bevor er um die Kurve kommt. | Du hörst jeden Motor, bevor er um die Kurve kommt.]] Für die Papiere fehlt noch ein Fragebogen, und verhandelt wird darüber in Berlin. Du fährst hin, öfter, als du wolltest.` },
sued46: { n: 'Südamerika', zeit: '1946-06..1955', ort: 'Córdoba, Argentinien', bei: 'ausland bogen', tuer: 'Über Genua nach Argentinien.', ruf: 'Falscher Pass, echtes Schiff. Auf dem Deck stehen lauter Leute, die nicht sagen, wovor sie fortgehen.', zuege: 2, dann: 'schuld +1', t: `
= maschine
@ fabrik | herr l froh barhaupt | herr ml | du r
> Im Flugzeugwerk von Córdoba sprechen alle Deutsch, und am Sonntag gibt es Kuchen. An der Wand der Kantine ist ein hellerer Fleck, wo zwei Wochen lang Hitlers Bild hing. Im Konsulat liegt ein Fragebogen, falls du je zurückwillst. Verhandelt wird darüber in Berlin. Du willst nicht. Aber du fährst.` },
ddr: { n: 'Der andere Staat', zeit: '1945-09..1955', ort: 'Berlin-Johannisthal', bei: 'berlin bogen', tuer: 'Nach Johannisthal, das jetzt den Russen gehört.', ruf: 'Der alte Flugplatz liegt im Osten der Stadt. Man verspricht euch dort ein neues, besseres Deutschland.', zuege: 2, t: `
= maschine
@ halle | kiste 54 88 s110 | kiste 70 90 s100 | arbeiter l | du r
> Die Halle steht noch. Man baut Kühlschränke darin. [willi.lebt & willi.weg = rot ? Willi hat ein Büro mit Telefon und sagt, vor dem Bogen müsstest du keine Angst haben. Dann schließt er die Tür. | Auch hier gibt es einen Fragebogen. Die Fragen sind dieselben, nur die richtigen Antworten sind andere.]` },
bruecke: { n: 'Luftbrücke Berlin', zeit: '1948-06-24..1949-10', ort: 'Berlin-Tempelhof', bei: 'berlin bogen', tuer: 'Nach Berlin-West, Trümmer räumen.', ruf: 'Kein Amt, kein Flugzeug, nur Steine. Drei Jahre später werden dort wieder Motoren zu hören sein.', zuege: 2, dann: 'luftbruecke', t: `
= maschine
@ flugplatz | c47 60 32 s130 g-24 | arbeiter ml | ami l schiff | du r
> Die Sowjets haben Westberlin gesperrt, jetzt kommt alles durch die Luft. Alle drei Minuten ein Flugzeug mit Kohle, Mehl, Trockenkartoffeln. Deutsche dürfen nicht fliegen, also lädst du aus und [held = lene ? siehst ihnen beim Reden zu | hörst zu]. Einer der Piloten war 1943 schon einmal hier, sagt er, aber nur kurz. Für den Ausweis brauchst du den Bogen.` },
zeuge: { n: 'Zeuge der Anklage', zeit: '1945-11..1955', ort: 'Nürnberg', bei: 'bogen gericht', tuer: 'Nach Nürnberg gehen und aussagen.', ruf: 'Die Sieger stellen die Verantwortlichen vor Gericht. Du hast manches gesehen und kannst es bezeugen.', wenn: 'wissen >= 3 | ruf_grund >= 2 | held != hannes', zuege: 3, dann: 'prozess', t: `
= maschine
@ gericht | dame l +buch | herr ml ohr barhaupt | du r
> Saal 600, Holz, Neonlicht, Kopfhörer. Du sagst, was du weißt, und eine Frau hinter Glas sagt es noch einmal auf Englisch. Danach gibt man dir einen Fragebogen, wie allen anderen.` },
grab: { n: 'Die Tochter antwortet', zeit: '1946..1955', ort: 'Berlin-Johannisthal', bei: 'bogen grab', tuer: '[held = hannes ? Den Bogen liegen lassen. | Zuerst auf den Friedhof gehen.]', ruf: '[held = hannes ? Du sagst niemandem mehr, wer du warst. Vielleicht schreibt es einmal jemand anders auf. | Bevor du irgendjemandem Fragen beantwortest, hast du selbst welche. An Hannes.]', wenn: 'niemand | held != hannes | nerven >= 8 | alter >= 48', zuege: 2, t: `
= maschine
{wenn niemand}@ stube nacht | koffer 40 92 s140 | frau mr +brief
{wenn !niemand & held = hannes}@ gut | du ml nah zu | frau r +brief
{wenn !niemand & held != hannes}@ friedhof | du ml +brief mantel
> [niemand ? Der Bogen kommt mit dem Vermerk „unbekannt verzogen“ zurück. Eine Angestellte im Amt nimmt ihn mit nach Hause. Sie hat eine Kiste mit deinen Papieren gefunden und fängt vorn an. | [held = hannes ? Den Bogen hast du liegen lassen, ein paar Monate lang. Dann kam eine Vorladung, denn an der Kammer kommt keiner vorbei. Jetzt sitzt du im Garten und hörst Flugzeuge, und jemand liest dir die Fragen vor, der sie zum ersten Mal hört. | Der Friedhof ist klein. Du hast den Bogen auf den Knien und fragst den Stein, was du schreiben sollst.]]` },
},
szenen: [
/* Fragen aus dem Leben */
{ id: 'bogen_datum', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'luege_datum', t: `
= druck
@ flugplatz flach | taube 60 60 s120 boden steht | hannes 20 weit
# Name, Geburtsdatum.
> [held = hannes ? In deinem Soldbuch bist du zwei Jahre älter, als du bist. So hast du dich 1914 gemeldet, und niemand hat es je berichtigt. | In seinem Soldbuch ist Hannes zwei Jahre älter, als er war. So hat er sich 1914 gemeldet, und niemand hat es je berichtigt.]
?? Welches Datum schreibst du hin?
? 14. Februar 1898. -> ende
?> Der Vorsitzende vergleicht es mit dem Soldbuch. [held = hannes ? „Dann haben Sie ja schon 1914 gelogen“, sagt er. | „Dann hat er ja schon 1914 gelogen“, sagt er.] Es ist die erste Zeile.
? 14. Februar 1896, wie im Soldbuch. -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('luege_datum')}` },
{ id: 'bogen_partei', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'parteibuch', t: `
= druck
@ buero flach +schreibtisch | herr 34 nah froh barhaupt
# Waren Sie Mitglied der NSDAP? Seit wann?
? Ja. Seit April 1933. -> ende
?> „Endlich einer“, sagt der Beisitzer. Von den vierzig vor dir war keiner dabei.
? Nein. -> luege
? „Nominell.“ -> nominell
:nominell
> „Das heißt: dem Namen nach“, sagt der Beisitzer. Der Vorsitzende streicht das Wort durch und schreibt „Ja“ darüber.
-> ende
${LUEGE('parteibuch').replace(/:leer[^]*$/, '')}` },
{ id: 'bogen_partei_nein', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'kein_parteibuch', t: `
= druck
@ gericht flach | richter 40 | beamter 60 barhaupt
# Waren Sie Mitglied der NSDAP? Seit wann?
? Nein. -> nein
? „Nein, aber fragen Sie nicht, was es gekostet hat.“ -> nein
:nein
> Der Vorsitzende sieht zum ersten Mal auf.
richter: Das schreiben alle.
> Er blättert. Er findet nichts. Er blättert noch einmal.
` },
{ id: 'bogen_dorf', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'dorf', t: `
= druck
@ dorf brand flach
# Zugehörigkeit zu Freikorps und Wehrverbänden. Besondere Vorkommnisse.
> 1919, im Baltikum, habt ihr ein Dorf angezündet. Auf dem Bogen ist dafür eine Zeile Platz.
?? Was schreibst du in die Zeile?
? Das Dorf nennen. {schuld -1} -> ende
?> Der Vorsitzende fragt, wie es hieß. Das weißt du nicht. Es hat damals keiner danach gefragt.
? „Keine.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('dorf')}` },
{ id: 'bogen_poplar', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'poplar', t: `
= druck
@ ruinen flach
# Haben Sie an Angriffen auf nichtmilitärische Ziele teilgenommen? Wann und wo?
? Poplar, 13. Juni 1917. Eine Schule. {schuld -1} -> ende
?> Der Beisitzer fragt, wie viele es waren. Achtzehn Kinder, sagst du. Er schreibt die Zahl als Wort.
? „Nein.“ -> luege
? „Das ist fast dreißig Jahre her.“ -> lange
:lange
> Der Vorsitzende sagt, das wisse er. Er wartet, und der Stift bleibt in der Luft.
-> ende
${LUEGE('poplar').replace(/:leer[^]*$/, '')}` },
{ id: 'bogen_hebel', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', wenn: 'poplar_behalten & !poplar', t: `
= druck
@ amt +schreibtisch | beamter ml barhaupt | du r mantel barhaupt
# Haben Sie an Angriffen auf nichtmilitärische Ziele teilgenommen? Wann und wo?
? „London, 13. Juni 1917. Ich habe den Hebel nicht gezogen.“ -> hebel
? „Nein.“ {nerven +1}
?> Es stimmt, beinahe. Der Vorsitzende hakt es ab wie die Antworten aller anderen, die an diesem Vormittag „Nein“ gesagt haben. Es waren schon elf.
-> ende
:hebel
> „Hier steht: eingefroren“, sagt der Beisitzer. Er hat wirklich das alte Bordbuch. „Was stimmt denn nun?“
?? Du hast damals gelogen, damit es dir keiner nachweisen kann. Was sagst du jetzt?
? „Der Hebel ging. Ich nicht.“ {nerven -2, ruf_truppe +1}
?> Der Beisitzer schreibt es auf. Die Frau, die das Protokoll führt, hört einen Moment lang auf zu tippen. Dann fragt der Vorsitzende nach der nächsten Zeile.
? „Eingefroren. Es war sehr kalt da oben.“ {luegen +1, nerven +1}
?> Er sieht dich lange an. Du hast das Einzige geleugnet, das dir hier jemand angerechnet hätte.
` },
{ id: 'bogen_guernica', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'guernica | guernica_frueh', t: `
= druck
@ ruinen brand flach
# Auslandseinsätze vor 1939.
? Spanien, 1937. Guernica. {schuld -1} -> ende
?> Das gehe die Kammer nichts an, sagt der Vorsitzende, das sei ja noch Frieden gewesen. Er lässt es trotzdem stehen.
? „Als Tourist.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('guernica')}` },
{ id: 'bogen_coventry', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'coventry | rotterdam | warschau', t: `
= druck
@ luft nacht flach | glut 50 92 s110 | he111 30 28 s90 g-24 | he111 66 46 s130 g-24
# Einheiten, Einsatzorte, Dauer.
? Alle Städte aufschreiben, der Reihe nach. {schuld -1} -> ende
?> Der Beisitzer liest sie laut vor. Dann ist es eine Weile still.
? Nur die Flugplätze aufschreiben. {luegen +1} -> ende
?> „Und was lag dazwischen?“, fragt der Beisitzer. Städte. Das sagst du nicht.
? „Siehe Bordbuch.“ -> leer
:leer
> Das Bordbuch hat [coventry.beleg | rotterdam.beleg ? die Kammer. Man hat es vor dir gelesen. | niemand mehr.]
` },
{ id: 'bogen_wissen', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'babyn_jar | babyn_jar_weg | kreta_dorf | columbia_gesehen | fracht_frueh | november_gesehen', t: `
= druck
@ gericht flach | richter 36 nah | beamter 66 weit barhaupt
# Hatten Sie Kenntnis von Verbrechen?
{wenn babyn_jar}? Die Schlucht bei Kiew, 29. September 1941. Ich bin darübergeflogen. {schuld -1} -> wahr
{wenn babyn_jar_weg}? Ich bin nach Osten abgebogen, damit ich keine habe. {schuld -1} -> wahr
{wenn fracht_frueh}? Sechs Mann, von München nach Berlin, 1. Juli 1934. Im Flugplan stand Post. {schuld -1} -> wahr
{wenn !babyn_jar & !babyn_jar_weg}? Ja. {schuld -1} -> wahr
? „Nein. Davon hat man nichts gewusst.“ {luegen +1} -> nichts
:wahr
> Der Vorsitzende legt den Stift hin.
richter: Wollen Sie das wirklich so stehen lassen?
> Hinter dir räuspert sich jemand.
-> ende
:nichts
> Er nickt und schreibt es in die Zeile, in der es bei allen steht. [abgehoert & babyn_jar_gemeldet ? In London liegt eine Schallplatte, auf der du etwas anderes sagst. Es wird fünfzig Jahre dauern, bis sie jemand abspielt. | ]
` },
{ id: 'bogen_widerstand', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'arm_unten | gewarnt43 | juli20 | verstecktes_leben | koffer | zettel_da | grenz_weg | stern_raus | rosenstrasse | rammen_verhindert | babyn_jar_gemeldet', t: `
= druck
@ gericht flach | richter 30 | beamter 48 barhaupt | du 84 nah hinten
# Haben Sie Widerstand geleistet? Belege beifügen.
? „Ich habe einmal den Arm nicht gehoben.“ -> klein
? Alles aufschreiben, mit Namen. -> alles
? Nein schreiben. -> nein
:klein
beamter: Das ist kein Beleg.
> „Nein“, sagst du.
-> ende
:alles
@ gericht | frau ml mantel | herr 60 weit sitzt barhaupt | du r
> [verstecktes_leben | gewarnt43 ? Eine Frau steht hinten im Saal auf. Sie ist jünger, als du dachtest, und trägt laute Schuhe. | Es passt nicht in die Zeile. Du schreibst auf der Rückseite weiter, und die Rückseite wird nicht abgeheftet.]
-> ende
:nein
> Du denkst an die, die es getan haben, und schreibst Nein. Es ist die einzige Lüge auf dem Bogen, die niemandem hilft.
` },
{ id: 'bogen_siege', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'siege >= 1', t: `
= druck
@ luft flach | brite 60 48 s140 g30 r24 | rauch 60 40 s60
# Auszeichnungen. Anzahl der bestätigten Luftsiege.
> Man reicht dir die alte Liste, die Rückseite nach oben. Dort hat ein britischer Schreiber angefangen, hinter jede Zahl einen Namen zu setzen. [harlow_tot ? Hinter der einen steht: Harlow, E., 20. | Hinter den meisten steht nur: vermisst.]
?? Was trägst du in das Feld ein?
? Die Namen, so weit du sie weißt. {schuld -1, nerven +1}
?> Es werden weniger Namen als Striche. Der Vorsitzende sagt, gefragt sei nur nach der Anzahl.
? Nur die Zahl. {}
?> „Sehr ordentlich“, sagt der Beisitzer. Die Rückseite dreht niemand mehr um.
{wenn sieg_verschenkt}? Die Zahl, und dahinter „weniger einen“. {}
?> Der Vorsitzende fragt, wie man einen Sieg abziehen könne. Man muss nur sagen, wem er gehört, sagst du.
` },
{ id: 'bogen_versteck', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'versteck_nein | november_gesehen | ruth_blieb', t: `
= druck
@ treppe nacht flach | fremder 40 weit hinten
# Haben Sie Verfolgten Hilfe verweigert?
> Diese Frage steht nicht auf dem Bogen. Du hast sie dazugeschrieben, unten, mit Bleistift.
?? Niemand hat sie dir gestellt. Was machst du mit ihr?
? Sie beantworten. {schuld -1}
?> Du brauchst dafür die ganze Rückseite. Niemand hat danach gefragt. Du legst sie trotzdem bei.
? Sie wieder ausradieren. {luegen +1}
?> Hält man das Blatt gegen das Licht, sieht man die Schrift noch.
` },
{ id: 'bogen_p175', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'gericht', wenn: 'p175 | viktor_haft', t: `
= druck
@ gericht flach | richter 34 | herr 58 muede anzug barhaupt
# Vorstrafen. Auch solche, die Sie für erledigt halten.
> Der Paragraf 175 gilt noch, in der Fassung von 1935. Viktor hat dafür im Gefängnis und im Lager gesessen und will entschädigt werden. Du bist sein Zeuge. Der Vorsitzende sagt, das sei keine politische Sache. Viktor bekommt keinen Pfennig, weil er rechtmäßig verurteilt worden sei.
?? Der Vorsitzende fragt, ob du noch etwas sagen möchtest. Was tust du?
? „Dann verurteilen Sie mich mit.“ {ruf_truppe +1, nerven +1}
?> Der Vorsitzende sagt, das habe er überhört. Viktor hat es gehört.
? Schweigen. {schuld +1, luegen +1}
?> Viktor setzt den Hut auf. „Danke, dass du da warst“, sagt er. Er meint es nicht böse, und das ist schlimmer.
` },
{ id: 'bogen_vorstrafe', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'schmuggel', t: `
= druck
@ halle nacht flach | kiste 44 92 s110 | kiste 62 92 s90
# Gerichtliche Verfahren. Vorstrafen.
> 1921 [held = hannes ? hast du | hat Hannes] Gewehre nach Litauen geflogen. Auf dem Frachtbrief stand „Nähmaschinen“.
?? Was schreibst du in die Zeile?
? 1921, eine Ladung „Nähmaschinen“. {} -> ende
?> Der Beisitzer fragt, was die Anführungszeichen bedeuten. Dass man damit nicht nähen konnte, sagst du.
? „Keine.“ -> luege
${LUEGE('schmuggel').replace(/:leer[^]*$/, '')}` },
{ id: 'rosa46', art: 'folge', zeit: '1946-05..1947-06', wenn: 'held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ stube +tisch | du ml nah +brief
{wenn rosa_fort | rosa_prag}> Ein Brief mit einer Marke, auf der „Palestine“ steht, in drei Schriften. Er ist vier Monate gereist.
{wenn rosa_fort | rosa_prag}~ Lieber Herr Wieland, ich suche Leute und finde wenige. Sie stehen auf der kurzen Liste derer, die ich finden möchte. Ich operiere in Haifa. Wenn das Licht ausfällt, und das tut es oft, sage ich zu meiner Schwester immer noch: tiefer.
{wenn rosa_prag}~ Von Prag bin ich 1938 weiter nach Triest gefahren, mit dem Koffer aus Ihrem roten Flugzeug. Er riecht noch immer nach Benzin. Das Butterbrotpapier habe ich auch noch, mit dem lachenden Sportler.
{wenn rosa_fort | rosa_prag}~ Von meiner Familie ist niemand mehr da. Ich schreibe es nur, damit Sie nicht fragen. Rosa Hirsch
{wenn rosa_fort | rosa_prag}{dann nerven -1}
{wenn !rosa_fort & !rosa_prag}> Ein Brief aus dem Wedding, von Erna Lemke. Sie schreibt mit der linken Hand.
{wenn !rosa_fort & !rosa_prag}~ Lieber Herr Wieland, Frau Doktor Hirsch ist bis 1943 hiergeblieben. Seit 1938 durfte sie nur noch Juden behandeln und sich nicht mehr Ärztin nennen. Wir sind trotzdem hingegangen, abends, durch den Hof.
{wenn !rosa_fort & !rosa_prag}~ Im März 1943 haben sie sie abgeholt. Sie hat ihren Koffer mitgenommen. Einer von denen hat gesagt, den brauche sie nicht. Sie hat gesagt, den habe sie noch immer gebraucht. Mehr weiß ich nicht. Ich dachte, Sie sollen es wissen.
{wenn !rosa_fort & !rosa_prag}{dann schuld +1, nerven +2}
> [licht_klopf ? Du denkst an ein Fenster, das dunkel wurde, weil jemand geklopft hat. | Du denkst an eine Straße, über die man nur kriechen konnte.] Dann suchst du Papier.
` },
{ id: 'zettel46', ort: 'Vor der Kammer', art: 'folge', zeit: '1946-04..1948', bei: 'bogen', wenn: 'held = hannes & hannes.lebt', t: `
@ gericht | noack46 l nah +hut | richter 40 weit | du r
> Ein Mann aus Siemensstadt hat sich als Zeuge gemeldet. Er heißt Noack und ist Dreher. Er sagt, er kenne dich nicht.
noack46: Ich hab 1933 einen Zettel vom Boden aufgehoben. Dafür war ich drei Monate weg. Den Zettel haben sie mir abgenommen. Aber ich kann ihn auswendig.
{wenn zettel_witz}noack46: „Niemand hat sie gesehen. Diesen kannst du aufheben.“ Ich hab gelacht, wissen Sie. Mitten im Hof. Darum haben sie bei mir zuerst nachgesehen.
{wenn zettel_namen}noack46: Neun Namen. Den dritten hab ich dann kennengelernt, der lag über mir. Ich hab ihm gesagt: Du standst auf dem Zettel. Da hat er geweint. Er hat gedacht, es weiß keiner.
{wenn zettel_streik}noack46: „Hitler heißt Krieg.“ Mein Ältester ist bei Orel geblieben. Ich hätt ihm den Zettel gern gezeigt.
> Der Vorsitzende fragt, was das mit dir zu tun habe. Noack hebt die Schultern. Mieze habe ihn geschickt, sagt er. Mieze setze wieder Zeitungen, und sie lasse grüßen: Der Motor habe damals grauenhaft geklungen.
{wenn noack_geld}noack46: Und meine Frau sagt, die Kohlen sind bis März gegangen. Das soll ich ausrichten.
?? Alle sehen dich an. Was sagst du zu dem Mann, der für deinen Zettel gesessen hat?
? „Es tut mir leid.“ {schuld -1}
?> „Mir nicht“, sagt er. „Es war der einzige Brief, den ich in zwölf Jahren von einem anständigen Menschen bekommen hab.“ Der Schreiber fragt, wie man das zu Protokoll nimmt.
{wenn zettel_weiter}? „Wir haben danach weitergedruckt.“ {nerven -1, ruf_presse +1}
?> „Weiß ich“, sagt er. „Im August lag wieder einer. Den hab ich liegen lassen. Aber ich hab mich danebengestellt, damit ihn der Nächste sieht.“
? „Warum haben Sie ihn aufgehoben?“ {wissen +1}
?> Er denkt nach. „Weil er vom Himmel kam“, sagt er. „Von da kommt ja sonst nichts Gutes.“ Zwei im Saal lachen. Ihr beide nicht.
` },
{ id: 'blutwoche50', ort: 'Berlin', art: 'folge', zeit: '1950-06-05..1950-07-19', wenn: 'held = hannes & hannes.lebt & wachbuch34 & !bei.haft & !bei.ausland & !bei.england', t: `
# Krause, Tür
@ gericht | richter 30 weit | leute 60 96 s80 | du r nah
> Im Juni 1950 steht in Ost-Berlin die Köpenicker Blutwoche vor Gericht, siebzehn Jahre danach. Es sind einundsechzig Angeklagte, und beinahe jeder zweite fehlt. In der Zeitung bitten sie um Zeugen und um Papiere.
@ kueche nacht | du r nah +buch
> Du wickelst das Wachbuch aus dem Wachstuch. Das Heft ist aus Treptow, aber in vier Nächten hat Köpenick Leute herübergeschickt. Ihre Namen stehen da, mit Uhrzeit. Auf elf Seiten steht mit Bleistift auch: Krause, Tür.
{wenn willi.da}?? Das Buch gehört auf den Richtertisch. Aber mit ihm liegt Willi darauf. Was tust du?
{wenn !willi.da}?? Das Buch gehört auf den Richtertisch. Willi kannst du nicht mehr fragen. Was tust du?
? Es hinbringen, ganz, wie es ist. {wachbuch_ganz50, wissen +1} -> ganz
{wenn willi.da}? Erst zu Willi gehen und es ihm auf den Tisch legen. {willi_aussage50 ~willi, willi.bez +2} -> willi
? Die elf Seiten heraustrennen und den Rest hinbringen. {wachbuch_seiten50} -> seiten
:ganz
@ gericht | schoeffin50 l nah +buch | du r nah
> Die Protokollantin blättert es durch, langsam, und bei jeder Seite wird sie langsamer. Drei Namen stehen auch in der Anklage. Sie fragt, wer Krause war.
held: Einer, der an der Tür stand.
> Sie schreibt es genau so auf. Danach fragt dich niemand mehr, und du merkst, dass du darauf gewartet hast.
-> frau
:willi
@ kueche +tisch | willi l nah alt muede | du r nah +buch
> Er liest seine elf Seiten, mit dem Finger, wie er immer gelesen hat. Dann holt er seine Jacke.
willi: Ich hab gedacht, das kommt schneller.
@ gericht | willi l nah ernst | schoeffin50 mr +buch | du 88 weit
willi: Ich stand an der Tür. Drei Nächte und dann noch acht. Ich hab alles gehört, und ich hab gesagt, gleich.
> Sie nehmen es zu Protokoll. Dann sagen sie ihm, das Verfahren sei für Köpenick zuständig. Treptow sei eine andere Akte. Er bekomme eine Vorladung. Er wartet jeden Morgen auf die Post, und sie kommt nie.
-> frau
:seiten
@ gericht | schoeffin50 l nah ernst +buch | du r nah
> Die Protokollantin fährt mit dem Daumen am Falz entlang.
schoeffin50: Hier fehlen Seiten.
held: Ja.
> Sie wartet. Dann schreibt sie: elf Seiten entfernt, vom Zeugen eingeräumt. Das steht heute noch dort, mit deinem Namen darunter.
:frau
{wenn !zabel_wahr}-> nachwort
@ gericht | zabel50 l nah | leute 70 98 s50 | du r nah
> In der letzten Reihe sitzt Frau Zabel, in Schwarz. Sie ist jeden Tag da, obwohl der Name ihres Sohnes hier nicht vorkommt.
zabel50: Er hat mir die Kohlen getragen. Elf Winter. Bis es keine mehr gab. Ich habe nie danke gesagt.
> Sie sieht nach vorn.
zabel50: Er hat auch nie danach gefragt.
:nachwort
# Was davon stimmt
> Der Prozess dauerte vom 5. Juni bis zum 19. Juli 1950. Das Landgericht in Ost-Berlin verurteilte fünfzehn Männer zum Tode, sechs wurden 1951 hingerichtet. Viele Verurteilte lebten in der Bundesrepublik, die sie nicht auslieferte. Das Wachbuch, Willis Aussage und Frau Zabel sind erfunden.
` },
{ id: 'mahnung54', ort: 'Berlin', art: 'folge', zeit: '1954-03..1954-10', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
# Überfällig
@ stube | cath54 l nah +koffer | du r nah
> Ein Herr mit Regenschirm steht vor der Tür. Er hat graue Schläfen und lehrt in Cambridge Philosophie. Er spricht jetzt sehr gutes Deutsch, und ein Bier bestellen kann er auch.
cath54: Es geht um ein Buch.
@ stube +tisch | cath54 l nah +buch | du r nah
> Er wickelt es aus einem Handtuch. Kant, Kritik der reinen Vernunft. In der Mitte ist ein Loch, das vorn sauber ist und hinten nicht mehr da. Er hat es 1937 im Rucksack nach England getragen. Beim Zoll hat man ihn gefragt, ob das Absicht sei.
{wenn leihschein_echt}cath54: Und das hier kam im Februar. An meine Universität, denn Ihre Adresse gibt es nicht mehr.
{wenn leihschein_echt}> Eine Karte der Bibliothek von Madrid, höflich und gestempelt: Der Leser Wieland, Hannes, sei mit der Rückgabe eines Bandes seit siebzehn Jahren im Verzug.
{wenn leihschein_kant}cath54: Und das hier kam im Februar. Es ist der dritte Versuch.
{wenn leihschein_kant}> Eine Karte der Bibliothek von Madrid, adressiert an Herrn Immanuel Kant, Königsberg. Sie ist dreimal zurückgekommen. Beim dritten Mal trägt sie einen russischen Stempel, denn Königsberg heißt jetzt Kaliningrad. Jemand hat mit der Hand dazugeschrieben: verstorben.
{wenn leihschein_leer}cath54: Und das hier kam im Februar. An mich, denn ich habe damals für Sie unterschrieben.
{wenn leihschein_leer}> Eine Karte der Bibliothek von Madrid, höflich und gestempelt. Ein Deutscher, unbekannt, sei mit der Rückgabe eines Bandes seit siebzehn Jahren im Verzug.
> In Madrid regiert noch immer Franco. Die Fakultät ist wieder aufgebaut, und an die Kämpfe darf dort nichts erinnern.
?? „Ich habe versprochen, es zurückzubringen“, sagt Cathcart. „Aber es ist Ihr Buch. Was machen wir?“
? Zurückschicken, mit der Kugel darin. {mahnung_zurueck, ruf_grund +1} -> zurueck
? Erst zurückgeben, wenn man in Madrid wieder alles lesen darf. {mahnung_wartet} -> wartet
? Behalten. „Das Ding hat für mich gearbeitet.“ {mahnung_seite} -> seite
:zurueck
@ amt +tisch | beamter l nah +buch | du r nah
> Auf der Post will der Beamte wissen, was darin ist. Ein Buch, sagst du. Er schüttelt es. Es klappert.
> Im Sommer kommt eine Karte aus Madrid. Der Band sei eingegangen, in beschädigtem Zustand. Man sehe von einer Gebühr ab. Darunter steht mit Bleistift, sehr klein, ein Wort, das nicht zum Vordruck gehört: Gracias.
-> ende
:wartet
> „Das kann dauern“, sagt Cathcart. Ihr setzt zusammen einen Brief auf, mit einer Bitte um Fristverlängerung. Als Grund gebt ihr an: die Umstände.
> Er unterschreibt, du unterschreibst. Eine Antwort kommt nie. Ihr habt also Zeit.
-> ende
:seite
> Cathcart schlägt es auf und liest dir die Zeile vor, in der die Kugel stehen geblieben ist. Es ist ein sehr langer Satz. „Kein Wunder“, sagt er. „Da bin ich auch nie weitergekommen.“
` },
{ id: 'nanni54', ort: 'Berlin', art: 'folge', zeit: '1954-05..1954-08', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
# Drei Wasserhähne
@ treppe | nanni54 l nah +koffer | du r nah
{wenn nanni_fort36}> Vor deiner Tür steht eine junge Frau in einem guten englischen Mantel. Du erkennst sie erst, als sie dir die Hand gibt.
{wenn nanni_marzahn36}> Vor deiner Tür steht eine junge Frau. Du erkennst sie erst, als sie dir die Hand gibt. Am Unterarm hat sie eine Nummer, davor ein Z.
nanni54: I am very pleased to meet you.
@ kueche +tisch | nanni54 l nah +glas | du r nah
{wenn nanni_fort36}> Nanni ist erwachsen. In Leeds bringt sie Kindern das Lesen bei.
{wenn nanni_fort36 & gewitter36}nanni54 (froh): Ich erzähle ihnen immer von dem Haus, in dem sie Gewitter machen. Kein Kind glaubt mir das. Alles andere glauben sie.
{wenn nanni_fort36 & faehnchen36}nanni54: Das Fähnchen hat Miss Abbott in Basel in einen Ofen gesteckt. Ich hab geweint. Ich hatte sonst nichts aus Berlin.
{wenn nanni_fort36}> Von ihrer Mutter hat sie seit 1943 nichts gehört. Jetzt hat sie ein Blatt vom Suchdienst. Darauf stehen die Mutter und zwei Brüder, und hinter allen drei Namen steht dasselbe Wort: Auschwitz.
{wenn nanni_marzahn36}> Sie war fast sieben Jahre in Marzahn. Im Frühjahr 1943 haben sie alle abgeholt, die Mutter, zwei Brüder und sie. Zurückgekommen ist Nanni. Mehr sagt sie darüber nicht, und du fragst nicht.
{wenn nanni_nein36}> Dass du damals Nein gesagt hast, weiß sie noch. Sie spricht nicht davon. Du merkst nur, dass sie den Strohhut ansieht, der seit achtzehn Jahren an deiner Garderobe hängt.
nanni54: Ich habe einen Antrag gestellt, wegen Mama. Für die Jahre in Marzahn. Die sagen, ich brauche jemanden, der das gesehen hat. Einen Deutschen, haben sie gesagt. Ich bin in Berlin geboren.
@ amt +tisch | rohde54 31 weit | amtmann54 l nah +brief | nanni54 50 nah | du r nah
> Das Entschädigungsamt, Zimmer 214. Der Beamte ist höflich. Er hat den Bescheid schon vor sich liegen.
amtmann54: Für Marzahn kann ich nichts bewilligen. Das war kein Lager. Das war eine polizeiliche Maßnahme.
> Am Fenster sitzt ein Sachverständiger. Der Herr war früher bei der Kriminalpolizei und kennt sich aus: Er hat in den Dreißigerjahren die Listen geführt. Er trägt einen hellen Anzug.
rohde54: Mit Rasse hatte das nichts zu tun. Das waren Asoziale. Man hat ihnen einen Platz gegeben, mit Wasser.
nanni54 (zorn): Drei Hähne. Für sechshundert.
{wenn eismann36}> Du kennst dieses Gesicht. Es war hinter dir im Kaufhaus Wertheim, freundlich, unter einem Strohhut, und auf den Schuh darunter tropfte ein Eis.
{wenn !eismann36 & !nanni_nein36}> Nanni beugt sich zu dir herüber. „Das ist er“, flüstert sie. „Der sein Eis nicht gegessen hat.“
{wenn nanni_nein36}> Er sagt, er habe damals mehrmals vor dem Haus einer Engländerin gestanden, dienstlich. Er sagt es, als wäre es eine Reise gewesen.
?? Der Beamte hält dir die Feder hin und fragt, ob du etwas zu Protokoll geben willst. Was tust du?
? Aussagen, was du weißt, Tag für Tag. {nanni_zeuge54, wissen +1} -> aussage
{wenn !nanni_nein36}? Den Sachverständigen fragen, ob ihm das Eis geschmeckt hat. {nanni_eis54, wissen +1} -> eis
? Nichts. Mit Ämtern willst du nichts mehr zu tun haben. {nanni_stumm54, schuld +1} -> stumm
:aussage
@ amt +tisch | amtmann54 l nah +brief | nanni54 48 nah | du r nah
> Du diktierst zwei Seiten. Donnerstag, der 16. Juli 1936, sechshundert Menschen, drei Wasserhähne, zwei Aborte, ein Schupo am Weg. Der Beamte schreibt alles mit. Einmal fragt er, wie man Rieselfeld schreibt.
> Im Herbst kommt der Bescheid. Für Auschwitz zahlen sie der Tochter das Übliche, fünf Mark für jeden Tag, den die Mutter dort gelebt hat. Es waren sehr wenige Tage. Für die sieben Jahre in Marzahn zahlen sie nichts. Deine zwei Seiten liegen bei der Akte. Eine Abschrift hat Nanni.
-> strasse
:eis
@ amt +tisch | rohde54 l nah | nanni54 48 nah | du r nah
rohde54: Welches Eis?
held: Juli 1936. Es ist Ihnen auf den Schuh getropft.
> Er denkt nach, und dann weiß er es wieder. Er lächelt sogar. „Das waren Sie? Wir haben Sie verloren, damals“, sagt er, und dann hört er selbst, was er gesagt hat.
> Der Beamte hat aufgehört zu schreiben. Nach einer Weile schreibt er weiter: Der Sachverständige sei mit dem Fall schon früher dienstlich befasst gewesen. Im Herbst kommt der Bescheid. Für Marzahn zahlen sie nichts. Aber den Satz haben sie nicht gestrichen, und Nanni hat ihn sich abschreiben lassen.
-> strasse
:stumm
@ amt +tisch | amtmann54 l nah | nanni54 48 nah traurig | du r nah
> Der Beamte steckt die Feder wieder ein. „Dann wären wir so weit“, sagt er. Nanni bedankt sich bei ihm. Du siehst, dass sie es aus Gewohnheit tut.
:strasse
@ strasse | nanni54 l nah | du r nah
> Draußen scheint die Sonne. An der Ecke steht ein Eiswagen. Nanni kauft zwei und gibt dir eins, und ihr esst sie im Stehen, ganz auf, bevor etwas tropfen kann.
{wenn nanni_fort36}nanni54: Weißt du, was ich in England als Erstes gelernt habe? Dass man den Satz gar nicht so oft sagt.
{wenn nanni_marzahn36}nanni54: Den Satz habe ich behalten. Der ist das Einzige, was sie mir nicht weggenommen haben. Weil ihn keiner verstanden hat.
# Was davon stimmt
> Nach dem Krieg lehnten viele Ämter Anträge von Sinti und Roma ab. Vor 1943, hieß es, habe man sie nicht aus rassischen Gründen verfolgt, sondern weil sie „asozial“ gewesen seien. Der Bundesgerichtshof gab den Ämtern 1956 recht und rückte erst 1963 davon ab. Als Gutachter hörte man Kriminalbeamte an, die selbst Deportationen vorbereitet hatten. Dass Marzahn ein Zwangslager war, erkannte der Senat von West-Berlin 1987 an.
> Nanni, der Mann mit dem Eis und dieser Vormittag sind erfunden. Selbst die Deportation von 1940 nannte der Bundesgerichtshof eine Umsiedlung und keine Gewaltmaßnahme aus Gründen der Rasse.
` },
{ id: 'paul46', ort: 'Berlin', art: 'folge', zeit: '1946-02..1948', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ treppe | bruno46 l nah | du r
> Ein Mann steht vor deiner Tür und klingelt nicht. Er klopft. Einmal, Pause, viermal. Einmal, Pause, einmal. Du hast mitgezählt, bevor du es merkst: DA.
bruno46: Rechte Wand. Columbia-Haus. Ich heiße Bruno. Paul war mein Bruder.
{wenn klopf_tot}bruno46: Du hast mir damals TOT geklopft. Am nächsten Morgen haben sie mich gefragt, wer die Flugblätter gedruckt hat. Da habe ich gesagt: Paul. Nur Paul. Dem konnten sie nichts mehr tun. Neun Leute sind deswegen nie geholt worden.
{wenn klopf_lebt}bruno46: Du hast mir damals LEBT geklopft. Vier Jahre Zuchthaus habe ich geschwiegen, damit ihm nichts passiert. Kein Wort. Als ich herauskam, hat mir meine Mutter das Grab gezeigt. Ich hätte alles auf ihn schieben können.
{wenn klopf_still}bruno46: Ich habe zwei Nächte lang gefragt, und in der Mitte war einer, der nicht geantwortet hat. Der Alte hat es mir später erzählt, im Zuchthaus. Er hat gesagt: Der Junge in der Mitte hat es gewusst.
?? Er sagt es ruhig. Er hat lange geübt, wie er es sagt. Was antwortest du ihm?
{wenn klopf_tot}? „Ich habe eine Stunde dafür gebraucht.“ {nerven -2}
?> „Ich weiß“, sagt er. „Ich habe die ganze Stunde gewartet.“ Dann kommt er doch herein.
{wenn klopf_tot}? Ihn nach Paul fragen. {nerven -1, wissen +1}
?> Er redet bis Mitternacht. Paul konnte keinen Ton halten und hat trotzdem immer gesungen. Beim Gehen klopft er von außen noch einmal an deine Tür: DANKE. Er ist viel schneller geworden.
{wenn klopf_lebt}? „Ich wollte, dass du durchhältst.“ {nerven +1}
?> „Habe ich ja“, sagt er. Er sieht dich lange an und kann sich nicht entscheiden. Am Ende gibt er dir die Hand, aber die linke.
{wenn klopf_lebt}? „Es war gelogen. Es tut mir leid.“ {nerven -1, schuld -1}
?> „Vier Jahre lang hatte ich einen Bruder“, sagt er. „Ich weiß bis heute nicht, ob ich dir dafür eine runterhauen soll oder nicht.“ Er tut es nicht. Er fragt, ob du Kaffee hast.
{wenn klopf_still}? „Ja. Ich habe es gewusst.“ {nerven -1, schuld -1}
?> Er nickt. „Mehr wollte ich nicht“, sagt er. „Nur dass endlich einer antwortet.“ Auf der Treppe hörst du ihn noch lange.
{wenn klopf_still}? „Ich hatte Angst, das Falsche zu klopfen.“ {nerven +1}
?> „Da gab es nichts Richtiges“, sagt er. „Aber es war sehr still, weißt du.“
` },
{ id: 'ilse46', ort: 'Berlin', art: 'folge', zeit: '1946-08..1947', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ kueche +tisch | mathilde ml sitzt | du r nah +brief
> Ein Päckchen aus Stockholm, Absender Grete Thiel. Du kennst keine Grete Thiel. Dann fällt dir ein, wem du den Namen gegeben hast.
> Darin sind drei Pfund Trockenei und ein Zettel.
~ Frische lassen sie nicht durch. Ich habe elf Jahre lang so geheißen, wie es auf Ihrem Stempel stand. Jetzt darf ich wieder Ilse Rosenow heißen und drehe mich nicht mehr um, wenn jemand ruft. Fritz ist Tischler in Göteborg.
{wenn ei_drei}~ Und Max Silber lässt fragen, ob das Ei hart war. Er behauptet, der Adler habe geschielt.
{wenn ei_zug}~ Max Silber isst bis heute keinen Senf. Aber er hebt das Glas auf.
{wenn ei_wartet}~ Max Silber grüßt. Er kann alle Hochzeitskarten von Herrn Wenzel auswendig, vorwärts und rückwärts.
{wenn ei_wagt}~ Einen von uns haben sie an der Grenze aus dem Zug geholt. Ich habe aus dem Fenster gesehen, wie Sie es mir gesagt haben.
?? Drei Pfund Trockenei sind im Winter ein Vermögen. Was machst du damit?
? Rührei für das ganze Haus. {nerven -2, ruf_truppe +1}
?> Vierzehn Leute stehen auf der Treppe an, jeder mit einem Löffel. Es schmeckt nach Pappe und nach Butter. Der Alte aus dem dritten Stock weint in seinen Teller und schimpft über das Salz.
? Eine Hälfte zu Wenzels Witwe bringen. {nerven -1, schuld -1}
?> Sie liest den Zettel dreimal. „Er hat danach nie wieder ein Ei gegessen“, sagt sie. „Er hat gesagt, die sind zum Arbeiten da.“
` },
{ id: 'lehmkuhl46', ort: 'Berlin', art: 'folge', zeit: '1946-02..1947', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ ruinen | lehmkuhl46 l nah | handwagen 40 86 s90 | du r
> Zwischen den Trümmern zieht ein Mann einen Handwagen voller Ziegel. Er hat sich den Gurt um die Brust geschnallt, weil ihm die rechte Hand fehlt. Es ist Lehmkuhl aus der dritten Schicht.
{wenn lehmkuhl_tor}lehmkuhl46: Der Pförtner grüßt! Elf Jahre am Tor. Wissen Sie, was mich das gekostet hat? Nichts. Die Hand hat mich nicht an die Front gelassen. Von meiner Schicht bin ich der Einzige.
{wenn !lehmkuhl_tor}lehmkuhl46: Herr Wieland. Mit einer Hand haben sie mich nicht genommen, beim Militär. Von meiner Schicht bin ich der Einzige. Manchmal denke ich, ich müsste Ihnen danken. Dann denke ich es nicht.
?? Der Wagen ist schwer, und es geht bergauf. Was tust du?
? Dich hinten gegen den Wagen stemmen. {nerven -1}
?> Ihr redet nicht. Oben bleibt er stehen und gibt dir einen Ziegel. „Für Ihr Haus“, sagt er. „Oder für die Presse.“
? Ihn fragen, was aus der Presse geworden ist. {wissen +1}
?> „Die haben die Russen mitgenommen“, sagt er. „Mit meinem Handschuh drin. Der hing da all die Jahre, zur Warnung.“
` },
{ id: 'wirsing46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1947', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ stube | wirsing46 l nah +brief traurig | du r
> Eine Frau, die du nicht kennst, legt ein Blatt Papier vor dich auf den Tisch. Es ist die Abschrift aus einer Personalakte, 1934, Betriebsobmann. Drei Namen stehen darauf, sauber untereinander. Der zweite ist Heinrich Wirsing. Am unteren Rand steht deiner.
wirsing46: Er hat in der Kantine einen Witz erzählt. Ich wollte nur wissen, ob er wenigstens gut war.
?? Drei Namen für vierzehntausend Mark. Du erinnerst dich an die Summe. Was sagst du ihr?
? Den Witz erzählen, so gut du dich erinnerst. {nerven +1, wissen +1}
?> Er handelt von einem Esel und einem Blockwart. Du verpatzt den Schluss. Sie lacht trotzdem, sehr kurz, und hält sich dann die Hand vor den Mund. „Ja“, sagt sie. „Das war er.“
? „Ich habe drei Namen gebraucht. Ich habe die drei genommen, die mir zuerst einfielen.“ {schuld -1, akte +1}
?> Sie nickt langsam. „Er hat gedacht, es war, weil er etwas Besonderes gesagt hat“, sagt sie. „Darauf war er stolz, in Oranienburg.“ Das Blatt lässt sie liegen.
? „Das war eine andere Zeit.“ {schuld +1}
?> „Nein“, sagt sie. „Es war ein Dienstag.“ Sie nimmt das Blatt wieder mit.
` },
{ id: 'blatt46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1948', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
{wenn blatt_kind}@ amt | lotte46 l nah +brief | du r
{wenn !blatt_kind}@ stube | du m nah +brief
{wenn blatt_kind}> Auf dem Amt für Lebensmittelkarten tippt eine junge Frau deinen Namen. Du buchstabierst ihn ihr: W, I, E. Sie hört auf zu tippen.
{wenn blatt_kind}lotte46: Sagen Sie einmal „fortfahren“. … Mit V oder mit F, habe ich Sie gefragt. Ich war sieben. Papa ist noch in derselben Nacht weg, zu meinem Onkel nach Stettin. Er war kein guter Mensch, das weiß ich. Aber er hat mir das Fahrradfahren beigebracht, im Sommer danach.
{wenn !blatt_kind}> Ein Brief aus New York, von einer Praxis in der 86. Straße. Dr. Hella Marcus schreibt, sie habe zwölf Jahre gebraucht, um herauszufinden, wer am 28. Juni 1934 bei ihr angerufen hat. Sie habe erst alle ihre Freunde gefragt. Es war keiner von ihnen.
{wenn !blatt_kind}~ An dem Abend habe ich vier Patienten abbestellt und den fünften vergessen. Ich denke öfter an den fünften als an Sie. Bitte nehmen Sie mir das nicht übel.
{wenn blatt_kind}?? Hinter dir murrt die Schlange. Was sagst du ihr?
{wenn !blatt_kind}?? Unten auf dem Blatt ist Platz für eine Antwort, das Porto liegt bei. Was schreibst du?
{wenn blatt_kind}? „Mit F. Zweimal.“ {nerven -1}
?> Sie lächelt und stempelt deine Karte. Zu Hause siehst du, dass du ab jetzt Schwerarbeiter bist, mit hundert Gramm Fett mehr.
{wenn blatt_kind}? Sie fragen, was er danach getan hat. {wissen +1, nerven +1}
?> „Polen“, sagt sie. „Er hat nie davon erzählt, und wir haben nie gefragt.“ Sie stempelt deine Karte, ohne hinzusehen.
{wenn !blatt_kind}? „Ich denke auch an die, die ich nicht erreicht habe.“ {nerven -1}
?> Danach schreibt ihr euch jedes Jahr am 28. Juni eine Karte. Keiner von euch beiden schreibt jemals etwas Wichtiges darauf.
{wenn !blatt_kind}? Die elf Adressen von damals, aus dem Gedächtnis. {wissen +1, schuld -1}
?> Drei Monate später kommt die Liste zurück. Hinter sechs Namen steht eine Stadt, hinter fünf ein Datum.
` },
{ id: 'loeffel46', ort: 'Berlin', art: 'folge', zeit: '1946-05..1949', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ stube | bub46 l nah +koffer | du r
> Ein britischer Sergeant steht vor der Tür, zwanzig Jahre alt. Er spricht das Deutsch eines Siebenjährigen. Auf seinem Schild steht Crown.
bub46: Früher Kronthal. Ich habe am Fenster gesessen, Reihe zwei. Der dicke Mann hat in die Tüte gespuckt. Es war der schönste Flug von meinem Leben.
> Sein Vater bohrt in Leeds, sagt er, die Engländer hätten wunderbar schlechte Zähne. Sein Bruder ist bei Arnheim gefallen. Von den Tanten in Breslau hat nur eine geschrieben, und nur bis 1942.
{wenn loeffel}bub46: Sonntags liegen elf Löffel auf dem Tisch. Mutter sagt immer: Der zwölfte ist verreist.
{wenn !loeffel}bub46: Mein Vater schickt Ihnen das. Er sagt, zwölf sind zwölf, aber jetzt sind wir ja weniger.
{wenn !loeffel}> Es ist ein Löffel, dünn, auf der Rückseite graviert.
{wenn loeffel}?? Er sieht zur Küchenschublade, ganz kurz. Er würde nie fragen. Was tust du?
{wenn !loeffel}?? Er hält ihn dir hin, in Seidenpapier. Was tust du?
{wenn loeffel}? Den Löffel holen und ihm mitgeben. {nerven -1}
?> Er wickelt ihn in sein Taschentuch und steckt ihn in die Brusttasche, unter die Bänder. „Von Reise zurück“, sagt er. Es stimmt nicht ganz, aber du verbesserst ihn nicht.
{wenn loeffel}? „Ich bringe ihn selbst nach Leeds. Eines Tages.“ {nerven -1, ruf_presse +1}
?> Er schreibt dir die Adresse auf. Es dauert noch Jahre, bis Deutsche reisen dürfen. Seine Mutter deckt so lange für zwölf.
{wenn !loeffel}? Ihn nehmen. {nerven -1, loeffel #loeffel}
?> Du legst ihn in die Schublade zu den drei Blechlöffeln, die du noch hast. Beim Abendessen nimmst du ihn wieder heraus und siehst ihn an. Dann isst du damit.
{wenn !loeffel}? „Dafür gibt man nichts zurück.“ {schuld -1}
?> Er versteht das Wort „dafür“ nicht gleich. Als er es versteht, legt er den Löffel auf den Tisch und salutiert, ein wenig schief, wie ein Junge am Fenster.
` },
{ id: 'wuttke46', ort: 'Vor der Kammer', art: 'folge', zeit: '1946-03..1950', bei: 'bogen', wenn: 'held = hannes & hannes.lebt & wuttke_lebt', t: `
@ gericht | wuttke46 l nah froh | richter 40 weit | du r angst
> Ein Mann mit großen Händen meldet sich ungefragt. Er hat sich gekämmt. Er möchte etwas Gutes über dich sagen.
wuttke46: Der Herr Wieland hat mir das Leben gerettet! Dreißigster Juni, also zweiter Juli. Alle anderen haben sie erschossen. Mich nicht. Wegen einem Gewitter.
richter: Und was waren Sie damals, Herr Wuttke?
wuttke46: SA. Sturmmann. Vorher Schließer im Columbia-Haus. Aber da war ich nur der mit den Schlüsseln.
> Im Saal wird es still. Der Vorsitzende notiert: Entlastungszeuge.
{wenn august_haft}?? Dein Vater hat fünfzehn Jahre lang mit der linken Hand gegessen, wegen dieses Mannes. Wuttke strahlt dich an. Was sagst du?
{wenn !august_haft}?? Wuttke strahlt dich an. Es ist die einzige gute Aussage, die heute für dich gemacht wird. Was sagst du?
? „Es stimmt. Ich würde es wieder tun.“ {schuld -1, nerven +1}
?> Einer in der letzten Reihe steht auf und geht hinaus. Wuttke nickt heftig. Der Vorsitzende sieht dich zum ersten Mal an, als wärst du eine schwierige Rechenaufgabe.
{wenn august_haft}? „Fragen Sie ihn nach Zelle vierzehn.“ {wissen +1, nerven -1}
?> Wuttke hört auf zu strahlen. „Der alte Wieland“, sagt er leise. „Der hat nie geschrien. Das hat mich so wütend gemacht.“ Danach möchte er nichts Gutes mehr über irgendjemanden sagen.
? „Ich kenne den Mann nicht.“ {luegen +1}
?> „Doch!“, sagt er. „Doch, das Gewitter!“ Er hat Tränen in den Augen. Der Gerichtsdiener führt ihn hinaus, sehr vorsichtig, am Ellbogen.
` },
{ id: 'durchschlag46', ort: 'Vor der Kammer', art: 'folge', zeit: '1946-03..1950', bei: 'bogen', wenn: 'held = hannes & hannes.lebt', t: `
# Acht Wörter
@ gericht | oberst46 l nah | anwalt46 ml +brief | richter 58 weit | du r
> Diesmal geht es nicht um dich. Der Oberst aus Burgos sitzt vor der Kammer, in einem Mantel, an dem man noch sieht, wo die Schulterstücke waren. Er möchte seine Pension. Du bist als Zeuge geladen.
anwalt46: Mein Mandant soll 1937 an der Zerstörung von Guernica beteiligt gewesen sein. Das ist unmöglich. Am 26. April ist wegen Nebels nicht geflogen worden.
{wenn bericht_nebel}> Er legt ein Blatt auf den Tisch. Es ist ein einziger Satz, acht Wörter lang. Darunter steht dein Name.
{wenn bericht_lesbar}> Der Vorsitzende hat ein anderes Blatt. Es lag in einem Keller in Berlin, dein Name steht darunter. Er liest die sechs Zeilen vor. Dann liest er sie noch einmal, langsamer.
{wenn bericht_glatt}> Der Vorsitzende hat ein anderes Blatt. Es lag in einem Keller in Berlin, dein Name steht darunter. Er liest die sechs Zeilen vor. Dann dreht er es um, ob auf der Rückseite noch etwas steht.
{wenn bericht_fremd}> Der Vorsitzende hat ein anderes Blatt. Es lag in einem Keller in Berlin. „Vorbildlich“, liest er vor. Darunter steht dein Name. Geschrieben hast du davon kein Wort.
{wenn durchschlag_klar | durchschlag_matt}@ gericht | merz46 l nah +buch | richter 60 weit | du r
{wenn durchschlag_klar | durchschlag_matt}> In der letzten Reihe sitzt Merz, dein Beobachter. Auf den Knien hält er einen alten Reiseführer, und er sieht dich an.
richter: Herr Wieland, Sie waren damals in Burgos. War am 26. April 1937 Nebel?
?? Der Oberst blickt geradeaus, als ginge ihn das Wetter nichts an. Was sagst du?
{wenn durchschlag_klar | durchschlag_matt}? Merz zunicken, damit er den Durchschlag bringt. {durchschlag_gezeigt, schuld -2, nerven +1} -> blatt
? „Nein. Man konnte bis zum Meer sehen.“ {schuld -1} -> meer
? „Ja. Es war Nebel.“ {nebel_bezeugt, luegen +1, schuld +2} -> nebel
:blatt
@ gericht | richter l nah +brief | merz46 mr | oberst46 r angst
{wenn durchschlag_klar}> Der Vorsitzende hält das dünne Papier gegen das Fenster. Die Schrift ist blau und ein wenig verwischt. Er liest vor, was an diesem Montag war. Es sind nur sechs Zeilen.
{wenn durchschlag_matt}> Der Vorsitzende hält das dünne Papier gegen das Fenster. Viel steht nicht darauf. Aber von Nebel steht auch nichts darauf.
oberst46: Dieses Schriftstück habe ich nie gesehen.
merz46: Doch. Das Rote ist von Ihnen.
> Der Oberst wird Mitläufer, wie fast alle. Seine Pension bekommt er, nur etwas später. In der Akte liegt jetzt ein blaues Blatt, für den Nächsten, der fragt. Merz trägt den leeren Reiseführer wieder nach Hause.
-> ende
:meer
@ gericht | anwalt46 l nah | oberst46 ml | du r
anwalt46: Das ist eine Erinnerung, Herr Zeuge. Erinnerungen sind neun Jahre alt. [bericht_nebel ? Wir haben ein Papier, und zwar von Ihnen. | Wir haben ein Schreiben aus Salamanca.]
> Der Vorsitzende notiert: Wetter strittig. Der Oberst wird Mitläufer. Auf dem Flur grüßt er dich nicht. Es ist das erste Mal, dass dir das etwas ausmacht, und zwar im Guten.
-> ende
:nebel
@ gericht | oberst46 l nah reicht froh | du r
> Der Oberst nickt, wie er damals genickt hat, als eine Zeile endlich glatt war. Auf dem Flur gibt er dir eine Zigarre. Sie ist amerikanisch und schmeckt nach nichts.
{wenn durchschlag_klar | durchschlag_matt}> Merz ist schon gegangen. Der Reiseführer liegt noch auf der Bank. Du schlägst ihn bei den Markttagen auf. Das Blatt ist blau und dünn und in deiner Schreibweise.
:ende
` },
{ id: 'gerda46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1947-12', held: 'alle', wenn: '!bei.haft & !bei.fern', t: `
{wenn !papiere_alle & !papiere_kinder & !papiere_kinderzug}-> wand
# Brille
@ treppe | gerda46 l nah | du r
> Eine junge Frau in englischer Uniform steht vor der Tür. Auf ihrer Schulter ist ein Schild aufgenäht, Interpreter, Dolmetscherin. Sie sieht an dir vorbei in die Küche, zur Schublade neben dem Herd.
gerda46: Klemmt die immer noch?
> Es ist Gerda Blumenfeld. Sie war elf, als sie in deinem Keller auf einem zugedeckten Klavier geübt hat, damit es keiner hört.
{wenn papiere_alle}-> beisammen
gerda46: Der letzte Brief ist vom Oktober 1941. Fünfundzwanzig Wörter, mehr hat das Rote Kreuz nicht befördert. „Wir verreisen. Vater nimmt Werkzeug mit.“ Heinz wollte damals wissen, wohin.
{wenn papiere_gefasst}> Der Vater war da schon tot. Die Mutter hatte es im selben Brief geschrieben, aber so, dass man es erst beim dritten Lesen verstand. Sachsenhausen, im Winter davor.
> Sie hat im Dienst eine Liste gefunden. Ein Zug vom 24. Oktober 1941, Bahnhof Grunewald, nach Litzmannstadt, in das Ghetto im besetzten Łódź. [papiere_gefasst ? Ihre Mutter hatte die Nummer 412. | Ihre Eltern hatten die Nummern 411 und 412.] Danach kommt nichts mehr.
@ kueche +tisch | gerda46 l nah sitzt | du r sitzt
gerda46: Sie haben die Papiere gemacht. Ich muss das für mich wissen, nicht für die Akte. Welches hat gefehlt?
?? Sie hat einen Bleistift in der Hand. Was sagst du?
? „Keins. Es waren alle da. Nur nie am selben Tag.“ {schuld -1}
?> Sie schreibt es auf wie einen Satz, den sie übersetzen muss. Dann streicht sie ihn durch. „Das gibt es auf Englisch nicht“, sagt sie.
? „Ich war zu langsam.“ {nerven +1, schuld -1}
?> Sie schüttelt den Kopf. „Sie waren einer“, sagt sie. „Auf der anderen Seite saßen acht Ämter.“
? Die Schublade aufmachen und ihr die Brille geben. {schuld -1, nerven -1}
?> „Die hat er geschliffen“, sagst du. Sie setzt sie auf und sieht zum Fenster. „Davon wird man ja blind“, sagt sie. Als sie unten über die Straße geht, hat sie sie immer noch auf.
-> ende
:beisammen
@ kueche +tisch | gerda46 l nah reicht | du r
{wenn papiere_schleifbank}gerda46: Vater schleift wieder, in Manchester, in einer Garage. Im Krieg waren es Linsen für Zielgeräte. Er sagt, bei jeder hat er gedacht: Hoffentlich nicht auf den Keller.
{wenn !papiere_schleifbank}gerda46: Vater packt in Manchester Brillen in Kartons, in einer Fabrik. Er sagt, sie sind schlecht geschliffen. Er sagt es jeden Tag, darum lassen sie ihn nur packen.
gerda46: Mutter zählt immer noch bis vier, wenn wir irgendwo einsteigen. Und Heinz will Flugzeuge bauen. Ausgerechnet.
> Dann legt sie ein Etui auf den Tisch.
gerda46: Das ist von ihm. Er sagt, die alte muss jetzt zu schwach sein. Er hat geraten, wie stark.
?? Das Etui liegt zwischen euch. Was tust du?
? Die neue Brille aufsetzen. {brille_neu, nerven -1}
?> Auf einmal hat jeder Ziegel auf der anderen Straßenseite eine Kante. „Er hat gut geraten“, sagst du. „Er hatte sieben Jahre Zeit zum Raten“, sagt sie.
? „Sagen Sie ihm, die alte geht noch.“ {brille_alt, nerven -1}
?> „Das glaubt er mir nie“, sagt sie. Also holst du sie. Ein Bügel ist mit Draht geflickt. Gerda zeichnet den Draht in ihr Dienstbuch ab, als Beweis.
-> ende
:wand
# Haken
@ buero +tisch | alte l +brief kopftuch | herr 62 weit | dame 74 weit | du r
> Bei der Jüdischen Gemeinde in der Oranienburger Straße hängen Zettel an der Wand, einer über dem anderen. Wer hat gesehen, wer weiß etwas, zuletzt wohnhaft. Auf dem Tisch liegen Listen. Man hat sie aus den Büros geholt, in denen damals alles aufgeschrieben wurde.
{wenn papiere_gefasst}> Blumenfeld, Kurt Israel, steht auf einer anderen Liste, Sachsenhausen, im Winter 1940. Die drei anderen stehen untereinander.
{wenn !papiere_gefasst}> Blumenfeld, Kurt Israel. Blumenfeld, Else Sara. Die Kinder stehen darunter.
> Gerda, vierzehn. Heinz, neun. Es ist der Zug vom 24. Oktober 1941 nach Litzmannstadt, in das Ghetto im besetzten Łódź. Hinter jedem Namen ist ein Haken. Die Haken sind sehr ordentlich.
?? Die Frau hinter dem Tisch fragt, ob du zur Familie gehörst. Was sagst du?
? „Sie haben bei mir im Keller gewohnt.“ {schuld -1}
?> Sie nimmt eine Karte und schreibt es auf, mit Straße und Monat. „Irgendwann fragt jemand“, sagt sie. „Dann ist es gut, wenn es dasteht.“
? „Nein. Ich habe nur die Papiere gemacht.“ {nerven +1}
?> „Welche?“, fragt sie. „Alle acht“, sagst du. Sie legt den Stift hin. „Acht“, sagt sie. „Für den Zug hat eins genügt.“
:ende
` },
{ id: 'eva50', ort: 'Berlin-Wilmersdorf', art: 'folge', zeit: '1950-02..1951-06', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Ortstermin
@ treppe | zuehlke50 l nah +buch | eva50 ml | du r
> Im Westen Berlins können Menschen, die unter Hitler beraubt wurden, ihre Sachen zurückverlangen. Sie müssen sie nur beschreiben können. Du bekommst Post vom Amt: Ortstermin in Wilmersdorf, zweiter Stock. Das Haus steht noch, als einziges in der Reihe. In den fünf Zimmern wohnen drei Familien.
> Vor der Tür putzt sich jemand gründlich die Schuhe ab.
zuehlke50: Herr Wieland! Das ist ja eine Freude. Ich mache jetzt die Rückgabe. Ich kenne die Sachen ja.
> Es ist dasselbe Klemmbrett. Er liest die Liste vor, seine eigene, fünfzehn Posten, und nennt zu jedem den Schätzpreis. Neben ihm steht eine junge Frau mit Baskenmütze und hakt nichts ab.
eva50: Eva Marcuse. Meine Eltern und mein Bruder sind 1943 in Amsterdam abgeholt worden. Ich war gerade unten im Käseladen, und Betty hat gesagt, ich sei ihre.
{wenn inventar_geschickt & inventar_heft}eva50: 1938 kam eine Kiste, ohne Absender. Darin war mein Schulheft. Ich wollte Kinderärztin werden, und die Lehrerin hat in Rot danebengeschrieben: Unwahrscheinlich. Ich bin im dritten Semester.
{wenn inventar_geschickt & !inventar_heft}eva50: 1938 kam eine Kiste, ohne Absender. Vater hat gesagt: In Berlin gibt es noch einen. Er hat nicht gesagt, einen was.
eva50: Sie haben danach hier gewohnt. Sie waren dabei, als er das aufgeschrieben hat. Wie war das?
?? Zühlke hat den Stift schon angesetzt. Was sagst du ihr?
? Ihr erzählen, wie es war, Zimmer für Zimmer. {liste_wahr, schuld -2, nerven +1}
?> Es dauert eine Stunde. Du fängst mit den vier kleinen Stühlen vor dem Sprechzimmer an. Zühlke schreibt mit, bis er merkt, dass er selbst darin vorkommt.
{wenn inventar_fluegel}? „Den Flügel habe ich noch. Er gehört Ihnen.“ {liste_wahr, schuld -2, geld -1}
?> „Ich habe kein Zimmer, in das er passt“, sagt sie. Abgeholt wird er für eine Schule in Schöneberg. Sie behält nur die Noten. „Nicht so laut“, liest sie. „Das war ich gar nicht. Das war immer Peter.“
{wenn inventar_dachboden}? „Auf dem Dachboden steht noch eine Kiste.“ {liste_wahr, schuld -2, nerven -1}
?> Hinter dem Schornstein steht sie, unter dem Tuch, das du daraufgelegt hast. Zühlke will sie öffnen und aufschreiben, was darin ist. „Nein“, sagt Eva Marcuse. Sie trägt sie allein hinunter, mit beiden Armen.
? „Das steht doch alles auf der Liste.“ {liste_schweigt, schuld +1}
?> Zühlke nickt dir dankbar zu. Sie nickt auch, sehr höflich. „Ja“, sagt sie. „Das hat der Hausmeister auch gesagt.“
{wenn inventar_rahmen}> An der Tür zum Kinderzimmer bleibt sie stehen. Die Striche sind noch da. Sie stellt sich mit den Fersen an das Holz und legt sich die Hand flach auf den Kopf. „Haben Sie einen Bleistift?“, fragt sie. Dann steht da: 1950. Neben Peters letztem Strich macht sie nichts.
{wenn !inventar_rahmen}> An der Tür zum Kinderzimmer bleibt sie stehen. Der Rahmen ist weiß, mehrere Schichten dick. Sie kratzt mit dem Daumennagel daran, bis ein Strich herauskommt, und dann eine Zahl. „Bleistift geht nicht weg“, sagt sie zu Zühlke. Er schreibt es auf, weil er nicht weiß, was er sonst tun soll.
= druck
# Was davon stimmt
> In West-Berlin galt seit Juli 1949 ein Gesetz über die Rückgabe von geraubtem Besitz. Die Listen, mit denen die Finanzämter den Hausrat aufgenommen hatten, waren nun oft der einzige Beweis. Aus Hannover ist belegt, dass in der Behörde, die danach zuständig war, auch Leute aus der alten Verwertungsstelle saßen.
> Aus den Niederlanden wurden 1942 bis 1944 mehr als hunderttausend jüdische Menschen in die Lager gebracht, die meisten über Westerbork. Eva Marcuse und Herr Zühlke sind erfunden.
` },
{ id: 'lorenz46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1947-10', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Kapern erst zum Schluss
@ stube | lorenz46 l nah +umschlag | du r
> Der Mann in der Tür atmet, als zählte er. Daran erkennst du ihn, noch bevor er die Mütze abnimmt. An den Händen hat er Druckerschwärze.
{wenn appell_gemeldet}> Er hinkt ein wenig. Zwei Zehen hat er auf dem Appellplatz gelassen, sagt er, die anderen acht habe er gegen den Willen der Verwaltung behalten.
lorenz46: Zwölf Jahre, wenn man das Moor mitzählt. Jetzt setze ich wieder, Zeitung und Fahrpläne. Bei den Fahrplänen muss man lügen, es fahren ja keine Züge.
{wenn appell_tochter}lorenz46: Die Wokrenterstraße gibt es nicht mehr, seit dem April zweiundvierzig. Grete war im Keller vom Nachbarhaus. Die Adresse kannst du also vergessen.
{wenn appell_tochter}> „Neun“, sagst du. Da lacht er, zum ersten Mal, seit du ihn kennst.
> Er zieht ein Blatt aus dem Umschlag, noch ein wenig feucht. Er hat es nachts gesetzt, in einer Schrift mit Schnörkeln. Königsberger Klopse, für vier Personen. Zwei Pfund Fleisch, vier Eier, ein Becher Sahne. Auf der Rückseite steht ein russischer Befehl über die Abgabe von Radios.
lorenz46: Fleisch habe ich keins. Eier auch nicht. Aber ich dachte, wir kochen das mal.
?? Er sieht zu deinem Herd. Was tust du?
? Den Topf holen. {nerven -2, klopse}
?> Es werden Klopse aus Graupen, altem Brot und einer Zwiebel. Statt Kapern nehmt ihr eingelegte Knospen von Kapuzinerkresse, das hat er im Moor gelernt. Er gibt sie hinein, ganz zum Schluss, und ihr steht beide am Herd, Schulter an Schulter, und keiner sagt etwas dazu.
? Das Blatt an die Wand hängen. „Das heben wir auf, bis es Fleisch gibt.“ {nerven -1, klopse}
?> Es hängt jahrelang über dem Herd. Besuch hält es für ein Rezept.
` },
{ id: 'grete46', ort: 'Berlin', art: 'folge', zeit: '1946-05..1947-11', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Herzschwäche
{wenn !appell_tochter}@ ruinen | grete46 l +brief | du r
{wenn !appell_tochter}> Am Rathaus hängen Zettel. Auf einem steht: Wer hat in Sachsenhausen neben dem Setzer Lorenz gestanden? Eine Woche lang gehst du daran vorbei. In der zweiten Woche steht jemand davor und klebt ihn wieder fest.
{wenn appell_tochter}@ stube | grete46 l nah +brief | du r
{wenn appell_tochter}> Sobald du wieder schreiben durftest, hast du nach Rostock geschrieben, in die Wokrenterstraße neun. Es war ein einziger Satz: Ich habe neben ihm gestanden. Neun Jahre nach jenem Sonntag kommt sie selbst.
> Grete ist dreiundzwanzig. In ihrer Tasche steckt der Brief, den das Lager damals geschickt hat. Er ist vorgedruckt, nur der Name ist mit der Hand eingesetzt.
grete46: Da steht Herzschwäche. Vater hatte kein schwaches Herz. Er hatte schwache Knie. Bitte, ist er umgefallen, oder hat er gestanden?
{wenn appell_tochter}?? Er hat dir damals gesagt, was du ihr schreiben sollst. Was sagst du?
{wenn !appell_tochter}?? Du hast an dem Tag geradeaus gesehen. Was sagst du ihr?
? „Er hat gestanden.“ {grete_gestanden, nerven +1}
?> Sie sieht dich lange an. „Das hat er Ihnen aufgetragen“, sagt sie. „So war er.“ Sie nimmt den Satz mit wie einen Mantel, der nicht passt, aber warm ist.
? „Er ist gefallen. Ich stand daneben und durfte nicht hinsehen.“ {grete_gefallen, schuld -1}
?> Sie nickt, mehrmals hintereinander. „Danke“, sagt sie. „Alle anderen haben mir gesagt, er hätte gestanden.“
{wenn appell_tochter}> Beim Gehen fragt sie, worüber man da redet, fünf Stunden lang. Über Klopse, sagst du. Die Kapern erst zum Schluss. Da muss sie sich doch noch einmal setzen.
` },
{ id: 'inge46', ort: 'Post aus England', art: 'folge', zeit: '1946-04..1948-06', held: 'alle', wenn: '!bei.haft', t: `
= brief
@ turnhalle | inge46 l nah +brief | fritz39 58 weit | pryce39 74 weit
~ Miss Pryce hat Ihre Adresse noch gehabt. Ich bin Inge Stern, Nummer 113, aus der Turnhalle an der Liverpool Street. Neben mir saß mein Bruder Fritz. Ich bin jetzt sechzehn und schreibe Deutsch nur noch mit Wörterbuch.
{wenn liverpool_zusammen | liverpool_getrennt}~ Ich konnte damals kein Englisch. Aber was Sie zu Mrs Dale gesagt haben, habe ich mir gemerkt, nur den Klang, wie bei einem Lied. Mit zwölf habe ich es verstanden.
{wenn liverpool_zusammen}~ They come together or not at all. Beide oder keins. Das habe ich nie gesagt. Mrs Dale hat wirklich nur ein Bett gehabt. Fritz hat drei Jahre am Fußende geschlafen, bis er zu lang war.
{wenn liverpool_getrennt}~ The girl is ready to go. Das Mädchen kann gehen. Fritz ist in ein Heim gekommen, dann auf einen Hof in Wales. Ich habe ihn 1943 wiedergefunden. Er hat Miss zu mir gesagt.
{wenn !liverpool_zusammen & !liverpool_getrennt}~ Uns hat an dem Tag keiner ans Seil geholt. Wir sind mit dem Bus gefahren und durften nebeneinander sitzen. In dem Heim waren wir sechs Jahre. Es war nicht schlimm. Es war nur für alle gleich.
{wenn liverpool_wahr}~ Eins von den anderen Kindern sagt, Sie haben ihm damals die Wahrheit gesagt, dass es keiner weiß. Es sagt, das war gut. Es hat dann nicht jeden Sonntag am Tor gestanden.
{wenn liverpool_sanft}~ Eins von den anderen Kindern hat zwei Jahre lang jeden Sonntag am Tor gestanden. Ein Mann hatte gesagt: bald.
~ Mutti hat bis November 1941 geschrieben.
{wenn liverpool_zusammen}?? Unten steht noch eine Frage: „Haben Sie den Satz erfunden?“ Was schreibst du zurück?
{wenn liverpool_getrennt}?? Unten steht noch eine Frage: „War es Mrs Dale, die das so gesagt hat, oder waren Sie es?“ Was schreibst du zurück?
{wenn !liverpool_zusammen & !liverpool_getrennt}?? Unten steht noch eine Frage: „Sie waren der Letzte, der uns etwas auf Deutsch gefragt hat. Was war es?“ Was schreibst du zurück?
{wenn liverpool_zusammen}? „Ja. Er ist von mir.“ {satz_gestanden, nerven -1}
?> Es kommt eine Postkarte mit einem gezeichneten Bett, aus dem vier Füße sehen. Darunter steht in einer Jungenschrift, auf Englisch: Guter Satz.
{wenn liverpool_zusammen}? „Sie haben es gesagt. Mit der Hand. Ich habe nur übersetzt.“ {satz_gestanden, nerven -1}
?> Zurück kommt ein Foto. Zwei lange junge Leute stehen vor einem Gartenzaun und blinzeln. Man muss genau hinsehen, dann sieht man, dass sie sich an der Hand halten.
{wenn liverpool_getrennt}? „Sie hat nach einem Kind gefragt. Den Satz habe ich gesagt.“ {satz_gestanden, schuld -2}
?> Lange kommt nichts. Dann schreibt sie: „Danke. Bisher war es immer keiner.“
{wenn liverpool_getrennt}? „Ich kann mich nicht erinnern.“ {satz_gelogen, schuld +1}
?> Sie antwortet sofort, sehr höflich. Das mache nichts. Höflich habe sie in England als Erstes gelernt.
{wenn !liverpool_zusammen & !liverpool_getrennt}? „Ob ihr zusammengehört.“ {nerven -1}
?> „Und was haben wir gesagt?“, schreibt sie. Du schreibst zurück: Ja. Es ist der kürzeste Brief, den du je über das Meer geschickt hast.
{wenn !liverpool_zusammen & !liverpool_getrennt}? „Ich weiß es auch nicht mehr.“ {nerven +1}
?> „Dann sind wir schon drei“, schreibt sie. „Fritz weiß es auch nicht.“
` },
{ id: 'peter46', ort: 'Berlin', art: 'folge', zeit: '1946-02..1947', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland', t: `
@ stube | peter46 l nah ernst +hut | du r
> Ein Flight Lieutenant der Royal Air Force bringt dir etwas zurück. Es ist eine Fliegerhaube aus Leder, am Kinn genäht. Du erkennst zuerst die Naht und dann Peter.
{wenn peter_drueben}peter46: Aus Eger nach Prag, aus Prag nach Polen, dann übers Meer. Immer mit der Haube. In Krakau hat mir einer Brot dafür geboten.
{wenn peter_bahn}peter46: Prag, Polen, dann übers Meer. Ich hätte lieber fliegen gelernt, wie man über die Grenze kommt. Aber der Zug war auch ganz schön.
> Er ist Navigator geworden, denn fliegen ließ man einen Deutschen erst nicht. Seine Großmutter kam nach Theresienstadt. Sie war achtundsiebzig, und sie hatte nichts getan, außer seine Großmutter zu sein.
> Ihr geht zum Fenster. Der Himmel über Berlin ist voller Flugzeuge, und keines davon ist deutsch. Der Kontrollrat hat es verboten. Kein Deutscher darf mehr fliegen, auch nicht ohne Motor.
peter46: „Auch nicht ohne Motor.“ Das hab ich schon einmal gehört. Wie fühlt es sich denn an?
?? Er sagt es freundlich. Die Haube liegt zwischen euch auf dem Tisch. Was antwortest du?
? „So wie damals dir. Nur dass ich etwas dafür getan habe.“ {schuld -1, nerven +1}
?> Er sieht dich lange an. Dann schiebt er die Haube zu dir herüber. „Bis es wieder erlaubt ist“, sagt er. „Danach will ich sie zurück.“
? „Man sieht mehr nach oben als früher.“ {nerven -1}
?> „Ja“, sagt er. „Das hört auch nicht auf.“ Ihr seht beide nach oben. Eine Dakota kommt aus dem Westen, tief und langsam, und er sagt leise ihren Typ.
` },
{ id: 'sommer46', art: 'folge', zeit: '1946-02..1948', wenn: 'held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ stube abend +tisch | du ml nah +brief
> Ein Brief aus England, die Marke mit dem König, der Absender mit Firmenstempel: S. Sommerfeld, Candles, Coventry.
~ Sehr geehrter Herr Flugkapitän, ich lebe, und zwar gut. Kerzen braucht man überall, wo der Strom ausfällt, und dafür hat Ihre Luftwaffe freundlich gesorgt.
~ Am 14. November 1940 ist mein Lager abgebrannt. Zwei Tonnen Paraffin, es muss das hellste Feuer der ganzen Stadt gewesen sein. Ich stand auf der Straße und dachte an den Abend, als wir über das Lichtband geflogen sind, Sie vorn und ich hinten.
~ Meine Schwester war noch in Frankfurt. Ihr Visum hätte im September 1939 begonnen. Ich zünde am Freitag zwei an, wie es sich gehört, und eine für sie, und die ist umsonst. Ihr Siegfried Sommerfeld
{wenn coventry}?? Du weißt, wo du am 14. November 1940 warst. Du warst auch in Coventry, nur höher. Was schreibst du ihm?
{wenn !coventry}?? Unten ist noch Platz auf dem Bogen, als hätte er ihn für die Antwort gelassen. Was schreibst du ihm?
{wenn coventry}? Dass du es warst. {schuld -1, nerven +1}
?> Es dauert drei Monate. Dann kommt ein Paket. Darin liegt eine einzige Kerze, unbenutzt, und ein Zettel. „Ich wusste es nicht“, steht darauf. „Jetzt weiß ich nicht, was ich damit machen soll. Machen Sie etwas damit.“
{wenn coventry}? Dass es dich freut, dass er lebt. Mehr nicht. {schuld +1, luegen +1}
?> Zu Weihnachten kommt eine Schachtel Kerzen, wie früher. Du stellst sie in den Schrank. Du zündest keine davon an.
{wenn !coventry}? Dass du dich an das Mädchen in Reihe eins erinnerst, und an seine Hand um den Koffer. {nerven -1}
?> Zu Weihnachten kommt eine Schachtel Kerzen, wie früher. Obenauf liegt eine Karte: „Einfach, nicht hin und zurück.“
{wenn !coventry}? Dass du die Kerzen von damals noch hast. {luegen +1, nerven -1}
?> Du hast sie im Winter 1945 verbrannt, zum Lesen und dann zum Kochen. Er schickt neue. Er hat es dem Satz wohl angesehen.
` },
{ id: 'berger46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland', t: `
@ buero | berger46 l nah +brief | beamter 46 weit | du r
> Frau Berger ist aus London gekommen, mit einer Blechdose für Kekse. In der Dose liegen zweihundertelf Durchschläge, nach Datum geordnet. „Herzschwäche“ steht auf den meisten.
berger46: Ein Beamter fragt mich, ob ich das nicht erfunden habe. Es seien ja nur Kopien. Ich habe ihm gesagt: Junger Mann, das ist der Sinn einer Kopie.
> Zwei von denen, die unterschrieben haben, leben noch. Einer hat ein Gemüsegeschäft. Damit das Papier als echt gilt, muss jemand bezeugen, wann es Berlin verlassen hat.
?? Sie braucht deine Unterschrift. Darunter wird stehen, dass du 1936 mit falschem Pass gekommen bist. Unterschreibst du?
? Ja. {schuld -1, ruf_presse +1}
?> Der Gemüsehändler bekommt vier Jahre. Als er hört, wie viele Durchschläge es sind, sagt er: „So viele waren das?“ Frau Berger liest ihm die Namen vor, alle. Sie braucht dafür keine Brille und kein Papier.
? „Reicht nicht Ihr Wort?“ {schuld +1}
?> „Mein Wort habe ich 1936 getippt“, sagt sie. „Zweihundertelfmal.“ Sie nimmt ihre Dose wieder mit. Das Verfahren wird im Herbst eingestellt.
` },
{ id: 'lueders46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1949', wenn: '(lueders_genannt | lueders_verschwiegen) & held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
@ stube | lueders46 l nah lacht | du r nah
> Günther Lüders steht vor deiner Tür. Das Halstuch ist grau geworden, und der linke Ärmel ist leer. Er war in Stalingrad, sagt er, einmal hin und einmal zurück, das können nicht viele sagen.
{wenn manz_lueders}lueders46: Madrid, November sechsunddreißig. Du bist mir von vorn durch die Scheibe gekommen, du Hund. Ich habe gewinkt. Hast du das gesehen?
{wenn lueders_genannt}> Er legt ein altes Heft auf den Tisch, vom Völkerbund, auf Französisch. Seite vierzehn. Sechs Männer essen Melone. Unter dem Bild steht: „2. v. l.: G. Lueders“.
{wenn lueders_genannt}lueders46: Das kann nur einer gewesen sein, der mich kennt. Sie haben mich eine Woche lang verhört, ob ich die Kommunisten beliefere. Mit Melonen.
{wenn lueders_verschwiegen}lueders46: Es gab da ein Bild von uns, in Genf. Sechs Mann mit Melone. Bei fünfen stand der Name drunter. Bei mir stand: unbekannt. Ich habe mich immer gefragt, wem ich das verdanke.
> Dann hält er die Hand auf. Es sind noch zwanzig Mark offen, sagt er, seit dem Sommer 1928.
{wenn lueders_genannt}?? Er lacht dabei, aber er hat die Frage nicht vergessen. Warst du es? Was sagst du?
{wenn lueders_verschwiegen}?? Er weiß es längst, man sieht es ihm an. Was sagst du?
{wenn lueders_genannt}? „Ja. Ich habe ihnen deinen Namen gegeben.“ {schuld -2}
?> Er sieht das Bild noch einmal an. „Es ist das einzige Mal, dass einer die Wahrheit über mich in ein Buch geschrieben hat“, sagt er. „In meiner Akte steht: verreist.“ Die zwanzig Mark nimmt er trotzdem.
{wenn lueders_genannt}? „Keine Ahnung, wer das war.“ {schuld +1}
?> „Nein“, sagt er. „Woher auch.“ Er steckt das Heft ein. Die zwanzig Mark lässt er auf dem Tisch liegen, und du weißt, dass er sie dir damit zum zweiten Mal geliehen hat.
{wenn lueders_verschwiegen}? Ihm zwanzig Mark geben. Und eine Zigarette obendrauf. {geld -1, nerven -2}
?> Zwanzig Mark sind heute ein halbes Brot. Er faltet sie in das Halstuch. „Jetzt sind wir quitt“, sagt er. Es klingt, als täte es ihm leid.
{wenn lueders_verschwiegen}? „Die Melone war im August. Das hätte ich fast verraten.“ {nerven -2}
?> Er lacht, bis er sich setzen muss. Dann wird er still. „Unter uns war ein Markt“, sagt er. „An dem Tag. Oder an einem anderen.“
` },
{ id: 'calder46', art: 'folge', zeit: '1946-03-20..1947-06', wenn: '(calder_name | calder_ohne) & held = hannes & hannes.lebt & !bei.haft', t: `
@ zelt +tisch | calder46 l nah +buch | du r
> Miss Calder trägt jetzt eine Uniform mit einem Schild auf der Schulter, darauf steht „War Correspondent“. Sie kommt aus Nürnberg. Dort sitzt Göring auf der Anklagebank, und man hat ihn auch nach Spanien gefragt.
calder46: Er war sehr zufrieden damit. Dort habe er endlich im Ernstfall prüfen können, ob das Material etwas taugt. Material! Ich habe Frau Arrieta gefragt, ob ich ihr das übersetzen soll.
> Sie stellt ihre Tasche auf den Tisch. Die Brandbombe ist noch darin, zwei Pfund schwer. Sie benutzt sie als Briefbeschwerer.
{wenn calder_name}calder46: Sie haben mir damals Ihren Namen gegeben. Ich habe seither viele Deutsche gefragt. Die meisten geben mir eine Dienstnummer.
{wenn calder_ohne}calder46: „Ein Reisender, der die Gegend kennt.“ Ich habe mich oft gefragt, was passiert wäre, wenn da ein Name gestanden hätte.
?? Sie schiebt dir die Bombe hin. Sie will sie nicht mehr mitnehmen. Was tust du?
? Sie behalten. {rheindorf #bombe, nerven +1}
?> Sie steht auf deinem Fensterbrett, mit der Schrift nach vorn. Besucher halten sie für eine Kerze. Manchmal sagst du es ihnen.
? Ihr raten, sie nach Guernica zu schicken. {schuld -1}
?> Sie schickt sie wirklich hin. Der spanische Zoll hält das Paket zwei Jahre lang fest. In Francos Spanien haben immer noch die Basken selbst die Stadt angezündet, und ein Beweis ist dort Schmuggelware.
` },
{ id: 'aspern46', ort: 'Wien', art: 'folge', zeit: '1946-04..1949', wenn: '(aspern_verbrannt | aspern_liste) & held = hannes & hannes.lebt & !bei.haft & !bei.england', t: `
@ kueche +tisch | mechw46 l nah | du r nah
> Swoboda hat dich gefunden, über drei Ämter und einen Vetter. Er repariert jetzt in Wien Fahrräder für die Russen. Er hat eine Frau mitgebracht, die im Flur stehen geblieben ist.
{wenn aspern_verbrannt}@ kueche +tisch | wienerin46 l nah ernst | mechw46 40 | du r nah
{wenn aspern_verbrannt & aspern_luecke}wienerin46: Steiner. Ich bin im letzten Fenster gesessen, mit dem Hut vorm Gesicht. Zwei Meter vor dem Zaun sind wir weggekommen. Ich wollt nur einmal wissen, wer so schlecht rollen kann.
{wenn aspern_verbrannt & !aspern_luecke}wienerin46: Steiner. Ich war in der Maschine, die nicht mehr weggekommen ist. Mich haben s' nach drei Wochen gehen lassen. Meine Schwester haben s' nie gefunden, weil niemand g'wusst hat, wo sie wohnt. Der Herr Swoboda sagt, das war der Ofen.
{wenn aspern_verbrannt}> Die Schwester lebt in Haifa und hat eine Tochter. In der Familie benennt man Kinder nach den Toten. Dieses Kind heißt nach niemandem.
{wenn aspern_liste}@ kueche +tisch | wienerin46 l nah traurig | mechw46 40 seite | du r nah
{wenn aspern_liste & aspern_luecke}wienerin46: Steiner. Ich war in der Maschine, die noch weggekommen ist. Meine Adresse ist auf einer Liste gestanden. Dort hat meine Schwester gewohnt.
{wenn aspern_liste & !aspern_luecke}wienerin46: Steiner. Sie haben sich damals vor uns hingestellt. Ich bin noch drei Wochen gesessen. Meine Schwester haben s' in derselben Nacht geholt. Von ihr hab ich keinen Brief.
{wenn aspern_liste}mechw46: Ich hab ihr gesagt, dass ich die Liste hingetragen hab. Und dass Sie daneben gestanden sind. Sie wollt nur einmal sehen, wie die Leut ausschauen.
{wenn aspern_verbrannt}?? Swoboda strahlt, als hätte er sie dir geschenkt. Was tust du?
{wenn aspern_liste}?? Sie sieht dich an, nicht böse, nur sehr genau. Was tust du?
{wenn aspern_verbrannt}? Kaffee machen, echten, den letzten. {nerven -2, schuld -1}
?> Ihr sitzt zu dritt und redet über Hüte. Beim Abschied sagt sie, die Tulpen damals seien von den Gleisen am Naschmarkt gewesen, die Mädchen hätten sie bezahlt bekommen. Das habe sie immer jemandem erzählen wollen.
{wenn aspern_verbrannt}? „Es war nur ein Blatt Papier.“ {schuld -1}
?> „Ja“, sagt sie. „Das war's immer.“
{wenn aspern_liste}? „Ich habe gesagt, er soll sie ihm geben. Er wollte nicht.“ {schuld -1, nerven +1}
?> Swoboda macht den Mund auf und wieder zu. Sie nickt. „Danke“, sagt sie, und es ist kein freundliches Wort. Es klingt wie ein Stempel.
{wenn aspern_liste}? Nichts sagen und dich ansehen lassen. {schuld +1, nerven +1}
?> Es dauert vielleicht eine Minute. Dann setzt sie den Hut wieder auf und sagt zu Swoboda, sie habe es sich anders vorgestellt. Größer.
` },
{ id: 'tomas46', art: 'folge', zeit: '1946..1949', wenn: 'prag & (prag_junge | prag_leer | prag_geld) & held = hannes & hannes.lebt & !bei.haft', t: `
@ stube | tomas46 l nah | du r nah
{wenn prag_junge}> Ein junger Mann in britischer Uniform fragt nach dir. Er war Funker in einer tschechischen Bomberstaffel. Er heißt Tomáš. Alle sagen Tom zu ihm, außer einer Frau in Kent, die es einmal dreimal versucht und dann behalten hat.
{wenn prag_junge}tomas46: Sitz siebzehn, am Gang. Ich bin seitdem zweiunddreißigmal wieder über Deutschland geflogen, bei Nacht. Ich habe jedes Mal die Vorhänge gesucht.
{wenn prag_junge}> Er war in Prag. In der Wohnung wohnen andere. Von seiner Mutter gibt es eine Karteikarte in Theresienstadt, mit einem zweiten Datum darauf und einem Pfeil nach Osten.
{wenn prag_geld | prag_leer}> Ein junger Mann in britischer Uniform fragt nach dir. Du kennst ihn nicht. Er ist nicht der, den du einen Augenblick lang erwartet hast.
{wenn prag_geld | prag_leer}tomas46: Ich heiße Tomáš. Ich stand an Ihrer Leiter. Vier Tage später hat mich ein anderer mitgenommen, ein Engländer, in einem Zug. Ich dachte, das sollten Sie wissen. Meine Mutter hat gesagt, Sie sahen aus wie einer, der es wissen will.
{wenn prag_geld | prag_leer}> Sie selbst ist in Prag geblieben. Es gibt eine Karteikarte in Theresienstadt, mit einem zweiten Datum darauf und einem Pfeil nach Osten.
?? Er steht noch, obwohl ein Stuhl frei ist. Was tust du?
? Ihm erzählen, was sie an dem Morgen gesagt hat. {nerven -1, schuld -1}
?> Du weißt es noch, jedes Wort. „Er wird sagen, er heißt Tom. Lassen Sie ihn nicht.“ Er schreibt es auf, auf Tschechisch, in ein Funkbuch, zwischen lauter Zahlen.
? Ihm den Stuhl hinschieben und Suppe hinstellen. {nerven -1}
?> Er isst zwei Teller. Den Schal hat er noch, sagt er, er sei nur nicht mehr zu sehen. Er hat ihn aufgetrennt und als Futter in die Uniform genäht.
` },
{ id: 'ruth47', art: 'folge', zeit: '1946-06..1949', held: 'alle', wenn: 'kindertransport & ruth.lebt & !bei.haft', rolle: { schwester_: 'fort: ruth', bruder_: 'fort: emil' }, t: `
@ bahnhof | schwester_ l nah +koffer | bruder_ 40 nah +koffer | du r
> Ruth ist aus England gekommen, für zwei Wochen, mit dem kleinen Koffer von damals. Emil ist dabei. Er ist größer als sie. Als du ihn begrüßt, sieht er zu seiner Schwester, und sie übersetzt.
schwester_: Er hat alles vergessen. Das Deutsche, meine ich. Bis auf ein Wort. Er weiß nicht, was es heißt, und ich sag es ihm nicht. Er sagt immer: Stempel.
{wenn stempel_stendal}> Unter der Bank habe es nach Öl gerochen, sagt sie, vier Stunden lang. In Stendal habe eine Hand ein Papier hereingereicht, und einen Becher. „Der Kaffee war furchtbar“, sagt sie. „Ich trinke bis heute keinen anderen.“
{wenn stempel_berlin}> Sie hat dich die Treppe hinaufrennen sehen, sagt sie. Emil habe gefragt, ob das der Mann mit der Taschenlampe sei.
@ friedhof | schwester_ l nah hinten | bruder_ 40 hinten | du r hinten
> Sie fragt nicht nach den Eltern. Sie hat die Liste selbst gelesen, in einem Büro in London, unter B. Ihr geht zu dem Haus, in dem sie gewohnt haben. Es steht nicht mehr. Emil hebt etwas auf, es ist nur ein Stück Kachel.
?? In ihrem Koffer liegen noch die beiden Nummern, an den Schnüren. Ruth weiß nicht, wohin damit. Was sagst du?
? „Heb sie auf. Emil wird einmal fragen.“ {schuld -1}
?> „Er fragt nie“, sagt sie. 1954 schreibt sie dir: Er hat gefragt. Seine kleine Tochter hat die Nummer gefunden und wollte wissen, ob Papa einmal ein Paket war.
? „Lass sie hier, wenn du willst.“ {nummern #nummern, nerven +1}
?> Sie legt sie auf deinen Küchentisch, seine und ihre, ordentlich nebeneinander. Am letzten Tag nimmt sie eine wieder mit. Es ist die von Emil.
` },
{ id: 'zoo55', ort: 'Berlin', art: 'folge', zeit: '1954-04..1955-10', wenn: 'war.schildkroete37 & held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.england', t: `
# Reptilienhaus, zweiter Versuch
@ flugplatz +zaun | schildkroete 54 92 s100 | menge 78 60 s50 | du l nah
> Der Berliner Zoo hat wieder ein Reptilienhaus, nur das Dach ist noch aus Brettern. Davor liegt in der Sonne ein Stein. Der Stein hat einen weißen Kratzer und ein Schild: „Sultanine. Riesenschildkröte. Eine der 91 Überlebenden.“
{wenn sultanine_kohl | sultanine_karten}> Auf dem Zaun sitzt ein alter Mann mit einem Hut wie eine Scheibe. Er hat dich schon vom Eingang aus gesehen.
{wenn sultanine_kohl | sultanine_karten}luedecke43 (lacht): Hundertachtundzwanzig, Herr Kapitän! Ich habe damals gesagt, den Jetzigen übersteht sie auch. Zehn Jahre ist der tot. Und sie, sie hat gerade gefrühstückt!
{wenn !sultanine_kohl & !sultanine_karten}> Lüdecke ist im letzten Winter gestorben, sagt der neue Wärter. Bis zuletzt hat er jedem dieselbe Geschichte erzählt, mit vierzig Salatköpfen und einem Hut. Am Ende hat er immer gesagt: Und den Jetzigen, den hat sie auch überstanden.
> Ein Kind klopft an den Panzer und fragt, wie sie hierhergekommen ist. „Geflogen“, sagst du. Das Kind sieht dich an, wie man einen alten Mann ansieht.
?? In deiner Tasche ist ein halber Kopf Salat, du hast ihn vorhin gekauft und nicht gewusst, warum. Was tust du?
? Ihn ihr geben. {nerven -2}
?> Sie macht erst das linke Auge auf, dann das rechte. Dann kaut sie, sehr lange, und sieht dabei an dir vorbei, zum Himmel. Sie will ja immer ans Licht.
? Ihn dem Kind geben, damit es sie füttert. {nerven -2}
?> Das Kind hält das Blatt mit beiden Händen und hört auf zu atmen, als sie den Kopf hebt. Es wird das noch jemandem erzählen, wenn wieder ein ganz anderer Jetziger dran ist. Sultanine wahrscheinlich auch.
` },
{ id: 'bogen_wahl', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'wahlflug | himmelswort', t: `
= druck
@ flugplatz flach | menge 40 99 s130 vorn | ju52 60 34 s110 g-24
# Haben Sie die NSDAP oder ihre Kandidaten unterstützt, durch Arbeit, Geld oder Sachleistung?
> [motorschaden ? Vier Wochen Miete, zwanzig Städte, ein Kartoffelacker. | [wahlflug ? Vier Wochen Miete, zwanzig Städte, bar im Voraus. | Ein Name aus Rauch, vier Kilometer lang.]]
?? Gemeint ist das Jahr 1932. Was schreibst du?
? Den Betrag, auf die Mark genau. {schuld -1} -> ende
?> Der Beisitzer rechnet nach, wie viele Plakate das gewesen sind. Bei achttausend hört er auf.
? „Nur beruflich.“ {luegen +1} -> ende
?> „Wie alle“, sagt der Vorsitzende. Zum ersten Mal sieht er müde aus.
{wenn motorschaden}? Dass du mit Absicht auf dem Kartoffelacker gelandet bist. -> acker
:acker
> Zum ersten Mal lacht jemand in diesem Raum. Dann fragt der Beisitzer, ob es dafür Zeugen gebe, und du denkst an die Kühe.
` },
{ id: 'bogen_ahnen', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'ahnen_gefaelscht | ahnen_luecke', t: `
= druck
@ amt flach +schreibtisch | beamter 40 barhaupt
# Haben Sie jemals falsche Angaben über Ihre Abstammung gemacht?
> [ahnen_gefaelscht ? Im Ahnenpass steht ein Gutsherr, den es nie gab. | Im Ahnenpass steht ein Strich.] [wahr.grossvater = musiker & grossvater_brief ? [held = hannes ? In deiner Brieftasche steckt der Umschlag deiner Mutter. | In der Blechdose liegt noch Mathildes Umschlag.] | ]
?? [ahnen_gefaelscht ? 1935 solltest du beweisen, dass keiner deiner Großväter Jude war, und du hast einen erfunden. | 1935 solltest du beweisen, dass keiner deiner Großväter Jude war, und du konntest es nicht.] Was schreibst du heute?
? „Einmal. Es hat funktioniert.“ {} -> ende
?> Der Vorsitzende liest es zweimal und sucht auf dem Bogen das passende Kästchen. Es gibt keines.
{wenn wahr.grossvater = musiker & grossvater_brief}? Den Namen deines Großvaters: Samuel. {schuld -1} -> samuel
? Nichts. Du lässt die Frage aus. {luegen +1} -> ende
?> Der Vorsitzende blättert weiter. Heute haben schon elf andere diese Zeile ausgelassen.
:samuel
> Es ist das erste Mal, dass ihn jemand in ein Formular schreibt. Der Vorsitzende fragt, wie man das buchstabiert.
` },
{ id: 'bogen_lipezk', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-03..1950', bei: 'bogen', held: 'alle', wenn: 'falscher_name', t: `
= druck
@ wald birken flach | doppel 56 74 s110 boden steht
# Haben Sie jemals einen anderen Namen geführt? Wo, und zu welchem Zweck?
? Lipezk, 1925. Den Namen hinschreiben. {} -> ende
?> Der Beisitzer fragt, was Deutsche 1925 in Russland zu fliegen hatten. Du sagst es ihm. Er schreibt es nicht auf, weil es ihm keiner glauben würde.
? „Nein.“ -> luege
${LUEGE('falscher_name').replace(/:leer[^]*$/, '')}` },
{ id: 'saal_gut', ort: 'Vor der Kammer', zeit: '1946..1955', bei: 'bogen', held: 'alle', gew: 3, wenn: 'schluessel_heim | beutefallschirm | ostsee_gerettet | rammen_verhindert | kreta_gewarnt | november_geholfen | freigabe_nein | mutter_gesagt | liste_verbrannt | weisse_fahne | schueler_verteidigt | hof_zeichen & !hof_dritt | hat_mitgenommen | grippe_geflogen | bruch_geholfen | nl_wasser & wahr.arthur = ja | (nl_bein | nl_beinab) & elsbeth.da & held != elsbeth & ehe != elsbeth & !egon_verraten & !egon_gemeldet', t: `
@ gericht | herr 24 weit sitzt hinten barhaupt | frau 36 weit sitzt hinten | du r nah
> Hinten im Raum steht jemand auf und wartet, bis es still ist.
% zettel 9 schluessel_heim, flieger 9 beutefallschirm, kind 9 ostsee_gerettet, junge 9 rammen_verhindert, kreta 9 kreta_gewarnt, dame 9 november_geholfen, schueler 6 freigabe_nein, mutter 6 mutter_gesagt, liste 9 liste_verbrannt, dorf 9 weisse_fahne, segler 6 schueler_verteidigt, hof 6 hof_zeichen&!hof_dritt, kiste 6 hat_mitgenommen, serum 3 grippe_geflogen, moor 3 bruch_geholfen, flasche 9 nl_wasser&wahr.arthur=ja, bein 9 (nl_bein|nl_beinab)&elsbeth.da&held!=elsbeth&ehe!=elsbeth&!egon_verraten&!egon_gemeldet
:zettel
@ gericht | arbeiter l alt | du r
> Ein Mann mit einem steifen Arm. Er faltet einen Zettel auseinander, der an den Kanten durchsichtig geworden ist. „Geht heim“, liest er vor, „ihr werdet beschossen, heute noch.“ Neunundneunzig andere, sagt er, hätten das auch gern hier vorgelesen. Manche leben sogar noch.
-> ende
:hof
@ gericht | alter_ l nah | du r
> Ein alter Buchdrucker mit einem Stock. Er sei im Sommer 1933 im Columbia-Haus gewesen, sagt er, und im Kreis gegangen. Zweimal habe über ihnen ein Flugzeug gestottert, dreimal kurz, und der Mann vor ihm habe angefangen, anders zu gehen. „Da haben wir gewusst, dass es draußen noch einen gibt.“
-> ende
:flieger
@ gericht | ami l schiff froh | du r
> Ein Mann aus Ohio. Er sagt, er sei wegen eines Apfelbaums gekommen.
-> ende
:kind
@ gericht | maedchen l | du r
> Ein Mädchen von zwölf Jahren. Es fragt, ob das Flugboot noch fliegt.
-> ende
:junge
@ gericht | herr l froh barhaupt | du r
> Der Jüngste von denen, die rammen sollten. Er ist jetzt Lehrer. Er hält eine Zündkerze in der Hand. Sie ist trocken.
-> ende
:kreta
@ gericht | baeuerin l | du r
> Eine alte Frau in Schwarz, aus Kreta, mit einem Dolmetscher, den sie nicht braucht. Sie legt einen Korb Orangen auf den Tisch der Kammer und geht.
-> ende
:dame
@ gericht | alte l reicht mantel | du r
> Die alte Frau aus der Novembernacht, aus dem Wagen. Sie legt Geld auf den Tisch, abgezählt. Es fehlten damals dreißig Pfennig, sagt sie.
-> ende
:schueler
@ gericht | herr l barhaupt | du r
> Er hat zwei Söhne und ein steifes Lächeln. „Sie haben mir 1917 die Karriere ruiniert“, sagt er. „Ich wollte mich bedanken.“
-> ende
:mutter
@ gericht | alte ml mantel | du r
> Die Mutter des Schülers aus Lipezk, sehr alt geworden. „Er hat mir gesagt, wo mein Sohn liegt“, sagt sie. „Das hat sonst keiner.“
-> ende
:liste
@ gericht | herr l homburg | du r
> Ein Herr, den du noch nie gesehen hast. Er sagt, er habe auf Egons Liste gestanden, und er habe erfahren, wer sie verbrannt hat.
-> ende
:dorf
@ gericht | alter_ l | du r
> Der Bürgermeister, mit einem gefalteten Bettlaken. Seine Frau will es zurück, sagt er, aber erst nach dem Urteil.
-> ende
:segler
@ gericht | herr l leder barhaupt froh | du r
> Der Schüler, der nicht mehr fliegen durfte. Er lebt in Haifa und bildet Piloten aus. Er sagt, er sei an diesem Tag fünf Stunden oben geblieben, und das habe gereicht bis heute.
-> ende
:kiste
@ gericht | fremder l lacht | kiste 34 90 s90 | du r
> Er stellt keine Fragen und gibt keinen Namen an. Er hebt eine Kiste hoch, als gehöre er dazu, und zwinkert.
-> ende
:serum
@ gericht | arzt l | du r
> Ein Arzt aus Lille. Er sagt, das Serum sei damals zu spät gekommen, aber es sei gekommen.
-> ende
:moor
@ gericht | alter_ l nah | du r
> Ein Greis, der sich als Bruder vorstellt. „Er hat gesagt, einer sei hingelaufen“, sagt er. „1911. Ich wollte das Gesicht sehen.“
-> ende
:flasche
@ gericht | herr l barhaupt +flasche | du r
> Ein Engländer. Er stellt eine verbeulte deutsche Feldflasche auf den Tisch. Dreißig Jahre hat er gebraucht, um unter drei abgeschossenen Flugzeugen den Mann zu finden, der bei ihm geblieben ist, bis er schlief. Er heißt Arthur. [held = hannes & thiepval ? Du hast ihn 1932 auf einer Mauer gesucht, auf der er nie gestanden hat. | ]
-> ende
:bein
@ gericht | elsbeth l | du r
> Elsbeth von Rathen. Ihr Bruder, sagt sie, habe in zwei Kriegen kaum jemandem getraut. Einem schon. Der habe ihn hundertdreißig Meter weit gezogen und danach nie davon geredet.
` },
{ id: 'saal_schlecht', ort: 'Vor der Kammer', zeit: '1946..1955', bei: 'bogen', held: 'alle', gew: 3, wenn: 'riga_kolonne | kopf_bombe & !kopf_tor & kasulke.da | mob | rammen_erlaubt | landstrasse | freigabe | egon_verraten | willi_gelassen | dorf_akte | lene_operiert | sieg_behalten | versteck_nein | protokoll_schoen | egon_gemeldet | nl_wehrlos | nl_egonweg & elsbeth.da & held != elsbeth & ehe != elsbeth & egon.bez < 1', t: `
@ gericht | herr 24 weit sitzt hinten barhaupt | frau 36 weit sitzt hinten | du r nah angst
> Hinten im Raum steht jemand auf. Du weißt sofort, warum.
% uhr 9 riga_kolonne, dach 9 kopf_bombe&!kopf_tor&kasulke.da, baum 9 mob, bild 9 rammen_erlaubt, strasse 9 landstrasse, schuhe 6 freigabe, saal 9 egon_verraten&elsbeth.da, achtzig 9 willi_gelassen&willi.da, foto 9 dorf_akte, lene 9 lene_operiert&lene.da&held!=lene, sieg 3 sieg_behalten&lohmann.da, tuer 9 versteck_nein, bericht 5 protokoll_schoen, saal 9 egon_gemeldet&elsbeth.da, haende 9 nl_wehrlos, handschuh 9 nl_egonweg&elsbeth.da&held!=elsbeth&ehe!=elsbeth&egon.bez<1, irrtum 0.01
:irrtum
@ gericht | herr l homburg | du r
> Er wollte nur gehen. Es dauert eine Weile, bis du weiterschreiben kannst.
-> ende
:uhr
@ gericht | alte l mantel | du r
> Eine Frau aus Riga, die ein halbes Leben lang nirgends geblieben ist. Sie stellt eine Küchenuhr auf den Tisch. Die Uhr lag auf dem Handwagen, sagt sie, an dem Tag, an dem das Flugzeug kam. Sie fragt nicht, ob du es warst. Sie fragt, wie spät es ist.
-> ende
:dach
@ gericht | kasulke l mantel | du r
> Frau Kasulke von gegenüber. Sie habe bis 1919 an der Frankfurter Allee gewohnt, sagt sie, unter dem Dach. Mehr sagt sie nicht. Sie hat dich zwanzig Jahre lang im Treppenhaus gegrüßt und die ganze Zeit gewusst, bei welcher Staffel du warst.
-> ende
:haende
@ gericht | herr l barhaupt hebt | du r
> Ein Engländer. In jener Nacht im November 1916 waren sie zu dritt. Er sagt nichts. Er hebt beide Hände, langsam, bis über den Kopf, und lässt sie oben, bis der Vorsitzende ihn bittet, sich zu setzen.
-> ende
:handschuh
@ gericht | elsbeth l +handschuh | du r
> Elsbeth. Sie legt einen linken Handschuh auf den Tisch, Größe neun, englisches Futter. Den rechten, sagt sie, hat man ja damals gefunden.
-> ende
:baum
@ gericht | baeuerin l | du r
> Eine Frau aus dem Dorf mit dem Apfelbaum. Sie sagt nur, dass du auch da warst. Mehr sagt sie nicht, sie war auch da.
-> ende
:bild
@ gericht | alte l mantel traurig +brief | du r
> Eine Mutter hält ein Foto hoch. Es zeigt einen von denen, die rammen sollten. Er hat rosige Ohren.
-> ende
:strasse
@ gericht | poilu l schieber mantel zeigt | du r
> Ein Franzose mit einer Armprothese. Er zeigt auf eine Karte, auf eine Straße, auf eine Stelle an der Straße.
-> ende
:schuhe
@ gericht | alte l mantel | du r
> Eine alte Frau stellt ein Paar geputzte Schuhe auf den Tisch, Größe 41. Sie lagen in dem Koffer, der damals zurückkam.
-> ende
:saal
@ gericht | elsbeth l | du r
> Elsbeth. Sie legt die Rechnung für Egons Hinrichtung vor dich hin, mit dem Porto. Sie hat sie bezahlt.
-> ende
:achtzig
@ gericht | willi 20 weit | du r nah
> Willi. Er steht hinten an der Wand und zählt, ohne die Lippen zu bewegen. Bei achtzig setzt er sich.
-> ende
:foto
@ gericht | beamter ml barhaupt +brief | du r
> Der Beisitzer hat das Bild vor sich. Er fragt, wer der Mann links sei. Du sagst es ihm.
-> ende
:lene
@ gericht | lene ml zeigt | du r
> Lene. Sie sagt nichts, mit den Händen, sodass alle es sehen können.
-> ende
:sieg
@ gericht | lohmann l | du r
> Lohmann, mit Glatze. Er habe da noch etwas aus dem Jahr 1916 zu klären, sagt er, und dann winkt er ab. Es lohne sich nicht mehr.
-> ende
:tuer
@ gericht | du r nah hinten
> Niemand. Ein Stuhl ist frei geblieben, für den, dem du die Tür nicht aufgemacht hast. Alle sehen hin.
-> ende
:bericht
@ gericht | herr l barhaupt wunde | du r
> Ein Mann ohne Augenbrauen. Er sei der gewesen, der die Kanone nach deinem Bericht bedient habe.
` },
/* Begegnungen danach */
{ id: 'sow_verhoer', zeit: '1946..1949-08', bei: 'sow', gew: 2, t: `
@ buero nacht +schreibtisch | rotarmist l barhaupt muede | du r muede
> Zwei Uhr nachts. Der Müde schiebt dir ein Glas Tee hin. Er will einen Namen aus deiner Einheit, irgendeinen, der etwas getan hat. Dann dürftest du in die Küche, sagt er. In der Küche ist es warm, und wer dort arbeitet, überlebt den Winter.
?? Er hält den Stift schon in der Hand. Was sagst du?
? Den Namen von einem, der längst tot ist. {luegen +1} -> tot
? Den Namen von einem, der zwei Pritschen neben dir schläft. {sow_name, schuld +3} -> neben
? Nur deinen eigenen, wie jede Nacht. {nerven +2} -> eigen
:tot
> Er schreibt ihn auf. Drei Wochen lang schälst du Kartoffeln, dann hat jemand nachgesehen.
-> ende
:neben
> Am Abend ist die Pritsche leer. Du schälst Kartoffeln bis zum Frühjahr, und niemand setzt sich zu dir.
-> ende
:eigen
> Er schreibt ihn auf, zum neunzigsten Mal, und trinkt den Tee selbst.
` },
{ id: 'sow_ei', art: 'folge', zeit: '1945-12..1948-12', bei: 'sow', wenn: 'kufen_serum & held = hannes & hannes.lebt', t: `
= maschine
@ lager schnee | arztmischa l nah | du r muede
> Der neue Lagerarzt ist jung und trägt den Mantel offen, bei dreißig Grad Kälte. Er geht die Liste der Kranken durch und bleibt bei deinem Namen stehen. Dann bei dem Wort dahinter: Flieger.
arztmischa: Sie sprechen Russisch wie einer aus Fili. Waren Sie vor dem Krieg schon einmal hier? Im Winter? Mit einem Flugzeug ohne Räder?
> Du sagst, das sei lange her. Du sagst den Namen der Ärztin. Er knöpft den Kragen auf und zeigt dir am Hals eine Narbe, so klein wie eine Linse. Er war der, der nicht mehr schlucken konnte. Seine Mutter hat ihm die Geschichte jeden Winter erzählt, bis er Arzt wurde, damit sie damit aufhört.
{dann ei, nerven -3}
@ lager schnee nacht | du m nah sitzt
> Gesagt wird danach nichts mehr davon. Es wäre für beide gefährlich. Aber von da an stehst du auf der Liste für die Küche und nicht mehr auf der für den Wald. Und einmal, im Februar, liegt unter deiner Decke etwas in ein Tuch gewickelt. Es ist noch warm.
` },
{ id: 'sow_karte', zeit: '1946-06..1949-08', bei: 'sow', gew: 1, t: `
@ lager | haeftling 20 weit | haeftling 34 weit | du r +brief
> Zum ersten Mal dürft ihr schreiben, eine Karte vom Roten Kreuz, fünfundzwanzig Wörter. Der Bleistift geht von Hand zu Hand. Du bist als Vierzehnter dran.
?? In Berlin weiß seit dem Krieg niemand, ob du noch lebst. Was schreibst du?
? „Ich lebe. Wartet auf mich.“ {nerven -1}
?> Vier Monate später kommt eine Antwort, fünfundzwanzig Wörter. Eines davon ist „immer“.
? „Ich lebe. Wartet nicht.“ {nerven +1}
?> Es kommt trotzdem eine Antwort. Darin steht: „Das entscheidest nicht du.“
? Vom Wetter. Der Rest wird doch gestrichen. {luegen +1}
?> Vierundzwanzig Wörter über Schnee. Das fünfundzwanzigste ist dein Name, und den streicht keiner.
` },
{ id: 'persil', ort: 'Berlin', art: 'fest', zeit: '1946-05..1950', bei: 'bogen', rolle: { bittender: '(tiedge | dietz | maass | lohmann | egon) & da' }, t: `
@ treppe | bittender ml mantel barhaupt | du r
> $bittender.name steht im Flur, den Hut in beiden Händen. 
bittender: Nur ein paar Zeilen für die Kammer. Dass ich im Grunde immer dagegen war.
{wenn bittender = maass & maass_warnung}bittender: Einmal habe ich Sie angerufen. Ein einziges Mal. Das können Sie doch schreiben.
?? Mit deiner Unterschrift wäre die Sache erledigt. Was tust du?
? Du schreibst, was gewünscht wird. {persilschein ~bittender #persilschein, bittender.bez +2, luegen +1}
?> $bittender.name liest es noch im Flur und sieht mit jeder Zeile anständiger aus.
? Du schreibst, was war, nur das. {persilschein ~bittender, wissen +1}
?> Es sind vier Zeilen. $bittender.name faltet sie zusammen und sagt, $er(bittender) hätte auf mehr gehofft.
? Du schließt die Tür. {persil_nein, bittender.bez -2}
?> Eine Weile bleibt es draußen still. Dann gehen die Schritte die Treppe hinunter, Stufe für Stufe.
` },
{ id: 'fahrgeld47', art: 'folge', zeit: '1947-08..1948-06', held: 'alle', wenn: 'november_geholfen & !bei.haft & !bei.fern', t: `
@ treppe | hanna47 l nah | du r
> Vor deiner Tür steht eine junge Frau in einem Mantel, der für ein wärmeres Land gemacht ist. Sie sieht dich an, dann eine Adresse auf einem Zettel, dann wieder dich.
hanna47: Sie haben einen Wagen gehabt. Hinten hat es nach Benzin gerochen und nach Hund. Ich lag unter der Decke.
> Hanna Liebrecht ist jetzt achtzehn. Von der Haustür am Wannsee sind sie noch im Frühjahr 1939 nach Genua gefahren und von da mit dem Schiff nach Schanghai, weil man dort kein Visum brauchte. Im Juli hat ein amerikanisches Truppenschiff sie mit ein paar Hundert anderen zurückgebracht.
{wenn !glas_gestellt}-> rest
hanna47: Mein Vater kam im Januar aus Sachsenhausen. Er hat unterschrieben, dass er auswandert, und über den Rest hat er nie geredet. Er sagt, er sei an dem Abend selbst ausgestiegen. Stimmt das?
?? Sie fragt es im Treppenhaus, im Stehen, und wartet auf die Antwort. Was sagst du ihr?
? „Ja. Er hat den Schlafanzug geradegezogen und ist ausgestiegen.“ {schuld -1, hanna_wahr} -> rest
? „Ich habe angehalten. Ich hätte Gas geben können.“ {hanna_schuld} -> rest
:rest
{wenn glas_zufuss}hanna47: Den Weg vom Wagen bis zum Wannsee weiß ich noch. Sie haben mich getragen. Mein Vater hatte Ihren Mantel an, er hat ihn in Schanghai für einen Sack Reis verkauft. Das soll ich Ihnen sagen.
{wenn glas_heim & glas_sechs}hanna47: Und Herr Perl lässt grüßen. In Hongkew hat er an einer Kiste gesessen und Uhren repariert, für Chinesen und Japaner. Er sagt, Ihre geht nach, das habe er damals im Wagen gehört.
{wenn glas_vorbei}hanna47: Meine Mutter fragt manchmal nach dem Mann mit dem Koffer. Ob Sie später noch einmal vorbeigefahren sind.
{wenn glas_gast}hanna47: Ich habe gehustet, wissen Sie das noch? Und er hat gefragt, was das war. Und Sie haben gesagt: das Getriebe.
> Dann greift sie in die Manteltasche und zählt dir zwei Mark in die Hand, in alten Reichsmark, für die es gerade noch eine Zigarette gibt.
hanna47: Großmutter hat sich verrechnet. In Schanghai ist sie jeden Abend darauf zurückgekommen. Sie hat Ihnen zwei Mark zu wenig gegeben. Ich habe es ihr versprochen.
?? Sie hält dir die Münzen hin wie jemand, der neun Jahre dafür gebraucht hat. Was tust du?
? Das Geld nehmen und nachzählen. {fahrgeld_stimmt #mappe, schuld -1}
?> Du zählst laut, eins, zwei. „Stimmt“, sagst du. Sie atmet aus. Beim Kaffee fragt sie, ob du noch Auto fährst.
? „Behalten Sie es. Ich habe damals selbst nicht nachgezählt.“ {fahrgeld_zurueck}
?> „Das dürfen Sie nicht“, sagt sie und legt die Münzen auf das Treppengeländer. Dort liegen sie, bis die Hausmeisterin sie findet.
{wenn glas_loeffel}? Ihr den Löffel mit dem W geben. {loeffel_wolff, schuld -2} -> loeffel
-> ende
:loeffel
> Sie dreht ihn um und liest das W. „Wolffs, zweiter Stock“, sagt sie. „Die sind nicht nach Schanghai gefahren.“ Sie steckt den Löffel ein. Es ist jetzt der einzige von zwölf, von dem jemand weiß, wem er gehört hat.
` },
{ id: 'wielun46', ort: 'Vor der Kammer', art: 'folge', zeit: '1946-03..1950', bei: 'bogen', wenn: 'held = hannes & hannes.lebt', t: `
@ amt +schreibtisch | beamter l +buch | schreiber ml | du r mantel
> Der Beisitzer liest deinen Lebenslauf vor, und ein Schreiber tippt mit. Es geht schnell, bis er zum September 1939 kommt.
beamter: Einsatzort am 1. September. Hier steht … Wie spricht man das aus?
> Vor ihm liegt eine Karte von Polen. Er fährt mit dem Finger die Grenze entlang, zweimal. Dann klappt er sie zu.
beamter: Den Ort finde ich nicht. War das etwas Größeres?
{wenn wielun_spital | wielun_ort}> Sechzehntausend Leute, ein Marktplatz, eine Kirche. Du weißt noch, wie breit der Abstand zwischen zwei Dächern war.
{wenn wielun_acker | wielun_bombe}> Du hast nicht hineingeworfen. Du bist nur darübergeflogen und hast zugesehen, wie es die anderen taten.
?? In diesem Saal hat noch nie jemand von dieser Stadt gehört. Man könnte es dabei lassen. Was sagst du?
? „W, i, e, l, u, ń. Mit einem Strich über dem n.“ {wielun_gesagt, schuld -1, nerven +1}
?> Der Schreiber hat auf seiner Maschine keinen Strich für das n. Er malt ihn mit der Feder darüber. Dann fragt er leise, was dort war. Du sagst es ihm, und er schreibt es auf, obwohl es niemand verlangt hat.
? „Nein. Lassen Sie es weg.“ {wielun_weg, luegen +1}
?> Er streicht die Zeile, sehr gerade, mit dem Lineal. So steht der Krieg in deiner Akte: Er beginnt am 2. September.
` },
{ id: 'roske46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ strasse | roske46 l nah +eimer | du r mantel
> Auf einer Leiter vor einem Schaufenster steht ein Mann und putzt. Er putzt es von außen, geht hinein und putzt es von innen. Dann sieht er dich in der Scheibe.
roske46: Herr Wieland. Ich mache jetzt Fenster. Nach vorn und nach hinten.
> Es ist Roske, der elf Monate lang mit dem Rücken zu dir gesessen hat. Aus der Jacke zieht er ein Heft mit Wachstuchdeckel. Er hat aufgeschrieben, was er hinten gesehen hat, jedes Mal, mit Uhrzeit. Vorn stehen die Orte. Du kennst sie alle. Du hast sie nur nie so lange angesehen.
{wenn wielun_spital}> Auf der ersten Seite steht: Wieluń. Weiß. Alle in Weiß.
{wenn wielun_ort}> Auf der ersten Seite steht: Wieluń. Zwei Häuser. Der Schornstein hat am längsten gestanden.
{wenn duenk_zerst}> Auf einer der letzten steht: Zerstörer. Vier Minuten.
{wenn duenk_dampfer}> Auf einer der letzten steht: Dampfer mit Rädern. Das linke drehte sich noch.
roske46: Ich habe jetzt einen Sohn. Der findet alles. Können Sie es nehmen? Sie waren ja dabei. Nur eben andersherum.
?? Er hält dir das Heft hin. Was tust du?
? Es nehmen und lesen. {roske_heft #bordbuch, schuld -1, nerven +2}
?> Du brauchst drei Abende. Es ist dasselbe Jahr, das du auch geflogen bist, nur von der Seite, auf der es liegen blieb. Am vierten Abend legst du dein eigenes Bordbuch daneben. Sie passen genau zusammen.
? „Geben Sie es lieber Ihrem Sohn. Wenn er groß ist.“ {wissen +1, ruf_grund +1}
?> Er denkt darüber nach und wischt dabei über eine Stelle, die längst sauber ist. „Mit achtzehn“, sagt er dann. „Vorher soll er erst einmal glauben, dass ich Fenster putze.“
` },
{ id: 'cello46', ort: 'Berlin', art: 'folge', zeit: '1946-05..1951', wenn: 'minen_halt & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ kirche | cello46 l nah barhaupt | cello 34 86 s70 | alter_ 70 weit sitzt | frau 78 weit sitzt kopftuch | du r mantel sitzt
> In einer Kirche ohne Dach spielt jemand Bach, für ein Brikett Eintritt. Das Plakat war aus Packpapier, den Namen kanntest du nicht. Die Hände kennst du. Sie haben im Winter 1939 neben dir in der Erde nach Minen getastet.
> Er spielt die sechste Zugabe, da sieht er auf und sieht dich. Er spielt weiter. Aber an einer Stelle, ganz leise, klopft er mit dem Fuß: zwölf Schläge, und beim zehnten zieht er den Kopf ein.
> Danach kommt er zu dir, mit dem Cello unter dem Arm. Eine Saite fehlt. Sie ist nicht mehr zu bekommen.
cello46: Heute hatte ich im zweiten Satz ein Sechzehntel zu viel. Haben Sie es gehört?
? „Ja.“ {ruf_truppe +1, nerven -1}
?> Er strahlt. „Endlich“, sagt er. „Seit sieben Jahren spiele ich falsch, und keiner sagt Halt.“
? „Nein.“ {nerven -1}
?> „Sie lügen schlecht“, sagt er zufrieden. „Sie haben genau da gezuckt.“ Dann schenkt er dir das Brikett, mit dem du bezahlt hast.
` },
{ id: 'harms46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1950', wenn: 'rott_buch & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ klasse | harms46 l nah barhaupt +buch | du r mantel
> Harms, dein Beobachter, unterrichtet wieder Latein, in einem Klassenzimmer mit Pappe in den Fenstern. An der Tafel steht: Urbs antiqua fuit. Es war einmal eine alte Stadt. Er legt ein Bordbuch auf das Pult.
harms46: Die Holländer schreiben auf, wie das war, am 14. Mai. Alle, die sie von uns gefragt haben, sagen, es habe keine roten Leuchtkugeln gegeben. Oder man habe sie nicht sehen können.
> Er schlägt die Seite auf. Seine Schrift ist klein und sehr gerade. Rote Leuchtkugeln, steht da, mit Uhrzeit.
{wenn rott_wurf}harms46: Wenn wir das hinschicken, steht auch da, was wir eine Minute später getan haben.
{wenn rott_feld | rott_ab}harms46: Es hilft keinem mehr. Aber dann steht wenigstens irgendwo, dass man sie sehen konnte.
?? Es braucht zwei Unterschriften, deine und seine. Unterschreibst du?
? Ja. {harms_aussage, schuld -1, ruf_truppe -1}
?> Aus Rotterdam kommt nach fünf Wochen eine Antwort, vier Zeilen, sehr höflich. Man danke für die Auskunft. Man habe sie zu den anderen gelegt. Darunter hat jemand mit der Hand geschrieben: Meine Straße hieß Hoogstraat.
? Nein. „Lass die Toten schlafen, Harms.“ {schuld +1}
?> „Die schlafen nicht“, sagt er. „Ich unterrichte hinter diesem Fenster, ich höre sie jeden Tag um halb zwei.“ Er schickt das Buch allein ab.
` },
{ id: 'remacle46', ort: 'Lüttich', art: 'folge', zeit: '1946-06..1950', wenn: 'werk_verband & held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ stube +tisch | du ml nah +brief
~ Monsieur, ich habe Ihren Namen vom Roten Kreuz. Ich bin der Kanonier, dem Sie auf der Treppe von Eben-Emael die Schulter verbunden haben. Die Schulter ist gut. Sie sagt mir das Wetter voraus.
{wenn werk_lambert}~ Lambert ist Bäcker geworden, in unserer Straße. Er erzählt jedem, der es hören will, dass ein Deutscher durch eine Stahltür mit ihm gesprochen hat. Man glaubt ihm nicht. Könnten Sie es ihm bitte schriftlich geben? Er möchte es in den Laden hängen.
{wenn werk_gewarnt & !werk_lambert}~ Lambert, mein Bruder, stand hinter der Tür. Jemand hat gerufen: Geht weg. Zwei Minuten. Er sagt, es sei Ihre Stimme gewesen, er habe sie am nächsten Tag im Hof wiedererkannt. Er ist jetzt Bäcker. Er sagt, zwei Minuten sind sehr lang, wenn man Brot im Ofen hat, und sehr kurz sonst.
{wenn werk_tot}~ Lambert, mein Bruder, stand hinter der Tür. Er war siebzehn. Ich habe Sie oben gefragt, ob Sie ihn gesehen haben, und Sie haben gesagt, es sei dunkel gewesen. Das glaube ich Ihnen. Ich möchte nur wissen, ob Sie davor etwas gehört haben. Hat jemand geklopft?
{wenn !werk_gewarnt & !werk_tot}~ Lambert, mein Bruder, ist am nächsten Tag mit den anderen herausgekommen. Er war drei Wochen lang böse, weil niemand auf ihn geschossen hat. Er war siebzehn. Jetzt ist er Bäcker und nicht mehr böse.
~ Jules Remacle
{wenn werk_tot}?? Er wartet seit sechs Jahren auf diese Antwort. Was schreibst du ihm?
{wenn !werk_tot}?? Ein Blatt Papier hast du noch. Was schreibst du zurück?
{wenn werk_tot}? Die Wahrheit. {schuld -1, nerven +2} -> wahr
{wenn werk_tot}? „Es ging sehr schnell. Er hat nichts gemerkt.“ {nerven +1} -> gnade
{wenn !werk_tot}? Dass es stimmt, was sein Bruder erzählt, und wie laut er gerufen hat. {schuld -1} -> ladens
{wenn !werk_tot}? Dass du dich über die Schulter freust. {nerven -1} -> schulter
:wahr
> Du schreibst drei Seiten und schickst sie ab. Es kommt keine Antwort. Aber jedes Jahr im Mai kommt eine Postkarte ohne Text, vorn darauf ein Hügel, auf dem Kühe stehen.
-> ende
:gnade
> Er antwortet mit einem einzigen Satz: Danke, meine Mutter hat es gelesen. Von sich selbst schreibt er nichts.
-> ende
:ladens
> Im Herbst kommt ein Foto. In einer Bäckerei in Lüttich hängt zwischen dem Kreuz und der Preistafel dein Brief, unter Glas. Davor steht ein dicker Mann mit weißen Armen und zeigt darauf.
-> ende
:schulter
> Er schreibt zurück, es werde regnen. Am Donnerstag regnet es in Berlin. Du fängst an, dich danach zu richten.
` },
{ id: 'maurice46', ort: 'Post aus Frankreich', art: 'folge', zeit: '1946-05..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft', t: `
= brief
@ kueche +tisch | odile46 l +brief | kaefig 66 60 s50
~ Cher Monsieur, ich lerne Deutsch in der Schule, weil ich wissen will, was Sie damals auf der Straße gesagt haben, wenn Sie nicht rufen durften. Ich kann jetzt schon alle schlimmen Wörter.
~ Maurice lebt. Er ist für einen Kanarienvogel hundert Jahre alt. Er hat seit Paris nicht gesungen, vier Jahre lang. Am 25. August 1944 haben um Mitternacht die Glocken geläutet, und da hat er angefangen, mitten in der Nacht, und erst zum Frühstück wieder aufgehört.
{wenn strasse_lustig}~ Herr Lustig ist bei uns im Dorf geblieben. Er hat vier Jahre in Großmutters Scheune gewohnt, und wenn einer Zahnweh hatte, ist er im Dunkeln hingegangen. Ohne Bohrer, nur mit der Zange. Niemand hat ihn verraten. Großmutter sagt, ein Dorf mit guten Zähnen verrät keinen Zahnarzt.
{wenn strasse_ohne}~ Nach Herrn Lustig haben wir gesucht. Er ist nach Paris zurückgegangen, zu Fuß, mit dem Kinderwagen. Im Juli 1942 hat ihn die Polizei geholt, mit den anderen Juden. Der Kinderwagen stand noch im Hof, mit dem Bohrer. Großmutter hat ihn abgeholt. Er steht bei uns, falls doch noch jemand kommt.
{wenn !strasse_lustig & !strasse_ohne}~ Herrn Lustig haben wir auf der Straße verloren und nie wiedergefunden. Großmutter sieht jedem Kinderwagen nach.
~ Odile Perrin
?? Unten auf dem Blatt ist noch Platz. Odile hat hineingeschrieben: Bitte antworten Sie auf Deutsch, ich muss üben. Was schreibst du?
? Alles, was du damals auf der Straße nicht sagen durftest. {nerven -1, schuld -1}
?> Du brauchst vier Seiten. Sie schickt sie zurück, mit roter Tinte. Du hast elf Kommas vergessen, und unter dem letzten Satz steht: Sehr gut.
? Drei Zeilen über das Wetter. {nerven +1}
?> Sie antwortet, das Wetter habe sie verstanden. Ob es noch etwas anderes gebe. Du lässt den Brief lange liegen, und dann schreibst du doch noch einen.
` },
{ id: 'kaffee47', ort: 'Post aus New York', art: 'folge', zeit: '1947-01..1951', held: 'alle', wenn: 'bar_papier & !bei.haft', t: `
@ kueche +tisch | kiste 40 80 s60 | du r nah +brief
> Ein Paket aus New York, zehn Pfund, dreimal verschnürt. Darin sind zwei Dosen Kaffee, ein Paar Damenhandschuhe und ein Brief ohne Anrede.
~ [held = hannes ? Sie hatten in Lissabon zwölf Minuten Zeit und haben | Der Pilot mit Ihrem Namen hatte in Lissabon zwölf Minuten Zeit und hat] mir eine davon gegeben. Meine Mutter ist am 28. Juni 1940 über die Grenze gekommen, zwei Tage bevor das Papier nicht mehr galt. Sie hat in New York noch sechs Jahre gelebt. Sie hat jeden Tag über den Kaffee geschimpft.
~ Von denen, die mit ihr in der Sybelstraße gewohnt haben, hat keiner ein Papier bekommen. Ich habe nachgefragt. Das Haus steht noch.
~ Ich weiß nicht, wie man sich für so etwas bedankt. Der Kellner hat gesagt, mit Zucker.
?? Ganz unten liegt noch eine Tüte. Zwei Pfund Zucker, das ist auf dem schwarzen Markt eine Monatsmiete. Was machst du damit?
? Kaffee kochen für das ganze Haus, mit Zucker. {ruf_truppe +1, nerven -2}
?> Es dauert genau zwölf Minuten, dann ist alles ausgetrunken. Im Treppenhaus riecht es noch am nächsten Tag danach, und Leute aus dem Nebenhaus bleiben vor der Tür stehen.
? Den Zucker verkaufen und zur Sybelstraße gehen. {geld +2, wissen +1}
?> An der Haustür sind sieben Klingelschilder neu. Ein Mann macht auf und fragt, ob du von der Wohnungsverwaltung kommst. Nein, sagst du. Du wolltest nur sehen, wie es ist, wenn jemand aufmacht.
` },
{ id: 'fred46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1949', held: 'alle', wenn: 'bar_brief & !bei.haft & !bei.fern', t: `
@ treppe | fred46 l nah schiff | du r nah
> Vor der Tür steht ein amerikanischer Soldat mit einem Berliner Gesicht. Er spricht Deutsch wie jemand, der es sechs Jahre lang nur geträumt hat.
fred46: Ich suche den Flieger aus Lissabon. Ich bin Fred. Eigentlich Friedrich. Ich habe ihm im Juni 1940 einen Brief mitgegeben, an meine Eltern in Moabit.
{wenn held != hannes}> Du sagst ihm, wer du bist und dass Hannes tot ist. Er nimmt das Käppi ab und will gehen. Dann fällt ihm etwas ein, und er bleibt.
> Er zieht ein Formular vom Roten Kreuz aus der Tasche. Fünfundzwanzig Wörter durfte man damals schreiben. Sein Vater hat zweiundzwanzig gebraucht: Brief erhalten. Flieger brachte ihn. Haben ihm Schirm geschenkt. Mutter lacht wieder. Iss ordentlich. Wir reisen bald. Bleib wo du bist. Vater.
fred46: Das ist vom November 1941. Danach kam keiner mehr. Ich weiß, wohin sie gereist sind. Ich wollte nur wissen, ob das mit dem Lachen stimmt.
?? Hinter dir in der Ecke steht der Schirm, schwarz, mit einem Griff aus Horn. Was tust du?
? Ihm den Schirm geben. {schirm46, nerven -1, ruf_grund +1}
?> Er spannt ihn auf, im Treppenhaus, das bringt Unglück. Er bleibt eine Weile darunter stehen. Dann sagt er, er rieche nach Pfeife, und das stimmt. Dabei hat in dieser Wohnung nie jemand Pfeife geraucht.
? Ihm erzählen, was er für ein Gesicht gemacht hat, der Vater, im Treppenhaus. {nerven +1, wissen +1}
?> [held = hannes ? Du erzählst es ihm zweimal, wie er im Stehen gelesen hat und sich dann doch setzen musste. | Hannes hat es oft erzählt, du kannst es auswendig: wie er im Stehen gelesen hat und sich dann doch setzen musste.] Fred will wissen, auf welcher Stufe. Ihr geht hin und seht nach. Es ist die vierte.
` },
{ id: 'arkwright46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1952', wenn: 'wasser_name & held = hannes & hannes.lebt & !bei.haft', t: `
@ stube abend +tisch | du ml nah +brief
> Church Street 14, Whitby, Wolle und Knöpfe. Du hast die Adresse durch den ganzen Krieg getragen, ohne sie ein einziges Mal aufzuschreiben. Jetzt nimmt die Post wieder Briefe nach England an.
{wenn wasser_allein}?? Arkwrights Mutter hat damals ein Telegramm bekommen, dass er tot ist. Wie es war, stand nicht darin. Du weißt es. Schreibst du ihr?
{wenn wasser_beide}?? Ob er noch lebt, weißt du nicht. Der Krieg hat danach noch fünf Jahre gedauert. Was schreibst du?
{wenn wasser_allein}? Ja. Alles, auch was er gepfiffen hat. {arkwright_brief #brief, schuld -2, nerven +1} -> mutter
{wenn wasser_allein}? Nein. Du schreibst nur die Adresse auf einen Umschlag. {schuld +1} -> umschlag
{wenn wasser_beide}? „Sie sitzen auf meinem Handschuh. Leben Sie noch?“ {nerven -1} -> tom
{wenn wasser_beide}? Nichts. Du kaufst dir ein Paar Handschuhe. {geld -1} -> nichts
:mutter
@ kaufhaus | edith46 l nah barhaupt +brief
> Nach drei Wochen kommt ein weiches Paket. Handschuhe, grau, sehr dick, mit einem Muster, das es nur in Whitby gibt.
~ Ich habe Ihren Brief dem Pfarrer gegeben, damit er ihn mir vorliest, ich konnte die Brille nicht finden. Er hat bis zur Hälfte gelesen. Dann habe ich die Brille doch gefunden.
~ Er hat also gewusst, dass jemand da ist. Das wollte ich immer nur wissen. An den Mustern erkennt man bei uns, aus welchem Haus einer kommt, wenn ihn das Meer bringt. Tragen Sie sie.
-> ende
:umschlag
> Der Umschlag liegt in der Schublade bei den anderen. Er ist frankiert. Manchmal nimmst du ihn heraus und wunderst dich, wie leicht er ist.
-> ende
:tom
@ kaufhaus | tom46 l nah barhaupt lacht +brief
> Nach drei Wochen kommt ein weiches Paket. Ein linker Handschuh, ohne den rechten.
~ [wasser_england ? Ich bin danach noch zwei Jahre geflogen und dann Lehrer geworden. | Ich war danach vier Jahre lang euer Gast, in Schlesien. Die Suppe war dünn, die Bibliothek erstaunlich gut.] Mutter glaubt noch immer, ich hätte in einem Büro gesessen. Ich verkaufe jetzt Knöpfe. Den rechten bekommen Sie, wenn Sie ihn abholen.
{wenn wasser_pfeife}~ PS: Sie haben damals den Kopf geschüttelt, und ich habe nicht gepfiffen. Meine Frau fragt mich bis heute, warum. Ich glaube, es war einfach zu kalt, um allein gerettet zu werden.
{wenn wasser_pfiff}~ PS: Haben Sie die Pfeife noch? Ich pfeife jetzt sonntags Fußball und könnte sie brauchen. Nein, behalten Sie sie.
-> ende
:nichts
> Es sind gute Handschuhe, aus Leder. Sie werden nie richtig warm.
` },
{ id: 'finch46', ort: 'Post aus Coventry', art: 'folge', zeit: '1946-02..1951', wenn: 'brand_leute & held = hannes & hannes.lebt & !bei.haft & !bei.england', t: `
@ hof | kiste 40 84 s70 | du r nah mantel +brief
> Der Postbote trägt das Paket nicht hinauf. Er lässt es im Hof stehen und reibt sich den Rücken. Es ist so groß wie ein Schuhkarton und wiegt vierzehn Kilo.
{wenn brand_wahr}~ An den Mann aus Berlin, der mich ausgegraben hat.
{wenn brand_luege}~ An den Holländer in Berlin.
{wenn !brand_wahr & !brand_luege}~ An den Herrn mit den drei blutigen Fingern.
~ Ich höre, bei Ihnen sieht es jetzt aus wie bei uns. Ich bin wieder im Geschäft, Eisenwaren, neues Dach. Bei Ihnen soll man keinen Nagel bekommen. Anbei fünftausend Stück, drei Zoll. Bezahlen können Sie mich, wenn Sie das nächste Mal vorbeikommen. Bitte bei Tag und durch die Tür.
~ Sie haben sich Zeit gelassen, junger Mann. Aber Sie sind gekommen.
~ H. Finch
> Um dich herum steht schon das halbe Haus. In Berlin klopfen sie seit einem Jahr krumme Nägel gerade, abends, auf der Türschwelle.
?? Fünftausend gerade Nägel. Was machst du damit?
? Sie im Hof verteilen, jedem eine Handvoll. {ruf_truppe +2}
?> Eine Woche lang hämmert die ganze Straße. Jemand fragt, woher sie sind. Aus Coventry, sagst du. Eine Weile hämmert dann niemand. Dann fängt einer wieder an.
? Einen davon über die Tür schlagen und die anderen gut verkaufen. {geld +2}
?> An dem Nagel hängt seitdem ein Löffel, das versteht kein Besuch. Vom Rest kaufst du Glas für zwei Fenster.
` },
{ id: 'socke47', ort: 'Berlin', art: 'folge', zeit: '1946-11..1951', wenn: 'zimmer_socke & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ kueche +tisch | horcher47 l nah barhaupt | du r nah
> Ein Herr in englischem Zivil steht in deiner Küche. Er spricht wie jemand aus Charlottenburg, der lange fort war. Er setzt sich nicht hin. Er bittet dich, etwas zu sagen, irgendetwas.
held: Was denn zum Beispiel?
> Er macht die Augen zu und lacht.
horcher47: Ja. Das ist er. Verzeihen Sie. Ich habe Sie drei Wochen lang gehört und nie gesehen. Ich saß im Keller, mit den Kopfhörern. Und dann war auf einmal alles sehr weit weg. Wie durch Wolle.
> Er legt eine Socke auf den Tisch, Größe dreiundvierzig, gestopft. Er hat sie damals behalten dürfen. Beweismittel, hat er dem Major gesagt.
horcher47: Wissen Sie, was an dem Tag war? Ich hatte Nachricht aus Berlin. Meine Mutter. Ich saß da unten und sollte aufschreiben, was Deutsche reden. Und einer von euch hat mir das Zuhören erspart.
?? Er hat die Hand noch auf der Socke. Was sagst du?
? „Kaffee?“ {nerven -1, ruf_truppe +1}
?> Er bleibt bis in die Nacht. Er kennt dich besser als die meisten, er weiß, dass du im Schlaf Vergaser zerlegst. Du erfährst, wie seine Mutter hieß. Elsa.
? „Und was haben wir sonst so geredet?“ {wissen +2}
?> Er sagt es dir, drei Stunden lang, fast wörtlich. Es ist sehr viel über Essen dabei. Und einmal hat Haberl nachts gefragt, was mit den Juden sei, die man fortbringt. Es hat keiner geantwortet. Auch das steht auf der Platte: vier Sekunden Stille.
` },
{ id: 'rezept47', ort: 'Post aus Toulouse', art: 'folge', zeit: '1946-10..1951', held: 'alle', wenn: 'rezept_gekocht & !bei.haft', t: `
@ kueche +tisch | ferrand40 l nah froh +zeitung | du r nah
> Madame Ferrand aus Toulouse schickt eine Seite aus einer Zeitung und dazu einen Zettel, auf dem nur drei Ausrufezeichen stehen. Es ist die Kochseite. Die Leser haben das beste Familienrezept der Region gewählt.
~ Erster Preis: Madame B. aus Valence, Huhn im Teig. Das Rezept brachte ihr Mann im Winter 1941 von einer Dienstreise mit. Er war bei der Eisenbahnpolizei und wollte nie sagen, von wem er es hatte.
> Darunter stehen die Zutaten. Du kennst sie noch. So viele Eier, so viele Hühner, so viele Tassen Mehl. Am Rand hat Madame Ferrand mit Bleistift dazugeschrieben: Jäger. Bomber. Transporter.
?? In Valence backt sonntags jemand den Flugplatz Francazal, mit einem Orden aus Papier darüber. Was tust du?
? Ihr schreiben, was sie da backt. {wissen +1, nerven -1}
?> Sie antwortet auf einer Postkarte. Sie habe sich immer gewundert, warum es für vierzehn Personen sei. Ihr Mann lese die Karte gerade zum dritten Mal und habe rote Ohren.
? Es nachkochen. {geld -1, nerven -1}
?> Du bekommst ein halbes Huhn und zwei Eier zusammen. Es wird ein sehr kleiner Flugplatz. Er schmeckt etwas trocken.
` },
{ id: 'anders45', ort: 'Berlin', art: 'folge', zeit: '1945-07..1950', wenn: 'stott_gelernt & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ strasse +schutt | anders45 l nah barhaupt | du r mantel
> Ein junger Mann ohne linken Arm wartet vor deinem Haus. In der rechten Hand hält er etwas sehr Kleines. Er sagt immer noch Herr Hauptmann.
anders45: Dreimal, Herr Hauptmann. Bei Smolensk, bei Radom und zuletzt an der Mosel, Weihnachten vierundvierzig. Jedes Mal eine schöne Wiese. Ich hatte sie mir vorher ausgesucht.
> Es ist ein Fingerhut. Er gehörte der Kantinenwirtin von Gatow.
anders45: Beim dritten Mal stand in den Papieren schon wieder „Kondenswasser“. Da ist einer von der Division gekommen und hat alle Wasserberichte des Geschwaders nebeneinandergelegt. Es waren neun. Den Wart haben sie erschossen, der war aus Bottrop. Mich nicht, ich lag schon im Lazarett.
?? Er stellt den Fingerhut auf die Mauer zwischen euch. Er hat ihn seitdem keinem gezeigt. Was sagst du zu ihm?
? „Das habe ich Ihnen nicht beigebracht. Die Rechnung kommt zu mir.“ {fingerhut45, schuld +2, nerven +1}
?> „Nein“, sagt er. „Sie haben gesagt: Einmal geht das. Oder zweimal.“ Ihr seht euch den Fingerhut an. Nach einer Weile fängt es an zu regnen, und er läuft voll.
? „Wie hieß der Wart?“ {fingerhut45, wissen +1, nerven +1}
?> „Gerhard Kowalke.“ Er sagt es, als hätte er die ganze Zeit darauf gewartet, dass jemand fragt. Ihr schreibt zusammen einen Brief nach Bottrop. Den schwierigsten Satz schreibt er selbst, mit der rechten Hand. Er war Linkshänder.
` },
{ id: 'helga46', ort: 'Berlin', art: 'folge', zeit: '1946-02..1950', held: 'alle', wenn: 'marken_kind & !bei.haft & !bei.fern', t: `
@ kueche +tisch | helga46 ml nah sitzt | beamtin46 l +buch | du r nah
> Helga hat den Krieg überlebt, zuletzt auf einem Bauernhof hinter Nauen. Sie ist elf und isst sehr schnell. Heute sitzt eine Frau von der Jüdischen Gemeinde in der Küche. Sie sucht Kinder, die einmal anders hießen.
beamtin46: Weißt du noch, wie du früher geheißen hast?
helga46: Helga. Ich bin aus Stettin.
> Sie sagt es genauso, wie ihr es geübt habt, Abend für Abend, im Winter 1940. Die Frau sieht dich an. Du bist der einzige Mensch, der den anderen Namen noch weiß. Du hast ihn damals einmal gehört, an der Tür.
?? Das Mädchen sieht auf ihren Teller. Sie hat fünf Jahre gebraucht, um Helga zu werden. Was tust du?
? Ihr den Namen sagen, jetzt. {helga_name, nerven +1, schuld -1}
?> „Miriam“, sagst du. Sie kaut weiter. Dann holt sie aus der Schublade den Löffel, mit dem sie gekommen ist, und dreht ihn um. Hinten sind zwei Buchstaben eingeritzt. Den ersten hat sie nie verstanden.
? Ihr den Namen aufschreiben, für später. {helga_name, wissen +1}
?> Der Umschlag liegt zwei Tage lang neben ihrem Teller. Am dritten Morgen ist er offen. „Darf ich beide?“, fragt sie.
` },
{ id: 'manolis46', ort: 'Post aus Kreta', art: 'folge', zeit: '1946-05..1952', wenn: 'kreta_gewarnt & held = hannes & hannes.lebt & !bei.haft', t: `
@ amt | postler46 l schirm +brief | kiste 44 84 s60 | du r mantel
{wenn niemand_name}> Ein Paket aus Griechenland liegt seit drei Wochen auf dem Postamt. Man hat dich gerufen, weil auf dem Zettel im Paket das Wort „Tempelhof“ steht und du der einzige Flieger im Bezirk bist. Die Anschrift lautet: An Niemand. Berlin.
{wenn !niemand_name}> Ein Paket aus Griechenland liegt seit drei Wochen auf dem Postamt. Man hat dich gerufen, weil auf dem Zettel im Paket das Wort „Tempelhof“ steht und du der einzige Flieger im Bezirk bist. Die Anschrift lautet: An Giannis, den Deutschen mit den Ziegen.
postler46: Zustellen kann ich das so nicht. Sind Sie das?
{wenn niemand_name}?? In der Dienstvorschrift steht, dass sich der Empfänger ausweisen muss. Als Niemand. Was sagst du ihm?
{wenn !niemand_name}?? In der Dienstvorschrift steht, dass sich der Empfänger ausweisen muss. Was sagst du ihm?
? Die ganze Geschichte. {niemand_brief, nerven -2} -> auf
?> Er hört zu, bis die Schlange hinter dir auf die Straße reicht. Dann stempelt er: „Empfänger persönlich bekannt“.
? „Fragen Sie die Ziegen.“ {niemand_brief, nerven -1} -> auf
?> Er überlegt, ob das eine Beleidigung ist. Dann riecht er an dem Paket, und es überzeugt ihn.
:auf
@ kueche +tisch | flasche 40 70 s50 | du r nah +brief
> Eine Flasche Öl, grün wie ein Teich, ein Käse und ein Brief. Den Brief hat der Lehrer geschrieben, auf Deutsch, mit einem Wörterbuch.
{wenn niemand_alle}~ Wir waren einundvierzig in der Höhle. Jetzt sind wir vierundfünfzig. Ich schreibe Ihnen die Namen der neuen Kinder auf. Es ist ein Giannis dabei, und eines wollte seine Mutter Oútis nennen, aber der Pope hat es verboten.
{wenn !niemand_alle}~ Von denen, die in dieser Nacht mit Ihnen gegangen sind, leben alle bis auf einen, der alt war. Von denen, die geblieben sind, stehen die Namen auf dem Stein. Manólis sagt, Sie sollen kommen und den Stein ansehen. Und danach essen.
{wenn niemand_pistole}~ Ihre Pistole hat Manólis im Mai 1945 in den Brunnen geworfen, zu seiner alten Flinte. Er sagt, sie sollen das unter sich ausmachen.
~ Er fragt, ob man bei Ihnen weiß, wer es war. Er sagt, hier wissen es alle: Niemand.
` },
{ id: 'kiwi46', ort: 'Post aus Neuseeland', art: 'folge', zeit: '1946-03..1952', wenn: 'maleme_nz & held = hannes & hannes.lebt & !bei.haft', t: `
@ stube +tisch | kiste 40 80 s60 | du r nah +brief
> Das Paket war vier Monate unterwegs. Fünf Dosen Butter, ein Fruchtkuchen aus Blech, jedenfalls klingt er so, und eine Fotografie: ein Mann mit einem Hut und ungefähr zweihundert Schafen.
~ Dear Pilot, das Rote Kreuz hat ein Jahr gebraucht, bis es Sie hatte. Ich bin der mit dem Loch im Bauch, ganz hinten. Ich habe Sie gefragt, ob es weit ist, und Sie haben den Daumen gehoben. Das war gelogen, aber es hat geholfen.
~ Der Junge neben mir hieß Seppi, aus Garmisch. Er hat mir die ganze Zeit die Flasche gehalten. Dabei hatte er selbst keine Hand mehr frei, die andere war weg. Wissen Sie, ob er noch lebt? Ich hätte zweihundert Schafe und niemanden, der melken kann.
?? Du weißt, dass er in Athen im Lazarett lag, mehr nicht. Was tust du?
? Nach Garmisch schreiben, an alle, die Josef heißen. {wissen +1, nerven -1}
?> Es sind sechsundzwanzig. Der einundzwanzigste schreibt zurück, mit links. Zwei Jahre später bekommst du eine Fotografie: zwei Männer mit Hut und ungefähr dreihundert Schafen.
? Die Butter öffnen und zurückschreiben: Es war gar nicht so weit. {nerven -2}
?> Er antwortet nach acht Monaten. Von ihm aus gesehen, schreibt er, sei alles weit. Man gewöhne sich daran, zu winken.
` },
{ id: 'itziar_brief', art: 'folge', zeit: '1946..1952', wenn: 'itziar.lebt', t: `
= brief
@ klasse | itziar l +brief | kind mr | kind r
~ Sie erinnern sich vielleicht an das Lazarett [kam.rep ? in Barcelona | bei Bilbao]. Ich unterrichte wieder. In der Klasse sind achtzehn. Ein Kind hat gefragt, ob Flieger Namen haben. Ich habe gesagt, ich kenne einen.
{wenn montag_ohne}~ Von den beiden, die damals auf dem Markt bei den Kälbern standen, weiß ich es jetzt. Eine Frau hat sie unter ihrem Karren festgehalten. Im Mai sind sie mit dem Schiff nach England gekommen. Peio ist geblieben, in Wales. Er spielt Fußball und schreibt mir auf Englisch.
{wenn montag_luecke}~ Von dem Kind, das ich auf dem Weg aus der Stadt verloren hatte, weiß ich es jetzt. Es ist hinter einer anderen Klasse hergelaufen, weil die auch gesungen hat. Im Mai kam es mit dem Schiff nach England. Es ist jetzt größer als ich und schreibt mir auf Englisch.
{wenn montag_markt & !montag_luecke}~ Vier und Sieben, die ich damals vom Markt geholt habe, sind beide in England geblieben. Vier hat ein Bild geschickt, darauf steht er neben einem Kalb.
~ Itziar Olabarri
?? Schreibst du der Lehrerin aus Guernica zurück?
? Ja. {itziar_antwort #brief, itziar_brief #brief, schuld -1}
?> Du schreibst drei Fassungen und schickst die kürzeste. Darunter steht dein voller Name, damit sie ihn der Klasse sagen kann.
? Nein. Der Brief kommt in die Kiste zu den anderen. {itziar_brief #brief}
?> Irgendwo warten achtzehn Kinder auf einen Namen. Du hast einen.
` },
{ id: 'dora_wieder', ort: 'Berlin', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.lebt & dora.kennt & dora_draussen', gew: 3, rolle: { reporterin: 'fort: dora' }, t: `
@ ruinen | reporterin l nah froh | du r
> Sie trägt die Uniform einer britischen Pressekorrespondentin und Männerschuhe. Sie hat kein einziges graues Haar und sagt, das sei gelogen, es sei gefärbt.
reporterin: Was denken Sie da unten?
? „Dass du kommst.“ {dora_wieder ~dora, dora.bez +2, nerven -2}
?> „Das kann ich nicht drucken“, sagt sie und setzt sich.
? „Nichts für die Zeitung.“ {dora_wieder ~dora, dora.bez +1}
?> Sie klappt das Heft zu. „So hat es schon einmal angefangen“, sagt sie.
` },
{ id: 'dora_daheim', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.da & !dora_draussen & dora.bez >= 1', gew: 2, t: `
@ kueche +tisch | dora l +brief | du r
> Dora sitzt am Küchentisch und liest deinen Bogen, mit Rotstift, aus Gewohnheit.
dora: Frage 41 ist gelogen. Und Frage 60 glaubt dir keiner, obwohl sie stimmt.
?? Sie hält dir den Rotstift hin. Was tust du?
? Lachen und alles so lassen. {nerven -2, dora.bez +1}
?> Sie malt unter die letzte Seite das Zeichen, das in der Redaktion „druckreif“ hieß.
? Frage 41 ändern, sodass sie stimmt. {luegen -1, dora.bez +2}
?> Danach ist die Antwort kürzer. Sie liest sie zweimal und macht einen Haken daran.
` },
{ id: 'jonas_wieder', ort: 'Berlin', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas.lebt & jonas.kennt & (jonas_draussen | jonas.versteckt | jonas.weg = schweden)', gew: 3, rolle: { freund: 'fort: jonas' }, t: `
@ strasse | freund l froh | du r
> Jonas hat noch immer gute Schuhe. [jonas.exil ? Er ist Arzt in Chicago und besucht nur ein Grab. | Er hat die Praxis wieder aufgemacht, ohne Tür, die kommt nächste Woche.]
freund: Du schuldest mir einen Gleiter.
?? Er lacht, und du weißt nicht, ob du darfst. Was antwortest du?
? „Ich habe schon die Bettlaken.“ {jonas_wieder ~jonas, jonas.bez +2, nerven -2}
?> Er sieht an dir hinunter. „Dann fehlt nur noch der Hügel“, sagt er.
{wenn judenzaehlung}? Du erzählst ihm von der Liste, die du 1916 ausgefüllt hast. {jonas_wieder ~jonas, schuld -1}
?> Er hört zu, bis du fertig bist. „Ich weiß“, sagt er. „Ich kenne doch deine Handschrift.“
? Nichts. Du gibst ihm die Hand und lässt sie lange nicht los. {jonas_wieder ~jonas, jonas.bez +1}
?> „Das ist die rechte“, sagt er nach einer Weile. „Die brauche ich noch.“
` },
{ id: 'jonas_fehlt', ort: 'Berlin', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas_deportiert | dora_deportiert | ruth_deportiert', gew: 3, held: 'alle', t: `
= formular
@ amt +schreibtisch | du ml nah traurig
# Suchdienst. Letzte bekannte Anschrift. Letzter bekannter Zug.
> Du suchst [jonas_deportiert ? Jonas | [dora_deportiert ? Dora | Ruth]]. Das Formular hat für den Zug eine eigene Zeile, so viele suchen jemanden, der mit einem Zug fortgebracht wurde.
?? Niemand im Amt spricht aus, was alle wissen. Was tust du?
? Das Formular ausfüllen und abgeben. {wissen +1, nerven +1}
?> Der Beamte stempelt es und legt es zu den anderen. Der Stapel reicht ihm bis zur Brust.
? Es ausfüllen, und von da an jedes Jahr wieder. {nerven +2}
?> Nach ein paar Jahren kennt man dich an diesem Schalter. Man gibt dir das Formular, bevor du etwas sagst.
` },
{ id: 'harlow_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'harlow.lebt & harlow.kennt', gew: 2, rolle: { gast: 'harlow' }, t: `
@ stube +tisch | gast l +propeller | du r
> Ein Brite mit steifem Knie legt einen halben Propeller auf den Tisch.
{wenn wahr.harlow = ja}gast: Ich hatte Ihre Nummer. Die ganze Zeit. Man merkt sich den, der nicht schießt, als man wehrlos ist.
{wenn wahr.harlow = nein}gast: Es soll 1916 einen gegeben haben, der nicht geschossen hat. Kannten Sie den?
? „Die Hemmung war echt.“ {harlow_wieder ~harlow, harlow.bez +2, nerven -1}
?> Er sieht dich lange an. „Of course it was“, sagt er und schiebt dir den Propeller hin.
? Ihm die andere Hälfte zeigen. {harlow_wieder ~harlow, harlow.bez +1}
?> Sie passen zusammen, bis auf einen Splitter, der fehlt. Keiner von euch fragt, wo er geblieben ist.
` },
{ id: 'colley_wieder', ort: 'Vor der Kammer', art: 'fest', zeit: '1946-05..1950', bei: 'bogen', wenn: 'beute_gnade & held = hannes & hannes.lebt', t: `
@ gericht | colley l +zeitung | herr ml weit sitzt barhaupt | du r
> Neben dem Vorsitzenden sitzt heute ein englischer Major und liest Zeitung. Bei deinem Namen lässt er sie sinken.
colley: April 1917, an der Scarpe. Waren Sie da?
held: Ja.
colley: Dann haben Sie so gemacht.
> Er streckt den Arm aus und zeigt zum Fenster, nach Westen. Er macht es sehr genau. Sein Name ist Colley. Er saß damals hinten, er war der Flugzeugführer.
{wenn beute_klebt}colley: Ich habe Sie verflucht. Eine Viertelstunde Karussell, und Sie immer daneben, wie ein Schwager. Drüben habe ich gesagt, der Funk sei kaputt.
{wenn beute_batterie}colley: Ich habe die Batterie an dem Tag noch erwischt. Dafür gab es einen Orden. Meine Kinder wollen immer wissen, wofür.
{wenn beute_batterie}?? Unten in der Batterie sind damals elf Mann gestorben, weil du nicht geschossen hast. Er weiß das nicht. Was sagst du?
{wenn !beute_batterie}?? Er wartet, ob du auch etwas dazu sagst. Was sagst du?
{wenn beute_batterie}? „Elf Mann. Einer war achtzehn.“ {schuld -1, colley_wieder}
?> Er sagt lange nichts. Dann schreibt er etwas auf den Rand seiner Zeitung. Du siehst, dass es eine Zahl ist.
{wenn beute_batterie}? „Sagen Sie ihnen, Sie hatten gutes Wetter.“ {colley_wieder, nerven +1}
?> „Es war scheußliches Wetter“, sagt er. „Ich weiß“, sagst du. Der Vorsitzende fragt, ob das ins Protokoll soll.
{wenn !beute_batterie}? „Ist der Funk wieder heil?“ {colley_wieder, nerven -1}
?> Er lacht so laut, dass der Vorsitzende um Ruhe bittet. Dann bittet er um Verzeihung, auf Deutsch, und liest weiter Zeitung. Umgeblättert hat er bis zum Schluss nicht.
{wenn !beute_batterie}? „Ich hatte an dem Tag einfach keine Lust.“ {colley_wieder}
?> „Nein“, sagt Major Colley. „Ich auch nicht.“
` },
{ id: 'marcel_wieder', ort: 'Clermont', zeit: '1946..1955', bei: 'bogen', wenn: 'marcel.lebt & marcel.kennt', gew: 1, t: `
@ werkstatt +werkbank | motor 56 78 s100 | marcel l | du r
> Marcel Aubry hat eine Werkstatt in Clermont. Er hebt die Motorhaube deines geliehenen Wagens, hört hin und schüttelt den Kopf. [marcel_geschuetzt ? Bezahlen lässt er dich nicht. | Er macht dir einen ordentlichen Preis.]
?? Er hat dich erkannt, bevor du deinen Namen gesagt hast. Was tust du?
? Die Jacke ausziehen und ihm den richtigen Schlüssel reichen. {marcel.bez +1, nerven -1}
?> Er sagt nichts und zeigt mit dem Kinn auf den dritten Zylinder. Nach einer Stunde läuft der Motor, und er gibt dir als Erstem die Seife.
? Ihm danken. {marcel.bez +1}
?> [marcel_geschuetzt ? „Votre magnéto“, sagt er. „Immer noch krank.“ | „Fahren Sie langsam“, sagt er. „Hier ist die Straße schlecht, und Sie haben Zeit.“]
` },
{ id: 'kasulke_danach', ort: 'Berlin', zeit: '1946..1955', bei: 'bogen', held: 'alle', wenn: 'kasulke.lebt & kasulke.kennt & (versteck | denunziert)', gew: 1, t: `
@ treppe | kasulke l reicht | du r
> Frau Kasulke bringt dir einen Teller Suppe. [denunziert & wahr.denunziant = kasulke ? Sie stellt ihn ab, bleibt stehen und sagt, sie habe damals etwas geschrieben, und sie habe es richtig geschrieben, mit allen Kommas. | Sie sagt, Schritte habe es bei euch immer viele gegeben, für einen einzigen Menschen.]
?? Sie wartet, ob du den Löffel nimmst. Was tust du?
? Die Suppe essen. {kasulke.bez +1}
?> Sie ist dünn und heiß. Frau Kasulke sieht zu, bis der Teller leer ist, und nimmt ihn wieder mit.
? Ihr den Teller zurückgeben. {kasulke.bez -1}
?> Sie trägt ihn mit beiden Händen über den Flur zurück und verschüttet nichts.
` },
{ id: 'kind_fragt', art: 'fest', zeit: '1948..1955', bei: 'bogen', wenn: 'kind2.lebt | kind3.lebt | kind1.lebt', rolle: { kind: 'kind & da' }, t: `
@ stube +tisch | kind l +brief | du r
> $kind.name hat die Kiste gefunden, die mit den Fotos. Es sind drei Stapel, und auf dem kleinsten liegt ein Zettel in deiner Schrift: „Später“.
kind: Es ist später.
?? Was sagst du?
? „Setz dich.“ Und du fängst ganz vorn an. {kind.bez +2, schuld -1, erzaehlt}
?> Als es hell wird, bist du bei 1916. $kind.name schenkt dir nach und fragt weiter.
? „Noch nicht.“ {kind.bez -2, luegen +1}
?> $kind.name legt den Zettel wieder auf den Stapel. „Das steht da schon“, sagt $er(kind) und macht die Kiste zu.
` },
{ id: 'lene_danach', ort: 'Vor der Kammer', zeit: '1946..1955', bei: 'bogen', wenn: 'lene.da', gew: 1, t: `
@ gericht | lene ml nah | richter 58 weit | du r
> Lene sitzt hinten im Saal und liest dem Vorsitzenden von den Lippen ab, was er dem Beisitzer zuflüstert. In der Pause schreibt sie es dir auf.
~ Er glaubt dir nicht. Aber er mag dich. Rede weniger.
?? Gleich geht es weiter. Hältst du dich daran?
? Ja. Du redest weniger. {lene.bez +1}
?> Nach der Pause sagst du drei Sätze. Lene hält hinten den Daumen hoch.
? Nein. Du willst, dass er dir glaubt. {lene.bez +1, nerven +1}
?> Du redest eine halbe Stunde. Hinten im Saal schließt Lene die Augen. Bei ihr heißt das, dass sie dir nicht mehr zuhört.
` },
{ id: 'erbe_danach', zeit: '1946..1955', bei: 'bogen', held: 'erben', oft: 2, t: `
@ stube | koffer 40 92 s140 | du r +brief
> In der Kiste liegt [war.erbe_danach >= 2 ? eine Fahrkarte nach Lipezk, oder nach Leipzig, die Tinte ist verlaufen. | ein Messingknopf, ein Flugbuch und ein Brief, der nie abgeschickt wurde.] Du legst es neben den Bogen und schreibst nichts hinein.
?? Es gehört in die Akte, oder es gehört dir. Was tust du?
? Du behältst es und sagst niemandem davon. {wissen +1}
?> Es kommt zurück in die Kiste. Einmal im Jahr nimmst du es heraus, und jedes Mal weißt du etwas mehr damit anzufangen.
? Du legst es bei, ohne Erklärung. {ruf_truppe +1}
?> Der Schreiber gibt ihm eine Nummer. Jetzt ist es ein Beweis. Nur wofür, das weiß keiner.
` },
/* Die letzte Zeile */
{ id: 'bemerkungen', art: 'schluss', zeit: '1945-06..1956', held: 'alle', bei: 'bogen', t: `
= druck
@ amt abend +schreibtisch | du ml nah
# Bemerkungen.
> Ein weißes Feld, neun Zeilen hoch. [luegen >= 3 ? Alles darüber ist sehr ordentlich. | Alles darüber ist voller Durchstreichungen.]
?? Es ist die letzte Frage. Was schreibst du hinein?
? „Ich bin gern geflogen.“ {bemerkung}
?> Es ist der einzige Satz auf dem ganzen Bogen, nach dem niemand gefragt hat.
? „Es hat jedes Mal eine zweite Möglichkeit gegeben.“ {bemerkung}
?> Du liest den Bogen noch einmal von vorn. Der Satz passt auf jede Seite.
{wenn schuld >= 1}? „Die Namen stehen auf der Rückseite.“ {bemerkung}
?> Es sind mehr, als dort Platz haben.
? Das Feld leer lassen. {leer_abgegeben}
?> Neun Zeilen, weiß. Diese Seite sieht sich der Vorsitzende am längsten an.
` },
{ id: 'zucker46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ stube +tisch | dolmetsch46 l nah +buch | du r +glas
> Die sowjetische Dolmetscherin vom Bezirksamt ist wegen deiner Papiere gekommen. Sie heißt Sinaida Pawlowna, ist zweiunddreißig und sieht aus wie fünfzig. Du hast Tee gemacht. Für den Gast gibt es Zucker, den letzten, zwei Stück auf einem Teller.
> Sie nimmt keinen. Sie sieht ihn nur an.
dolmetsch46: Wissen Sie, wonach Erde schmeckt? Es kommt darauf an, aus welcher Tiefe. Der erste Meter war teurer, hundert Rubel das Glas, da war noch viel Zucker darin. Weiter unten kostete sie fünfzig. Man hat heißes Wasser daraufgegossen und durch ein Tuch laufen lassen. Meine Mutter hat gesagt, wir trinken jetzt Kaffee wie die Grafen.
held: Wo war das?
dolmetsch46: In Leningrad. Da ist ein Lager verbrannt, am achten September. Man hat es bis zu uns gerochen, wie Bonbons. Wir standen am Fenster, und mein Bruder hat gesagt: Riecht das gut.
> In der Stube tickt eine Uhr. Sie legt die beiden Stücke in ein Taschentuch, für später, und fragt, wo du im September einundvierzig gewesen bist. Sie fragt es, weil das Feld auf ihrem Blatt noch leer ist.
?? Der Stift wartet. Was sagst du?
? „Darüber.“ {zucker_gesagt, schuld -1, nerven +2, akte +1}
?> Sie schreibt es nicht hin. Sie trinkt den Tee aus, bis auf den Grund. „Mein Bruder war elf“, sagt sie an der Tür. „Er hieß Ljowa. Sie müssen das nicht aufschreiben. Sie müssen es nur wissen.“ Das Taschentuch hat sie liegen lassen.
? „Im Osten.“ {zucker_weg, luegen +1, schuld +1}
?> „Der Osten ist groß“, sagt sie und schreibt es hin. Unten im Hof bleibt sie stehen. Vom Fenster aus siehst du, wie sie ein Stück Zucker auspackt, daran riecht und es wieder einpackt.
` },
{ id: 'lettau46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ stube +tisch | lettau46 l nah +buch | du r +glas
> Ein Herr mit einer Aktentasche aus gutem Leder. Major a. D. Lettau. Er hat zugenommen, das kann in diesem Jahr nicht jeder. Er schreibt für die Amerikaner, Historical Division, zusammen mit ein paar Hundert anderen ehemaligen Offizieren. Es gibt eine Kantine.
lettau46: Mein Kapitel heißt: Luftversorgung großer Verbände. Die Amerikaner sind sehr interessiert. Demjansk ist das Musterbeispiel. Sie waren doch damals bei mir im Zelt.
{wenn demj_ja}lettau46: Ich hatte Sie gefragt, ob das auch mit einer ganzen Armee ginge. Sie haben gesagt: Es geht. Ich würde Sie gern zitieren, mit Namen. Es wirkt überzeugender, wenn es ein Flugzeugführer sagt.
{wenn demj_nein}lettau46: Ich hatte Sie gefragt, ob das auch mit einer ganzen Armee ginge. Sie haben gesagt: Nein. Das habe ich damals etwas anders weitergegeben. Es würde jetzt sehr gut passen, wissen Sie. Dass die Truppe gewarnt hat.
{wenn demj_still}lettau46: Ich hatte Sie gefragt, ob das auch mit einer ganzen Armee ginge. Sie haben nichts gesagt. Ich habe das damals als Zustimmung verstanden. Wäre es Ihnen recht, wenn ich es heute als Ablehnung verstehe?
{wenn stalingrad | letzter_platz}> In Stalingrad hat man dir nach dem zehnten Januar die Fluggäste mit der Pistole abgezählt. Er war nicht dort. Er hat eine Kurve gezeichnet.
?? Er schraubt den Füller auf. Was darf er schreiben?
? „Schreiben Sie, was ein Mann am Tag gewogen hat. Am Anfang und am Schluss.“ {lettau_zahl, wissen +1, nerven +1}
?> Er blättert. In seinem Kapitel stehen Tonnen, Maschinen und Wetterlagen, aber keine Männer. „Dafür haben wir keine Spalte“, sagt er. Drei Jahre später schickt er dir das gedruckte Heft. Auf Seite 214 steht eine Fußnote mit deiner Frage und ohne Antwort.
? „Schreiben Sie meinen Namen nicht hinein.“ {nerven -1}
?> „Ein Flugzeugführer“, schreibt er. Er lässt dir eine Packung Kaffee da, als Honorar. Sie steht lange ungeöffnet im Schrank, neben den anderen Dingen, die man nicht wegwerfen kann.
` },
{ id: 'hoffer', ort: 'Friedland', art: 'folge', zeit: '1953-10..1955', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ bahnhof | hoffer55 l nah | frau 38 weit damenmantel kopftuch hebt | frau 46 weit damenmantel hebt | du r mantel
> Wieder kommt ein Zug mit Heimkehrern, und am Bahnsteig stehen die Frauen mit den Schildern. Auf jedem Schild ein Name, ein Foto, eine Frage: Wer kennt ihn? Du bist hier, weil in der Zeitung eine Nummer stand, die du kennst: die einer Transportkompanie.
> Ein Mann ohne Schild und ohne Frau bleibt vor dir stehen. Wattejacke, ein Holzkoffer, die Zähne aus Stahl.
hoffer55: Pitomnik. Neunzehnter Dezember. Sie haben mir einen Schlauch gegeben und nicht gefragt, wofür.
held: Der Leutnant mit den Lastwagen.
hoffer55: Zwei haben wir vollbekommen. Mit Brot. Ich saß darauf, damit unterwegs keiner etwas nimmt, und ich habe geschossen, auf einen von uns, der es versucht hat. In die Luft. Ich sage seit zwölf Jahren: in die Luft.
> Aus dem Lautsprecher singt ein Kinderchor. Er wartet, bis das Lied zu Ende ist.
hoffer55: Vierhundertzehn Mann haben davon zwei Tage gegessen. Sechs sind zurückgekommen. Ich bin der sechste.
?? Er hält dir die Hand hin, und du weißt nicht, ob er sich bedanken will oder ob er eine Antwort erwartet. Was tust du?
? Ihn mit nach Hause nehmen. {hoffer_gast, nerven -1, geld -1}
?> Er schläft auf dem Boden, das Bett ist ihm zu weich. Nachts hört man ihn in der Küche. Er schneidet das Brot in lauter gleiche Scheiben und legt es wieder zusammen, so dass es aussieht wie vorher.
? Ihn fragen, wie der hieß, auf den er geschossen hat. {wissen +1, nerven +1}
?> „Obergefreiter Dietrich“, sagt er sofort. „Aus Zwickau.“ Dann geht er am Bahnsteig entlang, von einem Schild zum nächsten, und liest sie alle. Beim vorletzten bleibt er stehen.
` },
{ id: 'pjotr46', ort: 'Berlin', art: 'folge', zeit: '1945-07..1947', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ strasse +schutt | pjotr46 l nah | rotarmist 40 weit +gewehr | du r mantel
> Vor dem Bahnhof Lichtenberg stehen Güterwagen, mit Birkenzweigen geschmückt und mit einem roten Tuch: „Die Heimat erwartet euch.“ Davor warten ein paar Hundert Leute mit Bündeln, alle, die nach Deutschland verschleppt waren. Einer hinkt.
{wenn pjotr_ofen}pjotr46: Ofen, einer, mit Zubehör. Ich bin das Zubehör, Hauptmann.
{wenn !pjotr_ofen}pjotr46: Guten Tag, Hauptmann. Dir ist nicht kalt geworden?
> Er war danach noch auf drei Flugplätzen und zuletzt in einer Ziegelei bei Königs Wusterhausen. Jetzt steht er auf einer Liste. Alle stehen auf einer Liste.
pjotr46: Sie werden fragen: Warum bist du nicht tot? Bei uns ist das eine Frage. Wer Motoren gewärmt hat, der ist Verräter. Fünf Jahre, zehn Jahre. Mein Bruder schreibt, ich soll nicht kommen. Er schreibt es so: Die Äpfel sind dieses Jahr schlecht.
?? Der Zug geht in einer Stunde, und der Posten mit der Liste zählt nur bis zum nächsten Pfiff. Ein paar S-Bahn-Stationen weiter beginnt der britische Sektor. Was sagst du?
? „Ich brauche jemanden, der sich mit Öfen auskennt.“ {pjotr_bleibt, gerettet +1, akte +2, ruf_grund +1}
?> Er wohnt vier Monate in Ottos Werkstatt, unter der Treppe, und repariert alles, was brennt. Dann geht er nach Westen und später nach Kanada. Zu Weihnachten kommt jedes Jahr ein Stern aus Blech, immer mit fünf Zacken, eine davon lässt sich umbiegen.
? Ihm deine Handschuhe geben und warten, bis der Zug fährt. {pjotr_fort, nerven +1, schuld +1}
?> Er zieht sie an, sie passen. An der Tür dreht er sich um und winkt, so wie man es jemandem beibringt, der es noch nie gesehen hat. Neun Jahre später kommt eine Karte aus Workuta. Darauf steht nur: Warm.
` },
{ id: 'pjotr_muetze', ort: 'Berlin', art: 'folge', zeit: '1946-06..1955', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube | ofen 40 88 s120 | du r nah traurig
> In der Kiste mit den Fliegersachen liegt ein Blechofen, nicht größer als ein Eimer. Du hast ihn durch den ganzen Krieg mitgeschleppt und nie angezündet. Innen klebt etwas. Es ist eine Mütze, zusammengefaltet, damit sie warm bleibt.
> Im Futter steht mit Tinte ein Name und ein Dorf. Er hatte dir gesagt, er sei aus Charkow. Er war aus einem Dorf, das es nicht mehr gibt, weil dort im Sommer 1941 zuerst die Bomber waren.
?? Der Name ist gut lesbar. Pjotr Iwanowitsch Tkatschenko, geboren 1919. Was machst du damit?
? Dem Roten Kreuz schreiben, in Moskau und in Genf. {wissen +1, nerven +1}
?> Genf antwortet nach einem halben Jahr: Gefangene dieser Seite habe man nie zählen dürfen. Moskau antwortet nach sechs Jahren, mit einem Satz und einem Stempel. Vermisst sei er seit September 1942, und Vermisste seien keine Helden.
? Den Ofen anheizen, ein einziges Mal. {nerven -1}
?> Er zieht sofort. Er wird rot bis oben hin, und in der ganzen Wohnung riecht es nach Schnee und Benzin. Die Mütze liegt auf dem Tisch und wird langsam wieder rund.
` },
{ id: 'liste47', ort: 'Berlin', art: 'folge', zeit: '1947..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ amt +schreibtisch | suchfrau47 l nah +buch | dame 40 weit | frau 48 weit kopftuch damenmantel | du r mantel
> Der Suchdienst hat zwei Räume im Souterrain und Karteikästen bis unter die Rohre. Wer etwas weiß, soll kommen. Du kommst.
{wenn letzter_liste}> Du legst die Liste auf den Tisch. Zweihundertvier Namen, mit Bleistift, vorn die Häkchen. Die Frau am Schreibtisch wischt sich zuerst die Hände am Rock ab, bevor sie das Papier anfasst.
{wenn !letzter_liste & letzter_leer}> Es sind vier Namen, die du nie gefragt hast, und zweihundert, die du gar nicht hattest. Du sagst nur: Gumrak, Ende Januar, der mit der Liste. Die Frau am Schreibtisch hört auf zu schreiben.
{wenn !letzter_liste & !letzter_leer}> Du sagst die Namen auf, die du noch weißt. Baumann. Eckert. Heise. Der kleine Fromm. Die Frau am Schreibtisch hört auf zu schreiben.
suchfrau47: Fromm, Werner? Aus Köpenick?
> Draußen auf der Bank sitzt seine Mutter. Sie kommt jeden Dienstag. Vor drei Monaten ist einer zurückgekehrt, der gesagt hat, der Werner sei noch ausgeflogen worden, ganz am Schluss.
{wenn letzter_leer}> Du bist mit acht leeren Plätzen geflogen. Nach deiner Maschine kam an diesem Tag keine mehr.
{wenn letzter_acht | letzter_vierzehn}> Er war dabei. Du hast ihn hineingehoben, er wog nichts. Er ist in Saporoschje im Lazarett gestorben, am vierten Tag, das hat dir ein Arzt geschrieben.
?? Die Frau am Schreibtisch sieht zur Tür. „Wollen Sie es ihr sagen?“, fragt sie. „Mir glaubt sie es nicht.“ Was tust du?
? Hinausgehen und es ihr sagen. {liste_gesagt, nerven +2, schuld -1}
?> Du setzt dich neben sie auf die Bank. Es dauert eine Stunde. [letzter_leer ? Am Ende fragt sie, ob auf einem von den Plätzen wenigstens seine Post gelegen hat. | Am Ende fragt sie nicht, wie er gestorben ist. Sie fragt, ob es in dem Flugzeug warm war.]
? Es der Frau am Schreibtisch überlassen. {schuld +1}
?> Du nimmst den Ausgang über den Hof. Am nächsten Dienstag gehst du auf der anderen Straßenseite vorbei. Sie sitzt wieder auf der Bank, mit einem Paket auf den Knien. Es ist weich, ein Hemd vielleicht oder ein Schal.
` },
{ id: 'adam46', ort: 'Berlin', art: 'folge', zeit: '1946-06..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ strasse | adam46 l nah lacht | kind 44 weit | du r mantel
> Ein Mann mit einem Schweißbrenner repariert Kinderwagen, vor einer Tür, auf der „Panzerschlosserei“ steht. Das Wort „Panzer“ ist durchgestrichen. Er macht die Flamme aus und schiebt die Brille hoch.
{wenn palm_strand}adam46: Eine Stunde, haben Sie gesagt. Nach zwanzig Minuten saßen wir im Sand. Ich bin dann in Texas gewesen, drei Jahre, Baumwolle. Mein Bruder stand am Zaun, ohne Schein. Am nächsten Abend haben sie ihm meinen gegeben, weil sie dachten, ich brauche ihn nicht mehr.
{wenn palm_strand}> Er dreht den Brenner zu, obwohl er schon zu ist.
{wenn !palm_strand}adam46: Eine Stunde, haben Sie gesagt, und es hat gestimmt. Mein Bruder stand am Zaun, ohne Schein. Er war nur Koch. Er war dann drei Jahre in Texas, hat Baumwolle gepflückt und ist dick geworden. Und mich haben sie im Juli bei Kursk wieder in einen Panzer gesetzt.
{wenn !palm_strand}> Er zeigt dir seinen Rücken nicht. Man sieht nur, wie er sich bückt.
?? „Ich habe mich oft gefragt, ob ich Ihnen danken soll“, sagt er. Er meint es freundlich. Was antwortest du?
? „Nein.“ {nerven -1}
?> Er lacht so laut, dass sich der Junge mit dem Kinderwagen umdreht. „Gut“, sagt er. „Dann sind wir ja beide derselben Ansicht.“ Er schweißt dir den Bollerwagen, ohne Geld.
? „Sie hatten den Schein. Ich habe nur gelesen, was darauf stand.“ {schuld +1}
?> Er nickt. „So war das ja bei allen“, sagt er. Dann schiebt er die Brille wieder herunter, und man sieht seine Augen nicht mehr.
` },
{ id: 'rauch50', ort: 'Berlin', art: 'folge', zeit: '1950-10..1953', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ kaufhaus | rauch50s l nah +buch | dame 40 weit | du r mantel
> In der Buchabteilung liegt ein Stapel: Skorzeny, seine Erinnerungen. Davor steht Rauch aus Linz, Vertreter für Handtaschen, und liest im Stehen.
rauch50s: Ich komme nicht vor. Du auch nicht. Und der Major, der das Ganze geplant hat, so gut wie nicht. Hinauf ist er allein, über eine Mauer, auf den Schultern von einem Scharführer.
held: Das mit der Mauer stimmt sogar.
rauch50s: Das ist ja das Gemeine daran.
> Eine Dame kauft zwei Stück, eins für ihren Schwager. Auf dem Umschlag ist das Bild, für das man damals gestanden hat.
{wenn gran_sasso & sasso_tal}rauch50s: Den Waldhüter unten an der Seilbahn, den hat er auch nicht. Vitocco. Ich habe den Namen damals auf eine Fahrkarte geschrieben. Ich habe sie noch.
?? Rauch hat einen Bleistift hinter dem Ohr. „Am Rand ist viel Platz“, sagt er. Was tust du?
? Hineinschreiben, wie es war, in alle zwölf Exemplare. {ruf_grund +1, rauch_rand}
?> „Kein Schuss. Zwei Tote im Tal: Pasqualino Vitocco, Giovanni Natale. Der General hat gerufen.“ Ihr teilt euch den Stapel. Ein Verkäufer bittet euch, die Bücher zu bezahlen oder zu gehen. Vier Exemplare sind da schon verkauft.
? „Lass ihn. Es glaubt ja doch jeder, was er will.“ {nerven +1}
?> Rauch legt das Buch zurück, mit dem Umschlag nach unten. Im Vorbeigehen dreht es eine Verkäuferin wieder um.
` },
{ id: 'dahl46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ stube | dahl46 l nah | kaefig 34 60 s60 | du r
> Dahl steht vor deiner Tür, mit einem Käfig, über dem ein Tuch liegt. Er ist auf der Durchreise zu einer Spinnerei, die wieder einen Weber sucht.
{wenn dahl_urlaub}dahl46: Die vier Tage. Ich habe ihr doch an die Mauer geschrieben, wo sie mich findet. Sie hat es gelesen, im August, da war sie zum ersten Mal wieder in der Straße. Sie war gar nicht im Keller, Herr Hauptmann. Sie war bei ihrer Schwester in Remscheid und hatte Streit mit mir, weil ich nicht geschrieben habe.
{wenn !dahl_urlaub}dahl46: Sie war gar nicht im Keller, Herr Hauptmann. Sie war bei ihrer Schwester in Remscheid. Sie ist jeden Sonntag zu dem Haus gegangen und hat geschaut, ob etwas von mir an der Mauer steht. Es stand nichts da. Im November hat sie aufgehört. Das hat mir die Schwester erzählt.
{wenn !dahl_urlaub}> Er sagt nicht, was dann war. Hanni ist mit einem Straßenbahner nach Hagen gezogen, das erzählt er erst nach dem zweiten Glas.
dahl46: Der Vogel ist noch derselbe. Der saß auf dem Balkon.
{wenn roehr_drueber}> Er denkt nach. Damals über dem Tal, sagt er, da hat er etwas Blaues gesehen, in all dem Rot, und es keinem gesagt, weil es nicht sein konnte.
?? Er hat eine Frage, und man merkt, dass er sie die ganze Reise lang geübt hat: „Wenn wir an dem Abend zwei mehr erwischt hätten, wären es dann zwei weniger gewesen, bei uns im Tal?“ Was sagst du?
? „Ja. Zwei weniger von siebenhundert.“ {nerven +1, wissen +1}
?> Er rechnet, wie Weber rechnen, mit den Fingern. „Dann war es kein Loch, das man stopfen kann“, sagt er. Er ist erleichtert. Der Vogel sagt etwas, es klingt wie „links, links“.
? „Ich weiß es nicht, Dahl.“ {nerven -1}
?> „Gut“, sagt er. „Ich nämlich auch nicht.“ Ihr sitzt noch eine Stunde da und seht dem Vogel zu, der nur dann singt, wenn man die Lampe ausmacht.
` },
{ id: 'halina47', ort: 'Berlin', art: 'folge', zeit: '1946-06..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ flugplatz | c47 66 60 s150 boden steht | halina47s l nah | du r mantel
> In Gatow steht ein Transporter der Engländer. Die Frau, die ihn abliefert, hinkt ein wenig. Sie erkennt dich zuerst, das ist sie gewohnt.
halina47s: Der Taxifahrer.
> Sie kann nicht nach Warschau zurück. Dort verhaften sie jetzt die, die in England gekämpft haben. In England brauchen sie keine Pilotinnen mehr. Sie überführt noch bis Ende des Monats, dann lernt sie Stenografie.
{wenn taxi_halina | taxi_gemeldet}halina47s: Neunzehn Mal habe ich es angezündet, in dem Farn. Beim neunzehnten Mal habe ich gedacht, jetzt kommt gleich jemand. Und dann kam jemand, und er sprach Deutsch.
{wenn taxi_heim | taxi_nichts}halina47s: Ich habe Sie gehört, in dem Farn. Sie waren sehr laut, und dann waren Sie weg. Ich sage das nicht als Vorwurf. Ich wäre auch heimgeflogen. Dunkel ist dunkel.
?? Sie hält dir das Feuerzeug hin, es ist zerkratzt und funktioniert noch. „Behalten Sie es“, sagt sie. „In einem Büro braucht man so etwas nicht.“ Was tust du?
? Es nehmen und ihr etwas dafür geben. {halina_feuer, nerven -1}
?> Du hast nur einen alten Höhenmesser aus Ottos Werkstatt, von 1911, er zeigt immer noch etwas an. Sie steckt ihn ein. Fünf Jahre später schickt sie ein Foto: eine Segelflugschule in Argentinien, auf dem Pult liegt der Höhenmesser, dahinter sitzt eine Klasse Mädchen.
? Es ihr zurückgeben. „Sie werden es noch brauchen. Oben.“ {ruf_grund +1, nerven -1}
?> „Sie sind ein Romantiker“, sagt sie. Aber sie steckt es ein, in die Brusttasche, wo es hingehört. Beim Start wackelt sie mit den Flächen. Das ist verboten.
` },
{ id: 'karte46', ort: 'Berlin', art: 'folge', zeit: '1945-09..1949', wenn: 'lene.lebt & held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ treppe | whitby46 l nah barhaupt | lene 46 weit | du r
> Es klopft im zweiten Stock. Klopfen nützt bei Lene nichts, aber sie sieht die Lampe, die an der Klinke hängt und wackelt. Draußen steht ein junger Engländer in Zivil, mit einer Kartenrolle, und hat rote Ohren.
whitby46: Ich suche Lene. Zweiter Stock. Hört die Sirene nicht.
> Er sagt es wie eine Adresse, die er auswendig gelernt hat. Er rollt die Karte auf dem Küchentisch aus. Berlin in Ringen, an den Rändern Kaffee und Bleistift. In der Mitte, auf einem grauen Feld, steht deine Schrift.
whitby46: Ich war der Navigator. Neunzehn Mal Berlin. Ich habe den ersten Ring gesehen und das Haus und immer gedacht: zweiter Stock. Ich habe nicht danebengezielt. Das kann man gar nicht, von da oben. Ich wollte nur wissen, ob sie noch da ist.
> Lene liest es ihm von den Lippen ab, bis auf das Wort Navigator. Dann sieht sie auf die Karte, sehr lange. Sie nimmt den Stift, streicht dein „Hört die Sirene nicht“ durch und schreibt etwas darunter.
?? Er sieht dich an, er kann kein Deutsch lesen. „Was schreibt sie?“, fragt er. Du liest es. Was sagst du ihm?
? Genau das, was dasteht: „Im Keller stand das Wasser. Oben war ich allein. Ich habe Sie an der Fensterscheibe gespürt.“ {karte_gelesen, nerven +1, wissen +1}
?> Er nickt mehrmals. Dann legt er die flache Hand auf die Scheibe, so wie sie es ihm zeigt, und unten fährt eine Straßenbahn vorbei. Er zieht die Hand nicht weg.
? „Sie schreibt: Setzen Sie sich, es gibt Suppe.“ {luegen +1, nerven -1}
?> Lene sieht deinen Mund und weiß, dass du lügst. Sie holt trotzdem drei Teller. Es ist auch nicht ganz gelogen, denn es gibt Suppe.
` },
{ id: 'neben46', ort: 'Berlin', art: 'folge', zeit: '1945-07..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ messe +tisch | pilot46 l nah lacht +glas | du r +glas
> Der Engländer am Nebentisch zeichnet mit dem Finger ein Flugzeug in den Bierschaum. Zwei Rohre, kein Propeller. Er war Aufklärer, sagt er, auf einer Spitfire ohne Waffen, nur Kameras und Benzin. Kein Deutscher ist ihm je nachgekommen, bis zu einem Nachmittag im Mai 1943, über dem Lech.
pilot46: Auf einmal ist er da. Neben mir, nicht hinter mir. Er sieht herüber, und ich sehe hinüber und drücke auf den Auslöser. Dann hebt er die Hand und ist weg. Ich meine: weg. Ich habe seitdem nie wieder geglaubt, dass ich schnell bin.
?? Er malt den Mann in dem Flugzeug, einen Punkt mit einem Strich, der winkt. „Man hat mir das Foto abgenommen“, sagt er. „Ich wüsste gern, warum er nicht geschossen hat.“ Was sagst du?
? „Sie waren so schön langsam.“ {nerven -2}
?> Es dauert drei Sekunden. Dann lacht er so, dass die Militärpolizei hereinsieht. Er zahlt den ganzen Abend. Ein Jahr später kommt ein Abzug, an einer Ecke gestempelt: „Most Secret“.
? „Vielleicht waren keine Patronen darin.“ {luegen +1}
?> Er denkt darüber nach und ist ein wenig enttäuscht. „Ja“, sagt er, „das wird es gewesen sein.“ Er wischt das Flugzeug vom Tisch.
` },
{ id: 'karlbrief', ort: 'Magdeburg', art: 'folge', zeit: '1945-08..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.ausland & !bei.fern', t: `
@ treppe | karlfrau l | du r +brief
> Du hast ihn im Stiefel gehabt, im Futter der Jacke und einmal unter der Zunge. Er war weich, als du ihn bekommen hast. Jetzt ist er wie Stoff. Die Adresse kann man noch lesen, das Haus steht noch, und an der Klingel steht noch derselbe Name.
karlfrau: Aus Stalingrad? Das kann nicht sein. Da ist nichts mehr gekommen, seit dem Januar.
> Sie liest ihn im Stehen, an der Tür. Dann liest sie ihn dir vor, obwohl du nicht gefragt hast. Karl schreibt, dass er am Feuer steht und dass er heute einem Flieger das Brot gelassen hat, weil der nach dem Befehl gefragt hat. „Du hättest gelacht“, schreibt er. Das ist alles, der Rest ist über den Garten.
?? Sie faltet das Blatt wieder zusammen. „Dieser Flieger“, fragt sie, „waren das Sie?“ Was sagst du?
? „Ja.“ {ruf_grund +1, nerven -2}
?> Sie nickt. Dann geht sie in die Küche und schneidet ein Stück Brot ab, ein dickes, und gibt es dir in die Hand, ohne Teller.
? „Nein. Das war ein anderer.“ {luegen +1}
?> Sie sieht dich lange an. „Schade“, sagt sie. „Ich hätte ihm gern etwas zu essen gegeben.“
? „Hat er sonst etwas über mich geschrieben?“ {nerven -1}
?> Sie sucht die Stelle. „Er zittert“, liest sie, „aber er geht nicht.“ Dann lacht sie zum ersten Mal, und dann weint sie, und dann fragt sie, ob du die Kartoffeln tragen kannst.
` },
{ id: 'anton46', ort: 'Berlin', art: 'folge', zeit: '1946-05..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ strasse | anton46 l | du r
> Vor einem Schuhgeschäft steht einer und sieht ins Fenster, sehr lange. Es ist nichts darin außer zwei Paar aus Holz. Er geht am Stock, und beide Füße sind kürzer, als sie sein sollten.
anton46: Sie sind der mit den Zeitungen. Im Keller, in Stalingrad. Huber, Anton. Ich hab noch einen Platz gekriegt, am letzten Tag.
{wenn kam.bao44 & stalingrad}> Du weißt es. Es war dein Zettel. Er weiß es nicht, und er redet schon weiter.
{wenn sechzig_wahrheit}anton46: Sie haben mir damals gesagt, dass kaum einer mehr landet. Alle anderen haben gesagt, morgen. Da hab ich mich gleich an den Rand gesetzt, zum Flugplatz hin. Sonst wär ich im Warmen geblieben.
{wenn !sechzig_wahrheit}anton46: Sie haben mir ein Stück Brot gegeben. Ich hab’s nicht gegessen. Ich hab’s einem gegeben, der mich dafür getragen hat.
?? Er deutet mit dem Stock auf das Schaufenster. „Suchen Sie auch Schuhe?“ Was sagst du?
? Mit hineingehen und das zweite Paar bezahlen. {geld -40, nerven -1}
?> Sie drücken vorn, sagt er, wo gar nichts mehr ist. Dann lacht er, bis die Verkäuferin auch lachen muss.
? „Ich wollte wissen, ob es dich noch gibt.“ {nerven -2}
?> „Ein bisschen weniger“, sagt er, „aber sonst schon.“ Er gibt dir die Hand, und keiner lässt zuerst los.
` },
{ id: 'luedtke55', ort: 'Berlin', art: 'folge', zeit: '1955-10..1955-12', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ stube abend | luedtke55 l | du r alt
> Im Herbst 1955 kommen die Letzten aus Russland zurück. Sie stehen in der Zeitung, in Wattejacken, mit Holzkoffern. Vier Tage später steht einer davon vor deiner Tür. Du erkennst ihn an der linken Hand. Drei Finger bewegen sich nicht.
luedtke55: Lüdtke. Keller elf. Ich habe Ihnen etwas mitzubringen.
{wenn sechzig_klavier}> Er legt eine Taste auf den Tisch. Elfenbein, an einer Kante braun vom Feuer. Das a, sagt er, der Kammerton. Er hat es zwölf Jahre lang durch jede Filzung gebracht, im Brot, im Verband, im Mund. Danach hat er im Lager den Chor gestimmt.
{wenn !sechzig_klavier}> Er setzt sich nicht. Als sie ihn am 2. Februar an dem Haus vorbeigeführt haben, erzählt er, war das Fenster offen, und jemand hat gespielt. Schumann. „Besser als ich“, sagt er. „Das hohe F war ganz leise.“
{wenn sechzig_gehoert & !sechzig_klavier}> Du sagst ihm, wer das war. Er braucht lange dafür. „Dann hat sie uns die ganze Zeit zugehört“, sagt er.
?? „Von den Neunzehn“, sagt er, „sind wir beide übrig, glaube ich.“ Er sieht zu dem Radio auf deinem Schrank, aus dem Tanzmusik kommt. Was tust du?
? Das Radio ausschalten. {nerven -2}
?> Es ist still. Zwei Minuten und vierzig Sekunden, er zählt sie mit dem Zeigefinger auf dem Tisch, und du hörst jeden Ton.
? Ihn fragen, wie die anderen hießen. {wissen +1, nerven -1}
?> Er weiß alle Namen, auch die Vornamen, in der Reihenfolge, in der sie gelegen haben. Du schreibst mit. Es dauert nicht lange. Neunzehn Namen sind schnell geschrieben.
` },
{ id: 'mitja45', ort: 'Berlin', art: 'folge', zeit: '1945-06..1946-10', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ strasse | mitja45 l | rotarmist ml | du r
> Sie sperren die Straße und kontrollieren Papiere, wie jede Woche. Zwölf Mann stehen an der Hauswand, du bist der siebte. Der Leutnant ist jung und müde und hat den linken Ärmel voller Orden.
mitja45: Umdrehen!
> Er sagt es seltsam, in drei Teilen, wie ein Wort, das man einmal von jemandem bekommen hat. Du drehst dich um, bevor du nachgedacht hast. Alle anderen auch. Aber du siehst ihn dabei an.
{wenn behaelter_hand}?? Er hat zwei gesunde Hände und dieselben Ohren. Er sieht über dich hinweg, zum nächsten. Was tust du?
{wenn behaelter_pistole}?? An seiner rechten Hand fehlen [behaelter_handschuh ? zwei | vier] Finger. Er sieht über dich hinweg, zum nächsten. Was tust du?
? „Anna und Marta baden“, sagst du. -> satz
? Nichts. Du zeigst deine Papiere wie die anderen. -> still
:satz
{wenn behaelter_hand}{dann nerven -3, mitja_wieder, ruf_grund +1}
{wenn behaelter_hand}> Der Soldat neben ihm hebt die Maschinenpistole, weil er glaubt, es sei eine Beleidigung. Der Leutnant drückt sie ihm mit einem Finger wieder hinunter.
{wenn behaelter_hand}mitja45: Anna badet.
{wenn behaelter_hand}held: Marta badet.
{wenn behaelter_hand}> Dann lacht er, mitten auf der Straße, bis ihm die Mütze rutscht. Elf Männer stehen an einer Wand und verstehen kein Wort. Zum Schluss gibt er dir einen Laib Brot, bricht ihn vorher durch und behält die Hälfte.
{wenn behaelter_pistole}{dann nerven +1, mitja_wieder}
{wenn behaelter_pistole}> Es wird sehr still. Er kommt zu dir, ganz nah, und zieht mit der linken Hand seine Pistole. Er hält sie so, wie man sie jemandem zeigt, den man an etwas erinnern will.
{wenn behaelter_pistole}mitja45: Du drehst. Ich sehe zu.
{wenn behaelter_pistole}> Er hat den Satz drei Jahre lang behalten, Wort für Wort. Du drehst dich um, mit dem Gesicht zur Wand. Hinter dir passiert lange nichts. Dann hörst du seine Stiefel, und sie gehen weg.
{wenn behaelter_pistole & behaelter_handschuh}> Als du dich umdrehst, liegt auf dem Pflaster ein Paar Handschuhe. Deutsche, Größe neun, sehr oft gestopft.
-> ende
:still
> Er sieht das Bild an, dann dich, dann noch einmal das Bild. „Flieger?“, fragt er. „Früher“, sagst du. Er gibt dir die Karte zurück und geht zum Achten.
> Drei Häuser weiter fällt dir ein, dass du es ihm hättest sagen können. Du gehst zurück. Die Straße ist schon wieder offen.
` },
{ id: 'erwin48', art: 'folge', zeit: '1947-05..1952', wenn: 'held = hannes & hannes.lebt & vassieux_durst & !bei.haft & !bei.fern', t: `
@ messe +tisch | erwin48 ml reicht +glas | du r sitzt
> Eine Bahnhofswirtschaft, der Zug hat Verspätung. Du bestellst ein Bier. Der Kellner stellt dir ein Glas Wasser hin.
held: Ich hatte Bier bestellt.
erwin48: Ich weiß. Sagen Sie noch einmal was.
> Er ist dreiundzwanzig, höchstens, und hat eine Serviette über dem Arm. Er hat dich nicht gesehen damals, es war stockfinster. Er hat dich gehört.
erwin48: „Nur Durst.“ Ich erkenne Sie an dem D.
> Er setzt sich, obwohl er das nicht darf. Er erzählt es schnell, als hätte er es oft erzählt: der Wald, die drei Flaschen, wie er sich umgedreht hat. Es ist eine gute Geschichte. Seine Mutter mag sie sehr, und seine Verlobte auch.
erwin48: Ich erzähle immer nur die mit dem Wasser.
?? Er sieht auf das Glas und wartet, ob du etwas fragst. Was sagst du?
? „Und was war am Tag danach?“ {erwin_gefragt, nerven +1, ruf_grund +1} -> danach
? „Es war gutes Wasser.“ Und austrinken. {erwin_getrunken, nerven -1}
?> Er lacht erleichtert und bringt dir das Bier, auf Kosten des Hauses. An der Tür drehst du dich noch einmal um. Er wischt den Tisch ab, an dem du gesessen hast, und er wischt lange.
-> ende
:danach
@ messe +tisch | erwin48 ml sitzt traurig | du r sitzt
> Er dreht das Glas, immer eine Viertelumdrehung.
erwin48: Am Tag danach haben sie uns zu den Höfen geschickt. Ich stand am Tor. Ich habe nichts getan. Ich habe nur am Tor gestanden.
> Er sagt den Namen des Hofs. Er weiß noch, wie der Hund hieß, weil ihn eine Frau gerufen hat. Dann ruft jemand nach dem Kellner, und er steht auf und ist wieder Kellner.
erwin48: Sie sind der Erste, der gefragt hat.
> Dein Zug wird ausgerufen. Auf den Bierdeckel hat er den Namen des Hofs geschrieben und darunter seinen eigenen. Du sollst ihn aufheben, sagt er, falls einmal jemand kommt, der nicht nur die mit dem Wasser hören will.
= druck
> Die Division, die den Vercors angriff, führte der Generalleutnant Karl Pflaum. Nach dem Krieg stand er in Lyon vor Gericht. Das Verfahren wurde abgebrochen, weil er krank war, und er kehrte ohne Urteil nach Deutschland zurück.
` },
{ id: 'husum46', ort: 'Husum', art: 'folge', zeit: '1946-08..1949', wenn: 'held = hannes & hannes.lebt & weg_brief & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Die dritte Seite
@ hafen regen | ohlsen46 l | du r mantel schieber
> Husum, britische Zone. Drei Züge, der letzte ohne Fenster. In der Brusttasche hast du seit jener Nacht vor Korsun einen Brief, in Wachstuch gewickelt. An der Tür steht noch „Dr. med. Ohlsen“, frisch geputzt. Die Frau, die aufmacht, sieht zuerst auf deine Tasche und dann erst in dein Gesicht.
ohlsen46: Er lebt nicht mehr, oder? Sagen Sie es gleich.
held: Das weiß ich nicht. Er ist bei seinen Verwundeten geblieben. Elf Mann. Danach hat ihn keiner mehr gesehen.
{wenn weg_alle}ohlsen46: Es waren zwölf. Der Zwölfte hat mir geschrieben, ein Herr Behnke. Er hat jetzt Prothesen und singt wieder im Chor. Er schreibt, zwei Mann hätten ihn getragen, und ein Verrückter mit einem Bettlaken sei vorangegangen.
@ stube +tisch | ohlsen46 l nah sitzt +brief | du r nah
> Sie liest im Sitzen, die Brille in der Hand. Zwei Seiten kann man gut lesen. Auf der dritten ist die Tinte verlaufen. Man sieht noch den Anfang, „Im ersten Winter habe ich“, und ganz unten: „darum bleibe ich jetzt.“
ohlsen46: Im ersten Winter war er Arzt in einem Lager für russische Gefangene. Mehr hat er mir nie gesagt. Sie haben den Brief gelesen, bevor er nass geworden ist.
> Das hast du. Er hatte es dir erlaubt. Auf der dritten Seite hat er geschrieben, dass er jeden Morgen am Lagertor gestanden hat. Wer noch gerade stehen konnte, den schickte er nach rechts, zur Arbeit. Wer nach links kam, bekam die halbe Ration. Von denen hat im Frühjahr keiner mehr gelebt.
?? Sie hält dir das Blatt hin, auf dem fast nichts mehr steht. Was sagst du ihr?
? Alles, was auf der dritten Seite gestanden hat. {husum_wahr, nerven +1, schuld -1}
?> Sie steht auf und wäscht sich die Hände, sehr lange, wie vor einer Operation. „Wie viele?“, fragt sie mit dem Rücken zu dir. Er hat geschrieben, dass er nach dem ersten Monat nicht mehr gezählt hat. Am Abend, als du gehst, hat sie das Schild von der Tür genommen. Es liegt auf dem Küchentisch, mit der Schrift nach unten. Am Morgen, vom Bahnhof aus, siehst du, dass es wieder hängt.
? „Dass er Sie liebt. Und dass ihm der Hafen fehlt.“ {husum_leer, luegen +1}
?> Sie sieht dich freundlich an. „Das hat er in neunzehn Jahren kein einziges Mal gesagt“, sagt sie. „Sie lügen aus Höflichkeit. Das hat er auch getan.“ Sie faltet die dritte Seite an der alten Kante und legt sie in die Schublade, in der die Spritzen liegen. Die Schublade schließt sie ab.
= druck
# Was davon stimmt
> Von den etwa 5,7 Millionen sowjetischen Soldaten in deutscher Gefangenschaft starben rund 3,3 Millionen, die meisten schon bis zum Frühjahr 1942: an Hunger, Kälte und Seuchen in den Lagern, und durch Erschießungen. Auch deutsche Ärzte sortierten dort aus, wer noch arbeiten konnte. Doktor Ohlsen und seine Frau sind erfunden.
` },
{ id: 'priebe49', ort: 'Berlin-Johannisthal', art: 'folge', zeit: '1950-01..1950-06', wenn: 'held = hannes & hannes.lebt & weg_priebe & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Ein Bier
@ stube +tisch | priebevater50 l | priebe50 34 sitzt muede | du r mantel schieber
> Johannisthal, eine Wohnung hinter den alten Flugzeughallen. Der alte Mann an der Tür erkennt dich sofort. „Der Rückenflieger“, sagt er. Er war Monteur, als du Lehrling warst. Am Tisch sitzt sein Sohn, mit dem Rücken zur Wand. Kurz vor Weihnachten ist er in Frankfurt an der Oder aus dem Zug gestiegen, nach fünf Jahren und zehn Monaten.
priebe50: Hannes. Du bist ja noch älter geworden. Setz dich so, dass ich die Tür sehe.
{wenn weg_krohn}priebe50: Krohn lässt dich grüßen. Wir waren zusammen in der Kohle, in Stalino. Jeden Tag ein Strich, vom ersten an, zweitausendeinhundertneununddreißig. Er sagt, wenn du ihm im Graben etwas Schönes erzählt hättest, hätte er am ersten Abend sein ganzes Brot gegessen. Und am zweiten auch.
{wenn weg_schoen}priebe50: Von den drei Jungen ist einer wieder da. Die anderen zwei haben jeden Morgen gefragt, wann es nach Hause geht. Im ersten Frühjahr haben sie aufgehört zu fragen. Wenn du es ihnen gesagt hättest, wären sie im Graben geblieben. Dann wären sie sechs Nächte später beim Ausbruch dabei gewesen, am Fluss. Ich rechne das seit fünf Jahren hin und her, und es geht nie auf.
{wenn weg_zettel}priebe50: Den Passierschein hat Lehmann bis neunzehnhundertsechsundvierzig aufgehoben. „Gute Behandlung, sofortige Heimkehr nach dem Krieg.“ Dann hat ihm ein Wachmann Machorka angeboten, und sie hatten beide kein Papier.
{wenn weg_ostap_da}priebe50: Von Ostap weiß ich nichts. Ich hab in jedem Lager gefragt. Man fragt so etwas nur einmal.
{wenn weg_ostap}priebe50: Von Otto reden wir nicht. Nicht, solange das Fenster offen ist.
@ stube +tisch | priebevater50 l nah ernst | priebe50 34 weit sitzt | du r nah
> Der Alte hat zugehört und drei Gläser hingestellt, aber keines eingeschenkt.
priebevater50: Den Leuten im Haus habe ich gesagt, er ist verwundet in Gefangenschaft gekommen. Vier Familien, vier Söhne, und keiner ist wieder da. Jetzt will ich es wissen, Wieland. Hast du ihn geholt? Oder ist er gegangen?
?? Der junge Priebe sieht auf seine Hände. Was sagst du dem Alten?
? „Ich habe ihn geholt.“ {priebe_geholt, luegen +1, ruf_grund -1}
?> „Dann sind wir quitt wegen dem Fokker“, sagt der Alte und schenkt ein, dir zuletzt. Noch am selben Abend erzählt er es im Treppenhaus. Am Morgen wird sein Sohn wieder gegrüßt. Zwei Wochen später steht an deiner Tür mit Kreide ein Wort, und du wischst es weg. Priebe schickt dir eine Kiste Bier und keinen Zettel dazu.
? „Er hat mich gerufen. Zweihundert Schritte weit, und hinter ihm stand einer mit Gewehr.“ {priebe_gegangen, nerven -1}
?> Der Alte sagt lange nichts. Dann schenkt er seinem Sohn zuerst ein. „Seit Weihnachten hat er mich nicht angesehen“, sagt Priebe später auf der Treppe zu dir. „Danke.“ Im Haus grüßt sie seitdem keiner mehr. Das Bier holen sie jetzt immer zu zweit.
= druck
# Was davon stimmt
> Die letzten großen Transporte deutscher Kriegsgefangener kamen Ende 1949 und Anfang 1950 aus der Sowjetunion zurück. Rund zehntausend, die dort verurteilt worden waren, kamen erst 1955. Von etwa drei Millionen deutschen Gefangenen in sowjetischer Hand kam nach deutschen Schätzungen jeder Dritte nicht wieder, von den Männern aus Stalingrad vierzehn von fünfzehn. Vater und Sohn Priebe sind erfunden.
` },
{ id: 'milka47', ort: 'Berlin', art: 'folge', zeit: '1947-02..1949', wenn: 'held = hannes & hannes.lebt & (pinto_gedeckt | pinto_stumm) & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Wegen ein Haus
@ buero | milka47 l sitzt ernst +buch | tafel 60 50 s70 | du r mantel schieber
> Jugoslawische Militärmission, Berlin. Auf der Vorladung standen zwei Zeilen Deutsch mit zwei Fehlern: Man bittet um Ihr Erscheinen wegen ein Haus. Hinter dem Schreibtisch sitzt eine Dolmetscherin in Uniform, höchstens achtzehn. Der Stern an ihrer Mütze ist aus Metall. Früher hatte sie einen aus rotem Garn.
milka47: Setzen Sie sich, Herr Wieland. Den Gang habe ich erkannt. Sie gehen immer noch wie einer, der etwas hinter sich herzieht.
{wenn haus_alle}milka47: Von den neun, die an dem Morgen im Bett gelegen sind, haben am Abend neun gelebt. Ich sage das gern. Ich kann es sonst von keinem Haus sagen.
{wenn haus_viele}milka47: Es sind nicht alle geblieben an dem Tag. Aber die meisten. Fikret bäckt wieder Brot, in Petrovac, mit einem Arm.
{wenn haus_wenige}milka47: Ich habe die Betten gezählt an dem Abend. Ich zähle sie jetzt noch manchmal, vor dem Einschlafen, und es sind immer zu wenige voll.
{wenn haus_josip}milka47: Josip ist mein Bruder. Das habe ich Ihnen damals nicht gesagt. Er ist jetzt Lokführer.
@ buero | milka47 l nah sitzt ernst +buch | du r nah
milka47: Wir suchen den Mann mit dem Foto. Er war an dem Tag in elf Häusern. In vieren davon wohnt niemand mehr.
{wenn pinto_stumm & drvar_mit}milka47: Und am nächsten Tag ist er noch einmal gekommen, mit einem Zettel. Die Frau Doktor war bei einem Bauern im Heu, sechs Kilometer weiter. Er hat genau gewusst, wie sie heißt.
> Wie er heißt, hast du nie erfahren. Aber du kennst einen, der es weiß. Kolbe wohnt in Britz und repariert Nähmaschinen. Er hat dich im letzten Herbst auf der Straße erkannt und den Hut gezogen.
{wenn drvar_kolbe}> Kolbe hat damals für dich gelogen. Ohne ihn wärst du an dem Tag an die Wand des Schulhauses gestellt worden.
{wenn !drvar_kolbe}> An dem Tag hat Kolbe in dem Haus keinen Schuss abgegeben, jedenfalls nicht, solange du hingesehen hast. Was er vorher gemacht hat, in Russland, hat er dir nie erzählt.
milka47: Haben Sie einen Namen für mich?
?? Sie hat den Stift schon angesetzt. Sagst du ihr, wo Kolbe wohnt?
? „Kolbe, in Britz. Der weiß, wie er heißt.“ {kolbe_genannt, nerven +1}
?> Zwei Wochen später steht in Britz ein Schild im Fenster: Vorübergehend geschlossen. Kolbe hat den Namen gesagt, gleich am ersten Tag. Den mit dem Foto finden sie in einem Lager bei Bremen, unter dem Namen eines Toten, und in Banja Luka bekommt er seinen eigenen wieder und dann den Strick. Kolbe bekommt zwölf Jahre. 1952 lassen sie ihn heim. Er schreibt dir eine Karte: „Den Befehl hätte ich auch verstanden.“ Du drehst sie lange um und um und weißt nicht, wie er es meint.
? „Nein. Ich habe seinen Namen nie gehört.“ {kolbe_verschwiegen, schuld +1, luegen +1}
?> Es ist sogar wahr. Sie schreibt „Nein“ in eine Spalte, in der schon sehr viele Nein stehen. [pinto_gedeckt ? „Damals haben Sie besser gelogen“, sagt sie, ohne aufzusehen. | „Damals haben Sie auch nichts gesagt“, sagt sie, ohne aufzusehen.] Der Mann mit dem Foto ist nie gefunden worden. Vielleicht verkauft er heute irgendwo Kühlschränke. Du siehst dir seitdem Verkäufer genauer an.
= druck
# Was davon stimmt
> Jugoslawien suchte nach dem Krieg Tausende Deutsche wegen Verbrechen im besetzten Land. In Berlin hatte es dafür eine Militärmission. Nach jugoslawischer Zählung bewilligten die westlichen Mächte etwa zweihundert von mehr als achtzehnhundert Anträgen. In Jugoslawien wurden viele der Ausgelieferten zum Tod oder zu langer Haft verurteilt. Milka, Kolbe und der Mann mit dem Foto sind erfunden.
` },
{ id: 'apfel46', ort: 'Dachau', art: 'folge', zeit: '1946-04..1947-10', wenn: 'held = hannes & hannes.lebt & (beutefallschirm | mob_tot | mob_nieder | mob) & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Zwanzig Leute
{wenn mob}-> aushang
@ stube | postler46 l reicht +umschlag | du r nah
> Die Vorladung ist zweisprachig. Auf Englisch heißt es, du mögest erscheinen, auf Deutsch, du hättest. Amerikanisches Militärgericht, Lager Dachau, Tor drei. Der Fall heißt „Kleinenholte–Ahlenkamp“, drei Flieger aus derselben Maschine[beutefallschirm ? , davon einer lebend. Der hat deinen Namen genannt. | . Dein Name steht auf dem Blatt, das damals der Feldwebel ausgefüllt hat.]
-> saal
:aushang
@ bahnhof | schupo l weit | du r nah mantel
> Am Bahnhof hängt zwischen den Suchmeldungen ein Zettel der Amerikaner. „Wer war im Spätsommer 1944 in Kleinenholte, Kreis Unna, Zeuge?“ Er hängt so, dass man ihn im Gehen lesen kann. Die meisten gehen dabei schneller.
?? Es weiß niemand, dass du dort warst. Meldest du dich?
? Du reißt einen Streifen mit der Adresse ab. {apfel_gemeldet, schuld -1} -> saal
? Du gehst weiter, wie damals. {apfel_vorbei, schuld +1} -> vorbei
:vorbei
@ bahnhof abend | du r nah mantel muede
> Eine Woche lang nimmst du einen anderen Ausgang. Dann hängt an der Stelle ein Fahrplan. In der Zeitung liest du im Herbst drei Zeilen: ein Ortsgruppenleiter, Freispruch in einem von drei Punkten, für den Mann im Apfelbaum habe sich kein Zeuge gefunden.
-> druck
:saal
@ gericht fahne | boekamp46 l sitzt | haupt46 40 weit zeigt | huels46 72 weit sitzt hinten | dreyer46 86 weit sitzt hinten
> Man verhandelt in Dachau, im Lager selbst, in einem langen Raum hinter dem Stacheldraht. Bökamp trägt eine Nummer an einer Schnur um den Hals, wie alle Angeklagten. Er ist schmäler geworden und hat einen guten Anzug an, wahrscheinlich den einzigen, den er je hatte.
> Auf den Bänken hinten sitzt das Dorf. Sie sind gemeinsam gekommen, mit einem Lastwagen der Molkerei, und sitzen da wie bei einer Beerdigung, bei der noch nicht feststeht, wer gestorben ist.
boekamp46: Ich war an dem Tag in Münster, bei der Kreisleitung. Dafür habe ich zwei Zeugen.
@ gericht | haupt46 l | boekamp46 30 weit sitzt | du r nah mantel
{wenn mob_notiz}> Du holst den Zettel aus der Brieftasche. Er ist in vier Teile zerfallen, und der Hauptmann legt sie auf seinem Tisch nebeneinander wie ein Kind sein Puzzle. „Bökamp, Friedrich.“ Dein Bleistift, sein Vorname, das Datum. Einer von den zwei Zeugen aus Münster möchte danach noch einmal nachdenken.
{wenn mob_bericht}> Der Hauptmann legt ein Blatt auf den Tisch, einen Vordruck, das Kreuz bei „abgestürzt“. Er hält eine Lupe an den Rand. „Erschlagen, zwanzig Personen, 16.30 Uhr, Zeuge Wieland.“ Der Feldwebel hat das Original behalten. Er hat es durch die Gefangenschaft gebracht, im Futter seiner Mütze.
{wenn mob_luege}> Der Hauptmann legt ein Blatt auf den Tisch, einen Vordruck, das Kreuz bei „abgestürzt“. „Nach Angabe des Zeugen Wieland“, liest er vor. „Sind Sie das?“ Bökamp sieht dich zum ersten Mal an, und es ist beinahe etwas Freundliches darin.
{wenn mob}> „Und wo waren Sie?“, fragt der Hauptmann. Auf der Straße, sagst du, hundert Schritte weit weg. „Going where?“ Zum Bahnhof. Er schreibt es auf, und das Mädchen an der Schreibmaschine schreibt es auch auf, sodass es zweimal dasteht.
{wenn !mob_notiz & !mob_bericht & !mob_luege & !mob}> Du sagst, was du gesehen hast. Bökamp sagt, er habe dich nie gesehen. So steht es dann im Protokoll, untereinander, zwei Sätze, gleich lang.
haupt46: Herr Bökamp says he was alone against twenty. Er sagt, das Volk war es. Wer stand unter dem Baum, Mr. Wieland? Namen.
?? Hinten im Saal hustet keiner mehr. Welche Namen nennst du?
? „Bökamp.“ Nur den. {apfel_einer} -> einer
? Alle, die du noch weißt. {apfel_alle} -> alle
? „Ich habe niemanden erkannt.“ {apfel_keiner, luegen +1} -> keiner
:einer
@ gericht | dreyer46 l weit sitzt | huels46 34 weit sitzt gesicht | du r nah mantel
> Man hört es auf den Bänken, so ein Geräusch, wenn viele auf einmal ausatmen. Lehrer Dreyer nickt dir zu wie einem Schüler, der das Richtige gesagt hat. Frau Hülsmann nickt nicht.
> Das Gericht braucht vierzig Minuten. Lebenslang für die zwei in Ahlenkamp[beutefallschirm ? , drei Jahre für den, der lebt. | und für den im Apfelbaum.] Im Dorf heißt es von da an, Bökamp sei es gewesen. Es ist nicht falsch, und es passt für alle.
-> gang
:alle
@ gericht | haupt46 l | huels46 40 weit sitzt gesicht | dreyer46 60 weit steht zorn | du r nah mantel
> Es dauert elf Minuten. Rump, der eine Forke hatte. Wessel mit dem Hammer. Dreyer, der jetzt wieder Lehrer ist. Fräulein Tacke, den Vornamen weißt du nicht. Bei Frau Hülsmann hörst du dich selber stocken, und dann sagst du sie auch.
dreyer46: Und Karl? Karl war zwölf! Wollen Sie den auch noch?
> Ja, sagst du, der hatte einen Stein. Der Hauptmann streicht das Kind durch. Von den anderen werden drei angeklagt, zwei verurteilt und nach ein paar Jahren alle wieder nach Hause geschickt. In Kleinenholte bekommst du nie wieder ein Glas Wasser.
-> gang
:keiner
@ gericht | haupt46 l verschraenkt | boekamp46 30 weit sitzt froh | du r nah mantel
> „Niemanden“, wiederholt der Hauptmann. Er fragt es noch einmal auf Deutsch, für den Fall, dass es an der Sprache liegt. Dann schraubt er seine Füllfeder zu.
{wenn beutefallschirm}haupt46: Sergeant Hegemann says you were the only man in that town. He will be surprised.
> Verurteilt wird Bökamp trotzdem, für Ahlenkamp, dort hat einer geredet. Vor dem Tor steht das Dorf um dich herum, und Rump will dir eine Speckseite schenken. Er hat sie schon mitgebracht. Er hat also gewusst, was du sagen wirst.
-> gang
:gang
{wenn mob_wessel}@ treppe | wessel46 l nah schieber | du r nah mantel
{wenn mob_wessel}wessel46: Heinz hat geschrieben. Eine Karte, fünfundzwanzig Wörter, mehr dürfen sie nicht. Er lebt. Ich habe ihm zurückgeschrieben, was Sie zu mir gesagt haben. Und was ich dabei in der Hand gehabt habe.
{wenn mob_huels}@ treppe | huels46 l nah | du r nah mantel
{wenn mob_huels}huels46: Den Spaten hab ich noch. Man hat ja nur den einen. Ich denke jedes Mal daran, bei jeder Reihe Kartoffeln. Ich wollte nur, dass Sie das wissen.
{wenn mob_tot | mob_nieder}> Draußen, am Zaun, steht auf einem Schild, wie weit es zu den Toiletten für Zeugen ist. Du gehst daran vorbei und immer weiter, bis zur Straße nach München, und erst dort fällt dir ein, dass du mit dem Zug da bist.
:druck
= druck
# Was davon stimmt
> Amerikanische Militärgerichte verhandelten von 1945 bis 1947 in Dachau 489 Fälle gegen 1.672 Angeklagte. Ein großer Teil betraf ermordete Flieger. Vor Gericht standen Ortsgruppenleiter, Polizisten, Männer der Landwacht und gewöhnliche Dorfbewohner.
> Viele sagten aus, es sei „das Volk“ gewesen oder sie hätten die anderen nicht erkannt. Eine Reihe von Todesurteilen wurde vollstreckt, viele Strafen wurden später herabgesetzt. 1958 verließen die letzten vier Verurteilten das Gefängnis in Landsberg.
> Der Fall Kleinenholte, Bökamp, der Hauptmann und alle Zeugen sind erfunden.
` },
{ id: 'apfel47', ort: 'Berlin', art: 'folge', zeit: '1947-02..1949', wenn: 'held = hannes & hannes.lebt & (mob_heil | mob_schlimm | mob_tot | mob_nieder) & !bei.haft & !bei.fern', t: `
{wenn mob_tot | mob_nieder}-> mutter
# Post aus Quincy
@ stube | du 62 weste haelt +brief
> Der Umschlag ist blau und rot gestreift. Er war über München, Dachau und zwei falsche Wielands unterwegs. Drinnen liegt ein Foto: ein junger Mann mit einer Schirmmütze vor sehr vielen Schienen.
@ bahnhof | lok 74 60 s90 | leo47 34 froh winkt
leo47: Dear Mr. Wieland. I work for the railroad now, the Burlington. In the yards. I know, I know. Hier in Quincy.
> Er schreibt jede zweite Zeile auf Deutsch, und jede dritte davon ist Platt. Die Großmutter ist sechsundachtzig und fragt ihn jeden Tag, wie es daheim in Rheine aussieht. „Wat sall ick iähr säggen?“, steht da, was soll ich ihr sagen? Er hat Rheine von oben gesehen, zweimal.
{wenn mob_schlimm}leo47: The arm is okay when it rains. When the sun shines it hurts. The doctor says it should be the other way around.
{wenn mob_platt}leo47: You told me to talk like Grandma. I did, and some stopped, and some got worse. I think about the ones who got worse. What did I say wrong?
{wenn mob_stumm}leo47: You told me to shut up. I was mad about that for a year. Then I had two years to think about it.
@ stube nacht +tisch | leo47 l weit | du r nah weste +brief
{wenn mob_huels}leo47: One word I remember. The lady with the shovel, she said it to you, and then she went home. Grete. Who was Grete?
{wenn !mob_huels}leo47: One word I remember. The lady with the shovel, she said it all the way, over and over. Hamm. Had she somebody in Hamm?
?? Er war über Hamm, im April 1944, er hat es dir selbst gesagt. Was antwortest du?
? Du schreibst ihm, wer Grete war. {apfel_grete} -> grete
? „Nichts, was Sie wissen müssen.“ {apfel_schweigt, luegen +1} -> schweigt
:grete
@ kueche +tisch | huels46 34 gesicht
> Er antwortet dir nicht mehr. Im Herbst steht in einem Brief aus Kleinenholte, Frau Hülsmann habe Post aus Amerika. Sie könne es nicht lesen und wolle es sich auch nicht vorlesen lassen. Sie habe es in die Schublade zu Gretes Sachen gelegt, da liege es gut.
-> druck
:schweigt
@ stube abend | du 62 weste haelt +brief
> Zu Weihnachten kommt eine Karte mit einem Baby darauf. „We named her Margaret“, schreibt er, „we call her Gretchen. I just liked the sound of it.“ Du hast ihm gesagt, dass nichts dagegen spricht.
-> druck
:mutter
# Die Mutter
@ stube | du 62 weste haelt +brief
> Der Umschlag ist blau und rot gestreift. Er war über München, Dachau und zwei falsche Wielands unterwegs. Die Schrift ist die einer Frau, die auf Deutsch schreiben gelernt hat und es dreißig Jahre nicht gebraucht hat.
mutterheg47: Werter Herr. Ich bin die Mutter von Leo. Die Army hat geschrieben, er ist gefallen. Dann haben sie geschrieben, er ist gestorben. Jetzt schreiben sie, es war ein Mann von der Luftwaffe bei ihm. Das sind Sie.
mutterheg47: War er allein? Hat er noch etwas gesagt? Meine Schwiegermutter ist aus Rheine. Sie fragt mich jeden Tag, was das für Leute waren.
{wenn mob_platt}> Er hat etwas gesagt. „Lüe, ick häbb Duorst.“ Du hörst es, wenn du einen Wasserhahn aufdrehst.
{wenn mob_stumm}> Er hat fast nichts gesagt. Du hattest ihm geraten, den Mund zu halten.
?? Du hast drei Blätter angefangen. Auf einem steht nur „Liebe Frau Hegemann“. Welches schickst du ab?
? Du schreibst, wie es war. {apfel_wahr, nerven +1} -> wahr
? „Es ging schnell. Er hat nicht gelitten.“ {apfel_luege, luegen +1} -> luege
? Keines. {apfel_stumm, schuld +1} -> stumm
:wahr
@ kirche | mutterheg47 36 haelt +brief
> Es werden vier Seiten. Du schreibst von dem Baum, von dem Spaten und dass du auf der falschen Seite gestanden hast. Nach zwei Monaten kommt eine Karte aus Quincy. „Danke, dass Sie nicht geschrieben haben, dass es schnell ging. Das haben alle anderen geschrieben.“ Der Schwiegermutter habe sie gesagt, es seien Leute aus dem Süden gewesen.
-> druck
:luege
@ stube nacht +tisch | du r nah weste gesicht
> Du weißt, von wem du den Satz hast. Eine Frau mit einem Besen hat ihn dir auf der Dorfstraße entgegengerufen, das schreibt man allen. Es kommt ein Paket mit Kaffee, Seife und einer Männerjacke, kaum getragen. Sie passt dir. Du ziehst sie nie an.
-> druck
:stumm
@ stube nacht +schreibtisch | du r nah weste
> Der Brief liegt erst auf dem Tisch, dann unter der Zeitung, dann im Schrank. Zu Weihnachten kommt eine Karte ohne Text, nur mit der Adresse, damit du siehst, dass sie noch stimmt.
:druck
= druck
# Was davon stimmt
> Quincy am Mississippi hatte schon 1850 ein deutsches Viertel, und viele seiner Familien kamen aus dem Münsterland und aus Ostwestfalen. Die Eisenbahn, bei der man dort Arbeit fand, trägt den Namen der Stadt: Chicago, Burlington and Quincy.
> Angehörige getöteter Flieger erfuhren oft erst durch die Verfahren in Dachau, wie ihre Söhne gestorben waren. Leo Hegemann, seine Mutter und Frau Hülsmann sind erfunden, und ob man um 1930 in Quincy noch Platt sprach, ist nicht belegt.
` },
{ id: 'pinto50', ort: 'Berlin', art: 'folge', zeit: '1950-02..1953', wenn: 'held = hannes & hannes.lebt & (pinto_gedeckt | drvar_blieb) & !bei.haft & !bei.fern', t: `
# Neun Namen
@ stube +tisch | du r sitzt weste +brief
> Der Brief hat eine Marke, auf der eine Amphore ist, und die Schrift daneben kannst du nicht lesen, nur den Stempel: Haifa. Drinnen ist die Schrift deutsch und sehr klein. Für eine Ärztin kann man sie gut lesen.
pinto44: Lieber Herr Wieland. Ich bin Schulärztin geworden und sehe den Kindern in den Hals. Ihre Adresse habe ich von Milka. [haus_ohne ? Ihre Pistole habe ich beim Umzug nach Bihać gefunden, ganz unten im Kessel, unter dem Kalk. Ich habe sie in die Una geworfen. Sie war sehr sauber. | Ihre Pistole hat mir nie gefallen, das habe ich Ihnen gesagt.]
{wenn pinto_gedeckt}pinto44: Die Frau Pichler hat mir geschrieben, die echte, aus Wien. Ich habe ihr gestanden, dass ich einen Tag lang so geheißen habe wie sie. Sie findet, das sei das Mindeste.
> Dann kommt eine Liste. Josef, Stana, Mile, Rade, Fikret, Antonio, Dušan, Jovo, Marija. Hinter jedem Namen steht, was aus ihm geworden ist. Drei Zeilen sind leer[haus_alle ? . Sie sind erst später leer geworden, nicht an deinem Tag. | , mindestens zwei davon seit deinem Tag.]
{wenn drvar_getragen}> Antonio war der auf deiner Trage. Er war Italiener und Kellner, und jetzt ist er es wieder, in Triest. Er lässt ausrichten, du hättest vorn getragen wie ein Ochse, und das sei in seiner Gegend ein Lob.
@ stube nacht +tisch | du r nah sitzt weste +brief
pinto44: Nur eines wüsste ich gern, und ich frage es ohne Zorn. Sie haben an dem Tag neun Betten von den Fenstern weggezogen. Wer hatte denn die hergebracht, die durch die Fenster geschossen haben?
?? Du hast den ganzen Abend ein leeres Blatt vor dir. Was schreibst du ihr?
? „Ich. Neun Mann. Um sieben Uhr früh, in meinem Segler.“ {pinto_wahr, schuld -2, nerven +1}
?> Nach fünf Wochen kommt eine Antwort, eine einzige Zeile und ein Foto. Auf dem Foto ist ein Schulhaus mit einem neuen Dach. „Das habe ich an Ihren Stiefeln gesehen, als Sie hereingekommen sind“, steht auf der Rückseite. „Ich wollte nur wissen, ob Sie es auch wissen.“
? „Ich war abkommandiert. Man hat mich nicht gefragt.“ {pinto_dienst, schuld +1}
?> Nach fünf Wochen kommt eine Postkarte mit einem Hafen darauf. „Ich bin auch einmal abkommandiert worden“, schreibt sie. „1941, nach Bosnien, gegen die Syphilis, von Leuten, die gehofft haben, dass ich nicht zurückkomme. Ich habe trotzdem jeden Tag gewusst, wen ich mitbringe.“ Es ist die letzte Post von ihr.
= druck
# Was davon stimmt
> Von rund achtzigtausend Juden in Jugoslawien überlebten etwa zwölftausendfünfhundert den Krieg. Mehr als die Hälfte von ihnen ging zwischen 1948 und 1952 nach Israel. Die jüdischen Ärzte, die 1941 von Zagreb nach Bosnien geschickt wurden, sind belegt: Die Quellen nennen zwischen achtzig und einhundertvierzig. Viele von ihnen gingen später zu den Partisanen. Dr. Pinto und ihre neun Kranken sind erfunden.
` },
{ id: 'stapf50', ort: 'Berlin', art: 'folge', zeit: '1950-02..1952', wenn: 'held = hannes & hannes.lebt & weg_ostap & !bei.haft & !bei.fern & !bei.england & !bei.ausland', t: `
# Obergefreiter Stapf
@ stube nacht | ostap50 l nah +brief | du r nah weste
> Er klopft nicht, er steht nur vor der Tür, bis du sie zufällig aufmachst. Er spricht jetzt Deutsch wie ein Schlesier, denn von Schlesiern hat er es gelernt, fünf Winter lang in derselben Baracke. In seinem Entlassungsschein steht: Stapf, Otto, geboren in Glogau.
{wenn stapf_luege}ostap50: Neunmal verhört. Immer nachts, immer wegen einem Punkt. In der Liste war hinter meinem Namen ein Punkt, und keiner hat gewusst, warum.
{wenn stapf_wahr}ostap50: Fünf Jahre hat keiner gefragt. In der Liste stand neben meinem Namen „geprüft“, und eine Unterschrift. Die hatte so ein B, wie in einem Schulheft.
{wenn !stapf_luege & !stapf_wahr}ostap50: Im Lazarett war ich vier Wochen stumm, wegen dem Fieber. Das hat mir das Leben gerettet. Danach konnte ich schon „jut“ sagen.
> Nach Moryntsi kann er nie wieder. Er kann nicht einmal eine Karte schreiben. Seine Mutter weiß nicht, dass er lebt. Dann legt er dir einen Brief auf den Tisch, blaue Tinte, eine Frauenschrift.
@ stube nacht +tisch | ostap50 l nah gesicht | du r nah +brief
> „Lieber Otto! Dein Name hat auf der Heimkehrerliste gestanden. Ich habe es dreimal gelesen. Wir wohnen jetzt in Peine, das weißt Du ja nicht. Ich komme am Sonntag um zehn nach zwei am Bahnhof Zoo an. Den Jungen bringe ich mit. Er kennt Dich nur vom Foto. Deine Grete.“
ostap50: Ich hab seinen Mantel getragen. Sein Buch. Seinen Geburtstag. Ich hab ihn auch begraben, ich hatte ja die Schaufel. Und jetzt kommt seine Frau.
?? Es ist Freitagnacht. Der Name war deine Idee. Was tut ihr am Sonntag?
? Zusammen zum Bahnhof gehen und es ihr sagen. {stapf_bahnhof, nerven +2, schuld -1}
?> Sie sieht ihn an und dann an ihm vorbei, ob noch einer aussteigt. Er sagt es ihr selbst. Sie schlägt ihm die Handtasche ins Gesicht, zweimal. Dann setzt sie sich auf ihren Koffer und fragt, wo Otto liegt. Und da ist unter allen Menschen auf der Welt genau einer, der es weiß: hinter einer Scheune, vierzig Schritt nach Osten, unter einer Birke. „Ich hab ihm die Stiefel angelassen“, sagt Ostap. Der Junge hat die ganze Zeit seine Hand gehalten. Es hat ihm nur noch keiner gesagt, dass er loslassen kann.
? Ihm Geld geben, damit er am Sonntag nicht mehr da ist. {stapf_fort, geld -1, schuld +2}
?> Am Sonntag stehst du allein am Bahnsteig, hinter einer Säule. Eine Frau und ein Junge gehen von Mann zu Mann und sehen jedem ins Gesicht, auch dir. Du schüttelst den Kopf. Im Herbst kommt eine Karte aus einem belgischen Bergwerk, von einem Eduard, den du nicht kennst: „Hier fragt keiner. Jeder zweite ist ein anderer.“ In der Zeitung steht jede Woche dieselbe Suchanzeige.
? Ihr schreiben, dass in der Liste ein Fehler steht. Otto ist tot, seit Februar 1944. {stapf_brief, nerven +1}
?> Sie kommt nicht. Nach drei Wochen antwortet sie. „Ein Fehler unterschreibt nicht. Auf seinem Entlassungsschein ist eine Unterschrift, ich habe sie mir zeigen lassen. Otto hat das O immer von rechts angefangen. Wer auch immer das ist, sagen Sie ihm, ich will nur wissen, ob er dabei war.“ Ostap trägt den Brief ein Jahr lang mit sich herum. Dann fährt er nach Peine.
= druck
# Was davon stimmt
> Wer als sowjetischer Bürger in deutschem Dienst gestanden hatte, dem drohten in der Sowjetunion Lager oder Tod. Die Westmächte lieferten bis 1946 viele von ihnen aus. Tausende lebten danach unter falschem Namen weiter. In den Zeitungen und auf den Bahnhöfen suchten Frauen noch bis in die Fünfzigerjahre mit Fotos und Listen nach ihren Männern. Ostap und die Familie Stapf sind erfunden.
` },
{ id: 'kreuz48', ort: 'Flugplatz Gatow', art: 'folge', zeit: '1948-08..1949-04', wenn: 'held = hannes & hannes.lebt & seinestrasse & !bei.haft & !bei.fern', t: `
# Ein Fragezeichen
@ flugplatz | pryce48 l nah +kanne sitzt | lader48 44 weit geht | kiste 66 82 s70 | du r mantel schieber
> Gatow, die Luftbrücke. Alle paar Minuten landet einer mit Kohle. Heute haben sie noch Leute gebraucht, und du schleppst Säcke, für ein warmes Essen und weil du die Motoren gern hörst.
pryce48: Sie waren Flieger. Man sieht es daran, wie Sie um die Propeller herumgehen.
> Er heißt Pryce, kommt aus Swansea und spricht das Deutsch, das man in drei Jahren Besatzung lernt. Er hat eine Thermosflasche und zehn Minuten Zeit. Vor vier Jahren hat er Typhoon geflogen, über der Normandie. Du sagst, dass du da unten warst. Im August, auf der Straße zur Seine.
@ flugplatz | pryce48 l nah +buch | du r mantel schieber ernst
> Er stellt den Becher ab. Dann holt er sein Flugbuch aus der Mappe, blättert, und legt den Finger auf eine Zeile. 25. August 1944. „1 MET, Red Cross. Not attacked.“ Dahinter steht ein Fragezeichen.
{wenn jabo_kreuz}pryce48: Ein blauer Lastwagen, mitten auf der Straße, und alle saßen ganz still. Das Kreuz war wunderschön gemalt. Wie mit dem Zirkel.
{wenn !jabo_kreuz}pryce48: Ein blauer Lastwagen, mitten auf der Straße. Das Kreuz war braun und schief, wie mit Tee gemalt. So malt keiner, der lügt, habe ich gedacht.
{wenn jabo_gelesen & !jabo_geglaubt}-> echt
pryce48: Mein Freund Davies hat dem nächsten nicht mehr geglaubt. Das war auf der Waldstraße, eine Stunde später. War Ihres echt?
?? Er fragt es sehr ruhig, und er hat den Bleistift schon in der Hand. Was sagst du?
? „Nein. Wir waren vierzehn gesunde Männer.“ {kreuz_gesagt, nerven -1}
?> Er sieht die Zeile lange an. Dann radiert er das Fragezeichen weg und schreibt nichts hin. „Davies hat sich den Film sechsmal angesehen“, sagt er. „Ich habe ihm immer gesagt, meiner sei echt gewesen. Einer von uns beiden muss doch recht gehabt haben.“ Er schüttet den Rest Tee auf den Beton. „Danke, dass Sie es gesagt haben“, sagt er, und es klingt, als hätte er lieber nicht gefragt.
? „Ja. Acht Verwundete.“ {kreuz_gelogen, luegen +1, schuld +1}
?> Er atmet aus. Er radiert das Fragezeichen weg, bläst die Krümel vom Papier und klappt das Buch zu. „Gut“, sagt er. „Das ist gut. Das schreibe ich Davies.“ Er schenkt dir die Thermosflasche. Du trägst sie den ganzen Tag mit dir herum, und getrunken hast du nichts daraus.
-> druck
:echt
pryce48: War es echt?
held: Acht Mann. Liegend.
{wenn jabo_leben}held: Drüben waren es immer noch acht.
@ flugplatz | pryce48 l nah hinten | du r mantel schieber
> Er sagt nichts. Er dreht sich um und sieht den Maschinen zu. Nach einer Weile sagt er, sie hätten Leute mit Gewehren aus Sankas springen sehen. Sein Freund Davies habe danach auf jedes Kreuz geschossen, und auf der Waldstraße sei eines echt gewesen. Er selbst habe jedes Mal hinuntergesehen, sechs Sekunden länger als erlaubt. Einmal habe ihn das fast den Kopf gekostet.
> Dann radiert er das Fragezeichen weg. Er schreibt eine Acht hin, ganz klein, und macht einen Kreis darum.
{dann nerven -2}
pryce48: Trinken Sie. Ich muss in vier Minuten rollen.
:druck
= druck
# Was davon stimmt
> Vom Juni 1948 bis zum Mai 1949 sperrte die Sowjetunion die Straßen, Schienen und Kanäle nach West-Berlin. Amerikaner und Briten versorgten zwei Millionen Menschen aus der Luft. In Gatow landeten vor allem die Briten. Viele der Besatzungen hatten drei Jahre vorher noch Bomben auf dieselbe Stadt geworfen. Beim Entladen halfen Tausende Berliner.
> Pryce, Davies und das Flugbuch sind erfunden. „MET“ war die Abkürzung für Kraftfahrzeuge.
` },
{ id: 'kurt46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1948', wenn: 'held = hannes & hannes.lebt & weisses_band & !bei.haft & !bei.fern', t: `
# Zweihundert Pfund
@ ruinen | kurt46 l nah +umschlag | auto 72 82 s110 | du r
> Ein britischer Jeep hält, und ein Sergeant steigt aus. An der Schulter hat er das fliegende Pferd der Fallschirmjäger. Auf dem Namensschild steht Long.
kurt46: Na? Zählen Sie noch?
{wenn band_mitte}kurt46: Der aus der Ackerstraße. Ick hab den jesucht, wissen Se dit? Die Ackerstraße is weg.
{wenn band_kurtweg}> Er hat im Wald gestanden, sagt er, ganz still, wie er es gelernt hat. Er hat gedacht, du zählst noch einmal. Um fünf hat er aufgehört, das zu denken. Danach hat ihn eine Bäuerin in Ede vier Wochen lang unter ihrer Küche versteckt.
{wenn band_kurtweg}kurt46: Ick sag dit nich, damit Sie sich schämen. Ick sag dit, weil ick’s sonst keenem erzählen kann.
{wenn band_kurt}> Er hat vier Wochen lang bei einem Bauern unter der Küche gelegen, sagt er, mit einem Funker aus Leeds, der im Schlaf sang. Im Oktober kam er über den Fluss.
{wenn band_kurt}held: Du hättest nicht bleiben müssen.
{wenn band_kurt}kurt46: Ick bin schon mal mit’m vollen Boot weg, und mein Vater stand am Ufer. Dit macht man nur einmal.
{wenn band_platz}kurt46: „Ich nehme das nächste“, hat er jesagt. Wir ham in Driel jestanden bis um sieben und uff det nächste jewartet.
{wenn band_haus}> Tansley schreibt jede Woche, sagt er. Er war in einem Lager in Schlesien, dann ist er zu Fuß durch halb Deutschland gegangen, mit der Hüfte. Er rasiert sich mit einem Pinsel aus einem Kaufhaus. Den anderen, sagt er, sollst du behalten.
{wenn band_mit & band_alle}> Tansley hat im Mai geheiratet. Beim Tanzen, sagt Kurt, hält sich die Braut hinten an seinem Jackett fest. Keiner hat verstanden, warum die halbe Kapelle geweint hat.
@ amt +schreibtisch | kurt46 l nah +brief | suchfrau47 40 weit | du r
> Er sucht seinen Vater, Hermann Lang, Schuhmacher, zuletzt Kösliner Straße. Du gehst mit, weil in den Ämtern keiner weiß, wie man mit einem redet, der eine britische Uniform anhat und auf Berlinisch flucht.
> Sie finden ihn in einem Aktenbündel der Finanzverwaltung. Sechzehn Seiten hat jeder ausfüllen müssen, ehe er abgeholt wurde, was er besitzt, bis zum letzten Topf. Hermann Lang hat fast überall einen Strich gemacht. Ein Tisch. Zwei Stühle. Ein Schusterhammer.
> Auf Seite zwei stehen die Kinder. „Lang, Kurt, geboren 1924. Aufenthalt: England. Beruf: Landwirt.“
kurt46: Landwirt. Ick hab Kuhscheiße jeschippt.
> Er liest das Wort noch zweimal. Auf dem Umschlag steht ein Datum vom März 1943 und ein Ort in Oberschlesien.
@ ruinen abend | kurt46 ml nah +buch | du r
> Draußen zieht er ein Postsparbuch aus der Tasche. Zweihundert Pfund und vier Shilling. Er hat es bei Arnheim dabeigehabt, in Ölpapier, falls er seinen Vater unterwegs trifft.
kurt46: Und wat macht man jetz damit?
?? Er fragt es im Ernst, und er fragt dich, weil sonst niemand da ist, der weiß, wofür es war. Was sagst du?
? „Such dir einen, der heute fünfzehn ist.“ {kurt_buerge, ruf_grund +2, nerven -1} -> buerge
? „Kauf ihm einen Stein. Da steht dann sein Name.“ {kurt_stein, nerven +1} -> stein
? „Behalt es. Er hätte gewollt, dass du was zum Anfangen hast.“ {kurt_behalten} -> behalten
:buerge
@ klasse | kurt46 l nah | junge46 48 +koffer ernst | du r
> Am Schlachtensee stehen Holzbaracken, in denen jüdische Flüchtlinge aus Polen wohnen. Es gibt eine Schule darin, mit vier Lehrern und ohne Kreide. Janek ist fünfzehn. Er hat einen Onkel in Leeds, der ihn gern hätte, und keinen, der für ihn bürgt.
junge46: Ich will arbeiten. Egal was.
> Kurt dreht sich weg und sieht eine Weile aus dem Fenster. Dann fragt er den Jungen, ob er etwas gegen Kühe hat.
-> druck
:stein
@ werkstatt | kurt46 l nah | steinmetz46 40 weit +stock | du r
> In Weißensee stehen die Steine noch, hunderttausend und mehr. Der Steinmetz hat seine Werkstatt gleich am Tor. Er schreibt auf, was darauf soll. Name. Geboren. Dann hebt er den Bleistift und wartet auf das andere Datum.
kurt46: Det weeß keener.
> Der Steinmetz hat das in diesem Jahr schon oft gehört. Er sagt, dann lasse man die Stelle frei. Er mache sie nur glatt. Unter den Namen kommt noch ein Wort, das hat Kurt sich gewünscht: Schuhmacher. Es bleiben hundertzweiundachtzig Pfund übrig.
-> druck
:behalten
@ ruinen abend | kurt46 l nah | du r
> Er steckt das Buch wieder ein, in das Ölpapier und in die Brusttasche, und knöpft sie zu.
kurt46: Ja. Zum Anfangen.
> Vier Jahre später kommt eine Karte aus Kent. Er hat einen Hof gepachtet. Auf der Karte ist eine Kuh. Hinten steht nur ein Wort, sein Beruf.
:druck
= druck
# Was davon stimmt
> Rund zehntausend deutsche und österreichische Flüchtlinge dienten im Krieg in der britischen Armee, jeder siebte von denen, die England aufgenommen hatte. Manche kamen in dieser Uniform nach Deutschland zurück und suchten ihre Familien. Wer deportiert wurde, musste vorher auf sechzehn Seiten angeben, was er besaß, damit der Staat es einziehen und verkaufen konnte. Mehr als vierzigtausend solcher Akten aus Berlin und Brandenburg sind erhalten.
> Im Januar 1946 richtete die amerikanische Armee am Schlachtensee ein Lager für jüdische Flüchtlinge ein. Im Herbst wohnten dort mehr als fünftausend Menschen. Kurt, sein Vater, Janek und das Sparbuch sind erfunden.
` },
{ id: 'diop49', art: 'folge', zeit: '1949-06..1953', wenn: 'held = hannes & hannes.lebt & vassieux_diop & !bei.haft & !bei.fern', t: `
@ stube +tisch | du mr sitzt +brief
> Ein Brief aus Dakar, die Schrift so gerade, als hätte er unter jede Zeile ein Lineal gelegt.
@ wueste | diop44_ ml | poilu l weit
diop44_: Monsieur, Sie haben auf dem Feld gerufen, und ich habe Ihnen geglaubt, weil Sie der Einzige waren, der Angst hatte. Ich hoffe, Sie leben.
> Nach dem Vercors zog er mit der Armee nach Norden, bis in die Vogesen. Im Oktober hieß es, der Winter sei nichts für seine Leute. Er gab Mantel, Helm und Gewehr an einen jungen Franzosen ab. Es war Jeannot, der Student, der am Steinhaufen gestanden hatte. „Der Mantel war ihm zu groß“, schreibt Diop. „Er hat sich geschämt. Ich habe ihm gezeigt, wie man die Ärmel umschlägt.“
> Im November brachte man ihn mit vielen anderen nach Hause, in ein Lager bei Dakar. Sie baten um den Sold, den man ihnen für die Jahre in Gefangenschaft schuldete. Am Morgen des 1. Dezember kamen Panzer, französische diesmal. Er legte sich hin, sobald er sie hörte. „Darin hatte ich Übung.“
> Jetzt gibt es in Frankreich eine Karte für die, die im Widerstand gekämpft haben. Er braucht dafür zwei Zeugen. Jeannot hat unterschrieben. Marcel hat er nicht gefunden. Du wärst der zweite.
?? Dem Brief liegt ein Formular bei: Name, Nationalität, Funktion im Maquis. Die Unterschrift eines Deutschen kann ihm schaden oder helfen, das weiß niemand. Was tust du?
? Alles so ausfüllen, wie es war: Wieland, Deutscher, Sten-Schütze. {diop_zeuge, ruf_grund +2, nerven -1}
?> Du schreibst dazu, wie er seine Leute in den Wald geführt hat, ehe der erste Segler unten war. Es wird länger als das Formular. Im nächsten Sommer kommt eine Postkarte vom Hafen in Dakar. Auf der Rückseite steht: „Sie haben gefragt, was ein Deutscher dort zu suchen hatte. Ich habe geschrieben: dasselbe wie ich.“
? Das Formular zurückschicken und ihm einen langen Brief dazu, warum ein Franzose der bessere Zeuge ist. {diop_brief, schuld +1}
?> Es ist ein guter Brief, und jedes Wort darin ist vernünftig. Er antwortet höflich. Er habe verstanden. Er habe in seinem Leben schon sehr viele vernünftige Briefe bekommen.
= druck
> Im Herbst 1944 wurden mehr als fünfzehntausend afrikanische Soldaten aus der Ersten Französischen Armee herausgezogen und durch junge Franzosen ersetzt. Man begründete es mit dem Winter. Ein anderer Grund stand nicht dabei: Frankreich wollte sich mit eigenen Leuten befreien.
> Am 1. Dezember 1944 schossen französische Truppen im Lager Thiaroye bei Dakar auf heimgekehrte Kriegsgefangene, die ihren Sold verlangten. Die Zahl der Toten ist bis heute umstritten, die Angaben reichen von 35 bis 300. Diop, Jeannot und der Mantel sind erfunden.
` },
{ id: 'schulter46', art: 'folge', zeit: '1946-05..1949', wenn: 'egon.lebt & !bei.haft & !bei.fern & !bei.england', t: `
@ scheune | egon ml kittel schieber lacht +eimer | du r
{wenn nl_beinab}> Der Knecht auf dem Hof hinter Brandenburg heißt Erich Klose und hat ein Holzbein. Die Bäuerin sagt, für einen Heimatvertriebenen melke er erstaunlich schlecht.
{wenn !nl_beinab}> Der Knecht auf dem Hof hinter Brandenburg heißt Erich Klose. Die Bäuerin sagt, für einen Heimatvertriebenen melke er erstaunlich schlecht.
> Er stellt den Eimer ab, als er dich sieht. Seit dem Juli vor dem Ende hat ihn niemand mehr Egon genannt.
{wenn bendler_ab}> Du legst ihm zwei Schulterstücke auf den Melkschemel. Eines ist am Rand angesengt, da hat dir einer beim Heizen in die Tasche gesehen.
{wenn bendler_ab}egon: Du warst sehr überzeugend. Ich habe eine Weile wirklich geglaubt, du verhaftest mich.
{wenn bendler_ab}held: Eine Weile habe ich es auch geglaubt.
{wenn bendler_arm}egon: Drei Türen vor der Treppe habe ich gedacht: Jetzt lässt er los. Du hast fester zugepackt. Am nächsten Tag war mein Arm blau.
{wenn bendler_arm}held: Das war Angst.
{wenn bendler_arm}egon: Es hat sich angefühlt wie etwas Besseres.
> Er will nicht zurück, noch nicht. Hier fragt ihn keiner, warum es nicht geklappt hat. In der Stadt gibt es Leute, die ihn einen Verräter nennen, und andere, die ihn dafür einladen wollen. Den Kühen ist beides gleich.
{dann egon.weg = 0, egon.bez +2, ruf_grund +1}
= druck
> Eine Umfrage von 1951 zum 20. Juli ergab drei fast gleich große Teile: Ein Drittel fand ihn richtig, ein Drittel lehnte ihn ab, und einem Drittel sagte das Datum nichts.
` },
{ id: 'noetzel46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1948', wenn: 'lene.da & held != lene & !bei.haft & !bei.fern & !bei.england', held: 'alle', t: `
@ kueche | noetzel46 l +hut | lene m sitzt | du r nah
> Es klingelt nicht, es klopft, und zwar so fest, dass Lene es im Tisch spürt. Vor der Tür steht Herr Nötzel, der im alten Haus Luftschutzwart war. Er trägt den guten Mantel und hält ein Formular in der Hand.
noetzel46: Fräulein Wieland. Ich muss vor die Kommission, wegen der Partei. Man braucht jemanden, der einen kennt. Es müsste nur dastehen, dass ich in jener Nacht eine Ostarbeiterin in den Schutzraum gelassen habe. Olena hieß sie.
{wenn schnur_olena}> Lene liest es ihm vom Mund ab. Dann lacht sie, kurz und ohne Ton. Einen Meter vor dem Schutzraum hat das Mädchen gesessen, bei den Kohlen. Hineingelassen hat es keiner. Heraus ist es gekommen, weil es die Wand eingeschlagen hat, hinter der Herr Nötzel nichts hören wollte.
{wenn schnur_hand & !schnur_olena}> Lene liest es ihm vom Mund ab. Einen Meter vor dem Schutzraum hat das Mädchen gesessen, bei den Kohlen, und Herr Nötzel hatte es dort hingesetzt. Aber die Wand hat er mit eingeschlagen, als er sie erst einmal gespürt hatte. Beides ist wahr.
?? Sie schiebt dir das Formular hin. „Du schreibst schöner“, sagt sie. „Was schreiben wir?“
? Was er haben will. Er hat zwei Kinder und keine Arbeit. {noetzel_schein, ruf_grund -1, geld +1}
?> Er liest es zweimal und faltet es sehr klein. Am nächsten Tag steht ein Sack Briketts vor der Tür. Lene heizt damit und sagt drei Tage lang nichts, auch nicht mit den Händen.
? Was gewesen ist, Satz für Satz. {noetzel_wahr, ruf_grund +1}
?> Es werden elf Zeilen. Herr Nötzel liest sie im Stehen, und bei der sechsten setzt er sich. „Wenn ich das abgebe“, sagt er, „nehmen sie mich nicht.“ Er gibt es ab. Sie stufen ihn als Mitläufer ein, mit einer Geldbuße. Er hat es Lene geschrieben, auf einer Postkarte, ohne Anrede.
? Nichts. Das Blatt bleibt leer. {noetzel_nichts}
?> Lene gibt ihm das Formular zurück, wie es ist. Dann nimmt sie seine rechte Hand, legt sie flach auf den Küchentisch und klopft von unten dagegen, dreimal, Pause, dreimal. Er zieht sie weg, als wäre der Tisch heiß.
` },
{ id: 'kalinke51', ort: 'Berlin', art: 'folge', zeit: '1950..1954', wenn: 'lene.da & held != lene & !bei.haft & !bei.fern & !bei.england', held: 'alle', t: `
@ treppe | kalinke43 ml +stock | lene m nah | du r
> Lene hat eine Wohnung in einem Neubau bekommen, zwei Zimmer und ein Bad, das warm wird. An der Tür ist ein Klingelknopf, und darunter hängt eine Schnur aus dem Schlüsselloch. Herr Kalinke wohnt jetzt im selben Haus, im Erdgeschoss, wegen der Stufen. Er zieht dreimal.
kalinke43: Der Hausverwalter sagt, die Schnur muss weg. Das sehe unordentlich aus. Ich habe ihm gesagt, mir ist das noch nicht aufgefallen.
lene: Was hört man?
> Das fragt sie ihn jeden Abend, und er sagt es ihr. Eine Straßenbahn. Oben übt einer Trompete, und zwar schlecht. Es regnet, aber nur auf der Hofseite.
kalinke43: Und jetzt Sie. Was sieht man?
> Lene geht ans Fenster. Sie sagt ihm die Farben der Vorhänge gegenüber, von links nach rechts. Beim vierten Fenster legt sie ihm eine Hand auf den Arm und drückt zu, denn unten auf der Straße zündet jemand einen Knallfrosch an, und sie hat es zuerst gesehen.
> Er zieht den Kopf ein, sie auch. Dann knallt es. Beide lachen, und du bist der Einzige im Zimmer, der erschrocken ist.
` },
{ id: 'tueren46', art: 'folge', bei: 'berlin', held: 'alle', t: `
@ lazarett | simon43 l nah | du r nah
> Das Jüdische Krankenhaus in der Iranischen Straße steht noch, mit Pappe in den Fenstern. Dr. Simon hat dich über den Suchdienst gefunden. Sie heißt wieder Ärztin. Auf ihrem Schreibtisch stehen Kästen voller Karteikarten.
simon43: Auf jeder Karte steht vorn ein Name. Hinten schreiben wir, was wir wissen. Meistens schreiben wir nichts. Sie waren in der Nacht in der Jagowstraße. Setzen Sie sich.
> Sie geht die Karten durch, eine nach der anderen.
{wenn tueren_marcus | tueren_britz}simon43: Marcus, Edith und Peter. Leben. Elf Verstecke in sechsundzwanzig Monaten. Der Junge hat bei uns lesen gelernt, voriges Jahr. Er war acht.
{wenn tueren_baer}simon43: Baer, Grete und Mirjam. Leben. Martin Baer hat im März 44 am Bahnhof Zoo ein Mann erkannt, der früher sein Kunde war. Er hat keinen Namen genannt, dreimal vierundzwanzig Stunden lang. Deshalb zwei Karten hier und eine im anderen Kasten.
{wenn tueren_wolff}simon43: Wolff, Herbert und Lore. Im Mai 43 ist sie nach Hause gegangen, nur auf den Flur, um nach der Post zu sehen. Er ist ihr nachgegangen. Theresienstadt. Dann steht da ein Zug nach Osten.
{wenn tueren_karte}simon43: Wolff, Herbert und Lore. Transport am 2. März 43. Mehr haben wir nicht.
{wenn tueren_levy | tueren_levyallein}simon43: Levy, Kurt. Der hat noch im Juli an den Krankenhauszaun geschrieben, mit Kohle: „Lebe noch, sagt der Mann vor der Wand.“ Im August nichts mehr.
{wenn tueren_baruch}simon43: Baruch, Hanna und Ilse. Stockholm. Die Karte haben sie selbst ausgefüllt, sehen Sie. Unter „Mutter“ haben sie ein Fragezeichen gemacht.
{wenn tueren_mutter}held: Die Mutter wusste, dass sie weg sind. Ich war am Tor. Das können Sie ihnen schreiben.
simon43: Löwenherz, Justizrat. Theresienstadt, Mai 43. Das hat uns einer erzählt, der neben ihm gelegen hat. Er habe bis zuletzt mit Sie angeredet werden wollen.
{wenn tueren_strasse | tueren_keinplatz | tueren_verloren}-> letzte
> Sie macht den Kasten zu.
?? „Und bei Ihnen?“, fragt sie. „Es gibt eine Karte für die Leute, die an der Tür waren. Was soll ich daraufschreiben?“
? „Nichts. Ich habe geklopft, mehr nicht.“
?> „Mehr nicht“, sagt sie und schreibt es genau so hin.
? „Dass es sechs Plätze waren und nicht sieben.“
?> Sie schreibt lange. Dann dreht sie die Karte zu dir um. Da steht: „Sechs.“
-> ende
:letzte
> Eine Karte legt sie quer. „Hier fehlt etwas“, sagt sie. „Zuletzt gesehen, wann, wo, von wem.“
?? Du weißt es. Sie weiß nicht, dass du es weißt. Was sagst du?
? „27. Februar, sechs Uhr früh, Jagowstraße. Von mir.“ {tueren_zuletzt, schuld -1, nerven +1}
?> Sie schreibt es hin und fragt nicht weiter. „Danke“, sagt sie. „Für die Verwandten ist das viel. Sie glauben nicht, wie viel ein Ort und eine Uhrzeit sind.“
? „Das weiß ich nicht mehr.“ {schuld +1}
?> Sie sieht dich einen Augenblick an, wie man ein Röntgenbild ansieht. Dann legt sie die Karte in den Kasten zurück, zu den anderen, auf denen hinten nichts steht.
` },
{ id: 'haifa47', art: 'folge', bei: 'berlin', held: 'alle', t: `
@ stube +tisch | du m +umschlag
> Der Brief des Justizrats lag drei Jahre unter der Zeitung in der Schublade. Erst jetzt nimmt die Post etwas nach Haifa an. Die Marke hast du ausgelegt, wie er es wollte.
> Nach zwei Monaten kommt Antwort. Die Tochter heißt Miriam und schreibt ein Deutsch, das man in Berlin nicht mehr spricht. Der Vater habe ihr in dem Brief die Abfahrtszeiten der Dampfer aufgeschrieben, von 1939. Und einen Satz: „Ich hätte auf dich hören sollen, aber ich war im Recht.“
> Sie hat eine einzige Frage. Sie hat sie unterstrichen: „Hatte er den Hut auf?“
?? Du siehst ihn noch in der Haustür stehen. Was schreibst du ihr?
? „Ja. Und er hat das Licht ausgemacht.“ {tueren_hut}
?> Im Frühjahr kommt ein Paket mit Orangen. Auf dem Zettel steht nur: „Das sieht ihm ähnlich.“
? Alles, was du von der Nacht noch weißt, auch das mit den sechs Plätzen. {tueren_hut, schuld -1}
?> Es werden elf Seiten. Sie schreibt zurück, sie habe sie den Kindern vorgelesen, und die Kinder hätten gefragt, warum der Großvater nicht gelogen habe wie alle.
` },
{ id: 'peter55', art: 'folge', bei: 'berlin', held: 'alle', t: `
@ treppe | peter55 l nah | du r nah
> Es klopft zweimal, wartet und klopft nicht noch einmal. Draußen steht ein junger Mann mit Aktentasche. Er ist achtzehn, und du erkennst ihn an der Art, wie er im Mantel dasteht.
peter55: Peter Marcus. Sie haben mich einmal in ein Bett mit Dach gelegt.
{wenn tueren_britz}peter55: Und davor getragen. Neun Kilometer, sagt meine Mutter.
> Er will Architekt werden. Für das Stipendium verlangt das Amt einen Zeugen, dass er von 1943 bis 1945 „tatsächlich verborgen“ gelebt hat und nicht „lediglich abwesend“ war.
peter55: Ich soll beweisen, dass mich keiner gesehen hat.
?? Er legt das Formular auf das Treppengeländer. Da ist eine Zeile für dich. Was schreibst du hinein?
? „Ich habe ihn gesehen. Er schlief im Mantel.“ {peter_zeuge}
?> Das Amt schickt das Blatt zurück: Es fehle die Dauer des Schlafens. Peter hat es sich eingerahmt. Das Stipendium bekommt er trotzdem, mit einem anderen Formular.
? Genau das, was das Amt hören will. {peter_zeuge}
?> „Verborgen vom 27. Februar 1943 bis 2. Mai 1945, aus eigener Kenntnis bestätigt.“ Er liest es und faltet es zusammen. „So klingt es, als wäre es ein Beruf gewesen“, sagt er.
> An der Tür dreht er sich um. Er schläft heute ohne Mantel, sagt er. Meistens.
` },
{ id: 'kutzner46', art: 'folge', zeit: '1946-02..1948', wenn: 'rosenstrasse & !bei.haft & !bei.fern', ort: 'Berlin', t: `
@ kueche +tisch | kutzner43 l nah | georg46 ml seite muede | du r nah
> Frau Kutzner hat dich in der Schlange vor der Kartenstelle erkannt, von hinten, am Stehen. Jetzt sitzt du in ihrer Küche. Neben ihr sitzt Georg. Er ist zurückgekommen, noch im Frühjahr 1943, einer von fünfundzwanzig.
georg46: Monowitz. Das ist Auschwitz, der Teil mit der Fabrik. Ein paar Wochen, dann hat einer unsere Namen vorgelesen, und wir durften wieder nach Berlin fahren. Vorher haben wir unterschrieben, dass wir nichts gesehen haben.
georg46: In dem Zug hin waren tausend. In dem Zug zurück waren wir.
{wenn rosen_gesagt}kutzner43: Sie haben es mir damals gesagt. Alle anderen haben auf den Boden geschaut.
{wenn rosen_verschwiegen}kutzner43: Sie haben es an dem Samstag gewusst, nicht wahr? Ich habe Ihr Gesicht gesehen. Ich habe mir gedacht, wenn ich nicht frage, stimmt es nicht.
> Auf dem Tisch liegt ein Brief. Der Wachtmeister Rautenberg, der damals an der Tür stand, will wieder zur Polizei und braucht jemanden, der für ihn unterschreibt. Georg will nicht. Frau Kutzner sagt, er habe ihr dreimal ein Paket hineingetragen.
georg46: Und dreimal die Tür wieder zugemacht.
?? Beide sehen dich an. Du hast mit ihm geredet, damals. Was schreibst du?
? „Er hat hineingetragen und herausgeholt, worum man ihn bat.“ {posten_schein}
?> Es ist wahr. Im Sommer steht er am Alexanderplatz und regelt den Verkehr. Er grüßt dich mit zwei Fingern, und du grüßt zurück, bevor du dich entschieden hast.
? „Er hat die Tür bewacht.“ {posten_tuer, wissen +1}
?> Das ist auch wahr. Er bekommt die Stelle nicht. Frau Kutzner räumt deine Tasse ab, bevor sie leer ist, und Georg bringt dich zur Tür und gibt dir lange die Hand.
? Beides, in zwei Sätzen, und keinen dritten dazu. {posten_beides, wissen +1}
?> Das Amt schreibt zurück, es brauche eine Aussage und nicht zwei. Du schickst denselben Brief noch einmal. Was sie damit gemacht haben, erfährst du nie.
` },
{ id: 'mond46', ort: 'Post aus Frankreich', art: 'folge', zeit: '1946-05..1949', held: 'alle', wenn: '!bei.haft', t: `
= brief
@ kueche +tisch | toinette46 mr nah +brief
{wenn mond_name}> Der Umschlag ist richtig adressiert, [held = hannes ? mit deinem echten Namen, | mit $held.name in Druckbuchstaben,] und das ist das Seltsame daran. Diesen Namen hast du in Frankreich nur einem einzigen Menschen gesagt, und auch dem nicht laut.
{wenn !mond_name}> Auf dem Umschlag steht der falsche Name, der von damals. Das Rote Kreuz hat ihn durchgestrichen und deinen darübergeschrieben. Es gibt dort eine eigene Kartei für falsche Namen.
{wenn mond_kind | mond_julien}~ Lieber Freund, das Mädchen wohnt in Leeds bei einem Drucker und seiner Frau. Sie ist elf. Sie heißt wieder Lotte, aber sie kann kein Wort Deutsch mehr. Es sei einfach weggegangen, sagt sie, sie habe es nicht weggetan.
{wenn !mond_kind & !mond_julien}~ Lieber Freund, das Mädchen ist bei mir geblieben. Sie ist elf und melkt beim alten Bonnet die Kühe, und sie redet wie die Leute hier. Sie hat noch ein Jahr lang bei jedem Vollmond den Mantel angezogen und sich auf die Treppe gesetzt. Ich habe ihr nie gesagt, dass sie das lassen soll.
{wenn mond_kind}~ Monsieur Armand hat in London neun von den elf Adressen gewusst. Es waren gute Leute, die ihn gefragt haben, sie haben ihm Zeit gelassen. Im Oktober haben zwei Männer in Valence an eine Tür geklopft, die auf der Liste gestanden hatte.
{wenn mond_julien}~ Julien haben sie am 19. Oktober gefunden, auf einem Dach in Villeurbanne. Er hat noch zu Ende gesendet. Seine Mutter hat nach dem Schal gefragt, und Lotte hat ihn geschickt, gewaschen und gebügelt.
{wenn mond_koffer}~ Julien repariert jetzt Radios in Villeurbanne. Von den elf Adressen hat London keine mehr benutzt. Es war richtig, ich habe es mir oft gesagt. Man kann etwas Richtiges tun und trotzdem noch jahrelang den Teller sehen.
{wenn mond_leer}~ Julien haben sie im Oktober gefunden, auf einem Dach. Armand ist zu Fuß über die Pyrenäen gekommen. Wir haben nie wieder von dem Flugzeug gesprochen, das umgekehrt ist.
~ In ihrem Mantel war ein Zettel eingenäht, auf Deutsch. Ich lege ihn bei. Lotte möchte wissen, was darauf steht, und sie will, dass du es ihr sagst, weil du der Letzte bist, der sie mit diesem Mantel gekannt hat.
~ Ihre Mutter ist nicht zurückgekommen. Das hat ihr noch niemand gesagt. Ich auch nicht. Toinette
@ stube abend +tisch | du mr nah muede +brief
> Der Zettel ist so klein wie eine Fahrkarte, mit Tinte, die im Regen gelaufen ist: „Lotte Rosenfeld, geboren am 3. Mai 1935 in Mannheim. Sie friert leicht. Bitte sagen Sie ihr, sie soll ruhig schimpfen. Ich hole sie.“
?? Lotte wartet auf deine Antwort. Was schreibst du ihr?
? Jedes Wort von dem Zettel. Und dann, dass ihre Mutter nicht zurückgekommen ist. {mond_wahr, nerven +1, wissen +1}
?> Nach sechs Wochen kommt eine Karte. „Ich habe es mir gedacht, weil sie immer pünktlich war. Ich habe geschimpft, wie es auf dem Zettel steht. Es ging ganz gut.“ [mond_kind | mond_julien ? Es ist auf Englisch, und du schlägst zwei Wörter nach. | Sie hat es auf Deutsch geschrieben, mit nur einem Fehler.]
? Nur, was auf dem Zettel steht. Das andere schreibst du Toinette, damit es ihr jemand sagt, der dabei im Zimmer ist. {mond_zettel}
?> Lotte schreibt zurück: „Danke. Ich weiß jetzt, dass Sie mir etwas nicht geschrieben haben, weil Sie so höflich waren. Toinette hat meine Hand gehalten. Das war besser als ein Brief.“
` },
{ id: 'geige47', ort: 'Post aus Mittenwald', art: 'folge', zeit: '1947-02..1949', wenn: '!bei.haft', t: `
= brief
@ stube +tisch | kreidler47 mr nah +brief
> Der Brief ist in ein Stück Notenpapier gefaltet, weil es kein anderes gab. Die Schrift ist die von einem, der den Stift mit drei Fingern hält.
~ Lieber Wieland, ich lebe, und die Hände auch, bis auf zwei Finger, die man für Geigen nicht unbedingt braucht. [kam.bao ? Ich bin damals im Oktober zwei Stunden nach dir hinübergegangen, durch dieselbe Lücke. | Ich bin damals im Oktober noch in derselben Nacht hinübergegangen, durch unsere Lücke.] Dann vier Jahre Bäume gefällt, hinter Kirow. Schöne Fichten haben die.
~ Ich baue wieder eine. Decke Fichte, Boden Ahorn, alles, wie es sein soll. [geige_holz ? Nur der Steg ist aus einem Brettchen Kiefer, schlecht getrocknet und mit einem Nagelloch darin. Ich habe es durch vier Lager gebracht, weil keiner Kiefer stiehlt. Jeder im Ort lacht mich aus, und ich sage nicht, wovon es der Deckel war. | Nur gesungen hat sie noch nicht.]
~ Dem Ott habe ich geschrieben. Er ist Notar in Kempten. Ich habe gefragt, ob er noch weiß, wie die zwölf geheißen haben. Er antwortet, er könne sich an keine Straße erinnern.
{wenn geige_frei}~ Ich denke manchmal, dass sie im Wald angekommen sind. Ich stelle mir vor, dass das Mädchen jetzt vierzehn ist und mit seinen Lehrern streitet.
{wenn !geige_frei}~ Das Mädchen wäre jetzt vierzehn. Ich weiß nicht mehr als du.
~ Weswegen ich schreibe: Ich habe elf Stimmen für sie geschnitten, und keine passt. Dann ist mir eingefallen, dass du noch meine hast. Kreidler
{wenn kam.lag43 | kam.bao | kam.bao44 | kam.kz44}-> weg
@ stube abend +tisch | du mr nah muede
> Das Stäbchen liegt in der Schublade bei den Knöpfen. Du hast es [geige_zehen ? im Lazarett unter der Zunge gehabt und | drei Kommandos und] eine Entlausung lang in der Faust, und du hast es nie jemandem erklärt.
?? Kreidler wartet darauf. Was machst du?
? Du wickelst es in Watte und schickst es ihm. {geige_zurueckgeschickt, nerven -1}
?> Im Frühjahr kommt eine Karte. „Sie klingt. Wonach, kann ich dir nicht sagen, nach Schnee vielleicht. Eine Musikschülerin hat sie gekauft, auf Raten. Sie weiß von nichts, und das ist mir recht.“
? Du fährst hin und bringst es ihm selbst. {geige_hingebracht, nerven -2} -> da
-> ende
:da
@ werkstatt | kreidler47 l +geige | geigerin47 ml | du r mantel
> Zwei Tage im Zug, der zweite auf einem Trittbrett. In der Werkstatt riecht es nach Leim. Kreidler nimmt das Stäbchen, dreht es im Licht und schiebt es mit einem krummen Draht durch das Schallloch, und er braucht dafür so lange, dass keiner von euch atmet.
> Dann klopft er mit dem Knöchel auf das Holz und legt das Ohr daran. Du merkst, dass du auf seine Füße siehst.
kreidler47 (froh): Und jetzt kommt der Teil, wo es nicht knallt.
> Eine Schülerin spielt einen Walzer darauf. Beim dritten Takt seht ihr euch an, und dann hört ihr beide bis zum Schluss zu, auch über die Stelle hinweg, an der der andere damals nie vorbeigekommen ist.
-> ende
:weg
@ stube abend +tisch | du mr nah muede
> Du hast es nicht mehr. [kam.lag43 ? In Buchenwald haben sie dir alles abgenommen, den Ring, den Gürtel und ein Stäbchen Holz, das der Schreiber lange angesehen und dann in den Ofen geworfen hat. | Bei der ersten Durchsuchung in der Gefangenschaft hat ein Junge mit Pelzmütze es herausgeholt, daran gerochen und sich damit die Zähne geputzt.]
?? Kreidler wartet darauf. Was antwortest du ihm?
? Du schreibst ihm, wie es war. {geige_verloren, nerven +1}
?> „Macht nichts“, schreibt er. „Ich nehme die elfte. Sie klingt ein bisschen heiser, aber sie klingt. Dass du es mir geschrieben hast, statt nichts zu sagen, das kenne ich sonst von keinem aus der Zeit.“
? Du schneidest ihm eine neue, aus dem Bein eines alten Küchenhockers. {geige_neu, nerven -1}
?> „Zu lang, krumm gesägt und die falsche Sorte Holz“, schreibt er zurück. „Ich habe sie auf der einen Seite abgenommen und auf der anderen. Jetzt steht sie drin. Ich kann dir nicht erklären, warum diese Geige klingt.“
` },
{ id: 'nello47', ort: 'Berlin', art: 'folge', zeit: '1947-03..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube +tisch | nello47 l nah | du r
> Der Mann vor deiner Tür trägt einen guten Anzug und schlechte Schuhe. Er ist Anfang zwanzig und sieht älter aus als du, wenn er sich nicht bewegt. Er spricht Deutsch, wie man es in Fabriken lernt: alle Befehle, keine Höflichkeiten.
nello47: Wieland? Campo Imperatore. Zwölfter September. Ich bin Nello.
{wenn campo_traeger}> Er hebt die Hände in Hüfthöhe, als hielte er etwas Schweres, und geht zwei Schritte rückwärts durch deinen Flur. Da erkennst du ihn. Du nimmst das andere Ende.
{wenn !campo_traeger & campo_geladen}> Er legt den Kopf schief, kneift ein Auge zu und krümmt den Zeigefinger. Da erkennst du ihn.
{wenn !campo_traeger & !campo_geladen}> Du erkennst ihn nicht. Er zeigt mit der flachen Hand, wie klein die Patrone war, die ihm aus dem Gewehr gefallen ist, und wie sie die Stufen hinuntergerollt ist. Da erkennst du ihn.
{wenn campo_patrone}> Du holst eine Blechdose vom Schrank, in der Knöpfe sind und eine italienische Patrone. Er dreht sie zwischen den Fingern und legt sie zurück zu den Knöpfen.
{wenn campo_zurueck}> Er greift in die Brusttasche und legt eine Patrone auf den Tisch. „Die haben sie mir in Deutschland abgenommen, am ersten Tag“, sagt er. „Das hier ist eine andere. Ich hab mir wieder eine besorgt. Ohne fühlt sich die Tasche falsch an.“
@ strasse | nello43 m weit zu | soldat 24 weit helm +gewehr | soldat 78 weit helm +gewehr
> Fünfundzwanzig Tage nach dem Hotel, erzählt er, war er in Rom, in der Kaserne. Am 7. Oktober standen deutsche Lastwagen im Hof. Ihre Gewehre hatten sie am Abend vorher abgeben müssen, auf Befehl ihres eigenen Ministers. Zweitausend Mann, in Viehwagen, nach Norden. Zwei Jahre Kohle schaufeln bei Bochum.
nello47: Der Minister war Marschall. Den Marschall hat der Duce gemacht. Und den Duce habt ihr geholt.
@ stube +tisch | nello47 l nah | du r
{wenn campo_foto}> Er legt eine Seite aus einer Illustrierten auf den Tisch. In der Mitte der Mann im großen Mantel. Dahinter, halb verdeckt, dein Gesicht. Er hat einen Kreis darum gemacht, mit Bleistift, ganz dünn, damit nichts kaputtgeht.
{wenn !campo_foto}> Er legt eine Seite aus einer Illustrierten auf den Tisch, das Bild mit dem Mann im großen Mantel. „Du bist nicht drauf“, sagt er. „Ich habe gesucht. Ennio auch nicht. Ennio ist in Bochum geblieben, auf dem Friedhof.“
nello47: Ich will nur etwas fragen. Ich bin zwei Tage gefahren für die Frage.
?? „Hast du gewusst, wen du holst?“ Was antwortest du ihm?
? „Ja. Man hat es uns im Segler gesagt, und ich bin geflogen.“ {nello_gewusst, schuld +1, nerven -1} -> ja
? „Es war ein Befehl.“ {nello_befehl, nerven +1} -> befehl
:ja
> Er nickt lange. „Ich auch“, sagt er. „Ich habe auch gewusst, wen ich bewache. Ich hätte ihn nicht hinauslassen sollen. Wir waren zweihundert, und ihr wart außer Atem.“
> Dann sagt er, was er sich in Bochum ausgerechnet hat: Wenn er abgedrückt hätte, wäre er tot, du auch und der General, und vielleicht hätte es keinen siebten Oktober gegeben. „Vielleicht doch“, sagt er. „Es ist eine schlechte Rechnung. Ich rechne sie jeden Abend.“
{wenn campo_foto}> Beim Gehen nimmt er deine Küchenschere und schneidet das Bild auseinander. Dein Gesicht gibt er dir. Den Rest wirft er in den Ofen.
{wenn campo_foto}{dann nello_bild}
{wenn campo_traeger}-> tuer
-> ende
:befehl
> „Ja“, sagt er. „Das haben sie im Hof auch gesagt, am siebten Oktober. Der eine hatte dabei Tränen in den Augen. Geholfen hat es nicht.“
> Er trinkt den Kaffee aus, weil man Kaffee nicht stehen lässt, und gibt dir die Hand. An der Tür dreht er sich um. „Ich hatte dich im Visier“, sagt er. „Mein Leutnant hat gesagt, nicht schießen. Das war auch ein Befehl. Siehst du, es gibt solche und solche.“
{wenn campo_traeger}-> tuer
-> ende
:tuer
@ stube +tisch | du m +brief lacht
> Im Sommer kommt eine Ansichtskarte vom Gran Sasso. Das Hotel soll wieder hergerichtet werden, und er hat dort nach Arbeit gefragt und sie bekommen. Das Erste, was er repariert hat, war eine Zimmertür, die all die Jahre an der Bergstation gelehnt hat. „214“, steht auf der Karte. „Sie schließt wieder. Wer drin schläft, muss es ja nicht wissen.“
{dann nello_tuer, nerven -1}
` },
{ id: 'timofej49', ort: 'Berlin', art: 'folge', zeit: '1949-05..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ friedhof birken | oberst49 r weit | du l mantel
> Im Treptower Park, wo du als Junge Drachen hast steigen lassen, steht seit dem Mai 1949 ein Soldat aus Bronze, zwölf Meter hoch, mit einem Kind auf dem Arm. Unter dem Rasen liegen siebentausend sowjetische Soldaten, die im Frühjahr 1945 in Berlin gefallen sind.
{wenn kalt_deckel}> Du hast ein Stück Holz unter dem Mantel, den Deckel einer Werkzeugkiste. Du weißt nicht genau, was du damit vorhast.
{wenn !kalt_deckel & kalt_name}> Du hast einen Zettel in der Tasche, darauf steht ein Name. Du weißt nicht genau, was du damit vorhast.
{wenn !kalt_deckel & !kalt_name}> Du weißt nicht genau, was du hier suchst. Einen, von dem du nur die Hände kennst.
@ friedhof birken | oberst49 l nah ernst | du r mantel
> Ein alter sowjetischer Oberst geht die Kränze ab und liest die Schleifen. Er spricht Deutsch, langsam, als prüfte er jedes Wort auf Rost.
oberst49: Sie suchen jemanden?
{wenn kalt_name}held: Timofej Sorokin. Mechaniker bei der Luftwaffe, bei Ihrer. Winter einundvierzig.
{wenn !kalt_name}held: Einen Mechaniker. Winter einundvierzig. Ich weiß nicht, wie er hieß.
oberst49: Gefallen?
held: Gefangen.
> Der Oberst sieht sich um. Es ist niemand in der Nähe, nur der Bronzesoldat.
oberst49: Das sagen Sie hier besser nicht. Bei uns gibt es keine Gefangenen. Es gibt Gefallene, und es gibt Verräter.
{wenn kalt_deckel}> Du holst den Deckel heraus. Er setzt die Brille auf und fährt mit dem Finger die Striche entlang, minus dreißig, minus vierzig, minus fünfzig. „Kaltstart“, sagt er. „Das haben wir so gemacht.“ Dann liest er die zwei Buchstaben unten, und dann nimmt er die Mütze ab, ganz kurz, als wäre ihm warm.
oberst49: Mein Sohn war auch bei der Luftwaffe. Bei Kiew. Vermisst, haben wir gesagt. Wir haben immer gesagt: vermisst.
?? Er geht drei Schritte zur Seite und liest sehr gründlich eine Kranzschleife. Was machst du?
{wenn kalt_deckel}? Den Deckel unter die Blumen legen. {timofej_deckel, nerven -2} -> deckel
{wenn kalt_deckel}? Ihn wieder einstecken. {timofej_behalten} -> behalten
{wenn kalt_name}? Den Namen aufschreiben und unter einen Stein legen. {timofej_zettel, nerven -1} -> zettel
? Ihm die Hand geben und gehen. {} -> gehen
:deckel
> Du schiebst ihn unter die Schale mit den Stiefmütterchen, die Striche nach unten, damit es nicht hineinregnet. Als du dich umdrehst, liest der Oberst noch immer dieselbe Schleife.
oberst49: Bei minus fünfzig sieben Liter. Er hat es genau genommen.
-> ende
:behalten
> Er liegt in der Werkstatt über dem Schraubstock. Wenn einer fragt, sagst du: eine Tabelle. Wenn einer noch einmal fragt, sagst du mehr.
-> ende
:zettel
> Du schreibst ihn in deutschen Buchstaben, andere kannst du nicht. Der Oberst kommt zurück, nimmt dir den Stift ab und schreibt ihn noch einmal darunter, richtig, mit dem Vatersnamen frei gelassen. „Falls jemand sucht“, sagt er. Dann legt er selbst den Stein darauf.
-> ende
:gehen
> Er hält deine Hand einen Augenblick länger, als man muss. Hinter euch fahren sie eine Schulklasse vor. Die Lehrerin sagt, dass hier jeder Name bekannt sei.
-> ende
:ende
` },
{ id: 'zahlen51', ort: 'Berlin', art: 'folge', zeit: '1951-02..1954', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube +tisch | historiker51 l nah +buch | du r
> Er ist höchstens dreißig, hat einen Arm zu wenig und eine Mappe zu viel. Er schreibt an der Universität ein Buch über die Luftbrücke nach Stalingrad, und in den Akten hat er vier Meldungen mit deinem Namen gefunden.
{wenn tonnen_wahr}historiker51: Alle anderen Plätze melden damals über hundert. Sie melden eine Woche lang vierundsiebzig und eine Woche lang dreiundneunzig. Entweder waren Sie der schlechteste Platz von allen oder der einzige, der zählen konnte.
{wenn tonnen_schoen}historiker51: Ich habe Ihre Zahlen zusammengerechnet, und dann habe ich zusammengerechnet, was drüben quittiert wurde. Es fehlen im Monat vierhundert Tonnen. Wo sind die geblieben, Herr Wieland?
> Er fragt nicht unfreundlich. Er hat selbst drinnen gelegen, bis zum Dreikönigstag, dann hat ihn eine Maschine mitgenommen. Den Arm haben sie dabehalten.
?? Er legt einen Bleistift neben die Mappe. Was sagst du ihm?
{wenn tonnen_schoen}? „Das eine war geladen, das andere ist angekommen. Schreiben Sie das hin, mit meinem Namen.“ {zahlen_richtig, schuld -1, nerven -1} -> richtig
{wenn tonnen_schoen}? „Das ist lange her. Ich erinnere mich nicht.“ {zahlen_steht, schuld +1} -> steht
{wenn tonnen_wahr}? „Wir hatten einen Zahlmeister mit zwei Spalten. Schreiben Sie den hinein, er hieß Wrede.“ {zahlen_richtig, nerven -1} -> wrede
{wenn tonnen_wahr}? „Ich habe gemeldet, was da war. Es hat nichts geändert.“ {zahlen_richtig} -> nichts
:richtig
> Er schreibt es auf, in einem Zug, und streicht nichts durch. „Wissen Sie, dass bisher jeder gesagt hat, die Zahlen seien von einem anderen?“, fragt er. „Es müssen sehr viele andere gewesen sein.“
-> dorf
:steht
> Er wartet noch eine Weile, wie man auf einen Zug wartet, von dem man weiß, dass er nicht mehr fährt. Im Buch steht später die geladene Zahl, mit einer Fußnote: nach Angabe der Einsatzleitung Tazinskaja.
-> dorf
:wrede
> „Zwei Spalten“, sagt er und schreibt es hin. Dann fragt er, was aus dem Zahlmeister geworden ist. [wrede_liste ? Du erzählst ihm von einer Liste mit Orden darauf. | Du weißt nur, dass man ihn in die Stadt geflogen hat, als Schützen.] Er unterstreicht den Namen zweimal.
-> dorf
:nichts
> „Doch“, sagt er. „Ich weiß jetzt, dass sie es gewusst haben. Zehn Jahre lang haben mir Generale erzählt, sie hätten es nicht gewusst.“
-> dorf
:dorf
{wenn !tonnen_dorf}-> ende
historiker51: Da ist noch ein Blatt. Kowylnaja, elf Tonnen Weizenmehl. Auch Ihr Name. Was ist aus dem Dorf geworden?
held: Das steht nicht in den Akten?
historiker51: Nein. Darum frage ich Sie.
?? Du hast die Alte mit dem Schlüssel nie vergessen. Was sagst du?
? „Zweihundert Leute, ein Winter. Ich weiß es nicht. Schreiben Sie, dass ich es nicht weiß.“ {zahlen_dorf, schuld -1, nerven +1}
?> Er schreibt es in den Text, nicht in die Fußnote. Es ist der einzige Satz auf der Seite, in dem jemand wohnt.
? „Drüben sind Leute verhungert. Sie waren doch dort.“ {schuld +1}
?> „Ja“, sagt er. „Ich habe davon gegessen. Ich habe mich damals auch nicht gefragt, woher es kommt.“ Er klappt die Mappe zu. „Jetzt frage ich.“
-> ende
:ende
` },
{ id: 'wem50', ort: 'Berlin', art: 'folge', zeit: '1949-10..1953', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
{wenn waage_kolb}-> kolb
-> mutter
:kolb
@ stube +tisch | kolb50 l nah lacht | du r nah
> Er steht mit einem Laib unter dem Arm vor der Tür, siebenundzwanzig Jahre alt, mit ganz wenigen Haaren. Er ist im Herbst aus Russland gekommen. Er lernt Bäcker, in Moabit, im ersten Lehrjahr, zwischen Vierzehnjährigen.
kolb50: Selbst gebacken. Sauerteig. Haben Sie ein Messer?
> Du schneidest ihn auf. Du merkst es erst beim vierten Stück: Du hast nicht hingesehen und trotzdem lauter gleiche geschnitten. Da steht Kolb auf, geht zur Wand und legt die Stirn an die Tapete.
@ stube +tisch | kolb50 l hinten | du mr traurig
kolb50: Fragen Sie.
held: Wem?
kolb50: Matz.
held: Wem?
kolb50: Dr. Sanner.
> Er nennt sie alle, auch die fünf, die nicht zurückgekommen sind. Zuletzt sagt er deinen Namen. Dann dreht er sich um und sieht die acht Stücke an, die vor zwei Leuten liegen.
{dann wem_brot, nerven -2}
-> zeitung
:mutter
@ stube +tisch | kolbmutter50 l nah ernst | du r nah
> Sie hat den Hut aufbehalten. Das Rote Kreuz hat ihr eine Liste gezeigt, auf der stand, wer mit ihrem Sohn in einer Stube war. Du bist der Dritte, den sie besucht. Der Erste war nicht zu Hause, und der Zweite hat geweint.
kolbmutter50: Ich will nur eins wissen. Hat er genug zu essen gehabt?
?? Er wog am Ende noch achtunddreißig Kilo, und sein Brot hat ein anderer gegessen. Was sagst du ihr?
? „Nein. Keiner von uns. Und einmal hat ihm einer seins gestohlen.“ {wem_mutter, nerven +1, schuld -1}
?> Sie nickt langsam, mehrmals. „Danke“, sagt sie. „Die anderen haben mir gesagt, er sei satt gewesen. Ich kenne ihn doch. Er war nie satt.“ Dann nimmt sie endlich den Hut ab.
? „Ja. Er hatte eine Lungenentzündung. Es war warm, und er hat geschlafen.“ {wem_mutter_leicht, schuld +1}
?> Sie sieht auf deine Hände, die ein Brot schneiden, das es gar nicht gibt. „So“, sagt sie. „Warm.“ An der Tür dreht sie sich um und bedankt sich, dass du dir Mühe gegeben hast.
{dann nerven +1}
-> zeitung
:zeitung
@ kueche +tisch | du mr +zeitung
> Eine Woche später steht in der Zeitung, dass am Sonntag die Heimkehrer aus dem Osten in einem Saal in Schöneberg zusammenkommen. Den Festvortrag hält Hauptmann a. D. Riedl. Er heißt: „Kameradschaft. Was uns am Leben hielt.“
?? Von den Männern aus Stube 14 leben noch drei. Einer davon spricht am Sonntag. Gehst du hin?
? Hingehen. -> saal
? Mit der Zeitung den Ofen anmachen. {riedl_geschwiegen} -> ofen
:saal
@ halle +tisch | riedl50 l ruft | herr 42 weit | arbeiter 54 weit | landser 64 weit barhaupt | du r nah
> Zweihundert Männer in zu weiten Anzügen. Auf jedem Tisch steht ein Korb mit Brot, und in jedem Korb fehlt schon etwas, denn keiner hat gewartet.
{wenn waage_laut}> Riedl hat ein Glasauge. Er spricht gut, bis er dich sieht. Dann sucht er in seinem Manuskript eine Stelle, die nicht mehr da ist. Er sagt: „Ich habe das Wort nicht verdient, über das ich hier rede.“ Er geht vom Pult, und die Leute klatschen, weil sie glauben, das sei Bescheidenheit.
{wenn waage_laut}{dann riedl_geschwiegen}
{wenn waage_leise}> Er sieht dich und lässt das Blatt sinken. „Kameradschaft“, sagt er dann, ohne abzulesen, „war, dass einer etwas von mir wusste und mir trotzdem in die Augen gesehen hat. Das war schlimmer als der Hunger. Ich habe danach nie wieder gestohlen.“ Es wird sehr still. An der Wand steht ein Mann auf und geht hinaus, und es ist nicht der Einzige, der etwas in der Tasche festhält.
{wenn waage_leise}{dann riedl_geschwiegen, nerven -1}
{wenn !waage_still}-> ende
> Er spricht zwanzig Minuten. Er spricht sehr gut. Einem kranken Fähnrich, sagt er, habe die ganze Stube Brot gegeben, und wer einen Kameraden bestohlen hätte, der hätte aufgehört, ein Soldat zu sein. Er weiß bis heute nicht, dass es außer ihm noch einer weiß.
?? Er fragt, ob jemand aus jener Zeit etwas hinzufügen möchte. Was tust du?
? Aufstehen. „Es war ein Holzspan im Brot, Herr Hauptmann. Ich habe ihn unter Ihrer Decke gefunden.“ {riedl_gesagt, nerven +1, schuld -1}
?> Zuerst lacht jemand. Dann lacht niemand mehr. Riedl hält sich am Pult fest und wird vor allen Leuten alt. Es fühlt sich nicht an wie Gerechtigkeit. Es fühlt sich an wie Schneiden.
? Sitzen bleiben. {riedl_geschwiegen, schuld +1}
?> Du nimmst ein Stück Brot aus dem Korb und wiegst es in der Hand. Zweihundertsiebzig Gramm, schätzt du. Du wirst das nie wieder los.
-> ende
:ofen
> Das Papier brennt gut. Von dem Vortrag hast du nur die Überschrift gelesen. Beim Abendessen schneidest du das Brot, und jemand fragt, warum du dabei nicht atmest.
-> ende
:ende
` },
{ id: 'ruf50', ort: 'Berlin', art: 'folge', zeit: '1949-11..1953', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
{wenn laut_stumm}-> heinz
@ stube +tisch | ueber50 l nah ernst | du r nah
> Er steht vor der Tür und dreht den Kopf ein wenig, wie einer, der auf eine Stimme horcht. „Sagen Sie mal was“, sagt er. Du sagst: „Bitte?“ Er nickt. „Ja. Das sind Sie.“
ueber50: Uli Maurer. Ich war der Nasse, im Juni dreiundvierzig. Wir waren ein paar mehr damals. Zwei gibt es noch.
{wenn laut_versprochen}ueber50: „Nach dem Krieg kommt ihr sofort nach Hause.“ Das kann ich noch auswendig, mit Ihrer Betonung. Der Krieg war im Mai fünfundvierzig aus. Ich bin seit elf Wochen wieder da.
{wenn laut_versprochen}{dann schuld +1}
{wenn laut_ehrlich}ueber50: „Versprechen kann ich euch nichts.“ Wissen Sie, dass ich deswegen losgegangen bin? Alle anderen hatten uns etwas versprochen.
{wenn laut_leben}ueber50: „Ihr bleibt am Leben“, haben Sie gesagt. Bei mir hat es gestimmt. Ich dachte, das sollte Ihnen mal einer sagen. Die anderen können es ja nicht.
{wenn laut_antwort & laut_weiss}> Er trinkt den Tee erst, als er sieht, dass das Wasser gekocht hat. „Nichts hergeben, was wärmt, für etwas, das satt macht“, sagt er. „Ich hatte im zweiten Winter als Einziger noch meinen Mantel. Das war von Ihnen.“
{wenn laut_antwort & laut_weiss}{dann schuld -1, nerven -1}
{wenn laut_ausweich}> „Jetzt gibt es erst mal Suppe“, sagt er, als du ihm einen Teller hinstellst, und lacht, und hört dann auf zu lachen. „Sie haben es gewusst, oder? Schon da.“
{wenn laut_ausweich}{dann schuld +1}
> Dann holt er ein Formular aus der Jacke. Er will bei der Bahn anfangen, in Schöneberg, im Westen. Auf der dritten Seite steht: „Umstände der Gefangennahme. Zeugen.“
ueber50: Mein Schwager sagt, wer überläuft, ist auch 1950 noch ein Verräter. Der Mann im Amt hat dieselbe Narbe wie mein Kompaniechef. Was schreibe ich da hin?
?? Du bist der einzige Zeuge, den es gibt. Was rätst du ihm?
? „Übergelaufen. Schreiben Sie es groß. Ich unterschreibe.“ {ruf_fragebogen, ruf_grund +1, akte +1}
?> Die Bahn nimmt ihn nicht, sie nennt keinen Grund. Er wird Straßenbahnschaffner im Osten, und wenn ihn dort einer fragt, woher er seinen Orden habe, sagt er: fürs Schwimmen.
? „Gefangen genommen. Das geht die nichts an.“ {ruf_fragebogen_nein, nerven -1}
?> Er bekommt die Stelle. An Weihnachten schreibt er dir eine Karte: Alles gut, die Kollegen seien in Ordnung. Einer habe neulich gesagt, die Überläufer hätte man alle aufhängen sollen. Er habe das Salz weitergereicht.
-> ende
:heinz
@ kirche | heinz50 l nah | du r nah
> In einer Kirche in Friedenau, die wieder ein Dach hat, spielt jemand Orgel, nur mit der rechten Hand und den Füßen. Du bleibst sitzen, bis es aus ist. Er kommt die Treppe herunter, sieht dich und fragt, ob du den Schlüssel suchst. Du sagst Nein. Er setzt sich neben dich.
heinz50: Sagen Sie das noch mal. … Juni dreiundvierzig. Fluss. Ihr habt eine Platte gespielt, einen Tango. Ich habe ihn mitgespielt, auf dem kaputten Klavier.
held: Sie waren drüben.
heinz50: Zwölf Mann waren wir. Danach hat bis zum Morgen keiner ein Wort gesagt. Jeder hat gewartet, ob der andere aufsteht. Im August waren wir noch zwei.
{dann ruf_heinz}
?? Er sieht nicht dich an, sondern die Stelle, an der sein linker Arm war. „Was hätte ich hören müssen“, fragt er, „damit ich gehe?“ Was sagst du?
? „Ich weiß es nicht. Ich habe seitdem jede Nacht einen anderen Satz.“ {nerven +1, schuld -1}
?> „Ich auch“, sagt er. „Sagen Sie mir einen von Ihren, dann sage ich Ihnen einen von meinen.“ Ihr sitzt dort, bis der Küster das Licht ausmacht.
? „Nichts. Sie hätten es sich selbst sagen müssen.“ {ruf_grund +1}
?> Er denkt lange nach. „Ja“, sagt er dann. „Das hat mir der liebe Gott auch geantwortet. Bei Ihnen klingt es nur weniger freundlich.“
:ende
` },
{ id: 'minna52', ort: 'Berlin', art: 'folge', zeit: '1950-02..1954', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
{wenn minna_vorhang}-> kueche
@ kueche +tisch | du mr +brief
> In einem Umschlag aus Gelsenkirchen liegt eine Eintrittskarte. Die Laienspielschar einer Zeche gastiert in Berlin, mit „Minna von Barnhelm“. Auf der Rückseite steht: Reihe eins, ganz links, da, wo der Kasten wäre. P. K.
@ halle | kort52 l nah | frau 48 weit | arbeiter 62 weit | du r nah
> Er spielt diesmal den Tellheim. Das Fräulein ist Verkäuferin bei Karstadt und viel besser als er damals. Im dritten Akt sagt er: „Dinge noch einmal zu denken, noch einmal zu sagen, die ich so gern …“ Und dann sagt er nichts mehr. Er sieht nicht in den Saal. Er sieht dich an.
?? Du bist nicht sicher, ob er es wirklich vergessen hat. Was tust du?
? Flüstern, wie damals. {minna_geflustert, nerven -2}
?> „Vergessen“, flüsterst du. Er nickt kaum sichtbar. „… vergessen möchte“, sagt er, und in seiner Stimme ist etwas, das nicht im Buch steht. Hinterher gibt er zu, dass er den Satz im Schlaf kann. Er wollte nur wissen, ob du noch da bist.
? Es laut rufen, durch den ganzen Saal. {minna_ruf, nerven -1}
?> „Vergessen!“, rufst du, und vierhundert Leute drehen sich nach dir um. Er lacht, und das Fräulein lacht, und dann lacht der Saal, und als es wieder still ist, sagt er den Satz so leise, dass alle sich vorbeugen.
> Nachher sitzt ihr in einer Kneipe an der Potsdamer Straße. Die Katze Emma ist achtzehn geworden, erzählt er. Sie hat bis zuletzt morgens nachgesehen, ob die Tür wieder da ist. Seit zwei Jahren steht dort ein neues Haus.
-> ende
:kueche
@ kueche +tisch | kort52 l nah | du r nah
> Er ist Kranführer auf einer Zeche und auf Montage in Berlin, drei Tage. Er hat deine Adresse vom Roten Kreuz. Er trinkt zwei Tassen Kaffee, ehe er sagt, was er will.
kort52: Haben Sie das Buch noch?
> Du hast es noch. Es ist in Kanada gedruckt, vom YMCA, und auf der Seite mit dem zwölften Auftritt ist ein Wasserfleck, von der Dosenmilch.
kort52: Ich träume das immer. Dass ich da stehe und den Satz nicht zu Ende gesagt habe. Können Sie mal … Sie müssen nicht unter den Tisch.
> Du setzt dich trotzdem auf den Boden. „Jede Zeile sprach den ehrlichen, edlen“, sagt er zum Küchenschrank und stockt.
held: Mann.
kort52: … Mann. Jede Weigerung, mich zu besitzen, beteuerte mir seine Liebe.
> Er sagt es bis zum Ende des Aufzugs, mit allen Pausen. Dann wäscht er seine Tasse ab. „So“, sagt er. „Jetzt kann ich das Stück zumachen.“
{dann minna_buch, nerven -1, schuld -1}
:ende
` },
{ id: 'karam48', ort: 'Berlin', art: 'folge', zeit: '1947-05..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ kueche +tisch | arnold48 l nah | du r nah
> Er stellt sich als Mr. Arnold vor und spricht Deutsch wie jemand aus Breslau. Er war im Krieg Sergeant, sagt er, in einem Keller in Cockfosters. Er erkennt dich nicht am Gesicht. Er bittet dich, etwas zu sagen, irgendetwas.
held: Was soll ich denn sagen?
arnold48: Ja. Das sind Sie. Sechs Monate habe ich Sie im Ohr gehabt.
{wenn karam_platte | karam_teil}> „Ihr Billard war sehr schlecht“, sagt er. „Vierzehn Stöße, und sein Ball lag fast immer unter der einen Lampe. Meine Kameraden haben gesagt: Zufall. Ich habe gesagt: Der Mann will, dass wir das hören.“
{wenn karam_leer}> „Platte zweihundertsechs“, sagt er. „Ich habe sie bestimmt zehnmal abgespielt. Einmal sagt er ein Wort, das ‚Familien‘ heißen könnte. Ich will nur wissen, ob es das war.“ Du nickst. Er schreibt nichts auf. Er schließt nur kurz die Augen.
{wenn karam_gewarnt}> „Und dann haben Sie auf die Lampe gezeigt“, sagt er. „Man hört es nicht. Man hört nur, dass von da an keiner mehr etwas sagt.“ Er sagt es ohne Vorwurf. Das macht es nicht besser.
{wenn karam_selbst}> „Das von Ihnen habe ich auch abgeschrieben“, sagt er. „Sie waren der Einzige in dem Haus, der ‚ich‘ gesagt hat.“
> Dann kommt er zu dem, was er will. Die Platten sind geheim, kein Gericht darf sie hören, er hat dafür unterschrieben. General von Brühn ist wieder zu Hause, in Celle, und schreibt an seinen Erinnerungen. Dünaburg kommt darin nicht vor.
arnold48: Ich darf nichts sagen. Mein Leben lang nicht. Aber Ihnen hat er es auch erzählt, Herr Wieland, und Sie haben nichts unterschrieben.
?? Er legt ein leeres Blatt auf den Küchentisch. Schreibst du auf, was der General gesagt hat?
? Es aufschreiben, Satz für Satz, und deinen Namen darunter setzen. {karam_zeuge, schuld -1, nerven +1} -> zeuge
? „Ich war dabei und habe weitergespielt. Wer bin ich denn?“ {karam_schweig, schuld +1} -> schweig
:zeuge
> Du brauchst bis in die Nacht. Vieles weißt du noch wörtlich, auch das mit dem warmen Wasser. Arnold liest es durch und verbessert ein Komma.
{wenn karam_name}> Bei dem Namen Stahlecker nickt er. „Der ist tot“, sagt er. „Es sind immer die Toten, die es befohlen haben.“
> Ein Jahr später kommt Post von der Staatsanwaltschaft. General von Brühn bestreitet das Gespräch. Ein Oberst Rahn, der dabei war, erinnert sich nur an Tennis. Das Verfahren wird eingestellt. Der Brief ist sehr höflich.
{dann karam_eingestellt}
> Eine Abschrift hebst du auf. Arnold auch.
-> ende
:schweig
> Er nimmt das Blatt wieder an sich, faltet es und steckt es ein. „Das ist die Frage“, sagt er. „Ich habe sie mir in dem Keller auch jeden Abend gestellt.“ An der Tür gibt er dir die Hand. Man merkt, dass er es sich vorher überlegt hat.
:ende
> Es dauert bis 1996, ehe die Protokolle freigegeben werden. Da spielt in Trent Park schon lange keiner mehr Billard.
` },
{ id: 'gedeck47', ort: 'Berlin', art: 'folge', zeit: '1946-03..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
{wenn gedeck_perl}@ kueche +tisch | lilo47 l halb +handschuh | du r halb
{wenn !gedeck_perl}@ kueche +tisch | lilo47 l halb | perl47 44 halb | du r halb
> Es kratzt an der Tür. Nicht klopfen, kratzen. Draußen steht ein Mädchen, das du nicht kennst. Es sieht nicht dich an, sondern den Fußboden im Flur.
lilo47: Hier knarrt nichts. Dann ist es die falsche Wohnung.
> Es ist eine andere Wohnung, sagst du, die alte gibt es nicht mehr. Da lacht sie, erleichtert, und kommt herein, und über die dritte Diele macht sie trotzdem einen großen Schritt.
{wenn gedeck_perl}> Ihre Großmutter ist in Theresienstadt gestorben, im Januar 1943, das weiß sie vom Roten Kreuz. Manfred lebt in Haifa und wickelt Spulen. Er hustet nicht mehr. Lilo ist bei der Friseurin in Weißensee geblieben, sie hat ihren Namen behalten und die Handschuhe. Jetzt passen sie.
{wenn gedeck_perl}{dann gedeck_handschuh}
{wenn !gedeck_perl}> Frau Perl setzt sich auf den einzigen Stuhl. Sie gibt wieder Klavierstunden, in einem Zimmer ohne Klavier, auf einem Küchentisch, auf den sie Tasten gemalt hat. Sie waren zusammen in siebzehn Wohnungen, Lilo und sie. Manfred haben sie im Februar 1944 am Bahnhof Zoo erkannt, jemand, der mit ihm in der Schule war. Er ist nicht zurückgekommen.
{wenn gedeck_geuebt}> „Zwölf Sekunden“, sagt Lilo. „Ich habe das überall gemacht. In Britz waren es neun. Ich kann es immer noch nicht hören, wenn es klingelt, ohne zu zählen.“
{wenn !gedeck_geuebt}> „Ich weiß noch, wie es in Ihrer Bank gerochen hat“, sagt Lilo. „Nach Kartoffeln und nach Schuhcreme. Ich habe jede Kartoffel einzeln gezählt.“
> Dann dreht sie die Tasse in der Hand und fragt, was sie den ganzen Weg hierher fragen wollte.
lilo47: Warum durften wir nur eine Nacht bleiben?
?? Sie fragt es nicht böse. Sie will es nur wissen. Was antwortest du?
? „Weil ich Angst hatte.“ {gedeck_angst, schuld -1, nerven -1}
?> Sie nickt langsam. „Das hat sonst noch keiner gesagt“, sagt sie. „Alle sagen, es ging nicht.“ Dann trinkt sie den Kaffee aus, der keiner ist, und bleibt bis zum Abend.
? Ihr die Gründe aufzählen: der Blockwart, die Kohlen, die Marken. {gedeck_grund, schuld +1}
?> Sie hört zu bis zum Ende. Es sind gute Gründe, jeder einzelne. „Ja“, sagt sie höflich. „So war es überall.“ An der Tür sagt sie danke für die eine Nacht, und du hörst an ihren Schritten, dass sie auf der Treppe die Kanten benutzt, wo das Holz nicht nachgibt.
` },
{ id: 'opitz49', ort: 'Berlin', art: 'folge', zeit: '1949-03..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ bahnhof regen | opitz49 l halb | du r halb
> Am Bahnhof steht jeden Dienstag eine Reihe von Leuten mit Schildern, wenn ein Zug mit Heimkehrern kommt. Auf den Schildern kleben Fotos. „Wer kennt ihn?“, und darunter ein Name und eine Feldpostnummer. Der Mann am Ende der Reihe trägt seines so, dass kein Regen auf das Bild fällt.
opitz49: Wieland. Buchenwald. Unteres Bett.
{wenn saetze_opitz}-> gesagt
{wenn saetze_still}-> stumm
-> gesagt
:gesagt
> Auf dem Foto ist ein junger Mann mit einem Akkordeon. Emil Opitz, zuletzt gesehen in Stalingrad, Januar 1943.
opitz49: Einundneunzigtausend waren es am Anfang. Ich habe mitgezählt. Es sind bis heute keine sechstausend zurückgekommen.
> Er sagt es ohne Vorwurf, wie einer, der sein Leben lang Listen geführt hat. Dann nimmt er die Mütze ab und fragt.
opitz49: Hätten Sie es mir auch gesagt, wenn Sie die zweite Zahl schon gekannt hätten?
?? Er wartet seit sechs Jahren. Er hätte auch sechs Jahre trauern können. Was antwortest du?
? „Ja. Es war die Wahrheit, und Sie hatten ein Recht darauf.“ {opitz_ja, nerven -1}
?> Er denkt lange nach. „Gut“, sagt er. „Dann war es nicht aus Mitleid. Aus Mitleid hätte ich es nicht haben wollen.“ Der Zug fährt ein, und er hebt das Schild hoch über den Kopf.
? „Nein. Ich hätte geschwiegen.“ {opitz_nein, schuld +1}
?> „Dann bin ich froh, dass Sie es nicht wussten“, sagt er. „Ich bin wegen dieser Zahl am Leben geblieben, wissen Sie. Im April fünfundvierzig wollten sie uns hinaustreiben, und ich habe gedacht: Einer muss doch da sein, wenn er kommt.“
-> zug
:stumm
> Auf dem Foto ist ein junger Mann mit einem Akkordeon. Emil Opitz, zuletzt gesehen in Stalingrad, Januar 1943.
opitz49: Karel hat es mir erzählt. Nach der Befreiung, beim Brot. Sie haben an dem Abend gewusst, dass es Gefangene gibt. Und ich habe zwei Jahre lang um einen Toten geweint, der vielleicht keiner war.
> Er sagt es leise. Es ist auch keine Frage. Aber er wartet.
?? Was sagst du ihm?
? „Ich konnte Ihnen nicht versprechen, dass er dabei ist.“ {opitz_warum, schuld -1}
?> „Das hätte ich auch nicht verlangt“, sagt er. „Ich hätte nur gern gewusst, dass ich noch warten darf.“ Dann hält er dir das Schild hin, damit er sich den Regen vom Gesicht wischen kann, und du hältst es, bis der Zug kommt.
? „Ich habe nichts gewusst.“ {opitz_leugnet, schuld +2}
?> Er sieht dich an, wie man einen ansieht, der im unteren Bett gelegen und jede Nacht gehört hat, was oben los war. „Ja“, sagt er. „Das sagen jetzt viele.“
-> zug
:zug
{wenn datum > 1949-05-10}@ bahnhof regen | opitz49 l halb +brief | heimkehrer 46 weit | heimkehrer 58 weit
{wenn datum <= 1949-05-10}@ bahnhof regen | opitz49 l halb | emil49 44 halb
{wenn datum <= 1949-05-10}> Es steigen vierzig Männer aus. Der dreiunddreißigste bleibt vor dem Schild stehen und liest seinen eigenen Namen. Er muss ihn zweimal lesen. Er hat keine guten Schuhe mehr, er hat Lappen und Draht.
{wenn datum <= 1949-05-10}emil49: Vater. Das Foto ist ja furchtbar.
{wenn datum > 1949-05-10}> Es steigen vierzig Männer aus. Opitz hält jedem das Foto hin, jedem einzeln, und jeder sieht es sich lange an, aus Höflichkeit. Dann schüttelt er den Kopf. Am nächsten Dienstag steht Opitz wieder da.
` },
{ id: 'quittung48', ort: 'Post aus dem Vercors', art: 'folge', zeit: '1947-10..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft', t: `
{wenn camp_kranker}-> paul
{wenn camp_quittung}-> faure
{wenn camp_raub}-> tabak
-> mathieu
:paul
@ kueche +tisch | du mr halb +brief
> Ein Umschlag mit französischer Marke, zweimal nachgesandt. Die Schrift ist die eines Mannes, der das Schreiben spät noch einmal gelernt hat.
> „Sie erinnern sich vielleicht an mich. Ich war der mit der Lungenentzündung. Die Italiener haben mich gefunden. Einer hat mir seinen Mantel gegeben, und sie haben mich nach Grenoble ins Krankenhaus gefahren. Als Italien im September aufgab, bin ich mit dem Mantel hinausgegangen. Ich trage ihn noch.“
@ dorf | paul48 l halb | lilo47 52 weit | kind 62 weit
> „Ich habe zwei Kinder. Ich bin nicht böse. Ich möchte nur eine Sache wissen, und Mathieu weicht mir aus. Haben Sie mich damals vergessen? Oder haben Sie mich liegen gelassen?“
?? Er wird die Antwort nicht nachprüfen können. Was schreibst du ihm?
? „Liegen gelassen. Mathieu wollte umkehren, und ich habe ihn festgehalten.“ {paul_wahr, schuld -1, nerven +1}
?> Es dauert zwei Monate, dann kommt ein Paket. Darin ist ein Käse, und auf dem Papier steht: „Danke. Mathieu hat mir gestern dasselbe gesagt, aber er hat behauptet, er sei es gewesen.“
? „Vergessen. Es ging alles so schnell.“ {paul_vergessen, schuld +1}
?> Er schreibt zurück, er habe sich das gedacht. In der Hütte habe er allerdings gehört, wie draußen jemand seinen Namen rief und wie ein anderer sagte: Nein. Es sei eine Stimme mit einem deutschen Akzent gewesen. Aber mit Fieber höre man ja alles Mögliche.
-> ende
:faure
@ kueche +tisch | du mr halb +brief
> Ein Umschlag mit französischer Marke. Darin liegt ein Blatt, das lange in einem dicken Buch gelegen hat, denn es hat keine einzige Falte mehr: „Drei Sack Mehl. Zahlbar vom freien Frankreich. Der Uhrmacher.“
@ amt +schreibtisch | faure43 l halb +buch | fremder r halb
> „Monsieur“, schreibt Madame Faure, „den Hof haben die Deutschen im Juli 1944 angezündet. Die Bibel hatte ich unter dem Arm. Nun habe ich Ihr Papier auf das Amt getragen, denn das freie Frankreich gibt es ja jetzt. Der Herr am Schalter sagt, ein Uhrmacher sei keine Unterschrift. Er brauche einen Namen. Mathieu hat mir Ihren gesagt.“
> „Ich weiß, was ein deutscher Name auf diesem Papier bedeutet. Der Herr am Schalter hat seinen Bruder verloren. Schreiben Sie, was Sie für richtig halten.“
?? Unterschreibst du?
? Ja. „Johannes Wieland, Berlin.“ {uhrmacher_name, ruf_grund +1}
?> Im Frühjahr kommt das Blatt noch einmal, als Abschrift, mit fünf Stempeln. Über dem Betrag steht von Hand: „Bezahlt.“ Und darunter, in einer anderen Schrift: „Mein Bruder war im Lager bei Darbounouze. Er hat das Brot gegessen.“
? Nein. Du schickst ihr das Geld selbst und behältst das Blatt. {uhrmacher_bezahlt, geld -1}
?> Sie schickt es zurück. „Von Ihnen wollte ich es nicht“, schreibt sie. „Von Ihnen hatte ich den Dünger auf dem Feld, zwei Winter lang.“ Im Umschlag ist noch etwas Mehl, in ein Taschentuch gebunden.
-> ende
:tabak
@ kueche +tisch | du mr halb +brief
> Ein Umschlag mit französischer Marke. Darin liegt eine Rechnung, mit der Maschine geschrieben, sauber untereinander: „April 1943. Elf Kisten Tabak. Abzüglich der Hälfte, die ich freiwillig gegeben hätte. Verbleiben fünfeinhalb.“
@ dorf | tabak48 l halb +brief
> „Es eilt nicht“, steht darunter. „Ich habe Ihre Adresse von Mathieu. Man hat mir damals erst vorgeworfen, ich hätte mich nicht gewehrt, und ein Jahr später, ich hätte euch nicht gern genug geholfen. Ich hätte es daher gern schriftlich, dass ich überfallen worden bin.“
?? Was schickst du ihm?
? Die Bestätigung und das Geld, in Raten. {tabak_bezahlt, geld -1, ruf_grund +1}
?> Über der letzten Rate vergeht mehr als ein Jahr. Dann kommt eine Quittung und eine Kiste Zigarren. „Die sechste Hälfte“, steht auf dem Deckel. Er hat nie gut rechnen können, schreibt Mathieu, aber er hat vier von euch im Keller gehabt.
? Die Bestätigung. Und den Satz: Ich würde es wieder tun. {tabak_stolz, nerven +1}
?> „Das glaube ich“, antwortet er. „Die Miliz hat es auch wieder getan. Sie hatten dieselben Gesichter wie Ihre Jungen, wissen Sie. Achtzehn Jahre und ein Gewehr.“ Mehr schreibt er nicht.
-> ende
:mathieu
@ kueche +tisch | du mr halb +brief
> Ein Umschlag mit französischer Marke. Mathieu unterrichtet wieder in Grenoble, vierzig Kinder in einem Raum für zwanzig. „Ich teile sie in Gruppen ein“, schreibt er. „Holz, Wasser, Wache. Es ist das Einzige, was ich wirklich gelernt habe.“
@ klasse | mathieu43 l halb +buch
> Er schickt dir das Heft ohne Namen. Auf der ersten Seite steht: Fang im Januar an. Und lass nichts aus.
` },
{ id: 'herta46', art: 'folge', zeit: '1946-03..1949', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ amt | suchfrau47 l | du r mantel +zeitung
> An der Wand vom Roten Kreuz hängen vierhundert Gesichter. „Wer kennt mich?“, steht darüber. Unter jedem steht, was man weiß: gefunden am, gefunden wo, Muttermal am linken Knie. In der dritten Reihe, zwischen zwei Jungen mit Segelohren, hängt eins, das du kennst.
> „Etwa vier Jahre. Gefunden am 28. Juli 1943, Hamburg, Mittelkanal. Sagt keinen Namen.“
@ amt | frau46h l | kind46h ml | du r mantel
{wenn herta_kind}> Es gibt eine Adresse. Die Frau vom Eisenring heißt Herta Lüders. Sie hat das Kind gesucht, das du ihr abgenommen hattest, elf Wochen lang, in jedem Heim zwischen Kiel und Celle. Es war gar nicht ihres. Sie hat es trotzdem gefunden.
{wenn herta_beide}> Es gibt eine Adresse. Die Frau vom Eisenring heißt Herta Lüders. Sie hat das Kind behalten, das damals neben ihr im Wasser stand. Sie nennt es Hanna, weil sie nicht wusste, wie der Mann mit der rauchenden Jacke hieß, nur, dass jemand „Hannes“ gerufen hat.
frau46h: Jetzt hat sich ein Vater gemeldet. Aus Kiel. Er hat ein Foto, das könnte jedes Kind sein. Er kommt morgen. … Sie waren doch dabei. Hat sie damals etwas gesagt? Einen Namen? Irgendetwas?
> Du siehst das Kind an. Es sieht dich an. Damals, im Kahn, hat es die ganze Zeit dasselbe Wort gerufen. „Bommel.“ Du hast gedacht, das ist nichts.
?? Wenn der Mann aus Kiel weiß, wer Bommel war, geht das Kind morgen mit ihm. Was sagst du ihr?
? „Bommel. Sie hat immer nach Bommel gerufen.“ {herta_gesagt, gerettet +1, nerven +1}
?> Der Mann aus Kiel fängt an zu weinen, bevor sie das Wort zu Ende gesagt hat. Bommel war ein Stoffhund. Er bleibt zwei Wochen, dann drei. Zu Ostern schreibt Herta, sie habe jetzt einen Mann, eine Tochter und eine Kohlenkarte für drei.
? „Nein. Sie hat nur geweint.“ {luegen +1, schuld +1}
?> Herta schließt die Augen. „Danke“, sagt sie. Der Mann aus Kiel fährt allein nach Hause. Sein Zettel hängt noch jahrelang an der Wand, in der dritten Reihe: „Suche Ilse, vier Jahre, hat einen Stoffhund.“ Du gehst dort nicht mehr vorbei.
> Der Suchdienst des Roten Kreuzes hatte nach dem Krieg eine halbe Million Kinder in seiner Kartei. Manche waren so klein, dass sie ihren eigenen Namen nicht kannten.
` },
{ id: 'edna47', ort: 'Berlin', art: 'folge', zeit: '1946-09..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & (edna_flaeche | edna_rumpf)', t: `
@ stube +tisch | mres47 l +brief | lohse47 ml | du r
> Lohse hat ihn mitgebracht. Der Mann trägt britische Uniform und hat Erde unter den Fingernägeln. Er sucht seit zwei Jahren Flugzeuge, die nicht nach Hause gekommen sind. Nicht die Flugzeuge. Die, die darin saßen. Zwanzigtausend fehlen noch.
mres47: Ich fahre durch Dörfer und frage die Totengräber. Die wissen immer alles.
{wenn edna_rumpf}mres47: Bei Gießen liegen sieben Männer unter einem Stein. Darauf steht: „Unbekannte Flieger.“ Der Pfarrer hat Blumen gepflanzt.
{wenn edna_flaeche}mres47: Bei Gießen liegt einer unter einem Stein. Darauf steht: „Unbekannter Flieger.“ Sechs aus einer Lancaster waren gefangen und sind längst zu Hause. Der siebte fehlt, der Pilot. Er hat festgehalten, bis die anderen draußen waren.
{wenn edna_zettel}> Du gehst zum Schrank. Der Zettel liegt noch in der Zigarrenkiste, eine halbe Schachtel „Juno“, in Lohses Schönschrift. „Edna May, 0.41 Uhr, südlich von Gießen.“
{wenn !edna_zettel}lohse47: Ich hab ihm gesagt, dass wir einen Namen gelesen haben. Ich weiß aber die Uhrzeit nicht mehr. Wissen Sie sie noch?
mres47: Wissen Sie, wer Edna May ist? … Die Tochter vom Piloten. Sie war drei Tage alt, da haben sie es auf die Maschine gemalt. Er hat sie nie gesehen.
{wenn edna_zettel}{dann edna_grab, gerettet +1}
{wenn edna_zettel}> Er schreibt die Uhrzeit ab, zweimal, damit er sich nicht irrt. Mit der Uhrzeit weiß er, welcher Haufen Blech es war. Im Sommer bekommt der Stein bei Gießen [edna_rumpf ? sieben Namen | einen Namen], und jemand schickt dir ein Foto davon.
?? Er hat noch eine Frage, sagt er, die steht auf keinem Formular. „Waren Sie es?“
? „Ja.“ {edna_ja, ruf_truppe +1, nerven -1}
?> Er nickt und schreibt nichts auf. „Ich frage das immer“, sagt er. „Von dreiundvierzig haben bisher zwei Ja gesagt.“ An der Tür gibt er dir die Hand, und danach sieht er sich die Hand an.
? „Es war dunkel. Das wissen wir nicht.“ {luegen +1, schuld +1}
?> „Natürlich“, sagt er. „Es war immer dunkel.“ Lohse bringt ihn zur Tür. Er kommt nicht wieder herein, um sich zu verabschieden.
> Bis 1949 suchten britische Trupps in ganz Europa nach rund 42.000 vermissten Fliegern. Zwei Drittel fanden sie.
` },
{ id: 'edna48', ort: 'Berlin', art: 'folge', zeit: '1948-07..1949-04', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & edna_lass', t: `
@ flugplatz abend | york48 l +kanne | auto 60 70 s80 | du r mantel
> Blockade. Alle drei Minuten landet in Gatow ein Flugzeug mit Kohle oder Trockenkartoffeln, und du stehst mit einer Schaufel in der Kette, für eine warme Suppe. Ein englischer Pilot verteilt Tee aus einer Kanne. In seiner Kabine klemmt ein Foto: sieben Männer vor einer Lancaster.
> Du kennst die Schrift. Mit Schwung gemalt, mit einem Herz dahinter.
york48: Edna May. Meine Tochter. … Wir haben den ganzen Mist überstanden, vierunddreißig Flüge. In der Nürnbergnacht hing uns einer fünf Minuten lang unter dem Bauch. Mein Heckschütze hat ihn gesehen, als er wegging. Ich habe ihm gesagt, er spinnt.
?? Er lacht und schenkt dir nach. Er hat keine Ahnung. Was sagst du?
? „Er hat nicht gesponnen.“ {edna_gesagt, nerven -2, ruf_grund +1}
?> Der Tee läuft über den Rand. Lange sagt keiner etwas, hinter euch landet die nächste Maschine und noch eine. „Kohle“, sagt er schließlich. „Ich bringe euch Kohle.“ Er schüttelt den Kopf. Zu Weihnachten kommt ein Paket an, mit einem Kinderbild: ein Flugzeug, darunter eine Sonne, und unter der Sonne steht jemand und winkt.
? „Danke für den Tee.“ {nerven -1}
?> Er winkt ab. Du schaufelst bis Mitternacht. Es sind sechs Komma acht Tonnen, die er mitgebracht hat, und du trägst jede Schaufel so vorsichtig, als könnte sie hinfallen.
` },
{ id: 'raeder47', ort: 'Berlin', art: 'folge', zeit: '1946-10..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & (schwein_raeder | schwein_schuss)', t: `
@ buero | brannigan47 l | du r mantel
> Der Amerikaner von der Militärregierung blättert in deinem Fragebogen. Er hat eine lahme Schulter und liest mit dem Finger. Bei „Störmede, Oktober 1943“ bleibt der Finger stehen.
brannigan47: Vierzehnter Oktober. Waren Sie an dem Tag oben? Da kam ein Schwarm, einer mit einer gelben Nase. Ich saß in einer Kiste, die nur noch auf zwei Motoren lief. Ich habe die Räder ausgefahren. Ein Kerl in der Messe hatte erzählt, das bedeutet etwas.
{wenn schwein_raeder}brannigan47: Der mit der gelben Nase hat sich danebengesetzt. So nah, dass ich seine Handschuhe gesehen habe. Er hat gewartet, bis wir alle draußen waren. Ich war der Letzte. Ich habe gewinkt. Idiotisch, oder?
{wenn schwein_schuss}brannigan47: Der mit der gelben Nase hat gewartet, bis er ganz nah war. Dann hat er geschossen. Wir waren zu zehnt. Vier sind herausgekommen. Ich weiß bis heute nicht: Hat er es nicht gewusst? Oder hat er es gewusst?
> Auf seinem Schreibtisch liegt der Stempel. Er hat ihn noch nicht in die Hand genommen.
?? Deine Maschine hatte eine gelbe Nase. Was sagst du?
{wenn schwein_raeder}? „Sie haben links einen Handschuh verloren.“ {nerven -2, akte -1, brannigan_freund}
?> Er sieht seine linke Hand an. Dann nimmt er den Stempel, stempelt und stempelt gleich noch einmal, weil er nicht hinsieht. „Mein Sohn heißt Frank“, sagt er. „Er ist ein Jahr alt. Den hätte es sonst nicht gegeben.“ Im Winter bringt er euch Kohle, auf dem Rücksitz, unter einer Decke.
{wenn schwein_schuss}? „Er hat es gewusst.“ {raeder_ja, akte +2, nerven +1, ruf_truppe +1}
?> Es dauert, bis er nickt. Er stempelt „Vorläufig zurückgestellt“, und du wartest noch ein halbes Jahr auf dein Papier. „Danke“, sagt er an der Tür. „Vier Jahre lang habe ich gedacht, es lag an mir. Dass ich den falschen Hebel genommen habe.“
? „An dem Tag waren viele oben.“ {luegen +1}
?> „Ja“, sagt er. „Viele.“ Er stempelt. Als du deinen Hut nimmst, merkst du, dass er auf deine Handschuhe sieht.
` },
{ id: 'kahle_vater', ort: 'Berlin', art: 'folge', zeit: '1946-04..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ treppe | kahlev46 l +brief | du r
> Ein Herr mit Homburg steht vor der Tür und hat den Hut schon in der Hand, bevor du geöffnet hast. Er ist mit drei Zügen aus Soest gekommen. Lehrer, sagt er, Latein und Erdkunde. In der Innentasche hat er einen Brief, der nicht zu Ende geschrieben ist.
kahlev46: Er schreibt: „Mein Hauptmann sagt, es ist die Maschine.“ Weiter ist er nicht gekommen. Ich wollte Sie fragen, was die Maschine war. Meine Frau denkt, er habe etwas falsch gemacht. Er war immer so leicht abgelenkt.
> Er stellt sich gerade hin, wie vor einer Klasse, die gleich etwas Schweres hört.
kahlev46: Hat er einen Fehler gemacht, Herr Wieland?
?? Du bist damals vor ihm gelandet. Es steht in keinem Bericht. Was sagst du?
? „Nein. Ich. Ich hätte oben bleiben müssen.“ {kahle_gesagt, ruf_truppe +1, nerven +1, schuld -1}
?> Er sieht dich lange an. Dann faltet er den Brief, sehr genau, auf den alten Kanten. „Das werde ich meiner Frau nicht sagen“, sagt er. „Aber ich danke Ihnen, dass Sie es mir sagen.“ Unten im Hof steht er noch eine Weile und sucht etwas in seinen Taschen, das er nicht findet.
? „Nein. Es war die Maschine. Sie zieht nach links.“ {luegen +1, gerettet +1}
?> „Die Maschine“, sagt er. Er atmet aus, und erst jetzt merkst du, dass er es seit der Haustür nicht getan hat. „Sie glauben nicht, was Sie meiner Frau damit geben.“ Du glaubst es. Das ist das Schlimme daran.
` },
{ id: 'harmonika46', ort: 'Berlin', art: 'folge', zeit: '1946-12-20..1949-12', held: 'alle', wenn: 'war.schutzbrief & !bei.haft & !bei.fern', t: `
# Zwei Texte
@ kirche | krause43 l nah | achim46 m nah barhaupt | du r nah mantel barhaupt
> Die Postkarte ist in einer alten, steilen Schrift geschrieben: Dorfkirche Britz, Sonntag um zehn, saubere Schuhe. Krause. In all den Freitagen am Zaun hat sie dir nie ein Wort geschrieben. Jetzt sitzt sie in der dritten Reihe, über achtzig, sehr gerade. Neben ihr dreht ein junger Mann seine Mütze in den Händen, weil er nicht weiß, ob man sie hier aufbehält. Es ist Achim.
{wenn harmonika_fort}> Er war bei der Buchbinderin in Moabit, bis das Haus nicht mehr stand, und danach noch bei vier anderen. Die Mundharmonika hat er durch alle fünf Verstecke getragen. Seinen Vater hat er auf einer Liste gefunden. Mehr sagt er dazu nicht.
{wenn !harmonika_fort}> Er ist bis zum Ende in der Laube geblieben, auch als du schon fort warst. Freitags kam die Kanne. Seinen Vater hat er auf einer Liste gefunden. Mehr sagt er dazu nicht.
> [held = lene ? Dann summt das Holz der Bank unter deiner Hand, tief und lang. Die Orgel. Achim hebt den Kopf, und du liest es ihm von den Lippen. | Dann setzt die Orgel ein, und Achim hebt den Kopf.]
achim46: Das ist doch unseres.
krause43: Nun freut euch, lieben Christen g’mein. Das ist auch unseres. Was glaubst du, warum ich damals wach geblieben bin?
@ kirche | krause43 l nah ruft | achim46 m nah barhaupt ruft | herr r barhaupt ernst
> Die Gemeinde steht auf und singt. Achim steht auch auf. Es sind dieselben Töne, aber er singt einen anderen Text dazu, erst leise, dann nicht mehr. Der Mann vor euch dreht sich um. Was singt der da, fragt er dich.
?? Was sagst du dem Mann?
? „Dasselbe wie Sie. Nur der Text ist älter.“ {harmonika_aelter, ruf_grund +1}
?> Er sieht in sein Gesangbuch, als müsste es dort stehen. Dort steht eine Jahreszahl, 1523. Er klappt es zu und singt den nächsten Vers auswendig, mit dem Rücken zu euch und leiser als vorher.
? Nichts. Du [held = lene ? schlägst das Buch auf und stellst dich zwischen die beiden. | singst selbst mit, laut, den Text aus dem Buch.] {harmonika_zugedeckt, nerven +1}
?> [held = lene ? Du bist schmal, aber es reicht, der Mann sieht nur noch dich. | Es reicht, der Mann hört nur noch dich.] Erst draußen fällt dir auf, was du da gemacht hast. Du hast ihn wieder versteckt.
? Du siehst Achim an. Er kann selbst antworten. {harmonika_selbst}
?> „Dasselbe wie Sie“, sagt Achim. „Ich war bloß eine Weile leise.“ Der Mann dreht sich nach vorn. Bis zum Ende des Gottesdienstes sieht er sich nicht mehr um, und beim Hinausgehen hält er Achim die Tür auf und sieht dabei auf den Boden.
@ friedhof | krause43 l ohr | achim46 m | du r mantel
> Auf dem Kirchhof holt Achim die Mundharmonika aus der Manteltasche. Es ist kein Flugzeug am Himmel. Er spielt es zum ersten Mal bei Tageslicht und in die Stille hinein, und beim ersten Ton zieht er noch den Kopf ein.
> Frau Krause hält die Hand hinters Ohr.
krause43: Lauter.
` },
{ id: 'stimme50', ort: 'Berlin', art: 'folge', zeit: '1949-04..1952', wenn: 'held = hannes & hannes.lebt & war.nadel & !bei.haft & !bei.fern', t: `
# Zimmer 7
@ kueche +tisch | arnold48 l nah ernst | du r
{wenn !war.karam48}> Vor der Tür steht ein Mann in einem englischen Mantel und spricht Deutsch wie jemand aus Breslau. „Arnold“, sagt er. „Sie kennen mich nicht. Ich kenne Sie. Sie schlafen nur bei offenem Fenster.“
{wenn war.karam48}> Arnold steht wieder vor der Tür, der Mann aus dem Keller in Cockfosters. Es ist derselbe Mantel. Diesmal setzt er sich, bevor du ihn dazu aufforderst.
{wenn nadel_gehoert}-> bahnhof
{wenn !nadel_gehoert}-> dienstbuch
:dienstbuch
arnold48: In meinem Dienstbuch steht: 29. November 1944, Zimmer 7, zwei Stimmen, nicht mitgehört. Eine ganze Stunde. Alle anderen Stunden habe ich. Ich bin ordentlich, Herr Wieland. Worüber haben Sie da geredet?
> Sein Hut liegt auf dem Küchentisch, mit der Öffnung nach oben. Innen steht in goldener Schrift der Name eines Hutmachers und darunter: Breslau, Schweidnitzer Straße.
?? Er hat den Bleistift schon in der Hand. Was sagst du ihm?
? Alles, bis zu dem alten Herrn auf dem Bahnsteig. {nadel_gesagt, schuld -2, nerven +2}
?> Du erzählst es so, wie Kessenich es erzählt hat. Bei „Breslau“ legt er den Bleistift hin. Er fragt nur eine einzige Sache. „Hat er gesagt, ob der Herr ‚bitte‘ gesagt hat?“ Du weißt es nicht. „Er hätte bitte gesagt“, sagt Arnold.
? „Über das Wetter.“ {nadel_wetter, luegen +1, schuld +1}
?> Er schreibt: Wetter. Er sieht das Wort lange an. „Eine Stunde“, sagt er. Dann bedankt er sich. Auf der Treppe bleibt er noch einmal stehen, und dann geht er doch.
-> ende
:bahnhof
arnold48: Ich stand in Köln am Schalter. Vor mir kauft einer eine Fahrkarte, zweiter Klasse nach Koblenz und zurück. Ich habe nicht einmal hingesehen. Ich habe es gehört.
{wenn nadel_tuer}> „Dann habe ich hingesehen“, sagt er. „Er hat noch dasselbe freundliche Gesicht. Er wohnt in Koblenz und ist wieder bei der Bahn. Güterabfertigung.“
{wenn !nadel_tuer}> „Das Gesicht habe ich nie gesehen“, sagt er. „Nur die Stimme kenne ich. Ich bin ihm nachgefahren. Er wohnt in Koblenz und ist wieder bei der Bahn. Güterabfertigung. Aber Sie haben mit ihm in einem Zimmer geschlafen. Sie können sagen, ob er es ist.“
?? „Ich will ihn nur etwas fragen“, sagt Arnold. „Allein kann ich es nicht.“ Fährst du mit nach Koblenz?
? Mitfahren. {nadel_koblenz, geld -1, nerven +2} -> koblenz
? „Fahren Sie nicht hin. Er hat keine Antwort für Sie.“ {nadel_bleibt, nerven +1}
?> „Das weiß ich“, sagt er. „Ich will nur hören, wie er keine hat.“ Er fährt allein. Eine Woche später liegt eine Postkarte im Kasten, vorn das Deutsche Eck, hinten zwei Wörter: „Er war’s.“
-> ende
:koblenz
@ buero +schreibtisch | kessenich50 l lacht | arnold48 m ernst | du r
> Kessenich kommt um den Schreibtisch herum, mit beiden Händen voraus. „Wieland! Trent Park! Sie haben ja noch Haare!“ An der Wand hängt ein Fahrplan für Güterzüge. Er sucht nach Gläsern.
arnold48: Auf dem Bahnsteig in Kowno. Der alte Herr, der Sie nach der Schule gefragt hat. Hatte er eine Brille? Der linke Bügel war mit Draht geflickt.
> Kessenich stellt die Flasche ab. Er sieht erst dich an und dann ihn, und dann seine Hände.
{wenn nadel_lampe}kessenich50: Die Lampe. Sie haben es mir ja gesagt, Wieland. … Ich habe doch nicht hingesehen. Es waren tausend Leute.
{wenn !nadel_lampe}kessenich50: Woher wissen Sie davon? … Ich habe doch nicht hingesehen. Es waren tausend Leute.
{wenn nadel_abschrift}> Arnold legt ein Blatt auf den Fahrplan, in spitzer, enger Schrift. Es ist jedes Wort. Kessenich liest es bis zum Ende. „Das dürfen Sie gar nicht haben“, sagt er. Damit hat er recht. Als Arnold es der Staatsanwaltschaft gibt, schickt sie es zurück, weil die Herkunft ungeklärt sei.
{wenn nadel_archiv}> Arnold dürfte jetzt sagen, dass es eine Platte gibt und in welchem Schrank sie liegt. Er hat unterschrieben, dass er es nicht sagt. Man sieht, wie er es nicht sagt.
> Auf der Straße setzt Arnold den Hut auf. „Er hat nicht nein gesagt“, sagt er.
> Den Mann, der in Kaunas die Listen geführt hat, sucht zu dieser Zeit niemand. Er heißt Karl Jäger und arbeitet unter seinem eigenen Namen auf einem Bauernhof bei Heidelberg. Verhaftet wird er 1959.
:ende
` },
{ id: 'telefonbuch46', ort: 'Berlin', art: 'folge', zeit: '1946-04..1949', wenn: 'held = hannes & hannes.lebt & war.dreissig & !bei.haft & !bei.fern', t: `
# Das Telefonbuch
{wenn dreissig_mueck}-> da
{wenn !dreissig_mueck}-> mutter
:da
@ treppe | mueck46 l nah lacht +buch | du r
> Vor der Tür steht ein sehr junger Mann mit einem Paket unter dem Arm, und du musst zu ihm hinaufsehen. Das verwirrt euch beide.
mueck46: Ich bin noch gewachsen, Herr Hauptmann. Im Lager, bei Steckrüben. Der Arzt sagt, das gibt es nicht.
> In dem Paket ist das Telefonbuch von Dortmund. In den Umschlag hat sich die Schnalle eines Fallschirmgurts eingedrückt.
mueck46: Meine Mutter hat es gleich wiedererkannt. Ich habe angefangen anzurufen, bei A. Ungefähr bei jeder dritten Nummer geht einer hin. Ich mache einen Punkt, wenn noch jemand da ist. Ich bin jetzt bei K.
> Hinten hat er fünf Nummern dazugeschrieben, die nicht nach Dortmund gehören. Es sind die Eltern der anderen fünf aus seiner Stube.
?? „Die habe ich noch nicht angerufen“, sagt er. „Was sagt man denn da, wenn einer abnimmt?“
? „Dass du mit ihm geflogen bist. Und dann hältst du den Mund und hörst zu.“ {ruf_truppe +1, nerven -1, telefon_punkt}
?> Er ruft von deiner Küche aus an, ein Ferngespräch, das du dir nicht leisten kannst. Es dauert vierzig Minuten. Er sagt dreimal „ja“ und einmal „mit Kartoffeln“. Danach macht er einen Punkt.
? „Nichts. Lass sie. Die haben das Klingeln schon einmal gehört.“ {nerven +1, telefon_still}
?> Er denkt darüber nach. Dann streicht er die fünf Nummern nicht durch, er macht nur eine Klammer darum. „Falls sie einmal anrufen“, sagt er, „dann weiß ich wenigstens, wer dran ist.“
-> ende
:mutter
@ stube +tisch | mueckm46 l sitzt haelt +brief | du r
> Sie ist Schaffnerin bei der Straßenbahn in Dortmund und hat zwei freie Tage. Einen davon hat sie im Zug gestanden. Sie heißt Mückenhaupt, und sie ist sehr klein.
{wenn dreissig_zahl}> Sie legt deinen Brief auf den Tisch. Er ist so oft gefaltet worden, dass er aus vier Teilen besteht.
{wenn dreissig_zahl}mueckm46: Sie haben geschrieben, wie viele Stunden er zum Üben hatte. Bei uns fährt einer sechs Wochen mit, bevor er allein eine Straßenbahn anfassen darf. Und die fällt nicht herunter. Ich wollte nur wissen, ob Sie das auch gedacht haben.
{wenn !dreissig_zahl}> Sie legt ein Blatt auf den Tisch, auf dem deine Unterschrift steht.
{wenn !dreissig_zahl}mueckm46: „In vorbildlicher Pflichterfüllung.“ Das haben Brinkmanns im zweiten Stock auch. Wort für Wort. Ich verteile den ganzen Tag Vordrucke, Herr Wieland, ich weiß, was da nicht draufsteht. Das wollte ich Sie fragen.
?? Sie hat die Tasche noch auf den Knien, als könnte sie gleich wieder gehen müssen. Was sagst du ihr?
? „Er saß auf dem Telefonbuch von Dortmund. Sonst hätte er nicht hinausgesehen.“ {nerven -2, telefon_mutter}
?> Sie sieht dich lange an. „Das war meins“, sagt sie. „Das habe ich ein halbes Jahr lang gesucht.“ Dann lacht sie, und das Lachen hört nicht auf, als es aufhören sollte. Du holst Wasser. Sie will alles noch einmal hören, von vorn.
? „Ich habe gewusst, dass es zu wenig war. Und ich habe ihn trotzdem hinaufgelassen.“ {schuld -2, nerven +1, telefon_wahr}
?> Sie faltet das Papier zusammen. „So“, sagt sie. „Das ist das Erste in zwei Jahren, was stimmt.“ An der Tür gibt sie dir die Hand, fest und kurz, wie jemand, der gleich wieder abklingeln muss.
` },
{ id: 'polczyk47', ort: 'Berlin', art: 'folge', zeit: '1946-09..1949', wenn: 'held = hannes & hannes.lebt & war.dreissig & !bei.haft & !bei.fern', t: `
# Zwei Polczyks
{wenn dreissig_polczyk}-> brief
{wenn !dreissig_polczyk}-> bruder
:brief
@ stube | du 62 weste haelt +brief
> Der Umschlag kommt aus Schottland, der Absender ist ein Lager. Darin liegt ein Foto: zwei Männer in derselben blauen Uniform, und auf den Schultern steht POLAND. Der eine ist Polczyk. Der andere ist auch Polczyk, nur breiter.
> „Sehr geehrter Herr Hauptmann. Im März ist mir der Motor stehen geblieben, und zwar auf der richtigen Seite vom Rhein. Das mit der richtigen Seite hatte ich mir im Herbst überlegt, als wir das Aussteigen geübt haben. Die Engländer haben gefragt, was ich bin. Ich habe gesagt: Das kommt auf das Formular an. Vier Wochen später hatte ich eine andere Jacke an. Wir waren Tausende. Hier fragt keiner danach, weil sonst alle fragen müssten.“
> „Mein Bruder wollte nur eins wissen, nämlich ob ich auf ihn geschossen habe. Ich habe gesagt: Ich habe mich jedes Mal umgesehen. Da hat er mir eine heruntergehauen und mich dann lange nicht losgelassen.“
?? Nach Kattowitz können die beiden nicht zurück, und die Briten prüfen, wer bleiben darf. Er bittet dich um ein Papier, denn du warst sein Vorgesetzter. Was schreibst du?
? Genau das: „Er hat sich bei jedem Flug umgesehen, ob er seinen Bruder trifft.“ {polczyk_papier, nerven -2}
?> Der Beamte in Edinburgh liest es zweimal und sagt, das sei keine Kategorie. Dann stempelt er es. Im Jahr darauf bekommst du eine Dose Kekse mit einem Hirsch darauf.
? Was Ämter gern lesen: Zwang, Datum, Dienstgrad, kein Mitglied der Partei. {polczyk_papier, wissen +1}
?> Es wird ein gutes Papier, mit drei Durchschlägen. Es stimmt jedes Wort. Polczyk schreibt zurück, so habe ihn noch nie jemand gelobt, er habe sich fast nicht erkannt.
-> ende
:bruder
@ stube | polczykb46 l nah ernst | du r
> Der Mann in der Tür trägt die blaue Uniform der Royal Air Force, und auf der Schulter steht POLAND. Er sagt seinen Namen, und du siehst noch einmal hin. Es ist dasselbe Kinn.
polczykb46: Sie waren sein Chef. Ich fliege Spitfire. Im Herbst vierundvierzig habe ich zwei Messerschmitts abgeschossen, eine bei Arnheim und eine an der Maas. Ich muss wissen, an welchem Tag. Und wo.
> Du holst das Heft. Der Tag stimmt nicht, und der Ort auch nicht. Er lässt es sich zweimal zeigen und legt beim zweiten Mal den Finger darauf.
polczykb46: Dann war ich es nicht. … Gut. Dann war ich es nicht.
?? Er macht das Heft nicht zu. „Hat er etwas gesagt“, fragt er. „Von mir?“
? „Er hat sich bei jedem Flug umgesehen, ob Sie es sind.“ {nerven -1, polczyk_bruder}
?> Er nickt, als hättest du ihm die Uhrzeit gesagt. „Ich mich auch“, sagt er. Dann bleibt er noch eine Stunde sitzen, und ihr redet über Motoren.
? Ihm die Seite aus dem Heft geben, auf der steht, was sein Bruder geübt hat. {polczyk_bruder, schuld -1}
?> Er liest „Umsehen“, und dahinter stehen Striche. Er zählt sie. „Das hat er von mir“, sagt er. „Auf dem Fahrrad. Weil ich immer hinter ihm hergefahren bin.“
` },
{ id: 'kahle47', ort: 'Berlin', art: 'folge', zeit: '1946-10..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ strasse +schutt | kahle47s l lacht | handwagen 50 80 s90 | du r mantel
> Am Bahnhof Zoo steht einer mit einem Handwagen und verkauft Kohl, einen halben Kopf je Person, ohne Marken. Er ruft es so laut, dass zwei Polizisten es unmöglich überhören können. Sie hören es nicht. Sie haben schon einen unter dem Mantel.
kahle47s: Herr Hauptmann! … Sehen Sie sich das an. Dieselbe Sorte. „Westfälischer Weißer.“ Ich lag eine Stunde darin, bis ich gemerkt habe, dass ich nicht tot bin. Seitdem mag ich ihn.
> Er hat bei dem Bauern gewohnt, dem er das Feld umgepflügt hatte. Erst wollte der Bauer Geld. Dann wollte er einen Knecht. Jetzt will er einen Schwiegersohn.
kahle47s: Ich habe es ausgerechnet. Von den Neuen, die mit mir gekommen sind, bin ich noch da. Das war's. Das ist die ganze Rechnung.
?? Er legt dir den größten Kopf in die Arme und will kein Geld dafür. Was tust du?
? Ihn nehmen und hinter dem Wagen stehen bleiben, bis er leer ist. {ruf_truppe +1, nerven -2}
?> Du reichst an, er ruft. Um drei ist der Wagen leer. Eine Frau fragt, ob ihr Brüder seid. „Er ist mein Hauptmann“, sagt Kahle. „Ach Gott“, sagt sie. „Und trotzdem noch da?“
? Bezahlen. Er soll es einmal besser haben. {geld -1, nerven -1}
?> Er steckt den Schein in ein Marmeladenglas, auf dem „Trecker“ steht. Zwei Jahre später bekommst du ein Foto, auf dem ein Trecker zu sehen ist und dahinter ein ganzes Feld, sehr gerade. „Zieht nach links“, steht auf der Rückseite.
` },
{ id: 'hinrichs47', art: 'folge', zeit: '1947-08..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube +tisch | du ml +brief
> Ein dicker Umschlag aus England, mit einem König darauf. Innen steckt eine Karte vom Ärmelkanal. Sie ist verkehrt herum gefaltet, so dass England unten liegt und Frankreich oben.
> „Lieber Herr Hauptmann! Es hat gestimmt, was der Wart sagte: Man fliegt dorthin, wo einem keiner mehr hilft. Ich saß im Wasser bis zum Gürtel und habe die Hände so hoch gehalten, dass mir die Schultern noch wehtaten, als ich schon in Kent war. Ein Kanadier hat mir eine Zigarette in den Mund gesteckt, weil ich die Hände nicht herunternehmen wollte.“
> „Ich habe hier Zuckerrüben gehackt, erst mit einem Aufseher, dann ohne. Der Bauer hat eine Tochter. Sie heißt Joyce. Sie findet, dass ich beim Winken komisch aussehe. Ich habe ihr nicht gesagt, woher ich das habe.“
?? Er fragt, ob du sein Trauzeuge sein willst, in einer Dorfkirche in Kent. Was schreibst du?
? „Ja.“ {nerven -2, geld -1}
?> Du brauchst elf Stempel, um nach England zu dürfen. Als die Braut hereinkommt, stehen alle auf. Hinrichs hebt vor Schreck beide Hände, und die halbe Kirche lacht, und dann lacht die andere Hälfte auch.
? „Ich komme nicht. Aber heb die Hände nicht zu hoch.“ {nerven -1}
?> Zurück kommt ein Stück Hochzeitskuchen in einer Blechdose, hart wie ein Ziegelstein. Oben darauf sitzt ein Flugzeug aus Zucker, auf dem Bauch, zwischen zwei Booten.
` },
{ id: 'ampulle46', art: 'folge', zeit: '1946-02..1949', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube +tisch | du ml +brief
> Ein Brief aus Paris, mit Watte gepolstert. Er kommt vom Hôtel-Dieu, vom Krankenhaus neben Notre-Dame. Geschrieben hat ihn eine Schwester Agathe. Faure hat deine Adresse herausgefunden und sie gewarnt, dass du Deutscher bist.
{wenn ten_ampullen}> „Monsieur, an dem Nachmittag lagen bei uns hundertvierzig. Wir hatten noch neun Ampullen und keinen Alkohol mehr zum Waschen, wir nahmen Cognac. Ihr Beutel fiel in die Rosen. Es waren zweihundert Stück. Ich habe eine aufgehoben, leer, damit ich es mir später glaube.“
{wenn ten_ampullen}> In der Watte liegt sie. Ein Fingerhut aus Glas, mit abgebrochener Spitze.
{wenn ten_scherben}> „Monsieur, an dem Nachmittag lagen bei uns hundertvierzig. Wir hatten noch neun Ampullen. Ihr Beutel fiel auf das Pflaster. Es waren zweihundert Stück, und elf davon waren ganz. Ich will, dass Sie das wissen: Elf ist mehr als neun. Ich habe es an dem Abend oft gesagt.“
{wenn ten_scherben}> In der Watte liegt eine Scherbe, in Papier gewickelt, damit du dich nicht schneidest.
> Darunter steht noch ein Satz, mit anderer Tinte. „In den Betten am Fenster lagen Ihre Landsleute. Die haben auch etwas davon bekommen. Der Chefarzt hat es verboten. Der Chefarzt war gerade beim Essen.“
?? Sie fragt, ob du ihr einen Gefallen tun kannst. Einer von denen am Fenster ist gestorben, und er hat einen Brief hinterlassen, an eine Adresse in Berlin-Wedding. Was tust du?
? Hingehen, mit dem Brief. {nerven +1, ruf_truppe +1, gerettet +1}
?> Das Haus steht nicht mehr. An der Mauer daneben steht mit Kreide: „Familie Schulz lebt, bei Tante Frieda, Lübars.“ Du läufst bis nach Lübars. Es ist ein schöner Tag. Tante Frieda liest ihn vor, weil die Mutter es nicht kann, und dann liest sie ihn noch einmal vor.
? Den Brief mit der Post schicken. {schuld +1}
?> Er kommt zurück, mit einem Stempel: „Empfänger ausgebombt.“ Du legst ihn zu der Ampulle in die Schublade. Beide klirren ein wenig, wenn man sie aufmacht.
` },
{ id: 'lampe46', ort: 'Berlin', art: 'folge', zeit: '1946-03..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & warschau_david', t: `
@ bahnhof abend | lampe46s l +koffer | du r mantel
> Am Schlesischen Bahnhof sitzt eine Frau auf einem Koffer und wartet auf den Zug nach Warschau. Sie spricht Deutsch wie jemand, der es nicht mehr gern tut. Neben ihr steht eine Taschenlampe, eine kleine, mit einem Riss im Glas. Sie nimmt sie bei jedem Pfiff kurz in die Hand.
lampe46s: Ich war in einem Lager im Emsland. Siebzehnhundert Frauen, lauter Soldaten. Ja, sehen Sie mich ruhig an. … Die Lampe? Wir haben ein Kreuz gemacht, auf dem Krasiński-Platz. Mit solchen. Ich war im rechten Arm, ganz außen.
> Sie standen jede Nacht dort, sagt sie, und warteten auf Flugzeuge aus Italien. Man musste stillhalten, auch wenn etwas einschlug. Wenn eine umfiel, nahm die Nächste ihre Lampe dazu.
{wenn war_platz}lampe46s: In der einen Nacht kam einer so tief, dass ich seine Räder gesehen habe. Zwölf Schirme. Es war Verbandzeug dabei und Zwieback. Den Zwieback haben wir im Dunkeln gegessen, im Stehen. Es war das Beste, was ich je gegessen habe.
{wenn !war_platz}lampe46s: Einmal kam einer ganz nah. Man hat ihn gehört, dann war er vorbei. Wir haben die Lampen noch eine Stunde hochgehalten. Er hat uns gesucht, nicht wahr? Man hat gehört, dass er sucht.
?? Du kennst den Piloten. Er heißt David Harlow und schläft seitdem schlecht. Was sagst du ihr?
? „Er sieht Ihre Lampen heute noch, wenn er die Augen zumacht.“ {nerven -1, harlow_sohn.bez +1, ruf_grund +1}
?> Sie sieht ihre Hände an, die Handflächen und dann die Rückseite. Bevor der Zug kommt, gibt sie dir die Lampe. „Schicken Sie ihm die“, sagt sie. „Sagen Sie ihm, sie geht noch.“ David stellt sie auf seinen Nachttisch. Er schreibt, dass er sie manchmal anmacht.
? Nichts. Du bist Deutscher, und es war deine Stadt nicht. {schuld +1}
?> Ihr wartet nebeneinander, bis der Zug kommt. Du hebst ihr den Koffer hinein. „Es stehen dort nur noch die Schornsteine, sagt man“, sagt sie. „Aber die müssen ja irgendwo anfangen.“
` },
{ id: 'kiesow46', ort: 'Berlin', art: 'folge', zeit: '1946-02..1950', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & (ag_wald | ag_heim)', t: `
@ amt | kiesow46s l nah | du r mantel
> In der Schlange vor dem Wohnungsamt dreht sich eine Frau um. Sie trägt einen Hut mit einer Feder, die schon bessere Zeiten gesehen hat. „Nebel“, sagt sie. Sonst nichts. Du brauchst einen Moment.
{wenn ag_wald}kiesow46s: Sie haben mich dreißig Kilometer daneben abgesetzt. Ich habe zwei Tage gebraucht, um das Dorf zu finden. Dann bin ich hineingegangen und habe gesagt, wer ich bin.
{wenn ag_heim}kiesow46s: Der Nächste hat genauer gezielt. Er hatte keinen Nebel. Ich bin eine Woche später doch gesprungen, genau auf den Punkt. Dann bin ich in das Dorf hineingegangen und habe gesagt, wer ich bin.
kiesow46s: Sie haben eine Nacht beraten, ob sie mich erschießen. Am Morgen hat mir eine Alte einen Kamm in die Hand gedrückt. Hundertzwölf Kinder, und alle hatten Läuse. Ich habe gekämmt, von April bis Juli. Und jeden Abend habe ich nach Berlin gefunkt: „Wald leer.“
> Ihr Bruder war in Sachsenhausen. Deshalb hatte sie unterschrieben. Im April 1945 haben sie die Häftlinge auf die Straße getrieben, nach Nordwesten. Er kam bis kurz vor Wittstock.
kiesow46s: Jetzt wollen sie im Magistrat wissen, wo ich 1944 war. Ich habe es ihnen gesagt. Sie glauben mir nicht. Sie brauchen einen, der es bezeugt. Einen, der geflogen ist.
?? Wenn du das bezeugst, steht in deinen Papieren „Kampfgeschwader 200“. Was sagst du?
? „Wo muss ich unterschreiben?“ {gerettet +1, akte +2, ruf_grund +1, ruf_truppe +1}
?> Du bekommst zwei Vorladungen und einen Vermerk in Rot. Sie bekommt eine Stelle als Lehrerin in Weißensee, erste Klasse. In der ersten Woche schreibt sie dir eine Karte: „Einunddreißig Kinder. Alle haben Läuse. Ich weiß, wie das geht.“
? „Ich war nie in Finow.“ {luegen +1, schuld +2}
?> Sie nickt, als hätte sie auf dem Weg hierher schon beide Antworten geübt. „Natürlich“, sagt sie. „Der Nebel.“ Dann dreht sie sich wieder um und wartet, bis sie an der Reihe ist.
` },
{ id: 'faber50', ort: 'Berlin', art: 'folge', zeit: '1949-10..1953', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
{wenn scherhorn_theater}@ strasse | faber50s l barhaupt +koffer | du r mantel
{wenn !scherhorn_theater}@ bahnhof | faber50s l muede +koffer | heimkehrer 40 weit | du r mantel
{wenn scherhorn_theater}> Auf dem Schild steht „Dr. med. Faber, Kassenarzt“. Er hat dich vom Fenster aus gesehen und ist auf die Straße gekommen, im Kittel. Der Koffer ist noch derselbe.
{wenn !scherhorn_theater}> Am Ostbahnhof kommt ein Transport an, Heimkehrer aus Russland, lauter Watte und Holzkoffer. Einer hat einen ledernen. Er stellt ihn hin, und es braucht noch immer zwei, um ihn zu heben.
{wenn scherhorn_theater}faber50s: Fünf Jahre lang habe ich Sie einen Feigling genannt, bei jeder Gelegenheit. Und dann saß im Herbst einer bei mir im Wartezimmer, mit einer Lunge aus Workuta. Er war an so einer Lampe gestanden, bei Scherhorn. Er war einer der zweiundzwanzig.
{wenn !scherhorn_theater & raeder_gelandet}faber50s: Sie haben sie ja noch gebraucht, zum Funken. Mich haben sie nur für den Koffer gebraucht. Aber einen Arzt schickt man nicht weg. Ich hatte dreitausend Patienten, Wieland. Alle Sorten.
{wenn !scherhorn_theater & !raeder_gelandet}faber50s: Ich bin gesprungen, mit dem Koffer am Bein. Unten standen vier Herren und haben mir aufgeholfen. Sehr höflich. Einer hat gesagt: „Guten Abend, Herr Doktor, wir haben Sie erwartet.“ Seitdem mag ich es nicht, wenn man mich erwartet.
faber50s: Zweitausendfünfhundert Mann, und nicht einer davon war wahr. Wissen Sie, was mich am meisten ärgert? Es war so gut gemacht. Sogar das Fieber der Verwundeten haben sie gefunkt, jeden Abend, mit einer Stelle hinter dem Komma.
?? Er sucht in der Manteltasche und zieht einen Zettel heraus. Darauf stehen neununddreißig Namen. „Das sind die, die noch hingeflogen sind“, sagt er. „Man müsste es den Familien sagen.“ Was sagst du?
? „Geben Sie mir die Hälfte.“ {ruf_truppe +2, nerven +1, schuld -1, scherhorn_briefe}
?> Du schreibst zwanzig Briefe. Acht Familien antworten. Eine Mutter schreibt zurück, das könne nicht sein, ihr Sohn sei bei Scherhorn gefallen, das stehe in dem Brief vom Führerhauptquartier, sie habe ihn eingerahmt.
? „Lassen Sie ihnen die Kampfgruppe.“ {luegen +1, nerven +1}
?> Er faltet den Zettel zusammen. „Ja“, sagt er nach einer Weile. „Es war ja auch sonst nicht viel wahr.“ Den Zettel steckt er trotzdem nicht ein. Er hält ihn dir hin, und jetzt hast du ihn.
> Der wirkliche Heinrich Scherhorn kam Anfang der fünfziger Jahre aus der Gefangenschaft zurück. Das Ritterkreuz hat er nie in der Hand gehabt.
` },
{ id: 'fetzen47', art: 'folge', zeit: '1946-09..1949', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & jul_zerrissen', t: `
@ stube +tisch | du ml +brief
> Ein Brief aus der Tschechoslowakei, sechs Wochen unterwegs, dreimal geöffnet. Die Frau heißt Marie Kučerová und wohnt in einem Dorf bei Theresienstadt. Sie schreibt mit einem Wörterbuch.
> „Geehrter Herr. Am 20. Juli 1944 hat es auf unser Feld geschneit. Papier, sehr klein. Wir haben gedacht, es kommt aus der Festung. Dass einer dort die Namen hinauswirft, damit sie nicht verloren sind. Ich habe gesammelt, zwei Tage, mit meinen Mädchen. Es sind dreiundzwanzig Stück. Ein ganzer Name war nicht dabei.“
> Sie hat sie abgeschrieben. „…enfels“. „…von Ra…“. „Oberstl…“. Und einmal: „…ieland, Hann…“.
> „Wir haben sie in ein Glas gelegt und jeden Freitag ein Licht dazu gestellt, bis heute. Jetzt sagt man mir, es gibt beim Roten Kreuz einen Herrn Wieland, Hannes, der lebt. Ich bin so froh. Können Sie mir sagen, wer die anderen waren, und ob noch jemand lebt?“
?? Es waren vierzig Offiziere. Einige von ihnen hatten vorher im Osten mitgemacht, wogegen sie später aufgestanden sind. Aus der Festung war keiner. Was schreibst du ihr?
? Die Wahrheit, alle Namen, die du noch weißt. {nerven +1, ruf_grund +1, fetzen_wahr}
?> Es dauert drei Monate, bis sie antwortet. „Ich habe lange nachgedacht“, schreibt sie. „Das Licht habe ich an das andere Fenster gestellt. Für die aus der Festung. Von denen hat uns keiner Papier geworfen.“ Die dreiundzwanzig Schnipsel liegen bei, jeder in Seidenpapier.
? „Ich lebe. Von den anderen weiß ich nichts. Danke für das Licht.“ {luegen +1, schuld +1}
?> Zu jedem Weihnachten kommt eine Karte, auf der ein Fenster gemalt ist, mit einer Kerze darin. Du stellst sie nie auf. Du wirfst auch keine weg.
> Durch das Ghetto Theresienstadt gingen über 140.000 Menschen. Etwa 33.000 starben dort, 88.000 wurden in Vernichtungslager gebracht. Nur wenige von diesen kamen zurück.
` },
{ id: 'runge46', ort: 'Berlin', art: 'folge', zeit: '1946-05..1951', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & (runge_frei | runge_weg)', t: `
{wenn runge_frei}@ bach | runge46s l nah | du r mantel
{wenn runge_weg}@ bach | paproth46 l nah | du r mantel
> Über den Landwehrkanal legen sie eine neue Brücke, erst nur aus Holz. Die alte haben im April 1945 deutsche Pioniere gesprengt, damit niemand mehr hinüberkommt.
{wenn runge_frei}> Der Polier steht bis zur Brust im Wasser und schimpft mit einem Balken. Dann sieht er dich und klettert heraus. Er geht einmal um dich herum, wie um etwas, das er selbst gebaut hat.
{wenn runge_frei}runge46s: Wieland, mit „ie“. Ich hab ihn mir gemerkt, für den einen Fall. … Siebzehn hab ich gesprengt, in drei Jahren. Ich hab mir gesagt: Du baust siebzehn, dann bist du quitt. Das hier ist die vierte.
{wenn runge_frei & br_sofort}runge46s: Von der einen träume ich. Du auch? Da war einer mit einem Laken. Ich hab gesehen, dass er winkt, und ich hab gedacht, der hört gleich auf.
{wenn runge_frei & (br_gelogen | br_gewartet)}runge46s: Bei der einen, da haben Sie gewartet. Ich sag das meinen Lehrlingen. Ich sag: Der hat eine Brücke fünfzehn Minuten länger stehen lassen. Mehr kann eine Brücke nicht verlangen.
{wenn runge_frei & br_bauern}runge46s: Die mit den Kühen, sind die heimgekommen? … Ich frag das jeden, der aus der Gegend kommt.
{wenn runge_frei & (br_zuspaet | br_daneben)}runge46s: Die eine bei Borissow, die steht noch. Ihretwegen. Die zieh ich ab. Macht sechzehn.
{wenn runge_weg}> Einer von denen, die Bretter tragen, bleibt stehen. Es ist Paproth. Er stellt sein Brett nicht ab. Er sagt es mit dem Brett auf der Schulter.
{wenn runge_weg}paproth46: Der Feldwebel Runge ist im August geblieben, bei der Strafkompanie. Minen räumen, ohne Gerät. Ich hab es von einem, der dabei war. Ich hab gedacht, Sie wollen das wissen. Sonst hätt ich nichts gesagt.
?? Es fehlt noch ein Mann in der Kette, die die Balken herüberreicht. Das Wasser hat sechs Grad. Was tust du?
? Jacke ausziehen. {nerven -1, ruf_truppe +1}
?> Du trägst bis zum Abend. Am Sonntag gehst du mit Schuhen darüber, als einer der Ersten. Sie schwankt ein wenig. In der Mitte bleibst du stehen, nur um zu sehen, wie das ist.
? Weitergehen. Du nimmst die nächste. {schuld +1}
?> Die nächste ist auch kaputt. Die übernächste auch. Du gehst fast bis Charlottenburg, auf der falschen Seite.
> In den letzten zwei Kriegswochen sprengten deutsche Pioniere in Berlin eine Brücke nach der anderen. Danach fuhr man jahrelang über Stege aus Holz.
` },
{ id: 'schura54', ort: 'Berlin', art: 'folge', zeit: '1952-05..1955', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ strasse | schura54s l nah | du r mantel | menge 52 68 s60
> Sie steht an der Haltestelle und zählt laut die Wagen der Straßenbahn, auf Russisch. Als du an ihr vorbeigehst, hört sie auf. „Sie sind der mit dem Lautsprecher“, sagt sie. „Tante Nina hat mir ein Bild gegeben. Ich bin Schura. Ich habe damals gezählt.“
> Sie ist mit einer Studentengruppe hier, zehn Tage, Maschinenbau. Dreimal am Tag müssen sie sich in eine Liste eintragen.
schura54s: Ich zähle immer noch, wenn ich nervös bin. Soll ich Ihnen sagen, was ich seit gestern mache? Ich sehe mir die Männer in der Straßenbahn an. Die im richtigen Alter. Einer von denen hat vielleicht einen halben Liter von mir.
> Sie sagt es ganz freundlich. Eine alte Frau neben euch hat es verstanden und steigt in den falschen Wagen.
{wenn stern_gesagt}schura54s: Tante Nina sagt, Sie haben von uns erzählt, nachts, über das Feld, und einer hat „Lüge“ gerufen. Und einer hat gesagt, er soll das Maul halten. Den hätte ich gern gesehen.
{wenn !stern_gesagt}schura54s: Tante Nina sagt, Sie haben die Geschichte bekommen und nicht erzählt. Sie sagt, Sie haben gedacht, dass die Deutschen sie glauben würden. Stimmt das?
?? Ihre Bahn kommt. Sie fragt, ob du ein Stück mitfährst. „Dann sehen wir sie uns zusammen an“, sagt sie. Was tust du?
? Einsteigen. {nerven +1, ruf_grund +1}
?> Ihr fahrt bis zur Endstation und wieder zurück. Achtundvierzig Männer. Einer steht auf und bietet ihr seinen Platz an. Er zieht dabei den Hut, und sein Ärmel ist leer. Sie setzt sich. „Danke“, sagt sie auf Deutsch, und zu dir, leise, auf Russisch: „Neunundvierzig.“
? Ihr den Ärmel hochkrempeln und deinen Arm zeigen. „Nicht meiner.“ {nerven +1, schuld +1}
?> Sie sieht sich deinen Arm wirklich an. „Nein“, sagt sie. „Aber Sie haben das andere geflogen.“ Dann kommt ihre Bahn, und sie zählt im Einsteigen die Stufen.
` },
] });
})();

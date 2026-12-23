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
  persilschein: 'Du hast jemandem einen Persilschein geschrieben.', persil_nein: 'Du hast einen Persilschein verweigert.', itziar_antwort: 'Du hast der Lehrerin aus Guernica geantwortet.', luftbruecke: 'Du hast 1948 für Berlin Kohlen geflogen.', prozess: 'Du hast als Zeuge ausgesagt.', erzaehlt: 'Du hast deinem Kind alles erzählt.',
  dora_wieder: 'Du hast Dora wiedergesehen.', jonas_wieder: 'Du hast Jonas wiedergesehen.', harlow_wieder: 'Du hast Harlow wiedergesehen.', bemerkung: 'Du hast unter „Bemerkungen“ etwas geschrieben.', leer_abgegeben: 'Du hast „Bemerkungen“ leer gelassen.',
},
stationen: {
spr: { n: 'Spruchkammer', zeit: '1946-03..1955', ort: 'Berlin', bei: 'bogen gericht', tuer: 'Den Fragebogen ausfüllen, wie alle.', zuege: 3, t: `
= druck
# Fragebogen. 131 Fragen. Zutreffendes ist auszufüllen, Unzutreffendes ist zu streichen. Falsche Angaben sind strafbar.
> [held = hannes ? Sechs Seiten, dünnes Papier. Vor dir hat jemand seinen Ellbogen in Tinte gelegt. Du drehst den Bogen um und fängst mit der letzten Frage an. | Der Fragebogen ist auf seinen Namen ausgestellt. Man hat vergessen, dass er tot ist. Du füllst ihn trotzdem aus.]` },
sow: { n: 'Lager im Osten', zeit: '1945-07..1950', ort: 'Workuta', bei: 'haft osten bogen', tuer: 'Nicht rechtzeitig fortkommen.', zuege: 2, dann: 'nerven +2', t: `
= maschine
> Holz, wieder Holz. Der Fragebogen hier hat nur eine Frage, und sie wird nachts gestellt, von einem Mann, der sehr müde ist. Er will wissen, wer du warst. Du hast vier Winter Zeit für eine Antwort.` },
engl: { n: 'Bleibt in England', zeit: '1946..1955', ort: 'Kent', bei: 'england bogen', tuer: 'In England bleiben, wenn sie es erlauben.', zuege: 2, t: `
= maschine
> Hopfenernte, ein Zimmer über dem Pub. Der Konstabler bringt den Fragebogen aus Deutschland persönlich vorbei und fragt, ob er helfen kann, er habe Erfahrung mit Formularen.` },
usa: { n: 'Neue Welt', zeit: '1946..1955', ort: 'Dayton, Ohio', bei: 'ausland bogen', tuer: 'Nach Amerika.', zuege: 2, t: `
= maschine
> [motor >= 4 | kunst >= 4 ? Ein Schreibtisch, eine Klimaanlage, eine Baracke voller deutscher Zeichnungen. Vor deinem Namen auf der Liste war eine Büroklammer. | Eine Tankstelle an der Route 40. Du hörst jeden Motor, bevor er um die Kurve kommt.] Für die Papiere fehlt noch ein Fragebogen.` },
sued46: { n: 'Südamerika', zeit: '1946-06..1955', ort: 'Córdoba, Argentinien', bei: 'ausland bogen', tuer: 'Über Genua nach Argentinien.', zuege: 2, dann: 'schuld +1', t: `
= maschine
> Im Flugzeugwerk von Córdoba sprechen alle Deutsch, und am Sonntag gibt es Kuchen. An der Wand der Kantine ist ein hellerer Fleck, wo zwei Wochen lang ein Bild hing. Im Konsulat liegt ein Fragebogen, falls du je zurückwillst.` },
ddr: { n: 'Der andere Staat', zeit: '1945-09..1955', ort: 'Berlin-Johannisthal', bei: 'berlin bogen', tuer: 'In Johannisthal bleiben, das jetzt im Osten liegt.', zuege: 2, t: `
= maschine
> Die Halle steht noch. Man baut Kühlschränke darin. [willi.lebt & willi.weg = rot ? Willi hat ein Büro mit Telefon und sagt, vor dem Bogen müsstest du keine Angst haben. Dann schließt er die Tür. | Auch hier gibt es einen Fragebogen. Die Fragen sind dieselben, nur die richtigen Antworten sind andere.]` },
bruecke: { n: 'Luftbrücke Berlin', zeit: '1948-06-24..1949-10', ort: 'Berlin-Tempelhof', bei: 'berlin bogen', tuer: 'Dorthin, wo man wieder Flugzeuge braucht.', zuege: 2, dann: 'luftbruecke', t: `
= maschine
> Alle drei Minuten eines. Kohle, Mehl, Trockenkartoffeln. Deutsche dürfen nicht fliegen, also lädst du aus und hörst zu. Einer der Piloten war 1943 schon einmal hier, sagt er, aber nur kurz. Für den Ausweis brauchst du den Bogen.` },
zeuge: { n: 'Zeuge der Anklage', zeit: '1945-11..1955', ort: 'Nürnberg', bei: 'bogen gericht', tuer: 'Aussagen.', wenn: 'wissen >= 3 | ruf_grund >= 2 | held != hannes', zuege: 3, dann: 'prozess', t: `
= maschine
> Saal 600, Holz, Neonlicht, Kopfhörer. Du sagst, was du weißt, und eine Frau hinter Glas sagt es noch einmal auf Englisch. Danach gibt man dir einen Fragebogen, wie allen anderen.` },
grab: { n: 'Die Tochter antwortet', zeit: '1946..1955', ort: 'Berlin-Johannisthal', bei: 'bogen grab', tuer: 'Den Bogen jemand anderem überlassen.', wenn: 'niemand | held != hannes | nerven >= 8 | alter >= 48', zuege: 2, t: `
= maschine
> [niemand ? Der Bogen kommt mit dem Vermerk „unbekannt verzogen“ zurück. Eine Angestellte im Amt nimmt ihn mit nach Hause. Sie hat eine Kiste mit deinen Papieren gefunden und fängt vorn an. | [held = hannes ? Du sitzt im Garten und hörst Flugzeuge. Die Fragen liest dir jemand vor, der sie zum ersten Mal hört. | Der Friedhof ist klein. Du hast den Bogen auf den Knien und fragst den Stein, was du schreiben sollst.]]` },
},
szenen: [
/* Fragen aus dem Leben */
{ id: 'bogen_datum', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'luege_datum', t: `
= druck
# Name, Geburtsdatum.
? 14. Februar 1898. -> ende
? 14. Februar 1896, wie im Soldbuch. -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('luege_datum')}` },
{ id: 'bogen_partei', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'parteibuch', t: `
= druck
# Waren Sie Mitglied der NSDAP? Seit wann?
? Ja. Seit April 1933. -> ende
? Nein. -> luege
? „Nominell.“ -> leer
${LUEGE('parteibuch')}` },
{ id: 'bogen_partei_nein', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'kein_parteibuch', t: `
= druck
# Waren Sie Mitglied der NSDAP? Seit wann?
? Nein. -> nein
? „Nein, aber fragen Sie nicht, was es gekostet hat.“ -> nein
:nein
> Der Vorsitzende sieht zum ersten Mal auf. „Das schreiben alle“, sagt er. Er blättert. Er findet nichts. Er blättert noch einmal.
` },
{ id: 'bogen_dorf', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'dorf', t: `
= druck
# Zugehörigkeit zu Freikorps und Wehrverbänden. Besondere Vorkommnisse.
? Das Dorf nennen. {schuld -1} -> ende
? „Keine.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('dorf')}` },
{ id: 'bogen_poplar', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'poplar', t: `
= druck
# Haben Sie an Angriffen auf nichtmilitärische Ziele teilgenommen? Wann und wo?
? Poplar, 13. Juni 1917. Eine Schule. {schuld -1} -> ende
? „Nein.“ -> luege
? „Das ist fast dreißig Jahre her.“ -> leer
${LUEGE('poplar')}` },
{ id: 'bogen_guernica', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'guernica | guernica_frueh', t: `
= druck
# Auslandseinsätze vor 1939.
? Spanien, 1937. Guernica. {schuld -1} -> ende
? „Als Tourist.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('guernica')}` },
{ id: 'bogen_coventry', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'coventry | rotterdam | warschau', t: `
= druck
# Einheiten, Einsatzorte, Dauer.
? Alle Städte aufschreiben, der Reihe nach. {schuld -1} -> ende
? Nur die Flugplätze aufschreiben. {luegen +1} -> ende
? „Siehe Bordbuch.“ -> leer
:leer
> Das Bordbuch hat [coventry.beleg | rotterdam.beleg ? die Kammer. Man hat es vor dir gelesen. | niemand mehr.]
` },
{ id: 'bogen_wissen', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'babyn_jar | babyn_jar_weg | kreta_dorf | columbia_gesehen | november_gesehen', t: `
= druck
# Hatten Sie Kenntnis von Verbrechen?
{wenn babyn_jar}? Die Schlucht bei Kiew, 29. September 1941. Ich bin darübergeflogen. {schuld -1} -> wahr
{wenn babyn_jar_weg}? Ich bin nach Osten abgebogen, damit ich keine habe. {schuld -1} -> wahr
{wenn !babyn_jar & !babyn_jar_weg}? Ja. {schuld -1} -> wahr
? „Nein. Davon hat man nichts gewusst.“ {luegen +1} -> nichts
:wahr
> Der Vorsitzende legt den Stift hin. „Wollen Sie das wirklich so stehen lassen?“ Hinter dir räuspert sich jemand.
-> ende
:nichts
> Er nickt und schreibt es in die Zeile, in der es bei allen steht. [abgehoert & babyn_jar_gemeldet ? In London liegt eine Schallplatte, auf der du etwas anderes sagst. Es wird fünfzig Jahre dauern, bis sie jemand abspielt. | ]
` },
{ id: 'bogen_widerstand', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'arm_unten | gewarnt43 | juli20 | verstecktes_leben | koffer | rosenstrasse | rammen_verhindert | babyn_jar_gemeldet', t: `
= druck
# Haben Sie Widerstand geleistet? Belege beifügen.
? „Ich habe einmal den Arm nicht gehoben.“ -> klein
? Alles aufschreiben, mit Namen. -> alles
? Nein schreiben. -> nein
:klein
> „Das ist kein Beleg“, sagt der Beisitzer. „Nein“, sagst du.
-> ende
:alles
> [verstecktes_leben | gewarnt43 ? Eine Frau steht hinten im Saal auf. Sie ist jünger, als du dachtest, und trägt laute Schuhe. | Es passt nicht in die Zeile. Du schreibst auf der Rückseite weiter, und die Rückseite wird nicht abgeheftet.]
-> ende
:nein
> Du denkst an die, die es getan haben, und schreibst Nein. Es ist die einzige Lüge auf dem Bogen, die niemandem hilft.
` },
{ id: 'bogen_siege', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'siege >= 1', t: `
= druck
# Auszeichnungen. Anzahl der bestätigten Luftsiege.
> Man reicht dir die alte Liste, die Rückseite nach oben. Dort hat ein britischer Schreiber angefangen, hinter jede Zahl einen Namen zu setzen. [harlow_tot ? Hinter der einen steht: Harlow, E., 20. | Hinter den meisten steht nur: vermisst.]
? Die Namen abschreiben. {schuld -1, nerven +1}
? Die Zahl hinschreiben. {}
{wenn sieg_verschenkt}? Die Zahl hinschreiben und „weniger einen“. {}
` },
{ id: 'bogen_versteck', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'versteck_nein | november_gesehen | ruth_blieb', t: `
= druck
# Haben Sie Verfolgten Hilfe verweigert?
> Diese Frage steht nicht auf dem Bogen. Du hast sie dazugeschrieben, unten, mit Bleistift.
? Sie beantworten. {schuld -1}
? Sie wieder ausradieren. {luegen +1}
` },
{ id: 'bogen_p175', art: 'fest', zeit: '1946-03..1949', bei: 'gericht', wenn: 'p175 | viktor_haft', t: `
= druck
# Vorstrafen. Auch solche, die Sie für erledigt halten.
> § 175 gilt noch, in der Fassung von 1935. Der Vorsitzende sagt, das sei keine politische Sache. Viktor bekommt keinen Pfennig, weil er rechtmäßig verurteilt worden sei.
? „Dann verurteilen Sie mich mit.“ {ruf_truppe +1, nerven +1}
? Schweigen. {schuld +1, luegen +1}
` },
{ id: 'bogen_vorstrafe', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'schmuggel', t: `
= druck
# Gerichtliche Verfahren. Vorstrafen.
? 1921, eine Ladung „Nähmaschinen“. {} -> ende
? „Keine.“ -> luege
${LUEGE('schmuggel').replace(/:leer[^]*$/, '')}` },
{ id: 'bogen_wahl', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'wahlflug | himmelswort', t: `
= druck
# Haben Sie die NSDAP oder ihre Kandidaten unterstützt, durch Arbeit, Geld oder Sachleistung?
> [motorschaden ? Vier Wochen Miete, zwanzig Städte, ein Kartoffelacker. | [wahlflug ? Vier Wochen Miete, zwanzig Städte, bar im Voraus. | Ein Wort aus Rauch, vier Kilometer lang.]]
? Den Betrag hinschreiben. {schuld -1} -> ende
? „Nur beruflich.“ {luegen +1} -> ende
{wenn motorschaden}? Den Kartoffelacker erwähnen. -> acker
:acker
> Zum ersten Mal lacht jemand in diesem Raum. Dann fragt der Beisitzer, ob es dafür Zeugen gebe, und du denkst an die Kühe.
` },
{ id: 'bogen_ahnen', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'ahnen_gefaelscht | ahnen_luecke', t: `
= druck
# Haben Sie jemals falsche Angaben über Ihre Abstammung gemacht?
> [ahnen_gefaelscht ? Im Ahnenpass steht ein Gutsherr, den es nie gab. | Im Ahnenpass steht ein Strich.] [wahr.grossvater = musiker & grossvater_brief ? In deiner Brieftasche steckt der Umschlag deiner Mutter. | ]
? „Einmal. Es hat funktioniert.“ {} -> ende
{wenn wahr.grossvater = musiker & grossvater_brief}? Den Namen hinschreiben: Samuel. {schuld -1} -> samuel
? Die Frage überspringen. {luegen +1} -> ende
:samuel
> Es ist das erste Mal, dass ihn jemand in ein Formular schreibt. Der Vorsitzende fragt, wie man das buchstabiert.
` },
{ id: 'bogen_lipezk', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'falscher_name', t: `
= druck
# Haben Sie jemals einen anderen Namen geführt? Wo, und zu welchem Zweck?
? Lipezk, 1925. Den Namen hinschreiben. {} -> ende
? „Nein.“ -> luege
${LUEGE('falscher_name').replace(/:leer[^]*$/, '')}` },
{ id: 'saal_gut', zeit: '1946..1955', bei: 'bogen', held: 'alle', oft: 2, gew: 3, wenn: 'beutefallschirm | ostsee_gerettet | rammen_verhindert | kreta_gewarnt | november_geholfen | freigabe_nein | mutter_gesagt | liste_verbrannt | weisse_fahne | schueler_verteidigt | hat_mitgenommen | grippe_geflogen | bruch_geholfen', t: `
> Hinten im Raum steht jemand auf und wartet, bis es still ist.
% flieger 9 beutefallschirm, kind 9 ostsee_gerettet, junge 9 rammen_verhindert, kreta 9 kreta_gewarnt, dame 9 november_geholfen, schueler 6 freigabe_nein, mutter 6 mutter_gesagt, liste 9 liste_verbrannt, dorf 9 weisse_fahne, segler 6 schueler_verteidigt, kiste 6 hat_mitgenommen, serum 3 grippe_geflogen, moor 3 bruch_geholfen
:flieger
> Ein Mann aus Ohio. Er sagt, er sei wegen eines Apfelbaums gekommen.
-> ende
:kind
> Ein Mädchen von zwölf Jahren. Es fragt, ob das Flugboot noch fliegt.
-> ende
:junge
> Er ist jetzt Lehrer. Er hält eine Zündkerze in der Hand. Sie ist trocken.
-> ende
:kreta
> Eine alte Frau in Schwarz, mit einem Dolmetscher, den sie nicht braucht. Sie legt einen Korb Orangen auf den Tisch der Kammer und geht.
-> ende
:dame
> Die alte Frau von damals. Sie legt Geld auf den Tisch, abgezählt. Es fehlten damals dreißig Pfennig, sagt sie.
-> ende
:schueler
> Er hat zwei Söhne und ein steifes Lächeln. „Sie haben mir 1917 die Karriere ruiniert“, sagt er. „Ich wollte mich bedanken.“
-> ende
:mutter
> Eine Frau, die sehr alt geworden ist. „Er hat mir gesagt, wo mein Sohn liegt“, sagt sie. „Das hat sonst keiner.“
-> ende
:liste
> Ein Herr, den du noch nie gesehen hast. Er sagt, er habe erfahren, dass sein Name einmal in deiner Hand gebrannt hat.
-> ende
:dorf
> Der Bürgermeister, mit einem gefalteten Bettlaken. Seine Frau will es zurück, sagt er, aber erst nach dem Urteil.
-> ende
:segler
> Er lebt in Haifa und bildet Piloten aus. Er sagt, er sei an diesem Tag fünf Stunden oben geblieben, und das habe gereicht bis heute.
-> ende
:kiste
> Er stellt keine Fragen und gibt keinen Namen an. Er hebt eine Kiste hoch, als gehöre er dazu, und zwinkert.
-> ende
:serum
> Ein Arzt aus Lille. Er sagt, das Serum sei damals zu spät gekommen, aber es sei gekommen.
-> ende
:moor
> Ein Greis, der sich als Bruder vorstellt. „Er hat gesagt, einer sei hingelaufen“, sagt er. „1911. Ich wollte das Gesicht sehen.“
` },
{ id: 'saal_schlecht', zeit: '1946..1955', bei: 'bogen', held: 'alle', oft: 2, gew: 3, wenn: 'mob | rammen_erlaubt | landstrasse | freigabe | egon_verraten | willi_gelassen | dorf_akte | lene_operiert | sieg_behalten | versteck_nein | protokoll_schoen | egon_gemeldet', t: `
> Hinten im Raum steht jemand auf. Du weißt sofort, warum.
% baum 9 mob, bild 9 rammen_erlaubt, strasse 9 landstrasse, schuhe 6 freigabe, saal 9 egon_verraten&elsbeth.da, achtzig 9 willi_gelassen&willi.da, foto 9 dorf_akte, lene 9 lene_operiert&lene.da&held!=lene, sieg 3 sieg_behalten&lohmann.da, tuer 9 versteck_nein, bericht 5 protokoll_schoen, saal 9 egon_gemeldet&elsbeth.da, irrtum 0.01
:irrtum
> Er wollte nur gehen. Es dauert eine Weile, bis du weiterschreiben kannst.
-> ende
:baum
> Eine Frau aus dem Dorf mit dem Apfelbaum. Sie sagt nur, dass du auch da warst. Mehr sagt sie nicht, sie war auch da.
-> ende
:bild
> Eine Mutter hält ein Foto hoch. Er hat rosige Ohren.
-> ende
:strasse
> Ein Franzose mit einer Armprothese. Er zeigt auf eine Karte, auf eine Straße, auf eine Stelle an der Straße.
-> ende
:schuhe
> Jemand stellt ein Paar geputzte Schuhe auf den Tisch. Größe 41.
-> ende
:saal
> Elsbeth. Sie legt die Rechnung mit dem Porto vor dich hin. Sie hat sie bezahlt.
-> ende
:achtzig
> Er steht hinten an der Wand und zählt, ohne die Lippen zu bewegen. Bei achtzig setzt er sich.
-> ende
:foto
> Der Beisitzer hat das Bild vor sich. Er fragt, wer der Mann links sei. Du sagst es ihm.
-> ende
:lene
> Lene. Sie sagt nichts, mit den Händen, sodass alle es sehen können.
-> ende
:sieg
> Lohmann, mit Glatze. Er habe da noch etwas aus dem Jahr 1916 zu klären, sagt er, und dann winkt er ab. Es lohne sich nicht mehr.
-> ende
:tuer
> Niemand. Der Stuhl ist frei geblieben, und alle sehen hin.
-> ende
:bericht
> Ein Mann ohne Augenbrauen. Er sei der gewesen, der die Kanone nach deinem Bericht bedient habe.
` },
/* Begegnungen danach */
{ id: 'persil', art: 'fest', zeit: '1946-05..1949', bei: 'bogen', rolle: { bittender: '(tiedge | dietz | maass | lohmann | egon) & da' }, t: `
> $bittender.name steht im Flur, den Hut in beiden Händen. Es gehe nur um ein paar Zeilen. Dass er im Grunde immer dagegen gewesen sei.
{wenn bittender = maass & maass_warnung}bittender: Einmal habe ich Sie angerufen. Ein einziges Mal. Das können Sie doch schreiben.
? Die Zeilen schreiben. {persilschein ~bittender #persilschein, bittender.bez +2, luegen +1}
? Schreiben, was war, nur das. {persilschein ~bittender, wissen +1}
? Die Tür schließen. {persil_nein, bittender.bez -2}
` },
{ id: 'itziar_brief', art: 'folge', zeit: '1946..1952', wenn: 'itziar.lebt', t: `
= brief
~ Ich unterrichte wieder. In der Klasse sind achtzehn. Ein Kind hat gefragt, ob Flieger Namen haben. Ich habe gesagt, ich kenne einen.
~ Itziar Olabarri
? Antworten. {itziar_antwort #brief, itziar_brief #brief, schuld -1}
? Den Brief in die Kiste legen. {itziar_brief #brief}
` },
{ id: 'dora_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.lebt & dora.kennt & dora_draussen', gew: 3, rolle: { reporterin: 'fort: dora' }, t: `
> Sie trägt die Uniform einer britischen Pressekorrespondentin und Männerschuhe. Sie hat kein einziges graues Haar und sagt, das sei gelogen, es sei gefärbt.
reporterin: Was denken Sie da unten?
? „Dass du kommst.“ {dora_wieder ~dora, dora.bez +2, nerven -2}
? „Nichts für die Zeitung.“ {dora_wieder ~dora, dora.bez +1}
` },
{ id: 'dora_daheim', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.da & !dora_draussen & dora.bez >= 1', gew: 2, t: `
> Dora sitzt am Küchentisch und liest deinen Bogen, mit Rotstift, aus Gewohnheit.
dora: Frage 41 ist gelogen. Und Frage 60 glaubt dir keiner, obwohl sie stimmt.
? Lachen. {nerven -2, dora.bez +1}
? Frage 41 ändern. {luegen -1, dora.bez +2}
` },
{ id: 'jonas_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas.lebt & jonas.kennt & (jonas_draussen | jonas.versteckt | jonas.weg = schweden)', gew: 3, rolle: { freund: 'fort: jonas' }, t: `
> Jonas hat noch immer gute Schuhe. [jonas.exil ? Er ist Arzt in Chicago und besucht nur ein Grab. | Er hat die Praxis wieder aufgemacht, ohne Tür, die kommt nächste Woche.]
freund: Du schuldest mir einen Gleiter.
? „Ich habe schon die Bettlaken.“ {jonas_wieder ~jonas, jonas.bez +2, nerven -2}
{wenn judenzaehlung}? Ihm von der Liste erzählen, die du 1916 ausgefüllt hast. {jonas_wieder ~jonas, schuld -1}
? Ihm die Hand geben und sie lange nicht loslassen. {jonas_wieder ~jonas, jonas.bez +1}
` },
{ id: 'jonas_fehlt', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas_deportiert | dora_deportiert | ruth_deportiert', gew: 3, held: 'alle', t: `
= formular
# Suchdienst. Letzte bekannte Anschrift. Letzter bekannter Zug.
> Das Formular hat für den Zug eine eigene Zeile. Man hat an alles gedacht.
? Es ausfüllen. {wissen +1, nerven +1}
? Es ausfüllen und jedes Jahr noch einmal. {nerven +2}
` },
{ id: 'harlow_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'harlow.lebt & harlow.kennt', gew: 2, rolle: { gast: 'harlow' }, t: `
> Ein Brite mit steifem Knie legt einen halben Propeller auf den Tisch.
{wenn wahr.harlow = ja}gast: Ich hatte Ihre Nummer. Die ganze Zeit. Man merkt sich den, der nicht schießt.
{wenn wahr.harlow = nein}gast: Es soll 1916 einen gegeben haben, der nicht geschossen hat. Kannten Sie den?
? „Die Hemmung war echt.“ {harlow_wieder ~harlow, harlow.bez +2, nerven -1}
? Ihm die andere Hälfte zeigen. {harlow_wieder ~harlow, harlow.bez +1}
` },
{ id: 'marcel_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'marcel.lebt & marcel.kennt', gew: 1, t: `
> Marcel Aubry hat eine Werkstatt in Clermont. Er hebt die Motorhaube deines geliehenen Wagens, hört hin und schüttelt den Kopf. [marcel_geschuetzt ? Bezahlen lässt er dich nicht. | Er macht dir einen ordentlichen Preis.]
? Ihm einen Schlüssel reichen. {marcel.bez +1, nerven -1}
? Ihm danken. {marcel.bez +1}
` },
{ id: 'kasulke_danach', zeit: '1946..1955', bei: 'bogen', held: 'alle', wenn: 'kasulke.lebt & kasulke.kennt & (versteck | denunziert)', gew: 1, t: `
> Frau Kasulke bringt dir einen Teller Suppe. [denunziert & wahr.denunziant = kasulke ? Sie stellt ihn ab, bleibt stehen und sagt, sie habe damals etwas geschrieben, und sie habe es richtig geschrieben, mit allen Kommas. | Sie sagt, Schritte habe es bei euch immer viele gegeben, für einen einzigen Menschen.]
? Die Suppe essen. {kasulke.bez +1}
? Den Teller zurückgeben. {kasulke.bez -1}
` },
{ id: 'kind_fragt', art: 'fest', zeit: '1948..1955', bei: 'bogen', wenn: 'kind2.lebt | kind3.lebt | kind1.lebt', rolle: { kind: 'kind & da' }, t: `
> $kind.name hat die Kiste gefunden, die mit den Fotos. Es sind drei Stapel, und auf dem kleinsten liegt ein Zettel in deiner Schrift: „Später“.
kind: Es ist später.
? Sich setzen und vorn anfangen. {kind.bez +2, schuld -1, erzaehlt}
? „Noch nicht.“ {kind.bez -2, luegen +1}
` },
{ id: 'lene_danach', zeit: '1946..1955', bei: 'bogen', wenn: 'lene.da', gew: 1, t: `
> Lene sitzt hinten im Saal und liest dem Vorsitzenden von den Lippen ab, was er dem Beisitzer zuflüstert. In der Pause schreibt sie es dir auf.
~ Er glaubt dir nicht. Aber er mag dich. Rede weniger.
? Weniger reden. {lene.bez +1}
? Trotzdem reden. {lene.bez +1, nerven +1}
` },
{ id: 'erbe_danach', zeit: '1946..1955', bei: 'bogen', held: 'erben', oft: 2, t: `
> In der Kiste liegt [war.erbe_danach >= 2 ? eine Fahrkarte nach Lipezk, oder nach Leipzig, die Tinte ist verlaufen. | ein Messingknopf, ein Flugbuch und ein Brief, der nie abgeschickt wurde.] Du legst es neben den Bogen und schreibst nichts hinein.
? Es behalten. {wissen +1}
? Es beilegen. {ruf_truppe +1}
` },
/* Die letzte Zeile */
{ id: 'bemerkungen', art: 'schluss', zeit: '1945-06..1956', held: 'alle', bei: 'bogen', t: `
= druck
# Bemerkungen.
> Ein weißes Feld, neun Zeilen hoch. [luegen >= 3 ? Alles darüber ist sehr ordentlich. | Alles darüber ist voller Durchstreichungen.]
? „Ich bin gern geflogen.“ {bemerkung}
? „Es hat jedes Mal eine zweite Möglichkeit gegeben.“ {bemerkung}
{wenn schuld >= 1}? „Die Namen stehen auf der Rückseite.“ {bemerkung}
? Das Feld leer lassen. {leer_abgegeben}
` },
] });
})();

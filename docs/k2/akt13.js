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
spr: { n: 'Spruchkammer', zeit: '1946-03..1955', ort: 'Berlin', bei: 'bogen gericht', tuer: 'Nach Hause und den Fragebogen ausfüllen.', ruf: '131 Fragen: Wer waren Sie, was haben Sie getan? Danach urteilt eine Kammer aus Nachbarn.', zuege: 3, t: `
= druck
@ amt +schreibtisch | beamter ml barhaupt | herr 44 weit | du r
# Fragebogen. 131 Fragen. Zutreffendes ist auszufüllen, Unzutreffendes ist zu streichen. Falsche Angaben sind strafbar.
> [held = hannes ? Sechs Seiten, dünnes Papier. Vor dir hat jemand seinen Ellbogen in Tinte gelegt. Du drehst den Bogen um und fängst mit der letzten Frage an. | Der Fragebogen ist auf seinen Namen ausgestellt. Man hat vergessen, dass er tot ist. Du füllst ihn trotzdem aus.]` },
sow: { n: 'Lager im Osten', zeit: '1945-07..1950', ort: 'Workuta', bei: 'haft osten bogen', tuer: 'Sich bei den Russen melden, wie es verlangt wird.', ruf: 'Wegen der Papiere. Es dauert fünf Minuten, steht auf dem Anschlag.', zuege: 2, dann: 'nerven +2', t: `
= maschine
@ schnee | rotarmist r fern | du ml
> Aus den fünf Minuten werden vier Winter. Hinter der Kommandantur stand ein Lastwagen, und hinter dem Lastwagen ein Zug, und der Zug ist drei Wochen lang nach Norden gefahren.
> Holz, wieder Holz. Der Fragebogen hier hat nur eine Frage, und sie wird nachts gestellt, von einem Mann, der sehr müde ist. Er will wissen, wer du warst.` },
engl: { n: 'Bleibt in England', zeit: '1946..1955', ort: 'Kent', bei: 'england bogen', tuer: 'Nach England gehen.', ruf: 'Hopfen, Regen und ein Zimmer über dem Pub. Dort kennt dich niemand, und der Krieg ist gewonnen.', zuege: 2, t: `
= maschine
@ stube +tisch | polizist l tellerhelm froh reicht +brief | du r
> Hopfenernte, ein Zimmer über dem Pub. Der Konstabler bringt den Fragebogen aus Deutschland persönlich vorbei und fragt, ob er helfen kann, er habe Erfahrung mit Formularen.` },
usa: { n: 'Neue Welt', zeit: '1946..1955', ort: 'Dayton, Ohio', bei: 'ausland bogen', tuer: 'Nach Amerika.', ruf: 'Dort nehmen sie Leute aus Deutschland, manche wegen ihres Wissens. Es ist sehr weit weg, und das ist der Vorteil.', zuege: 2, t: `
= maschine
@ strasse | auto 50 88 s130 | ami l schieber | du r
> [motor >= 4 | kunst >= 4 ? Ein Schreibtisch, eine Klimaanlage, eine Baracke voller deutscher Zeichnungen. An deinem Namen auf der Liste steckte eine Büroklammer. Das hieß: brauchbar, nicht weiter fragen. | Eine Tankstelle an der Route 40. [held = lene ? Du spürst jeden Lastwagen in den Sohlen, bevor er um die Kurve kommt. | Du hörst jeden Motor, bevor er um die Kurve kommt.]] Für die Papiere fehlt noch ein Fragebogen.` },
sued46: { n: 'Südamerika', zeit: '1946-06..1955', ort: 'Córdoba, Argentinien', bei: 'ausland bogen', tuer: 'Über Genua nach Argentinien.', ruf: 'Falscher Pass, echtes Schiff. Auf dem Deck stehen lauter Leute, die nicht sagen, wovor sie fortgehen.', zuege: 2, dann: 'schuld +1', t: `
= maschine
@ fabrik | herr l froh barhaupt | herr ml | du r
> Im Flugzeugwerk von Córdoba sprechen alle Deutsch, und am Sonntag gibt es Kuchen. An der Wand der Kantine ist ein hellerer Fleck, wo zwei Wochen lang Hitlers Bild hing. Im Konsulat liegt ein Fragebogen, falls du je zurückwillst.` },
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
> [niemand ? Der Bogen kommt mit dem Vermerk „unbekannt verzogen“ zurück. Eine Angestellte im Amt nimmt ihn mit nach Hause. Sie hat eine Kiste mit deinen Papieren gefunden und fängt vorn an. | [held = hannes ? Du sitzt im Garten und hörst Flugzeuge. Die Fragen liest dir jemand vor, der sie zum ersten Mal hört. | Der Friedhof ist klein. Du hast den Bogen auf den Knien und fragst den Stein, was du schreiben sollst.]]` },
},
szenen: [
/* Fragen aus dem Leben */
{ id: 'bogen_datum', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'luege_datum', t: `
= druck
@ flugplatz flach | taube 60 60 s120 boden steht | hannes 20 weit
# Name, Geburtsdatum.
? 14. Februar 1898. -> ende
? 14. Februar 1896, wie im Soldbuch. -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('luege_datum')}` },
{ id: 'bogen_partei', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'parteibuch', t: `
= druck
@ buero flach +schreibtisch | herr 34 nah froh barhaupt
# Waren Sie Mitglied der NSDAP? Seit wann?
? Ja. Seit April 1933. -> ende
? Nein. -> luege
? „Nominell.“ -> leer
${LUEGE('parteibuch')}` },
{ id: 'bogen_partei_nein', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'kein_parteibuch', t: `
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
{ id: 'bogen_dorf', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'dorf', t: `
= druck
@ dorf brand flach
# Zugehörigkeit zu Freikorps und Wehrverbänden. Besondere Vorkommnisse.
? Das Dorf nennen. {schuld -1} -> ende
? „Keine.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('dorf')}` },
{ id: 'bogen_poplar', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'poplar', t: `
= druck
@ ruinen flach
# Haben Sie an Angriffen auf nichtmilitärische Ziele teilgenommen? Wann und wo?
? Poplar, 13. Juni 1917. Eine Schule. {schuld -1} -> ende
? „Nein.“ -> luege
? „Das ist fast dreißig Jahre her.“ -> leer
${LUEGE('poplar')}` },
{ id: 'bogen_guernica', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'guernica | guernica_frueh', t: `
= druck
@ ruinen brand flach
# Auslandseinsätze vor 1939.
? Spanien, 1937. Guernica. {schuld -1} -> ende
? „Als Tourist.“ -> luege
? Die Zeile frei lassen. -> leer
${LUEGE('guernica')}` },
{ id: 'bogen_coventry', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'coventry | rotterdam | warschau', t: `
= druck
@ luft nacht flach | glut 50 92 s110 | he111 30 28 s90 g-24 | he111 66 46 s130 g-24
# Einheiten, Einsatzorte, Dauer.
? Alle Städte aufschreiben, der Reihe nach. {schuld -1} -> ende
? Nur die Flugplätze aufschreiben. {luegen +1} -> ende
? „Siehe Bordbuch.“ -> leer
:leer
> Das Bordbuch hat [coventry.beleg | rotterdam.beleg ? die Kammer. Man hat es vor dir gelesen. | niemand mehr.]
` },
{ id: 'bogen_wissen', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'babyn_jar | babyn_jar_weg | kreta_dorf | columbia_gesehen | november_gesehen', t: `
= druck
@ gericht flach | richter 36 nah | beamter 66 weit barhaupt
# Hatten Sie Kenntnis von Verbrechen?
{wenn babyn_jar}? Die Schlucht bei Kiew, 29. September 1941. Ich bin darübergeflogen. {schuld -1} -> wahr
{wenn babyn_jar_weg}? Ich bin nach Osten abgebogen, damit ich keine habe. {schuld -1} -> wahr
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
{ id: 'bogen_widerstand', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'arm_unten | gewarnt43 | juli20 | verstecktes_leben | koffer | rosenstrasse | rammen_verhindert | babyn_jar_gemeldet', t: `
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
{ id: 'bogen_siege', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'siege >= 1', t: `
= druck
@ luft flach | brite 60 48 s140 g30 r24 | rauch 60 40 s60
# Auszeichnungen. Anzahl der bestätigten Luftsiege.
> Man reicht dir die alte Liste, die Rückseite nach oben. Dort hat ein britischer Schreiber angefangen, hinter jede Zahl einen Namen zu setzen. [harlow_tot ? Hinter der einen steht: Harlow, E., 20. | Hinter den meisten steht nur: vermisst.]
?? Was trägst du in das Feld ein?
? Die Namen, so weit du sie weißt. {schuld -1, nerven +1}
? Nur die Zahl. {}
{wenn sieg_verschenkt}? Die Zahl, und dahinter „weniger einen“. {}
` },
{ id: 'bogen_versteck', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'versteck_nein | november_gesehen | ruth_blieb', t: `
= druck
@ treppe nacht flach | fremder 40 weit hinten
# Haben Sie Verfolgten Hilfe verweigert?
> Diese Frage steht nicht auf dem Bogen. Du hast sie dazugeschrieben, unten, mit Bleistift.
?? Niemand hat sie dir gestellt. Was machst du mit ihr?
? Sie beantworten. {schuld -1}
? Sie wieder ausradieren. {luegen +1}
` },
{ id: 'bogen_p175', art: 'fest', zeit: '1946-03..1949', bei: 'gericht', wenn: 'p175 | viktor_haft', t: `
= druck
@ gericht flach | richter 34 | herr 58 muede anzug barhaupt
# Vorstrafen. Auch solche, die Sie für erledigt halten.
> Der Paragraf 175 gilt noch, in der Fassung von 1935. Viktor hat dafür im Gefängnis und im Lager gesessen und will entschädigt werden. Du bist sein Zeuge. Der Vorsitzende sagt, das sei keine politische Sache. Viktor bekommt keinen Pfennig, weil er rechtmäßig verurteilt worden sei.
?? Der Vorsitzende fragt, ob du noch etwas sagen möchtest. Was tust du?
? „Dann verurteilen Sie mich mit.“ {ruf_truppe +1, nerven +1}
? Schweigen. {schuld +1, luegen +1}
` },
{ id: 'bogen_vorstrafe', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'schmuggel', t: `
= druck
@ halle nacht flach | kiste 44 92 s110 | kiste 62 92 s90
# Gerichtliche Verfahren. Vorstrafen.
? 1921, eine Ladung „Nähmaschinen“. {} -> ende
? „Keine.“ -> luege
${LUEGE('schmuggel').replace(/:leer[^]*$/, '')}` },
{ id: 'bogen_wahl', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'wahlflug | himmelswort', t: `
= druck
@ flugplatz flach | menge 40 99 s130 vorn | ju52 60 34 s110 g-24
# Haben Sie die NSDAP oder ihre Kandidaten unterstützt, durch Arbeit, Geld oder Sachleistung?
> [motorschaden ? Vier Wochen Miete, zwanzig Städte, ein Kartoffelacker. | [wahlflug ? Vier Wochen Miete, zwanzig Städte, bar im Voraus. | Ein Name aus Rauch, vier Kilometer lang.]]
?? Gemeint ist das Jahr 1932. Was schreibst du?
? Den Betrag, auf die Mark genau. {schuld -1} -> ende
? „Nur beruflich.“ {luegen +1} -> ende
{wenn motorschaden}? Dass du mit Absicht auf dem Kartoffelacker gelandet bist. -> acker
:acker
> Zum ersten Mal lacht jemand in diesem Raum. Dann fragt der Beisitzer, ob es dafür Zeugen gebe, und du denkst an die Kühe.
` },
{ id: 'bogen_ahnen', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'ahnen_gefaelscht | ahnen_luecke', t: `
= druck
@ amt flach +schreibtisch | beamter 40 barhaupt
# Haben Sie jemals falsche Angaben über Ihre Abstammung gemacht?
> [ahnen_gefaelscht ? Im Ahnenpass steht ein Gutsherr, den es nie gab. | Im Ahnenpass steht ein Strich.] [wahr.grossvater = musiker & grossvater_brief ? [held = hannes ? In deiner Brieftasche steckt der Umschlag deiner Mutter. | In der Blechdose liegt noch Mathildes Umschlag.] | ]
?? Heute würde dir der Strich helfen. Was schreibst du?
? „Einmal. Es hat funktioniert.“ {} -> ende
{wenn wahr.grossvater = musiker & grossvater_brief}? Den Namen deines Großvaters: Samuel. {schuld -1} -> samuel
? Nichts. Du lässt die Frage aus. {luegen +1} -> ende
:samuel
> Es ist das erste Mal, dass ihn jemand in ein Formular schreibt. Der Vorsitzende fragt, wie man das buchstabiert.
` },
{ id: 'bogen_lipezk', art: 'fest', zeit: '1946-03..1949', bei: 'bogen', held: 'alle', wenn: 'falscher_name', t: `
= druck
@ wald birken flach | doppel 56 74 s110 boden steht
# Haben Sie jemals einen anderen Namen geführt? Wo, und zu welchem Zweck?
? Lipezk, 1925. Den Namen hinschreiben. {} -> ende
? „Nein.“ -> luege
${LUEGE('falscher_name').replace(/:leer[^]*$/, '')}` },
{ id: 'saal_gut', zeit: '1946..1955', bei: 'bogen', held: 'alle', gew: 3, wenn: 'beutefallschirm | ostsee_gerettet | rammen_verhindert | kreta_gewarnt | november_geholfen | freigabe_nein | mutter_gesagt | liste_verbrannt | weisse_fahne | schueler_verteidigt | hat_mitgenommen | grippe_geflogen | bruch_geholfen | nl_wasser & wahr.arthur = ja | (nl_bein | nl_beinab) & elsbeth.da & held != elsbeth & ehe != elsbeth & !egon_verraten & !egon_gemeldet', t: `
@ gericht | herr 24 weit sitzt hinten barhaupt | frau 36 weit sitzt hinten | du r nah
> Hinten im Raum steht jemand auf und wartet, bis es still ist.
% flieger 9 beutefallschirm, kind 9 ostsee_gerettet, junge 9 rammen_verhindert, kreta 9 kreta_gewarnt, dame 9 november_geholfen, schueler 6 freigabe_nein, mutter 6 mutter_gesagt, liste 9 liste_verbrannt, dorf 9 weisse_fahne, segler 6 schueler_verteidigt, kiste 6 hat_mitgenommen, serum 3 grippe_geflogen, moor 3 bruch_geholfen, flasche 9 nl_wasser&wahr.arthur=ja, bein 9 (nl_bein|nl_beinab)&elsbeth.da&held!=elsbeth&ehe!=elsbeth&!egon_verraten&!egon_gemeldet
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
{ id: 'saal_schlecht', zeit: '1946..1955', bei: 'bogen', held: 'alle', gew: 3, wenn: 'mob | rammen_erlaubt | landstrasse | freigabe | egon_verraten | willi_gelassen | dorf_akte | lene_operiert | sieg_behalten | versteck_nein | protokoll_schoen | egon_gemeldet | nl_wehrlos | nl_egonweg & elsbeth.da & held != elsbeth & ehe != elsbeth & egon.bez < 1', t: `
@ gericht | herr 24 weit sitzt hinten barhaupt | frau 36 weit sitzt hinten | du r nah angst
> Hinten im Raum steht jemand auf. Du weißt sofort, warum.
% baum 9 mob, bild 9 rammen_erlaubt, strasse 9 landstrasse, schuhe 6 freigabe, saal 9 egon_verraten&elsbeth.da, achtzig 9 willi_gelassen&willi.da, foto 9 dorf_akte, lene 9 lene_operiert&lene.da&held!=lene, sieg 3 sieg_behalten&lohmann.da, tuer 9 versteck_nein, bericht 5 protokoll_schoen, saal 9 egon_gemeldet&elsbeth.da, haende 9 nl_wehrlos, handschuh 9 nl_egonweg&elsbeth.da&held!=elsbeth&ehe!=elsbeth&egon.bez<1, irrtum 0.01
:irrtum
@ gericht | herr l homburg | du r
> Er wollte nur gehen. Es dauert eine Weile, bis du weiterschreiben kannst.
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
{ id: 'persil', art: 'fest', zeit: '1946-05..1949', bei: 'bogen', rolle: { bittender: '(tiedge | dietz | maass | lohmann | egon) & da' }, t: `
@ treppe | bittender ml mantel barhaupt | du r
> $bittender.name steht im Flur, den Hut in beiden Händen. 
bittender: Nur ein paar Zeilen für die Kammer. Dass ich im Grunde immer dagegen war.
{wenn bittender = maass & maass_warnung}bittender: Einmal habe ich Sie angerufen. Ein einziges Mal. Das können Sie doch schreiben.
?? Mit deiner Unterschrift wäre die Sache erledigt. Was tust du?
? Du schreibst, was gewünscht wird. {persilschein ~bittender #persilschein, bittender.bez +2, luegen +1}
? Du schreibst, was war, nur das. {persilschein ~bittender, wissen +1}
? Du schließt die Tür. {persil_nein, bittender.bez -2}
` },
{ id: 'itziar_brief', art: 'folge', zeit: '1946..1952', wenn: 'itziar.lebt', t: `
= brief
@ klasse | itziar l +brief | kind mr | kind r
~ Sie erinnern sich vielleicht an das Lazarett bei Bilbao. Ich unterrichte wieder. In der Klasse sind achtzehn. Ein Kind hat gefragt, ob Flieger Namen haben. Ich habe gesagt, ich kenne einen.
~ Itziar Olabarri
?? Schreibst du der Lehrerin aus Guernica zurück?
? Ja. {itziar_antwort #brief, itziar_brief #brief, schuld -1}
? Nein. Der Brief kommt in die Kiste zu den anderen. {itziar_brief #brief}
` },
{ id: 'dora_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.lebt & dora.kennt & dora_draussen', gew: 3, rolle: { reporterin: 'fort: dora' }, t: `
@ ruinen | reporterin l nah froh | du r
> Sie trägt die Uniform einer britischen Pressekorrespondentin und Männerschuhe. Sie hat kein einziges graues Haar und sagt, das sei gelogen, es sei gefärbt.
reporterin: Was denken Sie da unten?
? „Dass du kommst.“ {dora_wieder ~dora, dora.bez +2, nerven -2}
? „Nichts für die Zeitung.“ {dora_wieder ~dora, dora.bez +1}
` },
{ id: 'dora_daheim', zeit: '1946..1955', bei: 'bogen', wenn: 'dora.da & !dora_draussen & dora.bez >= 1', gew: 2, t: `
@ kueche +tisch | dora l +brief | du r
> Dora sitzt am Küchentisch und liest deinen Bogen, mit Rotstift, aus Gewohnheit.
dora: Frage 41 ist gelogen. Und Frage 60 glaubt dir keiner, obwohl sie stimmt.
?? Sie hält dir den Rotstift hin. Was tust du?
? Lachen und alles so lassen. {nerven -2, dora.bez +1}
? Frage 41 ändern, sodass sie stimmt. {luegen -1, dora.bez +2}
` },
{ id: 'jonas_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas.lebt & jonas.kennt & (jonas_draussen | jonas.versteckt | jonas.weg = schweden)', gew: 3, rolle: { freund: 'fort: jonas' }, t: `
@ strasse | freund l froh | du r
> Jonas hat noch immer gute Schuhe. [jonas.exil ? Er ist Arzt in Chicago und besucht nur ein Grab. | Er hat die Praxis wieder aufgemacht, ohne Tür, die kommt nächste Woche.]
freund: Du schuldest mir einen Gleiter.
?? Er lacht, und du weißt nicht, ob du darfst. Was antwortest du?
? „Ich habe schon die Bettlaken.“ {jonas_wieder ~jonas, jonas.bez +2, nerven -2}
{wenn judenzaehlung}? Du erzählst ihm von der Liste, die du 1916 ausgefüllt hast. {jonas_wieder ~jonas, schuld -1}
? Nichts. Du gibst ihm die Hand und lässt sie lange nicht los. {jonas_wieder ~jonas, jonas.bez +1}
` },
{ id: 'jonas_fehlt', zeit: '1946..1955', bei: 'bogen', wenn: 'jonas_deportiert | dora_deportiert | ruth_deportiert', gew: 3, held: 'alle', t: `
= formular
@ amt +schreibtisch | du ml nah traurig
# Suchdienst. Letzte bekannte Anschrift. Letzter bekannter Zug.
> Du suchst [jonas_deportiert ? Jonas | [dora_deportiert ? Dora | Ruth]]. Das Formular hat für den Zug eine eigene Zeile, so viele suchen jemanden, der mit einem Zug fortgebracht wurde.
?? Niemand im Amt spricht aus, was alle wissen. Was tust du?
? Das Formular ausfüllen und abgeben. {wissen +1, nerven +1}
? Es ausfüllen, und von da an jedes Jahr wieder. {nerven +2}
` },
{ id: 'harlow_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'harlow.lebt & harlow.kennt', gew: 2, rolle: { gast: 'harlow' }, t: `
@ stube +tisch | gast l +propeller | du r
> Ein Brite mit steifem Knie legt einen halben Propeller auf den Tisch.
{wenn wahr.harlow = ja}gast: Ich hatte Ihre Nummer. Die ganze Zeit. Man merkt sich den, der nicht schießt, als man wehrlos ist.
{wenn wahr.harlow = nein}gast: Es soll 1916 einen gegeben haben, der nicht geschossen hat. Kannten Sie den?
? „Die Hemmung war echt.“ {harlow_wieder ~harlow, harlow.bez +2, nerven -1}
? Ihm die andere Hälfte zeigen. {harlow_wieder ~harlow, harlow.bez +1}
` },
{ id: 'marcel_wieder', zeit: '1946..1955', bei: 'bogen', wenn: 'marcel.lebt & marcel.kennt', gew: 1, t: `
@ werkstatt +werkbank | motor 56 78 s100 | marcel l | du r
> Marcel Aubry hat eine Werkstatt in Clermont. Er hebt die Motorhaube deines geliehenen Wagens, hört hin und schüttelt den Kopf. [marcel_geschuetzt ? Bezahlen lässt er dich nicht. | Er macht dir einen ordentlichen Preis.]
?? Er hat dich erkannt, bevor du deinen Namen gesagt hast. Was tust du?
? Die Jacke ausziehen und ihm den richtigen Schlüssel reichen. {marcel.bez +1, nerven -1}
? Ihm danken. {marcel.bez +1}
` },
{ id: 'kasulke_danach', zeit: '1946..1955', bei: 'bogen', held: 'alle', wenn: 'kasulke.lebt & kasulke.kennt & (versteck | denunziert)', gew: 1, t: `
@ treppe | kasulke l reicht | du r
> Frau Kasulke bringt dir einen Teller Suppe. [denunziert & wahr.denunziant = kasulke ? Sie stellt ihn ab, bleibt stehen und sagt, sie habe damals etwas geschrieben, und sie habe es richtig geschrieben, mit allen Kommas. | Sie sagt, Schritte habe es bei euch immer viele gegeben, für einen einzigen Menschen.]
?? Sie wartet, ob du den Löffel nimmst. Was tust du?
? Die Suppe essen. {kasulke.bez +1}
? Ihr den Teller zurückgeben. {kasulke.bez -1}
` },
{ id: 'kind_fragt', art: 'fest', zeit: '1948..1955', bei: 'bogen', wenn: 'kind2.lebt | kind3.lebt | kind1.lebt', rolle: { kind: 'kind & da' }, t: `
@ stube +tisch | kind l +brief | du r
> $kind.name hat die Kiste gefunden, die mit den Fotos. Es sind drei Stapel, und auf dem kleinsten liegt ein Zettel in deiner Schrift: „Später“.
kind: Es ist später.
?? Was sagst du?
? „Setz dich.“ Und du fängst ganz vorn an. {kind.bez +2, schuld -1, erzaehlt}
? „Noch nicht.“ {kind.bez -2, luegen +1}
` },
{ id: 'lene_danach', zeit: '1946..1955', bei: 'bogen', wenn: 'lene.da', gew: 1, t: `
@ gericht | lene ml nah | richter 58 weit | du r
> Lene sitzt hinten im Saal und liest dem Vorsitzenden von den Lippen ab, was er dem Beisitzer zuflüstert. In der Pause schreibt sie es dir auf.
~ Er glaubt dir nicht. Aber er mag dich. Rede weniger.
?? Gleich geht es weiter. Hältst du dich daran?
? Ja. Du redest weniger. {lene.bez +1}
? Nein. Du willst, dass er dir glaubt. {lene.bez +1, nerven +1}
` },
{ id: 'erbe_danach', zeit: '1946..1955', bei: 'bogen', held: 'erben', oft: 2, t: `
@ stube | koffer 40 92 s140 | du r +brief
> In der Kiste liegt [war.erbe_danach >= 2 ? eine Fahrkarte nach Lipezk, oder nach Leipzig, die Tinte ist verlaufen. | ein Messingknopf, ein Flugbuch und ein Brief, der nie abgeschickt wurde.] Du legst es neben den Bogen und schreibst nichts hinein.
?? Es gehört in die Akte, oder es gehört dir. Was tust du?
? Du behältst es und sagst niemandem davon. {wissen +1}
? Du legst es bei, ohne Erklärung. {ruf_truppe +1}
` },
/* Die letzte Zeile */
{ id: 'bemerkungen', art: 'schluss', zeit: '1945-06..1956', held: 'alle', bei: 'bogen', t: `
= druck
@ amt abend +schreibtisch | du ml nah
# Bemerkungen.
> Ein weißes Feld, neun Zeilen hoch. [luegen >= 3 ? Alles darüber ist sehr ordentlich. | Alles darüber ist voller Durchstreichungen.]
?? Es ist die letzte Frage. Was schreibst du hinein?
? „Ich bin gern geflogen.“ {bemerkung}
? „Es hat jedes Mal eine zweite Möglichkeit gegeben.“ {bemerkung}
{wenn schuld >= 1}? „Die Namen stehen auf der Rückseite.“ {bemerkung}
? Das Feld leer lassen. {leer_abgegeben}
` },
] });
})();

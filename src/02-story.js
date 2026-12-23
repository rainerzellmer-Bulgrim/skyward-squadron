/* ===== DREHBUCH: Manga-Szenen mit Entscheidungen =====
   Schreibweise (eine Anweisung pro Zeile):
   = LAYOUT [dunkel]        neue Seite. Layouts: 1, 2, 3, 2v, 1-2, 2-1, 4, s2, s3, w3, 1-3
   [bild optionen]          neues Panel. Figur (ren, koji, otaka, hirano, akane, shimura, sho, fumi, mitsu, arai, hayase, morita, tom, natsume, iwase, kuri, kuze, toda, shiina, kiyo, kenta) mit Bild (nah, augen, halb, profil, rücken, cockpit),
                            Ausdruck (ruhig, ernst, zorn, trauer, schreck, lacht, lächelt, müde, kalt, weint), Seite (links, rechts),
                            Extras (schatten, haube, brille, fokus, linien, regen, silh) und Hintergrund (siehe BG in 06-manga.js).
                            ~klang spielt beim Erscheinen einen Klang aus MX (04-audio.js), z. B. ~siren; der Hintergrund bestimmt die Geräuschkulisse (AMB in 09-ton.js).
                            Flugzeuge: zero, val, betty, f4u, f4f, p38, b25, f6f, tbf, sb2c, zero52, tenzan, suisei, f6n, b29, raiden, f4ud, gekko, shidenkai, shiragiku, weiss mit Haltung (steigt, kurve, oben, front, nah) und formation, brennt, abend, nacht.
                            Brief: [brief #farbe] (Farbe des gemalten Himmels), Text mit > wird dann als Handschrift gesetzt.
   > Text                   Erzählkasten          ! LAUT / !! LAUT    Lautmalerei (rot mit !!)
   name: Text               Sprechblase           name (funk|denkt|ruft): Text
   ? Antwort -> marke {werte}   Entscheidung (aufeinanderfolgende ?-Zeilen gehören zusammen)
   :marke   -> marke   {koji+1, set code, set x=wert}   {if bedingung} vor jeder Zeile
   @mission id   @scene id   @ende id
   @ende: Schlussseite aus ENDEN (06-manga.js); mit next geht die Geschichte nach dem Tippen weiter.
   Bilder ab Mission 19: leerebucht (abend), kochtopf, namensheft (voll), propeller, notwerft, sumidaneu (voll); Figuren im Epilog: renalt, akanealt, tomalt, mitsualt
   Werte: ruf, herz, pflicht, koji, akane, otaka. Missionsausgang: m1=win|lose|down. */
const SCENES={
prolog:`
= 1 dunkel
[schwarz]
> 茜空 · Akanezora. Der abendrote Himmel.
> Die Ereignisse dieser Geschichte sind historisch. Ren, Akane, Kōji und die anderen sind erfunden.
= 3
[sumida]
> Tokio, Fukagawa. Herbst 1942. Am Kanal trocknen die Stoffbahnen der Färberei Seto.
[akane nah lächelt rechts abend]
akane: Siehst du? Wenn Vater färbt, wird sogar das Wasser rot.
[ren nah ruhig links abend]
ren: Bei uns riecht es nur nach Teer und nassem Holz.
= 2-1
[akane halb ernst]
akane: Du gehst morgen.
[ren halb ernst links]
ren: Zur Marine. Jagdflieger. Ich habe es dir gesagt.
[ren profil abend links]
akane: Dann schreib mir, welche Farbe der Himmel dort hat.
akane: Ich male dir unseren in jede Ecke. Damit du nicht vergisst, wie er aussieht.
= 1
[zero steigt abend]
!! ゴォォォ
> Ein halbes Jahr später fliegt Ren im Südpazifik. Japan verliert dort seit Monaten Schiffe, Flugzeuge und Männer. Die Zeitungen zu Hause schreiben von Siegen.
@scene m1_vor
`,
m1_vor:`
= s3
[rabaul]
> Rabaul, Neubritannien. 7. April 1943, kurz vor Sonnenaufgang. Über dem Hafen raucht der Vulkan.
[hirano halb lacht rechts]
hirano: Na, Takigawa. Schon gesehen?
[reiher]
> Auf dem Seitenleitwerk: ein weißer Reiher, frisch gemalt.
= 3
[hirano nah lächelt]
hirano: Hab ihn heute Nacht gemalt. Bei Taschenlampenlicht. Die Mücken haben mitgeholfen.
[ren nah ruhig]
ren: Er sieht aus, als wollte er wegfliegen.
[hirano nah ernst]
hirano: Soll er auch. Mit dir drin. Und dann bringst du ihn mir heil zurück.
= 2-1
[koji halb lacht flugfeld]
koji: Post aus Tokio! Und wer hat einen Brief mit rotem Himmel in der Ecke?
[ren nah schreck]
ren (denkt): Akane.
[koji nah lacht fokus]
koji: Lass mich lesen. Einer von uns muss ja lernen, wie Liebesbriefe gehen.
? Gib ihm den Brief. -> lies {koji+1, set kojiliest}
? Steck den Brief ein. -> nicht {akane+1}
:lies
= 2
[koji halb lächelt]
koji: „… über dem Sumida war der Himmel so rot, dass die Kinder ans Fenster gelaufen sind …“
koji: Eine Lehrerin. Sie schreibt schöner als unser Kommandeur.
[koji augen ernst]
koji (denkt): Seto Akane. Fukagawa.
-> brief
:nicht
= 2
[ren halb ernst]
ren: Der gehört mir.
[koji nah lacht]
koji: Schon gut. Ich will nur wissen, ob sie eine Schwester hat.
:brief
= 1
[brief #7c2a20]
> Lieber Ren, über dem Sumida war der Himmel gestern so rot, dass die Kinder mitten im Rechnen ans Fenster gelaufen sind. Ich habe sie gelassen.
> Pass auf dich auf. Und schreib mir, welche Farbe der Himmel bei dir hat.
> Deine Akane
= 3
[büro]
> Gefechtsstand. Kapitän Ōtaka vor der Karte.
[otaka nah ernst]
otaka: Operation I-Gō. Siebenundsechzig Sturzkampfbomber gegen die Schiffe vor Guadalcanal. Wir bringen sie hin.
[otaka nah kalt schatten]
otaka: Jede Wildcat, die durchkommt, kostet zwei Männer. Merken Sie sich das.
= 2
[koji nah lacht]
koji: Wir bleiben über ihnen. Wie in der Fliegerschule.
[otaka nah ernst]
otaka: Ihre Kanonen haben sechzig Schuss pro Seite. Sparen Sie sie für die Maschinen, die Sie treffen müssen.
@mission m1
`,
m1_nach:`
{if m1=win} -> sieg
= 3
[flugfeld dämmerung]
{if m1=down} > Ren springt über dem Meer ab. Ein Zerstörer fischt ihn am Nachmittag auf, die Lippen von Salz und Sonne aufgesprungen.
{if m1=down} > Zwei Tage später ist er wieder in Rabaul. Von achtzehn Bombern der Gruppe sind elf zurückgekommen.
{if m1!=down} > Rabaul, am Abend. Von achtzehn Bombern der Gruppe sind elf zurückgekommen.
[otaka nah zorn fokus]
otaka (ruft): Takigawa! Wie viele?
[ren nah ernst schatten]
ren (denkt): Sieben. Ich habe sie gezählt.
= 2
[otaka halb zorn]
otaka: Ich habe gefragt, wie viele Bomber Ihre Rotte verloren hat!
[ren augen ernst]
? „Meine Schuld, Herr Kapitän.“ -> schuld {pflicht+1, otaka+1}
? „Wir waren zu wenige.“ -> wenige {herz+1, otaka-1}
:schuld
= 2
[ren nah ernst]
ren: Meine Schuld, Herr Kapitän. Ich war zu langsam.
[koji nah ernst]
koji: Bei allem Respekt. Takigawa hat zwei Wildcats von den Bombern geholt. Ich habe es gesehen.
{koji+1}
-> abend
:wenige
= 3
[ren nah zorn]
ren: Wir waren zu wenige, Herr Kapitän. Auf jeden Bomber kamen drei Wildcats.
[otaka nah kalt schatten]
otaka: Ein Offizier zählt keine Gegner. Er zählt seine Toten.
[koji nah ernst]
koji: Er hat recht, Herr Kapitän. Wir hätten doppelt so viele sein müssen.
{koji+1}
-> abend
:sieg
= 3
[flugfeld dämmerung]
{if m1_heim=6} > Rabaul, am Abend. Sechs Bomber sind hinausgeflogen, sechs stehen am Rand der Bahn. Die Mechaniker gehen von einem zum anderen und fassen sie an.
{if m1_heim!=6} > Rabaul, am Abend. Sechs Bomber sind hinausgeflogen. Am Rand der Bahn stehen Mechaniker und schauen nach Süden, auch als längst keiner mehr kommt.
[otaka nah ruhig]
otaka: Der Tanker ist verloren, sagt die Aufklärung. Gut geflogen, Takigawa. Sakaki.
{otaka+1}
[ren nah ernst schatten]
ren (denkt): Er sagt Tanker. Er sagt nicht, wer drin war.
= 2
[koji halb lacht flugfeld]
koji: Wie eine Fackel, Ren! Die ganze Bucht!
[ren halb ernst]
ren: Da schwammen welche, Kōji. Mitten darin.
= 1
[koji nah müde]
koji: Ich weiß. Ich habe es auch gesehen. Was glaubst du, warum ich so laut rede?
:abend
{if m1_n1} = 2
{if m1_n1} [flugfeld dämmerung]
{if m1_n1} > Spät am Abend steht ein Bomberpilot vor der Baracke, den Arm in einer Schlinge. Leutnant Mori, Bomber drei.
{if m1_n1} [mori halb müde]
{if m1_n1} mori: Abe lebt. Er flucht schon wieder mit den Sanitätern.
{if m1_n1} > Er verbeugt sich, stellt eine Flasche Sake auf die Stufe und geht.
= 2-1
[baracke]
> Im Radio meldet Tokio zwölf versenkte Schiffe.
[ren nah müde]
ren (denkt): Im Radio gewinnen wir jeden Tag. Ich zähle die Stimmen.
[ren rücken baracke]
> Ren schreibt an Akane. Die Zensur liest mit.
? Schreib ihr die Wahrheit. -> wahr {akane+1, herz+1, set briefwahr}
? Schreib ihr vom Abendhimmel. -> schoen
:wahr
= 1
[brief]
> Akane, heute sind Bomber nicht zurückgekommen. Im Radio hieß es: zwölf Schiffe. Ich habe zwei brennen sehen.
> Ich weiß nicht, warum ich dir das schreibe. Vielleicht, damit es einer weiß, der nicht hier ist.
@scene m2_vor
:schoen
= 1
[brief]
> Akane, der Himmel über Rabaul wird kurz vor der Dunkelheit grün. Ich wusste nicht, dass ein Himmel grün werden kann.
> Mal mir deinen roten dagegen.
@scene m2_vor
`,
m2_vor:`
= 3
[rabaul dämmerung]
> Rabaul, 17. April 1943, abends.
[otaka nah ernst]
otaka: Der Oberbefehlshaber besucht morgen die Frontbasen. Sechs Maschinen der 204. Gruppe begleiten ihn.
[otaka nah kalt]
otaka: Sie beide fliegen hoch darüber. Sie sieht keiner. Sie sehen alles.
= 2
[koji nah lacht]
koji: Sechs Zeros für den wichtigsten Mann der Flotte, und dann noch wir. Was soll da passieren?
[ren nah ernst]
ren: Wann starten sie?
= 1-2
[otaka nah schatten kalt]
otaka: Um sechs. Er ist pünktlich. Er ist immer pünktlich.
[hirano nah ernst]
hirano: Der Motor läuft rund. Ich hab die halbe Nacht nichts anderes gehört.
[ren augen ernst]
ren (denkt): Immer pünktlich. Das weiß jeder, der ihn kennt.
@mission m2
`,
m2_nach:`
= 1
[rauch]
{if m2=down} > Ren springt über dem Dschungel ab. Eine Armeepatrouille findet ihn zwei Tage später.
> Über dem Dschungel bei Buin steht eine Rauchsäule. Vor der Küste treibt ein Flügel im Wasser.
= 2
[koji halb müde flugfeld]
koji: Drei haben sie am Riff herausgezogen. Drei aus zwei Maschinen.
{if m2_wrack} koji: Am Strand fragen sie, wer da oben gekreist ist. Ich habe gesagt: keine Ahnung. Wir waren ja nicht da.
[ren nah ernst schatten]
{if m2_warn} ren (denkt): Ich habe geschossen, bevor sie kamen. Die Sechs haben sich umgedreht. Es hat nichts geändert.
{if !m2_warn} ren (denkt): Neun Sekunden. So lange habe ich hingesehen, bevor ich es geglaubt habe.
= 3
[büro]
> Rabaul. Ein Offizier vom Flottenstab ist aus Truk gekommen.
[shimura nah kalt]
shimura: Korvettenkapitän Shimura. Sie waren über den Maschinen. Was haben Sie gesehen?
[ren nah ernst schatten]
ren (denkt): Sie kamen aus dem Dunst. Genau dort. Genau in der Minute.
= 2
[shimura nah kalt]
shimura: Ich brauche einen Bericht. Keinen Roman.
[ren augen ernst]
? „Wir haben versagt. Ich trage die Verantwortung.“ -> schuld {pflicht+2, otaka+1}
? „Sie haben auf uns gewartet. Unser Funkschlüssel ist gebrochen.“ -> code {herz+1, otaka-1, set code}
? Schweigen. Kōji reden lassen. -> still {set kojiluege, koji-1}
:schuld
= 2
[ren nah ernst]
ren: Wir haben versagt. Ich trage die Verantwortung.
[shimura nah kalt]
shimura: Das wird man sich merken, Oberleutnant.
-> ende
:code
= 3
[ren nah zorn]
ren: Sie haben auf uns gewartet. Sie kannten die Minute. Unser Funkschlüssel ist gebrochen.
[shimura nah zorn]
shimura: Unsinn. Unsere Schlüssel sind sicher. Wer so etwas sagt, sucht eine Ausrede.
[otaka nah ernst schatten]
otaka (denkt): …
-> ende
:still
= 3
[koji nah ernst]
koji: Die Begleitjäger der 204. flogen zu tief, Herr Korvettenkapitän. Wir hatten keine Chance, rechtzeitig unten zu sein.
[ren nah schreck]
ren (denkt): Das ist nicht wahr, Kōji.
[shimura nah ruhig]
shimura: Das deckt sich mit anderen Aussagen.
:ende
= 2-1
[otaka halb ernst baracke]
otaka: Sie sind zurückgekommen. Das wird man Ihnen nicht verzeihen.
[koji nah trauer]
koji: Was heißt das, Herr Kapitän?
[otaka nah kalt schatten]
otaka: Dass Sie ab morgen auf jeder Startliste stehen. Bis die Rechnung beglichen ist.
{if m2_n1} otaka: Eine Lightning ist heute nicht nach Hause gekommen. Das ist kein Trost. Aber es ist ein Gruß zurück.
@scene m3_vor
`,
m3_vor:`
= s3
[flugfeld dämmerung]
> Mai 1943. Jeden Morgen dieselbe Startliste. Jeden Abend weniger Namen an der Tafel.
[ren nah müde]
ren (denkt): Takigawa, Sakaki. Takigawa, Sakaki. Jeden Tag.
[zero oben]
> Von den sechs Begleitpiloten des Admirals wird nur einer den Krieg überleben.
= 1
{if briefwahr} [brief #2e4a66]
{if briefwahr} > Ein Zensor hat drei Zeilen geschwärzt. Ich habe den Brief gegen das Licht gehalten und sie trotzdem gelesen. Ich bin froh, dass du es mir sagst. Sag es mir immer.
{if !briefwahr} [brief #3a6a8a]
{if !briefwahr} > Grün? Das glaube ich dir nicht. Ich male dir einen blauen dagegen, so blau wie im Mai über dem Kanal. Du schreibst so wenig, Ren.
= 3
[strand]
> Die Nacht vor dem 12. Juni. Am Strand von Rabaul.
[koji halb ruhig nacht]
koji: Weißt du, was mein Vater gesagt hat, als ich zur Marine bin? „Ein Sakaki stirbt nicht für nichts.“
[ren nah ruhig nacht]
ren: Und?
= 2
[koji nah trauer nacht]
koji: Jetzt sterben wir für eine Startliste.
koji: Wenn mir etwas passiert, schreibst du meiner Mutter? Nicht meinem Vater. Meiner Mutter.
[ren augen ruhig]
? „Ich verspreche es.“ -> verspr {koji+1, set kojiversprechen}
? „Dir passiert nichts.“ -> nichts
:verspr
= 2
[ren nah ernst nacht]
ren: Ich verspreche es. Und du schreibst Akane, wenn es mich trifft.
[koji nah ruhig nacht]
koji: Akane. Ja. Natürlich.
-> start
:nichts
= 2
[ren nah lacht nacht]
ren: Dir passiert nichts. Du bist zu eitel zum Sterben.
[koji nah lacht nacht]
koji: Da hast du recht.
:start
{if kojiluege} = 1
{if kojiluege} [koji halb ernst nacht]
{if kojiluege} koji: Was ich über die 204. gesagt habe … Ich habe gelogen, Ren. Für uns beide.
{if kojiluege} ren (denkt): Ich habe danebengestanden. Das ist dasselbe.
= 2
[büro]
> 12. Juni 1943. Jagdvorstoß gegen die Russell-Inseln.
[otaka nah ernst]
{if code} otaka: Ihr Bericht über den Funkschlüssel liegt in Tokio. Ungelesen, sagt man.
otaka: Keine Bomber diesmal. Nur Jäger. Die Amerikaner sollen aufsteigen, und Sie holen sie herunter.
@mission m3
`,
m3_nach:`
{if m3=win} -> sieg
{if m3=down} -> unten
= 1
[zero brennt kurve]
!! ドン
koji (funk): Ren – flieg weiter – ich steig aus –
= 3
[meer]
> Kōjis Fallschirm öffnet sich über dem Meer vor Kolombangara.
[ren cockpit schreck fokus]
ren (ruft): Kōji!
[meer dämmerung]
> Am nächsten Morgen zieht ihn ein Landungsboot der Armee aus dem Wasser. Verbrannt an Gesicht und Händen.
= 2
[baracke]
> Zwei Wochen später läuft ein Lazarettschiff nach Japan aus. Kōji ist an Bord.
[koji nah trauer schatten]
{if kojiversprechen} koji: Den Brief an meine Mutter kannst du dir sparen. Ich erzähle es ihr selbst.
koji: Ich fahre nach Tokio, Ren. Soll ich Akane etwas ausrichten?
{set kojiheim, koji+1}
= 2
[ren augen ernst]
? „Sag ihr, dass ich lebe.“ -> e1
? „Sag ihr nichts. Ich schreibe selbst.“ -> e2 {akane+1}
:e1
[koji nah ruhig]
koji: Mach ich. Ich passe auf sie auf.
ren (denkt): Darum hat ihn keiner gebeten.
-> ende
:e2
[koji nah lächelt]
koji: Du und deine Briefe.
-> ende
:unten
= 3
[meer]
> Rens Zero schlägt auf das Wasser, weit vor Buin.
[ren cockpit schreck haube]
ren (denkt): Raus. Raus!
[zero kurve]
> Kōji kreist über ihm, bis ein Zerstörer kommt. Zwei Stunden lang, mit fast leerem Tank.
= 2
[baracke]
> Lazarett Rabaul.
koji: Jetzt schuldest du mir was.
[ren nah müde]
ren: Wir sind quitt, wenn wir beide alt und grau sind. Vorher nicht.
{set renverwundet, koji+1}
-> ende
:sieg
= 1
[zero paar abend ruhig]
> Kōji bringt Ren im Formationsflug nach Hause, Flügelspitze an Flügelspitze, eine Stunde über dem Meer.
= 2
[koji nah lacht dämmerung]
{if m3_platz} koji: Du hast an meiner Fläche geklebt wie Farbe. Ich habe die Federn an deinem Reiher gezählt.
{if !m3_platz} koji: Du warst dreimal weg. Dreimal habe ich gebrüllt. Mir tut der Hals weh.
{if m3_n1} koji: Vier Corsairs, bevor sie dich erwischt haben. In Rabaul reden sie schon über dich.
{if m3_n1} {ruf+1}
[ren nah ruhig dämmerung]
ren: Ich schulde dir was.
= 1
[koji nah lächelt abend]
koji: Wir sind quitt, wenn wir beide alt und grau sind. Vorher nicht.
{koji+1}
:ende
@scene m4_vor
`,
m4_vor:`
= s3
[rabaul dämmerung]
> November 1943. Seit Wochen kommen die Amerikaner jeden Tag. Über dem Hafen hängt die Asche des Tavurvur.
[hirano halb müde]
hirano: Die Asche frisst die Motoren. Ich kann putzen, so viel ich will.
[ren nah müde]
{if renverwundet} ren (denkt): Die Narbe an der Schulter zieht. Regen vor Mittag.
ren: Hält sie noch einen Tag?
= 2
{if kojiheim} [flugfeld]
{if kojiheim} > Auf der Startliste steht neben Takigawa ein Name, den Ren nicht kennt. Der Mann ist neunzehn und seit vier Tagen in Rabaul.
{if kojiheim} [ren profil ernst]
{if kojiheim} ren (denkt): Kōji ist jetzt in Tokio. Vielleicht sieht er sie.
{if !kojiheim} [koji halb lacht]
{if !kojiheim} koji: Hirano-san, wenn meine Maschine heute zickt, schreibe ich Ihrer Tochter, Sie hätten gepfuscht.
{if !kojiheim} [hirano nah lächelt]
{if !kojiheim} hirano: Meine Tochter liest keine Briefe von Fliegern. Kluges Mädchen.
= 2
[büro]
> 2. November 1943, kurz vor Mittag.
[otaka nah ernst]
otaka: Große Verbände aus Süden, sehr tief. Sie wollen an die Schiffe im Hafen. Alles, was fliegen kann, steigt auf.
= 1
[b25 front linien]
! ウゥゥゥ
> Die Sirenen auf Lakunai. Über der Blanche-Bucht kommen Mitchells, so tief, dass ihre Propeller das Wasser aufwirbeln.
{if kojiheim} @mission m4b
@mission m4
`,
m4_nach:`
{if m4=win} -> sieg
{if m4=down} = 2
{if m4=down} [meer]
{if m4=down} > Rens Zero stürzt brennend in den Simpson-Hafen. Er kommt frei, ein Fischerboot zieht ihn aus dem Öl.
{if m4=down} [ren nah müde schatten]
{if m4=down} {set renverwundet}
= 3
[rauch]
> Der Hafen brennt bis in die Nacht. Frachter sinken am Kai, die Mannschaften springen ins brennende Öl.
[baracke nacht]
> Auch die Werkstatt am Flugfeld hat Feuer gefangen.
[hirano nah trauer nacht]
hirano: Zwanzig Jahre Werkzeug. Alles aus Yokohama mitgebracht.
= 2
[ren nah ernst nacht]
ren: Wir holen, was noch geht.
[hirano halb müde nacht]
hirano: Lass. Die Hände habe ich noch. Und meine Tochter in Yokohama. Drei Jahre habe ich sie nicht gesehen.
-> wahl
:sieg
= 3
[rabaul nacht]
> In der Nacht flickt Hirano Rens Maschine im Licht einer abgeschirmten Lampe.
[hirano nah lächelt nacht]
hirano: Elf Löcher. Eins davon eine Handbreit hinter deinem Kopf.
{if m4_n1} hirano: Und der Tanker schwimmt noch. Die Matrosen haben heute Abend Sake an die Staffel geschickt.
{if m4_n1} {ruf+1}
[ren nah müde nacht]
ren: Ich habe es gehört. Es hat sich wie ein Klopfen angefühlt.
= 2
[hirano halb ruhig nacht]
hirano: Meine Tochter ist in Yokohama, Krankenschwester. Drei Jahre habe ich sie nicht gesehen.
[hirano nah lächelt nacht]
hirano: Sie schreibt, ich soll endlich nach Hause kommen. Als ob das die Marine entscheiden würde.
:wahl
= 2
[hirano nah ernst nacht]
hirano: Wenn ich es nicht schaffe, besuchst du sie? Sag ihr, ihr Vater hat gute Arbeit gemacht.
[ren augen ruhig]
? „Ich verspreche es.“ -> verspr {herz+1, set hiranoversprechen}
? „Sie schaffen das selbst, Oyaji.“ -> selbst {pflicht+1}
:verspr
= 1
[ren nah lacht nacht]
ren: Versprochen. Aber Sie müssen mir die Adresse aufschreiben. Und deutlich.
> Beide lachen darüber, eine Weile lang, über dem Lärm der Generatoren.
-> ende
:selbst
= 1
[hirano nah lacht nacht]
hirano: Recht hast du. Wer soll euch sonst die Motoren putzen.
:ende
@scene m5_vor
`,
m5_vor:`
= 3
[flugfeld nacht]
> Februar 1944. Die Gruppe liegt jetzt auf Truk, auf der Insel Eten. Ein einziges Flugfeld, ringsum die Lagune.
[hirano halb müde nacht]
hirano: Dein Motor klopft wie ein Herz mit Fieber. Bis morgen früh hab ich ihn.
[ren nah ruhig nacht]
ren: Schlafen Sie eigentlich noch, Oyaji?
= 2
{if hiranoversprechen} [hirano nah lächelt nacht]
{if hiranoversprechen} hirano: Die Adresse steht hinten im Heft. Deutlich, wie bestellt.
{if !hiranoversprechen} [hirano nah ruhig nacht]
{if !hiranoversprechen} hirano: Wenn ich schlafe, wer hört dann, was die Motoren sagen?
{if kojiheim} [ren profil ernst nacht]
{if kojiheim} ren (denkt): Seit Kōji fort ist, schläft hier keiner mehr richtig.
{if !kojiheim} [koji halb müde nacht]
{if !kojiheim} koji: Weckt mich, wenn der Krieg vorbei ist. Oder wenn es Frühstück gibt.
= 1
[dämmerung ~siren]
> 17. Februar 1944, kurz vor Sonnenaufgang. Ein Verband aus Osten, hundert Kilometer entfernt. Der Alarm kommt zu spät.
= 2-1
[flugfeld linien]
! ドン
> Die ersten Hellcats sind schon über der Piste. Die Maschinen in den Reihen brennen, bevor ein Pilot sie erreicht.
[hirano halb schreck]
hirano (ruft): Er läuft, Junge! Rein mit dir und weg!
[ren cockpit haube ernst]
ren (denkt): Zwischen den Trichtern ist gerade genug Platz.
= 1
[f6f front linien]
!! ゴォォォ
{if kojiheim} @mission m5b
@mission m5
`,
m5_nach:`
{if m5=down} = 2
{if m5=down} [meer]
{if m5=down} > Rens Zero schlägt in der Lagune auf. Zwischen brennendem Öl schwimmt er an den Strand von Eten.
{if m5=down} [ren nah müde schatten]
{if m5=down} {set renverwundet}
{if m5_n1} -> lebt
= 2
[wall]
{if m5=down} > Als Ren triefend das Flugfeld erreicht, ist der Splitterschutzwall eingestürzt.
{if m5!=down} > Als Ren zwischen den Trichtern aufsetzt, ist der Splitterschutzwall eingestürzt.
[ren nah trauer]
> Hirano liegt daneben, den Schraubenschlüssel noch in der Hand.
= 3
[ren augen trauer schatten]
ren (denkt): Er hat die ganze Nacht an dem Motor gesessen. Damit ich wegkomme.
{if !kojiheim} [koji halb trauer]
{if !kojiheim} koji: Ren. Komm. Hier kannst du nichts mehr tun.
[brief #5a4a3a]
> In der Werkzeugkiste liegt sein Notizbuch, ölverschmiert. Auf der letzten Seite steht eine Adresse in Yokohama.
{set hiranotot}
-> heim
:lebt
= 3
[wall]
> Der Splitterschutzwall hat gehalten. Hirano liegt dahinter im Sand, einen Splitter im Bein, und flucht.
[hirano halb lacht]
hirano: Fünf Hellcats! Und keiner hat meine Zero gekriegt.
[ren nah lächelt]
ren: Sie bluten, Oyaji.
= 1
[hirano nah lächelt]
hirano: Dann flickt mich eben einer. Ausnahmsweise.
{set hiranolebt, herz+1}
:heim
= 2
[büro]
> Am Abend kommt der Befehl aus Yokosuka.
[otaka nah ernst]
{if m5=win} otaka: Truk ist verloren. Aber ihr habt die Lagune nicht kampflos hergegeben. Die Gruppe geht nach Japan.
{if m5!=win} otaka: Truk ist verloren. Die Gruppe geht nach Japan, was von ihr übrig ist.
{if m5=win} {ruf+1}
= 3 dunkel
[meer nacht]
> Ende Februar 1944. Ein abgedunkelter Transporter auf dem Weg nach Yokosuka. Seit Tagen meldet der Funk U-Boote.
{if hiranotot} [ren halb trauer nacht]
{if hiranotot} > Ren liest die Adresse in Hiranos Heft, bis er sie auswendig kann.
{if hiranolebt} [hirano halb müde nacht]
{if hiranolebt} hirano: Yokohama. Drei Jahre. Sie wird schimpfen, weil ich so dünn geworden bin.
{if !kojiheim} [koji halb ruhig nacht links]
{if !kojiheim} koji: Auf dich wartet jemand, Ren. Auf mich nur meine Mutter.
{if kojiheim} [ren profil ernst nacht]
{if kojiheim} ren (denkt): Kōji ist seit Monaten in Tokio. Er hat nie zurückgeschrieben.
= 1 dunkel
[torpedo]
> Um zwei Uhr nachts sieht der Ausguck eine helle Spur im Wasser. Sie kommt genau auf das Schiff zu.
= 1 dunkel
[schwarz]
!! ドォン
@ende akt1
`,
m6_vor:`
= 2 dunkel
[floss]
> Das Schiff sinkt in elf Minuten. Ren treibt mit zwanzig anderen an einem Floß.
{if hiranotot} [ren nah müde nacht]
{if hiranotot} > Hiranos Notizbuch hält er die ganze Nacht über Wasser.
{if !hiranotot} [hirano nah zorn nacht]
{if !hiranotot} hirano: Drei Jahre Rabaul, und dann ersaufe ich vor der eigenen Haustür? Kommt nicht in Frage.
= 2
[ren halb müde nacht links]
{if !kojiheim} koji: Takigawa? Lebst du noch? Gut. Du schuldest mir elf Yen.
{if kojiheim} ren (denkt): Akane. Welche Farbe hat der Himmel jetzt bei dir?
[dämmerung]
> Im Morgengrauen zieht ein Zerstörer sie aus dem Wasser. Mehr als die Hälfte der Männer findet er nicht mehr.
= 2-1
[otaka halb ernst]
otaka: Die Flotte stellt neue Trägergruppen auf. Du machst aus Schuljungen Jagdflieger.
[ren nah ernst links]
ren: Wie viele Flugstunden haben sie?
[flugheim]
> Atsugi, Kantō-Ebene. April 1944. Über den Kiefern steht der Fuji, noch weiß.
otaka: Weniger als du vor deinem ersten Einsatz. Viel weniger. Fahr vorher nach Hause, Takigawa. Drei Tage.
{if !hiranotot} -> heim
= 2
[yokohama]
> Yokohama. Die Adresse aus Hiranos Notizbuch. Die Tür geht auf, bevor Ren klopft.
[fumi halb ruhig]
fumi: Sie sind Takigawa. Vater hat Sie beschrieben. Kommen Sie herein.
= 3
[ren nah trauer]
{if hiranoversprechen} ren: Ich habe es ihm versprochen. Ich soll Ihnen sagen, dass er gute Arbeit gemacht hat.
{if !hiranoversprechen} ren: Ich bin gekommen, weil Ihr Vater …
[fumi nah trauer]
fumi: Ich bin Krankenschwester. Ich sehe es den Leuten an, bevor sie den Mund aufmachen.
[brief #5a4a3a]
> Ren legt das Notizbuch auf den Tisch. Der Rand ist schwarz vom Öl und gewellt vom Salzwasser.
= 2
[fumi augen ernst]
fumi: Behalten Sie es. Da steht drin, wie man Ihren Motor am Leben hält. Bringen Sie es mir, wenn der Krieg aus ist. Selbst.
[ren profil ernst]
ren: Selbst. Jawohl.
{set notizbuch}
-> fuka
:heim
= 3
[yokohama]
> Yokohama. Hirano steht vor der eigenen Tür, auf einen Stock gestützt, und klopft nicht.
[hirano nah müde]
ren: Klopfen, Oyaji. Das ist kein Motor.
[fumi halb zorn]
fumi: Drei Jahre! Und dünn bist du geworden!
= 2
[hirano nah lacht]
hirano: Hab ich es nicht gesagt? Sie schimpft.
[fumi nah weint]
{if hiranoversprechen} fumi: Er hat geschrieben, dass Sie mich sonst allein besucht hätten. Danke, dass Sie das nicht mussten.
{if !hiranoversprechen} fumi: Danke, dass Sie ihn heimgebracht haben.
:fuka
= 2
[färberei]
> Fukagawa. Über dem Kanal hängen noch drei rote Bahnen. Früher waren es dreißig. Die Bottiche färben jetzt Khaki für das Heer.
[akane nah schreck]
akane: Ren? Im Radio haben sie nichts von einem Schiff gesagt.
= 2-1
[ren nah lächelt links]
ren: Von Schiffen sagen sie nie etwas.
[akane nah weint]
{if briefwahr} akane: Ich weiß. Du hast mir die Wahrheit geschrieben. Ich habe jede Zeile zweimal gelesen.
{if !briefwahr} akane: Du hast geschrieben, der Abend sei grün und alles sei ruhig. Ich habe es dir nie geglaubt.
[schule]
> Am nächsten Morgen steht er vor ihrer Klasse. Zweiundvierzig Kinder starren ihn an.
= 2
[mitsu nah ruhig]
mitsu: Fräulein Seto, ist das der mit dem Himmel?
[mitsu halb lächelt schule]
akane: Das ist er, Mitsu. Am Samstag fliegt er über den Tama. Da machen wir unseren Ausflug.
mitsu: Dann winken wir! Mit etwas Rotem!
= 3
[sho halb ernst flugheim]
sho: Flugschüler Kusaka! Aus Nagano! Zur Stelle, Herr Oberleutnant!
[ren nah ruhig links]
ren: Wie viele Stunden auf der Zero, Kusaka?
[sho nah lächelt]
sho: Elf! Aber auf den Geist kommt es an, sagen sie. Nicht auf die Stunden.
= 2
[koji halb lacht flugheim]
{if kojiheim} > Kōji ist seit dem Herbst Fluglehrer. Er trägt Handschuhe, auch wenn es warm ist.
{if !kojiheim} koji: Sieh dir die Gesichter an. So haben wir auch mal geguckt.
{if kojiheim} koji: Ich bringe Kindern das Landen bei, und du schwimmst nach Hause. Typisch.
[koji nah lächelt]
koji: Nach den Schülern fliegen wir zwei. Filmkamera statt Kanone. Wer verliert, zahlt den Sake am Sumida.
? „Dann bring genug Geld mit.“ {koji+1}
? „Erst die Schüler. Dann du.“ {pflicht+1}
{if kojiheim} @mission m6b
@mission m6
`,
m6_nach:`
= 2
[koji halb lacht flugheim]
{if m6=win} koji: Auf dem Film sieht man nur mein Heck. Den verbrenne ich heute noch.
{if m6!=win} koji: Zwei Rollen Film, und auf beiden bist du. Sake, Herr Oberleutnant!
[sho nah lächelt]
{if m6_n1} sho: Sie haben uns alle vier erwischt. Aber die Amerikaner fliegen bestimmt nicht so wie Sie.
{if !m6_n1} sho: Sie haben nicht alle von uns erwischt! Jetzt können die Amerikaner kommen!
= 1
[ren nah ernst links flugheim]
ren: Kusaka. Die Amerikaner drehen nicht ab, weil einer mutig ist. Wir üben das am Montag. Und am Dienstag. Bis du es hasst.
= 1
[kirsche]
> Sonntag am Sumida. Laternen gibt es keine mehr, Reiskuchen auch nicht. Die Kirschbäume wissen nichts davon.
= 3
[koji halb lacht kirsche]
koji: … und da steht der Kommandant im Nachthemd im Graben und salutiert vor meinem Kochtopf!
[akane nah lacht]
> Akane lacht, bis ihr die Tränen kommen. Ren hat dieses Lachen anderthalb Jahre nicht gehört.
[koji augen lächelt]
> Kōji sieht sie an. Einen Atemzug zu lang.
= 2
[ren augen ernst]
{if kojiheim} ren (denkt): Er war hier, all die Monate. Ich nicht.
{if !kojiheim & kojiliest} ren (denkt): Er kennt ihre Briefe. Ich habe sie ihm selbst gegeben.
{if !kojiheim & !kojiliest} ren (denkt): Darum wollte er immer ihre Briefe lesen.
[koji profil ruhig]
> Später holen die beiden Freunde Wasser am Fluss.
? „Ich habe gesehen, wie du sie ansiehst.“ -> frag {herz+1, set kojifrage}
? Nichts sagen. -> still {pflicht+1, set kojistill}
:frag
= 2
[koji nah ernst kirsche]
koji: Und ich habe gesehen, wie sie dich ansieht. Mehr gibt es da nicht zu sagen.
[koji profil trauer]
koji: Komm einfach zurück, Ren. Jedes Mal. Dann bleibt es so.
{koji+1}
-> letzter
:still
= 2
[ren profil ernst]
ren (denkt): Er ist mein Freund. Er war es schon, als ich sonst nichts hatte.
[koji rücken kirsche]
> Kōji wirft einen Stein ins Wasser. Die Ringe treiben mit den Blüten davon.
{koji-1}
:letzter
= 2
[kirschnacht]
> Der letzte Abend. Die Stadt ist verdunkelt. Nur das Wasser hat noch Licht.
[akane halb ruhig kirschnacht]
akane: Morgen früh bist du wieder weg, und ich male wieder Himmel in Briefe.
= 1
[ren augen ruhig]
? „Heirate mich. Wenn der Krieg vorbei ist.“ -> antrag {akane+2, herz+1, set verlobt}
? Nichts versprechen, was der Krieg brechen kann. -> warten {pflicht+1, set gewartet}
:antrag
= 2-1
[akane nah schreck]
akane: Sagst du das, weil es schön klingt?
[ren nah lächelt links]
ren: Weil ich dann zurückkommen muss.
[akane halb weint kirschnacht]
akane: Ja. Aber fragen musst du noch einmal. Im Frieden. Ich will es hören, ohne dass ein Zug wartet.
-> faden
:warten
= 2-1
[ren nah trauer links]
ren: Ich wollte dich etwas fragen. Aber nicht jetzt. Nach dem Krieg.
[akane nah ernst]
akane: Dann frag mich nach dem Krieg.
[akane halb lächelt kirschnacht]
akane: Ich weiß, was es ist, Ren. Die Antwort habe ich schon.
:faden
= 1-2
[amulett]
> Ein kleiner Beutel aus Stoff, zugezogen mit einem roten Faden aus der Färberei ihres Vaters.
[akane nah lächelt]
akane: Damit du den Weg zurück findest. Rot sieht man auch im Dunkeln.
[ren nah ruhig links]
> Er hängt ihn sich um den Hals, unter die Uniform.
{set amulett}
= 2 dunkel
[sho rücken flugheim]
> Shō bleibt in Atsugi. Zum Abschied spielt er auf der Mundharmonika ein Lied aus Nagano. Er trifft nicht jeden Ton.
[meer nacht]
> Mai 1944. Ren und Kōji laufen auf einem neuen Träger nach Süden aus. An Bord sind junge Piloten, und kaum einer ist je nachts gelandet.
@ende m6
`,
m7_vor:`
= 1
[träger]
> Auf See, westlich der Marianen. Juni 1944. Der neueste Träger der Flotte hat ein gepanzertes Deck. Man sagt, er sei unsinkbar.
= 3
[koji halb lacht trägerdeck]
koji: Riech mal. Frische Farbe. Auf einem Schiff, das frisch riecht, bin ich noch nie untergegangen.
[ren nah lächelt links]
{if hiranotot} ren: Du bist noch nie auf einem frischen Schiff gewesen.
{if !hiranotot} ren: Hirano würde sagen: Neu heißt nur, dass noch keiner weiß, was klappert.
[koji nah ernst]
koji: Hast du die Jungen heute landen sehen? Vier Anflüge für eine Maschine. Und das war einer von den Guten.
= 2-1
[arai halb ernst trägerdeck]
arai: Flieger Arai, Tenzan, Kagoshima! Mein erster Einsatz, Herr Oberleutnant!
[ren nah ruhig links]
ren: Wie oft sind Sie auf einem Deck gelandet, Arai?
[arai nah lächelt]
arai: Sechsmal! Fünfmal gut. Meine Mutter hat mir ein weißes Band geschickt. Der Wart hat gleich den ganzen Rumpf weiß umwickelt.
? „Bleiben Sie dicht bei mir. Ich sehe Ihr Band.“ {herz+1, set araiband}
? „Platz halten. Mehr müssen Sie nicht können.“ {pflicht+1}
= 2 dunkel
[träger nacht]
> In der Nacht vor der Schlacht schläft keiner. Der Motorenlärm im Hangar hört nicht auf.
{if kojifrage} [koji profil ruhig nacht]
{if kojifrage} koji: Weißt du noch, am Fluss? Ich bin froh, dass du gefragt hast. Schleppt sich leichter, wenn zwei tragen.
{if kojistill} [koji profil trauer nacht]
{if kojistill} koji: Am Fluss neulich. Du wolltest etwas sagen und hast es nicht getan.
{if kojistill} ren: Du auch nicht.
= 1-2
[trägerdeck]
> 19. Juni, früher Morgen. Suchflugzeuge haben die amerikanischen Träger gefunden, sechshundert Kilometer voraus. Weiter, als deren Flugzeuge reichen. So lautet der Plan.
[otaka halb ernst]
otaka: 128 Maschinen in unserer Welle. Sie decken die Bomber. Nicht sich selbst, Takigawa. Die Bomber.
[ren augen ernst haube]
{if notizbuch} ren (denkt): Öldruck, Zündung, dann erst Gas. Seite drei, Hiranos Schrift.
{if !notizbuch} ren (denkt): Der rote Faden. Er ist noch da.
= 2
[zero52 steigt formation]
!! ゴォォォ
> Welle um Welle hebt ab. Die Maschinen sammeln über der Flotte.
[sechs]
> Unter ihnen laufen sechs Blasenbahnen auf den Träger zu. Ein Pilot, eben erst gestartet, stürzt sich mit seiner Maschine auf eine davon.
= 2-1
[ren cockpit schreck links]
ren (denkt): Er hat sie gesehen. Er hat nicht gezögert.
[koji cockpit ernst]
koji (funk): Einer hat getroffen, Ren. Vorn, unter dem Deck. Aber sie läuft weiter!
[träger]
> Der Träger wird kaum langsamer. Auf dem Deck winkt jemand mit der Mütze. Dann verschwindet er unter den Wolken.
@mission m7
`,
m7_nach:`
= 1
[wolkenmeer]
{if m7=win} > Drei Stunden Rückflug über dem weißen Meer. Der Himmel ist so leer, dass man ihn für Frieden halten könnte.
{if m7=lose} > Der Verband ist fort. Wo hundertachtundzwanzig Maschinen flogen, zieht nur noch Rauch über die Wolken.
{if m7=down} > Der Motor spuckt Öl, aber er dreht. Ren bringt die Maschine in die Wolken und lässt sie gleiten, nach Westen, immer nach Westen.
= 2
[siebzehn]
{if m7_17} > Er denkt an die Hand.
{if !m7_17} > Dann ist da eine Hellcat neben ihm, Flügel an Flügel. Weiße Siebzehn am Rumpf. Auch ihre Rohre schweigen. Der Mann darin hebt die Hand und dreht ab.
[ren cockpit ernst links]
{if m7_17=ren} ren (denkt): Ich hatte ihn im Visier. Er wusste es. Und hat gegrüßt.
{if m7_17=er} ren (denkt): Er hätte nur abdrücken müssen. Warum hat er es nicht getan?
{if m7_17=leer} ren (denkt): Zwei leere Flugzeuge über den Wolken. Wir hätten uns die Hand geben können.
{if !m7_17} ren (denkt): Ich kenne jetzt ein Gesicht. Das macht es nicht leichter.
= 1
[sinkend ~blast]
> Wo sein Träger sein sollte, steht eine Säule aus Rauch.
> Ein einziger Treffer am Morgen. Stundenlang sammelte sich Benzindampf im geschlossenen Rumpf. Dann ein Funke.
= 2-1
[ren cockpit müde links]
ren (denkt): Kein Deck. Kein Sprit. Hinter das Heck des Zerstörers. Klappen, Nase hoch, flach aufsetzen.
[meer]
!! ズン
> Die Zero schwimmt dreißig Sekunden.
[meer]
> Ein paar Meter weiter treibt ein Mechaniker mit dem Gesicht zum Himmel. Die Augen sind offen. Der Zerstörer wirft ein Netz aus, er kann nicht lange liegen bleiben.
? Zu dem Mann schwimmen. -> mann {herz+1, set mechaniker}
? Zum Netz. Er bewegt sich nicht. -> netz {pflicht+1, set netz}
:mann
= 1
[netz]
> Der Mann ist schwer, und Ren hat keine Kraft mehr. Vier Hände ziehen sie zusammen ins Netz. Der Mann hustet. Er lebt.
-> deck
:netz
= 1
[netz]
> Vom Deck aus sucht Ren die Stelle. Da ist nur noch Öl.
-> deck
:deck
= 1
[zdeck]
> Auf dem Zerstörer sitzen sie in Decken nebeneinander und reden nicht. Ein zweiter großer Träger ist schon vorher gesunken. Auch ihn hat ein Unterseeboot gefunden.
= 2-1
[koji nah müde]
{if !kojiheim} koji: Da bist du ja. Elf Yen, Ren. Ich lasse dich nicht davonkommen.
{if kojiheim} koji: Da bist du ja. Ich habe jeden gezählt, den sie heraufgezogen haben. Bis du kamst.
[ren nah müde links]
ren: Wie viele?
[koji augen trauer]
koji: Von unseren zwölf Bombern? Frag mich morgen.
{if !m7_n1} -> ohnearai
= 2
[arai halb müde zdeck]
arai: Herr Oberleutnant. Ich bin gelandet. Neben dem Schiff … aber es war eine gute Landung.
{if araiband} arai: Sie haben gesagt, Sie sehen mein Band. Ich habe die ganze Zeit daran gedacht.
[ren nah lächelt links]
ren: Sechsmal gut, Arai. Von sieben.
-> funk
:ohnearai
= 2
[tenzan oben ruhig]
> Die Tenzan mit dem weißen Band hat niemand landen sehen.
[ren profil trauer]
{if araiband} ren (denkt): Ich habe gesagt, ich sehe sein Band. Ich habe es gesehen. Bis zuletzt.
{if !araiband} ren (denkt): Platz halten, habe ich gesagt. Er hat ihn gehalten.
-> funk
:funk
= 3 dunkel
[funkraum]
> In der Nacht hört der Funker die Amerikaner ab. Einer an Bord hat in Kalifornien studiert. Er übersetzt leise.
[otaka nah kalt]
otaka: Weiter. Was sagen sie?
[funkraum]
> „Sie lachen, Herr Kapitän. Einer sagt, es war wie zu Hause beim Truthahnschießen.“
= 1
[ren nah ernst links nacht]
ren: Für sie sind wir Truthähne.
ren: Für uns sind es Brüder.
= 2-1
[otaka halb trauer]
> Ōtaka schreibt Namen in ein Heft. Er schreibt die ganze Nacht.
[koji nah ernst]
koji: 128 sind gestartet. 31 sind wieder da.
[otaka nah müde]
otaka: Mit dem, was wir heute hatten, wollten wir den Krieg wenden. Morgen haben sie noch alles. Wir haben noch Männer.
= 1 dunkel
[brief #d8dade]
> Liebe Akane. Heute war der Himmel weiß, und zwar unten.
? Schreib ihr von der Hand über den Wolken. -> hand {akane+1, set hand}
? Schreib nur, dass du lebst. -> kurz {set kurzbrief}
:hand
> Einer von ihnen hat mir gewinkt. Ich weiß nicht, wem ich das sonst erzählen soll.
-> schluss
:kurz
> Ich lebe. Kōji auch. Der Faden ist nass geworden, aber er hält.
-> schluss
:schluss
= 1 dunkel
[schwarz]
> Zu Hause ist von versenkten feindlichen Trägern die Rede.
> Es war kein einziger. Die Trägerflugzeuge sind verloren. Die Träger, die noch schwimmen, haben fast keine Piloten mehr.
@ende m7
`,
m8_vor:`
= 1
[mabalacat]
> Mabalacat, Luzon. Oktober 1944. Die Amerikaner landen auf den Philippinen. Die Flotte hat kaum noch Flugzeuge. Also fliegt die Staffel von einem Grasplatz am Fuß der Berge.
= 2 dunkel
[admiral]
> Ein Vizeadmiral ist aus Manila gekommen. Er redet leise, und nur mit den Offizieren. Danach ist es im Lager still.
[otaka halb kalt nacht]
otaka: Eine Zero. Eine Bombe, 250 Kilogramm. Ein Flugzeug für einen Träger. Rückkehr ist nicht vorgesehen.
otaka: Es wird keiner gezwungen. Wer sich freiwillig meldet, hebt die Hand.
= 1 dunkel
[meldung]
> Eine Hand. Dann drei. Dann alle.
> Einer in der zweiten Reihe sieht erst nach links, dann nach rechts.
? Die Hand heben. -> hoch {pflicht+1, set gemeldet}
? Die Hand unten lassen. -> unten {herz+1, set handunten}
:hoch
= 2-1
[otaka nah kalt]
otaka: Sie nicht, Takigawa. Sie fliegen Begleitung. Jemand muss hinterher berichten, wie es war.
[koji halb ernst nacht]
koji: Warum hast du sie gehoben?
[ren nah müde links nacht]
ren: Weil alle sie gehoben haben.
-> ball
:unten
= 2-1
[otaka nah kalt]
otaka: Ich sehe Ihre Hand nicht, Takigawa. Das trifft sich. Sie fliegen Begleitung. Sie sehen zu, und Sie berichten.
[koji halb müde nacht]
koji: Ich habe meine gehoben. Halb. Glaubst du, das zählt halb?
[ren nah trauer links nacht]
ren: Nein.
-> ball
:ball
= 1
[fangen]
> Am Abend spielen die fünf, die er ausgewählt hat, hinter den Splitterwällen Fangen. Der Ball ist so abgewetzt, dass er pfeift.
= 1-2
[hayase halb lacht abend]
hayase: Flieger Hayase, Herr Oberleutnant! Werfer, Schulturnier 1942, Halbfinale. „Strike“ darf man ja nicht mehr sagen. Es heißt jetzt „gut“.
{if m7_n1} [arai halb müde abend]
{if m7_n1} arai: Ich habe keine Tenzan mehr. Also lerne ich eben die Zero. Landen muss ich ja nicht mehr.
{if !m7_n1} [koji halb trauer abend]
{if !m7_n1} koji: Arai hätte mitgespielt. Er hätte jeden Ball fallen lassen.
[ren nah trauer links abend]
ren: Wie alt sind Sie, Hayase?
hayase: Zwanzig. Seit letzter Woche.
= 2
[ball]
hayase: Würden Sie ihn nehmen, Herr Oberleutnant? Bis morgen. In der Kanzel ist kein Platz.
> Der Ball ist noch warm.
[koji profil müde abend]
koji: Göttlicher Wind nennen sie das. Nach dem Sturm, der vor fast siebenhundert Jahren die Mongolen versenkt hat.
koji: Ein Sturm, Ren. Der war nicht erst letzte Woche zwanzig.
= 1-2 dunkel
[bombe]
> 25. Oktober, früher Morgen. Der Wart putzt die Kanzel, bis kein Fleck mehr darauf ist. Dann putzt er sie noch einmal.
[hayase augen ernst haube]
> Niemand sagt „bis nachher“.
[ren augen ernst haube]
ren (denkt): Ich soll sie hinbringen. Sicher hinbringen. Was für ein Wort.
= 1
[zero52 formation ruhig oben]
> Neun Zeros. Fünf davon fliegen tiefer, langsamer, schwerer.
{if m7_n1} @mission m8
@mission m8b
`,
m8_nach:`
= 1
[mabalacat abend]
{if m8!=down} > Mabalacat, am Nachmittag. Das Gras auf den Stellplätzen der Schweren ist noch niedergedrückt.
{if m8=down} > Der Motor stirbt über der Küste. Ren setzt die Zero in ein Reisfeld und geht den Rest zu Fuß. Als er den Platz erreicht, steht Kōji am Rand und hat gewartet.
= 2 dunkel
[deckleute]
{if m8!=down} > Er sieht es wieder, sobald er die Augen schließt. Männer, klein wie Reiskörner. Sie laufen nach allen Seiten, und es gibt keine Seite.
{if m8=down} koji: Da waren Männer auf dem Deck. Klein wie Reiskörner. Sie sind gelaufen, Ren. Wohin läuft man auf einem Schiff?
{if m8=win&m8_an=0} > Die Schweren sind nicht einmal so weit gekommen.
[ren augen trauer]
ren (denkt): Das waren keine Dämonen. Das waren Leute, die gerade Kaffee getrunken haben.
{if !m8_n1} -> fehlt
= 1
[motorlauf]
> Einer ist zurückgekommen. Der Wart lässt den Motor laufen, eine Viertelstunde lang. Er läuft wie eine Nähmaschine.
= 2-1
{if m7_n1} [arai nah trauer]
{if m7_n1} arai: Er hat ausgesetzt. Ich schwöre … Er hat ausgesetzt, Herr Oberleutnant. In mir drin hat er ausgesetzt.
{if !m7_n1} [hayase nah trauer]
{if !m7_n1} hayase: Er hat ausgesetzt. Bestimmt. Ich … meine Hand hat den Griff gezogen, bevor ich etwas gedacht habe.
[otaka halb kalt]
otaka: Sie waren neben ihm, Takigawa. Was haben Sie gehört?
[ren nah ernst links]
? „Der Motor hat ausgesetzt. Mehrmals.“ -> luege {herz+1, otaka-1, set motorluege}
? „Ich habe auf die Wildcats geachtet.“ -> weg {pflicht+1, set motorschweigen}
:luege
= 2
[otaka nah ernst]
otaka: Mehrmals. So.
> Ōtaka schreibt es auf. Er schreibt lange für ein einziges Wort.
[ren profil müde links]
ren (denkt): Es ist die erste Lüge heute, für die ich mich nicht schäme.
-> bericht
:weg
= 2
[otaka nah kalt]
otaka: Dann war es der Motor. Bis morgen ist er repariert.
> Bis morgen. Der Junge hat es auch gehört.
[ren profil trauer links]
ren (denkt): Ich habe nichts Falsches gesagt. Ich habe gar nichts gesagt.
-> bericht
:fehlt
= 2
[koji nah trauer]
{if m7_n1} koji: Arai ist nicht hier. Er wollte nach Hause, Ren. Sag das keinem.
{if !m7_n1} koji: Hayase ist nicht hier. Er wollte nach Hause, Ren. Sag das keinem.
[ren profil trauer links]
ren (denkt): Fünf Teller stehen auf dem Tisch. Jemand hat sie schon hingestellt, bevor wir gestartet sind.
-> bericht
:bericht
= 1-2 dunkel
[büro]
> Am Abend legt Ōtaka ein Formular auf den Tisch.
[otaka halb kalt]
otaka: Schreiben Sie, sie haben gelächelt. Schreiben Sie, sie sind gefallen wie Blüten.
[ren nah ernst links]
ren: So war es nicht.
otaka: Ich frage nicht, wie es war.
? Schreiben, was er gesehen hat. -> wahr {herz+1, otaka-1, set berichtwahr}
? Schreiben, was Ōtaka verlangt. -> schoen {pflicht+1, otaka+1, set berichtschoen}
:wahr
= 2
[otaka augen zorn]
> „Sie waren um die zwanzig. Es war laut. Dann konnte ich nichts mehr sehen.“
> Ōtaka liest es zweimal.
[otaka nah müde]
otaka: Das hier bekommt niemand zu lesen. Auch nicht die Mütter. Besonders nicht die Mütter.
-> nacht
:schoen
= 2
[ren augen trauer]
> „Sie haben gelächelt.“ Die Feder kratzt. Es sind schöne Sätze. Morgen wird man sie jemandem vorlesen.
[otaka nah müde]
otaka: Gut. Ihre Mütter werden Ihnen dankbar sein.
-> nacht
:nacht
= 2 dunkel
[ball nacht]
{if m7_n1} > Der Ball liegt auf Rens Decke. Hayase hat gesagt: bis morgen.
{if !m7_n1&m8_n1} > Hayase will den Ball nicht zurück. „Behalten Sie ihn“, sagt er. „Es ist ja keiner mehr da, der fängt.“
{if !m7_n1&!m8_n1} > Der Ball liegt auf Rens Decke. Bis morgen, hat er gesagt.
[funkraum]
> Im Funkraum heißt es, eine andere Gruppe habe einen Träger versenkt. Jemand klatscht. Von nun an wird es jeden Tag Listen geben.
= 1 dunkel
[brief #3a3f4c]
> Liebe Akane. Ich weiß heute keine Farbe.
> Wir schicken Jungen los, die gestern noch Baseball gespielt haben, und ich soll aufschreiben, wie schön sie gestorben sind. Ich will nicht mehr zusehen.
= 2 dunkel
[ren halb müde links baracke]
> Er faltet den Brief und schreibt keine Adresse darauf. Der Zensor würde ihn finden. Er legt ihn in den Spind, den er mit Kōji teilt, ganz nach unten.
[koji profil müde nacht]
> Kōji liegt mit dem Gesicht zur Wand. Er atmet zu ruhig für einen, der schläft.
= 1 dunkel
[schwarz]
{if gemeldet} > Am Morgen hängt ein leeres Blatt am Brett. Oben steht: Freiwillige. Ren weiß noch, wie leicht seine Hand war.
{if handunten} > Am Morgen hängt ein leeres Blatt am Brett. Oben steht: Freiwillige. Es wird nicht leer bleiben.
@ende m8
`,
m9_vor:`
= 1
[brett]
> Dezember 1944. Das Blatt ist nicht leer geblieben. Ōtaka hat es selbst ausgefüllt.
= 2-1
[otaka halb kalt]
otaka: Die Staffel hat sich geschlossen freiwillig gemeldet. Ich habe das nach Manila weitergegeben.
[koji halb ernst]
koji: Hast du dich gemeldet?
ren: Nein.
[koji nah müde]
koji: Ich auch nicht. Da sind wir aber sehr freiwillig.
= 1
[brett liste]
> An vierter Stelle: Kōji.
> „Wenigstens ist die Handschrift schön“, sagt er. Zum ersten Mal lacht keiner.
? „Ich rede mit Ōtaka.“ -> rede {koji+1, set fuersprache}
? „Versuch zu schlafen.“ -> schlaf {pflicht+1}
:rede
= 2 dunkel
[ren nah ernst links nacht]
ren: Du bist morgen nicht auf dieser Liste. Ich verspreche es dir.
[koji nah trauer nacht]
koji: Versprich nichts, Ren. Das macht es nur schwerer.
-> spind
:schlaf
= 2 dunkel
[ren nah müde links nacht]
ren: Es sind noch zwei Tage.
[koji nah trauer nacht]
koji: Zwei Tage. Weißt du, wie laut zwei Tage sind?
-> spind
:spind
= 1 dunkel
[spind]
> In der Nacht sucht Kōji im gemeinsamen Spind nach etwas Warmem. Ganz unten, unter dem Winterzeug, liegt ein Brief ohne Adresse.
= 2 dunkel
[koji augen trauer]
> Er liest ihn zweimal.
[tuer]
> Unter Ōtakas Tür ist noch Licht.
= 1
[brett strich]
> Am Morgen ist Kōjis Name durchgestrichen. Daneben steht, mit derselben schönen Handschrift: Takigawa.
= 2
[otaka nah kalt]
otaka: „Ich will nicht mehr zusehen.“ Ihre Schrift, Takigawa. Gut. Sie müssen nicht mehr zusehen.
otaka: Ein Offizier, der so schreibt, kann nur noch eines tun.
[ren augen schreck]
{if fuersprache} ren (denkt): Ich wollte ihn um einen Namen bitten. Er hat mir zugehört, bevor ich ein Wort gesagt habe.
{if !fuersprache} ren (denkt): Der Brief lag im Spind. Der Spind hat zwei Schlüssel.
= 1-2
[funkraum]
> Der Schreiber sieht nicht auf. „Es kam jemand, Herr Oberleutnant. Heute Nacht. Er hatte ein Papier in der Hand, und er hat geweint.“
[koji halb trauer]
koji: Einer von uns musste gehen. Du hast wenigstens jemanden, der auf dich wartet.
[koji nah weint]
koji: Ich wollte nur leben, Ren.
? „Dann leb.“ -> leb {herz+1, koji+1, set dannleb}
? „Du hättest mich fragen können.“ -> frag {koji-1, set gefragt}
? Wortlos gehen. -> stumm {pflicht+1, koji-1, set wortlos}
:leb
= 2
[ren nah müde links]
{if !kojiheim} ren: Hier. Elf Yen. Jetzt sind wir quitt.
{if kojiheim} ren: Dann leb. Aber mach es richtig.
[koji augen weint]
> Kōji sagt nichts. Er hält es fest, als wäre es heiß.
-> flug
:frag
= 2
[ren nah zorn links]
ren: Ich hätte Ja gesagt. Das ist das Schlimme. Ich hätte Ja gesagt.
[koji augen schreck]
koji: Ich weiß. Deshalb habe ich nicht gefragt.
-> flug
:stumm
= 2
[ren profil kalt links]
> Ren sieht ihn an, so lange, bis Kōji wegsieht. Dann geht er.
[koji nah trauer]
koji: Sag etwas. Schrei mich an. Ren!
-> flug
:flug
@scene m9_flug
`,
m9_flug:`
{set m9_zug=offen}
= 1 dunkel
[schalen]
> 15. Dezember. Vor Sonnenaufgang gibt es Reisschnaps in kleinen Schalen. Haare und Fingernägel liegen schon in Umschlägen, mit Namen, für zu Hause.
= 2-1
[ren nah ernst links nacht]
{if dunkel} > Beim Umziehen reißt der rote Faden. Ren steckt ihn in die Tasche. Er findet keinen Grund, ihn zu knoten.
{if !dunkel} > Der rote Faden liegt unter dem Kragen, wie immer. Rot sieht man auch im Dunkeln.
[ball nacht]
> Hayase hatte unrecht. In der Kanzel ist Platz für einen Ball.
[bombe]
{if motorluege} > Unter der Fläche wartet der Junge, der umgekehrt ist. „Der Motor klingt heute nicht gut, Herr Oberleutnant“, sagt er leise. „Ich höre so etwas.“
{if motorschweigen} > Der Junge, der umgekehrt war, ist vor zwei Wochen noch einmal gestartet. Diesmal hat der Motor gehalten.
{if m8_n1=0} > Der Wart putzt die Kanzel. Er putzt sie zweimal. Ren hat gehofft, dass er es nicht tut.
= 2
[koji rücken abend]
{if dannleb} > Am Rand des Platzes steht Kōji. Er hebt die Hand. Ren hebt seine.
{if !dannleb} > Am Rand des Platzes steht jemand. Er winkt nicht.
[zero52 steigt ruhig]
> Vier starten. Der Platz links neben Ren bleibt leer.
@mission m9
`,
m9_nach:`
{if m9_zug=ende} @scene m9_ende
= 1
[deckleute]
{if m9_zug=selbst} > Er hat gezogen, mit beiden Händen und mit den Füßen gegen das Brett. Unter ihm standen Männer und sahen nach oben. Keiner hat verstanden, warum sie noch leben.
{if m9_zug=hand} > Seine Hände haben gezogen. Er selbst hat zugesehen. Unter ihm standen Männer und sahen nach oben, und er sah ihre Gesichter.
{if m9=down} > Die Schiffe hat er nur von weitem gesehen. Die Bombe fällt ins Wasser, dann er. Fischer aus Lubang ziehen ihn heraus. Sie fragen nichts.
{if m9=down} -> wasser
= 1
[motorlauf]
> Der Wart lässt den Motor laufen, eine Viertelstunde lang. Alle hören zu. Er läuft wie eine Nähmaschine.
-> frage
:wasser
= 1
[mabalacat abend]
> Drei Tage später bringt ihn ein Lastwagen zurück. Auf seinem Bett liegt schon eine andere Decke.
-> frage
:frage
= 2
[otaka nah kalt]
otaka: Nun?
[ren nah müde links]
ren: Der Motor hat ausgesetzt, Herr Kapitän. Mehrmals.
= 2
{if motorluege} [koji nah ernst]
{if motorluege} > Lange ist es still. Dann tritt der Junge vor, der im Oktober umgekehrt ist. „Ich habe es beim Start gehört. Mehrmals.“ Seine Stimme zittert nicht. Kōji sieht auf seine Schuhe.
{if !motorluege} [koji nah trauer]
{if !motorluege} koji: Ich habe ihn beim Start gehört, Herr Kapitän. Er lief unrund.
[ren augen müde]
{if motorluege} ren (denkt): Eine Lüge im Oktober. Eine im Dezember. So hält man Menschen am Leben.
{if !motorluege} ren (denkt): Er lügt für mich. Er sieht mich nicht an dabei. Ich ihn auch nicht.
= 1-2
[baracke]
> Rückkehrer essen am Ende des Tisches. Niemand sagt es. Es rückt nur keiner mehr zur Seite.
[otaka halb müde]
otaka: Ein Telegramm. Über Tokio fliegen jetzt die großen Bomber. Man braucht Leute, die noch fliegen können. Atsugi.
[otaka nah kalt]
otaka: Ich übernehme dort das Kommando. Ihr Freund wird mein Adjutant. Wir bleiben also beisammen, Takigawa.
= 1 dunkel
[brief #3a3f4c]
> Ōtaka schiebt ihm den Brief über den Tisch. „Verbrennen Sie das.“
? Den Brief verbrennen. -> feuer {pflicht+1, set briefverbrannt}
? So tun, als ob, und ihn behalten. -> behalten {herz+1, akane+1, set briefbehalten}
:feuer
= 2 dunkel
[ren augen trauer]
> Das Papier wird schwarz, vom Rand her. „Liebe Akane“ brennt zuletzt.
[otaka profil müde]
otaka: Es wäre für alle besser gewesen, Sie hätten nie schreiben gelernt.
-> heim
:behalten
= 2 dunkel
[ren augen ernst]
> In der Schale brennt ein alter Wetterbericht. Der Brief liegt unter dem Hemd, neben dem roten Faden.
[otaka profil müde]
> Ōtaka sieht in die Flamme. Vielleicht hat er es gesehen. Er sagt nichts.
-> heim
:heim
= 1 dunkel
[schwarz]
> Atsugi liegt bei Tokio. Zum ersten Mal seit langem fliegt Ren in Akanes Richtung.
> Über der Stadt ziehen silberne Maschinen, so hoch, dass man sie erst hört, wenn sie schon vorbei sind.
@ende m9
`,
m9_ende:`
= 1 dunkel
[sumida]
> Tokio, Fukagawa. Januar 1945. Am Kanal hängt noch Stoff. Niemand hat ihn abgeholt.
= 2
[kiste]
> Ein Bote bringt eine Kiste aus weißem Holz. Sie wiegt nichts. Darin liegt ein Blatt mit seinem Namen.
[akane nah trauer]
> Ein Bericht liegt bei, in schöner Handschrift. „Er hat gelächelt.“
akane: Das ist nicht wahr. Er lächelt nie, wenn er Angst hat.
= 1-2 dunkel
[akane augen weint]
akane: Rot sieht man auch im Dunkeln. Das habe ich ihm gesagt. Ich habe es ihm doch gesagt.
[koji profil trauer nacht]
> In Atsugi sitzt Kōji vor einem leeren Blatt. „Liebe Akane“, schreibt er. Weiter kommt er in keiner Nacht.
[meer]
> Der Träger ist am selben Abend weitergefahren.
= 1 dunkel
[schwarz]
> Der Krieg dauert noch sieben Monate.
@ende m9x
`,
m10_vor:`
= 1
[fuji]
> Atsugi, südwestlich von Tokio. 26. Dezember 1944. An klaren Tagen steht der Fuji am Ende der Startbahn, als gehöre er zum Flugplatz.
= 1
[riesen]
> Mittags kommen sie. Neuntausend Meter hoch, silbern, jeder mit vier weißen Streifen. Die Granaten der Flak platzen weit darunter.
> Man hört sie erst, wenn sie schon vorbei sind.
= 2-1
[sho halb lacht flugheim]
sho: Herr Oberleutnant! Kusaka, aus Nagano! Sie erinnern sich?
[ren nah lächelt links]
ren: Elf Flugstunden.
[sho nah lächelt]
sho: Siebenundvierzig! Und eine eigene Jacke. Sie hat einem anderen gehört, die Ärmel sind zu kurz. Aber er braucht sie nicht mehr.
= 2
[otaka halb kalt]
otaka: In dieser Höhe hat eine Zero einen Anflug, höchstens zwei. Dann sind die Bomber über Tokio.
[otaka nah kalt]
otaka: Eine Zero, die schießt, trifft selten. Eine Zero, die nicht abdreht, trifft immer.
= 1-2
[brett]
> Die Einteilung für morgen. Hinter zwei Namen steht: Rammrotte. Waffen und Panzerung werden ausgebaut, damit die Maschinen hoch genug kommen.
[koji halb müde]
koji: Rammrotte eins: Fliegermaat Kusaka. Freiwillig.
[ren augen schreck]
{if dannleb} ren (denkt): Kōji liest es vor wie einen Wetterbericht. Er lebt, wie ich es gesagt habe. So sieht das aus.
{if gefragt} ren (denkt): Kōji liest es vor und sieht mich an. Diesmal fragt er wenigstens mit den Augen.
{if wortlos} ren (denkt): Seit Mabalacat haben wir kein Wort gewechselt. Jetzt liest er mir Namen vor.
= 1 dunkel
[mundharmonika]
> In der Nacht sitzt Shō auf den Stufen der Baracke und spielt das Lied aus Nagano. Er trifft jetzt jeden Ton.
? „Du gehst nicht. Ich rede mit Ōtaka.“ -> bitte {herz+1, set shobitte}
? „Bleib hinter mir. Wenn ich treffe, musst du nicht.“ -> hinter {pflicht+1, set shohinter}
? „Warum, Shō?“ -> warum {herz+1, set shofrage}
:bitte
= 2 dunkel
[sho nah ernst nacht]
sho: Bitte nicht, Herr Oberleutnant. Dann nehmen sie Morita. Der hat zwei Kinder.
[ren nah müde links nacht]
> Ren geht trotzdem. Ōtaka hört ihm zu bis zum Schluss. „Schön, dass Sie noch um jemanden bitten“, sagt er. Der Name bleibt stehen.
-> handschuh
:hinter
= 2 dunkel
[sho nah lächelt nacht]
sho: Dann treffen Sie bitte gut.
[ren nah ernst links nacht]
ren: Ich ziele auf die Motoren. Zwei müssen stehen, dann fällt er zurück. Und du bleibst hinter mir, bis ich etwas anderes sage.
-> handschuh
:warum
= 2 dunkel
[sho nah ernst nacht]
sho: In Nagano sagen sie, wir gewinnen. Wenn ich es nicht glaube, wofür stehe ich dann so früh auf?
[ren augen trauer links nacht]
ren (denkt): Darauf habe ich keine Antwort. Er ist neunzehn. Er wartet, ob ich eine habe.
-> handschuh
:handschuh
= 2-1 dunkel
[sho halb lächelt nacht]
sho: Können Sie die für mich aufheben? Oben friert sie an den Lippen fest. Ich habe es probiert.
[mundharmonika]
> Sie ist noch warm von seinen Händen. Ren gibt ihm dafür seine Handschuhe. Sie sind gefüttert, und sie sind Shō zu groß.
[zero52 steigt ruhig]
> 27. Dezember. Eine Stunde und zehn Minuten lang steigen sie. Bei minus fünfzig Grad wird das Öl zäh wie Honig.
@mission m10
`,
m10_nach:`
{if m10=down} -> schirm
= 1
[wolkenmeer]
> Auf dem Rückweg fliegt niemand links neben ihm. Und niemand rechts.
= 2
[otaka nah kalt]
{if m10=win} otaka: Ihre Bomber sind umgekehrt. Kusakas Bomber ist gefallen. Sehen Sie den Unterschied?
{if m10=lose} otaka: Ihre Schüsse haben niemanden aufgehalten. Kusaka hat jemanden aufgehalten.
[koji nah trauer]
{if m10=win} koji: Ich habe sie zurückgerufen, Ren. Ohne Befehl. Er hat gewusst, dass ich es nicht darf.
{if m10=lose} koji: Ich habe es nur vorgelesen. Es stand auf dem Zettel, und ich habe es vorgelesen.
-> abend
:schirm
= 1
[schirm]
> Ren kommt am Fallschirm herunter, durch die Wolken, eine Viertelstunde lang. Bauern ziehen ihn mit Heugabeln aus einem Baum, bis sie sein Gesicht sehen.
= 2
[ren nah müde links]
ren: Kusaka. Hat jemand Kusaka gesehen?
[koji nah trauer]
koji: Um zwölf Uhr achtzehn. Ein Bomber, eine Zero. Ich habe die Uhrzeit aufgeschrieben. Mehr weiß ich nicht.
-> abend
:abend
= 1-2
[baracke]
> Der Zweite aus der Rammrotte sitzt am Ofen. Sein Sauerstoff war vereist, er musste umkehren. Morgen ist er wieder eingeteilt.
[sho rücken flugheim]
> Am Haken hängt Shōs alte Jacke, die ihm gepasst hat.
[koji halb müde]
koji: Die Zeitung hat angerufen. Sie wollen ein Foto von ihm. Am liebsten eines, auf dem er lacht.
= 1
[brief #8fa0b0]
> „Heute sind wir mit den Kindern auf den Hof gegangen. Etwas Silbernes ist vom Himmel gefallen, ganz langsam, und die Kinder haben geklatscht.
> Dann fiel noch etwas, viel kleiner. Da habe ich auch geklatscht, Ren. Ich wusste nicht, was es war. Akane.“
= 1 dunkel
[mundharmonika]
> Jemand muss nach Nagano schreiben. Ōtaka hat einen fertigen Text. Ren nimmt ein leeres Blatt.
? „Er hat gefroren. Und er hat sich dafür entschuldigt.“ -> wahr {herz+1, set nagano=wahr}
? „Er hat nicht gelitten. Er war glücklich.“ -> mild {pflicht+1, set nagano=mild}
:wahr
= 2 dunkel
[ren nah ernst links nacht]
> Er schreibt, wie Shō gelacht hat, wie die Ärmel zu kurz waren und dass er der Beste auf der Mundharmonika war und nicht der Beste am Himmel. Dass er neunzehn war.
[koji nah ernst nacht]
koji: Das geht nicht durch die Zensur. Gib her. Ich stemple es selbst.
-> paket
:mild
= 2 dunkel
[ren nah müde links nacht]
> Er schreibt drei Zeilen. Sie klingen wie die von Ōtaka. Die Handschrift ist schlechter, das ist der ganze Unterschied.
[koji nah trauer nacht]
koji: Vielleicht wollen sie es so. Vielleicht muss man es irgendwem glauben dürfen.
-> paket
:paket
= 1
[nagano]
> Anfang Januar trägt der Postbote ein kleines Paket durch den Schnee. Er kennt diese Pakete. Er geht langsam.
> In Nagano nimmt eine Frau die Mundharmonika aus dem Papier. Sie bläst einmal hinein, ganz leise, um zu hören, ob noch etwas von ihm darin ist.
= 1 dunkel
[schwarz]
> Im Februar kommen andere Motoren. Sie kommen nicht von oben. Sie kommen tief, vom Meer her, und es sind Hunderte.
@ende m10
`,
m11_vor:`
= 1
[flugheim]
> Atsugi, 16. Februar 1945, sechs Uhr. Es ist so kalt, dass das Öl in den Kannen steht. Der Fuji ist noch da, dann schließen sich die Wolken, und es schneit ein wenig.
= 1 dunkel
[schwarz ~siren]
> Der Alarm kommt um sieben. Diesmal zählt niemand, wie hoch sie fliegen.
= 2-1
[koji halb schreck funkraum]
koji: Keine Bomber. Kleine. Einmotorige! Über Tateyama, über Mobara, über Yokosuka …
[otaka nah kalt]
otaka: Einmotorige fliegen nicht von den Marianen hierher.
[ren nah ernst links]
ren: Träger. Ihre Träger stehen vor Tokio.
= 1
[f4ud front formation]
!! ゴォォォ
> Seit fast drei Jahren war kein Trägerflugzeug über Tokio. Jetzt fallen sie zu Hunderten aus den Wolken, auf Flugplätze, auf Werke, auf alles, was sich bewegt.
= 2
[morita halb ernst flugheim]
> Obermaat Morita fliegt seit Januar links neben Ren. Er redet wenig. In seiner Mütze steckt ein Foto von zwei Mädchen.
[morita nah ruhig]
morita: Die Große ist acht. Sie ist mit der Schule auf dem Land. Die Kleine hat die Mütze bestickt. Das soll ein Kranich sein.
= 1
[bahnhof]
> Ueno, zur selben Zeit. Zweihundertzehn Kinder aus Fukagawa fahren aufs Land. Jedes trägt eine wattierte Haube gegen Splitter und ein Schild mit Namen und Blutgruppe.
> Man hat ihnen gesagt, es sei ein Ausflug. Die Kleinen glauben es.
= 1-2
[funkraum]
> Kōji hält einen Zettel von der Eisenbahn in der Hand. Er liest ihn zweimal.
[koji nah ernst]
koji: Ein Zug nach Norden, ab Ueno sechs Uhr vierzig. Kinder. Er ist schon hinter Ōmiya, und dort oben fliegen Corsairs die Gleise ab.
[otaka nah kalt]
otaka: Wir decken Flugplätze. Züge stehen nicht auf der Liste.
= 1
[ren augen ernst]
? „Dann verfliege ich mich. Nach Norden.“ -> irren {herz+1, set verflogen}
? „Kōji. Schreib ihn auf die Liste.“ -> liste {koji+1, set zugliste}
:irren
= 2
[otaka profil kalt]
otaka: Bei diesem Wetter kann das vorkommen, Oberleutnant.
[ren nah ernst links]
> Es ist das erste Mal, dass Ōtaka wegsieht. Ren wird nie erfahren, ob mit Absicht.
-> los
:liste
= 2
[koji augen ernst]
> Kōji nimmt den Bleistift. Unter die Flugplätze schreibt er eine Zeile, sauber wie alle anderen: Zug 311.
[koji nah müde]
koji: Ich habe in diesem Winter viele Namen auf Listen geschrieben. Das hier ist der erste, bei dem ich es gern tue.
:los
= 2v
[morita halb ernst haube flugheim]
morita: Herr Oberleutnant? Falls wir ihn finden: Ich gehe runter bis auf die Schornsteine, wenn es sein muss.
[zero52 steigt]
> Vier Zeros steigen in die Wolken. Eine davon hat einen bestickten Kranich an Bord.
@mission m11
`,
m11_nach:`
{if m11=down} -> feld
{if m11=lose} -> graben
= 1
[kinderzug]
> Hinter dem Fluss wird das Land hügelig. Die Lok pfeift noch einmal, lang, wie zum Gruß.
{if m11_n1} > Zweihundertzehn sind eingestiegen. Am Nachmittag steigen zweihundertzehn aus.
{if !m11_n1} > Ein Wagen ist ausgebrannt. Die Kinder daraus sitzen jetzt zu dritt auf einem Platz. Eine Lehrerin hat verbundene Hände.
= 2
[morita nah weint haube]
morita: Verzeihung, Herr Oberleutnant. Die Brille ist beschlagen.
[ren nah lächelt links haube]
ren: Meine auch.
-> urlaub
:graben
= 1 dunkel
[graben]
> Der Zug steht. Der Kessel zischt, bis er leer ist. Die Kinder liegen im Graben neben dem Gleis, die Hauben über den Ohren, wie sie es geübt haben.
> Die Lehrerin zählt. Dann zählt sie noch einmal.
= 2
[morita nah trauer haube]
morita: Wir waren da. Wir waren doch da.
[ren augen müde links]
ren (denkt): Zweihundertzehn stand auf dem Zettel. Niemand sagt mir die andere Zahl. Ich frage auch nicht.
-> urlaub
:feld
= 1
[kinderzug]
> Ren hat die Zero in ein Stoppelfeld gesetzt. Er sitzt auf der Tragfläche und hört den Zug, bevor er ihn sieht.
> Morita ist oben geblieben, allein, bis die Wolken wieder zu waren. Der Zug fährt langsam. Er fährt.
= 2
[ren nah müde links]
> Aus dem zweiten Wagen hängt ein rotes Tuch. Ren hebt die Hand. Niemand sieht den Mann im Feld.
[morita nah ernst flugheim]
morita: Ich habe Sie fallen sehen und bin beim Zug geblieben. Ich bitte um Strafe, Herr Oberleutnant.
> Ren schreibt in den Bericht: Auf Befehl.
:urlaub
= 1-2
[flugheim]
> Vier Tage später. Kōji legt Ren einen Schein auf den Tisch. Sechs Stunden Ausgang, gestempelt.
[koji nah ruhig]
koji: Sie ist nicht in der Schule. Frag im großen Theater nach ihr, hinten, am Bühneneingang. Mehr darf ich nicht sagen.
[ren nah ernst links]
{if kojifrage} ren: Woher weißt du, wo sie ist?
{if !kojifrage} ren (denkt): Er weiß, wo sie ist. Ich frage nicht, woher.
= 1
[theater]
> Die Sitze sind herausgerissen. Wo früher getanzt wurde, wächst eine Kugel aus Papier unter die Decke, zehn Meter hoch. Schülerinnen kriechen darauf herum wie auf einem Mond.
= 2-1
[haende]
> Maulbeerpapier, fünf Lagen, geklebt mit Brei aus Konjakwurzel. Zwölf Stunden am Tag. Die Lauge frisst die Haut von den Fingern.
[akane nah müde theater]
akane: Sieh nicht auf meine Hände.
[ren nah trauer links]
> Er sieht nur noch auf ihre Hände.
= 2
[mitsu halb lächelt theater]
mitsu: Das ist er! Der mit dem Himmel! Fräulein Seto, ich habe nur ein bisschen vom Kleister gegessen.
[akane nah lächelt]
akane: Mitsu ist neun, sie darf hier gar nicht arbeiten. Sie hält mir die Pinsel. Alle essen vom Kleister. Er macht satt, bis man aufsteht.
= 1-2
[bahnhof]
{if m11!=lose} akane: Mitsu sollte am Freitag mit dem Zug fort. Sie saß schon drin. Dann ist sie wieder ausgestiegen und die ganze Strecke zu mir gelaufen.
{if m11=lose} akane: Mitsu sollte am Freitag mit dem Zug fort. Sie ist wieder ausgestiegen. Der Zug … Man sagt uns nicht, was mit dem Zug ist.
[mitsu nah ernst]
mitsu: Mein Tuch ist mitgefahren. Das rote. Yoshiko winkt für mich, falls Sie vorbeifliegen.
[ren augen weint links]
{if m11!=lose} ren: Sie hat gewinkt.
{if m11=lose} ren (denkt): Ich habe kein Tuch gesehen. Nur den Dampf.
= 1
[akane nah ernst theater]
akane: Sie sagen uns nicht, wofür das ist. Etwas mit dem Wetter. Du kennst den Himmel, Ren. Wohin fliegt so etwas?
? „Nach Amerika. Mit Bomben daran. Der Wind da oben hört nicht auf.“ -> wahr {herz+1, akane+1, set ballonwahr}
? „Nach Osten. Weit hinaus. Mehr weiß ich nicht.“ -> halb {pflicht+1, set ballonhalb}
:wahr
= 2
[akane augen schreck]
akane: Dann kleben wir hier … Meine Mädchen kleben … Wer steht dort unten, wenn er ankommt?
[ren nah müde links]
ren: Ich weiß es nicht. Wer gerade da ist.
-> ballon
:halb
= 2
[akane augen ernst]
akane: Du siehst weg, wenn du lügst. Schon als Junge.
[ren nah müde links]
ren: Dann frag mich nicht noch einmal. Bitte.
:ballon
= 1 dunkel
[ballone]
> Derselbe Wind, der Shō von den Bombern weggeschoben hat, trägt sie über den Ozean. Neuntausend werden es am Ende sein.
> Im Mai liegt einer davon in einem Wald in Oregon. Eine Frau und fünf Kinder auf einem Ausflug werden ihn finden. Hier im Theater wird es niemand erfahren.
= 2-1
[pflaume]
> Draußen am Kanal. Es bleiben ihnen vierzig Minuten. Am kahlen Ast sitzen Knospen, hart wie Reiskörner.
{if verlobt} [akane halb ruhig]
{if verlobt} akane: Du sollst mich noch einmal fragen, habe ich gesagt. Im Frieden.
{if gewartet} [akane halb ruhig]
{if gewartet} akane: Du wolltest mich etwas fragen. Nach dem Krieg, hast du gesagt.
[ren nah ernst links]
ren: Ich glaube nicht mehr, dass er rechtzeitig kommt.
= 1
[akane nah weint]
akane: Dann frag jetzt.
!! 茜
= 2-1
[ren nah lächelt links]
ren: Heirate mich. Solange noch etwas steht.
[akane nah lächelt]
akane: Am zehnten März. Dann blühen die Pflaumen am Kanal.
[akane halb lacht]
akane: Es ist ein Samstag. Und die Großen aus der Sechsten kommen bis dahin vom Land zurück, zur Abschlussfeier. Sie werden schrecklich singen.
= 1
[kalender]
> Ein roter Kreis um eine Zehn.
? „Lasst die Kinder auf dem Land. Und geh zu ihnen.“ -> fort {herz+1, set gewarnt}
? Nichts sagen. Sie sieht so glücklich aus. -> nichts {akane+1, set nichtgewarnt}
:fort
= 2
[akane nah ernst]
akane: Die Kleinsten sind noch hier, Ren. Wer soll bei ihnen bleiben, wenn die Sirenen gehen?
[akane halb lächelt]
akane: Nach dem Zehnten. Dann gehe ich, wohin du willst.
-> koji
:nichts
= 2
[ren augen trauer links]
ren (denkt): Holz. Papier. Von hier bis zum Fluss ist alles Holz und Papier.
[akane halb lacht]
akane: Du schaust, als hättest du Zahnweh. So siehst du also aus, wenn du heiraten willst.
:koji
= 2
[koji nah schreck flugheim]
koji: Am zehnten. … Das ist schön. Das ist gut, Ren. Dann brauche ich ein sauberes Hemd.
[ren nah lächelt links]
ren: Ich habe mit Morita getauscht. Er bekommt den Zehnten für mich, ich die Nacht davor.
= 1 dunkel
[nacht]
> Achtzehn Tage. In der ersten Märzwoche fahren Züge nach Süden, voll mit Kindern, die nach Hause dürfen.
> Der Wind dreht auf Nord.
@ende m11
`,
m12_vor:`
= 1 dunkel
[nacht]
> Atsugi. Freitag, 9. März 1945, 22 Uhr. Seit dem Nachmittag Sturm aus Nord. An den Zelten schlagen die Leinen.
= 2-1
[kalender]
> Noch zwei Stunden bis zum Zehnten.
[ren nah lächelt links baracke]
ren: Um acht Uhr ist die Nachtbereitschaft vorbei. Um zehn geht der Zug nach Tokio.
[koji nah lacht baracke]
koji: Und ich trage seit einer Stunde ein sauberes Hemd unter der Kombination. Fass mich nicht an.
= 2
[ren halb ruhig links baracke]
ren: Akane schreibt, ihr Vater hat den Stoff selbst gefärbt. Er verrät nicht, welche Farbe.
[koji halb lächelt baracke]
koji: Rot natürlich. Der Mann kann nur Rot.
= 1
[brief #b0503c]
> Die Großen sind zurück. Sie singen schrecklich, wie ich gesagt habe. Mitsu hat das Blumentragen gegen elf Bewerberinnen gewonnen.
{if gewarnt} > Du hast gesagt, ich soll fort. Nach dem Zehnten, Ren. Ich habe schon gepackt.
{if nichtgewarnt} > Vater hat am Kanal ein Loch gegraben und nennt es einen Unterstand. Er ist sehr stolz darauf.
> Die Pflaume blüht. Sie hat nicht auf uns gewartet.
> Akane
= 2-1
[gekko nacht]
> Draußen steht die Gekkō, das Mondlicht. Zwei Motoren, zwei Mann. Hinter der Kanzel ragen drei Kanonenrohre schräg in den Himmel.
[morita nah ernst nacht]
morita: Die Besatzung liegt mit Fieber im Krankenzelt. Beide. Es gibt heute nur Sie, Herr Oberleutnant.
[ren nah ernst links nacht]
ren: Ich habe sie viermal geflogen. Bei Tag.
= 2
[koji nah ruhig nacht]
koji: Dann brauchst du jemanden, der hinten sitzt und nach oben schaut. Das kann ich. Ich zähle doch sowieso.
[ren halb lächelt links nacht]
ren: In dem Hemd?
= 1
[gekko oben nacht]
> Man schleicht sich unter den Bomber, bis er über einem steht wie ein Dach. Dann schießt man hinauf. Von unten ist er blind.
= 2 dunkel
[flugfeld nacht ~siren]
> 22 Uhr 30. Zwei Echos über der Halbinsel Bōsō. Voralarm. Start.
[koji profil müde haube cockpit nacht]
koji (funk): Sie drehen ab. Zurück aufs Meer. … Fliegen wir noch eine Runde über die Stadt, Ren. Ich will sehen, wo ich morgen tanzen soll.
@mission m12
`,
m12_nach:`
{if m12=down} -> feld
= 1 dunkel
[brandnacht]
> Sie landen um vier. Vom Platz aus, vierzig Kilometer weit weg, kann man bei dem Licht im Norden die Uhr lesen.
= 2
[koji nah müde haube rechts nacht]
{if m12=win} koji: Wir haben getroffen. Und es kamen fast dreihundert. Ich habe es aufgeschrieben, und dann habe ich das Blatt angesehen.
{if m12=lose} koji: Keiner. Wir haben hinaufgeschossen, und keiner ist gefallen. Es hätte nichts geändert, Ren. Hörst du? Nichts.
[ren augen müde links]
ren (denkt): An der Haube klebt etwas. Papier. Ein verkohltes Stück Schiebetür.
= 1
[lkw]
> Um fünf hält ein Löschzug am Tor, auf dem Weg nach Norden. Niemand fragt die beiden, warum sie aufsteigen.
-> stadt
:feld
= 1 dunkel
[brandnacht]
> Ein Acker östlich des Arakawa. Die Gekkō liegt auf dem Bauch, ein Motor tickt noch. Der Westen ist hell wie ein Morgen, der nicht aufhört.
= 2
[koji nah schreck rechts nacht]
koji: Bist du ganz? Ich bin ganz. Sogar das Hemd.
[ren nah ernst links nacht]
ren: Dort drüben ist die Brücke. Von hier sind es sechs Kilometer.
= 1
[lkw]
> An der Brücke hält ein Löschwagen ohne Wasser. Der Fahrer sieht ihre Fliegerstiefel an und rückt zur Seite.
:stadt
= 1
[asche]
> Samstag, 10. März 1945. Fukagawa.
= 2-1
[ascheboden]
> Es gibt keine Straßen mehr, nur noch Richtungen. Unter den Sohlen knirschen Dachziegel. Es ist sehr still.
[ren halb müde links asche]
ren: Hier war der Tofuladen. Oder dort.
[koji halb trauer asche]
koji: Geh in der Mitte, Ren. Schau nicht in den Kanal.
= 1 dunkel
[kanal]
> Wer dem Feuer entkommen wollte, ist zum Wasser gelaufen. Alle sind zum Wasser gelaufen.
= 2-1
[helling]
> Die Werft. Zwei Reihen verkohlter Pfosten. Dazwischen die Nägel eines Bootes, in der Form eines Bootes.
[ren augen trauer links]
ren (denkt): Seine Axt. Der Stiel ist fort. Er hat das Boot nie zugedeckt.
[koji nah weint asche]
koji: Er war nicht weit weg. Sie haben ihn schon … Der Mann mit der Liste sagt, er hat ihn gekannt. Es tut mir leid. Ren, es tut mir so leid.
= 1
[pflaumeasche]
> Von der Färberei steht der große Bottich. Das Wasser darin ist verkocht. Am Boden liegt eine Kruste, rot.
= 2
[ren nah trauer links asche]
ren: Herr Seto?
[koji halb trauer asche]
koji: Vor dem Unterstand. Er hat ihn für die Nachbarn offen gehalten.
= 1
[schulruine]
> Die Schule ist aus Beton. Deshalb sind alle hierher gelaufen.
= 2-1
[schulruine nah]
> Im Hof haben Soldaten Tücher ausgebreitet, lange Reihen. Die Fenster sind geschmolzen und an der Wand heruntergelaufen.
[ren nah schreck links asche]
ren: Seto Akane. Die Lehrerin. Wo ist sie? Wo sind die Kinder?
[koji nah ernst asche]
koji: Der Gefreite sagt, aus dem Haus ist niemand gekommen. Er sagt auch, er war nicht dabei.
? Jedes Tuch anheben. Bis er es weiß. -> suchen {herz+1, set gesucht}
? Er kann es nicht. Kōji geht für ihn. -> nichtsuchen {koji+1, set nichtgesucht}
:suchen
= 1 dunkel
[tuecher]
> Es dauert zwei Stunden. Er deckt jeden wieder zu. Bei den Kleinen zieht er das Tuch gerade.
= 2
[ren nah müde links asche]
ren: Sie ist nicht dabei. Mitsu auch nicht.
[koji nah trauer asche]
koji: Ren. Es sind die, die man noch gefunden hat.
-> fort
:nichtsuchen
= 1 dunkel
[tuecher]
> Er bleibt am Tor stehen und sieht auf seine Stiefel. Kōji geht die Reihen ab. Er zählt, weil er nicht anders kann. Dann hört er auf.
= 2
[koji nah weint asche]
koji: Ich habe sie nicht gefunden. Ich weiß nicht, ob ich sie erkannt hätte. Das ist die Wahrheit.
[ren augen trauer links]
ren (denkt): Er hat für mich hingesehen. Das Hemd ist grau bis zum Kragen.
:fort
= 1
[amulett]
> In der Tasche das Amulett. Der rote Faden hat sich gelöst. Er bindet ihn neu, es dauert lange, die Finger wollen nicht.
= 1-2
[kototoi]
> Am Nachmittag, die Kototoi-Brücke. Eine Menge, so still wie der ganze Tag. Dann nicht mehr.
[tom nah schreck asche]
!! ドッ
[ren augen zorn links]
ren (denkt): Ein Amerikaner. Die Frau mit der Stange war unsere Nachbarin.
= 2
[koji halb ernst asche]
{if m12=win} koji: Der Fallschirm ist gegen eins über Mukōjima heruntergekommen. … Gegen eins, Ren. Da haben wir einen getroffen.
{if m12=lose} koji: Die Flak hat seine Maschine erwischt, sagen sie. Er hängt seit heute Nacht in einem Telegrafenmast.
{if m12=down} koji: Der Fallschirm ist gegen eins heruntergekommen. Da standen wir schon auf dem Acker.
[ren profil kalt links asche]
ren (denkt): Ich könnte weitergehen. Niemand würde mich je danach fragen.
? In die Luft schießen. -> schuss {pflicht+1, set tomschuss}
? Ohne Waffe hineingehen, sich davorstellen. -> davor {herz+1, set tomdavor}
:schuss
= 1 dunkel
[schwarz ~peng]
!! パン
> Zum ersten Mal an diesem Tag sehen ihn alle an.
-> gefangen
:davor
= 1
[ren nah ernst links kototoi]
> Die Stange trifft ihn an der Schulter. Er bleibt stehen. Die Nachbarin sieht die Uniform, dann das Gesicht. Er weint, und er merkt es nicht.
= 1 dunkel
[schwarz ~peng]
!! パン
> Erst dann hebt Kōji die Pistole und schießt in die Luft.
:gefangen
= 2-1
[ren nah zorn links asche]
ren (ruft): Dieser Mann ist Gefangener der Kaiserlichen Marine! Zurück!
[kototoi nah]
> Sie weichen, einen Schritt, dann noch einen. Es wird gestoßen. Etwas reißt, ein dünner Faden. Er spürt es nicht.
[koji nah ernst asche]
koji: Die Militärpolizei steht drüben am Ufer. Wenn die ihn bekommen, lebt er bis morgen.
= 1
[ren nah müde links lkw]
ren: Er kommt nach Ōfuna. Ins Verhörlager der Marine. Es ist kein guter Ort. Aber sie führen eine Liste.
= 2
[tom nah müde]
tom: Weller. Thomas. Lieutenant. … Navigator. Ohio.
[tom augen trauer]
tom: Naze? … Warum?
= 1
[ren nah trauer links asche]
ren: Weil heute Nacht genug Menschen gestorben sind.
= 2
[tom halb müde lkw]
> Er ist dreiundzwanzig. Er hat den Weg hierher berechnet, auf die Minute. Er sieht die ganze Fahrt über nur auf den Boden des Wagens.
[koji profil müde lkw]
{if zugliste} koji: Ich habe eine Zeile frei, auf meiner Liste. Unter dem Zug. Einer. Ich schreibe: einer.
{if !zugliste} koji: Einer. An so einem Tag, Ren. Einer lebt.
= 1 dunkel
[amulettasche]
> Auf der Brücke wird es dunkel. Die Leute sind fort. Der Wind schiebt Asche über das Pflaster.
> Er merkt es erst Tage später.
@ende m12
`,
m13_vor:`
= 1 dunkel
[asche]
> Seit dem Zehnten sind drei Tage vergangen. Er hat keinen davon gemerkt.
= 2-1
[leeretasche]
> In der Nacht greift er in die Tasche, wie jede Nacht. Dort ist ein roter Faden. Sonst nichts.
[ren augen schreck links]
ren (denkt): Die Brücke. Es liegt auf der Brücke.
[ren halb trauer links nacht]
ren (denkt): Ich habe nicht einmal das behalten.
= 1
[büro]
> Am Morgen legt er Ōtaka ein Gesuch auf den Tisch. Die Marine sammelt ihre erfahrenen Piloten für eine neue Gruppe im Westen. Er hat den Grund frei gelassen.
= 2
[otaka nah kalt]
otaka: Sie bitten nicht um einen besseren Jäger, Takigawa. Sie bitten um einen Ort, an dem Sie niemand kennt.
[ren nah kalt links büro]
ren: Ist das ein Hinderungsgrund?
= 1
[otaka profil müde büro]
> Ōtaka unterschreibt. Es dauert länger als sonst.
= 2-1
[flugheim]
> Kōji bleibt in Atsugi. Ein Adjutant sortiert Post, füllt Listen aus und darf nicht fort.
[koji nah trauer flugheim]
koji: Schreibst du? Ich bin der, der hier die Post bekommt. Es wäre sehr peinlich, wenn nichts käme.
[ren profil kalt links flugheim]
ren: Pass auf dich auf.
= 1 dunkel
[schwarz]
> Früher hätte er gelacht.
= 1
[matsuyama]
> Matsuyama auf Shikoku, 14. März 1945. Hier ist Frühling. Unter der Burg blüht der Raps, und niemand hat die Stadt angerührt.
= 1-2
[shidenkai nah]
> Die Shiden-Kai. Vier Kanonen, fast zweitausend PS, Panzerglas. Und Klappen, die in der Kurve von selbst ausfahren.
[natsume nah ernst matsuyama]
natsume: Oberfeldwebel Natsume. Seit China dabei. Ich habe elf Rottenführer überlebt. Nehmen Sie es nicht persönlich.
[iwase nah lacht matsuyama]
iwase: Iwase, aus Osaka! Das Funkgerät geht, Herr Oberleutnant. Es geht wirklich! Ich habe gestern den Wetterbericht gehört!
= 2
[kuri nah schreck matsuyama]
kuri: Kuriyama. Alle sagen Kuri. Ich bin achtzehn. … Stimmt es, dass Sie in Rabaul waren?
[ren nah kalt links matsuyama]
ren: Es stimmt. Fliegen Sie dicht bei Natsume.
= 1
[schwarmtafel]
> Der Kommandeur duldet keine Einzelkämpfer mehr. Vier Maschinen, zwei Rotten, ein Schwarm. Keiner greift allein an, keiner fliegt allein heim.
= 2-1
[iwase halb lächelt baracke]
iwase: Jeder von uns schreibt am Sonntag einen Brief. Haben Sie jemanden, Herr Oberleutnant?
[kuri halb lächelt baracke]
kuri: Meine Mutter schreibt zurück, ich soll warme Socken tragen. Im Flugzeug.
[ren augen müde links]
ren (denkt): Sie sehen mich an wie Shō. Alle drei.
? „Nein.“ -> nein {set niemand}
? „Ich hatte.“ -> hatte {herz+1, set hatte}
:nein
= 2
[ren nah kalt links baracke]
ren: Nein.
[natsume nah ernst baracke]
natsume: Iwase. Hol Tee.
-> morgen
:hatte
= 2
[ren nah trauer links baracke]
ren: Ich hatte. Bis zum Zehnten.
[natsume nah müde baracke]
natsume: … Dann fliegen wir an Ihrer Seite etwas dichter, Oberleutnant. Mehr weiß ich nicht.
:morgen
= 1 dunkel
[dämmerung]
> Montag, 19. März 1945. Vor Sonnenaufgang starten die Aufklärer. Um zehn vor sieben meldet einer von ihnen die Trägerflugzeuge, südlich von Shikoku, auf Nordkurs.
> Man hört ihn noch einmal. Dann nicht mehr.
= 2-1
[matsuyama ~siren]
> Vierundfünfzig Maschinen stehen bereit, mit laufenden Motoren.
[kuri nah schreck haube cockpit]
kuri (funk): Herr Oberleutnant? Ich bleibe an Ihrem Flügel. Egal wohin.
[ren profil kalt haube links cockpit]
ren (denkt): Sag das nicht. Nicht zu mir.
= 1
[shidenkai steigt formation]
> Sie steigen gegen die Sonne. Unter ihnen tausend Inseln, dahinter Kure, der Hafen, in dem alles liegt, was von der Flotte noch übrig ist.
@mission m13
`,
m13_nach:`
{if m13=down} -> schirm
{if m13_weg=weiter} -> weiter
= 1
[kure]
> Kure brennt an vielen Stellen. Aber die Schiffe liegen noch, wo sie lagen.
{if m13=win} > Getroffen sind fast alle, gesunken ist keines. Fahren kann auch keines. Es ist kein Öl da.
{if m13=lose} > Zu viele sind getroffen. Gesunken ist keines, das Wasser ist zu flach. Man wird sie im Hafen stehen lassen, als Flakstellungen.
= 2-1
[matsuyama]
> Matsuyama. Er hat umgedreht. Er weiß selbst nicht genau, wer da den Knüppel gezogen hat.
[kuri nah lacht matsuyama]
kuri: Sie haben auf uns gehört! Ich meine … Herr Oberleutnant. Danke, Herr Oberleutnant.
[natsume nah müde matsuyama]
natsume: Der Helldiver war ein Köder für einen, der ihn haben wollte. Da oben saßen noch zwei. Sie haben sie nicht gesehen, oder?
= 1
[ren nah kalt links matsuyama]
ren (denkt): Doch. Ich habe sie gesehen.
-> leer
:weiter
= 1 dunkel
[meer]
> Vor einer kleinen Insel in der Inlandsee treibt ein Ölfleck. Ein Fischer hat eine Fliegerhaube gefunden. Er bringt sie bis ans Tor.
= 2-1
[matsuyama]
> Ren landet als Letzter. Er rollt zu dem Platz, an dem vier Maschinen stehen sollen.
[ren augen schreck links]
ren (denkt): Er hat gesagt: egal wohin.
[iwase halb trauer matsuyama]
{if m13_iwase} iwase: Er hat Sie noch gewarnt. Haben Sie es gehört? … Hinter uns, hat er gesagt.
{if !m13_iwase} > Der Mechaniker wartet mit dem Bremsklotz in der Hand. Er weiß nicht, wohin damit.
{if !m13_natsume} -> brief
= 1
[natsume nah zorn matsuyama]
natsume: Der Befehl hieß: zurück. Wenn Sie sterben wollen, Takigawa, dann tun Sie es allein. Der Junge wollte nicht.
:brief
= 1
[leererbrief]
> Jemand muss an die Mutter schreiben. Auf Kuris Bett liegen zwei Paar warme Socken, noch zusammengerollt.
? Er schreibt, wie es war. -> wahr {herz+1, set kuriwahr}
? Er schreibt, es sei schnell gegangen. -> mild {pflicht+1, set kurimild}
:wahr
= 1
[ren halb trauer links baracke]
> „Ihr Sohn hat mich gewarnt. Ich habe nicht auf ihn gehört. Er war bis zuletzt an meinem Flügel.“
-> leer
:mild
= 1
[ren halb müde links baracke]
> „Es ging schnell. Er hat nichts gemerkt.“ Ren hat den Satz schon oft gelesen. Er weiß jetzt, wer so etwas schreibt.
-> leer
:schirm
= 1
[kure]
> Ein Kutter der Werft zieht ihn aus dem Hafenbecken von Kure, zwischen Schiffen, die nicht mehr fahren.
= 2
[ren nah kalt links meer]
ren (denkt): Wieder nicht.
[kuri nah weint matsuyama]
kuri: Wir haben Ihren Schirm gesehen! Ich habe es gleich gesagt. Ich habe gesagt, er kommt wieder.
:leer
= 1
{if m13_natsume&m13_iwase&m13_kuri} [vierstuhl voll]
{if !m13_natsume} [vierstuhl]
{if m13_natsume&!m13_iwase} [vierstuhl]
{if m13_natsume&m13_iwase&!m13_kuri} [vierstuhl]
{if m13_natsume&m13_iwase&m13_kuri} > Am Abend stehen vier Schalen auf dem Tisch. In der ganzen Gruppe fehlen dreizehn Mann. Dieser Tisch ist voll.
{if m13_natsume&m13_iwase&!m13_kuri} > Am Abend stehen vier Schalen auf dem Tisch. Niemand nimmt die vierte weg.
{if !m13_natsume&m13_iwase} > Am Abend stehen vier Schalen auf dem Tisch. Natsume hatte immer am Fenster gesessen. Niemand setzt sich dorthin.
{if !m13_iwase&m13_natsume} > Am Abend stehen vier Schalen auf dem Tisch. Es ist sehr ruhig ohne Iwase. Das hätte ihn gekränkt.
{if !m13_natsume&!m13_iwase} > Am Abend stehen vier Schalen auf dem Tisch. Natsume. Iwase. Der Koch hat noch keine neue Liste.
= 2-1
[tuer]
> Hinter der Tür wird gelacht. Als Ren sie öffnet, reden sie leiser. Das tun sie jetzt immer.
[ren nah kalt links baracke]
ren (denkt): Sie haben Angst. Nicht vor den Amerikanern.
[nacht]
> Draußen wird seine Maschine neu munitioniert. Neunhundert Schuss.
? Sich an den Tisch setzen. -> tisch {herz+1, set amtisch}
? Zur Maschine gehen. -> maschine {pflicht+1, set zurmaschine}
:tisch
= 1
[ren halb müde links baracke]
> Er setzt sich. Niemand weiß, was man sagt. Jemand schiebt ihm eine Schale hin. Der Tee ist kalt, und er trinkt ihn aus.
-> atsugi
:maschine
= 1 dunkel
[shidenkai nah nacht]
> Er schläft unter der Tragfläche. Dort muss niemand leiser sprechen.
:atsugi
= 1
[flugheim]
> Atsugi, Anfang April. Der Adjutant sortiert die Post.
= 1-2
[umschlag]
> Ein Umschlag aus Nagano, gestempelt im März. An Herrn Oberleutnant Takigawa Ren. Die Schrift ist schief, als hätte jemand den Pinsel mit der falschen Hand gehalten.
[koji augen schreck]
> Er dreht ihn um und liest den Absender.
[koji nah schreck baracke]
> Er liest ihn noch einmal.
= 1
[umschlag jacke]
> Kōji steckt den Brief in seine Jacke. Er sagt niemandem etwas.
@ende m13
`,
m14_vor:`
= 1
[kanoya]
> Kanoya, am Südende von Kyūshū, 4. April 1945. Die Gruppe ist hierher verlegt worden, näher an Okinawa. Neben der Piste blühen die Kirschen.
= 2-1
[zero steigt formation]
> Jeden Tag landen Maschinen aus dem Norden. Alte, geflickte. Manche Piloten haben noch nie über Wasser navigiert. Sie sind sehr jung und sehr höflich.
{if !m13_natsume} [ren augen kalt links]
{if !m13_natsume} ren (denkt): Diese Höflichkeit kenne ich.
{if m13_natsume} [natsume nah ernst kanoya]
{if m13_natsume} natsume: Starren Sie nicht hin, Oberleutnant. Die merken das.
[ren nah kalt links kanoya]
ren (denkt): Keiner von ihnen fragt nach einem Fallschirm.
= 1
[kuze nah lächelt kanoya]
> Der Wart seiner Shiden-Kai heißt Kuze. Er spricht mit Motoren, und wenn es sein muss, auch mit Offizieren.
= 2
[kuze nah ernst kanoya]
kuze: Sie fliegen über die Flotte, hört man. Über die Yamato.
[ren nah kalt links kanoya]
ren: Das ist geheim. Wer sagt so etwas?
= 1-2
[kuze nah lächelt kanoya]
kuze: Mein Sohn. Isamu, neunzehn. Er kocht auf ihr Reis für dreitausend Mann. Im Februar hat er geschrieben, er habe jetzt den größten Topf der Marine. Seitdem nichts.
[huelse]
> Eine Meldehülse. Man wirft sie aus dem Flugzeug, wenn der Funk schweigen muss. Kuze hat ein rotes Band daran genäht.
[kuze augen müde]
kuze: Da steht nur drin, dass seine Mutter gesund ist. Und wo der Hausschlüssel liegt.
? Die Hülse nehmen. -> ja {herz+1, set kuzeja}
? „Ich bin kein Briefträger.“ -> nein {pflicht+1, set kuzenein}
:ja
= 1
[ren nah ernst links kanoya]
ren: Schürze?
kuze: Weiß. Er verliert sie ständig. Sie erkennen ihn daran, dass er winkt. Er winkt allem, was fliegt.
-> sechster
:nein
= 1
[kuze nah müde kanoya]
> Kuze nickt. Am nächsten Morgen steckt die Hülse neben dem Sitz, sauber festgeklemmt. Keiner von beiden sagt etwas dazu.
:sechster
= 1
[yamatosee abend]
> 6. April. Am Nachmittag läuft sie aus. Ein Schlachtschiff, ein Kreuzer, acht Zerstörer. Das Öl, sagt man, reicht für einen Weg.
= 2
[ren profil kalt links baracke]
ren (denkt): Vater baut Boote, die zurückkommen. Alles andere, sagt er, ist nur Holz auf dem Wasser.
[ren nah müde links baracke]
ren (denkt): Wie nennt er dann das da?
= 1
[schwarmtafel]
> Der Jagdschutz: von sechs bis zehn Uhr. Danach nichts. Rens Schwarm fliegt zuletzt, mit Zusatztanks. Er soll bleiben, solange der Treibstoff reicht. Dann soll er umkehren.
= 2-1
[dämmerung]
> 7. April 1945.
[ren augen müde links]
> Auf den Tag genau vor zwei Jahren ist er zum ersten Mal mit Kōji nach Guadalcanal geflogen. Er zählt nach, wer von damals noch lebt.
[ren nah kalt links kanoya]
> Er braucht dafür eine Hand.
@mission m14
`,
m14_nach:`
{if m14=down} -> oel
{if m14=lose} -> wasser
= 2 dunkel
[shidenkai steigt formation ruhig]
> 14:23 Uhr. Die Küste ist schon in Sicht. Hinter ihnen wird es hell.
[ren augen schreck links]
> Kein Ton. Der Ton braucht noch lange.
-> saeule
:wasser
= 1
[meer]
> Der Motor bleibt stehen, vierzig Kilometer vor der Küste. Er setzt die Maschine auf das Wasser. Ein Fischer zieht ihn an der Schwimmweste ins Boot.
= 2
[ren nah müde links meer]
ren (denkt): Ich wollte nicht weg. Das ist kein Befehl, den man melden kann.
[ren augen schreck links]
> Der alte Mann rudert nicht mehr. Er sieht an Ren vorbei, nach Südwesten.
-> saeule
:oel
= 1 dunkel
[oelmeer]
> Er treibt zwischen Männern, die alle dieselbe Farbe haben. Das Öl ist überall. Jemand singt. Jemand anders bittet ihn, leiser zu singen.
= 2
[ren nah schreck links meer]
ren (denkt): Wo ist sie? Sie war doch eben noch da. Man kann so etwas Großes nicht verlieren.
[ren augen weint links]
> Jemand schiebt ihm ein Stück Holz hin. Es ist die Tür von einem Vorratsschrank. Die Hand trägt einen weißen Ärmel. Dann ist sie weg.
:saeule
= 1
[saeule ~blast]
> Eine Säule aus Rauch, höher als die Wolken. Man sieht sie bis nach Kagoshima, erzählt man später.
= 1 dunkel
[schwarz]
> 3.332 Mann waren an Bord. Etwa 270 leben noch.
{if m14=down} -> zurueck
= 1
[kanoya regen]
> Kanoya, am Abend. Es regnet auf die Kirschblüten. Der Befehl ist kurz: Über das Schiff wird nicht gesprochen.
-> zaehlen
:zurueck
= 1
[kanoya]
> Ein Zerstörer hat sie aufgelesen, nachts, ohne Licht. Die Überlebenden bringt man fort, damit sie nichts erzählen. Ren darf nach zwei Tagen zurück nach Kanoya. Auch er darf nichts erzählen.
:zaehlen
= 2
[ren profil kalt links kanoya]
{if m14_n2} ren (denkt): Vier Torpedos habe ich gezählt. Höchstens vier. Es waren noch so viele übrig.
{if !m14_n2} ren (denkt): Irgendwann habe ich aufgehört, die Blasenbahnen zu zählen.
{if !m13_kuri} [ren nah müde links kanoya]
{if !m13_kuri} ren (denkt): Kuri hätte gefragt, wie man dreitausend Briefe schreibt.
{if m13_kuri} [kuri nah trauer kanoya]
{if m13_kuri} kuri: Dreitausend, Herr Oberleutnant. Wer schreibt denn dreitausend Briefe?
= 1
[kuze nah lächelt kanoya]
kuze: Und? Ist sie wirklich so groß?
= 2
{if m14_n1} [ren nah ernst links kanoya]
{if m14_n1} ren: Einer mit weißer Schürze hat sie aufgehoben. Er hat gewinkt. Mit beiden Armen.
{if !m14_n1} [ren nah trauer links kanoya]
{if !m14_n1} ren: Die Hülse ist nicht angekommen. Es tut mir leid.
{if m14_n1} [kuze nah weint kanoya]
{if m14_n1} kuze: Das ist er. Sehen Sie? Das ist er!
{if !m14_n1} [kuze nah lächelt kanoya]
{if !m14_n1} kuze: Ach, das macht nichts. Er weiß ja, wo der Schlüssel liegt.
= 1
[kuze nah lächelt kanoya]
kuze: Und wann läuft sie wieder ein?
? „Sie läuft nicht mehr ein.“ -> wahr {herz+1, set kuzewahr}
? Schweigen. Es ist ein Befehl. -> stumm {pflicht+1, set kuzestumm}
:wahr
= 2-1
[ren nah trauer links kanoya]
ren: Sie läuft nicht mehr ein, Kuze.
[kuze augen schreck]
> Der Wart nimmt einen Schraubenschlüssel vom Tuch und wischt ihn ab. Er wischt sehr lange.
[kuze nah weint kanoya]
kuze: Danke, Herr Oberleutnant. Ich hätte sonst jeden Tag gefragt.
-> nacht
:stumm
= 1-2
[ren nah kalt links kanoya]
ren: Das darf ich nicht sagen.
[kuze nah lächelt kanoya]
kuze: Natürlich. Ist ja geheim. Dann wird es wohl noch dauern.
[ren augen trauer links]
> Von da an fragt Kuze jeden Morgen, ob es etwas Neues gibt.
:nacht
= 1 dunkel
[huelse nacht]
> In dieser Nacht näht Kuze ein neues rotes Band. Er sagt, man wisse nie, wer noch etwas zu verschicken habe.
= 1
[flugheim]
> Atsugi, Mitte April. Wieder ein Umschlag aus Nagano.
= 1-2
[umschlag gerade]
> Die Schrift ist gerader geworden. Jemand hat mit der linken Hand geübt.
[koji nah trauer baracke]
koji (denkt): Wenn er es weiß, kommt er. Ohne Befehl. Und dann stellen sie ihn an die Wand.
[koji augen kalt]
koji (denkt): Das ist der Grund. Das ist der ganze Grund.
= 1
[umschlag jacke]
> Er schiebt den zweiten Brief zu dem ersten. Beide sind ungeöffnet. Beide sind schwerer, als Papier sein sollte.
@ende m14
`,
m15_vor:`
= 1
[zweige]
> Kanoya, 11. April 1945. Bei jedem Start stehen sie am Rand der Piste, eine ganze Schulklasse. Sie waschen hier Wäsche und stopfen Strümpfe. Man hat ihnen gesagt, sie sollen winken.
= 2-1
[kanoya]
> Die Angriffe haben jetzt Nummern und einen schönen Namen: Kikusui. Schwimmende Chrysanthemen. Die erste begann am Tag, bevor die Yamato sank.
{if m13_natsume} [natsume nah ernst kanoya]
{if m13_natsume} natsume: Wenn sie etwas nach Blumen nennen, Oberleutnant, zählt besser keiner nach.
{if !m13_natsume} [ren nah kalt rechts kanoya]
{if !m13_natsume} ren (denkt): Wenn sie etwas nach Blumen nennen, soll niemand nachzählen.
[ren nah ernst links baracke]
> Rens Befehl: vorausfliegen. Die Kolonne bis zu den Vorposten führen. Dort umkehren. Seine Maschine wird noch gebraucht.
= 1-2
[toda nah lächelt kanoya]
toda: Toda, Herr Oberleutnant. Literatur, viertes Semester. Ich fliege morgen hinter Ihnen.
[ren nah ernst links kanoya]
ren: Wie viele Stunden haben Sie?
[toda augen ruhig]
toda: Zweiundvierzig. Über Wasser keine. Man hat uns gesagt, wir sollen einfach Ihnen nachfliegen.
= 1
[toda nah ernst kanoya]
toda: Man sagt, Sie kommen immer zurück. Da habe ich mir gedacht … Es ist ein Brief an meine Mutter. Der Zensor lässt nur Sätze durch, die man auch an eine Wand schreiben könnte.
= 2
[ren nah ernst links kanoya]
ren: Was steht drin?
[toda nah lächelt kanoya]
toda: Dass ich Angst habe. Und dass die Pflaumen dieses Jahr bestimmt wieder zu sauer werden.
? „Geben Sie her.“ -> nimm {herz+1, set brieftoda}
? „Das ist verboten, Toda.“ -> verbot {pflicht+1}
:nimm
= 1
[toda nah weint kanoya]
> Toda verbeugt sich tiefer, als er müsste. Dann bleibt er stehen, weil ihm nichts mehr einfällt, was noch zu erledigen wäre.
-> dose
:verbot
= 1
[toda nah müde kanoya]
> Toda nickt, als hätte er nach der Uhrzeit gefragt. Am Abend liegt der Brief in Rens Fliegerhaube. Ren trägt ihn nicht zurück.
:dose
= 1-2
[dose nacht]
> Kuze bringt eine Keksdose. Er hat den Rand mit Motorenfett abgedichtet.
{if kuzewahr} [kuze nah müde baracke]
{if kuzewahr} kuze: Eine Hülse reicht nicht mehr, habe ich mir gedacht. Es werden mehr kommen.
{if !kuzewahr} [kuze nah lächelt baracke]
{if !kuzewahr} kuze: Für die Post. Wenn Sie zur Yamato kommen, ich hätte auch einen dabei.
[ren nah trauer links baracke]
ren (denkt): Ein einziger Brief. Er rutscht bei jedem Schritt von einer Wand zur anderen.
= 2
[kiyo nah lächelt kanoya]
kiyo: Herr Offizier? Kommen Sie heute wieder?
[ren nah kalt links kanoya]
ren: Ich schon.
= 1
[kiyo nah trauer kanoya]
> Sie sieht an ihm vorbei zu den anderen. Sie fragt nicht weiter. Dann bricht sie sich einen Zweig ab, einen mit vielen Blüten.
@mission m15
`,
m15_nach:`
{if m15=down} -> wasser
{if m15_weg=kikai} -> kikai
= 1 dunkel
[dose voll nacht]
> Toda. Okabe, Senda, Takeda, Hara, Kubota. Shiina, Kataoka, Nishio, Hamada, Uno. Elf Briefe von vierzehn. Drei wollten niemandem schreiben.
= 2
[ren nah kalt links baracke]
ren (denkt): Dreimal habe ich sie hingebracht. Ich bin ein guter Lotse.
{if m15_n1} [ren augen müde links]
{if m15_n1} ren (denkt): Kubota lebt. Weil sein Motor schlecht war. Nicht, weil ich gut war.
{if !m15_n1} [ren augen trauer links]
{if !m15_n1} ren (denkt): Kikai lag auf dem Weg. Jedes Mal. Ich hätte nur kreisen müssen.
-> zweig
:kikai
= 1
[kikaifeld]
> Kikai. Die Maschinen stehen unter Zweigen neben der Bahn. Jeden Mittag kommen Hellcats und suchen sie. Jeden Abend stehen ein paar weniger da.
= 2
[ren nah ernst links baracke]
> In Kanoya liest der Offizier vom Dienst den Bericht zweimal. „Motorstörung“, sagt er. „Bei allen?“
[ren augen kalt links]
> Auf dem Tisch steht ein Glas mit einem Kirschzweig. Das Wasser ist braun.
? „Bei allen.“ -> luege {set kikailuege}
? „Nein. Ich habe sie landen lassen.“ -> wahr {herz+1, set kikaiwahr}
:luege
= 1
[meldung]
> Er sieht Ren lange an. Dann drückt er den Stempel auf das Papier. Der Stempel ist trocken. Man kann nicht lesen, was darauf steht.
-> rueck
:wahr
= 1
[tuer]
> Der Offizier steht auf und schließt die Tür. „Das habe ich nicht gehört“, sagt er. Und nach einer Weile: „Sie wissen, dass sie noch einmal starten. Alle. Sobald man sie holt.“
:rueck
= 1 dunkel
[nacht]
> In der Nacht zum 9. Mai holt ein Transportflugzeug die Männer von Kikai zurück. Ihre Maschinen sind verbrannt. Man hat schon neue für sie.
= 1-2
[shiina nah lächelt kanoya laub]
shiina: Herr Oberleutnant. Sie haben noch einen Brief von mir.
[ren nah ernst links kanoya laub]
ren: In der Dose. Zu.
[shiina augen ruhig]
shiina: Ich würde ihn gern selbst einwerfen.
= 1
[shiina nah lächelt kanoya laub]
> Er geht damit zum Briefkasten am Bahnhof, wie jeder andere Mensch. Auf dem Rückweg kauft er sich ein Reisgebäck und isst es sehr langsam.
= 2
[brett]
> Zwei Tage später steht sein Name wieder angeschlagen.
[ren augen trauer links]
ren (denkt): Dreizehn Tage. Ich habe ihm dreizehn Tage gegeben. Ist das viel?
-> zweig
:wasser
= 1
[meer]
> Ein Wachboot zieht ihn aus dem Wasser. Hinter ihm ist niemand mehr. Die nächsten Kolonnen führt ein anderer.
= 2
[kuze nah müde baracke]
kuze: Sie sind trotzdem gekommen, jeden Abend. Sie haben gefragt, wo der mit der Dose liegt.
[dose voll]
> Er stellt sie auf die Bettdecke. Sie klappert nicht mehr.
:zweig
= 2
[zweige laub]
> Im Mai haben sie nur noch grüne Zweige.
[kiyo nah ernst kanoya laub]
kiyo: Ich fahre am Sonntag zu meiner Tante nach Kagoshima. Dort liest niemand, was man einwirft. Haben Sie noch den von Herrn Toda?
= 2
[ren nah schreck links kanoya laub]
ren: Wissen Sie, was passiert, wenn man ihn bei Ihnen findet?
[kiyo nah kalt kanoya laub]
kiyo: Ich habe ihm gewinkt. Ich habe gelacht dabei. Jetzt möchte ich auch einmal etwas Richtiges tun.
? Ihr Todas Brief geben. -> post {herz+1, set todapost}
? „Nein. Nicht auch noch Sie.“ -> behalt {set todadose}
:post
= 1
[kiyo nah lächelt kanoya laub]
> Sie näht ihn in den Saum ihres Rocks. Am Montag steht sie wieder am Rand der Piste und nickt, ein einziges Mal.
= 1
[pflaume]
> Eine Woche später liegt in der Post ein Päckchen, „an den Herrn mit der Dose“. Darin eine eingelegte Pflaume, sonst nichts. Sie ist so sauer, dass ihm die Augen tränen.
-> schluss
:behalt
= 2
[ren nah trauer links kanoya laub]
ren: Nach dem Krieg bringe ich ihn selbst hin. Alle.
[kiyo nah weint kanoya laub]
kiyo: Dann müssen Sie aber übrig bleiben, Herr Offizier.
:schluss
= 1
[brett]
> Mitte Mai hängt eine neue Liste aus. Der letzte Name ist mit dickerer Tusche nachgezogen, als hätte jemand Angst, man könnte ihn übersehen.
= 2
[kenta nah lacht kanoya laub]
kenta: Arai Kenta, achtzehn! Man sagt, Sie nehmen Briefe an, Herr Oberleutnant. Ich habe keinen. Ich kann nur reden.
[ren augen schreck links]
ren (denkt): Arai. So hieß schon einmal einer.
@ende m15
`,
m16_vor:`
= 1 dunkel
[weissblume]
> Kanoya, 23. Mai 1945. Die neuen Maschinen heißen Shiragiku, weiße Chrysantheme. Es sind Schulflugzeuge.
= 2
[kuze nah müde baracke]
kuze: Zweihundert in der Stunde, wenn man sie bittet. Mit zwei Bomben hilft auch Bitten nicht.
[ren nah kalt links baracke]
ren: Und darum fliegen sie nachts.
= 1
[kuze nah ernst baracke]
kuze: Am Tag holt sie ein Storch ein, Herr Oberleutnant.
= 1
[kenta nah lacht baracke]
> Arai Kenta redet, seit er hier ist. Er redet mit der Küchenkatze, mit dem Höhenmesser und im Schlaf.
= 2
[kenta nah lächelt baracke]
kenta: Meine Schwester hat geschrieben! Neun Jahre alt, und Fehler wie ein Admiral. Wollen Sie hören?
[ren nah müde links baracke]
ren (denkt): Ich will schlafen. Aber er hält die Karte schon ins Licht.
= 1
[postkarte]
> „Lieber Kenta! Nagano ist kalt und es gibt Kartoffeln. Wir schlafen im Tempel neben der Glocke. Ich habe jetzt zwei Zöpfe, aber einer ist kürzer.“
= 1
[postkarte voll]
> „Fräulein Seto wohnt auch hier. Sie hat uns aus dem Feuer gezogen. Sie wartet auf Post von dem mit dem Himmel. Er schreibt nie. Ich finde ihn jetzt doof. Deine Mitsu.“
= 2
[ren augen schreck links]
> Ren nimmt ihm die Karte aus der Hand.
[kenta nah ruhig baracke]
kenta: Das ist ihre Lehrerin. Wer der mit dem Himmel ist, weiß ich auch nicht. Mitsu schreibt manchmal so Sachen.
= 1 dunkel
[ren nah weint links baracke]
> Zehn Wochen lang hat Ren diesen Namen nicht gehört. Er hat ihn begraben, ohne Grab.
= 2
[ren nah weint links baracke]
ren: Wann hat sie das geschrieben? Wann, Arai?
[kenta nah schreck baracke]
kenta: Anfang Mai. Herr Oberleutnant? Ist Ihnen schlecht?
= 2
[ren nah kalt links baracke]
ren (denkt): Er schreibt nie. Aber ich habe nichts bekommen. Unsere Post läuft über Atsugi.
[koji augen kalt]
ren (denkt): Über einen einzigen Schreibtisch.
= 1
[kenta nah lacht baracke]
kenta: Morgen Nacht fliege ich. Und wissen Sie was? Ich habe eine mit Funkgerät! Jetzt muss mir endlich jemand zuhören.
? „Fliegen Sie morgen nicht. Ich bitte Sie.“ -> bitte {herz+1, set kentabitte}
? Zu Kuze gehen. Zündkerzen kann man verlieren. -> kerzen {pflicht-1, set kentakerzen}
:bitte
= 2
[ren nah weint links baracke]
ren: Fliegen Sie morgen nicht. Ich bitte Sie. Mitsu hat doch schon genug verloren.
[kenta nah lächelt baracke]
kenta: Wenn ich nicht fliege, fliegt Yamane. Der ist siebzehn. Er weint nachts und sagt, es ist Schnupfen.
= 1
[kenta nah ernst baracke]
> Zum ersten Mal, seit er hier ist, sagt Kenta eine Weile nichts.
-> start
:kerzen
= 2
[ren nah ernst links baracke]
ren: Kuze. Was braucht so ein Motor, damit er nicht anspringt?
[kuze nah ernst baracke]
kuze: Neun Zylinder, achtzehn Kerzen. Ich finde sie übermorgen in meiner Hose. So etwas kommt vor.
= 1
[kuze nah lächelt baracke]
ren: Danke.
kuze: Wofür? Es fehlt doch noch gar nichts.
:start
= 1
[weissblume]
> 24. Mai. Der Mond ist fast voll. Sie starten einzeln, jede für sich. Begleitschutz ist nicht vorgesehen.
= 2
[kuze nah ernst baracke]
kuze: Ihr Motor gefällt mir nicht, Herr Oberleutnant. Den müsste einmal jemand probelaufen lassen. In der Luft. Heute Nacht.
[ren nah ernst links baracke]
ren: Klingt er schlimm?
= 1
[kuze nah lächelt baracke]
kuze: Wie eine Nachtigall. Sagen Sie es keinem.
@mission m16
`,
m16_nach:`
{if m16=down} -> wasser
= 1 dunkel
[nacht]
> Kanoya, lange nach Mitternacht. Der Motor steht. In den Kopfhörern rauscht es weiter.
= 2
[kiyo nah trauer kanoya laub]
kiyo: Zwei Lichter sind hinausgeflogen. Ich habe bis zum Morgen gewartet, falls ich mich verzählt habe.
[ren nah trauer links kanoya laub]
ren: Sie haben sich nicht verzählt.
-> blatt
:wasser
= 1 dunkel
[meer]
> Ein Fischkutter nimmt ihn auf. Kentas Maschine ist weitergeflogen, leise brummend, nach Süden. Er hat noch lange geredet. Man hat ihn nur nicht mehr verstanden.
= 1
[ren nah müde links baracke]
ren (denkt): Wie es zu Ende ging, weiß ich nicht. Ich weiß nur, was er gesagt hat.
:blatt
{if m16_worte<1} -> leer
= 1
[blatt]
> Er hatte keinen Brief. Er konnte nur reden. Also schreibt Ren es auf, bevor es weniger wird.
= 1
[blatt]
> „Mitsu, das soll ich Dir von Deinem Bruder sagen.“
{if m16_pfiff} > „Den Pfiff auf zwei Fingern habe ich gehört. Er war sehr laut.“
{if m16_suppe} > „Die Katze ist unschuldig. Die Suppe hat er gegessen.“
{if m16_murmeln} > „Hinter dem Schrein, unter dem dritten Stein, liegen dreiundzwanzig Murmeln. Die blaue gehört Dir.“
= 1
[blatt voll]
{if m16_tuch} > „Das rote Tuch sollte grün sein. Er fand Rot dann aber auch schön.“
{if m16_angst} > „Er hatte Angst. Er hat mir gesagt, wie man das macht: Man redet weiter.“
{if m16_bahn} > „Er wollte Straßenbahn fahren. Hin und wieder zurück.“
{if !m16_n1} > „Das andere habe ich nicht verstanden. Es tut mir leid.“
{if !m16_meer&!m16_haende} -> dose
= 2
{if m16_meer} [ren nah lächelt links baracke]
{if m16_meer} ren (denkt): Das mit dem silbernen Meer schreibe ich nicht. Er hat mich darum gebeten.
{if !m16_meer} [ren nah müde links baracke]
{if !m16_meer} ren (denkt): Sieben Kinder, Akane. Immer wenn die Funken kamen.
[ren augen weint links]
{if m16_haende} ren (denkt): Ihre Hände waren nicht unter Wasser.
{if !m16_haende} ren (denkt): Von Akane hat er auch etwas gesagt. Es ging im Rauschen unter.
-> dose
:leer
= 1
[blatt leer]
> Einer hat eine Stunde lang geredet, und Ren hat gekämpft. Geblieben ist ein Rauschen.
= 1
[ren nah weint links baracke]
ren (denkt): Er wollte nur, dass jemand zuhört.
:dose
= 1 dunkel
[dose voll nacht]
> Es ist der einzige Brief in der Dose, den Ren selbst geschrieben hat.
{if m16=win} > Er hört mitten im Satz auf.
{if m16=win&m16_kreis} > Darunter hat er einen Kreis gezeichnet.
{if kentakerzen} -> yamane
= 2
[brett strich]
> Drei Tage später steht Yamane auf der Liste. Siebzehn Jahre alt, mit Schnupfen.
[ren nah kalt links kanoya laub]
ren (denkt): Kenta ist geflogen, damit er nicht muss. Es hat drei Tage gehalten.
-> brief
:yamane
= 2
[kuze nah müde baracke]
kuze: Kentas Kerzen waren in meiner Hose. Da hat er sich einfach Yamanes Maschine genommen.
[baracke]
> Yamane hat verschlafen. Für ihn gibt es kein Flugzeug mehr. Er sitzt auf Kentas Pritsche und fragt jeden, ob Arai noch etwas gesagt hat.
:brief
= 1
[blatt leer]
> Dann nimmt Ren ein zweites Blatt. Was schreibt man jemandem, den man schon begraben hat?
= 1
[ren nah weint links baracke]
> Er schreibt: „Ich lebe. Der Himmel ist noch da.“ Mehr geht nicht.
? Mit der Dienstpost, über Atsugi. Kōji soll ihn sehen. -> dienst {koji+1, set akanedienst}
? Kiyo soll ihn mitnehmen. -> kiyo {herz+1, set akanekiyo}
:dienst
= 1
[ren nah kalt links baracke]
ren (denkt): Du sortierst die Post, Kōji. Dann sortier.
-> atsugi
:kiyo
= 1
[kiyo nah ernst kanoya laub]
kiyo: Nagano ist weit. Zwischen hier und dort brennt jede Nacht ein Bahnhof. Aber ich finde jemanden, der jemanden kennt.
:atsugi
= 1
[flugheim]
> Atsugi, Ende Mai. Der dritte Umschlag aus Nagano.
= 1-2
[umschlag gerade]
> Diesmal ist die Schrift fast wieder ihre eigene. Am Rand steht in Kinderbuchstaben: DOOF.
{if akanedienst} [koji nah schreck baracke]
{if akanedienst} koji (denkt): Und einer in die andere Richtung. Rens Schrift. Er weiß es.
{if !akanedienst} [koji nah trauer baracke]
{if !akanedienst} koji (denkt): Einen Brief hätte ich erklären können. Drei erklärt man nicht mehr.
[koji augen weint]
> Er riecht an dem Papier. Kartoffeln und Verbandsmull.
= 1
[umschlag jacke]
{if akanedienst} > Vier Briefe, die einander suchen. Sie liegen in derselben Jacke.
{if !akanedienst} > Drei Umschläge. Die Jacke geht nicht mehr zu.
@ende m16
`,
m17_vor:`
= 1 dunkel
[flugheim]
> Atsugi, 26. Juli 1945. Ren überführt eine der letzten Shiden-Kai nach Norden. Auf dem Befehl steht derselbe Platz wie im Dezember.
= 2-1
[shidenkai front]
> Geflogen wird kaum noch. Das Benzin ist für die Landung, mit der alle rechnen. Die Maschinen stehen unter Netzen im Wald.
[otaka nah kalt büro]
otaka: Takigawa. Sie sind dünn geworden. Setzen Sie sich nicht, es dauert nicht lang.
[ren nah kalt links büro]
ren (denkt): Nein. Es dauert schon seit April.
= 2 dunkel
[koji halb schreck nacht]
> Nachts, im Hangar. Kōji hört die Schritte und weiß, wessen es sind.
[ren nah zorn links nacht]
{if akanedienst} ren: Ich habe ihr geschrieben. Über dich. Ich wollte sehen, was du damit machst.
{if !akanedienst} ren: Akane lebt. Ein Achtzehnjähriger musste es mir sagen, einen Tag bevor er flog.
= 1
[ren augen zorn links]
ren: Alle Post für mich geht über deinen Tisch.
= 1
[koji nah weint nacht]
koji: … Ja.
= 1
[dreibriefe]
> Kōji knöpft die Jacke auf. Drei Umschläge aus Nagano. Keiner ist geöffnet. Keiner ist verbrannt.
{if akanedienst} > Er sucht noch einmal in der Tasche. Der vierte ist der von Ren.
= 2
[koji nah trauer nacht]
koji: Ich wollte sie ihr nach dem Krieg selbst zurückbringen. Ich weiß nicht, ob als Freund oder als Feigling.
[ren nah kalt links nacht]
ren: Ich habe in Fukagawa nach ihr gesucht. Du warst dabei.
? Zuschlagen. -> schlag {set kojischlag}
? „Warum?“ -> warum {koji+1, set kojiwarum}
? Die Briefe nehmen. Kein Wort. -> nichts {herz+1}
:schlag
= 1
[koji nah trauer nacht]
!! ドン
> Kōji hebt die Hände nicht. Er hat seit April darauf gewartet.
-> briefe
:warum
= 1
[koji nah weint nacht]
koji: Beim ersten dachte ich: morgen. Es sind viele Morgen geworden. Und jeden Abend hat sie mir geschrieben. Es stand nur dein Name drauf.
-> briefe
:nichts
= 1
[koji augen weint]
> Es wäre leichter gewesen, wenn er geschlagen hätte.
:briefe
= 1
[brief]
> Ren. Ich lebe. Mitsu lebt auch, und sechs andere. Ich schreibe mit der linken Hand. Die rechte schläft noch.
> Vater ist am Kanal geblieben. Dein Vater war bei ihm.
> In der Ecke ist kein Himmel. Ich habe keine Farben mehr.
> Akane
= 1
[brief #55585c strich]
> Du schreibst nicht. Ich sage den Kindern, die Post ist schuld.
> Heute hat Mitsu gefragt, was vier mal sieben ist, und ich wusste es. Das hat geholfen.
> Der Himmel in der Ecke ist aus Kohle.
> Akane
= 1
[brief #9c3f34]
> Ich habe aufgehört, auf den Briefträger zu warten. Ich habe es bis mittags geschafft.
> Mitsu findet dich doof. Ich habe ihr gesagt, du bist der, der zurückkommt.
> Der Himmel ist aus Holunderbeeren. Er wird jeden Tag dunkler. Beeil dich.
> Akane
= 2
[ren nah weint links nacht]
ren (denkt): Holunder. Sie hat sich eine Farbe gesucht.
[koji nah müde nacht]
koji: Hier. Dein Urlaubsschein, zehn Tage. Den Stempel habe ich seit April. Es fehlt nur das Datum.
= 1
[koji augen trauer]
koji: Samstag, 16 Uhr 10, ab Hachiōji. Ich kenne den Fahrplan auswendig.
= 1 dunkel
[flugheim ~siren]
> Samstag, 28. Juli. Mehr als hundert Jäger sind von Iwo Jima gestartet. Zwölfhundert Kilometer über das Meer, nur um auf Züge zu schießen.
= 2-1
[otaka nah kalt büro]
otaka: Zwei Maschinen bekommen Treibstoff. In Hachiōji stehen drei Züge. Verwundete. Kesselwagen. Und einer mit Zivilisten.
[ren nah ernst links büro]
ren: Wohin fährt der dritte?
[otaka augen kalt]
otaka: Nagano. Der ist nicht so wichtig.
= 1
[koji halb ernst büro]
koji: Ich fliege die zweite. Ich bin Jagdflieger, Herr Kapitän. Ich habe nur sehr lange Post sortiert.
? „An meinem Flügel. Wie immer.“ -> mit {koji+1, set kojiflug}
? „Nicht neben mir.“ -> allein {set kojifort, kojiflug=0}
:mit
= 1
[koji nah schreck flugheim]
> Er sagt nichts. Er rennt zu seiner Maschine, als könnte Ren es sich anders überlegen.
-> los
:allein
= 1
[koji nah trauer flugheim]
> Kōji nickt. Dann geht er trotzdem zu der anderen Maschine.
:los
@mission m17
`,
m17_nach:`
{if m17=down} -> feld
{if m17_n1&m17_n2} -> beide
{if m17_n1} -> zugda
-> steht
:feld
= 1
[schirm]
> Ein Schirm in einem Baum über den Reisfeldern. Kōji kreist darüber, bis die Mustangs fort sind.
= 2
[ren nah müde links abend]
ren (denkt): Er hätte abdrehen können. Er hat so lange sortiert. Heute nicht.
[koji nah ernst flugheim]
koji: Du hast noch neun Tage. Geh zum Bahnhof. Ich sage Ōtaka, ich finde dich nicht.
{if m17_n1} -> fahrt
-> fuss
:beide
= 2
[koji nah lächelt flugheim]
koji: Du hättest beim Zug bleiben sollen.
[ren nah ruhig links flugheim]
ren: Ich war beim Zug. Du warst nur auch da.
-> fahrt
:zugda
= 2
[koji halb müde baracke]
koji: Er ist durch. Hast du gesehen? Er ist durch.
[ren nah trauer links baracke]
ren: Dein Arm.
= 1
[koji nah lächelt baracke]
koji: Das ist nur der, mit dem ich Briefe einstecke.
-> fahrt
:steht
= 1 dunkel
[tunnel]
> Der Zug nach Nagano steht mit zerschossenem Kessel vor den Bergen. Die Leute sind ausgestiegen und gehen zu Fuß.
= 1
{if m17_n2} [koji nah ernst flugheim]
{if m17_n2} koji: Du hättest beim Zug bleiben sollen. Nicht bei mir.
{if !m17_n2} [koji nah müde baracke]
{if !m17_n2} koji: Der Arm heilt. Es ist nur der, mit dem ich Briefe einstecke. Und jetzt geh. Zu Fuß, wenn es sein muss.
:fuss
= 1 dunkel
[ren halb müde links abend]
> Er geht zwei Tage. Dann nimmt ihn ein Lastwagen mit, dann ein Ochsenkarren, dann wieder niemand.
-> tempel
:fahrt
= 1 dunkel
[tunnel leer]
> Er steht elf Stunden zwischen Bündeln und Hühnern. In jedem Tunnel hält der Zug an und wartet, ob draußen noch jemand fliegt.
:tempel
= 1
[tempel]
> Ein Bergdorf bei Nagano. Eine Glocke, ein Feld Kartoffeln, zweiunddreißig Kinder aus Tokio.
= 2
[mitsu nah ernst links tempel]
mitsu: Sie sind der mit dem Himmel.
[ren nah schreck tempel]
ren: Ja.
= 1
[mitsu augen zorn links]
mitsu: Sie sind doof.
= 1
{if akanekiyo} [mitsu nah ruhig links tempel]
{if akanekiyo} mitsu: Ihr Brief kam am Montag. Ganz klein gefaltet. Fräulein Seto hat ihn gelesen und die Mittagsglocke geläutet. Um halb zehn.
{if !akanekiyo} [mitsu nah ernst links tempel]
{if !akanekiyo} mitsu: Fräulein Seto hat gesagt, entweder ist die Post schuld oder Sie sind tot. Ich war für die Post.
= 1
[tafel]
> Die Kreide ist mit einem Band an die Hand gebunden. An der Tafel steht: vier mal sieben. Dahinter steht noch nichts.
= 1
[akane nah weint tempel]
akane: Du kommst mitten in die Stunde.
= 1-2
[ren nah weint links tempel]
ren: Soll ich draußen warten?
[akane augen weint]
akane: Nein. Du wartest nirgends mehr.
[mitsu halb lacht links tempel]
mitsu (ruft): Achtundzwanzig!
= 1
[verband]
> Er weiß nicht, wie fest man sie halten darf.
akane: Nicht drücken. … Doch. Drück.
= 2 dunkel
[akane nah müde nacht]
akane: Drei Briefe, Ren. Wo waren sie?
[ren nah ernst links nacht]
ren (denkt): In einer Jacke. An einem Herzen, das nicht meins ist.
? „Bei der Post.“ -> post {koji+1, set kojischutz}
? „Bei Kōji.“ -> kojiwahr {herz+1, set kojiwahr}
:post
= 1
[akane nah lächelt nacht]
akane: Eine sehr traurige Post muss das sein. Grüß sie von mir. Und sag ihr, ich bin ihr nicht böse. Noch nicht.
-> kenta
:kojiwahr
= 1
[akane nah zorn nacht]
akane: Dann soll er herkommen und es mir selbst sagen. Ich will ihn anschreien. Danach bekommt er Kartoffeln.
:kenta
= 1
[tempel abend]
> Am nächsten Abend sitzt Mitsu auf der Mauer hinter dem Tempel. Neben ihr ist genau ein Platz frei.
= 1
[mitsu nah ernst links abend]
mitsu: Sie sind nicht nur wegen Fräulein Seto gekommen.
? „Dein Bruder kommt nicht zurück.“ -> sagen {herz+1, set mitsuwahr}
? Sich neben sie setzen und warten, bis sie fragt. -> warten {set mitsufragt}
:warten
= 1 dunkel
[mitsu augen müde links]
> Es wird dunkel. Dann fragt sie nicht, sondern sagt es selbst.
mitsu: Er wollte Straßenbahn fahren. Er fährt nicht mehr, oder?
-> blatt
:sagen
= 1
[mitsu augen trauer links]
> Sie nickt, als hätte er ihr gesagt, wie spät es ist.
:blatt
{if m16_worte<1} -> rauschen
= 1
[blatt voll]
> Er gibt ihr das Blatt. Sie liest mit dem Finger, Wort für Wort.
{if m16_pfiff} mitsu: Er hat gepfiffen? Mitten in der Nacht?
{if !m16_pfiff} mitsu: Sie haben aber eine schlimme Schrift.
= 2
{if m16_murmeln} [mitsu nah trauer links abend]
{if m16_murmeln} mitsu: Dreiundzwanzig? Es waren immer vierundzwanzig. … Dann hat er eine mitgenommen.
{if !m16_murmeln} [mitsu nah trauer links abend]
{if !m16_murmeln} mitsu: Das ist aber wenig. Er redet doch sonst so viel.
[ren nah trauer abend]
{if m16_suppe} ren: Und die Katze war es nicht. Das war ihm wichtig.
{if !m16_suppe} ren: Es war mehr. Den Rest habe ich nicht verstanden. Das liegt an mir, nicht an ihm.
= 1
[mitsu nah ernst links abend]
{if m16_meer} mitsu: Hat er noch etwas gesagt, das hier nicht steht?
{if !m16_meer} mitsu: Hat er Angst gehabt?
= 1
[ren nah ernst abend]
{if m16_meer} ren: Ja. Aber er hat mich gebeten, es für mich zu behalten.
{if !m16_meer&m16_angst} ren: Ja. Er hat gesagt: Dann redet man einfach weiter.
{if !m16_meer&!m16_angst} ren: Ja. Und er hat trotzdem von dir geredet.
-> falten
:rauschen
= 2
[ren nah weint abend]
ren: Er hat eine Stunde lang geredet. Von dir. Und ich habe nichts verstanden, weil ich zu weit weg war.
[mitsu nah trauer links abend]
mitsu: Er redet immer zu schnell. Man muss ganz nah rangehen.
:falten
= 1
[mitsu nah weint links abend]
{if m16_worte>=1} > Sie faltet das Blatt so klein, dass es in eine Faust passt. Dann weint sie, ganz leise, damit die Kleineren nicht aufwachen.
{if m16_worte<1} > Sie weint ganz leise, damit die Kleineren nicht aufwachen.
= 1 dunkel
[rauch nacht]
> In der Nacht zum 2. August brennt Hachiōji. Im Tempel erfährt man es von denen, die zu Fuß kommen.
= 1
[schrein]
> Sonntag, 5. August 1945. Der Dorfschrein hat ein Strohdach und einen Priester, der fast nichts mehr hört. Man muss laut Ja sagen.
= 2
[akane nah lächelt schrein]
> Den Kimono leiht ihr eine Bäuerin aus dem Dorf. Sie heißt Kusaka. Ihr Sohn war Flieger.
{if nagano=wahr} > „Sie haben geschrieben, dass er gefroren hat“, sagt sie zu Ren. „Danke. Alle anderen haben gelogen.“
{if nagano=mild} > „Sie haben geschrieben, dass er glücklich war“, sagt sie zu Ren. „Sie sind ein höflicher Mensch.“
[ren nah trauer links schrein]
ren (denkt): Shō. Du hast immer gesagt, hier ist die Luft besser.
= 1
[schale]
> Drei Schalen, aus jeder drei Schluck. Ihre Hände können nichts halten. Also hält Ren sie für beide.
> Um den Verband ist ein roter Faden gebunden. Das Amulett ist fort, seit jener Nacht. Der Faden ist neu. Ihr Vater konnte auch nur Rot.
= 2
{if verlobt} [akane nah lacht schrein]
{if verlobt} akane: Du wolltest mich noch einmal fragen.
{if !verlobt} [akane nah lacht schrein]
{if !verlobt} akane: Gefragt hast du mich nie richtig.
[ren nah lächelt links schrein]
ren: Willst du?
= 1
[akane nah weint schrein]
akane (ruft): Ja!
> Jetzt hat es auch der Priester gehört.
= 1-2
[mitsu nah ernst links schrein]
mitsu: Bei einer Hochzeit muss jemand pfeifen.
[mitsu augen ruhig links]
> Zwei Finger. Es kommt nur Luft. Noch einmal, nur Luft.
[mitsu halb lacht links schrein ~fingerpfiff]
!! ピィィィ
= 1
[schrein abend]
> Die Trauzeugen sind zwischen sieben und elf Jahre alt. Es gibt Kartoffeln. Eine Mundharmonika spielt ein Lied aus Nagano, und jeder Ton stimmt.
= 1 dunkel
[tunnel leer]
> Der Mittagszug aus Tokio kommt an diesem Sonntag nicht an. Mustangs haben ihn vor einem Tunnel bei Hachiōji gefunden.
= 1 dunkel
[ren nah trauer links nacht]
akane: Welche Farbe hat der Himmel?
ren: Ich sehe keine.
akane: Dann schau noch einmal hin. Wir haben Zeit bis morgen früh.
= 1
[radio]
> 7. August. Das ganze Dorf steht um ein Radio. Auf Hiroshima ist eine Bombe neuer Art gefallen. Es gebe beträchtliche Schäden.
= 2
[akane nah schreck radio]
akane: Eine? Eine einzige?
[ren nah kalt links radio]
ren (denkt): Wenn sie „beträchtlich“ sagen, steht dort nichts mehr.
= 1 dunkel
[schwarz]
> 9. August. Die Sowjetunion ist jetzt auch im Krieg mit Japan. Am selben Vormittag fällt die zweite Bombe, auf Nagasaki. Im Dorf erfährt man es erst später.
= 2
[ren nah ernst links tempel]
> Das Telegramm ist von Ōtaka: ZURÜCK NACH ATSUGI. SOFORT. Getippt hat es Kōji. Darunter steht noch ein Wort, das kein Kapitän schreibt: BITTE.
[akane nah ernst tempel]
akane: Du kommst zurück. Sag es nicht höflich. Sag es, wie es ist.
? „Ich komme zurück.“ -> komme {akane+1, set versprochen}
? „Ich weiß es nicht. Aber ich will.“ -> will {herz+1, set ehrlich}
:komme
= 1
[akane nah weint tempel]
akane: Gut. Dann decke ich für zwei.
-> glocke
:will
= 1
[akane nah lächelt tempel]
akane: Das hast du noch nie gesagt. Dass du willst.
:glocke
= 1
[tempel abend ~bonsho]
> Mitsu läutet die Glocke, bis man den Zug nicht mehr hört.
{if akanekiyo} > Es ist nicht Mittag. Es ist auch nicht halb zehn.
@ende m17
`,
m18_vor:`
= 1 dunkel
[tunnel leer]
> August 1945. Der Zug nach Tokio braucht zwei Nächte. Wer aussteigt, sieht Himmel, wo früher Bahnhöfe standen.
= 2
[koji nah müde flugheim]
{if m17_n2} koji: Du bist wirklich gekommen. BITTE habe ich nur hingeschrieben, weil ich dachte, es kommt sowieso keiner.
{if !m17_n2} koji: Du bist wirklich gekommen. Das BITTE habe ich mit links getippt. Der Arm geht aber wieder.
[ren nah ernst links flugheim]
{if kojiwahr} ren: Sie will dich anschreien. Danach bekommst du Kartoffeln.
{if !kojiwahr} ren: Sie lässt die Post grüßen. Sie ist ihr nicht böse. Noch nicht.
= 1
[koji augen weint]
{if kojiwahr} > Er lacht. Es dauert, bis man merkt, dass es kein Lachen mehr ist.
{if !kojiwahr} koji: … Sie weiß es. Sie weiß es immer, oder?
= 2-1
[otaka nah kalt büro]
otaka: Tokio verhandelt. Ich habe Befehl, das nicht zu wissen.
[ren nah kalt links büro]
ren: Und was wissen Sie, Herr Kapitän?
[otaka augen müde]
> Vor ihm liegt das Heft mit den Namen. Er hält die Hand darauf, als könnte es jemand wegnehmen.
= 1 dunkel
[platte]
> In der Nacht zum 15. August besetzen junge Offiziere den Kaiserpalast. Sie suchen eine Schallplatte. Darauf ist eine Stimme, die das Volk noch nie gehört hat.
= 2 dunkel
[platte leer]
> Sie suchen bis zum Morgen. Sie finden sie nicht.
[otaka nah kalt nacht]
> In Atsugi sitzt Kapitän Ōtaka die ganze Nacht neben dem Telefon. Er weiß, worauf er wartet. Es klingelt nicht.
= 1
[antreten]
> Zwölf Uhr mittags. Das ganze Flugfeld steht in der Sonne vor einem Lautsprecher. Es rauscht. Dann spricht jemand, sehr hoch und sehr weit weg.
= 2
[koji nah schreck flugheim]
koji: Was sagt er? Das ist Hofsprache. Ich verstehe jedes dritte Wort.
[ren nah ernst links flugheim]
ren: Dass es vorbei ist.
= 1
[koji nah zorn flugheim]
koji: Das hat er nicht gesagt. Ich habe aufgepasst, Ren. Das Wort hat er nicht gesagt.
= 1
[antreten leer]
> Es stimmt. Das Wort Kapitulation kommt in der ganzen Rede nicht vor. Neben Ren weint ein Mann, der es trotzdem verstanden hat. Die Zikaden machen einfach weiter.
= 2-1
[otaka halb zorn flugheim]
otaka: Das war nicht der Wille des Kaisers. Das waren die Männer um ihn herum. Diese Luftgruppe ergibt sich nicht!
[koji nah ernst flugheim]
koji (ruft): Jawohl!
[ren augen schreck links]
ren (denkt): Er hat als Erster gerufen.
= 1
[flugblatt]
> 16. August. Aus Atsugi starten Maschinen ohne Bomben. Über der ganzen Kantō-Ebene schneit es Papier: Kämpft weiter. Glaubt den Verrätern nicht.
= 2
[ren nah ernst links abend]
ren: Das glaubst du doch selbst nicht.
[koji nah trauer abend]
koji: Nein. Aber solange wir fliegen, muss ich nicht zählen.
= 1
[koji nah weint abend]
koji: Wenn der letzte Motor steht, fange ich an. Und ich kenne sie alle, Ren. Ich habe ihre Post sortiert.
? „Dann zählen wir zusammen.“ -> zusammen {herz+1, set zaehlen}
? „Es ist vorbei. Das ist ein Befehl.“ -> befehl {pflicht+1, set schlussbefehl}
? Ihm das Flugblatt aus der Hand nehmen. -> nimm {koji+1}
:zusammen
= 1
[koji nah müde abend]
koji: Zu zweit dauert das auch Jahre.
ren: Ja.
-> nachts
:befehl
= 1
[koji nah kalt abend]
koji: Von wem? Von dem im Radio? Den hat ja keiner verstanden.
-> nachts
:nimm
= 1
[koji augen trauer]
> Kōji lässt los. Er hat noch einen ganzen Stapel davon.
:nachts
= 1 dunkel
[ren halb müde links nacht]
> Zwei Nächte später klopft es an der Baracke. Ein Mann in einem Zivilmantel, darunter die Uniform.
= 2
[shimura nah ernst baracke]
shimura: Shimura. Rabaul, vor zwei Jahren. Sie haben mir einen Bericht gegeben.
[ren nah kalt links baracke]
{if code} ren: Sie sagten, unsere Schlüssel seien sicher.
{if !code} ren: Einen Bericht, sagten Sie. Keinen Roman.
= 1
[shimura augen müde]
{if code} shimura: Ja. Das habe ich gesagt. Ich denke jeden Tag daran, wie sicher ich war.
{if !code} shimura: Den Roman habe dann ich geschrieben. Es kam niemand darin vor, der schuld war.
= 1
[shimura nah ernst baracke]
shimura: Morgen früh fliegen zwei Maschinen nach Süden. Unterhändler. Nicht von hier, sondern von Kisarazu.
shimura: Sie machen einen Umweg um Atsugi. Alle fürchten, dass Ihr Kapitän sie abschießen lässt.
= 2
[ren nah ernst links baracke]
ren: Warum ich?
[shimura nah müde baracke]
shimura: Weil die da oben Sie kennen. Vielleicht schießen sie nicht auf Sie.
= 1
[ren augen ernst links]
ren: Und ich nicht auf sie.
shimura: Dann lassen Sie sich etwas einfallen, Oberleutnant.
= 1
[kreuzmal]
> Kisarazu, 19. August 1945. Zwei Maler streichen die rote Sonne zu. Darüber kommt ein grünes Kreuz. So verlangen es die Amerikaner. Die Farbe ist noch feucht.
= 1-2
[weiss oben]
> Zwei Bomber, weiß wie Verbandszeug. Kein einziges Gewehr an Bord.
[ren nah ernst links flugheim]
> Ren lässt die Kanonen aus seiner Zero ausbauen. Zwei kleine MGs bleiben.
[ren augen müde links]
ren (denkt): Damit trifft man einen Motor, und der Mann kommt nach Hause.
= 1 dunkel
[ren nah trauer links himmel]
ren (denkt): Akane. Heute schieße ich auf Leute, neben denen ich gegessen habe.
ren (denkt): Ich erzähle es dir selbst.
@mission m18
`,
m18_nach:`
{if m18=down} -> wasser
{if m18=lose} -> verloren
= 2
[weiss oben]
> Zwei weiße Maschinen zwischen den Lightnings. Erst sind sie noch Flugzeuge, dann ein Glitzern, dann Himmel.
[ren nah müde links himmel]
{if m18_ruhe} > Der Amerikaner neben ihm hat die Hand gehoben. Ren hat zurückgewinkt, bevor er darüber nachdenken konnte.
{if !m18_ruhe} > Die Leuchtspur vor seiner Nase war kein Angriff. Es war ein Satz. Er hat ihn verstanden.
-> namen
:wasser
= 1 dunkel
[meer]
> Fischer aus Bōsō ziehen ihn aus dem Wasser. Er liegt auf ihren Netzen und sieht zwei weiße Maschinen nach Süden fliegen, ohne ihn.
> Sie kommen an.
-> namen
:verloren
= 2
[weiss steigt brennt]
> Die weiße Maschine brennt lange. Das Weiß verschwindet zuletzt.
[shimura nah müde büro]
shimura: Die beiden richtigen waren schon fort. Weiter draußen. Sie haben die Täuschung begleitet, Takigawa. Ich durfte es Ihnen nicht sagen.
= 1
[ren nah zorn links büro]
ren: Wer saß darin?
= 1
[shimura augen trauer]
shimura: Sechs Mann. Freiwillige. … Ich schreibe Ihnen die Namen auf.
:namen
= 1
[brief #3f4a44 strich]
{if m18_tot<1} > Ren schreibt zwölf Namen auf, der Reihe nach. Hinter jeden schreibt er: gelandet.
{if m18_tot>=1&m18_tot<4} > Ren schreibt zwölf Namen auf, der Reihe nach. Nicht hinter jeden kann er schreiben: gelandet.
{if m18_tot>=4} > Ren schreibt zwölf Namen auf. Bei zu vielen bleibt die Zeile dahinter leer. Es war niemand anderes da, der geschossen hat.
> Aoki, Murai, Fujita, Sakuma. Ogawa, Hasebe, Tamura. Inoue, Matsuo. Asai, Noguchi, Kanda.
{if m18_tot>=1} -> buero
= 1
[flugheim]
> Asai ist siebzehn. Als er Ren in Atsugi sieht, salutiert er. Dann lacht er, und dann muss er sich hinsetzen.
:buero
= 2-1
[otaka nah kalt büro]
otaka: Sie sind gegen Ihre eigene Luftgruppe geflogen.
[ren nah ernst links büro]
ren: Ja, Herr Kapitän.
[otaka augen müde]
{if m18_tot>=1} otaka: Dann sagen Sie mir, wen ich eintragen muss. Langsam bitte. Ich schreibe jeden einzeln.
{if m18_tot<1&m18!=lose} otaka: Und niemand fehlt? … Ich habe seit drei Jahren jeden Abend etwas eingetragen. Ich weiß gar nicht, was man abends sonst macht.
{if m18_tot<1&m18=lose} > Die sechs aus der weißen Maschine gehörten nicht zu seiner Gruppe. Er schreibt sie trotzdem in das Heft.
{if m18_weg=schild} -> schild
{if m18_weg=schuss} -> schuss
{if m18_weg=fern} -> fern
{if m18_weg=kojischuss} -> kojischuss
= 2
[koji nah müde nacht]
koji: Ich bin gestartet und wieder umgekehrt. Ich wusste, dass du da oben bist.
[ren nah ernst links nacht]
ren: Ich habe nach dir gesucht.
-> strand
:schild
= 2
[koji nah müde nacht]
koji: Du wärst nicht weggeflogen.
[ren nah ernst links nacht]
ren: Nein.
= 1
[koji augen trauer]
koji: Ich habe den Abzug angesehen. Er ist so klein, Ren. Das alles, und er ist so klein.
-> strand
:schuss
= 2
[koji nah müde nacht]
koji: Sechsundzwanzig Löcher im Motor. Keins in der Kabine. Du hast gezielt wie ein Uhrmacher.
[ren nah trauer links nacht]
ren: Ich hatte die ganze Zeit Angst, dass du niest.
= 1
[koji nah lächelt nacht]
> Kōji lacht. Sie lachen beide. Dann hört Kōji auf, und Ren merkt es zu spät.
-> strand
:fern
= 2
[koji nah müde nacht]
koji: Danebengeschossen. Auf hundert Meter. Ein Bomber, so breit wie eine Scheune.
[ren nah ernst links nacht]
ren: Ich habe es gesehen.
= 1
[koji augen trauer]
koji: Sag es keinem. Ich habe einen Ruf.
-> strand
:kojischuss
= 1 dunkel
[koji nah weint nacht]
koji: Sag mir, dass sie leer war. Ōtaka sagt, sie war leer.
? „Sie war leer.“ -> war {koji+1, set leerluege}
? „Es waren sechs Mann.“ -> sechs {herz+1, set sechswahr}
:war
= 1
[koji augen weint]
> Kōji nickt. Er glaubt kein Wort. Er ist dankbar für jedes einzelne.
-> strand
:sechs
= 1
[koji augen schreck]
koji: … Sechs. Gut. Dann zähle ich sechs.
:strand
= 1 dunkel
[mondstrand]
> In der Nacht zum 21. August geht einer der beiden Maschinen auf dem Rückweg der Treibstoff aus. Sie setzt im flachen Wasser auf, vor Iwata. Leute aus dem Dorf helfen den Männern an Land.
> Die Papiere für den Frieden kommen in Tokio an.
= 1
[flugheim]
> 21. August. Mehr als dreißig Maschinen verlassen Atsugi. Sie suchen einen Flugplatz, auf dem der Krieg noch weitergeht. Sie finden keinen.
= 1-2 dunkel
[shidenkai front nacht ruhig]
> Kōji ist nicht mitgeflogen. Er sitzt nachts im Hangar bei seiner Shiden-Kai. Unter den Flügeln hängen zwei Bomben.
[ren nah schreck links nacht]
ren: Wofür sind die?
[koji nah ruhig nacht]
koji: In der Sagami-Bucht sollen ihre ersten Schiffe stehen. Ich möchte sie mir ansehen.
= 1 dunkel
[koji augen ruhig]
koji: Nur ansehen.
@ende m18
`,
m19_vor:`
= 1
[büro]
> Atsugi, 21. August. Ōtaka räumt seinen Schreibtisch leer. Die Karten verbrennt er. Das Heft mit den Namen legt er obenauf.
= 2
[otaka nah müde büro]
otaka: Morgen Abend nehmen sie die Propeller ab. Von jeder Maschine. Dann ist das hier ein Schrottplatz.
[ren nah ernst links büro]
ren: Und Kōji?
= 1
[otaka augen trauer]
otaka: Ihr Freund hat mich um Benzin gebeten, Takigawa. Ich habe gesagt, es gibt keins mehr. Er hat genickt und ist gegangen. Er hat welches.
= 2 dunkel
[koji halb lächelt nacht]
> Nachts brennt hinter dem Hangar ein kleines Feuer. Kōji kocht. Es riecht nach Süßkartoffel und Motorenöl.
[ren nah müde links nacht]
ren: Du kannst noch immer nicht kochen.
= 1
[koji nah ruhig nacht]
koji: Mein Vater hat gesagt: Ein Sakaki stirbt nicht für nichts. Er hat nie gesagt, was ein Sakaki tut, wenn es für nichts war.
? „Er steht morgens auf. Wie alle anderen.“ -> auf {herz+1, koji+1, set aufstehen}
? „Niemand verlangt es mehr von dir, Kōji.“ -> frei {pflicht+1, set niemandverlangt}
:auf
= 1
[koji augen müde]
koji: Ja. Das wäre die mutigere Antwort. Du hattest immer die mutigeren Antworten.
-> topf
:frei
= 1
[koji augen trauer]
koji: Das ist es ja. Früher hat wenigstens jemand geschrien.
:topf
= 1
[koji nah lächelt nacht]
koji: Geh schlafen, Ren. Du fährst übermorgen nach Nagano. Du sollst nicht aussehen wie ich.
= 2
[kochtopf]
> 22. August, fünf Uhr nachmittags. Auf Rens Bett steht der Kochtopf, sauber geschrubbt. Darin ein Zettel: „Für die Kartoffeln.“
[ren augen schreck links]
> Draußen laufen vier Motoren.
= 2
[shidenkai steigt formation abend]
> Als er die Bahn erreicht, sind sie schon über den Bäumen.
[ren nah zorn links flugheim]
ren (ruft): Laden! Nur die Maschinengewehre. Die Kanonen bleiben draußen!
= 2
[zero52 front abend]
> Der alte Wart fragt nicht, worauf er schießen will.
[flugheim]
{if m18_asaitot} > Neben der Bahn wartet Ono, achtzehn. Er sitzt schon in seiner Maschine und sieht geradeaus, damit ihn keiner fortschicken kann. Der Platz daneben ist leer.
{if !m18_asaitot} > Neben der Bahn sitzen zwei Jungen schon in ihren Maschinen, Ono und Asai. Sie sehen geradeaus, damit sie keiner fortschicken kann.
@mission m19
`,
m19_nach:`
{if m19=down} -> wasser
{if m19_koji=fort} -> fort
{if m19_koji=wund} -> wund
= 1 dunkel
[leerebucht abend]
> Ren ist geflogen, bis der Zeiger auf Rot stand. Der Punkt am Himmel wurde kleiner. Dann war er so klein, dass Ren nicht mehr wusste, ob er ihn sieht oder sich nur an ihn erinnert.
= 1
[flugheim]
{if m19_koji=flaeche} > Er landet mit den letzten Tropfen. Kōjis Bomben liegen in der Sagami-Bucht auf dem Grund. Niemand wird sie je vermissen.
{if m19_koji=selbst} > Er landet mit den letzten Tropfen. Kōji hat seine Bomben selbst abgeworfen. Ren sagt es jedem, der fragt. Es fragt keiner.
-> warten
:wund
= 1 dunkel
[leerebucht abend]
> Ren hat gesehen, dass die Kabine rot war. Er hat auch gesehen, dass Kōji noch einmal gewinkt hat. Er sagt später nur das Zweite.
-> warten
:fort
= 1 dunkel
[leerebucht abend]
> Ren ist geflogen, bis der Zeiger auf Rot stand. Dann musste er umkehren, und Kōji nicht.
= 1
[ren nah müde links flugheim]
> In keinem amerikanischen Bericht aus diesen Tagen steht etwas von einem einzelnen Flugzeug. Ren wird Jahre später danach fragen. Kōji ist nie bei ihnen angekommen.
-> warten
:wasser
= 2 dunkel
[leerebucht abend]
> Ren treibt in seiner Schwimmweste. Über ihm kreist eine Shiden-Kai. Zwei Bomben fallen weit weg ins Meer, eine nach der anderen.
[ren augen weint links]
> Kōji kreist, bis das Fischerboot da ist. Er hat dafür Sprit verbraucht, den er für etwas anderes wollte.
= 1
[shidenkai steigt abend ruhig]
koji (funk): Wir sind nicht alt geworden, Ren. Aber wir sind quitt.
> Dann wackelt er mit den Flächen und fliegt nach Osten, wo es schon dunkel ist.
:warten
= 1 dunkel
[ren rücken nacht]
> Eine Shiden-Kai hat Sprit bis neun. Um elf steht Ren noch immer an der Bahn. Um eins bringt ihm jemand eine Decke.
= 1
[otaka halb müde baracke]
> Gegen Morgen setzt sich jemand neben ihn auf die Bank. Es ist Ōtaka. Er sagt lange nichts. Ren hat ihn noch nie sitzen sehen, wenn andere warten.
= 2
[namensheft]
> Er legt ihm das Heft in den Schoß. Drei Jahre, jeden Abend eine Seite. Name, Alter, Uhrzeit. Kein Wort über Blüten.
[otaka nah trauer baracke]
otaka: Irgendjemand muss sie aufzählen. Ich kann es nicht. Ich habe die meisten davon losgeschickt.
? „Warum haben Sie es aufgeschrieben?“ -> warum {otaka+1, set heftfrage}
? Das Heft nehmen. Nichts sagen. -> stumm {herz+1, set heftstumm}
:warum
= 1
[otaka augen weint]
otaka: Damit es nicht so leicht ist. … Es hat nicht geholfen. Es war trotzdem leicht. Jeden Morgen.
-> polizei
:stumm
= 1
[otaka augen müde]
> Ōtaka nickt. Er hat keine Vergebung erwartet. Er hatte nur Angst, das Heft könnte verloren gehen.
:polizei
= 1
[tuer]
> Zwei Männer der Marinepolizei warten vor der Tür. Sie sind höflich. Ōtaka zieht die Mütze gerade. Dann geht er mit, als hätte er sie bestellt.
= 2
[namensheft voll]
> Den letzten Namen schreibt Ren selbst hinein. Sakaki Kōji.
[ren nah trauer links baracke]
> Bei der Uhrzeit lässt er die Zeile leer.
= 1
[propeller]
> Am nächsten Tag nehmen sie die Propeller ab. Sie legen sie nebeneinander ins Gras wie Fische. Danach sehen die Maschinen aus, als hätten sie nie fliegen können.
= 1
[flugheim]
> 30. August. Ein silbernes Flugzeug landet in Atsugi. Ein General mit einer Pfeife steigt aus. Alle Kameras sehen dorthin.
= 1-2
[ren rücken abend]
> Niemand sieht den Mann am Bahnsteig, mit einem Heft in der Jacke und einem Kochtopf unter dem Arm.
[ren nah müde links flugheim]
ren (denkt): Sechs Stunden bis Nagano. Wie sagt man ihr das?
[kochtopf]
> Er hat nie gelernt, wie man Kartoffeln kocht. Er wird es lernen.
@ende m19
`,
epilog:`
= 1
[notwerft]
> Fukagawa, Frühling 1946. Zwischen den Baracken aus verkohltem Holz steht etwas Helles. Ren baut ein Boot.
= 2
[ren nah ruhig links notwerft]
> Es ist das erste. Es hat zu viele Nägel und liegt schief im Wasser. Der Fischer, der es gekauft hat, sagt, es fährt.
{if hiranolebt} [hirano nah lacht notwerft]
{if hiranolebt} hirano: Zu viele Nägel! Wer hat dir das beigebracht? Ich nicht. Rutsch mal.
{if hiranotot} [fumi nah weint]
{if hiranotot} > In Yokohama gibt er das Notizbuch zurück. Selbst, wie versprochen. „Seite drei“, sagt er. „Seite drei hat mich heimgebracht.“
= 1
[tafel]
> Akane unterrichtet in einer Baracke mit einem Loch im Dach. Bei Regen rücken alle zusammen.
= 2
[akane nah ruhig]
> Am ersten Tag hat ein Junge auf ihre Hände gezeigt. Sie hat sie nicht versteckt. Sie hat sie hochgehalten.
[akane halb lächelt]
akane: Das ist eine Landkarte. Hier war ein Kanal. Und hier, siehst du, hier bin ich herausgekommen.
= 1
[kochtopf leer]
> Sonntags gibt es Kartoffeln. Sie schreit den Topf nicht an. Nur einmal, im Herbst. Danach geht es ihr besser.
= 2 dunkel
[dose voll nacht]
{if todapost} > Abends trägt Ren Briefe aus. Zu jedem in der Dose gehört eine Tür. Bei Todas Mutter steht schon eine Schale Pflaumen bereit.
{if !todapost} > Abends trägt Ren Briefe aus. Zu jedem in der Dose gehört eine Tür. Den von Toda bringt er zuerst.
[ren nah müde links nacht]
> Er sagt überall dasselbe. Dass er dabei war. Dass er zurückgekommen ist. Und dass es ihm leid tut, beides.
= 1
[notwerft]
{if m18_tot<1&m13_kuri} > Manchmal kommt Post zurück. Asai lernt Zahnarzt. Kuri hat eine Tochter und fragt, wie man einen Kinderwagen lenkt, wenn einem jemand am Flügel hängt.
{if m18_tot<1&!m13_kuri} > Manchmal kommt Post zurück. Asai lernt Zahnarzt. Kuris Mutter schickt jeden Winter ein Paar warme Socken.
{if m18_tot>=1} > Manchmal kommt Post zurück. Manchmal kommt der Umschlag zurück, ungeöffnet. Er versteht beides.
{if m8_n1&motorluege} > Der Junge, dessen Motor im Oktober ausgesetzt hat, führt eine Werkstatt. Er sagt, er hört so etwas.
= 2
[namensheft voll]
> Jedes Jahr am 15. August setzt er sich ans Wasser und liest das Heft vor. Laut, von der ersten Seite an. Es dauert bis zum Abend.
{if m7_17} [siebzehn]
{if m7_17} > Zum Schluss sagt er immer noch eine Zahl. Siebzehn. Den Namen dazu hat er nie erfahren.
{if !m7_17} [ren profil müde links abend]
{if !m7_17} > Zum Schluss kommen die, deren Namen er nicht weiß. Für die ist er einfach still.
= 1
[ren profil trauer links abend]
> Kōji liest er als Letzten. Eine Uhrzeit hat er nie eingetragen. Akane sagt, das sei die einzige Lüge im ganzen Heft. Er sagt, es sei keine.
= 1 dunkel
[schwarz]
> Vierzig Jahre später.
= 1
[sumidaneu]
> Fukagawa, August 1985. Am Ufer steht Beton, darüber die Autobahn. Der Fluss ist derselbe.
= 2
[renalt nah ruhig links sumidaneu]
> Vierundsechzig Boote hat er gebaut. Das letzte liegt noch da. Es hat genau die richtige Zahl Nägel.
[akanealt nah lächelt sumidaneu]
akanealt: Da vorn steht einer und sieht seit zehn Minuten die Brücke an.
= 1-2
[tomalt halb ernst sumidaneu]
> Ein alter Amerikaner mit einem Stock. Er vergleicht das Ufer mit etwas, das er im Kopf hat. Nichts davon ist noch da.
[tomalt nah ernst]
tomalt: Sumimasen. … Takigawa? Marine? 1945?
[renalt augen schreck links]
renalt: … Weller. Thomas. Navigator. Ohio.
= 1
[amulett strich]
> Er hat es im September 1945 gefunden, als sie ihn aus dem Lager holten. Er wollte die Brücke noch einmal sehen. Es lag im Rinnstein, unter der Asche. Vierzig Jahre hat er es aufgehoben. Der Faden ist fast weiß.
= 2
[tomalt nah weint]
{if tomdavor} tomalt: Du hast dich vor mich gestellt. Ich habe nie gewusst, warum. Ich wollte fragen, bevor es zu spät ist.
{if !tomdavor} tomalt: Du hast in die Luft geschossen. Alle anderen wollten tiefer zielen. Ich habe nie gewusst, warum.
[renalt nah ruhig links]
renalt: Es war ein so langer Tag. Ich wollte, dass einer lebt.
= 1
[akanealt nah weint sumidaneu]
> Akane nimmt den Beutel in beide Hände. Sie hat ihn 1944 genäht. Es ist kein schöner Stich. Sie hatte Eile.
= 2
[mitsualt halb lacht links sumidaneu ~fingerpfiff]
!! ピィィィ
> Zwei Finger, ein Pfiff. Dreißig Kinder bleiben stehen. Frau Arai unterrichtet Englisch, und ihre Klasse gehorcht sofort.
[mitsualt nah lächelt links]
mitsualt: Das sind die Leute, von denen ich euch erzählt habe. Er baut Boote. Sie malt. Und er hier hat den ganzen Weg gerechnet.
= 1
[sumidaneu voll]
> Ein Mädchen fragt den Amerikaner, ob er damals Angst hatte. Mitsu übersetzt. Er denkt lange nach. „Ja“, sagt er. „Aber nicht genug.“
= 1
[sumida]
> Die Sonne geht unter. Der Himmel über dem Sumida wird rot wie Krapp, vom Wasser bis ganz oben. Akanezora.
= 2
[renalt profil ruhig links abend]
renalt: Früher hatte ich Angst vor diesem Himmel.
[akanealt profil lächelt abend]
akanealt: Und jetzt?
= 1
[renalt nah lächelt links abend]
renalt: Jetzt ist es nur ein Abend.
= 1 dunkel
[schwarz]
> In der Nacht zum 10. März 1945 starben in Tokio etwa hunderttausend Menschen, fast alle Zivilisten.
> In den Sondereinheiten flogen Tausende in den Tod. Viele waren keine zwanzig Jahre alt. Nicht jeder, der als Freiwilliger galt, war freiwillig dort.
> Vor ihnen lagen die Schiffe mit den anderen. Auch dort starben Tausende.
= 1 dunkel
[schwarz]
> Ren, Akane und Kōji hat es nicht gegeben.
> Die anderen schon.
> Für alle, die nicht zurückkamen.
@ende epilog
`,
};

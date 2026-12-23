(() => {
'use strict';
/* Akt X: Weites Land, 1941–1943. Zeitraffer-Fassung. */
K2.akt({ nr: 10, titel: 'Weites Land', zeit: '1941-06-22..1943-06', frage: 'Hatten Sie Kenntnis von Verbrechen?',
fakten: {
  babyn_jar: 'Du hast im September 1941 die Schlucht bei Kiew gesehen.', babyn_jar_gemeldet: 'Du hast von der Schlucht bei Kiew erzählt.', babyn_jar_weg: 'Du bist über Kiew nach Osten abgebogen, um nicht hinunterzusehen.', letzter_platz: 'Du hast im Januar 1943 das letzte Flugzeug aus einem Kessel geflogen.',
  stalingrad: 'Du warst in Stalingrad.', rosenstrasse: 'Du hast 1943 in der Rosenstraße gestanden.', gewarnt43: 'Du hast vor der Fabrikaktion gewarnt.', dora_deportiert: 'Dora ist 1943 abgeholt worden.', jonas_deportiert: 'Jonas ist 1943 abgeholt worden.', scheune_geflogen: 'Du hast 1943 mit einem Flugzeug von 1918 Menschen nach Schweden geflogen.',
  nina_verhoer: 'Nina Sorokina hat dich in der Gefangenschaft verhört.', nkfd: 'Du hast den Aufruf des Nationalkomitees unterschrieben.', gran_sasso: 'Du warst am 12. September 1943 auf dem Gran Sasso.', denunziert: 'Jemand hat dich angezeigt.', maass_warnung: 'Kommissar Maaß hat dich gewarnt.',
  hundert: 'Du hast aufgehört, deine Siege zu zählen.', bericht_he177: 'Du hast geschrieben, dass die He 177 brennt.', koeln: 'Du warst in der Nacht der tausend Bomber über Köln.', kind_gefallen: 'Dein Kind ist gefallen.', ruth_deportiert: 'Ruth und Emil sind abgeholt worden.', kasulke_geholfen: 'Frau Kasulke hat für dich gelogen.',
},
stationen: {
jost: { n: 'Jäger im Osten', zeit: '1941-06-22..1942-10', ort: 'Smolensk', bei: 'front2 jagd2 flug soldat osten', tuer: 'Mit den Jägern nach Osten.', dann: 'nerven +1', weiter: 'stal tun njr bao', zuege: 3, t: `
> Am ersten Tag zerstört ihr mehr Flugzeuge, als ihr selbst habt. Die Jungen lachen beim Zählen. Im Dezember schneidet ihr das Öl mit dem Messer.` },
kost: { n: 'Kampfflieger im Osten', zeit: '1941-06-22..1942-10', ort: 'Orscha', bei: 'front2 bomben2 flug soldat osten', tuer: 'Mit den Kampffliegern nach Osten.', dann: 'nerven +1', weiter: 'stal njr bao kess', t: `
> Das Land hört nicht auf. Auf der Karte ist zwischen zwei Städten nichts eingezeichnet, und in dem Nichts wohnen Leute.` },
demj: { n: 'Demjansk', zeit: '1942-02..1942-10', ort: 'Pleskau', bei: 'front2 transport2 flug soldat osten', tuer: 'Mit den Transportern in einen Kessel.', dann: 'mehrmot +1', weiter: 'stal sturm kess vers', t: `
> Hunderttausend Mann in einem Sack aus Schnee, und ihr füttert ihn aus der Luft. Es gelingt. Das ist das Schlimmste daran, sagt später ein Zahlmeister.` },
afr: { n: 'Afrika', zeit: '1941-06-22..1942-10', ort: 'Derna', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Afrika.', dann: 'ruf_presse +1', weiter: 'tun sturm trent', t: `
> Sand im Tee, Sand im Vergaser, Sand in den Briefen. Ein Berliner Junge namens Marseille schießt an einem Tag siebzehn ab. Vier Wochen später steigt er aus einer brennenden Maschine und trifft das Leitwerk.` },
nj42: { n: 'Nachtjagd', zeit: '1941-06-22..1942-10', ort: 'Venlo', bei: 'front2 nacht2 flug soldat', tuer: 'Nachts über Holland und dem Rhein.', dann: 'blind +1', weiter: 'njr test43', t: `
> Du schläfst am Tag, hinter schwarzem Papier. Wenn du aufwachst, weißt du manchmal nicht, welcher Krieg es ist.` },
rech: { n: 'Rechlin', zeit: '1941-06-22..1942-10', ort: 'Rechlin', bei: 'flug erprobung geheim', tuer: 'Nach Rechlin, Erprobungsstelle.', dann: 'motor +1, wissen +1', weiter: 'test43 vers sturm', t: `
> Sie wollen Bomber, die stürzen können, und Jäger, die Bomber sind. Du schreibst Berichte. Die Berichte werden abgeheftet, sorgfältig, in der Reihenfolge der Beerdigungen.` },
pow42: { n: 'Trent Park und Kanada', zeit: '1941-06-22..1942-10', ort: 'Bowmanville', bei: 'haft england', fall: 'gefangen >= 1 | stn = pow40', dann: 'englisch', weiter: 'trent', t: `
> Mit dem Schiff nach Kanada. Der See vor dem Lager ist so groß, dass ihr das andere Ufer für Amerika haltet. Ihr legt einen Garten an und eine Theatergruppe.` },
ata42: { n: 'Air Transport Auxiliary', zeit: '1941-06-22..1942-10', ort: 'Hamble', bei: 'england', tuer: 'Weitermachen, auf dieser Seite.', dann: 'kunst +1', weiter: 'ata43', t: `
> Frauen fliegen hier Spitfires, seit Anfang 1941, für weniger Geld, ab 1943 für das gleiche. [kaethe.kennt ? Du schreibst Käthe davon und weißt, dass der Brief nicht ankommt. | ] [held.fliegt ? Du fliegst mit einem Ringbuch auf dem Knie, eine Seite je Flugzeugtyp. | Du sortierst Landkarten und kennst bald jeden Hügel zwischen Hull und Hamble.]` },
ug42: { n: 'Versteck', zeit: '1941-06-22..1942-10', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'In Berlin bleiben. Jemand muss Brot holen.', dann: 'ruf_grund +1', weiter: 'vers lag43', erbe: 'vers', einstieg: 1, zuege: 3, t: `
> Seit September tragen sie den Stern. Seit Oktober fahren vom Bahnhof Grunewald Züge, mit Fahrkarten dritter Klasse, einfache Fahrt, vier Pfennig je Kilometer. [versteckt >= 1 ? Bei euch fährt niemand. Bei euch hustet nur manchmal eine Wand. | Du kennst die Zahlen, weil du jemanden bei der Reichsbahn kennst.]` },
sugef: { n: 'Gefangen im Osten', zeit: '1941-06-22..1942-10', ort: 'Jelabuga', bei: 'haft osten', fall: 'gefangen >= 1', chance: 1, dann: 'nerven +2', weiter: 'bao lag43', t: `
> Kohlsuppe, Holz, Kohlsuppe. [russisch ? Du verstehst, was die Posten reden. Sie reden von zu Hause, wie ihr. | Du lernst drei Wörter: Brot, schnell, morgen.]` },
res42: { n: 'Résistance', zeit: '1941-06-22..1942-10', ort: 'Lyon', bei: 'frankreich geheim', tuer: 'In Frankreich weitermachen.', dann: 'ruf_grund +2', weiter: 'res43 lag43', t: `
> Du heißt jetzt [held.mann ? Henri und bist Elsässer, | Henriette und bist Elsässerin,] das erklärt [held = lene ? alles, auch das Schweigen. | den Akzent.] Bei Vollmond kommen Flugzeuge, die auf einem Rübenfeld landen. Du suchst die Felder aus.` },
strf: { n: 'Strafbataillon', zeit: '1941-06-22..1942-10', ort: 'Welikije Luki', bei: 'soldat front2 straf osten erde2', fall: 'akte >= 4', chance: .5, dann: 'strafversetzt #wehrpass, nerven +2', weiter: 'kess lag43 bao', t: `
> Man hat dir das Fliegerabzeichen abgenommen und eine Schaufel gegeben. Ihr räumt Minen, indem ihr geht.` },
stal: { n: 'Stalingrad, Luftbrücke', zeit: '1942-11-23..1943-02', ort: 'Tazinskaja', bei: 'front2 transport2 flug soldat osten', tuer: 'Zur Luftbrücke nach Stalingrad.', dann: 'stalingrad, nerven +2', weiter: 'rv ost44 norm stab44', zuege: 3, t: `
> Göring hat fünfhundert Tonnen am Tag versprochen. An einem guten Tag sind es hundert. Einmal ladet ihr aus und findet eine Kiste mit Majoran.` },
kess: { n: 'Im Kessel', zeit: '1942-11-23..1943-02-02', ort: 'Stalingrad', bei: 'soldat front2 osten erde2', tuer: 'Dorthin, wo man euch absetzt.', dann: 'stalingrad, nerven +3', weiter: 'bao44 kz44 ost44', t: `
> Ein Keller, neunzehn Mann, ein Klavier ohne Deckel. Oben Panzer, unten Brot, dreißig Gramm. Man hört die Transporter kommen und zählt, wie viele wieder gehen.` },
tun: { n: 'Tunesien', zeit: '1942-11..1943-05', ort: 'Tunis', bei: 'front2 transport2 flug soldat', tuer: 'Nach Tunis, solange es uns gehört.', dann: 'nerven +1', weiter: 'rv norm abh', t: `
> Am Palmsonntag 1943 schießen sie vor Kap Bon in zehn Minuten Dutzende Transporter ab. Du bist fünf Minuten später dran und fliegst durch Benzin, das auf dem Wasser brennt.` },
sturm: { n: 'Gran Sasso', zeit: '1942-11..1943-09-20', ort: 'Pratica di Mare', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern.', wenn: 'segel >= 1', dann: 'orden +1', weiter: 'kg200 norm stab44', t: `
> Monatelang wartet ihr, dann kommt der Befehl für ein Hotel auf einem Berg. Zehn Segler, eine Wiese, die auf dem Foto flach aussah.` },
njr: { n: 'Nachtjagd über dem Ruhrgebiet', zeit: '1942-11..1943-06', ort: 'Sankt Trond', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd über dem Ruhrgebiet.', dann: 'blind +1, nerven +1', weiter: 'wild rv me', t: `
> Seit März kommen sie jede klare Nacht. Unter dir liegt Essen, und du weißt, in welcher Straße deine Kusine wohnt. Dann weißt du es nicht mehr.` },
test43: { n: 'Strahlflugzeug', zeit: '1942-11..1943-06', ort: 'Lechfeld', bei: 'flug erprobung geheim', tuer: 'Zu dem Flugzeug ohne Propeller.', wenn: 'motor >= 2 | kunst >= 2', dann: 'motor +1, orden +1', weiter: 'me stab44 kg200', t: `
> Es rüttelt nicht. Es schiebt, als hätte jemand die Hand in deinem Rücken. Nach zwanzig Minuten ist der Tank leer und nach zehn Stunden das Triebwerk hin.` },
bao: { n: 'Nationalkomitee', zeit: '1943-02..1943-06', ort: 'Krasnogorsk', bei: 'haft osten politik', tuer: 'Zuhören, was die anderen im Lager vorhaben.', dann: 'wissen +1', weiter: 'bao44', t: `
> Schriftsteller, Generale und Gefreite an einem Tisch, das gibt es nur hier. Man legt euch einen Aufruf vor. Die Fahne darüber ist schwarz-weiß-rot, das sollte die Generale beruhigen.` },
trent: { n: 'Trent Park', zeit: '1942-11..1943-06', ort: 'Cockfosters', bei: 'haft england', tuer: 'Abwarten.', dann: 'abgehoert #abhoerprotokoll', weiter: 'abh', t: `
> Ein Herrenhaus voller Offiziere, Billard, Rosen, Whisky. In den Lampen sitzen Mikrofone. Ein General erzählt beim Billard, was er bei Dünaburg gesehen hat, und stößt dabei die Weiße.` },
ata43: { n: 'Air Transport Auxiliary', zeit: '1942-11..1943-06', ort: 'White Waltham', bei: 'england', tuer: 'Bleiben, bis es vorbei ist.', dann: 'ruf_truppe +1', weiter: 'aeu', t: `
> Du bringst Lancasters zu Plätzen, von denen sie nach Hause fliegen. Zu dir nach Hause. [held.fliegt ? Einmal liegt im Schacht schon die Zielkarte: Berlin. | Einmal liegt auf deinem Tisch die Zielkarte: Berlin.]` },
vers: { n: 'Fabrikaktion', zeit: '1942-11..1943-06', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'Nach Berlin. Jemand hat gesagt, bald sei die Stadt „judenfrei“.', dann: 'ruf_grund +1', weiter: 'vers44 stab44 kz44', erbe: 'vers44', einstieg: 1, zuege: 3, t: `
> Der Winter ist lang, und die Marken reichen für [versteckt >= 1 ? einen Menschen weniger, als hier essen. | eine Person, wenn sie wenig isst.] Die Bomben sind schlimm für alle, aber wer keinen Namen hat, darf nicht in den Keller.` },
res43: { n: 'Maquis', zeit: '1942-11..1943-06', ort: 'Vercors', bei: 'frankreich geheim', tuer: 'In die Berge.', dann: 'ruf_grund +1', weiter: 'maq kz44 aeu', t: `
> Junge Franzosen, die nicht zur Arbeit nach Deutschland wollen, und ein Deutscher, der auch nicht will. Ihr habt vierzig Gewehre und einen Käse.` },
lag43: { n: 'Lager', zeit: '1942-11..1943-06', ort: 'Buchenwald', bei: 'haft', fall: 'akte >= 4 | stn = strf | stn = sugef | ruf_grund >= 7', chance: .3, dann: 'nerven +3, wissen +3', weiter: 'kz44 bao44', erbe: 'kz44', t: `
> [bei.osten ? Ein anderes Land, ein anderer Zaun. | Am Tor steht ein Satz, den man von innen lesen soll.] Du lernst, wo man im Block steht, damit man morgens noch steht. Einer gibt dir eine halbe Scheibe Brot und will nichts dafür.` },
},
szenen: [
{ id: 'hundert', zeit: '1941-07-15..1942-10', bei: 'jagd2', wenn: 'siege >= 1', gew: 1, t: `
> Mölders hat hundert, als Erster. Man dachte, achtzig, das war Richthofen, das ist die Grenze. Jetzt haben in jeder Gruppe drei Leute hundert. In der Schreibstube druckt man längere Formulare.
? Weiterzählen. {ruf_presse +1}
? Aufhören, die eigenen einzutragen. {hundert, ruf_truppe +1}
` },
{ id: 'kiew', art: 'fest', zeit: '1941-09-29..1941-09-30', bei: 'osten', wenn: '!bei.haft', t: `
> Kurierflug nach Kiew. Vor der Stadt liegt eine Schlucht. Lastwagen, Kleiderhaufen, eine Reihe Menschen, die bis zu den ersten Häusern reicht. Es ist sehr hell, und man hört nichts als den eigenen Motor.
? Hinuntersehen, bis du verstehst. {babyn_jar @Kiew, wissen +4, nerven +3} -> sehen
? Nach Osten abbiegen. {babyn_jar_weg @Kiew, wissen +1, schuld +1}
-> ende
:sehen
> Nach der Landung fragt dich ein Feldwebel, ob du über Nord oder Süd gekommen bist. „Süd“, sagst du. „Besser so“, sagt er.
? Es in der Messe erzählen. {babyn_jar_gemeldet ~egon, akte +2, ruf_grund +1}
? Es niemandem erzählen. {schuld +1}
? Es aufschreiben und nach Hause schmuggeln. {babyn_jar_gemeldet #aufzeichnung, ruf_grund +1}
` },
{ id: 'udet_tot', art: 'fest', zeit: '1941-11-18..1941-11-25', bei: 'berlin rech', wenn: 'udet.tot', t: `
> Udet sei beim Erproben einer neuen Waffe verunglückt, sagt das Radio. Staatsbegräbnis. In Rechlin weiß jeder, welche Waffen erprobt werden, und es war keine neue dabei.
? Mitgehen, hinter dem Sarg. {wissen +1}
{wenn karikatur}? Die Karikatur ansehen und zu Hause bleiben. {wissen +1}
? Weiterarbeiten. {}
` },
{ id: 'he177', zeit: '1941-09..1942-10', bei: 'rech', t: `
> Vier Motoren, zu zweien gekoppelt, zwei Propeller. Sie brennt im Stand, im Start und einmal in der Halle. Das Protokoll liegt schon ausgefüllt da, es fehlt nur deine Unterschrift.
? Unterschreiben. {schuld +1, orden +1}
? Darunterschreiben: „Sie brennt.“ {bericht_he177 #protokoll, ruf_partei -1, ruf_truppe +1}
` },
{ id: 'koeln', ort: 'Köln', art: 'fest', zeit: '1942-05-30', bei: 'nj42', t: `
> Tausend Bomber auf Köln. Es ist so hell, dass du das Zifferblatt lesen kannst. Der Dom steht schwarz darin, wie etwas, das man vergessen hat anzuzünden.
? Schießen, bis die Trommeln leer sind. {koeln @Köln, siege +1, gemeldet +1, nerven +2}
? Einem folgen, der brennt, bis die Fallschirme aufgehen. {koeln @Köln, nerven +1}
` },
{ id: 'stern', art: 'fest', zeit: '1941-09-19..1941-10', bei: 'berlin', held: 'alle', wenn: 'dora.da | jonas.da', rolle: { gast: 'jude & da' }, t: `
> $gast näht. Der Stoff ist billig, und die Zacken fransen aus. Jemand hat sich überlegt, dass er zehn Pfennig kostet und dass man ihn selbst bezahlt.
? Euch auf der Straße unterhaken. {gast.bez +2, akte +1, ruf_grund +1}
? Den Mantel darüber halten. {gast.bez +1}
? Vorschlagen, nicht mehr hinauszugehen. {versteckt +1, gast.versteckt = 1, versteck ~kasulke, ruf_grund +1}
` },
{ id: 'kasulke_wahl', art: 'fest', zeit: '1942-01..1942-10', bei: 'berlin', held: 'alle', wenn: 'versteckt >= 1 & kasulke.lebt & kasulke.kennt', t: `
> Es wird geklingelt, und es ist nicht das Zeichen. Zwei Herren in Mänteln. Sie sagen, es sei eine Meldung eingegangen, über Schritte.
{wenn kartoffeln | kasulke.bez >= 2}kasulke: Schritte? Das bin ich. Ich gieße da die Blumen. Fragen Sie doch meinen Arzt, was der zu meinen Beinen sagt.
{wenn kartoffeln | kasulke.bez >= 2}-> gut
{wenn wahr.denunziant = kasulke}-> schlecht
> Die Tür gegenüber ist einen Spalt offen. Dahinter steht sie und sagt nichts. Es ist nicht klar, wozu sie nichts sagt.
? Die Herren hineinbitten und Kaffee anbieten, echten. {nerven +2, geld -1} -> knapp
? Fragen, ob sie einen Haftbefehl haben. {akte +2} -> knapp
:gut
> Die Herren gehen. Frau Kasulke bleibt noch eine Weile stehen. „Der Winter dreiundzwanzig“, sagt sie dann, „da hatte ich Hunger.“ [wahr.kasulke = ja ? Über deiner Decke knarrt es, wo niemand wohnt. | ]
{dann kasulke.schuld -1, kasulke_geholfen}
-> ende
:schlecht
{dann denunziert #anzeige, akte +3, versteckt -1, nerven +2}
> Sie gehen direkt zum Hängeboden. Sie wussten, wo er ist. Er ist leer, seit einer Stunde, weil jemand zu früh Angst bekommen hat. Sie nehmen dich mit, für drei Tage.
-> ende
:knapp
{dann akte +1}
> Einer der beiden lehnt sich beim Gehen an die Wand und klopft, wie zum Spaß. Es klingt hohl. Er sieht dich an und sagt, morgen sei auch noch ein Tag.
` },
{ id: 'maass_warnt', zeit: '1942-06..1943-06', bei: 'berlin', held: 'alle', wenn: 'maass.kennt & maass.lebt & akte >= 2', gew: 1, t: `
> Ein Anruf ohne Namen. [held = hannes ? Du kennst die Stimme, sie hat dich 1921 verhört. | Die Stimme sagt, sie habe Hannes einmal verhört, 1921.]
maass: [wahr.maass = ja ? Ihr Wasserhahn soll morgen früh repariert werden. Um sechs. Ich würde nicht zu Hause sein. | Ich habe hier noch eine alte Sache von Ihnen liegen. Kommen Sie doch einmal vorbei.]
? In derselben Nacht alle fortbringen. {maass_warnung ~maass, nerven +1, maass.schuld +1}
? Auflegen. {maass_warnung ~maass, akte +1}
` },
{ id: 'lene_liest', art: 'fest', zeit: '1943-02-10..1943-02-26', bei: 'berlin', held: 'alle', wenn: 'lene.da & lene_liest & lene.hilft & held != lene', t: `
> Lene hat im Café am Kurfürstendamm zwei Männern beim Essen zugesehen. Durch die Scheibe, von der Straße aus. Sie schreibt es dir auf die Zeitung: „Samstag früh. Alle Betriebe. Lastwagen vom Zirkus.“
? Es weitersagen, noch heute Nacht. {gewarnt43 ~lene, ruf_grund +2, gerettet +2, lene.bez +1}
? Fragen, ob sie sich nicht irrt. {lene.bez -2}
` },
{ id: 'fabrik_warnen', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wenn: 'dora.da | jonas.da', wahl: 'Zum Werkstor fahren, bevor die Lastwagen kommen.', rolle: { gast: 'jude & da' }, t: `
> Halb sieben, Siemensstadt. $gast steht in der Schlange vor dem Tor, auf dem Mantel der Stern. Hinter dir biegen die ersten Lastwagen ein.
? Hupen und rufen, das Kind habe Fieber. {gewarnt43 ~kasulke, gast.bez +3, versteckt +1, gast.versteckt = 1, ruf_grund +2, gerettet +1, akte +1} -> gut
? Warten, ob $er(gast) dich sieht. {schuld +1} -> spaet
:gut
> Der Vorarbeiter sieht auf die Uhr, sieht auf die Lastwagen und sagt sehr laut: „Dann aber schnell.“
-> ende
:spaet
{dann gast.weg = abgeholt, fort gast}
{wenn gast = dora}{dann dora_deportiert}
{wenn gast = jonas}{dann jonas_deportiert}
> $Er(gast) sieht dich, als die Plane schon zu ist. Nein. Du hast nur gesehen, wie die Plane zugeht.
` },
{ id: 'fabrik_haus', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben. Es ist Samstag, und jemand muss die Tür bewachen.', t: `
> Den ganzen Tag fahren Lastwagen. Gegen Abend liegt im Hof ein einzelner Kinderschuh, und niemand hebt ihn auf, weil ihn jeder gesehen hat.
{wenn jonas.da & !jonas.versteckt & !gewarnt43}{dann jonas_deportiert, jonas.weg = abgeholt, fort jonas}
{wenn ruth.da & ruth_blieb & !versteckt}{dann ruth_deportiert, fort ruth, fort emil}
? Ihn aufheben. {wissen +2, schuld +1}
? Die Vorhänge schließen. {wissen +1, schuld +2}
` },
{ id: 'rosenstrasse', art: 'fest', zeit: '1943-02-28..1943-03-05', wenn: 'ehe = dora & dora.lebt & !dora.fort & !bei.haft & bei.berlin', gew: 5, t: `
> Dora ist in der Rosenstraße 2, mit den anderen aus Mischehen. Vor dem Haus stehen Frauen, erst hundert, dann viel mehr, und ein paar Männer. Sie rufen: Gebt uns unsere Männer wieder. Du rufst: Meine Frau.
? Stehen bleiben, auch als ein Maschinengewehr aufgebaut wird. {rosenstrasse ~dora #foto, dora.bez +3, akte +1, ruf_grund +2} -> frei
? In Uniform hineingehen und nach ihr verlangen. {rosenstrasse ~dora, dora.bez +2, akte +2} -> frei
:frei
> Nach einer Woche geht die Tür auf. Sie trägt noch denselben Mantel. Sie sagt, sie habe deine Stimme erkannt, du rufst wie auf dem Flugplatz.
` },
{ id: 'letzter_platz', art: 'fest', zeit: '1943-01-10..1943-01-22', bei: 'stal', t: `
> Gumrak, Schneesturm, Wracks links und rechts der Bahn. Zwölf passen hinein. Zweihundert stehen da. Ein Feldwebel mit einer Liste sieht dich an, als könntest du rechnen.
? Nach Verwundung nehmen, wie die Liste es sagt. {letzter_platz @Stalingrad ~otto, gerettet +2, nerven +3}
? Achtzehn hineinlassen. {letzter_platz @Stalingrad ~otto, gerettet +3, nerven +3} -> schwer
? Einfach starten. {letzter_platz @Stalingrad, schuld +3, nerven +3} -> leer
-> ende
:schwer
% heil 78, gefallen 22
:heil
> Der Motor schreit, und das Heck hebt sich erst hinter dem letzten Wrack. An der Tür hat jemand seinen Handschuh verloren, von außen.
-> ende
:gefallen
{dann stirbt held Stalingrad}
> Sie hebt ab. Sie steigt nicht.
-> ende
:leer
> An den Flächen hängen noch Hände. Dann nicht mehr. Hinten sitzen vier Mann, wo zwölf Platz gehabt hätten.
` },
{ id: 'nina_verhoer', art: 'folge', zeit: '1941-09..1945-04', wenn: 'nina.lebt & bei.haft & bei.osten', rolle: { hauptmann: 'fort: nina' }, t: `
> Der Vernehmungsoffizier ist eine Frau, mit Fliegerabzeichen und einer Narbe am Kinn. Sie blättert in einer Akte, auf der ein Name steht, den du 1926 in Lipezk getragen hast.
hauptmann: Es brennt gerade kein Flugzeug. Also: Wie soll ich Sie rufen?
? „Hannes.“ {nina_verhoer #akte, nina.bez +1, nina.weg = da} -> gut
? Den falschen Namen sagen. {nina_verhoer #akte} -> falsch
:gut
> Sie schließt die Akte und setzt dich auf die Liste derer, die in der Küche arbeiten. [wahr.nina = ja ? Beim Hinausgehen sagt sie: „Ich habe damals jede Woche geschrieben, dass Sie langweilig sind.“ | Beim Hinausgehen sagt sie: „Ich habe damals nie etwas über Sie geschrieben. Es hat mich vier Jahre gekostet.“]
-> ende
:falsch
> Sie nickt und schreibt ihn auf. „Dann bleibt der andere draußen“, sagt sie. „Das ist vielleicht besser für ihn.“
` },
{ id: 'komitee', art: 'fest', zeit: '1943-04..1943-06', bei: 'bao', t: `
> Der Aufruf liegt da, man reicht dir den Füller. Wenn du unterschreibst, erfährt es Berlin, und in Berlin gibt es Sippenhaft.
? Unterschreiben. {nkfd #aufruf, ruf_grund +2}
? Mit falschem Namen unterschreiben. {nkfd, ruf_grund +1}
? Ablehnen. {ruf_truppe +1, nerven +1}
` },
{ id: 'gran_sasso', art: 'fest', zeit: '1943-09-12', bei: 'sturm', t: `
> Die Wiese ist ein Hang voller Steine. Du drückst den Segler hinein, bis er zerbricht. Kaum ein Schuss fällt. Aus dem Hotel tritt ein müder Mann im Mantel, und ein großer Österreicher stellt sich neben ihn, für den Fotografen.
? Dich dazustellen. {gran_sasso #foto, ruf_presse +2, ruf_partei +1}
? Die Verletzten aus dem vierten Segler holen. {gran_sasso, ruf_truppe +2}
` },
{ id: 'abhoeren', art: 'fest', zeit: '1942-12..1944-10', bei: 'trent abh', t: `
> Beim Schach fragt dein Gegenüber beiläufig, ob du im Osten etwas gesehen hast. Er zieht den Läufer. Die Lampe summt.
{wenn babyn_jar}? Es erzählen, langsam und deutlich, in Richtung der Lampe. {babyn_jar_gemeldet #abhoerprotokoll, nerven -1}
{wenn dorf}? Von einem Dorf im Baltikum erzählen, 1919. {dorf ~dietz #abhoerprotokoll, nerven -1}
? Vom Wetter reden. {}
? „Reden Sie etwas lauter, die Herren im Keller sind schwerhörig.“ {ruf_truppe +1}
` },
{ id: 'scheune_flucht', ort: 'Mark Brandenburg', art: 'folge', zeit: '1943-02..1943-06', wenn: 'scheune & !scheune_abgegeben & held.fliegt & !bei.haft & (bei.berlin | bei.erprobung) & (jonas.da | dora.da | versteckt >= 1)', rolle: { gast: '?jude & da' }, t: `
> Unter dem Stroh steht sie noch, die Fokker von 1918. Der Lack ist blind, die Mäuse haben den Sitz gefressen. Otto sagt, das Lager sei krank, aber es werde noch einmal gesund. Bis Schweden sind es zweihundert Kilometer.
{wenn gast}? Mit $gast auf dem Schoß starten, im Mondschein. {scheune_geflogen ~otto+willi, gerettet +1, gast.weg = schweden, fort gast, gast.schuld +3, nerven +2, versteckt -1} -> flug
{wenn !gast | versteckt >= 2}? Die zwei aus deinem Versteck in den Rumpf legen und starten. {scheune_geflogen ~otto+willi, gerettet +2, nerven +2, versteckt = 0} -> flug
? Das Benzin lieber gegen Papiere tauschen. {ruf_grund +1, versteck ~willi}
-> ende
:flug
% drueben 82, wasser 18
:drueben
> Kein Radar der Welt sucht nach einem Doppeldecker aus Leinwand. In Schonen landest du neben einer Kuhherde. Ein Bauer fragt, welches Jahr ihr habt.
? Zurückfliegen. Zu Hause sind noch andere. {ruf_grund +2, nerven +1}
? Den Tank leer lassen und zu Fuß zur Fähre. {ruf_grund +1}
-> ende
:wasser
> Vor Trelleborg bleibt der Motor stehen. Fischer ziehen euch heraus, bevor es hell ist. Die Fokker schwimmt noch eine Weile, Holz schwimmt.
{dann nerven +2, verwundet +1}
` },
{ id: 'kind_faellt', art: 'still', zeit: '1941-08..1943-05', held: 'alle', chance: .4, wenn: 'kind1.front & kind1.lebt & held != kind1', dann: 'stirbt kind1 Osten, kind_gefallen, folge kind_nachricht 1941-09..1943-12' },
{ id: 'kind_nachricht', art: 'folge', zeit: '1941-09..1944', held: 'alle', wenn: 'kind_gefallen', t: `
= brief
> Der Umschlag ist von der Kompanie, nicht von ihm. Ihr legt ihn auf den Tisch und esst erst zu Ende, weil es so nicht wahr ist.
~ Er war sofort tot und hat nicht gelitten.
> Du hast diesen Satz selbst geschrieben, an andere, mehr als einmal.
? Ihn trotzdem glauben. {nerven +2}
? Beim Leutnant nachfragen. {nerven +3, wissen +1} -> frag
-> ende
:frag
~ Er hat bis zum Morgen nach Ihnen gerufen. Sie haben gefragt.
` },
{ id: 'mondfeld', art: 'fest', zeit: '1941-10..1942-10', bei: 'res42', held: 'alle', t: `
> Vollmond, drei Taschenlampen in einem Rübenfeld, in Form eines L. Aus dem Dunst sinkt ein kleines, hochbeiniges Flugzeug. Drei Minuten am Boden: zwei Leute hinaus, zwei hinein.
? Den zweiten Platz dem Funker geben, den sie suchen. {gerettet +1, ruf_grund +1}
? Dem Piloten den Weg um die Flakstellung zeichnen. {gerettet +1, wissen +1}
` },
{ id: 'schule_im_wald', art: 'fest', zeit: '1942-12..1943-06', bei: 'res43', held: 'alle', t: `
> Die Neuen sind achtzehn und haben Holzgewehre. Einer fragt, wie die Deutschen denken. Alle sehen dich an.
? „Pünktlich.“ {ruf_truppe +1}
? „Fragt mich nicht wie die. Fragt mich, wie sie fliegen.“ {ruf_grund +1, wissen +1}
` },
{ id: 'theater', zeit: '1941-07..1943-06', bei: 'pow42 trent', t: `
> Ihr spielt „Minna von Barnhelm“, und die Minna ist ein Bordschütze aus Gelsenkirchen. Im dritten Akt vergisst er den Text und sagt stattdessen, was in dem letzten Brief von zu Hause stand.
? Ihm soufflieren. {ruf_truppe +1}
? Ihn ausreden lassen. {ruf_truppe +1, nerven +1}
` },
{ id: 'kohlsuppe', art: 'fest', zeit: '1941-08..1943-05', bei: 'sugef bao', t: `
> Ein Posten, kaum älter als deine Schüler, zeigt dir ein Bild von einem Haus. Dann zeigt er nach Westen und macht mit der Hand ein Flugzeug und mit dem Mund ein Geräusch. Dann steckt er das Bild wieder ein.
? „Verzeih“, sagen. [russisch ? Du weißt, wie man es ausspricht. | Auf Deutsch, weil du es nicht anders kannst.] {ruf_truppe +1, schuld -1}
? Zu Boden sehen. {nerven +1}
` },
{ id: 'spitfire', art: 'fest', zeit: '1941-09..1943-05', bei: 'ata42 ata43', held: 'alle', t: `
> Eine Pilotin, zwanzig, Seidenstrümpfe unter dem Fliegeranzug, setzt sich in der Kantine zu dir, weil sonst nichts frei ist. Sie hört deinen Akzent und isst weiter. „Which side of Berlin?“, fragt sie nach dem Pudding.
? „Die, die ihr heute Nacht nicht trefft, hoffe ich.“ {ruf_truppe +1, nerven +1}
? „South-east. Johannisthal.“ {ruf_truppe +1}
` },
{ id: 'viktor_lager', zeit: '1941-06-22..1943-06', bei: 'lag43', wenn: 'viktor_haft & viktor.lebt', gew: 3, rolle: { maler: 'fort: viktor' }, t: `
> Der Mann mit dem rosa Winkel malt dem Kommandanten Postkarten. Er sieht dich, malt weiter und sagt, ohne die Lippen zu bewegen:
maler: Nummer 11 in meinem Adressbuch. Ich hatte dich herausgerissen. Sie hatten es schon fotografiert.
? Ihm dein Brot geben. {viktor.bez +3, viktor.kennt = 1, nerven +1}
? Um Verzeihung bitten. {viktor.bez +1}
` },
] });
})();

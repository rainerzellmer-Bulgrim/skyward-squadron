(() => {
'use strict';
/* Akt X: Weites Land, 1941–1943. Zeitraffer-Fassung. */
K2.akt({ nr: 10, titel: 'Weites Land', zeit: '1941-06-22..1943-06', frage: 'Hatten Sie Kenntnis von Verbrechen?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1943-02-27': ['Samstag früh, noch dunkel. Heute sollen die letzten Juden Berlins verhaftet werden, direkt an ihren Arbeitsplätzen in den Fabriken. Offiziell weiß niemand davon. Die Lastwagen stehen schon in den Seitenstraßen.', 'Was tust du?'],
},
fakten: {
  babyn_jar: 'Du hast im September 1941 die Schlucht bei Kiew gesehen.', babyn_jar_gemeldet: 'Du hast von der Schlucht bei Kiew erzählt.', babyn_jar_weg: 'Du bist über Kiew nach Osten abgebogen, um nicht hinunterzusehen.', letzter_platz: 'Du hast im Januar 1943 das letzte Flugzeug aus einem Kessel geflogen.',
  stalingrad: 'Du warst in Stalingrad.', rosenstrasse: 'Du hast 1943 in der Rosenstraße gestanden.', gewarnt43: 'Du hast vor der Fabrikaktion gewarnt.', dora_deportiert: 'Dora ist 1943 abgeholt worden.', jonas_deportiert: 'Jonas ist 1943 abgeholt worden.', scheune_geflogen: 'Du hast 1943 mit einem Flugzeug von 1918 Menschen nach Schweden geflogen.',
  nina_verhoer: 'Nina Sorokina hat dich in der Gefangenschaft verhört.', nkfd: 'Du hast den Aufruf des Nationalkomitees unterschrieben.', gran_sasso: 'Du warst am 12. September 1943 auf dem Gran Sasso.', denunziert: 'Jemand hat dich angezeigt.', maass_warnung: 'Kommissar Maaß hat dich gewarnt.',
  hundert: 'Du hast aufgehört, deine Siege zu zählen.', bericht_he177: 'Du hast geschrieben, dass die He 177 brennt.', koeln: 'Du warst in der Nacht der tausend Bomber über Köln.', kind_gefallen: 'Dein Kind ist gefallen.', ruth_deportiert: 'Ruth und Emil sind abgeholt worden.', kasulke_geholfen: 'Frau Kasulke hat für dich gelogen.',
},
stationen: {
jost: { n: 'Jäger im Osten', zeit: '1941-06-22..1942-10', ort: 'Smolensk', bei: 'front2 jagd2 flug soldat osten', tuer: 'Als Jäger an die Ostfront.', ruf: 'Smolensk, dann immer weiter. Am ersten Tag zerstört ihr mehr Flugzeuge, als ihr selbst habt.', dann: 'nerven +1', weiter: 'stal tun njr bao', zuege: 3, t: `
@ flugplatz | me109 62 64 s130 boden steht | flieger l lacht | flieger ml lacht | du r
> Am ersten Tag zerstört ihr mehr Flugzeuge, als ihr selbst habt. Die Jungen lachen beim Zählen. Wintersachen seien nicht nötig, sagt der Zahlmeister. Bis dahin sei alles vorbei.`, weg: `
@ zelt schnee | offizier l muede | du mr pelzmuetze | flieger r muede
> Im ersten Winter habt ihr das Öl mit dem Messer geschnitten. Im Oktober 1942 zählt keiner mehr mit. Für jede Maschine, die ihr abschießt, stehen zwei neue auf dem Gras. Die Jungen, die im Sommer 1941 beim Zählen gelacht haben, liegen an drei Stellen zwischen Smolensk und Rschew.
offizier: Wir geben Leute ab. Der Nachschub für Stalingrad braucht Piloten, die im Schnee landen können. Und Rommel sitzt in Afrika ohne Benzin. Da fliegt man wenigstens über Wasser.
{wenn frei.njr}offizier: Oder die Nachtjagd zu Hause. Dort sind es auch jede Nacht mehr, aber man stirbt auf Deutsch.
?? Wo fehlst du am meisten?` },
kost: { n: 'Kampfflieger im Osten', zeit: '1941-06-22..1942-10', ort: 'Orscha', bei: 'front2 bomben2 flug soldat osten', tuer: 'Mit den Bombern an die Ostfront.', ruf: 'Bahnhöfe, Brücken, Dörfer. Das Land hört nicht auf, und auf der Karte ist nichts eingezeichnet.', dann: 'nerven +1', weiter: 'stal tun njr bao kess', t: `
@ luft | he111 34 28 s110 g-24 | he111 66 52 s180 g-24
> Das Land hört nicht auf. Auf der Karte ist zwischen zwei Städten nichts eingezeichnet, und in dem Nichts wohnen Leute. Du siehst ihre Dächer.`, weg: `
@ zelt schnee | oberst l +buch | du mr pelzmuetze | flieger r muede
> Im Oktober 1942 stehen deutsche Truppen an der Wolga. Deine Besatzung ist die dritte, und deinen Beobachter fragst du nicht mehr nach seinem Vornamen. Man merkt ihn sich sonst.
oberst: Stalingrad, meine Herren! Noch vor Weihnachten. Wir brauchen Transportflieger für den Nachschub. Und in der Stadt selbst fehlen Offiziere, die den Flugzeugen vom Boden aus sagen, wo die Front ist. Drei Wochen, höchstens.
{wenn frei.tun}> Ein Teil des Geschwaders verlegt ans Mittelmeer. In Afrika sind die Amerikaner gelandet, und Rommel hat kein Benzin mehr.
{wenn frei.njr}> Und ein Platz wäre bei der Nachtjagd am Rhein. Er sagt es nur der Ordnung halber.
?? Wohin gehst du in diesem Winter?` },
demj: { n: 'Demjansk', zeit: '1942-02..1942-10', ort: 'Pleskau', bei: 'front2 transport2 flug soldat osten', tuer: 'Transportflieger im Osten.', ruf: 'Bei Demjansk sind hunderttausend Mann eingeschlossen. Ihr versorgt sie aus der Luft, durch Schnee und Flak.', dann: 'mehrmot +1', weiter: 'stal sturm kess vers', t: `
@ schnee | ju52 60 40 s150 g-24 | soldat 24 weit helm winkt | soldat 34 weit helm | kiste 46 92 s70
> Hunderttausend Mann in einem Sack aus Schnee, und ihr füttert ihn aus der Luft. Es gelingt. Das ist das Schlimmste daran, sagt später ein Zahlmeister: Seitdem glauben sie, dass es überall gelingt.`, weg: `
@ flugplatz schnee | ju52 66 64 s160 boden steht | offizier l | du mr pelzmuetze
> Im Oktober 1942 sind die Eingeschlossenen befreit. Die Zeitungen nennen es ein Wunder. Du hast zweihundertfünfundsechzig Wunder gezählt, so viele Transporter liegen im Wald.
offizier: Jetzt geht es nach Süden, zur Armee vor Stalingrad. Sie steht am Ende einer einzigen Bahnlinie. Da wird man uns brauchen. Einer von uns muss sogar hinein, an den Boden, als Einweiser.
{wenn frei.sturm}> Es gäbe noch etwas ohne Schnee: eine Einheit mit Lastenseglern, die im Süden auf irgendetwas wartet.
{wenn frei.vers}> Und in deinem Urlaub hat dir in Berlin jemand gesagt, dass jetzt jede Woche Züge fahren, vom Bahnhof Grunewald, und dass keiner zurückkommt. Ein Werk dort würde dich als Einflieger anfordern. Du müsstest nur unterschreiben.
?? Fliegst du nach Süden?` },
afr: { n: 'Afrika', zeit: '1941-06-22..1942-10', ort: 'Derna', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Afrika, zu Rommel.', ruf: 'Sand, Hitze und ein Krieg, den die Zeitungen fair nennen. Der Nachschub kommt über das Meer, wenn er kommt.', dann: 'ruf_presse +1', weiter: 'tun sturm trent', t: `
@ wueste +sand | me109 60 62 s130 boden steht | flieger l froh hemd | du r hemd schirm
> Sand im Tee, Sand im Vergaser, Sand in den Briefen. Ein Berliner Junge namens Marseille schießt an einem Tag siebzehn ab. Vier Wochen später steigt er aus einer brennenden Maschine und trifft das Leitwerk.`, weg: `
@ wueste abend | offizier l | du mr | flieger r weit
> Im Oktober 1942 greifen die Engländer bei El Alamein an, mit mehr Panzern, als Rommel Liter Benzin hat. Die Jäger stehen am Boden. Man könnte sie noch als Windfang benutzen.
offizier: Wir gehen zurück, tausend Kilometer oder mehr. Wer Transporter fliegen kann, holt Benzin über das Mittelmeer. Jeden Tag, solange noch einer durchkommt.
{wenn frei.sturm}> Ein anderer Befehl passt nicht dazu: In Italien suchen sie Flieger für Lastensegler. Wozu, steht nicht da.
?? Womit fliegst du aus der Wüste?` },
nj42: { n: 'Nachtjagd', zeit: '1941-06-22..1942-10', ort: 'Venlo', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjäger über Holland und dem Rhein.', ruf: 'Du schläfst am Tag und jagst in der Nacht. Es werden jede Woche mehr Bomber.', dann: 'blind +1', weiter: 'njr test43', t: `
@ stube nacht | du 40 nah schlaf hemd barhaupt
> Du schläfst am Tag, hinter schwarzem Papier. Wenn du aufwachst, weißt du manchmal nicht, ob es der erste Krieg ist oder der zweite.`, weg: `
@ buero nacht | offizier l | du mr | funker r weit muede
> Im Mai kamen sie zum ersten Mal zu tausend, nach Köln. Du hast in dieser Nacht drei abgeschossen, und am Morgen brannte Köln trotzdem. Im Oktober 1942 verlegt man euch dichter an das Ruhrgebiet.
offizier: Dahin kommen sie als Nächstes. Es wird schlimmer als alles bisher. Ich sage es Ihnen lieber gleich.
{wenn frei.test43}offizier: Oder Sie gehen nach Lechfeld. Dort fliegt ein Jäger ohne Propeller. Wenn der rechtzeitig fertig wird, brauchen wir vielleicht keine Nachtjagd mehr.
?? Bleibst du Nachtjäger?` },
rech: { n: 'Rechlin', zeit: '1941-06-22..1942-10', ort: 'Rechlin', bei: 'flug erprobung geheim', tuer: 'Testpilot in Rechlin.', ruf: 'Du erprobst, was die Front bekommen soll, und schreibst auf, was daran nicht stimmt. Gelesen wird es selten.', dann: 'motor +1, wissen +1', weiter: 'test43 vers sturm', t: `
@ buero +schreibtisch | oberst l zeigt | du r +buch
> Sie wollen Bomber, die stürzen können, und Jäger, die Bomber sind. Du schreibst Berichte. Die Berichte werden abgeheftet, sorgfältig, in der Reihenfolge der Beerdigungen.`, weg: `
@ buero +schreibtisch | offizier l +buch | du r | flieger ml weit
> Im Oktober 1942 landet dein letzter Bericht auf dem Stapel zu den anderen. Darin steht, dass der neue Bomber brennt, wenn man ihn scharf ansieht. Jemand hat mit Rotstift „Miesmacher“ an den Rand geschrieben.
{wenn frei.test43}offizier: In Lechfeld haben sie ein Flugzeug ohne Propeller. Dort kann man noch ehrlich sein, weil keiner etwas davon versteht. Gehen Sie hin, bevor jemand den Rand liest.
{wenn frei.sturm}> Eine Einheit im Süden braucht jemanden für Lastensegler. Das ist das Gegenteil von neu.
{wenn frei.vers}> Oder du lässt dich an ein Berliner Werk abgeben. Du warst letzte Woche dort und bist an einem Sammellager vorbeigekommen. Vor der Tür stand ein Möbelwagen, und es stiegen Menschen ein, keine Möbel. Seitdem denkst du an deinen Hängeboden.
?? Wofür willst du noch gut sein?` },
pow42: { n: 'Trent Park und Kanada', zeit: '1941-06-22..1942-10', ort: 'Bowmanville', bei: 'haft england', fall: 'gefangen >= 1 | stn = pow40', dann: 'englisch', weiter: 'trent', t: `
@ meer | schiff 64 70 s170 | englaender l | du mr
{wenn !kam.pow40}> Drei Wochen lang fragt man dich in einem Haus bei London nach Dingen, die man dort schon weiß. Dann bringt euch ein Schiff nach Kanada. Für dich ist der Krieg vorbei.
{wenn kam.pow40}> Neun Tage dauert die Überfahrt nach Kanada, und jeder an Bord hat Angst vor deutschen U-Booten, ihr auch.
> Der See vor dem Lager ist so groß, dass ihr das andere Ufer für Amerika haltet. Ihr legt einen Garten an und eine Theatergruppe.`, weg: `
@ lager schnee +zaun | englaender l +brief | du mr
> Im Oktober 1942 bekommst du als Einziger eine Fahrkarte zurück nach England. Die anderen sehen dich an, als hättest du etwas verkauft. Du weißt selbst nicht, warum.
englaender: Man möchte sich in London mit Ihnen unterhalten. Nur unterhalten. Es ist ein sehr schönes Haus.` },
ata42: { n: 'Air Transport Auxiliary', zeit: '1941-06-22..1942-10', ort: 'Hamble', bei: 'england', tuer: 'Weiter für die Engländer arbeiten.', ruf: 'Die Piloten der ATA bringen neue Flugzeuge vom Werk zur Front. Man fragt dort nicht lange, woher einer kommt.', dann: 'kunst +1', weiter: 'ata43', t: `
@ flugplatz | spitfire 62 62 s150 boden steht | frau l leder haube froh jung | du r
> Frauen fliegen hier Spitfires, für weniger Geld als die Männer. Erst ab 1943 bekommen sie das gleiche. [kaethe.kennt ? Du schreibst Käthe davon und weißt, dass der Brief nicht ankommt. | ] [held.fliegt ? Du fliegst mit einem Ringbuch auf dem Knie, eine Seite je Flugzeugtyp. | Du sortierst Landkarten und kennst bald jeden Hügel zwischen Hull und Hamble.]`, weg: `
@ messe abend +tisch | englaender l +glas | du mr | frau r leder
> Im Oktober 1942 hängen im Aufenthaltsraum sieben Fotos mit schwarzem Rand. Abgestürzt im Nebel, nicht einer im Kampf. [held = lene ? Am Abend sitzen alle um das Radio, weil Köln vorkommt, und hören auf zu reden, weil du hereinkommst. | Am Abend dreht jemand das Radio lauter, weil Köln vorkommt, und dann wieder leiser, weil du da bist.]
englaender: Es wird jetzt schlimmer für Ihre Leute. Wenn Sie aufhören wollen, versteht das hier jeder.
> Du holst dir noch eine Tasse Tee. Das ist auch eine Antwort.` },
ug42: { n: 'Versteck', zeit: '1941-06-22..1942-10', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'In Berlin bleiben, bei denen im Versteck.', ruf: 'Jemand muss Brot holen für Menschen, die sich verstecken müssen. Es werden jeden Monat mehr.', dann: 'ruf_grund +1', weiter: 'vers lag43', erbe: 'vers', einstieg: 1, zuege: 3, t: `
@ bahnhof nacht | herr 20 weit +koffer hinten geht | frau 32 weit +koffer hinten geht | kind 40 weit hinten geht | du r nah
> Ab September müssen Juden den gelben Stern tragen. Ab Oktober fahren vom Bahnhof Grunewald Züge, mit Fahrkarten dritter Klasse, einfache Fahrt, vier Pfennig je Kilometer. [versteckt >= 1 ? Bei euch fährt niemand. Bei euch hustet nur manchmal eine Wand, hinter der offiziell niemand wohnt. | Du kennst die Zahlen, weil du jemanden bei der Reichsbahn kennst.]`, weg: `
@ kueche nacht +tisch | abbott l | arbeiter l | du mr | kasulke r fern
> Im Oktober 1942 weißt du, wohin die Züge fahren. Ein Lokführer hat es erzählt, an der Theke, und dann sehr lange auf seine Hände gesehen. Die Leute, die man abholt, werden ermordet, alle, auch die Kinder.
arbeiter: Im Winter wollen sie die Letzten aus den Fabriken holen. Goebbels hat es Hitler versprochen: Berlin ohne Juden. Wer jetzt niemanden versteckt, braucht damit nicht mehr anzufangen.
> Es kostet Brotmarken, Schlaf, vielleicht den Kopf. In deiner Küche tropft der Hahn. [held = lene ? Ihr seht beide hin. | Ihr hört beide zu.]` },
sugef: { n: 'Gefangen im Osten', zeit: '1941-06-22..1942-10', ort: 'Jelabuga', bei: 'haft osten', fall: 'gefangen >= 1', chance: 1, dann: 'nerven +2', weiter: 'bao', t: `
@ zug | rotarmist l +gewehr | landser ml muede barhaupt | du mr muede barhaupt
> Zwei Wochen zu Fuß, dann elf Tage im Güterwagen. Wenn der Zug hält, klopft ihr an die Wand und zählt, wie viele aus dem nächsten Wagen zurückklopfen.
@ lager schnee | rotarmist r fern | du ml
> Das Lager liegt weit im Osten, an der Kama. Kohlsuppe, Holz, Kohlsuppe. [russisch ? Du verstehst, was die Posten reden. Sie reden von zu Hause, wie ihr. | Du lernst drei Wörter: Brot, schnell, morgen.]`, weg: `
@ lager schnee +tisch | russe l +brief | du mr | soldat r muede
> Im Oktober 1942 sitzt im Lagerbüro ein Mann, der Deutsch spricht wie dein alter Lehrer. Er war Schriftsteller in Berlin, bis 1933 seine Bücher brannten.
russe: In einem Lager bei Moskau sammeln sich Offiziere, die etwas sagen wollen. Gegen Hitler. Man muss dort nichts unterschreiben. Nur zuhören.
> Neben dir sagt einer sehr leise „Verräter“. Er meint nicht den Schriftsteller.` },
res42: { n: 'Résistance', zeit: '1941-06-22..1942-10', ort: 'Lyon', bei: 'frankreich geheim', tuer: 'In Frankreich weitermachen.', ruf: 'Ein neuer Name, eine neue Stadt. In Lyon suchst du Felder aus, auf denen nachts englische Flugzeuge landen können.', dann: 'ruf_grund +2', weiter: 'res43 lag43', t: `
@ land nacht | cub 60 62 s120 boden steht | fremder l +lampe | du r
> Du heißt jetzt [held.mann ? Henri und bist Elsässer, | Henriette und bist Elsässerin,] das erklärt [held = lene ? alles, auch das Schweigen. | den Akzent.] Bei Vollmond kommen Flugzeuge, die auf einem Rübenfeld landen. Du suchst die Felder aus.`, weg: `
@ stube nacht +tisch | frau l | du mr | arbeiter r muede
> Im Oktober 1942 kommen von fünf Kurieren drei nicht mehr zurück. Im November werden die Deutschen auch den Süden besetzen, sagt London, und London irrt sich selten nach dieser Seite.
frau: In der Stadt sind wir in einem Monat tot. Im Vercors sammeln sich Junge, auf einer Hochebene, es führen nur drei Straßen hinauf. Sie haben Gewehre und keine Ahnung.
> Sie legt dir Bergschuhe auf den Tisch. Sie sind zu groß, der Vorbesitzer braucht sie nicht mehr.` },
strf: { n: 'Strafbataillon', zeit: '1941-06-22..1942-10', ort: 'Welikije Luki', bei: 'soldat front2 straf osten erde2', fall: 'akte >= 4', chance: .5, dann: 'strafversetzt #wehrpass, nerven +2', weiter: 'kess lag43 bao', t: `
@ gericht | richter l | du mr barhaupt
> Es sind mehrere Meldungen, die jemand gesammelt hat, eine Bemerkung hier, eine nicht gemeldete Beobachtung dort. Das Kriegsgericht braucht elf Minuten. Das Wort heißt „Wehrkraftzersetzung“, und das Urteil heißt Strafbataillon.
@ schnee | unteroffizier l weit | du mr feldgrau feld | landser r weit
> Man hat dir das Fliegerabzeichen abgenommen und eine Schaufel gegeben. Ihr räumt Minen, indem ihr über sie hinweggeht.`, weg: `
@ graben schnee nacht | unteroffizier l muede | du mr feldgrau feld
> Im Oktober 1942 seid ihr noch sechzehn. Der Unteroffizier hat früher Geigen gebaut und redet nur nachts. Zwischen euch und den Russen liegen zweihundert Meter und die Minen, die ihr selbst gezählt habt.
unteroffizier: Morgen verlegen sie uns, nach Stalingrad. Wer da hinkommt, der bleibt da. Ich kenne die Lücken im Feld. Du auch.
> Mehr sagt er nicht. Ihr seht beide hinüber, wo jemand auf einer Ziehharmonika übt, immer dieselbe Stelle.
?? Was machst du in dieser Nacht?` },
stal: { n: 'Stalingrad, Luftbrücke', zeit: '1942-11-23..1943-02', ort: 'Tazinskaja', bei: 'front2 transport2 flug soldat osten', tuer: 'Nachschub nach Stalingrad fliegen.', ruf: 'Die Armee an der Wolga steht am Ende einer einzigen Bahnlinie. Was fehlt, sollen Flugzeuge bringen.', dann: 'stalingrad, nerven +2', weiter: 'rv ost44 norm stab44', zuege: 3, t: `
@ flugplatz schnee | ju52 66 64 s160 boden steht | landser l muede | kiste 34 92 s80 | du r pelzmuetze
> Am 22. November 1942 schließen die Russen den Ring um Stalingrad. Eine Viertelmillion Mann sitzt in der Falle, und die einzige Straße hinein ist jetzt der Himmel.
> Göring hat fünfhundert Tonnen am Tag versprochen. An einem guten Tag sind es hundert. Einmal ladet ihr für die Hungernden aus und findet eine Kiste mit Majoran.`, weg: `
@ buero schnee | offizier l muede | du mr +brief | landser r weit
> Am 2. Februar 1943 meldet ein Aufklärer: In Stalingrad keine Kampftätigkeit mehr. Ihr habt vierundzwanzigtausend Verwundete ausgeflogen. Die anderen Zahlen kennt auch jeder, aber keiner sagt sie laut.
offizier: Was von uns übrig ist, wird aufgeteilt. Der Osten braucht Transporter, das hat sich nicht geändert. Zu Hause brauchen sie Jäger, jeden, der ein Steuer halten kann. In Frankreich warten sie auf die Landung.
{wenn frei.stab44 & egon.lebt}> Und da ist ein Brief von Egon von Rathen, ohne Absender.
{wenn frei.stab44 & egon.lebt}~ Kommen Sie nach Berlin, in meinen Stab. Hier gibt es Leute, die hören sollten, wie so etwas zugeht.
?? Wohin nach Stalingrad?` },
kess: { n: 'Im Kessel', zeit: '1942-11-23..1943-02-02', ort: 'Stalingrad', bei: 'soldat front2 osten erde2', tuer: 'In die Stadt selbst, nach Stalingrad.', ruf: 'Vorn fehlen Leute, die den Flugzeugen vom Boden aus die Front zeigen. Drei Wochen, sagt man euch.', dann: 'stalingrad, nerven +3', weiter: 'bao44 kz44 ost44', t: `
@ keller nacht | klavier 70 88 s80 | landser l muede | du mr feldgrau feld | landser r weit
> Am 22. November 1942 schließen die Russen den Ring um die Stadt. Aus den drei Wochen wird ein Winter.
{wenn held = hannes & masuren_korps}> Du kennst das von oben. Im Februar 1915, im Wald von Augustów: ein ganzes Korps auf einer Straße, das nicht weiß, wohin.
> Ein Keller, neunzehn Mann, ein Klavier ohne Deckel. Oben fahren Panzer, unten gibt es Brot, dreißig Gramm am Tag. Man hört die Transporter kommen und zählt, wie viele wieder gehen.`, weg: `
@ flugplatz schnee | he111 66 66 s170 boden steht | arzt l | du mr feldgrau verband | landser r weit
> Ende Januar 1943 liegt auf dem letzten Flugplatz die letzte Maschine. Ringsum im Schnee stehen Hunderte, die mitwollen, und keiner schreit mehr. Der Arzt hat noch einen Zettel, einen einzigen, und dreht ihn in den Händen.
arzt: Sie haben ein Loch in der Schulter und können fliegen. Das spart uns einen Piloten. Nehmen Sie ihn, oder ich gebe ihn dem Nächsten.
> Der Nächste sitzt neben dir auf einer Kiste. Er ist neunzehn und hat keine Schuhe mehr. Wer hierbleibt, geht in ein paar Tagen in Gefangenschaft.
?? Nimmst du den Zettel?` },
tun: { n: 'Tunesien', zeit: '1942-11..1943-05', ort: 'Tunis', bei: 'front2 transport2 flug soldat', tuer: 'Transporte über das Mittelmeer fliegen.', ruf: 'Benzin und Munition für Rommel, dicht über den Wellen. Unten fahren die Schiffe, die nicht ankommen.', dann: 'nerven +1', weiter: 'rv norm abh', t: `
@ meer | ju52 40 34 s130 g-24 | ju52 72 24 s80 g-24
> Drei Meter über dem Wasser, damit euch von oben keiner sieht. Hinten stehen die Benzinfässer, und in der ersten Woche raucht trotzdem noch jemand.`, weg: `
@ hafen rauch | offizier l muede | du mr | schiff 74 60 s120
> Am Palmsonntag 1943 haben sie vor Kap Bon in zehn Minuten Dutzende Transporter abgeschossen. Du warst fünf Minuten später dran und bist durch Benzin geflogen, das auf dem Wasser brannte. Am 12. Mai ist Afrika zu Ende. Eine Viertelmillion Mann geht in Gefangenschaft, so viele wie bei Stalingrad, nur mit Sonnenbrand. Du hast die letzte Maschine aus Tunis geflogen, mit elf Verwundeten und einem Hund.
offizier: Man sammelt uns ein. Entweder Reichsverteidigung, gegen die amerikanischen Bomber. Oder Nordfrankreich, dort soll die Landung kommen. Was Ihnen lieber ist. Mir wäre keins von beiden lieber.
?? Heimat oder Frankreich?` },
sturm: { n: 'Gran Sasso', zeit: '1942-11..1943-09-20', ort: 'Pratica di Mare', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern im Süden.', ruf: 'Eine Einheit aus Fallschirmjägern und Segelfliegern, die auf einen Auftrag wartet. Wozu, weiß keiner.', wenn: 'segel >= 1', dann: 'orden +1', weiter: 'kg200 norm stab44', t: `
@ flugplatz | segler 62 66 s150 boden steht | offizier l zeigt | soldat ml helm | du r
> Monatelang wartet ihr, dann kommt der Befehl: Mussolini wird in einem Hotel auf einem Berg gefangen gehalten, ihr sollt ihn holen. Zehn Segler, eine Wiese, die auf dem Foto flach aussah.`, weg: `
@ messe abend +tisch | offizier l froh +zeitung | du mr | flieger r +kamera
> Seit dem 12. September 1943 seid ihr berühmt. Mussolini war in vier Stunden befreit, und auf jedem Foto steht ein SS-Mann vorn, der nur mitgeflogen ist. Du bist auf einem davon zu sehen, unscharf, am Rand.
offizier: Jetzt wollen sie uns überall haben. Es gibt ein Geschwader, das nur Sonderaufträge fliegt. Ohne Namen, ohne Fotos.
{wenn frei.stab44}offizier: Oder ein Stab in Berlin. Da freut man sich über Helden, sie dürfen beim Essen neben dem General sitzen.
> Und die Front? In Nordfrankreich warten alle auf die Landung. Dort bist du einfach nur ein Flieger.
?? Was machst du aus deinem Ruhm?` },
njr: { n: 'Nachtjagd über dem Ruhrgebiet', zeit: '1942-11..1943-06', ort: 'Sankt Trond', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd über dem Ruhrgebiet.', ruf: 'Zu Hause Städte verteidigen, die trotzdem brennen. Du kennst manche der Straßen da unten.', dann: 'blind +1, nerven +1', weiter: 'wild rv me', t: `
@ luft nacht | glut 44 90 s120 | scheinwerfer 16 104 | me109 60 38 s160 g-24
> Den Winter über suchen sie noch. Ab März 1943 kommen sie jede klare Nacht. Unter dir liegt Essen, und du weißt, in welcher Straße deine Kusine wohnt. Dann ist die Straße nicht mehr da.`, weg: `
@ buero nacht | offizier l muede | du mr | funker r muede
> Im Juni 1943 werfen die Engländer Streifen aus Silberpapier ab, und bald, sagt man, sehen eure Geräte nur noch Schnee. Wuppertal ist fort. Dein Funker hat dort gewohnt. Er fliegt weiter, weil er nicht weiß, wohin sonst.
offizier: Wir versuchen etwas Verrücktes. Einsitzer, bei Nacht, ohne Geräte, über der brennenden Stadt, da ist es hell genug. Sie nennen es „Wilde Sau“. Oder Sie jagen am Tag die Amerikaner.
{wenn frei.me}offizier: Oder Sie warten auf das Flugzeug ohne Propeller. Dafür suchen sie erfahrene Leute. Angeblich.
?? Wie jagst du weiter?` },
test43: { n: 'Strahlflugzeug', zeit: '1942-11..1943-06', ort: 'Lechfeld', bei: 'flug erprobung geheim', tuer: 'Das Flugzeug ohne Propeller erproben.', ruf: 'Die Me 262, der erste Düsenjäger der Welt. Zweihundert Kilometer schneller als alles andere, wenn er nicht brennt.', wenn: 'motor >= 2 | kunst >= 2', dann: 'motor +1, orden +1', weiter: 'me stab44 kg200', t: `
@ luft | me262 54 48 s200 g-24
> Es rüttelt nicht. Es schiebt, als hätte jemand die Hand in deinem Rücken. Nach zwanzig Minuten ist der Tank leer und nach zehn Stunden das Triebwerk hin.`, weg: `
@ halle | me262 64 72 s160 boden steht | offizier l +brief | du mr
> Im Juni 1943 ist sie gut genug. Du hast es aufgeschrieben, zum ersten Mal ohne Einschränkung: Dieses Flugzeug gewinnt gegen alles. Du hast dabei vergessen zu fragen, für wen.
{wenn frei.me}offizier: Es wird eine Einheit aufgestellt, die damit kämpft. Sie bringen den Leuten bei, wie man sie heil herunterbringt. Oder wenigstens hinauf.
{wenn frei.stab44}offizier: Berlin will Sie auch. Im Stab wollen sie Zahlen, und zwar schöne.
{wenn frei.kg200}offizier: Und ein Sondergeschwader hat gefragt, ob Sie auch fremde Flugzeuge fliegen. Amerikanische zum Beispiel. Mehr stand da nicht.
?? Wem bringst du dieses Flugzeug?` },
bao: { n: 'Nationalkomitee', zeit: '1943-02..1943-06', ort: 'Krasnogorsk', bei: 'haft osten politik', tuer: '[kam.strf ? Zu den Russen überlaufen. | Zu den Offizieren bei Moskau fahren.]', fall: 'gefangen >= 1', wenn: 'bei.haft | stn = strf', ruf: '[kam.strf ? Durch die Minen, die ihr selbst gezählt habt, mit erhobenen Händen. | Gefangene und geflohene Deutsche, die gemeinsam gegen Hitler reden wollen. Zuhören kostet nichts.]', dann: 'wissen +1', weiter: 'bao44', t: `
@ lager +tisch | offizier l muede | russe ml | du r
{wenn !kam.sugef & !kam.strf}> Drei Lager und ein Winter. Dann fragt dich jemand auf Deutsch, was du von Hitler hältst.
{wenn kam.strf}> Zweihundert Meter durch das Minenfeld, und dann rufst du das eine russische Wort, das der Geigenbauer dir beigebracht hat. Sie schießen nicht. Drei Monate später fragt dich in einem Lager bei Moskau jemand auf Deutsch, was du von Hitler hältst.
> Kriegsgefangene Generale und Gefreite an einem Tisch mit geflohenen Schriftstellern, das gibt es nur hier. Man legt euch einen Aufruf gegen Hitler vor. Die Fahne darüber ist schwarz-weiß-rot, das sollte die Generale beruhigen.`, weg: `
@ lager +tisch | russe l | du mr | offizier r muede
> Im Sommer 1943 ist aus dem Zuhören etwas mit Statuten geworden, das Nationalkomitee Freies Deutschland. Die Generale streiten über die Reihenfolge der Unterschriften. Die Gefreiten unterschreiben und gehen essen.
russe: Reden hier drin retten keinen. An der Front sitzen Hunderttausende, die glauben, dass wir jeden Gefangenen erschießen. Einer müsste hinausgehen und es ihnen sagen. Über Lautsprecher, bei Nacht. Mit einem deutschen Namen.
> Alle sehen auf ihre Teller. Du bist der, der aufsieht.` },
trent: { n: 'Trent Park', zeit: '1942-11..1943-06', ort: 'Cockfosters', bei: 'haft england', tuer: 'In das schöne Haus bei London.', fall: 'gefangen >= 1', wenn: 'bei.haft', ruf: 'Gefangene Offiziere, Billard und Rosen. Niemand sagt euch, warum man es euch so angenehm macht.', dann: 'abgehoert #abhoerprotokoll', weiter: 'abh', t: `
@ salon | offizier l +stock | offizier ml +glas | du r
{wenn !kam.pow42}> Erst ein Drahtkäfig in der Wüste, dann ein Schiff um halb Afrika herum. Eines Morgens sitzt du in einem Garten bei London und bekommst Tee.
> Das Herrenhaus heißt Trent Park. Billard, Rosen, Whisky. In den Lampen sitzen Mikrofone. Ein General erzählt beim Billard, welche Erschießungen er bei Dünaburg gesehen hat, und stößt dabei die weiße Kugel.`, weg: `
@ salon abend | englaender l +glas | du mr | offizier r weit
> Im Juni 1943 weißt du von den Mikrofonen. Du hast sie nicht gesucht, eine Lampe hat gebrummt, und Lampen brummen nicht so. Du könntest es den anderen sagen. Sie würden sofort aufhören zu reden, über Tennis und über Dünaburg.
englaender: Schöner Abend, nicht wahr? Bleiben Sie doch noch auf ein Glas.
> Du bleibst auf ein Glas.` },
ata43: { n: 'Air Transport Auxiliary', zeit: '1942-11..1943-06', ort: 'White Waltham', bei: 'england', tuer: 'Bei den Überführungsfliegern bleiben.', ruf: 'Bomber vom Werk zu den Plätzen bringen, von denen sie nach Deutschland starten.', dann: 'ruf_truppe +1', weiter: 'aeu', t: `
@ flugplatz abend | spitfire 62 60 s130 boden steht | du l
> Du bringst Lancasters zu Plätzen, von denen sie nach Hause fliegen. Zu dir nach Hause. [held.fliegt ? Einmal liegt im Schacht schon die Zielkarte: Berlin. | Einmal liegt auf deinem Tisch die Zielkarte: Berlin.]`, weg: `
@ messe +tisch | englaender l +brief | du mr | frau r leder
> Im Juni 1943 reden alle nur noch davon, wann es hinübergeht, und keiner davon, wohin genau. Man lässt dich in ein Büro kommen, in dem die Landkarte zugehängt ist.
englaender: Wenn wir drüben sind, brauchen wir Leute, die Deutsch können und denen man trotzdem glaubt. Uniform, voller Sold. Sie wären der Erste in Ihrer Straße, der als Sieger nach Hause kommt.
> Es sollte ein Scherz sein. Er merkt es selbst und schenkt dir Tee nach.` },
vers: { n: 'Fabrikaktion', zeit: '1942-11..1943-06', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: '[held = hannes ? Nach Berlin, in ein Werk. Und zu denen im Versteck. | Weiter verstecken, auch wenn es enger wird.]', ruf: 'Bald soll die Stadt „judenfrei“ sein, so nennen sie es. Wer noch hier ist, lebt hinter einer Wand wie deiner.', dann: 'ruf_grund +1', weiter: 'vers44 stab44 kz44', erbe: 'vers44', einstieg: 1, zuege: 3, t: `
@ stube nacht +tisch | du ml
> Der Winter ist lang, und die Marken reichen für [versteckt >= 1 ? einen Menschen weniger, als hier essen. | eine Person, wenn sie wenig isst.] Die Bomben sind schlimm für alle, aber wer sich versteckt, darf nicht mit den anderen in den Luftschutzkeller.`, weg: `
@ treppe nacht | kasulke l | du mr +koffer | kriminaler r fern
> Im Juni 1943 meldet Goebbels, Berlin sei „judenfrei“. Es stimmt nicht. Es leben noch Tausende hier, in Lauben, Kellern und hinter Wänden wie deiner. Heute Abend steht Frau Kasulke im Treppenhaus, als hätte sie dort seit Stunden gestanden.
kasulke: Zwei Herren waren da. Nach Ihnen haben sie gefragt, nicht nach dem Hängeboden. Ich habe gesagt, Sie seien ausgebombt. Mehr kann ich nicht.
{wenn frei.stab44 & held = hannes}> Es gibt einen Ort, an dem dich niemand suchen würde: ein Stab in Berlin. Egon von Rathen hat dich angefordert, für Montag. In dem Haus gehen die Herren von der Gestapo selbst ein und aus.
> Es gibt auch die Laube in Britz. Kein Ofen, aber keiner weiß davon. In der Nacht fallen Bomben, und auf den Listen der Toten schreibt jeder jeden auf, den er vermisst.
?? Wie verschwindest du?` },
res43: { n: 'Maquis', zeit: '1942-11..1943-06', ort: 'Vercors', bei: 'frankreich geheim', tuer: 'In die Berge, zu den Partisanen.', ruf: 'Auf der Hochebene des Vercors sammeln sich junge Franzosen, die kämpfen wollen. Es führen nur drei Straßen hinauf.', dann: 'ruf_grund +1', weiter: 'maq kz44 aeu', t: `
@ wald | poilu l +gewehr froh schieber | fremder ml baske +gewehr | du r
> Junge Franzosen, die nicht zur Arbeit nach Deutschland wollen, und ein Deutscher, der auch nicht will. Ihr habt vierzig Gewehre und einen Käse.`, weg: `
@ berg abend | partisan l +gewehr | du mr baske | partisan r weit
> Im Juni 1943 seid ihr auf der Hochebene schon dreihundert. Nachts brennen drei Feuer, und aus einem englischen Flugzeug fallen Kisten: Gewehre, Schokolade und links gebundene Stiefel. London lässt grüßen und fragt nach dir.
partisan: Sie wollen dich drüben haben. Als Dolmetscher, für die Landung. Ich würde gehen. Aber ich bin auch nicht der Einzige hier, der weiß, wie man eine Landebahn baut.
?? Bleibst du auf dem Berg?` },
lag43: { n: 'Lager', zeit: '1942-11..1943-06', ort: 'Buchenwald', bei: 'haft kz', fall: 'akte >= 4 | stn = strf | ruf_grund >= 7', chance: .3, dann: 'nerven +3, wissen +3', weiter: 'kz44', erbe: 'kz44', t: `
@ lager | wache r fern | du ml
{wenn kam.strf}> Der Kompanieführer braucht Platz in seiner Liste und schreibt „unverbesserlich“ hinter deinen Namen. Du musst die Schaufel abgeben. Sie zählen, ob sie noch heil ist.
{wenn kam.res42}> Auf dem Rübenfeld brennen drei Lampen, und zu früh kommen Schritte. Es sind keine Freunde. Elf Tage im Keller der Gestapo von Lyon, dann ein Güterwagen nach Deutschland.
{wenn kam.ug42}> Sie holen dich in der Fabrik ab, vor allen anderen. [versteckt >= 1 ? Es geht um eine gefälschte Brotkarte, nicht um den Hängeboden. Du redest drei Tage lang nur über Brotkarten. | Es geht um eine gefälschte Brotkarte. Du redest drei Tage lang nur über Brotkarten.]
> Das Lager heißt Buchenwald. Im Tor steht „Jedem das Seine“, so gesetzt, dass man es von innen lesen kann. Du lernst, wo man im Block steht, damit man morgens noch steht. Einer gibt dir eine halbe Scheibe Brot und will nichts dafür.` },
},
szenen: [
{ id: 'hundert', zeit: '1941-07-15..1942-10', bei: 'jagd2', wenn: 'siege >= 1', gew: 1, t: `
@ buero +schreibtisch | schreiber l +buch | du r
> Mölders hat hundert Abschüsse, als Erster. Man dachte, achtzig, das war Richthofen, das ist die Grenze. Jetzt haben in jeder Gruppe drei Leute hundert. In der Schreibstube druckt man längere Formulare.
?? Neben dir füllt einer schon die nächste Zeile aus. Was machst du mit deinen eigenen?
? Weiterzählen wie alle. {ruf_presse +1}
?> Das neue Formular reicht bis zweihundert. In einem Jahr drucken sie wieder ein längeres.
? Keinen mehr eintragen lassen. Du hast genug davon. {hundert, ruf_truppe +1}
?> Der Schreiber fragt, ob du krank bist. In deiner Spalte bleibt die Zahl stehen, und nach einer Woche fragt keiner mehr.
` },
{ id: 'kiew', art: 'fest', zeit: '1941-09-29..1941-09-30', bei: 'osten', wenn: 'bei.flug', t: `
@ luft | du l nah seite haube leder
> Kurierflug nach Kiew. Vor der Stadt liegt eine Schlucht, Babyn Jar. Lastwagen, Kleiderhaufen, eine Reihe Menschen, die bis zu den ersten Häusern reicht. Es ist sehr hell, und man hört nichts als den eigenen Motor.
?? Du weißt noch nicht, was du da siehst. Was tust du?
? Eine Schleife fliegen und hinuntersehen, bis du es verstehst. {babyn_jar @Kiew, wissen +4, nerven +3} -> sehen
? Nach Osten abbiegen und auf den Kompass sehen. {babyn_jar_weg @Kiew, wissen +1, schuld +1}
?> Der Kompass stimmt. In der Stadt heißt es beim Kaffee, da draußen werde umgesiedelt. Keiner sieht dich dabei an.
-> ende
:sehen
@ flugplatz | feldwebel ml nah | du r
> In zwei Tagen erschießen sie dort mehr als dreiunddreißigtausend Juden. Nach der Landung wartet ein Feldwebel auf dich.
feldwebel: Sind Sie über Nord oder Süd gekommen?
held: Süd.
feldwebel: Besser so.
?? Er sieht dich lange an. Was machst du mit dem, was du weißt?
? Es in der Messe erzählen. {babyn_jar_gemeldet ~egon, akte +2, ruf_grund +1}
?> Es wird still. „Das hast du nicht gesehen“, sagt einer. Am nächsten Tag will ein Herr in Zivil wissen, wem du es noch erzählt hast.
? Es niemandem erzählen. {schuld +1}
?> Du schreibst nach Hause, das Wetter sei gut. Nachts siehst du die Reihe wieder. Bei den Häusern hört sie nicht auf.
? Es aufschreiben und nach Hause schmuggeln. {babyn_jar_gemeldet #aufzeichnung, ruf_grund +1}
?> Es werden zwei Seiten, klein gefaltet, im Futter der Haube. Zu Hause liest sie jemand am Küchentisch und legt dann beide Hände darauf.
` },
{ id: 'udet_tot', art: 'fest', zeit: '1941-11-18..1941-11-25', bei: 'berlin rech', wenn: 'udet.tot', t: `
@ friedhof | sarg 50 82 s90 | oberst 28 | offizier 45 weit | du 74
> Udet sei beim Erproben einer neuen Waffe verunglückt, sagt das Radio. Staatsbegräbnis. In Rechlin weiß jeder, welche Waffen erprobt werden, und es war keine neue dabei. Er hat sich erschossen.
?? Du weißt es, und alle reden vom Unfall. Was tust du?
? Mitgehen, hinter dem Sarg, und schweigen. {wissen +1}
?> Göring geht vorneweg und weint. Mölders sollte neben dem Sarg stehen. Auf dem Flug dorthin ist er abgestürzt.
{wenn karikatur}? Zu Hause bleiben. Du willst die Lüge nicht mittragen. {wissen +1}
?> Du holst das Blatt mit den großen Ohren heraus und lehnst es an die Kaffeekanne.
? Weiterarbeiten, als wäre nichts. {}
?> Um elf stellt jemand den Motor auf dem Prüfstand ab, für eine Minute. Dann läuft er weiter.
` },
{ id: 'he177', zeit: '1941-09..1942-10', bei: 'rech', t: `
@ halle rauch | glut 60 70 s80 | oberst l reicht +buch | du r
> Ein neuer Bomber: vier Motoren, je zwei an einem Propeller. Sie brennt im Stand, im Start und einmal in der Halle. Trotzdem soll sie an die Front. Das Protokoll liegt schon ausgefüllt da: „Ohne Beanstandung“. Es fehlt nur deine Unterschrift.
?? Unterschreibst du?
? Ja. {schuld +1, orden +1}
?> Sechs Wochen später liegt das nächste Protokoll da. Den Piloten, der darin steht, hast du gekannt.
? Ja, aber du schreibst darunter: „Sie brennt.“ {bericht_he177 #protokoll, ruf_partei -1, ruf_truppe +1}
?> Das Blatt kommt zurück, mit der Bitte, es noch einmal sauber auszufüllen. Du behältst das alte.
` },
{ id: 'koeln', ort: 'Köln', art: 'fest', zeit: '1942-05-30', bei: 'nj42', t: `
@ luft nacht | glut 58 86 s130 | scheinwerfer 88 104 | lancaster 64 26 s90 g150 | du l nah haube leder
> Tausend Bomber auf Köln. Es ist so hell, dass du das Zifferblatt lesen kannst. Der Dom steht schwarz darin, wie etwas, das man vergessen hat anzuzünden.
?? Du brauchst nicht einmal zu suchen, sie fliegen vor dir durch das Licht. Was tust du?
? Schießen, bis die Trommeln leer sind. {koeln @Köln, siege +1, gemeldet +1, nerven +2}
?> Er brennt lange, bevor er fällt. Von unten sieht es keiner, dort brennt alles.
? Einem folgen, der schon brennt, bis die Fallschirme aufgehen. {koeln @Köln, nerven +1}
?> Es sind vier. In so einer Maschine sitzen fünf.
` },
{ id: 'stern', art: 'fest', zeit: '1941-09-19..1941-10', bei: 'berlin', held: 'alle', wenn: '(dora.da & ehe != dora) | jonas.da', rolle: { gast: 'jude & da & !partner & !emil' }, t: `
@ stube +tisch | gast ml +schere seite | du r
> $gast näht den gelben Stern an den Mantel. Der Stoff ist billig, und die Zacken fransen aus. Jemand hat sich überlegt, dass er zehn Pfennig kostet und dass man ihn selbst bezahlt. Ohne ihn darf $er(gast) nicht mehr auf die Straße.
?? $Er(gast) zieht den Mantel an und will hinaus. Was tust du?
? $Ihn(gast) unterhaken und mit $ihm(gast) spazieren gehen, vor allen Leuten. {gast.bez +2, akte +1, ruf_grund +1}
?> Ein Mann zieht vor euch den Hut. Ein anderer spuckt aus. Ihr geht bis zum Kanal und zurück, wie an jedem Sonntag.
? $Ihm(gast) einen Schal geben, der den Stern verdeckt. {gast.bez +1}
?> Auf das Verdecken steht Strafe, das wisst ihr beide. $Er(gast) bindet ihn um und sieht aus wie jemand mit Halsweh.
? „Geh nicht mehr hinaus.“ {versteckt +1, gast.versteckt = 1, versteck ~kasulke, ruf_grund +1}
?> $Er(gast) hängt den Mantel wieder hin. Von heute an gibt es $ihn(gast) für die anderen im Haus nicht mehr.
` },
{ id: 'kasulke_wahl', art: 'fest', zeit: '1942-01..1942-10', bei: 'berlin', held: 'alle', wenn: 'versteckt >= 1 & kasulke.lebt & kasulke.kennt', t: `
@ treppe | kriminaler l nah | kriminaler ml | kasulke 62 weit | du r
> Es wird geklingelt, und es ist nicht das Zeichen. Zwei Herren in Mänteln. Sie sagen, es sei eine Meldung eingegangen. Man höre bei euch nachts Schritte über der Decke.
{wenn kartoffeln | kasulke.bez >= 2}kasulke: Schritte? Das bin ich. Ich gieße da die Blumen. Fragen Sie doch meinen Arzt, was der zu meinen Beinen sagt.
{wenn kartoffeln | kasulke.bez >= 2}-> gut
{wenn wahr.denunziant = kasulke}-> schlecht
> Die Tür gegenüber ist einen Spalt offen. Dahinter steht sie und sagt nichts. Es ist nicht klar, wozu sie nichts sagt.
?? Über euch hält jemand den Atem an. Was tust du?
? Die Herren hereinbitten und ihnen echten Kaffee anbieten, als hättest du nichts zu verbergen. {nerven +2, geld -1} -> knapp
? Sie in der Tür stehen lassen und nach einem Haftbefehl fragen. {akte +2} -> knapp
:gut
@ treppe | kasulke l nah | du r
> Die Herren gehen. Frau Kasulke bleibt noch eine Weile stehen.
{wenn kartoffeln | !bill_kasulke}kasulke: Der Winter dreiundzwanzig. Da hatte ich Hunger. Und Sie hatten Kartoffeln.
{wenn !kartoffeln & bill_kasulke}kasulke: Der Winter dreiundzwanzig. Alle haben mit Papier bezahlt. Und Sie mit Kohlen.
> Mehr sagt sie nicht. [wahr.kasulke = ja ? [held = lene ? Über dir schwankt die Lampe, obwohl dort niemand wohnt. | Über deiner Decke knarrt es, wo niemand wohnt.] | ]
{dann kasulke.schuld -1, kasulke_geholfen}
-> ende
:schlecht
{dann denunziert #anzeige, akte +3, versteckt -1, nerven +2}
> Sie gehen direkt zum Hängeboden. Sie wussten, wo er ist. Er ist leer, seit einer Stunde, weil jemand zu früh Angst bekommen hat. Sie nehmen dich mit, für drei Tage.
-> ende
:knapp
{dann akte +1}
> Einer der beiden lehnt sich beim Gehen an die Wand und klopft, wie zum Spaß. [held = lene ? An seinem Gesicht siehst du, dass es hohl klingt. | Es klingt hohl.] Er sieht dich an und sagt, morgen sei auch noch ein Tag.
` },
{ id: 'maass_warnt', zeit: '1942-06..1943-06', bei: 'berlin', held: 'alle', wenn: 'maass.kennt & maass.lebt & akte >= 2', gew: 1, t: `
{wenn held != lene}@ stube nacht | du ml nah ohr
{wenn held = lene}@ treppe nacht | maass l nah mantel homburg | du r
> [held = lene ? Vor der Wohnungstür steht ein Mann mit Brille und tut, als suche er einen Namen auf den Schildern. Er hat Hannes einmal verhört, 1921. Er spricht so, dass du seine Lippen siehst. | Ein Anruf ohne Namen. [held = hannes ? Du kennst die Stimme, sie hat dich 1921 verhört. | Die Stimme sagt, sie habe Hannes einmal verhört, 1921.]]
maass: [wahr.maass = ja ? Ihr Wasserhahn soll morgen früh repariert werden. Um sechs. Ich würde nicht zu Hause sein. | Ich habe hier noch eine alte Sache von Ihnen liegen. Kommen Sie doch einmal vorbei.]
?? [held = lene ? Dann geht er die Treppe hinunter. | Die Leitung knackt, dann ist er fort.] Was tust du?
? Ihm glauben. Noch in dieser Nacht müssen alle aus der Wohnung. {maass_warnung ~maass, nerven +1, maass.schuld +1}
?> Um fünf ist die Wohnung leer. [wahr.maass = ja ? Um sechs kommt der Wasserhahn, vier Mann in Stiefeln. | Um sechs kommt niemand. Aber an der Ecke steht ein Wagen, den in der Straße keiner kennt.]
? Es vergessen. Es könnte eine Falle sein. {maass_warnung ~maass, akte +1}
?> [wahr.maass = ja ? Um sechs klopft es. Sie finden an diesem Morgen nichts, aber sie sehen sich alles an, sogar den Wasserhahn. | Am Morgen steht an der Ecke ein Wagen, den in der Straße keiner kennt. Er steht drei Tage dort.]
` },
{ id: 'lene_liest', art: 'fest', zeit: '1943-02-10..1943-02-26', bei: 'berlin', held: 'alle', wenn: 'lene.da & lene_liest & lene.hilft & held != lene', t: `
@ kueche nacht +tisch | lene l +zeitung | du r
> Lene hat im Café am Kurfürstendamm zwei Männern von der Gestapo beim Essen zugesehen, durch die Scheibe, von der Straße aus. Sie liest von den Lippen. Sie schreibt es dir auf die Zeitung: „Samstag früh. Sie holen alle Juden aus den Betrieben. Mit Möbelwagen.“
?? Bis dahin ist nicht mehr viel Zeit. Was tust du?
? Von Tür zu Tür gehen und es weitersagen, noch heute Nacht. {gewarnt43 ~lene, ruf_grund +2, gerettet +2, lene.bez +1}
?> Bis vier Uhr früh sind es vierzehn Türen. An neun macht jemand auf, an sechs glaubt man euch.
? Fragen, ob sie sich nicht irrt. {lene.bez -2}
?> Sie nimmt dir die Zeitung weg und geht allein los. Am Samstag stehen die Möbelwagen vor den Fabriken.
` },
{ id: 'stern_ehe', art: 'fest', zeit: '1941-09-19..1941-10', bei: 'berlin', wenn: 'ehe = dora & dora.da', t: `
@ stube +tisch | dora ml seite +zeitung | du r
> Seit dem 19. September müssen Juden einen gelben Stern am Mantel tragen, Kinder ab sechs Jahren auch. Dora muss es nicht, weil sie mit dir verheiratet ist und du kein Jude bist. „Für die Dauer der Ehe“, steht in der Verordnung.
dora: Dann bist du jetzt amtlich mein Mantel.
?? Unten vor dem Haus steht die alte Frau Silberstein mit dem Stern auf der Brust und traut sich nicht über die Straße. Dora will zu ihr. Was tust du?
? Mitgehen. Ihr nehmt sie in die Mitte. {dora.bez +2, akte +1, ruf_grund +1}
?> Zu dritt geht ihr bis zum Kanal und zurück. Ein Mann zieht vor euch den Hut, ein anderer spuckt aus. Frau Silberstein sagt, das Wetter halte sich.
? „Bleib hier. Dir sieht es doch keiner an.“ {dora.bez -1, schuld +1}
?> Sie bleibt. Vom Fenster aus seht ihr, wie die alte Frau umkehrt. Dora sagt den ganzen Abend nichts.
` },
{ id: 'fabrik_warnen', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wenn: 'dora.da | jonas.da', wahl: 'Zum Werkstor fahren und $gast warnen, bevor die Lastwagen kommen.', rolle: { gast: 'jude & da & !ruth & !emil' }, t: `
@ fabrik nacht | gast ml mantel angst | arbeiter 26 weit mantel | lkw 62 90 s80 | du r
> Halb sieben, Siemensstadt. $gast muss hier arbeiten und steht in der Schlange vor dem Tor[gast.partner ? , bei den Juden, getrennt von den anderen | , auf dem Mantel der Stern]. Hinter dir biegen die ersten Lastwagen ein.
?? $Er(gast) steht dreißig Schritte entfernt und darf nicht durch dieses Tor. Was tust du?
{wenn !gast.partner}? Hupen und rufen, zu Hause habe das Kind Fieber. {gewarnt43 ~kasulke, gast.bez +3, versteckt +1, gast.versteckt = 1, ruf_grund +2, gerettet +1, akte +1} -> gut
{wenn gast.partner}? Hupen und rufen, zu Hause habe das Kind Fieber. {gewarnt43 ~kasulke, gast.bez +3, gast.versteckt = 1, ruf_grund +2, gerettet +1, akte +1} -> gut
? Nicht auffallen und warten, ob $er(gast) dich sieht. {schuld +1} -> spaet
:gut
@ fabrik | meister l ruft | gast ml mantel geht | du r
> Der Vorarbeiter sieht auf die Uhr, sieht auf die Lastwagen und wird sehr laut.
meister (ruft): Dann aber schnell!
-> ende
:spaet
@ strasse | lkw 56 88 s160 | du l nah hinten
{wenn !gast.partner}{dann gast.weg = abgeholt, fort gast}
{wenn gast = dora & !gast.partner}{dann dora_deportiert}
{wenn gast = jonas}{dann jonas_deportiert}
> $Er(gast) sieht dich, als die Plane schon zu ist. Nein. Du hast nur gesehen, wie die Plane zugeht.
{wenn gast.partner}> Am Abend steht eine Frau vor deiner Tür, die du nicht kennst. „Rosenstraße 2“, sagt sie. „Da haben sie alle hingebracht, die mit einem von uns verheiratet sind.“
` },
{ id: 'fabrik_haus', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben und niemandem die Tür öffnen.', t: `
@ strasse abend | lkw 64 86 s120 | du l nah seite
> Den ganzen Tag fahren Lastwagen. Gegen Abend liegt im Hof ein einzelner Kinderschuh, und niemand hebt ihn auf, weil ihn jeder gesehen hat.
{wenn jonas.da & !jonas.versteckt & !gewarnt43}{dann jonas_deportiert, jonas.weg = abgeholt, fort jonas}
{wenn ruth.da & ruth_blieb & !versteckt}{dann ruth_deportiert, fort ruth, fort emil}
?? Was tust du?
? Hinuntergehen und ihn aufheben. {wissen +2, schuld +1}
?> Er ist braun, die Schnalle ist neu. Du stellst ihn auf die unterste Stufe, falls jemand danach fragt. Es fragt niemand.
? Die Vorhänge schließen. {wissen +1, schuld +2}
?> Am Morgen ist er fort. Im Haus redet keiner davon, und daran merkst du, dass alle dasselbe gesehen haben.
` },
{ id: 'rosenstrasse', art: 'fest', zeit: '1943-02-28..1943-03-05', wenn: 'ehe = dora & dora.lebt & !dora.fort & !dora.versteckt & !bei.haft & bei.berlin', gew: 5, t: `
@ strasse abend | frau l ruft mantel | dame ml ruft | alte m ruft mantel | ss 90 weit | du r ruft
> Dora ist in der Rosenstraße 2, mit den anderen, die mit Nichtjuden verheiratet sind. Man will sie deportieren. Vor dem Haus stehen Frauen, erst hundert, dann viel mehr, und ein paar Männer. 
frau (ruft): Gebt uns unsere Männer wieder!
held (ruft): Und meine Frau!
?? Seit Tagen rufen sie. Dann stellt die SS ein Maschinengewehr auf. Was tust du?
? Stehen bleiben und weiterrufen. {rosenstrasse ~dora #foto, dora.bez +3, akte +1, ruf_grund +2} -> frei
? In Uniform hineingehen und nach ihr verlangen. {rosenstrasse ~dora, dora.bez +2, akte +2} -> frei
:frei
@ strasse | dora ml froh mantel | du r
> Nach einer Woche geht die Tür auf. Sie trägt noch denselben Mantel. Sie sagt, sie habe deine Stimme erkannt, du rufst wie auf dem Flugplatz.
` },
{ id: 'letzter_platz', art: 'fest', zeit: '1943-01-10..1943-01-22', bei: 'stal', t: `
@ schnee schnee | ju52 66 58 s150 boden steht | feldwebel l +buch mantel | soldat 28 weit muede verband | soldat 40 weit muede verband | du r
> Gumrak, ein Flugplatz im Kessel von Stalingrad. Schneesturm, Wracks links und rechts der Bahn. Zwölf passen hinein. Zweihundert stehen da. Ein Feldwebel mit einer Liste sieht dich an: Du entscheidest.
?? Die ersten vier sitzen schon. Wen nimmst du noch mit?
? Die acht, die auf der Liste oben stehen. Die Schwersten zuerst. {letzter_platz @Stalingrad ~otto, gerettet +2, nerven +3}
?> Der Feldwebel hakt acht Namen ab. Er selbst steigt nicht ein. Beim Anrollen schiebt er noch am Leitwerk, bis ihr zu schnell für ihn seid.
? Vierzehn, das sind sechs zu viel. Vielleicht kommt sie trotzdem hoch. {letzter_platz @Stalingrad ~otto, gerettet +3, nerven +3} -> schwer
? Niemanden mehr. Sie stürmen schon die Tür, und du startest. {letzter_platz @Stalingrad, schuld +3, nerven +3} -> leer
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
@ schnee schnee | ju52 62 44 s150 g-24
> An den Flächen hängen noch Hände. Dann nicht mehr. Hinten sitzen vier Mann, wo zwölf Platz gehabt hätten.
` },
{ id: 'nina_verhoer', art: 'folge', zeit: '1941-09..1945-04', wenn: 'nina.lebt & bei.haft & bei.osten', rolle: { hauptmann: 'fort: nina' }, t: `
@ amt +schreibtisch | hauptmann l | du r
> Der Vernehmungsoffizier ist eine Frau, mit Fliegerabzeichen und einer Narbe am Kinn. Sie blättert in einer Akte, auf der ein Name steht, den du 1926 in Lipezk getragen hast.
hauptmann: Es brennt gerade kein Flugzeug. Also: Wie soll ich Sie rufen?
? „Hannes.“ {nina_verhoer #akte, nina.bez +1, nina.weg = da} -> gut
? Den falschen Namen sagen. {nina_verhoer #akte} -> falsch
:gut
@ kueche | du ml muede | rotarmist r weit
> Sie schließt die Akte und setzt dich auf die Liste derer, die in der Küche arbeiten. [wahr.nina = ja ? Beim Hinausgehen sagt sie: „Ich musste damals jede Woche über Sie berichten. Ich habe geschrieben, dass Sie langweilig sind.“ | Beim Hinausgehen sagt sie: „Ich sollte damals über Sie berichten. Ich habe es nie getan. Es hat mich vier Jahre Lager gekostet.“]
-> ende
:falsch
> Sie nickt und schreibt ihn auf. „Dann bleibt der andere draußen“, sagt sie. „Das ist vielleicht besser für ihn.“
` },
{ id: 'komitee', art: 'fest', zeit: '1943-04..1943-06', bei: 'bao', t: `
@ stube +schreibtisch | fremder l reicht | oberst ml | du r
> Gefangene deutsche Soldaten und Offiziere sollen von hier aus zum Sturz Hitlers aufrufen. Der Aufruf liegt da, man reicht dir den Füller. Wenn du unterschreibst, erfährt es Berlin, und in Berlin holen sie dann die Familie.
?? Unterschreibst du?
? Ja, mit deinem Namen. {nkfd #aufruf, ruf_grund +2}
?> Dein Name steht auf dem Flugblatt, das sie über der Front abwerfen. Unten im Graben hebt es einer auf, der dich kennt.
? Ja, aber mit einem falschen Namen. {nkfd, ruf_grund +1}
?> Berlin sucht eine Weile nach einem Mann, den es nicht gibt.
? Nein. {ruf_truppe +1, nerven +1}
?> Man nimmt dir den Füller wieder ab. In der Baracke rücken die einen näher an dich heran und die anderen weg.
` },
{ id: 'gran_sasso', art: 'fest', zeit: '1943-09-12', bei: 'sturm', t: `
@ berg | bruch 26 86 s80 | herr 48 weit mantel homburg muede | offizier 60 weit froh | soldat 76 weit helm  | du r
> Die Wiese ist ein Hang voller Steine. Du drückst den Segler hinein, bis er zerbricht. Kaum ein Schuss fällt. Aus dem Hotel tritt ein müder Mann im Mantel, Mussolini. Ein großer Österreicher, Skorzeny, stellt sich neben ihn, für den Fotografen.
?? Man winkt dich ins Bild. Was tust du?
? Dich dazustellen. {gran_sasso #foto, ruf_presse +2, ruf_partei +1}
?> Das Bild steht in allen Zeitungen. Dein Gesicht ist halb verdeckt. Zu Hause erkennt man dich trotzdem.
? Die Verletzten aus dem vierten Segler holen. {gran_sasso, ruf_truppe +2}
?> Auf den Bildern fehlst du. Einer mit gebrochenem Bein schreibt dir noch nach Jahren.
` },
{ id: 'abhoeren', art: 'fest', zeit: '1942-12..1944-10', bei: 'trent abh', t: `
@ salon | offizier l kinn barhaupt | du r
> Beim Schach fragt dein Gegenüber beiläufig, ob du im Osten etwas gesehen hast. Er zieht den Läufer. Die Lampe summt. Darin sitzt ein Mikrofon, das ahnst du längst.
?? Unten im Keller schreiben sie jedes Wort mit. Wovon erzählst du?
{wenn babyn_jar | babyn_jar_weg}? Von Kiew und der Schlucht, langsam und deutlich, in Richtung der Lampe. {babyn_jar_gemeldet #abhoerprotokoll, nerven -1}
?> Dein Gegenüber vergisst seinen Läufer. Am nächsten Tag bringt er dir unaufgefordert Papier und einen Stift.
{wenn dorf}? Von einem Dorf im Baltikum, 1919. {dorf ~dietz #abhoerprotokoll, nerven -1}
?> Er stellt den König um, ohne hinzusehen. Unterschreiben musst du nichts, es steht schon alles da.
? Vom Wetter. {}
?> Im Keller schreiben sie: Wetter. Sie sind gründlich.
? Von nichts. „Reden Sie etwas lauter, die Herren im Keller sind schwerhörig.“ {ruf_truppe +1}
?> Die Lampe summt weiter. Beim nächsten Spiel steht sie ein Stück näher.
` },
{ id: 'scheune_flucht', ort: 'Mark Brandenburg', art: 'folge', zeit: '1943-02..1943-06', wenn: 'scheune & !scheune_abgegeben & held.fliegt & !bei.haft & (bei.berlin | bei.erprobung) & (jonas.da | dora.da | versteckt >= 1)', rolle: { gast: '?jude & da' }, t: `
@ scheune nacht | doppel 58 70 s160 boden steht | otto l +lampe | du r
> Unter dem Stroh steht sie noch, die Fokker von 1918. Der Lack ist blind, die Mäuse haben den Sitz gefressen. Otto sagt, das Lager sei krank, aber es werde noch einmal gesund. Bis Schweden sind es zweihundert Kilometer. Dort sucht niemand nach Juden.
{wenn scheune_halb}> Was ihr damals hinter der Scheune verbrannt habt, hat Otto nachgebaut, aus Bettlatten und dem Rohr eines Kinderwagens. Er hat drei Winter dafür gebraucht und nie etwas davon gesagt.
{wenn scheune_ganz}> Es fehlt nichts. Ihr habt in jener Nacht wirklich alles unter das Heu bekommen, bis zur letzten Schraube.
?? Sie trägt zwei, vielleicht drei Leute. Was habt ihr mit ihr vor?
{wenn gast}? Mit $gast auf dem Schoß starten, im Mondschein. {scheune_geflogen ~otto+willi, gerettet +1, gast.weg = schweden, fort gast, gast.schuld +3, nerven +2, versteckt -1} -> flug
{wenn !gast | versteckt >= 2}? Die zwei aus deinem Versteck in den Rumpf legen und starten. {scheune_geflogen ~otto+willi, gerettet +2, nerven +2, versteckt = 0} -> flug
? Das Benzin lieber gegen Papiere tauschen. {ruf_grund +1, versteck ~willi}
?> Dafür gibt es zwei Ausweise, echte Stempel, falsche Namen. Die Fokker deckt ihr wieder zu. Otto klopft ihr auf die Haube wie einem Pferd.
-> ende
:flug
@ luft nacht | doppel 54 46 s170 g-24
% drueben 82, wasser 18
:drueben
> Kein Radar der Welt sucht nach einem Doppeldecker aus Leinwand. In Schonen landest du neben einer Kuhherde. Ein Bauer fragt, welches Jahr ihr habt.
?? Niemand in Berlin weiß, wo du bist. Was tust du?
? Zurückfliegen. Zu Hause sind noch andere. {ruf_grund +2, nerven +1}
?> Der Bauer füllt den Tank mit dem, was er hat, und fragt nichts mehr. Bevor es hell wird, liegt sie wieder unter dem Stroh.
? Die Maschine stehen lassen und mit der Fähre zurück. {ruf_grund +1}
?> Im Hafen von Sassnitz will einer wissen, was du in Schweden zu tun hattest. „Kugellager“, sagst du. Das versteht jeder.
-> ende
:wasser
> Vor Trelleborg bleibt der Motor stehen. Fischer ziehen euch heraus, bevor es hell ist. Die Fokker schwimmt noch eine Weile, Holz schwimmt.
{dann nerven +2, verwundet +1}
` },
{ id: 'kind_faellt', art: 'still', zeit: '1941-08..1943-05', held: 'alle', chance: .4, wenn: 'kind1.front & kind1.lebt & held != kind1', dann: 'stirbt kind1 Osten, kind_gefallen, folge kind_nachricht 1941-09..1943-12' },
{ id: 'kind_nachricht', art: 'folge', zeit: '1941-09..1944', held: 'alle', wenn: 'kind_gefallen', t: `
= brief
@ kueche +tisch | du ml +brief traurig
> Der Umschlag ist von der Kompanie, nicht von ihm. Ihr legt ihn auf den Tisch und esst erst zu Ende, weil es so nicht wahr ist.
~ Er war sofort tot und hat nicht gelitten.
> Du hast diesen Satz selbst geschrieben, an andere, mehr als einmal.
?? Glaubst du ihn?
? Ja. Du brauchst ihn. {nerven +2}
?> Du liest ihn jeden Abend. Nach einem Monat hat das Papier an der Falte ein Loch.
? Nein. Du schreibst dem Leutnant und willst wissen, wie es war. {nerven +3, wissen +1} -> frag
-> ende
:frag
~ Er hat bis zum Morgen nach Ihnen gerufen. Sie haben gefragt.
` },
{ id: 'mondfeld', art: 'fest', zeit: '1941-10..1942-10', bei: 'res42', held: 'alle', t: `
@ land nacht | cub 58 58 s140 boden steht | fremder l +lampe | fremder 40 weit geht +koffer | du r
> Vollmond, drei Taschenlampen in einem Rübenfeld, in Form eines L. Aus dem Dunst sinkt ein kleines, hochbeiniges Flugzeug aus England. Drei Minuten am Boden: zwei Leute hinaus, zwei hinein.
?? Drei Minuten sind kurz. Worum kümmerst du dich?
? Um den Funker, den die Gestapo sucht. Er muss in diese Maschine. {gerettet +1, ruf_grund +1}
?> Er hat nur einen kleinen Koffer und zittert. In der Tür dreht er sich um und wirft dir seine Zigaretten zu.
? Um den Piloten. Du zeichnest ihm, wo auf dem Rückweg die Flak steht. {gerettet +1, wissen +1}
?> Er sieht es sich einmal an, merkt sich alles und isst den Zettel auf.
` },
{ id: 'schule_im_wald', art: 'fest', zeit: '1942-12..1943-06', bei: 'res43', held: 'alle', t: `
@ wald | poilu l +gewehr schieber | poilu 32 weit schieber | poilu 44 weit schieber | du r
> Die Neuen sind achtzehn und haben Holzgewehre. Einer fragt, wie die Deutschen denken. Alle sehen dich an.
?? Du bist der einzige Deutsche hier. Was sagst du?
? „Pünktlich.“ {ruf_truppe +1}
?> Alle lachen, nur der Jüngste nicht. Er schreibt es auf. Von da an stehen jeden Morgen vor sechs zwei Mann an der Straße.
? „Fragt mich nicht wie die. Fragt mich, wie sie fliegen.“ {ruf_grund +1, wissen +1}
?> Du zeigst es ihnen mit drei Tannenzapfen. Am Abend werfen sich alle rechtzeitig hin, und nach der richtigen Seite.
` },
{ id: 'theater', zeit: '1941-07..1943-06', bei: 'pow42 trent', t: `
@ atelier | landser ml sommerkleid kopftuch traurig  | landser 72 weit | du r
> Ihr spielt „Minna von Barnhelm“, und die Minna ist ein Bordschütze aus Gelsenkirchen. Im dritten Akt vergisst er den Text und sagt stattdessen, was in dem letzten Brief von zu Hause stand. Das Haus ist weg, die Eltern auch. Niemand im Saal lacht.
?? Du sitzt mit dem Textbuch im Kasten. Was tust du?
? Ihm den richtigen Text zuflüstern, damit er wieder hineinfindet. {ruf_truppe +1}
?> Er sieht zu dir herunter, schluckt und sagt den richtigen Satz. Am Ende stehen alle auf.
? Das Buch zuklappen und ihn ausreden lassen. {ruf_truppe +1, nerven +1}
?> Es dauert fast zehn Minuten. Dann setzt er die Haube wieder auf. „Dritter Akt“, sagt er.
` },
{ id: 'kohlsuppe', art: 'fest', zeit: '1941-08..1943-05', bei: 'sugef bao', t: `
@ lager schnee | rotarmist l nah | du r muede
> Ein Posten, kaum älter als deine Schüler, zeigt dir ein Bild von einem Haus. Dann macht er mit der Hand ein Flugzeug und mit dem Mund eine Bombe. Dann steckt er das Bild wieder ein. Das Haus steht nicht mehr. Er weiß, dass du Flieger bist.
?? Er sieht dich an und wartet. Was tust du?
? „Verzeih“, sagen. [russisch ? Du weißt, wie man es ausspricht. | Auf Deutsch, weil du es nicht anders kannst.] {ruf_truppe +1, schuld -1}
?> Er sieht dich an, als wäre das Wort zu klein. Am nächsten Tag schwimmt in deiner Suppe ein Stück Kartoffel.
? Zu Boden sehen. {nerven +1}
?> Er wartet noch eine Weile. Dann geht er weiter. Links von dem Haus stand ein Birnbaum, das weißt du jetzt für immer.
` },
{ id: 'spitfire', art: 'fest', zeit: '1941-09..1943-05', bei: 'ata42 ata43', held: 'alle', t: `
@ messe +tisch | frau l nah leder barhaupt jung | du r
> Eine Pilotin, zwanzig, Seidenstrümpfe unter dem Fliegeranzug, setzt sich in der Kantine zu dir, weil sonst nichts frei ist. Sie bemerkt deinen Akzent und isst weiter. Nach dem Pudding fragt sie doch.
frau: Which side of Berlin?
? „Die, die ihr heute Nacht nicht trefft, hoffe ich.“ {ruf_truppe +1, nerven +1}
?> Sie legt den Löffel hin. „I only deliver them“, sagt sie, und dann erzählt sie dir von ihrem Bruder.
? „South-east. Johannisthal.“ {ruf_truppe +1}
?> „Never heard of it“, sagt sie. Du zeichnest ihr den Platz auf die Serviette, mit der alten Halle, und sie steckt sie ein.
` },
{ id: 'viktor_lager', zeit: '1941-06-22..1943-06', bei: 'lag43', wenn: 'viktor_haft & viktor.lebt', gew: 3, rolle: { maler: 'fort: viktor' }, t: `
@ lager | maler l haeftling +pinsel seite muede | du r
> Der Mann mit dem rosa Winkel, dem Zeichen für den Paragrafen 175, malt dem Kommandanten Postkarten. Er sieht dich, malt weiter und sagt, ohne die Lippen zu bewegen:
maler: Seite 11 in meinem Adressbuch. Ich hatte dich herausgerissen. Sie hatten es schon fotografiert.
?? Es ist Viktor. Ihr habt eine halbe Minute. Was tust du?
? Ihm dein Brot geben. {viktor.bez +3, viktor.kennt = 1, nerven +1}
?> Er isst es nicht. Er schiebt es dem Jungen neben sich hin und malt weiter am Himmel, sehr blau.
? Um Verzeihung bitten. {viktor.bez +1}
?> „Wofür?“, sagt er, ohne aufzusehen. „Es war meine Schrift.“ Dann kommt der Posten.
` },
] });
})();

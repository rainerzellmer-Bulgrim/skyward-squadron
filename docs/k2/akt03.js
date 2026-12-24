(() => {
'use strict';
/* Akt III: Blut im April, 1917. Zeitraffer-Fassung. */
K2.akt({ nr: 3, titel: 'Blut im April', zeit: '1917', frage: 'Auszeichnungen',
fakten: {
  poplar: 'Du warst am 13. Juni 1917 über Poplar, als die Bombe die Schule traf.', poplar_weiss: 'Du hast gelesen, was in Poplar geschehen ist.', poplar_weg: 'Du hast die englische Zeitung nicht geöffnet.',
  april_zeuge: 'Du hast Richthofens einundvierzigsten Luftsieg bezeugt.', marcel_geschuetzt: 'Du hast einen französischen Gefangenen vor Schlägen bewahrt.', freigabe: 'Du hast einen Schüler zu früh an die Front freigegeben.', freigabe_nein: 'Du hast einem Schüler den Freigabestempel verweigert.',
  morphium_erst: 'Martha hat dir zum ersten Mal Morphium gegeben.', flucht17: 'Du bist aus einem englischen Lager geflohen.', viktor_nacht: 'Du hast mit Viktor eine Nacht lang geredet und nicht nur geredet.', flucht17_heim: 'Du hast es 1917 aus England bis nach Berlin geschafft.',
},
stationen: {
boel: { n: 'Jagdstaffel Boelcke', zeit: '1917-01..1917-12-20', ort: 'Lagnicourt', bei: 'front1 jagd1 flug soldat', tuer: 'Zur Jagdstaffel Boelcke.', ruf: 'Boelcke ist tot, aber seine Regeln hängen dort an der Wand. Die beste Schule für Jagdflieger.', dann: 'ruf_truppe +1', weiter: 'jg1 jas18 adl lag18', zuege: 3, t: `
@ messe +tisch | flieger l barhaupt muede offizier | tafel 60 60 s90 | du r barhaupt
> An der Wand hängt Boelckes Bild, und sein Stuhl steht am Tisch. [boelcke_regeln ? Du kennst die Sätze auf der Tafel, bevor sie jemand vorliest. | Neue lernen zuerst die Sätze auf der Tafel.]
flieger: Der Platz ist frei. Setz dich woandershin.`, weg: `
@ messe abend +tisch | offizier l +brief | du mr feldgrau barhaupt | flieger r muede
> Ein Jahr lang hast du mit der Tafel an der Wand gelebt. Von denen, die im Januar mit am Tisch saßen, sitzen jetzt noch drei da. Der Kommandeur blättert in den Versetzungen für den Winter.
{wenn frei.jg1}offizier: Richthofens Geschwader will Sie haben. Sie wissen, was das heißt: bunte Maschinen, Fotografen, und immer dort, wo es am schlimmsten ist.
offizier: Eine Staffel sucht einen Führer. Elf Mann, keiner davon älter als Sie.
{wenn frei.adl}offizier: Und Adlershof fragt nach einem, der Maschinen erproben kann. Das ist in Berlin. Dort schießt niemand.
?? Was machst du im letzten Kriegsjahr?` },
richt: { n: 'Bei Richthofen', zeit: '1917-01..1917-12-20', ort: 'Douai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu Richthofen.', ruf: 'Er stellt dich auf die Probe. Wer bleibt, fliegt neben dem bekanntesten Flieger des Krieges.', wenn: 'siege >= 3 | egon.bez >= 2', dann: 'ruf_presse +2', weiter: 'jg1 jas18 adl lag18', zuege: 3, t: `
@ flugplatz | doppel 64 66 s110 boden steht | richthofen l nah verschraenkt | du r leder haube
> Er fragt nach deinen Siegen, dann nach deinem Abstand. Die zweite Antwort ist ihm wichtiger. Seine Maschine ist rot, damit man sie sieht.
richthofen: Wie viele Meter? Dann waren Sie zu weit weg. Morgen um sechs, hinter mir.`, weg: `
@ zelt abend +tisch | richthofen l +brief barhaupt | du r feldgrau barhaupt
> Aus seiner Staffel ist ein Geschwader geworden, fünfzig Maschinen auf Eisenbahnwagen. Richthofen trägt seit dem Sommer einen Verband um den Kopf und fliegt trotzdem. Er geht eine Liste durch, und du stehst darauf.
richthofen: Sie können bei mir bleiben. Oder Sie führen eine eigene Staffel. Ich empfehle niemanden zweimal.
{wenn frei.adl}richthofen: Oder Adlershof. Dort suchen sie das Flugzeug, das wir im Frühjahr brauchen. Einer, der hört, wenn ein Motor lügt, wäre dort nützlich.
?? Was antwortest du ihm?` },
jasta: { n: 'Andere Jagdstaffel', zeit: '1917-01..1917-12-20', ort: 'Cambrai', bei: 'front1 jagd1 flug soldat', wenn: 'stn != gefa | flucht_heim', tuer: 'Zu einer gewöhnlichen Jagdstaffel.', ruf: 'Keine Fotografen, keine Orden zum Frühstück. Ihr fliegt dreimal am Tag und passt aufeinander auf.', weiter: 'jg1 jas18 sch18 lag18', zuege: 3, t: `
@ flugplatz | flieger l froh barhaupt | hund 48 92 s90 | grammophon 70 92 s80 | du r kinn
> Zwölf Maschinen, ein Grammophon, ein Hund. Der Hund gehört dem, der gerade am längsten da ist. Im März bist das du.`, weg: `
@ messe abend +tisch | offizier l muede | du mr feldgrau barhaupt | hund 78 88 s30
> Der Hund gehört immer noch dir, und das ist kein gutes Zeichen. Es heißt, wer am längsten da ist, bekommt ihn. Im Dezember kommen die Versetzungen.
{wenn frei.jg1}offizier: Richthofen hat Ihre Abschussliste gesehen. Er will Sie im Geschwader haben, bei den bunten Maschinen.
offizier: Sonst bekommen Sie eine eigene Staffel. Oder Sie gehen zu den Schlachtfliegern. Im Frühjahr soll es eine große Offensive geben, und die fliegen vor der Infanterie her.
?? Wohin gehst du mit deinem Hund?` },
gotha: { n: 'Englandgeschwader', zeit: '1917-01..1917-12-20', ort: 'Gent', bei: 'front1 bomben1 flug soldat', tuer: 'Zum Englandgeschwader nach Gent.', ruf: 'Zweimotorige Bomber, drei Mann an Bord, zwei Stunden Meer. Das Ziel heißt London.', dann: 'mehrmot +1', weiter: 'nacht18 adl lag18', zuege: 3, t: `
@ flugplatz | gotha 60 60 s170 boden steht | offizier l +buch | du r leder haube
> Die Gotha braucht den halben Platz, um hochzukommen. Auf der Karte ist London ein grauer Fleck mit einem Fluss darin.
offizier: Dem Fluss nach. Dann können Sie es nicht verfehlen.`, weg: `
@ flugplatz abend | gotha 62 60 s180 boden steht | offizier l | du mr leder barhaupt
> Bei Tag kommt ihr nicht mehr durch. London hat jetzt Flak, Ballons und Jäger, die auf euch warten. Seit dem Herbst fliegt ihr bei Nacht, und die meisten Maschinen verliert ihr bei der Landung im Dunkeln.
offizier: Wir machen weiter, solange noch eine startet. Wer bleibt, bleibt freiwillig.
{wenn frei.adl}offizier: Für Sie habe ich sonst nur eins: Adlershof bei Berlin. Die erproben neue Maschinen und suchen jemanden, der zwei Motoren auf einmal versteht.
?? Bleibst du bei den Nachtbombern?` },
mjs: { n: 'Marinejagd Flandern', zeit: '1917-01..1917-12-20', ort: 'Jabbeke', bei: 'front1 jagd1 flug soldat', wenn: 'stn != gefa | flucht_heim', tuer: 'Zu den Marine-Jagdfliegern nach Flandern.', ruf: 'Räder statt Schwimmer. Ihr fliegt über den Dünen, gegen die Engländer aus Dünkirchen.', weiter: 'mar18 jas18 lag18', zuege: 3, t: `
@ meer | doppel 30 58 s120 g-20 | doppel 58 40 s120 g-20 | doppel 84 26 s90 g-20
> Links das Meer, rechts der Schlamm. Leutnant Osterkamp führt die Nachbarstaffel und fliegt, als habe er dafür noch dreißig Jahre Zeit.`, weg: `
@ meer abend | offizier l | du mr leder barhaupt
> Von oben sieht man beides: das Meer, das euch gehören sollte, und den Schlamm, in dem die Armee versinkt. Im Dezember fragt dich der Kommandeur, was dir lieber ist.
offizier: Auf Borkum brauchen die Seeflieger erfahrene Leute für Patrouillen über der Nordsee. Bei der Armee brauchen sie Staffelführer. Beides ist undankbar. Beim einen wird man seekrank.
?? Meer oder Front?` },
laz: { n: 'Lazarett und Fluglehrer', zeit: '1917-01..1917-12-20', ort: 'Berlin', bei: 'berlin lazarett', tuer: 'Ins Lazarett nach Berlin und danach Fluglehrer.', ruf: 'Erst schlafen, dann den Neuen beibringen, was dich am Leben gehalten hat.', wenn: 'verwundet >= 1 | nerven >= 3', dann: 'nerven -2', weiter: 'jas18 adl sch18', t: `
@ lazarett | klavier 74 92 s80 | matrose 72 weit sitzt hinten verband | du l nah verband
> Weiße Betten, vierzig Mann, ein Klavier, auf dem immer dieselben drei Lieder gespielt werden. Wer wieder gehen kann, lehrt die Neuen fliegen.
{wenn gas_lunge}> Der Arzt klopft dir die Brust ab und fragt, ob du einmal im Gas warst. Er fragt es mit der Hand am Ohr, damit niemand die Antwort hört.`, weg: `
@ flugplatz | arzt l +brief | du mr feldgrau barhaupt | schueler r weit
> Du hast in diesem Jahr einundvierzig Schüler ausgebildet. Von neunzehn weißt du, dass sie tot sind. Von den anderen weißt du nichts. Dann schreibt dich der Arzt gesund und sieht dabei aus dem Fenster.
arzt: Kriegsverwendungsfähig. So heißt das Wort. Ich habe es nicht erfunden.
> Die Front braucht einen Staffelführer und Leute für die Schlachtflieger, die ganz tief fliegen.
{wenn frei.adl}> Und Adlershof, zwei Stationen von zu Hause, sucht jemanden, der neue Maschinen erprobt.
?? Wohin gehst du zurück?` },
lager17: { n: 'Lager und Flucht', zeit: '1917-01..1917-12-20', ort: 'Derbyshire', bei: 'haft england', fall: 'gefangen >= 1 | (stn = gefa & !flucht_heim)', dann: 'englisch', weiter: 'lag18 mar18', t: `
@ zelle +betten | offizier l nah | du mr feldgrau barhaupt | tommy r weit
> [kam.gefa ? Mit dem Schloss und den Hirschen ist es vorbei. Jetzt wohnt ihr in Baracken aus Wellblech. | Ein Schiff, ein Zug mit verhängten Fenstern, dann ein Tor. Jetzt wohnst du in einer Baracke aus Wellblech, mit vierzig anderen Offizieren.]
> Unter Baracke vier ist ein Tunnel, acht Meter lang und voller Wasser. Jeder gräbt eine Stunde und wäscht sich danach sehr gründlich.`, weg: `
@ hafen nacht | offizier l | du mr hemd schieber
> Du bist einer von ganz wenigen, die es aus einem englischen Lager bis nach Hause geschafft haben. In Kiel schütteln dir drei Admirale die Hand. Der vierte hat eine Karte dabei.
offizier: Auf Borkum fliegen wir Patrouillen über der Nordsee. Sie kennen das andere Ufer ja jetzt von innen. Am Montag fährt ein Zug.` },
schl: { n: 'Schlachtflieger', zeit: '1917-01..1917-12-20', ort: 'Arras', bei: 'front1 aufkl1 flug soldat', tuer: 'Zu den Schlachtfliegern.', ruf: 'Ihr fliegt in zehn Metern Höhe über die Gräben und schießt auf alles, was sich bewegt.', dann: 'nerven +1', weiter: 'sch18 jas18 lag18', zuege: 3, t: `
@ front | doppel 58 40 s200 g-22 r10 | explosion 22 84 s50 | tommy 82 weit helm hebt
> Zehn Meter über dem Graben siehst du Gesichter. Ihr werft Handgranaten aus der Maschine und schießt auf alles, was die falsche Farbe hat. Im Nebel haben alle dieselbe Farbe.`, weg: `
@ zelt regen | offizier l | du mr leder barhaupt | flieger r muede
> Deine Maschine hat in diesem Jahr so viele Flicken bekommen, dass man die Farbe nicht mehr sieht. Aus zehn Metern Höhe hast du Männer getroffen, die gerade aßen. Der Kommandeur lässt dich im Dezember rufen.
offizier: Im Frühjahr kommt die große Offensive. Dann fliegen wir vor den eigenen Leuten her, und danach ist der Krieg gewonnen oder vorbei. Bleiben Sie dabei? Oder wollen Sie eine Jagdstaffel führen und wieder von oben zusehen?
?? Bleibst du unten?` },
},
szenen: [
{ id: 'frankl', art: 'fest', zeit: '1917-04-09..1917-04-20', wenn: 'jonas.lebt', t: `
= brief
@ zelt nacht | jonas ml +brief traurig | bett 80 94 s80
~ Frankl ist gefallen. Jude, Pour le Mérite, zwanzig Siege. Ich hatte sein Bild über dem Bett. Jetzt überlege ich, was sie über ihn schreiben werden.
~ Jonas
?? Was schreibst du Jonas zurück?
? „Sie werden schreiben, dass er der Beste war.“ {jonas.bez +1}
?> Er antwortet nicht darauf. Zwanzig Jahre später streichen sie Frankls Namen aus den Büchern, als hätte es ihn nie gegeben.
? „Pass auf dich auf.“ {jonas.bez +1, jonas.vorsichtig = 1}
?> Er schreibt zurück: „Das sagst ausgerechnet du.“
` },
{ id: 'einundvierzig', art: 'tag', zeit: '1917-04-13', bei: 'richt boel', wahl: 'Mitfliegen und hinsehen.', t: `
@ amt +schreibtisch | richthofen ml verschraenkt | offizier l +buch | du r barhaupt
> Heute überholt Richthofen Boelckes vierzig Siege. Du hast den Gegner fallen sehen, aber nicht, wer geschossen hat. Das Formular braucht einen Zeugen.
?? Der Feldwebel hält dir den Stift hin. Bezeugst du Richthofens Sieg?
? Ja. Alle wissen, dass er es war. {april_zeuge #formular, ruf_presse +1}
?> Das Formular ist in fünf Minuten ausgefüllt. Am Abend stoßen sie auf einundvierzig an, und dein Name steht unten links.
? Du schreibst nur, was du gesehen hast: einen, der fällt. {ruf_truppe +1, meldung_ehrlich #meldung}
?> Der Feldwebel liest es zweimal und sucht sich einen anderen Zeugen. Er findet schnell einen.
` },
{ id: 'poplar', art: 'fest', zeit: '1917-06-13', bei: 'gotha', dann: 'folge poplar_zeitung 1917-06-20..1917-08', t: `
@ land | london 50 88 s110 | gotha 54 34 s190 g-24
> Mittag über London, klare Sicht. Menschen stehen auf der Straße und sehen herauf, manche winken.
@ luft | offizier l nah hebt haube seite | du r nah leder haube
> Der Beobachter hebt den Arm. Das ist das Zeichen für die Bomben.
?? Du hast den Griff in der Hand. Wann löst du aus?
? Jetzt, auf das Zeichen. {poplar @London #foto, orden +1, schuld +2} -> los
? Drei Sekunden zu spät. Vielleicht ist da nur der Fluss. {poplar @London #foto, schuld +1} -> spaet
:los
{wenn !nl_beinab}{dann poplar ~egon}
@ messe +glaeser | offizier l lacht +glas barhaupt | flieger ml lacht barhaupt | du r ernst barhaupt
> Vierzehn Maschinen, vierzehn Bombenreihen, von den Docks bis nach Poplar. Ihr kommt alle zurück. Es gibt Sekt.
-> ende
:spaet
{wenn !nl_beinab}{dann poplar ~egon}
> Du sagst dir, dass deine Bomben in den Fluss gefallen sind. Aus dieser Höhe kann das keiner wissen.
` },
{ id: 'poplar_zeitung', art: 'folge', zeit: '1917-06-20..1917-12', t: `
= zeitung
@ zelt | tommy l +zeitung barhaupt | du r
> [bei.haft ? Der Wachsoldat legt dir seine Zeitung hin und bleibt stehen. | Ein gefangener Engländer hat eine Zeitung bei sich.] Auf der ersten Seite stehen Namen und dahinter Zahlen. Die Zahlen sind klein: 5, 5, 6, 10. Es sind Altersangaben. Die Bombe hat eine Schule getroffen.
?? Liest du weiter?
? Ja, jeden Namen. {poplar_weiss #zeitung, wissen +2, nerven +2} -> lies
? Nein. Du drehst die Zeitung um. {poplar_weg} -> weg
:lies
@ ruinen flach | du 50 weit hinten
> Upper North Street School, Poplar. Achtzehn Kinder, die meisten fünf Jahre alt. Die Bombe ging durch drei Stockwerke. Es war der 13. Juni, es war Mittag, und ihr wart dort.
-> ende
:weg
> [bei.haft ? Der Wachsoldat | Der Gefangene] nimmt sie dir aus der Hand und faltet sie zusammen, sorgfältig, wie etwas, das ihm gehört.
` },
{ id: 'martha', art: 'fest', zeit: '1917-02..1917-11', bei: 'laz', rolle: { schwester: 'neu: martha' }, dann: 'trifft schwester', t: `
@ lazarett nacht | schwester ml +spritze | du 78 80 halb liegt muede hemd barhaupt
> Schwester Martha Seidel hat Nachtdienst. Sie sieht, dass du nicht schläfst, und bringt eine Ampulle.
schwester: Das nimmt den Schmerz weg. Alles andere bleibt, wo es ist. Und es verlangt am nächsten Abend mehr.
?? Es ist Morphium. Nimmst du es?
? Ja. {morphium_erst ~martha, morphium +1, martha.bez +2}
?> Es wird warm und still. Jetzt weißt du, dass es so etwas gibt, und das ist das Gefährliche daran.
? „Können Sie sich nicht stattdessen einen Moment setzen?“ {martha.bez +3, nerven -1}
?> Sie setzt sich und erzählt von einer Ziege, die sie als Kind hatte. Die Ampulle nimmt sie wieder mit.
` },
{ id: 'martha_verband', zeit: '1917-03..1917-12', bei: 'front1', wenn: 'verwundet >= 1 & !martha.kennt', gew: 2, rolle: { schwester: 'neu: martha' }, dann: 'trifft schwester', t: `
@ zelt nacht +tisch | schwester ml seite | du r wunde zu hemd barhaupt | arzt l weit schlaf
> Im Feldlazarett näht dich eine Schwester, weil der Arzt schläft. Sie heißt Martha und zählt dabei leise die Stiche.
?? Es sind noch elf, und es tut weh. Was tust du?
? Du zählst mit ihr mit. {martha.bez +2}
?> Bei elf seid ihr gleichzeitig. Sie schneidet den Faden ab und sagt, so viel Gesellschaft habe sie nachts selten.
? Du bittest sie um Morphium. {morphium_erst ~martha, morphium +1, martha.bez +1}
?> Sie zögert, dann holt sie eine Ampulle. Nach einer Minute zählt sie allein weiter, und du hörst es wie durch eine Wand.
` },
{ id: 'viktor', art: 'fest', zeit: '1917-03..1917-10', bei: 'front1', rolle: { maler: 'neu: viktor' }, dann: 'trifft maler', t: `
@ halle | doppel 68 80 s130 boden steht | maler l +pinsel | du r
> Leutnant Viktor Sand malt den Kameraden Wappen auf die Rümpfe. Auf deinem ist noch Platz.
maler: Was soll hin? Ein Tier? Ein Totenkopf? Oder etwas, das stimmt?
? „Etwas, das stimmt.“ {viktor.bez +2} -> bleib
? „Ein Falke.“ {viktor.bez +1, ruf_presse +1}
?> Er malt ihn schön und langweilt sich dabei. Man sieht es dem Falken an.
-> ende
:bleib
@ halle nacht | maler ml nah froh | du r nah
> Er malt einen Schraubenschlüssel, wie ihn dein Vater hat. Ihr redet, bis die Lampe ausgeht. Danach redet ihr weiter.
?? Es wird bald hell, und jemand könnte euch sehen. Bleibst du bei ihm?
? Ja. {viktor_nacht, viktor.bez +2}
?> Am Morgen riecht alles nach Farbe. Vor den anderen tut ihr, als wäre er früh aufgestanden, um weiterzumalen.
? Nein. Du gehst, bevor es hell wird. {viktor.bez +1}
?> Draußen ist das Gras nass. Du gehst einen Umweg, damit es aussieht, als kämst du von woanders.
` },
{ id: 'marcel', art: 'fest', zeit: '1917-04..1917-11', bei: 'front1', rolle: { gefangener: 'neu: marcel' }, dann: 'trifft gefangener', t: `
@ flugplatz | lkw 74 90 s80 | soldat l zorn hebt | gefangener m angst wunde | du r
> Ein französischer Mechaniker ist mit seinem Piloten heruntergekommen. Der Pilot ist tot. Zwei Mann vom Bodenpersonal stoßen den Mechaniker gegen den Wagen. Einer hat schon einen Schraubenschlüssel in der Hand.
?? Was tust du?
? Dazwischengehen. {marcel_geschuetzt ~otto, marcel.schuld +2, marcel.bez +2, ruf_truppe -1} -> da
? Den Offizier holen. {marcel.bez +1, marcel.schuld +1}
?> Der Offizier kommt, und die beiden stehen auf einmal stramm. Der Mechaniker hat einen Zahn weniger. Er nickt dir zu.
? Weitergehen. {schuld +1}
?> Hinter dir hörst du es noch zweimal. Am Abend liegt der Schraubenschlüssel an seinem Platz, abgewischt.
-> ende
:da
@ flugplatz | motor 56 76 s110 | gefangener l zeigt wunde | du r
> Er wischt sich das Blut ab und zeigt auf deinen Motor.
gefangener: Votre magnéto. Écoutez. Ihr Magnet ist krank.
` },
{ id: 'voss', art: 'tag', zeit: '1917-09-23', bei: 'jagd1', wahl: 'Aufsteigen, obwohl der Dunst steht.', t: `
@ luft | dreidecker 50 44 s130 r30 | brite 16 24 s70 g-20 | brite 80 22 s70 g200 | brite 24 78 s80 g-30 | brite 82 74 s80 g210
> Hoch über dir kreist ein einzelner Dreidecker zwischen sieben Engländern. Zehn Minuten kämpft er allein gegen alle. Du kommst nicht heran. Es ist Werner Voss. Er ist zwanzig, wie du bald. Dann kreist er nicht mehr.
?? Von eurem Platz hat es außer dir niemand gesehen. Was machst du damit?
? Es am Abend in der Messe erzählen. {ruf_truppe +1}
?> Keiner sagt etwas. Dann stellt einer ein volles Glas vor einen leeren Stuhl, obwohl Voss nie bei euch gesessen hat.
? Es niemandem erzählen, weil du nicht helfen konntest. {nerven +1}
?> Nachts fliegst du es noch einmal: sieben gegen einen, zehn Minuten. Du kommst jedes Mal zu spät.
` },
{ id: 'stempel', zeit: '1917-05..1917-12', bei: 'laz', gew: 1, t: `
@ buero +schreibtisch | du ml | schueler r angst feldgrau barhaupt
> Du bildest jetzt aus. Vier Schüler, ein Stempel: Wer ihn bekommt, geht an die Front. Der Vierte braucht noch zwei Wochen. Die Front hat dreimal angerufen.
schueler: Bitte, Herr Leutnant. Die anderen fahren morgen.
?? Er hält dir sein Heft hin. Stempelst du?
? Ja. Er will es ja selbst. {freigabe #flugbuch, schuld +1} -> ja
? Nein. Noch zwei Wochen. {freigabe_nein} -> nein
:ja
@ buero | koffer 60 88 s150 | du l traurig
> Elf Tage später kommt sein Koffer zurück. Jemand hat die Schuhe geputzt.
-> ende
:nein
> Er redet kein Wort mehr mit dir. Er ist wütend, und er lebt.
` },
{ id: 'tunnel', art: 'fest', zeit: '1917-05..1917-10', bei: 'lager17', t: `
@ keller | du ml +lampe kniet weit | offizier r zeigt barhaupt
> Das Los trifft dich für den ersten Mann im Tunnel. Draußen ist England, und bis zur Küste sind es sechzig Kilometer. Du hast eine selbst gezeichnete Karte und den Anzug eines Zahnarztes.
{wenn flucht_gefasst}> Im Dezember bist du bis Goole gekommen, bis zu einem Schutzmann mit einer Teekanne. Von dort weißt du, was du diesmal nicht tust: antworten.
?? Gehst du als Erster?
? Ja. -> geh
? Nein. Du gibst deinen Platz dem Nächsten. {ruf_truppe +1}
?> Er kommt bis ins nächste Dorf. Du hast ihm die Suppe aufgehoben.
-> ende
:geh
{dann flucht17}
% heim 30, zurueck 70
:heim
@ hafen nacht | du l nah homburg mantel
{dann ruf_presse +2, flucht17_heim}
> Neun Tage, zwei Güterzüge, ein holländischer Dampfer. In Berlin hält dich der Schaffner für einen Schwarzfahrer.
-> ende
:zurueck
@ strasse | baeuerin l zeigt | polizist ml | du r homburg anzug
> Nach vier Tagen erkennt dich eine Bäckerin daran, wie du „Thank you“ sagst. Man gibt dir Tee und bringt dich zurück.
` },
{ id: 'heimaturlaub', ort: 'Berlin', zeit: '1917-03..1917-12', wenn: '!bei.haft & lene.lebt', t: `
@ kueche +tisch | august l muede | lene ml | mathilde mr | du r angst
> Drei Tage Urlaub. In der Küche gibt es Steckrüben, als Suppe, als Kotelett und als Marmelade. [lene_liest ? Lene liest dir von den Lippen ab, was du dem Vater nicht erzählt hast. | Lene zieht an deinem Ärmel und zeigt auf deine Hände. Sie zittern.]
?? Lene sieht dich an und wartet. Was tust du?
? Ihr sagen, wovon du nachts träumst. {lene.bez +2, lene.weiss = 1}
?> Sie sieht dir auf den Mund, bis du fertig bist. Dann legt sie beide Hände auf deine, bis sie stillhalten.
? Sie ablenken. Du zeigst ihr mit den Händen, wie sich ein Umlaufmotor dreht. {lene.bez +1}
?> Sie lacht und macht es nach, mit beiden Armen. Gerade noch rechtzeitig nimmt jemand die Teller vom Tisch.
` },
] });
})();

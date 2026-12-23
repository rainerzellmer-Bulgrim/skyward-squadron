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
boel: { n: 'Jagdstaffel Boelcke', zeit: '1917-01..1917-12-20', ort: 'Lagnicourt', bei: 'front1 jagd1 flug soldat', tuer: 'Zur Jagdstaffel Boelcke, die ohne Boelcke weiterfliegt.', dann: 'ruf_truppe +1', weiter: 'jg1 jas18 adl lag18', zuege: 3, t: `
> An der Wand hängt sein Bild, und sein Stuhl steht am Tisch. [boelcke_regeln ? Du kennst die Sätze auf der Tafel, bevor sie jemand vorliest. | Neue lernen zuerst die Sätze auf der Tafel.] Niemand setzt sich auf den Stuhl.` },
richt: { n: 'Bei Richthofen', zeit: '1917-01..1917-12-20', ort: 'Douai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu Richthofen, wenn er dich nimmt.', wenn: 'siege >= 3 | egon.bez >= 2', dann: 'ruf_presse +2', weiter: 'jg1 jas18 adl lag18', zuege: 3, t: `
> Er fragt nach deinen Siegen, dann nach deinem Abstand. Die zweite Antwort ist ihm wichtiger. Seine Maschine ist rot, damit man sie sieht.
richthofen: Wie viele Meter? Dann waren Sie zu weit weg. Morgen um sechs, hinter mir.` },
jasta: { n: 'Andere Jagdstaffel', zeit: '1917-01..1917-12-20', ort: 'Cambrai', bei: 'front1 jagd1 flug soldat', tuer: 'Zu einer Jagdstaffel, von der keiner schreibt.', weiter: 'jg1 jas18 sch18 lag18', zuege: 3, t: `
> Zwölf Maschinen, ein Grammophon, ein Hund. Der Hund gehört dem, der gerade am längsten da ist. Im März bist das du.` },
gotha: { n: 'Englandgeschwader', zeit: '1917-01..1917-12-20', ort: 'Gent', bei: 'front1 bomben1 flug soldat', tuer: 'Zum Englandgeschwader. Zwei Motoren, viel Wasser.', dann: 'mehrmot +1', weiter: 'nacht18 adl lag18', zuege: 3, t: `
> Die Gotha braucht den halben Platz, um hochzukommen. Auf der Karte ist London ein grauer Fleck mit einem Fluss darin.` },
mjs: { n: 'Marinejagd Flandern', zeit: '1917-01..1917-12-20', ort: 'Jabbeke', bei: 'front1 jagd1 flug soldat', tuer: 'Zu den Marinejägern nach Flandern.', weiter: 'mar18 jas18 lag18', zuege: 3, t: `
> Links das Meer, rechts der Schlamm. Leutnant Osterkamp führt die Nachbarstaffel und fliegt, als habe er dafür noch dreißig Jahre Zeit.` },
laz: { n: 'Lazarett und Fluglehrer', zeit: '1917-01..1917-12-20', ort: 'Berlin', bei: 'berlin lazarett', tuer: 'Ins Lazarett und danach als Fluglehrer.', wenn: 'verwundet >= 1 | nerven >= 3', dann: 'nerven -2', weiter: 'jas18 adl sch18', t: `
> Weiße Betten, vierzig Mann, ein Klavier, auf dem immer dieselben drei Lieder gespielt werden. Wer wieder gehen kann, lehrt die Neuen fliegen.` },
lager17: { n: 'Lager und Flucht', zeit: '1917-01..1917-12-20', ort: 'Derbyshire', bei: 'haft england', fall: 'gefangen >= 1 | stn = gefa', chance: .6, dann: 'englisch', weiter: 'lag18 mar18', t: `
> Unter Baracke vier ist ein Tunnel, acht Meter lang und voller Wasser. Jeder gräbt eine Stunde und wäscht sich danach sehr gründlich.` },
schl: { n: 'Schlachtflieger', zeit: '1917-01..1917-12-20', ort: 'Arras', bei: 'front1 aufkl1 flug soldat', tuer: 'Zu den Schlachtfliegern, ganz unten.', dann: 'nerven +1', weiter: 'sch18 jas18 lag18', zuege: 3, t: `
> Zehn Meter über dem Graben siehst du Gesichter. Ihr werft Handgranaten aus der Maschine und schießt auf alles, was die falsche Farbe hat. Im Nebel haben alle dieselbe.` },
},
szenen: [
{ id: 'frankl', art: 'fest', zeit: '1917-04-09..1917-04-20', wenn: 'jonas.lebt', t: `
= brief
~ Frankl ist gefallen. Jude, Pour le Mérite, zwanzig Siege. Ich hatte sein Bild über dem Bett. Jetzt überlege ich, was sie schreiben werden.
~ Jonas
? „Sie werden schreiben, dass er der Beste war.“ {jonas.bez +1}
? „Pass auf dich auf.“ {jonas.bez +1, jonas.vorsichtig = 1}
` },
{ id: 'einundvierzig', art: 'tag', zeit: '1917-04-13', bei: 'richt boel', wahl: 'Mitfliegen und hinsehen.', t: `
> Heute überholt Richthofen Boelcke. Du hast den Gegner fallen sehen, aber nicht, wer geschossen hat. Das Formular braucht einen Zeugen.
? Unterschreiben. {april_zeuge #formular, ruf_presse +1}
? Schreiben, was du gesehen hast. {ruf_truppe +1, meldung_ehrlich #meldung}
` },
{ id: 'poplar', art: 'fest', zeit: '1917-06-13', bei: 'gotha', dann: 'folge poplar_zeitung 1917-06-20..1917-08', t: `
> Mittag über London, klare Sicht. Menschen stehen auf der Straße und sehen herauf, manche winken. Der Beobachter hebt den Arm.
? Auslösen. {poplar @London ~egon #foto, orden +1, schuld +2} -> los
? Drei Sekunden später auslösen. {poplar @London ~egon #foto, schuld +1} -> spaet
:los
> Vierzehn Maschinen, vierzehn Bombenreihen, von den Docks bis Poplar. Ihr kommt alle zurück. Es gibt Sekt.
-> ende
:spaet
> Du sagst dir, dass deine ins Wasser gefallen sind. Aus dieser Höhe kann das keiner wissen.
` },
{ id: 'poplar_zeitung', art: 'folge', zeit: '1917-06-20..1917-12', t: `
= zeitung
> Ein gefangener Engländer hat eine Zeitung bei sich. Auf der ersten Seite stehen Namen und dahinter Zahlen. Die Zahlen sind klein: 5, 5, 6, 10.
? Lesen. {poplar_weiss #zeitung, wissen +2, nerven +2} -> lies
? Die Zeitung umdrehen. {poplar_weg} -> weg
:lies
> Upper North Street School, Poplar. Achtzehn Kinder, die meisten fünf Jahre alt. Die Bombe ging durch drei Stockwerke.
-> ende
:weg
> Der Gefangene nimmt sie dir aus der Hand und faltet sie zusammen, sorgfältig, wie etwas, das ihm gehört.
` },
{ id: 'martha', art: 'fest', zeit: '1917-02..1917-11', bei: 'laz', rolle: { schwester: 'neu: martha' }, dann: 'trifft schwester', t: `
> Schwester Martha Seidel hat Nachtdienst. Sie sieht, dass du nicht schläfst, und bringt eine Ampulle.
schwester: Das nimmt den Schmerz weg. Alles andere bleibt, wo es ist.
? Nehmen. {morphium_erst ~martha, morphium +1, martha.bez +2}
? Fragen, ob sie sich stattdessen setzen kann. {martha.bez +3, nerven -1}
` },
{ id: 'martha_verband', zeit: '1917-03..1917-12', bei: 'front1', wenn: 'verwundet >= 1 & !martha.kennt', gew: 2, rolle: { schwester: 'neu: martha' }, dann: 'trifft schwester', t: `
> Im Feldlazarett näht dich eine Schwester, weil der Arzt schläft. Sie heißt Martha und zählt dabei leise die Stiche.
? Mitzählen. {martha.bez +2}
? Um Morphium bitten. {morphium_erst ~martha, morphium +1, martha.bez +1}
` },
{ id: 'viktor', art: 'fest', zeit: '1917-03..1917-10', bei: 'front1', rolle: { maler: 'neu: viktor' }, dann: 'trifft maler', t: `
> Leutnant Viktor Sand malt den Kameraden Wappen auf die Rümpfe. Auf deinem ist noch Platz.
maler: Was soll hin? Ein Tier? Ein Totenkopf? Oder etwas, das stimmt?
? „Etwas, das stimmt.“ {viktor.bez +2} -> bleib
? „Ein Falke.“ {viktor.bez +1, ruf_presse +1}
-> ende
:bleib
> Er malt einen Schlüssel, wie ihn dein Vater hat. Ihr redet, bis die Lampe ausgeht. Danach redet ihr weiter.
? Bleiben. {viktor_nacht, viktor.bez +2}
? Gehen, bevor es hell wird. {viktor.bez +1}
` },
{ id: 'marcel', art: 'fest', zeit: '1917-04..1917-11', bei: 'front1', rolle: { gefangener: 'neu: marcel' }, dann: 'trifft gefangener', t: `
> Ein französischer Mechaniker ist mit seinem Piloten heruntergekommen. Der Pilot ist tot. Zwei Mann vom Bodenpersonal stoßen den Mechaniker gegen den Wagen.
? Dazwischengehen. {marcel_geschuetzt ~otto, marcel.schuld +2, marcel.bez +2, ruf_truppe -1} -> da
? Den Offizier holen. {marcel.bez +1, marcel.schuld +1}
? Weitergehen. {schuld +1}
-> ende
:da
> Er wischt sich das Blut ab und zeigt auf deinen Motor.
gefangener: Votre magnéto. Écoutez. Sie ist krank.
` },
{ id: 'voss', art: 'tag', zeit: '1917-09-23', bei: 'jagd1', wahl: 'Aufsteigen, obwohl der Dunst steht.', t: `
> Hoch über dir kreist ein einzelner Dreidecker zwischen sieben Engländern. Es dauert lange. Du kommst nicht heran. Er ist zwanzig, wie du bald.
? Es am Abend erzählen. {ruf_truppe +1}
? Es niemandem erzählen. {nerven +1}
` },
{ id: 'stempel', zeit: '1917-05..1917-12', bei: 'laz', gew: 1, t: `
> Vier Schüler, ein Stempel. Der Vierte braucht noch zwei Wochen. Die Front hat dreimal angerufen.
? Stempeln. {freigabe #flugbuch, schuld +1} -> ja
? Nicht stempeln. {freigabe_nein} -> nein
:ja
> Elf Tage später kommt sein Koffer zurück. Jemand hat die Schuhe geputzt.
-> ende
:nein
> Er redet kein Wort mehr mit dir. Er ist wütend, und er lebt.
` },
{ id: 'tunnel', art: 'fest', zeit: '1917-05..1917-10', bei: 'lager17', t: `
> Das Los trifft dich für den ersten Mann im Tunnel. Draußen ist England, und du hast eine selbst gezeichnete Karte und den Anzug eines Zahnarztes.
? Gehen. -> geh
? Den Platz weitergeben. {ruf_truppe +1}
-> ende
:geh
{dann flucht17}
% heim 30, zurueck 70
:heim
{dann ruf_presse +2, flucht17_heim}
> Neun Tage, zwei Güterzüge, ein holländischer Dampfer. In Berlin glaubt dir der Schaffner das Geld nicht.
-> ende
:zurueck
> Nach vier Tagen erkennt dich eine Bäckerin an deinem Dank. Man gibt dir Tee und bringt dich zurück.
` },
{ id: 'heimaturlaub', ort: 'Berlin', zeit: '1917-03..1917-12', wenn: '!bei.haft & lene.lebt', t: `
> Drei Tage Urlaub. In der Küche gibt es Steckrüben, als Suppe, als Kotelett und als Marmelade. [lene_liest ? Lene liest dir von den Lippen ab, was du dem Vater nicht erzählt hast. | Lene zieht an deinem Ärmel und zeigt auf deine Hände. Sie zittern.]
? Es Lene sagen. {lene.bez +2, lene.weiss = 1}
? Ihr zeigen, wie der Umlaufmotor sich dreht. {lene.bez +1}
` },
] });
})();

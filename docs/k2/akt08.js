(() => {
'use strict';
/* Akt VIII: Generalprobe, 1936–1939. Zeitraffer-Fassung. */
K2.akt({ nr: 8, titel: 'Generalprobe', zeit: '1936-08..1939-08', frage: 'Auslandsaufenthalte',
fakten: {
  guernica: 'Du warst am 26. April 1937 über Guernica.', guernica_frueh: 'Du hast am 26. April 1937 vor der Brücke ausgelöst.', itziar_brief: 'Eine Lehrerin aus Guernica hat dir geschrieben.', buergschaft: 'Harlow hat für einen Flüchtling gebürgt.',
  november_geholfen: 'Du hast am 9. November 1938 fünf Menschen durch Berlin gefahren.', november_gesehen: 'Du hast am 9. November 1938 zugesehen.', kindertransport: 'Ruth und Emil sind 1939 mit dem Zug nach England gekommen.', ruth_blieb: 'Ruth und Emil sind 1939 in Berlin geblieben.',
  jonas_draussen: 'Jonas ist entkommen.', jonas_geblieben: 'Jonas ist in Berlin geblieben.', wien: 'Du warst im März 1938 in Wien.', prag: 'Du hast im März 1939 jemanden aus Prag hinausgeflogen.', visum_verweigert: 'Man hat dir 1936 das Visum verweigert.', protokoll: 'Du hast 1939 geschrieben, dass die neue Waffe nicht fertig ist.', protokoll_schoen: 'Du hast 1939 einen Testbericht geschönt.',
  tetuan: 'Du hast 1936 Francos Truppen über die Meerenge geflogen.', willi_madrid: 'Du hast Willi in Madrid wiedergesehen.', dora_draussen: 'Dora ist nach London entkommen.', eigenes_visum: 'Du hast Harlows Bürgschaft für dich selbst benutzt.', jonas_karte: 'Du hast Jonas die Schiffskarte bezahlt.', egon_gemeldet: 'Du hast Egon 1938 gemeldet.', franzoesisch: 'Du sprichst Französisch.',
},
stationen: {
condj: { n: 'Legion Condor, Jäger', zeit: '1936-11..1937-12', ort: 'Vitoria', bei: 'ausland flug soldat spanien jagd2', tuer: 'Nach Spanien, als Tourist mit Pilotenschein.', dann: 'orden +1, kunst +1', weiter: 'einm mit retter ers', t: `
@ strasse | flieger l anzug homburg +koffer | flieger ml anzug homburg +koffer | du m anzug homburg +koffer | kind 82 zeigt lacht
> Ihr reist als Urlauber, dreihundert Mann mit gleichen Koffern. An den Flugzeugen ist ein schwarzer Kreis, wo zu Hause das Hakenkreuz wäre. Niemand soll wissen, wer ihr seid. Die Kinder in Vitoria rufen euch „Alemanes!“ nach.` },
condk: { n: 'Legion Condor, Bomber', zeit: '1936-11..1937-12', ort: 'Burgos', bei: 'ausland flug soldat spanien', tuer: 'Nach Spanien, zur Kampfgruppe.', dann: 'mehrmot +1, wissen +1', weiter: 'einm mit retter', t: `
@ flugplatz | ju52 62 62 s170 boden steht | oberst l +buch | du r
> Transportmaschinen mit Bombenschächten. Im Stab spricht man von Erfahrungen, die man hier sammelt. Du sammelst sie.` },
lbr: { n: 'Luftbrücke nach Spanien', zeit: '1936-08..1937-12', ort: 'Tetuan', bei: 'ausland flug zivil spanien', tuer: 'Für die Lufthansa nach Marokko. Fracht, heißt es.', dann: 'tetuan, geld +1', weiter: 'lh39 retter mit', t: `
@ kabine | soldat l sitzt angst | soldat ml sitzt zu | soldat mr sitzt angst | du r
> Die Fracht sind Francos Soldaten mit ihren Gewehren, vierzig in einer Kabine für siebzehn. Sie sind noch nie geflogen und beten mit offenen Augen. Drüben steigen sie aus, und du fliegst die nächsten holen.` },
rep: { n: 'Für die Republik', zeit: '1936-10..1937-12', ort: 'Madrid', bei: 'ausland flug soldat spanien links jagd2', tuer: 'Nach Spanien, auf die andere Seite.', wenn: 'ruf_grund >= 2 | stn = lager | akte >= 3', dann: 'ruf_grund +2, spanisch', weiter: 'ex39p lg39 ex39', t: `
@ luft | he111 66 34 s150 g200 | du l nah haube leder
> Eine geflickte Polikarpow, die Anzeigen auf Russisch. Über Madrid kommen dir Flugzeuge entgegen, deren Motoren du am Klang erkennst. Mit manchem dieser Piloten hast du getrunken.` },
heim: { n: 'Dienst daheim', zeit: '1936-08..1937-12', ort: 'Berlin', bei: 'berlin', tuer: 'Zu Hause bleiben und arbeiten.', dann: 'geld +1', weiter: 'einm mit retter lh39', erbe: 'retter mit', einstieg: 1, t: `
@ strasse | arbeiter ml hinten hebt | tafel 44 60 s60 | du r
> Während der Olympischen Spiele verschwinden die Schilder „Für Juden verboten“ von den Bänken, sechzehn Tage lang. Danach werden sie wieder angeschraubt, an denselben Löchern. [held = hannes ? Du fliegst Schüler, Kuriere und einmal eine Schildkröte für den Zoo. | Du arbeitest, stehst an und merkst dir, wer grüßt.]` },
test: { n: 'Testpilot', zeit: '1936-08..1937-12', ort: 'Rechlin', bei: 'flug geheim erprobung', tuer: 'Nach Rechlin, Flugzeuge kaputt fliegen, bevor andere es tun.', wenn: 'motor >= 2 | kunst >= 2 | segel >= 2', dann: 'motor +1, nerven +1, wissen +1', weiter: 'ers mit retter', t: `
@ messe +glaeser | flieger l barhaupt muede | du r barhaupt
> Am Mittwoch ein Sturzflug, am Donnerstag ein Begräbnis, am Freitag ein neuer Sturzflug. Im Kasino hängt ein Brett mit Haken für die Mützen. Es sind immer ein paar Haken frei.` },
lg: { n: 'Im Lager', zeit: '1936-08..1937-12', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lager', chance: .8, dann: 'nerven +3, wissen +2', weiter: 'lg39 ex39', t: `
@ lager | haeftling 22 weit hebt | haeftling 38 weit kniet | haeftling 54 weit | ss 86 weit hinten | ju52 60 14 s40
> Ihr baut das Lager selbst, in dem ihr dann seid. Über der Baustelle fliegt die Linie nach Kopenhagen, jeden Tag um 11.40 Uhr. Ihr seht hinauf, solange der Posten wegsieht.` },
fremd: { n: 'In der Fremde', zeit: '1936-08..1937-12', ort: 'Paris', bei: 'ausland exil', tuer: 'Weiter in den Westen.', dann: 'englisch', weiter: 'ex39 ex39p', t: `
@ kueche | alter_ l schuerze barhaupt | du r schuerze barhaupt
> Dein Pass ist abgelaufen, und das Konsulat, das ihn verlängern könnte, will dich lieber sehen als verlängern. Du wäschst Teller mit einem Professor für Römisches Recht.` },
einm: { n: 'Einmarsch', zeit: '1938-03..1939-08', ort: 'Wien', bei: 'flug soldat', tuer: 'Bei der Truppe bleiben.', dann: 'wien, ruf_partei +1', weiter: 'jag kg stuka tg ll auf', t: `
@ menge | fahne 12 80 s110 | auto 50 88 s110 | frau 12 winkt froh jung | dame 34 winkt froh jung | frau 88 winkt froh jung
> Wien wirft Blumen. Der Flugplatz Aspern ist weiß davon, und die Mechaniker müssen sie aus den Kühlern ziehen. Vor den Konsulaten stehen Schlangen, dreimal um den Block. Dort wirft niemand Blumen.` },
retter: { n: 'Papiere und Kinder', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin helfer geheim', tuer: 'Sich um die kümmern, die hinausmüssen.', wenn: 'ruf_grund >= 1 | dora.da | jonas.lebt | held != hannes', dann: 'ruf_grund +2, trifft abbott, trifft ruth, trifft emil', weiter: 'tg kur ug auf', erbe: 'ug', zuege: 3, t: `
@ kueche nacht +tisch | du ml +umschlag seite
> Die Schublade in deiner Küche hat einen zweiten Boden. Darin liegen elf Fotos, vier Stempel und eine Liste mit Zugabfahrten. Auf der Straße gehst du jetzt langsamer, damit niemand denkt, du hättest es eilig.` },
lh39: { n: 'Letzte Linienflüge', zeit: '1938-01..1939-08', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Linie fliegen, solange es Linien gibt.', dann: 'geld +1', weiter: 'tg kur auf ug', zuege: 3, t: `
@ amt | herr l +koffer traurig | dame ml +koffer | kind 50 +koffer | du r schirm anzug
> Der neue Flughafen ist so groß, dass man darin die Stadt vergisst. Am Schalter nach London stehen die, die gehen müssen, mit einem Koffer pro Person und zehn Mark, mehr ist nicht erlaubt.` },
ers: { n: 'Erprobung', zeit: '1938-01..1939-08', ort: 'Peenemünde', bei: 'flug geheim erprobung', tuer: 'Neue Maschinen erproben, für die es noch keine Zahlen gibt.', dann: 'motor +1, wissen +2, orden +1', weiter: 'jag ll auf kur', t: `
@ flugplatz | oberst l kinn | arbeiter ml ohr | du r
> Am 27. August 1939 fliegt in Rostock ein Flugzeug ohne Propeller, sieben Minuten lang. Es ist das erste Strahlflugzeug der Welt. Fünf Tage später ist Krieg, und niemand fragt mehr danach.` },
ex39: { n: 'Exil in London', zeit: '1938-01..1939-08', ort: 'London', bei: 'ausland exil england', tuer: 'Nach London.', dann: 'englisch', weiter: 'ata', t: `
@ strasse regen | polizist l tellerhelm +buch | du r
> Du meldest dich jede Woche bei der Polizei. Der Constable buchstabiert „Wieland“ mit zwei L und fragt, ob es bei euch auch so regnet. Im Hyde Park heben sie Gräben aus.` },
ex39p: { n: 'Exil in Paris', zeit: '1938-01..1939-08', ort: 'Paris', bei: 'ausland exil frankreich', tuer: 'In Paris bleiben.', dann: 'franzoesisch', weiter: 'frk ata', t: `
@ treppe | wirt l lacht | du r +koffer
> Hotel ohne Aufzug, sechster Stock. Marseillaise am 14. Juli, und du kennst nur die Melodie. Der Wirt nennt dich „mon Boche“, mein Deutscher, und inzwischen klingt es freundlich.` },
lg39: { n: 'Entlassen oder nicht', zeit: '1938-01..1939-08', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lg | stn = rep', chance: .7, dann: 'nerven +1, akte +1', weiter: 'bew ug tg', erbe: 'ug', t: `
@ lager +stachel | ss l +buch | du r mantel barhaupt muede
> [kam.rep & !kam.lg ? An der Grenze hatten sie eine Liste, und dein Name stand darauf, richtig geschrieben. | ] An Hitlers Geburtstag lassen sie einige gehen. Du unterschreibst, dass du nichts gesehen hast und dich jeden Montag meldest. Dein Mantel ist dir zu groß geworden.` },
mit: { n: 'Mitgemacht', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin geldig', tuer: 'Mitmachen. Alle machen mit.', dann: 'ruf_partei +2, geld +2, schuld +1', weiter: 'jag kg stuka auf', erbe: 'ug', t: `
@ salon | herr l homburg reicht | du r
> Die neue Wohnung hat fünf Zimmer und Stuck. An der Tür sieht man noch den hellen Fleck, wo ein anderes Namensschild war. Der Hausmeister sagt, die Leute seien verreist.` },
},
szenen: [
{ id: 'guernica', art: 'fest', zeit: '1937-04-26', bei: 'condk', dann: 'wissen +2', t: `
@ luft rauch | ju52 40 30 s110 g-24 | ju52 72 44 s150 g-24 | rauch 30 100 s90
> Montag, 26. April 1937, halb sieben am Abend. Der Auftrag heißt: Brücke, Straße, Vorort. Vor euch ist schon Rauch. In der Stadt ist Markttag. Die Brücke liegt am Rand, fast unberührt.
{wenn poplar_weiss}> Du siehst den Rauch und zählst Stockwerke. Drei, wie bei der Schule in Poplar. Du weißt, was du siehst.
? Auslösen wie die anderen. {guernica @Guernica ~egon #bordbuch, schuld +3} -> los
? Vor der Stadt auslösen, in die Felder. {guernica_frueh @Guernica #bordbuch, schuld +1, nerven +2, akte +1} -> feld
:los
@ ruinen brand | frau 36 weit hinten | kind 44 weit hinten
> Die Stadt brennt drei Tage. In der Meldung steht „Bahnhof“. Die Brücke steht noch heute.
-> ende
:feld
@ huegel rauch | explosion 40 80 s70 | ju52 70 26 s100 g-24
> Deine Bomben reißen einen Hang auf. Es ändert nichts, die Stadt brennt trotzdem. Der Beobachter schreibt „Fehlwurf“ und unterstreicht es.
` },
{ id: 'itziar', art: 'fest', zeit: '1937-05..1937-11', bei: 'spanien', wenn: 'guernica | guernica_frueh | stn = rep', rolle: { lehrerin: 'neu: itziar' }, dann: 'trifft lehrerin', t: `
@ lazarett | lehrerin l nah verband traurig | du r
> In einem Lazarett bei Bilbao liegt eine Lehrerin. Itziar Olabarri hatte an diesem Montag einunddreißig Kinder in der Klasse. Wie viele es jetzt sind, sagt sie nicht.
lehrerin: Sie sind Flieger. Dann wissen Sie, wie es von oben aussieht. Sagen Sie es mir.
? Es ihr sagen. {itziar.bez +1, itziar.weiss = 1, folge itziar_brief 1946..1950}
? „Ich war nicht dort.“ {itziar.weiss = 0, schuld +1}
? Aufstehen und gehen. {nerven +1}
` },
{ id: 'willi_madrid', zeit: '1936-11..1937-12', bei: 'rep', wenn: 'willi.lebt & willi.weg = rot', gew: 2, t: `
@ graben | willi l lacht +gewehr | du r leder
> Willi liegt mit dem Thälmann-Bataillon am Manzanares. Er hat einen Zahn weniger und lacht deshalb mit der Hand vor dem Mund.
willi: Du oben, ich unten. Wie auf dem Rummel.
? Ihm den Uniformknopf geben. {willi_madrid, willi.bez +2, willi.knopf = 1}
? Ihm Zigaretten geben und bis zum Morgen bleiben. {willi_madrid, willi.bez +2}
` },
{ id: 'visum', art: 'fest', zeit: '1936-08..1936-12', bei: 'berlin', wenn: 'arm_unten & held.fliegt', t: `
@ treppe | dame l homburg froh | du r
> Dein Antrag auf ein Visum kommt zurück. Kein Grund, nur ein Bleistiftstrich neben deinem Namen. Zwei Tage später steht eine Frau mit Hut im Hausflur. Sie fragt nach einer Straße, und es ist die, in der ihr schon steht. Sie will etwas anderes.
? Ihr den Weg zeigen, sehr langsam. {visum_verweigert #akte, trifft abbott, ruf_grund +2}
? „Fragen Sie den Hauswart.“ {visum_verweigert #akte}
` },
{ id: 'november_taxi', art: 'tag', zeit: '1938-11-09', bei: 'berlin', wahl: 'Mit dem Wagen durch die Stadt fahren.', held: 'alle', t: `
@ strasse nacht | glut 78 62 s60 | alte 22 weit mantel | herr 34 weit nachthemd barhaupt | kind 43 weit | auto 74 94 s130
> Glas auf der Fasanenstraße, so viel, dass es unter den Reifen singt. Die Schaufenster der jüdischen Geschäfte sind eingeschlagen, und die Synagoge brennt. Vor einem Hoftor stehen fünf Menschen, einer davon im Schlafanzug.
? Anhalten und die Türen öffnen. {november_geholfen ~kasulke, gerettet +2, ruf_grund +2, akte +1} -> auf
? Vorbeifahren. {november_gesehen, schuld +2, wissen +2} -> vorbei
:auf
@ strasse nacht | alte ml reicht | du r
> Fünf passen hinein, wenn einer liegt. [taxi ? Du kennst jede Durchfahrt zwischen hier und Wannsee. | Zweimal verfährst du dich.] Niemand sagt ein Wort. An der letzten Ecke gibt dir die alte Frau das Fahrgeld, abgezählt.
-> ende
:vorbei
@ strasse nacht | glut 78 62 s60 | alte 26 weit mantel | herr 38 weit nachthemd barhaupt | kind 47 weit
> Im Rückspiegel sehen sie dir nach. Sie haben nicht gewinkt. Das ist es, was du später erzählst.
` },
{ id: 'november_jonas', art: 'tag', zeit: '1938-11-09', bei: 'berlin', wenn: 'jonas.lebt & jonas.kennt & !jonas_draussen', wahl: 'Zu Jonas gehen. Bei ihm brennt noch Licht.', t: `
@ lazarett | sa 78 weit hebt | jonas l arzt | herr 40 sitzt verband muede | du r
> Die Praxis ist offen, weil es keine Tür mehr gibt. Jonas verbindet jemanden, während hinter ihm einer mit dem Hammer die Instrumente zerschlägt.
? Dich neben Jonas stellen, in Uniformjacke. {jonas.bez +3, jonas.schuld +1, akte +2}
? Ihn hinten hinausziehen und zu dir bringen. {jonas.bez +2, versteckt +1, november_geholfen, ruf_grund +1}
` },
{ id: 'november_zuhause', art: 'tag', zeit: '1938-11-09', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben. Man hört es auch so.', t: `
@ treppe nacht | kasulke l nachthemd | herr ml nachthemd barhaupt | du r
> Im Treppenhaus stehen alle im Morgenrock und reden vom Wetter. Frau Kasulke sagt, das gehe zu weit, und schließt schnell die Tür.
? Das Fenster öffnen. {november_gesehen, wissen +2, nerven +1}
? Das Radio lauter stellen. {november_gesehen, schuld +1}
` },
{ id: 'harlow_buergschaft', ort: 'Berlin', art: 'folge', zeit: '1938-11-15..1939-08-20', wenn: 'harlow.lebt & !bei.haft & (dora.da | jonas.lebt | ruth.kennt)', t: `
= brief
@ stube nacht +tisch | du ml +brief kinn
~ I am told you need a signature. I owe you twenty minutes over Bapaume. Give me one name. I can only do one. E. H.
> Harlow bürgt in England für einen Menschen. Ein Name, eine Ausreise. Du hast mehr als einen.
{wenn dora.da & !dora_draussen}? Dora. {buergschaft ~harlow #brief, dora_draussen, gerettet +1, fort dora, dora.exil = 1} -> weg
{wenn jonas.lebt & jonas.kennt & !jonas_draussen}? Jonas. {buergschaft ~harlow #brief, jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1} -> weg
{wenn ruth.kennt}? Die Kinder Baumann, beide auf einem Namen. {buergschaft ~harlow #brief, kindertransport ~abbott, gerettet +2, fort ruth, fort emil} -> weg
? Deinen eigenen. {buergschaft ~harlow #brief, schuld +2, eigenes_visum}
-> ende
:weg
@ bahnhof | du r hinten
> Am Bahnhof Friedrichstraße darf man nicht auf den Bahnsteig. Du stehst hinter der Sperre und siehst eine Hand, die eine beschlagene Scheibe freiwischt.
` },
{ id: 'kindertransport', art: 'fest', zeit: '1939-01..1939-08', bei: 'helfer', held: 'alle', wenn: 'ruth.kennt & !kindertransport', t: `
@ bahnhof nacht | ruth ml +koffer | emil 48 angst | du r
> Für Ruth, neun, und Emil, fünf, gibt es zwei Plätze im Zug nach Hoek van Holland. England nimmt jüdische Kinder auf, ohne die Eltern. Die Papiere für Emil fehlen. Der Zug geht um 23 Uhr.
{wenn held.fliegt}? Den Stempel aus Hannover holen, im eigenen Flugzeug, bei Nacht. {kindertransport ~abbott, gerettet +2, fort ruth, fort emil, nerven +1, akte +1} -> ja
? Den Stempel fälschen. {kindertransport ~abbott, gerettet +2, fort ruth, fort emil, akte +1} -> ja
? Auf den nächsten Zug warten. {ruth_blieb, schuld +1} -> nein
:ja
@ bahnhof nacht | ruth 24 hinten +koffer | emil 38 seite
> Ruth hält Emil an der Kapuze fest. Er fragt, ob es in England auch einen Fernsehturm gibt. Sie dreht sich nicht um, weil man ihr gesagt hat, dass das hilft.
-> ende
:nein
> Der nächste Zug geht am 1. September 1939. Er kommt nicht mehr hinaus, an diesem Tag beginnt der Krieg.
` },
{ id: 'jonas_gehen', ort: 'Berlin', zeit: '1936-09..1939-08', wenn: 'jonas.lebt & jonas.kennt & !jonas_draussen & !bei.ausland & !bei.haft', gew: 1, t: `
@ lazarett | jonas l arzt muede | du r
> Jonas hat eine Bürgschaft für Amerika und die Wartenummer 41 832. [zaehlung_verweigert ? Er sagt, er denke manchmal an ein leeres Formular von 1916, das ein Freund nicht ausgefüllt hat. | [judenzaehlung ? Er sagt, die Liste von 1916 liege sicher noch irgendwo. Sie sei ja sehr sauber geschrieben gewesen. | Er sagt, die Praxis gehe noch, wenn man von hinten hereinkomme.]]
{wenn held.fliegt & geld >= 1}? Ihn als Mechaniker nach Kopenhagen mitnehmen. {jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1, akte +1, jonas.schuld +2}
? Ihm Geld für die Schiffskarte geben. {geld -2, jonas.bez +1, jonas_karte}
? Ihm sagen, dass es sich wieder legt. {jonas_geblieben, schuld +1, jonas.bez -1}
` },
{ id: 'prag', ort: 'Prag', zeit: '1939-03-14..1939-03-31', bei: 'lh39 retter', t: `
@ flugplatz schnee | ju52 66 60 s120 boden steht | frau l haelt mantel kopftuch traurig | junge_ ml angst | du r schirm mantel
> Prag im Schnee, die deutschen Truppen sind eben einmarschiert. Auf dem Flugplatz stehen Leute mit Kindern, und in deiner Maschine ist ein Platz frei. Es ist der letzte Flug, für den man nach London keinen deutschen Stempel braucht.
? Einen Jungen mitnehmen, den seine Mutter dir hinhält. {prag, gerettet +1, akte +1}
? Einen Mann mitnehmen, der jede Summe zahlt. {prag, geld +3}
? Nach Vorschrift fliegen. {schuld +1}
` },
{ id: 'protokoll', zeit: '1938-06..1939-08', bei: 'erprobung stab', t: `
@ flugplatz | me109 60 66 s120 boden steht | oberst l +buch | offizier ml verschraenkt | du r
> Vorführung für die Führung. Die neue Kanone schießt, das neue Triebwerk läuft, und nichts davon läuft länger als zehn Minuten. Ein Oberst fragt, ob du etwas anmerken möchtest.
? „Es ist nicht fertig.“ {protokoll #protokoll, ruf_partei -1, ruf_truppe +1}
? „Beeindruckend, Herr Oberst.“ {protokoll_schoen #protokoll, ruf_partei +1, orden +1}
` },
{ id: 'egon_krise', ort: 'Berlin', art: 'fest', zeit: '1938-08..1938-10', wenn: 'egon.da & egon.bez >= 2', t: `
@ salon | egon l nah +glas | du r
> Egon trinkt den Cognac im Stehen[nl_beinab ? , auf dem einen Bein, das ihm gehört | ]. Es gebe Leute, sagt er, die im Fall eines Kriegs um die Tschechen etwas vorhätten. Dann lacht er und sagt, er habe einen Witz erzählt.
? „Einen guten.“ {egon.bez +1, egon.weiss = 1, wissen +1}
? „Ich habe nichts gehört.“ {}
? Es melden. {egon.bez -5, ruf_partei +2, schuld +2, egon_gemeldet}
` },
{ id: 'nina_weg', art: 'still', zeit: '1937-06..1938-12', chance: .4, held: 'alle', wenn: 'nina.lebt & nina.kennt & wahr.nina = nein', dann: 'fort nina' },
{ id: 'kalle_segler', art: 'still', zeit: '1938-01..1938-12', held: 'alle', wenn: 'kalle_gelehrt & kalle.lebt', dann: 'kalle.weg = segler, folge kalle_dach 1940-05-12..1940-06' },
{ id: 'kind_uniform', zeit: '1936-08..1939-08', wenn: 'kind1.lebt & kind1.alter >= 10 & bei.berlin', t: `
@ kueche +tisch | kind1 l verschraenkt | du r
> $kind1 kommt in der Uniform der Hitlerjugend an den Tisch, das Halstuch richtig gebunden. [kind1.mann ? Er | Sie] will wissen, warum bei euch keine Fahne aus dem Fenster hängt. Bei allen anderen hängt eine.
? Eine Fahne kaufen. {ruf_partei +1, kind1.bez +1, kind1.weg = treu}
? „Weil wir im dritten Stock wohnen.“ {kind1.weg = zweifel}
? Erklären, was die Fahne für Jonas bedeutet. {kind1.weg = zweifel, kind1.bez +1, kind1.weiss = 1}
` },
{ id: 'kind_segelt', ort: 'Berlin', zeit: '1936-08..1939-08', wenn: 'kind1.alter >= 14 & held.fliegt & !bei.haft & !bei.ausland', t: `
@ huegel | segler 50 36 s140 g-24 | kind1 l zeigt froh | du r
> $kind1 will fliegen. Natürlich.
? Es selbst beibringen. {kind1.fliegt = 1, kind1.bez +2}
? Es verbieten. {kind1.bez -1}
` },
{ id: 'exil_pass', zeit: '1936-08..1939-08', bei: 'exil', held: 'alle', oft: 2, t: `
@ amt +schreibtisch | beamter ml barhaupt | du r muede
> [war.exil_pass >= 2 ? Dieselbe Bank, derselbe Beamte, dieselbe Frage. Er kennt inzwischen die Antwort und fragt trotzdem, das ist sein Beruf. | Auf der Präfektur sitzen vierzig Leute auf zwanzig Stühlen. Der Beamte fragt nach deiner Nationalität und hält den Stift schon über das Feld „keine“.]
? „Flieger.“ {ruf_truppe +1}
? Den Stuhl einer Frau mit Kind geben und morgen wiederkommen. {gerettet +1}
? Ihm Zigaretten hinlegen. {geld -1, wissen +1}
` },
{ id: 'spanien_kasino', art: 'fest', zeit: '1937-01..1937-10', bei: 'condj', t: `
@ messe +glaeser | kellner 30 weit angst | flieger l zeigt barhaupt | du r
> In Vitoria serviert ein Kellner, der bei jedem deutschen Wort zusammenzuckt. Ein junger Oberleutnant zeichnet mit dem Fingernagel vier Flugzeuge auf das Tischtuch, wie die Fingerspitzen einer Hand. So müsse man fliegen, sagt er, nicht zu dritt wie bei Paraden.
? Den Platz an der Fingerspitze ausprobieren. {kunst +1, ruf_truppe +1}
? Den Kellner fragen, warum er zuckt. {wissen +2}
` },
{ id: 'madrid_kinder', art: 'fest', zeit: '1936-11..1937-06', bei: 'rep', t: `
@ ruinen | junge_ l zeigt | kind ml | du r leder
> Kinder sammeln Bombensplitter und tauschen sie wie Glanzbilder. Ein Junge hat einen mit deutscher Schrift und will wissen, was darauf steht. „Rheinmetall“, liest du vor. Er fragt, ob das ein Name ist.
? „Ja. Ein Familienname.“ {wissen +1}
? Ihm für den Splitter eine Orange geben. {ruf_truppe +1}
` },
{ id: 'erbe_38', zeit: '1936-08..1939-08', bei: 'berlin', held: 'erben', t: `
@ amt fahne +schreibtisch | beamter l | du r
> Im Amt fragt man nach der Urkunde des gefallenen Fliegers Wieland. Man wolle eine Straße benennen. Dafür brauche man nur noch den Nachweis, dass alle Großeltern „arisch“ waren.
? Danken und sagen, der Name reiche schon für die Familie. {akte +1}
? Den Nachweis bringen. {ruf_partei +1}
` },
] });
})();

(() => {
'use strict';
/* Akt VIII: Generalprobe, 1936–1939. Zeitraffer-Fassung. */
K2.akt({ nr: 8, titel: 'Generalprobe', zeit: '1936-08..1939-08', frage: 'Auslandsaufenthalte',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1938-11-09': ['In Paris hat ein jüdischer Junge auf einen deutschen Diplomaten geschossen. Am Abend ist der Diplomat tot. Nach Mitternacht fahren in Berlin Männer mit Äxten und Benzinkanistern los, zu den Synagogen, den Geschäften und den Wohnungen der Juden.', 'Was tust du in dieser Nacht?'],
},
fakten: {
  goole_spaet: 'Du hast dem Luftschiffer Tiedens erst nach über zwanzig Jahren gesagt, dass seine Bomben Goole getroffen haben. Er plante da schon den nächsten Krieg.', goole_prost: 'Du hast vor dem Krieg mit Tiedens auf Hull angestoßen, obwohl du wusstest, dass es Goole war.',
  guernica: 'Du warst am 26. April 1937 über Guernica.', guernica_frueh: 'Du hast am 26. April 1937 vor der Brücke ausgelöst.', itziar_brief: 'Eine Lehrerin aus Guernica hat dir geschrieben.', buergschaft: 'Harlow hat für einen Flüchtling gebürgt.',
  november_geholfen: 'Du hast am 9. November 1938 fünf Menschen durch Berlin gefahren.', november_gesehen: 'Du hast am 9. November 1938 zugesehen.', kindertransport: 'Ruth und Emil sind 1939 mit dem Zug nach England gekommen.', ruth_blieb: 'Ruth und Emil sind 1939 in Berlin geblieben.',
  jonas_draussen: 'Jonas ist entkommen.', jonas_geblieben: 'Jonas ist in Berlin geblieben.', wien: 'Du warst im März 1938 in Wien.', prag: 'Du hast im März 1939 jemanden aus Prag hinausgeflogen.', visum_verweigert: 'Man hat dir 1936 das Visum verweigert.', protokoll: 'Du hast 1939 geschrieben, dass die neue Waffe nicht fertig ist.', protokoll_schoen: 'Du hast 1939 einen Testbericht geschönt.',
  tetuan: 'Du hast 1936 Francos Truppen über die Meerenge geflogen.', willi_madrid: 'Du hast Willi in Madrid wiedergesehen.', dora_draussen: 'Dora ist nach London entkommen.', eigenes_visum: 'Du hast Harlows Bürgschaft für dich selbst benutzt.', jonas_karte: 'Du hast Jonas die Schiffskarte bezahlt.', egon_gemeldet: 'Du hast Egon 1938 gemeldet.', franzoesisch: 'Du sprichst Französisch.',
},
stationen: {
condj: { n: 'Legion Condor, Jäger', zeit: '1936-11..1937-12', ort: 'Vitoria', bei: 'ausland flug soldat spanien jagd2', tuer: 'Mit den Jägern nach Spanien.', ruf: 'Als Zivilist verkleidet für General Franco kämpfen, gegen die Republik. Hinterher sagen alle, ihr wärt nie dort gewesen.', dann: 'orden +1, kunst +1', weiter: 'einm mit retter ers', t: `
@ strasse | flieger l anzug homburg +koffer | flieger ml anzug homburg +koffer | du m anzug homburg +koffer | kind 82 zeigt lacht
> Ihr reist als Urlauber, dreihundert Mann mit gleichen Koffern. An den Flugzeugen ist ein schwarzer Kreis, wo zu Hause das Hakenkreuz wäre. Niemand soll wissen, wer ihr seid. Die Kinder in Vitoria rufen euch „Alemanes!“ nach.`, weg: `
@ zelt abend +tisch | offizier l +brief | du mr | flieger r +glas
> Nach einem Jahr kommt die Ablösung, dreihundert Neue mit gleichen Koffern. In Berlin bekommst du einen Orden, den du nicht tragen, und eine Prämie, über die du nicht reden darfst. Du hast gelernt, wie man es heute macht: zu viert, weit auseinander, aus der Sonne.
offizier: Sie übernehmen eine Staffel. Halten Sie sich das Frühjahr frei. Wir fahren wahrscheinlich nach Wien.
{wenn frei.ers}offizier: Oder die Erprobung. Die haben Maschinen, die fliegen schneller, als wir rechnen können.
{wenn frei.mit}> Die Partei lädt dich auch ein. Spanienkämpfer machen sich gut auf einem Podium. Dazu gäbe es einen Posten und eine Wohnung mit fünf Zimmern.
{wenn frei.retter}> Und da ist noch Guernica. Du hast die Stadt nur von oben gesehen, am Tag danach. Seitdem suchst du etwas, das du wiedergutmachen kannst.
?? Was machst du mit deiner Erfahrung?` },
condk: { n: 'Legion Condor, Bomber', zeit: '1936-11..1937-12', ort: 'Burgos', bei: 'ausland flug soldat spanien', tuer: 'Mit den Bombern nach Spanien.', ruf: 'Heimlich für General Franco. Zum ersten Mal probiert jemand aus, was ein Luftangriff mit einer Stadt macht.', dann: 'mehrmot +1, wissen +1', weiter: 'einm mit retter', t: `
@ flugplatz | ju52 62 62 s170 boden steht | oberst l +buch | du r
> Transportmaschinen mit Bombenschächten. Im Stab spricht man von Erfahrungen, die man hier sammelt. Du sammelst sie.`, weg: `
@ messe abend +tisch | oberst l froh +buch | du mr | flieger r muede
> Im Dezember 1937 fährst du nach Hause. Der Oberst hat aus euren Einsätzen eine Tabelle gemacht, Gewicht der Bomben links, Zahl der Häuser rechts. Eine Spalte für Menschen gibt es nicht, du hast nachgesehen.
oberst: Hervorragende Arbeit! Sie bekommen eine eigene Staffel. Im Frühjahr brauchen wir Leute mit Erfahrung, und es geht nicht nach Spanien.
{wenn frei.mit}> Auch die Partei hat Verwendung für dich. Vorträge, ein Posten, eine Wohnung mit fünf Zimmern, die gerade frei geworden ist.
{wenn frei.retter}> In Berlin wohnt in deinem Haus jetzt eine Familie im Keller, mit zwei Kindern. Sie brauchen Papiere. Der Kleine hat dich gefragt, ob du der bist, der die Flugzeuge fliegt.
?? Was machst du mit deiner Erfahrung?` },
lbr: { n: 'Luftbrücke nach Spanien', zeit: '1936-08..1937-12', ort: 'Tetuan', bei: 'ausland flug zivil spanien', tuer: 'Den Frachtauftrag in Marokko annehmen.', ruf: 'Die Fracht sind Soldaten. Du fliegst General Francos Truppen nach Spanien, in Zivil, für doppeltes Geld.', dann: 'tetuan, geld +1', weiter: 'lh39 retter mit', t: `
@ kabine | soldat l sitzt angst | soldat ml sitzt zu | soldat mr sitzt angst | du r
> Die Fracht sind Francos Soldaten mit ihren Gewehren, vierzig in einer Kabine für siebzehn. Sie sind noch nie geflogen und beten mit offenen Augen. Drüben steigen sie aus, und du fliegst die nächsten holen.`, weg: `
@ flugplatz | ju52 68 62 s160 boden steht | herr l +brief | du mr leder barhaupt
> Über hundertmal bist du hin- und hergeflogen, und unten ist aus einem Putsch ein Krieg geworden. Im Dezember 1937 holt die Lufthansa ihre Maschinen zurück. In der Kabine riecht es noch nach Schafsleder und Angst.
herr: Willkommen zu Hause, Herr Kapitän. London, wie früher. Über das andere reden wir nicht.
{wenn frei.mit}> Andere reden sehr gern darüber. Jemand von der Partei schüttelt dir die Hand, hält sie fest und bietet dir einen Posten an. Dazu gehört eine Wohnung mit fünf Zimmern.
{wenn frei.retter}> Am Schalter nach London stehen jetzt jeden Tag dieselben Leute und haben jeden Tag ein Papier zu wenig. Miss Abbott, die Quäkerin, sucht jemanden, der weiß, welches.
?? Wie lebst du in diesem Berlin?` },
rep: { n: 'Für die Republik', zeit: '1936-10..1937-12', ort: 'Madrid', bei: 'ausland flug soldat spanien links jagd2', tuer: 'Nach Spanien, für die Republik fliegen.', ruf: 'Als Freiwilliger gegen Franco und gegen die deutschen Flieger, die ihm heimlich helfen.', wenn: 'ruf_grund >= 2 | stn = lager | akte >= 3', dann: 'ruf_grund +2, spanisch', weiter: 'ex39p lg39 ex39', t: `
@ luft | he111 66 34 s150 g200 | du l nah haube leder
> Eine geflickte Polikarpow, die Anzeigen auf Russisch. Über Madrid kommen dir Flugzeuge entgegen, deren Motoren du am Klang erkennst. Mit manchem dieser Piloten hast du getrunken.`, weg: `
@ zug nacht | poilu l | du mr mantel schieber
> Im Dezember 1937 ist euer Flugplatz ein Acker mit Löchern. Von zwölf Maschinen fliegen zwei. Man schickt die Freiwilligen nach Hause, aber du hast keines. An der französischen Grenze nehmen sie dir die Pistole ab und stempeln dir die Hand wie bei einem Tanzabend.
poilu: Allemand? Dann sind Sie hier verkehrt. Hier darf man Sie nicht behalten, und dort will man Sie nicht.
> In Paris könntest du bei Freunden schlafen, ohne Papiere. In London nimmt eine Hilfsorganisation Spanienkämpfer auf, da bekommst du welche.
?? Wo bleibst du?` },
heim: { n: 'Dienst daheim', zeit: '1936-08..1937-12', ort: 'Berlin', bei: 'berlin', tuer: 'In Berlin bleiben und seine Arbeit tun.', ruf: '[held = hannes ? Flugschüler, Kurierflüge, nichts Großes. Du willst sehen, wie weit man damit durchkommt. | Arbeit, Schlangestehen, Kohlen holen. Du willst sehen, wie weit man damit durchkommt.]', dann: 'geld +1', weiter: 'einm mit retter lh39', erbe: 'retter mit', einstieg: 1, t: `
@ strasse | arbeiter ml hinten hebt | tafel 44 60 s60 | du r
> Während der Olympischen Spiele verschwinden die Schilder „Für Juden verboten“ von den Bänken, sechzehn Tage lang. Danach werden sie wieder angeschraubt, an denselben Löchern. [held = hannes ? Du fliegst Schüler, Kuriere und einmal eine Schildkröte für den Zoo. | Du arbeitest, stehst an und merkst dir, wer grüßt.]`, weg: `
@ kueche schnee +tisch | kasulke l +zeitung | du mr
> Im Dezember 1937 bekommt jeder im Haus Post. Bei dir sind es zwei Briefe auf einmal. In dem einen lädt die Partei dich ein: Man vergibt Posten und Wohnungen an Leute, die bisher nicht aufgefallen sind.
kasulke: Eine mit fünf Zimmern, stellen Sie sich vor! Die Herrschaften sind verreist.
{wenn frei.einm & held = hannes}> Der andere kommt von der Luftwaffe. Reserveoffiziere werden eingezogen, im Frühjahr ist etwas vor.
{wenn frei.lh39 & held = hannes}> Die Lufthansa hat auch gefragt. Sie verliert Piloten an die Uniform und nimmt jeden, der den Weg nach London kennt.
{wenn frei.retter}> Und unter der Tür lag noch ein Zettel, ohne Umschlag. Eine Frau aus dem Keller fragt, ob du jemanden kennst, der jemanden kennt. Ihre Kinder heißen Ruth und Emil.
?? Was machst du im neuen Jahr?` },
test: { n: 'Testpilot', zeit: '1936-08..1937-12', ort: 'Rechlin', bei: 'flug geheim erprobung', tuer: 'Testpilot in Rechlin werden.', ruf: 'Du fliegst neue Flugzeuge so lange, bis etwas bricht. Dann wissen die anderen, wo.', wenn: 'motor >= 2 | kunst >= 2 | segel >= 2', dann: 'motor +1, nerven +1, wissen +1', weiter: 'ers mit retter', t: `
@ messe +glaeser | flieger l barhaupt muede | du r barhaupt
> Am Mittwoch ein Sturzflug, am Donnerstag ein Begräbnis, am Freitag ein neuer Sturzflug. Im Kasino hängt ein Brett mit Haken für die Mützen. Es sind immer ein paar Haken frei.`, weg: `
@ messe +tisch | offizier l +brief | du mr leder barhaupt | flieger r muede
> Im Dezember 1937 hängen im Kasino wieder drei Mützen weniger. Du hast vierzig Typen geflogen, neun davon gibt es nicht mehr. Der Kommandeur legt dir ein Papier hin, auf dem der Ort geschwärzt ist.
offizier: An der Ostsee probieren sie Antriebe aus, für die es noch kein Wort gibt. Da brauchen sie jemanden, der nicht sofort aussteigt.
{wenn frei.mit}> Man bietet dir auch das Gegenteil an: ein Büro in Berlin, einen Parteiposten, eine Wohnung mit fünf Zimmern. Testpiloten sind beliebt, solange sie leben.
{wenn frei.retter}> Beim letzten Urlaub hat dich in Berlin eine Quäkerin angesprochen, Miss Abbott. Sie holt Kinder aus dem Land und braucht Leute mit guten Nerven. Deine sind noch ganz gut.
?? Wofür riskierst du weiter etwas?` },
lg: { n: 'Im Lager', zeit: '1936-08..1937-12', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lager', chance: .8, dann: 'nerven +3, wissen +2', weiter: 'lg39 ex39', t: `
@ lager | haeftling l nah hinten | haeftling ml | du r
> Im Sommer 1936 bringt man euch von der Lichtenburg in den Wald bei Oranienburg, nördlich von Berlin. Dort steht noch nichts. Ihr baut das Lager selbst, in dem ihr dann seid. Es heißt Sachsenhausen.
> Über der Baustelle fliegt die Linie nach Kopenhagen, jeden Tag um 11.40 Uhr. Ihr seht hinauf, solange der Posten wegsieht.`, weg: `
@ lager schnee | beamter l +brief | du mr
> Im Dezember 1937 steht dein Name auf einer Liste, die ausnahmsweise eine gute ist. Miss Abbotts Quäker haben in London jemanden gefunden, der für dich bürgt.
beamter: Sie verlassen das Reich binnen vierzehn Tagen. Bei Rückkehr lebenslang. Haben Sie das verstanden?
> In deinem Koffer liegt das Hemd, in dem sie dich geholt haben. Es ist noch gebügelt.` },
fremd: { n: 'In der Fremde', zeit: '1936-08..1937-12', ort: 'Paris', bei: 'ausland exil', tuer: 'Weiter nach Paris.', ruf: 'Noch ein Land, noch eine Sprache. In Paris sitzen Tausende Deutsche ohne Papiere und warten.', dann: 'englisch', weiter: 'ex39 ex39p', t: `
@ kueche | alter_ l schuerze barhaupt | du r schuerze barhaupt
> Dein Pass ist abgelaufen, und das Konsulat, das ihn verlängern könnte, will dich lieber sehen als verlängern. Du wäschst Teller mit einem Professor für Römisches Recht.`, weg: `
@ zelle regen +tisch | polizist l +buch | du mr
> Im Dezember 1937 läuft auch dein französisches Papier ab. Auf der Präfektur sitzt man auf langen Bänken und wird jede Woche für eine Woche verlängert.
polizist: Entweder Sie finden eine Arbeit, die kein Franzose will. Oder Sie finden ein anderes Land.
> Ein anderes Land gäbe es. Miss Abbotts Freunde in London suchen Deutsche, denen sie trauen können, und kümmern sich um das Visum. In Paris hast du dafür ein Zimmer, einen Wirt, der anschreibt, und zum ersten Mal wieder Freunde.
?? Bleibst du?` },
einm: { n: 'Einmarsch', zeit: '1938-03..1939-08', ort: 'Wien', bei: 'flug soldat', tuer: 'Staffelführer bei der Luftwaffe.', ruf: 'Im März 1938 marschiert ihr in Österreich ein, im Oktober ins Sudetenland. Noch fällt kein Schuss.', dann: 'wien, ruf_partei +1', weiter: 'jag kg stuka tg ll auf', t: `
@ menge | fahne 12 80 s110 | auto 50 88 s110 | frau 12 winkt froh jung | dame 34 winkt froh jung | frau 88 winkt froh jung
> Wien wirft Blumen. Der Flugplatz Aspern ist weiß davon, und die Mechaniker müssen sie aus den Kühlern ziehen. Vor den Konsulaten stehen Schlangen, dreimal um den Block. Dort wirft niemand Blumen.`, weg: `
@ buero nacht +tisch | egon l | offizier ml +brief | du r
> Dreimal seid ihr in ein Land geflogen, und dreimal haben Leute Blumen geworfen. Diesmal liegen auf dem Tisch Karten von Polen, und niemand hat Blumen erwähnt. Es ist Ende August 1939.
offizier: In ein paar Tagen ist Krieg. Bis morgen früh will ich wissen, wo Sie fliegen. Danach entscheide ich das.
{wenn egon.lebt}egon: Sie waren im letzten Krieg dabei, Wieland. Sie wissen, was man überlebt.
> Jäger, Kampfgeschwader, Stukas, Transport, Fernaufklärer. Und eine Sache mit Lastenseglern, über die er nur den Kopf schüttelt.
?? Womit gehst du in diesen Krieg?` },
retter: { n: 'Papiere und Kinder', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin helfer geheim', tuer: 'Verfolgten aus dem Land helfen.', ruf: 'Miss Abbott bringt jüdische Familien nach England. Sie braucht jemanden mit einer Wohnung, guten Nerven und Zeit.', wenn: 'ruf_grund >= 1 | dora.da | jonas.lebt | held != hannes', dann: 'ruf_grund +2, trifft abbott, trifft ruth, trifft emil', weiter: 'tg kur ug auf', erbe: 'ug', zuege: 3, t: `
@ kueche nacht +tisch | du ml +umschlag seite
> Die Schublade in deiner Küche hat einen zweiten Boden. Darin liegen elf Fotos, vier Stempel und eine Liste mit Zugabfahrten. Auf der Straße gehst du jetzt langsamer, damit niemand denkt, du hättest es eilig.`, weg: `
@ bahnhof nacht | abbott l | du mr | wache r fern
> Der letzte Kinderzug steht für den 1. September im Fahrplan. Ende August glaubt keiner mehr, dass er fährt. Miss Abbott muss heute noch ausreisen, sonst sitzt sie als Engländerin im Feindesland fest.
abbott: Es sind noch so viele Namen auf der Liste. Ich nehme sie mit, aber die Menschen kann ich nicht mitnehmen.
{wenn held = hannes}> Dein Einberufungsbefehl liegt auf dem Küchentisch. Du kannst dich noch schnell irgendwohin melden, wo es weniger schlimm ist: Transporte, Aufklärung. Oder zu den Kurierfliegern der Lufthansa, die auch im Krieg nach Schweden fliegen.
{wenn held = hannes}> Oder ein Arzt schreibt dir ein Herz auf, das nicht mehr mitmacht. Dann bleibst du hier, mit der Liste.
{wenn held != hannes}> Du hast sie abgeschrieben. Jetzt liegt sie im zweiten Boden deiner Schublade, und du bist die Adresse, die darauf fehlt.
?? Was wird aus der Liste, wenn Krieg ist?` },
lh39: { n: 'Letzte Linienflüge', zeit: '1938-01..1939-08', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Weiter Linie fliegen.', ruf: 'Solange es noch Linien gibt. Am Schalter nach London stehen Menschen mit einem Koffer und zehn Mark.', dann: 'geld +1', weiter: 'tg kur auf ug', zuege: 3, t: `
@ amt | herr l +koffer traurig | dame ml +koffer | kind 50 +koffer | du r schirm anzug
> Der neue Flughafen ist so groß, dass man darin die Stadt vergisst. Am Schalter nach London stehen die, die gehen müssen, mit einem Koffer pro Person und zehn Mark, mehr ist nicht erlaubt.`, weg: `
@ halle abend | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> Am 25. August 1939 fliegst du zum letzten Mal nach London. Auf dem Rückweg ist die Kabine leer. In Tempelhof streichen sie schon Tarnfarbe auf die Flügel, und der Mann mit dem Eimer fragt dich, ob du kurz aufstehen könntest.
herr: Krieg, noch diese Woche. Die Luftwaffe übernimmt unsere Maschinen mitsamt den Kapitänen. Ein paar behalten wir, für Schweden und Portugal. Wen soll ich aufschreiben?
> Transport oder Fernaufklärung, das wäre die Uniform. Kurier, das wäre weiter der Anzug.
{wenn frei.ug}> Und wenn du morgen beim Arzt ein schwaches Herz hättest, wäre es gar nichts von alldem. In deinem Haus gibt es Leute, die froh wären, wenn du bliebst.
?? Was soll er aufschreiben?` },
ers: { n: 'Erprobung', zeit: '1938-01..1939-08', ort: 'Peenemünde', bei: 'flug geheim erprobung', tuer: 'Zur geheimen Erprobung an die Ostsee.', ruf: 'Raketen und Strahltriebwerke. Man sagt dir, was du fliegen sollst, aber nicht, ob es fliegen kann.', dann: 'motor +1, wissen +2, orden +1', weiter: 'jag ll auf kur', t: `
@ flugplatz | oberst l kinn | arbeiter ml ohr | du r
> Auf dem Prüfstand am Wasser brüllt etwas, das keinen Propeller hat. Die Möwen sind längst weggezogen. Ihr sitzt hinter Beton und schreibt auf, nach wie vielen Sekunden es zerspringt.`, weg: `
@ halle nacht | offizier l | du mr leder barhaupt | flieger r weit
> Am 27. August 1939 ist in Rostock ein Flugzeug ohne Propeller geflogen, sieben Minuten lang, das erste Strahlflugzeug der Welt. Vier Tage später sitzt ihr im Kasino, und keiner redet davon. Alle hören Radio. In Polen soll geschossen worden sein, und jeder am Tisch weiß, wer angefangen hat.
offizier: Die Zukunft ist gestrichen. Berlin sagt, dieser Krieg wird mit dem gewonnen, was wir schon haben. Wir geben Leute ab. Suchen Sie sich etwas aus, bevor ein Schreiber das tut.
> Jäger. Fernaufklärer. Oder die Lastensegler, die auch geheim sind, nur billiger. Die Lufthansa behält ein paar Kurierflieger für das Ausland, da müsstest du nicht einmal die Jacke wechseln.
?? Was fliegst du im Krieg?` },
ex39: { n: 'Exil in London', zeit: '1938-01..1939-08', ort: 'London', bei: 'ausland exil england', tuer: 'Nach London.', ruf: 'Eine Bürgschaft, ein Zimmer, jede Woche zur Polizei. Du bist jetzt der Deutsche, der hier sicher ist.', dann: 'englisch', weiter: 'ata', t: `
@ strasse regen | polizist l tellerhelm +buch | du r
> Du meldest dich jede Woche bei der Polizei. Der Constable buchstabiert „Wieland“ mit zwei L und fragt, ob es bei euch auch so regnet. Im Hyde Park heben sie Gräben aus.`, weg: `
@ strasse regen +tisch | englaender l +zeitung | du mr
> Ende August 1939 verteilen sie Gasmasken, auch an dich. Dein Vermieter stellt Eimer mit Sand ins Treppenhaus. Er entschuldigt sich dafür, als wäre es deinetwegen.
englaender: Wenn es losgeht, holen sie zuerst die Deutschen. Sagen Sie einfach, Sie seien Schweizer.
> Du sagst es nicht. Du meldest dich am ersten Kriegstag selbst, mit Pass und Zahnbürste.` },
ex39p: { n: 'Exil in Paris', zeit: '1938-01..1939-08', ort: 'Paris', bei: 'ausland exil frankreich', tuer: 'In Paris bleiben.', ruf: 'Keine Papiere, aber Freunde. Ein Hotel ohne Aufzug und ein Wirt, der dich „mon Boche“ nennt.', dann: 'franzoesisch', weiter: 'frk ata', t: `
@ treppe | wirt l lacht | du r +koffer
> Hotel ohne Aufzug, sechster Stock. Am 14. Juli singen alle die Marseillaise, und du [held = lene ? liest die Worte mit | kennst nur die Melodie]. Der Wirt nennt dich „mon Boche“, mein Deutscher, und inzwischen meint er es freundlich.`, weg: `
@ salon | wirt l +glas | du mr mantel barhaupt | polizist r fern
> Ende August 1939 trägt der Wirt das Radio in die Küche und macht die Tür zu. Wenn Krieg kommt, werden alle Deutschen eingesperrt, das steht schon in der Zeitung. Es steht nicht dabei, dass du vor denselben Leuten geflohen bist, gegen die sie dann kämpfen.
wirt: Ich habe Sie nicht gesehen, mon Boche. Aber lange kann ich Sie nicht nicht sehen.
> In Calais fährt noch ein Schiff nach England. Miss Abbotts Freunde haben ein Visum für dich. Es gilt bis Sonntag.
?? Fährst du oder bleibst du?` },
lg39: { n: 'Entlassen oder nicht', zeit: '1938-01..1939-08', ort: 'Sachsenhausen', bei: 'haft kz', fall: 'stn = lg | stn = rep', chance: .7, dann: 'nerven +1, akte +1', weiter: 'bew ug tg', erbe: 'ug', t: `
@ lager schnee | wache r fern | du ml
> [kam.rep & !kam.lg ? Als du im Frühjahr 1938 heimlich deine Mutter besuchen willst, haben sie an der Grenze eine Liste. Dein Name steht darauf, richtig geschrieben. Jetzt trägst du in Sachsenhausen Steine. | Ein zweiter Winter in Sachsenhausen. Dein Name steht auf keiner Liste, die nach draußen führt. Ihr klopft die Steine kleiner, die ihr im letzten Jahr getragen habt.]`, weg: `
@ amt +schreibtisch | beamter l +brief | du mr
> Im April 1939, zu Hitlers Geburtstag, haben sie einige gehen lassen, dich auch. Du hast unterschrieben, dass du nichts gesehen hast und dich jeden Montag meldest. Dein Mantel ist dir zu groß geworden.
> Ende August stehst du wie jeden Montag auf dem Revier. Diesmal stempelt der Mann nicht. Er liest.
{wenn frei.bew}beamter: Es gibt Krieg. Leute wie Sie bekommen eine Gelegenheit. Eine Einheit für Vorbestrafte, ganz vorn. Wer da durchhält, bekommt seine Ehre zurück. So steht es hier.
{wenn frei.tg}> Du bist auch noch Flieger, das hat er im Papier übersehen. Beim Transportgeschwader fehlen Piloten für die Ju 52, und dort fragt einer, den du kennst, nicht nach dem Lager.
{wenn frei.ug & held = hannes}> Und es gibt eine Tür in Berlin, an der sie nicht nach dir suchen würden. Du müsstest nur am nächsten Montag wieder hier stehen und lügen.
{wenn held != hannes}beamter: Es gibt Krieg. Arbeiten Sie, seien Sie still, dann vergessen wir Sie vielleicht.
> Du gehst nach Hause und weißt schon auf der Treppe, dass du nicht still sein wirst.
?? Wie überlebst du diesen Krieg?` },
mit: { n: 'Mitgemacht', zeit: '1938-01..1939-08', ort: 'Berlin', bei: 'berlin geldig', tuer: 'Mitmachen und davon haben.', ruf: 'Ein Posten durch die Partei, ein Dienstwagen und eine Wohnung mit fünf Zimmern, deren Besitzer „verreist“ sind.', dann: 'ruf_partei +2, geld +2, schuld +1', weiter: 'jag kg stuka auf', erbe: 'ug', t: `
@ salon | herr l homburg reicht | du r
> Die neue Wohnung hat fünf Zimmer und Stuck. An der Tür sieht man noch den hellen Fleck, wo ein anderes Namensschild war. Der Hausmeister sagt, die Leute seien verreist.`, weg: `
@ salon abend +tisch | dame ml +glas | offizier l lacht +glas | du r
> Ende August 1939 gebt ihr ein Essen in der neuen Wohnung. Jemand hat gehört, dass es in dieser Woche losgeht. Alle sehen dich an, als hättest du es ihnen eingebrockt oder müsstest sie davor bewahren.
{wenn held = hannes}offizier: Ein Mann mit Ihrem Namen kann sich aussuchen, wo er dabei ist! Jäger? Bomber? Stukas? Ich telefoniere morgen früh.
{wenn held = hannes}> Es gäbe auch die Fernaufklärer. Die schießen nicht, sie fotografieren nur. Du denkst an den hellen Fleck an der Wohnungstür.
{wenn held != hannes}offizier: Sie haben es gut. Sie bleiben hier, im Trockenen.
{wenn held != hannes}> Als alle gegangen sind, findest du beim Aufräumen hinter der Heizung ein Kinderheft. Vorn steht ein Name, derselbe wie auf dem hellen Fleck an der Tür. Du liest es ganz. Danach willst du nicht mehr hier wohnen wie vorher.
?? Was machst du jetzt?` },
},
szenen: [
{ id: 'guernica', art: 'fest', zeit: '1937-04-26', bei: 'condk', dann: 'wissen +2', t: `
@ luft rauch | ju52 40 30 s110 g-24 | ju52 72 44 s150 g-24 | rauch 30 100 s90
> Montag, 26. April 1937, halb sieben am Abend. Der Auftrag heißt: Brücke, Straße, Vorort. Vor euch ist schon Rauch. In der Stadt ist Markttag. Die Brücke liegt am Rand, fast unberührt.
{wenn poplar_weiss}> Du siehst den Rauch und zählst Stockwerke. Drei, wie bei der Schule in Poplar. Du weißt, was du siehst.
?? Der Beobachter fragt, ob er auslösen soll. Was sagst du?
? „Ja.“ Die anderen tun es auch. {guernica @Guernica ~egon #bordbuch, schuld +3} -> los
? „Jetzt schon.“ Da sind unter euch noch Felder. {guernica_frueh @Guernica #bordbuch, schuld +1, nerven +2, akte +1} -> feld
:los
@ ruinen brand | frau 36 weit hinten | kind 44 weit hinten
> Die Stadt brennt drei Tage. In der Meldung steht „Bahnhof“. Die Brücke steht noch heute.
-> ende
:feld
@ huegel rauch | explosion 40 80 s70 | ju52 70 26 s100 g-24
> Deine Bomben reißen einen Hang auf. Es ändert nichts, die Stadt brennt trotzdem. Der Beobachter schreibt „Fehlwurf“ und unterstreicht es.
` },
{ id: 'itziar', art: 'fest', zeit: '1937-07..1937-11', bei: 'spanien', wenn: 'guernica | guernica_frueh | stn = rep', rolle: { lehrerin: 'neu: itziar' }, dann: 'trifft lehrerin', t: `
@ lazarett | lehrerin l nah verband traurig | du r
> In einem Lazarett [stn = rep ? in Barcelona, in dem Flüchtlinge aus dem Baskenland liegen, | bei Bilbao] triffst du eine Lehrerin. Itziar Olabarri kommt aus Guernica, der Stadt, die im April unter deutschen Bomben verbrannt ist. An diesem Montag hatte sie einunddreißig Kinder in der Klasse. Wie viele es jetzt sind, sagt sie nicht.
lehrerin: Sie sind Flieger. Dann wissen Sie, wie es von oben aussieht. Sagen Sie es mir.
?? Sie hält deinen Blick fest. Was tust du?
? Es ihr sagen, so genau du kannst. {itziar.bez +1, itziar.weiss = 1, folge itziar_brief 1946..1950}
?> Sie hört zu, bis du fertig bist. „Von unten war es ein Montag“, sagt sie dann. „Es war Markt.“
{wenn stn != rep}? „Ich war nicht dort.“ {itziar.weiss = 0, schuld +1}
?> Sie nickt langsam. „Nein“, sagt sie. „Von euch war niemand dort.“
{wenn stn = rep}? „Ich war nicht dort. Ich fliege gegen die, die es waren.“ {itziar.weiss = 0}
?> „Dann kennen Sie sie“, sagt sie. Du überlegst, wie viele von ihnen dir einmal ein Bier bezahlt haben.
? Aufstehen und gehen. {nerven +1}
?> An der Tür hörst du, wie sie zu zählen anfängt. Sie kommt nicht bis einunddreißig.
` },
{ id: 'erwin36', ort: 'Berlin', art: 'folge', zeit: '1936-07..1937-03', wenn: 'erwin_geholt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube abend | erwin36 l nah | koffer 50 94 s60 | du r pullover barhaupt
> Ein Mann um die dreißig steht vor der Tür, mit einem Pappkoffer. Über dem Arm trägt er eine alte Fliegerjacke. [willi_geholt ? Es ist deine. | Es ist die von Willi, und Willi hatte sie nie bezahlt.]
erwin36: Lemke, Erwin. Bis hundert, wissen Sie noch? Von Willi soll ich Ihnen die Jacke bringen. Da, wo ich hinfahre, ist es warm.
> Er sagt nicht, wohin. In den Zeitungen steht seit dem Sommer jeden Tag etwas über Spanien. Es ist nicht erlaubt, dorthin zu fahren, jedenfalls nicht auf seiner Seite.
{wenn erwin_binde}> Er nimmt die Mütze ab. Im Futter steckt ein Stück roter Stoff, so klein gefaltet, dass es jeder für einen Flicken hält. „Der Hauptmann hat sie gefühlt“, sagt er. „Ich denke jeden Tag darüber nach.“
?? Sein Zug nach Paris geht um zehn, und ihm fehlen vierzig Mark. Was tust du?
? Ihm das Geld geben. {geld -1, ruf_grund +1, akte +1}
?> Er schreibt dir einen Schuldschein. Im Februar kommt eine Karte ohne Absender, mit einer Zeichnung darauf: eine Hand, die bis fünf zählt.
? Ihm die Jacke zurückgeben. „Nachts ist es dort kalt.“ {nerven -1}
?> Er zieht sie an, noch im Treppenhaus. Von hinten sieht er aus wie jemand, der du einmal warst.
? Ihm sagen, dass du davon nichts wissen willst. {schuld +1}
?> „Verstehe“, sagt er und meint es auch so. Er hängt die Jacke an die Klinke. Du findest sie erst am Morgen.
` },
{ id: 'willi_madrid', zeit: '1936-11..1937-12', bei: 'rep', wenn: 'willi.lebt & willi.weg = rot', gew: 2, t: `
@ graben | willi l lacht +gewehr | du r leder
> Willi liegt mit dem Thälmann-Bataillon am Manzanares. Er hat einen Zahn weniger und lacht deshalb mit der Hand vor dem Mund.
willi: Du oben, ich unten. Wie auf dem Rummel.
?? Morgen früh musst du zurück auf den Platz und er in den Graben. Was gibst du ihm?
? [knopf ? Den Messingknopf von 1914. | Einen Knopf von deiner Jacke.] Er soll ihn dir nach dem Krieg wiederbringen. {willi_madrid, willi.bez +2, willi.knopf = 1}
?> Er befestigt ihn mit Draht an seiner Mütze. „Rückgabe nach dem Sieg“, sagt er. Wessen Sieg, sagt er nicht.
? Deine Zigaretten. Und du bleibst bis zum Morgen. {willi_madrid, willi.bez +2}
?> Gegen vier schläft er mitten im Satz ein. Du rauchst die letzte allein und passt auf sein Gewehr auf.
` },
{ id: 'visum', art: 'fest', zeit: '1936-08..1936-12', bei: 'berlin', wenn: 'arm_unten & held.fliegt', t: `
@ treppe | dame l homburg froh | du r
> Dein Antrag auf ein Visum kommt zurück. Kein Grund, nur ein Bleistiftstrich neben deinem Namen. Zwei Tage später steht eine Frau mit Hut im Hausflur. Sie fragt nach einer Straße, und es ist die, in der ihr schon steht. Sie will etwas anderes: Sie hilft Leuten hinaus, die nicht mehr hinausdürfen, und sucht andere, die helfen.
?? Die Tür des Hauswarts steht offen. Was antwortest du ihr?
? „Ich zeige Ihnen den Weg.“ Draußen, wo keiner zuhört. {visum_verweigert #akte, trifft abbott, ruf_grund +2}
?> Im Park sagt sie dir ihren Namen, Abbott, und was sie braucht: Adressen, Geld und Leute, die fliegen können und schweigen. Der Hauswart hat euch beiden nachgesehen.
? „Fragen Sie den Hauswart.“ {visum_verweigert #akte}
?> Sie bedankt sich und geht. Der Hauswart schreibt auf, wie ihr Hut aussah.
` },
{ id: 'november_taxi', art: 'tag', zeit: '1938-11-09', bei: 'berlin', wahl: 'Mit dem Wagen durch die Stadt fahren.', held: 'alle', t: `
@ strasse nacht | glut 78 62 s60 | alte 22 weit mantel | herr 34 weit nachthemd barhaupt | kind 43 weit | auto 74 94 s130
> Glas auf der Fasanenstraße, so viel, dass [held = lene ? der Wagen darauf rutscht | es unter den Reifen singt]. Die Schaufenster der jüdischen Geschäfte sind eingeschlagen, und die Synagoge brennt. Vor einem Hoftor stehen fünf Menschen, einer davon im Schlafanzug.
?? Sie wissen nicht, wohin. Was tust du?
? Anhalten und alle fünf einsteigen lassen. {november_geholfen ~kasulke, gerettet +2, ruf_grund +2, akte +1} -> auf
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
?? Der mit dem Hammer hat dich noch nicht gesehen. Was tust du?
? Die Uniformjacke zuknöpfen und dich neben Jonas stellen. {jonas.bez +3, jonas.schuld +1, akte +2}
?> Der Mann sieht die Uniform, dann dich, dann lässt er den Hammer sinken. „Falsche Adresse“, sagst du. Beim Gehen schreibt einer deinen Namen auf.
? Ihn hinten hinausziehen und zu dir bringen. {jonas.bez +2, versteckt +1, november_geholfen, ruf_grund +1}
?> Ihr geht über den Hof und durch den Kohlenkeller. Bei dir auf dem Sofa merkt er, dass er noch den Verband in der Hand hält.
` },
{ id: 'november_zuhause', art: 'tag', zeit: '1938-11-09', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben und die Vorhänge zuziehen.', t: `
@ treppe nacht | kasulke l nachthemd | herr ml nachthemd barhaupt | du r
> Im Treppenhaus stehen alle im Morgenrock und reden vom Wetter. Frau Kasulke sagt, das gehe zu weit, und schließt schnell die Tür.
?? Du bist wieder in der Wohnung. Von der Straße kommt Rauch. Was tust du?
? Das Fenster öffnen und hinsehen. {november_gesehen, wissen +2, nerven +1}
?> Über den Dächern brennt die Synagoge. Die Feuerwehr steht daneben und gibt acht, dass die anderen Häuser nichts abbekommen.
? [held = lene ? Das Fenster schließen und alle Lampen anmachen. | Das Fenster schließen und das Radio lauter stellen.] {november_gesehen, schuld +1}
?> [held = lene ? Es ist so hell wie am Weihnachtsabend. Am Rand des Vorhangs flackert es trotzdem. | Es kommt Tanzmusik. In den Pausen klirrt es von unten.]
` },
{ id: 'harlow_buergschaft', ort: 'Berlin', art: 'folge', zeit: '1938-11-15..1939-08-20', wenn: 'harlow.lebt & !bei.haft & (dora.da | jonas.lebt | ruth.kennt)', t: `
= brief
@ stube nacht +tisch | du ml +brief kinn
~ I am told you need a signature. I owe you twenty minutes over Bapaume. Give me one name. I can only do one. E. H.
> Harlow bürgt in England für einen Menschen. Ein Name, eine Ausreise. Du hast mehr als einen.
?? Wessen Namen schreibst du ihm?
{wenn dora.da & !dora_draussen}? Dora. {buergschaft ~harlow #brief, dora_draussen, gerettet +1, fort dora, dora.exil = 1} -> weg
{wenn jonas.lebt & jonas.kennt & !jonas_draussen}? Jonas. {buergschaft ~harlow #brief, jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1} -> weg
{wenn ruth.kennt}? Die Kinder Baumann, beide auf einem Namen. {buergschaft ~harlow #brief, kindertransport ~abbott, gerettet +2, fort ruth, fort emil} -> weg
? Deinen eigenen. {buergschaft ~harlow #brief, schuld +2, eigenes_visum}
?> Harlow schickt das Papier nach neun Tagen. Er hat nur eine Zeile dazugeschrieben: „Are you sure?“
-> ende
:weg
@ bahnhof | du r hinten
> Am Bahnhof Friedrichstraße darf man nicht auf den Bahnsteig. Du stehst hinter der Sperre und siehst eine Hand, die eine beschlagene Scheibe freiwischt.
` },
{ id: 'kindertransport', art: 'fest', zeit: '1939-01..1939-08', bei: 'helfer', held: 'alle', wenn: 'ruth.kennt & !kindertransport', t: `
@ bahnhof nacht | ruth ml +koffer | emil 48 angst | du r
> Für Ruth, neun, und Emil, fünf, gibt es zwei Plätze im Zug nach Hoek van Holland. England nimmt jüdische Kinder auf, ohne die Eltern. Auf Emils Papieren fehlt ein Stempel, und den gibt es nur in Hannover. Der Zug geht um 23 Uhr.
?? Ruth fährt nicht ohne ihren Bruder. Was tust du?
{wenn held.fliegt}? Nach Hannover fliegen, bei Nacht, und den Stempel holen. {kindertransport ~abbott, gerettet +2, fort ruth, fort emil, nerven +1, akte +1} -> ja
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
> Jonas will nach Amerika. Er hat einen Bürgen und die Wartenummer 41 832, das heißt zwei oder drei Jahre. [zaehlung_verweigert ? Er sagt, er denke manchmal an ein leeres Formular von 1916, das ein Freund nicht ausgefüllt hat. | [judenzaehlung ? Er sagt, die Liste von 1916 liege sicher noch irgendwo. Sie sei ja sehr sauber geschrieben gewesen. | Er sagt, die Praxis gehe noch, wenn man von hinten hereinkomme.]]
?? So lange kann er nicht warten. Was tust du?
{wenn held.fliegt & geld >= 1}? Ihn als deinen Mechaniker verkleidet nach Kopenhagen fliegen. {jonas_draussen, gerettet +1, fort jonas, jonas.exil = 1, akte +1, jonas.schuld +2}
?> In Kopenhagen zieht er den Overall aus, darunter trägt er seinen besten Anzug. Er winkt erst, als du schon rollst.
? Ihm Geld für ein Schiff geben, das keine Nummer verlangt. {geld -2, jonas.bez +1, jonas_karte}
?> Er zählt es nicht. Er schreibt dir eine Quittung, weil sich das so gehört.
? Ihm sagen, dass es sich bis dahin wieder legt. {jonas_geblieben, schuld +1, jonas.bez -1}
?> „Bestimmt“, sagt er. Denselben Satz hat er heute schon zu elf Patienten gesagt.
` },
{ id: 'prag', ort: 'Prag', zeit: '1939-03-14..1939-03-31', bei: 'lh39 retter', t: `
@ flugplatz schnee | ju52 66 60 s120 boden steht | frau l haelt mantel kopftuch traurig | junge_ ml angst | du r schirm mantel
> Prag im Schnee, die deutschen Truppen sind eben einmarschiert. Auf dem Flugplatz stehen Leute mit Kindern, und in deiner Maschine ist ein Platz frei. Es ist der letzte Flug, für den man nach London keinen deutschen Stempel braucht.
?? Um deine Maschine drängen sich die Leute. Wer bekommt den Platz?
? Ein Junge, den seine Mutter dir hinhält. {prag, gerettet +1, akte +1}
?> Er hat ein Pappschild um den Hals. In London nimmt ihn eine Frau an die Hand, die kein Wort von dem versteht, was er sagt.
? Ein Mann, der jede Summe zahlt. {prag, geld +3}
?> Er sitzt den ganzen Flug über gerade und hält seine Tasche fest. In London gibt er dir noch ein Trinkgeld.
? Niemand. Vorschrift ist Vorschrift. {schuld +1}
?> Der Sitz bleibt leer bis London. Du schnallst den Gurt trotzdem zu, sonst klappert er.
` },
{ id: 'goole_nadel', ort: 'Berlin', art: 'fest', zeit: '1938-04..1939-07', wenn: 'goole_verschwiegen & held = hannes & !bei.fern & !bei.haft', t: `
@ strasse | tiedens38 l nah lacht reicht | du r
> Am Potsdamer Platz ruft jemand deinen Namen. Es ist Tiedens, grau geworden, in der Uniform eines Majors der Luftwaffe. Er zieht dich in die nächste Wirtschaft und bestellt, bevor du etwas sagen kannst.
@ messe abend +tisch | tiedens38 l froh | du r
{wenn flucht_heim}> Vom Koch auf der „Zeemeeuw“ will er reden, der nicht wusste, wo er in jener Nacht gestanden hatte. Dann rückt er näher.
{wenn !flucht_heim}> Vom Schutzmann in Goole will er reden, der euch Tee gekocht hat. Dann rückt er näher.
tiedens38: Und raten Sie, was ich jetzt mache. Karten! Die ganze englische Ostküste. Falls es einmal so weit kommt.
> Er zeichnet mit dem nassen Finger einen Fluss auf den Tisch, der sich zum Meer hin öffnet.
tiedens38 (froh): Die Nadel für Hull habe ich selbst gesteckt. Ich bin ja der Einzige im Haus, der schon dort war.
?? Mehr als zwanzig Jahre lang hast du ihm nicht gesagt, dass es Goole war. Sagst du es ihm jetzt?
? „Es war nie Hull. Es war Goole. Es waren sechzehn Leute, die geschlafen haben.“ {goole_spaet, wissen +1}
?> Er lacht noch einen Augenblick weiter, weil sein Gesicht es später merkt als er. Dann wischt er den Tisch trocken. Wochen danach erfährst du, dass er eine Nadel aus der Karte gezogen hat. Er hat sie nicht weggelegt. Er hat sie ein Stück weiter westlich wieder hineingesteckt.
? Mit ihm anstoßen. {goole_prost, nerven +1}
?> Er zahlt alles. Auf dem Tisch trocknet der Fluss, zuerst an der Mündung.
` },
{ id: 'protokoll', zeit: '1938-06..1939-08', bei: 'erprobung stab', t: `
@ flugplatz | me109 60 66 s120 boden steht | oberst l +buch | offizier ml verschraenkt | du r
> Vorführung für die Führung. Die neue Kanone schießt, das neue Triebwerk läuft, und nichts davon läuft länger als zehn Minuten. Hitler und Göring sind schon weitergegangen und glauben, das alles gebe es bald in Serie. Ein Oberst fragt, ob du etwas anmerken möchtest.
?? Es kommt ins Protokoll. Was sagst du?
? „Es ist nicht fertig.“ {protokoll #protokoll, ruf_partei -1, ruf_truppe +1}
?> Der Oberst schreibt: „Kleinere Nacharbeiten.“ In Berlin rechnen sie schon damit.
? „Beeindruckend, Herr Oberst.“ {protokoll_schoen #protokoll, ruf_partei +1, orden +1}
?> Er strahlt. Hinter euch steht das Triebwerk und tropft.
` },
{ id: 'egon_krise', ort: 'Berlin', art: 'fest', zeit: '1938-08..1938-10', wenn: 'egon.da & egon.bez >= 2', t: `
@ salon | egon l nah +glas | du r
> Egon trinkt den Cognac im Stehen[nl_beinab ? , auf dem einen Bein, das ihm gehört | ]. Es gebe Offiziere, sagt er, die Hitler verhaften wollen, wenn er wegen der Tschechen einen Krieg anfängt. Dann lacht er und sagt, er habe einen Witz erzählt.
?? Es war kein Witz. Was sagst du?
? „Einen guten.“ {egon.bez +1, egon.weiss = 1, wissen +1}
?> Er stellt das Glas ab und nennt dir leise zwei Namen. Sobald der Krieg beginne, sagt er, gehe es los. Der Krieg kommt in diesem Herbst nicht.
? „Ich habe nichts gehört.“ {}
?> „Gut“, sagt er. „Dann habe ich auch nichts gesagt.“ Er trinkt aus, und ihr redet über Pferde.
? Es melden. {egon.bez -5, ruf_partei +2, schuld +2, egon_gemeldet}
?> Der Beamte am Telefon lässt sich den Namen buchstabieren. Drei Tage später weiß Egon, dass ihn jemand gemeldet hat. Er weiß auch, wer.
` },
{ id: 'nina_weg', art: 'still', zeit: '1937-06..1938-12', chance: .4, held: 'alle', wenn: 'nina.lebt & nina.kennt & wahr.nina = nein', dann: 'fort nina' },
{ id: 'kalle_segler', art: 'still', zeit: '1938-01..1938-12', held: 'alle', wenn: 'kalle_gelehrt & kalle.lebt', dann: 'kalle.weg = segler, folge kalle_dach 1940-05-12..1940-06' },
{ id: 'kind_uniform', zeit: '1936-08..1939-08', wenn: 'kind1.lebt & kind1.alter >= 10 & bei.berlin', t: `
@ kueche +tisch | kind1 l verschraenkt | du r
> $kind1 kommt in der Uniform der Hitlerjugend an den Tisch, das Halstuch richtig gebunden. [kind1.mann ? Er | Sie] will wissen, warum bei euch keine Fahne aus dem Fenster hängt. Bei allen anderen hängt eine.
?? Was antwortest du?
? „Dann kaufen wir eben eine.“ {ruf_partei +1, kind1.bez +1, kind1.weg = treu}
?> Am Sonntag hängt sie. $kind1 grüßt sie, beim Weggehen und beim Heimkommen.
? „Weil wir im dritten Stock wohnen.“ {kind1.weg = zweifel}
?> $kind1 denkt darüber nach. Krügers wohnen im vierten, und bei denen hängt eine.
? Du erklärst, was diese Fahne für [jonas.kennt ? Jonas | die Baumanns im Nebenhaus] bedeutet. {kind1.weg = zweifel, kind1.bez +1, kind1.weiss = 1}
?> $kind1 löst langsam das Halstuch und fragt, ob man das in der Schule sagen darf. Nein, sagst du.
` },
{ id: 'kind_segelt', ort: 'Berlin', zeit: '1936-08..1939-08', wenn: 'kind1.alter >= 14 & held.fliegt & !bei.haft & !bei.ausland', t: `
@ huegel | segler 50 36 s140 g-24 | kind1 l zeigt froh | du r
> $kind1 will fliegen. Natürlich. Die Hitlerjugend hat dafür eigene Gruppen, umsonst, mit Uniform. Danach kommt die Luftwaffe.
?? Was sagst du?
? „Dann lernst du es bei mir.“ {kind1.fliegt = 1, kind1.bez +2}
?> Beim ersten Versuch sind es elf Sekunden. $kind1 strahlt. Der Brief von der Hitlerjugend kommt im Herbst trotzdem.
? „Nein. Ich weiß, wozu sie dich brauchen.“ {kind1.bez -1}
?> „Du durftest“, sagt $kind1. Dann geht die Tür zu.
` },
{ id: 'exil_pass', zeit: '1936-08..1939-08', bei: 'exil', held: 'alle', oft: 2, t: `
@ amt +schreibtisch | beamter ml barhaupt | du r muede
> [war.exil_pass >= 2 ? Dieselbe Bank, derselbe Beamte, dieselbe Frage. Er kennt inzwischen die Antwort und fragt trotzdem, das ist sein Beruf. | Auf der Präfektur sitzen vierzig Leute auf zwanzig Stühlen. Der Beamte fragt nach deiner Nationalität und hält den Stift schon über das Feld „keine“. Ohne Papiere darfst du nicht arbeiten und nicht bleiben.]
?? Was tust du?
? Du sagst: „Flieger.“ {ruf_truppe +1}
?> Er schreibt in das eine Feld „keine“ und in das andere „Flieger“. Du darfst acht Tage bleiben.
? Den Stuhl einer Frau mit Kind geben und morgen wiederkommen. {gerettet +1}
?> Das Kind gibt dir dafür einen Bonbon, halb gelutscht. Morgen sitzt ihr wahrscheinlich alle wieder hier.
? Ihm eine Schachtel Zigaretten auf die Akte legen. {geld -1, wissen +1}
?> Er sieht sie nicht an. Nach einer Weile liegt sie nicht mehr da, und auf deinem Papier ist ein Stempel, gültig bis zum Monatsende.
` },
{ id: 'spanien_kasino', art: 'fest', zeit: '1937-01..1937-10', bei: 'condj', t: `
@ messe +glaeser | kellner 30 weit angst | flieger l zeigt barhaupt | du r
> In Vitoria serviert ein Kellner, der bei jedem deutschen Wort zusammenzuckt. Ein junger Oberleutnant zeichnet mit dem Fingernagel vier Flugzeuge auf das Tischtuch, wie die Fingerspitzen einer Hand. So müsse man fliegen, sagt er, nicht zu dritt wie bei Paraden.
?? Es klingt vernünftig, und der Kellner lässt ein Glas fallen. Wen fragst du?
? Den Oberleutnant, ob du morgen in seinem Schwarm mitfliegen kannst. {kunst +1, ruf_truppe +1}
?> „Um sechs“, sagt er. Nach dem Flug weißt du, dass bei allem, was du über Formationen gelernt hast, immer einer zu viel war.
? Den Kellner, warum er bei jedem deutschen Wort zuckt. {wissen +2}
?> Er sagt, er habe eine Schwester in Durango gehabt. Dann hebt er die Scherben auf, eine nach der anderen.
` },
{ id: 'madrid_kinder', art: 'fest', zeit: '1936-11..1937-06', bei: 'rep', t: `
@ ruinen | junge_ l zeigt | kind ml | du r leder
> Kinder sammeln Bombensplitter und tauschen sie wie Glanzbilder. Ein Junge hat einen mit deutscher Schrift und will wissen, was darauf steht. „Rheinmetall“, liest du vor. Das ist die Fabrik, die sie gebaut hat. Er fragt, ob das ein Name ist.
?? Was sagst du dem Jungen?
? „Ja. Ein Familienname.“ {wissen +1}
?> Er sagt ihn zweimal vor sich hin. Dann tauscht er den Splitter gegen zwei andere, ohne Namen.
? Nichts. Du gibst ihm für den Splitter eine Orange. {ruf_truppe +1}
?> Er schält sie sofort, mit den Zähnen. Den Splitter steckst du ein, und er schneidet dir ein Loch in die Tasche.
` },
{ id: 'erbe_38', zeit: '1936-08..1939-08', bei: 'berlin', held: 'erben', t: `
@ amt fahne +schreibtisch | beamter l | du r
> Im Amt fragt man nach der Urkunde des gefallenen Fliegers Wieland. Man wolle eine Straße benennen. Dafür brauche man nur noch den Nachweis, dass alle seine Großeltern „arisch“ waren. Du weißt, dass in seinen Papieren an einer Stelle ein Strich steht.
?? Der Beamte wartet mit dem Stift. Was tust du?
? Danken und sagen, der Name reiche schon für die Familie. {akte +1}
?> Der Beamte legt den Stift hin. Die Straße bekommt den Namen eines anderen Fliegers, mit vollständigen Großeltern.
? Versprechen, dass du den Nachweis bringst, und hoffen, dass der Strich niemandem auffällt. {ruf_partei +1}
?> Zweimal mahnen sie. Dann kommt der nächste Krieg, und niemand benennt mehr Straßen nach den Toten des letzten.
` },
{ id: 'boot_kiel', art: 'folge', zeit: '1936-08-04..1937-06', wenn: 'boote_gewinkt & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube | englaender36 l nah froh | du r barhaupt
> Ein Engländer sucht dich, seit er in Kiel bei den olympischen Regatten zugesehen hat. Er ist braun gebrannt und zieht ein Bein nach. Er hat ein Stück Holz unter dem Arm, in Packpapier gewickelt.
englaender36: Sie sind in Borkum gewesen, im August achtzehn? Ein Zweisitzer, ganz tief? Sie haben nach Süden gezeigt.
> In dem Papier ist ein Bodenbrett. An einem Ende ist es ausgefranst, weil man damit vier Stunden gepaddelt hat. Drei Namen sind hineingeschnitzt.
englaender36: Wir haben gewettet, ob Sie uns herausholen oder umbringen. Ich habe verloren. Zehn Schilling.
?? Er fragt, warum du nicht geschossen hast. Was antwortest du?
? „Sie hatten kein Hemd an.“ {nerven -2, englisch}
?> Er lacht so laut, dass im Nebenzimmer jemand die Tür aufmacht. Das Brett lässt er dir da. Es lehnt jahrelang neben dem Ofen, und keiner verheizt es.
? „Ich weiß es nicht.“ {nerven -1}
?> Er nickt, als wäre das die richtige Antwort gewesen. Dann stellt er dir zehn Schilling auf den Tisch, in vier Türmchen.
` },
] });
})();

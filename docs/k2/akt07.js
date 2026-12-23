(() => {
'use strict';
/* Akt VII: Gleichschritt, 1933–1936. Zeitraffer-Fassung.
   Das Hakenkreuz wird genannt und gezeigt, wo es damals zu sehen war. */
K2.akt({ nr: 7, titel: 'Gleichschritt', zeit: '1933..1936-07', frage: 'Waren Sie Mitglied der NSDAP? Seit wann?',
fakten: {
  parteibuch: 'Du bist in die NSDAP eingetreten.', kein_parteibuch: 'Du hast den Aufnahmeantrag der NSDAP nicht unterschrieben.', arm_oben: 'Du hast 1934 den Arm gehoben.', arm_unten: 'Du hast 1934 als Einziger in der Reihe den Arm nicht gehoben.',
  columbia_gesehen: 'Du hast vom Flugzeug aus in den Hof des Columbia-Hauses gesehen.', august_haft: 'Dein Vater war 1933 in Haft.', august_geholfen: 'Du hast für deinen Vater 1933 bei einem alten Kommandeur vorgesprochen.', lene_gerettet: 'Der alte Arztbrief hat Lene 1934 vor der Zwangssterilisation bewahrt.', lene_operiert: 'Lene wurde 1934 zwangssterilisiert.',
  lene_versteckt: 'Du hast Lene 1934 aus Berlin fortgebracht, bevor der Bescheid kam.', dorf_bezahlt: 'Du hast 1934 für das Foto aus dem Baltikum bezahlt.', dorf_akte: 'Das Foto aus dem Baltikum liegt bei deiner Personalakte.', datum_entdeckt: 'Ein Beamter hat 1935 dein falsches Geburtsdatum entdeckt.', ahnen_sauber: 'Dein Ahnenpass ist vollständig.', ahnen_gefaelscht: 'In deinem Ahnenpass steht ein erfundener Großvater.', ahnen_luecke: 'In deinem Ahnenpass fehlt ein Großvater.',
  koffer: 'Du hast 1933 einen Koffer über die Grenze geflogen, der dir nicht gehörte.', gewarnt34: 'Du hast in der Nacht des 30. Juni 1934 jemanden gewarnt.', goering_tuer: 'Göring weiß, dass du sein Geheimnis kennst.', viktor_haft: 'Viktor wurde nach § 175 verurteilt.', viktor_gewarnt: 'Du hast Viktor 1935 rechtzeitig gewarnt.', p175: 'In deiner Akte steht ein Vermerk nach § 175.',
  nuernberg: 'Deine Ehe heißt seit 1935 „Mischehe“.', scheidung_dora: 'Du hast dich 1935 von Dora scheiden lassen.', schueler_verteidigt: 'Du hast einen Flugschüler starten lassen, der nicht mehr starten durfte.', stauffel_plakat: 'Dein Gesicht hing 1935 in Schulen.', scheune_abgegeben: 'Dein altes Jagdflugzeug hängt in einem Museum der Partei.', scheune_leer: 'Du hast gesagt, die Scheune sei leer.', ausgebuergert: 'Deutschland hat dir 1935 die Staatsbürgerschaft entzogen.',
},
stationen: {
tarn: { n: 'Getarnte Luftwaffe', zeit: '1933-02..1934-12', ort: 'Berlin-Staaken', bei: 'berlin flug soldat geheim', tuer: 'Zur Reklamestaffel, die keine Reklame fliegt.', dann: 'ruf_partei +1, geld +2', weiter: 'gesch stab dfs', zuege: 3, t: `
> Auf dem Rumpf steht Werbung für Bier. Unter dem Rumpf sind Halterungen, für die der Mechaniker keinen Namen hat. Alle tragen Zivil und grüßen wie Leutnants.` },
lh33: { n: 'Lufthansa unter Milch', zeit: '1933-02..1934-12', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Bei der Lufthansa bleiben.', dann: 'geld +2, blind +1', weiter: 'lh35 gesch exil netz', zuege: 3, t: `
> Erhard Milch wechselt ins Ministerium und nimmt die besten Karten mit. Auf dem Seitenleitwerk der Ju 52 klebt jetzt ein roter Streifen mit Hakenkreuz. Du sitzt davor und siehst ihn nicht. Beim Aussteigen siehst du ihn.` },
werk33: { n: 'Rüstungsbetrieb', zeit: '1933-02..1934-12', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Aufträge annehmen. Es gibt plötzlich viele.', dann: 'geld +3, ruf_partei +1', weiter: 'werk35 stab netz exil', erbe: 'werk35 netz exil', zuege: 3, t: `
> Der Auftrag kommt in einem Umschlag ohne Absender. Zweihundert Rümpfe, Zweck: Schulflug. [held = hannes ? Du kannst rechnen, wie viele Schüler das wären. | Die Näherei macht drei Schichten, und du teilst sie ein.] Am Tor hängt eine neue Fahne.` },
rlm: { n: 'Luftfahrtministerium', zeit: '1933-04..1934-12', ort: 'Berlin', bei: 'berlin geheim stab', tuer: 'Ins neue Luftfahrtministerium.', wenn: 'ruf_partei >= 1 | siege >= 5 | goering.merkt = 2 | ruf_presse >= 4', dann: 'wissen +2, ruf_partei +1, geld +2', weiter: 'stab werk35 netz', zuege: 3, t: `
> Lange Flure, junge Männer, und jede zweite Tür hat noch kein Schild. Im Vorzimmer erkennt dich einer vom Plakat, oder von früher, oder er tut nur so.` },
still: { n: 'Der stille Weg', zeit: '1933-02..1934-12', ort: 'Berlin', bei: 'berlin zivil', tuer: 'Sich heraushalten.', weiter: 'lh35 exil dfs netz', erbe: 'netz exil', zuege: 3, t: `
> Du grüßt so, dass es nach einem Gruß aussieht. Du liest die Zeitung von hinten. [taxi ? Als Fahrer hörst du genug. | Im Treppenhaus wird es leiser, wenn jemand die Tür unten öffnet.]` },
wid: { n: 'Untergrund', zeit: '1933-02..1934-12', ort: 'Berlin-Wedding', bei: 'berlin links geheim', tuer: 'Flugblätter, Kuriere, falsche Namen.', wenn: 'ruf_grund >= 1 | held != hannes', dann: 'ruf_grund +2, akte +2', weiter: 'netz lager exil', erbe: 'netz lager exil', zuege: 3, t: `
> Fünf Leute kennen fünf Leute. Du kennst nur Decknamen und einen Briefkasten in der Pankstraße. [held.fliegt ? Aus der Luft lässt sich etwas abwerfen, das kein Gewicht hat. | Das Papier riecht nach Spiritus, und du riechst danach auch.]` },
haft: { n: 'Columbia-Haus', zeit: '1933-03..1934-12', ort: 'Berlin-Tempelhof', bei: 'berlin haft', fall: 'akte >= 1 | ruf_grund >= 2', chance: .4, dann: 'akte +2, nerven +3, columbia_gesehen', weiter: 'lager exil lh35', erbe: 'lager exil', t: `
> Von deiner Zelle hörst du die Flugzeuge starten. Der Flughafen liegt gegenüber. Du erkennst die Motoren und sagst dir ihre Namen vor, bis die Tür wieder aufgeht.` },
gesch: { n: 'Geschwader', zeit: '1935-03..1936-07', ort: 'Döberitz', bei: 'flug soldat', tuer: 'Ins neue Geschwader, jetzt ohne Tarnung.', dann: 'ruf_truppe +1, ruf_partei +1', weiter: 'condj condk heim test', t: `
> Im März 1935 wird die Luftwaffe öffentlich. Aus den Bierfliegern werden über Nacht Offiziere. Die Jungen wollen von dir hören, wie Richthofen war, und warten auf nur eine Antwort.` },
lh35: { n: 'Flugkapitän', zeit: '1935-01..1936-07', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Linie fliegen, Berlin–London–Berlin.', dann: 'geld +1', weiter: 'lbr heim test', t: `
> Berlin, Amsterdam, London. Manche Fahrgäste kaufen nur die einfache Strecke. Sie sehen bis zur Grenze nicht aus dem Fenster und danach sehr lange.` },
stab: { n: 'Stab', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'In den Stab. Ein Schreibtisch, eine Karte von Europa.', dann: 'wissen +2, egon.bez +1', weiter: 'condk heim', t: `
> Auf dem Tisch liegen Studien über Städte, die ihr nicht besitzt. Jemand hat mit Lineal berechnet, wie breit eine Straße sein muss, damit Feuer nicht hinüberspringt.` },
dfs: { n: 'Lastensegler', zeit: '1935-01..1936-07', ort: 'Darmstadt', bei: 'flug segeln geheim', tuer: 'Zum Segelflug-Institut nach Darmstadt.', wenn: 'segel >= 1 | kunst >= 2 | stn = tarn', dann: 'segel +1, wissen +1', weiter: 'heim test', t: `
> Ein Segelflugzeug für zehn Mann, breit wie ein Möbelwagen. Es soll dort landen, wo niemand etwas hört. Du sagst, es fliege wie eine Kiste. Sie schreiben auf: fliegt.` },
werk35: { n: 'Werkleiter', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Das Werk leiten.', dann: 'geld +2, wissen +1', weiter: 'heim test', erbe: 'heim', t: `
> Neunhundert Arbeiter, Betriebsappell um sieben. In der Kantine sitzt immer einer allein, und du weißt, warum die anderen sich nicht dazusetzen.` },
exil: { n: 'Exil', zeit: '1935-01..1936-07', ort: 'Prag', bei: 'ausland exil', tuer: 'Gehen, solange man noch gehen kann.', wenn: 'akte >= 2 | ruf_grund >= 2 | dora.da & ehe = dora | viktor.bez >= 4 | held = dora | stn = still', dann: 'geld -2', weiter: 'rep fremd', erbe: 'fremd', t: `
> Zwei Koffer, ein Zimmer zum Hof, ein Wörterbuch. Im Café sitzen dreißig Leute, die alle bald zurückkehren. Nach einem halben Jahr sagt das keiner mehr.` },
lager: { n: 'Lager', zeit: '1935-01..1936-07', ort: 'Lichtenburg', bei: 'haft', fall: 'akte >= 3', chance: .35, dann: 'nerven +3, akte +1, wissen +2', weiter: 'lg rep', erbe: 'lg fremd', t: `
> Schutzhaft heißt es, ohne Datum am Ende. Ihr tragt Steine von links nach rechts. Ein Pfarrer, ein Setzer, ein Mann, der über die falsche Sache gelacht hat.` },
netz: { n: 'Netzwerk', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'Leuten helfen, die Papiere brauchen.', wenn: 'arm_unten | ruf_grund >= 1 | lene_gerettet | lene_versteckt | koffer | jonas.bez >= 2 | dora.bez >= 3 | held != hannes', dann: 'ruf_grund +2, trifft abbott', weiter: 'lbr heim rep', erbe: 'heim fremd', t: `
> Niemand nennt es so. Eine Quäkerin, ein Drucker, ein Beamter, der Stempel verlegt. Man trifft sich zum Tee. Die Listen lernt ihr auswendig und esst danach den Zettel.` },
},
szenen: [
{ id: 'fackeln', art: 'fest', zeit: '1933-01-30..1933-02-05', bei: 'berlin', t: `
> Landeanflug auf Tempelhof, oder nur der Blick aus dem Fenster: Unten zieht ein Lichtband durch das Brandenburger Tor. Von oben sieht es schön aus. Man hört nichts.
? Hinuntergehen und zusehen. {wissen +1}
? Mit dem Vater vor dem Radio sitzen. {august.bez +1}
? Schlafen, der Flug geht früh. {nerven -1}
` },
{ id: 'parteibuch', art: 'fest', zeit: '1933-04..1933-04-30', wenn: '!bei.haft & !bei.links', t: `
= formular
> Ab ersten Mai nehmen sie niemanden mehr auf. Der Kollege hat das Formular schon ausgefüllt, mit deinem Namen, in schöner Schrift. Unten ist eine Linie.
? Unterschreiben. {parteibuch #parteibuch, ruf_partei +2, geld +1} -> ja
? Den Stift hinlegen. {kein_parteibuch, ruf_partei -1, akte +1} -> nein
? Sagen, du habest dein Soldbuch vergessen. {kein_parteibuch} -> spaeter
:ja
> Es ist nur Papier. Der Kollege pustet die Tinte trocken und nennt dich zum ersten Mal beim Vornamen.
-> ende
:nein
> Er nimmt das Formular wieder an sich. Er zerreißt es nicht. Er legt es in eine Mappe.
-> ende
:spaeter
> „Dann morgen“, sagt er. Morgen bist du in Königsberg und übermorgen ist die Liste geschlossen.
` },
{ id: 'august_haft', ort: 'Berlin', art: 'fest', zeit: '1933-03..1933-06', held: 'alle', wenn: 'august.lebt', t: `
> Sie haben den Vater aus der Werkstatt geholt. Er sitzt im Columbia-Haus, neben dem Flughafen. Die Mutter hat ihm ein Hemd gebracht und ein anderes zurückbekommen.
{wenn goering.merkt = 2 | siege >= 10 | egon.da}? Bei einem alten Kommandeur vorsprechen. {august_haft, august_geholfen ~egon, ruf_partei +1, egon.schuld -1} -> raus
? Jeden Tag am Tor stehen und nach ihm fragen. {august_haft, akte +1, august.bez +2} -> tor
? Warten. Er ist Sozialdemokrat, das legt sich. {august_haft, august.bez -2, schuld +1} -> wart
:raus
> Er kommt nach neun Tagen. Er will wissen, was du dafür unterschrieben hast. Er isst mit der linken Hand.
-> ende
:tor
> Nach sechs Wochen lassen sie ihn gehen. Er hat dich jeden Tag gehört, sagt er. Das ist nicht möglich, die Fenster gehen zum Hof.
-> ende
:wart
> Er kommt im August. Er legt sein Werkzeug neu zurecht, alles auf die andere Seite, und fragt nicht, wo du warst.
` },
{ id: 'columbia', ort: 'Berlin-Tempelhof', zeit: '1933-06..1934-12', bei: 'lh33 tarn', gew: 1, t: `
> Beim Anflug liegt das Columbia-Haus unter der linken Fläche. Wer sich vorbeugt, sieht in den Hof. Dein Kopilot stellt die Trimmung ein, sehr lange.
? Hinuntersehen. {columbia_gesehen, wissen +2, nerven +1}
? Auf die Instrumente sehen. {}
` },
{ id: 'koffer', zeit: '1933-04..1935-12', bei: 'lh33 lh35', gew: 1, t: `
> Ein Zahnarzt mit Frau und zwei Söhnen fliegt nach Zürich, nur Handgepäck. Unter Sitz 4 steht danach ein Koffer, der auf keiner Liste ist. Der Zöllner fragt dich.
? „Der gehört mir.“ {koffer, ruf_grund +2, akte +1, gerettet +1}
? „Den muss jemand vergessen haben.“ {schuld +1}
` },
{ id: 'dorf_erpressung', ort: 'Berlin', art: 'folge', zeit: '1934', rolle: { mann: 'dietz' }, t: `
> Dietz trägt jetzt Schwarz und hat zugenommen. Er legt ein Foto auf den Tisch. Du stehst links [dorf.jahre >= 14 ? , fünfzehn Jahre jünger |].
mann: Schöner Himmel, damals. Das gehört doch in ein Album. Oder in eine Akte.
? Zahlen. {dorf_bezahlt ~dietz, geld -2, schulden +1}
? „Dann häng es auf. Du stehst auch darauf.“ {dorf_akte ~dietz #foto, dietz.bez +1}
? Ihm einen Posten im Werk versprechen. {dorf_bezahlt ~dietz, dietz.schuld +1, ruf_partei +1, schuld +1}
` },
{ id: 'lene_formular', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'alle', wenn: 'held != lene & lene.lebt', t: `
= formular
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Das Gesetz meint erbliche. Lene liest das Blatt, liest dann dein Gesicht und setzt sich.
{wenn arztbrief}? Den Arztbrief aus der Blechdose holen. {lene_gerettet #arztbrief, lene.bez +2} -> brief
? Lene in derselben Nacht aufs Land bringen. {lene_versteckt ~willi, lene.bez +2, akte +1, ruf_grund +1} -> land
? Auf das Gericht vertrauen. {lene_operiert, lene.bez -1, schuld +2} -> gericht
:brief
> „Nach Krankheit, vorher gesund.“ Der Richter liest es zweimal und sieht enttäuscht aus. Der Umschlag ist dreiundzwanzig Jahre alt und hat einen Ölfleck.
-> ende
:land
> Eine Tante in Mecklenburg, die keine Fragen stellt. Lene winkt nicht. Sie macht das Zeichen für „danke“ und dann das für „Idiot“.
-> ende
:gericht
> Es dauert elf Minuten. Vier Wochen später kommt sie aus der Klinik. Sie spricht mit niemandem, auch nicht mit den Händen.
` },
{ id: 'lene_selbst', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'erben', wenn: 'held = lene', t: `
= formular
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Sie schreiben es dir auf, in großen Buchstaben, als wärst du ein Kind.
{wenn arztbrief}? Den Arztbrief aus der Blechdose holen. {lene_gerettet #arztbrief}
? In derselben Nacht aufs Land fahren. {lene_versteckt ~willi, akte +1, ruf_grund +1}
? Hingehen. {lene_operiert, nerven +3}
` },
{ id: 'arm', ort: 'Berlin', art: 'fest', zeit: '1934-05..1934-09', wenn: '!bei.haft', t: `
> Eine Halle, viertausend Leute, das Lied. Alle Arme gehen hoch, wie Halme bei Wind. Deine Nachbarn sehen nach vorn und aus den Augenwinkeln zu dir.
? Den Arm heben. {arm_oben, ruf_partei +1}
? Den Arm unten lassen. {arm_unten ~otto #vermerk, akte +1, ruf_partei -2, ruf_grund +1} -> unten
? Husten, sich bücken, die Schuhe binden. {}
-> ende
:unten
> Niemand sagt etwas. Beim Hinausgehen berührt dich eine alte Frau kurz am Ärmel. Ein Mann schreibt etwas auf seine Zigarettenschachtel.
` },
{ id: 'juni30', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wenn: 'willi.lebt & willi.weg = braun', wahl: 'Willi warnen. Er ist bei der SA, und sie räumen auf.', t: `
> Du weißt es seit Mittag aus dem Funkraum. Willi wohnt in Treptow, vierte Etage. Vor dem Haus steht noch kein Wagen.
? Hinaufgehen. {gewarnt34 ~willi, willi.schuld +2, willi.bez +3, akte +1}
? Zweimal hupen und weiterfahren. {gewarnt34, willi.bez +1}
` },
{ id: 'juni30b', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wahl: 'An den See fahren. Es ist der heißeste Tag des Jahres.', t: `
> Am Abend heißt es im Radio, der Führer habe durchgegriffen. Am Nebentisch atmet jemand auf und bestellt eine Runde.
? Mittrinken. {}
? Zahlen und gehen. {wissen +1}
` },
{ id: 'goering_augen', zeit: '1933-06..1935', bei: 'rlm tarn stab', wenn: 'morphium_sucht | morphium_erst', gew: 1, t: `
> Empfang im Ministerium. Göring lacht sehr laut, schwitzt und hat Pupillen wie Stecknadeln. Du kennst das. Er sieht, dass du es kennst.
? Ihm einen Arzt nennen, der schweigt. {goering_tuer, goering.merkt = 2, ruf_partei +1}
? Wegsehen. {}
? Es Egon erzählen. {goering_tuer, egon.bez +1, akte +1}
` },
{ id: 'ariernachweis', ort: 'Berlin', art: 'folge', zeit: '1935..1936-07', t: `
= formular
> Für den Ariernachweis braucht das Amt Urkunden bis zu den Großeltern. Der Beamte legt dein Soldbuch neben das Kirchenbuch. 1896. 1898. Er sieht auf. In der Zeile „Großvater mütterlicherseits“ steht ein Strich.
? „Der Junge wollte unbedingt fliegen.“ {datum_entdeckt #akte, ahnen_luecke #ahnenpass, akte +1} -> ehrlich
? Einen Gutsherrn erfinden. {datum_entdeckt #akte, ahnen_gefaelscht ~mathilde #ahnenpass} -> luege
{wenn siege >= 5 | parteibuch}? Ihm deinen Orden und die Mitgliedsnummer zeigen. {datum_entdeckt #akte, ahnen_sauber #ahnenpass, ruf_partei +1} -> glanz
:ehrlich
> Er lächelt, zum ersten Mal. Dann zeigt er auf den Strich. „Das andere müssen wir klären.“
-> ende
:luege
> Es klingt überraschend echt. Er schreibt es hinein und sagt, die Unterlagen könne man nachreichen. Bis dahin liegt das Blatt oben.
-> ende
:glanz
> Er steht auf, während er stempelt.
` },
{ id: 'scheune_reliquie', ort: 'Berlin', art: 'folge', zeit: '1935-03..1936-06', wenn: 'willi.lebt & scheune', t: `
> Ein Herr vom Museum hat gehört, es gebe noch eine echte Fokker. Er will sie in einer Halle aufhängen, mit Beleuchtung. Er hat eine Urkunde und einen Fotografen dabei.
? Sie hergeben. {scheune_abgegeben #urkunde, ruf_partei +2, ruf_presse +2}
? „Die Scheune ist leer. Ratten.“ {scheune_leer ~willi, akte +1}
` },
{ id: 'viktor_p175', ort: 'Berlin', art: 'fest', zeit: '1935-09..1936-05', wenn: 'viktor.da & viktor.bez >= 1', t: `
> Seit September ist der § 175 verschärft, ein Blick genügt. Im Café in der Motzstraße hängt ein anderes Schild. Maaß' Abteilung hat Viktors Adressbuch, und auf Seite 11 steht eine Nummer, die deine ist.
? Viktor in der Nacht zum Zug bringen. {viktor_gewarnt ~viktor, viktor.bez +2, viktor.schuld +2, fort viktor, akte +1} -> zug
? Selbst nichts tun und hoffen. {viktor_haft, viktor.bez -2, p175 #adressbuch, schuld +2, akte +1, fort viktor} -> nichts
? Aussagen, er sei nur ein Kamerad gewesen. {viktor_haft, viktor.bez -1, schuld +1, fort viktor} -> aussage
:zug
> Kopenhagen, einfache Fahrt. Er lässt alles im Atelier außer einem Bild, und das gibt er dir. [liebe_viktor ? Es zeigt einen Rücken und Licht. | Es zeigt einen Schlüssel.]
-> ende
:nichts
> Achtzehn Monate Gefängnis, danach Lager. In der Zeitung stehen nur die Anfangsbuchstaben.
-> ende
:aussage
> Man dankt dir für die klare Auskunft. Viktor sitzt auf der anderen Seite des Saals und hört aufmerksam zu.
` },
{ id: 'nuernberg', ort: 'Berlin', art: 'fest', zeit: '1935-09-16..1935-11', wenn: 'ehe = dora & dora.da', t: `
> Nürnberg hat ein Gesetz beschlossen. Eure Ehe heißt jetzt Mischehe. Der Vorgesetzte rät dir unter vier Augen und sehr freundlich zu einer sauberen Lösung.
dora: Du musst mir nichts versprechen. Du musst es nur wissen, bevor du heimkommst.
? Verheiratet bleiben. {nuernberg #familienbuch, dora.bez +2, akte +1, ruf_partei -2}
? Euch scheiden lassen, „nur auf dem Papier“. {scheidung_dora #urteil, ehe = keine, dora.bez -3, schuld +2, ruf_partei +1}
` },
{ id: 'dora_beruf', ort: 'Berlin', zeit: '1933-04..1934', wenn: 'dora.da', t: `
> Dora darf nicht mehr schreiben. Schriftleitergesetz. Sie sitzt an der Schreibmaschine und tippt den Wetterbericht ab, jeden Tag, damit die Finger es nicht verlernen.
? Ihre Texte unter deinem Namen abgeben. {dora.bez +2, ruf_presse +1, wissen +1}
? Ihr zur Ausreise raten. {dora.bez +1}
` },
{ id: 'jonas_schild', art: 'fest', zeit: '1933-04-01..1933-04-10', bei: 'berlin', wenn: 'jonas.lebt & jonas.kennt', t: `
> Vor Jonas' Praxis stehen zwei Männer mit einem Schild. Er hat sich das Eiserne Kreuz angesteckt und steht im weißen Kittel daneben.
? Hineingehen und dir den Rachen ansehen lassen. {jonas.bez +2, akte +1}
? Auf der anderen Straßenseite grüßen. {jonas.bez -1}
? Abends anrufen. {}
` },
{ id: 'startverbot', zeit: '1933-06..1936-07', bei: 'dfs still gesch', wenn: 'segel >= 1', t: `
> Ein Schüler steht am Start und ist nicht mehr auf der Liste. Seine Großmutter, sagt der Neue vom Verband. Der Junge hat schon die Haube auf.
? Ihn starten lassen. {schueler_verteidigt, akte +1, ruf_grund +1} -> flug
? Ihm die Haube abnehmen. {schuld +1}
-> ende
:flug
> Er bleibt fünf Stunden oben. Alle stehen unten und sehen hinauf, auch der Neue.
` },
{ id: 'plakat', ort: 'Berlin', art: 'fest', zeit: '1935-03..1936-07', wenn: 'siege >= 5', t: `
> Die alte Siegesliste hängt jetzt in den Schulen, frisch gedruckt. Dein Name steht darauf, daneben ein Gesicht, das dir ähnlich sieht, nur ohne die Müdigkeit.
? In die Schulen gehen und erzählen, was sie hören wollen. {stauffel_plakat, ruf_presse +2, ruf_partei +2}
? Erzählen, wie es war. {stauffel_plakat, akte +1, ruf_truppe +1} -> wahr
-> ende
:wahr
> Ein Junge fragt, ob es wehtut, wenn man brennt. Der Lehrer bedankt sich und öffnet das Fenster.
` },
{ id: 'kommunist_otto', art: 'still', zeit: '1933-03..1934', chance: .3, wenn: 'otto.lebt & wahr.otto = kommunisten', dann: 'fort otto' },
{ id: 'ausbuergerung', art: 'fest', zeit: '1935-03..1936-07', bei: 'exil', held: 'alle', t: `
= zeitung
> Im Reichsanzeiger steht eine Liste, alphabetisch, mit Geburtsort. Dreizehn Zeilen vor dem Ende: Wieland. Von heute an bist du von nirgendwo.
? Die Seite ausschneiden und einrahmen. {ausgebuergert #zeitung, ruf_grund +1}
? Nachsehen, wer noch darauf steht. {ausgebuergert #zeitung, wissen +1}
` },
{ id: 'appell', zeit: '1934-06..1943-06', bei: 'haft', wenn: '!bei.england & !bei.osten & !bei.frankreich', held: 'alle', oft: 2, t: `
> [war.appell >= 2 ? Heute zählen sie viermal, weil einer fehlt. Er fehlt nicht. Er liegt. | Sie zählen euch zweimal am Tag, als könntet ihr mehr werden.]
? Den Nebenmann stützen, damit er steht, solange gezählt wird. {ruf_truppe +1, nerven +1}
? Geradeaus sehen. {nerven +1}
? Leise einen Motor nachmachen, bis jemand lächelt. {nerven -1, ruf_grund +1}
` },
{ id: 'erbe_33', zeit: '1933-03..1936-07', held: 'erben', t: `
> Im Treppenhaus wird gesammelt, für Winter, für Volk, für irgendetwas. Der Mann mit der Büchse sagt, der Hannes Wieland, der hätte das verstanden.
? Einen Groschen geben. {ruf_partei +1}
? „Der Hannes Wieland hat Ihnen einmal Geld geliehen.“ {ruf_grund +1, akte +1}
` },
] });
})();

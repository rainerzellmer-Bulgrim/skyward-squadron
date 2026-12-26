(() => {
'use strict';
/* Akt VII: Gleichschritt, 1933–1936. Zeitraffer-Fassung.
   Das Hakenkreuz wird genannt und gezeigt, wo es damals zu sehen war. */
K2.akt({ nr: 7, titel: 'Gleichschritt', zeit: '1933..1936-07', frage: 'Waren Sie Mitglied der NSDAP? Seit wann?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1934-06-30': ['Hitlers eigene Schlägertruppe, die SA, ist ihm zu mächtig geworden. Seit dem Morgen werden ihre Führer verhaftet und erschossen. In Berlin ist es heiß, und die Leute packen die Badesachen ein.', 'Was tust du an diesem Samstag?'],
},
fakten: {
  rosa_fort: 'Die Ärztin Rosa Hirsch ist 1933 nach Haifa gegangen, und du hast sie zum Zug gebracht.', rosa_blieb: 'Die Ärztin Rosa Hirsch ist 1933 in Berlin geblieben.', himmel_foto: 'In der Bibel deiner Mutter liegt ein Foto vom Himmel, auf dem HUNGER steht.',
  pahl_schwester: 'In einem Göttinger Kino hat dich die Schwester von Leutnant Pahl gefragt, wie ihr Bruder starb.', pahl_kino: 'Leutnant Pahl hatte nach dem Krieg ein Kino in Göttingen und starb dort jeden Abend um acht.',
  akte_gelesen: 'Du hast deine eigene Akte gelesen, weil ein Beamter für fünf Minuten Wasser holen ging.',
  parteibuch: 'Du bist in die NSDAP eingetreten.', kein_parteibuch: 'Du hast den Aufnahmeantrag der NSDAP nicht unterschrieben.', arm_oben: 'Du hast 1934 den Arm gehoben.', arm_unten: 'Du hast 1934 als Einziger in der Reihe den Arm nicht gehoben.',
  columbia_gesehen: 'Du hast vom Flugzeug aus in den Hof des Columbia-Hauses gesehen.', august_haft: 'Dein Vater war 1933 in Haft.', august_geholfen: 'Du hast für deinen Vater 1933 bei einem alten Kommandeur vorgesprochen.', lene_gerettet: 'Der alte Arztbrief hat Lene 1934 vor der Zwangssterilisation bewahrt.', lene_operiert: 'Lene wurde 1934 zwangssterilisiert.',
  lene_versteckt: 'Du hast Lene 1934 aus Berlin fortgebracht, bevor der Bescheid kam.', dorf_bezahlt: 'Du hast 1934 für das Foto aus dem Baltikum bezahlt.', dorf_akte: 'Das Foto aus dem Baltikum liegt bei deiner Personalakte.', datum_entdeckt: 'Ein Beamter hat 1935 dein falsches Geburtsdatum entdeckt.', ahnen_sauber: 'Dein Ahnenpass ist vollständig.', ahnen_gefaelscht: 'In deinem Ahnenpass steht ein erfundener Großvater.', ahnen_luecke: 'In deinem Ahnenpass fehlt ein Großvater.',
  koffer: 'Du hast 1933 einen Koffer über die Grenze geflogen, der dir nicht gehörte.', gewarnt34: 'Du hast in der Nacht des 30. Juni 1934 jemanden gewarnt.', goering_tuer: 'Göring weiß, dass du sein Geheimnis kennst.', viktor_haft: 'Viktor wurde nach § 175 verurteilt.', viktor_gewarnt: 'Du hast Viktor 1935 rechtzeitig gewarnt.', p175: 'In deiner Akte steht ein Vermerk nach § 175.',
  nuernberg: 'Deine Ehe heißt seit 1935 „Mischehe“.', scheidung_dora: 'Du hast dich 1935 von Dora scheiden lassen.', schueler_verteidigt: 'Du hast einen Flugschüler starten lassen, der nicht mehr starten durfte.', stauffel_plakat: 'Dein Gesicht hing 1935 in Schulen.', scheune_abgegeben: 'Dein altes Jagdflugzeug hängt in einem Museum der Partei.', scheune_leer: 'Du hast gesagt, die Scheune sei leer.', ausgebuergert: 'Deutschland hat dir 1935 die Staatsbürgerschaft entzogen.',
},
stationen: {
tarn: { n: 'Getarnte Luftwaffe', zeit: '1933-01-29..1934-12', ort: 'Berlin-Staaken', bei: 'berlin flug soldat geheim', tuer: 'Zu der Staffel, die Reklame fliegt.', ruf: 'Bierwerbung auf dem Rumpf, Halterungen für Bomben darunter. Deutschland baut heimlich eine Luftwaffe auf.', dann: 'ruf_partei +1, geld +2', weiter: 'gesch stab dfs', zuege: 3, t: `
@ flugplatz | doppel 62 66 s120 boden steht | meister l kinn | flieger ml anzug barhaupt salut | du r
> Auf dem Rumpf steht Werbung für Bier. Unter dem Rumpf sind Halterungen, für die der Mechaniker keinen Namen hat. Dort passen Bomben hinein. Alle tragen Zivil und grüßen wie Leutnants.`, weg: `
@ halle | offizier l anzug barhaupt +brief | du mr leder barhaupt | doppel 74 64 s110 boden steht
> Zu Weihnachten 1934 kratzt ihr die Bierwerbung vom Rumpf. Bald soll jeder wissen dürfen, was ihr seid. In einem Schrank hängen Uniformen in eurer Größe, sogar die Orden sind schon angenäht.
offizier: Im Frühjahr sind wir die Luftwaffe, ganz offiziell. Sie bekommen eine Staffel im neuen Geschwader. Oder einen Schreibtisch im Stab, wenn Sie lieber wissen wollen, wozu.
> Ein drittes Papier kommt aus Darmstadt. Dort bauen sie ein Segelflugzeug für zehn Mann und verraten nicht, wo es landen soll.
?? Welche Uniform nimmst du aus dem Schrank?` },
lh33: { n: 'Lufthansa unter Milch', zeit: '1933-01-29..1934-12', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Weiter Linie fliegen, für die Lufthansa.', ruf: 'Derselbe Platz, dieselben Strecken. Nur auf dem Leitwerk klebt jetzt ein Hakenkreuz.', dann: 'geld +2, blind +1', weiter: 'lh35 gesch exil netz', zuege: 3, t: `
@ flugplatz | ju52 58 64 s170 boden steht g-150 | du l nah
> Erhard Milch wechselt ins Ministerium und nimmt die besten Karten mit. Auf dem Seitenleitwerk der Ju 52 klebt jetzt ein roter Streifen mit Hakenkreuz. Im Flug sitzt du davor und siehst ihn nicht. Beim Aussteigen siehst du ihn.`, weg: `
@ flugplatz | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> Ein Funker fehlt seit dem Sommer, ein Buchhalter seit dem Herbst. Der eine war Jude, der andere hat einen Witz erzählt. In der Kantine fragt keiner. An deinem Haken hängt ein Zettel, du sollst zum Betriebsleiter.
herr: London, dreimal die Woche. Unsere beste Strecke. Dafür brauchen wir Leute, auf die wir uns verlassen können.
> Er legt noch etwas daneben, ohne es zu erklären. Die Luftwaffe sucht Offiziere. Wer unterschreibt, wird Hauptmann.
{wenn frei.netz}> Auf dem Vorfeld hat dich gestern eine Frau gefragt, ob in deiner Maschine nach London noch ein Umschlag Platz hätte. Es gehe um Pässe. Sie hat dir angesehen, dass du nicht sofort Nein sagst.
{wenn frei.exil}> Und manchmal denkst du in London daran, einfach nicht mehr einzusteigen. Zu Hause packst du den Koffer jedes Mal ein bisschen voller.
?? Fliegst du für sie weiter?` },
werk33: { n: 'Rüstungsbetrieb', zeit: '1933-01-29..1934-12', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'In die Flugzeugfabrik, die jetzt Aufträge hat.', ruf: 'Der Staat bestellt, ohne zu sagen, wofür. Es gibt gutes Geld und drei Schichten.', dann: 'geld +3, ruf_partei +1', weiter: 'werk35 stab netz exil', erbe: 'werk35 netz exil', zuege: 3, t: `
@ fabrik | fahne 82 72 s90 | arbeiter l | du ml +brief
> Der Auftrag kommt in einem Umschlag ohne Absender. Zweihundert Rümpfe, Zweck: Schulflug. [held = hannes ? Du kannst rechnen, wie viele Schüler das wären. | Die Näherei macht drei Schichten, und du teilst sie ein.] Am Tor hängt eine neue Fahne.`, weg: `
@ fabrik | tiedge l froh +brief | du mr | arbeiter r weit
> Vor zwei Jahren wart ihr hundert, jetzt seid ihr sechshundert. Die „Schulflugzeuge“ haben Bombenschächte. Im Dezember 1934 lädt Tiedge die Belegschaft zu Würstchen ein und nimmt dich beiseite.
tiedge: [held = hannes ? Einer muss das Werk leiten, wenn wir nächstes Jahr nicht mehr so tun müssen als ob. Ich denke an Sie. | Ich brauche jemanden, der den Laden zusammenhält, wenn wir nächstes Jahr nicht mehr so tun müssen als ob. Ich denke an Sie.]
{wenn frei.stab & held = hannes}> Der Herr vom Ministerium hat auch an dich gedacht. Im Stab planen sie, was mit den Flugzeugen geschehen soll.
{wenn frei.netz}> Beim Hinausgehen hält dich einer aus der Schlosserei fest. Seine Schwiegereltern brauchen Papiere, um aus dem Land zu kommen. Er hat gehört, du könntest schweigen.
{wenn frei.exil}> Und du selbst? An der Grenze nach Prag kontrollieren sie noch nicht so genau. Der Zug fährt um 22 Uhr 10. Du hast nachgesehen, nur so.
?? Was wird aus dir in diesem Betrieb?` },
rlm: { n: 'Luftfahrtministerium', zeit: '1933-04..1934-12', ort: 'Berlin', bei: 'berlin geheim stab', tuer: 'In das neue Luftfahrtministerium.', ruf: 'Göring baut ein Ministerium für Flugzeuge, die es nicht geben darf. Du bekommst ein Zimmer und Einblick.', wenn: 'ruf_partei >= 1 | siege >= 5 | goering.merkt = 2 | ruf_presse >= 4', dann: 'wissen +2, ruf_partei +1, geld +2', weiter: 'stab werk35 netz', zuege: 3, t: `
@ treppe | oberst l froh | du r
> Lange Flure, junge Männer, und jede zweite Tür hat noch kein Schild. Im Vorzimmer erkennt dich einer vom Plakat, oder von früher, oder er tut nur so.`, weg: `
@ buero +schreibtisch | egon l | offizier ml +brief | du r anzug barhaupt
> Zwei Jahre lang hast du Papiere mit dem Stempel „Geheim“ gelesen. Du weißt jetzt, wie viele Bomber es geben wird und dass niemand in diesem Haus fragt, warum so viele. Im Dezember wird umverteilt.
offizier: Der Stab zieht um. Die planen, wohin das alles fliegt. Oder Sie übernehmen eines der Werke. Da sehen Sie wenigstens, was Sie angerichtet haben.
{wenn frei.netz}> Auf deinem Tisch liegt noch eine andere Akte, versehentlich. Es ist eine Liste mit Namen und Adressen, von Leuten, die abgeholt werden sollen. Du liest sie zweimal. Du hast ein gutes Gedächtnis.
?? Was machst du mit dem, was du weißt?` },
still: { n: 'Der stille Weg', zeit: '1933-01-29..1934-12', ort: 'Berlin', bei: 'berlin zivil', tuer: 'Sich aus allem heraushalten.', ruf: 'Keine Partei, keine Uniform, keine Meinung im Treppenhaus. Du hoffst, dass es vorbeigeht.', weiter: 'lh35 exil dfs netz', erbe: 'netz exil', zuege: 3, t: `
@ treppe | kasulke l seite | du r +zeitung
> Du grüßt so, dass es nach einem Gruß aussieht. Du liest die Zeitung von hinten. [taxi ? Als Fahrer erfährst du genug. | Im Treppenhaus wird es leiser, wenn jemand die Tür unten öffnet.]`, weg: `
@ treppe abend | kasulke l | du mr | pimpf r weit
> Es ist nicht vorbeigegangen. Du hast zwei Jahre nichts gesagt, und jetzt fällt genau das auf. Im Treppenhaus hängt eine Liste, wer zum Fest geflaggt hat. Hinter deinem Namen ist ein Strich.
kasulke: Man fragt schon nach Ihnen. Ich sage immer, Sie sind eben ein stiller Mensch.
{wenn frei.lh35 & held = hannes}> Die Lufthansa sucht wieder Piloten für die Strecke nach London. Zwei Nächte in der Woche wärst du nicht hier.
{wenn frei.dfs & held = hannes}> In Darmstadt sucht ein Institut jemanden, der sich mit Segelflugzeugen auskennt. Reine Forschung, schreiben sie. Drei Wörter weiter steht „geheim“.
{wenn frei.netz}> Und im dritten Stock wohnt eine Familie, die Besuch von einer Engländerin mit flachen Schuhen bekommt. Die Engländerin hat gestern auch bei dir geklopft. Sie sucht Leute, die stille Menschen sind.
{wenn frei.exil}> Oder du gehst. Nach Prag braucht man noch kein Visum. Nur einen Koffer und den Mut, ihn über den Hof zu tragen.
?? Kannst du weiter still sein?` },
wid: { n: 'Untergrund', zeit: '1933-01-29..1934-12', ort: 'Berlin-Wedding', bei: 'berlin links geheim', tuer: 'In den Untergrund gehen.', ruf: 'Flugblätter gegen Hitler drucken und verteilen. Falsche Namen, wechselnde Wohnungen. Darauf steht Gefängnis.', wenn: 'ruf_grund >= 1 | held != hannes', dann: 'ruf_grund +2, akte +2', weiter: 'netz lager exil', erbe: 'netz lager exil', zuege: 3, t: `
@ keller | arbeiter ml +brief | frau mr | du r
> Fünf Leute kennen fünf Leute. Du kennst nur Decknamen und einen Briefkasten in der Pankstraße. [held.fliegt ? Flugblätter wiegen nichts, und aus der Luft fallen sie weit. | Das Papier riecht nach Spiritus, und du riechst danach auch.]`, weg: `
@ keller nacht | arbeiter l | du mr | haeftling r fern
> Von den fünf, die du kanntest, sitzen drei. Einer hat geredet, das kann man ihm nicht vorwerfen, du hast seine Hände gesehen. Der Briefkasten in der Pankstraße ist übermalt.
arbeiter: So geht es nicht weiter. Flugblätter retten keinen. Es gibt Leute, die beschaffen Pässe und bringen Menschen über die Grenze. Eine Engländerin ist dabei. Das ist still, aber es hilft.
{wenn frei.exil}arbeiter: Oder du gehst selbst. Dein Name steht auf einer Liste, seit Montag. Der Zug nach Prag fährt abends.
?? Bleibst du in Berlin?` },
haft: { n: 'Columbia-Haus', zeit: '1933-07..1934-12', ort: 'Berlin-Tempelhof', bei: 'haft', fall: 'akte >= 1 | ruf_grund >= 2', chance: .4, dann: 'akte +2, nerven +3, columbia_gesehen', weiter: 'lager exil lh35', erbe: 'lager exil', t: `
@ treppe nacht | kriminaler l | kriminaler ml | du r
> Sie kommen um fünf Uhr früh, zu zweit, und klingeln wie der Milchmann. [ruf_grund >= 2 ? Jemand hat eine Adresse verraten, unter der man dich gesehen hat. | Jemand hat gemeldet, was du gesagt hast.] Du darfst dir die Schuhe binden. Sie sagen nicht, wohin es geht, aber die Fahrt ist kurz.
@ zelle | du m sitzt
> Das Columbia-Haus ist ein Gefängnis der SS, gegenüber vom Flughafen. [held = lene ? Durch das Gitter siehst du die Flugzeuge starten. Du zählst sie, bis die Tür wieder aufgeht. | Von deiner Zelle hörst du die Flugzeuge starten. Du erkennst die Motoren und sagst dir ihre Namen vor, bis die Tür wieder aufgeht.]`, weg: `
@ zelle +gitter | beamter l +brief | du mr
> Im Dezember rufen sie deinen Namen, und du gehst eine Treppe hinunter statt hinauf. Unten liegt dein Mantel. Ein Beamter schiebt dir ein Papier hin.
beamter: Sie unterschreiben, dass Sie gut behandelt worden sind. Und dass Sie wissen, was beim nächsten Mal passiert.
> Draußen schneit es. Du kannst jetzt gehen, aber es ist nicht mehr dieselbe Stadt. In jedem Schaufenster siehst du nach, ob jemand hinter dir geht.
{wenn frei.lh35 & held = hannes}> Ein alter Kollege hat für dich gebürgt. Bei der Lufthansa würdest du wieder fliegen dürfen, nach London, unter Aufsicht.
{wenn frei.exil}> Und um 22 Uhr 10 fährt ein Zug nach Prag. Du hast noch einen gültigen Pass. Sie haben vergessen, ihn dir abzunehmen.
?? Was machst du mit der Freiheit?` },
gesch: { n: 'Geschwader', zeit: '1935-03..1936-07', ort: 'Döberitz', bei: 'flug soldat', tuer: 'Offizier in der neuen Luftwaffe werden.', ruf: 'Die Tarnung ist vorbei. Du führst eine Staffel junger Leute, die von dir hören wollen, wie Krieg ist.', dann: 'ruf_truppe +1, ruf_partei +1', weiter: 'condj condk heim test', t: `
@ flugplatz | doppel 66 66 s110 boden steht | flieger l froh luftwaffe schiff | flieger ml froh luftwaffe schiff | du r
> Im März 1935 wird die Luftwaffe öffentlich. Aus den Bierfliegern werden über Nacht Offiziere. Die Jungen wollen von dir hören, wie Richthofen war, und warten auf nur eine Antwort.`, weg: `
@ buero | egon l +brief | du mr barhaupt
> In Spanien putscht ein General gegen seine eigene Republik, und in Berlin werden die Fahnen für die Olympischen Spiele gebügelt. Egon von Rathen schließt die Tür, bevor er sich setzt.
egon: Der General heißt Franco und hat um Flugzeuge gebeten. Wir schicken auch Leute, die sie fliegen. Offiziell sind es Touristen. Man kommt mit einer Sonderzulage zurück und mit Erfahrung.
> Es gibt Plätze bei den Jägern und bei den Bombern. Wer nicht will, muss es heute sagen. Danach weiß er zu viel.
{wenn frei.test}egon: In Rechlin suchen sie auch noch Testpiloten. Das ist gefährlicher als Spanien, aber man schläft im eigenen Bett.
?? Gehst du als „Tourist“ nach Spanien?` },
lh35: { n: 'Flugkapitän', zeit: '1935-01..1936-07', ort: 'Berlin-Tempelhof', bei: 'berlin flug zivil lufthansa', tuer: 'Nach London fliegen, für die Lufthansa.', ruf: 'Berlin, Amsterdam, London. An Bord sitzen Geschäftsleute und Menschen, die nicht zurückkommen werden.', dann: 'geld +1', weiter: 'lbr heim test', t: `
@ kabine | herr l seite traurig | dame ml seite traurig | du r schirm anzug
> Berlin, Amsterdam, London. Manche Fahrgäste kaufen nur die Hinfahrt. Sie sehen bis zur Grenze nicht aus dem Fenster und danach sehr lange.`, weg: `
@ buero abend | herr l +brief | du mr leder barhaupt | ju52 74 62 s130 boden steht
> In Spanien haben Generäle geputscht. Drei Tage später nimmt die Lufthansa zwanzig Ju 52 aus dem Fahrplan, ohne zu sagen, warum. Dich ruft man nach Feierabend.
herr: Eine Frachtstrecke. Marokko nach Spanien und zurück. Zivile Papiere, doppeltes Geld. Mehr erfahren Sie dort.
> Du kannst Nein sagen. Dann fliegst du von Berlin aus weiter, was übrig bleibt.
{wenn frei.test}> Oder du gehst zur Erprobungsstelle nach Rechlin. Dort suchen sie Leute, die einen Motor verstehen, bevor er ausfällt.
?? Fliegst du nach Marokko?` },
stab: { n: 'Stab', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin stab geheim', tuer: 'An einen Schreibtisch im Stab.', ruf: 'Dort planen sie, wohin die neue Luftwaffe fliegen soll. Du siehst die Karten, bevor es Befehle sind.', dann: 'wissen +2, egon.bez +1', weiter: 'condk heim', t: `
@ buero nacht +schreibtisch | oberst l zeigt | tafel 58 62 s90 | du r
> Auf dem Tisch liegen Studien über Städte, die ihr nicht besitzt. Jemand hat mit Lineal berechnet, wie breit eine Straße sein muss, damit Feuer nicht hinüberspringt.`, weg: `
@ buero nacht +schreibtisch | egon l | oberst ml +brief | du r
> Seit zwei Jahren rechnest du aus, wie viele Bomben eine Stadt braucht. In Spanien ist jetzt Bürgerkrieg, und ein General namens Franco hat um Hilfe gebeten. Der Oberst sieht aus wie jemand, der Geburtstag hat.
oberst: Endlich können wir nachprüfen, was wir rechnen! Wir schicken eine Kampfgruppe. Sie fliegen mit, Wieland, und schreiben mir auf, was unten ankommt.
egon: Oder er bleibt hier. Jemand muss ja das Telefon hüten.
> Er sagt es leichthin. Aber er sieht dich dabei an, als wäre das der bessere Rat.
?? Willst du sehen, was unten ankommt?` },
dfs: { n: 'Lastensegler', zeit: '1935-01..1936-07', ort: 'Darmstadt', bei: 'flug segeln geheim', tuer: 'An das Segelflug-Institut in Darmstadt.', ruf: 'Reine Forschung, heißt es. Sie bauen ein Segelflugzeug, das zehn Mann lautlos hinter eine Front bringt.', wenn: 'segel >= 1 | kunst >= 2 | stn = tarn', dann: 'segel +1, wissen +1', weiter: 'heim test', t: `
@ flugplatz | segler 60 62 s170 boden steht | oberst l +buch | du r
> Ein Segelflugzeug für zehn Mann, breit wie ein Möbelwagen. Es soll dort landen, wo niemand etwas hört. Du sagst, es fliege wie eine Kiste. Sie schreiben auf: fliegt.`, weg: `
@ halle | gleiter 62 66 s150 boden steht | offizier l +buch | du mr leder barhaupt
> Der große Segler ist fertig. Beim Vorführen sitzen zehn Mann mit Gewehren darin, wo du Messgeräte erwartet hattest. Er landet vor den Generälen, so still, dass einer noch spricht.
offizier: Ab heute ist hier alles geheim, auch Ihr Name. Bleiben Sie, kommen Sie nicht mehr heraus. Gehen Sie, dann jetzt.
> Du gehst. In Berlin gibt es Arbeit bei den Fliegerschulen, nichts Großes.
{wenn frei.test}> Und in Rechlin suchen sie Testpiloten, für alles, was einen Motor hat. Sie haben schon angerufen. Woher sie die Nummer haben, sagen sie nicht.
?? Wo fliegst du weiter?` },
werk35: { n: 'Werkleiter', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin firma geldig', tuer: 'Das Flugzeugwerk leiten.', ruf: 'Neunhundert Arbeiter, ein Dienstwagen und Bomber am Fließband. Jeder in Berlin kennt jetzt deine Unterschrift.', dann: 'geld +2, wissen +1', weiter: 'heim test', erbe: 'heim', t: `
@ fabrik +tisch | arbeiter l weit sitzt | du r nah
> Neunhundert Arbeiter, Betriebsappell um sieben. In der Kantine sitzt immer einer allein, und du weißt, warum die anderen sich nicht dazusetzen.`, weg: `
@ fabrik abend | tiedge l ernst | du mr | arbeiter r weit
> In Spanien ist Bürgerkrieg, und am nächsten Tag verlangt das Ministerium zwanzig Flugzeuge, sofort, ohne Hoheitszeichen. Du sollst unterschreiben, dass sie verschrottet wurden.
tiedge: Fragen Sie nicht. Und wenn Sie fragen müssen, dann bitte nicht hier.
> Am Abend räumst du deinen Schreibtisch auf, gründlicher als sonst. Es gibt in Berlin noch Arbeit, bei der man nur für das unterschreibt, was man gesehen hat. Schlecht bezahlt, aber es gibt sie.
{wenn frei.test}> Oder du fliegst die Maschinen wieder selbst. Rechlin sucht Testpiloten. Dann wüsstest du wenigstens, was sie können, bevor sie jemand auf eine Stadt loslässt.
?? Bist du noch der Richtige an diesem Schreibtisch?` },
exil: { n: 'Exil', zeit: '1935-01..1936-07', ort: 'Prag', bei: 'ausland exil', tuer: 'Aus Deutschland fortgehen.', ruf: 'Mit zwei Koffern über die Grenze nach Prag. Zurück geht es nur, wenn sich in Deutschland alles ändert.', wenn: 'akte >= 2 | ruf_grund >= 2 | dora.da & ehe = dora | viktor.bez >= 4 | held = dora | stn = still', dann: 'geld -2', weiter: 'rep fremd', erbe: 'fremd', t: `
@ stube regen | koffer 40 92 s120 | koffer 54 94 s100 | du l traurig
> Zwei Koffer, ein Zimmer zum Hof, ein Wörterbuch. Im Café sitzen dreißig Leute, die alle bald zurückkehren. Nach einem halben Jahr sagt das keiner mehr.`, weg: `
@ salon regen +tisch | herr l +zeitung | du mr | dame r weit
> Im Café reden sie nur noch von Spanien. Dort haben Generäle gegen die Republik geputscht, und aus Berlin bekommen sie Flugzeuge. Zwei am Nachbartisch zahlen und gehen packen.
{wenn frei.rep}herr: Die Republik nimmt jeden, der fliegen kann. Da unten kann man zum ersten Mal auf sie schießen, statt vor ihnen wegzulaufen. Und in Paris geben sie Ihnen die Papiere dafür.
> Prag ist klein geworden. Die deutsche Gesandtschaft lässt fotografieren, wer im Café sitzt, und dein Visum läuft im August ab. Alle, die es sich leisten können, fahren weiter nach Paris.
?? Wohin von hier?` },
lager: { n: 'Lager', zeit: '1935-01..1936-07', ort: 'Lichtenburg', bei: 'haft kz', fall: 'akte >= 3', chance: .35, dann: 'nerven +3, akte +1, wissen +2', weiter: 'lg rep', erbe: 'lg fremd', t: `
@ treppe nacht | kriminaler l | kriminaler ml | du r
{wenn kam.haft}> Statt der Entlassung kommt ein Lastwagen. Vierzehn Leute auf der Pritsche, keiner sagt etwas. In Prettin steht ein altes Schloss, die Lichtenburg, und an der Einfahrt nehmen sie dir den Namen ab und geben dir eine Nummer.
{wenn !kam.haft}> Sie holen dich vor dem Briefkasten ab, bei dem du seit Wochen kein gutes Gefühl hattest. Zwei Verhöre, eine Unterschrift, dann ein Lastwagen. In Prettin steht ein altes Schloss, die Lichtenburg, und an der Einfahrt geben sie dir eine Nummer.
@ lager | du ml
> Schutzhaft heißt es, ohne Datum am Ende. Ihr tragt Steine von links nach rechts. Neben dir gehen ein Pfarrer, ein Schriftsetzer und ein Mann, der über die falsche Sache gelacht hat.`, weg: `
@ lager regen | haeftling l nah | du mr | wache r fern
> Vor den Olympischen Spielen lassen sie einige frei, weil Besuch aus dem Ausland kommt. Man gibt dir deinen Mantel und eine Fahrkarte. Der Schriftsetzer drückt dir beim Abschied etwas in die Hand, einen Zettel, so klein wie ein Fingernagel.
{wenn frei.rep}haeftling: In Spanien schießen sie auf Faschisten. Die Adresse ist in Paris. Lern sie auswendig und iss sie auf.
{wenn !frei.rep}haeftling: Die Adresse ist in Paris. Lern sie auswendig und iss sie auf.
> In Berlin musst du dich jeden Tag bei der Polizei melden. Am dritten Tag gehst du nicht mehr hin.` },
netz: { n: 'Netzwerk', zeit: '1935-01..1936-07', ort: 'Berlin', bei: 'berlin geheim helfer', tuer: 'Menschen helfen, die fortmüssen.', ruf: 'Ein paar Leute besorgen Pässe, Stempel und Fahrkarten für Verfolgte. Jemand hat deinen Namen genannt.', wenn: 'arm_unten | ruf_grund >= 1 | lene_gerettet | lene_versteckt | koffer | jonas.bez >= 2 | dora.bez >= 3 | held != hannes', dann: 'ruf_grund +2, trifft abbott', weiter: 'lbr heim rep', erbe: 'heim fremd', t: `
@ stube +glaeser | abbott l | herr ml barhaupt | du r
> Niemand nennt es so. Eine Quäkerin, ein Drucker, ein Beamter, der Stempel verlegt. Man trifft sich zum Tee. Die Listen lernt ihr auswendig und esst danach den Zettel.`, weg: `
@ kueche abend +tisch | abbott l | du mr | herr r weit
> Berlin putzt sich für die Olympischen Spiele heraus, und in deiner Küche sitzt Miss Abbott vor einer kalten Tasse Tee. Zwei aus eurer Gruppe sind verhaftet. Sie hat alle Listen im Kopf und streicht sie dort durch.
abbott: Wir müssen eine Weile still sein. Niemand trifft niemanden. Sie sollten etwas ganz Gewöhnliches tun.
{wenn frei.lbr & held = hannes}> Gewöhnlich wäre zum Beispiel ein Auftrag der Lufthansa: Fracht von Marokko nach Spanien, wo seit einer Woche Bürgerkrieg ist. Wer dort fliegt, steht in Berlin auf keiner Liste.
{wenn frei.rep & held = hannes}> Nicht gewöhnlich wäre, was der Drucker vorhat. Er will nach Spanien, auf die Seite der Republik. Die suchen Flieger.
{wenn frei.fremd}abbott: Oder Sie gehen selbst. Ich habe noch einen Pass, er sieht Ihnen beinahe ähnlich. Der Zug nach Paris fährt am Donnerstag.
?? Was tust du, bis es wieder sicher ist?` },
},
szenen: [
{ id: 'fackeln', art: 'fest', zeit: '1933-01-30..1933-01-30', bei: 'berlin', t: `
@ strasse nacht | menge 40 88 s90 vorn | menge 66 92 s110 vorn | rauch 60 70 s60 | sa 86 weit
> [bei.flug ? Beim Landeanflug auf Tempelhof siehst du es zuerst | Aus dem Dachfenster siehst du es zuerst]: Ein Lichtband zieht durch das Brandenburger Tor. Es sind Fackeln, Hitler ist Kanzler. Von weitem sieht es schön aus. Man hört nichts.
?? Morgen steht es in allen Zeitungen. Was tust du heute Abend?
? Hingehen und am Straßenrand zusehen. {wissen +1}
?> Aus der Nähe riecht es nach Pech. Neben dir hebt ein Vater seinen Jungen auf die Schultern, damit er sich später daran erinnert.
{wenn august.lebt}? Mit dem Vater vor dem Radio sitzen. {august.bez +1}
?> Er sagt den ganzen Abend nichts. Als sie zu singen anfangen, dreht er am Knopf, bis es knackt.
? [bei.flug ? Schlafen, der Flug geht früh. | Das Fenster schließen und schlafen gehen.] {nerven -1}
?> Am Morgen klebt schwarzes Pech auf der Straße. Es geht schwer ab.
` },
{ id: 'parteibuch', art: 'fest', zeit: '1933-04..1933-04-30', wenn: '!bei.fern & !bei.links', t: `
= formular
@ buero +schreibtisch | herr l froh reicht barhaupt | du r
> Ab dem ersten Mai nimmt die NSDAP niemanden mehr auf. Der Kollege hat das Formular schon ausgefüllt, mit deinem Namen, in schöner Schrift. Unten ist eine Linie.
?? Ein Parteibuch hilft beim Fliegen, das weiß jeder. Unterschreibst du?
? Ja. {parteibuch #parteibuch, ruf_partei +2, geld +1} -> ja
? Nein. Du legst den Stift hin. {kein_parteibuch, ruf_partei -1, akte +1} -> nein
? „Ich habe mein Soldbuch vergessen.“ Das ist eine Ausrede. {kein_parteibuch} -> spaeter
:ja
> Es ist nur Papier. Der Kollege pustet die Tinte trocken und nennt dich zum ersten Mal beim Vornamen.
-> ende
:nein
> Er nimmt das Formular wieder an sich. Er zerreißt es nicht. Er legt es in eine Mappe.
-> ende
:spaeter
herr: Dann morgen.
> Morgen bist du in Königsberg und übermorgen ist die Liste geschlossen.
` },
{ id: 'rosa33', ort: 'Berlin', art: 'folge', zeit: '1933-04-24..1933-09', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ treppe | rosa29 l nah ernst +koffer | sa mr weit | du r mantel
> Wiesenstraße, dritter Stock. Du bist auf der Treppe, weil Erna Lemke dir geschrieben hat. Das Schild „Dr. med. R. Hirsch, alle Kassen“ hängt noch, aber jemand hat die letzten zwei Wörter überklebt. Seit dem 22. April dürfen jüdische Ärzte nicht mehr für die Krankenkassen arbeiten. Im Wedding hat niemand Geld für einen Arzt ohne Kasse.
{wenn licht_laken}> Auf dem Bescheid steht noch etwas: „betätigte sich im Mai 1929 für die Kommune“. Sie hat damals ein Laken durch einen Scheinwerfer getragen, und einer hat ihren Namen aufgeschrieben. Die Liste hat die Regierung überlebt, die sie angelegt hat.
{wenn licht_tisch}> „Von dem Küchentisch damals weiß keiner“, sagt sie. „Das hilft mir nicht. Für das, was sie mir vorwerfen, musste ich nichts tun.“
rosa29: Eine Kollegin in Haifa schreibt, sie brauchen dort Chirurgen. Eine in Prag schreibt, sie brauchen keine. Ich habe elf Frauen, die im Sommer niederkommen. Was meinen Sie?
?? Sie meint die Frage ernst. Unten vor dem Haus steht ein SA-Mann und liest die Türschilder. Was rätst du ihr?
? „Haifa. Ich bringe Sie zum Zug.“ {rosa_fort, geld -1, ruf_grund +1, folge rosa46 1946-05..1947-06}
?> Am Anhalter Bahnhof stehen neun von den elf Frauen, die meisten sehr rund. Sie gibt jeder einen Zettel mit einer Adresse. Dir gibt sie ihre weiße Binde. „Falls Sie wieder einmal wo durchmüssen.“
? „Bis zum Herbst ist der Spuk vorbei.“ {rosa_blieb, folge rosa46 1946-05..1947-06}
?> Sie nickt langsam, wie bei einem Kranken, der sagt, es gehe ihm schon besser. Dann schließt sie die Tür auf und ruft die Nächste herein.
? „Ich weiß es nicht.“ {rosa_blieb, nerven +1, folge rosa46 1946-05..1947-06}
?> „Danke“, sagt sie. „Alle anderen wussten es.“ Sie bringt in diesem Sommer alle elf Kinder zur Welt. Für neun bekommt sie Kartoffeln.
` },
{ id: 'himmel33', ort: 'Berlin', art: 'folge', zeit: '1933-03..1933-08', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ treppe | sa l nah | sa ml weit | du r hemd barhaupt
{wenn schrift_hunger}-> hunger
> Zwei Männer in Braun stehen vor der Tür. Du brauchst einen Moment, bis du merkst, dass sie sich freuen.
sa: Sie sind das! Der vom Tempelhofer Feld! Sie haben ihn an den Himmel geschrieben, als es noch etwas gekostet hat!
> Zum Erntedank soll er wieder dort stehen, größer. Sie haben eine Urkunde dabei. Auf der Treppe über euch bleibt jemand stehen und geht dann sehr leise weiter.
?? Sie halten dir die Urkunde hin und warten auf ein Datum. Was sagst du?
? Die Urkunde nehmen und sagen, du hättest es an der Lunge. Vom Rauch. {ruf_partei +1, schuld +1, luegen +1}
?> Sie wünschen gute Besserung. Von da an grüßt dich das halbe Haus freundlicher und die andere Hälfte gar nicht mehr.
? „Ich habe es für das Dreifache geschrieben. Für nichts anderes.“ {ruf_partei -1, nerven +1}
?> Der Jüngere lacht, weil er es für einen Witz hält. Der Ältere rollt die Urkunde wieder zusammen.
-> ende
:hunger
> Zwei Männer in Braun stehen vor der Tür. Einer hat ein Zeitungsfoto in der Hand. Darauf ist der Himmel über Tempelhof und das Wort HUNGER.
sa: Schöne Handschrift. Wir haben fast ein Jahr gesucht. Ihr Kunde von damals sitzt jetzt im Rathaus.
{dann akte +1, verwundet +1}
> Es dauert nicht lange. Sie sind nicht einmal wütend. Danach fegt Frau Kasulke von gegenüber das Glas auf, ohne ein Wort zu sagen, und bringt dir ein Stück Fleisch für das Auge. Es ist Sonntag, sie hat nur das eine.
?? Der Ältere hat das Foto auf der Treppe verloren. Was machst du damit?
? Verbrennen. {nerven +1}
?> Es brennt grün, wegen der Druckfarbe. Das Wort bleibt am längsten stehen.
? Aufheben. {himmel_foto #zeitung, ruf_grund +1}
?> Du legst es in die Bibel. Dort sieht nie jemand nach, sagt deine Mutter immer.
` },
{ id: 'kessler34', ort: 'Berlin', art: 'folge', zeit: '1934-01..1935-12', wenn: 'held = hannes & hannes.lebt & !bei.haft & !bei.fern & !bei.ausland', t: `
@ amt | kessler34 l nah +buch | du r mantel barhaupt
> Eine Vorladung ohne Grund. Hinter dem Schreibtisch sitzt der junge Mann, der im April 1932 neben dir im Flugzeug saß. Er trägt jetzt Schwarz und hat ein Vorzimmer.
kessler34: Kessler. Sie erinnern sich? Ich habe damals gesagt, wir haben Zeit.
{wenn motorschaden}> Er schlägt eine Mappe auf. Darin liegt ein Gutachten über zwei Ölhähne, eine Karte mit einem Kartoffelacker und deine Unterschrift von 1932, vergrößert.
{wenn wahl_ertappt}> Er schlägt eine Mappe auf. Darin liegt eine einzige Seite, eng beschrieben, mit Datum und Uhrzeit. Er hat sie damals im Flugzeug angefangen.
{wenn !motorschaden & !wahl_ertappt}> Er schlägt eine Mappe auf. Darin liegt ein Foto deines Flugzeugs in einer Hecke bei Lüneburg. Er fragt sich seit zwei Jahren, sagt er, wie viel Wind das eigentlich war.
kessler34: Es ist ein Glücksfall, dass ihm nichts passiert ist. Für Deutschland und für Sie. Ich könnte das weitergeben. Oder ich könnte hier unten eine Ablage haben, in der es liegen bleibt. Das kommt darauf an, was für ein Mensch Sie heute sind.
?? Er schiebt dir ein leeres Blatt hin. Er will wissen, wer von den alten Fliegern so redet wie du. Was schreibst du?
? Deinen eigenen Namen. Sonst nichts. {akte +1, ruf_grund +1, nerven +2}
?> Er liest ihn und lächelt zum ersten Mal. „Das ist wenigstens leserlich“, sagt er und legt das Blatt in die Mappe. Die Mappe bleibt auf dem Tisch. Du weißt bis zuletzt nicht, in welche Ablage sie kommt.
? Drei Namen von Leuten, die schon tot sind. {luegen +1, nerven +1, wissen +1}
?> Er wird es merken, aber es dauert. In Behörden dauert es immer am längsten, bis jemand merkt, dass einer tot ist.
? Zwei Namen von Leuten, die leben. {schuld +3, akte -1, ruf_grund -2}
?> Er bedankt sich und bringt dich selbst zur Tür. Einen der beiden siehst du im Sommer auf der anderen Straßenseite. Er grüßt dich. Er weiß es nicht.
` },
{ id: 'august_haft', ort: 'Berlin', art: 'fest', zeit: '1933-07..1933-09', held: 'alle', wenn: 'august.lebt', t: `
@ stube nacht | mathilde l traurig haelt | lene ml traurig | du r
> Sie haben den Vater aus der Werkstatt geholt. Er sitzt im Columbia-Haus, dem Gefängnis der Gestapo neben dem Flughafen. Die Mutter hat ihm ein sauberes Hemd gebracht und das alte zurückbekommen. Sie hat es in den Ofen gesteckt, bevor du es sehen konntest.
?? Wie bekommst du ihn frei?
{wenn goering.merkt = 2 | siege >= 10 | egon.da}? Bei einem alten Kommandeur aus dem Krieg vorsprechen, der jetzt etwas zu sagen hat. {august_haft, august_geholfen ~egon, ruf_partei +1, egon.schuld -1} -> raus
? Jeden Tag am Tor stehen und nach ihm fragen. {august_haft, akte +1, august.bez +2} -> tor
? Gar nicht. Er ist Sozialdemokrat, kein Verbrecher. Das legt sich. {august_haft, august.bez -2, schuld +1} -> wart
:raus
@ kueche nacht +tisch | august ml muede wunde barhaupt | mathilde l traurig | du r
> Er kommt nach neun Tagen. Er will wissen, was du dafür unterschrieben hast. Er isst mit der linken Hand.
{wenn (achsel_vater | achsel_durch) & held = hannes}august: Achtzehn, auf der Brücke, da hatte ich die Schere. Weißt du noch? Ich hab mich so gefürchtet, dass einer davon meiner ist.
-> ende
:tor
@ strasse | august ml muede barhaupt mantel | du mr
> Nach sechs Wochen lassen sie ihn gehen. Er hat dich jeden Tag gehört, sagt er. Das ist nicht möglich, die Fenster gehen zum Hof.
{wenn (achsel_vater | achsel_durch) & held = hannes}august: Achtzehn, auf der Brücke, da hab ich auf dich gewartet. Jetzt sind wir quitt.
-> ende
:wart
@ werkstatt | august l seite muede barhaupt | du r
> Er kommt im November. Er legt sein Werkzeug neu zurecht, alles für die linke Hand, und fragt nicht, wo du warst.
` },
{ id: 'columbia', ort: 'Berlin-Tempelhof', zeit: '1933-07..1934-12', bei: 'lh33 tarn', gew: 1, t: `
@ kabine | flieger l seite anzug schirm | du r nah
> Beim Anflug liegt das Gefängnis der Gestapo unter der linken Fläche, das Columbia-Haus. Wer sich vorbeugt, sieht in den Hof. Dein Kopilot stellt die Trimmung ein, sehr lange.
?? In zwanzig Sekunden seid ihr vorbei. Wohin siehst du?
? Hinunter in den Hof. {columbia_gesehen, wissen +2, nerven +1}
?> Zwölf Männer gehen im Kreis. Einer fällt hin, und der Kreis geht weiter. Beim nächsten Anflug siehst du wieder hin.
? Auf die Instrumente. {}
?> Höhe, Fahrt, Kurs, alles stimmt. Der Kopilot ist mit der Trimmung fertig und bedankt sich bei dir. Er sagt nicht, wofür.
` },
{ id: 'koffer', zeit: '1933-04..1935-12', bei: 'lh33 lh35', gew: 1, t: `
@ kabine | koffer 54 88 s150 | beamter l zeigt schirm | du r schirm anzug
> Ein Zahnarzt mit Frau und zwei Söhnen fliegt nach Zürich, nur Handgepäck. Sie kommen nicht wieder, das sieht jeder. Unter Sitz 4 steht danach ein Koffer, der auf keiner Liste ist.
beamter: Wem gehört der?
? „Der gehört mir.“ {koffer, ruf_grund +2, akte +1, gerettet +1}
?> Er passt nicht zu deiner Uniform, und der Beamte sieht das auch. Zwei Wochen später fragt in Zürich jemand am Schalter nach einem Herrn Wieland.
? „Den muss jemand vergessen haben.“ {schuld +1}
?> Der Beamte öffnet ihn auf dem Tisch. Obenauf liegen die Löffel, einzeln in Seidenpapier.
` },
{ id: 'dorf_erpressung', ort: 'Berlin', art: 'folge', zeit: '1934', rolle: { mann: 'dietz' }, t: `
@ buero +schreibtisch | mann l nah froh | du r
> Dietz, dein Führer aus dem Baltikum, trägt jetzt die schwarze Uniform der SS und hat zugenommen. Er legt ein Foto auf den Tisch: das Dorf im Baltikum, es brennt. Du stehst links[dorf.jahre >= 14 ? , fünfzehn Jahre jünger].
mann (froh): Schöner Himmel, damals. Das gehört doch in ein Album. Oder in eine Akte.
{wenn dorf_versucht}mann: Du und ich, wir wissen, was du dort wirklich wolltest. Aber auf dem Bild sieht man es nicht. Bilder sind dumm.
?? Er will Geld dafür, dass das Bild in seiner Tasche bleibt. Was tust du?
? Zahlen. {dorf_bezahlt ~dietz, geld -2, schulden +1}
?> Er zählt nicht nach. Beim nächsten Mal, sagt er, bringe er den Rahmen mit.
? „Dann häng es auf. Du stehst auch darauf.“ {dorf_akte ~dietz #foto, dietz.bez +1}
?> Er lacht, steckt das Bild ein und sagt, du hättest dich nicht verändert. Zwei Monate später liegt es in deiner Akte.
? Ihm einen Posten im Werk versprechen. {dorf_bezahlt ~dietz, dietz.schuld +1, ruf_partei +1, schuld +1}
?> Am Ersten sitzt er in der Personalabteilung und liest Akten. Er fängt bei W an.
` },
{ id: 'lene_formular', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'alle', wenn: 'held != lene & lene.lebt', t: `
= formular
@ kueche +tisch | lene ml nah +brief angst | du r
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Wer erblich taub ist, wird unfruchtbar gemacht, so will es das neue Gesetz. Lene war nicht immer taub. Sie liest das Blatt, liest dann dein Gesicht und setzt sich.
?? Verhandelt wird in drei Wochen. Was tust du?
{wenn arztbrief}? Den alten Arztbrief aus der Blechdose holen. Darin steht: vorher gesund. {lene_gerettet #arztbrief, lene.bez +2} -> brief
? Lene in derselben Nacht aufs Land bringen. {lene_versteckt ~willi, lene.bez +2, akte +1, ruf_grund +1} -> land
? Nichts. Du vertraust auf das Gericht. {lene_operiert, lene.bez -1, schuld +2} -> gericht
:brief
@ gericht | lene l hinten weit | du r +brief
richter: Nach Krankheit. Vorher gesund.
> Er liest es zweimal und sieht enttäuscht aus. Der Umschlag ist dreiundzwanzig Jahre alt und hat einen Ölfleck.
-> ende
:land
@ land nacht | auto 40 88 s110 | lene r nah
> Eine Tante in Mecklenburg, die keine Fragen stellt. Lene winkt nicht. Sie macht das Zeichen für „danke“ und dann das für „Idiot“.
-> ende
:gericht
@ lazarett | lene ml nah traurig nachthemd | du r traurig
> Die Verhandlung dauert elf Minuten. Vier Wochen später kommt sie aus der Klinik. Sie spricht mit niemandem, auch nicht mit den Händen.
` },
{ id: 'lene_selbst', ort: 'Berlin', art: 'fest', zeit: '1934-02..1934-10', held: 'erben', wenn: 'held = lene', t: `
= formular
@ amt fahne +schreibtisch | beamter l zeigt | lene r
> Vorladung für Lene Wieland vor das Erbgesundheitsgericht. Grund: Taubheit. Wer erblich taub ist, wird unfruchtbar gemacht, so will es das neue Gesetz. Du bist es durch eine Krankheit geworden. Sie schreiben es dir auf, in großen Buchstaben, als wärst du ein Kind.
?? Verhandelt wird in drei Wochen. Was tust du?
{wenn arztbrief}? Den alten Arztbrief aus der Blechdose holen. Darin steht: vorher gesund. {lene_gerettet #arztbrief}
?> Der Richter liest die Zeile zweimal: vorher gesund. Was nicht erblich ist, geht ihn nichts an. Er klappt die Akte zu, und du darfst gehen.
? In derselben Nacht aufs Land fahren. {lene_versteckt ~willi, akte +1, ruf_grund +1}
?> Über einem Stall in der Mark ist eine Kammer frei, und niemand stellt Fragen. Drei Wochen später rufen sie in Berlin deinen Namen auf, und keiner steht auf.
? Hingehen und es ihnen selbst erklären. {lene_operiert, nerven +3}
?> Du sprichst langsam und deutlich. Sie sehen dir zu wie einem Kunststück. Das Urteil ist da schon getippt. Zehn Tage später liegst du im Krankenhaus.
` },
{ id: 'mertens_amt', ort: 'Berlin', art: 'fest', zeit: '1934-10..1936-05', wenn: 'junge_mit & !bei.fern & !bei.haft', t: `
@ amt fahne | mertens_amt l +stock | du mr
> Du brauchst einen Stempel. Der Beamte hinter dem Schalter liest deinen Namen, dann noch einmal, und steht auf. Er zieht das rechte Bein nach.
mertens_amt: Musketier Mertens. Sie haben mir einmal die Sonne gezeigt.
> Er schließt die Tür. Dann nimmt er eine Mappe aus einem Schrank, der nicht zu diesem Schalter gehört, und legt sie vor dich hin. Auf dem Deckel steht dein Name.
mertens_amt: Ich hole mir jetzt ein Glas Wasser. Mit dem Bein dauert das fünf Minuten.
?? Du bist allein mit deiner Akte. Was tust du?
? Lesen. {akte_gelesen, wissen +1}
?> Drei Blätter. Auf dem zweiten steht, wen du besuchst und wie lange du bleibst. Die Uhrzeiten stimmen auf die Minute. Von heute an gehst du zu verschiedenen Zeiten nach Hause.
? Das oberste Blatt herausnehmen und einstecken. {akte -1, nerven +1}
?> Mertens kommt zurück und zählt nach. Es fehlt eins. „Vollständig“, schreibt er unten auf den Deckel und drückt den Stempel darauf.
? Nichts anfassen. Es könnte eine Falle sein.
?> Er kommt mit einem vollen Glas zurück und sieht, dass die Mappe noch genauso liegt. „Dann eben so“, sagt er und schließt sie weg. Das Wasser hat er dir mitgebracht.
` },
{ id: 'arm', ort: 'Berlin', art: 'fest', zeit: '1934-05..1934-09', wenn: '!bei.haft', t: `
@ menge | fahne 20 74 s110 | fahne 88 74 s110 | herr 7 > gruss | dame 27 > gruss | herr 90 < gruss | du 57 verschraenkt nah
> Eine Halle, viertausend Leute, das Horst-Wessel-Lied. Alle Arme gehen hoch, wie Halme bei Wind. Deine Nachbarn sehen nach vorn und aus den Augenwinkeln zu dir.
?? Es sind nur noch wenige Arme unten. Was tust du?
? Den Arm heben. {arm_oben, ruf_partei +1}
?> Nach der ersten Strophe wird er schwer. Es sind zwei Lieder, und keiner will der Erste sein, der ihn sinken lässt.
? Den Arm unten lassen. {arm_unten ~otto #vermerk, akte +1, ruf_partei -2, ruf_grund +1} -> unten
? Husten, dich bücken, die Schuhe binden. {}
?> Als du wieder hochkommst, ist das Lied vorbei. So fest haben die Schuhe noch nie gesessen.
-> ende
:unten
@ strasse | alte ml | du mr | herr l weit +buch
> Niemand sagt etwas. Beim Hinausgehen berührt dich eine alte Frau kurz am Ärmel. Ein Mann schreibt etwas auf seine Zigarettenschachtel.
` },
{ id: 'juni30', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wenn: 'willi.lebt & willi.weg = braun', wahl: 'Willi warnen. Er ist bei der SA, und sie räumen auf.', t: `
@ treppe | willi l sa barhaupt angst | du r
> [bei.flug ? Seit Mittag weißt du es aus dem Funkraum | Seit Mittag sagt es einer dem anderen, sehr leise]: Hitler lässt die Führung der SA erschießen. Willi trägt ihre Uniform und wohnt in Treptow, vierte Etage. Vor dem Haus steht noch kein Wagen.
?? Wie warnst du ihn?
? Hinaufgehen und ihn mitnehmen. {gewarnt34 ~willi, willi.schuld +2, willi.bez +3, akte +1}
?> Ihr hört unten den Wagen vorfahren und geht über den Dachboden ins Nebenhaus. Willi trägt deinen Mantel über der Uniform.
? Unten zweimal hupen, wie früher, und weiterfahren. {gewarnt34, willi.bez +1}
?> Oben geht das Licht aus. Zehn Minuten später hält dort ein Wagen. Die Männer kommen ohne Willi wieder herunter.
` },
{ id: 'juni30b', art: 'tag', zeit: '1934-06-30', bei: 'berlin', wahl: 'An den See fahren. Es ist der heißeste Tag des Jahres.', t: `
@ meer | boot 28 74 s90 | herr ml froh +glas barhaupt hemd | du r
> Am Abend heißt es im Radio, der Führer habe in der SA durchgegriffen. Von Toten sagen sie nichts. Am Nebentisch atmet jemand auf: Endlich räumt einer mit den Schlägern auf. Er bestellt eine Runde für alle.
?? Vor dir steht ein volles Glas. Was tust du?
? Mittrinken. {}
?> Es ist gutes Bier. Drei Tage später steht im Gesetzblatt, dass alles rechtens war. Das Gesetz hat einen einzigen Satz.
? Dein Bier zahlen und gehen. {wissen +1}
?> Der Wirt zählt dir langsam heraus. „Schon müde?“, sagt der Mann mit der Runde, und alle drehen sich nach dir um.
` },
{ id: 'goering_augen', zeit: '1933-06..1935', bei: 'rlm tarn stab', wenn: 'morphium_sucht | morphium_erst', gew: 1, t: `
@ salon | goering l nah lacht | dame 60 weit | du r
> Empfang im Ministerium. Göring lacht sehr laut, schwitzt und hat Pupillen wie Stecknadeln. Das ist Morphium, du kennst das. Er sieht, dass du es kennst.
?? Wer es weiß, hat etwas in der Hand oder etwas zu fürchten. Was machst du damit?
? Ihm einen Arzt nennen, der schweigt. {goering_tuer, goering.merkt = 2, ruf_partei +1}
?> Er lacht noch lauter und schlägt dir auf die Schulter. Am nächsten Tag hält ein großer Wagen vor dem Haus des Arztes.
? Nichts. Du siehst weg. {}
?> Er sieht dir nach, bis du aus dem Saal bist. Er weiß nicht, was du gesehen hast, und das mag er nicht.
? Es Egon erzählen. {goering_tuer, egon.bez +1, akte +1}
?> Egon pfeift durch die Zähne und sagt, so etwas schreibe man nicht auf. Irgendjemand hat es trotzdem aufgeschrieben.
` },
{ id: 'ariernachweis', ort: 'Berlin', art: 'folge', zeit: '1935..1936-07', t: `
= formular
@ amt fahne +schreibtisch | beamter l kinn | du r
> Für den Ariernachweis braucht das Amt Urkunden bis zu den Großeltern. Der Beamte legt dein Soldbuch neben das Kirchenbuch. Im Soldbuch bist du 1896 geboren, im Kirchenbuch 1898. Er sieht auf. In der Zeile „Großvater mütterlicherseits“ steht ein Strich. Ein Strich könnte heißen: Jude.
?? Er wartet auf eine Erklärung. Was sagst du?
? Zum Geburtsjahr: „Der Junge wollte unbedingt fliegen.“ Zum Strich: nichts. {datum_entdeckt #akte, ahnen_luecke #ahnenpass, akte +1} -> ehrlich
? Zum Strich: „Ein Gutsherr. Man sprach nicht darüber.“ Das ist erfunden. {datum_entdeckt #akte, ahnen_gefaelscht ~mathilde #ahnenpass} -> luege
{wenn siege >= 5 | parteibuch}? Nichts. Du legst deinen Orden und die Mitgliedsnummer auf den Tisch. {datum_entdeckt #akte, ahnen_sauber #ahnenpass, ruf_partei +1} -> glanz
:ehrlich
> Er lächelt, zum ersten Mal. Dann zeigt er auf den Strich.
beamter: Das andere müssen wir klären.
-> ende
:luege
> Es klingt überraschend echt. Er schreibt es hinein und sagt, die Unterlagen könne man nachreichen. Bis dahin liegt das Blatt oben.
-> ende
:glanz
> Er steht auf, während er stempelt.
` },
{ id: 'scheune_reliquie', ort: 'Berlin', art: 'folge', zeit: '1935-03..1936-06', wenn: 'willi.lebt & scheune', t: `
@ scheune | doppel 60 74 s150 boden steht | herr l froh | du r
> Ein Herr vom Museum hat gehört, es gebe noch eine echte Fokker. Er will sie in einer Halle aufhängen, mit Beleuchtung. Er hat eine Urkunde und einen Fotografen dabei.
{wenn scheune_gesehen}> Den Hinweis hat er aus einem alten Dienstbuch der Gendarmerie: „Licht in Scheune, angeblich Kuh.“
?? Es ist die Fokker, die du 1918 mit Willi versteckt hast. Was sagst du ihm?
? Du zeigst sie ihm und gibst sie her. {scheune_abgegeben #urkunde, ruf_partei +2, ruf_presse +2}
?> Sie hängt jetzt an Stahlseilen, frisch gestrichen, in den falschen Farben. [scheune_halb ? Was fehlte, hat ein Bühnentischler aus Pappe ergänzt. | Es fehlt keine einzige Schraube.] Auf dem Schild steht dein Name.
? „Die Scheune ist leer. Bis auf die Ratten.“ {scheune_leer ~willi, akte +1}
?> Er sieht auf das Stroh an deinem Ärmel und schreibt etwas in sein Buch. Der Fotograf macht ein Bild von der Scheune, von außen.
` },
{ id: 'viktor_p175', ort: 'Berlin', art: 'fest', zeit: '1935-09..1936-05', wenn: 'viktor.da & viktor.bez >= 1', t: `
@ messe | viktor l nah angst | du r | kellner 56 weit
> Seit September ist der Paragraf 175 verschärft. Männern, die Männer lieben, kann jetzt ein Blick das Gefängnis bringen. Im Café in der Motzstraße hängt ein anderes Schild. Maaß' Abteilung hat Viktors Adressbuch, und auf Seite 11 steht eine Nummer, die deine ist.
?? Morgen früh fangen sie mit Seite eins an. Was tust du?
? Viktor noch in der Nacht zum Zug nach Kopenhagen bringen. {viktor_gewarnt ~viktor, viktor.bez +2, viktor.schuld +2, fort viktor, akte +1} -> zug
? Nichts. Du hoffst, dass sie nicht bis Seite 11 kommen. {viktor_haft, viktor.bez -2, p175 #adressbuch, schuld +2, akte +1, fort viktor} -> nichts
? Selbst hingehen und aussagen, er sei nur ein Kamerad aus dem Krieg. {viktor_haft, viktor.bez -1, schuld +1, fort viktor} -> aussage
:zug
@ bahnhof nacht | viktor ml +koffer mantel homburg traurig | du r
> Kopenhagen, einfache Fahrt. Er lässt alles im Atelier außer einem Bild, und das gibt er dir. [liebe_viktor ? Es zeigt einen Rücken und Licht. | Es zeigt einen Schlüssel.]
-> ende
:nichts
@ zelle | viktor 40 weit sitzt haeftling barhaupt traurig
> Achtzehn Monate Gefängnis, danach Lager. In der Zeitung stehen nur die Anfangsbuchstaben.
-> ende
:aussage
@ gericht | viktor l nah | du r
> Man dankt dir für die klare Auskunft. Viktor sitzt auf der anderen Seite des Saals und hört aufmerksam zu.
` },
{ id: 'nuernberg', ort: 'Berlin', art: 'fest', zeit: '1935-09-16..1935-11', wenn: 'ehe = dora & dora.da', t: `
@ kueche nacht +tisch | dora l nah | du r
> Nürnberg hat ein Gesetz beschlossen. Weil Dora Jüdin ist, heißt eure Ehe jetzt Mischehe. Der Vorgesetzte rät dir unter vier Augen und sehr freundlich zu einer sauberen Lösung. Er meint die Scheidung.
dora: Du musst mir nichts versprechen. Du musst es nur wissen, bevor du heimkommst.
?? Solange ihr verheiratet seid, ist sie ein wenig geschützt. Was tust du?
? Verheiratet bleiben, auch wenn es dich die Stelle kostet. {nuernberg #familienbuch, dora.bez +2, akte +1, ruf_partei -2}
?> Die Stelle behältst du, vorerst. Die Beförderung nicht. „Dann müssen wir wohl zusammen alt werden“, sagt Dora.
? Dich scheiden lassen, „nur auf dem Papier“. {scheidung_dora #urteil, ehe = keine, dora.bez -3, schuld +2, ruf_partei +1}
?> Das Gericht braucht neun Minuten. Dora packt zwei Koffer. „Nur auf dem Papier“, sagst du an der Tür noch einmal, und sie nickt höflich.
` },
{ id: 'dora_beruf', ort: 'Berlin', zeit: '1933-04..1934', wenn: 'dora.da', t: `
@ stube +schreibtisch | dora ml seite muede
> Dora darf nicht mehr schreiben. Das neue Schriftleitergesetz verbietet es Juden. Sie sitzt an der Schreibmaschine und tippt den Wetterbericht ab, jeden Tag, damit die Finger es nicht verlernen.
?? Du siehst ihr eine Weile zu. Was schlägst du ihr vor?
? „Schreib weiter. Wir geben es unter meinem Namen ab.“ {dora.bez +2, ruf_presse +1, wissen +1}
?> Du lieferst zwei Spalten im Monat ab. Der Redakteur lobt deinen neuen Stil.
? „Geh ins Ausland, solange sie dich lassen.“ {dora.bez +1}
?> „Und wer schreibt dann den Wetterbericht?“, sagt sie. Am Abend liegt der Atlas aufgeschlagen auf dem Tisch.
` },
{ id: 'jonas_schild', art: 'fest', zeit: '1933-04-01..1933-04-10', bei: 'berlin', wenn: 'jonas.lebt & jonas.kennt', t: `
@ strasse | sa l verschraenkt | jonas ml arzt | sa mr verschraenkt | du r mantel
> Vor Jonas' Praxis stehen zwei SA-Männer mit einem Schild: „Meidet jüdische Ärzte!“ Er hat sich das Eiserne Kreuz angesteckt und steht im weißen Kittel daneben.
?? Er hat dich gesehen. Die beiden mit dem Schild auch. Was tust du?
? Hineingehen und dir den Rachen ansehen lassen. {jonas.bez +2, akte +1}
?> Einer der beiden schreibt deinen Namen auf. Jonas sieht dir lange in den Hals und sagt sehr ernst: „Kerngesund.“
? Von der anderen Straßenseite grüßen. {jonas.bez -1}
?> Er hebt die Hand ein wenig, nur bis zum Gürtel, damit es keiner sieht.
? Weitergehen und ihn am Abend anrufen. {}
?> Am Abend ist die Leitung besetzt. Viele haben ihn heute gesehen und rufen lieber an.
` },
{ id: 'startverbot', zeit: '1933-06..1936-07', bei: 'dfs still gesch', wenn: 'segel >= 1', t: `
@ huegel | segler 62 74 s120 boden steht | schueler l angst haube | sa ml zeigt | du r
> Ein Schüler steht am Start und ist nicht mehr auf der Liste.
sa: Seine Großmutter ist Jüdin.
> Der Junge hat schon die Haube auf. Alle warten auf dein Zeichen.
?? Du bist der Lehrer. Was tust du?
? Ihn starten lassen. {schueler_verteidigt, akte +1, ruf_grund +1} -> flug
? Ihm die Haube abnehmen. {schuld +1}
?> Er faltet sie zusammen und bedankt sich. Du hast nichts getan, wofür man sich bedanken könnte.
-> ende
:flug
> Er bleibt fünf Stunden oben. Alle stehen unten und sehen hinauf, auch der Neue.
` },
{ id: 'pahl_wieder', ort: 'Göttingen', art: 'fest', zeit: '1934-02..1936-06', wenn: '(pahl_still | pahl_filmweg | zirkus_schild) & held = hannes & !bei.haft & !bei.fern & !bei.ausland', t: `
{wenn zirkus_schild}-> lebt
@ kino | brite 68 30 s120 g30 r-14 kaputt | pahlin l traurig | du r
{wenn pahl_still}> Im Vorprogramm läuft jetzt oft „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg, neu geschnitten. Sie haben Marschmusik darunter gelegt und Motorenlärm. Du siehst es in Göttingen, weil dein Zug erst um zehn geht.
{wenn pahl_still}> Und da fällt er wieder, die Maschine mit den englischen Kreisen. Jetzt hört man sie sogar.
{wenn pahl_still}> In der Reihe vor dir steht eine Frau auf. Sie trägt eine Brosche in Form eines Propellers. Sie sieht nicht auf die Leinwand, sie sieht dich an.
{wenn pahl_filmweg}> In Göttingen läuft im Vorprogramm „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg. Du siehst es, weil dein Zug erst um zehn geht. Pahl ist kurz im Bild, auf dem Bahnsteig, und lacht. Den Rest gibt es nicht, dafür hast du gesorgt.
{wenn pahl_filmweg}> In der Reihe vor dir steht eine Frau auf. Sie trägt eine Brosche in Form eines Propellers. Sie hat dich im Bild daneben erkannt.
pahlin: Sie sind doch der andere. Der neben meinem Bruder auf dem Bahnsteig steht. Man hat uns geschrieben, er sei im Luftkampf gefallen. Stimmt das?
? „Nein. Es war unsere eigene Flak. Es war ein Irrtum.“ {pahl_schwester, nerven -1, akte +1}
?> [pahl_still ? „Und das eben?“, fragt sie. Du sagst, das sei er. Sie setzt sich wieder und bleibt für die nächste Vorstellung, und für die übernächste. | „Ein Irrtum“, sagt sie. Sie sagt es noch ein paar Mal, um zu hören, wie es klingt.] Dein Zug fährt ohne dich.
? „Ja. Er hat nichts gemerkt.“ {pahl_schwester, schuld +1}
?> „Danke“, sagt sie. „Das hat der Pfarrer auch gesagt.“ Sie sieht dir an, dass es nicht stimmt, und gibt dir trotzdem die Hand.
-> ende
:lebt
@ kino | brite 68 30 s120 g20 r-14 | pahl34 l lacht | du r
> Leutnant Pahl hat in Göttingen ein Kino. Du findest es, weil dein Zug erst um zehn geht und draußen sein Name leuchtet. Im Vorprogramm läuft jetzt oft „Heldenflieger“, lauter alte Aufnahmen aus dem Krieg, mit Marschmusik darunter.
pahl34: Ich sterbe jeden Abend um acht. Sonntags zweimal.
> Ihr seht es euch zusammen an. Er macht das entsetzte Gesicht noch einmal, im Dunkeln, genau im selben Moment wie auf der Leinwand.
pahl34 (ernst): Aus Berlin wollen sie, dass ich vor dem Film ein paar Worte sage. Als Frontkämpfer. Wie schön es war. Was sagst du denn, wenn dich einer fragt?
? „Dass meine Stiefel nass waren.“ {nerven -1, pahl_kino}
?> Er lacht. Am nächsten Abend stellt er sich vor die Leinwand und sagt: „Guten Abend. Meine Stiefel waren nass.“ Dann geht das Licht aus. Beschwert hat sich keiner, sie haben gedacht, das gehöre zum Film.
? „Sag ihnen, was sie hören wollen. Du hast ein Kino zu verlieren.“ {pahl_kino, schuld +1}
?> Er macht es, zweihundert Abende lang. Er sagt, mit der Zeit wisse er nicht mehr, was davon gespielt gewesen sei.
` },
{ id: 'zeuge_41', ort: 'Berlin', art: 'fest', zeit: '1935-04..1936-05', wenn: 'april_zeuge & !bei.haft & !bei.fern & !bei.ausland', t: `
@ buero +schreibtisch | herr ml barhaupt +buch | du r barhaupt
> Ein Herr von einem Verlag macht ein Jugendbuch über Richthofen. Achtzig Luftsiege, eine Seite für jeden. Vor ihm liegt ein altes Formular vom 13. April 1917. Unten links steht dein Name.
herr: Nummer einundvierzig. Sie waren der Zeuge! Wie war das, so ein Ringen Mann gegen Mann?
? „Sechs Fotografen ohne Begleitschutz. Es hat fünf Minuten gedauert.“ {wissen +1, nerven -1, ruf_partei -1}
?> Er schreibt es auf, liest es noch einmal und streicht es durch. Im Buch steht später: „ein heißer Kampf gegen sechs“. Das stimmt sogar, wenn man nicht nachfragt.
? „Schreiben Sie, was Sie brauchen. Unterschrieben habe ich ja schon.“ {ruf_presse +1, nerven +1}
?> Im Buch kämpft ihr zwanzig Minuten lang. Es gibt auch ein Bild dazu, in Farbe. Du bist das kleine Flugzeug rechts oben, das nichts tut.
{wenn april_falsch}? „Ich habe es gar nicht gesehen. Ich hatte zu tun.“ {nerven -2, ruf_truppe +1}
?> Er lacht und legt den Stift hin. „Wissen Sie, wie viele mir das schon gesagt haben?“ Dann nimmt er den Stift wieder auf und schreibt weiter.
` },
{ id: 'plakat', ort: 'Berlin', art: 'fest', zeit: '1935-03..1936-07', wenn: 'siege >= 5', t: `
@ klasse | pimpf l | pimpf ml | herr m weit barhaupt | du r
> Die alte Siegesliste hängt jetzt in den Schulen, frisch gedruckt. Dein Name steht darauf, daneben ein Gesicht, das dir ähnlich sieht, nur ohne die Müdigkeit.
?? Eine Schule hat dich eingeladen, zweihundert Jungen warten in der Aula. Was erzählst du ihnen?
? Was sie hören wollen. {stauffel_plakat, ruf_presse +2, ruf_partei +2}
?> Sie klatschen, dass die Fenster zittern. Nach der Stunde melden sich elf Jungen zum Segelfliegen. Danach kommt die Luftwaffe, das wissen alle.
? Wie es war. {stauffel_plakat, akte +1, ruf_truppe +1} -> wahr
-> ende
:wahr
@ klasse | pimpf ml nah angst | du r
> Ein Junge fragt, ob es wehtut, wenn man brennt. Der Lehrer bedankt sich und öffnet das Fenster.
` },
{ id: 'kommunist_otto', art: 'still', zeit: '1933-03..1934', chance: .3, wenn: 'otto.lebt & wahr.otto = kommunisten', dann: 'fort otto' },
{ id: 'ausbuergerung', art: 'fest', zeit: '1935-03..1936-07', bei: 'exil', held: 'alle', t: `
= zeitung
@ stube | du ml nah +zeitung
> Im Reichsanzeiger steht eine Liste, alphabetisch, mit Geburtsort. Dreizehn Zeilen vor dem Ende: Wieland. Sie haben dir die Staatsbürgerschaft genommen. Von heute an bist du von nirgendwo.
?? Was machst du mit der Zeitung?
? Die Seite ausschneiden und einrahmen. Du bist in guter Gesellschaft. {ausgebuergert #zeitung, ruf_grund +1}
?> Ein paar Zeilen über dir steht ein Dichter, den du nie zu Ende gelesen hast. Jetzt kaufst du dir ein Buch von ihm.
? Alle Namen lesen und nachsehen, wen du kennst. {ausgebuergert #zeitung, wissen +1}
?> Du kennst fünf davon. Einem schreibst du eine Karte: „Guten Tag, Landsmann.“
` },
{ id: 'juni30_zelle', art: 'fest', zeit: '1934-07-01', bei: 'haft', held: 'alle', wenn: 'stn = haft & held != lene', t: `
@ zelle nacht | sa l angst | du r
> In der Nacht bringen sie neue Häftlinge, und sie tragen braune Hemden. Hitler lässt die Führer seiner eigenen Schlägertruppe erschießen. Einer von ihnen kommt in deine Zelle. Er war dabei, als sie im letzten Sommer Leute von der Straße geholt haben. Jetzt fragt er dich, was hier mit einem gemacht wird.
?? Unten im Hof läuft schon ein Motor. Was antwortest du?
? Die Wahrheit. Er soll nicht unvorbereitet sein. {wissen +1, nerven +1}
? „Das weißt du doch.“ {ruf_grund +1}
? Nichts. Du rückst auf der Pritsche ein Stück zur Seite. {nerven +1}
> Um vier holen sie ihn. Seine Mütze bleibt liegen, und am Morgen nimmt sie jemand mit, ohne dich anzusehen.
` },
{ id: 'appell', zeit: '1934-06..1943-06', bei: 'haft', wenn: '!bei.england & !bei.osten & !bei.frankreich', held: 'alle', oft: 2, t: `
@ lager schnee | haeftling 16 weit | haeftling 28 weit muede | haeftling 40 weit | haeftling 52 weit zu | ss r nah
> [war.appell >= 2 ? Heute zählen sie viermal, weil einer fehlt. Er fehlt nicht. Er liegt in der dritten Reihe [monat <= 3 | monat >= 11 ? im Schnee | auf der Erde]. | Sie zählen euch zweimal am Tag, als könntet ihr mehr werden.]
?? Es dauert schon drei Stunden, und neben dir schwankt einer. Was tust du?
? Den Nebenmann stützen, damit er steht, solange gezählt wird. {ruf_truppe +1, nerven +1}
?> Er wiegt kaum etwas. Als die Zahl stimmt, lässt du los, und er steht von allein.
? Geradeaus sehen. {nerven +1}
?> Nach vier Stunden stimmt die Zahl. Neben dir ist eine Lücke, und du hast nicht gesehen, seit wann.
? Leise mit den Lippen einen Motor nachmachen, bis jemand lächelt. {nerven -1, ruf_grund +1}
?> Zwei neben dir pressen die Lippen zusammen. Eine Minute lang sind sie woanders.
` },
{ id: 'erbe_33', zeit: '1933-03..1936-07', held: 'erben', wenn: '!bei.fern', t: `
@ treppe | sa l froh | du r
> Im Treppenhaus wird gesammelt, für den Winter, für das Volk, für irgendetwas. Ein Mann in SA-Uniform hält dir die Büchse hin und schreibt auf, wer nichts gibt.
sa (froh): Der Hannes Wieland, der hätte das verstanden.
?? Er klappert mit der Büchse. Was tust du?
? Einen Groschen geben. {ruf_partei +1}
?> Er macht einen Haken hinter euren Namen und steckt dir ein Abzeichen an. Es ist aus Blech und wiegt fast nichts.
? „Der Hannes Wieland hat Ihnen einmal Geld geliehen.“ {ruf_grund +1, akte +1}
?> Er blättert in seiner Liste, wird rot und findet nichts. Dann schreibt er etwas auf, und es ist länger als euer Name.
` },
{ id: 'kalle_wieder', ort: 'Berlin', art: 'folge', zeit: '1933-10..1936-07', wenn: 'achsel_junge & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
@ stube | kalle33 l froh | kiste 50 94 s60 | du r barhaupt
> Ein junger Mann in brauner Uniform steht vor der Tür. Er heißt Karl, sagt er, und ihr kennt euch aus der Schlesischen Straße. Unter dem Arm hat er eine Zigarrenkiste.
> Sie liegen noch alle darin, nach Rang sortiert, jeder in seinem Fach. Deine auch. Er hat sie jedes Jahr mit Backpulver geputzt.
kalle33: Flieger hab ich nie wieder einen gekriegt. Und jetzt dürfen Sie die ja bald wieder tragen. Da hab ich gedacht, ich bring sie zurück.
> Er sagt es stolz, wie einer, der einen gefundenen Geldbeutel abgibt. Er wartet darauf, dass du dich freust.
?? Er legt dir die beiden Achselstücke auf den Tisch. Was sagst du?
? „Behalt sie, Kalle. Sie sind bei dir gut aufgehoben.“ {nerven -1}
?> Er sieht enttäuscht aus, und dann wieder zehn Jahre alt. An der Tür dreht er sich um. „Die Rübe“, sagt er, „die hab ich damals allein gegessen. Das wollt ich Ihnen immer sagen.“
? Du nimmst sie und dankst ihm. {ruf_partei +1, nerven +1}
?> Sie sind blanker als an dem Tag, an dem du sie bekommen hast. Du legst sie in die Schublade, ganz nach hinten, und hörst sie dort noch eine Weile.
? „Wo sind die anderen elf Leutnants jetzt?“ {wissen +1, akte +1}
?> Er denkt nach. Dann zählt er sie auf, einen nach dem anderen: Bankangestellter, tot, Standartenführer, Oranienburg. Beim letzten Wort merkt er, was er gesagt hat, und klappt die Kiste zu.
` },
{ id: 'gassl35', ort: 'München', art: 'folge', zeit: '1934-04..1937-12', wenn: 'odeonsplatz & held = hannes & hannes.lebt & !bei.haft & !bei.fern', t: `
# Die Gasse
@ strasse fahne | posten35 24 weit | posten35 38 weit | dame 58 weit hinten | du r nah mantel
> Du hast einen Tag in München zu tun. An der Feldherrnhalle hängt jetzt eine Tafel für die Putschisten von 1923, mit sechzehn Namen. Zwei Posten der SS stehen davor, und wer vorbeigeht, muss den rechten Arm heben.
> Kurz davor geht links die schmale Gasse ab. Du kennst sie. Heute gehen dort auffällig viele Leute hindurch, die es eilig haben. Die Münchner nennen sie das Drückebergergassl.
{wenn odeon_junge}@ strasse fahne | toni35 l nah | posten35 30 weit | du r mantel
{wenn odeon_junge}> Dann siehst du den linken Posten an. Er ist zweiundzwanzig. Er hält den linken Arm ein wenig steif, und er sieht geradeaus, so wie man es ihnen beibringt. Es ist Toni.
{wenn odeon_junge}> Einmal bewegt er die Augen. Er hat dich auch erkannt.
?? Hinter dir warten Leute. Welchen Weg nimmst du?
? Geradeaus, mit erhobenem Arm. {schuld +1, ruf_partei +1} -> tafel
? Links durch die Gasse. {ruf_grund +1} -> links
? Geradeaus, die Hände in den Taschen. {akte +2, ruf_grund +1} -> taschen
:tafel
> Es ist nur ein Arm. Er wiegt vier Kilo, hat dir einmal ein Arzt gesagt. [odeon_junge ? Toni sieht geradeaus. Sein Mund wird schmal, als hättest du ihn enttäuscht oder als hätte er gehofft, dass du es nicht tust. | Auf der Tafel suchst du vier Namen, die von den Polizisten. Sie stehen nicht darauf.]
-> ende
:links
{wenn odeon_polizist}@ strasse | huber35 l nah | du r nah mantel
{wenn odeon_polizist}> Am anderen Ende der Gasse steht ein Polizist mit einem Notizbuch. Er schreibt auf, wer hier zu oft geht. Er sieht dich an, dann deinen Schal, dann wieder dich.
{wenn odeon_polizist}huber35: Huber, Alois. Sie haben damals gesagt, ich bin nicht tot.
{wenn odeon_polizist}> Er klappt das Notizbuch zu. Der Bleistift war sowieso stumpf, sagt er. Er ist seit zwölf Jahren jeden Tag hier. Vier von seinen Leuten sind auf dem Platz geblieben, und über die darf man nicht mehr reden.
{wenn !odeon_polizist}{dann akte +1}
{wenn !odeon_polizist}@ strasse | polizist l nah | du r nah mantel
{wenn !odeon_polizist}> Am anderen Ende der Gasse steht ein Polizist mit einem Notizbuch. Er fragt nach deinem Namen und schreibt ihn auf. Du hättest es wohl eilig, sagt er. Heute hätten es alle eilig.
-> ende
:taschen
{wenn odeon_junge}> Der rechte Posten macht einen Schritt auf dich zu. Der linke sagt etwas, leise, ohne den Kopf zu bewegen. Der rechte bleibt stehen.
{wenn odeon_junge}> Du gehst weiter. Zwölf Jahre, denkst du. Dafür hat er zwölf Jahre lang eine Schuld aufgehoben, und jetzt hat er sie für eine Handbreit Hosentasche ausgegeben.
{wenn !odeon_junge}> Der rechte Posten macht einen Schritt auf dich zu und fragt, ob du krank bist. Ja, sagst du, am Arm, seit dem Krieg. Er lässt sich den Ausweis zeigen und liest ihn sehr langsam.
` },
] });
})();

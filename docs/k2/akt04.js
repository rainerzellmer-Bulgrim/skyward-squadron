(() => {
'use strict';
/* Akt IV: Der schwarze Tag, 1918. Zeitraffer-Fassung. */
K2.akt({ nr: 4, titel: 'Der schwarze Tag', zeit: '1918..1919-01', frage: 'Dienstrang bei der Entlassung',
fakten: {
  goering_gelacht: 'Du hast 1918 vor Göring gelacht.', morphium_sucht: 'Du bist 1918 ohne Morphium nicht mehr geflogen.', letzter_verschont: 'Du hast im November 1918 den letzten Gegner ziehen lassen.', letzter_sieg: 'Du hast noch am 10. November 1918 einen abgeschossen.',
  scheune: 'In einer Scheune in der Mark steht unter Stroh ein Jagdflugzeug.', maschine_abgeliefert: 'Du hast deine Maschine 1918 abgeliefert.', achselstuecke: 'Du hast dir im November 1918 die Achselstücke selbst abgetrennt.', achselstuecke_gerissen: 'Man hat dir im November 1918 die Achselstücke abgerissen.',
  grippe_geflogen: 'Du hast im Oktober 1918 Kranke geflogen.', dvii: 'Dein Urteil hat 1918 mitentschieden, welcher Jäger gebaut wurde.', sprit_verteilt: 'Du hast entschieden, wer mit dem letzten Sprit fliegt.',
  bestochen: 'Du hast 1918 den Umschlag eines Fabrikanten genommen.', goering_geholfen: 'Du hast Göring einmal geholfen.', schwarzer_tag_nein: 'Du bist am 8. August 1918 beim vierten Mal nicht mehr gestartet.',
},
stationen: {
jg1: { n: 'Jagdgeschwader I', zeit: '1918-01..1918-11-08', ort: 'Cappy', bei: 'front1 jagd1 flug soldat', tuer: 'Zu Richthofens Geschwader.', ruf: 'Fünfzig bunte Maschinen, die Zeitungen nennen es den Fliegenden Zirkus. Ihr seid immer dort, wo es am schlimmsten ist.', wenn: 'siege >= 3 | stn = richt | stn = boel', dann: 'ruf_presse +1', weiter: 'abst zerst verw', zuege: 3, t: `
@ flugplatz | dreidecker 66 66 s120 boden steht | richthofen l nah schirm | du ml
> Zelte, bunte Maschinen, Pressefotos. Richthofen fliegt vorn, und wer dicht hinter ihm bleibt, kommt öfter zurück als andere. Abends redet er über Pferde. Über Siege reden die Fotografen.`, weg: `
@ flugplatz regen | offizier l +brief | du mr leder barhaupt | doppel 72 64 s100 boden steht
> Am 9. November dankt der Kaiser ab, am 11. schweigen die Kanonen. Ihr sitzt bei Darmstadt auf einem nassen Platz, und zwischen den Zelten wird es zum ersten Mal still. Dann kommt der Befehl: Alle Fokker D.VII sind dem Feind heil zu übergeben. Kein anderes Flugzeug steht namentlich im Waffenstillstand.
offizier: Heil, steht hier. Von einer harten Landung steht nichts da.
> Er sieht dich dabei nicht an. Draußen lassen die Ersten schon die Motoren an.
{wenn frei.verw}> Der Arzt hat noch einen Platz im Lazarettzug nach Berlin. Du müsstest nur Ja sagen.
?? Was machst du mit deiner Maschine?` },
jas18: { n: 'Staffelführer', zeit: '1918-01..1918-11-08', ort: 'Laon', bei: 'front1 jagd1 flug soldat', tuer: 'Eine eigene Jagdstaffel führen.', ruf: 'Elf Mann hören auf dich. Jeden Abend schreibst du auf, wer am Morgen mitfliegt.', dann: 'orden +1, ruf_truppe +1', weiter: 'abst zerst rat verw', zuege: 3, t: `
@ zelt nacht +tisch | du ml +buch schirm | flieger r angst barhaupt | flieger 68 weit barhaupt
> Du bist [alter < 20 ? neunzehn | zwanzig] und führst elf Mann. Am Abend liest du die Liste für morgen vor. Wer deinen Blick sucht, will nicht fliegen, und wer ihn meidet, auch nicht.`, weg: `
@ messe abend | offizier l muede | du mr feldgrau barhaupt | flieger r
> Am 11. November um elf Uhr ist es vorbei. Um zwölf stehen deine Leute vor dir, sieben sind es noch, und warten darauf, dass du sagst, wie es weitergeht. Das hat noch nie jemand gefragt.
offizier: Die Maschinen sollen heil an die Amerikaner gehen. Mit Quittung. Bei der Nachbarstaffel machen sie lieber Kleinholz daraus.
{wenn frei.rat}flieger: Und in Kiel wählen sie Soldatenräte. Die Leute würden Sie wählen, Herr Leutnant.
{wenn frei.verw}> Und da ist noch der Lazarettzug. Seit Tagen zittert dir die Hand, wenn niemand hinsieht.
?? Wie geht es für dich weiter?` },
nacht18: { n: 'Nachtbomber', zeit: '1918-01..1918-11-08', ort: 'Gent', bei: 'front1 bomben1 flug soldat', tuer: 'Bei den Nachtbombern bleiben.', ruf: 'London und Paris im Dunkeln. Gefährlicher als die Flak ist der Weg nach Hause.', dann: 'blind +1', weiter: 'abst rat verw', t: `
@ luft nacht | gotha 54 54 s210 g-22 | scheinwerfer 78 104
> Am Tag wäre es Selbstmord. Bei Nacht ist es ein Rechenfehler, der jeden zehnten trifft.`, weg: `
@ flugplatz nacht | offizier l | du mr leder barhaupt | gotha 72 60 s160 boden steht
> Am 10. November steht eure Maschine beladen am Start. Um Mitternacht kommt ein Radfahrer mit einem Zettel, und ihr ladet die Bomben wieder aus. Es ist das erste Mal, dass keiner dabei flucht.
offizier: Die Bomber gehen an die Belgier. Heil, vollgetankt und mit Unterschrift.
{wenn frei.rat}> Deine Leute hören gar nicht mehr zu. Sie haben eine rote Fahne an den Kühler gebunden und wollen nach Kiel, wo Soldaten jetzt eigene Räte wählen. Sie fragen, ob du mitkommst.
{wenn frei.verw}> Der Arzt sagt, für dich fährt morgen ein Lazarettzug.
?? Wie hört der Krieg für dich auf?` },
sch18: { n: 'Schlachtstaffel', zeit: '1918-01..1918-11-08', ort: 'Saint-Quentin', bei: 'front1 aufkl1 flug soldat', tuer: 'Vor der eigenen Infanterie herfliegen.', ruf: 'Tiefflug in der großen Frühjahrsoffensive. Unten laufen die eigenen Leute, und sie kommen weiter als je zuvor.', dann: 'nerven +1', weiter: 'abst zerst rat verw', zuege: 3, t: `
@ front | doppel 40 26 s130 g-20 | doppel 74 36 s110 g-20 | soldat 30 weit helm geht | soldat 40 weit helm geht
> Den Winter über übt ihr an alten Gräben. Im März soll sie kommen, die große Offensive, und ihr sollt so tief fliegen, dass die eigenen Leute die Köpfe einziehen.`, weg: `
@ zelt regen | offizier l | du mr leder barhaupt | landser r weit
> Im März seid ihr den eigenen Leuten vorausgeflogen, im Nebel. Im Sommer habt ihr dieselben Straßen in der anderen Richtung gesehen, und im November fliegt ihr nur noch rückwärts. Am 11. um elf Uhr steigt unten jemand aus dem Graben, bleibt aufrecht stehen und wird nicht erschossen. So erfährst du es, aus zehn Metern Höhe.
offizier: Maschinen heil abliefern. Befehl. Die Hälfte der Staffel will sie lieber kaputtlanden.
{wenn frei.rat}> Beim Tross haben sie einen Soldatenrat gewählt. Der ist jetzt zuständig für Brot, Züge und die Frage, wer noch Befehle gibt. Dein Name steht auf dem Zettel.
{wenn frei.verw}> Und am Bahnhof steht ein Lazarettzug, in dem es warm ist.
?? Wie hört der Krieg für dich auf?` },
mar18: { n: 'Seeflieger 1918', zeit: '1918-01..1918-11-08', ort: 'Borkum', bei: 'front1 aufkl1 flug soldat', tuer: 'Zurück zu den Seefliegern.', ruf: 'Patrouille über der Nordsee, von der Insel Borkum aus. Der Krieg ist hier vor allem Warten.', weiter: 'abst rat verw', t: `
@ hafen abend | matrose l spricht | matrose ml ernst | du r nah seite
> Die großen Schiffe liegen im Hafen und rosten. In den Mannschaftskojen wird seit dem letzten Sommer geflüstert. Du hörst es, weil du nicht so tust, als hörtest du nichts. Es geht um Meuterei.`, weg: `
@ hafen regen fahne | matrose l ruft | du mr leder barhaupt | matrose r
> Ende Oktober soll die Flotte noch einmal hinaus, zur letzten großen Schlacht. Die Heizer löschen die Feuer unter den Kesseln. Eine Woche später gehört Kiel den Matrosen, und am 11. November ist Waffenstillstand.
matrose: Die Offiziere haben sich eingeschlossen. Einer muss sagen, was mit den Fliegern wird. Du redest wenigstens mit uns!
> Sie wollen dich im Soldatenrat haben. Der Stationschef will nur noch eins: jemanden, der die letzten Maschinen ordentlich an die Sieger übergibt.
{wenn frei.verw}> Der Arzt will, dass du dich hinlegst.
?? Wem hilfst du?` },
adl: { n: 'Erprobung Adlershof', zeit: '1918-01..1918-11-08', ort: 'Adlershof', bei: 'berlin flug', tuer: 'Zur Flugzeugerprobung nach Adlershof.', ruf: 'Ein Flugplatz neben Johannisthal. Du fliegst die neuen Maschinen, bevor die Front sie bekommt.', wenn: 'motor >= 2 | kunst >= 2 | mehrmot >= 2', dann: 'dvii, kunst +1', weiter: 'abst rat', t: `
@ flugplatz | doppel 60 66 s120 boden steht | herr l froh reicht | du r leder +buch
> Vergleichsfliegen: Dreißig Entwürfe, drei Wochen, und jeder Fabrikant hat Zigarren dabei. Am Ende gewinnt die Fokker D.VII. Du hast an drei Stellen unterschrieben.`, weg: `
@ halle | offizier l +brief | du mr leder barhaupt | august r
> Am 9. November kommt dein Vater zu Fuß herüber, mit einer roten Binde am Ärmel. In Berlin wird gestreikt, der Kaiser ist fort, und zwei Leute haben am selben Nachmittag die Republik ausgerufen.
august: In Kiel und hier in den Kasernen wählen sie Räte. Ihr habt Schreibmaschinen, Lastwagen und Leute, die rechnen können. Komm mit.
offizier: Der Leutnant hat hier noch zu tun. Die Kommission will jede Maschine sehen, mit Motor und Papieren.
> Beide halten es für selbstverständlich, dass du Ja sagst.
?? Wem von beiden sagst du Ja?` },
lag18: { n: 'Gefangen bis 1919', zeit: '1918-01..1918-11-08', ort: 'Lager in Yorkshire', bei: 'haft england', fall: 'gefangen >= 1 | (stn = lager17 & !flucht17_heim)', dann: 'englisch', weiter: 'spaet', t: `
@ lager | tommy 72 weit helm | du l nah
{wenn kam.lager17}> Von eurem Tunnel ist eine Delle im Gras geblieben. Man hat euch nach Yorkshire verlegt, dreihundert Offiziere in Baracken, und die Dielen sind jetzt angenagelt.
{wenn !kam.lager17}> Ein Schiff, ein Zug mit verhängten Fenstern, dann ein Tor. Seitdem sitzt du in einem Lager in Yorkshire, mit dreihundert anderen Offizieren.
> Du zeichnest Flugzeuge mit Kohle auf Packpapier. Die Zeitung bringt das Ende des Krieges in einer Schlagzeile, die größer ist als der ganze Rest.`, weg: `
@ lager regen +zaun | englaender l +zeitung | du mr feldgrau barhaupt
> Der Krieg ist aus. Ihr habt die Koffer gepackt und auf die Betten gestellt. Da stehen sie nach zwei Wochen immer noch.
englaender: Tut mir leid. Erst wenn der Friede unterschrieben ist. Bis dahin sind Sie Gefangene.
> Niemand sagt, wann das sein wird. Du packst den Koffer wieder aus.` },
abst: { n: 'Maschine abgeliefert', zeit: '1918-11-10..1919-01', ort: 'Darmstadt', bei: 'heimkehr', tuer: 'Die Maschine heil abliefern, wie es im Waffenstillstand steht.', ruf: 'Du übergibst dein Flugzeug den Siegern und bekommst eine Quittung.', dann: 'maschine_abgeliefert #quittung', weiter: 'post balt poli schm arb', t: `
@ flugplatz | doppel 60 66 s120 boden steht | ami l +buch | du r leder barhaupt
> Ein amerikanischer Leutnant unterschreibt dir den Empfang eines Flugzeugs in gutem Zustand. Er lässt den Motor laufen und nickt.
ami (froh): Nice engine.`, weg: `
@ bahnhof regen | feldwebel l +buch | koffer 60 92 s70 | du mr feldgrau barhaupt | landser r weit
> Im Januar wirst du entlassen: fünfzig Mark, ein Anzug aus Ersatzstoff, eine Fahrkarte nach Berlin. Du bist zwanzig und hast nichts gelernt außer Fliegen, und das ist Deutschland jetzt so gut wie verboten.
> Auf dem Bahnhof hängen Zettel, einer über dem anderen. Eine neue Firma will Post fliegen und sucht Piloten. Die Polizei stellt eine Fliegerstaffel auf. Ein Freikorps wirbt für das Baltikum und verspricht Land. Und ein Mann ohne Namen fragt leise, ob du auch nachts landen kannst.
feldwebel: Beruf? Ich muss hier etwas hineinschreiben.
?? Was wird aus dir?` },
zerst: { n: 'Maschine zerstört', zeit: '1918-11-10..1919-01', ort: 'Darmstadt', bei: 'heimkehr', tuer: 'Die Maschine bei der Landung zu Bruch fliegen.', ruf: 'Die halbe Staffel macht es so. Lieber Kleinholz als eine Übergabe an den Feind.', dann: 'ruf_truppe +2, nerven +1', weiter: 'balt poli schm arb', t: `
@ flugplatz | doppel 64 70 s140 boden steht kaputt n-24 r16 | flieger l lacht | offizier r +buch helm
> Einer nach dem anderen setzt mit Absicht zu hart auf. Holz, Leinwand, Gelächter, das keines ist. Der französische Offizier schreibt auf, wer es war.`, weg: `
@ bahnhof regen | herr l zeigt | koffer 60 92 s70 | du mr feldgrau barhaupt | landser r weit
> Im Januar bist du entlassen. In deinem Koffer liegt der Höhenmesser aus deiner letzten Maschine. Mehr ist nicht übrig geblieben, dafür hast du ja selbst gesorgt.
> Vor dem Bahnhof wirbt ein Freikorps mit einem Tisch und einer Fahne. Im Baltikum gehe es weiter, sagen sie, mit Flugzeugen und Land für jeden. Die Berliner Polizei stellt auch Flieger ein. Und dann ist da noch der Herr mit dem Pelzkragen.
herr: Ich suche jemanden, der nachts über eine Grenze fliegt und keine Fragen stellt. Ich zahle in Dollar.
> Oder du fährst nach Hause und suchst dir Arbeit. Die gibt es nur nicht.
?? Was wird aus dir?` },
rat: { n: 'Soldatenrat', zeit: '1918-11-10..1919-01', ort: 'Kiel', bei: 'heimkehr links', tuer: 'In den Soldatenrat gehen.', ruf: 'Die Soldaten wählen jetzt selbst, wer etwas zu sagen hat. Du verteilst Brot und stellst Fahrscheine aus.', wenn: 'august.bez >= 1 | stn = mar18 | ruf_truppe >= 3 | stn = adl', dann: 'ruf_grund +1, august.bez +2', weiter: 'post barr arb', t: `
@ buero +schreibtisch | matrose l ruft | arbeiter ml ruft | du r nah
> Rote Armbinde, eine Schreibmaschine, vierzig Mann, die gleichzeitig reden. Du sollst Brot verteilen und merkst, dass du es kannst.`, weg: `
@ strasse schnee | matrose l | du mr mantel schieber +brief | arbeiter r weit
> Zwei Monate lang hast du Brot verteilt und Züge bestellt. Dann setzt die Regierung Truppen gegen die Räte ein, dieselben Offiziere wie früher, nur mit neuem Namen: Freikorps. Eure Schreibmaschine liegt eines Morgens auf der Straße.
> In deiner Tasche liegt ein Brief von deinem Vater.
~ In Berlin haben sie im Januar geschossen, und es fängt wieder an. Ich sage nicht, dass du kommen sollst. Ich sage nur, dass ich hingehe.
~ Übrigens: Die neue Luftpost sucht Flieger. In Johannisthal, wo alles angefangen hat.
> Für die Luftpost müsstest du nur die Armbinde ablegen. Und wenn du gar nichts tust, stehst du in Berlin beim Arbeitsamt an wie alle anderen.
?? Wohin gehst du?` },
verw: { n: 'Verwundet daheim', zeit: '1918-11-10..1919-01', ort: 'Berlin', bei: 'berlin heimkehr lazarett', tuer: 'Mit dem Lazarettzug nach Hause.', ruf: 'Für dich hört der Krieg im Liegen auf. Berlin, weiße Betten, die Mutter am Besuchstag.', wenn: 'verwundet >= 1 | morphium >= 1 | nerven >= 4', dann: 'nerven -2', weiter: 'post arb schm', t: `
@ lazarett | frau 62 weit kuechenkleid kopftuch | du l nah verband
> Den Frieden erfährst du von einer Putzfrau. Sie wischt dabei weiter.`, weg: `
@ kueche +tisch | mathilde ml | du mr hemd barhaupt | august r +zeitung
> Ende Januar darfst du nach Hause. In der Küche ist alles kleiner geworden. Deine Mutter hat dein altes Hemd gebügelt, und es passt nicht mehr.
august: Bei der Luftpost suchen sie Flieger. Hier, in Johannisthal. Morgens Zeitungen nach Weimar.
mathilde: Er soll erst einmal schlafen.
> Von dem Mann, der dich gestern vor dem Lazarett angesprochen hat, erzählst du nichts. Er bezahlt Flieger, die nachts über die Grenze gehen, in Dollar. Und die Miete ist seit November nicht bezahlt.
?? Was machst du jetzt?` },
spaet: { n: 'Heimkehr erst 1919', zeit: '1918-11-10..1919-09', ort: 'Lager in Yorkshire', bei: 'heimkehr haft', tuer: 'Zurück in die Baracke.', ruf: 'Es dauert noch fast ein Jahr, bis man euch nach Hause schickt.', dann: 'englisch', weiter: 'post balt arb schm', t: `
@ lager regen | du ml weit hinten | soldat 48 weit hinten | tommy r
> Der Krieg ist vorbei, und der Zaun steht noch. Als sie euch im Herbst 1919 einschiffen, gibt es das Land nicht mehr, aus dem du gekommen bist.`, weg: `
@ hafen | herr l +zeitung | koffer 60 92 s70 | du mr feldgrau barhaupt | soldat r weit
> Im September 1919 kommt euer Schiff in Hamburg an. Keine Kapelle, nur ein Tisch mit Kaffee und ein Beamter, der Marken verteilt. Dein Vater hat geschrieben, dass es Arbeit nicht gibt, aber Suppe.
> Neben dem Kaffeetisch stehen die, die euch haben wollen. Eine Firma sucht Flieger für die Post. Ein Freikorps kämpft im Baltikum noch immer weiter. Und ein Herr mit Pelzkragen will wissen, wer nachts landen kann.
herr: Sie waren im Lager? Dann haben Sie ja nichts verpasst. Und auch noch nichts verdient.
?? Mit wem gehst du mit?` },
},
szenen: [
{ id: 'kolbe_brief', art: 'fest', zeit: '1918-05-28..1918-08', wenn: 'kolbe_bleibt & !bei.haft', t: `
= brief
@ kueche +tisch | frau ml nah traurig +brief
~ Geehrter Herr Wieland, mein Mann hat gesagt, wenn etwas ist, soll ich Ihnen schreiben. Nun ist etwas. Er ist in der Nacht zum 20. Mai nicht aus London zurückgekommen.
{wenn stn = nacht18}> Du weißt es. Kolbe flog an diesem Abend mit einer anderen Besatzung, und du hast auf dem Rückflug noch das Feuer gesehen.
~ Eine Frage habe ich noch. Im Januar im Urlaub hat er dreimal seine Tasse fallen lassen. Er sagte, die Hände seien müde. War er krank? Martha Kolbe
?? Er hatte erfrorene Finger und hat dich gebeten, es keinem zu sagen. Was schreibst du ihr?
? „Er war gesund. Und er war der beste Schütze, den ich hatte.“ {nerven +2}
?> Sie dankt dir in einem langen Brief. Die Tasse, schreibt sie, habe sie geklebt.
? Die Wahrheit. {nerven +1, wissen +1}
?> Die Antwort kommt nach sechs Wochen. „Das sieht ihm ähnlich“, steht da. Und eine Zeile tiefer: „Ihnen leider auch.“
` },
{ id: 'vergleich', zeit: '1918-01..1918-06', bei: 'adl jg1 jas18', t: `
@ flugplatz | herr l nah reicht froh | du r leder
> Vergleichsfliegen: Die Fronttruppe sucht sich ihr nächstes Jagdflugzeug aus, und was in deinem Bericht steht, zählt. Ein Fabrikant legt dir einen Umschlag auf den Flügel. Seine Maschine soll nur „wendig“ heißen, mehr will er nicht.
?? Du bist sie heute früh geflogen. Was schreibst du?
? „Wendig.“ Und du nimmst den Umschlag. {geld +2, bestochen #umschlag}
?> Die Maschine wird bestellt. Im Sommer reißt bei einer Nachbarstaffel im Sturz eine Bespannung ab. Der Mann war neunzehn.
? Was stimmt: Im Sturz reißt ihr die Bespannung ab. {motor +1, ruf_truppe +1}
?> Der Fabrikant nimmt den Umschlag wieder vom Flügel und streicht ihn glatt. Die Maschine wird nicht bestellt.
` },
{ id: 'leerer_stuhl', art: 'fest', zeit: '1918-04-21', bei: 'jg1', t: `
@ flugplatz abend | flieger 22 weit seite barhaupt | flieger 34 weit traurig barhaupt | herr ml tasche | du r leder
> Am Vormittag des 21. April fliegt Richthofen einem Engländer nach, tief über die Somme, und kommt nicht zurück. Am Abend ist für ihn gedeckt wie immer. Niemand räumt den Teller weg.
{wenn andenken_verhindert}> Ein Gefangener erzählt, von der roten Maschine sei nach einer Stunde kaum noch Stoff übrig gewesen. Jeder habe ein Stück gewollt. Du kennst das. Diesmal stand kein Junge im Weg.
?? Vor dem Zelt wartet ein Fotograf aus Berlin und will wissen, wann er zurückkommt. Was sagst du ihm?
? „Später.“ {nerven +1, ruf_truppe +1}
?> Er wartet, bis es dunkel ist. Dann packt er die Kamera ein, ohne ein Bild gemacht zu haben, und zieht den Hut vor euch allen.
? Du zeigst ihm den Teller. {ruf_presse +1, nerven +1}
?> Er macht ein einziges Bild. Es erscheint nie. Es sei nicht zuversichtlich genug, schreibt die Redaktion.
` },
{ id: 'goering', art: 'fest', zeit: '1918-07-14..1918-08', bei: 'jg1', t: `
@ flugplatz | goering l nah schirm zorn | doppel 58 66 s100 boden steht | flieger mr barhaupt | du r leder
> Der neue Kommandeur heißt Göring. Er trägt weiße Handschuhe und Richthofens Stock. Beim ersten Start vor versammelter Mannschaft springt sein Motor nicht an.
?? Alle warten, wer sich rührt. Was tust du?
? Lachen. {goering_gelacht ~lohmann+egon, goering.merkt = 1, ruf_truppe +1}
?> Erst lachst nur du, dann die halbe Reihe. Göring dreht sich nicht um. Er merkt sich die Richtung.
? Hinübergehen und die Zündung richten. {goering.merkt = 2, goering_geholfen}
?> Es war nur ein loses Kabel. Er nickt dir zu und fragt den Adjutanten nach deinem Namen.
? Geradeaus sehen wie die anderen. {}
?> Beim vierten Versuch springt der Motor an. Göring hat bis dahin in jedes Gesicht gesehen, auch in deines.
` },
{ id: 'morphium18', zeit: '1918-02..1918-10', bei: 'front1', wenn: 'morphium >= 1 | nerven >= 4 | verwundet >= 2', gew: 1, t: `
@ zelt nacht | arzt l +spritze | du r angst hemd barhaupt
> Um vier Uhr früh gehorchen dir die Hände nicht. In einer Stunde ist Start. Der Arzt der Nachbarstaffel hat ein Kästchen mit Morphium und stellt keine Fragen.
?? Was tust du?
? Dir eine Spritze geben lassen und starten. {morphium +2, morphium_sucht ~otto, nerven -2}
?> Nach fünf Minuten sind die Hände ruhig, als gehörten sie einem anderen. Du fliegst gut an diesem Tag, und genau das merkst du dir.
? Dem Kommandeur die Hände zeigen und am Boden bleiben. {ruf_truppe -1, nerven -1, verwundet +1}
?> Er sieht sie sich lange an und schiebt dann seine eigenen in die Taschen. Du darfst drei Tage unten bleiben.
` },
{ id: 'schwarzer_tag', art: 'fest', zeit: '1918-08-08', bei: 'front1', wenn: 'stn != mar18', t: `
@ front rauch | tank 30 80 s110 | tank 76 68 s70 | doppel 66 22 s90 g-20
> Vor Amiens fahren Hunderte Tanks aus dem Nebel. Ihr startet viermal. Beim vierten Mal kommst du an einer Straße vorbei, auf der die eigene Infanterie im Gras sitzt, die Gewehre auf einem Haufen. Sie warten darauf, gefangen zu werden.
?? Die da unten haben aufgehört. Hörst du auch auf?
? Nein. Du fliegst, solange Sprit da ist. {nerven +2, ruf_truppe +1}
?> Du landest, als man den Boden nicht mehr sieht. Von den Gewehren im Gras steht nichts in der Meldung, die du unterschreibst.
? Ja. Nach diesem Flug startest du heute nicht mehr. {nerven +1, schwarzer_tag_nein ~otto}
?> Du hängst die Haube an den Nagel. Otto legt die Keile vor die Räder und fragt nicht.
` },
{ id: 'sprit', zeit: '1918-08-10..1918-11', bei: 'jas18', gew: 1, t: `
@ flugplatz | flieger l | flieger ml angst | flieger m | du r +buch schirm
> Der Sprit reicht für fünf von elf Maschinen. Du musst sagen, wer fliegt.
?? Wen lässt du starten?
? Die fünf Erfahrensten. {sprit_verteilt, ruf_truppe +1}
?> Fünf starten, vier kommen zurück. Die sechs am Boden sehen dich an, als hättest du ihnen etwas weggenommen.
? Wer sich meldet. {sprit_verteilt, nerven +1}
?> Alle elf melden sich. Am Ende ziehen sie Streichhölzer, und du hältst sie ihnen hin.
? Niemanden. Fünf gegen fünfzig ist kein Kampf. {sprit_verteilt, ruf_truppe +1, nerven -1}
?> Einer wirft seine Haube auf den Boden. Am Abend bringt er dir einen Kaffee und sagt nichts dazu.
` },
{ id: 'grippe', zeit: '1918-10', bei: 'front1 adl', t: `
@ lazarett | schwester l muede | arzt ml muede | du r muede leder
> Die Grippe nimmt mehr mit als die Engländer. Jemand muss Arznei nach Lille fliegen und Kranke zurück. Du hast selbst neununddreißig Grad.
?? Fliegst du trotzdem?
? Ja. Sonst tut es keiner. {grippe_geflogen, gerettet +1, nerven +1}
?> Auf dem Rückweg hustet es hinter dir, und du hustest vorn. Alle kommt ihr an.
? Nein. Du bleibst liegen. {nerven -1}
?> Am Abend fliegt ein anderer. Eine Woche später liegt er neben dir.
` },
{ id: 'letzter', art: 'fest', zeit: '1918-10-30..1918-11-08', bei: 'jagd1', t: `
@ luft abend | brite 60 44 s210 g60 r30 | du l nah haube leder
> Es ist noch Krieg, aber jeder weiß, dass er in ein paar Tagen vorbei ist. Vor dir dreht einer ab und zeigt dir die ganze Breite seiner Maschine.
?? Du hast ihn genau im Visier. Was tust du?
? Schießen. {letzter_sieg, siege +1, gemeldet +1, schuld +1}
?> Er fällt ohne Rauch. Die Bestätigung kommt an, als der Krieg schon vorbei ist.
? Winken. {letzter_verschont, nerven -1}
?> Eine Sekunde lang fliegt er geradeaus, weil er es nicht glaubt. Dann winkt er auch.
` },
{ id: 'neunter_november', ort: 'Berlin', art: 'fest', zeit: '1918-11-14..1918-11-24', bei: 'abst zerst rat verw', t: `
@ strasse | matrose l zeigt | matrose ml +schere | matrose m zorn | du r schirm
> Berlin, in Uniform. An der Weidendammer Brücke halten dich drei Matrosen an. Einer hat eine Schere. Er will deine Achselstücke.
matrose: Das ist vorbei, Kamerad. Runter damit.
?? Um euch bleiben Leute stehen. Wie reagierst du?
? Ihm die Schere aus der Hand nehmen und es selbst tun. {achselstuecke}
?> Es sind nur ein paar Fäden. Der Matrose bekommt seine Schere zurück, und alle gehen weiter, als hätte jemand beim Schneider gewartet.
? Stehen bleiben und es geschehen lassen. {achselstuecke_gerissen, nerven +1}
?> Es klingt wie Leinwand, die im Wind reißt. Einer der Zuschauer klatscht, dann lässt er es.
{wenn willi.lebt & willi.kennt}? „Fragt Willi Krause, der kennt mich.“ {willi.schuld -1, achselstuecke ~willi}
?> „Der Krause?“, sagt der mit der Schere und lässt sie sinken. „Dann mach es zu Hause selber ab.“
` },
{ id: 'scheune', ort: 'Mark Brandenburg', art: 'fest', zeit: '1918-11-25..1919-01', bei: 'abst zerst rat verw', dann: '', t: `
@ scheune nacht | doppel 60 74 s150 boden steht | willi l nah +lampe | du mr weit
> Willis Onkel hat in der Mark eine Scheune. In einer mondlosen Nacht rollt ein Güterwagen auf ein Nebengleis, und auf dem Frachtbrief steht „Landmaschine“. Darin liegt eine Fokker D.VII, zerlegt. Alle Maschinen dieses Typs sollt ihr nach dem Waffenstillstand abliefern. Diese steht auf keiner Liste.
?? Willi sieht dich an. Was macht ihr mit ihr?
? Sie unter dem Stroh verstecken, bis man sie wieder braucht. {scheune ~willi, folge scheune_reliquie 1935-03..1936-06, folge scheune_flucht 1943-02..1943-06, nerven +1}
?> Zuletzt seht ihr nur noch eine Radnabe, dann auch die nicht mehr. Willi erklärt seinem Onkel, was er alles nicht gesehen hat.
? Sie stehen lassen, den Frachtbrief zerreißen und nach Hause gehen. {}
?> Am nächsten Morgen fragt der Bahnhofsvorsteher, wem die Landmaschine gehört. Niemandem, sagt Willis Onkel, und so wird es aufgeschrieben.
` },
] });
})();

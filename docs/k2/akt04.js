(() => {
'use strict';
/* Akt IV: Der schwarze Tag, 1918. Zwölf Flüge, ein Einsatz zu Fuß und drei Handwerksspiele; je nach Station kommen andere davon vor. */
K2.akt({ nr: 4, titel: 'Der schwarze Tag', zeit: '1918..1919-01', frage: 'Dienstrang bei der Entlassung',
fakten: {
  goering_gelacht: 'Du hast 1918 vor Göring gelacht.', morphium_sucht: 'Du bist 1918 ohne Morphium nicht mehr geflogen.', letzter_verschont: 'Du hast im November 1918 den letzten Gegner nach Hause fliegen lassen.', letzter_sieg: 'Du hast in den letzten Tagen des Krieges noch einen abgeschossen, dessen Gewehr klemmte.',
  scheune: 'In einer Scheune in der Mark steht unter Stroh ein Jagdflugzeug.', maschine_abgeliefert: 'Du hast deine Maschine 1918 abgeliefert.', achselstuecke: 'Du hast dir im November 1918 die Achselstücke selbst abgetrennt.', achselstuecke_gerissen: 'Man hat dir im November 1918 die Achselstücke abgerissen.',
  grippe_geflogen: 'Du hast im Oktober 1918 Kranke geflogen.', dvii: 'Dein Urteil hat 1918 mitentschieden, welcher Jäger gebaut wurde.', sprit_verteilt: 'Du hast entschieden, wer mit dem letzten Sprit fliegt.',
  nr9_riss: 'Beim Vergleichsfliegen 1918 riss der Maschine Nummer neun unter dir die Bespannung.', riese_bombe: 'Du hast im März 1918 bei Nacht eine Bombe von tausend Kilo durch die Wolken auf London geworfen.', riese_see: 'Du hast im März 1918 die große Bombe in die See geworfen und nicht auf London.', krueger_flickt: 'Der Mechaniker Krüger hat 1918 über der Nordsee ein Ölrohr mit seinem Hosenträger geflickt.',
  nebel_granaten: 'Du hast am 21. März 1918 Handgranaten auf die Höhe 107 geworfen.', nebel_zettel: 'Du hast am 21. März 1918 über der Höhe 107 einen Zettel statt der Handgranaten abgeworfen.', stuhl_gefolgt: 'Du bist Richthofen am 21. April 1918 bis zuletzt nachgeflogen.',
  schirm_gut: 'Du hast deinen Fallschirm 1918 sorgfältig gepackt.', schirm_eilig: 'Du hast deinen Fallschirm 1918 in Eile gepackt.', gesprungen: 'Du bist im Juli 1918 mit dem Fallschirm aus einem brennenden Flugzeug gesprungen.', geblieben: 'Du bist im Juli 1918 in einem brennenden Flugzeug sitzen geblieben und hast es gelandet.', schirm_gruss: 'Ein Amerikaner hat dir 1918 gewinkt, als du am Fallschirm hingst.', schirm_nass: 'Du bist 1918 mit dem Fallschirm im Wasser gelandet.', schirm_seide: 'Du hast 1918 die Seide deines Fallschirms für ein Brautkleid verschenkt.',
  zeichen_gebrochen: 'Du bist 1918 ohne Görings Zeichen aus der Reihe geflogen.', neuling_lebt: 'Du hast im Juli 1918 den jungen Leutnant Rehm gerettet.', neuling_tot: 'Leutnant Rehm ist im Juli 1918 neben dir gefallen.', schwarz_meldung: 'Du hast am 8. August 1918 als Erster die Tanks gemeldet.', schwarz_bruecke: 'Du hast am 8. August 1918 die Brücke bei Brie verteidigt.', gras_gesehen: 'Du hast am 8. August 1918 die eigene Infanterie im Gras sitzen sehen, bereit, sich zu ergeben.',
  boote_beschossen: 'Du hast im August 1918 auf ein wehrloses Boot geschossen.', boote_gewinkt: 'Du hast im August 1918 ein englisches Boot nach Holland entkommen lassen.', sprit_alte: 'Du hast im September 1918 die Erfahrensten mit dem letzten Sprit starten lassen.', sprit_alle: 'Du hast im September 1918 alle vier mit dem letzten Sprit nach Hause gebracht.', sprit_fehlt: 'Im September 1918 ist aus deiner Staffel einer nicht heimgekommen, weil der Sprit nicht reichte.',
  grippe_klara: 'Du hast 1918 die Schwester Klara aus Lille geflogen.', grippe_vogt: 'Du hast 1918 den kranken Soldaten Vogt aus Lille geflogen.', maschine_heil: 'Du hast deine Fokker im November 1918 heil nach Darmstadt gebracht.', maschine_klein: 'Du hast deine Fokker im November 1918 in Darmstadt zu Bruch geflogen.', kiste_gelandet: 'Du hast dem Bäcker Paulsen im Lager auf einer Kiste das Fliegen beigebracht.', kiste_umgefallen: 'Der Bäcker Paulsen ist im Lager mit einer Kiste abgestürzt.',
  achsel_vater: 'Dein Vater hat dir im November 1918 die Achselstücke abgeschnitten.', achsel_junge: 'Du hast deine Achselstücke 1918 einem Jungen für seine Sammlung gegeben.', achsel_durch: 'Dein Vater hat dich 1918 mit Achselstücken über die Brücke gelassen und dafür seine Armbinde abgelegt.', achsel_dran: 'Du bist im November 1918 mit Achselstücken durch halb Berlin gekommen.',
  scheune_ganz: 'Die versteckte Fokker liegt vollständig in der Scheune.', scheune_halb: 'Von der versteckten Fokker fehlen Teile, die habt ihr 1918 verbrannt.', scheune_gesehen: 'Ein Gendarm hat 1918 Licht in der Scheune gesehen.',
  bestochen: 'Du hast 1918 den Umschlag eines Fabrikanten genommen.', goering_geholfen: 'Du hast Göring einmal geholfen.', schwarzer_tag_nein: 'Du bist am 8. August 1918 nach dem vierten Start nicht mehr geflogen.',
},
einsaetze: {
  vergleich: { modul: 'flug', n: 'Vergleichsfliegen', art: 'Flug', wahl: ['Einsteigen. Zwei Maschinen, drei Prüfungen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Jemand zieht eine Stoppuhr auf …', probe: { stn: 'adl' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Januar 1918, wenn er Jagdflieger ist oder Maschinen erprobt.', meldet: 'nr9_riss', raffer: [
    { g: 5, aus: 'heim', w: 'nr9_riss', zahl: { steig_a: 21, kreis_a: 11, steig_b: 27, kreis_b: 15 }, t: 'Die Fokker steigt, ohne zu keuchen, und dreht auf dem Absatz. Die Nummer neun braucht für alles länger. Im Sturz, bei zweihundertzwanzig, reißt an ihrem Flügel die Leinwand. Du bringst sie herunter, ohne noch einmal eine Kurve zu fliegen, die nicht sein muss.' },
    { g: .5, aus: 'bruch', w: 'nr9_riss', zahl: { wunde: 1 }, t: 'Die Fokker steigt, ohne zu keuchen. Der Nummer neun reißt im Sturz die Leinwand vom Flügel. Du bringst sie fast bis zum Platz.' } ] },
  riesenflug: { modul: 'flug', n: 'Riesenflugzeug', art: 'Flug', wahl: ['Einsteigen. Vier Motoren, eine Bombe, kein Mond.', 'Die Nacht nur erzählen lassen.'], laedt: 'Achtzehn Räder setzen sich in Bewegung …', probe: { stn: 'nacht18' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 7. März 1918, wenn er Nachtbomber ist. Die Bombe auf Warrington Crescent hat jemand anderes geworfen, so oder so.', meldet: 'riese_bombe riese_see krueger_flickt', raffer: [
    { g: 4, aus: 'heim', w: 'riese_bombe, krueger_flickt', zahl: {}, t: 'Drei Stunden über Wolken, ohne Mond und ohne Meer. Der Funker sagt, wo ihr seid, und Krüger flickt mit seinem Hosenträger ein Ölrohr. Dann leuchten die Wolken von unten. Du drückst den Hebel, und eine davon wird rosa. Um halb vier findet ihr zwei Reihen Laternen im Nebel.' },
    { g: 2, aus: 'heim', w: 'riese_see, krueger_flickt', zahl: {}, t: 'Drei Stunden über Wolken, ohne Mond und ohne Meer. Als die Wolken von unten leuchten, sagt der Funker: London. Du siehst nichts und wirfst nichts auf nichts. Die Bombe fällt in die Nordsee. Im Heft steht, der Hebel habe geklemmt.' },
    { g: .5, aus: 'see', w: 'riese_bombe', zahl: { mottot: 2 }, t: 'Auf dem Heimweg bleiben zwei Motoren stehen, erst einer, dann der daneben. Mit zweien sinkt sie langsam, aber sie sinkt. Unter den Wolken ist nichts als Wasser.' },
    { g: .4, aus: 'gefangen', w: 'riese_see', zahl: { mottot: 2 }, t: 'Zwei Motoren bleiben stehen, noch über England. Du lässt die Bombe über dem Meer fallen, das sich dann als Fluss herausstellt, und suchst dir ein Feld.' },
    { g: 1, aus: 'bruch', w: 'riese_bombe, krueger_flickt', zahl: {}, t: 'Drei Stunden hin, eine rosa Wolke, vier Stunden zurück. Bei Gent liegt der Nebel bis in die Baumkronen. Ihr seht die Laternen, als ihr schon zwischen ihnen seid.' } ] },
  nebel: { modul: 'flug', n: 'Nebel an der Somme', art: 'Flug', wahl: ['Einsteigen und die Infanterie suchen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Von den Hallen sieht man nur die Dächer …', probe: { stn: 'sch18', kennt: 'egon' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag am 21. März 1918, wenn er Schlachtflieger ist. Die Höhe 107 fällt an diesem Tag in jedem Fall.', meldet: 'nebel_granaten nebel_zettel', raffer: [
    { g: 3, aus: 'heim', w: 'nebel_zettel', zahl: {}, t: 'Der Nebel liegt da wie ein Meer, und die Basilika von Saint-Quentin ragt heraus. Dreimal steigt eine weiße Leuchtkugel auf, jedes Mal weiter westlich. Nur in der Mitte steigt keine. Dort steht eine Höhe wie eine Insel, voller Engländer. Ihr werft den Zettel ab. Einer hebt ihn auf. Zwei Minuten ist Ruhe, dann schießen sie weiter.' },
    { g: 3, aus: 'heim', w: 'nebel_granaten', zahl: {}, t: 'Der Nebel liegt da wie ein Meer, und die Basilika von Saint-Quentin ragt heraus. Dreimal steigt eine weiße Leuchtkugel auf, jedes Mal weiter westlich. Nur in der Mitte steigt keine. Dort steht eine Höhe wie eine Insel, voller Engländer. Ihr werft alle vier Bündel. Danach schießen sie immer noch.' },
    { g: .7, aus: 'not', w: 'nebel_zettel', zahl: {}, t: 'Über der Höhe 107 bekommt der Motor einen Treffer. Ihr sinkt in den Nebel und seht den Boden, als die Räder ihn schon berühren.' },
    { g: .4, aus: 'bruch', w: 'nebel_granaten', zahl: { wunde: 1 }, t: 'Zu tief, im Nebel. Es gibt darin kein Unten, und dann gibt es doch eines.' },
    { g: .4, aus: 'gefangen', w: '', zahl: {}, t: 'Der Motor steht, und unter dem Nebel liegt ein Graben, der noch englisch ist.' } ] },
  stuhl: { modul: 'flug', n: 'Der 21. April', art: 'Flug', wahl: ['Einsteigen. Hinter der roten Maschine her.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Ostwind, sagt der Wetterfrosch und klopft an sein Glas …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag am 21. April 1918, wenn er zu Richthofens Geschwader gegangen ist. Was mit der roten Maschine geschieht, ist nicht zu ändern.', meldet: 'stuhl_gefolgt', raffer: [
    { g: 2, aus: 'heim', w: 'stuhl_gefolgt', zahl: {}, t: 'Camels, viele, und der Ostwind treibt den ganzen Kampf zu ihnen hinüber. Dann jagt die rote Maschine einem Einzelnen nach, tief über den Fluss. Du fliegst hinterher, durch das Feuer aus den Gräben. Du siehst, wie ihre Nase hochgeht. Du siehst sie landen. Und niemand steigt aus.' },
    { g: 3, aus: 'heim', w: '', zahl: {}, t: 'Camels, viele, und der Ostwind treibt den ganzen Kampf zu ihnen hinüber. Dann jagt die rote Maschine einem Einzelnen nach, tief über den Fluss. Du drehst ab, wie er es dich gelehrt hat. Sie verschwindet hinter einem Hügel, und du wartest darauf, dass sie wieder hochkommt.' },
    { g: .6, aus: 'not', w: 'stuhl_gefolgt', zahl: {}, t: 'Du fliegst der roten Maschine nach, bis dein eigener Motor getroffen ist. Der Wind steht gegen dich. Du schaffst es gerade eben über die Gräben.' },
    { g: .3, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Im Kampf mit den Camels fällt dein Motor aus. Der Trichter, in dem du landest, war schon vor dir da.' },
    { g: .4, aus: 'gefangen', w: 'stuhl_gefolgt', zahl: {}, t: 'Du fliegst der roten Maschine nach, zu weit und zu tief. Der Ostwind hält dich drüben fest.' } ] },
  packen: { modul: 'flug', n: 'Zwanzig Leinen', art: 'Handwerk', wahl: ['Ihn selbst packen.', 'Nur erzählen lassen, wie es ausgeht.'], laedt: 'Otto wischt den Tisch ab, zum zweiten Mal …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tisch im Juli 1918, wenn er Jagdflieger ist. Zwei Wochen später braucht er den Schirm.', meldet: 'schirm_gut schirm_eilig', raffer: [
    { g: 3, aus: 'gut', w: 'schirm_gut', zahl: {}, t: 'Du entwirrst zwanzig Leinen, bis keine mehr über der anderen liegt. Du streichst die Seide glatt, von links, von rechts, wie beim Bettenmachen. Dreimal legst du den Reißfaden herum.' },
    { g: 2, aus: 'eilig', w: 'schirm_eilig', zahl: {}, t: 'Bei der zwölften Leine werfen sie draußen die Motoren an. Du faltest, was sich falten lässt, und setzt dich auf den Sack, damit er zugeht.' } ] },
  aussteigen: { modul: 'flug', n: 'Aussteigen', art: 'Flug', wahl: ['Einsteigen, mit dem Schirm im Kreuz.', 'Den Mittag nur erzählen lassen.'], laedt: 'Das Blech ist so heiß, dass man es nicht anfassen kann …', probe: { stn: 'jg1', hat: 'schirm_gut' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag im Juli 1918, wenn er Jagdflieger ist. Wie der Schirm aufgeht, hängt davon ab, wie er ihn gepackt hat.', meldet: 'gesprungen geblieben schirm_gruss schirm_nass', raffer: [
    { g: 4, aus: 'gesprungen', w: 'gesprungen, schirm_gruss', zahl: {}, t: 'Es riecht nach Streichhölzern, nach sehr vielen Streichhölzern. Dann brennt der Kasten mit der Munition. Du steigst auf den Sitz und lässt los. Es reißt, es wird still, und über dir steht etwas Großes, Weißes. Der Gegner fliegt heran, sieht es sich an und winkt.' },
    { g: 1, aus: 'nass', w: 'gesprungen, schirm_nass', zahl: {}, t: 'Der Kasten mit der Munition brennt, von selbst, in der Hitze. Du springst. Der Schirm geht auf, trägt dich über drei Dörfer und setzt dich mitten in den Fluss.' },
    { g: 1.5, aus: 'sitzen', w: 'geblieben', zahl: { wunde: 1 }, t: 'Der Kasten mit der Munition brennt. Du könntest springen. Du bleibst sitzen, legst die Maschine auf die Seite, damit die Flammen nach rechts schlagen, und setzt sie auf ein Stoppelfeld.' },
    { g: .4, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Der Kasten mit der Munition brennt. Zum Springen bist du zu tief. Den Rest macht der Rauch.' } ] },
  zeichen: { modul: 'flug', n: 'Der neue Kommandeur', art: 'Flug', wahl: ['Einsteigen und an seinem Flügel bleiben. Vorerst.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Ein Motor springt an, beim vierten Mal …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im Juli 1918, wenn er im Jagdgeschwader I fliegt.', meldet: 'zeichen_gebrochen neuling_lebt neuling_tot', raffer: [
    { g: 3, aus: 'heim', w: 'zeichen_gebrochen, neuling_lebt', zahl: {}, t: 'Drei Zweisitzer unter euch, und er hebt die Hand: warten. Der kleine Rehm wartet nicht. Zwei Spads fallen aus der Sonne, beide auf ihn. Du verlässt die Reihe, ohne rotes Licht. Als es endlich rot wird, hängt Rehm schon an deinem Flügel, mit Löchern im Ärmel.' },
    { g: 2, aus: 'heim', w: 'neuling_tot', zahl: {}, t: 'Drei Zweisitzer unter euch, und er hebt die Hand: warten. Der kleine Rehm wartet nicht. Zwei Spads fallen aus der Sonne, beide auf ihn. Du hältst deinen Platz, wie befohlen. Rehm sieht herüber, solange er noch kann. Dann kommt das rote Licht.' },
    { g: .4, aus: 'not', w: 'zeichen_gebrochen, neuling_lebt', zahl: {}, t: 'Rehm bricht aus, und du holst ihn heraus. Eine der Spads trifft deinen Kühler. Du findest ein Feld.' },
    { g: .3, aus: 'bruch', w: 'zeichen_gebrochen, neuling_lebt', zahl: { wunde: 1 }, t: 'Rehm bricht aus, und du holst ihn heraus. Danach bleibt für dich nicht mehr viel Flugzeug übrig.' },
    { g: .3, aus: 'gefangen', w: 'zeichen_gebrochen, neuling_lebt', zahl: {}, t: 'Rehm bricht aus, und du holst ihn heraus. Dein Motor steht, und das nächste Feld liegt auf der falschen Seite.' } ] },
  schwarz: { modul: 'flug', n: 'Der schwarze Tag', art: 'Flug', wahl: ['Einsteigen. Und noch einmal, und noch einmal.', 'Den Tag nur erzählen lassen.'], laedt: 'Im Nebel laufen Motoren, und es sind nicht eure …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 8. August 1918, wo immer er an der Front fliegt. Der Tag geht jedes Mal gleich aus.', meldet: 'schwarz_meldung schwarz_bruecke gras_gesehen', raffer: [
    { g: 4, aus: 'heim', w: 'schwarz_meldung, schwarz_bruecke, gras_gesehen', zahl: {}, t: 'Erster Start: Nebel, und darin Ketten, elf Tanks auf einem Feld. Zweiter Start: Zweisitzer über der Brücke bei Brie, einer nach dem anderen. Dritter Start: Du schläfst im Sitzen ein, und neben dir fällt der Letzte aus deiner Kette. Vierter Start, allein, im Abendlicht: Im Gras sitzt die eigene Infanterie, die Gewehre zusammengestellt, und wartet.' },
    { g: 2, aus: 'heim', w: 'schwarz_meldung, gras_gesehen', zahl: {}, t: 'Erster Start: Nebel, und darin Ketten. Zweiter Start: Die Zweisitzer kommen schneller, als ihr sie vertreiben könnt. Dritter Start: Du wachst auf, weil der Motor anders klingt. Vierter Start, allein: Im Gras sitzt die eigene Infanterie, die Gewehre zusammengestellt, und wartet.' },
    { g: .6, aus: 'not', w: 'schwarz_meldung', zahl: {}, t: 'Dreimal startest du. Beim dritten Mal trifft eine Camel deinen Motor, und du landest auf der Straße, neben allen anderen, die zurückgehen.' },
    { g: .4, aus: 'bruch', w: 'schwarz_meldung, gras_gesehen', zahl: { wunde: 1 }, t: 'Vier Starts. Bei der letzten Landung fallen dir die Augen zu, eine Sekunde zu früh.' },
    { g: .5, aus: 'gefangen', w: 'schwarz_meldung', zahl: {}, t: 'Beim dritten Start fällt dein Motor aus. Das Feld, auf dem du landest, war am Morgen noch deutsch.' } ] },
  schnell: { modul: 'flug', n: 'Schnellboote', art: 'Flug', wahl: ['Einsteigen. Sechs weiße Striche vor Ameland.', 'Den Morgen nur erzählen lassen.'], laedt: 'Carstens zählt die Trommeln und verzählt sich absichtlich …', probe: { stn: 'mar18' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen am 11. August 1918, wenn er zu den Seefliegern nach Borkum gegangen ist.', meldet: 'boote_beschossen boote_gewinkt', raffer: [
    { g: 3, aus: 'heim', w: 'boote_gewinkt', zahl: {}, t: 'Sechs Boote, vierzig Knoten, und jedes schießt. Nach einer halben Stunde haben sie keine Munition mehr, dann kein Benzin. Auf dem letzten steht einer und schwenkt sein Hemd. Du zeigst nach Süden, wo Holland liegt. Sie paddeln mit den Bodenbrettern.' },
    { g: 1.5, aus: 'heim', w: 'boote_beschossen', zahl: {}, t: 'Sechs Boote, vierzig Knoten, und jedes schießt. Nach einer halben Stunde haben sie keine Munition mehr, dann kein Benzin. Auf dem letzten steht einer und schwenkt sein Hemd. Du fliegst noch einmal an.' },
    { g: .5, aus: 'not', w: '', zahl: {}, t: 'Eins der Boote trifft deinen Motor. Du setzt die Maschine auf das glatteste Wasser deines Lebens und wartest.' },
    { g: .3, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Das Wasser ist so glatt, dass du es für Himmel hältst. Einen Augenblick lang ist es beides.' } ] },
  sprit: { modul: 'flug', n: 'Sprit für eine Stunde', art: 'Flug', wahl: ['Einsteigen und die vier anführen.', 'Die Stunde nur erzählen lassen.'], laedt: 'Otto kippt das Fass, bis der letzte Tropfen fällt …', probe: { stn: 'jas18' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Stunde im September 1918, wenn er eine eigene Staffel führt.', meldet: 'sprit_alle sprit_fehlt', raffer: [
    { g: 3, aus: 'heim', w: 'sprit_alle', zahl: {}, t: 'Fünf Maschinen, drei Zweisitzer, dann Spads von oben. Nach zwei Minuten gibst du das grüne Zeichen, zu früh, findet einer. Über dem Kamm zählst du: eins, zwei, drei, vier. Dein Motor bleibt stehen, als die Räder schon rollen.' },
    { g: 2, aus: 'heim', w: 'sprit_fehlt', zahl: { verloren: 1 }, t: 'Fünf Maschinen, drei Zweisitzer, dann Spads von oben. Eine Minute zu lange bleibt ihr im Kampf. Auf dem Heimweg stehen die Propeller, erst einer, dann noch einer. Nicht alle kommen über den Kamm.' },
    { g: .5, aus: 'not', w: 'sprit_alle', zahl: {}, t: 'Vier bringst du nach Hause. Für dich reicht es bis zu einer Wiese.' },
    { g: .3, aus: 'bruch', w: 'sprit_fehlt', zahl: { wunde: 1, verloren: 1 }, t: 'Der Tank ist leer, der Wald kommt näher, und unter dir ist kein einziges gerades Stück Land.' },
    { g: .3, aus: 'gefangen', w: 'sprit_fehlt', zahl: { verloren: 1 }, t: 'Der Kamm ist vier Kilometer weit weg. Du hast Sprit für drei.' } ] },
  fieber: { modul: 'flug', n: 'Neununddreißig Grad', art: 'Flug', wahl: ['Einsteigen. Immer die Bahn entlang.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Das Thermometer steigt schneller als die Maschine …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Oktober 1918, wenn er im Westen fliegt und nicht liegen bleibt.', meldet: 'grippe_klara grippe_vogt', raffer: [
    { g: 3, aus: 'heim', w: 'grippe_vogt', zahl: {}, t: 'Der Horizont atmet. Neben dir fliegt eine gelbe Taube von 1911, und deine Mutter ruft zum Essen. Du hältst dich an die Bahnlinie. Der Arzt lädt dir einen Jungen ein, achtzehn, die halbe Lunge voll. Auf dem Rückweg sagst du ihm die Zündfolge eines Umlaufmotors auf, bis ihr beide wieder unten seid.' },
    { g: 2, aus: 'heim', w: 'grippe_klara', zahl: {}, t: 'Der Horizont atmet. Neben dir fliegt eine gelbe Taube von 1911, und deine Mutter ruft zum Essen. Du hältst dich an die Bahnlinie. Der Arzt zeigt auf einen Jungen, aber neben der Trage hält sich eine Schwester am Zeltpfosten fest, mit blauen Lippen. Du nimmst sie mit.' },
    { g: .7, aus: 'not', w: 'grippe_vogt', zahl: {}, t: 'Hin geht es. Auf dem Rückweg zählst du fünf Kirchtürme, wo einer sein sollte, und landest neben allen fünf.' },
    { g: .4, aus: 'bruch', w: 'grippe_klara', zahl: { wunde: 1 }, t: 'Hin geht es. Auf dem Rückweg siehst du zwei Wiesen. Die linke gab es nicht.' },
    { g: .2, aus: 'gefangen', w: '', zahl: {}, t: 'Eine gelbe Taube fliegt vor dir her, und du folgst ihr. Es gibt sie nicht. Die Gräben unter dir gibt es schon.' } ] },
  letzter: { modul: 'flug', n: 'Der letzte Luftsieg', art: 'Flug', wahl: ['Einsteigen. Noch eine Runde.', 'Den Abend nur erzählen lassen.'], laedt: 'Es regnet auf die Zelte, und niemand spannt sie nach …', probe: { stn: 'jg1' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend in den letzten Tagen des Krieges, wenn er dann noch Jagdflieger ist.', meldet: 'letzter_sieg letzter_verschont', raffer: [
    { g: 3, aus: 'heim', w: 'letzter_verschont', zahl: {}, t: 'Eine einzelne Spad kommt aus dem Dunst. Ihr kurbelt eine halbe Minute, dann schlägt der andere mit der Faust auf sein Gewehr. Es klemmt. Er dreht ab und zeigt dir die ganze Breite seiner Maschine. Du hältst die Hand hinaus. Er kommt neben dich, hebt zwei Finger an die Haube und fliegt heim.' },
    { g: 2, aus: 'heim', w: 'letzter_sieg', zahl: { siege: 1 }, t: 'Eine einzelne Spad kommt aus dem Dunst. Ihr kurbelt eine halbe Minute, dann schlägt der andere mit der Faust auf sein Gewehr. Es klemmt. Er dreht ab und zeigt dir die ganze Breite seiner Maschine. Du schießt. Er fällt ohne Rauch.' },
    { g: .4, aus: 'not', w: 'letzter_verschont', zahl: {}, t: 'Der andere trifft deinen Motor, dann klemmt sein Gewehr. Ihr seht euch an. Dann fliegt jeder heim, so weit er kommt.' },
    { g: .3, aus: 'bruch', w: '', zahl: { wunde: 1 }, t: 'Der andere trifft, bevor sein Gewehr klemmt. Von da an hast du genug mit dir selbst zu tun.' },
    { g: .3, aus: 'gefangen', w: '', zahl: {}, t: 'Der andere trifft deinen Motor. Du landest zwischen Leuten, die Kaugummi kauen.' } ] },
  uebergabe: { modul: 'flug', n: 'Übergabe', art: 'Flug', wahl: ['Einsteigen, zum letzten Mal.', 'Den Flug nur erzählen lassen.'], laedt: 'Zum ersten Mal lädt niemand die Gewehre …', probe: { stn: 'abst' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Flug im November 1918. Ob er sie heil abliefern will oder nicht, hat er da schon entschieden.', meldet: 'maschine_heil maschine_klein', raffer: [
    { g: 4, aus: 'heil', w: 'maschine_heil', zahl: {}, t: 'Keiner schießt, und du drehst dich trotzdem alle zehn Sekunden um. Unter dir geht das Heer nach Osten, dann kommt der Rhein. Vor dir setzt einer mit Absicht so hart auf, dass die Räder wegfliegen. Du kommst sauber herein. Sie rollt aus, als wüsste sie von nichts.' },
    { g: 4, aus: 'klein', w: 'maschine_klein', zahl: {}, t: 'Keiner schießt, und du drehst dich trotzdem alle zehn Sekunden um. Unter dir geht das Heer nach Osten, dann kommt der Rhein. Über dem Platz lässt du sie durchsacken. Es kracht, sie dreht sich, und der Propeller steckt im Rasen wie ein Kreuz.' },
    { g: .7, aus: 'not', w: '', zahl: {}, t: 'Der Sprit war gestreckt, womit, weiß keiner. Über der Eifel hustet sie noch zweimal.' } ] },
  landmaschine: { modul: 'flug', n: 'Landmaschine', art: 'Handwerk', wahl: ['Anpacken. Alles muss unter das Heu.', 'Die Nacht nur erzählen lassen.'], laedt: 'Willi hängt ein Tuch vor das Fenster …', probe: { stn: 'abst', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Winter 1918. Was unter dem Heu liegt, braucht er noch einmal, viele Jahre später.', meldet: 'scheune_ganz scheune_halb scheune_gesehen', raffer: [
    { g: 3, aus: 'ganz', w: 'scheune_ganz', zahl: { fehlt: 0 }, t: 'Der Oberflügel ist acht Meter lang und aus einem Stück. Ihr dreht ihn, hebt ihn, flucht und dreht ihn wieder. Zweimal löscht Willi die Laterne, weil draußen Stiefel gehen. Um vier liegt sie vollständig zwischen den Balken, wie eine sehr große Uhr in ihrem Kasten.' },
    { g: 1.5, aus: 'halb', w: 'scheune_halb', zahl: { fehlt: 2 }, t: 'Der Oberflügel ist acht Meter lang und aus einem Stück. Als er endlich liegt, ist für anderes kein Platz mehr. Um vier müsst ihr aufhören.' },
    { g: .6, aus: 'ganz', w: 'scheune_ganz, scheune_gesehen', zahl: { fehlt: 0 }, t: 'Um drei klopft der Gendarm. Er hat Licht gesehen. Willi geht hinaus und redet mit ihm sehr lange über eine kranke Kuh. Um vier liegt trotzdem alles.' } ] },
  kiste: { modul: 'flug', n: 'Der Flug auf der Kiste', art: 'Handwerk', wahl: ['Paulsen das Fliegen beibringen.', 'Den Abend nur erzählen lassen.'], laedt: 'Jemand malt mit Kreide einen Wasserturm an die Wand …', probe: { stn: 'lag18' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Lager in Yorkshire, wenn er in Gefangenschaft geraten ist.', meldet: 'kiste_gelandet kiste_umgefallen', raffer: [
    { g: 3, aus: 'gelandet', w: 'kiste_gelandet', zahl: {}, t: 'Paulsen sitzt auf einer Kiste, einen Besenstiel zwischen den Knien, und du rufst: Ziehen! Drücken! Du kippst ihn, das ist die Böe. Er schreit nach seiner Frau. Dann legt er sich zum ersten Mal richtig in die Kurve und wird ganz still. Er landet so sanft, dass er nicht aufstehen will.' },
    { g: 1.5, aus: 'zerschellt', w: 'kiste_umgefallen', zahl: {}, t: 'Paulsen sitzt auf einer Kiste, einen Besenstiel zwischen den Knien, und du rufst: Ziehen! Drücken! Er zieht, als er drücken soll. Dann liegt er unter der Kiste.' } ] },
  achsel: { modul: 'boden', n: 'Achselstücke', art: 'zu Fuß', wahl: ['Losgehen. Du führst Hannes selbst, ohne Waffe.', 'Den Weg nur erzählen lassen.'], laedt: 'Die letzte Hochbahn fährt ohne dich weiter …', probe: { stn: 'abst', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im November 1918, wenn er nicht in Gefangenschaft ist.', meldet: 'achselstuecke achselstuecke_gerissen achsel_vater achsel_junge achsel_durch achsel_dran', raffer: [
    { g: 2.5, aus: 'heim', w: 'achselstuecke', zahl: {}, t: 'Vor dem Schlesischen Tor halten sie den Dritten in fünf Minuten an. Du gehst durch eine Toreinfahrt in den Hof, stellst dich hinter eine Teppichstange und nimmst dein Taschenmesser. Danach gehst du mitten auf der Straße. Keiner sieht dich an. Das ist auch etwas, woran du dich gewöhnen musst.' },
    { g: 1.5, aus: 'heim', w: 'achselstuecke, achsel_junge', zahl: {}, t: 'In einem Hof sitzt ein Junge mit einer Zigarrenkiste voller Achselstücke, nach Rang sortiert. Flieger hat er noch keinen. Du gibst sie ihm. Er hat sogar eine Schere. Danach gehst du mitten auf der Straße.' },
    { g: 2, aus: 'heim', w: 'achselstuecke, achsel_vater', zahl: {}, t: 'Du gehst durch Höfe und über Schleusentore, bis zur zweiten Brücke. Dort steht am Feuerkorb ein Mann in Zivil, eine rote Binde am Arm und eine Schere in der Hand. Es ist dein Vater. Du gehst einen Schritt auf ihn zu, damit er herankommt. Er schneidet sorgfältig, dicht am Stoff.' },
    { g: 1, aus: 'heim', w: 'achsel_durch, achsel_dran', zahl: {}, t: 'An der zweiten Brücke steht dein Vater am Feuerkorb, eine rote Binde am Arm. „Ich bin dein Sohn“, sagst du. „Lass mich durch.“ Er tritt zur Seite. Als du vorbeigehst, nimmt er die Binde ab.' },
    { g: .8, aus: 'heim', w: 'achsel_dran', zahl: {}, t: 'Du gehst durch Höfe und Toreinfahrten, wartest hinter einem Lastwagen, kriechst über einen Kahn und balancierst über ein Wehr. Kein Mensch sieht dich. Du bist in deiner eigenen Straße gewesen wie in einem fremden Graben.' },
    { g: 2, aus: 'gefasst', w: 'achselstuecke_gerissen', zahl: {}, t: 'Du gehst geradeaus, die Schlesische Straße hinunter, weil das dein Weg ist, seit du laufen kannst. Bis zur ersten Laterne kommst du.' } ] },
},
stationen: {
jg1: { n: 'Jagdgeschwader I', zeit: '1918-01..1918-11-08', ort: 'Cappy', bei: 'front1 jagd1 flug soldat', tuer: 'Zu Richthofens Geschwader.', ruf: 'Fünfzig bunte Maschinen, die Zeitungen nennen es den Fliegenden Zirkus. Ihr seid immer dort, wo es am schlimmsten ist.', wenn: 'siege >= 3 | stn = richt | stn = boel', dann: 'ruf_presse +1', weiter: 'abst zerst verw lag18', zuege: 3, t: `
@ flugplatz | dreidecker 66 66 s120 boden steht | richthofen l nah schirm | du ml
> Zelte, bunte Maschinen, Pressefotos. Richthofen fliegt vorn, und wer dicht hinter ihm bleibt, kommt öfter zurück als andere. Abends redet er über Pferde. Über Siege reden die Fotografen.`, weg: `
@ flugplatz regen | offizier l +brief | du mr leder barhaupt | doppel 72 64 s100 boden steht
> Am 9. November dankt der Kaiser ab, am 11. schweigen die Kanonen. Ihr sitzt bei Darmstadt auf einem nassen Platz, und zwischen den Zelten wird es zum ersten Mal still. Dann kommt der Befehl: Alle Fokker D.VII sind dem Feind heil zu übergeben. Kein anderes Flugzeug steht namentlich im Waffenstillstand.
offizier: Heil, steht hier. Von einer harten Landung steht nichts da.
> Er sieht dich dabei nicht an. Draußen lassen die Ersten schon die Motoren an.
{wenn frei.verw}> Der Arzt hat noch einen Platz im Lazarettzug nach Berlin. Du müsstest nur Ja sagen.
?? Was machst du mit deiner Maschine?` },
jas18: { n: 'Staffelführer', zeit: '1918-01..1918-11-08', ort: 'Laon', bei: 'front1 jagd1 flug soldat', tuer: 'Eine eigene Jagdstaffel führen.', ruf: 'Elf Mann hören auf dich. Jeden Abend schreibst du auf, wer am Morgen mitfliegt.', dann: 'orden +1, ruf_truppe +1', weiter: 'abst zerst rat verw lag18', zuege: 3, t: `
@ zelt nacht +tisch | du ml +buch schirm | flieger r angst barhaupt | flieger 68 weit barhaupt
> Du bist [alter < 20 ? neunzehn | zwanzig] und führst elf Mann. Am Abend liest du die Liste für morgen vor. Wer deinen Blick sucht, will nicht fliegen, und wer ihn meidet, auch nicht.`, weg: `
@ messe abend | offizier l muede | du mr feldgrau barhaupt | flieger r
> Am 11. November um elf Uhr ist es vorbei. Um zwölf stehen deine Leute vor dir, sieben sind es noch, und warten darauf, dass du sagst, wie es weitergeht. Das hat noch nie jemand gefragt.
offizier: Die Maschinen sollen heil an die Amerikaner gehen. Mit Quittung. Bei der Nachbarstaffel machen sie lieber Kleinholz daraus.
{wenn frei.rat}flieger: Und in Kiel wählen sie Soldatenräte. Die Leute würden Sie wählen, Herr Leutnant.
{wenn frei.verw}> Und da ist noch der Lazarettzug. Seit Tagen zittert dir die Hand, wenn niemand hinsieht.
?? Wie geht es für dich weiter?` },
nacht18: { n: 'Nachtbomber', zeit: '1918-01..1918-11-08', ort: 'Gent', bei: 'front1 bomben1 flug soldat', tuer: 'Bei den Nachtbombern bleiben.', ruf: 'London und Paris im Dunkeln. Gefährlicher als die Flak ist der Weg nach Hause.', dann: 'blind +1', weiter: 'abst rat verw lag18', t: `
@ luft nacht | gotha 54 54 s210 g-22 | scheinwerfer 78 104
> Am Tag wäre es Selbstmord. Bei Nacht ist es ein Rechenfehler, der jeden zehnten trifft.`, weg: `
@ flugplatz nacht | offizier l | du mr leder barhaupt | gotha 72 60 s160 boden steht
> Am 10. November steht eure Maschine beladen am Start. Um Mitternacht kommt ein Radfahrer mit einem Zettel, und ihr ladet die Bomben wieder aus. Es ist das erste Mal, dass keiner dabei flucht.
offizier: Die Bomber gehen an die Belgier. Heil, vollgetankt und mit Unterschrift.
{wenn frei.rat}> Deine Leute hören gar nicht mehr zu. Sie haben eine rote Fahne an den Kühler gebunden und wollen nach Kiel, wo Soldaten jetzt eigene Räte wählen. Sie fragen, ob du mitkommst.
{wenn frei.verw}> Der Arzt sagt, für dich fährt morgen ein Lazarettzug.
?? Wie hört der Krieg für dich auf?` },
sch18: { n: 'Schlachtstaffel', zeit: '1918-01..1918-11-08', ort: 'Saint-Quentin', bei: 'front1 aufkl1 flug soldat', tuer: 'Vor der eigenen Infanterie herfliegen.', ruf: 'Tiefflug in der großen Frühjahrsoffensive. Unten laufen die eigenen Leute, und sie kommen weiter als je zuvor.', dann: 'nerven +1', weiter: 'abst zerst rat verw lag18', zuege: 3, t: `
@ front | doppel 40 26 s130 g-20 | doppel 74 36 s110 g-20 | soldat 30 weit helm geht | soldat 40 weit helm geht
> Den Winter über übt ihr an alten Gräben. Im März soll sie kommen, die große Offensive, und ihr sollt so tief fliegen, dass die eigenen Leute die Köpfe einziehen.`, weg: `
@ zelt regen | offizier l | du mr leder barhaupt | landser r weit
> Im März seid ihr den eigenen Leuten vorausgeflogen, im Nebel. Im Sommer habt ihr dieselben Straßen in der anderen Richtung gesehen, und im November fliegt ihr nur noch rückwärts. Am 11. um elf Uhr steigt unten jemand aus dem Graben, bleibt aufrecht stehen und wird nicht erschossen. So erfährst du es, aus zehn Metern Höhe.
offizier: Maschinen heil abliefern. Befehl. Die Hälfte der Staffel will sie lieber kaputtlanden.
{wenn frei.rat}> Beim Tross haben sie einen Soldatenrat gewählt. Der ist jetzt zuständig für Brot, Züge und die Frage, wer noch Befehle gibt. Dein Name steht auf dem Zettel.
{wenn frei.verw}> Und am Bahnhof steht ein Lazarettzug, in dem es warm ist.
?? Wie hört der Krieg für dich auf?` },
mar18: { n: 'Seeflieger 1918', zeit: '1918-01..1918-11-08', ort: 'Borkum', bei: 'front1 aufkl1 flug soldat', tuer: 'Zurück zu den Seefliegern.', ruf: 'Patrouille über der Nordsee, von der Insel Borkum aus. Der Krieg ist hier vor allem Warten.', weiter: 'abst rat verw lag18', t: `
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
> Hier landet alles, was sich jemand ausgedacht hat, bevor es an die Front darf. Du fliegst es und schreibst auf, was es taugt. Auf den Gängen warten Fabrikanten, und jeder hat Zigarren dabei.`, weg: `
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
abst: { n: 'Maschine abgeliefert', zeit: '1918-11-10..1919-01', ort: 'Auf dem Rückweg', bei: 'heimkehr', tuer: 'Die Maschine heil abliefern, wie es im Waffenstillstand steht.', ruf: 'Du übergibst dein Flugzeug den Siegern und bekommst eine Quittung.', weiter: 'post balt poli schm arb', t: `
@ flugplatz regen | doppel 60 66 s120 boden steht | doppel 82 58 s70 boden steht | feldwebel l +buch | du r leder barhaupt
> Die Maschinen stehen noch einmal in einer Reihe und werden gewaschen. Ein Feldwebel geht mit einer Liste daran entlang und schreibt Nummern auf. Hinter ihm wird geheizt, mit Propellern.
> Zum ersten Mal seit vier Jahren fragt dich morgens niemand, ob du fliegst.`, weg: `
@ bahnhof regen | feldwebel l +buch | koffer 60 92 s70 | du mr feldgrau barhaupt | landser r weit
> Im Januar wirst du entlassen: fünfzig Mark, ein Anzug aus Ersatzstoff, eine Fahrkarte nach Berlin. Du bist zwanzig und hast nichts gelernt außer Fliegen, und das ist Deutschland jetzt so gut wie verboten.
> Auf dem Bahnhof hängen Zettel, einer über dem anderen. Eine neue Firma will Post fliegen und sucht Piloten. Die Polizei stellt eine Fliegerstaffel auf. Ein Freikorps wirbt für das Baltikum und verspricht Land. Und ein Mann ohne Namen fragt leise, ob du auch nachts landen kannst.
feldwebel: Beruf? Ich muss hier etwas hineinschreiben.
?? Was wird aus dir?` },
zerst: { n: 'Maschine zerstört', zeit: '1918-11-10..1919-01', ort: 'Auf dem Rückweg', bei: 'heimkehr', tuer: 'Die Maschine bei der Landung zu Bruch fliegen.', ruf: 'Die halbe Staffel macht es so. Lieber Kleinholz als eine Übergabe an den Feind.', dann: 'ruf_truppe +2, nerven +1', weiter: 'balt poli schm arb', t: `
@ flugplatz | doppel 64 70 s140 boden steht kaputt n-24 r16 | flieger l lacht | offizier r +buch helm
> Die Ersten sind schon vorausgeflogen, und man erzählt sich, wie der Platz aussieht, auf dem sie gelandet sind: wie ein Holzlager. Einer nach dem anderen setzt mit Absicht zu hart auf. Ein Offizier mit Liste schreibt auf, wer es war, und gibt dann das Schreiben auf.`, weg: `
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
{ id: 'vergleich', ort: 'Adlershof', art: 'fest', zeit: '1918-01-21..1918-02-02', bei: 'adl jg1 jas18', t: `
# Vergleichsfliegen
@ flugplatz schnee | herr l nah reicht froh +umschlag | major ml +buch | doppel 74 64 s110 boden steht | du r leder
> Adlershof bei Berlin, Ende Januar 1918. Die Front braucht einen neuen Jäger, und zum ersten Mal dürfen die mitreden, die ihn fliegen müssen. [stn = adl ? Du fliegst hier jeden Tag, aber heute steht jemand mit einer Stoppuhr daneben. | Aus jeder Jagdstaffel ist einer gekommen. Für deine bist du es.]
major: Drei Prüfungen: steigen, kreisen, stürzen. Zwei Maschinen. Schreiben Sie auf, was stimmt, und nicht, was im Prospekt steht.
> Die erste ist ein Entwurf von Fokker. Sie hat Flächen, dick wie Matratzen, und keinen einzigen Draht. Die zweite trägt eine große Neun auf dem Rumpf. Daneben steht ihr Fabrikant, mit Zigarre, und legt dir einen Umschlag auf den Flügel.
herr: Zehn Stundenkilometer schneller als die andere. Schreiben Sie „wendig“, mehr verlange ich gar nicht.
! vergleich
:heim
@ halle +tisch | herr l nah spricht +umschlag | major m +buch | du r leder barhaupt
> Auf dem Tisch liegen die Zahlen. Fokkers Maschine: 150 Meter hoch in §steig_a Sekunden, einmal im Kreis in §kreis_a. Die Nummer neun: §steig_b und §kreis_b. Und im Sturz ist ihr eine Bahn Leinwand vom Flügel gegangen, so lang wie ein Bettlaken.
> Der Fabrikant hat das Bettlaken eingesammelt und unter den Arm geklemmt.
herr: Der Leim war von gestern. So etwas schreibt man doch nicht hinein.
-> frage
:bruch
{dann nerven +1}
@ flugplatz schnee | bruch 66 82 s100 | herr l spricht +umschlag | major ml +buch | du r leder barhaupt muede
> Du sitzt auf einer Kiste, und jemand hat dir eine Decke umgelegt. Auf dem Schnee liegt, was einmal eine Maschine war. Der Fabrikant geht darum herum, als suche er einen Knopf.
herr: Das sagt über die Maschine gar nichts. Das war der Wind.
:frage
?? Der Umschlag liegt wieder neben deinem Ellbogen. Der Major hält dir den Federhalter hin. Was schreibst du über die Nummer neun?
? „Wendig.“ Und du nimmst den Umschlag. {geld +2, bestochen #umschlag}
?> Ein paar Stück werden zur Probe bestellt. Im Sommer reißt bei einer Nachbarstaffel im Sturz eine Bespannung ab. Der Mann war neunzehn.
? Was stimmt: Auf ihren Flügel ist kein Verlass. {motor +1, ruf_truppe +1}
?> Der Fabrikant nimmt den Umschlag wieder an sich und streicht ihn glatt. „Schade“, sagt er. „Sie hätten einen Freund gehabt.“
> Bestellt wird die andere, vierhundert Stück. Unter „Bemerkungen“ steht, der Rumpf sei zu kurz. Fokker schneidet ihn über Nacht auseinander und setzt ein Stück ein. Im Frühling kommt sie an die Front und heißt D.VII.
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Das Vergleichsfliegen fand Ende Januar 1918 in Adlershof statt, erstmals mit Fliegern von der Front. Fokkers Entwurf V 11 war im Sturz tückisch, bis er Rumpf und Flosse verlängerte. Er gewann und bekam einen Auftrag über vierhundert Stück. Die Fokker D.VII gilt als der beste Jäger des Ersten Weltkriegs. Die Nummer neun, ihr Fabrikant und der Umschlag sind erfunden. Dass Fabrikanten sich um die Flieger bemühten, mit Hotelzimmern, Sekt und Geschenken, ist es nicht.
` },
{ id: 'riesenflug', ort: 'Bei Gent', art: 'fest', zeit: '1918-03-07', bei: 'nacht18', t: `
# Riesenflugzeug
@ flugplatz nacht mondlos | gotha 66 56 s210 boden steht | krueger l nah +lampe | funker18 ml | du r leder haube
> 7. März 1918, kurz vor acht Uhr abends. Man hat dich für diese Nacht ausgeliehen. Das Flugzeug vor dir hat achtzehn Räder und ist breiter als das Haus, in dem du geboren bist. Es heißt auch so: Riesenflugzeug.
krueger: Vier Motoren, Herr Leutnant. Zwei links, zwei rechts. Dazwischen sitze ich, dahinter der Pietsch. Wenn Sie etwas wollen, stellen Sie den Zeiger. Hören tun wir da draußen nichts.
> Unter dem Rumpf hängt eine einzige Bombe. Sie wiegt tausend Kilo. Daneben steht einer und malt mit Kreide ein Gesicht darauf, und keiner lacht.
funker18: Kein Mond heute und Wolken bis obenhin. Wir sehen nichts, und die sehen uns nicht. Ich frage zwei Stationen in Flandern, wo wir sind, und die sagen es mir.
! riesenflug
:heim
@ flugplatz nacht mondlos | gotha 66 58 s200 boden steht | krueger l nah muede | funker18 ml muede +buch | du r leder barhaupt muede
> Halb vier Uhr früh. Fünfzig Mann lassen ihre Laternen sinken. Als der letzte Motor steht, hörst du nichts mehr, auch nicht, was Krüger sagt. Du siehst nur, dass er seine Hose festhält.
{wenn hier.krueger_flickt}krueger: Den Hosenträger will ich ersetzt haben. Der steckt noch im Ölrohr.
{wenn hier.mottot}krueger: Einer ist uns stehen geblieben. Mit dreien geht es auch, hab ich dem Pietsch gesagt. Er hat mir nicht geglaubt, und ich mir auch nicht.
{wenn hier.riese_bombe}{dann orden +1, schuld +1, nerven +1, folge riese_zeitung 1918-03-20..1918-04-20}
{wenn hier.riese_bombe}> Der Funker reißt die Seite aus dem Heft. „23 Uhr 20, London getroffen“, steht darauf. Mehr weiß auch er nicht. Es war eine Wolke, sie wurde von innen hell, und dann war sie wieder eine Wolke.
{wenn hier.riese_see}{dann nerven -1}
{wenn hier.riese_see}> „Hebel geklemmt“, steht im Heft des Funkers. Der Hauptmann drückt den Hebel dreimal hinunter. Er geht dreimal leicht. Er sieht euch an, einen nach dem anderen, und geht dann schlafen.
-> nachwort
:see
{dann nerven +2}
@ meer nacht mondlos | gotha 58 74 s170 kaputt | krueger l nah muede barhaupt | funker18 ml nah muede barhaupt | du r nah muede leder barhaupt
> Die Riesin schwimmt eine Stunde, dann legt sie sich auf die Seite. Ihr haltet euch zu fünft an einem Rad fest, das größer ist als ein Wagenrad. Gegen Morgen findet euch ein Fischer aus Zeebrugge. Er zählt euch und sagt dann, auf Flämisch, eine Zahl, die eins zu klein ist. Pietsch ist nicht mehr da.
{wenn hier.riese_bombe}{dann schuld +1, folge riese_zeitung 1918-03-20..1918-04-20}
-> nachwort
:gefangen
{dann nerven +1, nach lag18}
@ land nacht mondlos | bruch 74 82 s120 | bobby l +lampe | krueger ml barhaupt muede | du r leder haube muede
> Es ist ein Rübenfeld, irgendwo in Essex. Ein Schutzmann mit Fahrrad leuchtet euch nacheinander ins Gesicht und fragt, wem das alles gehört. Dann bittet er euch, nichts anzufassen, bis jemand kommt, der dafür zuständig ist.
{wenn hier.riese_bombe}{dann schuld +1, folge riese_zeitung 1918-03-20..1918-04-20}
-> nachwort
:bruch
{dann nerven +1}
@ flugplatz nacht mondlos regen | bruch 62 80 s150 | krueger l +lampe barhaupt | du r leder barhaupt muede
> Im Nebel war der Boden schon da, bevor ihr ihn gesehen habt. Achtzehn Räder rollen in achtzehn Richtungen. Krüger steigt aus dem, was von der linken Gondel übrig ist, und zählt laut, bis er auf fünf kommt. Er zählt noch einmal, zur Sicherheit.
{wenn hier.riese_bombe}{dann schuld +1, folge riese_zeitung 1918-03-20..1918-04-20}
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Die Riesenflugzeuge der Abteilung 501 flogen von Gent aus elfmal nach England, jede Maschine für sich und geführt durch Funkpeilung. Ihre Mechaniker saßen während des Flugs zwischen den Motoren. Über England wurde keine abgeschossen, die Verluste kamen auf dem Heimweg, im Nebel, bei der Landung. In der Nacht vom 7. auf den 8. März 1918, ohne Mond, traf eine Bombe von tausend Kilo die Straße Warrington Crescent und tötete zwölf Menschen. Hannes und seine Besatzung sind erfunden.
` },
{ id: 'riese_zeitung', art: 'folge', zeit: '1918-03-20..1918-05', wenn: 'riese_bombe', dann: 'folge heimfeuer 1926-01..1932-06', t: `
= zeitung
@ messe +tisch | hauptmann l +zeitung | du r barhaupt
> [bei.haft ? Im Lager liegt eine alte Londoner Zeitung aus. | Über Holland kommt eine Londoner Zeitung, zwei Wochen alt.] Warrington Crescent, Paddington. Vier Häuser, zwölf Tote. Darunter Mrs. Lena Ford, die Dichterin, und ihr Sohn Walter.
> Der Name sagt dir nichts. Die Uhrzeit sagt dir etwas.
> Ein Bild ist auch dabei: ein Loch zwischen zwei Hauswänden und im dritten Stock ein Waschtisch, auf dem noch der Krug steht.
` },
{ id: 'nebel', ort: 'Bei Saint-Quentin', art: 'fest', zeit: '1918-03-21', bei: 'sch18', dann: '', t: `
# Nebel an der Somme
@ flugplatz | doppel 66 64 s120 boden steht | [egon.da & !nl_beinab ? egon | flieger] ml leder haube +brief | du r leder haube
> 21. März 1918. Seit zwanzig vor fünf zittert das Wasser in der Waschschüssel. Sechstausend Geschütze schießen gleichzeitig. Um zwanzig vor zehn ist die Infanterie losgegangen, in einen Nebel, in dem man die eigenen Stiefel nicht sieht.
> Eine Stunde später weiß in Saint-Quentin niemand, wo sie ist. Ihr sollt es herausfinden. Dafür habt ihr eine Karte und Bündel mit Handgranaten.
{wenn egon.da & !nl_beinab}egon: Und das hier hab ich geschrieben. Auf Englisch. „Sie sind umgangen, bitte ergeben Sie sich.“ Das Wörterbuch kannte kein Wort für umgangen.
{wenn !egon.da | nl_beinab}flieger: Und das hier ist vom Stab. Auf Englisch. Sie seien umgangen und möchten sich ergeben. „Möchten“, steht wirklich da.
! nebel
:heim
{dann orden +1}
@ flugplatz | doppel 66 64 s120 boden steht | hauptmann l +buch | [egon.da & !nl_beinab ? egon | flieger] ml leder barhaupt | du r leder barhaupt
> Ihr zeigt dem Hauptmann drei Kreuze auf der Karte. Er misst nach, zweimal, und dann schickt er jemanden nach Sekt. So weit ist seit vier Jahren keiner gekommen.
hauptmann: Und das Loch in der Mitte?
> Die Höhe 107. Bis zum Nachmittag hat sie gehalten. Dann waren keine mehr da, die sie halten konnten.
{wenn hier.nebel_zettel}{dann ruf_grund +1, nerven -1, folge zettel_wieder 1928-03..1932-12}
{wenn hier.nebel_zettel}> Euer Zettel hat daran nichts geändert. Er hat zwei Minuten gedauert.
{wenn hier.nebel_granaten}{dann schuld +1, nerven +1}
{wenn hier.nebel_granaten}> Eure Handgranaten haben daran nichts geändert. Du hast gesehen, wie einer den anderen in den Graben zog, und weißt seitdem, dass man aus sechzig Metern Höhe Gesichter erkennt.
-> sekt
:not
{dann nerven +1}
@ land | doppel 64 70 s120 boden steht | soldat l weit geht helm | soldat ml weit geht helm | du r leder barhaupt
> Ihr steht auf einem Feld, das gestern noch englisch war. Um euch gehen Soldaten nach Westen, Tausende, mit dem Gewehr über der Schulter. Einer hat eine Büchse Marmelade erbeutet und hält sie hoch, damit alle sie sehen.
-> nachwort
:gefangen
{dann nerven +1, nach lag18}
@ graben | tommy l nah tellerhelm muede | tommy ml weit tellerhelm | du r leder haube
> Es ist einer der letzten Gräben, die an diesem Tag noch englisch sind. Sie haben kein Wasser mehr und geben euch trotzdem etwas ab. Am Abend nehmen sie euch mit, als sie selbst laufen müssen.
-> nachwort
:bruch
{dann nerven +1}
@ land rauch | bruch 66 82 s100 | sani l | du r verband muede
> Der Boden war da, wo laut Karte Luft sein sollte. Zwei Sanitäter tragen dich gegen den Strom, nach Osten. Alle anderen gehen nach Westen und singen.
-> nachwort
:sekt
> Es gibt englischen Whisky, englische Stiefel und englisches Weißbrot. An diesem Abend glauben alle, dass es bald vorbei ist. Das stimmt auch.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Am 21. März 1918 begann bei Saint-Quentin die letzte große deutsche Offensive, im dichten Nebel. Auf der Höhe 107, die die Engländer Manchester Hill nannten, hielt sich Oberstleutnant Wilfrith Elstob mit seinem Bataillon, bis er am Nachmittag fiel. „Hier kämpfen wir, und hier sterben wir“, hatte er seinen Leuten gesagt. Er war neunundzwanzig und vor dem Krieg Lehrer. Flug, Handgranaten und Zettel sind erfunden.
` },
{ id: 'leerer_stuhl', ort: 'Cappy', art: 'fest', zeit: '1918-04-21', bei: 'jg1', t: `
# Der 21. April
@ flugplatz | dreidecker 66 64 s120 boden steht | hund 40 92 s60 | richthofen l nah schirm | flieger ml leder haube | du r leder haube
> 21. April 1918, ein Sonntag, an der Somme. Seit dem Morgen steht der Nebel, und Richthofen lässt seine Flieger warten. Er stellt sich hinter einen von euch, tritt die Liege um, auf der er schläft, und freut sich wie ein Junge.
> Um halb elf kommt Wind auf. Er weht von Osten, das tut er hier fast nie. Dann klingelt das Telefon: englische Flieger über der Front.
richthofen: Es geht los. Nicht zu weit hinüber, bei dem Wind.
! stuhl
:heim
@ flugplatz | flieger 22 weit seite barhaupt | flieger 34 weit traurig barhaupt | hund 48 92 s60 | du r leder barhaupt muede
> Ihr zählt auf dem Platz, dann zählt ihr noch einmal. Moritz, sein Hund, läuft jeder Maschine entgegen, die landet, und dreht jedes Mal wieder um.
{wenn hier.stuhl_gefolgt}{dann nerven +1, ruf_truppe +1}
{wenn hier.stuhl_gefolgt}> Du bist der Einzige, der weiter mitgeflogen ist als bis zum Hügel. Alle fragen dich dasselbe, und du sagst allen dasselbe: Er ist gelandet. Er ist auf einem Acker gelandet, und er ist nicht ausgestiegen.
{wenn !hier.stuhl_gefolgt}> Du hast ihn hinter einem Hügel verschwinden sehen. Er kam nicht wieder hoch. Du bist abgedreht, wie er es euch beigebracht hat, und keiner macht dir einen Vorwurf. Das ist schwerer, als wenn einer es täte.
-> abend
:not
{dann nerven +1}
@ land | dreidecker 64 70 s120 boden steht | soldat l | du r leder barhaupt muede
> Zu Fuß und auf einem Munitionswagen brauchst du bis zum Abend. Unterwegs fragst du jeden, ob er eine rote Maschine gesehen hat. Alle haben eine gesehen, jeder anderswo.
-> abend
:bruch
{dann nerven +1}
@ lazarett | sani l | du mr nah verband muede
> Sie bringen dich bis zum Hauptverbandplatz und dann, weil du nicht aufhörst zu fragen, mit einem Krankenwagen nach Cappy.
-> abend
:gefangen
{dann nerven +1, nach lag18}
@ land | tommy l tellerhelm | tommy ml tellerhelm lacht | du r leder haube muede
> Es sind Australier. Einer von ihnen hat ein Stück roten Stoff im Hutband, so groß wie eine Spielkarte, und der Rand ist noch ausgefranst. Er zeigt es dir. Er will nicht prahlen. Er denkt, du möchtest es sehen.
{wenn hier.stuhl_gefolgt}> Du weißt, woher er es hat. Du bist fast bis dorthin mitgeflogen.
-> nachwort
:abend
@ messe nacht +tisch +glaeser | flieger 22 weit seite barhaupt | flieger 34 weit traurig barhaupt | herr ml tasche +kamera | du r leder barhaupt
> Am Abend ist für ihn gedeckt wie immer. Niemand räumt den Teller weg.
{wenn andenken_verhindert}> Ein Gefangener erzählt, von der roten Maschine sei nach einer Stunde kaum noch Stoff übrig gewesen. Jeder habe ein Stück gewollt. Du kennst das. Diesmal stand kein Junge im Weg.
?? Vor dem Zelt wartet ein Fotograf aus Berlin und will wissen, wann er zurückkommt. Was sagst du ihm?
? „Später.“ {nerven +1, ruf_truppe +1}
?> Er wartet, bis es dunkel ist. Dann packt er die Kamera ein, ohne ein Bild gemacht zu haben, und zieht den Hut vor euch allen.
? Du zeigst ihm den Teller. {ruf_presse +1, nerven +1}
?> Er macht ein einziges Bild. Es erscheint nie. Es sei nicht zuversichtlich genug, schreibt die Redaktion.
:nachwort
{wenn hier.siege}{dann siege +1, gemeldet +1}
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Richthofen folgte am 21. April 1918 dem jungen Leutnant May sehr tief über die feindlichen Linien, bei ungewöhnlichem Ostwind. Der Kanadier Roy Brown schoss kurz auf ihn. Die tödliche Kugel kam wahrscheinlich vom Boden, von einem australischen Maschinengewehr. Er brachte die Maschine noch hinunter. Soldaten zerlegten sie für Andenken, und die Gegner begruben ihn am nächsten Tag mit militärischen Ehren. Er war fünfundzwanzig. May, der Neuling, lebte bis 1952. Hannes und sein Flug sind erfunden.
` },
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
{ id: 'leinen', art: 'fest', zeit: '1918-07-02..1918-07-12', bei: 'jagd1', t: `
# Zwanzig Leinen
@ zelt +tisch | otto l nah | flieger ml barhaupt +brief | du r leder barhaupt
> Juli 1918. Es gibt etwas Neues, und es sieht aus wie ein Seesack: ein Fallschirm. Ein Luftschiffer namens Heinecke hat ihn gebaut. Man setzt sich darauf, und wenn die Maschine brennt, springt man.
> Die Engländer und die Franzosen haben so etwas für ihre Flieger nicht. Ihre Oberen fürchten, die Leute könnten zu früh aussteigen.
otto: Packen muss ihn jeder selbst. Dann weiß man wenigstens, wen man verfluchen kann, auf dem Weg nach unten.
! packen
:gut
@ zelt +tisch | otto l froh | du r leder barhaupt
> Der Sack ist prall und glatt wie ein Brot. Otto klopft darauf, einmal, und schreibt deinen Namen mit Kreide daneben.
otto: Den will ich nie offen sehen.
-> nachwort
:eilig
@ zelt +tisch | otto l ernst | du r leder barhaupt
> Aus dem Sack sieht an einer Seite ein Zipfel Seide heraus. Otto stopft ihn mit dem Daumen hinein. Er kommt auf der anderen Seite wieder zum Vorschein.
otto: Bei schönem Wetter wird er schon reichen.
:nachwort
= druck
# Was davon stimmt
> Ab dem Frühjahr 1918 trugen deutsche Flieger den Fallschirm von Otto Heinecke. Man hing an einer Leine, die den Schirm aus dem Sack zog, erst die Schnüre, dann die Seide. Er rettete vielen das Leben, darunter Ernst Udet am 29. Juni. Andere starben, weil er zu früh riss, hängen blieb oder sich nicht öffnete. Wie viele, darüber streitet man noch. Die Alliierten gaben ihren Fliegern bis zum Ende des Krieges keinen.
` },
{ id: 'aussteigen', art: 'fest', zeit: '1918-07-16..1918-07-22', bei: 'jagd1', t: `
# Aussteigen
@ flugplatz | doppel 64 64 s120 boden steht | otto l nah | du r leder haube
> Dreiunddreißig Grad im Schatten, und die Maschinen stehen in der Sonne. Vorgestern ist bei der Staffel nebenan einer verbrannt, ohne dass jemand auf ihn geschossen hätte. In den Kästen hinter dem Motor liegt Phosphormunition, und Phosphor mag es nicht warm.
otto: Ich hab dir Löcher in die Haube gebohrt, damit Luft hineinkommt. Mehr fällt mir nicht ein. Hast du deinen Sack?
{wenn schirm_gut}> Du hast ihn. Er drückt im Kreuz, und zum ersten Mal ist dir das recht.
{wenn !schirm_gut}> Du hast ihn. Der Zipfel sieht wieder heraus.
! aussteigen
:gesprungen
{dann nerven +1}
@ land | soldat l weit | soldat ml feld | du r leder barhaupt froh
> Du sitzt auf einem Stoppelfeld, in einem Haufen weißer Seide, und hast beide Schuhe noch an. Vor dir stehen drei Infanteristen und wissen nicht, ob sie salutieren sollen.
{wenn hier.schirm_gruss}> Die Spad hat dir gewunken. Du stellst dir vor, wie der andere jetzt heimfliegt, auf einem Sitz, unter dem nichts liegt.
-> seide
:nass
{dann nerven +1}
@ bach | soldat l weit | soldat ml feld | du r leder barhaupt muede
> Zwei Infanteristen ziehen dich mit einer Zeltstange aus dem Wasser. Der Schirm schwimmt neben dir her wie ein sehr großer, sehr müder Schwan.
:seide
> Der Kleinste von den dreien hebt einen Zipfel auf und reibt ihn zwischen den Fingern.
soldat: Ist das echte Seide? Meine Anna will heiraten, im Herbst. Sie hat gesagt, sie nimmt auch einen Vorhang.
?? Bei euch fehlen Schirme, jeder dritte Flieger hat keinen. Gibst du ihm die Seide?
? Ja. „Sagen Sie Anna, sie ist einmal benutzt.“ {schirm_seide, folge seide_brief 1919-09..1922-06, nerven -1}
?> Er rollt sie zusammen wie eine Fahne und trägt sie im Laufschritt davon, bevor du es dir anders überlegst. Dem Geräteoffizier sagst du, sie sei verbrannt.
? Nein. Du packst sie ein und nimmst sie wieder mit. {ruf_truppe +1}
?> Otto näht das Loch zu, wäscht den Ruß heraus und packt sie dem Jüngsten der Staffel in den Sack. Der hat bis dahin auf einem Kissen gesessen.
-> nachwort
:sitzen
{dann nerven +1}
{wenn hier.geblieben}-> gebrannt
@ flugplatz | doppel 64 66 s120 boden steht | otto l | du r leder barhaupt
> Du bist wieder unten, bevor etwas geschehen ist. Aus der Haube kommt ein dünner gelber Faden. Otto reißt den Kasten heraus und wirft ihn weit ins Feld. Dort brennt er noch eine Viertelstunde, ganz ohne Feind.
-> nachwort
:gebrannt
{dann verwundet +1}
@ land rauch | bruch 70 80 s100 | rauch 74 52 s110 | otto l nah ernst | du mr nah verband muede barhaupt
> Du bist sitzen geblieben und hast sie hinuntergebracht. Der linke Schuh ist fort und mit ihm einiges, was darin war. Otto kommt im Lastwagen und findet zwanzig Meter weiter deinen Sack, sauber zugebunden.
otto: Warum bist du nicht gesprungen?
> Du weißt es nicht. Du hattest den Knüppel in der Hand. Loslassen hat dir nie jemand beigebracht.
-> nachwort
:bruch
{dann nerven +1, verwundet +1}
@ lazarett | schwester l | du mr nah verband muede
> Du wachst in einem Bett auf und riechst Streichhölzer. Die Schwester sagt, das sei die Salbe. Es ist nicht die Salbe.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Im Juli 1918 entzündete sich in mehreren Fokker D.VII die Munition von selbst, weil es unter der Motorhaube zu heiß wurde. Am 15. Juli starb so Leutnant Fritz Friedrichs. Er sprang, aber sein Schirm blieb am Leitwerk hängen. Danach bohrte man Lüftungslöcher und nahm den Phosphor heraus. Hannes, sein Brand und die Braut sind erfunden. Kleider aus Fallschirmseide gab es wirklich.
` },
{ id: 'goering', ort: 'Braisne', art: 'fest', zeit: '1918-07-24..1918-07-31', bei: 'jg1', t: `
# Der neue Kommandeur
@ flugplatz | goering l nah schirm zorn +stock | doppel 58 66 s100 boden steht | rehm mr leder haube | du r leder
> Der neue Kommandeur heißt Göring. Er trägt weiße Handschuhe und Richthofens Stock. Seine Maschine ist weiß, vom Propeller bis zum Schwanz. Beim ersten Start vor versammelter Mannschaft springt ihr Motor nicht an.
?? Alle warten, wer sich rührt. Was tust du?
? Lachen. {goering_gelacht ~lohmann+egon, goering.merkt = 1, ruf_truppe +1}
?> Erst lachst nur du, dann die halbe Reihe. Göring dreht sich nicht um. Er merkt sich die Richtung.
? Hinübergehen und die Zündung richten. {goering.merkt = 2, goering_geholfen}
?> Es war nur ein loses Kabel. Er nickt dir zu und fragt den Adjutanten nach deinem Namen.
? Geradeaus sehen wie die anderen. {}
?> Beim vierten Versuch springt der Motor an. Göring hat bis dahin in jedes Gesicht gesehen, auch in deines.
@ flugplatz | goering l nah schirm zeigt +stock | rehm mr nah leder haube froh | du r leder haube
goering: Angegriffen wird auf mein Zeichen. Rotes Licht. Wer vorher ausbricht, fliegt hier nicht mehr.
> Neben dir steht Rehm. Er ist seit Montag da und hat zwölf Flugstunden auf diesem Typ. Er fragt dich leise, ob man bei Rot nicht eigentlich anhalten müsse.
! zeichen
:heim
@ flugplatz | goering l nah schirm ernst +stock | doppel 62 64 s110 boden steht | du r leder barhaupt
{wenn hier.neuling_lebt}{dann ruf_truppe +1, gerettet +1, folge rehm_wieder 1926-04..1932-10}
{wenn hier.neuling_lebt}> Rehm steigt aus, steckt zwei Finger durch ein Loch in seinem Ärmel und wackelt damit. Dann wird er grün und setzt sich auf den Boden.
{wenn hier.neuling_tot}{dann nerven +1, schuld +1, folge rehm_brief 1918-08-05..1918-09}
{wenn hier.neuling_tot}> Neben deiner Maschine bleibt ein Platz frei. Rehms Wart steht darauf, mit der kleinen Leiter unter dem Arm, und wartet noch, als alle anderen schon hineingegangen sind.
{wenn hier.zeichen_gebrochen & goering.merkt = 2}goering: Sie haben mein Zeichen nicht abgewartet. Weil Sie es sind: drei Tage Startverbot.
{wenn hier.zeichen_gebrochen & goering.merkt != 2}{dann goering.merkt = 1}
{wenn hier.zeichen_gebrochen & goering.merkt != 2}goering: Sie haben mein Zeichen nicht abgewartet. Vierzehn Tage Startverbot.
{wenn hier.zeichen_gebrochen & hier.neuling_lebt}> Am Abend steht eine Flasche vor deinem Zelt. Es liegt kein Zettel dabei. Nur ein Ärmel, mit zwei Löchern.
{wenn !hier.zeichen_gebrochen}goering: So will ich das sehen.
{wenn !hier.zeichen_gebrochen & hier.neuling_tot}> Er meint die Reihe. Ihr seid tatsächlich in einer sehr geraden Reihe geflogen.
-> nachwort
:not
{dann nerven +1}
@ land | doppel 64 70 s120 boden steht | bauer l | du r leder barhaupt muede
> Ein Bauer sieht zu, wie du die Löcher zählst. Er hilft dir dabei. Auf Deutsch kann er bis zwanzig.
-> spaeter
:bruch
{dann nerven +1}
@ land | bruch 66 82 s100 | sani l | du r leder verband muede
> Der Adjutant kommt mit dem Wagen. Er fragt zuerst, ob du dich rühren kannst, und dann, wer das befohlen hat.
-> spaeter
:gefangen
{dann nerven +1, nach lag18}
@ land | poilu l +gewehr | poilu ml | du r leder haube muede
> Es sind Franzosen, und sie sind sehr müde. Einer hält dir seine Feldflasche hin. Es ist Rotwein darin, warm wie Suppe. Du denkst, dass jetzt wenigstens niemand mehr auf ein rotes Licht wartet.
:spaeter
{wenn hier.neuling_lebt}{dann gerettet +1, folge rehm_wieder 1926-04..1932-10}
{wenn hier.neuling_lebt}> Von Rehm hörst du später, dass er heil angekommen ist. Er hat allen erzählt, wie du das gemacht hast, und dabei jedes Mal einen Gegner mehr dazugelegt.
{wenn hier.neuling_tot}{dann nerven +1, folge rehm_brief 1918-08-05..1918-09}
{wenn hier.neuling_tot}> Rehm ist nicht zurückgekommen.
:nachwort
{wenn hier.siege}{dann siege +1, gemeldet +1}
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Hermann Göring übernahm im Juli 1918 das Jagdgeschwader I, zusammen mit Richthofens Spazierstock. Seine Maschine war weiß. Er verlangte, dass alle auf sein Zeichen angreifen. Der Leutnant Willi Gabriel tat es nicht, schoss an diesem Tag mehrere Gegner ab und bekam Startverbot. Leutnant Rehm, der Motor, der nicht anspringt, und dieser Flug sind erfunden.
` },
{ id: 'rehm_brief', art: 'folge', zeit: '1918-08-05..1918-10', wenn: 'neuling_tot', t: `
= brief
@ zelt nacht +tisch | du ml nah +brief barhaupt
~ Sehr geehrter Herr Leutnant, unser Sohn hat uns am Sonntag noch geschrieben. Es seien alle sehr nett, und er habe jemanden gefunden, neben dem er immer fliegen dürfe. Er hat Ihren Namen genannt.
~ Nun möchten wir gern wissen, wie es war. Bitte schreiben Sie uns alles. Marie und Johann Rehm
?? Er ist ohne Zeichen ausgebrochen, und du hast ihn nicht herausgeholt. Was schreibst du ihnen?
? „Er ist als Erster losgeflogen. Er hatte keine Angst.“ {nerven +1}
?> Beides stimmt. Die Mutter lässt den Satz auf den Stein setzen, ohne deinen Namen, weil sie dich nicht fragen konnte, ob dir das recht ist.
? Alles, auch dass du gewartet hast. {nerven +1, schuld -1, wissen +1}
?> Es kommt keine Antwort. Im Winter kommt ein Päckchen: ein Paar Handschuhe, die für ihn gestrickt waren. Sie passen.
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
# Der schwarze Tag
@ zelt nacht +tisch | otto l nah +lampe | du mr hemd barhaupt muede
> 8. August 1918, zwanzig nach vier. Das Licht an der Zeltstange pendelt, und niemand hat es angefasst. Aus dem Westen kommt ein Ton, den du noch nicht kennst. Kein Donner, eher ein Lastzug, der nicht aufhört.
> Um fünf ist das Telefon tot. Um sechs steht Otto neben deinem Bett und hält dir die Stiefel hin.
otto: Vor Amiens. Keiner weiß etwas. Ihr sollt nachsehen, und zwar alle, die Flächen haben.
{wenn stn = nacht18}> Es ist das erste Mal seit Monaten, dass du bei Tag fliegst. Man stellt dir eine Maschine hin, die sonst jemand anderem gehört. Der braucht sie nicht mehr.
! schwarz
:heim
{dann nerven +1}
@ flugplatz abend rauch | otto l nah | doppel 66 64 s110 boden steht | du r leder muede haube
> Vier Starts an einem Tag. Beim ersten wart ihr zu fünft. Jetzt hebt Otto dich aus dem Sitz, weil deine Knie es nicht mehr tun.
{wenn hier.schwarz_meldung}{dann orden +1}
{wenn hier.schwarz_meldung}> Deine Meldung vom Morgen, elf Tanks auf einem Feld, war die erste, die beim Stab ankam. Man hat sie dort für einen Schreibfehler gehalten.
{wenn hier.schwarz_bruecke}{dann ruf_truppe +1}
{wenn hier.schwarz_bruecke}> Die Brücke bei Brie steht noch. Über sie geht den ganzen Abend zurück, was noch gehen kann.
> Von denen im Gras hast du noch nichts gesagt. Sie saßen neben der Straße, hatten die Gewehre zusammengestellt und warteten darauf, dass sie jemand gefangen nimmt.
> Der Adjutant kommt über den Platz. Er hält eine Liste in der Hand.
offizier: Es ist noch eine Stunde hell. Können Sie noch einmal?
?? Du bist seit vierzehn Stunden wach. Die da unten haben aufgehört. Hörst du auch auf?
? Nein. Du fliegst, solange Sprit da ist. {nerven +1, ruf_truppe +1}
?> Du landest, als man den Boden nicht mehr sieht. Von den Gewehren im Gras steht nichts in der Meldung, die du unterschreibst.
? Ja. Heute startest du nicht mehr. {schwarzer_tag_nein ~otto}
?> Du hängst die Haube an den Nagel. Otto legt die Keile vor die Räder und fragt nicht. Der Adjutant macht einen Strich auf der Liste. Es ist nicht der erste.
-> nachwort
:not
{dann nerven +2}
@ dorf rauch | soldat l weit geht helm muede | soldat ml weit geht helm muede | doppel 78 56 s90 boden steht kaputt | du r leder haube muede
> Du gehst auf der Straße zurück, zwischen Kanonen, Küchenwagen und Männern ohne Gewehr. Auf der anderen Seite kommt eine frische Kompanie nach vorn. Aus der Menge ruft ihnen einer etwas zu.
soldat (ruft): Streikbrecher!
> Er meint die, die noch hingehen.
-> nachwort
:bruch
{dann nerven +2}
@ land rauch | bruch 66 82 s110 | sani l | du r leder verband muede
> Im Lazarettzelt liegt ihr auf Stroh, weil die Betten schon verladen sind. Neben dir erzählt einer, wie ein Tank durch seine Küche gefahren ist. Er erzählt es jedem neu.
-> nachwort
:gefangen
{dann nerven +1, nach lag18}
@ land rauch | tommy l tellerhelm +gewehr | soldat ml barhaupt | soldat m barhaupt weit | du r leder haube muede
> Du bist nicht allein. Auf der Wiese sitzen achthundert, vielleicht tausend. Ein einziger Australier passt auf euch auf und liest dabei Zeitung. Keiner steht auf.
:nachwort
{wenn hier.siege}{dann siege +1, gemeldet +1}
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Am 8. August 1918 griffen Australier, Kanadier, Engländer und Franzosen vor Amiens an, im Nebel und mit fast sechshundert Tanks. An einem Tag verlor das deutsche Heer etwa dreißigtausend Mann, mehr als die Hälfte davon gab sich gefangen. Ludendorff nannte ihn den schwarzen Tag des deutschen Heeres. Er berichtet auch, dass man frischen Truppen „Streikbrecher“ zurief. Die englischen Flieger griffen den ganzen Tag die Brücken über die Somme an und trafen sie kaum. Die Flüge von Hannes sind erfunden.
` },
{ id: 'schnell', ort: 'Borkum', art: 'fest', zeit: '1918-08-11', bei: 'mar18', t: `
# Schnellboote
@ hafen | matrose l nah barhaupt | doppel 70 74 s130 boden steht | du r leder haube
> 11. August 1918, fünf Uhr früh. Das Meer vor Borkum ist so glatt, dass man den Leuchtturm zweimal sieht. Der Funker hat Meldung von einem Luftschiff: Vor Ameland laufen sechs kleine Boote, und zwar sehr schnell.
> Maat Carstens, dein Beobachter, steigt hinten ein und legt sich die Trommeln zurecht wie ein Bäcker seine Brötchen.
matrose: Zwanzig Meter lang, zwei Flugzeugmotoren und kein Dach. Die Leute darin müssen verrückt sein. Also wie wir.
! schnell
:heim
@ hafen | doppel 66 76 s140 boden steht | matrose l nah barhaupt | du r leder barhaupt muede
{wenn hier.boote_gewinkt}{dann gerettet +1, nerven -1, folge boot_kiel 1936-08-04..1936-08-31}
{wenn hier.boote_gewinkt}> Carstens klettert auf den Schwimmer und wäscht sich das Gesicht im Meer.
{wenn hier.boote_gewinkt}matrose: Fünf Stück schreibe ich in den Bericht. Und eins abgetrieben. Das stimmt ja auch. Abgetrieben, mit Bodenbrettern.
{wenn hier.boote_beschossen}{dann schuld +1, nerven +1, orden +1}
{wenn hier.boote_beschossen}> Carstens klettert auf den Schwimmer und wäscht sich das Gesicht im Meer. Er wäscht es lange.
{wenn hier.boote_beschossen}matrose: Sechs Stück. Das gibt ein Kreuz. … Er hatte sein Hemd ausgezogen, haben Sie das gesehen? Es war ein Hemd.
{wenn !hier.boote_gewinkt & !hier.boote_beschossen}matrose: Um das Letzte kümmert sich der Wind. Ich habe nichts gesehen, ich habe Benzin gemessen.
> Draußen, über dem Horizont, steht noch immer ein Strich Rauch. Zwanzig Mann waren in dem Luftschiff.
-> nachwort
:not
{dann nerven +1}
@ meer | doppel 60 74 s150 | matrose l nah muede barhaupt | du r nah leder barhaupt muede
> Ihr sitzt auf den Schwimmern und lasst die Füße ins Wasser hängen. Es ist fünf Grad wärmer als die Luft, sagt Carstens, er misst so etwas. Um neun kommt ein Fischer aus Juist und verlangt drei Mark.
-> nachwort
:bruch
{dann nerven +1}
@ meer | doppel 60 78 s150 kaputt | matrose l nah muede barhaupt | du r nah leder barhaupt muede wunde
> Glattes Wasser ist hart wie eine Straße. Man sieht nicht, wo es anfängt. Carstens hält dich am Kragen fest, bis das Torpedoboot kommt, und singt dabei, damit ihr beide wach bleibt.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Am 11. August 1918 griffen Seeflugzeuge aus Borkum und Norderney vor den holländischen Inseln sechs englische Schnellboote an. Die Boote schossen, bis sie leer waren. Zwei wurden von ihren eigenen Leuten gesprengt, die anderen flüchteten in holländische Gewässer, wo der Krieg für sie zu Ende war. Am selben Morgen startete Leutnant Culley mit seiner Maschine von einem geschleppten Floß aus und schoss das Luftschiff L 53 ab. Hannes, Carstens und das weiße Hemd sind erfunden.
` },
{ id: 'sprit', ort: 'Laon', art: 'fest', zeit: '1918-09-05..1918-09-20', bei: 'jas18', t: `
# Sprit für eine Stunde
@ flugplatz | flieger l | flieger ml angst | flieger m | du r +buch schirm
> September 1918. Am Morgen kommt ein Tankwagen, und Otto klopft daran. Es klingt hohl. Der Sprit reicht für fünf von elf Maschinen, und für jede nur knapp eine Stunde.
> Elf Mann stehen vor dir. Oben kommen englische Zweisitzer, jeden Tag um elf, pünktlich wie der Briefträger. Um euch herum wird es still. Du musst sagen, wer fliegt.
?? Vier können mit dir gehen. Wen lässt du starten?
? Die vier Erfahrensten. {sprit_verteilt, sprit_alte, ruf_truppe +1}
?> Vier Mann ziehen die Hauben auf. Die sechs am Boden sehen dich an, als hättest du ihnen etwas weggenommen.
? Wer sich meldet. {sprit_verteilt, nerven +1}
?> Alle melden sich. Am Ende ziehen sie Streichhölzer, und du hältst sie ihnen hin. Die Jüngsten haben die ruhigsten Finger und das meiste Glück.
? Niemanden. Fünf gegen fünfzig ist kein Kampf. {sprit_verteilt, ruf_truppe +1, nerven -1} -> niemand
! sprit
:heim
@ flugplatz | doppel 60 62 s110 boden steht | doppel 80 56 s80 boden steht | flieger l muede barhaupt | flieger ml muede barhaupt | du r leder barhaupt
{wenn hier.sprit_alle}{dann ruf_truppe +1, nerven -1}
{wenn hier.sprit_alle}> Vier stehen neben ihren Maschinen, und jeder hat den Tankdeckel in der Hand und sieht hinein. Es ist nichts darin. Einer fängt an zu lachen, und dann könnt ihr alle nicht mehr aufhören.
{wenn hier.sprit_fehlt}{dann nerven +1, schuld +1}
{wenn hier.sprit_fehlt}> [hier.verloren >= 2 ? Mehr als einer fehlt. | Einer fehlt.] Man hat ihn nicht abgeschossen. Sein Motor hat gehustet und ist stehen geblieben, eine halbe Minute vor dem Kamm. Du schreibst den Brief an die Eltern noch am selben Abend. „Aus Mangel an Benzin“ streichst du wieder durch.
-> nachwort
:not
{dann nerven +1}
@ land | doppel 64 70 s120 boden steht | bauer l | du r leder barhaupt muede
> Ein Bauer bietet dir ein Pferd an. Es ist alt und blind, aber es braucht kein Benzin.
{wenn hier.sprit_fehlt}{dann nerven +1, schuld +1}
{wenn hier.sprit_fehlt}> Als du am Abend auf den Platz reitest, zählst du die Maschinen, noch bevor du absteigst. Es sind zu wenige.
-> nachwort
:bruch
{dann nerven +1}
@ land | bruch 66 82 s100 | sani l | du r leder verband muede
> Es hat nicht gebrannt. Es war ja nichts mehr da, was brennen konnte. Der Sanitäter sagt, so viel Glück habe man selten.
{wenn hier.sprit_fehlt}{dann nerven +1, schuld +1}
-> nachwort
:gefangen
{dann nerven +1, nach lag18}
@ land | poilu l +gewehr | ami ml | du r leder haube muede
> Ein Amerikaner schraubt deinen Tankdeckel auf, riecht hinein und ruft den anderen etwas zu. Sie kommen alle und riechen auch. Dann gibt dir einer eine Zigarette, voller Mitleid.
-> nachwort
:niemand
@ flugplatz abend | flieger l zorn barhaupt | flieger ml ernst barhaupt | du r +buch schirm
> Einer wirft seine Haube auf den Boden. Um elf kommen die Zweisitzer, und ihr steht unten und seht ihnen zu, wie sie Bahn für Bahn fotografieren. Am Abend bringt dir der mit der Haube einen Kaffee und sagt nichts dazu.
:nachwort
{wenn hier.siege}{dann siege +1, gemeldet +1}
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Im Spätsommer 1918 ging Deutschland das Benzin aus. Viele Staffeln bekamen nur noch einen Bruchteil von dem, was sie brauchten, und manche Maschinen durften nur wenige Stunden am Tag in die Luft. Die Gegner hatten mehr Flugzeuge, mehr Flieger und vor allem mehr Treibstoff. Die Staffel und dieser Flug sind erfunden.
` },
{ id: 'grippe', art: 'fest', zeit: '1918-10-10..1918-10-16', bei: 'front1 adl', t: `
# Neununddreißig Grad
@ lazarett | schwester l muede | arzt ml muede | du r muede leder
> Oktober 1918. Die Grippe nimmt jetzt mehr mit als die Engländer. Am Morgen husten sie, am Abend sind sie blau, und es trifft die Jungen, nicht die Alten.
{wenn stn = adl | stn = mar18}> Ein Krankenhaus braucht Arznei, und zwar heute. Jemand muss sie fliegen und auf dem Rückweg Kranke mitnehmen. Du hast selbst neununddreißig Grad.
{wenn stn != adl & stn != mar18}> Ihr liegt jetzt bei Tournai. Im Lazarett vor Lille geht die Arznei aus, und die Straßen sind voll mit einem Heer, das zurückgeht. Jemand muss sie hinfliegen und einen Kranken mitbringen, mehr passt nicht hinein. Du hast selbst neununddreißig Grad.
?? Fliegst du trotzdem?
? Ja. Sonst tut es keiner. {grippe_geflogen}
?> Der Arzt hält dir das Thermometer hin. Du schüttelst es herunter, bis es stimmt.
? Nein. Du bleibst liegen. {nerven -1} -> liegt
{wenn stn = adl | stn = mar18}-> kurz
! fieber
:heim
{dann gerettet +1, nerven +1}
@ lazarett | [hier.grippe_klara ? klara | vogt] 40 weit schlaf | arzt l muede | du r muede leder barhaupt
{wenn hier.grippe_klara}{dann folge klara_brief 1919-03..1920-12}
{wenn hier.grippe_klara}> Man legt die Schwester in ein Bett am Fenster. Sie wehrt sich, weil ein Bett für Kranke ist. Dann schläft sie zwei Tage. Der Junge, den der Arzt für dich bestimmt hatte, ist auf der Trage vor Lille geblieben.
{wenn hier.grippe_vogt}{dann folge vogt_brief 1919-03..1920-12}
{wenn hier.grippe_vogt}> Vogt fragt, ob er jetzt gestorben sei. Als man ihm sagt, dass er in Tournai ist, scheint er nicht ganz sicher, ob das ein Unterschied ist. An die Schwester am Zeltpfosten denkst du erst, als man dir selbst ein Thermometer in den Mund steckt.
> Vierzig drei. Du schläfst vier Tage und träumst jede Nacht von einer gelben Taube.
-> nachwort
:not
{dann nerven +1}
@ land abend | doppel 64 70 s120 boden steht | bauer l | baeuerin ml | du r leder barhaupt muede
> Zwei Leute stehen vor dir und reden Flämisch. Oder es sind vier. Sie heben zuerst den Kranken heraus und dann dich, und legen euch nebeneinander in dasselbe Bett, unter dasselbe Kruzifix.
{wenn hier.grippe_klara}{dann gerettet +1, folge klara_brief 1919-03..1920-12}
{wenn hier.grippe_vogt}{dann gerettet +1, folge vogt_brief 1919-03..1920-12}
-> nachwort
:bruch
{dann nerven +2}
@ land abend | bruch 66 82 s100 | sani l | du r leder verband muede
> Du hast den Boden gesehen. Du hast ihn sogar zweimal gesehen und dir den falschen ausgesucht.
{wenn hier.grippe_klara | hier.grippe_vogt}> Der Platz hinter dir war gepolstert, mit Decken und mit sechzig leeren Schachteln. Er hat gehalten. „Der da hinten lebt“, sagt der Sanitäter. Du fragst dreimal nach.
{wenn hier.grippe_klara}{dann gerettet +1, folge klara_brief 1919-03..1920-12}
{wenn hier.grippe_vogt}{dann gerettet +1, folge vogt_brief 1919-03..1920-12}
-> nachwort
:gefangen
{dann nerven +1, nach lag18}
@ land abend | tommy l tellerhelm +gewehr | arzt ml muede | du r leder barhaupt muede schlaf
> Du bist über die Front geflogen, ohne es zu merken. Der englische Arzt fragt nicht nach deinem Regiment. Er fühlt deine Stirn und flucht. Sein eigenes Zelt ist genauso voll wie das auf der anderen Seite.
-> nachwort
:kurz
{dann gerettet +1, nerven +1}
@ luft abend | doppel 56 50 s150 g-8 | du l nah leder haube muede
> Auf dem Rückweg hustet es hinter dir, und du hustest vorn. Der Horizont atmet ein und aus. Alle kommt ihr an, und keiner von euch weiß hinterher noch, wie.
-> nachwort
:liegt
@ lazarett nacht | flieger 40 weit schlaf | du l nah muede hemd barhaupt
> Am Abend fliegt ein anderer. Er bringt die Arznei hin und einen Kranken mit zurück. Eine Woche später liegt er neben dir. Du bist da schon wieder auf den Beinen. Er kommt nicht mehr darauf.
:nachwort
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Die zweite Welle der Grippe von 1918 tötete im Oktober in wenigen Wochen mehr Menschen als die Front in derselben Zeit. Sie traf vor allem Zwanzig- bis Vierzigjährige. Auf der ganzen Welt starben wohl fünfzig Millionen. Zwischen den Heeren machte sie keinen Unterschied. [stn = adl | stn = mar18 ? Der Flug mit der Arznei ist erfunden. | Am 17. Oktober räumten die Deutschen Lille. Der Flug, Schwester Klara und der Soldat Vogt sind erfunden.]
` },
{ id: 'letzter', ort: 'An der Maas', art: 'fest', zeit: '1918-10-30..1918-11-08', bei: 'jagd1', t: `
# Der letzte Luftsieg
@ flugplatz abend regen | otto l nah | doppel 66 64 s120 boden steht | du r leder haube
> In den ersten Novembertagen 1918 redet niemand mehr von Siegen. In Berlin verhandeln sie, und an der Maas wird weiter geschossen, weil es keiner abgestellt hat. Auf der anderen Seite stehen jetzt Amerikaner. Sie sind ausgeschlafen und haben Schokolade.
otto: Wenn du mich fragst: Dreh eine Runde und komm wieder. Ich hab die letzte gute Zündkerze eingeschraubt, die nehmen wir mit nach Hause.
! letzter
:heim
@ flugplatz abend regen | otto l nah | doppel 66 64 s120 boden steht | du r leder barhaupt
{wenn hier.letzter_sieg}{dann schuld +1, nerven +1}
{wenn hier.letzter_sieg}> Otto sieht zuerst auf die leeren Patronenkästen und dann auf dich. Er schraubt die Zündkerze heraus und wickelt sie in ein Taschentuch.
{wenn hier.letzter_sieg}> Die Bestätigung kommt mit der Feldpost, als der Krieg schon vorbei ist. Es steht ein Name dabei und eine Stadt in Ohio.
{wenn hier.letzter_verschont}{dann nerven -1}
{wenn hier.letzter_verschont}> Otto zieht den Lappen durch die Läufe deiner Gewehre. Er sagt, du siehst aus, als hättest du jemanden getroffen.
{wenn hier.letzter_verschont}held: Es war einer da. Er ist jetzt wieder zu Hause.
-> nachwort
:not
{dann nerven +1}
@ land regen | doppel 64 70 s120 boden steht | landser l weit | du r leder barhaupt muede
> An der Straße steht ein Wegweiser nach Osten. Jemand hat mit Kreide „Heim“ darübergeschrieben. Es ist dieselbe Richtung wie die des Regiments, das an dir vorbeizieht, also gehst du mit.
-> danach
:bruch
{dann nerven +1}
@ land regen | bruch 66 82 s100 | sani l | du r leder verband muede
> Der Sanitäter sagt, du seist der Letzte, den er in diesem Krieg verbindet, das habe er sich geschworen. Er sagt es zu jedem.
-> danach
:gefangen
{dann nerven +1, nach lag18}
@ land regen | ami l +gewehr | ami ml lacht | du r leder barhaupt muede
> Fünf Amerikaner stehen um dich herum. Einer spricht Deutsch, seine Großmutter kommt aus Bremen. Er sagt, es dauere nur noch ein paar Tage, und du hättest wirklich warten können. Dann gibt er dir Schokolade.
:danach
{wenn hier.letzter_sieg}{dann schuld +1}
{wenn hier.letzter_sieg}> Der andere ist nicht mehr heimgekommen. Du hast ihn fallen sehen, ohne Rauch.
{wenn hier.letzter_verschont}> Der andere ist heimgekommen. Das weißt du sicher, denn du hast ihm nachgesehen.
:nachwort
{wenn hier.siege}{dann siege +1, gemeldet +1}
{wenn hier.wunde}{dann verwundet +1}
= druck
# Was davon stimmt
> Das Jagdgeschwader I flog bis in die ersten Novembertage 1918 an der Maas gegen die Amerikaner. Am 11. November um elf Uhr war Waffenstillstand. Allein an diesem letzten Vormittag wurden noch fast dreitausend Menschen getötet, obwohl alle Stäbe die Uhrzeit kannten. Dieser Flug ist erfunden.
` },
{ id: 'kiste', art: 'fest', zeit: '1918-10-05..1918-12-20', bei: 'lag18 spaet', t: `
# Der Flug auf der Kiste
@ lager | paulsen l nah froh | soldat ml weit | du r nah feldgrau barhaupt
> Im Lager wird Schule gehalten, weil sonst alle verrückt würden. Es gibt Englisch, Buchführung und Schiffbau. Ein Studienrat liest Homer vor, und es kommen immer mehr.
> Am Brett hängt seit heute dein Zettel: „Fliegen für Anfänger. Baracke neun, nach dem Essen. Mitzubringen ist nichts.“ Es kommt einer. Er heißt Paulsen, ist Bäcker aus Flensburg und hat ein Flugzeug bisher nur von unten gesehen.
paulsen: Ich weiß, ihr habt keins. Das macht nichts. Zu Hause habe ich den Lehrlingen das Kneten auch ohne Teig gezeigt.
> Du stellst eine Kiste hin und suchst einen Besenstiel. Mit Kreide malst du einen Horizont an die Wand.
! kiste
:gelandet
{dann nerven -2}
@ lager | paulsen l nah froh | soldat ml lacht | soldat m lacht weit | du r nah feldgrau barhaupt froh
> Am nächsten Tag kommen elf. Am Tag danach vierzig, und der englische Posten will wissen, ob er auch einmal darf.
-> nachwort
:zerschellt
{dann nerven -1}
@ lager | paulsen l nah lacht | soldat ml lacht | du r nah feldgrau barhaupt lacht
> Er liegt auf dem Fußboden, zwischen Kiste und Besen, und lacht, bis ihm die Tränen kommen. Vor dem Fenster stehen zwanzig Leute. So laut hat in Baracke neun noch keiner gelacht.
paulsen: Noch mal. Von vorn. Diesmal passe ich auf den Zaun auf.
:nachwort
{dann folge paulsen_rhoen 1922-08-10..1922-09-10}
> Als das Licht ausgeht, sitzt er im Dunkeln noch einmal auf der Kiste. Man hört ihn leise einen Motor nachmachen.
= druck
# Was davon stimmt
> Im Lager Raikeswood bei Skipton in Yorkshire waren von Januar 1918 bis Oktober 1919 über fünfhundert deutsche Offiziere und ihre Burschen gefangen. Sie hielten Unterricht, spielten Theater und machten sogar Abitur. Im Februar und März 1919 starben dort siebenundvierzig an der Grippe. Zurück in Deutschland gaben sie ein Buch über diese Zeit heraus. Paulsen und der Unterricht auf der Kiste sind erfunden.
` },
{ id: 'uebergabe', ort: 'Darmstadt', art: 'fest', zeit: '1918-11-12..1918-11-13', bei: 'abst zerst', wenn: 'kam.jg1 | kam.jas18 | kam.sch18', t: `
# Übergabe
@ flugplatz regen | doppel 64 64 s120 boden steht | feldwebel l +buch | flieger ml leder haube | du r leder haube
> Der Krieg ist aus, seit gestern um elf. Im Waffenstillstand stehen Kanonen, Lokomotiven, Unterseeboote. Und dann steht da: alle Apparate D 7. Es ist das einzige Flugzeug mit Namen.
> Ihr fliegt sie von Tellancourt nach Darmstadt, um sie dort abzuliefern. Unten auf den Straßen geht das Heer nach Hause, zu Fuß.
{wenn stn = abst}> Du hast dich entschieden: Du bringst sie heil hin.
{wenn stn = zerst}> Du hast dich entschieden: Die bekommt keiner. Und die anderen haben sich genauso entschieden, das sieht man daran, wie sorgfältig sie sich anschnallen.
! uebergabe
:heil
{dann ruf_truppe -1}
@ flugplatz | doppel 60 66 s120 boden steht | bruch 84 74 s60 | ami l +buch schirm | du r leder barhaupt
{wenn stn = abst}{dann maschine_abgeliefert #quittung}
> Sie steht im Gras, als wäre nichts gewesen. Rechts und links von ihr liegt Kleinholz.
{wenn stn = zerst}> Du wolltest hart aufsetzen, und die Räder haben es dir nicht erlaubt. Sie hat sich hinsetzen lassen wie immer. Vielleicht warst es auch du.
{wenn stn = zerst}> In der Nacht holt sie jemand mit der Axt. Am Morgen liegt sie bei den anderen.
{wenn stn = abst}> Ein paar Tage später unterschreibt dir ein amerikanischer Leutnant den Empfang eines Flugzeugs in gutem Zustand. Er lässt den Motor laufen und nickt.
{wenn stn = abst}ami (froh): Nice engine.
-> keller
:klein
{dann nerven +1}
@ flugplatz | bruch 64 78 s130 | flieger l lacht barhaupt | offizier ml +buch helm | du r leder barhaupt
> Holz, Leinwand, ein Rad, das noch lange allein weiterrollt. Dann Gelächter, das keines ist.
{wenn stn = zerst}{dann ruf_truppe +1}
{wenn stn = zerst}> Ein Offizier mit Liste schreibt auf, wer es war. Neben jedem Namen steht dasselbe Wort: Windböe.
{wenn stn = abst}{dann maschine_abgeliefert #quittung}
{wenn stn = abst}> Du wolltest sie heil hinstellen. Das glaubt dir auf diesem Platz kein Mensch. Du bekommst trotzdem eine Quittung: „1 Flugzeug, in Teilen.“
{wenn hier.wunde}> Beim Aussteigen merkst du, dass dein Handgelenk in die falsche Richtung zeigt.
-> keller
:not
{dann nerven +1}
{wenn stn = abst}{dann maschine_abgeliefert #quittung}
@ strasse regen | soldat l weit geht | soldat ml weit geht | du r leder haube muede
> Irgendwo zwischen Maas und Rhein bleibt sie stehen, auf einem Rübenacker. Du gehst zu Fuß weiter wie alle. Hinter dir haben Kinder schon angefangen, den Sitz auszubauen.
{wenn stn = abst}> In Darmstadt gibst du an, wo sie liegt. Man gibt dir eine Quittung für einen Acker.
:keller
@ messe nacht +tisch +glaeser | flieger l muede barhaupt | flieger ml muede barhaupt | du r feldgrau barhaupt
> Am Abend sitzt ihr in einem Weinkeller. Jemand liest die Namen vor, alle, die gefallen sind, und es dauert so lange, dass zwischendurch die Kerzen gewechselt werden. Danach gibt es das Geschwader nicht mehr.
= druck
# Was davon stimmt
> Der Waffenstillstand vom 11. November 1918 verlangt die Auslieferung aller Fokker D.VII und nennt sonst kein Flugzeug beim Namen. Das Jagdgeschwader I flog nach Darmstadt, wo viele Flieger ihre Maschinen absichtlich zu Bruch landeten, und löste sich bald darauf auf. Zum Abschied traf man sich in einem Keller in Aschaffenburg. Anthony Fokker selbst schaffte ganze Güterzüge mit Flugzeugen heimlich nach Holland. Hannes ist erfunden.
` },
{ id: 'abgeliefert_', art: 'still', zeit: '1918-11-11..1918-12-20', bei: 'abst', wenn: '!kam.jg1 & !kam.jas18 & !kam.sch18', dann: 'maschine_abgeliefert #quittung' },
{ id: 'neunter_november', ort: 'Berlin', art: 'fest', zeit: '1918-11-16..1918-11-24', bei: 'abst zerst rat verw', t: `
# Achselstücke
@ bahnhof nacht fahne | matrose l weit | soldat ml weit geht | koffer 62 92 s60 | du r mantel schirm
> November 1918. Du fährst nach Hause, zum ersten Mal ohne Rückfahrschein.
{wenn stn = verw}> Du kommst mit dem Lazarettzug, und der braucht vier Tage. Man gibt dir Ausgang bis Mitternacht.
{wenn stn = rat}> Der Rat in Kiel hat dir drei Tage gegeben. Der Zug braucht einen davon.
{wenn stn = abst | stn = zerst}> Von Darmstadt nach Berlin brauchst du zwei Tage, die meiste Zeit auf dem Trittbrett.
> Über dem Anhalter Bahnhof hängt eine rote Fahne. Der Mann an der Sperre sieht deine Uniform an und dann die Uhr.
arbeiter: Machen Sie die Dinger ab, Herr Leutnant. Auf den Schultern. An jeder Brücke stehen welche mit Scheren.
> Es sind zwei schmale Stücke Silberborte. Du hast vier Jahre dafür gebraucht.
@ zug nacht | du ml nah mantel schirm | frau l weit | arbeiter r weit
> Du nimmst die letzte Hochbahn. Am Schlesischen Tor ist Endstation. Von dort sind es noch zwei Brücken bis nach Treptow, ein Weg von zwanzig Minuten. Als Kind bist du ihn gerannt.
{wenn willi.lebt & willi.kennt}> Willi Krause sitzt jetzt auch in so einem Soldatenrat, hat deine Mutter geschrieben. Wenn du nicht weiterweißt, sollst du seinen Namen sagen.
! achsel
:heim
@ kueche nacht +tisch | mathilde l nah froh haelt | du r nah mantel barhaupt
> Deine Mutter macht die Tür auf, bevor du klopfst. Sie hat am Fenster gestanden. Sie fasst dich an beiden Ärmeln, als wollte sie prüfen, ob der Stoff echt ist.
{wenn hier.achsel_vater}{dann august.bez +1, nerven -1}
{wenn hier.achsel_vater}> Dann sieht sie die Stelle auf deiner Schulter. „Wer hat das gemacht?“ „Papa.“ Sie sagt lange nichts. „Ordentlich“, sagt sie dann.
{wenn hier.achsel_vater_da & hier.achselstuecke & !hier.achsel_vater}{dann august.bez +1}
{wenn hier.achsel_vater_da & hier.achselstuecke & !hier.achsel_vater}> „Hast du deinen Vater gesehen?“ Du sagst, dass er bis Mitternacht hat. Sie nickt und stellt einen zweiten Teller hin.
{wenn hier.achsel_durch}{dann august.bez -1, schuld +1}
{wenn hier.achsel_durch}> „Hast du deinen Vater gesehen?“ Er kommt um eins, ohne die Armbinde. Er isst, wäscht den Teller ab und geht schlafen. Erst eine Woche später erfährst du, dass er an diesem Abend aus dem Rat ausgetreten ist.
{wenn hier.achsel_junge}{dann folge kalle_wieder 1933-10..1936-06}
{wenn hier.achsel_junge}> Die Fäden hat ein Junge abgeschnitten, erzählst du, für seine Sammlung. Deine Mutter fragt, ob er wenigstens einen Mantel anhatte.
{wenn hier.achselstuecke}> Sie näht dir auf jede Schulter einen Knopf. Danach sieht es aus wie ein Mantel.
{wenn !hier.achselstuecke}{dann achselstuecke, nerven +1}
{wenn !hier.achselstuecke}> Du bist durchgekommen, mit allem, was auf deinen Schultern ist. Jetzt stehst du in der Küche damit. Du holst dir die Schere selbst aus der Schublade. Wenn es schon sein muss, dann hier.
> Es gibt Kartoffeln. Sie hat sie unter dem Kopfkissen warm gehalten.
-> nachwort
:gefasst
{dann nerven +1}
@ strasse nacht | matrose l zeigt +schere | matrose ml zorn | soldat m weit | du r mantel schirm
matrose: Das ist vorbei, Kamerad. Runter damit.
> Zwei halten dich an den Armen. Um euch bleiben Leute stehen.
{wenn willi.lebt & willi.kennt}held: Fragt Willi Krause, der kennt mich.
{wenn willi.lebt & willi.kennt}matrose: Den Krause? Na, dann mach ich es vorsichtig.
{wenn !(willi.lebt & willi.kennt)}> Es klingt wie Leinwand, die im Wind reißt. Einer der Zuschauer klatscht, dann lässt er es.
{wenn willi.lebt & willi.kennt}> Er macht es wirklich vorsichtig. Es klingt trotzdem wie Leinwand, die im Wind reißt.
@ kueche nacht +tisch | mathilde l nah traurig | du r nah mantel barhaupt
> Deine Mutter macht die Tür auf, bevor du klopfst. Sie sieht dir auf die Schultern und dann ins Gesicht. Sie fragt nicht. Sie holt den Nähkorb.
:nachwort
= druck
# Was davon stimmt
> Am 9. November 1918 wurde in Berlin die Republik ausgerufen. In den Tagen danach nahmen Soldaten und Arbeiter mit roten Armbinden heimkehrenden Offizieren auf der Straße Achselstücke, Kokarden und Waffen ab, an Bahnhöfen und Brücken. Getötet wurde dabei kaum jemand, vergessen hat es auch kaum einer. Der Weg vom Schlesischen Tor über Landwehrkanal und Flutgraben nach Treptow stimmt. Die Höfe, der Junge mit der Zigarrenkiste und die Wache mit August Wieland sind erfunden.
` },
{ id: 'scheune', ort: 'Mark Brandenburg', art: 'fest', zeit: '1918-11-25..1919-01', bei: 'abst zerst rat verw', dann: '', t: `
# Landmaschine
@ scheune nacht | willi l nah +lampe | kiste 60 84 s90 | bruch 78 76 s90 | du mr weit mantel schieber
> Willis Onkel hat in der Mark eine Scheune. In einer mondlosen Nacht rollt ein Güterwagen auf ein Nebengleis, und auf dem Frachtbrief steht „Landmaschine“. Darin liegt eine Fokker D.VII, zerlegt. Alle Maschinen dieses Typs müssen nach dem Waffenstillstand abgeliefert werden. Diese steht auf keiner Liste.
?? Willi sieht dich an. Was macht ihr mit ihr?
? Sie unter dem Heu verstecken, bis man sie wieder braucht. {scheune ~willi, folge scheune_reliquie 1935-03..1936-06, folge scheune_flucht 1943-02..1943-06, nerven +1}
?> Willi schiebt den Riegel vor. „Bis vier muss alles drin sein“, sagt er. „Um fünf melkt mein Onkel.“
? Sie stehen lassen, den Frachtbrief zerreißen und nach Hause gehen. {} -> weg
! landmaschine
:ganz
@ scheune nacht | willi l nah froh +lampe | du mr nah mantel schieber
> Ihr geht dreimal um das Heu herum und leuchtet hinein. Zu sehen ist nichts, nur Heu. Willi erklärt am Morgen seinem Onkel, was er alles nicht gesehen hat.
-> gendarm
:halb
@ scheune nacht | willi l nah ernst +lampe | du mr nah mantel schieber
> Es ging nicht alles hinein. Was übrig ist, verbrennt ihr hinter der Scheune. Der Lack brennt grün. Willi sagt, eine halbe Fokker sei immer noch mehr, als die meisten Leute haben.
:gendarm
{wenn hier.scheune_gesehen}{dann akte +1}
{wenn hier.scheune_gesehen}> Der Gendarm kommt am Nachmittag noch einmal, wegen der kranken Kuh. Willi zeigt ihm eine gesunde. Der Gendarm schreibt auf, sie habe sich erstaunlich schnell erholt.
-> nachwort
:weg
@ wege | gendarm l +buch | bauer ml | du r mantel schieber weit
> Am nächsten Morgen fragt der Bahnhofsvorsteher, wem die Landmaschine gehört. Niemandem, sagt Willis Onkel, und so wird es aufgeschrieben.
:nachwort
= druck
# Was davon stimmt
> Im Herbst 1918 flogen mehr als vierzig Jagdstaffeln die Fokker D.VII, und alle Maschinen sollten ausgeliefert werden. Anthony Fokker schmuggelte viele davon in Güterzügen über die Grenze nach Holland. Auch sonst verschwand manches in Schuppen und Scheunen. Willis Onkel und seine Scheune sind erfunden.
` },
] });
})();

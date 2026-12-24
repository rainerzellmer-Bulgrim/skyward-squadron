(() => {
'use strict';
/* Akt I: Johannisthal, 1910–1914. Zeitraffer-Fassung (Stufe 0): Stationen und tragende Szenen, noch ohne Missionen. */
K2.akt({ nr: 1, titel: 'Johannisthal', zeit: '1910..1914-10', frage: 'Name und Geburtsdatum',
fakten: {
  steuer_gehalten: 'Du hast mit zwölf zum ersten Mal ein Steuer gehalten.', bruch_geholfen: 'Du bist zum Wrack gelaufen, als die anderen stehen blieben.', bruch_gesehen: 'Du hast bei einem Absturz zugesehen.',
  arztbrief: 'Es gibt einen Arztbrief: Lene wurde durch Krankheit gehörlos.', arztbrief_weg: 'Der Brief über Lenes Krankheit ist im Ofen gelandet.', lene_liest: 'Lene hat gelernt, von den Lippen zu lesen.',
  luege_datum: 'Du hast dein Geburtsdatum gefälscht.', wahrheit_datum: 'Du hast dein wahres Alter angegeben und wurdest weggeschickt.', erster_alleinflug: 'Du bist mit fünfzehn zum ersten Mal allein geflogen.',
  gelandet_im_moor: 'Du hast einen Wettflug aufgegeben, um einem Verunglückten zu helfen.', wettflug_gewonnen: 'Du hast einen Wettflug gewonnen und einen Mann im Moor liegen sehen.', knopf: 'Du trägst einen Uniformknopf in der Tasche.',
  jonas_versprochen: 'Du hast Jonas versprochen, dass ihr zusammen fliegt.',
},
stationen: {
werk: { n: 'In der Werkstatt des Vaters', zeit: '1910-05..1912-02', ort: 'Johannisthal', bei: 'berlin kindheit', tuer: 'Nach der Schule in die Werkstatt.', dann: 'motor +2, august.bez +1', weiter: 'beese fokker gleiter rumpler', t: `
@ werkstatt | august ml seite ohr | du r +lampe hemd | motor 60 74 s75
> Du bist zwölf. Dein Vater hört einem Motor zu wie andere Leute einem Kranken. Du hältst die Lampe, reichst ihm die Schlüssel und kennst die Namen der Teile, bevor du weißt, was sie tun.
august: Hörst du das? Der dritte Zylinder lügt.` },
platz: { n: 'Laufbursche auf dem Flugplatz', zeit: '1910-05..1912-02', ort: 'Johannisthal', bei: 'berlin kindheit', tuer: 'Auf den Flugplatz, Botengänge für zehn Pfennig.', dann: 'ruf_truppe +1, geld +1', weiter: 'beese fokker rumpler', t: `
@ flugplatz +zaun | menge 26 82 s70 | flieger ml zeigt | du r +kanne hemd | taube 76 64 s80 boden steht
> Du bist zwölf und trägst Benzinkannen, Butterbrote und Nachrichten an Frauen. Die Flieger nennen dich Wieland, als wärst du einer von ihnen.
flieger: Wieland! Kanne voll, und dann die Füße weg vom Propeller.
> Am Zaun stehen Tausende. Du bist auf der richtigen Seite des Zauns.` },
schule: { n: 'Gymnasium mit Stipendium', zeit: '1910-05..1912-02', ort: 'Berlin', bei: 'berlin kindheit', tuer: 'Aufs Gymnasium. Ein Stipendium hat nicht jeder.', dann: 'wissen +1, mathilde.bez +1', weiter: 'beese gleiter rumpler', t: `
@ klasse | schueler l verschraenkt | schueler ml | du r hemd barhaupt +buch
> Du bist zwölf. Die anderen Jungen haben Väter mit Titeln. Du hast saubere Hände, weil deine Mutter jeden Abend nachsieht, und im Lateinheft zeichnest du Flügelprofile.` },
beese: { n: 'Flugschule Beese', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Melli Beese, die Frauen und Habenichtse fliegen lehrt.', dann: 'kunst +1', weiter: 'truppe see einfl mont', t: `
@ flugplatz | beese l huefte haube | du r leder haube | taube 60 66 s110 boden steht
> Melli Beese hat als erste Frau in Deutschland den Flugschein gemacht, gegen die Kollegen, die ihr heimlich das Benzin aus dem Tank ließen. Sie redet wenig. Wenn du etwas falsch machst, stellt sie den Motor ab und wartet.
beese: Noch einmal. Und diesmal sagen Sie mir vorher, was Sie falsch machen werden.` },
fokker: { n: 'Bei Fokker', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Fokker, dem Holländer mit den schnellen Maschinen.', dann: 'motor +1, ruf_presse +1', weiter: 'truppe einfl mont', t: `
@ halle | eindecker 62 78 s115 boden steht g-30 | fokker l zeigt froh | du r +schluessel kittel
> Anthony Fokker ist nur acht Jahre älter als du und verkauft jedem, der stehen bleibt, ein Flugzeug. Du schraubst nachts, was er am Tag vorführt.
fokker (froh): Haben Sie das angezogen? Gut. Dann fliege ich es jetzt.` },
gleiter: { n: 'Eigener Gleiter', zeit: '1912-03..1914-08-08', ort: 'Müggelberge', bei: 'berlin lehre', tuer: 'Einen eigenen Gleiter bauen, aus Bambus und Bettlaken.', dann: 'segel +2', weiter: 'truppe see mont', t: `
@ huegel | gleiter 60 36 s130 g-28 h8 | jonas l weit ruft hinten
> Zwölf Sekunden in der Luft, dann der Acker. Ihr flickt den Gleiter, tragt ihn wieder den Hang hinauf und fliegt vierzehn. Kein Motor, kein Lärm, nur der Stoff und dein Atem.` },
rumpler: { n: 'Bei Rumpler', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Rumpler, wo die Tauben gebaut werden. Feste Lehre, fester Lohn.', dann: 'motor +1, geld +1', weiter: 'truppe see einfl mont', t: `
@ halle | taube 60 76 s120 boden steht | du l kittel +pinsel | offizier r huefte
> Du lernst Leimen, Spannen, Nachmessen. Die Taube ist ein schönes Flugzeug: Sie sieht aus wie ein Vogel, und die Offiziere, die sie abholen, sagen das jedes Mal.
offizier (froh): Wie ein Vogel!` },
truppe: { n: 'Fliegertruppe, falsches Geburtsdatum', zeit: '1914-08-10..1914-10', ort: 'Döberitz', bei: 'soldat flug', tuer: 'Zur Fliegertruppe.', wenn: 'luege_datum', weiter: 'ffwest ffost', t: `
@ amt | arzt ml kinn | du r hemd barhaupt
> Der Arzt sieht dir in den Hals und in die Papiere. Beides genügt ihm.
arzt: Achtzehn also. Sagen Sie A.
> Du bekommst eine Uniform, die deinem Vorgänger gepasst hat.` },
see: { n: 'Marineflieger', zeit: '1914-08-10..1914-10', ort: 'Kiel', bei: 'soldat flug', tuer: 'Zu den Seefliegern nach Kiel.', wenn: 'luege_datum', dann: 'mehrmot +1', weiter: 'seef', t: `
@ hafen | see 62 46 s130 g-28 h12 | du l leder haube
> Das Wasser ist härter, als es aussieht. Du lernst, eine Maschine zu landen, die danach schwimmen soll. Zweimal schwimmst nur du.` },
einfl: { n: 'Einflieger im Werk', zeit: '1914-08-10..1914-10', ort: 'Johannisthal', bei: 'berlin flug', tuer: 'Im Werk bleiben und neue Maschinen einfliegen.', dann: 'kunst +1, geld +1', weiter: 'lehrw ffwest', t: `
@ flugplatz | eindecker 60 34 s140 g-26 n8 | meister l +buch
> Jede Maschine fliegt ihren ersten Flug mit dir. Du schreibst auf, was klappert, und sie holen sie ab, bevor die Farbe trocken ist.` },
mont: { n: 'Monteur im Feld', zeit: '1914-08-10..1914-10', ort: 'Belgien', bei: 'front1', tuer: 'Als Monteur mit ins Feld.', dann: 'motor +1, ruf_truppe +1', weiter: 'montf ffwest ffost', t: `
@ ruinen rauch | lkw 60 92 s85 | unteroffizier l zeigt | du r kittel schieber
> Ihr folgt der Truppe mit drei Lastwagen und einem Zelt. Die Dörfer an der Straße haben keine Dächer mehr.
unteroffizier: Du siehst auf die Motoren. Nicht auf die Häuser.` },
},
szenen: [
{ id: 'erster_flug', ort: 'Johannisthal', art: 'fest', zeit: '1910-06..1910-09', t: `
@ flugplatz | flieger l zeigt | august m | du r hemd | taube 78 70 s80 boden steht
> Dein Vater hat einem Piloten den Motor gerichtet und will kein Geld dafür. Er will mitfliegen, mit dir. Du sitzt auf einem Brett zwischen Drähten. Dann fällt der Boden unter dir weg.
august: Halt dich fest. Nicht an mir, an der Strebe.
> Oben dreht sich der Pilot um und zeigt auf das Steuer.
? Danach greifen. {steuer_gehalten ~august} -> steuer
? Die Strebe festhalten. {august.bez +1} -> strebe
:steuer
@ land | taube 56 40 s170 g-32 r24 h10
> Es zittert in deiner Hand wie etwas Lebendiges. Berlin kippt nach links, weil du nach links willst.
-> ende
:strebe
@ luft | august ml nah angst | du r halb
> Dein Vater sieht nicht nach unten. Er hört auf den Motor. Zum ersten Mal siehst du, dass er Angst hat.
` },
{ id: 'jonas', ort: 'Johannisthal', art: 'fest', zeit: '1910-09..1911-05', rolle: { junge: 'neu: jonas' }, dann: 'trifft junge', t: `
@ flugplatz +zaun | taube 68 30 s90 g-24 | junge l zeigt froh | du r hemd
> Am Zaun steht ein Junge mit guten Schuhen und erklärt dir, warum Flugzeuge oben bleiben, falsch, aber mit Begeisterung. Er heißt Jonas Herzfeld. Sein Vater ist Arzt in Treptow.
junge (froh): Wenn wir selbst eins bauen, müssen wir niemanden fragen.
? Ihm die Hand darauf geben. {jonas.bez +2, jonas_versprochen} -> hand
? Ihm erst erklären, wie es wirklich geht. {jonas.bez +1, wissen +1}
junge (lacht): Siehst du. Genau dafür brauche ich dich.
-> ende
:hand
junge: Abgemacht. Du baust, ich rede.
` },
{ id: 'willi', ort: 'Johannisthal', art: 'fest', zeit: '1910-10..1912-06', rolle: { lehrling: 'neu: willi' }, dann: 'trifft lehrling', t: `
@ werkstatt | lehrling ml | du r hemd | meister l verschraenkt zorn
> Der neue Lehrling heißt Willi Krause, isst zwei Brote und spart das dritte für seine Geschwister. Am Abend fehlt beim Meister ein Satz Zündkerzen.
meister (zorn): Wer war es?
lehrling: Ich nicht. Aber mir glaubt das ja keiner.
? Sagen, dass Willi den ganzen Tag bei dir war. {willi.bez +2, willi.schuld +1} -> mit
? Nichts sagen. {willi.bez -1}
> Der Meister zieht ihm die Kerzen vom Lohn ab. Willi sieht dich nicht an.
-> ende
:mit
lehrling (froh): Das vergesse ich dir nicht.
` },
{ id: 'flugwoche', ort: 'Johannisthal', art: 'fest', zeit: '1911-09-24..1911-10-01', t: `
@ tribuene | taube 74 30 s110 g28 n-34 r12 | menge 60 98 s100 vorn
> Flugwoche. Kapelle, Würste, Zylinder. Eine Maschine hängt zu steil am Himmel, und dann hängt sie dort nicht mehr. Das Wrack liegt fünfzig Schritte vor dir.
? Hinlaufen. {bruch_geholfen ~willi} -> hin
? Stehen bleiben. {bruch_gesehen} -> steh
:hin
@ tribuene | bruch 74 74 s110 | flieger 62 96 weit liegt wunde | du 34 weit kniet hemd
> Der Pilot lebt noch. Er sagt dir seinen Namen und bittet dich, ihn dir zu merken. Du merkst ihn dir. Die Kapelle spielt weiter, damit das Publikum bleibt.
-> ende
:steh
@ tribuene | bruch 76 72 s90 | herr l seite | du r hemd angst
> Nach einer Weile spielt die Kapelle weiter. Neben dir isst jemand seine Wurst zu Ende.
` },
{ id: 'lene_krank', ort: 'Berlin', art: 'fest', zeit: '1911-11..1912-02', t: `
@ stube nacht | bett 62 92 s120 | lene 50 74 halb liegt schlaf | mathilde l traurig kinn
> Lene ist sechs und fiebert neun Tage. Am zehnten steht sie auf und erschrickt nicht mehr, wenn die Tür zuschlägt.
> Der Arzt schreibt einen Brief für die Schule: Gehör nach Hirnhautentzündung verloren, vorher gesund.
? Den Brief in die Blechdose zu den Urkunden legen. {arztbrief ~mathilde #arztbrief}
? Den Brief abgeben und nicht weiter daran denken. {arztbrief_weg}
` },
{ id: 'lene_lesen', ort: 'Berlin', zeit: '1912-03..1914-07', t: `
@ stube | lene ml seite spricht | du r
> Lene sitzt am Fenster und bewegt die Lippen. Sie macht den Leuten auf der Straße nach, was sie sagen. Hören kann sie es nicht. Sie sieht es.
? Jeden Abend mit ihr Lippenlesen üben. {lene_liest ~lene, lene.bez +2} -> ueben
? Ihr ein Bilderbuch kaufen. {lene.bez +1}
-> ende
:ueben
lene (froh): Du sprichst undeutlich. Noch einmal.
` },
{ id: 'kaethe', ort: 'Johannisthal', art: 'fest', zeit: '1912-04..1913-10', rolle: { schuelerin: 'neu: kaethe' }, dann: 'trifft schuelerin', t: `
@ flugplatz | taube 70 66 s95 boden steht | schuelerin l haube | schueler mr lacht verschraenkt | schueler r froh
> Käthe Brandis hat für den Flugunterricht das Klavier ihrer Großmutter verkauft. Zwei Flugschüler haben ihr Zucker in den Tank getan und stehen grinsend an der Halle.
? Ihr den Tank zeigen, bevor sie startet. {kaethe.bez +2, kaethe.schuld +1} -> zeigen
? Warten, ob sie es selbst merkt. {kaethe.bez +1}
> Sie riecht am Benzin. Dann geht sie zu den beiden hinüber und fragt sehr höflich:
schuelerin (froh): Wer von Ihnen möchte zuerst fliegen?
-> ende
:zeigen
schuelerin: Danke. Und jetzt sagen Sie mir noch, wer es war.
` },
{ id: 'allein', ort: 'Johannisthal', art: 'fest', zeit: '1913-02-22..1913-02-28', dann: 'erster_alleinflug ~kaethe', t: `
@ land | taube 54 42 s180 g-30 r8 h10
> Du bist seit einer Woche fünfzehn und fliegst zum ersten Mal allein. Der zweite Sitz ist leer, und die Maschine steigt schneller, als du es kennst.
@ halle | flieger l hinten | kaethe m traurig barhaupt | du r leder
> In denselben Tagen stürzt in Köln Bruno Werntgen ab, der mit sechzehn der jüngste Flieger der Welt war. Er ist neunzehn geworden. Auf dem Platz spricht niemand lauter als nötig.
? Am nächsten Morgen wieder fliegen. {nerven +1, kunst +1}
? Erst jede Verspannung nachmessen, dann fliegen. {motor +1}
` },
{ id: 'moor', ort: 'Beeskow', zeit: '1913-05..1914-06', bei: 'beese fokker rumpler', t: `
@ moor | taube 60 28 s110 g-24 | bruch 44 82 s75
> Überlandflug, sechs Maschinen, ein Preis. Bei Beeskow liegt der Führende kopfüber im Moor. Ein Arm bewegt sich.
? Landen. {gelandet_im_moor, ruf_truppe +2} -> land
? Weiterfliegen und es im Ziel melden. {wettflug_gewonnen, geld +2, ruf_presse +1} -> weiter
:land
@ moor +schilf | bruch 82 76 s80 | du ml halb leder haube | flieger 60 80 halb liegt wunde
> Es dauert drei Stunden, bis die Bauern mit Brettern kommen. So lange hältst du seinen Kopf über dem Wasser. Den Preis bekommt der Dritte.
-> ende
:weiter
@ tribuene | zylinder l reicht froh | du mr leder haube | dame r froh
> Man gibt dir einen Lorbeerkranz mit Schleife. Den Mann haben Bauern herausgezogen, sagt später jemand. Oder es war ein anderer.
` },
{ id: 'vorfuehrung', ort: 'Johannisthal', art: 'fest', zeit: '1914-05..1914-07', bei: 'fokker beese rumpler', t: `
@ flugplatz | eindecker 62 32 s140 g-20 r168 h4 | offizier l | offizier ml zeigt
> Fokker führt seinen neuen Eindecker vor. Er legt ihn auf den Rücken, und auf der Tribüne vergessen die Offiziere das Rauchen. Danach fragen sie nicht nach dem Preis.
offizier: Was kann er tragen?
? „Einen Mann und eine Meinung“, sagen. {ruf_truppe +1}
? Zuhören, was sie untereinander reden. {wissen +1} -> hoeren
-> ende
:hoeren
> Sie reden von Kilogramm. Es dauert eine Weile, bis du begreifst, dass sie Bomben meinen.
` },
{ id: 'beese_verhaftet', art: 'fest', zeit: '1914-08-01', bei: 'beese', t: `
@ flugplatz | gendarm l | beese m haube | gendarm r
> Die Schule steht seit April leer. Am ersten Kriegstag holen sie Melli Beese ab. Sie ist mit einem Franzosen verheiratet und gilt damit als feindliche Ausländerin. Die erste Frau mit deutschem Flugschein steht zwischen zwei Gendarmen und sieht nach dem Wind.
? Ihr die Handschuhe bringen, die auf dem Sitz liegen. {ruf_truppe +1, nerven +1}
? Die Hallentür für sie abschließen. {wissen +1}
` },
{ id: 'luege', ort: 'Berlin', art: 'fest', zeit: '1914-08-03..1914-08-06', t: `
= formular
@ amt +schreibtisch | schreiber ml +pinsel | du r hemd schieber
> Mobilmachung. Vor dem Meldebüro stehen zweihundert Mann, und alle singen. Du bist sechzehn. Genommen wird man mit siebzehn.
# Geburtsdatum: ______________
? 14. Februar 1896. Es ist nur eine Zahl. {luege_datum ~mathilde #soldbuch, folge ariernachweis 1935-02..1936-06} -> luege
? 14. Februar 1898. Es ist die Wahrheit. {wahrheit_datum, mathilde.bez +1} -> wahr
:luege
> Der Schreiber sieht auf, sieht dein glattes Kinn an und stempelt.
@ kueche nacht +tisch | mathilde ml +brief traurig | du r hemd barhaupt
> Zu Hause liest deine Mutter das Papier zweimal. Dann faltet sie es sehr klein zusammen.
{wenn jonas.kennt}jonas: Bei mir haben sie zweimal gefragt. Nach der Konfession, meine ich, nicht nach dem Alter.
-> ende
:wahr
schreiber: Komm nächstes Jahr wieder. Dann ist es allerdings vorbei.
> Hinter dir lachen sie.
` },
{ id: 'knopf_fund', ort: 'Berlin', zeit: '1914-08-11..1914-10', t: `
@ bahnhof | frau l traurig | soldat ml winkt | du r schieber
> Auf dem Bahnhof reißt einem Landwehrmann ein Knopf ab, während er seine Frau umarmt. Der Zug fährt an. Der Knopf rollt dir vor die Füße, Messing, 1914.
? Aufheben. {knopf #knopf}
? Der Frau geben. {ruf_truppe +1}
` },
] });
})();

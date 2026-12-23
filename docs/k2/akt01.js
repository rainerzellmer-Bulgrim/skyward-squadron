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
> Du bist zwölf. Dein Vater hört einem Motor zu wie andere Leute einem Kranken. Du hältst die Lampe, reichst Schlüssel und kennst die Namen der Teile, bevor du weißt, was sie tun.` },
platz: { n: 'Laufbursche auf dem Flugplatz', zeit: '1910-05..1912-02', ort: 'Johannisthal', bei: 'berlin kindheit', tuer: 'Auf den Flugplatz, Botengänge für zehn Pfennig.', dann: 'ruf_truppe +1, geld +1', weiter: 'beese fokker rumpler', t: `
> Du bist zwölf und trägst Benzinkannen, Butterbrote und Nachrichten an Frauen. Die Flieger nennen dich Wieland, als wärst du einer von ihnen. Am Zaun stehen Tausende. Du bist auf der richtigen Seite.` },
schule: { n: 'Gymnasium mit Stipendium', zeit: '1910-05..1912-02', ort: 'Berlin', bei: 'berlin kindheit', tuer: 'Aufs Gymnasium. Ein Stipendium hat nicht jeder.', dann: 'wissen +1, mathilde.bez +1', weiter: 'beese gleiter rumpler', t: `
> Du bist zwölf. Die anderen Jungen haben Väter mit Titeln. Du hast saubere Hände, weil deine Mutter jeden Abend nachsieht, und im Lateinheft zeichnest du Flügelprofile.` },
beese: { n: 'Flugschule Beese', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Melli Beese, die Frauen und Habenichtse fliegen lehrt.', dann: 'kunst +1', weiter: 'truppe see einfl mont', t: `
> Melli Beese hat als erste Frau in Deutschland den Flugschein gemacht, gegen die Kollegen, die ihr Benzin aus dem Tank ließen. Sie redet wenig. Wenn du etwas falsch machst, stellt sie den Motor ab und wartet.
beese: Noch einmal. Und diesmal sagen Sie mir vorher, was Sie falsch machen werden.` },
fokker: { n: 'Bei Fokker', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Fokker, dem Holländer mit den schnellen Maschinen.', dann: 'motor +1, ruf_presse +1', weiter: 'truppe einfl mont', t: `
> Anthony Fokker ist nur acht Jahre älter als du und verkauft jedem, der stehen bleibt, ein Flugzeug. Du schraubst nachts, was er am Tag vorführt.
fokker: Haben Sie das angezogen? Gut. Dann fliege ich es jetzt.` },
gleiter: { n: 'Eigener Gleiter', zeit: '1912-03..1914-08-08', ort: 'Müggelberge', bei: 'berlin lehre', tuer: 'Einen eigenen Gleiter bauen, aus Bambus und Bettlaken.', dann: 'segel +2', weiter: 'truppe see mont', t: `
> Zwölf Sekunden in der Luft, dann der Acker. Ihr flickt, tragt ihn wieder hinauf und fliegt vierzehn. Kein Motor, kein Lärm, nur der Stoff und dein Atem.` },
rumpler: { n: 'Bei Rumpler', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Rumpler, wo die Tauben gebaut werden. Feste Lehre, fester Lohn.', dann: 'motor +1, geld +1', weiter: 'truppe see einfl mont', t: `
> Du lernst Leimen, Spannen, Nachmessen. Die Taube ist ein schönes Flugzeug: Sie sieht aus wie ein Vogel, und die Offiziere, die sie abholen, sagen das jedes Mal.` },
truppe: { n: 'Fliegertruppe, falsches Geburtsdatum', zeit: '1914-08-10..1914-10', ort: 'Döberitz', bei: 'soldat flug', tuer: 'Zur Fliegertruppe.', wenn: 'luege_datum', weiter: 'ffwest ffost', t: `
> Der Arzt sieht dir in den Hals und in die Papiere. Beides genügt ihm. Du bekommst eine Uniform, die deinem Vorgänger gepasst hat.` },
see: { n: 'Marineflieger', zeit: '1914-08-10..1914-10', ort: 'Kiel', bei: 'soldat flug', tuer: 'Zu den Seefliegern nach Kiel.', wenn: 'luege_datum', dann: 'mehrmot +1', weiter: 'seef', t: `
> Das Wasser ist härter, als es aussieht. Du lernst, eine Maschine zu landen, die danach schwimmen soll.` },
einfl: { n: 'Einflieger im Werk', zeit: '1914-08-10..1914-10', ort: 'Johannisthal', bei: 'berlin flug', tuer: 'Im Werk bleiben und neue Maschinen einfliegen.', dann: 'kunst +1, geld +1', weiter: 'lehrw ffwest', t: `
> Jede Maschine fliegt ihren ersten Flug mit dir. Du schreibst auf, was klappert, und sie holen sie ab, bevor die Farbe trocken ist.` },
mont: { n: 'Monteur im Feld', zeit: '1914-08-10..1914-10', ort: 'Belgien', bei: 'front1', tuer: 'Als Monteur mit ins Feld.', dann: 'motor +1, ruf_truppe +1', weiter: 'montf ffwest ffost', t: `
> Ihr folgt der Truppe mit drei Lastwagen und einem Zelt. Die Dörfer an der Straße haben keine Dächer mehr. Der Unteroffizier sagt, ihr sollt auf die Motoren sehen.` },
},
szenen: [
{ id: 'erster_flug', ort: 'Johannisthal', art: 'fest', zeit: '1910-06..1910-09', t: `
> Der Pilot hat noch Platz auf dem Rumpf, und dein Vater hat einen gut bei ihm. Du sitzt auf einem Brett zwischen Drähten. Dann fällt der Platz unter dir weg.
august: Halt dich fest. Nicht an mir, an der Strebe.
> Oben dreht sich der Pilot um und zeigt auf das Steuer.
? Danach greifen. {steuer_gehalten ~august} -> steuer
? Die Strebe festhalten. {august.bez +1} -> strebe
:steuer
> Es zittert in deiner Hand wie etwas Lebendiges. Berlin kippt nach links, weil du nach links willst.
-> ende
:strebe
> Dein Vater sieht nicht nach unten. Er hört auf den Motor. Zum ersten Mal siehst du, dass er Angst hat.
` },
{ id: 'jonas', ort: 'Johannisthal', art: 'fest', zeit: '1910-09..1911-05', rolle: { junge: 'neu: jonas' }, dann: 'trifft junge', t: `
> Am Zaun steht ein Junge mit guten Schuhen und erklärt dir den Auftrieb, falsch, aber mit Begeisterung. Er heißt Jonas Herzfeld. Sein Vater ist Arzt in Treptow.
junge: Wenn wir einen eigenen bauen, müssen wir niemanden fragen.
? Ihm die Hand darauf geben. {jonas.bez +2, jonas_versprochen}
? Ihm erst den Auftrieb erklären. {jonas.bez +1, wissen +1}
` },
{ id: 'willi', ort: 'Johannisthal', art: 'fest', zeit: '1910-10..1912-06', rolle: { lehrling: 'neu: willi' }, dann: 'trifft lehrling', t: `
> Der neue Lehrling heißt Willi Krause, isst zwei Brote und spart das dritte für seine Geschwister. Beim Meister fehlt am Abend ein Satz Kerzen.
lehrling: Ich war es nicht. Aber mir glauben sie es sowieso.
? Sagen, dass Willi bei dir war. {willi.bez +2, willi.schuld +1}
? Nichts sagen. {willi.bez -1}
` },
{ id: 'flugwoche', ort: 'Johannisthal', art: 'fest', zeit: '1911-09-24..1911-10-01', t: `
> Flugwoche. Kapelle, Würste, Zylinder. Eine Maschine hängt zu steil am Himmel, und dann hängt sie dort nicht mehr. Der Bruch liegt fünfzig Schritte vor dir.
? Hinlaufen. {bruch_geholfen ~willi} -> hin
? Stehen bleiben. {bruch_gesehen} -> steh
:hin
> Er sagt dir seinen Namen und bittet dich, ihn dir zu merken. Du merkst ihn dir. Die Kapelle spielt weiter, damit das Publikum bleibt.
-> ende
:steh
> Nach einer Weile spielt die Kapelle weiter. Neben dir isst jemand seine Wurst zu Ende.
` },
{ id: 'lene_krank', ort: 'Berlin', art: 'fest', zeit: '1911-11..1912-02', t: `
> Lene ist sechs und fiebert neun Tage. Am zehnten steht sie auf und erschrickt nicht mehr, wenn die Tür zuschlägt.
> Der Arzt schreibt einen Brief für die Schule: Gehör nach Hirnhautentzündung verloren, vorher gesund.
? Den Brief in die Blechdose zu den Urkunden legen. {arztbrief ~mathilde #arztbrief}
? Den Brief abgeben und nicht weiter daran denken. {arztbrief_weg}
` },
{ id: 'lene_lesen', ort: 'Berlin', zeit: '1912-03..1914-07', t: `
> Lene sitzt am Fenster und bewegt die Lippen. Sie macht den Leuten auf der Straße nach, was sie sagen.
? Jeden Abend mit ihr üben. {lene_liest ~lene, lene.bez +2}
? Ihr ein Bilderbuch kaufen. {lene.bez +1}
` },
{ id: 'kaethe', ort: 'Johannisthal', art: 'fest', zeit: '1912-04..1913-10', rolle: { schuelerin: 'neu: kaethe' }, dann: 'trifft schuelerin', t: `
> Käthe Brandis hat für den Flugunterricht das Klavier ihrer Großmutter verkauft. Zwei Flugschüler haben ihr Zucker in den Tank getan und stehen grinsend an der Halle.
? Ihr den Tank zeigen, bevor sie startet. {kaethe.bez +2, kaethe.schuld +1}
? Warten, ob sie es selbst merkt. {kaethe.bez +1} -> selbst
-> ende
:selbst
> Sie riecht am Benzin, geht zu den beiden hinüber und fragt sehr höflich, wer von ihnen zuerst fliegen möchte.
` },
{ id: 'allein', ort: 'Johannisthal', art: 'fest', zeit: '1913-02-22..1913-02-28', dann: 'erster_alleinflug ~kaethe', t: `
> Du bist seit einer Woche fünfzehn. Der zweite Sitz ist leer, und die Maschine steigt schneller, als du es kennst.
> In diesen Tagen stürzt in Köln Bruno Werntgen ab, der mit sechzehn der jüngste Flieger der Welt war. Er ist neunzehn geworden. Auf dem Platz spricht niemand lauter als nötig.
? Am nächsten Morgen wieder fliegen. {nerven +1, kunst +1}
? Erst jede Verspannung nachmessen, dann fliegen. {motor +1}
` },
{ id: 'moor', ort: 'Beeskow', zeit: '1913-05..1914-06', bei: 'beese fokker rumpler', t: `
> Überlandflug, sechs Maschinen, ein Preis. Bei Beeskow liegt der Führende kopfüber im Moor. Ein Arm bewegt sich.
? Landen. {gelandet_im_moor, ruf_truppe +2} -> land
? Weiterfliegen und es im Ziel melden. {wettflug_gewonnen, geld +2, ruf_presse +1} -> weiter
:land
> Es dauert drei Stunden, bis die Bauern mit Brettern kommen. Du hältst seinen Kopf über dem Wasser. Den Preis bekommt der Dritte.
-> ende
:weiter
> Man gibt dir einen Lorbeerkranz mit Schleife. Den Mann haben Bauern herausgezogen, sagt später jemand. Oder es war ein anderer.
` },
{ id: 'vorfuehrung', ort: 'Johannisthal', art: 'fest', zeit: '1914-05..1914-07', bei: 'fokker beese rumpler', t: `
> Fokker führt seinen neuen Eindecker vor. Er legt ihn auf den Rücken, und auf der Tribüne vergessen die Offiziere das Rauchen. Danach fragen sie nicht nach dem Preis. Sie fragen, was er tragen kann.
? „Einen Mann und eine Meinung“, sagen. {ruf_truppe +1}
? Zuhören, was sie untereinander reden. {wissen +1}
` },
{ id: 'beese_verhaftet', art: 'fest', zeit: '1914-08-01', bei: 'beese', t: `
> Die Schule steht seit April leer. Am ersten Kriegstag holen sie Melli Beese ab. Sie ist mit einem Franzosen verheiratet und gilt damit als feindliche Ausländerin. Die erste Frau mit deutschem Flugschein steht zwischen zwei Gendarmen und sieht nach dem Wind.
? Ihr die Handschuhe bringen, die auf dem Sitz liegen. {ruf_truppe +1, nerven +1}
? Die Hallentür für sie abschließen. {wissen +1}
` },
{ id: 'luege', ort: 'Berlin', art: 'fest', zeit: '1914-08-03..1914-08-06', t: `
= formular
> Mobilmachung. Vor dem Büro stehen zweihundert Mann, und alle singen. Du bist sechzehn. Genommen wird man mit siebzehn.
# Geburtsdatum: ______________
? 14. Februar 1896. Es ist nur eine Zahl. {luege_datum ~mathilde #soldbuch, folge ariernachweis 1935-02..1936-06} -> luege
? 14. Februar 1898. Es ist die Wahrheit. {wahrheit_datum, mathilde.bez +1} -> wahr
:luege
> Der Schreiber sieht auf, sieht dein Kinn an und stempelt. Zu Hause liest deine Mutter das Papier zweimal. Dann faltet sie es sehr klein zusammen.
{wenn jonas.kennt}jonas: Bei mir haben sie zweimal gefragt. Nach der Konfession, meine ich, nicht nach dem Alter.
-> ende
:wahr
> „Komm nächstes Jahr wieder“, sagt der Schreiber. „Dann ist es allerdings vorbei.“ Hinter dir lachen sie.
` },
{ id: 'knopf_fund', ort: 'Berlin', zeit: '1914-08-11..1914-10', t: `
> Auf dem Bahnhof reißt einem Landwehrmann ein Knopf ab, während er seine Frau umarmt. Der Zug fährt an. Der Knopf rollt dir vor die Füße, Messing, 1914.
? Aufheben. {knopf #knopf}
? Der Frau geben. {ruf_truppe +1}
` },
] });
})();

(() => {
'use strict';
/* Akt I: Johannisthal, 1910–1914. Acht Flüge, ein Gang zu Fuß über den Platz und zwei Handwerksspiele (src/k2/flug) hängen als Zeilen „! name“ in den Szenen.
   Wer einen Einsatz nicht spielt, bekommt ihn erzählt. Wo es im Zeitraffer eine Wahl gab, steht sie unter :frage, dann entscheidet man dort. */
K2.akt({ nr: 1, titel: 'Johannisthal', zeit: '1910..1914-10', frage: 'Name und Geburtsdatum',
fakten: {
  steuer_gehalten: 'Du hast mit zwölf zum ersten Mal ein Steuer gehalten.', bruch_geholfen: 'Du bist zum Wrack gelaufen, als die anderen stehen blieben.', bruch_gesehen: 'Du hast bei einem Absturz zugesehen.',
  arztbrief: 'Es gibt einen Arztbrief: Lene wurde durch Krankheit gehörlos.', arztbrief_weg: 'Der Brief über Lenes Krankheit ist im Ofen gelandet.', lene_liest: 'Lene hat gelernt, von den Lippen zu lesen.',
  luege_datum: 'Du hast dein Geburtsdatum gefälscht.', wahrheit_datum: 'Du hast dein wahres Alter angegeben und wurdest weggeschickt.', erster_alleinflug: 'Du bist mit fünfzehn zum ersten Mal allein geflogen.',
  gelandet_im_moor: 'Du hast einen Wettflug aufgegeben, um einem Verunglückten zu helfen.', wettflug_gewonnen: 'Du hast einen Wettflug gewonnen und einen Mann im Moor liegen sehen.', knopf: 'Du trägst einen Uniformknopf in der Tasche.',
  jonas_versprochen: 'Du hast Jonas versprochen, dass ihr zusammen fliegt.',
  motor_gehoert: 'Mit zwölf hast du beim ersten Hinhören gewusst, welcher Zylinder nicht zündet.', haus_gesehen: 'Bei deinem ersten Flug hast du deine Mutter mit dem Bettlaken winken sehen.', andenken_verhindert: 'Du hast die Andenkenjäger von einem Wrack ferngehalten.',
  gleiter_weit: 'Dein eigener Gleiter hat dich bis über den Weg am Fuß der Müggelberge getragen.', draehte_gut: 'Vor deinem ersten Alleinflug hast du die Drähte richtig gestimmt.', draehte_schief: 'Deinen ersten Alleinflug hast du mit einer schief gespannten Maschine gemacht.', feile_gesehen: 'An deiner Maschine bei Beese hing ein Draht, den jemand angefeilt hatte.',
  notlandung_heil: 'Du hast eine Maschine mit totem Motor heil auf ein Feld gesetzt, mit deinem Vater an Bord.', wettflug_verloren: 'Du hast einen Mann im Moor liegen sehen, bist weitergeflogen und hast trotzdem verloren.',
  sack_treffer: 'Du hast vor Offizieren Sandsäcke in einen Kreidekreis geworfen und getroffen.', sack_daneben: 'Du hast vor Offizieren Sandsäcke geworfen und den Kreis verfehlt.', erschossen: 'Bei einer Übung in Döberitz hat dich ein Schiedsrichter für tot erklärt.', tasche_weit: 'Deine erste Meldung ist neben dem Stabszelt im Acker gelandet.',
  huepfer_heil: 'Dein erster Flugtag am Steuer: drei Sprünge, keine Strebe gebrochen.', huepfer_bruch: 'An deinem ersten Flugtag am Steuer hast du eine Maschine zu Bruch geflogen.',
},
einsaetze: { // Flüge (src/k2/flug): meldet = was er in die Akte schreiben kann, raffer = wie er ausgeht, wenn man ihn nur erzählt bekommt (g Gewicht, aus Marke)
  huepfer: { modul: 'flug', n: 'Drei Sprünge', art: 'Flug', wahl: ['Einsteigen. Du fliegst selbst.', 'Den Morgen nur erzählen lassen.'], laedt: 'Das Taschentuch hängt still …', probe: { stn: 'beese', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Frühjahr 1912, wenn er zu Beese, zu Fokker oder zu Rumpler geht. Je nachdem steht ein anderer Lehrer neben einer anderen Maschine.', meldet: '', raffer: [
    { g: 3, aus: 'heil', w: '', zahl: { heil: 3 }, t: 'Der erste Sprung ist kürzer als ein Kirchenschiff. Beim dritten fliegst du eine ganze Runde und merkst erst unten, dass du die Luft angehalten hast.' },
    { g: 2, aus: 'bruch', w: '', zahl: {}, t: 'Beim zweiten Sprung ziehst du zu früh. Sie wird weich, kippt über den linken Flügel, und dann hörst du Holz.' } ] },
  zylinder: { modul: 'flug', n: 'Einer von sieben', art: 'Handwerk', wahl: ['Hinhören. Du findest den Zylinder selbst.', 'Den Abend nur erzählen lassen.'], laedt: 'Der Motor wird angeworfen …', probe: { stn: 'werk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Mai 1910. Er ist zwölf. Was er dabei lernt, hilft ihm drei Jahre später über den Feldern von Altglienicke.', meldet: 'motor_gehoert', raffer: [
    { g: 2, aus: 'gehoert', w: 'motor_gehoert', zahl: {}, t: 'Zuerst hörst du nur Lärm. Dann hörst du in dem Lärm eine Lücke, immer an derselben Stelle. Es ist der dritte.' },
    { g: 3, aus: 'gefunden', w: '', zahl: {}, t: 'Du zeigst auf den fünften, dann auf den zweiten. Beim dritten Versuch nickt er. Ein gebrochener Kolbenring, nicht größer als ein Armreif.' } ] },
  mitflug: { modul: 'flug', n: 'Der erste Flug', art: 'Flug', wahl: ['Einsteigen.', 'Den Flug nur erzählen lassen.'], laedt: 'Die Mütze nach hinten, gegen den Wind …', probe: { stn: 'werk' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Flug im Sommer 1910. Ob er nach dem Steuer greift, steht danach in seiner Akte.', meldet: 'haus_gesehen', raffer: [
    { g: 1, aus: 'frage', w: 'haus_gesehen', zahl: {}, t: 'Über Treptow zeigt dein Vater nach unten. Auf dem Hof an der Spree steht deine Mutter und winkt mit dem Bettlaken. Dann dreht sich der Pilot um und zeigt auf das Steuer.' },
    { g: 1, aus: 'frage', w: '', zahl: {}, t: 'Von oben sind die Häuser so groß wie Streichholzschachteln. In einer davon wohnt ihr, aber du findest sie nicht. Dann dreht sich der Pilot um und zeigt auf das Steuer.' } ] },
  flugwoche: { modul: 'flug', n: 'Flugwoche', art: 'zu Fuß', wahl: ['Die Kanne nehmen und losgehen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Die Kapelle stimmt die Instrumente …', probe: { stn: 'platz', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Herbst 1911. Ob er zum Wrack läuft, vergisst Willi ihm nicht.', meldet: 'andenken_verhindert', raffer: [
    { g: 1, aus: 'frage', w: '', zahl: {}, t: 'Eine Maschine hängt zu steil am Himmel, und dann hängt sie dort nicht mehr. Das Wrack liegt fünfzig Schritte vor dir.' } ] },
  gleiter: { modul: 'flug', n: 'Bettlaken und Bambus', art: 'Flug', wahl: ['Den Gleiter nehmen und loslaufen.', 'Den Tag nur erzählen lassen.'], laedt: 'Ihr tragt ihn den Hang hinauf …', probe: { stn: 'gleiter', kennt: 'jonas willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag im Frühsommer 1912, wenn er keine Flugschule besucht, sondern sich mit Jonas einen eigenen Gleiter baut.', meldet: 'gleiter_weit', raffer: [
    { g: 2, aus: 'weit', w: 'gleiter_weit', zahl: { weit: 285 }, t: 'Beim letzten Versuch drückt der Wind gegen den Hang, und du bleibst einfach oben. Unter deinen Füßen geht der Weg durch, dann der Zaun, dann eine Kuh.' },
    { g: 3, aus: 'kurz', w: '', zahl: { weit: 140 }, t: 'Dreimal lauft ihr, dreimal trägt es dich, jedes Mal ein Stück weiter. Dann bricht die Leiste, für die ihr keine zweite habt.' } ] },
  draehte: { modul: 'flug', n: 'Drähte stimmen', art: 'Handwerk', wahl: ['Den Schlüssel nehmen und stimmen.', 'Den Abend nur erzählen lassen.'], laedt: 'Willi hält die Lampe …', probe: { stn: 'beese', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Februar 1913. Wie gut er spannt, merkt er ein paar Tage später in der Luft, wenn er zum ersten Mal allein fliegt.', meldet: 'draehte_gut draehte_schief feile_gesehen', raffer: [
    { g: 3, aus: 'gut', w: 'draehte_gut', zahl: {}, t: 'Du zupfst links, du zupfst rechts, du drehst. Gegen Mitternacht klingen beide Flächen gleich.' },
    { g: 2, aus: 'schief', w: 'draehte_schief', zahl: {}, t: 'Drei Drähte stimmen. Beim vierten bist du so müde, dass du nur noch hörst, was du hören willst.' } ] },
  allein: { modul: 'flug', n: 'Allein', art: 'Flug', wahl: ['Einsteigen. Der zweite Sitz bleibt leer.', 'Den Flug nur erzählen lassen.'], laedt: 'Der Atem steht vor dem Mund …', probe: { stn: 'beese', kennt: 'willi kaethe' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Februar 1913. Hat er die Drähte vorher schief gespannt, zieht die Maschine zur Seite.', meldet: '', raffer: [
    { g: 5, aus: 'schein', w: '', zahl: { gut: 2 }, t: 'Der zweite Sitz ist leer, und die Maschine steigt schneller, als du es kennst. Drei Runden um die Türme. Beim letzten Mal rollst du achtzig Schritte neben dem Kreidekreuz aus.' },
    { g: 2, aus: 'daneben', w: '', zahl: { gut: 1 }, t: 'Der zweite Sitz ist leer, und die Maschine steigt schneller, als du es kennst. Drei Runden fliegst du sauber. Bei der letzten Landung schiebt dich der Wind weit am Kreuz vorbei.' },
    { g: 1, aus: 'bruch', w: '', zahl: {}, t: 'Der zweite Sitz ist leer, und die Maschine steigt schneller, als du es kennst. In der dritten Runde packt dich eine Böe, und die Fläche berührt das Gras.' } ] },
  motorprobe: { modul: 'flug', n: 'Motorprobe', art: 'Flug', wahl: ['Einsteigen. Dein Vater sitzt hinter dir.', 'Den Flug nur erzählen lassen.'], laedt: 'Dein Vater hört noch einmal hin …', probe: { stn: 'rumpler', kennt: 'willi', hat: 'motor_gehoert' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Flug im August 1913. Wo der Motor stehen bleibt, ist jedes Mal anders. Wer als Kind gut zugehört hat, wird vorher gewarnt.', meldet: 'notlandung_heil', raffer: [
    { g: 3, aus: 'feld', w: 'notlandung_heil', zahl: {}, t: 'Hinter Altglienicke bleibt der Motor stehen. Auf einmal hörst du den Wind und deinen Vater, der atmet. Du nimmst das Stoppelfeld links von der Straße.' },
    { g: 3, aus: 'korn', w: 'notlandung_heil', zahl: { mark: 18 }, t: 'Hinter Altglienicke bleibt der Motor stehen. Für die Wiese bist du zu hoch, für die nächste zu tief. Dazwischen steht Roggen.' },
    { g: 1, aus: 'platz', w: 'notlandung_heil', zahl: {}, t: 'Hinter Altglienicke bleibt der Motor stehen. Du drehst um, ziehst nicht, atmest nicht und kommst mit zwei Metern über den Zaun.' },
    { g: 2, aus: 'bruch', w: '', zahl: {}, t: 'Hinter Altglienicke bleibt der Motor stehen. Du ziehst, um über die Pappeln zu kommen. Man darf nicht ziehen.' } ] },
  ueberland: { modul: 'flug', n: 'Überlandflug', art: 'Flug', wahl: ['Einsteigen und der Eisenbahn nach.', 'Den Flug nur erzählen lassen.'], laedt: 'Sechs Motoren laufen warm …', probe: { stn: 'rumpler' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Preisflug im Sommer 1913, wenn er bei Beese, Fokker oder Rumpler lernt. Ob er am Moor landet, steht danach in seiner Akte.', meldet: 'wettflug_gewonnen wettflug_verloren', raffer: [
    { g: 1, aus: 'frage', w: '', zahl: { platz: 2 }, t: 'Bei Lindenberg musst du um die Drachen der Wetterwarte herum, die an Stahldrähten stehen. Kurz vor Beeskow liegt der Führende kopfüber im Moor. Ein Arm bewegt sich.' },
    { g: .12, aus: 'bruch', w: '', zahl: {}, t: 'Im Morgennebel über dem Scharmützelsee siehst du die Bahn nicht mehr, dann das Feld nicht mehr und dann eine Weide, sehr nah.' } ] },
  saecke: { modul: 'flug', n: 'Drei Sandsäcke', art: 'Flug', wahl: ['Die Säcke einladen und aufsteigen.', 'Die Vorführung nur erzählen lassen.'], laedt: 'Willi wiegt den Sand ab …', probe: { stn: 'rumpler', kennt: 'willi' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Vorführung im Frühsommer 1914. Zwei Jahre später fallen aus solchen Maschinen andere Dinge.', meldet: 'sack_treffer sack_daneben', raffer: [
    { g: 3, aus: 'unten', w: 'sack_treffer', zahl: { treffer: 2 }, t: 'Aus fünfzig Metern sieht der Kreidekreis aus wie eine Untertasse. Zwei von drei Säcken platzen darin.' },
    { g: 3, aus: 'unten', w: 'sack_daneben', zahl: { treffer: 0 }, t: 'Aus fünfzig Metern sieht der Kreidekreis aus wie eine Untertasse. Drei Säcke, drei Löcher im Gras, der Kreis bleibt sauber.' },
    { g: 1, aus: 'bruch', w: '', zahl: {}, t: 'Du siehst zu lange nach unten, auf den Kreis, und zu spät nach vorn.' } ] },
  meldung: { modul: 'flug', n: 'Die Meldung', art: 'Flug', wahl: ['Einsteigen. Du fliegst, der Leutnant schreibt.', 'Die Übung nur erzählen lassen.'], laedt: 'Der Leutnant sucht seinen Bleistift …', probe: { stn: 'truppe' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Übung im August 1914, wenn er sein Alter gefälscht hat und zur Fliegertruppe gegangen ist. Wie viele Geschütze auf der Straße stehen, ist jedes Mal anders.', meldet: 'erschossen tasche_weit', raffer: [
    { g: 3, aus: 'richtig', w: '', zahl: { gz: 5 }, t: 'Fünf Geschütze. Du zählst zweimal. Der Leutnant hat schon sechs geschrieben, weil es sechs sein müssten, und streicht es wieder durch.' },
    { g: 2, aus: 'falsch', w: '', zahl: { gz: 4 }, t: 'Unten Staub, Pferde, Bäume. Der Leutnant schreibt sechs Geschütze, weil es sechs sein müssten, und du widersprichst nicht.' },
    { g: 2, aus: 'richtig', w: 'erschossen', zahl: { gz: 5 }, t: 'Um besser zu sehen, gehst du tief hinunter. Fünf Geschütze. Unten schwenkt einer eine rote Fahne.' },
    { g: 1, aus: 'bruch', w: '', zahl: {}, t: 'Ihr habt gezählt, ihr habt geworfen, ihr seid fast unten. Dann ist da ein Graben, den am Morgen noch niemand gegraben hatte.' } ] },
},
stationen: {
werk: { n: 'In der Werkstatt des Vaters', zeit: '1910-05..1912-02', ort: 'Johannisthal', bei: 'berlin kindheit', tuer: 'Zum Vater in die Werkstatt.', ruf: 'Nach der Schule lernst du bei ihm, Motoren zu hören und zu reparieren.', dann: 'motor +2, august.bez +1', weiter: 'beese fokker gleiter rumpler', t: `
@ werkstatt | august ml seite ohr | du r +lampe hemd | motor 60 74 s75
> Du bist zwölf. Dein Vater hört einem Motor zu wie andere Leute einem Kranken. Du hältst die Lampe, reichst ihm die Schlüssel und kennst die Namen der Teile, bevor du weißt, was sie tun.
august: Hörst du das? Der dritte Zylinder lügt.`, weg: `
@ werkstatt abend | august ml | du r kittel schieber +schluessel | motor 60 74 s75
> Du bist vierzehn, und mit vierzehn ist die Volksschule zu Ende. Fast zwei Jahre lang hast du deinem Vater die Lampe gehalten. Heute nimmt er sie dir aus der Hand und hängt sie an den Haken.
august: Motoren kannst du jetzt. Fliegen lernst du bei mir nicht. Such dir einen, bei dem du beides lernst.
> Drei Betriebe am Flugplatz nehmen Lehrlinge: die Fliegerin Melli Beese, der Holländer Fokker und die Rumpler-Werke. Und dein Freund Jonas redet seit Monaten von einem eigenen Gleiter.
jonas (froh): Wozu ein Meister? Ich habe Bambus gefunden!
?? Wo gehst du in die Lehre?` },
platz: { n: 'Laufbursche auf dem Flugplatz', zeit: '1910-05..1912-02', ort: 'Johannisthal', bei: 'berlin kindheit', tuer: 'Auf den Flugplatz, als Laufbursche.', ruf: 'Zehn Pfennig je Botengang, und du bist jeden Nachmittag bei den Fliegern.', dann: 'ruf_truppe +1, geld +1', weiter: 'beese fokker rumpler', t: `
@ flugplatz +zaun | menge 26 82 s70 | flieger ml zeigt | du r +kanne hemd | taube 76 64 s80 boden steht
> Du bist zwölf und trägst Benzinkannen, Butterbrote und Nachrichten an Frauen. Die Flieger nennen dich Wieland, als wärst du einer von ihnen.
flieger: Wieland! Kanne voll, und dann die Füße weg vom Propeller.
> Am Zaun stehen Tausende. Du bist auf der richtigen Seite des Zauns.`, weg: `
@ flugplatz +zaun | flieger ml zeigt | du r +kanne hemd schieber | taube 70 64 s90 boden steht
> Du bist vierzehn, die Schule ist vorbei, und deine Beine sind zu lang geworden für einen Laufburschen. Das sagt der Flieger, dem du seit fast zwei Jahren das Benzin bringst.
flieger: Du kannst nicht ewig Butterbrote holen, Wieland. Lern das Handwerk. Hier sucht jeder Leute.
> Er hat recht. An drei Hallen hast du schon gefragt: bei der Fliegerin Melli Beese, bei dem Holländer Fokker und bei den Rumpler-Werken. Alle drei kennen dich, und alle drei würden dich nehmen.
?? Bei wem gehst du in die Lehre?` },
schule: { n: 'Gymnasium mit Stipendium', zeit: '1910-05..1912-02', ort: 'Berlin', bei: 'berlin kindheit', tuer: 'Aufs Gymnasium, wie die Mutter es möchte.', ruf: 'Latein, Mathematik, saubere Hände. Das Schulgeld zahlt ein Stipendium.', dann: 'wissen +1, mathilde.bez +1', weiter: 'beese gleiter rumpler', t: `
@ klasse | schueler l verschraenkt | schueler ml | du r hemd barhaupt +buch
> Du bist zwölf. Die anderen Jungen haben Väter mit Titeln. Du hast saubere Hände, weil deine Mutter jeden Abend nachsieht, und im Lateinheft zeichnest du Flügelprofile.`, weg: `
@ klasse | herr l +brief barhaupt | du r hemd barhaupt
> Der Direktor lässt dich rufen. Dein Schulgeld kam von einer Stiftung, und die Stiftung spart. Nach Ostern müsste dein Vater selbst zahlen.
herr: Es tut mir leid, Wieland. In Mathematik warst du der Beste.
@ kueche abend +tisch | mathilde ml traurig | august m kinn | du r hemd barhaupt
> Deine Mutter rechnet einen ganzen Abend. Dann klappt sie das Heft zu. Es reicht nicht.
> Dein Vater hört sich auf dem Flugplatz um. Die Fliegerin Melli Beese und die Rumpler-Werke würden einen Lehrling nehmen, der rechnen kann. Dein Freund Jonas hat einen dritten Vorschlag.
jonas (froh): Wir bauen selbst einen Gleiter. Du rechnest, ich halte fest!
?? Was wird jetzt aus dir?` },
beese: { n: 'Flugschule Beese', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Melli Beese in die Flugschule.', ruf: 'Sie hat als erste Frau in Deutschland den Flugschein. Bei ihr lernst du fliegen und zahlst mit Arbeit.', dann: 'kunst +1', weiter: 'truppe see einfl mont', t: `
@ flugplatz | beese l huefte haube | du r leder haube | taube 60 66 s110 boden steht
> Melli Beese hat als erste Frau in Deutschland den Flugschein gemacht, gegen die Kollegen, die ihr heimlich das Benzin aus dem Tank ließen. Sie redet wenig. Wenn du etwas falsch machst, stellt sie den Motor ab und wartet.
beese: Noch einmal. Und diesmal sagen Sie mir vorher, was Sie falsch machen werden.`, weg: `
@ halle | taube 62 76 s115 boden steht | du l leder barhaupt
> Es ist Krieg. Melli Beeses Schule ist geschlossen, sie selbst haben sie abgeholt. Du bist sechzehn, kannst fliegen und hast keinen Platz mehr, an dem du es darfst.
{wenn luege_datum}> In deinen Papieren bist du seit dieser Woche achtzehn. Damit nimmt dich die Fliegertruppe in Döberitz und auch die Marine in Kiel.
{wenn !luege_datum}> Für die Truppe bist du zu jung, das steht jetzt in deinen Papieren. Aber es gibt Stellen, an denen niemand nachsieht.
> Die Flugzeugwerke suchen jeden, der neue Maschinen einfliegen kann. Und eine Abteilung, die morgen nach Belgien abrückt, sucht noch einen Monteur.
?? Wohin gehst du in diesem Krieg?` },
fokker: { n: 'Bei Fokker', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu Anthony Fokker in die Halle.', ruf: 'Ein junger Holländer mit den schnellsten Maschinen am Platz. Du schraubst nachts, was er am Tag vorführt.', dann: 'motor +1, ruf_presse +1', weiter: 'truppe einfl mont', t: `
@ halle | eindecker 62 78 s115 boden steht g-30 | fokker l zeigt froh | du r +schluessel kittel
> Anthony Fokker ist nur acht Jahre älter als du und verkauft jedem, der stehen bleibt, ein Flugzeug. Du schraubst nachts, was er am Tag vorführt.
fokker (froh): Haben Sie das angezogen? Gut. Dann fliege ich es jetzt.`, weg: `
@ halle | eindecker 62 76 s115 boden steht g-30 | fokker l froh | du r kittel schieber
> Es ist Krieg, und Fokker verkauft in einer Woche mehr Flugzeuge als im ganzen Jahr davor. Vor der Halle stehen Offiziere Schlange. Du bist sechzehn und kennst jede Schraube an diesen Maschinen.
fokker: Bleiben Sie bei mir, Wieland. Jemand muss die neuen Maschinen einfliegen, bevor das Heer sie abholt.
> Draußen wartet eine Abteilung, die morgen nach Belgien abrückt. Sie braucht noch einen Monteur.
{wenn luege_datum}> Und in deinen Papieren bist du seit dieser Woche achtzehn. Die Fliegertruppe würde dich nehmen, und die wartet nicht.
{wenn !luege_datum}> Soldat werden kannst du nicht, dafür bist du zu jung, und das steht jetzt in deinen Papieren.
?? Wohin gehst du in diesem Krieg?` },
gleiter: { n: 'Eigener Gleiter', zeit: '1912-03..1914-08-08', ort: 'Müggelberge', bei: 'berlin lehre', tuer: 'Mit Jonas einen eigenen Gleiter bauen.', ruf: 'Aus Bambus und Bettlaken, am Hang der Müggelberge. Kein Meister, kein Lohn, aber ihr fliegt selbst.', dann: 'segel +2', weiter: 'truppe see mont', t: `
@ huegel | gleiter 60 36 s130 g-28 h8 | jonas l weit ruft hinten
> Zwölf Sekunden in der Luft, dann der Acker. Ihr flickt den Gleiter, tragt ihn wieder den Hang hinauf und fliegt vierzehn. Kein Motor, kein Lärm, nur der Stoff und dein Atem.`, weg: `
@ huegel | gleiter 62 60 s130 boden | jonas l feldgrau feld | du mr hemd schieber
> Es ist Krieg. Jonas kommt in Uniform zum Hang, um sich zu verabschieden. Der Gleiter liegt im Gras, und keiner von euch beiden will ihn zuerst anfassen.
jonas: Den stellen wir unter. Bis Weihnachten bin ich zurück, sagen alle.
> Du bist sechzehn und kannst inzwischen auch mit Motor fliegen.
{wenn luege_datum}> In deinen Papieren bist du seit dieser Woche achtzehn. Damit nimmt dich die Fliegertruppe in Döberitz und auch die Marine in Kiel. Wer nur schrauben will, kann morgen mit einer Abteilung nach Belgien.
{wenn !luege_datum}> Als Soldat nimmt dich niemand, du bist zu jung, und das steht jetzt in deinen Papieren. Aber eine Abteilung, die morgen nach Belgien abrückt, sucht einen Monteur und fragt nicht nach dem Alter.
?? Wohin gehst du in diesem Krieg?` },
rumpler: { n: 'Bei Rumpler', zeit: '1912-03..1914-08-08', ort: 'Johannisthal', bei: 'berlin lehre', tuer: 'Zu den Rumpler-Werken.', ruf: 'Eine ordentliche Lehre mit festem Lohn. Hier baut man die Taube, das bekannteste Flugzeug im Land.', dann: 'motor +1, geld +1', weiter: 'truppe see einfl mont', t: `
@ halle | taube 60 76 s120 boden steht | du l kittel +pinsel | offizier r huefte
> Du lernst Leimen, Spannen, Nachmessen. Die Taube ist ein schönes Flugzeug: Sie sieht aus wie ein Vogel, und die Offiziere, die sie abholen, sagen das jedes Mal.
offizier (froh): Wie ein Vogel!`, weg: `
@ halle | taube 62 76 s115 boden steht | meister l +buch | du r kittel schieber
> Es ist Krieg, und das Werk arbeitet jetzt auch nachts. Alle Tauben, die ihr baut, gehen an das Heer. Du bist sechzehn, und deine Lehre endet, weil keiner mehr Zeit hat, dir etwas beizubringen.
meister: Du kannst fliegen, also kannst du einfliegen. Der letzte Einflieger hat sich gestern freiwillig gemeldet.
> Eine Abteilung, die morgen nach Belgien abrückt, sucht einen Monteur für eure Maschinen.
{wenn luege_datum}> Und in deinen Papieren bist du seit dieser Woche achtzehn. Die Fliegertruppe in Döberitz würde dich nehmen, die Marine in Kiel auch.
{wenn !luege_datum}> Soldat werden kannst du nicht, dafür bist du zu jung, und das steht jetzt in deinen Papieren.
?? Wohin gehst du in diesem Krieg?` },
truppe: { n: 'Fliegertruppe, falsches Geburtsdatum', zeit: '1914-08-10..1914-10', ort: 'Döberitz', bei: 'soldat flug', tuer: 'Zur Fliegertruppe nach Döberitz.', ruf: 'Du wirst Soldat und Militärflieger. Nach ein paar Wochen Ausbildung geht es an die Front.', wenn: 'luege_datum', weiter: 'ffwest ffost', t: `
@ amt | arzt ml kinn | du r hemd barhaupt
> Der Arzt sieht dir in den Hals und in die Papiere. Beides genügt ihm.
arzt: Achtzehn also. Sagen Sie A.
> Du bekommst eine Uniform, die deinem Vorgänger gepasst hat.`, weg: `
@ amt +schreibtisch | major l +buch | du r feldgrau barhaupt
> Die Ausbildung ist zu Ende. Der Krieg sollte es auch sein, aber jetzt gibt es zwei Fronten: im Westen gegen Frankreich und England, im Osten gegen Russland.
major: Aufklärer fehlen hier wie dort. Haben Sie einen Wunsch, Wieland? Es fragt Sie so bald keiner mehr.
?? Um welche Front bittest du?` },
see: { n: 'Marineflieger', zeit: '1914-08-10..1914-10', ort: 'Kiel', bei: 'soldat flug', tuer: 'Zu den Seefliegern nach Kiel.', ruf: 'Die Marine fliegt Maschinen mit Schwimmern statt Rädern, weit draußen und ohne Straßen darunter.', wenn: 'luege_datum', dann: 'mehrmot +1', weiter: 'seef', t: `
@ hafen | see 62 46 s130 g-28 h12 | du l leder haube
> Das Wasser ist härter, als es aussieht. Du lernst, eine Maschine zu landen, die danach schwimmen soll. Zweimal schwimmst nur du.`, weg: `
@ hafen | offizier l zeigt | du r leder haube | see 60 62 s120 boden steht
> Deutsche Truppen haben den belgischen Hafen Zeebrugge besetzt. Von dort sind es bis England nur zwei Stunden Flug. Die Marine will an der Mole eine Station für Seeflugzeuge bauen.
offizier: Wer hier gelernt hat, geht dorthin. Schwimmen können Sie ja inzwischen.
?? Bist du bereit?` },
einfl: { n: 'Einflieger im Werk', zeit: '1914-08-10..1914-10', ort: 'Johannisthal', bei: 'berlin flug', tuer: 'Im Werk bleiben, als Einflieger.', ruf: 'Jede neue Maschine fliegt ihren ersten Flug mit dir. Gefährlich, aber in Berlin und gut bezahlt.', dann: 'kunst +1, geld +1', weiter: 'lehrw ffwest', t: `
@ flugplatz | eindecker 60 34 s140 g-26 n8 | meister l +buch
> Jede Maschine fliegt ihren ersten Flug mit dir. Du schreibst auf, was klappert, und sie holen sie ab, bevor die Farbe trocken ist.`, weg: `
@ halle | meister l +brief | du r leder barhaupt | taube 60 78 s100 boden steht
> Von der Front kommen die ersten Klagen zurück ins Werk: Holme brechen, Motoren setzen in der Höhe aus. Man braucht jemanden, der hinausfährt und den Fliegern zeigt, wie man mit den Maschinen umgeht.
meister: Du kennst sie alle. Fahr du. Oder geh gleich richtig hinaus, vor dem Tor steht einer von der Truppe. Dem ist dein Alter gleich, er braucht Leute, die landen können.
?? Gehst du für das Werk an die Front oder als Soldat?` },
mont: { n: 'Monteur im Feld', zeit: '1914-08-10..1914-10', ort: 'Belgien', bei: 'front1', tuer: 'Als Monteur mit ins Feld.', ruf: 'Du fliegst nicht, du hältst die Motoren am Laufen. Dafür fragt niemand nach deinem Alter.', dann: 'motor +1, ruf_truppe +1', weiter: 'montf ffwest ffost', t: `
@ ruinen rauch | lkw 60 92 s85 | unteroffizier l zeigt | du r kittel schieber
> Ihr folgt der Truppe mit drei Lastwagen und einem Zelt. Die Dörfer an der Straße haben keine Dächer mehr.
unteroffizier: Du siehst auf die Motoren. Nicht auf die Häuser.`, weg: `
@ zelt abend | unteroffizier l | du r kittel schieber +schluessel
> Der Vormarsch ist zu Ende, alle graben sich ein. Von den sechs Fliegern, deren Motoren du gerichtet hast, sind noch drei da.
unteroffizier: Du kannst doch fliegen. Der Hauptmann fragt nicht mehr nach Papieren. Der fragt nur noch, wer eine Maschine heil herunterbringt.
> Du kannst bei deinen Motoren bleiben, das ist sicherer. Oder du setzt dich selbst ans Steuer, hier im Westen oder drüben im Osten, wo Flieger noch knapper sind.
?? Weiter schrauben oder selbst fliegen?` },
},
szenen: [
{ id: 'zylinder', ort: 'Berlin', art: 'fest', zeit: '1910-05-16..1910-05-31', t: `
@ werkstatt | august ml seite ohr | du r +lampe hemd | motor 60 74 s75
> Feierabend in der Werkstatt. Auf dem Bock sitzt ein Umlaufmotor aus Frankreich, sieben Zylinder im Kreis. Wenn er läuft, dreht sich der ganze Motor mit. Dein Vater hat den Fehler längst gehört. Er sagt ihn dir nicht.
august: Einer von den sieben lügt. Welcher?
! zylinder
:gehoert
{dann motor +1, august.bez +1}
@ werkstatt | august ml froh | du r +schluessel hemd
> Dein Vater nimmt seinen zweiten Schraubenschlüssel vom Haken und legt ihn vor dich hin. Bisher durftest du nur die Lampe halten.
august (froh): Den verlierst du nicht. Den hat schon mein Meister nicht verloren.
-> nachwort
:gefunden
{dann motor +1}
@ werkstatt | august ml | du r +lampe hemd
> Er läuft. Dein Vater stellt ihn wieder ab und wischt die Kerze blank, die gar nicht schmutzig war.
august: Nächstes Mal fragst du zuerst den Motor und dann mich.
:nachwort
= druck
# Was davon stimmt
> Umlaufmotoren mit sieben Zylindern trieben damals viele Flugzeuge an, der bekannteste hieß Gnome und kam aus Frankreich. Die Kurbelwelle steht, der Motor dreht sich um sie herum, und gezündet wird jeder zweite Zylinder: eins, drei, fünf, sieben, zwei, vier, sechs. Die Werkstatt Wieland ist erfunden.
` },
{ id: 'erster_flug', ort: 'Johannisthal', art: 'fest', zeit: '1910-06..1910-09', t: `
@ flugplatz abend | flieger l zeigt | august 37 | du r hemd | farman 62 62 s95 g-28 boden steht
> Dein Vater hat einem Piloten den Motor gerichtet und will kein Geld dafür. Er will mitfliegen, mit dir. Du bekommst den Platz in der Mitte, auf einem Brett zwischen Drähten.
august: Deine Mutter weiß Bescheid. Um halb sieben steht sie auf dem Hof und winkt.
! mitflug
:frage
?? Der Pilot nickt dir zu. Du dürftest das Steuer halten. Was tust du?
? Danach greifen. -> steuer
? Dich lieber an der Strebe festhalten. -> strebe
:steuer
{dann steuer_gehalten ~august}
@ land | farman 56 40 s170 g-32 r24 h10
> Es zittert in deiner Hand wie etwas Lebendiges. Berlin kippt nach links, weil du nach links willst.
-> zuhause
:strebe
{dann august.bez +1}
@ luft | august ml nah angst | du r halb
> Dein Vater sieht nicht nach unten. Er hört auf den Motor. Zum ersten Mal siehst du, dass er Angst hat.
:zuhause
{wenn haus_gesehen}@ kueche abend +tisch | mathilde ml | du r hemd barhaupt
{wenn haus_gesehen}mathilde: Und? Hat man mich gesehen?
{wenn haus_gesehen}held (froh): Bis nach Köpenick, Mutter.
{wenn !haus_gesehen}@ kueche abend +tisch | mathilde ml traurig | du r hemd barhaupt
{wenn !haus_gesehen}mathilde: Eine halbe Stunde habe ich gewinkt. Mit dem guten Laken.
= druck
# Was davon stimmt
> In Johannisthal wurde ab Herbst 1909 geflogen, und viele Flieger nahmen Fluggäste mit. Doppeldecker nach dem Muster des Franzosen Farman, bei denen man vorn im Freien saß, sah man 1910 auf fast jedem Flugplatz. Dieser Flug und sein Pilot sind erfunden.
` },
{ id: 'jonas', ort: 'Johannisthal', art: 'fest', zeit: '1910-09..1911-05', rolle: { junge: 'neu: jonas' }, dann: 'trifft junge', t: `
@ flugplatz +zaun | taube 68 30 s90 g-24 | junge l zeigt froh | du r hemd
> Am Zaun steht ein Junge mit guten Schuhen und erklärt dir, warum Flugzeuge oben bleiben, falsch, aber mit Begeisterung. Er heißt Jonas Herzfeld. Sein Vater ist Arzt in Treptow.
junge (froh): Wenn wir selbst eins bauen, müssen wir niemanden fragen.
?? Er hält dir die Hand hin. Baut ihr zusammen ein Flugzeug?
? Einschlagen. Abgemacht. {jonas.bez +2, jonas_versprochen} -> hand
? „Erst erkläre ich dir, warum sie wirklich oben bleiben.“ {jonas.bez +1, wissen +1}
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
?? Der Meister sieht dich an. Was sagst du?
? „Willi war den ganzen Tag bei mir.“ {willi.bez +2, willi.schuld +1} -> mit
? Nichts. {willi.bez -1}
> Der Meister zieht ihm die Kerzen vom Lohn ab. Willi sieht dich nicht an.
-> ende
:mit
lehrling (froh): Das vergesse ich dir nicht.
` },
{ id: 'flugwoche', ort: 'Johannisthal', art: 'fest', zeit: '1911-09-24..1911-10-01', t: `
@ tribuene | farman 72 34 s110 g28 | menge 60 98 s100 vorn
> Flugwoche. Kapelle, Würste, Zylinder. Willi und du, ihr tragt Benzin für einen Groschen die Kanne. Wer eine Kanne hat, darf unter dem Seil durch.
! flugwoche
:frage
?? Du stehst näher als alle anderen. Was tust du?
? Hinlaufen. -> hin
? Stehen bleiben wie die anderen. -> steh
:hin
{dann bruch_geholfen ~willi}
@ tribuene | bruch 74 74 s110 | flieger 62 96 weit liegt wunde | du 34 weit kniet hemd
> Der Pilot lebt noch. Er sagt dir seinen Namen und bittet dich, ihn dir zu merken. Du merkst ihn dir. Die Kapelle spielt weiter, damit das Publikum bleibt.
{wenn andenken_verhindert}> Ein Herr mit Zylinder wollte sich eine Rippe vom Flügel brechen. Er hat es gelassen, weil ein Dreizehnjähriger im Weg stand.
{wenn !andenken_verhindert}> Als die Trage weg ist, fehlt dem Flügel die halbe Bespannung. Die Leute nehmen sich Stücke mit nach Hause.
-> nachwort
:steh
{dann bruch_gesehen}
@ tribuene | bruch 76 72 s90 | herr l seite | du r hemd angst
> Nach einer Weile spielt die Kapelle weiter. Neben dir isst jemand seine Wurst zu Ende.
:nachwort
= druck
# Was davon stimmt
> Bei der Flugwoche im Herbst 1911 stürzte in Johannisthal am 29. September Paul Engelhard ab und starb. Er hatte den deutschen Flugschein Nummer drei. Dass Zuschauer sich an abgestürzten Maschinen Andenken holten, ist überliefert. Der Pilot in dieser Szene ist erfunden.
` },
{ id: 'lene_krank', ort: 'Berlin', art: 'fest', zeit: '1911-11..1912-02', t: `
@ stube nacht | bett 62 92 s120 | lene 50 74 halb liegt schlaf | mathilde l traurig kinn
> Lene ist sechs und fiebert neun Tage. Am zehnten steht sie auf und erschrickt nicht mehr, wenn die Tür zuschlägt.
> Der Arzt schreibt einen Brief für die Schule: Gehör nach Hirnhautentzündung verloren, vorher gesund. Deine Mutter kann ihn nicht ansehen und gibt ihn dir.
?? Was machst du mit dem Brief?
? Ihn abschreiben lassen und in die Blechdose zu den Urkunden legen. Man weiß nie. {arztbrief ~mathilde #arztbrief}
?> Auf dem Amt machen sie eine Abschrift mit Stempel. Jetzt liegt sie zwischen Taufschein und Impfschein, und bald denkt niemand mehr daran.
? Ihn in der Schule abgeben und nicht weiter daran denken. {arztbrief_weg}
?> Der Lehrer legt ihn auf einen Stapel. Ein Jahr später weiß dort niemand mehr, dass es ihn gab.
` },
{ id: 'huepfer', ort: 'Johannisthal', art: 'fest', zeit: '1912-04..1912-06', bei: 'beese fokker rumpler', t: `
@ flugplatz | willi l zeigt | du r leder haube | taube 62 66 s110 boden steht
> Sechs Uhr früh. Auf dem Platz gilt eine einfache Regel: Einer hält ein Taschentuch in die Luft. Bewegt es sich, wird nicht geflogen.
! huepfer
:heil
{dann huepfer_heil}
> Drei Sprünge, drei Landungen. [stn = beese ? Melli Beese geht einmal um die Maschine herum und drückt an jeder Strebe. | Du steigst aus und merkst, dass du die ganze Zeit gelächelt hast, denn dir tut das Gesicht weh.]
{wenn stn = beese}beese: Morgen dasselbe. Nur besser.
-> nachwort
:bruch
{dann huepfer_bruch}
> Der Schreiner nimmt Maß. Willi trägt die Splitter zusammen und legt sie der Größe nach hin, als wollte er sie zählen.
willi: Zwei Rippen und eine Strebe. Im letzten Jahr hat einer den Zaun mitgenommen.
:nachwort
= druck
# Was davon stimmt
> Geflogen wurde früh am Morgen oder am Abend, wenn die Luft stand. Ob sie stand, zeigte ein Taschentuch. Wer lernte, rollte zuerst, sprang dann ein paar Meter weit und durfte erst danach Kurven fliegen.
` },
{ id: 'gleitflug', ort: 'Müggelberge', art: 'fest', zeit: '1912-05..1912-07', bei: 'gleiter', t: `
@ huegel | gleiter 60 40 s130 boden | jonas l weit ruft hinten | du r halb hemd schieber
> Der Gleiter ist fertig. Bambus aus dem Teppichlager, Klaviersaiten, zwei Bettlaken. Die Nähte hat deine Mutter gemacht und dabei kein Wort gesagt.
jonas (froh): Kopf oder Zahl?
> Kopf. Jonas behauptet, er habe sich das so gewünscht.
! gleiter
:weit
{dann segel +1, jonas.bez +1}
@ huegel | gleiter 52 30 s140 g-26 h6 | jonas l weit ruft hinten
> §weit Meter, mit Schritten gemessen, und Jonas macht große Schritte. Ihr schreibt es mit Bleistift auf die Unterseite vom Flügel.
jonas (froh): Lilienthal hatte auch nur zweihundertfünfzig!
-> nachwort
:kurz
{dann jonas.bez +1}
@ huegel abend | jonas l halb muede | du r halb hemd barhaupt muede
> §weit Meter. Auf dem Heimweg tragt ihr den Gleiter zu zweit, und wer hinten geht, sieht nichts als Bettlaken.
jonas: Mehr Fläche. Wir brauchen mehr Fläche. Hat deine Mutter noch welche?
:nachwort
= druck
# Was davon stimmt
> Otto Lilienthal kam in den Rhinower Bergen auf Gleitflüge von bis zu zweihundertfünfzig Metern. 1896 stürzte er dort ab und starb. Nach seinem Vorbild bauten sich junge Leute noch lange eigene Gleiter. Dieser hier ist erfunden.
` },
{ id: 'lene_lesen', ort: 'Berlin', zeit: '1912-03..1914-07', t: `
@ stube | lene ml seite spricht | du r
> Lene sitzt am Fenster und bewegt die Lippen. Sie macht den Leuten auf der Straße nach, was sie sagen. Hören kann sie es nicht. Sie sieht es.
?? Sie will verstehen, was die Leute reden. Wie hilfst du ihr?
? Jeden Abend mit ihr Lippenlesen üben. {lene_liest ~lene, lene.bez +2} -> ueben
? Ihr ein Bilderbuch kaufen. {lene.bez +1}
?> Sie sieht sich jede Seite einmal an. Dann setzt sie sich wieder ans Fenster.
-> ende
:ueben
lene (froh): Du sprichst undeutlich. Noch einmal.
` },
{ id: 'kaethe', ort: 'Johannisthal', art: 'fest', zeit: '1912-04..1913-10', rolle: { schuelerin: 'neu: kaethe' }, dann: 'trifft schuelerin', t: `
@ flugplatz | taube 70 66 s95 boden steht | schuelerin l haube | schueler mr lacht verschraenkt | schueler r froh
> Käthe Brandis hat für den Flugunterricht das Klavier ihrer Großmutter verkauft. Zwei Flugschüler haben ihr Zucker in den Tank getan und stehen grinsend an der Halle. Mit Zucker im Benzin bleibt der Motor stehen, wenn sie oben ist.
?? Käthe zieht schon die Handschuhe an. Was tust du?
? Hingehen und ihr den Tank zeigen. {kaethe.bez +2, kaethe.schuld +1} -> zeigen
? Abwarten, ob sie es selbst merkt. {kaethe.bez +1}
> Sie riecht am Benzin. Dann geht sie zu den beiden hinüber und fragt sehr höflich:
schuelerin (froh): Wer von Ihnen möchte zuerst fliegen?
-> ende
:zeigen
schuelerin: Danke. Und jetzt sagen Sie mir noch, wer es war.
` },
{ id: 'draehte', ort: 'Johannisthal', art: 'fest', zeit: '1913-02-16..1913-02-21', t: `
@ halle nacht | taube 56 74 s115 boden steht | willi l +lampe | du r kittel schieber +schluessel
> In ein paar Tagen sollst du allein hinauf. Die rechte Fläche ist neu, ihre Drähte hängen noch lose. Man stimmt sie wie ein Klavier: anzupfen, hinhören, drehen.
willi: Links stimmt, sagt der Meister. Rechts sollst du machen. Damit du weißt, woran du hängst.
! draehte
:gut
{dann motor +1}
@ halle nacht | willi l froh +lampe | du r kittel schieber +schluessel
> Beide Flächen klingen gleich. Willi bläst die Lampe aus, und einen Augenblick lang summt es noch im Dunkeln.
-> feile
:schief
@ halle nacht | willi l muede +lampe | du r kittel schieber muede
willi (muede): Wird schon halten.
> Auf dem Heimweg fällt dir auf, dass er das nur sagt, wenn er es nicht glaubt.
:feile
{wenn feile_gesehen}@ halle | beese l haube seite | du r kittel schieber
{wenn feile_gesehen}> Den angefeilten Draht legst du Melli Beese auf den Tisch. Sie sieht ihn nicht lange an. Es ist nicht der erste.
{wenn feile_gesehen}beese: Nicht wegwerfen. Den hebe ich auf.
= druck
# Was davon stimmt
> Die Flächen der frühen Flugzeuge hielten nur, weil Dutzende Drähte sie von oben und unten festhielten. War einer zu locker, zog die Maschine zur Seite.
{wenn feile_gesehen}> Melli Beese hat beschrieben, wie Kollegen ihr vor der Prüfung Benzin abließen und an der Maschine drehten. Der angefeilte Draht ist erfunden.
` },
{ id: 'allein', ort: 'Johannisthal', art: 'fest', zeit: '1913-02-22..1913-02-28', dann: 'erster_alleinflug ~kaethe', t: `
@ flugplatz | taube 60 66 s115 boden steht | zylinder l +buch | du r leder haube
> Du bist seit einer Woche fünfzehn und fliegst zum ersten Mal allein.
{wenn stn = gleiter}> Der Gleiter bleibt heute am Hang. Ein Meister, dem dein Vater einmal geholfen hat, leiht dir für einen Vormittag eine Schultaube.
zylinder: Drei Runden um beide Türme, dreimal landen, Motor aus. Nicht weiter als hundertfünfzig Meter vom Kreuz. Fragen?
! allein
:schein
{dann kunst +1}
@ flugplatz | zylinder l +buch ernst | du r leder haube
zylinder: Geflogen haben Sie es. Unterschreiben darf ich es nicht. Sie sind fünfzehn.
> Er reißt die Seite nicht heraus. Er legt ein Löschblatt hinein und klappt das Buch zu.
-> danach
:daneben
@ flugplatz | zylinder l +buch | willi m lacht | du r leder haube
zylinder: Fliegen können Sie. Aufhören müssen Sie noch lernen.
-> danach
:bruch
{dann nerven +1}
@ flugplatz | bruch 58 78 s95 | willi l angst | du r leder barhaupt
> Du steigst selbst aus, das zählt. Allein geflogen bist du trotzdem, das kann dir auch kein Zaun mehr nehmen.
willi: Einen Kratzer an der Nase. Sonst nichts. Du hast ein Glück, das gehört verboten.
:danach
@ halle | flieger l hinten | kaethe m traurig barhaupt | du r leder
> In denselben Tagen stürzt in Hangelar bei Bonn Bruno Werntgen ab. Mit sechzehn galt er als jüngster Flieger der Welt. Er ist neunzehn geworden. Auf dem Platz spricht niemand lauter als nötig.
?? Wie machst du weiter?
? Am nächsten Morgen wieder fliegen. {nerven +1, kunst +1}
? Erst jede Verspannung nachmessen, dann fliegen. {motor +1}
= druck
# Was davon stimmt
> Wer damals den Flugschein wollte, musste drei Runden fliegen und mit stehendem Motor nahe an einem festgelegten Punkt landen. Bruno Werntgen gab es wirklich, er starb am 25. Februar 1913. Hannes und sein Prüfer sind erfunden.
` },
{ id: 'motorprobe', ort: 'Johannisthal', art: 'fest', zeit: '1913-08-04..1913-08-24', wenn: 'august.lebt', t: `
@ flugplatz | taube 66 68 s115 boden steht | august l ohr | willi 32 halb | du r leder haube
> Erntezeit. Dein Vater hat einen Motor überholt und will ihn dort hören, wo er arbeiten soll: oben. Er setzt sich hinter dich, die Uhr in der Hand.
willi: Und wenn er stehen bleibt?
august: Dann hören wir endlich etwas.
! motorprobe
:feld
{dann kunst +1, august.bez +1}
@ land | taube 62 70 s110 boden steht | august ml seite | bauer l verschraenkt | du r leder haube
> Der Bauer will wissen, wer das bezahlt. Es ist nichts zu bezahlen. Er bleibt trotzdem stehen, bis ihr den Kasten vom Feld geschoben habt.
august: Du hast nicht gezogen. Das können Leute nicht, die doppelt so alt sind.
-> nachwort
:korn
{dann geld -1, kunst +1}
@ land | taube 62 72 s110 boden steht | bauer l zeigt zorn | august ml | du r leder haube
bauer (zorn): §mark Mark! Und die Schneise bleibt so, die zeige ich dem Landrat!
> Dein Vater zählt das Geld auf den Flügel, Schein für Schein. Auf dem Heimweg rechnet er vor, wie viele Brote das sind. Dann lacht er zum ersten Mal an diesem Tag.
-> nachwort
:platz
{dann kunst +2, august.bez +1}
@ flugplatz | taube 60 70 s110 boden steht | willi l ruft froh | august ml | du r leder haube
> Zwei Kilometer ohne Motor. Auf dem Platz laufen sie zusammen, weil sie euch gesehen und nicht gehört haben.
august: Sag deiner Mutter, er lief wie eine Uhr.
-> nachwort
:bruch
{dann nerven +1, august.bez +1}
@ land | bruch 60 76 s100 | august l wunde barhaupt | du r leder barhaupt angst
> Dein Vater blutet an der Stirn und tastet zuerst deine Arme ab, dann deine Beine, dann seine Uhr.
august: Alles dran? Dann war es eine Landung.
:nachwort
= druck
# Was davon stimmt
> Motoren blieben damals oft stehen. Wer länger fliegen wollte, suchte sich deshalb immer schon das nächste Feld aus. Für zertretenes Korn mussten Flieger den Bauern Geld geben. Dieser Flug ist erfunden.
` },
{ id: 'moor', ort: 'Beeskow', zeit: '1913-05..1913-10-10', bei: 'beese fokker rumpler', t: `
@ land | taube 58 34 s130 g-24 | taube 24 22 s50 g-24 | taube 84 18 s40 g-24
> Überlandflug nach Beeskow, sechs Maschinen, ein Preis. Karten braucht ihr nicht. Ihr fliegt der Eisenbahn nach.
! ueberland
:frage
?? Landest du, um ihm zu helfen? Dann ist der Preis weg.
? Landen. -> land
? Weiterfliegen und es im Ziel melden. Beeskow ist nah. {wettflug_gewonnen} -> weiter
:land
{dann gelandet_im_moor, ruf_truppe +2}
@ moor +schilf | bruch 82 76 s80 | du ml halb leder haube | flieger 60 80 halb liegt wunde
> Es dauert drei Stunden, bis die Bauern mit Brettern kommen. So lange hältst du seinen Kopf über dem Wasser. Den Preis bekommt der Dritte.
-> nachwort
:weiter
{wenn wettflug_gewonnen}{dann geld +2, ruf_presse +1}
{wenn wettflug_gewonnen}@ tribuene | zylinder l reicht froh | du mr leder haube | dame r froh
{wenn wettflug_gewonnen}> Man gibt dir einen Lorbeerkranz mit Schleife. Den Mann haben Bauern herausgezogen, sagt später jemand. Oder es war ein anderer.
{wenn wettflug_verloren}{dann nerven +1}
{wenn wettflug_verloren}@ tribuene | zylinder l reicht | du mr leder haube traurig | menge 40 98 s90 vorn
{wenn wettflug_verloren}> Platz §platz. Man drückt dir die Hand und sieht schon an dir vorbei. Du sagst, dass im Moor einer liegt. Man schickt jemanden. Es dauert, bis man jemanden gefunden hat, den man schicken kann.
-> nachwort
:bruch
{dann nerven +1}
@ moor | bruch 60 80 s90 | du l halb leder barhaupt wunde | bauer r halb zeigt
> Du sitzt selbst im Gras und hältst dir das Knie. Bauern laufen mit Brettern und Stricken vorbei, zu einem anderen, der sie dringender braucht.
:nachwort
= druck
# Was davon stimmt
> Überlandflüge mit Preisgeld gab es in diesen Jahren in ganz Deutschland. In Lindenberg bei Beeskow stand wirklich eine Wetterwarte, die Drachen an Stahldrähten steigen ließ. Dieser Wettflug und sein Unglück sind erfunden.
` },
{ id: 'vorfuehrung', ort: 'Johannisthal', art: 'fest', zeit: '1914-05..1914-07', bei: 'fokker beese rumpler', t: `
@ flugplatz | eindecker 62 32 s140 g-20 r168 h4 | offizier l | offizier ml zeigt
> Fokker führt seinen neuen Eindecker vor. Er legt ihn auf den Rücken, und auf der Tribüne vergessen die Offiziere das Rauchen. Danach fragen sie nicht nach dem Preis.
> Dann bist du an der Reihe. Drei Säcke Sand, ein Kreis aus Kreide. Die Idee hatte jemand mit roten Streifen an der Hose.
! saecke
:unten
{wenn sack_treffer}{dann ruf_truppe +1}
{wenn sack_treffer}offizier (froh): Vorzüglich! Und das bei Wind!
{wenn sack_treffer}> Ein anderer schreitet den Abstand vom Kreis zu den Löchern ab und schreibt etwas auf.
{wenn sack_daneben}> Einer der Herren klopft sich Sand vom Stiefel. Er wirkt nicht enttäuscht. Er rechnet.
-> gespraech
:bruch
{dann nerven +1}
> Man hilft dir aus den Trümmern und stellt den Herren frischen Kaffee hin. Über die Säcke wird weitergesprochen, als wären sie gefallen.
:gespraech
@ flugplatz | offizier l | offizier ml zeigt | du r leder haube
offizier: Was kann so eine Maschine tragen?
? „Einen Mann und eine Meinung“, sagen. {ruf_truppe +1}
? Zuhören, was sie untereinander reden. {wissen +1} -> hoeren
-> nachwort
:hoeren
> Sie reden von Kilogramm. Es dauert eine Weile, bis du begreifst, dass sie Bomben meinen.
:nachwort
= druck
# Was davon stimmt
> Anthony Fokker führte 1914 in Johannisthal seinen neuen Eindecker M.5 vor und flog damit Kunstflugfiguren, die Offiziere staunen ließen. Aus diesem Flugzeug wurde ein Jahr später der erste deutsche Jäger. Die Sandsäcke und ihr Kreis sind erfunden.
` },
{ id: 'beese_verhaftet', art: 'fest', zeit: '1914-08-01', bei: 'beese', t: `
@ flugplatz | gendarm l | beese m haube | gendarm r
> Die Schule steht seit April leer. Am ersten Kriegstag holen sie Melli Beese ab. Sie ist mit einem Franzosen verheiratet und gilt damit als feindliche Ausländerin. Die erste Frau mit deutschem Flugschein steht zwischen zwei Gendarmen und sieht nach dem Wind.
{wenn feile_gesehen}> In der Schublade findest du später den angefeilten Draht. Sie hat einen Zettel darangehängt, mit dem Datum.
?? Die Gendarmen haben es nicht eilig. Was kannst du noch für sie tun?
? Ihr die Handschuhe bringen, die auf dem Sitz liegen. {ruf_truppe +1, nerven +1}
?> Sie zieht sie an, Finger für Finger, als ginge sie zum Start. So lange warten die Gendarmen.
? Die Hallentür für sie abschließen. {wissen +1}
?> Sie sieht zu, bis das Schloss einschnappt, und streckt die Hand nach dem Schlüssel aus. Der Gendarm nimmt ihn.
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
{wenn haus_gesehen}mathilde (traurig): Wenn du oben bist, flieg nicht über den Hof. Ich winke nicht noch einmal.
{wenn jonas.kennt}jonas: Bei mir haben sie zweimal gefragt. Nach der Konfession, meine ich, nicht nach dem Alter.
-> ende
:wahr
schreiber: Komm nächstes Jahr wieder. Dann ist es allerdings vorbei.
> Hinter dir lachen sie.
` },
{ id: 'meldung', ort: 'Döberitz', art: 'fest', zeit: '1914-08-17..1914-09-12', bei: 'truppe', t: `
@ flugplatz | doppel 62 68 s110 boden steht | leutnant l +buch | du r leder haube
> Übung. Eine Kolonne marschiert auf der Hamburger Chaussee und spielt den Feind. Ihr sollt nachsehen, wie viel Feind es ist, und es aufschreiben. Dein Beobachter ist seit elf Tagen Beobachter.
leutnant: Die Vorschrift sagt, nicht unter hundert Meter. Und eine Batterie hat sechs Geschütze. Mehr müssen wir nicht wissen.
! meldung
:richtig
{dann ruf_truppe +1}
@ zelt | major l +brief | leutnant ml | du r leder haube
major: §§gz Geschütze. Alle anderen haben sechs gemeldet. Wer hat gezählt?
> Der Leutnant sieht dich an. Es dauert einen Augenblick zu lange, dann sagt er deinen Namen.
-> ende_
:falsch
@ zelt | major l +brief zorn | leutnant ml traurig | du r leder haube
major (zorn): Es waren §§gz. Im Ernstfall hätten Sie mir ein ganzes Regiment an die falsche Stelle geschickt.
leutnant: Im Ernstfall hätten wir genauer hingesehen, Herr Major.
-> ende_
:bruch
{dann nerven +1}
@ flugplatz | bruch 60 76 s100 | leutnant l wunde barhaupt +buch | du r leder barhaupt
> Der Leutnant sucht im Gras seinen Bleistift und findet ihn hinter seinem Ohr.
leutnant: Das melden wir als Feindeinwirkung. Haben Sie Einwände?
:ende_
{wenn erschossen}{dann ruf_truppe -1}
{wenn erschossen}> Unter der Meldung steht noch ein Satz vom Schiedsrichter: Flugzeug um 9 Uhr 40 abgeschossen, Besatzung tot. Du faltest das Blatt und steckst es ein.
{wenn tasche_weit}> Eure Tasche hat ein Bauer am Nachmittag abgegeben. Er wollte Finderlohn.
= druck
# Was davon stimmt
> In Döberitz lernten seit 1910 deutsche Militärflieger, und 1914 waren Flugzeuge zuerst zum Nachsehen da: hinfliegen, zählen, melden. Funk hatten sie kaum, Meldungen wurden abgeworfen. Eine Feldbatterie hatte wirklich sechs Geschütze. Diese Übung und ihr Leutnant sind erfunden.
` },
{ id: 'knopf_fund', ort: 'Berlin', zeit: '1914-08-11..1914-10', t: `
@ bahnhof | frau l traurig | soldat ml winkt | du r schieber
> Auf dem Bahnhof reißt einem Landwehrmann ein Knopf ab, während er seine Frau umarmt. Der Zug fährt an. Der Knopf rollt dir vor die Füße, Messing, 1914.
?? Was machst du mit dem Knopf?
? Ihn einstecken. {knopf #knopf}
?> Auf der Rückseite steht, wer ihn gemacht hat. Wem er gehört, steht nirgends.
? Ihn der Frau geben. {ruf_truppe +1}
?> Sie schließt die Faust darum und lässt sie zu. Der Zug ist schon hinter der Kurve.
` },
] });
})();

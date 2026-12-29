(() => {
'use strict';
/* Akt X: Weites Land, 1941–1943. Spielbar: Einsätze in einsaetze, die Flüge liegen in src/k2/flug/a10-*.js. */
K2.akt({ nr: 10, titel: 'Weites Land', zeit: '1941-06-22..1943-06', frage: 'Hatten Sie Kenntnis von Verbrechen?',
kalender: { // Tage, an denen man nur an einem Ort sein kann: [was los ist, Frage]
  '1943-02-27': ['[war.tueren ? Zehn nach sechs, noch immer dunkel. Solche Lastwagen fahren jetzt überall in der Stadt, auch zu den Fabriken. Um sieben beginnt dort die Schicht. | Samstag früh, noch dunkel. Heute sollen die letzten Juden Berlins verhaftet werden, direkt an ihren Arbeitsplätzen in den Fabriken. Offiziell weiß niemand davon. Die Lastwagen stehen schon in den Seitenstraßen.]', 'Was tust du?'],
},
einsaetze: {
  juni41: { modul: 'flug', n: 'Vor Sonnenaufgang', art: 'Flug', wahl: ['Einsteigen. Es ist kurz vor drei.', 'Den Morgen nur erzählen lassen.'], laedt: 'Im Osten wird ein Streifen Himmel grau, und auf der Brücke fährt noch ein Zug …', probe: { stn: 'jost' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen am 22. Juni 1941, wenn er als Jagdflieger an die Ostfront geht.', meldet: 'juni_zug juni_boden juni_schuss juni_ramm juni_bremer juni_fort', raffer: [
    { g: .2, aus: 'gefangen', w: 'juni_zug, juni_ramm', zahl: {}, t: 'Der Mann im Hemd hat keine Patronen mehr, und er dreht nicht ab. Es kracht hinter deinem Sitz. Als dein Schirm aufgeht, ist unter dir ein Kornfeld und keine Front, nur Leute auf einer Straße.' },
    { g: 1.4, aus: 'heim', w: 'juni_zug, juni_boden', zahl: {}, t: 'Als ihr den Bug überfliegt, rollt unter euch noch ein Güterzug mit russischem Getreide nach Deutschland, pünktlich nach Vertrag. Zehn Minuten später brennt ein Flugplatz. Aus einem Zelt läuft einer im Hemd zu der letzten heilen Maschine, ohne Schuhe. Du schießt, als er gerade anrollt.' },
    { g: 1.3, aus: 'heim', w: 'juni_schuss', zahl: {}, t: 'Die Maschinen stehen in Reihen, als hätte sie jemand für euch hingestellt. Eine kommt trotzdem hoch, mitten durch den Rauch. Der Mann darin trägt ein Hemd und schießt nicht. Du schießt. Als er fällt, fragt Bremer über Funk, warum der andere nicht geschossen habe.' },
    { g: 1.2, aus: 'heim', w: 'juni_zug, juni_ramm', zahl: {}, t: 'Eine einzige kommt hoch. Sie schießt nicht, sie weicht auch nicht aus. Dann fehlt dir ein Meter der linken Fläche, und über dem brennenden Platz hängt ein Mann im Hemd am Fallschirm. Du bringst die Maschine heim, schief wie einen Regenschirm.' },
    { g: 1.2, aus: 'heim', w: 'juni_bremer', zahl: {}, t: 'Du hast den Mann ohne Schuhe vorbeigelassen. Er hat sich Bremer ausgesucht und ihm mit dem Propeller das Leitwerk abgesägt. Zwei weiße Schirme sinken nebeneinander in einen Wald, der an diesem Morgen noch russisch ist.' },
    { g: 1.2, aus: 'heim', w: 'juni_zug, juni_fort', zahl: {}, t: 'Eine kommt hoch, mit einem Mann im Hemd. Du lässt sie ziehen. Er fliegt nach Osten, so tief, dass sein Schatten ihn berührt, und wohin er auch fliegt, am Abend werden wir dort sein.' },
    { g: .5, aus: 'not', w: 'juni_boden', zahl: {}, t: 'Beim dritten Anflug fliegt dir ein brennendes Stück Holz in den Kühler. Du kommst noch über den Bug und setzt sie in ein Roggenfeld, auf der Seite, von der wir gekommen sind.' },
    { g: .3, aus: 'bruch', w: 'juni_schuss', zahl: {}, t: 'Du siehst dem Fallenden nach, eine Sekunde zu lange. Ein Birkenwipfel nimmt dir die halbe Fläche. Die Infanterie, die dich herauszieht, ist schon weiter östlich als du.' } ] },
  zucker41: { modul: 'flug', n: 'Süße Erde', art: 'Flug', wahl: ['Selbst fliegen, der ersten Kette nach.', 'Den Abend nur erzählen lassen.'], laedt: 'Auf der Karte ist ein Lagerhaus angekreuzt, und Doktor Ohm rechnet etwas aus …', probe: { stn: 'kost' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 8. September 1941, wenn er Kampfflieger an der Ostfront ist.', meldet: 'lenin_lager lenin_bahn lenin_wasser lenin_stadt lenin_acker lenin_heim lenin_geruch lenin_bild lenin_ohnebild', raffer: [
    { g: .2, aus: 'gefangen', w: 'lenin_lager, lenin_geruch', zahl: {}, t: 'Auf dem Rückweg halten euch drei Scheinwerfer fest, bis der linke Motor brennt. Ihr springt nacheinander. Unten ist die Stadt.' },
    { g: 1.7, aus: 'heim', w: 'lenin_lager, lenin_geruch, lenin_bild', zahl: {}, t: 'Achtunddreißig Holzschuppen, dicht an dicht. Sie brennen weiß, nicht rot, das ist das Mehl. Dann kommt der Geruch durch die Ritzen der Kanzel: gebrannter Zucker, wie auf dem Jahrmarkt. Ihr fliegt noch einmal hindurch, für das Bild.' },
    { g: 1, aus: 'heim', w: 'lenin_lager, lenin_ohnebild', zahl: {}, t: 'Die Schuppen brennen, mit euren Bomben und mit denen der anderen. Man verlangt noch ein Bild vom Ziel. Du drehst nach Süden ab. Die Klappe war verklebt, meldet Doktor Ohm, und das stimmt vielleicht sogar.' },
    { g: .9, aus: 'heim', w: 'lenin_bahn, lenin_ohnebild', zahl: {}, t: 'Du ziehst nach rechts, zu den Gleisen. Eure Brandbomben liegen zwischen leeren Wagen. Das Lager brennt auch ohne euch. „Seitenwind“, schreibt Doktor Ohm.' },
    { g: .8, aus: 'heim', w: 'lenin_wasser, lenin_ohnebild', zahl: {}, t: 'Tausend Brandbomben fallen in die Newa. Jupp sagt, es zische, als ob einer eine Pfanne abspült. Hinter euch steht der Rauch der anderen fünftausend Meter hoch.' },
    { g: .9, aus: 'heim', w: 'lenin_stadt, lenin_geruch, lenin_bild', zahl: {}, t: 'Ihr werft zu spät. Es trifft Wohnhäuser, vier, fünf Stockwerke, und auf einem Dach steht schon jemand und tritt die Funken aus. Dann fliegt ihr durch den Rauch der Schuppen zurück, und die ganze Kanzel riecht nach Karamell.' },
    { g: .6, aus: 'heim', w: 'lenin_acker, lenin_ohnebild', zahl: {}, t: 'Eure Bomben brennen auf einem Kohlfeld aus. „Auf Kohl steht auch Mangel, da drüben“, sagt Doktor Ohm.' },
    { g: .7, aus: 'heim', w: 'lenin_heim, lenin_ohnebild', zahl: {}, t: 'Du wirfst nicht. „Das Schloss, nehme ich an“, sagt Doktor Ohm nach einer Weile, und ihr ladet alles über einem Sumpf ab. Hinter euch brennt das Lager trotzdem.' },
    { g: .4, aus: 'not', w: 'lenin_lager, lenin_geruch, lenin_ohnebild', zahl: {}, t: 'Mehlstaub geht hoch wie Pulver. Er wirft euch die Maschine auf die Seite, und ein Motor bleibt stehen. Ihr kommt bis zu einer Wiese hinter der eigenen Linie. Auf den Scheiben klebt Zucker.' },
    { g: .2, aus: 'bruch', w: 'lenin_stadt, lenin_ohnebild', zahl: {}, t: 'Zwei kleine dicke Jäger kommen von hinten. Du bringst die Maschine noch bis zum Platz, aber nicht mehr heil hinunter.' } ] },
  kiew41: { modul: 'flug', n: 'Kurier nach Kiew', art: 'Flug', wahl: ['Den Storch selbst fliegen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Ein Oberzahlmeister schnallt sich eine Aktentasche ans Handgelenk …', probe: { stn: 'jost' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag am 29. September 1941, wenn er als Jäger oder Kampfflieger im Osten ist.', meldet: 'kiew_reihe kiew_wink kiew_gehoert kiew_schlucht kiew_sued', raffer: [
    { g: 1.4, aus: 'heim', w: 'kiew_reihe, kiew_wink', zahl: {}, t: 'Links zieht eine Reihe Menschen aus der Stadt, mit Koffern und Bettzeug, in Wintermänteln, bei fünfzehn Grad. Ein Kind bleibt stehen und winkt. Du wackelst mit den Flächen, wie du es immer machst, wenn Kinder winken.' },
    { g: 1.2, aus: 'heim', w: 'kiew_reihe', zahl: {}, t: 'Auf der Straße nach Nordwesten gehen Leute, so weit du sehen kannst, alle in eine Richtung. Alte, Frauen, Kinder, kein junger Mann. Umsiedlung, sagt Grebe und zeigt nach vorn, da sei der Platz.' },
    { g: 1.2, aus: 'heim', w: 'kiew_sued', zahl: {}, t: 'Du fliegst den Bogen nach Süden, den der Befehl vorschreibt. Weit links hängt Staub über einer Straße. Grebe hat sich den Hut ins Gesicht gezogen und schläft, oder er tut so.' },
    { g: .4, aus: 'not', w: 'kiew_reihe', zahl: {}, t: 'Eine rote Leuchtkugel steigt auf, dann schießt jemand. Du setzt den Storch auf eine Wiese im Süden der Stadt. Grebe steigt aus und geht die letzten zwei Kilometer zu Fuß, sehr schnell, mit der Tasche vor der Brust.' } ] },
  demj42: { modul: 'flug', n: 'Weiß in Weiß', art: 'Flug', wahl: ['Selbst im Pulk mitfliegen.', 'Den Mittag nur erzählen lassen.'], laedt: 'Bommel wärmt die Zündkerzen im Backofen vor, und hinten liegen zwei Tonnen Hafer …', probe: { stn: 'demj' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 1. März 1942, wenn er als Transportflieger im Osten ist.', meldet: 'demj_da demj_allein demj_zwanzig demj_alle demj_ja demj_nein demj_still', raffer: [
    { g: .15, aus: 'gefangen', w: 'demj_alle, demj_ja', zahl: {}, t: 'Achtundzwanzig Verwundete sind zu viel für eine Maschine mit einem kalten Motor. Sie sinkt, ganz langsam, fast freundlich, in einen Wald, in dem Leute wohnen.' },
    { g: 1.4, aus: 'heim', w: 'demj_da, demj_alle, demj_ja', zahl: {}, t: 'Ihr landet zwischen zwei Schneewällen und bringt Hafer für Pferde, die seit Februar gegessen sind. Der Arzt hat achtundzwanzig Verwundete, die Vorschrift sagt zwanzig. Ihr nehmt alle. Im Laderaum steht ein Major vom Stab und fragt, ob so etwas auch anderswo ginge, mit mehr Leuten. „Es geht“, sagst du, müde, wie man es eben sagt. Er schreibt es wörtlich auf.' },
    { g: 1.2, aus: 'heim', w: 'demj_da, demj_zwanzig, demj_nein', zahl: {}, t: 'Der Arzt hat achtundzwanzig, du nimmst zwanzig, wie es im Handbuch steht, und er sucht sie aus. Auf dem Rückweg fragt ein Major vom Stab, ob man auch ein größeres Heer aus der Luft versorgen könnte. „Gerade noch“, sagst du. Das könne er nicht schreiben, sagt er. Das lese keiner.' },
    { g: 1, aus: 'heim', w: 'demj_da, demj_allein, demj_alle, demj_still', zahl: {}, t: 'Im Schneetreiben reißt du vom Pulk ab und findest den Platz allein, an den Birken. Ihr fliegt mit achtundzwanzig Verwundeten hinaus, wo zwanzig erlaubt sind. Der Major im Laderaum fragt etwas, und du antwortest nicht. „Die Besatzungen sind zuversichtlich“, schreibt er.' },
    { g: .6, aus: 'not', w: 'demj_allein', zahl: {}, t: 'Hinter Staraja Russa verlierst du den Pulk, und zwei kleine dicke Jäger verlieren dich nicht. Ihr setzt die Maschine in den Schnee und geht acht Stunden nach Westen. Bommel zieht den Hafer auf einem Türblatt hinter sich her.' },
    { g: .3, aus: 'bruch', w: 'demj_allein', zahl: {}, t: 'Oben weiß, unten weiß. Du merkst, wo der Boden ist, als er da ist.' } ] },
  pitom42: { modul: 'flug', n: 'Der beste Tag', art: 'Flug', wahl: ['Selbst über den Don fliegen.', 'Den Tag nur erzählen lassen.'], laedt: 'Heute fliegt alles, was Flügel hat. Zahlmeister Wrede schreibt mit …', probe: { stn: 'stal' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Tag am 19. Dezember 1942, wenn er Nachschub nach Stalingrad fliegt.', meldet: 'pit_benzin pit_wenig pit_voll pit_leer pit_trage pit_geher pit_trocken', raffer: [
    { g: .2, aus: 'gefangen', w: 'pit_benzin', zahl: {}, t: 'Du hast einem Leutnant Benzin gegeben, für das Brot, das an der Rampe liegt. Es war mehr, als du hattest. Zwischen Kessel und Don werden die Motoren still, einer nach dem anderen.' },
    { g: 1.2, aus: 'heim', w: 'pit_benzin, pit_trage', zahl: { mit: 19 }, t: 'Ihr bringt Munition und einen Zentner Orden. Ein Leutnant bittet um euer eigenes Benzin, damit ein Wagen das Brot der anderen in die Stadt fahren kann. Du lässt den Schlauch lange laufen, länger, als Bommel lieb ist. Über dem Don zittert die Nadel am unteren Strich.' },
    { g: 1, aus: 'heim', w: 'pit_benzin, pit_voll, pit_geher', zahl: { mit: 27 }, t: 'Ihr bringt Munition, gebt fünfhundert Liter aus den eigenen Tanks und nehmt siebenundzwanzig Mann mit, wo achtzehn hineingehen. Den auf der Trage nicht. „Komm, Fritz“, sagt der Träger. „Wir gehen zur nächsten.“' },
    { g: 1, aus: 'heim', w: 'pit_wenig, pit_geher', zahl: { mit: 16 }, t: 'Den Rest eures Benzins behaltet ihr. „Verstehe“, sagt der Leutnant und sieht zu den Lastwagen hinüber, die mit dem Brot davor stehen und nicht fahren können. Beim Start laufen noch eine Weile Leute neben der Bahn her.' },
    { g: .6, aus: 'heim', w: 'pit_leer, pit_wenig, pit_geher', zahl: { mit: 6 }, t: 'Als die Tiefflieger kommen, gibst du Gas. Hinten sitzen sechs Mann, wo achtzehn Platz gehabt hätten.' },
    { g: .9, aus: 'not', w: 'pit_benzin, pit_trocken, pit_trage', zahl: { mit: 21 }, t: 'Du hast ihnen alles gegeben, was der Rechenschieber erlaubt, und noch etwas mehr. Dreißig Kilometer vor dem Platz stehen alle drei Motoren. Die Steppe ist flach, da vorn ist alles, was es gibt. Ein Mann hinten fragt, ob das schon Deutschland ist.' },
    { g: .2, aus: 'bruch', w: 'pit_voll, pit_geher', zahl: { mit: 30 }, t: 'Sie ist zu schwer und zu müde, und du bist es auch. Auf dem eigenen Platz reißt das Fahrwerk in einer Rinne aus Eis.' } ] },
  taz42: { modul: 'flug', n: 'Fünf Uhr zwanzig', art: 'Flug', wahl: ['Zur Maschine rennen.', 'Den Morgen nur erzählen lassen.'], laedt: 'Heiligabend, zwanzig nach fünf. Irgendwo wird geschossen, wo nicht geschossen werden dürfte …', probe: { stn: 'stal' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen am 24. Dezember 1942, wenn er Nachschub nach Stalingrad fliegt.', meldet: 'taz_mech taz_zwei taz_pjotr taz_ohnepj taz_leer', raffer: [
    { g: .3, aus: 'bruch', w: 'taz_zwei, taz_ohnepj', zahl: {}, t: 'Der Panzer hat das Leitwerk nur gestreift. Zwanzig Minuten lang glaubt ihr, das sei nichts gewesen.' },
    { g: 1.3, aus: 'heim', w: 'taz_mech, taz_pjotr', zahl: {}, t: 'Am Nordrand stehen Panzer. Hundertachtzig Maschinen starten gleichzeitig, in jede Richtung, zwei fahren ineinander. Du wartest, bis Bommel da ist, und dann noch, bis Pjotr da ist, der Gefangene, der euch seit September die Motoren vorwärmt und der hinkt.' },
    { g: 1.3, aus: 'heim', w: 'taz_mech, taz_zwei, taz_ohnepj', zahl: {}, t: 'Bommel springt auf, dann zwei Nachrichtenhelferinnen, die sich in eine Ecke drücken. Hinter euch rollt ein Panzer auf das Leitwerk zu. Pjotr läuft noch ein Stück, er hinkt. Dann bleibt er stehen und nimmt die Mütze ab.' },
    { g: .6, aus: 'heim', w: 'taz_leer', zahl: {}, t: 'Du gibst Gas, als der erste Turm sich dreht. Hinten ist niemand. Achtzehn Sitze, und auf einem liegt Bommels Handschuh.' },
    { g: .6, aus: 'not', w: 'taz_mech, taz_ohnepj', zahl: {}, t: 'Ihr kommt hoch, mit einem Loch im Tank, durch das man eine Faust stecken könnte. Hinter dem nächsten Fluss ist Schluss. Bommel hat im Schnee gelegen und gelacht, sehr lange, bis es kein Lachen mehr war.' },
    { g: .5, aus: 'gefangen', w: 'taz_mech', zahl: {}, t: 'Der Panzer fährt nicht schnell. Er fährt euch einfach ins Leitwerk, wie man eine Tür zudrückt. Dann steht ein Mann mit einer Lederhaube auf dem Turm und winkt, dass ihr herauskommen sollt.' } ] },
  letzter43: { modul: 'flug', n: 'Der letzte Platz', art: 'Flug', wahl: ['Selbst entscheiden und selbst fliegen.', 'Den Nachmittag nur erzählen lassen.'], laedt: 'Zweihundert Mann stehen im Schneesturm, und einer hat eine Liste …', probe: { stn: 'stal' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Nachmittag im Januar 1943, wenn er Nachschub nach Stalingrad fliegt.', meldet: 'letzter_acht letzter_vierzehn letzter_leer letzter_haenger letzter_los', raffer: [
    { g: .3, aus: 'bruch', w: 'letzter_acht', zahl: {}, t: 'Ein Splitter hat die Räder getroffen, noch auf der Bahn von Gumrak. Das merkt ihr erst zweihundert Kilometer weiter westlich, beim Aufsetzen.' },
    { g: .5, aus: 'heim', w: 'letzter_acht, letzter_haenger', zahl: { mit: 12 }, t: 'Zwölf Mann, wie es der Vorschrift entspricht. Beim Anrollen wird das Heck schwer. Einer hängt draußen, am Leitwerk, mit bloßen Händen. Bommel legt sich auf den Bauch, und zwei halten ihn an den Stiefeln. Es dauert so lange, wie man bis hundert zählt.' },
    { g: .3, aus: 'not', w: 'letzter_vierzehn', zahl: { mit: 18 }, t: 'Achtzehn Mann in einer Maschine für zwölf. Sie kommt erst hinter den Zelten vom Boden weg, und sie steigt nicht über zweihundert Meter. Kurz hinter dem Donez ist der Tank leer.' },
    { g: .3, aus: 'gefangen', w: 'letzter_vierzehn', zahl: {}, t: 'Achtzehn Mann, und ein Trichter, den der Schnee zugeweht hat.' },
    { g: 1, aus: 'frage', w: '', zahl: {}, t: 'Ihr seid mit Brot gekommen und habt es ausgeladen, drei Mann mit Gewehren haben daneben gestanden. Jetzt soll die Maschine wieder hinaus. Die Motoren laufen, denn wenn sie stehen, springen sie nicht mehr an.' } ] },
  gelb42: { modul: 'flug', n: 'Gelbe Vierzehn', art: 'Flug', wahl: ['Neben ihm fliegen und ihn führen.', 'Den Mittag nur erzählen lassen.'], laedt: 'Den ganzen Vormittag nichts. Als hätten sie heute frei …', probe: { stn: 'afr' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 30. September 1942, wenn er Jagdflieger in Afrika ist.', meldet: 'gelb_gut gelb_andere gelb_stumm gelb_kreis gelb_heim', raffer: [
    { g: 1.4, aus: 'heim', w: 'gelb_gut, gelb_kreis', zahl: {}, t: 'Rauch steht in seiner Kabine, er sieht nichts mehr, und du bist am nächsten. „Links“, sagst du. „Noch etwas. Gut so.“ Vier Minuten lang bist du seine Augen. Über der weißen Moschee sagt er, jetzt müsse er raus. Er dreht sie auf den Rücken, wie man es lernt. Der Schirm geht nicht auf. Du kreist, bis ein Kübelwagen hält.' },
    { g: 1.2, aus: 'heim', w: 'gelb_andere, gelb_heim', zahl: {}, t: 'Er sieht nichts mehr in seinem Rauch. Du redest auf ihn ein, zu viel und durcheinander, dann nimmt dir ein anderer das Wort ab. Über der weißen Moschee steigt er aus. Es fällt etwas Dunkles, sehr schnell, und nichts geht auf. Ihr fliegt nach Hause. Am Funk sagt keiner ein Wort.' },
    { g: .6, aus: 'heim', w: 'gelb_stumm, gelb_andere, gelb_kreis', zahl: {}, t: 'Du drückst die Taste und bringst nichts heraus. Die anderen führen ihn. Du fliegst daneben und siehst den Rauch, bis er sich auf den Rücken dreht.' },
    { g: .3, aus: 'not', w: 'gelb_gut, gelb_kreis', zahl: {}, t: 'Ihr führt ihn bis über die eigenen Linien. Danach kreist du über der Stelle, bis dein eigener Tank leer ist, und setzt sie daneben in den Sand.' } ] },
  palm43: { modul: 'flug', n: 'Palmsonntag', art: 'Flug', wahl: ['Selbst fliegen, dicht über dem Wasser.', 'Den Abend nur erzählen lassen.'], laedt: 'Fünfundsechzig Transporter ziehen über den Golf von Tunis, wie die Gänse …', probe: { stn: 'tun' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend am 18. April 1943, wenn er in Tunesien Transporte fliegt.', meldet: 'palm_schert palm_strand palm_durch palm_nass', raffer: [
    { g: 1.4, aus: 'strand', w: 'palm_schert, palm_strand', zahl: {}, t: 'Sie kommen aus der Sonne, so viele, dass Reiter aufhört zu zählen. „Zusammenbleiben!“, ruft der Verbandsführer. Du scherst aus, drehst um und setzt die Maschine am Kap Bon in den Sand. Neunzehn Mann klettern heraus, und einer küsst Afrika.' },
    { g: 1.1, aus: 'heim', w: 'palm_durch', zahl: {}, t: 'Du bleibst im Verband, bis es keinen Verband mehr gibt. Aus den Fenstern schießen Schlosser und Gelbsüchtige mit Gewehren. Hinter euch steht der Rauch auf dem Wasser, in einer Linie, wie Telegrafenstangen. Vor Trapani brennt der Leuchtturm nicht, aber er steht.' },
    { g: 1, aus: 'wasser', w: 'palm_nass', zahl: {}, t: 'Die See ist glatt wie Glas, und du siehst sie zu spät. Sie ist sehr hart. Ihr treibt die halbe Nacht an einem Reifen, ihr singt abwechselnd, damit man weiß, wer noch da ist. Ein italienisches Lazarettschiff findet acht.' } ] },
  sasso43: { modul: 'flug', n: 'Am Seil zum Gran Sasso', art: 'Flug', wahl: ['Selbst am Seil hängen.', 'Den Mittag nur erzählen lassen.'], laedt: 'Zehn Segler, zehn Schlepper und eine Wiese, die auf dem Foto flach aussah …', probe: { stn: 'sturm', hat: 'segelschein' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Mittag am 12. September 1943, wenn er bei den Lastenseglern im Süden ist.', meldet: 'sasso_nah sasso_weit sasso_tal sasso_frueh sasso_riss', raffer: [
    { g: 1.5, aus: 'hotel', w: 'sasso_nah', zahl: {}, t: 'Die flache Wiese vom Luftbild ist eine Sprungschanze voller Steine. Du landest bergauf, der Bremssporn reißt eine Furche, und als alles still ist, sind es zwanzig Schritte bis zur Hoteltür. Davor stehen Männer mit Gewehren und schauen nur.' },
    { g: 1.1, aus: 'hotel', w: 'sasso_weit', zahl: {}, t: 'Du kommst zu hoch und landest hinter dem Hotel, zwischen zwei Felsen, wo auf dem Foto ein Schatten war. In zweitausend Metern Höhe läuft es sich, als hätte jemand Sand in die Lunge geschüttet.' },
    { g: .8, aus: 'tal', w: 'sasso_tal', zahl: {}, t: 'Du siehst die Wiese und siehst, dass es keine ist. Der Befehl heißt: Gleitflug oder ins Tal. Du bringst zehn Mann heil nach Assergi hinunter und hörst am Abend im Radio, was oben war.' },
    { g: .4, aus: 'tal', w: 'sasso_frueh, sasso_tal', zahl: {}, t: 'Hinter der Wolke hängt das Seil durch, dann ruckt es, und deine Hand ist schneller als dein Kopf. Ihr seid zu früh los. Bis zum Hotel reicht die Höhe nicht, bis zu einem Maisfeld schon.' },
    { g: .3, aus: 'tal', w: 'sasso_riss, sasso_tal', zahl: {}, t: 'In der Wolke wird das Seil lose, dann kommt der Ruck, dann ist es weg. Ihr findet einen Acker, und einen Bauern, der keine Fragen stellt.' },
    { g: .5, aus: 'bruch', w: '', zahl: {}, t: 'Ein Fallwind drückt euch auf die Steine. Der Segler geht auseinander wie eine Obstkiste. Alle leben, aber keiner steht sofort auf.' } ] },
  koeln42: { modul: 'flug', n: 'Tausend', art: 'Flug', wahl: ['Selbst in den Strom fliegen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Auf dem Glastisch liegen zwei Lichtpunkte. Draußen sind es tausend …', probe: { stn: 'nj42' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 30. Mai 1942, wenn er Nachtjäger in Venlo ist.', meldet: 'koeln_ab koeln_raum koeln_hin koeln_lahm koeln_lahmfrei', raffer: [
    { g: 1, aus: 'frage', w: 'koeln_hin', zahl: {}, t: 'Leutnant Vogel kann dir immer nur einen geben, sein Tisch hat nicht mehr Punkte. Ihr zählt vierunddreißig, die an euch vorbeifliegen. Dann verlässt du deinen Raum, ohne Erlaubnis, und fliegst dahin, wo der Himmel rot ist.' },
    { g: .7, aus: 'heim', w: 'koeln_ab, koeln_raum', zahl: { ab: 1 }, t: 'Einen findet ihr, er brennt, und es gehen vier Schirme auf. Dann kreist ihr, wie es befohlen ist, bis Leutnant Vogel den Nächsten hat. Er bekommt die Nadel nicht schnell genug herum. Am Horizont brennt Köln, und ihr wartet, bis ihr aufgerufen werdet.' },
    { g: .3, aus: 'not', w: 'koeln_raum', zahl: {}, t: 'Zwei Stunden kreist ihr, und ihr zählt. Dann ist der Tank leer und der Nebel unten.' },
    { g: .3, aus: 'bruch', w: 'koeln_ab', zahl: { ab: 1 }, t: 'Einen findet ihr, und sein Heckschütze findet euch. Mit einem Motor und ohne Klappen ist die Bahn von Venlo sehr kurz.' },
    { g: .5, aus: 'heim', w: 'koeln_ab, koeln_hin, koeln_lahmfrei', zahl: { ab: 1 }, t: 'Über Köln kann man Zeitung lesen. Auf dem Rückweg fliegt einer verkehrt herum, nach Westen, ganz tief, ein Motor steht. Sein Heckschütze sieht euch an und schwenkt nicht. Ihr fliegt eine Weile nebenher. Dann lasst ihr ihn ins Dunkle.' } ] },
  roehren43: { modul: 'flug', n: 'Drei Röhren', art: 'Flug', wahl: ['Selbst fliegen, Dahl liest die Röhren ab.', 'Die Nacht nur erzählen lassen.'], laedt: 'Dahl haucht die drei kleinen Glasscheiben an und wischt sie mit dem Ärmel blank …', probe: { stn: 'njr' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 29. Mai 1943, wenn er Nachtjäger über dem Ruhrgebiet ist.', meldet: 'roehr_ab roehr_drueber roehr_weiter', raffer: [
    { g: 1.5, aus: 'heim', w: 'roehr_ab, roehr_drueber', zahl: { ab: 1 }, t: 'Dahl sagt die Zahlen an, du fliegst, und einer brennt. Dann sagt er keine Zahlen mehr. Das da unten sei nicht Düsseldorf. Das sei Barmen, dritter Stock, Hanni mache im Mai das Fenster auf. Du drehst ab und fliegst mit ihm einmal darüber. Er sucht seine Straße und findet nur, dass es dort hell ist.' },
    { g: 1.4, aus: 'heim', w: 'roehr_ab, roehr_weiter', zahl: { ab: 2 }, t: 'Er bittet dich, einmal tiefer zu gehen, nur dass er es sieht. Du sagst, da fliegen noch welche. „Jawohl“, sagt Dahl und liest weiter ab: neunhundert, links, tiefer. Ihr holt noch einen herunter. Seine Stimme ist dabei so ruhig wie eine Zeitansage.' },
    { g: .6, aus: 'heim', w: 'roehr_drueber', zahl: { ab: 0 }, t: 'Ihr findet in dieser Nacht keinen einzigen. Dafür findet ihr Barmen. Es brennt auf beiden Seiten der Wupper, darum sieht man sie.' },
    { g: .4, aus: 'not', w: 'roehr_drueber', zahl: { ab: 0 }, t: 'Du gehst mit ihm hinunter, bis die eigene Flak euch für einen Engländer hält. Mit einem Motor kommt ihr bis zu einem Rübenfeld bei Neuss. Dahl steigt aus und geht nach Osten, bis du ihn zurückholst.' },
    { g: .2, aus: 'bruch', w: 'roehr_weiter', zahl: { ab: 0 }, t: 'Ein Heckschütze war wacher als ihr. Beim Aufsetzen knickt das linke Bein weg, und Dahl sagt noch im Rutschen die Entfernung an.' } ] },
  nina42: { modul: 'flug', n: 'Motor aus', art: 'Flug', wahl: ['Ihre Nacht mitfliegen.', 'Nur zuhören.'], laedt: 'Leinwand, Sperrholz, zwei Frauen, zwei Bomben und kein Fallschirm …', probe: { stn: 'sugef' },
    schluss: 'Im Leben von Hannes Wieland erzählt Nina von dieser Nacht im Oktober 1942, wenn er in russischer Gefangenschaft ist und sie ihn verhört hat.', meldet: 'nina_bruecke nina_bahnhof nina_behalten nina_lockt nina_weg', raffer: [
    { g: 1.5, aus: 'heim', w: 'nina_bruecke, nina_lockt', zahl: {}, t: '„Eine brummt laut und lässt sich von den Scheinwerfern jagen“, sagt sie, „und die andere stellt den Motor ab und gleitet hinein. Dann tauscht man. Sonja hat für uns gelärmt, und wir haben die Brücke getroffen. Dann waren wir der Lärm. Klawa hat laut gezählt, dann geht es schneller. Bei neun hat es gekracht. Das war Sonja, und wir durften weg.“' },
    { g: 1, aus: 'heim', w: 'nina_bahnhof, nina_lockt', zahl: {}, t: '„Die Brücke stand noch, also haben wir den Bahnhof genommen“, sagt sie. „Da standen Wagen. Klawa wollte nicht wissen, was für welche. Danach waren wir an der Reihe, im Licht zu bleiben. Fünfzehn Sekunden. Probieren Sie es einmal, mit einer Uhr.“' },
    { g: .8, aus: 'heim', w: 'nina_bruecke, nina_weg', zahl: {}, t: '„Ich bin zu früh weg“, sagt sie. „Nach neun Sekunden. Sonja war noch nicht über der Brücke, und die Lichter sind einfach zu ihr hinübergegangen. Leinwand brennt schnell. Klawa hat gesagt, man hätte nicht einmal bis drei zählen können.“' },
    { g: .4, aus: 'not', w: 'nina_behalten, nina_lockt', zahl: {}, t: '„Die Bomben hingen fest“, sagt sie. „Also sind wir mit ihnen zurückgeflogen und haben sie in den Terek geworfen. Der Motor stand schon, wir sind neben einer Kuh gelandet. Die Kuh hat nicht einmal aufgesehen.“' },
    { g: .2, aus: 'bruch', w: 'nina_bruecke, nina_lockt', zahl: {}, t: '„Beim Landen sind wir in einen Graben gefallen“, sagt sie. „Drei Lampen, und keine stand da, wo sie stehen sollte. Daher die Narbe. Nicht von Ihnen, falls Sie das gedacht haben.“' } ] },
  taxi42: { modul: 'flug', n: 'Wer fehlt?', art: 'Flug', wahl: ['Die Runde selbst fliegen.', 'Den Abend nur erzählen lassen.'], laedt: 'Morgens werden sie ausgesetzt wie Tauben, abends sammelt man sie wieder ein …', probe: { stn: 'ata42' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend im Dezember 1941, wenn er für die Air Transport Auxiliary fliegt.', meldet: 'taxi_heim taxi_suche taxi_gemeldet taxi_halina taxi_nichts', raffer: [
    { g: 1.4, aus: 'heim', w: 'taxi_suche, taxi_halina', zahl: {}, t: 'Fünf stehen auf der Liste, vier sitzen in der Kabine. Halina aus Warschau ist um drei weggeflogen und nirgends angekommen. In zwanzig Minuten ist es dunkel. Ihr sucht die Heide ab, alle an den Fenstern, bis jemand ein Feuerzeug brennen sieht. Sie sitzt neben ihrer Spitfire im Farn und fragt, ob ihr noch Tee habt.' },
    { g: 1, aus: 'heim', w: 'taxi_suche, taxi_gemeldet', zahl: {}, t: 'Ihr findet sie: ein Licht im Farn, ein Flügel daneben. Der Boden ist zu weich, um dort zu landen. Muriel schreibt sich die Stelle auf den Arm, und am Boden ruft sie jeden an, der eine Trage hat.' },
    { g: 1, aus: 'heim', w: 'taxi_heim', zahl: {}, t: 'Vier sind vier, sagst du, und es wird dunkel. Ihr fliegt nach Hause. In der Kabine sagt keiner etwas. Muriel ruft noch im Mantel die Polizei in Lyndhurst an.' },
    { g: .5, aus: 'heim', w: 'taxi_suche, taxi_nichts', zahl: {}, t: 'Ihr sucht, bis da unten nur noch schwarz ist. „Flieg heim“, sagt Joan. „Sonst sind wir sechs.“' },
    { g: .4, aus: 'not', w: 'taxi_suche, taxi_nichts', zahl: {}, t: 'Im letzten Licht findest du keinen Flugplatz mehr, nur noch eine Weide mit Schafen. Ihr übernachtet bei einem Pfarrer. Er zählt die Tassen und fragt, ob noch jemand komme.' },
    { g: .2, aus: 'bruch', w: 'taxi_heim', zahl: {}, t: 'Die Wiese von Hamble ist schwarz wie alles andere. Ihr kommt zu kurz und bleibt in einer Hecke hängen. Vier steigen aus und zählen sich noch einmal.' } ] },
  karte43: { modul: 'flug', n: 'Zielkarte Berlin', art: 'Flug', wahl: ['Den Bomber selbst abliefern.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Vier Motoren, zwei Leute und unter dem Navigatortisch etwas, das jemand vergessen hat …', probe: { stn: 'ata43' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag im März 1943, wenn er für die Engländer Bomber überführt.', meldet: 'karte_rueck karte_ein karte_schrift', raffer: [
    { g: 1, aus: 'heim', w: 'karte_rueck', zahl: {}, t: 'Miss Farrow findet unter dem Navigatortisch eine Karte mit Ringen darauf, wie eine Schießscheibe. In der Mitte liegt Berlin, und mit Bleistift ist Johannisthal angekreuzt. Du siehst sie dir an, bis Sheffield. Dann legt sie sie dahin zurück, wo sie lag.' },
    { g: 1, aus: 'heim', w: 'karte_ein', zahl: {}, t: 'Die Karte mit den Ringen um deine Straße steckt links innen in deinem Overall. „Da sucht bei einem Mann keiner“, hat Miss Farrow gesagt. Auf dem Platz in Lincolnshire steht die Besatzung schon an der Tür, sieben Jungen, und bedankt sich fürs Bringen.' },
    { g: 1.2, aus: 'heim', w: 'karte_schrift', zahl: {}, t: 'Auf dem dritten Ring liegt eure Straße. Du leihst dir einen Bleistift und schreibst neben das Kreuz: „Lene, 2. Stock. Hört die Sirene nicht.“ Miss Farrow legt die Karte obenauf, damit man sie findet.' },
    { g: .3, aus: 'not', w: 'karte_rueck', zahl: {}, t: 'Der Dunst macht zu, und Miss Farrow findet einen Platz, der nicht auf eurem Zettel steht. Die Karte liegt wieder unter dem Tisch. Am nächsten Tag holt jemand anderes die Maschine.' } ] },
  kupplung42: { modul: 'flug', n: 'Ohne Beanstandung', art: 'Flug', wahl: ['Den Dauerlauf selbst fliegen.', 'Den Vormittag nur erzählen lassen.'], laedt: 'Verlangt sind zehn Minuten Volllast. Mehr als vier hat sie noch nie gehalten …', probe: { stn: 'rech' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Vormittag zwischen Herbst 1941 und Herbst 1942, wenn er in Rechlin Flugzeuge erprobt.', meldet: 'kupp_fertig kupp_heiss kupp_hahn kupp_blas kupp_raus kupp_bleib kupp_sprung', raffer: [
    { g: 1.2, aus: 'heim', w: 'kupp_heiss, kupp_hahn, kupp_raus', zahl: {}, t: 'In der sechsten Minute kommt links eine Flamme aus der Verkleidung, so lang wie zwei Männer. Du drehst den Hahn zu. Die Besatzung springt über dem See, du bringst sie allein hinunter, und die Feuerwehr fährt schon neben dir her, bevor du stehst.' },
    { g: 1.1, aus: 'heim', w: 'kupp_fertig, kupp_hahn, kupp_bleib', zahl: {}, t: 'Zehn Minuten Volllast, zum ersten Mal, mit Pausen, von denen im Protokoll nichts stehen darf. In der elften brennt sie. Tegeler bleibt an Bord, um zu sehen, welcher Schlauch es ist. Er zeigt ihn dir am Boden: Er ist so dick wie ein kleiner Finger.' },
    { g: .8, aus: 'heim', w: 'kupp_heiss, kupp_blas, kupp_bleib', zahl: {}, t: 'Du drückst an, um die Flamme auszublasen. Sie flackert, und dann sitzt sie am Tank. Ihr kommt noch auf die Bahn. Beim Aussteigen legt sich die linke Fläche hin, ganz langsam, wie jemand, der müde ist.' },
    { g: .8, aus: 'sprung', w: 'kupp_heiss, kupp_blas, kupp_raus, kupp_sprung', zahl: {}, t: 'Die anderen sind schon draußen. Der Lack auf der Fläche schlägt Blasen, dann hebt sie sich, von allein. Du bist mit vierundvierzig noch ziemlich schnell durch eine Dachluke.' },
    { g: .4, aus: 'not', w: 'kupp_heiss, kupp_hahn, kupp_bleib', zahl: {}, t: 'Bis zur Bahn reicht es nicht. Du legst dreißig Tonnen in ein Rübenfeld, das danach noch zwei Tage brennt.' },
    { g: .3, aus: 'bruch', w: 'kupp_heiss, kupp_blas, kupp_bleib', zahl: {}, t: 'Auf der Bahn knickt das Fahrwerk ein, auf der Seite, die gebrannt hat. Pretz zieht dich durch das Kanzelglas.' } ] },
  strahl43: { modul: 'flug', n: 'Ohne Propeller', art: 'Flug', wahl: ['Einsteigen und den Hebel sehr langsam schieben.', 'Den Morgen nur erzählen lassen.'], laedt: 'Da schaut jeder hin, wo der Propeller sein müsste …', probe: { stn: 'test43' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Morgen im Mai 1943, wenn er das Strahlflugzeug erprobt.', meldet: 'strahl_tritt strahl_aus strahl_neben strahl_weg', raffer: [
    { g: 1.2, aus: 'heim', w: 'strahl_tritt, strahl_neben', zahl: {}, t: 'Bei hundertachtzig tippst du auf die Bremse, sonst kommt der Schwanz nie hoch. Dann schiebt sie. In neuntausend Metern fliegt ein englischer Aufklärer, den seit zwei Jahren keiner einholt. Du hältst neben ihm. Er dreht den Kopf und sucht deinen Propeller, dann hebt er die Kamera.' },
    { g: 1.2, aus: 'heim', w: 'strahl_tritt, strahl_weg', zahl: {}, t: 'Es rüttelt nicht, es heult nur, und hinter dir läuft der Boden davon. Ein englischer Aufklärer zieht hoch über euch nach Norden, und er darf dich nicht sehen, so steht es im Befehl. Du gehst nach Süden und bleibst unten.' },
    { g: .8, aus: 'heim', w: 'strahl_aus, strahl_weg', zahl: {}, t: 'Du nimmst den Hebel zu schnell zurück, und ein Triebwerk geht aus. Es wird sehr still auf der linken Seite. Beim dritten Versuch brummt es, dann heult es wieder.' },
    { g: .4, aus: 'not', w: 'strahl_aus', zahl: {}, t: 'Beide Triebwerke stehen. Ein Triebwerk, das steht, ist kein Segelflugzeug, es ist ein Schrank. Du stellst den Schrank in eine Wiese am Lech.' },
    { g: .2, aus: 'bruch', w: 'strahl_tritt', zahl: {}, t: 'Der Schwanz kommt nicht hoch, die Bahn ist zu Ende, und dahinter beginnt ein Kartoffelacker.' } ] },
  scheune43: { modul: 'flug', n: 'Zweihundert Kilometer', art: 'Flug', wahl: ['Selbst fliegen. Den Motor anwerfen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Otto hat jeden Winter Öl hineingegossen, wie man Blumen gießt …', probe: { stn: 'vers', hat: 'scheune' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht im Frühjahr 1943, wenn er 1918 eine Fokker in der Scheune versteckt hat und jemanden aus Deutschland hinausbringen muss.', meldet: 'scheu_rakete scheu_radar scheu_jaeger scheu_an', raffer: [
    { g: 1.7, aus: 'drueben', w: 'scheu_an', zahl: {}, t: 'Kein Radar der Welt sucht nach einem Doppeldecker aus Leinwand. Ihr habt eine Schnur zwischen den Handgelenken: Einmal ziehen heißt, es geht. Über dem Meer fliegst du so tief wie die Möwen. Dann brennt da vorn Licht, in Fenstern, an einer Straße, einfach so. Die Schnur hört gar nicht mehr auf zu ziehen.' },
    { g: 1.1, aus: 'drueben', w: 'scheu_rakete, scheu_an', zahl: {}, t: 'An der Küste haben sie einen Wald abgesperrt, den es auf keiner Karte gibt. Aus ihm steigt ein Licht und hört nicht auf zu steigen. Ihr wisst beide nicht, was das ist. Achtzig Kilometer später liegt unter euch Schweden, und es ist hell.' },
    { g: .8, aus: 'drueben', w: 'scheu_radar, scheu_jaeger, scheu_an', zahl: {}, t: 'Über dem Meer hast du die Nase einmal zu hoch genommen, und sie haben euch gesehen. Der Nachtjäger ist doppelt so schnell und kommt nicht hinter dich, weil du in der Luft stehst wie ein Drachen. Nach dem zweiten Versuch gibt er auf. Was hätte er auch melden sollen.' },
    { g: .6, aus: 'wasser', w: 'scheu_radar', zahl: {}, t: 'Vor Trelleborg hustet der Motor. Wasser im Benzin, oder das Benzin war im Grunde Schnaps. Du setzt sie auf die See, so sanft du kannst.' },
    { g: .2, aus: 'bruch', w: '', zahl: {}, t: 'Sie trägt mehr, als sie soll. Am Ende der Wiese stehen Kiefern, und du bekommst sie nicht darüber.' } ] },
  sechzig: { modul: 'boden', n: 'Sechzig Gramm', art: 'Einsatz zu Fuß', wahl: ['Selbst um das Brot gehen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Der Ofen hat noch Holz für eine gute Minute, und das Brot liegt auf der anderen Seite des Platzes …', probe: { stn: 'kess' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 22. Januar 1943, wenn er in Stalingrad eingeschlossen ist.', meldet: 'sechzig_klavier sechzig_holz_genommen sechzig_anton sechzig_frau sechzig_geheizt sechzig_zwei sechzig_leer sechzig_wahrheit sechzig_wahr sechzig_luege sechzig_gehoert sechzig_ehrlich sechzig_zehn sechzig_unterschrift sechzig_abgabe sechzig_brief sechzig_liste sechzig_gleich sechzig_kranke', raffer: [
    { g: 1.6, aus: 'keller', w: 'sechzig_klavier, sechzig_wahr, sechzig_frau, sechzig_abgabe, sechzig_gleich', zahl: { brot: 4 }, t: 'Zuerst das Klavier, die Seitenwand, dann die Hämmer. Dann von Ofen zu Ofen, über einen Platz, auf dem sechs Gipskinder um ein Krokodil tanzen. In einem Keller sitzt die Frau, der das Klavier gehört hat. Du lässt ihr zwei Stück Brot da. Von sieben kommen drei bis an euren Ofen. Lüdtke schneidet sie mit einer Klaviersaite.' },
    { g: 1.3, aus: 'keller', w: 'sechzig_ehrlich, sechzig_wahrheit, sechzig_anton, sechzig_brief, sechzig_gleich', zahl: { brot: 6 }, t: 'Du holst Balken aus der Ruine und lässt das Klavier stehen. Einem Jungen ohne Schuhe gibst du ein Stück ab und sagst ihm die Wahrheit über die Flugzeuge. Am Feuer wollen zwei Feldgendarmen das Brot. Du fragst nach dem Befehl. Es gibt keinen. Einer gibt dir einen Brief für seine Frau.' },
    { g: 1, aus: 'keller', w: 'sechzig_klavier, sechzig_luege, sechzig_holz_genommen, sechzig_zehn, sechzig_liste', zahl: { brot: 10 }, t: 'Zehn, die schießen, sagst du dem Zahlmeister, und er tut, als glaube er es. Der Frau im Keller sagst du, ihr Klavier stehe noch. Sie sieht auf den Lack an deinem Ärmel. Ihr Holz nimmst du trotzdem mit, denn neunzehn sind mehr als vier.' },
    { g: .8, aus: 'keller', w: 'sechzig_gehoert, sechzig_unterschrift, sechzig_zwei, sechzig_kranke', zahl: { brot: 8 }, t: 'Du bringst acht Stück Brot nach Hause und bist stolz auf das achte. Der Ofen ist aus, zu lange schon. Lüdtke hat das Klavier nicht angerührt, er hat gedacht, du kommst früher. Es sind jetzt siebzehn.' },
    { g: .5, aus: 'erfroren', w: 'sechzig_wahrheit', zahl: {}, t: 'Auf dem Platz musst du liegen bleiben, solange die Leuchtkugel brennt. Dann kommt noch eine. Der Schnee wird weich und warm, und das ist kein gutes Zeichen.' },
    { g: .7, aus: 'verwundet', w: 'sechzig_klavier', zahl: {}, t: 'Zwischen dem Brunnen und dem Panzer geht das Licht an. Es ist nur ein Schlag, links oben. Du wunderst dich, wie höflich er dich hinsetzt.' },
    { g: .5, aus: 'gefangen', w: 'sechzig_klavier', zahl: {}, t: 'Sie liegen seit einer Stunde hinter der Mauer, in weißen Hemden, und warten auf einen wie dich. Einer hält dir den Mund zu. Seine Handschuhe riechen nach Machorka.' } ] },
  behaelter: { modul: 'boden', n: 'Zwischen den Linien', art: 'Einsatz zu Fuß', wahl: ['Selbst mit dem Schlitten hinausgehen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Einundvierzig Grad unter null. Der Behälter liegt hinter deiner ausgebrannten Ju …', probe: { stn: 'demj' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 5. Februar 1942, wenn er als Transportflieger im Osten ist.', meldet: 'behaelter_hand behaelter_pistole behaelter_fort behaelter_leer behaelter_verband behaelter_haelfte behaelter_vergraben behaelter_munition behaelter_handschuh behaelter_alles', raffer: [
    { g: 1.6, aus: 'zurueck', w: 'behaelter_hand, behaelter_haelfte, behaelter_vergraben', zahl: {}, t: 'Auf der anderen Seite des Trichters liegt ein junger Rotarmist mit demselben Schlitten und derselben Sorge: Der Deckel ist unten. „Anna und Marta baden“, sagt er. Es ist alles, was von fünf Jahren Deutsch übrig ist. Ihr dreht den Behälter zusammen um und teilt. Die Munition vergrabt ihr im Schnee. Auf dem Rückweg stehst du im Licht der Leuchtkugeln, und drüben schießt keiner.' },
    { g: 1, aus: 'zurueck', w: 'behaelter_hand, behaelter_verband, behaelter_munition', zahl: {}, t: 'Einer allein bekommt den Behälter nicht herum, also dreht ihr ihn zu zweit, du und ein Junge mit Pelzmütze, der nur einen deutschen Satz kann. Er nimmt das Brot, du nimmst das Verbandzeug. Von den zwei Kästen Munition nimmt jeder einen. Dabei seht ihr euch nicht an.' },
    { g: .9, aus: 'zurueck', w: 'behaelter_pistole, behaelter_handschuh', zahl: {}, t: 'Du ziehst die Pistole, und der Junge auf der anderen Seite des Trichters dreht den Behälter allein um, mit bloßen Händen am Metall. Du nimmst alles. Ein Paar Handschuhe wirfst du ihm hin. Danach schießen sie auf jeden Schatten, bis du hinter der Schneemauer bist.' },
    { g: .5, aus: 'zurueck', w: 'behaelter_pistole, behaelter_alles', zahl: {}, t: 'Du ziehst die Pistole und lässt den Jungen auf der anderen Seite arbeiten. Vier Pakete, drei Säcke, zwei Kästen, alles auf deinen Schlitten. Seine Fäustlinge liegen noch im Schnee, als du gehst. „Anna badet“, sagt er. „Marta badet.“' },
    { g: .8, aus: 'zurueck', w: 'behaelter_fort, behaelter_leer', zahl: {}, t: 'Der Behälter liegt auf dem Deckel, und auf der anderen Seite des Trichters liegt ein Rotarmist. Ihr seht euch lange an. Dann kriechst du rückwärts. Der Schlitten ist auf dem Heimweg so leicht, dass er dir in die Fersen fährt.' },
    { g: .4, aus: 'erfroren', w: '', zahl: {}, t: 'Hinter dem Wrack ist Windschatten, da setzt du dich hin, nur bis die Leuchtkugel aus ist. Dann brennt noch eine. Der Schnee ist weich, und es wird ganz warm.' },
    { g: .5, aus: 'verwundet', w: 'behaelter_pistole', zahl: {}, t: 'Auf halbem Weg wird es hell, und du liegst einen Augenblick zu spät. Den Schlitten finden sie am Morgen. Er steht so, dass man ihn von beiden Seiten sieht, und keiner holt ihn.' },
    { g: .4, aus: 'gefangen', w: 'behaelter_hand, behaelter_haelfte', zahl: {}, t: 'Ihr habt gerade geteilt, da stehen zwei in Schneehemden hinter dir. Mitja redet auf sie ein, sehr schnell. Du verstehst kein Wort, nur einmal deinen halben Satz: „Umdrehen.“ Sie nehmen dich trotzdem mit. Aber keiner schlägt dich.' } ] },
  tueren: { modul: 'boden', n: 'Von Tür zu Tür', art: 'Einsatz zu Fuß', wahl: ['Selbst mit dem Zettel losgehen.', 'Die Nacht nur erzählen lassen.'], laedt: 'Zwei Uhr früh. Sieben Namen auf einem Zettel, und an jeder Tür klebt ein Stern …', probe: { stn: 'vers' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht am 26. Februar 1943, wenn er in Berlin Verfolgte versteckt.', meldet: 'tueren_marcus tueren_baer tueren_wolff tueren_levy tueren_levyallein tueren_baruch tueren_tor tueren_brief tueren_simon tueren_karte tueren_versprochen tueren_strasse tueren_zuhause tueren_britz tueren_keinplatz tueren_schupo tueren_verloren', raffer: [
    { g: 1.6, aus: 'morgen', w: 'tueren_marcus, tueren_baer, tueren_levy, tueren_baruch, tueren_tor, tueren_brief, tueren_simon, tueren_schupo', zahl: { heil: 6, tueren: 7 }, t: 'Bis sechs klopfst du an sieben Türen. Edith Marcus und ihr Sohn schlafen beim Sargtischler hinter der Wand, Kurt Levy hinter den Kohlen, die drei Baers auf der Kegelbahn. Zwei Schwestern trennen sich die Sterne vom Mantel und fahren mit der ersten Bahn. Der alte Justizrat gibt dir einen Brief mit und bleibt. Ein Polizist sieht euch, und dann sieht er weg.' },
    { g: 1.2, aus: 'morgen', w: 'tueren_marcus, tueren_wolff, tueren_baruch, tueren_brief, tueren_keinplatz', zahl: { heil: 4, tueren: 5 }, t: 'Du hast sechs Plätze und mehr Menschen als Plätze. Edith Marcus und ihr Sohn kommen beim Sargtischler unter, das Ehepaar Wolff unter der Kegelbahn. Um halb sechs steht noch jemand neben dir, und du weißt keine Tür mehr. Man gibt dir zum Abschied die Hand.' },
    { g: 1.1, aus: 'morgen', w: 'tueren_marcus, tueren_levyallein, tueren_karte, tueren_simon, tueren_brief', zahl: { heil: 2, tueren: 5 }, t: 'An einer Tür glaubt man dir sofort. An einer anderen wartet eine Frau auf Post von ihrer Schwester und will nicht fort, solange keine kommt. Eine Ärztin zieht sich die Schuhe an und geht zum Dienst. Edith Marcus und ihr Sohn schlafen in dieser Nacht hinter einer Wand, beim Sargtischler.' },
    { g: .8, aus: 'morgen', w: 'tueren_baer, tueren_versprochen, tueren_zuhause, tueren_brief, tueren_tor, tueren_baruch', zahl: { heil: 3, tueren: 5 }, t: 'Dreimal klopfen, Pause, einmal. Die Baers kommen zu dritt unter der Kegelbahn unter, das hattest du ihnen versprochen. Für die Letzten gibt es keinen Platz mehr, also nimmst du sie mit zu dir. Du sagst ihnen nicht, wie eng es ist.' },
    { g: .7, aus: 'morgen', w: 'tueren_baruch, tueren_strasse, tueren_simon', zahl: { heil: 0, tueren: 4 }, t: 'Es ist sechs, und ihr steht noch auf der Straße, als die Lastwagen einbiegen. „Gehören Sie zusammen?“, fragt der in Schwarz. „Nein“, sagt eine Stimme neben dir. „Der hat uns nach der Uhrzeit gefragt.“' },
    { g: .8, aus: 'gefasst', w: '', zahl: { heil: 0, tueren: 1 }, t: 'Nach der ersten Tür steht der Luftschutzwart im Flur und leuchtet dir ins Gesicht. Ob du hier wohnst, will er wissen. Du wohnst nicht hier.' } ] },
  rosen: { modul: 'boden', n: 'Rosenstraße', art: 'Einsatz zu Fuß', wahl: ['Selbst hinübergehen.', 'Nur erzählen lassen.'], laedt: 'Das Haus hat vier Stockwerke, und hinter jedem Fenster ist es dunkel …', probe: { stn: 'vers', hat: 'verheiratet' }, schluss: 'Im Leben von Hannes Wieland kommt am Samstag jemand aus dieser Tür, und jemand anders nicht.', meldet: 'rosen_schluessel rosen_karte rosen_da rosen_alte rosen_sand rosen_fenster rosen_aufbrechen rosen_gehoert rosen_hand rosen_geholt',
    raffer: [
      { g: 2, aus: 'steht', w: 'rosen_schluessel, rosen_da, rosen_fenster, rosen_gehoert, rosen_geholt', zahl: { stehen: 21 }, t: 'Du fragst nach dem Wohnungsschlüssel, weil man nach Dora nicht fragen darf. Der Schlüssel kommt heraus, mit einem roten Faden darum. Zweimal räumt die Polizei die Straße, zweimal ist sie eine Viertelstunde später wieder voll. In der Nacht fallen Bomben, die Wachen sind im Keller, und du redest mit Dora durch ein Gitter. Am Morgen steht ein Lastwagen in der Straße, und unter der Plane ist etwas mit drei Beinen. Ihr bleibt stehen.' },
      { g: 1.2, aus: 'steht', w: 'rosen_karte, rosen_da, rosen_alte, rosen_sand, rosen_fenster, rosen_hand', zahl: { stehen: 17 }, t: 'Auf der Rückseite der Kartoffelkarte steht mit Bleistift: „Stehen geht. D.“ Darum bleibst du. In der Nacht wirfst du Sand auf den Brandstab vor der verschlossenen Tür, hilfst einer alten Frau auf und hältst durch ein Gitter Doras Hand. Am Morgen wird mit Schüssen gedroht. Es ist die längste Dreiviertelminute, die du je gestanden hast.' },
      { g: .8, aus: 'leer', w: 'rosen_schluessel, rosen_da, rosen_fenster, rosen_aufbrechen', zahl: { stehen: 4 }, t: 'Du willst in der Bombennacht die Tür aufbrechen, und Dora sagt dir durch das Gitter, warum das nichts nützt. Am Morgen steht ein Lastwagen da, und einer sagt „zum letzten Mal“. Erst geht eine, dann gehen zwei. Zuletzt gehst du auch.' },
      { g: .6, aus: 'mit', w: 'rosen_karte, rosen_da', zahl: { stehen: 0 }, t: 'Sie ist da drin, das weißt du jetzt, denn sie hat dir auf die Kartoffelkarte geschrieben. Als die Polizei die Straße räumt, gehst du nicht schnell genug zur Seite. Zwei Mann nehmen dich in die Mitte.' },
    ] },
  mondfeld: { modul: 'boden', n: 'Mondfeld', art: 'Einsatz zu Fuß', wahl: ['Selbst hinausgehen.', 'Nur erzählen lassen.'], laedt: 'Halb elf, und es ist so hell, dass man die Zeitung lesen könnte …', probe: { stn: 'res42', hat: 'fakt', d: '1942-09-24' }, schluss: 'Im Leben von Hannes Wieland kommt vier Jahre später Post von jemandem, der in dieser Nacht dabei war.', meldet: 'mond_name mond_kind mond_koffer mond_julien mond_falsch mond_kuh mond_spuren mond_spurda mond_ab',
    raffer: [
      { g: 1.2, aus: 'drueben', w: 'mond_name, mond_kind, mond_ab, mond_kuh, mond_spuren', zahl: { schritte: 149, sekunden: 58, gepaart: 1 }, t: 'Erst treibst du fünf Kühe vom Feld, dann zählst du hundertfünfzig Schritte gegen den Wind. Hinter der Strohmiete schreibt dir das Mädchen mit dem Finger in die Hand, und du schreibst zurück. Um zehn nach zwölf steht ein schwarzes Flugzeug zwischen den Lampen. Der Pilot zeigt zwei Finger. Du lässt die Koffer stehen und hebst das Kind hinein. Als die Gendarmen kommen, hast du eine Kuh am Strick.' },
      { g: 1.1, aus: 'drueben', w: 'mond_name, mond_julien, mond_ab, mond_spuren', zahl: { schritte: 151, sekunden: 66, gepaart: 1 }, t: 'Drei Lampen, ein L, ein Buchstabe in den Himmel: Er antwortet. Am Boden hat er eine Minute Zeit und zwei Plätze. Julien sagt, er könne auch den nächsten nehmen, und du nimmst ihn beim Wort. Das Mädchen fliegt mit seinem Schal um den Hals. Danach treibst du fünf Kühe über die Radspuren, bis keine mehr da ist.' },
      { g: 1.2, aus: 'drueben', w: 'mond_koffer, mond_ab, mond_spurda', zahl: { schritte: 147, sekunden: 49, gepaart: 1 }, t: 'Alles geht, wie es besprochen war. Drei Koffer heraus, zwei Koffer und zwei Männer hinein, neunundvierzig Sekunden. Das Mädchen steht unter dem Flügel und macht einen Schritt zurück, damit es niemandem im Weg ist. Um die Spuren kümmert sich keiner, denn von der Hecke her kommt eine Laterne.' },
      { g: .5, aus: 'leer', w: 'mond_falsch', zahl: { schritte: 150, sekunden: 0, gepaart: 1 }, t: 'Du gibst das Zeichen dem Falschen, zwei Motoren, viel zu hoch. Als das richtige Flugzeug kommt, zittern dir die Finger, und aus dem L wird zweimal etwas anderes. Er kreist, er wartet, und dann wird der Ton dünner.' },
      { g: .5, aus: 'gefasst', w: 'mond_name, mond_kind, mond_ab', zahl: { schritte: 144, sekunden: 95, gepaart: 0 }, t: 'Er wendet nach der falschen Seite und steckt bis zur Achse fest, und ihr schiebt zu viert. Eineinhalb Minuten steht er da, dann ist er fort, mit dem Kind. Du auch beinahe. An der Hecke sagt jemand „Halt“, und du bist zu müde zum Rennen.' },
    ] },
  geige: { modul: 'boden', n: 'Der Geigenbauer', art: 'Einsatz zu Fuß', wahl: ['Selbst hinausgehen.', 'Nur erzählen lassen.'], laedt: 'Kreidler bricht einen Stab über dem Knie auf die richtige Länge …', probe: { stn: 'strf', hat: 'fakt', d: '1942-02-18' }, schluss: 'Im Leben von Hannes Wieland liegt danach ein Stäbchen Fichtenholz in seiner Brusttasche. Jahre später fragt jemand danach.', meldet: 'geige_zwoelf geige_elf geige_weniger geige_frei geige_weiter geige_zurueck geige_gemeldet geige_gross geige_holz geige_ehrlich geige_zehen',
    raffer: [
      { g: 1.6, aus: 'drueben', w: 'geige_zwoelf, geige_ehrlich, geige_frei, geige_holz, geige_gross', zahl: { heil: 12 }, t: 'Du klopfst drei Stunden lang, und der Boden antwortet. Steine sagen fast nichts. Kästen brummen. Drüben übt einer auf der Ziehharmonika, und wenn er absetzt, liegt ihr still. Hinter dem Wrack brummt es tief und lange, eine große für Panzer. Menschen trägt sie, einen Lastwagen nicht. Du sagst nichts, und Kreidler sagt auch nichts. Um sechs reicht der rote Faden bis zum Haselstrauch. Dann gehst du zurück und holst zwölf Menschen, und sie gehen hinter dir her, jeder in deiner Spur, bis die Lehrerin zwölf sagt. Den Obergefreiten mit dem Gewehr hält der Schnee fest: Er weiß nicht, wo man hintreten darf, und ihr sagt es ihm nicht. Links im Wald ruft die Lehrerin ein Wort. Niemand schießt.' },
      { g: 1.2, aus: 'drueben', w: 'geige_elf, geige_weiter, geige_gemeldet, geige_holz', zahl: { heil: 11 }, t: 'Du klopfst drei Stunden lang, und der Boden antwortet. Hinter dem Wrack steckst du ein Fähnchen auf eine große, die für Panzer gedacht ist. An einer anderen Stelle hast du gezögert und bist weitergegangen, weil es für dich gereicht hat. Als du mit den zwölf zurückkommst, reicht es an dieser Stelle nicht. Danach ist es so still, dass man den Schnee fallen hört. Die Lehrerin sagt: elf. Am Haselstrauch zeigt der Obergefreite nach vorn, und Kreidler geht vor ihnen her und klopft, zwei Kilometer weit.' },
      { g: .8, aus: 'drueben', w: 'geige_zwoelf, geige_zurueck, geige_gemeldet', zahl: { heil: 12 }, t: 'Um sechs reicht der rote Faden bis zum Haselstrauch. Nur hinter dem Wrack steckt ein Fähnchen, auf einer großen für Panzer. Du holst zwölf Menschen aus dem Graben und führst sie hinüber, und keiner tritt daneben. Dann stehen sie da, und niemand weiß, wohin mit ihnen. Du führst sie zurück ins Dorf, am selben Faden. Die Lehrerin sagt, nächste Woche gebe es eine andere Straße.' },
      { g: .5, aus: 'drueben', w: 'geige_weniger, geige_frei, geige_ehrlich', zahl: { heil: 9 }, t: 'Der rote Faden liegt an drei Stellen zu nah. Kreidler hat es dir gesagt, und du hast auf die Uhr gesehen. Dann gehen zwölf Menschen in deiner Spur, und die Lehrerin zählt, erst elf, dann zehn, dann neun. Am Haselstrauch schickst du die neun nach links in den Wald. Der Obergefreite sieht auf seine Stiefel und bleibt stehen.' },
      { g: .6, aus: 'verwundet', w: 'geige_elf, geige_zehen', zahl: { heil: 11 }, t: 'Hinter der Baumsperre machst du drei Schritte, ohne zu klopfen, weil die ersten zwei gut gegangen sind. Du hörst ein kleines Klicken, wie von einer Brotdose. Dann liegst du auf dem Rücken im Schnee, und Kreidler sagt, dass du nicht hinsehen sollst.' } ] },
  campo: { modul: 'boden', n: 'Campo Imperatore', art: 'Einsatz zu Fuß', wahl: ['Selbst hinaufgehen.', 'Nur erzählen lassen.'], laedt: 'Zweitausend Meter über dem Meer macht jemand sehr leise eine Hoteltür auf …', probe: { stn: 'sturm', hat: 'sasso_nah', d: '1943-09-12' }, schluss: 'Im Leben von Hannes Wieland steht danach in jeder Zeitung, wer an diesem Nachmittag vor dem Hotel stand. Vier Jahre später fragt einer, der auch dort stand, ob er gewusst hat, wen er da holt.', meldet: 'campo_ruhig campo_geladen campo_pistole campo_worte campo_patrone campo_zurueck campo_foto campo_traeger',
    raffer: [
      { g: 1.5, aus: 'segler', w: 'campo_ruhig, campo_worte, campo_patrone, campo_traeger', zahl: { mal: 0 }, t: 'Du fragst den General, wie das auf Italienisch heißt: nicht schießen. Dann geht ihr nebeneinander hinauf, langsam, weil er keine Luft bekommt und weil Langsamkeit das Einzige ist, was hier hilft. Acht Gewehre zeigen auf euch und dann auf den Boden. Als der Fotograf winkt, gehst du in die andere Richtung, zu dem Segler, der am Hang zerbrochen ist. Zwei Carabinieri, denen man gerade die Gewehre abgenommen hat, hängen im Hotel eine Tür aus und tragen mit dir den Mann mit dem gebrochenen Bein hinauf zur Seilbahn. Unterwegs rollt an euch ein Storch vorbei, zu schwer beladen, und fällt über die Kante ins Tal und fliegt doch.' },
      { g: 1.2, aus: 'foto', w: 'campo_geladen, campo_zurueck, campo_foto', zahl: { mal: 1 }, t: 'Du gehst neben dem General hinauf. Er ruft, und die Gewehre sinken, bis auf eines: Ein ganz junger Carabiniere lädt durch, und eine Sekunde lang siehst du in den Lauf und er dir ins Gesicht. Dann ruft der General noch einmal. Zehn Minuten später winkt der Fotograf, und du stellst dich dazu.' },
      { g: .9, aus: 'foto', w: 'campo_ruhig, campo_pistole, campo_patrone, campo_foto', zahl: { mal: 0 }, t: 'Du zeigst dem General die Pistole und dann das Hotel, und er geht. Er ruft, wie er soll. Jeder da oben sieht, warum er ruft, und trotzdem schießt keiner. Vor der Tür winkt der Fotograf, und du stellst dich dazu, in die zweite Reihe.' },
      { g: .7, aus: 'segler', w: 'campo_geladen, campo_pistole, campo_zurueck, campo_traeger', zahl: { mal: 1 }, t: 'Du zeigst dem General die Pistole, und ein ganz junger Carabiniere sieht sie auch und lädt durch. Es fällt kein Schuss. Danach steckst du sie weg und schämst dich, ohne zu wissen, vor wem. Als unten am Hang einer nach einem Sanitäter ruft, gehst du hinunter, und der Junge, der auf dich gezielt hat, hängt mit einem anderen eine Hoteltür aus und kommt dir nach.' },
      { g: .5, aus: 'liegen', w: 'campo_geladen', zahl: { mal: 2 }, t: 'Du bist gerannt, weil man im Krieg rennt. Oben lädt einer durch und dann noch einer, und auf einmal liegen alle auf dem Bauch, ihr und sie, das Gesicht im Gras. Nur der General steht noch, dreht sich im Kreis und ruft. Es fällt kein Schuss.' } ] },
  kalt41: { modul: 'flug', n: 'Minus vierzig', art: 'Werkbank', wahl: ['Selbst an die Kurbel gehen.', 'Die drei Morgen nur erzählen lassen.'], laedt: 'Das Thermometer am Hallentor hört bei vierzig auf …', probe: { stn: 'jost' },
    schluss: 'Im Leben von Hannes Wieland kommen diese drei Morgen im Dezember 1941, wenn er an der Ostfront fliegt.', meldet: 'kalt_laeuft kalt_steht kalt_brot kalt_name kalt_nichts kalt_posten kalt_deckel kalt_gefangener kalt_handbuch', raffer: [
    { g: 1.5, aus: 'laeuft', w: 'kalt_laeuft, kalt_brot, kalt_name, kalt_deckel, kalt_gefangener', t: 'Ein Gefangener aus dem Schneekommando zeigt dir mit den Händen, was man tun muss: abends Benzin in das warme Öl, kurz laufen lassen, zudecken. Er heißt Timofej Sorokin und war Mechaniker. Du gibst ihm dein Brot, als der Posten am anderen Ende steht. Am nächsten Morgen springt der Motor an, und Timofej ist nicht mehr da. In den Deckel deiner Werkzeugkiste hat er eine Tabelle geritzt, mit einem Nagel. Am dritten Morgen fragt der Hauptmann, woher du das kannst, und du sagst den Namen.' },
    { g: 1.2, aus: 'laeuft', w: 'kalt_laeuft, kalt_brot, kalt_handbuch', t: 'Ein Gefangener aus dem Schneekommando zeigt dir mit den Händen, was man tun muss: abends Benzin in das warme Öl, kurz laufen lassen, zudecken. Du gibst ihm dein Brot und fragst nicht, wie er heißt. Am nächsten Morgen springt der Motor an, und der Mann ist nicht mehr da. Als der Hauptmann fragt, woher du das kannst, sagst du: aus dem Handbuch. Es steht dort wirklich.' },
    { g: 1, aus: 'laeuft', w: 'kalt_laeuft, kalt_nichts, kalt_handbuch', t: 'Ein Gefangener aus dem Schneekommando zeigt dir mit den Händen, was man tun muss: abends Benzin in das warme Öl, kurz laufen lassen, zudecken. Dabei sieht er die ganze Zeit auf das Brot in deiner Werkzeugkiste. Du siehst es und sagst nichts. Am nächsten Morgen springt der Motor an, und der Mann ist nicht mehr da. Dem Hauptmann sagst du, es stehe im Handbuch. Es steht dort wirklich.' },
    { g: .8, aus: 'steht', w: 'kalt_steht, kalt_name, kalt_posten, kalt_gefangener', t: 'Ein Gefangener aus dem Schneekommando zeigt dir, wie man Benzin ins warme Öl gibt. Er heißt Timofej Sorokin. Als du ihm dein Brot hinhältst, sieht der Posten her und nimmt es ihm aus der Hand, und nicht nur das Brot fällt in den Schnee. Am nächsten Morgen fehlt er. In der dritten Nacht wird es sechsundvierzig Grad kalt, du rätst die Menge und rätst zu wenig. Trotzdem hängt am Mittag der Zettel in jeder Halle. Du hast gesagt, von wem es ist.' } ] },
  tonnen42: { modul: 'flug', n: 'Dreihundert Tonnen', art: 'Wirtschaft', wahl: ['Die vier Wochen selbst durchrechnen.', 'Nur erzählen lassen, wie es ausging.'], laedt: 'Zahlmeister Wrede spitzt zwei Bleistifte, einen für jede Spalte …', probe: { stn: 'stal' },
    schluss: 'Im Leben von Hannes Wieland kommen diese vier Wochen vor dem 19. Dezember 1942, wenn er Nachschub nach Stalingrad fliegt.', meldet: 'tonnen_wahr tonnen_schoen tonnen_dorf tonnen_keindorf tonnen_brot tonnen_leer tonnen_bruch', raffer: [
    { g: 1.3, aus: 'wahr', w: 'tonnen_wahr, tonnen_keindorf', zahl: { tonnen: 74, gramm: 120, verlust: 24 }, t: 'Vier Wochen lang verteilst du zehn Zehntel Fracht auf Benzin, Munition und Brot, und immer fehlt das, was du weggelassen hast. Im Durchschnitt kommen am Tag 74 Tonnen an. Wenn der Stab anruft, sagst du 74. Am Abend steht dort 120. Einmal liegt ein Formular da, mit dem du einem Dorf das Mehl nehmen könntest. Du unterschreibst es nicht.' },
    { g: 1.2, aus: 'schoen', w: 'tonnen_schoen, tonnen_dorf, tonnen_brot', zahl: { tonnen: 88, gramm: 175, verlust: 29 }, t: 'Vier Wochen lang verteilst du zehn Zehntel Fracht auf Benzin, Munition und Brot. Als der Mehlzug ausbleibt, holst du elf Tonnen aus der Mühle eines Dorfes, unterschrieben und abgezeichnet. Am Telefon sagst du die Zahl, die geladen wurde. Von der, die ankommt, will niemand etwas wissen. Mit deiner Zahl beweisen sie im Stab, dass es geht.' },
    { g: .9, aus: 'schoen', w: 'tonnen_schoen, tonnen_keindorf, tonnen_leer, tonnen_bruch', zahl: { tonnen: 91, gramm: 70, verlust: 37 }, t: 'Du lässt alles fliegen, bei jedem Wetter, und jeden Abend streicht Wrede Maschinen durch. Drinnen sinkt die Ration auf siebzig Gramm, denn der Stab verlangt Benzin und Granaten für den Ausbruch, den er am Abend wieder verbietet. Am Telefon sagst du, was geladen wurde. Es klingt besser.' },
    { g: .7, aus: 'wahr', w: 'tonnen_wahr, tonnen_dorf, tonnen_brot', zahl: { tonnen: 79, gramm: 160, verlust: 22 }, t: 'Du nimmst Brot, wo du es bekommst, auch aus der Mühle eines Dorfes, elf Tonnen, der Winter von zweihundert Leuten. Du unterschreibst, und die Alte mit dem Schlüssel sagt, du solltest aufschreiben, wie viel. Am Telefon sagst du jeden Abend die richtige Zahl. Es ändert nichts, aber sie ist richtig.' } ] },
  waage42: { modul: 'flug', n: 'Wem?', art: 'Werkbank', wahl: ['Das Brot selbst teilen.', 'Nur erzählen lassen.'], laedt: 'Matz legt den Laib auf den Tisch, mit beiden Händen, und acht Männer rücken näher …', probe: { stn: 'sugef' },
    schluss: 'Im Leben von Hannes Wieland kommen diese Abende nur vor, wenn er 1941 in sowjetische Gefangenschaft gerät.', meldet: 'waage_gerecht waage_streit waage_kolb waage_kolbtot waage_laut waage_leise waage_still waage_anna', raffer: [
    { g: 1.3, aus: 'gerecht', w: 'waage_gerecht, waage_anna, waage_leise, waage_kolb', zahl: { abw: 3 }, t: 'Du teilst jeden Abend einen Laib in acht Stücke. Eine Waage aus einem Stock und zwei Konservendeckeln, ein Stein als Gewicht, und am Ende dreht sich einer zur Wand und sagt zu jedem Stück einen Namen. Dem kranken Fähnrich Kolb stiehlt jemand sein Brot. Unter der Decke von Hauptmann Riedl findest du den Holzspan, der darin steckte. Du gibst ihn ihm draußen, allein. Am nächsten Abend gibt jeder dem Jungen eine Scheibe.' },
    { g: 1, aus: 'gerecht', w: 'waage_gerecht, waage_anna, waage_still, waage_kolbtot', zahl: { abw: 4 }, t: 'Du teilst jeden Abend einen Laib in acht Stücke, auf einer Waage aus einem Stock und zwei Konservendeckeln. Am Ende dreht sich einer zur Wand und sagt zu jedem Stück einen Namen. Dem kranken Fähnrich Kolb stiehlt jemand sein Brot. Der Holzspan daraus liegt unter der Decke von Hauptmann Riedl. Du wirfst ihn in den Ofen und sagst nichts. Kolb stirbt am zwanzigsten Februar.' },
    { g: .9, aus: 'streit', w: 'waage_streit, waage_anna, waage_laut, waage_kolb', zahl: { abw: 17 }, t: 'Du teilst den Laib in acht Stücke, und an einem Abend ist eins zu groß. Es geht um einen Bissen, und sie reden bis in den März davon. Dem kranken Fähnrich Kolb stiehlt jemand sein Brot. Den Holzspan daraus findest du bei Hauptmann Riedl und legst ihn auf den Tisch. In der Nacht verliert Riedl ein Auge. Danach gibt jeder dem Jungen eine Scheibe ab.' } ] },
  ruf43: { modul: 'flug', n: 'Hier spricht', art: 'Werkbank', wahl: ['Selbst fragen, schreiben und sprechen.', 'Nur erzählen lassen, wer kam.'], laedt: 'Zwei Blechhörner, ein Mikrofon, eine Kiste Schallplatten und fünf Sätze …', probe: { stn: 'bao' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht nur vor, wenn er im Frühjahr 1943 Gefangener der Russen ist.', meldet: 'laut_rueber laut_stumm laut_versprochen laut_leben laut_ehrlich laut_name laut_deckname laut_dorf laut_papiere laut_getroffen laut_weiss laut_antwort laut_ausweich', raffer: [
    { g: 1.2, aus: 'rueber', w: 'laut_rueber, laut_ehrlich, laut_name, laut_dorf, laut_papiere, laut_weiss, laut_antwort', zahl: { kamen: 5 }, t: 'Du fragst erst die, die schon da sind, was sie so lange im Graben gehalten hat. Ein Bauer verrät dir den Trick mit dem Helm am Draht, ein Feldwebel sagt dir, wovor er wirklich Angst hatte, und ein Sanitäter nennt dir eine Zahl: elf von zweihundert. Nachts sprichst du über zwei Blechhörner zu den Deutschen am anderen Ufer, mit deinem Namen. Du versprichst ihnen nichts. Gegen Morgen waten fünf durch den Fluss.' },
    { g: 1.2, aus: 'rueber', w: 'laut_rueber, laut_versprochen, laut_name, laut_weiss, laut_ausweich', zahl: { kamen: 7 }, t: 'Du redest mit denen, die schon gefangen sind, auch mit dem Sanitäter, der sagt: elf von zweihundert. Der Major will trotzdem den Satz haben, der im Ultimatum steht: Nach dem Krieg kommt ihr sofort nach Hause. Du sagst ihn, nachts, über zwei Blechhörner, mit deinem Namen. Sieben waten durch den Fluss. Der Jüngste fragt, wann der erste Zug fährt. Jetzt gibt es erst mal Suppe, sagst du.' },
    { g: 1, aus: 'stille', w: 'laut_stumm, laut_leben, laut_deckname, laut_getroffen', zahl: { kamen: 0 }, t: 'Du stellst eine Rede aus fünf Sätzen zusammen und sprichst sie nachts über den Fluss. „Hier spricht ein deutscher Flieger“, sagst du. Wie er denn heiße, ruft einer von drüben. Dann haben sie den Wagen gefunden, erst ein Horn, dann das andere. Gegen Morgen kommt ein Hund durch das Wasser, sieht euch an und schwimmt zurück.' } ] },
  minna42: { modul: 'flug', n: 'Minna, dritter Akt', art: 'Werkbank', wahl: ['In den Souffleurkasten kriechen.', 'Nur erzählen lassen, wie der Abend war.'], laedt: 'Decken als Vorhang, Dosen als Rampenlicht, ein Kleid aus Bettlaken …', probe: { stn: 'pow42' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend nur vor, wenn er 1940 oder 1941 Gefangener der Engländer wird.', meldet: 'minna_weiter minna_vorhang minna_glatt minna_fluestern minna_ausreden minna_hand minna_dunkel', raffer: [
    { g: 1.4, aus: 'weiter', w: 'minna_weiter, minna_glatt, minna_ausreden, minna_hand', zahl: { falsch: 1 }, t: 'Du sitzt mit dem Buch in einer Kiste für Dosenmilch und flüsterst, wenn einer in den Kasten sieht. Im dritten Akt zieht der Bordschütze Kortmann, der die Minna spielt, den falschen Umschlag aus dem Mieder. Er liest vor, was darin steht: Die Straße ist weg, die Eltern waren im Keller. Du klappst das Buch zu und winkst Franziska zu ihm hin. Dann fragt er, wo wir waren, und du zeigst ihm die Stelle. „Er kömmt doch gewiß?“, sagt er. So steht es bei Lessing.' },
    { g: 1, aus: 'weiter', w: 'minna_weiter, minna_fluestern', zahl: { falsch: 3 }, t: 'Du sitzt mit dem Buch in einer Kiste für Dosenmilch und flüsterst, manchmal zu früh, manchmal das falsche Wort. Im dritten Akt zieht der Bordschütze Kortmann, der die Minna spielt, den falschen Umschlag aus dem Mieder und liest den ersten Satz vor. Lieber Paul, es ist sonst keiner mehr da, der dir schreiben kann. Du flüsterst ihm die richtige Zeile zu, so lange, bis er sie sagt. Er spielt das Stück zu Ende.' },
    { g: .8, aus: 'vorhang', w: 'minna_vorhang, minna_ausreden, minna_dunkel', zahl: { falsch: 2 }, t: 'Du sitzt mit dem Buch in einer Kiste für Dosenmilch. Im dritten Akt zieht der Bordschütze Kortmann, der die Minna spielt, den falschen Umschlag aus dem Mieder und liest ihn vor, bis zum Ende. Seine Eltern sind tot. Du drehst das Licht herunter. Als er fragt, wo wir waren, ziehst du den Vorhang zu.' } ] },
  karam43: { modul: 'flug', n: 'Karambolage', art: 'Werkbank', wahl: ['Den Stock nehmen und Billard spielen.', 'Nur erzählen lassen, was der General gesagt hat.'], laedt: 'Grünes Tuch, drei Kugeln, eine Lampe, die anders brummt …', probe: { stn: 'trent' },
    schluss: 'Im Leben von Hannes Wieland kommt dieser Abend nur vor, wenn er im Winter 1942 Gefangener der Engländer ist.', meldet: 'karam_platte karam_teil karam_leer karam_name karam_verdacht karam_selbst karam_geflogen karam_gewarnt', raffer: [
    { g: 1, aus: 'alles', w: 'karam_platte, karam_name, karam_selbst', zahl: { saetze: 6, punkte: 1 }, t: 'In einer der drei Lampen über dem Billard steckt ein Mikrofon. General von Brühn redet nur, wenn er sich über seinen Ball beugt, also legst du ihm den Ball immer wieder unter diese Lampe. Er erzählt von Dünaburg, vom Sommer 1941: von den Schüssen um vier Uhr früh, von den Familien, von den Zuschauern. Er sei laut geworden, sagt er. Man solle das im Wald machen, wo es keiner sieht. Dann fragt er, was du gesehen hast, und du sagst es ihm, laut und in Richtung der Lampe.' },
    { g: 1.5, aus: 'teil', w: 'karam_teil, karam_geflogen', zahl: { saetze: 3, punkte: 2 }, t: 'In einer der drei Lampen über dem Billard steckt ein Mikrofon. General von Brühn erzählt beim Spielen von Dünaburg, vom Sommer 1941, von Schüssen um vier Uhr früh und von Familien. Mal liegt sein Ball unter der richtigen Lampe, mal am anderen Ende des Tisches. Im Keller schreiben sie die Hälfte mit. Als er fragt, was du gesehen hast, sagst du, dass man von oben nicht viel sieht.' },
    { g: .8, aus: 'nichts', w: 'karam_leer, karam_gewarnt', zahl: { saetze: 1, punkte: 0 }, t: 'In einer der drei Lampen über dem Billard steckt ein Mikrofon. General von Brühn erzählt von Dünaburg, vom Sommer 1941, von Schüssen um vier Uhr früh und von Familien, aber sein Ball liegt immer am falschen Ende des Tisches. Im Keller hören sie fast nur Kugeln. Als er dich fragt, was du gesehen hast, zeigst du stumm auf die Lampe.' } ] },
  gedeck42: { modul: 'flug', n: 'Ein Gedeck zu viel', art: 'Werkbank', wahl: ['Die drei hereinlassen.', 'Nur erzählen lassen, wie die Nacht war.'], laedt: 'Drei Menschen, fünf Verstecke und eine Klingel …', probe: { stn: 'ug42' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht nur vor, wenn er 1942 in Berlin Verfolgten hilft.', meldet: 'gedeck_leise gedeck_fort gedeck_perl gedeck_geuebt gedeck_bank', raffer: [
    { g: 1.2, aus: 'leise', w: 'gedeck_leise, gedeck_geuebt, gedeck_bank', zahl: { verd: 30 }, t: 'Es klingelt dreimal in dieser Nacht. Zuerst der Blockwart mit der Sammelbüchse, dann der Luftschutzwart wegen eines Lichtspalts, um fünf Uhr früh die Gestapo. Jedes Mal verschwinden Frau Perl und Manfred auf dem Hängeboden, und Lilo, die Enkelin, liegt in der Küchenbank und zählt. Du räumst Teller weg, die nicht zu dir passen. Die Herren sehen unter das Bett und in den Schrank. Dann entschuldigen sie sich für die Störung.' },
    { g: 1, aus: 'fort', w: 'gedeck_fort, gedeck_bank', zahl: { verd: 80 }, t: 'Es klingelt dreimal in dieser Nacht. Beim Blockwart steht noch ein Teller zu viel auf dem Tisch, beim Luftschutzwart hängen Kinderstrümpfe auf der Leine, und bei der Gestapo hustet Manfred auf dem Hängeboden, und du drehst schnell das Wasser auf. Gefunden wird niemand. Aber sie wollen am Nachmittag wiederkommen. Also bringst du Frau Perl, Manfred und die kleine Lilo noch vor dem Hellwerden über den Hof hinaus.' },
    { g: .8, aus: 'perl', w: 'gedeck_perl, gedeck_bank', zahl: { verd: 60 }, t: 'Es klingelt dreimal in dieser Nacht. Beim dritten Mal ist es die Gestapo, und Manfred kommt nur noch bis in den Schrank. Als der Mann die Hand am Griff hat, steht hinter ihm Frau Perl im Zimmer, im Mantel, die Handtasche über dem Arm. Sie habe sich eingeschlichen, sagt sie, der Herr wisse von nichts. Sie nehmen sie mit und suchen nicht weiter. Manfred und die kleine Lilo sind noch da.' } ] },
  saetze43: { modul: 'flug', n: 'Drei Sätze', art: 'Werkbank', wahl: ['Mit Karel in den Keller gehen.', 'Nur erzählen lassen, was du gehört hast.'], laedt: 'Hinter der Kohle ist ein Loch in der Wand …', probe: { stn: 'lag43' },
    schluss: 'Im Leben von Hannes Wieland kommt diese Nacht nur vor, wenn er 1943 im Lager ist.', meldet: 'saetze_weiter saetze_verstummt saetze_verraten saetze_opitz saetze_still saetze_jascha', raffer: [
    { g: 1.2, aus: 'weiter', w: 'saetze_weiter, saetze_opitz, saetze_jascha', zahl: { wissen: 101, falsch: 0 }, t: 'In der Nacht zum 3. Februar 1943 hörst du hinter dem Kohlenkeller London, mit Kopfhörern, anderthalb Minuten lang. Der Kampf um Stalingrad ist zu Ende, 91.000 Deutsche sind gefangen, Paulus lebt. Am Tag gibst du jedem, dem du traust, einen Satz, flüsternd, wenn der Posten wegsieht. Dem mit den trockenen Lederschuhen sagst du nichts. Mittags meldet der Lautsprecher, dass alle gefallen sind. Abends sitzt Opitz auf der Bettkante, sein Sohn war bei der 6. Armee. Du sagst ihm die Zahl.' },
    { g: .6, aus: 'weiter', w: 'saetze_weiter, saetze_still, saetze_jascha', zahl: { wissen: 100, falsch: 0 }, t: 'In der Nacht zum 3. Februar 1943 hörst du hinter dem Kohlenkeller London. Der Kampf um Stalingrad ist zu Ende, 91.000 Deutsche sind gefangen, Paulus lebt. Am Tag gibst du jedem, dem du traust, einen Satz. Mittags meldet der Lautsprecher, dass alle gefallen sind. Abends sitzt Opitz auf der Bettkante, sein Sohn war bei der 6. Armee. Du weißt die Zahl. Du sagst sie ihm nicht, weil du ihm nichts versprechen kannst.' },
    { g: .8, aus: 'verstummt', w: 'saetze_verstummt, saetze_opitz', zahl: { wissen: 13, falsch: 1 }, t: 'In der Nacht zum 3. Februar 1943 hörst du hinter dem Kohlenkeller London, aber der Störsender ist lauter. Du bringst nur eine Zahl mit hinauf: 91.000 Gefangene bei Stalingrad. Am Tag sieht der Posten fast immer her, und du sagst sie nur wenigen. Mittags meldet der Lautsprecher, dass alle gefallen sind. Abends sitzt Opitz auf der Bettkante, sein Sohn war bei der 6. Armee. Ihm sagst du die Zahl.' },
    { g: .8, aus: 'verraten', w: 'saetze_verraten, saetze_still', zahl: { wissen: 30, falsch: 0 }, t: 'In der Nacht zum 3. Februar 1943 hörst du hinter dem Kohlenkeller London. Der Kampf um Stalingrad ist zu Ende, 91.000 Deutsche sind gefangen, Paulus lebt. Den ersten Satz gibst du morgens Jupp Hellwig, dem Buchdrucker. Den zweiten gibst du einem, der freundlich fragt und trockene Lederschuhe trägt. Abends steht der ganze Block fünf Stunden lang in der Kälte, und dann nehmen sie Hellwig mit. Opitz, dessen Sohn bei der 6. Armee war, sagst du an diesem Abend nichts mehr.' } ] },
  camp43: { modul: 'flug', n: 'Hochebene', art: 'Wirtschaft', wahl: ['Das halbe Jahr selbst durchrechnen.', 'Nur erzählen lassen, wie es ging.'], laedt: 'Mathieu schlägt ein Schulheft auf und schreibt oben hin: Dienstplan …', probe: { stn: 'res43' },
    schluss: 'Im Leben von Hannes Wieland kommt dieses halbe Jahr nur vor, wenn er in Frankreich in die Berge geht.', meldet: 'camp_oben camp_zerstreut camp_quittung camp_raub camp_liste camp_kranker camp_luc', raffer: [
    { g: 1.3, aus: 'oben', w: 'camp_oben, camp_quittung, camp_luc', zahl: { maenner: 36 }, t: 'Sechs Monate lang teilst du Gruppen ein: Wache, Holz, Wasser. Wer übrig ist, hilft den Bauern. Das Mehl kaufst du bei Madame Faure gegen eine Quittung, zahlbar vom freien Frankreich, unterschrieben mit „Der Uhrmacher“. Luc darf zur Hochzeit seiner Schwester und kommt am Montag wieder. Am 17. Mai warnt euch ein Junge aus dem Dorf. Als die Italiener auf der Wiese stehen, ist die Hütte leer und das Heft mit den Namen verbrannt. Den kranken Paul tragt ihr auf der Hüttentür durch den Wald.' },
    { g: .9, aus: 'oben', w: 'camp_oben, camp_raub, camp_kranker', zahl: { maenner: 30 }, t: 'Sechs Monate lang teilst du Gruppen ein: Wache, Holz, Wasser. Im April ist das Mehl aus, und ihr überfallt den Tabakladen in Saint-Martin. Es dauert vier Minuten. Am 17. Mai hört die Wache die Lastwagen zu spät. Ihr nehmt das Heft mit den Namen mit, das Mehl und die Gewehre. Paul hat Lungenentzündung und liegt noch auf dem Stroh. Mathieu will umkehren, und ihr haltet ihn zu dritt fest.' },
    { g: .8, aus: 'zerstreut', w: 'camp_zerstreut, camp_raub, camp_liste', zahl: { maenner: 24 }, t: 'Es ist nie genug, und was ihr braucht, holt ihr euch im Tal, zuletzt mit dem Gewehr aus einem Tabakladen. Unten weiß bald jeder von euch. Am 17. Mai kommen die Italiener. Ihr tragt Paul hinaus, auf der Hüttentür, und das Mehl. Das Heft mit den Namen bleibt im Stroh liegen. Vier Tage später klopfen sie unten an Türen, eine nach der anderen. Ihr löst das Lager auf.' },
    { g: .6, aus: 'zerstreut', w: 'camp_zerstreut, camp_quittung, camp_kranker', zahl: { maenner: 18 }, t: 'Du kaufst Mehl gegen Quittung, zahlbar vom freien Frankreich, unterschrieben mit „Der Uhrmacher“, und es reicht trotzdem nicht. Am 17. Mai kommen die Italiener. Paul hat Lungenentzündung, und ihr lauft ohne ihn in den Wald, ohne Mehl und ohne Decken. Im Juni geht ihr auseinander, immer zu zweit, wie Wasser im Kalk.' } ] },
},
fakten: {
  camp_oben: 'Du hast im Vercors ein Lager über das erste halbe Jahr gebracht.', camp_zerstreut: 'Dein Lager im Vercors musste sich im Sommer 1943 auflösen.', camp_quittung: 'Du hast im Vercors Mehl gegen Quittung gekauft, zahlbar vom freien Frankreich.', camp_raub: 'Du hast im Vercors einen Tabakladen überfallen lassen, um Mehl zu bekommen.', camp_liste: 'In der Hütte im Vercors blieb das Heft mit den Namen liegen.', camp_kranker: 'Ihr habt den kranken Paul in der Hütte zurückgelassen.', camp_luc: 'Du hast Luc zur Hochzeit seiner Schwester gehen lassen, und er kam wieder.',
  saetze_weiter: 'Du hast in Buchenwald drei Sätze aus London weitergegeben, am Tag, an dem der Lautsprecher log.', saetze_verstummt: 'Du hast in Buchenwald London gehört, und fast keiner hat es von dir erfahren.', saetze_verraten: 'In Buchenwald hat dein Satz den Falschen erreicht, und Jupp Hellwig wurde geholt.', saetze_opitz: 'Du hast Opitz am Abend der Sondermeldung gesagt, dass es Gefangene aus Stalingrad gibt.', saetze_still: 'Du hast Opitz nicht gesagt, dass es Gefangene aus Stalingrad gibt.', saetze_jascha: 'Du hast einem Jungen von der Wolga gesagt, dass der Kampf um Stalingrad zu Ende ist.',
  gedeck_leise: 'Eine Nacht lang hast du 1942 Frau Perl, Manfred und Lilo versteckt, und niemand hat sie gefunden.', gedeck_fort: 'Eine Nacht lang hast du 1942 Frau Perl, Manfred und Lilo versteckt und sie noch im Dunkeln über den Hof hinausgebracht.', gedeck_perl: 'In deiner Wohnung ist Frau Perl aus ihrem Versteck gekommen, damit man Manfred und Lilo nicht findet.', gedeck_geuebt: 'Du hast mit Lilo geübt, wie man in zwölf Sekunden in einer Küchenbank verschwindet.', gedeck_bank: 'Lilo hat in deiner Küchenbank gelegen und bis zwanzig gezählt, immer wieder.',
  karam_platte: 'Was General von Brühn beim Billard über Dünaburg erzählt hat, liegt in London auf einer Schallplatte.', karam_teil: 'Von dem, was General von Brühn über Dünaburg erzählt hat, liegt in London die Hälfte auf einer Schallplatte.', karam_leer: 'General von Brühn hat dir von Dünaburg erzählt, und auf der Platte in London hört man fast nur Billardkugeln.', karam_name: 'Du hast den General gefragt, wer die Erschießungen befohlen hat, und er hat einen Namen genannt.', karam_verdacht: 'Oberst Rahn ist aufgefallen, dass der Ball des Generals immer unter derselben Lampe lag.', karam_selbst: 'In Trent Park hast du laut gesagt, was du gesehen hast, in Richtung der Lampe.', karam_geflogen: 'In Trent Park hast du gesagt, du seist nur geflogen.', karam_gewarnt: 'In Trent Park hast du dem General das Mikrofon in der Lampe gezeigt.',
  minna_weiter: 'In Bowmanville hat Paul Kortmann die Minna zu Ende gespielt, nachdem er auf der Bühne vom Tod seiner Eltern gelesen hatte.', minna_vorhang: 'In Bowmanville hast du mitten im dritten Akt den Vorhang zugezogen.', minna_glatt: 'Als Souffleur in Bowmanville hast du fast kein falsches Wort geflüstert.', minna_fluestern: 'Du hast Paul Kortmann den richtigen Text zugeflüstert, als er seinen Brief vorlas.', minna_ausreden: 'Du hast Paul Kortmann seinen Brief zu Ende lesen lassen, vor hundertachtzig Mann.', minna_hand: 'Du hast Franziska ein Zeichen gegeben, und sie hat Kortmanns Hand genommen.', minna_dunkel: 'Du hast das Licht heruntergedreht, als Paul Kortmann seinen Brief las.',
  laut_rueber: 'Im Juni 1943 sind deutsche Soldaten durch einen Fluss zu den Russen gegangen, weil du es ihnen gesagt hast.', laut_stumm: 'Im Juni 1943 hast du über Lautsprecher zu den Deutschen gesprochen, und fast keiner kam.', laut_versprochen: 'Du hast deutschen Soldaten über Lautsprecher versprochen, sie kämen nach dem Krieg sofort nach Hause.', laut_leben: 'Du hast deutschen Soldaten über Lautsprecher versprochen, sie blieben am Leben.', laut_ehrlich: 'Du hast deutschen Soldaten über Lautsprecher gesagt, dass du ihnen nichts versprechen kannst.', laut_name: 'Du hast an der Front über Lautsprecher deinen vollen Namen gesagt.', laut_deckname: 'An der Front hast du dich nur „ein deutscher Flieger“ genannt.', laut_dorf: 'Du hast über Lautsprecher gesagt, was die Deutschen in den Dörfern getan haben.', laut_papiere: 'Du hast den Männern drüben geraten, den Helm an den Draht zu hängen, damit sie als vermisst gelten.', laut_getroffen: 'Deutsche Granaten haben deinen Lautsprecherwagen getroffen.', laut_weiss: 'Ein Sanitäter hat dir gesagt, wie viele Gefangene aus Stalingrad im Mai 1943 noch lebten.', laut_antwort: 'Du hast dem Jüngsten, der herüberkam, gesagt, was ihn erwartet.', laut_ausweich: 'Du hast dem Jüngsten, der herüberkam, nicht gesagt, was du wusstest.',
  waage_gerecht: 'In Jelabuga hast du das Brot für acht Mann geteilt, und keiner hat sich beschwert.', waage_streit: 'In Jelabuga hast du das Brot einmal schief geteilt. Sie haben noch im März davon gesprochen.', waage_kolb: 'Fähnrich Kolb hat den Winter in Jelabuga überlebt, weil jeder ihm etwas von seinem Brot gab.', waage_kolbtot: 'Fähnrich Kolb ist im Februar 1942 in Jelabuga gestorben, neunzehn Jahre alt.', waage_laut: 'Du hast vor allen gesagt, dass Hauptmann Riedl das Brot gestohlen hat.', waage_leise: 'Hauptmann Riedl hat in Jelabuga Brot gestohlen. Du hast es nur ihm gesagt.', waage_still: 'Du weißt, wer in Jelabuga das Brot gestohlen hat, und hast es niemandem gesagt.', waage_anna: 'Eine Dolmetscherin hat dir gezeigt, wie viel Brot ihre Mutter in Leningrad bekam.',
  tonnen_wahr: 'Du hast dem Stab gemeldet, was wirklich in Stalingrad ankam.', tonnen_schoen: 'Du hast dem Stab gemeldet, was geladen wurde. Was ankam, war weniger.', tonnen_dorf: 'Im Dezember 1942 hast du dem Dorf Kowylnaja elf Tonnen Mehl genommen und dafür unterschrieben.', tonnen_keindorf: 'Du hast dem Dorf Kowylnaja sein Mehl gelassen.', tonnen_brot: 'Mitte Dezember 1942 bekam im Kessel jeder Mann noch wenigstens hundertfünfzig Gramm Brot am Tag.', tonnen_leer: 'Mitte Dezember 1942 bekam im Kessel jeder Mann weniger als achtzig Gramm Brot am Tag.', tonnen_bruch: 'In vier Wochen kamen von deinem Platz über dreißig Maschinen nicht zurück.',
  kalt_laeuft: 'Im Dezember 1941 sprang deine Maschine bei sechsundvierzig Grad Kälte an, mit Benzin im Öl.', kalt_steht: 'Im Dezember 1941 blieb deine Maschine bei sechsundvierzig Grad Kälte stehen.', kalt_brot: 'Du hast einem Gefangenen aus dem Schneekommando dein Brot gegeben.', kalt_name: 'Der Gefangene, der dir gezeigt hat, wie man einen Motor bei vierzig Grad Kälte anlässt, hieß Timofej Sorokin.', kalt_nichts: 'Ein Gefangener hat dir geholfen und dabei auf dein Brot gesehen. Du hast es gemerkt.', kalt_posten: 'Der Posten hat gesehen, wie du einem Gefangenen Brot geben wolltest.', kalt_deckel: 'Den Deckel deiner Werkzeugkiste hast du aufgehoben. Darin ist eine Tabelle eingeritzt.', kalt_gefangener: 'Du hast dem Hauptmann gesagt, dass das Verfahren von einem Gefangenen kam.', kalt_handbuch: 'Du hast dem Hauptmann gesagt, das Verfahren stehe im Handbuch.',
  campo_ruhig: 'Auf dem Gran Sasso bist du neben dem General Soleti hinaufgegangen, so langsam, dass keiner den Finger krumm gemacht hat.', campo_geladen: 'Auf dem Gran Sasso hat ein junger Carabiniere vor dir durchgeladen. Geschossen hat er nicht.', campo_pistole: 'Du hast den General Soleti mit der Pistole vor dir hergehen lassen.', campo_worte: 'Der General Soleti hat dir zwei Wörter Italienisch beigebracht: Non sparate, nicht schießen.',
  campo_patrone: 'Du hast vor dem Hotel auf dem Gran Sasso eine Patrone eingesteckt, die einem Carabiniere aus dem Gewehr gefallen war.', campo_zurueck: 'Du hast dem jungen Carabiniere seine Patrone zurückgegeben, ohne das Gewehr dazu.', campo_foto: 'Du stehst auf dem Bild vor dem Hotel, zweite Reihe, halb verdeckt.', campo_traeger: 'Auf dem Gran Sasso hast du mit zwei Carabinieri einen Verletzten auf einer Hoteltür zur Seilbahn getragen.',
  geige_zwoelf: 'Bei Welikije Luki gingen am 18. Februar 1942 zwölf Menschen an deinem roten Faden über eine verminte Straße, und alle kamen an.', geige_elf: 'Bei Welikije Luki gingen am 18. Februar 1942 zwölf Menschen an deinem roten Faden über eine verminte Straße, und elf kamen an.', geige_weniger: 'Bei Welikije Luki gingen am 18. Februar 1942 zwölf Menschen an deinem roten Faden über eine verminte Straße, und mehrere kamen nicht an.',
  geige_frei: 'Du hast sie in den Wald geschickt, zu ihren eigenen Leuten.', geige_weiter: 'Du hast sie weitergehen lassen, vor der Kompanie her, wie es befohlen war.', geige_zurueck: 'Du hast sie ins Dorf zurückgeführt.', geige_gemeldet: 'Auf der Panzermine in der Straße nach Norden steckte dein Fähnchen.', geige_gross: 'Du hast die Panzermine gehört und nichts gesagt. Um halb acht fuhr der erste Lastwagen.', geige_holz: 'Du hast eine Mine aus dem Schnee genommen. Das Brettchen vom Deckel hat Kreidler eingesteckt.',
  geige_ehrlich: 'Du hast der Lehrerin gesagt, dass du nicht weißt, ob es reicht.', geige_zehen: 'Am 18. Februar 1942 hast du bei Welikije Luki drei Zehen verloren.', geige_stimme: 'In deiner Brusttasche lag seit Februar 1942 der Stimmstock einer Geige.',
  mond_name: 'Du hast einem Mädchen aus Mannheim deinen richtigen Namen in die Hand geschrieben.', mond_kind: 'In der Lysander ist ein Kind geflogen, und zwei Koffer sind dageblieben.', mond_koffer: 'Zwei Koffer sind nach England geflogen, und das Kind ist dageblieben.', mond_julien: 'Der Funker Julien hat seinen Platz im Flugzeug dem Mädchen überlassen, und du hast ihn beim Wort genommen.', mond_falsch: 'Du hast das Zeichen dem falschen Flugzeug gegeben.', mond_kuh: 'Als die Gendarmen kamen, hattest du eine Kuh am Strick.', mond_spuren: 'Die Radspuren im Stoppelfeld haben fünf Kühe ausgetreten.', mond_spurda: 'Im Stoppelfeld sind Radspuren geblieben, und der Hauptmann aus Bourg hat sie fotografiert.', mond_ab: 'Von deinem Feld bei Lyon ist ein englisches Flugzeug gestartet.', mond_leer: 'Das Flugzeug aus England ist umgekehrt, ohne zu landen.',
  rosen_schluessel: 'An der Tür der Rosenstraße hast du nach dem Wohnungsschlüssel gefragt. Er kam mit einem roten Faden aus Doras Mantel zurück.', rosen_karte: 'Dora hat dir aus der Rosenstraße auf die Kartoffelkarte geschrieben: „Stehen geht.“', rosen_da: 'Du hast erfahren, dass Dora in der Rosenstraße 2 war.', rosen_alte: 'In der Bombennacht vom 1. März 1943 hast du in der Rosenstraße einer alten Frau aufgeholfen, die auf dem Pflaster betete.', rosen_sand: 'Du hast den Brandstab vor der verschlossenen Tür der Rosenstraße mit Sand gelöscht.', rosen_fenster: 'Während draußen Bomben fielen, hast du mit Dora durch ein vergittertes Fenster gesprochen.', rosen_aufbrechen: 'Du wolltest die Tür in der Rosenstraße aufbrechen. Dora hat Nein gesagt.', rosen_gehoert: 'Dora hat euch drinnen gehört. Sie haben gezählt, wie viele ihr wart.', rosen_hand: 'Du hast durch das Gitter Doras Hand gehalten, bis der Angriff vorbei war.', rosen_geholt: 'Du hast die Frauen aus den Seitenstraßen zurück vor das Haus geholt.',
  rosen_leer: 'Als mit Schüssen gedroht wurde, hat sich die Rosenstraße geleert. Am Nachmittag standen alle wieder da.', rosen_mit: 'Du bist in der Rosenstraße festgenommen worden, für eine Nacht.', rosen_gesagt: 'Du hast Frau Kutzner gesagt, dass man ihren Mann fortgebracht hat.', rosen_verschwiegen: 'Du hast Frau Kutzner nicht gesagt, dass man ihren Mann fortgebracht hat.',
  lene_zettel43: 'Lene hat der Gestapo beim Essen von den Lippen gelesen: Am 27. Februar 1943 holen sie alle.', tueren_marcus: 'In der Nacht vor der Fabrikaktion hast du Edith Marcus und ihren Sohn Peter zu einem Versteck gebracht.', tueren_baer: 'In der Nacht vor der Fabrikaktion hast du die drei Baers unter einer Kegelbahn versteckt.', tueren_wolff: 'In der Nacht vor der Fabrikaktion hast du das Ehepaar Wolff zu einem Versteck gebracht.', tueren_levy: 'In der Nacht vor der Fabrikaktion hast du Kurt Levy zu einem Versteck gebracht.', tueren_levyallein: 'Kurt Levy ist in der Nacht vor der Fabrikaktion allein losgegangen, weil du ihn gewarnt hast.',
  tueren_baruch: 'Die Schwestern Hanna und Ilse Baruch sind am Morgen der Fabrikaktion mit der ersten Bahn entkommen.', tueren_tor: 'Du hast zwei Schwestern versprochen, um sechs am Tor von Osram auf ihre Mutter zu warten.', tueren_brief: 'Der Justizrat Löwenherz hat dir einen Brief an seine Tochter in Haifa gegeben.', tueren_simon: 'Du hast Dr. Frieda Simon gewarnt. Sie ist trotzdem zum Dienst gegangen, ins Jüdische Krankenhaus.', tueren_karte: 'Das Ehepaar Wolff ist geblieben, falls noch eine Karte kommt.', tueren_versprochen: 'Du hast den Baers versprochen, dass sie zusammenbleiben.',
  tueren_strasse: 'Am 27. Februar 1943 um sechs hat jemand gesagt, er kenne dich nicht, und dich damit gerettet.', tueren_zuhause: 'In der Nacht vor der Fabrikaktion hast du die Letzten mit zu dir genommen.', tueren_britz: 'Du bist in der Nacht vor der Fabrikaktion mit einer Frau und ihrem Kind zu Fuß bis Britz gegangen.', tueren_keinplatz: 'In der Nacht vor der Fabrikaktion hast du jemandem gesagt, dass du keinen Platz mehr weißt.', tueren_schupo: 'Der Wachtmeister Grabowski hat dich in der Nacht vor der Fabrikaktion gesehen und weggesehen.', tueren_verloren: 'In der Nacht vor der Fabrikaktion ist jemand gefasst worden, der dir nachgegangen ist.', tueren_gefasst: 'In der Nacht vor der Fabrikaktion hat dich ein Luftschutzwart erwischt. In der Akte steht: Kohlenklau.', tueren_mutter: 'Am Morgen der Fabrikaktion hast du einer Frau auf dem Lastwagen gesagt, dass ihre Töchter fort sind.',
  behaelter_hand: 'Vor Cholm hast du mit einem Rotarmisten einen Abwurfbehälter umgedreht, den keiner von euch allein heben konnte.', behaelter_pistole: 'Vor Cholm hast du einen jungen Rotarmisten mit der Pistole für dich arbeiten lassen.', behaelter_fort: 'Vor Cholm lag ein Behälter zwischen dir und einem Rotarmisten. Du bist zurückgekrochen.', behaelter_leer: 'Du bist in Cholm mit leerem Schlitten zurückgekommen.', behaelter_verband: 'Vor Cholm hast du das Verbandzeug genommen, und der Russe das Brot.', behaelter_haelfte: 'Vor Cholm habt ihr zu zweit alles in zwei Hälften geteilt.',
  behaelter_vergraben: 'Vor Cholm liegen sechshundert Schuss im Boden, die ein Rotarmist und du zusammen vergraben habt.', behaelter_munition: 'Vor Cholm hat jeder von euch einen Kasten Munition mitgenommen.', behaelter_handschuh: 'Du hast dem Jungen vor Cholm Handschuhe hingeworfen.', behaelter_alles: 'Du hast dem Jungen vor Cholm nichts gelassen.', behaelter_gesagt: 'Du hast in Cholm erzählt, wer dir beim Heben geholfen hat.', behaelter_verschwiegen: 'In Cholm steht in den Akten, der halbe Behälter sei beim Aufschlag zerstört worden.',
  sechzig_klavier: 'In Stalingrad hast du ein Klavier verheizt, das einer Klavierlehrerin gehörte.', sechzig_holz_genommen: 'In Stalingrad hast du einer Familie das letzte Holz genommen.', sechzig_anton: 'In Stalingrad hast du einem Jungen ohne Schuhe Brot gegeben.', sechzig_frau: 'In Stalingrad hast du einer russischen Familie Brot gelassen.', sechzig_geheizt: 'In Stalingrad hast du einer russischen Familie den Ofen geheizt.', sechzig_zwei: 'In deinem Keller in Stalingrad sind in einer Nacht zwei Mann erfroren, während du Brot geholt hast.', sechzig_leer: 'Du bist in Stalingrad ohne Brot zurückgekommen.',
  sechzig_wahrheit: 'Du hast Anton Huber gesagt, dass kaum noch ein Flugzeug landet.', sechzig_wahr: 'Du hast der Frau gesagt, dass ihr Klavier verbrannt ist.', sechzig_luege: 'Du hast der Frau gesagt, ihr Klavier stehe noch. Es war verbrannt.', sechzig_gehoert: 'Praskowja Andrejewna hat in Stalingrad durch die Mauern gehört, wie jemand auf ihrem Klavier Schumann spielt.', sechzig_ehrlich: 'Die Frau hat dir gesagt, welches Brett man aus einem Klavier nehmen kann, ohne dass es verstummt.',
  sechzig_zehn: 'Du hast in Stalingrad drei Portionen Brot erlogen.', sechzig_unterschrift: 'Ein Zahlmeister wollte in Stalingrad nicht unterschreiben, dass zwölf Mann nichts mehr bekommen.', sechzig_abgabe: 'Zwei Portionen Brot sind in Stalingrad an einer Feuertonne liegen geblieben.', sechzig_brief: 'Ein Feldgendarm hat dir in Stalingrad einen Brief an seine Frau mitgegeben.', sechzig_liste: 'In deinem Keller in Stalingrad haben die gegessen, die auf der Liste standen.', sechzig_gleich: 'In deinem Keller in Stalingrad ist das Brot in gleiche Teile geschnitten worden, mit einer Klaviersaite.', sechzig_kranke: 'In deinem Keller in Stalingrad haben zuerst die mit Fieber gegessen.', zehen: 'Dir fehlen seit Stalingrad zwei Zehen.',
  wrede_liste: 'Du hast mit Zahlmeister Wrede aufgeschrieben, was wirklich in Stalingrad ankam.', letzter_liste: 'Du hast die Liste des Feldwebels aus Gumrak behalten: zweihundertvier Namen, vorn die Häkchen.', dahl_urlaub: 'Du hast deinem Funker Dahl vier Tage Fieber bescheinigt, damit er nach Barmen konnte.', messer_frage: 'Du hast den General gefragt, wer die Me 262 baut.',
  pjotr_ofen: 'Pjotr stand in der Geräteliste: Ofen, einer, mit Zubehör.', zielkarte: 'Du hast eine englische Zielkarte von Berlin eingesteckt.',
  juni_zug: 'Am 22. Juni 1941 um drei Uhr fuhr unter dir noch ein Zug mit russischem Getreide nach Deutschland.', juni_boden: 'Du hast am 22. Juni 1941 einen Flieger im Hemd erschossen, bevor er vom Boden wegkam.', juni_schuss: 'Dein erster Gegner im Osten trug ein Hemd und hatte keine Patronen.', juni_ramm: 'Ein Flieger im Hemd hat dich am 22. Juni 1941 mit seinem Propeller gerammt.', juni_bremer: 'Bremer ist am 22. Juni 1941 über Russland abgesprungen, neben dem Mann, der ihn gerammt hat.', juni_fort: 'Du hast am 22. Juni 1941 einen Flieger im Hemd nach Osten entkommen lassen.', juni_leer: 'In deiner Abschussmeldung vom 22. Juni 1941 steht: „Gegner unbewaffnet“.', bremer_wiese: 'Du hast Bremer gesagt, was mit den Gefangenen auf der Wiese geschieht.',
  lenin_keller: 'Du warst im Herbst 1941 als Gefangener im eingeschlossenen Leningrad, in einem Keller unter einem Gericht.',
  lenin_lager: 'Deine Brandbomben lagen am 8. September 1941 in den Lebensmittellagern von Leningrad.', lenin_bahn: 'Du hast am 8. September 1941 neben das Lager gezielt, auf leere Güterwagen.', lenin_wasser: 'Du hast am 8. September 1941 tausend Brandbomben in die Newa geworfen.', lenin_stadt: 'Deine Brandbomben sind in Leningrad auf Wohnhäuser gefallen.', lenin_acker: 'Deine Brandbomben sind vor Leningrad auf einem Kohlfeld ausgebrannt.', lenin_heim: 'Über Leningrad hast du nicht geworfen. Das Schloss habe geklemmt, stand im Bordbuch.', lenin_geruch: 'Du bist durch den Rauch von brennendem Zucker geflogen.', lenin_bild: 'Du hast das Zielbild der brennenden Lager gemacht.', lenin_ohnebild: 'Vom Brand der Lager in Leningrad gibt es kein Bild von dir.', ohm_rechnung: 'Doktor Ohms Rechnung, wann Leningrad verhungert, liegt bei deinen Papieren.',
  kiew_reihe: 'Du hast am 29. September 1941 die Reihe gesehen, die aus Kiew hinausging.', kiew_wink: 'Du hast einem Kind zugewinkt, das in dieser Reihe ging.', kiew_gehoert: 'Du hast den Motor abgestellt und gehört, was in der Schlucht geschah.', kiew_schlucht: 'Du bist über Babyn Jar geflogen und hast hinuntergesehen.', kiew_sued: 'Du bist am 29. September 1941 den Bogen nach Süden geflogen, wie es im Befehl stand.',
  demj_da: 'Du bist am 1. März 1942 in Demjansk gelandet, mit zwei Tonnen Hafer.', demj_allein: 'Vor Demjansk hast du den Pulk verloren.', demj_zwanzig: 'In Demjansk hast du zwanzig Verwundete mitgenommen und acht stehen lassen.', demj_alle: 'In Demjansk hast du achtundzwanzig Verwundete mitgenommen, wo zwanzig erlaubt waren.', demj_ja: '„Es geht“, hast du zu Major Lettau gesagt.', demj_nein: '„Gerade noch“, hast du zu Major Lettau gesagt. Er konnte es nicht schreiben.', demj_still: 'Major Lettau hat dich gefragt, und du hast geschwiegen. Er schrieb: „Zuversichtlich“.', demj_eis: 'Du hast über einem See bei Staraja Russa Decken für Thoms abgeworfen.',
  pit_benzin: 'Du hast in Pitomnik dein eigenes Benzin abgegeben, damit ein Wagen Brot fahren konnte.', pit_wenig: 'In Pitomnik hast du dein Benzin behalten.', pit_voll: 'Du bist überladen aus Pitomnik gestartet, mit mehr als vierundzwanzig Mann.', pit_leer: 'Du bist fast leer aus Pitomnik gestartet.', pit_trage: 'In Pitomnik hast du einen Mann auf der Trage mitgenommen, gegen den Befehl.', pit_geher: 'In Pitomnik hast du nur mitgenommen, wer gehen konnte.', pit_trocken: 'Auf dem Rückweg aus Pitomnik blieben alle drei Motoren stehen.',
  taz_mech: 'Bommel ist in Tazinskaja noch auf deine Maschine gesprungen.', taz_zwei: 'Du hast zwei Nachrichtenhelferinnen aus Tazinskaja ausgeflogen.', taz_pjotr: 'Du hast in Tazinskaja auf Pjotr gewartet, den Gefangenen, der eure Motoren heizte.', taz_ohnepj: 'Pjotr stand am Rand der Bahn von Tazinskaja und nahm die Mütze ab.', taz_leer: 'Du bist aus Tazinskaja geflohen, mit achtzehn leeren Sitzen.',
  letzter_acht: 'In Gumrak hast du acht Namen von der Liste mitgenommen.', letzter_vierzehn: 'In Gumrak hast du vierzehn Mann mitgenommen, sechs zu viel.', letzter_leer: 'In Gumrak bist du mit vier Mann gestartet.', letzter_haenger: 'Du hast einen Mann vom Leitwerk hereingeholt, über dem Kessel, bei dreißig Grad Kälte.', letzter_los: 'Über dem Kessel ist ein Mann von deinem Leitwerk gefallen.',
  gelb_gut: 'Du hast Marseille durch den Rauch geführt, bis über die weiße Moschee.', gelb_andere: 'Andere haben Marseille nach Hause geführt, du flogst daneben.', gelb_stumm: 'Als Marseille nichts mehr sah, hast du kein Wort herausgebracht.', gelb_kreis: 'Du hast über Marseille gekreist, bis ein Wagen kam.', gelb_heim: 'Du bist nach Hause geflogen, als Marseille gefallen war.',
  palm_schert: 'Du bist am Palmsonntag 1943 aus dem Verband ausgeschert, gegen den Befehl.', palm_strand: 'Du hast am Kap Bon neunzehn Mann an den Strand gesetzt.', palm_durch: 'Du bist am Palmsonntag 1943 durchgekommen, bis Sizilien.', palm_nass: 'Du bist am Palmsonntag 1943 ins Mittelmeer gestürzt.',
  sasso_nah: 'Du bist zwanzig Schritte vor der Hoteltür auf dem Gran Sasso gelandet.', sasso_weit: 'Du bist hinter dem Hotel auf dem Gran Sasso gelandet, zwischen zwei Felsen.', sasso_tal: 'Am 12. September 1943 bist du im Tal gelandet, wie es erlaubt war.', sasso_frueh: 'Du hast das Seil zum Gran Sasso zu früh gelöst.', sasso_riss: 'Auf dem Weg zum Gran Sasso ist dein Seil gerissen.',
  koeln_ab: 'In der Nacht der tausend Bomber hast du einen abgeschossen.', koeln_raum: 'Du hast in deinem Raum gekreist, während Köln brannte.', koeln_hin: 'Du hast deinen Raum verlassen und bist nach Köln geflogen.', koeln_lahm: 'Du hast auf dem Rückweg von Köln einen abgeschossen, der nicht mehr schoss.', koeln_lahmfrei: 'Du hast auf dem Rückweg von Köln einen ziehen lassen, der sich nicht mehr wehren konnte.',
  roehr_ab: 'Dahl hat dich in der Nacht von Barmen an einen Bomber herangeführt.', roehr_drueber: 'Du bist mit Dahl über Barmen geflogen, damit er seine Straße suchen konnte.', roehr_weiter: 'Dahl hat dir weiter die Zahlen angesagt, während unter ihm sein Haus brannte.',
  nina_bruecke: 'Nina hat im Oktober 1942 am Terek eine Brücke getroffen.', nina_bahnhof: 'Nina hat im Oktober 1942 am Terek einen Bahnhof getroffen.', nina_behalten: 'Nina ist mit ihren Bomben zurückgeflogen und hat sie in den Terek geworfen.', nina_lockt: 'Nina ist im Licht der Scheinwerfer geblieben, bis Sonja geworfen hatte.', nina_weg: 'Nina ist zu früh weggeflogen. Sonja und Ira sind nicht zurückgekommen.',
  taxi_heim: 'Du bist mit vier Leuten heimgeflogen, und eine hat gefehlt.', taxi_suche: 'Du bist in der Dämmerung über die Heide geflogen, um Halina zu suchen.', taxi_gemeldet: 'Du hast Halina auf der Heide gefunden und die Stelle gemeldet.', taxi_halina: 'Du bist neben Halina auf der Heide gelandet und hast sie mitgenommen.', taxi_nichts: 'Du hast Halina gesucht und nicht gefunden.',
  karte_rueck: 'Du hast 1943 in einem englischen Bomber deine eigene Straße auf einer Zielkarte gesehen.', karte_ein: 'Du hast 1943 eine englische Zielkarte von Berlin eingesteckt.', karte_schrift: 'Du hast auf eine englische Zielkarte geschrieben, wo Lene wohnt und dass sie die Sirene nicht hört.',
  kupp_fertig: 'Du hast mit der He 177 zehn Minuten Volllast geflogen.', kupp_heiss: 'Die He 177 hat gebrannt, bevor die zehn Minuten um waren.', kupp_hahn: 'Du hast in der brennenden He 177 den Hahn zugedreht.', kupp_blas: 'Du hast versucht, das Feuer der He 177 auszublasen.', kupp_raus: 'Du hast die Besatzung der He 177 springen lassen und bist allein geblieben.', kupp_bleib: 'Tegeler und Pretz sind in der brennenden He 177 bei dir geblieben.', kupp_sprung: 'Du bist über der Müritz aus der brennenden He 177 gesprungen.', he177_unterschrift: 'Du hast für die He 177 unterschrieben: „Ohne Beanstandung“.',
  strahl_tritt: 'Du hast im Mai 1943 beim Start auf die Bremse getreten, damit der Schwanz hochkam.', strahl_aus: 'Dir ist in der Luft ein Strahltriebwerk ausgegangen.', strahl_neben: 'Du bist mit einem Strahlflugzeug neben einem unbewaffneten Engländer geflogen, bis er dich fotografiert hat.', strahl_weg: 'Du hast dich vor dem Aufklärer versteckt, wie es im Befehl stand.',
  scheu_rakete: 'Du hast 1943 an der Ostsee ein Licht gesehen, das nicht aufhörte zu steigen.', scheu_radar: 'Über der Ostsee hat euch 1943 ein Funkmessgerät gesehen.', scheu_jaeger: 'Ein Nachtjäger hat dich 1943 gejagt und kam nicht hinter dich, weil du zu langsam warst.', scheu_an: 'Du bist 1943 mit einer Fokker von 1918 in Schweden gelandet.',
  babyn_jar: 'Du hast im September 1941 die Schlucht bei Kiew gesehen.', babyn_jar_gemeldet: 'Du hast von der Schlucht bei Kiew erzählt.', babyn_jar_weg: 'Du bist über Kiew nach Osten abgebogen, um nicht hinunterzusehen.', letzter_platz: 'Du warst im Januar 1943 mit einer der letzten Maschinen in Gumrak bei Stalingrad.',
  stalingrad: 'Du warst in Stalingrad.', rosenstrasse: 'Du hast 1943 in der Rosenstraße gestanden.', gewarnt43: 'Du hast vor der Fabrikaktion gewarnt.', dora_deportiert: 'Dora ist 1943 abgeholt worden.', jonas_deportiert: 'Jonas ist 1943 abgeholt worden.', scheune_geflogen: 'Du hast 1943 mit einem Flugzeug von 1918 Menschen nach Schweden geflogen.',
  nina_verhoer: 'Nina Sorokina hat dich in der Gefangenschaft verhört.', nkfd: 'Du hast im Frühjahr 1943 bei Moskau einen Aufruf gegen Hitler unterschrieben.', gran_sasso: 'Du warst am 12. September 1943 auf dem Gran Sasso.', denunziert: 'Jemand hat dich angezeigt.', maass_warnung: 'Kommissar Maaß hat dich gewarnt.',
  hundert: 'Du hast aufgehört, deine Siege zu zählen.', bericht_he177: 'Du hast geschrieben, dass die He 177 brennt.', koeln: 'Du warst in der Nacht der tausend Bomber über Köln.', kind_gefallen: 'Dein Kind ist gefallen.', ruth_deportiert: 'Ruth und Emil sind abgeholt worden.', kasulke_geholfen: 'Frau Kasulke hat für dich gelogen.',
},
stationen: {
jost: { n: 'Jäger im Osten', auftakt: 'juni41', zeit: '1941-06-22..1942-10', ort: 'Smolensk', bei: 'front2 jagd2 flug soldat osten', tuer: 'Als Jäger an die Ostfront.', ruf: 'Jagdflieger über einem Land, von dem dir keiner sagen kann, wo es aufhört.', dann: 'nerven +1', weiter: 'stal tun njr sugef bao', zuege: 3, t: `
@ flugplatz | me109 62 64 s130 boden steht | flieger l lacht | flieger ml lacht | du r
> In den ersten Wochen zerstört ihr mehr Flugzeuge, als ihr selbst habt, die meisten am Boden. Die Jungen lachen beim Zählen. Wintersachen seien nicht nötig, sagt der Zahlmeister. Bis dahin sei alles vorbei.`, weg: `
@ zelt schnee | offizier l muede | du mr pelzmuetze | flieger r muede
> Im ersten Winter habt ihr das Öl mit dem Messer geschnitten. Im Oktober 1942 zählt keiner mehr mit. Für jede Maschine, die ihr abschießt, stehen zwei neue auf dem Gras. Die Jungen, die im Sommer 1941 beim Zählen gelacht haben, liegen an drei Stellen zwischen Smolensk und Rschew.
offizier: Wir geben Leute ab. Der Nachschub für Stalingrad braucht Piloten, die im Schnee landen können. Und Rommel sitzt in Afrika ohne Benzin. Da fliegt man wenigstens über Wasser.
{wenn frei.njr}offizier: Oder die Nachtjagd zu Hause. Dort sind es auch jede Nacht mehr, aber man stirbt auf Deutsch.
?? Wo fehlst du am meisten?` },
kost: { n: 'Kampfflieger im Osten', auftakt: 'juni22', zeit: '1941-06-22..1942-10', ort: 'Orscha', bei: 'front2 bomben2 flug soldat osten', tuer: 'Mit den Bombern an die Ostfront.', ruf: 'Bahnhöfe, Brücken, Dörfer. Das Land hört nicht auf, und auf der Karte ist nichts eingezeichnet.', dann: 'nerven +1', weiter: 'stal tun njr kess sugef bao', t: `
@ luft | he111 34 28 s110 g-24 | he111 66 52 s180 g-24
> Das Land hört nicht auf. Auf der Karte ist zwischen zwei Städten nichts eingezeichnet, und in dem Nichts wohnen Leute. Du siehst ihre Dächer.`, weg: `
@ zelt schnee | oberst l +buch | du mr pelzmuetze | flieger r muede
> Im Oktober 1942 stehen deutsche Truppen an der Wolga. Deine Besatzung ist die dritte, und deinen Beobachter fragst du nicht mehr nach seinem Vornamen. Man merkt ihn sich sonst.
oberst: Stalingrad, meine Herren! Noch vor Weihnachten. Wir brauchen Transportflieger für den Nachschub. Und in der Stadt selbst fehlen Offiziere, die den Flugzeugen vom Boden aus sagen, wo die Front ist. Drei Wochen, höchstens.
{wenn frei.tun}> Ein Teil des Geschwaders verlegt ans Mittelmeer. Bei El Alamein greifen die Engländer an, und Rommel hat kein Benzin mehr.
{wenn frei.njr}> Und ein Platz wäre bei der Nachtjagd am Rhein. Er sagt es nur der Ordnung halber.
?? Wohin gehst du in diesem Winter?` },
demj: { n: 'Demjansk', zeit: '1942-02..1942-10', ort: 'Pleskau', bei: 'front2 transport2 flug soldat osten', tuer: 'Transportflieger im Osten.', ruf: 'Nachschub für die, die zu schnell vorankommen. Benzin hinein, Verwundete hinaus, bei jedem Wetter.', dann: 'mehrmot +1', weiter: 'stal sturm kess vers sugef bao', t: `
@ schnee | ju52 60 40 s150 g-24 | soldat 24 weit helm winkt | soldat 34 weit helm | kiste 46 92 s70
> Hunderttausend Mann in einem Sack aus Schnee, und ihr füttert ihn aus der Luft. So etwas hat noch nie jemand versucht. Der Zahlmeister sagt, er habe Angst, dass es nicht gelingt. Und noch mehr Angst habe er davor, dass es gelingt.`, weg: `
@ flugplatz schnee | ju52 66 64 s160 boden steht | offizier l | du mr pelzmuetze
> Im Oktober 1942 sind die Eingeschlossenen befreit. Die Zeitungen nennen es ein Wunder. Es hat zweihundertfünfundsechzig Transporter gekostet, die liegen jetzt im Wald. Aber es ist gelungen, und seitdem glauben sie in Berlin, dass es überall gelingt.
offizier: Jetzt geht es nach Süden, zur Armee vor Stalingrad. Sie steht am Ende einer einzigen Bahnlinie. Da wird man uns brauchen. Einer von uns muss sogar hinein, an den Boden, als Einweiser.
{wenn frei.sturm}> Es gäbe noch etwas ohne Schnee: eine Einheit mit Lastenseglern, die im Süden auf irgendetwas wartet.
{wenn frei.vers}> Und in deinem Urlaub hat dir in Berlin jemand gesagt, dass jetzt jede Woche Züge fahren, vom Bahnhof Grunewald, und dass keiner zurückkommt. Ein Werk dort würde dich als Einflieger anfordern. Du müsstest nur unterschreiben.
?? Fliegst du nach Süden?` },
afr: { n: 'Afrika', zeit: '1941-06-22..1942-10', ort: 'Derna', bei: 'front2 jagd2 flug soldat', tuer: 'Nach Afrika, zu Rommel.', ruf: 'Sand, Hitze und ein Krieg, den die Zeitungen fair nennen. Der Nachschub kommt über das Meer, wenn er kommt.', dann: 'ruf_presse +1', weiter: 'tun sturm trent', t: `
@ wueste +sand | me109 60 62 s130 boden steht | flieger l froh hemd | du r hemd schirm
> Sand im Tee, Sand im Motor, Sand in den Briefen. Ein Berliner Junge namens Marseille, einundzwanzig, kommt zu spät zum Dienst, hört verbotene Musik und bringt öfter eine kaputte Maschine zurück als einen Abschuss. Der Kommandeur sagt, aus dem wird entweder ein sehr guter Flieger oder gar keiner.`, weg: `
@ wueste abend | offizier l | du mr | flieger r weit
> Im Oktober 1942 greifen die Engländer bei El Alamein an, mit doppelt so vielen Panzern, wie Rommel hat, und für die Hälfte von seinen fehlt das Benzin. Die Jäger stehen am Boden. Man könnte sie noch als Windfang benutzen.
offizier: Wir gehen zurück, tausend Kilometer oder mehr. Wer Transporter fliegen kann, holt Benzin über das Mittelmeer. Jeden Tag, solange noch einer durchkommt.
{wenn frei.sturm}> Ein anderer Befehl passt nicht dazu: In Italien suchen sie Flieger für Lastensegler. Wozu, steht nicht da.
?? Womit fliegst du aus der Wüste?` },
nj42: { n: 'Nachtjagd', zeit: '1941-06-22..1942-10', ort: 'Venlo', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjäger über Holland und dem Rhein.', ruf: 'Du schläfst am Tag und jagst in der Nacht. Es werden jede Woche mehr Bomber.', dann: 'blind +1', weiter: 'njr test43', t: `
@ stube nacht | du 40 nah schlaf hemd barhaupt
> Du schläfst am Tag, hinter schwarzem Papier. Wenn du aufwachst, weißt du manchmal nicht, ob es der erste Krieg ist oder der zweite.`, weg: `
@ buero nacht | offizier l | du mr | funker r weit muede
> Im Mai kamen sie zum ersten Mal zu tausend, nach Köln. Von über tausend habt ihr Nachtjäger in dieser Nacht vier abgeschossen, alle zusammen, und am Morgen brannte Köln. Im Oktober 1942 verlegt man euch dichter an das Ruhrgebiet.
offizier: Dahin kommen sie als Nächstes. Es wird schlimmer als alles bisher. Ich sage es Ihnen lieber gleich.
{wenn frei.test43}offizier: Oder Sie gehen nach Lechfeld. Dort fliegt ein Jäger ohne Propeller. Wenn der rechtzeitig fertig wird, brauchen wir vielleicht keine Nachtjagd mehr.
?? Bleibst du Nachtjäger?` },
rech: { n: 'Rechlin', zeit: '1941-06-22..1942-10', ort: 'Rechlin', bei: 'flug erprobung geheim', tuer: 'Testpilot in Rechlin.', ruf: 'Du erprobst, was die Front bekommen soll, und schreibst auf, was daran nicht stimmt. Gelesen wird es selten.', dann: 'motor +1, wissen +1', weiter: 'test43 vers sturm', t: `
@ buero +schreibtisch | oberst l zeigt | du r +buch
> Sie wollen Bomber, die stürzen können, und Jäger, die Bomber sind. Du schreibst Berichte. Die Berichte werden abgeheftet, sorgfältig, in der Reihenfolge der Beerdigungen.`, weg: `
@ buero +schreibtisch | offizier l +buch | du r | flieger ml weit
> Im Oktober 1942 landet dein letzter Bericht auf dem Stapel zu den anderen. Darin steht, dass der neue Bomber brennt, wenn man ihn scharf ansieht. Jemand hat mit Rotstift „Miesmacher“ an den Rand geschrieben.
{wenn frei.test43}offizier: In Lechfeld haben sie ein Flugzeug ohne Propeller. Dort kann man noch ehrlich sein, weil keiner etwas davon versteht. Gehen Sie hin, bevor jemand den Rand liest.
{wenn frei.sturm}> Eine Einheit im Süden braucht jemanden für Lastensegler. Das ist das Gegenteil von neu.
{wenn frei.vers}> Oder du lässt dich an ein Berliner Werk abgeben. Du warst letzte Woche dort und bist an einem Sammellager vorbeigekommen. Vor der Tür stand ein Möbelwagen, und es stiegen Menschen ein, keine Möbel. Seitdem denkst du an deinen Hängeboden.
?? Wofür willst du noch gut sein?` },
pow42: { n: 'Trent Park und Kanada', zeit: '1941-06-22..1942-10', ort: 'Bowmanville', bei: 'haft england', fall: 'gefangen >= 1 | stn = pow40', dann: 'englisch', weiter: 'trent', t: `
@ meer | schiff 64 70 s170 | englaender l | du mr
{wenn !kam.pow40}> Drei Wochen lang fragt man dich in einem Haus bei London nach Dingen, die man dort schon weiß. Dann bringt euch ein Schiff nach Kanada. Für dich ist der Krieg vorbei.
{wenn kam.pow40}> Neun Tage dauert die Überfahrt nach Kanada, und jeder an Bord hat Angst vor deutschen U-Booten, ihr auch.
> Der See vor dem Lager ist so groß, dass ihr das andere Ufer für Amerika haltet. Ihr legt einen Garten an und eine Theatergruppe.`, weg: `
@ lager schnee +zaun | englaender l +brief | du mr
> Im Oktober 1942 bekommst du als Einziger eine Fahrkarte zurück nach England. Die anderen sehen dich an, als hättest du etwas verkauft. Du weißt selbst nicht, warum.
englaender: Man möchte sich in London mit Ihnen unterhalten. Nur unterhalten. Es ist ein sehr schönes Haus.` },
ata42: { n: 'Air Transport Auxiliary', zeit: '1941-06-22..1942-10', ort: 'Hamble', bei: 'england', tuer: 'Weiter für die Engländer arbeiten.', ruf: 'Die Piloten der ATA bringen neue Flugzeuge vom Werk zur Front. Man fragt dort nicht lange, woher einer kommt.', dann: 'kunst +1', weiter: 'ata43', t: `
@ flugplatz | spitfire 62 62 s150 boden steht | frau l leder haube froh jung | du r
> Frauen bringen hier neue Flugzeuge vom Werk zu den Plätzen, für ein Fünftel weniger Geld als die Männer. In diesem Sommer dürfen sie zum ersten Mal auch an die Spitfire. [kaethe.kennt ? Du schreibst Käthe davon und weißt, dass der Brief nicht ankommt. | ] [held.fliegt ? Du fliegst mit einem Ringbuch auf dem Knie, eine Seite je Flugzeugtyp. | Du sortierst Landkarten und kennst bald jeden Hügel zwischen Hull und Hamble.]`, weg: `
@ messe abend +tisch | englaender l +glas | du mr | frau r leder
> Im Oktober 1942 hängen im Aufenthaltsraum sieben Fotos mit schwarzem Rand. Abgestürzt im Nebel, nicht einer im Kampf. [held = lene ? Am Abend sitzen alle um das Radio, weil Köln vorkommt, und hören auf zu reden, weil du hereinkommst. | Am Abend dreht jemand das Radio lauter, weil Köln vorkommt, und dann wieder leiser, weil du da bist.]
englaender: Es wird jetzt schlimmer für Ihre Leute. Wenn Sie aufhören wollen, versteht das hier jeder.
> Du holst dir noch eine Tasse Tee. Das ist auch eine Antwort.` },
ug42: { n: 'Versteck', zeit: '1941-06-22..1942-10', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: 'In Berlin bleiben, bei denen im Versteck.', ruf: 'Jemand muss Brot holen für Menschen, die sich verstecken müssen. Es werden jeden Monat mehr.', dann: 'ruf_grund +1', weiter: 'vers lag43', erbe: 'vers', einstieg: 1, zuege: 3, t: `
@ strasse | frau 22 weit tasche hinten steht | herr 32 weit tasche hinten steht | frau 42 weit hinten steht | du r nah
> Juden dürfen in Berlin noch eine Stunde am Tag einkaufen, von vier bis fünf, wenn die Regale leer sind. Radio und Telefon hat man ihnen schon weggenommen. [versteckt >= 1 ? Bei euch geht um vier niemand einkaufen. Bei euch hustet nur manchmal eine Wand, hinter der offiziell niemand wohnt. | Du kennst die Uhrzeit, weil du seit dem Winter für andere mit einkaufst, morgens um acht.]`, weg: `
@ bahnhof nacht | herr 20 weit +koffer hinten geht | frau 32 weit +koffer hinten geht | kind 40 weit hinten geht | du r nah
> Seit einem Jahr fahren vom Bahnhof Grunewald Züge, mit Fahrkarten dritter Klasse, einfache Fahrt, vier Pfennig je Kilometer. Kinder zahlen die Hälfte.
@ kueche nacht +tisch | arbeiter l | du mr | kasulke r fern
> Im Oktober 1942 weißt du, wohin sie fahren. Ein Lokführer hat es erzählt, an der Theke, und dann sehr lange auf seine Hände gesehen. Die Leute, die man abholt, werden ermordet, alle, auch die Kinder.
arbeiter: Im Winter wollen sie die Letzten aus den Fabriken holen. Goebbels hat es Hitler versprochen: Berlin ohne Juden. Wer jetzt niemanden versteckt, braucht damit nicht mehr anzufangen.
> Es kostet Brotmarken, Schlaf, vielleicht den Kopf. In deiner Küche tropft der Hahn. [held = lene ? Ihr seht beide hin. | Ihr hört beide zu.]` },
sugef: { n: 'Gefangen im Osten', zeit: '1941-06-22..1942-10', ort: 'Jelabuga', bei: 'haft osten', fall: 'gefangen >= 1', chance: 1, dann: 'nerven +2', weiter: 'bao', t: `
@ zug | rotarmist l +gewehr | landser ml muede barhaupt | du mr muede barhaupt
> [lenin_keller ? Hinter dem See steht ein Güterzug, elf Tage lang euer Zuhause. | Zwei Wochen zu Fuß, dann elf Tage im Güterwagen.] Wenn der Zug hält, klopft ihr an die Wand und zählt, wie viele aus dem nächsten Wagen zurückklopfen.
@ lager schnee | rotarmist r fern | du ml
> Das Lager liegt weit im Osten, an der Kama. Kohlsuppe, Holz, Kohlsuppe. [russisch ? Du verstehst, was die Posten reden. Sie reden von zu Hause, wie ihr. | Du lernst drei Wörter: Brot, schnell, morgen.]`, weg: `
@ lager schnee +tisch | russe l +brief | du mr | soldat r muede
> Im Oktober 1942 sitzt im Lagerbüro ein Mann, der Deutsch spricht wie dein alter Lehrer. Er war Schriftsteller in Berlin, bis 1933 seine Bücher brannten.
russe: In einem Lager bei Moskau sammeln sich Offiziere, die etwas sagen wollen. Gegen Hitler. Man muss dort nichts unterschreiben. Nur zuhören.
> Neben dir sagt einer sehr leise „Verräter“. Er meint nicht den Schriftsteller.` },
res42: { n: 'Résistance', zeit: '1941-06-22..1942-10', ort: 'Lyon', bei: 'frankreich geheim', tuer: 'In Frankreich weitermachen.', ruf: 'Ein neuer Name, eine neue Stadt. In Lyon suchst du Felder aus, auf denen nachts englische Flugzeuge landen können.', dann: 'ruf_grund +2', weiter: 'res43 lag43', t: `
@ land nacht | cub 60 62 s120 boden steht | fremder l +lampe | du r
> Du heißt jetzt [held.mann ? Henri und bist Elsässer, | Henriette und bist Elsässerin,] das erklärt [held = lene ? alles, auch das Schweigen. | den Akzent.] Bei Vollmond kommen Flugzeuge aus England, die auf einem Stoppelfeld landen und nach drei Minuten wieder fort sind. Du suchst die Felder aus, weil du weißt, was ein Pilot braucht.`, weg: `
@ stube nacht +tisch | frau l | du mr | arbeiter r muede
> Im Oktober 1942 kommen von fünf Kurieren drei nicht mehr zurück. Bald werden die Deutschen auch den Süden besetzen, sagt London, und London irrt sich selten nach dieser Seite.
frau: In der Stadt sind wir in einem Monat tot. Im Vercors sammeln sich Junge, auf einer Hochebene, es führen nur drei Straßen hinauf. Sie haben Gewehre und keine Ahnung.
> Sie legt dir Bergschuhe auf den Tisch. Sie sind zu groß, der Vorbesitzer braucht sie nicht mehr.` },
strf: { n: 'Strafbataillon', zeit: '1941-06-22..1942-10', ort: 'Welikije Luki', bei: 'soldat front2 straf osten erde2', fall: 'akte >= 4', chance: .5, dann: 'strafversetzt #wehrpass, nerven +2', weiter: 'kess lag43 bao', t: `
@ gericht | richter l | du mr barhaupt
> Es sind mehrere Meldungen, die jemand gesammelt hat, eine Bemerkung hier, eine nicht gemeldete Beobachtung dort. Das Kriegsgericht braucht elf Minuten. Das Wort heißt „Wehrkraftzersetzung“, und das Urteil heißt Strafbataillon.
{wenn datum < 1941-11}@ land rauch | unteroffizier l weit | du mr feldgrau feld | landser r weit
{wenn datum >= 1941-11}@ schnee | unteroffizier l weit | du mr feldgrau feld | landser r weit
> Man hat dir das Fliegerabzeichen abgenommen und eine Schaufel gegeben. Ihr räumt Minen. Es gibt für zwölf Mann ein Suchgerät, und die Batterie ist leer.`, weg: `
@ graben schnee nacht | kreidler42 l muede | du mr feldgrau feld
> Im Oktober 1942 seid ihr noch sechzehn. [war.geige ? Kreidler redet nur noch nachts. | Der Unteroffizier heißt Kreidler, hat früher Geigen gebaut und redet nur nachts.] Zwischen euch und den Russen liegen zweihundert Meter und die Minen, die ihr selbst gezählt habt.
kreidler42: Morgen verlegen sie uns, nach Stalingrad. Wer da hinkommt, der bleibt da. Ich kenne die Lücken im Feld. Du auch.
> Mehr sagt er nicht. Ihr seht beide hinüber, wo jemand auf einer Ziehharmonika übt, immer dieselbe Stelle.
?? Was machst du in dieser Nacht?` },
stal: { n: 'Stalingrad, Luftbrücke', zeit: '1942-11-23..1943-02', ort: 'Tazinskaja', orte: [['1942-12-25', 'Salsk'], ['1943-01-17', 'Swerewo']], bei: 'front2 transport2 flug soldat osten', tuer: 'Nachschub nach Stalingrad fliegen.', ruf: 'Die Armee an der Wolga steht am Ende einer einzigen Bahnlinie. Was fehlt, sollen Flugzeuge bringen.', dann: 'stalingrad, nerven +2', weiter: 'rv ost44 norm stab44 bao', zuege: 3, t: `
@ flugplatz schnee | ju52 66 64 s160 boden steht | landser l muede | kiste 34 92 s80 | du r pelzmuetze
> Am 22. November 1942 schließen die Russen den Ring um Stalingrad. Eine Viertelmillion Mann sitzt in der Falle, und die einzige Straße hinein ist jetzt der Himmel.
> Göring hat fünfhundert Tonnen am Tag versprochen. Die Armee sagt, mit dreihundert könne sie leben. Auf dem Platz steht ein Zahlmeister mit klammen Fingern und rechnet laut, wie viele Maschinen dafür jeden Tag landen müssten. Als er fertig ist, streicht er die Rechnung durch und fängt noch einmal an.`, weg: `
@ buero schnee | offizier l muede | du mr +brief | landser r weit
> Am 2. Februar 1943 meldet ein Aufklärer: In Stalingrad keine Kampftätigkeit mehr. Ihr habt vierundzwanzigtausend Verwundete ausgeflogen. Von den fünfhundert Tonnen am Tag sind im Durchschnitt vierundneunzig angekommen. Die Zahl kennt jeder, aber keiner sagt sie laut.
offizier: Was von uns übrig ist, wird aufgeteilt. Der Osten braucht Transporter, das hat sich nicht geändert. Zu Hause brauchen sie Jäger, jeden, der ein Steuer halten kann. In Frankreich warten sie auf die Landung.
{wenn frei.stab44 & egon.lebt}> Und da ist ein Brief von Egon von Rathen, ohne Absender.
{wenn frei.stab44 & egon.lebt}~ Kommen Sie nach Berlin, in meinen Stab. Hier gibt es Leute, die hören sollten, wie so etwas zugeht.
?? Wohin nach Stalingrad?` },
kess: { n: 'Im Kessel', zeit: '1942-11-23..1943-02-02', ort: 'Stalingrad', bei: 'soldat front2 osten erde2', tuer: 'In die Stadt selbst, nach Stalingrad.', ruf: 'Vorn fehlen Leute, die den Flugzeugen vom Boden aus die Front zeigen. Drei Wochen, sagt man euch.', dann: 'stalingrad, nerven +3', weiter: 'bao44 kz44 ost44 bao', t: `
@ keller nacht | klavier 70 88 s80 | landser l muede | du mr feldgrau feld | landser r weit
> Am 22. November 1942 schließen die Russen den Ring um die Stadt. Von den drei Wochen redet seitdem niemand mehr.
{wenn held = hannes & masuren_korps}> Du kennst das von oben. Im Februar 1915, im Wald von Augustów: ein ganzes Korps auf einer Straße, das nicht weiß, wohin.
> Ein Keller, neunzehn Mann, ein Klavier ohne Deckel. Oben fahren Panzer, unten gibt es Brot, dreihundert Gramm am Tag, noch. Man hört die Transporter kommen und zählt, wie viele wieder gehen.`, weg: `
@ flugplatz schnee | he111 46 66 s190 boden steht | arzt l | du mr feldgrau verband | landser r weit
> Ende Januar 1943 liegt auf dem letzten Flugplatz die letzte Maschine. Ringsum im Schnee stehen Hunderte, die mitwollen, und keiner schreit mehr. Der Arzt hat noch einen Zettel, einen einzigen, und dreht ihn in den Händen.
arzt: Sie haben ein Loch in der Schulter und können fliegen. Das spart uns einen Piloten. Nehmen Sie ihn, oder ich gebe ihn dem Nächsten.
> Der Nächste sitzt neben dir auf einer Kiste. Er ist neunzehn und hat keine Schuhe mehr. Wer hierbleibt, geht in ein paar Tagen in Gefangenschaft.
?? Nimmst du den Zettel?` },
tun: { n: 'Tunesien', zeit: '1942-11..1943-05', ort: 'Tunis', bei: 'front2 transport2 flug soldat', tuer: 'Transporte über das Mittelmeer fliegen.', ruf: 'Benzin und Munition für Rommel, dicht über den Wellen. Unten fahren die Schiffe, die nicht ankommen.', dann: 'nerven +1', weiter: 'rv norm abh', t: `
@ meer | ju52 40 34 s130 g-24 | ju52 72 24 s80 g-24
> Drei Meter über dem Wasser, damit euch von oben keiner sieht. Hinten stehen die Benzinfässer, und in der ersten Woche raucht trotzdem noch jemand.`, weg: `
@ hafen rauch | offizier l muede | du mr | schiff 74 60 s120
> Seit dem Palmsonntag, an dem vor Kap Bon in zehn Minuten Dutzende Transporter ins Meer fielen, zählt morgens niemand mehr durch. Zuletzt seid ihr nur noch bei Nacht geflogen. Am 12. Mai 1943 ist Afrika zu Ende. Eine Viertelmillion Mann geht in Gefangenschaft, so viele, wie in Stalingrad eingeschlossen waren, nur mit Sonnenbrand. Deine letzte Maschine aus Tunis war voll bis unter das Dach: elf Verwundete, ein Koch und ein Hund.
offizier: Man sammelt uns ein. Entweder Reichsverteidigung, gegen die amerikanischen Bomber. Oder Nordfrankreich, dort soll die Landung kommen. Was Ihnen lieber ist. Mir wäre keins von beiden lieber.
?? Heimat oder Frankreich?` },
sturm: { n: 'Gran Sasso', zeit: '1942-11..1943-09-20', ort: 'Pratica di Mare', bei: 'front2 flug soldat segeln', tuer: 'Zu den Lastenseglern im Süden.', ruf: 'Eine Einheit aus Fallschirmjägern und Segelfliegern, die auf einen Auftrag wartet. Wozu, weiß keiner.', wenn: 'segel >= 1', dann: 'orden +1', weiter: 'kg200 norm stab44', t: `
@ flugplatz | segler 62 66 s150 boden steht | offizier l zeigt | soldat ml helm | du r
> Ihr übt Landungen auf immer kürzeren Wiesen, erst mit Sandsäcken, dann mit Männern. Wofür, sagt keiner. Jede Woche gibt es ein neues Gerücht: Malta, Gibraltar, Kairo. Im Kasino hängt eine Karte vom Mittelmeer, und jeden Morgen steckt die Nadel woanders.`, weg: `
@ messe abend +tisch | offizier l froh +zeitung | du mr | flieger r +kamera
> Seit dem 12. September 1943 seid ihr berühmt. Vom Start bis zum letzten Foto hat es drei Stunden gedauert, Mussolini aus einem Berghotel zu holen, und auf jedem dieser Fotos steht ein SS-Mann vorn, der nur mitgeflogen ist. [campo_foto ? Du bist auf einem davon zu sehen, halb verdeckt, in der zweiten Reihe. | Du bist auf keinem davon zu sehen. Dass du dabei warst, steht nur in deinem Flugbuch.]
offizier: Jetzt wollen sie uns überall haben. Es gibt ein Geschwader, das nur Sonderaufträge fliegt. Ohne Namen, ohne Fotos.
{wenn frei.stab44}offizier: Oder ein Stab in Berlin. Da freut man sich über Helden, sie dürfen beim Essen neben dem General sitzen.
> Und die Front? In Nordfrankreich warten alle auf die Landung. Dort bist du einfach nur ein Flieger.
?? Was machst du aus deinem Ruhm?` },
njr: { n: 'Nachtjagd über dem Ruhrgebiet', zeit: '1942-11..1943-06', ort: 'Sankt Trond', bei: 'front2 nacht2 flug soldat', tuer: 'Nachtjagd über dem Ruhrgebiet.', ruf: 'Zu Hause Städte verteidigen, die trotzdem brennen. Du kennst manche der Straßen da unten.', dann: 'blind +1, nerven +1', weiter: 'wild rv me', t: `
@ luft nacht | glut 44 90 s120 | scheinwerfer 16 104 | me109 60 38 s160 g-24
> Noch suchen sie das Ruhrgebiet unter seinem eigenen Dunst und finden es nur manchmal. Unter dir liegt Essen, und du weißt, in welcher Straße deine Kusine wohnt. Nach einer klaren Nacht ist die Straße nicht mehr da.`, weg: `
@ buero nacht | offizier l muede | du mr | funker r muede
> Im Juni 1943 heißt es, die Engländer hätten etwas gegen eure Geräte: Streifen aus Silberpapier, die man nur abzuwerfen braucht. Noch tun sie es nicht. Der Befehl lautet, nicht darüber zu reden. Wuppertal ist fort. Dein Funker hat dort gewohnt. Er fliegt weiter, weil er nicht weiß, wohin sonst.
offizier: Wir versuchen etwas Verrücktes. Einsitzer, bei Nacht, ohne Geräte, über der brennenden Stadt, da ist es hell genug. Sie nennen es „Wilde Sau“. Oder Sie jagen am Tag die Amerikaner.
{wenn frei.me}offizier: Oder Sie warten auf das Flugzeug ohne Propeller. Dafür suchen sie erfahrene Leute. Angeblich.
?? Wie jagst du weiter?` },
test43: { n: 'Strahlflugzeug', zeit: '1942-11..1943-06', ort: 'Lechfeld', bei: 'flug erprobung geheim', tuer: 'Das Flugzeug ohne Propeller erproben.', ruf: 'Die Me 262, der erste Düsenjäger der Welt. Zweihundert Kilometer schneller als alles andere, wenn er nicht brennt.', wenn: 'motor >= 2 | kunst >= 2', dann: 'motor +1, orden +1', weiter: 'me stab44 kg200', t: `
@ luft | me262 54 48 s200 g-24
> Es rüttelt nicht. Es schiebt, als hätte jemand die Hand in deinem Rücken. Nach zwanzig Minuten ist der Tank leer und nach fünfundzwanzig Stunden das Triebwerk hin.`, weg: `
@ halle | me262 46 72 s180 boden steht | offizier l +brief | du mr
> Im Juni 1943 ist sie gut genug. Du hast es aufgeschrieben, zum ersten Mal ohne Einschränkung: Dieses Flugzeug gewinnt gegen alles. Du hast dabei vergessen zu fragen, für wen.
{wenn frei.me}offizier: Es wird eine Einheit aufgestellt, die damit kämpft. Sie bringen den Leuten bei, wie man sie heil herunterbringt. Oder wenigstens hinauf.
{wenn frei.stab44}offizier: Berlin will Sie auch. Im Stab wollen sie Zahlen, und zwar schöne.
{wenn frei.kg200}offizier: Und ein Sondergeschwader hat gefragt, ob Sie auch fremde Flugzeuge fliegen. Amerikanische zum Beispiel. Mehr stand da nicht.
?? Wem bringst du dieses Flugzeug?` },
bao: { n: 'Nationalkomitee', zeit: '1943-02..1943-06', ort: 'Krasnogorsk', bei: 'haft osten politik', tuer: '[kam.strf ? Zu den Russen überlaufen. | Zu den Offizieren bei Moskau fahren.]', fall: 'gefangen >= 1', wenn: 'bei.haft | stn = strf | gefangen', ruf: '[kam.strf ? Durch die Minen, die ihr selbst gezählt habt, mit erhobenen Händen. | Gefangene und geflohene Deutsche, die gemeinsam gegen Hitler reden wollen. Zuhören kostet nichts.]', dann: 'wissen +1', weiter: 'bao44', t: `
@ lager +tisch | offizier l muede | russe ml | du r
{wenn kam.kess}> Sie wollten in Stalingrad einen lebend haben, um ihn auszufragen. Danach kamen drei Lager und ein Güterwagen ohne Ofen. Im Frühjahr 1943 fragt dich jemand auf Deutsch, was du von Hitler hältst.
{wenn !kam.sugef & !kam.strf & !kam.kess}> Drei Lager und ein Winter. Dann fragt dich jemand auf Deutsch, was du von Hitler hältst.
{wenn kam.strf & geige_frei}> Zweihundert Meter durch das Minenfeld, und dann rufst du das Wort, das die Lehrerin im Februar in den Wald gerufen hat: Swoi. Wir gehören zu euch. Es stimmt nicht, und sie hören es an der Aussprache. Sie schießen trotzdem nicht. Drei Monate später fragt dich in einem Lager bei Moskau jemand auf Deutsch, was du von Hitler hältst.
{wenn kam.strf & !geige_frei}> Zweihundert Meter durch das Minenfeld, und dann rufst du das eine russische Wort, das der Geigenbauer dir beigebracht hat. Sie schießen nicht. Drei Monate später fragt dich in einem Lager bei Moskau jemand auf Deutsch, was du von Hitler hältst.
> Gefangene Offiziere und Gefreite an einem Tisch mit geflohenen Schriftstellern, das gibt es nur hier. Man streitet darüber, wie ein Aufruf gegen Hitler anfangen müsste, damit ihn drüben im Graben jemand zu Ende liest.`, weg: `
@ lager +tisch | russe l | du mr | offizier r muede
> Ende Juni 1943 wird aus dem Zuhören etwas mit Statuten. In zwei Wochen soll es gegründet werden und Nationalkomitee Freies Deutschland heißen. Die Fahne ist schon genäht, in Schwarz-Weiß-Rot, das soll die Offiziere beruhigen. Sie streiten über die Reihenfolge der Unterschriften. Die Gefreiten unterschreiben und gehen essen.
russe: Reden hier drin retten keinen. An der Front sitzen Hunderttausende, die glauben, dass wir jeden Gefangenen erschießen. Einer müsste hinausgehen und es ihnen sagen. Über Lautsprecher, bei Nacht. Mit einem deutschen Namen.
> Alle sehen auf ihre Teller. Du bist der, der aufsieht.` },
trent: { n: 'Trent Park', zeit: '1942-11..1943-06', ort: 'Cockfosters', bei: 'haft england', tuer: 'In das schöne Haus bei London.', fall: 'gefangen >= 1', wenn: 'bei.haft', ruf: 'Gefangene Offiziere, Billard und Rosen. Niemand sagt euch, warum man es euch so angenehm macht.', dann: 'abgehoert #abhoerprotokoll', weiter: 'abh', t: `
@ salon | offizier l +stock | offizier ml +glas | du r
{wenn !kam.pow42}> Erst ein Drahtkäfig in der Wüste, dann ein Schiff um halb Afrika herum. Eines Morgens sitzt du in einem Garten bei London und bekommst Tee.
> Das Herrenhaus heißt Trent Park. Billard, Rosen, Whisky, und für die Generäle ein Diener. Niemand verhört euch. Niemand fragt euch überhaupt irgendetwas. Du bist vielleicht der Einzige, dem das auffällt.`, weg: `
@ salon abend | englaender l +glas | du mr | offizier r weit
{wenn !karam_gewarnt}> Seit dem Frühjahr weißt du von den Mikrofonen. Du hast sie nicht gesucht, eine Lampe hat gebrummt, und Lampen brummen nicht so. Du könntest es den anderen sagen. Sie würden sofort aufhören zu reden, über Tennis und über Dünaburg.
{wenn karam_gewarnt}> Seit du auf die Lampe gezeigt hast, reden die Herren im Haus nur noch über Tennis. Für alles andere gehen sie in den Garten, unter die alte Zeder. In der Zeder hängt auch eins. Das hast du keinem gesagt.
englaender: Schöner Abend, nicht wahr? Bleiben Sie doch noch auf ein Glas.
> Du bleibst auf ein Glas.` },
ata43: { n: 'Air Transport Auxiliary', zeit: '1942-11..1943-06', ort: 'White Waltham', bei: 'england', tuer: 'Bei den Überführungsfliegern bleiben.', ruf: 'Bomber vom Werk zu den Plätzen bringen, von denen sie nach Deutschland starten.', dann: 'ruf_truppe +1', weiter: 'aeu maq', t: `
@ flugplatz abend | spitfire 62 60 s130 boden steht | du l
> Du bringst Lancasters zu Plätzen, von denen sie nach Hause fliegen. Zu dir nach Hause. [held.fliegt ? Einmal liegt im Schacht schon die Zielkarte: Berlin. | Einmal liegt auf deinem Tisch die Zielkarte: Berlin.]`, weg: `
@ messe +tisch | englaender l +brief | du mr | frau r leder
> Im Juni 1943 reden alle nur noch davon, wann es hinübergeht, und keiner davon, wohin genau. Man lässt dich in ein Büro kommen, in dem die Landkarte zugehängt ist.
englaender: Wenn wir drüben sind, brauchen wir Leute, die Deutsch können und denen man trotzdem glaubt. Uniform, voller Sold. Sie wären der Erste in Ihrer Straße, der als Sieger nach Hause kommt.
> Es sollte ein Scherz sein. Er merkt es selbst und schenkt dir Tee nach.
> Dann hebt er eine Ecke des Vorhangs. Darunter ist ein Stück Frankreich, ein Berg mit steilen Rändern, oben flach wie ein Tisch.
englaender: Das hier steht in keiner Zeitung. Ein paar hundert junge Franzosen, die nicht nach Deutschland wollen. Sie möchten dort oben einmal eine Landebahn bauen. Es wäre gut, wenn einer dabei ist, der weiß, wie ihr landet.
> Er meint mit „ihr“ die Deutschen. Er merkt es nicht.
?? Was sagst du ihm?` },
vers: { n: 'Fabrikaktion', zeit: '1942-11..1943-06', ort: 'Berlin', bei: 'berlin geheim helfer versteck', tuer: '[held = hannes ? Nach Berlin, in ein Werk. Und zu denen im Versteck. | Weiter verstecken, auch wenn es enger wird.]', ruf: 'Bald soll die Stadt „judenfrei“ sein, so nennen sie es. Wer noch hier ist, lebt hinter einer Wand wie deiner.', dann: 'ruf_grund +1', weiter: 'vers44 stab44 kz44', erbe: 'vers44', einstieg: 1, zuege: 3, t: `
@ stube nacht +tisch | du ml
> Der Winter ist lang, und die Marken reichen für [versteckt >= 1 ? einen Menschen weniger, als hier essen. | eine Person, wenn sie wenig isst.] Die Bomben sind schlimm für alle, aber wer sich versteckt, darf nicht mit den anderen in den Luftschutzkeller.`, weg: `
@ treppe nacht | kasulke l | du mr +koffer | kriminaler r fern
> Im Juni 1943 meldet Goebbels, Berlin sei „judenfrei“. Es stimmt nicht. Es leben noch Tausende hier, in Lauben, Kellern und hinter Wänden wie deiner. Heute Abend steht Frau Kasulke im Treppenhaus, als hätte sie dort seit Stunden gestanden.
kasulke: Zwei Herren waren da. Nach Ihnen haben sie gefragt, nicht nach dem Hängeboden. Ich habe gesagt, Sie seien ausgebombt. Mehr kann ich nicht.
{wenn frei.stab44 & held = hannes}> Es gibt einen Ort, an dem dich niemand suchen würde: ein Stab in Berlin. Egon von Rathen hat dich angefordert, für Montag. In dem Haus gehen die Herren von der Gestapo selbst ein und aus.
> Es gibt auch die Laube in Britz. Kein Ofen, aber keiner weiß davon. In der Nacht fallen Bomben, und auf den Listen der Toten schreibt jeder jeden auf, den er vermisst.
?? Wie verschwindest du?` },
res43: { n: 'Maquis', zeit: '1942-11..1943-06', ort: 'Vercors', bei: 'frankreich geheim', tuer: 'In die Berge, zu den Partisanen.', ruf: 'Auf der Hochebene des Vercors sammeln sich junge Franzosen, die kämpfen wollen. Es führen nur drei Straßen hinauf.', dann: 'ruf_grund +1', weiter: 'maq kz44 aeu', t: `
@ wald | poilu l +gewehr froh schieber | fremder ml baske +gewehr | du r
> Junge Franzosen, die nicht zur Arbeit nach Deutschland wollen, und ein Deutscher, der auch nicht will. Ihr habt sechs Gewehre und einen Käse.`, weg: `
@ berg abend | partisan l +gewehr | du mr baske | partisan r weit
> Im Juni 1943 seid ihr auf der Hochebene schon vierhundert. Nachts brennen drei Feuer auf der Wiese, und ihr wartet auf ein englisches Flugzeug, das Waffen bringen soll. Statt der Waffen kommt über das Radio ein Satz: Der Onkel fragt nach dem Uhrmacher. Der Uhrmacher bist du.
partisan: Sie wollen dich drüben haben. Als Dolmetscher, für die Landung. Ich würde gehen. Aber ich bin auch nicht der Einzige hier, der weiß, wie man eine Landebahn baut.
?? Bleibst du auf dem Berg?` },
lag43: { n: 'Lager', zeit: '1942-11..1943-06', ort: 'Buchenwald', bei: 'haft kz', fall: 'akte >= 4 | stn = strf | ruf_grund >= 7', chance: .3, dann: 'nerven +3, wissen +3', weiter: 'kz44', erbe: 'kz44', t: `
@ lager | wache r fern | du ml
{wenn kam.strf}> Der Kompanieführer braucht Platz in seiner Liste und schreibt „unverbesserlich“ hinter deinen Namen. Du musst die Schaufel abgeben. Sie zählen, ob sie noch heil ist.
{wenn kam.res42}> Im November marschieren die Deutschen auch in den Süden ein. [mond_spurda ? Ein anderes Feld habt ihr nicht, also nehmt ihr noch einmal das, von dem es Fotos gibt. | Ihr nehmt noch einmal dasselbe Feld.] Es brennen drei Lampen, und zu früh kommen Schritte. Es sind keine Freunde. Elf Tage im Keller der Gestapo von Lyon, dann ein Güterwagen nach Deutschland.
{wenn kam.ug42}> Sie holen dich in der Fabrik ab, vor allen anderen. [versteckt >= 1 ? Es geht um eine gefälschte Brotkarte, nicht um den Hängeboden. Du redest drei Tage lang nur über Brotkarten. | Es geht um eine gefälschte Brotkarte. Du redest drei Tage lang nur über Brotkarten.]
> Das Lager heißt Buchenwald. Im Tor steht „Jedem das Seine“, so gesetzt, dass man es von innen lesen kann. Du lernst, wo man im Block steht, damit man morgens noch steht. Einer gibt dir eine halbe Scheibe Brot und will nichts dafür.` },
},
szenen: [
{ id: 'juni22', ort: 'Bei Brest', art: 'folge', zeit: '1941-06-22', bei: 'kost', t: `
@ flugplatz | he111 60 28 s140 g-24 | he111 84 14 s80 g-24 | du l nah haube leder
> Viertel nach drei, Morgendämmerung. Es geht gegen die Sowjetunion. Auf den Plätzen drüben stehen die Maschinen in Reihen, blank geputzt, und an der letzten Halle hängt jemand Wäsche auf.
?? Es hat keine Kriegserklärung gegeben. Was tust du?
? Mitfliegen, wie alle. {nerven +1, wissen +1} -> mit
? Dafür sorgen, dass dein Motor heute nicht anspringt. {akte +1, ruf_grund +1} -> aus
:mit
% heil 74, gefangen 14 kann.gefangen, wund 8, gefallen 4
:heil
> Viermal an einem Tag. Am Abend stehen die Lerchen wieder über der Wiese, und jemand sagt: bis Weihnachten.
-> ende
:gefangen
{dann gefangen = 1}
@ land rauch | rotarmist l +gewehr | rotarmist 34 weit +gewehr | du r hebt wunde
> Eine einzige Kugel, von unten, aus einem Gewehr. Du landest in einem Haferfeld, das höher ist als du.
-> ende
:wund
{dann verwundet +1}
@ lazarett | du ml nah verband
> Der Motor kocht, und du kochst mit. Du kommst bis zum eigenen Platz und nicht weiter.
-> ende
:gefallen
{dann stirbt held Osten}
@ land rauch flach | bruch 60 90 s110
> Am ersten Tag, vor dem Frühstück.
-> ende
:aus
@ flugplatz | he111 62 64 s130 boden steht | meister l kinn | du r
> Der Wart sieht dich an, sieht die Zündkerzen an und schreibt „Feuchtigkeit“. Um Mittag springt der Motor wieder an.
` },
{ id: 'juni41', ort: 'Bei Brest', art: 'folge', zeit: '1941-06-22', bei: 'jost', wenn: 'held = hannes', t: `
@ wald nacht | oberst l +lampe | flieger 40 weit | bremer41 m | du r leder schirm
> Zehn Uhr abends, ein Birkenwald westlich des Bug. Vor der Taschenlampe klebt blaues Papier. Der Kommandeur liest einen Aufruf vor, vier Seiten, und braucht dafür so lange wie andere für einen Brief von zu Hause. Um Viertel nach drei beginnt der Krieg gegen die Sowjetunion.
bremer41: Aber mit denen haben wir doch einen Vertrag.
oberst: Hatten, Bremer.
> Leutnant Bremer ist zwanzig und dein Rottenflieger. Es ist sein erster Einsatz. Er hat sich noch einmal rasiert, obwohl da nichts ist.
oberst: Ein Flugplatz hinter der Grenze. Es ist Sonntag, sie schlafen. Ich lese hier noch etwas vor, das kommt von ganz oben: Der Kommunist sei vorher kein Kamerad und nachher auch keiner. Das ist für die vom Heer. Wir sollen es nur wissen.
> Er faltet das Blatt zusammen und findet die Tasche nicht. Im Osten ist es um diese Jahreszeit schon um halb drei nicht mehr dunkel.
! juni41
:heim
@ flugplatz | me109 46 64 s160 boden steht | schreiber l +buch | du mr leder barhaupt
-> abend
:gefangen
{dann nerven +2}
@ land | me109 46 66 s160 boden kaputt | panzer 34 88 s90 | du mr leder barhaupt
> Du liegst zwei Tage in einem Kornfeld, neben einer Straße, auf der Menschen mit Kinderwagen und Kühen nach Osten gehen. Keiner sieht dich, oder jeder tut so. Am dritten Morgen gehen auf derselben Straße deutsche Panzer, und die Leute stehen im Graben daneben.
-> abend
:not
@ land | me109 46 66 s160 boden kaputt | schreiber l +buch | du mr leder barhaupt
> Man holt dich mit einem Beiwagen. Auf der Straße nach Osten fahren sie zu dritt nebeneinander, und du bist der Einzige, der nach Westen will.
-> abend
:bruch
{dann verwundet +1}
@ lazarett | schreiber l +buch | du r verband
> Zwei Rippen und ein Zahn. Der Schreiber kommt ans Bett, weil die Zahlen heute noch nach Berlin müssen.
:abend
{wenn hier.juni_boden}{dann schuld +2, nerven +1}
{wenn hier.juni_schuss}{dann siege +1, gemeldet +1, schuld +1, nerven +1}
{wenn hier.juni_ramm}{dann nerven +2}
{wenn hier.juni_bremer}{dann nerven +2, schuld +1, folge juni_zwei 1941-06-26..1941-07-12}
{wenn hier.juni_fort}{dann nerven +1}
> Bis zum Abend fliegt ihr vier Mal zu demselben Platz. Beim zweiten Mal rauchte er. Beim dritten Mal flogt ihr so tief, dass keiner mehr zu den Gräben kam. Beim vierten Mal war nichts mehr da, worauf man hätte schießen können, und ihr habt trotzdem geschossen.
{wenn hier.juni_zug}> Der Güterzug von drei Uhr früh steht auf einem Abstellgleis hinter der Brücke. Vierzig Wagen Roggen. Jemand hat mit Kreide „Danke“ an den letzten geschrieben.
{wenn hier.juni_ramm}> Am linken Flügel deiner Maschine fehlt ein Meter. Der Wart hält die flache Hand an die Bruchkante und misst, wie weit es bis zu deinem Kopf gewesen wäre. Dann misst er noch einmal.
{wenn hier.juni_bremer}> Bremers Bett ist gemacht. Auf dem Kissen liegt der Rasierapparat.
{wenn hier.juni_fort}bremer41: Ich habe gemeldet, dass er zu schnell war. War das richtig, Herr Wieland?
{wenn hier.juni_boden | hier.juni_schuss}-> formular
schreiber: Unsere Karten hören bei Smolensk auf. Ich habe gefragt, was wir danach nehmen. Sie haben gelacht und gesagt, danach sei der Krieg zu Ende.
-> nachwort
:formular
@ buero +schreibtisch | schreiber l +buch | du r leder barhaupt
> In der Schreibstube klappert die Maschine seit dem Vormittag. Für jeden Gegner gibt es ein Formular, mit elf Zeilen.
{wenn hier.juni_schuss}schreiber: Zeile sieben. Bewaffnung und Verhalten des Gegners.
{wenn hier.juni_boden}schreiber: Am Boden zerstört zählt nicht als Abschuss, ich schreibe es trotzdem auf. Zeile sieben. Bewaffnung und Verhalten des Gegners.
?? Der Mann hatte keine Schuhe an und keine Patronen. Was soll in Zeile sieben stehen?
? „Unbewaffnet.“ {juni_leer #formular, nerven +1}
?> Er tippt es, dreht das Blatt ein Stück heraus und liest es noch einmal. „Das kommt zurück“, sagt er. Es kommt nicht zurück. Es liest nur nie jemand.
? „Lassen Sie sie leer.“ {schuld +1}
?> Er zieht einen Strich hinein, mit dem Lineal. An diesem Tag hat er schon siebenunddreißig Striche gezogen.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 22. Juni 1941 um 3.15 Uhr überfiel Deutschland die Sowjetunion. In der Nacht rollten noch Güterzüge mit sowjetischem Getreide über den Bug nach Westen, wie es im Vertrag stand. Viele Flugplätze an der Grenze waren weder getarnt noch geschützt, die Maschinen standen in Reihen. Das 33. Jagdregiment verlor auf seinem Platz bei Pruschany 46 Jäger an das Jagdgeschwader 51, der vierte Angriff an diesem Tag war der schlimmste. Die Luftwaffe meldete über 1.800 zerstörte Flugzeuge, wahrscheinlich waren es mehr. Mindestens neun sowjetische Flieger rammten an diesem Tag absichtlich einen Gegner.
> Den Satz vom Kommunisten, der kein Kamerad sei, sagte Hitler am 30. März 1941 vor seinen Generälen. Daraus wurde der Befehl, gefangene politische Offiziere zu erschießen. Fast sechs Millionen sowjetische Soldaten gerieten in deutsche Gefangenschaft, rund drei Millionen von ihnen starben.
> Der Aufruf, den die Truppe in dieser Nacht hörte, ist echt. Der Kommandeur, Bremer und der Mann ohne Schuhe sind erfunden.
` },
{ id: 'juni_zwei', ort: 'Bei Smolensk', art: 'folge', zeit: '1941-06-24..1941-07-20', bei: 'osten', wenn: 'juni_bremer & bei.flug', t: `
@ zelt +tisch | bremer41 l muede barhaupt | du mr | flieger r weit
> Nach neun Tagen steht Bremer im Zelteingang. Er trägt russische Stiefel, zwei linke, und isst im Stehen ein halbes Brot, bevor er etwas sagt.
bremer41: Er ist fünfzig Schritte neben mir heruntergekommen. Ich hatte die Pistole. Er hatte nicht einmal Schuhe. Wir haben beide gewartet, dass der andere etwas macht.
bremer41: Dann hat er auf meinen Knöchel gezeigt und auf seinen Kopf. Der eine war verstaucht, der andere hat geblutet. Und dann hat er mit dem Daumen nach Westen gezeigt. Er hat mich gestützt, Herr Wieland. Zwei Stunden. Barfuß.
held: Und dann?
bremer41: Dann kamen unsere Panzer. Ich habe gerufen, dass er in Ordnung ist. Sie haben ihn auf eine Wiese gebracht, zu den anderen. Da stehen Tausende. Ich habe ihm meine Strümpfe gegeben.
?? Er sieht dich an. „Von da kommen sie doch in ein Lager?“, fragt er. „Mit Baracken und so?“ Du bist gestern über die Wiese geflogen. Kein Dach, kein Brunnen, und das Gras war fort, bis auf die Wurzeln. Was sagst du ihm?
? Was du gesehen hast. {bremer_wiese, nerven +1, ruf_grund +1}
?> Er kaut nicht weiter. Dann steckt er das Brot in die Jacke, ganz langsam, und fragt, wer einen Wagen hat. Am Abend ist er wieder da. Auf der Wiese lassen sie niemanden durch, sagt er. Das Brot hat er noch.
? „Bestimmt. Mit Baracken.“ {schuld +1}
?> „Dann ist es ja gut“, sagt er und fängt an, sich zu rasieren. Mitten darin hört er auf. „Strümpfe“, sagt er. „So etwas Dummes. Ich hätte ihm die Stiefel geben sollen.“
` },
{ id: 'zucker41', ort: 'Vor Leningrad', art: 'fest', zeit: '1941-09-08', bei: 'kost', t: `
@ zelt abend +tisch | oberst l zeigt | ohm41 ml +brief | jupp41 m weit | du r leder schirm
> Leningrad, zweieinhalb Millionen Einwohner. Heute früh ist am Ladogasee die letzte Straße gefallen, die noch hineinführte. Auf dem Kartentisch liegt ein Luftbild, darauf achtunddreißig Rechtecke, dicht an dicht.
oberst: Karte vierzehn. Badajew-Lager.
jupp41: Was lagert denn da, Herr Oberst?
oberst: Das steht drauf.
> Es steht drauf: Mehl, Zucker, Fett. Doktor Ohm, dein Beobachter, war vor dem Krieg beim Statistischen Amt. Er hat schon den Bleistift in der Hand, und wenn er rechnet, bewegt er die Lippen.
! zucker41
:heim
@ flugplatz nacht | he111 46 66 s170 boden steht | ohm41 l +lampe | jupp41 ml | du mr leder barhaupt
-> nacht
:gefangen
{dann gefangen = 1, nerven +3, schuld +1}
@ strasse nacht rauch | rotarmist 34 weit +gewehr | alte ml +eimer | jupp41 m barhaupt | du mr leder barhaupt
> Ihr kommt in einem Hof herunter, am Obwodny-Kanal, zwischen Holzstapeln und Wäsche. Der ganze Himmel ist orange. Frauen mit Eimern stehen um euch herum und sagen nichts. Eine alte Frau hält dir ihren Eimer hin. Erst nach einer Weile verstehst du, dass sie Hilfe beim Löschen braucht und nicht gesehen hat, wer du bist.
> Drei Monate verbringst du in der Stadt, die du angezündet hast, in einem Keller unter einem Gericht. Ab November bekommst du hundertfünfundzwanzig Gramm Brot am Tag, wie die meisten hier. Der Posten vor der Tür bekommt auch nicht viel mehr. Anfang Dezember liegt er eines Morgens da und steht nicht auf. Der neue teilt sich den Stuhl mit dir, weil es wärmer ist. Vor Weihnachten fahren sie euch auf Lastwagen über das Eis.
{dann lenin_keller, vergeht 1941-12-20}
-> nachwort
:not
@ land nacht | he111 46 68 s170 boden steht | ohm41 l +lampe | jupp41 ml | du mr leder barhaupt
> Eine Wiese hinter der eigenen Linie, zwei Kühe, ein Posten, der erst schießt und dann fragt. Zum Glück schießt er schlecht.
-> nacht
:bruch
{dann verwundet +1}
@ lazarett nacht | ohm41 l +brief | jupp41 ml verband barhaupt | du r verband
> Euch dreien ist wenig passiert. Die Maschine liegt am Platzrand auf dem Rücken, und die Schweißer schneiden schon Teile für andere heraus.
:nacht
{wenn hier.lenin_lager}{dann schuld +3, nerven +1}
{wenn hier.lenin_stadt}{dann schuld +2, nerven +1}
{wenn hier.lenin_heim}{dann akte +1}
{dann folge zucker46 1946-04..1950}
{wenn hier.lenin_geruch}> Der Geruch geht nicht aus den Kombinationen. Jupp wäscht seine zweimal und hängt sie weit vom Zelt entfernt auf. Am Morgen steht der Platzhund auf den Hinterbeinen und leckt das Fahrwerk ab.
{wenn hier.lenin_heim}oberst: Das Schloss. So. Bei den anderen dreiundzwanzig hat es aufgemacht.
{wenn hier.lenin_bild}> Das Zielbild ist scharf geworden. Der Oberst lässt es vergrößern. Man sieht den Rauch, den Kanal und eine Straßenbahn, die auf der Brücke stehen geblieben ist.
> Leningrad wird nicht gestürmt, heißt es am nächsten Tag. Ohm hat gefragt, was wir mit der Stadt machen, wenn sie aufgibt. Man hat ihm gesagt, sie dürfe gar nicht aufgeben. Man habe dort keine Verwendung für zweieinhalb Millionen Esser.
@ zelt nacht +tisch | ohm41 l +brief | du r +lampe
ohm41: Ich habe es zu Ende gerechnet. Zweieinhalb Millionen, geteilt durch das, was noch drin ist. Hunger ist eine sehr regelmäßige Sache. Ab November sterben die Alten, im Januar sind es dreitausend am Tag. Es ist eine glatte Kurve.
> Er schiebt dir das Blatt hin. Eine Spalte Zahlen, sauber untereinander, und unten zweimal unterstrichen eine Summe mit sechs Nullen.
?? „Nehmen Sie es“, sagt er. „Ich will es nicht bei mir haben.“ Was machst du damit?
? Es behalten. Einer muss es aufheben. {ohm_rechnung #rechnung, wissen +2, nerven +1}
?> Du legst es in das Futter der Kartentasche. Ohm sagt danke, als hättest du ihm etwas abgenommen, das schwer war. Er rechnet nie wieder laut.
? Damit zum Oberst gehen. {wissen +1, akte +1, ruf_grund +1}
?> Der Oberst liest es bis unten. „Das ist kein Rechenfehler“, sagt er. „Das ist der Plan.“ Dann hält er das Blatt an die Lampe und macht das Fenster auf, bis der Rauch hinaus ist.
? Es ihm zurückgeben. „Rechnen Sie nicht so viel, Doktor.“ {schuld +1}
?> „Das ist mein Beruf“, sagt er. In der Nacht hörst du ihn, er flüstert. Es sind Zahlen.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 8. September 1941 war Leningrad eingeschlossen. Am selben Abend brannten die Badajew-Lager: rund vierzig Holzschuppen mit 3.000 Tonnen Mehl und 2.500 Tonnen Zucker. Der geschmolzene Zucker lief in den Boden. Im Winter gruben die Menschen die süße Erde aus und verkauften sie auf dem Heumarkt.
> Das Mehl hätte für anderthalb Tage gereicht. Nicht der Brand brachte den Hunger, sondern der Beschluss, nichts mehr hineinzulassen und keine Übergabe anzunehmen. So stand es im Herbst 1941 in den Weisungen der deutschen Führung. In 872 Tagen starben mehr als eine Million Menschen, die meisten verhungerten. Im schlimmsten Winter gab es 125 Gramm Brot am Tag, zur Hälfte aus Sägemehl und Zellstoff.
> Welche Staffeln an diesem Abend flogen, haben wir nicht sicher gefunden. Doktor Ohm, Jupp, der Oberst und die Rechnung sind erfunden. Dass deutsche Stellen solche Rechnungen angestellt haben, ist belegt.
` },
{ id: 'demj42', ort: 'Demjansk', art: 'fest', zeit: '1942-03-01', bei: 'demj', t: `
@ schnee | ju52 66 60 s150 boden steht | bommel42 l +lampe | soldat 40 weit +eimer | du r leder pelzmuetze
> Einunddreißig Grad unter null. Bommel, dein Bordfunker, hat die Zündkerzen in der Feldküche warm gehalten, neben den Kartoffeln. Bei Demjansk sind seit drei Wochen fast hunderttausend Mann eingeschlossen, und alles, was sie essen, verschießen und verbinden, kommt durch die Luft.
bommel42: Zwei Tonnen Hafer, Herr Hauptmann. Für die Pferde.
held: Und Brot?
bommel42: Steht nicht auf dem Zettel. Zwanzigtausend Pferde stehen drauf.
> Ihr fliegt im Pulk, dicht an dicht wie eine Schafherde, weil sich die Jäger den Letzten holen. Neben dir rollt Unteroffizier Thoms an. Er winkt, wie er immer winkt, mit einem Topflappen, den ihm seine Frau gestrickt hat.
! demj42
:heim
@ flugplatz schnee abend | ju52 66 64 s150 boden steht | bommel42 l | du mr leder pelzmuetze
-> abend
:gefangen
{dann gefangen = 1, nerven +2}
@ wald schnee | rotarmist 38 weit +gewehr | bauer43 ml pelzmuetze | bommel42 m muede | du mr leder pelzmuetze
> Es sind Bauern mit Jagdgewehren, und einer trägt eine Schulmütze. Sie bringen euch in ein Dorf, von dem nur die Öfen stehen, zwölf gemauerte Öfen im Schnee, mit Schornstein, ohne Haus. In einem davon wohnt eine Familie. Einer der Männer zeigt auf dich, dann nach oben, dann auf die Öfen. Du schüttelst den Kopf. Du fliegst Hafer. Er sieht nicht aus, als käme es ihm darauf an.
> Der mit der Schulmütze setzt durch, dass man euch lebend abliefert. Er will Russisch, Deutsch und Geografie unterrichten, wenn es wieder eine Schule gibt.
-> nachwort
:not
{dann verwundet +1}
@ schnee | ju52 60 66 s140 boden steht | bommel42 l muede | du mr leder pelzmuetze
> Acht Stunden durch den Wald. Einmal liegt ein Dorf vor euch, warm und mit Rauch aus zwei Schornsteinen, und ihr macht einen Bogen darum, weil ihr nicht wisst, wem es gerade gehört.
-> abend
:bruch
{dann verwundet +1}
@ lazarett | bommel42 l verband barhaupt | du r verband
> Bommel hat sich die Nase gebrochen. Er sagt, sie sei jetzt gerader als vorher.
:abend
{wenn hier.demj_alle}{dann gerettet +2}
{wenn hier.demj_zwanzig}{dann gerettet +1, schuld +1, nerven +1}
{wenn hier.demj_ja}{dann schuld +1, folge lettau46 1946-04..1950}
{wenn hier.demj_nein | hier.demj_still}{dann folge lettau46 1946-04..1950}
{wenn hier.demj_alle}> Einer von den achtundzwanzig hat es nicht geschafft. Die Sanitäter tragen ihn als Letzten hinaus, und der, der neben ihm lag, will seine Hand nicht hergeben.
{wenn hier.demj_zwanzig}> Beim Ausladen sagt ein Sanitäter zwanzig, und du sagst ja. Er wundert sich, dass du es zweimal sagst.
{wenn hier.demj_da}> In deiner Tasche ist noch eine Handvoll Hafer. Du weißt nicht, wohin damit. Wegwerfen kann man ihn nicht mehr.
> Thoms fehlt. Er ist auf einem gefrorenen See niedergegangen, fünfzig Kilometer hinter der Front, und Bommel hat noch gesehen, dass die Maschine heil geblieben ist.
offizier: Suchflüge sind verboten, wegen des Benzins. Bei dreißig Grad hat er bis morgen früh, vielleicht bis morgen Mittag. Ich sage Ihnen das nur, weil Ihr Weg morgen ungefähr da vorbeiführt.
?? Hinten in deiner Maschine liegen morgen zwei Tonnen für hunderttausend Mann, und der Pulk wartet auf keinen. Was tust du?
? Ausscheren, tief über den See gehen und Decken, Brot und einen Kompass abwerfen. {demj_eis, akte +1, ruf_truppe +1, nerven +1}
?> Auf dem Eis steht die Maschine, darauf sitzt eine Krähe. Um sie herum hat jemand mit Asche einen Pfeil gestreut, nach Westen. Ihr werft die Decken einen Kilometer weiter ab, in der Richtung. Nach fünf Tagen kommt Thoms in einem Lazarett an, mit euren Decken und ohne Zehen. Den Topflappen hat er noch.
? Im Pulk bleiben. Hinten liegt das Brot für viele. {schuld +1, nerven +1}
?> Ihr fliegt drei Kilometer nördlich am See vorbei. Bommel sieht die ganze Zeit nach Süden und sagt nichts. Im April, als das Eis bricht, meldet ein Aufklärer, die Maschine sei fort.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Vom 8. Februar bis zum 21. April 1942 waren bei Demjansk rund 95.000 deutsche Soldaten eingeschlossen und lebten nur vom Nachschub aus der Luft. Über 14.000 Mal flog jemand hinein. 24.303 Tonnen kamen an, 22.093 Verwundete wurden ausgeflogen, 265 Maschinen gingen verloren. Die Zahl der toten Zivilisten in dem Gebiet kennt niemand genau, man schätzt zwanzigtausend bis hunderttausend.
> Es gelang, knapp und teuer. Als neun Monate später eine dreimal so große Armee in Stalingrad eingeschlossen war, verwies man in Hitlers Hauptquartier auf Demjansk.
> Thoms, Bommel, der Arzt, der Hafer und Major Lettau mit seiner Frage sind erfunden.
` },
{ id: 'pitom42', ort: 'Pitomnik', art: 'fest', zeit: '1942-12-19', bei: 'stal', t: `
@ flugplatz schnee | ju52 66 62 s150 boden steht | bommel42 l | wrede42 ml +buch | du r leder pelzmuetze
> Sonnabend, 19. Dezember 1942, zum ersten Mal seit Wochen klares Wetter. Hundertfünfzig Maschinen laufen warm. Die Armee in Stalingrad ist seit vier Wochen eingeschlossen. Dreihundert Tonnen am Tag braucht sie, damit niemand verhungert. Im Durchschnitt bekommt sie nicht einmal hundert.
bommel42: Heute wird der beste Tag, sagt der General. Er hat es gesagt wie der Wirt auf einem Fest.
{wenn demj_ja}> In der Schreibstube hängt ein Rundschreiben über die Luftbrücke bei Demjansk. Unter den Zahlen steht in Anführungszeichen ein Satz: „Es geht. Ein Flugzeugführer.“ Du liest ihn zweimal, um sicher zu sein, dass es deiner ist.
{wenn demj_nein | demj_still}> In der Schreibstube hängt ein Rundschreiben über die Luftbrücke bei Demjansk. „Die Besatzungen sind zuversichtlich“, steht unter den Zahlen, gezeichnet Lettau, Major.
wrede42: Ich fliege heute mit hinein. Einer muss drüben aufschreiben, was ankommt. Hier schreibt man nur auf, was abfliegt.
> In den Kisten, die ihr ladet, ist Munition. In einer sind Orden. Wrede hat zweimal hineingesehen.
! pitom42
:heim
@ flugplatz schnee abend | ju52 66 64 s150 boden steht | bommel42 l muede | du mr leder pelzmuetze
-> abend
:gefangen
{dann gefangen = 1, nerven +3}
@ schnee nacht | ju52 58 66 s140 boden kaputt | rotarmist 40 weit +gewehr | bommel42 m muede | du mr leder pelzmuetze
> Zwischen Kessel und Don, da, wo keiner von uns mehr ist. Die Männer auf den Schlitten tragen Weiß und haben Filzstiefel und rote Backen, und es dauert eine Weile, bis du begreifst, was dich daran so wundert. Sie sind satt.
> Einer hebt eine von den Kisten auf, die herausgefallen sind. Er liest die Aufschrift, bricht sie auf und hält lange einen Orden in der Hand. Dann sieht er zu den Lichtern hinüber, wo der Kessel liegt, und schüttelt den Kopf wie über ein Kind.
-> nachwort
:not
{dann verwundet +1}
@ schnee abend | ju52 58 66 s140 boden steht | bommel42 l muede | du mr leder pelzmuetze
> Ihr macht ein Feuer aus zwei Sitzen. Von den Männern hinten geht keiner weg. Sie fragen immer wieder, auf welcher Seite des Don ihr seid, und jedes Mal, wenn Bommel es sagt, lacht einer.
-> abend
:bruch
{dann verwundet +1}
@ schnee abend | ju52 58 66 s140 boden kaputt | bommel42 l muede | du mr verband
> Alle kommen heraus. Für den Weg zum Verbandszelt nimmt jeder einen anderen auf den Rücken, und es dauert eine Weile, bis klar ist, wer von euch wen trägt.
:abend
{wenn hier.pit_benzin}{dann ruf_truppe +1, nerven +1, folge hoffer 1953-10..1955}
{wenn hier.pit_wenig}{dann schuld +1}
{wenn hier.pit_trage}{dann gerettet +1, akte +1}
{wenn hier.pit_geher}{dann nerven +1}
{wenn hier.pit_voll}{dann gerettet +2, nerven +1}
{wenn hier.pit_leer}{dann schuld +2}
{wenn hier.mit >= 1}> §§mit Mann steigen aus. Einer bleibt vor der Küche stehen, bis ihn jemand hineinschiebt. Er habe geglaubt, sagt er, da müsse man eine Karte haben.
{wenn hier.pit_benzin}> Du hast ihnen Benzin aus den eigenen Tanks gegeben. In der Tankliste fehlen fünfhundert Liter. Der Zahlmeister hier fragt, ob du ein Leck gehabt hast. Ja, sagst du. Ein Leck.
{wenn hier.pit_wenig}> Im Abflugbericht steht, was in deinen Tanks übrig war. Es hätte für zwei Lastwagen gereicht, bis in die Stadt und zurück. Es fragt keiner danach.
{wenn hier.pit_trage}> Der Mann auf der Trage heißt Fritz und wiegt zweiundvierzig Kilo. Er hat acht Kilometer im Schnee gelegen und zwei Stunden bei dir im Gang. Die Träger sind nicht mitgekommen. Sie hatten keinen Zettel.
> Am Abend rechnen sie im Stab zusammen: hundertvierundfünfzig Flugzeuge, zweihundertneunundachtzig Tonnen. Es wird der beste Tag von einundsiebzig bleiben. Es sind immer noch elf Tonnen zu wenig.
@ zelt abend +tisch | wrede42 l +buch | du r +glas
wrede42: Ich habe drüben eine Liste gemacht. Was heute angekommen ist: zuerst Benzin, dann Munition, dann eine Weile nichts, dann Brot. Und das hier.
> Er legt etwas auf den Tisch. Es ist ein Orden aus deiner Kiste. Der Leutnant, der ihn bekommen sollte, sagt er, habe gefragt, ob man ihn kochen könne.
?? Wrede will die Liste morgen abgeben, mit den Orden darauf und dem Gewicht dahinter. Du bist der Zeuge, dein Name soll darunter. Unterschreibst du?
? Ja. {akte +1, ruf_truppe +1, wissen +1, wrede_liste #liste}
?> Der Stab schickt sie zurück, weil das Formular veraltet sei. Wrede füllt das neue aus. Am nächsten Tag steht in deiner Ladeliste: Brot. Einmal.
? Nein. Du willst morgen wieder fliegen dürfen. {schuld +1}
?> Er nickt und unterschreibt allein. In der folgenden Woche haben sie einen neuen Zahlmeister. Der alte, heißt es, sei als Schütze in die Stadt geflogen worden, da fehlten Leute.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 22. November 1942 war die 6. Armee eingeschlossen, zwischen 195.000 und 300.000 Mann. Göring hatte fünfhundert Tonnen am Tag versprochen. Am 19. Dezember flogen 154 Maschinen 289 Tonnen hinein, mehr als an jedem anderen Tag. Der Durchschnitt lag bei 94. In der ersten Woche waren von 350 Tonnen nur 14 Verpflegung.
> Pitomnik war der einzige gut ausgerüstete Platz im Kessel. An seinen Rändern lagen Wracks, und an der Bahn lagen die Verwundeten. Mitgenommen wurde vor allem, wer noch gehen konnte.
> Dass in den Kisten auch Unbrauchbares lag, erzählen viele, die dabei waren. Eine Liste dazu haben wir nicht gefunden. Die Orden, das Benzin aus den eigenen Tanks, Bommel, Wrede und Leutnant Hoffer sind erfunden.
` },
{ id: 'taz42', ort: 'Tazinskaja', art: 'fest', zeit: '1942-12-24', bei: 'stal', t: `
@ zelt nacht +tisch | bommel42 l +kerze | ofen 58 92 s70 | pjotr42 ml muede | du r leder pelzmuetze
> Heiligabend, fünf Uhr früh. Bommel hat aus Draht und Klopapier einen Baum gebaut. Pjotr hat dafür einen Stern aus einer Konservendose geschnitten, einen mit fünf Zacken. Bommel hat ihn angesehen und eine sechste dazugebogen, dann eine wieder weg.
> Pjotr ist Kriegsgefangener, seit September bei euch. Er wärmt die Motoren mit einem Blechofen vor, sonst springt bei dieser Kälte nichts an. Er hinkt, weil einer von den Eigenen auf ihn geschossen hat. Von welchen Eigenen, das sagt er nicht.
bommel42: Seit zwei Tagen hört man im Norden Artillerie. Und keiner darf räumen. Befehl vom Reichsmarschall.
pjotr42: Nicht Artillerie. Panzer. Ich höre Ketten. Mein Bruder hat gebaut, in Charkow.
! taz42
:heim
@ flugplatz schnee | ju52 66 62 s150 boden steht | [hier.taz_mech ? bommel42 l muede | soldat l weit] | du mr leder barhaupt
-> drueben
:not
@ schnee | ju52 60 66 s140 boden steht | [hier.taz_mech ? bommel42 l muede | soldat l weit] | du mr leder barhaupt
> Ihr geht in der Spur eines Schlittens nach Südwesten. Gegen Mittag kommt euch eine Kolonne entgegen, die von nichts weiß. Sie bringen Christbäume nach Tazinskaja, vierhundert Stück.
-> drueben
:gefangen
{dann gefangen = 1, nerven +2}
@ schnee nacht | panzer 66 76 s120 | rotarmist l +gewehr | bommel42 m hebt | du mr hebt leder
> Der Mann auf dem Turm ist höchstens zwanzig und genauso erschrocken wie ihr. Er zeigt auf Bommels Handschuhe. Bommel zieht sie aus und gibt sie ihm. Der Mann schüttelt den Kopf. Er hat gemeint, Bommel solle sie anziehen.
> Neben der Bahn brennt das Verpflegungslager. Pjotr steht bei zwei Offizieren und redet schnell. Einer von ihnen hält eine Pistole an der Seite. Dann zeigt Pjotr auf dich, und du weißt nicht, was er sagt. Man bringt dich nicht an die Mauer, sondern zu den Lastwagen.
-> nachwort
:bruch
{dann verwundet +1}
@ schnee | ju52 60 66 s140 boden kaputt | [hier.taz_mech ? bommel42 l muede | soldat l weit] | du mr leder barhaupt
> Sie liegt in einer Senke, vierzig Kilometer westlich, mit einem halben Flügel. Eine Kolonne liest euch auf, die von nichts weiß. Sie bringen Christbäume nach Tazinskaja, vierhundert Stück. Die Bäume werfen sie ab, damit ihr Platz habt.
:drueben
{wenn hier.taz_zwei}{dann gerettet +1}
{wenn hier.taz_pjotr}{dann gerettet +1, ruf_truppe +1, folge pjotr46 1945-07..1947}
{wenn hier.taz_ohnepj}{dann schuld +2, nerven +1, folge pjotr_muetze 1946-06..1955}
{wenn hier.taz_leer}{dann schuld +3, nerven +2}
> In Nowotscherkassk landen den ganzen Morgen Maschinen, mit offenen Türen, mit Ästen im Fahrwerk, zwei auf derselben Bahn gegeneinander. Von hundertachtzig fehlt am Mittag fast ein Drittel. Es fehlt auch alles, was in Tazinskaja lag: das Brot für eine Viertelmillion Mann.
{wenn hier.taz_zwei}> Die beiden Helferinnen heißen Uschi und Grete, neunzehn und zwanzig. Uschi hat in der Aufregung den Telefonhörer mitgenommen. Sie hält ihn noch in der Hand, und ein Stück Kabel hängt daran.
{wenn hier.taz_leer}> Du steigst aus und gehst um die Maschine herum. Neben der Tür sind im Eis zwei Kratzer, dicht nebeneinander, wie von Fingern. Sie können auch von etwas anderem sein.
{wenn hier.taz_ohnepj}> Der Blechofen ist noch an Bord, Pjotr hat ihn in der Nacht hineingestellt, damit er nicht einfriert. Bommel macht ihn auf. Er ist noch warm.
{wenn !hier.taz_pjotr}-> nachwort
@ flugplatz schnee | feldwebel l +buch | pjotr42 m muede | du mr leder barhaupt
feldwebel: Der da gehört nicht zur Besatzung. Gefangene kommen in das Sammellager hinter dem Bahnhof.
> Hinter dem Bahnhof ist ein Acker mit Draht. Pjotr sieht dich nicht an. Er sieht den Ofen an, als überlege er, wer ihn jetzt anheizt.
?? Der Feldwebel hält den Bleistift über die Liste. Was sagst du?
? „Der gehört zum Ofen. Und ohne Ofen fliegt hier niemand.“ {akte +1, ruf_grund +1, pjotr_ofen}
?> Der Feldwebel denkt darüber nach. Dann schreibt er in die Spalte Gerät: Ofen, einer, mit Zubehör. Pjotr fragt Bommel später, was Zubehör heißt, und lacht zum ersten Mal, so dass man es hört.
? Nichts. Befehl ist Befehl. {schuld +2}
?> Pjotr nickt, als habe er es dir schon vorher ausgerichtet bekommen. Er zieht die Handschuhe aus, die Bommel ihm geschenkt hat, und legt sie auf den Ofen. „Dir wird kalt“, sagt er.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am Morgen des 24. Dezember 1942 stand das sowjetische 24. Panzerkorps auf dem Flugplatz Tazinskaja, von dem aus Stalingrad versorgt wurde. Göring hatte verboten, ihn zu räumen. Im Durcheinander kamen rund 124 Maschinen heraus, je nach Quelle blieben zwischen 46 und über 70 zurück. Panzer fuhren in die Leitwerke, Flugzeuge stießen am Boden zusammen. General Fiebig flog als einer der Letzten.
> Hunderttausende sowjetische Kriegsgefangene und Zivilisten mussten für die Wehrmacht arbeiten, viele, weil sie im Lager sonst verhungert wären. Die Sowjetunion behandelte sie danach als Verräter. Pjotr, Bommel, die beiden Helferinnen und die Christbäume sind erfunden.
` },
{ id: 'gelb42', ort: 'El Alamein', art: 'fest', zeit: '1942-09-30', bei: 'afr', t: `
@ wueste +sand | me109 62 62 s140 boden steht | flieger l hemd schirm | mars42 ml hemd barhaupt lacht | du r hemd schirm
> Seit gestern stehen neue Maschinen auf dem Platz, das neueste Muster. Hauptmann Marseille wollte seine alte behalten. Ein Feldmarschall hat angerufen. Jetzt steht auf der neuen eine gelbe Vierzehn, die Farbe ist noch weich.
> Er ist zweiundzwanzig, Berliner und hat hundertachtundfünfzig Abschüsse, mehr als irgendwer im Westen. Seit vier Wochen schläft er kaum noch. Man sieht es an den Händen. Vor seinem Zelt sitzt Mathias, so nennen sie ihn, ein schwarzer Soldat aus Südafrika, der bei Tobruk gefangen wurde. Er soll Bursche sein. Meistens sitzen die beiden vor dem Grammophon und reden.
> Heute begleitet ihr Sturzkampfbomber. Kein Engländer lässt sich sehen. Auf dem Rückweg ist es halb zwölf, und ihr redet schon vom Essen.
! gelb42
:heim
@ wueste | me109 62 64 s140 boden steht | flieger l traurig hemd barhaupt | du r hemd barhaupt
-> abend
:gefangen
:bruch
:not
@ wueste | me109 60 66 s140 boden steht | flieger l hemd barhaupt | du r hemd barhaupt
> Mit dem Wagen sind es zwei Stunden bis zum Platz. Der Fahrer hat noch nichts gehört und erzählt die ganze Zeit einen Witz, den Marseille ihm erzählt hat.
:abend
{wenn hier.gelb_gut}{dann ruf_truppe +1, nerven +2}
{wenn hier.gelb_stumm}{dann nerven +3, schuld +1}
{wenn hier.gelb_andere & !hier.gelb_stumm}{dann nerven +2}
{wenn hier.gelb_kreis}{dann ruf_truppe +1}
{wenn hier.gelb_gut}> Seine letzten Minuten bestehen aus deiner Stimme. „Links. Noch etwas. Gut so.“ Der Mann vom Leitstand hat mitgeschrieben und gibt dir den Zettel. Er wüsste nicht, sagt er, wem sonst.
{wenn hier.gelb_stumm}> Du hattest die Taste gedrückt. Im Leitstand haben sie ein Rauschen gehört, elf Sekunden lang, und dann hat ein anderer gesprochen. Niemand macht dir einen Vorwurf. Einer legt dir im Vorbeigehen die Hand auf die Schulter, und das ist schlimmer.
@ wueste abend | grammophon 66 82 s90 | flieger l hemd barhaupt traurig | flieger ml hemd barhaupt | du r hemd barhaupt
> Am Abend spielt jemand auf seinem Grammophon eine Platte, die er den ganzen Sommer gespielt hat. Danach noch einmal. Mathias dreht die Kurbel. Er weint nicht, er sieht nur sehr genau auf die Nadel.
offizier: Morgen kommt einer von der Propaganda. Er will wissen, wie der Stern von Afrika gefallen ist. Im Kampf wäre es ihm lieber.
?? Ihr sitzt alle da, und alle wissen, dass ein Motor gebrannt hat, den vorher keiner prüfen durfte. Was sagst du dem Mann morgen?
? „Er hatte Rauch in der Kabine. Schreiben Sie das.“ {ruf_truppe +1, ruf_partei -1}
?> Er schreibt es auf. In der Zeitung steht dann: „Unbesiegt vom Feind.“ Das ist nicht einmal falsch.
? „Schreiben Sie, was Sie wollen.“ {nerven +1}
?> Er schreibt, was er will. Mathias bekommt in dem Artikel einen Satz: Auch der treue Diener habe geweint. Mathias lässt ihn sich übersetzen und fragt, wer gemeint sei.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Hans-Joachim Marseille starb am 30. September 1942. Seine neue Bf 109 G-2 fing ohne Feindeinwirkung an zu qualmen. Er ließ sich blind nach Westen führen, bis die weiße Moschee von Sidi Abdel Rahman unter ihm lag. Beim Aussteigen schlug er gegen das Leitwerk, der Fallschirm öffnete sich nicht. Seine letzten Worte sind nur sinngemäß überliefert.
> Mathew Letuku, den die Deutschen Mathias nannten, war ein südafrikanischer Soldat, bei Tobruk gefangen. Marseille und er wurden Freunde, so haben es viele erzählt, auch er selbst. Von einem Schwarzen, der als Gefangener in dieser Wehrmacht diente, wissen wir trotzdem fast nur, was andere über ihn sagten. Er starb 1984.
> Geführt haben Marseille seine Rottenflieger. Dass Hannes dabei war, der Mann von der Propaganda und sein Artikel sind erfunden.
` },
{ id: 'palm43', ort: 'Kap Bon', art: 'fest', zeit: '1943-04-18', bei: 'tun', t: `
@ flugplatz abend | ju52 66 62 s150 boden steht | reiter43 l | adam43 ml +gewehr | du r leder barhaupt
> Palmsonntag. Von Tunesien sind noch zwei Städte und ein Kap übrig. Jeden Tag fliegt ein Schwarm Transporter mit Benzin hinüber und mit Menschen zurück. Seit zwei Wochen warten Amerikaner und Engländer über dem Wasser darauf.
reiter43: Neunzehn, Herr Hauptmann. Lauter Leute mit einem gelben Schein. Panzerschlosser, Funker. Am Zaun stehen noch zweitausend ohne Schein.
adam43: Ist es weit?
held: Eine Stunde. Wenn man uns lässt.
> Er nickt, als wäre das eine gute Antwort, und hängt sein Gewehr um. Jemand hat ihm gesagt, im Flugzeug könne man die Scheiben herausnehmen.
! palm43
:strand
{dann ruf_truppe +1, akte +1, gerettet +3, folge adam46 1946-06..1950}
@ strand abend | ju52 64 70 s150 boden steht | reiter43 l | adam43 ml +gewehr froh | du mr leder barhaupt
> Ihr sitzt im warmen Sand und zählt den Rauch. Nach und nach kommen Leute aus dem Wasser, erst ein paar, dann keine mehr. Ein tunesischer Fischer bringt einen Krug und fragt nichts.
> Am nächsten Tag will ein Oberst wissen, warum deine Maschine heil ist. Du hast den Verband ohne Befehl verlassen. Es gibt aber niemanden mehr, der den Befehl gegeben hat.
-> frage
:heim
{dann gerettet +3, nerven +1, folge adam46 1946-06..1950}
@ flugplatz nacht | ju52 64 64 s150 boden steht | reiter43 l muede | adam43 ml | du mr leder barhaupt
> In Trapani stehen Krankenwagen am Rand der Bahn, zwanzig Stück, mit offenen Türen. Man hatte fünfundsechzig Maschinen angemeldet. Die Fahrer warten bis Mitternacht. Dann macht einer nach dem anderen die Türen wieder zu.
-> frage
:wasser
{dann verwundet +1, nerven +2}
@ meer nacht | reifen 56 84 s90 | reiter43 l muede barhaupt | du mr muede barhaupt
> Als es hell wird, sind von neunzehn noch acht da. Reiter hat den Reifen nicht losgelassen, er muss ihm aus den Armen genommen werden. Adam ist nicht dabei. Er konnte nicht schwimmen und hatte es keinem gesagt, weil er sich geschämt hat.
:frage
@ buero +schreibtisch | offizier l +brief | du mr leder barhaupt
offizier: Es bleibt dabei. Morgen fliegt der nächste Verband. In Tunis steht eine Viertelmillion Mann.
{wenn hier.palm_strand}?? Reiter und du, ihr seid zwei von wenigen, die beschreiben können, was da oben wartet. Der Offizier hat den Startbefehl vor sich. Was sagst du?
{wenn !hier.palm_strand}?? Du bist einer von wenigen, die beschreiben können, was da draußen wartet. Der Offizier hat den Startbefehl vor sich. Was sagst du?
? „Bei Nacht. Oder gar nicht.“ {akte +1, ruf_truppe +1}
?> Er hört zu und schreibt mit. Dann ruft er jemanden an, und dann hört er selbst zu. Am nächsten Tag fliegt wieder ein Verband, bei Sonne. Erst als am 22. April auch die großen mit den sechs Motoren ins Wasser fallen, eine nach der anderen, fliegt man nur noch bei Nacht. Der Offizier hebt deinen Zettel auf.
? Nichts. Du fragst nur, um wie viel Uhr. {nerven +1, ruf_partei +1}
?> „Um dieselbe Zeit“, sagt er. Er schiebt dir die Liste hin und einen Stift, der nicht schreibt. Er merkt es erst, als du schon unterschrieben hast.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am Abend des 18. April 1943 flogen rund 65 Ju 52 mit gut zwanzig Begleitjägern dicht über dem Wasser von Tunis nach Sizilien. Vor Kap Bon trafen sie auf 47 amerikanische P-40 und zwölf Spitfires. Die Hälfte der Transporter wurde abgeschossen oder musste an den Strand, manche Quellen nennen mehr als fünfzig. Die Fluggäste schossen mit Gewehren aus den Fenstern. Am 22. April fielen dort auch 16 bis 21 der sechsmotorigen Me 323, beladen mit Benzin.
> Am 13. Mai 1943 kapitulierten in Tunesien rund 240.000 deutsche und italienische Soldaten.
> Reiter, Adam und der Offizier sind erfunden.
` },
{ id: 'roehren43', ort: 'Barmen', art: 'fest', zeit: '1943-05-29', bei: 'njr', t: `
@ flugplatz nacht | bf110 46 64 s170 boden steht | dahl43 l | du mr leder haube
> Vorn an der Maschine sitzt jetzt ein Drahtgestell mit zweiunddreißig Stäben. Der Kommandeur nennt es Matratze. Drinnen sitzt Unteroffizier Dahl hinter dir und liest es ab: drei kleine Röhren, drei grüne Striche. Wo ein Bomber fliegt, zuckt eine Zacke.
dahl43: Eine sagt, wie weit. Eine sagt, wie hoch. Eine sagt, links oder rechts. Man braucht gar nicht mehr hinauszusehen, Herr Hauptmann.
held: Und das können Sie?
dahl43: Ich bin Weber. Aus Barmen. Ich habe zwölf Jahre lang auf drei Fäden gleichzeitig geachtet.
> Er hat ein Foto neben die mittlere Röhre geklemmt. Seine Frau Hanni, auf einem Balkon, mit einem Wellensittich.
! roehren43
:heim
@ flugplatz nacht | bf110 46 64 s170 boden steht | dahl43 l muede barhaupt | du mr leder barhaupt
-> morgen
:not
@ land nacht | bf110 46 68 s160 boden steht | dahl43 l muede barhaupt | du mr leder barhaupt
-> morgen
:gefangen
:bruch
{dann verwundet +1}
@ lazarett nacht | dahl43 l verband barhaupt | du r verband
:morgen
{wenn hier.roehr_ab}{dann siege +1, gemeldet +1}
{wenn hier.ab >= 2}{dann siege +1, gemeldet +1}
{wenn hier.roehr_drueber}{dann nerven +2, ruf_truppe +1, akte +1}
{wenn hier.roehr_weiter}{dann nerven +2, schuld +1}
{dann folge dahl46 1946-03..1950}
> Es war nicht Düsseldorf. Es war Barmen. In einer Viertelstunde haben sie dort das halbe Tal angezündet, und das Feuer hat sich seine Luft durch die Straßen geholt, so stark, dass es die Leute hineinzog.
{wenn hier.roehr_drueber}> Das Foto klemmt nicht mehr neben der mittleren Röhre. Dahl hat es in der Hand. Er sagt, von oben erkenne man eine Straße an den Laternen, und die hätten nicht gebrannt.
{wenn hier.roehr_weiter}> Dahl steigt aus, klappt den Deckel über die Röhren und dreht beide Verschlüsse zu, wie es im Handbuch steht. Dann bleibt er vor der Tragfläche stehen und fragt, ob du ihm sagen kannst, wo Osten ist.
@ buero | offizier l +brief | dahl43 m muede barhaupt | du r leder barhaupt
offizier: Sonderurlaub gibt es, wenn der Tod bestätigt ist. Er ist nicht bestätigt. Es ist dort niemand mehr da, der ihn bestätigen könnte.
?? Dahl steht neben dir und sagt nichts. Heute Abend fliegt ihr wieder, und ohne den Mann an den Röhren findest du nachts keinen. Was tust du?
? „Er hat Fieber. Vier Tage. Ich habe es selbst gemessen.“ {ruf_truppe +2, akte +1, dahl_urlaub}
?> Nach vier Tagen ist er wieder da, mit Ruß in den Ohren. „Da steht nichts mehr, wo man klingeln könnte“, sagt er. Er hat mit Kreide an eine Mauer geschrieben: Hanni, ich lebe. Paul. Es standen noch zweihundert andere Namen darauf.
? „Er bleibt. Ich brauche ihn heute Abend.“ {schuld +2}
?> „Jawohl“, sagt Dahl. Er sagt an diesem Abend alle Zahlen richtig an. Das Foto steckt wieder neben der mittleren Röhre, mit der Rückseite nach vorn.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In der Nacht auf den 30. Mai 1943 warfen 719 Bomber ihre Last auf Barmen, den östlichen Teil von Wuppertal. Es entstand ein Feuersturm, rund 3.400 Menschen starben in einer Nacht. Knapp vier Wochen später traf es Elberfeld, den westlichen Teil.
> Das Lichtenstein-Gerät zeigte sein Ziel auf drei kleinen Röhren und sah etwa vier Kilometer weit. Dass Angehörige mit Kreide an die Ruinen schrieben, wer lebte und wo, gab es in jeder zerstörten Stadt.
> Dahl, Hanni und der Flug über das Tal sind erfunden.
` },
{ id: 'nina42', art: 'folge', zeit: '1942-11..1946', bei: 'haft', wenn: 'nina.lebt & bei.osten', t: `
@ kueche nacht +tisch | nina l +glas | du r muede
> Die Küche ist nachts der einzige Raum im Lager, in dem keiner zuhört. Nina kommt spät, allein, mit einer Flasche und zwei Gläsern. Du sollst Kartoffeln schälen, während sie redet. Dann sieht es nach Arbeit aus.
nina: Sie haben mich nie gefragt, was ich im Krieg mache.
held: Ich dachte, das darf ich nicht.
nina: Dürfen Sie auch nicht. Schälen Sie weiter. Mein Regiment besteht aus Frauen. Alle. Pilotinnen, Navigatorinnen, die Mädchen, die die Bomben anhängen. Wir fliegen Schulflugzeuge aus Sperrholz, bei Nacht, ohne Fallschirm. Ihre Leute haben ein Wort für uns. Sie nennen uns Hexen.
> Sie sagt es, als hätte ihr jemand ein Kompliment gemacht, von dem sie noch nicht weiß, ob sie es annehmen soll.
nina: Am Terek, im Oktober. Ich habe es noch niemandem erzählt. Sie sind der Einzige hier, der weiß, wie es sich anhört, wenn man oben den Motor abstellt.
! nina42
:gefangen
:not
:bruch
:heim
@ kueche nacht +tisch | nina l | du r muede
{wenn hier.nina_weg}{dann nerven +1, nina.bez +1}
{wenn hier.nina_lockt}{dann nina.bez +1}
{wenn hier.nina_lockt}nina: Man muss nur sitzen bleiben. Mehr ist es nicht. Sitzen bleiben, während sie auf einen schießen, damit sie nicht auf die andere schießen. Ich glaube, das kann nicht jeder.
{wenn hier.nina_weg}nina: Neun Sekunden. Fünfzehn waren ausgemacht. Klawa hat laut gezählt, darum weiß ich es so genau. Es steht nicht im Bericht. Im Bericht steht: Feindliche Flak.
{wenn hier.nina_behalten}nina: Zwei Bomben zurückgebracht. Unten hat man mir eine Rede gehalten, über den Wert von zweihundert Kilo Stahl. Klawa hat danach gefragt, was wir beide wiegen.
?? Sie schenkt nach und sieht zu, wie du eine Kartoffel zu Ende schälst. Sie wartet auf etwas. Was sagst du?
{wenn hier.nina_weg}? „Ich wäre nach fünf weggeflogen.“ {nina.bez +2, nerven -1}
?> Sie dreht das Glas um, stellt es auf den Tisch und legt die Hand darauf. „Das ist gelogen“, sagt sie. „Aber es ist freundlich gelogen.“
{wenn !hier.nina_weg}? „Ich habe Sie gehört. In Lipezk. Sie sind immer geblieben.“ {nina.bez +2, nerven -1}
?> Sie lacht kurz. „In Lipezk musste ich“, sagt sie. „Es war mein Auftrag.“ Dann schenkt sie dir ein.
? „Warum erzählen Sie das mir?“ {nina.bez +1, wissen +1}
?> „Weil Sie morgen keiner fragt“, sagt sie. „Und weil Sie es verstehen. Das ist das Schlimme an diesem Krieg. Am besten verstehen mich die, auf die ich werfe.“
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Das 588. Nachtbomberregiment bestand ganz aus Frauen, von der Kommandeurin bis zur Wartin. Es flog ab Juni 1942 mit Doppeldeckern aus Holz und Stoff, die Polikarpow vor dem Krieg für Flugschüler gebaut hatte. Meistens flogen zwei zusammen: Eine zog die Scheinwerfer auf sich, die andere stellte den Motor ab und glitt zum Ziel. Bis 1944 hatten sie keine Fallschirme. In mehr als 23.000 Einsätzen fielen je nach Zählung rund dreißig Frauen. Die Deutschen nannten sie Nachthexen.
> Nina, Klawa, Sonja und Ira sind erfunden, auch der Weg einer Fliegerin in ein Gefangenenlager. Die Frauen dieses Regiments waren meist um die zwanzig.
` },
{ id: 'taxi42', ort: 'Hamble', art: 'fest', zeit: '1941-12-01..1941-12-20', bei: 'ata42', wenn: 'held.fliegt', t: `
@ flugplatz | cub 64 62 s140 boden steht | muriel41 l +buch | joan41 ml lacht | du r leder barhaupt
> Morgens bringst du mit der alten Anson ein Dutzend Pilotinnen zu den Fabriken, und jede steigt dort in ein fabrikneues Flugzeug. Abends sammelst du sie wieder ein, von Plätzen, die auf keiner Karte stehen. Sie nennen dich den Taxifahrer. Es gibt schlechtere Namen, du hattest einige davon.
> Kein Funk, keine Waffen, und im Dezember um halb sechs kein Licht mehr. Wer dann noch oben ist, kommt nicht mehr herunter, jedenfalls nicht so, wie er wollte.
muriel41: Fünf stehen auf der Liste, Hannes. Und um sechs gibt es Pudding.
! taxi42
:gefangen
:not
@ land nacht | muriel41 l | joan41 ml | du mr leder barhaupt
-> spaet
:bruch
{dann verwundet +1}
@ lazarett nacht | muriel41 l | du r verband
> Muriel hat den Pudding mitgebracht, in einer Fliegerhaube.
-> spaet
:heim
{wenn hier.taxi_halina}@ messe nacht +tisch | muriel41 l | joan41 ml | halina41 m muede | du r leder barhaupt
{wenn !hier.taxi_halina}@ messe nacht +tisch | muriel41 l | joan41 ml | du r leder barhaupt
:spaet
{wenn hier.taxi_halina}{dann gerettet +1, ruf_truppe +1, folge halina47 1946-06..1950}
{wenn hier.taxi_gemeldet}{dann gerettet +1, folge halina47 1946-06..1950}
{wenn hier.taxi_heim}{dann schuld +1}
{wenn hier.taxi_nichts}{dann nerven +1}
{wenn hier.taxi_halina}> Halina sitzt mit dem Bein auf einem Stuhl und isst Muriels Pudding. Sie war vor dem Krieg die jüngste Fluglehrerin in Warschau. Bis eben hat sie nie neben dir gesessen, wenn es sich vermeiden ließ.
{wenn hier.taxi_halina}halina41: Sie sind Deutscher. Ich habe Sie im Farn an der Stimme erkannt. Ich habe kurz überlegt, ob ich das Feuerzeug ausmache.
{wenn hier.taxi_gemeldet}> Um neun ruft Lyndhurst an: Ein Förster hat sie gefunden, mit Muriels Zahlen vom Unterarm. Knöchel gebrochen, sonst nichts. Sie lasse fragen, wer der Idiot gewesen sei, der im Dunkeln so tief geflogen ist. Und sie lasse danken.
{wenn hier.taxi_heim | hier.taxi_nichts}> Um neun ruft niemand an. Um zehn auch nicht. Am Morgen findet ein Junge auf dem Schulweg die Spitfire. Halina sitzt daneben, in ihren Fallschirm gewickelt. Sie lebt, zwei Zehen lebten die Nacht über nicht mit. Das Feuerzeug ist leer.
{wenn hier.taxi_heim | hier.taxi_nichts}{dann folge halina47 1946-06..1950}
?? Joan holt das große Buch, in dem steht, wer wann zurück war. In deine Zeile muss hinein, warum es heute so spät geworden ist, und im Haus liest das Buch jeder. Was schreibst du?
? „Umweg.“ {ruf_truppe +1}
?> Joan liest es und schreibt darunter: „Der schönste.“ Am nächsten Morgen haben alle, die mit dir fliegen, ein Feuerzeug dabei, auch die Nichtraucherinnen.
? „Eine zu wenig gezählt.“ {wissen +1, nerven +1}
?> Muriel macht daraus eine Regel. Von da an hängt am Schlüsselbrett eine Tafel mit Namen, und die Anson fliegt erst zurück, wenn bei jedem ein Haken steht.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die Air Transport Auxiliary brachte in diesem Krieg 309.000 Flugzeuge von den Fabriken zu den Verbänden, ohne Funk und nach Sicht. In ihr flogen gut 1.300 Leute aus vielen Ländern, 168 von ihnen Frauen, drei davon Polinnen. In Hamble war von Herbst 1941 an eine Gruppe nur aus Frauen. Mehr als 170 Menschen kamen dabei um, die meisten durch schlechtes Wetter. Seit 1943 bekamen die Frauen denselben Lohn wie die Männer.
> Eine Anson sammelte sie abends wieder ein. Dass in England auch im Winter die Sommerzeit galt, erklärt, warum es im Dezember erst gegen sechs dunkel ist.
> Muriel, Joan, Halina und ein deutscher Taxipilot sind erfunden.
` },
{ id: 'karte43', ort: 'Lincolnshire', art: 'fest', zeit: '1943-03-02..1943-03-26', bei: 'ata43', wenn: 'held.fliegt & lene.lebt', t: `
@ flugplatz | lancaster 66 60 s170 boden steht | farrow43 l +buch | du r leder barhaupt
> Eine Lancaster kommt aus der Reparatur und muss zurück zu ihrem Platz. Zu ihr gehören sieben Mann, überführt wird sie von zweien: einem, der fliegt, und einem, der auf die Motoren achtet. Miss Farrow achtet auf die Motoren. Sie ist vierundzwanzig, hat an einer Universität Brücken berechnet und spricht mit den Maschinen, aber nur, wenn sie glaubt, dass du es nicht hörst.
farrow43: Sie hat elf Fahrten hinter sich. Hinten haben sie einen neuen Boden eingebaut und frisch gestrichen. Man riecht noch, was darunter war.
held: Wohin fliegt sie danach?
farrow43: Das fragen wir nicht. Wir liefern sie nur ab.
! karte43
:gefangen
:bruch
:not
> Ein Platz, der nicht auf eurem Zettel steht. Am nächsten Morgen holt jemand anders sie ab.
:heim
@ flugplatz abend | lancaster 66 60 s170 boden steht | farrow43 l | tommy ml leder haube0 | tommy 46 weit leder haube0 | du r leder barhaupt
{wenn hier.karte_rueck}{dann nerven +2, wissen +1}
{wenn hier.karte_ein}{dann zielkarte @Berlin #zielkarte, nerven +1, akte +1}
{wenn hier.karte_schrift}{dann nerven +1, folge karte46 1945-09..1949}
> An der Tür steht schon die Besatzung. Der Älteste ist zweiundzwanzig. Der Heckschütze hat eine Thermosflasche und einen Stoffhasen unter dem Arm, und der Pilot bedankt sich bei euch, als hättet ihr ihm ein Fahrrad geliehen.
{wenn hier.karte_rueck}> Der mit der Kartentasche klettert als Erster hinein. Du siehst durch das kleine Fenster, wie er etwas unter dem Tisch hervorzieht, es ansieht und wieder faltet, an denselben Stellen.
{wenn hier.karte_ein}> Der mit der Kartentasche sucht etwas unter dem Tisch. Er flucht leise. Er werde sich eine neue holen müssen, sagt er, und die sei genauso.
{wenn hier.karte_schrift}> Der mit der Kartentasche klettert als Erster hinein. Durch das kleine Fenster siehst du, wie er liest. Er liest es zweimal. Dann hebt er den Kopf und sieht hinaus, genau zu dir, und du kannst nicht erkennen, was er denkt.
@ messe abend +tisch | farrow43 l +glas | du r leder barhaupt
farrow43: Wie alt ist sie? Ihre Schwester, die mit dem zweiten Stock.
?? In der Nacht fliegen sie. Man hört es bis hier, wie sie über euch hinwegziehen, einer nach dem anderen, zwanzig Minuten lang. Miss Farrow sieht dich an. „Wir können morgen auch etwas anderes überführen“, sagt sie. „Schulflugzeuge. Es fragt keiner.“ Was antwortest du?
? „Nein. Weiter Lancasters.“ {ruf_truppe +1, nerven +2, schuld +1}
?> „Gut“, sagt sie. „Ich auch.“ Ihr Bruder ist im November über Hamburg geblieben. Sie erzählt es, als wäre es eine Frage der Statik.
? „Schulflugzeuge.“ {nerven +1, ruf_truppe -1}
?> Am nächsten Tag stehen auf eurem Zettel zwei gelbe Tiger Moths. Keiner sagt etwas. In der Kantine rückt jemand ein Stück zur Seite, damit du dich setzen kannst, und du weißt nicht, wie es gemeint ist.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die ATA überführte auch viermotorige Bomber, meist mit nur zwei Leuten an Bord, einem zum Fliegen und einem für die Motoren. Einige der Bordingenieure waren Frauen. Die Besatzungen, die auf die Flugzeuge warteten, waren im Schnitt zweiundzwanzig. Von 125.000 Männern im britischen Bomberkommando fielen 55.573.
> Die Zielkarten zeigten die Städte in Ringen und groben Farben, so wie sie nachts im Radarbild oder im Feuerschein aussahen. In der Nacht auf den 2. März 1943 traf Berlin der bis dahin schwerste Angriff. Es folgten hunderte. Wie viele Gehörlose die Sirene verschliefen, hat niemand gezählt.
> Miss Farrow, die Karte und der Satz darauf sind erfunden.
` },
{ id: 'strahl43', ort: 'Lechfeld', art: 'fest', zeit: '1943-05-24..1943-05-30', bei: 'test43', t: `
@ halle | me262 64 72 s170 boden steht | zirngibl43 l | du r leder haube
> Auf Papier heißt sie Me 262. Unter den Flächen hängen zwei Rohre, vorn und hinten offen. Innen brennt es, und hinten kommt es heraus. Der Triebwerksmeister Zirngibl erklärt es allen, indem er einen Luftballon aufbläst und loslässt.
zirngibl43: Fünfundzwanzig Stunden, dann ist so ein Rohr verbraucht. Wenn einer den Hebel reißt, sind es fünfundzwanzig Sekunden.
held: Und beim Start?
zirngibl43: Sie sitzt auf dem Schwanz, und der Strahl geht in den Boden. Das Ruder kriegt keine Luft. Da hat sich einer etwas ausgedacht, letzten Sommer. Mitten beim Rollen, bei hundertachtzig, tritt man auf die Bremse. Ganz kurz. Dann verneigt sie sich.
held: Wer denkt sich so etwas aus?
zirngibl43: Einer, der das Ende der Bahn gesehen hat.
! strahl43
:gefangen
:not
{dann verwundet +1}
@ land | me262 46 74 s170 boden steht | zirngibl43 l | du mr leder barhaupt
-> bericht
:bruch
{dann verwundet +1}
@ lazarett | zirngibl43 l | du r verband
-> bericht
:heim
@ halle | me262 46 72 s190 boden steht | zirngibl43 l | du mr leder barhaupt
:bericht
{wenn hier.strahl_neben}{dann akte +1, folge neben46 1945-07..1950}
{wenn hier.strahl_aus}{dann nerven +1}
{wenn hier.strahl_tritt}{dann kunst +1}
{wenn hier.strahl_neben}> Drei Wochen später liegt in Berlin ein Funkspruch: Die Engländer haben ein Foto. Es zeigt ein Flugzeug ohne Propeller, etwas verwackelt, und einen Piloten, der die Hand hebt. Man fragt dich, ob du das warst. Es gibt zurzeit nur vier Leute, die es sein können.
{wenn hier.strahl_weg}> Am Abend fragt der Turm, warum du nicht wenigstens einmal nah herangeflogen bist. Verstehen, sagt er, könne er es ja. Aber dreihundert Kilometer schneller als alles andere, und dann hinter einer Wolke.
{wenn hier.strahl_aus}> Zirngibl schraubt das linke Rohr auf und hält dir eine Schaufel hin, so groß wie ein Daumen, blau angelaufen. „Die merkt sich jede Handbewegung“, sagt er.
@ messe +tisch | zirngibl43 l +glas | offizier ml +buch | du r leder barhaupt
offizier: Nächste Woche kommt der General der Jagdflieger noch einmal. Er will hören, was Sie sagen. Er selbst hat gesagt, es sei, als ob ein Engel schiebt.
?? Zirngibl sieht in sein Glas. In seinem Werk in Augsburg schlafen seit dem Frühjahr Männer in gestreiften Jacken hinter Draht. Sie bauen die Rümpfe. Er hat es dir vorhin gesagt, leise, unter der laufenden Turbine. Was sagst du dem General?
? „Sie ist das beste Flugzeug, das ich je geflogen habe.“ {ruf_presse +1, orden +1}
?> Es ist die Wahrheit. Der General strahlt wie ein Junge. Zirngibl steht auf und geht nach seinen Rohren sehen, obwohl sie längst kalt sind.
? „Sie ist das beste Flugzeug, das ich je geflogen habe. Fragen Sie einmal, wer sie baut.“ {wissen +2, akte +2, ruf_grund +1, messer_frage}
?> Es wird sehr höflich still. „Das ist nicht mein Bereich“, sagt der General. Zirngibl bringt dir am nächsten Tag die blaue Schaufel, eingewickelt in ein Taschentuch. Innen hat jemand etwas eingeritzt, eine Nummer und drei Buchstaben.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 18. Juli 1942 flog die Me 262 in Leipheim zum ersten Mal nur mit Strahltriebwerken. Weil sie noch ein Spornrad hatte, kam ihr Heck beim Start nicht hoch, bis der Pilot Fritz Wendel mitten im Rollen kurz auf die Bremse trat. Adolf Galland, General der Jagdflieger, flog sie im Frühjahr 1943 und schrieb später, es sei gewesen, als ob ein Engel schiebe.
> Die Messerschmitt-Werke ließen von 1943 an Häftlinge aus den Lagern Dachau, Flossenbürg und Mauthausen für sich arbeiten. Tausende von ihnen starben.
> Zirngibl, das Foto des Aufklärers und das Gespräch in der Messe sind erfunden. Im Mai 1943 war die Maschine noch geheim, die Engländer kannten sie von Luftbildern der Flugplätze.
` },
{ id: 'hundert', zeit: '1941-07-15..1942-10', bei: 'jagd2', wenn: 'siege >= 1', gew: 1, t: `
@ buero +schreibtisch | schreiber l +buch | du r
> Mölders war der Erste mit hundert Abschüssen, im Juli 1941. Man hatte gedacht, achtzig, das war Richthofen, das sei die Grenze. Jetzt [datum >= 1942-05-15 ? kommt alle paar Tage wieder einer dazu, und die Zeitung bringt es auf Seite drei. | reden in jeder Staffel drei Leute davon, wer der Nächste ist.] In der Schreibstube druckt man längere Formulare.
?? Neben dir füllt einer schon die nächste Zeile aus. Was machst du mit deinen eigenen?
? Weiterzählen wie alle. {ruf_presse +1}
?> Das neue Formular reicht bis zweihundert. In einem Jahr drucken sie wieder ein längeres.
? Keinen mehr eintragen lassen. Du hast genug davon. {hundert, ruf_truppe +1}
?> Der Schreiber fragt, ob du krank bist. In deiner Spalte bleibt die Zahl stehen, und nach einer Woche fragt keiner mehr.
` },
{ id: 'kiew', ort: 'Kiew', art: 'fest', zeit: '1941-09-29..1941-09-30', bei: 'osten', wenn: 'bei.flug', t: `
@ flugplatz | storch 64 62 s140 boden steht | grebe41 l +koffer | du r leder haube
> Kiew ist seit zehn Tagen deutsch, und seit fünf Tagen brennt es dort. Man braucht jemanden für einen Kurierflug, mit dem Storch, weil der auf jedem Hof landen kann. Dein Fluggast ist ein Oberzahlmeister mit einer Aktentasche, die er sich ans Handgelenk geschnallt hat.
grebe41: Grebe. Quartierwesen. Anflug bitte nur von Süden. Der Nordwesten der Stadt ist heute gesperrt und morgen auch.
held: Warum?
grebe41: Es steht nicht dabei. Es ist nur dreimal unterstrichen.
! kiew41
:gefangen
:bruch
:not
{dann nerven +1}
:heim
{wenn hier.kiew_schlucht | hier.kiew_gehoert}{dann babyn_jar @Kiew #aufzeichnung, wissen +4, nerven +3}
{wenn hier.kiew_schlucht | hier.kiew_gehoert}-> sehen
@ messe +tisch | grebe41 l +glas | offizier ml | du r leder barhaupt
{wenn hier.kiew_sued}> In der Kantine am Südplatz redet man über den Staub im Nordwesten. Grebe bestellt Tee und rührt darin, obwohl kein Zucker darin ist.
{wenn hier.kiew_reihe}> Von der Straße, auf der sie gingen, spricht in der Kantine am Südplatz niemand, also fragst du. „Umsiedlung“, sagt einer. „Die Juden der Stadt.“ Er sieht dich dabei nicht an. Grebe rührt in seinem Tee, obwohl kein Zucker darin ist.
{wenn hier.kiew_wink}> Du denkst an das Kind, das gewinkt hat. Es trug eine rote Mütze und einen Mantel, der für das nächste Jahr gekauft war.
grebe41: Ab übermorgen habe ich hier Wohnungen für zweihundert Mann. Möbliert, mit Bettwäsche. Fragen Sie mich nicht.
?? Du weißt noch nicht, was da draußen geschieht. Du musst zurückfliegen, allein, und bis zum Dunkelwerden fragt niemand, wo du bist. Was tust du?
? Eine Schleife fliegen und hinuntersehen, bis du es verstehst. {babyn_jar @Kiew #aufzeichnung, kiew_schlucht, wissen +4, nerven +3} -> flug
? Nach Osten abbiegen und auf den Kompass sehen. {babyn_jar_weg @Kiew, wissen +1, schuld +1}
?> Der Kompass stimmt. In der Stadt heißt es beim Kaffee weiter, da draußen werde umgesiedelt. Keiner sieht dich dabei an.
-> nachwort
:flug
@ luft | du l nah seite haube leder
> Vor der Stadt liegt eine Schlucht. Lastwagen, Kleiderhaufen, Mäntel zu Mänteln, Schuhe zu Schuhen, und eine Reihe Menschen, die bis zu den ersten Häusern reicht. Es ist sehr hell, und man hört nichts als den eigenen Motor. Dann nimmst du das Gas weg, und man hört es.
:sehen
@ flugplatz | feldwebel ml nah | du r
> In zwei Tagen erschießen sie dort mehr als dreiunddreißigtausend Juden. Nach der Landung wartet ein Feldwebel auf dich.
feldwebel: Sind Sie über Nord oder Süd gekommen?
held: Süd.
feldwebel: Besser so.
?? Er sieht dich lange an. Was machst du mit dem, was du weißt?
? Es in der Messe erzählen. {babyn_jar_gemeldet ~egon, akte +2, ruf_grund +1}
?> Es wird still. „Das hast du nicht gesehen“, sagt einer. Am nächsten Tag will ein Herr in Zivil wissen, wem du es noch erzählt hast.
? Es niemandem erzählen. {schuld +1}
?> Du schreibst nach Hause, das Wetter sei gut. Nachts siehst du die Reihe wieder. Bei den Häusern hört sie nicht auf.
? Es aufschreiben und nach Hause schmuggeln. {babyn_jar_gemeldet #aufzeichnung, ruf_grund +1}
?> Es werden zwei Seiten, klein gefaltet, im Futter der Haube. Zu Hause liest sie jemand am Küchentisch und legt dann beide Hände darauf.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 28. September 1941 hing in Kiew ein Aushang auf Russisch, Ukrainisch und Deutsch: Alle Juden der Stadt haben sich am nächsten Morgen bis acht Uhr an einer Straßenecke im Nordwesten einzufinden, mit Papieren, Geld und warmer Kleidung. Viele glaubten an eine Umsiedlung, der Güterbahnhof lag in der Nähe.
> In der Schlucht Babyn Jar ermordeten das Sonderkommando 4a, Polizeibataillone und ihre Helfer am 29. und 30. September 33.771 Menschen. Die Zahl steht in ihrem eigenen Bericht. Die Wehrmacht half beim Absperren. Mit der Kleidung der Toten füllte man 137 Lastwagen.
> Bis zum Herbst 1943 wurden dort noch Zehntausende erschossen: Juden, Roma, sowjetische Kriegsgefangene, Kranke. Dass ein Kurierflugzeug darüberflog, ist erfunden, ebenso Grebe und der Feldwebel. Dass es Flieger gab, die es wussten und darüber redeten, steht in den Abhörprotokollen aus England.
` },
{ id: 'udet_tot', art: 'fest', zeit: '1941-11-18..1941-11-25', bei: 'berlin rech', wenn: 'udet.tot', t: `
@ friedhof | sarg 50 82 s90 | oberst 28 | offizier 45 weit | du 74
> Udet sei beim Erproben einer neuen Waffe verunglückt, sagt das Radio. Staatsbegräbnis. In Rechlin weiß jeder, welche Waffen erprobt werden, und es war keine neue dabei. Er hat sich erschossen.
?? Du weißt es, und alle reden vom Unfall. Was tust du?
? Mitgehen, hinter dem Sarg, und schweigen. {wissen +1}
?> Göring geht vorneweg und weint. Mölders sollte neben dem Sarg stehen. Auf dem Flug dorthin ist er abgestürzt.
{wenn karikatur}? Zu Hause bleiben. Du willst die Lüge nicht mittragen. {wissen +1}
?> Du holst das Blatt mit den großen Ohren heraus und lehnst es an die Kaffeekanne.
? Weiterarbeiten, als wäre nichts. {}
?> Um elf stellt jemand den Motor auf dem Prüfstand ab, für eine Minute. Dann läuft er weiter.
` },
{ id: 'he177', ort: 'Rechlin', art: 'fest', zeit: '1942-08-20..1942-09-20', bei: 'rech', t: `
@ halle rauch | glut 60 70 s80 | oberst l reicht +buch | du r
> Der neue Bomber heißt He 177 und hat vier Motoren, von denen man nur zwei sieht. Je zwei stecken Rücken an Rücken in einer Verkleidung und drehen gemeinsam einen Propeller. Das spart Luftwiderstand, und stürzen soll sie auch können. Sie brennt im Stand, beim Start und einmal in der Halle. Die Besatzungen nennen sie Reichsfeuerzeug.
oberst: Berlin verlangt zehn Minuten mit voller Leistung, am Stück. Dann geht sie an die Front. Das Protokoll ist schon ausgefüllt, sehen Sie: „Ohne Beanstandung.“ Es fehlt nur der Flug.
tegeler42: Und die Unterschrift.
> Tegeler ist dein Bordingenieur. Er hat an jede Leitung zwischen den beiden linken Motoren ein Stück Papier gebunden, um zu sehen, welches zuerst braun wird.
! kupplung42
:heim
@ flugplatz rauch | bruch 66 78 s130 | tegeler42 l muede barhaupt | pretz42 ml weit barhaupt | du mr leder barhaupt
-> papier
:gefangen
:not
{dann verwundet +1}
@ land rauch | glut 64 74 s110 | tegeler42 l muede barhaupt | pretz42 ml weit barhaupt | du mr leder barhaupt
> Es brennt zwei Tage. Ein Bauer verlangt Geld für die Rüben, und zwar für gebratene.
-> papier
:bruch
{dann verwundet +2}
@ lazarett | tegeler42 l verband | du r verband
-> papier
:sprung
{dann verwundet +1, nerven +1}
@ bach | fallschirm 66 60 s80 | pretz42 l barhaupt | du mr leder barhaupt
> Du hängst in einer Erle über der Müritz, und unter dir steht Pretz bis zum Bauch im Schilf und fragt, ob du dir den Baum ausgesucht hast.
:papier
{wenn hier.kupp_bleib}{dann ruf_truppe +1}
{wenn hier.kupp_raus}{dann ruf_truppe +1}
{wenn hier.kupp_heiss}> Sechs Minuten hat sie gehalten, oder etwas weniger. Es waren zehn verlangt.
{wenn hier.kupp_fertig}> Zehn Minuten hat sie gehalten. Dass du dazwischen fünfmal das Gas weggenommen hast, steht nirgends, und dass sie in der elften gebrannt hat, zählt nicht. Die elfte war nicht verlangt.
{wenn hier.kupp_hahn}> Der Hahn hat ihr die Hälfte vom Feuer weggenommen. Tegeler schreibt es sich in die Mütze, für den Nächsten.
{wenn hier.kupp_blas}> „Ausblasen geht nicht“, schreibt Tegeler in seine Mütze. „Rieke hat Glück gehabt.“
@ buero +schreibtisch | oberst l reicht +brief | tegeler42 ml weit | du r
> Auf dem Schreibtisch des Obersts liegt das Protokoll, und es ist kein Fleck darauf. „Ohne Beanstandung“. Er schiebt es dir hin und legt den Füller daneben, parallel zur Tischkante.
oberst: Zweihundert sind schon im Bau. Wenn Sie nicht unterschreiben, unterschreibt es ein anderer. Der ist sie dann nur nicht geflogen.
?? In diesen Flugzeugen werden je sechs Mann sitzen, die glauben, dass jemand sie vorher ausprobiert hat. Unterschreibst du?
? Ja. {he177_unterschrift, schuld +1, orden +1, folge brand44 1944-01..1944-05}
?> Sechs Wochen später liegt das nächste Protokoll da. Den Piloten, der darin steht, hast du gekannt.
? Ja, aber du schreibst darunter: „Sie brennt.“ {bericht_he177 #protokoll, ruf_partei -1, ruf_truppe +1}
?> Das Blatt kommt zurück, mit der Bitte, es noch einmal sauber auszufüllen. Du behältst das alte. Tegeler hat ein Stück braunes Papier daran geheftet.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die Heinkel He 177 sollte mit vier Motoren stürzen können wie ein Sturzkampfbomber. Dafür koppelte man je zwei Motoren an einem Propeller. Dazwischen war zu wenig Platz, Öl und Benzin liefen auf heiße Auspuffrohre. Von den ersten Mustern verbrannten mehrere in der Luft. Görings Erprobungsstelle in Rechlin meldete es immer wieder. Im September 1942 strich er die Forderung nach dem Sturzflug, gebaut wurde sie trotzdem weiter, über tausend Stück.
> Tegeler, Pretz, der Oberst und das Protokoll, das schon vor dem Flug ausgefüllt war, sind erfunden.
` },
{ id: 'koeln', ort: 'Köln', art: 'fest', zeit: '1942-05-30', bei: 'nj42', t: `
@ buero nacht +tisch | vogel42 l | brandes41 ml | du r leder barhaupt
> Eine klare Nacht mit einem fast vollen Mond. Leutnant Vogel sitzt vor seinem Tisch aus Glas. Von unten wirft man ihm zwei Lichtpunkte auf die Platte, einen roten und einen blauen: den Feind und dich. Damit führt er dich durch das Dunkel, bis du den anderen siehst. Das geht sehr gut, solange sie einzeln kommen.
vogel42: Das große Gerät an der Küste zählt seit einer Stunde. Es hört nicht auf zu zählen. Sie sagen, es sei kaputt.
brandes41: Und wenn es nicht kaputt ist?
vogel42: Dann habe ich zu wenig Tisch.
! koeln42
:heim
@ flugplatz nacht | bf110 46 64 s170 boden steht | brandes41 l muede | du mr leder barhaupt
-> morgen
:not
@ land nacht | bf110 46 68 s160 boden steht | brandes41 l muede | du mr leder barhaupt
> Ein Acker, Nebel, und im Osten ein Licht, das nicht die Sonne ist.
-> morgen
:gefangen
:bruch
{dann verwundet +1}
@ lazarett nacht | brandes41 l verband barhaupt | du r verband
> Der Verband drückt. Durch das Fenster ist der Himmel rot, und die Schwester sagt, das sei schon seit Stunden so, sie habe gedacht, es werde früh hell.
-> morgen
:frage
@ luft nacht | glut 58 86 s130 | scheinwerfer 88 104 | lancaster 64 26 s90 g150 | du l nah haube leder
> Es ist so hell, dass du das Zifferblatt lesen kannst. Der Dom steht schwarz darin, wie etwas, das man vergessen hat anzuzünden.
?? Du brauchst nicht einmal zu suchen, sie fliegen vor dir durch das Licht. Was tust du?
? Schießen, bis die Trommeln leer sind. {koeln @Köln, koeln_ab, siege +1, gemeldet +1, nerven +2}
?> Er brennt lange, bevor er fällt. Von unten sieht es keiner, dort brennt alles.
? Einem folgen, der schon brennt, bis die Fallschirme aufgehen. {koeln @Köln, koeln_lahmfrei, nerven +1}
?> Es sind vier. In so einer Maschine sitzen fünf.
-> nachwort
:morgen
{wenn hier.koeln_ab}{dann siege +1, gemeldet +1, nerven +1}
{wenn hier.koeln_hin}{dann koeln @Köln, nerven +1, akte +1}
{wenn hier.koeln_raum}{dann nerven +1}
{wenn hier.koeln_lahm}{dann siege +1, gemeldet +1, schuld +1}
{wenn hier.koeln_ab}> Vier Schirme habt ihr gezählt. Am Vormittag bringt ein Gendarm drei junge Engländer auf einem Milchwagen vorbei. Einer fragt dich, sehr höflich, ob du weißt, wo der Vierte ist.
{wenn hier.koeln_raum}> Vierunddreißig habt ihr an euch vorbeifliegen sehen, während ihr im Kreis geflogen seid, wie es Vorschrift ist. Vogel hat sie alle in sein Buch geschrieben, mit Uhrzeit. Daneben steht jedes Mal: Kein Jäger frei.
{wenn hier.koeln_hin}vogel42: Sie waren dreiundfünfzig Minuten von meinem Tisch verschwunden. Ich muss das melden. Sagen Sie mir vorher, ob es schön war.
{wenn hier.koeln_lahm}> Zwei Schirme. Für den Dritten war es zu tief. Brandes schreibt es ins Buch und fragt, ob er bei Bewaffnung einen Strich machen soll.
{wenn hier.koeln_lahmfrei}> „Feind in der Dunkelheit verloren“, hat Brandes geschrieben. Der Kommandeur liest es und sagt, dunkel sei es gestern ja nun wirklich nicht gewesen. Dann blättert er um.
@ ruinen rauch | frau l kopftuch | alte ml +koffer | du r luftwaffe schirm
> Am Montag fährst du nach Köln, in Uniform. Auf den Straßen liegt Glas, so hoch wie Laub. Leute schieben Betten auf Kinderwagen über den Ring. Der Dom steht noch, und eine Frau sieht zuerst ihn an und dann dich.
frau: Wo waren Sie denn heute Nacht?
?? Sie fragt es nicht böse. Sie will es wissen. Hinter ihr hört ein halbes Dutzend Leute auf zu schaufeln. Was sagst du?
? „In der Luft. Wir waren zu wenige.“ {ruf_truppe +1, nerven +1}
?> „Zu wenige“, sagt sie. Sie gibt dir ihre Schaufel. Du gräbst bis zum Abend mit, in der guten Uniform. Ihr findet eine Nähmaschine und eine Katze.
{wenn guernica_stadt | rotterdam | rotterdam_gedreht | coventry | warschau_feuer | wielun_ort}? „Ich habe so etwas schon einmal gesehen. Von oben.“ {wissen +1, nerven +1, akte +1}
?> Es wird still. „Von oben“, sagt ein alter Mann. „Wo denn?“ Du sagst es ihm. Er nickt und schaufelt weiter. Er war im letzten Krieg in Löwen, sagt er nach einer Weile.
? Nichts. Du salutierst und gehst weiter. {schuld +1}
?> Bis zur nächsten Ecke hörst du keine Schaufel. Dann fangen sie wieder an.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In der Nacht auf den 31. Mai 1942 griffen 1.047 britische Bomber Köln an, die größte Luftflotte, die es bis dahin gegeben hatte. Zum ersten Mal flogen sie in einem Strom, alle auf demselben Weg, um die deutsche Nachtjagd zu überrennen. Diese war in Räume aufgeteilt, in denen ein Leitoffizier immer nur einen Jäger führen konnte. Von 43 verlorenen Bombern gingen nur vier auf Nachtjäger.
> In Köln starben 469 Menschen. 12.840 Gebäude wurden beschädigt oder zerstört, 45.000 Menschen hatten kein Dach mehr. Der Dom blieb stehen.
> Leutnant Vogel, Brandes, der lahme Bomber und die Frau mit der Schaufel sind erfunden.
` },
{ id: 'stern', art: 'fest', zeit: '1941-09-19..1941-10', bei: 'berlin', held: 'alle', wenn: '(dora.da & ehe != dora) | jonas.da', rolle: { gast: 'jude & da & !partner & !emil' }, t: `
@ stube +tisch | gast ml +schere seite | du r
> $gast näht den gelben Stern an den Mantel. Der Stoff ist billig, und die Zacken fransen aus. Jemand hat sich überlegt, dass er zehn Pfennig kostet und dass man ihn selbst bezahlt. Ohne ihn darf $er(gast) nicht mehr auf die Straße.
?? $Er(gast) zieht den Mantel an und will hinaus. Was tust du?
? $Ihn(gast) unterhaken und mit $ihm(gast) spazieren gehen, vor allen Leuten. {gast.bez +2, akte +1, ruf_grund +1}
?> Ein Mann zieht vor euch den Hut. Ein anderer spuckt aus. Ihr geht bis zum Kanal und zurück, wie an jedem Sonntag.
? $Ihm(gast) einen Schal geben, der den Stern verdeckt. {gast.bez +1}
?> Auf das Verdecken steht Strafe, das wisst ihr beide. $Er(gast) bindet ihn um und sieht aus wie jemand mit Halsweh.
? „Geh nicht mehr hinaus.“ {versteckt +1, gast.versteckt = 1, versteck ~kasulke, ruf_grund +1}
?> $Er(gast) hängt den Mantel wieder hin. Von heute an gibt es $ihn(gast) für die anderen im Haus nicht mehr.
` },
{ id: 'kasulke_wahl', art: 'fest', zeit: '1942-01..1942-10', bei: 'berlin', held: 'alle', wenn: 'versteckt >= 1 & kasulke.lebt & kasulke.kennt', t: `
@ treppe | kriminaler l nah | kriminaler ml | kasulke 62 weit | du r
> Es wird geklingelt, und es ist nicht das Zeichen. Zwei Herren in Mänteln. Sie sagen, es sei eine Meldung eingegangen. Man höre bei euch nachts Schritte über der Decke.
{wenn kartoffeln | kasulke.bez >= 2}kasulke: Schritte? Das bin ich. Ich gieße da die Blumen. Fragen Sie doch meinen Arzt, was der zu meinen Beinen sagt.
{wenn kartoffeln | kasulke.bez >= 2}-> gut
{wenn wahr.denunziant = kasulke}-> schlecht
> Die Tür gegenüber ist einen Spalt offen. Dahinter steht sie und sagt nichts. Es ist nicht klar, wozu sie nichts sagt.
?? Über euch hält jemand den Atem an. Was tust du?
? Die Herren hereinbitten und ihnen echten Kaffee anbieten, als hättest du nichts zu verbergen. {nerven +2, geld -1} -> knapp
? Sie in der Tür stehen lassen und nach einem Haftbefehl fragen. {akte +2} -> knapp
:gut
@ treppe | kasulke l nah | du r
> Die Herren gehen. Frau Kasulke bleibt noch eine Weile stehen.
{wenn kartoffeln | !bill_kasulke}kasulke: Der Winter dreiundzwanzig. Da hatte ich Hunger. Und Sie hatten Kartoffeln.
{wenn !kartoffeln & bill_kasulke}kasulke: Der Winter dreiundzwanzig. Alle haben mit Papier bezahlt. Und Sie mit Kohlen.
> Mehr sagt sie nicht. [wahr.kasulke = ja ? [held = lene ? Über dir schwankt die Lampe, obwohl dort niemand wohnt. | Über deiner Decke knarrt es, wo niemand wohnt.] | ]
{dann kasulke.schuld -1, kasulke_geholfen}
-> ende
:schlecht
{dann denunziert #anzeige, akte +3, versteckt -1, nerven +2}
> Sie gehen direkt zum Hängeboden. Sie wussten, wo er ist. Er ist leer, seit einer Stunde, weil jemand zu früh Angst bekommen hat. Sie nehmen dich mit, für drei Tage.
-> ende
:knapp
{dann akte +1}
> Einer der beiden lehnt sich beim Gehen an die Wand und klopft, wie zum Spaß. [held = lene ? An seinem Gesicht siehst du, dass es hohl klingt. | Es klingt hohl.] Er sieht dich an und sagt, morgen sei auch noch ein Tag.
` },
{ id: 'maass_warnt', zeit: '1942-06..1943-06', bei: 'berlin', held: 'alle', wenn: 'maass.kennt & maass.lebt & akte >= 2', gew: 1, t: `
{wenn held != lene}@ stube nacht | du ml nah ohr
{wenn held = lene}@ treppe nacht | maass l nah mantel homburg | du r
> [held = lene ? Vor der Wohnungstür steht ein Mann mit Brille und tut, als suche er einen Namen auf den Schildern. Er hat Hannes einmal verhört, 1921. Er spricht so, dass du seine Lippen siehst. | Ein Anruf ohne Namen. [held = hannes ? Du kennst die Stimme, sie hat dich 1921 verhört. | Die Stimme sagt, sie habe Hannes einmal verhört, 1921.]]
maass: [wahr.maass = ja ? Ihr Wasserhahn soll morgen früh repariert werden. Um sechs. Ich würde nicht zu Hause sein. | Ich habe hier noch eine alte Sache von Ihnen liegen. Kommen Sie doch einmal vorbei.]
?? [held = lene ? Dann geht er die Treppe hinunter. | Die Leitung knackt, dann ist er fort.] Was tust du?
? Ihm glauben. Noch in dieser Nacht müssen alle aus der Wohnung. {maass_warnung ~maass, nerven +1, maass.schuld +1}
?> Um fünf ist die Wohnung leer. [wahr.maass = ja ? Um sechs kommt der Wasserhahn, vier Mann in Stiefeln. | Um sechs kommt niemand. Aber an der Ecke steht ein Wagen, den in der Straße keiner kennt.]
? Es vergessen. Es könnte eine Falle sein. {maass_warnung ~maass, akte +1}
?> [wahr.maass = ja ? Um sechs klopft es. Sie finden an diesem Morgen nichts, aber sie sehen sich alles an, sogar den Wasserhahn. | Am Morgen steht an der Ecke ein Wagen, den in der Straße keiner kennt. Er steht drei Tage dort.]
` },
{ id: 'lene_liest', art: 'fest', zeit: '1943-02-10..1943-02-24', bei: 'berlin', held: 'alle', wenn: 'lene.da & lene_liest & lene.hilft & held != lene', t: `
@ kueche nacht +tisch | lene l +zeitung | du r
> Lene hat im Café am Kurfürstendamm zwei Männern von der Gestapo beim Essen zugesehen, durch die Scheibe, von der Straße aus. Sie liest von den Lippen. Sie schreibt es dir auf die Zeitung: „Samstag, der 27. Sie holen alle Juden aus den Betrieben. Auf einen Schlag, mit Lastwagen.“
?? Sie hält dir den Bleistift hin. „Wen kennst du?“, heißt das. Was tust du?
? Anfangen, Namen aufzuschreiben. {lene_zettel43 ~lene, lene.bez +1} -> namen
? Fragen, ob sie sich nicht irrt. {lene.bez -2} -> irrt
:namen
{wenn bei.versteck}> Es werden sieben Namen, dann vierzehn. Lene nimmt die in Wilmersdorf, du nimmst den Rest, wenn du weißt, wo man die Leute unterbringt. Bis dahin sagst du es jedem, den du triffst.
{wenn bei.versteck}-> ende
{dann gewarnt43 ~lene, ruf_grund +2, gerettet +2}
> In dieser Nacht geht ihr von Tür zu Tür. Bis vier Uhr früh sind es vierzehn Türen. An neun macht jemand auf, an sechs glaubt man euch.
-> ende
:irrt
> Sie nimmt dir die Zeitung weg und geht allein los. Am Samstag stehen die Lastwagen vor den Fabriken.
` },
{ id: 'stern_ehe', art: 'fest', zeit: '1941-09-19..1941-10', bei: 'berlin', wenn: 'ehe = dora & dora.da', t: `
@ stube +tisch | dora ml seite +zeitung | du r
> Seit dem 19. September müssen Juden einen gelben Stern am Mantel tragen, Kinder ab sechs Jahren auch. Dora muss es nicht, weil sie mit dir verheiratet ist und du kein Jude bist. „Für die Dauer der Ehe“, steht in der Verordnung.
dora: Dann bist du jetzt amtlich mein Mantel.
?? Unten vor dem Haus steht die alte Frau Silberstein mit dem Stern auf der Brust und traut sich nicht über die Straße. Dora will zu ihr. Was tust du?
? Mitgehen. Ihr nehmt sie in die Mitte. {dora.bez +2, akte +1, ruf_grund +1}
?> Zu dritt geht ihr bis zum Kanal und zurück. Ein Mann zieht vor euch den Hut, ein anderer spuckt aus. Frau Silberstein sagt, das Wetter halte sich.
? „Bleib hier. Dir sieht es doch keiner an.“ {dora.bez -1, schuld +1}
?> Sie bleibt. Vom Fenster aus seht ihr, wie die alte Frau umkehrt. Dora sagt den ganzen Abend nichts.
` },
{ id: 'fabrik_warnen', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wenn: 'dora.da | jonas.da', wahl: 'Zum Werkstor fahren und $gast warnen, bevor die Lastwagen kommen.', rolle: { gast: 'jude & da & !ruth & !emil' }, t: `
@ fabrik nacht | gast ml mantel angst | arbeiter 26 weit mantel | lkw 62 90 s80 | du r
> Halb sieben, Siemensstadt. $gast muss hier arbeiten und steht in der Schlange vor dem Tor[gast.partner ? , bei den Juden, getrennt von den anderen | , auf dem Mantel der Stern]. Hinter dir biegen die ersten Lastwagen ein.
?? $Er(gast) steht dreißig Schritte entfernt und darf nicht durch dieses Tor. Was tust du?
{wenn !gast.partner}? Hupen und rufen, zu Hause habe das Kind Fieber. {gewarnt43 ~kasulke, gast.bez +3, versteckt +1, gast.versteckt = 1, ruf_grund +2, gerettet +1, akte +1} -> gut
{wenn gast.partner}? Hupen und rufen, zu Hause habe das Kind Fieber. {gewarnt43 ~kasulke, gast.bez +3, gast.versteckt = 1, ruf_grund +2, gerettet +1, akte +1} -> gut
? Nicht auffallen und warten, ob $er(gast) dich sieht. {schuld +1} -> spaet
:gut
@ fabrik | meister l ruft | gast ml mantel geht | du r
> Der Vorarbeiter sieht auf die Uhr, sieht auf die Lastwagen und wird sehr laut.
meister (ruft): Dann aber schnell!
-> ende
:spaet
@ strasse | lkw 56 88 s160 | du l nah hinten
{wenn !gast.partner}{dann gast.weg = abgeholt, fort gast}
{wenn gast = dora & !gast.partner}{dann dora_deportiert}
{wenn gast = jonas}{dann jonas_deportiert}
> $Er(gast) sieht dich, als die Plane schon zu ist. Nein. Du hast nur gesehen, wie die Plane zugeht.
{wenn gast.partner}> Am Abend steht eine Frau vor deiner Tür, die du nicht kennst. „Rosenstraße 2“, sagt sie. „Da haben sie alle hingebracht, die mit einem von uns verheiratet sind.“
` },
{ id: 'fabrik_haus', art: 'tag', zeit: '1943-02-27', bei: 'berlin', held: 'alle', wahl: 'Zu Hause bleiben und niemandem die Tür öffnen.', t: `
@ strasse abend | lkw 64 86 s120 | du l nah seite
> Den ganzen Tag fahren Lastwagen. Gegen Abend liegt im Hof ein einzelner Kinderschuh, und niemand hebt ihn auf, weil ihn jeder gesehen hat.
{wenn jonas.da & !jonas.versteckt & !gewarnt43}{dann jonas_deportiert, jonas.weg = abgeholt, fort jonas}
{wenn ruth.da & ruth_blieb & !versteckt}{dann ruth_deportiert, fort ruth, fort emil}
?? Was tust du?
? Hinuntergehen und ihn aufheben. {wissen +2, schuld +1}
?> Er ist braun, die Schnalle ist neu. Du stellst ihn auf die unterste Stufe, falls jemand danach fragt. Es fragt niemand.
? Die Vorhänge schließen. {wissen +1, schuld +2}
?> Am Morgen ist er fort. Im Haus redet keiner davon, und daran merkst du, dass alle dasselbe gesehen haben.
` },
{ id: 'rosenstrasse', art: 'fest', zeit: '1943-03-01', wenn: 'ehe = dora & dora.lebt & !dora.fort & !dora.versteckt & !bei.haft & bei.berlin', gew: 5, t: `
@ strasse abend | kutzner43 l mantel | winkler43 40 fern | alte 30 fern mantel | du r mantel
> Am Samstag, dem 27. Februar 1943, haben sie in ganz Berlin die jüdischen Arbeiter von den Maschinen weg verhaftet. Dora ist nicht von der Schicht gekommen. Eine Frau, die du nicht kanntest, hat dir gesagt, wo sie sein könnte: Rosenstraße 2, gleich hinter dem Hackeschen Markt. Dort halten sie die fest, die mit einem Nichtjuden verheiratet sind, zweitausend Leute.
> Vor dem Haus stehen Frauen. Gestern hast du eine Stunde lang am Rand gestanden. Heute ist Montag, und du gehst wieder hin. Du hast keinen Plan. Die Frauen haben auch keinen. Sie gehen nur nicht weg.
! rosen
:steht
{dann rosenstrasse ~dora #foto, dora.bez +3, akte +1, ruf_grund +2, nerven +1}
@ strasse rauch | kutzner43 l mantel | winkler43 ml mantel | du r mantel
> „Abtreten“, hat er gesagt, und die Plane ist zugeblieben. Der Lastwagen fährt rückwärts aus der Straße. Keiner jubelt. Es ist eher ein Gemurmel, wie in einer Kirche, wenn der Pfarrer hinausgegangen ist.
kutzner43: War das jetzt ein Maschinengewehr oder nicht?
held: Ich weiß es nicht.
kutzner43: Ich weiß es auch nicht. Aber ich werde es erzählen, das können Sie mir glauben.
-> warten
:leer
{dann rosenstrasse ~dora, rosen_leer, dora.bez +2, akte +1, ruf_grund +1, schuld +1}
@ strasse rauch | kutzner43 l mantel | du r mantel
> Um elf Uhr vormittags ist die Rosenstraße so leer wie an jedem Dienstag. Die vier mit den Karabinern stehen noch eine Weile da und bewachen das Pflaster.
> Um eins kommt Frau Kutzner um die Ecke, mit einer Tüte, als wäre sie einkaufen gewesen. Dann Frau Jahn. Um drei sind es wieder so viele wie am Morgen, und du stehst auch da.
kutzner43: Man muss ja auch mal essen.
-> warten
:mit
{dann rosenstrasse ~dora, rosen_mit, dora.bez +2, akte +3, ruf_grund +2, nerven +2}
@ amt nacht +gitter | kriminaler r | du l
> Eine Nacht auf dem Revier. Sie wollen wissen, wer euch geschickt hat. Du sagst, niemand. Das ist die einzige Antwort, die sie nicht aufschreiben können, und sie fragen elfmal.
> Am Morgen lassen sie dich gehen. Du gehst zwei Straßen weit, bis vor das Haus.
kutzner43: Da sind Sie ja. Wir haben Ihren Platz freigehalten.
-> warten
:warten
@ strasse | dora ml mantel muede | du r mantel
> Sie stehen bis zum Ende der Woche. Dann kommen die ersten aus der Tür, einzeln, mit einem Zettel in der Hand, und kneifen die Augen zu, weil es draußen hell ist. Dora kommt am Samstag. Sie trägt noch denselben Mantel[hier.rosen_schluessel ? , und am Futter fehlt ein Faden].
dora: Vierzig in einem Zimmer, und ein Abort für das ganze Stockwerk. Einer hat uns abends vorgelesen. Aus dem Telefonbuch. Etwas anderes war nicht da.
{wenn hier.rosen_fenster}dora: Und du bist wirklich verrückt.
{wenn !hier.rosen_fenster}dora: Dich habe ich gehört. Du rufst wie auf dem Flugplatz.
> Dann wird sie leise. Gestern früh haben sie fünfundzwanzig geholt, sagt sie, und nicht nach Hause. Auf einen Lastwagen. Einer davon war Georg Kutzner.
> Drüben steht seine Frau, ganz vorn, und winkt dir zu.
?? Frau Kutzner hat die ganze Woche neben dir gestanden, und sie weiß es noch nicht. Was tust du?
? Hinübergehen und es ihr sagen. {rosen_gesagt, nerven +1, folge kutzner46 1946-02..1948}
?> Sie hört zu und nickt, als hättest du ihr den Weg erklärt. Dann stellt sie sich wieder hin. „Gut“, sagt sie. „Dann bleibe ich eben noch.“
? Mit Dora nach Hause gehen. Sie erfährt es früh genug. {rosen_verschwiegen, schuld +1, folge kutzner46 1946-02..1948}
?> An der Ecke drehst du dich um. Sie hat ihren Platz nicht verlassen. Sie steht auf den Zehenspitzen, weil wieder jemand aus der Tür kommt.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Rund zweitausend Menschen waren in der Rosenstraße 2 bis 4 eingesperrt, die meisten Männer, weil sie mit Nichtjuden verheiratet waren. Vom Abend des 27. Februar 1943 an standen Angehörige davor, fast nur Frauen, einige Hundert, die ständig wechselten, etwa eine Woche lang. Die Polizei schickte sie weg, sie wichen in Seitenstraßen aus und kamen zurück. Es war die einzige große öffentliche Kundgebung dieser Art in Deutschland. In der Nacht zum 2. März war ein schwerer Luftangriff, und die Hedwigskirche brannte aus.
> Ob geschossen werden sollte und ob ein Maschinengewehr da stand, ist umstritten. Einzelne Zeuginnen erzählen davon, andere Belege gibt es nicht. Eine Zeugin erinnert sich an laute Rufe, eine andere eher an ein Gemurmel. Umstritten ist auch, ob der Protest der Grund war, dass die meisten freikamen, oder ob ihre Deportation zu dieser Zeit gar nicht vorgesehen war. Die Frauen konnten das nicht wissen. Elsa Holzer, die dabei war, sagte Jahrzehnte später dem Historiker Nathan Stoltzfus sinngemäß, hätten sie es vorher ausgerechnet, wäre keine hingegangen.
> Fünfundzwanzig Männer wurden nach Auschwitz-Monowitz gebracht und nach einigen Wochen zurückgeholt. Von den anderen, die bei der Fabrikaktion verhaftet wurden und keinen nichtjüdischen Angehörigen hatten, kamen Tausende in den ersten Märztagen nach Auschwitz. Für sie stand niemand auf der Straße.
> Erfunden sind Dora und du, Frau Kutzner und alle anderen Namen, der Schlüssel, die Karte und das Gespräch am Fenster.
` },
{ id: 'letzter_platz', ort: 'Gumrak', art: 'fest', zeit: '1943-01-19..1943-01-22', bei: 'stal', t: `
@ schnee schnee | ju52 66 58 s150 boden steht | feldwebel43 l +buch | soldat 28 weit muede verband | soldat 40 weit muede verband | du r leder pelzmuetze
> Pitomnik ist gefallen. Von sieben Flugplätzen im Kessel von Stalingrad ist noch einer übrig, Gumrak, und die Artillerie erreicht ihn schon. Schneesturm, Wracks links und rechts der Bahn. Zwölf Mann passen hinein. Zweihundert stehen da, still wie auf einem Bahnhof. Feldgendarmen halten sie mit Maschinenpistolen zurück.
> Ein Feldwebel mit einer Liste kommt an die Tür. Er hat sie selbst geschrieben, mit Bleistift, im Lazarettzelt, die Schwersten oben.
feldwebel43: Vier sind schon drin, die hat der Stab geschickt. Den Rest entscheiden Sie. Ich kann es nicht mehr.
! letzter43
:heim
@ flugplatz schnee abend | ju52 64 64 s150 boden steht | bommel42 l muede | du mr leder pelzmuetze
-> westen
:bruch
{dann verwundet +1}
@ schnee abend | ju52 58 66 s140 boden kaputt | bommel42 l muede | du mr verband
> Sie hat gehalten, bis ihr unten wart, und nicht länger. Aus dem Rumpf hört man, wie einer die anderen zählt. Bei jeder Zahl antwortet jemand.
-> westen
:not
{dann verwundet +1}
@ schnee abend | ju52 58 66 s140 boden steht | bommel42 l muede | du mr leder pelzmuetze
> Es ist ein Feld kurz hinter dem Donez, und es ist unseres, noch. Bommel geht mit der Lampe durch den Laderaum und sagt jedem einzeln, dass er jetzt aufhören kann, sich festzuhalten.
-> westen
:gefangen
{dann gefangen = 1, nerven +3, letzter_platz @Stalingrad}
@ schnee schnee | bruch 66 78 s130 | feldwebel43 l muede | soldat 34 weit muede verband | du mr muede leder
> Sie ist über einen Trichter gerollt und liegt auf der Seite. Keiner schreit. Die Leute, die eben noch gelaufen sind, bleiben stehen und gehen dann zurück zu den Zelten, einer nach dem anderen. Der Feldwebel hakt nichts ab. Er sieht auf seine Liste und setzt deinen Namen darunter.
> Zehn Tage später kommen Männer in weißen Mänteln in den Keller und sagen „Raus“. Eins von den wenigen Wörtern, die auf beiden Seiten gleich klingen.
-> nachwort
:frage
@ schnee schnee | feldwebel43 l +buch | soldat 34 weit muede verband | soldat 46 weit muede verband | du r leder pelzmuetze
?? Die ersten vier sitzen schon. Wen nimmst du noch mit?
? Die acht, die auf der Liste oben stehen. Die Schwersten zuerst. {letzter_platz @Stalingrad ~otto, letzter_acht, gerettet +2, nerven +3, folge liste47 1947..1951}
?> Der Feldwebel hakt acht Namen ab. Er selbst steigt nicht ein. Beim Anrollen schiebt er noch am Leitwerk, bis ihr zu schnell für ihn seid.
? Vierzehn, das sind sechs zu viel. Vielleicht kommt sie trotzdem hoch. {letzter_platz @Stalingrad ~otto, letzter_vierzehn, gerettet +3, nerven +3, folge liste47 1947..1951} -> schwer
? Niemanden mehr. Sie stürmen schon die Tür, und du startest. {letzter_platz @Stalingrad, letzter_leer, schuld +3, nerven +3, folge liste47 1947..1951} -> leer
-> nachwort
:schwer
% heil 78, gefallen 22
:heil
> Der Motor schreit, und das Heck hebt sich erst hinter dem letzten Wrack. An der Tür hat jemand seinen Handschuh verloren, von außen.
-> nachwort
:gefallen
{dann stirbt held Stalingrad}
> Sie hebt ab. Sie steigt nicht.
-> nachwort
:leer
@ schnee schnee | ju52 62 44 s150 g-24
> An den Flächen hängen noch Hände. Dann nicht mehr. Hinten sitzen vier Mann, wo zwölf Platz gehabt hätten.
-> nachwort
:westen
{dann letzter_platz @Stalingrad ~otto, nerven +3, folge liste47 1947..1951}
{wenn hier.letzter_acht}{dann gerettet +2}
{wenn hier.letzter_vierzehn}{dann gerettet +3}
{wenn hier.letzter_leer}{dann schuld +3}
{wenn hier.letzter_haenger}{dann gerettet +1}
{wenn hier.letzter_los}{dann schuld +1, nerven +1}
{wenn hier.letzter_acht}> Acht Namen hat der Feldwebel abgehakt. Baumann, Eckert, der kleine Fromm, Heise. Du kannst sie auswendig, obwohl du sie nur einmal gehört hast. Er hat ein Lineal unter jede Zeile gelegt.
{wenn hier.letzter_vierzehn}> Beim Aussteigen stehen sie übereinander wie nasse Mäntel. Einer sagt, er habe die ganze Zeit auf jemandem gestanden und sich nicht zu fragen getraut, auf wem.
{wenn hier.letzter_leer}> Vier Mann steigen aus, die ein Stab geschickt hat. Einer hat eine Aktentasche, einer einen Hund. Der Hund sieht dich als Einziger an.
{wenn hier.letzter_haenger}> Der Mann vom Leitwerk sitzt in der Ecke. Er heißt Kurt und ist Bäcker. Seine Finger sind noch gekrümmt, und Bommel hat ihm die eigenen Handschuhe darübergezogen, so weit es ging. Der Arzt sagt, er behält die Daumen.
{wenn hier.letzter_los}> Am Höhenleitwerk hängt ein Schal, festgefroren. Der Wart will ihn abschlagen. Bommel sagt, er solle ihn hängen lassen, bis es taut.
?? Bommel hat die Liste in der Tasche. Der Feldwebel hat sie ihm im letzten Moment hineingeschoben: zweihundertvier Namen, vorn die Häkchen. „Was machen wir damit?“, fragt er.
? Abgeben, beim Stab. {ruf_truppe +1}
?> Der Stab nimmt sie, stempelt sie und legt sie auf einen Stapel. Der Stapel ist aus lauter solchen Listen. Am nächsten Tag darf niemand mehr davon sprechen.
? Behalten. {letzter_liste #liste, nerven +1}
?> Sie riecht nach Karbol und nach kaltem Rauch. Du legst sie in das Fach, in dem du sonst die Briefe hast. Auf der Rückseite hat er seinen eigenen Namen geschrieben, ohne Nummer, ganz klein.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Pitomnik fiel am 16. Januar 1943, danach landete man in Gumrak, bis zum 22. Januar. Feldgendarmen drängten die Verwundeten mit Waffen zurück, Männer hängten sich an anfahrende Maschinen. Am 23. Januar kam das letzte Flugzeug aus dem Kessel, eine He 111 mit neun Verwundeten. Rund 25.000 Verwundete und Spezialisten sind ausgeflogen worden. 495 Maschinen gingen verloren.
> Bis zum 2. Februar 1943 gerieten rund 100.000 deutsche Soldaten in Gefangenschaft, die meisten schon halb verhungert. Etwa 6.000 kehrten zurück. In der Schlacht starben auf sowjetischer Seite wohl eine halbe Million Soldaten und Zehntausende Einwohner der Stadt, allein beim Luftangriff vom 23. August 1942 Tausende.
> Der Feldwebel, seine Liste, Bommel und der Mann am Leitwerk sind erfunden.
` },
{ id: 'nina_verhoer', art: 'folge', zeit: '1941-09..1945-04', wenn: 'nina.lebt & bei.haft & bei.osten', rolle: { hauptmann: 'fort: nina' }, t: `
@ amt +schreibtisch | hauptmann l | du r
> Der Vernehmungsoffizier ist eine Frau, mit Fliegerabzeichen und einer Narbe am Kinn. Sie blättert in einer Akte, auf der ein Name steht, den du 1926 in Lipezk getragen hast.
hauptmann: Es brennt gerade kein Flugzeug. Also: Wie soll ich Sie rufen?
? „Hannes.“ {nina_verhoer #akte, nina.bez +1, nina.weg = da} -> gut
? Den falschen Namen sagen. {nina_verhoer #akte} -> falsch
:gut
{dann folge nina42 1942-11..1944-10}
@ kueche | du ml muede | rotarmist r weit
> Sie schließt die Akte und setzt dich auf die Liste derer, die in der Küche arbeiten. [wahr.nina = ja ? Beim Hinausgehen sagt sie: „Ich musste damals jede Woche über Sie berichten. Ich habe geschrieben, dass Sie langweilig sind.“ | Beim Hinausgehen sagt sie: „Ich sollte damals über Sie berichten. Ich habe es nie getan. Es hat mich vier Jahre Lager gekostet.“]
-> ende
:falsch
> Sie nickt und schreibt ihn auf. „Dann bleibt der andere draußen“, sagt sie. „Das ist vielleicht besser für ihn.“
` },
{ id: 'komitee', art: 'fest', zeit: '1943-04..1943-06', bei: 'bao', t: `
@ stube +schreibtisch | fremder l reicht | oberst ml | du r
> Gefangene deutsche Soldaten und Offiziere sollen von hier aus zum Sturz Hitlers aufrufen. Der Aufruf liegt da, man reicht dir den Füller. Wenn du unterschreibst, erfährt es Berlin, und in Berlin holen sie dann die Familie.
?? Unterschreibst du?
? Ja, mit deinem Namen. {nkfd #aufruf, ruf_grund +2}
?> Dein Name steht auf dem Flugblatt, das sie über der Front abwerfen. Unten im Graben hebt es einer auf, der dich kennt.
? Ja, aber mit einem falschen Namen. {nkfd, ruf_grund +1}
?> Berlin sucht eine Weile nach einem Mann, den es nicht gibt.
? Nein. {ruf_truppe +1, nerven +1}
?> Man nimmt dir den Füller wieder ab. In der Baracke rücken die einen näher an dich heran und die anderen weg.
` },
{ id: 'gran_sasso', ort: 'Gran Sasso', art: 'fest', zeit: '1943-09-12', bei: 'sturm', t: `
@ flugplatz | segler 62 66 s150 boden steht | offizier l zeigt | rauch43 ml | pichler43 m weit | du r
> Der italienische König hat Mussolini abgesetzt und eingesperrt, in einem Hotel auf zweitausend Metern Höhe, zu dem nur eine Seilbahn führt. Vor vier Tagen hat Italien aufgegeben, und seitdem entwaffnen wir die, die gestern noch neben uns standen. Zehn Segler sollen neben dem Hotel landen. Ein Major der Fallschirmjäger hat den Plan gemacht, und seine Leute nehmen gleichzeitig unten die Seilbahn.
> Es war für den Morgen gedacht. Jetzt ist es Mittag, die Luft über dem Platz flimmert, und in eurem Segler sitzt der Oberjäger Rauch aus Linz und isst Weintrauben aus dem Helm.
rauch43: Wen holen wir da eigentlich?
offizier: Das sage ich Ihnen, wenn Sie angeschnallt sind.
{wenn schlepp_genau | schlepp_dach | schlepp_wiese}> Du hast das schon einmal gemacht, am Seil auf einen Punkt zu, auf den keiner freiwillig landet. Damals war er wenigstens flach.
! sasso43
:hotel
{dann gran_sasso @Gran_Sasso, folge rauch50 1950-10..1953}
{wenn hier.sasso_nah}{dann ruf_truppe +1, segel +1}
@ berg | segler 60 84 s130 boden steht | carabiniere43 16 weit +gewehr | nello43 34 weit +gewehr | du r
> Als der Segler steht, ist es so still, dass du die Weintrauben hörst, die Rauch aus dem Helm rollen. Vor dem Hotel stehen Männer in Graugrün mit Gewehren und sehen euch an, wie man etwas ansieht, das vom Himmel gefallen ist. Keiner schießt. Noch nicht.
{wenn hier.sasso_weit}> Du siehst sie von hinten, zwischen Hauswand und Felsen. Sie haben dich noch nicht bemerkt. Alle schauen den Hang hinunter, wo der nächste Segler hereinkommt.
-> nachwort
:tal
{dann gran_sasso @Assergi, folge rauch50 1950-10..1953}
@ land | segler 46 68 s180 boden steht | rauch43 l | du r
> An der Talstation hat die Truppe des Majors die Seilbahn genommen. Zwei Italiener sind tot, ein Waldhüter und ein Carabiniere. Es sind die einzigen an diesem Tag, und in keiner Zeitung stehen ihre Namen. Sie hießen Pasqualino Vitocco und Giovanni Natale.
> Mit der ersten Gondel fahrt ihr hinauf. Oben steht ein müder Mann im Mantel vor dem Hotel, Mussolini, daneben ein großer Österreicher von der SS, Skorzeny, und davor ein Fotograf.
-> foto
:bruch
{dann gran_sasso @Gran_Sasso, verwundet +1, folge rauch50 1950-10..1953}
@ berg | bruch 60 80 s110 | pichler43 l muede verband | rauch43 ml | du mr verband
> Der Segler ist auf dem Hang voller Steine zerbrochen. Pichlers Bein zeigt in eine Richtung, in die es nicht gehört. Oben vor dem Hotel fällt kein Schuss. Du hörst sie „Avanti“ rufen und lachen.
> Dann tritt ein müder Mann im Mantel aus dem Haus, Mussolini. Ein großer Österreicher von der SS, Skorzeny, stellt sich neben ihn, für den Fotografen.
?? Du kannst gehen, Pichler nicht. Oben winkt der Fotograf alle ins Bild. Was tust du?
? Hinaufgehen und dich dazustellen. {campo_foto, gran_sasso #foto, ruf_presse +2, ruf_partei +1}
?> Das Bild steht in allen Zeitungen. Der Verband um deinen Kopf macht sich gut darauf. Pichler wird eine Stunde später geholt, von zwei Carabinieri.
? Bei Pichler bleiben, bis ihn jemand holt. {gran_sasso, ruf_truppe +2}
?> Es dauert eine Stunde, und es kommen zwei Carabinieri. Auf den Bildern fehlst du. Pichler schreibt dir noch nach Jahren, immer im September.
-> nachwort
:foto
?? Man winkt dich ins Bild. Weiter unten am Hang liegt ein zerbrochener Segler, dort ruft einer nach einem Sanitäter. Was tust du?
? Dich dazustellen. {campo_foto, gran_sasso #foto, ruf_presse +2, ruf_partei +1}
?> Das Bild steht in allen Zeitungen. Dein Gesicht ist halb verdeckt. Zu Hause erkennt man dich trotzdem.
? Die Verletzten holen. {gran_sasso, ruf_truppe +2}
?> Auf den Bildern fehlst du. Einer mit gebrochenem Bein schreibt dir noch nach Jahren.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 12. September 1943 flogen zehn Lastensegler DFS 230 von Pratica di Mare zum Hotel auf dem Campo Imperatore. Einer zerbrach beim Aufsetzen. Oben fiel kein Schuss. Geplant und geführt hat das Unternehmen die Fallschirmtruppe unter Major Harald Mors. Skorzeny flog mit sechzehn SS-Männern mit und stand auf den Fotos vorn. Die Propaganda machte ihn zum Befreier.
> Pasqualino Vitocco und Giovanni Natale starben an der Talstation. Mussolini wurde danach an der Spitze eines Staates von deutschen Gnaden eingesetzt. Unter ihm und den Besatzern wurden Tausende Italiener ermordet und mehr als siebentausend Juden aus Italien verschleppt.
> Rauch, Pichler und Hannes' Segler sind erfunden.
` },
{ id: 'campo', ort: 'Gran Sasso', art: 'fest', zeit: '1943-09-12', bei: 'sturm', wenn: 'sasso_nah | sasso_weit', t: `
@ berg | segler 50 56 s130 boden steht | rauch43 l helm | soleti43 ml weit | du r
> Fünf nach zwei. Der erste Segler auf der Wiese war nicht eurer. Ein paar Minuten früher ist die Kette mit der SS heruntergekommen, weil sie unterwegs eine Schleife ausgelassen hat, und jetzt rennen ihre Leute links am Haus vorbei und suchen eine Tür.
> Bei ihrem Segler steht noch einer, allein, in italienischer Uniform, ein General der Polizei, Fernando Soleti. Man hat ihn in Rom abgeholt und mitgenommen, damit er den Wachen hier oben befiehlt, nicht zu schießen. In der Eile haben sie ihn vergessen.
rauch43: Zweihundert sollen in dem Haus sein. Wir sind im Moment keine dreißig.
> Alles hängt an einem Mann, der zum Umfallen müde aussieht und den Berg hinaufmuss.
! campo
:foto
{dann campo_foto, gran_sasso #foto, ruf_presse +2, ruf_partei +1, folge nello47 1947-03..1950}
@ berg | mantel43h 40 weit | skorz43h 54 weit froh | soleti43 26 weit muede | foto43h l +kamera | du mr
> Der Verschluss klickt sechsmal. Das Bild steht in allen Zeitungen, in der Mitte der Mann im zu großen Mantel, daneben Skorzeny, und so bleibt es: Wer die Zeitung liest, weiß, dass die SS das gemacht hat. Dein Gesicht ist halb verdeckt. Zu Hause erkennt man dich trotzdem.
> Der General steht auch darauf, ganz links. Er sieht als Einziger nicht in die Kamera.
> Dann kommt ein Storch herein, auf einem Fleck, auf dem du keinen Hut fallen lassen würdest. Der Pilot will mit einem Fahrgast weg. Skorzeny zwängt sich als Dritter hinein. Ein Dutzend Mann hält die Maschine fest, bis der Motor brüllt, dann rollt sie über die Steine, kippt über die Kante und ist weg. Ihr hört auf zu atmen. Nach einer Ewigkeit kommt sie unten im Tal wieder hervor, ganz klein.
{wenn hier.campo_geladen}> Der Junge, der auf dich gezielt hat, sitzt mit dem Rücken an der Mauer und isst einen Apfel. Er winkt dir mit dem Apfel. Du winkst zurück.
> Amrhein, der unten am Hang mit dem gebrochenen Bein lag, haben zwei Carabinieri geholt. Das erfährst du im Tal.
-> nachwort
:segler
{dann campo_traeger, gran_sasso, ruf_truppe +2, nerven -1, folge nello47 1947-03..1950}
@ berg | carabiniere43 36 weit | nello43 l | amrhein43 m liegt | du r
> An der Bergstation setzt ihr die Tür ab. Auf dem Messingschild steht 214. Amrhein fragt, ob er jetzt Trinkgeld geben muss. Ihr lacht alle vier, in zwei Sprachen und viel zu lang.
> Nello, der junge Carabiniere, reibt sich die Hände. [hier.campo_geladen ? Vor einer Stunde hat er mit ihnen durchgeladen und auf dich gezielt. | Vor einer Stunde hat er mit ihnen ein Gewehr auf dich gehalten.] Er zeigt auf dich, auf sich, auf den Hang und macht mit den Fingern zwei Männchen, die eine Tür tragen. Dann zeigt er auf das Hotel, wo sie immer noch fotografieren, und zuckt mit den Schultern.
> Auf den Bildern fehlst du. Es steht auch in keinem Bericht, dass die Verletzten auf einer Zimmertür zur Seilbahn kamen und wer hinten getragen hat. Amrhein behält das Bein. Es wird zwei Zentimeter kürzer.
-> nachwort
:liegen
{dann campo_geladen, nerven +1, folge nello47 1947-03..1950}
@ berg | soleti43 m weit ruft | nello43 l weit liegt | du r liegt
> Du liegst mit dem Gesicht in etwas, das nach Thymian riecht, und wartest auf den Schuss. Er kommt nicht. Zehn Meter vor dir liegt ein junger Carabiniere genauso da. Ihr seht euch an, beide mit Gras im Mund.
> Der General steht noch und ruft, bis er heiser ist, und nach einer Weile stehen alle auf und klopfen sich die Knie ab. Es ist jedem ein bisschen peinlich. Dann geht die Tür auf, und ein müder Mann im schwarzen Mantel kommt heraus, Mussolini. Skorzeny von der SS stellt sich neben ihn, und der Fotograf winkt alle heran.
?? Unten am Hang ruft einer aus einem zerbrochenen Segler nach einem Sanitäter. Wohin gehst du?
? Zum Fotografen. {campo_foto, gran_sasso #foto, ruf_presse +2, ruf_partei +1}
?> Das Bild steht in allen Zeitungen. Dein Gesicht ist halb verdeckt, und auf dem Knie hast du einen Grasfleck. Zu Hause erkennt man dich trotzdem.
? Zu dem, der ruft. {campo_traeger, gran_sasso, ruf_truppe +2}
?> Der Carabiniere, der dir gegenüber im Gras lag, kommt mit und bringt noch einen, und als Trage nehmt ihr eine Zimmertür. Er heißt Nello. Auf den Bildern fehlt ihr beide.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 12. September 1943 landeten zehn Lastensegler auf dem Campo Imperatore, zuerst die Kette mit der SS. Bewacht wurde Mussolini von ein- bis zweihundert Carabinieri und Polizisten. Oben fiel kein Schuss. General Fernando Soleti, der vier Tage vorher noch geholfen hatte, Rom gegen die Deutschen zu verteidigen, war in Rom festgenommen worden, hatte versucht, sich das Leben zu nehmen, und musste mitfliegen. Er rief den Wachen zu, nicht zu schießen. Im Hotel wurde später erzählt, Mussolini habe am Fenster gebeten, kein Blut zu vergießen.
> Ein Segler zerbrach am Hang, die Insassen wurden verletzt. Major Mors kam gegen Viertel vor drei mit der Seilbahn herauf. Hauptmann Gerlach flog Mussolini im Fieseler Storch aus, und Skorzeny setzte sich dazu, obwohl die Maschine dafür zu schwer war.
> Am 7. Oktober 1943 umstellten deutsche Truppen in Rom die Kasernen der Carabinieri und verschleppten etwa zweitausend von ihnen nach Deutschland. Hunderte kamen nicht zurück. Neun Tage später begann in Rom die Verhaftung der Juden.
> Erfunden sind Hannes' Weg neben Soleti, Nello, Amrhein, Rauch und die Trage aus einer Zimmertür. Die Entfernungen am Hang sind verkürzt.
` },
{ id: 'abhoeren', art: 'fest', zeit: '1943-05..1944-10', bei: 'trent abh', t: `
@ salon | offizier l kinn barhaupt | du r
{wenn !karam_gewarnt}> Beim Schach fragt dein Gegenüber beiläufig, ob du im Osten etwas gesehen hast. Er zieht den Läufer. Die Lampe summt. Darin sitzt ein Mikrofon, das weißt du längst.
{wenn karam_gewarnt}> Beim Schach fragt dein Gegenüber, ob du im Osten etwas gesehen hast. Er fragt es laut und deutlich in Richtung der Lampe, zieht den Läufer und grinst. Seit alle von den Mikrofonen wissen, hält er das für einen Witz.
?? Unten im Keller schreiben sie jedes Wort mit. Wovon erzählst du?
{wenn babyn_jar | babyn_jar_weg}? Von Kiew und der Schlucht, langsam und deutlich, in Richtung der Lampe. {babyn_jar_gemeldet #abhoerprotokoll, nerven -1}
?> Dein Gegenüber vergisst seinen Läufer. Am nächsten Tag bringt er dir unaufgefordert Papier und einen Stift.
{wenn dorf}? Von einem Dorf im Baltikum, 1919. {dorf ~dietz #abhoerprotokoll, nerven -1}
?> Er stellt den König um, ohne hinzusehen. Unterschreiben musst du nichts, es steht schon alles da.
? Vom Wetter. {}
?> Im Keller schreiben sie: Wetter. Sie sind gründlich.
? Von nichts. „Reden Sie etwas lauter, die Herren im Keller sind schwerhörig.“ {ruf_truppe +1}
?> Die Lampe summt weiter. Beim nächsten Spiel steht sie ein Stück näher.
` },
{ id: 'scheune_flucht', ort: 'Mark Brandenburg', art: 'folge', zeit: '1943-02..1943-06', wenn: 'scheune & !scheune_abgegeben & held.fliegt & !bei.haft & (bei.berlin | bei.erprobung) & (jonas.da | dora.da | versteckt >= 1)', rolle: { gast: '?jude & da' }, t: `
@ scheune nacht | doppel 58 70 s160 boden steht | otto l +lampe | du r
> Unter dem Stroh steht sie noch, die Fokker von 1918. Der Lack ist blind, die Mäuse haben den Sitz gefressen. Otto sagt, das Lager sei krank, aber es werde noch einmal gesund. Bis Schweden sind es zweihundert Kilometer. Dort sucht niemand nach Juden.
{wenn scheune_halb}> Was ihr damals hinter der Scheune verbrannt habt, hat Otto nachgebaut, aus Bettlatten und dem Rohr eines Kinderwagens. Er hat drei Winter dafür gebraucht und nie etwas davon gesagt.
{wenn scheune_ganz}> Es fehlt nichts. Ihr habt in jener Nacht wirklich alles unter das Heu bekommen, bis zur letzten Schraube.
?? Sie trägt zwei, vielleicht drei Leute. Was habt ihr mit ihr vor?
{wenn gast}? Mit $gast auf dem Schoß starten, im Mondschein. {scheune_geflogen ~otto+willi, gast.schuld +3, nerven +2, versteckt -1} -> flug
{wenn !gast | versteckt >= 2}? Die zwei aus deinem Versteck in den Rumpf legen und starten. {scheune_geflogen ~otto+willi, nerven +2, versteckt = 0} -> zuzweit
? Das Benzin lieber gegen Papiere tauschen. {ruf_grund +1, versteck ~willi}
?> Dafür gibt es zwei Ausweise, echte Stempel, falsche Namen. Die Fokker deckt ihr wieder zu. Otto klopft ihr auf die Haube wie einem Pferd.
-> nachwort
:zuzweit
{dann gerettet +1}
:flug
{dann gerettet +1}
{wenn gast}{dann gast.weg = schweden, fort gast}
! scheune43
:gefangen
:bruch
{dann verwundet +1, nerven +2}
{wenn hier.scheu_an}-> drueben
@ scheune nacht | doppel 44 74 s160 boden kaputt | otto l +lampe | du mr verband
> Ihr hängt in einer Schonung, vier Kilometer von der Scheune. Keiner ist tot. Otto kommt mit dem Pferdewagen, bevor es hell wird, und lädt alles auf, Menschen und Holz. Über die Ostsee gehen sie eine Woche später doch noch, in einem Güterwagen voller Papier, der auf die Fähre nach Trelleborg rollt. Willi kennt den Mann, der ihn verplombt.
-> nachwort
:drueben
@ land | doppel 44 72 s170 boden steht | bauer43 l | du mr leder barhaupt
> In Schonen landest du neben einer Kuhherde. In den Fenstern brennt Licht, einfach so. Ein Bauer kommt mit einer Laterne und fragt, aus welchem Jahr ihr kommt.
?? Niemand in Berlin weiß, wo du bist. Was tust du?
? Zurückfliegen. Zu Hause sind noch andere. {ruf_grund +2, nerven +1}
?> Der Bauer füllt den Tank mit dem, was er hat, und fragt nichts mehr. Bevor es hell wird, liegt sie wieder unter dem Stroh.
? Die Maschine stehen lassen und mit der Fähre zurück. {ruf_grund +1}
?> Im Hafen von Sassnitz will einer wissen, was du in Schweden zu tun hattest. „Kugellager“, sagst du. Das versteht jeder.
-> nachwort
:wasser
{dann nerven +2, verwundet +1}
@ meer nacht | boot 62 78 s110 | fischer43 l | du mr muede barhaupt
> Vor Trelleborg geht sie ins Wasser. Fischer ziehen euch heraus, bevor es hell ist. Die Fokker schwimmt noch eine Weile, Holz schwimmt.
> Sie bringen euch an Land und geben euch Kaffee, richtigen. Dich setzen sie auf die Fähre zurück, weil du es so willst. Die anderen bleiben da. Einer von ihnen hält die Tasse mit beiden Händen und trinkt sie nicht aus, als könnte man sie ihm dann wegnehmen.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die Fokker D.VII von 1918, Otto und der Flug sind erfunden. Schweden nahm seit Ende 1942 auch jüdische Flüchtlinge auf, im Herbst 1943 fast alle Juden aus Dänemark. Im Dunkeln konnte man die hellen schwedischen Städte vom Meer aus sehen, viele Flüchtlinge haben davon erzählt.
> In Peenemünde erprobte man seit Oktober 1942 die Rakete, die später V2 hieß. An ihr starben mehr Menschen beim Bau, in den Stollen von Mittelbau-Dora, als dort, wo sie einschlug.
> Von den Berliner Juden, die sich versteckten, kam kaum einer nach Schweden, wenige in Güterwagen, mit Hilfe der schwedischen Kirche in Berlin.
` },
{ id: 'kind_faellt', art: 'still', zeit: '1941-08..1943-05', held: 'alle', chance: .4, wenn: 'kind1.front & kind1.lebt & held != kind1', dann: 'stirbt kind1 Osten, kind_gefallen, folge kind_nachricht 1941-09..1943-12' },
{ id: 'kind_nachricht', art: 'folge', zeit: '1941-09..1944', held: 'alle', wenn: 'kind_gefallen', t: `
= brief
@ kueche +tisch | du ml +brief traurig
> Der Umschlag ist von der Kompanie, nicht von ihm. Ihr legt ihn auf den Tisch und esst erst zu Ende, weil es so nicht wahr ist.
~ Er war sofort tot und hat nicht gelitten.
> Du hast diesen Satz selbst geschrieben, an andere, mehr als einmal.
?? Glaubst du ihn?
? Ja. Du brauchst ihn. {nerven +2}
?> Du liest ihn jeden Abend. Nach einem Monat hat das Papier an der Falte ein Loch.
? Nein. Du schreibst dem Leutnant und willst wissen, wie es war. {nerven +3, wissen +1} -> frag
-> ende
:frag
~ Er hat bis zum Morgen nach Ihnen gerufen. Sie haben gefragt.
` },
{ id: 'mondfeld', art: 'fest', zeit: '1942-09-24', bei: 'res42', held: 'alle', t: `
@ stube nacht +tisch | toinette42 l | julien42 ml muede | du r
> Das Radio aus London sagt jeden Abend Sätze, die keinen Sinn haben. Heute sagt es: Die Tante hat ihre Brille wiedergefunden. Toinette stellt das Radio ab und nimmt den Mantel vom Haken. Sie ist Lehrerin in einem Dorf nördlich von Lyon, und die Tante seid ihr.
> Du hast das Feld ausgesucht, ein Stoppelfeld, hart und eben, und es gemessen und nach London beschrieben. Hier im Süden stehen noch keine Deutschen. Hier suchen die Franzosen für sie.
@ kueche nacht +tisch | armand42 l +koffer | colette42 ml | toinette42 mr | du r
> Zwei sollen fliegen. Monsieur Armand mit zwei Koffern, weil London hören muss, was er weiß. Und Julien, der Funker, weil seit August deutsche Peilwagen mit französischen Nummern durch Lyon fahren und seine Straße schon zweimal gefunden haben.
> In der Küche sitzt noch jemand. Ein Mädchen von sieben Jahren, das seine Suppe isst, ohne den Löffel an den Teller zu stoßen.
toinette42: Das ist Colette, meine Nichte aus Grenoble. Sie redet nicht viel.
> Dann schickt sie das Mädchen seine Schuhe holen und sagt den Rest. Ende August hat die Polizei des Marschalls in der Gegend von Lyon über tausend ausländische Juden verhaftet, in einer Nacht. In dem Lager in Vénissieux haben Helfer die Kinder herausgeholt, hundertacht, und jede Mutter musste unterschreiben, dass sie ihr Kind hergibt. Danach sind die Busse zum Bahnhof gefahren.
toinette42: Sie ist aus Mannheim. Sie heißt anders. Mehr hat mir niemand gesagt, und sie sagt es auch nicht. Auf der Liste für heute Nacht steht sie nicht. Ich wollte nur, dass du sie siehst, bevor es schnell gehen muss.
! mondfeld
:drueben
{wenn hier.mond_kind}{dann gerettet +3, ruf_grund -1, nerven -1}
{wenn hier.mond_julien}{dann gerettet +2, schuld +1, ruf_grund +1}
{wenn hier.mond_koffer}{dann gerettet +2, schuld +1, ruf_grund +2}
@ kueche nacht +tisch | toinette42 l muede | du r muede
> Um vier sitzt ihr wieder in der Küche. Auf dem Tisch steht noch der Teller von der Suppe.
{wenn hier.mond_kind}> Die beiden Koffer habt ihr in Bonnets Ofen verbrannt, Blatt für Blatt, es hat zwei Stunden gedauert. Bonnet hat zugesehen und nichts gefragt. Die Liste mit den elf Adressen hast du zuletzt hineingelegt.
{wenn hier.mond_kind}toinette42: Sie ist die Leiter hinaufgeklettert, als hätte sie das geübt. Und oben hat sie sich hingesetzt und die Hände in den Schoß gelegt, wie in der Schule.
{wenn hier.mond_julien}@ kueche nacht +tisch | julien42 l lacht | toinette42 ml muede | du r muede
{wenn hier.mond_julien}julien42: Vier Wochen. Was sind vier Wochen? Ich zieh um, ich funk nur noch kurz, und nie zweimal vom selben Dach.
{wenn hier.mond_julien}> Er isst die kalte Suppe auf, die das Mädchen übrig gelassen hat. Ohne den Schal sieht er aus wie fünfzehn.
{wenn hier.mond_koffer}@ kueche nacht +tisch | colette42 l schlaf | toinette42 ml muede | du r muede
{wenn hier.mond_koffer}> Das Mädchen ist am Tisch eingeschlafen, den Kopf neben dem Teller. Um Mitternacht hat es unter einem Flügel gestanden, so nah, dass der Wind ihm die Mütze vom Kopf genommen hat. Die Mütze liegt noch auf dem Feld.
{wenn hier.mond_koffer}toinette42: Dann bleibt sie eben meine Nichte. Ich muss ihr nur Grenoble beibringen.
{wenn hier.mond_kuh}> Der Brigadier ist am Sonntag in der Kirche. Er setzt sich eine Bank vor euch und dreht sich nicht um.
{wenn hier.mond_spuren}> Der Hauptmann aus Bourg war um sieben da. Er hat fünf Kühe gesehen und ein zertrampeltes Feld und ist frühstücken gegangen.
{wenn hier.mond_spurda}> Am Morgen stehen zwei Striche im Stoppelfeld, vierzehn Zentimeter breit und schnurgerade, und am Ende ein Kringel. Der Hauptmann aus Bourg lässt sie fotografieren. Das Feld steht jetzt in einer Akte.
{dann folge mond46 1946-05..1949}
-> nachwort
:leer
{dann ruf_grund -1, nerven +1, schuld +1}
@ wege nacht | toinette42 l +lampe | colette42 ml | julien42 m muede | du r nah mantel
> Irgendwo über euch hat einer drei Stunden lang mit der Karte auf den Knien hierhergefunden, und jetzt fliegt er drei Stunden zurück. Den ganzen Weg über besetztes Land, allein, für nichts.
toinette42: In vier Wochen ist wieder Mond.
> In vier Wochen regnet es. Armand kommt über Spanien heraus, zu Fuß. Das Mädchen bleibt bei Toinette. Julien zieht um, zweimal, und funkt weiter.
{dann mond_leer, folge mond46 1946-05..1949}
-> nachwort
:gefasst
{dann nerven +2}
{wenn hier.mond_kind}{dann gerettet +3, ruf_grund -1}
{wenn hier.mond_julien}{dann gerettet +2, schuld +1}
{wenn hier.mond_koffer}{dann gerettet +2, schuld +1}
@ amt nacht +schreibtisch | gend42 l muede | du r
> Die Wache hat einen Schreibtisch, eine Pritsche und einen Ofen. Der Brigadier schreibt deinen Namen in ein Buch, den falschen, und fragt, was du auf dem Feld gesucht hast.
gend42: Schreiben wir: ein Schaf.
> Er schreibt „Schaf“. Dann sieht er lange auf das Wort.
{wenn hier.mond_ab}gend42: Der Junge will ein Flugzeug gesehen haben. Ich habe ihm gesagt, dass er zu viel Mondlicht verträgt oder zu wenig. Um sechs ist hier niemand, da hole ich Brot. Die Tür klemmt, man muss sie anheben.
{wenn !hier.mond_ab}gend42: Heute Nacht ist einer dreimal über uns gekreist und wieder weggeflogen. Das hat bestimmt nichts mit dem Schaf zu tun. Um sechs ist hier niemand, da hole ich Brot. Die Tür klemmt, man muss sie anheben.
{wenn !hier.mond_ab}{dann mond_leer, schuld +1}
{dann folge mond46 1946-05..1949}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Bei Vollmond landeten Lysander der Royal Air Force auf Feldern in Frankreich, unbewaffnet, mit einem einzigen Mann, der nach Karte und Uhr flog. Drei Taschenlampen bildeten ein L auf dem Kopf, ungefähr hundertvierzig Meter lang, und vorher musste der verabredete Buchstabe stimmen. Am Boden blieben sie selten länger als drei Minuten. Nasse Wiesen waren gefährlicher als Gendarmen. Insgesamt brachten sie 101 Menschen hinein und 128 heraus.
> In der Nacht zum 26. August 1942 begann in der unbesetzten Zone die große Razzia auf ausländische Juden. In das Lager von Vénissieux bei Lyon kamen über tausend Menschen. Helfer um den Priester Alexandre Glasberg und das Kinderhilfswerk OSE brachten in der Nacht zum 29. August 108 Kinder heraus und versteckten sie. 545 Menschen wurden ausgeliefert und deportiert.
> Deutsche Peilwagen mit französischen Kennzeichen suchten seit dem Spätsommer 1942 im Süden nach Funkern, mit Erlaubnis der Regierung in Vichy.
> Toinette, Julien, Armand, das Mädchen, der alte Bonnet, die Gendarmen und dieses Feld sind erfunden. Dass eines der Kinder ausgeflogen wurde, ist nicht bekannt. Das Feld ist im Spiel kürzer, als es sein müsste.
` },
{ id: 'schule_im_wald', art: 'fest', zeit: '1942-12..1943-06', bei: 'res43', held: 'alle', t: `
@ wald | partisan l +gewehr | partisan 32 weit | partisan 44 weit | du r
> Die Neuen sind achtzehn und haben Holzgewehre. Einer fragt, wie die Deutschen denken. Alle sehen dich an.
?? Du bist der einzige Deutsche hier. Was sagst du?
? „Pünktlich.“ {ruf_truppe +1}
?> Alle lachen, nur der Jüngste nicht. Er schreibt es auf. Von da an stehen jeden Morgen vor sechs zwei Mann an der Straße.
? „Fragt mich nicht wie die. Fragt mich, wie sie fliegen.“ {ruf_grund +1, wissen +1}
?> Du zeigst es ihnen mit drei Tannenzapfen. Am Abend werfen sich alle rechtzeitig hin, und nach der richtigen Seite.
` },
{ id: 'theater', ort: 'Bowmanville', art: 'fest', zeit: '1942-03-07', bei: 'pow42', t: `
@ lager schnee +zaun | englaender 20 weit | landser 34 weit | landser 46 weit | du r
> Tausend Mann hinter Stacheldraht, und keiner hat etwas zu tun. Also gibt es einen Sprachkurs, ein Orchester, einen Hühnerstall und eine Theatergruppe. Der Lagerälteste hat „Die Räuber“ verboten, wegen der Stimmung. „Minna von Barnhelm“ hat er erlaubt, weil ein preußischer Major darin vorkommt.
@ atelier | stett42 l nah | kort42 50 weit | du r nah
stett42: Ein Lustspiel, Herrschaften! Von einem entlassenen Offizier, der kein Geld mehr hat und glaubt, er sei nichts mehr wert. Und von einer Frau, die da anderer Meinung ist. Hat noch jemand Fragen?
> Dich hat er zum Souffleur gemacht, weil du beim Vorsprechen jeden Satz so gesagt hast, als stünde er in einer Betriebsanleitung.
! minna42
:weiter
{dann ruf_truppe +2}
{wenn hier.minna_ausreden}{dann nerven +1}
@ atelier | landser l hinten | landser ml hinten | kort42 60 | du r
> Hundertachtzig Männer stehen. Es ist kein Beifall, es ist etwas anderes, für das es im Theater kein Wort gibt. Ein kanadischer Posten an der Tür hat die Mütze abgenommen. Er versteht kein Deutsch.
{wenn hier.minna_hand}> Franziska heißt eigentlich Ewald und ist Funkmaat auf einem U-Boot gewesen. Er hält Kortmanns Hand noch, als der Vorhang längst zu ist. Keiner macht einen Witz darüber, nicht an diesem Abend und auch später nicht.
-> danach
:vorhang
{dann nerven +2, ruf_truppe +1}
@ atelier | kort42 l traurig | du r
> Du setzt dich neben ihn auf die Bretter. Er faltet den Brief zusammen, genau in den alten Kniffen. Dann zieht er sich die Locken vom Kopf, sie sind aus einem Schiffstau, und sagt: „Die Katze heißt Emma. Das hätte sie dazuschreiben können.“
-> danach
:danach
@ lager nacht schnee +zaun | kort42 l mantel | du r
> Später steht ihr am Zaun. Der See ist zugefroren, man hört ihn arbeiten, ein tiefer Ton, wie von sehr weit weg.
?? „Sagen Sie mal“, fragt Kortmann, „war Ihre Fliegerei eigentlich für irgendwas gut?“ Was antwortest du?
? „Nein. Für Ihre Straße nicht und für keine andere.“ {schuld -1, nerven +1}
?> „Danke“, sagt er. „Alle anderen haben gesagt: Wir zahlen es denen heim.“ Dann hört ihr wieder dem Eis zu.
? „Ich weiß, wie man so ein Flugzeug baut. Wofür es gut ist, hat mir keiner beigebracht.“ {wissen +1}
?> Er lacht zum ersten Mal an diesem Tag, ein bisschen. „Dann sind wir schon zwei“, sagt er. „Ich habe nur gelernt, hinten herauszuschießen.“
{dann folge minna52 1950-02..1954}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In Bowmanville am Ontariosee lag seit Ende 1941 das Lager 30, eine frühere Erziehungsanstalt für Jungen. Gefangene deutsche Offiziere hatten dort Sportplätze, ein Schwimmbad, Unterricht und eigene Aufführungen. Sowjetische Gefangene verhungerten zur selben Zeit in deutschen Lagern unter freiem Himmel.
> „Minna von Barnhelm oder das Soldatenglück“ schrieb Lessing nach dem Siebenjährigen Krieg, gedruckt wurde es 1767. Alles, was auf der Bühne im Buch steht, ist sein Wortlaut, auch „Er kömmt doch gewiß?“.
> Diese Aufführung, Paul Kortmann, von Stetten und der Brief sind erfunden. Bombenangriffe auf Gelsenkirchen gab es seit 1940.
` },
{ id: 'kohlsuppe', art: 'fest', zeit: '1941-08..1943-05', bei: 'sugef bao', t: `
@ lager schnee | rotarmist l nah | du r muede
> Ein Posten, kaum älter als deine Schüler, zeigt dir ein Bild von einem Haus. Dann macht er mit der Hand ein Flugzeug und mit dem Mund eine Bombe. Dann steckt er das Bild wieder ein. Das Haus steht nicht mehr. Er weiß, dass du Flieger bist.
?? Er sieht dich an und wartet. Was tust du?
? „Verzeih“, sagen. [russisch ? Du weißt, wie man es ausspricht. | Auf Deutsch, weil du es nicht anders kannst.] {ruf_truppe +1, schuld -1}
?> Er sieht dich an, als wäre das Wort zu klein. Am nächsten Tag schwimmt in deiner Suppe ein Stück Kartoffel.
? Zu Boden sehen. {nerven +1}
?> Er wartet noch eine Weile. Dann geht er weiter. Links von dem Haus stand ein Birnbaum, das weißt du jetzt für immer.
` },
{ id: 'spitfire', art: 'fest', zeit: '1941-09..1943-05', bei: 'ata42 ata43', held: 'alle', t: `
@ messe +tisch | frau l nah leder barhaupt jung | du r
> Eine Pilotin, zwanzig, Seidenstrümpfe unter dem Fliegeranzug, setzt sich in der Kantine zu dir, weil sonst nichts frei ist. Sie bemerkt deinen Akzent und isst weiter. Nach dem Pudding fragt sie doch.
frau: Which side of Berlin?
? „Die, die ihr heute Nacht nicht trefft, hoffe ich.“ {ruf_truppe +1, nerven +1}
?> Sie legt den Löffel hin. „I only deliver them“, sagt sie, und dann erzählt sie dir von ihrem Bruder.
? „South-east. Johannisthal.“ {ruf_truppe +1}
?> „Never heard of it“, sagt sie. Du zeichnest ihr den Platz auf die Serviette, mit der alten Halle, und sie steckt sie ein.
` },
{ id: 'viktor_lager', zeit: '1941-06-22..1943-06', bei: 'lag43', wenn: 'viktor_haft & viktor.lebt', gew: 3, rolle: { maler: 'fort: viktor' }, t: `
@ lager | maler l haeftling +pinsel seite muede | du r
> Der Mann mit dem rosa Winkel, dem Zeichen für den Paragrafen 175, malt dem Kommandanten Postkarten. Er sieht dich, malt weiter und sagt, ohne die Lippen zu bewegen:
maler: Seite 11 in meinem Adressbuch. Ich hatte dich herausgerissen. Sie hatten es schon fotografiert.
?? Es ist Viktor. Ihr habt eine halbe Minute. Was tust du?
? Ihm dein Brot geben. {viktor.bez +3, viktor.kennt = 1, nerven +1}
?> Er isst es nicht. Er schiebt es dem Jungen neben sich hin und malt weiter am Himmel, sehr blau.
? Um Verzeihung bitten. {viktor.bez +1}
?> „Wofür?“, sagt er, ohne aufzusehen. „Es war meine Schrift.“ Dann kommt der Posten.
` },
{ id: 'sechzig', ort: 'Stalingrad', art: 'fest', zeit: '1943-01-22', bei: 'kess', wenn: 'held = hannes & !bei.haft', t: `
@ keller nacht | klavier 50 86 s90 | luedtke43 l | du r feldgrau feld
> Es ist ein Uhr nachts und achtundzwanzig Grad kalt. Im Keller liegen neunzehn Mann, dich mitgezählt. Der Funkwagen, für den man dich hergeschickt hat, steht seit Weihnachten ohne Benzin auf der Straße.
> Obergefreiter Lüdtke war Organist in Stendal. Jede Nacht spielt er auf dem Klavier, das hier schon stand, als ihr kamt. Schumann, „Träumerei“. Es dauert zwei Minuten und vierzig Sekunden, sagt er, so lange friert keiner ein, weil jeder wissen will, ob er den Schluss noch kann.
luedtke43: Das Holz ist aus. Und Brot gibt es nur noch, wenn es einer holt.
held: Wo?
luedtke43: Hinter dem Bahnhof, über den Platz. Ich würde ja gehen. Aber wer spielt dann?
> Er lacht dabei nicht. Er hat drei Finger an der linken Hand, die er nicht mehr spürt.
! sechzig
:keller
{dann ruf_truppe +1, nerven +1}
@ keller nacht | luedtke43 l muede | [hier.sechzig_klavier ? kiste 50 90 s80 | klavier 50 86 s90] | du r feldgrau feld sitzt muede
{wenn hier.sechzig_klavier}> Wo das Klavier stand, ist an der Wand ein helles Rechteck. Lüdtke setzt sich davor und spielt auf dem Rand einer Kiste. Man hört nichts. Alle hören es.
{wenn !hier.sechzig_klavier}> Lüdtke setzt sich ans Klavier und spielt, was er jede Nacht spielt. Einer summt mit, falsch und sehr leise.
{wenn hier.sechzig_gehoert}held: Das hohe F leiser. Es ist eine Frage, keine Antwort.
{wenn hier.sechzig_gehoert}> Er nimmt die Hände von den Tasten und sieht dich an, als hättest du ihn beim Vornamen gerufen. Dann spielt er es noch einmal, leiser.
{wenn hier.sechzig_zehn}@ keller | kolbe43 l +zeitung | landser m muede | landser mr zu | du r feldgrau feld
{wenn hier.sechzig_zehn}> Um sieben kommt Kolbe zählen. Zehn Mann stehen an der Wand, jeder mit einem Gewehr. Drei davon werden von den Nebenleuten gehalten, man sieht es an den Händen. Kolbe sieht es auch. Er schreibt: zehn.
{wenn hier.sechzig_holz_genommen}{dann schuld +2}
{wenn hier.sechzig_holz_genommen}> Am nächsten Abend stehst du oben an der Treppe. Aus dem Keller drüben kommt kein Rauch. Du sagst dir, dass dort auch vorher keiner kam.
{wenn hier.sechzig_frau | hier.sechzig_geheizt}{dann schuld -1}
{wenn hier.sechzig_frau | hier.sechzig_geheizt}> Zwei Tage später liegt vor eurer Tür ein Bündel Holz, ordentlich verschnürt. Im Schnee ist eine Spur, sehr klein, und sie läuft den ganzen Weg zurück.
{wenn hier.sechzig_zwei}{dann schuld +1, nerven +1}
{wenn hier.sechzig_zwei}> Die beiden, die nicht mehr aufgewacht sind, legt ihr in den Hof. Der Boden ist zu hart. Lüdtke schreibt die Namen auf ein Notenblatt, auf die Linien, damit sie gerade stehen.
{wenn hier.sechzig_leer}{dann ruf_truppe -1}
-> folgen
:erfroren
{dann verwundet +1, zehen, nerven +2}
@ keller nacht | sani43 l muede | du m liegt verband | anton43 r sitzt
> Der Junge aus dem Lazarettkeller hat dich gefunden. Er ist auf den Knien hinausgekrochen, weil er ohne Schuhe nicht gehen kann, und hat dich an der Kapuze hereingezogen. Es hat eine halbe Stunde gedauert.
sani43: Zwei Zehen. Mehr nehm ich Ihnen nicht ab. Sie werden kaum merken, dass Sie sie nicht mehr haben.
> Das Brot hat ein anderer geholt. Im Keller sagt keiner etwas dazu. Lüdtke hat dein Stück aufgehoben.
-> folgen
:verwundet
{dann verwundet +1, nerven +1}
@ keller nacht | sani43 l muede | du m liegt verband | anton43 r sitzt
> Es ist ein Loch in der linken Schulter, vorn hinein und hinten hinaus. „Sauber“, sagt der Sanitäter, „so etwas sieht man gern.“ Er verbindet dich mit einem Tischtuch.
> Neben dir sitzt der Junge ohne Schuhe. Er hat die ganze Nacht auf dich aufgepasst, damit dir keiner deine nimmt.
-> folgen
:gefangen
{dann gefangen = 1, nerven +2}
@ ruinen nacht +schutt | rotarmist l | russe r | du m liegt
> Sie ziehen dich in einen Keller auf der anderen Seite. Ein Offizier mit müden Augen stellt dir elf Fragen auf Deutsch. Auf neun weißt du die Antwort, und er weiß sie schon.
russe: Wie viele leben noch in eurem Keller?
held: Neunzehn. Achtzehn, ohne mich.
> Er schreibt es nicht auf. Er schneidet ein Stück Brot ab, wiegt es in der Hand und gibt es dir. Es sind mehr als sechzig Gramm. Du isst es und schämst dich, und beides hört nicht auf.
-> folgen
:folgen
{wenn hier.sechzig_brief}{dann folge karlbrief 1945-08..1950}
{dann folge luedtke55 1955-10..1955-12}
{wenn hier.sechzig_anton | hier.sechzig_wahrheit}{dann folge anton46 1946-05..1951}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die sechste Armee war seit dem 22. November 1942 eingeschlossen. Göring hatte fünfhundert Tonnen Nachschub am Tag versprochen, im Durchschnitt kamen nicht einmal hundert. Aus dreihundert Gramm Brot wurden hundert, dann sechzig.
> Dass Verwundete nichts mehr zu essen bekommen sollten, wurde in den letzten Januartagen befohlen. Der Zahlmeister im Spiel kommt diesem Befehl zuvor.
> Den Satz mit den sieben Sekunden und das Ticken der Uhr haben die sowjetischen Lautsprecher wirklich gesendet. Die Zahl war Propaganda.
> In den Kellern derselben Stadt lebten Tausende Einwohner. Viele waren aus ihren eigenen Häusern vertrieben worden, man hat ihnen Vorräte und Kleidung genommen, und die meisten sind verschleppt worden oder gestorben. Am Ende zählte man in der zerstörten Stadt rund zehntausend. Von den etwa hunderttausend deutschen Gefangenen kamen fünf- bis sechstausend zurück.
> Der Brunnen mit den Kindern und dem Krokodil stand am Bahnhof. Das Klavier, der Keller, Praskowja Andrejewna, Lüdtke, Anton Huber und die beiden Feldgendarmen sind erfunden.
> In der Gedenkhalle von Wolgograd läuft heute Musik, wenn man an den Namen der gefallenen Rotarmisten vorbeigeht. Es ist die „Träumerei“ von Robert Schumann.` },
{ id: 'behaelter', ort: 'Cholm', art: 'fest', zeit: '1942-02-05', bei: 'demj', wenn: 'held = hannes & !bei.haft', t: `
@ schnee | ju52 50 40 s120 | rauch 62 60 s90 | du mr pelzmuetze | flieger l muede
> Cholm am Lowat, dreieinhalbtausend Mann in einer Kleinstadt, ringsum eingeschlossen. Am Dienstag bist du mit einer Ju hineingeflogen. Der Landeplatz liegt vor der eigenen Linie, zweihundert Meter lang, und beide Seiten sehen zu. Du hast noch die Tür aufgemacht. Dann haben sie sie dir unter den Händen zerschossen.
> Seitdem landet keiner mehr. Sie werfen ab, aus dreihundert Metern, durch Wolken.
@ keller nacht | wessel42 l | du r pelzmuetze sitzt
> Im Keller an der Straße nach Norden liegen dreiundzwanzig Verwundete und dazwischen fünf Leute aus der Stadt, denen das Haus gehört. Unterarzt Wessel ist sechsundzwanzig. Er hat heute Abend den letzten Vorhang zerschnitten.
wessel42: Von fünf Behältern sind zwei bei uns heruntergekommen und zwei beim Russen. Einer liegt dazwischen, gleich hinter Ihrer Maschine. Sie kennen die Dinger. Sie wissen, wie man die aufbekommt.
held: Wenn der Deckel oben liegt.
wessel42: Dann hoffen wir, dass er oben liegt.
! behaelter
:zurueck
@ keller nacht | wessel42 l | du r pelzmuetze sitzt muede
{wenn hier.behaelter_leer}{dann nerven +1}
{wenn hier.behaelter_leer}> Wessel sieht auf den leeren Schlitten und dann auf deine Hände. Er nimmt die Hände zuerst. „Morgen hängt noch die Gardine vom Klassenzimmer“, sagt er.
{wenn hier.behaelter_leer}held: Der Deckel lag unten.
{wenn hier.behaelter_leer}> Von dem anderen, der davorlag, sagst du nichts. Du denkst die halbe Nacht daran, ob er es noch einmal versucht hat.
{wenn hier.behaelter_leer}-> spaeter
{wenn hier.behaelter_hand}{dann nerven -1, folge mitja45 1945-06..1946-10}
{wenn hier.behaelter_pistole}{dann schuld +1, nerven +1, folge mitja45 1945-06..1946-10}
> Wessel packt aus, als wäre es ein Geburtstag. Er riecht an den Binden. Er zählt sie laut, und ein paar von denen auf dem Boden zählen mit.
{wenn hier.behaelter_munition}> Den Kasten Munition stellt er an die Tür, weit weg vom Verbandzeug. Am Morgen holt ihn einer. Am Morgen schießt das Maschinengewehr an der Schneemauer wieder, lange, und von drüben antwortet eins.
{wenn hier.behaelter_munition}{dann schuld +1}
{wenn hier.behaelter_alles | hier.behaelter_handschuh}> In dem einen Sack klebt etwas Braunes am Tragegriff. Wessel sieht es, denn er sieht so etwas immer. „Das ist Haut“, sagt er. Du siehst nach, ob es deine ist.
{wenn hier.behaelter_pistole}-> spaeter
wessel42: Das ist ein halber Behälter. Wo ist der Rest?
?? Er fragt leise. Zwischen den Pritschen sitzt ein Feldwebel und schreibt für die Division auf, was hereinkommt. Was sagst du?
? „Beim Aufschlag kaputtgegangen.“ {behaelter_verschwiegen}
?> Wessel sieht dich an. Dann diktiert er laut, zum Feldwebel hinüber: „Behälter beschädigt, Inhalt zur Hälfte verloren.“ Und leise, ohne dich anzusehen: „Wie heißt er?“ „Mitja“, sagst du.
? „Den hat der, der mir beim Heben geholfen hat.“ {behaelter_gesagt, akte +1}
?> Der Feldwebel hört auf zu schreiben. Wessel sagt sehr schnell: „Fieber. Er hat Fieber, das sehen Sie doch.“ Er legt dir die Hand auf die Stirn, und sie ist eiskalt. Der Feldwebel schreibt trotzdem etwas auf.
-> spaeter
:spaeter
@ schnee nacht | ju52 50 28 s80 | wessel42 l | du r pelzmuetze
> Am 8. Februar fliegt noch einmal eine Maschine Verwundete aus, für lange Zeit die letzte. Wessel braucht einen vorn, der den Platz kennt. So kommst du heraus. Er bleibt. Er winkt nicht, er hat beide Hände voll.
-> nachwort
:erfroren
{dann verwundet +1, nerven +1}
@ keller nacht | wessel42 l | du m liegt verband
> Ewald von der Schneemauer hat dich geholt, an den Füßen, wie einen Schlitten. Wessel reibt dir die Hände mit Schnee ein, weil man das so gelernt hat, und hört dann damit auf, weil er etwas anderes gelesen hat.
wessel42: Die Finger bleiben dran. Fragen Sie mich nicht, warum.
> Den Behälter hat am Morgen keiner mehr gesehen. Nur die Schleifspur, und sie geht nach Norden.
-> spaeter
:verwundet
{dann verwundet +1, nerven +1}
@ keller nacht | wessel42 l | du m liegt verband
> Er verbindet dich mit einem Vorhang, auf dem Mohnblumen sind. Es sind schöne Mohnblumen, sagt er, die Lehrerin hat sie selbst gestickt, und du blutest an den richtigen Stellen.
-> spaeter
:gefangen
{dann gefangen = 1, nerven +2}
{wenn hier.behaelter_hand}{dann folge mitja45 1945-06..1946-10}
@ schnee nacht | rotarmist l | russe ml | du r pelzmuetze
> Ihr geht über den Fluss, der so fest ist wie eine Straße. Im ersten Haus hinter der Linie ist es warm. Ein Offizier fragt dich auf Deutsch nach deinem Verband, und auf dem Tisch steht ein Teller Suppe, und er sagt nicht, für wen.
{wenn hier.behaelter_hand}> Mitja steht an der Tür. Er sagt etwas zu dem Offizier, und der Offizier schreibt es nicht auf. Dann schiebt er dir den Teller hin.
{wenn !hier.behaelter_hand}> Du siehst ihn zu lange an. Der Offizier isst sie selbst, langsam, und fragt dabei weiter.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Cholm war vom 21. Januar bis zum 5. Mai 1942 eingeschlossen, bei bis zu 46 Grad Kälte. Der Landeplatz lag unter Beschuss vor der eigenen Linie. Am 3. Februar gingen dort drei Ju 52 verloren, bis zum 8. wurden noch über fünfhundert Verwundete ausgeflogen, danach kam Nachschub nur noch aus der Luft und mit Lastenseglern.
> Die Stadt hatte vor dem Krieg rund sechstausend Einwohner. Viele saßen in denselben Kellern wie die Soldaten, und um sie hat sich keine der beiden Seiten in ihren Berichten viel gekümmert.
> Deutsch war in sowjetischen Schulen die häufigste Fremdsprache. An „Anna und Marta baden“ erinnern sich in Russland heute noch viele.
> Mitja, Unterarzt Wessel, Ewald, die Landung am 3. Februar und dieser Behälter sind erfunden. Dass Soldaten beider Seiten einander an solchen Stellen in Ruhe gelassen haben, ist vielfach erzählt und fast nie aufgeschrieben worden.` },
{ id: 'tueren', art: 'fest', zeit: '1943-02-26', bei: 'vers', held: 'alle', wenn: '!bei.haft', t: `
@ strasse abend | huebner43 l nah | du r nah
{wenn lene_zettel43}> Lene hat es zwei Männern von den Lippen gelesen, und heute Abend, am Freitag, bekommst du die Bestätigung.
> An der Haltestelle spricht dich ein Mann an, den du nur vom Sehen kennst: Hübner, Meister bei Osram, Parteiabzeichen am Mantel.
huebner43: Morgen früh um sechs soll ich vierzig Frauen auf den Hof stellen. Mit Mantel. Wozu, hat mir keiner gesagt. Ich habe gefragt, und da hat man mich angesehen.
> Er steckt dir einen Zettel zu. Sieben Namen, eine Straße in Moabit, drei Hausnummern. „Die wohnen alle beieinander. Ich kann da nicht hin. Ich habe das da am Mantel.“
huebner43: Man sagt, Sie kennen Leute. Ich will nicht wissen, welche.
{wenn dora.da & !dora.versteckt}> Dora weiß von nichts. Sie hat zur Strafe zwei Schichten hintereinander, bei Siemens, und kommt vor morgen früh nicht durch das Tor.
@ stube nacht +tisch | du m +lampe
> Bis Mitternacht hast du drei Plätze zusammen: einen Sargtischler, eine Kohlenhandlung, einen Wirt mit einer Kegelbahn. Zusammen passen sechs Menschen hinein. Auf dem Zettel stehen sieben Namen, und du weißt nicht, wer zu den Namen alles dazugehört.
! tueren
:morgen
{dann nerven +1, ruf_grund +2}
{wenn hier.tueren_strasse}> Du gehst nicht nach Hause. Du bleibst an der Ecke stehen, wo man dich hat stehen lassen.
@ strasse | lkw 60 86 s150 | grabowski43 r | du l nah
> Um sechs halten vier Lastwagen vor Nummer 18. Männer in Schwarz springen ab, dazu zwanzig Schutzpolizisten. Grabowski liest die Namen von seiner Liste, laut, wie ein Lehrer.
{wenn hier.heil >= 1 | hier.tueren_baruch | hier.tueren_levyallein | hier.tueren_zuhause | hier.tueren_britz}{dann gewarnt43, gerettet +2, akte +1}
{wenn hier.heil >= 1 | hier.tueren_baruch | hier.tueren_levyallein | hier.tueren_zuhause | hier.tueren_britz}grabowski43 (ruft): Verzogen!
{wenn hier.heil >= 1 | hier.tueren_baruch | hier.tueren_levyallein | hier.tueren_zuhause | hier.tueren_britz}> Er ruft es noch ein paar Mal. Jedes Mal macht er einen Strich.
{wenn hier.tueren_brief}> Der Justizrat kommt herunter, bevor sie bei ihm klopfen können. Er trägt den Hut und den Koffer. In der Haustür dreht er sich noch einmal um und macht im Treppenhaus das Licht aus.
{wenn hier.tueren_karte}> Die Wolffs gehen Arm in Arm. Frau Wolff sagt etwas zu dem Polizisten und zeigt auf den Briefkasten.
{wenn hier.tueren_keinplatz}{dann schuld +2, nerven +1}
{wenn hier.tueren_keinplatz}> Und dann siehst du die, denen du die Hand gegeben hast. Sie sind nach Hause gegangen. Wohin denn sonst.
{wenn hier.tueren_strasse}{dann schuld +1, nerven +1}
{wenn hier.tueren_verloren}{dann schuld +1}
{wenn hier.tueren_zuhause}{dann versteckt +1, akte +1}
{wenn hier.tueren_zuhause}> Als du heimkommst, liegen auf dem Hängeboden mehr Menschen, als Platz haben. Keiner sagt etwas. Einer rückt.
{wenn hier.tueren_simon}{dann folge tueren46 1946-02..1946-11}
{wenn hier.tueren_brief}{dann folge haifa47 1946-10..1948-04}
{wenn hier.tueren_marcus | hier.tueren_britz}{dann folge peter55 1954-09..1955-10}
{wenn !hier.tueren_tor}-> nachwort
@ fabrik | baruch43 l fern | lkw 56 86 s130 | du r nah
> Du rennst die zehn Minuten bis zum Werk. Die Frauen von der Nachtschicht stehen schon auf der Ladefläche, in Kitteln, manche ohne Mantel. Ganz hinten sitzt eine mit grünem Kopftuch und hält einen Stapel gefalteter Kittel auf dem Schoß.
?? Zwischen dir und ihr stehen zwei Posten. Sie hat dich noch nicht gesehen, und sie kennt dich nicht. Was tust du?
? Rufen: „Hanna und Ilse sind schon weg!“ {tueren_mutter, akte +1, nerven +1} -> ruft
? Stehen bleiben, bis sie dich ansieht, und nicken. {tueren_mutter} -> nickt
? Umkehren. Es ändert nichts mehr. {schuld +1} -> kehrt
:ruft
> Der Posten fährt herum. Du sagst, das sei eine Kollegin gewesen, ihr Töchter hätten Theaterkarten. Er schreibt deinen Namen auf.
> Auf dem Wagen hat sie den Kopf gehoben. Sie lacht, über das ganze Gesicht, und die anderen sehen sie an, als hätte sie den Verstand verloren.
-> nachwort
:nickt
> Es dauert, bis sie dich findet. Du nickst. Sie runzelt die Stirn. Dann hältst du zwei Finger hoch und zeigst mit dem Daumen über die Schulter, fort, weg.
> Sie legt den Stapel Kittel neben sich auf die Bank, streicht ihn glatt und nickt zurück. Der Wagen fährt an.
-> nachwort
:kehrt
> Am Abend kommt eine Postkarte ohne Absender, in der Bahn geschrieben: „Haben Sie sie gesehen?“ Du trägst sie eine Woche mit dir herum.
-> nachwort
:gefasst
{dann tueren_gefasst, akte +2, schuld +1, nerven +1}
@ amt nacht | polizist l +brief | du r muede
> Zoch hat dich am Kragen bis zur Wache gebracht. Ein Wachtmeister spannt einen Bogen ein.
polizist: Was hatten Sie nachts in fremden Treppenhäusern zu suchen?
held: Kohlen.
> Er sieht deine Hände an, und an den Händen ist wirklich Kohle. Überall hängen Plakate mit dem Kohlenklau, einem Mann mit Sack und Katzengesicht. Er schreibt: „Kohlenklau, auf frischer Tat“, und ist beinahe froh.
> Um sechs hältst du dich am Zellengitter fest. Die Lastwagen fahren am Fenster vorbei, einer nach dem anderen, erst leer, dann nicht mehr leer. Um zehn lassen sie dich gehen, gegen fünfzig Mark.
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Am 27. Februar 1943 verhafteten Gestapo, SS und Polizei in Berlin über achttausend jüdische Menschen, die meisten an ihren Arbeitsplätzen. Vorher warnten Kollegen, Vorarbeiter und in einem Fall sogar ein Polizist. Rund viertausend entkamen zunächst. Mehr als die Hälfte von ihnen wurde später gefasst, etwa fünfzehnhundert erlebten in Berlin versteckt das Ende. Der Stern an der Wohnungstür, das Ausgangsverbot bei Nacht und das versiegelte Papier sind belegt. Das Jüdische Krankenhaus in der Iranischen Straße arbeitete bis zum Schluss.
> Die Häuser in der Jagowstraße, alle Bewohner, Zoch, Hübner, Grabowski und die drei Verstecke sind erfunden.
` },
{ id: 'geige', art: 'fest', zeit: '1942-02-18', bei: 'strf', t: `
@ graben nacht mondlos schnee | ott42 l | kreidler42 m muede | du r feldgrau feld
> Nördlich von Welikije Luki liegt ein Stützpunkt, und dort warten achtzig Mann seit vier Tagen auf Brot. Es gibt eine Straße dorthin. Auf den ersten hundertvierzig Metern hat jemand sie vermint, bevor der Schnee kam. Am Dienstag ist ein Lastwagen hineingefahren. Er steht noch da.
ott42: Um halb acht geht der Nachschub hinüber. Um sieben gehen die Leute aus dem Dorf voraus, zwölf Stück. Danach ist die Straße geräumt, so oder so.
> Er sagt es nicht böse. Er sagt es wie einer, der eine Rechnung vorliest, die ein anderer gemacht hat. Er ist vierundzwanzig und hat Rechtswissenschaft studiert.
kreidler42: Herr Leutnant. Geben Sie mir bis sieben. Mich und den da.
ott42: Das Suchgerät ist kaputt, Unteroffizier.
kreidler42: Es findet auch nur Eisen. Die da draußen sind aus Kiefer.
@ graben nacht mondlos schnee | kreidler42 l nah | du r feldgrau feld
> Kreidler war Geigenbauer in Mittenwald, bis er in einem Wirtshaus gesagt hat, was er vom Endsieg hält. Wenn der Leutnant weg ist, holt er etwas aus der Brusttasche, ein Stäbchen Fichtenholz, so lang wie ein kleiner Finger.
kreidler42: Das steht in jeder Geige. Zwischen der Decke und dem Boden, nur geklemmt, nicht geleimt. Nimm es heraus, und sie klingt wie eine Zigarrenschachtel. Wir sagen Stimme dazu. Die Franzosen sagen Seele.
> Er kerbt das Stäbchen oben in einen Stab, so lang wie sein Bein. Unten soll man auf den gefrorenen Boden klopfen, oben das Ohr anlegen.
kreidler42: Holz trägt den Ton. Und ein Kasten klingt wie ein Kasten, ob nun Musik drin ist oder zweihundert Gramm Sprengstoff. Ich hör sie noch, aber ich kann mich nicht mehr bücken, und die Finger sind erfroren. Du bist aus einer Motorenwerkstatt. Du hörst, wenn etwas nicht stimmt.
@ graben nacht mondlos schnee | kreidler42 l nah | du r nah feldgrau feld
> Dann fängt er an, seinen Pullover aufzuribbeln, vom linken Ärmel her. Die Wolle ist rot. Ein weißes Band würde im Schnee keiner sehen. Dein Weg muss morgen früh noch dort liegen, wenn die zwölf ihn gehen, und zwar genau.
! geige
:drueben
@ schnee | lehrerin42 l weit | kreidler42 ml | du r nah mantel feld
{wenn hier.geige_zwoelf}> Zwölf sind losgegangen, und zwölf sind angekommen. Für den Leutnant ist das eine geräumte Straße. Er macht einen Haken.
{wenn hier.geige_elf}> Elf. Kreidler ist die Stelle noch einmal abgegangen und hat gesagt, sie sei schwer zu hören gewesen, eine Handbreit Eis darüber. Du weißt nicht, ob es stimmt oder ob er es für dich gesagt hat.
{wenn hier.geige_weniger}> Du gehst den Faden später noch einmal ab und siehst, wo er zu nah liegt. Man sieht es bei Tag ganz leicht. Die Lehrerin hat dir nichts vorgeworfen. Sie hat dir die Namen gesagt, einen nach dem anderen, damit sie jemand weiß.
{wenn hier.geige_zwoelf}{dann nerven -1}
{wenn hier.geige_elf}{dann schuld +1, nerven +1}
{wenn hier.geige_weniger}{dann schuld +3, nerven +3}
{wenn hier.geige_frei}{dann gerettet +8, akte +1}
{wenn hier.geige_weiter}{dann schuld +2}
{wenn hier.geige_zurueck}{dann gerettet +2, schuld +1}
{wenn hier.geige_frei}@ graben schnee | ott42 l zorn | mohr42 ml muede | kreidler42 mr | du r mantel feld
{wenn hier.geige_frei}ott42: Wo sind die Leute, Mohr?
{wenn hier.geige_frei}mohr42: Verlaufen, Herr Leutnant. Im Nebel.
{wenn hier.geige_frei}> Es ist kein Nebel. Der Leutnant sieht Mohr an, dann Kreidler, dann dich, und du siehst, wie er ausrechnet, was eine Meldung ihn selbst kosten würde. Er schreibt: „Bei der Räumung abgängig.“ Hinter deinen Namen macht er einen Punkt, ganz klein.
{wenn hier.geige_weiter}> Am Abend kommt Kreidler allein vom Stützpunkt zurück. Zwei Kilometer hat er abgeklopft, gebückt, obwohl er sich nicht bücken kann, und die Leute sind hinter ihm gegangen. Mehr erzählt er nicht. Am nächsten Tag schickt man sie auf die Straße nach Nowosokolniki. Da ist Kreidler nicht dabei.
{wenn hier.geige_zurueck}> Zwei Wochen später gibt es wirklich eine andere Straße, bei einer anderen Kompanie. Kreidler erfährt es, weil der Samowar beim Tross steht und die Köche Tee darin machen.
{wenn hier.geige_gemeldet}> Um halb acht fährt der erste Lastwagen hinüber. Bei deinem Fähnchen bremst er, fährt einen Bogen und hupt zweimal, das heißt danke. Der Fahrer heißt Behnke und bringt den achtzig ihr Brot.
{wenn hier.geige_gross}@ schnee rauch | lkw 50 60 s70 | ott42 l | du r mantel feld muede
{wenn hier.geige_gross}> Um halb acht fährt der erste Lastwagen hinüber. Du stehst im Graben und zählst mit. Hinter dem Wrack hört er auf zu fahren. Der Fahrer hieß Behnke. Am Abend vorher hat er Zigaretten verteilt.
{wenn hier.geige_gross}ott42: Sie haben gesagt, die Straße ist frei!
{wenn hier.geige_gross}kreidler42: Für Menschen, Herr Leutnant. Die war aus Holz. Die hört man nicht.
{wenn hier.geige_gross}> Das Brot kommt an diesem Tag nicht an. Du weißt, was du getan hast. Ob es richtig war, fragst du Kreidler nicht, und er dich auch nicht.
{wenn hier.geige_gross}{dann schuld +2, wissen +1}
{wenn !hier.geige_gross & !hier.geige_gemeldet}> Um halb acht fährt der erste Lastwagen hinüber. Hinter dem Wrack liegt eine, die ihr nicht gehört habt, groß wie ein Koffer und ganz aus Holz. Zwölf Menschen sind darüber gegangen, und sie hat sie getragen. Den Lastwagen trägt sie nicht.
-> stimme
:verwundet
{dann verwundet +1, nerven +1}
@ lazarett nacht | kreidler42 l | du r liegt verband
> Drei Zehen, links. Du bist danebengetreten, sagt Kreidler, eine Handbreit, sonst wäre es der Fuß gewesen. Der Arzt hat sie abgeschnitten, ohne dich zu fragen, und den Stiefel hast du behalten dürfen.
{wenn hier.heil >= 12}kreidler42: Sie sind um sieben losgegangen, an deinem Faden, und wo er aufgehört hat, bin ich vor ihnen her. Alle zwölf. Das Mädchen hat gefragt, wem der Schuh gehört.
{wenn hier.heil = 11}kreidler42: Sie sind um sieben losgegangen, an deinem Faden, und wo er aufgehört hat, bin ich vor ihnen her. Elf sind drüben. Frag mich nicht weiter.
{wenn hier.heil < 11}kreidler42: Sie sind um sieben losgegangen, an deinem Faden. Er war zu kurz. Ich hab geklopft, so schnell ich konnte, aber hinter mir stand einer mit der Uhr. §§heil sind drüben.
{wenn hier.heil < 11}{dann schuld +2, nerven +1}
> Er bleibt noch eine Weile sitzen, mit einem Ärmel aus Wolle und einem aus Hemd.
-> stimme
:stimme
@ graben nacht mondlos schnee | kreidler42 l nah | du r nah feldgrau [hier.geige_zehen ? barhaupt | feld]
> In der Nacht, als sonst niemand wach ist, löst er das Stäbchen aus dem Stab und gibt es dir.
kreidler42: Heb du sie auf. Ich verlier hier draußen alles, zuletzt die Finger. Wenn wir heimkommen, brauch ich sie wieder. Sie ist vierzig Jahre alt, so eine kriegst du nicht mehr.
{dann geige_stimme, folge geige47 1947-02..1949}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Die sowjetische Mine PMD-6 war ein Kistchen aus Holz mit einem Klappdeckel und zweihundert Gramm Sprengstoff. Ein bis zwölf Kilo Druck genügten. Metall war fast keines daran, darum fanden die Suchgeräte jener Jahre sie kaum. Auch die großen Minen gegen Panzer wurden aus Holz gebaut.
> Deutsche Einheiten haben Einwohner über verminte Wege getrieben. Überlebende haben es bezeugt, es gibt Fotos, und es gibt Akten: Die 281. Sicherungsdivision befahl im Juli 1943, die Bevölkerung zum Minenräumen heranzuziehen. Sowjetische Kriegsgefangene mussten schon 1941 Minen räumen, auf Görings Anweisung.
> Seit dem Frühjahr 1941 gab es die Bewährungstruppe 500 für verurteilte Soldaten. Dass sie bei Welikije Luki Minen räumte, ist nicht belegt.
> In jeder Geige steht zwischen Decke und Boden ein Stäbchen aus Fichte. Es heißt Stimmstock oder Stimme, auf Französisch âme, die Seele. In Mittenwald baut man seit über dreihundert Jahren Geigen.
> Kreidler, Leutnant Ott, Mohr, Behnke, die zwölf und ihr Dorf und Hannes' Weg sind erfunden. Dass jemand Minen nach dem Klang gesucht hat, auch.` },
{ id: 'kalt41', art: 'fest', zeit: '1941-12-10', bei: 'jost kost', t: `
@ zelt nacht schnee | werkm41 l muede | du mr nah pelzmuetze
> Seit neun Tagen fliegt hier niemand mehr. Die Russen fliegen. Ihre Maschinen kommen morgens aus dem Nebel und sind wieder weg, bevor bei euch der erste Motor hustet.
werkm41: Achtunddreißig Grad. Das Öl ist Talg. Ich habe Batterien im Bett und Zündkerzen im Hemd, und den Motor kann ich mir nicht auch noch ins Bett legen.
@ schnee | rotarmist 24 weit lumpen barhaupt | timo41 40 weit | rotarmist 56 weit lumpen barhaupt hinten | wache 82 weit +gewehr
> Das Rollfeld räumen zwölf Gefangene. Vor drei Wochen waren es dreißig. Sie schlafen hinter dem Platz in einem Schuppen ohne Dach, und sie bekommen einen halben Liter Suppe am Tag, in der man lesen kann, was auf dem Boden der Dose steht. Ihre Mäntel tragen jetzt eure Posten.
> Man kann das wissen, wenn man morgens hinsieht. Die meisten sehen morgens auf das Thermometer.
werkm41: Um sechs an der Maschine. Wir kurbeln, bis sie läuft oder bis uns die Arme abfallen.
! kalt41
:laeuft
{dann ruf_truppe +1}
@ stube nacht | du mr nah muede
{wenn kalt_deckel}> Am Abend nimmst du den Kistendeckel heraus und liest noch einmal, was da eingeritzt ist. Minus dreißig, minus vierzig, minus fünfzig. Unten zwei Buchstaben. Er muss es am ersten Tag gemacht haben, in der Zeit, in der du dachtest, er friert.
{wenn !kalt_deckel}> Am Abend zählst du die Finger nach, die er dir gezeigt hat. Fünf. Für die zweite Nacht hast du geraten, und du hast richtig geraten. Er hätte es gewusst.
> Morgen fliegen vierzig Maschinen, die ohne ihn am Boden geblieben wären. Sie fliegen dorthin, wo er zu Hause war. Du suchst nach einem Satz, in dem beides vorkommt, und findest keinen.
-> danach
:steht
{dann nerven +1}
@ stube nacht | du mr nah muede
> Deine eigene Maschine steht, und auf dem Platz laufen vierzig andere, mit Benzin im Öl, nach dem Zettel, der jetzt in jeder Halle hängt. Es ist seine Tabelle. Nur dass keiner mehr da ist, der sie dir erklärt.
> Morgen fliegen sie wieder. Sie fliegen dorthin, wo er zu Hause war.
-> danach
:danach
{wenn kalt_posten}{dann schuld +1}
{wenn kalt_posten}> Das Brot hat der Posten selbst gegessen, im Stehen. Du hast nicht gefragt, ob der Mann deswegen am nächsten Morgen nicht mehr da war. Du hast ausgerechnet, dass es sich nicht feststellen lässt.
{wenn kalt_nichts}{dann schuld +1}
{wenn kalt_nichts}> Dein Brot hast du am Abend gegessen. Es war genug, dass etwas davon übrig geblieben wäre.
{wenn kalt_gefangener}> Den Hauptmann hat es einen Augenblick lang gestört, was du gesagt hast. Man sah, dass er überlegte, ob man sich bei so jemandem bedanken müsste. Dann hat das Telefon geläutet.
{wenn kalt_brot | kalt_name | kalt_deckel}{dann folge timofej49 1949-05..1951}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Der Dezember 1941 war an der Ostfront einer der kältesten des Jahrhunderts, an vielen Tagen standen die deutschen Flugzeuge still. Dass man abends Benzin in das warme Öl gibt, steht schon im Handbuch der Me 109 vom Mai 1941. In mehreren Erinnerungen heißt es, ein sowjetischer Gefangener habe es den Deutschen gezeigt. Beweisen lässt sich das nicht. Die Mengen im Spiel sind gerundet.
> Von den etwa 3,3 Millionen sowjetischen Soldaten, die 1941 in deutsche Gefangenschaft kamen, waren bis zum Frühjahr 1942 rund zwei Millionen tot, die meisten verhungert, erfroren oder erschossen. Die Rationen für Gefangene, die nicht arbeiteten, wurden im Oktober 1941 absichtlich so gekürzt, dass man davon nicht leben konnte. Insgesamt starben etwa drei Millionen.
> Der Platz, der Hauptmann und Timofej Sorokin sind erfunden. In jedem Ausgang ist Timofej am zweiten Morgen fort. Das ist keine Strafe für eine falsche Antwort, sondern das, was in diesem Winter gewöhnlich war.
` },
{ id: 'tonnen42', ort: 'Tazinskaja', art: 'fest', zeit: '1942-11-27', bei: 'stal', t: `
@ zelt nacht schnee | bommel42 l +glas | du mr liegt muede
> Neununddreißig Fieber. Bommel hat dir drei Decken gebracht und einen Schnaps, und die Maschine fliegt heute ein anderer. Am Nachmittag steht ein Zahlmeister vor deinem Feldbett und sieht dich an, als wolle er dich inventarisieren.
wrede42: Können Sie sitzen? Können Sie rechnen? Dann stehen Sie auf.
@ zelt nacht +tisch | wrede42 l nah +buch | du r muede
> Der Tisch der Einsatzleitung ist eine Tür auf zwei Kisten. Darauf liegen eine Karte, ein Telefon und Wredes Heft. Es hat zwei Spalten. Über der einen steht „geladen“, über der anderen „angekommen“.
wrede42: Bei Demjansk waren es hunderttausend Mann, und es hat gerade so gereicht. Hier sind es dreimal so viele, und es ist weiter und kälter. Ich habe das nach oben geschrieben. Man hat mir geantwortet, Demjansk beweise das Gegenteil.
{wenn demj_ja}> In der Antwort ist ein Satz unterstrichen: „Es geht. Ein Flugzeugführer.“ Du kennst den Flugzeugführer.
> Du sollst entscheiden, was hineinfliegt und wer fliegt, und jeden Abend dem Stab eine Zahl sagen. Vier Wochen lang, bis der andere wieder gesund ist.
! tonnen42
:wahr
{dann wissen +1, ruf_truppe +1, akte +1}
-> danach
:schoen
{dann wissen +1, schuld +1}
-> danach
:danach
@ zelt nacht +tisch | wrede42 l nah +buch | du r
> Am 18. Dezember klappt Wrede das Heft zu. Im Durchschnitt waren es §tonnen Tonnen am Tag. Drüben wiegt ein Mann im Durchschnitt noch dreiundfünfzig Kilo, das hat ein Arzt herausgeschrieben, der es sonst niemandem sagen konnte.
{wenn hier.tonnen_dorf}{dann schuld +1}
{wenn hier.tonnen_dorf}> Im Heft liegt ein Durchschlag: Kowylnaja, elf Tonnen Weizenmehl, darunter dein Name. „Wollen Sie den?“, fragt Wrede. „Das Original ist schon in Berlin.“
{wenn hier.tonnen_keindorf}{dann ruf_grund +1}
{wenn hier.tonnen_keindorf}> Hinten im Heft steht: Kowylnaja, nichts vorgefunden. „Das ist die einzige falsche Zahl, die ich je geschrieben habe“, sagt Wrede. „Sie sieht ganz gut aus.“
{wenn hier.tonnen_bruch}{dann nerven +1}
wrede42: Morgen soll klares Wetter sein. Da fliegt alles. Sie auch, das Fieber ist abgeschafft.
{dann folge zahlen51 1951-02..1954}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Göring versprach fünfhundert Tonnen am Tag, die 6. Armee brauchte dreihundert. In einundsiebzig Tagen kamen rund 8.300 Tonnen an, im Durchschnitt etwa 94 am Tag, wenn man nur bis Anfang Januar rechnet, danach viel weniger. Verloren gingen 495 Maschinen. Die Brotration sank von dreihundert auf hundert und zuletzt auf sechzig Gramm, und nicht jeder bekam sie. Dass eine Ladung aus Majoran und Pfeffer bestand, wird in mehreren Büchern erzählt.
> Die Wehrmacht ernährte sich im Osten aus dem Land. Dass dabei viele Millionen Menschen verhungern würden, stand schon im Mai 1941 in den Planungen, bevor der Krieg gegen die Sowjetunion begann. Im Kessel selbst wurden sowjetische Kriegsgefangene am Ende nicht mehr verpflegt. In einem Lager bei Gumrak lebten bei der Befreiung noch wenige von mehreren tausend.
> Die Zahlen für die einzelnen Wochen sind vereinfacht. Wrede, das Dorf Kowylnaja und Hannes am Telefon sind erfunden. Eine richtige Zahl hätte nichts geändert: Die richtigen Zahlen kannte man in Hitlers Hauptquartier.
` },
{ id: 'waage42', ort: 'Jelabuga', art: 'fest', zeit: '1942-02-03', bei: 'sugef', t: `
@ lager schnee nacht | rotarmist 24 weit +gewehr | du mr muede pelzmuetze
> Ein ehemaliges Kloster an der Kama, tausend Gefangene. Stube 14 hat zwei Pritschen übereinander, einen Ofen, einen Tisch und acht Mann. Es gibt dreimal am Tag etwas Heißes und einmal am Tag etwas Wichtiges.
@ scheune nacht +tisch | matz42 l nah | sanner42 46 weit | riedl42 58 weit | du r nah muede
> Matz trägt den Laib herein, wie man ein Kind hereinträgt. Ein Laib, acht Mann, für vierundzwanzig Stunden. Gestern hat Riedl geschnitten, der ist Hauptmann. Heute sagt niemand etwas, aber alle sehen dich an.
matz42: Er hat gelernt, einen Kolben auf ein Hundertstel einzupassen. Das reicht mir.
riedl42: Von mir aus. Ein Offizier muss auch abgeben können.
! waage42
:gerecht
{dann ruf_truppe +1, nerven +1}
-> danach
:streit
{dann nerven +2}
-> danach
:danach
{wenn hier.waage_kolb}{dann gerettet +1}
{wenn hier.waage_kolb}@ scheune nacht +tisch | kolb42 l nah lacht | du r nah
{wenn hier.waage_kolb}> Ende März darf Kolb wieder hinaus. Er stellt sich in die Sonne, an die Südwand, und zählt etwas an den Fingern ab. Sieben Scheiben, sagt er. Er wisse genau, wer ihm welche gegeben habe. Eine war dicker als die anderen, die sei von Riedl gewesen.
{wenn hier.waage_kolbtot}{dann nerven +1, schuld +1}
{wenn hier.waage_kolbtot}@ friedhof schnee | sanner42 l muede | du mr muede pelzmuetze
{wenn hier.waage_kolbtot}> Der Boden ist einen Meter tief gefroren, sie warten mit dem Begraben bis April. Dr. Sanner gibt dir das Foto aus Kolbs Rock. Auf der Rückseite steht eine Adresse in Berlin, Schönhauser Allee. Ihr teilt jetzt durch sieben.
{wenn hier.waage_anna}@ treppe nacht | anna42 l ernst +lampe | du r
{wenn hier.waage_anna}> Im März trägt Anna Lwowna ein schwarzes Band am Ärmel. Sie übersetzt weiter, jedes Wort richtig, auch die unhöflichen. Einmal fragst du, ob ihre Mutter gut unterrichtet habe. „Bei mir war sie streng“, sagt sie. „Bei den Dativen.“
{dann folge wem50 1949-10..1953}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In Jelabuga an der Kama lag ein Lager für deutsche Gefangene, in dem im April 1942 ein gefangener Hauptmann öffentlich gegen Hitler sprach. In der belagerten Stadt Leningrad bekamen Alte, Kinder und Angestellte vom 20. November bis zum 25. Dezember 1941 am Tag 125 Gramm Brot, und mehr als die Hälfte davon war Beimischung. Im Februar 1942 stieg die Menge wieder. Bis dahin waren Hunderttausende gestorben. Die Wehrmacht ließ die Stadt nach Plan hungern.
> Zur selben Zeit starben in deutschen Lagern sowjetische Gefangene in einer Zahl, die man sich nicht vorstellen kann: bis zum Frühjahr 1942 rund zwei Millionen, die meisten an Hunger und Kälte.
> Wie viel Brot es in diesem Winter in Jelabuga gab, ist für dieses Spiel angenommen. Auch die Waage, die Frage „Wem?“, die acht Männer und Anna Lwowna sind erfunden.
` },
{ id: 'ruf43', ort: 'Krasnogorsk', art: 'fest', zeit: '1943-06-14', bei: 'bao', t: `
@ lager +tisch | major43 l nah +brief | du r
> Major Belkin hat in Moskau Germanistik unterrichtet. Er trägt die Uniform wie einen geliehenen Mantel, und in der Kartentasche steckt ein Band Heine, dem der Einband fehlt.
major43: Wir werfen jede Woche Flugblätter ab. Ich schreibe sie selbst. Man hat mir gesagt, sie seien grammatisch einwandfrei. Man benutzt sie zum Drehen von Zigaretten.
major43: Kommen Sie mit an die Front, eine Nacht. Sagen Sie es ihnen mit Ihrer Stimme. Sie klingen, als hätten Sie einmal etwas repariert.
{wenn nkfd}> Deinen Namen haben sie ja schon, denkst du. Er steht seit dem Frühjahr auf einem Papier. Aber ein Papier kann man auch gefunden haben.
{wenn kam.kess}> Du hast die Lautsprecher in Stalingrad von der anderen Seite gehört. Erst ein Tango, dann eine Uhr, dann ein Satz. Du weißt noch, wie im Keller keiner den anderen ansah.
?? Es gibt Männer in deiner Baracke, die einen dafür nachts aus dem Fenster werfen würden. Was sagst du ihm?
? „Ich komme mit. Aber was ich sage, schreibe ich selbst.“ -> los
?> „Selbstverständlich“, sagt er. „Ich streiche dann nur.“
? „Warum ich?“ -> los
?> „Weil Sie gefragt haben“, sagt er. „Die anderen fragen: Was bekomme ich dafür?“
:los
! ruf43
:rueber
{dann gerettet +2, ruf_grund +2}
-> danach
:stille
{dann nerven +1, ruf_grund +1}
-> danach
:danach
{wenn hier.laut_ausweich}{dann schuld +1}
{wenn hier.laut_versprochen & hier.laut_weiss}{dann schuld +2}
{wenn hier.laut_antwort}{dann nerven +1}
{wenn hier.laut_name & !nkfd}{dann akte +2, nkfd #aufruf}
{wenn hier.laut_name}@ amt +schreibtisch | beamter l +brief | sa ml weit
{wenn hier.laut_name}> In Berlin schreibt jemand am nächsten Mittag deinen Namen auf eine Karteikarte. Er hat ihn aus einem Bataillonsbericht, und dort steht dahinter in Klammern: überzeugend.
@ lager nacht +zaun | lohr43 l | du r
{wenn hier.laut_versprochen}lohr43: Man sagt, Sie haben ihnen gesagt, sie kommen gleich nach Hause.
{wenn !hier.laut_versprochen}lohr43: Man sagt, Sie haben da draußen geredet. Wie viele?
> Du sagst ihm die Zahl. [hier.kamen >= 1 ? Er rechnet einen Augenblick, man sieht es an den Lippen. | Er nickt.] Dann fragt er dich noch einmal nach Seife.
{dann folge ruf50 1949-11..1953}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Schon in Stalingrad sprachen deutsche Emigranten wie Walter Ulbricht, Erich Weinert und Willi Bredel über Lautsprecher zu den Eingeschlossenen. Nach der Gründung des Nationalkomitees im Juli 1943 taten das viele Gefangene. Nur wenige Deutsche liefen darauf über.
> Im Ultimatum vom 8. Januar 1943 versprach die Rote Armee jedem, der sich ergab, Leben, Sicherheit und nach dem Krieg die Rückkehr nach Hause. Rund 91.000 wurden in Stalingrad gefangen. Etwa 85.000 von ihnen starben, die meisten in den ersten Monaten, an Hunger, Kälte und Fleckfieber. Rund 6.000 kehrten zurück, die letzten 1956. Viele waren schon todkrank, als sie sich ergaben.
> Dass deutsche Truppen in der Sowjetunion Dörfer mit den Bewohnern verbrannten, ist hundertfach belegt. Major Belkin, die Gefangenen, die Nacht am Fluss und alle Sätze sind erfunden.
` },
{ id: 'karam43', ort: 'Trent Park', art: 'fest', zeit: '1943-04-10', bei: 'trent', t: `
@ salon | rahn43 l halb +zeitung | offizier 50 weit +glas | du r halb luftwaffe barhaupt
> Drei Generäle mit roten Streifen an den Hosen, ein Dutzend andere Herren, und du. Du bist hier, weil du etwas von Motoren verstehst, und weil die Engländer gern hätten, dass jemand mit den Generälen über Motoren redet. Gesagt haben sie dir das nicht.
@ salon abend | bruehn43 l nah lacht | du r nah luftwaffe barhaupt
> Generalleutnant von Brühn wurde im November in der Wüste gefangen. Er verliert ungern, er hört schlecht, und er erzählt gern, aber nur beim Billard. Wenn er sich über seinen Ball beugt, fällt ihm immer etwas ein.
bruehn43: Nach dem Essen, Wieland? Eine Partie Karambolage. Der Tisch ist französisch, ohne diese albernen Löcher.
> Du bist vor ihm da. Über dem Tisch hängen drei Lampen, und eine davon brummt nicht wie die anderen.
! karam43
:alles
{dann wissen +1, nerven +1}
{wenn hier.karam_selbst}{dann schuld -1}
@ treppe nacht | du mr halb luftwaffe barhaupt
> In der Nacht liegst du wach und hörst dem Haus zu. Irgendwo unter dir sitzen jetzt Leute und schreiben ab, was ein General gesagt hat, der sich für einen anständigen Menschen hält. Das Schlimmste daran ist, dass er dir den ganzen Abend sympathisch war.
-> danach
:teil
{dann wissen +1, nerven +1}
@ treppe nacht | du mr halb luftwaffe barhaupt
> In der Nacht gehst du die Stöße noch einmal durch, einen nach dem anderen. Den zweiten hättest du dünner nehmen müssen, dann wäre sein Ball unter der Lampe geblieben. Es ist ein seltsames Gefühl, bei so etwas an Billard zu denken.
-> danach
:nichts
{dann nerven +2}
@ treppe nacht | du mr halb luftwaffe barhaupt
> Jetzt weißt du es. Er weiß es, Rahn weiß es, und unten im Keller wissen sie, wie eine Kugel klingt. Du überlegst, ob du einfach hinuntergehen und es ihnen sagen sollst. Du weißt nur nicht, wo die Tür ist.
-> danach
:danach
{wenn hier.karam_gewarnt}{dann ruf_truppe +1, schuld +1}
{wenn hier.karam_geflogen}{dann schuld +1}
{wenn hier.karam_gewarnt}> Am nächsten Morgen reden drei Generäle beim Frühstück über Tennis, sehr laut und sehr deutlich. Von Brühn drückt dir im Vorbeigehen die Hand. Du wäschst sie dir hinterher, ohne dass du es willst.
{wenn hier.karam_verdacht}> Oberst Rahn spielt ab jetzt selbst mit dir, jeden Abend. Er sagt kein Wort dabei. Er legt dir nur jedes Mal den Ball unter die Lampe und sieht dich an.
{dann folge karam48 1947-05..1951}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In Trent Park, einem Herrenhaus im Norden Londons, hielten die Briten ab 1942 gefangene deutsche Generäle fest und hörten sie heimlich ab. Die Mikrofone steckten in Lampen, Kaminen, Blumentöpfen, im Billardtisch und in den Bäumen im Garten. Im Keller schrieben Soldaten mit, die meisten von ihnen Juden, die aus Deutschland geflohen waren.
> Ein wirklicher General, Heinrich Kittel, kam im Winter 1944 nach Trent Park. Er erzählte dort von Massenerschießungen bei Dünaburg, die er 1941 gesehen hatte. Auf der Abschrift empört er sich vor allem darüber, dass alles so öffentlich geschah. Aufhalten hätte er es können, sagen die Historiker Sönke Neitzel und Harald Welzer, versucht hat er es nicht.
> In Dünaburg, heute Daugavpils in Lettland, ermordeten deutsche Kommandos und lettische Helfer 1941 fast alle Juden der Stadt und der Umgebung. Chef der Einsatzgruppe A war Walter Stahlecker, er starb im März 1942.
> Von Brühn, Rahn, Arnold, der Tisch und diese Partie sind erfunden, ebenso der Wortlaut.
` },
{ id: 'gedeck42', ort: 'Berlin', art: 'fest', zeit: '1942-10-11', bei: 'ug42', wenn: 'held = hannes', t: `
{wenn versteckt >= 1}@ stube nacht +tisch | du mr
{wenn versteckt >= 1}> Bei dir ist heute Platz. Wer sonst über deiner Küche wohnt, ist für zwei Nächte in der Laube in Britz, weil hier die Kohlen geliefert werden und fremde Männer durchs Haus gehen.
@ treppe nacht | wendt42 l halb | du r halb hemd barhaupt
> Es ist fünf Uhr früh, als es kratzt, nicht klopft. Fräulein Wendt ist Fürsorgerin und bringt sonst Brotmarken. Heute bringt sie Menschen.
wendt42: Drei. Nur bis morgen. Sagen Sie nein, wenn Sie müssen, Herr Wieland, das haben heute schon vier gesagt, und es waren alles gute Leute.
> Hinter ihr auf der Treppe steht ein Kind und hält sich selbst den Mund zu.
! gedeck42
:leise
{dann gerettet +3, ruf_grund +2, nerven +1}
@ kueche +tisch | du mr halb hemd
> Als sie weg sind, setzt du dich an den Tisch und merkst, dass du flüsterst, obwohl niemand da ist. Auf der Bank liegt ein Strumpf. Du wäschst ihn und hängst ihn nicht auf.
-> danach
:fort
{dann gerettet +3, akte +1, nerven +2}
@ kueche +tisch | du mr halb hemd
> Am Nachmittag kommen sie wirklich wieder. Sie finden einen Mann, der seine Speisekammer streicht. „Am Montag?“, fragt der eine. „Der Pinsel war noch nass“, sagst du. Dir fällt auf, wie gut du inzwischen lügst.
-> danach
:perl
{dann gerettet +2, akte +1, schuld +1, nerven +3}
@ kueche +tisch | mann42 l halb traurig | lilo42 45 halb | du r halb hemd
> Sie hat ihre Handtasche mitgenommen. Auf dem Bett liegt ein Paar Handschuhe, Leder, sehr oft geflickt. Lilo zieht sie an. Sie passen ihr nicht, noch lange nicht.
mann42: Ich habe die Tür vom Schrank schon aufgemacht. Von innen. Ich wollte ja hinaus. Und dann hat sie so mit der Hand gemacht, hinter dem Rücken: bleib.
> Um sieben kommt Fräulein Wendt. Für Manfred gibt es einen Platz in Brandenburg, für Lilo einen in Weißensee.
-> danach
:danach
{dann folge gedeck47 1946-03..1950}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Im Oktober 1942 fuhren aus Berlin Züge mit Alten nach Theresienstadt und Züge nach Riga. In Riga wurden Hunderte gleich nach der Ankunft erschossen. Wer sich dem entziehen wollte, musste untertauchen. In Berlin versuchten das mehrere Tausend Menschen, etwa 1.700 von ihnen erlebten die Befreiung. Die meisten brauchten dafür nicht einen Helfer, sondern zehn oder zwanzig, oft für jede Woche einen anderen.
> Der Opfersonntag hieß bis zum Krieg Eintopfsonntag. Was man an diesem Tag am Essen sparte, sollte man dem Winterhilfswerk spenden. Gesammelt wurde an der Wohnungstür.
> Frau Perl, Manfred, Lilo, Fräulein Wendt, die Wohnung und die drei Besuche sind erfunden. Dass Menschen aus dem Versteck traten, um andere zu schützen, ist in vielen Berichten überliefert.
` },
{ id: 'saetze43', ort: 'Buchenwald', art: 'fest', zeit: '1943-02-03', bei: 'lag43', wenn: 'held = hannes', t: `
@ lager nacht schnee | karel43 l halb | du r halb haeftling barhaupt
> Karel ist Elektriker aus Pilsen und repariert, was die SS kaputt macht. Er hat dich drei Wochen lang angesehen, bevor er das erste Mal etwas sagte. Heute sagt er mehr.
karel43: Du bist Flieger. Ihr lernt Wetter auswendig, stimmt das? Einmal hören, dann sitzt es?
held: Früher ja.
karel43: Unser Mann, der das sonst macht, liegt im Revier. Mit Fleckfieber hört man alles Mögliche. Ich brauche heute Nacht einen, der nur hört, was gesagt wird.
> Auf das Hören steht hier nicht das Zuchthaus wie draußen. Hier steht darauf nichts, was jemand aufgeschrieben hätte.
! saetze43
:weiter
{dann ruf_grund +2, nerven +1, wissen +2}
@ lager nacht schnee | du mr halb haeftling barhaupt
{wenn saetze_jascha}> Vor dem Einschlafen hörst du drüben einen singen, ganz leise, ein Lied von der Wolga. Einer sagt, er soll still sein. Dann sagt ein anderer, lass ihn.
{wenn !saetze_jascha}> Vor dem Einschlafen sagst du dir die drei Sätze noch einmal vor. Es sind jetzt nicht mehr deine.
{wenn hier.falsch >= 1}> Einer deiner Sätze ist falsch angekommen, und einer glaubt nun, morgen sei der Krieg vorbei. Karel sagt, das sei das Gefährlichste, was man einem hier geben könne: ein Datum.
-> danach
:verstummt
{dann nerven +2, wissen +1}
@ lager nacht schnee | du mr halb haeftling barhaupt
> Drei Tage später haben es alle. Ein Lastwagenfahrer hat es einem Schreiber gesagt, der Schreiber einem Koch. Bis dahin sind es achtzig Gerüchte geworden, und in keinem stimmt die Zahl.
-> danach
:verraten
{dann schuld +2, nerven +3, akte +1, verwundet +1}
@ lager nacht schnee | karel43 l halb | du r halb haeftling barhaupt
> Du hast dir auf dem Platz zwei Zehen erfroren. Hellwigs Löffel liegt noch auf dem Bord. Er hat seinen Namen hineingeritzt, sehr sauber, spiegelverkehrt, wie man setzt.
held: Das war mein Satz.
karel43: Das war ihr Bunker. Verwechsle das nicht. Aber sieh dir nächstes Mal die Schuhe an.
> Jupp Hellwig kommt nicht zurück. In der Schreibstube steht „Herzschwäche“.
-> danach
:danach
{dann folge opitz49 1949-03..1950}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> In Buchenwald gab es einen heimlichen Empfänger für Kurzwelle. Der polnische Ingenieur und Funkamateur Gwidon Damazyn, seit 1941 im Lager, baute ihn im Sommer 1942 aus einem Kleinempfänger um. Häftlinge hörten damit Feindsender ab. Am 8. April 1945 ging über einen ebenfalls selbst gebauten Sender ein Hilferuf an die amerikanische Armee.
> Am 3. Februar 1943 meldete der deutsche Rundfunk um die Mittagszeit den Untergang der 6. Armee, so, als lebte keiner mehr. „Sie starben, damit Deutschland lebe“, hieß es im Wehrmachtbericht. Von den rund 91.000 Gefangenen sagte er nichts. Die BBC hatte sie schon gemeldet. An welchem Tag zum ersten Mal, haben wir nicht gefunden, im Spiel ist es die Nacht davor. Nur etwa 6.000 von ihnen kamen zurück, die letzten 1955.
> In Buchenwald starben rund 56.000 Menschen, die größte Gruppe waren Bürger der Sowjetunion. Tausende sowjetische Kriegsgefangene wurden dort in einem umgebauten Pferdestall erschossen. Zeugen Jehovas hätten das Lager mit einer Unterschrift verlassen können, fast alle lehnten ab.
> Karel, Hellwig, Wenzel, Kersten, Jascha, Lemoine und Opitz sind erfunden, ebenso der Keller und Hannes’ Anteil. Wo der Empfänger im Februar 1943 stand, wissen wir nicht.
` },
{ id: 'camp43', ort: 'Vercors', art: 'fest', zeit: '1943-06-24', bei: 'res43', wenn: 'held = hannes', t: `
@ berg abend | mathieu43 l halb +buch | partisan 44 fern | partisan 54 fern | du r halb pullover baske
> Mathieu war Lehrer in Grenoble und kann nicht anders, er führt Buch. Seit gestern hat er ein neues Heft, ohne einen einzigen Namen darin. Er leckt den Bleistift an.
mathieu43: Wenn das einmal jemand liest, Uhrmacher, wird er fragen, wie wir das gemacht haben. Mit Mut, werden sie schreiben. Mit Mut! Weißt du noch, womit?
held: Mit Wasser.
mathieu43: Mit Wasser und Holz. Fang im Januar an. Und lass nichts aus.
! camp43
:oben
{dann ruf_grund +2, gerettet +3, nerven +1}
@ berg nacht | mathieu43 l halb | du r halb pullover baske
> Er schreibt den letzten Satz und klappt das Heft zu. Unten auf der Wiese singen sie. Einer hat eine Gitarre, der zwei Saiten fehlen, und er spielt um die Löcher herum.
{wenn hier.maenner >= 36}mathieu43: Weißt du, was mich am meisten wundert? Dass keiner mehr fragt, wer von uns der Deutsche ist.
{wenn hier.maenner < 36}mathieu43: Im Januar habe ich gedacht, ich bringe ihnen etwas bei. Jetzt kann ich melken.
-> lose
:zerstreut
{dann nerven +2, schuld +1, ruf_grund +1}
@ wald | mathieu43 l halb | du r halb mantel baske
> Das Heft hat jetzt ein Ende. Drei Tage geht ihr nur nachts. Dann seht ihr auf einer anderen Wiese einen Rauch, dünn und gerade, wie von Leuten, die gelernt haben, trockenes Holz zu nehmen. Acht von euren Jungen sind schon da. Einer hebt die Hand, als hättet ihr euch gestern erst gesehen.
{wenn camp_liste}> Aus dem Tal kommt die Nachricht erst später. Neun Türen, sieben Verhaftungen. Der das Heft geführt hat, fragt dich, ob es an seiner Schrift lag. Sie war so gut lesbar.
{wenn camp_liste}{dann schuld +1}
-> lose
:lose
{wenn camp_kranker}> Von Paul hat keiner etwas gehört. Sein Löffel steckt in Mathieus Brusttasche, mit dem Stiel nach oben.
{wenn camp_kranker}{dann schuld +2}
{wenn camp_raub}> Der Händler in Saint-Martin hat seinen Laden wieder offen. An der Tür hängt ein Zettel: Tabak aus. Uhrmacher bitte klopfen.
{wenn camp_quittung}> Die Quittung liegt in Madame Faures Bibel, bei den Klageliedern. Sie hat ausgerechnet, was das freie Frankreich ihr schuldet, und es ist nicht wenig.
{dann folge quittung48 1947-10..1950}
-> nachwort
:nachwort
= druck
# Was davon stimmt
> Das erste Lager im Vercors entstand Anfang Januar 1943 auf der Ferme d’Ambel, aufgebaut von der Widerstandsgruppe Franc-Tireur. Im Februar verpflichtete Vichy ganze Jahrgänge zur Arbeit in Deutschland, und viele junge Männer gingen lieber in die Berge. Im März waren es etwa vierhundert in acht Lagern.
> Holz suchen, kochen und mehrmals am Tag Wasser holen waren die tägliche Arbeit. Das Regenwasser versickert dort im Kalk. Die Winter waren hart, die Verpflegung war schlecht.
> Der Südosten Frankreichs war italienisch besetzt. Am 19. Januar kamen die Italiener zum Col de Rousset, am 10. März zum Lager bei Ambel, beide Male fast ohne Folgen. Am 17. Mai gingen sie gegen das Lager bei Cornouze vor. Es entkam, weil ein Unbekannter aus Saint-Martin es gewarnt hatte. Ende Mai verhafteten sie in Villard-de-Lans mehrere Köpfe des Widerstands, und das Geld blieb aus.
> Überfälle auf Tabakläden und Lebensmittellager gab es in vielen Gegenden Frankreichs. Ob Bauern solche Quittungen nach dem Krieg eingelöst bekamen, haben wir für den Vercors nicht gefunden.
> Dieses Lager, Mathieu, Madame Faure, Luc, Paul und alle Zahlen im Spiel sind erfunden, ebenso ein Deutscher unter ihnen an diesem Ort. Deutsche, die in Frankreich gegen Hitler kämpften, gab es wirklich, mehr als tausend.
` },
] });
})();

/* ===== Einsatz „Niemandsland“, 16. November 1916, an der Ancre =====
   Belegt: An diesem Tag fingen sechs britische Flugzeuge drei deutsche Zweisitzer ab, die britische Artillerieflieger vertreiben sollten, und schossen
   alle drei ab. Vom 16. auf den 17. November war es klar und frostig, der erste Schnee fiel in der Nacht auf den 18. (Wikipedia „Battle of the Ancre“).
   Der Mond war eine Woche über voll und ging gegen elf Uhr auf. Lewis-Gewehr mit 47 Schuss im Teller, Mills-Handgranaten mit vier bis fünf Sekunden Zünder,
   Pistole 08 mit acht Schuss; Leuchtkugeln am Fallschirm brannten bis zu einer Minute, hier brennen sie kürzer.
   Kräfte: ein englischer Suchtrupp (3), ein Horchposten (2), ein vorgeschobener Lewis-Posten (3), eine Streife (3). Solche Posten in Trichtern waren üblich.
   Erfunden: Hannes, Egon, der Mann im Trichter, die Lage der Posten und dieser Weg. 2.700 Punkte sind 150 Meter. */
const NML = {
  id: 'niemandsland', name: 'Niemandsland', datum: '1916-11-16', ort: 'An der Ancre', stn: 'ffwest', mond: [.13, .27, 420],
  karte: {
    w: 840, h: 2700, saat: 1116,
    trichter: [[262, 2372, 60, 22], [540, 2296, 52, 19], [388, 2128, 64, 25, 1], [690, 2120, 50, 18], [180, 1990, 52, 18], [560, 1948, 46, 16], [300, 1500, 66, 27], [560, 1424, 52, 19], [120, 1600, 50, 18], [690, 1590, 54, 20, 1], [462, 1244, 46, 15], [232, 1190, 42, 14], [660, 1150, 50, 18], [430, 868, 58, 21], [256, 742, 60, 23], [590, 716, 60, 21], [392, 560, 64, 25], [640, 480, 52, 18], [236, 436, 48, 16], [330, 236, 44, 14]],
    streu: [[1840, 2640, 13, 24, 60], [1240, 1730, 9, 20, 50], [640, 1200, 9, 22, 56], [370, 640, 7, 24, 60], [190, 2680, 90, 6, 15]],
    frei: [[430, 2480, 130], [430, 1020, 150], [104, 1180, 60], [104, 1380, 60], [130, 900, 70], [640, 1795, 60], [250, 330, 50], [300, 1500, 70]],
    graben: [{ p: [[-20, 118], [170, 96], [330, 122], [560, 92], [860, 116]], b: 50, t: 36, wall: 9 }, { p: [[296, 1052], [370, 1022], [470, 1012], [566, 1046]], b: 46, t: 24, wall: 6 }, { p: [[112, 1450], [84, 1300], [112, 1130], [96, 980], [150, 830]], b: 38, t: 17, wall: 4 }],
    damm: [{ p: [[362, 986], [420, 978], [482, 978]], b: 13, h: 10 }, { p: [[560, 60], [640, 68]], b: 13, h: 10 }],
    wald: [[30, 1240, 810, 1700, 34]],
    fest: [[357, 2519, 6, 14], [376, 2510, 8, 16], [396, 2500, 10, 18], [416, 2490, 12, 20], [436, 2480, 14, 22], [455, 2470, 14, 22], [473, 2462, 13, 22], [488, 2454, 10, 18]],
    draht: [{ p: [[-20, 1776], [200, 1806], [430, 1782], [640, 1796], [860, 1770]], b: 48, luecke: [[640, 27]] }, { p: [[-20, 336], [180, 322], [420, 344], [860, 326]], b: 50, luecke: [[250, 25]] }],
  },
  wrack: { x: 432, y: 2482, a: -.46 },
  held: { x: 540, y: 2424, a: 2.9 }, egon: { x: 366, y: 2444, a: .5, blut: 100 },
  leucht: { takt: [13, 21], alarm: [6, 10], b: 2760, d: 70 }, mg: { x: 560, z: 40 }, stoer: { y0: 380, y1: 860, takt: [4.5, 9] },
  trupps: {
    such: [{ waffe: 'webley', x: 96, y: 2676, granaten: 1, pfad: [[330, 2590, 2.5], [430, 2520, 4], [330, 2330, 2], [520, 2180, 2], [330, 2010, 3], [560, 1900, 4]] }, { waffe: 'enfield', x: 60, y: 2690, pfad: [[300, 2610, 2.5], [470, 2540, 4], [420, 2350, 2], [600, 2200, 2], [420, 2010, 3], [500, 1890, 4]] }, { waffe: 'enfield', x: 130, y: 2690, granaten: 1, pfad: [[380, 2620, 2.5], [390, 2540, 4], [250, 2300, 2], [430, 2200, 2], [250, 2030, 3], [620, 1920, 4]] }],
    horch: [{ waffe: 'enfield', x: 588, y: 1716, a: -1.3 }, { waffe: 'enfield', x: 694, y: 1706, a: -1.9, granaten: 1 }],
    lewis: [{ waffe: 'lewis', x: 432, y: 1006, a: -1.57, fix: 1, schwenk: .6 }, { waffe: 'enfield', x: 466, y: 1014, a: -1.4, fix: 1 }, { waffe: 'enfield', x: 520, y: 1100, granaten: 2, rund: 1, pfad: [[540, 1098, 3], [330, 1102, 3.5]] }],
    streife: [{ waffe: 'enfield', x: 822, y: 600, pfad: [[600, 610, 2], [330, 660, 3], [110, 600, 4], [60, 980, 9]] }, { waffe: 'webley', x: 826, y: 650, granaten: 1, pfad: [[640, 650, 2], [380, 690, 3], [150, 640, 4], [90, 1010, 9]] }, { waffe: 'enfield', x: 824, y: 560, pfad: [[620, 570, 2], [350, 620, 3], [130, 560, 4], [120, 1000, 9]] }],
  },
  dinge: [
    { art: 'mg', x: 436, y: 2436, n: 40, t: 'Das MG vom Drehkranz. Vierzig Schuss. Egon kann dir jetzt Feuerschutz geben.' },
    { art: 'verband', x: 262, y: 2366, t: 'Ein Verbandpäckchen.' },
    { art: 'schere', x: 196, y: 2000, t: 'Eine Drahtschere. Im Draht einfach weitergehen, sie schneidet.' },
    { art: 'verband', x: 126, y: 1604, t: 'Noch ein Verbandpäckchen.' },
    { art: 'magazin', x: 664, y: 1154, n: 8, t: 'Acht Patronen, trocken.' },
    { art: 'granaten', x: 308, y: 1512, n: 2, wenn: 'merk nl_granaten', t: 'Zwei Handgranaten. Vom Knopf ziehen, loslassen wirft. Vier Sekunden.' },
  ],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Zu Egon kriechen', 'tipp gehen'] },
    { id: 'egon', wann: ['nah egon 40'], tu: ['ziel Egon nach Norden bringen, zum eigenen Graben', 'sag egon Das MG hängt noch am Rumpf. Vierzig Schuss vielleicht.', 'tipp ziehen'] },
    { id: 'licht1', wann: ['seit egon 5'], tu: ['leucht 560 2760 470 2480 7', 'tipp licht'] },
    { id: 'such', wann: ['seit egon 9'], tu: ['rein such', 'sag egon Stimmen. Hinter uns. Die suchen das Flugzeug.', 'tipp laut'] },
    { id: 'zielen', wann: ['seit such 7'], tu: ['tipp zielen'] },
    { id: 'horch', wann: ['oben 2260'], tu: ['rein horch', 'rein lewis'] },
    { id: 'draht', wann: ['oben 1960'], tu: ['punkt', 'sag egon Draht. Rechts ist eine Lücke. Die kennen aber nicht nur wir.'] },
    { id: 'wald', wann: ['oben 1720'], tu: ['punkt', 'sag egon Das war einmal ein Wald.'] },
    { id: 'arthur', wann: ['nah 300 1500 50', 'ruhig'], tu: ['blatt trichter'] },
    { id: 'arthurs', wann: ['merk nl_wasser'], tu: ['ziel Links am Lewis-Posten vorbei, durch den Hohlweg'] },
    { id: 'rauch', wann: ['oben 1330'], tu: ['punkt', 'sag egon Riechen Sie das? Da vorn raucht einer. Virginia.'] },
    { id: 'streife', wann: ['oben 930'], tu: ['punkt', 'rein streife'] },
    { id: 'eigene', wann: ['oben 800'], tu: ['stoer an', 'sag egon Das sind unsere. Die schießen jeden Abend um diese Zeit.'] },
    { id: 'posten', wann: ['oben 452', 'ruhig'], tu: ['stoer aus', 'blatt posten'] },
    { id: 'laut', wann: ['merk nl_laut'], tu: ['leucht 560 2760 280 330 9', 'leucht 300 2760 420 430 8', 'ziel Durch die Gasse im Draht, schnell und flach'] },
    { id: 'leise', wann: ['merk nl_pfiff'], tu: ['ziel Durch die Gasse am Pfahl in den Graben'] },
    { id: 'daheim', wann: ['oben 150', 'egonoben 205'], tu: ['aus heim'] },
    { id: 'allein', oft: 12, wann: ['oben 140', 'seit posten 1'], tu: ['blatt allein'] },
    { id: 'zurueck', wann: ['merk nl_zurueck'], tu: ['ziel Zurück zu Egon'] },
    { id: 'bleibt', wann: ['merk nl_bleibt'], tu: ['aus allein'] },
  ],
  tipps: { // [für den Daumen, für Tastatur und Maus]
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen läufst du, und das hört man.', 'W A S D: gehen. Mit Umschalt läufst du, und das hört man.'],
    ziehen: ['EGON ZIEHEN: Du packst ihn am Gurt. Loslassen geht genauso.', 'E: Egon ziehen oder loslassen.'],
    licht: ['Leuchtkugel! Hinlegen und nicht bewegen.', 'Leuchtkugel! Hinlegen (Leertaste) und nicht bewegen.'],
    laut: ['Kreise am Boden: Dort hörst du jemanden, den du nicht siehst.', 'Kreise am Boden: Dort hörst du jemanden, den du nicht siehst.'],
    zielen: ['Rechter Daumen: zielen und halten, bis die Hand ruhig ist. Loslassen schießt. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen schießt. Rechte Taste: doch nicht.'],
  },
  rufe: {
    zieht: ['egon: Vorsicht. Das ist mein Lieblingsbein.'], komm: ['egon: Ich komme schon. Langsam, aber ich komme.'], bleib: ['egon: Ich laufe nicht weg.'],
    wund: ['egon: Wieland? Wieland!', 'egon: Bluten Sie woanders, das ist mein Mantel.'], egonwund: ['egon: Nicht schlimm. Dasselbe Bein.', 'egon: Jetzt wird es unhöflich.'],
    alarm: ['egon: Runter! Sie haben uns.', 'egon: Da kommt noch jemand.'], gefallen: ['egon: Der war nicht älter als Sie.', 'egon: Weiter, Wieland. Nicht hinsehen.'],
    feuer: ['egon: Bleiben Sie unten. Das kann ich noch.'], leer: ['egon: Leer. Das war alles.'], trommel: ['egon: Er wechselt den Teller! Jetzt!', 'egon: Jetzt lädt er wieder!'],
    haende: ['egon: Er ergibt sich. Lassen Sie ihn.'], mg: ['egon: Das schwere MG. Flach bleiben!', 'egon: Nicht aufstehen, solange es hell ist!'],
  },
  nachwort: 'Belegt sind der Tag, der Verlust der drei deutschen Zweisitzer, das klare Frostwetter, die Waffen und die Posten in den Trichtern. Hannes, Egon, der Mann im Trichter und dieser Weg sind erfunden, auch dass jemand das MG ausbaut. In der fertigen Kampagne hängt an dieser Nacht, ob Egon sein Bein behält.',
  szenen: {
    vor: `
# Niemandsland
@ luft abend | doppel 36 56 s120 g-24 | brite 80 22 s76 g-30 | brite 92 44 s56 g-30
> 16. November 1916, über der Ancre. Drei deutsche Zweisitzer sollen die englischen Artillerieflieger vertreiben. Sechs Engländer sind dagegen.
egon (ruft): Motor, Wieland! Der Motor!
held: Ich höre es.
> Das heißt: Du hörst ihn nicht mehr. Du hast die Wahl zwischen zwei Gräben und landest dazwischen.
@ front nacht | bruch 52 88 s90 | egon l nah wunde leder haube | du r nah leder haube
> Bis zum Dunkelwerden liegt ihr unter der Tragfläche und rührt euch nicht. Egon von Rathen hat eine Kugel im Oberschenkel. Er macht Witze, bis ihm keine mehr einfallen.
egon (muede): Gehen Sie allein. Das ist ein Befehl.
? „Den habe ich nicht gehört, Herr Leutnant.“ {nl_ungehorsam} -> weiter
? „Jawohl.“ Und ihn trotzdem am Gurt packen. {nl_jawohl} -> weiter
:weiter
@ front nacht flach
> Hundertfünfzig Meter nach Norden bis zum eigenen Graben. Der Boden ist gefroren, jeder Schritt knirscht. Gegen elf geht der Mond auf, dann sieht man euch.`,
    trichter: `
@ graben nacht | tommy 66 nah wunde muede | du 22 nah leder haube
> Im Trichter liegt schon einer. Ein Engländer, so alt wie du. Er hält sich mit beiden Händen den Bauch. Neben ihm eine Tasche mit Handgranaten.
tommy (angst): Water. Please.
> In deiner Feldflasche ist noch ein halber Becher.
? Ihm das Wasser geben. {nl_wasser} -> wasser
? Die Handgranaten nehmen. {nl_granaten} -> nimm
? Weiterkriechen. {nl_weiter} -> weg
:wasser
> Er trinkt mit beiden Händen wie ein Kind. Dann zeigt er nach Norden.
tommy (muede): Lewis gun. Three men. Go left, Jerry.
> Er sagt dir seinen Namen. Arthur. Das hat schon einmal einer getan, 1911, und du hast ihn dir auch gemerkt. Du bleibst, bis er schläft.
-> ende
:nimm
> Er sieht dir zu, wie du sie nimmst. Er sagt nichts mehr. Das Wasser trinkst du später selbst.
-> ende
:weg
> Hinter dir sagt er es noch einmal, leiser. Dann ist es still.`,
    posten: `
@ graben nacht | soldat 60 nah helm +gewehr ruft
soldat (ruft): Halt! Parole!
> Die Parole wechselt jeden Abend. Fliegern sagt sie niemand.
? „Flieger! Zwei Mann, einer verwundet!“ {nl_laut} -> laut
? „Das war in Schöneberg“ pfeifen, ganz leise. {nl_pfiff} -> pfiff
? Nichts sagen und weiterkriechen. {nl_stumm, nl_laut} -> stumm
:laut
soldat (zorn): Dann brüll nicht so, Mensch! Links am Pfahl ist die Gasse.
> Zu spät. Drüben haben sie es auch gehört.
-> ende
:pfiff
> Stille. Dann pfeift einer die zweite Zeile.
soldat (froh): Im Monat Mai. Schöneberg, wa? Links am Pfahl ist die Gasse. Und leise.
-> ende
:stumm
> Er schießt. Die Kugel schlägt in den Pfahl neben deinem Kopf.
held (ruft): Nicht schießen! Flieger!
soldat: Sag das doch gleich! Links am Pfahl ist die Gasse!`,
    allein: `
@ graben nacht | soldat l nah helm | du r nah leder haube
soldat: Zwei Mann, hieß es.
{wenn nl_egonweg}> Du sagst, dass sie ihn mitgenommen haben. Es stimmt, und es klingt trotzdem wie eine Ausrede.
{wenn nl_egonweg}{dann nl_bleibt}
{wenn nl_egonweg}-> ende
? Umkehren und ihn holen. {nl_zurueck}
? In den Graben springen. {nl_bleibt}`,
    heim: `
@ graben nacht | soldat l nah helm | egon 50 nah wunde muede leder haube | du r nah leder haube muede
> Vier Hände ziehen euch über den Rand. Jemand gibt dir Kaffee, der nach Benzin schmeckt. Du trinkst ihn aus.
@ lazarett | egon 34 nah verband | arzt 78
{wenn nl_bein}arzt: Eine Stunde später, und das Bein wäre ab gewesen.
{wenn nl_bein}egon (lacht): Meine Schwester wird Sie kennenlernen wollen, Wieland.
{wenn nl_beinab}arzt: Das Bein ist nicht zu retten. Er schon.
{wenn nl_beinab}egon (muede): Sagen Sie nichts, Wieland. Ich habe ohnehin schlecht getanzt.
{wenn nl_wasser}> Du fragst, ob jemand den Engländer aus dem Trichter holen kann.
{wenn nl_wasser}arzt: Welchen?
{wenn nl_granaten}> In deiner Feldflasche ist noch ein halber Becher Wasser. Du gießt ihn aus.
{wenn nl_wehrlos}> Einer hatte die Hände oben. Das steht in keinem Bericht.
{wenn nl_keinschuss}> Du reinigst die Pistole. Es sind noch alle Patronen da.
= formular
# Meldung
> 16. November 1916, Rückkehr zu Fuß. Dauer §zeit Minuten. Abgegebene Schüsse: §schuesse. Gefallene Gegner: §tote. Eigene Wunden: §wunden.`,
    verlassen: `
@ graben nacht | du 50 nah leder haube muede
> Am Morgen wird gezählt, wer fehlt. Du sagst ihnen, wo er liegt. In der nächsten Nacht gehen zwei Mann los und finden einen Handschuh.
= brief
~ Leutnant v. Rathen, verwundet, in englischer Gefangenschaft.
~ Machen Sie sich nichts daraus, Wieland. Es war ja ein Befehl.
= formular
# Meldung
> 16. November 1916, Rückkehr zu Fuß, allein. Dauer §zeit Minuten. Abgegebene Schüsse: §schuesse. Gefallene Gegner: §tote.`,
    gefangen: `
@ graben nacht | tommy l nah | du 50 nah wunde barhaupt leder zu | tommy r nah
> Als du wieder etwas hörst, ist es Englisch.
tommy: Easy, Jerry. We got you.
> Sie tragen dich zu viert durch den Draht, der dich aufgehalten hat. Von hier führt ein Weg nach Donington Hall, zu Hirschen, Tee und Stacheldraht. Das ist eine andere Geschichte.`,
  },
};
const EINSAETZE = { niemandsland: NML };

/* ===== Einsatz „Achselstücke“, November 1918, Schlesisches Tor bis Treptow =====
   Belegt: Seit dem 9. November 1918 wurden in Berlin Offizieren auf der Straße Achselstücke, Kokarden und Waffen abgenommen, an Bahnhöfen und Brücken standen Posten der Räte mit roten Armbinden.
   Die Hochbahn endete am Schlesischen Tor. Die Schlesische Brücke (1896) führt über den Landwehrkanal auf die Lohmühleninsel, die Obere Freiarchenbrücke (1894) über den Flutgraben nach Treptow,
   daneben liegt die Oberschleuse. Lebensmittel waren rationiert, vor den Bäckern standen die Frauen schon in der Nacht an.
   Erfunden: die Lage der Häuser und Höfe auf dieser Karte, der Umzug, der Junge Kalle, der Leierkastenmann, die Wache an der zweiten Brücke und dass August Wieland dort steht.
   Hier schießt keiner. Man kann sich verstecken, man kann im Umzug mitgehen, man kann über Schleuse und Wehr. Oder man trennt sie selbst ab, dann geht man mitten auf der Straße. */
const baum = l => l.map(([x, y]) => [x - 8, y - 8, x + 8, y + 8, 60, 'baum']), zugleute = (x0, y0) => Array.from({ length: 15 }, (_, i) => { const s = (i % 3 - 1) * 26 + (i * 7 % 5 - 2) * 3, z = (i / 3 | 0) * 27; return { waffe: i % 5 === 3 ? 'laterne' : 'knueppel', licht: i % 5 === 3 ? 1 : 0, fried: 1, deckt: 1, geht: 1, tracht: i === 1 ? 'fahne' : ['genosse', 'frau18', 'soldat18', 'genosse'][i % 4], x: x0 + z, y: y0 + s, a: 3.14, pfad: [[430 + s, 2650, 0, 1.35], [420 + s, 2400, 0, 1.35], [420 + s, 1300, 0, 1.35], [420 + s, 1050, 0, 1.35], [470 + s, 985 + s * .5, 0, 1.35], [830, 985 + s * .5, 0, 1.35]] }; });
EINSAETZE.achsel = {
  id: 'achsel', name: 'Achselstücke', ort: 'Berlin, Schlesisches Tor', wann: 'November 1918, gegen neun Uhr abends', mond: [.2, .2, 400], ohne: 2, tarn: 1, scharf: .6, laut: 'Es ist laut: Man hört dich kaum', wurf: { n: 'Briketts' }, zugbahn: { y: 2830, x0: -420, x1: 1260 },
  karte: {
    w: 840, h: 2900, saat: 1918, wellen: [[190, 1.2], [64, .7], [21, .4]],
    pflaster: [[0, 2560, 840, 2760], [320, 1330, 520, 2560], [0, 1890, 840, 2000], [0, 1230, 840, 1330], [320, 870, 520, 1110], [320, 100, 520, 750]],
    wasser: [[0, 1110, 840, 1230], [0, 750, 840, 870]], bruecke: [[330, 1104, 510, 1236], [330, 744, 510, 876]], steg: [[700, 1104, 730, 1236], [94, 744, 116, 876]], zille: [[176, 1096, 232, 1244]],
    kohle: [[84, 2446, 26, 11], [760, 1560, 34, 13], [70, 1040, 24, 9]],
    kasten: [
      [0, 2764, 840, 2900, 60, 'hochbahn'], [232, 2628, 262, 2658, 40, 'saeule'], [580, 2622, 640, 2672, 34, 'bude'], [110, 2606, 214, 2654, 30, 'lkw'],
      /* erster Block: links zwei Höfe, rechts zwei Höfe */
      [0, 2000, 40, 2560, 60, 'haus'], [240, 2360, 320, 2560, 60, 'haus'], [240, 2000, 320, 2310, 60, 'haus'], [40, 2500, 196, 2560, 60, 'haus'], [92, 2270, 240, 2330, 54, 'haus'], [40, 2000, 170, 2060, 60, 'haus'],
      [130, 2384, 186, 2414, 20, 'karren'], [196, 2430, 236, 2462, 24, 'kiste'], [104, 2094, 150, 2122, 24, 'kiste'], [186, 2130, 238, 2204, 30, 'schuppen'], [70, 2196, 140, 2202, 20, 'stange'],
      [520, 2360, 600, 2560, 60, 'haus'], [520, 2000, 600, 2310, 60, 'haus'], [800, 2000, 840, 2560, 60, 'haus'], [600, 2500, 738, 2560, 60, 'haus'], [600, 2246, 748, 2306, 54, 'haus'], [664, 2000, 800, 2060, 60, 'haus'],
      [640, 2400, 700, 2432, 20, 'karren'], [610, 2466, 652, 2496, 24, 'kiste'], [690, 2120, 740, 2170, 26, 'holz'], [610, 2160, 650, 2190, 24, 'kiste'],
      /* zweiter Block: links Bäcker und Höfe, rechts der Fabrikhof */
      [0, 1330, 40, 1890, 60, 'haus'], [240, 1650, 320, 1890, 60, 'haus'], [240, 1330, 320, 1590, 60, 'haus'], [40, 1830, 180, 1890, 60, 'haus'], [40, 1600, 176, 1660, 54, 'haus'], [94, 1330, 240, 1390, 60, 'haus'],
      [70, 1770, 116, 1798, 24, 'kiste'], [186, 1690, 236, 1722, 20, 'karren'], [100, 1480, 176, 1520, 28, 'schuppen'], [196, 1420, 236, 1450, 24, 'kiste'], [60, 1560, 100, 1586, 24, 'kiste'],
      [520, 1640, 600, 1890, 60, 'haus'], [520, 1330, 600, 1590, 60, 'haus'], [800, 1330, 840, 1890, 60, 'haus'], [684, 1830, 800, 1890, 60, 'haus'], [600, 1330, 736, 1390, 60, 'haus'],
      [640, 1700, 744, 1748, 30, 'lkw'], [640, 1600, 690, 1660, 26, 'holz'], [690, 1470, 794, 1518, 30, 'lkw'], [620, 1430, 660, 1470, 24, 'kiste'], [612, 1770, 660, 1800, 24, 'kiste'],
      /* Ufer, Insel mit Schleuse, Treptow */
      [570, 1256, 640, 1312, 34, 'bude'], [150, 1262, 206, 1292, 20, 'karren'], [322, 1100, 331, 1240, 16, 'gelaender'], [509, 1100, 518, 1240, 16, 'gelaender'],
      [590, 940, 690, 1010, 50, 'haus'], [744, 1040, 796, 1080, 26, 'holz'], [140, 980, 230, 1016, 26, 'holz'], [44, 900, 100, 932, 26, 'holz'], [322, 740, 331, 880, 16, 'gelaender'], [509, 740, 518, 880, 16, 'gelaender'],
      ...baum([[290, 1070], [230, 1060], [276, 940], [560, 1070], [570, 900], [760, 910], [190, 900]]), ...baum([700, 590, 480, 370, 260, 150].flatMap(y => [[298, y], [544, y]])),
      [60, 600, 130, 660, 30, 'bude'], [170, 640, 262, 648, 24, 'mauer'], [190, 500, 256, 560, 30, 'bude'], [30, 470, 150, 478, 24, 'mauer'], [70, 330, 140, 390, 30, 'bude'], [176, 380, 270, 388, 24, 'mauer'], [580, 560, 800, 720, 60, 'haus'], [600, 440, 680, 500, 30, 'bude'], [580, 380, 760, 388, 24, 'mauer'], [700, 250, 770, 310, 30, 'bude'],
      [0, 0, 200, 90, 60, 'haus'], [270, 0, 640, 84, 60, 'haus'], [700, 0, 840, 90, 60, 'haus'],
    ],
  },
  held: { x: 420, y: 2726, a: -1.57, tracht: 'heimkehrer' },
  lampen: [[520, 2590, 46, .55, 230], [60, 2736, 46, .5, 200], [330, 2210, 46, .5, 210], [112, 1896, 34, .6, 190], [510, 1760, 46, .5, 210], [330, 1450, 46, .5, 210], [510, 1262, 46, .6, 230], [452, 912, 14, .85, 250, 1], [330, 560, 46, .42, 190], [420, 92, 40, .6, 210]],
  winden: [[420, 2830, 900, 13, 9, 'bahn'], [580, 1950, 330, 7, 13, 'leier']],
  trupps: {
    tor: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 480, y: 2600, a: 1.57, rund: 1, pfad: [[560, 2590, 2.4], [300, 2580, 2.4]] }, { waffe: 'enfield', tracht: 'soldat18', x: 150, y: 2690, a: -2.5, fix: 1, schwenk: .8 }],
    strasse: [{ waffe: 'laterne', licht: 1, tracht: 'soldat18', x: 440, y: 2060, a: 1.57, rund: 1, pfad: [[440, 2460, 2], [440, 1420, 2.4]] }, { waffe: 'knueppel', tracht: 'matrose18', x: 410, y: 2050, a: 1.57, rund: 1, pfad: [[405, 2450, 2.2], [405, 1430, 2.6]] }],
    hof: [{ waffe: 'knueppel', tracht: 'soldat18', x: 206, y: 2238, a: -.9, fix: 1, schwenk: .9 }],
    tabor: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 480, y: 1950, a: 3.14, rund: 1, pfad: [[70, 1960, 2.6], [500, 1945, 2.6]] }],
    fabrik: [{ waffe: 'laterne', licht: 1, tracht: 'genosse', x: 770, y: 1780, a: -1.57, rund: 1, pfad: [[770, 1540, 2.6], [770, 1780, 2.6]] }],
    ufer: [{ waffe: 'enfield', tracht: 'matrose18', x: 352, y: 1258, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'laterne', licht: 1, tracht: 'soldat18', x: 486, y: 1262, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'knueppel', tracht: 'soldat18', x: 740, y: 1290, a: 3.14, rund: 1, pfad: [[790, 1286, 3.4], [240, 1300, 3]] }],
    insel: [{ waffe: 'laterne', licht: 1, tracht: 'matrose18', x: 700, y: 920, a: 3.14, rund: 1, pfad: [[540, 900, 1.6], [720, 900, 3]] }],
    wache: [{ waffe: 'enfield', tracht: 'matrose18', x: 362, y: 898, a: 1.57, fix: 1, schwenk: .7 }, { waffe: 'knueppel', tracht: 'soldat18', x: 484, y: 896, a: 1.9, fix: 1, schwenk: .7 }],
    vater: [{ waffe: 'knueppel', fried: 1, tracht: 'vater', x: 424, y: 906, a: 1.57, fix: 1, schwenk: .3 }],
    treptow: [{ waffe: 'laterne', licht: 1, tracht: 'genosse', x: 420, y: 640, a: -1.57, rund: 1, pfad: [[430, 230, 3], [430, 690, 3]] }],
    schlange: [[70, 1908], [92, 1911], [114, 1907], [137, 1910], [160, 1908], [183, 1911], [206, 1907]].map(([x, y], i) => ({ waffe: 'knueppel', fried: 1, deckt: 1, fix: 1, schwenk: .25, tracht: i % 3 ? 'frau18' : 'frau', x, y, a: 3.14 })),
    leier: [{ waffe: 'knueppel', fried: 1, fix: 1, schwenk: .1, tracht: 'leiermann', x: 566, y: 1962, a: -1.8 }], junge: [{ waffe: 'laterne', licht: 1, fried: 1, fix: 1, schwenk: .5, tracht: 'kalle', x: 84, y: 1740, a: .3 }],
    zug: zugleute(712, 2700), zugb: zugleute(712, 2700), zugc: zugleute(712, 2700),
  },
  arbeit: [['naht', 66, 2170], ['naht2', 712, 1424], ['naht3', 640, 916]].map(([id, x, y]) => ({ id, x, y, r: 30, dauer: 7, takt: .9, laut: 30, knopf: 'ABTRENNEN', b: 'messer', wenn: 'nicht achsel_ab' })),
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Nach Hause, über beide Brücken nach Treptow', 'tipp gehen', 'rein tor', 'rein strasse', 'rein hof', 'rein tabor', 'rein schlange', 'rein leier', 'rein junge'] },
    { id: 'posten', wann: ['seit los 4'], tu: ['sag held Rote Armbinden. Die suchen Achselstücke, und auf meinem Mantel sitzen zwei.'] },
    { id: 'licht', wann: ['seit los 10'], tu: ['tipp laterne'] }, { id: 'zug1', wann: ['seit los 7'], tu: ['rein zug'] }, { id: 'zugtipp', wann: ['seit zug1 7'], tu: ['tipp zug', 'sag held Ein Umzug. Bestimmt fünfzig Leute, und keiner fragt den anderen, wer er ist.'] },
    { id: 'zug2', wann: ['seit los 100'], tu: ['rein zugb'] }, { id: 'zug3', wann: ['seit los 190'], tu: ['rein zugc'] },
    { id: 'hoefe', wann: ['oben 2520'], tu: ['punkt', 'tipp hoefe'] }, { id: 'naehe', wann: ['nah 66 2170 90', 'nicht achsel_ab'], tu: ['tipp naht'] }, { id: 'naehe2', wann: ['nah 712 1424 100', 'nicht achsel_ab'], tu: ['tipp naht'] },
    { id: 'schlange', wann: ['oben 1985'], tu: ['punkt', 'rein fabrik', 'tipp schlange'] }, { id: 'blind', wann: ['nah 566 1962 130'], tu: ['sag leier Offiziersstiefel. Die hör ich, Herr Leutnant. Gehen Sie, solange ich spiele.'] },
    { id: 'kalle', wann: ['nah 84 1740 72', 'ruhig'], tu: ['blatt junge'] },
    { id: 'ufer', wann: ['oben 1520'], tu: ['punkt', 'rein ufer', 'ziel Über den Kanal: Brücke, Kahn oder Schleuse', 'sag held Auf der Brücke stehen Posten. Links liegt ein Kahn quer, rechts sind die Schleusentore. Hinüber kommt man auch so.'] },
    { id: 'insel', wann: ['oben 1100'], tu: ['punkt', 'rein insel', 'rein wache', 'rein vater', 'ziel Noch ein Wasser, dann Treptow', 'sag held Am Feuer vor der zweiten Brücke steht noch eine Wache. Links ist nur das Wehr, ein Brett ohne Geländer.'] },
    { id: 'vater', wann: ['nah 424 930 96', 'ruhig'], tu: ['blatt vater'] }, { id: 'vaterfrei', wann: ['merk achsel_vater_da'], tu: ['frieden alle', 'ziel Nach Hause', 'geh vater 424 896'] },
    { id: 'treptow', wann: ['oben 735'], tu: ['punkt', 'rein treptow', 'ziel Nach Hause. Im zweiten Stock brennt Licht'] },
    ...['naht', 'naht2', 'naht3'].map(n => ({ id: 'ab_' + n, wann: ['getan ' + n], tu: ['blatt naht'] })),
    { id: 'ab', wann: ['merk achsel_ab'], tu: ['tracht held heimkehrer0', 'frieden alle', 'tipp frei'] },
    { id: 'heim', wann: ['nah 420 104 34'], tu: ['aus heim'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hört und sieht man.', 'W A S D: gehen. Mit Umschalt rennst du, und das hört und sieht man.'], laterne: ['Der Posten sieht nur, was vor ihm liegt. Wenn oben die Hochbahn fährt, hört er dich nicht.', 'Der Posten sieht nur, was vor ihm liegt. Wenn oben die Hochbahn fährt, hört er dich nicht.'],
    zug: ['Geh mitten im Umzug mit, dann sieht dich keiner einzeln an. Nicht rennen.', 'Geh mitten im Umzug mit, dann sieht dich keiner einzeln an. Nicht rennen.'], hoefe: ['Durch die Toreinfahrten kommst du von Hof zu Hof. Rechter Daumen: ein Brikett werfen, wer es hört, geht nachsehen.', 'Durch die Toreinfahrten kommst du von Hof zu Hof. Maustaste halten: zielen, loslassen wirft ein Brikett.'],
    naht: ['Eine dunkle Ecke. Hier könntest du die Achselstücke selbst abtrennen. Danach hält dich keiner mehr an.', 'Eine dunkle Ecke. Mit E könntest du die Achselstücke selbst abtrennen. Danach hält dich keiner mehr an.'], schlange: ['Vor dem Bäcker stehen Frauen an. Wer sich dazustellt, gehört dazu.', 'Vor dem Bäcker stehen Frauen an. Wer sich dazustellt, gehört dazu.'],
    frei: ['Jetzt bist du ein Soldat, der nach Hause geht. Davon gibt es heute Abend Tausende.', 'Jetzt bist du ein Soldat, der nach Hause geht. Davon gibt es heute Abend Tausende.'], kohle: ['Briketts. In diesem Winter wirft man so etwas nicht weg. Du schon.', 'Briketts. In diesem Winter wirft man so etwas nicht weg. Du schon.'],
  },
  ausgaenge: ['heim', 'gefasst'], tafel: { gefasst: ['Angehalten', '„Offizier, was? Runter damit, Kamerad.“ Einer hat eine Schere.'] }, ende: { y: 104, t: 'bis nach Hause' },
  bericht(S, w, aus) { if (aus === 'heim' && !w.achsel_ab) w.achsel_dran = 1; if (aus === 'gefasst') { for (const k of ['achselstuecke', 'achsel_vater', 'achsel_junge']) delete w[k]; w.achselstuecke_gerissen = 1; } },
  rufen: { horch: ['Wer da?', 'Was war das?', 'Ist da einer?', 'Bloß eine Katze.'], alarm: ['Halt! Stehen bleiben!', 'Da, ein Offizier!', 'Halt, Kamerad!'], verloren: ['Wo ist er hin?', 'Der war doch eben noch da.', 'Lass ihn laufen.'] },
  rufe: { alarm: ['held: Weg von der Straße!', 'held: Um die Ecke, ins Dunkle!'], entkommen: ['held: Vier Jahre lang laufe ich vor keinem weg, und jetzt vor Leuten, die Berlinisch reden.', 'held: Die suchen jetzt im falschen Hof.'] },
  szenen: {
    junge: `
@ hof nacht | kalle 62 nah +lampe | du 24 nah mantel schirm
> Im Hof sitzt ein Junge auf einer Kiste und putzt etwas mit Spucke. Neben ihm steht eine Zigarrenkiste. Darin liegen Achselstücke, ordentlich nach Rang sortiert.
kalle: Leutnant hab ich schon elf. Aber Flieger noch gar keinen.
{wenn achsel_ab & !achsel_kanal}> Er hat gesehen, wo auf deinem Mantel die Fäden abstehen.
{wenn achsel_kanal}> Er hat gesehen, wo auf deinem Mantel die Fäden abstehen. Als du sagst, dass du sie weggeworfen hast, sieht er dich an wie einen, der Brot verbrennt.
{wenn achsel_kanal}-> ende
kalle: Was wollen Sie dafür? Ich hab eine Kohlrübe. Eine ganze.
?? Er hält dir die Hand hin. Gibst du sie ihm?
? „Behalt die Rübe.“ Ihm beide geben. {achsel_junge, achsel_ab, achselstuecke} -> gibt
? „Die sind nicht zu verkaufen.“ -> nein
:gibt
> Er hat sogar eine Schere, und er macht es besser als jeder Schneider. Dann legt er sie zu den anderen, in ein eigenes Fach.
kalle (froh): Flieger! Da kriegt Otto aus der Taborstraße aber Augen.
> Später fällt dir ein, dass du nicht einmal gefragt hast, woher er die anderen elf hat.
-> ende
:nein
kalle: Morgen haben Sie sowieso keine mehr. Dann krieg ich sie umsonst.
> Er sagt es ohne Bosheit. Er rechnet nur.
:ende
> Aus einem Fenster ruft eine Frau, dass Karl heraufkommen soll, und zwar sofort.`,
    naht: `
@ hof nacht | du 40 nah mantel schirm +schere | kiste 72 80
> Dein Taschenmesser ist stumpf. Der Schneider in Darmstadt hat für die Ewigkeit genäht. Faden für Faden gibt er nach.
> Dann liegen sie in deiner Hand, zwei schmale Stücke Silberborte. Sie wiegen fast nichts.
?? Auf dem Mantel sind zwei dunkle Stellen, wo der Stoff noch neu ist. Was machst du mit den Achselstücken?
? Einstecken. {achselstuecke, achsel_ab} -> ein
? Wegwerfen. {achselstuecke, achsel_ab, achsel_kanal} -> weg
:ein
> Du steckst sie in die Tasche, zu dem Fahrschein. Vielleicht will sie einmal jemand sehen.
-> ende
:weg
> Du lässt sie fallen, zwischen Asche und Kartoffelschalen. Nach drei Schritten drehst du dich noch einmal um. Man sieht sie schon nicht mehr.`,
    vater: `
@ strasse nacht brand | august 64 nah schieber +lampe | matrose 86 weit | du 24 nah mantel schirm
> Am Feuerkorb steht ein Mann in Zivil, eine rote Binde am Arm. Er hebt die Hand, ohne hinzusehen, wie er es an diesem Abend schon hundertmal getan hat.
august: Abend, Kamerad. Arbeiter- und Soldatenrat. Mach mal den Mantel auf, da wollen wir …
> Er sieht dein Gesicht. Hinter ihm lehnen zwei Posten am Geländer und schauen herüber.
august: Hannes.
> Es ist dein Vater. Er ist kleiner geworden.
{wenn achsel_ab}-> ohne
matrose: Kennst du den, August? Der hat ja noch alles dran.
> Dein Vater hat die Schere in der Hand. Er hat diese Regel nicht gemacht, aber er hat sie den ganzen Abend durchgesetzt, bei jedem Sohn von jedem anderen.
?? Er bittet dich um nichts. Er sieht nur die Schere an und dann dich. Was tust du?
? Einen Schritt nach vorn gehen, damit er herankommt. {achsel_vater, achsel_ab, achselstuecke, achsel_vater_da} -> schneidet
? „Nicht du, Papa.“ Und es selbst tun. {achselstuecke, achsel_ab, achsel_vater_da} -> selbst
? „Ich bin dein Sohn. Lass mich durch.“ {achsel_durch, achsel_vater_da} -> durch
:schneidet
@ strasse nacht brand | august 58 nah schieber +schere | du 32 nah mantel barhaupt
> Er schneidet sorgfältig, dicht am Stoff, damit der Mantel nicht leidet. Es dauert länger als bei den anderen. Seine Hände riechen nach Öl, wie immer.
august: Die Mutter näht dir einen Knopf darüber. Dann sieht man nichts.
> Er legt dir die beiden Stücke in die Hand und schließt deine Finger darum.
august: Geh heim. Sie hat Kartoffeln aufgehoben. Ich hab bis Mitternacht.
-> ende
:selbst
> Er gibt dir die Schere mit dem Griff voran, wie man es Lehrlingen beibringt. Du brauchst vier Schnitte. Beim dritten sieht er weg und rückt am Feuerkorb.
august: Danke.
> Er sagt es so leise, dass die anderen fragen, was er gesagt hat.
-> ende
:durch
> Es wird still am Feuerkorb. Dann tritt dein Vater zur Seite.
august: Lasst ihn. Den nehme ich auf mich.
matrose (zorn): Und morgen kommt der Nächste, und der ist auch jemandes Sohn!
> Dein Vater antwortet nicht. Als du vorbeigehst, nimmt er die rote Binde vom Arm und legt sie dem Matrosen auf die Kiste.
-> ende
:ohne
august: Du hast sie schon ab.
held: Seit einer halben Stunde.
> Er steckt die Schere ein. Man sieht ihm an, wovor er sich den ganzen Abend gefürchtet hat, bei jedem Mantel, der über die Insel kam.
{dann achsel_vater_da}
august: Geh heim. Die Mutter hat Kartoffeln aufgehoben. Ich hab bis Mitternacht.
:ende
> Hinter der Brücke stehen die Bäume von Treptow. Im zweiten Stock brennt Licht.`,
  },
};

/* ===== Einsatz „Sechzehn Namen“, Dezember 1916, Goole in Yorkshire =====
   Belegt: In der Nacht vom 9. auf den 10. August 1915 warf das Marineluftschiff L 9 unter Kapitänleutnant Odo Loewe seine Bomben auf Goole und meldete Hull. Es starben sechzehn Menschen,
   darunter eine Witwe und ihre beiden Töchter; zehn kleine Häuser zwischen North Street, Aire Street und George Street wurden zerstört (Ian Castle, zeppelinraids; Historic England, Denkmal
   von 1922 in Form eines offenen Buchs). In Goole hoben Winden ganze Kohlenkästen, die „Tom Puddings“, aus dem Wasser und kippten sie in Seeschiffe (Historic England). An der Ostküste war verdunkelt.
   Gunther Plüschow kam im Juli 1915 von Gravesend aus mit einem holländischen Dampfer nach Vlissingen; er gilt als der Einzige, dem die Flucht aus England gelang.
   Erfunden: Hannes, Tiedens, die Frau im Hof, die „Zeemeeuw“, die Lage der Häuser und Schuppen auf dieser Karte. 2.700 Punkte sind 150 Meter, das Hafengelände war viel größer.
   Kräfte: wenige Wächter, ein paar Schutzleute und eine Streife. Niemand rechnet hier mit entflohenen Offizieren, darum schießt auch keiner. */
const mauern = (y, l) => l.map(([a, b]) => [a, y, b, y + 9, 36, 'mauer']), wagen = (x, ...ys) => ys.map(y => [x - 22, y, x + 22, y + 88, 30, 'wagen']);
EINSAETZE.goole = {
  id: 'goole', name: 'Sechzehn Namen', ort: 'Goole, Yorkshire', wann: 'Dezember 1916, gegen drei Uhr früh', mond: [.2, .24, 400], ohne: 1, tarn: 1,
  karte: {
    w: 840, h: 2700, saat: 1915, wellen: [[190, 2.4], [64, 1.1], [21, .5]],
    pflaster: [[0, 2090, 840, 2200], [600, 1240, 840, 1880], [92, 1240, 250, 1880], [0, 215, 840, 350]],
    schutt: [[560, 2200, 740, 2310, 20], [440, 1980, 660, 2090, 24], [496, 1868, 530, 1904, 3]],
    gleis: [[[60, 2700], [60, 1250]], [[250, 2700], [250, 2370]], [[330, 2700], [330, 2370]], [[620, 2700], [620, 2370]], [[700, 2700], [700, 2370]], [[780, 1880], [780, 1250]], [[0, 400], [840, 400]]],
    wasser: [[250, 1240, 600, 1800], [0, 1090, 840, 1200], [0, 0, 840, 215]],
    steg: [[150, 1086, 184, 1204], [560, 1086, 640, 1204]], steg2: [[560, 186, 584, 236]],
    kohle: [[110, 770, 52, 18], [716, 776, 60, 22], [566, 560, 50, 17], [170, 548, 54, 18], [700, 1590, 36, 13], [300, 262, 34, 10], [704, 1318, 34, 14], [474, 2590, 30, 9]],
    kasten: [
      ...wagen(250, 2512, 2412), ...wagen(330, 2592, 2392), ...wagen(620, 2552, 2452), ...wagen(700, 2512, 2380), [516, 2430, 566, 2476, 36, 'bude'],
      [100, 2200, 284, 2310, 54, 'haus'], [340, 2200, 560, 2310, 54, 'haus'], [284, 2240, 312, 2272, 27, 'kiste'], [740, 2200, 840, 2310, 54, 'haus'], [100, 1980, 400, 2090, 54, 'haus'], [660, 1980, 840, 2090, 54, 'haus'],
      ...[160, 220, 280, 340, 394].map(x => [x, 1918, x + 6, 1980, 22, 'mauer']), ...[[100, 118], [146, 236], [264, 354], [382, 400], [690, 760], [790, 840]].map(([a, b]) => [a, 1912, b, 1919, 22, 'mauer']),
      [470, 2026, 548, 2034, 27, 'mauer'], [592, 2010, 600, 2070, 25, 'mauer'], [610, 2246, 680, 2254, 27, 'mauer'],
      ...mauern(1880, [[0, 30], [92, 500], [526, 600], [670, 840]]), [688, 1836, 728, 1872, 34, 'bude'],
      ...wagen(60, 1700, 1602, 1420), [122, 1560, 214, 1780, 50, 'schuppen'], [122, 1310, 214, 1500, 50, 'schuppen'],
      ...wagen(780, 1754, 1642, 1530, 1330), [606, 1470, 676, 1556, 62, 'winde'], [690, 1690, 730, 1728, 20, 'kiste'], [640, 1740, 682, 1776, 22, 'kiste'], [632, 1356, 674, 1394, 27, 'kiste'], [664, 1214, 720, 1236, 27, 'holz'], [640, 1300, 676, 1334, 20, 'kiste'],
      [226, 1640, 248, 1668, 27, 'kiste'], [286, 1690, 332, 1760, 10, 'boot'], [286, 1614, 332, 1684, 10, 'boot'], [286, 1538, 332, 1608, 10, 'boot'], [540, 1478, 592, 1548, 14, 'boot'], [400, 1300, 500, 1740, 28, 'kahn'], [204, 1036, 254, 1078, 34, 'bude'],
      [60, 960, 210, 1010, 27, 'holz'], [250, 960, 400, 1010, 27, 'holz'], [462, 960, 556, 1010, 27, 'holz'], [640, 960, 800, 1010, 27, 'holz'], [34, 850, 150, 900, 27, 'holz'], [200, 850, 330, 900, 27, 'holz'], [384, 850, 524, 900, 27, 'holz'], [600, 850, 760, 900, 27, 'holz'],
      [40, 650, 190, 700, 27, 'holz'], [240, 650, 346, 700, 27, 'holz'], [516, 650, 640, 700, 27, 'holz'], [700, 650, 796, 700, 27, 'holz'], [330, 500, 440, 548, 27, 'holz'], [660, 500, 790, 548, 27, 'holz'],
      ...[60, 158, 430, 640].map(x => [x, 378, x + 88, 422, 30, 'wagen']), [350, 292, 388, 330, 60, 'kran'], [120, 286, 172, 324, 21, 'kiste'], [456, 288, 500, 322, 20, 'kiste'], [700, 280, 756, 320, 22, 'kiste'],
      [70, 44, 790, 196, 30, 'schiff'], [196, 215, 262, 262, 62, 'winde'],
    ],
    poller: [[100, 228], [420, 228], [680, 228], [770, 228], [238, 1300], [238, 1540], [612, 1300]], taue: [[100, 228, 130, 170], [770, 228, 730, 180], [680, 228, 650, 190]],
  },
  held: { x: 440, y: 2640, a: -1.57, tracht: 'jacke' }, mit: { id: 'tiedens', x: 464, y: 2664, a: -1.57, tracht: 'tiedens' },
  lampen: [[541, 2422, 32, .42, 170], [636, 1866, 44, .5, 220], [690, 1500, 52, .55, 250], [664, 1066, 40, .5, 210], [430, 768, 14, .78, 230, 1], [604, 236, 38, .62, 240], [268, 286, 48, .4, 170]],
  winden: [[641, 1512, 760, 9, 10], [229, 238, 620, 8, 10]],
  trupps: {
    gleis: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 480, y: 2400, a: 1.57, rund: 1, pfad: [[480, 2540, 2.2], [400, 2520, 1], [400, 2400, 2.6], [480, 2396, 1]] }],
    strasse: [{ waffe: 'laterne', licht: 1, tracht: 'bobby', x: 700, y: 2146, a: 3.14, rund: 1, pfad: [[180, 2146, 3], [420, 2146, .5], [760, 2146, 3.4], [420, 2146, .5]] }],
    tor: [{ waffe: 'knueppel', tracht: 'bobby', x: 668, y: 1846, a: 1.9, fix: 1, schwenk: .7 }, { waffe: 'laterne', licht: 1, tracht: 'bahn', x: 62, y: 1850, a: 1.57, fix: 1, schwenk: .5 }],
    kai: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 232, y: 1300, a: 1.57, rund: 1, pfad: [[232, 1530, 1.6], [106, 1530, 2.4], [106, 1290, 1.4], [232, 1286, 2]] }, { waffe: 'knueppel', tracht: 'kohle', x: 700, y: 1520, a: 3.1, fix: 1, schwenk: .35 }, { waffe: 'laterne', licht: 1, tracht: 'kohle', x: 718, y: 1420, a: 1.57, rund: 1, pfad: [[718, 1640, 2.2], [718, 1410, 3]] }],
    schleuse: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 166, y: 1050, a: 1.57, rund: 1, pfad: [[166, 1222, 1.6], [400, 1222, 3.4], [166, 1222, .4], [166, 1050, 4.5]] }, { waffe: 'enfield', x: 618, y: 1070, a: 1.57, fix: 1, schwenk: .8 }],
    holz: [{ waffe: 'knueppel', tracht: 'kohle', x: 402, y: 758, a: .4, fix: 1, schwenk: .5 }, { waffe: 'knueppel', tracht: 'kohle', x: 456, y: 786, a: -2.6, fix: 1, schwenk: .5 }, { waffe: 'laterne', licht: 1, x: 810, y: 930, a: 3.14, rund: 1, pfad: [[18, 930, 2], [18, 610, 2], [480, 600, 2], [818, 610, 2], [818, 930, 2]] }],
    schiff: [{ waffe: 'knueppel', tracht: 'bobby', x: 548, y: 262, a: 1.57, fix: 1, schwenk: .8 }, { waffe: 'knueppel', tracht: 'kohle', x: 318, y: 292, a: -2.7, fix: 1, schwenk: .25 }], quai: [{ waffe: 'laterne', licht: 1, tracht: 'bahn', x: 800, y: 350, a: 3.14, rund: 1, pfad: [[560, 350, 1.4], [70, 350, 3], [400, 350, .5], [800, 350, 3.4]] }],
  },
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Nach Norden, zum Schiff', 'tipp gehen', 'rein gleis'] },
    { id: 'schiff', wann: ['seit los 4'], tu: ['sag tiedens Ganz hinten liegt es. HOLLAND steht dran, so groß wie ein Haus.'] },
    { id: 'laterne', wann: ['seit los 9'], tu: ['tipp laterne'] },
    { id: 'werfen', wann: ['oben 2600', 'seit laterne 6'], tu: ['tipp werfen'] },
    { id: 'strasse', wann: ['oben 2345'], tu: ['punkt', 'rein strasse', 'sag tiedens Goole. Nie gehört. Hier war bestimmt noch nie etwas los.'] },
    { id: 'aufrecht', wann: ['seit strasse 6'], tu: ['tipp aufrecht'] },
    { id: 'luecke', wann: ['oben 2130'], tu: ['sag tiedens Da fehlen Häuser. Eine ganze Reihe.', 'rein tor'] },
    { id: 'frau', wann: ['nah 420 1948 150', 'oben 1985', 'ruhig'], tu: ['blatt frau'] },
    { id: 'mauer', wann: ['oben 1960', 'merk goole_verschwiegen'], tu: ['punkt', 'sag tiedens In der Mauer ist ein Loch. Glück muss man haben.'] },
    { id: 'mauer2', wann: ['oben 1960', 'merk goole_gesagt'], tu: ['punkt', 'sag tiedens Das Loch in der Mauer … Das war auch eine von unseren.'] },
    { id: 'hafen', wann: ['oben 1866'], tu: ['punkt', 'rein kai', 'ziel Über Schleuse oder Brücke', 'tipp winde'] },
    { id: 'kaesten', wann: ['oben 1680', 'nicht goole_gesagt'], tu: ['sag tiedens Sehen Sie das? Die heben den ganzen Kahn aus dem Wasser und kippen ihn aus.'] },
    { id: 'stumm', wann: ['oben 1680', 'merk goole_gesagt'], tu: ['sag tiedens Achtzehnhundert Meter. Von oben war das nur ein dunkler Fleck an einem Fluss.'] },
    { id: 'schleuse', wann: ['oben 1330'], tu: ['punkt', 'rein schleuse', 'sag tiedens Links geht es über das Schleusentor. Rechts ist die Brücke, da steht Militär.'] },
    { id: 'holz', wann: ['oben 1070'], tu: ['punkt', 'rein holz', 'ziel Durch das Holzlager zum Dampfer'] },
    { id: 'quai', wann: ['oben 600'], tu: ['rein schiff', 'rein quai'] },
    { id: 'kai', wann: ['oben 480', 'ruhig'], tu: ['punkt', 'blatt kai'] },
    { id: 'an_bord', wann: ['seit kai 0.1', 'folgt'], tu: ['ziel An Bord: Planke oder Kohlenrutsche', 'tipp planke'] },
    { id: 'stellt', wann: ['merk goole_stellt'], tu: ['ziel Warten, bis der Schutzmann fort ist', 'mitgeh 640 330'] },
    { id: 'stellt2', wann: ['merk goole_stellt', 'mitnah 640 330 16'], tu: ['sag tiedens Hello! I am a German officer!', 'geh schiff 640 300'] },
    { id: 'stellt3', wann: ['seit stellt2 5'], tu: ['geh quai 815 345', 'sag tiedens From the Zeppelin. Yes. That one.'] },
    { id: 'stellt4', wann: ['seit stellt2 9'], tu: ['mitgeh 812 340', 'geh schiff 800 335'] },
    { id: 'stellt5', wann: ['seit stellt4 6'], tu: ['ziel Der Weg ist frei. An Bord'] },
    { id: 'stellt6', wann: ['seit stellt4 14', 'mitnah 812 340 12'], tu: ['mit weg', 'fort schiff', 'fort quai'] },
    { id: 'planke', wann: ['nah 572 240 26'], tu: ['aus heim'] },
    { id: 'rutsche', wann: ['nah 292 236 24'], tu: ['merk goole_rutsche', 'aus heim'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hört und sieht man.', 'W A S D: gehen. Mit Umschalt rennst du, und das hört und sieht man.'],
    laterne: ['Der Mann mit der Laterne sieht nur, was vor ihm liegt. Bleib hinter den Wagen, bis er sich umdreht.', 'Der Mann mit der Laterne sieht nur, was vor ihm liegt. Bleib hinter den Wagen, bis er sich umdreht.'],
    werfen: ['Rechter Daumen: zielen, Loslassen wirft ein Stück Kohle. Wer es hört, geht nachsehen. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen wirft ein Stück Kohle. Wer es hört, geht nachsehen. Rechte Taste: doch nicht.'],
    aufrecht: ['Du trägst eine Arbeitsjacke. Wer aufrecht geht, fällt von Weitem nicht auf. Aus der Nähe schon.', 'Du trägst eine Arbeitsjacke. Wer aufrecht geht, fällt von Weitem nicht auf. Aus der Nähe schon.'],
    winde: ['Wenn die Kohlenwinde läuft, hört man deine Schritte kaum. Dann geh.', 'Wenn die Kohlenwinde läuft, hört man deine Schritte kaum. Dann geh.'],
    kohle: ['Kohle. Du füllst dir die Taschen.', 'Kohle. Du füllst dir die Taschen.'],
    planke: ['An der Planke steht ein Schutzmann. Wirf etwas weit weg, dann geht er vielleicht nachsehen.', 'An der Planke steht ein Schutzmann. Wirf etwas weit weg, dann geht er vielleicht nachsehen.'],
  },
  ausgaenge: ['heim', 'gefasst'], tafel: { gefasst: ['Gefasst', 'Eine Hand auf der Schulter. „Now then“, sagt jemand.'] }, ende: { y: 230, t: 'am Schiff' },
  bericht(S, w, aus) { if (aus === 'heim' && !S.alarme) w.goole_ungesehen = 1; },
  rufen: { horch: ['Who’s there?', 'Hello?', 'That you, Joe?', 'Bloody cats.'], alarm: ['Oi! You there!', 'Stop!', 'Stop that man!'], verloren: ['Where’s he gone?', 'Could’ve sworn …', 'Must’ve been a cat.'] },
  rufe: { alarm: ['tiedens: Weg hier!', 'tiedens: Ins Dunkle, Wieland!'], entkommen: ['tiedens: Der sucht uns jetzt woanders. Weiter.', 'tiedens: Noch einmal halte ich das nicht aus.'] },
  szenen: {
    frau: `
@ hof nacht | hafenfrau 64 nah +kerze | du 24 nah mantel schieber | tiedens l weit mantel schieber angst
> In einem Hof geht eine Tür auf. Eine Frau mit einer Kerze ist auf dem Weg zum Abtritt. Sie sieht deine Jacke an, deine Mütze und deine Hände.
hafenfrau: You off the Dutch boat, love?
?? Sie hält dich für einen Matrosen vom holländischen Schiff. Was antwortest du?
? „Holland, ja“, sagen und nicken. {goole_brot} -> brot
? „Yes, madam. I have lost my way.“ -> times
? Den Finger an die Mütze legen und weitergehen. -> stumm
:brot
hafenfrau (froh): Thought so. You look half starved, you lot.
> Sie geht ins Haus und kommt mit einem Stück Brot zurück, in Zeitungspapier gewickelt.
-> luecke
:times
> So steht es in der Times, und so sagst du es auch. Sie legt den Kopf schief.
hafenfrau (lacht): Hark at you. You talk like a newspaper.
-> luecke
:stumm
hafenfrau: Mind the hole, then!
-> luecke
:luecke
@ ruinen nacht | hafenfrau 70 nah muede +kerze | du 26 nah mantel schieber
> Sie zeigt mit der Kerze auf die Lücke, wo eine Häuserreihe fehlt. Dein Englisch reicht, um jedes Wort zu verstehen. Ein Zeppelin, sagt sie, vorletzten Sommer, am neunten August. Sechzehn Tote. Eine Mutter und ihre beiden Töchter, gleich um die Ecke.
hafenfrau: They were after Hull, it said in the paper. Hull!
> Sie schüttelt den Kopf, als hätte sich jemand in der Hausnummer geirrt. Dann geht die Tür zu.
@ ruinen nacht | tiedens 68 nah mantel schieber | du 26 nah mantel schieber
> Tiedens kommt hinter der Mauer hervor. Er kann nach den Sternen steuern, aber er kann kein Englisch.
tiedens: Was hat sie gesagt?
?? Am neunten August 1915 saß er in dem Luftschiff, das Hull gemeldet hat. Was sagst du ihm?
? Die Wahrheit: Es war nicht Hull. Es war hier. {goole_gesagt} -> wahr
? „Dass es heute Nacht kalt ist.“ {goole_verschwiegen} -> kalt
:wahr
> Er sieht die Lücke an, als stünde dort etwas geschrieben. Lange sagt er nichts.
tiedens (muede): Wie viele?
held: Sechzehn.
tiedens (muede): Weiter. Stehen Sie da nicht herum, Wieland. Weiter.
-> ende
:kalt
tiedens (froh): Dafür kommt sie extra heraus? Weiber.
> Er schlägt den Kragen hoch und geht an der Lücke vorbei. Er ist noch immer der Mann, der Hull getroffen hat.`,
    kai: `
@ hafen nacht | tiedens 66 nah mantel schieber | du 26 nah mantel schieber
{wenn goole_gesagt}-> sagt
{wenn goole_verschwiegen}-> schweigt
> An der Kranbude hängt eine Sammelbüchse, darüber eine Tafel. Sechzehn Namen und ein Datum, der neunte August 1915. Darunter steht, dass die Deutschen in jener Nacht nach Hull wollten.
tiedens: Was steht da?
?? Er kann kein Englisch, und in jener Nacht saß er in dem Luftschiff. Was sagst du ihm?
? Die Wahrheit: Es war nicht Hull. Es war hier. {goole_gesagt} -> sagt
? „Bitte nicht in den Hafen spucken.“ {goole_verschwiegen} -> schweigt
:sagt
> Zwischen euch und dem Schiff liegen noch dreißig Schritte, eine Laterne und ein Schutzmann. Tiedens zieht die Mütze ab und streicht sich die Haare glatt.
tiedens: Ich gehe jetzt zu dem Schutzmann dort und sage ihm, wer ich bin. Dann hat er zu tun, und Sie gehen an Bord.
held: Sie müssen das nicht.
tiedens (muede): Sechzehn. Einer muss doch einmal hingehen und klingeln.
?? Er wartet auf eine Antwort. Was sagst du?
? Ihm die Hand geben. {goole_stellt, goole_hand} -> geht
? „Damit wird keiner wieder lebendig.“ {goole_stellt} -> doch
:doch
tiedens: Nein. Aber ich weiß jetzt, wie die Stadt heißt.
-> geht
:geht
> Er rückt sich die gestohlene Jacke zurecht wie eine Uniform.
-> ende
:schweigt
tiedens (froh): Komisches Nest. Kein einziges Licht. Als hätten die hier Angst vor uns.
> Vor dem Schiff steht ein Schutzmann unter der Laterne. Links kippt die Winde Kohle in den Bunker. Beides sind Wege an Bord.`,
  },
};

/* ===== FLIEGEN: Champagne, Februar 1915 =====
   Schreibweise oben in 03-regie.js und 04-kampf.js, Vorspann und Folgen in akte/02.js.
   Die Winterschlacht in der Champagne (16. Februar bis 20. März 1915) lief auf nassem Kreideboden zwischen Perthes, Tahure und Ripont. Die Gräben waren weiß. Karte gestaucht auf ein Viertel, Nullpunkt ist das Wäldchen, hinter dem die notgelandete Maschine liegt; der Platz bei Vouziers liegt in Wahrheit 25 Kilometer nördlich */
const F_CHAMP = [-2600, -1150, -1700, -980, -900, -1080, -100, -930, 700, -1010, 1600, -860, 2800, -980], FC = front_(F_CHAMP, 120, 330);
KARTEN.champagne = {
  id: 'champagne', rand: [-2600, -2400, 2800, 4200], saat: 27, dichte: .3, baeume: .4, flaechen: [
    ['wald', 60, -210, 240, -240, 620, -200, 640, -80, 420, -40, 90, -70], ['wald', -1500, 200, -900, 120, -760, 560, -1300, 700], ['wald', 1300, 500, 2100, 420, 2300, 1000, 1500, 1150], ['wald', -400, 1300, 300, 1250, 420, 1700, -300, 1800], ['wald', -2500, 1500, -1700, 1400, -1500, 2100, -2300, 2300], ['stoppel', -640, -30, 460, -40, 470, 90, -640, 110], ['trichter', -560, -60, -330, -50, -320, 40, -430, 60, -560, 30], ['gras', 1050, 3080, 1900, 3040, 1930, 3420, 1060, 3440], ['ort', 1750, 2650, 2300, 2620, 2350, 2950, 1800, 2980], ...FC.flaechen],
  linien: [...FC.linien, ['graben', 2.4, -700, 420, -520, 60, -470, -160, -540, -420], ['strasse', 7, -2600, 900, -1300, 860, -200, 900, 900, 1500, 1500, 2300, 2000, 2800, 2300, 4200], ['strasse', 6, 2000, 2800, 2800, 2600], ['weg', 5, -100, 900, 40, 300, -20, -400, 60, -900], ['bahn', 12, 2800, 3300, 2100, 3150, 1100, 3650, -300, 4200], ['fluss', 12, -2600, 2700, -1300, 2500, 100, 2300, 1100, 2550, 2000, 2350, 2800, 2450]],
  dinge: ['ruinen -1100 -560 150 14', 'ruinen 1300 -420 140 12', 'dorf -260 960 160 12', 'kirche -210 1000 30 80', 'dorf 2050 2800 240 30', 'kirche 2000 2840 44 90', 'stuempfe 300 -150 150 60', 'stuempfe -1700 -760 300 60', 'stuempfe 1100 -720 260 50', 'batterie 700 700 190', 'batterie -900 850 180', 'zelt 1160 3140 90', 'zelt 1160 3168 90', 'zelt 1160 3196 90', 'halle 1300 3420 20 24 -2', 'halle 1330 3421 20 24 -2', 'fahne 1210 3400 9', 'albb2 1400 3390 180', 'albb2 1440 3392 176', 'krankenwagen 1190 3110 20', 'wagen 520 60 80', 'krankenwagen 40 420 10'],
  orte: [['Tahure', -1100, -560], ['Ripont', 1300, -420], ['Vouziers', 2050, 2800]],
};
const KREIDE = { trichter: '#cfc8b4', schlamm: '#c9c1ad', graben: '#8a8370', stoppel: '#b7ac8c', wiese: '#a5a585', gras: '#a3a784', acker: '#9d907a', saat: '#a3a780', wald: '#5b6350', himmel: '#8f9ba6', dunst: '#dcd2bf', licht: '#ffe9cb' };

/* Hinter dem Wäldchen. Der Flug, der Verwundete und die Wahl zwischen ihm und den Platten sind erfunden. Verwundete im Flugzeug gab es 1915 nur als Ausnahme (die ersten bekannten Fälle flogen Franzosen im Herbst in Serbien) */
FLUEGE.bergung = {
  id: 'bergung', name: 'Hinter dem Wäldchen', ort: 'Tausend Meter hinter der Front bei Tahure', wann: 'Februar 1915, kurz vor Sonnenaufgang', karte: 'champagne', zeit: 'winter', farben: KREIDE, sonne: [.82, -.2, .42], wind: { w: 2.4, a: 92, boe: .2 }, masch: 'albb2', start: { x: 430, y: 25, k: 269 }, pumpe: 24, mild: .9, hart: .35, zugleich: 1, haelt: 'nie_',
  leute: [{}, {}], namen: { sani1: 'KRANKENTRÄGER', otto: 'OTTO', junge: 'MERTENS' }, orte: { platz: [1480, 3240], grabenq: [-500, 20], zelte: [1180, 3170] }, front: { p: F_CHAMP, s: 1 }, hochs: { zelte: 5 },
  fuer: L => ({ namen: { sani1: 'KRANKENTRÄGER', otto: L.kennt('otto') ? 'OTTO' : 'DER WART', junge: 'MERTENS' } }),
  figuren: { otto: { x: 417, y: 31, k: 120, art: 'willi' }, sani1: { x: 424, y: 40, k: 180, art: 'sani' }, sani2: { x: 420, y: 41, k: 180, art: 'sani' } }, tipps: { pumpe: ['Der Knopf links unten: Benzin nachpumpen, sonst bleibt der Motor weg.', 'F: Benzin nachpumpen, sonst bleibt der Motor weg.'] },
  andere: { voisin: { m: 'voisin', bei: [-240, -190, 120], seite: 'e', schuetze: 'hotch', kann: .22, haelt: 'nie_', heim: [-1200, -2300], auto: 'jagt du .3', spaeter: 1, leute: [{}, {}] } },
  tafel: { bruch: ['Bruch', 'Die Maschine war elf Stunden lang repariert. Jetzt ist sie es nicht mehr.'] },
  szenen: { sitz: `
@ feld rauch | doppel 66 70 s130 boden steht | sani l nah ruft | du r nah leder haube
> Zwei Krankenträger kommen aus dem Wäldchen, mit einer Trage zwischen sich. Darauf liegt einer, der höchstens achtzehn ist. Er sieht nicht dich an, sondern das Flugzeug.
sani: Musketier Mertens. Das Bein ist abgebunden, seit drei Uhr. Mit dem Wagen sind es sechs Stunden bis Vouziers. So lange hält das Bein nicht, und er vielleicht auch nicht.
> Im Beobachtersitz steht die große Kamera. Darin sind achtzehn Platten von den französischen Batterien. Wegen dieser Platten hat dich der Hauptmann hergeschickt, nicht wegen der Maschine. Beides zusammen ist schwer, und der Acker ist kurz.
?? Wer fliegt mit nach Vouziers?
? Kamera heraus, Mertens hinein. {junge_mit}
? Die Kamera bleibt drin. Mertens wartet auf den Wagen. {platten_mit}
? Beide. Mertens nimmt die Kamera auf den Schoß. {beides_}
` },
  ablauf: [
    { id: 'los', wann: ['zeit 1.2'], tu: ['hell .72', 'blatt sitz'] },
    { id: 'w1', wann: ['merk junge_mit', 'nicht beides_', 'seit los .1'], tu: ['figurweg sani1', 'figurweg sani2', 'sag junge Fliegt das? Ich meine, wirklich?', 'merk bereit_'] }, { id: 'w2', wann: ['merk platten_mit', 'nicht beides_', 'seit los .1'], tu: ['geh sani1 260 -60 1.2', 'geh sani2 256 -58 1.2', 'sag sani1 Jawohl. Der Wagen. Hat er gehört, Mertens? Der Wagen.', 'merk bereit_'] }, { id: 'w3', wann: ['merk beides_', 'seit los .1'], tu: ['merk junge_mit', 'merk platten_mit', 'figurweg sani1', 'figurweg sani2', 'kraft du .93', 'sag otto Das ist zu schwer, Herr Wieland! Aber mich fragt ja keiner!', 'merk bereit_'] },
    { id: 'an', wann: ['merk bereit_'], tu: ['ziel Motor an und nach Westen weg, bevor es hell ist', 'tipp motor', 'punkt'] }, { id: 'an2', wann: ['seit an 7', 'nicht oben'], tu: ['bombt 610 190', 'sag otto Der erste war zu weit! Der nächste ist zu kurz! Und dann haben sie uns!'] }, { id: 'an3', wann: ['seit an 14', 'nicht oben'], tu: ['bombt 300 -30'] }, { id: 'an4', wann: ['seit an 20', 'nicht oben'], tu: ['bombt 470 70'] }, { id: 'an5', wann: ['seit an 26', 'nicht oben'], tu: ['bombt 390 40', 'trifft'], oft: 6 },
    { id: 'an6', wann: ['schnell 9', 'boden', 'nicht oben'], tu: ['sag du Vorn kommt der Graben. Schneller. Schneller.'] },
    { id: 'oben', wann: ['luft', 'hoch 6'], tu: ['merk oben', 'ziel Dreh nach Norden und bleib tief', 'tipp pumpe', 'punkt'] }, { id: 'oben2', wann: ['seit oben 3'], tu: ['sag du Der Tank hat einen Holzpfropfen. Pumpen, alle paar Sekunden. Sonst steht er.'] },
    { id: 'j1', wann: ['seit oben 10', 'merk junge_mit', 'luft'], tu: ['sag junge Da ist unser Graben. Der ist ja weiß. Von unten war er nie weiß.'] },
    { id: 'v1', wann: ['seit oben 19', 'luft'], tu: ['rein voisin', 'ziel Hinter dir! Ein Voisin. Er ist langsamer als du. Bleib tief und lauf ihm weg', 'sag du Ein Franzose. Mit einem Maschinengewehr, so groß wie eine Nähmaschine.', 'punkt'] }, { id: 'v2', wann: ['seit v1 14', 'merk junge_mit', 'luft'], tu: ['sag junge Der schießt ja auf uns! Darf der das?'] },
    { id: 'v3', wann: ['seit v1 24', 'fernab voisin 420'], tu: ['merk weg_'] }, { id: 'v4', wann: ['seit v1 48'], tu: ['merk weg_'] }, { id: 'v5', wann: ['merk weg_', 'luft'], tu: ['friede an', 'anderauto voisin flieht -1200 -2300 200', 'ziel ', 'sag du Er dreht ab. Er hat auch nur Benzin für einen Weg.'] },
    { id: 'heimw', wann: ['seit v5 4', 'luft'], tu: ['merk heim_', 'raus voisin', 'hell 1', 'sprung 2760 3200 110 272 Eine Viertelstunde später. Die Sonne geht auf', 'motor an', 'ziel Lande vor den Zelten von Vouziers', 'zeig platz Vouziers', 'punkt'] },
    { id: 'j2', wann: ['seit heimw 2', 'merk junge_mit'], tu: ['sag junge Ist das der Mond?'] }, { id: 'j3', wann: ['seit heimw 5.5', 'merk junge_mit'], tu: ['sag du Das ist die Sonne. Die sieht man hier oben früher.'] }, { id: 'j4', wann: ['seit heimw 10', 'merk junge_mit', 'luft'], tu: ['sag junge Dann hab ich sie heute als Erster gesehen. Vor allen in Köln.'] }, { id: 'l1', wann: ['seit heimw 12', 'luft'], tu: ['tipp landen'] },
    { id: 'nahplatz_', wann: ['merk heim_', 'nah platz 700'], tu: ['zeig weg'] }, { id: 'daheim', wann: ['steht', 'merk heim_', 'nah platz 620', 'nicht aus_'], tu: ['merk aus_', 'ziel ', 'zeig weg'] }, { id: 'heim3', wann: ['seit daheim 2.5'], tu: ['aus heim'] },
    { id: 'acker', wann: ['steht', 'merk oben', 'nicht aus_'], tu: ['tipp Pumpen, Motor wieder an, und weiter.'], oft: 20 },
    { id: 'bruch', wann: ['bruch', 'nicht aus_'], tu: ['merk aus_', 'ziel ', 'zeig weg'] }, { id: 'bruch2', wann: ['seit bruch 3.4', 'nicht oben'], tu: ['aus graben'] }, { id: 'bruch3', wann: ['seit bruch 3.4'], tu: ['aus bruch'] },
  ],
};

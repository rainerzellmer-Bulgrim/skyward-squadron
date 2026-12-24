/* ===== Einsatz „Die Nummer am Wrack“, 21. Juni 1917, bei Bullecourt =====
   Belegt: Im Juni 1917 lagen sich bei Bullecourt Deutsche und Engländer in zerschossenen Gräben gegenüber; seit dem 11. April standen dort die Wracks englischer Tanks (Australian War Memorial).
   Ein Luftsieg zählte bei den Deutschen nur, wenn das Flugzeug hinter den eigenen Linien lag oder jemand am Boden den Absturz bezeugte (Wikipedia „Aerial victory standards of World War I“). Die Nummern
   vom Seitenruder waren Beweis und Andenken. Nächtliche Streifen gingen ohne Gewehr, mit Keulen und Messern, weil Lärm sie verriet, und am liebsten brachten sie einen Gefangenen mit („Trench raiding“).
   Beide Seiten warfen einander Nachrichten über tote Flieger ab. Am 21. Juni ging die Sonne dort um 22.02 Uhr unter und um 5.38 Uhr auf (deutsche Sommerzeit), zwei Tage nach Neumond.
   Erfunden: Hannes, Rieck, Garland, Pryce, der Streit um den Abschuss, die Lage von Tank, Wrack und Posten und diese Nacht. 1.980 Punkte sind 110 Meter.
   Kräfte: vier Horchposten, die im Loch bleiben, Licht schießen und die Streife rufen, eine Streife (3) im Hohlweg, später ein Bergungstrupp (3), dazu das MG drüben im Graben.
   Hinaus geht es nach oben, zurück nach unten. Laut arbeiten darf man nur, wenn die eigene Batterie schießt. */
EINSAETZE.nummer = {
  id: 'nummer', name: 'Die Nummer am Wrack', ort: 'Bei Bullecourt', wann: '21. Juni 1917, kurz nach Mitternacht', mond: [.11, .44, 430], ohne: 4, fang: 'gefangen', wurf: { n: 'Dosen' }, laut: 'Batterie schießt: Dich hört keiner',
  karte: {
    w: 840, h: 1980, saat: 2106,
    trichter: [[300, 1560, 56, 20], [540, 1530, 60, 22], [130, 1470, 52, 18], [700, 1440, 54, 19], [410, 1400, 58, 22], [240, 1300, 54, 19], [470, 1236, 48, 17], [120, 1190, 50, 18], [740, 1270, 50, 18], [330, 1130, 46, 16], [180, 850, 54, 20], [330, 800, 50, 18], [560, 850, 54, 20], [700, 760, 56, 20], [250, 660, 46, 16], [580, 640, 52, 19], [330, 510, 46, 16], [500, 500, 48, 17], [720, 560, 46, 16], [130, 560, 48, 17]],
    streu: [[1120, 1600, 9, 22, 48], [420, 900, 7, 22, 46], [380, 1840, 60, 6, 15], [200, 330, 6, 20, 40]],
    frei: [[416, 1730, 90], [440, 650, 120], [612, 1160, 110], [250, 1660, 50], [676, 1660, 44], [604, 494, 50], [250, 468, 50], [98, 1262, 50], [416, 1580, 40]],
    graben: [{ p: [[-20, 1896], [200, 1874], [430, 1898], [640, 1872], [860, 1890]], b: 50, t: 36, wall: 9 }, { p: [[424, 1890], [446, 1812], [414, 1744], [418, 1716]], b: 42, t: 22, wall: 6 }, { p: [[-20, 1024], [170, 990], [400, 1020], [620, 976], [860, 996]], b: 66, t: 19, wall: 8 }, { p: [[-20, 196], [200, 214], [430, 190], [640, 216], [860, 200]], b: 50, t: 34, wall: 9 }],
    damm: [{ p: [[226, 490], [276, 492]], b: 12, h: 9 }, { p: [[574, 512], [624, 518]], b: 12, h: 9 }, { p: [[72, 1282], [120, 1288]], b: 12, h: 9 }],
    klotz: [[612, 1160, 146, 74, -.42, 40], [437, 647, 116, 17, .9, 11]], fest: [[470, 688, 11, 18]],
    draht: [{ p: [[-20, 1672], [180, 1652], [420, 1672], [640, 1654], [860, 1668]], b: 48, luecke: [[250, 26], [676, 22]] }, { p: [[-20, 330], [220, 342], [480, 322], [860, 336]], b: 50, luecke: [] }],
  },
  tank: { x: 612, y: 1160, a: -.42 }, wrack: { x: 440, y: 650, a: .9, typ: 'nieuport' },
  held: { x: 434, y: 1880, a: -1.57, tracht: 'feldmuetze' }, mit: { id: 'rieck', x: 470, y: 1892, a: 3.1, tracht: 'rieck' },
  winden: [[420, 990, 4000, 13, 8.5, 'batterie']],
  leucht: { takt: [15, 24], alarm: [4, 7], b: 1950, d: 90 }, mg: { x: 430, z: 40, oben: 1 },
  arbeit: [
    { id: 'heben', x: 433, y: 641, r: 46, dauer: 7, takt: 1.15, laut: 270, knopf: 'HERAUSHEBEN', b: 'heben', wenn: 'merk nummer_hilfe' },
    { id: 'nummer', x: 379, y: 591, r: 36, dauer: 6, takt: .85, laut: 240, knopf: 'SCHNEIDEN', b: 'messer', wenn: 'merk nummer_selbst' },
    { id: 'sehen', x: 464, y: 684, r: 40, dauer: 2.6, takt: .8, laut: 0, licht: 1, knopf: 'NACHSEHEN', b: 'lampe', wenn: 'seit wrack 0' },
  ],
  trupps: {
    tank: [{ waffe: 'enfield', x: 536, y: 1262, a: 2.2, fix: 1, bleibt: 1, schwenk: .85 }, { waffe: 'enfield', x: 98, y: 1262, a: 1.1, fix: 1, bleibt: 1, schwenk: .7 }],
    streife: [{ waffe: 'keule', tracht: 'streifer', x: 40, y: 1016, a: 0, rund: 1, pfad: [[770, 986, 5], [60, 1012, 5]] }, { waffe: 'keule', tracht: 'streifer', x: 66, y: 1010, a: 0, rund: 1, pfad: [[790, 986, 5], [80, 1012, 5]] }, { waffe: 'webley', x: 20, y: 1014, a: 0, rund: 1, pfad: [[740, 984, 5], [30, 1016, 5]] }],
    sappe: [{ waffe: 'enfield', x: 250, y: 468, a: 1.5, fix: 1, bleibt: 1, schwenk: .9 }, { waffe: 'enfield', x: 604, y: 494, a: 1.9, fix: 1, bleibt: 1, schwenk: .9 }],
    garland: [{ waffe: 'keule', fried: 1, tracht: 'garland', x: 457, y: 619, a: 2.4, fix: 1, schwenk: .15 }],
    bergung: [{ waffe: 'keule', tracht: 'streifer', x: 806, y: 420, pfad: [[560, 560, 1], [500, 640, 5], [560, 960, 3], [420, 1280, 3], [250, 1420, 6], [480, 1440, 4]] }, { waffe: 'webley', x: 820, y: 446, pfad: [[590, 590, 1], [480, 720, 5], [500, 980, 3], [380, 1330, 3], [300, 1460, 6], [530, 1420, 4]] }, { waffe: 'keule', tracht: 'streifer', x: 820, y: 396, pfad: [[540, 580, 1], [400, 700, 5], [440, 960, 3], [330, 1290, 3], [200, 1480, 6], [450, 1470, 4]] }],
  },
  dinge: [
    { art: 'verband', x: 120, y: 1470, t: 'Ein Verbandpäckchen.' },
    { art: 'kohle', x: 560, y: 1300, n: 4, t: 'Leere Konservendosen. Geworfen scheppern sie weit.' },
    { art: 'kohle', x: 330, y: 800, n: 4, t: 'Noch vier Dosen.' },
  ],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Hinaus zum Wrack, Rieck bleibt hinter dir', 'tipp gehen', 'rein tank', 'sag rieck Drei Regeln, Herr Flieger. Bei Licht: liegen bleiben.'] },
    { id: 'regel2', wann: ['seit los 4.6'], tu: ['sag rieck Bei Krach: laufen. Unsere Batterie schießt über uns weg, immer acht Sekunden lang.'] },
    { id: 'regel3', wann: ['seit draht 6'], tu: ['sag rieck Und wenn einer hustet, waren Sie es nicht.', 'tipp krach'] },
    { id: 'draht', wann: ['oben 1760', 'seit regel2 4'], tu: ['punkt', 'sag rieck Die Gasse ist links. An den Drähten hängen Dosen, die scheppern.'] },
    { id: 'dahinter', wann: ['oben 1600'], tu: ['punkt', 'tipp licht'] },
    { id: 'tank', wann: ['oben 1500', 'seit regel3 3'], tu: ['sag rieck Rechts steht der Tank, seit April. Darunter sitzt nachts einer von drüben, und links im Trichter noch einer.', 'tipp werfen', 'rein streife'] },
    { id: 'weg', wann: ['oben 1190'], tu: ['punkt', 'sag rieck Der Hohlweg. Da laufen drei auf und ab wie Nachtwächter. Mit Keulen. Die wollen einen lebend.', 'tipp streife'] },
    { id: 'drueben', wann: ['oben 930'], tu: ['punkt', 'rein sappe', 'rein garland', 'sag rieck Das Dunkle da vorn. Das ist er.'] },
    { id: 'wrack', wann: ['nah 440 650 92', 'ruhig'], tu: ['merk nummer_da', 'blatt wrack'] },
    { id: 'hilft', wann: ['merk nummer_hilfe'], tu: ['ziel Den Toten herausheben, wenn die Batterie schießt', 'tipp arbeit'] },
    { id: 'selbst', wann: ['merk nummer_selbst'], tu: ['ziel Die Nummer aus dem Seitenruder schneiden', 'tipp arbeit'] },
    { id: 'faengt', wann: ['merk nummer_fang'], tu: ['sag rieck Ich bringe ihn heim. Zurück finden Sie allein, Herr Flieger.', 'mitgeh 330 940', 'geh garland 350 930'] },
    { id: 'faengt2', wann: ['seit faengt 14'], tu: ['mit weg', 'fort garland'] },
    { id: 'loch', wann: ['getan sehen'], tu: ['blatt loch'] },
    { id: 'gabe', wann: ['getan heben'], tu: ['blatt gabe'] },
    { id: 'zieht', wann: ['seit gabe 0.2'], tu: ['last garland', 'geh garland 700 250'] },
    { id: 'zieht2', wann: ['seit zieht 26'], tu: ['fort garland'] },
    { id: 'hat', wann: ['getan nummer'], tu: ['merk nummer'] },
    { id: 'zurueck', wann: ['merk nummer'], tu: ['merk nummer_kehrt', 'punkt', 'ziel Zurück in den Graben, mit der Nummer', 'ende 1748 am Graben', 'geh streife 560 720'] },
    { id: 'ohne', wann: ['merk nummer_verzicht'], tu: ['merk nummer_kehrt', 'punkt', 'ziel Zurück in den Graben, ohne Nummer', 'ende 1748 am Graben', 'geh streife 560 720'] },
    { id: 'kommen', wann: ['merk nummer_kehrt'], tu: ['sag rieck Die drei kommen den Hang herauf. Runter, in den Trichter!', 'tipp kommen'] },
    { id: 'bergung', wann: ['seit kommen 12'], tu: ['rein bergung', 'sag rieck Und da hinten kommen noch welche. Mit einer Trage.'] },
    { id: 'still', wann: ['merk nummer_kehrt', 'unten 1100'], tu: ['winde 0 aus', 'sag rieck Das war die letzte Lage. Jetzt hört man uns.', 'tipp hell'] },
    { id: 'still2', wann: ['merk nummer_kehrt', 'unten 1100', 'merk nummer_fang'], tu: ['tipp hell'] },
    { id: 'fern', wann: ['merk nummer_kehrt', 'unten 1330'], tu: ['punkt', 'sag rieck Es wird hell. In einer Stunde schießen sie hier auf jede Lerche.'] },
    { id: 'heim', wann: ['unten 1748', 'merk nummer'], tu: ['aus heim'] },
    { id: 'heim2', wann: ['unten 1748', 'merk nummer_verzicht'], tu: ['aus leer'] },
    { id: 'umkehr', oft: 15, wann: ['unten 1748', 'seit wrack 0', 'nicht nummer', 'nicht nummer_verzicht'], tu: ['blatt umkehr'] },
    { id: 'gibtauf', wann: ['merk nummer_auf'], tu: ['aus leer'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen läufst du, und das hört man.', 'W A S D: gehen. Mit Umschalt läufst du, und das hört man.'],
    krach: ['Oben steht, wann die Batterie schießt. Dann hört man weder Schritte noch das Messer.', 'Oben steht, wann die Batterie schießt. Dann hört man weder Schritte noch das Messer.'],
    licht: ['Leuchtkugel: hinlegen und nicht bewegen. Wer steht, auf den schießt das MG drüben.', 'Leuchtkugel: hinlegen (Leertaste) und nicht bewegen. Wer steht, auf den schießt das MG drüben.'],
    werfen: ['Rechter Daumen: zielen, Loslassen wirft eine leere Dose. Wer sie hört, sieht dort nach. In die Mitte zurück: doch nicht.', 'Maustaste halten: zielen. Loslassen wirft eine leere Dose. Wer sie hört, sieht dort nach. Rechte Taste: doch nicht.'],
    streife: ['Im Trichter warten, bis die drei vorbei sind. Dann hinüber.', 'Im Trichter warten, bis die drei vorbei sind. Dann hinüber.'],
    arbeit: ['Am Ring steht unten ein Knopf. Er macht Lärm: Fang erst an, wenn die Batterie schießt. Bei Licht hör auf und leg dich hin.', 'Am Ring: E. Das macht Lärm: Fang erst an, wenn die Batterie schießt. Bei Licht hör auf und leg dich hin.'],
    kommen: ['Die Streife kommt zum Wrack. Lass sie vorbei, oder wirf eine Dose weit weg.', 'Die Streife kommt zum Wrack. Lass sie vorbei, oder wirf eine Dose weit weg.'],
    hell: ['Die Batterie schweigt, und es dämmert. Geh langsam und bleib in den Trichtern.', 'Die Batterie schweigt, und es dämmert. Geh langsam und bleib in den Trichtern.'],
  },
  ausgaenge: ['heim', 'leer', 'gefangen'], tafel: { gefangen: ['Gefangen', '„Got one“, sagt jemand. Es klingt zufrieden.'] }, ende: { y: 660, t: 'am Wrack' },
  bericht(S, w, aus) { if (aus === 'heim') w.nummer = 1; else delete w.nummer; if (aus !== 'gefangen' && !S.alarme) w.nummer_ungesehen = 1; if (aus === 'gefangen') delete w.nummer_verzicht; },
  rufen: { horch: ['What was that?', 'Hear that, Bill?', 'Quiet!'], alarm: ['There! Jerry!', 'Light! Give us a light!', 'Take him alive!'], verloren: ['Lost him.', 'Rats. Always rats.', 'Where’d he go?'] },
  rufe: { alarm: ['rieck: Weg! In den nächsten Trichter!', 'rieck: Laufen, Herr Flieger!'], entkommen: ['rieck: Die suchen jetzt woanders. Weiter.'], mg: ['rieck: Flach! Das ist das MG!'], wund: ['rieck: Hat er Sie? Beißen Sie auf den Ärmel.', 'rieck: Runter mit Ihnen!'] },
  szenen: {
    wrack: `
@ front nacht | bruch 34 90 s84 | garland 70 nah traurig | du 22 nah feldgrau feld
> Neben dem Wrack kniet schon einer. Er hat keinen Helm und kein Gewehr. Er redet leise mit einem, der nicht antwortet.
> Als er euch sieht, hebt er die Hände, aber nur halb.
garland (angst): I’m not armed. I’m a pilot. I’ve come for Davy, that’s all.
> Im Sitz liegt der Mann, den du gestern Abend abgeschossen hast. Jemand hat ihm eine Lederjacke über das Gesicht gelegt.
@ front nacht flach | rieck 26 nah | garland 74 nah traurig
rieck: Den nehmen wir mit. Für einen Gefangenen gibt es drei Tage Urlaub.
?? Der Engländer ist Flieger wie du. Er ist allein herausgekommen, um seinen toten Freund zu holen. Was tust du?
? Ihm helfen, den Toten aus dem Sitz zu heben. {nummer_hilfe} -> hilft
? „Er holt seinen Freund, ich hole meine Nummer.“ {nummer_lassen, nummer_selbst} -> laesst
? Ihn gefangen nehmen. {nummer_fang, nummer_selbst} -> faengt
:hilft
> Du steckst das Messer weg und legst die Hand unter die Schulter des Toten. Der Engländer sieht dich an, als hätte er mit allem gerechnet, nur damit nicht.
garland: He’s stuck. The frame’s bent. It’ll make a row.
rieck (muede): Das wird krachen. Warten Sie auf unsere Batterie, Herrgott.
-> ende
:laesst
> Du zeigst auf das Seitenruder und auf dein Messer. Er nickt. Dann beugt er sich wieder über den Sitz und zieht, und nichts bewegt sich.
rieck: Drei Tage Urlaub. Ich sage es nur.
-> ende
:faengt
> Er sagt nichts. Er zieht nur die Lederjacke über dem Gesicht noch einmal gerade, dann steht er auf.
garland (muede): His name’s Pryce. Someone ought to write it down.`,
    gabe: `
@ front nacht | garland 64 nah muede | bruch 20 88 s70 | du 32 nah feldgrau feld
> Zu dritt legt ihr ihn auf eine Zeltbahn. Er ist leichter, als du gedacht hast. Der Engländer geht zum Leitwerk, und mit vier Schnitten holt er die Nummer aus dem Tuch. Er hält sie dir hin.
garland: You’ll want this. They always want this, don’t they?
> Er weiß es also. Er weiß, wer du bist.
garland: He was twenty. David Pryce. Who shall I say it was?
held: Wieland.
?? Er hält dir das Stück Leinwand hin. Ohne die Nummer zählt der Abschuss nicht für dich. Was tust du?
? Die Nummer nehmen. {nummer} -> nimm
? Den Kopf schütteln. Er soll sie mitnehmen. {nummer_verzicht} -> lass
:nimm
> Du rollst sie zusammen und steckst sie unter die Jacke. Sie riecht nach Lack und Rizinusöl.
-> ende
:lass
> Er versteht erst nicht. Dann legt er sie auf die Zeltbahn und knöpft die Lederjacke darüber zu.
rieck (zorn): Dafür kriechen wir hier herum?`,
    loch: `
@ front nacht flach | bruch 50 92 s120 | du 24 nah feldgrau feld +lampe
> Du hältst die Hand um Riecks Taschenlampe. Du hast von hinten geschossen, deine Treffer müssten im Holz hinter dem Sitz stecken. Dort ist nichts.
> Vorn unter dem Motor ist ein Loch, so groß wie ein Teller, von unten nach oben gerissen. Im Blech stecken Splitter. Das war kein Maschinengewehr. Das war eine Granate der Flak.
{dann nummer_splitter}
{wenn nummer_fang}> Außer dir hat es niemand gesehen.
{wenn !nummer_fang}rieck: Was gefunden?
{wenn !nummer_fang}held: Nein.`,
    umkehr: `
@ graben nacht | soldat 70 nah helm | du 26 nah feldgrau feld muede
soldat: Und? Haben Sie Ihre Nummer?
?? Du hast sie nicht. Das Wrack liegt sechzig Meter hinter dir, und es wird langsam hell. Was tust du?
? Noch einmal hinaus. {nummer_weiter}
? In den Graben steigen. Dann eben ohne. {nummer_auf}`,
  },
};

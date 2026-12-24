/* ===== FLIEGEN: Aufklärer über Flandern, Winter 1914 bis April 1915 =====
   Schreibweise oben in 03-regie.js und 04-kampf.js. Zu zweit im Albatros B.II: Der Beobachter sitzt vorn und zählt, Hannes sitzt hinter ihm und fliegt. Ein Gewehr ist nicht eingebaut, höchstens ein Karabiner liegt im Rumpf.
   Beobachter ist Egon; kennt ihn der Spieler noch nicht, heißt er im Flug nur „Beobachter“ */
const FL_FRONT = { p: F_YPERN, s: 1 }, MOORSLEDE = [5640, 1760], EGON = L => L.kennt('egon') ? {} : { namen: { egon: 'BEOBACHTER' } }, ZU_ZWEIT = [{}, { hut: '#5b5d4d' }];
/* Heim: Schnitt vor den eigenen Platz, landen. nach: Merker, ab dem es heimgeht */
const HEIM = (nach, t, x = 6420, y = 1790, h = 75, wo = 'Moorslede') => [
  { id: 'heimw', wann: ['merk ' + nach, 'luft', 'nicht aus_kaputt', 'nicht heim_', 'nicht aus_'], tu: ['merk warte_'] }, { id: 'heims', wann: ['seit heimw 3.5', 'luft', 'nicht aus_kaputt'], tu: ['merk heim_', 'sicher an', 'friede an', `sprung ${x} ${y} ${h} 268 ${t}`, 'motor an', 'ziel Lande auf eurem Platz', 'zeig platz ' + wo, 'tipp landen', 'punkt'] },
  { id: 'nahplatz_', wann: ['merk heim_', 'nah platz 700'], tu: ['zeig weg'] }, { id: 'daheim', wann: ['steht', 'merk heim_', 'nah platz 620', 'nicht aus_'], tu: ['merk aus_', 'ziel ', 'zeig weg'] },
];

/* 1. Winken. Im ersten Kriegswinter waren die meisten Flugzeuge unbewaffnet. Dass Flieger beider Seiten einander grüßten, erzählen viele Erinnerungen, und ebenso, dass es im Frühjahr 1915 aufhörte. Londoner Omnibusse fuhren seit Oktober 1914 Truppen nach Ypern */
FLUEGE.winken = {
  id: 'winken', name: 'Winken', ort: 'Feldflugplatz Moorslede', wann: 'Ende Februar 1915', karte: 'flandern', zeit: 'winter', sonne: [-.5, -.75, .5], wind: { w: 2.5, a: 84, boe: .2 }, masch: 'albb2', schuetze: { w: 'karabiner', wer: 'egon' }, start: { x: 5930, y: 1770, k: 270 }, leute: ZU_ZWEIT, front: FL_FRONT,
  flak: [{ x: 250, y: 700, r: 1300, n: .22, g: .3 }, { x: -700, y: -500, r: 1400, n: .24, g: .3 }, { x: -1900, y: 500, r: 1100, n: .2, g: .3 }], hart: .35, zugleich: 1, fuer: EGON,
  orte: { platz: MOORSLEDE, batterie: [1100, 700], bahnhof: [-420, 130], strasse: [-1500, 90] }, hochs: { batterie: 4, bahnhof: 6, strasse: 4 },
  beob: { batterie: { r: 420, h: [150, 480], s: 5, t: 'zählt Geschütze' }, bahnhof: { r: 430, h: [150, 480], s: 5, t: 'zählt Wagen', wenn: 'b1_' }, strasse: { r: 430, h: [150, 480], s: 5, t: 'zählt Kolonnen', wenn: 'b2_' } },
  kolonne: { p: [-4300, 300, -2300, 150, -300, 50, 0, 0], v: 2.4, von: 2650, teile: () => ['wagen', 'wagen', 'zug', 'zug', 'wagen', 'geschuetz', 'geschuetz', 'zug', 'reiter', 'wagen', 'wagen', 'wagen', 'zug', 'zug', 'wagen', 'wagen'] },
  andere: { brite: { m: 'be2c', bei: [180, 120, 14], seite: 'e', schuetze: 'karabiner', kann: .1, haelt: 'nie_', heim: [-4300, -2600], auto: 'folgt du 18 38 4', spaeter: 1, leute: [{}, {}] }, zweiter: { m: 'be2c', bei: [-200, 130, 30], seite: 'e', schuetze: 'lewis', kann: .25, haelt: 'nie_', heim: [-4300, -2600], auto: 'folgt du -18 40 6', spaeter: 1, leute: [{}, {}] } },
  szenen: { gruss: `
@ luft | brite 64 34 s150 g-10 | [egon.kennt ? egon | offizier] l nah leder haube zeigt | du r nah leder haube
> Er fliegt neben euch her, vierzig Meter entfernt, als hättet ihr denselben Weg. Sein Beobachter hebt den Arm und winkt.
[egon.kennt ? egon | offizier]: Er grüßt. Und ich habe den Karabiner auf den Knien. Was machen wir?
?? Sollt ihr winken oder schießen?
? Zurückwinken. {gewinkt}
? „Schießen Sie.“ {karabiner}
? Geradeaus weiterfliegen, als wäre er nicht da. {stur}
` },
  tafel: { bruch: ['Bruch', 'Die Zahlen sind noch lesbar. Man holt den Block aus dem Rumpf, bevor man euch holt.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['sicher an', 'friede an', 'ziel Heb ab und steig auf vierzig Meter', 'sag egon Heute zählen wir, Wieland. Geschütze, Eisenbahnwagen, Pferde. Der Krieg ist eine Rechenaufgabe.', 'tipp motor'] }, { id: 'oben', wann: ['luft', 'hoch 6'], tu: ['merk oben'] },
    { id: 'raus', wann: ['hoch 38', 'luft', 'nicht drin_'], tu: ['merk drin_', 'sprung 1950 1240 330 238 Eine halbe Stunde später, über dem Bogen von Ypern', 'motor an', 'ziel Flieg ruhig über die Batterie, damit er zählen kann', 'zeig batterie Batterie', 'punkt'] },
    { id: 'raus2', wann: ['seit raus 1.5'], tu: ['sag egon Gerade halten. Wenn Sie wackeln, zähle ich alles doppelt.', 'tipp Flieg gerade und ruhig über das Ziel. Der Ring oben zeigt, wie weit er mit dem Zählen ist.'] },
    { id: 'b1', wann: ['gesehen batterie'], tu: ['merk b1_', 'sag egon Vier Rohre im Obstgarten, mit Zweigen darauf. Als ob Zweige Räder hätten.', 'ziel Weiter zum Bahnhof von Ypern', 'zeig bahnhof Bahnhof', 'punkt'] },
    { id: 'b2', wann: ['gesehen bahnhof'], tu: ['merk b2_', 'sag egon Vierunddreißig Wagen. Heu, Heu, Kohle, Heu. Und zwei mit einem roten Kreuz.', 'ziel Jetzt die Straße nach Poperinge', 'zeig strasse Straße', 'punkt'] },
    { id: 'b3', wann: ['gesehen strasse'], tu: ['merk b3_', 'zeig weg', 'ziel ', 'sag egon Lastwagen. Und Omnibusse! Londoner Omnibusse, mit zwei Stockwerken. Die fahren mit dem Bus in den Krieg.', 'rein brite', 'anderauto brite folgt du 18 38 4'] },
    { id: 'er', wann: ['seit b3 5'], tu: ['ziel Neben euch ist noch einer', 'sag du Rechts. Da ist einer.', 'punkt'] }, { id: 'er2', wann: ['seit er 3', 'abstand brite 60', 'luft'], tu: ['blatt gruss'] }, { id: 'er3', wann: ['seit er 38', 'nicht gegruesst_', 'luft'], tu: ['blatt gruss'] }, { id: 'gegr', wann: ['seit er2 .1'], tu: ['merk gegruesst_'] }, { id: 'gegr2', wann: ['seit er3 .1'], tu: ['merk gegruesst_'] },
    { id: 'wink', wann: ['merk gegruesst_', 'merk gewinkt'], tu: ['arme brite', 'ziel ', 'sag egon Er wackelt mit den Flächen. Höflicher Mensch.', 'merk vorbei_'] }, { id: 'stur1', wann: ['merk gegruesst_', 'merk stur'], tu: ['ziel ', 'sag egon Jetzt hebt er die Schultern. Er hält uns für Preußen.', 'merk vorbei_'] },
    { id: 'schiess', wann: ['merk gegruesst_', 'merk karabiner'], tu: ['sicher aus', 'friede aus', 'anderauto brite flieht -4300 -1500 320', 'ziel Halt ihn seitlich, nach vorn kann er nicht schießen', 'sag egon Seitlich halten! Nach vorn treffe ich nur unseren Propeller.'] }, { id: 'schiess2', wann: ['seit schiess 13'], tu: ['merk vorbei_', 'sicher an', 'friede an', 'ziel ', 'sag egon Er dreht ab. Ich habe ihn erschreckt, mehr nicht. Er sah sehr erstaunt aus.'] },
    { id: 'fort', wann: ['merk vorbei_'], tu: ['anderauto brite weg -4300 1700 420'] }, { id: 'zwei', wann: ['seit fort 6', 'luft'], tu: ['raus brite', 'friede an', 'rein zweiter', 'ziel Heimwärts, nach Osten', 'zeig platz Moorslede', 'sag egon Noch einer. Heute ist ja Betrieb.', 'punkt'] },
    { id: 'arm', wann: ['seit zwei 3', 'abstand zweiter 70', 'luft'], tu: ['merk arm_', 'arme zweiter', 'sag egon Der hebt auch den Arm.'] }, { id: 'arm2', wann: ['seit zwei 34', 'nicht arm_'], tu: ['merk arm_', 'sag egon Der hebt auch den Arm.'] },
    { id: 'kein', wann: ['seit arm 2.2'], tu: ['merk kein_'] }, { id: 'kein2', wann: ['seit arm2 2.2'], tu: ['merk kein_'] }, { id: 'feuer', wann: ['merk kein_'], tu: ['friede aus', 'sicher aus', 'sag du Das ist kein Arm!', 'ziel Häng ihn ab! Kurven, drücken, nach Osten!', 'tipp Wer geradeaus fliegt, wird getroffen. Leg dich in die Kurve und drück die Nase nach unten.'] },
    { id: 'weg1', wann: ['seit feuer 8', 'fernab zweiter 330'], tu: ['merk los_'] }, { id: 'weg2', wann: ['seit feuer 26'], tu: ['merk los_'] }, { id: 'weg3', wann: ['merk los_', 'merk kein_'], tu: ['friede an', 'sicher an', 'anderauto zweiter weg -4300 -2600 400', 'ziel ', 'zeig weg', 'sag egon Er lässt uns. Ein Maschinengewehr, Wieland. Er hatte ein Maschinengewehr an einem Stock.'] },
    { id: 'zaehlt', wann: ['merk b3_', 'nicht gezaehlt'], tu: ['merk gezaehlt'] }, { id: 'zutief', wann: ['seit raus 330', 'nicht b3_', 'luft'], tu: ['merk los_', 'sag egon Es wird dunkel und die Granaten werden besser. Heim.'] },
    ...HEIM('los_', 'Eine halbe Stunde später, vor Moorslede'), { id: 'da2', wann: ['seit daheim 2.5'], tu: ['aus heim'] }, ...NOTENDE('not'),
  ],
};

/* Zwischen den Gräben: Gruppen zu dritt und viert, die einander ansehen. Größer als im Leben, sonst sähe man sie auf einem Handy nicht */
const NIEMAND = Object.fromEntries([[-372, -3010, 4], [-352, -3034, 3], [-390, -3036, 4], [-330, -3004, 3], [-404, -3004, 3], [-362, -3064, 4], [-318, -3040, 2], [-420, -3060, 3]].flatMap(([x, y, n], g) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + g; return ['n' + g + i, { x: x + Math.sin(a) * 3.4, y: y + Math.cos(a) * 3.4, k: a * 57.3 + 180, art: (i + g) % 2 ? 'tommy_' : 'feld_' }]; })));

/* 2. Das Paket. 24. Dezember 1914: Frost nach Wochen Regen. Zwischen Ypern und Armentières kamen Soldaten aus den Gräben und trafen sich dazwischen. Flieger warfen über den Plätzen der anderen Nachrichten über Gefangene ab, und an diesen Tagen auch Weihnachtspakete */
FLUEGE.paket = {
  id: 'paket', name: 'Das Paket', ort: 'Feldflugplatz Moorslede', wann: '24. Dezember 1914, nach Mittag', karte: 'flandern', zeit: 'winter', sonne: [-.62, -.7, .3], wind: { w: 1.5, a: 80, boe: .1 }, masch: 'albb2', start: { x: 5930, y: 1770, k: 270 }, leute: ZU_ZWEIT, front: FL_FRONT, saecke: 1, sackart: 'PAKET', kreis: [-3130, -3590, 75], fuer: EGON, farben: { trichter: '#b7ab93', schlamm: '#cbbfa8', gras: '#b9b7a0', wiese: '#b4b39c', stoppel: '#cbc4ae', saat: '#aab096', acker: '#978a7a', himmel: '#a9b2b6', dunst: '#eadfcb', licht: '#ffe6c2' },
  kalk: [['kreuz', -3130, -3590, 20]],
  orte: { platz: MOORSLEDE, feld: [-3130, -3590], graben: [-368, -3024] }, hochs: { feld: 3, graben: 3 }, figuren: { ...NIEMAND, tom: { x: -3250, y: -3352, k: 190, art: 'tommy' }, tom2: { x: -3244, y: -3349, k: 200, art: 'tommy' }, tom3: { x: -3160, y: -3340, k: 170, art: 'tommy' }, tom4: { x: -3080, y: -3350, k: 200, art: 'tommy' }, tom5: { x: -3330, y: -3345, k: 160, art: 'tommy' } },
  andere: { be: { m: 'be2c', x: -2750, y: -3450, h: 60, k: 60, seite: 'e', haelt: 'nie_', heim: [-3400, -3500], auto: 'folgt du 19 40 7', spaeter: 1, leute: [{}, {}] } },
  tafel: { bruch: ['Bruch', 'Am Heiligen Abend kommt niemand gern noch einmal mit dem Wagen heraus. Sie kommen trotzdem.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['friede an', 'sicher an', 'ziel Heb ab und steig auf vierzig Meter', 'sag egon Socken, Tabak, ein Bild von seiner Frau. Und ein Stollen. Der Stollen wiegt so viel wie eine Bombe.', 'tipp motor'] }, { id: 'oben', wann: ['luft', 'hoch 6'], tu: ['merk oben'] },
    { id: 'raus', wann: ['hoch 38', 'luft', 'nicht drin_'], tu: ['merk drin_', 'sprung 420 -2950 110 264 Eine halbe Stunde später, südlich von Ypern', 'motor an', 'ziel Hinüber, nach Bailleul', 'punkt'] },
    { id: 'still', wann: ['seit raus 1.2'], tu: ['sag egon Sehen Sie das? Kein Mündungsfeuer. Seit Mittag nicht.'] }, { id: 'leute', wann: ['nah graben 600'], tu: ['zeig graben Zwischen den Gräben', 'ziel Geh tiefer, auf vierzig Meter, und sieh hin', 'sag du Da stehen Leute. Draußen. Zwischen den Gräben.'] }, { id: 'leute2', wann: ['seit leute 7'], tu: ['sag egon Aufrecht. Einer gibt einem Feuer. Die einen sind unsere.', 'zeig weg'] },
    { id: 'weiter', wann: ['seit leute 14', 'fern graben 60'], tu: ['merk wtr_', 'ziel Dort liegt ihr Flugplatz. Geh hinunter auf sechzig Meter.', 'zeig feld Ihr Flugplatz', 'sag egon Hennig heißt er. Er schnarcht. Das schreiben Sie nicht dazu.', 'punkt'] }, { id: 'weiterb', wann: ['seit raus 34', 'nicht wtr_', 'luft'], tu: ['merk wtr_', 'zeig feld Ihr Flugplatz', 'ziel Dort liegt ihr Flugplatz. Geh hinunter auf sechzig Meter.'] },
    { id: 'an', wann: ['nah feld 1100', 'nicht geworfen_'], tu: ['ziel Wirf das Paket auf das weiße Kreuz', 'sag egon Sie sehen uns. Sie kommen heraus. Keiner hat ein Gewehr.', 'tipp Das Paket fällt nicht senkrecht, es fliegt ein Stück mit. Früher loslassen, als man denkt.', 'punkt'] },
    { id: 'wurf', wann: ['zahl wuerfe 1'], tu: ['merk geworfen_', 'zeig weg', 'ziel ', 'geh tom -3130 -3586 5', 'geh tom2 -3134 -3584 4.6', 'geh tom3 -3126 -3583 5.2', 'geh tom4 -3123 -3588 5', 'geh tom5 -3139 -3587 4.4'] },
    { id: 'gut', wann: ['seit wurf 2', 'zahl treffer 1'], tu: ['merk paket_da', 'sag egon Mitten auf das Kreuz! Sie laufen. Einer nimmt die Mütze ab.'] }, { id: 'weit', wann: ['seit wurf 2', 'weniger treffer 1'], tu: ['sag egon In die Hecke. Sie suchen schon. Einer lacht, glaube ich.'] },
    { id: 'steigt', wann: ['seit wurf 9', 'luft'], tu: ['rein be', 'sag egon Da steigt einer auf. Wieland, da steigt einer auf.', 'ziel Heimwärts, nach Osten', 'zeig platz Moorslede', 'punkt'] }, { id: 'neben', wann: ['seit steigt 3', 'abstand be 95'], tu: ['merk neben_', 'arme be', 'sag egon Er schießt nicht. Er begleitet uns hinaus.'] }, { id: 'neben2', wann: ['seit neben 7'], tu: ['sag du Er wackelt. Ich glaube, das heißt: gute Nacht.', 'merk los_'] }, { id: 'neben3', wann: ['seit steigt 32'], tu: ['merk los_'] },
    { id: 'vergessen', wann: ['seit raus 260', 'nicht geworfen_', 'luft'], tu: ['merk los_', 'sag egon Es wird dunkel. Wir versuchen es morgen.'] },
    ...HEIM('los_', 'Vor Moorslede. In der Scheune brennt schon Licht.'), { id: 'da2', wann: ['seit daheim 2.5', 'merk paket_da'], tu: ['aus da'] }, { id: 'da3', wann: ['seit daheim 2.6', 'merk geworfen_'], tu: ['aus weit'] }, { id: 'da4', wann: ['seit daheim 2.7'], tu: ['aus nicht'] }, ...NOTENDE('not'),
  ],
};

/* 3. Die gelbe Wolke. 22. April 1915, gegen 17 Uhr: 5.730 Flaschen Chlor auf sechs Kilometern zwischen Steenstraat und Poelkapelle, leichter Nordostwind. Auf der anderen Seite lagen algerische und französische Regimenter. Die Lücke war sechs Kilometer breit; die eigenen Reserven fehlten, und die eigenen Leute scheuten das Gas */
FLUEGE.wolke = {
  id: 'wolke', name: 'Die Wolke', ort: 'Feldflugplatz Moorslede', wann: '22. April 1915, halb fünf Uhr nachmittags', karte: 'flandern', zeit: 'fruehling', sonne: [-.85, -.25, .42], wind: { w: 1.6, a: 218, boe: .06 }, masch: 'albb2', start: { x: 5930, y: 1770, k: 270 }, leute: ZU_ZWEIT, front: FL_FRONT, gas: { p: [-560, 2700, 300, 2990, 1050, 3230, 1900, 2980, 2460, 2330], a: 218, v: 20, bis: 2100 }, fuer: EGON,
  kolonne: { p: [2400, 3400, 1500, 2050, 1300, 1800, 100, 300, 0, 0, -300, 50, -2300, 150], v: 3.4, von: 700, teile: () => Array.from({ length: 44 }, (_, i) => ['lauf', 'lauf', 'wagen', 'lauf', 'luecke', 'lauf', 'lauf', 'reiter', 'lauf', 'luecke', 'lauf'][i % 11]) },
  orte: { platz: MOORSLEDE, graben: [1050, 3080], langemarck: [1400, 2600], strasse: [850, 1237] }, hochs: { graben: 3, langemarck: 5, strasse: 3 }, beob: { graben: { r: 480, h: [35, 330], s: 5, t: 'ansehen', wenn: 'gas_' }, langemarck: { r: 430, h: [35, 300], s: 5, t: 'ansehen', wenn: 'g1_' }, strasse: { r: 480, h: [35, 300], s: 6, t: 'ansehen', wenn: 'g2_' } },
  tafel: { bruch: ['Bruch', 'Ihr sitzt neben der Maschine und wartet auf den Wind. Er bleibt, wie er ist.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['ziel Heb ab und steig auf vierzig Meter', 'sag egon Befehl: um fünf über Langemarck sein und beobachten. Was, steht nicht dabei. Ich habe gefragt.', 'tipp motor'] }, { id: 'oben', wann: ['luft', 'hoch 6'], tu: ['merk oben'] },
    { id: 'raus', wann: ['hoch 38', 'luft', 'nicht drin_'], tu: ['merk drin_', 'sprung 2700 3850 250 238 Kurz vor fünf, nördlich von Ypern', 'motor an', 'ziel Kreise über den Gräben und warte', 'punkt'] },
    { id: 'zeichen', wann: ['seit raus 5'], tu: ['signal graben rot', 'signal langemarck rot', 'sag egon Drei rote Leuchtkugeln. Das gilt nicht uns.'] }, { id: 'gas1', wann: ['seit zeichen 2.5'], tu: ['merk gas_', 'gas an', 'sag du Staub?'] }, { id: 'gas2', wann: ['seit gas1 4'], tu: ['ziel Flieg näher heran und sieh nach, was da aus den Gräben kommt', 'zeig graben Die eigenen Gräben', 'sag egon Kein Staub. Es ist gelb. Und es kommt von uns.', 'punkt'] },
    { id: 'g1', wann: ['gesehen graben'], tu: ['merk g1_', 'ziel Flieg der Wolke nach, über Langemarck', 'zeig langemarck Langemarck', 'sag egon Es läuft über den Boden wie Wasser. In jeden Graben hinein.', 'punkt'] },
    { id: 'g1b', wann: ['seit g1 8'], tu: ['sag du Kein Schuss. Sie schießen nicht mehr.'] },
    { id: 'g2', wann: ['gesehen langemarck'], tu: ['merk g2_', 'ziel Die Straße nach Ypern', 'zeig strasse Straße', 'sag egon Da laufen welche. Ohne Gewehre. Einer läuft in die falsche Richtung.', 'punkt'] },
    { id: 'g3', wann: ['gesehen strasse'], tu: ['merk g3_', 'zeig weg', 'ziel ', 'sag egon Alles läuft nach Ypern. Dahinter ist nichts mehr. Sechs Kilometer, und kein Mann.'] }, { id: 'g3b', wann: ['seit g3 7'], tu: ['sag du Und unsere?'] }, { id: 'g3c', wann: ['seit g3 10'], tu: ['sag egon Unsere gehen ein Stück vor und graben sich ein. Sie haben Angst davor. Sie haben gesehen, was wir sehen.'] }, { id: 'g3d', wann: ['seit g3 18'], tu: ['merk los_', 'sag egon Heim, Wieland. Ich schreibe unterwegs. Nein. Ich schreibe unten.'] },
    { id: 'drin', wann: ['imgas'], tu: ['sag egon Hoch! Wieland, hoch!', 'tipp Zieh! Das Zeug bleibt unten.'], oft: 9 }, { id: 'drin2', wann: ['zahl gas 1.4'], tu: ['merk gas_lunge', 'sag du Es brennt. Es brennt in den Augen und im Hals.'] }, { id: 'drin3', wann: ['zahl gas 7'], tu: ['motor spuckt 6', 'sag egon Wieland!'] },
    { id: 'lange', wann: ['seit gas1 200', 'nicht g3_', 'luft'], tu: ['merk los_', 'zeig weg', 'sag egon Genug. Ich will das nicht länger ansehen.'] },
    ...HEIM('los_', 'Vor Moorslede. Keiner von euch hat etwas gesagt.'), { id: 'da2', wann: ['seit daheim 2.5'], tu: ['aus heim'] }, ...NOTENDE('not'),
  ],
};

/* 4. Der Mann, der nach vorn schießt. Roland Garros hatte an seiner Morane den Propeller mit Stahlkeilen gepanzert und schoss einfach hindurch: drei Luftsiege, am 1., 15. und 18. April 1915. Am Abend des 18. April blieb bei Kortrijk sein Motor stehen, er landete bei Ingelmunster hinter den deutschen Linien und versuchte, die Maschine zu verbrennen */
FLUEGE.garros = {
  id: 'garros', name: 'Der nach vorn schießt', ort: 'Über Menin', wann: '18. April 1915, gegen Abend', karte: 'flandern', zeit: 'fruehling', sonne: [-.8, .1, .34], wind: { w: 2.2, a: 96, boe: .15 }, masch: 'albb2', schuetze: { w: 'karabiner', wer: 'egon' }, start: { x: 6300, y: -900, k: 285, h: 430 }, leute: ZU_ZWEIT, front: FL_FRONT, hart: .3, fuer: EGON,
  orte: { platz: MOORSLEDE, bahnhof: [10660, -1180], ingel: [9750, 2700] }, hochs: { garros: 6, bahnhof: 8 }, dazu: ['zug 10560 -1230 60', 'zug 10640 -1160 58'], figuren: { mann1: { x: 9900, y: 2960, k: 200, art: 'feldgrau', spaeter: 1 }, mann2: { x: 9905, y: 2968, k: 200, art: 'feldgrau', spaeter: 1 } },
  andere: { morane: { m: 'morane', x: 5650, y: 560, h: 480, k: 150, seite: 'e', mg: 'hotch', schuss: 200, kann: .8, haelt: 'nie_', heim: [9750, 2500], auto: 'jagt du .8', leute: [{}] }, garros: { m: 'morane', x: 9650, y: -560, h: 250, k: 110, seite: 'e', haelt: 'nie_', heim: [9900, 1500], auto: 'weg 10640 -1180 170 11000 -500 200 10600 900 200', spaeter: 1, leute: [{}] } },
  szenen: { nach: `
@ luft abend | eindecker 74 30 s110 g-20 | [egon.kennt ? egon | offizier] l nah leder haube zeigt | du r nah leder haube
> Er fliegt nicht heim. Er fliegt nach Osten, tiefer hinter eure Linien, auf Kortrijk zu.
[egon.kennt ? egon | offizier]: Wieland. Ein Eindecker, der durch seinen Propeller schießt. Wenn wir jetzt heimfliegen, glaubt uns das kein Mensch.
?? Wohin fliegt ihr?
? Ihm nach. {nachflug}
? Heim. Du hast genug Löcher in den Flächen. {heimflug}
` },
  tafel: { bruch: ['Bruch', 'Egon klettert heraus und sieht sich die Löcher an. Sie sind alle von vorn.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .3'], tu: ['merk oben', 'motor an', 'sicher an', 'ziel Heimweg nach Moorslede', 'zeig platz Moorslede'] }, { id: 'kommt', wann: ['zeit 3'], tu: ['ziel Von vorn kommt ein Eindecker', 'zeig weg', 'sag egon Da kommt einer. Eindecker, einer allein. Er fliegt genau auf uns zu.'] },
    { id: 'kommt2', wann: ['seit kommt 6'], tu: ['sag du Soll er. Er hat vorn den Propeller, er kann nicht schießen.', 'sicher aus'] }, { id: 'schiesst', wann: ['abstand morane 260', 'seit kommt 6'], tu: ['merk sch_'] }, { id: 'schiesst2', wann: ['zeit 34'], tu: ['merk sch_'] },
    { id: 'schuss', wann: ['merk sch_'], tu: ['ziel Er schießt durch den Propeller! Kurven, drücken, nicht geradeaus!', 'sag egon Er schießt! Wieland, er schießt durch den Propeller!', 'tipp Du kannst dich kaum wehren. Kurve eng, drück die Nase nach unten und wechsle die Richtung, sobald er hinter dir ist.', 'punkt'] },
    { id: 'haelt', wann: ['seit schuss 14'], tu: ['sag egon Daneben. Einmal noch so kurven, dann treffe ich ihn vielleicht.'] }, { id: 'haelt2', wann: ['seit schuss 28'], tu: ['sag du Das geht nicht. Man kann nicht durch einen Propeller schießen.'] },
    { id: 'ab', wann: ['seit schuss 52', 'luft'], tu: ['merk ab_', 'friede an', 'sicher an', 'anderauto morane weg 11000 -300 300', 'ziel ', 'sag egon Er dreht ab. Er hat uns gehabt, und er dreht ab.', 'punkt'] }, { id: 'frage', wann: ['seit ab 4', 'luft', 'nicht aus_kaputt'], tu: ['blatt nach'] },
    { id: 'heimwaerts', wann: ['seit frage .1', 'merk heimflug'], tu: ['merk los_', 'raus morane'] }, { id: 'nach', wann: ['seit frage .1', 'merk nachflug'], tu: ['merk nach_', 'raus morane', 'sprung 9150 -250 270 62 Zehn Minuten später, vor Kortrijk', 'motor an', 'rein garros', 'ziel Bleib an ihm dran', 'zeig garros Der Eindecker', 'punkt'] },
    { id: 'zug', wann: ['andernah garros bahnhof 420'], tu: ['bombt 10610 -1150', 'bombt 10590 -1260', 'sag egon Er wirft Bomben auf den Zug. Alles, was unten ein Gewehr hat, schießt.'] }, { id: 'zugb', wann: ['seit zug 1.1'], tu: ['bombt 10655 -1120'] },
    { id: 'steht_', wann: ['seit zug 7'], tu: ['merk garros_', 'faellt garros gleitet', 'sag du Sein Propeller steht.', 'ziel Ihm nach'] },
    { id: 'unten_', wann: ['unten garros', 'merk garros_'], tu: ['merk liegt_', 'figur mann1', 'figur mann2', 'geh mann1 garros 4.5', 'geh mann2 garros 4.5', 'ziel Er ist gelandet, auf unserer Seite. Lande daneben, oder flieg heim.', 'zeig garros Der Eindecker', 'sag egon Er steigt aus. Er zündet sie an, Wieland! Er hat etwas zu verstecken.', 'punkt'] },
    { id: 'daneben', wann: ['steht', 'merk liegt_', 'abstand garros 450', 'nicht aus_'], tu: ['merk aus_', 'motor aus', 'ziel ', 'zeig weg', 'sag egon Laufen Sie! Der Propeller, Wieland!'] }, { id: 'daneben2', wann: ['seit daneben 2.6'], tu: ['aus propeller'] },
    ...HEIM('los_', 'Vor Moorslede. Die Sonne ist fast weg.'), { id: 'heim3', wann: ['seit daheim 2.5'], tu: ['aus heim'] }, { id: 'verloren', wann: ['seit nach 200', 'nicht liegt_', 'luft'], tu: ['merk los_'] }, { id: 'liegen', wann: ['seit unten_ 170', 'luft'], tu: ['merk los_', 'sag egon Lassen Sie. Die Infanterie hat ihn. Heim, bevor es dunkel ist.'] },
    { id: 'acker', wann: ['steht', 'merk nach_', 'nicht aus_', 'nicht aus_kaputt', 'nicht heim_'], tu: ['tipp Motor wieder an, und weiter.'], oft: 20 }, ...NOTENDE('not'),
  ],
};

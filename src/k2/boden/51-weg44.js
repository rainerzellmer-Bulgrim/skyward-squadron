/* ===== Einsatz „Zweihundert Schritte“, südlich von Korsun, 11. Februar 1944 =====
   Belegt: Vom 24. Januar bis 16. Februar 1944 waren zwei deutsche Korps westlich von Tscherkassy eingeschlossen. Am 8. Februar brachte ein sowjetischer Parlamentär unter weißer Fahne ein Ultimatum, es wurde abgelehnt. Das Nationalkomitee „Freies Deutschland“ schickte Lautsprecherwagen und Gefangene an die Front, General von Seydlitz sprach selbst; seine Flugblätter galten als Passierschein.
     Beim Ausbruch in der Nacht zum 17. Februar blieben 1.450 Verwundete, die nicht gehen konnten, in Schanderowka zurück, mit Ärzten und Sanitätern, die bei ihnen blieben. In deutschen Einheiten dienten viele „Hilfswillige“: sowjetische Gefangene und Einwohner, freiwillig oder weil sie sonst verhungert wären. Fielen sie der Roten Armee in die Hände, galten sie als Verräter.
     Vollmond war am 9. Februar 1944. In diesen Tagen taute es, danach kam Schneesturm.
   Erfunden: dieser Graben, Priebe, Krohn, Doktor Ohlsen, Ostap, Brodskaja, Gluschko, seine zwei Schallplatten und Hannes. 2.780 Punkte sind 154 Meter, zweihundert Schritte.
   Kräfte: drüben ein deutscher Zug, der zur Hälfte nicht mehr schießen will, ein MG, Leuchtkugeln. Regeln in 09-zweg.js. */
const WEG44_ = [
  [380, 2590, 'Siehst du links das Wagenrad? Geh rechts daran vorbei.'], [300, 2330, 'Gut. Jetzt gerade hinauf, bis du das Pferd riechst.'], [286, 2050, 'Am Pferd vorbei. Dann schräg nach rechts, auf den Baum zu.'],
  [492, 1880, 'Links vom Baum bleiben! Dann hoch bis zum Trichter.'], [470, 1650, 'Schräg nach links, zum Panzer. An der rechten Kette entlang.'], [396, 1440, 'Vor seiner Nase nach links. Ganz dicht.'],
  [340, 1318], [212, 1290, 'Jetzt gerade hinauf zu der Tafel. Rechts von der Tafel.'], [214, 1090, 'Nach rechts, bis zu der Kanone. Die tut nichts mehr.'], [424, 960, 'Rechts um die Kanone. Dann horch: Wo es klappert, ist die Lücke im Draht.'],
  [548, 800], [560, 690, 'Durch. Jetzt schräg nach links, auf meine Stimme zu.'], [470, 500, 'Langsam. Hände weg vom Mantel. Komm.'], [386, 290],
];
const gast44_ = (x, y, a, tracht, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a, fried: 1, fix: 1, schwenk: .15, ...o });
EINSAETZE.weg44 = {
  id: 'weg44', name: 'Zweihundert Schritte', ort: 'Südlich von Korsun', wann: '11. Februar 1944, zwei Uhr früh, es taut', mond: [.3, .3, 400], ohne: 1, tarn: 1, scharf: .5, wer: 'Hannes', schwer: 'verwundet', fang: 'verwundet', wurf: { nie: 1, n: '' }, schuss: [], laut: '',
  karte: {
    w: 760, h: 2780, saat: 4402, wellen: [[230, 6], [80, 2.6], [24, .8]], weg: [[330, 0, 430, 300], [300, 2560, 460, 2780]],
    trichter: [[340, 2190, 46, 16], [420, 1770, 44, 16], [500, 1660, 40, 15], [300, 1360, 0, 0], [270, 1190, 46, 16], [330, 1000, 44, 15], [470, 870, 0, 0], [500, 600, 46, 16], [120, 2240, 48, 16], [640, 2180, 52, 18, 1], [110, 1720, 50, 17, 1], [640, 1540, 46, 16], [600, 1180, 54, 18, 1], [90, 960, 42, 14], [200, 560, 48, 16, 1], [660, 480, 40, 14], [120, 380, 38, 12]].filter(q => q[2]),
    streu: [[420, 2480, 26, 7, 16]], frei: [[300, 2330, 60], [286, 2050, 60], [390, 1960, 60], [492, 1880, 60], [470, 1650, 40], [396, 1440, 60], [340, 1318, 60], [212, 1290, 60], [214, 1090, 50], [424, 960, 60], [548, 800, 60], [560, 690, 60], [386, 290, 60], [380, 2590, 80]],
    graben: [{ p: [[-20, 2690], [200, 2670], [390, 2688], [600, 2668], [790, 2686]], b: 54, t: 30, wall: 8 }, { p: [[384, 2684], [380, 2600]], b: 48, t: 16, wall: 3 }, { p: [[-20, 196], [180, 214], [386, 200], [590, 216], [790, 200]], b: 56, t: 32, wall: 9 }, { p: [[386, 206], [386, 276]], b: 46, t: 18, wall: 3 }],
    draht: [{ p: [[-20, 742], [190, 730], [390, 746], [600, 734], [790, 744]], b: 42, luecke: [[556, 38]] }],
    kasten: [[206, 2296, 262, 2356, 12, 'karrenw44'], [190, 2024, 244, 2068, 12, 'gaul44'], [560, 1870, 582, 1892, 80, 'weide44'], [290, 1378, 346, 1492, 38, 'panzer44'], [152, 1092, 166, 1106, 30, 'tafel44'], [352, 930, 392, 990, 20, 'kanone40'], [604, 716, 616, 728, 26, 'buechse44'], [520, 2716, 590, 2776, 40, 'lautw44']],
    tau: [[90, 2480, 70], [560, 2420, 90], [660, 2320, 56], [170, 2180, 60], [420, 2140, 50], [600, 2020, 80], [90, 1900, 74], [330, 1880, 46], [640, 1740, 66], [220, 1600, 80], [560, 1420, 74], [110, 1400, 56], [440, 1250, 60], [660, 1040, 70], [120, 1180, 44], [300, 860, 66], [110, 700, 60], [440, 620, 40], [680, 620, 56], [280, 460, 74], [600, 360, 64], [140, 300, 50]],
  },
  held: { x: 382, y: 2646, a: -1.57, tracht: 'held44f', druck: 0, verband: 1 },
  winden: [[610, 716, 4200, 8.5, 5, 'buechse44']],
  leucht: { takt: [17, 25], alarm: [17, 25], b: 200, d: 2680 },
  weg44: {
    weg: WEG44_, breit: 34, saat: 77, takt: [78, 68], feld: [420, 2470], platte: [21, 12], wer: 'priebe44', schuetzen: [[300, 190], [500, 192]], warten: [386, 208], daheim: [381, 2620, 74],
    leer: [[340, 2190, 62], [420, 1770, 60], [500, 1660, 56], [270, 1190, 62], [330, 1000, 60], [500, 600, 62], [234, 2326, 52], [217, 2046, 50], [571, 1881, 40], [318, 1435, 66], [372, 960, 50]],
    halt: ['Halt! Zurück!', 'Nicht weiter! Einen Schritt zurück!', 'Halt, halt! Da liegt eine!', 'Stehen bleiben! Falsch!'], fragt: ['Sag es noch mal!', 'Wohin jetzt?', 'Ich hab dich nicht verstanden!', 'Wo lang?'],
    leute: [{ id: 'trage44', tracht: 'land44b', trage: 1, fest44: 1, v0: 47 }, { id: 'priebe44', tracht: 'priebe44' }, { id: 'ostap44', tracht: 'ostap44', wenn: 'merk weg_ostap' }, { id: 'krohn44', tracht: 'krohn44', wenn: 'merk weg_wahr' }, { id: 'jung44a', tracht: 'land44a', wenn: 'merk weg_schoen' }, { id: 'jung44b', tracht: 'land44c', wenn: 'merk weg_schoen', v0: 50 }, { id: 'jung44c', tracht: 'land44b', wenn: 'merk weg_schoen' }, { id: 'zettel44', tracht: 'land44c', wenn: 'merk weg_zettel', v0: 50 }],
  },
  ruf: { knopf: 'NOCH MAL', worte: [], r: 0, arg: 0, fremd: [], wenn: 'nicht hinueber_' },
  dinge: [], arbeit: [],
  trupps: {
    wagen44: [gast44_(556, 2700, 1.2, 'gluschko44', { id: 'gluschko44' }), gast44_(436, 2660, -1.9, 'brodskaja44', { id: 'brodskaja44' }), gast44_(300, 2676, -1.4, 'rot43b', { id: 'posten44', waffe: 'mosin' })],
    drueben: [gast44_(386, 214, 1.5, 'priebe44', { id: 'priebe44' }), gast44_(300, 206, 1.5, 'krohn44', { id: 'krohn44', waffe: 'k98' }), gast44_(424, 206, 1.7, 'ostap44', { id: 'ostap44' }), gast44_(500, 208, 1.6, 'land44a', { waffe: 'k98' }), gast44_(210, 212, 1.4, 'land44b'), gast44_(344, 198, 1.5, 'arzt44d', { id: 'ohlsen44' })],
    bleiben: [gast44_(500, 208, 1.6, 'land44a', { waffe: 'k98' }), gast44_(344, 198, 1.5, 'arzt44d', { id: 'ohlsen44' })],
    streife: [gast44_(250, 204, 1.2, 'gend44', { id: 'streife44', licht: 1 }), gast44_(560, 206, 1.8, 'gend44', { id: 'streife44b', licht: 1 })],
  },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['rein wagen44', 'rein drueben', 'platte44 an', 'ziel Aufrecht über das Feld, zur Stimme', 'ende 386,250 bis zum Graben drüben', 'tipp gehen', 'sag brodskaja44 Wenn Sie wiederkommen, fragt der Posten. Sie sagen: Kalina. Das ist ein Strauch mit roten, bitteren Beeren.'] },
    { id: 'los2', wann: ['seit los 8'], tu: ['sag gluschko44 Feder ist kaputt! Halbe Minute Tango, dann ich muss kurbeln!', 'tipp platte'] },
    { id: 'pause', wann: ['war platteaus'], tu: ['tipp pause'] },
    { id: 'unklar', wann: ['war gesagt', 'platte44', 'seit los 12'], tu: ['tipp nochmal'] },
    { id: 'licht', wann: ['seit los 6', 'unruhe44 .45'], tu: ['tipp licht', 'sag krohn44 Was macht der? Priebe, was macht der da?'] },
    { id: 'schuss', wann: ['war geschossen44'], tu: ['sag priebe44 Nicht schießen! Er hat die Hände oben! Nicht schießen!'] },
    { id: 'halt', wann: ['war halt44'], tu: ['tipp minen'] }, { id: 'deckel', wann: ['war deckel', 'seit los 14'], tu: ['tipp deckel'] },
    { id: 'rad', wann: ['weg44 2'], tu: ['punkt'] },
    { id: 'pferd', wann: ['nah 260 2080 70'], tu: ['sag held Ja. Ich rieche es.'] },
    { id: 'baum', wann: ['weg44 4'], tu: ['punkt', 'sag krohn44 Frag ihn, wer den Fokker geflogen ist. Den richtigen Namen!'] }, { id: 'baum2', wann: ['seit baum 5'], tu: ['sag held Ich. Und wer hat ihn wieder umgedreht?'] }, { id: 'baum3', wann: ['seit baum2 4'], tu: ['sag priebe44 Mein Vater! Er sagt, du schuldest ihm noch ein Bier!'] },
    { id: 'panzer', wann: ['nah 372 1470 80'], tu: ['punkt', 'sag held Einer von ihren. Die Luke ist noch zu.'] },
    { id: 'tafel', wann: ['weg44 9'], tu: ['punkt', 'sag held „Achtung Minen.“ Danke.'] },
    { id: 'kanone', wann: ['weg44 10'], tu: ['sag priebe44 Ostap sagt, hier hat er am schlechtesten geschlafen. Hier sind die meisten.'] },
    { id: 'draht', wann: ['oben 780'], tu: ['punkt', 'sag krohn44 Mantel aufmachen! Ich will sehen, dass da nichts ist!'] }, { id: 'draht2', wann: ['seit draht 4'], tu: ['sag held Da ist ein Hemd. Und darunter ein alter Mann.'] },
    { id: 'da', wann: ['oben 292', 'nicht hinueber_'], tu: ['punkt', 'merk hinueber_', 'platte44 halt', 'blatt graben'] },
    { id: 'rueck', wann: ['seit da .1'], tu: ['fort drueben', 'rein bleiben', 'setz 386 262', 'zurueck44', 'platte44 an', 'ziel Zurück, genau in der eigenen Spur', 'ende 381,2620 zum Lautsprecher', 'tipp zurueck', 'sag priebe44 Sie gehen in deinen Stapfen. Jeder. Ich hab es ihnen gesagt.'] },
    { id: 'rueck2', wann: ['seit rueck 9'], tu: ['tipp licht2'] },
    { id: 'merkt', wann: ['seit rueck 34'], tu: ['punkt', 'rein streife', 'suchen44', 'sag streife44 Wo ist die Gruppe Krohn? Leuchten!'] },
    { id: 'wahr1', wann: ['seit rueck 1', 'unten 1000', 'merk weg_wahr'], tu: ['sag krohn44 Vier von neunzehn. Dann zähl ich eben ab jetzt jeden Tag.'] }, { id: 'schoen1', wann: ['seit rueck 1', 'unten 1000', 'merk weg_schoen'], tu: ['sag jung44a Und Brot jeden Tag? Weißes auch?'] },
    { id: 'panzer2', wann: ['seit rueck 1', 'unten 1360'], tu: ['punkt'] }, { id: 'ostap1', wann: ['seit rueck 1', 'unten 1520', 'merk weg_ostap'], tu: ['sag ostap44 Otto Stapf. Obergefreiter. Geboren in Glogau an der Oder.'] }, { id: 'ostap2', wann: ['seit ostap1 5.5'], tu: ['sag priebe44 Gut. Und jetzt ohne das R zu rollen.'] },
    { id: 'merkt2', wann: ['seit merkt 45'], tu: ['suchen44', 'sag streife44 Da draußen geht wer! Mehrere!'] },
    { id: 'pferd2', wann: ['seit rueck 1', 'unten 1990'], tu: ['punkt', 'sag trage44 Das Pferd hieß Lotte. Kann mal einer anhalten? … War nur Spaß.'] },
    { id: 'mgtipp', wann: ['war mg44'], tu: ['tipp mg', 'sag priebe44 Runter! Alle runter!'] }, { id: 'getroffen', wann: ['war wund44'], tu: ['sag priebe44 Einer hat was abgekriegt. Er kann gehen.'] }, { id: 'liegt', wann: ['war bleibt44'], tu: ['sag priebe44 Er steht nicht mehr auf. Hannes, er steht nicht mehr auf.'] },
    { id: 'daheim', wann: ['seit rueck 4', 'alleda44', 'nicht fertig_'], tu: ['merk fertig_', 'platte44 halt', 'wegzaehlt', 'frieden alle', 'blatt losung'] },
    { id: 'daheim1', wann: ['seit rueck 4', 'nah 381 2620 60', 'nicht fertig_'], tu: ['sag brodskaja44 Warten Sie. Da kommen noch welche.'] }, { id: 'daheim2', wann: ['seit daheim1 16', 'nicht fertig_'], tu: ['merk fertig_', 'platte44 halt', 'wegzaehlt', 'frieden alle', 'blatt losung'] },
    { id: 'leer', wann: ['merk fertig_', 'merk keiner_'], tu: ['aus allein'] }, { id: 'aus', wann: ['merk fertig_', 'nicht keiner_'], tu: ['aus heim'] },
  ],
  tipps: {
    gehen: ['Hier hilft kein Schleichen. Geh aufrecht, damit sie die Fahne sehen. Wer rennt oder sich hinlegt, auf den wird geschossen.', 'W A S D: Geh aufrecht, damit sie die Fahne sehen. Wer rennt oder sich hinlegt, auf den wird geschossen.'],
    platte: ['Solange die Platte läuft, hören sie deine Schritte nicht. Du verstehst Priebe dann aber auch nicht.', 'Solange die Platte läuft, hören sie deine Schritte nicht. Du verstehst Priebe dann aber auch nicht.'],
    pause: ['Stille. Jetzt hörst du jedes Wort. Merk dir den Weg, und geh, wenn die Musik wieder anfängt.', 'Stille. Jetzt hörst du jedes Wort. Merk dir den Weg, und geh, wenn die Musik wieder anfängt.'],
    nochmal: ['Nicht verstanden? NOCH MAL fragt nach. Es beruhigt sie auch, wenn du redest.', 'Nicht verstanden? R fragt nach. Es beruhigt sie auch, wenn du redest.'],
    licht: ['Der Balken oben ist der Finger am Abzug. Wird es hell: stehen bleiben, Fahne hoch, warten.', 'Der Balken oben ist der Finger am Abzug. Wird es hell: stehen bleiben, Fahne hoch, warten.'],
    minen: ['Wer vom Weg abkommt, steht zwischen Minen. Zurück in die eigenen Stapfen.', 'Wer vom Weg abkommt, steht zwischen Minen. Zurück in die eigenen Stapfen.'], deckel: ['Es taut. Im Licht siehst du die Deckel im Matsch. Merk sie dir.', 'Es taut. Im Licht siehst du die Deckel im Matsch. Merk sie dir.'],
    zurueck: ['Jetzt sagt keiner mehr an. In deinen Stapfen steht Wasser, das glänzt. Da entlang, die anderen gehen genau hinter dir.', 'Jetzt sagt keiner mehr an. In deinen Stapfen steht Wasser, das glänzt. Da entlang, die anderen gehen genau hinter dir.'],
    licht2: ['Ab jetzt ist Licht gefährlich: Leuchtkugel, hinlegen, die Stapfen ansehen, liegen bleiben. Gehen, wenn Musik ist.', 'Ab jetzt ist Licht gefährlich: Leuchtkugel, Leertaste zum Hinlegen, die Stapfen ansehen, liegen bleiben. Gehen, wenn Musik ist.'],
    mg: ['Hinlegen! Die Garben gehen über euch weg.', 'Leertaste: hinlegen! Die Garben gehen über euch weg.'],
  },
  ausgaenge: ['heim', 'allein', 'verwundet'], ende: { y: 250, t: 'bis zum Graben drüben' },
  tafel: { allein: ['Niemand', 'Du stehst im Graben und drehst dich um. Das Feld ist leer.'], verwundet: ['Liegen geblieben', 'Über dir hängt der Mond in den Wolken. Die Platte läuft noch. Dann kratzt sie, und jemand kurbelt nicht weiter, weil er losgerannt ist.'] },
  zahlen: S => ({ schritte: S.wg.sch, leute: S.wg.da || 0, schuesse: S.wg.gs || 0 }),
  bericht(S, w, aus) { const W = S.wg, l = wegLeute(S).filter(geht44); if (aus === 'allein' && w.weg_ostap) { delete w.weg_ostap; w.weg_ostap_tot = 1; } if (aus === 'heim' && l.some(m => m.id === 'priebe44')) w.weg_priebe = 1; if (aus === 'heim') { if (w.weg_ostap && !l.some(m => m.id === 'ostap44')) { delete w.weg_ostap; w.weg_ostap_tot = 1; } if (l.length >= W.am) w.weg_alle = 1; if (l.some(m => m.id === 'krohn44')) w.weg_krohn = 1; } if (W.ph) w.weg_brief = 1; },
  fuer: L => ({ ...(L.wenn('kam.kess') ? { keller_: 1 } : {}), ...(L.wenn('hannes.alter >= 45') ? { alt_: 1 } : {}) }),
  stimmen: { priebe44: ['Priebe'], krohn44: ['Krohn'], ohlsen44: ['Doktor Ohlsen'], ostap44: ['Ostap'], brodskaja44: ['Brodskaja'], gluschko44: ['Gluschko'], posten44: ['Der Posten'], streife44: ['Drüben', 400, 190], trage44: ['Auf der Zeltbahn'], jung44a: ['Einer von hinten'] },
  rufe: {},
  szenen: {
    graben: `
@ graben mondlos | krohn44 l nah zorn +gewehr | priebe44 34 weit | du r nah barhaupt
> Im Graben stehen sie bis zu den Waden im Wasser. Keiner gibt dir die Hand. Einer hält das Gewehr auf deinen Bauch, seit du hereingerutscht bist.
krohn44: Das ist er also. Der mit der Binde. Für solche wie dich gibt es bei uns einen Strick, weißt du das?
priebe44: Herr Unteroffizier, er ist ohne Waffe gekommen. Zweihundert Schritte.
@ graben mondlos | ohlsen44 l nah muede +lampe | landser 34 weit | du r nah barhaupt
> Ein Arzt drängt sich nach vorn. Seine Schürze war einmal weiß.
ohlsen44: Hinter uns im Keller liegen zwölf, die nicht gehen können. In ein paar Tagen brechen wir aus. Dann bleiben sie liegen, das ist schon besprochen. Sagen Sie mir, was mit Leuten geschieht, die bei Ihren Russen im Keller liegen.
?? Sie sehen dich alle an, auch der mit dem Gewehr. Was sagst du ihnen über die Gefangenschaft?
? [keller_ ? Die Wahrheit: „Wir waren neunzehn in einem Keller in Stalingrad. Vier leben noch.“ | Die Wahrheit: „Viele kommen nicht wieder. Von manchen Lagern reden sie nicht einmal unter sich.“] {weg_wahr}
?> Es wird sehr still. Dann sagt der mit dem Gewehr: „[keller_ ? Vier von neunzehn | Manche kommen also wieder].“ Er rechnet. „Hier komme ich auf null.“ Er stellt das Gewehr an die Wand. Drei andere schütteln den Kopf und gehen weg.
? Was auf dem Flugblatt steht: Brot, ein Arzt, und nach dem Krieg nach Hause. {weg_schoen}
?> Drei ganz Junge greifen sofort nach ihren Rucksäcken. Der Arzt sieht dir ins Gesicht. Er hat bemerkt, dass du beim Reden auf deine Stiefel geschaut hast.
? Nichts versprechen. Ihnen die Passierscheine auf die Munitionskiste legen. {weg_zettel}
?> Die Zettel liegen da und saugen sich voll. Keiner greift hin. Als der Mond einmal weg ist, fehlt einer.
@ graben mondlos | ostap44 l nah ernst | priebe44 34 weit | du r nah barhaupt
> Hinten lehnt einer, der kein Deutscher ist: deutsche Jacke ohne Abzeichen, weißer Lappen am Ärmel. Er hat den Weg angesagt. Priebe hat ihn nur übersetzt.
ostap44: Ich hab sie legen müssen. Jede. Darum ich weiß jede.
priebe44: Das ist Ostap. Aus Moryntsi, da drüben hinter dem Wald, zwölf Kilometer. Er war in einem Lager, da haben sie Rinde gegessen. Dann kam einer und hat gefragt, wer eine Schaufel halten kann.
ohlsen44: Für ihn ist Ihr Passierschein nichts wert. Drüben ist er ein Verräter. Und bei uns lässt man keinen zurück, der weiß, wo die Minen liegen.
?? Ostap fragt dich nicht. Er sieht nur auf die weiße Fahne. Was tust du?
? „Er kommt mit. Und ab jetzt ist er Deutscher.“ {weg_ostap, nerven +1}
?> Der Arzt zieht ein Soldbuch aus der Tasche. „Das gehört einem, der es seit Montag nicht mehr braucht.“ Obergefreiter Otto Stapf, geboren in Glogau. Ostap sagt den Namen dreimal vor sich hin, wie ein Gedicht, das man morgen aufsagen muss.
? Ihm sagen, dass du für ihn nichts tun kannst. {weg_ostap_da, schuld +2}
?> Er nickt, als hättest du ihm die Uhrzeit gesagt. Dann geht er in die Hocke und zeichnet dir den Weg noch einmal in den Lehm, damit du auch gut zurückkommst.
@ graben mondlos | ohlsen44 l nah reicht +brief | landser 40 weit liegt verband | du r nah barhaupt
ohlsen44: Einen können zwei Mann tragen, den mit den erfrorenen Füßen. Ich bleibe bei den anderen elf. Das hier ist für meine Frau, in Husum. Lesen Sie es ruhig, falls es nass wird.
priebe44: Zurück kann dir keiner mehr ansagen, Hannes. Dann hören sie uns. Ostap sagt: Geh, wo du gekommen bist. In deinen Löchern steht jetzt Wasser.`,
    losung: `
@ graben mondlos | rotarmist l nah +gewehr zorn | du r nah barhaupt
{wenn fiel_}> Als du dich umdrehst, sind sie nicht mehr alle da. Dort, wo das Feld einen Buckel macht, liegt etwas Dunkles, und keiner von euch sagt, wer es ist.
{wenn keiner_}> Als du dich umdrehst, ist da niemand. Nur deine eigene Spur, und daneben, bis zur Hälfte, die von anderen.
> Vor dir springt einer aus dem Graben, sehr jung, das Gewehr im Anschlag. Seine Hände zittern mehr als deine.
rotarmist: Stoj! Parol!
?? Brodskaja hat dir ein Wort gesagt, ehe du losgegangen bist. Ein Strauch, rote Beeren, bittere. Wie hieß es?
? „Malina.“ {weg_himbeere}
?> Der Junge schießt vor Schreck in die Luft. Hinter ihm ruft Brodskaja, und sie ruft es auf Deutsch: „Himbeere! Er hat Himbeere gesagt! Nicht schießen, das kann sich kein Spion ausdenken!“
? „Kalina.“ {weg_kalina}
?> „Krasnaja“, sagt er, das heißt rot, und es ist die richtige Antwort. Er nimmt das Gewehr herunter und fängt vor Erleichterung an zu lachen.
? „Rjabina.“ {weg_himbeere}
?> Das ist die Eberesche. Der Junge überlegt so lange, dass Brodskaja Zeit hat, aus dem Graben zu klettern und ihm das Gewehr herunterzudrücken. „Der Strauch daneben“, sagt sie zu dir. „Sie haben nicht zugehört.“`,
  },
};

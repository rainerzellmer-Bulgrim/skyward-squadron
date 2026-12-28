/* ===== Einsatz „Niemand“, ein Dorf in den Hügeln über Maleme, Kreta, Nacht auf den 3. Juni 1941 =====
   Belegt: General Student befahl am 31. Mai 1941 Vergeltung an der Bevölkerung, ausdrücklich ohne Gerichte. Am 2. Juni erschossen Fallschirmjäger in Kondomari Männer des Dorfes (deutsche Akten: 23, andere Angaben: etwa 60); ein Kriegsberichter fotografierte es, Franz-Peter Weixler, der 1945 dagegen aussagte. Am 3. Juni wurde Kandanos zerstört, etwa 180 Menschen starben. Viele Dörfler flohen in die Berge. (Wikipedia „Massacre of Kondomari“, „Razing of Kandanos“.) Der halbe Mond ging in dieser Nacht gegen eins unter.
   Erfunden: Hannes, das Dorf, die Herde, die Leute und die Schlucht. Dass jemand ein Dorf gewarnt hat, ist hier nicht belegt; das steht im Nachwort.
   Odysseus entkam dem Kyklopen unter den Schafen und nannte sich Niemand. Hier geht erst Hannes zwischen den Ziegen hinein, dann gehen die Leute zwischen den Ziegen hinaus. Regeln für die Herde in 09-geraet.js. Von unten geht es nach oben. */
const jg_ = (x, y, a, o = {}) => ({ waffe: 'knueppel', tracht: 'jaeger41', x, y, a, ...o }), lat_ = (x, y, a, pfad) => jg_(x, y, a, { waffe: 'laterne', pfad, rund: 1 }), ZIEG41 = ['ziege41', 'ziege41b', 'ziege41c', 'ziege41', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41b', 'ziege41', 'ziege41c', 'ziege41'], OEL41N = [[90, 2280], [760, 2330], [170, 2130], [800, 2120], [90, 1960], [700, 1980], [820, 1880], [180, 1830], [560, 1810], [60, 1700], [840, 1700], [80, 1010], [820, 1040], [200, 900], [720, 900], [820, 800], [90, 800]];
EINSAETZE.niemand = {
  id: 'niemand', name: 'Niemand', ort: 'Über Maleme, Kreta', wann: 'Nacht auf den 3. Juni 1941, kurz vor Mitternacht', mond: [.5, .55, 260], kopf: 1, ohne: 1, tarn: 1, scharf: .6, fang: 'gefasst', wurf: { n: 'Steine' }, gruppenwort: ['Bei dir:'], menge: [2, 70],
  fuer: L => ({ ...L.hat('oliven_gruss') && { kennt_: 1 }, ...L.hat('oliven_wasser') && { kennt_: 1 }, ...L.hat('oliven_nimmt') && { flinte_: 1 } }),
  karte: {
    w: 900, h: 3000, saat: 306, wellen: [[190, 6], [64, 2.4], [21, .8]], wiese: [[0, 1640, 410, 2430], [0, 2500, 410, 3000], [490, 1640, 900, 3000], [0, 0, 420, 1120], [480, 0, 900, 1120], [0, 1120, 300, 1640], [600, 1120, 900, 1640]], oliv: 1, laub: OEL41N.map(([x, y], i) => [x, y, 48 + i * 7 % 13, i]),
    weg: [[410, 1640, 490, 3000], [0, 2430, 410, 2500], [300, 1120, 600, 1640], [420, 60, 480, 1120]], pflaster: [[330, 1250, 590, 1480]],
    kasten: [...OEL41N.map(([x, y]) => [x - 7, y - 7, x + 7, y + 7, 40, 'stamm']),
      [560, 2840, 640, 2930, 30, 'zelt41'], [690, 2820, 770, 2910, 30, 'zelt41'], [820, 2850, 890, 2940, 30, 'zelt41'], [90, 2660, 260, 2668, 14, 'gatter41'], [90, 2660, 98, 2830, 14, 'gatter41'], [90, 2822, 340, 2830, 14, 'gatter41'], [332, 2660, 340, 2830, 14, 'gatter41'],
      [104, 2230, 330, 2240, 13, 'trocken41'], [560, 2230, 900, 2240, 13, 'trocken41'], [110, 1900, 260, 1910, 13, 'trocken41'], [620, 1900, 900, 1910, 13, 'trocken41'],
      [90, 1500, 290, 1640, 56, 'haus41'], [610, 1490, 800, 1620, 56, 'haus41', '#d3cab2'], [60, 1290, 250, 1430, 56, 'haus41', '#bdb399'], [650, 1270, 840, 1410, 56, 'haus41'], [110, 1090, 280, 1210, 56, 'haus41', '#d3cab2'], [640, 1080, 830, 1210, 56, 'kirche41'], [436, 1340, 470, 1374, 16, 'brunnen'], [610, 1440, 640, 1470, 24, 'kiste40'],
      [0, 480, 330, 720, 130, 'fels41'], [580, 460, 900, 700, 130, 'fels41'], [0, 210, 300, 470, 130, 'fels41'], [610, 190, 900, 450, 130, 'fels41'], [0, 0, 340, 200, 130, 'fels41'], [560, 0, 900, 180, 130, 'fels41'], [368, 700, 404, 720, 16, 'sack37'], [520, 690, 556, 710, 16, 'sack37']],
  },
  held: { x: 430, y: 2930, a: -1.57, tracht: 'held41n', druck: 0 },
  lampen: [[530, 2820, 40, .5, 170, 1], [160, 1492, 34, .3, 110, 0]],
  ruf: { knopf: 'PFEIFEN', worte: ['(pfeift durch die Zähne)', '(pfeift)', '(pfeift, zweimal kurz)'], r: 340, arg: 0, fremd: [], pfiff: 1, wenn: 'merk herde_' },
  arbeit: [
    { id: 'gatter', x: 296, y: 2664, r: 44, dauer: 1.6, takt: .8, laut: 30, knopf: 'GATTER AUF', b: 'klopfen' },
    { id: 'tuer1', x: 190, y: 1488, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk dorf_' },
    { id: 'tuer2', x: 262, y: 1360, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' }, { id: 'tuer3', x: 640, y: 1340, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' }, { id: 'tuer4', x: 604, y: 1560, r: 46, dauer: 1.4, takt: .5, laut: 40, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'merk weckt_' },
    { id: 'glocke', x: 730, y: 1232, r: 46, dauer: 1.2, takt: .4, laut: 0, knopf: 'GLOCKE', b: 'klopfen', wenn: 'merk weckt_' },
  ],
  dinge: [],
  gruppen: { alt: [{ id: 'manolis', tracht: 'kreter41b', v0: 74, trupp: 'manolis' }], h2: [{ tracht: 'kreterin41', v0: 78 }, { tracht: 'kind41', klein: 1, kind: 1, mut: 1, v0: 80 }], h3: [{ tracht: 'kreter41', v0: 80 }, { tracht: 'kreterin41b', v0: 80 }], h4: [{ tracht: 'kreter41', v0: 80 }, { tracht: 'kreter41b', v0: 74 }, { tracht: 'kind41', klein: 1, kind: 1, mut: 1, v0: 80 }] },
  trupps: {
    herde: ZIEG41.map((t, i) => ({ ziege: 1, deckt: 1, fried: 1, seite: 'z', waffe: 'knueppel', tracht: t, x: 130 + i % 4 * 52, y: 2700 + (i / 4 | 0) * 44, a: i * 1.3 })),
    herde2: ZIEG41.slice(0, 9).map((t, i) => ({ ziege: 1, deckt: 1, fried: 1, seite: 'z', waffe: 'knueppel', tracht: t, x: 560 + i % 3 * 26, y: 1130 + (i / 3 | 0) * 34, a: i * 1.3 })),
    lager: [lat_(700, 2740, 0, [[820, 2700, 2], [820, 2620, 1], [600, 2610, 2], [560, 2740, 1], [700, 2750, 1]])],
    strasse: [lat_(450, 2130, 1.57, [[450, 2360, 2], [330, 2390, 1], [450, 2330, 0], [450, 2080, 2], [600, 2070, 1]]), jg_(470, 2090, 1.57, { rund: 1, pfad: [[480, 2380, 2], [560, 2400, 1], [480, 2330, 0], [480, 2060, 2], [420, 2040, 1]] })],
    kreuz: [lat_(700, 1770, 3, [[560, 1730, 1], [330, 1740, 2], [200, 1750, 1], [330, 1730, 0], [650, 1760, 2]])],
    posten: [jg_(386, 734, 1.5, { waffe: 'laterne', fix: 1, schwenk: .5, wach: 2.2 }), jg_(538, 724, 1.6, { fix: 1, schwenk: .5, wach: 2.2 })],
    wagen: [lat_(430, 2960, -1.57, [[440, 1900, 0], [440, 1500, 2], [340, 1300, 3], [560, 1200, 2]]), jg_(460, 2980, -1.57, { pfad: [[460, 1900, 0], [470, 1520, 2], [560, 1330, 3], [350, 1180, 2]] }), jg_(490, 2990, -1.57, { pfad: [[480, 1900, 0], [500, 1540, 2], [450, 1100, 4]] })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .4'], tu: ['rein herde', 'rein lager', 'herde steht', 'ziel Aus dem Lager, ohne die Laterne', 'ende 2700 bis zum Gatter', 'tipp gehen'] },
    { id: 'gatter1', wann: ['oben 2760'], tu: ['ziel Links ist ein Gatter mit Ziegen', 'ende 296,2664 bis zum Gatter', 'sag held Der Hirte liegt neben dem Gatter. Den Stab haben sie ihm gelassen.', 'tipp gatter'] },
    { id: 'los', wann: ['getan gatter'], tu: ['punkt', 'merk herde_', 'stuerz 262 2654 332 2674 0', 'herde folgt', 'rein strasse', 'ziel Geh mit der Herde die Straße hinauf ins Dorf', 'ende 1660 bis zum Dorf', 'tipp herde'] },
    { id: 'ohneherde', wann: ['oben 2520', 'nicht herde_'], tu: ['rein strasse', 'ziel Die Straße hinauf ins Dorf', 'ende 1660 bis zum Dorf'] },
    { id: 'vieh1', wann: ['oben 2300', 'unten 1950', 'imrudel'], tu: ['sag strasse Ziegen. Schon wieder Ziegen. Morgen gibt’s Braten.'] },
    { id: 'mitte', wann: ['oben 2060'], tu: ['rein kreuz'] }, { id: 'vieh2', wann: ['oben 1800', 'unten 1650', 'imrudel'], tu: ['sag kreuz Lass ihn. Der Hirte ist taub, der hat gestern schon nicht geantwortet.'] },
    { id: 'dorf', wann: ['oben 1650'], tu: ['punkt', 'merk dorf_', 'herde steht', 'ziel In einem Haus brennt noch Licht. Klopf an', 'ende 190,1488 bis zur Tür'] },
    { id: 'auf', wann: ['getan tuer1'], tu: ['merk alt_'] },
    { id: 'aufb', wann: ['merk alt_', 'merk kennt_'], tu: ['blatt bekannt'] }, { id: 'auff', wann: ['merk alt_', 'merk flinte_'], tu: ['blatt flinte'] }, { id: 'aufn', wann: ['merk alt_', 'nicht kennt_', 'nicht flinte_'], tu: ['blatt fremd'] },
    { id: 'weckt', wann: ['merk versteht_'], tu: ['punkt', 'merk weckt_', 'kommt alt 190 1482', 'ziel Weck die anderen: drei Türen, oder die Glocke', 'ende 450,1300 in die Mitte des Dorfs', 'tipp wecken', 'mond .28', 'sag manolis Fengári. (Er zeigt auf den Mond. Er geht unter.)'] },
    ...[['h2', 'tuer2', '262 1366'], ['h3', 'tuer3', '636 1346'], ['h4', 'tuer4', '600 1566']].flatMap(([h, t, o]) => [{ id: h, wann: ['getan ' + t, `nicht ${h}_`], tu: [`merk ${h}_`, `kommt ${h} ${o}`] }, { id: h + 'g', wann: ['seit laeutet 1.5', `nicht ${h}_`], tu: [`merk ${h}_`, `kommt ${h} ${o}`] }]),
    { id: 'laeutet', wann: ['getan glocke'], tu: ['merk niemand_glocke', 'schlag .2', 'rein wagen', 'sag wagen Da läutet einer! Im Dorf!', 'ziel Die Glocke hat alle geweckt, auch die Streife. Hinaus, in die Schlucht', 'ende 420 in die Schlucht'] },
    { id: 'wach', wann: ['merk h2_', 'merk h3_', 'merk h4_'], tu: ['ziel Alle sind wach. Hinaus, in die Schlucht', 'ende 420 in die Schlucht', 'herde folgt'] },
    { id: 'spaet', wann: ['seit weckt 75', 'nicht niemand_glocke'], tu: ['rein wagen', 'sag wagen Los, alle Häuser. Der Leutnant will, dass um vier alles draußen steht.', 'ziel Sie kommen. Hinaus, in die Schlucht'] },
    { id: 'schlucht', wann: ['oben 1040', 'merk weckt_'], tu: ['punkt', 'rein posten', 'herde folgt', 'merk herde_', 'ziel Zwischen den Ziegen am Posten vorbei. Langsam', 'ende 420 in die Schlucht', 'tipp schlucht'] },
    { id: 'herde2', wann: ['merk weckt_', 'oben 1480', 'merk herde_'], tu: ['herde folgt'] },
    { id: 'seine', wann: ['oben 1240', 'merk weckt_', 'nicht herde_'], tu: ['rein herde2', 'herde folgt', 'merk herde_', 'sag manolis (pfeift. Hinter der Kirche antwortet eine Glocke.)'] },
    { id: 'post1', wann: ['oben 800', 'imrudel'], tu: ['sag posten Halt! Wer… Ach. Bloß die Ziegen.'] }, { id: 'post2', wann: ['oben 690', 'imrudel'], tu: ['sag posten Zähl mal. Ich komm immer auf andere Zahlen.'] },
    { id: 'allein', wann: ['oben 1040', 'nicht weckt_'], tu: ['ziel Du bist am Dorf vorbei. Kehr um', 'ende 190,1488 zurück ins Dorf'] },
    { id: 'durch', wann: ['oben 330', 'merk weckt_'], tu: ['punkt', 'zug hin 450 90', 'herde steht', 'ziel Warte, bis alle durch sind', 'ende 90 bis zur Kehre'] },
    { id: 'name', wann: ['seit durch 10'], tu: ['blatt name'] }, { id: 'schluss', wann: ['seit name .5'], tu: ['aus schlucht'] },
  ],
  tipps: {
    gehen: ['Links gehen, langsam bleiben. Der Mond ist halb und scheint noch. Halt dich fern von der Laterne.', 'W A S D: gehen, mit Umschalt langsam. Der Mond ist halb und scheint noch. Halt dich fern von der Laterne.'],
    gatter: ['Wer nachts mit Ziegen geht, ist ein Hirte. Mach das GATTER AUF.', 'Wer nachts mit Ziegen geht, ist ein Hirte. Mach das Gatter auf (E).'],
    herde: ['Zwischen den Ziegen fällst du nicht auf, solange du langsam gehst. Bleibst du stehen, laufen sie auseinander. PFEIFEN holt sie zurück.', 'Zwischen den Ziegen fällst du nicht auf, solange du langsam gehst. Bleibst du stehen, laufen sie auseinander. Ein Pfiff (R) holt sie zurück.'],
    wecken: ['KLOPFEN ist leise, aber es sind drei Türen. Die GLOCKE an der Kirche weckt alle auf einmal, auch die Streife.', 'Klopfen (E) ist leise, aber es sind drei Türen. Die Glocke an der Kirche weckt alle auf einmal, auch die Streife.'],
    schlucht: ['Die Leute gehen hinter dir. Halt die Herde bei ihnen: langsam gehen, pfeifen, nicht rennen.', 'Die Leute gehen hinter dir. Halt die Herde bei ihnen: langsam gehen, pfeifen (R), nicht rennen.'],
  },
  ausgaenge: ['schlucht', 'gefasst'], tafel: { gefasst: ['Gefasst', '„Name, Einheit, was machen Sie hier draußen?“ Hinter dir im Dorf geht eine Tür zu, sehr leise. Eine davon hast du aufgemacht.'] }, ende: { y: 2700, t: 'bis zum Gatter' },
  zahlen: S => ({ leute: S.heil || 0 }), bericht(S, w) { const n = S.heil || 0; if (n >= 8) w.niemand_alle = 1; else if (n) w.niemand_teil = 1; if (w.versteht_) w.niemand_gewarnt = 1; },
  rufen: { horch: ['Was war das?', 'Horch mal!'], alarm: ['Halt! Stehen bleiben!', 'Da ist einer! Halt!'], bombe: [], verloren: ['Weg. Der ist weg.', 'Wo ist der hin?'], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { verloren: ['manolis: Panagía mou.'], entkommen: ['held: Weiter. Langsam.'] },
  szenen: {
    bekannt: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Es ist der alte Mann mit der Vogelflinte. Er erkennt dich, bevor du etwas sagst. Diesmal hat er nur eine Öllampe.
bauer41: Esý.
> Du. So viel verstehst du. Er macht die Tür nicht zu. Er wartet.
?? Du kannst kein Griechisch, und er kann kein Deutsch. Wie sagst du ihm, dass sie am Morgen kommen?
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
? Auf den Adler an deiner Bluse zeigen, dann ein Gewehr anlegen, dann auf seine Brust. {versteht_} -> geste
:wort
> Er kennt das Wort. Jeder hier kennt es seit heute. Er sieht den Boden an, auf den du zeigst, als wäre dort schon etwas zu sehen. Dann bläst er die Lampe aus.
-> ende
:geste
> Einen Augenblick lang glaubt er, du meinst es selbst. Dann schaut er auf deine leeren Hände, und du siehst, wie er es begreift.`,
    fremd: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Ein alter Mann macht auf, eine Handbreit. Dahinter siehst du eine Lampe und eine Vogelflinte. Er sieht deine Stiefel, und die Tür geht wieder zu.
> Du legst die Hand dazwischen. Es tut weh.
?? Er hat Angst vor dir, und er hat recht damit. Du kannst kein Griechisch. Wie sagst du ihm, dass sie am Morgen kommen?
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
? Dich auf die Schwelle setzen, die Hände auf den Knien, und warten. {versteht_} -> warten
? Auf den Adler an deiner Bluse zeigen, dann ein Gewehr anlegen, dann auf seine Brust. {versteht_} -> geste
:wort
> Er kennt das Wort. Jeder hier kennt es seit heute. Die Tür drückt nicht mehr. Er sieht den Boden an, auf den du zeigst, als wäre dort schon etwas zu sehen.
-> ende
:warten
> Nichts passiert. Eine Ziege kommt und frisst an deinem Ärmel. Dann sagt hinter der Tür eine Frauenstimme ein einziges Wort, und er macht auf.
> Du sagst „Kondomari“ und „morgen“ und zeigst auf den Himmel, dahin, wo die Sonne aufgeht. Es reicht.
-> ende
:geste
> Er hebt die Hände. Er glaubt, du meinst es selbst, jetzt, hier. Erst als du ihm deine leeren Taschen umdrehst, begreift er, dass du nicht drohst.`,
    flinte: `
@ dorf nacht +zaun | bauer41 l nah alt haelt +lampe | du r nah
> Es ist der alte Mann, dem du die Flinte in den Brunnen geworfen hast. Er erkennt dich sofort. Er spuckt dir auf die Stiefel, sehr genau.
?? Er hat keinen Grund, dir zu glauben. In vier Stunden sind sie hier. Was tust du?
? Ihm deine Pistole geben, mit dem Griff voran. {versteht_, niemand_pistole} -> pistole
? „Kondomari.“ Und dann auf den Boden vor seinen Füßen zeigen. {versteht_} -> wort
:pistole
> Er nimmt sie und wiegt sie in der Hand. Er könnte jetzt alles Mögliche tun. Er steckt sie in die Schärpe, sagt einen langen Satz und zieht seine Stiefel an.
-> ende
:wort
> Er spuckt noch einmal, aber langsamer. Dann schaut er an dir vorbei ins Tal, wo die Lichter vom Flugplatz sind. Man sieht ihm an, dass er lieber von jedem anderen gewarnt worden wäre.`,
    name: `
@ huegel nacht | bauer41 ml nah alt | kreterin41 l kopftuch | du r nah
> Hinter der letzten Kehre bleibt der Alte stehen. Unten im Dorf gehen Laternen von Haus zu Haus. Man hört Türen.
> Er legt sich die Hand auf die Brust und sagt: Manólis. Dann legt er sie auf deine.
?? Er will wissen, wer du bist. Wenn sie ihn fangen, wird man ihn das auch fragen. Was sagst du ihm?
? „Niemand.“ {niemand_name} -> niemand
? „Hannes.“ {niemand_hannes} -> hannes
:niemand
> Er versteht das Wort nicht. Du zeigst auf dich, schüttelst den Kopf und zeigst auf die Ziegen. Da fängt der Alte an zu lachen, so leise, dass nur die Schultern gehen.
bauer41: Oútis!
> So hieß der Mann, der dem Riesen unter den Schafen entkommen ist. Das lernt hier jedes Kind, bevor es lesen kann. Die Frau hinter ihm sagt es weiter, nach hinten, zu den anderen: Oútis.
-> ende
:hannes
bauer41: Chánnes. Giánnis!
> Einen Giannis haben sie hier in jedem zweiten Haus. Er nickt, als wäre damit alles erklärt, und macht über deiner Stirn ein Zeichen in die Luft.`,
  },
};

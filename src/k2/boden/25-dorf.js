/* ===== Einsatz „Das Dorf“, Kurland, Oktober 1919 =====
   Belegt: Deutsche Freikorps (Eiserne Division, Baltische Landeswehr) kämpften 1919 in Lettland, seit dem Herbst entgegen den Befehlen aus Berlin unter dem Abenteurer Bermondt-Awaloff. Beim Vormarsch auf Riga und auf dem Rückzug plünderten sie, Höfe wurden niedergebrannt.
   Erfunden: dieses Dorf, Dietz, die Lehrerin Marta Ozola, alle Bewohner und dass sie jemand gewarnt hat.
   Das Dorf brennt in jedem Fall. Es geht nur darum, wer dann noch darin ist. Was aus denen wird, die nicht aufmachen, erfährt man nicht, und gezeigt wird es auch nicht.
   Lettisch: Kas tur? Wer da? · Ej prom! Geh weg! · Uguns! Feuer! · Uz mežu! In den Wald! · Ātri! Schnell! · Klusu! Still! */
const TANNEN = (() => { const l = [], R = wuerfler(1019); for (const [a, b, c, d, n, e] of [[20, 150, 740, 560, 40, 62], [14, 620, 84, 2240, 17, 74], [676, 620, 746, 2240, 17, 74]]) for (let i = 0, v = 0; i < n && v < 900; v++) { const x = Math.round(a + R() * (c - a)), y = Math.round(b + R() * (d - b)); if (l.some(q => Math.hypot(q[0] - x, q[1] - y) < e) || Math.hypot(x - 380, y - 250) < 90 || Math.abs(x - 380) < 34 && y > 90) continue; l.push([x, y, i]); i++; } return l; })();
const TUEREN = [[258, 1812], [492, 1752], [200, 1510], [492, 1416], [278, 1112], [472, 1032]];
EINSAETZE.dorfweg = {
  id: 'dorfweg', name: 'Das Dorf', ort: 'Kurland', wann: 'Herbst 1919, nach Mitternacht', mond: [.2, .24, 300], ohne: 2, tarn: 1, scharf: .62, fang: 'gefasst', wurf: { n: 'Steine' }, flucht: 'Gesehen! In den Wald', gruppenwort: ['Bei dir', 'im Wald'],
  karte: {
    w: 760, h: 2360, saat: 1019, wellen: [[190, 5], [64, 2], [21, .8]], weg: [[362, 700, 398, 2360], [258, 1800, 362, 1824], [398, 1740, 492, 1764], [190, 1512, 214, 1560], [190, 1548, 362, 1570], [398, 1404, 492, 1428], [278, 1100, 362, 1124], [398, 1020, 472, 1044]],
    tannen: TANNEN,
    kasten: [
      [110, 1760, 250, 1860, 56, 'kate'], [500, 1700, 640, 1800, 56, 'kate'], [120, 1400, 280, 1502, 56, 'kate'], [500, 1360, 640, 1470, 56, 'kate'], [130, 1060, 270, 1160, 56, 'kate'], [480, 980, 630, 1080, 56, 'kate'],
      [440, 1540, 470, 1570, 16, 'brunnen'], [130, 1920, 190, 1980, 34, 'heu'], [560, 1880, 616, 1936, 34, 'heu'], [100, 1610, 156, 1666, 34, 'heu'], [560, 1570, 616, 1626, 34, 'heu'], [140, 1260, 196, 1316, 34, 'heu'], [540, 1200, 600, 1260, 34, 'heu'], [160, 900, 216, 956, 34, 'heu'], [560, 820, 610, 870, 34, 'heu'],
      [290, 1700, 296, 1790, 18, 'zaun'], [100, 1720, 290, 1726, 18, 'zaun'], [450, 1830, 640, 1836, 18, 'zaun'], [300, 1350, 306, 1500, 18, 'zaun'], [440, 1330, 640, 1336, 18, 'zaun'], [110, 1030, 300, 1036, 18, 'zaun'], [440, 1100, 640, 1106, 18, 'zaun'], [430, 1890, 490, 1920, 20, 'karren'], [300, 1220, 350, 1250, 22, 'holz'], [430, 1620, 480, 1650, 22, 'holz'],
      [300, 2280, 322, 2350, 26, 'pferd'], [250, 2284, 272, 2352, 26, 'pferd'], [470, 2270, 560, 2310, 30, 'lkw'], ...TANNEN.map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'tanne']),
    ],
  },
  held: { x: 130, y: 2280, a: -1.57, tracht: 'balte' },
  lampen: [[210, 1506, 22, .5, 130], [512, 2256, 26, .7, 260, 1]],
  gruppen: {
    marta: [{ id: 'marta', tracht: 'marta' }], h0: [{ id: 'alte', tracht: 'baeuerin', v0: 78 }, { id: 'opa', tracht: 'alter', v0: 74 }],
    h1: [{ id: 'mutter', tracht: 'baeuerin', laut: 13, weit: 190, stumm: 'dorf_still', ruft: ['(Das Kind weint)', '(Das Kind weint)', 'Klusu, klusu …'] }, { id: 'bub', tracht: 'kind', klein: 1 }],
    h3: [{ id: 'bauer', tracht: 'pelz' }, { id: 'kuh', tracht: 'kuh', laut: 9, weit: 210, zaehlt: 0 }], h4: [{ id: 'maedchen', tracht: 'kind', klein: 1 }, { id: 'bruder', tracht: 'erwin0', klein: 1 }],
  },
  trupps: {
    dorfstrasse: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 380, y: 1960, a: -1.57, rund: 1, pfad: [[380, 1290, 3], [380, 1990, 3]] }, { waffe: 'enfield', tracht: 'freikorps', x: 402, y: 1980, a: -1.57, rund: 1, pfad: [[402, 1300, 3], [400, 2010, 3]] }],
    waldrand: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 640, y: 690, a: 3.14, rund: 1, pfad: [[130, 700, 4], [640, 690, 4]] }],
    lager: [{ id: 'dietz', waffe: 'knueppel', tracht: 'hauptmann', fried: 1, fix: 1, schwenk: .4, x: 440, y: 2250, a: .2 }, { waffe: 'enfield', tracht: 'freikorps', fried: 1, fix: 1, schwenk: .3, x: 590, y: 2290, a: 3 }, { waffe: 'enfield', tracht: 'freikorps', fix: 1, schwenk: .8, x: 330, y: 2220, a: -1.9 }],
    brenner: [{ waffe: 'laterne', licht: 1, tracht: 'freikorps', x: 400, y: 2200, a: -1.57, pfad: [[330, 1850, 9], [430, 1790, 9], [330, 1540, 9], [440, 1440, 9], [330, 1130, 9], [430, 1060, 60]] }, { waffe: 'enfield', tracht: 'freikorps', x: 380, y: 2220, a: -1.57, pfad: [[310, 1870, 9], [450, 1814, 9], [310, 1570, 9], [450, 1480, 9], [310, 1180, 9], [420, 1080, 60]] }],
  },
  arbeit: [
    ...[0, 1, 3, 4].map(i => ({ id: 'zu' + i, x: TUEREN[i][0], y: TUEREN[i][1], r: 32, dauer: 1.8, takt: .6, laut: 105, knopf: 'KLOPFEN', b: 'klopfen', wenn: `nicht dorf_marta & nicht brand${i}` })), { id: 'k2', x: 200, y: 1512, r: 34, dauer: 1.8, takt: .6, laut: 105, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht brand2' },
    ...[0, 1, 3, 4, 5].map(i => ({ id: 'k' + i, x: TUEREN[i][0], y: TUEREN[i][1], r: 32, dauer: 1.8, takt: .6, laut: 90, knopf: 'KLOPFEN', b: 'klopfen', wenn: `merk dorf_marta & nicht brand${i}` })),
  ],
  dinge: [],
  ablauf: [
    { id: 'los', wann: ['zeit 0.6'], tu: ['ziel Klopfen, bevor das Benzin kommt', 'ende 200,1512 bis zu dem Haus mit Licht', 'rein dorfstrasse', 'rein waldrand', 'rein lager', 'tipp gehen'] },
    { id: 'plan', wann: ['seit los 4'], tu: ['sag held Sechs Häuser. Ich kann kein Wort Lettisch. In einem brennt noch Licht.'] }, { id: 'klopf', wann: ['seit los 11'], tu: ['tipp klopfen'] },
    ...[0, 1, 3, 4].map(i => ({ id: 'zu' + i, wann: ['getan zu' + i], tu: ['sag held Sie verstehen mich nicht. Ich brauche jemanden, der Deutsch kann.', 'tipp licht'] })),
    { id: 'schule', wann: ['getan k2'], tu: ['merk dorf_marta', 'kommt marta 200 1518', 'blatt marta'] },
    { id: 'weiter', wann: ['seit schule 0.2'], tu: ['punkt', 'ziel Von Tür zu Tür, dann in den Wald', 'ende 700 bis zum Waldrand', 'tipp fuehren'] },
    { id: 'auf0', wann: ['getan k0'], tu: ['kommt h0 258 1812', 'sag marta Zwei Alte. Sie wollen das Bettzeug mitnehmen. Ich habe nein gesagt.'] }, { id: 'auf1', wann: ['getan k1'], tu: ['kommt h1 492 1752', 'blatt kind'] },
    { id: 'auf3', wann: ['getan k3'], tu: ['kommt h3 492 1416', 'sag marta Er geht nicht ohne die Kuh. Fragen Sie nicht. Er geht nicht ohne die Kuh.'] }, { id: 'auf4', wann: ['getan k4'], tu: ['kommt h4 278 1112', 'sag marta Nur die Kinder. Der Vater ist seit August nicht zurückgekommen.'] },
    { id: 'auf5', wann: ['getan k5'], tu: ['blatt alt'] },
    { id: 'wald', wann: ['oben 600', 'gefolge 1'], tu: ['zug hin 380 250', 'sag marta Uz mežu! Ātri, ātri!', 'tipp zurueck', 'punkt'], oft: 5 },
    { id: 'zurueck', wann: ['seit wald 3'], tu: ['ziel Noch einmal zurück? Oder weiter in den Wald', 'ende 130 bis zum Moor hinter dem Wald'] },
    { id: 'benzin', wann: ['seit los 118'], tu: ['rein brenner', 'sag dietz Fertig getrunken! Kanister auf!'] },
    ...[[0, 140], [1, 154], [2, 178], [3, 194], [4, 220], [5, 236]].map(([i, t]) => ({ id: 'b' + i, wann: ['seit los ' + t], tu: ['brennt ' + i, 'merk brand' + i, ...(i === 0 ? ['sag held Das erste Haus. Jetzt geht es schnell.', 'tipp brand', 'lampe 1 aus'] : i === 2 ? ['lampe 0 aus'] : [])] })),
    { id: 'heimwald', wann: ['nah 380 130 60', 'heil 1'], tu: ['aus wald'] }, { id: 'allein', wann: ['nah 380 130 60', 'seit los 20'], tu: ['aus allein'] },
    { id: 'verlust', wann: ['war verloren'], tu: ['merk dorf_verloren'] },
  ],
  tipps: {
    gehen: ['Hinter Heuhaufen und Zäunen bleiben. Die Streife auf der Straße hat eine Laterne, sie sieht nur, was davor liegt.', 'Hinter Heuhaufen und Zäunen bleiben. Die Streife auf der Straße hat eine Laterne, sie sieht nur, was davor liegt.'],
    klopfen: ['An der Tür KLOPFEN. Das hört man auch auf der Straße, also warte, bis die Streife vorbei ist.', 'An der Tür mit E klopfen. Das hört man auch auf der Straße, also warte, bis die Streife vorbei ist.'], licht: ['In dem Haus auf der linken Seite, in der Mitte, brennt noch Licht.', 'In dem Haus auf der linken Seite, in der Mitte, brennt noch Licht.'],
    fuehren: ['Sie gehen in deiner Spur. WARTET lässt sie hinter einem Heuhaufen stehen, KOMMT holt sie ab.', 'Sie gehen in deiner Spur. Mit Q warten sie, mit Q kommen sie wieder.'], zurueck: ['Die sind in Sicherheit. Du kannst noch einmal zurück, solange die Häuser stehen.', 'Die sind in Sicherheit. Du kannst noch einmal zurück, solange die Häuser stehen.'],
    brand: ['Es brennt. Im Feuerschein sieht man dich weiter als vorher.', 'Es brennt. Im Feuerschein sieht man dich weiter als vorher.'],
  },
  ausgaenge: ['wald', 'allein', 'gefasst'], tafel: { gefasst: ['Erwischt', '„Wieland! Wo willst du denn hin?“ Dietz lacht. Er hat einen Fotoapparat dabei.'] }, ende: { y: 1512, t: 'an der Tür' },
  bericht(S, w, aus) { if (S.leute.some(m => m.id === 'kuh' && m.heil)) w.dorf_kuh = 1; if (aus !== 'wald') for (const k of ['dorf_marta', 'dorf_kuh', 'dorf_kind']) delete w[k]; else w.dorf_gewarnt = 1; },
  rufen: { horch: ['Wer da?', 'Hast du das gehört?', 'Ein Hund, oder?'], alarm: ['Da läuft einer!', 'Stehen bleiben!', 'He! Da ist wer!'], verloren: ['Weg ist er.', 'Lass. Die laufen uns nicht davon.'] },
  rufe: { alarm: ['held: In den Wald! Los!', 'marta: Ātri!'], entkommen: ['held: Er hat mein Gesicht nicht gesehen. Hoffentlich.'], verloren: ['held: Sie haben jemanden. Ich höre es.', 'marta: Nicht umdrehen. Bitte. Nicht umdrehen.'] },
  szenen: {
    marta: `
@ klasse nacht | marta19 l nah +lampe angst | du r nah
> Die Tür geht einen Spalt auf. Dahinter steht eine Frau mit einer Lampe, und hinter ihr hängt eine Landkarte an der Wand. Es ist die Schule.
marta19: Ich spreche Deutsch. Ich habe Schiller gelesen. Was wollen Sie?
held: In einer Stunde brennen hier alle Häuser. Sie müssen in den Wald, jetzt.
> Sie sieht auf deine Uniform. Es ist dieselbe, die sie seit dem Sommer sieht.
?? „Warum sollen sie einem von denen glauben?“, fragt sie. Was sagst du?
? „Weil ich allein hier bin.“ -> allein
? Du nimmst die Mütze mit dem Abzeichen ab und wirfst sie ins Gras. {dorf_muetze} -> muetze
:allein
> Sie sieht an dir vorbei auf den Weg. Er ist leer. Das ist kein Beweis, aber es ist das Beste, was du hast.
-> los
:muetze
> Sie hebt die Mütze auf und legt sie auf einen Zaunpfahl. „Die findet man sonst“, sagt sie. „Und dann sucht man Sie.“
:los
marta19: Es sind noch fünf Häuser. Ich rufe durch die Tür, und Sie klopfen. Bei Ihnen klingt es, als ob Sie das Recht dazu hätten.`,
    kind: `
@ stube nacht | marta19 ml nah | lettin l nah angst | du r nah
> Eine Frau mit einem Säugling im Tuch und einem Jungen an der Hand. Der Kleine schläft. Noch.
marta19: Wenn er weint, hören sie uns alle.
?? Auf dem Tisch steht ein Fläschchen mit Mohnsaft, den gibt man hier gegen Zahnweh. Marta sieht dich an. Was sagst du?
? „Ein Tropfen auf ein Tuch, zum Lutschen.“ {dorf_still, dorf_kind} -> mohn
? „Nein. Wir gehen eben schneller.“ -> nein
:mohn
> Die Frau zögert, dann tut sie es. Nach einer Weile legt sie das Ohr an seinen Mund. Das macht sie auf dem ganzen Weg, alle zwanzig Schritte.
-> ende
:nein
> Die Frau versteht das Nein und nickt dir zu. Sie bindet das Tuch enger.`,
    alt: `
@ stube nacht +tisch | greis19 l | du r nah
> Die Tür ist gar nicht verschlossen. Am Tisch sitzt ein Mann, der älter ist als das Haus. Er hat drei Gläser hingestellt.
marta19: Er sagt, 1905 waren die Kosaken da. 1915 die Deutschen. Im Januar die Roten. Er sagt, er ist jedes Mal sitzen geblieben, und jedes Mal ist das Haus stehen geblieben.
held: Diesmal nicht.
marta19: Das habe ich ihm gesagt. Er fragt, ob Sie mit ihm trinken.
?? Er hat schon eingeschenkt. Was tust du?
? Trinken und noch einmal bitten. -> trinkt
? Gehen. Draußen warten die anderen. -> geht
:trinkt
> Es schmeckt nach Kümmel. Er hört dir zu, bis zum Ende, höflich. Dann schiebt er dir den Schemel hin, als wärst du derjenige, der bleiben sollte.
-> ende
:geht
> Er hebt das Glas trotzdem, auf dich oder auf die Tür. Marta macht sie leise hinter euch zu.`,
  },
};

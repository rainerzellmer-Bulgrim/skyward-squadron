/* ===== Einsatz „Von Tür zu Tür“, Berlin-Moabit, Nacht vom 26. auf den 27. Februar 1943 =====
   Belegt: Am 27. Februar 1943 verhafteten Gestapo, SS und Polizei in Berlin über 8.000 jüdische Menschen, die meisten an ihren Arbeitsplätzen in der Rüstung, andere zu Hause oder auf der Straße. Vorher warnten Kollegen, Vorarbeiter und in einem Fall sogar ein Polizist. Rund 4.000 entkamen zunächst, mehr als die Hälfte von ihnen wurde später gefasst.
   Seit April 1942 musste an jeder jüdischen Wohnung ein schwarzer Stern auf weißem Papier kleben. Wohnungen, aus denen Menschen deportiert worden waren, versiegelte die Gestapo.
   Erfunden: diese Häuser, alle Namen, der Luftschutzwart Zoch, der Wachtmeister Grabowski und die drei Verstecke.
   Es gibt mehr Menschen als Plätze (acht wollen mit, sechs passen). Das ist Absicht, und kein Weg wird als der richtige gelobt. Was um sechs geschieht, sieht man nicht, man hört davon.
   Karte: unten die Jagowstraße, dann die Vorderhäuser mit ihren Fluren, drei Höfe, die Quergebäude, oben die Querstraße mit der Kneipe. */
const flur43_ = (x, y0, y1) => [[x, y0, x + 80, y1]], alt43_ = (tracht, x, y, a, o = {}) => ({ waffe: 'knueppel', tracht, x, y, a, ...o });
const RUF43 = { marcus: ['edith', 'peter'], baer: ['baer', 'baerin', 'mirjam'], wolff: ['wolff', 'wolffin'], levy: ['levy'] };
EINSAETZE.tueren = {
  id: 'tueren', name: 'Von Tür zu Tür', ort: 'Berlin-Moabit, Jagowstraße', wann: '27. Februar 1943, zwei Uhr früh', mond: [.27, .46, 230], ohne: 3, tarn: 1, scharf: .55, fang: 'gefasst', wurf: { n: 'Kohle' }, flucht: 'Gesehen! In den Hof, ins Dunkle', gruppenwort: ['Bei dir', 'in Sicherheit'], laut: '',
  zaehl: { wer: 'held', kopf: 'Es ist', bis: 9, takt: 28, worte: [['zwei Uhr', '', ''], ['halb drei', '', ''], ['drei Uhr', '', ''], ['halb vier', '', ''], ['vier Uhr', 'held', 'Vier. Noch zwei Stunden.'], ['halb fünf', '', ''], ['fünf Uhr', 'held', 'Oben geht das erste Licht an. Frühschicht.'], ['halb sechs', 'held', 'Irgendwo laufen Motoren warm. Viele.'], ['sechs Uhr', '', ''], ['sechs Uhr', '', '']] },
  karte: {
    w: 900, h: 1640, saat: 2702, wellen: [[190, 1], [64, .6], [21, .4]],
    pflaster: [[0, 150, 900, 330], [0, 1290, 900, 1470], [12, 560, 888, 1000]], dielen: [...flur43_(130, 346, 560), ...flur43_(410, 330, 560), ...flur43_(700, 346, 560), ...flur43_(130, 1000, 1290), ...flur43_(410, 1000, 1278), ...flur43_(700, 1000, 1290)],
    stufen: [[176, 1040, 210, 1112], [410, 1040, 444, 1112], [176, 372, 210, 444]], kohle: [[752, 634, 22, 9], [742, 742, 15, 6]],
    kasten: [
      /* Querstraße: Häuser gegenüber, die Kneipe mit der Kegelbahn im Keller */
      [0, 0, 600, 150, 60, 'haus'], [680, 0, 900, 150, 60, 'haus'], [600, 0, 680, 70, 60, 'haus'], [614, 62, 666, 70, 60, 'kneipe43'], [230, 176, 256, 202, 40, 'saeule'], [404, 156, 416, 168, 50, 'laterne43'], [780, 156, 792, 168, 50, 'laterne43'], [60, 268, 166, 312, 24, 'auto34'],
      /* Quergebäude 18, 19, 20 */
      [0, 330, 130, 560, 60, 'haus'], [210, 330, 410, 560, 60, 'haus'], [490, 330, 700, 560, 60, 'haus'], [780, 330, 900, 560, 60, 'haus'], [130, 330, 210, 346, 60, 'haus'], [700, 330, 780, 346, 60, 'haus'],
      [130, 440, 137, 492, 60, 'siegel43', 0, 'l'], [483, 420, 490, 472, 60, 'stern43', 0, 'r'], [700, 420, 707, 472, 60, 'stern43', 0, 'l'],
      /* Drei Höfe */
      [0, 560, 12, 1000, 30, 'mauer'], [888, 560, 900, 1000, 30, 'mauer'], [294, 560, 306, 636, 30, 'mauer'], [294, 706, 306, 1000, 30, 'mauer'], [594, 560, 606, 856, 30, 'mauer'], [594, 926, 606, 1000, 30, 'mauer'],
      [12, 720, 113, 880, 44, 'schuppen'], [113, 780, 120, 826, 44, 'wtuer'], [134, 700, 166, 760, 22, 'sarg43'], [20, 900, 60, 984, 22, 'holz'], [204, 612, 274, 618, 20, 'stange'], [214, 954, 284, 988, 24, 'kiste'], [222, 830, 240, 848, 60, 'baum'],
      [440, 770, 462, 792, 60, 'baum'], [312, 900, 360, 934, 24, 'kiste'], [536, 584, 586, 622, 24, 'kiste'], [510, 716, 570, 756, 20, 'karren'], [326, 590, 336, 600, 30, 'stange'], [540, 950, 588, 990, 24, 'kiste'],
      [799, 596, 888, 800, 44, 'schuppen'], [792, 666, 799, 714, 44, 'wtuer'], [626, 676, 676, 768, 26, 'karren'], [820, 930, 880, 984, 24, 'kiste'], [632, 580, 690, 606, 24, 'kiste'],
      /* Vorderhäuser 18, 19, 20 */
      [0, 1000, 130, 1290, 60, 'haus'], [210, 1000, 410, 1290, 60, 'haus'], [490, 1000, 700, 1290, 60, 'haus'], [780, 1000, 900, 1290, 60, 'haus'], [410, 1278, 490, 1290, 60, 'wtuer'],
      [130, 1150, 137, 1202, 60, 'stern43', 0, 'l'], [483, 1176, 490, 1228, 60, 'wtuer'], [773, 1130, 780, 1182, 60, 'stern43', 0, 'r'],
      /* Jagowstraße */
      [0, 1470, 900, 1640, 60, 'haus'], [270, 1302, 282, 1314, 50, 'laterne43'], [610, 1302, 622, 1314, 50, 'laterne43'], [520, 1406, 626, 1450, 24, 'auto34'], [326, 1420, 352, 1446, 40, 'saeule'],
    ],
  },
  held: { x: 56, y: 1372, a: 0, tracht: 'held43b' },
  lampen: [[170, 1020, 50, .3, 190], [450, 1020, 50, .3, 190], [740, 1020, 50, .3, 190], [170, 520, 50, .24, 170], [450, 440, 50, .26, 180], [740, 520, 50, .24, 170], [640, 96, 40, .22, 130]],
  gruppen: {
    marcus: [{ id: 'edith', tracht: 'edith43' }, { id: 'peter', tracht: 'peter43', klein: 1, laut: 12, weit: 175, stumm: 'tueren_tablette_', ton: 'husten', ruft: ['(Peter hustet)', '(Peter hustet in den Ärmel)'] }],
    baer: [{ id: 'baer', tracht: 'baer43' }, { id: 'baerin', tracht: 'baerin43' }, { id: 'mirjam', tracht: 'mirjam43', klein: 1 }],
    wolff: [{ id: 'wolff', tracht: 'wolff43', v0: 78 }, { id: 'wolffin', tracht: 'wolffin43', v0: 72 }], levy: [{ id: 'levy', tracht: 'levy43' }],
  },
  trupps: {
    streife: [alt43_('schupo43', 420, 1380, 0, { rund: 1, pfad: [[850, 1376, 2.4], [90, 1384, 2.4]] })],
    nord: [alt43_('schupo43', 120, 236, 0, { rund: 1, pfad: [[820, 238, 2.2], [110, 232, 2.6]] })], grab: [alt43_('schupo43', 530, 176, 1.57, { id: 'grabowski', fried: 1, fix: 1, schwenk: .5 })],
    wart: [alt43_('wart43', 466, 1202, 3.14, { id: 'zoch', waffe: 'laterne', licht: 1, rund: 1, pfad: [[450, 1120, 0], [450, 950, 2.4], [388, 836, 1.6], [386, 676, 1], [248, 672, 2], [176, 940, 2.4], [248, 672, .4], [386, 676, .6], [560, 890, .6], [690, 892, 2.4], [560, 890, .4], [450, 950, 1.4], [450, 1190, 5]] })],
    fruehschicht: [alt43_('arbeiter43', 740, 1010, 1.57, { fried: 1, geht: 1, pfad: [[740, 1320, .6], [880, 1330, 1]] }), alt43_('arbeiterin43', 450, 520, -1.57, { fried: 1, geht: 1, pfad: [[450, 300, .4], [30, 280, 1]] }), alt43_('arbeiter43', 170, 1010, 1.57, { fried: 1, geht: 1, pfad: [[170, 1330, .6], [20, 1330, 1]] })],
  },
  arbeit: [
    { id: 'marcus', x: 152, y: 1176, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' },
    { id: 'justiz', x: 192, y: 1092, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' }, { id: 'baruch', x: 428, y: 1092, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' }, { id: 'levy', x: 192, y: 424, r: 32, dauer: 2.8, takt: .7, laut: 55, knopf: 'HINAUFGEHEN', b: 'heben' },
    { id: 'wolff', x: 758, y: 1156, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' }, { id: 'simon', x: 468, y: 446, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen' },
    { id: 'baerzu', x: 722, y: 446, r: 34, dauer: 1.8, takt: .6, laut: 85, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'nicht tueren_zeichen_' }, { id: 'baer', x: 722, y: 446, r: 34, dauer: 2.6, takt: .6, laut: 85, knopf: 'DREIMAL, EINMAL', b: 'klopfen', wenn: 'merk tueren_zeichen_' },
    { id: 'mewes', x: 140, y: 803, r: 34, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht mewes_voll_' }, { id: 'lehnert', x: 774, y: 690, r: 34, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht lehnert_voll_' }, { id: 'wirt', x: 640, y: 96, r: 38, dauer: 1.6, takt: .6, laut: 70, knopf: 'KLOPFEN', b: 'klopfen', wenn: 'gefolge 1 & nicht wirt_voll_' },
    { id: 'heim', x: 40, y: 1372, r: 34, dauer: 1.2, takt: .6, laut: 0, knopf: 'NACH HAUSE', b: 'heben', wenn: 'merk tueren_eine_' },
  ],
  dinge: [{ art: 'kohle', x: 752, y: 662, n: 3, t: 'kohle' }],
  ablauf: [
    { id: 'los', wann: ['zeit .6'], tu: ['ziel Nummer 18, unten links: Edith Marcus', 'ende 152,1176 bis zur Tür', 'rein streife', 'rein nord', 'rein grab', 'tipp gehen'] }, { id: 'l1', wann: ['seit los 2.4'], tu: ['sag held Sieben Namen. Drei Häuser, vorn und hinten. Um sechs ist es zu spät.'] }, { id: 'uhr', wann: ['seit los 7'], tu: ['zaehl an', 'tipp uhr'] },
    { id: 'stern', wann: ['nah 170 1240 60'], tu: ['tipp stern'] }, { id: 'zoch', wann: ['zahl 1', 'merk tueren_eine_'], tu: ['rein wart', 'tipp wart'] }, { id: 'zochtuer', wann: ['nah 456 1200 56'], tu: ['sag held Kein Stern. „Zoch, Luftschutzwart.“ Hier bestimmt nicht.'] },
    /* Türen */
    { id: 'marcus', wann: ['getan marcus'], tu: ['blatt edith', 'merk tueren_eine_'] }, { id: 'marcus2', wann: ['merk mit_marcus_'], tu: ['kommt marcus 152 1180', 'punkt', 'ziel Von Tür zu Tür. Und dann: wohin?', 'ende 140,803 zur Tischlerei', 'tipp fuehren'] },
    { id: 'justiz', wann: ['getan justiz'], tu: ['blatt jurist', 'merk tueren_eine_'] }, { id: 'baruch', wann: ['getan baruch'], tu: ['blatt baruch', 'merk tueren_eine_'] },
    { id: 'levy', wann: ['getan levy'], tu: ['blatt levy', 'merk tueren_eine_'] }, { id: 'levy2', wann: ['merk mit_levy_'], tu: ['kommt levy 192 440'] },
    { id: 'wolff', wann: ['getan wolff'], tu: ['blatt wolff', 'merk tueren_eine_'] }, { id: 'wolff2', wann: ['merk mit_wolff_'], tu: ['kommt wolff 752 1170', 'punkt'] },
    { id: 'simon', wann: ['getan simon'], tu: ['blatt simon', 'merk tueren_eine_'] }, { id: 'siegel', wann: ['nah 152 466 40'], tu: ['sag held Ein Papierstreifen quer über den Spalt, mit Adler. „Fränkel“ steht noch auf der Liste.'] },
    { id: 'baerzu', wann: ['getan baerzu'], tu: ['sag held Unter der Tür geht das Licht aus. Sie machen nicht auf.', 'tipp zeichen'] }, { id: 'baer', wann: ['getan baer'], tu: ['blatt baer', 'merk tueren_eine_'] }, { id: 'baer2', wann: ['merk mit_baer_'], tu: ['kommt baer 726 456', 'punkt'] },
    /* Verstecke */
    ...[['mewes', 134, 803, 'marcus wolff levy'], ['lehnert', 776, 690, 'levy'], ['wirt', 640, 88, 'baer marcus wolff levy']].flatMap(([o, x, y, gs]) => [{ id: o + '0', wann: ['getan ' + o], tu: ['blatt ' + o, 'nochmal ' + o], oft: .4 }, ...gs.split(' ').map(g => ({ id: `${o}_${g}`, wann: [`merk ${o}_${g}_`], tu: [`bring ${g} ${x} ${y}`, `vergiss mit_${g}_`, 'punkt'] }))]),
    ...Object.entries(RUF43).flatMap(([g, ids]) => ids.map(i => ({ id: 'weg_' + i, wann: ['fort ' + i, `merk mit_${g}_`], tu: [`mitgefangen ${g}`, `vergiss mit_${g}_`, 'merk tueren_verloren'] }))),
    { id: 'lauf', wann: ['gesehen', 'dabei marcus'], tu: ['sag edith Peter, lauf!'] }, { id: 'lauf2', wann: ['gesehen', 'dabei wolff'], tu: ['sag wolff Geh, Lore. Geh vor mir. Vor mir!'] },
    { id: 'lang', wann: ['merk tueren_lang_'], tu: ['zaehl +1', 'vergiss tueren_lang_'], oft: .4 },
    { id: 'schupo', wann: ['nah 530 176 104'], tu: ['blatt schupo'] }, { id: 'wegsehen', wann: ['merk nord_weg_'], tu: ['fort nord', 'sag grabowski Müller! Komm mal mit um die Ecke. Hast du Feuer?'] }, { id: 'wegsehen2', wann: ['seit wegsehen 4'], tu: ['fort grab'] },
    { id: 'heimtipp', wann: ['zahl 5'], tu: ['tipp heim'] }, { id: 'heim', wann: ['getan heim'], tu: ['blatt heim', 'nochmal heim'], oft: .4 }, { id: 'heim2', wann: ['merk tueren_aus_'], tu: ['aus morgen'] },
    { id: 'schicht', wann: ['zahl 6'], tu: ['rein fruehschicht', 'mond .52'] },
    { id: 'sechs', wann: ['zahl 8', 'gefolge 1'], tu: ['merk sechs_', 'blatt sechs'] }, { id: 'sechs2', wann: ['merk sechs_'], tu: ['aus morgen'] }, { id: 'sechs3', wann: ['zahl 8'], tu: ['aus morgen'] },
  ],
  tipps: {
    gehen: ['Linker Daumen: gehen. Ganz ausgezogen rennst du, und das hallt in den Höfen. Der Schupo auf der Straße dreht am Ende um.', 'W A S D: gehen. Mit Umschalt rennst du, und das hallt in den Höfen. Der Schupo auf der Straße dreht am Ende um.'],
    uhr: ['Rechts oben steht die Zeit. Jedes Gespräch kostet welche. Um sechs kommen die Lastwagen.', 'Rechts oben steht die Zeit. Jedes Gespräch kostet welche. Um sechs kommen die Lastwagen.'],
    stern: ['An den Türen, die du suchst, klebt ein schwarzer Stern auf weißem Papier. Das müssen sie so. Wo Stufen sind, geht es hinauf zu den anderen.', 'An den Türen, die du suchst, klebt ein schwarzer Stern auf weißem Papier. Das müssen sie so. Wo Stufen sind, geht es hinauf zu den anderen.'],
    wart: ['Zoch macht seine Runde: durch das mittlere Haus, durch alle drei Höfe. Seine Lampe siehst du früher als er dich. HINLEGEN hinter den Kästen, oder in einem Flur warten.', 'Zoch macht seine Runde: durch das mittlere Haus, durch alle drei Höfe. Seine Lampe siehst du früher als er dich. Mit der Leertaste ducken, oder in einem Flur warten.'],
    fuehren: ['Sie gehen in deiner Spur. WARTET lässt sie stehen, KOMMT holt sie ab. Plätze: Tischler im Hof von 18 (zwei), Kohlen im Hof von 20 (einer), Kegelbahn an der Querstraße (drei).', 'Sie gehen in deiner Spur, mit Q warten sie oder kommen wieder. Plätze: Tischler im Hof von 18 (zwei), Kohlen im Hof von 20 (einer), Kegelbahn an der Querstraße (drei).'],
    zeichen: ['Hier braucht man ein Zeichen. Vorn in Nummer 18, die Treppe hinauf, wohnt einer, der alle im Haus kennt.', 'Hier braucht man ein Zeichen. Vorn in Nummer 18, die Treppe hinauf, wohnt einer, der alle im Haus kennt.'],
    heim: ['Wo du hergekommen bist, unten links an der Straße, kannst du NACH HAUSE gehen, allein oder mit denen, die noch bei dir sind.', 'Wo du hergekommen bist, unten links an der Straße, kannst du nach Hause gehen, allein oder mit denen, die noch bei dir sind.'],
    kohle: ['Ein paar Briketts, zum Werfen. Wo es poltert, sieht Zoch nach.', 'Ein paar Briketts, zum Werfen. Wo es poltert, sieht Zoch nach.'],
  },
  ausgaenge: ['morgen', 'gefasst'], tafel: { gefasst: ['Die Lampe im Gesicht', '„Na, wen haben wir denn da?“, sagt jemand hinter der Lampe. „Wohnen Sie hier?“'] }, ende: { x: 152, y: 1176, t: 'bis zur Tür' },
  stimmen: { edith: ['Edith Marcus'], peter: ['Peter'], baer: ['Martin Baer'], baerin: ['Grete Baer'], mirjam: ['Mirjam'], wolff: ['Herr Wolff'], wolffin: ['Frau Wolff'], levy: ['Kurt Levy'], grabowski: ['Grabowski'], zoch: ['Zoch'] },
  zahlen: S => ({ heil: S.heil || 0, tueren: ['marcus', 'justiz', 'baruch', 'levy', 'wolff', 'simon', 'baer'].filter(i => S.getan[i] !== undefined).length }),
  bericht(S, w, aus) { if (aus !== 'morgen') for (const k of Object.keys(w)) if (k.startsWith('tueren_') && k !== 'tueren_brief') delete w[k]; },
  rufen: { horch: ['Ist da wer?', 'Wer hat da Licht?', 'Hallo?'], alarm: ['Halt! Stehen bleiben!', 'He! Ausweis!', 'Da laufen welche!'], bombe: ['Was poltert da?'], verloren: ['Ratten.', 'Na wartet.'] },
  rufe: { alarm: ['held: Weg hier. In den Hof.', 'held: Nicht stehen bleiben!'], entkommen: ['held: Er hat uns verloren. Leise jetzt.'], verloren: ['held: Sie haben jemanden. Weiter. Es hilft keinem, wenn wir stehen bleiben.'] },
  szenen: {
    edith: `
@ treppe nacht | edith43 l nah angst | peter43 ml | du r nah mantel
> Nach dem zweiten Klopfen geht die Tür eine Handbreit auf. Edith Marcus arbeitet bei Osram am Band, seit zwei Jahren, für die Hälfte vom Lohn.
edith43 (angst): Ist etwas im Werk?
held: Heute früh um sechs. Sie holen alle. Aus den Betrieben, und wen sie dort nicht finden, von zu Hause.
edith43: Aber wir sind doch kriegswichtig. Das steht auf einem Schein. Mit Stempel.
> Hinter ihr steht ihr Sohn, sechs Jahre alt, im Mantel. Er schläft seit Wochen im Mantel, damit es schnell geht, wenn es schnell gehen muss.
peter43: Mama, ist es jetzt so weit?
?? Sie sieht dich an und wartet, dass jemand weiß, was man jetzt tut. Was sagst du?
? „Ziehen Sie sich an. Ich weiß einen Platz.“ {mit_marcus_} -> mit
? „Haben Sie jemanden, zu dem Sie können?“ {mit_marcus_, tueren_britz_} -> frag
:mit
> Sie braucht keine zwei Minuten. Den Stern trennt sie im Stehen ab und legt ihn unter die Zuckerdose, als käme sie wieder.
-> ende
:frag
edith43: Eine Kollegin, in Britz. Immer, hat sie gesagt, wenn etwas ist. Aber das sagt man so.
> Um diese Zeit fährt keine Bahn, und mit einem Kind geht man nicht zu Fuß durch die halbe Stadt. Sie schreibt dir die Adresse trotzdem auf. Dann trennt sie den Stern ab und legt ihn unter die Zuckerdose.`,
    jurist: `
@ salon nacht | jurist43 l nah | koffer 50 86 s90 | du r nah mantel
> Dritter Stock. Er macht sofort auf, in Anzug und Krawatte. „Justizrat Löwenherz“ steht unter dem Stern an der Tür, und seit 1938 steht davor der Name Israel, den ihm keiner gegeben hat, der ihn kannte. Neben dem Stuhl steht ein gepackter Koffer.
jurist43: Sie sind kein Beamter. Beamte klopfen nicht zweimal.
held: Um sechs kommen sie. Zu allen.
jurist43: Wie viele Plätze haben Sie?
held: Sechs.
jurist43: Und wie viele Namen?
> Du musst nicht antworten. Er war fünfunddreißig Jahre am Kammergericht, er sieht, wenn einer rechnet.
jurist43: Dann ist das entschieden. Ich bin vierundsiebzig. Geben Sie meinen jemandem mit Knien. Und hinten bei Baers klopfen Sie dreimal, Pause, einmal. Sonst machen sie nicht auf. Das Zeichen ist von mir.
> Er nimmt einen Umschlag vom Tisch. „An meine Tochter in Haifa. Nach dem Krieg. Die Marke müssten Sie auslegen, ich weiß nicht, welche es dann gibt.“
?? Er hält dir den Umschlag hin. Was tust du?
? Den Brief nehmen und gehen. {tueren_zeichen_, tueren_brief} -> brief
? „Kommen Sie mit. Ich finde einen siebten Platz.“ Das kostet Zeit. {tueren_zeichen_, tueren_brief, tueren_lang_} -> mit
:brief
jurist43 (froh): Machen Sie unten bitte leise. Herr Zoch hat einen leichten Schlaf und ein schweres Gemüt.
-> ende
:mit
> Du redest, und er hört zu, höflich, bis zum Schluss. Das hat er gelernt.
jurist43: Das glaube ich Ihnen sogar. Dann geben Sie den siebten auch jemand anderem. Ich verstecke mich nicht. Ich habe nichts getan. Das soll wenigstens einer von uns einmal laut sagen.
> Er steckt dir den Brief in die Manteltasche und klopft zweimal darauf.`,
    baruch: `
@ kueche nacht +tisch | hanna43 l nah | ilse43 ml | du r nah mantel
> Zweiter Stock, zwei Schwestern, siebzehn und neunzehn. Sie sind wach, und auf dem Küchentisch liegt eine Rasierklinge.
hanna43: Wir wissen es schon. Im Werk haben sie gestern die Tore gestrichen und Lastwagen bestellt. Man streicht nicht im Februar.
> Ilse trennt den Stern vom Mantel, Faden für Faden. Wenn man reißt, sieht man den Rand, und ein Rand ist so gut wie ein Stern.
ilse43: Wir fahren mit der ersten Bahn, zwischen der Frühschicht. In der schwedischen Kirche ist ein Pfarrer, der fragt nicht.
hanna43: Aber Mutter hat Nachtschicht. Bei Osram, bis sechs. Sie weiß es nicht.
> Bis sechs. Das sagt keine von beiden noch einmal.
?? Hanna fragt: „Wenn wir jetzt gehen, wer sagt es ihr?“ Was sagst du?
? „Ich. Ich stehe um sechs am Tor.“ {tueren_baruch, tueren_tor} -> tor
? „Sie würde wollen, dass ihr geht.“ {tueren_baruch} -> geht
:tor
> Ilse beschreibt sie dir: klein, grünes Kopftuch, sie geht immer als Letzte, weil sie noch die Kittel zusammenlegt.
-> ende
:geht
hanna43: Das weiß ich. Deshalb ist es ja so schlimm.
> Sie nehmen zwei Handtaschen und keinen Koffer. Mit Koffer sieht man aus wie jemand, der wegwill.`,
    levy: `
@ stube nacht | levy43 l nah | du r nah mantel
> Hinterhaus, vierter Stock, eine Kammer unter dem Dach. Kurt Levy ist dreiundzwanzig und schaufelt für die Reichsbahn Schotter. Er sitzt angezogen auf dem Bett.
levy43: Schritte, die ich nicht kenne. Ich hab gedacht, das seid schon ihr. Also die.
held: Die kommen um sechs.
levy43: Dann hab ich ja noch Zeit für eine Zigarette, sagt der Mann vor der Wand. Entschuldigung. Ich mach Witze, wenn mir schlecht ist.
?? Er steht auf. „Und jetzt?“, fragt er. „Wohin geht so jemand wie ich?“ Was sagst du?
? „Hinter die Kohlen. Es ist eng, aber es ist einer Platz.“ {mit_levy_} -> mit
? „Kannst du dich allein durchschlagen?“ {tueren_levyallein} -> allein
:mit
levy43: Ich hab zwei Jahre Schotter gefressen. Kohle ist eine Abwechslung.
-> ende
:allein
levy43: Ich seh nicht aus wie auf den Plakaten, falls Sie das meinen. Ja. Ein paar Tage schon.
> Er zieht den Mantel an, den ohne Stern, den er seit September 1941 unter der Matratze hat. An der Treppe gibt er dir die Hand wie einer, der zur Schicht geht.`,
    wolff: `
@ salon nacht | wolff43 l nah | wolffin43 ml sitzt +brief | du r nah mantel
> Das Ehepaar Wolff ist Mitte sechzig. Er hat eine Aktentasche unter dem Arm, noch ehe du ausgeredet hast. Sie sitzt und rührt sich nicht.
wolffin43: In den Osten, zum Arbeiten. Meine Schwester ist auch dort, seit Oktober 41. Sie hat geschrieben. Es geht ihr gut, wir sollen Brot schicken.
wolff43: Eine Karte, Lore. Eine. Vor sechzehn Monaten.
wolffin43: Wenn wir fort sind, und es kommt eine zweite, dann ist keiner hier.
?? Sie sieht dich an, nicht ihn. „Sie wissen doch auch nichts Genaues“, sagt sie. Was sagst du?
? „Von denen, die dort sind, schreibt keiner mehr. Gar keiner.“ {mit_wolff_} -> wahr
? „Ich weiß nur, was um sechs kommt.“ {tueren_karte} -> nur
:wahr
> Es ist ganz still. Dann steht sie auf und bindet sich das Kopftuch um, sehr ordentlich, mit zwei Knoten. Die Karte nimmt sie mit. Sie geht so an dir vorbei, als hättest du ihre Schwester eben erst weggebracht.
-> ende
:nur
wolffin43: Sehen Sie. Dann bleibe ich. Geh du, Herbert.
> Herr Wolff stellt die Aktentasche hin. Er überlegt gar nicht. Er setzt sich neben sie und nimmt ihre Hand, und dann nickt er dir zu, als wärst du der, der jetzt getröstet werden muss.`,
    simon: `
@ stube nacht | simon43 l nah | du r nah mantel
> Durchgang zur Querstraße. „Dr. Frieda Simon, Krankenbehandler“, denn Ärztin darf sie sich nicht mehr nennen. Sie hat die Schuhe schon an.
simon43: Um sechs, sagen Sie. Um sechs habe ich Dienst. Iranische Straße, Jüdisches Krankenhaus.
held: Gehen Sie da nicht hin.
simon43: Es gibt in dieser Stadt noch ein Krankenhaus, das uns nimmt. Was glauben Sie, was da morgen los ist? Es werden welche aus dem Fenster springen. Es sind immer welche.
> Sie geht an den Schrank und zählt etwas in eine Papiertüte. „Haben Sie ein Kind dabei? Dann davon ein Viertel, in Wasser. Nicht mehr. Dann hustet es nicht, wenn es nicht husten soll.“
?? Sie hält dir die Tüte hin und nimmt mit der anderen Hand schon den Mantel. Was tust du?
? Die Tüte nehmen und sie gehen lassen. {tueren_simon, tueren_tablette_} -> geht
? Dich vor die Tür stellen, bis sie zuhört. Das kostet Zeit. {tueren_simon, tueren_tablette_, tueren_lang_} -> steht
:geht
simon43: Und wenn Sie nachher noch stehen können: Wir brauchen Blut. Gruppe null. Fragen Sie nach mir.
-> ende
:steht
> Sie hört zu. Dann sagt sie dir, wie viele Betten sie haben und wie viele Schwestern, und du trittst zur Seite.
simon43: Sehen Sie. Gehen Sie zu denen, die nicht gebraucht werden. Nein. So meine ich das nicht. Sie wissen, wie ich es meine.`,
    baer: `
@ stube nacht | baer43 l nah | mirjam43 ml +buch | baerin43 m fern | du r nah mantel
> Dreimal, Pause, einmal. Ein Uhrmacher macht auf, hinter ihm ticken zwölf Uhren, die alle dasselbe anzeigen. Martin Baer hat sie mitgenommen, als sie ihm den Laden genommen haben.
baer43: Das ist das Zeichen vom Justizrat. Ist ihm etwas?
held: Um sechs holen sie alle. Ihn auch. Er will nicht mit.
> Frau Baer fängt an zu packen, sie hat es oft geübt. Die Tochter ist elf und heißt Mirjam. Sie hält jede Uhr an, eine nach der anderen, damit sie keiner ticken hört, wenn sie die Tür aufbrechen.
?? „Kommen wir zusammen unter?“, fragt Frau Baer. „Alle drei?“ Was sagst du?
? „Ja. Zusammen.“ {mit_baer_, tueren_versprochen} -> ja
? „Das weiß ich erst, wenn ich vor der Tür stehe.“ {mit_baer_} -> weiss
:ja
> Für drei gibt es nur einen Platz, die Kegelbahn an der Querstraße. Du hast es eben versprochen.
-> ende
:weiss
baerin43: Gut. Dann weiß ich, dass Sie nicht lügen.
> Für drei gibt es nur einen Platz, die Kegelbahn an der Querstraße.`,
    mewes: `
@ scheune nacht | mewes43 l nah +lampe | kiste 50 86 s90 | du r nah mantel
> Sargtischler Mewes hat Aufträge bis Mai. Hinter den fertigen Kisten steht eine Wand, und hinter der Wand ist noch einmal so viel Platz wie in einem Schrank.
{wenn !hier.war_mewes_}mewes43: Zwei. Mehr kriegen da keine Luft. Und wenn einer kommt, legen sie sich in die Kiste, Deckel drauf. Da sieht keiner nach. Da will keiner nachsehen.
{wenn hier.war_mewes_}mewes43: Zwei, hab ich gesagt. Haben Sie jetzt zwei?
?? Er hebt die Lampe und zählt, wer bei dir steht. Wer bleibt hier?
{wenn hier.mit_marcus_}? Edith Marcus und Peter. {tueren_marcus, mewes_marcus_, mewes_voll_} -> marcus
{wenn hier.mit_wolff_}? Die Wolffs. {tueren_wolff, mewes_wolff_, mewes_voll_} -> wolff
{wenn hier.mit_levy_}? Kurt Levy. {tueren_levy, mewes_levy_, mewes_voll_} -> levy
? Niemand. Ihr geht weiter. {war_mewes_} -> weiter
:marcus
> Peter sieht die Särge an und dann seine Mutter. „Ist das ein Bett mit Dach?“, fragt er. Mewes dreht sich um und sucht etwas, das er nicht verloren hat.
-> ende
:wolff
> Frau Wolff streicht mit der Hand über das Holz. „Kiefer“, sagt sie. „Meine Schwester hat einen Schrank aus Kiefer.“
-> ende
:levy
levy43: Endlich mal rechtzeitig.
> Mewes findet das nicht komisch. Neben Kurt wäre noch ein halber Platz, aber einen halben Menschen hast du nicht.
-> ende
:weiter
mewes43: Bis fünf ist auf. Dann kommt der Geselle, und der ist in der Partei.`,
    lehnert: `
@ keller nacht | lehnert43 l nah +lampe | du r nah mantel
> Frau Lehnert verkauft Kohlen, seit ihr Mann in Afrika ist. Hinter den Briketts hat sie einen Verschlag gemauert, für die besseren Sachen. Bessere Sachen gibt es nicht mehr.
lehnert43: Einer. Und keiner, der hustet, und kein Kind. Einer geht, da reicht mein Brot. Zwei geht nicht.
?? Sie sagt es so, dass du merkst, sie hat es lange ausgerechnet. Wer bleibt hier?
{wenn hier.mit_levy_}? Kurt Levy. {tueren_levy, lehnert_levy_, lehnert_voll_} -> levy
? Niemand. Ihr geht weiter. -> weiter
:levy
> Kurt klettert hinter die Briketts, und Frau Lehnert mauert ihn mit Kohlen zu, Stück für Stück. Von innen kommt eine Stimme: „Schwarz steht mir.“ „Ruhe“, sagt Frau Lehnert, aber sie lacht.
-> ende
:weiter
lehnert43: Ich kann keine Familie auseinanderreißen. Verlangen Sie das nicht von mir. Ich mach’s sonst.`,
    wirt: `
@ keller nacht | wirt43 l nah | du r nah mantel
> Die Kegelbahn unter Tübkes Kneipe ist seit dem letzten Sommer geschlossen, denn Kegeln gilt als unernst. Es gibt einen Ofen, einen Wasserhahn und neun Kegel.
{wenn !hier.war_wirt_}wirt43: Drei. Tagsüber wird nicht geredet, da sitzt oben der Stammtisch, und die Decke ist aus Brettern. Zwei davon sind von der Gestapo. Vom Stammtisch, mein ich.
{wenn hier.war_wirt_}wirt43: Also. Wer noch?
?? Er macht die Klappe hinter dem Tresen auf. Wer geht hinunter?
{wenn hier.mit_baer_ & !hier.wirt_zwei_ & !hier.wirt_einer_}? Die drei Baers. {tueren_baer, wirt_baer_, wirt_voll_} -> baer
{wenn hier.mit_marcus_ & !hier.wirt_zwei_}? Edith Marcus und Peter. {tueren_marcus, wirt_marcus_, wirt_zwei_, war_wirt_} -> marcus
{wenn hier.mit_wolff_ & !hier.wirt_zwei_}? Die Wolffs. {tueren_wolff, wirt_wolff_, wirt_zwei_, war_wirt_} -> wolff
{wenn hier.mit_levy_ & !hier.wirt_einer_}? Kurt Levy. {tueren_levy, wirt_levy_, wirt_einer_, war_wirt_} -> levy
? Niemand. Ihr geht weiter. {war_wirt_} -> weiter
:baer
> Mirjam geht als Erste. Sie stellt die neun Kegel auf, wie es sich gehört, und setzt sich dahinter. Herr Baer gibt dir seine Taschenuhr. „Damit Sie wissen, wie spät es ist“, sagt er. Du weißt es.
-> ende
:marcus
> Peter fragt, ob man hier kegeln darf. „Sonntags“, sagt Tübke, „wenn oben gesungen wird. Dann merkt es keiner.“
-> ende
:wolff
> Herr Wolff gibt Tübke die Hand und stellt sich vor, mit Vornamen und Beruf. Tübke wird rot. Er sagt, das brauche er alles nicht zu wissen.
-> ende
:levy
levy43: Unter einem Stammtisch. Meine Mutter hat immer gesagt, da ende ich.
-> ende
:weiter
wirt43: Dann machen Sie die Tür zu, es zieht Licht raus.`,
    schupo: `
@ strasse nacht | grabowski43 l nah | du r nah mantel
> Neben der Kneipe steht ein alter Polizist und macht seine Taschenlampe nicht an. Das ist das Erste, was dir auffällt.
grabowski43: Zwei Uhr vorbei. Wo kommen wir denn her?
> An der anderen Ecke geht sein Kollege auf und ab, ein junger.
?? Er hat eine Trillerpfeife an der Kordel. Er nimmt sie nicht in den Mund, aber er hat sie in der Hand. Was sagst du?
? „Von der Arbeit.“ -> arbeit
? „Von Leuten, die um sechs geholt werden.“ {tueren_schupo, nord_weg_} -> wahr
:arbeit
grabowski43: So. Welcher Betrieb macht denn um diese Zeit Feierabend?
> Er wartet keine Antwort ab. „Ab halb sechs stehen wir hier zu zwanzig“, sagt er zu den Hausnummern hinüber. „Da möchte ich keinen mehr treffen, der von der Arbeit kommt.“
-> ende
:wahr
> Er sagt lange nichts. Dann sieht er sich die Fenster an, eins nach dem anderen.
grabowski43: Auf meiner Liste stehen für die Straße fünfzehn. Wenn ich um sechs klopfe und es macht keiner auf, dann schreibe ich „verzogen“. Das ist ein Wort, das nehmen sie auf der Wache.
> Er steckt die Pfeife ein. Aber um sechs wird er klopfen. Das hat er auch gesagt.`,
    heim: `
@ strasse nacht | du mr nah mantel
{wenn hier.mit_marcus_ | hier.mit_baer_ | hier.mit_wolff_ | hier.mit_levy_}-> mit
> An der Ecke bleibst du stehen. In den drei Häusern ist kein Fenster hell.
?? Bis sechs ist noch Zeit, aber nicht mehr viel. Gehst du?
? Ja. Es ist getan, was ging. {tueren_aus_} -> ende
? Noch einmal zurück. -> ende
:mit
> An der Ecke bleibst du stehen. Bei dir steht noch jemand, für den es heute Nacht keinen Platz gegeben hat.
?? Sie fragen nicht. Das ist schlimmer, als wenn sie fragen würden. Was sagst du?
? „Dann kommen Sie mit zu mir.“ {tueren_zuhause, tueren_aus_} -> zuhause
{wenn hier.mit_marcus_ & hier.tueren_britz_}? „Wir gehen nach Britz. Zu Fuß.“ {tueren_britz, tueren_aus_} -> britz
? „Ich weiß keinen Platz mehr.“ {tueren_keinplatz, tueren_aus_} -> kein
? Noch einmal zurück. Vielleicht geht doch irgendwo eine Tür auf. -> ende
:zuhause
> Du sagst nicht, wie eng es ist. Sie sehen es dann ja.
-> ende
:britz
> Zwölf Kilometer. Peter geht die ersten drei, dann trägst du ihn. Kurz vor sieben macht in Britz eine Frau im Nachthemd auf und sagt nur: „Schnell, die Milchfrau kommt gleich.“
-> ende
:kein
> Sie geben dir die Hand. Man bedankt sich bei dir, und das hörst du noch lange.`,
    sechs: `
@ strasse nacht | lkw 62 88 s150 | ss r fern | du l nah mantel
> Es ist sechs, und ihr steht noch draußen. Am Ende der Straße biegen die Lastwagen ein, einer hinter dem anderen. Zwischen dir und denen, die mit dir gehen, liegen vielleicht zwei Meter.
> Ein Mann in Schwarz leuchtet euch an. „Gehören Sie zusammen?“
> Bevor du etwas sagen kannst, sagt eine Stimme neben dir: „Nein. Der hat uns nach der Uhrzeit gefragt.“
{dann tueren_strasse}
> Und dann stehst du allein auf dem Gehweg, und keiner will etwas von dir.`,
  },
};

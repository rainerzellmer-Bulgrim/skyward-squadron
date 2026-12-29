/* ===== Einsatz „Zwei Türen“, Drvar, 25. Mai 1944, kurz nach sieben Uhr früh =====
   Belegt (en. und de. Wikipedia, „Rösselsprung“): Um sieben Uhr landeten 654 Mann des SS-Fallschirmjägerbataillons 500 bei Drvar, 354 davon in Lastenseglern DFS 230. Die Segler schleppten die Schleppgruppe 1 und das Luftlandegeschwader 1. Bis neun war der Ort besetzt, dann ging man mit einem Foto Titos von Haus zu Haus und schlug die Einwohner. Tito entkam gegen Viertel nach elf. Am späten Nachmittag zogen sich die Angreifer auf den Friedhof zurück, wurden dort eingeschlossen und in der Nacht mehrmals angegriffen.
   In Drvar lag ein Spital der Partisanen, mehr als das ist nicht belegt. Viele Ärzte der Partisanen in Bosnien waren jüdisch: Zagreb hatte 1941 rund achtzig bis 142 jüdische Ärzte gegen die Syphilis nach Bosnien geschickt, viele gingen später zu den Partisanen (Wikipedia „Slavko Hirsch“; Holocaust and Genocide Studies, muse.jhu.edu/article/262552).
   Ein Berichterstatter des Magazins „Time“ musste an diesem Tag einen verwundeten Deutschen auf einer Trage unter dem Feuer der Partisanen zum Friedhof bringen.
   Erfunden: das Haus, Hannes als Seglerführer, Dr. Pinto, Milka, Matz, Kolbe, alle neun Kranken und der Kommissar.
   Eine Schule mit zwei Sälen, einer Küche und einem Flur. Norden ist oben: Dort liegt der Fluss Unac, und von dort kommen die Partisanen. Die Regeln stehen in 09-zhaus.js. */
const bett44_ = (id, x, y, a, o = {}) => ({ id, x, y, a, s: 'p', bett: 1, ...o });
EINSAETZE.lazarett44 = {
  id: 'lazarett44', name: 'Zwei Türen', ort: 'Drvar, Bosnien', wann: '25. Mai 1944, kurz nach sieben Uhr früh', mond: [.9, .78, 420], tag: 1, sonne: 1, ohne: 1, tarn: 1, scharf: .2, fang: 'verwundet', schwer: 'verwundet', wurf: { n: '', nie: 1 }, laut: '', zoom: .94,
  stimmen: { pinto44: ['Dr. Pinto', 478, 600], milka44: ['Milka', 380, 500], kolbe44: ['Kolbe', 470, 1010], matz44: ['Matz', 330, 1400], josip44: ['Josip', 356, 330] },
  haus44: {
    innen: [104, 464, 636, 956], kern: [330, 466, 430, 954], raeume: [[104, 464, 320, 956], [440, 464, 636, 704], [440, 712, 636, 956]],
    fenster: [[215, 464, 'n'], [535, 464, 'n'], [104, 570, 'w'], [104, 850, 'w'], [215, 956, 's'], [535, 956, 's'], [636, 550, 'o'], [636, 850, 'o']],
    kessel: [610, 624], pumpe: [292, 404], tisch: [528, 616], laken: { n: [452, 434], s: [452, 988] },
    kranke: [
      bett44_('josef44', 206, 506, -1.57), bett44_('stana44', 146, 572, 3.14), bett44_('mile44', 146, 676, 3.14), bett44_('rade44', 146, 846, 3.14), bett44_('fikret44', 222, 914, 1.57), bett44_('antonio44', 286, 740, 0),
      bett44_('dusan44', 530, 914, 1.57), bett44_('jovo44', 594, 846, 0), bett44_('marija44', 596, 744, 0, { tabu: 1 }),
      { id: 'matz44', x: 330, y: 1400, a: -1.2, s: 'd', tabu: 1 }, { id: 'josip44', x: 356, y: 322, a: 1.4, s: 'p', tabu: 1, spaeter: 1, zeit: 90 }, { id: 'sepp44', x: 424, y: 1130, a: -1.4, s: 'd', spaeter: 1, zeit: 104 }, { id: 'ulli44', x: 306, y: 1096, a: -1.2, s: 'd', spaeter: 1, zeit: 104 },
    ],
    verteilt: { p: 3, d: 1 },
    trupps: {
      d1: { s: 'd', fenster: 0, weg: [[380, 1120], [380, 1000], [380, 712], [290, 708], [244, 620], [215, 498]], will: 'Das Fenster ist goldrichtig. MG hierher!', geht: 'Ist ja gut. Stellungswechsel, hinter die Mauer!', leute: [{ id: 'd1a', n: 'Schütze am MG', tracht: 'fall44a', waffe: 'mg14' }, { id: 'd1b', n: 'Schütze zwei', tracht: 'fall44b', waffe: 'k98' }] },
      d2: { s: 'd', fenster: 1, weg: [[380, 1120], [380, 1000], [380, 662], [468, 662], [476, 580], [535, 498]], will: 'Von hier sieht man bis zur Höhle!', geht: 'Schon gut, schon gut. Raus hier!', leute: [{ id: 'd2a', n: 'Oberschütze', tracht: 'fall44b', waffe: 'mp40_' }, { id: 'd2b', n: 'Schütze', tracht: 'fall44a', waffe: 'k98' }] },
      p1: { s: 'p', fenster: 4, weg: [[380, 340], [380, 440], [380, 704], [290, 708], [244, 800], [215, 922]], will: 'Ovdje! Odavde vidim groblje!', geht: 'Dobro, dobro. Idemo!', leute: [{ id: 'p1a', n: 'Partisan', tracht: 'part44a', waffe: 'bren' }, { id: 'p1b', n: 'Partisanin', tracht: 'part44b', waffe: 'k98' }] },
      p2: { s: 'p', fenster: 5, weg: [[380, 340], [380, 440], [380, 746], [472, 746], [500, 830], [535, 922]], will: 'Prozor je dobar. Ovamo!', geht: 'U redu, doktorice. Napolje!', leute: [{ id: 'p2a', n: 'Partisan', tracht: 'part44c', waffe: 'mp40_' }, { id: 'p2b', n: 'Partisan', tracht: 'part44a', waffe: 'k98' }] },
    },
    reden: {
      d: ['Nicht aus diesem Haus!', 'Hier liegen eure eigenen Leute!', 'Ihr schießt, und dann schießen die zurück. Hier herein.', 'Draußen ist eine Mauer. Nehmt die Mauer!', 'Das Laken da vorn gilt auch für euch!'],
      p: ['Ne! Bolnica!', 'Nicht von hier. Hier liegen eure Leute!', 'Da, neun Betten. Zählt doch selbst!', 'Ne pucati! Nicht schießen!', 'Doktorka, sagen Sie es ihnen!'],
    },
  },
  karte: {
    w: 760, h: 1580, saat: 2444, wellen: [[210, 2.4], [70, 1.2], [21, .5]], wiese: [[0, 60, 760, 440], [0, 1080, 760, 1580]], weg: [[346, 60, 414, 450], [0, 1004, 760, 1066], [350, 970, 410, 1010], [350, 1066, 402, 1580]], wasser: [[0, 0, 760, 56]], segler: [[560, 1420, -.5]],
    dielen: [[106, 466, 634, 954]], pflaster: [[442, 466, 634, 702]], stufen: [[350, 954, 410, 986], [350, 434, 410, 466]], beete: [[500, 190, 700, 330]],
    kasten: [
      [90, 450, 170, 466, 60, 'wand'], [170, 450, 260, 466, 11, 'fenster'], [260, 450, 350, 466, 60, 'wand'], [410, 450, 490, 466, 60, 'wand'], [490, 450, 580, 466, 11, 'fenster'], [580, 450, 650, 466, 60, 'wand'],
      [90, 954, 170, 970, 60, 'wand'], [170, 954, 260, 970, 11, 'fenster'], [260, 954, 350, 970, 60, 'wand'], [410, 954, 490, 970, 60, 'wand'], [490, 954, 580, 970, 11, 'fenster'], [580, 954, 650, 970, 60, 'wand'],
      [90, 466, 106, 530, 60, 'wand'], [90, 530, 106, 610, 11, 'fenster'], [90, 610, 106, 810, 60, 'wand'], [90, 810, 106, 890, 11, 'fenster'], [90, 890, 106, 954, 60, 'wand'],
      [634, 466, 650, 510, 60, 'wand'], [634, 510, 650, 590, 11, 'fenster'], [634, 590, 650, 810, 60, 'wand'], [634, 810, 650, 890, 11, 'fenster'], [634, 890, 650, 954, 60, 'wand'],
      [318, 466, 330, 664, 60, 'wand'], [318, 750, 330, 954, 60, 'wand'], [430, 466, 442, 630, 60, 'wand'], [430, 694, 442, 714, 60, 'wand'], [430, 778, 442, 954, 60, 'wand'], [442, 702, 634, 714, 60, 'wand'],
      [592, 604, 630, 642, 30, 'kessel44'], [494, 596, 562, 636, 14, 'optisch44'], [446, 476, 474, 560, 40, 'schrank'], [590, 668, 632, 700, 16, 'tisch'], [122, 736, 150, 772, 34, 'ofen'],
      [282, 388, 302, 410, 26, 'pumpe44'], [470, 1096, 700, 1108, 14, 'mauer'], [60, 1096, 280, 1108, 14, 'mauer'], [120, 150, 200, 210, 34, 'schuppen'], [560, 352, 640, 400, 22, 'holz'], [534, 1330, 566, 1510, 22, 'segler40'], [80, 1270, 130, 1320, 26, 'heu44'],
    ],
    laub: [[230, 250], [90, 330], [640, 150], [700, 1200], [60, 1450], [660, 1540]],
  },
  held: { x: 372, y: 1404, a: 2.6, tracht: 'held44h' }, lampen: [], dinge: [], gruppen: {}, stoer: { y0: 1160, y1: 1520, takt: [4.5, 7.5] },
  trupps: {
    haus: [{ id: 'pinto44', waffe: 'knueppel', tracht: 'pinto44', x: 478, y: 616, a: 0, fried: 1, fix: 1, bleibt: 1 }, { id: 'milka44', waffe: 'knueppel', tracht: 'milka44', x: 414, y: 486, a: 1.8, fried: 1, fix: 1, bleibt: 1 }],
    vorn: [{ id: 'kolbe44', waffe: 'mp38', tracht: 'fall44c', x: 470, y: 1080, a: -1.57, fried: 1, fix: 1, bleibt: 1 }], hinten: [{ id: 'komesar44', waffe: 'knueppel', tracht: 'komesar44', x: 446, y: 400, a: 1.57, fried: 1, fix: 1, bleibt: 1 }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein haus', 'rein vorn', 'stoer an', 'ziel Bring Matz ins Haus', 'ende 960 ins Haus', 'sag kolbe44 Der Kleine ist Ballast! Liegen lassen, weiter!', 'tipp matz'] },
    { id: 's2', wann: ['seit start 5'], tu: ['sag matz44 Herr Wieland. Ist das weit?'] }, { id: 's3', wann: ['oben 1180'], tu: ['sag held Da hängt ein Laken mit einem Kreuz. Halt dich fest.'] },
    { id: 'tuer', wann: ['drin44 matz44'], tu: ['stoer aus', 'blatt tuer'] },
    { id: 'reg', wann: ['seit tuer .4'], tu: ['punkt', 'merk betten_', 'merk wasser_', 'feuer44 n 11', 'ziel Zieh die Betten von den Fenstern in den Flur', 'tipp betten'] },
    { id: 'r2', wann: ['seit reg 13'], tu: ['trupp44 d1', 'sag kolbe44 Das Haus ist gut! MG ans Fenster!'] }, { id: 'r3', wann: ['war steht_d1'], tu: ['tipp reden', 'ziel Kein Schuss aus diesem Haus. Schick sie hinaus'] }, { id: 'r4', wann: ['war hinaus44'], tu: ['sag pinto44 Danke. Das war der erste heute.', 'ziel Zieh die Betten von den Fenstern in den Flur'] },
    { id: 'r5', wann: ['war durst44'], tu: ['sag pinto44 Wasser! Ich nähe mit trockenen Händen!', 'tipp wasser'] }, { id: 'r6', wann: ['war steht_d1', 'seit r3 26', 'nicht r4x_'], tu: ['merk r4x_', 'raus44 d1'] },
    { id: 'milka', wann: ['seit reg 40', 'war hinaus44', 'leer44', 'nicht milka_'], tu: ['merk milka_', 'blatt milka'] }, { id: 'milkb', wann: ['seit reg 70', 'leer44', 'nicht milka_'], tu: ['merk milka_', 'blatt milka'] },
    { id: 'such0', wann: ['merk suchen_', 'nicht decken_'], tu: ['punkt', 'merk decken_', 'feuer44 n 17', 'uhr44 72 Bis sie hier suchen', 'ziel Sieh unter die Decken. Was du findest, kommt in den Kessel', 'tipp decken'] },
    { id: 'such1', wann: ['war pistole44'], tu: ['sag held Schwer. Und geladen. Weg damit.'] }, { id: 'such2', wann: ['decken44 p', 'seit such0 3', 'nicht foto_'], tu: ['sag pinto44 Drei. Es waren drei. Jetzt atmen Sie ruhig weiter, alle.'] },
    { id: 'foto', wann: ['seit such0 4', 'uhraus44', 'nicht foto_'], tu: ['merk foto_', 'feuer44 n 0', 'raus44 alle', 'decken44 p', 'blatt foto'] },
    { id: 'mittag', wann: ['merk foto_', 'seit foto .5'], tu: ['punkt', 'vergiss decken_', 'feuer44 n 9', 'feuer44 w 15', 'bringt44 josip44', 'bringt44 sepp44', 'ziel Hol die Verwundeten herein. Von beiden Seiten', 'ende 340 zu Josip', 'sag milka44 Hinten liegt Josip! Und vorn liegt einer von euch!', 'tipp beide'] },
    { id: 'm2', wann: ['seit mittag 15'], tu: ['trupp44 d2'] }, { id: 'm3', wann: ['seit mittag 24'], tu: ['bringt44 ulli44', 'sag kolbe44 Sanitäter! Hier vorn! Der Ulli!'] }, { id: 'm4', wann: ['seit mittag 38'], tu: ['trupp44 d1', 'tipp laken'] },
    { id: 'm5', wann: ['drin44 josip44'], tu: ['sag milka44 Josip. Josip, schau mich an.', 'ende 1140 zu den anderen'] }, { id: 'm6', wann: ['seit m4 20'], tu: ['ziel Schick sie hinaus, ehe das Haus als Stellung gilt', 'feuer44 w 0'] },
    { id: 'abend', wann: ['seit mittag 58', 'versorgt44', 'leer44', 'nicht abend_'], tu: ['merk abend_', 'feuer44 n 0', 'feuer44 w 0', 'hauszaehlt', 'blatt abmarsch'] }, { id: 'abend2', wann: ['seit mittag 96', 'nicht abend_'], tu: ['merk abend_', 'feuer44 n 0', 'feuer44 w 0', 'raus44 alle', 'hauszaehlt', 'blatt abmarsch'] },
    { id: 'geh1', wann: ['merk geht_', 'nicht weg_'], tu: ['merk weg_', 'hauszaehlt', 'merk haus_ruhe_', 'stoer an', 'ziel Lauf. Zum Friedhof', 'ende 1530 zum Friedhof', 'sag kolbe44 Über die Wiese! Nicht stehen bleiben!'] }, { id: 'geh2', wann: ['merk weg_', 'unten 1500'], tu: ['aus mit'] },
    { id: 'kehr', wann: ['merk bleibt_', 'nicht wende_'], tu: ['punkt', 'fort vorn', 'rein hinten', 'merk wende_', 'merk decken_', 'mond .56', 'verstreut44 d', 'feuer44 s 10', 'feuer44 o 17', 'uhr44 84 Bis die anderen suchen', 'ziel Jetzt sind es deine Leute. Sieh unter ihre Decken', 'sag pinto44 Es ist noch dasselbe Haus. Nur die Tür ist eine andere.', 'tipp kehr'] },
    { id: 'k2', wann: ['seit kehr 11'], tu: ['trupp44 p1'] }, { id: 'k3', wann: ['seit kehr 40'], tu: ['trupp44 p2'] }, { id: 'k4', wann: ['decken44 d', 'seit kehr 5', 'nicht ilija_'], tu: ['sag matz44 Ich hab keine. Ich hab nie eine gekriegt.'] },
    { id: 'ilija', wann: ['seit kehr 6', 'uhraus44', 'nicht ilija_'], tu: ['merk ilija_', 'feuer44 s 0', 'feuer44 o 0', 'raus44 alle', 'decken44 d', 'hauszaehlt', 'blatt ilija'] }, { id: 'aus', wann: ['merk ilija_', 'seit ilija .4'], tu: ['aus geblieben'] },
  ],
  tipps: {
    matz: ['Geh zu Matz und zieh ihn (ZIEHEN). Wer zieht, ist langsam, und die Einschläge kommen näher.', 'Geh zu Matz und zieh ihn (E). Wer zieht, ist langsam, und die Einschläge kommen näher.'],
    betten: ['Erst klirrt die Scheibe, dann kommen die Schüsse. In den Flur in der Mitte sieht kein Fenster. Betten kannst du ziehen (ZIEHEN).', 'Erst klirrt die Scheibe, dann kommen die Schüsse. In den Flur in der Mitte sieht kein Fenster. Betten kannst du ziehen (E).'],
    reden: ['Wer aus dem Haus schießt, macht es zur Stellung. Ist der Balken oben voll, kommt eine Granate. Geh hin und rede (HINAUS!). Es geht schneller, je mehr von ihren eigenen Leuten hier liegen.', 'Wer aus dem Haus schießt, macht es zur Stellung. Ist der Balken oben voll, kommt eine Granate. Geh hin und rede (E). Es geht schneller, je mehr von ihren eigenen Leuten hier liegen.'],
    wasser: ['Die Pumpe steht hinter dem Haus, links von der Hintertür. Das Wasser gehört auf den Tisch in der Küche.', 'Die Pumpe steht hinter dem Haus, links von der Hintertür (E). Das Wasser gehört auf den Tisch in der Küche.'],
    decken: ['Unter drei Decken liegt eine Pistole. Sieh nach, trag sie in die Küche und versenk sie im Kessel. Eine nach der anderen.', 'Unter drei Decken liegt eine Pistole. Sieh nach (E), trag sie in die Küche und versenk sie im Kessel. Eine nach der anderen.'],
    beide: ['Josip liegt hinter dem Haus, der andere vorn auf der Straße. Beide bluten. Du kannst nur einen auf einmal ziehen.', 'Josip liegt hinter dem Haus, der andere vorn auf der Straße. Beide bluten. Du kannst nur einen auf einmal ziehen.'],
    laken: ['Fällt ein Laken herunter, schießen sie öfter. Häng es wieder auf, neben der Tür.', 'Fällt ein Laken herunter, schießen sie öfter. Häng es wieder auf (E), neben der Tür.'],
    kehr: ['Jetzt wird von Süden geschossen, und die Partisanen wollen an die vorderen Fenster. Alles, was heute früh richtig war, ist es noch.', 'Jetzt wird von Süden geschossen, und die Partisanen wollen an die vorderen Fenster. Alles, was heute früh richtig war, ist es noch.'],
  },
  ausgaenge: ['geblieben', 'mit', 'getroffen', 'verwundet'], ende: { y: 960, t: 'ins Haus' },
  tafel: { getroffen: ['Eine Stellung', 'Dreimal hat das Haus jemandem als Stellung gegolten. Nach dem dritten Mal steht nur noch der Flur.'], verwundet: ['Getroffen', 'Du sitzt an der Wand im Flur, und jemand schneidet dir den Ärmel auf. Wer, siehst du nicht mehr.'] },
  zahlen: S => ({ da: S.hs.k.filter(q => q.g > 0 && imHaus44_(S, q)).length, weg: S.hs.leer, geholt: S.hs.geholt }),
  bericht(S, w) { hauszaehlt_(S); for (const m of ['haus_alle', 'haus_viele', 'haus_wenige', 'haus_matz']) if (S.w[m]) w[m] = 1; else delete w[m]; if (S.hs.k.some(q => q.id === 'josip44' && q.g > 0 && imHaus44_(S, q))) w.haus_josip = 1; },
  rufe: { wund: ['held: Nicht jetzt. Weiter.'], bett44: ['pinto44: Da ist einer getroffen! Weg von der Wand!', 'milka44: Es kommt durch! Es kommt durch die Fenster!'], leer44: ['pinto44: Den nicht mehr. Nimm den nächsten.', 'pinto44: Mach ihm die Augen zu. Dann komm.'], granate44: ['pinto44: Das war für die Schützen gedacht, nicht für uns!', 'held: Noch so eine, und es gibt kein Haus mehr.'], laken44: ['milka44: Es hängt. Man sieht es bis zum Fluss.'], wasser44: ['pinto44: Gut. Stell es hin.'], versenkt44: ['held: Koch schön.', 'milka44: Zwei!', 'milka44: Drei!'], steht_p1: ['pinto44: Ni jedan metak! Nicht aus meinem Haus!'], steht_d2: ['pinto44: Herr Wieland! Schon wieder!'] },
  szenen: {
    tuer: `
@ klasse | pinto44 l verschraenkt ernst | milka44 ml gesicht angst | du r kniet
> Im Flur steht eine Frau mit hochgekrempelten Ärmeln, und sie hebt die Hände nicht. Sie sieht erst Matz an, dann dich, dann deine Stiefel.
pinto44: Nehmen Sie ihn unter den Armen, nicht am Kragen. Und dann legen Sie ihn dorthin, wo es kein Fenster gibt.
> Sie sagt es auf Deutsch, so wie man es in Wien sagt. Hinter ihr stehen neun Betten in zwei Schulzimmern, und an der Tafel steht noch eine Rechnung mit Birnen.
pinto44: Das hier ist ein Spital. Neun Kranke, ein Mädchen, ich. Kein Tito. Und Waffen kommen nicht über die Schwelle, das gilt für alle.
?? Sie hält dir die offene Hand hin, wegen der Pistole an deinem Koppel. Gibst du sie her?
? Du gibst sie ihr. {haus_ohne}
?> Sie nimmt sie mit zwei Fingern wie eine tote Maus, hebt in der Küche den Deckel vom Waschkessel und lässt sie zwischen die kochenden Binden sinken.
? „Die bleibt bei mir. Vorschrift.“
?> „Dann bleibt sie unter der Jacke, wo ich sie nicht sehe“, sagt sie. „Und wenn Ihre Leute kommen, erklären Sie ihnen, warum das bei Ihnen anders ist.“
@ klasse +schutt | milka44 l zeigt ruft | du r
milka44: Die Fenster! Sie schießen vom Fluss her!`,
    milka: `
@ klasse | milka44 l ruft angst | pinto44 mr +handschuh muede | du r
> Das Mädchen kommt vom Dachboden herunter, zwei Stufen auf einmal. Milka ist vierzehn oder fünfzehn und trägt eine Männerjacke mit einem roten Stern, den sie mit Garn selbst gestickt hat.
milka44: Sie gehen von Haus zu Haus. Mit einem Foto. Wer es nicht kennt, kriegt den Kolben. Noch drei Häuser.
> Dr. Pinto dreht ihr den Rücken zu und trennt dabei den Stern von der Jacke, mit derselben Schere, mit der sie die Fäden schneidet.
pinto44: Hören Sie, Herr Flieger. Unter drei von diesen Decken liegt eine Pistole. Ich weiß es, und sie sagen mir nicht, unter welchen. Wenn Ihre Leute sie finden, bleibt von den dreien keiner im Bett.
{dann suchen_}`,
    foto: `
@ klasse | such44 l reicht zorn +brief | pinto44 mr ernst | du r
> Vier Mann. Der vorderste hält ein Foto in der Hand, so oft gefaltet, dass das Gesicht ein Kreuz hat.
such44: Den suchen wir. Wer ihn gesehen hat, geht heute Abend heim. Wer lügt, nicht.
> Sie schlagen jede Decke zurück. Einen heben sie samt der Matratze auf.
{wenn !fund_}> Unter den Decken sind nur Beine, und manche Decken sind an einer Stelle flach, wo keines mehr ist. Der Vorderste ist enttäuscht. Aus dem Waschkessel steigt Dampf, und niemand sieht hin.
{wenn fund_ & !fund2_}> Unter einer Decke ist etwas Hartes. Der es gehabt hat, kann nicht stehen, darum tragen ihn zwei Mann hinaus. Du fragst nicht wohin, und niemand sagt es.
{wenn fund2_}> Unter einer Decke ist etwas Hartes, und unter der nächsten auch. Die sie gehabt haben, können nicht stehen, darum trägt man sie hinaus. Du fragst nicht wohin, und niemand sagt es.
@ klasse | such44 l zeigt zorn | pinto44 mr ernst | du r
such44: Und Sie? Woher können Sie so gut Deutsch?
pinto44: Allgemeines Krankenhaus, Wien. Bis achtunddreißig.
> Er hört das Jahr. Er sieht sie an, als müsste es ihr im Gesicht geschrieben stehen. Dann sieht er dich an, denn du bist der einzige Deutsche hier, der sie länger kennt als eine Minute.
?? „Name?“, fragt er, und er fragt dich. Sie heißt Pinto, und du weißt so gut wie er, was für ein Name das ist. Was sagst du?
? „Pichler. Frau Doktor Pichler. Sie hat gerade einem von Ihren Leuten die Lunge zugenäht.“ {pinto_gedeckt}
?> Er schreibt „Pichler“. Das zweite stimmt, darum klingt auch das erste wahr. „Dann nähen Sie weiter“, sagt er zu ihr. Als er draußen ist, setzt sie sich zum ersten Mal an diesem Tag. „Pichler“, sagt sie. „So hieß meine Hausmeisterin.“
? Nichts. Sie soll selbst sagen, was sie sagen will. {pinto_stumm}
?> „Pinto“, sagt sie laut. Er schreibt es langsam auf und unterstreicht es. „Heute brauchen wir Sie noch“, sagt er. „Morgen reden wir weiter.“ Als er draußen ist, wäscht sie sich die Hände, sehr lange, und sieht dich dabei nicht an.`,
    abmarsch: `
@ klasse | kolbe44 l ruft muede | pinto44 ml verschraenkt ernst | du r
> Gegen vier wird es draußen anders. Man hört es an den Rufen: Sie kommen nicht mehr näher, sie gehen vorbei, und zwar in die falsche Richtung.
kolbe44: Abmarsch! Alles zurück zum Friedhof! Wer laufen kann, läuft, die anderen tragen wir, so weit es geht!
{wenn haus_matz}> Matz liegt im Flur und hat die Augen offen.
> Kolbe beugt sich über den Ersten seiner Leute, der nicht laufen kann, und greift ihm unter die Arme.
pinto44: Wenn Sie den aufheben, ist er am Gartentor tot. Ich habe ihn genäht, ich weiß, wie lange der Faden hält.
> Kolbe lässt los. Er sieht aus wie einer, der seit sieben Uhr früh nichts mehr entschieden hat, was gut ausgegangen ist.
kolbe44: Dann bleiben sie. Wieland, Sie kommen mit. In einer Viertelstunde sind hier die anderen.
?? Vorn wartet Kolbe, hinten kommen die Partisanen. Im Haus liegen jetzt Verwundete von beiden Seiten. Was tust du?
? Du gehst mit Kolbe zum Friedhof. {geht_}
?> Dr. Pinto nickt, als hättest du nach dem Weg gefragt. „Machen Sie die Tür zu“, sagt sie, „sonst zieht es.“
? Du bleibst im Haus. {bleibt_}
?> Kolbe sieht dich lange an. „Dann habe ich Sie heute nicht gesehen“, sagt er. Es ist das Freundlichste, was er sagen kann, und dann ist er fort.`,
    ilija: `
@ klasse abend | komesar44 l ernst | pinto44 mr muede | du r
> Sie kommen durch die Hintertür, vier Mann und eine Frau. Der vorderste trägt eine Brille, an der ein Bügel aus Draht ist. Er hält kein Foto in der Hand. Sonst ist alles wie am Vormittag.
> Sie schlagen jede Decke zurück.
{wenn !fund_}> Unter den Decken sind nur Beine. Matz hält die Hände hoch, im Liegen, und kann sie nicht mehr herunternehmen, bis Milka es für ihn tut.
{wenn fund_}> Unter einer Decke ist etwas Hartes. Der es gehabt hat, kann nicht stehen, darum tragen ihn zwei Mann hinaus. Du fragst nicht wohin, und niemand sagt es.
komesar44: Und der da? Flieger?
{wenn pinto_gedeckt}milka44: Der hat für die Doktorin gelogen. Ich war auf der Stiege, ich hab es gehört.
{wenn !pinto_gedeckt}milka44: Der hat den ganzen Tag Betten gezogen.
{wenn haus_ohne}pinto44: Seine Pistole kocht seit heute früh. Sie können nachsehen.
{wenn !haus_ohne}pinto44: Er hat eine Pistole unter der Jacke und hat sie nicht gezogen, nicht gegen die einen und nicht gegen die anderen. Nehmen Sie sie ihm ab.
> Der mit der Brille denkt nach. Vom Friedhof her fängt das Schießen wieder an.
komesar44: Er ist gefangen. Aber er soll hier gefangen sein. Heute Nacht kommen noch mehr.`,
  },
};

/* ===== Einsatz „Der Geigenbauer“, bei Welikije Luki, 18. Februar 1942 =====
   Belegt: Die sowjetische Schützenmine PMD-6 war ein Kästchen aus Holz mit Klappdeckel, ein bis zwölf Kilo genügten; Suchgeräte jener Jahre fanden Eisen und darum fast nie einen solchen Kasten. Strafsoldaten und Gefangene mussten Minen räumen.
   Dass deutsche Einheiten Einwohner über verminte Straßen trieben, bezeugen Überlebende, Fotos und Akten, unter anderem ein Befehl der 281. Sicherungsdivision vom Juli 1943.
   Stimmstöcke für Geigen schneidet man aus Rundstäben von Fichtenholz; französisch heißt der Stimmstock âme, die Seele. Mittenwald lebt seit dem 17. Jahrhundert vom Geigenbau. Neumond war am 15. Februar 1942, die Sonne ging dort gegen Viertel nach sieben deutscher Zeit auf.
   Erfunden: Kreidler, der Leutnant, Mohr, die Zwölf und ihr Dorf, diese Straße, das Räumen nach Gehör und Hannes. Dass Strafsoldaten bei Welikije Luki Minen räumten, ist nicht belegt. 2.560 Punkte sind 140 Meter.
   Kräfte: zwei sowjetische Horchposten, ein MG am Waldrand, Leuchtkugeln. Auf sie schießt hier niemand.
   Regeln in 09-minen.js: klopfen, merken, Fähnchen, der rote Faden. Danach gehen zwölf Menschen in Hannes' Spur. */
EINSAETZE.geige = {
  id: 'geige', name: 'Der Geigenbauer', ort: 'Bei Welikije Luki', wann: '18. Februar 1942, drei Uhr früh, neunzehn Grad Kälte', mond: [.2, .2, 400], schnee: { sturm: .12 }, ohne: 1, wurf: { n: '' }, schwer: 'verwundet', fang: 'verwundet', laut: 'Drüben spielt einer: Dich hört keiner', grenze: [380, 2540],
  karte: {
    w: 760, h: 2560, saat: 1842, wellen: [[210, 5], [70, 2.6], [22, .8]], verschneit: 1, weg: [[322, 0, 438, 2360]],
    trichter: [[96, 1486, 40, 15], [676, 824, 40, 15], [250, 1960, 44, 15, 1], [610, 2010, 40, 14, 1], [130, 1810, 38, 13], [520, 1540, 48, 17, 1], [330, 1290, 30, 10], [200, 1180, 46, 16, 1], [610, 1160, 40, 14], [300, 900, 42, 15, 1], [500, 780, 36, 12], [140, 760, 38, 13]],
    streu: [[2140, 2330, 7, 7, 15], [640, 2060, 34, 6, 14]], frei: [[380, 2300, 90], [96, 1486, 60], [676, 824, 60], [206, 1700, 60], [412, 1700, 60], [617, 1700, 60], [380, 520, 120]],
    graben: [{ p: [[-20, 2440], [200, 2424], [390, 2442], [600, 2422], [790, 2438]], b: 54, t: 32, wall: 9 }, { p: [[384, 2436], [380, 2352]], b: 46, t: 18, wall: 4 }],
    draht: [{ p: [[-20, 984], [200, 972], [400, 990], [600, 974], [790, 986]], b: 40, luecke: [[150, 30], [430, 25], [640, 30]] }],
    kasten: [[0, 1690, 178, 1711, 17, 'stamm42'], [234, 1688, 397, 1709, 17, 'stamm42'], [427, 1692, 588, 1713, 17, 'stamm42'], [646, 1689, 760, 1710, 17, 'stamm42'], [344, 1326, 416, 1446, 30, 'wrack42']],
    tannen: [[60, 420, 0], [130, 330, 1], [215, 402, 2], [290, 300, 0], [470, 318, 1], [545, 408, 2], [620, 330, 0], [700, 420, 1], [180, 230, 2], [370, 210, 1], [560, 220, 0], [80, 180, 1], [690, 200, 2], [280, 130, 0], [460, 110, 2], [610, 90, 1], [140, 70, 0], [26, 500, 2], [735, 520, 0]],
  },
  held: { x: 384, y: 2438, a: -1.57, tracht: 'held42w', druck: 0, verband: 1 }, mit: { id: 'kreidler', x: 416, y: 2446, a: -1.8, tracht: 'kreidler42' },
  winden: [[380, 150, 3200, 7.5, 19, 'harmonika']],
  leucht: { takt: [19, 30], alarm: [5, 8], b: 2560, d: 330 }, mg: { x: 236, z: 44, oben: 1 },
  minen: {
    saat: 42, reihen: Array.from({ length: 21 }, (_, i) => [2112 - i * 74, 42 + (i % 3) * 28, 84, 9]), streu: 74, feld: [620, 2120], ab: 2346, bis: 540, zu: [[384, 2440], [380, 2392]], fahnen: 9, uhr: { von: 180, takt: .36 },
    liste: [[372, 2286, 's'], [396, 2236, 'e'], [366, 2182, 'k'], [206, 1700, 'k'], [412, 1701, 'k'], [617, 1700, 'k'], [384, 1236, 'g'], [250, 1960, 'h'], [610, 2010, 'h'], [520, 1540, 'h'], [200, 1180, 'h'], [300, 900, 'h'], [150, 976, 'k'], [640, 980, 'k'], [430, 988, 'k']],
    leer: [[96, 1486, 58], [676, 824, 58], [250, 1960, 48], [610, 2010, 44], [520, 1540, 52], [200, 1180, 50], [300, 900, 46], [130, 1810, 40], [330, 1290, 34], [610, 1160, 42], [500, 780, 38], [140, 760, 40], [380, 1386, 84], [206, 1700, 52], [412, 1700, 52], [617, 1700, 52], [384, 1236, 40], [150, 976, 44], [430, 988, 44], [640, 980, 44]],
    warten: [410, 2434, 1], zaehlt: ['lehrerin', 'Elf.', 'Zehn.', 'Neun.', 'Acht.', 'Sieben.', 'Sechs.', 'Fünf.'], schaut: -1.9, sammel: [[404, 500], [352, 486], [330, 520], [430, 520], [306, 492], [450, 488], [372, 462], [412, 456], [280, 520], [474, 516], [334, 452], [446, 450], [404, 556]],
    leute: [{ id: 'walja', tracht: 'walja42', sicher: 1 }, { id: 'baba', tracht: 'baba42' }, { id: 'jegor', tracht: 'greis42' }, { id: 'korb', tracht: 'korb42' }, { id: 'njura', tracht: 'dorf42a' }, { id: 'fjokla', tracht: 'dorf42b' }, { id: 'matwej', tracht: 'samowar42' }, { id: 'ulja', tracht: 'dorf42c' }, { id: 'tanja', tracht: 'dorf42a' }, { id: 'sofja', tracht: 'dorf42b' }, { id: 'arina', tracht: 'dorf42c' }, { id: 'lehrerin', tracht: 'lehrerin42', sicher: 1 }, { id: 'mohr', tracht: 'mohr42', gewehr: 'enfield' }],
  },
  ruf: { knopf: 'RUFEN', worte: ['Spur in Spur!', 'Sled w sled!'], r: 320, arg: 0, fremd: [], wenn: 'gezogen' },
  dinge: [], arbeit: [],
  trupps: { horcher: [{ waffe: 'mosin', tracht: 'rot43', x: 96, y: 1486, a: 1.1, fix: 1, bleibt: 1, schwenk: .8, seh: 150 }, { waffe: 'mosin', tracht: 'rot43b', x: 676, y: 824, a: 2.1, fix: 1, bleibt: 1, schwenk: .8, seh: 150 }] },
  ablauf: [
    { id: 'los', wann: ['zeit .5'], tu: ['rein horcher', 'ziel Hinaus auf die Straße', 'ende 380,2320 vor den Graben', 'tipp gehen', 'sag kreidler Das Suchgerät findet Eisen. Da draußen liegen Kistchen aus Kiefernholz.'] },
    { id: 'l2', wann: ['seit los 5'], tu: ['sag kreidler Nimm den Stab. Fichte. Unten klopfen, oben das Ohr dran.'] },
    { id: 'faden', wann: ['oben 2350'], tu: ['punkt', 'merk faden_', 'ziel Klopf den Boden ab', 'ende 384,540 zum Haselstrauch', 'tipp klopfen', 'sag kreidler Und der Faden läuft hinter dir her. Meine Frau hat den Pullover gestrickt, jetzt strickt er sich rückwärts.'] },
    { id: 'stein', wann: ['war gefunden_s'], tu: ['sag kreidler Ein Stein. Dumpf, und gleich vorbei.'] }, { id: 'splitter', wann: ['war gefunden_e'], tu: ['sag kreidler Splitter. Der klingt hell und will nichts von dir.'] },
    { id: 'kasten', wann: ['war gefunden_k'], tu: ['punkt', 'merk hoert_', 'sag kreidler Da! Hörst du, wie lang der bleibt? Das ist Luft. Da ist ein Deckel drauf.', 'tipp kasten'] },
    { id: 'eis', wann: ['war gefunden_h'], tu: ['sag kreidler Auch hohl, aber es singt höher. Eis über einem Loch. Das trägt.'] },
    { id: 'fahne', wann: ['war fahne'], tu: ['sag kreidler Neun Fähnchen haben wir, mehr nicht. Häng sie nur dorthin, wo es eng wird.', 'tipp zwoelf'] },
    { id: 'heraus', wann: ['war heraus'], tu: ['merk geige_holz', 'sag kreidler Zeig her. Kiefer, schlecht getrocknet, genagelt statt geleimt. Das Brettchen behalt ich.'] },
    { id: 'spielt', wann: ['seit faden 12', 'winde 0'], tu: ['sag kreidler Solange der drüben spielt, klopfen wir. Setzt er ab, sind wir zwei Steine.', 'tipp musik'] },
    { id: 'walzer', wann: ['oben 1900', 'merk hoert_', 'seit spielt 6'], tu: ['sag kreidler Merkst du was? Jede Reihe liegt einen Schritt weiter rechts, und nach der dritten geht es von vorn los.'] }, { id: 'walzer2', wann: ['seit walzer 6.5'], tu: ['sag kreidler Der hat beim Legen gezählt. Das ist ein Walzer.'] },
    { id: 'licht', wann: ['war mg'], tu: ['sag kreidler Runter! Wenn es hell wird, liegen bleiben, bis man wieder nichts sieht.'] }, { id: 'lichttipp', wann: ['seit faden 20'], tu: ['tipp licht'] },
    { id: 'stamm', wann: ['oben 1790'], tu: ['punkt', 'sag kreidler Sie haben Bäume quer gelegt. Drei Lücken. Rat einmal, was in jeder Lücke liegt.', 'tipp luecke'] },
    { id: 'aermel', wann: ['oben 1600'], tu: ['punkt', 'tracht kreidler kreidler42b', 'sag kreidler Das war der linke Ärmel.'] },
    { id: 'wrack', wann: ['nah 380 1390 170'], tu: ['sag kreidler Der Laster vom Dienstag. Er hat es ohne uns versucht.'] }, { id: 'wrack2', wann: ['seit wrack 5.5'], tu: ['sag kreidler Daheim klopfe ich auch. Auf Fichte. Wenn das Brett antwortet, wird es eine Geige.'] },
    { id: 'gross', wann: ['war gefunden_g'], tu: ['sag kreidler Herrgott. Das ist ein Cello.'] }, { id: 'gross2', wann: ['seit gross 3'], tu: ['sag kreidler Eine für Panzer. Die trägt dich und mich und alle zwölf. Den Lastwagen, der danach kommt, trägt sie nicht.', 'tipp gross'] }, { id: 'gross3', wann: ['seit gross2 8'], tu: ['sag kreidler Ich hab nichts gehört. Hast du was gehört?'] }, { id: 'grossf', wann: ['war fahne_g'], tu: ['sag kreidler Ist gut. Dann hast du was gehört.'] },
    { id: 'draht', wann: ['oben 1080'], tu: ['punkt', 'sag kreidler Draht. Und drei Türen darin, so freundlich sind sie.'] },
    { id: 'uebt', wann: ['oben 860', 'winde 0'], tu: ['sag kreidler Immer dieselbe Stelle. Ihm klemmt eine Taste, darum kommt er nicht drüber.'] },
    { id: 'da', wann: ['war faden', 'nicht zug_'], tu: ['punkt', 'horcht', 'mitgeh 372 516', 'blatt faden'] },
    { id: 'heim', wann: ['seit da .2'], tu: ['merk fertig_', 'mitgeh 372 516', 'ziel Zurück am Faden, hol die Leute', 'ende 384,2380 zum Graben', 'tipp zurueck'] },
    { id: 'uhrwarn', wann: ['uhr 385', 'nicht zug_'], tu: ['sag held Bald sieben. Er wartet nicht.'] },
    { id: 'stehen', wann: ['merk fertig_', 'unten 2060', 'nicht zug_'], tu: ['minenleute'] },
    { id: 'holt', wann: ['merk fertig_', 'unten 2352', 'nicht zug_'], tu: ['punkt', 'merk zug_', 'uhrweg', 'minenleute', 'blatt leute'] },
    { id: 'spaet', wann: ['uhr 420', 'nicht zug_'], tu: ['merk zug_', 'merk spaet_', 'uhrweg', 'minenleute', 'losgehen', 'sag leutnant Sieben Uhr. Vorwärts mit ihnen!', 'ziel Sie gehen los. Bleib vor ihnen!'] },
    { id: 'treffen', wann: ['merk spaet_', 'leutenah 74'], tu: ['punkt', 'merk warnah_', 'blatt leute'] },
    { id: 'hell1', wann: ['merk zug_'], tu: ['keinlicht', 'mond .34', 'winde 0 aus', 'frieden alle'] }, { id: 'hell2', wann: ['seit hell1 14'], tu: ['mond .5'] }, { id: 'hell3', wann: ['seit hell1 32'], tu: ['mond .66'] },
    { id: 'voran', wann: ['seit holt .2'], tu: ['losgehen', 'ziel Geh vor ihnen her, genau am Faden', 'ende 384,540 zum Haselstrauch', 'tipp voran'] }, { id: 'voran2', wann: ['seit treffen .2'], tu: ['ziel Geh vor ihnen her', 'ende 384,540 zum Haselstrauch', 'tipp voran'] },
    { id: 'musikaus', wann: ['seit hell1 8'], tu: ['sag held Er spielt nicht mehr.'] },
    { id: 'halt', wann: ['stehtstill', 'nicht gerufen_'], tu: ['tipp rufen'], oft: 30 }, { id: 'ger', wann: ['war weiter'], tu: ['merk gerufen_'] },
    { id: 'pfeift', wann: ['merk zug_', 'merk fertig_', 'oben 900'], tu: ['sag kreidler Hierher. Immer dem Ton nach.'] },
    { id: 'zw', wann: ['angekommen', 'oben 600'], tu: ['punkt', 'merk da_'] }, { id: 'zwoelf', wann: ['seit zw 0', 'verluste 1'], tu: ['merk fehlt_'] }, { id: 'zwei', wann: ['seit zw 0', 'verluste 2'], tu: ['merk fehlen_'] },
    { id: 'wald', wann: ['seit zw .8'], tu: ['blatt wald'] }, { id: 'aus', wann: ['seit wald .3'], tu: ['aus drueben'] },
  ],
  tipps: {
    gehen: ['Mit dem linken Daumen gehst du. Kreidler kommt nach.', 'Mit WASD oder den Pfeiltasten gehst du. Kreidler kommt nach.'],
    klopfen: ['Tippe auf KLOPFEN und achte auf die Ringe: Was darunterliegt, antwortet. Im Gehen hörst du nur halb so weit.', 'Klopfen mit K. Achte auf die Ringe: Was darunterliegt, antwortet. Im Gehen hörst du nur halb so weit.'],
    kasten: ['Große, langsame Ringe heißen: ein Kasten. Geh drum herum, oder geh nah heran und steck ein FÄHNCHEN. Wo ein Fähnchen steckt, kannst du ihn auch HERAUSNEHMEN.', 'Große, langsame Ringe heißen: ein Kasten. Geh drum herum, oder geh nah heran und steck ein Fähnchen (E). Noch einmal E nimmt ihn heraus.'],
    zwoelf: ['Der rote Faden ist deine Spur. Morgen früh gehen zwölf Menschen darauf, und keiner geht so genau wie du. Halte Abstand, eine Armlänge und mehr.', 'Der rote Faden ist deine Spur. Morgen früh gehen zwölf Menschen darauf, und keiner geht so genau wie du. Halte Abstand, eine Armlänge und mehr.'],
    musik: ['Oben steht, wenn drüben einer spielt. In den Pausen tragen die Schläge weit.', 'Oben steht, wenn drüben einer spielt. In den Pausen tragen die Schläge weit.'],
    licht: ['Steigt eine Leuchtkugel auf: HINLEGEN und warten. Im Liegen fühlt deine Hand auch, was vor dir im Schnee liegt.', 'Steigt eine Leuchtkugel auf: hinlegen (Leertaste) und warten. Im Liegen fühlt deine Hand auch, was vor dir im Schnee liegt.'],
    luecke: ['Die mittlere Lücke ist so eng, dass du den Kasten HERAUSNEHMEN musst. An den Seiten ist mehr Platz.', 'Die mittlere Lücke ist so eng, dass du den Kasten herausnehmen musst (E). An den Seiten ist mehr Platz.'],
    gross: ['Du kannst ein Fähnchen daraufstecken. Dann sieht der Fahrer sie morgen. Oder du gehst weiter.', 'Du kannst ein Fähnchen daraufstecken (E). Dann sieht der Fahrer sie morgen. Oder du gehst weiter.'],
    zurueck: ['Klopf auch auf dem Rückweg. Was dicht am Faden liegt, braucht ein Fähnchen.', 'Klopf auch auf dem Rückweg (K). Was dicht am Faden liegt, braucht ein Fähnchen (E).'],
    voran: ['Sie gehen, wenn du gehst, und bleiben stehen, wenn du stehst. Ein Fähnchen kannst du auch jetzt noch stecken.', 'Sie gehen, wenn du gehst, und bleiben stehen, wenn du stehst. Ein Fähnchen kannst du auch jetzt noch stecken.'],
    rufen: ['Sie rühren sich nicht mehr. Du musst etwas sagen: RUFEN.', 'Sie rühren sich nicht mehr. Du musst etwas sagen: rufen (R).'],
  },
  ausgaenge: ['drueben', 'verwundet'], tafel: { verwundet: ['Du liegst im Schnee', 'Es ist sehr still. Dann ist Kreidler da und sagt, dass du nicht hinsehen sollst.'] }, ende: { y: 540, t: 'am Haselstrauch' },
  stimmen: { kreidler: ['Kreidler'], leutnant: ['Der Leutnant', 384, 2440], lehrerin: ['Die Lehrerin'], mohr: ['Mohr'], walja: ['Das Mädchen'] },
  zahlen: S => ({ heil: 12 - minenRest(S), klopfer: S.mi.n || 0, heraus: S.mi.heraus }),
  bericht(S, w, aus) { const n = minenRest(S), g_ = S.mi.q.find(q => q.a === 'g'); w[n ? n > 1 ? 'geige_weniger' : 'geige_elf' : 'geige_zwoelf'] = 1; if (w.tritt_) w.geige_zehen = 1; if (aus === 'drueben' && g_.n) w[g_.f ? 'geige_gemeldet' : 'geige_gross'] = 1; },
  rufen: { horch: ['Slyschisch?', 'Schto eto?', 'Ticho!'], alarm: ['Kto tam?', 'Stoj! Kto idjot?'], bombe: ['Mina!'], verloren: ['Nikowo.', 'Sajaz, nawerno.'], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { weiter: ['lehrerin: Sled w sled!'], getastet: ['held: Da ist etwas. Eine Kante.'] },
  szenen: {
    faden: `
@ wald nacht mondlos schnee | kreidler42 ml kniet | du r mantel feld
> Der Faden ist zu Ende. Kreidler bindet ihn an einen Haselstrauch, mit einem Knoten, den er sonst für Saiten nimmt. Dann bleibt er am Boden sitzen, den Rücken am Strauch, ein Ärmel aus Wolle, einer aus Hemd.
{wenn r0_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. Da liegt nichts näher als ein Arm. Da kann man durchgehen wie durch eine Stube.
{wenn r1_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An einer Stelle liegt etwas zu nah. Für dich war es weit genug. Für zwölf ist es das nicht.
{wenn r2_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An zwei Stellen liegt etwas zu nah. Für dich war es weit genug. Für zwölf ist es das nicht.
{wenn r3_}kreidler42: Ich bin hinter dir gegangen und hab gehorcht. An drei Stellen liegt etwas zu nah, vielleicht an mehr. Für dich war es weit genug. Für zwölf ist es das nicht.
> Einer muss hierbleiben und das Ende halten, sagt er. Dass seine Finger nichts mehr halten, sagt er nicht.
{wenn r0_}kreidler42: Hol sie. Und trödle nicht, der da hinten hat eine Uhr.
{wenn !r0_}kreidler42: Klopf den Rückweg ab. Häng ein Fähnchen dran, wo es eng ist. Und dann hol sie, der da hinten hat eine Uhr.`,
    leute: `
@ graben schnee | walja42 l | baba42 ml | samowar42 mr weit | du r mantel feld
{wenn !spaet_}> Sie stehen im Graben, weil man sie dort hingestellt hat. Zwölf Menschen, mit dem, was man in fünf Minuten nimmt. Ein Samowar. Ein Huhn in einem Korb. Ganz vorn ein Mädchen von neun Jahren, ganz hinten eine Frau mit Brille, und hinter ihr der Obergefreite Mohr mit dem Gewehr.
{wenn spaet_}> Der Leutnant hat nicht gewartet. Auf einmal stehen sie vor dir auf dem Faden, einer hinter dem anderen, zwölf Menschen, mit dem, was man in fünf Minuten nimmt. Ein Samowar. Ein Huhn in einem Korb. Vorn ein Mädchen von neun Jahren, hinten eine Frau mit Brille, und hinter ihr der Obergefreite Mohr mit dem Gewehr.
lehrerin42: Ich war Lehrerin für Deutsch. Sagen Sie mir, wie wir gehen sollen, dann sage ich es ihnen. Warum, müssen Sie nicht sagen. Das wissen sie.
> Du zeigst auf den roten Faden und dann auf deine Stiefel. Genau hier. Nur hier.
lehrerin42: Dafür haben wir ein Wort. Sled w sled, Spur in Spur. So gehen die Wölfe.
> Das Mädchen stellt seinen Filzstiefel in deinen Abdruck, um zu sehen, ob er passt. Er passt dreimal hinein. Dann hält es sich an deinem Mantel fest.
@ graben schnee | lehrerin42 l nah | du r mantel feld
lehrerin42: Und Sie haben überall geklopft?
?? Hinter ihr hören elf Leute zu, die kein Deutsch können und trotzdem auf deine Antwort warten. Was sagst du ihr?
? „Ja. Überall. Gehen Sie einfach hinter mir her.“
?> Sie übersetzt es, und jemand in der Mitte lacht vor Erleichterung. Es ist ein gutes Gefühl. Du wünschst dir, es würde auch stimmen.
? „Ich habe geklopft. Ob es reicht, weiß ich nicht. Sehen Sie auf Ihre Füße.“ {geige_ehrlich}
?> Sie übersetzt es genau so, du hörst es am Ton. Danach redet keiner mehr. Sie sehen alle nach unten.`,
    wald: `
@ wald schnee | lehrerin42 l | walja42 ml | du mr mantel feld | mohr42 r weit
{wenn !fehlt_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter, und dann sagt sie es auf Deutsch, damit ihr es auch wisst: zwölf.
{wenn fehlt_ & !fehlen_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter. Elf, sagt sie auf Deutsch, damit ihr es auch wisst. Dann sagt sie einen Namen, und den übersetzt sie nicht.
{wenn fehlen_}> Der Faden endet am Haselstrauch. Die Lehrerin geht an ihnen entlang und berührt jeden an der Schulter. Dann sagt sie Namen, auf Russisch, nicht laut. Es sind die, die fehlen.
{wenn tot_korb_}> Das Huhn ist noch da. Es sitzt in dem Korb, und der Korb steht auf der Straße, dreißig Meter hinter euch.
{wenn tot_matwej_}> Den Samowar trägt niemand mehr.
mohr42: Weiter, hat der Leutnant gesagt. Bis zum Stützpunkt, zwei Kilometer, und sie immer vorneweg. Ich kann auch nichts dafür.
@ wald schnee | kreidler42 m kniet | mohr42 r weit
> Kreidler klopft. Erst geradeaus auf die Straße, dann links, wo der Wald anfängt, und jedes Mal hält er das Ohr ans Holz.
kreidler42: Geradeaus liegt noch etwas. Links nicht. Links sind nur Wurzeln.
> Er sagt es zu dir, aber so laut, dass Mohr es hören muss. Links im Wald liegen die Russen, hundert Meter weit, vielleicht weniger. Es sind die Leute dieser Leute.
?? Mohr hat das Gewehr. Aber wo man hintreten darf, wisst nur ihr zwei. Wohin schickst du sie?
? „Nach links, in den Wald. Und wer vom Faden heruntergeht, Mohr, der ist tot.“ {geige_frei}
?> Mohr sieht auf den Schnee neben seinen Stiefeln, und du siehst, wie er sich entschließt, stehen zu bleiben. Die Lehrerin legt die Hände an den Mund und ruft in den Wald, ein einziges Wort: Swoi! Das heißt: Wir gehören zu euch. Es knackt zwischen den Bäumen. Niemand schießt.
? „Geradeaus. So ist es befohlen.“ {geige_weiter}
?> Kreidler steht auf, ohne dich anzusehen, und geht vor ihnen her. Er klopft jeden Schritt ab, zwei Kilometer weit, bis zum Mittag. Das hat ihm keiner befohlen.
? „Zurück ins Dorf, alle, am selben Faden.“ {geige_zurueck}
?> Mohr ist froh, dass er umdrehen darf. Die Lehrerin nicht. „Nächste Woche gibt es eine andere Straße“, sagt sie, sehr freundlich, wie man einem Schüler sagt, dass er sich verrechnet hat.`,
  },
};

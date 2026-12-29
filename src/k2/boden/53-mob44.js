/* ===== Einsatz „Der Apfelbaum“, ein Dorf in Westfalen, Spätsommer 1944 =====
   Belegt: Von 1943 bis 1945 wurden abgesprungene alliierte Flieger in Deutschland von Zivilisten, Polizisten, Parteileuten und Soldaten getötet. Rund 225 Fälle sind einzeln nachgewiesen, die Schätzungen reichen von 350 bis über 1.000 und in einer neueren Arbeit bis 3.000. Himmler wies die Polizei am 10. August 1943 an, sich in Auseinandersetzungen zwischen „Volksgenossen“ und abgesprungenen Fliegern nicht einzumischen, Bormann unterrichtete die Partei am 30. Mai 1944.
     In Rüsselsheim wurden am 26. August 1944 acht Amerikaner durch die Stadt geführt und mit Steinen, Hämmern und Schaufeln angegriffen, sechs starben; ihre beiden Bewacher griffen nicht ein. Fliegeralarm rettete zwei. In Hüttersdorf fand man einen Flieger in einem Baum hängen, Zivilisten halfen ihm herunter; er wurde später getötet. Gefangene Flieger kamen sonst in das Durchgangslager der Luftwaffe in Oberursel.
     Hamm wurde 1944 mehrmals von amerikanischen Bombern angegriffen, das Ziel war der Rangierbahnhof. In Quincy, Illinois, stammten viele Familien aus Westfalen.
   Erfunden: Kleinenholte, alle Leute darin, Leo Hegemann und Hannes. 2.000 Punkte Dorfstraße sind gut hundert Meter.
   Kräfte: vierzehn Leute aus dem Dorf, ein Ortsgruppenleiter, ein alter Mann von der Landwacht mit einer Jagdflinte. Kein Schuss. Regeln in 09-zmob.js. */
const APFEL44 = [[440, 2390, 74], [140, 2330, 62], [268, 2500, 60], [120, 2590, 64], [716, 2338, 60], [742, 2540, 64], [836, 2430, 56], [800, 2700, 64], [290, 2690, 56], [420, 2620, 58], [240, 2280, 54]], LINDE44 = [[296, 1690, 74], [700, 1640, 78], [186, 1080, 76], [214, 300, 60], [640, 620, 58], [150, 480, 62], [760, 960, 54], [96, 1420, 60]];
const GASSE44 = [[450, 2450], [450, 2200], [452, 1900], [424, 1600], [440, 1250], [492, 1000], [474, 640], [432, 470]], BACH44 = [[450, 2450], [560, 2250], [700, 2226], [800, 2170], [800, 1700], [806, 1200], [796, 720], [752, 520], [560, 400], [448, 430]];
const dorf44_ = (id, tracht, x, y, w, mit, o) => ({ id, tracht, x, y, w, mit, ...o });
EINSAETZE.mob44 = {
  id: 'mob44', name: 'Der Apfelbaum', ort: 'Kleinenholte, Westfalen', wann: 'Spätsommer 1944, gegen vier Uhr nachmittags', mond: [.8, .8, 100], tag: 1, sonne: 1, ohne: 1, tarn: 1, scharf: .5, brav: 1, wer: 'Hannes', schwer: 'nieder', fang: 'nieder', wurf: { nie: 1, n: '' }, schuss: [], laut: '',
  stimmen: { leo44: ['Der im Baum'], boekamp44: ['Bökamp, Ortsgruppenleiter'], huels44: ['Frau Hülsmann'], rump44: ['Bauer Rump'], wessel44: ['Der Schmied'], dreyer44: ['Der Lehrer'], ott44: ['Der Briefträger'], karl44: ['Karl'], tacke44: ['Fräulein Tacke'], lies44: ['Die Magd'], bruno44: ['Bruno'], pohl44: ['Der Wirt'], gerling44: ['Die alte Frau Gerling'], henke44: ['Henke'], voss44: ['Frau Voss'], tewes44: ['Tewes, Landwacht'], zofia44: ['Am Brunnen'], pfarr44_: ['Der Pfarrer'], amt44: ['Das Fräulein vom Amt', 640, 1060], fahrer44_: ['Der Fahrer', 470, 330] },
  mob44: {
    gast: { id: 'leo44', tracht: 'leo44', x: 440, y: 2390, hp: 7 }, beul: 6, wege: { gasse: GASSE44, bach: BACH44 },
    tueren: [[378, 2090], [540, 2080], [362, 1840], [530, 1830], [352, 1570], [580, 1310], [384, 1300], [580, 1080], [392, 900], [384, 640], [530, 470]],
    leute: [
      dorf44_('boekamp44', 'boekamp44', 530, 2322, 1, '', { hetzt: 1, sagt: ['Das ist kein Soldat, das ist ein Mörder!', 'Die Polizei hat Weisung, sich da herauszuhalten! Na also!', 'Denkt an Hamm! Denkt an den April!', 'Wer sich vor den stellt, ist nicht besser als er!', 'Heute kontrolliert euch keiner!'], worte: ['Zeigen Sie mir die Weisung. Schriftlich.', 'Wer hat das unterschrieben?', 'Wie schreibt man Bökamp? Mit ö?'], trotz: ['Die liegt in der Dienststelle! Und Sie haben hier nichts zu sagen!', 'Das wissen Sie ganz genau!', 'Was schreiben Sie da? Was wollen Sie mit meinem Namen?'] }),
      dorf44_('huels44', 'huels44', 398, 2316, .6, 'spaten', { zu: { mensch: 1, befehl: -.4 }, alt: 1, sagt: ['Neunzehn war sie. Neunzehn!', 'Im April, in Hamm. Im Bunker!'], worte: ['Sehen Sie ihn an, Frau. Nur einmal, ins Gesicht.', 'Wie hat sie geheißen?'], trotz: 'Meine hat auch einer angesehen. Von oben.', gut: 'Grete. Sie hat Grete geheißen.' }),
      dorf44_('rump44', 'rump44', 344, 2402, .7, 'forke', { zu: { befehl: -.5, meiner: .6 }, alt: 1, sagt: ['Mein Pferd! Auf dem eigenen Acker!', 'Bei der Rübe haben sie uns erwischt, am hellen Tag!'], worte: ['Das waren Jäger. Der hier hat in einem Bomber gesessen.', 'Und Ihr Knecht? Der war doch auch auf dem Acker.'], trotz: 'Das ist mir gleich, in was der gesessen hat!', gut: 'Der? Das war ein Pole.' }),
      dorf44_('wessel44', 'wessel44', 506, 2452, .68, 'hammer', { zu: { befehl: -.6, mensch: .7 }, sagt: ['Mein Heinz liegt bei Witebsk, und der da lebt!', 'Geh weg da, Flieger, sonst trifft es dich!'], worte: ['Bei Witebsk sind viele in Gefangenschaft. Vielleicht Ihr Heinz auch.', 'Vielleicht steht gerade auch einer vor ihm. Mit einem Hammer.'], trotz: 'Sag seinen Namen nicht!', gut: 'Dann hoffe ich, es stellt sich einer dazwischen.' }),
      dorf44_('dreyer44', 'dreyer44', 372, 2466, .5, 'stock', { zu: { befehl: 1, mensch: -.3 }, alt: 1, wirkt: ['karl44', 'bruno44'], sagt: ['Kindermörder! So steht es in der Zeitung!', 'Ganz recht, Herr Bökamp! Ganz recht!'], worte: ['Herr Lehrer, da steht Ihre halbe Klasse und schaut zu.', 'Und was schreiben Sie morgen an die Tafel?'], trotz: 'Dann lernen sie heute etwas fürs Leben.', gut: 'Karl! Bruno! Nach Hause. Sofort.' }),
      dorf44_('ott44', 'ott44', 556, 2404, .4, '', { leicht: 1, zu: { befehl: 1 }, sagt: ['Ich bin nur mitgegangen.'], worte: ['Herr Postbote, haben Sie heute nichts auszutragen?'], trotz: 'Man wird doch schauen dürfen.', gut: 'Doch. Doch, eigentlich schon.' }),
      dorf44_('karl44', 'karl44', 474, 2300, .56, 'stein', { werf: 1, zu: { mensch: .4, meiner: .8 }, sagt: ['Der hat angefangen!', 'Ich hab ihn zuerst gesehen!'], worte: ['Wie alt bist du?', 'Dann leg ihn hin und geh heim.'], trotz: 'Zwölf. Na und?', gut: 'Den Stein behalt ich.' }),
      dorf44_('tacke44', 'tacke44', 322, 2328, .74, 'ziegel', { werf: 1, zu: { mensch: -.7, meiner: .3 }, sagt: ['Drei Nächte im Keller, neben den Toten!', 'Der da hat nicht gerochen, wie das riecht!'], worte: ['Ich weiß, wie es riecht, danach.', 'Es hört nicht auf, wenn Sie werfen. Morgen riecht es wieder.'], trotz: 'Sie wissen gar nichts!', gut: 'Lassen Sie mich. Lassen Sie mich doch einfach.' }),
      dorf44_('lies44', 'lies44', 530, 1962, .42, 'rechen', { leicht: 1, ab: 2200, zu: { befehl: .5, mensch: .5 }, sagt: ['Alle sagen, man soll.'], worte: ['Und was sagst du?'], trotz: 'Mich fragt doch keiner.', gut: 'Ich muss zu den Kühen.' }),
      dorf44_('bruno44', 'bruno44', 376, 1706, .66, 'stein', { ab: 2060, werf: 1, zu: { befehl: .4, meiner: .7, mensch: -.6 }, sagt: ['Feigling! Der steckt mit ihm unter einer Decke!', 'Ich treff ihn! Schaut her!'], worte: ['Nächstes Jahr sitzt du selber in so einem Ding. Und dann springst du ab.', 'Über England. Und da stehen auch zwanzig.'], trotz: 'Ich spring nicht ab!', gut: 'Mein Bruder ist auch abgesprungen.' }),
      dorf44_('pohl44', 'pohl44', 512, 1690, .6, 'stock', { ab: 1920, alt: 1, zu: { befehl: .8 }, sagt: ['In meinem Saal schlafen vierzig Ausgebombte!', 'Einer muss doch dafür zahlen!'], worte: ['Dann haben Sie heute Abend etwas zu erzählen. Überlegen Sie sich, was.', 'Vierzig Leute werden fragen, wo Sie um vier waren.'], trotz: 'Das erzähle ich gern!', gut: 'Ich war heute überhaupt nicht auf der Straße.' }),
      dorf44_('gerling44', 'gerling44', 560, 880, .58, 'stein', { ab: 1130, werf: 1, alt: 1, zu: { mensch: .6, befehl: -.5 }, sagt: ['Da vorn, das Haus! Drei Särge, und einer war kurz!'], worte: ['Er hat das Haus nicht gesehen. Sehen Sie ihn trotzdem an.', 'Der ist auch noch nicht lange aus der Schule.'], trotz: 'Dann soll er jetzt hinsehen!', gut: 'So jung. Das nützt mir auch nichts.' }),
      dorf44_('henke44', 'henke44', 410, 744, .64, 'forke', { ab: 1000, zu: { befehl: .3, meiner: .5 }, sagt: ['Auf die Kinder beim Rübenhacken haben sie geschossen!'], worte: ['War das der hier?', 'Dann wissen Sie es nicht.'], trotz: 'Einer wie der.', gut: 'Nein. Weiß ich nicht.' }),
      dorf44_('voss44', 'voss44', 520, 612, .62, 'besen', { ab: 860, zu: { mensch: .5, befehl: -.3 }, sagt: ['Meiner kommt auch nicht mehr!'], worte: ['Wissen Sie, wie Ihrer gestorben ist?', 'Der hier hat auch jemanden, der das fragen wird.'], trotz: '„Er hat nicht gelitten“, haben sie geschrieben. Das schreiben sie allen!', gut: 'Dann soll die wenigstens nicht fragen müssen.' }),
      dorf44_('tewes44', 'tewes44', 566, 1404, 0, 'flinte', { hilft: 1, sagt: ['Ich darf mich da nicht einmischen. Es gibt ein Rundschreiben.'], worte: ['Dann mischen Sie sich nicht ein. Gehen Sie nur neben ihm her.', 'Weiter, Tewes. Nur nebenher.'], trotz: '', gut: 'Nebenher. Nebenher steht nicht drin.' }),
    ],
  },
  karte: {
    w: 900, h: 2860, saat: 6044, wellen: [[220, 4], [70, 1.6], [21, .6]], wiese: [[0, 0, 900, 2860]],
    fahrweg: [{ p: [[500, 2900], [600, 2730], [630, 2510], [570, 2310], [462, 2170], [452, 1900], [424, 1600], [440, 1250], [492, 1000], [474, 640], [430, 400], [440, 180], [470, -20]], b: 92, sand: 1 }, { p: [[560, 2250], [700, 2226], [800, 2170], [800, 1700], [806, 1200], [796, 720], [752, 520], [560, 400], [430, 400]], b: 46, sand: 1 }, { p: [[452, 1410], [806, 1410]], b: 50, sand: 1 }],
    pflaster: [[486, 1436, 736, 1744]], wasser: [[856, 0, 900, 2250]],
    beete: [[748, 1900, 770, 2110, 'kohl'], [130, 1932, 350, 1996, 'kohl'], [100, 730, 380, 806, 'stangen'], [590, 880, 740, 996, 'kohl'], [40, 1760, 104, 1920, 'blumen']],
    laub: [...APFEL44, ...LINDE44].map(([x, y, r], i) => [x, y, r, i % 9]),
    kasten: [...APFEL44, ...LINDE44].map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 40, 'stamm']).concat([
      [0, 2192, 394, 2200, 14, 'zaun'], [556, 2192, 758, 2200, 14, 'zaun'],
      [150, 2010, 360, 2150, 60, 'scheune44d'], [560, 2010, 726, 2150, 54, 'hof44b'], [120, 1760, 344, 1912, 60, 'hof44'], [548, 1764, 726, 1900, 54, 'hof44'], [140, 1500, 334, 1640, 50, 'schmiede44'],
      [90, 1130, 312, 1330, 80, 'kirch44d'], [312, 1186, 370, 1246, 120, 'turm44'], [594, 1240, 740, 1364, 48, 'spritzen44'], [598, 1010, 742, 1150, 54, 'post44'], [130, 820, 376, 980, 60, 'schule44d'],
      [570, 704, 740, 850, 30, 'brand44h'], [150, 570, 364, 704, 56, 'hof44b'], [548, 424, 690, 552, 54, 'hof44'],
      [600, 1560, 646, 1606, 16, 'brunnen'], [330, 366, 392, 396, 16, 'milch44'], [306, 330, 330, 420, 34, 'bude'], [150, 2150, 210, 2186, 12, 'heu44'], [724, 1764, 740, 1900, 14, 'zaun'], [724, 2010, 740, 2150, 14, 'zaun'],
    ]),
  },
  held: { x: 556, y: 2770, a: -1.9, tracht: 'held44a', druck: 0, verband: 0 },
  ruf: null, dinge: [],
  arbeit: [
    { id: 'leinen', x: 450, y: 2418, r: 40, dauer: 5.2, takt: .8, laut: 0, knopf: 'LEINEN KAPPEN', b: 'schere', wenn: 'merk gesagt_' },
    { id: 'wasser', x: 594, y: 1584, r: 40, dauer: 2.2, takt: .7, laut: 0, knopf: 'WASSER', b: 'tropfen', wenn: 'merk los_ & gast44 600 1584 120' },
    { id: 'post', x: 592, y: 1080, r: 38, dauer: 3.4, takt: .8, laut: 0, knopf: 'TELEFON', b: 'klopfen', wenn: 'merk los_' },
  ],
  trupps: {
    dorf: [{ waffe: 'knueppel', tracht: 'zofia44', id: 'zofia44', x: 664, y: 1556, a: 2.6, fried: 1, fix: 1, bleibt: 1, schwenk: .1 }, { waffe: 'knueppel', tracht: 'pfarr44p', id: 'pfarr44_', x: 384, y: 1286, a: 0, fried: 1, fix: 1, bleibt: 1, schwenk: .05 }],
  },
  ablauf: [
    { id: 'los', wann: ['zeit .2'], tu: ['rein dorf', 'ziel Dort vorn hängt einer im Baum. Geh hin.', 'ende 450,2440 zum Baum'] },
    { id: 'ruft', wann: ['zeit 1.4'], tu: ['sag boekamp44 Na los! Worauf wartet ihr?'] },
    { id: 'baum', wann: ['nah 450 2430 74'], tu: ['blatt baum'] },
    { id: 'wortb', wann: ['merk mob_befehl'], tu: ['erstes44 befehl', 'mob44 an', 'merk gesagt_'] }, { id: 'wortm', wann: ['merk mob_mensch'], tu: ['erstes44 mensch', 'mob44 an', 'merk gesagt_'] }, { id: 'wortx', wann: ['merk mob_meiner'], tu: ['erstes44 meiner', 'mob44 an', 'merk gesagt_'] },
    { id: 'schneid', wann: ['merk gesagt_'], tu: ['ziel Schneide ihn los. Und dreh ihnen nicht zu lange den Rücken zu.', 'tipp blick'] },
    { id: 'ab', wann: ['getan leinen'], tu: ['los44', 'merk los_', 'punkt', 'sag leo44 Okay. Okay. Thank you. Okay.', 'ziel Bring ihn durch das Dorf zur Milchrampe. Dort kommen Wagen vorbei.', 'ende 440,420 bis zur Rampe', 'tipp vor'] },
    { id: 'wand', wann: ['seit ab 11'], tu: ['tipp wand'] },
    { id: 'arm', wann: ['war heb44'], tu: ['tipp arm'] },
    { id: 'gasse', wann: ['gastoben44 2120'], tu: ['punkt', 'sag leo44 How far?'] },
    { id: 'gasse2', wann: ['seit gasse 2.4'], tu: ['sag held Hundert Meter. Geh einfach.'] },
    { id: 'hetze', wann: ['war hetzt44', 'merk los_'], tu: ['tipp hetzer'] },
    { id: 'platz', wann: ['gastoben44 1800'], tu: ['tipp brunnen'] },
    { id: 'trinkt', wann: ['getan wasser'], tu: ['staerkt44 2', 'merk mob_wasser', 'wut44 +.03', 'sag zofia44 Das Pferd haben sie begraben. Staszek auch. Aber da war keiner dabei.'] },
    { id: 'telefon', wann: ['seit leer 1'], tu: ['tipp post'] },
    { id: 'ruft_an', wann: ['getan post'], tu: ['merk mob_post', 'sag amt44 Den Fliegerhorst? Ich verbinde. Und ich habe nichts gehört, gar nichts.'] },
    { id: 'sirene', wann: ['gastoben44 1500'], tu: ['sirene44 an', 'sag boekamp44 In die Keller! Lasst ihn stehen, den holen seine eigenen Leute!', 'ziel Die Straße ist leer. Geht, so weit ihr kommt.'] },
    { id: 'pfarrer', wann: ['nah 440 1290 120', 'merk los_'], tu: ['sag pfarr44_ Ich bete für ihn. Mehr kann ich nicht tun.'] },
    { id: 'pfarrer2', wann: ['seit pfarrer 3.4'], tu: ['sag held Sie könnten die Tür aufmachen.'] },
    { id: 'leer', wann: ['seit sirene 6'], tu: ['blatt strasse'] },
    { id: 'entwarnt', wann: ['seit leer 14'], tu: ['sirene44 aus', 'punkt', 'sag boekamp44 Vorbei! Die sind weiter nach Osten! Heraus mit euch!', 'ziel Sie kommen wieder aus den Häusern. Weiter zur Rampe.'] },
    { id: 'platt', wann: ['seit entwarnt 5', 'merk mob_platt'], tu: ['sag leo44 Lüe, ick häbb Duorst. Un ick häbb Angst.', 'wut44 -.2 alt', 'wut44 -.05'] },
    { id: 'platt2', wann: ['seit platt 3.4'], tu: ['sag boekamp44 Einer von uns! Und lädt uns die Bomben aufs Dach! Das ist noch schlimmer!', 'hetze44 .15'] },
    { id: 'rampe', wann: ['gast44 440 430 74', 'seit entwarnt 1'], tu: ['merk rampe_', 'punkt'] },
    { id: 'wart1', wann: ['merk rampe_', 'merk mob_post'], tu: ['ziel Der Wagen ist unterwegs. Halte an der Rampe aus.', 'sag held Mit dem Rücken an die Rampe. Bleib da stehen.'] }, { id: 'wart2', wann: ['merk rampe_', 'nicht mob_post'], tu: ['ziel Warte an der Rampe, bis ein Wagen kommt.', 'sag held Mit dem Rücken an die Rampe. Bleib da stehen.'] },
    { id: 'kommt1', wann: ['seit wart1 15'], tu: ['fuhre44 470 -170 470 250 4.6'] }, { id: 'kommt2', wann: ['seit wart2 42'], tu: ['fuhre44 470 -170 470 250 4.6'] },
    { id: 'da', wann: ['wagenda44'], tu: ['mob44 aus', 'steigauf44 428 300', 'sag fahrer44_ Was ist denn hier los? Alle Mann von der Straße!', 'ende 440,420 bis zum Wagen'] },
    { id: 'oben', wann: ['war oben44'], tu: ['mobzaehlt', 'blatt rampe'] }, { id: 'fertig', wann: ['seit oben .4'], tu: ['aus lebt'] },
    { id: 'schwach', wann: ['gasthp44 3', 'merk los_'], tu: ['sag leo44 I can’t. Wait. I can’t.', 'tipp schwach'] },
  ],
  tipps: {
    blick: ['Wen du ansiehst, der wird kleiner. Wer in deinem Rücken steht, wird mutiger. Dreh dich um, sooft du kannst, und lass die Schere dafür los.', 'Wen du ansiehst, der wird kleiner. Wer in deinem Rücken steht, wird mutiger. Leinen kappen mit E, dazwischen umdrehen.'],
    vor: ['GEH VOR: Er geht ein Stück allein, und du deckst ihm den Rücken. ZU MIR: Er geht in deiner Spur, dann bestimmst du den Weg. Die Straße ist kurz, der Weg am Bach ist still.', 'E wechselt: Er geht vor, und du deckst ihm den Rücken, oder er geht in deiner Spur, dann bestimmst du den Weg. Die Straße ist kurz, der Weg am Bach ist still.'],
    wand: ['Bleib neben einem Haus stehen, dann stellt er sich mit dem Rücken an die Wand. Von dort kommt keiner.', 'Bleib neben einem Haus stehen, dann stellt er sich mit dem Rücken an die Wand. Von dort kommt keiner.'],
    arm: ['Hebt einer den Arm, dann stell dich dazwischen. Oft sinkt der Arm. Manchmal trifft es dich.', 'Hebt einer den Arm, dann stell dich dazwischen. Oft sinkt der Arm. Manchmal trifft es dich.'],
    hetzer: ['Bökamp wirft nichts. Aber nach jedem Satz von ihm werden die anderen wütender. Rede mit ihm, dann hat er zu tun.', 'Bökamp wirft nichts. Aber nach jedem Satz von ihm werden die anderen wütender. Rede mit ihm (E), dann hat er zu tun.'],
    brunnen: ['Hör zu, was sie rufen, und sprich sie einzeln an. Beim zweiten Mal kehrt fast jeder um. Am Brunnen gibt es Wasser, er könnte es brauchen.', 'Hör zu, was sie rufen, und sprich sie einzeln an (E). Beim zweiten Mal kehrt fast jeder um. Am Brunnen gibt es Wasser, er könnte es brauchen.'],
    post: ['Rechts, hinter der Kirche, ist die Post. Von dort kannst du den Fliegerhorst anrufen, dann kommt der Wagen früher.', 'Rechts, hinter der Kirche, ist die Post. Von dort kannst du den Fliegerhorst anrufen (E), dann kommt der Wagen früher.'],
    schwach: ['Er hält nicht mehr viel aus. Stell ihn an eine Wand und bleib vor ihm.', 'Er hält nicht mehr viel aus. Stell ihn an eine Wand und bleib vor ihm.'],
  },
  ausgaenge: ['lebt', 'tot', 'nieder'], ende: { x: 450, y: 2440, t: 'zum Baum' },
  tafel: { tot: ['Vor der Rampe', 'Er steht nicht mehr auf. Auf einmal hat jeder etwas vor, und die Straße ist leer.'], nieder: ['Ein Stein', 'Du sitzt auf der Straße und siehst nur noch Schuhe. Sie gehen alle an dir vorbei, in eine Richtung.'] },
  zahlen: S => ({ um: S.mo.um, hp: S.mo.hp, treff: S.mo.treff }),
  bericht(S, w) { mobzaehlt_(S); for (const m of ['mob_heil', 'mob_schlimm', 'mob_viele']) if (S.w[m]) w[m] = 1; else delete w[m]; for (const [id, m] of [['huels44', 'mob_huels'], ['wessel44', 'mob_wessel'], ['bruno44', 'mob_bruno'], ['tacke44', 'mob_tacke']]) if (S.leute.some(q => q.id === id && q.z === 'geht') || S.er['umid_' + id] !== undefined) w[m] = 1; if (S.er.hilft44 !== undefined) w.mob_tewes = 1; },
  rufe: { gast44: ['leo44: Ah!', 'leo44: Please!', 'leo44: Don’t. Please don’t.', 'held: Steh auf. Du musst stehen.'], beule44: ['held: Der war für mich. Noch einer?', 'held: Und? Geht es Ihnen jetzt besser?', 'held: Weiter. Es ist nichts.'], hilftnicht44: ['tewes44: Ich habe nichts getan, Herr Bökamp. Ich bin nur gegangen.'], wand44: ['held: An die Wand. So ist es gut.'] },
  szenen: {
    baum: `
@ dorf | fallschirm 50 46 s110 | leo44 50 weit angst hebt | boekamp44 l zeigt ruft | huels44 78 weit zorn | du r hinten
> Er hängt zwei Meter über dem Gras, zwischen Äpfeln, und dreht sich langsam. Ein Schuh fehlt ihm. Er ist sehr jung, und er hält die Hände hoch, so gut das geht, wenn man in Gurten hängt.
> Unter ihm stehen acht Leute mit dem, was gerade in der Nähe war: ein Spaten, eine Forke, ein Hammer, zwei halbe Ziegel. Keiner fängt an. Alle warten darauf, dass einer anfängt.
boekamp44: Gehen Sie weiter, Kamerad! Das ist hier keine Sache der Wehrmacht. Die Polizei kommt nicht. Ich habe es denen gestern noch einmal vorgelesen.
> Sein Hemd ist braun und frisch gebügelt. Er steht hinter den anderen und nicht davor.
@ dorf | huels44 l zorn hebt | wessel44 34 weit zorn | leo44 60 weit angst hebt | du r
> Sie sehen dich an. Du bist der Einzige in Uniform, der nichts in der Hand hat. Was du jetzt sagst, ist das Einzige, was du ihnen allen auf einmal sagen kannst.
?? Danach musst du jeden einzeln nehmen. Was rufst du?
? „Gefangene Flieger gehören der Luftwaffe. Wer ihn anfasst, vergreift sich an einem Befehl!“ {mob_befehl}
?> Der Lehrer nimmt den Stock ein wenig herunter, der Briefträger geht einen halben Schritt zurück. Der Schmied nicht. „Befehl“, sagt er, als hätte er in etwas Faules gebissen.
? „Der ist nicht älter als eure Söhne. Schaut ihn euch doch an!“ {mob_mensch}
?> Frau Hülsmann schaut wirklich hin, und du siehst, dass sie es nicht wollte. Fräulein Tacke aus Dortmund fängt an zu lachen, ganz hoch. „Söhne!“, sagt sie.
? „Den habe ich heruntergeholt! Der gehört mir!“ {mob_meiner}
?> Es wirkt sofort, und es wirkt bei allen. Sie machen dir Platz wie einem, der seine Beute abholt. „Bravo!“, ruft Bökamp. „Dann zeigen Sie uns, was man mit so einem macht!“`,
    strasse: `
@ dorf | leo44 l muede | du r ernst
> Die Sirene hört auf. So leise ist ein Dorf sonst nie. Auf der Straße liegen eine Forke, ein Holzschuh und ein halber Ziegel, und mitten darauf steht ihr zwei. Sehr hoch oben brummt es, das sind seine Leute, auf dem Heimweg.
leo44: Hegemann. Leo Hegemann. Quincy, Illinois. Waist gunner.
> Er zeigt auf sich, dann nach oben, dann schießt er mit zwei Fingern aus einem Fenster, das nicht da ist.
leo44: Meine Oma, die is van hier. Van Westfaolen. Tohuse küert se bloß Platt.
> Es dauert einen Augenblick, bis du begreifst, dass das kein Englisch war. Er spricht Platt. Es klingt wie bei Bauer Rump, nur vor sechzig Jahren.
@ dorf | leo44 l nah angst | du r nah
held: Wo wart ihr heute?
leo44: Hamm. The yards. De Bahnhoff.
held: Ihr habt die Stadt getroffen. Im April.
leo44: Ick weet. We saw it.
?? In einer Minute kommen sie wieder heraus. Soll er mit ihnen reden, in ihrem eigenen Platt?
? „Sag es ihnen. Sag irgendetwas, so wie deine Oma es sagt.“ {mob_platt}
?> Er nickt und bewegt schon die Lippen, wie ein Kind vor dem Gedicht. Du denkst: Und wenn er Kowalski hieße, und die Oma wäre aus Krakau?
? „Halt den Mund. Sonst denken sie, du bist ein Verräter.“ {mob_stumm}
?> Er versteht das Wort, denn es klingt auf Platt genauso. Er macht den Mund zu und sieht dich lange an. Es ist nicht viel, was er dabeihat, und du hast ihm gerade gesagt, dass er es wegwerfen soll.`,
    rampe: `
@ dorf | lkw 70 64 s120 | boekamp44 l zorn zeigt | leo44 60 weit sitzt | du r muede
> Er sitzt auf der Ladefläche zwischen zwei leeren Kisten.
boekamp44: Das wird gemeldet! Name! Einheit!
> Hinter ihm gehen sie auseinander. Es geht schnell. Einer hebt im Weggehen einen Ziegel auf und legt ihn auf eine Mauer, ordentlich, als wäre er von dort heruntergefallen.
?? Bökamp hat ein Notizbuch in der Hand und einen Bleistift hinter dem Ohr. Was machst du?
? Du sagst ihm deinen Namen. {mob_gemeldet}
?> „Wieland“, sagst du, „mit ie.“ Er schreibt es auf. Seine Hand zittert, und er muss es zweimal schreiben.
? Du nimmst ihm den Bleistift aus der Hand und schreibst seinen auf. {mob_notiz}
?> „Bökamp. Mit ö und mit k“, sagst du beim Schreiben. „Vorname?“ – „Friedrich“, sagt er, ehe ihm einfällt, dass er nicht muss. Du faltest den Zettel zweimal und steckst ihn in das Soldbuch.`,
  },
};

/* ===== Einsatz „Mondfeld“, nördlich von Lyon, Nacht zum 25. September 1942 =====
   Belegt: Bei Vollmond landeten Westland Lysander der Royal Air Force auf Wiesen und Stoppelfeldern in Frankreich. Drei Taschenlampen bildeten ein auf dem Kopf stehendes L, etwa 140 Meter lang; erst musste der verabredete Buchstabe stimmen.
   Die Maschinen waren unbewaffnet, der Pilot flog allein, nach Karte und Uhr. Das Umladen dauerte meist keine drei Minuten. Weicher Boden war die größte Gefahr. Der Süden war bis November 1942 nicht besetzt; gesucht wurde dort von der französischen Polizei, und seit dem Spätsommer fuhren deutsche Peilwagen durch Lyon.
   Vénissieux: Ende August 1942 wurden in der Gegend von Lyon über tausend ausländische Juden verhaftet. 108 Kinder brachten Helfer in der Nacht zum 29. August aus dem Lager, die Eltern mussten unterschreiben, dass sie auf sie verzichten. 545 Menschen wurden ausgeliefert.
   Erfunden: das Feld, Toinette, Julien, Armand, das Mädchen, der alte Bonnet mit seinen Kühen und die beiden Gendarmen. Dass eines der Kinder ausgeflogen wurde, ist nicht bekannt. Das Feld ist hier kürzer als in Wirklichkeit.
   Die Regeln stehen in 09-landefeld.js: Kühe am Strick, Wind, drei Lampen nach Schritten, Morsezeichen, Landung, Umladen, Spuren. */
EINSAETZE.mondfeld = {
  id: 'mondfeld', name: 'Mondfeld', ort: 'Bei Lyon', wann: '24. September 1942, elf Uhr abends, Vollmond', mond: [.5, .56, 500], ohne: 2, tarn: 1, scharf: .5, fang: 'gefasst', laut: '', wurf: { n: 'Steine' },
  karte: {
    w: 1240, h: 2760, saat: 2409, wellen: [[260, 3.4], [80, 1.8], [22, .8]], weg: [[0, 2408, 1240, 2472], [446, 2300, 534, 2412], [570, 2470, 620, 2560]], wiese: [[0, 0, 1240, 2412], [0, 2466, 1240, 2760]], stoppel: [[98, 294, 872, 2364]],
    laub: [[130, 250, 27, 0], [236, 236, 25, 1], [342, 252, 28, 2], [448, 238, 26, 0], [554, 250, 27, 1], [660, 236, 25, 2], [766, 252, 28, 0], [872, 240, 26, 1], [978, 252, 27, 2], [1084, 238, 25, 0], [40, 2580, 46, 1], [1190, 2540, 44, 2], [330, 2700, 42, 0], [1060, 1140, 36, 1]],
    kasten: [
      [84, 296, 100, 1236, 30, 'hecke'], [84, 1364, 100, 2376, 30, 'hecke'], [866, 296, 882, 1344, 30, 'hecke'], [866, 1466, 882, 2376, 30, 'hecke'], [100, 2360, 440, 2376, 30, 'hecke'], [540, 2360, 1240, 2376, 30, 'hecke'], [882, 1064, 1224, 1080, 30, 'hecke'], [882, 1760, 1224, 1776, 30, 'hecke'], [1208, 1080, 1224, 1760, 30, 'hecke'],
      [884, 1470, 960, 1482, 12, 'gatter42'], [440, 2296, 452, 2358, 12, 'gatter42'], [20, 1366, 82, 1378, 12, 'gatter42'],
      [792, 2172, 852, 2232, 40, 'heu'], [792, 470, 852, 530, 40, 'heu'], [176, 1500, 232, 1556, 38, 'heu'], [168, 880, 224, 936, 38, 'heu'], [790, 1240, 846, 1296, 38, 'heu'], [980, 1130, 1036, 1186, 34, 'heu'],
      [396, 2518, 560, 2532, 17, 'trocken41'], [632, 2518, 790, 2532, 17, 'trocken41'], [800, 2540, 990, 2660, 58, 'kate'], [1020, 2560, 1110, 2700, 44, 'schuppen'], [700, 2690, 734, 2724, 16, 'brunnen'], [250, 2560, 330, 2610, 20, 'karren'],
      ...[[130, 256], [236, 242], [342, 258], [448, 244], [554, 256], [660, 242], [766, 258], [872, 246], [978, 258], [1084, 244]].map(([x, y]) => [x - 6, y - 6, x + 6, y + 6, 60, 'pappel42']),
    ],
  },
  fuer: L => L.wenn('held.mann') ? {} : { held: { x: 596, y: 2608, a: -1.57, tracht: 'heldin42', druck: 0, verband: 0 } },
  held: { x: 596, y: 2608, a: -1.57, tracht: 'held42', druck: 0, verband: 0 },
  feld: { x: 480, enden: [2080, 620], y0: 330, y1: 2350, s: 10, weit: [138, 156], quer: [16, 27], helfer: ['toinette', 'julien'], ruft: '.-..', antwort: '-..', warte: 75, mieten: [[822, 2202], [822, 500]], koffer: 3, weide: [884, 1082, 1206, 1758], rauch: [860, 2574] },
  kameraden: [{ id: 'toinette', tracht: 'toinette42', x: 540, y: 2566 }, { id: 'julien', tracht: 'julien42', x: 650, y: 2570 }, { id: 'armand', tracht: 'armand42', x: 700, y: 2586 }, { id: 'colette', tracht: 'colette42', klein: 1, x: 520, y: 2596 }, { id: 'neue', tracht: 'neue42', x: 480, y: 2100, fort: 1 }],
  dinge: [], arbeit: [],
  trupps: {
    streife: [{ id: 'brig', waffe: 'laterne', licht: 1, tracht: 'gendrad42', x: 14, y: 2450, a: 0, geht: 1, pfad: [[420, 2450, 0, 2.3], [1226, 2446, 0, 2.5]] }, { id: 'jung', waffe: 'knueppel', tracht: 'gendrad42', x: 14, y: 2420, a: 0, geht: 1, pfad: [[360, 2422, 0, 2.2], [1226, 2422, 0, 2.5]] }],
    kuehe: [['k1', 520, 1430, .4], ['k2', 420, 1560, 2.6], ['k3', 600, 1270, -1], ['k4', 380, 1330, 1.8], ['k5', 560, 1620, 3.6]].map(([id, x, y, a]) => ({ id, kuh: 1, fried: 1, waffe: 'knueppel', tracht: 'kuh', x, y, a })),
    sucher: [{ id: 'brig2', waffe: 'laterne', licht: 1, tracht: 'gend42', x: 40, y: 1296, a: 0, pfad: [[132, 1300, 7]] }, { id: 'jung2', waffe: 'knueppel', tracht: 'gend42', x: 34, y: 1330, a: 0, pfad: [[128, 1332, 7]] }],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein streife', 'rein kuehe', 'ziel Warte, bis die Straße leer ist', 'ende 490,2372 zum Gatter', 'tipp still'] },
    { id: 's1', wann: ['seit start .5'], tu: ['sag toinette Runter. Da sind Räder auf der Straße.'] }, { id: 's2', wann: ['seit start 4.4'], tu: ['sag jung Bei Vollmond kann meine Frau nicht schlafen.'] }, { id: 's3', wann: ['seit s2 3.6'], tu: ['sag brig Bei Vollmond hab ich immer Dienst. Komisch, was?'] },
    { id: 'los', wann: ['fort jung'], tu: ['ziel Über die Straße, aufs Feld', 'sag toinette Jetzt. Einer nach dem anderen.', 'leute 490,2400 toinette julien armand colette'] }, { id: 'los2', wann: ['seit los 4'], tu: ['leute 494,2260 toinette julien armand colette'] }, { id: 'los3', wann: ['seit los 7'], tu: ['leute 790,1330 toinette julien armand colette'] },
    { id: 'feld', wann: ['oben 2320'], tu: ['punkt', 'ziel Bring die Kühe von der Bahn', 'ende 520,1450 bis zur Kuh mit der Glocke', 'tipp kuehe', 'sag toinette Fünf Kühe. Bonnet hat sie draußen gelassen. So sagt er nein.'] },
    { id: 'strick', wann: ['war strick', 'nicht feld_'], tu: ['ziel In die Weide, durchs Gatter', 'ende 1000,1420 in die Weide', 'tipp strick'] },
    { id: 'frei', wann: ['kuehefrei'], tu: ['punkt', 'merk feld_', 'ziel Woher weht der Wind?', 'ende 480,1400 zurück aufs Feld', 'tipp wind', 'sag julien Er muss gegen den Wind landen. Sonst rollt er uns in die Pappeln oder in die Hecke.'] },
    { id: 'rauch', wann: ['seit frei 6'], tu: ['sag toinette Sieh mal, der Schornstein. Im September heizt keiner um Mitternacht. So sagt er ja.'] },
    { id: 'a', wann: ['gesteckt a', 'nicht a_'], tu: ['merk a_', 'ziel Geh 150 Schritte, dahin, wo der Wind herkommt', 'feldziel b bis zur Lampe B', 'tipp b'], oft: .2 }, { id: 'neu', wann: ['merk a_', 'nichts_'], tu: ['vergiss a_', 'vergiss b_', 'vergiss c_', 'ziel Lampe A dort, wo er aufsetzen soll'], oft: .2 },
    { id: 'ruecken', wann: ['gesteckt a', 'rueckenwind', 'nicht gewartet_'], tu: ['sag toinette Warte. Sieh dir das Gras an. Dann hätte er den Wind ja im Rücken.'], oft: 22 },
    { id: 'b', wann: ['gesteckt b', 'nicht b_'], tu: ['merk b_', 'ziel Lampe C: 20 Schritte nach rechts, von ihm aus', 'tipp c'], oft: .2 },
    { id: 'c', wann: ['gesteckt c', 'nicht c_'], tu: ['merk c_', 'ziel Warte im Schatten der Strohmiete', 'feldziel miete zur Strohmiete', 'leute miete armand colette', 'tipp miete'], oft: .2 }, { id: 'verkehrt', wann: ['gesteckt c', 'falscheseite', 'nicht gewartet_'], tu: ['sag julien Hier steht: rechts. Rechts von ihm aus, wenn er kommt. Nicht von uns aus.'], oft: 22 },
    { id: 'hand', wann: ['merk c_', 'beimiete'], tu: ['punkt', 'merk gewartet_', 'blatt hand'] },
    { id: 'm1', wann: ['seit hand 4'], tu: ['motor 1', 'morse an', 'ziel Warte auf den richtigen Motor', 'sag toinette Da! Sieh auf meine Finger.', 'tipp morse'] }, { id: 'm1b', wann: ['seit m1 3.6'], tu: ['sag toinette Zwei Motoren. Zwei! Unserer hat einen.'] },
    { id: 'falsch', wann: ['war gesendet', 'nicht m2_'], tu: ['merk mond_falsch', 'sag julien Licht aus! Das ist keiner von uns!'] }, { id: 'm1c', wann: ['seit m1 15'], tu: ['motor 0', 'sag julien Vorbei. Nach Turin oder sonst wohin.'] },
    { id: 'm2', wann: ['seit m1c 8'], tu: ['punkt', 'merk m2_', 'motor 2', 'morse an', 'ziel Gib ihm das L: kurz lang kurz kurz', 'sag toinette Einer. Ein einziger.', 'tipp zeichen'] },
    { id: 'antw', wann: ['war antwort'], tu: ['merk antw_', 'ziel Schalte die Lampen ein', 'feldziel a zur Lampe A', 'sag julien Er antwortet! Lang, kurz, kurz. Die Lampen!'] },
    { id: 'heim', wann: ['seit m2 52', 'nicht antw_'], tu: ['merk heim_', 'dreht', 'sag julien Er dreht ab. Er dreht ab …'] }, { id: 'heim2', wann: ['seit antw 40', 'nicht an_'], tu: ['merk heim_', 'dreht', 'sag julien Er hat zweimal gewartet. Jetzt dreht er ab.'] }, { id: 'leer', wann: ['seit heim 5'], tu: ['aus leer'] }, { id: 'leer2', wann: ['seit heim2 5'], tu: ['aus leer'] },
    { id: 'an', wann: ['war lampen'], tu: ['merk an_', 'ziel Weg von der Bahn', 'feldziel miete in den Schatten'] },
    { id: 'da', wann: ['war gelandet', 'seit an 0'], tu: ['sag julien Er ist unten. Er ist wirklich unten.'] }, { id: 'zuschnell', wann: ['war gelandet', 'rueckenwind'], tu: ['sag julien Er hat den Wind im Rücken! Bremsen! Bremsen!'] },
    { id: 'fest', wann: ['war fest'], tu: ['ziel Schieb ihn an, hinten am Leitwerk', 'feldziel heck zum Flugzeug', 'sag julien Er hat rechts wenden wollen, und da war kein Licht. Er steckt!', 'leute heck julien toinette'] }, { id: 'freik', wann: ['war frei'], tu: ['ziel Aus dem Weg', 'sag held Weiter! Weiter!'] },
    { id: 'steht', wann: ['war steht'], tu: ['punkt', 'ziel Erst das Gepäck heraus', 'feldziel leiter zur Leiter, links hinten', 'leute leiter armand julien colette toinette', 'tipp laden'] },
    { id: 'ent', wann: ['war entladen'], tu: ['leute aus neue', 'sag neue Bonsoir. Wo ist die Hecke?'] }, { id: 'ent2', wann: ['seit ent 1.2'], tu: ['blatt platz'] },
    { id: 'p1', wann: ['merk mond_kind'], tu: ['laden ARMAND HINEIN|armand, JULIEN HINEIN|julien, DAS KIND HINEIN|colette', 'ziel Hinein mit ihnen'] }, { id: 'p2', wann: ['merk mond_koffer'], tu: ['laden KOFFER HINEIN, KOFFER HINEIN, ARMAND HINEIN|armand, JULIEN HINEIN|julien', 'ziel Hinein mit ihnen'] }, { id: 'p3', wann: ['merk mond_julien'], tu: ['laden KOFFER HINEIN, KOFFER HINEIN, ARMAND HINEIN|armand, DAS KIND HINEIN|colette', 'ziel Hinein mit ihnen'] },
    { id: 'eile', wann: ['war eile'], tu: ['sag julien Er schaut auf die Uhr. Er schaut die ganze Zeit auf die Uhr.'] },
    { id: 'voll', wann: ['war geladen'], tu: ['ziel Zurück, er startet', 'feldziel miete weg von der Fläche', 'sag held Los. Los!'] }, { id: 'voll2', wann: ['seit voll 1.1'], tu: ['startet'] },
    { id: 'g1', wann: ['amboden 26', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Brigadier! Da auf dem Feld!'] }, { id: 'g1f', wann: ['amboden 13', 'merk mond_falsch', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Erst das Blinken und jetzt das! Brigadier!'] }, { id: 'g1x', wann: ['war gestartet', 'nicht gend_'], tu: ['merk gend_', 'rein sucher', 'sag jung2 Brigadier! Das war doch hier!'] },
    { id: 'g2', wann: ['merk gend_'], tu: [] }, { id: 'g3', wann: ['seit g2 8', 'a_unten', 'nicht ab_'], tu: ['geh sucher 470 1960'] }, { id: 'g4', wann: ['seit g2 8', 'a_oben', 'nicht ab_'], tu: ['geh sucher 470 740'] },
    { id: 'ab', wann: ['war gestartet'], tu: ['punkt', 'merk ab_', 'merk mond_ab', 'lampenaus', 'leute 790,1330 toinette julien colette neue', 'ziel Hol die Kühe, ehe jemand fragt', 'ende 930,1410 zur Weide', 'tipp spuren', 'sag toinette Die Kühe! Hol die Kühe wieder herein!'] },
    { id: 'g5', wann: ['seit ab 7'], tu: ['geh sucher 640 1330'] }, { id: 'kamweg', wann: ['seit ab 16'], tu: ['kam toinette weg', 'kam julien weg', 'kam colette weg', 'kam neue weg'] },
    { id: 'k', wann: ['war strick', 'merk ab_', 'amstrick'], tu: ['ziel Treib sie über die Radspuren', 'ende 480,1400 auf die Bahn'] },
    { id: 'brig', wann: ['amstrick', 'merk ab_', 'truppnah sucher 120'], tu: ['frieden alle', 'merk mond_kuh', 'blatt brigadier'] }, { id: 'brig2', wann: ['seit brig .4'], tu: ['geh sucher 60 1300', 'ziel Treib sie über die Radspuren'] },
    { id: 'zu', wann: ['merk ab_', 'getreten .36'], tu: ['punkt', 'merk mond_spuren', 'ziel Durchs Gatter und heim', 'ende 490,2420 durchs Gatter', 'sag held Jetzt waren hier nur Kühe.'] }, { id: 'gehtipp', wann: ['seit ab 40', 'nicht mond_spuren'], tu: ['tipp gehen'] },
    { id: 'fertig', wann: ['merk ab_', 'unten 2392', 'seit ab 3', 'ruhig'], tu: ['aus drueben'] },
  ],
  tipps: {
    still: ['Bleib hinter der Mauer, oder tippe auf HINLEGEN. Bei Vollmond sieht man weit.', 'Bleib hinter der Mauer, oder leg dich hin (Leertaste). Bei Vollmond sieht man weit.'],
    kuehe: ['Geh zu der Kuh mit der Glocke und nimm sie AN DEN STRICK. Die anderen kommen nach.', 'Geh zu der Kuh mit der Glocke und nimm sie an den Strick (E). Die anderen kommen nach.'],
    strick: ['Nicht rennen, sonst reißt sie sich los. Wenn alle in der Weide sind: LOSLASSEN.', 'Nicht rennen, sonst reißt sie sich los. Wenn alle in der Weide sind: loslassen (E).'],
    wind: ['Rauch und Halme zeigen den Wind. Du kannst auch GRAS WERFEN. Lampe A kommt an das Ende der Bahn, von dem aus er gegen den Wind rollt.', 'Rauch und Halme zeigen den Wind. Du kannst auch Gras werfen (E). Lampe A kommt an das Ende der Bahn, von dem aus er gegen den Wind rollt.'],
    b: ['Von Lampe A geradeaus, dem Wind entgegen, und mitzählen: um die 150 Schritte. Falsches Ende? Bei Lampe A kannst du sie wieder AUFNEHMEN.', 'Von Lampe A geradeaus, dem Wind entgegen, und mitzählen: um die 150 Schritte. Falsches Ende? Bei Lampe A kannst du sie wieder aufnehmen (E).'],
    c: ['Jetzt quer: um die 20 Schritte nach rechts. Rechts heißt: so, wie es der Pilot sieht, wenn er von A nach B rollt.', 'Jetzt quer: um die 20 Schritte nach rechts. Rechts heißt: so, wie es der Pilot sieht, wenn er von A nach B rollt.'],
    miete: ['Die Lampen sind noch aus. Wer im Mondschein mitten auf dem Feld steht, den sieht man bis zur Straße.', 'Die Lampen sind noch aus. Wer im Mondschein mitten auf dem Feld steht, den sieht man bis zur Straße.'],
    morse: ['Mit KURZ und LANG gibst du das Zeichen. Aber nur dem richtigen. Toinette zeigt mit den Fingern, wie viele Motoren es sind.', 'Mit K (kurz) und L (lang) gibst du das Zeichen. Aber nur dem richtigen. Toinette zeigt mit den Fingern, wie viele Motoren es sind.'],
    zeichen: ['Der Buchstabe L: KURZ, LANG, KURZ, KURZ. Nicht zu lange dazwischen warten.', 'Der Buchstabe L: K, L, K, K. Nicht zu lange dazwischen warten.'],
    laden: ['Die Leiter hängt links hinten am Rumpf. Komm nie von vorn, da dreht sich der Propeller.', 'Die Leiter hängt links hinten am Rumpf. Komm nie von vorn, da dreht sich der Propeller.'],
    spuren: ['Die Räder haben zwei Striche ins Feld gedrückt. Fünf Kühe können das wegmachen, und wer eine Kuh am Strick hat, der hat nachts auf einem Feld etwas zu suchen.', 'Die Räder haben zwei Striche ins Feld gedrückt. Fünf Kühe können das wegmachen, und wer eine Kuh am Strick hat, der hat nachts auf einem Feld etwas zu suchen.'],
    gehen: ['Du kannst jederzeit durchs Gatter heim. Aber dann stehen die Spuren morgen noch da.', 'Du kannst jederzeit durchs Gatter heim. Aber dann stehen die Spuren morgen noch da.'],
  },
  ausgaenge: ['drueben', 'leer', 'gefasst'], tafel: { gefasst: ['Papiere, bitte', '„Und was machen wir hier, um Mitternacht?“, fragt der ältere Gendarm. Er fragt es müde, wie einer, der die Antwort schon oft gehört hat.'], leer: ['Der Ton wird dünner', 'Ihr steht da und seht in den Mond, bis Toinette die Lampen einsammelt.'] }, ende: { y: 2400, t: 'durchs Gatter' },
  stimmen: { toinette: ['Toinette'], julien: ['Julien'], armand: ['Monsieur Armand'], neue: ['Der Neue'], brig: ['Der Brigadier'], jung: ['Der Junge'], brig2: ['Der Brigadier'], jung2: ['Der Junge'] },
  zahlen: S => ({ schritte: S.lf.n, sekunden: Math.round(S.lf.uhr), gepaart: S.lf.richtig }),
  bericht(S, w, aus) { delete w.gepaart; if (aus === 'drueben' && !w.mond_spuren) w.mond_spurda = 1; if (aus !== 'drueben') delete w.mond_spuren; },
  rufen: { horch: ['Hast du das gesehen?', 'Da ist einer.', 'Wer da?'], alarm: ['Halt! Gendarmerie!', 'Stehen bleiben! Halt!'], bombe: ['Was war das?'], verloren: ['Weg ist er.', 'In der Hecke. Bestimmt in der Hecke.'], laden: [], vor: ['Du links herum!'], unten: [], haende: [], weg: ['Lass. Weiter gehen wir nicht.'] },
  rufe: { vertippt: ['julien: Kurz, lang, kurz, kurz. Nochmal.', 'julien: Ruhig. Von vorn.'], gesendet: ['held: Komm. Komm schon.'], reisst: ['toinette: Langsam. Die gehen, sie rennen nicht.'], beiseite: ['held: Zur Seite!'], neu: ['held: Alles noch einmal.'], entkommen: ['held: Weg. Leise jetzt.'] },
  szenen: {
    hand: `
@ wege nacht | colette42 l sitzt | du mr sitzt nah mantel | toinette42 r weit hinten
> Hinter der Strohmiete ist es schwarz und noch warm, das Stroh hat den Tag behalten. Toinette steht mit der Uhr am Rand. Das Mädchen setzt sich neben dich, ohne zu fragen, und zieht die Knie unter den Mantel.
> Kein Wort Deutsch, hat Toinette ihr gesagt, vor keinem, auch nicht im Schlaf. Daran hält sie sich seit vier Wochen. Sie nimmt deine Hand, dreht sie um und schreibt mit dem Finger hinein, große Druckbuchstaben, wie man sie in der ersten Klasse lernt.
~ DU SAGST AUCH NIE WAS
> Du nickst. Sie wischt deine Hand mit ihrer glatt, wie eine Tafel, und schreibt weiter.
~ WIE HEISST DU IN ECHT
?? Seit fünfzehn Monaten hat dich das niemand gefragt, und du hast versprochen, es niemandem zu sagen. Was schreibst du ihr in die Hand?
? Deinen richtigen Namen, Buchstabe für Buchstabe. {mond_name}
?> Sie macht schnell die Faust zu, als könnte er herausfallen. Dann schreibt sie ihren in deine: LOTTE. Zwei T, und beim zweiten drückt sie fester.
? [held.mann ? HENRI | HENRIETTE], wie es im Ausweis steht.
?> Sie schüttelt den Kopf. Sie weiß, wie ein Name aussieht, den man auswendig gelernt hat. COLETTE, schreibt sie zurück, mit einem Punkt dahinter. Dann seid ihr quitt.
? Nichts. Du legst den Finger auf den Mund.
?> Sie legt ihren auch darauf. So sitzt ihr eine Weile da, zwei, die es ernst nehmen. Dann macht sie deine Hand wieder zu, Finger für Finger, und gibt sie dir zurück.
> Vorn an der Ecke hebt Toinette den Arm.`,
    platz: `
@ wege nacht | lysander 54 46 s200 boden steht | armand42 l weit +koffer | colette42 ml weit | du r nah mantel
> Drei Koffer stehen in den Stoppeln, darin sind Funkgeräte. Der Neue, der mit ihnen gekommen ist, geht schon auf die Hecke zu, ohne sich umzusehen. Der Pilot hat das Dach zurückgeschoben. Gegen den Motor kommt keine Stimme an, er redet mit den Händen: zwei Finger. Dann zeigt er auf die Räder und drückt mit der flachen Hand etwas nach unten, das nachgibt.
> Zwei Leute und das Gepäck, mehr trägt der Boden nicht. Monsieur Armand steht mit seinen beiden Koffern an der Leiter. Darin liegt ein halbes Jahr Arbeit, Fahrpläne, Fabriken, und eine Liste mit elf Adressen, die verbrannt sind und zu denen London keinen mehr schicken darf. Hinter ihm steht Julien. Seit August fahren in Lyon Wagen herum, die ihn beim Funken suchen, und sie waren schon in seiner Straße.
> Toinette hält das Mädchen an der Hand und sieht niemanden an. Von dem Mädchen weiß in London keiner etwas.
julien42: Ich kann den nächsten nehmen. In vier Wochen ist wieder Mond.
?? Zwei Plätze, zwei Koffer, ein Kind von neunzehn Kilo. Es ist dein Feld, darum warten alle auf dich. Wer fliegt?
? „Die Koffer bleiben hier. Das Kind fliegt mit.“ {mond_kind}
?> Armand macht den Mund auf und wieder zu. Er stellt die Koffer hin, ganz gerade nebeneinander, und du siehst, wie er im Kopf anfängt, die elf Adressen aufzusagen.
? „Julien, du nimmst den nächsten Mond. Das Kind fliegt.“ {mond_julien}
?> „Hab ich doch gesagt“, sagt Julien. Er nimmt seinen Schal ab und wickelt ihn dem Mädchen um den Hals, dreimal, weil es da oben zieht.
? „Wie besprochen. Das Kind bleibt.“ {mond_koffer}
?> Toinette nickt, als hätte sie nichts anderes erwartet. Das Mädchen fragt nicht. Es macht einen Schritt zurück, damit es niemandem im Weg steht.`,
    brigadier: `
@ wege nacht | gend42 l +lampe | gendjung42 ml weit | du r nah mantel
> Es sind zwei, und der ältere trägt die Laterne. Er leuchtet zuerst der Kuh ins Gesicht und dann dir.
gend42: Um diese Zeit?
> Die Kuh kaut. Du hebst den Strick ein wenig, das ist die ganze Antwort. Mit einer Kuh am Strick darf man nachts auf jedem Feld der Welt stehen.
gendjung42: Brigadier, da war ein Motor. Ich hab es genau gehört.
gend42: Das war der Traktor vom Bonnet.
> In dieser Gegend hat seit zwei Jahren kein Traktor mehr Benzin bekommen. Das wissen alle drei, die Kuh nicht. Der Brigadier hält die Laterne tief und geht ein paar Schritte an der Radspur entlang. Dann kommt er zurück und sieht dabei die Kühe an und nicht dich.
gend42: Morgen um sieben kommt der Hauptmann aus Bourg. Der schaut sich gern Felder an, bei Tageslicht. Bis dahin wäre es mir recht, wenn hier nur Kühe gewesen sind.
> Er tippt an sein Käppi, vielleicht für dich und vielleicht für die Kuh.`,
  },
};

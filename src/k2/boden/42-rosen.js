/* ===== Einsatz „Rosenstraße“, Berlin, 1. und 2. März 1943 =====
   Belegt: Bei der Fabrikaktion am 27. Februar 1943 wurden in Berlin über 8.000 Juden verhaftet. Rund 2.000, die mit Nichtjuden verheiratet waren oder einen nichtjüdischen Elternteil hatten, kamen in das Haus Rosenstraße 2 bis 4. Vom Abend des 27. Februar an standen davor Angehörige, fast nur Frauen, einige Hundert, die ständig wechselten, etwa eine Woche lang.
   Die Polizei forderte sie mehrmals auf zu gehen. Sie wichen in Seitenstraßen aus und kamen zurück. In der Nacht zum 2. März war der bis dahin schwerste Luftangriff auf Berlin, die Hedwigskirche brannte aus. Charlotte Israel, deren Mann im Haus war, erzählte später, in dieser Nacht habe sie gewusst, dass sie dort nicht hinauskonnten.
   Umstritten: ob mit Schüssen gedroht wurde und ob ein Maschinengewehr da stand (einzelne Zeuginnen erzählen davon, sonst ist es nirgends belegt), wie laut gerufen wurde (eine Zeugin erinnert sich eher an ein Gemurmel) und ob der Protest der Grund für die Freilassung war (Wolf Gruner gegen Nathan Stoltzfus).
   Erfunden: Dora und Hannes, alle Namen vor dem Haus und an der Tür, Schlüssel und Kartoffelkarte, das Gespräch am Fenster, dass die Wachen im Keller waren und dass man sich unterhakte.
   Unten nach oben: Ecke zur Kaiser-Wilhelm-Straße, das Haus links, die Heidereutergasse rechts, oben die Straße zur Spandauer Brücke. Stehen bleiben ist die Handlung. Regeln in 09-menge.js. */
const wache43_ = (x, y, a, o = {}) => ({ waffe: 'k98', fried: 1, fix: 1, schwenk: .25, seh: 700, tracht: 'schupo43', x, y, a, ...o }), reihe43_ = (y0, y1, id) => [272, 322, 372, 422, 472].map((x, i) => wache43_(x, y0, y1 < y0 ? -1.57 : 1.57, { fix: 0, waffe: 'knueppel', greift: 1, geht: 1, v0: 74, pfad: [[x, y1, 0, 2]], ...(i === 2 ? { id } : {}) }));
const fr43_ = (id, tracht, zweifel, ja, o = {}) => ({ id, tracht, zweifel, ja, ...o });
EINSAETZE.rosen = {
  id: 'rosen', name: 'Rosenstraße', ort: 'Berlin, Rosenstraße 2 bis 4', wann: 'Montag, 1. März 1943, fünf Uhr nachmittags', mond: [.86, .52, 90], ohne: 1, tarn: 1, scharf: .1, brav: 1, fang: 'mit', wurf: { n: '', nie: 1 },
  karte: {
    w: 780, h: 1460, saat: 4303, wellen: [[190, .8], [64, .4]], pflaster: [[252, 0, 516, 1460], [0, 1290, 780, 1460], [0, 0, 780, 150], [516, 596, 780, 690], [516, 1040, 660, 1130]], dielen: [],
    kasten: [[0, 480, 246, 1000, 90, 'haus'], [0, 150, 246, 470, 70, 'haus'], [0, 1010, 246, 1290, 70, 'haus'], [522, 150, 780, 590, 70, 'haus'], [522, 696, 780, 1034, 70, 'haus'], [522, 1136, 780, 1290, 70, 'haus'], [666, 1040, 780, 1130, 60, 'haus'],
      [240, 690, 258, 772, 70, 'tor43'], [246, 566, 256, 624, 60, 'gitter43'], [246, 640, 256, 676, 60, 'gitter43'], [246, 800, 256, 836, 60, 'gitter43'], [246, 852, 256, 910, 60, 'gitter43'], [246, 926, 256, 984, 60, 'gitter43'], [486, 1180, 518, 1212, 60, 'litfass43'], [262, 1064, 276, 1078, 50, 'laterne43'], [490, 470, 504, 484, 50, 'laterne43']],
  },
  held: { x: 470, y: 1330, a: -1.57, tracht: 'held43b', druck: 0 }, lampen: [], dinge: [],
  sand: { eimer: [[500, 1010], [276, 1030]], brenn: 34, voll: 2 },
  ruf: { knopf: 'RUFEN', worte: ['Gebt uns unsere Männer wieder!', 'Dora!', 'Wir gehen nicht!', 'Lasst sie heraus!'], r: 260, arg: 0, fremd: [], wenn: 'merk ruf_' },
  stand: {
    platz: [[470, 740], [424, 722], [470, 788], [424, 770], [470, 692], [424, 674], [470, 836], [424, 818], [470, 644], [424, 866], [470, 884], [424, 626], [380, 748], [380, 796], [380, 700], [470, 932], [424, 914], [380, 652], [336, 770], [336, 722], [380, 844], [470, 980], [336, 818], [424, 962], [380, 892], [336, 674]],
    aus: [[690, 642], [590, 1086], [420, 1390], [420, 80]], keller: [590, 1086], wachen: ['kette1', 'kette2', 'posten', 'gewehr'], halt: 1.05, wort: 'Auf der Straße:',
    leute: [
      fr43_('kutzner', 'braun43', '', 'So ist es besser. Kutzner. Meiner heißt Georg.', { mut: .9 }), fr43_('jahn', 'wein43', 'Meine Kleine ist allein zu Hause.', 'Zehn Minuten. Zehn Minuten geht es noch.'), fr43_('sasse', 'alte43', 'Meine Füße. Ich stehe seit heute früh.', 'Ach, Sie sind ja ganz warm.'), fr43_('hella', 'maedel43', 'Mein Vater sagt immer, ich soll nicht auffallen.', 'Papa ist im zweiten Stock. Glaube ich.', { klein: 1 }),
      fr43_('krause', 'mann43c', 'Ich bin der einzige Mann hier. Das sieht doch jeder.', 'Zwei Männer. Das ist ja schon ein Verein.'), fr43_('behnke', 'gruen43', 'Um sechs fängt meine Schicht an.', 'Dann komme ich eben zu spät.'), fr43_('m6', 'grau43', 'Da schreibt einer mit. Da drüben, sehen Sie?', 'Soll er schreiben.'), fr43_('m7', 'braun43', 'Mein Bruder sagt, die holen uns gleich mit.', ''), fr43_('m8', 'blau43', 'Mir ist nicht gut.', 'Danke. Es geht wieder.'), fr43_('m9', 'alte43', '', ''), fr43_('m10', 'grau43', 'Und wenn das alles nichts nützt?', 'Dann stehen wir eben umsonst. Aber wir stehen.'), fr43_('m11', 'wein43', 'Ich war noch nie auf so etwas.', 'Ich auch nicht, sagt meine Nachbarin.'),
      fr43_('m12', 'blau43', 'Ich wollte nur ein Paket abgeben.', '', { dran: 1 }), fr43_('m13', 'gruen43', '', 'Was rufen wir denn?', { dran: 1 }), fr43_('m14', 'braun43', 'Der da vorn, der hat gelacht.', '', { dran: 1 }), fr43_('m15', 'grau43', 'Ist hier noch Platz?', 'Danke.', { dran: 1 }), fr43_('m16', 'mann43c', '', '', { dran: 1 }), fr43_('m17', 'alte43', '', 'Mein Schwiegersohn. Ich habe ihn nie leiden können.', { dran: 1 }),
      fr43_('winkler', 'fein43', 'Ich habe doch gar niemanden da drin.', 'Ich kam nur vorbei.', { dran: 2 }), fr43_('m19', 'blau43', '', '', { dran: 2 }), fr43_('m20', 'braun43', 'Unser Haus ist weg. Ich wusste nicht, wohin.', '', { dran: 2 }), fr43_('m21', 'grau43', '', '', { dran: 2 }), fr43_('m22', 'gruen43', 'Schießen die wirklich?', 'Auf Frauen? Am hellen Tag?', { dran: 2 }), fr43_('m23', 'wein43', '', '', { dran: 2 }), fr43_('m24', 'mann43c', '', '', { dran: 2 }), fr43_('m25', 'alte43', '', '', { dran: 2 }),
    ],
  },
  arbeit: [
    { id: 'tuer', x: 268, y: 716, r: 44, dauer: 1, takt: .5, laut: 0, knopf: 'FRAGEN', b: 'ruf', wenn: 'nicht gefragt_' }, { id: 'tuer2', x: 268, y: 716, r: 44, dauer: 1, takt: .5, laut: 0, knopf: 'FRAGEN', b: 'ruf', wenn: 'merk verlangt_ & merk rat_' },
    { id: 'hol', x: 268, y: 716, r: 44, dauer: .8, takt: .4, laut: 0, knopf: 'ABHOLEN', b: 'heben', wenn: 'merk bereit_' }, { id: 'fenster', x: 268, y: 881, r: 40, dauer: 1.2, takt: .6, laut: 0, knopf: 'ANS FENSTER', b: 'ruf', wenn: 'merk alarm_' }, { id: 'alte', x: 424, y: 800, r: 48, dauer: 2.2, takt: .8, laut: 0, knopf: 'AUFHELFEN', b: 'heben', wenn: 'merk alarm_ & nicht rosen_alte' },
  ],
  trupps: {
    posten: [wache43_(268, 690, .1, { id: 'rautenberg' }), wache43_(268, 776, -.1)], kette1: reihe43_(1420, 40, 'offizier1'), kette2: reihe43_(30, 1420, 'offizier2'),
    bet: [wache43_(424, 800, 3.1, { tracht: 'alte43', id: 'bet', waffe: 'knueppel', schwenk: .1 })],
    chef: [wache43_(300, 1250, -.4, { id: 'sturmfuehrer', tracht: 'ss43', waffe: 'knueppel' })], gewehr: [wache43_(292, 470, 1.2, { tracht: 'ss43h', id: 'ss1' }), wache43_(338, 482, 1.4, { tracht: 'ss43h' }), wache43_(440, 482, 1.7, { tracht: 'ss43h' }), wache43_(480, 512, 1.9, { tracht: 'ss43h' })], chef2: [wache43_(388, 508, 1.57, { id: 'chef', tracht: 'ss43', waffe: 'knueppel' })],
  },
  ablauf: [
    { id: 'start', wann: ['zeit .3'], tu: ['rein posten', 'ziel Hinter der Tür ist Dora. Oder nicht. Frag', 'ende 268,716 bis zur Tür', 'tipp tuer'] },
    { id: 'gruss', wann: ['nah 440 780 170'], tu: ['sag kutzner Fünf Uhr, und sie sagen uns immer noch nicht, wer drin ist.'] },
    { id: 'frag', wann: ['getan tuer'], tu: ['merk gefragt_', 'blatt posten'] },
    { id: 'nein', wann: ['merk verlangt_', 'seit frag .5'], tu: ['ziel Geh zu den anderen hinüber', 'ende 440,780 zu den Frauen'] },
    { id: 'rat', wann: ['merk verlangt_', 'seit nein 1', 'nah 440 780 110'], tu: ['merk rat_', 'sag kutzner So kriegen Sie keine Antwort. Fragen Sie nach dem Wohnungsschlüssel. Dann muss er sie suchen gehen.', 'ziel Frag nach dem Schlüssel', 'ende 268,716 bis zur Tür'] },
    { id: 'frag2', wann: ['getan tuer2'], tu: ['vergiss verlangt_', 'merk rosen_schluessel', 'merk schluessel_', 'sag rautenberg Schlüssel. Name? Drüben warten.'] },
    { id: 'warten', wann: ['merk schluessel_'], tu: ['ziel Warte bei den anderen. Hak dich mit ihnen unter', 'ende 440,780 zu den Frauen'] },
    { id: 'haken', wann: ['seit warten 2', 'nah 440 780 140'], tu: ['tipp haken', 'merk ruf_'] },
    { id: 'rufen', wann: ['seit haken 7'], tu: ['tipp rufen', 'sag kutzner Einer fängt an, dann alle. Wer fängt an?'] },
    { id: 'bereit', wann: ['seit warten 17'], tu: ['merk bereit_', 'sag rautenberg Wieland! Kommen Sie her!', 'ziel Er hat etwas in der Hand. Hol es ab', 'ende 268,716 bis zur Tür'] },
    { id: 'da', wann: ['getan hol'], tu: ['punkt', 'vergiss bereit_', 'merk rosen_da', 'blatt schluessel', 'ziel Sie ist da drin. Geh zurück zu den anderen', 'ende 440,780 zu den Frauen'] },
    { id: 'raeum1', wann: ['seit da 7'], tu: ['punkt', 'rein chef', 'sag sturmfuehrer Straße frei! Oder es wird geschossen!', 'druck .9 17', 'rein kette1', 'ziel Aus dem Weg! Nach rechts in die Gasse oder in das Tor', 'ende 640,642 in die Heidereutergasse', 'tipp weichen'] }, { id: 'raeum1b', wann: ['seit raeum1 1.6'], tu: ['weichen'] },
    { id: 'zurueck1', wann: ['seit raeum1 17', 'fertig kette1'], tu: ['punkt', 'druck 0', 'ziel Sie sind vorbei. Hol die anderen wieder auf die Straße', 'ende 440,780 vor das Haus', 'tipp holen', 'sag kutzner Haben Sie das gesehen? Die gehen durch, und hinter ihnen ist es wieder voll. Wie Wasser.'] },
    { id: 'mehr', wann: ['seit zurueck1 6'], tu: ['dazu 1', 'sag m13 Ist das hier für die aus den Fabriken? Dann stelle ich mich dazu.'] },
    { id: 'steht1', wann: ['seit mehr 3', 'stehen 12'], tu: ['ziel Hak sie unter. Es wird dunkel, und sie kommen wieder', 'ende 440,780 vor das Haus', 'fort chef'] },
    { id: 'raeum2', wann: ['seit steht1 13'], tu: ['punkt', 'sag kutzner Von oben! Diesmal von oben!', 'druck .7 17', 'rein kette2', 'ziel Zur Seite! Wer steht, wird mitgenommen', 'ende 640,642 in die Heidereutergasse'] }, { id: 'raeum2b', wann: ['seit raeum2 2.5'], tu: ['mut -.34'] },
    { id: 'zurueck2', wann: ['seit raeum2 17', 'fertig kette2'], tu: ['punkt', 'druck 0', 'ziel Noch einmal. Hol sie zurück', 'ende 440,780 vor das Haus', 'sag krause Dreimal heute. Morgen bringe ich mir einen Stuhl mit.'] },
    { id: 'steht2', wann: ['seit zurueck2 4', 'stehen 13'], tu: ['ziel Bleib', 'sag jahn Hören Sie? Da oben im Haus. Da klopft einer an die Scheibe.'] },
    { id: 'alarm', wann: ['seit steht2 9'], tu: ['punkt', 'mond .2', 'fort posten', 'merk alarm_', 'vergiss ruf_', 'indenkeller', 'sirene_', 'sag kutzner Alarm! In den Keller, kommen Sie! Die von der Tür rennen ja auch!', 'ziel Die Wachen sind weg, die Tür ist zu. Dora ist noch drin. Das zweite Fenster links von der Tür', 'ende 268,881 bis zum Fenster', 'tipp alarm'] },
    { id: 'knien', wann: ['seit alarm 3'], tu: ['rein bet'] }, { id: 'b1', wann: ['seit alarm 6'], tu: ['leucht 700 1400 560 980 9', 'stab 330 1010 -1', 'stab 292 742 -1', 'sag held Vor der Tür! Ein Brandstab! Die da drin können nicht heraus!', 'tipp sandr'] },
    { id: 'b2', wann: ['seit alarm 15'], tu: ['bombe 640 60 3', 'stab 440 560 -1', 'leucht 60 1420 200 1200 9'] }, { id: 'b3', wann: ['seit alarm 28'], tu: ['bombe 90 1370 2.6', 'leucht 700 60 600 300 8'] }, { id: 'b4', wann: ['seit alarm 38'], tu: ['bombe 720 1380 2.8', 'leucht 380 1440 380 1000 9'] },
    { id: 'sandda', wann: ['geloescht 1'], tu: ['merk rosen_sand', 'sag held Einer. Die Tür zuerst.'] },
    { id: 'helf', wann: ['getan alte'], tu: ['merk rosen_alte', 'geh bet 590 1086', 'sag bet Ich habe ihm gesagt, nicht dieses Haus. Alle anderen, aber nicht dieses.'] },
    { id: 'fensterda', wann: ['getan fenster'], tu: ['punkt', 'merk rosen_fenster', 'blatt fenster', 'ziel Halt durch, bis Entwarnung ist', 'ende 590,1086 in das Tor'] },
    { id: 'entwarnt', wann: ['seit alarm 48', 'war fensterda'], tu: ['merk entwarnt_'] }, { id: 'entwarnt2', wann: ['seit alarm 78'], tu: ['merk entwarnt_'] },
    { id: 'morgen', wann: ['merk entwarnt_'], tu: ['punkt', 'vergiss alarm_', 'fort bet', 'vomkeller', 'dazu 2', 'mond .8', 'rein posten', 'merk ruf_', 'setz 400 930', 'blatt morgen', 'ziel Stell dich zu ihnen. Hak unter, wen du kannst', 'ende 440,780 vor das Haus'] },
    { id: 'wagen', wann: ['seit morgen 15'], tu: ['punkt', 'vorfahrt 388 -120 388 372 5.4', 'sag winkler Da kommt ein Lastwagen. Der hält ja.'] },
    { id: 'ab', wann: ['seit wagen 5.5'], tu: ['rein gewehr', 'rein chef2', 'merk plane_', 'ziel Bleib stehen. Halt sie zusammen', 'ende 440,780 vor das Haus', 'tipp plane'] },
    { id: 'droht', wann: ['seit ab 3'], tu: ['sag chef Zum letzten Mal! Straße frei, oder es wird geschossen!', 'druck .7 44', 'mut -.08'] }, { id: 'droht2', wann: ['seit droht 11'], tu: ['druck 1.4 33'] },
    { id: 'd1', wann: ['seit droht 5'], tu: ['sag jahn Was haben die da unter der Plane?'] }, { id: 'd2', wann: ['seit droht 9'], tu: ['sag krause Es hat drei Beine. Ich sehe nur, dass es drei Beine hat.'] }, { id: 'd3', wann: ['seit droht 17'], tu: ['mut -.1', 'sag kutzner Jetzt nicht rennen. Wer jetzt rennt, den sehen sie von hinten.'] },
    { id: 'd4', wann: ['seit droht 27'], tu: ['mut -.1', 'sag hella Papa! Papa, ich bin hier!'] }, { id: 'd5', wann: ['seit droht 34'], tu: ['sag winkler Ich habe niemanden da drin. Und jetzt gehe ich gerade nicht.'] },
    { id: 'leer', wann: ['merk plane_', 'seit droht 4', 'stehenunter 5'], tu: ['aus leer'] },
    { id: 'gut', wann: ['seit droht 43'], tu: ['druck 0', 'vergiss plane_', 'sag chef Abtreten.', 'ziel …', 'fort gewehr', 'fort chef2', 'abfahrt 388 -160 5'] },
    { id: 'aus', wann: ['seit gut 6'], tu: ['aus steht'] },
  ],
  tipps: {
    tuer: ['Geh zu den zwei Posten vor der Haustür und tippe auf FRAGEN.', 'Geh zu den zwei Posten vor der Haustür und frag (E).'],
    haken: ['Stell dich neben jemanden und tippe auf UNTERHAKEN. Wer untergehakt ist, bleibt länger. Wer den Kopf dreht, überlegt gerade, ob er geht.', 'Stell dich neben jemanden und hak ihn unter (E). Wer untergehakt ist, bleibt länger. Wer den Kopf dreht, überlegt gerade, ob er geht.'],
    rufen: ['RUFEN macht allen Mut, die dich hören. Je mehr dastehen, desto lauter wird es.', 'Rufen (R) macht allen Mut, die dich hören. Je mehr dastehen, desto lauter wird es.'],
    weichen: ['Die Polizei geht die ganze Breite der Straße ab. Weich ihr aus, nach rechts in die Gasse oder in das Tor. Wer vor ihr stehen bleibt, wird mitgenommen.', 'Die Polizei geht die ganze Breite der Straße ab. Weich ihr aus, nach rechts in die Gasse oder in das Tor. Wer vor ihr stehen bleibt, wird mitgenommen.'],
    holen: ['Sie stehen in den Seitenstraßen und warten, dass jemand den Anfang macht. Geh hin: KOMMEN SIE. Rufen hilft auch.', 'Sie stehen in den Seitenstraßen und warten, dass jemand den Anfang macht. Geh hin und hol sie (E). Rufen (R) hilft auch.'],
    alarm: ['Das zweite Fenster links von der Tür steht einen Spalt offen. Die Bomben treffen dich hier nicht alle, aber halte Abstand, wenn es heult.', 'Das zweite Fenster links von der Tür steht einen Spalt offen (E). Die Bomben treffen dich hier nicht alle, aber halte Abstand, wenn es heult.'],
    sandr: ['Am Straßenrand stehen Eimer mit Sand. Nimm einen und wirf ihn auf den Brandstab vor der Tür.', 'Am Straßenrand stehen Eimer mit Sand (E). Nimm einen und wirf ihn auf den Brandstab vor der Tür.'],
    plane: ['Du kannst nichts tun, außer dass sie stehen bleiben. Geh von einer zur anderen, hak sie unter, ruf.', 'Du kannst nichts tun, außer dass sie stehen bleiben. Geh von einer zur anderen, hak sie unter (E), ruf (R).'],
  },
  ausgaenge: ['steht', 'leer', 'mit'], tafel: { mit: ['Mitgenommen', 'Zwei Mann fassen dich unter den Armen. Es ist beinahe dasselbe wie eben, nur ohne Frau Kutzner.'], leer: ['Die Straße ist leer', 'Erst geht eine, dann gehen zwei. Es sieht gar nicht aus wie Flucht.'] }, ende: { x: 268, y: 716, t: 'bis zur Tür' },
  zahlen: S => ({ stehen: stehende(S).length, gehakt: S.me.k.length, geholt: S.me.geholt }), bericht(S, w) { if (S.me.geholt >= 8) w.rosen_geholt = 1; if (S.me.k.length >= 8) w.rosen_kette = 1; },
  rufen: { horch: [], alarm: [], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] },
  rufe: { griff: ['offizier1: Weitergehen! Sie da, weitergehen!', 'offizier2: Weitergehen, sage ich!', 'rautenberg: Zurücktreten.'], holt: ['held: Kommen Sie. Sie sind vorbei.', 'held: Wieder rüber. Alle zusammen.'], verbrannt: ['held: Weg, weg vom Haus damit!'] },
  szenen: {
    posten: `
@ strasse abend | rautenberg43 l nah +zeitung | schupo43r ml | du r nah mantel
> Die Haustür hat zwei Flügel, und vor jedem steht einer. Der ältere hat eine Liste in der Hand, auf die er nicht sieht.
rautenberg43: Weitergehen. Hier ist nichts.
?? Drinnen sind zweitausend Menschen, und er sagt, hier sei nichts. Wie fragst du nach Dora?
? „Meine Frau hat unseren Wohnungsschlüssel. Ich komme nicht hinein.“ {schluessel_, rosen_schluessel} -> sucht
? „Sie hat die Kartoffelkarte. Ohne die kriege ich nichts.“ {schluessel_, rosen_karte} -> sucht
? „Meine Frau heißt Dora Wieland. Holen Sie sie heraus.“ {verlangt_, rosen_akte} -> nein
:sucht
rautenberg43: Name?
held: Wieland. Dora Wieland.
> Er schreibt es auf den Rand der Liste. Ein Schlüssel gehört zu einer Wohnung, und eine Wohnung gehört zu einem Mieter. Dagegen steht nichts in seinen Vorschriften.
rautenberg43: Drüben warten. Das dauert.
-> ende
:nein
rautenberg43: Gehen Sie nach Hause, Mann.
> Er sagt es nicht einmal unfreundlich. Der jüngere neben ihm schreibt etwas auf. Das bist du.`,
    schluessel: `
{wenn hier.rosen_karte}@ strasse abend | rautenberg43 ml reicht +umschlag | du r mantel
{wenn !hier.rosen_karte}@ strasse abend | rautenberg43 ml reicht +schluessel | du r mantel
rautenberg43: Da. Und jetzt sehen Sie zu, dass Sie nach Hause kommen.
{wenn hier.rosen_karte}> Es ist eure Kartoffelkarte. Auf der Rückseite steht mit Bleistift, so klein, dass er es übersehen hat: „2. Stock links, 40 im Zimmer. Stehen geht. D.“
{wenn hier.rosen_schluessel}> Es ist euer Schlüssel. Um den Bart ist ein roter Faden gewickelt, dreimal, und verknotet. Er ist aus dem Futter ihres Mantels. Einen Bleistift hat sie wohl nicht gehabt.
> Sie ist da drin. Bis eben war das ein Gerücht.
held: Danke.
> Du weißt nicht, warum du dich bedankst. Er sieht an dir vorbei auf die Straße, wo es wieder voller geworden ist.
rautenberg43: Ich habe das nicht gelesen.`,
    fenster: `
@ strasse nacht brand +gitter | dora l nah angst mantel | du r nah mantel
> Das Fenster ist vergittert und steht einen Spalt offen. Dahinter ist es schwarz und voll. Du sagst ihren Namen, erst leise, dann nicht mehr leise, und im Dunkeln wird er weitergegeben, von einem zum anderen, nach hinten und die Treppe hinauf.
> Dann sind da ihre Finger am Gitter.
dora: Du bist verrückt. Es fallen Bomben.
held: Das höre ich.
dora: Uns haben sie eingeschlossen und sind in den Keller gegangen. Alle. Mit den Schlüsseln.
?? Im Westen ist der Himmel rot. Zwischen euch ist ein Gitter, und zwanzig Schritte neben euch ist eine Tür ohne Wache. Was sagst du?
? „Ich breche die Tür auf.“ {rosen_aufbrechen} -> tuer
? „Wir stehen seit gestern draußen. Habt ihr uns gehört?“ {rosen_gehoert} -> gehoert
? Nichts. Die Hand durch das Gitter legen und bleiben. {rosen_hand} -> hand
:tuer
dora: Und dann? Dann laufen zweitausend Leute ohne Papiere durch die Bomben, und morgen holen sie uns wieder, einzeln, von überall. Hier sind wir wenigstens auf einem Haufen.
held: Dora.
dora: Stell dich morgen wieder hin. Das ist besser als eine Tür.
-> ende
:gehoert
dora: Nicht die Worte. Aber wir haben gezählt. Gestern klang es nach zwanzig, heute nach viel mehr. Einer hier hat gesagt, das ist ja eine Kundgebung. Und dann hat er gelacht, weil ihm eingefallen ist, für wen.
> Sie lacht auch, kurz. Hinter ihr hustet jemand, und jemand sagt: Lass die Frau reden.
-> ende
:hand
> Ihre Finger sind kalt. Jedes Mal, wenn es einschlägt, drückt sie zu, und du drückst zurück. So unterhaltet ihr euch, bis der Putz aus der Dachrinne rieselt.
dora: Geh jetzt. Und komm wieder.`,
    morgen: `
@ strasse rauch | kutzner43 l mantel | winkler43 ml mantel | du r mantel
> In der Nacht hat es Berlin getroffen wie noch nie. Die Hedwigskirche hat keine Kuppel mehr. Das Haus in der Rosenstraße steht.
> Am Morgen stehen auch die anderen wieder da, mit Ruß im Gesicht, und es sind mehr als gestern. Neben Frau Kutzner steht eine, die du nicht kennst, mit einem guten Hut.
winkler43: Ich habe niemanden drin. Ich kam nur vorbei. Und dann bin ich nicht weitergegangen.
kutzner43: So fängt es an.
{wenn hier.rosen_alte}> Die alte Frau, der du heute Nacht aufgeholfen hast, sitzt auf der Stufe gegenüber und nickt dir zu. Sie hat eine Thermoskanne mitgebracht, für alle.
{wenn hier.rosen_fenster}> Du siehst zu dem Fenster hinauf. Es ist jetzt zu. Aber jemand hat von innen mit dem Finger einen Kreis in den Staub gemalt.`,
  },
};

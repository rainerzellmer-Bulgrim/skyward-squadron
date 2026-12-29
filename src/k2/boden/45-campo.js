/* ===== Einsatz „Campo Imperatore“, Gran Sasso, 12. September 1943, fünf nach zwei =====
   Belegt: Zehn Lastensegler DFS 230 landeten auf einem steinigen Hang neben dem Hotel, in dem Mussolini gefangen saß, 2.130 Meter hoch. Zuerst kam die Kette mit Skorzeny und seinen SS-Leuten. Bewacht wurde das Haus von ein- bis zweihundert Carabinieri und Polizisten unter Leutnant Alberto Faiola.
   Oben fiel kein Schuss. Der Polizeigeneral Fernando Soleti, den man in Rom festgenommen und als Geisel in den Segler gesetzt hatte, rief den Wachen zu, nicht zu schießen. Ein Segler zerbrach am Hang, die Insassen wurden verletzt. Um Viertel vor drei kam Major Harald Mors mit der Seilbahn herauf, er hatte das Unternehmen geplant.
   Hauptmann Heinrich Gerlach flog Mussolini mit einem Fieseler Storch aus; Skorzeny zwängte sich dazu, und die überladene Maschine sackte über die Kante ins Tal.
   Erfunden: dass Hannes neben dem General hinaufging, die acht Posten, der junge Carabiniere Nello, Rauch, Pichler, Amrhein und die Trage aus einer Hoteltür. Lage und Form der Terrasse sind vereinfacht, die Entfernungen verkürzt.
   Die Regeln stehen in 09-ruhe.js: Hier hat niemand einen Gegner, nur Angst. */
EINSAETZE.campo = {
  id: 'campo', name: 'Campo Imperatore', ort: 'Gran Sasso, 2.130 Meter hoch', wann: '12. September 1943, fünf nach zwei', mond: [.96, .9, 500], tag: 1, sonne: 1, tarn: 1, ohne: 1, laut: '', schwer: 'liegen', fang: 'liegen', wurf: { n: '', nie: 1 }, abstand: 58,
  karte: {
    w: 900, h: 2060, saat: 1209, wellen: [[240, 7], [70, 2.8], [22, .9]], wiese: [[0, 0, 900, 1990]], geroell: [[0, 0, 900, 1980]],
    kasten: [
      ...Array.from({ length: 7 }, (_, i) => { const y = 440 + i * 8, w = Math.round(176 * Math.sqrt(Math.max(0, 1 - ((y - 406) / 92) ** 2))); return [450 - w, y, 450 + w, y + 8, 56, 'leer43']; }), [230, 280, 670, 440, 60, 'hotel43', 0, [450, 425, 176, 72]],
      [728, 380, 860, 490, 56, 'seilbahn43'], [246, 572, 400, 583, 13, 'trocken41'], [500, 572, 654, 583, 13, 'trocken41'],
      [196, 900, 244, 934, 15, 'fels43'], [772, 800, 830, 842, 17, 'fels43'], [566, 1140, 610, 1172, 14, 'fels43'], [340, 1760, 398, 1802, 16, 'fels43'], [764, 1752, 826, 1800, 18, 'fels43'], [52, 1716, 104, 1752, 15, 'fels43'], [250, 96, 306, 140, 18, 'fels43'], [18, 330, 62, 372, 16, 'fels43'], [806, 1090, 850, 1120, 14, 'fels43'],
      [0, 1984, 900, 2060, 2, 'kante43'],
    ],
  },
  fuer: L => L.hat('sasso_weit') ? { weit_: 1 } : {},
  held: { x: 540, y: 872, a: -1.57, tracht: 'held43c', druck: 0, verband: 0 },
  kameraden: [{ id: 'rauch', tracht: 'rauch43', gewehr: 'mp40_', x: 580, y: 900 }, { id: 'pichler', tracht: 'springer43b', gewehr: 'fg42_', x: 700, y: 890 }],
  ruhe: {
    posten: [
      { id: 'c1', tracht: 'carab43', x: 404, y: 536, a: 1.57, n: .9, hin: [236, 640], a1: .6 }, { id: 'c2', tracht: 'carab43b', x: 498, y: 536, a: 1.57, n: 1, hin: [208, 668], a1: .3 }, { id: 'c3', tracht: 'carab43b', x: 304, y: 604, a: 1.6, n: 1.1, hin: [262, 672], a1: .5 }, { id: 'c4', tracht: 'carab43', x: 612, y: 606, a: 1.7, n: .9, hin: [232, 700], a1: .2 },
      { id: 'c5', tracht: 'carab43', x: 392, y: 664, a: 1.5, n: 1.15, hin: [190, 716], a1: .1 }, { id: 'nello', tracht: 'nello43', x: 262, y: 806, a: 1.2, n: 1.5, hin: [296, 776], a1: .8 }, { id: 'ennio', tracht: 'carab43b', x: 640, y: 712, a: 1.8, n: 1, hin: [330, 800], a1: .6 }, { id: 'c8', tracht: 'carab43', x: 716, y: 604, a: 1.8, n: .85, hin: [700, 560], a1: 1.9 },
    ],
    general: { id: 'soleti', tracht: 'soleti43', x: 250, y: 1470, a: -1.2, weg: [[250, 1440], [282, 1300], [350, 1120], [392, 940], [450, 770], [450, 590], [450, 516]], rufe: ['Non sparate!', 'Non sparate!', 'Fermi! Non sparate!', 'Sono il generale Soleti!'] },
    junge: [{ id: 'lutz', tracht: 'springer43', x: 760, y: 1230, a: -1.57, hin: [716, 1040], ziel: [450, 520] }, { id: 'horst', tracht: 'springer43b', x: 110, y: 1150, a: -1.57, hin: [170, 1010], ziel: [262, 806] }],
    laeufer: [0, 1, 2, 3, 4, 5].map(i => ({ tracht: i ? 'ss43f' : 'skorz43', x: 200 + i % 3 * 22, y: 1430 + i * 21, a: -1.8, v: 104 - i * 3, weg: [[120 + i * 7, 1120], [70 + i * 5, 760], [96, 520 + i * 4], [150, 236], [260, 200]] })),
    segler: [{ id: 'eigen', x: 640, y: 940, a: -.1, ohne: 'weit_' }, { id: 'hinten', x: 120, y: 196, a: .3, wenn: 'weit_' }, { id: 'ss', x: 150, y: 1560, a: .06 }, { id: 'a', x: 760, y: 1296, a: -.12, t: 1 }, { id: 'b', x: 88, y: 1210, a: .14, t: 1 }, { id: 'c', x: 650, y: 1600, a: .5, t: 1, bruch: 1 }],
    storch: { von: [440, 2700], steht: [408, 1050], stein: 1420, kante: 1960, bis: 540 }, bahn: [794, 470, 906, 1980], stapel: [512, 594],
    verletzte: [{ id: 'bein', tracht: 'wund43', x: 604, y: 1548, a: .5, wenn: 'bruch_', weg: 'gehoben_' }, { id: 'arm', tracht: 'wund43b', x: 712, y: 1538, a: 2.4, wenn: 'bruch_', weg: 'armgut_' }],
    bild: [{ tracht: 'mantel43', x: 450, y: 536, a: 1.57 }, { tracht: 'skorz43', x: 474, y: 540, a: 1.62 }, { tracht: 'ss43f', x: 498, y: 546, a: 1.8, gewehr: 'mp40_' }, { tracht: 'soleti43', x: 424, y: 538, a: 1.5 }, { tracht: 'springer43', x: 400, y: 548, a: 1.3, gewehr: 'fg42_' }, { tracht: 'springer43b', x: 376, y: 554, a: 1.2, gewehr: 'fg42_' }, { tracht: 'ss43f', x: 520, y: 552, a: 1.9 }, { tracht: 'springer43', x: 436, y: 562, a: 1.5, gewehr: 'mp40_' }, { tracht: 'foto43', x: 456, y: 668, a: -1.6 }],
  },
  gruppen: { traeger: [{ id: 'nello2', tracht: 'nello43', v0: 74 }, { id: 'ennio2', tracht: 'carab43b', v0: 74 }], zweiter: [{ id: 'arm2', tracht: 'wund43b', v0: 66 }] },
  ruf: { knopf: 'RUFEN', worte: ['Waffe runter!', 'Runter mit dem Ding!', 'Keiner schießt!'], statt: ['worte_', 'Non sparate!', 'Nicht schießen! Non sparate!'], r: 340, arg: 0, fremd: [], wenn: 'nicht zu_' },
  arbeit: [
    { id: 'foto', x: 548, y: 612, r: 46, dauer: 1.6, takt: .8, laut: 0, knopf: 'DAZUSTELLEN', b: 'heben', wenn: 'merk frei_ & nicht hilft_' }, { id: 'bitten', x: 312, y: 786, r: 52, dauer: 1.4, takt: .7, laut: 0, knopf: 'BITTEN', b: 'ruf', wenn: 'merk frei_' },
    { id: 'schiene', x: 604, y: 1548, r: 46, dauer: 4.6, takt: 1.1, laut: 0, knopf: 'SCHIENEN', b: 'verband', wenn: 'merk frei_' }, { id: 'arm', x: 712, y: 1538, r: 42, dauer: 3.4, takt: .9, laut: 0, knopf: 'VERBINDEN', b: 'verband', wenn: 'merk frei_' },
    { id: 'heben', x: 604, y: 1548, r: 50, dauer: 2, takt: 1, laut: 0, knopf: 'AUF DIE TÜR', b: 'heben', wenn: 'merk geschient_ & merk traeger_' },
  ],
  dinge: [], trupps: {},
  ablauf: [
    { id: 'hinten', wann: ['zeit .1', 'merk weit_'], tu: ['setz 178 262', 'kam rauch 216 236 gleich', 'kam pichler 60 270 gleich'] },
    { id: 'start', wann: ['zeit .4'], tu: ['ruhe an', 'laeufer', 'ziel Hol den General. Geh langsam', 'ende 250,1430 zum General', 'tipp langsam', 'sag rauch Lauter Gewehre, und keiner schießt. Warum schießt keiner?'] },
    { id: 'st2', wann: ['seit start 5'], tu: ['sag pichler Weil sie nicht wissen, ob sie sollen. Wie wir.'] }, { id: 'st3', wann: ['seit start 11'], tu: ['sag rauch Der Italiener! Die SS hat ihn bei ihrem Segler stehen lassen. Auf den würden sie hören!'] },
    { id: 'rennt', wann: ['spannt .5', 'nicht geht_'], tu: ['tipp unruhe'], oft: 26 },
    { id: 'da', wann: ['nah 250 1440 74'], tu: ['punkt', 'blatt soleti'] },
    { id: 'geht', wann: ['seit da .2'], tu: ['merk geht_', 'ruhe los', 'general ruft', 'ziel Bring ihn hinauf zur Tür', 'ende 450,516 zur Tür', 'tipp neben'] },
    { id: 'spitz', wann: ['seit geht 9', 'merk worte_'], tu: ['tipp worte'] },
    { id: 'segla', wann: ['seit geht 7'], tu: ['segler a', 'sag held Da kommt noch einer.'] }, { id: 'la', wann: ['gelandet a'], tu: ['junge lutz'] }, { id: 'la2', wann: ['zielt lutz'], tu: ['sag held Der Junge da rechts! Der zielt auf die Tür!', 'tipp junge'] }, { id: 'gut', wann: ['war ruhig_lutz'], tu: ['sag lutz Entschuldigung! Ich hab gedacht, es geht los!'] },
    { id: 'puste', wann: ['war general_puste'], tu: ['sag held Er kriegt keine Luft. Zweitausend Meter, und er kommt vom Schreibtisch.', 'tipp puste'] },
    { id: 'lernt', wann: ['seit geht 17', 'nicht worte_'], tu: ['merk worte_', 'sag held Non … sparate? Non sparate. Das kann ich auch.', 'tipp worte'] },
    { id: 'seglb', wann: ['oben 1180', 'seit geht 14'], tu: ['punkt', 'segler b'] }, { id: 'lb', wann: ['gelandet b'], tu: ['junge horst'] }, { id: 'lb2', wann: ['zielt horst'], tu: ['sag held Links! Ruf ihn zurück!'] }, { id: 'gutb', wann: ['war ruhig_horst'], tu: ['sag horst Der hat aber zuerst gezielt!'] },
    { id: 'hoch', wann: ['oben 960', 'seit seglb 5'], tu: ['punkt', 'segler c'] }, { id: 'lc', wann: ['gelandet c'], tu: ['merk bruch_', 'sag held Der hat es nicht geschafft.'] },
    { id: 'nellosieht', wann: ['oben 900', 'merk geht_'], tu: ['sag held Der ganz junge da links hat den Finger am Abzug.'] },
    { id: 'knack', wann: ['war durchgeladen'], tu: ['merk campo_geladen', 'sag held Er hat durchgeladen. Stehen bleiben. Ganz ruhig stehen bleiben.', 'tipp geladen'] },
    { id: 'tuer', wann: ['amziel', 'nah 450 516 150'], tu: ['punkt', 'waffenweg', 'merk zu_', 'merk bruch_', 'ziel ', 'blatt haus'] }, { id: 'tuerruf', wann: ['amziel', 'nicht zu_'], tu: ['ziel Komm nach, zur Tür', 'ende 450,540 zur Tür'] }, { id: 'ruhigda', wann: ['seit tuer 0', 'nicht campo_geladen'], tu: ['merk campo_ruhig'] },
    { id: 'frei', wann: ['seit tuer .3'], tu: ['merk frei_', 'ziel Zum Fotografen oder den Hang hinunter', 'ende 604,1548 zum zerbrochenen Segler', 'tipp wahl', 'sag foto Alle zusammen, meine Herren! Näher! Der Lange da hinten, kommen Sie, kommen Sie!'] }, { id: 'ruft', wann: ['seit frei 6', 'nicht hilft_'], tu: ['sag amrhein Sani! … Hört mich einer? Sani!'], oft: 15 },
    { id: 'bild', wann: ['getan foto'], tu: ['merk campo_foto', 'sag foto So bleiben. Und jetzt alle: Hurra!'] }, { id: 'bild2', wann: ['seit bild 2.6'], tu: ['aus foto'] },
    { id: 'hilft', wann: ['merk frei_', 'unten 900'], tu: ['merk hilft_', 'ziel Zum zerbrochenen Segler', 'ende 604,1548 zu den Verletzten'] },
    { id: 'storch', wann: ['seit frei 13'], tu: ['storch kommt'] }, { id: 'storch2', wann: ['storch steht'], tu: ['sag held Ein Storch! Der braucht sechzig Meter. Hier hat er vierzig und Steine.'] },
    { id: 'fragt', wann: ['getan bitten'], tu: ['merk traeger_', 'merk hilft_', 'postenweg nello ennio', 'kommt traeger 300 790', 'sag nello Una porta! Ennio, prendi una porta!', 'ziel Zu dritt hinunter zum Segler', 'ende 604,1548 zu den Verletzten', 'tipp tuer'] },
    { id: 'unten', wann: ['merk frei_', 'nah 604 1548 170'], tu: ['punkt', 'merk hilft_', 'sag amrhein Mein Bein. Ist das mein Bein? Es fühlt sich an wie das von einem anderen.', 'ziel Hilf den beiden'] },
    { id: 'bein', wann: ['getan schiene'], tu: ['merk geschient_', 'sag held Zwei Rippen aus dem Rumpf, das ist das Einzige, was an dem Ding gerade ist.'] }, { id: 'armgut', wann: ['getan arm'], tu: ['merk armgut_', 'kommt zweiter 712 1538', 'sag arm2 Geht schon. Ich kann laufen. Nehmt den Amrhein.'] },
    { id: 'zweit', wann: ['getan schiene', 'nicht traeger_', 'seit bein 4'], tu: ['ziel Allein kannst du ihn nicht tragen. Hol jemanden', 'ende 312,786 hinauf zu den Carabinieri', 'tipp bitten', 'sag amrhein Lass mich nicht liegen. Hol wen. Irgendwen!'] },
    { id: 'heb', wann: ['getan heben'], tu: ['punkt', 'merk gehoben_', 'trage an', 'merk campo_traeger', 'gondel', 'ziel Hinauf zur Seilbahn, langsam', 'ende 794,512 zur Bergstation', 'sag nello Piano. Piano, piano.', 'tipp trage'] },
    { id: 'rollt', wann: ['merk gehoben_', 'oben 1440', 'storch steht'], tu: ['storch rollt', 'sag arm2 Seht euch das an. Sechs Mann halten ihn hinten fest!'] }, { id: 'rollt2', wann: ['war storch_stoss'], tu: ['sag arm2 Zu dritt! Der Dicke, der Pilot und der Lange von der SS. Für uns war da natürlich kein Platz.'] }, { id: 'weg', wann: ['war storch_weg'], tu: ['sag amrhein Ist er … Fliegt er?'] }, { id: 'weg2', wann: ['seit weg 3'], tu: ['sag held Er fliegt. Gerade so.'] },
    { id: 'rast', wann: ['merk gehoben_', 'oben 1010'], tu: ['sag nello Nello. Io, Nello. Tu?'] }, { id: 'rast2', wann: ['seit rast 3'], tu: ['sag held Hannes.'] },
    { id: 'oben', wann: ['merk gehoben_', 'nah 794 520 62'], tu: ['trage aus', 'aus segler'] },
  ],
  tipps: {
    langsam: ['Schieb den Daumen nur halb: gehen, nicht rennen. Über jedem Posten siehst du, wie unruhig er ist.', 'Gehen, nicht rennen (Umschalttaste loslassen). Über jedem Posten siehst du, wie unruhig er ist.'],
    unruhe: ['Bleib stehen oder geh von ihnen weg. Wer rennt oder sich hinlegt, sieht aus wie ein Angriff.', 'Bleib stehen oder geh von ihnen weg. Wer rennt oder sich hinlegt, sieht aus wie ein Angriff.'],
    neben: ['Er geht von selbst, wenn du neben ihm bleibst. Lauf nicht voraus: Auf ihn hören sie, auf dich zielen sie.', 'Er geht von selbst, wenn du neben ihm bleibst. Lauf nicht voraus: Auf ihn hören sie, auf dich zielen sie.'],
    puste: ['Er braucht Pausen. AM ARM geht er weiter, aber dann sieht er aus wie dein Gefangener. Er ist es ja auch.', 'Er braucht Pausen. Am Arm (E) geht er weiter, aber dann sieht er aus wie dein Gefangener. Er ist es ja auch.'],
    junge: ['Tippe auf RUFEN, wenn du nah genug bist. Dann nimmt er das Gewehr herunter.', 'Mit R rufst du. Wenn du nah genug bist, nimmt er das Gewehr herunter.'],
    worte: ['Zwei Wörter Italienisch: Wenn du jetzt RUFST, verstehen dich auch die da oben. Nicht zu oft hintereinander.', 'Zwei Wörter Italienisch: Wenn du jetzt rufst (R), verstehen dich auch die da oben. Nicht zu oft hintereinander.'],
    geladen: ['Das war einmal. Beim zweiten Mal liegen alle auf dem Bauch. Bleib stehen und lass den General rufen.', 'Das war einmal. Beim zweiten Mal liegen alle auf dem Bauch. Bleib stehen und lass den General rufen.'],
    wahl: ['Vor der Tür: DAZUSTELLEN. Unten am Hang: die Verletzten. Du gehst einfach dorthin, wohin du willst.', 'Vor der Tür: dazustellen (E). Unten am Hang: die Verletzten. Du gehst einfach dorthin, wohin du willst.'],
    bitten: ['Von den Eigenen hört keiner her, sie stehen alle vor der Kamera. Links von der Terrasse stehen zwei Carabinieri ohne Gewehr.', 'Von den Eigenen hört keiner her, sie stehen alle vor der Kamera. Links von der Terrasse stehen zwei Carabinieri ohne Gewehr.'],
    tuer: ['Sie haben eine Zimmertür ausgehängt und kommen dir nach.', 'Sie haben eine Zimmertür ausgehängt und kommen dir nach.'],
    trage: ['Geh voraus und such den Weg zwischen den Steinen. Sie gehen in deiner Spur.', 'Geh voraus und such den Weg zwischen den Steinen. Sie gehen in deiner Spur.'],
  },
  ausgaenge: ['foto', 'segler', 'liegen'], tafel: { liegen: ['Auf dem Bauch', 'Irgendwo knackt ein Verschluss zum zweiten Mal, und auf einmal liegen alle im Gras, ihr und sie, mit dem Gesicht nach unten. Nur der General steht noch. Es fällt kein Schuss. Aber hinaufgegangen seid ihr nicht.'] }, ende: { y: 516, x: 450, t: 'vor der Tür' },
  stimmen: { rauch: ['Rauch'], pichler: ['Pichler'], soleti: ['Der General'], lutz: ['Ein Springer'], horst: ['Ein Springer'], foto: ['Der Fotograf', 456, 668], amrhein: ['Amrhein', 604, 1548], nello: ['Der junge Carabiniere', 300, 780], arm2: ['Der mit dem Arm'] },
  zahlen: S => ({ mal: S.ru.mal }),
  bericht(S, w, aus) { if (aus === 'liegen') { w.campo_geladen = 1; delete w.campo_ruhig; } },
  rufen: { horch: [], alarm: [], bombe: [], verloren: [], laden: [], vor: [], unten: [], haende: [], weg: [] }, rufe: {},
  szenen: {
    soleti: `
@ berg | segler 74 50 s150 boden steht | soleti43 l nah | du r
> Die Männer von der SS sind weg, links ums Haus, jeder so schnell er kann. Den General haben sie stehen lassen wie einen Koffer. Er steht neben dem Segler, die Hände halb erhoben, und weiß nicht, vor wem.
> Heute früh haben sie ihn in Rom zu einer Besprechung gebeten und nicht mehr gehen lassen. Als er begriff, wohin es ging, wollte er lieber sterben als mitfliegen, und auch das haben sie ihm nicht erlaubt. Vor vier Tagen hat er seine Polizisten noch gegen euch geführt.
> Oben stehen Carabinieri mit Gewehren und schauen herunter. Auf ihn würden sie hören. Er soll ihnen sagen, dass sie nicht schießen. Das ist alles, wozu man ihn braucht.
?? Er sieht dich an und wartet, was für einer du bist. Wie bringst du ihn hinauf?
? „Kommen Sie, Herr General“, und neben ihm hergehen. {vertraut_}
?> Das Deutsch versteht er nicht, den Ton schon. Du nimmst den Helm ab und hängst ihn an den Gürtel. Er lässt die Hände sinken, zieht die Uniformjacke gerade und geht los wie einer, der das selbst beschlossen hat.
? Ihm die Pistole zeigen und dann das Hotel. {campo_pistole, zwang_}
?> Er geht sofort und schneller, als es in dieser Höhe gut ist. Er wird auch rufen. Aber jeder da oben sieht, was du in der Hand hast, und warum er ruft.
? Fragen, wie das auf Italienisch heißt: nicht schießen. {campo_worte, worte_}
?> Du legst ein Gewehr an, das es nicht gibt, und schüttelst den Kopf. „Non sparate“, sagt er. Du sagst es nach. Er verbessert dich, spa-RA-te, ernst wie ein Lehrer, der weiß, dass der Schüler es gleich brauchen wird.`,
    haus: `
@ berg | nello43 ml nah +gewehr | carabiniere43 l weit | du r
> Einer lehnt sein Gewehr an die Mauer, dann der Nächste, ganz vorsichtig, als könnte er jemanden damit wecken. Dem Jüngsten zittern die Hände so, dass er den Verschluss zweimal fassen muss. Eine Patrone springt heraus und rollt die Stufen hinunter bis vor deine Schuhe.
{wenn campo_geladen}> Es ist der, der vorhin durchgeladen hat. Du hast in den Lauf gesehen und er in dein Gesicht. Er kann nicht älter sein als neunzehn.
{wenn !campo_geladen}> Geladen war also. Er kann nicht älter sein als neunzehn.
?? Du hast sie aufgehoben, und er steht vor dir und schaut auf deine Hand. Was machst du mit der Patrone?
? Du steckst sie ein. {campo_patrone}
?> Er nickt, als hättet ihr etwas abgemacht. In der Tasche ist sie noch warm.
? Du wirfst sie den Hang hinunter, so weit du kannst. {}
?> Ihr hört beide hin. Man hört sie nicht aufkommen. Er lacht kurz, und dann wischt er sich mit dem Ärmel über das Gesicht.
? Du gibst sie ihm zurück. {campo_zurueck}
?> Er macht die Hand auf, und du legst sie hinein. Ein Gewehr hat er nicht mehr dazu. Er schließt die Finger darum und steckt sie in die Brusttasche, dorthin, wo andere ein Foto haben.
@ berg | mantel43h m weit | skorz43h mr weit froh | soleti43 ml weit muede | foto43h l +kamera | du r
> Dann geht die Tür auf, und ein müder Mann kommt heraus, unrasiert, in einem schwarzen Mantel, in dem Platz für zwei wäre. Mussolini. Im Hotel erzählen sie später, er habe oben am Fenster gestanden und gebeten, dass kein Blut fließt.
> Neben ihn stellt sich ein Großer von der SS, den bis heute keiner kannte. Er heißt Skorzeny, und er weiß genau, wo die Kamera steht. Als um Viertel vor drei der Major mit der Seilbahn heraufkommt, der das Ganze geplant hat, ist der Platz neben dem Mann im Mantel schon besetzt.
foto43h: Alle ins Bild, meine Herren! Alle!
> Er winkt auch dir. Und weiter unten am Hang, wo der letzte Segler zerbrochen ist, ruft einer nach einem Sanitäter, nicht laut, eher so, als wollte er nicht stören. Zwischen beiden liegt eine Wiese, und du stehst mittendrin.`,
  },
};

/* ===== FLIEGEN: Müggelberge, Überland, Döberitz ===== */
/* 3b. Der eigene Gleiter: drei Versuche am Südhang. Hängegleiter nach Lilienthals Art flogen in jenen Jahren viele Vereine und Schuljungen; dieser ist erfunden */
FLUEGE.gleiter = {
  id: 'gleiter', name: 'Bettlaken und Bambus', ort: 'Müggelberge', wann: 'Frühsommer 1912', karte: 'mueggelberge', zeit: 'fruehling', sonne: [-.45, -.5, .8], wind: { w: 2.2, a: 0, boe: .15 }, masch: 'gleiter', start: { x: 90, y: 200, k: 180 }, leute: [{}], helfer: S => S.w.jonas ? 'jonas' : 'willi',
  kalk: [['strich', 40, 80, 140, 80], ['strich', 30, 0, 150, 0], ['strich', 20, -120, 160, -120]], orte: { start: [90, 200] }, hochs: {}, figuren: { jonas: { x: 98, y: 206, k: 190, art: 'hannes' }, willi: { x: 60, y: 40, k: 20, art: 'willi' } },
  fuer: L => ({ w: { jonas: L.kennt('jonas') ? 1 : 0 }, figuren: L.kennt('jonas') ? FLUEGE.gleiter.figuren : { willi: { x: 98, y: 206, k: 190, art: 'willi' } } }),
  init(S) { S.zahl.weit = 0; S.zahl.versuch = 1; }, takt(S) { const p = S.p; if (!p.boden && !p.bruch) S.w.flog = 1; if (S.w.flog) S.zahl.jetzt = weg_(p.x, p.y, 90, 200); if (S.zahl.jetzt > S.zahl.weit) S.zahl.weit = S.zahl.jetzt; S.w.unten = S.w.flog && (p.bruch ? (p.bruchT = (p.bruchT || 0) + 1) > 120 : p.boden && p.rollt < .6) ? 1 : 0; },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['ziel Erster Versuch: den Hang hinunterlaufen und abspringen', 'sag helfer Lauf! Lauf einfach, der Hang läuft mit!', 'tipp Der Knopf rechts unten: loslaufen. Sind die Füße leicht, sanft steigen.'] },
    { id: 'hoch', wann: ['luft', 'hoch 1.2'], tu: ['sag du Kein Lärm. Nur der Stoff.', 'tipp Nachlassen gibt Fahrt, Ziehen gibt Höhe. Zu viel Ziehen, und sie sackt durch.'] },
    { id: 'eins', wann: ['merk unten', 'nicht zwei'], tu: ['merk zwei', 'sag helfer Zwölf Sekunden! Ich habe mitgezählt!'] },
    { id: 'eins2', wann: ['seit eins 3'], tu: ['sprung 90 200 0 180 Leim, Zwirn, eine neue Leiste. Dann tragt ihr ihn wieder hinauf.', 'vergiss flog', 'zahl versuch 1', 'wind 3.4 0 .25', 'punkt'] },
    { id: 'los2', wann: ['seit eins2 .5'], tu: ['ziel Zweiter Versuch: weiter als bis zum Weg', 'sag helfer Jetzt drückt der Wind gegen den Hang. Bleib nah dran, der trägt dich!'] },
    { id: 'zweiter', wann: ['merk unten', 'merk zwei', 'nicht drei', 'seit los2 3'], tu: ['merk drei', 'sag du Noch einmal.'] },
    { id: 'zweiter2', wann: ['seit zweiter 3'], tu: ['sprung 90 200 0 180 Die Sonne steht schon tief. Einmal noch, sagt ihr, und beide wisst ihr, dass es stimmt.', 'vergiss flog', 'zahl versuch 1', 'wind 4 0 .3', 'punkt'] },
    { id: 'los3', wann: ['seit zweiter2 .5'], tu: ['ziel Letzter Versuch: so weit es geht'] },
    { id: 'dritter', wann: ['merk unten', 'merk drei', 'seit los3 3', 'nicht aus_'], tu: ['merk aus_', 'ziel ', 'sag helfer Mit Schritten messen gilt nicht! … Doch, gilt.'] },
    { id: 'weit', wann: ['seit dritter 3.4', 'zahl weit 260'], tu: ['merk gleiter_weit', 'aus weit'] }, { id: 'kurz', wann: ['seit dritter 3.5'], tu: ['aus kurz'] },
  ],
};

/* 6. Überlandflug nach der Eisenbahn. Solche Wettflüge gab es von Johannisthal aus oft; dieser, seine Flieger und das Unglück sind erfunden, die Bahn, die Orte und die Drachen von Lindenberg nicht */
FLUEGE.ueberland = {
  id: 'ueberland', name: 'Überlandflug', ort: 'Königs Wusterhausen', wann: 'Preisflug nach Beeskow, sechs Uhr früh', karte: 'dahmeland', zeit: 'sommer', sonne: [.72, -.3, .5], wind: { w: 2.5, a: 70, boe: .25 }, masch: 'taube', start: { x: -560, y: 330, k: 98, h: 85 }, gas: 1, leute: [{}], pumpe: 62, weit: 2400,
  dazu: ['mensch 7280 -470 90', 'menge 7230 -420 7280 -400 14 60', 'zelt 7300 -400 80', 'mensch 6420 60 30', 'drachen 5760 -170 210', 'drachen 5680 -260 150', 'baum 6330 520'], kalk: [['kreuz', 7500, -660, 34], ['ring', 7500, -660, 60]],
  orte: { ziel: [7500, -660], moor: [6640, 300], wiese: [6440, 150], observ: [5740, -210], storkow: [3300, 60], wrack: [6640, 300] }, hochs: { ziel: 3, wrack: 4, observ: 120 }, menge: [7260, -410],
  andere: { erster: { m: 'spinne', x: 1500, y: 60, k: 95, h: 95, v: 1.35, auto: 'weg 3300 40 95 5300 100 90 6300 180 70' }, zweiter: { m: 'taube', x: -120, y: 300, k: 95, h: 110, auto: 'weg 1900 160 120 3300 -60 100 5200 -420 100 6900 -430 80 7400 -640 30' }, dritter: { m: 'schultaube', x: 160, y: 120, k: 95, h: 70, auto: 'weg 1900 -100 80 3300 120 80 5300 60 90 6900 -330 80 7400 -640 30' }, vierter: { m: 'spinne', x: -760, y: 520, k: 98, h: 100, auto: 'weg 900 500 110 2900 360 120 4600 200 90 6900 -230 80 7400 -640 30' }, fuenfter: { m: 'farman', x: -640, y: 180, k: 98, h: 70, auto: 'weg 1900 80 80 4600 40 80 7400 -640 30' } },
  figuren: { verletzt: { x: 6637, y: 296, k: 30, art: 'flieger', liegt: 1, winkt: 1, spaeter: 1 }, richter: { x: 7488, y: -640, k: 220, art: 'herr2' } },
  fuer: L => ({ masch: L.stn === 'fokker' ? 'spinne' : 'taube' }), init(S) { S.zahl.vor = 0; },
  /* Wer am Ziel ist, zählt; der Führende geht über dem Moor herunter, bevor ihn jemand einholt */
  takt(S) { for (const n of ['zweiter', 'dritter', 'vierter', 'fuenfter']) { const a = S.andere[n]; if (!a) continue; if (!a.da && a.p.x > 7200) { a.da = 1; S.zahl.vor++; } if (a.p.x > 7340 && a.p.h < 45) delete S.andere[n]; } const e = S.andere.erster; if (e && !S.w.unfall && S.p.x > 5450) { S.w.unfall = 1; e.p.x = 6640; e.p.y = 300; e.p.h = 0; e.p.boden = 0; e.p.k = .6; bricht(e.p, 'ueberschlag', 2); e.p.rollt = e.p.v = 0; } S.zahl.platz = S.zahl.vor + 1; S.w.nebel = S.p.x > 3700 && S.p.x < 4900 ? 1 : 0; },
  tafel: { bruch: ['Bruch', 'Du sitzt neben deiner Maschine und hörst die anderen vorbeifliegen.'] }, tipps: { pumpe: ['Der Knopf links unten: Benzin nachpumpen, sonst bleibt der Motor weg.', 'F: Benzin nachpumpen, sonst bleibt der Motor weg.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['ziel Der Eisenbahn nach, bis Beeskow', 'sag du Sechs Maschinen. Die Bahn liegt unten wie ein Strich mit dem Lineal.', 'tipp knueppel'] },
    { id: 'pumpen', wann: ['zeit 13'], tu: ['tipp pumpe', 'sag du Und alle Minute pumpen.'] },
    { id: 'zug', wann: ['nah storkow 1500'], tu: ['sag du Der Zug nach Beeskow. Den hole ich.'] },
    { id: 'storkow', wann: ['nah storkow 420'], tu: ['punkt', 'sag du Storkow. Der Turm steht richtig. Halbe Strecke.'] },
    { id: 'nebel', wann: ['merk nebel'], tu: ['sicht 420', 'sag du Milch. Alles Milch. Wo ist die Bahn?', 'ziel Morgennebel über dem Scharmützelsee: tief bleiben, an der Bahn bleiben'] },
    { id: 'klar2', wann: ['seit nebel 6', 'nicht nebel'], tu: ['sicht 0', 'ziel Der Eisenbahn nach, bis Beeskow', 'sag du Da ist sie wieder.', 'punkt'] },
    { id: 'drachen', wann: ['nah observ 1000'], tu: ['zeig observ Drachen!', 'sag du Lindenberg. Die Wetterwarte hat Drachen oben, an Stahldraht. Links vorbei. Oder rechts.'] },
    { id: 'drachen2', wann: ['seit drachen 16'], tu: ['zeig weg'] },
    { id: 'sieht', wann: ['merk unfall', 'nah wrack 760'], tu: ['figur verletzt', 'zeig wrack Etwas im Moor', 'ziel Da liegt einer im Moor. Der Führende.', 'sag du Kopfüber. … Der Arm hat sich bewegt.', 'punkt'] },
    { id: 'wahl', wann: ['seit sieht 6'], tu: ['ziel Auf der nassen Wiese am Moor landen oder weiter nach Beeskow', 'zeig wrack Moor', 'tipp Hell ist die Wiese, braun das Moor. Oder du fliegst einfach weiter.'] },
    { id: 'land', wann: ['steht', 'merk unfall', 'nah wrack 430', 'nicht aus_'], tu: ['merk aus_', 'zeig weg', 'ziel ', 'sag du Ich komme! Halten Sie den Kopf oben!'] }, { id: 'land2', wann: ['seit land 3.4'], tu: ['aus land'] },
    { id: 'vorbei', wann: ['merk unfall', 'seit wahl 4', 'fern wrack 460', 'nah ziel 900'], tu: ['zeig ziel Ziel', 'ziel Landen in Beeskow, beim Kreidekreuz', 'sag du Ich melde es. Ich melde es sofort.'] },
    { id: 'da', wann: ['steht', 'nah ziel 420', 'nicht aus_'], tu: ['merk aus_', 'zeig weg', 'ziel ', 'sag richter Hierher! Hierher, junger Mann!'] }, { id: 'da1', wann: ['seit da 3', 'weniger vor 1'], tu: ['merk wettflug_gewonnen', 'aus weiter'] }, { id: 'da2', wann: ['seit da 3.1'], tu: ['merk wettflug_verloren', 'aus weiter'] },
    { id: 'aussen', wann: ['steht', 'zeit 20', 'nicht aus_', 'aus'], oft: 25, tu: ['sag du Weiter. Motor an, weiter.', 'tipp motor'] }, ...RUNTER('du', 'Au. … Alles noch dran.'),
  ],
};

/* 8. Die Meldung: Feldfliegen-Übung in Döberitz, August 1914. Beobachter, Kolonne und Schiedsrichter sind erfunden. Eine Feldbatterie hatte sechs Geschütze; an diesem Tag stimmt die Zahl nicht immer */
FLUEGE.meldung = {
  id: 'meldung', name: 'Die Meldung', ort: 'Döberitz', wann: 'August 1914, Übung', karte: 'doeberitz', zeit: 'sommer', sonne: [-.4, -.6, .8], wind: { w: 2.5, a: 80, boe: .2 }, masch: 'albatros', start: { x: 420, y: 120, k: 268 }, leute: [{}, { hut: '#5b5d4d' }], saecke: 1, kreis: [380, -20, 60], sackart: 'tasche',
  kalk: [['kreuz', 380, -20, 26], ['ring', 380, -20, 60]], orte: { start: [420, 120], zelt: [380, -20], strasse: [-1900, -190], platz: [0, 100] }, hochs: { zelt: 2, strasse: 5 }, figuren: { stab: { x: 392, y: 0, k: 200, art: 'offizier' }, stab2: { x: 398, y: -4, k: 220, art: 'feldgrau' } },
  init(S, R) { S.zahl.gz = 4 + (R() * 3 | 0); }, takt(S, dt) { const [x, y] = kolOrt(S, S.kols), d = weg_(S.p.x, S.p.y, x, y); S.w.da = d < 420 ? 1 : 0; if (S.w.da) { S.w.sah = 1; S.zahl.schau = (S.zahl.schau || 0) + dt; } if (d < 500 && !S.p.boden && S.p.h < 42) S.zahl.schuss = (S.zahl.schuss || 0) + dt; },
  kolonne: { p: [-3300, 60, -2600, -80, -1900, -200, -1250, -280, -600, -330, 0, -330, 700, -300, 1300, -200], v: 1.3, von: 900, teile: S => { const g_ = S.zahl.gz, o = ['reiter', 'reiter', 'zug', 'zug', 'zug', 'zug', 'luecke']; for (let i = 0; i < g_; i++) o.push('geschuetz', ...(i === 1 ? ['wagen'] : [])); o.push('luecke', 'wagen', 'wagen', 'wagen', 'wagen', 'reiter'); return o.reverse(); } },
  szenen: { zahl: `
= brief
# Meldung
> Vier Züge Infanterie, dahinter Artillerie, vier Wagen. So weit seid ihr euch einig.
@ luft flach | leutnant l nah leder haube +brief | du r nah leder haube
leutnant (ruft): Und Geschütze, Wieland? Eine Batterie hat sechs. Schreibe ich sechs?
? „Vier, Herr Leutnant.“ {gz4}
? „Fünf, Herr Leutnant.“ {gz5}
? „Sechs, wie es sich gehört.“ {gz6}
` },
  tafel: { bruch: ['Bruch', 'Der Leutnant steigt aus, klopft sich ab und schreibt in seinen Block. Es ist die erste Meldung des Tages.'] },
  ablauf: [
    { id: 'los', wann: ['zeit .4'], tu: ['ziel Aufsteigen und die Kolonne auf der Chaussee suchen', 'sag leutnant Auf der Hamburger Chaussee marschiert der Feind. Wir sollen sagen, wie viel.', 'tipp motor'] },
    { id: 'oben', wann: ['hoch 30'], tu: ['zeig strasse Chaussee', 'sag leutnant Unter hundert Metern sind wir tot, sagt die Vorschrift. Darüber sehen wir nichts, sage ich.'] },
    { id: 'da', wann: ['merk da'], tu: ['zeig weg', 'ziel Flieg über die Kolonne und zähl die Geschütze', 'sag leutnant Da! Infanterie, vorneweg Reiter. Zählen Sie die Geschütze, Wieland, ich nehme die Beine.', 'tipp Sechs Pferde, dahinter Protze und Rohr: Das ist ein Geschütz. Wagen haben eine Plane.'] },
    { id: 'gezaehlt', wann: ['zahl schau 9', 'nicht schreibt'], tu: ['knopf melden MELDUNG SCHREIBEN'] },
    { id: 'schuss', wann: ['zahl schuss 5'], tu: ['merk erschossen', 'sag leutnant Unten schwenkt einer die rote Fahne. Der Schiedsrichter. Wir sind seit einer Weile tot, Wieland.'] },
    { id: 'schreibt', wann: ['taste melden'], tu: ['merk schreibt', 'blatt zahl'] },
    { id: 'zurueck', wann: ['seit schreibt .3'], tu: ['ziel Die Meldetasche beim Stabszelt abwerfen, in den Kreis', 'zeig zelt Stab', 'sag leutnant Tasche ist zu. Sie fliegen, Sie werfen.', 'punkt'] },
    { id: 'wurf', wann: ['zahl wuerfe 1', 'merk schreibt', 'nicht traf'], tu: ['merk traf', 'zeig platz Platz', 'ziel Landen'] }, { id: 'wurfg', wann: ['seit wurf .5', 'zahl treffer 1'], tu: ['sag stab Tasche! Aufheben, her damit!'] }, { id: 'wurfd', wann: ['seit wurf .5', 'weniger treffer 1'], tu: ['merk tasche_weit', 'sag leutnant Bis die da sind, ist der Krieg aus. Gut, dass ich eine Abschrift habe.'] },
    { id: 'zufrueh', wann: ['zahl wuerfe 1', 'nicht schreibt'], tu: ['sag leutnant Wieland! Die Tasche war leer!', 'merk traf'] },
    { id: 'steht', wann: ['steht', 'merk schreibt', 'nah platz 760', 'nicht aus_'], tu: ['merk aus_', 'zeig weg', 'ziel '] },
    { id: 'r4', wann: ['seit steht 2.4', 'merk gz4', 'weniger gz 5'], tu: ['aus richtig'] }, { id: 'r5', wann: ['seit steht 2.4', 'merk gz5', 'zahl gz 5', 'weniger gz 6'], tu: ['aus richtig'] }, { id: 'r6', wann: ['seit steht 2.4', 'merk gz6', 'zahl gz 6'], tu: ['aus richtig'] }, { id: 'f', wann: ['seit steht 2.6'], tu: ['aus falsch'] },
    { id: 'ohne', wann: ['steht', 'zeit 40', 'nicht schreibt', 'nah platz 700'], oft: 40, tu: ['sag leutnant Und was melde ich? Dass schönes Wetter ist? Noch einmal hinauf.'] }, ...RUNTER('leutnant', 'Wieland? … Das melden wir nicht.'),
  ],
};

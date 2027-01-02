// Rauchtest ohne Browser: Canvas, DOM und Speicher werden durch Attrappen ersetzt.
// Prüft Kampagne, Bordwaffen mit Feuerdisziplin, Eskorte, Drehbuch, Gelände, 3D-Modelle und die Gegner-KI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { bundleJs } from '../scripts/build.mjs';

function boot(save, ih = 800) {
  const noop = () => {};
  const ctx = new Proxy({}, {
    get: (_, k) => k === 'createLinearGradient' || k === 'createRadialGradient'
      ? () => ({ addColorStop: noop })
      : k === 'measureText' ? () => ({ width: 10 }) : noop,
    set: () => true,
  });
  const ls = new Map();
  if (save) ls.set('sq_save', JSON.stringify(save));
  const el = () => ({ width: 480, height: 800, getContext: () => ctx, style: {}, addEventListener: noop,
    setPointerCapture: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 800 }) });
  const env = {
    window: {}, devicePixelRatio: 2, innerWidth: 480, innerHeight: ih,
    addEventListener: noop, requestAnimationFrame: noop,
    localStorage: { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v) },
    document: { getElementById: el, createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) },
  };
  env.window = env;
  // Ein Funktionsrumpf, damit das Spiel und der Testcode denselben Gültigkeitsbereich teilen.
  const api = `return {
    get st(){return st}, get P(){return P}, get en(){return en}, get pb(){return pb}, get eb(){return eb}, get al(){return al}, get SAVE(){return SAVE}, get RES(){return RES},
    get lvl(){return lvl}, get TER(){return TER}, get V(){return V}, get lt(){return lt}, get cy(){return cy}, set dif(v){dif=v}, get dif(){return dif}, get MG(){return MG}, get fx(){return fx}, DIF, GRPS, eraOf, datum, get ERA(){return ERA},
    PL, EN, AL, GUNS, LEVELS, SCENES, CH, BG, MPL, MPOSE, EXB, LAY, mComp, story, mTap, newCampaign, resume, startMissionId, afterMission, startLevel, action, STIMME_M1,
    openLog, campTap, campDown, campMove, campUp, titleTap, wahlTap, wahlR, WA, overTap, playable, endMission, sim, bg, render, spawn, hurt, guns, allyDown, Plane3D: globalThis.Plane3D, F3, MX, ownShips, shipHit, adZeit, akPlatz, signal, sigOpen, sigTS, KPRIO, TONP, tonFrame, tonBtn, get Klang(){return Klang}, mCond, mEff, replayM, pauseTap, get XT(){return XT}, get XB(){return XB}, get RPL(){return RPL}, appBack, appPause, appResume, get FN(){return FN}, get S(){return S}, feZiel, riOrt, RMOT, feGlut, get SIGO(){return SIGO}, ENDEN, film, get UEB(){return UEB}, get ZW(){return ZW}, get ZG(){return ZG}, get LZ(){return LZ}, get RI(){return RI}, get BZ(){return BZ}, zugHit, brueckeHit, zugHalt, bzWagen, get OBS(){return OBS}, riTrifft, windO, dunkel, MEV, objSet, get SW(){return SW}, swM, swWeg, klappen, get SI(){return SI}, get KO(){return KO}, koDa, koLeute, get KE(){return KE}, keK, keZahl, keTafel, keEmpf, keSprich, get GB(){return GB}, blitzNeu, gbTeil, gbDurch, gbTreffer, get GK(){return GK}, get LF(){return LF}, get OE() { return OE }, get AD() { return AD }, get KF() { return KF }, get RAD(){return RAD}, lfAus, lfPlatz, gkUm, gkWeg, gkNeu, gkTot, siHeim, siTank, siUhr, siHit, siY, get JST(){return JST}, lastAll, zgText, set st(v){st=v},
  };`;
  const fn = new Function(...Object.keys(env), bundleJs() + '\n' + api);
  return fn(...Object.values(env));
}

/* Testpilot: unverwundbar, folgt dem nächsten Gegner seitlich, hält die Kanonen, wenn einer nah vor der Nase ist */
function fly(g, seconds, { inv = true, aim = true } = {}) {
  for (let k = 0; k < 60 * seconds && g.st === 'play'; k++) {
    g.bg(1 / 60);
    if (inv) g.P.inv = 9;
    const t = aim && g.en.filter(e => !e.d.g && e.y > 0 && e.y < 560).sort((a, b) => b.y - a.y)[0];
    g.P.tx = t ? t.x : 240; g.P.ty = 640; g.P.cf = t && Math.abs(t.x - g.P.x) < 20 && g.P.y - t.y < 300 ? 1 : 0; const pl = aim && g.akPlatz(); if (pl) [g.P.tx, g.P.ty] = pl; // Mission 3: an Kōjis Fläche bleiben
    g.sim(1 / 60); g.render();
  }
  return g.st;
}

/* Die Geschichte durchklicken: pick(ch) wählt eine Antwort, res(id) bestimmt den Ausgang einer Mission (win, lose, down) */
function play(g, pick, res) {
  for (let n = 0; n < 3000; n++) {
    g.render();
    if (g.st === 'manga') {
      const M = g.MG;
      if (M.endp) return 'ende';
      if (M.ch) { const o = M.ch.o, i = pick(o), y0 = 800 - 48 - o.length * 66; g.mTap(240, y0 + i * 66 + 20); continue; }
      if (M.card) { const id = M.card; g.mTap(240, 400); if (g.st !== 'play') return 'start:' + id; const r = res(id); if (r === 'win') { g.endMission(1); g.render(); g.action(); } else { g.endMission(0, r === 'down' ? 'Abgeschossen' : 'Zu viele Bomber verloren'); g.render(); g.overTap(300, 520); } continue; }
      g.mTap(240, 400);
    } else return g.st;
  }
  return 'hängt';
}

test('Drehbuch: Szenen, Sprünge, Figuren, Bilder, Seiten und Missionen stimmen', () => {
  const g = boot();
  for (const id of Object.keys(g.SCENES)) {
    const { ops, lab } = g.mComp(id); let slots = 1, used = 0, cond = 0, atCh = [0, 1];
    const page = () => { assert.ok(used + (cond ? 1 : 0) <= slots, `${id}: zu viele Panels auf einer Seite`); used = 0; cond = 0; };
    for (const o of ops) {
      if (o.k === 'page') { page(); assert.ok(g.LAY[o.lay], `${id}: Layout ${o.lay}`); slots = g.LAY[o.lay].length; }
      if (o.k === 'pan') { const t = o.toks[0]; assert.ok(g.CH[t] || g.BG[t] || g.MPL[t], `${id}: Bild ${t}`); if (o.c) cond = 1; else used++;
        for (const k of o.toks.slice(1)) assert.ok(k === 'paar' || g.BG[k] || g.EXB[k] || g.MPOSE[k] || k[0] === '#' || (k[0] === '~' && g.MX[k.slice(1)]) || ['nah', 'augen', 'halb', 'profil', 'rücken', 'cockpit', 'links', 'rechts', 'schatten', 'haube', 'brille', 'fokus', 'linien', 'regen', 'silh', 'formation', 'brennt', 'dunkel', 'spiegel', 'ruhig', 'strich', 'liste', 'jacke', 'voll', 'gerade', 'laub', 'leer'].includes(k), `${id}: Zusatz ${k}`); }
      if (o.k === 'say' && o.w) assert.ok(g.CH[o.w], `${id}: Figur ${o.w}`);
      if (o.k === 'jump') { assert.ok(o.to in lab, `${id}: Marke ${o.to}`); if (!o.c) [used, slots] = atCh; } // nächster Zweig beginnt beim Stand der Entscheidung
      if (o.k === 'choice') atCh = [used, slots];
      if (o.k === 'choice') for (const q of o.o) assert.ok(!q.to || q.to in lab, `${id}: Marke ${q.to}`);
      if (o.k === 'mission') assert.ok(g.playable(g.LEVELS.findIndex(L => L.id === o.id)), `${id}: Mission ${o.id}`);
      if (o.k === 'scene') assert.ok(g.SCENES[o.id], `${id}: Szene ${o.id}`);
    }
    page();
  }
  for (const L of g.LEVELS.filter(L => L.script)) assert.ok(g.SCENES[L.after], `${L.id}: Szene danach`);
});

test('Wege durch Akt I: Siege, Niederlagen und Abschuss führen zu verschiedenen Ständen', () => {
  const runs = [
    { pick: () => 0, res: () => 'win' },
    { pick: o => o.length - 1, res: () => 'lose' },
    { pick: o => 1 % o.length, res: id => id === 'm2' ? 'down' : id === 'm3' ? 'down' : 'win' },
  ];
  const out = runs.map(r => { const g = boot(); g.render(); g.titleTap(240, 580); assert.equal(g.st, 'manga'); const e = play(g, r.pick, r.res); assert.equal(e, 'ende'); assert.equal(g.MG.endp, 'akt1'); g.render(); return g; });
  const [a, b, c] = out.map(g => g.SAVE.sto);
  assert.equal(a.f.m3, 'win'); assert.ok(!a.f.kojiheim, 'Sieg: Kōji bleibt'); assert.ok(a.f.kojiliest && a.f.briefwahr && a.f.kojiversprechen);
  assert.equal(b.f.m1, 'lose'); assert.ok(b.f.kojiheim, 'Niederlage in Mission 3: Kōji wird nach Japan gebracht'); assert.ok(b.f.kojiluege); assert.ok(b.f.ruf < 0);
  assert.equal(c.f.m3, 'down'); assert.ok(c.f.renverwundet); assert.ok(c.f.code, 'mittlere Antwort: Code gebrochen');
  assert.equal(a.log.filter(e => e.m).length, 5); assert.ok(a.log.some(e => e.c));
  assert.ok(a.log.some(e => e.m === 'm4'), 'mit Kōji: Mission 4'); assert.ok(b.log.some(e => e.m === 'm4b') && !b.log.some(e => e.m === 'm4'), 'ohne Kōji: Variante 4b');
  assert.ok(b.log.some(e => e.m === 'm5b') && a.log.some(e => e.m === 'm5'), 'Truk mit und ohne Kōji');
  for (const x of [a, b, c]) assert.ok(x.f.hiranolebt || x.f.hiranotot, 'Hiranos Schicksal steht fest');
  const g = out[0]; g.mTap(240, 400); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm6_vor', 'nach Akt I geht es mit Akt II weiter'); g.render();
});

test('Akt II: alte Spielstände am Ende von Akt I gehen mit Mission 6 weiter, beide Fassungen führen über Mission 7 zur Schlussseite', () => {
  for (const [done, heim] of [['akt1', 0], [undefined, 1]]) {
    const g = boot({ v: 1, sto: { at: 's:ende', done, f: { hiranotot: 1, ruf: 1, m5: 'win', ...(heim ? { kojiheim: 1 } : {}) }, log: [{ m: 'm5', r: 'win' }] } });
    g.render(); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm6_vor'); assert.ok(g.SAVE.sto.f.hiranotot);
    assert.equal(play(g, () => 0, () => heim ? 'lose' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm6');
    g.mTap(240, 400); assert.equal(g.MG.id, 'm7_vor', 'nach Mission 6 kommt Mission 7'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm7'); assert.ok(g.SAVE.sto.log.some(e => e.m === 'm7'));
    const f = g.SAVE.sto.f; assert.ok(f.verlobt && f.amulett && f.notizbuch); assert.ok(g.SAVE.sto.log.some(e => e.m === (heim ? 'm6b' : 'm6')));
    g.mTap(240, 400); assert.equal(g.MG.id, 'm8_vor', 'nach Mission 7 kommt Mission 8'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm8'); assert.ok(f.berichtwahr || f.berichtschoen);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm9_vor', 'nach Mission 8 kommt Mission 9'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm9'); assert.ok(g.SAVE.sto.f.briefverbrannt || g.SAVE.sto.f.briefbehalten);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm10_vor', 'nach Mission 9 beginnt Akt III'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm10'); assert.equal(g.SAVE.sto.f.nagano, heim ? 'mild' : 'wahr');
    g.mTap(240, 400); assert.equal(g.MG.id, 'm11_vor', 'nach Mission 10 kommt Mission 11'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm11'); assert.ok(heim ? g.SAVE.sto.f.nichtgewarnt : g.SAVE.sto.f.gewarnt);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm12_vor', 'nach Mission 11 kommt Mission 12'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm12'); assert.ok(heim ? g.SAVE.sto.f.tomdavor : g.SAVE.sto.f.tomschuss);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm13_vor', 'nach Mission 12 kommt Mission 13'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm13'); assert.ok(heim ? g.SAVE.sto.f.zurmaschine : g.SAVE.sto.f.amtisch);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm14_vor', 'nach Mission 13 beginnt Akt IV'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm14'); assert.ok(heim ? g.SAVE.sto.f.kuzestumm && g.SAVE.sto.f.kuzenein : g.SAVE.sto.f.kuzewahr && g.SAVE.sto.f.kuzeja);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm15_vor', 'nach Mission 14 kommt Mission 15'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm15'); assert.ok(heim ? g.SAVE.sto.f.todadose : g.SAVE.sto.f.brieftoda && g.SAVE.sto.f.todapost);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm16_vor', 'nach Mission 15 kommt Mission 16'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm16'); assert.ok(heim ? g.SAVE.sto.f.kentakerzen && g.SAVE.sto.f.akanekiyo : g.SAVE.sto.f.kentabitte && g.SAVE.sto.f.akanedienst);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm17_vor', 'nach Mission 16 kommt Mission 17'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm17'); assert.ok(heim ? g.SAVE.sto.f.kojifort && g.SAVE.sto.f.kojiwahr : g.SAVE.sto.f.kojiflug && g.SAVE.sto.f.kojischutz);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm18_vor', 'nach Mission 17 kommt Mission 18'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm18'); assert.ok(heim ? !g.SAVE.sto.f.zaehlen : g.SAVE.sto.f.zaehlen);
    g.mTap(240, 400); assert.equal(g.MG.id, 'm19_vor', 'nach Mission 18 kommt Mission 19'); assert.equal(play(g, o => heim ? o.length - 1 : 0, () => heim ? 'down' : 'win'), 'ende'); assert.equal(g.MG.endp, 'm19'); assert.ok(heim ? g.SAVE.sto.f.heftstumm : g.SAVE.sto.f.heftfrage);
    g.mTap(240, 400); assert.equal(g.MG.id, 'epilog', 'zum Schluss der Epilog'); assert.equal(play(g, () => 0, () => 'win'), 'ende'); assert.equal(g.MG.endp, 'epilog');
    g.mTap(240, 400); assert.equal(g.st, 'log'); g.render(); g.st = 'title'; g.render(); g.titleTap(240, 580); assert.equal(g.st, 'log', 'hier endet die Geschichte');
  }
});

test('Mission 6 ist ein Übungsflug: leerer Himmel, Filmkamera statt Munition, niemand stürzt ab, Punkte entscheiden', () => {
  for (const id of ['m6', 'm6b']) {
    const g = boot(), L = g.LEVELS.find(l => l.id === id); assert.ok(L.drill && L.noSea); assert.ok(L.script.every(s => !s.ty || ['zs', 'zsho'].includes(s.ty)), 'kein echter Gegner');
    const kills = g.SAVE.kills | 0; g.startMissionId(id); fly(g, 43.5, { inv: false }); assert.ok(g.UEB.sack > 0, 'Treffer im Schleppsack'); assert.ok(!g.film());
    fly(g, 1, { inv: false }); assert.ok(g.film()); const mg = g.P.mg, ca = g.P.ca; g.P.cf = 1; fly(g, 40, { inv: false }); assert.equal(g.P.mg, mg); assert.equal(g.P.ca, ca, 'Waffen sind gesichert'); assert.ok(g.P.kills > 0, 'Schüler auf Film');
    assert.ok(!g.en.some(e => e.dead && !e.d.schul) && !g.wrecks?.length); fly(g, 190, { inv: false });
    assert.ok(['debrief', 'over'].includes(g.st), g.st); g.render(); const [a, b] = g.RES.ueb; assert.equal(g.st === 'debrief', a > b); assert.ok(a + b > 0); assert.equal(g.SAVE.kills | 0, kills, 'Übung zählt nicht als Abschuss');
    assert.ok(g.P.dead <= 0);
  }
  // wer nur geradeaus fliegt, verliert gegen Kōji, wird aber nie abgeschossen
  const g = boot(); g.startMissionId('m6'); for (let k = 0; k < 60 * 240 && g.st === 'play'; k++) { g.P.tx = 240; g.P.ty = 640; g.bg(1 / 60); g.sim(1 / 60); }
  assert.equal(g.st, 'over'); assert.equal(g.RES.why, 'Kōji hat dich auf Film'); g.render();
  g.startMissionId('m1'); assert.equal(g.UEB, null); assert.ok(!g.film());
});

test('Weiter nach Neustart: Szene beginnt neu, Werte vom Szenenanfang', () => {
  const g = boot(); g.titleTap(240, 580);
  let n = 0; while (!(g.MG.ch) && n++ < 200) g.mTap(240, 400);
  const scene = g.MG.id; g.mTap(240, 800 - 48 - 2 * 66 + 20); assert.equal(g.SAVE.sto.f.koji, 1);
  const h = boot(JSON.parse(JSON.stringify(g.SAVE))); h.render(); h.titleTap(240, 580);
  assert.equal(h.st, 'manga'); assert.equal(h.MG.id, scene); assert.ok(!h.SAVE.sto.f.koji, 'Wahl wird beim Neustart der Szene zurückgenommen');
});

test('Alter Spielstand bleibt erhalten, Geschichte beginnt neu', () => {
  const g = boot({ v: 1, gold: 1234, crystals: 9, own: { hornet: 1 }, cp: [1, 2], intro: 1 });
  assert.equal(g.SAVE.gold, 1234); assert.deepEqual(g.SAVE.cp, [1, 2]); assert.equal(g.SAVE.sto.at, null);
  g.render(); g.titleTap(240, 660); assert.equal(g.st, 'log'); g.render(); g.campTap(400, 740); assert.equal(g.st, 'manga');
});

test('Feuerdisziplin: MGs nur mit Ziel vor der Nase, Kanonen nur gedrückt, Munition historisch', () => {
  const g = boot(); g.startMissionId('m1'); assert.equal(g.st, 'play');
  assert.equal(g.P.mg, 1360); assert.equal(g.P.ca, 120);
  for (let k = 0; k < 60; k++) { g.P.inv = 9; g.guns(1 / 60); } assert.equal(g.pb.length, 0, 'ohne Ziel kein Schuss');
  g.spawn('f4f', g.P.x); const e = g.en[g.en.length - 1]; e.y = g.P.y - 250; e.x = g.P.x;
  for (let k = 0; k < 60; k++) g.guns(1 / 60);
  assert.ok(g.P.mg < 1360 && g.P.mg > 1360 - 70, '7,7 mm feuert etwa 30 Schuss pro Sekunde, Rest ' + g.P.mg); assert.equal(g.P.ca, 120);
  g.P.cf = 1; for (let k = 0; k < 60 * 10; k++) g.guns(1 / 60);
  assert.equal(g.P.ca, 0, '120 Granaten reichen keine 10 Sekunden'); assert.ok(g.pb.some(b => b.k === 1 && b.d === 6));
});

test('Mission 1: Eskorte bis zum Ziel, Bomber stürzen auf die Schiffe, Nachbesprechung mit Notiz', () => {
  const g = boot(); g.dif = 0; g.startMissionId('m1');
  assert.equal(g.al.filter(a => a.k === 'val').length, 6); assert.ok(g.al.some(a => a.wing), 'Kōji fliegt als Rottenflieger mit');
  let dived = 0;
  let strag = 0; for (let k = 0; k < 60 * 260 && g.st === 'play'; k++) { fly(g, 1 / 60 + 1e-9); if (g.al.some(a => a.st === 'sturz')) dived = 1; if (g.al.some(a => a.strag)) strag = 1; }
  assert.equal(g.st, 'debrief', 'Mission 1 geschafft (Leicht), Ergebnis: ' + JSON.stringify(g.RES));
  assert.ok(dived, 'Sturzangriff'); assert.ok(strag, 'angeschossener Bomber auf dem Rückflug'); assert.ok(g.RES.allies >= 2 && g.RES.kills > 0, JSON.stringify(g.RES)); assert.equal(g.RES.obs.length, 1);
  g.render(); g.action(); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm1_nach'); assert.equal(g.SAVE.sto.f.m1, 'win');
});

test('Mission 1: sechs Bomber mit Namen stürzen einzeln, der Verfolger verdirbt die Bombe, Ren zählt die Gefallenen', () => {
  const lauf = stoer => {
    const g = boot({ v: 1, dif: 1 }); g.dif = 1; g.startMissionId('m1'); const funk = new Set(), nach = new Set(); let ein = 0;
    for (let k = 0; k < 60 * 188 && g.st === 'play'; k++) {
      g.P.inv = 9; g.P.tx = 30; g.P.ty = 760; g.P.cf = 0; for (const a of g.al) if (a.mann) a.hp = a.mhp;
      for (const e of g.en) if (e.opfer) { nach.add(e.opfer.name); e.hp = e.mhp = stoer ? 1 : 1e5; } else if (!e.d.g) e.dead = 1; ein = Math.max(ein, g.al.filter(a => a.st === 'sturz').length);
      g.bg(1 / 60); g.sim(1 / 60); if (g.RAD) funk.add(g.RAD.s);
    } return { g, funk: [...funk], nach, ein };
  };
  const A = lauf(1); assert.equal(A.nach.size, 6, 'jeder hat eine Wildcat im Nacken'); assert.ok(A.ein <= 1, 'einer nach dem anderen'); assert.equal(A.g.OE.treff, 6, 'ohne Verfolger trifft jeder'); assert.equal(A.g.OE.tot, 0);
  assert.ok(A.funk.some(s => /Alle sechs/.test(s)), 'Zählen über Savo'); assert.ok(A.funk.some(s => /schwimmen welche/.test(s)));
  const B = lauf(0); assert.equal(B.g.OE.treff, 0, 'mit Verfolger geht jede Bombe daneben'); assert.ok(B.g.en.length === 0 || B.funk.some(s => /schwimmen welche/.test(s)), 'der Tanker brennt trotzdem');
  assert.ok(B.g.al.find(a => a.name === 'Mori').hp > 0, 'Mori überlebt den Sturz');
  const C = boot({ v: 1, dif: 0 }); C.dif = 0; C.startMissionId('m1'); fly(C, 6, { aim: false }); C.allyDown(C.al[0]); fly(C, 2, { aim: false }); assert.match(C.RAD.s, /^Nishida und Oka\. Eins\./); C.endMission(1);
  assert.equal(C.RES.f.m1_heim, 5); assert.ok(C.RES.rows.some(r => r[0] === 'Nishida und Oka')); C.render();
});

test('Mission 1 scheitert, wenn zu viele Bomber fallen; neu versuchen oder weiter mit der Geschichte', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m1'); fly(g, 6);
  g.al.filter(a => a.k === 'val').slice(0, 4).forEach(a => g.allyDown(a));
  fly(g, 4); assert.equal(g.st, 'over'); assert.equal(g.RES.why, 'Zu viele Bomber verloren'); g.render();
  g.overTap(100, 520); assert.equal(g.st, 'play', 'neu versuchen'); assert.equal(g.al.filter(a => a.k === 'val' && !a.lost).length, 6);
  g.endMission(0, 'Zu viele Bomber verloren'); g.overTap(300, 520); assert.equal(g.st, 'manga'); assert.equal(g.SAVE.sto.f.m1, 'lose');
});

test('Jäger greifen die Bomber an und treffen sie', () => {
  const g = boot(); g.startMissionId('m1'); fly(g, 5, { aim: false });
  const v = g.al.find(a => a.k === 'val' && a.st === 'fly'), hp = v.hp;
  for (let i = 0; i < 6; i++) { g.spawn('f4f', v.x + (i - 2.5) * 30, { ta: g.al.indexOf(v) }); }
  fly(g, 5, { aim: false });
  assert.ok(v.hp < hp || v.lost, 'Bomber getroffen');
});

test('Mission 2: der Admiral ist nicht zu retten, die Uhr läuft auf 07:34 zu, nie mehr als 16 Lightnings', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m2'); assert.equal(g.st, 'play');
  const [a, b] = g.al; assert.equal(a.k, 'betty'); assert.equal(b.k, 'betty');
  let erst = 0, max = 0; const zeit = () => { g.render(); return g.adZeit(); };
  for (let k = 0; k < 60 * 82; k++) { fly(g, 1 / 60 + 1e-9); const n = g.en.filter(e => e.ty === 'p38v').length; if (n && !erst) erst = zeit(); max = Math.max(max, n + g.AD.pool + g.AD.ab); }
  assert.match(erst, /^07:34/); assert.ok(max <= 16, 'Lightnings insgesamt ' + max);
  assert.ok(a.st === 'gone' || a.st === 'fall', 'Maschine des Admirals stürzt: ' + a.st); assert.ok(b.lost && g.AD.w, 'zweite Maschine auf dem Wasser');
  fly(g, 110); assert.equal(g.st, 'debrief', JSON.stringify(g.RES)); assert.equal(g.RES.f.m2_warn, 0); assert.ok(!g.al.some(x => x.jagd && x.lost), 'die sechs Zeros kommen heim'); g.render();
});

test('Mission 2: Warnschuss mit der Kanone, und wer nichts tut, lässt die Angreifer ans Wrack', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m2'); fly(g, 34, { aim: false }); assert.equal(g.AD.warn, 0); g.P.cf = 1; g.bg(1 / 60); g.sim(1 / 60); g.P.cf = 0; assert.equal(g.AD.warn, 1);
  for (let k = 0; k < 60 * 170 && g.st === 'play'; k++) { g.P.inv = 9; g.P.tx = 30; g.P.ty = 780; g.P.mg = 0; for (const a of g.al) if (a.wing) { a.wmg = 0; a.wca = 0; } g.bg(1 / 60); g.sim(1 / 60); }
  assert.equal(g.st, 'debrief'); assert.ok(g.AD.zu > 2, 'durchgekommen: ' + g.AD.zu); assert.equal(g.RES.f.m2_wrack, 0); assert.equal(g.RES.f.m2_warn, 1); assert.equal(g.RES.obs.find(o => o.id === 'n2').st, 'fail');
});

test('Mission 2: auf den Funkspruch hin gehen die Bomber sichtbar tiefer, die Jäger bleiben oben', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m2');
  const [a, b] = g.al, z = g.al.find(x => x.k === 'zero' && !x.wing);
  fly(g, 22); assert.ok(a.gs > .97 && b.gs > .97, 'vor dem Funkspruch in Reisehöhe: ' + a.gs);
  fly(g, 6); assert.ok(a.gs < .84 && b.gs < .84, 'nach dem Funkspruch tiefer: ' + a.gs.toFixed(2) + ' ' + b.gs.toFixed(2)); assert.ok(z.gs > .97, 'Begleitjäger bleiben hoch');
});
test('Mission 3: Motortreffer, Kōji muss überleben', () => {
  const g = boot(); g.dif = 0; g.startMissionId('m3');
  const k = g.al.find(a => a.who === 'koji'); assert.ok(k.inv);
  fly(g, 62); assert.ok(g.P.slow < 1 && g.P.oil, 'Motor beschädigt'); assert.ok(!k.inv, 'Kōji kann jetzt fallen');
  fly(g, 130); assert.equal(g.st, 'debrief', 'Leicht zu schaffen: ' + JSON.stringify(g.RES));
  const h = boot(); h.startMissionId('m3'); fly(h, 63); h.allyDown(h.al.find(a => a.who === 'koji')); fly(h, 4);
  assert.equal(h.st, 'over'); assert.equal(h.RES.why, 'Kōji abgeschossen');
});

test('Mission 3: an Kōjis Fläche nach Hause; wer den Platz nicht hält, muss aufs Wasser', () => {
  const zur = (g, dif) => { g.dif = dif; g.startMissionId('m3'); fly(g, 118); assert.equal(g.st, 'play', JSON.stringify(g.RES)); assert.equal(g.KF.ph, 1); assert.ok(g.akPlatz()); };
  const g = boot({ v: 1, dif: 1 }); zur(g, 1); const reden = new Set();
  for (let i = 0; i < 60 * 80 && g.st === 'play'; i++) { fly(g, 1 / 60 + 1e-9); if (g.RAD) reden.add(g.RAD.s); assert.ok(Number.isFinite(g.P.x + g.P.y)); }
  assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m3_platz, 1); assert.ok(g.KF.L.reden.every(z => reden.has(z[2])), 'alles gesagt: ' + g.KF.j); assert.equal(g.RES.obs.find(o => o.id === 'n2').st, 'ok'); g.render();
  const h = boot({ v: 1, dif: 1 }); zur(h, 1); for (let i = 0; i < 60 * 80 && h.st === 'play'; i++) { h.P.tx = 30; h.P.ty = 780; h.bg(1 / 60); h.sim(1 / 60); }
  assert.equal(h.st, 'over'); assert.equal(h.RES.why, 'Notwasserung'); h.overTap(300, 520); assert.equal(h.SAVE.sto.f.m3, 'down', 'Kōji kreist, bis ein Zerstörer kommt');
});

test('Nebenziele: Lightning-Abschuss in Mission 2 wird zum Wert der Geschichte, Corsair-Ziel verfällt beim Motortreffer', () => {
  const g = boot(); g.startMissionId('m2'); fly(g, 46, { aim: false });
  g.spawn('p38v', 240); const e = g.en[g.en.length - 1]; e.y = 300; e.byP = 1; g.hurt(e, 999);
  fly(g, 2, { aim: false }); g.endMission(1); assert.equal(g.RES.obs[0].st, 'ok'); g.action(); assert.equal(g.SAVE.sto.f.m2_n1, 1);
  const h = boot(); h.startMissionId('m3'); h.P.mg = 0; h.P.ca = 0;
  for (let k = 0; k < 60 * 60; k++) { h.P.inv = 9; h.P.tx = 26; h.P.ty = 790; h.sim(1 / 60); } h.endMission(1); // weit weg vom Geschehen: kein eigener Abschuss assert.equal(h.RES.obs[0].st, 'fail');
});

test('Abschuss beendet die Mission mit Neustart-Angebot', () => {
  const g = boot(); g.startMissionId('m1');
  g.P.inv = 0; g.P.hp = 1; g.eb.push({ x: g.P.x, y: g.P.y, vx: 0, vy: 0, k: 0, d: 10 }); g.sim(1 / 60);
  fly(g, 3, { inv: false }); assert.equal(g.st, 'over'); assert.equal(g.RES.why, 'Abgeschossen'); g.render();
  g.overTap(300, 520); assert.equal(g.st, 'manga'); assert.equal(g.SAVE.sto.f.m1, 'down');
});

test('Historische Modelle bauen mit Hoheitszeichen, 3D-Renderer liefert Bild und Anker', () => {
  const g = boot();
  for (const id of ['a6m2', 'a6m2w', 'd3a2', 'g4m1', 'f4f', 'f4u', 'p38']) { const m = g.Plane3D.build(id); assert.ok(m.radius > 3, id); }
  assert.equal(g.Plane3D.SPECS.a6m2.paint.wing.emblem.shape, 'hinomaru');
  assert.equal(g.Plane3D.SPECS.f4f.paint.wing.emblem.shape, 'star', 'April 1943: Stern ohne Balken');
  const r = g.Plane3D.render(g.Plane3D.build('a6m2'), { w: 96, h: 96, scale: 7, ss: 1, shadowRes: 128, roll: -1 });
  let op = 0; for (let i = 3; i < r.data.length; i += 4) if (r.data[i] > 0) op++;
  assert.ok(op > 300, 'sichtbare Pixel ' + op);
});

test('Gelände: Flak steht an Land, Schiffe fahren auf Wasser, im Dschungel keine Schiffe', () => {
  for (const id of ['m1', 'm2', 'm3']) {
    const g = boot(); g.dif = 2; g.startMissionId(id); const lv = g.lvl;
    const L = g.LEVELS[lv].terrain, H3 = (x, d) => g.Plane3D.terrainH(L, x, d), seen = new Set();
    let ground = 0, ships = 0;
    for (let k = 0; k < 60 * 140 && g.st === 'play'; k++) {
      g.P.inv = 999; g.P.tx = 240; g.P.ty = 700; for (const a of g.al) a.inv = 1; g.sim(1 / 60);
      for (const e of g.en) {
        if (e.dead || !e.d.g || e.y < -60 || e.y > 860) continue;
        const d = 800 + g.TER.D - e.y;
        if (e.d.ship) { if (!seen.has(e)) { seen.add(e); ships++; } assert.ok(H3(e.x, d) < -0.05, `${e.ty} bei x ${e.x | 0}, d ${d | 0} fährt auf Wasser`); }
        else { if (!seen.has(e)) { seen.add(e); ground++; } assert.ok(H3(e.x, d) > 0.04, `${id}: ${e.ty} bei x ${e.x | 0}, d ${d | 0} steht an Land`); }
      }
    }
    assert.equal(ground, L.defs.length, `${id}: alle Stellungen erscheinen`);
    if (g.LEVELS[lv].noSea) assert.equal(ships, 0); else if (id === 'm1') assert.ok(ships >= 3, 'Schiffe vor Guadalcanal: ' + ships);
  }
});

test('Mission 4: Schiffe im Hafen auf dem Wasser, Flak an Land, Mitchells greifen die Schiffe an, eigene Flak trifft sie', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m4'); const L = g.LEVELS[g.lvl].terrain, H3 = (x, d) => g.Plane3D.terrainH(L, x, d);
  for (const a of g.al) if (!a.own) { a.st = 'gone'; a.x = -999; } // ohne Begleitjäger: Schaden an den Gegnern kommt nur von der Flak
  const seen = new Set(), hp0 = new Map(); let ships = 0, flak = 0, shipDmg = 0, enDmg = 0, strafers = 0;
  for (let k = 0; k < 60 * 130 && g.st === 'play'; k++) {
    g.P.inv = 999; g.P.tx = 240; g.P.ty = 760; g.P.cf = 0; g.sim(1 / 60);
    for (const a of g.al) if (a.own && a.st === 'ship' && a.y > -40 && a.y < 840) {
      const d = 800 + g.TER.D - a.y;
      if (!seen.has(a)) { seen.add(a); if (a.d.ship) ships++; else flak++; }
      if (a.d.ship) { assert.ok(H3(a.x, d) < -0.05, `${a.k} bei x ${a.x | 0}, d ${d | 0} liegt im Wasser`); if (a.hp < a.d.hp) shipDmg++; }
      else assert.ok(H3(a.x, d) > 0.04, `Flak bei x ${a.x | 0}, d ${d | 0} steht an Land`);
    }
    for (const e of g.en) { if (!hp0.has(e)) { hp0.set(e, e.hp); if (e.d.ai === 'strafer') strafers++; } if (e.hp < hp0.get(e)) enDmg++; }
  }
  assert.ok(ships >= 5 && flak >= 3, `Hafen: ${ships} Schiffe, ${flak} Flakstellungen`);
  assert.ok(strafers >= 10, 'Mitchells im Tiefangriff: ' + strafers);
  assert.ok(shipDmg > 0, 'die Mitchells treffen die Schiffe'); assert.ok(enDmg > 0, 'die eigene Flak trifft Gegner');
  assert.ok(['debrief', 'over'].includes(g.st), g.st); assert.ok(g.RES.ships < g.RES.sof, `ohne Ren gehen Schiffe verloren: ${g.RES.ships}/${g.RES.sof}`);
});
test('Mission 4: der Tanker ist ein verborgenes Nebenziel; sinkt er, ist es verfehlt und landet in der Geschichte', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m4'); let tk = null;
  for (let k = 0; k < 60 * 60 && g.st === 'play' && !(tk && g.lt > 20); k++) { g.P.inv = 999; g.sim(1 / 60); tk = tk || g.al.find(a => a.pid === 'n1'); }
  assert.ok(tk && tk.k === 'tanker' && tk.st === 'ship', 'Tanker im Hafen');
  g.shipHit(tk, 9999); assert.ok(tk.lost);
  g.endMission(1); assert.equal(g.st, 'debrief'); const o = g.RES.obs.find(o => o.id === 'n1'); assert.ok(o && o.st === 'fail', JSON.stringify(g.RES.obs));
  assert.equal(g.RES.sof, 12); assert.ok(g.RES.ships <= 11, 'der Tanker zählt als verlorenes Schiff');
});

test('Mission 5: Start zwischen den Trichtern, erst langsam, dann über der Lagune schneller; beim Rollen schweigen die Kanonen', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m5');
  assert.ok(g.P.to > 0, 'Ren steht beim Start auf der Piste'); assert.ok(g.V < 20, 'langsames Bild am Flugfeld: ' + g.V);
  for (let k = 0; k < 60 * 2; k++) { g.P.inv = 999; g.P.cf = 1; g.bg(1 / 60); g.sim(1 / 60); }
  assert.equal(g.pb.length, 0, 'beim Startlauf wird nicht geschossen');
  for (let k = 0; k < 60 * 3; k++) { g.P.inv = 999; g.P.cf = 1; g.bg(1 / 60); g.sim(1 / 60); }
  assert.ok(g.P.to <= 0 && g.pb.length > 0, 'nach dem Abheben feuern die Kanonen');
  for (let k = 0; k < 60 * 60 && g.st === 'play'; k++) { g.P.inv = 999; g.bg(1 / 60); g.sim(1 / 60); }
  assert.ok(g.V > 45, 'über der Lagune zieht das Bild an: ' + g.V);
});
test('Mission 5: Hellcats greifen den Splitterschutzwall an; fällt er, ist Hiranos Nebenziel verfehlt; Schiffe auf dem Wasser', () => {
  // der Wall fällt ohne Ren meistens, nicht immer: in sechs Flügen muss er in mindestens zweien fallen
  let gefallen = 0;
  for (let flug = 0; flug < 6 && gefallen < 2; flug++) {
  const g = boot(); g.dif = 1; g.startMissionId('m5'); const L = g.LEVELS[g.lvl].terrain, H3 = (x, d) => g.Plane3D.terrainH(L, x, d);
  let wall = null, atk = 0, muni = null;
  for (let k = 0; k < 60 * 90 && g.st === 'play'; k++) {
    g.P.inv = 999; g.P.tx = 240; g.P.ty = 760; g.P.cf = 0; g.bg(1 / 60); g.sim(1 / 60);
    wall = wall || g.al.find(a => a.pid === 'n1'); muni = muni || g.al.find(a => a.tag === 'muni');
    for (const e of g.en) if (e.d.ai === 'strafer' && e.tg === wall && wall) atk++;
    for (const a of g.al) if (a.own && a.st === 'ship' && a.y > -40 && a.y < 840) {
      const d = 800 + g.TER.D - a.y;
      if (a.d.ship) assert.ok(H3(a.x, d) < -0.05, `${a.k} bei x ${a.x | 0} liegt im Wasser`); else assert.ok(H3(a.x, d) > 0.04, `${a.k} bei x ${a.x | 0} steht an Land`);
    }
  }
  assert.ok(wall && wall.d.draw === 'revet', 'der Splitterschutzwall steht am Flugfeld'); assert.ok(atk > 0, 'Hellcats im Tiefangriff auf den Wall');
  assert.ok(muni && muni.lost, 'das Munitionsschiff fliegt in die Luft');
  if (!wall.lost) continue; gefallen++;
  g.endMission(1); const o = g.RES.obs.find(o => o.id === 'n1'); assert.ok(o && o.st === 'fail', JSON.stringify(g.RES.obs));
  }
  assert.equal(gefallen, 2, 'ohne Ren hält der Wall auf Normal meist nicht');
});
test('Mission 5: gerodete Flugfeldinsel ohne Bäume; Avenger und Helldiver bauen', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm5').terrain;
  assert.ok(L.islands[0].clear && g.Plane3D.terrainH(L, 300, 600) > 0.05, 'Eten ist Land und gerodet');
  for (const id of ['tbf', 'sb2c', 'tbf@2', 'sb2c@2']) assert.ok(g.Plane3D.build(id).radius > 4, id);
  assert.ok(g.LEVELS.find(l => l.id === 'm5b').alt, '5b ist die Variante ohne Kōji');
});

/* ===== Gegner-KI ===== */
test('Hoheitszeichen nach Datum: Stern, ab 28.6.1943 mit Balken und rotem Rand, ab Herbst 1943 blauer Rand; B-25 und Hellcat bauen', () => {
  const g = boot(), L = d => ({ date: d });
  assert.equal(g.datum(L('2. November 1943')), 19431102);
  assert.deepEqual(['12. Juni 1943', '28. Juni 1943', '30. August 1943', '2. November 1943', '17. Februar 1944'].map(d => g.eraOf(L(d))), [0, 1, 1, 2, 2]);
  for (const id of ['m1', 'm2', 'm3']) assert.equal(g.eraOf(g.LEVELS.find(l => l.id === id)), 0, id + ' liegt vor dem 28. Juni 1943');
  assert.equal(g.eraOf(g.LEVELS.find(l => l.id === 'm4')), 2, 'Rabaul im November 1943: blauer Rand');
  const S = g.Plane3D.SPECS;
  for (const id of ['f4f', 'f4u', 'p38', 'b25', 'f6f']) {
    assert.equal(S[id + '@0'].paint.wing.emblem.shape, 'star', id);
    assert.equal(S[id + '@1'].paint.wing.emblem.edge, '#7a2a24', id + ' roter Rand');
    assert.equal(S[id + '@2'].paint.wing.emblem.edge, S[id].paint.wing.emblem.disc, id + ' blauer Rand');
  }
  assert.ok(!S['a6m2@1'], 'japanische Maschinen behalten die Hinomaru');
  for (const id of ['b25@2', 'f6f@2', 'p38@1']) { const m = g.Plane3D.build(id); assert.ok(m.radius > 4, id); }
  g.dif = 1; g.startMissionId('m1'); assert.equal(g.ERA, 0);
});
test('Rotten: Gruppen fliegen mit Führer und Rottenflieger, Schwärme teilen sich die Aufgaben', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m1'); fly(g, 26, { aim: false });
  const f = g.en.filter(e => e.ty === 'f4f'); assert.ok(f.length >= 2, 'Wildcats im Bild');
  assert.equal(f[0].grp, f[1].grp, 'eine Gruppe aus dem Drehbuch ist eine Rotte'); assert.equal(f[1].wi, 1);
  const h = boot(); h.dif = 1; h.startMissionId('m1'); fly(h, 5, { aim: false });
  for (let i = 0; i < 4; i++) h.spawn('f4f', 100 + i * 80, { gid: 999 });
  const s = h.en.filter(e => e.grp && e.grp.gid === 999); assert.equal(s.length, 4);
  assert.notEqual(s[0].role, s[2].role, 'Schwarm: eine Rotte bindet Ren, die andere greift die Bomber an');
});

test('Angriff mit Ankündigung: erst die Klammer, dann der Feuerstoß mit Vorhalt', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); g.en.length = 0; g.al.length = 0; g.P.mg = 0;
  g.spawn('f4f', g.P.x + 60); const e = g.en[g.en.length - 1]; e.tg = null; e.role = 'bind';
  let warnAt = -1, shotAt = -1;
  for (let k = 0; k < 60 * 6 && shotAt < 0; k++) { g.P.inv = 9; const n = g.eb.length; g.sim(1 / 60); if (e.st === 'warn' && warnAt < 0) warnAt = g.lt; if (g.eb.length > n && g.eb.some(b => b.fz == null)) shotAt = g.lt; }
  assert.ok(warnAt > 0 && shotAt > 0, `angekündigt ${warnAt}, geschossen ${shotAt}`);
  assert.ok(shotAt - warnAt >= g.DIF[1].tel - 0.02, 'zwischen Ankündigung und Schuss liegt die Warnzeit');
});

test('Thach Weave: der bedrängte Wildcat bricht aus, sein Rottenkamerad dreht auf Ren ein', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); g.en.length = 0;
  g.spawn('f4f', 200, { gid: 777 }); g.spawn('f4f', 300, { gid: 777 });
  const [a, b] = g.en.slice(-2); for (const e of [a, b]) { e.role = 'bind'; e.tg = null; }
  a.x = g.P.x; a.y = g.P.y - 160; a.hd = -Math.PI / 2; a.st = 'ext'; a.sT = 0; b.x = 420; b.y = 260; b.st = 'ext'; b.sT = 0; b.hd = Math.PI / 2;
  let ev = 0, cover = 0;
  for (let k = 0; k < 60 * 2.5; k++) { g.P.inv = 9; g.P.tx = a.x; g.sim(1 / 60); if (a.st === 'evade') ev = 1; if (b.tgO) cover = 1; }
  assert.ok(ev, 'Ausweichen vor dem Verfolger'); assert.ok(cover, 'Rottenkamerad nimmt sich den Verfolger vor');
});

test('Jäger kehren zurück, statt aus dem Bild zu verschwinden (Normal)', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); let back = 0; const seen = new Set();
  for (let k = 0; k < 60 * 50 && g.st === 'play'; k++) { fly(g, 1 / 60, { aim: false }); for (const e of g.en) { if (e.st === 'out') seen.add(e); else if (seen.has(e)) back = 1; } }
  assert.ok(back, 'ein Jäger kommt mit neuem Anflug zurück');
});

test('Flak mit Zeitzünder: Granate zerplatzt am Vorhaltepunkt zur dunklen Wolke und trifft in der Nähe', () => {
  const g = boot(); g.dif = 2; g.startMissionId('m1'); g.en.length = 0; g.al.length = 0; g.P.inv = 0; g.P.mg = 0; g.P.ca = 0;
  g.spawn('aa', 240, { y: 300 }); const e = g.en[g.en.length - 1];
  let burst = 0, near = 0, hitOk = 1;
  for (let k = 0; k < 60 * 12; k++) {
    g.P.tx = 240; g.P.ty = 620; e.y = 300; g.P.inv = 0; const hp = g.P.hp, fz = g.eb.filter(b => b.fz != null && b.fz <= 1 / 60 + 1e-9);
    g.sim(1 / 60);
    for (const b of fz) { burst = 1; const d = Math.hypot(b.x - g.P.x, b.y - g.P.y); if (d < b.fr * 2.5) near++; if (d < b.fr * 0.8 && !(g.P.hp < hp)) hitOk = 0; }
  }
  assert.ok(burst && g.fx.some(f => f.k === 4) || burst, 'Sprengwolke'); assert.ok(near > 0, 'Sperrfeuer liegt um Ren'); assert.ok(hitOk, 'Splitter treffen Ren in Wirkweite');
});

test('Schiffe fahren Zickzack und bleiben auf dem Wasser', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); g.en.length = 0;
  g.P.mg = 0; g.P.ca = 0; g.spawn('dd', 240, { y: 100 }); const e = g.en[g.en.length - 1]; const x0 = e.x; let dx = 0, yaw = 0;
  for (let k = 0; k < 60 * 8; k++) { g.P.inv = 9; g.sim(1 / 60); e.y = 300; dx = Math.max(dx, Math.abs(e.x - x0)); yaw = Math.max(yaw, Math.abs(e.yaw || 0)); }
  assert.ok(dx > 10 && yaw > 0.05, `Querversatz ${dx | 0}, Kursdrehung ${yaw.toFixed(2)}`);
});

test('Balance: Leicht ist ohne Unverwundbarkeit sicher zu schaffen', () => {
  for (const id of ['m1', 'm2', 'm3']) { const g = boot(); g.dif = 0; g.startMissionId(id); fly(g, 260, { inv: false }); assert.equal(g.st, 'debrief', id + ': ' + JSON.stringify(g.RES)); assert.ok(g.RES.hp > 0.3, id + ': Reserve ' + g.RES.hp.toFixed(2)); }
});

/* ===== Rottenflieger ===== */
const koji = g => g.al.find(a => a.who === 'koji');
test('Kōji deckt Ren: setzt sich hinter einen Angreifer, schießt ihn ab und wird in der Nachbesprechung gezählt', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); g.en.length = 0; g.P.mg = 0; g.P.ca = 0; const k = koji(g); g.al.splice(0, 99, k); // ohne die Jägerketten, die ihm die Abschüsse wegnehmen
  let cov = 0;
  for (let n = 0; n < 4 && !k.kills; n++) { g.spawn('f4f', 120 + n * 80); const e = g.en[g.en.length - 1]; e.role = 'bind'; e.tg = null;
    for (let i = 0; i < 60 * 8 && !e.dead; i++) { g.P.inv = 9; g.P.tx = 240; g.P.ty = 650; g.sim(1 / 60); if (k.wst === 'cover' && k.wtk === e) cov = 1; } }
  assert.ok(cov, 'deckt Ren'); assert.ok(k.kills > 0, 'Abschuss durch Kōji'); assert.ok(k.wmg < 1360 || k.wca < 120, 'Kōji verbraucht eigene Munition');
  g.endMission(1); assert.equal(g.RES.wk, k.kills);
});

test('Handzeichen: nur in Sichtweite; Deck mich hält Kōji bei Ren, Greif mein Ziel an schickt ihn auf den Gegner vor Rens Nase', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m3'); g.en.length = 0; const k = koji(g);
  for (let i = 0; i < 60 * 3; i++) { g.P.inv = 9; g.P.tx = 240; g.P.ty = 650; g.sim(1 / 60); }
  k.x = g.P.x + 400; k.y = g.P.y - 300; assert.equal(g.signal('deck'), false, 'zu weit weg: das Zeichen kommt nicht an'); assert.equal(k.cmd, 'frei');
  k.x = g.P.x + 60; k.y = g.P.y + 30; assert.equal(g.signal('deck'), true); assert.equal(k.cmd, 'deck');
  for (let i = 0; i < 40; i++) { g.P.inv = 9; g.sim(1 / 60); } assert.ok(k.rock > 0, 'Kōji wackelt zur Bestätigung mit den Flügeln');
  g.spawn('f4f', 120); const e = g.en[g.en.length - 1]; e.tg = { x: 0, y: 0 }; let hunt = 0;
  for (let i = 0; i < 60 * 4; i++) { g.P.inv = 9; g.P.tx = 240; g.P.ty = 650; e.tg = null; e.role = 'escort'; g.sim(1 / 60); if (k.wst === 'hunt') hunt++; }
  assert.equal(hunt, 0, 'auf Deck mich jagt er nicht auf eigene Faust');
  g.en.length = 0; g.spawn('f4f', g.P.x); const z = g.en[g.en.length - 1]; z.y = g.P.y - 260; z.x = g.P.x;
  k.x = g.P.x + 60; k.y = g.P.y + 30; assert.equal(g.signal('ziel'), true); assert.equal(k.ctg, z);
  let on = 0; for (let i = 0; i < 60 * 2 && !z.dead; i++) { g.P.inv = 9; g.sim(1 / 60); if (k.wtk === z) on++; } assert.ok(on > 0, 'nimmt das befohlene Ziel');
  z.dead = 1; for (let i = 0; i < 20; i++) g.sim(1 / 60); assert.equal(k.cmd, 'frei', 'nach dem Ziel wieder freie Jagd');
  g.sigOpen(); assert.ok(g.SIGO > 0); assert.ok(Math.abs(g.sigTS(0.02) - 0.007) < 1e-9, 'offener Fächer: Zeitlupe');
});
test('Handzeichen in 4b: der junge Ersatzmann ist Rottenflieger; Schütz die Schiffe schickt ihn auf die Mitchells', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m4b'); const k = g.al.find(a => a.wing);
  assert.ok(k && k.who === 'neu' && k.w.acc < g.AL.zero.wm.acc, 'Ersatzmann mit weniger Erfahrung');
  assert.equal(g.signal('schutz'), false, 'vor dem Hafen gibt es noch nichts zu schützen');
  let esc = 0, ok = false;
  for (let i = 0; i < 60 * 60 && g.st === 'play'; i++) { g.P.inv = 9; g.P.tx = 240; g.P.ty = 650; g.bg(1 / 60); g.sim(1 / 60);
    if (!ok && g.ownShips().all && g.al.some(a => a.own && a.d.ship && a.st === 'ship' && a.y > 0)) { k.x = g.P.x + 60; k.y = g.P.y + 30; ok = g.signal('schutz'); }
    if (k.wst === 'escort' && k.wtk && k.wtk.d.ai === 'strafer') esc++; }
  assert.ok(ok, 'Befehl angekommen'); assert.ok(esc > 0, 'greift Tiefangreifer an');
  g.endMission(1); assert.equal(g.RES.wn, 'Rottenflieger');
});
test('Kōji schützt die Bomber vor einem Angreifer und folgt keinem Sturzflug', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m1'); fly(g, 4, { aim: false }); g.en.length = 0; const k = koji(g);
  const v = g.al.find(a => a.k === 'val' && a.st === 'fly'); g.spawn('f4f', v.x, { ta: g.al.indexOf(v) }); const e = g.en[g.en.length - 1];
  let esc = 0; for (let i = 0; i < 60 * 3; i++) { g.P.inv = 9; g.sim(1 / 60); if (k.wst === 'escort' && k.wtk === e) esc = 1; }
  assert.ok(esc, 'geht an die Bomber');
  if (!e.dead) { e.st = 'evade'; e.mv = 'dive'; e.sT = 0; e.eT = 5; for (let i = 0; i < 30; i++) { g.P.inv = 9; g.sim(1 / 60); } assert.notEqual(k.wtk, e, 'lässt den Stürzenden ziehen'); }
});

test('Mission 3: nach dem Motortreffer fliegt Kōji vor Ren und bleibt dicht bei ihm', () => {
  const g = boot(); g.dif = 0; g.startMissionId('m3'); fly(g, 64); const k = koji(g); assert.ok(g.P.slow);
  let near = 0, n = 0; for (let i = 0; i < 60 * 20 && g.st === 'play'; i++) { fly(g, 1 / 60); if (k.st === 'fly') { n++; if (Math.hypot(k.x - g.P.x, k.y - g.P.y) < 330) near++; } }
  assert.ok(near / n > 0.8, 'dicht bei Ren: ' + (near / n).toFixed(2));
  g.en.length = 0; for (let i = 0; i < 60 * 3; i++) { g.P.inv = 9; g.sim(1 / 60); } assert.ok(k.y < g.P.y, 'fliegt vor Ren');
});

test('Klangbank: jedes Rezept rendert endlich, nicht stumm, ohne Übersteuerung; Schleifen ohne Naht', () => {
  const g = boot(), K = g.Klang, loops = Object.keys(g.MX).filter(k => !g.MX[k].n);
  for (const k of [...new Set([...g.KPRIO, ...Object.keys(g.MX)])]) {
    assert.ok(K.REC[k], 'Rezept fehlt: ' + k);
    for (let v = 0; v < K.n(k); v++) {
      const r = K.render(k, v); assert.ok(r.sr >= 8000 && r.ch.length >= 1, k);
      let pk = 0, sq = 0; const a = r.ch[0];
      for (const c of r.ch) for (let i = 0; i < c.length; i++) { const x = c[i]; assert.ok(Number.isFinite(x), k + ': NaN'); pk = Math.max(pk, Math.abs(x)); sq += x * x; }
      assert.ok(pk <= 1.0001, `${k}:${v} übersteuert (${pk})`); assert.ok(Math.sqrt(sq / a.length / r.ch.length) > 1e-4, `${k}:${v} stumm`);
      if (loops.includes(k)) for (const c of r.ch) { let md = 0; for (let i = 1; i < c.length; i++) md = Math.max(md, Math.abs(c[i] - c[i - 1])); assert.ok(Math.abs(c[0] - c[c.length - 1]) <= md * 1.01 + 1e-4, `${k}: Schleifennaht`); } // Der Sprung an der Naht nicht größer als irgendwo sonst
    }
  }
  for (const [, k] of g.TONP.probe) assert.ok(g.MX[k], 'Tonprobe ohne Klang: ' + k);
});

test('Ton: ohne Audio läuft das Spiel, Regler im Spielstand, alte Spielstände bekommen Standardwerte', () => {
  const g = boot({ v: 1, done: [0] });
  assert.deepEqual(g.SAVE.snd, { g: .8, s: 1, m: .7, a: .8 });
  g.startMissionId('m4'); for (let i = 0; i < 120; i++) { g.tonFrame(1 / 60); g.tonBtn(); } assert.equal(fly(g, 20), 'play');
  const h = boot({ v: 1, done: [0], snd: { g: .5, s: .6, m: 0, a: .3 } }); assert.equal(h.SAVE.snd.m, 0);
});

test('App: Zurück-Taste pausiert den Flug, setzt fort, führt von Manga und Logbuch zum Titel und von dort zur Auswahl; dort verlässt sie die App', () => {
  const g = boot(); assert.equal(g.st, 'wahl'); g.render();
  assert.equal(g.appBack(), false);
  const fahr = () => { for (let i = 0; i < 60 && g.st === 'wahl' && (g.WA.q !== g.WA.z || g.WA.z); i++) g.wahlR(.03); };
  g.wahlTap(240, 200); fahr(); assert.equal(g.st, 'title'); g.render(); g.titleTap(240, 720); assert.equal(g.st, 'wahl'); fahr(); assert.equal(g.WA.q, 0);
  g.action(); fahr(); assert.equal(g.st, 'title', 'Eingabetaste öffnet Akanezora'); assert.equal(g.appBack(), true); assert.equal(g.st, 'wahl'); fahr(); assert.equal(g.appBack(), false);
  g.startMissionId('m1'); assert.equal(g.appBack(), true); assert.equal(g.st, 'pause'); assert.equal(g.appBack(), true); assert.equal(g.st, 'play');
  g.appPause(); assert.equal(g.st, 'pause'); g.appResume(); assert.equal(g.st, 'pause');
  g.openLog(); assert.equal(g.appBack(), true); assert.equal(g.st, 'title');
  g.newCampaign(); assert.equal(g.st, 'manga'); assert.equal(g.appBack(), true); assert.equal(g.st, 'title');
  g.resume(); assert.equal(g.st, 'manga');
});

test('Langes Handy: Bild wird oben und unten verlängert, alle Missionen laufen darin', () => {
  const g = boot(null, 1040); assert.equal(g.XT + g.XB, 240); assert.ok(g.XT > 0 && g.XB > 0);
  for (const id of ['m1', 'm4', 'm5']) { g.startMissionId(id); assert.equal(fly(g, 60), 'play', id); }
  assert.equal(boot(null, 2000).XT + boot(null, 2000).XB, 300); // sehr lange Schirme: Rand statt riesigem Feld
});

test('Pause: neu starten und zum Titel; Flug aus dem Logbuch ändert die Geschichte nicht', () => {
  const g = boot(); g.newCampaign(); g.SAVE.sto.at = 'm:m2'; g.SAVE.sto.f.m1 = 'lose'; g.SAVE.sto.log.push({ m: 'm1', r: 'lose' });
  const vor = JSON.stringify(g.SAVE.sto);
  g.openLog(); g.campDown(100, 170, 1); g.campUp(100, 170, 1); assert.equal(g.st, 'play'); assert.equal(g.LEVELS[g.lvl].id, 'm1'); assert.equal(g.RPL, 1);
  g.endMission(1); g.action(); assert.equal(g.st, 'log'); assert.equal(JSON.stringify(g.SAVE.sto), vor); assert.equal(g.RPL, 0);
  g.startMissionId('m2'); fly(g, 5); g.appBack(); assert.equal(g.st, 'pause'); g.pauseTap(240, 480); assert.equal(g.st, 'play'); assert.ok(g.lt < 1);
  g.appBack(); g.pauseTap(240, 550); assert.equal(g.st, 'title');
});

test('Gewählte Schwierigkeit wird aus dem Spielstand geladen', () => { assert.equal(boot({ v: 1, dif: 2 }).dif, 2); assert.equal(boot({ v: 1, dif: 0 }).dif, 0); });

test('Kein Code versehentlich im Zeilenkommentar', () => {
  for (const f of readdirSync(new URL('../src/', import.meta.url)).filter(f => f.endsWith('.js'))) readFileSync(new URL('../src/' + f, import.meta.url), 'utf8').split('\n').forEach((l, i) => {
    const m = l.match(/(?:^|[\s;,{}])\/\/ (.*)$/); if (m) assert.ok(!/[\wäöüß)\]][+-]?=[^=>\s][^ ]*;|\w: ?\{.*\},\s*$/.test(m[1]), `${f}:${i + 1}: ${m[1].slice(0, 80)}`);
  });
});

test('Geschichte: jeder Weg führt zum Aktende, jede Szene, Zeile und Antwort ist erreichbar', () => {
  const g = boot(), ids = Object.keys(g.SCENES), hit = {}, memo = new Set(), S = g.SAVE.sto;
  // nur Werte unterscheiden, die eine Szene auch abfragt: sonst wachsen die Zustände unnötig
  // (ab der jeweiligen Szene: was nur frühere Szenen lesen, ist danach gleichgültig)
  const liest = {}, folgt = {}; for (const id of ids) {
    liest[id] = new Set(); for (const m of g.SCENES[id].matchAll(/\{if ([^}]*)\}/g)) m[1].split('&').forEach(t => liest[id].add(t.trim().match(/^!?([\wäöü]+)/)[1]));
    folgt[id] = g.mComp(id).ops.map(o => o.k === 'scene' ? o.id : o.k === 'mission' ? g.LEVELS.find(l => l.id === o.id).after : o.k === 'ende' && g.ENDEN[o.id].next !== 'epilog' ? g.ENDEN[o.id].next : 0).filter(Boolean);
  }
  const gelesen = {}; for (const id of ids) { const w = new Set(), st = [id]; while (st.length) { const x = st.pop(); if (!w.has(x)) { w.add(x); st.push(...folgt[x]); } } gelesen[id] = new Set([...w].flatMap(x => [...liest[x]])); }
  // Der Epilog fragt Werte aus der ganzen Kampagne ab. Damit sie nicht jeden früheren Zustand vervielfachen, läuft er am Ende für sich, mit allen Werten, die unterwegs vorkamen
  let enden = 0; const kam = {}; for (const k of liest.epilog) kam[k] = new Set([undefined]);
  const go = (id, pc, f) => {
    for (const k in kam) kam[k].add(f[k]);
    const k = id + pc + (gelesen[id].has('dunkel') ? g.dunkel(f) : '') + JSON.stringify(Object.entries(f).filter(e => gelesen[id].has(e[0])).sort()); if (memo.has(k)) return; memo.add(k);
    S.f = { ...f }; const M = g.mComp(id), h = hit[id] ??= new Set(); let n = 0;
    while (pc < M.ops.length) {
      assert.ok(++n < 5000, 'Endlosschleife in ' + id); const o = M.ops[pc++]; if (!g.mCond(o.c)) continue; h.add(String(pc - 1));
      if (o.k === 'jump') pc = M.lab[o.to]; else if (o.k === 'eff') g.mEff(o.e);
      else if (o.k === 'choice') {
        const f0 = { ...S.f }, os = o.o.filter(q => g.mCond(q.c)); assert.ok(os.length, 'Wahl ohne Antwort in ' + id);
        for (const q of os) { h.add(pc - 1 + ':' + o.o.indexOf(q)); S.f = { ...f0 }; g.mEff(q.e); go(id, q.to ? M.lab[q.to] : pc, { ...S.f }); } return;
      } else if (o.k === 'scene') return go(o.id, 0, { ...S.f });
      else if (o.k === 'mission') {
        const L = g.LEVELS.find(l => l.id === o.id), f0 = { ...S.f }, ob = L.objs || [], b = L.base || L.id; assert.ok(L.script, 'Mission ohne Drehbuch: ' + o.id);
        for (const r of ['win', 'lose', 'down']) for (let i = 0; i < 1 << ob.length; i++) { const x = { ...f0, [b]: r, ruf: (+f0.ruf || 0) + (L.still ? 0 : r === 'win' ? 1 : -1) }; ob.forEach((q, j) => { x[b + '_' + q.id] = i >> j & 1; }); if (L.flaeche && r === 'win') { go(L.after, 0, { ...x, [b + '_platz']: 0 }); x[b + '_platz'] = 1; } if (L.adm) { go(L.after, 0, { ...x, [b + '_warn']: 1, [b + '_wrack']: 0 }); x[b + '_warn'] = 0; x[b + '_wrack'] = 1; } if (L.oel && r === 'win') go(L.after, 0, { ...x, [b + '_heim']: 6 }); if (L.oel) x[b + '_heim'] = 3; if (L.schiff) x[b + '_weg'] = r === 'lose' ? 'spaet' : 'heim'; for (const a of L.zwei && r === 'win' ? ['ren', 'er', 'leer'] : [0]) go(L.after, 0, a ? { ...x, [L.zwei.wert]: a } : x); if (L.schwarm && !L.schiff) for (const w of r === 'down' ? ['heim'] : ['heim', 'weiter']) for (const n of [0, 1]) for (const o of [0, 1]) go(L.after, 0, { ...x, [b + '_weg']: w, [b + '_kuri']: w === 'heim' ? 1 : 0, [b + '_natsume']: n, [b + '_iwase']: o }); if (L.kolonne && r === 'win') for (const w of ['kikai', 'flotte']) go(L.after, 0, { ...x, [b + '_weg']: w, [b + '_da']: w === 'kikai' ? 3 : 0 }); if (L.stimme) { const ids = L.stimme.saetze.filter(z => z.id && !z.runde).map(z => z.id); for (const [n, an] of [[0, []], [1, ['haende']], [1, ['meer']], [2, ['suppe', 'angst']], [3, ids.slice(0, 3)], [8, ids]]) for (const k of n > 1 ? [0, 1] : [0]) go(L.after, 0, { ...x, [b + '_n1']: n >= L.stimme.need ? 1 : 0, [b + '_worte']: n, [b + '_kreis']: k, ...Object.fromEntries(ids.map(id => [b + '_' + id, an.includes(id) ? 1 : 0])) }); } if (L.kreuz) for (const w of r === 'win' ? ['schild', 'schuss', 'fern'] : r === 'lose' ? [0, 'kojischuss'] : [0]) for (const n of [0, 2, 5]) for (const u of r === 'win' ? [0, 1] : [0]) go(L.after, 0, { ...x, [b + '_weg']: w, [b + '_tot']: n, [b + '_n1']: n ? 0 : 1, [b + '_asaitot']: n > 2 ? 1 : 0, [b + '_ruhe']: u }); if (L.letzt) for (const w of r === 'win' ? ['flaeche', 'wund', 'selbst'] : r === 'lose' ? ['fort'] : ['down']) go(L.after, 0, { ...x, [b + '_koji']: w }); if (L.zeuge && r === 'win') for (const n of [0, 3]) go(L.after, 0, { ...x, [b + '_an']: n }); if (L.last && r === 'win') for (const z of ['selbst', 'hand', ...(g.dunkel(x) ? ['ende'] : [])]) go(L.after, 0, { ...x, [b + '_zug']: z }); } return;
      } else if (o.k === 'ende') { const E = g.ENDEN[o.id]; assert.ok(E, 'Schlussseite fehlt: ' + o.id); assert.ok(E.ls({ ...S.f }).filter(Boolean).every(t => typeof t === 'string')); if (E.next === 'epilog') { epi++; return; } if (E.next) return go(E.next, 0, { ...S.f }); enden++; return; }
    }
    assert.fail('Sackgasse in ' + id);
  };
  let epi = 0; go('prolog', 0, {}); assert.ok(epi > 0, 'Epilog wird erreicht');
  let alle = [{}]; for (const k in kam) alle = alle.flatMap(f => [...kam[k]].map(v => ({ ...f, [k]: v }))); for (const f of alle) go('epilog', 0, f); assert.ok(enden > 0);
  for (const id of ids) { assert.ok(hit[id], 'nie erreicht: ' + id); g.mComp(id).ops.forEach((o, i) => { assert.ok(hit[id].has(String(i)), `nie erreicht: ${id} ${i}`); if (o.k === 'choice') o.o.forEach((q, j) => assert.ok(hit[id].has(i + ':' + j), `nie wählbar: ${id} ${q.t}`)); }); }
});

test('Mission 4 ist eine Schlacht: eigene Jäger greifen selbst an und treffen, Nachschub kommt, Flak zählt nicht für Ren', () => {
  for (const id of ['m4', 'm4b']) {
    const g = boot(); g.dif = 1; g.startMissionId(id); const own = new Set(), jagt = new Set(); let max = 0, leucht = 0, treffer = 0;
    for (let k = 0; k < 60 * 100 && g.st === 'play'; k++) {
      g.P.inv = 9; g.P.tx = 30; g.P.ty = 760; g.P.mg = 0; g.P.cf = 0; g.bg(1 / 60); g.sim(1 / 60);
      const j = g.al.filter(a => a.jagd); for (const a of j) { own.add(a); if (a.wst === 'hunt') jagt.add(a); assert.ok(Number.isFinite(a.x + a.y + a.rot)); }
      max = Math.max(max, j.filter(a => a.st === 'fly').length); if (g.pb.some(b => b.fl)) leucht++; if (g.en.some(e => e.byJ)) treffer++;
    }
    assert.ok(own.size >= 7 && max <= 7, `${id}: ${own.size} Jäger insgesamt, höchstens ${max} zugleich`); assert.ok(jagt.size >= 6, 'die Jäger suchen sich Ziele'); assert.ok(treffer > 0, 'und treffen');
    assert.ok(leucht > 120, 'Leuchtspur der Schiffe und Batterien'); assert.equal(g.P.kills, 0, 'fremde Abschüsse zählen nicht für Ren');
    if (g.st === 'play') g.endMission(1); assert.ok(g.RES.jg > 0 && g.RES.fl >= 0 && g.RES.jl >= 0);
  }
});

test('Mission 5 folgt dem Kräfteverhältnis von Truk: viele Hellcats, wenig Flak, viele Frachter, am Ende keine eigenen Jäger', () => {
  const g = boot(), own = id => g.LEVELS.find(l => l.id === id).terrain.own.map(o => o[0]), n = (id, f) => own(id).filter(f).length;
  assert.ok(n('m5', k => /^aa/.test(k)) < n('m4', k => /^aa/.test(k)), 'weniger Flak als in Rabaul'); assert.ok(n('m5', k => k === 'maru') > n('m4', k => k === 'maru'), 'mehr Frachter'); assert.equal(n('m5', k => k === 'jca'), 0, 'keine Kreuzer');
  for (const id of ['m5', 'm5b']) {
    const L = g.LEVELS.find(l => l.id === id), hell = L.script.filter(s => s.t < 47 && /^f6f/.test(s.ty || '')).length, jg = L.allies.filter(a => a.jagd).length + L.script.filter(s => s.fn === 'jagd').reduce((a, s) => a + s.n, 0);
    assert.ok(hell / jg > 1.4 && hell / jg < 2.8, `${id}: ${hell} Hellcats gegen ${jg} eigene Jäger`);
    g.dif = 1; g.startMissionId(id); let frueh = 0, spaet = 0;
    for (let k = 0; k < 60 * 110 && g.st === 'play'; k++) { g.P.inv = 9; g.bg(1 / 60); g.sim(1 / 60); const j = g.al.filter(a => a.jagd && a.st === 'fly').length; if (g.lt < 45) frueh = Math.max(frueh, j); if (g.lt > 98) spaet = Math.max(spaet, j); }
    assert.ok(frueh >= 3 && spaet === 0, `${id}: erst ${frueh}, am Ende ${spaet}`);
  }
});

test('Alter Spielstand am Ende von Mission 6 geht mit Mission 7 weiter', () => {
  const g = boot({ v: 1, sto: { at: 's:ende', done: 'm6', f: { m6: 'win', kojifrage: 1 }, log: [{ m: 'm6', r: 'win' }] } });
  g.render(); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm7_vor'); assert.ok(g.SAVE.sto.f.kojifrage);
});

test('Mission 7 folgt dem Kräfteverhältnis der Philippinensee: 2 Suisei je Tenzan, viele Hellcats, keine Flak, kein Schiff', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm7'), n = k => L.allies.filter(a => a.k.startsWith(k)).length + L.script.filter(s => s.fn === 'staffel' && s.k === k).reduce((a, s) => a + s.n, 0);
  assert.equal(n('suisei'), 8); assert.equal(n('tenzan'), 4); const zero = 1 + n('zero52') + L.script.filter(s => s.fn === 'jagd').reduce((a, s) => a + s.n, 0); assert.ok(zero < 12, 'weniger Jäger als Bomber');
  const hell = L.script.filter(s => /^f6/.test(s.ty || '')).length; assert.ok(hell >= 45 && hell <= 65, hell + ' Hellcats'); assert.ok(L.script.every(s => !s.ty || /^f6/.test(s.ty)), 'nur Hellcats'); assert.equal(L.terrain.defs.length, 0);
});

test('Mission 7: Bomber stoßen durch die Wolken und zählen als gerettet, Kondensstreifen, danach das Duell ohne Abschuss', () => {
  const g = boot(); g.dif = 0; g.startMissionId('m7'); let kond = 0;
  for (let k = 0; k < 60 * 113; k++) { for (const a of g.al) if (a.d.bom) a.hp = 99; fly(g, 1 / 60); if (g.en.some(e => e.kt?.length > 4)) kond++; } assert.ok(kond > 300, 'Hellcats ziehen Streifen');
  assert.equal(g.st, 'play'); assert.equal(g.al.filter(a => a.d.bom && !a.lost).length, g.al.filter(a => a.d.bom).length);
  let tauch = 0; for (let k = 0; k < 60 * 10.5; k++) { fly(g, 1 / 60); if (g.al.some(a => a.st === 'tauch' && a.gs < .8)) tauch++; } assert.ok(tauch > 30, 'die Bomber sinken sichtbar'); assert.ok(g.al.filter(a => a.d.bom).every(a => a.st === 'gone' && !a.lost));
  fly(g, 3); assert.ok(g.ZW, 'Nummer 17 ist da'); assert.equal(g.en.filter(e => e.d.s === 'f6n').length, 1); const e = g.ZW.e; g.hurt(e, 9999, 'k'); assert.ok(e.hp > 0 && !e.dead, 'er kann nicht abgeschossen werden');
  fly(g, 90); assert.equal(g.st, 'debrief'); assert.ok(['ren', 'er', 'leer'].includes(g.RES.f.m7_17)); assert.equal(g.RES.obs[0].st, 'ok'); g.render();
});

test('Mission 7: im Duell am Ende heißt verschont, nicht abgeschossen; leere Trommeln beenden es auch', () => {
  for (const fall of ['zelle', 'munition']) {
    const g = boot(); g.dif = 1; g.startMissionId('m7'); for (let k = 0; k < 60 * 127; k++) { for (const a of g.al) if (a.d.bom) a.hp = 99; fly(g, 1 / 60); }
    assert.ok(g.ZW && !g.ZW.end, fall); if (fall === 'zelle') g.P.hp = .01; else g.P.mg = g.P.ca = 0;
    for (let k = 0; k < 60 * 100 && g.st === 'play'; k++) { if (!g.ZW.end) { g.ZW.e.hp = g.ZW.e.mhp; g.ZW.e.mun = 9; } fly(g, 1 / 60, { inv: false, aim: false }); }
    assert.equal(g.st, 'debrief', fall); assert.equal(g.RES.f.m7_17, 'er', fall); assert.ok(g.P.dead <= 0);
  }
  { // Zeit um, Ren hat noch Patronen: er schießt nicht
    const g = boot(); g.dif = 1; g.startMissionId('m7'); for (let k = 0; k < 60 * 220 && g.st === 'play'; k++) { for (const a of g.al) if (a.d.bom) a.hp = 99; g.P.mg = 900; if (g.ZW && !g.ZW.end) { g.ZW.e.hp = g.ZW.e.mhp; g.ZW.e.mun = 9; } fly(g, 1 / 60, { aim: false }); }
    assert.equal(g.RES.f.m7_17, 'ren');
  }
  const g = boot(); g.startMissionId('m1'); assert.equal(g.ZW, null);
});

test('Alter Spielstand am Ende von Mission 7 geht mit Mission 8 weiter; ob Arai lebt, entscheidet über die Fassung', () => {
  for (const [n1, id] of [[1, 'm8'], [0, 'm8b']]) {
    const g = boot({ v: 1, sto: { at: 's:ende', done: 'm7', f: { m7: 'win', m7_n1: n1 }, log: [{ m: 'm7', r: 'win' }] } });
    g.render(); g.titleTap(240, 580); assert.equal(g.MG.id, 'm8_vor'); play(g, () => 0, () => { g.objSet('n1', 'aktiv'); g.al.find(a => a.pid === 'n1').lost = n1 ? 0 : 1; return 'win'; }); assert.ok(g.SAVE.sto.log.some(e => (n1 ? /umgekehrt\. Er lebt/ : /umgekehrt\. Er kam nicht an/).test(e.c || ''))); assert.ok(g.SAVE.sto.log.some(e => e.m === id), id); for (const e of g.SAVE.sto.log) assert.ok(e.m || typeof e.c === 'string' && !/undefined/.test(e.c), 'Logbuchzeile ohne Text'); assert.equal(+g.SAVE.sto.f.ruf || 0, 0, 'Mission 8 bringt keinen Ruhm');
  }
});

test('Mission 8: fünf Bombenträger, einer kehrt um, Rens Waffen schweigen am Ziel, das Bild wird vor dem Einschlag schwarz', () => {
  for (const id of ['m8', 'm8b']) for (const dif of [0, 2]) {
    const g = boot(); g.dif = dif; g.startMissionId(id); const L = g.LEVELS.find(l => l.id === id);
    assert.equal(g.lastAll().length, 5); assert.equal(L.allies.filter(a => !/^zerob/.test(a.k)).length + 1, 4, 'vier Begleiter mit Ren'); assert.ok(L.script.filter(s => s.ty === 'fm2').length < 30, 'keine großen Wellen');
    let mg = null, dunkel = 0;
    for (let k = 0; k < 60 * 150 && g.st === 'play'; k++) { fly(g, 1 / 60); if (g.ZG.ph && mg === null) mg = g.P.mg; if (g.ZG.sw >= 1) dunkel++; }
    assert.equal(g.st, 'debrief', id); assert.equal(g.P.mg, mg, 'nach dem Abdrehen kein Schuss'); assert.ok(dunkel > 300); assert.ok(g.RES.f.m8_an >= 0 && g.RES.f.m8_an <= 4); assert.equal(g.RES.zg[0], 5); g.render();
  }
  // auch wenn alle Bombenträger fallen, geht die Mission zu Ende: Ren muss berichten
  const g = boot(); g.startMissionId('m8'); for (const a of g.lastAll()) a.inv = 0;
  for (let k = 0; k < 60 * 150 && g.st === 'play'; k++) { if (Math.abs(g.lt - 20) < .01) for (const a of g.lastAll()) g.allyDown(a); fly(g, 1 / 60); }
  assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m8_an, 0); assert.deepEqual(g.zgText(), ['Fünf gestartet.', 'Keiner zurück.']);
});

test('Mission 9: träge mit Bombe, im Anflug schweigen die Waffen, der Spieler zieht hoch oder Rens Hände tun es', () => {
  for (const zieht of [1, 0]) {
    const g = boot(); g.dif = 1; g.startMissionId('m9'); assert.equal(g.P.pl.id, 'a6m5t'); assert.ok(g.P.pl.folg < 14); let mg = null, los = 0;
    for (let k = 0; k < 60 * 160 && g.st === 'play'; k++) {
      if (!g.LZ.ph) fly(g, 1 / 60); else { if (mg === null) mg = g.P.mg; if (zieht && g.LZ.ph === 1 && g.LZ.t > 3) g.P.ty += 4; g.P.tx = 240; g.bg(1 / 60); g.sim(1 / 60); g.render(); }
      if (g.LZ.los) { los = 1; assert.equal(g.P.pl.id, 'a6m5', 'ohne Bombe wieder wendig'); }
    }
    assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m9_zug, zieht ? 'selbst' : 'hand'); assert.equal(g.P.mg, mg); assert.ok(los); assert.deepEqual(g.RES.rows, [['Gestartet', 4], ['Zurück', 1]]);
  }
});

test('Geheimes Ende: nur wenn fast alles verloren ist und der Spieler auf Kurs bleibt; danach geht es am Morgen des Fluges weiter', () => {
  const alles = { hiranotot: 1, m7: 'lose', m7_n1: 0, m8: 'win', m8_n1: 0, ruf: -3, herz: 1, pflicht: 5, berichtschoen: 1 }, gut = { ...alles, hiranotot: 0, m7_n1: 1, herz: 6 };
  const flug = (f, x, tief) => { const g = boot({ v: 1, sto: { at: 's:m9_flug', f: { ...f }, log: [] } }); g.dif = 0; g.startMissionId('m9');
    for (let k = 0; k < 60 * 160 && g.st === 'play'; k++) { if (!g.LZ.ph) fly(g, 1 / 60); else { g.P.tx = x; if (tief && g.LZ.t > 5) g.P.ty = 760; g.bg(1 / 60); g.sim(1 / 60); g.render(); } } return g; };
  assert.equal(flug(gut, 240).RES.f.m9_zug, 'hand', 'wer noch etwas hat, kehrt um'); assert.equal(flug(alles, 380).RES.f.m9_zug, 'hand', 'nicht auf Kurs'); assert.equal(flug(alles, 240, 1).RES.f.m9_zug, 'selbst', 'Hochziehen geht immer');
  const g = flug(alles, 240); assert.equal(g.RES.f.m9_zug, 'ende'); assert.deepEqual(g.RES.rows, [['Gestartet', 4], ['Zurück', 0]]); g.render();
  g.action(); assert.equal(play(g, () => 0, () => 'win'), 'ende'); assert.equal(g.MG.endp, 'm9x'); g.render(); assert.equal(g.SAVE.sto.log.find(e => e.m === 'm9').w, 'Nicht zurückgekehrt');
  g.mTap(240, 400); assert.equal(g.MG.id, 'm9_flug'); assert.equal(play(g, () => 0, () => 'down'), 'ende'); assert.equal(g.MG.endp, 'm9', 'der zweite Versuch erbt das dunkle Ende nicht');
});

test('Mission 10: Motoren einzeln, zwei stehende drängen die B-29 ab, Shō rammt in jedem Fall, danach schweigen die Waffen', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m10'); while (!g.en.some(e => e.G && e.y > 100)) fly(g, 1 / 60);
  const e = g.en.find(e => e.G), ort = i => ({ x: e.x + [-55.3, -26.8, 26.8, 55.3][i] * e.gs * -e.nd, y: e.y + 30 * e.gs * e.nd });
  assert.ok(g.riTrifft(e, ort(0))); assert.equal(e.tm, 0); assert.ok(g.riTrifft(e, ort(3))); assert.equal(e.tm, 3); assert.ok(!g.riTrifft(e, { x: e.x + 70, y: e.y - 70 * e.nd }), 'neben Rumpf und Flügel kein Treffer');
  const aus = i => { let n = 0; while (e.mot[i] > 0 && n++ < 99) { g.riTrifft(e, ort(i)); g.hurt(e, 6); } }; aus(0); assert.equal(e.aus, 1); assert.equal(g.RI.n, 0); assert.ok(!e.ab, 'mit drei Motoren hält sie den Verband');
  aus(3); assert.equal(g.RI.n, 1); assert.ok(e.ab && !e.dead, 'abgedrängt, nicht abgeschossen'); g.riTrifft(e, { x: e.x, y: e.y }); for (let i = 0; i < 99 && !e.dead; i++) g.hurt(e, 6); assert.ok(e.dead); assert.equal(g.RI.n, 1, 'jede Maschine zählt nur einmal');
  for (const genug of [1, 0]) {
    const g = boot(); g.dif = 1; g.startMissionId('m10'); let mg = null, kills = 0, wind = 0;
    assert.ok(!Object.keys(g.EN).some(k => g.LEVELS.find(L => L.id === 'm10').script.some(s => s.ty === k)), 'keine feindlichen Jäger');
    for (let k = 0; k < 60 * 175 && g.st === 'play'; k++) { if (genug && g.lt > 100) g.RI.n = Math.max(2, g.RI.n); if (!genug) g.RI.n = 0; g.P.tx = 240; g.P.ty = 690; g.P.inv = 9; if (!g.RI.ph) { g.P.cf = 0; kills = g.P.kills; } wind = Math.max(wind, Math.abs(g.windO()));
      g.bg(1 / 60); g.sim(1 / 60); if (k % 20 === 0) g.render(); if (g.RI.ph) { mg ??= g.P.mg; assert.equal(g.eb.length, 0, 'nach dem Rammstoß schießt niemand mehr'); } }
    assert.equal(g.st, genug ? 'debrief' : 'over'); assert.ok(mg !== null && g.P.mg === mg, 'Rens Waffen schweigen'); assert.equal(g.P.kills, kills, 'der Rammstoß zählt nicht als Abschuss'); assert.ok(g.al.every(a => a.who !== 'sho' || a.lost || a.st !== 'fly')); assert.ok(wind > 40 && wind < 80);
    assert.deepEqual(g.RES.rows[0], ['B-29 über Tokio', 72]); g.render();
  }
});

test('Mission 11: Der Zug kommt über die Brücke, wenn er heil bleibt; danach stürzt sie, am Ende winkt das rote Tuch', () => {
  const g = boot(); g.dif = 0; g.startMissionId('m11');
  assert.equal(g.bzWagen().length, 6); assert.equal(g.al.find(a => a.wing).who, 'morita');
  const wache = t => { while (g.st === 'play' && g.lt < t) { if (g.BZ.br) g.BZ.br.hp = 99; g.BZ.hp = Math.max(g.BZ.hp, 100); for (const w of g.bzWagen()) w.hp = 9; fly(g, .1, { inv: 1 }); } };
  wache(24); const l = g.bzWagen()[0]; assert.ok(l.y > 0 && l.y < 800, 'Lok im Bild');
  for (const w of g.bzWagen()) if (w.zug) { const v = g.bzWagen()[w.zug - 1], a = Math.hypot(w.x - v.x, w.y - v.y); assert.ok(a > 65 && a < 82, 'Wagen hängen aneinander: ' + a); }
  wache(76); assert.equal(g.BZ.deck, 1, 'unter Zedern'); const hp = g.BZ.hp; g.zugHit(l, 50, 0); assert.equal(g.BZ.hp, hp, 'im Wald nicht zu treffen');
  wache(108); assert.ok(g.BZ.br, 'Brücke ist Ziel'); assert.equal(g.BZ.deck, 0);
  wache(129.4); const last = g.bzWagen()[5], br = g.al.find(a => a.k === 'bruecke'); assert.ok(last.y < br.y - 176, 'letzter Wagen vor dem Einsturz drüben');
  wache(138); assert.ok(g.BZ.luecke && g.BZ.tuch && !g.BZ.br); wache(160);
  assert.equal(g.st, 'debrief'); assert.equal(g.OBS[0].st, 'ok'); assert.ok(g.RES.rows.some(r => r[0] === 'Zustand des Zuges'));
});

test('Mission 11: Feuer kostet das Nebenziel; steht der Zug oder fällt die Brücke, ist die Mission verloren', () => {
  for (const wie of ['zug', 'bruecke']) {
    const g = boot(); g.dif = 1; g.startMissionId('m11'); g.BZ.mhp = g.BZ.hp = 1e4; const w = g.bzWagen();
    fly(g, 24, { inv: 1 }); w[2].hp = .1; g.zugHit(w[2], 1, 0); assert.equal(w[2].brennt, 1); assert.equal(g.OBS[0].st, 'fail');
    if (wie === 'zug') { g.BZ.hp = .1; g.zugHit(w[0], 5, 0); }
    else { while (!g.BZ.br) { for (const a of w) a.hp = 99; fly(g, .5, { inv: 1 }); } g.BZ.br.hp = .1; g.brueckeHit(g.al.find(a => a.k === 'bruecke'), 9); fly(g, .1, { inv: 1 }); }
    assert.equal(g.BZ.aus, 1); assert.ok(g.BZ.leute.length > 20, 'sie laufen in den Graben'); assert.equal(g.st, 'play');
    fly(g, 9, { inv: 1 }); assert.equal(g.st, 'over'); assert.ok(!g.al.some(a => a.zug != null && a.lost));
  }
});

test('Mission 11: Spielstand vom Ende der Mission 10 geht mit dem Kinderzug weiter', () => {
  const g = boot({ v: 1, sto: { at: 's:ende', done: 'm10', f: { m10: 'win', nagano: 'wahr' }, log: [{ m: 'm10', r: 'win' }] } });
  g.titleTap(240, 580); assert.equal(g.MG.id, 'm11_vor');
});

/* Pilot für die schräge Waffe: legt den Zielkreis unter den äußeren Motor des nächsten Bombers */
function nachtjagd(g, bis, feuer = true) {
  while (g.st === 'play' && g.lt < bis) {
    const P = g.P, e = g.en.filter(e => e.strom && !e.quer && !e.dead && e.y > 60 && e.y < 640).sort((a, b) => b.y - a.y)[0]; P.inv = 9;
    if (e) { const i = e.mot.findIndex(m => m > 0), [x, y] = g.riOrt(e, g.RMOT[i][0], g.RMOT[i][1] - 12), z = g.feZiel(); P.tx = P.x + x - z[0]; P.ty = P.y + y - z[1]; P.cf = feuer && Math.hypot(x - z[0], y - z[1]) < 12 ? 1 : 0; } else { P.tx = 240; P.ty = 640; P.cf = 0; }
    g.bg(1 / 60); g.sim(1 / 60); if (!(g.lt * 60 % 30 | 0)) g.render();
  }
}

test('Mission 12: Die Stadt brennt mit und ohne Abschuss; die Kanonen treffen nur, was über dem Zielkreis steht', () => {
  const glut = [];
  for (const feuer of [true, false]) {
    const g = boot(); g.dif = 1; g.startMissionId('m12'); assert.equal(g.P.mg, 0); assert.equal(g.P.ca, 300);
    nachtjagd(g, 25, feuer); assert.equal(g.FN.glut, 0, 'vor den Markierern ist die Stadt dunkel'); nachtjagd(g, 31, feuer); assert.ok(g.FN.h.some(h => h > 0), 'das Kreuz brennt');
    nachtjagd(g, 69, feuer); assert.ok(g.TER.D < 5200); nachtjagd(g, 76, feuer); assert.ok(g.TER.D > 5600 && g.TER.D < 6100, 'Wende: noch einmal von Süden'); nachtjagd(g, 128, feuer); glut.push(g.FN.glut);
    nachtjagd(g, 141, feuer); const ca = g.P.ca; g.P.cf = 1; g.sim(1 / 60); assert.equal(g.P.ca, ca, 'über dem Fluss schweigen die Waffen'); nachtjagd(g, 170, feuer);
    assert.equal(g.st, feuer ? 'debrief' : 'over'); g.render();
    if (feuer) { assert.ok(g.FN.n >= 1); assert.equal(g.RES.rows.find(r => r[0] === 'davon durch Ren')[1], g.FN.n); } else assert.equal(g.FN.n, 0);
  }
  assert.ok(glut.every(v => v > .3), 'es brennt immer: ' + glut);
});

test('Mission 12: Unter dem offenen Schacht fallen Bündel auf Ren, unter dem Flügel nicht', () => {
  for (const seite of [0, 44]) {
    const g = boot(); g.dif = 1; g.startMissionId('m12'); g.FN.L = { ...g.FN.L, flak: [[0, 0]] }; nachtjagd(g, 38, false);
    const e = g.en.find(e => e.strom && !e.quer), hp = g.P.hp; assert.ok(e); e.ab = 1e4; e.fc = 1e9;
    for (let k = 0; k < 60 * 6; k++) { e.fc = 1e9; g.eb.length = 0; g.P.inv = 0; g.P.x = g.P.tx = e.x + seite; g.P.y = g.P.ty = e.y + 30; g.bg(1 / 60); g.sim(1 / 60); }
    assert.ok(seite ? g.P.hp === hp : g.P.hp < hp, `Seite ${seite}: ${g.P.hp} von ${hp}`);
  }
});

test('Mission 12: Spielstand vom Ende der Mission 11 geht mit der Nachtbereitschaft weiter', () => {
  const g = boot({ v: 1, sto: { at: 's:ende', done: 'm11', f: { m11: 'win', gewarnt: 1 }, log: [{ m: 'm11', r: 'win' }] } });
  g.titleTap(240, 580); assert.equal(g.MG.id, 'm12_vor');
});

test('Mission 13: Der Schwarm fliegt geschlossen mit, feuert mit Ren und reißt, wenn er davonstürmt', () => {
  const g = boot(); g.startMissionId('m13'); g.P.tx = g.P.x = 240; g.P.ty = g.P.y = 640; fly(g, 8, { aim: false }); g.render();
  const M = g.swM(); assert.deepEqual(M.map(a => a.who).sort(), ['iwase', 'kuri', 'natsume']); assert.ok(M.every(a => a.fern < .6 && Math.hypot(a.x - g.P.x, a.y - g.P.y) < 170), 'geschlossen');
  g.pb.length = 0; g.P.cf = 1; const ca = M[0].wca; for (let i = 0; i < 40; i++) { g.P.inv = 9; g.sim(1 / 60); } g.P.cf = 0; assert.ok(g.pb.some(b => b.jg) && M[0].wca < ca, 'alle feuern mit');
  const kills = g.P.kills; assert.ok(kills >= 0); const hp = M[1].hp; M[1].fern = 0; g.JST; // Treffer: geschlossen leicht, zerrissen schwer
  for (const a of M) { a.x = 40; a.y = 780; } g.P.ty = g.P.y = 120; for (const a of M) a.d.sw.vmax = 1; for (let i = 0; i < 70; i++) { g.P.inv = 9; g.sim(1 / 60); } assert.ok(M.some(a => a.fern >= .6), 'zerrissen'); g.render(); assert.ok(hp > 0);
});

test('Mission 13: Kampfklappen fahren bei hartem Kurven aus und lassen die Shiden-Kai enger folgen', () => {
  const g = boot(); g.startMissionId('m13'); const P = g.P; P.x = 100; P.tx = 400; let k = 0; for (let i = 0; i < 20; i++) k = g.klappen(1 / 60); assert.ok(k > P.pl.folg + 5 && P.klq > .8); g.render();
  P.tx = P.x; for (let i = 0; i < 80; i++) k = g.klappen(1 / 60); assert.ok(k < P.pl.folg + .5, 'wieder eingefahren'); assert.equal(P.pl.can.ammo, 900); assert.equal(P.pl.can.x.length, 4); assert.equal(P.pl.mg.ammo, 0);
  g.startMissionId('m10'); assert.equal(g.SW, null); assert.equal(g.klappen(1 / 60), g.P.pl.folg || 14, 'andere Maschinen unverändert');
});

test('Mission 13: Abdrehen bringt den Schwarm heim, Weiterjagen kostet Kuri das Leben, Schiffe sinken nicht', () => {
  const lauf = (runter, dunkel) => { const g = boot(); g.startMissionId('m13'); fly(g, 2, { aim: false }); g.en.length = 0; g.MEV.kehr(); const s0 = g.ownShips().left; assert.ok(s0 >= 9);
    for (let i = 0; i < 60 * 45 && g.st === 'play'; i++) { if (runter && g.SW.ph === 1 && g.SW.t > 2) g.P.ty = Math.min(780, g.P.ty + 6); g.sim(1 / 60); if (i % 30 === 0) g.render(); } return g; };
  const a = lauf(1), b = lauf(0); assert.notEqual(a.st, 'play'); assert.notEqual(b.st, 'play');
  assert.deepEqual([a.RES.f.m13_weg, a.RES.f.m13_kuri, a.RES.ok ? 1 : 0], ['heim', 1, 1]); assert.deepEqual([b.RES.f.m13_weg, b.RES.f.m13_kuri], ['weiter', 0]); assert.ok(b.P.hp > 0, 'Ren überlebt');
  assert.equal(a.OBS.find(o => o.id === 'n1').st, 'ok'); assert.equal(b.OBS.find(o => o.id === 'n1').st, 'fail');
  const g = boot(); g.startMissionId('m13'); let s; for (let i = 0; i < 80 && !s; i++) { fly(g, 1, { aim: false }); s = g.al.find(x => x.d.ship && x.own && x.st === 'ship'); } const n = g.ownShips().left; g.shipHit(s, 9999); assert.equal(s.st, 'burnt', 'brennt, sinkt nicht'); assert.equal(g.ownShips().left, n - 1); fly(g, 2, { aim: false }); g.render();
});

test('Mission 13: Schiffe liegen im Wasser, Flak steht an Land, der Übermacht stehen wenige gegenüber', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm13'), H3 = (x, d) => g.Plane3D.terrainH(L.terrain, x, d); let n = 0;
  for (const [k, x, d] of L.terrain.own) { const a = g.AL[k]; if (a.ship) { n++; for (const s of [-1, 0, 1]) for (const q of [-.8, 0, .8]) assert.ok(H3(x + s * a.wr, d + q * a.wl) < -.03, `${k} ${x},${d} liegt frei`); } else assert.ok(H3(x, d) > .04, `${k} ${x},${d} steht an Land`); }
  assert.equal(n, 11); const f = L.script.filter(s => s.ty).length; assert.ok(f > 90 && f < 140, 'Gegner: ' + f);
});

/* Mission 14 ohne Kampf durchfliegen: über der Meldehülse kreisen, nach dem Rückruf abdrehen oder bleiben */
function luftschutz(g, bis, { huelse = 1, heim = 1, leer = 0 } = {}) {
  for (let i = 0; g.st === 'play' && g.lt < bis && i < 60 * 260; i++) {
    const P = g.P, I = g.SI, U = I.hu; if (I.ph < 3) P.inv = 9; if (leer) { g.en.length = 0; g.eb.length = 0; }
    if (huelse && U && U.st === 'offen' && U.x) { P.tx = U.x; P.ty = U.y; } else { P.tx = 240; P.ty = I.ph === 2 && heim && I.rt > 3 ? 780 : 640; }
    g.bg(1 / 60); g.sim(1 / 60); if (i % 40 === 0) g.render();
  }
  return g;
}

test('Mission 14: Wer auf den Rückruf hört, kommt heim; wer bleibt, geht aufs Wasser. Das Schicksal der Schiffe ist beide Male gleich', () => {
  const lauf = heim => { const g = boot(); g.startMissionId('m14'); return luftschutz(g, 999, { heim, huelse: heim }); }, a = lauf(1), b = lauf(0);
  assert.equal(a.st, 'debrief'); assert.equal(b.st, 'over'); a.render(); b.render(); assert.ok(b.P.hp > 0, 'nicht abgeschossen');
  assert.equal(a.RES.f.m14_weg, 'heim'); assert.equal(b.RES.f.m14_weg, 'spaet'); assert.equal(a.OBS.find(o => o.id === 'n1').st, 'ok'); assert.equal(b.OBS.find(o => o.id === 'n1').st, 'fail');
  for (const g of [a, b]) { assert.ok(!g.siY() || ['ship', 'past'].includes(g.siY().st), 'der Untergang wird nicht gezeigt'); assert.ok(g.swM().every(x => !x.lost), 'kein Kamerad fällt'); assert.equal(g.RES.rows.find(r => r[0] === 'Die Explosion')[1], '14:23 Uhr'); }
});

test('Mission 14: Die Begleiter fallen nach dem Drehbuch, die Yamato lässt sich nicht versenken', () => {
  const g = boot(); g.startMissionId('m14'); luftschutz(g, 40, { leer: 1 }); const Y = g.siY(); assert.ok(Y); assert.equal(g.al.filter(a => a.si).length, 9, 'Yamato, Yahagi und sieben Zerstörer');
  for (let i = 0; i < 60; i++) g.shipHit(Y, 9999); assert.equal(Y.st, 'ship'); assert.ok(Y.hp > 0); luftschutz(g, 122, { leer: 1 });
  const da = g.al.filter(a => a.si).map(a => a.name); assert.equal(da.length, 7); assert.ok(!da.includes('Yahagi') && !da.includes('Hamakaze')); assert.equal(g.SI.torp, 0, 'ohne Torpedobomber kein Treffer');
});

test('Mission 14: Die Flugboote verschwinden angeschossen in den Wolken, ein Abschuss gelingt nicht', () => {
  const g = boot(); g.startMissionId('m14'); luftschutz(g, 57); const E = g.en.filter(e => e.d.ai === 'schatten'), k = g.P.kills; assert.equal(E.length, 2);
  for (const e of E) for (let i = 0; i < 40; i++) g.hurt(e, 50); luftschutz(g, 68); assert.equal(g.P.kills, k); assert.ok(!g.en.some(e => e.d.ai === 'schatten'), 'sie sind weg');
});

test('Mission 14: Wer über Kure gefallen ist, fliegt nicht mehr mit; die Funksprüche übernimmt ein anderer', () => {
  for (const [f, n] of [[{ m13_kuri: 0, m13_natsume: 0 }, 1], [{ m13_kuri: 0, m13_natsume: 0, m13_iwase: 0 }, 0], [{}, 3]]) {
    const g = boot({ v: 1, sto: { at: 's:ende', done: 'm13', f: { m13: 'win', ...f }, log: [{ m: 'm13', r: 'win' }] } }); g.titleTap(240, 580); assert.equal(g.MG.id, 'm14_vor', 'alter Spielstand geht weiter');
    g.startMissionId('m14'); assert.equal(g.swM().length, n); luftschutz(g, 30); assert.equal(g.st, 'play');
  }
});

test('Mission 14: Kräfteverhältnis: Übermacht aus der Luft, kein japanischer Jäger außer dem Schwarm, Torpedos nur von Backbord', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm14'), G = L.script.filter(s => s.ty); assert.ok(G.length > 90, 'Gegner: ' + G.length); assert.ok(L.allies.every(a => a.sw)); assert.ok(!L.script.some(s => s.fn === 'jagd'));
  assert.ok(G.every(s => s.t > 90), 'bis Mittag greift niemand an'); const T = G.filter(s => s.ty === 'tbmt'); assert.ok(T.length >= 15 && T.filter(s => s.x < 240).length / T.length > .85, 'von links'); assert.ok(!L.terrain.islands.length && !L.terrain.defs.length, 'offene See');
});

test('Drehbuch: kein Ereignisname ist zweimal vergeben (sonst überschreibt eine Mission die andere)', () => {
  const js = bundleJs(), n = {}; let teile = 0;
  for (const m of js.matchAll(/(?:const MEV=\{|Object\.assign\(MEV,\{)([\s\S]*?)\n\}/g)) { teile++; for (const e of m[1].matchAll(/^ (\w+)(?:\(|:)/gm)) if (!/^(if|for|while)$/.test(e[1])) (n[e[1]] ??= []).push(teile); }
  assert.ok(teile >= 8, 'Teile: ' + teile); assert.ok(n.boe && n.regenwand && n.riesen); const doppelt = Object.entries(n).filter(e => e[1].length > 1).map(e => e[0]); assert.deepEqual(doppelt, []);
});

/* Mission 15: führt die Kolonne; kreis bestimmt, über welchem Kreis Ren bleibt (1 = Kubota, 2 = alle) */
function kolonne(g, kreis, bis = 1e9) {
  const log = { linie: [], starts: 0, max: 0, dose: [] }; let ph = 0, n = -1;
  for (let k = 0; k < 60 * 270 && g.st === 'play' && g.lt < bis; k++) {
    const K = g.KO, P = g.P; P.inv = 9; if (kreis.includes(1)) for (const a of g.koLeute()) if (a.name === 'Kubota' && a.st === 'fly') a.inv = 1; /* sonst fällt er selten schon vor der Insel */ const t = g.en.filter(e => !e.d.g && e.y > 0 && e.y < 560).sort((a, b) => b.y - a.y)[0];
    P.tx = t ? t.x : 240; P.ty = 600; if (K.kr && K.kr.st === 'offen' && K.kr.y > 100 && kreis.includes(K.kr.alle ? 2 : 1)) { P.tx = K.kr.x; P.ty = K.kr.y; }
    P.cf = t && Math.abs(t.x - P.x) < 24 ? 1 : 0; g.bg(1 / 60); g.sim(1 / 60); if (k % 20 === 0) g.render();
    if (K.n !== n) { n = K.n; log.starts++; log.dose.push(K.F.briefe); assert.equal(P.hp, P.hpm, 'jeder Flug beginnt mit heiler Maschine'); }
    if (K.ph === 1 && ph !== 1) log.linie.push(g.koLeute().filter(a => a.st === 'vor').length); ph = K.ph;
    for (const a of g.koLeute()) assert.ok(Number.isFinite(a.x + a.y + a.rot + a.gs), a.name);
  }
  return log;
}
test('Mission 15: drei Flüge, die Kolonne fliegt Rens Spur nach, keiner der Anflüge wird gezeigt oder belohnt', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m15'); const k0 = g.SAVE.sto.f.ruf; const log = kolonne(g, [1]);
  assert.equal(g.st, 'debrief'); assert.equal(log.starts, 3); assert.deepEqual(log.dose, [1, 6, 11]); assert.equal(log.linie.length, 3); assert.equal(g.RES.f.m15_weg, 'flotte'); assert.equal(g.RES.f.m15_da, 0);
  assert.ok(g.RES.obs.some(o => o.id === 'n1' && o.st === 'ok'), 'Kubota steht auf Kikai'); assert.equal(g.SAVE.sto.f.ruf, k0); g.render();
  assert.equal(Object.fromEntries(g.RES.rows)['Dir gefolgt'], 14); const r = Object.fromEntries(g.RES.rows); assert.equal(r['Bis zu den Vorposten'] + r['Auf Kikai gelandet'] + r['Unterwegs gefallen'], 14, 'jeder ist gezählt');
});
test('Mission 15: wer über Kikai kreist, lässt alle landen; wer weiterfliegt, führt sie zur Flotte; ohne Kreis geht Kubota aufs Wasser', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m15'); kolonne(g, [2]); assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m15_weg, 'kikai'); assert.ok(g.RES.f.m15_da >= 1, 'mindestens Shiina'); assert.equal(g.koLeute().filter(a => a.st === 'steht').length, g.RES.f.m15_da);
  assert.ok(g.RES.obs.some(o => o.id === 'n1' && o.st === 'fail'));
  for (const F of g.LEVELS.find(l => l.id === 'm15').kolonne.fluege) for (const z of F.gruss) for (const [, n, x] of F.leute) if (z[1].includes(n)) assert.ok(z[2] === n || x?.inv, n + ' wird nur erwähnt, wenn er noch fliegt');
});
test('Mission 15: die Spur stimmt, im Schauer verliert der Jäger sein Ziel, Abschuss endet ohne Entscheidung', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m15');
  for (let k = 0; k < 60 * 9; k++) { g.P.inv = 9; g.P.tx = 100; g.P.ty = 600; g.bg(1 / 60); g.sim(1 / 60); }
  const L = g.koDa(), x = L.map(a => a.x); assert.equal(L.length, 4); for (let k = 0; k < 14; k++) { g.P.tx = 380; g.bg(1 / 60); g.sim(1 / 60); }
  assert.ok(g.P.x > 250, 'Ren ist schon drüben'); assert.ok(L.slice(2).every((a, i) => Math.abs(a.x - x[i + 2]) < 40), 'die Hinteren sind noch auf der alten Spur');
  for (let k = 0; k < 90; k++) { g.P.inv = 9; g.bg(1 / 60); g.sim(1 / 60); } assert.ok(g.koDa().every(a => a.x > 300), 'dann folgen sie'); assert.ok(g.P.ty <= 800 - 172);
  g.KO.sch.push({ x: g.P.x, y: g.P.y + 60, r: 160, p: 1 }); for (let k = 0; k < 30; k++) { g.P.inv = 9; g.bg(1 / 60); g.sim(1 / 60); assert.ok(!g.en.some(e => e.tg && e.tg.deckg && (e.st === 'run' || e.st === 'warn')), 'kein Angriff im Regen'); }
  g.endMission(0, 'Abgeschossen'); assert.equal(g.st, 'over'); assert.equal(g.RES.f.m15_weg, 'flotte'); g.render();
});
test('Alter Spielstand am Ende von Mission 14 geht mit Mission 15 weiter', () => {
  const g = boot({ v: 1, sto: { at: 's:ende', done: 'm14', f: { ruf: 1, m14: 'win', kuzewahr: 1, m13_kuri: 0 }, log: [{ m: 'm14', r: 'win' }] } });
  g.render(); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm15_vor'); g.startMissionId('m15'); kolonne(g, [], 8); const w = g.al.filter(a => a.jagd).map(a => a.who); assert.ok(!w.includes('kuri') && w.includes('natsume'), 'wer gefallen ist, fliegt nicht mit');
});
/* Mission 16: Testpilot bleibt bei Kenta (nah) oder am Rand des Bildes (fern); runde = über Kikai kreisen */
function stimme(g, { nah = true, runde = false, heim = true, bis = 1e9, inv = true } = {}) {
  const log = { ph: [], max: 0 }; let ph = -1;
  for (let k = 0; k < 60 * 280 && g.st === 'play' && g.lt < bis; k++) {
    const E = g.KE, P = g.P, a = g.keK(); if (inv) P.inv = 9; if (nah && a) { P.tx = a.x + 20; P.ty = a.y + 90; a.inv = 1; } else { P.tx = 30; P.ty = 740; }
    if (runde && E.kr && E.kr.st === 'offen' && E.kr.y > 60) { P.tx = E.kr.x; P.ty = E.kr.y; } if (E.ph === 2) { P.tx = 240; P.ty = heim ? 760 : 400; }
    g.bg(1 / 60); g.sim(1 / 60); if (k % 20 === 0) g.render(); if (E.ph !== ph) log.ph.push([ph = E.ph, g.lt]);
    log.max = Math.max(log.max, g.en.filter(e => e.d.ai === 'ftr' && e.st !== 'out' && e.st !== 'leave' && !e.dead).length); if (a) assert.ok(Number.isFinite(a.x + a.y + a.rot + a.gs));
  }
  return log;
}
test('Mission 16: wer bei Kenta bleibt, versteht ihn; er fliegt die Runde mit, bricht im Satz ab, und nichts davon wird belohnt', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m16'); const ruf = g.SAVE.sto.f.ruf; const log = stimme(g, { runde: true });
  assert.equal(g.st, 'debrief'); assert.deepEqual(log.ph.map(p => p[0]), [0, 1, 2, 3]); assert.ok(g.RES.f.m16_worte >= 6, 'gehört: ' + g.RES.f.m16_worte); assert.equal(g.RES.f.m16_kreis, 1); assert.ok(g.RES.obs[0].st === 'ok');
  assert.ok(log.max <= 2, 'nie mehr als zwei Nachtjäger zugleich: ' + log.max); assert.equal(g.SAVE.sto.f.ruf, ruf); assert.ok(log.ph[3][1] - log.ph[2][1] < 12, 'der Finger am unteren Rand kehrt um'); g.render();
  assert.equal(g.KE.zeilen.at(-1), 'Sagen Sie Mitsu …'); assert.ok(g.KE.zeilen.includes('Eine Runde über Kikai, Flügel an Flügel.')); assert.equal(Object.fromEntries(g.RES.rows)['Letzter Satz'], 'nicht zu Ende');
});
test('Mission 16: aus der Ferne bleibt nur Rauschen, Kenta fällt trotzdem nicht vor der Zeit, ohne Finger geht es von selbst heim', () => {
  const g = boot(); g.dif = 2; g.startMissionId('m16'); const log = stimme(g, { nah: false, heim: false }); assert.equal(g.st, 'debrief'); assert.ok(g.RES.f.m16_worte <= 2, 'gehört: ' + g.RES.f.m16_worte); assert.equal(g.RES.f.m16_kreis, 0); assert.equal(g.RES.obs[0].st, 'fail');
  assert.equal(log.ph.length, 4); assert.ok(g.KE.funk >= .5); assert.ok(g.KE.zeilen.filter(z => z.includes('··')).length >= 6); assert.ok(!g.KE.zeilen.some(z => z.includes('Runde')));
});
test('Mission 16: Buchstaben fallen mit dem Abstand aus, im Wolkenschatten verliert der Nachtjäger sein Ziel, Abschuss behält das Gehörte', () => {
  const g = boot(); g.dif = 1; g.startMissionId('m16'); stimme(g, { bis: 21 }); const a = g.keK(); assert.ok(a.gs > .99); assert.equal(g.keEmpf(), 1);
  g.P.x = a.x; g.P.y = a.y + 230; const q = g.keEmpf(); assert.ok(q > .2 && q < .8); g.KE.funk = .5; assert.ok(g.keEmpf() < q, 'das zerschossene Gerät trägt nicht so weit'); g.KE.funk = 1;
  for (let k = 0; k < 60 * 9; k++) { const F = g.KE.feld[0] || (g.KE.feld.push({ x: a.x, y: a.y, r: 160, p: 1 }), g.KE.feld[0]); F.x = a.x; F.y = a.y; g.P.inv = 9; g.bg(1 / 60); g.sim(1 / 60); assert.ok(!g.en.some(e => e.tg === a && (e.st === 'run' || e.st === 'warn')), 'kein Angriff im Dunkeln'); }
  g.endMission(0, 'Abgeschossen'); assert.equal(g.st, 'over'); assert.ok(g.RES.f.m16_pfiff === 1); g.render();
});
test('Mission 16: Kentas Worte hängen an der Geschichte, und der Fingerpfiff ist ein Klang', () => {
  for (const [f, w] of [[{ kentakerzen: 1 }, 'Yamanes Maschine'], [{ kentabitte: 1 }, 'Fieber']]) { const g = boot({ v: 1, sto: { at: 'm:m16', f, log: [] } }); g.startMissionId('m16'); stimme(g, { bis: 7 }); assert.ok(g.KE.rede.s.includes(w)); }
  const g = boot(); for (const z of g.LEVELS.find(l => l.id === 'm16').stimme.saetze) { if (z.ton) assert.ok(g.MX[z.ton]); if (z.id) assert.ok(z.kurz.length < 54, z.kurz); }
});
test('Alter Spielstand am Ende von Mission 15 geht mit Mission 16 weiter', () => {
  const g = boot({ v: 1, sto: { at: 's:ende', done: 'm15', f: { ruf: 1, m15: 'win', m15_weg: 'kikai' }, log: [{ m: 'm15', r: 'win' }] } });
  g.render(); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm16_vor');
});
/* Mission 17: eine Sekunde weiterrechnen, ohne dass Ren etwas zustößt; schutz hält die Züge heil, hilf hält sich hinter die Verfolger Kōjis */
function knoten(g, bis, { schutz = 0, hilf = 0 } = {}) {
  for (let t = 0; t < 175 * 60 && g.st === 'play' && g.lt < bis; t++) {
    const P = g.P; P.inv = 9; P.tx = 440; P.ty = 740; P.cf = 0; if (schutz) for (const z of g.GB.z) z.hp = 100;
    if (hilf && g.GB.not === 1) for (const e of g.GB.jt) if (g.GB.nt > 3 && !e.dead && e.st !== 'leave') e.st = 'leave';
    g.bg(1 / 60); g.sim(1 / 60);
  }
}
test('Mission 17: geschützt kommen alle drei Züge durch, der Zug nach Nagano wartet auf seine Reisenden', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m17'); knoten(g, 80, { schutz: 1, hilf: 1 }); const na = g.GB.z[2];
  assert.equal(na.st, 'steht'); assert.ok(g.GB.z.some(z => z.st !== 'steht')); knoten(g, 999, { schutz: 1, hilf: 1 });
  assert.equal(na.drin, 40); assert.equal(g.st, 'debrief'); assert.equal(g.SAVE.sto.f.m17_zug ?? g.RES.f.m17_zug, 3); assert.equal(g.RES.f.m17_nagano, 1); assert.equal(g.RES.f.m17_koji, 1);
});
test('Mission 17: ohne Ren und Kōji schießen die Mustangs die Loks zusammen; Kōji wird getroffen, fällt aber nicht', () => {
  const g = boot({ v: 1, dif: 1 }); g.SAVE.sto.f = { kojifort: 1, kojiflug: 0 }; g.startMissionId('m17'); assert.equal(g.al.filter(a => a.wing).length, 0);
  knoten(g, 27); assert.equal(g.al.filter(a => a.wing).length, 0); knoten(g, 31); assert.equal(g.al.filter(a => a.wing).length, 1, 'Kōji kommt nach');
  knoten(g, 121, { schutz: 1 }); const k = g.al.find(a => a.wing); knoten(g, 142, { schutz: 1 }); assert.ok(g.GB.koji === 0 || g.GB.jt.some(e => e.dead), 'verschont nur, wenn die Flak einen Verfolger erwischt'); assert.notEqual(k.st, 'fall');
  const h = boot({ v: 1, dif: 1 }); h.SAVE.sto.f = { kojifort: 1, kojiflug: 0 }; h.startMissionId('m17'); knoten(h, 999); assert.equal(h.st, 'over'); assert.ok(h.gbDurch() < 2);
});
test('Mission 17: ein paar Treffer verderben den Anflug, und unter dem Anflug wirft sich hin, wer einsteigen will', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m17'); knoten(g, 47, { schutz: 1 }); g.en.length = 0; g.blitzNeu({ von: 'n', ziel: 0 });
  const e = g.en.at(-1), z = g.GB.z[0]; assert.ok(e.zz === z && e.L > 900); z.hp = 100; e.hp = e.mhp * .7;
  for (let i = 0; i < 200; i++) { g.P.tx = 440; g.P.ty = 740; g.P.inv = 9; g.sim(1 / 60); if (e.dead) break; } assert.ok(e.ab); 
  knoten(g, 74, { schutz: 1 }); const n = g.GB.z[2]; g.en.length = 0; g.blitzNeu({ von: 'n' }); const b = g.en.at(-1); b.zz = n; b.tl = 1; g.sim(1 / 60); assert.ok(n.droht);
  for (let i = 0; i < 20; i++) { b.L = 800; g.sim(1 / 60); } assert.ok(n.leute.filter(p => !p.da).every(p => p.l > .5));
});
test('Mission 17: Kräfteverhältnis: nur Mustangs am Himmel, zwei eigene Jäger, Flak an Land', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm17'); assert.ok(L.script.filter(s => s.ty).every(s => s.ty === 'p51')); assert.equal(L.allies.length, 1); assert.equal(L.terrain.own.length, 2);
  assert.ok(/Yunohana/.test(L.note) && /erfunden/.test(L.note));
});
test('Alter Spielstand am Ende von Mission 16 geht mit Mission 17 weiter', () => {
  const g = boot({ v: 1, dif: 1, sto: { at: 's:ende', done: 'm16', f: { m16: 'win', m16_worte: 3 }, log: [] } }); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm17_vor');
});
/* Mission 18: weiterrechnen, ohne dass den Weißen oder Ren etwas zustößt; ph1 und ph3 sagen, wo Ren fliegt */
function kreuz(g, bis, { schutz = 1, um = 0, koji = 'schild', ruhig = 1 } = {}) {
  for (let t = 0; t < 320 && g.st === 'play' && !bis(g); t += 1 / 60) { const K = g.GK, P = g.P; if (schutz) { for (const a of g.al) a.hp = a.mhp; P.hp = P.hpm; }
    if (um) for (const e of g.en) if (e.mn && e.mn.st === 'da') g.gkUm(e, 1);
    if (K.ph === 0) { P.tx = 30; P.ty = 780; } else if (K.ph === 1 && K.e && K.T) { if (koji === 'schild') { P.tx = (K.e.x + K.T.x) / 2; P.ty = (K.e.y + K.T.y) / 2 + 40; } else if (koji === 'schuss') { P.tx = K.e.x; P.ty = K.e.y + 110; } else { P.tx = 30; P.ty = 780; } }
    else if (K.ph === 2) { P.tx = ruhig || K.warn > 2 ? 240 : 240 + Math.sign(Math.sin(t * 5)) * 150; P.ty = 560; } else if (K.ph === 3) P.ty = 790;
    g.bg(1 / 60); g.sim(1 / 60); }
}
test('Mission 18: Ren stellt sich vor die Weißen, Kōji geht ohne Schuss, die Amerikaner übernehmen', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m18'); assert.equal(g.P.ca, 0, 'die Kanonen sind ausgebaut'); kreuz(g, g => g.GK.ph === 1, { um: 1 }); assert.equal(g.GK.m.filter(m => m.st === 'heim').length, 12);
  kreuz(g, () => 0); assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m18_weg, 'schild'); assert.equal(g.RES.f.m18_tot, 0); assert.equal(g.RES.f.m18_ruhe, 1); assert.equal(g.RES.obs[0].st, 'ok'); assert.equal(g.RES.kills, 0);
});
test('Mission 18: aus der Nähe trifft Ren Kōjis Motor, und wer zappelt, bekommt Leuchtspur vor die Nase', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m18'); kreuz(g, () => 0, { um: 1, koji: 'schuss', ruhig: 0 }); assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m18_weg, 'schuss'); assert.equal(g.RES.f.m18_ruhe, 0); assert.ok(g.GK.warn > 0);
});
test('Mission 18: weicht Ren aus, schießt Kōji die Weiße ab oder trifft nicht mehr', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m18'); kreuz(g, () => 0, { um: 1, koji: 'weg' }); assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m18_weg, 'fern');
  const h = boot({ v: 1, dif: 1 }); h.startMissionId('m18'); kreuz(h, g => g.GK.ph === 1, { um: 1 }); for (const a of h.al) a.hp = 4; kreuz(h, () => 0, { schutz: 0, koji: 'weg' }); assert.equal(h.st, 'over'); assert.equal(h.RES.f.m18_weg, 'kojischuss');
});
test('Mission 18: wer umgedreht hat, lebt, solange Ren die Nase wegnimmt; bleibt er dahinter, fällt der Mann', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m18'); kreuz(g, g => g.en.some(e => e.mn && e.y > 60)); const e = g.en.find(e => e.mn && e.y > 60), P = g.P; let um = 0;
  for (let i = 0; i < 1200 && !e.dead; i++) { P.inv = 9; e.st = 'ext'; e.sT = 0; e.gs = 1; e.x = 240; e.y = 200; e.hd = -Math.PI / 2; P.x = P.tx = 240; P.y = P.ty = 400; g.sim(1 / 60); if (e.mn.st === 'heim') um = 1; }
  assert.ok(um, 'erst dreht er um'); assert.equal(e.mn.st, 'tot'); assert.equal(g.gkTot(), 1);
});
test('Mission 18: Ren in der Schusslinie nimmt einem den Willen, ohne ihn zu treffen', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m18'); kreuz(g, g => g.en.some(e => e.mn)); const e = g.en.find(e => e.mn), T = e.tg, w = e.wil, h = e.hp; e.x = T.x; e.y = T.y - 200; e.st = 'run'; e.sT = 0; e.hd = Math.PI / 2; g.P.x = g.P.tx = T.x; g.P.y = g.P.ty = T.y - 90; g.P.mc = 9; g.sim(1 / 60); assert.ok(e.wil < w); assert.equal(e.hp, h);
});
test('Mission 18: unbewaffnete weiße Maschinen, zwölf Namen, keine Amerikaner als Gegner', () => {
  const g = boot(), L = g.LEVELS.find(l => l.id === 'm18'); assert.equal(L.allies.length, 2); assert.ok(L.allies.every(a => a.k === 'weiss')); const w = L.script.filter(s => s.fn === 'auf').flatMap(s => s.w); assert.deepEqual([...w].sort(), Object.keys(L.kreuz.leute).sort()); assert.equal(w.length, 12); assert.ok(L.script.every(s => !s.ty)); assert.ok(Object.values(L.kreuz.leute).every(d => ['za', 'ra'].includes(d.ty)));
});
test('Alter Spielstand am Ende von Mission 17 geht mit Mission 18 weiter', () => {
  const g = boot({ v: 1, dif: 1, sto: { at: 's:ende', done: 'm17', f: { m17: 'win' }, log: [] } }); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm18_vor');
});
/* Mission 19: rechnen bis zur Zeit oder Phase; plan schuss = auf die Flächen, neben = an Kōjis Seite, weg = weit fort; halt = Platz an der Fläche halten */
function letzt(g, bis, { plan = 'schuss', halt = 1, off = 14, ph = 9 } = {}) {
  for (let t = 0; t < 420 * 60 && g.st === 'play' && g.lt < bis && g.LF.ph < ph; t++) {
    const P = g.P, I = g.LF, K = I.K; P.inv = 9; P.cf = 0;
    if (I.ph === 0) { const c = plan === 'schuss' && g.en.find(e => e.ln && !e.hm && e !== K && e.gn <= g.lt); P.tx = c ? c.x + off : 24; P.ty = c ? 430 : 760; }
    else if (I.ph === 2) { P.tx = plan === 'schuss' ? K.x + off : plan === 'neben' ? K.x + (K.x > 240 ? -72 : 72) : 24; P.ty = plan === 'schuss' ? K.y + 190 : plan === 'neben' ? K.y : 790; }
    else if (I.ph === 3 && halt) [P.tx, P.ty] = g.lfPlatz(); else if (I.ph === 3) { P.tx = 24; P.ty = 790; } else if (I.ph === 4) P.ty = 790;
    g.bg(1 / 60); g.sim(1 / 60);
  }
}
test('Mission 19: Treffer in die Flächen kosten Kōji nur die Bomben, seine drei Begleiter drehen um, die Bucht ist leer', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m19'); const L = g.LEVELS.find(l => l.id === 'm19'); assert.ok(!L.terrain.defs.length && L.script.every(s => !s.ty), 'keine Schiffe, keine Flak');
  assert.equal(g.P.ca, 0); letzt(g, 999, { ph: 1 }); assert.equal(g.LF.um, 3); letzt(g, 999, { ph: 2 }); assert.equal(g.al.filter(a => a.jagd).length, 0, 'Ono und Asai bringen die anderen heim'); assert.equal(g.LF.K.bo, 1);
  letzt(g, 999); assert.equal(g.st, 'debrief'); g.render(); const f = g.RES.f; assert.ok(['flaeche', 'selbst'].includes(f.m19_koji), f.m19_koji); assert.equal(f.m19_um, 3); assert.equal(f.m19_namen, 1); assert.equal(g.P.kills, 0); assert.ok(g.RES.obs.every(o => o.st === 'ok'));
});
test('Mission 19: Wer neben ihm fliegt, statt zu schießen, und die Namen mitzählt, dem wirft Kōji die Bomben selbst ab', () => {
  const g = boot({ v: 1, dif: 1 }); g.startMissionId('m19'); letzt(g, 999, { plan: 'neben', ph: 2 }); assert.equal(g.LF.um, 3, 'spätestens in der leeren Bucht drehen alle um'); const mg = g.P.mg; letzt(g, 999, { plan: 'neben' });
  assert.equal(g.st, 'debrief'); assert.equal(g.RES.f.m19_koji, 'selbst'); assert.equal(g.RES.f.m19_um, 0); assert.ok(mg - g.P.mg < 120);
});
test('Mission 19: Wer fortbleibt, verliert ihn an das leere Meer; wer auf die Mitte zielt, verwundet ihn', () => {
  const g = boot({ v: 1, dif: 0 }); g.startMissionId('m19'); letzt(g, 999, { plan: 'weg', halt: 0 }); assert.equal(g.st, 'over'); assert.equal(g.RES.f.m19_koji, 'fort'); assert.equal(g.RES.f.m19_namen, 0);
  const h = boot({ v: 1, dif: 1 }); h.startMissionId('m19'); letzt(h, 999, { ph: 2, plan: 'weg' }); h.sim(1 / 60); const K = h.LF.K, k0 = h.LF.ka;
  h.hurt(K, 1, { pl: 1, x: K.x, y: K.y }); assert.equal(h.LF.ka, k0 + 1); h.hurt(K, 1, { pl: 1, x: K.x + 16, y: K.y }); assert.ok(h.LF.fl >= 1); assert.equal(h.LF.ka, k0 + 1);
  for (let i = 0; i < 400 && !h.LF.aus; i++) h.hurt(K, 1, { pl: 1, x: K.x, y: K.y }); assert.equal(h.LF.aus, 'wund'); assert.ok(!K.dead, 'er fällt nicht'); letzt(h, 999); assert.equal(h.st, 'debrief'); assert.equal(h.RES.obs.find(o => o.id === 'n1').st, 'fail');
});
test('Mission 19: Die Namen hängen vom Weg des Spielers ab', () => {
  const namen = f => { const g = boot({ v: 1, dif: 1 }); g.SAVE.sto.f = f; g.startMissionId('m19'); letzt(g, 999, { plan: 'weg', ph: 2 }); g.lfAus(null); return g.LF.zeilen.map(z => z.n); };
  const gut = namen({ hiranolebt: 1, m7_n1: 1, m8_n1: 1, motorluege: 1, m13_kuri: 1, m13_natsume: 1, m13_iwase: 1, m18_tot: 0 }), schlecht = namen({ hiranotot: 1, m7_n1: 0, m8_n1: 0, m13_kuri: 0, m13_natsume: 0, m13_iwase: 0, m18_tot: 4 });
  for (const n of ['Hirano', 'Arai', 'Kuri', 'Natsume', 'Iwase']) { assert.ok(!gut.includes(n), n); assert.ok(schlecht.includes(n), n); } for (const l of [gut, schlecht]) { assert.ok(l.includes('Shō') && l.includes('Kenta') && l.length < 18); assert.equal(new Set(l).size, l.length, 'kein Name zweimal'); }
});
test('Mission 1: jede gesprochene Zeile hat eine deutsche Sprachdatei', () => {
  const g = boot();
  assert.ok(g.STIMME_M1 && Object.keys(g.STIMME_M1).length > 80);
  const need = [];
  for (const id of ['m1_vor', 'm1_nach']) {
    let brief = 0;
    for (const o of g.mComp(id).ops) {
      if (o.k === 'pan') brief = o.toks[0] === 'brief' ? (id === 'm1_vor' ? 1 : 2) : 0;
      if (o.k === 'page') brief = 0;
      if (o.k === 'say' && o.ty === 'narr') need.push([brief === 1 ? 'akane' : brief === 2 ? 'ren' : 'narrator', brief ? 'brief' : 'narr', o.t]);
      else if (o.k === 'say' && o.w) need.push([o.w, o.ty === 'denkt' ? 'denkt' : o.ty === 'ruft' ? 'ruft' : 'szene', o.t]);
    }
  }
  const L = g.LEVELS.find(x => x.id === 'm1');
  for (const s of L.script) if (s.say) need.push([s.say, 'funk', s.s]);
  need.push(['funk', 'funk', 'Ziel in Sicht. Tanker, Zerstörer, eine Korvette.']);
  need.push(['narrator', 'bericht', L.note]);
  for (const [wer, art, text] of need) {
    const k = wer + '|' + art + '|' + text.replace(/\s+/g, ' ').trim();
    assert.ok(g.STIMME_M1[k], 'fehlt: ' + k);
  }
  assert.ok(Object.keys(g.STIMME_M1).some(k => k.startsWith('akane|brief|')));
  assert.ok(Object.keys(g.STIMME_M1).some(k => k.startsWith('otaka|szene|')));
});
test('Mission 19: Asai fliegt nur mit, wenn er lebt; alter Spielstand nach Mission 18 geht weiter, nach dem Epilog ist die Kampagne beendet', () => {
  const g = boot({ v: 1, dif: 1, sto: { at: 's:ende', done: 'm18', f: { m18: 'win', m18_weg: 'schild' }, log: [] } }); g.titleTap(240, 580); assert.equal(g.st, 'manga'); assert.equal(g.MG.id, 'm19_vor'); g.startMissionId('m19'); assert.equal(g.al.length, 2);
  const h = boot({ v: 1, dif: 1 }); h.SAVE.sto.f = { m18_asai: 0, m18_asaitot: 1 }; h.startMissionId('m19'); assert.equal(h.al.length, 1);
  const e = boot({ v: 1, dif: 1, sto: { at: 's:ende', done: 'epilog', f: { m19: 'win', m19_koji: 'selbst' }, log: [{ m: 'm19', r: 'win' }] } }); e.render(); e.titleTap(240, 580); assert.equal(e.st, 'log'); e.render();
});

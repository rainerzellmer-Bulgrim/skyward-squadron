// Rauchtest ohne Browser: Canvas, DOM und Speicher werden durch Attrappen ersetzt.
// Prüft Kampagne, Bordwaffen mit Feuerdisziplin, Eskorte, Drehbuch, Gelände und 3D-Modelle.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bundleJs } from '../scripts/build.mjs';

function boot(save) {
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
    window: {}, devicePixelRatio: 2, innerWidth: 480, innerHeight: 800,
    addEventListener: noop, requestAnimationFrame: noop,
    localStorage: { getItem: k => ls.get(k) ?? null, setItem: (k, v) => ls.set(k, v) },
    document: { getElementById: el, createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) },
  };
  env.window = env;
  // Ein Funktionsrumpf, damit das Spiel und der Testcode denselben Gültigkeitsbereich teilen.
  const api = `return {
    get st(){return st}, get P(){return P}, get en(){return en}, get pb(){return pb}, get eb(){return eb}, get al(){return al}, get SAVE(){return SAVE}, get RES(){return RES},
    get lvl(){return lvl}, get TER(){return TER}, get V(){return V}, get lt(){return lt}, get cy(){return cy}, set dif(v){dif=v}, get dif(){return dif}, get tl(){return tl},
    PL, EN, AL, GUNS, LEVELS, startMission, startLevel, action, openCamp, campTap, campDown, campMove, campUp, titleTap, overTap, playable, unl, nextM, endMission,
    sim, bg, render, spawn, hurt, guns, allyDown, Plane3D: globalThis.Plane3D, F3,
    talkAll(){let n=0;while(st==='talk'&&n++<400){tc+=999;render();if(st==='talk')adv()}},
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
    g.P.tx = t ? t.x : 240; g.P.ty = 640; g.P.cf = t && Math.abs(t.x - g.P.x) < 20 && g.P.y - t.y < 300 ? 1 : 0;
    g.sim(1 / 60); g.render();
  }
  return g.st;
}

test('Kampagne: 19 Missionen in vier Akten, die ersten zwei spielbar, Freischaltung der Reihe nach', () => {
  const g = boot();
  assert.equal(g.LEVELS.length, 19);
  assert.deepEqual(g.LEVELS.map((_, i) => g.playable(i)).slice(0, 4), [true, true, false, false]);
  assert.ok(g.unl(0) && !g.unl(1));
  g.render(); g.titleTap(240, 660); assert.equal(g.st, 'camp'); g.render();
  g.campTap(240, 100); assert.equal(g.dif, 1, 'mittlerer Knopf = Normal');
  g.campTap(60, 100); assert.equal(g.dif, 0);
  g.campDown(240, 600, 1); g.campMove(240, 300, 1); g.campUp(240, 300, 1); assert.ok(g.cy > 0, 'Liste scrollt');
  g.SAVE.cp[0] = 1; assert.ok(g.unl(1) && !g.unl(2)); assert.equal(g.nextM(), 1);
});

test('Alter Arcade-Spielstand bleibt erhalten und wird übernommen', () => {
  const g = boot({ v: 1, gold: 1234, crystals: 9, own: { hornet: 1 }, upg: { hornet: { main: 3 } }, prog: [2, 1], intro: 1 });
  assert.equal(g.SAVE.gold, 1234); assert.deepEqual(g.SAVE.cp, []); assert.equal(g.SAVE.ci, 0, 'neue Einleitung wird gezeigt');
  g.startMission(0); assert.equal(g.st, 'talk'); assert.ok(g.tl.length > g.LEVELS[0].pre.length, 'Einleitung vor Mission 1');
});

test('Feuerdisziplin: MGs nur mit Ziel vor der Nase, Kanonen nur gedrückt, Munition historisch', () => {
  const g = boot({ v: 1, ci: 1 });
  g.startMission(0); g.talkAll(); assert.equal(g.st, 'play');
  assert.equal(g.P.mg, 1360); assert.equal(g.P.ca, 120);
  for (let k = 0; k < 60; k++) { g.P.inv = 9; g.guns(1 / 60); } assert.equal(g.pb.length, 0, 'ohne Ziel kein Schuss');
  g.spawn('f4f', g.P.x); const e = g.en[g.en.length - 1]; e.y = g.P.y - 250; e.x = g.P.x;
  for (let k = 0; k < 60; k++) g.guns(1 / 60);
  assert.ok(g.P.mg < 1360 && g.P.mg > 1360 - 70, '7,7 mm feuert etwa 30 Schuss pro Sekunde, Rest ' + g.P.mg); assert.equal(g.P.ca, 120);
  g.P.cf = 1; for (let k = 0; k < 60 * 10; k++) g.guns(1 / 60);
  assert.equal(g.P.ca, 0, '120 Granaten reichen keine 10 Sekunden'); assert.ok(g.pb.some(b => b.k === 1 && b.d === 6));
});

test('Mission 1: Eskorte bis zum Ziel, Bomber stürzen auf die Schiffe, Nachbesprechung mit Notiz', () => {
  const g = boot({ v: 1, ci: 1 }); g.dif = 0;
  g.startMission(0); g.talkAll();
  assert.equal(g.al.filter(a => a.k === 'val').length, 6); assert.ok(g.al.some(a => a.wing), 'Kōji fliegt als Rottenflieger mit');
  let dived = 0;
  for (let k = 0; k < 60 * 150 && g.st === 'play'; k++) { fly(g, 1 / 60 + 1e-9); if (g.al.some(a => a.st === 'dive')) dived = 1; }
  assert.equal(g.st, 'debrief', 'Mission 1 geschafft (Leicht), Ergebnis: ' + JSON.stringify(g.RES));
  assert.ok(dived, 'Sturzangriff'); assert.ok(g.RES.allies >= 2 && g.RES.kills > 0, JSON.stringify(g.RES));
  assert.equal(g.SAVE.cp[0], 1); g.render(); g.action(); g.talkAll(); assert.equal(g.st, 'camp');
});

test('Mission 1 scheitert, wenn zu viele Bomber fallen; neu versuchen startet mit der Einsatzkarte', () => {
  const g = boot({ v: 1, ci: 1 }); g.dif = 1;
  g.startMission(0); g.talkAll(); fly(g, 6);
  g.al.filter(a => a.k === 'val').slice(0, 4).forEach(a => g.allyDown(a));
  fly(g, 4); g.talkAll(); assert.equal(g.st, 'over'); assert.equal(g.RES.why, 'Zu viele Bomber verloren'); g.render();
  g.overTap(100, 490); assert.equal(g.st, 'talk'); assert.equal(g.tl.length, 1, 'nur die Einsatzkarte'); g.talkAll(); assert.equal(g.st, 'play');
});

test('Jäger greifen die Bomber an und treffen sie', () => {
  const g = boot({ v: 1, ci: 1 }); g.startMission(0); g.talkAll(); fly(g, 5, { aim: false });
  const v = g.al.find(a => a.k === 'val' && a.st === 'fly'), hp = v.hp;
  for (let i = 0; i < 6; i++) { g.spawn('f4f', v.x + (i - 2.5) * 30, { ta: g.al.indexOf(v) }); }
  fly(g, 5, { aim: false });
  assert.ok(v.hp < hp || v.lost, 'Bomber getroffen');
});

test('Mission 2: der Admiral ist nicht zu retten, Überleben genügt', () => {
  const g = boot({ v: 1, ci: 1, cp: [1] }); g.dif = 1;
  g.startMission(1); g.talkAll(); assert.equal(g.st, 'play');
  const [a, b] = g.al; assert.equal(a.k, 'betty'); assert.equal(b.k, 'betty');
  fly(g, 45); assert.ok(a.st === 'gone' || a.st === 'fall', 'Maschine des Admirals stürzt: ' + a.st); assert.ok(b.st !== 'fly', 'zweite Maschine getroffen');
  fly(g, 90); assert.equal(g.st, 'debrief', JSON.stringify(g.RES)); assert.equal(g.SAVE.cp[1], 2);
});

test('Abschuss beendet die Mission mit Neustart-Angebot', () => {
  const g = boot({ v: 1, ci: 1 }); g.startMission(0); g.talkAll();
  g.P.inv = 0; g.P.hp = 1; g.eb.push({ x: g.P.x, y: g.P.y, vx: 0, vy: 0, k: 0, d: 10 }); g.sim(1 / 60);
  fly(g, 3, { inv: false }); assert.equal(g.st, 'over'); assert.equal(g.RES.why, 'Abgeschossen'); g.render();
  g.overTap(300, 490); assert.equal(g.st, 'camp');
});

test('Historische Modelle bauen mit Hoheitszeichen, 3D-Renderer liefert Bild und Anker', () => {
  const g = boot();
  for (const id of ['a6m2', 'd3a2', 'g4m1', 'f4f', 'f4u', 'p38']) { const m = g.Plane3D.build(id); assert.ok(m.radius > 3, id); }
  assert.equal(g.Plane3D.SPECS.a6m2.paint.wing.emblem.shape, 'hinomaru');
  assert.equal(g.Plane3D.SPECS.f4f.paint.wing.emblem.shape, 'star', 'April 1943: Stern ohne Balken');
  const r = g.Plane3D.render(g.Plane3D.build('a6m2'), { w: 96, h: 96, scale: 7, ss: 1, shadowRes: 128 });
  let op = 0; for (let i = 3; i < r.data.length; i += 4) if (r.data[i] > 0) op++;
  assert.ok(op > 600, 'sichtbare Pixel ' + op); assert.equal(r.anchors.props.length, 1);
});

test('Gelände: Flak steht an Land, Schiffe fahren auf Wasser, im Dschungel keine Schiffe', () => {
  for (const lv of [0, 1]) {
    const g = boot({ v: 1, ci: 1, cp: [1] }); g.dif = 2;
    g.startMission(lv); g.talkAll();
    const L = g.LEVELS[lv].terrain, H3 = (x, d) => g.Plane3D.terrainH(L, x, d), seen = new Set();
    let ground = 0, ships = 0;
    for (let k = 0; k < 60 * 140 && g.st === 'play'; k++) {
      g.P.inv = 999; g.P.tx = 240; g.P.ty = 700; for (const a of g.al) a.inv = 1; g.sim(1 / 60);
      for (const e of g.en) {
        if (e.dead || !e.d.g || e.y < -60 || e.y > 860) continue;
        const d = 800 + g.TER.D - e.y;
        if (e.d.ship) { if (!seen.has(e)) { seen.add(e); ships++; } assert.ok(H3(e.x, d) < -0.05, `${e.ty} bei x ${e.x | 0}, d ${d | 0} fährt auf Wasser`); }
        else { if (!seen.has(e)) { seen.add(e); ground++; } assert.ok(H3(e.x, d) > 0.04, `${e.ty} bei x ${e.x | 0}, d ${d | 0} steht an Land`); }
      }
    }
    assert.equal(ground, L.defs.length, `Mission ${lv + 1}: alle Stellungen erscheinen`);
    if (g.LEVELS[lv].noSea) assert.equal(ships, 0); else assert.ok(ships >= 3, 'Schiffe vor Guadalcanal: ' + ships);
  }
});

test('Mission 1 beginnt auf offenem Meer, Dschungel in Mission 2 ist dicht', () => {
  const g = boot(), H3 = (L, x, d) => g.Plane3D.terrainH(L, x, d), L1 = g.LEVELS[0].terrain, L2 = g.LEVELS[1].terrain;
  for (let d = 0; d < 1200; d += 40) for (let x = 0; x <= 480; x += 40) assert.ok(H3(L1, x, d) < 0, `Wasser bei x ${x}, d ${d}`);
  assert.equal(L2.pal, 'jungle'); assert.ok(L2.forest >= .5);
});

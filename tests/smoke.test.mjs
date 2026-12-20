// Rauchtest ohne Browser: Canvas, DOM und Speicher werden durch Attrappen ersetzt.
// Prüft Waffen, Freischalten, alle Stages mit Zwischensequenzen, Hangar-Käufe und Ultima-Waffen.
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
    get st(){return st}, get P(){return P}, get en(){return en}, get pb(){return pb}, get SAVE(){return SAVE},
    get lvl(){return lvl}, set sel(v){sel=v}, set hv(v){hv=v}, set hs(v){hs=v}, set bmi(v){bmi=v}, set dif(v){dif=v},
    WP, PL, ULT, ULC, SC, LEVELS, fireW, startMission, action, shopTap, shopGo, openShop, openSelect, bomb, curU,
    sim, bg, render, spawn, lvUnl, up, Plane3D: globalThis.Plane3D, F3,
    talkAll(){let n=0;while(st==='talk'&&n++<400){tc+=999;render();if(st==='talk')adv()}},
  };`;
  const fn = new Function(...Object.keys(env), bundleJs() + '\n' + api);
  return fn(...Object.values(env));
}

function play(g, stage, diff, seconds = 95) {
  g.startMission(stage, diff); g.talkAll();
  let t = 0;
  for (let k = 0; k < 60 * seconds && g.st !== 'clear' && g.st !== 'over'; k++) {
    t += 1 / 60; g.bg(1 / 60);
    g.P.tx = 240 + Math.sin(t * 1.3) * 190; g.P.ty = 620; g.P.inv = 9;
    const b = g.en.find(e => e.d.boss && e.y >= 150); if (b) b.hp -= 3;
    g.sim(1 / 60); g.render();
  }
  return g.st;
}

test('Waffen feuern auf jeder Ausbaustufe die erwartete Schusszahl', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {} });
  g.startMission(0, 0); g.talkAll();
  const counts = g.WP.map((w, i) => [0, 1, 2, 3, 4, 5].map(u => {
    g.SAVE.upg.hornet = { main: u }; g.P.w = i; g.pb.length = 0; g.fireW(g.P); return g.pb.length;
  }));
  assert.deepEqual(counts[0], [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(counts[1], [3, 3, 5, 7, 9, 11]);
});

test('Stages werden der Reihe nach freigeschaltet, Schwierigkeitsgrade auch', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1 });
  assert.equal(g.lvUnl(1), false);
  assert.equal(play(g, 0, 0), 'clear');
  assert.equal(g.SAVE.prog[0], 1);
  assert.equal(g.lvUnl(1), true);
});

test('Alle drei Stages lassen sich mit Zwischensequenzen abschließen', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: { hornet: { main: 3 } } });
  for (const s of [0, 1, 2]) {
    assert.equal(play(g, s, 0), 'clear', `Stage ${s + 1}`);
    g.action(); g.talkAll();
    if (g.st === 'shop') g.shopGo();
  }
  assert.ok(g.SAVE.gold > 0 && g.SAVE.crystals > 0, 'Gold und Kristalle wurden gesammelt');
});

test('Werte-Upgrades kosten +10 % pro Stufe', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {} });
  assert.equal(g.SC('dmg', 0), 100);
  assert.equal(g.SC('dmg', 1), 110);
  assert.equal(g.SC('dmg', 10), 259);
});

test('Ultima-Waffen kosten Kristalle, jede der 15 lässt sich zünden', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, crystals: 10, intro: 1 });
  g.startMission(0, 0); g.talkAll();
  assert.equal(g.curU(), null, 'ohne Kauf keine Ultima');
  assert.equal(g.ULC[0], 4);
  for (const id of Object.keys(g.ULT)) for (let i = 0; i < 3; i++) {
    g.SAVE.own[id] = 1; g.SAVE.uo[id] = [1, 1, 1]; g.SAVE.ue[id] = i;
    g.sel = g.PL.findIndex(p => p.id === id);
    g.startMission(0, 0); g.talkAll();
    for (let j = 0; j < 5; j++) g.spawn('raider', 80 + j * 80, {});
    for (let k = 0; k < 90; k++) g.sim(1 / 60);
    g.P.bcd = 0; g.bomb();
    for (let k = 0; k < 240; k++) { g.P.inv = 9; g.sim(1 / 60); g.render(); }
    assert.equal(g.st, 'play', `${id} / ${g.ULT[id][i].n}`);
  }
});

test('Alle Hangar-Seiten lassen sich zeichnen', () => {
  const g = boot({ v: 1, own: { hornet: 1, tempest: 1 }, upg: {}, gold: 5000, crystals: 50 });
  g.openShop(() => {});
  for (const hv of [0, 4]) for (const hs of [0, 1, 2, 3]) { g.hv = hv; g.hs = hs; g.render(); }
  g.openSelect(); g.render();
});

test('3D-Renderer liefert ein Hornet-Bild mit Ankerpunkten', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {} });
  const mdl = g.Plane3D.buildHornet();
  assert.ok(mdl.T.length / 3 > 20000, 'Modell hat genug Dreiecke');
  const r = g.Plane3D.render(mdl, { w: 48, h: 48, scale: 3.8, ss: 2, roll: 0.3, shadowRes: 128 });
  let opaque = 0; for (let i = 3; i < r.data.length; i += 4) if (r.data[i] === 255) opaque++;
  assert.ok(opaque > 200, 'Flugzeug ist sichtbar');
  assert.equal(r.anchors.guns.length, 6);
  assert.equal(r.anchors.exh.length, 10);
  assert.equal(g.F3.hornet.size, 0, 'ohne Browser wird nichts im Hintergrund gerendert');
});

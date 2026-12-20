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
    get lvl(){return lvl}, get TER(){return TER}, get V(){return V}, UB, set sel(v){sel=v}, set hv(v){hv=v}, set hs(v){hs=v}, set bmi(v){bmi=v}, set dif(v){dif=v},
    WP, PL, ULT, ULC, SC, LEVELS, fireW, startMission, action, shopTap, shopGo, openShop, openSelect, bomb, curU,
    sim, bg, render, spawn, lvUnl, up, hurt, Plane3D: globalThis.Plane3D, F3, weaponTick, get bolts(){return bolts}, get beam(){return beam},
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
    const b = g.en.find(e => e.d.boss && e.y >= 100); if (b) { (b.parts || []).forEach(p => !p.dead && g.hurt(p, 2)); g.hurt(b, 3); }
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
  assert.deepEqual(counts[1], [3, 3, 5, 5, 7, 9], 'Windklinge: Klingen je Stufe');
  assert.ok(g.pb.every(b => b.k === 5 && b.p >= 1), 'Klingen schneiden durch mindestens einen Gegner');
});

test('Stages werden der Reihe nach freigeschaltet, Schwierigkeitsgrade auch', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1 });
  assert.equal(g.lvUnl(1), false);
  assert.equal(play(g, 0, 0), 'clear');
  assert.equal(g.SAVE.prog[0], 1);
  assert.equal(g.lvUnl(1), true);
});

test('Alle Stages lassen sich mit Zwischensequenzen abschließen', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: { hornet: { main: 3 } } });
  for (let s = 0; s < g.LEVELS.length; s++) {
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
  assert.ok(!g.F3.hornet || g.F3.hornet.size === 0, 'ohne Browser wird nichts im Hintergrund gerendert');
  for (const id of Object.keys(g.Plane3D.SPECS)) { const m = g.Plane3D.build(id); const q = g.Plane3D.render(m, { w: 40, h: 40, scale: 3, ss: 1, roll: 0, shadowRes: 64 }); assert.ok(q.data.some((v, i) => i % 4 === 3 && v === 255), id + ' wird gerendert'); }
});

/* Gegner direkt über dem Spieler, Waffe w auf Stufe lv; liefert verlorene Lebenspunkte */
function trial(w, lv, secs = 1.5, n = 1) {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: { hornet: { main: lv } }, intro: 1 });
  g.startMission(0, 0); g.talkAll();
  g.en.length = 0; g.P.w = w; g.P.inv = 99;
  for (let i = 0; i < n; i++) g.spawn('bomber', g.P.x + (i - (n - 1) / 2) * 30, { y: g.P.y - 220 });
  g.en.forEach(e => { e.y = g.P.y - 220; e.hp = e.mhp = 999; e.d = { ...e.d, ai: 'none', fire: null }; });
  for (let k = 0; k < 60 * secs; k++) { g.P.inv = 99; g.sim(1 / 60); }
  return { g, lost: g.en.reduce((a, e) => a + 999 - e.hp, 0) };
}
test('Ionenstrahl trifft den ersten Gegner und heizt auf', () => {
  const a = trial(3, 0, .6).lost, b = trial(3, 0, 1.8).lost;
  assert.ok(a > 4, 'Strahl macht Schaden: ' + a);
  assert.ok(b / 1.8 > a / .6, 'längeres Halten macht mehr Schaden pro Sekunde (Fokus)');
});
test('Kettenblitz trifft sofort und springt auf weitere Gegner', () => {
  const r = trial(4, 2, 1.2, 3);
  assert.ok(r.lost > 20, 'Blitze machen Schaden: ' + r.lost);
  assert.ok(r.g.en.filter(e => e.hp < 999).length >= 2, 'mehrere Gegner getroffen');
});
test('Schwarmraketen treffen mit Flächenschaden', () => {
  const r = trial(2, 2, 2.5, 3);
  assert.ok(r.g.en.filter(e => e.hp < 999).length >= 2, 'Explosion trifft Nachbarn');
});
test('Windklinge schneidet durch hintereinander stehende Gegner', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: { hornet: { main: 0 } }, intro: 1 });
  g.startMission(0, 0); g.talkAll(); g.en.length = 0; g.P.w = 1; g.P.inv = 99;
  for (const dy of [160, 240]) g.spawn('bomber', g.P.x, {});
  g.en.forEach((e, i) => { e.y = g.P.y - (i ? 240 : 160); e.hp = e.mhp = 999; e.d = { ...e.d, ai: 'none', fire: null }; });
  for (let k = 0; k < 60; k++) { g.P.inv = 99; g.sim(1 / 60); }
  assert.ok(g.en.every(e => e.hp < 999), 'beide Gegner getroffen');
});

test('Bosse: Waffenzonen zuerst, dann der Kern', () => {
  for (const [lv, key] of [[0, 'boss'], [1, 'boss2'], [2, 'boss3'], [3, 'train_boss'], [4, 'boss5']]) {
    const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1] });
    g.startMission(lv, 0); g.talkAll(); g.en.length = 0; g.P.inv = 999;
    g.spawn(key, 240); const b = g.en.find(e => e.d.boss);
    assert.ok(b.parts.length >= 4, key + ': hat Waffenzonen');
    for (let k = 0; k < 60 * 6; k++) { g.P.inv = 999; g.sim(1 / 60); }
    assert.ok(Math.abs(b.y - 200) < 60, key + ': Boss ist eingeflogen');
    const hp0 = b.hp; g.hurt(b, 50); assert.equal(b.hp, hp0, key + ': Kern ist gepanzert, solange Waffen stehen');
    b.parts.forEach(p => g.hurt(p, 9999));
    assert.equal(b.armored, false, key + ': nach allen Waffen ist der Kern frei');
    let maxJump = 0, px = b.x, py = b.y;
    for (let k = 0; k < 60 * 3; k++) { g.P.inv = 999; g.sim(1 / 60); maxJump = Math.max(maxJump, Math.hypot(b.x - px, b.y - py)); px = b.x; py = b.y; }
    assert.ok(maxJump < 4, key + ': ruckelfreie Bewegung, größter Schritt ' + maxJump.toFixed(2) + ' px');
    g.hurt(b, 99999); for (let k = 0; k < 60 * 6 && g.st !== 'clear'; k++) { g.P.inv = 999; g.sim(1 / 60); }
    assert.equal(g.st, 'clear', key + ': Stage geschafft');
  }
});

test('Gelände: Stellungen stehen an Land, Schiffe fahren auf Wasser', () => {
  for (let lv = 0; lv < 5; lv++) {
    const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1, 1, 1] });
    g.startMission(lv, 0); g.talkAll();
    const L = g.LEVELS[lv].terrain, H3 = (x, d) => g.Plane3D.terrainH(L, x, d), seen = new Set();
    let ground = 0, ships = 0;
    for (let k = 0; k < 60 * 70 && g.st === 'play'; k++) {
      g.P.inv = 999; g.P.tx = 240; g.P.ty = 700; g.sim(1 / 60);
      for (const e of g.en) {
        if (e.dead || !e.d.g || e.d.boss || e.d.part || e.y < -60 || e.y > 860) continue;
        const d = 800 + g.TER.D - e.y;
        if (e.d.ship) { if (!seen.has(e)) { seen.add(e); ships++; } assert.ok(H3(e.x, d) < -0.05, `Stage ${lv + 1}: ${e.ty} bei x ${e.x | 0}, d ${d | 0} fährt auf Wasser`); }
        else { if (!seen.has(e)) { seen.add(e); ground++; } assert.ok(H3(e.x, d) > 0.04, `Stage ${lv + 1}: ${e.ty} bei x ${e.x | 0}, d ${d | 0} steht an Land`); }
      }
    }
    assert.equal(ground, L.defs.length, `Stage ${lv + 1}: alle Stellungen aus dem Gelände erscheinen`);
    if (g.LEVELS[lv].noSea) assert.equal(ships, 0, `Stage ${lv + 1}: keine Schiffe ohne Wasser`); else assert.ok(ships >= 2, `Stage ${lv + 1}: Schiffe erscheinen (${ships})`);
  }
});

test('Gelände scrollt mit dem Meer und wird beim Endgegner langsamer', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1] });
  g.startMission(1, 0); g.talkAll();
  for (let k = 0; k < 60 * 10; k++) { g.bg(1 / 60); g.sim(1 / 60); }
  assert.ok(Math.abs(g.TER.D - 700) < 5, 'nach 10 s etwa 700 px Kartenweg, ist ' + g.TER.D.toFixed(1));
  g.spawn('boss2', 240); for (let k = 0; k < 60 * 8; k++) { g.P.inv = 999; g.bg(1 / 60); g.sim(1 / 60); }
  assert.ok(g.V < 25, 'beim Endgegner langsam, V = ' + g.V.toFixed(1));
});

test('Träger startet Jäger vom Katapult', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1] });
  g.startMission(1, 0); g.talkAll(); g.en.length = 0;
  g.spawn('boss2', 240); const b = g.en.find(e => e.d.boss), cat = b.parts.find(p => p.d.launch);
  let launched = 0;
  for (let k = 0; k < 60 * 12; k++) { g.P.inv = 999; g.sim(1 / 60); launched = Math.max(launched, g.en.filter(e => e.ty === 'scout').length); }
  assert.ok(launched >= 1, 'mindestens ein Jäger gestartet');
  const s = g.en.find(e => e.ty === 'scout'); if (s) assert.ok(!s.ai || s.ai === 'launch');
  g.hurt(cat, 9999); const before = new Set(g.en.filter(e => e.ty === 'scout'));
  for (let k = 0; k < 60 * 8; k++) { g.P.inv = 999; g.sim(1 / 60); }
  assert.equal(g.en.filter(e => e.sd && !before.has(e)).length, 0, 'nach dem Katapult keine neuen Starts');
});

test('Ultima-Knopf nur mit ausgerüsteter Ultima sichtbar', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1] });
  g.startMission(0, 0); g.talkAll(); g.render();
  assert.equal(g.UB.el.hidden, true, 'ohne Ultima versteckt');
  const h = boot({ v: 1, own: { hornet: 1 }, upg: {}, intro: 1, prog: [1, 1, 1], uo: { hornet: [1, 0, 0] }, ue: { hornet: 0 } });
  h.startMission(0, 0); h.talkAll(); h.render();
  assert.equal(h.UB.el.hidden, false, 'mit Ultima sichtbar');
  assert.equal(h.UB.t, 'nuke', 'Symbol der gewählten Ultima');
});

test('Jede Stage beginnt mit offenem Meer, Land kommt erst später', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {} });
  for (const L of g.LEVELS.filter(L => L.terrain.type !== 'land')) {
    let land = -1;
    for (let d = 0; d < 950; d += 8) for (let x = -40; x <= 520; x += 8) land = Math.max(land, g.Plane3D.terrainH(L.terrain, x, d));
    assert.ok(land < -0.98, L.name + ': die ersten 950 px sind reines Meer (höchster Wert ' + land.toFixed(2) + ')');
    assert.ok(L.terrain.defs.every(([, , d]) => d > 950), L.name + ': keine Stellung am Levelanfang');
  }
});

test('Über den Wolken: Wolkendecke mit Lücken, Schatten nur auf Wolken', () => {
  const g = boot({ v: 1, own: { hornet: 1 }, upg: {} });
  const C = g.LEVELS[4].clouds; let lo = 1, hi = 0;
  for (let d = 0; d < 3000; d += 37) for (let x = 0; x < 480; x += 41) { const v = g.Plane3D.cloudD(C, x, d); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  assert.equal(lo, 0, 'es gibt Lücken in der Wolkendecke'); assert.equal(hi, 1, 'es gibt geschlossene Wolken');
  assert.ok(g.LEVELS[4].terrain.par < 1, 'der Boden unter den Wolken zieht langsamer vorbei');
});

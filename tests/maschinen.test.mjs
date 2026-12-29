// Maschinen der zweiten Kampagne: Fliegen sie wie auf dem Datenblatt, und tun Gashebel, Klappen, Bremsen und Seitengleitflug, was sie sollen?
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ladeFlug } from '../scripts/probepilot.mjs';

const F = ladeFlug(), P = F.physik, M = F.MASCHINEN, RAD = Math.PI / 180, K = { hoch: () => 0, grund: () => 'gras', stoesst: () => 0, D: {} }, W = { w: 0, a: 0, boe: 0 }, dt = .025;
const lauf = (p, E, s) => { for (let i = 0; i < s / dt; i++) P.fliege(p, { x: 0, y: 0, ...E }, W, K, dt); return p; }, oben = (id, v, o = {}) => P.neueMaschine(id, { h: 2000, boden: 0, v, dreh: 1, ...o });
const mitMotor = Object.keys(M).filter(id => M[id].kg && M[id].ps);

test('Maschinen: Höchstfahrt wie auf dem Datenblatt, halber Hebel ist langsamer', () => {
  assert.ok(mitMotor.length > 15); for (const id of mitMotor) { const m = M[id], v = lauf(oben(id, m.vmax * .85), { gas: 1 }, 130).v; assert.ok(Math.abs(v / m.vmax - 1) < .07, `${id}: ${v * 3.6 | 0} statt ${m.vmax * 3.6 | 0} km/h`); if (P.hebel_(m)) { const h = lauf(oben(id, m.vmax * .85), { gas: .55 }, 130).v; assert.ok(h < v * .95, `${id}: halber Hebel ${h * 3.6 | 0} km/h`); } }
});
test('Maschinen: Umlaufmotoren haben keinen Gashebel, Reihenmotoren schon', () => {
  for (const id in M) { const m = M[id]; if (m.motor === 'umlauf') assert.ok(!P.hebel_(m), id); if (m.kg && m.ps) assert.ok(P.hebel_(m), id); }
});
test('Maschinen: Klappen machen langsamer, Radbremsen halten früher an', () => {
  for (const id of mitMotor) { const m = M[id]; if (m.see) continue; if (m.kl) assert.ok(P.vsJetzt({ m, kl: 1 }) < P.vsJetzt({ m, kl: 0 }) * .97, id);
    const rollt = br => { const p = P.neueMaschine(id, { v: P.vsJetzt({ m, kl: 0 }) }); p.strecke = 0; for (let i = 0; i < 6000 && (p.rollt > .5 || i < 9); i++) P.fliege(p, { x: 0, y: .6, gas: 0, brems: br }, W, K, dt); return p; }; if (!P.bremst_(m)) continue; const a = rollt(1), b = rollt(0); assert.ok(a.strecke < b.strecke * .9, `${id}: ${a.strecke | 0} m mit, ${b.strecke | 0} m ohne Bremse`); assert.ok(!a.bruch, id + ' überschlägt sich mit gezogenem Knüppel'); }
});
test('Maschinen: Sturzflugbremse, Störklappen und Seitengleitflug bremsen in der Luft', () => {
  for (const id in M) { const m = M[id]; if (m.sb) { const st = b => lauf(oben(id, m.vmax * .8), { sturzb: b, y: -.35, gas: 0 }, 9); const a = st(1), b = st(0); assert.ok(a.v < b.v * .95, `${id}: ${a.v * 3.6 | 0} und ${b.v * 3.6 | 0} km/h`); }
    if (P.kannslip_(m)) { const gl = s => { const p = oben(id, m.vs * 1.5); return lauf(p, { slip: s, gas: 0 }, 30).h; }; assert.ok(gl(1) < gl(0) - 8, `${id}: Seitengleitflug bringt nichts`); } }
});

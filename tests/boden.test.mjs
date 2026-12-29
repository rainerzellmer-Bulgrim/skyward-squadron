// Einsätze zu Fuß (src/k2/boden): Karte und Drehbuch prüfen, ohne Bild durchspielen, Zwischenstand laden.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ladeBoden, versuch, schleiche, wrackgang, WEISEN, SCHLEICHEN, WRACK, ACHSEL, LAGEN, lage } from '../scripts/probespieler.mjs';

const K = ladeBoden(), F = K.boden, szeneVon = id => Object.values(K.SZ).find(s => new RegExp(`^! ${id}$`, 'm').test(s.t)), LEER = { sx: 0, sy: 0 };

test('Zu Fuß: Drehbuch, Funde und Wege sind in sich stimmig', () => {
  for (const D of Object.values(F.EINSAETZE)) {
    const S = F.neuerEinsatz(D, 1), k = S.karte, frei = (x, y, was) => assert.ok(!k.fest(x, y) && k.stoff(x, y) !== F.STOFF.draht, `${was} liegt frei (${x}, ${y})`), marken = new Set(D.ablauf.map(q => q.id)), geben = new Set();
    for (const [n, t] of Object.entries(D.szenen)) for (const o of K.liesText(t.replace(/§\w+/g, '1')).ops) { if (o.k === 'wahl') for (const q of o.o) for (const w of (q.e || '').split(',')) if (w.trim()) geben.add(w.trim()); if (o.k === 'dann') geben.add(o.e.trim()); if (o.k === 'bild') assert.deepEqual(K.pruefeBild(o.t), [], n); }
    if (D.fuer) for (const h of [0, 1]) for (const w of [0, 1]) for (const m in D.fuer({ hat: () => h, wenn: () => w })) geben.add(m);
    frei(D.held.x, D.held.y, 'Hannes'); for (const q of [D.egon, D.mit]) if (q) frei(q.x, q.y, 'Begleiter'); for (const q of D.dinge) { frei(q.x, q.y, q.art); if (q.wenn) assert.ok(geben.has(q.wenn.split(' ')[1]), q.wenn); }
    for (const [n, l] of Object.entries(D.trupps)) for (const m of l) { assert.ok(F.WAFFE[m.waffe], m.waffe); if (!m.liegt && m.y < k.h - 20 && m.x < k.w - 20) frei(m.x, m.y, n); for (const [x, y] of m.pfad || []) frei(x, y, n); }
    for (const q of D.ablauf) for (const t of q.tu) if (t.startsWith('merk ')) geben.add(t.split(' ')[1]);
    if (D.wagen) for (const m of ['halt_', 'husten_', 'spiegel_', 'neben_', 'vorbei_']) geben.add(m); // setzt der Wagen selbst
    for (const q of D.arbeit || []) if (q.b === 'horchen' || q.klopf) geben.add('klopf_' + q.id);
    for (const q of D.ladung?.ziele || []) if (q.klopf) geben.add('klopf_' + q.id);
    if (D.mob44) for (const m of ['mob_heil', 'mob_schlimm', 'mob_viele']) geben.add(m); // setzt „mobzaehlt“
    if (D.haus44) for (const m of ['fund_', 'fund2_', 'haus_matz', 'haus_alle', 'haus_viele', 'haus_wenige']) geben.add(m); // setzt „hauszaehlt“
    if (D.weg44) for (const m of ['alle_', 'manche_', 'keiner_', 'fiel_']) geben.add(m); // setzt „wegzaehlt“
    for (const m of String(D.bericht || '').matchAll(/\bw\.(\w+) = 1/g)) geben.add(m[1]);
    for (const q of D.ablauf) { for (const c of q.wann) { const [w, a] = c.split(' '); if (w === 'seit') assert.ok(marken.has(a), c); if (w === 'merk') assert.ok(geben.has(a), c); }
      for (const t of q.tu) { const [w, a] = t.split(' '); if (w === 'rein') assert.ok(D.trupps[a], t); if (w === 'blatt') assert.ok(D.szenen[a], t); if (w === 'tipp' && !t.includes(' ', 5)) assert.equal(D.tipps[a]?.length, 2, t); } }
    /* Jede Bedingung und jede Anweisung ist dem Drehbuch bekannt: einmal alles auslösen */
    const alles = { ...D, ablauf: D.ablauf.map(q => ({ ...q, tu: q.tu.filter(t => !/^(blatt|aus)/.test(t)) })) }, T = F.neuerEinsatz(alles, 1); F.tick(T, LEER, .02); for (const q of alles.ablauf) q.wann = []; F.tick(T, LEER, .02); assert.equal(Object.keys(T.war).length, D.ablauf.length);
  }
});

test('Zu Fuß: Was ein Einsatz meldet, kennt die Akte, und jeder Ausgang hat dort seine Marke', () => {
  for (const id in F.EINSAETZE) {
    const E = K.EINS[id], T = K.liesText(szeneVon(id).t), kennt = E.meldet.split(' '), aus = new Set(F.EINSAETZE[id].ausgaenge); assert.ok(aus.size > 1); for (const a of aus) assert.ok(a in T.marke, a); for (const d of F.EINSAETZE[id].ablauf) for (const t of d.tu) if (t.startsWith('aus ')) assert.ok(aus.has(t.slice(4)), t); for (const z of E.raffer) assert.ok(aus.has(z.aus), z.aus); assert.ok(T.ops.some(o => o.k === 'einsatz' && o.e === id)); for (const f of kennt) assert.ok(K.FAKTEN[f], f);
    if (id !== 'niemandsland') continue;
    for (const wie of aus) for (const blut of [80, 10]) { const S = F.neuerEinsatz(F.EINSAETZE[id], 1); Object.assign(S.w, { nl_wasser: 1, nl_laut: 1, wehrlos: 1 }); S.egon.blut = blut; S.held.wunden = 3; const b = F.bericht(S, wie), da = Object.keys(b.w).filter(f => K.FAKTEN[f]); assert.ok(da.every(f => kennt.includes(f)), da.join(' ')); assert.equal(da.includes('nl_bein'), wie === 'heim' && blut > 40); assert.equal(da.includes('nl_beinab'), wie === 'heim' && blut < 40); assert.equal(da.includes('nl_egonweg'), wie === 'allein'); }
  }
});

test('Zu Fuß: Vom Wrack zum Graben führt ein Weg ohne Drahtschere, und er führt durch die Gassen', () => {
  const D = F.EINSAETZE.niemandsland, weg = zu => { const k = new F.Karte(D.karte), n = k.nx, da = new Uint8Array(k.Z.length), o = [k.zelle(D.held.x, D.held.y)]; da[o[0]] = 1; for (const [x, y, r] of zu) k.kreis(x, y, r, i => { k.F[i] = 1; });
    while (o.length) { const p = o.pop(); if (p < n * 40) return true; for (const q of [p - 1, p + 1, p - n, p + n]) if (q >= 0 && q < da.length && !da[q] && !k.F[q] && k.M[q] !== F.STOFF.draht) { da[q] = 1; o.push(q); } } return false; };
  assert.ok(weg([])); for (const q of D.karte.draht) for (const [x, r] of q.luecke) { const y = q.p.reduce((a, p) => a + p[1], 0) / q.p.length; assert.ok(!weg([[x, y, r + 22]]), 'Gasse bei ' + x); }
});

test('Zu Fuß: Niemandsland ist leise und kämpfend zu schaffen, stur geradeaus nicht', () => {
  const lauf = n => Array.from({ length: 6 }, (_, i) => versuch(F, { ...WEISEN[n], saat: 311 * (i + 1) })), heim = l => l.filter(r => r.aus === 'heim');
  for (const n of ['leise', 'vorsichtig', 'mg']) { const l = lauf(n), h = heim(l); assert.ok(h.length >= 4, `${n}: ${h.length} von 6 kommen heim (${l.map(r => r.aus)})`); for (const r of h) assert.ok(r.zeit > 90 && r.zeit < 420, `${n}: ${r.zeit | 0} s`); }
  assert.ok(lauf('leise').every(r => r.schuesse === 0)); assert.equal(heim(lauf('stur')).length, 0, 'wer nie in Deckung geht, wird gefangen');
});

test('Zu Fuß: Ein Zwischenstand geht genauso weiter wie der laufende Einsatz', () => {
  let txt = '', gleich = 0; const { S } = versuch(F, { ...WEISEN.mg, saat: 5, bis: 130 }); S.szene = ''; txt = F.sichere(S); const T = F.lade(S.D, txt); assert.equal(F.sichere(T), txt); assert.ok(S.neu.length > 0, 'Einschläge gehören dazu');
  for (let i = 0; i < S.karte.Z.length; i += 7) if (Math.abs(S.karte.Z[i] - T.karte.Z[i]) < 1e-4) gleich++; assert.equal(gleich, Math.ceil(S.karte.Z.length / 7), 'dasselbe Gelände');
  for (let i = 0; i < 300; i++) for (const q of [S, T]) F.tick(q, { sx: .2, sy: -.4, zielt: i % 90 > 40, za: -1, schuss: i % 90 === 80 }, 1 / 30); assert.equal(F.sichere(T), F.sichere(S));
});

test('Zu Fuß: Im Trichter ist man sicher, auf dem Feld nicht', () => {
  const D = F.EINSAETZE.niemandsland, k = new F.Karte(D.karte), [x, y] = D.karte.trichter.find(t => t[1] === 1500), auge = k.z(x, y - 190) + 22;
  assert.ok(!k.frei(x, y - 190, auge, x, y, k.z(x, y) + F.HOCH.liegt), 'liegend im Trichter verdeckt'); assert.ok(k.frei(x, y - 190, auge, x, y - 90, k.z(x, y - 90) + F.HOCH.steht), 'stehend davor zu sehen');
});

test('Zu Fuß: Durch den Hafen von Goole kommt man leise und mit offenen Augen, wer nur rennt, wird gefasst', () => {
  const lauf = n => Array.from({ length: 5 }, (_, i) => schleiche(F, { ...SCHLEICHEN[n], saat: 211 * (i + 1) }));
  for (const n of ['ruhig', 'planke', 'gesagt']) { const l = lauf(n), h = l.filter(r => r.aus === 'heim'); assert.ok(h.length >= 4, `${n}: ${l.map(r => r.aus)}`); for (const r of h) assert.ok(r.zeit > 80 && r.zeit < 420, `${n}: ${r.zeit | 0} s`); }
  const g = lauf('gesagt').find(r => r.aus === 'heim').S.w; assert.ok(g.goole_gesagt && g.goole_stellt && !g.goole_verschwiegen); const p = lauf('ruhig').find(r => r.aus === 'heim'); assert.ok(p.S.w.goole_gesagt || p.S.w.goole_verschwiegen, 'Tiedens fragt spätestens am Kai');
  assert.equal(lauf('stur').filter(r => r.aus === 'heim').length, 0);
});

test('Zu Fuß: Die Wächter im Hafen finden ihre Wege, und geschossen wird dort nicht', () => {
  const D = F.EINSAETZE.goole, k = new F.Karte(D.karte);
  for (const [n, l] of Object.entries(D.trupps)) for (const m of l) if (m.pfad) m.pfad.forEach(([x, y], i) => { const [a, b] = m.pfad[(i + 1) % m.pfad.length], z = Math.ceil(Math.hypot(a - x, b - y) / 6); for (let j = 0; j <= z; j++) { const X = x + (a - x) * j / z, Y = y + (b - y) * j / z; assert.ok(!k.fest(X, Y), `${n}: Weg versperrt bei ${X | 0}, ${Y | 0}`); } });
  const S = schleiche(F, { ...SCHLEICHEN.stur, saat: 3 }).S; assert.equal(S.schuesse, 0); assert.equal(S.held.wunden, 0);
});

test('Zu Fuß: Zum Wrack und zurück kommt, wer liegt, wenn es hell wird, und arbeitet, wenn die Batterie schießt', () => {
  const lauf = n => Array.from({ length: 5 }, (_, i) => wrackgang(F, { ...WRACK[n], saat: 211 * (i + 1) }));
  for (const [n, merk, nicht] of [['hilfe', 'nummer_hilfe', 'nummer_fang'], ['selbst', 'nummer_lassen', 'nummer_hilfe'], ['fang', 'nummer_fang', 'nummer_hilfe'], ['ansehen', 'nummer_splitter', 'nummer_fang']]) { const l = lauf(n), h = l.filter(r => r.aus === 'heim'); assert.ok(h.length >= 4, `${n}: ${l.map(r => r.aus)}`); for (const r of h) { assert.ok(r.zeit > 90 && r.zeit < 420, `${n}: ${r.zeit | 0} s`); const w = F.bericht(r.S, 'heim').w; assert.ok(w.nummer && w[merk] && !w[nicht], n); } }
  assert.equal(lauf('laut').filter(r => r.aus === 'heim').length, 0, 'wer nur rennt und schneidet, wird gefangen');
});

test('Zu Fuß: Durch Berlin kommt man über die Höfe, an der Hand des Vaters oder im Umzug, nur nicht geradeaus', () => {
  const lauf = (n, z = 3) => Array.from({ length: z }, (_, i) => schleiche(F, { ...ACHSEL[n], ein: 'achsel', bis: 700, saat: 211 * (i + 1) }));
  for (const [n, merk] of [['hoefe', 'achsel_dran'], ['vater', 'achsel_vater'], ['naht', 'achselstuecke'], ['junge', 'achsel_junge'], ['umzug', '']]) { const h = lauf(n).filter(r => r.aus === 'heim'); assert.ok(h.length >= 2, `${n}: ${h.length} von 3`); for (const r of h) { if (merk) assert.ok(F.bericht(r.S, 'heim').w[merk], `${n}: ${merk}`); assert.equal(r.S.schuesse, 0); } }
  assert.equal(lauf('stur').filter(r => r.aus === 'heim').length, 0);
});

/* Ein Test je Einsatz, damit man sie einzeln und nebeneinander laufen lassen kann: --test-name-pattern="Wege: mob" */
const laufL = (k, n) => Array.from({ length: 3 }, (_, i) => lage(F, { ...LAGEN[k][n], saat: 211 * (i + 1) }));
for (const [k, l] of Object.entries(LAGEN)) test(`Zu Fuß, Wege: ${k} ist auf jedem Weg zu schaffen, nur nicht blindlings`, () => {
  for (const [n, o] of Object.entries(l)) { const a = laufL(k, n).map(q => q.aus); if (o.offen) assert.ok(a.every(q => q !== 'zeit'), `${k} ${n}: ${a}`); else if (o.soll) assert.ok(a.filter(q => q === o.soll).length >= 2, `${k} ${n}: ${a}`); else assert.ok(!a.some(q => ['tuer', 'dach', 'wald', 'heim', 'tisch', 'laken', 'bahn', 'zug', 'allein', 'lebt'].includes(q)), `${k} ${n}: ${a}`); }
});
test('Zu Fuß: Im Dorf wird gewarnt, am Odeonsplatz reichen zwei Binden für zwei Leute', () => {
  const d = laufL('dorf', 'links')[0]; assert.ok(d.heil >= 3 && F.bericht(d.S, 'wald').w.dorf_gewarnt); const m = laufL('minute', 'junge')[0].S; assert.ok(m.w.odeon_junge && m.w.odeon_polizist && m.w.odeon_fahne && !m.w.goering_geholfen, 'zwei Binden, zwei Leute'); assert.equal(m.held.kohle, 0);
});

test('Zu Fuß: Wer an den Fenstern liegt, wird nicht getroffen, wer steht, schon', () => {
  const D = F.EINSAETZE.hundert, steh = liegt => { const S = F.neuerEinsatz(D, 4); S.held.x = 500; S.held.y = 1500; for (let i = 0; i < 240 && !S.aus; i++) { S.szene = ''; F.tick(S, { ...LEER, runter: liegt && i === 0 }, 1 / 30); } return S.held.wunden; };
  assert.equal(steh(1), 0); assert.ok(steh(0) > 0);
});

test('Im Wagen: Ein platter Reifen lässt sich im Stand wechseln, aber nur einmal', () => {
  const S = F.neuerEinsatz(F.EINSAETZE.glas, 4), W = S.wa, lauf = (E, n) => { for (let i = 0; i < n && !S.aus; i++) { S.szene = ''; F.tick(S, { ...LEER, ...(i ? {} : E) }, 1 / 30); } };
  assert.equal(F.arbeitHier(S), null); W.platt = 1; W.reif = 0; assert.equal(F.arbeitHier(S).knopf, 'RAD WECHSELN');
  lauf({ arbeit: 1 }, 330); assert.equal(W.platt, 0); assert.ok(W.reif > .5); assert.equal(W.ersatz, 0); W.platt = 1; assert.equal(F.arbeitHier(S), null);
});

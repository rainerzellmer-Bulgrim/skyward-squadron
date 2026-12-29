/* ===== ZU FUSS: Gegner =====
   Jeder Gegner sieht und hört für sich. merk (0 bis 1) füllt sich: ab .35 horcht er und geht nachsehen, bei 1 gibt er Alarm, und sein Trupp weiß Bescheid.
   zustand: weg (geht seinen Weg), wacht (liegt auf Posten), horch, such, kampf, flieht, haende.
   Im Kampf sucht er Deckung in einem Trichter, richtet sich zum Schießen auf und duckt sich wieder; einer geht vor, während die anderen schießen.
   Vorbeischüsse drücken ihn zu Boden (druck). Fallen Kameraden, sinkt der Mut: Dann läuft er weg oder hebt die Hände. */
const TEMPO = { weg: 33, such: 30, vor: 78, renn: 98, kriech: 26, jagd: 85 };
const ruf = (S, e, t) => { if (S.t - (S.rufT || -9) < 1.3 || !da(e)) return; S.rufT = S.t; S.rufe.push({ wer: e.id, t, zeit: S.t, d: 1.3 + t.length * .05 }); };
const eines = (S, k) => { const l = S.D.rufen?.[k] || RUFE[k]; return l[zuf(S) * l.length | 0]; };
const RUFE = { horch: ['Hear that?', 'What was that?', 'Quiet!'], alarm: ['There! Jerry!', 'Over there!', 'There they are!'], bombe: ['Bomb!'], verloren: ['Lost him.', 'Where did he go?'], laden: ['Loading!', 'New drum!'], vor: ['Cover me!', 'Going round!'], unten: ['Keep down!', 'Christ!'], haende: ['Don’t shoot!', 'Kamerad! Kamerad!'], weg: ['Back! Get back!'], egon: ['Here’s one!'] };

function hoert(S, e, x, y, art, st) {
  if (!da(e) || e.fried || ['flieht', 'haende', 'kampf'].includes(e.zustand) || S.D.ohne && art !== 'stein' && inMenge(S, S.held)) return;
  const nah = Math.hypot(e.x - x, e.y - y); if (art === 'schuss' || art === 'knall') { if (nah < 430) return alarm(S, e, x + zuf2(S) * 60, y + zuf2(S) * 60); e.merk = Math.max(e.merk, .5); } else if (art === 'stein') { e.merk = klemm(e.merk + .1, .5, .7); e.schau = 1; return horch(S, e, x, y); } else e.merk = Math.min(.95, e.merk + .1 + .34 * st);
  if (e.merk > .35) horch(S, e, x + zuf2(S) * 34, y + zuf2(S) * 34); if (e.bleibt && e.merk > .7) meldet(S, e, x, y);
}
/* Ein Horchposten, der etwas gehört hat, bleibt in seinem Loch: Er schießt Licht und schickt die Streife hin */
function meldet(S, e, x, y) {
  if (S.t - (S.gemeldet ?? -99) < 7) return; S.gemeldet = S.t; S.meldungen = (S.meldungen || 0) + 1; S.lt = Math.min(S.lt, .5); S.rufT = -9; ruf(S, e, eines(S, 'alarm'));
  for (const g of S.leute) if (g.ki && da(g) && !g.bleibt && !g.fried && abst(g, e) < 800 && !['kampf', 'flieht', 'haende'].includes(g.zustand)) { g.merk = Math.max(g.merk, .6); g.schau = 1; horch(S, g, x + zuf2(S) * 60, y + zuf2(S) * 60); }
}
function horch(S, e, x, y) { if (e.zustand === 'kampf') return; e.ziel = { x, y }; if (e.zustand === 'horch' || e.zustand === 'such') { e.seit = Math.min(e.seit, 1); return; } e.alt = e.zustand; e.zustand = 'horch'; e.seit = 0; fx(S, 'horcht', e.x, e.y, { wer: e.id }); if (zuf(S) < .6) ruf(S, e, eines(S, 'horch')); }
function alarm(S, e, x, y, wen = 'held') {
  const T = S.trupps[e.trupp] ??= {}, neu = !(T.t > S.t - 12); Object.assign(T, { x, y, t: S.t, wen });
  for (const g of S.leute) if (g.ki && da(g) && g.trupp === e.trupp && (g === e || abst(g, e) < 380) && !['kampf', 'flieht', 'haende'].includes(g.zustand)) { g.alt = g.zustand === 'horch' || g.zustand === 'such' ? g.alt : g.zustand; g.zustand = 'kampf'; g.warte = (g === e ? .35 : .6) + zuf(S) * .7; g.merk = 1; g.deckung = null; g.zt = 0; }
  if (neu) { S.alarme++; ruf(S, e, eines(S, 'alarm')); fx(S, 'alarm', e.x, e.y, { wer: e.id }); regie(S, 'alarm'); if (S.D.ohne) for (const g of S.leute) if (g.ki && da(g) && !g.fried && g.trupp !== e.trupp && abst(g, e) < 420) { g.merk = Math.max(g.merk, .6); horch(S, g, x, y); } }
}
/* Mitten unter Leuten mit deckt: 1 (Umzug, Schlange) fällt einer nicht auf, solange er weder rennt noch kriecht */
const inMenge = (S, m) => { if (m.v > 65 || m.lage === 'liegt') return false; const [soll, weit] = S.D.menge || [3, 58]; let n = 0; for (const g of S.leute) if (g.deckt && da(g) && abst(g, m) < weit && ++n >= soll) return true; return false; };
/* Wie schnell e den m bemerkt, je Sekunde */
function bemerkt(S, e, m) {
  const d = abst(e, m); if (d > 470 || S.D.ohne && d > 12 && inMenge(S, m)) return 0; const w = Math.abs(winkel(Math.atan2(m.y - e.y, m.x - e.x) - e.a)), k = w < .95 ? 1 : w < 1.6 ? .35 : d < 46 ? .5 : 0; if (!k || !sieht(S, e, m)) return 0;
  const f = klemm(1.25 - d / (95 + 430 * (m.licht || 0)), 0, 1.1) * (S.D.schattig && unterLaub(S, m) ? S.D.schattig : 1) * (S.ka && imKeller(S, m) ? .3 : 1); if (S.D.tarn) return (S.D.scharf || 1) * (e.wach || 1) * 2.2 * (m.auffaellig || 0) * f * k * (d < 80 ? 1 + (80 - d) / 40 : 1) + (d < 40 ? 2.2 * k : 0); return 2.5 * (m.auffaellig || 0) * f * k + (d < 34 ? 1.8 * k : 0);
}
function deckungFuer(S, e, z, vor) {
  let b = null, bw = 1e9; const soll = vor ? 105 : 190, zz = S.karte.z(z.x, z.y) + 20;
  for (const [x, y, r, t] of S.karte.trichter) { if (r < 20 || t < 8 || x < 30 || x > S.karte.w - 30) continue; const d = Math.hypot(x - e.x, y - e.y); if (d > (vor ? 240 : 190)) continue; const a = Math.atan2(z.y - y, z.x - x), X = x + Math.cos(a) * r * .55, Y = y + Math.sin(a) * r * .55, dz = Math.hypot(z.x - X, z.y - Y); if (dz < 62 || S.karte.fest(X, Y) || S.karte.stoff(X, Y) === STOFF.eis) continue;
    const w = d + Math.abs(dz - soll) * .8 + zuf(S) * 36 + (S.karte.frei(z.x, z.y, zz, X, Y, S.karte.z(X, Y) + 6) ? 70 : 0) + (S.leute.some(g => g.ki && g !== e && da(g) && g.deckung && Math.hypot(g.deckung.x - X, g.deckung.y - Y) < 30) ? 90 : 0); if (w < bw) { bw = w; b = { x: X, y: Y }; } }
  return b || { x: e.x, y: e.y };
}
function lauf(S, e, x, y, v, dt) { // auf (x, y) zu, um Festes und Draht herum
  const d = Math.hypot(x - e.x, y - e.y); if (d < 7) { e.v *= .7; return true; } let a = Math.atan2(y - e.y, x - e.x), K = S.karte; if (e.um && S.t < e.um[1]) a += e.um[0];
  else for (const o of [0, .6, -.6, 1.2, -1.2]) { const X = e.x + Math.cos(a + o) * 16, Y = e.y + Math.sin(a + o) * 16; if (!K.fest(X, Y) && K.stoff(X, Y) !== STOFF.draht) { if (o) e.um = [o, S.t + .5]; a += o; break; } }
  drehe(e, a, dt, 6); bewege(S, e, Math.cos(a) * v, Math.sin(a) * v, dt); return false;
}
function gegnerTick(S, e, dt) {
  if (e.volk) return volkTick(S, e, dt);
  if (e.ziege) return ziegeTick(S, e, dt); if (e.kuh) return kuhTick(S, e, dt);
  const h = S.held, g = S.egon, W = WAFFE[e.waffe], K = S.karte, frie = S.D.ohne, [HO, LAGE] = frie && !e.bleibt ? [24, 'steht'] : [15, 'kniet'], fix = e.fix && (!frie || e.bleibt); e.druck = Math.max(0, e.druck - dt * .24); e.takt = Math.max(0, (e.takt || 0) - dt); e.warte = Math.max(0, (e.warte || 0) - dt); e.seit = (e.seit || 0) + dt; let ho = 24, lage = 'steht';
  /* Was der Spieler von ihm sieht: Hannes oder Egon haben ihn im Blick, und es ist hell oder nah genug */
  e.licht = hell(S, e.x, e.y, boden(S, e) + e.hoch * .8); const siehtMich = m => { const d = abst(m, e); return d < 105 + 640 * e.licht && K.frei(m.x, m.y, auge(S, m) + (m === h && !m.zielt ? 3 : 0), e.x, e.y, boden(S, e) + e.hoch * .9); }, s = !h.tot && (e.fried ? abst(h, e) < (e.seh || (S.D.tag && !S.w.nacht_ ? 900 : 210)) : siehtMich(h)) || g.da && !g.fort && !h.zieht && siehtMich(g); e.sicht = klemm(e.sicht + (s ? dt * 6 : -dt * 2.2), 0, 1); if (s) e.gemerkt = S.t;
  if (e.liegt) { e.v = 0; e.lage = 'liegt'; e.hoch += (6 - e.hoch) * Math.min(1, dt * 7); return; }
  if (e.spitzel && e.zustand !== 'kampf') return spitzelTick(S, e, dt);
  if (e.zustand === 'flieht') { const auf = S.D.flucht ? -1 : 1, a = Math.atan2(e.y - h.y + 260 * auf, e.x - h.x), x = klemm(e.x + Math.cos(a) * 90, 30, K.w - 30); lauf(S, e, x, e.y + Math.sin(a) * 90 + 30 * auf, TEMPO.renn, dt); if (e.y > K.h - 40 || auf < 0 && e.y < (e.bisy || 40) || abst(e, h) > 560 && e.sicht < .1) { e.fort = 1; regie(S, 'weg'); } e.hoch += (24 - e.hoch) * Math.min(1, dt * 8); e.lage = 'steht'; return; }
  if (e.zustand === 'haende') { e.v = 0; e.lage = 'kniet'; e.hoch += (17 - e.hoch) * Math.min(1, dt * 8); drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 3); if (e.seit > 4 && (abst(e, h) > 190 || e.seit > 14)) { e.zustand = 'flieht'; S.verschont++; } return; }
  /* Handgranate in der Nähe: weg da */
  const b = S.bomben.find(b => b.art === 'mills' && b.liegt && b.t > .75 && Math.hypot(b.x - e.x, b.y - e.y) < 90); if (b && !e.fix) { if (!b.gerufen) { b.gerufen = 1; S.rufT = -9; ruf(S, e, 'Bomb!'); } const a = Math.atan2(e.y - b.y, e.x - b.x); lauf(S, e, e.x + Math.cos(a) * 60, e.y + Math.sin(a) * 60, TEMPO.renn, dt); e.lage = 'steht'; e.hoch += (20 - e.hoch) * Math.min(1, dt * 8); e.merk = 1; return; }
  /* Mut */
  if (e.mut < .36 && e.zustand === 'kampf') { if (abst(e, h) < 170 && e.sicht > .5 && zuf(S) < .7) { e.zustand = 'haende'; e.seit = 0; S.rufT = -9; ruf(S, e, eines(S, 'haende')); regie(S, 'haende'); } else { e.zustand = 'flieht'; ruf(S, e, eines(S, 'weg')); } S.geflohen++; return; }
  e.mut = Math.min(1, e.mut + dt * .008);
  /* Sehen */
  if (!e.fried && (e.warte <= 0 || e.zustand !== 'kampf')) { let r = h.tot ? 0 : bemerkt(S, e, h), wen = h; if (g.da && !g.fort) { const q = bemerkt(S, e, g) * (g.feuert ? 2 : .8); if (q > r) { r = q; wen = g; } } if (S.kam && !S.lf) for (const p of S.kam) if (!p.aus && !p.fort) { const q = bemerkt(S, e, { ...p, auffaellig: .55, licht: .8 }) * .9; if (q > r) { r = q; wen = p; } } if (S.gspur) for (const p of gaeste(S)) if (abst(p, e) < 420) { const q = bemerkt(S, e, p); if (q > r) { r = q; wen = p; } } if (S.ba && (e.nr + (S.t * 10 | 0)) % 2) for (const p of S.ba.l) if (!p.fort && !p.bleibt && abst(p, e) < 300) { const q = bemerkt(S, e, p); if (q > r) { r = q; wen = p; } }
    if (e.zustand === 'kampf') { if (r > (frie ? S.D.tarn ? .3 : .45 : .05)) { Object.assign(S.trupps[e.trupp], { x: wen.x, y: wen.y, t: S.t, wen: wen.id }); e.sah = S.t; } }
    else { e.merk = klemm(e.merk + (r > (frie ? .08 : .03) ? r * dt : -dt * .09), 0, 1); e.schaut = r; if (e.merk >= 1) { if (S.ba && bandFragt(S, e)) return; return alarm(S, e, wen.x, wen.y, wen.id); } if (e.merk > .42 && r > .03) horch(S, e, wen.x + zuf2(S) * 20, wen.y + zuf2(S) * 20); } }
  const licht = leuchtet(S);
  switch (e.zustand) {
    case 'weg': { if (licht && !e.fix) { e.v *= .8; ho = 6; lage = 'liegt'; break; } const p = e.pfad?.[e.pi || 0]; if (!p && e.geht) { e.fort = 1; break; } if (!p) { e.zustand = 'wacht'; e.a0 = e.a; break; } if (e.rast > 0) { e.rast -= dt; e.v *= .8; ho = HO; lage = LAGE; drehe(e, (e.a0 ?? e.a) + Math.sin(S.t * .9 + e.nr) * .9, dt, 1.6); break; } ho = frie ? 24 : 20; if (lauf(S, e, p[0] + (S.D.tarn || e.fried ? 0 : (e.nr % 3 - 1) * 26), p[1] + (S.D.tarn || e.fried ? 0 : (e.nr * 7 % 3 - 1) * 20), TEMPO.weg * (p[3] || 1), dt)) { e.a0 = e.a; e.rast = p[2] ?? 1.2; e.pi = (e.pi || 0) + 1; if (e.pi >= e.pfad.length) e.pi = e.rund ? 0 : e.pfad.length; } break; }
    case 'wacht': ho = e.tief ? 6 : HO; lage = e.tief ? 'liegt' : LAGE; if (frie && e.fix && Math.hypot(e.posten[0] - e.x, e.posten[1] - e.y) > 9) { lauf(S, e, ...e.posten, TEMPO.weg, dt); break; } e.v *= .8; drehe(e, (e.a0 ??= e.a) + Math.sin(S.t * .55 + e.nr * 2) * (e.schwenk ?? .75), dt, 1.4); if (e.pfad && e.pi < e.pfad.length) e.zustand = 'weg'; break;
    case 'horch': e.v *= .8; ho = HO; lage = LAGE; drehe(e, Math.atan2(e.ziel.y - e.y, e.ziel.x - e.x), dt, 3.4); if (e.seit > 2 + e.nr % 3 * .5) { e.zustand = fix || e.merk < .3 && !e.schau ? e.alt || 'weg' : 'such'; e.schau = 0; e.seit = 0; } break;
    case 'such': if (licht) { ho = 6; lage = 'liegt'; e.v *= .8; break; } ho = 20; if (Math.hypot(e.ziel.x - e.x, e.ziel.y - e.y) < 26) { e.v *= .8; ho = HO; lage = LAGE; drehe(e, e.a + Math.sin(S.t * 2 + e.nr) * 2, dt, 2); e.dort = (e.dort || 0) + dt; if (e.dort > 3.2) { e.dort = 0; e.merk = Math.min(e.merk, .2); e.zustand = e.alt || 'weg'; } } else lauf(S, e, e.ziel.x, e.ziel.y, TEMPO.such, dt); if (e.seit > (S.D.tarn ? 13 : 17)) { e.zustand = e.alt || 'weg'; e.merk = .1; } break;
    case 'kampf': [ho, lage] = S.D.ohne ? jagd(S, e, dt) : kampf(S, e, dt, W); break;
  }
  /* Der Verwundete liegt allein da: Wer ihn findet, nimmt ihn mit */
  if (g.da && !g.fort && !h.zieht && !g.feuert && e.zustand !== 'kampf' && abst(e, g) < 30) { g.fund = (g.fund || 0) + dt; if (g.fund > 1.6) { g.fort = 1; S.rufT = -9; ruf(S, e, RUFE.egon[0]); regie(S, 'egonweg'); } }
  e.lage = lage; e.hoch += (ho - e.hoch) * Math.min(1, dt * 7);
}
/* Ohne Waffen: Er läuft dorthin, wo er dich zuletzt gesehen hat. Wer ihm aus den Augen kommt, ist ihn nach ein paar Sekunden los */
function jagd(S, e, dt) {
  const T = S.trupps[e.trupp], h = S.held, d = abst(e, h), a = Math.atan2(T.y - e.y, T.x - e.x); const [go, gu] = [S.D.grenze || 0].flat().length > 1 ? S.D.grenze : [-1, S.D.grenze || 1e9]; if (h.y > gu && e.y > gu - 40 || h.y < go && e.y < go + 40) { e.zustand = e.alt || 'weg'; e.merk = 0; ruf(S, e, eines(S, 'weg')); return [24, 'steht']; } /* weiter wagt er sich nicht */
  if (d < 21 && S.karte.frei(e.x, e.y, auge(S, e), h.x, h.y, boden(S, h) + h.hoch)) { S.aus = S.D.fang || 'gefasst'; fx(S, 'gefasst', h.x, h.y); return [24, 'steht']; }
  /* Wer aus dem Gefolge erwischt wird, den bringt er zurück */
  if (S.gspur) for (const p of gaeste(S)) if (abst(e, p) < 21) { p.fort = 1; S.verloren++; fx(S, 'gefasst', p.x, p.y); regie(S, 'verloren'); e.zustand = 'weg'; e.merk = 0; e.warte = 5; return [24, 'steht']; }
  if (e.schiesst && d > 70 && d < 420 && S.t - T.t < .4 && e.warte <= 0 && (e.zt = (e.zt || 0) + dt) > .5) { e.v *= .8; drehe(e, a, dt, 6); if (e.zt > 1.5) { e.zt = -1.6; feuer(S, e, 'enfield', e.a + zuf2(S) * .1, T.x, T.y, S.karte.z(T.x, T.y) + 14); } return [24, 'steht']; }
  if (S.t - T.t > 3.4) { e.zustand = 'such'; e.ziel = { x: T.x, y: T.y }; e.seit = 0; e.merk = .5; if (zuf(S) < .6) ruf(S, e, eines(S, 'verloren')); regie(S, 'entkommen'); return [24, 'steht']; }
  if (e.warte > 0) { e.v *= .8; drehe(e, a, dt, 5); return [24, 'steht']; }
  if (e.bleibt) { e.v *= .8; drehe(e, a, dt, 5); S.lt = Math.min(S.lt, .4); return [15, 'kniet']; } // Der Posten verlässt sein Loch nicht, er schießt Licht
  if (lauf(S, e, T.x, T.y, TEMPO.jagd, dt)) drehe(e, e.a + Math.sin(S.t * 3 + e.nr) * 2, dt, 3); return [24, 'steht'];
}
function kampf(S, e, dt, W) {
  const T = S.trupps[e.trupp], z = kamZiel(S, T.wen), d = Math.hypot(T.x - e.x, T.y - e.y), alt = S.t - T.t, a = Math.atan2(T.y - e.y, T.x - e.x); e.dt = (e.dt || 0) + dt;
  if (z.tot || alt > 15 && !e.fix || alt > 8 && e.fix) { e.zustand = e.fix ? 'wacht' : 'such'; e.ziel = { x: T.x, y: T.y }; e.seit = 0; e.merk = .5; e.deckung = null; if (zuf(S) < .5) ruf(S, e, eines(S, 'verloren')); return [15, 'kniet']; }
  if (e.warte > 0) { e.v *= .8; drehe(e, a, dt, 5); return [15, 'kniet']; }
  if (e.druck > .62) { e.v *= .7; e.zt = 0; if (zuf(S) < dt * .25) ruf(S, e, eines(S, 'unten')); if (e.deckung && !e.fix && Math.hypot(e.deckung.x - e.x, e.deckung.y - e.y) > 9) lauf(S, e, e.deckung.x, e.deckung.y, TEMPO.kriech, dt); return [5, 'liegt']; }
  /* Einer geht vor, solange die anderen schießen können */
  const leute = S.leute.filter(g => g.ki && da(g) && g.trupp === e.trupp && g.zustand === 'kampf'); if (!e.fix && (!e.deckung || e.dt > 6 + e.nr % 4 * 1.5)) { const vor = leute.length > 1 && T.vor === e.id || alt > 4; e.deckung = deckungFuer(S, e, T, vor); e.dt = 0; if (leute.length > 1 && !leute.some(g => g.id === T.vor && g !== e)) { T.vor = leute.filter(g => !g.fix)[zuf(S) * leute.filter(g => !g.fix).length | 0]?.id; if (T.vor === e.id) ruf(S, e, eines(S, 'vor')); } if (T.vor === e.id && vor) T.vor = null; }
  if (!e.fix && e.deckung && Math.hypot(e.deckung.x - e.x, e.deckung.y - e.y) > 9) { e.zt = 0; lauf(S, e, e.deckung.x, e.deckung.y, d > 120 ? TEMPO.vor : TEMPO.weg, dt); return [21, 'steht']; }
  e.v *= .7; drehe(e, a, dt, 5);
  /* Handgranate gegen den, der sich eingegraben hat */
  if (e.granaten > 0 && d > 58 && d < 195 && z === S.held && alt < 9 && (z.still || 0) > 2 && S.t > (T.wurf || 0) && zuf(S) < dt * .5) { e.granaten--; T.wurf = S.t + 9; e.wurf = S.t; const q = 14; wirf(S, e, T.x + zuf2(S) * q, T.y + zuf2(S) * q); ruf(S, e, 'Bomb out!'); return [24, 'steht']; }
  if (e.laedt > 0) { e.laedt -= dt; if (e.laedt <= 0) e.mag = W.mag; return [6, 'liegt']; }
  /* Schießen: auf den, den er sieht, oder auf Verdacht dorthin, wo er zuletzt war */
  const zz = S.karte.z(T.x, T.y) + (alt < .6 ? z.hoch * .55 : 12), l = haltungFuer(S, e, T.x, T.y, zz) || (alt > .6 || W.salve ? haltungFuer(S, e, misch(e.x, T.x, .7), misch(e.y, T.y, .7), zz + 10) : null); if (!l || d > W.weite) { e.zt = 0; if (e.fix && !W.salve) return [15, 'kniet']; return [e.dt % 3 < 1.2 ? 15 : 6, e.dt % 3 < 1.2 ? 'kniet' : 'liegt']; }
  if (e.pause > 0) { e.pause -= dt; return [W.salve ? HOCH[l] : 6, W.salve ? l : 'liegt']; }
  if (e.hoch < HOCH[l] - 3) return [HOCH[l], l]; e.zt = (e.zt || 0) + dt;
  if (e.zt > W.ziel * (alt > .6 ? 1.5 : 1) && e.takt <= 0 && Math.abs(winkel(a - e.a)) < .12) {
    const st = (W.fstreu || W.streu) * (1 + e.druck * 1.4) * ((z.licht || 0) < .22 ? 1.5 : 1) * (alt > .6 ? 1.6 : 1) * (z.v > 60 ? 1.25 : 1) * (S.w.hart ?? 1); feuer(S, e, e.waffe, e.a + zuf2(S) * st, T.x, T.y, zz + zuf2(S) * d * .02); e.takt = W.takt;
    if (W.salve) { e.salve = (e.salve ?? (W.salve[0] + zuf(S) * (W.salve[1] - W.salve[0]) | 0)) - 1; e.mag--; if (e.mag <= 0) { e.laedt = W.laden; S.rufT = -9; ruf(S, e, eines(S, 'laden')); regie(S, 'trommel'); } if (e.salve <= 0) { e.salve = undefined; e.pause = W.pause + zuf(S) * .7; } } else { e.zt = 0; e.pause = W.takt * .6 + zuf(S) * 1.1; }
  }
  return [HOCH[l], l];
}

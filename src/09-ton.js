/* ===== TONREGIE: was in jedem Bild klingt =====
   Motor, Fahrtwind, Startlauf, Rottenflieger, Bomberverband, Gegner in der Nähe, Brände, Vulkan, Funk, Überflüge,
   Geschosse knapp vorbei, Motorschaden, Absturz; dazu Gefahr für die Musik und Umgebung der Manga-Seiten.
   Schleifen im Flug heißen f:…, in den Zwischensequenzen m:…, Musik mu:… */
const TR = { st: null, rad: null, py: 0, dead: 0, warn: 0, banner: 0, puff: 1, amb: [], hitT: 0 };
const cl1 = (v, a, b) => Math.max(a, Math.min(b, v));
/* Gefahr für die Musik: Gegner im Bild, Angriffe auf Ren, Treffer, Flak in der Nähe, Hinterhalt */
function tonGefahr() {
  let n = 0, att = 0; for (const e of en) { if (e.dead || e.y < -20 || e.y > H + 20) continue; if (e.d.g) { n += .3; continue; } n += e.d.boss ? 3 : 1; if (e.tg === P || (!e.tg && (e.st === 'warn' || e.st === 'run'))) att++; else if (e.d.ai === 'strafer' || e.d.ai === 'blitz' || e.tg) att += .6; }
  const hit = Math.max(0, 1 - (lt - TR.hitT) / 4);
  return cl1(.1 * n + .22 * att + .35 * hit + (warn > 0 ? .6 : 0) + (boss ? .5 : 0), 0, 1);
}
function tonState(a, b) {
  const fl = s => s === 'play' || s === 'pause' || s === 'debrief' || s === 'over';
  if (fl(a) && !fl(b)) { lpAllOff('f:', 1.2); TR.rad = null; AB.duck.gain.setTargetAtTime(1, ac.currentTime, .2); AB.duckM.gain.setTargetAtTime(1, ac.currentTime, .2); }
  if (!fl(a) && fl(b)) { tonAmb([]); }
  if (a === 'play' && b === 'debrief') muStinger(LEVELS[lvl].still ? 'niederlage' : 'sieg');
  if (a === 'play' && b === 'over' && !(P && P.dead > 0)) muStinger('niederlage');
  muSet(b === 'title' || b === 'log' ? 'titel' : b === 'manga' ? 'manga' : fl(b) ? 'flug' : 'still');
}
function tonFrame(dt) {
  if (!ac || !AB) return; const T = ac.currentTime;
  if (st !== TR.st) { tonState(TR.st, st); TR.st = st; }
  AB.muf.frequency.setTargetAtTime(st === 'pause' ? 520 : st === 'play' && stumm() && !(KE && KE.ph === 2) ? (ZG && ZG.ph > 1 || LZ && LZ.ph > 2 ? 260 : 900) : 20000, T, .08); // Pause: alles klingt wie durch die Haube
  if (P && (st === 'play' || st === 'debrief' || st === 'over')) tonFlug(dt);
  muFrame(dt);
}
function tonFlug(dt) {
  const T = ac.currentTime, LV = LEVELS[lvl], vy = (P.y - TR.py) / Math.max(dt, 1e-3), hq = P.hp / P.hpm; TR.py = P.y;
  /* Motor: Gas beim Steigen nach vorn und in Kurven, beim Start vom Leerlauf hoch; Schaden macht ihn dumpf und stotternd */
  let r = 1 + .05 * cl1(-vy / 320, -1, 1) + .025 * Math.abs(P.tilt), v = .9 + .1 * hq;
  if (P.to > 0) { const q = 1 - P.to / P.to0; r = .58 + .46 * q; v *= .7 + .3 * q; lp('f:roll', 'roll', { v: (1 - cl1((q - .45) / .3, 0, 1)) * .9, r: .7 + .6 * q }); } else lpOff('f:roll', .6);
  if (P.slow) r *= .9;
  if (P.dead > 0) { if (!TR.dead) { TR.dead = 1; vib([60, 40, 140], 1); snd('fall', { x: P.x }); muStinger('abschuss'); } const q = cl1(P.dead / 1.6, 0, 1); r *= .5 + .5 * q; v *= q; } else TR.dead = 0;
  const L = lp('f:eng', 'eng', { v, r, lp: hq < .35 || P.slow ? 1600 : 6000, x: P.x, tc: .12 });
  if ((hq < .35 || P.slow) && P.dead <= 0 && st === 'play' && (TR.puff -= dt) <= 0) { // Fehlzündung: Motor setzt kurz aus und knallt
    TR.puff = (P.slow ? .4 : 1) * (.6 + 2.2 * Math.random()) * (.4 + hq); snd('puff', { x: P.x, rj: .2 });
    if (L) { L.g.gain.cancelScheduledValues(T); L.g.gain.setTargetAtTime(.08, T, .015); L.g.gain.setTargetAtTime(MX.eng.g * v, T + .07 + .08 * Math.random(), .06); }
  }
  lp('f:wind', 'wind', { v: .55 + .45 * cl1(Math.abs(P.tilt) + Math.max(0, -vy / 420), 0, 1), r: .92 + .16 * Math.abs(P.tilt), tc: .3 });
  /* Rottenflieger: derselbe Motor, ein Hauch verstimmt, dort im Bild, wo er fliegt */
  const w = al.find(a => isWm(a) && flying(a)); if (w) lp('f:wm', 'eng', { v: .38 * sDist(w.x, w.y), r: r * 1.013, x: w.x, lp: 2400 }); else lpOff('f:wm');
  /* Bomberverband: Brummen der Kinsei- und Kasei-Motoren */
  let nb = 0, bx = 0; for (const a of al) if (!a.own && !isWm(a) && flying(a) && (a.k === 'val' || a.k === 'betty' || a.d.bom)) { nb++; bx += a.x; }
  for (const e of en) if (e.G && !e.dead && e.y > -120 && e.y < H + 160) { nb += 1.4; bx += e.x * 1.4; } // B-29: vier große Sternmotoren je Maschine
  if (nb) lp('f:drone', 'drone', { v: Math.min(1, nb / 4) * .9, x: bx / nb, lp: 1500 }); else lpOff('f:drone', 1.5);
  /* Gegner in der Nähe: tieferes Dröhnen der amerikanischen Doppelsternmotoren */
  let s = 0, sx = 0; for (const e of en) { if (e.dead || e.G || e.d.g || e.d.ship || e.y < -40 || e.y > H + 40) continue; const q = 1 / (1 + Math.hypot(e.x - P.x, e.y - P.y) / 200); s += q; sx += e.x * q;
    const ox = e.tox ?? e.x, oy = e.toy ?? e.y; e.tox = e.x; e.toy = e.y;
    if (!e.pz && st === 'play') { const vx = (e.x - ox) / Math.max(dt, 1e-3), vv = (e.y - oy) / Math.max(dt, 1e-3) - vy, d = Math.hypot(e.x - P.x, e.y - P.y); // Überflug mit Doppler
      if (d < 120 && Math.hypot(vx, vv) > 140) { e.pz = 1; snd(e.ty === 'p38' ? 'passI' : e.ty === 'b25' ? 'passB' : 'passR', { x: e.x, px: cl1(e.x + vx * 1.3, -100, W + 100), pt: 1.3 }); } } }
  if (s > .05) lp('f:en', 'eng', { v: Math.min(.7, s * .4), r: 1.37, lp: 1500, x: sx / s }); else lpOff('f:en', 1);
  /* Kinderzug: Auspuffschläge, im Wald und bei stehendem Zug nichts */
  { const l = BZ && !BZ.aus && !BZ.deck && al.find(a => a.zug === 0); if (l && l.y < H + 160 && l.y > -120) lp('f:lok', 'lok', { v: .3 + .7 * sDist(l.x, l.y), x: l.x, r: cl1(V / 62, .62, 1.05) }); else lpOff('f:lok', .8); }
  /* Brände: nächstes brennendes Schiff oder Wrack */
  let fq = 0, fx0 = 240; for (const a of al) if (a.own && (a.st === 'sink' || a.st === 'burnt') && a.y > -80 && a.y < H + 80) { const q = sDist(a.x, a.y); if (q > fq) { fq = q; fx0 = a.x; } }
  /* Feuersturm unter der Gekkō; ihr zweiter Motor läuft einen Hauch neben dem ersten */
  if (FN && FN.glut > .03) lp('f:sturm', 'sturm', { v: Math.min(1, FN.glut * 1.5 + FN.hz * .5) * (1 + .3 * FN.tief), r: .94 + .12 * FN.hub, tc: .5 }); else lpOff('f:sturm', 1.5);
  if (FN && P.dead <= 0) lp('f:eng2', 'eng', { v: v * .75, r: r * .982, lp: 5000, x: P.x, tc: .12 }); else lpOff('f:eng2');
  if (fq > .05) lp('f:fire', 'feuer', { v: fq * 1.2, x: fx0 }); else lpOff('f:fire', 1);
  if (LV.terrain && LV.terrain.volc || LV.ash) lp('f:volc', 'grollen', { v: .3, r: 1.5 }); else lpOff('f:volc');
  /* Geschosse knapp vorbei */
  if (P.dead <= 0) for (const b of eb) { if (b.fz != null || b.wz || b.fm) continue; const dx = b.x - P.x, dy = b.y - P.y; if (dx * dx + dy * dy < 1300) { b.wz = 1; snd('whiz', { x: b.x, rj: .15 }); } }
  /* Funk: Rauschsperre an, Rauschen darunter, Musik und Effekte treten etwas zurück */
  if (RAD !== TR.rad) { if (RAD) snd('rOn', { v: TR.rad ? .6 : 1 }); else snd('rOff'); TR.rad = RAD; }
  if (KE && P.dead <= 0 && (KE.ph === 2 || KE.ph < 2 && KE.rede)) lp('f:ferne', 'rBed', { v: KE.ph === 2 ? 2.4 : .5 + 2.6 * (1 - KE.q), r: KE.ph === 2 ? .92 : 1.04, tc: .15 }); else lpOff('f:ferne', KE && KE.ph > 2 ? 2 : .3); // Kentas Sender: je weiter weg, desto mehr Rauschen
  if (RAD) lp('f:rad', 'rBed', { v: 1 }); else lpOff('f:rad', .2);
  AB.duck.gain.setTargetAtTime(RAD ? .8 : 1, T, .15); AB.duckM.gain.setTargetAtTime(RAD ? .55 : 1, T, .3);
  if (warn > TR.warn + .5) muStinger('hinterhalt'); TR.warn = warn;
  if (banner > TR.banner + .5) muStinger('start'); TR.banner = banner;
  MUS.It = st === 'play' && !stumm() ? tonGefahr() : 0; if (stumm() && st === 'play') MUS.nx = T + 2; // beim Zusehen schweigt die Musik
}
/* ---- Ereignisse aus der Spiellogik ---- */
function tonBoom(x, y, n) { snd(n >= 2 ? 'boomL' : n >= 1.2 ? 'boomM' : 'boomS', { x, y, v: Math.min(1, .5 + .45 * n), rj: .12 }); if (P && n >= 1.4 && sDist(x, y) > .55) vib(35); }
/* Vibration (Handy): kurz bei Treffern am eigenen Rumpf und bei nahen großen Explosionen; abschaltbar im Ton-Menü (SAVE.vib) */
let vibT = 0;
function vib(ms, k = 0) { if (SAVE.vib === 0 || typeof navigator === 'undefined' || !navigator.vibrate) return; const n = performance.now(); if (!k && n - vibT < 90) return; vibT = n; try { navigator.vibrate(ms); } catch (e) {} }
function tonHitP() { TR.hitT = lt; vib(22); snd('hitP', { x: P.x, rj: .15 }); }
/* ---- Zwischensequenzen: Umgebung je Hintergrund, Lautmalerei, Klänge an Panels (~name) ---- */
const AMB = { meer: ['wellen'], strand: ['wellen', 'dschungel'], torpedo: ['wellen'], nacht: ['nacht'], abend: ['grille'], sumida: ['grille'], dschungel: ['dschungel'], flugfeld: ['flugfeld'],
  rabaul: ['flugfeld', 'grollen'], wall: ['flugfeld', 'feuer'], baracke: ['raum'], büro: ['raum', 'uhr'], brief: ['raum'], explosion: ['feuer'], rauch: ['feuer'], himmel: ['wind'], reiher: ['wind'], dämmerung: ['wellen'], schwarz: [],
  floss: ['wellen'], flugheim: ['flugfeld'], yokohama: ['wander'], färberei: ['wander'], schule: ['raum'], kirsche: ['wander'], kirschnacht: ['nacht'], amulett: ['nacht'],
  träger: ['wellen', 'wind'], trägerdeck: ['flugfeld', 'wind'], wolkenmeer: ['wind'], sinkend: ['wellen', 'feuer'], zdeck: ['wellen'], funkraum: ['raum'], sechs: ['wellen'], netz: ['wellen'], siebzehn: ['wind'],
  mabalacat: ['flugfeld'], admiral: ['raum', 'uhr'], meldung: ['nacht'], fangen: ['grille'], ball: ['grille'], bombe: ['flugfeld'], motorlauf: ['flugfeld'], deckleute: ['wellen', 'wind'],
  brett: ['raum'], spind: ['raum', 'nacht'], tuer: ['nacht'], schalen: ['nacht'], kiste: ['raum', 'uhr'],
  fuji: ['flugfeld', 'wind'], riesen: ['wind'], mundharmonika: ['nacht'], nagano: ['wind'], schirm: ['wind'],
  bahnhof: ['lok'], kinderzug: ['lok', 'wind'], graben: ['wind'], theater: ['raum'], haende: ['raum'], ballone: ['wind', 'wellen'], pflaume: ['wellen'], brandnacht: ['sturm'], lkw: ['wind'], asche: ['wind'], ascheboden: ['wind'], kanal: ['wind'], helling: ['wind'], pflaumeasche: ['wind'], schulruine: ['wind'], tuecher: ['wind'], kototoi: ['wind'], amulettasche: ['wind'], kalender: ['raum', 'uhr'],
  matsuyama: ['flugfeld', 'wind'], kure: ['wellen', 'feuer'], schwarmtafel: ['raum'], vierstuhl: ['raum', 'uhr'], leererbrief: ['raum', 'uhr'], leeretasche: ['nacht'], umschlag: ['raum'],
  kanoya: ['flugfeld', 'wind'], yamatosee: ['wellen', 'wind'], huelse: ['raum'], saeule: ['wellen', 'wind'], oelmeer: ['wellen'],
  leerebucht: ['wellen', 'wind'], kochtopf: ['raum'], namensheft: ['raum', 'uhr'], propeller: ['grille'], notwerft: ['wander'], sumidaneu: ['wellen'],
  platte: ['nacht'], antreten: ['grille'], flugblatt: ['wind'], kreuzmal: ['wind'], mondstrand: ['wellen'],
  dreibriefe: ['nacht'], tempel: ['grille'], tafel: ['raum'], verband: ['grille'], schale: ['grille'], schrein: ['grille'], radio: ['raum'], tunnel: ['wind'],
  weissblume: ['nacht'], postkarte: ['nacht'], blatt: ['raum', 'uhr'],
  zweige: ['flugfeld', 'wind'], dose: ['raum'], kikaifeld: ['wellen', 'wind'] };
function tonAmb(list) { for (const id in LP) if (id.startsWith('m:') && !list.includes(id.slice(2))) lpOff(id, 1.5); for (const k of list) lp('m:' + k, k, { v: k === 'grollen' ? .5 : k === 'feuer' && list.length > 1 ? .6 : 1, fade: 1.2 }); TR.amb = list; }
function tonPanel(toks) {
  if (!ac) return; let a = null; for (const t of toks) if (AMB[t]) { a = AMB[t].slice(); break; }
  if (toks.includes('regen')) a = [...(a || TR.amb).filter(k => k !== 'grille' && k !== 'nacht'), 'regen'];
  if (a) tonAmb(a); muMood(toks);
  for (const t of toks) if (t[0] === '~' && MX[t.slice(1)]) snd(t.slice(1), { v: .8 });
  if (MPL[toks[0]] && !toks.includes('ruhig')) snd(toks[0] === 'p38' ? 'passI' : toks[0] === 'b25' ? 'passB' : 'passR', { v: .35, x: 200, px: 300, pt: 1.6, far: .4 }); // Flugzeug im Bild zieht vorbei
}
/* Lautmalerei: ドン Knall, ドォン ferne große Explosion, ゴォォォ Motorendröhnen, ダダダ Feuerstoß */
const LAUT = [[/ドォン/, 'blast', { far: .45 }], [/ドン|ズン/, 'boomM', {}], [/ゴォ|ブォ/, 'passR', { x: 140, px: 340, pt: 1.6 }], [/ダダ|バリ/, 'en50', {}], [/パン/, 'can20', {}]];
function tonLaut(t) { if (!ac) return; for (const [re, k, o] of LAUT) if (re.test(t)) { snd(k, { v: .85, ...o }); return; } }

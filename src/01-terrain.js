/* ===== GELÄNDE: Streifen im Hintergrund rendern, mit dem Meer scrollen, Land und Wasser abfragen ===== */
// Kartenweg D wächst mit der Scrollgeschwindigkeit V. Ein Kartenpunkt d steht auf dem Bildschirm bei y = H + D - d.
// Jeder Streifen enthält Meer, Schaum und Tönung schon eingebacken: im Level ersetzt das Gelände den Meereshintergrund (gleiche Füllrate wie vorher).
// Ebenen: Meer mit Inseln und Küsten, reines Land (type 'land') und über den Wolken (LEVELS[...].clouds): dann liegt der Boden weit unten
// und zieht langsamer vorbei (terrain.par), darüber die Wolkendecke im vollen Tempo; Flugzeuge werfen ihre Schatten auf die Wolken.
const TCH = 256, TERC = new Map(), TER = { lv: -1, L: null, C: null, D: 0, defs: [], di: 0, born: new Map() };
const terK = () => Math.min(DPR, 1.25);
const tKey = (lv, i, cl) => ['', 'c:', 'g:'][cl | 0] + lv + ':' + i;
const gD = () => TER.D * ((TER.L && TER.L.par) || 1); // Kartenweg der Bodenebene
function needTer(lv, i, front, cl) {
  const key = tKey(lv, i, cl); if (!can3 || i < -1 || TERC.has(key) || PEND3.has('t:' + key)) return;
  const q = Q3.findIndex(j => j.t === key); if (q >= 0) { if (!front) return; Q3.splice(q, 1); }
  const job = { t: key, lv, i, cl }; front ? Q3.unshift(job) : Q3.push(job); pump3();
}
function optTer(j) { const b = { d1: (j.i + 1) * TCH, w: W, h: TCH, k: terK() }; return j.cl === 2 ? { ...b, k: .75, L: LEVELS[j.lv].terrain, glut: 1 } : j.cl ? { ...b, C: LEVELS[j.lv].clouds, cloud: 1 } : { ...b, L: LEVELS[j.lv].terrain }; }
function seaBand(x, k, r0, h, tint) { // Meeresgrund ab Kachelzeile r0, h logische Pixel hoch
  for (const s of [S.sea, S.foam]) for (let n = 0; n * 512 - r0 < h; n++) x.drawImage(s, 0, (n * 512 - r0) * k, W * k, 512 * k);
  if (tint) { x.fillStyle = tint; x.fillRect(0, 0, W * k, h * k); }
}
const r0Of = i => ((H - (i + 1) * TCH) % 512 + 512) % 512;
function doneTer(key, res) {
  PEND3.delete('t:' + key);
  const t = document.createElement('canvas'); t.width = res.w; t.height = res.h;
  t.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(res.data), res.w, res.h), 0, 0);
  const m = /^([cg]:)?(\d+):(-?\d+)$/.exec(key), cl = !!m[1], lv = +m[2], i = +m[3], LV = LEVELS[lv];
  if (TER.L && lv !== TER.lv && (st == 'play' || st == 'pause')) { pump3(); return; } // veralteter Auftrag aus einem anderen Level
  let c = t;
  if (!cl) {
    c = document.createElement('canvas'); c.width = res.w; c.height = res.h; const x = c.getContext('2d');
    seaBand(x, res.w / W, r0Of(i), TCH, LV.tint); x.drawImage(t, 0, 0);
    if (LV.haze) { x.fillStyle = LV.haze; x.fillRect(0, 0, res.w, res.h); } // Dunst über dem weit entfernten Boden
  }
  TERC.set(key, c); TER.born.set(key, performance.now());
  // Speicher klein halten: andere Level und schon durchflogene Streifen verwerfen
  const lowG = Math.floor(gD() / TCH) - 1, lowC = Math.floor(TER.D / TCH) - 1;
  if (lv === TER.lv || !TER.L) for (const k of [...TERC.keys()]) { const q = /^([cg]:)?(\d+):(-?\d+)$/.exec(k), l = +q[2], j = +q[3]; if (l !== lv || (l === TER.lv && j < (q[1] === 'c:' ? lowC : lowG))) { TERC.delete(k); TER.born.delete(k); } }
  pump3();
}
/* Level beginnen: Gelände von vorn, Stellungen an Land nach Kartenweg sortiert */
function terStart(lv) {
  TER.lv = lv; TER.L = LEVELS[lv].terrain; TER.C = LEVELS[lv].clouds || null; TER.D = 0; TER.di = 0; seaY = 0; // Meer und Gelände laufen ab hier deckungsgleich
  TER.defs = (TER.L.defs || []).slice().sort((a, b) => a[2] - b[2]); TER.own = (TER.L.own || []).slice().sort((a, b) => a[2] - b[2]); TER.oi = 0;
  for (let q = Q3.length - 1; q >= 0; q--) if (Q3[q].t && Q3[q].lv !== lv) Q3.splice(q, 1); // Geländeaufträge anderer Level verwerfen
  for (let i = 4; i >= -1; i--) { if (TER.L.stadt) needTer(lv, i, true, 2); needTer(lv, i, true); if (TER.C) needTer(lv, i, true, 1); }
}
function terPrefetch(lv) { for (let i = 0; i < 4; i++) { needTer(lv, i, false); if (LEVELS[lv].clouds) needTer(lv, i, false, 1); } }
function terUpdate(dt, spawning) {
  if (!TER.L) return;
  TER.D += V * dt;
  const top = Math.floor((gD() + H + XT) / TCH);
  for (let i = top + 2; i >= top - 5; i--) needTer(TER.lv, i, i <= top + 1);
  if (TER.L.stadt) for (let i = top + 1; i >= top - 4; i--) needTer(TER.lv, i, i <= top, 2);
  if (TER.C) { const tc = Math.floor((TER.D + H + XT) / TCH); for (let i = tc + 2; i >= tc - 5; i--) needTer(TER.lv, i, i <= tc + 1, 1); }
  if (spawning) while (TER.oi < TER.own.length && TER.own[TER.oi][2] < TER.D + H + XT + 120) { const [k, x, d, o] = TER.own[TER.oi++]; spawnOwn(k, x, d, o); } // eigene Schiffe und Flak
  if (spawning) while (TER.di < TER.defs.length && TER.defs[TER.di][2] < TER.D + H + XT + 90) { const [ty, x, d, dr] = TER.defs[TER.di++]; spawn(ty, x, { y: H + TER.D - d, drop: dr || 0 }); }
}
function terDraw() {
  const now = performance.now(), LV = LEVELS[TER.lv], Dg = gD();
  for (let i = Math.floor((Dg - XB) / TCH); i <= Math.floor((Dg + H + XT) / TCH); i++) {
    const key = TER.lv + ':' + i, c = TERC.get(key), y = H + Dg - (i + 1) * TCH; if (y >= H + XB || y + TCH <= -XT) continue;
    const al = c ? Math.min(1, (now - TER.born.get(key)) / 300) : 0;
    if (al < 1) { // Ersatz, bis der Streifen fertig ist: Meer oder Grundfarbe des Landes
      if (TER.L.base && !TER.L.meer) { g.fillStyle = TER.L.base; g.fillRect(0, y, W, TCH + 0.5); }
      else { g.save(); g.beginPath(); g.rect(0, y, W, TCH); g.clip(); g.translate(0, y); seaBand(g, 1, r0Of(i), TCH, LV.tint); g.restore(); }
    }
    if (c) { g.globalAlpha = al; g.drawImage(c, 0, y, W, TCH + 0.5); g.globalAlpha = 1; }
  }
  if (!TER.C) return;
  const px = y => Math.round((y + XT) * DPR) / DPR - XT; // auf ganze Pixel, sonst zeigt die durchscheinende Decke Nähte
  for (let i = Math.floor((TER.D - XB) / TCH); i <= Math.floor((TER.D + H + XT) / TCH); i++) { // Wolkendecke
    const key = 'c:' + TER.lv + ':' + i, c = TERC.get(key), y = px(H + TER.D - (i + 1) * TCH); if (!c || y >= H + XB || y + TCH <= -XT) continue;
    g.globalAlpha = Math.min(1, (now - TER.born.get(key)) / 300); g.drawImage(c, 0, y, W, px(H + TER.D - i * TCH) - y); g.globalAlpha = 1;
  }
}
/* Schattenstärke an einer Bildschirmstelle: über den Wolken nur dort, wo Wolken sind; in Lücken fällt der Schatten in die Tiefe */
const shK = (x, y) => TER.C && TER.L && (st == 'play' || st == 'clear' || st == 'over' || st == 'pause') ? Plane3D.cloudD(TER.C, x, H + TER.D - y) : 1;
const landAt = (x, d) => TER.L ? Plane3D.terrainH(TER.L, x, d) : -1;
/* freie Wasserbahn für ein Schiff suchen: Bildschirm-y beim Erscheinen, halbe Breite r, Kartenweg von lo bis hi um den Startpunkt */
function waterX(x0, y, r, lo, hi) {
  if (!TER.L) return x0;
  const d0 = H + TER.D - y;
  for (const off of [0, 30, -30, 60, -60, 90, -90, 130, -130, 170, -170, 220, -220]) {
    const x = Math.max(r + 8, Math.min(W - r - 8, x0 + off)); let ok = true;
    for (let dd = lo; dd <= hi + 20 && ok; dd += 20) for (const dx of [-r, 0, r]) if (landAt(x + dx, d0 + dd) > -0.12) { ok = false; break; }
    if (ok) return x;
  }
  return null;
}

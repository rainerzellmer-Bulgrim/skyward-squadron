/* ===== ZU FUSS: Regeln =====
   Zustand S eines Einsatzes: leute (alle, held und egon auch), kugeln, bomben (Handgranaten und Einschläge), lichter (Leuchtkugeln, Mündungsfeuer),
   laut (Geräusche, die man auf dem Boden sieht), fx (Spuren für das Bild und den Ton), w (Merker der Geschichte).
   Höhen über dem Boden: liegend 6, kniend 15, stehend 24. Wer zielt, richtet sich nur so weit auf, dass er über den Rand schießen kann;
   beim Loslassen liegt er wieder unten. */
const HOCH = { liegt: 6, kniet: 15, steht: 24 };
const WAFFE = {
  p08: { n: 'Pistole 08', mag: 8, takt: .3, laden: 1.5, streu: [.3, .03], ruhig: .9, weite: 480, laut: 560, w: 2, ton: 'pistole' }, // acht Schuss im Griff, ein Ersatzmagazin im Futteral
  mg14: { n: 'Parabellum MG 14', takt: .09, salve: [4, 6], pause: .8, streu: .07, weite: 620, laut: 800, w: 2, ton: 'mg' }, // das MG des Beobachters
  mauser: { n: 'Mauser-Gewehr', mag: 5, takt: 1.15, laden: 2.1, ziel: .8, streu: [.26, .02], fstreu: .14, ruhig: 1.05, weite: 680, laut: 720, w: 2, ton: 'gewehr', lang: 1 }, // spanisches Modell, 7 mm, fünf Schuss im Kasten
  enfield: { n: 'Lee-Enfield', takt: 1.5, ziel: .75, streu: .085, weite: 640, laut: 720, w: 2, ton: 'gewehr', lang: 1 },
  webley: { n: 'Webley-Revolver', takt: .7, ziel: .5, streu: .13, weite: 260, laut: 520, w: 1, ton: 'pistole' },
  laterne: { n: 'Laterne', mag: 0, weite: 0, laut: 0, w: 0 }, knueppel: { n: 'Knüppel', mag: 0, weite: 0, laut: 0, w: 0 }, keule: { n: 'Grabenkeule', mag: 0, weite: 0, laut: 0, w: 0 }, // Wächter im Hafen: Sie laufen, statt zu schießen
  lewis: { n: 'Lewis-Gewehr', takt: .11, salve: [5, 9], pause: 1.1, mag: 47, laden: 4.6, ziel: .5, streu: .085, weite: 760, laut: 800, w: 2, ton: 'lewis', lang: 1 }, // 47 Schuss im Teller, dann braucht der zweite Mann Zeit
};
const V0 = 980; // Geschwindigkeit der Geschosse, langsamer als in Wirklichkeit, damit Vorbeischüsse zu sehen sind
const zuf = S => { let t = S.r = S.r + 0x6D2B79F5 | 0; t = Math.imul(t ^ t >>> 15, 1 | t); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const zuf2 = S => zuf(S) + zuf(S) - 1; // Dreieck von -1 bis 1

function neuerMensch(S, o) { const m = { x: 0, y: 0, a: -1.57, v: 0, lage: 'steht', hoch: 24, hp: 3, druck: 0, wunden: 0, schritt: 0, weg: 0, zeit: 0, ...o }; m.hoch = HOCH[m.lage]; S.leute.push(m); return m; }
const abst = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const da = m => !m.tot && !m.fort;
const boden = (S, m) => S.karte.z(m.x, m.y);
const auge = (S, m) => boden(S, m) + m.hoch - 2;

/* ----- Licht: Nacht, Mond und alles, was brennt. Schatten wirft das Gelände ----- */
function hell(S, x, y, z) {
  let l = S.mond + (S.glimm || 0);
  for (const q of S.lichter) { if (!(q.k > 0)) continue; const dx = q.x - x, dy = q.y - y, d = Math.hypot(dx, dy, q.z - z); if (d > q.r) continue; let k = q.k * (1 - d / q.r) ** 1.2; if (k < .02) continue; const h = Math.hypot(dx, dy), s = Math.min(1, 80 / (h || 1)); if (h > 14 && !S.karte.frei(x, y, z, x + dx * s, y + dy * s, z + (q.z - z) * s, 5)) k *= .1; l += k; }
  return Math.min(1, l);
}
/* Eine Leuchtkugel: Knall im Graben, eine Sekunde Steigen, dann brennt sie und sinkt */
function leucht(S, x0, y0, x, y, dauer = 7.5, seite = 'b') { S.lichter.push({ art: 'leucht', x0, y0, x: x0, y: y0, zx: x, zy: y, z: 20, k: 0, r: 620, t: 0, dauer, seite, sw: zuf(S) * 6 }); fx(S, 'abschuss', x0, y0); }
function lichtTick(S, dt) {
  for (const q of S.lichter) { q.t += dt;
    if (q.art === 'wagen' || q.art === 'wagen2') { const w = S.wa, c = q.art === 'wagen' ? S.held : w.f, an = q.art === 'wagen' ? w.licht : c?.an; if (!c) { q.weg = 1; continue; } q.x = c.x + Math.cos(c.a) * 132; q.y = c.y + Math.sin(c.a) * 132; q.z = 58; q.k = an ? q.k0 : 0; continue; }
    if (q.art === 'lampe') { q.k = q.aus ? 0 : q.k0 * (q.fl ? .84 + .1 * Math.sin(q.t * 11 + q.x) + .06 * Math.sin(q.t * 23) : 1); continue; }
    if (q.art === 'laterne') { const m = q.wer === 'held' ? S.held : S.leute.find(e => e.id === q.wer); if (!m || !da(m)) { q.weg = 1; continue; } const a = m.a + .7; q.x = m.x + Math.cos(a) * 13; q.y = m.y + Math.sin(a) * 13; q.z = S.karte.z(m.x, m.y) + 15 + Math.sin(m.schritt * 3.14); q.k = q.k0 * (.95 + .05 * Math.sin(q.t * 9)); continue; }
    if (q.art === 'leucht') { const T = 1.15; if (q.t < T) { const u = q.t / T, e = 1 - (1 - u) ** 2; q.x = misch(q.x0, q.zx, e); q.y = misch(q.y0, q.zy, e); q.z = 20 + 250 * e; q.k = .05; } else { const u = (q.t - T) / q.dauer; if (!q.an) { q.an = 1; fx(S, 'leucht', q.x, q.y); } q.x += (4 + 3 * Math.sin(q.t * 1.3 + q.sw)) * dt; q.z = 270 - 150 * u * u; q.k = Math.min(1, (q.t - T) * 7) * (u > .82 ? Math.max(0, (1 - u) / .18) : 1) * (.9 + .1 * Math.sin(q.t * 31 + q.sw) * Math.sin(q.t * 17)); if (u >= 1) q.weg = 1; } }
    else { q.k = q.k0 * Math.max(0, 1 - q.t / q.dauer); if (q.t >= q.dauer) q.weg = 1; } }
  S.lichter = S.lichter.filter(q => !q.weg);
}
const blitz = (S, x, y, z, k, r, dauer) => S.lichter.push({ art: 'blitz', x, y, z, k, k0: k, r, t: 0, dauer });
const leuchtet = S => S.lichter.some(q => q.art === 'leucht' && q.t > .1);
const fx = (S, art, x, y, o) => { S.fx.push({ art, x, y, ...o }); if (S.fx.length > 80) S.fx.shift(); };

/* ----- Geräusche: Jeder hört, was laut genug ist. Unter einem Einschlag hört niemand etwas ----- */
function laerm(S, x, y, r, von, art = 'schritt') {
  if (S.taub > 0 && r < 400) r *= .3; if (art !== 'stein' && getoese(S, x, y)) r *= .35; const eigen = von?.seite === 'd';
  if (r > 26 && r < 400) S.laut.push({ x, y, r: eigen ? r : 46, t: 0, eigen, art, wer: von?.id });
  for (const e of S.leute) if (e.ki && da(e) && e.seite !== von?.seite) { const d = Math.hypot(e.x - x, e.y - y); if (d < r) hoert(S, e, x, y, art, 1 - d / r); }
}

/* Läuft hier gerade eine Winde? Dann hört man Schritte kaum. winden: [[x, y, Reichweite, Ruhe, Lauf, art?], …] in Sekunden. art 'batterie': Es ist keine Winde, sondern eine Batterie, die über einen hinweg schießt, 'bahn' die Hochbahn, 'leier' ein Leierkasten */
const getoese = (S, x, y) => !!S.wi && S.wi.some((w, i) => w.an && Math.hypot(S.D.winden[i][0] - x, S.D.winden[i][1] - y) < S.D.winden[i][2]);
function windeTick(S, dt) { S.glimm = Math.max(0, (S.glimm || 0) - dt * .4); S.wi.forEach((w, i) => { if (w.zu) return; w.t -= dt; if (w.t <= 0) { const [x, y, , r, l] = S.D.winden[i]; w.an = w.an ? 0 : 1; w.t = w.an ? l : r; const art = S.D.winden[i][5]; fx(S, art === 'batterie' ? w.an ? 'lage' : 'lageaus' : art ? 'nix' : w.an ? 'windean' : 'windeaus', x, y); } if (w.an && (w.r = (w.r || 0) - dt) < 0) { if (S.D.winden[i][5] === 'batterie') { w.r = .28 + zuf(S) * .4; S.glimm = .05 + zuf(S) * .06; fx(S, 'lagefern', S.held.x + zuf2(S) * 500, 0); return; } w.r = .5; const [x, y] = S.D.winden[i]; S.laut.push({ x, y, r: 60, t: 0, art: 'winde' }); } }); }

/* ----- Bewegen ----- */
function bewege(S, m, vx, vy, dt) {
  const K = S.karte, fest_ = S.tram?.an ? (x, y) => K.fest(x, y) || tramFest(S, x, y) : (x, y) => K.fest(x, y), l = m.lage === 'liegt', s = K.stoff(m.x, m.y); let f = 1;
  if (s === STOFF.draht) f = l ? .4 : .2; if (s === STOFF.eis && l) f *= .9;
  const [gx, gy] = K.gefaelle(m.x, m.y), v = Math.hypot(vx, vy); if (v < .01) { m.v += (0 - m.v) * Math.min(1, dt * 10); return 0; }
  f *= klemm(1 - (gx * vx + gy * vy) / v * .55, .55, 1.12); const X = m.x + vx * f * dt, Y = m.y + vy * f * dt; let d = 0;
  if (!fest_(X, Y)) { d = Math.hypot(X - m.x, Y - m.y); m.x = X; m.y = Y; } else if (!fest_(X, m.y) && Math.abs(vx) > 1) { d = Math.abs(X - m.x); m.x = X; } else if (!fest_(m.x, Y) && Math.abs(vy) > 1) { d = Math.abs(Y - m.y); m.y = Y; } else { const q = Math.sign(vx * gy - vy * gx) || 1, a = Math.atan2(vy, vx) + q * 1.2, x2 = m.x + Math.cos(a) * v * dt, y2 = m.y + Math.sin(a) * v * dt; if (!fest_(x2, y2)) { d = v * dt; m.x = x2; m.y = y2; } }
  m.v += (d / dt - m.v) * Math.min(1, dt * 12); m.weg += d; m.schritt += d / (l ? 17 : 25);
  if (Math.floor(m.schritt) !== m.letzt) { m.letzt = Math.floor(m.schritt); const eis = s === STOFF.eis, dr = s === STOFF.draht, r = (l ? 22 : m.v > 70 ? 165 : m.v > 30 ? 74 : 40) * (LAUT[s] || 1) * (dr ? l ? 1.6 : 2.6 : 1); fx(S, dr ? 'draht' : eis ? 'eis' : l ? 'kriech' : 'schritt', m.x, m.y, { wer: m.id, v: r, s }); if (m.seite === 'd' ? !m.leise : !m.still) laerm(S, m.x, m.y, r, m, dr ? 'draht' : 'schritt'); }
  return d;
}
const lege = (m, lage) => { m.lage = lage; };
const drehe = (m, a, dt, v = 7) => { m.a += klemm(winkel(a - m.a), -v * dt, v * dt); m.a = winkel(m.a); };
/* Kleinste Haltung, aus der man (x, y, z) sehen kann; null, wenn es keine gibt */
function haltungFuer(S, m, x, y, z) { const b = boden(S, m); for (const l of ['liegt', 'kniet', 'steht']) if (S.karte.frei(m.x, m.y, b + HOCH[l] - 1.5, x, y, z, 11)) return l; return null; }
const mitte = (S, m) => boden(S, m) + m.hoch * .55;
/* Sieht a den b? Höhe des Kopfes zählt */
const sieht = (S, a, b) => S.karte.frei(a.x, a.y, auge(S, a), b.x, b.y, boden(S, b) + b.hoch * .85);

/* ----- Schießen ----- */
function feuer(S, m, w, a, x, y, z) { // Richtung a mit Streuung schon darin; (x, y, z) der Punkt, auf den die Höhe zielt
  const W = WAFFE[w], l = w === 'p08' ? 17 : 27, X = m.x + Math.cos(a) * l, Y = m.y + Math.sin(a) * l, Z = Math.max(boden(S, m) + m.hoch - 2.5, S.karte.z(X, Y) + 1.5), d = Math.max(30, Math.hypot(x - X, y - Y));
  S.kugeln.push({ x: X, y: Y, z: Z, a, vz: (z - Z) / d * V0, rest: W.weite, von: m.id, seite: m.seite, w: W.w, nah: [] });
  blitz(S, X, Y, Z + 4, w === 'p08' || w === 'webley' ? .7 : .85, w === 'p08' ? 150 : 190, .07); fx(S, 'schuss', X, Y, { a, w, ton: W.ton, wer: m.id }); laerm(S, m.x, m.y, W.laut, m, 'schuss'); m.schoss = S.t; if (m.seite === 'd') S.schuesse++;
}
function kugelTick(S, dt) {
  const K = S.karte;
  for (const q of S.kugeln) {
    const n = Math.ceil(V0 * dt / 7), s = V0 * dt / n, c = Math.cos(q.a), k = Math.sin(q.a);
    for (let i = 0; i < n && !q.weg; i++) {
      q.x += c * s; q.y += k * s; q.z += q.vz * dt / n; q.rest -= s; if (q.rest < 0 || q.x < 0 || q.y < -60 || q.x > K.w || q.y > K.h + 300) { q.weg = 1; break; }
      if (q.y > 0 && q.y < K.h && K.z(q.x, q.y) > q.z && !(S.bw && buchTrifft(S, q) > 1 || q.durch !== undefined && S.karte.fest(q.x, q.y) && Math.abs(q.y - (S.D.buecher.waende[q.durch][1] + S.D.buecher.waende[q.durch][3]) / 2) < 14 && q.w === 1)) { q.weg = 1; fx(S, K.fest(q.x, q.y) ? 'splitter' : 'dreck', q.x, q.y, { a: q.a }); break; }
      for (const m of S.leute) {
        if (m.seite === q.seite || m.fort || m.tot) continue; const d = Math.hypot(m.x - q.x, m.y - q.y); if (d > 30) continue;
        const b = boden(S, m); if (d < 9.5 && q.z < b + m.hoch + 1) { q.weg = 1; treffer(S, m, q.w, q); break; }
        if (!q.nah.includes(m.id)) { q.nah.push(m.id); m.druck = Math.min(1.2, m.druck + (m.ki ? .3 : .22)); m.nahAn = S.t; fx(S, 'zisch', q.x, q.y, { wer: m.id }); if (m.ki) hoert(S, m, q.x - c * 220, q.y - k * 220, 'schuss', 1); }
      }
    }
  }
  S.kugeln = S.kugeln.filter(q => !q.weg);
}
function treffer(S, m, w, q) {
  if (m === S.held) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 1.1; m.wunden += w > 2 ? 2 : 1; m.druck = 1; fx(S, 'wund', m.x, m.y, { a: q.a }); if (m.wunden >= 4) { m.tot = 1; S.aus = S.D.schwer2 && wahrheit(S, S.D.schwer2[0]) ? S.D.schwer2[1] : S.D.schwer || (S.D.ohne ? S.D.fang || 'gefasst' : 'gefangen'); } else regie(S, 'wund'); return; }
  if (m === S.egon) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 2; m.blut = Math.max(3, m.blut - 16); fx(S, 'wund', m.x, m.y, { a: q.a }); regie(S, 'egonwund'); return; }
  if (m.kam) return kamTrifft(S, m, q); if (m.bd) return bandTrifft(S, m); if (m.wg44) return wegTrifft(S, m);
  if (m.volk) return volkTrifft(S, m);
  if (m.kind) { if (!m.los) { m.mut = Math.max(0, m.mut - .5); m.druck = 1; } return; } /* Kinder erschrecken nur */
  if (m.gast) { if (S.t < (m.schon || 0)) return; m.schon = S.t + 2; m.druck = 1; m.wund = 1; fx(S, 'wund', m.x, m.y, { a: q.a }); regie(S, 'gastwund'); return; }
  if (m.liegt || m.fried && S.D.schuss) return; /* Wer dort liegt, liegt schon */
  m.hp -= w - 1 + (zuf(S) < .62 ? 1 : 0); m.druck = 1; m.mut -= .3; fx(S, 'treffer', m.x, m.y, { a: q.a });
  if (m.zustand === 'haende') S.w.wehrlos = 1;
  if (m.hp <= 0) faellt(S, m, q.a); else { m.wund = 1; if (m.ki) alarm(S, m, q.x - Math.cos(q.a) * 200, q.y - Math.sin(q.a) * 200); }
}
function faellt(S, m, a) { m.tot = 1; m.lage = 'liegt'; m.hoch = 4; m.fa = a; m.tt = S.t; S.gefallen++; fx(S, 'faellt', m.x, m.y); for (const e of S.leute) if (e.ki && da(e) && e.trupp === m.trupp) e.mut -= .32; regie(S, 'gefallen', m); }

/* ----- Handgranaten und Einschläge ----- */
const LUNTE = 4; // Mills Nr. 5: Zünder etwa vier bis fünf Sekunden, die frühen brauchten sieben
function wirf(S, m, x, y) { const d = Math.max(20, Math.hypot(x - m.x, y - m.y)), T = .5 + d / 300, z = boden(S, m) + 18, zz = S.karte.z(x, y) + 2; S.bomben.push({ art: 'mills', x: m.x, y: m.y, z, vx: (x - m.x) / T, vy: (y - m.y) / T, vz: (zz - z) / T + 170 * T, t: 0, lunte: LUNTE - .8, von: m.id, dreh: 0 }); fx(S, 'wurf', m.x, m.y); }
const REICH = { mills: 78, granate: 105 };
function knall(S, x, y, art) {
  const z = S.karte.z(x, y) + 5, R = REICH[art]; S.taub = art === 'granate' ? 2.6 : 1.6; if (S.lied) erschrickt(S, x, y, 430, .62); if (S.ba) bandKnall(S, x, y); blitz(S, x, y, z + 24, 1.3, 420, .32); fx(S, 'knall', x, y, { gross: art === 'granate' });
  if (art === 'granate') { const r = 30 + zuf(S) * 12; S.neu.push([x, y, r, r * .42, S.r]); S.karte.senke(x, y, r, r * .42, 0, wuerfler(S.r)); S.karte.stand++; }
  for (const m of S.leute) { if (!da(m)) continue; const d = Math.hypot(m.x - x, m.y - y); if (d < R * 2.4) { m.druck = Math.max(m.druck, 1.1 - d / R * .4); m.nahAn = S.t; } if (d > R) continue; const b = boden(S, m); if (d > 16 && !S.karte.frei(x, y, z + 3, m.x, m.y, b + m.hoch * .6, 6)) continue; const s = d < R * .42 ? 3 : d < R * .72 ? 2 : m.lage === 'liegt' ? 0 : 1; if (s) treffer(S, m, s + (m.ki ? 1 : 0), { a: Math.atan2(m.y - y, m.x - x), x, y }); }
  for (const e of S.leute) if (e.ki && da(e) && art !== 'granate') { const d = Math.hypot(e.x - x, e.y - y); if (d < 900) hoert(S, e, x, y, 'knall', 1 - d / 900); }
}
function bombeTick(S, dt) {
  const K = S.karte;
  for (const b of S.bomben) { b.t += dt;
    if (b.art === 'granate') { if (b.t >= b.lunte) { b.weg = 1; knall(S, b.x, b.y, 'granate'); } continue; }
    if (b.art === 'kohle' && b.liegt) { b.weg = 1; fx(S, 'stein', b.x, b.y); laerm(S, b.x, b.y, 250, S.held, 'stein'); zaehlHoert(S, b.x, b.y); continue; }
    const X = b.x + b.vx * dt, Y = b.y + b.vy * dt; if (K.fest(X, Y) && b.z < K.z(X, Y)) { b.vx *= -.3; b.vy *= -.3; } else { b.x = X; b.y = Y; } b.z += b.vz * dt; b.vz -= 340 * dt; b.dreh += dt * 9; const g = K.z(b.x, b.y) + 1.5;
    if (b.z <= g) { if (b.vz < -40) fx(S, 'aufschlag', b.x, b.y); b.z = g; b.vz = Math.max(0, -b.vz * .25); const [gx, gy] = K.gefaelle(b.x, b.y), f = Math.exp(-dt * 3.4); b.vx = b.vx * f - gx * 210 * dt; b.vy = b.vy * f - gy * 210 * dt; b.liegt = 1; }
    if (b.t >= b.lunte) { b.weg = 1; knall(S, b.x, b.y, 'mills'); } }
  S.bomben = S.bomben.filter(b => !b.weg);
}

/* ----- Der Held -----
   Eingabe E: sx, sy (Laufrichtung, Länge 0 bis 1), zielt, za (Winkel), Tasten als Kanten: schuss, runter, egon, feuer, verband, wurf { x, y } */
function heldTick(S, E, dt) {
  const h = S.held, K = S.karte, ohne = S.D.ohne; if (h.zieht && E.zielt) laessLos(S); /* Wer zielt, braucht beide Hände */ const z = h.zieht ? S.egon : null, m = Math.min(1, Math.hypot(E.sx || 0, E.sy || 0)); if (h.tot) return; h.druck = Math.max(0, h.druck - dt * .35); h.takt = Math.max(0, h.takt - dt);
  if (E.runter) { h.liegt = !h.liegt; fx(S, 'kleid', h.x, h.y); }
  h.zielt = (E.zielt || E.schuss && h.zielt) && !z ? (h.zielt || 0) + dt : 0; h.puls = Math.max(0, h.zielt ? (h.puls ?? 2.4) - dt : Math.min(2.4, (h.puls ?? 2.4) + dt * .8)); // Atem anhalten: So lange steht die Zeit fast still
  let v = m < .08 ? 0 : z ? (h.liegt ? 21 : 37) * (.4 + .6 * m) : h.liegt ? 30 * (.35 + .65 * m) : m > .82 ? 96 : 18 + 42 * m; if (h.traegt) v = Math.min(v, h.traegt.schwer ? 40 : 62); if (S.lied?.an) v = Math.min(v, 58); v *= 1 - .09 * h.wunden; if (S.ka) v *= kalterFuss(S); if (S.sl?.an) v = Math.min(v, S.sl.last ? 46 : 66); if (S.ha) v = haltungFuss(S, v); if (S.ba) v = bandFuss(S, v); if (S.hs) v = hausFuss(S, v); if (S.ru && (S.ru.arm || S.ru.trage)) v = Math.min(v, S.ru.arm ? 46 : 62); if (h.zielt) v *= .32; if (h.schneidet > 0) v = 0;
  const a = Math.atan2(E.sy, E.sx); if (v) bewege(S, h, Math.cos(a) * v, Math.sin(a) * v, dt); else h.v *= Math.max(0, 1 - dt * 12); if (h.v < .5) h.v = 0;
  if (h.zielt) drehe(h, E.za, dt, 12); else if (v) drehe(h, z ? Math.atan2(z.y - h.y, z.x - h.x) : a, dt, 9);
  /* Haltung: liegen, geduckt gehen, laufen; beim Zielen gerade so hoch wie nötig */
  let l = h.liegt ? 'liegt' : v > 70 ? 'steht' : 'kniet'; if (!h.liegt && v > 1 && v <= 70) l = 'steht'; if (h.zielt && !ohne) { const q = zielpunkt(S, h, E.za), n = haltungFuer(S, h, q.x, q.y, q.z); if (n && HOCH[n] > HOCH[l]) l = n; } h.lage = l; const ho = l === 'steht' && v <= 70 && !h.zielt ? 20 : HOCH[l]; h.hoch += (ho - h.hoch) * Math.min(1, dt * 11);
  /* Zielen: ruhige Hand braucht Zeit */
  const W = WAFFE[h.waffe || 'p08']; h.streu = !h.zielt ? W.streu[0] : misch(W.streu[0], W.streu[1] * (1 + h.wunden * .35) * (h.lage === 'liegt' ? .8 : 1), 1 - (1 - Math.min(1, h.zielt / W.ruhig)) ** 2) + h.v * .0022 + h.druck * .03 + istKalt(S) * .1;
  if (h.laedt > 0) { h.laedt -= dt; if (h.laedt <= 0) { const n = Math.min(W.mag, h.vorrat); h.mag = n; h.vorrat -= n; fx(S, 'geladen', h.x, h.y); } }
  /* Ohne Waffe: ein Stück Kohle werfen. Wer es hört, geht nachsehen. Auf einem Kohlenhaufen füllt er sich die Taschen */
  if (ohne) { if (h.zielt) { const d = klemm(E.zd || 120, 50, 330); h.zw = [klemm(h.x + Math.cos(h.a) * d, 12, K.w - 12), klemm(h.y + Math.sin(h.a) * d, 12, K.h - 12)]; }
    if (S.D.wurf?.nie) h.zw = null; if (E.schuss && h.takt <= 0 && h.zw) { if (h.kohle > 0) { h.kohle--; h.takt = .7; h.wurf = S.t; S.wuerfe = (S.wuerfe || 0) + 1; const [x, y] = h.zw, T = .35 + Math.hypot(x - h.x, y - h.y) / 330, z0 = boden(S, h) + 18; S.bomben.push({ art: 'kohle', x: h.x, y: h.y, z: z0, vx: (x - h.x) / T, vy: (y - h.y) / T, vz: (K.z(x, y) + 2 - z0) / T + 170 * T, t: 0, lunte: 9, von: 'held', dreh: 0 }); fx(S, 'wurf', h.x, h.y); } else fx(S, 'leer', h.x, h.y); h.zw = null; }
    if (K.stoff(h.x, h.y) === STOFF.kohle && h.kohle < 4) { h.kohle = 4; S.tipps.push('kohle'); fx(S, 'fund', h.x, h.y); } }
  else if (E.schuss && !z && h.takt <= 0 && !(h.laedt > 0)) { if (h.mag > 0) { const q = zielpunkt(S, h, h.a); h.mag--; h.takt = W.takt; feuer(S, h, h.waffe || 'p08', winkel(q.a + zuf2(S) * h.streu), q.x, q.y, q.z); if (W.stoss) h.stoss = W.stoss - 1; h.zielt = Math.min(h.zielt, .25); if (!h.mag && h.vorrat) { h.laedt = W.laden; fx(S, 'laden', h.x, h.y); } } else fx(S, 'leer', h.x, h.y); }
  if (E.wurf && h.granaten > 0 && !z) { h.granaten--; h.wurf = S.t; wirf(S, h, E.wurf.x, E.wurf.y); }
  if (E.verband && h.verband > 0) { const g = verbandFuer(S); if (g) { h.verband--; if (g === h) h.wunden--; else if (g.kam) { g.wund = 0; g.aus = 0; S.kamheil = (S.kamheil || 0) + 1; } else { g.blut = Math.min(100, g.blut + 30); g.verbunden = 1; } fx(S, 'verband', g.x, g.y); regie(S, 'verband', g); } }
  if (E.egon) { if (S.mo) { if (!E.arbeit || !arbeitHier(S)) mobRuf(S); } else if (S.hs) { if (!E.arbeit || !arbeitHier(S)) bettRuf(S); } else if (!S.sl) egonRuf(S); else if (!E.arbeit || !arbeitHier(S)) schlittenRuf(S); } if (S.D.arbeit || S.bw || S.gt || S.eb || S.ka || S.lf || S.hs || S.mo) arbeitTick(S, E, m, dt); if (h.traegt) S.bw ? buchFallen(S) : lastAb(S); if (E.zug && S.gspur) S.gfolgt = S.gfolgt ? 0 : 1;
  if (E.feuer && S.egon.mg > 0) { S.egon.feuert = !S.egon.feuert; S.egon.folgt = 0; if (h.zieht) laessLos(S); regie(S, S.egon.feuert ? 'feuer' : 'feueraus'); }
  /* Drahtschere: Wer im Draht liegt oder steht, schneidet sich durch */
  if (h.schere && K.stoff(h.x + Math.cos(a) * 9, h.y + Math.sin(a) * 9) === STOFF.draht && m > .2) { h.schneidet = (h.schneidet || 0) + dt; if (h.schneidet > .85) { const x = h.x + Math.cos(a) * 12, y = h.y + Math.sin(a) * 12; K.schneide(x, y, 16); S.schnitte.push([x, y, 16]); h.schneidet = 0; fx(S, 'schnitt', x, y); laerm(S, x, y, 60, h, 'schnitt'); } } else h.schneidet = 0;
  if (h.v < 4 && h.lage === 'liegt') h.still = (h.still || 0) + dt; else h.still = 0;
  h.licht = hell(S, h.x, h.y, boden(S, h) + h.hoch * .8); h.auffaellig = auffaellig(S, h);
}
/* Arbeit mit den Händen: schneiden, heben, nachsehen. arbeit: [{ id, x, y, r, dauer, takt, laut, knopf, wenn (mehrere mit &), licht, nimmt: 1 (verbraucht eines von dem, was wurf nennt, und geht ohne nicht) }]. Alle takt Sekunden macht sie ein Geräusch, das laut weit reicht;
   flach heißt, dass er dabei liegen bleiben kann; licht heißt, dass dabei eine Taschenlampe brennt. Wer geht, wirft oder sich hinlegt, hört auf und fängt später dort wieder an */
const arbeitHier = S => S.jb ? null : S.wa ? S.wa.platt && S.wa.ersatz ? { id: 'rad', knopf: 'RAD WECHSELN', b: 'heben', x: S.held.x, y: S.held.y } : null : S.bw && buchArbeit(S) || (S.gt || S.eb) && geraetArbeit(S) || S.ka && kaltArbeit(S) || (S.D.arbeit || []).find(q => S.getan[q.id] === undefined && (!q.nimmt || S.held.kohle > 0) && Math.hypot(q.x - S.held.x, q.y - S.held.y) < q.r && (!q.wenn || q.wenn.split(' & ').every(c => wahrheit(S, c)))) || S.me && mengeArbeit(S) || S.lf && feldArbeit(S) || S.mi && minenArbeit(S) || S.hs && hausArbeit(S) || S.mo && mobArbeit(S);
function arbeitTick(S, E, m, dt) {
  const h = S.held, q = arbeitHier(S); if (E.arbeit) { S.tut = S.tut || !q ? '' : q.id; if (S.tut && !q.flach) h.liegt = 0; } if (!S.tut) return; if (!q || q.id !== S.tut || m > .3 || h.liegt && !q.flach || h.zielt) { S.tut = ''; return; }
  dt *= klammeHand(S); const a = S.werk[q.id] = (S.werk[q.id] || 0) + dt, n = Math.floor(a / q.takt); drehe(h, Math.atan2(q.y - h.y, q.x - h.x), dt, 8); if (n > Math.floor((a - dt) / q.takt)) { fx(S, q.licht ? 'kleid' : 'schnitt', q.x, q.y); if (q.laut) laerm(S, h.x, h.y, q.laut, h, 'schnitt'); }
  if (q.licht && !S.lichter.some(l => l.wer === 'lampe')) S.lichter.push({ art: 'blitz', wer: 'lampe', x: q.x, y: q.y, z: S.karte.z(q.x, q.y) + 16, k: .5, k0: .5, r: 90, t: 0, dauer: .6 });
  if (a >= q.dauer && q.nach) { delete S.werk[q.id]; S.tut = ''; q.nach(S); return; } if (a >= q.dauer) { S.getan[q.id] = S.t; S.tut = ''; if (q.nimmt) h.kohle--; fx(S, 'fund', q.x, q.y); }
}
/* Wie sehr jemand auffällt: Licht, Haltung, Bewegung */
/* Im Hafen (tarn) trägt er eine Arbeitsjacke: Wer aufrecht geht, fällt von Weitem kaum auf, wer rennt oder im Licht kriecht, schon */
const auffaellig = (S, m) => S.D.tarn ? (m.licht ?? 0) * (m.v > 65 ? 1.7 : m.hoch < 9 ? m.v > 6 ? .7 : .22 : .32) : (m.licht ?? hell(S, m.x, m.y, boden(S, m) + m.hoch * .8)) * (m.hoch < 9 ? .22 : m.hoch < 17 ? .6 : 1) * (m.v > 65 ? 1.5 : m.v > 6 ? 1 : .36);
/* Wohin die Waffe in Richtung a zeigt: auf den sichtbaren Gegner, der der Richtung am nächsten ist, sonst flach übers Feld */
function zielpunkt(S, h, a) {
  let b = null, bw = .17; for (const e of S.leute) if (e.ki && da(e) && e.zustand !== 'haende' && (e.sicht > .2 || e.gemerkt > S.t - .4)) { const d = abst(e, h), w = Math.abs(winkel(Math.atan2(e.y - h.y, e.x - h.x) - a)) * (1 + d / 900); if (w < bw + 7 / d) { bw = w; b = e; } }
  if (b) { const A = Math.atan2(b.y - h.y, b.x - h.x), o = boden(S, b), f = [.6, .78, .92].find(f => S.karte.frei(h.x, h.y, boden(S, h) + 15, b.x, b.y, o + b.hoch * f, 11)) ?? .6; return { x: b.x, y: b.y, z: o + b.hoch * f, a: winkel(a + winkel(A - a) * .8), e: b }; }
  const x = h.x + Math.cos(a) * 170, y = h.y + Math.sin(a) * 170; return { x, y, z: S.karte.z(x, y) + 11, a };
}
const verbandFuer = S => { const h = S.held, e = S.egon, k = S.kam?.find(m => m.wund && !m.fort && abst(h, m) < 40); if (k && (k.aus || !h.wunden)) return k; return e.da && !e.fort && !e.verbunden && abst(h, e) < 40 && h.wunden < 2 ? e : h.wunden ? h : e.da && !e.fort && abst(h, e) < 40 && e.blut < 70 ? e : null; };

/* ----- Der Verwundete ----- */
const NAH = 36;
function egonRuf(S) { const h = S.held, e = S.egon; if (!e.da || e.fort) return; if (h.zieht) return laessLos(S); if (abst(h, e) < NAH) { h.zieht = 1; e.folgt = 0; e.feuert = 0; h.zielt = 0; fx(S, 'kleid', h.x, h.y); regie(S, 'zieht'); } else { e.folgt = !e.folgt; e.feuert = 0; regie(S, e.folgt ? 'komm' : 'bleib'); } }
function laessLos(S) { S.held.zieht = 0; }
function egonTick(S, dt) {
  const e = S.egon, h = S.held; if (!e.da || e.fort) return; e.druck = Math.max(0, e.druck - dt * .3); e.takt = Math.max(0, e.takt - dt); let v = 0;
  if (h.zieht) { const d = abst(h, e); if (d > 30) { const a = Math.atan2(h.y - e.y, h.x - e.x), s = Math.min(90, (d - 30) * 9); bewege(S, e, Math.cos(a) * s, Math.sin(a) * s, dt); if (d > 60) { e.x = h.x - Math.cos(a) * 58; e.y = h.y - Math.sin(a) * 58; } v = 1; } drehe(e, Math.atan2(h.y - e.y, h.x - e.x), dt, 6); if (h.tot) h.zieht = 0; }
  else if (e.folgt) { const d = abst(h, e); if (d < 34) { e.folgt = 0; } else if (e.druck < .7) { const a = Math.atan2(h.y - e.y, h.x - e.x); drehe(e, a, dt, 4); bewege(S, e, Math.cos(a) * 19, Math.sin(a) * 19, dt); v = 1.6; } }
  if (!v) e.v *= Math.max(0, 1 - dt * 10);
  e.blut = Math.max(0, e.blut - dt * (e.verbunden ? .11 : .24) * (1 + v * .35)); e.lage = 'liegt'; let ho = 6;
  /* Feuerschutz: Er schiebt sich an den Rand und hält auf, was er sieht oder was gerade geschossen hat */
  if (e.feuert) {
    let z = null, zd = 1e9; for (const g of S.leute) if (g.ki && da(g) && g.zustand !== 'haende') { const d = abst(g, e); if (d < 560 && d < zd && (g.sicht > .15 || g.schoss > S.t - 1.5 || d < 90) && haltungFuer(S, e, g.x, g.y, mitte(S, g))) { zd = d; z = g; } }
    if (z) { const l = haltungFuer(S, e, z.x, z.y, mitte(S, z)); ho = HOCH[l]; e.lage = l === 'steht' ? 'kniet' : l; drehe(e, Math.atan2(z.y - e.y, z.x - e.x), dt, 5); const W = WAFFE.mg14; if (e.takt <= 0 && e.hoch > ho - 3 && Math.abs(winkel(Math.atan2(z.y - e.y, z.x - e.x) - e.a)) < .1) { e.salve ??= 4; feuer(S, e, 'mg14', e.a + zuf2(S) * W.streu, z.x, z.y, mitte(S, z)); e.mg--; e.takt = W.takt; if (--e.salve <= 0 || !e.mg) { e.takt = W.pause; e.salve = undefined; } if (!e.mg) { e.feuert = 0; regie(S, 'leer'); } } }
  }
  e.hoch += (ho - e.hoch) * Math.min(1, dt * 6); e.licht = hell(S, e.x, e.y, boden(S, e) + e.hoch); e.auffaellig = auffaellig(S, e);
}

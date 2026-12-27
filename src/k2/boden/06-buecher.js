/* ===== ZU FUSS: Bücherwand und Kameraden (Madrid 1936) =====
   buecher { regale [{ x, y, r, n Armladungen, seiten je Armladung, titel [Bücher], schwer }], waende [[x0, y0, x1, y1], …] (Fensteröffnungen), hoch [Höhe ohne Bücher, mit einer, zwei, drei Armladungen] }:
     Hannes nimmt am Regal einen Arm voll (Knopf BÜCHER) und stapelt ihn in ein Fenster. Jede Armladung macht die Wand höher und dicker. Ein Geschoss kommt 200 bis 500 Seiten weit: Ist die Wand dicker, bleibt es stecken, sonst kommt es matt hindurch.
     Jeder Treffer reißt Seiten heraus. Wer trägt, kann nicht rennen und nicht schießen; wer zielt oder sich hinlegt, lässt fallen. Bedingungen: seiten n (alle Wände zusammen), wand i n (Armladungen im Fenster i), steckt n (so viele Geschosse stecken).
   kameraden [{ id, x, y, tracht, waffe }]: Leute an ihrem Fenster, die selbst schießen, sich ducken und verwundet werden, aber nicht sterben. Zweimal getroffen, liegen sie, bis Hannes sie verbindet.
   S.heb [[x0, y0, x1, y1, Höhe, fest, Stoff], …]: Stellen, die während des Einsatzes höher oder niedriger werden (Bücher, eingestürzte Mauern). Anweisung „stuerz x0 y0 x1 y1 Höhe“. */
Karte.prototype.heben = function ([x0, y0, x1, y1, h, fest = 1, stoff], mit) { for (let j = Math.max(0, Math.ceil(y0 / ZELLE)); j <= Math.min(this.ny - 1, Math.floor(y1 / ZELLE)); j++) for (let i = Math.max(0, Math.ceil(x0 / ZELLE)); i <= Math.min(this.nx - 1, Math.floor(x1 / ZELLE)); i++) { const p = j * this.nx + i; this.Z[p] = h + (mit ? Math.sin(i * 1.7 + j * 2.3) * h * .22 : 0); this.F[p] = fest; if (stoff !== undefined) this.M[p] = stoff; } this.stand++; };
function hebe(S, q, mit) { (S.heb ??= []).push([...q, mit ? 1 : 0]); S.karte.heben(q, mit); }
const BWEIT = [200, 500], BSTAPEL = 3;
function buchNeu(S) { const B = S.D.buecher; if (B) { S.bw = B.waende.map(() => ({ b: [], t: -9 })); S.br = B.regale.map(q => q.n); S.bz = []; S.steckt = 0; S.durch = 0; for (const q of B.waende) S.karte.heben([...q, B.hoch[0], 1]); } if (S.D.kameraden) S.kam = S.D.kameraden.map(q => neuerMensch(S, { seite: 'd', kam: 1, leise: 1, lage: 'kniet', takt: 1 + zuf(S) * 2, nr: S.leute.length, a: -1.57, a0: -1.57, px: q.x, py: q.y, ...q })); }
const seitenVon = w => w.b.reduce((s, q) => s + q.s, 0);
function buchHoehe(S, i) { const B = S.D.buecher, w = S.bw[i], h = B.hoch[w.b.length]; if (w.h !== h) { w.h = h; hebe(S, [...B.waende[i], h, 1]); } }
/* Was es an den Büchern gerade zu tun gibt; arbeitHier (01-regeln.js) fragt hier zuerst */
function buchArbeit(S) {
  const h = S.held, B = S.D.buecher; if (h.zielt) return; if (!h.traegt) { const i = B.regale.findIndex((q, i) => S.br[i] > 0 && Math.hypot(q.x - h.x, q.y - h.y) < q.r); if (i < 0) return; const q = B.regale[i]; return { id: 'regal' + i, x: q.x, y: q.y, dauer: q.schwer ? 1.5 : 1.05, takt: .3, laut: 40, knopf: 'BÜCHER', b: 'buch', nach(S) { S.br[i]--; S.held.traegt = { s: q.seiten, t: q.titel[S.br[i] % q.titel.length], schwer: q.schwer ? 1 : 0, f: i }; fx(S, 'buch', q.x, q.y); regie(S, 'nimmt'); } }; }
  const i = B.waende.findIndex(([a, b, c, d], i) => S.bw[i].b.length < BSTAPEL && h.x > a - 14 && h.x < c + 14 && Math.abs(h.y - (h.y > d ? d : b)) < 38); if (i < 0) return; const [a, b, c, d] = B.waende[i];
  return { id: 'fenster' + i, x: (a + c) / 2, y: (b + d) / 2, dauer: .75, takt: .25, laut: 40, knopf: 'STAPELN', b: 'buch', nach(S) { const q = S.held.traegt; S.bw[i].b.push({ s: q.s, t: q.t, f: q.f }); S.held.traegt = null; S.gestapelt = (S.gestapelt || 0) + 1; buchHoehe(S, i); fx(S, 'buch', (a + c) / 2, d); regie(S, 'stapelt'); } };
}
function buchFallen(S) { const h = S.held; if (h.traegt && (h.zielt || h.liegt)) { fx(S, 'buchfall', h.x, h.y); h.traegt = null; } }
/* Ein Geschoss trifft die Bücher: 1 heißt, es bleibt stecken */
function buchTrifft(S, q) {
  const B = S.D.buecher; for (let i = 0; i < B.waende.length; i++) { const [a, b, c, d] = B.waende[i]; if (q.x < a || q.x > c || q.y < b - 2 || q.y > d + 2) continue; const w = S.bw[i]; if (!w.b.length || q.durch === i) return 0;
    const n = BWEIT[0] + zuf(S) * (BWEIT[1] - BWEIT[0]) | 0, dick = seitenVon(w), o = w.b.at(-1), weg = 26 + zuf(S) * 34; q.durch = i; w.t = S.t; o.s -= weg; const steckt = dick > n; S.bz.push({ x: q.x, y: (b + d) / 2, t: S.t, n, titel: o.t, steckt }); if (S.bz.length > 6) S.bz.shift(); fx(S, 'papier', q.x, d, { a: q.a });
    if (o.s <= 0) { w.b.pop(); buchHoehe(S, i); fx(S, 'buchfall', q.x, d + 8); regie(S, 'buchweg'); } if (steckt) { S.steckt++; if (S.steckt === 1 || n > 344 && n < 358) S.seite = n; regie(S, 'steckt'); return 1; } S.durch++; q.w = 1; q.rest = Math.min(q.rest, 260); regie(S, 'durch'); return 2; }
  return 0;
}
/* Kameraden: schießen auf den nächsten, den sie sehen, und ducken sich, wenn es pfeift */
function kamTick(S, dt) {
  for (const m of S.kam) { if (m.fort) continue; m.druck = Math.max(0, m.druck - dt * .3); m.takt -= dt; m.licht = .5; let ho = 10; m.lage = 'kniet';
    if (Math.hypot(m.px - m.x, m.py - m.y) > 12 && !m.aus) { lauf(S, m, m.px, m.py, 62, dt); m.lage = 'steht'; m.hoch += (20 - m.hoch) * Math.min(1, dt * 8); continue; } m.v = 0;
    if (m.aus || m.druck > .55 || S.sz?.some(q => q.n > 0)) { m.lage = 'liegt'; m.hoch += (6 - m.hoch) * Math.min(1, dt * 9); continue; }
    let z = null, zd = 1e9; if (!S.D.ohne) for (const g of S.leute) if (g.ki && da(g) && !g.fried && g.zustand !== 'haende' && g.zustand !== 'flieht') { const d = abst(g, m) * (m.vorn ? 1 : 1 + Math.abs(winkel(Math.atan2(g.y - m.y, g.x - m.x) - m.a0)) * .6); if (d < 640 && d < zd && haltungFuer(S, m, g.x, g.y, mitte(S, g))) { zd = d; z = g; } }
    if (z) { const l = haltungFuer(S, m, z.x, z.y, mitte(S, z)), a = Math.atan2(z.y - m.y, z.x - m.x); drehe(m, a, dt, 4); if (m.takt < .7) { ho = HOCH[l]; m.lage = l; } if (m.takt <= 0 && m.hoch > ho - 3 && Math.abs(winkel(a - m.a)) < .1) { feuer(S, m, m.waffe || 'mauser', a + zuf2(S) * (m.streu ?? .075), z.x, z.y, mitte(S, z)); S.schuesse--; m.takt = 2.6 + zuf(S) * 2.6; } } else drehe(m, m.a0 + Math.sin(S.t * .4 + m.nr) * .3, dt, 2);
    m.hoch += (ho - m.hoch) * Math.min(1, dt * 7); }
}
function kamTrifft(S, m, q) { if (m.aus || S.t < (m.schon || 0)) return; m.schon = S.t + 2.5; m.druck = 1; m.wund = (m.wund || 0) + 1; fx(S, 'wund', m.x, m.y, { a: q.a }); if (m.wund >= 3) { m.aus = 1; regie(S, 'kamaus'); } else regie(S, 'kamwund'); }
const kamZiel = (S, id) => id === 'egon' && !S.egon.fort ? S.egon : S.kam?.find(m => m.id === id && !m.aus && !m.fort) || S.held;

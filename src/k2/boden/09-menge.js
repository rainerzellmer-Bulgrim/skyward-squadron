/* ===== ZU FUSS: Eine Menge, die stehen bleibt (Rosenstraße 1943) =====
   stand { platz [[x, y], …], aus [[x, y], …], keller [x, y], wachen [Trupp, …], halt, wort, leute [{ id, tracht, mut, dran, zweifel, ja }] }: Leute, die auf der Straße stehen, ohne dass jemand sie dazu bringt. Jeder hat Mut von 0 bis 1 und seinen Platz (platz, der Reihe nach).
     Mut kommt von den Nachbarn: Wer andere neben sich stehen sieht, bleibt. Er sinkt, wenn Wachen nahe sind (Trupps in wachen) und solange druck wirkt. Unter 0.14 weicht der Mensch in die nächste Seitenstraße aus (aus). Dort fasst er sich langsam und kommt von selbst wieder, oder Hannes holt ihn.
     Hannes kann zwei Dinge: UNTERHAKEN (er bringt jemanden mit seinem Nachbarn zusammen; wer untergehakt ist, verliert nur halb so viel Mut) und KOMMEN SIE (wer in der Seitenstraße steht, kommt mit zurück). Mit ruf (siehe 09-geraet.js) ruft er, und wer dasteht, ruft mit: Das macht allen Mut, auch denen in der Seitenstraße.
     dran: 0 sind von Anfang an da, 1, 2 … kommen mit „dazu 1“, „dazu 2“. zweifel sagt jemand, dessen Mut sinkt, ja, wenn man ihn unterhakt.
     Trupps mit greift: 1 gehen die Straße ab (pfad mit einem Ziel, dann sind sie fort): Wen sie erreichen, der weicht aus, auch untergehakt. Steht Hannes ihnen im Weg, nehmen sie ihn nach halt Sekunden mit (fang).
     Bedingungen: stehen n · stehenunter n · gehakt n (Paare) · geholt_ n · druck_ (es wird gerade gedroht oder geräumt).
     Anweisungen: druck Stärke Sekunden · dazu n · weichen (alle, sofort) · indenkeller (alle fort, Alarm) · vomkeller (alle wieder auf ihren Platz) · mut +.2 · vorfahrt x0 y0 x1 y1 Sekunden (der Lastwagen kommt) · abfahrt x y Sekunden.
     Gemeldet: weicht, kommtwieder, hakt, holt, griff (eine Wache steht vor dir), leer_. */
const stehtDa = m => m.me && !m.zu && !m.fort && Math.hypot(m.x - m.platz[0], m.y - m.platz[1]) < 26, stehende = S => S.leute.filter(stehtDa);
const armPaare = (S, m) => S.me.k.filter(k => k.includes(m.id)).length, wachen_ = S => S.leute.filter(m => m.ki && da(m) && S.D.stand.wachen.includes(m.trupp));
function mengeNeu(S) { const D = S.D.stand; if (!D) return; S.me = { k: [], druck: 0, dt: 0, griff: 0, n: 0, hall: 0, geholt: 0, best: 0, wagen: null }; D.leute.forEach((o, i) => { if (!o.dran) mengeRein(S, o, i, 1); }); }
function mengeRein(S, o, i, gleich) { const D = S.D.stand, p = D.platz[i], a = gleich ? p : D.aus[i % D.aus.length]; return neuerMensch(S, { seite: 'd', me: 1, id: o.id || 'me' + i, nr: S.leute.length, tracht: o.tracht, klein: o.klein, x: a[0] + (gleich ? 0 : i % 3 * 14 - 14), y: a[1] + (gleich ? 0 : i % 2 * 14), a: Math.PI, platz: p, mut: o.mut ?? .55, zweifel: o.zweifel, ja: o.ja, zu: 0 }); }
function mengeTick(S, dt) {
  const M = S.me, D = S.D.stand, h = S.held, W = wachen_(S), st = stehende(S); if (M.dt > 0 && (M.dt -= dt) <= 0) { M.druck = 0; regie(S, 'nachgelassen'); }
  if (S.rufe_ > M.n) { M.n = S.rufe_; const mit = st.filter(m => abst(m, h) < S.D.ruf.r); M.hall = Math.min(1, M.hall + .12 + mit.length * .045); for (const m of mit) { m.mut = Math.min(1, m.mut + .13); } for (const m of S.leute) if (m.me && m.zu === 1 && !M.druck) m.mut += .1; if (mit.length > 2) fx(S, 'chor', mit[0].x, mit[0].y, { n: mit.length }); }
  M.hall = Math.max(0, M.hall - dt * .09); M.best = Math.max(M.best, st.length);
  for (const q of W) if (q.greift && q.pfad && (Math.abs(q.y - q.pfad.at(-1)[1]) < 130 || (q.dauer_ = (q.dauer_ || 0) + dt) > 34)) q.fort = 1; // die Reihe ist durch
  for (const m of S.leute) { if (!m.me || m.fort) continue; let z = m.platz, v = 58;
    const arm = armPaare(S, m), w = W.reduce((b, q) => Math.min(b, abst(q, m)), 1e9), an = w < 130 ? 1 - w / 130 : 0;
    if (!m.zu) { const nb = st.filter(q => q !== m && abst(q, m) < 58).length + (abst(h, m) < 64 ? 1.6 : 0) + arm * .9, soll = Math.min(1, .2 + .1 * Math.min(6, nb) + M.hall * .24); m.mut += (soll - m.mut) * dt * .16; m.mut -= (M.druck * .085 + an * .24) * (arm ? .5 : 1) * dt; m.mut = klemm(m.mut, 0, 1); if (w < 52 && W.some(q => q.greift && abst(q, m) < 52)) m.mut = Math.min(m.mut, .1);
      if (m.mut < .34 && m.zweifel && S.t - (m.zt || -40) > 26 && S.t - (M.zt || -9) > 3 && abst(m, h) < 330) { m.zt = M.zt = S.t; S.rufe.push({ wer: m.id, t: m.zweifel, zeit: S.t, d: 1.7 + m.zweifel.length * .055 }); }
      if (m.mut < .14) { m.zu = 1; m.nach = D.aus.map(q => [q, Math.hypot(q[0] - m.x, q[1] - m.y) + W.reduce((s, g) => s + Math.max(0, 260 - Math.hypot(g.x - q[0], g.y - q[1])) * 3, 0)]).sort((a, b) => a[1] - b[1])[0][0]; M.k = M.k.filter(k => !k.includes(m.id)); fx(S, 'weicht', m.x, m.y); regie(S, 'weicht'); } }
    if (m.zu) { z = m.zu === 2 ? D.keller : m.nach; z = [z[0] + (m.nr % 4 - 1.5) * 17, z[1] + (m.nr % 3 - 1) * 17]; v = 96; if (m.zu === 1 && !M.druck && w > 190) { m.mut += dt * .017; if (m.mut > .5) { m.zu = 0; regie(S, 'kommtwieder'); } } if (m.zu === 2 && Math.hypot(z[0] - m.x, z[1] - m.y) < 26) m.weg_ = 1; }
    const X = z[0] - m.x, Y = z[1] - m.y, d = Math.hypot(X, Y); if (d > 7) { let a = Math.atan2(Y, X); if (m.um > S.t) a += m.ua; const x = m.x, y = m.y; drehe(m, a, dt, 7); bewege(S, m, Math.cos(a) * v, Math.sin(a) * v, dt); if (Math.hypot(m.x - x, m.y - y) < v * dt * .3 && !(m.um > S.t)) { m.um = S.t + .5; m.ua = (m.fest = -(m.fest || 1)) * 1.25; m.hak = (m.hak || 0) + 1; if (m.hak > 14) { m.x = z[0]; m.y = z[1]; m.hak = 0; } } } else { m.v *= Math.max(0, 1 - dt * 10); m.hak = 0; if (!m.zu) drehe(m, Math.PI + (m.mut < .3 ? Math.sin(S.t * 1.3 + m.nr) * 1.5 : Math.sin(S.t * .4 + m.nr) * .16), dt, 3); }
    m.lage = 'steht'; m.hoch += ((m.klein ? 14 : 24) - m.hoch) * Math.min(1, dt * 8); if ((m.lt_ = (m.lt_ || 0) - dt) <= 0) { m.lt_ = .2; m.licht = hell(S, m.x, m.y, boden(S, m) + m.hoch * .8); }
  }
  const nah = W.filter(q => q.greift && abst(q, h) < 52); if (nah.length) { if (!M.griff) { regie(S, 'griff'); fx(S, 'griff', h.x, h.y); } M.griff += dt; M.wer = nah[0].id; if (M.griff > (D.halt || 1.7)) S.aus = S.D.fang; } else M.griff = Math.max(0, M.griff - dt * 1.4);
  if (M.wagen?.t < M.wagen?.d) M.wagen.t += dt;
}
/* Unterhaken und zurückholen: was seine Hände hier tun können */
function mengeArbeit(S) {
  const M = S.me, h = S.held, nah = m => abst(m, h) < 40, aus = S.leute.filter(m => m.me && m.zu === 1 && !m.fort && abst(m, h) < 78);
  if (aus.length && !M.druck) { const m = aus.sort((a, b) => abst(a, h) - abst(b, h))[0]; if (abst(m, h) < 52) return { id: 'me_holt', x: m.x, y: m.y, dauer: .9, takt: .4, laut: 0, knopf: 'KOMMEN SIE', b: 'heben', nach() { for (const q of S.leute) if (q.me && q.zu === 1 && abst(q, h) < 105) { q.zu = 0; q.mut = Math.max(q.mut, .58); M.geholt++; } fx(S, 'hakt', h.x, h.y); regie(S, 'holt'); } }; }
  const m = stehende(S).filter(m => nah(m) && armPaare(S, m) < 2 && partner_(S, m)).sort((a, b) => a.mut - b.mut)[0]; if (!m) return null;
  return { id: 'me_' + m.id, x: m.x, y: m.y, dauer: .8, takt: .4, laut: 0, knopf: 'UNTERHAKEN', b: 'heben', nach() { const p = partner_(S, m); if (!p) return; M.k.push([m.id, p.id]); m.mut = Math.min(1, m.mut + .22); p.mut = Math.min(1, p.mut + .16); fx(S, 'hakt', m.x, m.y); if (m.ja && !m.jat) { m.jat = 1; S.rufe.push({ wer: m.id, t: m.ja, zeit: S.t, d: 1.8 + m.ja.length * .055 }); } regie(S, 'hakt'); } };
}
const kettig_ = (S, a, b) => { const o = [a], g = new Set(o); while (o.length) { const x = o.pop(); if (x === b) return 1; for (const k of S.me.k) if (k.includes(x)) { const y = k[0] === x ? k[1] : k[0]; if (!g.has(y)) { g.add(y); o.push(y); } } } return 0; };
const partner_ = (S, m) => stehende(S).filter(p => p !== m && abst(p, m) < 66 && armPaare(S, p) < 2 && !kettig_(S, m.id, p.id)).sort((a, b) => abst(a, m) - abst(b, m))[0];
Object.assign(GERAETWENN, { stehen: (S, r) => stehende(S).length >= +r[0], stehenunter: (S, r) => stehende(S).length < +r[0], gehakt: (S, r) => S.me.k.length >= +r[0], geholt_: (S, r) => S.me.geholt >= +r[0], druck_: S => S.me.druck > 0 });
Object.assign(GERAETTU, {
  druck: (S, r) => { S.me.druck = +r[0]; S.me.dt = +r[1] || 0; }, dazu: (S, r) => S.D.stand.leute.forEach((o, i) => { if (o.dran === +r[0]) mengeRein(S, o, i); }), mut: (S, r) => { for (const m of S.leute) if (m.me) m.mut = klemm(m.mut + +r[0], 0, 1); },
  weichen: S => { for (const m of S.leute) if (m.me && !m.zu) m.mut = Math.min(m.mut, .13); }, indenkeller: S => { S.me.k = []; for (const m of S.leute) if (m.me) { m.zu = 2; } }, vomkeller: S => { for (const m of S.leute) if (m.me) { m.zu = 0; m.weg_ = 0; m.mut = .56; m.x = m.platz[0]; m.y = m.platz[1]; } },
  vorfahrt: (S, r) => { const [a, b, c, d, t] = r.map(Number); S.me.wagen = { x0: a, y0: b, x1: c, y1: d, t: 0, d: t || 4 }; fx(S, 'lkw43', c, d); }, abfahrt: (S, r) => { const w = S.me.wagen; S.me.wagen = { x0: w.x1, y0: w.y1, x1: +r[0], y1: +r[1], t: 0, d: +r[2] || 4, rueck: 1 }; fx(S, 'lkw43', w.x1, w.y1); },
});

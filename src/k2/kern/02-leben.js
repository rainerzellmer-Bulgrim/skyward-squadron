/* ===== DAS LEBEN: Zustand, Faktenbuch, Menschen, Spätfolgen =====
   L ist reines JSON und wird genauso gespeichert.
     d Datum, akt, stn Station, da (angekommen), zug (Schritte in der Station), nach (nächste Station), held, ehe
     w Werte · buch Faktenbuch { name: { d, o, z, b } } · leute Abweichungen von LEUTE · zu Spätfolgen [{ d, bis, s, r }]
     wahr verborgene Wahrheiten · ges gesehene Szenen · verp versäumte Szenen · weg [[station, datum, held]] · erben [[wer, datum, grund]] */
const STN = {}, SZ = {}, AKTE = {}; // geladene Stationen, Szenen und Akte
const WAHR = {}; // Wahrheit -> { f: Frage, wenn: nur dann am Ende verraten, a: { antwort: [gewicht, Text] } }
/* Wo die Station gerade ist. 'orte' an der Station: [[ab Datum, Ort], …], wenn sie umzieht, während man dort ist. */
const ortStn = L => { const s = STN[L.stn] || {}; let o = s.ort || ''; for (const [ab, n] of s.orte || []) if (L.d >= ab) o = n; return o; };

function neuesLeben(saat) {
  const L = { v: 1, saat: saat | 0, r: saat | 0, d: '1910-05-01', akt: 0, stn: 'start', da: 1, zug: 0, nach: null, held: 'hannes', ehe: null,
    w: {}, buch: {}, leute: {}, zu: [], wahr: {}, ges: {}, verp: {}, weg: [], erben: [], aus: 0 };
  for (let i = 0; i < 4; i++) zufall(L);
  for (const [k, w] of Object.entries(WAHR)) L.wahr[k] = ziehe(L, Object.entries(w.a).map(([a, [g]]) => [a, g]));
  return L;
}
/* Faktenbuch: Die erste Eintragung zählt, spätere bringen nur neue Zeugen und Beweisstücke. */
function merke(L, n, { o, z, b } = {}) {
  const f = L.buch[n] ??= { d: L.d, o: o || L.wo || ortStn(L), h: L.held };
  if (z?.length) f.z = [...new Set([...(f.z || []), ...z])];
  if (b) f.b = b;
}
/* Menschen */
const person = (L, p) => L.leute[p] ??= {};
function lebt(L, p, d = L.d) {
  const b = LEUTE[p], s = L.leute[p]; if (!b) return false;
  const geb = s?.geb || b.geb; if (!geb || geb > d) return false;
  return !(b.tod && b.tod < d) && !(s?.tot && s.tot <= d);
}
const alter = (L, p) => { const g = L.leute[p]?.geb || LEUTE[p]?.geb; return g ? alterAm(g, L.d) : 0; };
const nameVon = (L, p) => L.leute[p]?.n || LEUTE[p].n;
const mannVon = (L, p) => (L.leute[p]?.g || LEUTE[p].g) === 'm';
function eigen(L, p, k) {
  switch (k) {
    case 'lebt': return lebt(L, p);
    case 'tot': return !!(LEUTE[p].geb || L.leute[p]?.geb) && !lebt(L, p);
    case 'alter': return alter(L, p);
    case 'mann': return mannVon(L, p);
    case 'da': return lebt(L, p) && !L.leute[p]?.fort && !!(LEUTE[p].nah || L.leute[p]?.kennt); // lebt, ist greifbar, man kennt sich
    case 'partner': return L.ehe === p; // verheiratet mit dem Helden
    case 'kennt': return !!(LEUTE[p].nah || L.leute[p]?.kennt);
  }
  return L.leute[p]?.[k] ?? LEUTE[p][k] ?? 0;
}
const KINDER = ['kind1', 'kind2', 'kind3'];
function kindKommt(L, g, n) {
  const k = KINDER.find(k => !L.leute[k]?.geb); if (!k) return;
  Object.assign(person(L, k), { geb: L.d, g: g === 'm' ? 'm' : 'w', n: n + ' Wieland', vor: n, kennt: 1, mit: L.ehe || '' });
}
/* Rollen besetzen: Jede Rolle ist eine Bedingung an eine Person, die beste gewinnt (Punkte, dann Beziehung, dann Zufall).
   Davor darf stehen: '?' (darf unbesetzt bleiben) und 'neu:' (man kennt sich noch nicht), 'fort:' (auch Verschwundene), 'tot:' (auch Tote).
   Echte Personen bekommt eine Rolle nur, wenn sie beim Namen genannt sind. */
const rolleVon = f => { const m = f.match(/^(\?)?(?:(neu|fort|tot):)?\s*(.+)$/); return { frei: !!m[1], auch: m[2] || '', q: m[3] }; };
function besetze(L, sz, vor) {
  const r = {}; if (!sz.rolle) return r;
  for (const [name, frage] of Object.entries(sz.rolle)) {
    if (vor?.[name] && lebt(L, vor[name])) { r[name] = vor[name]; continue; } // Spätfolge: derselbe Mensch wie damals
    const { frei, auch, q } = rolleVon(frage); let best = [], hoch = 0;
    for (const p in LEUTE) {
      if (p === L.held || Object.values(r).includes(p) || LEUTE[p].real && !new RegExp('\\b' + p + '\\b').test(q)) continue;
      if (auch !== 'tot' && !lebt(L, p) || auch !== 'fort' && L.leute[p]?.fort || auch !== 'neu' && !eigen(L, p, 'kennt')) continue;
      const s = pruefe(baumVon(q), { L, p }); if (!s) continue;
      const x = s + (L.leute[p]?.bez || 0) * .1; if (x > hoch + 1e-9) { hoch = x; best = [p]; } else if (Math.abs(x - hoch) < 1e-9) best.push(p);
    }
    if (best.length) r[name] = best.length > 1 ? best[wuerfel(L, best.length)] : best[0]; else if (!frei) return null;
  }
  return r;
}
/* Spätfolgen: Ein Zünder liegt mit Datum im Leben, bis die Szene an der Reihe ist. Passt sie dann nicht, versucht er es bis zum Ende seiner Frist. */
function spaeter(L, s, z, r) {
  let a, b, m;
  if (m = z.match(/^\+(\d+)([jt])$/)) { a = m[2] === 'j' ? voll(String(+L.d.slice(0, 4) + +m[1])).slice(0, 4) + L.d.slice(4) : plusTage(L.d, m[1]); if (a.endsWith('02-29')) a = a.slice(0, 8) + '28'; b = plusTage(a, m[2] === 'j' ? 540 : 60); }
  else [a, b] = spanne(z);
  if (b <= L.d) return;
  a = spaeteres(a, plusTage(L.d, 1));
  L.zu.push({ d: tagZwischen(L, a, plusTage(a, Math.min(tagNr(b) - tagNr(a), 400))), bis: b, s, ...(r && Object.keys(r).length ? { r: { ...r } } : {}) });
}
/* Tod und Erbfolge: Stirbt der Held, führt ab 1919 jemand aus der Familie die Akte weiter. */
function stirbt(L, p, grund) {
  if (!p || !lebt(L, p) || LEUTE[p].real) return;
  Object.assign(person(L, p), { tot: L.d, ...(grund ? { grund } : {}) });
  if (p === L.ehe) L.witwe = p;
  if (p === L.held) { L.erben.push([p, L.d, grund || '']); L.erbfall = 1; }
}
function erben(L, d) {
  const r = [];
  for (const k of KINDER) if (lebt(L, k, d) && !L.leute[k].fort && alterAm(L.leute[k].geb, d) >= 16) r.push(k);
  if (L.ehe && L.ehe !== L.held && lebt(L, L.ehe, d) && !L.leute[L.ehe]?.fort) r.push(L.ehe);
  if (L.held !== 'lene' && lebt(L, 'lene', d) && !L.leute.lene?.fort) r.push('lene');
  return r;
}

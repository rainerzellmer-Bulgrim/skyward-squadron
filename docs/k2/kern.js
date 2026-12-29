(() => {
'use strict';
/* ===== KAMPAGNE II „BLEIHIMMEL“: ZEIT UND ZUFALL =====
   Der Kern läuft ohne Browser, damit der Simulator (scripts/simulator.mjs) ganze Leben durchspielen kann.
   Datum: immer Text 'JJJJ-MM-TT', so lässt es sich mit < und > vergleichen. Kurz geschrieben auch 'JJJJ' und 'JJJJ-MM'.
   Zeitraum: 'von..bis', ein einzelnes Datum meint genau diesen Tag (oder Monat, oder dieses Jahr). */
const TAG = 864e5;
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const tagNr = d => Math.round(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / TAG);
const ausNr = n => new Date(n * TAG).toISOString().slice(0, 10);
const plusTage = (d, n) => ausNr(tagNr(d) + Math.round(n));
const spaeteres = (a, b) => a > b ? a : b;
function voll(s, ende) {
  if (s.length === 4) return s + (ende ? '-12-31' : '-01-01');
  if (s.length === 7) return ende ? ausNr(Date.UTC(+s.slice(0, 4), +s.slice(5, 7), 0) / TAG) : s + '-01';
  return s;
}
function spanne(s) { const [a, b] = String(s).split('..'); return [voll(a), voll(b ?? a, 1)]; }
const alterAm = (geb, d) => +d.slice(0, 4) - +geb.slice(0, 4) - (d.slice(5) < geb.slice(5) ? 1 : 0);
const datumText = d => `${+d.slice(8)}. ${MONATE[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const monatText = d => `${MONATE[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;

/* Zufall steckt im Leben (L.r), nicht in der Maschine: Ein gespeichertes Leben geht nach dem Laden genauso weiter. */
function zufall(L) {
  L.r = (L.r + 0x6D2B79F5) | 0;
  let t = Math.imul(L.r ^ L.r >>> 15, 1 | L.r);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
const wuerfel = (L, n) => Math.floor(zufall(L) * n);
const tagZwischen = (L, a, b) => { const x = tagNr(a), y = tagNr(b); return ausNr(x + wuerfel(L, Math.max(1, y - x + 1))); };
/* Gewichtet ziehen: [[was, gewicht], …] */
function ziehe(L, liste) {
  const s = liste.reduce((a, [, w]) => a + w, 0); let x = zufall(L) * s;
  for (const [was, w] of liste) if ((x -= w) < 0) return was;
  return liste.at(-1)?.[0];
}
/* ===== BEDINGUNGEN UND WIRKUNGEN =====
   Bedingung ('wenn'): Wörter mit & | ! ( ) und Vergleichen >= <= > < = !=
     luege_datum            Tatsache steht im Faktenbuch       luege_datum.zeuge   ein Zeuge lebt noch
     luege_datum.beleg      es gibt ein Beweisstück            luege_datum.jahre   Jahre seither
     harlow.lebt            harlow.tot, .kennt, .partner (verheiratet mit dem Helden), .alter, .bez (Beziehung -5 bis 5), .schuld, .weg (Wort) und alles, was Wirkungen setzen
     siege >= 5             Werte aus WERTE                    wahr.grossvater = musiker   verborgene Wahrheit
     jahr, alter, akt, datum >= 1935-09-15, stn = werk, bei.front (Merkmal der Station), kann.haft (Nachfolger mit Merkmal),
     kann.gefangen (auf diese Station folgt ein Lager), bei.fern (Haft, Exil, Osten: von hier kommt der Held nicht nach Hause)
     held = hannes, held.fliegt, held.mann                     war.<szene>, nicht.<szene> (gesehen, versäumt), kam.<station> (war dort)
     frei.<station>         an der Weiche: dieser Weg steht offen (für den Text weg einer Station)
     hier.wunde             was der Einsatz dieser Szene eben gemeldet hat: ein Merker oder eine Zahl (hier.siege >= 2)
     ehe = dora, ehe.lebt   der Partner als Person             eine Rolle der Szene heißt wie eine Person
   Das Ergebnis ist eine Zahl: 0 heißt nein, sonst die Zahl der erfüllten Wörter. So gewinnt die persönlichste Szene.

   Wirkung ('dann'), mit Komma getrennt:
     poplar @London ~egon+otto #foto   Tatsache mit Ort, Zeugen, Beweisstück
     siege +1 · geld -2 · ehe = dora · willi.weg = rot · jonas.bez +1
     trifft dora · stirbt jonas Grund · stirbt held Grund · fort nina
     kind m Karl            ein Kind kommt zur Welt
     nach gefa              sofort in diese Station, mitten in der jetzigen
     station endet          hier geschieht nichts mehr, als Nächstes kommt die Weiche
     vergeht 1941-12-10     die Szene erzählt mehr als einen Tag, danach ist es dieses Datum (oder später)
     folge szene 1935..1936 Spätfolge, auch: folge szene +2j, folge szene +30t */
const WERTE = {}; // Name -> Klartext, siehe 04-figuren.js
const LEUTE = {}; // Personen, siehe 04-figuren.js
const FAKTEN = {}; // Tatsache -> Text im Logbuch, kommt aus den Akten
const SPEZ = ['jahr', 'monat', 'alter', 'datum', 'akt', 'stn', 'held', 'ehe', 'niemand'];

const WORT = /\s*(?:(>=|<=|!=|[()&|!<>=])|(-?\d[\d.-]*)|([A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß.]*))/y;
function zerlege(s) {
  const t = []; WORT.lastIndex = 0; s = s.trimEnd();
  while (WORT.lastIndex < s.length) {
    const m = WORT.exec(s); if (!m) throw new Error('Bedingung unlesbar: ' + s);
    t.push(m[1] ? { z: m[1] } : m[2] !== undefined ? { v: /-\d+-/.test(m[2]) ? m[2] : +m[2] } : { w: m[3] });
  }
  return t;
}
/* Baum: ['&', …], ['|', …], ['!', x], ['a', name, vergleich, wert] */
function baum(s) {
  const t = zerlege(s); let i = 0;
  const oder = () => { const a = [und()]; while (t[i]?.z === '|') { i++; a.push(und()); } return a.length > 1 ? ['|', ...a] : a[0]; };
  const und = () => { const a = [teil()]; while (t[i]?.z === '&') { i++; a.push(teil()); } return a.length > 1 ? ['&', ...a] : a[0]; };
  const teil = () => {
    const x = t[i++]; if (!x) throw new Error('Bedingung endet zu früh: ' + s);
    if (x.z === '!') return ['!', teil()];
    if (x.z === '(') { const r = oder(); if (t[i++]?.z !== ')') throw new Error('Klammer fehlt: ' + s); return r; }
    if (!x.w) throw new Error('Wort erwartet: ' + s);
    if (t[i]?.z && /^[<>=]|^!=/.test(t[i].z)) { const v = t[i++].z, r = t[i++]; if (!r || r.z) throw new Error('Wert fehlt: ' + s); return ['a', x.w, v, r.w ?? r.v]; }
    return ['a', x.w];
  };
  const r = oder(); if (i < t.length) throw new Error('Rest in Bedingung: ' + s); return r;
}
const VERGLEICH = { '>=': (a, b) => a >= b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '<': (a, b) => a < b, '=': (a, b) => a === b, '!=': (a, b) => a !== b };

let HIER = {}; // Merker und Zahlen des Einsatzes, der in der laufenden Szene zu Ende ging (setzt ablauf in 03-text.js)
/* Wert eines Wortes. k = { L, r: Besetzung der Rollen, p: Person, für die gerade eine Rolle geprüft wird } */
function lese(name, k) {
  const L = k.L, i = name.indexOf('.');
  if (k.p && i < 0) return name === k.p || (LEUTE[k.p].bei || '').split(' ').includes(name) || eigen(L, k.p, name);
  const a = i < 0 ? name : name.slice(0, i), b = i < 0 ? '' : name.slice(i + 1);
  if (b) {
    if (a === 'hier') return HIER[b] ?? 0;
    if (a === 'wahr') return L.wahr[b];
    if (a === 'war') return L.ges[b] || 0;
    if (a === 'nicht') return !!L.verp[b];
    if (a === 'kam') return L.weg.some(w => w[0] === b);
    if (a === 'bei' && b === 'fern') return !!L.w.gefangen || FERN.test(STN[L.stn]?.bei);
    if (a === 'bei') return L.w.gefangen ? b === 'haft' : (STN[L.stn]?.bei || '').split(' ').includes(b);
    if (a === 'frei') return wegeVon(L).includes(b) && !!STN[b]?.tuer && !!offen(L, b);
    if (a === 'kann' && b === 'gefangen') return !!lagerVon(L);
    if (a === 'kann') return wegeVon(L).some(z => z === b || (STN[z]?.bei || '').split(' ').includes(b));
    const p = k.r?.[a] ?? (a === 'held' ? L.held : a === 'ehe' ? L.ehe : LEUTE[a] ? a : null);
    if (p) return eigen(L, p, b);
    if (a === 'ehe' || k.rollen?.includes(a)) return 0;
    const f = L.buch[a]; if (!f) return 0;
    if (b === 'beleg') return !!f.b;
    if (b === 'zeuge') return (f.z || []).some(z => lebt(L, z));
    if (b === 'jahre') return alterAm(f.d, L.d);
    throw new Error('Unbekannt: ' + name);
  }
  switch (a) {
    case 'jahr': return +L.d.slice(0, 4);
    case 'monat': return +L.d.slice(5, 7);
    case 'alter': return alter(L, L.held);
    case 'datum': return L.d;
    case 'akt': return L.akt;
    case 'stn': return L.stn;
    case 'held': return L.held;
    case 'ehe': return L.ehe || 0;
    case 'niemand': return L.niemand || 0; // die Familie ist ausgestorben
  }
  if (k.r?.[a]) return true; // eine freiwillige Rolle ist besetzt
  if (a in WERTE) return L.w[a] || 0;
  return !!L.buch[a];
}
function pruefe(b, k) {
  switch (b[0]) {
    case '&': { let s = 0; for (let i = 1; i < b.length; i++) { const x = pruefe(b[i], k); if (!x) return 0; s += x; } return s; }
    case '|': { let s = 0; for (let i = 1; i < b.length; i++) s = Math.max(s, pruefe(b[i], k)); return s; }
    case '!': return pruefe(b[1], k) ? 0 : 1;
  }
  const w = lese(b[1], k); if (!b[2]) return w ? 1 : 0;
  return VERGLEICH[b[2]](typeof b[3] === 'number' ? +w || 0 : w, b[3]) ? 1 : 0;
}
const BAUM = new Map(), WIRK = new Map();
const baumVon = s => { let b = BAUM.get(s); if (!b) BAUM.set(s, b = baum(s)); return b; };
const wenn = (s, k) => s ? pruefe(baumVon(s), k) : 1;

const FAKT = /^([a-zäöüß_][\wäöüß]*)((?:\s+[@~#][^@~#]+)*)$/;
function liesWirkung(s) {
  return s.split(',').map(x => x.trim()).filter(Boolean).map(x => {
    let m;
    if (m = x.match(/^trifft (\S+)$/)) return { a: 'trifft', p: m[1] };
    if (m = x.match(/^stirbt (\S+)(?: (.+))?$/)) return { a: 'stirbt', p: m[1], g: m[2] };
    if (m = x.match(/^fort (\S+)$/)) return { a: 'fort', p: m[1] };
    if (m = x.match(/^nach (\S+)$/)) return { a: 'nach', s: m[1] }; if (x === 'station endet') return { a: 'endet' }; if (m = x.match(/^vergeht (\d{4}-\d\d-\d\d)$/)) return { a: 'vergeht', d: m[1] };
    if (m = x.match(/^kind ([mw]) (\S+)$/)) return { a: 'kind', g: m[1], n: m[2] };
    if (m = x.match(/^folge (\S+) (\S+)$/)) return { a: 'folge', s: m[1], z: m[2] };
    if (m = x.match(/^([\wäöüß.]+)\s*([+-])\s*(\d+)$/)) return { a: '+', n: m[1], v: (m[2] === '-' ? -1 : 1) * m[3] };
    if (m = x.match(/^([\wäöüß.]+)\s*=\s*(\S+)$/)) return { a: '=', n: m[1], v: /^-?\d+$/.test(m[2]) ? +m[2] : m[2] };
    if (m = x.match(FAKT)) {
      const e = { a: 'fakt', n: m[1] };
      for (const t of m[2].match(/[@~#][^@~#]+/g) || []) { const v = t.slice(1).trim(); if (t[0] === '@') e.o = v; else if (t[0] === '~') e.z = v.split('+').map(q => q.trim()); else e.b = v; }
      return e;
    }
    throw new Error('Wirkung unlesbar: ' + x);
  });
}
const wirkungVon = s => { let w = WIRK.get(s); if (!w) WIRK.set(s, w = liesWirkung(s)); return w; };
function wirke(L, s, r) {
  if (!s) return;
  const wer = p => r?.[p] ?? (p === 'held' ? L.held : p === 'ehe' ? L.ehe : p);
  for (const e of wirkungVon(s)) switch (e.a) {
    case 'fakt': merke(L, e.n, { o: e.o, z: e.z?.map(wer).filter(p => p && !L.leute[p]?.fort), b: e.b }); break; // wer fort ist, hat nichts gesehen
    case 'trifft': person(L, wer(e.p)).kennt = 1; break;
    case 'fort': person(L, wer(e.p)).fort = 1; break;
    case 'stirbt': stirbt(L, wer(e.p), e.g); break;
    case 'nach': gehe(L, e.s); break;
    case 'endet': L.zug = 99; L.bis = L.d; break;
    case 'vergeht': L.d = spaeteres(L.d, e.d); break;
    case 'kind': kindKommt(L, e.g, e.n); break;
    case 'folge': spaeter(L, e.s, e.z, r); break;
    case '+': case '=': {
      const i = e.n.indexOf('.');
      if (i > 0) { const p = wer(e.n.slice(0, i)); if (!p) break; const o = person(L, p), k = e.n.slice(i + 1); o[k] = e.a === '=' ? wer(e.v) : grenze(k, (o[k] || 0) + e.v); }
      else if (e.n === 'ehe') { L.ehe = e.v === 'keine' ? null : wer(e.v); if (L.ehe) person(L, L.ehe).kennt = 1; }
      else L.w[e.n] = e.a === '=' ? e.v : grenze(e.n, (L.w[e.n] || 0) + e.v);
    }
  }
}
const grenze = (k, v) => k === 'bez' ? Math.max(-5, Math.min(5, v)) : Math.max(0, v);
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
/* ===== TEXTE: Schreibweise der Szenen =====
   Eine Anweisung pro Zeile, verwandt mit dem Drehbuch der ersten Kampagne (src/02-story.js):
     = maschine|druck|brief|zeitung|formular|kalender   neues Blatt (ohne Angabe: maschine)
     > Text              Erzähltext, immer in Du-Form, damit er für jeden passt, der die Akte führt
     ~ Text              Handschrift              # Text    Überschrift oder amtliche Zeile
     jonas: Text         jemand spricht (nur Lebende; Briefe Toter als ~); Miene in Klammern: jonas (froh): Text
     @ ort | person …    Tuschebild, Schreibweise oben in 11-tuschewerk.js. Rede wird selbst zum Bild mit Sprechblase, vor demselben Ort. [bedingung ? so | anders] geht auch hier
     ?? Frage            steht über den Antworten. Vor jeder Wahl muss klar sein, worum es geht: entweder eine ??-Zeile oder jemand hat eben etwas gefragt
     ? Antwort {wirkung} -> marke      aufeinanderfolgende ?-Zeilen gehören zusammen
     ?> Text             gehört zur Antwort darüber: was daraus wird. Nach einer Wahl darf nicht einfach das nächste Blatt kommen
     % heil 70, wund 10, gefangen 5 kann.gefangen  Schicksal: springt gewichtet zu einer Marke, Wort dahinter ist Bedingung
     {dann wirkung}      :marke        -> marke        -> ende
     ! niemandsland    ein Einsatz zu Fuß (src/k2/boden). Danach geht es bei der Marke weiter, die so heißt wie sein Ausgang (heim, gefangen …).
                       Was er melden kann, steht als einsaetze am Akt; wer ihn nicht spielt, bekommt eine Zeile aus raffer erzählt. §tote und so weiter sind seine Zahlen, §§tote schreibt sie als Wort
     {wenn bedingung} vor jeder Zeile
   Im Text: [bedingung ? so | anders], $jonas (Vorname), $jonas.name (voller Name), $er(rolle) $ihn(rolle) $ihm(rolle) $sein(rolle),
            $datum $jahr $alter $ort; Rollen und ehe und held gehen wie Personen. Großschreibung: $Er(rolle). */
const TEXTE = new Map();
const EINSATZ = /\[([^[\]?]+)\?([^[\]|]*)(?:\|([^[\]]*))?\]/g;
function liesText(t) {
  let T0 = TEXTE.get(t); if (T0) return T0;
  const ops = [], marke = {}; let wahl = null;
  for (let z of t.split('\n')) {
    z = z.trim(); if (!z) continue;
    let c = null, m;
    if (m = z.match(/^\{wenn ([^}]+)\}\s*(.*)$/)) { c = m[1].trim(); z = m[2]; }
    if (z[0] === '?' && z[1] === '>') { if (!wahl) throw new Error('Folge ohne Antwort: ' + z); (wahl.o.at(-1).f ||= []).push({ t: z.slice(2).trim(), c }); continue; }
    if (z[0] === '?' && z[1] !== '?') {
      m = z.match(/^\?\s*(.*?)\s*(?:\{([^}]*)\})?\s*(?:->\s*(\w+))?$/);
      if (!wahl) ops.push(wahl = { k: 'wahl', o: [] });
      wahl.o.push({ t: m[1], e: m[2] || '', z: m[3], c }); continue;
    }
    wahl = null;
    if (z[0] === '?') ops.push({ k: 'frage', t: z.slice(2).trim(), c });
    else if (z[0] === ':') marke[z.slice(1).trim()] = ops.length;
    else if (m = z.match(/^->\s*(\w+)$/)) ops.push({ k: 'geh', z: m[1], c });
    else if (m = z.match(/^\{dann ([^}]+)\}$/)) ops.push({ k: 'dann', e: m[1], c });
    else if (z[0] === '!') ops.push({ k: 'einsatz', e: z.slice(1).trim(), c });
    else if (z[0] === '%') ops.push({ k: 'los', c, o: z.slice(1).split(',').map(x => { const [a, g, w] = x.trim().split(/\s+/); return { z: a, g: +g, c: w }; }) });
    else if (z[0] === '=') ops.push({ k: 'blatt', b: z.slice(1).trim() || 'maschine', c });
    else if (z[0] === '>') ops.push({ k: 'text', t: z.slice(1).trim(), c });
    else if (z[0] === '~') ops.push({ k: 'hand', t: z.slice(1).trim(), c });
    else if (z[0] === '#') ops.push({ k: 'amt', t: z.slice(1).trim(), c });
    else if (z[0] === '@') ops.push({ k: 'bild', t: z.slice(1).trim(), c });
    else if (m = z.match(/^([a-z_]\w*)(?: \(([a-z ]+)\))?:\s*(.+)$/)) ops.push({ k: 'rede', w: m[1], m: m[2], t: m[3], c });
    else throw new Error('Zeile unlesbar: ' + z);
  }
  TEXTE.set(t, T0 = { ops, marke }); return T0;
}
const FUER = { er: ['er', 'sie'], ihn: ['ihn', 'sie'], ihm: ['ihm', 'ihr'], sein: ['sein', 'ihr'] };
function setze(L, t, r) {
  const k = { L, r }, wer = p => r?.[p] ?? (p === 'held' ? L.held : p === 'ehe' ? L.ehe : LEUTE[p] ? p : null);
  for (let v = null; v !== t;) { v = t; t = t.replace(EINSATZ, (_, c, a, b) => wenn(c.trim(), k) ? a.trim() : (b || '').trim()); } // von innen nach außen
  return t.replace(/\$([A-Za-z]+)\((\w+)\)/g, (_, f, p) => { const w = FUER[f.toLowerCase()][mannVon(L, wer(p)) ? 0 : 1]; return f[0] < 'a' ? w[0].toUpperCase() + w.slice(1) : w; })
    .replace(/\$(\w+)(?:\.(name))?/g, (_, p, voller) => {
      if (p === 'datum') return datumText(L.d); if (p === 'jahr') return L.d.slice(0, 4); if (p === 'alter') return String(alter(L, L.held)); if (p === 'ort') return L.wo || ortStn(L);
      const q = wer(p); if (!q) throw new Error('Unbekannt im Text: $' + p); return voller ? nameVon(L, q) : L.leute[q]?.vor || LEUTE[q].vor;
    }).replace(/ {2,}/g, ' ').replace(/ ([.,!?])/g, '$1').trim();
}
/* Ein Blatt abspielen. weiter() liefert die nächste Zeile oder { k: 'wahl', o: […] }, am Ende null; waehle(i) beantwortet die Wahl.
   Kommt { k: 'einsatz', id }, spielt die Oberfläche ihn und sagt mit melde({ aus, w, zahl }), wie er ausging. Wer nur weiter() ruft, bekommt den Zeitraffer.
   Oberfläche und Simulator benutzen dasselbe. */
const EINS = {}; // Einsätze: Name -> { modul, n, art, wahl, laedt, meldet, raffer: [{ g, aus, w, zahl, t }], probe, schluss }, kommen aus den Akten
const ZAHLWORT = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf'.split(' ');
function ablauf(L, text, r, danach) {
  const { ops, marke } = liesText(text), k = { L, r }; let pc = 0, offen = null, n = 0, aus = 0, lauf = null, zahl = {}, vorab = [], hier = {};
  const geh = z => { if (z === 'ende') pc = ops.length; else if (z in marke) pc = marke[z]; else throw new Error('Marke fehlt: ' + z); };
  const nimm = (ende, z = {}, t, w = {}) => { lauf = null; zahl = z; HIER = hier = { ...w, ...z }; geh(ende); vorab = t ? [{ k: 'text', t: setze(L, t, r) }] : []; };
  return {
    weiter() {
      HIER = hier;
      if (offen) throw new Error('Erst wählen');
      if (lauf) { const q = ziehe(L, EINS[lauf].raffer.map(q => [q, q.g])); wirke(L, q.w, r); nimm(q.aus, q.zahl, q.t, Object.fromEntries(liesWirkung(q.w).map(e => [e.n, 1]))); }
      if (vorab.length) return vorab.shift();
      while (pc < ops.length) {
        const o = ops[pc++]; if (++n > 2000) throw new Error('Szene läuft im Kreis');
        if (o.c && !wenn(o.c, k)) continue;
        switch (o.k) {
          case 'geh': geh(o.z); break;
          case 'dann': wirke(L, o.e, r); break;
          case 'los': { const l = o.o.filter(q => !q.c || wenn(q.c, k)).map(q => [q.z, q.g]); geh(ziehe(L, l)); break; }
          case 'wahl': offen = o.o.filter(q => !q.c || wenn(q.c, k)); if (!offen.length) throw new Error('Wahl ohne Antwort'); return { k: 'wahl', o: offen.map(q => setze(L, q.t, r)) };
          case 'einsatz': lauf = o.e; return { k: 'einsatz', id: o.e };
          case 'blatt': return { k: 'blatt', b: o.b };
          case 'bild': return { k: 'bild', t: o.t.includes('[') ? setze(L, o.t, r) : o.t, r };
          default: { const t = setze(L, o.t, r).replace(/(^|[.!?] )?§§(\w+)/g, (_, a, q) => { const z = zahl[q] ?? 0, t = ZAHLWORT[z] || String(z); return a === undefined ? t : a + t[0].toUpperCase() + t.slice(1); }).replace(/§(\w+)/g, (_, q) => zahl[q] ?? 0); if (t) return { k: o.k, w: o.w && (r?.[o.w] ?? (o.w === 'held' ? L.held : o.w === 'ehe' ? L.ehe : o.w)), m: o.m, t, ...(o.w === 'held' && { ich: 1 }) }; }
        }
      }
      if (!aus) { aus = 1; danach?.(); }
      return null;
    },
    melde({ aus: ende, w = {}, zahl: z }) { for (const f in w) if (w[f] && FAKTEN[f]) merke(L, f); nimm(ende, z, '', w); }, // was keinen Satz im Logbuch hat, bleibt im Einsatz
    bald: () => !vorab.length && !lauf && (pc >= ops.length || ops[pc].k === 'wahl' || ops[pc].k === 'frage'), leer: () => pc >= ops.length, // kommt als Nächstes eine Frage (oder nichts mehr)?
    waehle(i) { HIER = hier; const q = offen[i]; offen = null; wirke(L, q.e, r); if (q.z) geh(q.z); for (const f of q.f || []) if (!f.c || wenn(f.c, k)) { const t = setze(L, f.t, r); if (t) vorab.push({ k: 'text', t }); } return q; },
  };
}
/* ===== REGIE: Was geschieht als Nächstes? =====
   schritt(L) lässt die Zeit weiterlaufen und liefert, was zu zeigen ist:
     { art: 'lade', akt }          dieser Akt fehlt noch (die Oberfläche lädt ihn nach und fragt noch einmal)
     { art: 'akt', nr }            ein Akt beginnt
     { art: 'station', id, neu }   Ankunft in einer Lebensstation (neu: zum ersten Mal mit den Augen des Erben)
     { art: 'szene', id, r }       eine Szene mit besetzten Rollen (hat sie ein ort, spielt sie in der Heimat und nicht dort, wo die Station ist)
     { art: 'tag', d, wahl }       ein Kalendertag mit mehreren Möglichkeiten, der Rest wird versäumt
     { art: 'weiche', wege }       wohin im Leben? Vorher spielt spiele(L, s) den Text weg der Station; steht nur ein Weg offen, ist es eben nur einer
     { art: 'erbe', tot, wer }     der Held ist tot, jemand führt die Akte weiter
     { art: 'ende' }
   auftakt an einer Station: diese Szene (art: 'folge') spielt noch am Tag der Ankunft, vor allem anderen.
   Alles hängt nur an L (auch der Zufall). Gespeichert wird L vor dem Aufruf; nach dem Laden kommt derselbe Schritt noch einmal. */
const EINSTIEG = { 5: 'arb werkst fabr', 6: 'bau seg plei gross', 7: 'still werk33 netz', 8: 'heim retter', 9: 'ug ug41', 10: 'ug42 vers', 11: 'vers44', 12: 'bef berl', 13: 'grab' };
const AKTZEIT = { 1: '1910..1914-10', 2: '1914-11..1916-12', 3: '1917', 4: '1918..1919-01', 5: '1919-02..1923', 6: '1924..1932', 7: '1933..1936-07', 8: '1936-08..1939-08', 9: '1939-09..1941-06-21', 10: '1941-06-22..1943-06', 11: '1943-07..1944', 12: '1945-01..1945-05', 13: '1945-06..1955' };
const aktAm = d => +Object.keys(AKTZEIT).find(n => spanne(AKTZEIT[n])[1] >= d) || 13;

const TAGE = {}; // Kalendertag mit Auswahl -> [was das für ein Tag ist, Frage], kommt als kalender aus den Akten
function nimmAkt(A) {
  if (AKTE[A.nr]) return; AKTE[A.nr] = A; A.z = spanne(A.zeit);
  Object.assign(FAKTEN, A.fakten); Object.assign(EINS, A.einsaetze);
  for (const [id, S] of Object.entries(A.stationen || {})) { S.id = id; S.akt = A.nr; S.z = spanne(S.zeit); S.weiter = (S.weiter || '').split(' ').filter(Boolean); if (S.erbe) S.erbe = S.erbe.split(' '); STN[id] = S; }
  for (const s of A.szenen || []) { s.akt = A.nr; s.z = spanne(s.zeit || A.zeit); s.wo = s.bei ? s.bei.split(' ') : null; if (SZ[s.id]) throw new Error('Szene doppelt: ' + s.id); SZ[s.id] = s; }
  Object.assign(TAGE, A.kalender); A.tage = {}; for (const s of A.szenen || []) if (s.art === 'tag') (A.tage[s.z[0]] ??= []).push(s);
}
const FERN = /\b(haft|ausland|england|frankreich|osten|befreier|straf)\b/; // von hier kommt der Held nicht nach Hause (bei.fern)
const hier = (L, wo) => !wo || (L.w.gefangen ? wo.includes('haft') : wo.some(w => w === L.stn || (STN[L.stn].bei || '').split(' ').includes(w))); // wer gerade gefangen wurde, ist nicht mehr dort, wo die Station ist
/* Szene passt? Liefert die Punktzahl. Ohne Angabe gilt eine Szene nur für Hannes; held: 'alle' oder 'erben'. */
function passt(L, s) {
  if ((L.ges[s.id] || 0) >= (s.oft || 1) || L.d < s.z[0] || L.d > s.z[1] || !hier(L, s.wo)) return 0;
  if (s.ort && !s.wo && (L.w.gefangen || FERN.test(STN[L.stn].bei))) return 0; // die Szene spielt in der Heimat, und der Held kommt nicht hin
  if (s.held === 'erben' ? L.held === 'hannes' : s.held !== 'alle' && L.held !== 'hannes') return 0;
  return wenn(s.wenn, { L, rollen: s.rolle ? Object.keys(s.rolle) : [] });
}
/* Unter allen passenden Szenen gewinnt die mit den meisten erfüllten Bedingungen; bei Gleichstand der Zufall. */
function waehleSzene(L) {
  const k = [];
  for (const nr of [0, L.akt]) for (const s of AKTE[nr]?.szenen || []) if (!s.art) { const p = passt(L, s); if (p) k.push([p + (s.gew || 0) - (L.ges[s.id] || 0) * 2, zufall(L), s]); }
  k.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, , s] of k) { const r = besetze(L, s); if (r) return { art: 'szene', id: s.id, r }; }
  return null;
}
/* Stationen: Fliegen muss man können, Soldat werden nur Männer zwischen 16 und 50. */
function offen(L, id) {
  const S = STN[id], bei = (S.bei || '').split(' ');
  if (bei.includes('flug') && !eigen(L, L.held, 'fliegt')) return 0;
  if (bei.includes('soldat')) { const a = alter(L, L.held); if (!mannVon(L, L.held) || a < 16 || a > 50) return 0; }
  return wenn(S.wenn, { L });
}
const wegeVon = L => { const S = STN[L.stn]; return !S ? [] : L.held !== 'hannes' && S.erbe ? S.erbe : S.weiter; };
const lagerVon = L => wegeVon(L).find(id => /gefangen/.test(STN[id].fall) && offen({ ...L, w: { ...L.w, gefangen: 1 } }, id)); // wohin man kommt, wenn man gefangen wird
function beginneAkt(L, nr) {
  const neu = L.akt < 1 && AKTE[0] ? [...AKTE[0].szenen, ...AKTE[nr].szenen] : AKTE[nr].szenen; L.akt = nr;
  for (const s of neu) if (s.art === 'fest' || s.art === 'still') { const [a, b] = s.z; if (b > L.d) L.zu.push({ d: tagZwischen(L, spaeteres(a, plusTage(L.d, 1)), b), bis: b, s: s.id }); }
}
/* Das nächste Ereignis bis zum Datum ziel: Kalendertage zuerst nach Datum, dann Spätfolgen. */
function ereignis(L, ziel) {
  for (let n = 0; n < 6000; n++) { // jeder Durchgang verbraucht einen Zünder oder einen Tag; im letzten Akt versuchen es zwanzig Szenen zehn Jahre lang alle vierzig Tage
    let z = null; for (const q of L.zu) if (q.d <= ziel && (!z || q.d < z.d)) z = q;
    let tag = null; for (const nr of [L.akt, L.akt + 1]) for (const d in AKTE[nr]?.tage || {}) if (d > L.d && d <= ziel && (!tag || d < tag)) tag = d;
    if (tag && (!z || tag <= z.d)) {
      L.d = tag; const wahl = [];
      for (const nr of [L.akt, L.akt + 1]) for (const s of AKTE[nr]?.tage[tag] || []) if (passt(L, s)) { const r = besetze(L, s); if (r) wahl.push({ id: s.id, r }); }
      if (wahl.length > 1) return { art: 'tag', d: tag, wahl };
      if (wahl.length) return { art: 'szene', ...wahl[0] };
      continue;
    }
    if (!z) return null;
    L.zu.splice(L.zu.indexOf(z), 1); L.d = spaeteres(L.d, z.d);
    const s = SZ[z.s], r = s && passt(L, s) ? besetze(L, s, z.r) : null;
    if (r) {
      if (s.art !== 'still') return { art: 'szene', id: s.id, r };
      L.ges[s.id] = 1; if (zufall(L) < (s.chance ?? 1)) wirke(L, s.dann, r);
      if (L.erbfall) return null;
    } else if ((!s || !L.ges[s.id]) && plusTage(L.d, 40) <= z.bis) L.zu.push({ ...z, d: plusTage(L.d, 40) });
  }
  throw new Error('Ereignisse ohne Ende');
}
function schritt(L) {
  L.wo = '';
  for (let n = 0; n < 300; n++) {
    if (L.aus) return { art: 'ende' };
    if (L.suche) { const e = einstieg(L); if (e) return e; }
    if (L.erbfall) {
      const tot = L.erben.at(-1), d = spaeteres(L.d, '1919-02-01'), wer = erben(L, d);
      if (wer.length) return { art: 'erbe', tot, wer };
      if (!AKTE[13]) return { art: 'lade', akt: 13 };
      delete L.erbfall; L.niemand = 1; L.nach = 'grab'; L.zu = [];
    }
    const nr = L.nach ? STN[L.nach].akt : Math.max(1, L.akt);
    for (const a of [nr, nr + 1]) if (a <= 13 && !AKTE[a]) return { art: 'lade', akt: a };
    if (L.stn === 'start' && !L.nach) { if (!L.akt) { beginneAkt(L, 1); return { art: 'akt', nr: 1 }; } return { art: 'weiche', wege: wegeVon(L) }; }
    if (L.nach) {
      const S = STN[L.nach], ziel = spaeteres(L.d, S.z[0]), e = ereignis(L, ziel);
      if (e) return e; if (L.erbfall) continue;
      L.d = ziel;
      if (S.akt !== L.akt) { beginneAkt(L, S.akt); return { art: 'akt', nr: S.akt }; }
      const neu = (L.weg.at(-1)?.[2] || 'hannes') !== L.held; L.stn = L.nach; L.nach = null; L.zug = 0; L.bis = spaeteres(S.z[1], plusTage(L.d, 20)); L.weg.push([S.id, L.d, L.held]); L.w.gefangen = 0;
      wirke(L, S.dann); if (S.auftakt) L.zu.push({ d: L.d, bis: L.d, s: S.auftakt }); return { art: 'station', id: S.id, ...(neu && { neu: 1 }) };
    }
    if (L.w.gefangen) { const f = lagerVon(L); if (f) { gehe(L, f); continue; } L.w.gefangen = 0; } // Gefangennahme beendet die Station sofort
    const S = STN[L.stn], zuege = S.zuege ?? 2, rest = tagNr(L.bis) - tagNr(L.d);
    const ziel = L.zug < zuege ? plusTage(L.d, Math.max(1, rest / (zuege - L.zug + 1) * (.6 + zufall(L) * .6))) : L.bis;
    const e = ereignis(L, spaeteres(L.d, ziel > L.bis ? L.bis : ziel));
    if (e) return e; if (L.erbfall) continue;
    L.d = spaeteres(L.d, ziel > L.bis ? L.bis : ziel);
    if (L.zug < zuege) { L.zug++; const s = waehleSzene(L); if (s) return s; continue; }
    /* Weiche: Erst das, was einem zustößt, dann das, was man wählen kann. */
    const w = wegeVon(L);
    if (!w.length) { // die letzte Zeile des Lebens
      const s = Object.values(SZ).find(s => s.art === 'schluss' && passt(L, s)); if (s) return { art: 'szene', id: s.id, r: besetze(L, s) };
      L.aus = 1; continue;
    }
    const f = w.find(id => STN[id].fall !== undefined && offen(L, id) && wenn(STN[id].fall, { L }) && zufall(L) < (STN[id].chance ?? 1));
    if (f) { gehe(L, f); continue; }
    const wege = w.filter(id => STN[id].tuer && offen(L, id)); if (wege.length) return { art: 'weiche', wege };
    const not = w.find(id => STN[id].fall !== undefined && offen(L, id) && wenn(STN[id].fall, { L })); if (!not) return { art: 'sackgasse', stn: L.stn };
    gehe(L, not);
  }
  throw new Error('Regie dreht sich im Kreis bei ' + L.stn);
}
/* Antworten des Spielers auf einen Schritt */
function gehe(L, id) { L.nach = id; }
function amTag(L, s, i) { s.wahl.forEach((w, j) => { if (j !== i) L.verp[w.id] = L.d; }); return { art: 'szene', ...s.wahl[i] }; }
const EIGENES = ['gefangen', 'verwundet', 'nerven', 'morphium', 'motor', 'blind', 'mehrmot', 'segel', 'kunst']; // vererbt sich nicht
function uebernimm(L, p) {
  const d = spaeteres(L.d, '1919-02-01'); delete L.erbfall; L.held = p; if (L.ehe === p) L.ehe = null;
  for (const k of EIGENES) L.w[k] = 0; L.d = d; L.zu = L.zu.filter(z => z.bis > d);
  let nr = aktAm(d); L.akt = Math.min(L.akt, nr); L.nach = null; L.suche = nr;
}
/* Der Erbe steigt in die nächste Station ein, die für ihn offen ist. Liefert 'lade', solange ein Akt fehlt. */
function einstieg(L) {
  for (let nr = L.suche; nr <= 13; nr++) {
    if (!AKTE[nr]) return { art: 'lade', akt: nr };
    const w = EINSTIEG[nr].split(' ').filter(id => STN[id].z[1] > plusTage(L.d, 30) && offen(L, id)); if (!w.length) continue;
    const frueh = w.reduce((a, id) => STN[id].z[0] < a ? STN[id].z[0] : a, '9'), k = w.filter(id => STN[id].z[0] <= frueh);
    delete L.suche; gehe(L, k[wuerfel(L, k.length)]); return null;
  }
}
/* Ablauf eines Schritts mit Text (Station oder Szene) */
function spiele(L, s) {
  if (s.art === 'station') return ablauf(L, STN[s.id].t, {});
  if (s.art === 'weiche') return ablauf(L, STN[L.stn].weg || '', {});
  const sz = SZ[s.id]; L.wo = sz.ort || ''; L.ges[s.id] = (L.ges[s.id] || 0) + 1;
  return ablauf(L, sz.t, s.r, () => wirke(L, sz.dann, s.r));
}
/* Bilanz am Ende des Lebens */
function bilanz(L) {
  return { stationen: L.weg.length, held: L.held, erben: L.erben, tatsachen: Object.keys(L.buch).length, versaeumt: Object.keys(L.verp).length,
    wahr: Object.entries(L.wahr).filter(([k]) => wenn(WAHR[k].wenn, { L })).map(([k, a]) => [WAHR[k].f, WAHR[k].a[a][1]]),
    leute: Object.keys(LEUTE).filter(p => !LEUTE[p].real && p !== 'hannes' && eigen(L, p, 'kennt') && (LEUTE[p].geb || L.leute[p]?.geb)) };
}
/* ===== FIGUREN, WERTE, VERBORGENE WAHRHEITEN =====
   n Name, vor Rufname, w wer das ist (für das Logbuch), geb Geburtstag, g m|w, bei Merkmale (für Rollen), nah: von Anfang an vertraut, real: echte Person mit Todestag.
   Alle ohne real sind erfunden. Echte Personen besetzen nie eine Rolle, wenn sie nicht beim Namen genannt sind. */
Object.assign(LEUTE, {
  hannes: { n: 'Hannes Wieland', vor: 'Hannes', geb: '1898-02-14', g: 'm', nah: 1, fliegt: 1, bei: 'familie' },
  august: { n: 'August Wieland', vor: 'August', w: 'dein Vater, Motorenschlosser', geb: '1872-06-03', g: 'm', nah: 1, bei: 'familie eltern links werkstatt berlin' },
  mathilde: { n: 'Mathilde Wieland', vor: 'Mathilde', w: 'deine Mutter, näht Bespannungen', geb: '1876-10-11', g: 'w', nah: 1, bei: 'familie eltern berlin' },
  lene: { n: 'Lene Wieland', vor: 'Lene', w: 'deine Schwester', geb: '1905-09-02', g: 'w', nah: 1, bei: 'familie berlin' },
  kind1: { n: 'das erste Kind', vor: 'dein Ältestes', g: 'm', bei: 'familie kind berlin' },
  kind2: { n: 'das zweite Kind', vor: 'dein Zweites', g: 'w', bei: 'familie kind berlin' },
  kind3: { n: 'das jüngste Kind', vor: 'dein Jüngstes', g: 'm', bei: 'familie kind berlin' },
  jonas: { n: 'Jonas Herzfeld', vor: 'Jonas', w: 'Freund seit dem ersten Gleiter', geb: '1896-11-20', g: 'm', bei: 'freund flieger jude berlin' },
  kaethe: { n: 'Käthe Brandis', vor: 'Käthe', w: 'Flugschülerin von Melli Beese', geb: '1894-03-08', g: 'w', bei: 'freund flieger' },
  willi: { n: 'Willi Krause', vor: 'Willi', w: 'Lehrling mit dir, Bordmonteur', geb: '1897-07-01', g: 'm', bei: 'freund mechaniker berlin' },
  egon: { n: 'Egon von Rathen', vor: 'Egon', w: 'Beobachter, später im Stab', geb: '1891-01-19', g: 'm', bei: 'kamerad offizier stab' },
  otto: { n: 'Otto Pohl', vor: 'Otto', w: 'ältester Mechaniker der Staffel', geb: '1879-12-05', g: 'm', bei: 'kamerad mechaniker' },
  viktor: { n: 'Viktor Sand', vor: 'Viktor', w: 'Flieger und Maler', geb: '1893-05-24', g: 'm', bei: 'kamerad flieger maler' },
  lohmann: { n: 'Fritz Lohmann', vor: 'Lohmann', w: 'der Neue von 1916', geb: '1899-03-30', g: 'm', bei: 'kamerad flieger neuling offizier' },
  dora: { n: 'Dora Lewin', vor: 'Dora', w: 'Reporterin', geb: '1899-08-30', g: 'w', bei: 'jude presse berlin' },
  elsbeth: { n: 'Elsbeth von Rathen', vor: 'Elsbeth', w: 'Egons Schwester', geb: '1896-04-12', g: 'w', bei: 'geld berlin' },
  martha: { n: 'Martha Seidel', vor: 'Martha', w: 'Krankenschwester im Lazarett', geb: '1895-02-27', g: 'w', bei: 'schwester berlin' },
  kalle: { n: 'Kalle Jessen', vor: 'Kalle', w: 'Segelflugschüler', geb: '1918-05-05', g: 'm', bei: 'schueler segler' },
  ruth: { n: 'Ruth Baumann', vor: 'Ruth', w: 'Kind aus der Nachbarschaft', geb: '1929-06-14', g: 'w', bei: 'jude schutz berlin' },
  emil: { n: 'Emil Baumann', vor: 'Emil', w: 'Ruths kleiner Bruder', geb: '1933-03-02', g: 'm', bei: 'jude schutz berlin' },
  harlow: { n: 'Edward Harlow', vor: 'Harlow', w: 'britischer Pilot, 1916', geb: '1895-07-17', g: 'm', bei: 'brite flieger' },
  harlow_bruder: { n: 'George Harlow', vor: 'George Harlow', w: 'Harlows Bruder', geb: '1899-02-01', g: 'm', bei: 'brite' },
  harlow_sohn: { n: 'David Harlow', vor: 'David', w: 'Harlows Sohn', geb: '1920-04-09', g: 'm', bei: 'brite flieger' },
  marcel: { n: 'Marcel Aubry', vor: 'Marcel', w: 'Mechaniker, Franzose', geb: '1892-09-09', g: 'm', bei: 'franzose mechaniker' },
  nina: { n: 'Nina Sorokina', vor: 'Nina', w: 'Übersetzerin in Lipezk', geb: '1907-04-23', g: 'w', bei: 'russin flieger' },
  itziar: { n: 'Itziar Olabarri', vor: 'Itziar', w: 'Lehrerin in Guernica', geb: '1908-11-02', g: 'w', bei: 'baskin' },
  abbott: { n: 'Margaret Abbott', vor: 'Miss Abbott', w: 'Quäkerin aus London', geb: '1886-01-27', g: 'w', bei: 'brite quaekerin helfer' },
  maass: { n: 'Theodor Maaß', vor: 'Maaß', w: 'Kriminalkommissar', geb: '1889-03-15', g: 'm', bei: 'polizei berlin' },
  kasulke: { n: 'Frau Kasulke', vor: 'Frau Kasulke', w: 'Nachbarin von gegenüber', geb: '1883-08-08', g: 'w', bei: 'nachbar berlin' },
  tiedge: { n: 'Hermann Tiedge', vor: 'Tiedge', w: 'Fabrikant', geb: '1880-02-20', g: 'm', bei: 'geld fabrik berlin' },
  dietz: { n: 'Rolf Dietz', vor: 'Dietz', w: 'aus dem Freikorps', geb: '1895-12-12', g: 'm', bei: 'freikorps' },
  /* Echte Personen */
  beese: { n: 'Melli Beese', vor: 'Melli Beese', geb: '1886-09-13', tod: '1925-12-21', g: 'w', real: 1, bei: 'flieger lehrer' },
  fokker: { n: 'Anthony Fokker', vor: 'Fokker', geb: '1890-04-06', tod: '1939-12-23', g: 'm', real: 1, bei: 'flieger fabrik' },
  boelcke: { n: 'Oswald Boelcke', vor: 'Boelcke', geb: '1891-05-19', tod: '1916-10-28', g: 'm', real: 1, bei: 'flieger' },
  immelmann: { n: 'Max Immelmann', vor: 'Immelmann', geb: '1890-09-21', tod: '1916-06-18', g: 'm', real: 1, bei: 'flieger' },
  richthofen: { n: 'Manfred von Richthofen', vor: 'Richthofen', geb: '1892-05-02', tod: '1918-04-21', g: 'm', real: 1, bei: 'flieger' },
  voss: { n: 'Werner Voss', vor: 'Voss', geb: '1897-04-13', tod: '1917-09-23', g: 'm', real: 1, bei: 'flieger' },
  goering: { n: 'Hermann Göring', vor: 'Göring', geb: '1893-01-12', tod: '1946-10-15', g: 'm', real: 1, bei: 'flieger' },
  udet: { n: 'Ernst Udet', vor: 'Udet', geb: '1896-04-26', tod: '1941-11-17', g: 'm', real: 1, bei: 'flieger' },
  milch: { n: 'Erhard Milch', vor: 'Milch', geb: '1892-03-30', tod: '1972-01-25', g: 'm', real: 1, bei: 'lufthansa' },
  moelders: { n: 'Werner Mölders', vor: 'Mölders', geb: '1913-03-18', tod: '1941-11-22', g: 'm', real: 1, bei: 'flieger' },
});
Object.assign(WERTE, {
  siege: 'anerkannte Luftsiege', gemeldet: 'gemeldete Luftsiege', orden: 'Orden', motor: 'Gehör für Motoren', blind: 'Blindflug', mehrmot: 'Mehrmotorige', segel: 'Segelflug', kunst: 'Kunstflug', nerven: 'Erschöpfung', morphium: 'Morphium',
  geld: 'Geld', schulden: 'Schulden', ruf_truppe: 'Ruf bei den Kameraden', ruf_presse: 'Ruf in der Presse', ruf_partei: 'Ruf bei der Partei', ruf_grund: 'Ruf im Untergrund', akte: 'Vermerke bei der Gestapo',
  wissen: 'was er weiß', versteckt: 'Versteckte', gerettet: 'Gerettete', schuld: 'Schuld', luegen: 'Lügen im Bogen', ertappt: 'ertappte Lügen', gefangen: 'gerade gefangen genommen', verwundet: 'Verwundungen',
});
Object.assign(WAHR, {
  grossvater: { f: 'Wer war der Großvater?', a: { musiker: [1, 'Ein jüdischer Geiger aus Lemberg. Deine Mutter wusste es immer.'], gutsherr: [1, 'Der Gutsherr, bei dem die Großmutter in Stellung war.'], straefling: [1, 'Ein entlassener Sträfling. Die Großmutter hat sich für ihn geschämt, nicht er sich.'], unbekannt: [1, 'Niemand weiß es. Auch die Großmutter hat es nie gesagt.'] } },
  denunziant: { f: 'Wer hat gemeldet?', a: { kasulke: [2, 'Frau Kasulke von gegenüber.'], otto: [1, 'Otto Pohl, der jede Lüge kannte.'], tiedge: [1, 'Hermann Tiedge, aus Vorsicht.'], kind: [1, 'Ein Kind, das in der Schule stolz erzählt hat.'], niemand: [2, 'Niemand. Die Angst hat genügt.'] } },
  egon: { f: 'Was hat Egon von Rathen angetrieben?', a: { ueberzeugung: [1, 'Überzeugung. Er hat es geglaubt, bis zum Schluss.'], ehrgeiz: [1, 'Ehrgeiz. Geglaubt hat er nichts.'], verschwoerung: [1, 'Er hat seit 1938 gegen die Leute gearbeitet, mit denen er getrunken hat.'] } },
  otto: { f: 'Wem hat Otto Pohl berichtet?', a: { niemandem: [2, 'Niemandem. Er hat nur viel gewusst.'], partei: [1, 'Der Partei, seit 1932.'], kommunisten: [1, 'Den Kommunisten, die ganze Zeit.'] } },
  maass: { f: 'Hätte Maaß gewarnt?', a: { ja: [1, 'Ja. Ein einziges Mal, und danach nie wieder.'], nein: [1, 'Nein. Er hat nur gewartet.'] } },
  arthur: { f: 'Hat der Mann im Trichter die Nacht überlebt?', wenn: 'nl_wasser | nl_granaten', a: { ja: [1, 'Ja. Seine Leute haben ihn vor dem Morgen gefunden. Er hat noch lange gelebt.'], nein: [1, 'Nein. Er ist gegen drei Uhr früh gestorben, und es war niemand da.'] } },
  harlow: { f: 'Wusste Harlow, wer ihn 1916 vor sich hatte?', a: { ja: [1, 'Ja. Er hatte sich die Nummer deiner Maschine gemerkt.'], nein: [1, 'Nein. Er hat es nie erfahren.'] } },
  entwurf: { f: 'Welcher Fehler steckte im eigenen Entwurf?', a: { fluegel: [1, 'Der Flügel. Er flatterte ab 190 Kilometern in der Stunde.'], motor: [1, 'Der Motorträger. Er riss bei langer Vibration.'], keiner: [1, 'Keiner. Das Flugzeug war gut.'] } },
  nina: { f: 'Hat Nina Berichte geschrieben?', a: { ja: [1, 'Ja, jede Woche. In keinem stand etwas, das dir geschadet hätte.'], nein: [1, 'Nein. Das hat sie später fast das Leben gekostet.'] } },
  kind2: { f: 'War das zweite Kind von Hannes?', a: { ja: [3, 'Ja.'], nein: [1, 'Nein. Es hat nie jemand davon gesprochen.'] } },
  martha: { f: 'Hat Martha Morphium gestohlen?', a: { ja: [1, 'Ja, für die, denen niemand mehr welches gab.'], nein: [1, 'Nein. Sie hat den Verdacht auf sich genommen.'] } },
  kasulke: { f: 'Hat Frau Kasulke selbst jemanden versteckt?', a: { ja: [1, 'Ja. Ihren Neffen, zwei Jahre lang, über deiner Decke.'], nein: [2, 'Nein.'] } },
  tiedge: { f: 'Hat Tiedge beide Seiten bezahlt?', a: { ja: [1, 'Ja, 1932 und auch noch 1933.'], nein: [1, 'Nein. Er hat früh gewusst, auf wen er setzt.'] } },
});
/* Statisten: Leute ohne Namen, die in Bildern stehen und einen Satz sagen dürfen (schreiber: Text). [Name in der Blase, Kleid Hut w kind jung alt bart dunkel (dunkle Haut), Gesicht: wer in mehreren Jahren vorkommt, bekommt hier ein Wort und sieht dann immer gleich aus] */
const STATIST = {
  mechw44: ['Der Wart', 'kittel schieber', 'mechw44'], kdr44: ['Der Kommandeur', 'luftwaffe schirm', 'kdr44'], frau43: ['Die Frau am Ring', 'lumpen barhaupt w', 'frau43'], kind43: ['Das Kind', 'kleid kind w', 'kind43'], kind46h: ['Das Kind', 'kleid kind w', 'kind43'], frau46h: ['Herta Lüders', 'damenmantel kopftuch w', 'frau43'], feuerwehr44: ['Feuerwehrmann', 'mantel helm', 'feuerwehr44'], radeke43: ['Radeke', 'leder haube jung', 'radeke43'], horch43: ['Der mit den Kopfhörern', 'mantel barhaupt', 'horch43'],
  behnke44: ['Behnke', 'leder haube jung', 'behnke44'], rauscher44: ['Rauscher', 'leder haube jung', 'rauscher4'], siebert44: ['Siebert', 'leder haube bart', 'siebert44'], mueck44: ['Mückenhaupt', 'leder haube jung', 'mueck44b'], polczyk44: ['Polczyk', 'leder haube jung', 'polczyk44'], brandt44: ['Brandt', 'leder haube jung', 'brandt44c'], hollis44: ['Captain Hollis', 'brite schirm', 'hollis44a'], kessenich44: ['Kessenich', 'feldgrau barhaupt bart', 'kessenich44'], kessenich50: ['Kessenich', 'weste barhaupt bart', 'kessenich44'], mueck46: ['Mückenhaupt', 'mantel barhaupt jung', 'mueck44b'], mueckm46: ['Frau Mückenhaupt', 'damenmantel damenhut w', 'mueckm46'], polczykb46: ['Der Bruder', 'brite schiff', 'polczyk44'], tankw44: ['Der Tankwagenfahrer', 'pullover schieber alt', 'tankw44'], pruefer44: ['Der Prüfer', 'luftwaffe schirm', 'pruefer44'],
  lohse44: ['Lohse', 'leder haube jung', 'lohse44'], lohse47: ['Lohse', 'mantel schieber jung', 'lohse44'], bartsch44: ['Bartsch', 'leder haube', 'bartsch44'], hoppe43: ['Hoppe', 'leder haube bart', 'hoppe43'], hoppe47: ['Hoppe', 'mantel schieber bart', 'hoppe43'], zilken43: ['Zilken', 'leder haube jung', 'zilken43'], kahle44: ['Kahle', 'leder haube jung', 'kahle44'], kahle47s: ['Kahle', 'kittel schieber jung', 'kahle44'], kahlev46: ['Herr Kahle', 'mantel homburg alt', 'kahlev46'], junge44: ['Der Junge', 'pullover schieber kind', 'junge44'], platzwart44: ['Der Platzwart', 'luftwaffe schiff alt', 'platzwart44'],
  hinrichs44: ['Hinrichs', 'leder haube jung', 'hinrichs44'], hinrichs47s: ['Hinrichs', 'anzug barhaupt jung', 'hinrichs44'], faure44: ['Faure', 'ami schiff', 'faure44'], dallmann44: ['Dallmann', 'schuerze barhaupt alt', 'dallmann44'], senger44: ['Senger', 'leder haube', 'senger44'], kiesow44: ['Fräulein Kiesow', 'damenmantel barhaupt w', 'kiesow44'], kiesow46s: ['Fräulein Kiesow', 'damenmantel damenhut w', 'kiesow44'], arzt44: ['Doktor Faber', 'mantel barhaupt', 'arzt44'], faber50s: ['Doktor Faber', 'mantel pelzmuetze', 'arzt44'],
  swo44: ['Swoboda', 'luftwaffe schiff bart', 'mechw38'], oberst44w: ['Der Oberst', 'offizier barhaupt', 'oberst44w'], paproth44: ['Paproth', 'feldgrau feld', 'paproth44'], paproth46: ['Paproth', 'mantel schieber', 'paproth44'], runge46s: ['Runge', 'kittel schieber', 'runge44'], richter44: ['Der Kriegsrichter', 'offizier schirm', 'richter44'], brannigan47: ['Brannigan', 'ami schiff', 'brannigan47'], mres47: ['Der Mann mit der Schaufel', 'brite schirm', 'mres47'], york48: ['Der Pilot', 'brite schirm jung', 'york48'], lampe46s: ['Pani Halszka', 'damenmantel kopftuch w', 'lampe46'], schura54s: ['Schura', 'damenmantel barhaupt w jung', 'schura54'],
  paul48: ['Paul', 'mantel barhaupt', 'paul43', 'paul43'], tabak48: ['Tabakhändler', 'anzug barhaupt bart', 'tabak48'], mathieu43: ['Mathieu', 'pullover baske bart', 'mathieu43'], faure43: ['Madame Faure', 'kittel kopftuch w alt', 'faure43'], luc43: ['Luc', 'mantel baske jung', 'luc43'], paul43: ['Paul', 'lumpen barhaupt jung', 'paul43'],
  heimkehrer: ['Heimkehrer', 'lumpen pelzmuetze bart'], karel43: ['Karel', 'haeftling barhaupt', 'karel43'], opitz43: ['Opitz', 'haeftling barhaupt alt', 'opitz43'], opitz49: ['Opitz', 'mantel schieber alt', 'opitz43', 'opitz43'], emil49: ['Emil Opitz', 'mantel barhaupt jung', 'emil49'],
  perl42: ['Frau Perl', 'damenmantel barhaupt w alt', 'perl42'], mann42: ['Manfred', 'anzug barhaupt jung', 'mann42'], lilo42: ['Lilo', 'kinderkleid kind w', 'lilo42'], wendt42: ['Fräulein Wendt', 'damenmantel damenhut w', 'wendt42'], lilo47: ['Lilo Perl', 'kinderkleid kind w', 'lilo42', 'lilo42'], perl47: ['Frau Perl', 'damenmantel barhaupt w alt', 'perl42', 'perl42'],
  bruehn43: ['General von Brühn', 'offizier barhaupt alt', 'bruehn43'], rahn43: ['Oberst Rahn', 'offizier barhaupt', 'rahn43'], arnold43: ['Sergeant Arnold', 'brite barhaupt', 'arnold43'], arnold48: ['Mr. Arnold', 'anzug barhaupt', 'arnold43', 'arnold43'],
  kort42: ['Paul Kortmann', 'kleid barhaupt jung', 'kort42'], stett42: ['Von Stetten', 'offizier schirm', 'stett42'], kort52: ['Paul Kortmann', 'anzug barhaupt', 'kort42', 'kort42'],
  major43: ['Major Belkin', 'russe schirm', 'major43'], stross43: ['Stross', 'feldgrau barhaupt jung', 'stross43'], ahlers43: ['Ahlers', 'feldgrau schiff', 'ahlers43'], vahl43: ['Vahl', 'offizier barhaupt jung', 'vahl43'], kusch43: ['Kusch', 'feldgrau barhaupt', 'kusch43'], lohr43: ['Lohr', 'feldgrau barhaupt alt', 'lohr43'], ueber43: ['Uli Maurer', 'feldgrau barhaupt jung', 'ueber43'], ueber50: ['Uli Maurer', 'anzug barhaupt', 'ueber43', 'ueber43'], heinz50: ['Heinz Kadur', 'anzug barhaupt', 'heinz50'],
  kolb42: ['Fähnrich Kolb', 'feldgrau barhaupt jung', 'kolb42'], sanner42: ['Dr. Sanner', 'feldgrau barhaupt alt', 'sanner42'], riedl42: ['Hauptmann Riedl', 'offizier barhaupt', 'riedl42'], matz42: ['Matz', 'feldgrau schiff', 'matz42'], braeuer42: ['Bräuer', 'feldgrau barhaupt', 'braeuer42'], thiele42: ['Thiele', 'feldgrau pelzmuetze', 'thiele42'], anna42: ['Anna Lwowna', 'russe schiff w', 'anna42'], kolb50: ['Kolb', 'anzug barhaupt jung', 'kolb42', 'kolb42'], kolbmutter50: ['Frau Kolb', 'mantel damenhut w alt', 'kolbmutter50'], riedl50: ['Riedl', 'anzug barhaupt', 'riedl42', 'riedl42'],
  historiker51: ['Der Historiker', 'anzug barhaupt jung', 'historiker51'],
  timo41: ['Der Gefangene', 'lumpen pelzmuetze', 'timo41'], haupt41: ['Der Hauptmann', 'luftwaffe schirm', 'haupt41'], werkm41: ['Der Oberwerkmeister', 'luftwaffe feld alt', 'werkm41'], oberst49: ['Der Oberst', 'russe schirm alt', 'oberst49'],
  soleti43: ['General Soleti', 'offizier schirm alt', 'soleti43'], nello43: ['Nello', 'feldgrau schiff jung', 'nello43'], nello47: ['Nello', 'anzug schieber', 'nello43'], carabiniere43: ['Ein Carabiniere', 'feldgrau schiff', 'carabiniere43'], amrhein43: ['Amrhein', 'luftwaffe verband jung', 'amrhein43'], foto43h: ['Der Fotograf', 'luftwaffe schiff', 'foto43h'], skorz43h: ['Skorzeny', 'ss schirm', 'skorz43h'], mantel43h: ['Mussolini', 'mantel homburg alt', 'mantel43h'], sibilla47: ['Nellos Mutter', 'damenmantel kopftuch w alt', 'sibilla47'],
  kreidler42: ['Kreidler', 'feldgrau feld alt', 'kreidler42'], kreidler47: ['Kreidler', 'pullover barhaupt alt', 'kreidler42'], ott42: ['Leutnant Ott', 'offizier schirm jung', 'ott42'], mohr42: ['Obergefreiter Mohr', 'feldgrau helm', 'mohr42'], lehrerin42: ['Die Lehrerin', 'damenmantel kopftuch w', 'lehrerin42'], walja42: ['Das Mädchen', 'mantel kopftuch kind w', 'walja42'], baba42: ['Die Alte', 'mantel kopftuch w alt', 'baba42'], samowar42: ['Der Alte', 'mantel pelzmuetze alt bart', 'samowar42'], geigerin47: ['Die Geigerin', 'kleid barhaupt jung w', 'geigerin47'],
  toinette42: ['Toinette', 'mantel barhaupt w', 'toinette42'], julien42: ['Julien', 'pullover barhaupt jung', 'julien42'], armand42: ['Monsieur Armand', 'mantel homburg alt bart', 'armand42'], colette42: ['Colette', 'kinderkleid barhaupt kind w', 'colette42'], colette46: ['Lotte', 'kleid barhaupt jung w', 'colette42'], toinette46: ['Toinette', 'mantel barhaupt w', 'toinette42'], gend42: ['Der Brigadier', 'polizei schirm m alt bart', 'gend42'], gendjung42: ['Der Junge', 'polizei schirm m jung', 'gendjung42'],
  kutzner43: ['Frau Kutzner', 'mantel kopftuch w', 'ernst'], winkler43: ['Frau Winkler', 'damenmantel damenhut w', 'ernst'], georg46: ['Georg Kutzner', 'pullover barhaupt m alt', 'muede'], rautenberg43: ['Wachtmeister Rautenberg', 'polizei schirm m alt bart', 'ernst'], schupo43r: ['Posten', 'polizei schirm m jung', 'ernst'],
  edith43: ['Edith Marcus', 'mantel kopftuch w', 'angst'], peter43: ['Peter', 'kinderkleid schieber m kind', 'ernst'], peter55: ['Peter Marcus', 'pullover barhaupt m jung', 'ernst', 'peter43'], jurist43: ['Justizrat Löwenherz', 'anzug barhaupt m alt bart', 'ernst'], hanna43: ['Hanna', 'damenmantel barhaupt w jung', 'ernst'], ilse43: ['Ilse', 'pullover barhaupt w jung', 'ernst'], baruch43: ['Frau Baruch', 'mantel kopftuch w', 'muede'], levy43: ['Kurt Levy', 'mantel schieber m jung', 'ernst'],
  jaeger44_: ['Der Posten', 'feldgrau feld jung', 'erwin44'], erwin48: ['Der Kellner', 'kittel barhaupt jung', 'erwin44', 'erwin44'], diop44_: ['Sergeant Diop', 'feldgrau fes dunkel', 'diop44'],
  wendt44: ['Frau Wendt', 'damenmantel damenhut w', 'wendt44'], wache44_: ['Der Posten', 'feldgrau helm jung'],
  wolff43: ['Herr Wolff', 'anzug barhaupt m alt', 'ernst'], wolffin43: ['Frau Wolff', 'damenmantel barhaupt w alt', 'traurig'], kalinke43: ['Herr Kalinke', 'mantel homburg alt', 'kalinke'], noetzel43: ['Luftschutzwart Nötzel', 'mantel helm', 'noetzel'], noetzel46: ['Herr Nötzel', 'mantel barhaupt', 'noetzel'], olena43: ['Olena', 'kittel kopftuch w jung', 'olena'], mutterk43: ['Eine Mutter', 'damenmantel barhaupt w', 'mutterk43'], simon43: ['Dr. Simon', 'kittel barhaupt w', 'muede'], baer43: ['Martin Baer', 'anzug barhaupt m bart', 'ernst'], baerin43: ['Grete Baer', 'kuechenkleid barhaupt w', 'angst'], mirjam43: ['Mirjam', 'kinderkleid barhaupt w kind', 'ernst'],
  mewes43: ['Mewes', 'kittel schieber m alt bart', 'ernst'], lehnert43: ['Frau Lehnert', 'mantel kopftuch w', 'ernst'], wirt43: ['Tübke', 'pullover barhaupt m bart', 'ernst'], grabowski43: ['Wachtmeister Grabowski', 'polizei helm m alt bart', 'muede'], huebner43: ['Meister Hübner', 'mantel schieber m bart', 'ernst'],
  mitja42: ['Mitja', 'russe pelzmuetze m jung', 'ernst'], mitja45: ['Leutnant', 'russe schieber m jung', 'ernst'], posten42: ['Posten', 'feldgrau helm m bart', 'muede'], wessel42: ['Unterarzt Wessel', 'feldgrau feld m jung', 'muede'],
  luedtke43: ['Lüdtke', 'feldgrau feld bart', 'luedtke43'], luedtke55: ['Lüdtke', 'mantel schieber', 'luedtke43'], anton43: ['Anton Huber', 'feldgrau feld jung', 'anton43'], anton46: ['Anton Huber', 'mantel barhaupt jung', 'anton43'], sani43: ['Sanitäter Brack', 'feldgrau feld', 'brack43'], praskowja43: ['Praskowja Andrejewna', 'damenmantel kopftuch w', 'praskowja43'], baba43: ['Die Großmutter', 'lumpen kopftuch w alt', 'baba43'], sina43: ['Sina', 'kinderkleid kopftuch kind w', 'sina43'], kolja43: ['Kolja', 'pullover pelzmuetze kind', 'kolja43'],
  kolbe43: ['Oberzahlmeister Kolbe', 'offizier schirm alt', 'kolbe43'], kette43: ['Feldgendarm', 'feldgrau helm', 'kette43'], karl43: ['Karl', 'feldgrau helm', 'karl43'], karlfrau: ['Karls Frau', 'damenmantel kopftuch w', 'karlfrau'],
  bremer41: ['Leutnant Bremer', 'leder haube jung', 'bremer41'], ohm41: ['Doktor Ohm', 'leder schiff', 'ohm41'], jupp41: ['Jupp', 'leder haube jung', 'jupp41'], grebe41: ['Oberzahlmeister Grebe', 'offizier schirm alt', 'grebe41'], bommel42: ['Bommel', 'leder pelzmuetze', 'bommel42'],
  wrede42: ['Zahlmeister Wrede', 'offizier feld', 'wrede42'], pjotr42: ['Pjotr', 'lumpen pelzmuetze jung', 'pjotr42'], pjotr46: ['Pjotr', 'mantel schieber jung', 'pjotr42'], hoffer55: ['Hoffer', 'mantel pelzmuetze', 'hoffer42'], lettau46: ['Lettau', 'mantel homburg', 'lettau42'],
  feldwebel43: ['Der mit der Liste', 'feldgrau verband', 'feldw43'], mars42: ['Marseille', 'hemd barhaupt jung', 'marseille'], reiter43: ['Reiter, Bordschütze', 'luftwaffe schiff jung', 'reiter43'], adam43: ['Panzerschlosser Adam', 'feldgrau feld', 'adam43'], adam46: ['Adam', 'kittel schieber', 'adam43'],
  rauch43: ['Oberjäger Rauch', 'luftwaffe helm', 'rauch43'], rauch50s: ['Rauch', 'anzug homburg', 'rauch43'], pichler43: ['Pichler', 'luftwaffe helm jung', 'pichler43'], vogel42: ['Leutnant Vogel', 'offizier barhaupt jung', 'vogel40'], dahl43: ['Funker Dahl', 'leder haube', 'dahl43'], dahl46: ['Dahl', 'mantel schieber', 'dahl43'],
  leo44: ['Der Amerikaner', 'leder barhaupt jung', 'leo44'], leo47: ['Leo Hegemann', 'weste schirm jung', 'leo44'], mutterheg47: ['Leos Mutter', 'kleid barhaupt w alt', 'mutterheg47'], boekamp44: ['Bökamp, Ortsgruppenleiter', 'sa schirm', 'boekamp44'], boekamp46: ['Bökamp', 'anzug barhaupt', 'boekamp44'], huels44: ['Frau Hülsmann', 'kuechenkleid kopftuch w', 'huels44'], huels46: ['Frau Hülsmann', 'damenmantel kopftuch w', 'huels44'],
  rump44: ['Bauer Rump', 'weste schieber bart', 'rump44'], wessel44: ['Der Schmied', 'schuerze barhaupt bart', 'wessel44'], wessel46: ['Der Schmied', 'mantel schieber bart', 'wessel44'], dreyer44: ['Der Lehrer', 'anzug homburg', 'dreyer44'], dreyer46: ['Der Lehrer', 'anzug barhaupt', 'dreyer44'], ott44: ['Der Briefträger', 'polizei schirm', 'ott44'], tewes44: ['Tewes, Landwacht', 'weste schieber alt', 'tewes44'],
  haberk44: ['Der Feldwebel', 'luftwaffe schirm bart', 'haberk44'], haupt46: ['Der Hauptmann', 'ami barhaupt', 'haupt46'],
  pinto44: ['Dr. Pinto', 'arzt barhaupt w', 'pinto44'], milka44: ['Milka', 'mantel kopftuch w jung', 'milka44'], milka47: ['Milka', 'russe schiff w jung', 'milka44'], kolbe44: ['Kolbe', 'feldgrau helm bart', 'kolbe44'], kolbe47: ['Kolbe', 'kittel barhaupt bart', 'kolbe44'], such44: ['Der mit dem Foto', 'feldgrau helm', 'such44'], komesar44: ['Der Kommissar', 'russe schiff bart', 'komesar44'], matz44: ['Matz', 'luftwaffe haube jung', 'matz44'],
  priebe44: ['Priebe', 'feldgrau barhaupt jung', 'priebe44'], priebe50: ['Priebe', 'pullover barhaupt', 'priebe44'], priebevater50: ['Der alte Priebe', 'weste schieber alt', 'priebevater50'], krohn44: ['Krohn', 'feldgrau helm bart', 'krohn44'], ohlsen44: ['Doktor Ohlsen', 'arzt barhaupt', 'ohlsen44'], ohlsen46: ['Frau Ohlsen', 'kittel barhaupt w', 'ohlsen46'], ostap44: ['Ostap', 'feldgrau pelzmuetze', 'ostap44'], ostap50: ['Ostap', 'mantel schieber', 'ostap44'], brodskaja44: ['Brodskaja', 'russe pelzmuetze w', 'brodskaja44'], gluschko44: ['Gluschko', 'russe pelzmuetze bart', 'gluschko44'],
  puetz44: ['Pütz', 'luftwaffe schiff', 'puetz44'], grischa44: ['Grischa', 'hemd barhaupt', 'grischa44'], alter44: ['Der alte Mann', 'weste stroh alt bart', 'alter44'], arzt44c: ['Der Stabsarzt', 'arzt barhaupt', 'arzt44c'], gend44: ['Feldgendarm', 'feldgrau helm', 'gend44'], pryce48: ['Pryce', 'brite schiff', 'pryce48'], lader48: ['Ein Entlader', 'weste schieber', 'lader48'],
  kurt44: ['Kurt', 'brite baske jung', 'kurt39'], kurt46: ['Kurt', 'brite baske jung', 'kurt39'], junge46: ['Janek', 'mantel schieber jung', 'janek46'], steinmetz46: ['Der Steinmetz', 'schuerze schieber alt bart', 'steinmetz46'], haberl44: ['Der Feldwebel', 'feldgrau barhaupt bart', 'haberl44'], tansley44: ['Tansley', 'brite verband jung', 'tansley44'], terhorst44: ['Die Frau des Hauses', 'pullover barhaupt w', 'terhorst44'], kanada44: ['Der Bootsführer', 'brite tellerhelm', 'kanada44'], paras44: ['Ein Fallschirmjäger', 'brite baske', 'paras44'], hobbs44: ['Sergeant Hobbs', 'brite baske bart', 'hobbs44'], arzt44b: ['Stabsarzt', 'kittel barhaupt alt', 'arzt44b'], bakker44: ['Bakker', 'pullover schieber alt', 'bakker44'], bakkerin44: ['Frau Bakker', 'schuerze barhaupt w', 'bakkerin44'],
  muriel41: ['Muriel', 'brite schiff w', 'muriel41'], joan41: ['Joan', 'brite barhaupt w jung', 'joan41'], halina41: ['Halina', 'leder barhaupt w jung', 'halina41'], halina47s: ['Halina', 'brite schiff w jung', 'halina41'], farrow43: ['Miss Farrow', 'leder barhaupt w jung', 'farrow43'], whitby46: ['Der Engländer', 'mantel barhaupt jung', 'whitby46'],
  tegeler42: ['Tegeler', 'leder schiff', 'tegeler42'], pretz42: ['Pretz', 'leder haube jung', 'pretz42'], zirngibl43: ['Meister Zirngibl', 'kittel schieber bart', 'zirngibl43'], bauer43: ['Bauer in Schonen', 'pullover schieber alt', 'bauer43'], fischer43: ['Fischer', 'pullover schieber bart', 'fischer43'],
  dolmetsch46: ['Sinaida Pawlowna', 'damenmantel barhaupt w', 'dolm46'], suchfrau47: ['Die Frau vom Suchdienst', 'kleid barhaupt w', 'such47'], pilot46: ['Englischer Flieger', 'brite barhaupt jung', 'pilot46'], vater44: ['Der Tischler', 'mantel barhaupt alt', 'vater44'],
  roske40: ['Funker Roske', 'leder haube', 'roske40'], roske46: ['Roske', 'kittel schieber', 'roske40'], kruse39: ['Feldwebel Kruse', 'luftwaffe schirm', 'kruse36'], adam39: ['Adam', 'luftwaffe schiff jung', 'adam39'], imhof40: ['Leutnant Imhof', 'feldgrau helm jung', 'imhof40'], brandes40: ['Brandes', 'leder haube', 'brandes40'], brandes41: ['Brandes', 'leder haube', 'brandes40'], norweger40: ['Norwegischer Leutnant', 'leder haube jung', 'norweger40'],
  kluge40: ['Oberjäger Kluge', 'luftwaffe helm jung', 'kluge40'], noack40: ['Noack', 'luftwaffe helm jung', 'noack40'], jules40: ['Jules Remacle', 'feldgrau barhaupt jung', 'jules40'], stimme40: ['Hinter der Tür', 'feldgrau adrian jung', 'lambert40'], cello39: ['Der Cellist', 'feldgrau feld', 'cello39'], cello46: ['Der Cellist', 'mantel barhaupt', 'cello39'],
  harms40: ['Harms', 'leder haube', 'harms40'], harms46: ['Harms', 'anzug barhaupt', 'harms40'], strack40: ['Strack', 'leder haube jung', 'strack40'], tille40: ['Sonderführer Tille', 'offizier schirm alt', 'tille40'], matthes40: ['Funker Matthes', 'leder haube', 'matthes40'], link40: ['Link', 'leder haube jung', 'link40'],
  perrin40: ['Madame Perrin', 'damenmantel kopftuch w alt', 'perrin40'], odile40: ['Odile', 'kinderkleid kind w', 'odile40'], odile46: ['Odile', 'kleid barhaupt w jung', 'odile40'], lustig40: ['Herr Lustig', 'mantel homburg bart', 'lustig40'], pump40: ['Ein Mann aus Lille', 'weste schieber', 'pump40'], alte40: ['Eine alte Frau', 'kuechenkleid kopftuch w alt', 'alte40'], gend40: ['Gendarm', 'polizei schirm bart', 'gend40'], poilu40: ['Französischer Soldat', 'feldgrau adrian', 'poilu40'], jaeger40: ['Der Mann mit der Doppelflinte', 'mantel baske bart', 'jaeger40'],
  kellner40: ['Der Kellner', 'frack barhaupt', 'kellner40'], cole40: ['Mr. Cole', 'anzug barhaupt', 'cole40'], dame40: ['Die Frau im grauen Mantel', 'damenmantel damenhut w', 'dame40'], junge40: ['Der Junge', 'pullover schieber jung', 'fred40'], fred46: ['Fred', 'ami schiff jung', 'fred40'], herr40: ['Der Herr vom Zoll', 'mantel homburg', 'herr40'],
  tom40: ['Tom Arkwright', 'brite barhaupt jung', 'tom40'], tom46: ['Tom Arkwright', 'pullover barhaupt jung', 'tom40'], edith46: ['Edith Arkwright', 'kleid barhaupt w alt', 'edith46'], alcott40: ['Mrs. Alcott', 'damenmantel helm w', 'alcott40'], dennis40: ['Dennis', 'pullover schieber kind', 'dennis40'], finch40: ['Mr. Finch', 'weste barhaupt alt bart', 'finch40'], frau40: ['Frau', 'damenmantel kopftuch w'], pop40: ['Pop', 'kittel schieber alt', 'pop40'],
  anders40: ['Fahnenjunker Anders', 'leder haube jung', 'anders40'], anders45: ['Anders', 'mantel barhaupt jung', 'anders40'], haberl40: ['Haberl', 'pullover barhaupt', 'haberl40'], uboot40: ['Der vom U-Boot', 'pullover barhaupt bart', 'uboot40'], horcher47: ['Der Mann aus dem Keller', 'mantel barhaupt', 'horcher47'], ferrand40: ['Madame Ferrand', 'schuerze kopftuch w', 'ferrand40'],
  stangl41: ['Oberjäger Stangl', 'feldgrau feld', 'stangl41'], jaeger41: ['Der Junge mit dem Stiefel', 'luftwaffe barhaupt jung', 'jaeger41'], fritz41: ['Bordwart Fritz', 'leder schiff', 'fritz41'], kiwi41: ['Neuseeländer', 'brite tellerhelm', 'kiwi41'], bauer41: ['Alter Mann', 'lumpen kopftuch alt bart', 'manolis41'], kreterin41: ['Frau', 'kuechenkleid kopftuch w', 'kreterin41'], hirte41: ['Hirte', 'mantel kopftuch bart', 'hirte41'],
  beamtin46: ['Die Frau von der Gemeinde', 'damenmantel barhaupt w', 'beamtin46'], helga46: ['Helga', 'pullover kind w', 'helga46'], postler46: ['Postbeamter', 'polizei schirm', 'postler46'],
  sa38: ['SA-Mann', 'sa schirm', 'sa38'], sa38g: ['Der SA-Mann', 'sa schirm jung', 'sa38g'], sa38p: ['Der Posten', 'sa schirm', 'sa38p'], oma38: ['Frau Liebrecht', 'damenmantel damenhut w alt', 'oma38'], mann38x: ['Walter Liebrecht', 'nachthemd barhaupt', 'mann38x'], walter47: ['Walter Liebrecht', 'mantel homburg bart', 'mann38x'], hanna38: ['Hanna', 'kleid kind w', 'hanna38'], hanna47: ['Hanna Liebrecht', 'damenmantel barhaupt w jung', 'hanna38'], perl38: ['Der Mann in der Haustür', 'mantel homburg bart', 'perl38'], frau38f: ['Die Frau am Steuer', 'damenmantel damenhut w', 'frau38f'], blum38: ['Kurt Blumenfeld', 'mantel homburg', 'blum38'], blumf38: ['Else Blumenfeld', 'damenmantel kopftuch w', 'blumf38'], gerda38: ['Gerda', 'kleid kind w', 'gerda38'], heinz38: ['Heinz', 'kind schieber', 'heinz38'], pfand38: ['Der Pfandleiher', 'anzug barhaupt alt', 'pfand38'], grenz38: ['Der Grenzbeamte', 'uniform schirm bart', 'grenz38'],
  lorenz37: ['Lorenz', 'haeftling barhaupt', 'lorenz37'], lorenz46: ['Lorenz', 'kittel schieber', 'lorenz37'], grete46: ['Grete', 'damenmantel kopftuch w jung', 'grete46'], schreiber37: ['Der Schreiber', 'brite schiff jung', 'schreiber37'], oberst46: ['Der Oberst', 'mantel homburg alt', 'oberst37'], anwalt46: ['Der Anwalt', 'anzug barhaupt', 'anwalt46'],
  zuehlke38: ['Herr Zühlke', 'mantel homburg', 'zuehlke38'], zuehlke50: ['Herr Zühlke', 'anzug barhaupt alt', 'zuehlke38'], maler38: ['Der Maler', 'kittel schieber', 'maler38'], eva50: ['Eva Marcuse', 'damenmantel baske w jung', 'eva50'], gerda46: ['Gerda', 'brite schiff w jung', 'gerda38'],
  hans39: ['Hans', 'kind barhaupt', 'hans39'], inge39: ['Inge', 'kleid kind w', 'inge39'], fritz39: ['Fritz', 'kind schieber', 'fritz39'], lea39: ['Lea', 'kleid kind w', 'lea39'], kurt39: ['Kurt', 'schieber jung', 'kurt39'], mimi39: ['Mimi', 'kleid kind w', 'mimi39'], penrose39: ['Mr Penrose', 'anzug barhaupt alt', 'penrose39'], cohen39: ['Mrs Cohen', 'damenmantel damenhut w alt', 'cohen39'], hollis39: ['Mr Hollis', 'schieber bart', 'hollis39'], wells39: ['Miss Wells', 'damenmantel barhaupt w', 'wells39'], dale39: ['Mrs Dale', 'damenmantel damenhut w', 'dale39'], pryce39: ['Miss Pryce', 'damenmantel barhaupt w', 'pryce39'], inge46: ['Inge', 'kleid barhaupt w jung', 'inge39'],
  cath36: ['Cathcart', 'brite barhaupt jung', 'cath36'], cath54: ['Cathcart', 'anzug', 'cath36'], kind37: ['Koldo', 'pullover kind', 'kind37'], kind37b: ['Kind', 'kleid kind w', 'kind37b'], wart37: ['Der Mann mit der Armbinde', 'zivil muetze', 'wart37'], schorsch36: ['Schorsch', 'mantel schieber', 'schorsch36'], arzt36: ['Der Arzt', 'arzt', 'arzt36'],
  brite40: ['Englischer Pilot', 'brite barhaupt jung', 'brite40'], kruse36: ['Bordwart Kruse', 'anzug stroh', 'kruse36'], hamido36: ['Hamido', 'feldgrau fes jung', 'hamido36'], hamido37: ['Hamido', 'lumpen barhaupt jung', 'hamido36'], hamido37z: ['Hamido', 'lumpen fes jung', 'hamido36'], hamido54: ['Hamido', 'mantel fes bart', 'hamido36'], regular36: ['Ein Soldat', 'feldgrau fes bart', 'regular36'], regular36b: ['Ein Soldat', 'feldgrau fes jung', 'regular36b'], brandt37: ['Leutnant Brandt', 'leder barhaupt jung', 'brandt37'], mutter39: ['Eine Frau', 'damenmantel damenhut w alt', 'mutter39'], ivan36: ['Iwan', 'leder haube jung', 'ivan36'], stab36: ['Der Mann vom Stab', 'leder baske', 'stab36'], lueders46: ['Günther Lüders', 'mantel schieber', 'lueders36'],
  ober37: ['Der Oberleutnant', 'brite schiff jung', 'ober37'], oberst37: ['Der Oberst', 'brite schirm alt', 'oberst37'], merz37: ['Beobachter Merz', 'leder haube', 'merz37'], merz46: ['Merz', 'mantel barhaupt', 'merz37'], mikel37: ['Mikel', 'kittel baske', 'mikel37'], calder37: ['Miss Calder', 'damenmantel barhaupt w jung', 'calder37'], calder46: ['Miss Calder', 'brite schiff w', 'calder37'], arrieta37: ['Frau Arrieta', 'damenmantel kopftuch w', 'arrieta37'], luedecke37: ['Lüdecke', 'kittel schirm bart', 'luedecke37'], luedecke43: ['Lüdecke', 'mantel barhaupt bart alt', 'luedecke37'], herr36z: ['Der Herr vom Nebentisch', 'anzug barhaupt', 'herr36z'],
  hallwachs37: ['Dr. Hallwachs', 'kittel barhaupt', 'hallwachs37'], hallwachs39: ['Dr. Hallwachs', 'mantel barhaupt', 'hallwachs37'], major38: ['Der Kommandeur', 'luftwaffe schirm', 'major38'], mechw38: ['Swoboda', 'kittel schieber bart', 'mechw38'], mechw46: ['Swoboda', 'mantel schieber bart alt', 'mechw38'], blumen38k: ['Mädchen mit Korb', 'kinderkleid kind w', 'blumen38k'], wienerin38: ['Frau aus dem Flugzeug', 'damenmantel damenhut w', 'wienerin38'], wienerin46: ['Frau Steiner', 'damenmantel damenhut w', 'wienerin38'], behrend39: ['Funker Behrend', 'mantel schirm', 'behrend33'], frau39: ['Die Mutter', 'damenmantel kopftuch w', 'frau39'], frau39b: ['Die Frau an der Tür', 'damenmantel kopftuch w jung', 'frau39b'], herr39: ['Der Herr mit dem Geld', 'mantel homburg', 'herr39'], herr39b: ['Der alte Herr', 'mantel homburg alt bart', 'herr39b'], junge39: ['Tomáš', 'pullover schieber kind', 'tomas39'], tomas46: ['Tomáš', 'brite schiff jung', 'tomas39'], kroeger39: ['Monteur Kröger', 'kittel schieber', 'kroeger39'], kroeger46: ['Kröger', 'mantel schieber', 'kroeger39'],
  wenzel35: ['Drucker Wenzel', 'kittel barhaupt bart alt', 'wenzel35'], behnke35: ['Fritz Behnke', 'pullover schieber jung', 'behnke35'], rosenow35: ['Ilse Rosenow', 'damenmantel barhaupt w jung', 'rosenow35'], silber35: ['Max Silber', 'mantel homburg bart', 'silber35'], grothe34: ['Meister Grothe', 'kittel schieber bart', 'grothe34'], lehmkuhl34: ['Lehmkuhl', 'kittel barhaupt', 'lehmkuhl34'], lehmkuhl46: ['Lehmkuhl', 'mantel schieber', 'lehmkuhl34'], obmann34: ['Der Obmann', 'sa schirm', 'obmann34'], bruno46: ['Bruno', 'mantel schieber', 'bruno33'], registratur34: ['Leiter der Registratur', 'anzug barhaupt', 'registratur34'], pfoertner34: ['Pförtner', 'anzug schirm bart', 'pfoertner34'], lotte34: ['Lotte Kunze', 'kinderkleid kind w', 'lotte34'], lotte46: ['Lotte Kunze', 'damenmantel kopftuch w jung', 'lotte34'], wirsing46: ['Frau Wirsing', 'damenmantel kopftuch w', 'wirsing46'],
  behrend: ['Funker Behrend', 'anzug schirm', 'behrend33'], behrend35: ['Behrend', 'mantel schieber', 'behrend33'], sommerfeld33: ['Herr Sommerfeld', 'mantel homburg bart', 'sommerfeld'], sommer46: ['Siegfried Sommerfeld', 'mantel homburg alt bart', 'sommerfeld'], maedchen33: ['Mädchen', 'kinderkleid kind w'], lehmann33: ['Wart Lehmann', 'kittel barhaupt', 'lehmann33'], amt33: ['Herr vom Luftamt', 'mantel homburg', 'amt33'],
  mieze33: ['Mieze', 'kleid barhaupt w jung', 'mieze33'], mieze46: ['Mieze', 'damenmantel kopftuch w', 'mieze33'], noack46: ['Noack', 'mantel schieber', 'noack33'], quast33: ['Herr Quast', 'anzug homburg', 'quast33'], quast46: ['Herr Quast', 'mantel homburg alt', 'quast33'], kronthal: ['Dr. Kronthal', 'mantel homburg bart', 'kronthal33'], kronthalin: ['Frau Kronthal', 'damenmantel damenhut w', 'kronthalin33'], bub33: ['Der kleine Kronthal', 'matrosenkind kind', 'bub33'], bub46: ['Peter Crown', 'brite barhaupt jung', 'bub33'],
  nanni36: ['Nanni', 'kinderkleid stroh w kind', 'nanni36'], nanni54: ['Nanni', 'damenmantel baske w jung', 'nanni36'], eismann36: ['Der mit dem Eis', 'anzug stroh', 'eismann36'], herr36s: ['Der Mann', 'anzug stroh', 'herr36s'], rohde54: ['Der Sachverständige', 'anzug barhaupt alt', 'eismann36'], posten36: ['Der Posten', 'ss schirm jung', 'posten36'], junge36: ['Der Fahrstuhljunge', 'polizei schiff kind', 'junge36'], sperre36: ['Der Mann an der Sperre', 'polizei schirm bart', 'sperre36'], amtmann36: ['Der Beamte', 'anzug barhaupt', 'amtmann36'], schupo36: ['Der Wachtmeister', 'polizei schirm bart', 'schupo36'], amtmann54: ['Der Beamte', 'anzug barhaupt', 'amtmann54'],
  nickel34: ['Herr Nickel', 'hemd barhaupt', 'nickel34'], zabel34: ['Frau Zabel', 'damenmantel barhaupt w alt', 'zabel34'], zabel50: ['Frau Zabel', 'damenmantel kopftuch w alt', 'zabel34'], posten34: ['Der mit der Liste', 'ss schirm', 'posten34'], schoeffin50: ['Die Protokollantin', 'kleid barhaupt w jung', 'schoeffin50'],
  reimers34: ['Sturmführer Reimers', 'ss schirm', 'reimers34'], wuttke34: ['Wuttke', 'sa schirm', 'wuttke34'], wuttke46: ['Wuttke', 'mantel barhaupt', 'wuttke34'], peter34: ['Peter', 'pullover haube jung', 'peter34'], peter46: ['Peter', 'brite barhaupt', 'peter34'], neuer34: ['Der Neue', 'sa schirm', 'neuer34'], gendarm34: ['Gendarm', 'polizei schirm bart', 'gendarm34'], chef34: ['Staffelkapitän', 'anzug barhaupt', 'chef34'],
  kruse35: ['Leutnant Kruse', 'luftwaffe schiff jung', 'kruse35'], general35: ['General', 'luftwaffe schirm alt bart', 'general35a'], general35b: ['General', 'offizier schirm alt', 'general35b'], statiker35: ['Der Statiker', 'kittel barhaupt', 'statiker35'], jansen35: ['Funker Jansen', 'anzug schirm jung', 'jansen35'], flieger36: ['Flieger aus Brünn', 'pullover haube', 'flieger36'], berger36: ['Frau Berger', 'damenmantel damenhut w', 'berger36'], berger46: ['Frau Berger', 'damenmantel barhaupt w', 'berger36'],
  leutnant: ['Leutnant', 'offizier schirm jung'], major: ['Major', 'offizier schirm alt'], soldat: ['Soldat', 'feldgrau feld jung'], landser: ['Soldat', 'luftwaffe helm jung'], unteroffizier: ['Unteroffizier', 'feldgrau feld'], feldwebel: ['Feldwebel', 'luftwaffe schirm'], offizier: ['Offizier', 'offizier schirm'], oberst: ['Oberst', 'luftwaffe schirm'], schreiber: ['Schreiber', 'offizier'], arzt: ['Arzt', 'arzt'], schwester: ['Schwester', 'schwester schwester w'], matrose: ['Matrose', 'matrose jung'], funker: ['Funker', 'luftwaffe jung'], flieger: ['Flieger', 'leder haube jung'], schueler: ['Schüler', 'pullover jung'], junge_: ['Junge', 'hemd jung'], achim43: ['Achim', 'pullover kind', 'achim43'], achim46: ['Achim', 'mantel schieber jung', 'achim43'], krause43: ['Frau Krause', 'damenmantel kopftuch w alt', 'krause43'], mahnke43: ['Mahnke', 'mantel schirm bart', 'mahnke43'], pimpf: ['Hitlerjunge', 'sa schiff kind'],
  herr: ['Ein Herr', 'anzug homburg'], dame: ['Eine Dame', 'damenmantel damenhut w'], zylinder: ['Ein Herr', 'frack zylinder'], beamter: ['Beamter', 'anzug'], richter: ['Richter', 'talar'], pfarrer: ['Pfarrer', 'talar'], gendarm: ['Gendarm', 'polizei pickel'], polizist: ['Polizist', 'polizei schirm'], kriminaler: ['Beamter', 'mantel homburg'], arbeiter: ['Arbeiter', 'kittel schieber'], meister: ['Meister', 'kittel'], wirt: ['Wirt', 'weste'], kellner: ['Kellner', 'frack'], regisseur: ['Regisseur', 'pullover schieber'], bauer: ['Bauer', 'kittel schieber'], baeuerin: ['Bäuerin', 'kuechenkleid kopftuch w'], frau: ['Frau', 'kleid w'], alte: ['Alte Frau', 'damenmantel kopftuch w alt'], alter_: ['Alter Mann', 'mantel schieber alt'], kind: ['Kind', 'matrosenkind kind'], maedchen: ['Mädchen', 'kinderkleid kind w'], fremder: ['Fremder', 'mantel schieber'],
  sani: ['Krankenträger', 'feldgrau feld'], mertens: ['Mertens', 'feldgrau jung'], mertens_amt: ['Mertens', 'anzug'], carstens: ['Carstens', 'matrose'], krahl: ['Krahl', 'kittel schieber'], krahl25: ['Krahl', 'mantel schieber'], ames: ['Ames', 'brite jung'], doyle: ['Doyle', 'brite jung'], ames39: ['Ames', 'anzug alt'], doyle39: ['Doyle', 'mantel homburg alt'],
  tiedens: ['Tiedens', 'mantel schirm bart', 'tiedens'], tiedens22: ['Tiedens', 'mantel schieber bart', 'tiedens'], tiedens38: ['Tiedens', 'luftwaffe schirm alt bart', 'tiedens'], hafenfrau: ['Frau mit Kerze', 'damenmantel kopftuch w'], bobby: ['Schutzmann', 'polizei schirm'], koch: ['Schiffskoch', 'schuerze'], bremser: ['Bremser', 'kittel schieber'], monteur: ['Mechaniker', 'kittel schieber jung'], rieck: ['Rieck', 'feldgrau feld bart', 'rieck'], garland: ['Garland', 'leder barhaupt jung', 'garland'], garland32: ['Garland', 'mantel barhaupt', 'garland'], flakleutnant: ['Leutnant der Flak', 'offizier schirm jung', 'flakleutnant'], lueders: ['Lüders', 'matrose barhaupt bart', 'lueders'], vonmueller: ['Kapitän von Müller', 'offizier barhaupt', 'vonmueller'], tolle: ['Tolle', 'leder haube jung', 'tolle'], kolbe: ['Kolbe', 'leder haube bart', 'kolbe'], kadow: ['Kadow', 'feldgrau jung', 'kadow'], kadow26: ['Kadow', 'leder jung', 'kadow'], brandes: ['Brandes', 'offizier schirm jung', 'brandes'], pahl: ['Pahl', 'leder haube jung', 'pahl'], pahl34: ['Pahl', 'anzug', 'pahl'], pahlin: ['Frau mit Brosche', 'damenmantel damenhut w', 'pahlin'], filmmann: ['Kameramann', 'pullover schieber bart', 'filmmann'], reporter: ['Berichterstatter', 'anzug melone', 'reporter'], colley: ['Colley', 'brite schirm alt', 'colley'], robinson: ['Captain Robinson', 'brite verband jung', 'robinson'], hauptmann: ['Hauptmann', 'offizier schirm'],
  rehm: ['Rehm', 'leder haube jung', 'rehm'], rehm27: ['Rehm', 'offizier schirm', 'rehm'], krueger: ['Krüger', 'kittel schieber bart', 'krueger'], funker18: ['Funker', 'feldgrau feld jung', 'funker18'], paulsen: ['Paulsen', 'feldgrau barhaupt bart', 'paulsen'], paulsen20: ['Paulsen', 'pullover schieber bart', 'paulsen'], klara: ['Schwester Klara', 'schwester schwester w', 'klara18'], vogt: ['Vogt', 'feldgrau barhaupt jung', 'vogt18'], kalle: ['Kalle', 'hemd schieber kind'], kalle33: ['Karl', 'sa schirm jung'], englaender36: ['Besucher', 'pullover barhaupt'],
  erwin: ['Erwin', 'kittel schieber jung', 'erwin19'], erwin36: ['Erwin', 'mantel schieber', 'erwin19'], buerger23: ['Ein Zuschauer', 'mantel melone bart'], toni23: ['Toni', 'hemd schieber kind', 'toni23'], toni35: ['Toni', 'ss schirm jung', 'toni23'], posten35: ['Posten', 'ss schirm jung'], huber35: ['Alois Huber', 'polizei schirm', 'huber23'], marta26: ['Marta Ozola', 'kleid barhaupt w', 'marta19'], marta19: ['Marta Ozola', 'damenmantel barhaupt w', 'marta19'], lettin: ['Bäuerin', 'damenmantel kopftuch w jung', 'lettin19'], greis19: ['Ein Alter', 'weste barhaupt alt bart', 'greis19'], pohl_krause: ['Frau Krause', 'damenmantel kopftuch w alt', 'krause19'], pohl: ['Frau Pohl', 'damenmantel kopftuch w', 'pohl19'],
  osse: ['Osse', 'leder haube bart', 'osse'], resi: ['Resi', 'leder haube jung w', 'resi'], direktor: ['Direktor', 'frack zylinder bart', 'direktor'], aurelio: ['Aurelio', 'hemd barhaupt jung', 'aurelio'], wera: ['Wera Pawlowna', 'mantel pelzmuetze w', 'wera'], kassierer: ['Kassierer', 'mantel homburg bart', 'kassierer'], pfoertner: ['Pförtner', 'mantel schirm bart', 'pfoertner'], schulze: ['Frau Schulze', 'damenmantel damenhut w alt', 'schulze'], rat: ['Kommerzienrat', 'anzug homburg alt bart', 'rat'], mecha: ['Mechaniker', 'hemd schieber bart', 'mecha20'], arztmischa: ['Lagerarzt', 'russe schiff jung', 'mischa'], mutter_: ['Bäuerin', 'kuechenkleid kopftuch w', 'mutter23'], grenzer: ['Grenzwächter', 'feldgrau schirm'],
  peeters: ['Commandant Peeters', 'brite schirm bart', 'peeters'], brieftraeger: ['Briefträger', 'polizei schirm bart', 'brief23'], kinomann: ['Kinobesitzer', 'anzug barhaupt', 'kino23'], fabrikant: ['Fabrikant', 'mantel homburg alt bart', 'fabrik23'], baecker: ['Bäcker', 'schuerze barhaupt bart', 'baecker23'], naeherin: ['Näherin', 'damenmantel kopftuch w', 'naeh23'], schieber_: ['Ein Herr', 'mantel melone jung', 'schieb23'],
  niemeyer25: ['Herr Niemeyer', 'mantel homburg', 'niemeyer25'], prill: ['Zollsekretär Prill', 'polizei schirm bart', 'prill25'], bub26: ['Bub mit Kappe', 'hemd schieber kind', 'bub26'], pelzdame: ['Dame im Pelz', 'damenmantel damenhut w', 'pelz26'], lindner: ['Dr. Lindner', 'mantel homburg bart', 'lindner26'], muschler: ['Muschler', 'leder haube bart', 'muschler'], professor26: ['Professor', 'mantel homburg alt bart', 'prof26'], brandt26: ['Brandt', 'leder haube jung', 'brandt26'], brandtmutter: ['Seine Mutter', 'damenmantel damenhut w', 'brandtm'], oberinsp: ['Oberinspektor', 'anzug homburg bart', 'oberinsp'], insp_frau: ['Seine Frau', 'damenmantel damenhut w', 'inspfrau'], fischer26: ['Fischer Looks', 'pullover schieber bart', 'fischer26'], trude26: ['Trude', 'kleid barhaupt w kind', 'trude26'],
  ahrendt: ['Dr. Ahrendt', 'mantel haube bart', 'ahrendt'], zangerl: ['Zangerl', 'pullover schieber bart', 'zangerl'], rosa29: ['Rosa Hirsch', 'damenmantel barhaupt w jung', 'rosahirsch'], erna29: ['Erna Lemke', 'kleid barhaupt w jung', 'erna29'], lemke29: ['Frau Lemke', 'kuechenkleid kopftuch w', 'lemke29'], wacht29: ['Wachtmeister', 'polizei schirm bart', 'wacht29'], schupo: ['Schutzpolizist', 'polizei schirm jung'], sommer29: ['Funker Sommer', 'leder haube jung', 'sommer29'], hollerbach: ['Kapitän Hollerbach', 'leder haube bart', 'hollerb'], taximutter: ['Frau Krüger', 'damenmantel barhaupt w jung', 'taximutter'], kessler32: ['Kessler', 'mantel homburg jung', 'kessler32'], kessler34: ['Kessler', 'ss barhaupt jung', 'kessler32'],
  tommy: ['Engländer', 'brite tellerhelm jung'], englaender: ['Englischer Offizier', 'brite schirm'], poilu: ['Franzose', 'feldgrau adrian'], ami: ['Amerikaner', 'ami schiff jung'], russe: ['Sowjetischer Offizier', 'russe schirm'], rotarmist: ['Rotarmist', 'russe helm jung'], partisan: ['Partisan', 'lumpen baske'], sa: ['SA-Mann', 'sa schirm'], ss: ['SS-Mann', 'ss schirm'], freikorps: ['Freikorpsmann', 'freikorps feld jung'], haeftling: ['Häftling', 'haeftling'], wache: ['Posten', 'feldgrau helm jung'], posten: ['Posten', 'luftwaffe helm jung'],
};
/* ===== SCHNITTSTELLE ===== */
const K2 = { akt: nimmAkt, neuesLeben, schritt, spiele, ablauf, gehe, amTag, uebernimm, bilanz, lebt, alter, nameVon, eigen, wenn, setze, datumText, monatText, spanne, alterAm, wegeVon, offen,
  STN, SZ, AKTE, AKTZEIT, EINSTIEG, LEUTE, STATIST, WERTE, WAHR, FAKTEN, EINS, TAGE, SPEZ, baum, liesWirkung, liesText, rolleVon };
globalThis.K2 = K2;
/* ===== DRUCKWERKSTATT: Stil „Plakat und Riss“ =====
   Ein Plakat entsteht wie eine Lithografie: Jede Farbe ist ein Stein, der mit Korn und leichtem Versatz gedruckt wird.
   Unter dem Plakat liegt eine Kohlezeichnung; der Riss legt sie frei. Alles hier läuft erst im Browser, beim Aufruf. */
const PB = 480, PH = 800, PS = 1.5; // Plakat in Spielpunkten, Druckauflösung
const PW = PB * PS, PHH = PH * PS;
const wuerfler = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const leinwand = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const stift = (c, lesen) => c.getContext('2d', lesen ? { willReadFrequently: true } : undefined);
/* Kacheln einmal vorrechnen: Korn (fein), Wolken (grob), Versatz der Ränder */
const KN = 512; let KACHEL = null;
function kacheln() {
  if (KACHEL) return KACHEL;
  const feld = (saat, n) => { // Wertrauschen mit n × n Stützpunkten, nahtlos
    const r = wuerfler(saat), G = Float32Array.from({ length: n * n }, r), o = new Float32Array(KN * KN), q = n / KN;
    for (let y = 0; y < KN; y++) for (let x = 0; x < KN; x++) {
      const X = x * q, Y = y * q, i = X | 0, j = Y | 0, u = X - i, v = Y - j, I = (i + 1) % n, J = (j + 1) % n;
      o[y * KN + x] = (G[j * n + i] * (1 - u) + G[j * n + I] * u) * (1 - v) + (G[J * n + i] * (1 - u) + G[J * n + I] * u) * v;
    }
    return o;
  };
  const a = feld(1, 400), b = feld(2, 190), c = feld(3, 9), d = feld(4, 72), e = feld(5, 72), korn = new Float32Array(KN * KN);
  for (let i = 0; i < korn.length; i++) korn[i] = Math.max(0, Math.min(1, (a[i] * .55 + b[i] * .45 - .5) * 1.9 + .5));
  return KACHEL = { korn, fein: a, wolke: c, dx: d, dy: e };
}
const farbe = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
class Blatt {
  constructor(papier) { this.c = leinwand(PW, PHH); this.x = stift(this.c, 1); this.x.fillStyle = papier; this.x.fillRect(0, 0, PW, PHH); }
  /* Ein Stein: zeichne(k) malt weiß auf durchsichtig, gedruckt wird in der Farbe. weich: Breite des Übergangs im Korn, wob: Versatz */
  stein(f, zeichne, { weich = .16, deck = .95, wob = 1.6 } = {}) {
    const m = leinwand(PW, PHH), k = stift(m, 1); k.scale(PS, PS); k.fillStyle = k.strokeStyle = '#fff'; k.lineCap = k.lineJoin = 'round'; zeichne(k);
    const M = k.getImageData(0, 0, PW, PHH).data, B = this.x.getImageData(0, 0, PW, PHH), D = B.data, [r, gr, b] = farbe(f), { korn, wolke, dx, dy } = kacheln(), w = wob * PS;
    for (let y = 0; y < PHH; y++) for (let x = 0, z = (y & KN - 1) * KN; x < PW; x++) {
      const q = z + (x & KN - 1); let X = x + Math.round((dx[q] - .5) * w), Y = y + Math.round((dy[q] - .5) * w);
      X = X < 0 ? 0 : X >= PW ? PW - 1 : X; Y = Y < 0 ? 0 : Y >= PHH ? PHH - 1 : Y;
      let a = M[(Y * PW + X) * 4 + 3]; if (a < 2) continue; a = a / 255 * (1.12 - (wolke[q] - .5) * .12);
      let t = (a - korn[q] * .92 - .02 + weich) / (2 * weich); if (t <= 0) continue; t = t > 1 ? 1 : t; t = t * t * (3 - 2 * t) * deck;
      const i = (y * PW + x) * 4; D[i] += (r - D[i]) * t; D[i + 1] += (gr - D[i + 1]) * t; D[i + 2] += (b - D[i + 2]) * t;
    }
    this.x.putImageData(B, 0, 0); return this;
  }
  /* Papier altert: Flecken, Korn, dunkle Ecken */
  alter(st = .14) {
    const B = this.x.getImageData(0, 0, PW, PHH), D = B.data, { fein, wolke } = kacheln();
    for (let y = 0; y < PHH; y++) for (let x = 0; x < PW; x++) {
      const i = (y * PW + x) * 4, u = x / PW - .5, v = y / PHH - .5, f = (1 - (wolke[((y * 1.7 | 0) & KN - 1) * KN + ((x * 1.7 | 0) + 99 & KN - 1)] - .5) * st - (fein[(y & KN - 1) * KN + (x + 7 & KN - 1)] - .5) * .07) * (1 - (u * u + v * v) * .26);
      D[i] *= f; D[i + 1] *= f; D[i + 2] *= f * .99;
    }
    this.x.putImageData(B, 0, 0); return this;
  }
}
const fl = (k, d) => k.fill(new Path2D(d)), st_ = (k, d, w) => { k.lineWidth = w; k.stroke(new Path2D(d)); };
const lgr = (k, x0, y0, x1, y1, ...st) => { const q = k.createLinearGradient(x0, y0, x1, y1); st.forEach(([p, a]) => q.addColorStop(p, `rgba(255,255,255,${a})`)); return q; };
const rgr = (k, x, y, r0, r1, ...st) => { const q = k.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([p, a]) => q.addColorStop(p, `rgba(255,255,255,${a})`)); return q; };
/* Schrift auf dem Plakat; breite zieht die Zeile auf ein festes Maß */
function druckText(k, s, x, y, px, f, { breite, al = 'center', w = 400 } = {}) {
  k.save(); k.font = `${w} ${px}px ${f}`; k.textAlign = al;
  if (breite) { k.translate(x, y); k.scale(breite / k.measureText(s).width, 1); k.fillText(s, 0, 0); } else k.fillText(s, x, y);
  k.restore();
}
/* Rissfaser: aus einem Vieleck wird eine gezackte Kante */
function faser(pts, saat, amp = 9, schritt = 6) {
  const r = wuerfler(saat), o = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = Math.max(1, Math.round(l / schritt)), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; let d = 0;
    for (let j = 0; j < n; j++) { d = Math.max(-amp, Math.min(amp, d + (r() - .5) * amp * .9)); const t = j / n; o.push([a[0] + (b[0] - a[0]) * t + nx * d, a[1] + (b[1] - a[1]) * t + ny * d]); }
  });
  return o;
}
const linienzug = p => { const q = new Path2D(); p.forEach((a, i) => i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1])); q.closePath(); return q; };
function aufreissen(oben, unten, pts, saat, rand = 14) {
  const x = oben.x, a = faser(pts, saat, 10), r = wuerfler(saat + 5), cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; let br = 4;
  const b = a.map(p => { br = Math.max(1, Math.min(rand, br + (r() - .5) * 5)); const l = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [p[0] - (p[0] - cx) / l * br, p[1] - (p[1] - cy) / l * br]; });
  x.save(); x.scale(PS, PS);
  x.save(); x.shadowColor = 'rgba(20,14,8,.55)'; x.shadowBlur = 10 * PS; x.shadowOffsetY = 2 * PS; x.fillStyle = '#e9e0cd'; x.fill(linienzug(a)); x.restore();
  x.save(); x.clip(linienzug(b)); x.drawImage(unten.c, 0, 0, PB, PH); x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = 16 * PS; x.shadowOffsetY = 5 * PS; x.lineWidth = 5; x.strokeStyle = 'rgba(60,45,30,.55)'; x.stroke(linienzug(b)); x.restore();
  x.restore();
}
/* Kohle: viele zittrige Striche entlang einer Linie; Schraffur in einem Rechteck */
function kohle(k, pts, w, a, saat, n = 3) {
  const r = wuerfler(saat);
  for (let j = 0; j < n; j++) { k.beginPath(); k.globalAlpha = a * (.5 + r() * .6); k.lineWidth = w * (.45 + r() * .7); pts.forEach((p, i) => { const X = p[0] + (r() - .5) * w * 1.1, Y = p[1] + (r() - .5) * w * 1.1; i ? k.lineTo(X, Y) : k.moveTo(X, Y); }); k.stroke(); }
  k.globalAlpha = 1;
}
function schraffur(k, x, y, w, h, dx, dy, abst, lw, a, saat) {
  const r = wuerfler(saat); k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip();
  for (let i = -h; i < w + h; i += abst) { k.globalAlpha = a * (.4 + r() * .8); k.lineWidth = lw * (.5 + r()); k.beginPath(); const sx = x + i + r() * 3; k.moveTo(sx, y + r() * 8); k.lineTo(sx + dx * h, y + dy * h); k.stroke(); }
  k.restore();
}
/* Ein Plakat wird Stein für Stein gedruckt, ein Schritt je Bild: Man sieht beim Drucken zu, und kein altes Handy bleibt stehen.
   p = { papier, steine: [[farbe, zeichne, o?], …], riss: { kante, saat, papier, steine, spruch: [text, x, y, winkel, größe, farbe] } } */
class Plakat {
  constructor(p) { this.p = p; this.o = new Blatt(p.papier); this.n = 0; this.offen = 0; this.schritte = p.steine.map(s => () => this.o.stein(...s)); this.schritte.push(() => this.o.alter(.16), () => { this.fertig = 1; });
    if (p.riss) { const R = p.riss; this.schritte.push(() => { this.u = new Blatt(R.papier || '#d6cfc1'); }, ...R.steine.map(s => () => this.u.stein(...s)), () => {
      const z = new Blatt('#000'); z.x.drawImage(this.o.c, 0, 0); aufreissen(z, this.u, R.kante, R.saat || 11); this.u = z; const x = z.x, [t, X, Y, w = -.04, px = 28, f = 'rgba(25,22,18,.92)'] = R.spruch;
      x.save(); x.scale(PS, PS); x.translate(X, Y); x.rotate(w); x.fillStyle = f; x.font = `600 ${px}px ${SCHRIFT.hand}`; t.split('|').forEach((s, i) => x.fillText(s, 0, i * px * 1.05)); x.restore(); this.bereit = 1; }); }
  }
  druck() { const s = this.schritte[this.n]; if (s) { this.n++; s(); } }
  /* zeichnen in das Rechteck x, y, w (Höhe folgt); offen 0…1 reißt auf */
  zeig(g, x, y, w) {
    const h = w * PH / PB; g.drawImage(this.o.c, x, y, w, h); if (!this.offen || !this.bereit) return;
    if (this.offen >= 1) { g.drawImage(this.u.c, x, y, w, h); return; }
    const K = this.p.riss.kante, e = this.p.riss.von || [480, 800], t = this.offen; g.save(); g.translate(x, y); g.scale(w / PB, w / PB); g.beginPath();
    g.arc(e[0], e[1], Math.max(...K.map(p => Math.hypot(p[0] - e[0], p[1] - e[1]))) * 1.15 * t, 0, 7); g.clip(); g.drawImage(this.u.c, 0, 0, PB, PH); g.restore();
  }
}
const SCHRIFT = { typ: '"K2 Typ", "Courier New", monospace', hand: '"K2 Hand", "Segoe Script", cursive', jost: '"K2 Jost", Futura, "Century Gothic", sans-serif', gothic: '"K2 Gothic", Impact, sans-serif', fraktur: '"K2 Fraktur", Georgia, serif' };
/* ===== PLAKATE: eines je Akt, dazu das Titelbild =====
   Oben steht, was damals an den Wänden hing. Echte Losungen der Zeit: II „Gold gab ich für Eisen“ (ab 1914), IV „Das ist der Weg zum Frieden“
   (Kriegsanleihe, um 1917), V „Schützt eure Heimat“ (Freikorps, 1919), VII der Satz Görings vom Volk von Fliegern, IX, X, XI Plakate des Zweiten
   Weltkriegs, XII Mauerparole 1945, XIII alliiertes Plakat 1945. Gezeichnet sind alle neu, keines ist nachgezeichnet. Erfunden sind I, III, VI und VIII.
   Unter dem Riss liegt die Kohlezeichnung. Akt I hat keinen Riss: Da ist noch alles heil. */
const { gothic: LG_, jost: JO_, fraktur: FR_ } = SCHRIFT;
const T_ = (k, s, x, y, px, f, o) => druckText(k, s, x, y, px, f, o);
const TAUBE = 'M-9,-118 C-6,-132 6,-132 9,-118 L11,-64 C60,-84 122,-88 176,-66 C206,-52 226,-26 232,8 C206,-6 186,-8 168,-2 C120,-20 60,-18 12,2 L8,96 C28,104 46,122 54,150 C36,142 18,140 0,152 C-18,140 -36,142 -54,150 C-46,122 -28,104 -8,96 L-12,2 C-60,-18 -120,-20 -168,-2 C-186,-8 -206,-6 -232,8 C-226,-26 -206,-52 -176,-66 C-122,-88 -60,-84 -11,-64 Z';
const TIEFDECKER = 'M0,-62 C7,-58 9,-44 9,-30 L104,-10 C112,-8 112,4 104,4 L9,12 L6,64 L34,74 L34,82 L0,80 L-34,82 L-34,74 L-6,64 L-9,12 L-104,4 C-112,4 -112,-8 -104,-10 L-9,-30 C-9,-44 -7,-58 0,-62 Z';
const BOMBER = 'M0,-86 C9,-80 11,-60 11,-40 L30,-38 L30,-58 C30,-64 44,-64 44,-58 L45,-33 L150,-12 C166,-6 166,6 150,10 L44,16 L12,20 L9,84 C26,86 48,92 52,102 C44,112 20,110 0,108 C-20,110 -44,112 -52,102 C-48,92 -26,86 -9,84 L-12,20 L-44,16 L-150,10 C-166,6 -166,-6 -150,-12 L-45,-33 L-44,-58 C-44,-64 -30,-64 -30,-58 L-30,-38 L-11,-40 C-11,-60 -9,-80 0,-86 Z';
const setz = (k, x, y, w, s, f) => { k.save(); k.translate(x, y); k.rotate(w); k.scale(s, s); f(k); k.restore(); };
const pfad = (d, x, y, w = 0, s = 1) => k => setz(k, x, y, w, s, k => fl(k, d));
const kasten = (x, y, w, h) => k => k.fillRect(x, y, w, h);
/* weicher Fleck ohne Filter (den kennen nicht alle Handys) */
const fleck = (k, x, y, rx, ry, a) => { k.save(); k.translate(x, y); k.scale(1, ry / rx); k.fillStyle = rgr(k, 0, 0, 0, rx, [0, a], [.55, a * .7], [1, 0]); k.fillRect(-rx, -rx, rx * 2, rx * 2); k.restore(); };
const streif = (k, x, y, w, h, a) => { k.fillStyle = lgr(k, 0, y, 0, y + h, [0, 0], [.35, a], [.65, a], [1, 0]); k.fillRect(x, y, w, h); };
/* Grundton jeder Kohlezeichnung: Himmel verwischt, Boden schraffiert */
const dunst = (y0, y1, a = .7) => ['#8b847a', k => streif(k, 0, y0 - 24, 480, y1 - y0 + 48, a), { weich: .36 }];
const boden = y => ['#2a2621', k => { k.fillStyle = lgr(k, 0, y - 26, 0, y + 10, [0, 0], [1, 1]); k.fillRect(0, y - 26, 480, 830 - y); }, { weich: .3, wob: 2.5 }];
const KOHLE = '#171512', UNTEN = [[-26, 560], [60, 536], [130, 548], [200, 520], [270, 528], [340, 498], [410, 506], [506, 470], [506, 832], [-26, 832]];
const mensch = (k, x, y, s, hut) => setz(k, x, y, 0, s, k => { k.beginPath(); k.arc(0, -86, 9, 0, 7); k.fill(); if (hut) { k.fillRect(-14, -94, 28, 4); k.fillRect(-8, -104, 16, 11); } fl(k, 'M-15,0 L-17,-50 C-18,-70 -10,-76 0,-76 C10,-76 18,-70 17,-50 L15,0 Z'); });

const dreidecker = teil => k => setz(k, 236, 232, -.3, 1, k => {
  if (teil === 'rot') { fl(k, 'M-176,-66 L176,-66 C184,-64 184,-54 176,-52 L-176,-52 C-184,-54 -184,-64 -176,-66 Z M-160,-20 L160,-20 C168,-18 168,-8 160,-6 L-160,-6 C-168,-8 -168,-18 -160,-20 Z M-150,28 L150,28 C158,30 158,40 150,42 L-150,42 C-158,40 -158,30 -150,28 Z'); k.beginPath(); k.arc(0, 6, 34, 0, 7); k.fill(); k.fillRect(-62, 84, 124, 8); }
  if (teil === 'dunkel') { k.fillStyle = lgr(k, 0, -66, 0, -50, [0, 0], [1, 1]); k.fillRect(-178, -66, 356, 14); k.fillStyle = lgr(k, 0, -20, 0, -4, [0, .1], [1, 1]); k.fillRect(-162, -20, 324, 14); k.fillStyle = lgr(k, 0, 28, 0, 44, [0, .1], [1, 1]); k.fillRect(-152, 28, 304, 14); k.fillStyle = '#fff';
    st_(k, 'M-120,-54 L-116,30 M120,-54 L116,30 M-34,-54 L-26,-20 M34,-54 L26,-20', 4.5); k.beginPath(); k.arc(0, 8, 24, 0, 7); k.fill(); st_(k, 'M-30,40 L-46,84 M30,40 L46,84', 4); k.beginPath(); k.ellipse(-62, 92, 7, 17, 0, 0, 7); k.ellipse(62, 92, 7, 17, 0, 0, 7); k.fill(); k.fillStyle = rgr(k, -6, 0, 18, 36, [0, 0], [1, .9]); k.beginPath(); k.arc(0, 6, 34, 0, 7); k.fill(); }
  if (teil === 'prop') { k.globalAlpha = .5; k.beginPath(); k.ellipse(0, 8, 74, 74, 0, 0, 7); k.lineWidth = 2; k.stroke(); k.globalAlpha = .9; k.rotate(.9); fl(k, 'M-72,-5 C-40,-10 -12,-4 0,-4 C12,-4 40,2 72,-3 L72,5 C40,12 12,4 0,4 C-12,4 -40,0 -72,5 Z'); }
});
const kopf = f => k => setz(k, 66, 120, -.2, 1.46, f);
const GESICHT = 'M112,58 C120,72 124,82 122,92 C120,98 120,102 123,107 L147,139 C150,146 144,151 133,151 C130,154 130,158 133,161 C141,164 142,170 135,172 C133,174 133,176 135,178 C141,181 140,188 132,190 C127,193 127,198 131,204 C136,216 130,227 114,228 C98,229 80,220 66,206 L70,300 L-40,300 L-30,150 Z';
const HELM = 'M120,62 C114,18 74,-6 30,0 C-22,8 -50,56 -44,110 C-40,152 -24,178 2,194 C20,204 48,210 66,202 C76,186 80,164 76,142 C74,118 82,98 98,86 C110,78 118,72 120,62 Z';
const KRAGEN = 'M-120,330 C-96,262 -60,222 -34,196 C-10,214 40,236 72,226 C96,236 112,254 122,280 L150,420 L-150,420 Z';
/* Fahne am Mast, wie sie 1936 auf jedem Flugplatz hing */
const wehen = x => Math.sin((x - 338) / 134 * 5.2) * 6 - (x - 338) * .05;
const TUCH = () => { const p = new Path2D(); p.moveTo(338, 240 + wehen(338)); for (let x = 342; x <= 476; x += 4) p.lineTo(x, 240 + wehen(x)); for (let x = 476; x >= 338; x -= 4) p.lineTo(x, 378 + wehen(x)); p.closePath(); return p; };
const aufTuch = f => k => { k.save(); k.translate(407, 309 + wehen(407)); k.transform(1, -.05, 0, 1, 0, 0); f(k); k.restore(); };

const PLAKATE = {
  0: { // Titelbild: Die Taube von 1911 wirft den Schatten eines Bombers
    papier: '#cfc8b6', steine: [
      ['#565e61', k => { k.fillStyle = lgr(k, 0, 0, 0, 800, [0, 1], [.45, .8], [.8, .5], [1, .95]); k.fillRect(0, 0, 480, 800); }, { weich: .3 }],
      ['#cbbd97', k => { k.beginPath(); k.arc(240, 330, 158, 0, 7); k.fill(); }, { weich: .3 }],
      ['#1d2325', pfad(BOMBER, 262, 392, -.32, 1.62), { weich: .3, deck: .93 }],
      ['#efe5cc', pfad(TAUBE, 232, 292, -.32, .8), { weich: .28 }],
      ['#7d4a2c', k => setz(k, 232, 292, -.32, .8, k => { for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const x = s * (14 + i * 19), q = Math.sin(i / 8 * 3); st_(k, `M${x},${-70 - q * 9} L${x + s * 3},${-8 - q * 8}`, 1.8); } fl(k, 'M-7,-44 C-7,-62 7,-62 7,-44 L6,86 L-6,86 Z'); k.fillRect(-40, -136, 80, 6); }), { weich: .25 }],
      ['#f0e7d0', k => { T_(k, 'BLEIHIMMEL', 240, 132, 112, LG_, { breite: 376 }); }, { weich: .3 }],
      ['#1d2325', k => { k.fillRect(52, 146, 376, 3); T_(k, 'EUROPA 1910–1955', 240, 171, 21, JO_, { w: 800 }); }, { weich: .3 }]] },
  1: { papier: '#e9dcc0', steine: [
      ['#24443f', kasten(16, 16, 448, 768), { weich: .3 }],
      ['#d99a3a', k => { k.beginPath(); k.arc(240, 300, 168, 0, 7); k.fill(); }, { weich: .3 }],
      ['#0f2622', pfad(TAUBE, 256, 326, -.32), { weich: .3, deck: .9 }],
      ['#f3e8cf', pfad(TAUBE, 240, 300, -.32), { weich: .3 }],
      ['#8a4a26', k => setz(k, 240, 300, -.32, 1, k => { for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const x = s * (14 + i * 19), q = Math.sin(i / 8 * 3); st_(k, `M${x},${-70 - q * 9} L${x + s * 3},${-8 - q * 8}`, 1.5); } st_(k, 'M-174,-46 C-120,-66 -60,-64 0,-50 C60,-64 120,-66 174,-46', 2.4); st_(k, 'M0,100 L0,146 M-4,104 L-28,134 M4,104 L28,134', 1.5); fl(k, 'M-7,-44 C-7,-62 7,-62 7,-44 L6,86 L-6,86 Z'); k.fillRect(-40, -136, 80, 5); }), { weich: .25 }],
      ['#101a18', k => { fl(k, 'M16,640 C120,620 330,618 464,644 L464,700 L16,700 Z');
        fl(k, 'M118,642 L121,560 C117,536 121,512 134,505 C129,499 128,484 133,476 C129,475 126,472 128,469 C136,460 154,460 160,470 L166,473 C163,476 160,477 158,477 C160,488 158,498 154,504 C168,512 172,526 172,544 L186,520 L196,488 C201,482 206,486 204,494 L196,530 L176,566 L172,590 L175,642 L152,642 L148,598 L143,642 Z');
        fl(k, 'M208,644 L210,596 C207,580 210,566 219,561 C215,557 214,547 218,542 C215,541 213,539 215,536 C221,530 234,530 238,537 L243,539 C241,542 239,542 237,542 C238,550 237,556 234,560 C243,565 246,574 246,586 L246,612 L248,644 L234,644 L230,616 L225,644 Z'); }, { weich: .3 }],
      ['#f3e8cf', k => { T_(k, 'JOHANNISTHAL', 240, 752, 64, JO_, { w: 800, breite: 404 }); T_(k, 'FLUGWOCHE', 58, 72, 30, JO_, { w: 800, al: 'left' }); T_(k, '1911', 422, 72, 30, JO_, { w: 800, al: 'right' }); }, { weich: .3 }]] },
  2: { papier: '#ded0ac', steine: [
      ['#1f2b26', kasten(18, 18, 444, 764), { weich: .28 }],
      ['#c0953f', k => { k.lineWidth = 30; k.beginPath(); k.arc(206, 300, 104, 0, 7); k.stroke(); }, { weich: .26 }],
      ['#f0d58c', k => { k.lineWidth = 6; k.beginPath(); k.arc(206, 300, 111, 3.4, 5.2); k.stroke(); }, { weich: .3 }],
      ['#6f7675', k => { k.lineWidth = 30; k.beginPath(); k.arc(288, 372, 104, 0, 7); k.stroke(); }, { weich: .26 }],
      ['#12100e', k => { k.fillStyle = lgr(k, 200, 280, 400, 480, [0, 0], [1, .8]); k.beginPath(); k.arc(288, 372, 120, 0, 7); k.arc(288, 372, 90, 0, 7, true); k.fill(); }],
      ['#e9dcb8', k => { T_(k, 'Gold gab ich', 240, 118, 62, FR_, { w: 700, breite: 372 }); T_(k, 'für Eiſen', 240, 628, 78, FR_, { w: 700, breite: 330 }); T_(k, '1914', 240, 700, 40, FR_, { w: 700 }); }, { weich: .3 }],
      ['#c0953f', k => st_(k, 'M30,30 H450 V770 H30 Z', 3)]],
    riss: { kante: UNTEN, saat: 21, steine: [dunst(520, 640), boden(692), [KOHLE, k => { for (let i = 0; i < 11; i++) { const x = 22 + i * 44 + (i % 3) * 5, y = 660 + (i % 4) * 9, s = .8 + (i % 3) * .14; setz(k, x, y, (i % 5 - 2) * .05, s, k => { k.fillRect(-4, -58, 8, 62); k.fillRect(-19, -44, 38, 7); }); } schraffur(k, 0, 670, 480, 130, -.9, 1, 9, 1.8, .6, 77); }, { weich: .22, wob: 2 }]], spruch: ['Das Eisen kam zurück.', 118, 772, -.03, 31, 'rgba(236,228,210,.95)'] } },
  3: { papier: '#e4d5b4', steine: [
      ['#c9b283', k => { k.fillStyle = lgr(k, 0, 0, 0, 620, [0, .95], [.5, .55], [1, .15]); k.fillRect(18, 18, 444, 640); }],
      ['#f4ead2', k => { k.fillStyle = rgr(k, 250, 420, 20, 210, [0, 1], [.75, .85], [1, 0]); k.fillRect(18, 200, 444, 420); }],
      ['#6c5a34', k => setz(k, 250, 424, 0, 1, k => { for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const a = 1.35 - i * .235; setz(k, s * Math.cos(a) * 74, Math.sin(a) * 74, s > 0 ? a - 1.9 : Math.PI - a + 1.9, 1, k => { k.beginPath(); k.ellipse(0, 0, 15, 5.5, 0, 0, 7); k.fill(); }); } T_(k, '16', 0, 25, 74, LG_); }), { weich: .3, wob: 2 }],
      ['#3c382c', k => { k.fillStyle = lgr(k, 0, 520, 0, 660, [0, 0], [.4, .55], [1, 1]); k.fillRect(18, 520, 444, 144); }],
      ['#a3321f', dreidecker('rot'), { weich: .24 }], ['#2a221b', dreidecker('dunkel'), { weich: .24 }], ['#2a221b', dreidecker('prop')],
      ['#a3321f', kasten(18, 664, 444, 118), { weich: .28 }],
      ['#f1e4c4', k => { T_(k, 'Ritter der Luft', 240, 736, 66, FR_, { w: 700, breite: 396 }); T_(k, 'Zeichnet die Kriegsanleihe!', 240, 768, 23, FR_, { w: 700 }); }, { weich: .3 }],
      ['#2a221b', k => { st_(k, 'M18,18 H462 V782 H18 Z', 4); st_(k, 'M18,664 H462', 4); }]],
    riss: { kante: [[506, 402], [424, 424], [376, 408], [318, 432], [290, 486], [262, 520], [250, 580], [214, 622], [196, 676], [206, 730], [188, 832], [506, 832]], saat: 11, steine: [
      ['#8b847a', k => { streif(k, 0, 356, 480, 128, .8); streif(k, 160, 610, 320, 220, .5); }, { weich: .36 }],
      ['#37332d', k => { k.globalAlpha = .8; fl(k, 'M100,668 C200,640 300,650 480,628 L480,800 L100,800 Z'); }, { weich: .3, wob: 2.5 }],
      [KOHLE, k => { fl(k, 'M226,716 C250,690 300,678 344,680 C390,682 430,694 452,716 C440,730 260,732 226,716 Z');
        fl(k, 'M330,694 C326,650 322,620 330,578 C334,560 334,548 331,536 C322,500 322,468 332,440 C338,428 350,428 354,442 C362,474 360,506 352,536 C349,548 350,560 354,578 C362,620 358,654 352,694 Z'); k.beginPath(); k.arc(342, 556, 15, 0, 7); k.fill(); setz(k, 342, 520, -.05, 1, k => k.fillRect(-58, -6, 116, 13));
        kohle(k, [[438, 650], [434, 590], [440, 540], [436, 500]], 9, .95, 31, 6); kohle(k, [[436, 560], [456, 536]], 5, .9, 32, 4); kohle(k, [[438, 590], [420, 570]], 4, .9, 33, 4); schraffur(k, 200, 700, 280, 100, -.9, 1, 8, 1.8, .6, 77); }, { weich: .22, wob: 2 }],
      ['#d6cfc1', k => { setz(k, 342, 520, -.05, 1, k => { k.fillRect(-46, -2.4, 92, 1.6); k.fillRect(-46, 1.6, 92, 1.6); }); k.beginPath(); k.arc(342, 556, 5, 0, 7); k.fill(); }, { weich: .2, wob: 1 }]],
      spruch: ['Er wurde neunzehn.', 238, 770, -.04, 30, 'rgba(233,226,212,.95)'] } },
  4: { papier: '#e2d3ad', steine: [
      ['#8f2c1c', kasten(18, 18, 444, 190), { weich: .28 }],
      ['#1f1a16', k => { k.fillRect(18, 214, 444, 8); k.fillRect(18, 530, 444, 8); T_(k, 'Das iſt der Weg', 240, 308, 74, FR_, { w: 700, breite: 404 }); T_(k, 'zum Frieden –', 240, 388, 74, FR_, { w: 700, breite: 370 }); T_(k, 'die Feinde wollen es ſo!', 240, 462, 44, FR_, { w: 700, breite: 400 }); T_(k, 'darum zeichne Kriegsanleihe!', 240, 580, 30, FR_, { w: 700 }); }, { weich: .3 }],
      ['#efe2c0', k => { for (let i = 0; i < 7; i++) setz(k, 72 + i * 56, 118, 0, 1, k => fl(k, 'M-16,60 L-16,-30 C-16,-48 -8,-60 0,-66 C8,-60 16,-48 16,-30 L16,60 Z')); }, { weich: .3 }],
      ['#1f1a16', k => { for (let i = 0; i < 7; i++) k.fillRect(56 + i * 56, 152, 32, 6); }]],
    riss: { kante: UNTEN, saat: 33, steine: [dunst(530, 620), boden(732), [KOHLE, k => { for (let i = 0; i < 10; i++) mensch(k, 26 + i * 48, 722 + (i % 3) * 5, .88 + (i * 7 % 5) * .06, i % 3 === 1); k.globalAlpha = .9; k.fillRect(440, 560, 40, 160); schraffur(k, 0, 716, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }]], spruch: ['Und Rüben, Rüben, Rüben.', 86, 778, -.02, 31, 'rgba(236,228,210,.95)'] } },
  5: { papier: '#e6dabc', steine: [
      ['#b23a22', k => fl(k, 'M0,0 H480 V240 L330,330 L300,220 L190,420 L150,290 L0,470 Z'), { weich: .24 }],
      ['#1c1917', k => fl(k, 'M480,300 L350,372 L322,292 L214,500 L166,372 L0,560 V640 L190,470 L228,590 L330,400 L372,470 L480,392 Z'), { weich: .24 }],
      ['#efe5cb', k => { T_(k, 'SCHÜTZT', 240, 128, 124, LG_, { breite: 420 }); T_(k, 'EURE HEIMAT', 34, 196, 50, LG_, { al: 'left' }); }, { weich: .28 }],
      ['#1c1917', k => { T_(k, 'Tretet ein', 456, 640, 34, FR_, { w: 700, al: 'right' }); T_(k, 'in das Freikorps!', 456, 680, 34, FR_, { w: 700, al: 'right' }); }, { weich: .3 }]],
    riss: { kante: UNTEN, saat: 45, steine: [dunst(500, 600), boden(728), [KOHLE, k => { fl(k, 'M0,520 L70,540 L96,690 L0,740 Z M480,480 L402,520 L372,690 L480,740 Z'); const r = wuerfler(5); for (let i = 0; i < 46; i++) setz(k, 90 + r() * 290, 668 + r() * 46, r() * 3, .7 + r() * .8, k => k.fillRect(-9, -6, 18, 12)); kohle(k, [[120, 700], [210, 634], [330, 690]], 7, .9, 6, 5); mensch(k, 196, 676, .5); mensch(k, 292, 684, .5, 1); kohle(k, [[186, 646], [160, 640]], 3, .95, 7, 4); kohle(k, [[300, 654], [326, 648]], 3, .95, 8, 4); schraffur(k, 0, 716, 480, 90, -.7, 1, 8, 1.8, .55, 14); }, { weich: .22, wob: 2 }],
      ['#cfc8b8', k => { for (const [x, y] of [[18, 566], [46, 576], [18, 616], [46, 622], [420, 560], [450, 548], [420, 606], [450, 598]]) k.fillRect(x, y, 14, 22); }, { weich: .3, wob: 3 }]], spruch: ['Sie schossen in der eigenen Straße.', 58, 780, -.02, 28, 'rgba(236,228,210,.95)'] } },
  6: { papier: '#e8dfc6', steine: [
      ['#1f4a63', kasten(0, 0, 480, 640), { weich: .28 }],
      ['#4f8496', k => { for (let i = 0; i < 6; i++) { k.lineWidth = 20; k.globalAlpha = 1 - i * .12; k.beginPath(); k.arc(-30, 660, 150 + i * 78, -1.75, .1); k.stroke(); } }, { weich: .26 }],
      ['#0f2733', pfad(BOMBER, 296, 292, .8, 1.32), { weich: .28, deck: .8 }],
      ['#efe6cd', pfad(BOMBER, 276, 262, .8, 1.32), { weich: .26 }],
      ['#c9702f', k => setz(k, 276, 262, .8, 1.32, k => { k.fillRect(-150, -4, 90, 6); k.fillRect(60, -4, 90, 6); k.fillRect(-4, 30, 8, 60); }), { weich: .26 }],
      ['#efe6cd', k => { T_(k, 'LUFT HANSA', 240, 100, 90, LG_, { breite: 428 }); }, { weich: .28 }],
      ['#1f4a63', k => { T_(k, 'BERLIN · LONDON · PARIS', 240, 700, 30, JO_, { w: 800, breite: 420 }); T_(k, '1926', 240, 752, 42, JO_, { w: 800 }); }, { weich: .28 }]],
    riss: { kante: UNTEN, saat: 51, steine: [dunst(540, 640), boden(722), [KOHLE, k => { fl(k, 'M250,690 L250,628 C290,596 400,596 440,628 L440,690 Z'); for (let i = 0; i < 9; i++) { const x = 20 + i * 24; kohle(k, [[x, 700], [x + 3, 620], [x - 2, 548]], 4, .9, i + 1, 4); kohle(k, [[x, 610], [x + 12, 594]], 2, .8, i + 40, 3); } mensch(k, 226, 706, .56); schraffur(k, 0, 696, 480, 110, 1.4, 1, 9, 1.8, .6, 14); }, { weich: .22, wob: 2 }],
      ['#d6cfc1', k => { k.fillRect(272, 640, 146, 48); }, { weich: .3 }], [KOHLE, k => { setz(k, 345, 664, 0, .5, k => fl(k, 'M-120,-6 H120 V4 H-120 Z M-10,-14 H10 V26 H-10 Z')); }]], spruch: ['In Lipezk trägt niemand Uniform.', 62, 778, -.02, 30, 'rgba(236,228,210,.95)'] } },
  7: { papier: '#dfd2ae', steine: [
      ['#7f9aa0', k => { k.fillStyle = lgr(k, 0, 0, 0, 560, [0, 1], [1, .25]); k.fillRect(0, 0, 480, 600); }, { weich: .3 }],
      ['#f0e6ca', k => { for (const [x, y, r] of [[120, 250, 60], [180, 230, 76], [250, 256, 58], [390, 400, 50], [440, 390, 60]]) { k.beginPath(); k.ellipse(x, y, r, r * .55, 0, 0, 7); k.fill(); } }, { weich: .32 }],
      ['#3d2c1f', k => setz(k, 262, 200, -.16, 1, k => { fl(k, 'M-216,-8 C-120,-20 120,-20 216,-8 C222,-4 222,2 214,2 L-214,2 C-222,2 -222,-4 -216,-8 Z'); fl(k, 'M-20,4 C-10,-2 30,-2 44,6 L150,16 L156,-12 L164,-12 L164,22 L40,22 C20,30 -20,24 -20,4 Z'); }), { weich: .26 }],
      ['#5d6b3a', k => fl(k, 'M0,560 C120,470 260,470 480,570 L480,640 L0,640 Z'), { weich: .28 }],
      ['#231c16', k => { for (const [x, y] of [[70, 552], [110, 538], [150, 527], [196, 519]]) mensch(k, x, y, .62); st_(k, 'M58,522 L230,484 L330,492', 2.4); }, { weich: .26 }],
      ['#7a1f17', kasten(0, 636, 480, 164), { weich: .28 }],
      ['#efe3c4', k => { T_(k, 'DAS DEUTSCHE VOLK MUSS EIN', 240, 678, 30, LG_, { breite: 424 }); T_(k, 'VOLK VON FLIEGERN', 240, 738, 62, LG_, { breite: 424 }); T_(k, 'WERDEN', 240, 780, 40, LG_, { breite: 160 }); }, { weich: .28 }]],
    riss: { kante: [[-26, 420], [70, 440], [150, 430], [210, 480], [232, 560], [280, 610], [290, 700], [318, 832], [-26, 832]], von: [0, 800], saat: 61, steine: [dunst(430, 560), [KOHLE, k => { fl(k, 'M26,800 V500 H150 V800 Z'); schraffur(k, 0, 470, 152, 330, .1, 1, 8, 2, .55, 3); }, { weich: .24, wob: 2 }], ['#d6cfc1', k => fl(k, 'M44,800 V520 H132 V800 Z'), { weich: .3 }], [KOHLE, k => { mensch(k, 72, 772, 1.5, 1); mensch(k, 108, 776, 1.4, 1); }, { weich: .22, wob: 2 }]], spruch: ['Es gibt|noch eine|Liste.', 162, 664, -.05, 31, 'rgba(25,22,18,.95)'] } },
  8: { papier: '#dccfae', steine: [
      ['#8fa3a6', k => { k.fillStyle = lgr(k, 0, 0, 0, 560, [0, 1], [.55, .75], [1, .2]); k.fillRect(0, 0, 480, 800); }],
      ['#e9dfc4', k => { for (let i = 0; i < 9; i++) { const a = -2.55 + i * .24; k.beginPath(); k.moveTo(60, 640); k.lineTo(60 + Math.cos(a) * 1100, 640 + Math.sin(a) * 1100); k.lineTo(60 + Math.cos(a + .1) * 1100, 640 + Math.sin(a + .1) * 1100); k.closePath(); k.globalAlpha = .6; k.fill(); } }, { weich: .26 }],
      ['#33414a', k => { for (const [x, y, s] of [[404, 82, .62], [318, 56, .44], [452, 164, .42]]) setz(k, x, y, .42, s, k => fl(k, TIEFDECKER)); }, { weich: .24 }],
      ['#8d1f16', k => k.fill(TUCH()), { weich: .28 }],
      ['#efe3c4', aufTuch(k => { k.beginPath(); k.arc(0, 0, 46, 0, 7); k.fill(); }), { weich: .26 }],
      ['#1d1a17', aufTuch(k => { k.rotate(Math.PI / 4); const u = 11.4; for (const [x, y, w, h] of [[-.5, -2.5, 1, 5], [-2.5, -.5, 5, 1], [.4, -2.5, 2.1, 1], [1.5, .4, 1, 2.1], [-2.5, 1.5, 2.1, 1], [-2.5, -2.5, 1, 2.1]]) k.fillRect(x * u, y * u, w * u, h * u); }), { weich: .24, wob: 1.2 }],
      ['#2c1210', k => { k.save(); k.clip(TUCH()); for (const [x, a] of [[362, .4], [446, .5]]) { k.fillStyle = lgr(k, x - 20, 0, x + 20, 0, [0, 0], [.5, a], [1, 0]); k.fillRect(x - 20, 220, 40, 190); } k.restore(); k.fillRect(333, 226, 5, 250); }, { weich: .3 }],
      ['#d8b98c', kopf(k => fl(k, GESICHT)), { weich: .3 }],
      ['#8a5b3a', kopf(k => { k.save(); k.clip(new Path2D(GESICHT)); k.fillStyle = lgr(k, 60, 120, 122, 150, [0, 1], [.55, .7], [1, 0]); k.fillRect(-60, 40, 190, 260); k.fillStyle = lgr(k, 100, 226, 100, 186, [0, 1], [1, 0]); k.fillRect(40, 180, 100, 120); k.fillStyle = '#fff'; fl(k, 'M100,96 C108,92 116,94 121,98 L119,106 C112,102 106,102 100,104 Z M122,140 C128,146 136,148 144,149 L132,153 C126,152 122,146 122,140 Z M112,172 L135,173 L134,178 L116,178 Z'); k.restore(); }), { weich: .26 }],
      ['#2c2119', kopf(k => { fl(k, 'M102,100 C108,97 115,98 119,102 L112,106 C108,107 104,105 102,100 Z'); st_(k, 'M98,91 C106,86 116,87 122,92', 3.4); st_(k, 'M116,175 L134,175', 1.8); k.save(); k.clip(new Path2D(GESICHT)); k.fillStyle = lgr(k, 70, 236, 86, 206, [0, 1], [1, 0]); k.fillRect(30, 196, 110, 110); k.restore(); }), { weich: .24 }],
      ['#6b4a30', kopf(k => { fl(k, KRAGEN); fl(k, HELM); }), { weich: .28 }],
      ['#2c2119', kopf(k => { k.save(); k.clip(new Path2D(HELM)); k.fillStyle = lgr(k, -50, 120, 70, 30, [0, 1], [.5, .72], [1, .05]); k.fillRect(-60, -20, 200, 240); k.restore(); k.fillStyle = '#fff'; st_(k, HELM, 2.4); st_(k, 'M30,0 C24,60 26,130 44,204', 2.2); st_(k, 'M66,202 C84,220 100,230 118,226', 5); k.beginPath(); k.arc(28, 140, 21, 0, 7); k.fill();
        k.save(); k.clip(new Path2D(KRAGEN)); k.fillStyle = lgr(k, -120, 300, 120, 260, [0, 1], [.6, .75], [1, .2]); k.fillRect(-160, 180, 330, 260); k.restore(); k.fillStyle = '#fff'; st_(k, 'M-34,196 C-10,214 40,236 72,226', 4); st_(k, 'M20,238 C26,290 22,340 10,400', 4); fl(k, 'M84,20 C96,10 122,22 130,44 C134,56 126,66 116,62 C100,58 82,40 84,20 Z'); st_(k, 'M86,26 C50,20 -10,30 -42,84', 8); }), { weich: .24 }],
      ['#c79a62', kopf(k => { st_(k, 'M36,6 C70,4 98,22 110,52', 5); k.beginPath(); k.arc(28, 140, 13, 0, 7); k.fill(); st_(k, 'M44,232 C70,238 96,244 114,278', 5); }), { weich: .2 }],
      ['#dfe6e2', kopf(k => fl(k, 'M96,26 C106,24 120,34 123,46 C124,54 116,54 110,50 C102,44 94,34 96,26 Z')), { weich: .24 }],
      ['#7a1f17', kasten(0, 690, 480, 110), { weich: .3 }],
      ['#efe3c4', k => T_(k, 'UNSER IST DER HIMMEL', 240, 768, 86, LG_, { breite: 430 }), { weich: .3 }]],
    riss: { kante: [[-26, 560], [54, 534], [116, 520], [180, 482], [250, 470], [318, 440], [392, 436], [506, 396], [506, 650], [430, 664], [380, 700], [340, 724], [330, 790], [240, 800], [150, 792], [128, 730], [70, 712], [-26, 700]], von: [480, 500], saat: 23, steine: [
      ['#7b746b', k => { streif(k, 0, 280, 480, 220, .75); fleck(k, 330, 400, 200, 120, .6); fleck(k, 90, 430, 160, 110, .6); }, { weich: .35 }],
      ['#2b2824', k => { k.globalAlpha = .85; fl(k, 'M0,440 L44,452 L58,470 L96,462 L112,486 L112,640 L0,690 Z M480,410 L436,430 L420,456 L388,452 L372,480 L352,482 L352,632 L480,690 Z'); }, { weich: .26, wob: 2.4 }],
      ['#d6cfc1', k => { k.globalAlpha = .75; for (const [x, y, w, h] of [[16, 500, 20, 34], [56, 508, 18, 32], [88, 514, 14, 28], [18, 570, 20, 40], [58, 574, 18, 36], [376, 514, 14, 28], [404, 504, 18, 32], [440, 494, 22, 36], [404, 570, 18, 36], [440, 566, 24, 40]]) k.fillRect(x, y, w, h); }, { weich: .3, wob: 3 }],
      ['#191714', k => { schraffur(k, 0, 440, 112, 250, .12, 1, 6, 2, .75, 5); schraffur(k, 352, 420, 128, 270, -.12, 1, 6, 2, .75, 6); kohle(k, [[112, 480], [112, 640], [0, 694]], 4, .9, 7, 5); kohle(k, [[352, 478], [352, 632], [480, 694]], 4, .9, 8, 5);
        for (let i = 0; i < 16; i++) { const r = wuerfler(100 + i), x = 110 + r() * 260, y = 628 + r() * 50; kohle(k, [[x, y], [x + 20 + r() * 50, y - 14 + r() * 26]], 3, .7, 200 + i, 3); } k.globalAlpha = .97;
        fl(k, 'M226,770 L222,690 C216,672 218,646 230,634 C224,628 222,614 228,606 C236,596 252,598 256,608 C260,618 257,628 251,634 C264,642 268,660 268,676 L276,770 Z M184,772 L184,722 C182,710 186,700 194,697 C190,692 190,682 196,678 C204,674 212,680 211,688 C210,694 208,697 205,699 C212,704 214,714 213,724 L216,772 Z M288,772 L286,732 C284,720 288,712 295,709 C291,704 292,696 297,693 C304,690 310,696 309,702 C308,707 306,709 304,711 C310,716 312,724 311,734 L314,772 Z');
        k.globalAlpha = 1; kohle(k, [[224, 668], [212, 690], [208, 706]], 6, .95, 12, 5); kohle(k, [[268, 672], [282, 698], [292, 716]], 6, .95, 13, 5); for (const [x, y] of [[206, 520], [242, 506], [278, 520]]) { kohle(k, [[x - 13, y + 2], [x, y], [x + 13, y + 2]], 3, .95, x, 4); kohle(k, [[x, y - 6], [x, y + 9]], 2.4, .95, x + 1, 3); } }, { weich: .22, wob: 2 }]],
      spruch: ['Es war Montag. Markttag.', 119, 584, -.04, 24] } },
  9: { papier: '#e0c14a', steine: [
      ['#d9b431', kasten(0, 0, 480, 800), { weich: .3 }],
      ['#15130f', k => { k.beginPath(); k.arc(240, 300, 118, 0, 7); k.fill(); fl(k, 'M196,380 L284,380 L322,586 L158,586 Z'); }, { weich: .26 }],
      ['#e9dfc2', k => { fl(k, 'M142,300 C190,246 290,246 338,300 C290,350 190,350 142,300 Z'); }, { weich: .26 }],
      ['#51616a', k => { k.beginPath(); k.arc(246, 298, 34, 0, 7); k.fill(); }, { weich: .24 }], ['#15130f', k => { k.beginPath(); k.arc(246, 298, 16, 0, 7); k.fill(); st_(k, 'M142,300 C190,240 290,240 338,300', 6); }],
      ['#a3281a', k => T_(k, 'FEIND', 240, 142, 150, LG_, { breite: 410 }), { weich: .28 }], ['#15130f', k => T_(k, 'HÖRT MIT!', 240, 724, 118, LG_, { breite: 410 }), { weich: .28 }]],
    riss: { kante: UNTEN, saat: 71, steine: [dunst(500, 640), boden(732), [KOHLE, k => { for (let i = 0; i < 8; i++) kohle(k, [[60 + i * 34, 720 - i * 22], [94 + i * 34, 720 - i * 22], [94 + i * 34, 698 - i * 22]], 5, .95, i + 3, 5); kohle(k, [[50, 640], [330, 470]], 6, .9, 20, 5); for (let i = 0; i < 8; i++) kohle(k, [[66 + i * 34, 716 - i * 22], [66 + i * 34, 632 - i * 21]], 2.4, .85, i + 30, 3); k.fillRect(356, 520, 82, 200); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }], ['#d6cfc1', k => fl(k, 'M424,524 L436,520 L436,716 L424,712 Z'), { weich: .3 }]], spruch: ['Die Nachbarin auch.', 118, 780, -.02, 32, 'rgba(236,228,210,.95)'] } },
  10: { papier: '#ddd0b0', steine: [
      ['#b9a680', k => { k.fillStyle = lgr(k, 0, 0, 0, 600, [0, .2], [1, .9]); k.fillRect(0, 0, 480, 620); }],
      ['#23262a', k => { fl(k, 'M480,120 L330,150 C300,156 286,176 286,206 L280,470 L480,470 Z'); k.beginPath(); k.arc(330, 300, 92, 0, 7); k.fill(); k.fillRect(236, 470, 244, 36); }, { weich: .26 }],
      ['#8f2c1c', k => { for (const [x, y, r] of [[330, 508, 78], [150, 548, 38]]) { k.lineWidth = r * .24; k.beginPath(); k.arc(x, y, r, 0, 7); k.stroke(); k.lineWidth = r * .1; for (let i = 0; i < 6; i++) { k.beginPath(); k.moveTo(x, y); k.lineTo(x + Math.cos(i * 1.047) * r, y + Math.sin(i * 1.047) * r); k.stroke(); } k.beginPath(); k.arc(x, y, r * .26, 0, 7); k.fill(); } }, { weich: .24 }],
      ['#d8cba6', k => { k.beginPath(); k.arc(330, 300, 62, 0, 7); k.lineWidth = 6; k.stroke(); st_(k, 'M160,548 L330,540', 10); k.fillRect(250, 192, 30, 22); }, { weich: .26 }],
      ['#f0e7cf', k => { for (const [x, y, r] of [[350, 90, 50], [290, 70, 60], [210, 76, 66], [120, 60, 60], [40, 80, 60]]) { k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); } }, { weich: .34 }],
      ['#23262a', kasten(0, 588, 480, 212), { weich: .28 }],
      ['#efe3c4', k => { T_(k, 'RÄDER MÜSSEN ROLLEN', 240, 668, 60, LG_, { breite: 424 }); T_(k, 'FÜR DEN SIEG!', 240, 752, 80, LG_, { breite: 424 }); }, { weich: .28 }]],
    riss: { kante: [[-26, 468], [70, 450], [150, 470], [220, 440], [300, 452], [370, 420], [506, 430], [506, 832], [-26, 832]], saat: 81, steine: [dunst(440, 560, .6), boden(712), [KOHLE, k => { k.fillRect(40, 520, 400, 150); k.fillRect(20, 670, 440, 14); for (const x of [90, 150, 330, 390]) { k.beginPath(); k.arc(x, 694, 20, 0, 7); k.fill(); } schraffur(k, 0, 706, 480, 100, 1.6, 1, 9, 1.8, .6, 14); }, { weich: .24, wob: 2 }],
      ['#8b847a', k => { for (let i = 0; i < 24; i++) k.fillRect(46 + i * 17, 526, 1.6, 138); }, { weich: .3 }], ['#d6cfc1', k => { k.fillRect(66, 536, 46, 26); k.fillRect(368, 536, 46, 26); st_(k, 'M190,522 V668 M290,522 V668', 2); }, { weich: .28 }], [KOHLE, k => { for (const x of [66, 368]) for (let i = 0; i < 5; i++) kohle(k, [[x + 4 + i * 10, 534], [x + 4 + i * 10, 564]], 2, .95, i + x, 3); }]], spruch: ['Niemand fragt, was in den|Güterwagen ist.', 84, 748, -.02, 31, 'rgba(236,228,210,.97)'] } },
  11: { papier: '#1a1d22', steine: [
      ['#10141a', kasten(0, 0, 480, 800), { weich: .3 }],
      ['#33404d', k => { for (const [x, w] of [[60, -.3], [240, .16], [420, -.12]]) setz(k, x, 620, w, 1, k => fl(k, 'M-6,0 L6,0 L56,-700 L-56,-700 Z')); }, { weich: .34, deck: .7 }],
      ['#07090c', pfad(BOMBER, 240, 220, 0, 1.35), { weich: .26 }],
      ['#07090c', k => fl(k, 'M0,640 V470 H70 V430 H150 V480 H200 V400 L260,360 L320,400 V500 H380 V440 H440 V480 H480 V640 Z'), { weich: .24 }],
      ['#e2b93e', k => { k.fillRect(238, 430, 40, 52); k.globalAlpha = .55; fl(k, 'M238,430 L278,430 L330,330 L186,330 Z'); }, { weich: .3 }], ['#07090c', k => { k.fillRect(256, 430, 4, 52); k.fillRect(238, 454, 40, 4); }],
      ['#e8dfc6', k => { T_(k, 'DER FEIND SIEHT', 240, 632, 56, LG_, { breite: 420 }); T_(k, 'DEIN LICHT!', 240, 706, 78, LG_, { breite: 420 }); }, { weich: .28 }], ['#e2b93e', k => T_(k, 'VERDUNKELN!', 240, 772, 58, LG_, { breite: 330 }), { weich: .28 }]],
    riss: { kante: UNTEN, saat: 91, steine: [dunst(480, 600), boden(730), [KOHLE, k => { k.fillRect(0, 540, 480, 22); for (const x of [70, 240, 410]) k.fillRect(x - 9, 556, 18, 160); for (let i = 0; i < 8; i++) mensch(k, 28 + i * 60 + (i % 2) * 8, 716, .62 + (i * 3 % 4) * .06, i === 2); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); kohle(k, [[150, 540], [166, 500], [152, 470]], 4, .9, 4, 4); }, { weich: .22, wob: 2 }]], spruch: ['Im Keller zählen sie die Sekunden.', 60, 780, -.02, 29, 'rgba(236,228,210,.95)'] } },
  12: { papier: '#6b3b2c', steine: [
      ['#8a4a36', k => { for (let y = 0; y < 34; y++) for (let x = -1; x < 9; x++) k.fillRect(x * 58 + (y % 2) * 29 + 2, y * 24 + 2, 54, 20); }, { weich: .26 }],
      ['#54291f', k => { const r = wuerfler(9); for (let i = 0; i < 70; i++) { const y = r() * 34 | 0, x = (r() * 10 | 0) - 1; k.fillRect(x * 58 + (y % 2) * 29 + 2, y * 24 + 2, 54, 20); } }, { weich: .3, deck: .6 }],
      ['#1c1512', k => { const r = wuerfler(4); for (let i = 0; i < 26; i++) { k.beginPath(); k.ellipse(r() * 480, r() * 520, 5 + r() * 15, 4 + r() * 11, r() * 3, 0, 7); k.fill(); } }, { weich: .3 }],
      ['#ece6d8', k => { k.save(); k.rotate(-.05); T_(k, 'BERLIN', 214, 236, 150, JO_, { w: 800, breite: 390 }); T_(k, 'BLEIBT', 214, 356, 112, JO_, { w: 800, breite: 360 }); T_(k, 'DEUTSCH', 214, 470, 108, JO_, { w: 800, breite: 390 }); for (const [x, y, l] of [[60, 240, 46], [190, 242, 30], [330, 358, 60], [120, 474, 52], [380, 474, 34]]) k.fillRect(x, y, 4, l); k.restore(); }, { weich: .34, wob: 5 }]],
    riss: { kante: UNTEN, saat: 101, steine: [dunst(490, 620), boden(722), [KOHLE, k => { k.fillRect(236, 500, 9, 216); kohle(k, [[240, 512], [286, 500], [312, 512]], 6, .95, 3, 5); k.beginPath(); k.ellipse(314, 524, 13, 17, 0, 0, 7); k.fill(); k.fillRect(150, 640, 76, 46); fl(k, 'M0,560 L60,600 L64,640 L110,660 L110,716 L0,716 Z M480,540 L420,590 L424,650 L380,664 L372,716 L480,716 Z'); fl(k, 'M286,712 C286,698 306,694 322,698 C334,702 334,712 326,714 Z'); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }], ['#d6cfc1', k => k.fillRect(156, 646, 64, 34), { weich: .24 }], [KOHLE, k => { for (const y of [653, 662, 671]) kohle(k, [[162, y], [212, y]], 2, .9, y, 3); }]], spruch: ['An den Laternen hängen die,|die nach Hause wollten.', 70, 752, -.02, 30, 'rgba(236,228,210,.97)'] } },
  13: { papier: '#dcd6c8', steine: [
      ['#17171a', kasten(0, 0, 480, 800), { weich: .26 }],
      ['#6d6c69', k => { for (const [x, y, w, h] of [[34, 226, 128, 96], [176, 226, 128, 96], [318, 226, 128, 96], [34, 338, 128, 96], [176, 338, 128, 96], [318, 338, 128, 96]]) k.fillRect(x, y, w, h); }, { weich: .4, deck: .8 }],
      ['#c8402a', k => { T_(k, 'DIESE SCHANDTATEN:', 240, 106, 62, LG_, { breite: 420 }); T_(k, 'EURE SCHULD!', 240, 196, 92, LG_, { breite: 420 }); }, { weich: .28 }],
      ['#dcd6c8', k => { for (let i = 0; i < 9; i++) k.fillRect(34, 460 + i * 15, i % 3 === 2 ? 300 : 412, 3); }, { weich: .3 }]],
    riss: { kante: [[-26, 470], [80, 452], [160, 466], [240, 430], [330, 446], [400, 420], [506, 432], [506, 832], [-26, 832]], saat: 111, papier: '#e8dfc8', steine: [['#221d18', k => { T_(k, 'FRAGEBOGEN', 36, 530, 58, LG_, { al: 'left' }); T_(k, 'Military Government of Germany', 36, 556, 17, JO_, { al: 'left' }); for (let i = 0; i < 5; i++) { k.fillRect(36, 594 + i * 26, 408, 1.4); T_(k, `${i + 1}.`, 36, 588 + i * 26, 15, JO_, { al: 'left' }); } }, { weich: .24, wob: 1 }]], spruch: ['131 Fragen, und keine heißt: Warum?', 40, 760, -.03, 28, 'rgba(39,64,90,.96)'] } },
};
/* ===== TUSCHE: Pinsel, Lavierung, Schwarzflächen =====
   Die Bilder zu den Szenen sind Tuschezeichnungen: Pinselstriche mit wechselnder Breite, volle Schwarzflächen, verdünnte Tusche für den Schatten.
   Jedes Bild wird einmal gezeichnet und dann nur noch kopiert. Alles hier läuft erst im Browser, beim Aufruf.
   Punkte sind [x, y] oder [x, y, Druck]; ein doppelter Punkt macht eine Ecke. */
const SW = '#16130f', PAP = '#f1e9d7', GR = a => `rgba(38,34,33,${a})`;
let RR = Math.random, MS = 1; // Zufall des laufenden Bildes; Maßstab: Strichbreiten gelten in Bildpunkten, gleich wie groß die Figur ist
const PROFIL = { spitz: t => .12 + .88 * Math.sin(Math.PI * t) ** .6, an: t => (1 - t) ** .75 + .06, ab: t => t ** .75 + .06, gleich: t => Math.min(1, .5 + 7 * t, .5 + 7 * (1 - t)) };
/* Weiche Kurve durch die Punkte (Catmull-Rom) */
function glatt(p, zu) {
  const n = p.length, o = []; if (n < 2) return p; const P = i => zu ? p[(i + n) % n] : p[i < 0 ? 0 : i >= n ? n - 1 : i];
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2), l = Math.hypot(c[0] - b[0], c[1] - b[1]) * MS, m = Math.max(1, Math.min(16, Math.ceil(l / 5)));
    for (let j = 0; j < m; j++) {
      const t = j / m, u = t * t, v = u * t, f = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v);
      o.push([f(0), f(1), (b[2] ?? 1) * (1 - t) + (c[2] ?? 1) * t]);
    }
  }
  if (!zu) o.push([P(n - 1)[0], P(n - 1)[1], P(n - 1)[2] ?? 1]); return o;
}
const zug = (k, q) => { k.beginPath(); for (let i = 0; i < q.length; i++) i ? k.lineTo(q[i][0], q[i][1]) : k.moveTo(q[i][0], q[i][1]); };
/* Ein Pinselstrich: w Breite in Bildpunkten, f Profil */
function strich(k, p, w = 1.8, f = 'spitz', c = SW) {
  const q = glatt(p), n = q.length - 1, h0 = w / MS / 2, pr = PROFIL[f], L = [], R = []; let z = 0;
  for (let i = 0; i <= n; i++) {
    const a = q[i ? i - 1 : 0], b = q[i < n ? i + 1 : n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; z = z * .8 + (RR() - .5) * .34;
    const h = h0 * pr(i / n) * q[i][2] * (1 + z), x = -dy / l * h, y = dx / l * h; L.push([q[i][0] + x, q[i][1] + y]); R.push([q[i][0] - x, q[i][1] - y]);
  }
  zug(k, L.concat(R.reverse())); k.closePath(); k.fillStyle = c; k.fill();
}
/* Umriss: die Schattenseite (links unten) kräftig, die Lichtseite dünn, hier und da setzt der Pinsel ab */
function umriss(k, p, w = 2, zu = 1, c = SW) {
  const q = glatt(p, zu), n = q.length, h0 = w / MS / 2, L = [], R = []; let z = 0; if (zu) q.push(q[0], q[1]);
  for (let i = 0; i < q.length; i++) {
    const a = q[zu ? (i - 1 + n) % n : i ? i - 1 : 0], b = q[zu ? (i + 1) % n : i < n - 1 ? i + 1 : n - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    z = z * .85 + (RR() - .5) * .3; const s = Math.abs(nx * -.55 + ny * .83), h = h0 * (.45 + .8 * s) * (q[i][2] ?? 1) * (1 + z) * (zu ? 1 : Math.min(1, .3 + i / 3, .3 + (n - 1 - i) / 3)); L.push([q[i][0] + nx * h, q[i][1] + ny * h]); R.push([q[i][0] - nx * h, q[i][1] - ny * h]);
  }
  zug(k, L.concat(R.reverse())); k.closePath(); k.fillStyle = c; k.fill();
}
const flaeche = (k, p, c = SW) => { zug(k, glatt(p, 1)); k.closePath(); k.fillStyle = c; k.fill(); };
/* Verdünnte Tusche: gleichmäßig, am Rand ein wenig dunkler, wo die Farbe steht */
function lasur(k, p, a = .2) {
  const q = glatt(p, 1); zug(k, q); k.closePath(); k.fillStyle = GR(a); k.fill(); k.save(); zug(k, q); k.closePath(); k.clip(); k.lineWidth = 3.4 / MS; k.strokeStyle = GR(a * .38); k.stroke(); k.restore();
}
/* Innerhalb einer Fläche zeichnen */
function innen(k, p, f) { k.save(); zug(k, glatt(p, 1)); k.closePath(); k.clip(); f(); k.restore(); }
/* Fester Körper: Papier oder Ton, dann Schatten und Umriss */
function koerper(k, p, ton = 0, w = 2) { flaeche(k, p, PAP); if (ton >= 1) flaeche(k, p); else if (ton) lasur(k, p, ton); if (w) umriss(k, p, w); }
/* Eckiges: gerade Kanten, von Hand gezogen */
const zitter = (a, b, n = 3, d = .7) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n + (RR() - .5) * d / MS * (i && i < n ? 1.6 : .8), a[1] + (b[1] - a[1]) * i / n + (RR() - .5) * d / MS * (i && i < n ? 1.6 : .8)]);
const linie = (k, x0, y0, x1, y1, w = 1.5, f = 'gleich', c = SW) => strich(k, zitter([x0, y0], [x1, y1]), w, f, c);
function eck(k, p, ton = 0, w = 1.7) {
  zug(k, p); k.closePath(); k.fillStyle = PAP; if (ton !== null) k.fill(); if (ton) { k.fillStyle = ton >= 1 ? SW : GR(ton); k.fill(); }
  if (w) p.forEach((a, i) => { const b = p[(i + 1) % p.length]; linie(k, a[0], a[1], b[0], b[1], w * (.7 + RR() * .5)); });
}
const quader = (k, x, y, w, h, ton = 0, s = 1.7) => eck(k, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], ton, s);
const toene = (k, x, y, w, h, a) => { k.fillStyle = GR(a); k.fillRect(x, y, w, h); };
/* Kreis oder Ellipse von Hand */
const rund = (x, y, r, s = r, n = 10) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return [x + Math.cos(a) * r, y + Math.sin(a) * s]; });
/* Schraffur: Striche in Richtung (dx, dy), Länge l, über die Strecke (x0,y0)–(x1,y1) verteilt */
function strichlage(k, x0, y0, x1, y1, dx, dy, n, w = 1.1, f = 'an') { for (let i = 0; i < n; i++) { const t = (i + RR() * .6) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = .7 + RR() * .5; strich(k, [[x, y], [x + dx * l * .5 + (RR() - .5) * 1.5 / MS, y + dy * l * .5], [x + dx * l, y + dy * l]], w * (.7 + RR() * .6), f); } }
/* Trockener Pinsel: viele dünne Fasern nebeneinander */
function trocken(k, p, b, w = 1.6, c = SW, n = Math.round(b * MS / 1.7)) {
  const q = glatt(p), m = q.length - 1;
  for (let j = 0; j < n; j++) { const o = (j / (n - 1 || 1) - .5) * b, s = RR() * .25 * m | 0, e = m - (RR() * .45 * m | 0); if (e - s < 2) continue; const l = [];
    for (let i = s; i <= e; i += Math.max(1, (e - s) / 6 | 0)) { const a = q[Math.max(0, i - 1)], B_ = q[Math.min(m, i + 1)], dx = B_[0] - a[0], dy = B_[1] - a[1], L = Math.hypot(dx, dy) || 1; l.push([q[i][0] - dy / L * o, q[i][1] + dx / L * o]); }
    if (l.length > 1) strich(k, l, w * (.4 + RR()), 'an', c); }
}
/* Spritzer */
function spritzer(k, x, y, r, n, m = 2.2, c = SW) { k.fillStyle = c; for (let i = 0; i < n; i++) { const a = RR() * 6.283, d = r * RR() ** .6, s = m * RR() ** 2.2 + .35; k.beginPath(); k.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, s / MS, s / MS * (.6 + RR() * .4), a, 0, 7); k.fill(); } }
/* Bild von Hand spiegeln, verschieben, verkleinern: f zeichnet mit (0,0) als Bezug */
function an(k, x, y, s, f, spiegel, dreh = 0) { const m = MS; k.save(); k.translate(x, y); if (dreh) k.rotate(dreh); k.scale(spiegel ? -s : s, s); MS = m * s; f(); MS = m; k.restore(); }
/* Zum Schluss kommt die Zeichnung aufs Papier: Die Kanten laufen eine Spur aus, die Lasur steht in Wolken, im Schwarz bleibt Korn stehen */
function aufPapier(c, wob = 1.7) {
  const w = c.width, h = c.height, x = stift(c, 1), I = x.getImageData(0, 0, w, h), D = I.data, S = new Uint8ClampedArray(D), { korn, wolke, fein, dx, dy } = kacheln(), sx = RR() * KN | 0, sy = RR() * KN | 0;
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) {
    const q = (y + sy & KN - 1) * KN + (X + sx & KN - 1); let a = X + Math.round((dx[q] - .5) * wob * 2), b = y + Math.round((dy[q] - .5) * wob * 2); a = a < 0 ? 0 : a >= w ? w - 1 : a; b = b < 0 ? 0 : b >= h ? h - 1 : b;
    const i = (y * w + X) * 4, j = (b * w + a) * 4, d = (241 - S[j]) / 219; let v = d; // 0 Papier … 1 Schwarz
    if (d > .04 && d < .82) v = d * (1 + (wolke[(y * 3 + sx & KN - 1) * KN + (X * 3 + sy & KN - 1)] - .5) * .75 + (korn[q] - .5) * .3); else if (d >= .82) { if (korn[q] > .86) v = d - (korn[q] - .86) * 2.6 * wolke[(y * 2 + sy & KN - 1) * KN + (X * 2 + sx & KN - 1)]; }
    v += (fein[q] - .5) * .035; v = v < 0 ? 0 : v > 1 ? 1 : v; D[i] = 243 - v * 221; D[i + 1] = 235 - v * 216; D[i + 2] = 217 - v * 202;
  }
  x.putImageData(I, 0, 0); return c;
}
/* ===== TUSCHE: Flugzeuge =====
   Kleine räumliche Modelle für die Bilder: x nach vorn, y nach links, z nach oben, Maß Meter. Gezeichnet werden sie aus jedem Winkel mit dem Pinsel.
     r Rumpf [x, z, halbe Breite, halbe Höhe] von hinten nach vorn · f Flügel { z, p: rechte Hälfte als [x, y], v: V-Form, stiel: [x, y]-Orte der Streben bis zur nächsten Fläche }
     h Höhenleitwerk · s Seitenleitwerk [x, z] · m Motoren [x, y, z, r, Länge] · fw Fahrwerk [x, y, z] · schw Schwimmer · prop Radius · ton [oben, unten] · k Kabine · draht Spannmast · v Höhenruder vorn · stab Stangen [von x y z, bis x y z] */
const FLUG = {
  taube: { r: [[-5, .1, .1, .15], [-2, .05, .3, .32], [1, 0, .45, .5], [2.6, 0, .42, .48], [3.2, 0, .25, .3]], f: [{ z: .35, p: [[2.1, 0], [2.3, 3], [1.7, 5.6], [.2, 7], [-2.6, 7.1], [-1.2, 5.4], [-.4, 3], [-.3, 0]], v: .04 }], h: [[-3.4, 0], [-3.9, .5], [-5.9, 1.7], [-6.9, 1.5], [-6.3, 0]], s: [[-4.6, .1], [-5.4, .75], [-6.2, .7], [-6, .1]], fw: [[1.6, .8, -1.55]], prop: 1.3, ton: [0, .2], draht: 1.7, sitz: [[.4, .45], [-.7, .45]] },
  eindecker: { r: [[-4.4, .1, .05, .35], [-2, .05, .32, .42], [.6, 0, .42, .52], [1.9, 0, .45, .55], [2.3, 0, .4, .5]], f: [{ z: .3, p: [[1.7, 0], [1.6, 4.5], [1.2, 4.75], [-.1, 4.6], [0, 0]] }], h: [[-3.5, 0], [-3.7, 1.4], [-4.7, 1.3], [-4.6, 0]], s: [[-4.2, .1], [-4.3, .8], [-5, .95], [-5.2, .1], [-4.7, -.3]], fw: [[1.3, .8, -1.5]], prop: 1.25, ton: [.12, .22], draht: 1.2, sitz: [[-.2, .5]], marke: 'eisern' },
  doppel: { r: [[-5, .15, .06, .3], [-2, .1, .38, .48], [1, 0, .48, .6], [2.6, 0, .45, .55], [3.1, 0, .3, .4]], f: [{ z: -.4, p: [[1.4, 0], [1.4, 5], [1, 5.4], [-.3, 5.3], [-.1, 0]] }, { z: 1.35, p: [[1.7, 0], [1.7, 5.7], [1.3, 6.1], [0, 6], [.2, 0]] }], stiele: [[1.2, 1.7], [0, 1.7], [1.2, 4.3], [0, 4.3], [1, .4]], h: [[-3.9, 0], [-4.1, 1.5], [-5.2, 1.6], [-5.1, 0]], s: [[-4.3, .2], [-4.9, 1.1], [-5.7, 1], [-5.6, 0]], fw: [[1.5, .9, -1.7]], prop: 1.4, ton: [.1, .24], sitz: [[.2, .6], [-1, .6]], marke: 'eisern' },
  dreidecker: { r: [[-3.6, .1, .05, .25], [-1.4, .05, .33, .42], [.6, 0, .42, .52], [1.7, 0, .46, .56], [2, 0, .42, .5]], f: [{ z: -.35, p: [[1.1, 0], [1.1, 2.7], [.1, 2.8], [.1, 0]] }, { z: .5, p: [[1.2, 0], [1.2, 3], [.2, 3.1], [.2, 0]] }, { z: 1.4, p: [[1.4, 0], [1.4, 3.5], [.3, 3.6], [.3, 0]] }], stiele: [[.7, 2.5]], h: [[-2.9, 0], [-3.1, 1.3], [-4, 1.4], [-3.9, 0]], s: rund(-4, .5, .5, .5, 7), fw: [[.9, .75, -1.35]], prop: 1.3, ton: [.7, .5], sitz: [[-.4, .5]], marke: 'eisern' },
  farman: { r: [[-1.5, -.1, .16, .2], [-.2, -.1, .36, .34], [1.1, -.15, .16, .16]], f: [{ z: -.5, p: [[.9, 0], [.9, 4.6], [.6, 5], [-.8, 5], [-.8, 0]] }, { z: 1.5, p: [[.9, 0], [.9, 4.8], [.6, 5.2], [-.8, 5.2], [-.8, 0]] }], stiele: [[.8, 1.2], [-.7, 1.2], [.8, 2.9], [-.7, 2.9], [.8, 4.6], [-.7, 4.6]], h: [[-5, 0], [-5, 1.5], [-6.2, 1.5], [-6.2, 0]], v: [[4.3, 0], [4.3, 1.9], [3.5, 1.9], [3.5, 0]], stab: [[-.7, 1.2, 1.5, -5.4, .8, .4], [-.7, 1.2, -.5, -5.4, .8, 0], [.8, 1.2, 1.5, 3.8, .7, .5], [.8, 1.2, -.5, 3.8, .7, .4]], s: [[-5.2, 0], [-5.2, 1.2], [-6.3, 1.2], [-6.3, 0]], fw: [[.2, 1.4, -1.9]], m: [[-1, 0, 0, .3, .5]], mprop: -.9, prop: 1.3, ton: [.08, .2], sitz: [[.3, .3], [-.5, .4]], marke: '' },
  gotha: { r: [[-6.5, .2, .12, .4], [-2, .1, .5, .6], [3, 0, .6, .7], [4.3, 0, .5, .55], [4.7, 0, .3, .35]], f: [{ z: -.6, p: [[1.4, 0], [.9, 9.4], [.4, 10], [-.9, 9.8], [-.9, 0]] }, { z: 1.4, p: [[1.4, 0], [.9, 10.6], [.4, 11.2], [-.9, 11], [-.9, 0]] }], stiele: [[1.1, 2.2], [-.6, 2.2], [1, 5.4], [-.6, 5.4], [.8, 8.4], [-.6, 8.4]], h: [[-5.6, 0], [-5.8, 2], [-7, 2], [-6.9, 0]], s: [[-5.8, .3], [-6.4, 1.6], [-7.4, 1.5], [-7.2, .2]], m: [[.8, 2.3, .4, .5, 2.6], [.8, -2.3, .4, .5, 2.6]], mprop: -1.7, prop: 1.4, fw: [[.6, 2.3, -1.9]], ton: [.4, .5], sitz: [[3.7, .5], [1.6, .6], [-1.6, .6]], marke: 'eisern' },
  see: { gleich: 'doppel', schw: 1 }, gleiter: { r: [[-3.4, 0, .04, .04], [-1, 0, .05, .05], [1, 0, .05, .05]], f: [{ z: 0, p: [[.7, 0], [.7, 3.4], [-.7, 3.4], [-.7, 0]] }, { z: 1.2, p: [[.7, 0], [.7, 3.4], [-.7, 3.4], [-.7, 0]] }], stiele: [[.6, .4], [-.6, .4], [.6, 1.9], [-.6, 1.9], [.6, 3.2], [-.6, 3.2]], h: [[-3, 0], [-3, 1], [-4, 1], [-4, 0]], s: [[-3.2, 0], [-3.2, .9], [-4, .9], [-4, 0]], ton: [0, .15] },
  segler: { r: [[-4.4, .3, .05, .1], [-1, .1, .2, .3], [.8, 0, .33, .5], [1.9, -.1, .25, .35], [2.4, -.15, .08, .12]], f: [{ z: .5, p: [[.7, 0], [.6, 4], [.2, 8.6], [-.2, 8.6], [-.5, 4], [-.5, 0]], v: .05 }], h: [[-3.7, 0], [-3.9, 1.4], [-4.5, 1.4], [-4.5, 0]], s: [[-3.9, .3], [-4.2, 1.4], [-4.9, 1.4], [-4.9, .1]], ton: [0, .16], sitz: [[.9, .4]] },
  f13: { r: [[-5.4, .4, .08, .3], [-1.6, .2, .6, .75], [1.6, .1, .65, .85], [2.6, 0, .5, .6], [3.6, 0, .42, .5]], f: [{ z: -.5, p: [[1.6, 0], [1.1, 8.2], [.6, 8.8], [-.5, 8.5], [-1.2, 0]], v: .07 }], h: [[-4.4, 0], [-4.8, 2], [-5.9, 2], [-5.8, 0]], s: [[-4.7, .5], [-5.2, 1.4], [-6.1, 1.4], [-6.2, .2]], fw: [[1.4, 1, -1.7]], prop: 1.4, ton: [.22, .36], k: [[-1.4, .55], [-.5, .6], [.4, .6]], sitz: [[1.8, .9]], well: 1 },
  ju52: { r: [[-9, .9, .1, .4], [-3, .3, .8, 1.05], [4, .1, .85, 1.1], [6.4, 0, .75, .85], [7.8, -.1, .6, .65]], f: [{ z: -.8, p: [[2.6, 0], [1, 13.6], [.4, 14.4], [-1.6, 14], [-2.4, 0]], v: .08 }], h: [[-7, 0], [-7.8, 4], [-9.6, 4], [-9.4, 0]], s: [[-7.4, 1], [-8.4, 3.2], [-10, 3.1], [-10, .7]], m: [[3.6, 4.6, -.3, .7, 3], [3.6, -4.6, -.3, .7, 3]], fw: [[2.2, 2.4, -2.8]], prop: 1.6, ton: [.34, .3], k: [[-4, .9], [-2.8, .95], [-1.6, 1], [-.4, 1], [.8, 1], [2, 1]], well: 1, kz: 1 },
  me109: { r: [[-5.2, .2, .06, .2], [-1.5, .1, .4, .55], [.6, .1, .45, .62], [2.4, 0, .42, .55], [3.4, -.05, .22, .26]], f: [{ z: -.4, p: [[1.4, 0], [1, 4.4], [.7, 4.9], [-.2, 4.8], [-.8, 0]], v: .1 }], h: [[-4.1, 0], [-4.4, 1.4], [-5.1, 1.4], [-5, 0]], s: [[-4, .3], [-4.6, 1.4], [-5.4, 1.3], [-5.5, .1]], prop: 1.5, ton: [.5, .14], k: [[-.4, .75], [.3, .8]], marke: 'balken', fw: [[1.4, 1, -1.5]], kz: 1 },
  he111: { r: [[-8.4, .5, .08, .35], [-3, .2, .65, .85], [3, 0, .75, .95], [6, -.1, .7, .8], [7.4, -.2, .35, .4]], f: [{ z: -.4, p: [[2.8, 0], [2.6, 3], [.6, 10], [0, 11], [-.8, 10.6], [-2.4, 3], [-1.6, 0]], v: .08 }], h: [[-7, 0], [-7.6, 3.4], [-8.4, 3.6], [-9, 2.6], [-8.8, 0]], s: [[-6.8, .6], [-7.8, 2.6], [-8.8, 2.5], [-9.2, .4]], m: [[3.2, 2.8, -.2, .6, 3.4], [3.2, -2.8, -.2, .6, 3.4]], prop: 1.7, ton: [.5, .5], k: [[5.6, .5], [4.8, .7], [0, .8]], marke: 'balken', kz: 1 },
  brite: { gleich: 'doppel', marke: 'kreis', ton: [.34, .1] }, spitfire: { gleich: 'me109', marke: 'kreis', kz: 0, f: [{ z: -.4, p: [[1.4, 0], [1.5, 1.6], [1.1, 4], [.4, 5.4], [-.2, 5.5], [-.8, 4], [-1.2, 1.6], [-1.1, 0]], v: .1 }] }, me262: { r: [[-5.6, .3, .06, .25], [-1.5, .1, .5, .6], [1, 0, .55, .7], [3, -.1, .4, .5], [4.6, -.2, .06, .1]], f: [{ z: -.35, p: [[1.5, 0], [-.6, 5.6], [-.9, 6.1], [-1.6, 6], [-1.4, 0]], v: .09 }], h: [[-4.2, 0], [-5, 2], [-5.6, 2], [-5.2, 0]], s: [[-3.8, .4], [-5.4, 2], [-6.2, 1.9], [-6, .2]], m: [[1.2, 2.1, -.6, .45, 3.8], [1.2, -2.1, -.6, .45, 3.8]], ton: [.45, .15], k: [[.2, .8], [-.6, .75]], marke: 'balken', kz: 1 },
  ju87: { r: [[-5.6, .3, .08, .25], [-1.6, .1, .42, .6], [.8, .1, .5, .72], [2.6, 0, .45, .6], [3.4, -.05, .26, .32]], f: [{ z: -.2, p: [[1.5, 0], [1.5, 2.2], [-1, 2.2], [-1.1, 0]], v: -.3, ohne: 1 }, { z: -1.24, p: [[1.5, 2.2], [.7, 6.4], [.2, 6.9], [-.7, 6.7], [-1, 2.2]], v: .17 }], h: [[-4.6, 0], [-4.7, 2.2], [-5.7, 2.2], [-5.7, 0]], s: [[-4.4, .4], [-4.9, 1.7], [-6, 1.6], [-6, .1]], fw: [[1.2, 1.9, -2.3]], prop: 1.6, ton: [.5, .2], k: [[-.9, .85], [-.1, .95], [.6, .85]], marke: 'balken', kz: 1 },
  bf110: { r: [[-6.6, .25, .08, .22], [-2.4, .1, .4, .6], [.8, .05, .5, .75], [2.6, -.05, .42, .58], [4, -.16, .2, .28]], f: [{ z: -.35, p: [[1.6, 0], [1.4, 3], [.5, 7.8], [.1, 8.1], [-.5, 8], [-1.3, 3], [-1.3, 0]], v: .09 }], h: [[-5.4, 0], [-5.5, 2.1], [-6.5, 2.1], [-6.5, 0]], s: [[-5, 0], [-5.4, 1.35], [-6.5, 1.3], [-6.9, .3], [-6.5, -.35]], sy: [-2.1, 2.1], m: [[2.7, 2.2, -.35, .5, 3.6], [2.7, -2.2, -.35, .5, 3.6]], fw: [[1.3, 2.2, -2.1]], prop: 1.55, ton: [.55, .16], k: [[-1.5, .7], [-.5, .85], [.5, .8]], marke: 'balken', kz: 1 },
  gladiator: { r: [[-4.4, .15, .05, .24], [-1.8, .1, .34, .5], [.6, 0, .46, .62], [1.9, 0, .52, .58], [2.6, 0, .5, .54]], f: [{ z: -.45, p: [[.9, 0], [.9, 4.4], [.5, 4.8], [-.6, 4.7], [-.7, 0]], v: .04 }, { z: 1.2, p: [[1.5, 0], [1.5, 4.4], [1.1, 4.9], [0, 4.8], [-.1, 0]], v: .04 }], stiele: [[.9, 3.1], [-.3, 3.1], [.9, .4]], h: [[-3.4, 0], [-3.6, 1.5], [-4.6, 1.5], [-4.6, 0]], s: [[-3.6, .3], [-4.1, 1.3], [-4.9, 1.2], [-4.9, 0]], fw: [[1.3, .9, -1.5]], prop: 1.5, ton: [.18, .1], k: [[-.6, .7], [0, .75]], marke: 'streifen' },
  lysander: { r: [[-5.9, .2, .06, .2], [-2.8, .05, .36, .5], [-.4, 0, .58, .95], [1.1, 0, .6, .95], [2.2, -.1, .62, .66], [3.1, -.1, .5, .52]], f: [{ z: 1.05, p: [[1.1, 0], [1.6, 3.2], [1.1, 6.4], [.5, 7.4], [-.5, 7.2], [-1.1, 3.4], [-.5, 0]], v: .03 }], h: [[-4.6, 0], [-4.8, 1.9], [-5.9, 2.1], [-5.9, 0]], s: [[-4.4, .3], [-5.1, 1.6], [-6, 1.6], [-6.2, .1]], stab: [[1.4, .5, -.5, .9, 3.2, .98], [1.2, .5, -.6, -.4, 3.2, .98], [1.3, .5, -.6, 1.7, 1.35, -1.3]], fw: [[1.7, 1.4, -1.5]], prop: 1.6, ton: [.3, .2], k: [[1, .7], [.2, .8], [-.6, .75], [-1.4, .55]], kz: 0 },
  storch: { r: [[-5.4, .25, .06, .16], [-2.4, .05, .22, .34], [-.4, 0, .46, .78], [1, .05, .5, .82], [1.9, -.1, .36, .5], [3.4, -.16, .2, .3]], f: [{ z: .92, p: [[1.3, 0], [1.3, 6.8], [1, 7.1], [-.7, 7.1], [-.9, 0]] }], h: [[-4.4, 0], [-4.6, 1.7], [-5.5, 1.7], [-5.5, 0]], s: [[-4.3, .2], [-4.8, 1.5], [-5.7, 1.4], [-5.7, 0]], stab: [[.9, .4, -.5, .8, 3.2, .86], [-.1, .4, -.5, -.3, 3.2, .86]], fw: [[1, 1.25, -2.5]], prop: 1.3, ton: [.3, .16], k: [[1, .45], [.2, .45], [-.7, .4]], marke: 'balken', kz: 1 },
  me163: { r: [[-2.7, .1, .16, .22], [-1.6, 0, .5, .62], [0, -.05, .66, .8], [1.5, -.05, .58, .66], [2.6, -.12, .3, .32], [3.05, -.14, .05, .06]], f: [{ z: -.15, p: [[1.3, 0], [-.7, 4], [-1.1, 4.65], [-1.7, 4.6], [-1.75, 0]], v: .04 }], h: [[-2.3, 0], [-2.35, .1], [-2.5, .1], [-2.5, 0]], s: [[-1.2, .5], [-2.2, 1.75], [-2.95, 1.75], [-2.9, .1]], ton: [.4, .14], k: [[.7, .72], [-.4, .75]], marke: 'balken', fw: [[-.1, .72, -1.05]], kz: 1 },
  b17: { r: [[-10.6, .5, .12, .3], [-4, .15, .85, 1], [3, 0, 1.05, 1.25], [7, -.05, .95, 1.05], [9.2, -.15, .5, .55], [9.7, -.18, .2, .2]], f: [{ z: -.6, p: [[4.2, 0], [2.6, 7], [1, 14.8], [.1, 15.8], [-.9, 15.2], [-1.6, 7], [-1.6, 0]], v: .07 }], h: [[-7.2, 0], [-8, 5.6], [-9, 6.3], [-9.9, 5.8], [-9.8, 0]], s: [[-1.6, 1], [-5.4, 1.9], [-7.8, 4.3], [-9, 4.6], [-9.7, 4], [-10.2, .5]], m: [[4, 3.6, -.45, .72, 2.6], [4, -3.6, -.45, .72, 2.6], [3, 7.8, -.15, .7, 2.6], [3, -7.8, -.15, .7, 2.6]], prop: 1.75, ton: [.5, .3], k: [[5.4, 1.05], [4.4, 1.2]], marke: 'stern' },
  ar232: { r: [[-9.8, 1.7, .25, .3], [-4, 1.3, .7, .6], [-1.5, .1, 1.3, 1.6], [4, 0, 1.35, 1.65], [6.6, 0, 1.2, 1.35], [8.2, -.1, .6, .7]], f: [{ z: 1.5, p: [[2.8, 0], [2.4, 7], [1.1, 16], [.2, 16.7], [-.6, 16], [-1.2, 7], [-1.4, 0]], v: .03 }], h: [[-8.2, 0], [-8.3, 4.6], [-10, 4.6], [-10, 0]], s: [[-7.8, .6], [-8.2, 3.1], [-10, 3], [-10.3, .8]], sy: [-4.6, 4.6], m: [[3.6, 3.7, 1.35, .72, 2.6], [3.6, -3.7, 1.35, .72, 2.6], [3.2, 8, 1.5, .7, 2.5], [3.2, -8, 1.5, .7, 2.5]], prop: 1.7, ton: [.6, .4], k: [[6.4, 1.1], [5.4, 1.35]], marke: 'balken', fw: [[4.6, 1.05, -2.4], [3.4, 1.05, -2.4], [2.2, 1.05, -2.4], [1, 1.05, -2.4], [-.2, 1.05, -2.4]], kz: 1 },
  lancaster: { r: [[-9.6, .4, .1, .35], [-3, .1, .6, .95], [3.4, 0, .75, 1.1], [6, -.05, .7, .9], [7.2, -.2, .35, .5]], f: [{ z: 0, p: [[2.4, 0], [2, 4], [.6, 14.6], [0, 15.4], [-.8, 15], [-2.6, 4], [-2.4, 0]], v: .07 }], h: [[-7.8, 0], [-8, 3.8], [-9.6, 3.8], [-9.6, 0]], s: [[-7.4, -.4], [-7.6, 1.9], [-9.4, 1.8], [-9.8, -.2]], sy: [-3.8, 3.8], m: [[3.4, 3.4, -.1, .6, 3.4], [3.4, -3.4, -.1, .6, 3.4], [2.8, 7.2, .2, .55, 3], [2.8, -7.2, .2, .55, 3]], prop: 1.8, ton: [.6, .42], k: [[4.8, .8], [3.8, .95]], marke: 'kreis' },
  c47: { r: [[-8.6, .5, .08, .35], [-3, .2, .75, .95], [3, .05, .85, 1.1], [6, -.05, .7, .85], [7.3, -.2, .3, .35]], f: [{ z: -.6, p: [[2.4, 0], [2.2, 3], [.2, 12.6], [-.6, 13.4], [-1.2, 13], [-1.6, 3], [-1.6, 0]], v: .08 }], h: [[-7, 0], [-7.7, 3.6], [-8.8, 3.6], [-8.9, 0]], s: [[-6.4, .7], [-7.8, 3], [-9, 2.9], [-9.4, .4]], m: [[3.3, 2.8, -.4, .7, 3.2], [3.3, -2.8, -.4, .7, 3.2]], fw: [[2.4, 2.8, -2.4]], prop: 1.7, ton: [.16, .24], k: [[5.6, .5], [2.6, .7], [1.4, .7], [.2, .7], [-1, .7], [-2.2, .65]], marke: 'stern' },
  cub: { r: [[-4, .1, .08, .25], [-1.4, 0, .4, .55], [.8, 0, .45, .65], [1.8, 0, .4, .5]], f: [{ z: .8, p: [[1, 0], [1, 5], [.6, 5.4], [-.4, 5.3], [-.5, 0]] }], h: [[-3.2, 0], [-3.4, 1.4], [-4.1, 1.4], [-4.1, 0]], s: [[-3.4, .2], [-3.8, 1.1], [-4.5, 1], [-4.5, 0]], fw: [[1, .9, -1.4]], prop: 1, ton: [.12, .2], k: [[.2, .45], [-.7, .45]] }, stern: { gleich: 'he111', marke: 'stern', kz: 0, ton: [.3, .2] },
  klemm: { r: [[-4.4, .15, .06, .22], [-1.6, .05, .34, .44], [.8, 0, .4, .5], [2, 0, .3, .38], [2.6, -.05, .16, .2]], f: [{ z: -.34, p: [[1, 0], [.9, 3], [.5, 5.9], [.1, 6.5], [-.4, 6.3], [-.7, 3], [-.8, 0]], v: .07 }], h: [[-3.5, 0], [-3.7, 1.5], [-4.5, 1.5], [-4.5, 0]], s: [[-3.6, .3], [-4, 1.15], [-4.8, 1.05], [-4.8, .1]], fw: [[.9, 1, -1.35]], prop: 1, ton: [.1, .22], sitz: [[.35, .45], [-.7, .45]], kz: 1 },
  praga: { r: [[-3.4, .25, .05, .18], [-1.3, .1, .3, .42], [.4, 0, .46, .62], [1.4, -.1, .4, .46], [1.9, -.12, .24, .28]], f: [{ z: .66, p: [[.8, 0], [.8, 2.6], [.4, 5.2], [0, 5.5], [-.4, 5.2], [-.8, 2.6], [-.9, 0]], v: .02 }], h: [[-2.7, 0], [-2.9, 1.3], [-3.6, 1.3], [-3.6, 0]], s: [[-2.8, .4], [-3.1, 1.15], [-3.8, 1.05], [-3.8, .1]], fw: [[.6, .8, -1.2]], prop: .95, ton: [.48, .3], k: [[.3, .3], [-.4, .32]] },
  he51: { gleich: 'doppel', marke: '', kz: 1, ton: [.3, .24], r: [[-5, .2, .06, .26], [-2, .12, .36, .5], [1, 0, .44, .62], [2.8, -.06, .34, .52], [3.7, -.16, .16, .24]], f: [{ z: -.5, p: [[1.1, 0], [1, 4], [.6, 4.4], [-.4, 4.3], [-.4, 0]] }, { z: 1.2, p: [[1.7, 0], [1.6, 5.1], [1.1, 5.6], [-.1, 5.5], [-.1, 0]] }], stiele: [[1, 3.5], [-.2, 3.5], [1, .4]], fw: [[1.4, .9, -1.6]], sitz: [[-.7, .55]] },
};
const FLUGART = n => { const F = FLUG[n] || FLUG.doppel; return F.gleich ? { ...FLUG[F.gleich], ...F } : F; };
/* gier: 0 = Nase nach rechts, wächst zum Betrachter hin (in Grad), nick: Nase hoch, roll: Schräglage, hoch: Blick von oben (+) oder unten (−); laeuft: Propeller dreht; boden: Fahrwerk und Schatten */
function flugzeug(k, n, x, y, s, { gier = 20, nick = 0, roll = 0, hoch = 14, laeuft = 1, boden = 0, kopfe = 1, brennt = 0, kaputt = 0, kz = 1, spanien = 0 } = {}) {
  const F = { ...FLUGART(n) }, G = Math.PI / 180, cg = Math.cos(-gier * G), sg = Math.sin(-gier * G), cn = Math.cos(nick * G), sn = Math.sin(nick * G), cr = Math.cos(roll * G), sr = Math.sin(roll * G), ch = Math.cos(hoch * G), sh = Math.sin(hoch * G);
  const P3 = (a, b, c) => { let y1 = b * cr - c * sr, z1 = b * sr + c * cr, x1 = a * cn - z1 * sn; z1 = a * sn + z1 * cn; const X = x1 * cg - y1 * sg, Y = x1 * sg + y1 * cg, d = Y * ch - z1 * sh, f = 46 / (46 + d); return [X * f, -(z1 * ch + Y * sh) * f, 1, d]; };
  if (spanien && F.marke === 'balken') F.marke = 'scheibe';
  an(k, x, y, s, () => {
    const o = [], add = (d, f) => o.push([d, f]), tiefe = p => p.reduce((a, q) => a + q[3], 0) / p.length, obenauf = P3(0, 0, 1)[3] < P3(0, 0, 0)[3], kante = 1.7;
    const platte = (p, ton, w = kante) => { zug(k, p); k.closePath(); k.fillStyle = PAP; k.fill(); if (ton) { k.fillStyle = ton >= 1 ? SW : GR(ton); k.fill(); } if (w) umriss(k, p.flatMap(q => [q, q]), w); };
    if (boden) { const b = F.fw ? F.fw[0][2] - .3 : -.8; k.fillStyle = GR(.5); k.beginPath(); const q = P3(0, 0, b); k.ellipse(q[0], q[1] + .1, 4, .3 + sh * 1.7, 0, 0, 7); k.fill(); }
    /* Flächen */
    const fl_ = (p, z, v, sg_, ton, art, ohne) => { const q = p.map(([a, b]) => P3(a, b * sg_, z + b * (v || 0))); add(tiefe(q), () => { platte(q, ton); if (art === 'f') { const l = p.map(a => a[0]), vorn = Math.max(...l), hint = Math.min(...l), B_ = Math.max(...p.map(a => a[1])); for (let i = 1; i < 6; i++) { const b = B_ * i / 6.4, u = P3(vorn * .92 - i * .06, b * sg_, z + b * (v || 0)), w = P3(misch(vorn, hint, .72), b * sg_, z + b * (v || 0)); if (s > 5 && ton < .8) strich(k, [u, w], F.well ? 1.3 : .9, 'gleich', GR(.7)); } if (F.marke && !ohne) marke(k, F.marke, (a, b) => P3(misch(vorn, hint, .48) + a, (B_ * .74 + b) * sg_, z + (B_ * .74 + b) * (v || 0) + (obenauf ? .02 : -.02)), Math.min(1, (vorn - hint) * .36)); } }); };
    F.f.forEach((f, i) => { for (const q of [1, -1]) { if (kaputt && q > 0 && i === F.f.length - 1) continue; fl_(f.p, f.z, f.v, q, obenauf ? F.ton[0] : F.ton[1], 'f', f.ohne); } });
    if (F.stiele && F.f[1]) for (let i = 0; i < F.f.length - 1; i++) for (const [a, b] of F.stiele) for (const q of [1, -1]) { const u = P3(a, b * q, F.f[i].z), w = P3(a, b * q, F.f[i + 1].z); add((u[3] + w[3]) / 2 - .05, () => strich(k, [u, w], 1.7, 'gleich')); if (a > .5 && b > 1) { const c = F.stiele.find(z => z[1] > b); if (c) { const e = P3(a, c[1] * q, F.f[i + 1].z), d = P3(a, c[1] * q, F.f[i].z); add((u[3] + e[3]) / 2, () => { strich(k, [u, e], .8, 'gleich'); strich(k, [w, d], .8, 'gleich'); }); } } }
    if (F.draht) { const m = P3(.8, 0, F.draht), u = P3(.8, 0, -1); add(-9, () => { strich(k, [P3(.8, 0, .4), m], 1.8, 'gleich'); for (const q of [1, -1]) for (const b of [2.4, 4.2]) { strich(k, [m, P3(.9, b * q, F.f[0].z)], .7, 'gleich'); if (hoch < 25) strich(k, [u, P3(.9, b * q, F.f[0].z)], .7, 'gleich'); } }); }
    if (F.v) for (const q of [1, -1]) fl_(F.v, .45, 0, q, obenauf ? F.ton[0] : F.ton[1]); if (F.stab) for (const [a, b, c, d, e, f] of F.stab) for (const q of [1, -1]) { const u = P3(a, b * q, c), w = P3(d, e * q, f); add((u[3] + w[3]) / 2, () => strich(k, [u, w], 1.3, 'gleich')); }
    if (F.h) for (const q of [1, -1]) fl_(F.h, (F.r[0][1] || 0) + .12, 0, q, obenauf ? F.ton[0] : F.ton[1]);
    /* Rumpf: Ringe, dazwischen Hüllen; erst alles schwarz umfahren, dann hell füllen */
    const ring = ([a, z, b, h], n = 10) => Array.from({ length: n }, (_, i) => { const w = i / n * 6.283; return P3(a, Math.cos(w) * b, z + Math.sin(w) * h); }), roehre = (R, ton, w = 1.7) => { const h = R.slice(1).map((b, i) => huelle_([...ring(R[i]), ...ring(b)])); k.lineJoin = 'round'; k.strokeStyle = SW; k.lineWidth = w * 2 / MS; for (const p of h) { zug(k, p); k.closePath(); k.stroke(); } for (const p of h) { zug(k, p); k.closePath(); k.fillStyle = PAP; k.fill(); } k.save(); k.beginPath(); for (const p of h) { p.forEach((q, i) => i ? k.lineTo(q[0], q[1]) : k.moveTo(q[0], q[1])); k.closePath(); } k.fillStyle = GR(Math.max(.08, ton)); k.fill('nonzero'); k.clip('nonzero'); const u = R.map(([a, z, b, h]) => P3(a, 0, z - h * .25)); k.lineCap = 'round'; for (let i = 1; i < R.length; i++) { k.strokeStyle = GR(.34); k.lineWidth = R[i][3] * 1.0; k.beginPath(); k.moveTo(u[i - 1][0], u[i - 1][1] + R[i - 1][3] * .55); k.lineTo(u[i][0], u[i][1] + R[i][3] * .55); k.stroke(); } k.restore(); };
    const mitte = P3(F.r.at(-1)[0] * .2, 0, 0)[3];
    add(mitte, () => { roehre(F.r, F.ton[0]); if (F.k) for (const [a, z] of F.k) { const q = sg > 0 ? -1 : 1, b = F.r[2][2] * .98 * q * (cg >= 0 ? 1 : 1), p = [[a - .3, z - .2], [a + .3, z - .2], [a + .3, z + .25], [a - .3, z + .25]].map(([u, w]) => P3(u, -Math.abs(b) * (cg >= 0 ? 1 : -1), w)); zug(k, p); k.closePath(); k.fillStyle = SW; k.fill(); } });
    if (F.s) for (const sy of F.sy || [0]) { const q = F.s.map(([a, z]) => P3(a, sy, z)); add(sy ? tiefe(q) : mitte - .3, () => { platte(q, F.ton[0]); if (F.kz && kz && s > 3) { const u = q.reduce((a, b) => [a[0] + b[0] / q.length, a[1] + b[1] / q.length], [0, 0]); if (Math.abs(cg) > .35) hakenkreuz(k, u[0], u[1], .42); } }); }
    if (kopfe && F.sitz) for (const [a, z] of F.sitz) { const q = P3(a, 0, z + .42); add(mitte - .2, () => { koerper(k, rund(q[0], q[1], .34, .38, 7), 1, 1.2); strich(k, [[q[0] - .5, q[1] + .5], [q[0], q[1] + .34], [q[0] + .5, q[1] + .5]], 3.4); }); }
    const luft = (a, b, z, r) => { const p = Array.from({ length: 14 }, (_, i) => P3(a, b + Math.cos(i / 14 * 6.283) * r, z + Math.sin(i / 14 * 6.283) * r)); if (laeuft) { zug(k, p); k.closePath(); k.fillStyle = GR(.13); k.fill(); umriss(k, p.slice(1, 6), 1.1, 0); umriss(k, p.slice(8, 13), 1.1, 0); } else strich(k, [P3(a, b + r * .45, z + r * .88), P3(a, b, z), P3(a, b - r * .45, z - r * .88)], 4, 'gleich'); };
    if (F.m) for (const [a, b, z, r, l] of F.m) { const R = [[a - l, r * .5], [a - l * .4, r], [a, r * .75]]; add(P3(a, b, z)[3] - .2, () => { const rg = ([u, q]) => Array.from({ length: 9 }, (_, i) => P3(u, b + Math.cos(i / 9 * 6.283) * q, z + Math.sin(i / 9 * 6.283) * q)), h = [huelle_([...rg(R[0]), ...rg(R[1])]), huelle_([...rg(R[1]), ...rg(R[2])])]; k.strokeStyle = SW; k.lineWidth = 3.4 / MS; for (const p of h) { zug(k, p); k.closePath(); k.stroke(); } for (const p of h) { zug(k, p); k.closePath(); k.fillStyle = PAP; k.fill(); k.fillStyle = GR(F.ton[0] + .12); k.fill(); } if (F.prop) luft(F.mprop ? a + F.mprop - l * .5 : a + .2, b, z, F.prop); }); }
    if (F.prop && !(F.m && F.mprop)) { const v = F.r.at(-1); add(P3(v[0] + .3, 0, v[1])[3] - .3, () => luft(v[0] + .2, 0, v[1], F.prop)); }
    if (F.fw && (boden || !['me109', 'spitfire', 'he111', 'stern', 'me262', 'c47'].includes(n)) && !F.schw) for (const [a, b, z] of F.fw) for (const q of [1, -1]) { const u = P3(a, b * q, z), r = n === 'ju52' ? .7 : .46; add(u[3], () => { strich(k, [P3(a + .4, .35 * q + (b > 1.5 ? (b - .5) * q : 0), -.4), u], 1.8, 'gleich'); strich(k, [P3(a - .6, .35 * q + (b > 1.5 ? (b - .5) * q : 0), -.4), u], 1.8, 'gleich'); const w = Array.from({ length: 10 }, (_, i) => P3(a + Math.cos(i / 10 * 6.283) * r, b * q, z + Math.sin(i / 10 * 6.283) * r)); platte(w, n === 'ju52' || n === 'me109' ? 1 : .1, 2.6); }); }
    if (F.schw) for (const q of [1, -1]) { const S = [[-2.6, -1.9, .2, .2], [0, -2, .4, .35], [3, -1.9, .35, .3], [3.8, -1.7, .1, .1]]; add(P3(.5, 1.3 * q, -2)[3], () => { const h = huelle_(S.flatMap(([a, z, b, hh]) => Array.from({ length: 8 }, (_, i) => P3(a, 1.3 * q + Math.cos(i / 8 * 6.283) * b, z + Math.sin(i / 8 * 6.283) * hh)))); platte(h, .24, 1.8); for (const a of [-1, 1.4]) strich(k, [P3(a, .4 * q, -.4), P3(a, 1.3 * q, -1.7)], 1.6, 'gleich'); }); }
    o.sort((a, b) => b[0] - a[0]).forEach(a => a[1]());
    if (brennt) rauch(k, P3(-1, 0, .5), P3(-16, 0, 9), 3.4);
  });
}
/* Hülle einer Punktwolke */
function huelle_(p) { p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = q => { const s = []; for (const a of q) { while (s.length > 1 && c(s.at(-2), s.at(-1), a) <= 0) s.pop(); s.push(a); } s.pop(); return s; }; return h(p).concat(h(p.reverse())); }
function marke(k, art, P, r) {
  const pol = (q, c) => { zug(k, q.map(([a, b]) => P(a * r, b * r))); k.closePath(); k.fillStyle = c; k.fill(); }, kreis = (q, c) => pol(rund(0, 0, q, q, 12), c), kreuz = (d, l, c) => { pol([[-l, -d], [l, -d], [l, d], [-l, d]], c); pol([[-d, -l], [d, -l], [d, l], [-d, l]], c); };
  if (art === 'kreis') { kreis(1, GR(.85)); kreis(.66, PAP); kreis(.32, SW); } else if (art === 'stern') { kreis(1.05, GR(.8)); pol(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283, q = i % 2 ? .42 : 1; return [Math.cos(a) * q, Math.sin(a) * q]; }), PAP); } else if (art === 'scheibe') { kreis(1, SW); for (const d of [[-.6, -.6], [-.6, .6]]) pol([[d[0] - .12, d[1]], [d[0] + .12, d[1]], [-d[0] + .12, -d[1]], [-d[0] - .12, -d[1]]], PAP); } else if (art === 'streifen') for (const [a, c] of [[-1.15, GR(.55)], [-.62, PAP], [-.1, SW], [.42, PAP], [.95, GR(.55)]]) pol([[-1.4, a - .26], [1.4, a - .26], [1.4, a + .26], [-1.4, a + .26]], c); else if (art === 'balken') { kreuz(.42, 1.1, PAP); kreuz(.22, 1.1, SW); }
  else { pol([[-1.15, -1.15], [1.15, -1.15], [1.15, 1.15], [-1.15, 1.15]], PAP); for (let i = 0; i < 4; i++) { const c = [1, 0, -1, 0][i], s = [0, 1, 0, -1][i], q = (a, b) => [a * c - b * s, a * s + b * c]; pol([q(0, -.16), q(1, -.5), q(1, .5), q(0, .16)], SW); } }
}
/* Rauchfahne: getupfte Tusche, zum Ende hin breiter */
function rauch(k, a, b, r) { for (let i = 0; i < 22; i++) { const t = i / 21, x = misch(a[0], b[0], t) + (RR() - .5) * r * t, y = misch(a[1], b[1], t) + (RR() - .5) * r * t, q = r * (.18 + t * .9) * (.7 + RR() * .5); const p = rund(x, y, q, q * .8, 8).map(z => [z[0] + (RR() - .5) * q * .4, z[1] + (RR() - .5) * q * .4]); flaeche(k, p, t < .45 ? GR(.75) : GR(.3)); } }
/* ===== TUSCHE: Menschen =====
   Kopf in eigenem Maß: Kinn bei y = 50, Scheitel bei y = -56, Blick nach rechts; gespiegelt wird beim Zeichnen.
   Aussehen als Daten in AUSSEHEN:
     b Breite, kn Kinn (0 weich … 1 kantig), na Nase, haar, hf Haarton (1 schwarz … 0 hell), bart, brille, hut, br Brauen, hohl Wangen, dick Leibesfülle */
const AUSSEHEN = {
  hannes: { au: 1.04, haar: 'wirbel', hf: .75, kn: .55, na: 1, br: 1 }, august: { lg: .98, haar: 'kurz', hf: .9, kn: .8, na: 1.15, bart: 'schnauz', br: 1.4, b: 1.05 }, mathilde: { haar: 'dutt', hf: .7, kn: .3, na: .95 }, lene: { au: 1.12, lg: .95, haar: 'zopf', hf: .35, kn: .15, na: .8, lang: 'bob' },
  jonas: { lg: .96, au: 1.08, haar: 'locken', hf: 1, kn: .3, na: 1.1, brille: 'rund', br: 1.1 }, kaethe: { haar: 'kurzbob', hf: .25, kn: .4, na: .9 }, willi: { lg: .94, haar: 'igel', hf: .15, kn: .5, na: 1.1, b: 1.06, ohr: 1.35 }, egon: { lg: 1.07, au: .9, haar: 'scheitel', hf: .1, kn: .75, na: 1.05, b: .95, schmiss: 1, hohl: .4 },
  otto: { au: .82, haar: 'glatze', hf: .4, kn: .6, na: 1.25, bart: 'walross', b: 1.1, br: 1.5 }, viktor: { lg: 1.06, au: 1.1, haar: 'lang', hf: 1, kn: .3, na: 1, b: .94, hohl: .5 }, lohmann: { lg: .92, au: 1.14, haar: 'scheitel', hf: .3, kn: .2, na: .85, ohr: 1.2 },
  dora: { au: 1.12, lg: .95, haar: 'bob', hf: 1, kn: .25, na: 1, br: 1.1 }, elsbeth: { lg: 1.05, haar: 'welle', hf: .1, kn: .4, na: .9, b: .95 }, martha: { haar: 'dutt', hf: .5, kn: .3, na: .9, hut: 'schwester' }, kalle: { haar: 'wirbel', hf: .1, kn: .25, na: .8, ohr: 1.2 },
  ruth: { haar: 'zoepfe', hf: 1, kn: .1, na: .8 }, emil: { haar: 'locken', hf: .9, kn: .1, na: .8 }, harlow: { lg: 1.08, au: .92, haar: 'scheitel', hf: .55, kn: .5, na: 1.1, bart: 'strich', b: .95 }, harlow_bruder: { lg: 1.08, au: .9, haar: 'scheitel', hf: .5, kn: .6, na: 1.15 }, harlow_sohn: { haar: 'wirbel', hf: .5, kn: .4, na: 1 },
  marcel: { lg: 1.02, au: .92, haar: 'locken', hf: 1, kn: .5, na: 1.3, bart: 'schnauz', b: .96, br: 1.3 }, nina: { lg: .95, au: 1.08, haar: 'bob', hf: .6, kn: .35, na: .85, br: 1.2 }, itziar: { haar: 'dutt', hf: 1, kn: .3, na: 1.05, br: 1.2 }, abbott: { lg: 1.06, haar: 'dutt', hf: .2, kn: .4, na: 1.1, brille: 'rund', hut: 'damenhut' },
  maass: { au: .8, haar: 'glatze', hf: .5, kn: .4, na: 1.1, brille: 'rund', b: 1.02 }, kasulke: { au: .85, lg: .94, haar: 'dutt', hf: .3, kn: .5, na: 1.2, b: 1.1, dick: .6 }, tiedge: { lg: .92, au: .82, haar: 'platt', hf: .9, kn: .5, na: 1.1, b: 1.16, dick: 1, bart: 'strich' }, dietz: { au: .82, lg: 1.02, haar: 'rasur', hf: .5, kn: .9, na: 1.1, b: 1.05, schmiss: 1, br: 1.3 },
  kind1: { haar: 'wirbel', hf: .55, kn: .45, na: .95 }, kind2: { haar: 'zopf', hf: .5, kn: .25, na: .85, lang: 'welle' }, kind3: { haar: 'scheitel', hf: .2, kn: .35, na: .9 },
  cath36: { lg: 1.05, au: .95, haar: 'welle', hf: .3, kn: .35, na: 1.15, brille: 'rund', br: .9, b: .95 }, nanni36: { haar: 'zoepfe', hf: .6, kn: .1, na: .8, au: 1.14, lang: 'welle' }, rosahirsch: { lg: 1.02, au: 1.05, haar: 'bob', hf: .95, kn: .4, na: 1.05, br: 1.1 }, beese: { lg: .97, haar: 'dutt', hf: .9, kn: .45, na: 1, br: 1.1 }, fokker: { lg: .92, au: 1.05, haar: 'scheitel', hf: .35, kn: .3, na: .95, b: 1.08 }, boelcke: { lg: 1.02, haar: 'scheitel', hf: .3, kn: .5, na: 1.05 }, immelmann: { lg: 1.05, au: .94, haar: 'scheitel', hf: .8, kn: .4, na: 1.1, bart: 'strich', b: .94 }, richthofen: { lg: .97, au: .92, haar: 'scheitel', hf: .15, kn: .6, na: 1 },
  voss: { lg: .96, au: 1.05, haar: 'platt', hf: .7, kn: .3, na: 1.05, b: .93 }, goering: { lg: .95, haar: 'platt', hf: .6, kn: .5, na: 1, b: 1.02 }, udet: { lg: .92, haar: 'platt', hf: .4, kn: .4, na: .95 }, milch: { lg: .94, au: .88, haar: 'platt', hf: .5, kn: .5, na: 1, b: 1.08 }, moelders: { lg: 1.05, haar: 'platt', hf: .9, kn: .5, na: 1.05, b: .95 },
};
const misch = (a, b, t) => a + (b - a) * t;
/* Kopf im Dreiviertelblick. o = { g Gesicht, w Frau, kl Kind 0…1, alt 0…1, mimik, hut, fein: genug Platz für Einzelheiten } */
function tuKopf(k, o) {
  const { g, w, kl = 0, alt = 0, mimik = 'ernst', fein = 1 } = o, b = (g.b || 1) * (w ? .96 : 1) * (1 + kl * .05), kn = kl ? g.kn * .3 : w ? g.kn * .7 : g.kn, na = (g.na || 1) * (1 - kl * .28), lg = g.lg || 1, F = (x, y) => [x * b, y <= 4 ? y : 4 + (y - 4) * (1 - kl * .13) * lg], P = (...q) => q.map(([x, y, d]) => { const r = F(x, y); if (d !== undefined) r.push(d); return r; });
  const ho = g.hohl || 0, wange = kl * 2.4 + (g.dick || 0) * 3.5, ey = -3 + kl * 3;
  /* Hals gehört zum Rumpf, hier nur der Kopf */
  const um = P([24, -36], [29, -22], [30, -13], [27.2, -6], [29 + wange * .4, 4], [28 + wange * .7 - ho * 2, 16], [24 + wange * .6 - ho * 2, 28], [20 + kn * 2.4, 40], [13 + kn * 3, 48.5], [3, 50], [-8 - kn * 4, 44.5], [-20 - kn * 2.5 - wange * .5, 32], [-26 - wange * .3, 16], [-29, -4], [-30, -30], [-8, -46], [12, -44]);
  flaeche(k, um, PAP); if (g.haut) lasur(k, um, g.haut);
  /* Schatten: Seite, Augenhöhle, unter Nase und Lippe */
  innen(k, um, () => {
    lasur(k, P([-34, -40], [-13, -34], [-12, -14], [-9, 2], [-15, 14], [-9 - ho * 2, 27], [-2, 40], [6, 47], [-10, 58], [-40, 40]), .2);
    if (!w || alt > .5) lasur(k, P([-34, -20], [-20, -12], [-19, 8], [-22, 20], [-12, 36], [-4, 45], [-14, 56], [-40, 40]), .22);
    lasur(k, P([-7, -13], [4, -15], [10, -11], [11, -2], [4, 1], [-5, -1]), .2 + alt * .06); lasur(k, P([17, -13], [27, -12], [28, -2], [19, 0]), .2 + alt * .06);
    lasur(k, P([12, -12], [16, -8], [18, 6], [22, 15], [14, 17], [9, 13], [12, 2]), .17);
    if (ho) lasur(k, P([-14, 12], [0, 17], [6, 30], [-2, 36], [-12, 28]), .2 * ho + .05);
    if (g.bart === 'stoppel' || o.stoppel) lasur(k, P([-24, 20], [-8, 22], [2, 20], [24, 20], [22, 42], [8, 52], [-14, 46]), .16);
  });
  umriss(k, um.slice(1, 14), 2.1, 0);
  /* Augen */
  const zu = mimik === 'zu' || mimik === 'schlaf', weit = mimik === 'angst' || mimik === 'ruft' ? 1 : 0, froh = mimik === 'froh' || mimik === 'lacht', zorn = mimik === 'zorn' ? 1 : 0, traurig = mimik === 'traurig' || mimik === 'muede' ? 1 : 0, sz = (1 + kl * .28 + (w ? .08 : 0)) * (g.au || 1);
  const auge = (x, br, fern) => {
    const y = ey, h = (3.6 + weit * 1.6 - (froh ? 1.2 : 0) - traurig * .7 - alt * .7) * sz, l = x - br * sz, r = x + br * sz;
    if (zu) { strich(k, P([l, y], [x, y + 2.6], [r, y + .4]), 2.1); return; }
    if (fein) { flaeche(k, P([l, y + .6], [x - 1, y - h], [r, y - .6], [x, y + h * .7]), PAP); }
    const ix = x + (fern ? .6 : 1.4) + (o.blick || 0); k.save(); zug(k, glatt(P([l, y + .8], [x - 1, y - h], [r, y - .4], [x, y + h * .8]), 1)); k.clip(); flaeche(k, rund(ix * b, y - .4, (fern ? 2.5 : 3) * sz, 3.4 * sz, 8)); k.restore();
    if (fein) { k.fillStyle = PAP; k.beginPath(); k.arc((ix + 1.1) * b, y - 1.7, .8 * sz, 0, 7); k.fill(); }
    strich(k, P([l, y + .9, .5], [x - br * .4, y - h * .9], [x + br * .5, y - h * .8], [r, y + (froh ? .6 : -.2), .7]), w ? 3 : 2.7, 'ab'); if (w && fein) strich(k, P([l - 3, y + .2], [l, y - .4]), 1.8, 'ab');
    if (fein) { strich(k, P([l + 2, y + h * .75], [x + 1, y + h * .95], [r - 1, y + h * .55]), 1); strich(k, P([l + .5, y - h - 2.6], [x, y - h - 3.6 + traurig], [r, y - h - 1.6]), .9); if (alt > .35) { strich(k, P([l + 2, y + h + 3], [x + 1, y + h + 5.4], [r, y + h + 2.6]), 1.1); if (!fern) strichlage(k, (l - 3) * b, y - 1, (l - 3) * b, y + 5, -5, 2, 3, .9); } }
  };
  auge(2.5, 6.6, 0); auge(22, 4.3, 1);
  const br = (g.br || 1) * (w ? .72 : 1), hy = ey - 11.5 - weit * 2.5 + kl; const bf = g.hf < .35 && !alt ? 2.6 : 3.3;
  strich(k, P([-7, hy + 2 + traurig * 1 - zorn * 2.2 + weit * .5], [0, hy - 1.4 - zorn * .4], [10, hy + .6 + zorn * 3.6 - traurig * 2]), bf * br, 'ab'); strich(k, P([17.5, hy + .8 + zorn * 3 - traurig * 1.6], [23, hy - .8], [28, hy + 1.4 - zorn]), bf * .85 * br, 'an');
  if (zorn && fein) { strich(k, P([12.5, hy + 1], [13.4, hy + 6]), 1.4); strich(k, P([15.4, hy + 2], [15, hy + 6]), 1.1); }
  /* Nase */
  const nx = 23.5 + (na - 1) * 11, ny = 12.5 + (na - 1) * 5 - kl * 2;
  strich(k, P([14.6, -7, .4], [17.5, 1, .8], [nx - 1, ny - 4], [nx, ny, 1.2], [nx - 3.4, ny + 3.4]), 1.9 - kl * .5, 'ab'); strich(k, P([nx - 4, ny + 3.4], [13, ny + 2.8], [10.4, ny + .6], [11.6, ny - 3.2, .5]), 1.7);
  if (fein) { flaeche(k, P([13.2, ny + 1.8], [16.5, ny + 1.1], [18.4, ny + 2.8], [14.6, ny + 3.2])); }
  /* Mund */
  const my = 27.5 - kl * 1.4, sp = mimik === 'spricht' || mimik === 'ruft' || mimik === 'lacht', ex = froh ? -2.6 : zorn || traurig || mimik === 'angst' ? 1.9 : 0;
  if (sp) { const h = mimik === 'ruft' ? 8.4 : mimik === 'lacht' ? 6 : 4.4; flaeche(k, P([5.4, my + ex * .5], [11, my - 1.8], [16, my - 1.2], [23.6, my - .4 + ex * .5], [20, my + h * .8], [14, my + h], [8.5, my + h * .7])); if (fein) flaeche(k, P([8, my + .1], [14, my - .4], [21, my], [19.5, my + 1.7], [10, my + 1.8]), PAP); }
  else strich(k, P([4.6, my + ex, .6], [9.6, my - .2, 1.1], [14.8, my + .5, .8], [19, my - .2, 1], [24, my + ex * .9, .5]), w ? 2.5 : 2.2);
  if (w && fein && !sp) { flaeche(k, P([8, my - .4], [12.6, my - 2.6], [15, my - 1.7], [17.6, my - 2.4], [21.6, my - .3], [15, my + .6]), GR(.55)); lasur(k, P([9, my + 1], [15, my + 1.4], [20.8, my + .8], [15.4, my + 4.4]), .3); }
  if (fein) { strich(k, P([10.5, my + (sp ? 9.6 : 5.6)], [15, my + (sp ? 10.6 : 6.6)], [19.5, my + (sp ? 9.4 : 5.4)]), 1.5); if (froh) strich(k, P([3, my - 5], [.6, my - 1], [2.2, my + 3.4]), 1.3); if (ex > 0) strich(k, P([4, my + 3], [2.6, my + 6]), 1.2); }
  /* Alter */
  if (alt > .15 && fein) { const a = Math.min(1, alt * 1.5); strich(k, P([7.4, ny - .6], [2.6, 20], [2.4, 28]), 1.5 * a + .4); strich(k, P([25, 15], [27.4, 21], [26, 28]), 1 * a + .2); if (alt > .3) for (const [y, l] of [[-24, 1], [-29, .75]]) strich(k, P([-10 * l, y + 1], [6, y - .8], [22 * l + 2, y + .6]), 1 * a); if (alt > .6) { strich(k, P([-12, 14], [-9, 24], [-3, 33]), 1.3); strich(k, P([-16, 8], [-15, 16], [-11, 23]), 1); } }
  if (ho > .3 && fein) strich(k, P([-9, 13], [-5, 21], [2, 27.4]), 1.5); if (g.schmiss && fein && !kl) { strich(k, P([-6, 10], [0, 17], [3, 24]), 1.5); strich(k, P([-9, 15], [-5, 20]), 1.1); }
  if (o.wunde) { strich(k, P([-2, -26], [4, -20], [3, -12]), 3); spritzer(k, 2, -14, 9, 7, 2); }
  /* Ohr */
  const oh = g.ohr || 1; if (!['bob', 'lang', 'kurzbob', 'welle'].includes(g.haar) || o.hut === 'haube0') { const O = P([-26, -8 * oh], [-31, -11 * oh], [-37 * (1 + (oh - 1) * .3), -6], [-36.5, 5], [-32, 13], [-27.6, 11], [-26, 2]); koerper(k, O, .14, 1.9); if (fein) { strich(k, P([-29, -6], [-34, -4], [-32.6, 4], [-29.6, 5]), 1.6); } }
  bart(k, P, g, o, ny, my); haar(k, P, g, o); if (g.brille && !kl) brille(k, P, g, ey, fein); hut(k, P, o.hut, o, g);
}
/* Haar: Fläche im Haarton, darüber Strähnen entlang der Leitkurven. leit = [Kurve, Kurve, …] mit gleich vielen Punkten; zwischen ihnen liegt das Haar, in der Mitte bleibt ein Glanz stehen */
const zwischen = (leit, t) => { const n = leit.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, A = leit[i], B_ = leit[i + 1]; return A.map((p, j) => [misch(p[0], B_[j][0], u) + (RR() - .5) * 1.6, misch(p[1], B_[j][1], u) + (RR() - .5) * 1.6]); };
function haarflaeche(k, p, hf, buendel, aussen, n = 22) {
  const dunkel = hf >= .8; flaeche(k, p, dunkel ? SW : PAP); if (!dunkel) lasur(k, p, .07 + hf * .3);
  for (const leit of !buendel ? [] : typeof buendel[0][0][0] === 'number' ? [buendel] : buendel) for (let i = 0; i < n; i++) { const t = (i + RR()) / n, glanz = Math.abs(t - .45) < .13 + (1 - hf) * .06;
    if (dunkel) { if (glanz && RR() < .75) strich(k, zwischen(leit, t).slice(0, -1), .9 + RR() * 1.1, 'spitz', PAP); else if (RR() < .4) strich(k, zwischen(leit, t), 1.5); }
    else if (!glanz || RR() < .22) strich(k, zwischen(leit, t), .8 + RR() * (.8 + hf * 2.6), RR() < .5 ? 'spitz' : 'an'); }
  /* Zwei Bündel lassen am Scheitel eine Lücke: dazwischen liegen kurze Strähnen bis zum Ansatz */
  if (buendel?.length === 2 && typeof buendel[0][0][0] !== 'number') { const A = buendel[0].at(-1), B_ = buendel[1].at(-1); innen(k, p, () => { for (let i = 0; i < 11; i++) { const t = (i + RR()) / 11, z = zwischen([A, B_], t); strich(k, z, 1.2 + RR() * (1 + hf * 2.4), 'an', dunkel && RR() < .3 ? PAP : SW); } }); }
  if (!dunkel && aussen) umriss(k, aussen, 2.2, 0);
}
function haar(k, P, g, o) {
  let a = g.haar; const kl = o.kl || 0, er = o.w && !kl; if (g.lang && er && o.jahr >= 1924) a = g.lang; if (o.jahr < 1920 && a === 'kurzbob') a = 'dutt'; if (o.jahr < 1920 && er && (a === 'bob' || a === 'welle')) a = 'dutt'; if (o.jahr > 1945 && er && a === 'zopf') a = 'welle';
  let hf = g.hf; if (o.alt > .45) hf *= Math.max(.05, 1 - (o.alt - .45) * 2.2); if (o.alt > .62 && !o.w && a !== 'glatze') a = 'licht';
  const L = (...q) => q.map(z => P(...z)), ton = hf >= .8 ? 1 : .07 + hf * .4;
  /* Bausteine: vom Ansatz nach hinten gekämmt, Seitenscheitel */
  const kappe = P([25, -33], [21, -46], [6, -58], [-16, -60], [-36, -50], [-45, -30], [-42, -10], [-37, 3], [-31, 5], [-27, -12], [-24, -20], [-14, -27], [4, -34], [16, -35]), kopfaussen = P([25, -34], [20, -47], [4, -59], [-16, -60], [-36, -50], [-45, -30], [-42, -10], [-36, 3]);
  const nachHinten = L([[24, -36], [12, -56], [-16, -60], [-40, -44], [-45, -14]], [[4, -34], [-8, -46], [-26, -46], [-40, -26], [-40, -2]], [[-18, -25], [-22, -30], [-30, -26], [-36, -12], [-34, 3]]);
  const scheitel = L([[-19, -56], [0, -66], [22, -56], [30, -38]], [[-18, -53], [0, -56], [16, -48], [26, -35]], [[-17, -48], [-6, -46], [6, -40], [18, -34]], [[-17, -42], [-12, -39], [-6, -35], [2, -33]]), seite = L([[-20, -57], [-36, -50], [-46, -32], [-43, -8]], [[-19, -50], [-30, -40], [-37, -22], [-36, 0]], [[-18, -40], [-22, -32], [-27, -20], [-30, 3]]);
  switch (a) {
    case 'glatze': { strich(k, P([26, -30], [20, -46], [2, -56], [-20, -55], [-38, -42], [-43, -24]), 2.2, 'gleich'); strich(k, P([12, -50], [2, -52], [-6, -51]), 1.3); haarflaeche(k, P([-27, -18], [-34, -26], [-44, -22], [-43, -4], [-37, 8], [-31, 11], [-28, -4]), hf, L([[-42, -24], [-46, -10], [-42, 4], [-37, 10]], [[-28, -20], [-30, -10], [-31, 0], [-31, 9]]), 0, 9); break; }
    case 'licht': haarflaeche(k, P([-22, -30], [-28, -46], [-42, -40], [-46, -18], [-41, 0], [-32, 7], [-28, -10]), hf, L([[-26, -46], [-40, -40], [-47, -20], [-40, 2]], [[-22, -32], [-27, -26], [-30, -12], [-31, 6]]), 0, 12); strich(k, P([26, -30], [22, -44], [6, -55], [-14, -56], [-34, -46]), 2, 'gleich'); for (let i = 0; i < 5; i++) strich(k, P([-28 + i * 5, -50 - i], [-10 + i * 5, -58], [10 + i * 3, -48 + i * 2]), 1); break;
    case 'rasur': flaeche(k, kappe, PAP); lasur(k, kappe, .12 + hf * .2); innen(k, kappe, () => { strichlage(k, -44, -30, 22, -46, -3, 7, 30, .9); strichlage(k, -40, -14, -6, -50, -3, 7, 22, .9); }); umriss(k, kopfaussen, 2, 0); break;
    case 'igel': if (o.hut || o.bedeckt) return haar(k, P, { ...g, haar: 'kurz' }, o); { const z = []; for (let i = 0; i <= 13; i++) { const a = -.2 - i / 13 * 2.95; z.push([-9 + Math.cos(a) * 36, -26 + Math.sin(a) * 33], [-9 + Math.cos(a - .1) * (43 + RR() * 5), -26 + Math.sin(a - .1) * (40 + RR() * 5)]); } haarflaeche(k, P([26, -32], ...z, [-40, 0], [-31, 4], [-27, -14], [-22, -25], [2, -33], [14, -32]), hf, L([[20, -32], [23, -40], [25, -48]], [[-6, -38], [-6, -52], [-10, -66]], [[-30, -22], [-38, -34], [-48, -42]], [[-31, 0], [-37, -6], [-45, -14]]), 0, 34); innen(k, P([-60, 10], [-60, -80], [50, -80], [50, -30], [-20, -24]), () => strichlage(k, -40, -30, 18, -44, -2, -14, 16, 1.6)); break; }
    case 'wirbel': haarflaeche(k, P([27, -29], [31, -42], [22, -54], [8, -62], [-12, -64], [-32, -56], [-46, -38], [-45, -16], [-38, 2], [-31, 5], [-27, -13], [-24, -24], [-12, -32], [-2, -29], [6, -36], [12, -28], [18, -37], [22, -30]), hf, [L([[-22, -62], [0, -68], [24, -56], [32, -34]], [[-20, -60], [-2, -56], [12, -44], [18, -28]], [[-20, -56], [-12, -48], [-4, -38], [-4, -27]]), L([[-22, -62], [-40, -52], [-48, -30], [-42, -4]], [[-20, -56], [-28, -42], [-32, -22], [-31, 3]])], P([31, -38], [22, -54], [8, -62], [-12, -64], [-32, -56], [-46, -38], [-45, -16], [-38, 2]), 16); if (!o.hut && !o.bedeckt) { strich(k, P([-16, -62], [-23, -71], [-32, -71]), 2.6, 'an'); strich(k, P([-12, -63], [-15, -73]), 2.2, 'an'); strich(k, P([20, -52], [31, -54], [36, -46]), 1.8, 'an'); } break;
    case 'platt': haarflaeche(k, kappe, Math.max(hf, .5), [nachHinten], kopfaussen, 26); break;
    case 'locken': { const z = []; for (let i = 0; i <= 11; i++) { const a = -.3 - i / 11 * 3.3; for (const [d, r] of [[.13, 38], [.06, 43], [-.06, 43.5]]) z.push([-8 + Math.cos(a + d) * r, -25 + Math.sin(a + d) * r]); } const p = P(...z, [-32, 6], [-27, -14], [-20, -20], [-14, -30], [-4, -25], [4, -34], [12, -27], [19, -34], [24, -29]); haarflaeche(k, p, hf); innen(k, p, () => { for (let i = 0; i < 26; i++) { const x = -44 + RR() * 68, y = -62 + RR() * 46, r = 4 + RR() * 3; strich(k, P([x - r, y + r * .5], [x - r * .5, y - r], [x + r, y - r * .5], [x + r * .7, y + r]), 1 + RR() * 1.2, 'spitz', hf >= .8 ? (i % 2 ? PAP : SW) : SW); } }); for (let i = 0; i < 5; i++) { const x = -10 + i * 8; strich(k, P([x, -32], [x + 4, -26], [x + 1, -23]), 2, 'an'); } break; }
    case 'lang': haarflaeche(k, P([25, -30], [27, -44], [14, -57], [-8, -62], [-32, -55], [-46, -36], [-49, -10], [-47, 14], [-40, 28], [-33, 22], [-31, 6], [-27, -12], [-14, -26], [2, -38], [10, -24], [16, -32]), hf, [L([[-6, -62], [14, -58], [28, -42], [24, -24]], [[-6, -58], [4, -46], [10, -36], [6, -20]]), L([[-8, -62], [-36, -54], [-50, -24], [-42, 30]], [[-8, -56], [-24, -36], [-31, -10], [-32, 22]])], P([27, -40], [14, -57], [-8, -62], [-32, -55], [-46, -36], [-49, -10], [-47, 14], [-40, 28]), 18); break;
    case 'dutt': { const k2 = P([-38, -38], [-48, -46], [-62, -38], [-62, -18], [-50, -10], [-39, -14]); haarflaeche(k, k2, hf, L([[-44, -42], [-58, -40], [-62, -24]], [[-42, -34], [-50, -28], [-54, -14]], [[-40, -26], [-44, -20], [-46, -12]]), k2, 9); haarflaeche(k, P([24, -31], [24, -46], [8, -60], [-14, -62], [-36, -52], [-46, -30], [-42, -10], [-35, 0], [-29, 2], [-26, -14], [-16, -25], [-2, -33], [12, -38]), hf, L([[22, -36], [14, -58], [-14, -63], [-46, -34]], [[4, -35], [-8, -50], [-28, -48], [-46, -28]], [[-20, -22], [-26, -30], [-36, -28], [-44, -22]], [[-28, 2], [-32, -6], [-38, -12], [-44, -18]]).slice(0, 4), P([25, -36], [22, -49], [8, -60], [-14, -62], [-36, -52]), 24); strich(k, P([-28, -2], [-24, 6], [-27, 13]), 1.3, 'an'); break; }
    case 'zopf': case 'zoepfe': { const z = P([-36, -4], [-45, 6], [-47, 26], [-43, 48], [-38, 60], [-33, 48], [-31, 26], [-30, 4]); haarflaeche(k, z, hf, 0, z); for (let i = 0; i < 4; i++) { const y = 6 + i * 12, c = ton === 1 ? PAP : SW; strich(k, P([-46, y], [-40, y + 9], [-37, y + 12]), 2, 'an', c); strich(k, P([-31, y - 1], [-36, y + 7], [-41, y + 11]), 1.6, 'an', c); } koerper(k, P([-43, 52], [-51, 60], [-40, 59], [-30, 63], [-33, 53]), 1, 0); strich(k, P([-40, 60], [-42, 72]), 3, 'an'); strich(k, P([-37, 60], [-35, 71]), 2.4, 'an');
      haarflaeche(k, P([25, -30], [24, -45], [8, -58], [-14, -60], [-36, -50], [-45, -30], [-42, -8], [-36, 4], [-30, 4], [-27, -14], [-14, -26], [-2, -37], [6, -28], [16, -34]), hf, [L([[-2, -60], [16, -56], [25, -44], [25, -28]], [[-2, -56], [6, -48], [10, -38], [6, -26]]), L([[-2, -60], [-32, -56], [-47, -28], [-36, 6]], [[-2, -54], [-18, -34], [-26, -14], [-31, 5]])], P([25, -34], [22, -48], [8, -58], [-14, -60], [-36, -50], [-45, -30], [-42, -8]), 18); break; }
    case 'kurzbob': case 'bob': haarflaeche(k, P([27, -20], [30, -34], [22, -50], [4, -60], [-16, -61], [-38, -50], [-48, -28], [-48, 0], [-42, 24], [-28, 27], [-17, 20], [-20, 4], [-19, -10], [-10, -18], [8, -21], [20, -20]), hf, [L([[-4, -61], [18, -56], [30, -38], [28, -18]], [[-4, -58], [6, -48], [10, -34], [6, -19]], [[-4, -56], [-6, -44], [-10, -30], [-12, -16]]), L([[-4, -61], [-36, -56], [-52, -20], [-40, 27]], [[-4, -56], [-18, -36], [-22, -6], [-18, 22]])], P([30, -30], [22, -50], [4, -60], [-16, -61], [-38, -50], [-48, -28], [-48, 0], [-42, 24], [-28, 27]), 18); break;
    case 'welle': haarflaeche(k, P([25, -28], [28, -42], [16, -56], [-4, -62], [-28, -58], [-45, -42], [-52, -16], [-46, 0], [-52, 14], [-44, 30], [-28, 28], [-22, 16], [-25, 2], [-22, -12], [-10, -24], [4, -36], [16, -34]), hf, [L([[-6, -62], [14, -60], [29, -44], [27, -26]], [[-6, -58], [2, -48], [4, -40], [0, -30]]), L([[-6, -62], [-42, -50], [-56, -18], [-44, 2], [-54, 16], [-42, 30]], [[-6, -56], [-24, -38], [-32, -14], [-26, 4], [-32, 18], [-26, 27]])], P([28, -38], [16, -56], [-4, -62], [-28, -58], [-45, -42], [-52, -16], [-46, 0], [-52, 14], [-44, 30], [-28, 28]), 17); break;
    default: haarflaeche(k, kappe, hf, [scheitel, seite], kopfaussen, 16); // scheitel, kurz
  }
  if (!o.w && !kl && !['glatze', 'lang', 'locken'].includes(a) && hf < .8) strichlage(k, -35, -4, -29, -6, 0, 13, 6, 1.3);
}
function bart(k, P, g, o, ny, my) {
  if (o.w || o.kl || !g.bart || o.jungbart) return; const hf = o.alt > .5 ? g.hf * .3 : g.hf, ton = hf >= .6 ? 1 : .1 + hf * .4, f = p => { flaeche(k, p, ton === 1 ? SW : PAP); if (ton < 1) { lasur(k, p, ton); umriss(k, p, 1.7); } };
  switch (g.bart) {
    case 'schnauz': f(P([13, ny + 5], [19, ny + 4.6], [25, ny + 8], [28, my + 1.5], [21, my - .6], [15, my - 1], [8, my + .4], [0, my + 3], [3, my - 5], [8, ny + 6])); break;
    case 'walross': f(P([13, ny + 4], [20, ny + 4], [27, ny + 9], [29, my + 8], [22, my + 3.6], [15, my + 4], [7, my + 5], [-4, my + 12], [-2, my - 2], [6, ny + 5])); break;
    case 'strich': strich(k, P([5, my - 4], [11, my - 6], [14.6, my - 5]), 2.6, 'ab'); strich(k, P([15.6, my - 5], [20, my - 6], [24, my - 4]), 2.4, 'an'); break;
    case 'voll': f(P([-28, 4], [-20, 18], [-6, 22], [4, ny + 8], [14, ny + 5], [22, ny + 6], [26, 22], [26, 36], [18, 56], [6, 62], [-12, 54], [-26, 34])); flaeche(k, P([7, my], [14, my - 1], [22, my], [15, my + 3]), PAP); strich(k, P([7, my], [14, my + 1], [22, my]), 2); break;
  }
}
function brille(k, P, g, ey, fein) {
  for (const [x, r] of [[2.5, 9.4], [22, 6.8]]) { const p = P(...rund(x, ey + .6, r, 9)); k.save(); zug(k, glatt(p, 1)); k.clip(); if (fein) { k.globalAlpha = .55; flaeche(k, P([x - r, ey + 8], [x - r + 3, ey - 9], [x, ey - 9], [x - 4, ey + 9]), PAP); k.globalAlpha = 1; } k.restore(); umriss(k, p, 2); }
  strich(k, P([11.4, ey - 1], [13.4, ey - 3], [15.6, ey - 1]), 1.7); strich(k, P([-6.6, ey - 1], [-18, ey - 3], [-30, ey - 3]), 1.6);
}
/* Kopfbedeckungen */
function hut(k, P, h, o, g) {
  const p = (...q) => P(...q); if (!h) return;
  switch (h) {
    case 'schieber': { const a = p([30, -26], [24, -44], [4, -58], [-24, -62], [-48, -52], [-54, -36], [-44, -26], [-20, -30], [8, -34]); koerper(k, a, .34, 2.2); innen(k, a, () => { lasur(k, p([-56, -30], [-40, -50], [-10, -46], [4, -34], [-30, -20]), .3); strich(k, p([4, -58], [-4, -46], [-6, -32]), 1.4); strich(k, p([-24, -62], [-26, -46], [-22, -30]), 1.4); }); flaeche(k, p([32, -29], [44, -23], [45, -19], [30, -21], [8, -27], [8, -34])); break; }
    case 'schirm': { const a = p([34, -44], [30, -58], [8, -70], [-22, -72], [-46, -60], [-50, -44], [-30, -38], [4, -42]); koerper(k, a, .3, 2.2); innen(k, a, () => lasur(k, p([-54, -44], [-40, -64], [-14, -58], [0, -40]), .3)); const s = p([32, -42], [4, -40], [-34, -36], [-38, -26], [-20, -26], [10, -31], [31, -30]); koerper(k, s, o.band || .7, 2); flaeche(k, p([31, -31], [43, -23], [44, -18], [28, -20], [6, -26], [8, -32])); strich(k, p([32, -25], [40, -21]), 1.2, 'spitz', PAP); for (const [y, r] of [[-52, 2.4], [-36, 2.6]]) { flaeche(k, p(...rund(22, y, r, r, 6)), PAP); umriss(k, p(...rund(22, y, r, r, 6)), 1.2); } if (o.zeichen && o.jahr >= 1935) hoheit(k, 22, -53, 1); break; }
    case 'feld': { const a = p([28, -30], [27, -46], [14, -56], [-10, -60], [-36, -54], [-46, -38], [-44, -26], [-20, -30], [6, -34]); koerper(k, a, .32, 2.1); strich(k, p([28, -36], [4, -41], [-22, -39], [-45, -33]), 1.8); innen(k, a, () => lasur(k, p([-50, -24], [-44, -56], [-24, -56], [-14, -28]), .28)); for (const y of [-48, -37]) umriss(k, p(...rund(19, y, 2.2, 2.2, 6)), 1.4); break; }
    case 'schiff': { const a = p([30, -34], [30, -34], [22, -56], [22, -56], [-14, -66], [-44, -52], [-46, -34], [-22, -34], [6, -38]); koerper(k, a, .5, 2.1); strich(k, p([27, -40], [4, -48], [-20, -50], [-44, -42]), 1.6); if (o.zeichen) hoheit(k, 14, -52, .9); break; }
    case 'haube': case 'haube0': { const a = p([28, -20], [30, -36], [20, -52], [0, -61], [-20, -60], [-40, -48], [-48, -26], [-46, 2], [-38, 26], [-24, 40], [-12, 44], [-14, 32], [-19, 16], [-18, -4], [-14, -17], [4, -25], [18, -24]); koerper(k, a, 1, 2); innen(k, a, () => { for (const [x, y] of [[-34, -44], [-10, -56]]) strich(k, p([x, y], [x + 16, y + 3], [x + 26, y + 12]), 2, 'spitz', 'rgba(241,233,215,.5)'); strich(k, p([-44, -6], [-32, -8], [-20, -4]), 1.4, 'spitz', PAP); strich(k, p([-38, 20], [-28, 12], [-20, 14]), 1.4, 'spitz', PAP); flaeche(k, p(...rund(-34, 3, 6.4, 7.4)), 'rgba(241,233,215,.32)'); });
      if (h === 'haube' && !o.augenbrille) { strich(k, p([-46, -34], [-24, -42], [0, -42]), 4.4, 'gleich', PAP); for (const [x, r] of [[4, 11], [24, 8]]) { koerper(k, p(...rund(x, -38, r, 9)), .3, 2.4); strich(k, p([x - r * .5, -37], [x - r * .1, -43]), 2.2, 'spitz', PAP); } } break; }
    case 'zylinder': { const a = p([24, -38], [24, -38], [27, -96], [27, -96], [-2, -101], [-36, -96], [-36, -96], [-32, -40], [-32, -40], [-4, -36]); koerper(k, a, 1, 2); strich(k, p([14, -92], [12, -60], [12, -44]), 3, 'spitz', 'rgba(241,233,215,.75)'); flaeche(k, p([42, -36], [20, -30], [-14, -28], [-50, -36], [-52, -42], [-30, -38], [0, -36], [28, -40], [40, -42])); break; }
    case 'homburg': case 'damenhut': { const w = h === 'homburg'; const a = w ? p([26, -38], [26, -58], [16, -70], [2, -66], [-14, -74], [-34, -66], [-38, -40], [-6, -34]) : p([30, -26], [28, -48], [10, -62], [-18, -62], [-40, -48], [-44, -26], [-6, -28]); koerper(k, a, w ? .55 : .5, 2.2); innen(k, a, () => { flaeche(k, w ? p([30, -50], [0, -46], [-44, -52], [-44, -36], [30, -34]) : p([34, -38], [0, -40], [-48, -38], [-48, -22], [34, -22])); if (w) strich(k, p([2, -66], [-2, -58], [-10, -54]), 2); }); flaeche(k, w ? p([46, -36], [20, -29], [-14, -28], [-50, -34], [-54, -42], [-34, -38], [0, -35], [30, -39], [44, -42]) : p([40, -24], [20, -18], [-20, -18], [-52, -26], [-50, -30], [0, -28], [36, -30])); break; }
    case 'fes': { const a = p([26, -36], [22, -62], [18, -72], [-22, -76], [-34, -70], [-38, -38], [-6, -32]); koerper(k, a, .72, 2.2); innen(k, a, () => lasur(k, p([-42, -34], [-36, -78], [-18, -74], [-20, -32]), .4)); strich(k, p([-2, -75], [-24, -72], [-38, -58], [-40, -44]), 1.8); flaeche(k, p([-43, -46], [-37, -46], [-36, -30], [-45, -30])); break; }
    case 'stroh': { const a = p([27, -38], [26, -60], [-4, -64], [-36, -60], [-38, -40], [-6, -34]); koerper(k, a, 0, 2.2); innen(k, a, () => { flaeche(k, p([32, -50], [0, -46], [-44, -51], [-44, -36], [32, -34])); for (let i = 0; i < 7; i++) strich(k, p([-32 + i * 9, -62], [-31 + i * 9, -52]), 1); }); const r = p([50, -36], [20, -28], [-16, -27], [-56, -34], [-58, -40], [-34, -37], [0, -34], [30, -38], [48, -42]); koerper(k, r, 0, 2); break; }
    case 'melone': { const a = p([26, -36], [26, -56], [10, -72], [-12, -74], [-34, -60], [-38, -38], [-6, -32]); koerper(k, a, 1, 2); strich(k, p([10, -66], [18, -58], [19, -46]), 3, 'spitz', 'rgba(241,233,215,.7)'); flaeche(k, p([42, -36], [20, -28], [-14, -26], [-48, -34], [-50, -40], [0, -34], [40, -42])); break; }
    case 'kopftuch': { const a = p([26, -24], [28, -42], [10, -58], [-16, -62], [-40, -48], [-50, -20], [-48, 14], [-36, 40], [-14, 52], [2, 54], [-8, 44], [-22, 28], [-26, 6], [-22, -14], [-4, -28], [14, -30]); koerper(k, a, .2, 2.2); strich(k, p([-2, -54], [-24, -34], [-34, 0], [-28, 30]), 1.5); strich(k, p([10, -44], [-14, -40], [-30, -20]), 1.2); koerper(k, p([-4, 50], [8, 52], [14, 64], [4, 66], [-6, 60]), .2, 1.8); break; }
    case 'schwester': { const a = p([24, -36], [22, -52], [4, -62], [-18, -63], [-40, -50], [-52, -20], [-60, 20], [-64, 60], [-40, 58], [-34, 24], [-30, -8], [-26, -22], [-6, -38], [12, -42]); koerper(k, a, 0, 2.1); innen(k, a, () => { lasur(k, p([-70, 60], [-56, 0], [-42, -36], [-36, -20], [-40, 20], [-44, 64]), .2); strich(k, p([-20, -56], [-42, -20], [-50, 40]), 1.3); }); break; }
    case 'baske': koerper(k, p([28, -34], [22, -50], [-4, -62], [-38, -62], [-58, -50], [-54, -36], [-34, -32], [0, -36]), 1, 2); strich(k, p([-10, -62], [-10, -68]), 2.4); strich(k, p([-46, -50], [-24, -56], [0, -54]), 1.8, 'spitz', 'rgba(241,233,215,.6)'); break;
    case 'pelzmuetze': { const a = p([30, -26], [32, -44], [18, -60], [-10, -66], [-38, -58], [-50, -36], [-46, -18], [-40, 6], [-28, 6], [-26, -20], [0, -26]); koerper(k, a, .6, 2); innen(k, a, () => strichlage(k, -46, -40, 28, -46, 3, 12, 34, 1.5)); break; }
    case 'helm': { const a = p([28, -32], [28, -46], [14, -62], [-10, -67], [-34, -58], [-44, -40], [-44, -16], [-50, -8], [-50, -6], [-28, -8], [-26, -20], [-8, -26], [14, -29], [40, -23], [40, -26]); koerper(k, a, .62, 2.3); innen(k, a, () => { lasur(k, p([-54, 0], [-48, -50], [-24, -56], [-16, -20]), .4); strich(k, p([2, -58], [16, -52], [21, -40]), 3, 'spitz', 'rgba(241,233,215,.7)'); }); strich(k, p([-28, -6], [-22, 24], [-4, 48], [10, 52]), 1.8); break; }
    case 'pickel': { const a = p([28, -32], [26, -48], [12, -60], [-8, -64], [-30, -57], [-42, -38], [-44, -18], [-28, -20], [-8, -28], [14, -31]); koerper(k, a, 1, 2.2); flaeche(k, p([-12, -62], [-9, -76], [-7, -84], [-5, -76], [-2, -62])); strich(k, p([4, -56], [14, -50], [18, -40]), 2.6, 'spitz', PAP); flaeche(k, p([28, -32], [42, -25], [42, -22], [24, -25], [6, -28])); koerper(k, p([13, -44], [20, -48], [26, -44], [23, -38], [17, -37]), 0, 1.6); break; }
    case 'tellerhelm': { const a = p([26, -38], [18, -54], [-6, -60], [-28, -54], [-38, -38]); koerper(k, p([46, -30], [26, -40], [-6, -43], [-38, -40], [-58, -28], [-30, -25], [0, -25], [28, -26]), .6, 2.2); koerper(k, a, .5, 2.2); break; }
    case 'adrian': { const a = p([26, -33], [25, -50], [10, -62], [-10, -65], [-32, -56], [-41, -36], [-10, -31]); koerper(k, p([44, -25], [28, -36], [0, -34], [-36, -38], [-56, -22], [-52, -17], [-28, -26], [0, -27], [26, -24]), .6, 2.2); koerper(k, a, .55, 2.2); strich(k, p([16, -57], [-4, -72], [-28, -62], [-38, -44]), 4.5, 'spitz'); strich(k, p([12, -54], [18, -46], [20, -38]), 2.6, 'spitz', 'rgba(241,233,215,.7)'); break; }
    case 'verband': { const a = p([28, -20], [28, -44], [8, -58], [-18, -59], [-40, -46], [-45, -24], [-40, -12], [-20, -14], [8, -20]); koerper(k, a, 0, 2); for (let i = 0; i < 4; i++) strich(k, p([28, -24 - i * 8], [-4, -30 - i * 7], [-42, -18 - i * 9]), 1.2); spritzer(k, -14, -36, 6, 14, 3); break; }
  }
}
/* Hoheitsabzeichen der Zeit ab 1935: Adler mit Hakenkreuz, winzig und nur angedeutet */
function hoheit(k, x, y, s) { an(k, x, y, s, () => { strich(k, [[-7, -1], [-3, -2.4], [0, -1]], 1.4, 'ab', PAP); strich(k, [[0, -1], [3, -2.4], [7, -1]], 1.4, 'an', PAP); flaeche(k, rund(0, 2.2, 2, 2, 7), PAP); }); }
/* Kopf von der Seite, Blick nach rechts */
function kopfSeite(k, o) {
  const { g, w, kl = 0, alt = 0, mimik = 'ernst', fein = 1 } = o, b = g.b || 1, kn = (kl ? .3 : w ? .7 : 1) * g.kn, na = (g.na || 1) * (1 - kl * .4), P = (...q) => q.map(([x, y, d]) => { const r = [x * b, y <= 4 ? y : 4 + (y - 4) * (1 - kl * .13) * (g.lg || 1)]; if (d !== undefined) r.push(d); return r; });
  const N = 41 + (na - 1) * 16, sp = ['spricht', 'ruft', 'lacht'].includes(mimik), of = sp ? mimik === 'ruft' ? 7 : 4 : 0, um = P([22, -46], [30, -34], [33.5, -20], [32.6, -12], [30.6, -7], [N - 4, 3], [N, 9.5], [N - 1, 13], [33.5, 15.4], [35.5, 20], [37, 23], [33.6, 25.4], [35.6, 28.6 + of], [32.6, 33 + of], [33.6 + kn * 3, 41 + of], [29 + kn * 2, 49 + of], [18, 50 + of * .7], [-2 - kn * 2, 40], [-10 - kn * 2, 24], [-13, 6], [-14, -30]);
  flaeche(k, um, PAP); if (g.haut) lasur(k, um, g.haut); innen(k, um, () => { lasur(k, P([-20, -30], [2, -20], [6, 0], [2, 14], [10, 26], [16, 44], [30, 56], [-20, 56]), .22); lasur(k, P([16, -13], [31, -14], [30, -4], [20, 0]), .22); if (g.hohl) lasur(k, P([4, 14], [18, 18], [22, 32], [8, 36]), .16); });
  umriss(k, um.slice(0, 19), 2.1, 0); const ey = -4 + kl * 3;
  if (mimik === 'zu') strich(k, P([19, ey], [24, ey + 2.4], [28, ey + 1]), 2.2); else { flaeche(k, P([19, ey + 1], [24, ey - 3.6], [29, ey - 2.6], [28.4, ey + 2.4]), PAP); flaeche(k, P(...rund(26.6, ey - .4, 2, 3.1, 7))); strich(k, P([17, ey + 1], [22, ey - 3.6], [29.6, ey - 3]), w ? 3 : 2.4, 'ab'); }
  const zorn = mimik === 'zorn' ? 2.4 : mimik === 'traurig' || mimik === 'angst' ? -2 : 0; strich(k, P([16, ey - 9 - zorn * .4], [24, ey - 11.6], [32.4, ey - 9 + zorn]), 3.1 * (g.br || 1) * (w ? .7 : 1), 'ab');
  strich(k, P([32, 14.8], [28.6, 12.4], [30, 8.6]), 1.6); if (sp) flaeche(k, P([25, 26], [34.6, 24.6], [35, 28.6 + of], [28, 28 + of * .7])); else strich(k, P([23.6, mimik === 'froh' ? 24 : 27], [28, 26.2], [34.4, 25.4]), 2.2); if (alt > .3) { strich(k, P([27, 14], [22, 20], [22, 27]), 1.4); strich(k, P([14, -2], [10, 0]), 1); strich(k, P([14, 0], [10, 4]), 1); }
  const O = P([-2, -8], [-8, -10], [-13, -4], [-11, 6], [-5, 12], [-1, 9], [0, 0]); const Ph = (...q) => P(...q.map(([x, y, d]) => [x + 8, y, d]));
  if (!['bob', 'lang', 'kurzbob', 'welle'].includes(g.haar)) { koerper(k, O, .12, 1.9); if (fein) strich(k, P([-3, -5], [-9, -3], [-6, 5]), 1.5); }
  if (g.bart && !w && !kl) { const f = g.bart === 'strich' ? null : P([33, 15], [38, 20], [36, 25], [28, 25], [20, 30], [20, 24], [28, 17]); if (f) flaeche(k, f); else strich(k, P([26, 21], [34, 19]), 2.8); }
  haar(k, Ph, g, { ...o, hut: null, bedeckt: o.hut }); if (g.brille && !kl) { const p = P(...rund(25, ey + .6, 6, 9)); umriss(k, p, 2); strich(k, P([19, ey - 1], [-3, ey - 3]), 1.6); } hut(k, Ph, o.hut, o, g);
}
/* Kopf von hinten: fast nur Schwarz */
function kopfHinten(k, o) {
  const { g, w, kl = 0 } = o, hf = o.alt > .5 ? g.hf * .3 : g.hf, ton = hf >= .5 ? 1 : .2 + hf * .5; for (const s of [-1, 1]) koerper(k, [[s * 32, -8], [s * 38, -10], [s * 40, -2], [s * 36, 10], [s * 31, 10]], .2, 1.8);
  const p = [[0, -58], [22, -53], [34, -34], [35, -10], [31, 12], [22, 28], [0, w ? 34 : 30], [-22, 28], [-31, 12], [-35, -10], [-34, -34], [-22, -53]]; koerper(k, p, ton, 2); innen(k, p, () => { for (let i = 0; i < 7; i++) strich(k, [[-4 + i, -54], [-24 + i * 8, -30], [-24 + i * 8, 10]], 1.4, 'spitz', ton === 1 ? 'rgba(241,233,215,.4)' : SW); });
  const lang = w && !kl && o.jahr >= 1924; if (w && !lang) koerper(k, rund(0, -28, 15, 13), ton, 2); if (lang) koerper(k, [[-34, -20], [34, -20], [36, 26], [20, 36], [-20, 36], [-36, 26]], ton, 2);
  if (o.hut) { const P = (...q) => q.map(([x, y, d]) => [x * .95 + 8, y, d]); if (o.hut === 'haube') { koerper(k, [[0, -62], [26, -56], [39, -34], [40, 0], [30, 34], [0, 40], [-30, 34], [-40, 0], [-39, -34], [-26, -56]], 1, 2); strich(k, [[-38, -30], [0, -24], [38, -30]], 4, 'gleich', PAP); strich(k, [[0, -60], [2, -10], [0, 38]], 1.4, 'spitz', 'rgba(241,233,215,.5)'); } else hut(k, P, o.hut, o, g); }
}
/* ----- Körper: Hals, Rumpf, Arme, Beine. Maß wie beim Kopf (Kopfhöhe 106); Schultern bei y = 86, Hüfte 262, Sohlen 612 ----- */
const KLEID = { // ton Grundton, art Schnitt, lang Saum
  hemd: { ton: 0, art: 'hemd', aermel: 0 }, weste: { ton: 1, art: 'weste', aermel: 0 }, schuerze: { ton: 0, art: 'schuerze', aermel: 0 }, kittel: { ton: .34, art: 'kittel' }, anzug: { ton: .5, art: 'anzug' }, frack: { ton: 1, art: 'anzug' }, mantel: { ton: .62, art: 'mantel', lang: 440 }, leder: { ton: 1, art: 'leder', lang: 400 }, pullover: { ton: .2, art: 'pullover' },
  feldgrau: { ton: .3, art: 'rock' }, offizier: { ton: .3, art: 'rock', achsel: 1, orden: 1 }, matrosenkind: { ton: .12, art: 'matrose' }, matrose: { ton: .8, art: 'matrose' }, luftwaffe: { ton: .46, art: 'offen', adler: 1 }, brite: { ton: .4, art: 'offen', fluegel: 1 }, ami: { ton: .3, art: 'offen', fluegel: 1 }, russe: { ton: .3, art: 'bluserus' }, polizei: { ton: .6, art: 'rock', achsel: 1 },
  kleid: { ton: .5, art: 'kleid', lang: 'rock' }, bluse: { ton: 0, art: 'bluse', lang: 'rock' }, sommerkleid: { ton: .1, art: 'kleid', lang: 'rock' }, kuechenkleid: { ton: .42, art: 'kuechen', lang: 'rock' }, schwester: { ton: .22, art: 'schwester', lang: 'rock' }, kinderkleid: { ton: .1, art: 'kleid', lang: 'rock' }, damenmantel: { ton: .7, art: 'mantel', lang: 'rock' },
  haeftling: { ton: 0, art: 'haeftling' }, nachthemd: { ton: 0, art: 'nachthemd', lang: 380 }, arzt: { ton: 0, art: 'mantel', lang: 400 }, sa: { ton: .4, art: 'offen', binde: 1, riemen: 1 }, ss: { ton: 1, art: 'offen', binde: 1 }, freikorps: { ton: .34, art: 'rock', riemen: 1 }, lumpen: { ton: .4, art: 'kittel' }, drillich: { ton: .3, art: 'kittel' }, /* Lager vor 1938: graues Arbeitszeug mit Nummer, noch keine Streifen */ talar: { ton: 1, art: 'kleid', lang: 'rock' },
};
/* Arme je Haltung: [Ellbogen, Hand, Handform] für den nahen (links im Bild) und den fernen Arm; s = halbe Schulterbreite */
const HALTUNG = {
  haengt: s => [[[-s - 10, 176], [-s + 2, 258], 'faust'], [[s + 8, 174], [s + 2, 254], 'faust']], zeigt: s => [[[-s - 12, 174], [-s + 6, 250], 'faust'], [[s + 34, 142], [s + 92, 98], 'finger']], reicht: s => [[[-s - 10, 176], [-s + 4, 256], 'faust'], [[s + 18, 172], [s + 74, 150], 'offen']], haelt: s => [[[-s - 14, 178], [2, 204], 'faust'], [[s + 14, 176], [38, 198], 'faust']], tasche: s => [[[-s - 24, 170], [-s + 18, 238], 0], [[s + 22, 168], [s - 14, 236], 0]],
  verschraenkt: s => [[[-s - 8, 168], [40, 156], 'faust', 1], [[s + 6, 164], [-24, 176], 0, 1]], winkt: s => [[[-s - 10, 176], [-s + 2, 256], 'faust'], [[s + 34, 56], [s + 30, -30], 'offen']], ohr: s => [[[-s - 40, 58], [-46, 4], 'offen', 1], [[s + 8, 174], [s + 2, 254], 'faust']], gesicht: s => [[[-s - 14, 150], [0, 34], 'faust', 1], [[s + 16, 150], [30, 36], 'faust', 1]], salut: s => [[[-s - 8, 176], [-s + 6, 258], 'faust'], [[s + 46, 66], [34, -22], 'offen', 1]],
  steuer: s => [[[-s + 4, 180], [44, 208], 'faust', 1], [[s + 24, 170], [70, 204], 'faust']], gruss: s => [[[-s - 10, 176], [-s + 2, 256], 'faust'], [[s + 34, 66], [s + 88, -10], 'offen']], hebt: s => [[[-s - 40, 40], [-s - 26, -44], 'offen'], [[s + 38, 42], [s + 30, -44], 'offen']], stuetzt: s => [[[-s - 20, 186], [-s - 2, 268], 'faust'], [[s + 18, 184], [s + 8, 266], 'faust']], kinn: s => [[[-s - 2, 196], [2, 60], 'faust', 1], [[s + 8, 192], [-6, 206], 0]], ruft: s => [[[-s - 10, 176], [-s + 4, 256], 'faust'], [[s + 34, 116], [40, 30], 'offen', 1]], huefte: s => [[[-s - 44, 164], [-s + 22, 226], 0], [[s + 40, 162], [s - 18, 224], 0]], brust: s => [[[-s - 8, 176], [18, 132], 'offen', 1], [[s + 8, 174], [s + 2, 254], 'faust']],
};
function glied(k, p, b, ton, w = 2, offen = 0) { // Schlauch um eine Mittellinie, b = Breiten an den Punkten
  const q = glatt(p.map((a, i) => [a[0], a[1], b[i]])), n = q.length - 1, L = [], R = []; for (let i = 0; i <= n; i += Math.max(1, n / 9 | 0)) { const a = q[i ? i - 1 : 0], c = q[i < n ? i + 1 : n], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, h = q[i][2] / 2; L.push([q[i][0] - dy / l * h, q[i][1] + dx / l * h]); R.push([q[i][0] + dy / l * h, q[i][1] - dx / l * h]); }
  const r = L.concat(R.slice().reverse()); koerper(k, r, ton, 0); const V = Math.max(1, L.length * .16 | 0); umriss(k, L.slice(offen ? V : 0), w, 0); umriss(k, R.slice(offen ? V : 0).reverse(), w, 0); if (!offen) umriss(k, [L[0], R[0]], w, 0); umriss(k, [L.at(-1), R.at(-1)], w, 0); if (ton < 1) innen(k, r, () => lasur(k, L.concat(q.filter((_, i) => i % Math.max(1, n / 9 | 0) === 0).reverse().map(a => [a[0], a[1]])), .16)); return r;
}
function hand(k, x, y, w, typ, s = 1, ton = 0) { an(k, x, y, s, () => {
  const f = p => koerper(k, p, ton, 1.8);
  if (typ === 'faust') { f([[-6, -11], [8, -12], [19, -7], [21, 3], [14, 12], [0, 12], [-9, 6]]); for (let i = 0; i < 3; i++) strich(k, [[17 - i * .6, -5 + i * 5], [9, -4 + i * 5]], 1.2, 'an'); strich(k, [[-2, -10], [8, -6], [12, -10]], 1.3); }
  else if (typ === 'finger') { f([[-6, -10], [8, -12], [16, -10], [38, -12], [42, -8], [38, -5], [18, -3], [20, 5], [12, 12], [-2, 11], [-9, 4]]); strich(k, [[17, 0], [8, 1]], 1.3, 'an'); strich(k, [[17, 6], [8, 6]], 1.2, 'an'); }
  else { f([[-6, -10], [6, -12], [14, -20], [19, -18], [16, -9], [32, -12], [38, -8], [40, -2], [38, 4], [32, 9], [14, 12], [-2, 11], [-9, 4]]); strich(k, [[37, -5], [18, -3]], 1.2, 'an'); strich(k, [[38, 1], [18, 2]], 1.2, 'an'); strich(k, [[34, 6], [17, 6]], 1.1, 'an'); }
}, 0, w); }
/* Ein Mensch. (0,0) ist die Kopfmitte. o wie bei tuKopf, dazu kleid, pose, sicht (halb, seite, hinten), beine: 'steht' | 'sitzt' | 'geht' | 'kniet', ding: was er hält */
function tuMensch(k, o) {
  const { g, w, kl = 0, sicht = 'halb' } = o, K = KLEID[o.kleid] || KLEID.anzug, dick = (g.dick || 0) * (1 - kl), s = (w ? 61 : 75) + dick * 14, t = (w ? 43 : 56) + dick * 26, h = (w ? 58 : 56) + dick * 20, hint = sicht === 'hinten', m = hint ? 0 : 5, bs = 1 - .36 * kl;
  const ton = K.ton, A = (HALTUNG[o.pose] || HALTUNG.haengt)(s), at = K.aermel ?? ton;
  k.save(); k.translate(0, 50 * (1 - bs)); k.scale(bs, bs); const M0 = MS; MS *= bs; if (o.neig) { k.translate(0, 262); k.rotate(o.neig * .5); k.translate(0, -262); }
  const lang = K.lang === 'rock' ? 0 : K.lang || 300, arm = (a, i) => { const [e, H_, typ] = a, x = i ? s - 20 : -s + 20, ss = w ? .84 : 1; glied(k, [[x, 106], [misch(x, e[0], .5) + (i ? 3 : -3), misch(106, e[1], .5)], e, [misch(e[0], H_[0], .82), misch(e[1], H_[1], .82)]], [36, 40, 33, 26].map(q => q * ss), at, 2, 1); const wi = Math.atan2(H_[1] - e[1], H_[0] - e[0]);
      if (at < 1) { strich(k, [[e[0] - 10, e[1] - 6], [e[0] + 2, e[1] - 1], [e[0] + 11, e[1] - 5]], 1.5); strich(k, [[e[0] - 8, e[1] + 4], [e[0] + 6, e[1] + 6]], 1.2); } else strich(k, [[x + (i ? -4 : 2), 108], [misch(x, e[0], .7), misch(108, e[1], .7)]], 2.4, 'spitz', 'rgba(241,233,215,.55)');
      if (typ) hand(k, H_[0], H_[1], wi, typ, ss, o.handschuh ? 1 : g.haut || 0); if (K.binde && !i) binde(k, misch(x, e[0], .55), misch(98, e[1], .55), Math.atan2(e[1] - 98, e[0] - x)); };
  if (o.beine) tuBeine(k, o, K, t, h);
  if (!A[1][3]) arm(A[1], 1);
  /* Hals */
  if (!hint) { const n = [[-23, 24], [-21, 60], [-30, 84], [24, 84], [15, 62], [15, 40]]; koerper(k, n, 0, 0); innen(k, n, () => { lasur(k, [[-34, 10], [-34, 90], [-8, 90], [2, 66], [18, 64], [22, 30]], .3); flaeche(k, [[-32, 20], [-30, 52], [-14, 48], [2, 57], [16, 53], [20, 36]], kl || w ? GR(.4) : SW); }); strich(k, [[-22, 34], [-20, 56], [-26, 76]], 2.2); strich(k, [[14, 48], [15, 62], [20, 76]], 1.7); } else koerper(k, [[-20, 16], [-20, 60], [-30, 84], [30, 84], [20, 60], [20, 16]], .2, 2);
  /* Rumpf */
  const u = lang || 300, taille = K.lang === 'rock' || K.art === 'rock' || K.art === 'offen' ? .9 : 1, flare = lang > 340 ? 18 : 2;
  const r = [[-18 + m, 64], [-s * .6, 77], [-s * .97, 99], [-s * .95, 140], [-t * taille - 4, 204], [-h - 2, 262], [-h - 4 - flare, u], [-h - 4 - flare, u], [h + 6 + flare, u], [h + 6 + flare, u], [h + 4, 262], [t * taille + 8 + dick * 16, 204], [s * .93, 140], [s * .93, 97], [s * .56, 76], [16 + m, 66]];
  koerper(k, r, ton, 2.3); if (K.lang === 'rock' && o.beine) rock(k, K, t, h, kl);
  innen(k, r, () => { if (ton < 1) { lasur(k, [[-s - 9, 70], [-s * .5, 90], [-t * .5, 170], [-t * .35, 240], [-h * .4, u], [-h - 40, u], [-s - 30, 200]], .2); lasur(k, [[-t, 196], [0, 214], [t + 8, 196], [t + 20, 226], [0, 232], [-t - 10, 224]], .1); } hint ? ruecken(k, K, s, t, u) : schnitt(k, K, o, s, t, h, m, u); });
  arm(A[0], 0); if (A[1][3]) arm(A[1], 1); if (o.ding) ding(k, o.ding, o.pose === 'haelt' ? 24 : A[1][1][0] + 16, o.pose === 'haelt' ? 190 : A[1][1][1] - 8);
  if (K.schal || o.schal) { const f = [[-28, 54], [-32, 72], [-10, 84], [18, 80], [26, 64], [18, 54], [0, 62]]; koerper(k, f, 0, 2.1); strich(k, [[-26, 64], [-6, 74], [20, 66]], 1.5); koerper(k, [[-4, 78], [-14, 110], [-10, 142], [6, 140], [10, 108], [10, 78]], 0, 2); strich(k, [[-2, 88], [-4, 130]], 1.3); }
  k.restore(); MS = M0; k.save(); if (o.neig) { const a = 262 * bs + 50 * (1 - bs); k.translate(0, a); k.rotate(o.neig * .5); k.translate(0, -a); } k.translate(-4, 53); k.rotate(o.nick || 0); k.translate(4, -44); (hint ? kopfHinten : sicht === 'seite' ? kopfSeite : tuKopf)(k, o); k.restore();
}
function knoepfe_(k, x, y0, y1, n, hell) { for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * i / (n - 1 || 1), p = rund(x, y, 4, 4, 7); flaeche(k, p, hell ? PAP : SW); if (hell) umriss(k, p, 1.2); } }
/* Was auf dem Rumpf liegt: Kragen, Revers, Knöpfe, Taschen */
function schnitt(k, K, o, s, t, h, m, u) {
  const x = m + 6, dk = K.ton >= .8, c = dk ? PAP : SW, fein = o.fein ?? 1, falte = () => { for (const [a, b] of [[[-s * .7, 130], [-s * .5, 176]], [[-t * .6, 186], [-t * .2, 206]], [[t * .8, 180], [t * .4, 204]]]) strich(k, [a, [misch(a[0], b[0], .5) - 3, misch(a[1], b[1], .5)], b], 1.6, 'spitz', dk ? 'rgba(241,233,215,.5)' : SW); };
  const revers = (tief, hemd = 1) => { if (hemd) { flaeche(k, [[x - 21, 62], [x - 21, 62], [x + 3, tief], [x + 3, tief], [x + 20, 62], [x + 20, 62]], PAP); strich(k, [[x - 20, 64], [x + 2, tief]], 1.6); strich(k, [[x + 19, 64], [x + 3, tief]], 1.6); koerper(k, [[x - 19, 60], [x - 14, 84], [x - 1, 74], [x - 6, 62]], 0, 1.5); koerper(k, [[x + 18, 60], [x + 12, 84], [x + 1, 74], [x + 6, 62]], 0, 1.5); } };
  const klappen = (tief, v) => { const f = p => { flaeche(k, p, dk ? SW : PAP); if (!dk) lasur(k, p, K.ton * .8); umriss(k, p, 1.7, 1, c); }; f([[x - 22, 64], [x - 38 - v, 100], [x - 34 - v, 116], [x - 24 - v, 114], [x + 2, tief + 4], [x + 2, tief + 4], [x - 10, 92]]); f([[x + 20, 64], [x + 33 + v, 98], [x + 30 + v, 114], [x + 22 + v, 112], [x + 4, tief + 4], [x + 4, tief + 4], [x + 11, 92]]); };
  switch (K.art) {
    case 'hemd': case 'schuerze': case 'nachthemd': { koerper(k, [[x - 20, 60], [x - 18, 86], [x - 1, 76], [x - 5, 62]], 0, 1.7); koerper(k, [[x + 18, 60], [x + 14, 86], [x + 2, 76], [x + 6, 62]], 0, 1.7); strich(k, [[x, 78], [x + 1, 160], [x, u]], 1.5, 'gleich'); falte(); if (K.art === 'hemd') for (const q of [-.5, .52]) strich(k, [[s * q, 74], [s * q * .9 + 3, 170], [s * q * .8 + 4, 262]], 7, 'gleich'); if (K.art === 'nachthemd') strichlage(k, -s, 90, s, 90, 0, 260, 13, .8, 'gleich');
      if (K.art === 'schuerze') { const a = [[x - 34, 112], [x - 34, 112], [x + 32, 112], [x + 32, 112], [x + 38, 190], [h + 10, 214], [h + 8, 420], [-h - 8, 420], [-h - 10, 214], [x - 40, 190]]; koerper(k, a, .5, 2); strich(k, [[x - 33, 113], [x - 24, 70]], 4, 'gleich'); strich(k, [[x + 31, 113], [x + 24, 70]], 4, 'gleich'); spritzer(k, 0, 200, 40, 10, 3); quader(k, x - 14, 214, 34, 30, .2, 1.6); } break; }
    case 'weste': { flaeche(k, [[-s - 4, 66], [-s * .62, 74], [-s * .58, 140], [-t - 14, 206], [-t - 30, 206], [-s - 20, 130]], PAP); flaeche(k, [[s + 6, 66], [s * .62, 74], [s * .62, 140], [t + 18, 206], [t + 34, 206], [s + 20, 130]], PAP); revers(140); knoepfe_(k, x + 4, 152, 226, 4, 1); strich(k, [[x + 6, 184], [x + 26, 196], [x + 40, 186]], 1.8, 'spitz', PAP); flaeche(k, [[-h - 10, 250], [h + 14, 246], [h + 14, 320], [-h - 12, 320]], GR(1)); strich(k, [[-s * .4, 100], [-s * .36, 190]], 1.6, 'spitz', 'rgba(241,233,215,.5)'); break; }
    case 'anzug': { revers(150); flaeche(k, [[x - 3, 76], [x + 5, 76], [x + 9, 136], [x + 3, 150], [x - 3, 136]]); klappen(150, 4); knoepfe_(k, x + 3, 172, 206, 2, dk); strich(k, [[x + 3, 156], [x + 5, u]], 1.5, 'gleich', c); falte(); if (fein && !dk) strich(k, [[t * .5, 150], [t * .8, 146]], 2); break; }
    case 'kittel': { koerper(k, [[x - 22, 60], [x - 24, 88], [x - 2, 78], [x - 4, 62]], K.ton, 1.8); koerper(k, [[x + 20, 60], [x + 18, 88], [x + 2, 78], [x + 6, 62]], K.ton, 1.8); strich(k, [[x, 78], [x + 2, u]], 1.7, 'gleich'); knoepfe_(k, x + 7, 100, 240, 5); quader(k, -s * .62, 128, 32, 30, .1, 1.6); falte(); if (o.kleid === 'drillich') quader(k, -s * .62 - 2, 100, 40, 17, 0, 1.4); if (o.kleid === 'lumpen') { quader(k, t * .1, 190, 26, 24, .3, 1.5); strichlage(k, t * .1, 188, t * .1 + 26, 188, 0, 6, 5, 1.2); } break; }
    case 'mantel': { revers(130); if (o.w) flaeche(k, [[x - 16, 64], [x + 2, 120], [x + 16, 64]], GR(.4)); klappen(168, 12); strich(k, [[x + 4, 170], [x + 6, u]], 1.8, 'gleich', c); knoepfe_(k, x - 14, 186, 256, 3, dk); knoepfe_(k, x + 22, 186, 256, 3, dk); if (!dk && K.ton > .3) strichlage(k, -s, 110, s, 100, 0, 150, 12, .8); falte(); break; }
    case 'leder': { const hell = 'rgba(241,233,215,.75)'; koerper(k, [[-26, 56], [-34, 82], [-16, 98], [2, 84], [-2, 70], [-14, 64]], 1, 0); umriss(k, [[-26, 56], [-34, 82], [-16, 98], [2, 84], [-2, 70], [-14, 64]], 2, 1, hell); umriss(k, [[24, 56], [32, 80], [20, 96], [4, 84], [8, 70]], 2, 1, hell); strich(k, [[x + 16, 96], [x + 22, 180], [x + 18, u]], 2, 'gleich', hell); knoepfe_(k, x + 10, 116, 226, 4, 1); knoepfe_(k, x - 22, 116, 226, 4, 1); trocken(k, [[-s * .72, 88], [-s * .8, 140], [-t * .9, 190]], 18, 1.6, hell); trocken(k, [[s * .66, 90], [s * .6, 150]], 12, 1.5, hell); strich(k, [[-t - 12, 236], [0, 246], [t + 14, 234]], 3, 'gleich', hell); break; }
    case 'pullover': { koerper(k, [[-24, 58], [-26, 76], [-4, 86], [20, 78], [22, 62], [0, 70]], .3, 1.8); strichlage(k, -22, 64, 20, 66, 0, 15, 11, 1.1); falte(); strichlage(k, -h, 286, h, 286, 0, 16, 18, 1.2); break; }
    case 'rock': case 'bluserus': { koerper(k, [[-24, 54], [-26, 76], [-2, 84], [20, 76], [20, 58], [0, 64]], K.ton + .1, 1.9); const kx = K.art === 'rock' ? x + 3 : x + 16; strich(k, [[kx - 7, 80], [kx - 6, 160], [kx - 6, u]], 1.6, 'gleich'); knoepfe_(k, kx, 98, 232, K.art === 'rock' ? 6 : 3, 1); quader(k, -s * .7, 122, 34, 32, K.ton * .5, 1.6); strich(k, [[-s * .7, 134], [-s * .7 + 17, 140], [-s * .7 + 34, 134]], 1.5); quader(k, s * .34, 120, 28, 30, K.ton * .5, 1.6); falte();
      strich(k, [[-t - 14, 224], [0, 232], [t + 16, 222]], 11, 'gleich'); quader(k, x - 6, 221, 18, 15, 0, 1.6); if (K.riemen) strich(k, [[-s * .6, 78], [0, 150], [t, 222]], 8, 'gleich'); if (K.achsel) for (const q of [-1, 1]) koerper(k, [[q * s * .5, 72], [q * s * .9, 84], [q * s * .9, 92], [q * s * .46, 80]], 0, 1.7); if (o.orden) { flaeche(k, [[kx - 24, 172], [kx - 18, 166], [kx - 12, 172], [kx - 18, 178]]); if (o.orden > 2) { an(k, x - 1, 88, 1, () => { flaeche(k, [[-7, -7], [0, -2], [7, -7], [2, 0], [7, 7], [0, 2], [-7, 7], [-2, 0]], SW); }); } } break; }
    case 'offen': { revers(136); flaeche(k, [[x - 3, 76], [x + 5, 76], [x + 8, 126], [x + 3, 138], [x - 3, 126]]); klappen(142, 6); if (K.adler || K.binde) for (const q of [-1, 1]) { const p = q < 0 ? [[x - 31, 84], [x - 20, 72], [x - 13, 84], [x - 24, 96]] : [[x + 28, 84], [x + 19, 72], [x + 13, 84], [x + 22, 96]]; koerper(k, p, 0, 1.4); } strich(k, [[x + 3, 146], [x + 4, u]], 1.5, 'gleich', c); knoepfe_(k, x + 10, 154, 212, 3, 1); quader(k, -s * .72, 128, 32, 32, 0 + K.ton * .5, 1.5); quader(k, s * .36, 126, 28, 30, K.ton * .5, 1.5); if (K.adler) adler(k, s * .36 + 12, 112, .9, o.jahr); if (K.fluegel) { strich(k, [[-s * .7, 116], [-s * .5, 112], [-s * .3, 116]], 4.4, 'spitz', dk ? PAP : SW); } strich(k, [[-t - 14, 226], [0, 234], [t + 16, 224]], 10, 'gleich'); if (K.riemen) strich(k, [[-s * .6, 78], [0, 150], [t, 222]], 7, 'gleich'); if (o.orden) flaeche(k, [[-s * .56 - 6, 176], [-s * .56, 170], [-s * .56 + 6, 176], [-s * .56, 182]]); if (o.orden > 2) flaeche(k, [[x - 5, 74], [x + 1, 78], [x + 7, 74], [x + 3, 80], [x + 7, 86], [x + 1, 82], [x - 5, 86], [x - 1, 80]]); falte(); break; }
    case 'matrose': { const f = p => { flaeche(k, p, PAP); lasur(k, p, .55); umriss(k, p, 1.8); }; f([[-20, 60], [-s * .7, 82], [-s * .6, 100], [x, 136], [x, 136], [s * .62, 98], [s * .62, 80], [18, 62], [x + 1, 116], [x + 1, 116]]); strich(k, [[-s * .56, 94], [x, 128], [s * .56, 92]], 1.4, 'gleich', PAP); flaeche(k, [[x, 130], [x - 14, 156], [x - 4, 152], [x + 2, 138], [x + 10, 154], [x + 16, 152], [x + 6, 130]]); falte(); break; }
    case 'kleid': case 'kuechen': { koerper(k, [[-22, 58], [-24, 76], [x, 88], [x + 1, 74], [-8, 66]], 0, 1.7); koerper(k, [[20, 60], [24, 76], [x + 3, 88], [x + 2, 74], [10, 66]], 0, 1.7); knoepfe_(k, x + 2, 100, 176, 4, dk || K.ton > .4); strich(k, [[-t - 8, 206], [0, 214], [t + 10, 204]], 4, 'gleich', c); if (K.art === 'kuechen') { const a = [[x - 26, 128], [x - 26, 128], [x + 28, 128], [x + 28, 128], [x + 32, 204], [h + 8, 222], [h + 6, 420], [-h - 2, 420], [-h - 4, 222], [x - 30, 204]]; koerper(k, a, 0, 2); strich(k, [[x - 25, 129], [x - 22, 78]], 4, 'gleich', PAP); strich(k, [[x + 27, 129], [x + 21, 78]], 4, 'gleich', PAP); strich(k, [[-t, 214], [0, 220], [t + 8, 212]], 1.8); } falte(); break; }
    case 'bluse': { koerper(k, [[-22, 52], [-23, 74], [0, 82], [18, 74], [18, 56], [0, 62]], 0, 1.8); flaeche(k, [[x - 2, 80], [x - 14, 90], [x - 4, 92], [x + 1, 86], [x + 12, 92], [x + 16, 88]]); strich(k, [[x + 1, 90], [x + 1, 204]], 1.4, 'gleich'); for (const q of [-18, -10, 12, 20]) strich(k, [[x + q, 92], [x + q * .8, 150], [x + q * .6, 200]], 1); flaeche(k, [[-t - 16, 204], [0, 212], [t + 18, 202], [t + 40, 330], [-t - 40, 330]]); falte(); break; }
    case 'schwester': { strichlage(k, -s, 90, s, 90, 0, 220, 16, .9, 'gleich'); koerper(k, [[-22, 54], [-22, 74], [0, 82], [19, 74], [18, 58], [0, 64]], 0, 1.8); flaeche(k, rund(x, 84, 5, 5, 7)); koerper(k, [[x - 28, 116], [x - 28, 116], [x + 30, 116], [x + 30, 116], [x + 34, 204], [h + 10, 220], [h + 8, 420], [-h - 4, 420], [-h - 6, 220], [x - 32, 204]], 0, 2); strich(k, [[x - 27, 117], [x - 22, 78]], 6, 'gleich', PAP); strich(k, [[x + 29, 117], [x + 22, 78]], 6, 'gleich', PAP); strich(k, [[-t, 212], [0, 218], [t + 8, 210]], 1.8); flaeche(k, [[x - 3, 134], [x + 4, 134], [x + 4, 141], [x + 11, 141], [x + 11, 148], [x + 4, 148], [x + 4, 155], [x - 3, 155], [x - 3, 148], [x - 10, 148], [x - 10, 141], [x - 3, 141]].flatMap(p => [p, p]), GR(.75)); break; }
    case 'haeftling': { for (let i = -5; i < 6; i++) strich(k, [[i * 17 + 4, 66], [i * 16, 170], [i * 15, 330]], 7.5, 'gleich', GR(.72)); koerper(k, [[-22, 60], [-22, 80], [x, 84], [18, 78], [18, 62], [x, 74]], .3, 1.8); quader(k, s * .1, 116, 40, 13, 0, 1.4); for (let i = 0; i < 4; i++) strich(k, [[s * .1 + 7 + i * 8, 119], [s * .1 + 6 + i * 8, 126]], 1.6); break; }
  }
}
function ruecken(k, K, s, t, u) { const c = K.ton >= .8 ? 'rgba(241,233,215,.55)' : SW; strich(k, [[0, 80], [2, 170], [0, u]], 1.4, 'gleich', c); for (const q of [-1, 1]) { strich(k, [[q * s * .5, 96], [q * s * .42, 130], [q * s * .5, 160]], 1.7, 'spitz', c); strich(k, [[q * t * .7, 190], [q * t * .3, 206]], 1.4, 'spitz', c); } koerper(k, [[-26, 58], [26, 58], [34, 76], [0, 84], [-34, 76]], K.ton >= 1 ? 1 : K.ton + .1, 1.8); if (K.art === 'rock' || K.art === 'offen') strich(k, [[-t - 14, 224], [0, 230], [t + 16, 224]], 9, 'gleich'); if (K.art === 'haeftling') for (let i = -5; i < 6; i++) strich(k, [[i * 17, 66], [i * 16, 330]], 7.5, 'gleich', GR(.72)); }
/* Zeichen der Zeit, dort wo sie getragen wurden: Adler auf der Brust, Binde am Arm */
function adler(k, x, y, s) { an(k, x, y, s, () => { strich(k, [[-15, -4], [-6, -6], [0, -3]], 3.4, 'ab', PAP); strich(k, [[0, -3], [6, -6], [15, -4]], 3.4, 'an', PAP); flaeche(k, rund(0, 4, 4.6, 4.6, 8), PAP); hakenkreuz(k, 0, 4, 2.7); }); }
function hakenkreuz(k, x, y, r) { an(k, x, y, 1, () => { k.strokeStyle = SW; k.lineWidth = Math.max(.7 / MS, r * .42); k.beginPath(); for (let i = 0; i < 4; i++) { const c = [1, 0, -1, 0][i], s = [0, 1, 0, -1][i]; k.moveTo(0, 0); k.lineTo(c * r, s * r); k.lineTo((c - s) * r, (s + c) * r); } k.stroke(); }, 0, .785); }
function binde(k, x, y, w) { an(k, x, y, 1, () => { quader(k, -13, -21, 26, 42, .72, 1.6); const p = rund(0, 0, 11.5, 11.5, 10); flaeche(k, p, PAP); hakenkreuz(k, 0, 0, 5.6); }, 0, w); }
function rock(k, K, t, h, kl) { const l = K.saum || (kl ? 440 : 520), p = [[-t - 6, 206], [t + 10, 206], [h + 18, 300], [h + 34, l], [h + 34, l], [-h - 30, l], [-h - 30, l], [-h - 14, 300]]; koerper(k, p, K.ton >= .8 || K.art === 'bluse' ? 1 : K.ton, 2.3); if (K.ton < .8 && K.art !== 'bluse') innen(k, p, () => { lasur(k, [[-t - 10, 206], [-10, 206], [-20, l], [-h - 60, l]], .18); for (let i = -2; i < 4; i++) strich(k, [[i * 14, 220], [i * 22, 340], [i * 25, l]], 1.7); }); if (K.art === 'kuechen' || K.art === 'schwester') { koerper(k, [[-t + 4, 208], [t + 4, 208], [h + 12, 300], [h + 14, l - 40], [-h - 4, l - 40], [-h, 300]], 0, 2); strich(k, [[4, 230], [8, l - 50]], 1.4); } }
function tuBeine(k, o, K, t, h) {
  const st = o.beine, hose = K.ton >= .8 && K.art !== 'leder' && K.art !== 'weste' ? 1 : ['rock', 'offen', 'leder', 'bluserus'].includes(K.art) ? .34 : K.art === 'haeftling' ? .2 : .62, stief = ['rock', 'offen', 'leder', 'bluserus'].includes(K.art), kurz = o.kl > .45 && !o.w;
  const fuss = (x, y, r = 0) => an(k, x, y, 1, () => koerper(k, [[-14, -16], [10, -16], [30, 0], [38, 10], [-16, 10]], 1, 1.6), 0, r);
  const B_ = st === 'sitzt' ? [[[h * .5, 268], [92, 270], [96, 410]], [[h * .5 - 14, 276], [74, 284], [70, 430]]] : st === 'geht' ? [[[h * .4, 280], [58, 440], [74, 596]], [[-h * .4, 280], [-26, 440], [-84, 580]]] : st === 'kniet' ? [[[h * .4, 280], [80, 340], [72, 470]], [[-h * .4, 280], [-10, 450], [-110, 470]]] : [[[h * .48, 280], [h * .54, 440], [h * .52, 598]], [[-h * .42, 280], [-h * .5, 440], [-h * .54, 600]]];
  for (const [a, b, c] of B_) { fuss(c[0], c[1], st === 'kniet' && c[0] < 0 ? 1.2 : 0); if (o.w || kurz) { glied(k, [b, [misch(b[0], c[0], .4), misch(b[1], c[1], .4)], c], [28, 27, 18], 0, 1.8); if (kurz) glied(k, [a, [misch(a[0], b[0], .5), misch(a[1], b[1], .5)], b], [54, 48, 42], hose); } else { glied(k, [a, [misch(a[0], b[0], .5), misch(a[1], b[1], .5)], b, [misch(b[0], c[0], .5), misch(b[1], c[1], .5)], c], stief ? [56, 56, 40, 30, 24] : [54, 48, 42, 38, 36], hose); if (stief) glied(k, [[misch(b[0], c[0], .06), misch(b[1], c[1], .06)], [misch(b[0], c[0], .5), misch(b[1], c[1], .5)], c], [40, 38, 28], 1); } }
}
/* Was jemand hält */
function ding(k, d, x, y) { an(k, x, y, 1, () => { switch (d) {
  case 'brief': eck(k, [[-22, -30], [26, -36], [30, 10], [-18, 16]], 0, 1.8); for (let i = 0; i < 5; i++) strich(k, [[-14, -20 + i * 7], [20, -24 + i * 7]], 1.2, 'gleich'); break;
  case 'umschlag': eck(k, [[-26, -16], [28, -20], [30, 14], [-24, 18]], .1, 1.8); strich(k, [[-26, -16], [3, 4], [28, -20]], 1.5); break;
  case 'zeitung': eck(k, [[-40, -44], [44, -50], [48, 22], [-36, 28]], .08, 2); eck(k, [[-34, -36], [38, -42], [38, -32], [-34, -26]], 1, 0); for (let i = 0; i < 5; i++) for (const q of [0, 26, 52]) strich(k, [[-33 + q, -18 + i * 9], [-13 + q, -19.4 + i * 9]], 1.3, 'gleich'); break;
  case 'eis': koerper(k, [[-9, -16], [11, -18], [3, 22], [-1, 22]], .35, 2); koerper(k, [[-14, -16], [-15, -30], [-4, -42], [10, -40], [16, -28], [14, -16]], 0, 2.2); strich(k, [[-4, 22], [-6, 34], [-5, 42]], 2.4, 'spitz'); break; case 'faehnchen': strich(k, [[-4, 24], [2, -20], [6, -66]], 3, 'gleich'); koerper(k, [[6, -66], [30, -70], [54, -62], [52, -34], [28, -40], [3, -36]], 1, 2); flaeche(k, [[20, -58], [30, -62], [39, -56], [39, -48], [30, -43], [20, -48]], HL); strich(k, [[25, -57], [35, -47]], 2.4, 'gleich'); strich(k, [[35, -57], [25, -47]], 2.4, 'gleich'); break; case 'hut': koerper(k, [[-34, 6], [-20, -2], [-18, -22], [14, -24], [20, -4], [36, 2], [10, 14], [-20, 14]], 1, 2); break; case 'schluessel': strich(k, [[-6, 20], [10, -20], [16, -34]], 7, 'gleich'); koerper(k, [[8, -36], [14, -50], [20, -40], [28, -48], [26, -32], [16, -28]], 1, 0); break;
  case 'kanne': koerper(k, [[-22, -20], [22, -20], [22, -20], [24, 44], [24, 44], [-24, 44], [-24, 44], [-22, -20]], .5, 2.2); strich(k, [[-14, -20], [0, -38], [14, -20]], 4, 'gleich'); break; case 'lampe': koerper(k, [[-10, -16], [10, -16], [14, 16], [-14, 16]], 0, 2); strich(k, [[-10, -16], [0, -36], [10, -16]], 2, 'gleich'); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; strich(k, [[Math.cos(a) * 22, Math.sin(a) * 24], [Math.cos(a) * 44, Math.sin(a) * 46]], 1.6, 'an'); } break;
  case 'glas': koerper(k, [[-9, -18], [9, -18], [7, 12], [-7, 12]], .1, 1.8); break; case 'spritze': strich(k, [[-20, 6], [14, -14]], 7, 'gleich'); strich(k, [[14, -14], [34, -26]], 1.6, 'gleich'); break; case 'koffer': koerper(k, [[-46, 0], [-46, 0], [46, 0], [46, 0], [46, 60], [46, 60], [-46, 60], [-46, 60]], .55, 2.2); strich(k, [[-12, 0], [0, -14], [12, 0]], 4, 'gleich'); strich(k, [[-20, 0], [-20, 60]], 3, 'gleich'); strich(k, [[20, 0], [20, 60]], 3, 'gleich'); break;
  case 'kamera': quader(k, -20, -16, 40, 30, 1, 2); koerper(k, rund(4, 0, 10, 10), 0, 2); break; case 'schere': strich(k, [[-14, 14], [20, -26]], 3.4, 'an'); strich(k, [[2, 18], [8, -30]], 3.4, 'an'); break; case 'gewehr': strich(k, [[-30, 60], [10, -10], [40, -90]], 9, 'an'); break; case 'buch': eck(k, [[-30, -20], [0, -14], [30, -20], [30, 18], [0, 24], [-30, 18]], .05, 2); strich(k, [[0, -14], [0, 24]], 2); break; case 'kerze': strich(k, [[0, 20], [0, -14]], 9, 'gleich', PAP); break;
  case 'stock': strich(k, [[-20, -4], [-10, -16], [4, -12], [6, 6], [10, 160], [14, 320]], 7, 'gleich'); break; case 'flasche': koerper(k, [[-20, -14], [-8, -24], [10, -24], [22, -12], [24, 14], [12, 28], [-12, 28], [-24, 12]], .62, 2.2); quader(k, -5, -36, 12, 13, 1, 1.6); strich(k, [[-20, -8], [0, -14], [22, -6]], 2.4, 'gleich'); strich(k, [[1, -14], [1, 26]], 2.4, 'gleich'); strich(k, [[-14, 14], [-6, 20]], 1.6, 'an'); break;
  case 'handschuh': koerper(k, [[-12, 24], [-15, 2], [-28, -10], [-24, -18], [-12, -10], [-12, -32], [-5, -34], [-3, -14], [0, -38], [7, -38], [8, -14], [13, -34], [19, -32], [17, -10], [23, -22], [28, -19], [22, 6], [18, 24]], .7, 2); strich(k, [[-13, 16], [20, 16]], 1.6, 'gleich', PAP); break;
  case 'pinsel': strich(k, [[-10, 20], [16, -40]], 4, 'an'); break; case 'propeller': koerper(k, [[-10, 60], [-24, 0], [-8, -70], [10, -74], [8, 0], [6, 62]], .4, 2.2); break; case 'eimer': strich(k, [[-20, 22], [-8, -10], [10, -10], [22, 22]], 2, 'gleich'); koerper(k, [[-24, 22], [24, 22], [24, 22], [17, 66], [17, 66], [-17, 66], [-17, 66], [-24, 22]], .4, 2.2); strich(k, [[-22, 34], [22, 34]], 1.4, 'gleich'); break; case 'geige': koerper(k, [[-20, 40], [-26, 14], [-14, 0], [-22, -20], [-6, -34], [12, -24], [8, -4], [20, 10], [14, 36], [0, 46]], .5, 2.2); strich(k, [[2, -30], [14, -84]], 6, 'gleich'); break;
} }); }
/* ===== TUSCHE: Schauplätze =====
   Jeder Ort zeichnet den Hintergrund in ein Bild von w × h Punkten, von hinten nach vorn. t: { nacht, abend, regen, schnee, jahr }.
   Leute stehen davor; was vor ihnen liegen soll (Tisch, Zaun, Reling), zeichnet VORN. */
const HL = 'rgba(241,233,215,.8)';
function himmel(k, w, h, t) {
  if (t.nacht) { k.fillStyle = SW; k.fillRect(0, 0, w, h); if (t.mond !== 0) { const x = t.mond || w * .78; flaeche(k, rund(x, h * .2, 13, 13, 12), PAP); } for (let i = 0; i < 26; i++) { k.fillStyle = PAP; k.globalAlpha = .3 + RR() * .6; k.fillRect(RR() * w, RR() * h * .8, 1.1, 1.1); } k.globalAlpha = 1; for (let i = 0; i < 5; i++) trocken(k, [[-10, h * (.78 + i * .06)], [w * .5, h * (.76 + i * .06)], [w + 10, h * (.79 + i * .06)]], 9, 1.5, 'rgba(241,233,215,.45)', 5); return; }
  if (t.abend || t.regen || t.rauch) { for (let i = 0; i < 6; i++) lasur(k, [[-20, -20], [w + 20, -20], [w + 20, h * (.14 + i * .12)], [w * .6, h * (.1 + i * .13)], [w * .3, h * (.16 + i * .12)], [-20, h * (.12 + i * .13)]], .1); }
  else { lasur(k, [[-20, -20], [w + 20, -20], [w + 20, h * .2], [w * .7, h * .12], [w * .4, h * .24], [-20, h * .14]], .12); for (let i = 0; i < 3; i++) wolke(k, w * (.18 + i * .33 + RR() * .1), h * (.2 + RR() * .28), w * (.09 + RR() * .06)); }
}
function wolke(k, x, y, r) { const p = [[x - r * 1.5, y + r * .28], [x - r, y - r * .1], [x - r * .4, y - r * .5], [x + r * .2, y - r * .38], [x + r * .8, y - r * .3], [x + r * 1.5, y + r * .2], [x + r * .6, y + r * .34], [x - r * .5, y + r * .36]]; flaeche(k, p, PAP); lasur(k, [[x - r * 1.4, y + r * .28], [x - r * .4, y + r * .05], [x + r * .5, y + r * .12], [x + r * 1.4, y + r * .22], [x, y + r * .4]], .16); umriss(k, p.slice(1, 5), 1.2, 0); }
const wetter = (k, w, h, t) => { if (t.regen) for (let i = 0; i < 60; i++) { const x = RR() * (w + 40), y = RR() * h, l = 10 + RR() * 18; strich(k, [[x, y], [x - l * .3, y + l]], .9, 'an', RR() < .4 ? PAP : SW); } if (t.schnee) { k.fillStyle = PAP; for (let i = 0; i < 130; i++) { k.beginPath(); k.arc(RR() * w, RR() * h, .7 + RR() * 1.7, 0, 7); k.fill(); } } };
function wiese(k, w, h, y, t, a = .14) { if (t.nacht) { k.fillStyle = SW; k.fillRect(0, y, w, h - y); strich(k, [[0, y], [w * .5, y - 1], [w, y]], 1.6, 'gleich', HL); for (let i = 0; i < 26; i++) { const Y = y + 5 + RR() * (h - y), x = RR() * w; strich(k, [[x, Y], [x + 12 + RR() * 24, Y - 1]], 1, 'spitz', 'rgba(241,233,215,.45)'); } return; }
  k.fillStyle = PAP; k.fillRect(0, y, w, h - y); if (!t.schnee) toene(k, 0, y, w, h - y, a); lasur(k, [[-10, h + 10], [-10, y + (h - y) * .5], [w * .4, y + (h - y) * .7], [w + 10, y + (h - y) * .4], [w + 10, h + 10]], a); linie(k, -2, y, w + 2, y, 1.7); for (let i = 0; i < 30; i++) { const q = RR(), Y = y + 4 + q * q * (h - y), x = RR() * w, l = 5 + (Y - y) * .28; strich(k, [[x, Y], [x + l, Y - 1]], .8 + (Y - y) * .012, 'spitz'); if (!t.schnee && RR() < .35) strichlage(k, x, Y, x + l * .6, Y, 1.5, -4 - (Y - y) * .05, 3, 1, 'an'); } }
function tuBaum(k, x, y, h, art = 'laub', c = SW) {
  if (art === 'kahl' || art === 'stumpf') { const f = (x0, y0, a, l, b, n) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; strich(k, [[x0, y0], [(x0 + x1) / 2 + (RR() - .5) * l * .16, (y0 + y1) / 2], [x1, y1]], b, 'an', c); if (n) for (let i = 0; i < 2 + (RR() < .4); i++) f(misch(x0, x1, .55 + RR() * .4), misch(y0, y1, .55 + RR() * .4), a + (RR() - .5) * 1.7, l * .62, b * .55, n - 1); }; f(x, y, -1.57 + (RR() - .5) * .2, h * .55, h * .075, art === 'kahl' ? 3 : 1); return; }
  strich(k, [[x, y], [x + h * .01, y - h * .5], [x, y - h * .8]], h * .06, 'an', c);
  if (art === 'pappel') { flaeche(k, [[x, y - h], [x + h * .1, y - h * .6], [x + h * .08, y - h * .2], [x, y - h * .12], [x - h * .09, y - h * .2], [x - h * .1, y - h * .6]], c); strichlage(k, x - h * .06, y - h * .3, x - h * .02, y - h * .9, h * .05, -h * .08, 6, 1.2, 'spitz', PAP); }
  else if (art === 'kiefer') for (let i = 0; i < 5; i++) { const Y = y - h * (.35 + i * .15), b = h * .24 * (1 - i * .17); strich(k, [[x - b, Y + b * .3], [x, Y - b * .2], [x + b, Y + b * .3]], h * .11 * (1 - i * .12), 'spitz', c); }
  else if (art === 'birke') { strich(k, [[x, y], [x + h * .02, y - h * .5], [x - h * .01, y - h]], h * .05 + 2, 'an'); strich(k, [[x, y], [x + h * .02, y - h * .5], [x - h * .01, y - h]], h * .05, 'an', PAP); for (let i = 0; i < 7; i++) { const Y = y - h * (.06 + i * .12); strich(k, [[x - h * .02, Y], [x + h * .018, Y - 1]], 2, 'an'); } for (let i = 0; i < 8; i++) { const Y = y - h * (.5 + RR() * .5); strich(k, [[x, Y], [x + (RR() - .5) * h * .3, Y - h * .05], [x + (RR() - .5) * h * .5, Y + h * .08]], 1.1, 'an'); } }
  else if (art === 'palme') { strich(k, [[x, y], [x + h * .08, y - h * .5], [x + h * .05, y - h]], h * .05, 'gleich', c); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; strich(k, [[x + h * .05, y - h], [x + h * .05 + Math.cos(a) * h * .22, y - h + Math.sin(a) * h * .09 - h * .07], [x + h * .05 + Math.cos(a) * h * .38, y - h + Math.sin(a) * h * .16 + h * .08]], h * .05, 'spitz', c); } }
  else { const p = Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283, r = h * (.26 + RR() * .07); return [x + Math.cos(a) * r, y - h * .68 + Math.sin(a) * r * .95]; }); if (c !== SW) flaeche(k, p, c); else { koerper(k, p, .3, 1.8); innen(k, p, () => { flaeche(k, [[x - h * .4, y - h * .7], [x - h * .1, y - h * .62], [x + h * .1, y - h * .5], [x + h * .1, y - h * .3], [x - h * .4, y - h * .3]]); for (let i = 0; i < 14; i++) { const a = RR() * 6.28, r = RR() * h * .24; strich(k, [[x + Math.cos(a) * r, y - h * .7 + Math.sin(a) * r], [x + Math.cos(a) * r + 5, y - h * .7 + Math.sin(a) * r - 3], [x + Math.cos(a) * r + 9, y - h * .7 + Math.sin(a) * r + 1]], 1.4); } }); } }
}
/* Haus: Front mit Fenstern, Dach; art: miets (Berlin), dorf, ruine, block */
const ZU_ = 'rgba(241,233,215,.13)'; // Verdunkelung, 1939 bis 1945: kein Fenster und keine Laterne brennt
function tuHaus(k, x, y, w, h, t, art = 'miets', ton = .18) {
  const n = t.nacht; if (art === 'dorf') { const d = h * .5; quader(k, x, y - h, w, h, n ? 1 : ton, 1.7); eck(k, [[x - 5, y - h], [x + w * .5, y - h - d], [x + w + 5, y - h]], n ? 1 : .55, 1.8); for (let i = 0; i < Math.max(1, w / 26 | 0); i++) { const X = x + 9 + i * 24; quader(k, X, y - h * .72, 10, h * .34, n && RR() < .6 ? null : 1, n ? 0 : 1.2); if (n) { k.fillStyle = t.dunkel ? ZU_ : HL; k.fillRect(X, y - h * .72, 9, h * .3); } } if (t.schnee) flaeche(k, [[x - 6, y - h], [x + w * .5, y - h - d - 3], [x + w + 6, y - h], [x + w * .5, y - h - d + 8]], PAP); return; }
  if (art === 'ruine') { const p = [[x, y], [x, y - h * (.6 + RR() * .4)], [x + w * .2, y - h * (.8 + RR() * .2)], [x + w * .3, y - h * (.4 + RR() * .3)], [x + w * .55, y - h * (.35 + RR() * .3)], [x + w * .7, y - h * (.7 + RR() * .3)], [x + w, y - h * (.5 + RR() * .5)], [x + w, y]]; eck(k, p, n ? 1 : .45, 1.8); k.save(); zug(k, p); k.closePath(); k.clip(); for (let Y = y - h + 10; Y < y - 14; Y += 24) for (let X = x + 6; X < x + w - 8; X += 17) quader(k, X, Y, 9, 14, null, 0), k.fillStyle = n ? HL : SW, k.fillRect(X, Y, 9, 14); if (!n) strichlage(k, x, y - h * .5, x + w, y - h * .3, -6, 30, w / 5 | 0, 1); k.restore(); for (let i = 0; i < w / 7; i++) { const X = x + RR() * w; quader(k, X, y - 3 - RR() * 8, 5 + RR() * 8, 6 + RR() * 6, n ? 1 : .3, 1); } return; }
  quader(k, x, y - h, w, h, n ? 1 : ton, 1.8); if (n) { umriss(k, [[x, y], [x, y - h], [x + w, y - h], [x + w, y]].flatMap(p => [p, p]), 1.2, 0, HL); }
  if (!n) { toene(k, x, y - h, w * .22, h, .14); quader(k, x - 3, y - h - 6, w + 6, 7, .4, 1.4); } const cols = Math.max(2, Math.round(w / 21)), reihen = Math.max(2, Math.round(h / 30));
  for (let j = 0; j < reihen; j++) for (let i = 0; i < cols; i++) { const X = x + (i + .5) * w / cols - 4.5, Y = y - h + 9 + j * (h - 12) / reihen; if (n) { const a = RR() < .28; if (a || t.dunkel) { k.fillStyle = t.dunkel ? ZU_ : HL; k.fillRect(X, Y, 8, 13); } } else { k.fillStyle = GR(.85); k.fillRect(X, Y, 9, 14); k.fillStyle = PAP; k.fillRect(X + 4, Y, 1, 14); k.fillRect(X, Y + 5, 9, 1); if (art === 'miets') { linie(k, X - 2, Y + 16, X + 11, Y + 16, 1.4); if (j === 0) linie(k, X - 2, Y - 3, X + 11, Y - 3, 1.6); } } }
}
const eckig_ = (x, y, b, h) => [[x, y], [x, y], [x + b, y], [x + b, y], [x + b, y + h], [x + b, y + h], [x, y + h], [x, y + h]];
function wand(k, w, h, ton = .14, licht = [.7, .3]) { toene(k, 0, 0, w, h, ton); for (let i = 0; i < 3; i++) { const r = w * (.72 - i * .16), p = rund(w * licht[0], h * licht[1], r, r * .62, 12), g_ = new Path2D(); g_.rect(-5, -5, w + 10, h + 10); p.forEach((q, j) => j ? g_.lineTo(q[0], q[1]) : g_.moveTo(q[0], q[1])); g_.closePath(); k.fillStyle = GR(.11); k.fill(g_, 'evenodd'); } }
function dielen(k, w, h, y, ton = .3) { toene(k, 0, y, w, h - y, ton); linie(k, 0, y, w, y, 2); for (let i = -4; i < 9; i++) linie(k, w * .5 + (i - 2) * w * .1, y, w * .5 + (i - 2) * w * .3, h, 1); }
function tuFenster(k, x, y, w, h, t, kreuz = 1) { quader(k, x - 5, y - 5, w + 10, h + 10, .12, 1.8); k.fillStyle = t.nacht ? SW : PAP; k.fillRect(x, y, w, h); if (!t.nacht && t.aus !== 0) { toene(k, x, y + h * .62, w, h * .38, .2); for (let i = 0; i < 3; i++) quader(k, x + i * w / 3, y + h * (.5 + RR() * .2), w / 3, h * .5, .3, .8); k.fillStyle = PAP; } quader(k, x, y, w, h, null, 1.8); if (kreuz) { linie(k, x + w / 2, y, x + w / 2, y + h, 2.6); linie(k, x, y + h * .34, x + w, y + h * .34, 2.4); } }
/* Lichtkegel in dunklen Räumen */
const kegel = (k, x, y, b, u, a = .85) => { const q = k.createLinearGradient(0, y, 0, u); q.addColorStop(0, `rgba(241,233,215,${a})`); q.addColorStop(1, `rgba(241,233,215,${a * .25})`); k.fillStyle = q; k.beginPath(); k.moveTo(x - 7, y); k.lineTo(x + 7, y); k.lineTo(x + b, u); k.lineTo(x - b, u); k.fill(); };
function lampe(k, x, y, l = y, licht = 0) { linie(k, x, y - l, x, y - 12, 1.3); if (licht) kegel(k, x, y, licht, y + licht * 1.5, .5); flaeche(k, [[x - 4, y - 14], [x + 4, y - 14], [x + 20, y], [x + 20, y], [x - 20, y], [x - 20, y]]); flaeche(k, rund(x, y + 2, 7, 4, 8), PAP); umriss(k, rund(x, y + 2, 7, 4, 8), 1.2); }
function menge(k, x0, x1, y, h, n, jahr = 1910, dunkel = 1) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + RR() * .8) / n, H_ = h * (.85 + RR() * .3), Y = y + RR() * h * .22, c = dunkel ? SW : GR(.55); flaeche(k, [[x - H_ * .2, Y], [x - H_ * .2, Y - H_ * .5], [x - H_ * .1, Y - H_ * .66], [x + H_ * .1, Y - H_ * .66], [x + H_ * .2, Y - H_ * .5], [x + H_ * .2, Y]], c); const f = rund(x, Y - H_ * .78, H_ * .11, H_ * .13, 7); flaeche(k, f, dunkel && RR() < .5 ? PAP : c); if (RR() < .75) { const z = RR(); if (jahr < 1925 && z < .3) flaeche(k, [[x - H_ * .1, Y - H_ * .84], [x - H_ * .09, Y - H_ * 1.1], [x + H_ * .09, Y - H_ * 1.1], [x + H_ * .1, Y - H_ * .84]].flatMap(p => [p, p]), c), strich(k, [[x - H_ * .18, Y - H_ * .85], [x + H_ * .18, Y - H_ * .85]], H_ * .06, 'gleich', c); else flaeche(k, [[x - H_ * .14, Y - H_ * .82], [x - H_ * .08, Y - H_ * .95], [x + H_ * .08, Y - H_ * .95], [x + H_ * .17, Y - H_ * .82]], c); } } }
const zaun = (k, w, y, h, a = 0) => { for (let x = -4; x < w; x += 9 + RR() * 1.5) { const H_ = h * (.92 + RR() * .12); eck(k, [[x, y], [x, y - H_ + 4], [x + 3.5, y - H_], [x + 7, y - H_ + 4], [x + 7, y]], a || .1 + RR() * .2, 1.2); } linie(k, 0, y - h * .3, w, y - h * .3, 2.6); linie(k, 0, y - h * .72, w, y - h * .72, 2.6); };
const stachel = (k, w, y, h, n = 4) => { for (let i = 0; i <= n; i++) { const x = i * w / n + (RR() - .5) * 6; strich(k, [[x, y], [x + 1, y - h], [x + 7, y - h - 8]], 4, 'gleich'); } for (let j = 0; j < 5; j++) { const Y = y - h * (.16 + j * .2); strich(k, [[-4, Y], [w * .33, Y + 2], [w * .66, Y - 1], [w + 4, Y + 1]], 1.1, 'gleich'); for (let x = 6; x < w; x += 15) strich(k, [[x - 2.6, Y - 3], [x + 2.6, Y + 3.4]], 1.3), strich(k, [[x + 2.6, Y - 3], [x - 2.6, Y + 3.4]], 1.3); } };
function schuppen(k, x, y, w, h, t, offen = 1) { const n = t.nacht; eck(k, [[x, y], [x, y - h * .62], [x + w * .5, y - h], [x + w, y - h * .62], [x + w, y]], n ? 1 : .26, 1.8); if (n) umriss(k, [[x, y - h * .62], [x + w * .5, y - h], [x + w, y - h * .62]], 1.3, 0, HL); for (let i = 1; i < w / 9; i++) linie(k, x + i * 9, y, x + i * 9, y - h * (.62 + .38 * (1 - Math.abs(i * 9 / w - .5) * 2)) + 2, .7, 'gleich', n ? GR(.2) : GR(.7)); if (offen) { k.fillStyle = SW; k.fillRect(x + w * .14, y - h * .52, w * .72, h * .52); } }
function regal(k, x, y, w, h, n, voll = 1) { quader(k, x, y, w, h, .5, 1.8); for (let j = 0; j < n; j++) { const Y = y + (j + 1) * h / n; if (voll) for (let X = x + 3; X < x + w - 7;) { const b = 4 + RR() * 6, H_ = h / n * (.6 + RR() * .28); quader(k, X, Y - H_, b, H_, RR() < .3 ? .7 : RR() * .3, .9); X += b + .6; } linie(k, x, Y, x + w, Y, 2.2); } }
/* Der Horizont, an dem etwas brennt */
const glut = (k, w, y) => { for (let i = 0; i < 4; i++) { const x = w * (.12 + i * .25 + RR() * .08); rauch(k, [x, y], [x + 26 + RR() * 30, -10], 24); } };
const ORTE = {
  werkstatt(k, w, h, t) { wand(k, w, h, .2, [.24, .34]); tuFenster(k, w * .1, h * .14, w * .24, h * .36, t); for (let i = 0; i < 9; i++) { const x = w * (.42 + i * .034), l = h * (.06 + RR() * .1); strich(k, [[x, h * .16], [x, h * .16 + l], [x + (i % 3 - 1) * 3, h * .16 + l + 6]], 2.6 + i % 3, 'gleich'); } linie(k, w * .4, h * .15, w * .74, h * .15, 3); dielen(k, w, h, h * .82); motor(k, w * .86, h * .52, h * .0021 * 100); quader(k, w * .02, h * .62, w * .62, h * .05, .5, 2); quader(k, w * .06, h * .67, w * .03, h * .3, .6, 1.6); quader(k, w * .56, h * .67, w * .03, h * .3, .6, 1.6); for (let i = 0; i < 6; i++) quader(k, w * (.08 + i * .08), h * .62 - 9 - RR() * 6, 7 + RR() * 12, 9 + RR() * 6, RR() < .5 ? 1 : .3, 1.3); lampe(k, w * .55, h * .13, h * .13); },
  flugplatz(k, w, h, t) { himmel(k, w, h * .62, t); const y = h * .62; for (let i = 0; i < 5; i++) tuBaum(k, w * (.03 + i * .035), y + 1, h * (.16 + RR() * .06), t.nacht ? 'pappel' : 'kiefer'); if (t.jahr < 1920) for (let i = 0; i < 4; i++) schuppen(k, w * (.24 + i * .185), y + 2, w * .165, h * .2, t, i !== 1); else if (t.jahr < 1950) { quader(k, w * .2, y - h * .2, w * .5, h * .2, t.nacht ? 1 : .24, 1.8); eck(k, [[w * .18, y - h * .2], [w * .45, y - h * .27], [w * .72, y - h * .2]], .5, 1.8); k.fillStyle = SW; k.fillRect(w * .25, y - h * .15, w * .4, h * .15); quader(k, w * .76, y - h * .3, w * .1, h * .3, .2, 1.7); quader(k, w * .75, y - h * .35, w * .12, h * .06, .6, 1.7); } wiese(k, w, h, y, t); if (t.jahr < 1935) { strich(k, [[w * .93, y + 8], [w * .93, y - h * .26]], 2.4, 'gleich', t.nacht ? HL : SW); eck(k, [[w * .93, y - h * .26], [w * .99, y - h * .24], [w * 1.02, y - h * .17], [w * .93, y - h * .19]], .4, 1.5); } },
  tribuene(k, w, h, t) { himmel(k, w, h * .5, t); const y = h * .66; eck(k, [[-5, y], [-5, h * .24], [w * .46, h * .36], [w * .46, y]], .3, 1.8); for (let j = 0; j < 4; j++) menge(k, 0, w * .45, h * (.36 + j * .085), h * .085, 17, t.jahr, j % 2); eck(k, [[-8, h * .14], [w * .5, h * .28], [w * .5, h * .32], [-8, h * .2]], 1, 1.6); for (const x of [.1, .28, .45]) linie(k, w * x, h * (.17 + x * .26), w * x, y, 3); for (let i = 0; i < 7; i++) { const x = w * (.03 + i * .07), Y = h * (.13 + i * .026); linie(k, x, Y, x, Y - h * .1, 1.4); eck(k, [[x, Y - h * .1], [x + 13, Y - h * .085], [x, Y - h * .05]], i % 2 ? 1 : .2, 1.1); } wiese(k, w, h, y, t); zaun(k, w * .5, y + 10, h * .1); },
  menge(k, w, h, t) { himmel(k, w, h * .5, t); for (let j = 0; j < 4; j++) menge(k, -5, w + 5, h * (.5 + j * .13), h * (.17 + j * .035), 19 - j * 3, t.jahr, j !== 1); },
  moor(k, w, h, t) { himmel(k, w, h * .5, t); for (let i = 0; i < 8; i++) tuBaum(k, w * (i / 7) + (RR() - .5) * 20, h * .5, h * (.2 + RR() * .16), i % 3 ? 'birke' : 'kiefer'); wiese(k, w, h, h * .5, t, .2); for (let i = 0; i < 5; i++) { const x = w * RR(), y = h * (.58 + RR() * .36), r = w * (.08 + RR() * .1); flaeche(k, rund(x, y, r, r * .16, 10)); strich(k, [[x - r * .6, y - 1], [x + r * .5, y - 2]], 1.6, 'spitz', PAP); } for (let i = 0; i < 9; i++) { const x = w * RR(), y = h * (.62 + RR() * .4); strichlage(k, x, y, x + 16, y, 2, -22 - RR() * 14, 8, 1.6); } },
  huegel(k, w, h, t) { himmel(k, w, h * .7, t); lasur(k, [[-10, h * .62], [w * .2, h * .5], [w * .5, h * .58], [w * .8, h * .46], [w + 10, h * .56], [w + 10, h * .8], [-10, h * .8]], .2); const p = [[-10, h * .8], [w * .25, h * .66], [w * .55, h * .58], [w + 10, h * .42], [w + 40, h + 20], [-40, h + 20]]; koerper(k, p, t.nacht ? 1 : .12, 2); innen(k, p, () => { for (let i = 0; i < 34; i++) { const x = RR() * w, y = h * (.6 + RR() * .4); strichlage(k, x, y, x + 9, y, 2, -7, 3, 1.1); } lasur(k, [[-20, h * .86], [w * .5, h * .74], [w * .8, h + 20], [-20, h + 20]], .16); }); },
  halle(k, w, h, t) { wand(k, w, h, .3, [.5, .45]); const Y = h * .74; k.fillStyle = PAP; k.fillRect(w * .28, h * .26, w * .44, Y - h * .26); if (!t.nacht) { toene(k, w * .28, h * .52, w * .44, h * .22, .16); linie(k, w * .28, h * .52, w * .72, h * .52, 1.4); } else { k.fillStyle = SW; k.fillRect(w * .28, h * .26, w * .44, Y - h * .26); } for (let i = 0; i < 6; i++) { const y = h * (.06 + i * .04), d = i * w * .045; strich(k, [[d, h * .24 + i * 3], [w * .5, y - 6], [w - d, h * .24 + i * 3]], 3.4 - i * .4, 'gleich'); linie(k, d, h * .24 + i * 3, d, Y + (6 - i) * 7, 3.4 - i * .4); linie(k, w - d, h * .24 + i * 3, w - d, Y + (6 - i) * 7, 3.4 - i * .4); } dielen(k, w, h, Y, .22); eck(k, [[w * .28, Y], [w * .72, Y], [w * .9, h], [w * .1, h]], 0, 0); lampe(k, w * .5, h * .16, h * .16, 0); },
  meer(k, w, h, t) { himmel(k, w, h * .5, t); const y = h * .5; k.fillStyle = t.nacht ? SW : PAP; k.fillRect(0, y, w, h - y); if (!t.nacht) toene(k, 0, y, w, h - y, .24); linie(k, 0, y, w, y, 1.6, 'gleich', t.nacht ? HL : SW); for (let i = 0; i < 46; i++) { const q = RR(), Y = y + 3 + q * (h - y), l = 8 + q * 34, x = RR() * w; strich(k, [[x, Y], [x + l * .4, Y - 2 - q * 3], [x + l, Y]], .8 + q * 2, 'spitz', t.nacht ? 'rgba(241,233,215,.5)' : RR() < .4 ? PAP : SW); } },
  strand(k, w, h, t) { ORTE.meer(k, w, h, t); const p = [[-20, h * .72], [w * .2, h * .69], [w * .45, h * .705], [w * .7, h * .67], [w + 20, h * .68], [w + 20, h + 20], [-20, h + 20]]; koerper(k, p, t.nacht ? 1 : .08, 1.6); for (let i = 0; i < 40; i++) { const x = RR() * w, Y = h * (.76 + RR() * .24); strich(k, [[x, Y], [x + 5 + RR() * 12, Y - 1]], 1, 'spitz', t.nacht ? 'rgba(241,233,215,.35)' : GR(.5)); } for (let i = 0; i < 3; i++) strich(k, [[w * i * .34, h * (.735 - i * .012)], [w * (i * .34 + .16), h * (.722 - i * .012)], [w * (i * .34 + .3), h * (.73 - i * .012)]], 1.4, 'spitz', t.nacht ? HL : SW); },
  hafen(k, w, h, t) { ORTE.meer(k, w, h, t); const y = h * .52, c = t.nacht ? 1 : .5; eck(k, [[w * .06, y - h * .05], [w * .6, y - h * .07], [w * .56, y + h * .05], [w * .1, y + h * .05]], 1, 1.8); quader(k, w * .24, y - h * .15, w * .2, h * .09, c, 1.7); quader(k, w * .3, y - h * .28, w * .035, h * .14, 1, 1.4); quader(k, w * .37, y - h * .28, w * .035, h * .14, 1, 1.4); rauch(k, [w * .32, y - h * .28], [w * .05, h * .02], 17); linie(k, w * .16, y - h * .06, w * .16, y - h * .3, 2); linie(k, w * .52, y - h * .06, w * .52, y - h * .28, 2); for (const x of [.72, .88]) { linie(k, w * x, y + 10, w * x, y - h * .34, 4); linie(k, w * x, y - h * .34, w * x - 44, y - h * .22, 2.6); linie(k, w * x - 44, y - h * .22, w * x - 44, y - h * .05, 1); } quader(k, -5, h * .8, w + 10, h * .24, t.nacht ? 1 : .36, 2); },
  luft(k, w, h, t) { himmel(k, w, h, t); if (!t.nacht) { for (let i = 0; i < 4; i++) wolke(k, w * (.05 + i * .3 + RR() * .1), h * (.7 + RR() * .2), w * (.13 + RR() * .07)); lasur(k, [[-20, h * .92], [w * .4, h * .84], [w + 20, h * .9], [w + 20, h + 20], [-20, h + 20]], .16); } },
  land(k, w, h, t) { himmel(k, w, h * .4, t); const y = h * .4; k.fillStyle = PAP; k.fillRect(0, y, w, h); toene(k, 0, y, w, h - y, .1); linie(k, 0, y, w, y, 1.4); for (let i = 0; i < 14; i++) { const q = i / 14, Y = y + q * q * (h - y), Z = y + ((i + 1) / 14) ** 2 * (h - y); for (let j = 0; j < 7; j++) { const x = w * (.5 + (j - 3.5 + (i % 2) * .5) * (.12 + q * .3)), b = w * (.12 + q * .3); if (RR() < .55) { eck(k, [[x, Y], [x + b, Y], [x + b * 1.08, Z], [x - b * .02, Z]], RR() * .34, .7); if (RR() < .4) strichlage(k, x, Y, x + b, Y, 1, Z - Y, 8, .7, 'gleich'); } } } strich(k, [[w * .1, y], [w * .35, h * .56], [w * .28, h * .76], [w * .5, h + 6]], 5, 'ab', PAP); strich(k, [[w * .1, y], [w * .35, h * .56], [w * .28, h * .76], [w * .5, h + 6]], 1.2, 'gleich'); for (let i = 0; i < 3; i++) dorfklein(k, w * (.2 + i * .3), h * (.5 + i * .1), 10 + i * 5); },
  front(k, w, h, t) { himmel(k, w, h * .56, { rauch: 1, ...t }); const y = h * .56; wiese(k, w, h, y, t, .3); for (let i = 0; i < 6; i++) tuBaum(k, w * (.05 + i * .18 + RR() * .06), y + 4, h * (.26 + RR() * .22), 'stumpf', t.nacht ? HL : SW); for (let i = 0; i < 7; i++) { const x = RR() * w, Y = h * (.64 + RR() * .34), r = 16 + (Y - y) * .4; koerper(k, rund(x, Y, r, r * .3, 9), .5, 1.6); flaeche(k, rund(x - r * .08, Y + r * .04, r * .74, r * .17, 8)); } an(k, 0, h * .84, 1, () => stachel(k, w, 0, h * .18, 5)); if (t.nacht) { const x = w * .3, Y = h * .16; kegel(k, x, Y, w * .3, h, .28); flaeche(k, rund(x, Y, 5, 5, 8), PAP); for (let i = 0; i < 10; i++) { const a = i * .628; strich(k, [[x + Math.cos(a) * 8, Y + Math.sin(a) * 8], [x + Math.cos(a) * 24, Y + Math.sin(a) * 24]], 1.6, 'an', PAP); } } },
  graben(k, w, h, t) { himmel(k, w, h * .3, { rauch: 1, ...t }); eck(k, [[-5, h * .3], [w * .4, h * .22], [w * .44, h], [-5, h + 5]], t.nacht ? 1 : .5, 2); eck(k, [[w + 5, h * .28], [w * .6, h * .22], [w * .56, h], [w + 5, h + 5]], t.nacht ? 1 : .36, 2); eck(k, [[w * .4, h * .22], [w * .6, h * .22], [w * .56, h], [w * .44, h]], t.nacht ? 1 : .2, 0); for (let i = 0; i < 6; i++) { linie(k, 0, h * (.38 + i * .11), w * .41, h * (.28 + i * .12), 2, 'gleich', t.nacht ? GR(.1) : SW); linie(k, w, h * (.36 + i * .11), w * .59, h * (.28 + i * .12), 2, 'gleich', t.nacht ? GR(.1) : SW); } for (const [a, b] of [[0, .4], [.6, 1]]) for (let i = 0; i < 6; i++) koerper(k, rund(w * misch(a, b, (i + .5) / 6), h * (.27 - (a ? i : 5 - i) * -.008), 15, 8, 9), .14, 1.6); stachel(k, w, h * .22, h * .12, 6); },
  messe(k, w, h, t) { wand(k, w, h, .26, [.5, .36]); for (let i = 0; i < 9; i++) linie(k, i * w / 8, 0, i * w / 8, h * .8, 1); linie(k, 0, h * .3, w, h * .3, 2); tuFenster(k, w * .06, h * .1, w * .16, h * .32, { nacht: 1 }); for (let i = 0; i < 4; i++) { quader(k, w * (.3 + i * .085), h * .09, w * .06, h * .15, .1, 1.7); flaeche(k, rund(w * (.33 + i * .085), h * .15, 5, 6, 7), GR(.6)); flaeche(k, [[w * (.312 + i * .085), h * .235], [w * (.33 + i * .085), h * .185], [w * (.35 + i * .085), h * .235]], GR(.6)); } if (t.jahr < 1930) { an(k, w * .8, h * .17, .9, () => { strich(k, [[-10, 54], [-4, -40], [6, -52]], 12, 'gleich'); strich(k, [[8, 54], [-2, 0], [-8, -48]], 12, 'gleich'); }, 0, 1.2); } lampe(k, w * .5, h * .14, h * .14, w * .3); dielen(k, w, h, h * .82, .34); },
  zelt(k, w, h, t) { k.fillStyle = SW; k.fillRect(0, 0, w, h); eck(k, [[w * .5, -20], [w * 1.1, h * .5], [w * 1.1, h], [-w * .1, h], [-w * .1, h * .5]], .2, 0); for (let i = -4; i < 5; i++) linie(k, w * .5 + i * 7, -5, w * .5 + i * w * .17, h * .86, 1.1); eck(k, [[w * .5, h * .1], [w * .66, h * .82], [w * .34, h * .82]], t.nacht ? 1 : 0, 1.8); linie(k, w * .5, -5, w * .5, h * .84, 4); lampe(k, w * .5, h * .24, h * .14, w * .2); wieseInnen(k, w, h, h * .82); quader(k, w * .06, h * .68, w * .2, h * .16, .4, 1.8); },
  lazarett(k, w, h, t) { wand(k, w, h, .1, [.5, .3]); for (let i = 0; i < 3; i++) tuFenster(k, w * (.12 + i * .3), h * .08, w * .16, h * .34, t); dielen(k, w, h, h * .7, .14); for (let i = 0; i < 4; i++) { const x = w * (.02 + i * .26), y = h * .72; strich(k, [[x, y + 6], [x, y - 34], [x + 40, y - 34], [x + 40, y + 6]], 2.4, 'gleich'); for (let j = 1; j < 5; j++) linie(k, x + j * 8, y - 34, x + j * 8, y - 8, 1.4); koerper(k, [[x - 4, y + 16], [x + 2, y - 14], [x + 40, y - 14], [x + 48, y + 16]], 0, 1.7); koerper(k, [[x + 8, y - 12], [x + 10, y - 24], [x + 32, y - 24], [x + 34, y - 12]], .06, 1.4); flaeche(k, rund(x + 21, y - 20, 6, 6, 8), i % 2 ? SW : GR(.5)); } },
  lager(k, w, h, t) { himmel(k, w, h * .6, t); const y = h * .62; for (let i = 0; i < 3; i++) { quader(k, w * (.04 + i * .3), y - h * .14, w * .25, h * .14, t.nacht ? 1 : .3, 1.7); eck(k, [[w * (.03 + i * .3), y - h * .14], [w * (.06 + i * .3), y - h * .22], [w * (.27 + i * .3), y - h * .22], [w * (.3 + i * .3), y - h * .14]], .7, 1.7); for (let j = 0; j < 4; j++) { k.fillStyle = t.nacht ? HL : SW; k.fillRect(w * (.06 + i * .3 + j * .055), y - h * .1, 8, 9); } } for (const q of [-1, 1]) linie(k, w * .92 + q * 13, y + 6, w * .92 + q * 8, y - h * .34, 3); quader(k, w * .92 - 16, y - h * .43, 32, h * .1, .4, 1.8); eck(k, [[w * .92 - 21, y - h * .43], [w * .92, y - h * .51], [w * .92 + 21, y - h * .43]], 1, 1.6); if (t.nacht) { k.save(); k.translate(w * .92, y - h * .38); k.rotate(1.05); kegel(k, 0, 0, 34, w * .7, .5); k.restore(); } wiese(k, w, h, y, t, .16); an(k, 0, y + h * .12, 1, () => stachel(k, w, 0, h * .26, 5)); },
  zelle(k, w, h) { wand(k, w, h, .5, [.4, .4]); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (RR() < .45) linie(k, i * w / 8 + (j % 2) * 22, j * h / 9, i * w / 8 + 36 + (j % 2) * 22, j * h / 9, .9, 'gleich', GR(.6)); const x = w * .2, y = h * .1, b = w * .14, H_ = h * .2; eck(k, [[x, y + H_ * .5], [x + b, y + H_ * .5], [w * .74, h * .94], [w * .4, h * .94]], 0, 0); toene(k, 0, 0, w, h, .08); k.fillStyle = PAP; k.fillRect(x, y, b, H_); for (let i = 0; i < 5; i++) linie(k, x + (i + .5) * b / 5, y, x + (i + .5) * b / 5, y + H_, 3.4); linie(k, x, y + H_ * .5, x + b, y + H_ * .5, 3); quader(k, x, y, b, H_, null, 2.6); quader(k, w * .82, h * .16, w * .2, h * .74, .8, 2.4); quader(k, w * .87, h * .34, 24, 9, 0, 1.6); quader(k, 0, h * .66, w * .34, h * .05, .6, 2); },
  gut(k, w, h, t) { himmel(k, w, h * .6, t); const y = h * .62; for (let i = 0; i < 4; i++) tuBaum(k, w * (.02 + i * .07), y + 6, h * (.4 + RR() * .1)); tuHaus(k, w * .3, y, w * .5, h * .3, t, 'miets', .06); eck(k, [[w * .28, y - h * .31], [w * .36, y - h * .43], [w * .74, y - h * .43], [w * .82, y - h * .31]], .6, 1.8); for (let i = 0; i < 4; i++) quader(k, w * (.49 + i * .036), y - h * .2, 5, h * .2, 0, 1.5); eck(k, [[w * .475, y - h * .2], [w * .55, y - h * .28], [w * .625, y - h * .2]], 0, 1.7); for (let i = 0; i < 3; i++) tuBaum(k, w * (.86 + i * .07), y + 6, h * (.4 + RR() * .1)); wiese(k, w, h, y, t); eck(k, [[w * .52, y], [w * .58, y], [w * .8, h], [w * .3, h]], 0, 1.2); },
  strasse(k, w, h, t) { himmel(k, w, h * .5, t); const y = h * .74; tuHaus(k, w * .34, y - 14, w * .16, h * .42, t, 'miets', .1); tuHaus(k, w * .48, y - 14, w * .16, h * .46, t, 'miets', .14); tuHaus(k, -14, y, w * .2, h * .74, t, 'miets', .3); tuHaus(k, w * .17, y - 7, w * .18, h * .56, t, 'miets', .2); tuHaus(k, w * .83, y, w * .22, h * .76, t, 'miets', .26); tuHaus(k, w * .63, y - 7, w * .21, h * .6, t, 'miets', .16); toene(k, 0, y, w, h, t.nacht ? 1 : .2); if (t.nacht) { k.fillStyle = SW; k.fillRect(0, y, w, h); } linie(k, 0, y, w, y, 1.8, 'gleich', t.nacht ? HL : SW); for (let j = 0; j < 5; j++) for (let i = 0; i < 16; i++) if (RR() < .5) { const Y = y + 5 + j * j * 3 + j * 4, x = i * w / 15 + (j % 2) * 12; strich(k, [[x, Y], [x + 7, Y - 2], [x + 14, Y]], 1.1, 'spitz', t.nacht ? 'rgba(241,233,215,.4)' : SW); } if (t.jahr < 1945) laterne(k, w * .3, y + 8, h * .5, t); },
  bahnhof(k, w, h, t) { wand(k, w, h, .2, [.5, .3]); k.fillStyle = PAP; const a = rund(w * .5, h * .52, w * .4, h * .46, 16); flaeche(k, a, t.nacht ? SW : PAP); for (let i = 0; i < 5; i++) { const r = 1 + i * .17; strich(k, rund(w * .5, h * .52, w * .4 * r, h * .46 * r, 18).slice(9).concat([[w * .5 + w * .4 * r, h * .52]]), 3 + i * .5, 'gleich'); } for (let i = -4; i < 5; i++) linie(k, w * .5 + i * w * .08, h * .52, w * .5 + i * w * .2, -8, 1.4); quader(k, 0, h * .74, w, h * .3, .3, 2); lok(k, w * .7, h * .74, h * .4); rauch(k, [w * .74, h * .34], [w * .4, -6], 34); lampe(k, w * .14, h * .22, h * .22); if (t.jahr < 1946) uhr(k, w * .5, h * .12); },
  amt(k, w, h, t) { wand(k, w, h, .18, [.3, .3]); tuFenster(k, w * .06, h * .08, w * .2, h * .42, t); regal(k, w * .62, h * .06, w * .34, h * .6, 4); quader(k, w * .36, h * .08, w * .14, h * .24, .1, 2.2); flaeche(k, rund(w * .43, h * .17, 8, 9, 8), GR(.5)); flaeche(k, [[w * .385, h * .31], [w * .4, h * .24], [w * .43, h * .22], [w * .46, h * .24], [w * .476, h * .31]], GR(.5)); if (t.jahr >= 1935 && t.jahr < 1945 && t.fahne) fahne(k, w * .53, h * .06, w * .07, h * .44); },
  buero(k, w, h, t) { wand(k, w, h, .12, [.35, .3]); tuFenster(k, w * .08, h * .08, w * .34, h * .44, t); regal(k, w * .68, h * .1, w * .28, h * .5, 3); eck(k, [[w * .48, h * .1], [w * .64, h * .1], [w * .64, h * .36], [w * .48, h * .36]], 0, 1.8); strich(k, [[w * .5, h * .32], [w * .54, h * .24], [w * .58, h * .27], [w * .62, h * .14]], 2.2); },
  klasse(k, w, h, t) { wand(k, w, h, .14, [.2, .3]); tuFenster(k, w * .04, h * .06, w * .18, h * .5, t); quader(k, w * .32, h * .08, w * .48, h * .38, 1, 3); for (let i = 0; i < 4; i++) strich(k, [[w * .36, h * (.15 + i * .07)], [w * (.5 + RR() * .1), h * (.145 + i * .07)], [w * (.62 + RR() * .12), h * (.15 + i * .07)]], 1.5, 'gleich', 'rgba(241,233,215,.7)'); dielen(k, w, h, h * .7, .24); for (let i = 0; i < 4; i++) quader(k, w * (.04 + i * .25), h * .78, w * .19, h * .07, .5, 1.8); },
  kueche(k, w, h, t) { wand(k, w, h, .2, [.5, .34]); for (let i = 0; i < 13; i++) linie(k, i * w / 12, h * .4, i * w / 12, h * .82, .8, 'gleich', GR(.6)); linie(k, 0, h * .4, w, h * .4, 2); tuFenster(k, w * .08, h * .08, w * .2, h * .38, t); quader(k, w * .68, h * .5, w * .28, h * .34, 1, 2); quader(k, w * .72, h * .6, w * .09, h * .12, .4, 1.6); strich(k, [[w * .9, h * .5], [w * .9, h * .1], [w * 1.02, h * .06]], 13, 'gleich'); koerper(k, [[w * .74, h * .5], [w * .73, h * .42], [w * .84, h * .42], [w * .83, h * .5]], .4, 1.8); linie(k, w * .36, h * .16, w * .62, h * .16, 3); for (let i = 0; i < 5; i++) koerper(k, [[w * (.38 + i * .05), h * .16], [w * (.375 + i * .05), h * .1], [w * (.41 + i * .05), h * .1], [w * (.405 + i * .05), h * .16]], i % 2 ? .4 : 0, 1.4); lampe(k, w * .48, h * .26, h * .26, w * .22); dielen(k, w, h, h * .84, .3); },
  stube(k, w, h, t) { wand(k, w, h, .2, [.3, .34]); for (let i = 0; i < 40; i++) { const x = (i % 10 + .5 + (i / 10 & 1) * .5) * w / 10, y = (.08 + (i / 10 | 0) * .17) * h; strich(k, [[x, y], [x + 2, y + 5]], 1.4, 'an', GR(.5)); strich(k, [[x + 4, y], [x + 2, y + 5]], 1.4, 'an', GR(.5)); } tuFenster(k, w * .12, h * .1, w * .2, h * .42, t); for (const q of [0, 1]) koerper(k, [[w * (.09 + q * .22), h * .04], [w * (.16 + q * .22), h * .04], [w * (.13 + q * .24), h * .3], [w * (.15 + q * .22), h * .62], [w * (.08 + q * .24), h * .62]], .1, 1.7); quader(k, w * .52, h * .12, w * .12, h * .2, .1, 2); regal(k, w * .74, h * .16, w * .2, h * .5, 3); dielen(k, w, h, h * .8, .3); },
  salon(k, w, h, t) { wand(k, w, h, .12, [.5, .3]); for (let i = 0; i < 4; i++) { quader(k, w * (.03 + i * .25), h * .08, w * .18, h * .56, .05, 1.5); } const x = w * .5, y = h * .16; linie(k, x, 0, x, y, 1.4); for (let i = -4; i < 5; i++) { strich(k, [[x, y], [x + i * 8, y + 16 - Math.abs(i)], [x + i * 13, y + 5]], 1.6); flaeche(k, rund(x + i * 13, y + 1, 2.6, 4, 6), PAP); umriss(k, rund(x + i * 13, y + 1, 2.6, 4, 6), 1.1); } dielen(k, w, h, h * .78, .3); quader(k, w * .04, h * .46, w * .22, h * .34, 1, 2); },
  /* Turnhalle: hohe Fenster, Sprossenwände, Ringe, Bodenlinien */
  turnhalle(k, w, h, t) { wand(k, w, h, .16, [.5, .2]); for (let i = 0; i < 4; i++) tuFenster(k, w * (.05 + i * .24), h * .03, w * .17, h * .17, t); for (const x of [.02, .8]) { for (let j = 0; j < 9; j++) strich(k, [[w * x, h * (.28 + j * .045)], [w * (x + .18), h * (.28 + j * .045)]], 3, 'gleich', 'rgba(24,20,17,.75)'); for (const q of [0, .09, .18]) quader(k, w * (x + q) - 3, h * .25, 6, h * .43, .6, 1.4); }
    for (const x of [.44, .52]) { strich(k, [[w * x, 0], [w * x, h * .3]], 1.8, 'gleich'); k.strokeStyle = 'rgb(24,20,17)'; k.lineWidth = 4; k.beginPath(); k.arc(w * x, h * .3 + 11, 11, 0, 7); k.stroke(); } dielen(k, w, h, h * .68, .2); strich(k, [[0, h * .9], [w, h * .84]], 4, 'gleich', 'rgba(241,233,215,.6)'); strich(k, [[w * .3, h * .68], [w * .12, h]], 4, 'gleich', 'rgba(241,233,215,.6)'); },
  kaufhaus(k, w, h, t) { wand(k, w, h, .1, [.5, .3]); for (let j = 0; j < 3; j++) { const y = h * (.12 + j * .17); quader(k, w * .02, y + h * .11, w * .4, 5, .6, 1.4); for (let i = 0; i < 6; i++) { const x = w * (.05 + i * .062), d = i % 3; if (d < 2) { koerper(k, [[x - 9, y + h * .1], [x - 7, y + h * .045], [x + 7, y + h * .045], [x + 9, y + h * .1]], d ? .7 : 0, 1.4); strich(k, [[x - 15, y + h * .105], [x, y + h * .112], [x + 15, y + h * .105]], 2.4); } else quader(k, x - 8, y + h * .03, 16, h * .075, .35, 1.3); } }
    const a = w * .47, b = w * .22, sp = [[a, h * .06], [a + b, h * .06], [a + b, h * .74], [a, h * .74]].flatMap(p => [p, p]); flaeche(k, sp, PAP); innen(k, sp, () => { toene(k, a, h * .06, b, h * .7, .08); for (let i = 0; i < 4; i++) strich(k, [[a + b * (.1 + i * .2), h * .5], [a + b * (.4 + i * .2), h * .1]], 1.5, 'spitz', GR(.5)); }); umriss(k, sp, 6, 0); umriss(k, sp, 2, 0, HL);
    for (const x of [.74, .97]) quader(k, w * x, -4, w * .035, h * .84, .4, 1.6); quader(k, w * .775, h * .1, w * .195, h * .72, .9, 1.6); for (let i = 0; i < 9; i++) { linie(k, w * .775 + i * w * .0244, h * .1, w * .775 + i * w * .0244, h * .82, 1.5, 'gleich', HL); } for (let i = 0; i < 6; i++) linie(k, w * .775, h * (.2 + i * .11), w * .97, h * (.2 + i * .11), 1, 'gleich', HL); for (const x of [.24, .6, .87]) { linie(k, w * x, -2, w * x, h * .04, 1.4); flaeche(k, rund(w * x, h * .055, 9, 6, 9), PAP); umriss(k, rund(w * x, h * .055, 9, 6, 9), 1.5); } dielen(k, w, h, h * .82, .25); },
  /* Das Feld in Marzahn: Wohnwagen in Reihen auf nassem Boden, hinten die Bäume vom Friedhof */
  rieselfeld(k, w, h, t) { himmel(k, w, h * .46, t); for (let i = 0; i < 9; i++) tuBaum(k, w * (.56 + i * .055), h * .46, h * (.12 + RR() * .07), i % 2 ? 'pappel' : 'laub'); for (let i = 0; i < 4; i++) { const x = w * (.6 + i * .1), y = h * .46; strich(k, [[x, y], [x, y - 13]], 2.2, 'gleich', HL); strich(k, [[x - 4, y - 9], [x + 4, y - 9]], 2, 'gleich', HL); } wiese(k, w, h, h * .46, t, .24);
    const wohnwagen = (x, y, s) => { quader(k, x, y - 40 * s, 74 * s, 30 * s, .3, 1.7); koerper(k, [[x - 5 * s, y - 40 * s], [x + 6 * s, y - 50 * s], [x + 68 * s, y - 50 * s], [x + 79 * s, y - 40 * s]], .75, 1.6); for (const q of [14, 44]) { k.fillStyle = PAP; k.fillRect(x + q * s, y - 34 * s, 13 * s, 12 * s); umriss(k, [[x + q * s, y - 34 * s], [x + (q + 13) * s, y - 34 * s], [x + (q + 13) * s, y - 22 * s], [x + q * s, y - 22 * s]].flatMap(p => [p, p]), 1.2, 0); } for (const q of [13, 60]) { flaeche(k, rund(x + q * s, y - 5 * s, 8 * s, 8 * s, 11), PAP); umriss(k, rund(x + q * s, y - 5 * s, 8 * s, 8 * s, 11), 1.9); linie(k, x + q * s - 6 * s, y - 5 * s, x + q * s + 6 * s, y - 5 * s, 1); linie(k, x + q * s, y - 11 * s, x + q * s, y + s, 1); } strich(k, [[x + 58 * s, y - 50 * s], [x + 58 * s, y - 60 * s]], 3 * s, 'gleich'); };
    for (let i = 0; i < 6; i++) wohnwagen(w * (.02 + i * .165), h * .53 + (i % 2) * 3, w * .0013); for (let i = 0; i < 4; i++) wohnwagen(w * (-.04 + i * .27), h * .66 + (i % 2) * 4, w * .002); for (let i = 0; i < 6; i++) { const x = w * RR(), y = h * (.76 + RR() * .2), r = w * (.06 + RR() * .08); flaeche(k, rund(x, y, r, r * .15, 10)); strich(k, [[x - r * .6, y - 1], [x + r * .5, y - 2]], 1.6, 'spitz', PAP); } },
  /* Lesesaal: Regale bis zur Decke, in der Mitte ein Fenster, das bis zur halben Höhe mit Büchern zugebaut ist */
  bibliothek(k, w, h, t) { wand(k, w, h, .24, [.5, .3]); const x0 = w * .33, b = w * .34, y0 = h * .04, H = h * .62; flaeche(k, eckig_(x0, y0, b, H), PAP); quader(k, x0, y0, b, H, t.nacht ? 1 : 0, 3); if (!t.nacht) { strich(k, [[x0 + 8, h * .36], [x0 + b * .4, h * .31], [x0 + b - 8, h * .35]], 1.6, 'spitz', GR(.5)); for (const q of [.2, .5, .78]) tuBaum(k, x0 + b * q, h * .4, h * .16, 'kahl', GR(.6)); if (t.rauch) toene(k, x0 + 4, y0 + 4, b - 8, h * .2, .3); } linie(k, x0 + b / 2, y0, x0 + b / 2, h * .36, 3, 'gleich'); linie(k, x0, h * .2, x0 + b, h * .2, 2.4, 'gleich');
    for (let j = 0; j < 4; j++) { const y = h * (.655 - j * .072); for (let x = x0 + 3; x < x0 + b - 5;) { const q = 6 + RR() * 15; quader(k, x, y - h * (.05 + RR() * .02), Math.min(q, x0 + b - 4 - x), h * .068, [.1, .35, .7, 1][RR() * 4 | 0], 1.5); if (q > 13) linie(k, x + 3, y - h * .035, x + Math.min(q, x0 + b - 4 - x) - 3, y - h * .035, 1.1, 'gleich', GR(.4)); x += q + .8; } }
    for (const [x, b] of [[-.03, .33], [.7, .33]]) { regal(k, w * x, -h * .04, w * b, h * .84, 6); for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) if (RR() < .74) quader(k, w * (x + .012 + i * b * .108), h * (-.02 + j * .14), w * b * .085, h * (.085 + RR() * .03), [.15, .4, .75, 1][RR() * 4 | 0], 1.2); } dielen(k, w, h, h * .8, .24); for (let i = 0; i < 9; i++) { const x = w * (.05 + RR() * .9), y = h * (.86 + RR() * .12), a = RR() * 2 - 1; eck(k, [[x - 9, y], [x + 8, y - 4 + a * 3], [x + 11, y + 4], [x - 6, y + 8]], RR() < .4 ? .5 : 0, 1.3); } },
  treppe(k, w, h, t) { wand(k, w, h, .3, [.3, .3]); for (let i = 0; i < 9; i++) { const x = w * (.98 - i * .058), y = h * (.16 + i * .09); eck(k, [[x, y], [w + 4, y], [w + 4, y + h * .09], [x, y + h * .09]], .16 + i * .02, 1.3); } strich(k, [[w * .98, -h * .1], [w * .42, h * .74]], 6, 'gleich'); for (let i = 0; i < 9; i++) linie(k, w * (.98 - i * .058), h * (.16 + i * .09), w * (.98 - i * .058), h * (-.09 + i * .092), 1.6); quader(k, w * .06, h * .12, w * .2, h * .72, .7, 2.2); quader(k, w * .09, h * .18, w * .14, h * .24, .4, 1.5); quader(k, w * .09, h * .48, w * .14, h * .28, .4, 1.5); flaeche(k, rund(w * .24, h * .5, 3, 3, 6), PAP); dielen(k, w, h, h * .86, .4); },
  atelier(k, w, h, t) { wand(k, w, h, .1, [.5, .2]); for (let i = 0; i < 6; i++) { quader(k, w * (.18 + i * .11), h * .03, w * .1, h * .3, t.nacht ? 1 : 0, 1.6); } dielen(k, w, h, h * .8, .2); for (const [x, y, s, a] of [[.02, .44, .2, .4], [.1, .5, .16, .1], [.86, .46, .18, .6]]) { quader(k, w * x, h * y, w * s, h * (.82 - y), a, 2); } for (let i = 0; i < 6; i++) strich(k, [[w * (.88 + RR() * .1), h * (.5 + RR() * .2)], [w * (.88 + RR() * .1), h * (.55 + RR() * .2)]], 5, 'spitz', PAP); an(k, w * .72, h * .5, 1, () => { linie(k, -20, 74, 0, -70, 4); linie(k, 22, 74, 0, -70, 4); quader(k, -36, -52, 72, 84, 0, 2); strich(k, [[-26, 10], [-6, -20], [16, -6], [28, -36]], 6); lasur(k, [[-30, 26], [-10, 0], [30, 12], [30, 28]], .4); }); spritzer(k, w * .5, h * .9, 60, 20, 3); },
  friedhof(k, w, h, t) { himmel(k, w, h * .56, { rauch: 1, ...t }); tuBaum(k, w * .12, h * .62, h * .6, 'kahl'); tuBaum(k, w * .9, h * .6, h * .52, 'kahl'); wiese(k, w, h, h * .58, t, .18); for (let i = 0; i < 9; i++) { const q = i % 3, x = w * (.1 + (i * .37 % 1) * .85), y = h * (.62 + q * .09), s = 10 + q * 7; linie(k, x, y, x, y - s * 2, 3 + q); linie(k, x - s * .6, y - s * 1.4, x + s * .6, y - s * 1.4, 3 + q); } },
  scheune(k, w, h, t) { k.fillStyle = SW; k.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = i * w / 25; k.fillStyle = `rgba(241,233,215,${.05 + RR() * .12})`; k.fillRect(x, 0, w / 27, h * .8); if (RR() < .3) { k.fillStyle = 'rgba(241,233,215,.8)'; k.fillRect(x + w / 27, 0, 1.6, h * .8); } } eck(k, [[w * .4, h * .8], [w * .4, h * .22], [w * .62, h * .22], [w * .62, h * .8]], t.nacht ? (t.mond === 0 ? .92 : .7) : 0, 0); eck(k, [[w * .4, h * .8], [w * .62, h * .8], [w * .86, h], [w * .2, h]], t.nacht && t.mond === 0 ? .8 : .06, 0); strich(k, [[0, h * .16], [w * .5, h * .04], [w, h * .16]], 9, 'gleich', GR(.7)); for (const x of [.14, .8]) strich(k, [[w * x, 0], [w * x, h]], 11, 'gleich', 'rgba(241,233,215,.3)'); for (let i = 0; i < 90; i++) { const x = RR() * w, y = h * (.82 + RR() * .2); strich(k, [[x, y], [x + 8 + RR() * 12, y - 6 + RR() * 12]], 1.4, 'spitz', RR() < .6 ? HL : SW); } },
  wald(k, w, h, t) { himmel(k, w, h * .7, t); for (let i = 0; i < 9; i++) tuBaum(k, w * (i / 8 + RR() * .06), h * .68, h * (.5 + RR() * .3), t.birken ? 'birke' : 'kiefer', t.nacht ? GR(.6) : SW); wiese(k, w, h, h * .66, t, .2); for (let i = 0; i < 4; i++) strich(k, [[w * (.06 + i * .3 + RR() * .1), h * 1.02], [w * (.07 + i * .3), h * .4], [w * (.06 + i * .3), -8]], 11 + RR() * 9, 'gleich', t.nacht ? '#000' : SW); },
  schnee(k, w, h, t) { himmel(k, w, h * .5, { rauch: 1, ...t }); wiese(k, w, h, h * .52, { ...t, schnee: 1 }); for (let i = 0; i < 3; i++) tuBaum(k, w * (.1 + i * .38), h * .53, h * .2, 'kahl', t.nacht ? HL : SW); for (let i = 0; i < 5; i++) strich(k, [[RR() * w * .5, h * (.6 + i * .08)], [w * .5, h * (.58 + i * .08)], [w * (.7 + RR() * .3), h * (.61 + i * .08)]], 1.8, 'spitz', GR(.5)); },
  ruinen(k, w, h, t) { himmel(k, w, h * .6, { rauch: t.nacht ? 0 : 1, ...t }); const y = h * .76; for (let i = 0; i < 6; i++) tuHaus(k, w * (-.04 + i * .18), y - (i % 2) * 8, w * .17, h * (.4 + RR() * .28), t, 'ruine'); toene(k, 0, y, w, h, t.nacht ? .9 : .3); for (let i = 0; i < 34; i++) { const x = RR() * w, Y = y + RR() * (h - y); quader(k, x, Y, 6 + RR() * 13, 4 + RR() * 8, RR() < .4 ? 1 : .2, 1); } },
  keller(k, w, h) { k.fillStyle = SW; k.fillRect(0, 0, w, h); const x = w * .5, y = h * .2; k.fillStyle = 'rgba(241,233,215,.2)'; k.beginPath(); k.ellipse(x, h * .5, w * .46, h * .46, 0, 0, 7); k.fill(); k.beginPath(); k.ellipse(x, h * .46, w * .3, h * .34, 0, 0, 7); k.fill(); for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) if (RR() < .5) { const X = i * w / 8 + (j % 2) * 20, Y = h * (.06 + j * .11); linie(k, X, Y, X + 38, Y, 1, 'gleich', GR(.8)); linie(k, X, Y, X, Y + h * .11, 1, 'gleich', GR(.8)); } strich(k, [[-5, h * .2], [w * .5, -h * .06], [w + 5, h * .2]], 12, 'gleich'); linie(k, x, 0, x, y - 8, 1.4, 'gleich', HL); flaeche(k, rund(x, y, 6, 8, 9), PAP); for (let i = 0; i < 10; i++) { const a = i * .628; strich(k, [[x + Math.cos(a) * 12, y + Math.sin(a) * 13], [x + Math.cos(a) * 26, y + Math.sin(a) * 28]], 1.4, 'an', HL); } quader(k, w * .04, h * .66, w * .2, h * .3, .7, 1.6); quader(k, w * .8, h * .6, w * .18, h * .36, .8, 1.6); },
  dorf(k, w, h, t) { himmel(k, w, h * .6, t); const y = h * .64; if (t.brand) glut(k, w, y - 20); for (let i = 0; i < 5; i++) tuHaus(k, w * (.02 + i * .2), y - (i % 2) * 6, w * .14, h * .14, t, 'dorf', .12); eck(k, [[w * .42, y - h * .1], [w * .42, y - h * .36], [w * .455, y - h * .52], [w * .49, y - h * .36], [w * .49, y - h * .1]], t.nacht ? 1 : .4, 1.7); wiese(k, w, h, y, t); eck(k, [[w * .44, y], [w * .5, y], [w * .74, h], [w * .28, h]], 0, 1.2); },
  bach(k, w, h, t) { himmel(k, w, h * .5, t); const y = h * .52; for (let i = 0; i < 8; i++) tuBaum(k, w * (.03 + i * .135 + RR() * .04), y + 3, h * (.15 + RR() * .14), i % 3 ? 'laub' : 'birke', t.nacht ? GR(.6) : SW); wiese(k, w, h, y, t); const u = [[-5, h * .7], [w * .3, h * .66], [w * .62, h * .69], [w + 5, h * .64]]; flaeche(k, [...u, [w + 5, h * .86], [w * .7, h * .93], [w * .3, h * .88], [-5, h * .94]], t.nacht ? SW : GR(.42)); strich(k, u, 2.4, 'gleich', t.nacht ? HL : SW); for (let i = 0; i < 9; i++) { const x = w * RR(), z = h * (.72 + RR() * .14); strich(k, [[x, z], [x + w * (.05 + RR() * .08), z - 1.5]], 1.3, 'spitz', PAP); } for (let i = 0; i < 12; i++) { const x = w * RR(); strich(k, [[x, h * .7], [x + 2, h * (.6 + RR() * .04)]], 1.4, 'spitz', t.nacht ? HL : SW); } },
  fluss(k, w, h, t) { ORTE.meer(k, w, h, t); const y = h * .56, u = [[-5, y]]; for (let i = 0; i <= 26; i++) u.push([w * i / 26, y - 14 - RR() * 9 - (i % 5 === 2 ? 9 : 0)]); for (let i = 0; i < 7; i++) tuBaum(k, w * (.06 + i * .148), y - 8, h * (.2 + RR() * .12), 'palme'); flaeche(k, [...u, [w + 5, y]], t.nacht ? SW : GR(.8)); linie(k, 0, y, w, y, 2.6, 'gleich', t.nacht ? HL : SW); for (const x of [.015, .985]) tuBaum(k, w * x, h * 1.02, h * .8, 'palme'); },
  wueste(k, w, h, t) { himmel(k, w, h * .5, t); flaeche(k, rund(w * .74, h * .18, 13, 13, 11), PAP); umriss(k, rund(w * .74, h * .18, 13, 13, 11), 1.4); koerper(k, [[-10, h * .62], [w * .2, h * .52], [w * .5, h * .6], [w * .8, h * .48], [w + 10, h * .58], [w + 10, h + 10], [-10, h + 10]], .08, 1.8); koerper(k, [[-10, h * .8], [w * .3, h * .68], [w * .7, h * .8], [w + 10, h * .72], [w + 10, h + 10], [-10, h + 10]], .16, 1.8); tuBaum(k, w * .1, h * .7, h * .4, 'palme'); },
  berg(k, w, h, t) { himmel(k, w, h * .7, t); koerper(k, [[-10, h * .7], [w * .16, h * .3], [w * .28, h * .42], [w * .46, h * .12], [w * .62, h * .4], [w * .76, h * .28], [w + 10, h * .64], [w + 10, h], [-10, h]].flatMap(p => [p, p]), .1, 2.2); for (const [x, y, l] of [[.46, .12, .36], [.16, .3, .28], [.76, .28, .26]]) { flaeche(k, [[w * x, h * y], [w * (x + .02), h * (y + l * .4)], [w * (x - .01), h * (y + l * .7)], [w * (x + .05), h * (y + l * 1.3)], [w * (x - .1), h * (y + l * 1.4)], [w * (x - .06), h * (y + l * .7)]], GR(.62)); strichlage(k, w * x, h * (y + .06), w * (x + .1), h * (y + .26), 12, 24, 8, 1.4); } wiese(k, w, h, h * .72, t); },
  fabrik(k, w, h, t) { wand(k, w, h, .26, [.5, .25]); for (let i = 0; i < 5; i++) { eck(k, [[w * i * .21, h * .2], [w * i * .21, h * .03], [w * (i * .21 + .19), h * .2]], t.nacht ? 1 : 0, 2); } linie(k, 0, h * .22, w, h * .22, 5); for (let i = 0; i < 4; i++) { const x = w * (.12 + i * .25); umriss(k, rund(x, h * .22, 13, 13, 10), 3); linie(k, x - 12, h * .22, x - 4, h * .66, 2.4); linie(k, x + 12, h * .22, x + 14, h * .66, 2.4); quader(k, x - 24, h * .62, 56, h * .22, .7, 2); umriss(k, rund(x + 4, h * .62, 11, 11, 9), 2.6); } dielen(k, w, h, h * .82, .34); },
  hof(k, w, h, t) { himmel(k, w, h * .3, t); tuHaus(k, -10, h * .78, w * .34, h * .8, t, 'miets', .34); tuHaus(k, w * .7, h * .78, w * .34, h * .8, t, 'miets', .3); tuHaus(k, w * .3, h * .7, w * .42, h * .58, t, 'miets', .16); k.fillStyle = SW; k.fillRect(w * .45, h * .5, w * .1, h * .2); toene(k, 0, h * .74, w, h, t.nacht ? .9 : .26); strich(k, [[w * .2, h * .3], [w * .5, h * .35], [w * .8, h * .28]], 1.3, 'gleich'); for (let i = 0; i < 5; i++) quader(k, w * (.3 + i * .09), h * .335, 16, 24, 0, 1.4); },
  gericht(k, w, h, t) { wand(k, w, h, .3, [.5, .3]); for (let i = 0; i < 9; i++) quader(k, w * i / 8 - 8, h * .02, w / 9, h * .5, .3, 1.4); if (t.jahr >= 1935 && t.jahr < 1946) { fahne(k, w * .42, h * .0, w * .16, h * .4); } quader(k, w * .06, h * .5, w * .88, h * .16, .8, 2.4); for (let i = 0; i < 3; i++) an(k, w * (.3 + i * .2), h * .4, .3, () => tuMensch(k, { g: AUSSEHEN[['maass', 'tiedge', 'egon'][i]], jahr: t.jahr, kleid: 'talar', alt: .6, fein: 0, pose: 'haelt' })); quader(k, w * .06, h * .55, w * .88, h * .14, .8, 2.4); },
  /* Kino: dunkler Saal, der Strahl kommt von links hinten, die Leinwand rechts. Was auf der Leinwand läuft, steht als Sache in der Bildzeile */
  kino(k, w, h, t) { k.fillStyle = SW; k.fillRect(0, 0, w, h); k.fillStyle = HL; k.beginPath(); k.moveTo(-6, h * .03); k.lineTo(w * .36, h * .07); k.lineTo(w * .36, h * .62); k.globalAlpha = .28; k.fill(); k.globalAlpha = 1; const s = [[w * .36, h * .07], [w * .97, h * .05], [w * .97, h * .64], [w * .36, h * .62]]; flaeche(k, s.flatMap(p => [p, p]), PAP); innen(k, s, () => { toene(k, w * .36, h * .46, w * .62, h * .18, .18); linie(k, w * .36, h * .53, w * .97, h * .52, 1.3); for (let i = 0; i < 9; i++) { const x = w * (.38 + RR() * .57); linie(k, x, h * .05, x + 2, h * .64, .7, 'gleich', GR(.4)); } for (let i = 0; i < 16; i++) { k.fillStyle = GR(.5); k.fillRect(w * (.37 + RR() * .59), h * (.08 + RR() * .52), 1.6, 1.6); } }); umriss(k, s.flatMap(p => [p, p]), 3, 0); for (let j = 0; j < 2; j++) { menge(k, -5, w + 5, h * (.82 + j * .14), h * (.15 + j * .05), 13 - j * 3, t.jahr); for (let i = 0; i < 9; i++) { const x = w * (.02 + i * .12 + j * .05); strich(k, [[x, h * (.76 + j * .13)], [x + 9, h * (.745 + j * .13)], [x + 18, h * (.76 + j * .13)]], 1.3, 'an', HL); } } },
  /* Dorfkirche, Blick zur Empore: Orgel in der Mitte, zwei Bogenfenster, vorn Bankreihen */
  kirche(k, w, h, t) { wand(k, w, h, .1, [.5, .24]); const bogen = (x, y, b, H) => [[x, y + H], [x, y + H], [x, y + b * .6], [x + b * .16, y + b * .16], [x + b / 2, y], [x + b * .84, y + b * .16], [x + b, y + b * .6], [x + b, y + H], [x + b, y + H]]; for (const x of [.04, .84]) { const p = bogen(w * x, h * .1, w * .12, h * .42); koerper(k, p, t.nacht ? 1 : t.abend ? .45 : 0, 2.6); linie(k, w * (x + .06), h * .11, w * (x + .06), h * .52, 1.8); for (let i = 1; i < 4; i++) linie(k, w * x, h * (.14 + i * .1), w * (x + .12), h * (.14 + i * .1), 1.3); }
    eck(k, [[w * .29, h * .5], [w * .29, h * .16], [w * .38, h * .06], [w * .5, h * .02], [w * .62, h * .06], [w * .71, h * .16], [w * .71, h * .5]], .74, 2.6); for (let i = 0; i < 15; i++) { const u = (i - 7) / 7, x = w * (.5 + u * .185), H = h * (.36 - Math.abs(u) * .15 + (i % 2) * .012); quader(k, x - 5, h * .48 - H, 10, H, 0, 1.4); quader(k, x - 3, h * .48 - H * .24, 6, 3, 1, 0); } quader(k, w * .2, h * .5, w * .6, h * .1, .5, 2.4); for (let i = 0; i < 17; i++) linie(k, w * (.22 + i * .035), h * .51, w * (.22 + i * .035), h * .59, 1.4);
    for (const x of [.24, .74]) quader(k, w * x, h * .6, w * .025, h * .3, .3, 2); for (let j = 0; j < 3; j++) { const y = h * (.72 + j * .1); quader(k, -6, y, w * .42 - j * 8, h * .035, .7, 1.8); quader(k, w * .58 + j * 8, y, w * .46, h * .035, .7, 1.8); for (let i = 0; i < 5; i++) { linie(k, w * (.03 + i * .085), y, w * (.03 + i * .085), y + h * .1, 2); linie(k, w * (.64 + i * .085), y, w * (.64 + i * .085), y + h * .1, 2); } } },
  zug(k, w, h, t) { wand(k, w, h, .3, [.5, .3]); tuFenster(k, w * .3, h * .08, w * .4, h * .44, t, 0); if (!t.nacht) for (let i = 0; i < 3; i++) tuBaum(k, w * (.36 + i * .13), h * .5, h * .26); quader(k, w * .3, h * .08, w * .4, h * .44, null, 3); for (const q of [0, 1]) { quader(k, w * (q ? .74 : -.02), h * .3, w * .28, h * .5, .6, 2.2); for (let i = 1; i < 5; i++) linie(k, w * ((q ? .74 : -.02) + i * .056), h * .3, w * ((q ? .74 : -.02) + i * .056), h * .8, 1.4); } linie(k, 0, h * .12, w * .26, h * .12, 3); linie(k, w * .74, h * .12, w, h * .12, 3); quader(k, w * .03, h * .02, w * .16, h * .1, .5, 1.8); },
  kabine(k, w, h, t) { wand(k, w, h, .22, [.5, .36]); for (let i = 0; i < 4; i++) { const p = rund(w * (.14 + i * .24), h * .34, w * .075, h * .17, 12); koerper(k, p, t.nacht ? 1 : 0, 3); if (!t.nacht) innen(k, p, () => lasur(k, [[0, h * .4], [w, h * .36], [w, h], [0, h]], .3)); } for (let i = 0; i < 9; i++) linie(k, w * i / 8, 0, w * i / 8, h, 1, 'gleich', GR(.5)); linie(k, 0, h * .1, w, h * .1, 3); for (const x of [.02, .72]) koerper(k, [[w * x, h * .54], [w * (x + .02), h * .46], [w * (x + .24), h * .46], [w * (x + .26), h * .54], [w * (x + .26), h], [w * x, h]], .6, 2.2); },
  wege(k, w, h, t) { himmel(k, w, h * .5, t); const y = h * .5; for (let i = 0; i < 7; i++) tuBaum(k, w * (.02 + i * .16), y + 3, h * (.16 + RR() * .1), t.schnee || t.regen ? 'kahl' : 'laub'); wiese(k, w, h, y, t); for (const p of [[[.36, 1.02], [.47, .72], [.3, .58], [.06, .52], [.1, .515], [.4, .57], [.53, .68], [.64, 1.02]], [[.4, 1.02], [.5, .72], [.62, .6], [.9, .52], [.94, .52], [.7, .62], [.58, .74], [.66, 1.02]]]) { const q = p.map(([a, b]) => [a * w, b * h]); flaeche(k, q, t.nacht ? HL : PAP); umriss(k, q.slice(0, 4), 1.6, 0); umriss(k, q.slice(4), 1.6, 0); } const x = w * .8, Y = h * .86; strich(k, [[x, Y], [x + 1, Y - h * .56]], 5, 'gleich'); eck(k, [[x - 48, Y - h * .52], [x - 38, Y - h * .56], [x + 10, Y - h * .56], [x + 10, Y - h * .47], [x - 38, Y - h * .47]], .1, 2); eck(k, [[x - 6, Y - h * .42], [x + 42, Y - h * .42], [x + 52, Y - h * .38], [x + 42, Y - h * .34], [x - 6, Y - h * .34]], .3, 2); },
  leer(k, w, h, t) { wand(k, w, h, .06, [.5, .4]); trocken(k, [[-10, h * .3], [w * .5, h * .24], [w + 10, h * .34]], h * .5, 2, GR(.13), 34); },
};
const wieseInnen = (k, w, h, y) => { toene(k, 0, y, w, h - y, .4); linie(k, 0, y, w, y, 1.6); for (let i = 0; i < 22; i++) { const x = RR() * w, Y = y + RR() * (h - y); strichlage(k, x, Y, x + 8, Y, 2, -6, 3, 1); } };
const dorfklein = (k, x, y, s) => { for (let i = 0; i < 5; i++) { const X = x + (i - 2) * s * 1.1, Y = y + (i % 2) * s * .4; eck(k, [[X, Y], [X, Y - s * .5], [X + s * .4, Y - s], [X + s * .8, Y - s * .5], [X + s * .8, Y]], i % 2 ? .6 : .2, 1); } linie(k, x + s, y, x + s, y - s * 1.9, 2.2); };
function laterne(k, x, y, h, t) { strich(k, [[x, y], [x, y - h]], 4, 'gleich', t.nacht ? HL : SW); if (t.nacht && !t.dunkel) kegel(k, x, y - h, h * .5, y + 10, .55); koerper(k, [[x - 5, y - h], [x - 9, y - h - 17], [x + 9, y - h - 17], [x + 5, y - h]].flatMap(p => [p, p]), 0, 1.7); flaeche(k, [[x - 12, y - h - 17], [x, y - h - 26], [x + 12, y - h - 17]].flatMap(p => [p, p])); }
function lok(k, x, y, h) { an(k, x, y, h / 100, () => { quader(k, -30, -70, 60, 56, 1, 2); koerper(k, rund(0, -50, 34, 34, 14), .8, 3); koerper(k, rund(0, -50, 24, 24, 12), .5, 1.6); quader(k, -9, -104, 18, 22, 1, 2); for (const q of [-1, 1]) { koerper(k, rund(q * 26, -20, 7, 7, 8), 0, 2); quader(k, q * 32 - 5, -14, 10, 10, .4, 1.6); } eck(k, [[-34, -14], [34, -14], [42, 0], [-42, 0]], 1, 2); strich(k, [[-12, -66], [0, -72], [12, -66]], 2, 'spitz', PAP); }); }
const uhr = (k, x, y) => { koerper(k, rund(x, y, 14, 14, 12), 0, 2.6); linie(k, x, y, x, y - 10, 2); linie(k, x, y, x + 6, y + 3, 2.2); };
function fahne(k, x, y, w, h) { quader(k, x, y, w, h, .66, 2); const r = Math.min(w * .4, h * .22); flaeche(k, rund(x + w / 2, y + h * .42, r, r, 14), PAP); hakenkreuz(k, x + w / 2, y + h * .42, r * .5); }
function motor(k, x, y, s) { an(k, x, y, s, () => { for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 - 1.57; k.save(); k.rotate(a); quader(k, 11, -7, 24, 14, .3, 1.8); for (let j = 0; j < 5; j++) linie(k, 14 + j * 4.4, -8, 14 + j * 4.4, 8, 1.5); quader(k, 34, -5, 6, 10, 1, 1.4); k.restore(); } koerper(k, rund(0, 0, 14, 14, 12), .6, 2.2); koerper(k, rund(0, 0, 5, 5, 8), 0, 1.8); linie(k, 0, 40, -16, 84, 5); linie(k, 0, 40, 16, 84, 5); }); }
/* Vordergrund: liegt vor den Leuten */
const VORN = {
  schutt(k, w, h) { const p = [[-10, h + 10], [-10, h * .8], [w * .12, h * .84], [w * .26, h * .9], [w * .42, h * .93], [w * .6, h * .92], [w * .76, h * .86], [w * .9, h * .82], [w + 10, h * .78], [w + 10, h + 10]]; koerper(k, p, .55, 2.6); innen(k, p, () => { for (let i = 0; i < 46; i++) { const x = RR() * w, y = h * (.82 + RR() * .18), a = RR() * 3, b = w * (.012 + RR() * .014), c = b * .5, C = Math.cos(a), D = Math.sin(a); eck(k, [[-b, -c], [b, -c], [b, c], [-b, c]].map(([u, v]) => [x + u * C - v * D, y + u * D + v * C]), RR() < .4 ? .1 : .4, 1.6); } }); for (const [x, a] of [[.08, -.5], [.93, .45]]) strich(k, [[w * x, h * .96], [w * x + a * 60, h * .7]], 7, 'gleich'); },
  tisch(k, w, h) { eck(k, [[-10, h * .86], [w + 10, h * .86], [w + 10, h + 10], [-10, h + 10]], .5, 2.6); toene(k, 0, h * .86, w, 5, .3); for (let i = 0; i < 6; i++) linie(k, RR() * w * .5, h * (.89 + i * .02), w * (.5 + RR() * .5), h * (.89 + i * .02), .8); },
  werkbank(k, w, h) { VORN.tisch(k, w, h); an(k, w * .5, h * .84, .55, () => { quader(k, -30, -14, 60, 26, .5, 2.2); for (let i = 0; i < 4; i++) koerper(k, rund(-21 + i * 14, -20, 6, 9, 8), .2, 1.8); }); },
  schreibtisch(k, w, h) { VORN.tisch(k, w, h); for (let i = 0; i < 3; i++) eck(k, [[w * .4 + i * 4, h * .9 - i * 3], [w * .58 + i * 4, h * .88 - i * 3], [w * .62 + i * 4, h * .95 - i * 3], [w * .43 + i * 4, h * .97 - i * 3]], 0, 1.3); an(k, w * .7, h * .84, .5, () => { koerper(k, [[-14, 8], [-10, -10], [10, -10], [14, 8]], 1, 1.8); strich(k, [[0, -10], [0, -26]], 7, 'gleich'); }); },
  zaun(k, w, h) { zaun(k, w, h + 4, h * .24); }, reling(k, w, h) { linie(k, -5, h * .8, w + 5, h * .8, 5); linie(k, -5, h * .9, w + 5, h * .9, 3); for (let i = 0; i < 6; i++) linie(k, i * w / 5, h * .8, i * w / 5, h + 5, 4); }, stachel(k, w, h) { stachel(k, w, h + 6, h * .62, 4); },
  betten(k, w, h) { koerper(k, [[-20, h * .84], [w * .3, h * .78], [w * .7, h * .8], [w + 20, h * .84], [w + 20, h + 20], [-20, h + 20]], 0, 2.4); for (let i = 0; i < 6; i++) strich(k, [[w * (.1 + i * .15), h * .82], [w * (.14 + i * .15), h * .92], [w * (.12 + i * .15), h]], 1.6); lasur(k, [[-20, h * .92], [w * .5, h * .9], [w + 20, h * .94], [w + 20, h + 20], [-20, h + 20]], .2); },
  gitter(k, w, h) { for (let i = 0; i < 9; i++) linie(k, w * (i + .5) / 9, -5, w * (i + .5) / 9, h + 5, 6); linie(k, 0, h * .3, w, h * .3, 5); }, glaeser(k, w, h) { VORN.tisch(k, w, h); for (const x of [.3, .44, .62, .76]) koerper(k, [[w * x - 7, h * .78], [w * x + 7, h * .78], [w * x + 5, h * .9], [w * x - 5, h * .9]].flatMap(p => [p, p]), .14, 1.7); koerper(k, [[w * .52 - 8, h * .9], [w * .52 - 8, h * .74], [w * .52 - 3, h * .68], [w * .52 - 3, h * .6], [w * .52 + 3, h * .6], [w * .52 + 3, h * .68], [w * .52 + 8, h * .74], [w * .52 + 8, h * .9]], 1, 1.8); },
  sand(k, w, h) { for (let j = 0; j < 2; j++) for (let i = 0; i < 9; i++) koerper(k, rund(w * (i + (j % 2) * .5) / 8, h * (.94 - j * .09), w * .07, h * .055, 9), .16, 2); }, schilf(k, w, h) { for (let i = 0; i < 26; i++) { const x = RR() * w; strich(k, [[x, h + 5], [x + 3, h * .8], [x + 8 - RR() * 16, h * (.55 + RR() * .2)]], 2.4, 'an'); } },
};
/* ===== TUSCHE: Bildregie =====
   Eine Bildangabe ist eine Zeile, Teile durch | getrennt. Im Szenentext steht sie hinter @ (siehe 03-text.js):
     ort [nacht abend regen schnee rauch brand birken fahne] [+vordergrund] [hoch|flach]
     | person [Platz] [nah|halb|weit|fern] [< oder >] [Haltung] [Miene] [Kleid] [Hut] [jung|alt] [seite|hinten] [Beine] [+ding]
     | sache [x y] [s…] [g…] [r…] [n…] [h…] [boden steht brennt kaputt] [vorn]
   Personen: Namen aus LEUTE, Rollen der Szene, „du“ (wer die Akte führt) und Statisten (STATIST in 05-figuren.js); wer an diesem Tag schon tot ist, fehlt von selbst. Platz und x, y in Prozent des Bildes, auch l ml m mr r.
   Ohne Kleid und Hut gilt, was die Person in diesem Jahr trägt (MODE). Beispiel:
     @ werkstatt | august ml seite ohr | du r +lampe | motor 50 60 */
const HUETE = 'stroh fes schieber schirm feld schiff haube haube0 zylinder homburg damenhut melone kopftuch schwester baske pelzmuetze helm pickel tellerhelm adrian verband barhaupt'.split(' ');
const MIENEN = 'ernst froh zorn angst traurig muede lacht ruft spricht zu schlaf'.split(' ');
const DINGE = 'eis faehnchen brief umschlag zeitung hut schluessel kanne lampe glas spritze koffer kamera schere gewehr buch kerze pinsel propeller geige stock flasche handschuh eimer'.split(' ');
const PLATZ = { l: 17, ml: 34, m: 50, mr: 66, r: 83 }, WETTER = 'mondlos nacht abend regen schnee rauch brand birken fahne'.split(' ');
/* Was sie tragen: [bis Jahr, Kleid und Hut], der letzte Eintrag gilt weiter */
const MODE = {
  august: [[1950, 'weste schieber']], mathilde: [[1950, 'kuechenkleid']], lene: [[1919, 'kinderkleid'], [1960, 'kleid']], jonas: [[1914, 'anzug'], [1918, 'feldgrau feld'], [1960, 'anzug']], kaethe: [[1914, 'bluse'], [1960, 'leder']], willi: [[1914, 'schuerze schieber'], [1918, 'feldgrau feld'], [1960, 'kittel schieber']], egon: [[1918, 'offizier schirm'], [1934, 'anzug'], [1945, 'luftwaffe schirm'], [1960, 'anzug']], otto: [[1918, 'kittel'], [1960, 'kittel schieber']], viktor: [[1918, 'feldgrau'], [1960, 'pullover']], lohmann: [[1918, 'offizier'], [1960, 'luftwaffe schirm']], dora: [[1960, 'kleid']], elsbeth: [[1960, 'sommerkleid']], martha: [[1960, 'schwester schwester']], kalle: [[1936, 'pullover'], [1945, 'luftwaffe schiff'], [1960, 'pullover']],
  ruth: [[1945, 'kinderkleid'], [1960, 'kleid']], emil: [[1945, 'matrosenkind'], [1960, 'pullover']], harlow: [[1918, 'brite'], [1960, 'anzug']], harlow_bruder: [[1960, 'brite schirm']], harlow_sohn: [[1945, 'brite'], [1960, 'anzug']], marcel: [[1918, 'kittel'], [1960, 'lumpen baske']], nina: [[1960, 'russe']], itziar: [[1960, 'kleid']], abbott: [[1960, 'damenmantel damenhut']], maass: [[1960, 'mantel homburg']], kasulke: [[1960, 'kuechenkleid']], tiedge: [[1960, 'frack']], dietz: [[1932, 'freikorps feld'], [1945, 'ss schirm'], [1960, 'mantel']],
  beese: [[1960, 'leder']], fokker: [[1960, 'anzug']], boelcke: [[1960, 'offizier']], immelmann: [[1960, 'offizier']], richthofen: [[1960, 'offizier']], voss: [[1960, 'offizier']], goering: [[1918, 'offizier'], [1960, 'luftwaffe']], udet: [[1960, 'luftwaffe']], milch: [[1960, 'luftwaffe']], moelders: [[1960, 'luftwaffe schirm']], kind1: [[1960, 'pullover']], kind2: [[1960, 'kleid']], kind3: [[1960, 'pullover']],
};
const orden_ = (L, p) => L && p === L.held && L.w.orden ? L.w.orden : ['richthofen', 'boelcke', 'immelmann', 'voss', 'moelders', 'udet', 'goering'].includes(p) ? 3 : p === 'egon' ? 1 : 0;
/* Kleidung dessen, der die Akte führt: nach Alter, Jahr und Station */
function duKleid(L, p, j, a) {
  const bei = ` ${STN[L.stn]?.bei || ''} `, ist = m => bei.includes(` ${m} `); if (p === 'hannes' && a < 14) return 'hemd schieber'; if (p === 'hannes' && j < 1914) return ist('flug') ? 'leder' : 'kittel schieber';
  if (ist('kz')) return j < 1938 ? 'drillich' : 'haeftling'; if (ist('haft')) return j < 1920 ? 'feldgrau' : ist('gericht') || j < 1939 || j > 1945 ? 'lumpen' : mannVon(L, p) ? 'luftwaffe' : 'kleid'; if (!mannVon(L, p)) return ist('flug') ? 'leder' : MODE[p]?.at(-1)[1] || 'kleid';
  if (ist('spanien')) return 'leder'; if (ist('soldat')) return j < 1920 ? (L.w.orden || L.w.siege > 2 ? 'offizier' : 'feldgrau') : j < 1933 ? 'leder' : j < 1946 ? 'luftwaffe' : 'pullover'; if (ist('werkstatt') || ist('lehre') || ist('arm')) return 'kittel schieber'; if (ist('flug') || ist('front1')) return 'leder'; return ist('segeln') ? 'pullover' : 'anzug';
}
const saatVon = t => { let q = 7; for (const c of t) q = Math.imul(q, 31) + c.charCodeAt(0) | 0; return q; };
/* Alles, was der Zeichner über eine Person wissen muss */
function aussehen(L, p, d, nr = 0) {
  const j = +d.slice(0, 4), st = STATIST[p]; if (st) { const RR = wuerfler(saatVon(st[2] || p + d + (nr || ''))), q = st[1].split(' '), w = q.includes('w'), kl = q.includes('kind') ? .8 : 0; return { g: { haar: w ? kl ? 'zoepfe' : 'dutt' : ['scheitel', 'platt', 'rasur', 'wirbel', 'kurz'][RR() * 5 | 0], hf: RR(), kn: RR(), na: .85 + RR() * .4, b: .94 + RR() * .16, lg: .92 + RR() * .14, au: .85 + RR() * .2, haut: q.includes('dunkel') ? .52 : 0, bart: q.includes('bart') ? 'schnauz' : w || kl || q.includes('jung') ? 0 : j < 1920 && RR() < .55 ? ['schnauz', 'strich', 'walross'][RR() * 3 | 0] : RR() < .12 ? 'strich' : 0, ...AUSSEHEN[st[2]] }, w, kl, alt: q.includes('alt') ? .85 : kl ? 0 : q.includes('jung') ? RR() * .14 : .12 + RR() * .4, jahr: j, kleid: q[0] === 'haeftling' && j < 1938 ? 'drillich' : q[0], hut: q.slice(1).find(x => HUETE.includes(x)) || 0 }; }
  const geb = L?.leute[p]?.geb || LEUTE[p]?.geb || '1890-01-01', a = j - +geb.slice(0, 4) + (d.slice(5) >= geb.slice(5) ? 0 : -1), w = !mannVon(L, p), m = MODE[p] || [[1960, w ? 'kleid' : 'anzug']], q = (L && p === L.held ? duKleid(L, p, j, a) : p === 'hannes' ? 'leder' : (m.find(z => j <= z[0]) || m.at(-1))[1]).split(' ');
  return { g: AUSSEHEN[p] || AUSSEHEN.hannes, w, kl: Math.max(0, Math.min(1, (16.5 - a) / 8)), alt: Math.max(0, Math.min(1, (a - 22) / 46)), jahr: j, kleid: a < 13 && p !== 'hannes' ? w ? 'kinderkleid' : 'matrosenkind' : q[0], hut: a < 12 ? 0 : q[1] || 0, jungbart: a < 21, orden: orden_(L, p), zeichen: 1 };
}
/* Sachen im Bild: Bezugspunkt unten in der Mitte, Größe s in Prozent */
const SACHE = {
  cello: (k, s) => an(k, 0, 0, s, () => { // an einen Stuhl gelehnt, eine Saite fehlt
    k.save(); k.rotate(.16); koerper(k, [[-26, -8], [-34, -26], [-22, -44], [-28, -64], [-12, -80], [12, -80], [28, -64], [22, -44], [34, -26], [26, -8], [0, -2]], .6, 2.6); strich(k, [[0, -78], [1, -138]], 7, 'gleich'); koerper(k, rund(0, -142, 7, 7, 8), .8, 1.8); for (const q of [-5, 1, 6]) strich(k, [[q * .6, -132], [q, -26]], 1, 'gleich', HL); strich(k, [[-10, -40], [10, -40]], 3, 'gleich', PAP); for (const q of [-14, 14]) strich(k, [[q, -34], [q * .8, -44], [q, -54]], 1.8, 'gleich', PAP); strich(k, [[0, -4], [0, 12]], 2, 'spitz'); k.restore(); }),
  kaefig: (k, s) => an(k, 0, 0, s, () => { // Vogelbauer mit einem Kanarienvogel
    quader(k, -30, -8, 60, 8, .7, 2); for (let i = 0; i < 9; i++) { const x = -27 + i * 6.75; strich(k, [[x, -8], [x, -54], [x * .62, -74], [0, -82]], 1.5, 'gleich'); } strich(k, [[-28, -40], [28, -40]], 1.6, 'gleich'); koerper(k, rund(0, -87, 5, 5, 8), 0, 1.8); strich(k, [[-20, -26], [20, -26]], 2.4, 'gleich'); koerper(k, [[-10, -28], [-20, -20], [-6, -26], [4, -28], [9, -36], [6, -43], [-1, -42], [-6, -36]], .06, 2); flaeche(k, rund(5, -39, 1.3, 1.3, 6)); strich(k, [[9, -38], [14, -37]], 2, 'spitz'); }),
  reifen: (k, s) => an(k, 0, 0, s, () => { // Autoreifen, halb im Wasser
    koerper(k, rund(0, -12, 54, 24, 18), .86, 3); koerper(k, rund(0, -15, 27, 10, 14), .2, 2); for (let i = 0; i < 12; i++) { const w = i / 12 * 6.283; strich(k, [[Math.cos(w) * 44, -12 + Math.sin(w) * 19], [Math.cos(w) * 52, -12 + Math.sin(w) * 23]], 1.6, 'gleich', HL); } strich(k, [[-78, 8], [-40, 13], [10, 10], [52, 14], [84, 7]], 2, 'an'); }),
  ofen: (k, s) => an(k, 0, 0, s, () => { // Blechofen, mit dem man Motoren vorwärmt
    quader(k, -24, -52, 48, 48, .6, 2.4); quader(k, -13, -40, 26, 20, 0, 2); flaeche(k, [[-10, -22], [-6, -36], [0, -28], [5, -38], [10, -22]]); for (const x of [-20, 16]) quader(k, x, -5, 5, 6, 1, 1.4); strich(k, [[10, -52], [10, -74], [40, -86], [66, -86]], 8, 'gleich'); strich(k, [[-34, -90], [-30, -70], [-22, -62]], 1.4, 'an'); }),
  flasche: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-15, 0], [-16, -46], [-7, -60], [-6, -82], [6, -82], [7, -60], [16, -46], [15, 0]], .7, 2.4); strich(k, [[-9, -8], [-10, -44]], 3, 'an', HL); quader(k, -5, -90, 10, 9, .3, 1.8); }),
  schildkroete: (k, s) => an(k, 0, 0, s, () => { // Riesenschildkröte von der Seite, Kopf nach links
    for (const [x, w] of [[-52, 15], [44, 16]]) { koerper(k, [[x - w, -34], [x - w - 2, -8], [x - w + 2, 0], [x + w, 0], [x + w - 1, -10], [x + w - 3, -36]], .5, 2.2); for (let i = 0; i < 4; i++) strich(k, [[x - w + 4 + i * 7, -3], [x - w + 5 + i * 7, 0]], 2, 'gleich'); }
    koerper(k, [[-66, -44], [-88, -56], [-104, -74], [-122, -78], [-134, -68], [-130, -58], [-112, -54], [-98, -40], [-78, -26], [-62, -28]], .34, 2.3); flaeche(k, rund(-121, -69, 2.6, 2.6, 7)); strich(k, [[-133, -63], [-120, -61], [-112, -62]], 1.6); for (let i = 0; i < 5; i++) strich(k, [[-96 + i * 7, -58 + i * 6], [-90 + i * 7, -44 + i * 5]], 1.2);
    const p = [[-78, -28], [-70, -58], [-40, -88], [0, -98], [40, -88], [70, -58], [80, -28], [40, -20], [-40, -20]]; koerper(k, p, .55, 3); innen(k, p, () => { for (const [x, y, r] of [[-46, -56, 15], [-16, -70, 17], [16, -70, 17], [46, -56, 15], [-32, -34, 13], [0, -40, 15], [32, -34, 13]]) { const q = []; for (let i = 0; i < 6; i++) q.push([x + Math.cos(i * 1.047) * r, y + Math.sin(i * 1.047) * r * .82]); umriss(k, q, 1.8); umriss(k, q.map(([a, b]) => [x + (a - x) * .55, y + (b - y) * .55]), 1); } lasur(k, [[-80, -20], [80, -20], [80, -40], [-80, -36]], .35); });
    strich(k, [[78, -26], [92, -18], [96, -10]], 4, 'spitz'); }),
  guernicabild: (k, s) => an(k, 0, 0, s, () => { // Ein breites graues Bild an der Wand, nur Scherben von Hell und Dunkel, keine Nachzeichnung
    quader(k, -150, -118, 300, 104, .75, 3); const p = [[-150, -118], [150, -118], [150, -14], [-150, -14]]; innen(k, p, () => { for (let i = 0; i < 26; i++) { const x = -146 + RR() * 292, y = -112 + RR() * 92, r = 10 + RR() * 22, a = RR() * 6.3; const q = [0, 1, 2].map(j => [x + Math.cos(a + j * 2.1 + RR() * .5) * r, y + Math.sin(a + j * 2.1) * r]); flaeche(k, q, i % 3 ? HL : PAP); umriss(k, q, 1.2); } for (let i = 0; i < 9; i++) strich(k, [[-140 + i * 33, -22 - RR() * 20], [-124 + i * 33, -70 - RR() * 30]], 2.2, 'spitz'); }); umriss(k, p, 2.6); }),
  namentafeln: (k, s) => an(k, 0, 0, s, () => { // Reihen von Jungen, jeder mit einer Tafel an einem Stock
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -112 + i * 27 + r * 9, y = -34 + r * 17, g = .62 + r * .19; linie(k, x, y, x, y - 58 * g, 1.8); quader(k, x - 11 * g, y - 76 * g, 22 * g, 20 * g, 0, 1.6); for (let j = 0; j < 2; j++) strich(k, [[x - 7 * g, y - (70 - j * 7) * g], [x + (3 + RR() * 4) * g, y - (70 - j * 7) * g]], 1.3, 'gleich'); koerper(k, rund(x, y - 28 * g, 5 * g, 6 * g, 8), .2, 1.4); koerper(k, [[x - 8 * g, y - 20 * g], [x + 8 * g, y - 20 * g], [x + 9 * g, y + 4], [x - 9 * g, y + 4]], .7, 1.4); } }),
  motor: (k, s) => motor(k, 0, -62 * s, s), kiste: (k, s) => { quader(k, -30 * s, -36 * s, 60 * s, 36 * s, .3, 2); strich(k, [[-30 * s, -36 * s], [30 * s, 0]], 2, 'gleich'); linie(k, -30 * s, -24 * s, 30 * s, -24 * s, 1.4); }, sarg: (k, s) => { eck(k, [[-62 * s, 0], [-66 * s, -20 * s], [-50 * s, -34 * s], [54 * s, -34 * s], [66 * s, -20 * s], [62 * s, 0]], .5, 2.4); linie(k, -65 * s, -20 * s, 65 * s, -20 * s, 2); },
  handwagen: (k, s) => an(k, 0, 0, s, () => { eck(k, [[-58, -30], [-50, -52], [46, -52], [52, -30]], .5, 2); for (const x of [-34, 30]) { koerper(k, rund(x, -16, 16, 16, 12), 0, 2.4); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; linie(k, x - Math.cos(a) * 14, -16 - Math.sin(a) * 14, x + Math.cos(a) * 14, -16 + Math.sin(a) * 14, 1.2); } } koerper(k, [[-46, -52], [-40, -74], [-10, -82], [22, -76], [42, -52]], .2, 2); strich(k, [[-30, -70], [-4, -58], [26, -72]], 1.4); strich(k, [[52, -34], [86, -22], [104, -4]], 4, 'an'); }),
  auto: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-80, -16], [-80, -44], [-46, -48], [-36, -78], [30, -78], [38, -48], [76, -42], [82, -16]].flatMap(p => [p, p]), 1, 2); quader(k, -30, -72, 26, 22, 0, 1.6); quader(k, 2, -72, 26, 22, 0, 1.6); strich(k, [[44, -42], [74, -36]], 2, 'gleich', HL); for (const x of [-50, 50]) { koerper(k, rund(x, -12, 17, 17, 12), 1, 2); koerper(k, rund(x, -12, 9, 9, 9), 0, 1.6); } koerper(k, rund(80, -34, 6, 7, 8), 0, 2); }),
  lkw: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-100, -20], [-100, -86], [-86, -98], [6, -98], [16, -86], [16, -20]].flatMap(p => [p, p]), .4, 2.2); for (let i = 0; i < 4; i++) strich(k, [[-90 + i * 26, -22], [-92 + i * 26, -60], [-84 + i * 26, -96]], 1.4); quader(k, 18, -70, 38, 52, .7, 2); quader(k, 24, -64, 24, 20, 0, 1.6); quader(k, 56, -46, 36, 28, .7, 2); for (const x of [-70, -30, 70]) { koerper(k, rund(x, -13, 16, 16, 11), 1, 2); koerper(k, rund(x, -13, 6, 6, 8), 0, 1.4); } }),
  lok: (k, s) => lok(k, 0, 0, 100 * s), klavier: (k, s) => an(k, 0, 0, s, () => { quader(k, -54, -104, 108, 104, 1, 2.2); quader(k, -58, -58, 116, 14, 0, 2); for (let i = 0; i < 18; i++) if (i % 7 !== 2 && i % 7 !== 6) quader(k, -54 + i * 6.2, -58, 3, 8, 1, 0); quader(k, -20, -94, 40, 26, 0, 1.6); for (let i = 0; i < 4; i++) linie(k, -16, -88 + i * 5, 16, -88 + i * 5, 1); }),
  grammophon: (k, s) => an(k, 0, 0, s, () => { quader(k, -24, -24, 48, 24, .6, 2); koerper(k, [[0, -24], [6, -46], [-10, -76], [30, -92], [52, -62], [20, -44], [10, -24]], .3, 2); flaeche(k, rund(24, -76, 20, 14, 10)); }), hund: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-34, 0], [-32, -26], [-10, -34], [18, -34], [22, -52], [38, -54], [50, -44], [36, -36], [32, -20], [30, 0], [22, 0], [20, -16], [-18, -14], [-24, 0]], .7, 2); strich(k, [[-32, -26], [-46, -40], [-44, -50]], 5, 'an'); flaeche(k, [[24, -52], [20, -36], [28, -40]]); }),
  pferd: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-56, -50], [-50, -78], [-14, -76], [22, -82], [38, -112], [50, -116], [74, -92], [68, -84], [52, -92], [44, -60], [34, -46], [-40, -44]], .7, 2.2); for (const x of [-48, -36, 24, 36]) strich(k, [[x, -48], [x + 3, -24], [x, 0]], 7, 'gleich'); strich(k, [[-56, -72], [-70, -52], [-68, -26]], 7, 'an'); strich(k, [[24, -84], [36, -108], [48, -118]], 7, 'spitz'); }),
  keile: (k, s) => an(k, 0, 0, s, () => { /* Propeller mit Stahlkeilen, schräg an die Wand gelehnt */ for (const v of [1, -1]) { k.save(); k.translate(0, -100); k.rotate(.42); k.scale(1, v); koerper(k, [[-7, -8], [-15, -40], [-13, -84], [-3, -106], [8, -100], [11, -70], [9, -32], [6, -8]], .62, 2.4); strich(k, [[-7, -30], [-6, -66], [0, -96]], 1.2, 'gleich', HL); eck(k, [[-20, -40], [-1, -58], [18, -40], [16, -32], [-18, -32]], 0, 2.6); linie(k, -1, -58, -1, -32, 1.6); for (const [x, y] of [[-10, -38], [7, -40], [3, -48]]) flaeche(k, rund(x, y, 2.2, 1.6, 7)); k.restore(); } koerper(k, rund(0, -100, 15, 15, 14), .3, 2.4); koerper(k, rund(0, -100, 6, 6, 10), 1, 1.6); for (let i = 0; i < 6; i++) flaeche(k, rund(Math.cos(i * 1.047) * 10.5, -100 + Math.sin(i * 1.047) * 10.5, 1.5, 1.5, 6)); }),
  fallschirm: (k, s) => an(k, 0, 0, s, () => { const p = [[-44, -70], [-36, -100], [0, -116], [36, -100], [44, -70], [28, -76], [14, -70], [0, -76], [-14, -70], [-28, -76]]; koerper(k, p, .08, 2); for (const x of [-44, -14, 14, 44]) linie(k, x, -70, 0, -18, .9); for (const x of [-14, 14]) strich(k, [[x, -71], [x * .8, -98], [0, -116]], 1.1); flaeche(k, rund(0, -14, 4, 5, 8)); strich(k, [[0, -10], [1, 6]], 7, 'gleich'); strich(k, [[-1, 4], [-3, 18]], 4, 'gleich'); strich(k, [[1, 4], [5, 17]], 4, 'gleich'); }),
  schiff: (k, s) => an(k, 0, 0, s, () => { eck(k, [[-110, -22], [110, -28], [92, 0], [-94, 0]], .8, 2); quader(k, -40, -46, 74, 22, .4, 2); quader(k, -14, -78, 14, 32, 1, 2); quader(k, 10, -74, 14, 28, 1, 2); linie(k, -70, -24, -70, -84, 2.4); linie(k, 66, -26, 66, -80, 2.4); rauch(k, [-6, -80], [-90, -120], 22); }),
  boot: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-46, -18], [0, -10], [48, -20], [34, 0], [-34, 0]], .5, 2.2); }), panzer: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-70, -4], [-78, -20], [-66, -34], [66, -34], [78, -20], [68, -4]], 1, 2); for (let i = 0; i < 6; i++) koerper(k, rund(-50 + i * 20, -15, 8, 8, 9), .2, 1.6); eck(k, [[-70, -34], [-60, -52], [50, -52], [72, -34]], .5, 2.2); eck(k, [[-34, -52], [-28, -74], [26, -74], [34, -52]], .5, 2.2); quader(k, 28, -68, 66, 7, .7, 1.8); }), tank: (k, s) => an(k, 0, 0, s, () => { // Mark IV: Raute, die Kette läuft oben herum, Erker mit Kanone, Balken auf dem Dach
    const R = [[-84, -14], [-94, -34], [-88, -50], [-34, -76], [50, -84], [90, -72], [100, -58], [94, -40], [56, -2], [-66, 0]], I = [[-74, -18], [-81, -34], [-76, -44], [-31, -66], [48, -74], [83, -64], [89, -55], [84, -43], [51, -11], [-61, -9]];
    eck(k, [[-20, -76], [-16, -92], [24, -95], [30, -80]], .6, 2); eck(k, R, .75, 3); eck(k, I, .28, 2);
    for (let i = 0; i < R.length; i++) { const a = R[i], b = R[(i + 1) % R.length], c = I[i], d = I[(i + 1) % I.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7)); for (let q = 0; q < n; q++) { const t = q / n; strich(k, [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t]], 1.3); } }
    eck(k, [[-20, -60], [32, -63], [40, -26], [-24, -23]], .5, 2.2); quader(k, 28, -50, 42, 7, .8, 1.8); koerper(k, rund(28, -46, 8, 11, 9), .6, 1.8); quader(k, -12, -52, 14, 5, .9, 1.2); for (const [x, y] of [[-62, -30], [-46, -48], [58, -60], [72, -46]]) koerper(k, rund(x, y, 1.6, 1.6, 6), .9, 1); }),
  kanone: (k, s) => an(k, 0, 0, s, () => { strich(k, [[-10, -34], [70, -96]], 11, 'gleich'); koerper(k, rund(-14, -26, 26, 26, 12), .3, 3); for (let i = 0; i < 6; i++) { const a = i * 1.05; linie(k, -14, -26, -14 + Math.cos(a) * 24, -26 + Math.sin(a) * 24, 2.4); } linie(k, -30, -30, -84, 0, 7); }),
  explosion: (k, s) => an(k, 0, 0, s, () => { const p = Array.from({ length: 22 }, (_, i) => { const a = -i / 21 * 3.14, r = i % 2 ? 92 + RR() * 30 : 42; return [Math.cos(a) * r * .8, Math.sin(a) * r]; }); flaeche(k, p.flatMap(q => [q, q])); flaeche(k, p.map(([x, y]) => [x * .56, y * .56]), PAP); spritzer(k, 0, -60, 110, 34, 4); }), scheinwerfer: (k, s) => { for (const [a, b] of [[-.5, .9], [.1, 1], [.6, .8]]) { k.save(); k.rotate(a); kegel(k, 0, 0, 0, 0); k.fillStyle = 'rgba(241,233,215,.3)'; k.beginPath(); k.moveTo(-3, 0); k.lineTo(3, 0); k.lineTo(26 * s, -420 * s * b); k.lineTo(-26 * s, -420 * s * b); k.fill(); k.restore(); } },
  flak: (k, s) => { for (let i = 0; i < 7; i++) { const x = (RR() - .5) * 300 * s, y = -RR() * 150 * s, r = (7 + RR() * 9) * s; flaeche(k, rund(x, y, r, r * .8, 8).map(q => [q[0] + (RR() - .5) * r * .7, q[1] + (RR() - .5) * r * .7])); spritzer(k, x, y, r * 2.2, 6, 2); } }, /* Das Tor von Thiepval (Lutyens, 1932): Blöcke in Stufen, ein hoher Bogen in der Mitte */
  thiepval: (k, s) => an(k, 0, 0, s, () => { const B = (x, b, h) => [[x - b, 0], [x - b, 0], [x - b, 0], [x - b, -h], ...Array.from({ length: 9 }, (_, i) => [x - Math.cos(i / 8 * 3.1416) * b, -h - Math.sin(i / 8 * 3.1416) * b]), [x + b, -h], [x + b, 0], [x + b, 0], [x + b, 0]]; for (const [b, u, o, q] of [[104, 0, 60, .34], [80, 60, 100, .42], [54, 100, 142, .34], [36, 142, 170, .42], [26, 170, 182, .3]]) { quader(k, -b, -o, b * 2, o - u, q, 2); quader(k, -b - 2, -o - 3, b * 2 + 4, 5, 0, 1.2); } for (const x of [-78, 78]) flaeche(k, B(x, 12, 30)); for (const x of [-46, 46]) flaeche(k, B(x, 8, 34)); flaeche(k, B(0, 25, 86)); flaeche(k, B(4, 15, 78), PAP); for (const x of [-38, 38]) umriss(k, rund(x, -120, 7, 7, 10), 1.4); for (let i = 0; i < 4; i++) linie(k, -112 - i * 5, i * 3, 112 + i * 5, i * 3, 1.1); linie(k, 0, -182, 0, -206, 1.8); }),
  kreuz: (k, s) => { linie(k, 0, 0, 0, -60 * s, 6 * s); linie(k, -20 * s, -42 * s, 20 * s, -42 * s, 6 * s); }, litfass: (k, s) => an(k, 0, 0, s, () => { quader(k, -30, -128, 60, 128, .1, 2.2); eck(k, [[-36, -128], [0, -148], [36, -128]], 1, 2); for (const [x, y, w, h, t] of [[-28, -120, 32, 44, .5], [6, -112, 22, 36, 1], [-24, -68, 46, 52, .3]]) quader(k, x, y, w, h, t, 1.4); toene(k, -30, -128, 14, 128, .24); }),
  bett: (k, s) => an(k, 0, 0, s, () => { strich(k, [[-72, 0], [-72, -62]], 4, 'gleich'); strich(k, [[72, 0], [72, -44]], 4, 'gleich'); koerper(k, [[-74, -14], [-70, -34], [-20, -40], [66, -36], [76, -14]], 0, 2.2); koerper(k, [[-68, -34], [-66, -52], [-34, -52], [-32, -36]], .06, 1.8); lasur(k, [[-20, -34], [70, -30], [74, -14], [-20, -14]], .2); }), klavierhocker: 0, tafel: (k, s) => { quader(k, -44 * s, -70 * s, 88 * s, 56 * s, 1, 2.6); for (let i = 0; i < 4; i++) strich(k, [[-36 * s, (-60 + i * 11) * s], [(6 + RR() * 26) * s, (-60.6 + i * 11) * s]], 1.6, 'gleich', HL); },
  koffer: (k, s) => an(k, 0, -60 * s, s, () => ding(k, 'koffer', 0, 0)), fahrrad: (k, s) => an(k, 0, 0, s, () => { for (const x of [-32, 32]) umriss(k, rund(x, -22, 22, 22, 14), 2.4); strich(k, [[-32, -22], [-10, -54], [22, -52], [32, -22]], 2.6, 'gleich'); strich(k, [[-32, -22], [0, -22], [22, -52]], 2.4, 'gleich'); strich(k, [[0, -22], [-10, -54], [-14, -62]], 2.4, 'gleich'); strich(k, [[-22, -62], [-6, -62]], 5, 'gleich'); strich(k, [[22, -52], [18, -66], [8, -68]], 2.6, 'gleich'); }), krokodil: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-80, -4], [-40, -14], [-6, -20], [26, -16], [44, -20], [84, -10], [84, -4], [40, 0], [-30, 2]], .8, 2.2); strichlage(k, -50, -14, 24, -19, 3, -6, 13, 2); flaeche(k, rund(38, -20, 4, 4, 7)); }),
  papagei: (k, s) => an(k, 0, 0, s, () => { linie(k, 0, 0, 0, -50, 4); linie(k, -22, -50, 22, -50, 4); koerper(k, [[-8, -52], [-14, -76], [-4, -98], [10, -100], [18, -90], [12, -84], [12, -66], [2, -52], [-6, -30], [-12, -32]], .5, 2); flaeche(k, [[14, -94], [24, -88], [16, -82]]); flaeche(k, rund(8, -92, 2, 2, 6)); strich(k, [[-8, -78], [-4, -64], [-8, -48]], 3); }), bruch: (k, s) => an(k, 0, 0, s, () => { rauch(k, [0, -20], [-40, -150], 34); flugzeug(k, 'taube', 0, -28, 11, { gier: 30, nick: -46, roll: 30, laeuft: 0, kaputt: 1, kopfe: 0 }); for (let i = 0; i < 12; i++) { const x = (RR() - .5) * 150; linie(k, x, -4, x + (RR() - .5) * 46, -8 - RR() * 26, 2 + RR() * 2); } spritzer(k, 0, -8, 80, 22, 3); }),
  rauch: (k, s) => rauch(k, [0, 0], [-60 * s, -190 * s], 34 * s), graben: (k, s) => 0, fahne: (k, s) => fahne(k, -22 * s, -140 * s, 44 * s, 130 * s), trikolore: (k, s) => { for (const [i, q] of [[0, .85], [1, 0], [2, .5]]) quader(k, (4 + i * 26) * s, -150 * s, 26 * s, 50 * s, q, 1.6); linie(k, 2 * s, 0, 2 * s, -158 * s, 4); }, ballon: (k, s) => an(k, 0, 0, s, () => { koerper(k, [[-50, -60], [-20, -82], [30, -80], [58, -60], [30, -42], [-20, -42]], .3, 2); linie(k, 0, -42, 0, 0, 1); }), kamera: (k, s) => an(k, 0, 0, s, () => { for (const x of [-26, 0, 26]) linie(k, 0, -86, x, 0, 4); quader(k, -26, -124, 48, 38, 1, 2); koerper(k, rund(30, -106, 9, 12, 9), .3, 2); koerper(k, rund(-8, -134, 14, 14, 11), .6, 2); }), galgen: 0, tuer: (k, s) => { quader(k, -34 * s, -170 * s, 68 * s, 170 * s, .7, 2.6); flaeche(k, rund(24 * s, -84 * s, 3, 3, 6), PAP); }, menge: (k, s, a) => menge(k, -90 * s, 90 * s, 0, 60 * s, 14, a.jahr), leute: (k, s, a) => menge(k, -46 * s, 46 * s, 0, 60 * s, 6, a.jahr), glut: (k, s, t) => { if (t.nacht) return feuerschein(k, s); for (let i = 0; i < 3; i++) rauch(k, [(i - 1) * 60 * s, 0], [(i - 1) * 60 * s + 50, -190 * s], 30 * s); }, dorf: (k, s) => dorfklein(k, 0, 0, 26 * s), london: (k, s) => { for (let i = 0; i < 60; i++) { const q = RR(), x = (RR() - .5) * 420 * s, y = -q * 90 * s; quader(k, x, y, (8 + RR() * 14) * s, (5 + RR() * 9) * s, RR() * .8, .9); } strich(k, [[-220 * s, -30 * s], [-90 * s, -60 * s], [-20 * s, -20 * s], [60 * s, -56 * s], [220 * s, -26 * s]], 13 * s, 'gleich', PAP); },
};
const BEINE = ['steht', 'geht', 'sitzt', 'kniet'], GROESSE = ['nah', 'halb', 'weit', 'fern'], SICHTEN = ['seite', 'hinten'], VORNE = () => Object.keys(VORN);
/* Bildangabe lesen. wer(name) löst Rollen auf */
function liesBild(t, wer = p => p) {
  const teile = t.split('|').map(x => x.trim().split(/\s+/)), [o, ...rest] = teile, b = { ort: o[0], t: {}, vorn: [], hoch: 0, leute: [], sachen: [], fehler: [] };
  if (!ORTE[b.ort]) b.fehler.push('Ort ' + b.ort); for (const q of o.slice(1)) if (q === 'mondlos') { b.t.mond = 0; b.t.nacht = 1; } else if (WETTER.includes(q)) b.t[q] = 1; else if (q[0] === '+' && VORN[q.slice(1)]) b.vorn.push(q.slice(1)); else if (q === 'hoch') b.hoch = 1; else if (q === 'flach') b.hoch = -1; else b.fehler.push('Ort: ' + q);
  for (const [n, ...w] of rest) {
    const zahl = w.filter(x => /^-?\d+$/.test(x)).map(Number);
    if (SACHE[n] || FLUG[n]) { const s = { n, x: zahl[0] ?? 50, y: zahl[1] ?? 80 }; for (const q of w) { const m = q.match(/^([sgrnh])(-?\d+)$/); if (m) s[{ s: 's', g: 'gier', r: 'roll', n: 'nick', h: 'hoch' }[m[1]]] = +m[2]; else if (['boden', 'steht', 'brennt', 'kaputt', 'vorn', 'links'].includes(q)) s[q] = 1; else if (!/^-?\d+$/.test(q)) b.fehler.push(n + ': ' + q); } b.sachen.push(s); continue; }
    const p = wer(n), a = { p, n }; if (!LEUTE[p] && !STATIST[p] && p !== 'du' && p !== 'held' && p !== 'ehe') { b.fehler.push('Person ' + n); continue; }
    if (zahl.length) { a.x = zahl[0]; if (zahl.length > 1) a.y = zahl[1]; }
    for (const q of w) { if (/^-?\d+$/.test(q)) continue; if (PLATZ[q]) a.x ??= PLATZ[q]; else if (q === '<' || q === '>') a.blick = q; else if (GROESSE.includes(q)) a.g = q; else if (q[0] === '+' && DINGE.includes(q.slice(1))) a.ding = q.slice(1); else if (q === 'barhaupt') a.hut = 0; else if (q === 'jung' || q === 'alt') a.alt = q === 'alt' ? .85 : .05; else if (MIENEN.includes(q)) { a.mimik = q; if (q === 'ruft') a.pose ??= 'ruft'; } else if (HALTUNG[q]) a.pose = q; else if (BEINE.includes(q)) a.beine = q; else if (SICHTEN.includes(q)) a.sicht = q; else if (q === 'liegt') a.liegt = 1; else if (q === 'wunde') a.wunde = 1; else if (HUETE.includes(q) && !(q === 'schwester' && a.hut !== undefined)) a.hut = q; else if (KLEID[q]) a.kleid = q; else b.fehler.push(n + ': ' + q); }
    b.leute.push(a);
  }
  return b;
}
const BB = 424; // Bildbreite in Spielpunkten
function rahmenlinie(k, w, h, s = 3) { const e = 3; for (const [a, b] of [[[e, e + 1], [w - e, e]], [[w - e, e - 1], [w - e - 1, h - e]], [[w - e + 1, h - e], [e - 1, h - e - 1]], [[e + 1, h - e + 1], [e, e]]]) strich(k, zitter(a, b, 6, 1.2), s, 'gleich'); }
/* Das fertige Bild als Leinwand. b = gelesene Bildangabe, L Leben (für Alter und Kleidung), d Datum */
function tuBild(b, L, d, { saat = 1, s = 2, rede } = {}) {
  /* Wer die Akte führt, steht nicht zweimal da; wer tot oder noch nicht geboren ist, auch nicht */
  const da = new Set(), lebend = q => { const p = q.p === 'du' || q.p === 'held' ? L?.held : q.p === 'ehe' ? L?.ehe : q.p; if (!p && q.p === 'ehe' || p && LEUTE[p] && (da.has(p) || !rede && L?.buch && !lebt(L, p) && L.leute[p]?.tot !== d)) return false; if (LEUTE[p]) da.add(p); return true; };
  const dabei = [...b.leute].sort((a, c) => (c.p === 'du') - (a.p === 'du')).filter(lebend), wer = b.leute.filter(a => dabei.includes(a));
  const h = rede ? rede.h : b.hoch > 0 ? 300 : b.hoch < 0 ? 176 : 240, w = BB, c = leinwand(w * s, h * s), k = stift(c, 1), jahr = d >= '1945-05-08' && d < '1946' ? 1946 : +d.slice(0, 4), t = { ...b.t, jahr, dunkel: d >= '1939-09-01' && d < '1945-05-08', spanien: / spanien /.test(` ${STN[L?.stn]?.bei || ''} `) }, dunkel = t.nacht && !DRINNEN.includes(b.ort); if (+d.slice(5, 7) > 4 && +d.slice(5, 7) < 11 && b.ort !== 'schnee') t.schnee = 0; /* im Sommer schneit es auch in einer Winterszene nicht */ k.scale(s, s); k.lineJoin = 'round'; const R0 = RR; RR = wuerfler(saat); MS = 1;
  try {
    k.fillStyle = PAP; k.fillRect(0, 0, w, h); const O = ORTE[b.ort] || ORTE.leer;
    if (rede) { k.save(); const z = 1.45; k.translate(rede.links ? -w * .02 : w * (1 - z) + 8, -h * .12); k.scale(z, z); O(k, w, Math.max(h, 210), t); k.restore(); k.fillStyle = t.nacht ? 'rgba(241,233,215,.14)' : 'rgba(241,233,215,.42)'; k.fillRect(0, 0, w, h); }
    else O(k, w, h, t);
    if (!rede) for (const x of b.sachen.filter(x => !x.vorn)) sache(k, x, w, h, t);
    const n = wer.length, le = wer.map((a, i) => ({ ...a, x: a.x ?? (n === 1 ? 50 : n === 2 ? [30, 70][i] : 18 + i * 64 / (n - 1)) })), mitte = le.reduce((q, a) => q + a.x, 0) / (n || 1);
    const zahl = {}; for (const a of le) mal(k, { ...a, nr: zahl[a.p] = (zahl[a.p] ?? -1) + 1 }, L, d, w, h, a.blick ? a.blick === '<' : n > 1 ? a.x > mitte : a.x > 55, rede, dunkel);
    if (!rede) { for (const v of b.vorn) VORN[v](k, w, h, t); for (const x of b.sachen.filter(x => x.vorn)) sache(k, x, w, h, t); }
    if (!DRINNEN.includes(b.ort)) wetter(k, w, h, t); if (rede) blase(k, rede.bx, rede.by, rede.bw, rede.bh, rede.zx, rede.zy); rahmenlinie(k, w, h); aufPapier(c, s * .85);
    k.globalCompositeOperation = 'destination-in'; k.fillStyle = '#000'; const e = .8; zug(k, [...zitter([e, e], [w - e, e], 14, 1), ...zitter([w - e, e], [w - e, h - e], 9, 1), ...zitter([w - e, h - e], [e, h - e], 14, 1), ...zitter([e, h - e], [e, e], 9, 1)]); k.closePath(); k.fill();
  } finally { RR = R0; MS = 1; }
  c.w = w; c.h = h; return c;
}
function sache(k, x, w, h, t) { const X = x.x / 100 * w, Y = x.y / 100 * h; if (FLUG[x.n]) flugzeug(k, x.n, X, Y, x.s ? x.s / 10 : 9, { gier: x.gier ?? 25, roll: x.roll || 0, nick: x.nick || 0, hoch: x.hoch ?? (x.boden ? 12 : 16), boden: x.boden, laeuft: !x.steht, brennt: x.brennt, kaputt: x.kaputt, kz: t.jahr >= 1933 && !t.spanien, spanien: t.spanien }); else an(k, X, Y, 1, () => SACHE[x.n](k, (x.s || 100) / 100, t), x.links); }
/* In dunklen Bildern bekommt jeder einen hellen Rand, sonst verschwindet Schwarz in Schwarz: erst der Umriss in Papierfarbe, darüber die Figur */
const DRINNEN = 'werkstatt halle messe zelt lazarett zelle amt buero klasse kueche stube salon kaufhaus turnhalle treppe atelier fabrik gericht zug kabine leer keller kirche'.split(' ');
function lichtrand(k, f) { const m = k.getTransform(), { width: w, height: h } = k.canvas, a = leinwand(w, h), q = stift(a, 1), c = leinwand(w, h), r = stift(c, 1), e = 1.5 * m.a; q.setTransform(m); q.lineJoin = 'round'; f(q); r.drawImage(a, 0, 0); r.globalCompositeOperation = 'source-in'; r.fillStyle = PAP; r.fillRect(0, 0, w, h); k.save(); k.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 8; i++) k.drawImage(c, Math.cos(i * .785) * e, Math.sin(i * .785) * e); k.drawImage(a, 0, 0); k.restore(); }
/* Brand bei Nacht, von oben oder aus der Ferne: Schein, Glutnester, heller Rauch */
function feuerschein(k, s) { k.save(); k.scale(1, .42); const R = 190 * s, v = k.createRadialGradient(0, 0, 0, 0, 0, R); v.addColorStop(0, 'rgba(241,233,215,.95)'); v.addColorStop(.35, 'rgba(241,233,215,.5)'); v.addColorStop(1, 'rgba(241,233,215,0)'); k.fillStyle = v; k.fillRect(-R, -R, 2 * R, 2 * R); k.restore(); for (let i = 0; i < 26; i++) { const a = RR() * 6.283, q = RR() ** .7 * 130 * s, x = Math.cos(a) * q, y = Math.sin(a) * q * .36, r = (4 + RR() * 9) * Math.max(.5, s); flaeche(k, [[x - r * .6, y], [x - r * .5, y - r * .8], [x - r * .1, y - r * 1.9], [x + r * .2, y - r * .9], [x + r * .5, y - r * 1.2], [x + r * .6, y]], RR() < .6 ? PAP : SW); } }
function mal(k, a, L, d, w, h, links, rede, dunkel) {
  if (dunkel) return lichtrand(k, q => mal(q, a, L, d, w, h, links, rede));
  const o = aussehen(L, a.p === 'du' || a.p === 'held' ? L?.held || 'hannes' : a.p === 'ehe' ? L?.ehe || 'martha' : a.p, d, a.nr), gr = rede ? 'nah' : a.g || 'halb', x = a.x / 100 * w; for (const q of ['kleid', 'hut', 'pose', 'mimik', 'sicht', 'ding', 'wunde', 'beine']) if (a[q] !== undefined) o[q] = a[q]; if (a.hut === 0) o.hut = 0; if (a.alt !== undefined) { o.alt = a.alt; if (a.alt < .1) o.g = { ...o.g, bart: 0 }; } if (o.hut === 'haube' || o.hut === 'haube0') o.schal = o.kleid === 'leder';
  if (d < '1916-02') o.hut = { helm: 'pickel', tellerhelm: 'schirm', adrian: 'schirm' }[o.hut] || o.hut; /* Stahlhelme: Franzosen ab Herbst 1915, Engländer und Deutsche ab 1916 */
  if (o.ding && !a.pose) o.pose = 'haelt'; o.neig ??= (RR() - .5) * .1; o.nick ??= (RR() - .3) * .09; const klein = o.kl * 46 + (o.w ? 9 : 0) + (RR() - .5) * 8; let s, y;
  if (gr === 'nah') { s = rede ? .84 : 1.05; y = rede ? h - 73 - (h - 146) * .4 + klein * .15 : h * .46 + klein * .55; } else if (gr === 'halb') { s = h > 260 ? .74 : .62; y = h * .36 + klein; } else { s = h * (gr === 'weit' ? .74 : .4) / 670; o.beine ??= 'steht'; o.fein = 0; y = h * (gr === 'weit' ? .95 : .8) - (612 - (1 - .36 * 0) * 0) * s; if (o.kl) y += 612 * s * .36 * o.kl - 50 * s * .36 * o.kl; if (o.beine === 'sitzt') y += 170 * s; if (o.beine === 'kniet') y += 130 * s; }
  if (a.y !== undefined) y = a.y / 100 * h; if (a.liegt) { an(k, x, a.y !== undefined ? y : h * .86, s, () => tuMensch(k, o), links, -1.45); return; } an(k, x, y, s, () => tuMensch(k, o), links);
}
/* Sprechblase: von Hand gezogen, der Zipfel zeigt zum Mund */
function blase(k, x, y, w, h, zx, zy) {
  const cx = x + w / 2, cy = y + h / 2, n = 22, p = Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, c = Math.cos(a), s = Math.sin(a), e = .52; return [cx + Math.sign(c) * Math.abs(c) ** e * w / 2 + (RR() - .5) * 1.6, cy + Math.sign(s) * Math.abs(s) ** e * h / 2 + (RR() - .5) * 1.6]; });
  const a = Math.atan2(zy - cy, zx - cx), ux = Math.cos(a), uy = Math.sin(a), tief = Math.min(w / 2 / Math.max(.01, Math.abs(ux)), h / 2 / Math.max(.01, Math.abs(uy))) * .8, bx = cx + ux * tief, by = cy + uy * tief, l = [[bx - uy * 9, by + ux * 9], [misch(bx, zx, .55) - uy * 7, misch(by, zy, .55) + ux * 4], [zx, zy], [zx, zy], [misch(bx, zx, .5) + uy * 1, misch(by, zy, .5) - ux * 5], [bx + uy * 9, by - ux * 9]];
  flaeche(k, p, PAP); umriss(k, p, 2.6); flaeche(k, l, PAP); umriss(k, l, 2.4, 0); zug(k, p.map(([X, Y]) => [cx + (X - cx) * (1 - 3 / w * 1.6), cy + (Y - cy) * (1 - 3 / h * 1.6)])); k.closePath(); k.fillStyle = PAP; k.fill();
}
/* Prüfung für den Simulator: Was an einer Bildangabe unverständlich ist */
const pruefeBild = (t, rollen = []) => { const b = liesBild(t, p => rollen.includes(p) ? 'hannes' : p); return b.fehler.concat(b.sachen.filter(s => !FLUG[s.n] && typeof SACHE[s.n] !== 'function').map(s => 'Sache ' + s.n)); };
/* ===== BÜHNE: Oberfläche der Kampagne II =====
   Ein Tisch, darauf Blätter: Schreibmaschine, Bekanntmachung, Brief, Zeitung, Formular, Kalender, Todesanzeige.
   Tippen bringt die nächste Zeile, Antworten sind dunkle Knöpfe am unteren Rand. Alles liegt in x 0–480, y 0–800;
   Tisch und Papier laufen auf langen Handys darüber hinaus.
   Aus dem Spiel (src/00 bis 12) kommen g, W, H, XT, XB, DPR, snd und k2Lade, benutzt wird das erst beim Aufruf.
   Spielstand: localStorage 'sq_k2' = { v: 1, L, alben }. L wird vor jedem Schritt gespeichert; nach dem Laden kommt derselbe Schritt noch einmal. */
const RAND = 40, BREIT = 400, OBEN = 58, UNTEN_Y = 792; // Textspalte und Blatt
const TINTE = '#221d18', ROT = '#8f2c1c', BLAU = '#27405a', CREME = '#ece4cf', GRAU = '#5a4c39';
const ART = { // Papierfarbe und Schrift je Blattsorte: [Papier, Text, Amtliches]
  maschine: ['#e6dcc3', 'typ', 'gothic'], druck: ['#ddd1b2', 'jost', 'jost'], brief: ['#ece4d2', 'typ', 'jost'], zeitung: ['#d9d0bb', 'jost', 'fraktur'],
  formular: ['#dcdccb', 'typ', 'jost'], kalender: ['#ebe3d0', 'jost', 'jost'], trauer: ['#e9e5da', 'jost', 'jost'],
};
const STIL = { // Größe, Zeilenhöhe, Farbe, Zeichen je Sekunde
  text: [20, 28, TINTE, 75], rede: [24, 26, '#191512', 55], bild: [0, 0, TINTE, 0], hand: [27, 31, BLAU, 48], amt: [22, 28, TINTE, 90], ich: [25, 30, ROT, 0], klein: [15, 21, GRAU, 0], gross: [34, 38, TINTE, 0],
};
const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
const B = { m: 'menue', L: null, alben: [], blaetter: 0, z: [], y: 0, yz: 0, wahl: null, warten: 0, t: 0, neu: 0, heft: null, frage: 0, zieh: null };

/* ----- Spielstand ----- */
function gespeichert() {
  let s = null; try { s = JSON.parse(localStorage.getItem('sq_k2') || 'null'); } catch { s = null; }
  if (!s || s.v !== 1) s = { v: 1, L: null, alben: [] };
  return { alben: Array.isArray(s.alben) ? s.alben : [], L: s.L && s.L.v === 1 && s.L.d ? s.L : null };
}
const b_lies = () => Object.assign(B, gespeichert());
function b_sichere() { try { localStorage.setItem('sq_k2', JSON.stringify({ v: 1, L: B.L, alben: B.alben })); } catch { /* Speicher voll oder gesperrt: weiterspielen geht trotzdem */ } }

/* ----- Schriften ----- */
const SCHRIFTEN = [['K2 Typ', 'special-elite', 400], ['K2 Hand', 'caveat', 600], ['K2 Jost', 'jost', 400], ['K2 Jost', 'jost-fett', 800], ['K2 Gothic', 'league-gothic', 400], ['K2 Fraktur', 'unifrakturcook', 700]];
const SCHRIFT_DA = {}; // jede Datei nur einmal holen
function schriften(nur = SCHRIFTEN) {
  if (typeof FontFace === 'undefined' || !document.fonts?.add) return Promise.resolve();
  return Promise.all(nur.map(([n, f, w]) => SCHRIFT_DA[f] ??= (() => { const q = new FontFace(n, `url(k2/schrift/${f}.woff2)`, { weight: String(w) }); return q.load().then(q => document.fonts.add(q)).catch(() => { delete SCHRIFT_DA[f]; }); })()));
}

/* ----- Papier und Tisch, einmal vorgerechnet ----- */
const BILD = new Map();
function papier(art) {
  let c = BILD.get(art); if (c) return c;
  const w = 452, h = 1000, s = 1.5; c = leinwand(w * s, h * s); const x = stift(c, 1); x.scale(s, s); x.fillStyle = ART[art][0]; x.fill(linienzug(faser([[2, 2], [w - 2, 2], [w - 2, h - 2], [2, h - 2]], art.length * 7, 1.2, 9)));
  if (art === 'brief') { x.fillStyle = 'rgba(39,64,90,.13)'; for (let y = 70; y < h; y += 31) x.fillRect(18, y, w - 36, 1); }
  if (art === 'druck') { x.strokeStyle = 'rgba(34,29,24,.75)'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h); x.lineWidth = 1; x.strokeRect(15, 15, w - 30, h); }
  if (art === 'formular') { x.fillStyle = 'rgba(34,29,24,.5)'; x.fillRect(12, 12, w - 24, 2); x.fillRect(12, 17, w - 24, .8); for (const X of [12, w - 13]) x.fillRect(X, 12, 1, h); }
  if (art === 'zeitung') { x.fillStyle = 'rgba(34,29,24,.8)'; x.fillRect(14, 14, w - 28, 3); x.fillRect(14, 19, w - 28, 1); }
  if (art === 'trauer') { x.strokeStyle = '#14110e'; x.lineWidth = 10; x.strokeRect(7, 7, w - 14, h); }
  if (art === 'maschine') { x.fillStyle = 'rgba(60,45,30,.35)'; for (const y of [250, 480]) { x.beginPath(); x.arc(12, y, 5, 0, 7); x.fill(); } }
  const I = x.getImageData(0, 0, w * s, h * s), D = I.data, { fein, wolke } = kacheln(), n = w * s;
  for (let i = 0, p = 0; i < D.length; i += 4, p++) { if (!D[i + 3]) continue; const X = p % n, Y = p / n | 0, v = .95 + fein[(Y & KN - 1) * KN + (X & KN - 1)] * .06 + (wolke[(Y & KN - 1) * KN + (X & KN - 1)] - .5) * .06; D[i] *= v; D[i + 1] *= v; D[i + 2] *= v * .985; }
  x.putImageData(I, 0, 0); BILD.set(art, c); return c;
}
function tisch() {
  let c = BILD.get('tisch'); if (c) return c;
  const w = 240, h = 560; c = leinwand(w, h); const x = stift(c, 1), I = x.createImageData(w, h), D = I.data, { dx, wolke } = kacheln();
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) { const i = (y * w + X) * 4, v = .62 + dx[((y * .06 | 0) & KN - 1) * KN + (X * 3 & KN - 1)] * .3 + wolke[(y & KN - 1) * KN + (X & KN - 1)] * .3; D[i] = 50 * v; D[i + 1] = 40 * v; D[i + 2] = 31 * v; D[i + 3] = 255; }
  x.putImageData(I, 0, 0); BILD.set('tisch', c); return c;
}

/* ----- Zeilen setzen ----- */
const schrift = (px, f, w = 400) => { g.font = `${w} ${px}px ${SCHRIFT[f]}`; };
function umbruch(s, w) { const o = []; let l = ''; for (const t of s.split(' ')) { if (l && g.measureText(l + ' ' + t).width > w) { o.push(l); l = t; } else l = l ? l + ' ' + t : t; } o.push(l); return o; }
/* Bilder werden erst gezeichnet, wenn das Blatt liegt, und dann eins je Durchlauf (zeigBlatt); bis dahin steht nur der Platz */
const BILDX = (W_ => (W_ - BB) / 2)(480), BLASE = { x: 148, w: 262, t: 222 };
function setzeBild(t, r) { // Bild zu einer @-Zeile
  const L = B.L, wer = p => r?.[p] ?? p, b = liesBild(t, wer), h = b.hoch > 0 ? 300 : b.hoch < 0 ? 176 : 240, d = L.d; if (b.fehler.length) console.warn('Bild:', b.fehler.join(', '));
  B.szene = b; B.seite = {}; b.leute.forEach((a, i) => { const x = a.x ?? (b.leute.length === 1 ? 50 : 18 + i * 64 / (b.leute.length - 1)); B.seite[a.p === 'du' ? L.held : a.p] = x < 50; });
  const z = { k: 'bild', l: [], n: 0, s: 0, a: 0, h: h + 12, male: s => tuBild(b, L, d, { saat: saatVon(t + d), s }) }; z.y = platz(); B.z.push(z); return z;
}
const platz = () => B.z.length ? B.z.at(-1).y + B.z.at(-1).h : B.blatt === 'druck' || B.blatt === 'trauer' ? 22 : 10;
/* Rede: Sprecher in Nahaufnahme vor dem Ort des letzten Bildes, daneben die Blase. Links oder rechts, wie er im Bild stand */
function setzeRede(p, t, art = '') {
  const L = B.L, d = L.d, ich = p === L.held; B.seite ??= {}; let links = B.seite[p]; if (links === undefined) links = B.seite[p] = ich ? B.redete === undefined ? false : !B.redete : B.redete !== undefined && B.redner !== p ? !B.redete : true; B.redete = links; B.redner = p;
  schrift(24, 'hand', 600); const l = umbruch(t, BLASE.t), bh = l.length * 26 + 26, h = Math.max(146, bh + 26), by = Math.max(13, (h - bh) / 2 - 6), bx = links ? BLASE.x : BB - BLASE.x - BLASE.w, b = liesBild(`leer | ${p} ${art}`, q => q); b.ort = B.szene?.ort || 'leer'; b.t = B.szene?.t || {}; const a = b.leute[0]; a.x = links ? 19 : 81; a.blick = links ? '>' : '<'; a.mimik ??= 'spricht';
  const alt = B.szene?.leute.find(q => (q.p === 'du' ? L.held : q.p) === p); if (alt) { a.kleid ??= alt.kleid; if (a.hut === undefined && alt.hut !== undefined) a.hut = alt.hut; }
  const rede = { h, links, bx, by, bw: BLASE.w, bh, zx: links ? 119 : BB - 119, zy: h - 73 - (h - 146) * .4 + 20 }, z = { k: 'rede', name: (STATIST[p]?.[0] || nameVon(L, p)).toUpperCase(), links, l, n: l.reduce((q, x) => q + x.length, 0), s: 0, a: 0, h: h + 12, lh: 26, px: 24, f: 'hand', w: 600, c: STIL.rede[2], cps: STIL.rede[3], tx: BILDX + bx + BLASE.w / 2, ty: by + 13 + (l.length === 1 ? 0 : 0), male: s => tuBild(b, L, d, { saat: saatVon(p + t), s, rede }) };
  z.y = platz(); B.z.push(z); return z;
}
/* Ohne eigene Bildangabe: der Ort der Station, dazu alle, die in der Szene eine Rolle haben */
const hatBild = t => liesText(t).ops.some(o => o.k === 'bild');
function notbild(r) { const o = liesText(STN[B.L.stn]?.t || '').ops.find(q => q.k === 'bild'), ort = o ? liesBild(o.t).ort : 'leer', w = Object.values(r || {}).filter(p => LEUTE[p]).slice(0, 2); setzeBild([ort, 'du', ...w].join(' | ')); }
function setzeZeile(z) {
  const A = ART[B.blatt], [px, lh, c, cps] = STIL[z.k]; z.lh = lh; z.c = c; z.cps = cps; z.px = px; z.w = 400; z.kopf = 0;
  z.f = z.k === 'hand' || z.k === 'ich' ? 'hand' : z.k === 'amt' || z.k === 'gross' ? A[2] : z.k === 'klein' ? 'jost' : A[1];
  if (z.k === 'amt') { if (A[2] === 'gothic') { z.px = 31; z.lh = 35; } else if (A[2] === 'fraktur' && B.L.d < '1941') { z.px = 30; z.lh = 36; z.w = 700; } else { if (A[2] === 'fraktur') z.f = 'jost'; z.w = 800; } }
  if (z.k === 'gross') { z.w = 800; if (z.f === 'fraktur') z.f = 'jost'; }
  if (z.f === 'jost' && z.k === 'text') z.px = 19.5;
  if (z.k === 'hand' || z.k === 'ich') z.w = 600;
  if (z.k === 'ich') z.t = '– ' + z.t;
  schrift(z.px, z.f, z.w); z.l = umbruch(z.t, BREIT); z.n = z.l.reduce((a, l) => a + l.length, 0); z.h = z.kopf + z.l.length * z.lh + (z.k === 'klein' ? 6 : 13); z.s = z.cps ? 0 : z.n; z.a = 0;
  z.y = platz(); B.z.push(z); return z;
}
function neuesBlatt(art) { if (!(art in ART)) art = 'maschine'; B.blatt = art; B.z = []; B.y = B.yz = 0; B.szene = null; B.seite = null; B.redete = B.redner = undefined; B.kippe = [(B.blaetter * 37 % 11 - 5) * .0025, (B.blaetter * 53 % 9 - 4) * .8]; B.blaetter++; B.fall = 0; snd('blatt', { v: .8 }); }

/* ----- Ablauf ----- */
const ortVon = L => L.wo || ortStn(L);
function weiter() { // der nächste Schritt im Leben
  if (B.nachher) { const f = B.nachher; B.nachher = null; return f(); } // Blätter eines Einsatzes: danach geht es dort weiter
  if (B.probe) return probeEnde();
  b_sichere(); let s;
  try { s = schritt(B.L); } catch (e) { console.error(e); return fehler('Dieses Leben ist an eine Stelle geraten, die es nicht geben dürfte.'); }
  B.wahl = null; B.danach = null; B.ab = null; B.folgt = null;
  switch (s.art) {
    case 'lade': B.m = 'warten'; k2Lade(s.akt).then(() => { if (B.m === 'warten') weiter(); }, () => fehler('Der nächste Akt ließ sich nicht laden. Bitte die Verbindung prüfen.', weiter)); return;
    case 'akt': B.m = 'akt'; B.akt = s.nr; B.pl = PLAKATE[s.nr] ? new Plakat(PLAKATE[s.nr]) : null; B.riss = 0; return;
    case 'station': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'amt', t: STN[s.id].n }); setzeZeile({ k: 'klein', t: [ortVon(B.L), datumText(B.L.d)].filter(Boolean).join(', ') }); if (s.neu) setzeZeile({ k: 'text', t: werIst(B.L) }); if (!hatBild(STN[s.id].t)) notbild(); return spielAb(spiele(B.L, s));
    case 'szene': return szene(s);
    case 'tag': { B.m = 'blatt'; neuesBlatt('kalender'); B.kal = B.L.d; const [t, f] = TAGE[s.d] || ['', 'Wo bist du an diesem Tag?']; if (t) setzeZeile({ k: 'text', t: setze(B.L, t, {}) }); setzeZeile({ k: 'klein', t: `Du kannst nur an einem Ort sein. ${s.wahl.length > 2 ? 'Alles' : 'Das'} andere wirst du versäumen.` });
      B.wahl = s.wahl.map(w => setze(B.L, SZ[w.id].wahl, w.r)); B.wahl.frage = setze(B.L, f, {}); B.danach = i => szene(amTag(B.L, s, i)); return; }
    /* Weiche: Erst erzählt die Station, warum es hier nicht weitergeht wie bisher (weg), dann stehen die Wege da, jeder mit einem Satz, was er bedeutet (ruf) */
    case 'weiche': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'klein', t: [ortVon(B.L), monatText(B.L.d)].filter(Boolean).join(', ') }); if (!hatBild(STN[B.L.stn].weg || '')) setzeBild(`wege ${JAHRZEIT[+B.L.d.slice(5, 7) - 1]} | du 50 weit hinten geht${mannVon(B.L, B.L.held) ? ' tasche' : ''}`);
      B.folgt = () => { B.wahl = s.wege.map(id => ({ t: setze(B.L, STN[id].tuer, {}), u: setze(B.L, STN[id].ruf || '', {}) })); B.wahl.frage = s.wege.length > 1 ? B.fragt || 'Wohin jetzt?' : 'Es gibt nur einen Weg.'; B.danach = i => { gehe(B.L, s.wege[i]); weiter(); }; }; return spielAb(spiele(B.L, s));
    case 'erbe': { B.m = 'blatt'; neuesBlatt('trauer'); const [p, d, grund] = s.tot; anzeige(p, d, grund); const LW = B.L; { const z = setzeBild(`leer flach | ${p} nah ernst`); B.z.splice(B.z.indexOf(z), 1); z.h += 6; B.z.splice(1, 0, z); let y = B.z[0].y; for (const q of B.z) { q.y = y; y += q.h; } }
      setzeZeile({ k: 'text', t: 'Dieses Leben ist zu Ende, die Akte nicht. Jemand aus der Familie führt sie weiter, und von hier an erlebst du alles mit den Augen dieses Menschen.' });
      B.wahl = s.wer.map(w => ({ t: `${nameVon(LW, w)}, ${verwandt(LW, w, p)}`, u: `${alterAm(LW.leute[w]?.geb || LEUTE[w].geb, spaeteres(LW.d, '1919-02-01'))} Jahre alt${w === 'lene' ? ', gehörlos, liest von den Lippen' : KINDER.includes(w) ? eigen(LW, w, 'fliegt') ? ', kann fliegen' : '' : LEUTE[w].w ? ', ' + LEUTE[w].w : ''}` })); B.wahl.frage = s.wer.length > 1 ? 'Wer führt die Akte weiter?' : 'Nur ein Mensch ist noch da.'; B.danach = i => { uebernimm(LW, s.wer[i]); weiter(); }; return; }
    case 'ende': return schluss();
    default: return fehler('Hier geht es nicht weiter: ' + (STN[s.stn]?.n || s.stn));
  }
}
function anzeige(p, d, grund) { setzeZeile({ k: 'gross', t: nameVon(B.L, p) }); setzeZeile({ k: 'text', t: `* ${datumText(B.L.leute[p]?.geb || LEUTE[p].geb)}   † ${datumText(d)}` }); if (grund) setzeZeile({ k: 'klein', t: GRUND[grund] || grund }); }
const GRUND = { Absturz: 'Abgestürzt', Berlin: 'Gefallen in Berlin', Feindflug: 'Vom Feindflug nicht zurückgekehrt', Flakfeuer: 'Im Flakfeuer gefallen', Luftkampf: 'Im Luftkampf gefallen', Nachtjagd: 'Bei der Nachtjagd gefallen', Normandie: 'Gefallen in der Normandie', Osten: 'Gefallen im Osten', Stalingrad: 'Vermisst in Stalingrad', Standgericht: 'Vom Standgericht zum Tode verurteilt', Transportflug: 'Auf einem Transportflug gefallen', Vercors: 'Gefallen im Vercors' };
const JAHRZEIT = ['schnee', 'schnee', 'regen', '', '', '', '', '', 'abend', 'abend', 'regen', 'schnee'];
const verwandt = (L, w, p) => KINDER.includes(w) ? mannVon(L, w) ? 'der Sohn' : 'die Tochter' : w === 'lene' ? 'die Schwester' : w === L.ehe || p === L.ehe ? mannVon(L, w) ? 'der Mann' : 'die Frau' : 'die Nächste';
const werIst = L => `Du bist jetzt ${nameVon(L, L.held)}, ${alter(L, L.held)} Jahre alt, ${KINDER.includes(L.held) ? mannVon(L, L.held) ? 'der Sohn' : 'die Tochter' : L.held === 'lene' ? 'die Schwester' : 'die Frau'} von Hannes.`;
function szene(s) { B.m = 'blatt'; neuesBlatt('maschine'); const ab = spiele(B.L, s); setzeZeile({ k: 'klein', t: [ortVon(B.L), SZ[s.id].art === 'tag' || SZ[s.id].art === 'fest' ? datumText(B.L.d) : monatText(B.L.d)].filter(Boolean).join(', ') }); if (!hatBild(SZ[s.id].t)) notbild(s.r); spielAb(ab); }
function spielAb(ab) { B.ab = ab; B.fragt = ''; B.vor = undefined; hole(); }
/* Die nächste Zeile holen: Neue Blätter und Fragen kommen sofort, Text wartet auf das Tippen */
function hole() {
  B.vor = undefined; const z = B.ab.weiter(), n = Object.keys(B.L.buch).length; if (n > (B.fakten || 0) && B.fakten !== undefined) B.neu = 2.5; B.fakten = n;
  if (!z) { B.ab = null; const f = B.folgt; B.folgt = null; if (f) f(); B.fragt = ''; return; }
  if (z.k === 'blatt') { if (B.z.some(q => q.k !== 'klein')) neuesBlatt(z.b); else { B.blatt = z.b in ART ? z.b : 'maschine'; const alt = B.z; B.z = []; alt.forEach(q => setzeZeile({ k: q.k, t: q.t })); } return hole(); }
  if (z.k === 'bild') { setzeBild(z.t, z.r); return hole(); } // das Bild kommt zusammen mit der nächsten Zeile
  if (z.k === 'frage') { B.fragt = z.t; return hole(); }
  if (z.k === 'wahl') { B.wahl = z.o; z.o.frage = B.fragt; B.fragt = ''; B.danach = i => { const t = z.o[i]; B.ab.waehle(i); antwort(t); hole(); }; return; }
  if (z.k === 'einsatz') return fuss(z.id);
  zeile(z); if (B.ab.bald() && (B.folgt || !B.ab.leer())) hole(); // die Antworten kommen von selbst, sobald die letzte Zeile getippt ist
}
function zeile(z) { if (z.k === 'rede') setzeRede(z.w, z.t, z.m); else setzeZeile({ k: z.k, t: z.t }); }
/* Steht die Antwort in Anführungszeichen, sagt sie der Held im Bild; was danach kommt, bleibt Handschrift */
function antwort(t) { const m = t.match(/^„([^“]+)“[,.]?\s*(.*)$/); if (!m) return setzeZeile({ k: 'ich', t }); setzeRede(B.L.held, /[.!?…]$/.test(m[1]) ? m[1] : m[1] + '.'); if (!/^(sagen|fragen|antworten)?\.?$/.test(m[2])) setzeZeile({ k: 'ich', t: m[2] }); }
const fertigGetippt = () => B.z.every(z => z.s >= z.n); // getippt wird immer nur eine Zeile, die nächste wartet
function tippe() { // Tippen auf das Blatt
  if (!fertigGetippt()) { for (const z of B.z) z.s = z.n; return; }
  if (B.wahl) return; snd('tok', { v: .35 }); if (B.ab) hole(); if (!B.ab && !B.wahl && B.warten) { B.warten = 0; return; } if (!B.ab && !B.wahl && fertigGetippt()) weiter();
}

/* ----- Ende des Lebens ----- */
function schluss() {
  const L = B.L, b = bilanz(L); B.m = 'ende'; neuesBlatt('formular'); setzeZeile({ k: 'gross', t: 'Die Akte ist geschlossen' });
  setzeZeile({ k: 'text', t: L.niemand ? `Niemand führt sie weiter. Hannes Wieland, ${L.weg.length} Stationen, 1910 bis ${L.d.slice(0, 4)}.` : `${L.erben.length ? `Geführt von ${[...L.erben.map(e => nameVon(L, e[0])), nameVon(L, L.held)].join(', dann von ')}.` : 'Geführt von Hannes Wieland, von der ersten bis zur letzten Seite.'} ${b.stationen} Stationen, 1910 bis ${L.d.slice(0, 4)}.` });
  setzeZeile({ k: 'text', t: `${b.tatsachen} Eintragungen im Logbuch. ${b.versaeumt ? `${b.versaeumt} ${b.versaeumt > 1 ? 'Dinge' : 'Ding'} hast du versäumt, weil du an diesem Tag woanders warst.` : 'Versäumt hast du nichts, wovon du weißt.'}` });
  setzeZeile({ k: 'amt', t: 'Was du nicht wissen konntest' }); for (const [f, a] of b.wahr) { setzeZeile({ k: 'klein', t: f }); setzeZeile({ k: 'text', t: a }); }
  for (const z of B.z) z.s = z.n; B.yz = B.y = 0; B.wahl = ['Ins Logbuch eintragen']; B.danach = () => { B.alben.unshift({ n: nameVon(L, L.held), b: L.d.slice(0, 4), s: L.weg.length, e: STN[L.stn]?.n || '', h: L.erben.length, w: L.weg }); B.alben.length = Math.min(B.alben.length, 60); B.L = null; b_sichere(); menue(); };
}
function fehler(t, nochmal) { B.m = 'blatt'; B.ab = null; neuesBlatt('formular'); setzeZeile({ k: 'amt', t: 'Störung' }); setzeZeile({ k: 'text', t }); B.wahl = nochmal ? ['Noch einmal versuchen', 'Zurück'] : ['Zurück']; B.danach = i => nochmal && !i ? nochmal() : menue(); }
function menue() { B.m = 'menue'; B.wahl = null; B.frage = 0; B.heft = null; if (!B.titel) B.titel = new Plakat(PLAKATE[0]); }

/* ----- Zeichnen ----- */
const TASTE = { menue: () => { const o = []; if (B.L) o.push(['LEBEN FORTSETZEN', fortsetzen, `${nameVon(B.L, B.L.held)}, ${monatText(B.L.d)}`]); o.push([B.frage ? 'WIRKLICH NEU ANFANGEN?' : 'NEUES LEBEN', neu, B.L ? B.frage ? 'Das jetzige Leben geht verloren.' : '' : 'Berlin-Treptow, Mai 1910']); o.push(['PROBEN', proben, 'Einzelne Tage zum Ausprobieren'], ['LOGBUCH', logbuch], ['ANDERE KAMPAGNE', k2Zu]); let y = 774; for (const t of [...o].reverse()) { t.h = t[1] === k2Zu ? 42 : 54; y -= t.h; t.y = y; y -= 9; } return o; } };
function fortsetzen() {
  const L = B.L; B.fakten = undefined; B.m = 'warten';
  ladeBis(L).then(() => { if (B.m !== 'warten') return; if (L.stn !== 'start' && !STN[L.stn] || L.nach && !STN[L.nach]) fehler('Diese Station gibt es in der neuen Fassung nicht mehr. Bitte ein neues Leben beginnen.'); else weiter(); }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', fortsetzen));
}
/* Beim Fortsetzen alle Akte bis heute laden (für Rückblicke) und den nächsten (dort kann die Station liegen, zu der man unterwegs ist) */
const ladeBis = L => Promise.all(Array.from({ length: Math.min(13, Math.max(1, L.akt) + 1) + 1 }, (_, i) => k2Lade(i)));
/* Aus dem Menü: Erst die Akte bis heute holen, sonst fehlen im Logbuch die Sätze der späteren Jahre */
function logbuch() {
  if (!B.L) return heftAuf(B.alben.length ? 3 : 0); B.m = 'warten';
  ladeBis(B.L).then(() => { if (B.m !== 'warten') return; menue(); heftAuf(0); }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', logbuch));
}
/* Ein früheres Leben auf- oder zuklappen; dafür braucht es alle Akte */
function klappe(i) { if (B.heft.offen === i) return heftAuf(3); Promise.all(Array.from({ length: 14 }, (_, n) => k2Lade(n))).then(() => { if (B.heft?.n === 3) heftAuf(3, i); }, () => { }); }
function neu() { if (B.L && !B.frage) { B.frage = 1; return; } B.frage = 0; B.L = neuesLeben(Math.random() * 2 ** 31 | 0); B.fakten = undefined; fortsetzen(); }

/* ----- Einsätze: zu Fuß (src/k2/boden), im Flug und an der Werkbank (src/k2/flug) -----
   Die Zeile „! name“ in einer Szene führt hierher. Was der Einsatz braucht, steht als einsaetze am Akt: modul (welche Datei), wahl [selbst, erzählen lassen], laedt (Satz beim Laden),
   probe { stn, d, kennt } und schluss (Satz am Ende der Probe). Im Leben darf man ihn sich auch erzählen lassen. Gespeichert ist der Stand vor der Szene: Wer aufhört, fängt sie später neu an.
   Unterwegs kommen Blätter mit Entscheidungen. Sie spielen auf einer Kopie des Lebens; in die Akte kommt nur, was der Einsatz am Ende meldet.
   Die Probe im Menü ist dieselbe Szene mit einem geliehenen Leben, das nie gespeichert wird. */
function fuss(id) { if (B.probe) return holeEinsatz(id); B.wahl = EINS[id].wahl; B.danach = i => { if (i) hole(); else holeEinsatz(id); }; }
function holeEinsatz(id) {
  const ab = B.ab, E = EINS[id]; B.m = 'warten';
  k2Skript(E.modul).then(() => { if (B.m !== 'warten' || B.ab !== ab) return; B.sagt = E.laedt; setTimeout(() => { B.sagt = ''; if (B.m === 'warten' && B.ab === ab) einsatz(K2[E.modul], id, ab); }, 120); }, // erst ein Bild lang der Satz, dann das Gelände: Das dauert auf alten Handys einen Moment
    () => { if (B.m !== 'warten' || B.ab !== ab) return; B.m = 'blatt'; setzeZeile({ k: 'klein', t: 'Der Einsatz ließ sich nicht laden. Bitte die Verbindung prüfen.' }); fuss(id); });
}
function einsatz(M, id, ab) {
  const D = M.EINSAETZE[id], L0 = B.L, kopie = JSON.stringify(L0), blatt = f => { B.m = 'blatt'; neuesBlatt('maschine'); f(); }; B.m = 'einsatz'; B.mod = M;
  const A = M.starte(D, { touch: B.touch, leben: { stn: L0.stn, d: L0.d, w: L0.w, hat: f => !!L0.buch[f], wahr: k => L0.wahr?.[k], wenn: c => !!wenn(c, { L: L0 }), kennt: p => !!eigen(L0, p, 'kennt') },
    szene: (n, war, zurueck) => { const L = JSON.parse(kopie), schon = new Set(Object.keys(L.buch)); for (const k in war) if (war[k]) L.buch[k] = { d: L.d }; B.nachher = () => { B.m = 'einsatz'; zurueck(Object.fromEntries(Object.keys(L.buch).filter(k => !schon.has(k)).map(k => [k, 1]))); }; blatt(() => spielAb(ablauf(L, D.szenen[n], {}))); },
    fertig: (S, wie) => { if (wie === 'schluss') return raus(); ab.melde({ aus: wie, ...M.bericht(S, wie) }); blatt(() => spielAb(ab)); } });
  if (!A) blatt(() => { setzeZeile({ k: 'klein', t: 'Dieses Gerät kann das Flugbild nicht zeichnen. Der Flug wird erzählt.' }); B.ab = ab; hole(); });
}
function raus() { B.probe = 0; B.nachher = null; B.sagt = ''; b_lies(); menue(); } // zurück ins Menü, das Leben steht wieder dort, wo es gespeichert ist
/* Alle Einsätze der gebauten Akte, der Reihe nach: { id, akt, d, n Name, art }. B.pakt ist der aufgeschlagene Akt */
const PROBEN_AKTE = 11, einsatzSzene = id => Object.values(SZ).find(s => new RegExp(`^! ${id}$`, 'm').test(s.t));
function proben() {
  B.m = 'warten'; Promise.all(Array.from({ length: PROBEN_AKTE + 1 }, (_, i) => k2Lade(i))).then(() => { if (B.m !== 'warten') return; B.proben = Object.entries(EINS).map(([id, E]) => ({ id, akt: einsatzSzene(id).akt, d: E.probe?.d || einsatzSzene(id).z[0], n: E.n, art: E.art, teil: E.modul === 'boden' ? 1 : /^(Handwerk|Werkbank|Wirtschaft|Aushalten)$/.test(E.art) ? 2 : 0 })).sort((a, b) => a.d < b.d ? -1 : 1); B.m = 'proben'; }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', proben));
}
function probe(id = 'niemandsland', nochmal = 0) {
  B.m = 'warten'; Promise.all(Array.from({ length: PROBEN_AKTE + 1 }, (_, i) => k2Lade(i))).then(() => { if (B.m !== 'warten') return;
    const s = einsatzSzene(id), P = EINS[id].probe || {}, L = B.L = neuesLeben(1116); B.probe = id; L.akt = s.akt; L.d = P.d || s.z[0]; L.stn = P.stn || s.wo.at(-1); for (const p of (P.kennt || '').split(' ')) if (p) person(L, p).kennt = 1; for (const f of (P.hat || '').split(' ')) if (f) L.buch[f] = { d: L.d }; B.fakten = undefined; szene({ id: s.id, r: P.r || {} });
    if (nochmal) for (let z = null; z?.k !== 'einsatz'; z = B.ab.weiter()) if (z?.k === 'wahl') B.ab.waehle(0);
    if (nochmal) fuss(id); // gleich zum Losgehen
  }, () => fehler('Der Einsatz ließ sich nicht laden. Bitte die Verbindung prüfen.', () => probe(id)));
}
function probeEnde() { const id = B.probe; B.m = 'blatt'; neuesBlatt('formular'); setzeZeile({ k: 'amt', t: 'Ende der Probe' }); setzeZeile({ k: 'text', t: EINS[id].schluss }); for (const z of B.z) z.s = z.n; B.wahl = ['Noch einmal', 'Eine andere Probe', 'Zurück zum Menü']; B.danach = i => { B.wahl = null; if (!i) return probe(id, 1); raus(); if (i === 1) proben(); }; }
/* Liste der Proben: oben ein Reiter je Akt, darunter zwei Spalten mit einer Karte je Einsatz */
const probenReiter = () => { const auf = B.pakt || PROBEN_AKTE, b = 424 / PROBEN_AKTE; return Array.from({ length: PROBEN_AKTE }, (_, i) => ({ nr: i + 1, an: i + 1 === auf, x: 28 + i * b, b: b - 5 })); }; // die Reiter zeigen nur ihre Nummer, der Titel des offenen Akts steht darunter
/* Hat ein Akt mehr als zwanzig Einsätze, kommt eine zweite Reihe Reiter dazu: Flüge, zu Fuß, Werkbank (B.pteil), sonst wären die Karten zu klein für den Finger */
const probenAkt = () => B.proben.filter(p => p.akt === (B.pakt ||= PROBEN_AKTE)), probenTeile = () => { const l = probenAkt(); return l.length > 20 ? ['FLÜGE', 'ZU FUSS', 'WERKBANK'].map((n, i) => ({ nr: i, n: `${n} (${l.filter(p => p.teil === i).length})`, an: i === (B.pteil || 0), x: 28 + i * 142.7, b: 138.6 })) : []; };
const probenKarten = () => { const T = probenTeile(), l = probenAkt().filter(p => !T.length || p.teil === (B.pteil || 0)), y0 = T.length ? 212 : 168, h = Math.min(66, (780 - y0) / Math.ceil(l.length / 2) - 7); return l.map((p, i) => ({ ...p, x: i % 2 ? 243 : 28, b: 209, y: y0 + (i >> 1) * (h + 7), h })); };
function zeigProben() {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); schreib('‹', 24, 33, 36, 'jost', CREME, 'center'); schreib('Proben', 240, 30, 22, 'jost', CREME, 'center', 800); schreib('Einzelne Tage aus einem Leben. Nichts davon wird gespeichert.', 240, 62, 15, 'jost', '#b8a888', 'center');
  for (const k of probenReiter()) { rahmen(k.x, 82, k.b, 42, k.an ? 'rgba(143,58,38,.95)' : undefined); schreib(ROEM[k.nr], k.x + k.b / 2, 109, 17, 'jost', k.an ? CREME : '#b8a888', 'center', 800); if (k.an) schreib(`Akt ${ROEM[k.nr]}: ${AKTE[k.nr].titel}`, 240, 151, 19, 'jost', CREME, 'center', 800); }
  for (const k of probenTeile()) { rahmen(k.x, 164, k.b, 38, k.an ? 'rgba(236,228,207,.92)' : undefined); schreib(k.n, k.x + k.b / 2, 188, 14, 'jost', k.an ? '#2a241c' : '#b8a888', 'center', 800); }
  for (const k of probenKarten()) { rahmen(k.x, k.y, k.b, k.h); let s = 17.5; for (; s > 12 && (schrift(s, 'jost', 800), g.measureText(k.n).width > k.b - 22); s -= .5); schreib(k.n, k.x + 11, k.y + k.h / 2 - 3, s, 'jost', CREME, 'left', 800); schrift(14, 'jost', 800); const platz = k.b - 30 - g.measureText(k.art).width; schrift(14, 'jost'); let m = monatText(k.d); if (g.measureText(m).width > platz) m = m.replace(/^(\p{L}{3})\p{L}{2,}/u, '$1.'); schreib(m, k.x + 11, k.y + k.h / 2 + 18, 14, 'jost', '#b8a888'); schreib(k.art, k.x + k.b - 11, k.y + k.h / 2 + 18, 14, 'jost', '#c98d6a', 'right', 800); }
}

function rahmen(x, y, w, h, c = 'rgba(30,27,23,.95)') { g.fillStyle = c; g.strokeStyle = 'rgba(236,228,207,.55)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); g.stroke(); }
function schreib(s, x, y, px, f, c, al = 'left', w = 400) { schrift(px, f, w); g.textAlign = al; g.fillStyle = c; g.fillText(s, x, y); }
/* Antwortknöpfe am unteren Rand; liefert die oberste Kante */
function knoepfe() {
  if (!B.wahl) return UNTEN_Y; if (B.wahl.kn) return B.wahl.oben;
  const satz = (t, px, dick) => { if (!t) return []; schrift(px, 'jost', dick); const o = umbruch(t, 400); let w = 400; while (o.length > 1 && w > 200 && umbruch(t, w - 12).length === o.length) w -= 12; return umbruch(t, w); }; /* Zeilen gleich lang */ let y = UNTEN_Y; const kn = [], n = B.wahl.length;
  for (let i = n - 1; i >= 0; i--) { const q = B.wahl[i], u = satz(q.u, 15.5), z = satz(q.t ?? q, 18, u.length ? 800 : 400), h = z.length * 22 + u.length * 18 + (u.length ? n > 4 ? 17 : 22 : 24); y -= h; kn[i] = { y, h, z, u, rand: u.length ? n > 4 ? 23 : 26 : 30 }; y -= n > 4 ? 7 : 9; }
  const fz = satz(B.wahl.frage, 19, 800); y -= fz.length ? fz.length * 24 + 4 : 0; Object.assign(B.wahl, { kn, fz, fy: y, oben: y - (fz.length ? 12 : 7) }); return B.wahl.oben;
}
function zeigBlatt(dt) {
  const y0 = -XT, hh = H + XT + XB, kn = B.wahl && (fertigGetippt() || B.m === 'ende') ? 1 : 0; B.auf = Math.max(0, Math.min(1, (B.auf || 0) + (kn ? dt * 5 : -1))); const unten = B.wahl ? knoepfe() : UNTEN_Y - 14;
  g.drawImage(tisch(), 0, y0, W, hh); B.fall = Math.min(1, B.fall + dt * 4.5); const e = 1 - (1 - B.fall) ** 3, [w, dx] = B.kippe;
  if (B.blaetter > 1) for (const [a, x] of [[.018, 6], [-.014, -5]]) { g.save(); g.translate(240 + x, 420); g.rotate(a); g.globalAlpha = .55; g.drawImage(papier('maschine'), -226, -372, 452, 1000); g.globalAlpha = 1; g.restore(); }
  g.save(); g.translate(240 + dx, 420 + (1 - e) * 90); g.rotate(w + (1 - e) * .05); g.globalAlpha = Math.min(1, e * 1.4);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-222, -366, 452, 1000); g.drawImage(papier(B.blatt), -226, -372, 452, 1000); g.restore(); g.globalAlpha = 1;
  /* Text */
  let oben = OBEN; if (B.blatt === 'kalender') { kalender(); oben = 330; }
  if (B.fall >= 1) { const o = B.z.find(z => z.male); if (o) { const m = o.male; o.male = null; try { o.bild = m(Math.max(1.3, Math.min(2, DPR * .9))); } catch (f) { console.error(f); } } }
  const l = B.z.at(-1), ende = l ? l.y + l.h : 0, sicht = unten - oben - 6; const tz = B.z.find(z => z.s < z.n); if (tz && B.fall > .6 && !(B.z.some(z => z.y <= tz.y && (z.male || z.bild && z.a < .7)))) tz.s = Math.min(tz.n, tz.s + tz.cps * dt);
  if (!B.zieh) { if (B.m !== 'ende' && !B.frei) B.yz = Math.max(0, ende - sicht); B.y += (B.yz - B.y) * Math.min(1, dt * 9); } B.max = Math.max(0, ende - sicht);
  g.save(); g.beginPath(); g.rect(0, oben - 14, W, sicht + 20); g.clip(); g.textBaseline = 'alphabetic';
  for (const z of B.z) {
    let y = oben + z.y - B.y; if (y > oben + sicht + 10 || y + z.h < oben - 20) continue; if (tz && z.y > tz.y) break; z.a = Math.min(1, z.a + dt * 5); g.globalAlpha = e * (z.cps ? 1 : z.a);
    if (z.k === 'bild' || z.k === 'rede') {
      if (!z.bild) { z.a = 0; continue; } g.globalAlpha = e * z.a; g.drawImage(z.bild, BILDX, y, BB, z.bild.h); if (z.k === 'bild') continue;
      schrift(11.5, 'jost', 800); const w_ = g.measureText(z.name).width + 14, X = z.links ? BILDX + 7 : BILDX + BB - 7 - w_, Y = y + z.h - 12 - 24; g.fillStyle = '#191512'; g.fillRect(X, Y, w_, 18); g.fillStyle = '#f1e9d7'; g.textAlign = 'left'; g.fillText(z.name, X + 7, Y + 13);
      let n = z.s, Z = y + z.ty; schrift(z.px, z.f, z.w); g.fillStyle = z.c; for (const t of z.l) { if (n <= 0) break; const x = z.tx - g.measureText(t).width / 2; g.fillText(n >= t.length ? t : t.slice(0, Math.floor(n)), x, Z + z.px * .82); n -= t.length; Z += z.lh; } continue;
    }
    let n = z.s; schrift(z.px, z.f, z.w); g.textAlign = 'left'; g.fillStyle = z.c; for (const t of z.l) { if (n <= 0) break; g.fillText(n >= t.length ? t : t.slice(0, Math.floor(n)), RAND, y + z.px * .92); n -= t.length; y += z.lh; }
    if (z.k === 'amt' && B.blatt === 'formular') { g.fillStyle = 'rgba(34,29,24,.5)'; g.fillRect(RAND, y - 1, BREIT, 1); }
  }
  g.restore(); g.globalAlpha = 1;
  if (B.max > 0 && B.y > 4) { const q = g.createLinearGradient(0, oben - 16, 0, oben + 16), c = farbe(ART[B.blatt][0]).join(','); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(24, oben - 16, 432, 32); }
  /* Knöpfe */
  if (B.wahl && B.auf > 0) { g.globalAlpha = B.auf; const q = g.createLinearGradient(0, unten - 14, 0, unten + 26); q.addColorStop(0, 'rgba(20,16,12,0)'); q.addColorStop(1, 'rgba(20,16,12,.86)'); g.fillStyle = q; g.fillRect(0, unten - 14, W, H + XB - unten + 14);
    B.wahl.fz.forEach((t, i) => schreib(t, 240, B.wahl.fy + 18 + i * 24, 19, 'jost', '#ecc98a', 'center', 800));
    for (const k of B.wahl.kn) { rahmen(28, k.y, 424, k.h); k.z.forEach((t, i) => schreib(t, 240, k.y + k.rand + i * 22, 18, 'jost', CREME, 'center', k.u.length ? 800 : 400)); k.u.forEach((t, i) => schreib(t, 240, k.y + k.rand + k.z.length * 22 - 2 + i * 18, 15.5, 'jost', '#cbbf9f', 'center')); } g.globalAlpha = 1; }
  else if (fertigGetippt() && !B.wahl) { const a = .45 + .35 * Math.sin(B.t * 3.2); g.fillStyle = `rgba(34,29,24,${a})`; g.beginPath(); g.moveTo(424, 762); g.lineTo(440, 762); g.lineTo(432, 772); g.fill(); }
}
function kalender() {
  const d = B.kal, wt = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][new Date(tagNr(d) * TAG).getUTCDay()];
  g.fillStyle = ROT; g.fillRect(22, OBEN - 4, 436, 44); schreib(`${MONATE[+d.slice(5, 7) - 1].toUpperCase()} ${d.slice(0, 4)}`, 240, OBEN + 27, 25, 'jost', CREME, 'center', 800);
  schreib(String(+d.slice(8)), 240, OBEN + 208, 190, 'gothic', TINTE, 'center'); schreib(wt, 240, OBEN + 244, 24, 'jost', GRAU, 'center');
}
function kopfzeile() { // zurück, Datum, Logbuch
  const q = g.createLinearGradient(0, -30, 0, 50); q.addColorStop(0, 'rgba(14,11,8,0)'); q.addColorStop(.5, 'rgba(14,11,8,.62)'); q.addColorStop(1, 'rgba(14,11,8,0)'); g.fillStyle = q; g.fillRect(0, -30, W, 80);
  schreib('‹', 24, 33, 36, 'jost', CREME, 'center'); const t = B.heft ? 'Logbuch' : B.m === 'ende' ? 'Schluss' : monatText(B.L.d); schreib(t, 240, 28, 19, 'jost', CREME, 'center', 800); if (B.heft || B.m === 'ende' || B.probe) return;
  B.neu = Math.max(0, B.neu - FDT_); const n = B.neu > 0 ? .5 + .5 * Math.sin(B.neu * 9) : 0; g.fillStyle = n ? `rgb(${143 + 93 * n | 0},${44 + 160 * n | 0},${28 + 120 * n | 0})` : ROT; g.fillRect(441, 9, 22, 27); g.fillStyle = CREME; g.fillRect(446, 15, 13, 7); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(441, 9, 3, 27);
}
let FDT_ = 0;
function zeigAkt(dt) {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); const A = AKTE[B.akt], P_ = B.pl; let y = 330;
  if (P_) { P_.druck(); if (B.riss && P_.bereit && P_.offen < 1) { if (!P_.offen) snd('wisch', { v: 1 }); P_.offen = Math.min(1, P_.offen + dt * 1.7); }
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(44, 22, 400, 668); P_.zeig(g, 38, 14, 404); g.fillStyle = '#a8a294'; for (const [a, b] of [[46, 22], [434, 22]]) { g.beginPath(); g.arc(a, b, 3.5, 0, 7); g.fill(); } y = 726; }
  schreib(`AKT ${ROEM[B.akt]}`, 240, y, 25, 'gothic', '#b8a888', 'center'); schreib(A.titel, 240, y + 34, 31, 'jost', CREME, 'center', 800); const [a, b] = A.z.map(q => q.slice(0, 4)); schreib(a === b ? a : `${a} bis ${b}`, 240, y + 58, 17, 'jost', '#b8a888', 'center');
}
function zeigMenue(dt) {
  B.titel.druck(); g.fillStyle = '#5a6265'; g.fillRect(0, -XT, W, H + XT + XB); const s = 1 + XT / H; B.titel.zeig(g, W * (1 - s) / 2, -XT, W * s); B.ein = Math.min(1, (B.ein || 0) + dt * 4); g.globalAlpha = B.ein;
  const q = g.createLinearGradient(0, 470, 0, 640); q.addColorStop(0, 'rgba(20,24,26,0)'); q.addColorStop(1, 'rgba(20,24,26,.9)'); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(0, 470, W, H + XB - 470); g.globalAlpha = B.ein;
  for (const { 0: t, 2: u, y, h } of TASTE.menue()) { rahmen(70, y, 340, h); schreib(t, 240, u ? y + 26 : y + h / 2 + 7, h < 50 ? 17 : 20, 'jost', CREME, 'center', 800); if (u) schreib(u, 240, y + 45, 14.5, 'jost', '#b8a888', 'center'); }
  schreib('Im Bau: Akt I bis X sind spielbar, danach geht es im Zeitraffer weiter.', 240, 792, 14, 'jost', '#a9a08c', 'center'); g.globalAlpha = 1;
}
/* ----- Logbuch: Lebenslauf, Notizen (Tatsachen) und Menschen des jetzigen Lebens, dazu die früheren Leben.
   Offen aus dem Menü und mitten im Leben. Ein früheres Leben klappt beim Antippen seine Stationen auf. ----- */
const REITER = [['Lebenslauf', 84], ['Notizen', 196], ['Menschen', 298], ['Früher', 396]];
const wegZeilen = (weg, L) => weg.filter(([id]) => STN[id]).map(([id, d, h]) => [monatText(d) + (h !== 'hannes' ? ', ' + nameVon(L, h) : ''), STN[id].n + (STN[id].ort && !STN[id].n.includes(STN[id].ort) ? ', ' + STN[id].ort : '')]);
function heftAuf(n = 0, offen = -1) {
  const L = B.L; let z = [];
  if (n === 3) z = B.alben.map((a, i) => [`1910 bis ${a.b}`, `${a.n}, ${a.s} Stationen. Zuletzt: ${a.e}`, i === offen && a.w ? a.w.filter(([id]) => STN[id]).map(([id, d]) => `${d.slice(0, 4)}  ${STN[id].n}`) : []]).reverse();
  else if (!L) z = [];
  else if (n === 1) z = Object.entries(L.buch).filter(([k]) => FAKTEN[k]).sort((a, b) => a[1].d < b[1].d ? -1 : 1).map(([k, f]) => [monatText(f.d) + (f.h && f.h !== L.held ? ', ' + L.leute[f.h]?.vor || LEUTE[f.h].vor : ''), FAKTEN[k]]);
  else if (n === 0) z = wegZeilen(L.weg, L);
  else z = Object.keys(LEUTE).filter(p => p !== L.held && !LEUTE[p].real && eigen(L, p, 'kennt') && (LEUTE[p].geb || L.leute[p]?.geb) && !(L.leute[p]?.geb > L.d)).map(p => { const s = L.leute[p] || {}, tot = s.tot && s.tot <= L.d;
    return [p === L.ehe ? 'verheiratet mit dir' : KINDER.includes(p) ? `${mannVon(L, p) ? 'dein Sohn' : 'deine Tochter'}, geboren ${s.geb.slice(0, 4)}` : LEUTE[p].w || '', nameVon(L, p) + (tot ? `, † ${monatText(s.tot)}` : s.fort ? '. Kein Lebenszeichen mehr.' : '')]; }).reverse();
  schrift(18, 'typ'); let y = 0; const o = z.reverse().map(([k, t, mehr = []]) => { const l = [t, ...mehr].flatMap(t => umbruch(t, BREIT)), q = { k, l, y }; y += 24 + l.length * 24 + 10; return q; }); if (!o.length) o.push({ k: '', l: [n === 3 ? 'Noch kein Leben zu Ende gelebt.' : L ? 'Noch leer.' : 'Noch kein Leben begonnen.'], y: 0 });
  if (n === 3 && B.heft?.n === 3) B.yz = B.y; else B.yz = B.y = 0; B.heft = { n, z: o, h: y, offen };
}
function zeigListe(z, h, reiter) {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); g.drawImage(papier('maschine'), 14, 48, 452, 1000); const y0 = reiter ? 112 : 70, sicht = 780 - y0; B.max = Math.max(0, h - sicht); if (!B.zieh) { B.yz = Math.max(0, Math.min(B.max, B.yz)); B.y += (B.yz - B.y) * .25; }
  if (reiter) REITER.forEach(([t, x], i) => { const an = i === B.heft.n; schreib(t, x, 86, 18, 'jost', an ? ROT : GRAU, 'center', an ? 800 : 400); if (an) { const w = g.measureText(t).width; g.fillStyle = ROT; g.fillRect(x - w / 2, 94, w, 2); } });
  g.save(); g.beginPath(); g.rect(0, y0 - 6, W, sicht + 6); g.clip(); for (const q of z) { const y = y0 + q.y - B.y; if (y > 790 || y < y0 - 200) continue; schreib(q.k, RAND, y + 14, 14.5, 'jost', ROT, 'left', 800); q.l.forEach((t, i) => schreib(t, RAND, y + 38 + i * 24, 18, 'typ', TINTE)); } g.restore();
}
function zeig(dt) {
  const roh = dt; dt = Math.min(dt, .1); FDT_ = dt; B.t += dt; g.textBaseline = 'alphabetic';
  if (B.heft) { zeigListe(B.heft.z, B.heft.h, 1); return kopfzeile(); }
  if (B.m === 'einsatz') return B.mod.zeig(roh); if (B.m === 'menue') return zeigMenue(dt); if (B.m === 'proben') return zeigProben(); if (B.m === 'akt') return zeigAkt(dt);
  if (B.m === 'warten') { g.drawImage(tisch(), 0, -XT, W, H + XT + XB); schreib(B.sagt || 'Die Akte wird geholt …', 240, 400, 22, 'jost', CREME, 'center'); return; }
  zeigBlatt(dt); kopfzeile();
}
/* ----- Eingabe ----- */
function tipp(x, y) {
  if (B.m === 'einsatz') return;
  if (y < 52 && x < 70 && (B.heft || B.m !== 'menue')) { snd('klack', { v: .6 }); return zurueck(); }
  if (B.heft) { if (y > 62 && y < 104) { snd('tok', { v: .5 }); B.heft.n = -1; heftAuf(x < 140 ? 0 : x < 247 ? 1 : x < 347 ? 2 : 3); }
    else if (B.heft.n === 3 && B.alben.length) { const i = B.heft.z.reduce((n, q, k) => 112 + q.y - B.y <= y ? k : n, -1); if (i >= 0 && B.alben[i]?.w) { snd('tok', { v: .5 }); klappe(i); } } return; }
  if (B.m === 'menue') { const t = TASTE.menue().find(t => y >= t.y - 3 && y < t.y + t.h + 4); if (x > 60 && x < 420 && t) { snd('klack', { v: .7 }); if (t[1] !== neu) B.frage = 0; t[1](); } else B.frage = 0; return; }
  if (B.m === 'proben') { const auf = k => x >= k.x - 3 && x < k.x + k.b + 3, r = y > 76 && y < 130 && probenReiter().find(auf), q = y > 160 && y < 207 && probenTeile().find(auf), k = probenKarten().find(k => auf(k) && y >= k.y - 3 && y < k.y + k.h + 3); if (r) { snd('blatt', { v: .7 }); B.pakt = r.nr; } else if (q) { snd('blatt', { v: .6 }); B.pteil = q.nr; } else if (k) { snd('klack', { v: .7 }); probe(k.id); } return; }
  if (B.m === 'akt') { const p = B.pl; if (!p) return weiter(); if (!p.fertig) return; if (!p.p.riss || p.offen >= 1) { B.pl = null; return weiter(); } B.riss = 1; return; }
  if (B.m !== 'blatt' && B.m !== 'ende') return;
  if (y < 52 && x > 410 && B.m === 'blatt' && !B.probe) { snd('blatt', { v: .7 }); B.neu = 0; return heftAuf(0); }
  if (B.wahl && (fertigGetippt() || B.m === 'ende')) { knoepfe(); const i = B.wahl.kn.findIndex(k => y >= k.y - 4 && y < k.y + k.h + 5); if (i >= 0 && x > 16 && x < 464 && B.auf > .5) { const f = B.danach; B.wahl = null; B.danach = null; B.frei = 0; B.auf = 0; snd('klack', { v: .7 }); f(i); } return; }
  B.frei = 0; tippe();
}
/* Im Einsatz gehen die Finger einzeln an ihn (id, art und Maustaste), sonst zählt nur einer */
function ab(x, y, ...r) { if (B.m === 'einsatz') return B.mod.ab(x, y, ...r); B.touch = r[1] !== 'mouse'; B.zieh = { x, y, y0: B.y, weit: 0 }; }
function zieh(x, y, id) { if (B.m === 'einsatz') return B.mod.zieh(x, y, id); const z = B.zieh; if (!z) return; if (Math.abs(y - z.y) > 9) z.weit = 1; if (z.weit && (B.max > 0 || B.y > 0)) { B.y = B.yz = Math.max(0, Math.min(B.max || 0, z.y0 + z.y - y)); B.frei = 1; } }
function los(x, y, id) { if (B.m === 'einsatz') return B.mod.los(x, y, id); const z = B.zieh; B.zieh = null; if (z && !z.weit) tipp(x, y); }
/* Zurück: Heft zu, sonst ins Menü, von dort zur Auswahl der Kampagne */
function zurueck() { if (B.m === 'einsatz' && B.mod.zurueck()) return true; if (B.probe) { raus(); return true; } if (B.heft) { B.heft = null; B.frei = 0; B.y = B.yz = 0; return true; } if (B.m === 'menue') { k2Zu(); return true; } raus(); return true; }
function auf() { b_lies(); menue(); B.ein = 0; return schriften(); }
/* Für die Auswahl der Kampagne: das Titelplakat drucken, sobald seine Schriften da sind, und sagen, wo das Leben steht */
function vor() { return schriften(SCHRIFTEN.filter(([, f]) => ['jost', 'jost-fett', 'league-gothic'].includes(f))).then(() => { if (!B.titel) B.titel = new Plakat(PLAKATE[0]); }); }
function stand() { const { L, alben } = gespeichert(); return L ? `${nameVon(L, L.held)}, ${monatText(L.d)}` : alben.length ? `${alben.length === 1 ? 'Ein Leben' : alben.length + ' Leben'} im Logbuch` : ''; } // fasst das laufende Leben nicht an: Die Auswahl fragt manchmal erst, wenn man schon spielt
/* Werkzeug für die Einsätze zu Fuß (src/k2/boden): derselbe Zufall, dieselben Pinsel. malen(saat, maß, f) stellt den Pinsel ein und danach zurück */
function malen(saat, mass, f) { const R0 = RR, M0 = MS; RR = wuerfler(saat); MS = mass; try { return f(); } finally { RR = R0; MS = M0; } }
K2.werk = { wuerfler, leinwand, stift, kacheln, malen, strich, umriss, flaeche, lasur, koerper, rund, strichlage, spritzer, blase, linie, eck, SW, PAP, GR, schreib, schrift, umbruch, rahmen, papier, TINTE, ROT, CREME, GRAU };
Object.assign(K2, { ablauf, pruefeBild, liesBild, tuBild, buehne: { B, probenKarten, auf, vor, stand, zeig, ab, zieh, los, tipp, zurueck, taste(c) { if (B.m === 'einsatz') B.mod.taste(c); }, abbruch(id) { B.zieh = null; if (B.m === 'einsatz') B.mod.abbruch(id); } }, PLAKATE, Plakat });
})();

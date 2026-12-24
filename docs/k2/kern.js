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
     harlow.lebt            harlow.tot, .kennt, .alter, .bez (Beziehung -5 bis 5), .schuld, .weg (Wort) und alles, was Wirkungen setzen
     siege >= 5             Werte aus WERTE                    wahr.grossvater = musiker   verborgene Wahrheit
     jahr, alter, akt, datum >= 1935-09-15, stn = werk, bei.front (Merkmal der Station), kann.haft (Nachfolger mit Merkmal)
     held = hannes, held.fliegt, held.mann                     war.<szene>, nicht.<szene> (gesehen, versäumt), kam.<station> (war dort)
     ehe = dora, ehe.lebt   der Partner als Person             eine Rolle der Szene heißt wie eine Person
   Das Ergebnis ist eine Zahl: 0 heißt nein, sonst die Zahl der erfüllten Wörter. So gewinnt die persönlichste Szene.

   Wirkung ('dann'), mit Komma getrennt:
     poplar @London ~egon+otto #foto   Tatsache mit Ort, Zeugen, Beweisstück
     siege +1 · geld -2 · ehe = dora · willi.weg = rot · jonas.bez +1
     trifft dora · stirbt jonas Grund · stirbt held Grund · fort nina
     kind m Karl            ein Kind kommt zur Welt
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

/* Wert eines Wortes. k = { L, r: Besetzung der Rollen, p: Person, für die gerade eine Rolle geprüft wird } */
function lese(name, k) {
  const L = k.L, i = name.indexOf('.');
  if (k.p && i < 0) return name === k.p || (LEUTE[k.p].bei || '').split(' ').includes(name) || eigen(L, k.p, name);
  const a = i < 0 ? name : name.slice(0, i), b = i < 0 ? '' : name.slice(i + 1);
  if (b) {
    if (a === 'wahr') return L.wahr[b];
    if (a === 'war') return L.ges[b] || 0;
    if (a === 'nicht') return !!L.verp[b];
    if (a === 'kam') return L.weg.some(w => w[0] === b);
    if (a === 'bei') return (STN[L.stn]?.bei || '').split(' ').includes(b);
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
    case 'fakt': merke(L, e.n, { o: e.o, z: e.z?.map(wer).filter(Boolean), b: e.b }); break;
    case 'trifft': person(L, wer(e.p)).kennt = 1; break;
    case 'fort': person(L, wer(e.p)).fort = 1; break;
    case 'stirbt': stirbt(L, wer(e.p), e.g); break;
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
const WAHR = {}; // Wahrheit -> { f: Frage, a: { antwort: [gewicht, Text] } }

function neuesLeben(saat) {
  const L = { v: 1, saat: saat | 0, r: saat | 0, d: '1910-05-01', akt: 0, stn: 'start', da: 1, zug: 0, nach: null, held: 'hannes', ehe: null,
    w: {}, buch: {}, leute: {}, zu: [], wahr: {}, ges: {}, verp: {}, weg: [], erben: [], aus: 0 };
  for (let i = 0; i < 4; i++) zufall(L);
  for (const [k, w] of Object.entries(WAHR)) L.wahr[k] = ziehe(L, Object.entries(w.a).map(([a, [g]]) => [a, g]));
  return L;
}
/* Faktenbuch: Die erste Eintragung zählt, spätere bringen nur neue Zeugen und Beweisstücke. */
function merke(L, n, { o, z, b } = {}) {
  const f = L.buch[n] ??= { d: L.d, o: o || L.wo || STN[L.stn]?.ort || '', h: L.held };
  if (z?.length) f.z = [...new Set([...(f.z || []), ...z])];
  if (b) f.b = b;
}
/* Menschen */
const person = (L, p) => L.leute[p] ??= {};
function lebt(L, p, d = L.d) {
  const b = LEUTE[p], s = L.leute[p]; if (!b) return false;
  const geb = s?.geb || b.geb; if (!geb || geb > d) return false;
  return !(b.tod && b.tod <= d) && !(s?.tot && s.tot <= d);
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
     jonas: Text         jemand spricht (nur Lebende; Briefe Toter als ~)
     ? Antwort {wirkung} -> marke      aufeinanderfolgende ?-Zeilen gehören zusammen
     % heil 70, wund 10, gefangen 5 kann.haft      Schicksal: springt gewichtet zu einer Marke, Wort dahinter ist Bedingung
     {dann wirkung}      :marke        -> marke        -> ende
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
    if (z[0] === '?') {
      m = z.match(/^\?\s*(.*?)\s*(?:\{([^}]*)\})?\s*(?:->\s*(\w+))?$/);
      if (!wahl) ops.push(wahl = { k: 'wahl', o: [] });
      wahl.o.push({ t: m[1], e: m[2] || '', z: m[3], c }); continue;
    }
    wahl = null;
    if (z[0] === ':') marke[z.slice(1).trim()] = ops.length;
    else if (m = z.match(/^->\s*(\w+)$/)) ops.push({ k: 'geh', z: m[1], c });
    else if (m = z.match(/^\{dann ([^}]+)\}$/)) ops.push({ k: 'dann', e: m[1], c });
    else if (z[0] === '%') ops.push({ k: 'los', c, o: z.slice(1).split(',').map(x => { const [a, g, w] = x.trim().split(/\s+/); return { z: a, g: +g, c: w }; }) });
    else if (z[0] === '=') ops.push({ k: 'blatt', b: z.slice(1).trim() || 'maschine', c });
    else if (z[0] === '>') ops.push({ k: 'text', t: z.slice(1).trim(), c });
    else if (z[0] === '~') ops.push({ k: 'hand', t: z.slice(1).trim(), c });
    else if (z[0] === '#') ops.push({ k: 'amt', t: z.slice(1).trim(), c });
    else if (m = z.match(/^([a-z_]\w*):\s*(.+)$/)) ops.push({ k: 'rede', w: m[1], t: m[2], c });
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
      if (p === 'datum') return datumText(L.d); if (p === 'jahr') return L.d.slice(0, 4); if (p === 'alter') return String(alter(L, L.held)); if (p === 'ort') return L.wo || STN[L.stn]?.ort || '';
      const q = wer(p); if (!q) throw new Error('Unbekannt im Text: $' + p); return voller ? nameVon(L, q) : L.leute[q]?.vor || LEUTE[q].vor;
    }).replace(/ {2,}/g, ' ').replace(/ ([.,!?])/g, '$1').trim();
}
/* Ein Blatt abspielen. weiter() liefert die nächste Zeile oder { k: 'wahl', o: […] }, am Ende null; waehle(i) beantwortet die Wahl.
   Oberfläche und Simulator benutzen dasselbe. */
function ablauf(L, text, r, danach) {
  const { ops, marke } = liesText(text), k = { L, r }; let pc = 0, offen = null, n = 0, aus = 0;
  const geh = z => { if (z === 'ende') pc = ops.length; else if (z in marke) pc = marke[z]; else throw new Error('Marke fehlt: ' + z); };
  return {
    weiter() {
      if (offen) throw new Error('Erst wählen');
      while (pc < ops.length) {
        const o = ops[pc++]; if (++n > 2000) throw new Error('Szene läuft im Kreis');
        if (o.c && !wenn(o.c, k)) continue;
        switch (o.k) {
          case 'geh': geh(o.z); break;
          case 'dann': wirke(L, o.e, r); break;
          case 'los': { const l = o.o.filter(q => !q.c || wenn(q.c, k)).map(q => [q.z, q.g]); geh(ziehe(L, l)); break; }
          case 'wahl': offen = o.o.filter(q => !q.c || wenn(q.c, k)); if (!offen.length) throw new Error('Wahl ohne Antwort'); return { k: 'wahl', o: offen.map(q => setze(L, q.t, r)) };
          case 'blatt': return { k: 'blatt', b: o.b };
          default: { const t = setze(L, o.t, r); if (t) return { k: o.k, w: o.w && (r?.[o.w] ?? (o.w === 'held' ? L.held : o.w === 'ehe' ? L.ehe : o.w)), t }; }
        }
      }
      if (!aus) { aus = 1; danach?.(); }
      return null;
    },
    waehle(i) { const q = offen[i]; offen = null; wirke(L, q.e, r); if (q.z) geh(q.z); return q; },
  };
}
/* ===== REGIE: Was geschieht als Nächstes? =====
   schritt(L) lässt die Zeit weiterlaufen und liefert, was zu zeigen ist:
     { art: 'lade', akt }          dieser Akt fehlt noch (die Oberfläche lädt ihn nach und fragt noch einmal)
     { art: 'akt', nr }            ein Akt beginnt
     { art: 'station', id }        Ankunft in einer Lebensstation
     { art: 'szene', id, r }       eine Szene mit besetzten Rollen (hat sie ein ort, spielt sie in der Heimat und nicht dort, wo die Station ist)
     { art: 'tag', d, wahl }       ein Kalendertag mit mehreren Möglichkeiten, der Rest wird versäumt
     { art: 'weiche', wege }       wohin im Leben?
     { art: 'erbe', tot, wer }     der Held ist tot, jemand führt die Akte weiter
     { art: 'ende' }
   Alles hängt nur an L (auch der Zufall). Gespeichert wird L vor dem Aufruf; nach dem Laden kommt derselbe Schritt noch einmal. */
const EINSTIEG = { 5: 'arb werkst fabr', 6: 'bau seg plei gross', 7: 'still werk33 netz', 8: 'heim retter', 9: 'ug ug41', 10: 'ug42 vers', 11: 'vers44', 12: 'bef berl', 13: 'grab' };
const AKTZEIT = { 1: '1910..1914-10', 2: '1914-11..1916-12', 3: '1917', 4: '1918..1919-01', 5: '1919-02..1923', 6: '1924..1932', 7: '1933..1936-07', 8: '1936-08..1939-08', 9: '1939-09..1941-06-21', 10: '1941-06-22..1943-06', 11: '1943-07..1944', 12: '1945-01..1945-05', 13: '1945-06..1955' };
const aktAm = d => +Object.keys(AKTZEIT).find(n => spanne(AKTZEIT[n])[1] >= d) || 13;

function nimmAkt(A) {
  if (AKTE[A.nr]) return; AKTE[A.nr] = A; A.z = spanne(A.zeit);
  Object.assign(FAKTEN, A.fakten);
  for (const [id, S] of Object.entries(A.stationen || {})) { S.id = id; S.akt = A.nr; S.z = spanne(S.zeit); S.weiter = (S.weiter || '').split(' ').filter(Boolean); if (S.erbe) S.erbe = S.erbe.split(' '); STN[id] = S; }
  for (const s of A.szenen || []) { s.akt = A.nr; s.z = spanne(s.zeit || A.zeit); s.wo = s.bei ? s.bei.split(' ') : null; if (SZ[s.id]) throw new Error('Szene doppelt: ' + s.id); SZ[s.id] = s; }
  A.tage = {}; for (const s of A.szenen || []) if (s.art === 'tag') (A.tage[s.z[0]] ??= []).push(s);
}
const FERN = /\b(haft|ausland|england|frankreich|osten)\b/;
const hier = (L, wo) => !wo || wo.some(w => w === L.stn || (STN[L.stn].bei || '').split(' ').includes(w));
/* Szene passt? Liefert die Punktzahl. Ohne Angabe gilt eine Szene nur für Hannes; held: 'alle' oder 'erben'. */
function passt(L, s) {
  if ((L.ges[s.id] || 0) >= (s.oft || 1) || L.d < s.z[0] || L.d > s.z[1] || !hier(L, s.wo)) return 0;
  if (s.ort && !s.wo && FERN.test(STN[L.stn].bei)) return 0; // die Szene spielt in der Heimat, und der Held kommt nicht hin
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
function beginneAkt(L, nr) {
  const neu = L.akt < 1 && AKTE[0] ? [...AKTE[0].szenen, ...AKTE[nr].szenen] : AKTE[nr].szenen; L.akt = nr;
  for (const s of neu) if (s.art === 'fest' || s.art === 'still') { const [a, b] = s.z; if (b > L.d) L.zu.push({ d: tagZwischen(L, spaeteres(a, plusTage(L.d, 1)), b), bis: b, s: s.id }); }
}
/* Das nächste Ereignis bis zum Datum ziel: Kalendertage zuerst nach Datum, dann Spätfolgen. */
function ereignis(L, ziel) {
  for (let n = 0; n < 400; n++) {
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
      L.stn = L.nach; L.nach = null; L.zug = 0; L.bis = spaeteres(S.z[1], plusTage(L.d, 20)); L.weg.push([S.id, L.d, L.held]);
      wirke(L, S.dann); return { art: 'station', id: S.id };
    }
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
    let wege = f ? [f] : w.filter(id => STN[id].tuer && offen(L, id));
    if (!wege.length) wege = w.filter(id => STN[id].fall !== undefined && offen(L, id) && wenn(STN[id].fall, { L })).slice(0, 1);
    if (!wege.length) return { art: 'sackgasse', stn: L.stn };
    if (wege.length > 1) return { art: 'weiche', wege };
    gehe(L, wege[0]);
  }
  throw new Error('Regie dreht sich im Kreis bei ' + L.stn);
}
/* Antworten des Spielers auf einen Schritt */
function gehe(L, id) { L.nach = id; L.w.gefangen = 0; }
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
  const sz = SZ[s.id]; L.wo = sz.ort || ''; L.ges[s.id] = (L.ges[s.id] || 0) + 1;
  return ablauf(L, sz.t, s.r, () => wirke(L, sz.dann, s.r));
}
/* Bilanz am Ende des Lebens */
function bilanz(L) {
  return { stationen: L.weg.length, held: L.held, erben: L.erben, tatsachen: Object.keys(L.buch).length, versaeumt: Object.keys(L.verp).length,
    wahr: Object.entries(L.wahr).map(([k, a]) => [WAHR[k].f, WAHR[k].a[a][1]]),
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
  harlow: { f: 'Wusste Harlow, wer ihn 1916 vor sich hatte?', a: { ja: [1, 'Ja. Er hatte sich die Nummer deiner Maschine gemerkt.'], nein: [1, 'Nein. Er hat es nie erfahren.'] } },
  entwurf: { f: 'Welcher Fehler steckte im eigenen Entwurf?', a: { fluegel: [1, 'Der Flügel. Er flatterte ab 190 Kilometern in der Stunde.'], motor: [1, 'Der Motorträger. Er riss bei langer Vibration.'], keiner: [1, 'Keiner. Das Flugzeug war gut.'] } },
  nina: { f: 'Hat Nina Berichte geschrieben?', a: { ja: [1, 'Ja, jede Woche. In keinem stand etwas, das dir geschadet hätte.'], nein: [1, 'Nein. Das hat sie später fast das Leben gekostet.'] } },
  kind2: { f: 'War das zweite Kind von Hannes?', a: { ja: [3, 'Ja.'], nein: [1, 'Nein. Es hat nie jemand davon gesprochen.'] } },
  martha: { f: 'Hat Martha Morphium gestohlen?', a: { ja: [1, 'Ja, für die, denen niemand mehr welches gab.'], nein: [1, 'Nein. Sie hat den Verdacht auf sich genommen.'] } },
  kasulke: { f: 'Hat Frau Kasulke selbst jemanden versteckt?', a: { ja: [1, 'Ja. Ihren Neffen, zwei Jahre lang, über deiner Decke.'], nein: [2, 'Nein.'] } },
  tiedge: { f: 'Hat Tiedge beide Seiten bezahlt?', a: { ja: [1, 'Ja, 1932 und auch noch 1933.'], nein: [1, 'Nein. Er hat früh gewusst, auf wen er setzt.'] } },
});
/* ===== SCHNITTSTELLE ===== */
const K2 = { akt: nimmAkt, neuesLeben, schritt, spiele, gehe, amTag, uebernimm, bilanz, lebt, alter, nameVon, eigen, wenn, setze, datumText, monatText, spanne, alterAm, wegeVon, offen,
  STN, SZ, AKTE, AKTZEIT, EINSTIEG, LEUTE, WERTE, WAHR, FAKTEN, SPEZ, baum, liesWirkung, liesText, rolleVon };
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
      ['#1d2325', k => { k.fillRect(52, 146, 376, 3); T_(k, 'EUROPA 1910–1945', 240, 171, 21, JO_, { w: 800 }); }, { weich: .3 }]] },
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
  text: [20, 28, TINTE, 75], rede: [20, 28, TINTE, 65], hand: [27, 31, BLAU, 48], amt: [22, 28, TINTE, 90], ich: [25, 30, ROT, 0], klein: [15, 21, GRAU, 0], gross: [34, 38, TINTE, 0],
};
const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
const B = { m: 'menue', L: null, alben: [], blaetter: 0, z: [], y: 0, yz: 0, wahl: null, warten: 0, t: 0, neu: 0, heft: null, frage: 0, zieh: null };

/* ----- Spielstand ----- */
function b_lies() {
  let s = null; try { s = JSON.parse(localStorage.getItem('sq_k2') || 'null'); } catch { s = null; }
  if (!s || s.v !== 1) s = { v: 1, L: null, alben: [] };
  B.alben = Array.isArray(s.alben) ? s.alben : []; B.L = s.L && s.L.v === 1 && s.L.d ? s.L : null;
}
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
function setzeZeile(z) {
  const A = ART[B.blatt], [px, lh, c, cps] = STIL[z.k]; z.lh = lh; z.c = c; z.cps = cps; z.px = px; z.w = 400; z.kopf = 0;
  z.f = z.k === 'hand' || z.k === 'ich' ? 'hand' : z.k === 'amt' || z.k === 'gross' ? A[2] : z.k === 'klein' ? 'jost' : A[1];
  if (z.k === 'amt') { if (A[2] === 'gothic') { z.px = 31; z.lh = 35; } else if (A[2] === 'fraktur' && B.L.d < '1941') { z.px = 30; z.lh = 36; z.w = 700; } else { if (A[2] === 'fraktur') z.f = 'jost'; z.w = 800; } }
  if (z.k === 'gross') { z.w = 800; if (z.f === 'fraktur') z.f = 'jost'; }
  if (z.f === 'jost' && z.k === 'text') z.px = 19.5;
  if (z.k === 'hand' || z.k === 'ich') z.w = 600;
  if (z.k === 'rede') { z.name = z.wer; z.kopf = 20; z.t = `„${z.t}“`; }
  if (z.k === 'ich') z.t = '– ' + z.t;
  schrift(z.px, z.f, z.w); z.l = umbruch(z.t, BREIT); z.n = z.l.reduce((a, l) => a + l.length, 0); z.h = z.kopf + z.l.length * z.lh + (z.k === 'klein' ? 6 : 13); z.s = z.cps ? 0 : z.n; z.a = 0;
  z.y = B.z.length ? B.z.at(-1).y + B.z.at(-1).h : B.blatt === 'druck' || B.blatt === 'trauer' ? 22 : 10; B.z.push(z); return z;
}
function neuesBlatt(art) { if (!(art in ART)) art = 'maschine'; B.blatt = art; B.z = []; B.y = B.yz = 0; B.kippe = [(B.blaetter * 37 % 11 - 5) * .0025, (B.blaetter * 53 % 9 - 4) * .8]; B.blaetter++; B.fall = 0; snd('blatt', { v: .8 }); }

/* ----- Ablauf ----- */
const ortVon = L => L.wo || STN[L.stn]?.ort || '';
function weiter() { // der nächste Schritt im Leben
  b_sichere(); let s;
  try { s = schritt(B.L); } catch (e) { console.error(e); return fehler('Dieses Leben ist an eine Stelle geraten, die es nicht geben dürfte.'); }
  B.wahl = null; B.danach = null; B.ab = null;
  switch (s.art) {
    case 'lade': B.m = 'warten'; k2Lade(s.akt).then(() => { if (B.m === 'warten') weiter(); }, () => fehler('Der nächste Akt ließ sich nicht laden. Bitte die Verbindung prüfen.', weiter)); return;
    case 'akt': B.m = 'akt'; B.akt = s.nr; B.pl = PLAKATE[s.nr] ? new Plakat(PLAKATE[s.nr]) : null; B.riss = 0; return;
    case 'station': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'amt', t: STN[s.id].n }); setzeZeile({ k: 'klein', t: [ortVon(B.L), datumText(B.L.d)].filter(Boolean).join(', ') }); return spielAb(spiele(B.L, s));
    case 'szene': return szene(s);
    case 'tag': { B.m = 'blatt'; neuesBlatt('kalender'); B.kal = B.L.d; setzeZeile({ k: 'text', t: s.wahl.length > 2 ? 'Du kannst nur an einem Ort sein. Alles andere wirst du versäumen.' : 'Du kannst nur an einem Ort sein. Das andere wirst du versäumen.' });
      B.wahl = s.wahl.map(w => setze(B.L, SZ[w.id].wahl, w.r)); B.danach = i => szene(amTag(B.L, s, i)); return; }
    case 'weiche': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'klein', t: [ortVon(B.L), monatText(B.L.d)].filter(Boolean).join(', ') }); setzeZeile({ k: 'amt', t: B.L.stn === 'start' ? 'Womit alles anfängt' : 'Wohin jetzt?' }); setzeZeile({ k: 'text', t: B.L.stn === 'start' ? 'Dein Vater hat ein Flugzeug gesehen und kann nicht mehr schlafen.' : `Du bist ${alter(B.L, B.L.held)}. Es gibt ${s.wege.length === 2 ? 'zwei Wege' : ['', '', '', 'drei', 'vier', 'fünf', 'sechs'][s.wege.length] + ' Wege'}, und keiner führt zurück.` });
      B.wahl = s.wege.map(id => setze(B.L, STN[id].tuer || STN[id].n, {})); B.danach = i => { gehe(B.L, s.wege[i]); weiter(); }; return;
    case 'erbe': { B.m = 'blatt'; neuesBlatt('trauer'); const [p, d, grund] = s.tot; anzeige(p, d, grund); const LW = B.L;
      B.wahl = s.wer.map(w => `${nameVon(LW, w)}, ${verwandt(LW, w, p)}`); setzeZeile({ k: 'text', t: s.wer.length > 1 ? 'Jemand muss die Akte weiterführen. Wer?' : 'Eine Person ist noch da, die die Akte weiterführt.' }); B.danach = i => { uebernimm(LW, s.wer[i]); weiter(); }; return; }
    case 'ende': return schluss();
    default: return fehler('Hier geht es nicht weiter: ' + (STN[s.stn]?.n || s.stn));
  }
}
function anzeige(p, d, grund) { setzeZeile({ k: 'gross', t: nameVon(B.L, p) }); setzeZeile({ k: 'text', t: `* ${datumText(B.L.leute[p]?.geb || LEUTE[p].geb)}   † ${datumText(d)}` }); if (grund) setzeZeile({ k: 'klein', t: GRUND[grund] || grund }); }
const GRUND = { Absturz: 'Abgestürzt', Berlin: 'Gefallen in Berlin', Feindflug: 'Vom Feindflug nicht zurückgekehrt', Flakfeuer: 'Im Flakfeuer gefallen', Luftkampf: 'Im Luftkampf gefallen', Nachtjagd: 'Bei der Nachtjagd gefallen', Normandie: 'Gefallen in der Normandie', Osten: 'Gefallen im Osten', Stalingrad: 'Vermisst in Stalingrad', Standgericht: 'Vom Standgericht zum Tode verurteilt', Transportflug: 'Auf einem Transportflug gefallen', Vercors: 'Gefallen im Vercors' };
const verwandt = (L, w, p) => KINDER.includes(w) ? mannVon(L, w) ? 'der Sohn' : 'die Tochter' : w === 'lene' ? 'die Schwester' : w === L.ehe || p === L.ehe ? mannVon(L, w) ? 'der Mann' : 'die Frau' : 'die Nächste';
function szene(s) { B.m = 'blatt'; neuesBlatt('maschine'); const ab = spiele(B.L, s); setzeZeile({ k: 'klein', t: [ortVon(B.L), SZ[s.id].art === 'tag' || SZ[s.id].art === 'fest' ? datumText(B.L.d) : monatText(B.L.d)].filter(Boolean).join(', ') }); spielAb(ab); }
function spielAb(ab) { B.ab = ab; B.vor = undefined; hole(); }
/* Die nächste Zeile holen: Neue Blätter und Fragen kommen sofort, Text wartet auf das Tippen */
function hole() {
  B.vor = undefined; const z = B.ab.weiter(), n = Object.keys(B.L.buch).length; if (n > (B.fakten || 0) && B.fakten !== undefined) B.neu = 2.5; B.fakten = n;
  if (!z) { B.ab = null; return; }
  if (z.k === 'blatt') { if (B.z.some(q => q.k !== 'klein')) neuesBlatt(z.b); else { B.blatt = z.b in ART ? z.b : 'maschine'; const alt = B.z; B.z = []; alt.forEach(q => setzeZeile({ k: q.k, t: q.t })); } return hole(); }
  if (z.k === 'wahl') { B.wahl = z.o; B.danach = i => { const t = z.o[i]; B.ab.waehle(i); setzeZeile({ k: 'ich', t }); hole(); }; return; }
  zeile(z);
}
function zeile(z) { setzeZeile({ k: z.k, t: z.t, wer: z.w && nameVon(B.L, z.w) }); B.vorgeholt = 0; }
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
const TASTE = { menue: () => { const o = []; if (B.L) o.push(['LEBEN FORTSETZEN', fortsetzen, `${nameVon(B.L, B.L.held)}, ${monatText(B.L.d)}`]); o.push([B.frage ? 'WIRKLICH NEU ANFANGEN?' : 'NEUES LEBEN', neu, B.L ? B.frage ? 'Das jetzige Leben geht verloren.' : '' : 'Berlin-Treptow, Mai 1910']); o.push(['LOGBUCH', logbuch], ['ANDERE KAMPAGNE', k2Zu]); let y = 774; for (const t of [...o].reverse()) { t.h = t[1] === k2Zu ? 42 : 54; y -= t.h; t.y = y; y -= 9; } return o; } };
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

function rahmen(x, y, w, h, c = 'rgba(30,27,23,.95)') { g.fillStyle = c; g.strokeStyle = 'rgba(236,228,207,.55)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); g.stroke(); }
function schreib(s, x, y, px, f, c, al = 'left', w = 400) { schrift(px, f, w); g.textAlign = al; g.fillStyle = c; g.fillText(s, x, y); }
/* Antwortknöpfe am unteren Rand; liefert die oberste Kante */
function knoepfe() {
  if (!B.wahl) return UNTEN_Y; if (B.wahl.kn) return B.wahl.kn[0].y - 16;
  schrift(18, 'jost'); const z = B.wahl.map(t => { const o = umbruch(t, 396); let l = o, w = 396; while (o.length > 1 && w > 200 && (l = umbruch(t, w - 12)).length === o.length) w -= 12; return umbruch(t, w); }); /* Zeilen gleich lang */ let y = UNTEN_Y; const kn = [];
  for (let i = z.length - 1; i >= 0; i--) { const h = z[i].length * 22 + 24; y -= h; kn[i] = { y, h, z: z[i] }; y -= 9; } B.wahl.kn = kn; return kn[0].y - 16;
}
function zeigBlatt(dt) {
  const y0 = -XT, hh = H + XT + XB, kn = B.wahl && (fertigGetippt() || B.m === 'ende') ? 1 : 0; B.auf = Math.max(0, Math.min(1, (B.auf || 0) + (kn ? dt * 5 : -1))); const unten = B.wahl ? knoepfe() : UNTEN_Y - 14;
  g.drawImage(tisch(), 0, y0, W, hh); B.fall = Math.min(1, B.fall + dt * 4.5); const e = 1 - (1 - B.fall) ** 3, [w, dx] = B.kippe;
  if (B.blaetter > 1) for (const [a, x] of [[.018, 6], [-.014, -5]]) { g.save(); g.translate(240 + x, 420); g.rotate(a); g.globalAlpha = .55; g.drawImage(papier('maschine'), -226, -372, 452, 1000); g.globalAlpha = 1; g.restore(); }
  g.save(); g.translate(240 + dx, 420 + (1 - e) * 90); g.rotate(w + (1 - e) * .05); g.globalAlpha = Math.min(1, e * 1.4);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-222, -366, 452, 1000); g.drawImage(papier(B.blatt), -226, -372, 452, 1000); g.restore(); g.globalAlpha = 1;
  /* Text */
  let oben = OBEN; if (B.blatt === 'kalender') { kalender(); oben = 330; }
  const l = B.z.at(-1), ende = l ? l.y + l.h : 0, sicht = unten - oben - 6; const tz = B.z.find(z => z.s < z.n); if (tz && B.fall > .6) tz.s = Math.min(tz.n, tz.s + tz.cps * dt);
  if (!B.zieh) { if (B.m !== 'ende' && !B.frei) B.yz = Math.max(0, ende - sicht); B.y += (B.yz - B.y) * Math.min(1, dt * 9); } B.max = Math.max(0, ende - sicht);
  g.save(); g.beginPath(); g.rect(0, oben - 14, W, sicht + 20); g.clip(); g.textBaseline = 'alphabetic';
  for (const z of B.z) {
    let y = oben + z.y - B.y; if (y > oben + sicht + 10 || y + z.h < oben - 20) continue; if (tz && z.y > tz.y) break; z.a = Math.min(1, z.a + dt * 5); g.globalAlpha = e * (z.cps ? 1 : z.a);
    if (z.name) { schreib(z.name.toUpperCase(), RAND, y + 14, 14, 'jost', ROT, 'left', 800); y += z.kopf; }
    let n = z.s; schrift(z.px, z.f, z.w); g.textAlign = 'left'; g.fillStyle = z.c; for (const t of z.l) { if (n <= 0) break; g.fillText(n >= t.length ? t : t.slice(0, Math.floor(n)), RAND, y + z.px * .92); n -= t.length; y += z.lh; }
    if (z.k === 'amt' && B.blatt === 'formular') { g.fillStyle = 'rgba(34,29,24,.5)'; g.fillRect(RAND, y - 1, BREIT, 1); }
  }
  g.restore(); g.globalAlpha = 1;
  if (B.max > 0 && B.y > 4) { const q = g.createLinearGradient(0, oben - 16, 0, oben + 16), c = farbe(ART[B.blatt][0]).join(','); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(24, oben - 16, 432, 32); }
  /* Knöpfe */
  if (B.wahl && B.auf > 0) { g.globalAlpha = B.auf; const q = g.createLinearGradient(0, unten - 14, 0, unten + 26); q.addColorStop(0, 'rgba(20,16,12,0)'); q.addColorStop(1, 'rgba(20,16,12,.86)'); g.fillStyle = q; g.fillRect(0, unten - 14, W, H + XB - unten + 14);
    for (const k of B.wahl.kn) { rahmen(28, k.y, 424, k.h); k.z.forEach((t, i) => schreib(t, 240, k.y + 30 + i * 22, 18, 'jost', CREME, 'center')); } g.globalAlpha = 1; }
  else if (fertigGetippt() && !B.wahl) { const a = .45 + .35 * Math.sin(B.t * 3.2); g.fillStyle = `rgba(34,29,24,${a})`; g.beginPath(); g.moveTo(424, 762); g.lineTo(440, 762); g.lineTo(432, 772); g.fill(); }
}
function kalender() {
  const d = B.kal, wt = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][new Date(tagNr(d) * TAG).getUTCDay()];
  g.fillStyle = ROT; g.fillRect(22, OBEN - 4, 436, 44); schreib(`${MONATE[+d.slice(5, 7) - 1].toUpperCase()} ${d.slice(0, 4)}`, 240, OBEN + 27, 25, 'jost', CREME, 'center', 800);
  schreib(String(+d.slice(8)), 240, OBEN + 208, 190, 'gothic', TINTE, 'center'); schreib(wt, 240, OBEN + 244, 24, 'jost', GRAU, 'center');
}
function kopfzeile() { // zurück, Datum, Logbuch
  const q = g.createLinearGradient(0, -30, 0, 50); q.addColorStop(0, 'rgba(14,11,8,0)'); q.addColorStop(.5, 'rgba(14,11,8,.62)'); q.addColorStop(1, 'rgba(14,11,8,0)'); g.fillStyle = q; g.fillRect(0, -30, W, 80);
  schreib('‹', 24, 33, 36, 'jost', CREME, 'center'); const t = B.heft ? 'Logbuch' : B.m === 'ende' ? 'Schluss' : monatText(B.L.d); schreib(t, 240, 28, 19, 'jost', CREME, 'center', 800); if (B.heft || B.m === 'ende') return;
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
  schreib('Rohfassung: ein ganzes Leben im Zeitraffer, noch ohne Flug.', 240, 792, 14, 'jost', '#a9a08c', 'center'); g.globalAlpha = 1;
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
  dt = Math.min(dt, .1); FDT_ = dt; B.t += dt; g.textBaseline = 'alphabetic';
  if (B.heft) { zeigListe(B.heft.z, B.heft.h, 1); return kopfzeile(); }
  if (B.m === 'menue') return zeigMenue(dt); if (B.m === 'akt') return zeigAkt(dt);
  if (B.m === 'warten') { g.drawImage(tisch(), 0, -XT, W, H + XT + XB); schreib('Die Akte wird geholt …', 240, 400, 22, 'jost', CREME, 'center'); return; }
  zeigBlatt(dt); kopfzeile();
}
/* ----- Eingabe ----- */
function tipp(x, y) {
  if (y < 52 && x < 70 && (B.heft || B.m !== 'menue')) { snd('klack', { v: .6 }); return zurueck(); }
  if (B.heft) { if (y > 62 && y < 104) { snd('tok', { v: .5 }); B.heft.n = -1; heftAuf(x < 140 ? 0 : x < 247 ? 1 : x < 347 ? 2 : 3); }
    else if (B.heft.n === 3 && B.alben.length) { const i = B.heft.z.reduce((n, q, k) => 112 + q.y - B.y <= y ? k : n, -1); if (i >= 0 && B.alben[i]?.w) { snd('tok', { v: .5 }); klappe(i); } } return; }
  if (B.m === 'menue') { const t = TASTE.menue().find(t => y >= t.y - 3 && y < t.y + t.h + 4); if (x > 60 && x < 420 && t) { snd('klack', { v: .7 }); if (t[1] !== neu) B.frage = 0; t[1](); } else B.frage = 0; return; }
  if (B.m === 'akt') { const p = B.pl; if (!p) return weiter(); if (!p.fertig) return; if (!p.p.riss || p.offen >= 1) { B.pl = null; return weiter(); } B.riss = 1; return; }
  if (B.m !== 'blatt' && B.m !== 'ende') return;
  if (y < 52 && x > 410 && B.m === 'blatt') { snd('blatt', { v: .7 }); B.neu = 0; return heftAuf(0); }
  if (B.wahl && (fertigGetippt() || B.m === 'ende')) { knoepfe(); const i = B.wahl.kn.findIndex(k => y >= k.y - 4 && y < k.y + k.h + 5); if (i >= 0 && x > 16 && x < 464 && B.auf > .5) { const f = B.danach; B.wahl = null; B.danach = null; B.frei = 0; B.auf = 0; snd('klack', { v: .7 }); f(i); } return; }
  B.frei = 0; tippe();
}
function ab(x, y) { B.zieh = { x, y, y0: B.y, weit: 0 }; }
function zieh(x, y) { const z = B.zieh; if (!z) return; if (Math.abs(y - z.y) > 9) z.weit = 1; if (z.weit && (B.max > 0 || B.y > 0)) { B.y = B.yz = Math.max(0, Math.min(B.max || 0, z.y0 + z.y - y)); B.frei = 1; } }
function los(x, y) { const z = B.zieh; B.zieh = null; if (z && !z.weit) tipp(x, y); }
/* Zurück: Heft zu, sonst ins Menü, von dort zur Auswahl der Kampagne */
function zurueck() { if (B.heft) { B.heft = null; B.frei = 0; B.y = B.yz = 0; return true; } if (B.m === 'menue') { k2Zu(); return true; } b_lies(); menue(); return true; }
function auf() { b_lies(); menue(); B.ein = 0; return schriften(); }
/* Für die Auswahl der Kampagne: das Titelplakat drucken, sobald seine Schriften da sind, und sagen, wo das Leben steht */
function vor() { return schriften(SCHRIFTEN.filter(([, f]) => ['jost', 'jost-fett', 'league-gothic'].includes(f))).then(() => { if (!B.titel) B.titel = new Plakat(PLAKATE[0]); }); }
function stand() { b_lies(); return B.L ? `${nameVon(B.L, B.L.held)}, ${monatText(B.L.d)}` : B.alben.length ? `${B.alben.length === 1 ? 'Ein Leben' : B.alben.length + ' Leben'} im Logbuch` : ''; }
Object.assign(K2, { buehne: { B, auf, vor, stand, zeig, ab, zieh, los, tipp, zurueck, abbruch() { B.zieh = null; } }, PLAKATE, Plakat });
})();

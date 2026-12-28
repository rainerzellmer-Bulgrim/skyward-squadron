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

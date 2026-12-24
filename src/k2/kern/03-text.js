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
      if (p === 'datum') return datumText(L.d); if (p === 'jahr') return L.d.slice(0, 4); if (p === 'alter') return String(alter(L, L.held)); if (p === 'ort') return L.wo || STN[L.stn]?.ort || '';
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

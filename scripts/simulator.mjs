// Spielt Kampagne II mit zufälligen Antworten durch und meldet, was nicht stimmen kann.
//   npm run sim                     10.000 Leben
//   npm run sim -- 500              500 Leben
//   npm run sim -- --leben 4711     ein einzelnes Leben als Text
// Fehler (Exit-Code 1): Sackgassen, Abstürze, Tote, die sprechen, Zeitreisen, offene Platzhalter, andere Fortsetzung nach dem Laden,
// unerreichbare Stationen, Szenen und Antworten, Namen, die es nicht gibt. Hinweise: Tatsachen, die nie wieder jemand abfragt.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { bundleK2 } from './build.mjs';

export function ladeK2(b = bundleK2()) {
  const G = {};
  new Function('globalThis', b.kern)(G);
  for (const js of Object.values(b.akte)) new Function('K2', js)(G.K2);
  return G.K2;
}

/* ===== Prüfung ohne Spielen: Verweise und Zeitfenster ===== */
export function pruefeDaten(K) {
  const fehler = [], hinweis = [], sagt = (s, wo) => fehler.push(`${wo}: ${s}`), gesetzt = new Map(), gefragt = new Set(), folgen = new Set();
  const WISSEN = new Set(K.SPEZ), merkmal = new Set(), attr = new Set(['lebt', 'tot', 'alter', 'mann', 'da', 'kennt', 'partner', 'bez', 'fort', 'grund']), attrGefragt = new Map(); let weiche = null; // an welcher Weiche gerade geprüft wird
  for (const S of Object.values(K.STN)) (S.bei || '').split(' ').forEach(m => merkmal.add(m));
  for (const p of Object.values(K.LEUTE)) Object.keys(p).forEach(k => attr.add(k));
  const wort = (w, wo, rollen) => {
    const [a, b] = w.split('.');
    if (b) {
      if (a === 'hier') return 1;
      if (a === 'wahr') return K.WAHR[b] || sagt('unbekannte Wahrheit ' + w, wo);
      if (a === 'war' || a === 'nicht') return K.SZ[b] || sagt('unbekannte Szene ' + w, wo);
      if (a === 'kam') return K.STN[b] || sagt('unbekannte Station ' + w, wo);
      if (a === 'bei') return b === 'fern' || merkmal.has(b) || sagt('unbekanntes Merkmal ' + w, wo);
      if (a === 'frei') return weiche?.includes(b) || sagt('frei gibt es nur im Text weg, für einen der Nachfolger: ' + w, wo);
      if (a === 'kann') return b === 'gefangen' || merkmal.has(b) || K.STN[b] || sagt('unbekanntes Merkmal ' + w, wo);
      if (K.LEUTE[a] || rollen.has(a) || a === 'held' || a === 'ehe') return attrGefragt.set(b, wo);
      gefragt.add(a); if (!['zeuge', 'beleg', 'jahre'].includes(b)) sagt('unbekanntes Merkmal ' + w, wo); return;
    }
    if (WISSEN.has(a) || a in K.WERTE || rollen.has(a)) return;
    gefragt.add(a);
  };
  const beding = (s, wo, rollen = new Set()) => {
    if (!s) return;
    const lauf = b => { if (b[0] !== 'a') return b.slice(1).forEach(lauf); wort(b[1], wo, rollen);
      if (b[1] === 'stn' && !K.STN[b[3]]) sagt('unbekannte Station ' + b[3], wo);
      if ((b[1] === 'held' || b[1] === 'ehe') && !K.LEUTE[b[3]] && b[2]) sagt('unbekannte Person ' + b[3], wo);
      if (b[1].startsWith('wahr.') && !K.WAHR[b[1].slice(5)]?.a[b[3]]) sagt(`unbekannte Antwort ${b[1]} = ${b[3]}`, wo); };
    try { lauf(K.baum(s)); } catch (e) { sagt(e.message, wo); }
  };
  const mensch = (p, wo, rollen) => p === 'held' || p === 'ehe' || rollen.has(p) || K.LEUTE[p] || sagt('unbekannte Person ' + p, wo);
  const wirkung = (s, wo, rollen = new Set()) => {
    if (!s) return; let w; try { w = K.liesWirkung(s); } catch (e) { return sagt(e.message, wo); }
    for (const e of w) {
      if (e.a === 'fakt') { gesetzt.set(e.n, wo); (e.z || []).forEach(p => mensch(p, wo, rollen)); if (e.n in K.WERTE) sagt(`${e.n} ist ein Wert, keine Tatsache`, wo); }
      else if (e.a === 'folge') { folgen.add(e.s); K.SZ[e.s] || sagt('unbekannte Szene ' + e.s, wo); }
      else if (e.p) mensch(e.p, wo, rollen);
      else if (e.a === '+' || e.a === '=') { const i = e.n.indexOf('.'); if (i > 0) { mensch(e.n.slice(0, i), wo, rollen); attr.add(e.n.slice(i + 1)); } else if (e.n !== 'ehe' && !(e.n in K.WERTE)) sagt('unbekannter Wert ' + e.n, wo); }
    }
  };
  const text = (t, wo, rollen) => {
    let T; try { T = K.liesText(t); } catch (e) { return sagt(e.message, wo); }
    const satz = s => { for (let v = null; v !== s;) { v = s; s = s.replace(/\[([^[\]?]+)\?([^[\]|]*)(?:\|([^[\]]*))?\]/g, (_, c, a, b) => { beding(c.trim(), wo, rollen); return a + (b || ''); }); } if (/[[\]{}|]/.test(s)) sagt('offene Klammer: ' + s, wo);
      for (const [, p] of s.matchAll(/\$(?:[A-Za-z]+\()?(\w+)/g)) if (!['datum', 'jahr', 'alter', 'ort'].includes(p)) mensch(p, wo, rollen); };
    let bild = 0; for (const o of T.ops) {
      if (o.k === 'bild') { bild = 1; beding(o.c, wo, rollen); for (const t of new Set([1, 2].map(i => o.t.replace(/\[([^[\]?]+)\?([^[\]|]*)(?:\|([^[\]]*))?\]/g, (...m) => { beding(m[1].trim(), wo, rollen); return (m[i + 1] || '').trim(); })))) for (const q of K.pruefeBild(t, [...rollen])) sagt('Bild: ' + q, wo); continue; }
      if (o.k === 'rede' && /^„[^“]*“$/.test(o.t)) sagt('Rede steht schon in einer Blase, Anführungszeichen weg: ' + o.t, wo);
      if (o.k === 'text') for (const [, p] of o.t.matchAll(/(?:^|[.!?“] )([a-z_]+)(?: \([a-z]+\))?: /g)) if (K.LEUTE[p] || K.STATIST[p] || rollen.has(p) || p === 'held') sagt('Rede steht mitten im Satz: ' + p, wo);
      if (o.k === 'rede' && o.m) for (const q of K.pruefeBild('leer | held ' + o.m)) sagt('Rede: ' + q, wo);
      beding(o.c, wo, rollen); if (o.t) satz(o.t); if (o.k === 'dann') wirkung(o.e, wo, rollen); if (o.k === 'rede' && !K.STATIST[o.w]) mensch(o.w, wo, rollen);
      if (o.k === 'geh' && o.z !== 'ende' && !(o.z in T.marke)) sagt('Marke fehlt: ' + o.z, wo);
      if (o.k === 'einsatz') { const E = K.EINS[o.e]; if (!E) { sagt('unbekannter Einsatz ' + o.e, wo); continue; } for (const f of E.meldet.split(' ').filter(Boolean)) gesetzt.set(f, wo);
        const besetzt = E.probe?.r || {}; for (const [n, f] of Object.entries(Object.values(K.SZ).find(q => q.t === t)?.rolle || {})) if (!K.rolleVon(f).frei && !(besetzt[n] in K.LEUTE)) sagt('In der Probe ist die Rolle nicht besetzt (probe: { r }): ' + n, wo);
        for (const q of E.raffer) { wirkung(q.w, wo, rollen); satz(q.t); if (!(q.aus in T.marke)) sagt('Marke fehlt: ' + q.aus, wo); for (const w of K.liesWirkung(q.w)) if (w.a !== 'fakt' || !E.meldet.split(' ').includes(w.n)) sagt('Der Zeitraffer erzählt, was der Einsatz nie meldet: ' + q.w, wo); } }
      if (o.k === 'los') for (const q of o.o) { beding(q.c, wo, rollen); if (!(q.z in T.marke)) sagt('Marke fehlt: ' + q.z, wo); }
      if (o.k === 'wahl') { if (!o.o.some(q => !q.c)) hinweis.push(`${wo}: Wahl ohne feste Antwort`); for (const q of o.o) { beding(q.c, wo, rollen); satz(q.t); for (const f of q.f || []) { beding(f.c, wo, rollen); satz(f.t); } wirkung(q.e, wo, rollen); if (q.z && q.z !== 'ende' && !(q.z in T.marke)) sagt('Marke fehlt: ' + q.z, wo); } }
    }
    if (!bild) hinweis.push(`${wo}: ohne Bild`);
    /* Vor jeder Wahl muss klar sein, worum es geht: eine ??-Zeile, eine gestellte Frage oder die Zeile eines Formulars */
    if (!weiche) T.ops.forEach((o, i) => { if (o.k !== 'wahl') return; let v = i - 1; while (v >= 0 && ['bild', 'dann'].includes(T.ops[v].k)) v--; const q = T.ops[v]; if (!q || !(q.k === 'frage' || q.k === 'amt' || /\?[“\]]*\s*\]*$/.test(q.t || ''))) sagt('Wahl ohne Frage davor: ' + o.o[0].t, wo); });
    /* Nach jeder Antwort muss etwas kommen, das erzählt, was daraus wird: eine ?>-Zeile oder Text an der Marke */
    const folgt = i => { for (let n = 0; n < 200 && i < T.ops.length; n++) { const o = T.ops[i]; if (['text', 'rede', 'hand', 'amt', 'einsatz', 'wahl'].includes(o.k)) return true; if (o.k === 'los') return o.o.every(q => folgt(T.marke[q.z])); if (o.k === 'geh' && !o.c) { if (o.z === 'ende') return false; i = T.marke[o.z]; } else i++; } return false; };
    if (!weiche) T.ops.forEach((o, i) => { if (o.k === 'wahl') for (const q of o.o) if (!q.f?.some(f => !f.c) && (q.z === 'ende' || (!q.z || q.z in T.marke) && !folgt(q.z ? T.marke[q.z] : i + 1))) sagt('Antwort ohne Folge (?>): ' + q.t, wo); });
    if (T.ops.at(-1)?.k === 'frage' && !weiche) sagt('Frage ohne Antworten', wo);
    const weg = m => T.ops.some(o => o.z === m || o.o?.some(q => q.z === m) || K.EINS[o.e]?.raffer?.some(q => q.aus === m)); for (const m in T.marke) if (!Object.keys(T.marke).some(n => T.marke[n] === T.marke[m] && weg(n))) sagt('Marke ohne Weg dorthin: ' + m, wo); // zwei Marken an derselben Stelle zählen als eine
  };
  const satz1 = (t, wo) => { for (const [, c] of (t || '').matchAll(/\[([^[\]?|]+)\?/g)) beding(c.trim(), wo); };
  for (const A of Object.values(K.AKTE)) for (const d in A.tage) if (A.tage[d].length > 1) { const T = K.TAGE[d]; if (!T || !T[0] || !/\?$/.test(T[1] || '')) sagt('Kalendertag ohne Einleitung und Frage (kalender am Akt): ' + d, 'Akt ' + A.nr); T?.forEach(t => satz1(t, 'Kalendertag ' + d)); }
  for (const [id, S] of Object.entries(K.STN)) {
    const wo = 'Station ' + id; beding(S.wenn, wo); beding(S.fall, wo); wirkung(S.dann, wo); text(S.t, wo, new Set());
    for (const f of ['n', 'ort']) if (!S[f]) sagt('ohne ' + f, wo); if (!S.tuer && !S.fall && id !== 'start') sagt('ohne Tür', wo);
    for (const w of [...S.weiter, ...(S.erbe || [])]) { const Z = K.STN[w]; if (!Z) sagt('unbekannter Nachfolger ' + w, wo); else if (!/gefangen/.test(Z.fall) && Z.z[1] <= S.z[1] && S.z[1] < '1945-06') sagt(`${w} endet vor dieser Station`, wo); }
    /* Die Weiche am Ende der Station: erzählt, was geschehen ist, stellt eine Frage, und jeder Weg sagt mit einem Satz, was er bedeutet */
    if (S.tuer && !S.ruf) sagt('Tür ohne ruf (ein Satz, was dieser Weg bedeutet)', wo); if (S.tuer) { satz1(S.tuer, wo); satz1(S.ruf, wo); }
    const wege = [...new Set([...S.weiter, ...(S.erbe || [])])]; if (wege.some(w => K.STN[w]?.tuer) && !S.weg) sagt('Weiche ohne Text (weg)', wo);
    if (S.weg) { weiche = wege; text(S.weg, wo + ', weg', new Set()); weiche = null; const T = K.liesText(S.weg).ops, mehrere = [S.weiter, S.erbe || []].some(l => l.filter(w => K.STN[w]?.tuer).length > 1); if (mehrere && T.at(-1)?.k !== 'frage') sagt('Der Weichentext endet nicht mit einer Frage (??)', wo);
      if (T.some(o => ['wahl', 'dann', 'los', 'einsatz', 'geh'].includes(o.k))) sagt('Der Weichentext darf nur erzählen', wo); if (!T.some(o => ['text', 'rede', 'hand', 'amt'].includes(o.k))) sagt('Der Weichentext erzählt nichts', wo); }
    if (S.weiter.length && !S.weiter.some(w => K.STN[w]?.tuer && !K.STN[w].wenn)) hinweis.push(`${wo}: kein Nachfolger ohne Bedingung`);
  }
  for (const [id, s] of Object.entries(K.SZ)) {
    const wo = 'Szene ' + id, r = new Set(Object.keys(s.rolle || {})); beding(s.wenn, wo, r); wirkung(s.dann, wo, r); if (s.t) text(s.t, wo, r); else if (s.art !== 'still') sagt('ohne Text', wo);
    for (const f of Object.values(s.rolle || {})) beding(K.rolleVon(f).q.replace(/\b[a-zäöüß_]+\b/g, w => K.LEUTE[w] ? w + '.kennt' : 'jahr'), wo);
    for (const m of s.wo || []) if (!merkmal.has(m) && !K.STN[m]) sagt('unbekanntes Merkmal ' + m, wo);
    if (s.akt && s.art !== 'folge') { // Kann der Held zu dieser Zeit dort sein?
      const da = s.wo ? Object.values(K.STN).filter(S => S.akt && s.wo.some(m => m === S.id || (S.bei || '').split(' ').includes(m))).map(S => S.z) : [K.spanne(K.AKTZEIT[s.akt])];
      if (!da.some(z => z[0] <= s.z[1] && z[1] >= s.z[0])) sagt(`Zeitfenster ${s.z} passt zu keiner Station`, wo);
      if (!s.wo && (s.z[0] < da[0][0] || s.z[1] > da[0][1])) sagt(`Zeitfenster ${s.z} liegt nicht im Akt`, wo);
    }
    if (s.art === 'tag' && !s.wahl) sagt('Kalendertag ohne Text für die Auswahl', wo);
  }
  for (const S of Object.values(K.STN)) if (S.auftakt) folgen.add(S.auftakt);
  for (const [id, s] of Object.entries(K.SZ)) if (s.art === 'folge' && !folgen.has(id)) sagt('wird von keiner Szene gezündet', 'Szene ' + id);
  for (const f of gefragt) if (!gesetzt.has(f) && !(f in K.LEUTE)) sagt('Tatsache wird gefragt, aber nie gesetzt: ' + f, 'Faktenbuch');
  for (const [f, wo] of gesetzt) { if (!K.FAKTEN[f]) sagt('Tatsache ohne Text im Logbuch: ' + f, wo); if (!gefragt.has(f)) hinweis.push(`Tatsache „${f}“ (${wo}) wird bisher nirgends abgefragt`); }
  for (const f in K.FAKTEN) if (!gesetzt.has(f)) sagt('Text im Logbuch ohne Tatsache: ' + f, 'Faktenbuch');
  for (const [a, wo] of attrGefragt) if (!attr.has(a)) sagt('Eigenschaft wird gefragt, aber nie gesetzt: ' + a, wo);
  return { fehler, hinweis };
}

/* ===== Ein Leben spielen ===== */
const zz = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function spieleLeben(K, saat, { sag, seh, laden } = {}) {
  let L = K.neuesLeben(saat), n = 0, letzt = L.d, fest = ''; const w = zz(saat ^ 0x5bd1e995), rate = k => Math.floor(w() * k), f = s => { throw Object.assign(new Error(s), { L }); };
  const merk = id => { if (seh) seh[id] = (seh[id] || 0) + 1; };
  const zeile = (L, z) => z.k === 'rede' ? `   ${K.STATIST[z.w]?.[0] || K.nameVon(L, z.w)}: „${z.t}“` : z.k === 'hand' ? `   ~ ${z.t}` : z.k === 'amt' ? `   # ${z.t}` : z.k === 'frage' ? `   ?? ${z.t}` : `   ${z.t}`;
  const pruefeZeile = (L, z, held = L.held) => {
    if (z.t && /[$[\]{}|]|undefined|NaN/.test(z.t)) f('offener Platzhalter: ' + z.t);
    if (z.k === 'rede' && !K.STATIST[z.w]) { if (z.w === held && !z.ich) f('Der Held spricht mit sich selbst: ' + z.t); const tot = L.leute[z.w]?.tot; if (!K.lebt(L, z.w) && !(tot === L.d)) f(`${z.w} spricht, ist aber tot oder ungeboren`); }
  };
  for (;;) {
    if (++n > 900) f('Das Leben nimmt kein Ende');
    if (laden && n % 7 === 3) { // Speichern und Laden mitten im Leben darf nichts ändern
      const A = JSON.parse(JSON.stringify(L)), B = JSON.parse(JSON.stringify(L)), x = JSON.stringify(K.schritt(A)), y = JSON.stringify(K.schritt(B)); if (x !== y || JSON.stringify(A) !== JSON.stringify(B)) f('Nach dem Laden geht es anders weiter'); L = JSON.parse(JSON.stringify(L));
    }
    let s = K.schritt(L);
    if (L.d < letzt) f(`Zeitreise von ${letzt} nach ${L.d}`); letzt = L.d;
    if (s.art === 'ende') break;
    if (s.art === 'sackgasse') f('Sackgasse nach ' + s.stn);
    if (s.art === 'lade') f('Akt fehlt: ' + s.akt);
    if (s.art === 'akt') { sag?.(`\n===== AKT ${s.nr}: ${K.AKTE[s.nr].titel} (Frage: ${K.AKTE[s.nr].frage}) =====`); merk('akt:' + s.nr); continue; }
    if (s.art === 'weiche') { const i = rate(s.wege.length); s.wege.forEach(id => merk('tuer:' + id)); sag?.(`\n  WEICHE ${K.datumText(L.d)}`); let frage = ''; const vor = JSON.stringify(L), a = K.spiele(L, s);
      for (let z; z = a.weiter();) { if (z.k === 'frage') frage = z.t; if (z.t && z.k !== 'bild') pruefeZeile(L, z); if (z.k !== 'bild') sag?.(zeile(L, z)); } if (JSON.stringify(L) !== vor) f('Ein Weichentext hat das Leben verändert'); if (!frage && s.wege.length > 1) f('Weiche ohne Frage: ' + L.stn);
      for (const [j, id] of s.wege.entries()) { const t = K.setze(L, K.STN[id].tuer, {}), u = K.setze(L, K.STN[id].ruf || '', {}); if (/[$[\]{}|]|undefined|NaN/.test(t + u)) f('offener Platzhalter: ' + t + u); if (u.length > 150) f(`Erklärung zu lang (${u.length}): ${u}`); sag?.(`   ${j === i ? '>' : ' '} ${t}\n       ${u}`); } K.gehe(L, s.wege[i]); continue; }
    if (s.art === 'erbe') { const i = rate(s.wer.length); merk('erbe:' + s.wer[i]); sag?.(`\n  † ${s.tot[0]}, ${s.tot[1]}, ${s.tot[2]}. Die Akte führt weiter: ${K.nameVon(L, s.wer[i])}`); K.uebernimm(L, s.wer[i]); continue; }
    if (s.art === 'tag') { const i = rate(s.wahl.length); sag?.(`\n  KALENDER ${K.datumText(s.d)}\n   ${K.TAGE[s.d]?.map(t => K.setze(L, t, {})).join('\n   ?? ')}\n` + s.wahl.map((q, j) => `   ${j === i ? '>' : ' '} ${K.setze(L, K.SZ[q.id].wahl, q.r)}`).join('\n')); s = K.amTag(L, s, i); }
    const id = s.id; merk((s.art === 'station' ? 'stn:' : 'sz:') + id);
    if (s.art === 'station') { if (fest && !/\bhaft\b/.test(K.STN[id].bei)) f(`gefangen in ${fest}, aber danach in ${id}`); fest = ''; }
    if (s.r) for (const p of Object.values(s.r)) if (!K.lebt(L, p)) f(`${p} ist tot oder ungeboren und bekommt eine Rolle in ${id}`);
    sag?.(`\n--- ${K.datumText(L.d)}, ${(s.art === 'szene' && K.SZ[id].ort) || K.STN[L.stn].ort} · ${s.art === 'station' ? K.STN[id].n : id} ---`);
    const a = K.spiele(L, s), heldVorher = L.held; let z, zeilen = 0;
    try {
      while (z = a.weiter()) {
        if (++zeilen > 90) f('Szene ohne Ende');
        if (z.k === 'bild') continue;
        if (z.k === 'einsatz') { // die Hälfte lässt ihn sich erzählen, die andere spielt ihn und bringt irgendetwas mit heim
          const E = K.EINS[z.id], q = E.raffer[rate(E.raffer.length)]; merk('einsatz:' + z.id + ':' + q.aus); if (rate(2)) { sag?.('   > (erzählt)'); continue; }
          const w = Object.fromEntries(K.liesWirkung(q.w).map(e => [e.n, 1])); if (E.modul === 'boden') for (const f of ['nl_keinschuss', 'nl_wehrlos', 'nl_wunden']) if (!rate(4)) w[f] = 1; a.melde({ aus: q.aus, w: { ...w, nl_laut: 1 }, zahl: { zeit: 42, ...q.zahl } }); sag?.('   > (selbst gegangen: ' + q.aus + ', ' + Object.keys(w).join(', ') + ')'); if (L.buch.nl_laut) f('Ein Merker ohne Satz ist im Logbuch gelandet'); continue;
        }
        if (z.k === 'wahl') { const i = rate(z.o.length); const q = a.waehle(i); merk('wahl:' + id + ':' + q.t); if (z.o.some(t => /\$|\[|\]|undefined|NaN/.test(t))) f('offener Platzhalter: ' + z.o.join(' / ')); sag?.(z.o.map((t, j) => `   ${j === i ? '>' : ' '} ${t}`).join('\n')); continue; }
        pruefeZeile(L, z, heldVorher); if (z.t) sag?.(zeile(L, z));
      }
    } catch (e) { e.message = `${id}: ${e.message}`; e.L ??= L; throw e; }
    fest = L.w.gefangen ? fest || id : '';
    if (JSON.stringify(L).includes('null,null')) f('Lücke im Spielstand');
  }
  merk('ende:' + L.stn); if (L.niemand) merk('ende:niemand');
  return { L, n };
}

function lauf(K, von, bis) {
  const seh = {}, fehler = [], mass = { n: 0, max: 0, bytes: 0, stationen: 0, szenen: 0, erben: 0, wege: [] }; const wege = new Set();
  for (let s = von; s < bis; s++) {
    try {
      const { L, n } = spieleLeben(K, s, { seh, laden: s % 10 === 0 }); mass.n += n; mass.max = Math.max(mass.max, n); mass.stationen += L.weg.length; mass.szenen += Object.values(L.ges).reduce((a, b) => a + b, 0); if (L.erben.length) mass.erben++;
      mass.bytes = Math.max(mass.bytes, JSON.stringify(L).length); wege.add(L.weg.map(w => w[0]).join(' '));
    } catch (e) { fehler.push([s, e.message, e.L ? `${e.L.d} ${e.L.stn} ${e.L.held}` : e.stack.split('\n')[1]]); if (fehler.length > 200) break; }
  }
  mass.wege = [...wege]; return { seh, fehler, mass };
}

/* Was nie vorkam */
export function nieGesehen(K, seh) {
  const nie = [];
  for (const id in K.STN) if (id !== 'start' && !seh['stn:' + id]) nie.push('Station ' + id);
  for (const [id, s] of Object.entries(K.SZ)) { if (s.art === 'still') continue; if (!seh['sz:' + id]) { nie.push('Szene ' + id); continue; }
    for (const o of K.liesText(s.t).ops) if (o.k === 'wahl') for (const q of o.o) if (!seh[`wahl:${id}:${q.t}`]) nie.push(`Antwort in ${id}: ${q.t}`); }
  return nie;
}

async function haupt() {
  const arg = process.argv.slice(2), K = ladeK2();
  if (arg[0] === '--leben') { spieleLeben(K, +arg[1] || 1, { sag: s => console.log(s) }); return; }
  const zahl = +arg[0] || 10000, t0 = Date.now(), { fehler, hinweis } = pruefeDaten(K);
  const kerne = Math.min(availableParallelism(), Math.ceil(zahl / 200)), stueck = Math.ceil(zahl / kerne);
  const teile = await Promise.all(Array.from({ length: kerne }, (_, i) => new Promise((ja, nein) => new Worker(fileURLToPath(import.meta.url), { workerData: { von: 1 + i * stueck, bis: Math.min(zahl, (i + 1) * stueck) + 1 } }).on('message', ja).on('error', nein))));
  const seh = {}, kaputt = [], m = { n: 0, max: 0, bytes: 0, stationen: 0, szenen: 0, erben: 0 }, wege = new Set();
  for (const t of teile) { for (const k in t.seh) seh[k] = (seh[k] || 0) + t.seh[k]; kaputt.push(...t.fehler); for (const k in m) m[k] = k === 'max' || k === 'bytes' ? Math.max(m[k], t.mass[k]) : m[k] + t.mass[k]; t.mass.wege.forEach(w => wege.add(w)); }
  const nie = nieGesehen(K, seh), zeig = (t, l, k = 40) => { if (l.length) console.log(`\n${t} (${l.length})\n` + l.slice(0, k).map(x => '  ' + x).join('\n') + (l.length > k ? `\n  … und ${l.length - k} weitere` : '')); };
  if (arg.includes('-v')) zeig('Hinweise', hinweis, 200);
  zeig('FEHLER in den Daten', fehler, 80);
  const art = {}; for (const [s, e, wo] of kaputt) (art[e] ??= []).push(`Saat ${s}: ${wo}`); zeig('FEHLER beim Spielen', Object.entries(art).sort((a, b) => b[1].length - a[1].length).map(([e, l]) => `${l.length}× ${e} (${l[0]})`));
  zeig('NIE GESEHEN', nie, 80);
  const sz = Object.keys(K.SZ).length, st = Object.keys(K.STN).length - 1;
  console.log(`\n${zahl} Leben in ${((Date.now() - t0) / 1000).toFixed(1)} s: ${kaputt.length} Fehler, ${wege.size} verschiedene Lebenswege.`);
  console.log(`${st} Stationen, ${sz} Szenen, ${Object.keys(K.FAKTEN).length} Tatsachen, ${Object.keys(K.LEUTE).length} Personen. Je Leben im Schnitt ${(m.stationen / zahl).toFixed(1)} Stationen und ${(m.szenen / zahl).toFixed(1)} Szenen, längstes Leben ${m.max} Schritte, größter Spielstand ${(m.bytes / 1024).toFixed(1)} KB, ${(m.erben / zahl * 100).toFixed(0)} % enden bei jemand anderem.`);
  if (arg.includes('-v')) { const e = Object.entries(seh).filter(([k]) => /^(ende|erbe|stn|sz):/.test(k)).sort((a, b) => a[1] - b[1]); console.log('\nAm seltensten:\n' + e.slice(0, 40).map(([k, n]) => `  ${n}× ${k}`).join('\n')); console.log('\nEnden:\n' + e.filter(([k]) => /^(ende|erbe)/.test(k)).map(([k, n]) => `  ${n}× ${k}`).join('\n')); }
  if (fehler.length || kaputt.length || nie.length && zahl >= 5000) process.exitCode = 1;
}
if (!isMainThread && workerData?.von) parentPort.postMessage(lauf(ladeK2(), workerData.von, workerData.bis));
else if (process.argv[1] === fileURLToPath(import.meta.url)) await haupt();

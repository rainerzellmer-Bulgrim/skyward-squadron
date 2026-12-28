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

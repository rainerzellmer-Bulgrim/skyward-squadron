/* ===== FLIEGEN: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen (Merker mit Satz) und Zahlen für die Meldung */
function bericht(S, aus = S.aus) { return { w: { ...S.w }, zahl: Object.fromEntries(Object.entries({ zeit: Math.max(1, Math.round(S.t / 60)), siege: 0, treffer: 0, loecher: 0, wunde: S.p.mann > 0 ? 1 : 0, ...S.zahl }).map(([k, v]) => [k, Math.round(v)])) }; }
K2.flug = { EINSAETZE: FLUEGE, neuerFlug, tick, sichere, lade, bericht, werkNeu, werkTick, get lauf() { return A; },
  starte: (D, o) => D.werk ? werkStart(D, o) : starte(D, o), zeig: dt => A.werk ? werkZeig(dt) : zeig(dt), ab: (...r) => A.werk ? werkAb(...r) : ab(...r), zieh: (...r) => A?.werk ? werkZieh(...r) : zieh(...r), los: (...r) => A?.werk ? werkLos(...r) : los(...r),
  abbruch: id => { if (A?.werk) A.nimmt = A.wurf = A.dreht = A.malt = A.graebt = A.zieht = null; else abbruch(id); }, taste: c => A?.werk ? werkTaste(c) : taste(c), zurueck: () => { if (!A?.werk) return zurueck(); if (!A.S.aus) A.pause = A.pause ? 0 : 1; return true; },
  MASCHINEN, neueMaschine, fliege, wrack, autopilot, landepilot, jagt, kursZu, ortVon, kolOrt, Landkarte, KARTEN, GRUND, FARBEN, Netz, BAU, DING, Flugbild: typeof document === 'undefined' ? null : Flugbild, lageMatrix };

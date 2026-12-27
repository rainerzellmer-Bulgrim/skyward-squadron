/* ===== ZU FUSS: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen und Zahlen für die Meldung. Was ein Einsatz daraus macht, steht bei ihm (bericht) */
function bericht(S, aus = S.aus) {
  const w = { ...S.w }, min = Math.max(1, Math.round(S.t / 10)); S.D.bericht?.(S, w, aus);
  return { w, zahl: { zeit: min, schuesse: S.schuesse, tote: S.gefallen, wunden: S.held.wunden, gesehen: S.alarme, heil: S.heil || 0, verloren: S.verloren || 0, zahl: S.z?.n || 0, ...S.D.zahlen?.(S) } };
}
K2.boden = { neuerEinsatz, tick, sichere, lade, Karte, EINSAETZE, WAFFE, HOCH, STOFF, hell, abst, arbeitHier, leuchtet, haltungFuer, zielpunkt, bericht, starte, zeig, ab, zieh, los, abbruch, taste, zurueck, get lauf() { return A; } };

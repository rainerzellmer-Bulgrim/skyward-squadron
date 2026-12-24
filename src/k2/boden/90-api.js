/* ===== ZU FUSS: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen und Zahlen für die Meldung */
function bericht(S) {
  const w = { ...S.w }, e = S.egon, min = Math.max(1, Math.round(S.t / 60)); if (e.da && !e.fort) w[e.blut >= 40 ? 'nl_bein' : 'nl_beinab'] = 1; if (e.fort) w.nl_egonweg = 1; if (S.w.wehrlos) w.nl_wehrlos = 1; if (!S.schuesse) w.nl_keinschuss = 1;
  return { w, zahl: { zeit: min, schuesse: S.schuesse, tote: S.gefallen, wunden: S.held.wunden } };
}
K2.boden = { neuerEinsatz, tick, sichere, lade, Karte, EINSAETZE, WAFFE, HOCH, STOFF, hell, abst, leuchtet, haltungFuer, zielpunkt, bericht, starte, zeig, ab, zieh, los, abbruch, taste, zurueck, get lauf() { return A; } };

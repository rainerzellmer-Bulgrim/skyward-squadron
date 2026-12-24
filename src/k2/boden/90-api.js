/* ===== ZU FUSS: Schnittstelle ===== */
/* Was am Ende in die Geschichte geht: Tatsachen und Zahlen für die Meldung. Eine Minute im Spiel steht dort für sechs. aus: heim (mit Egon), allein, gefangen */
function bericht(S, aus = S.aus) {
  const w = { ...S.w }, e = S.egon, min = Math.max(1, Math.round(S.t / 10)); if (aus === 'heim') w[e.blut >= 40 ? 'nl_bein' : 'nl_beinab'] = 1; if (aus === 'allein') w.nl_egonweg = 1; if (S.w.wehrlos) w.nl_wehrlos = 1; if (!S.schuesse) w.nl_keinschuss = 1; if (S.held.wunden > 1) w.nl_wunden = 1;
  return { w, zahl: { zeit: min, schuesse: S.schuesse, tote: S.gefallen, wunden: S.held.wunden } };
}
K2.boden = { neuerEinsatz, tick, sichere, lade, Karte, EINSAETZE, WAFFE, HOCH, STOFF, hell, abst, leuchtet, haltungFuer, zielpunkt, bericht, starte, zeig, ab, zieh, los, abbruch, taste, zurueck, get lauf() { return A; } };

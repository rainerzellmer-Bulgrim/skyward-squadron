/* ===== FLIEGEN: Maschinen =====
   Datenblätter für den Flug. Längen in Metern, Geschwindigkeiten in m/s, Winkel in Grad. Aussehen steht in 10-netze.js (gleicher Schlüssel).
     n Name · vs Überziehgeschwindigkeit · vmax Höchstgeschwindigkeit · e Gleitzahl · steig bestes Steigen · quer größte Querneigung · traege wie zäh sie dem Steuer folgt (Sekunden)
     hart Sinken beim Aufsetzen, das sie noch verträgt · spann Spannweite · ps · mannschaft Plätze · motor Klang (umlauf, reihe, keiner)
   Umlaufmotoren (Gnome, Oberursel) kennen kein Gas, nur an und aus; wer landet, nimmt die Zündung weg. Reihenmotoren (Argus, Mercedes) lassen sich drosseln. */
const G = 9.81, KMH = v => v / 3.6, RAD = Math.PI / 180;
const MASCHINEN = {
  farman: { n: 'Farman-Doppeldecker', vs: KMH(44), vmax: KMH(66), e: 5, steig: 1.1, quer: 22, traege: 1.05, hart: 2.6, spann: 10, ps: 50, motor: 'umlauf', mannschaft: 3 },
  taube: { n: 'Rumpler-Taube', vs: KMH(58), vmax: KMH(100), e: 7.5, steig: 1.7, quer: 32, traege: .85, hart: 2.3, spann: 14.3, ps: 100, motor: 'reihe', mannschaft: 2 },
  schultaube: { n: 'Schultaube', bild: 'taube', vs: KMH(54), vmax: KMH(84), e: 7, steig: 1.3, quer: 28, traege: .95, hart: 2.6, spann: 14.3, ps: 60, motor: 'reihe', mannschaft: 2 },
  spinne: { n: 'Fokker-Spinne', vs: KMH(55), vmax: KMH(90), e: 6.5, steig: 1.6, quer: 34, traege: .75, hart: 2.2, spann: 11, ps: 50, motor: 'reihe', mannschaft: 2 },
  m5: { n: 'Fokker M.5', vs: KMH(65), vmax: KMH(130), e: 8, steig: 3.2, quer: 62, traege: .42, hart: 2.2, spann: 9.5, ps: 80, motor: 'umlauf', mannschaft: 1 },
  albatros: { n: 'Albatros-Doppeldecker', vs: KMH(62), vmax: KMH(105), e: 8, steig: 1.8, quer: 34, traege: .8, hart: 2.6, spann: 14.5, ps: 100, motor: 'reihe', mannschaft: 2 },
  gleiter: { n: 'Hängegleiter', vs: KMH(30), vmax: KMH(62), e: 5.2, steig: 0, quer: 20, traege: .5, hart: 2.4, spann: 7, ps: 0, motor: 'keiner', mannschaft: 1, lauf: 1 },
};
for (const k in MASCHINEN) { // Aus den Eckwerten die Beiwerte: Widerstand (Form d0, Auftrieb k), Schub bei Stillstand t0 und seine Abnahme mit der Fahrt
  const m = MASCHINEN[k], vb = m.vs * 1.24; m.id = k; m.bild = m.bild || k; m.d0 = G / (2 * m.e * vb * vb); m.k = G * vb * vb / (2 * m.e);
  if (m.ps) { const dv = m.d0 * m.vmax ** 2 + m.k / m.vmax ** 2, db = G / m.e + G * m.steig / vb; m.t1 = Math.max(0, (db - dv) / (m.vmax - vb)); m.t0 = dv + m.t1 * m.vmax; } else m.t0 = m.t1 = 0;
}

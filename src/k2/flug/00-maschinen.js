/* ===== FLIEGEN: Maschinen =====
   Datenblätter für den Flug. Längen in Metern, Geschwindigkeiten in m/s, Winkel in Grad. Aussehen steht in 10-netze.js (gleicher Schlüssel).
     n Name · vs Überziehgeschwindigkeit · vmax Höchstgeschwindigkeit · e Gleitzahl · steig bestes Steigen · quer größte Querneigung · traege wie zäh sie dem Steuer folgt (Sekunden)
     hart Sinken beim Aufsetzen, das sie noch verträgt · spann Spannweite · ps · mannschaft Plätze · motor Klang (umlauf, reihe, keiner)
     nick [hoch, runter] wie steil der Knüppel sie stellt (sonst 15 und 17) · see 1 Schwimmer statt Räder · zaeh Treffer, die Zelle und Flächen aushalten (sonst 20) · bogen wohin der Beobachter schießen kann (04-kampf.js)
   Umlaufmotoren (Gnome, Oberursel) kennen kein Gas, nur an und aus; wer landet, nimmt die Zündung weg. Reihenmotoren (Argus, Mercedes) lassen sich drosseln. */
const G = 9.81, KMH = v => v / 3.6, RAD = Math.PI / 180;
const MASCHINEN = {
  farman: { n: 'Farman-Doppeldecker', vs: KMH(44), vmax: KMH(66), e: 5, steig: 1.1, quer: 22, traege: 1.05, hart: 2.6, spann: 10, ps: 50, motor: 'umlauf', mannschaft: 3 },
  taube: { n: 'Rumpler-Taube', vs: KMH(58), vmax: KMH(100), e: 7.5, steig: 1.7, quer: 32, traege: .85, hart: 2.3, spann: 14.3, ps: 100, motor: 'reihe', mannschaft: 2 },
  schultaube: { n: 'Schultaube', bild: 'taube', vs: KMH(54), vmax: KMH(84), e: 7, steig: 1.3, quer: 28, traege: .95, hart: 2.6, spann: 14.3, ps: 60, motor: 'reihe', mannschaft: 2 },
  spinne: { n: 'Fokker-Spinne', vs: KMH(55), vmax: KMH(90), e: 6.5, steig: 1.6, quer: 34, traege: .75, hart: 2.2, spann: 11, ps: 50, motor: 'reihe', mannschaft: 2 },
  m5: { n: 'Fokker M.5', vs: KMH(65), vmax: KMH(130), e: 8, steig: 3.2, quer: 62, traege: .42, hart: 2.2, spann: 9.5, ps: 80, motor: 'umlauf', mannschaft: 1 },
  albatros: { n: 'Albatros-Doppeldecker', vs: KMH(62), vmax: KMH(105), e: 8, steig: 1.8, quer: 34, traege: .8, hart: 2.6, spann: 14.5, ps: 100, motor: 'reihe', mannschaft: 2 },
  /* 1914 bis 1916. Maße und Geschwindigkeiten nach den Datenblättern der Typen (Höchstfahrt in Bodennähe), Überziehfahrt aus Gewicht und Flügelfläche geschätzt */
  albb2: { n: 'Albatros B.II', vs: KMH(64), vmax: KMH(112), e: 8, steig: 1.7, quer: 36, traege: .75, hart: 2.6, spann: 12.8, ps: 100, motor: 'reihe', mannschaft: 2, bogen: [[25, 155, -25, 60], [-155, -25, -25, 60]] },
  albc1: { n: 'Albatros C.I', vs: KMH(68), vmax: KMH(132), e: 8, steig: 1.9, quer: 42, traege: .65, hart: 2.6, spann: 12.9, ps: 160, motor: 'reihe', mannschaft: 2, zaeh: 26, bogen: [[65, 180, -12, 75], [-180, -65, -12, 75]] },
  e1: { n: 'Fokker E.I', bild: 'e3', vs: KMH(66), vmax: KMH(130), e: 7.5, steig: 2.7, quer: 54, traege: .5, hart: 2.3, spann: 8.95, ps: 80, motor: 'umlauf', mannschaft: 1, nick: [18, 34], zaeh: 18 },
  e3: { n: 'Fokker E.III', vs: KMH(70), vmax: KMH(140), e: 7.5, steig: 3.2, quer: 58, traege: .5, hart: 2.3, spann: 9.52, ps: 100, motor: 'umlauf', mannschaft: 1, nick: [20, 34], zaeh: 18 },
  albd1: { n: 'Albatros D.I', vs: KMH(82), vmax: KMH(175), e: 8, steig: 4, quer: 64, traege: .4, hart: 2.4, spann: 8.5, ps: 160, motor: 'reihe', mannschaft: 1, nick: [22, 38], zaeh: 26 },
  morane: { n: 'Morane-Saulnier', vs: KMH(66), vmax: KMH(125), e: 7.5, steig: 2.2, quer: 48, traege: .55, hart: 2.3, spann: 11.2, ps: 80, motor: 'umlauf', mannschaft: 1, nick: [18, 28], zaeh: 16 },
  be2c: { n: 'B.E.2c', vs: KMH(66), vmax: KMH(116), e: 8.5, steig: 1.6, quer: 36, traege: .8, hart: 2.6, spann: 11.3, ps: 90, motor: 'reihe', mannschaft: 2, zaeh: 20, bogen: [[105, 180, 12, 75], [-180, -105, 12, 75], [30, 105, 0, 60], [-105, -30, 0, 60]] },
  dh2: { n: 'Airco DH.2', vs: KMH(72), vmax: KMH(150), e: 7, steig: 3, quer: 66, traege: .38, hart: 2.3, spann: 8.6, ps: 100, motor: 'umlauf', mannschaft: 1, nick: [22, 34], zaeh: 20 },
  fe2b: { n: 'F.E.2b', vs: KMH(72), vmax: KMH(146), e: 7, steig: 1.6, quer: 46, traege: .65, hart: 2.8, spann: 14.55, ps: 160, motor: 'reihe', mannschaft: 2, zaeh: 30, bogen: [[-100, 100, -40, 60], [150, 180, 14, 70], [-180, -150, 14, 70]] },
  voisin: { n: 'Voisin', vs: KMH(56), vmax: KMH(98), e: 6, steig: 1.4, quer: 30, traege: .95, hart: 3.2, spann: 14.75, ps: 120, motor: 'reihe', mannschaft: 2, zaeh: 24, bogen: [[-95, 95, -35, 50]] },
  nieuport: { n: 'Nieuport 11', vs: KMH(76), vmax: KMH(156), e: 7.5, steig: 4, quer: 66, traege: .36, hart: 2.2, spann: 7.52, ps: 80, motor: 'umlauf', mannschaft: 1, nick: [22, 34], zaeh: 17 },
  ff33: { n: 'Friedrichshafen FF.33', vs: KMH(70), vmax: KMH(119), e: 7, steig: 1.1, quer: 30, traege: 1, hart: 2.7, spann: 16.8, ps: 150, motor: 'reihe', mannschaft: 2, see: 1, zaeh: 28, bogen: [[60, 180, -15, 70], [-180, -60, -15, 70]] },
  rumpler: { n: 'Rumpler 6B', vs: KMH(80), vmax: KMH(153), e: 7, steig: 2.6, quer: 54, traege: .5, hart: 2.6, spann: 12.1, ps: 160, motor: 'reihe', mannschaft: 1, see: 1, nick: [19, 30], zaeh: 24 },
  short184: { n: 'Short 184', vs: KMH(66), vmax: KMH(121), e: 6.5, steig: .9, quer: 26, traege: 1.2, hart: 2.6, spann: 19.36, ps: 225, motor: 'reihe', mannschaft: 2, see: 1, zaeh: 34, bogen: [[60, 180, -10, 70], [-180, -60, -10, 70]] },
  riese: { n: 'Staaken V.G.O.', vs: KMH(76), vmax: KMH(110), e: 7, steig: .9, quer: 14, traege: 2.6, hart: 2.6, spann: 42.2, ps: 720, motor: 'reihe', mannschaft: 7, zaeh: 90, bogen: [[-180, 180, -30, 80]] },
  gleiter: { n: 'Hängegleiter', vs: KMH(30), vmax: KMH(62), e: 5.2, steig: 0, quer: 20, traege: .5, hart: 2.4, spann: 7, ps: 0, motor: 'keiner', mannschaft: 1, lauf: 1 },
};
for (const k in MASCHINEN) { // Aus den Eckwerten die Beiwerte: Widerstand (Form d0, Auftrieb k), Schub bei Stillstand t0 und seine Abnahme mit der Fahrt
  const m = MASCHINEN[k], vb = m.vs * 1.24; m.id = k; m.bild = m.bild || k; m.d0 = G / (2 * m.e * vb * vb); m.k = G * vb * vb / (2 * m.e);
  if (m.ps) { const dv = m.d0 * m.vmax ** 2 + m.k / m.vmax ** 2, db = G / m.e + G * m.steig / vb; m.t1 = Math.max(0, (db - dv) / (m.vmax - vb)); m.t0 = dv + m.t1 * m.vmax; } else m.t0 = m.t1 = 0;
}

/* ===== FLIEGEN: Maschinen =====
   Datenblätter für den Flug. Längen in Metern, Geschwindigkeiten in m/s, Winkel in Grad. Aussehen steht in 10-netze.js (gleicher Schlüssel).
     n Name · vs Überziehgeschwindigkeit · vmax Höchstgeschwindigkeit · e Gleitzahl · steig bestes Steigen · quer größte Querneigung · traege wie zäh sie dem Steuer folgt (Sekunden)
     hart Sinken beim Aufsetzen, das sie noch verträgt · spann Spannweite · ps · mannschaft Plätze · motor Klang (umlauf, reihe, keiner)
     nick [hoch, runter] wie steil der Knüppel sie stellt (sonst 15 und 17), sanft 1: dicht über dem Boden weniger · see 1 Schwimmer statt Räder · zaeh Treffer, die Zelle und Flächen aushalten (sonst 20) · bogen wohin der Beobachter schießen kann (04-kampf.js)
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
  /* 1917. Albatros D.III: Unterflügel mit nur einem Holm, im Sturzflug verdreht er sich (last: ab dieser Fahrt mal Lastvielfachem leidet er, siehe 28-april.js) */
  albd3: { n: 'Albatros D.III', vs: KMH(82), vmax: KMH(175), e: 8.2, steig: 4.6, quer: 66, traege: .38, hart: 2.4, spann: 9.04, ps: 160, motor: 'reihe', mannschaft: 1, nick: [22, 40], zaeh: 26 },
  albd5: { n: 'Albatros D.V', vs: KMH(82), vmax: KMH(186), e: 8.2, steig: 4.6, quer: 66, traege: .37, hart: 2.4, spann: 9.04, ps: 170, motor: 'reihe', mannschaft: 1, nick: [22, 40], zaeh: 26 },
  fokdr: { n: 'Fokker-Dreidecker', vs: KMH(68), vmax: KMH(175), e: 7, steig: 6.2, quer: 74, traege: .26, hart: 2.4, spann: 7.19, ps: 110, motor: 'umlauf', mannschaft: 1, nick: [30, 40], zaeh: 30 },
  bristol: { n: 'Bristol F.2A', vs: KMH(80), vmax: KMH(177), e: 8, steig: 3.2, quer: 54, traege: .5, hart: 2.7, spann: 11.96, ps: 190, motor: 'reihe', mannschaft: 2, nick: [20, 34], zaeh: 32, bogen: [[70, 180, -5, 75], [-180, -70, -5, 75]] },
  re8: { n: 'R.E.8', vs: KMH(76), vmax: KMH(158), e: 7.8, steig: 1.7, quer: 38, traege: .8, hart: 2.6, spann: 12.98, ps: 150, motor: 'reihe', mannschaft: 2, zaeh: 22, bogen: [[80, 180, 0, 75], [-180, -80, 0, 75]] },
  se5: { n: 'S.E.5a', vs: KMH(82), vmax: KMH(210), e: 8, steig: 5, quer: 66, traege: .38, hart: 2.4, spann: 8.11, ps: 200, motor: 'reihe', mannschaft: 1, nick: [22, 42], zaeh: 28 },
  pup: { n: 'Sopwith Pup', vs: KMH(60), vmax: KMH(175), e: 8, steig: 4, quer: 66, traege: .34, hart: 2.3, spann: 8.08, ps: 80, motor: 'umlauf', mannschaft: 1, nick: [22, 34], zaeh: 18 },
  camel: { n: 'Sopwith Camel', vs: KMH(74), vmax: KMH(182), e: 7, steig: 5, quer: 72, traege: .28, hart: 2.3, spann: 8.53, ps: 130, motor: 'umlauf', mannschaft: 1, nick: [24, 36], zaeh: 22 },
  sopdr: { n: 'Sopwith Triplane', vs: KMH(66), vmax: KMH(182), e: 7.5, steig: 5, quer: 68, traege: .32, hart: 2.3, spann: 8.08, ps: 130, motor: 'umlauf', mannschaft: 1, nick: [24, 34], zaeh: 20 },
  dfw: { n: 'D.F.W. C.V', vs: KMH(74), vmax: KMH(155), e: 8.5, steig: 2.2, quer: 46, traege: .6, hart: 2.7, spann: 13.27, ps: 200, motor: 'reihe', mannschaft: 2, zaeh: 30, bogen: [[45, 180, -14, 75], [-180, -45, -14, 75]] },
  halb: { n: 'Halberstadt CL.II', vs: KMH(72), vmax: KMH(165), e: 8, steig: 3, quer: 58, traege: .44, hart: 2.7, spann: 10.77, ps: 160, motor: 'reihe', mannschaft: 2, nick: [20, 32], zaeh: 32, bogen: [[25, 180, -20, 75], [-180, -25, -20, 75]] },
  gotha: { n: 'Gotha G.IV', vs: KMH(82), vmax: KMH(135), e: 7.5, steig: 1.1, quer: 20, traege: 1.9, hart: 2.7, spann: 23.7, ps: 520, motor: 'reihe', mannschaft: 3, zaeh: 70, bogen: [[-100, 100, -40, 60], [100, 180, -40, 75], [-180, -100, -40, 75]] },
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
  /* 1918. Fokker D.VII: dicke Flächen ohne Spanndrähte, hängt noch am Propeller, wenn andere längst abschmieren. v11 ist der Prototyp vom Januar, nr9 ein erfundener Mitbewerber */
  d7: { n: 'Fokker D.VII', vs: KMH(76), vmax: KMH(189), e: 8.2, steig: 5.6, quer: 70, traege: .3, hart: 2.5, spann: 8.9, ps: 185, motor: 'reihe', mannschaft: 1, nick: [27, 42], zaeh: 32 },
  v11: { n: 'Fokker V.11', bild: 'd7', vs: KMH(76), vmax: KMH(187), e: 8.2, steig: 5.3, quer: 70, traege: .27, hart: 2.5, spann: 8.9, ps: 160, motor: 'reihe', mannschaft: 1, nick: [27, 42], zaeh: 32 },
  nr9: { n: 'Die Nummer 9', vs: KMH(88), vmax: KMH(196), e: 8.4, steig: 4.2, quer: 62, traege: .3, hart: 2.3, spann: 8.4, ps: 160, motor: 'reihe', mannschaft: 1, nick: [20, 40], zaeh: 20 },
  spad13: { n: 'Spad XIII', vs: KMH(92), vmax: KMH(211), e: 7.2, steig: 5.6, quer: 64, traege: .36, hart: 2.5, spann: 8.25, ps: 220, motor: 'reihe', mannschaft: 1, nick: [21, 44], zaeh: 30 },
  dh9: { n: 'D.H.9', vs: KMH(82), vmax: KMH(178), e: 8.2, steig: 2.3, quer: 46, traege: .58, hart: 2.6, spann: 12.92, ps: 230, motor: 'reihe', mannschaft: 2, nick: [18, 30], zaeh: 28, bogen: [[80, 180, -6, 75], [-180, -80, -6, 75]] },
  w29: { n: 'Hansa-Brandenburg W.29', vs: KMH(84), vmax: KMH(175), e: 7.6, steig: 3.4, quer: 56, traege: .44, hart: 2.8, spann: 13.5, ps: 150, motor: 'reihe', mannschaft: 2, nick: [20, 32], see: 1, zaeh: 30, bogen: [[40, 180, -25, 75], [-180, -40, -25, 75]] },
  r6: { n: 'Staaken R.VI', vs: KMH(80), vmax: KMH(135), e: 7.5, steig: 1, quer: 15, traege: 2.4, hart: 2.7, spann: 42.2, ps: 980, motor: 'reihe', mannschaft: 9, zaeh: 110, bogen: [[-180, 180, -30, 80]] },
  /* 1919 bis 1923. LVG C.VI: Postmaschine der Deutschen Luft-Reederei. Junkers CL.I (J 10) und F 13: Tiefdecker aus Wellblech, ohne Drähte und ohne Leinen; f13s steht auf Schwimmern */
  lvg: { n: 'LVG C.VI', vs: KMH(72), vmax: KMH(170), e: 7.2, steig: 2.7, quer: 48, traege: .56, hart: 2.7, spann: 13, ps: 200, motor: 'reihe', mannschaft: 2, nick: [18, 28], zaeh: 28 },
  cl1: { n: 'Junkers CL.I', vs: KMH(84), vmax: KMH(161), e: 8.4, steig: 3, quer: 52, traege: .48, hart: 2.8, spann: 12.04, ps: 180, motor: 'reihe', mannschaft: 2, nick: [20, 34], zaeh: 46, bogen: [[60, 180, -14, 75], [-180, -60, -14, 75]] },
  f13: { n: 'Junkers F 13', vs: KMH(82), vmax: KMH(173), e: 7.4, steig: 2.3, quer: 38, traege: .78, hart: 3, spann: 14.8, ps: 185, motor: 'reihe', mannschaft: 2, zaeh: 50 },
  f13s: { n: 'Junkers F 13 auf Schwimmern', vs: KMH(84), vmax: KMH(160), e: 7, steig: 2, quer: 36, traege: .82, hart: 3, spann: 14.8, ps: 185, motor: 'reihe', mannschaft: 2, see: 1, zaeh: 50 },
  /* 1924 bis 1932. Fokker-Grulich F.II: Hochdecker mit dicker Holzfläche, der Pilot sitzt neben der Kabine im Freien. Junkers G 24: drei Motoren, fällt einer aus, hält sie sich noch. Fokker D.XIII: 1925 für die Reichswehr gebaut und in Kisten nach Lipezk geschickt.
     Udet Flamingo, Heinkel HE 12 (Schwimmer, vom Katapult der „Bremen“), Rohrbach Roland, zweisitziger Schulsegler der Rhön, und w1, der erfundene Entwurf von Hannes */
  grulich: { n: 'Fokker-Grulich F.II', vs: KMH(76), vmax: KMH(170), e: 8.6, steig: 2.5, quer: 36, traege: .85, hart: 2.8, spann: 17.6, ps: 250, motor: 'reihe', mannschaft: 1, zaeh: 40 },
  g24: { n: 'Junkers G 24', vs: KMH(94), vmax: KMH(195), e: 8.4, steig: 2.8, quer: 28, traege: 1.25, hart: 2.9, spann: 29.37, ps: 930, motor: 'reihe', mannschaft: 3, zaeh: 80 },
  d13: { n: 'Fokker D.XIII', vs: KMH(98), vmax: KMH(271), e: 8.4, steig: 8.4, quer: 74, traege: .29, hart: 2.6, spann: 11.53, ps: 450, motor: 'reihe', mannschaft: 1, nick: [28, 46], zaeh: 34 },
  flamingo: { n: 'Udet U 12 Flamingo', vs: KMH(66), vmax: KMH(145), e: 7.6, steig: 3, quer: 72, traege: .33, hart: 2.5, spann: 10, ps: 110, motor: 'reihe', mannschaft: 2, nick: [24, 40], zaeh: 24 },
  he12: { n: 'Heinkel HE 12', vs: KMH(90), vmax: KMH(216), e: 8.2, steig: 3.2, quer: 40, traege: .8, hart: 3, spann: 16.8, ps: 500, motor: 'reihe', mannschaft: 2, see: 1, zaeh: 40 },
  roland: { n: 'Rohrbach Roland', vs: KMH(98), vmax: KMH(215), e: 8.6, steig: 2.4, quer: 28, traege: 1.2, hart: 2.9, spann: 26.3, ps: 690, motor: 'reihe', mannschaft: 2, zaeh: 80 },
  w1: { n: 'Wieland W 1', vs: KMH(70), vmax: KMH(178), e: 9.4, steig: 2.8, quer: 52, traege: .5, hart: 2.6, spann: 11.6, ps: 100, motor: 'reihe', mannschaft: 2, nick: [18, 34], zaeh: 22 },
  segler: { n: 'Schulsegler', vs: KMH(42), vmax: KMH(110), e: 15, steig: 0, quer: 38, traege: .75, hart: 2.6, spann: 17, ps: 0, motor: 'keiner', mannschaft: 2, zaeh: 14 },
  /* 1933 bis 1936 */
  ju52: { n: 'Junkers Ju 52/3m', vs: KMH(92), vmax: KMH(270), e: 9.2, steig: 3.4, quer: 30, traege: 1.2, hart: 3.2, spann: 29.25, ps: 1650, motor: 'reihe', mannschaft: 3, zaeh: 110 },
  he51: { n: 'Heinkel He 51', vs: KMH(95), vmax: KMH(310), e: 8, steig: 10, quer: 74, traege: .3, hart: 2.7, spann: 11, ps: 750, motor: 'reihe', mannschaft: 1, nick: [30, 48], zaeh: 36 },
  kl25: { n: 'Klemm L 25', vs: KMH(55), vmax: KMH(160), e: 12, steig: 2.8, quer: 50, traege: .52, hart: 2.4, spann: 13, ps: 80, motor: 'reihe', mannschaft: 2, nick: [18, 30], zaeh: 18 },
  praga: { n: 'Praga E.114', vs: KMH(56), vmax: KMH(150), e: 11, steig: 2.1, quer: 46, traege: .55, hart: 2.4, spann: 11, ps: 36, motor: 'reihe', mannschaft: 2, nick: [16, 28], zaeh: 18 },
  rhoenadler: { n: 'Rhönadler', vs: KMH(48), vmax: KMH(130), e: 20, steig: 0, quer: 42, traege: .7, hart: 2.5, spann: 17.4, ps: 0, motor: 'keiner', mannschaft: 1, zaeh: 14 },
  grunau: { n: 'Grunau Baby', vs: KMH(44), vmax: KMH(120), e: 17, steig: 0, quer: 44, traege: .6, hart: 2.5, spann: 13.5, ps: 0, motor: 'keiner', mannschaft: 1, zaeh: 14 },
  obs: { n: 'DFS „Obs“', vs: KMH(56), vmax: KMH(150), e: 17, steig: 0, quer: 34, traege: 1.05, hart: 2.7, spann: 26, ps: 0, motor: 'keiner', mannschaft: 3, zaeh: 22 },
  /* 1936 bis 1939. Polikarpow I-15 (vier Gewehre, dreht auf einem Teller) und I-16, Messerschmitt Bf 109 B und Bf 108 Taifun, Junkers Ju 87 A (nick bis 80 Grad, stark: g, ab denen dem Flieger schwarz wird, siehe 04-sturz.js), Heinkel He 111, Airspeed Envoy */
  i15: { n: 'Polikarpow I-15', vs: KMH(92), vmax: KMH(330), e: 7.4, steig: 11, quer: 78, traege: .24, hart: 2.7, spann: 9.75, ps: 700, motor: 'reihe', mannschaft: 1, nick: [34, 46], zaeh: 34, sanft: 1 },
  i16: { n: 'Polikarpow I-16', vs: KMH(118), vmax: KMH(400), e: 8, steig: 12, quer: 76, traege: .26, hart: 2.7, spann: 9, ps: 700, motor: 'reihe', mannschaft: 1, nick: [30, 50], zaeh: 34, sanft: 1 },
  bf109b: { n: 'Messerschmitt Bf 109 B', vs: KMH(110), vmax: KMH(410), e: 9.4, steig: 12, quer: 76, traege: .27, hart: 2.6, spann: 9.87, ps: 680, motor: 'reihe', mannschaft: 1, nick: [30, 55], zaeh: 36, sanft: 1 },
  bf108: { n: 'Messerschmitt Bf 108 Taifun', vs: KMH(85), vmax: KMH(300), e: 11, steig: 5.5, quer: 56, traege: .45, hart: 2.6, spann: 10.5, ps: 240, motor: 'reihe', mannschaft: 4, nick: [20, 34], zaeh: 24, sanft: 1 },
  ju87a: { n: 'Junkers Ju 87 A', vs: KMH(104), vmax: KMH(300), e: 7.2, steig: 5, quer: 62, traege: .5, hart: 3.1, spann: 13.8, ps: 680, motor: 'reihe', mannschaft: 2, nick: [30, 82], zaeh: 50, sanft: 1, steil: 1.4, nmax: 8.5 },
  he111: { n: 'Heinkel He 111', vs: KMH(118), vmax: KMH(360), e: 9.6, steig: 4.2, quer: 38, traege: .85, hart: 3, spann: 22.6, ps: 1900, motor: 'reihe', mannschaft: 4, nick: [15, 24], zaeh: 90 },
  do17: { n: 'Dornier Do 17', vs: KMH(118), vmax: KMH(355), e: 9.2, steig: 4.6, quer: 42, traege: .75, hart: 3, spann: 18, ps: 1500, motor: 'reihe', mannschaft: 3, nick: [15, 26], zaeh: 80 },
  envoy: { n: 'Airspeed Envoy', vs: KMH(96), vmax: KMH(320), e: 10, steig: 4.6, quer: 44, traege: .7, hart: 2.7, spann: 15.95, ps: 700, motor: 'reihe', mannschaft: 2, nick: [16, 26], sanft: 1, zaeh: 40 },
  /* Ein Mensch in der Luft: fällt, bis der Schirm aufgeht, danach pendelt er (siehe schwebt in 01-physik.js) */
/* 1939 bis 1941 */
  ju87b: { n: 'Junkers Ju 87 B', vs: KMH(110), vmax: KMH(340), e: 7.4, steig: 6.2, quer: 66, traege: .46, hart: 3.1, spann: 13.8, ps: 1200, motor: 'reihe', mannschaft: 2, nick: [32, 82], zaeh: 60, sanft: 1, steil: 1.4, nmax: 8.5 },
  bf109e: { n: 'Messerschmitt Bf 109 E', vs: KMH(125), vmax: KMH(500), e: 9.8, steig: 15, quer: 80, traege: .23, hart: 2.6, spann: 9.87, ps: 1100, motor: 'reihe', mannschaft: 1, nick: [34, 60], zaeh: 44, sanft: 1 },
  bf110: { n: 'Messerschmitt Bf 110 C', vs: KMH(140), vmax: KMH(480), e: 10, steig: 10, quer: 64, traege: .44, hart: 2.9, spann: 16.25, ps: 2200, motor: 'reihe', mannschaft: 2, nick: [26, 44], zaeh: 80, sanft: 1 },
  he111h: { n: 'Heinkel He 111 H', vs: KMH(120), vmax: KMH(400), e: 10, steig: 4, quer: 38, traege: .85, hart: 3, spann: 22.6, ps: 2200, motor: 'reihe', mannschaft: 5, nick: [15, 24], zaeh: 110 },
  dfs230: { n: 'Lastensegler DFS 230', vs: KMH(76), vmax: KMH(290), e: 11, steig: 0, quer: 40, traege: .85, hart: 3.4, spann: 21.98, ps: 0, motor: 'keiner', mannschaft: 10, nick: [16, 34], zaeh: 34 },
  ju52k: { n: 'Junkers Ju 52/3m', vs: KMH(98), vmax: KMH(270), e: 9, steig: 3.1, quer: 32, traege: 1.1, hart: 3.6, spann: 29.25, ps: 2170, motor: 'reihe', mannschaft: 4, nick: [14, 24], zaeh: 110 },
  bue131: { n: 'Bücker Bü 131 „Jungmann“', vs: KMH(75), vmax: KMH(183), e: 8.6, steig: 3.4, quer: 66, traege: .34, hart: 2.8, spann: 7.4, ps: 80, motor: 'reihe', mannschaft: 2, nick: [26, 44], zaeh: 20, sanft: 1 },
  battle: { n: 'Fairey Battle', vs: KMH(110), vmax: KMH(400), e: 9, steig: 4.6, quer: 48, traege: .7, hart: 3, spann: 16.46, ps: 1030, motor: 'reihe', mannschaft: 3, nick: [18, 30], zaeh: 46 },
  blenheim: { n: 'Bristol Blenheim', vs: KMH(118), vmax: KMH(428), e: 9.4, steig: 5.4, quer: 50, traege: .62, hart: 3, spann: 17.17, ps: 1810, motor: 'reihe', mannschaft: 3, nick: [18, 30], zaeh: 56 },
  spitfire: { n: 'Supermarine Spitfire', vs: KMH(117), vmax: KMH(500), e: 10.4, steig: 14, quer: 80, traege: .23, hart: 2.5, spann: 11.23, ps: 1030, motor: 'reihe', mannschaft: 1, nick: [34, 54], zaeh: 42, sanft: 1 },
  hurricane: { n: 'Hawker Hurricane', vs: KMH(112), vmax: KMH(480), e: 9.6, steig: 12, quer: 78, traege: .25, hart: 3, spann: 12.19, ps: 1030, motor: 'reihe', mannschaft: 1, nick: [32, 52], zaeh: 52, sanft: 1 },
  wellington: { n: 'Vickers Wellington', vs: KMH(120), vmax: KMH(378), e: 9.6, steig: 3.4, quer: 36, traege: .9, hart: 3, spann: 26.26, ps: 2000, motor: 'reihe', mannschaft: 6, nick: [14, 24], zaeh: 100 },
  gladiator: { n: 'Gloster Gladiator', vs: KMH(85), vmax: KMH(405), e: 7.8, steig: 11, quer: 78, traege: .23, hart: 2.7, spann: 9.83, ps: 840, motor: 'reihe', mannschaft: 1, nick: [32, 48], zaeh: 36, sanft: 1 },
  /* 1941 bis 1943. Maße, Leistung und Fahrt in Bodennähe nach den Datenblättern der Typen; Überziehfahrt mit Klappen, wo sie nicht angegeben ist, aus Gewicht und Fläche geschätzt.
     hochlauf: so träge kommt der Motor auf Touren (sonst 1.6 je Sekunde), Strahltriebwerke brauchen lange */
  bf109f: { n: 'Messerschmitt Bf 109 F', vs: KMH(122), vmax: KMH(515), e: 10.4, steig: 17, quer: 80, traege: .22, hart: 2.6, spann: 9.92, ps: 1200, motor: 'reihe', mannschaft: 1, nick: [34, 60], zaeh: 44, sanft: 1 },
  bf109g: { n: 'Messerschmitt Bf 109 G', bild: 'bf109f', vs: KMH(130), vmax: KMH(525), e: 10, steig: 18, quer: 80, traege: .23, hart: 2.6, spann: 9.92, ps: 1475, motor: 'reihe', mannschaft: 1, nick: [34, 60], zaeh: 46, sanft: 1 },
  i16s: { n: 'Polikarpow I-16', vs: KMH(118), vmax: KMH(440), e: 7.6, steig: 14.7, quer: 82, traege: .2, hart: 2.6, spann: 9, ps: 1100, motor: 'reihe', mannschaft: 1, nick: [36, 54], zaeh: 38, sanft: 1 },
  i153: { n: 'Polikarpow I-153', vs: KMH(95), vmax: KMH(425), e: 7.2, steig: 14, quer: 82, traege: .2, hart: 2.6, spann: 10, ps: 1000, motor: 'reihe', mannschaft: 1, nick: [36, 50], zaeh: 36, sanft: 1 },
  jak1: { n: 'Jakowlew Jak-1', vs: KMH(122), vmax: KMH(510), e: 10, steig: 15, quer: 80, traege: .23, hart: 2.6, spann: 10, ps: 1180, motor: 'reihe', mannschaft: 1, nick: [34, 56], zaeh: 42, sanft: 1 },
  u2: { n: 'Polikarpow U-2', vs: KMH(63), vmax: KMH(138), e: 8, steig: 2.4, quer: 46, traege: .5, hart: 3, spann: 11.4, ps: 100, motor: 'reihe', mannschaft: 2, nick: [15, 24], zaeh: 24 },
  storch: { n: 'Fieseler Fi 156 „Storch“', vs: KMH(50), vmax: KMH(170), e: 8.6, steig: 4.6, quer: 44, traege: .5, hart: 4.6, spann: 14.25, ps: 240, motor: 'reihe', mannschaft: 3, nick: [20, 24], zaeh: 30 },
  hs126: { n: 'Henschel Hs 126', vs: KMH(95), vmax: KMH(310), e: 8.4, steig: 5, quer: 50, traege: .5, hart: 3.2, spann: 14.5, ps: 850, motor: 'reihe', mannschaft: 2, nick: [18, 28], zaeh: 40 },
  p40: { n: 'Curtiss P-40 Warhawk', vs: KMH(128), vmax: KMH(490), e: 9.6, steig: 11, quer: 80, traege: .24, hart: 2.8, spann: 11.38, ps: 1300, motor: 'reihe', mannschaft: 1, nick: [32, 54], zaeh: 54, sanft: 1 },
  he177: { n: 'Heinkel He 177', vs: KMH(155), vmax: KMH(425), e: 12, steig: 3.2, quer: 30, traege: 1.2, hart: 2.8, spann: 31.44, ps: 5400, motor: 'reihe', mannschaft: 6, nick: [13, 34], zaeh: 150 },
  lancaster: { n: 'Avro Lancaster', vs: KMH(150), vmax: KMH(430), e: 11.4, steig: 4.2, quer: 32, traege: 1.1, hart: 3, spann: 31.09, ps: 5120, motor: 'reihe', mannschaft: 7, nick: [14, 26], zaeh: 150 },
  anson: { n: 'Avro Anson', vs: KMH(92), vmax: KMH(270), e: 9, steig: 3.6, quer: 40, traege: .75, hart: 3, spann: 17.2, ps: 700, motor: 'reihe', mannschaft: 10, nick: [15, 22], zaeh: 50 },
  me262: { n: 'Messerschmitt Me 262 V3', vs: KMH(178), vmax: KMH(800), e: 12.5, steig: 17, quer: 70, traege: .36, hart: 2.8, spann: 12.5, ps: 5000, motor: 'strahl', mannschaft: 1, nick: [30, 44], zaeh: 50, sanft: 1, hochlauf: .22 },
    schirm: { n: 'Heinecke-Fallschirm', vs: KMH(20), vmax: KMH(200), e: 1, steig: 0, quer: 25, traege: .5, hart: 7, spann: 3, ps: 0, motor: 'keiner', mannschaft: 1, schirm: 1, zaeh: 9 },
  gleiter: { n: 'Hängegleiter', vs: KMH(30), vmax: KMH(62), e: 5.2, steig: 0, quer: 20, traege: .5, hart: 2.4, spann: 7, ps: 0, motor: 'keiner', mannschaft: 1, lauf: 1 },
};
for (const k in MASCHINEN) { // Aus den Eckwerten die Beiwerte: Widerstand (Form d0, Auftrieb k), Schub bei Stillstand t0 und seine Abnahme mit der Fahrt
  const m = MASCHINEN[k], vb = m.vs * 1.24; m.id = k; m.bild = m.bild || k; m.d0 = G / (2 * m.e * vb * vb); m.k = G * vb * vb / (2 * m.e);
  if (m.ps) { const dv = m.d0 * m.vmax ** 2 + m.k / m.vmax ** 2, db = G / m.e + G * m.steig / vb; m.t1 = Math.max(0, (db - dv) / (m.vmax - vb)); m.t0 = dv + m.t1 * m.vmax; } else m.t0 = m.t1 = 0;
}

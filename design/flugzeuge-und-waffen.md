# Flugzeuge und Waffen

Jedes Flugzeug hat eine eigene Form, Lackierung und Waffe. Die Waffen orientieren sich an bewährten Mustern des Genres (Raiden, Strikers 1945, Sky Force), sind aber eigenständig umgesetzt.

## Staffel

| Flugzeug | Form | Waffe | Rolle |
| --- | --- | --- | --- |
| Hornet | einmotoriger Jäger, Aluminium und Blau | Vulkan | Allrounder für den Einstieg |
| Falcon | schlanker Renner mit elliptischen Flügeln, Rot und Weiß | Windklinge | schnell, stark gegen Gruppen |
| Kestrel | bulliger Jagdbomber mit Sternmotor, Tarnlack, Raketen unter den Flügeln | Schwarmraketen | Flächenschaden, trifft auch hinter Deckung |
| Aegis | schwerer zweimotoriger Jäger mit Doppelleitwerk und Ionenlinse im Bug | Ionenstrahl | robust, Bosskiller |
| Tempest | Versuchs-Strahljäger mit Pfeilflügeln und Blitzspulen | Kettenblitz | trifft sofort, räumt Schwärme ab |

## Waffen

Alle Waffen haben 6 Ausbaustufen (Kristalle) und eigene Gold-Werte ohne Obergrenze. Schaden, Crit und Feuerrate aus den allgemeinen Werten wirken auf jede Waffe.

- **Vulkan:** gerade Leuchtspur-Salven, 1 bis 6 Läufe.
- **Windklinge:** Fächer aus 3 bis 9 Sichelklingen, die durch mindestens einen Gegner schneiden. Gold-Werte: Durchschlag (bis 6 Gegner), Klingenbreite.
- **Schwarmraketen:** Bordkanone plus Salven von 2 bis 8 zielsuchenden Raketen mit Rauchspur; Explosion mit halbem Schaden im Umkreis. Gold-Werte: Sprengradius, Salven-Takt.
- **Ionenstrahl:** Dauerstrahl bis zum ersten Gegner, ab Stufe 5 mit zwei Nebenstrahlen. Bleibt er auf einem Ziel, heizt er auf (Fokus). Gold-Werte: Fokus, Strahlbreite.
- **Kettenblitz:** sofort treffende, verzweigte Blitze auf die 1 bis 4 nächsten Ziele, die weiter überspringen. Ohne Ziel knistern die Spulen. Gold-Werte: Sprünge, Sprung-Wahrscheinlichkeit, Reichweite.

## Gegner: die Obsidian-Armada

Alle Gegner sind gerenderte 3D-Modelle im selben Stil wie die Staffel: Späher, Raider, Sturzflieger, Fliegerass, Bomber und Kampfflugschiff, dazu Kanonenboot, Kreuzer, Bunker und Flakstellung mit drehbaren Geschütztürmen.

## Bosse

Jeder Boss hat Waffenzonen mit eigenen Lebenspunkten. Solange eine Waffe steht, ist der Kern gepanzert und Treffer prallen ab. Zerstörte Waffen bleiben als brennende Wracks sichtbar; danach greift der freigelegte Kern selbst an.

| Stage | Boss | Waffenzonen | Kern |
| --- | --- | --- | --- |
| 1 Korallenmeer | Eiserner Leviathan, Schlachtschiff | 2 Drillingstürme (schwere Granaten), 4 Flaktürme, Raketenwerfer (Ring) | Brücke |
| 2 Glutküste | Glutexpress, Panzerzug auf einem Damm durchs Meer | Raketenwagen (Fächer), Kanonenwagen, 2 Vierlingsflak | Lokomotive mit Rauchfahne |
| 3 Sturmfront | Donnerwal, Luftschiff | 4 Motorgondeln (jede zerstörte macht es langsamer), 2 Teslatürme, Bombenluke | Kommandobrücke |

Ideen für weitere Bosse: Flugzeugträger mit startenden Jägern, Festung auf einer Klippe, U-Boot-Mutterschiff, das auftaucht, mechanischer Riesenkrake, fliegende Festung mit Begleitjägern.

## Technik

- Flugzeuge sind Datenblätter in `src/01-plane3d.js` (`SPECS`): Rumpf, Flügel, Leitwerk, Haube, Gondeln, Anbauteile und Lackierung. Ein neues Flugzeug ist ein neuer Eintrag.
- Waffen sind Daten in `src/02-data.js` (`WP`, `WST`); das Verhalten je Waffenart steht in `src/08-weapons.js`.
- Schiffe, Stellungen, Türme und Bosse sind Bausteinmodelle in `MODELS` mit Materialbibliothek (`MATS`). Bosse in `EN` verweisen mit `m` auf Montagepunkte ihres Modells.

## Nächste Ideen

- Hintergründe im gleichen Niveau: Küsten, Inseln, Wolken, Wetter pro Stage.
- Fertige Bilder auf dem Gerät zwischenspeichern, damit der Start schneller geht.
- Eigene Soundeffekte je Waffe (Summen des Strahls, Knistern der Blitze).

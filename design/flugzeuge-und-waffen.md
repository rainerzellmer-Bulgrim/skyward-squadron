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
| 2 Glutküste | Flugträger Basilisk, Flugzeugträger vor der Küste | 4 Flaktürme, 2 Mittelartillerie-Türme, Katapult (startet laufend Jäger, die über das Deck beschleunigen und dann angreifen) | Brücke auf der Insel |
| 3 Sturmfront | Donnerwal, Luftschiff | 4 Motorgondeln (jede zerstörte macht es langsamer), 2 Teslatürme, Bombenluke | Kommandobrücke |

Für einen späteren reinen Landlevel liegt der Panzerzug Glutexpress fertig bereit (`train_boss` in `EN`, Modell `train`): Raketenwagen, Kanonenwagen, 2 Vierlingsflak, Kern ist die Lokomotive.

Ideen für weitere Bosse: Festung auf einer Klippe, U-Boot-Mutterschiff, das auftaucht, mechanischer Riesenkrake, fliegende Festung mit Begleitjägern.

## Technik

- Flugzeuge sind Datenblätter in `src/01-plane3d.js` (`SPECS`): Rumpf, Flügel, Leitwerk, Haube, Gondeln, Anbauteile und Lackierung. Ein neues Flugzeug ist ein neuer Eintrag.
- Waffen sind Daten in `src/02-data.js` (`WP`, `WST`); das Verhalten je Waffenart steht in `src/08-weapons.js`.
- Schiffe, Stellungen, Türme und Bosse sind Bausteinmodelle in `MODELS` mit Materialbibliothek (`MATS`). Bosse in `EN` verweisen mit `m` auf Montagepunkte ihres Modells. Kleinteile (Lüfter, Luken, Flöße, Scheinwerfer, Masten, Ankerketten, Brückenfenster) kommen aus `shipKit`.

## Stil

- Ernster, düsterer Ton: gedecktes Meer, matte dunkle Gegnerlackierungen (Oliv, Schiefer, Schwarz, Ochsenblut), Vignette an den Rändern.
- Gegnerfeuer sind Leuchtspurgeschosse und schwere Granaten, in Flugrichtung ausgerichtet.
- Keine Wolken im Bild, nur ihre Schatten: wir fliegen unter der Wolkendecke.
- Aufsammelbares in Militärfarben: Versorgungskiste (Gold), Bombe (Ultima-Ladung), Orden (Punkte), Münze.

## Gelände und Level

- Jede Stage hat ein Gelände als Daten (`LEVELS[...].terrain` in `src/02-data.js`): Inseln, Küstenlinie, Bauwerke (Straßen, Häuser, Stege, Mauern, Leuchtturm) und Bodenstellungen (`defs`).
- Das Gelände ist eine Höhenkarte (`Plane3D.terrain`, `terrainH`) und wird in Streifen von 256 px im Web Worker gerendert. Meer, Schaum und Tönung sind in die Streifen eingebacken, deshalb kostet das Gelände keine zusätzliche Füllrate.
- Bunker und Flak stehen immer an Land, weil sie aus `defs` an festen Kartenpunkten erscheinen und mit dem Boden mitlaufen. Schiffe suchen sich beim Erscheinen eine Wasserbahn ohne Land auf ihrem ganzen Weg (`waterX`). Ein Test prüft beides für alle Stages.
- Die Fluggeschwindigkeit `V` steuert Meer, Gelände, Wolken und Bodenziele gemeinsam; beim Endgegner wird sie langsamer.
- Jede Meer-Stage beginnt mit offenem Meer (`open`, erste 950 px), dann kommt Land.
- Landlevel (`type: 'land'`): Hügel als Grundebene, Felder mit Hecken, Wälder, Flüsse (`rivers`, Polylinien mit Breite) mit Brücken (`bridge`), Seen (`lakes`), Straßen, Schienen (`rail`), Dörfer. `rails: 1` lässt den Panzerzug auf den Geländeschienen fahren, `base` ist die Farbe, solange ein Streifen lädt.
- Über den Wolken (`clouds: { seed, cover }` am Level): Wolkendecke im vollen Tempo, der Boden darunter mit `par` (z. B. 0,45) langsamer und im Dunst (`haze`). Schatten von Flugzeugen und Bossen fallen nur auf Wolken.
- Stage 4 Bahnlinie (Land, Panzerzug) und Stage 5 Über den Wolken (Sturmfestung) zeigen die neuen Ebenen.
- Story-Entwurf für den Umbau zur Pazifik-Geschichte: [Akanezora – Roter Himmel](https://claude.ai/artifact/3XvFKqresnvNNBnbhJBQ6h).
- Stage 1 Korallenmeer: Riffinseln mit Palmen und Korallenbänken. Stage 2 Glutküste: Küste mit Straße, Hafen, Dörfern, Leuchtturm und Küstenbatterien. Stage 3 Sturmfront: dunkle Felsinseln mit Festungsmauern.

## Nächste Ideen

- Reiner Landlevel für den Panzerzug (Damm, Bahnhöfe, Brücken, Flussläufe).
- Fertige Bilder auf dem Gerät zwischenspeichern, damit der Start schneller geht.
- Eigene Soundeffekte je Waffe (Summen des Strahls, Knistern der Blitze).

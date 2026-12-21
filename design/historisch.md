# Historische Vorgaben

Was im Spiel nachgebildet ist und woher die Werte stammen. Änderungen an Flugzeugen, Waffen oder Anstrichen bitte hier mitführen.

## Spielermaschine A6M2 Typ 0 Modell 21

- 2 × 7,7 mm Typ 97 in der Motorhaube, je 680 Schuss (zusammen 1.360), rund 900 Schuss pro Minute je Rohr
- 2 × 20 mm Typ 99-1 in den Flügeln, je 60 Schuss aus der Trommel (zusammen 120), rund 520 Schuss pro Minute, niedrige Mündungsgeschwindigkeit
- keine Panzerung, keine selbstdichtenden Tanks
- Anstrich 1943: Dunkelgrün oben, Graugrün unten, schwarze Motorhaube, gelbe Kennstreifen an der Flügelvorderkante, rotes Rund mit weißem Rand

Im Spiel: Die MGs feuern selbst, sobald ein Ziel vor der Nase liegt (Feuerdisziplin), die Kanonen nur auf Knopfdruck. Die Munition reicht nicht für die ganze Mission.

## Weitere Maschinen (April 1943)

| Modell | Rolle | Anstrich und Abzeichen |
| --- | --- | --- |
| D3A2 Typ 99 | Sturzkampfbomber, verbündet | wie die Zero, zwei rote Rumpfbänder (Bomber der Jun’yō bei I-Gō) |
| G4M1 Typ 1 | Bomber des Admirals, verbündet | Dunkelgrün, rotes Rund |
| F4F-4 Wildcat | Gegner | Blaugrau über Hellgrau, Stern ohne Balken |
| F4U-1 Corsair | Gegner | Blaugrau über Hellgrau, Stern ohne Balken |
| P-38G Lightning | Gegner | Olivgrün über Neutralgrau, Hoheitszeichen nach Datum |
| B-25D Mitchell (Strafer) | Gegner (Rabaul) | Olivgrün über Neutralgrau; Bugnase mit vier 12,7 mm, je zwei 12,7 mm in Seitenpaketen, Rückenturm hinter dem Flügel |
| F6F-3 Hellcat | Gegner (Truk) | Dreifarbenanstrich der Navy, oben dunkles Seeblau |

Das US-Hoheitszeichen auf der linken Flügeloberseite richtet sich nach dem Missionsdatum (`eraOf` in `02-data.js`, Fassungen `id@0..2` in `01-plane3d.js`):

| Zeitraum | Hoheitszeichen |
|---|---|
| bis 27. Juni 1943 | weißer Stern im blauen Kreis |
| 28. Juni bis Mitte September 1943 | Stern mit weißen Balken, roter Rand |
| ab Mitte September 1943 | Stern mit weißen Balken, blauer Rand |
 US-Schiffe tragen 1943 den Anstrich Measure 21 (Rumpf Navy Blue, Deck Deck Blue).

## Taktik der Gegner (Werte in `EN`, Verhalten in `src/09-ai.js`)

| Maschine | Taktik im Spiel | Historischer Hintergrund |
| --- | --- | --- |
| F4F-4 Wildcat | `weave`: fliegt in der Rotte; wird einer von hinten bedrängt, bricht er zum Kameraden aus, der eindreht und den Verfolger ins Visier nimmt | Thach Weave, von John Thach 1941 gegen die wendigere Zero entwickelt, ab Midway 1942 im Einsatz |
| F4U-1 Corsair | `bz`: hohe Anflüge, durchziehen, abtauchen, mit Tempo wieder steigen; vor einem Verfolger Sturzflug | Die Corsair war schneller als die Zero und stürzte besser; Kurvenkampf mit der Zero war verboten |
| P-38G Lightning | `bz`: wie die Corsair, noch schneller, kaum wendig | Hohe Anflüge aus der Überhöhung, keine Kurvenkämpfe unter 300 Meilen pro Stunde |

- Jäger fliegen in Rotten; Schwärme teilen sich auf: eine Rotte bindet den Begleitschutz, die andere greift die Bomber an.
- Ein Angriff wird kurz angekündigt (Klammer am Gegner, Winkel am Bildrand), dann schießt der Jäger mit Vorhalt. Wie genau, hängt von `acc` und der Schwierigkeit ab.
- Wer von hinten bedrängt wird, weicht aus. Angreifer der Bomber ziehen nach zweimaligem Ausweichen oder schweren Treffern ab.
- Flak und Zerstörer schießen Sperrfeuer mit Zeitzünder: Die Granate zerplatzt am vorausberechneten Punkt zur dunklen Sprengwolke. Die schweren US-Flakgranaten von 1943 hinterließen schwarze bis dunkelgraue Wolken. (Annäherungszünder gab es ab Januar 1943 nur in kleiner Zahl auf Kreuzern; im Spiel deshalb nur Zeitzünder.)
- Schiffe fahren unter Luftangriff Zickzack.

## Missionen

| Nr. | Datum | Ereignis | Quellen |
| --- | --- | --- | --- |
| 1 | 7. April 1943 | Operation I-Gō: 67 Sturzkampfbomber und 110 Zeros gegen die Schiffe vor Guadalcanal und Tulagi, 76 alliierte Jäger; versenkt: Aaron Ward, Moa, Kanawha; Verluste 21 zu 7 | Naval History and Heritage Command (H-Gram 018), Pacific Wrecks, Wikipedia „Operation I-Go“ |
| 2 | 18. April 1943 | Abschuss der beiden G4M über Bougainville durch 16 P-38; Yamamoto tot, Ugaki überlebt; eine P-38 verloren; von sechs Begleitpiloten überlebte einer den Krieg | Naval History and Heritage Command (H-Gram 018) |

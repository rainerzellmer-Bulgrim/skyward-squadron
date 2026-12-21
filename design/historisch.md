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
| F6F-3 Hellcat | Gegner (Truk) | Dreifarbenanstrich der Navy, oben dunkles Seeblau; sechs 12,7 mm |
| TBF-1C Avenger | Gegner (Truk) | Dreifarbenanstrich, oben Seeblau; Rückenturm mit einem 12,7 mm, Torpedo oder Bomben im Rumpfschacht |
| SB2C-1 Helldiver | Gegner (Truk) | Dreifarbenanstrich, oben Seeblau; zwei 20 mm in den Flügeln, Zwillings-MG des Bordschützen |

Das US-Hoheitszeichen auf der linken Flügeloberseite richtet sich nach dem Missionsdatum (`eraOf` in `02-data.js`, Fassungen `id@0..2` in `01-plane3d.js`):

| Zeitraum | Hoheitszeichen |
|---|---|
| bis 27. Juni 1943 | weißer Stern im blauen Kreis |
| 28. Juni bis Mitte September 1943 | Stern mit weißen Balken, roter Rand |
| ab Mitte September 1943 | Stern mit weißen Balken, blauer Rand |
 US-Schiffe tragen 1943 den Anstrich Measure 21 (Rumpf Navy Blue, Deck Deck Blue).

## Führung in der Rotte

Das Funkgerät Typ 96 der A6M2 war 1943 kaum brauchbar: Rauschen durch die ungeschirmte Zündanlage, geringe Reichweite. Viele Piloten bauten es aus, um Gewicht zu sparen, und führten mit Handzeichen und Flügelwackeln. Im Spiel gibt Ren deshalb Handzeichen; der Rottenflieger muss nah genug sein, um sie zu sehen, und bestätigt mit Flügelwackeln.

## Taktik der Gegner (Werte in `EN`, Verhalten in `src/09-ai.js`)

| Maschine | Taktik im Spiel | Historischer Hintergrund |
| --- | --- | --- |
| F4F-4 Wildcat | `weave`: fliegt in der Rotte; wird einer von hinten bedrängt, bricht er zum Kameraden aus, der eindreht und den Verfolger ins Visier nimmt | Thach Weave, von John Thach 1941 gegen die wendigere Zero entwickelt, ab Midway 1942 im Einsatz |
| F4U-1 Corsair | `bz`: hohe Anflüge, durchziehen, abtauchen, mit Tempo wieder steigen; vor einem Verfolger Sturzflug | Die Corsair war schneller als die Zero und stürzte besser; Kurvenkampf mit der Zero war verboten |
| P-38G Lightning | `bz`: wie die Corsair, noch schneller, kaum wendig | Hohe Anflüge aus der Überhöhung, keine Kurvenkämpfe unter 300 Meilen pro Stunde |
| B-25D Mitchell | `strafer` (`src/09-harbor.js`): kommt in Masthöhe in lockerer Kette, höchstens zwei je Schiff; beschießt das Schiff mit den Bugwaffen, wirft eine Bombe, die über das Wasser springt, und zieht über die Masten. Der Rückenturm schießt nach hinten und zur Seite, nicht auf sehr nahe Ziele | Skip Bombing und Tiefangriff der 5. US-Luftflotte (Kenney, Gunn): umgebaute B-25 mit acht starren 12,7 mm im Bug, Angriffe in Masthöhe auf Schiffe im Hafen |
| F6F-3 Hellcat (Tiefangriff) | `strafer` mit Ziel `gnd`: beschießt Flak und den Splitterschutzwall am Flugfeld, ohne Bombe | Die ersten 72 Hellcats am 17. Februar 1944 sollten die Jäger über Truk ausschalten und die Flugfelder niederhalten; viele Zeros wurden am Boden zerstört |
| F6F-3 Hellcat (Jäger) | `weave` wie die Wildcat, aber schneller | Mit der Hellcat war die Zero ab 1943 auch im Kurvenkampf nicht mehr sicher |
| TBF Avenger | `strafer`, tief über dem Wasser auf die Schiffe in der Lagune; der Turm schießt zurück | Avenger griffen die Schiffe in der Lagune mit Bomben und Torpedos an |
| SB2C Helldiver | `strafer` mit Sturzflug (`dive`): kommt hoch an, stürzt steil auf das Schiff | Helldiver der Bunker Hill griffen die Schiffe in der Lagune im Sturzflug an; ihren ersten Kampfeinsatz hatte die SB2C im November 1943 über Rabaul |

- Jäger fliegen in Rotten; Schwärme teilen sich auf: eine Rotte bindet den Begleitschutz, die andere greift die Bomber an.
- Ein Angriff wird kurz angekündigt (Klammer am Gegner, Winkel am Bildrand), dann schießt der Jäger mit Vorhalt. Wie genau, hängt von `acc` und der Schwierigkeit ab.
- Wer von hinten bedrängt wird, weicht aus. Angreifer der Bomber ziehen nach zweimaligem Ausweichen oder schweren Treffern ab.
- Flak und Zerstörer schießen Sperrfeuer mit Zeitzünder: Die Granate zerplatzt am vorausberechneten Punkt zur dunklen Sprengwolke. Die schweren US-Flakgranaten von 1943 hinterließen schwarze bis dunkelgraue Wolken. (Annäherungszünder gab es ab Januar 1943 nur in kleiner Zahl auf Kreuzern; im Spiel deshalb nur Zeitzünder.)
- Schiffe fahren unter Luftangriff Zickzack.

## Japanische Schiffe und Flak (Rabaul, `terrain.own`)

| Einheit | Darstellung | Hintergrund |
| --- | --- | --- |
| Frachter (Maru) | dunkler Rumpf, Aufbauten mittschiffs, Holzdeck, vier Ladeluken | Handelsschiffe im Kriegsanstrich, Boote grau, Rettungsflöße aus Kork in Segeltuch |
| Tanker | Brücke mittschiffs, Maschine achtern, Laufsteg über den Tanks | Flottentanker versorgten Rabaul mit Treibstoff; Nebenziel in Mission 4 |
| Zerstörer | Marinegrau, Deck aus braunem Linoleum, drei Flaklafetten | Am 2. November 1943 lagen Zerstörer, Frachter und Tanker im Simpson-Hafen; die Kreuzer der 2. Flotte trafen erst Tage später ein |
| Flakstellung | an Land um den Hafen | Rabaul war einer der am stärksten durch Flak verteidigten Stützpunkte im Pazifik |

Die eigene Flak schießt mit Zeitzünder auf die Angreifer; ihre Sprengwolken können auch Ren gefährden (Funkspruch in Mission 4).

## Missionen

| Nr. | Datum | Ereignis | Quellen |
| --- | --- | --- | --- |
| 1 | 7. April 1943 | Operation I-Gō: 67 Sturzkampfbomber und 110 Zeros gegen die Schiffe vor Guadalcanal und Tulagi, 76 alliierte Jäger; versenkt: Aaron Ward, Moa, Kanawha; Verluste 21 zu 7 | Naval History and Heritage Command (H-Gram 018), Pacific Wrecks, Wikipedia „Operation I-Go“ |
| 2 | 18. April 1943 | Abschuss der beiden G4M über Bougainville durch 16 P-38; Yamamoto tot, Ugaki überlebt; eine P-38 verloren; von sechs Begleitpiloten überlebte einer den Krieg | Naval History and Heritage Command (H-Gram 018) |
| 3 | 12. Juni 1943 | Japanischer Jagdvorstoß über den Russell-Inseln; rund neunzig alliierte Jäger fangen ihn ab; 25 japanische Verluste gegen sechs | siehe Missionsnotiz |
| 4 | 2. November 1943 | Angriff von rund 75 B-25 und 80 P-38 auf die Schiffe im Simpson-Hafen und die Flak um Rabaul in Masthöhe; neun B-25 und neun P-38 verloren („Bloody Tuesday“); Rabaul wird danach umgangen | Wikipedia „Bombing of Rabaul (November 1943)“, HistoryNet, Pacific Wrecks |
| 4b | 2. November 1943 | wie 4, ohne Kōji (er wurde nach Mission 3 nach Japan gebracht); Ren fliegt mit einem jungen Ersatzmann | – |
| 5 | 17. Februar 1944 | Operation Hailstone: 72 Hellcats im Morgengrauen über Truk, danach Wellen von Avengern und Helldivern gegen die Schiffe in der Lagune. Über 40 Schiffe versenkt, rund 250 japanische Flugzeuge zerstört, von 365 bleiben etwa 100; 25 US-Flugzeuge verloren. Das Munitionsschiff Aikoku Maru explodierte im Angriff | Wikipedia „Operation Hailstone“, NHHC H-Gram 026 |
| 5b | 17. Februar 1944 | wie 5, ohne Kōji | – |

## Klang

Der Nakajima Sakae 12 der A6M2 ist ein vierzehnzylindriger Doppelsternmotor mit rund 940 PS Startleistung; im Spiel klingt er bei etwa 2500 Umdrehungen in der Minute, mit Untersetzung auf die dreiblättrige Luftschraube. Seine Zündfolge ergibt das typische unruhige Brummen eines Sternmotors, das im Klang aus einzelnen Zylinderpulsen aufgebaut ist. Amerikanische Gegner klingen anders: Wildcat, Corsair, Hellcat und die Bomber mit großen Doppelsternmotoren tiefer und rauer, die P-38 mit ihren zwei Allison-Reihenmotoren und dem Pfeifen der Turbolader.

Die beiden 7,7-mm-MGs Typ 97 feuern schnell und trocken, die 20-mm-Kanonen Typ 99-1 langsam (etwa 490 Schuss in der Minute) und dumpf; die 12,7-mm-Browning der Gegner liegt dazwischen. Das Funkgerät Typ 96 rauscht und knackt (siehe oben). In den Zwischensequenzen kommen Luftalarm mit Handsirenen, Tempelglocke und Holzklapper vor; die Musik verwendet Koto, Shakuhachi, Shime-Daiko und Taiko im Tonvorrat Miyako-bushi.

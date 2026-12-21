# Akanezora – Roter Himmel

Ein Einzelspieler-Flugzeug-Shooter aus der Vogelperspektive über den Luftkrieg im Pazifik 1943 bis 1945, spielbar im Browser am Handy (Touch) und am PC (Tastatur).

Ren Takigawa, Jagdflieger der japanischen Marine, fliegt 19 Missionen von Guadalcanal bis zur Sagami-Bucht. Die Ereignisse sind historisch, die Hauptfiguren erfunden. Die ganze Geschichte steht im [Story-Dokument](https://claude.ai/artifact/3XvFKqresnvNNBnbhJBQ6h).

## Spielen

Die fertige Datei ist `docs/index.html`, einfach im Browser öffnen. Online über GitHub Pages: https://rainerzellmer-bulgrim.github.io/skyward-squadron/

| Aktion | Touch | Tastatur |
| --- | --- | --- |
| Fliegen | Finger ziehen | Pfeile oder WASD |
| 7,7-mm-MGs | feuern selbst, sobald ein Ziel vor der Nase liegt | ebenso |
| 20-mm-Kanonen | Knopf unten rechts gedrückt halten | Leertaste oder B halten |
| Handzeichen an den Rottenflieger | Knopf 手 über dem Kanonenknopf, dann Befehl antippen (Spiel läuft solange langsamer) | 1 bis 4, Q öffnet den Fächer |
| Zwischensequenz | tippen, Entscheidungen antippen | Leertaste |
| Pause | – | P oder Esc |
| Ton und Lautstärke | Knopf 音 oben rechts (Titel, Logbuch, Pause) | ebenso |

## Stand

- Akt I vollständig spielbar: Missionen 1 bis 5 (April 1943 bis Februar 1944) mit den Varianten 4b und 5b, Ende mit Cliffhanger; Missionen 6 bis 19 (Akte II bis IV) in Vorbereitung
- Historische Maschinen als 3D-Datenblätter: A6M2 Zero, D3A2, G4M1, F4F-4 Wildcat, F4U-1 Corsair, P-38G Lightning, B-25D Mitchell, F6F-3 Hellcat, TBF Avenger, SB2C Helldiver
- Bewaffnung der A6M2: 2 × 7,7 mm mit je 680 Schuss, 2 × 20 mm mit je 60 Schuss; keine Panzerung, keine selbstdichtenden Tanks
- Zwischensequenzen als Manga-Seiten im Stil japanischer Farbholzschnitte (Indigo, Ocker, Krapprot) mit Entscheidungen; die Geschichte verzweigt nach Sieg, Niederlage und Abschuss wie bei Wing Commander
- Nebenziele mit Folgen für die Geschichte, Funksprüche mit Porträt im Flug
- Gegner fliegen in Rotten nach den Taktiken ihrer Zeit: Wildcats im Thach Weave, Corsairs und Lightnings mit hohen Anflügen und Sturz statt Kurvenkampf; jeder Angriff wird kurz angekündigt (rote Klammer, am Bildrand ein Winkel)
- Flak mit Zeitzünder (dunkle Sprengwolken), Schiffe fahren Zickzack
- Rottenflieger Kōji fliegt selbstständig: deckt Ren, geht an die Bomber, wenn Jäger sie angreifen, bleibt beim Nachzügler und meldet sich knapp per Funk (Ockerwinkel unter seiner Maschine)
- Logbuch mit dem eigenen Weg, Eskorte mit eigenen Bordschützen, Funksprüche im Flug, Nachbesprechung mit historischer Notiz
- Klang vollständig synthetisch, ohne Tondateien: Sakae-Sternmotor aus Zylinderpulsen und Auspuffresonanz, Typ-97-MGs und Typ-99-Kanonen, Flak, Explosionen, Überflüge mit Dopplereffekt, Funkrauschen des Typ-96-Geräts, Umgebung der Manga-Seiten (Brandung, Grillen, Regen, Luftalarm); dazu sparsame Musik mit Koto, Shakuhachi und Taiko, die mit der Gefahr im Flug anschwillt. Regler für Gesamt, Effekte, Musik und Umgebung, Tonprobe aller Klänge
- Drei Schwierigkeitsgrade, Spielstand im Browser

Die frühere Arcade-Fassung (Upgrades, Drohnen, Ultima-Waffen) liegt im Branch `arcade`.

## Entwicklung

Voraussetzung: Node.js 20 oder neuer, keine weiteren Abhängigkeiten.

```sh
npm run build   # baut docs/index.html aus src/
npm test        # Rauchtests ohne Browser
```

Die Module in `src/` werden in Dateinamen-Reihenfolge verkettet und teilen sich einen Gültigkeitsbereich.

| Datei | Inhalt |
| --- | --- |
| `00-core.js` | Canvas, Skalierung, Hilfsfunktionen |
| `01-plane3d.js` | Software-3D-Renderer: Flugzeug- und Schiffsmodelle, Anstriche, Hoheitszeichen, Gelände, Wolken |
| `01-sprites.js` | prozedural gezeichnete Grafiken und Ersatzbilder |
| `01-sprites3d.js` | rendert Flugzeuge, Schiffe und Gelände im Hintergrund (Web Worker) |
| `01-terrain.js` | Gelände: Streifen rendern, mit dem Meer scrollen, Land und Wasser abfragen |
| `02-data.js` | Bordwaffen, Flugzeuge, Gegner, Verbündete, Missionen mit Wellen und historischer Notiz |
| `02-story.js` | Drehbuch der Zwischensequenzen mit Entscheidungen und Verzweigungen |
| `03-state.js` | Spielzustand, Spielstand (localStorage), Missionsende |
| `04-audio.js` | Mischpult (Web Audio): Busse, Ducking beim Funk, Hall, Kompressor; Klangbank aus dem Worker, Abspielen mit Stereo und Entfernung, Schleifen |
| `04-klang.js` | Klangsynthese in reinem JavaScript: Motoren, Waffen, Explosionen, Überflüge, Funk, Umgebungen, Instrumente, Hallraum (läuft im Web Worker) |
| `04-musik.js` | Adaptive Musik im Tonvorrat Miyako-bushi: Koto- und Shakuhachi-Phrasen mit viel Stille, Bordun und Taiko nach Gefahr, kurze Stinger |
| `05-input.js` | Tastatur, Touch, Kanonenknopf |
| `06-manga.js` | Manga-Seiten: Figuren, Hintergründe, Sprechblasen, Entscheidungen, Missionskarten |
| `07-missions.js` | Titel, Logbuch, Missionsstart und -ende |
| `08-guns.js` | Bordwaffen mit Feuerdisziplin, Verband und Bordschützen, Drehbuch-Ereignisse, Funk |
| `08-sig.js` | Handzeichen an den Rottenflieger: Deck mich, Greif mein Ziel an, Schütz die Bomber oder Schiffe, Freie Jagd; kommen nur in Sichtweite an |
| `08-wing.js` | Rottenflieger (Kōji, in 4b und 5b der junge Ersatzmann) mit eigener KI, folgt den Handzeichen: deckt Ren, schützt Bomber und Nachzügler, jagt freie Gegner, zieht Verfolger vor Rens Nase, eigene Munition |
| `09-ai.js` | Gegner-KI: Rotten und Schwärme, Anflüge mit Ankündigung, Vorhalt, Thach Weave, Ausweichen, Rückkehr, Abzug; Flak mit Zeitzünder, Schiffe im Zickzack |
| `09-harbor.js` | Eigene Schiffe und Flak im Hafen, Mitchells im Tiefangriff, Vulkanrauch und Ascheregen (Mission 4); Splitterschutzwall, Tiefangriffe auf Bodenziele, Sturzbomber und das explodierende Munitionsschiff (Mission 5) |
| `09-ton.js` | Tonregie: Motor nach Fluglage und Schaden, Fahrtwind, Startlauf, Rottenflieger, Bomberverband, Überflüge, Geschosse knapp vorbei, Funk, Gefahr für die Musik, Umgebung und Lautmalerei der Manga-Seiten |
| `09-tonp.js` | Ton-Menü: Lautstärkeregler und Tonprobe |
| `09-logic.js` | Spiellogik, Erscheinen der Gegner, Bodenziele, Kollisionen |
| `10-render.js` | Zeichnen, HUD, Nachbesprechung, Spielschleife |
| `index.template.html` | HTML-Gerüst und Styles |

Nach jeder Änderung an `src/` den Build laufen lassen und `docs/index.html` mit committen.

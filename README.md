# Skyward Squadron

Ein vertikaler Top-Down-Flugzeug-Shooter für den Browser, spielbar am Handy (Touch) und am PC (Tastatur).

**Kapitel 1 – Der Aurora-Kern:** Aurora-Archipel, 1944. Die Obsidian-Armada hat den Kristallkern gestohlen, der alle Staffeln antreibt. Als Käpt’n Mara Voss holst du ihn dir zurück: über das Korallenmeer, die Glutküste und die Sturmfront bis zu Admiral Vex.

## Spielen

Die fertige Datei ist `docs/index.html`, einfach im Browser öffnen. Über GitHub Pages (Quelle: Branch `main`, Ordner `/docs`) ist das Spiel auch online spielbar.

| Aktion | Touch | Tastatur |
| --- | --- | --- |
| Fliegen | Finger ziehen | Pfeile oder WASD |
| Schießen | automatisch | automatisch |
| Ultima | Button unten rechts | Leertaste oder B |
| Pause | – | P oder Esc |

## Inhalte

- 3 Stages mit je 3 Schwierigkeitsgraden, Bosse, Zwischensequenzen
- 5 Flugzeuge als gerenderte 3D-Modelle, jedes mit eigener Waffe (Vulkan, Windklinge, Schwarmraketen, Ionenstrahl, Kettenblitz), siehe `design/flugzeuge-und-waffen.md`
- RPG-Kampfwerte: Panzerung (HP), aufladbares Schild, Rüstung, Crit
- Zwei Währungen: Gold (jeder Gegner) für Werte-Upgrades ohne Obergrenze, Kristalle (Minibosse, Bosse) für Flugzeuge, Waffenausbau, Drohnenplätze und Ultima-Waffen
- 4 Drohnen, 15 Ultima-Waffen (3 eigene pro Flugzeug)

## Entwicklung

Voraussetzung: Node.js 20 oder neuer, keine weiteren Abhängigkeiten.

```sh
npm run build   # baut docs/index.html aus src/
npm test        # Rauchtests ohne Browser
```

### Aufbau

Die Module in `src/` werden in Dateinamen-Reihenfolge verkettet und teilen sich einen Gültigkeitsbereich.

| Datei | Inhalt |
| --- | --- |
| `00-core.js` | Canvas, Skalierung, Hilfsfunktionen |
| `01-plane3d.js` | Software-3D-Renderer: Flugzeugmodelle, Lackierung, Licht, Schatten |
| `01-sprites.js` | prozedural gezeichnete Grafiken |
| `01-sprites3d.js` | rendert die 3D-Flugzeuge, Gegner und Bosse im Hintergrund (Web Worker) und zeichnet sie mit Propeller und Lichtern |
| `01-terrain.js` | Gelände: Streifen im Worker rendern, mit dem Meer scrollen, Land und Wasser abfragen |
| `02-data.js` | Waffen, Flugzeuge, Gegner, Werte, Level, Story |
| `03-state.js` | Spielzustand, Spielstand (localStorage) |
| `04-audio.js` | Soundeffekte (Web Audio) |
| `05-input.js` | Tastatur und Touch |
| `06-cutscenes.js` | Zwischensequenzen und Porträts |
| `07-missions.js` | Missionswahl und Schwierigkeitsgrade |
| `08-hangar.js` | Hangar, Drohnen, Ultima-Waffen |
| `08-uicons.js` | Symbole der 15 Ultima-Waffen und der Ultima-Knopf |
| `08-weapons.js` | Verhalten und Grafik der Waffen (Windklinge, Schwarmraketen, Ionenstrahl, Kettenblitz) |
| `09-logic.js` | Spiellogik, Kampf, Kollisionen |
| `10-render.js` | Zeichnen, HUD, Spielschleife |
| `index.template.html` | HTML-Gerüst und Styles |

Nach jeder Änderung an `src/` den Build laufen lassen und `docs/index.html` mit committen.

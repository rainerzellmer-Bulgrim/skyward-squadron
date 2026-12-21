# Hinweise für Claude

- Spieltexte, Kommentare und Commit-Nachrichten auf Deutsch.
- Code liegt in `src/` (Module, verkettet in Dateinamen-Reihenfolge, gemeinsamer Gültigkeitsbereich, keine Imports). `docs/index.html` ist ein Build-Ergebnis: nie von Hand bearbeiten.
- Nach jeder Änderung: `npm run build` und `npm test`, dann `docs/index.html` mitcommitten.
- Neue Inhalte als Daten in `src/02-data.js` anlegen (Bordwaffen `GUNS`, Spielermaschinen `PL`, Gegner `EN`, Verbündete `AL`, Missionen `LEVELS` mit Gelände `terrain`, Drehbuch `script`, Zwischensequenzen `pre`/`post`/`fail` und historischer Notiz `note`), nicht als Sonderfälle in der Logik. Drehbuch-Ereignisse stehen in `MEV` (`src/08-guns.js`). Nebenziele als `objs` an der Mission (kills, protect); ihr Ausgang landet als Wert `m1_n1` usw. in der Geschichte. Spieldesign (Pacing, Missionsbaum, Geschäftsmodell): https://claude.ai/artifact/Week3fhXKkGCypLsDno9a8
- Zwischensequenzen sind Manga-Seiten: Szenen in `SCENES` (`src/02-story.js`, Schreibweise oben in der Datei), gezeichnet von `src/06-manga.js` im Stil Holzschnitt (Indigo, Ocker, Krapprot auf Papier mit Maserung; auch die Flugzeuge in den Seiten). Die Geschichte verzweigt nach Missionsausgang (win, lose, down) und Entscheidungen; Plan der Wege im Tab „Wege und Entscheidungen“ des Story-Dokuments. Nach Änderungen an Figuren oder Bildern die Seiten im Browser ansehen.
- Das Spiel ist die Einzelspieler-Kampagne „Akanezora – Roter Himmel“ (Story-Dokument: https://claude.ai/artifact/3XvFKqresnvNNBnbhJBQ6h). So historisch korrekt wie möglich: echte Flugzeugtypen, Bewaffnung, Munitionsmengen, Anstriche und Hoheitszeichen der jeweiligen Zeit. Keine Upgrades, keine Währungen, keine Fantasie-Waffen (die Arcade-Fassung liegt im Branch `arcade`).
- Reale Personen bleiben im Hintergrund und bekommen keine erfundenen Worte. Die Kriegsflagge mit der aufgehenden Sonne kommt nicht ins Menü und nicht ins Logo. Tokkō wird nicht verklärt.
- Bodenstellungen nur über `terrain.defs` auf Land setzen, nicht über Wellen. Schiffe brauchen freies Wasser (`waterX`).
- Drei Ebenen: Meer mit Inseln (`reef`, `coast`, `storm`), Land (`type: 'land'`) und über den Wolken (`clouds` am Level, Boden mit `par` und `haze`). Level ohne Wasser bekommen `noSea: 1`.
- Flugzeugmodelle sind Datenblätter in `SPECS` (`src/01-plane3d.js`). Nach Änderungen die Modelle rendern und ansehen, nicht nur testen.
- Eigenständiges Spiel im Genre klassischer Flieger-Shooter: keine Namen, Grafiken oder Texte bestehender Spiele übernehmen.
- Stil: ernst und düster, für Erwachsene. Gedeckte Farben, keine knallbunten Gegnergeschosse oder Effekte; Gegner in dunklen, matten Lackierungen. Wir fliegen unter der Wolkendecke: nur Wolkenschatten, keine Wolken.
- Spielstand in `localStorage` unter `sq_save` (Version `v:1`). Änderungen am Format müssen alte Spielstände übernehmen.
- Ziel ist das Handy: Touch-Bedienung, 480×800-Spielfeld, Leistung auf älteren Geräten im Blick behalten.
- Lange Handys zeigen mehr Himmel: sichtbar ist y von `-XT` bis `H+XB` (`src/00-core.js`). Erscheinen, Verschwinden und Flächen danach richten (`full(farbe)` füllt alles), Knöpfe und Texte bleiben in 0 bis 800.

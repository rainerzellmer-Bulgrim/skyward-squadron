# Hinweise für Claude

- Spieltexte, Kommentare und Commit-Nachrichten auf Deutsch.
- Code liegt in `src/` (Module, verkettet in Dateinamen-Reihenfolge, gemeinsamer Gültigkeitsbereich, keine Imports). `docs/index.html` ist ein Build-Ergebnis: nie von Hand bearbeiten.
- Nach jeder Änderung: `npm run build` und `npm test`, dann `docs/index.html` mitcommitten.
- Neue Inhalte als Daten in `src/02-data.js` anlegen (Waffen `WP`/`WST`, Flugzeuge `PL`, Gegner `EN`, Level `LEVELS` mit Gelände `terrain`), nicht als Sonderfälle in der Logik.
- Bodenstellungen nur über `terrain.defs` auf Land setzen, nicht über Wellen. Schiffe brauchen freies Wasser (`waterX`).
- Drei Ebenen: Meer mit Inseln (`reef`, `coast`, `storm`), Land (`type: 'land'`) und über den Wolken (`clouds` am Level, Boden mit `par` und `haze`). Level ohne Wasser bekommen `noSea: 1`.
- Flugzeugmodelle sind Datenblätter in `SPECS` (`src/01-plane3d.js`). Nach Änderungen die Modelle rendern und ansehen, nicht nur testen.
- Eigenständiges Spiel im Genre klassischer Flieger-Shooter: keine Namen, Grafiken oder Texte bestehender Spiele übernehmen.
- Stil: ernst und düster, für Erwachsene. Gedeckte Farben, keine knallbunten Gegnergeschosse oder Effekte; Gegner in dunklen, matten Lackierungen. Wir fliegen unter der Wolkendecke: nur Wolkenschatten, keine Wolken.
- Spielstand in `localStorage` unter `sq_save` (Version `v:1`). Änderungen am Format müssen alte Spielstände übernehmen.
- Ziel ist das Handy: Touch-Bedienung, 480×800-Spielfeld, Leistung auf älteren Geräten im Blick behalten.

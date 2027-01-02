/* ===== ANDROID-APP: Brücke zur nativen Hülle (Capacitor, android/…/MainActivity.java) =====
   Zurück-Taste: erst Menüs schließen, im Flug pausieren, in der Pause weiterfliegen, auf Manga-Seiten und im Logbuch
   zum Titel, in der zweiten Kampagne erst in deren Menü, von dort zur Auswahl; nur in der Auswahl gibt die Funktion false zurück, dann geht die App in den Hintergrund.
   App-Wechsel: Flug pausiert, Ton schweigt; beim Zurückkommen läuft der Ton wieder (die Pause bleibt, bis man tippt). */
function appBack() {
  if (tonOpen) { tonClose(); return true; }
  if (SIGO > 0) { sigClose(); return true; }
  if (st === 'play' || st === 'pause') { pause(); snd('tok', { v: .5 }); return true; }
  if (st === 'k2') { snd('klack'); return K2.buehne.zurueck(); }
  if (st === 'demoende') { if (typeof demoStart === 'function') demoStart(); return true; }
  if (st === 'manga' || st === 'log') { snd('klack'); if (typeof DEMO_M1 !== 'undefined' && DEMO_M1) { if (typeof demoEnde === 'function') demoEnde(); return true; } st = 'title'; return true; }
  if (st === 'title') { snd('klack'); wahlAuf(-1); return true; }
  return st !== 'wahl';
}
function appPause() { if (st === 'play') pause(); if (ac && ac.state === 'running') ac.suspend(); store(); }
function appResume() { if (ac) ac.resume(); } // in der Pause gedämpft (Tiefpass), damit man hört, dass das Spiel wartet
if (typeof window !== 'undefined') Object.assign(window, { appBack, appPause, appResume });

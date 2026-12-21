/* ===== ANDROID-APP: Brücke zur nativen Hülle (Capacitor, android/…/MainActivity.java) =====
   Zurück-Taste: erst Menüs schließen, im Flug pausieren, in der Pause weiterfliegen, auf Manga-Seiten und im Logbuch
   zum Titel; nur im Titel gibt die Funktion false zurück, dann geht die App in den Hintergrund.
   App-Wechsel: Flug pausiert, Ton schweigt; beim Zurückkommen läuft der Ton wieder (die Pause bleibt, bis man tippt). */
function appBack() {
  if (tonOpen) { tonClose(); return true; }
  if (SIGO > 0) { sigClose(); return true; }
  if (st === 'play' || st === 'pause') { pause(); snd('tok', { v: .5 }); return true; }
  if (st === 'manga' || st === 'log') { snd('klack'); st = 'title'; return true; }
  return st !== 'title';
}
function appPause() { if (st === 'play') pause(); if (ac && ac.state === 'running') ac.suspend(); store(); }
function appResume() { if (ac) ac.resume(); } // in der Pause gedämpft (Tiefpass), damit man hört, dass das Spiel wartet
if (typeof window !== 'undefined') Object.assign(window, { appBack, appPause, appResume });

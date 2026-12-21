package io.github.rainerzellmerbulgrim.akanezora;

import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/**
 * Akanezora als App: Vollbild ohne Systemleisten, Bildschirm bleibt an, solange gespielt wird.
 * Zurück-Taste und App-Wechsel gehen an das Spiel (appBack, appPause, appResume in src/00-app.js).
 */
public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        vollbild();
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView w = getBridge() != null ? getBridge().getWebView() : null;
                if (w == null) { finish(); return; }
                // Das Spiel entscheidet: Menü schließen, pausieren, zurück zum Titel; nur im Titel wird die App verlassen
                w.evaluateJavascript("window.appBack?appBack():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
            }
        });
    }

    /** Systemleisten ausblenden; mit einer Wischgeste vom Rand kurz wieder sichtbar */
    private void vollbild() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) vollbild();
    }

    private void js(String s) {
        WebView w = getBridge() != null ? getBridge().getWebView() : null;
        if (w != null) w.evaluateJavascript(s, null);
    }

    @Override
    public void onPause() {
        js("window.appPause&&appPause()");
        super.onPause();
    }

    @Override
    public void onResume() {
        super.onResume();
        js("window.appResume&&appResume()");
    }
}

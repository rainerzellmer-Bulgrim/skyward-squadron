/* ===== TON-MENÜ: Lautstärken und Tonprobe =====
   Knopf 音 in der Auswahl der Kampagne, auf dem Titel, im Logbuch und in der Pause. Vier Regler (Gesamt, Effekte, Musik, Umgebung) in SAVE.snd,
   dazu eine Liste aller Klänge zum Probehören. DOM wie der Kanonenknopf, damit es auf dem Handy gut zu treffen ist. */
const TONP = {
  regler: [['g', 'Gesamt'], ['s', 'Effekte und Motor'], ['m', 'Musik'], ['a', 'Umgebung']],
  probe: [
    ['Motor Sakae (Zero)', 'eng'], ['Fahrtwind', 'wind'], ['Bomberverband', 'drone'], ['Startlauf', 'roll'],
    ['MG Typ 97, 7,7 mm', 'mg77'], ['Kanone Typ 99, 20 mm', 'can20'], ['Gegner: 12,7 mm', 'en50'], ['Leichte Flak 25 mm', 'aa25'], ['Schwere Flak', 'aa5'],
    ['Flakexplosion', 'flak'], ['Treffer am eigenen Rumpf', 'hitP'], ['Treffer am Gegner', 'hitE'], ['Treffer am Schiff', 'hitShip'], ['Geschoss knapp vorbei', 'whiz'],
    ['Explosion klein', 'boomS'], ['Explosion mittel', 'boomM'], ['Explosion groß', 'boomL'], ['Munitionsschiff', 'blast'], ['Wassersäule', 'geysir'], ['Aufschlag am Boden', 'crunch'],
    ['Überflug Sternmotor', 'passR'], ['Überflug P-38', 'passI'], ['Überflug Bomber', 'passB'], ['Fehlzündung', 'puff'], ['Absturz', 'fall'],
    ['Funk an', 'rOn'], ['Funk aus', 'rOff'], ['Luftalarm', 'siren'], ['Ziel erreicht', 'rin'], ['Ziel verfehlt', 'moku'], ['Tempelglocke', 'bonsho'],
    ['Brandung', 'wellen'], ['Nacht', 'nacht'], ['Grillen', 'grille'], ['Nachtigall', 'wander'], ['Dschungel', 'dschungel'], ['Flugfeld', 'flugfeld'], ['Regen', 'regen'], ['Feuer', 'feuer'], ['Vulkan', 'grollen'],
    ['Taiko', 'taiko'], ['Shime-Daiko', 'shime'], ['Koto', 'koto'], ['Shakuhachi', 'shaku'], ['Bordun', 'pad'], ['Bordun, Gefahr', 'padT']
  ]
};
let tonOpen = 0, tonPS = null, tonPi = 0;
const TNB = document.getElementById('ton'), TNP = document.getElementById('tonp');
/* Knopf nur dort, wo nichts anderes oben rechts liegt */
function tonBtn() { if (!TNB) return; const v = st === 'wahl' || st === 'title' || st === 'log' || st === 'pause'; if (TNB.hidden === v) TNB.hidden = !v; TNB.style.marginTop = st === 'pause' ? '44px' : '0'; if (!v && tonOpen) tonClose(); if (tonOpen && tonPend >= 0) tonProbe(tonPend); }
function tonShow() { if (!TNP) return; au(); tonOpen = 1; TNP.hidden = false; snd('tok', { v: .5 }); }
function tonClose() { tonOpen = 0; if (TNP) TNP.hidden = true; if (tonPS) { try { tonPS.stop(); } catch (e) {} tonPS = null; } store(); }
/* Probe spielen; ist der Klang noch nicht gerechnet, vorziehen und spielen, sobald er da ist (tonBtn fragt jedes Bild nach) */
let tonPend = -1;
function tonProbe(i) {
  au(); if (tonPS) { try { tonPS.stop(); } catch (e) {} tonPS = null; }
  const k = TONP.probe[i][1], n = Klang.n(k); tonPend = -1;
  if (!ac || ac.state !== 'running' || !kBuf(k, 0)) { kNeed(k, 1); tonPend = i; return false; }
  tonPS = snd(k, { var: n > 1 ? (Math.random() * n | 0) : 0, x: 240, v: 1 });
  return !!tonPS;
}
{ if (TNB && TNP && TNP.appendChild) {
  const stop = e => { e.stopPropagation && e.stopPropagation(); };
  TNB.addEventListener('pointerdown', e => { stop(e); tonOpen ? tonClose() : tonShow(); });
  for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'click']) TNP.addEventListener(ev, stop);
  const h = document.createElement('h2'); h.textContent = 'Ton'; TNP.appendChild(h);
  for (const [k, n] of TONP.regler) {
    const l = document.createElement('label'), s = document.createElement('input'); l.textContent = n; s.type = 'range'; s.min = 0; s.max = 100; s.value = Math.round(SAVE.snd[k] * 100); s.dataset.k = k;
    s.addEventListener('input', () => { SAVE.snd[k] = s.value / 100; sndVol(); }); s.addEventListener('change', () => { store(); if (k !== 'm' && k !== 'a') snd('klack'); });
    l.appendChild(s); TNP.appendChild(l);
  }
  if (typeof navigator !== 'undefined' && navigator.vibrate) { const l = document.createElement('label'), c = document.createElement('input'); l.className = 'vb'; c.type = 'checkbox'; c.checked = SAVE.vib !== 0; l.textContent = 'Vibration bei Treffern'; c.addEventListener('change', () => { SAVE.vib = c.checked ? 1 : 0; store(); vib(30, 1); }); l.appendChild(c); TNP.appendChild(l); }
  const p = document.createElement('div'); p.className = 'pr'; const sel = document.createElement('select'), b = document.createElement('button');
  TONP.probe.forEach(([n], i) => { const o = document.createElement('option'); o.value = i; o.textContent = n; sel.appendChild(o); });
  sel.addEventListener('change', () => { tonPi = +sel.value; tonProbe(tonPi); }); b.textContent = '▶ Probe'; b.addEventListener('pointerdown', e => { stop(e); tonProbe(+sel.value); });
  p.appendChild(sel); p.appendChild(b); TNP.appendChild(p);
  const z = document.createElement('button'); z.className = 'zu'; z.textContent = 'Schließen'; z.addEventListener('pointerdown', e => { stop(e); tonClose(); }); TNP.appendChild(z);
} }

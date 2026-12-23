/* ===== KAMPAGNE II „BLEIHIMMEL“: ZEIT UND ZUFALL =====
   Der Kern läuft ohne Browser, damit der Simulator (scripts/simulator.mjs) ganze Leben durchspielen kann.
   Datum: immer Text 'JJJJ-MM-TT', so lässt es sich mit < und > vergleichen. Kurz geschrieben auch 'JJJJ' und 'JJJJ-MM'.
   Zeitraum: 'von..bis', ein einzelnes Datum meint genau diesen Tag (oder Monat, oder dieses Jahr). */
const TAG = 864e5;
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const tagNr = d => Math.round(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / TAG);
const ausNr = n => new Date(n * TAG).toISOString().slice(0, 10);
const plusTage = (d, n) => ausNr(tagNr(d) + Math.round(n));
const spaeteres = (a, b) => a > b ? a : b;
function voll(s, ende) {
  if (s.length === 4) return s + (ende ? '-12-31' : '-01-01');
  if (s.length === 7) return ende ? ausNr(Date.UTC(+s.slice(0, 4), +s.slice(5, 7), 0) / TAG) : s + '-01';
  return s;
}
function spanne(s) { const [a, b] = String(s).split('..'); return [voll(a), voll(b ?? a, 1)]; }
const alterAm = (geb, d) => +d.slice(0, 4) - +geb.slice(0, 4) - (d.slice(5) < geb.slice(5) ? 1 : 0);
const datumText = d => `${+d.slice(8)}. ${MONATE[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const monatText = d => `${MONATE[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;

/* Zufall steckt im Leben (L.r), nicht in der Maschine: Ein gespeichertes Leben geht nach dem Laden genauso weiter. */
function zufall(L) {
  L.r = (L.r + 0x6D2B79F5) | 0;
  let t = Math.imul(L.r ^ L.r >>> 15, 1 | L.r);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
const wuerfel = (L, n) => Math.floor(zufall(L) * n);
const tagZwischen = (L, a, b) => { const x = tagNr(a), y = tagNr(b); return ausNr(x + wuerfel(L, Math.max(1, y - x + 1))); };
/* Gewichtet ziehen: [[was, gewicht], …] */
function ziehe(L, liste) {
  const s = liste.reduce((a, [, w]) => a + w, 0); let x = zufall(L) * s;
  for (const [was, w] of liste) if ((x -= w) < 0) return was;
  return liste.at(-1)?.[0];
}

/* ===== MUSIK: sparsam und adaptiv =====
   Tonvorrat Miyako-bushi auf D (D Es G A B). Koto (Saite) und Shakuhachi (Bambusflöte) im Titel und in den Zwischensequenzen,
   viel Stille dazwischen (Ma). Im Flug ein Bordun; je größer die Gefahr (MUS.I, 0..1), desto mehr Taiko und Spannung.
   Ereignisse werden kurz im Voraus geplant (snd mit Verzögerung dl), damit der Takt auch bei schwankender Bildrate hält. */
const MUS = { st: null, mood: null, I: 0, It: 0, nx: 0, bt: 0, ph: [] };
/* Koto-Stufen: [Variante, Tonhöhe] (Varianten D Es G A B D', darüber eine Oktave höher gespielt) */
const KOTO = [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [2, 2], [3, 2], [4, 2]];
function muKoto(i, dl, v = .8) { const [k, r] = KOTO[Math.max(0, Math.min(KOTO.length - 1, i))]; snd('koto', { var: k, r, dl, v: v * muG(), x: 240 + (i - 4.5) * 22 }); } // Saiten leicht über das Stereobild verteilt, wie vor dem Instrument sitzend
/* Taiko-Figuren: je Achtel [Trommel, Stärke, ab Gefahr] */
const TAIKO = [
  [[0, .95, .3], 0, 0, 0, [1, .75, .5], 0, [2, .5, .62], 0],
  [[0, .95, .3], 0, 0, [2, .45, .6], [1, .7, .5], 0, 0, [2, .4, .68]],
  [[0, .95, .3], 0, [2, .45, .62], 0, 0, [1, .7, .5], 0, 0],
  [[0, .9, .3], [0, .5, .66], 0, 0, [1, .8, .45], 0, [1, .55, .6], [2, .45, .7]],
];
const muG = () => MUS.st === 'titel' ? 1.55 : 1;
/* Eine Koto-Phrase: Schritte im Tonvorrat, lang-kurz, endet auf D oder A */
function muPhrase(T0, n, beat) {
  let i = 3 + (Math.random() * 4 | 0), t = 0;
  for (let k = 0; k < n; k++) {
    const last = k === n - 1; if (last) i = Math.random() < .6 ? 5 : 3;
    muKoto(i, T0 + t, .55 + .35 * Math.random()); if (!last && Math.random() < .25) muKoto(i, T0 + t + beat * .18, .35); // Nachschlag wie mit dem Fingernagel
    t += beat * [1, 1, 1.5, .5, 2][Math.random() * 5 | 0]; i += [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0]; i = Math.max(0, Math.min(9, i));
  }
  return t;
}
function muShaku(dl, v = .8) { snd('shaku', { var: Math.random() * 4 | 0, dl, v: v * muG(), x: 200 + 80 * Math.random() }); }
/* Zustand: titel, manga, flug, still */
function muSet(s) { if (s === MUS.st) return; MUS.st = s; MUS.nx = 0; if (s !== 'titel') lpOff('mu:wind', 2); if (s !== 'flug') { lpOff('mu:padT', 3); } if (s === 'still') lpOff('mu:pad', 2); }
/* Stimmung einer Manga-Seite aus den Panel-Angaben */
function muMood(toks) {
  const h = k => toks.includes(k), m = h('trauer') || h('weint') ? 'trauer' : h('explosion') || h('rauch') || h('brennt') || h('schreck') || h('zorn') || h('torpedo') ? 'gefahr'
    : h('abend') || h('sumida') || h('brief') || h('reiher') || h('lächelt') || h('lacht') ? 'sanft' : h('nacht') ? 'nacht' : h('schwarz') ? 'still' : null;
  if (m && m !== MUS.mood) { MUS.mood = m; MUS.nx = 0; }
}
function muStinger(k) {
  if (!ac || !AB) return; const d = .05;
  if (k === 'start') { snd('taiko', { var: 0, dl: d, v: .9 }); muShaku(d + .7, .7); MUS.nx = ac.currentTime + 6; }
  else if (k === 'hinterhalt') { for (let i = 0; i < 9; i++) snd('shime', { var: i % 2, dl: d + i * (.11 - i * .006), v: .4 + i * .06 }); snd('taiko', { var: 0, dl: d + .95, v: 1 }); snd('taiko', { var: 1, dl: d + 1.3, v: .9 }); MUS.It = Math.max(MUS.It, .8); }
  else if (k === 'sieg') { lpOff('mu:padT', 2); [5, 3, 2, 1, 0].forEach((s, i) => muKoto(s, d + .4 + i * .62 + (i === 4 ? .4 : 0), .75)); MUS.nx = ac.currentTime + 8; }
  else if (k === 'niederlage' || k === 'ende') { lpOff('mu:padT', 2); snd('bonsho', { dl: d + .3 }); MUS.nx = ac.currentTime + 10; }
  else if (k === 'abschuss') { lpOff('mu:padT', 1); snd('taiko', { var: 1, dl: d + .2, v: .8 }); MUS.nx = ac.currentTime + 6; }
}
/* In jedem Bild: Bordun nachführen, das nächste Ereignis planen */
function muFrame(dt) {
  if (!ac || !AB) return; const T = ac.currentTime, s = MUS.st;
  MUS.I += (MUS.It - MUS.I) * Math.min(1, dt / (MUS.It > MUS.I ? 1.2 : 6)); const I = MUS.I;
  if (s === 'titel') { lp('mu:pad', 'pad', { v: .8, fade: 2 }); lp('mu:wind', 'wind', { v: .35, r: .8, bus: 'amb', fade: 3 }); }
  else if (s === 'manga') lp('mu:pad', 'pad', { v: MUS.mood === 'still' ? 0 : MUS.mood === 'gefahr' ? .2 : .32, fade: 2.5 });
  else if (s === 'flug') { lp('mu:pad', 'pad', { v: .14 + .3 * I, fade: 2 }); if (I > .5) lp('mu:padT', 'padT', { v: Math.min(.8, (I - .5) * 1.8), fade: 2 }); else lpOff('mu:padT', 3); }
  if (MUS.nx > T + .25) return;
  const at = Math.max(T + .05, MUS.nx) - T;
  if (s === 'titel') { const beat = .7 + .3 * Math.random(); if (Math.random() < .3) { muShaku(at, .7); MUS.nx = T + at + 7 + 5 * Math.random(); } else MUS.nx = T + at + muPhrase(at, 3 + (Math.random() * 4 | 0), beat) + 4 + 6 * Math.random(); }
  else if (s === 'manga') {
    const m = MUS.mood;
    if (m === 'trauer') { muShaku(at, .6); MUS.nx = T + at + 6 + 4 * Math.random(); }
    else if (m === 'sanft') { MUS.nx = T + at + muPhrase(at, 2 + (Math.random() * 3 | 0), .8 + .3 * Math.random()) + 6 + 6 * Math.random(); }
    else if (m === 'gefahr') { snd('taiko', { var: 1, dl: at, v: .55 }); snd('taiko', { var: 2, dl: at + .38, v: .35 }); MUS.nx = T + at + 3.2; }
    else if (m === 'nacht') { muKoto(Math.random() < .5 ? 0 : 3, at, .4); MUS.nx = T + at + 9 + 6 * Math.random(); }
    else MUS.nx = T + 2;
  }
  else if (s === 'flug') {
    // Achtel in Takten zu acht; alle vier Takte wechselt die Taiko-Figur, der vierte Takt endet mit einem Auftakt
    const bpm = 64 + 34 * I, b = 60 / bpm, n = MUS.bt++, k = n % 8, bar = n >> 3, F = TAIKO[(bar >> 2) % TAIKO.length], w = F[k], up = bar % 4 === 3 && k >= 5, hu = 1 + .12 * (Math.random() - .5);
    if (I > .3) {
      if (w && I > w[2]) snd('taiko', { var: w[0], dl: at, v: (w[1] * (.5 + .5 * I)) * hu }); else if (up && I > .5) snd('taiko', { var: 2, dl: at, v: (.2 + .12 * (k - 5)) * hu });
      if (I > .72 && (k % 2 === 1 || up)) snd('shime', { var: k % 4 === 1 ? 0 : 1, dl: at, v: (.25 + 1.4 * (I - .72)) * hu });
    } else if (I < .2 && T > (MUS.ru || 0)) { if (MUS.ru) muShaku(at, .42); MUS.ru = T + 18 + 16 * Math.random(); } // ruhige Strecke: selten ein Ton der Shakuhachi über dem Motor
    MUS.nx = T + at + b / 2;
  }
  else MUS.nx = T + 1;
}

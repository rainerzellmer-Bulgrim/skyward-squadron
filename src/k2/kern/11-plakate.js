/* ===== PLAKATE: eines je Akt, dazu das Titelbild =====
   Oben steht, was damals an den Wänden hing. Echte Losungen der Zeit: II „Gold gab ich für Eisen“ (ab 1914), IV „Das ist der Weg zum Frieden“
   (Kriegsanleihe, um 1917), V „Schützt eure Heimat“ (Freikorps, 1919), VII der Satz Görings vom Volk von Fliegern, IX, X, XI Plakate des Zweiten
   Weltkriegs, XII Mauerparole 1945, XIII alliiertes Plakat 1945. Gezeichnet sind alle neu, keines ist nachgezeichnet. Erfunden sind I, III, VI und VIII.
   Unter dem Riss liegt die Kohlezeichnung. Akt I hat keinen Riss: Da ist noch alles heil. */
const { gothic: LG_, jost: JO_, fraktur: FR_ } = SCHRIFT;
const T_ = (k, s, x, y, px, f, o) => druckText(k, s, x, y, px, f, o);
const TAUBE = 'M-9,-118 C-6,-132 6,-132 9,-118 L11,-64 C60,-84 122,-88 176,-66 C206,-52 226,-26 232,8 C206,-6 186,-8 168,-2 C120,-20 60,-18 12,2 L8,96 C28,104 46,122 54,150 C36,142 18,140 0,152 C-18,140 -36,142 -54,150 C-46,122 -28,104 -8,96 L-12,2 C-60,-18 -120,-20 -168,-2 C-186,-8 -206,-6 -232,8 C-226,-26 -206,-52 -176,-66 C-122,-88 -60,-84 -11,-64 Z';
const TIEFDECKER = 'M0,-62 C7,-58 9,-44 9,-30 L104,-10 C112,-8 112,4 104,4 L9,12 L6,64 L34,74 L34,82 L0,80 L-34,82 L-34,74 L-6,64 L-9,12 L-104,4 C-112,4 -112,-8 -104,-10 L-9,-30 C-9,-44 -7,-58 0,-62 Z';
const BOMBER = 'M0,-86 C9,-80 11,-60 11,-40 L30,-38 L30,-58 C30,-64 44,-64 44,-58 L45,-33 L150,-12 C166,-6 166,6 150,10 L44,16 L12,20 L9,84 C26,86 48,92 52,102 C44,112 20,110 0,108 C-20,110 -44,112 -52,102 C-48,92 -26,86 -9,84 L-12,20 L-44,16 L-150,10 C-166,6 -166,-6 -150,-12 L-45,-33 L-44,-58 C-44,-64 -30,-64 -30,-58 L-30,-38 L-11,-40 C-11,-60 -9,-80 0,-86 Z';
const setz = (k, x, y, w, s, f) => { k.save(); k.translate(x, y); k.rotate(w); k.scale(s, s); f(k); k.restore(); };
const pfad = (d, x, y, w = 0, s = 1) => k => setz(k, x, y, w, s, k => fl(k, d));
const kasten = (x, y, w, h) => k => k.fillRect(x, y, w, h);
/* weicher Fleck ohne Filter (den kennen nicht alle Handys) */
const fleck = (k, x, y, rx, ry, a) => { k.save(); k.translate(x, y); k.scale(1, ry / rx); k.fillStyle = rgr(k, 0, 0, 0, rx, [0, a], [.55, a * .7], [1, 0]); k.fillRect(-rx, -rx, rx * 2, rx * 2); k.restore(); };
const streif = (k, x, y, w, h, a) => { k.fillStyle = lgr(k, 0, y, 0, y + h, [0, 0], [.35, a], [.65, a], [1, 0]); k.fillRect(x, y, w, h); };
/* Grundton jeder Kohlezeichnung: Himmel verwischt, Boden schraffiert */
const dunst = (y0, y1, a = .7) => ['#8b847a', k => streif(k, 0, y0 - 24, 480, y1 - y0 + 48, a), { weich: .36 }];
const boden = y => ['#2a2621', k => { k.fillStyle = lgr(k, 0, y - 26, 0, y + 10, [0, 0], [1, 1]); k.fillRect(0, y - 26, 480, 830 - y); }, { weich: .3, wob: 2.5 }];
const KOHLE = '#171512', UNTEN = [[-26, 560], [60, 536], [130, 548], [200, 520], [270, 528], [340, 498], [410, 506], [506, 470], [506, 832], [-26, 832]];
const mensch = (k, x, y, s, hut) => setz(k, x, y, 0, s, k => { k.beginPath(); k.arc(0, -86, 9, 0, 7); k.fill(); if (hut) { k.fillRect(-14, -94, 28, 4); k.fillRect(-8, -104, 16, 11); } fl(k, 'M-15,0 L-17,-50 C-18,-70 -10,-76 0,-76 C10,-76 18,-70 17,-50 L15,0 Z'); });

const dreidecker = teil => k => setz(k, 236, 232, -.3, 1, k => {
  if (teil === 'rot') { fl(k, 'M-176,-66 L176,-66 C184,-64 184,-54 176,-52 L-176,-52 C-184,-54 -184,-64 -176,-66 Z M-160,-20 L160,-20 C168,-18 168,-8 160,-6 L-160,-6 C-168,-8 -168,-18 -160,-20 Z M-150,28 L150,28 C158,30 158,40 150,42 L-150,42 C-158,40 -158,30 -150,28 Z'); k.beginPath(); k.arc(0, 6, 34, 0, 7); k.fill(); k.fillRect(-62, 84, 124, 8); }
  if (teil === 'dunkel') { k.fillStyle = lgr(k, 0, -66, 0, -50, [0, 0], [1, 1]); k.fillRect(-178, -66, 356, 14); k.fillStyle = lgr(k, 0, -20, 0, -4, [0, .1], [1, 1]); k.fillRect(-162, -20, 324, 14); k.fillStyle = lgr(k, 0, 28, 0, 44, [0, .1], [1, 1]); k.fillRect(-152, 28, 304, 14); k.fillStyle = '#fff';
    st_(k, 'M-120,-54 L-116,30 M120,-54 L116,30 M-34,-54 L-26,-20 M34,-54 L26,-20', 4.5); k.beginPath(); k.arc(0, 8, 24, 0, 7); k.fill(); st_(k, 'M-30,40 L-46,84 M30,40 L46,84', 4); k.beginPath(); k.ellipse(-62, 92, 7, 17, 0, 0, 7); k.ellipse(62, 92, 7, 17, 0, 0, 7); k.fill(); k.fillStyle = rgr(k, -6, 0, 18, 36, [0, 0], [1, .9]); k.beginPath(); k.arc(0, 6, 34, 0, 7); k.fill(); }
  if (teil === 'prop') { k.globalAlpha = .5; k.beginPath(); k.ellipse(0, 8, 74, 74, 0, 0, 7); k.lineWidth = 2; k.stroke(); k.globalAlpha = .9; k.rotate(.9); fl(k, 'M-72,-5 C-40,-10 -12,-4 0,-4 C12,-4 40,2 72,-3 L72,5 C40,12 12,4 0,4 C-12,4 -40,0 -72,5 Z'); }
});
const kopf = f => k => setz(k, 66, 120, -.2, 1.46, f);
const GESICHT = 'M112,58 C120,72 124,82 122,92 C120,98 120,102 123,107 L147,139 C150,146 144,151 133,151 C130,154 130,158 133,161 C141,164 142,170 135,172 C133,174 133,176 135,178 C141,181 140,188 132,190 C127,193 127,198 131,204 C136,216 130,227 114,228 C98,229 80,220 66,206 L70,300 L-40,300 L-30,150 Z';
const HELM = 'M120,62 C114,18 74,-6 30,0 C-22,8 -50,56 -44,110 C-40,152 -24,178 2,194 C20,204 48,210 66,202 C76,186 80,164 76,142 C74,118 82,98 98,86 C110,78 118,72 120,62 Z';
const KRAGEN = 'M-120,330 C-96,262 -60,222 -34,196 C-10,214 40,236 72,226 C96,236 112,254 122,280 L150,420 L-150,420 Z';
/* Fahne am Mast, wie sie 1936 auf jedem Flugplatz hing */
const wehen = x => Math.sin((x - 338) / 134 * 5.2) * 6 - (x - 338) * .05;
const TUCH = () => { const p = new Path2D(); p.moveTo(338, 240 + wehen(338)); for (let x = 342; x <= 476; x += 4) p.lineTo(x, 240 + wehen(x)); for (let x = 476; x >= 338; x -= 4) p.lineTo(x, 378 + wehen(x)); p.closePath(); return p; };
const aufTuch = f => k => { k.save(); k.translate(407, 309 + wehen(407)); k.transform(1, -.05, 0, 1, 0, 0); f(k); k.restore(); };

const PLAKATE = {
  0: { // Titelbild: Die Taube von 1911 wirft den Schatten eines Bombers
    papier: '#cfc8b6', steine: [
      ['#565e61', k => { k.fillStyle = lgr(k, 0, 0, 0, 800, [0, 1], [.45, .8], [.8, .5], [1, .95]); k.fillRect(0, 0, 480, 800); }, { weich: .3 }],
      ['#cbbd97', k => { k.beginPath(); k.arc(240, 330, 158, 0, 7); k.fill(); }, { weich: .3 }],
      ['#1d2325', pfad(BOMBER, 262, 392, -.32, 1.62), { weich: .3, deck: .93 }],
      ['#efe5cc', pfad(TAUBE, 232, 292, -.32, .8), { weich: .28 }],
      ['#7d4a2c', k => setz(k, 232, 292, -.32, .8, k => { for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const x = s * (14 + i * 19), q = Math.sin(i / 8 * 3); st_(k, `M${x},${-70 - q * 9} L${x + s * 3},${-8 - q * 8}`, 1.8); } fl(k, 'M-7,-44 C-7,-62 7,-62 7,-44 L6,86 L-6,86 Z'); k.fillRect(-40, -136, 80, 6); }), { weich: .25 }],
      ['#f0e7d0', k => { T_(k, 'BLEIHIMMEL', 240, 132, 112, LG_, { breite: 376 }); }, { weich: .3 }],
      ['#1d2325', k => { k.fillRect(52, 146, 376, 3); T_(k, 'EUROPA 1910–1945', 240, 171, 21, JO_, { w: 800 }); }, { weich: .3 }]] },
  1: { papier: '#e9dcc0', steine: [
      ['#24443f', kasten(16, 16, 448, 768), { weich: .3 }],
      ['#d99a3a', k => { k.beginPath(); k.arc(240, 300, 168, 0, 7); k.fill(); }, { weich: .3 }],
      ['#0f2622', pfad(TAUBE, 256, 326, -.32), { weich: .3, deck: .9 }],
      ['#f3e8cf', pfad(TAUBE, 240, 300, -.32), { weich: .3 }],
      ['#8a4a26', k => setz(k, 240, 300, -.32, 1, k => { for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const x = s * (14 + i * 19), q = Math.sin(i / 8 * 3); st_(k, `M${x},${-70 - q * 9} L${x + s * 3},${-8 - q * 8}`, 1.5); } st_(k, 'M-174,-46 C-120,-66 -60,-64 0,-50 C60,-64 120,-66 174,-46', 2.4); st_(k, 'M0,100 L0,146 M-4,104 L-28,134 M4,104 L28,134', 1.5); fl(k, 'M-7,-44 C-7,-62 7,-62 7,-44 L6,86 L-6,86 Z'); k.fillRect(-40, -136, 80, 5); }), { weich: .25 }],
      ['#101a18', k => { fl(k, 'M16,640 C120,620 330,618 464,644 L464,700 L16,700 Z');
        fl(k, 'M118,642 L121,560 C117,536 121,512 134,505 C129,499 128,484 133,476 C129,475 126,472 128,469 C136,460 154,460 160,470 L166,473 C163,476 160,477 158,477 C160,488 158,498 154,504 C168,512 172,526 172,544 L186,520 L196,488 C201,482 206,486 204,494 L196,530 L176,566 L172,590 L175,642 L152,642 L148,598 L143,642 Z');
        fl(k, 'M208,644 L210,596 C207,580 210,566 219,561 C215,557 214,547 218,542 C215,541 213,539 215,536 C221,530 234,530 238,537 L243,539 C241,542 239,542 237,542 C238,550 237,556 234,560 C243,565 246,574 246,586 L246,612 L248,644 L234,644 L230,616 L225,644 Z'); }, { weich: .3 }],
      ['#f3e8cf', k => { T_(k, 'JOHANNISTHAL', 240, 752, 64, JO_, { w: 800, breite: 404 }); T_(k, 'FLUGWOCHE', 58, 72, 30, JO_, { w: 800, al: 'left' }); T_(k, '1911', 422, 72, 30, JO_, { w: 800, al: 'right' }); }, { weich: .3 }]] },
  2: { papier: '#ded0ac', steine: [
      ['#1f2b26', kasten(18, 18, 444, 764), { weich: .28 }],
      ['#c0953f', k => { k.lineWidth = 30; k.beginPath(); k.arc(206, 300, 104, 0, 7); k.stroke(); }, { weich: .26 }],
      ['#f0d58c', k => { k.lineWidth = 6; k.beginPath(); k.arc(206, 300, 111, 3.4, 5.2); k.stroke(); }, { weich: .3 }],
      ['#6f7675', k => { k.lineWidth = 30; k.beginPath(); k.arc(288, 372, 104, 0, 7); k.stroke(); }, { weich: .26 }],
      ['#12100e', k => { k.fillStyle = lgr(k, 200, 280, 400, 480, [0, 0], [1, .8]); k.beginPath(); k.arc(288, 372, 120, 0, 7); k.arc(288, 372, 90, 0, 7, true); k.fill(); }],
      ['#e9dcb8', k => { T_(k, 'Gold gab ich', 240, 118, 62, FR_, { w: 700, breite: 372 }); T_(k, 'für Eiſen', 240, 628, 78, FR_, { w: 700, breite: 330 }); T_(k, '1914', 240, 700, 40, FR_, { w: 700 }); }, { weich: .3 }],
      ['#c0953f', k => st_(k, 'M30,30 H450 V770 H30 Z', 3)]],
    riss: { kante: UNTEN, saat: 21, steine: [dunst(520, 640), boden(692), [KOHLE, k => { for (let i = 0; i < 11; i++) { const x = 22 + i * 44 + (i % 3) * 5, y = 660 + (i % 4) * 9, s = .8 + (i % 3) * .14; setz(k, x, y, (i % 5 - 2) * .05, s, k => { k.fillRect(-4, -58, 8, 62); k.fillRect(-19, -44, 38, 7); }); } schraffur(k, 0, 670, 480, 130, -.9, 1, 9, 1.8, .6, 77); }, { weich: .22, wob: 2 }]], spruch: ['Das Eisen kam zurück.', 118, 772, -.03, 31, 'rgba(236,228,210,.95)'] } },
  3: { papier: '#e4d5b4', steine: [
      ['#c9b283', k => { k.fillStyle = lgr(k, 0, 0, 0, 620, [0, .95], [.5, .55], [1, .15]); k.fillRect(18, 18, 444, 640); }],
      ['#f4ead2', k => { k.fillStyle = rgr(k, 250, 420, 20, 210, [0, 1], [.75, .85], [1, 0]); k.fillRect(18, 200, 444, 420); }],
      ['#6c5a34', k => setz(k, 250, 424, 0, 1, k => { for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const a = 1.35 - i * .235; setz(k, s * Math.cos(a) * 74, Math.sin(a) * 74, s > 0 ? a - 1.9 : Math.PI - a + 1.9, 1, k => { k.beginPath(); k.ellipse(0, 0, 15, 5.5, 0, 0, 7); k.fill(); }); } T_(k, '16', 0, 25, 74, LG_); }), { weich: .3, wob: 2 }],
      ['#3c382c', k => { k.fillStyle = lgr(k, 0, 520, 0, 660, [0, 0], [.4, .55], [1, 1]); k.fillRect(18, 520, 444, 144); }],
      ['#a3321f', dreidecker('rot'), { weich: .24 }], ['#2a221b', dreidecker('dunkel'), { weich: .24 }], ['#2a221b', dreidecker('prop')],
      ['#a3321f', kasten(18, 664, 444, 118), { weich: .28 }],
      ['#f1e4c4', k => { T_(k, 'Ritter der Luft', 240, 736, 66, FR_, { w: 700, breite: 396 }); T_(k, 'Zeichnet die Kriegsanleihe!', 240, 768, 23, FR_, { w: 700 }); }, { weich: .3 }],
      ['#2a221b', k => { st_(k, 'M18,18 H462 V782 H18 Z', 4); st_(k, 'M18,664 H462', 4); }]],
    riss: { kante: [[506, 402], [424, 424], [376, 408], [318, 432], [290, 486], [262, 520], [250, 580], [214, 622], [196, 676], [206, 730], [188, 832], [506, 832]], saat: 11, steine: [
      ['#8b847a', k => { streif(k, 0, 356, 480, 128, .8); streif(k, 160, 610, 320, 220, .5); }, { weich: .36 }],
      ['#37332d', k => { k.globalAlpha = .8; fl(k, 'M100,668 C200,640 300,650 480,628 L480,800 L100,800 Z'); }, { weich: .3, wob: 2.5 }],
      [KOHLE, k => { fl(k, 'M226,716 C250,690 300,678 344,680 C390,682 430,694 452,716 C440,730 260,732 226,716 Z');
        fl(k, 'M330,694 C326,650 322,620 330,578 C334,560 334,548 331,536 C322,500 322,468 332,440 C338,428 350,428 354,442 C362,474 360,506 352,536 C349,548 350,560 354,578 C362,620 358,654 352,694 Z'); k.beginPath(); k.arc(342, 556, 15, 0, 7); k.fill(); setz(k, 342, 520, -.05, 1, k => k.fillRect(-58, -6, 116, 13));
        kohle(k, [[438, 650], [434, 590], [440, 540], [436, 500]], 9, .95, 31, 6); kohle(k, [[436, 560], [456, 536]], 5, .9, 32, 4); kohle(k, [[438, 590], [420, 570]], 4, .9, 33, 4); schraffur(k, 200, 700, 280, 100, -.9, 1, 8, 1.8, .6, 77); }, { weich: .22, wob: 2 }],
      ['#d6cfc1', k => { setz(k, 342, 520, -.05, 1, k => { k.fillRect(-46, -2.4, 92, 1.6); k.fillRect(-46, 1.6, 92, 1.6); }); k.beginPath(); k.arc(342, 556, 5, 0, 7); k.fill(); }, { weich: .2, wob: 1 }]],
      spruch: ['Er wurde neunzehn.', 238, 770, -.04, 30, 'rgba(233,226,212,.95)'] } },
  4: { papier: '#e2d3ad', steine: [
      ['#8f2c1c', kasten(18, 18, 444, 190), { weich: .28 }],
      ['#1f1a16', k => { k.fillRect(18, 214, 444, 8); k.fillRect(18, 530, 444, 8); T_(k, 'Das iſt der Weg', 240, 308, 74, FR_, { w: 700, breite: 404 }); T_(k, 'zum Frieden –', 240, 388, 74, FR_, { w: 700, breite: 370 }); T_(k, 'die Feinde wollen es ſo!', 240, 462, 44, FR_, { w: 700, breite: 400 }); T_(k, 'darum zeichne Kriegsanleihe!', 240, 580, 30, FR_, { w: 700 }); }, { weich: .3 }],
      ['#efe2c0', k => { for (let i = 0; i < 7; i++) setz(k, 72 + i * 56, 118, 0, 1, k => fl(k, 'M-16,60 L-16,-30 C-16,-48 -8,-60 0,-66 C8,-60 16,-48 16,-30 L16,60 Z')); }, { weich: .3 }],
      ['#1f1a16', k => { for (let i = 0; i < 7; i++) k.fillRect(56 + i * 56, 152, 32, 6); }]],
    riss: { kante: UNTEN, saat: 33, steine: [dunst(530, 620), boden(732), [KOHLE, k => { for (let i = 0; i < 10; i++) mensch(k, 26 + i * 48, 722 + (i % 3) * 5, .88 + (i * 7 % 5) * .06, i % 3 === 1); k.globalAlpha = .9; k.fillRect(440, 560, 40, 160); schraffur(k, 0, 716, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }]], spruch: ['Und Rüben, Rüben, Rüben.', 86, 778, -.02, 31, 'rgba(236,228,210,.95)'] } },
  5: { papier: '#e6dabc', steine: [
      ['#b23a22', k => fl(k, 'M0,0 H480 V240 L330,330 L300,220 L190,420 L150,290 L0,470 Z'), { weich: .24 }],
      ['#1c1917', k => fl(k, 'M480,300 L350,372 L322,292 L214,500 L166,372 L0,560 V640 L190,470 L228,590 L330,400 L372,470 L480,392 Z'), { weich: .24 }],
      ['#efe5cb', k => { T_(k, 'SCHÜTZT', 240, 128, 124, LG_, { breite: 420 }); T_(k, 'EURE HEIMAT', 34, 196, 50, LG_, { al: 'left' }); }, { weich: .28 }],
      ['#1c1917', k => { T_(k, 'Tretet ein', 456, 640, 34, FR_, { w: 700, al: 'right' }); T_(k, 'in das Freikorps!', 456, 680, 34, FR_, { w: 700, al: 'right' }); }, { weich: .3 }]],
    riss: { kante: UNTEN, saat: 45, steine: [dunst(500, 600), boden(728), [KOHLE, k => { fl(k, 'M0,520 L70,540 L96,690 L0,740 Z M480,480 L402,520 L372,690 L480,740 Z'); const r = wuerfler(5); for (let i = 0; i < 46; i++) setz(k, 90 + r() * 290, 668 + r() * 46, r() * 3, .7 + r() * .8, k => k.fillRect(-9, -6, 18, 12)); kohle(k, [[120, 700], [210, 634], [330, 690]], 7, .9, 6, 5); mensch(k, 196, 676, .5); mensch(k, 292, 684, .5, 1); kohle(k, [[186, 646], [160, 640]], 3, .95, 7, 4); kohle(k, [[300, 654], [326, 648]], 3, .95, 8, 4); schraffur(k, 0, 716, 480, 90, -.7, 1, 8, 1.8, .55, 14); }, { weich: .22, wob: 2 }],
      ['#cfc8b8', k => { for (const [x, y] of [[18, 566], [46, 576], [18, 616], [46, 622], [420, 560], [450, 548], [420, 606], [450, 598]]) k.fillRect(x, y, 14, 22); }, { weich: .3, wob: 3 }]], spruch: ['Sie schossen in der eigenen Straße.', 58, 780, -.02, 28, 'rgba(236,228,210,.95)'] } },
  6: { papier: '#e8dfc6', steine: [
      ['#1f4a63', kasten(0, 0, 480, 640), { weich: .28 }],
      ['#4f8496', k => { for (let i = 0; i < 6; i++) { k.lineWidth = 20; k.globalAlpha = 1 - i * .12; k.beginPath(); k.arc(-30, 660, 150 + i * 78, -1.75, .1); k.stroke(); } }, { weich: .26 }],
      ['#0f2733', pfad(BOMBER, 296, 292, .8, 1.32), { weich: .28, deck: .8 }],
      ['#efe6cd', pfad(BOMBER, 276, 262, .8, 1.32), { weich: .26 }],
      ['#c9702f', k => setz(k, 276, 262, .8, 1.32, k => { k.fillRect(-150, -4, 90, 6); k.fillRect(60, -4, 90, 6); k.fillRect(-4, 30, 8, 60); }), { weich: .26 }],
      ['#efe6cd', k => { T_(k, 'LUFT HANSA', 240, 100, 90, LG_, { breite: 428 }); }, { weich: .28 }],
      ['#1f4a63', k => { T_(k, 'BERLIN · LONDON · PARIS', 240, 700, 30, JO_, { w: 800, breite: 420 }); T_(k, '1926', 240, 752, 42, JO_, { w: 800 }); }, { weich: .28 }]],
    riss: { kante: UNTEN, saat: 51, steine: [dunst(540, 640), boden(722), [KOHLE, k => { fl(k, 'M250,690 L250,628 C290,596 400,596 440,628 L440,690 Z'); for (let i = 0; i < 9; i++) { const x = 20 + i * 24; kohle(k, [[x, 700], [x + 3, 620], [x - 2, 548]], 4, .9, i + 1, 4); kohle(k, [[x, 610], [x + 12, 594]], 2, .8, i + 40, 3); } mensch(k, 226, 706, .56); schraffur(k, 0, 696, 480, 110, 1.4, 1, 9, 1.8, .6, 14); }, { weich: .22, wob: 2 }],
      ['#d6cfc1', k => { k.fillRect(272, 640, 146, 48); }, { weich: .3 }], [KOHLE, k => { setz(k, 345, 664, 0, .5, k => fl(k, 'M-120,-6 H120 V4 H-120 Z M-10,-14 H10 V26 H-10 Z')); }]], spruch: ['In Lipezk trägt niemand Uniform.', 62, 778, -.02, 30, 'rgba(236,228,210,.95)'] } },
  7: { papier: '#dfd2ae', steine: [
      ['#7f9aa0', k => { k.fillStyle = lgr(k, 0, 0, 0, 560, [0, 1], [1, .25]); k.fillRect(0, 0, 480, 600); }, { weich: .3 }],
      ['#f0e6ca', k => { for (const [x, y, r] of [[120, 250, 60], [180, 230, 76], [250, 256, 58], [390, 400, 50], [440, 390, 60]]) { k.beginPath(); k.ellipse(x, y, r, r * .55, 0, 0, 7); k.fill(); } }, { weich: .32 }],
      ['#3d2c1f', k => setz(k, 262, 200, -.16, 1, k => { fl(k, 'M-216,-8 C-120,-20 120,-20 216,-8 C222,-4 222,2 214,2 L-214,2 C-222,2 -222,-4 -216,-8 Z'); fl(k, 'M-20,4 C-10,-2 30,-2 44,6 L150,16 L156,-12 L164,-12 L164,22 L40,22 C20,30 -20,24 -20,4 Z'); }), { weich: .26 }],
      ['#5d6b3a', k => fl(k, 'M0,560 C120,470 260,470 480,570 L480,640 L0,640 Z'), { weich: .28 }],
      ['#231c16', k => { for (const [x, y] of [[70, 552], [110, 538], [150, 527], [196, 519]]) mensch(k, x, y, .62); st_(k, 'M58,522 L230,484 L330,492', 2.4); }, { weich: .26 }],
      ['#7a1f17', kasten(0, 636, 480, 164), { weich: .28 }],
      ['#efe3c4', k => { T_(k, 'DAS DEUTSCHE VOLK MUSS EIN', 240, 678, 30, LG_, { breite: 424 }); T_(k, 'VOLK VON FLIEGERN', 240, 738, 62, LG_, { breite: 424 }); T_(k, 'WERDEN', 240, 780, 40, LG_, { breite: 160 }); }, { weich: .28 }]],
    riss: { kante: [[-26, 420], [70, 440], [150, 430], [210, 480], [232, 560], [280, 610], [290, 700], [318, 832], [-26, 832]], von: [0, 800], saat: 61, steine: [dunst(430, 560), [KOHLE, k => { fl(k, 'M26,800 V500 H150 V800 Z'); schraffur(k, 0, 470, 152, 330, .1, 1, 8, 2, .55, 3); }, { weich: .24, wob: 2 }], ['#d6cfc1', k => fl(k, 'M44,800 V520 H132 V800 Z'), { weich: .3 }], [KOHLE, k => { mensch(k, 72, 772, 1.5, 1); mensch(k, 108, 776, 1.4, 1); }, { weich: .22, wob: 2 }]], spruch: ['Es gibt|noch eine|Liste.', 162, 664, -.05, 31, 'rgba(25,22,18,.95)'] } },
  8: { papier: '#dccfae', steine: [
      ['#8fa3a6', k => { k.fillStyle = lgr(k, 0, 0, 0, 560, [0, 1], [.55, .75], [1, .2]); k.fillRect(0, 0, 480, 800); }],
      ['#e9dfc4', k => { for (let i = 0; i < 9; i++) { const a = -2.55 + i * .24; k.beginPath(); k.moveTo(60, 640); k.lineTo(60 + Math.cos(a) * 1100, 640 + Math.sin(a) * 1100); k.lineTo(60 + Math.cos(a + .1) * 1100, 640 + Math.sin(a + .1) * 1100); k.closePath(); k.globalAlpha = .6; k.fill(); } }, { weich: .26 }],
      ['#33414a', k => { for (const [x, y, s] of [[404, 82, .62], [318, 56, .44], [452, 164, .42]]) setz(k, x, y, .42, s, k => fl(k, TIEFDECKER)); }, { weich: .24 }],
      ['#8d1f16', k => k.fill(TUCH()), { weich: .28 }],
      ['#efe3c4', aufTuch(k => { k.beginPath(); k.arc(0, 0, 46, 0, 7); k.fill(); }), { weich: .26 }],
      ['#1d1a17', aufTuch(k => { k.rotate(Math.PI / 4); const u = 11.4; for (const [x, y, w, h] of [[-.5, -2.5, 1, 5], [-2.5, -.5, 5, 1], [.4, -2.5, 2.1, 1], [1.5, .4, 1, 2.1], [-2.5, 1.5, 2.1, 1], [-2.5, -2.5, 1, 2.1]]) k.fillRect(x * u, y * u, w * u, h * u); }), { weich: .24, wob: 1.2 }],
      ['#2c1210', k => { k.save(); k.clip(TUCH()); for (const [x, a] of [[362, .4], [446, .5]]) { k.fillStyle = lgr(k, x - 20, 0, x + 20, 0, [0, 0], [.5, a], [1, 0]); k.fillRect(x - 20, 220, 40, 190); } k.restore(); k.fillRect(333, 226, 5, 250); }, { weich: .3 }],
      ['#d8b98c', kopf(k => fl(k, GESICHT)), { weich: .3 }],
      ['#8a5b3a', kopf(k => { k.save(); k.clip(new Path2D(GESICHT)); k.fillStyle = lgr(k, 60, 120, 122, 150, [0, 1], [.55, .7], [1, 0]); k.fillRect(-60, 40, 190, 260); k.fillStyle = lgr(k, 100, 226, 100, 186, [0, 1], [1, 0]); k.fillRect(40, 180, 100, 120); k.fillStyle = '#fff'; fl(k, 'M100,96 C108,92 116,94 121,98 L119,106 C112,102 106,102 100,104 Z M122,140 C128,146 136,148 144,149 L132,153 C126,152 122,146 122,140 Z M112,172 L135,173 L134,178 L116,178 Z'); k.restore(); }), { weich: .26 }],
      ['#2c2119', kopf(k => { fl(k, 'M102,100 C108,97 115,98 119,102 L112,106 C108,107 104,105 102,100 Z'); st_(k, 'M98,91 C106,86 116,87 122,92', 3.4); st_(k, 'M116,175 L134,175', 1.8); k.save(); k.clip(new Path2D(GESICHT)); k.fillStyle = lgr(k, 70, 236, 86, 206, [0, 1], [1, 0]); k.fillRect(30, 196, 110, 110); k.restore(); }), { weich: .24 }],
      ['#6b4a30', kopf(k => { fl(k, KRAGEN); fl(k, HELM); }), { weich: .28 }],
      ['#2c2119', kopf(k => { k.save(); k.clip(new Path2D(HELM)); k.fillStyle = lgr(k, -50, 120, 70, 30, [0, 1], [.5, .72], [1, .05]); k.fillRect(-60, -20, 200, 240); k.restore(); k.fillStyle = '#fff'; st_(k, HELM, 2.4); st_(k, 'M30,0 C24,60 26,130 44,204', 2.2); st_(k, 'M66,202 C84,220 100,230 118,226', 5); k.beginPath(); k.arc(28, 140, 21, 0, 7); k.fill();
        k.save(); k.clip(new Path2D(KRAGEN)); k.fillStyle = lgr(k, -120, 300, 120, 260, [0, 1], [.6, .75], [1, .2]); k.fillRect(-160, 180, 330, 260); k.restore(); k.fillStyle = '#fff'; st_(k, 'M-34,196 C-10,214 40,236 72,226', 4); st_(k, 'M20,238 C26,290 22,340 10,400', 4); fl(k, 'M84,20 C96,10 122,22 130,44 C134,56 126,66 116,62 C100,58 82,40 84,20 Z'); st_(k, 'M86,26 C50,20 -10,30 -42,84', 8); }), { weich: .24 }],
      ['#c79a62', kopf(k => { st_(k, 'M36,6 C70,4 98,22 110,52', 5); k.beginPath(); k.arc(28, 140, 13, 0, 7); k.fill(); st_(k, 'M44,232 C70,238 96,244 114,278', 5); }), { weich: .2 }],
      ['#dfe6e2', kopf(k => fl(k, 'M96,26 C106,24 120,34 123,46 C124,54 116,54 110,50 C102,44 94,34 96,26 Z')), { weich: .24 }],
      ['#7a1f17', kasten(0, 690, 480, 110), { weich: .3 }],
      ['#efe3c4', k => T_(k, 'UNSER IST DER HIMMEL', 240, 768, 86, LG_, { breite: 430 }), { weich: .3 }]],
    riss: { kante: [[-26, 560], [54, 534], [116, 520], [180, 482], [250, 470], [318, 440], [392, 436], [506, 396], [506, 650], [430, 664], [380, 700], [340, 724], [330, 790], [240, 800], [150, 792], [128, 730], [70, 712], [-26, 700]], von: [480, 500], saat: 23, steine: [
      ['#7b746b', k => { streif(k, 0, 280, 480, 220, .75); fleck(k, 330, 400, 200, 120, .6); fleck(k, 90, 430, 160, 110, .6); }, { weich: .35 }],
      ['#2b2824', k => { k.globalAlpha = .85; fl(k, 'M0,440 L44,452 L58,470 L96,462 L112,486 L112,640 L0,690 Z M480,410 L436,430 L420,456 L388,452 L372,480 L352,482 L352,632 L480,690 Z'); }, { weich: .26, wob: 2.4 }],
      ['#d6cfc1', k => { k.globalAlpha = .75; for (const [x, y, w, h] of [[16, 500, 20, 34], [56, 508, 18, 32], [88, 514, 14, 28], [18, 570, 20, 40], [58, 574, 18, 36], [376, 514, 14, 28], [404, 504, 18, 32], [440, 494, 22, 36], [404, 570, 18, 36], [440, 566, 24, 40]]) k.fillRect(x, y, w, h); }, { weich: .3, wob: 3 }],
      ['#191714', k => { schraffur(k, 0, 440, 112, 250, .12, 1, 6, 2, .75, 5); schraffur(k, 352, 420, 128, 270, -.12, 1, 6, 2, .75, 6); kohle(k, [[112, 480], [112, 640], [0, 694]], 4, .9, 7, 5); kohle(k, [[352, 478], [352, 632], [480, 694]], 4, .9, 8, 5);
        for (let i = 0; i < 16; i++) { const r = wuerfler(100 + i), x = 110 + r() * 260, y = 628 + r() * 50; kohle(k, [[x, y], [x + 20 + r() * 50, y - 14 + r() * 26]], 3, .7, 200 + i, 3); } k.globalAlpha = .97;
        fl(k, 'M226,770 L222,690 C216,672 218,646 230,634 C224,628 222,614 228,606 C236,596 252,598 256,608 C260,618 257,628 251,634 C264,642 268,660 268,676 L276,770 Z M184,772 L184,722 C182,710 186,700 194,697 C190,692 190,682 196,678 C204,674 212,680 211,688 C210,694 208,697 205,699 C212,704 214,714 213,724 L216,772 Z M288,772 L286,732 C284,720 288,712 295,709 C291,704 292,696 297,693 C304,690 310,696 309,702 C308,707 306,709 304,711 C310,716 312,724 311,734 L314,772 Z');
        k.globalAlpha = 1; kohle(k, [[224, 668], [212, 690], [208, 706]], 6, .95, 12, 5); kohle(k, [[268, 672], [282, 698], [292, 716]], 6, .95, 13, 5); for (const [x, y] of [[206, 520], [242, 506], [278, 520]]) { kohle(k, [[x - 13, y + 2], [x, y], [x + 13, y + 2]], 3, .95, x, 4); kohle(k, [[x, y - 6], [x, y + 9]], 2.4, .95, x + 1, 3); } }, { weich: .22, wob: 2 }]],
      spruch: ['Es war Montag. Markttag.', 119, 584, -.04, 24] } },
  9: { papier: '#e0c14a', steine: [
      ['#d9b431', kasten(0, 0, 480, 800), { weich: .3 }],
      ['#15130f', k => { k.beginPath(); k.arc(240, 300, 118, 0, 7); k.fill(); fl(k, 'M196,380 L284,380 L322,586 L158,586 Z'); }, { weich: .26 }],
      ['#e9dfc2', k => { fl(k, 'M142,300 C190,246 290,246 338,300 C290,350 190,350 142,300 Z'); }, { weich: .26 }],
      ['#51616a', k => { k.beginPath(); k.arc(246, 298, 34, 0, 7); k.fill(); }, { weich: .24 }], ['#15130f', k => { k.beginPath(); k.arc(246, 298, 16, 0, 7); k.fill(); st_(k, 'M142,300 C190,240 290,240 338,300', 6); }],
      ['#a3281a', k => T_(k, 'FEIND', 240, 142, 150, LG_, { breite: 410 }), { weich: .28 }], ['#15130f', k => T_(k, 'HÖRT MIT!', 240, 724, 118, LG_, { breite: 410 }), { weich: .28 }]],
    riss: { kante: UNTEN, saat: 71, steine: [dunst(500, 640), boden(732), [KOHLE, k => { for (let i = 0; i < 8; i++) kohle(k, [[60 + i * 34, 720 - i * 22], [94 + i * 34, 720 - i * 22], [94 + i * 34, 698 - i * 22]], 5, .95, i + 3, 5); kohle(k, [[50, 640], [330, 470]], 6, .9, 20, 5); for (let i = 0; i < 8; i++) kohle(k, [[66 + i * 34, 716 - i * 22], [66 + i * 34, 632 - i * 21]], 2.4, .85, i + 30, 3); k.fillRect(356, 520, 82, 200); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }], ['#d6cfc1', k => fl(k, 'M424,524 L436,520 L436,716 L424,712 Z'), { weich: .3 }]], spruch: ['Die Nachbarin auch.', 118, 780, -.02, 32, 'rgba(236,228,210,.95)'] } },
  10: { papier: '#ddd0b0', steine: [
      ['#b9a680', k => { k.fillStyle = lgr(k, 0, 0, 0, 600, [0, .2], [1, .9]); k.fillRect(0, 0, 480, 620); }],
      ['#23262a', k => { fl(k, 'M480,120 L330,150 C300,156 286,176 286,206 L280,470 L480,470 Z'); k.beginPath(); k.arc(330, 300, 92, 0, 7); k.fill(); k.fillRect(236, 470, 244, 36); }, { weich: .26 }],
      ['#8f2c1c', k => { for (const [x, y, r] of [[330, 508, 78], [150, 548, 38]]) { k.lineWidth = r * .24; k.beginPath(); k.arc(x, y, r, 0, 7); k.stroke(); k.lineWidth = r * .1; for (let i = 0; i < 6; i++) { k.beginPath(); k.moveTo(x, y); k.lineTo(x + Math.cos(i * 1.047) * r, y + Math.sin(i * 1.047) * r); k.stroke(); } k.beginPath(); k.arc(x, y, r * .26, 0, 7); k.fill(); } }, { weich: .24 }],
      ['#d8cba6', k => { k.beginPath(); k.arc(330, 300, 62, 0, 7); k.lineWidth = 6; k.stroke(); st_(k, 'M160,548 L330,540', 10); k.fillRect(250, 192, 30, 22); }, { weich: .26 }],
      ['#f0e7cf', k => { for (const [x, y, r] of [[350, 90, 50], [290, 70, 60], [210, 76, 66], [120, 60, 60], [40, 80, 60]]) { k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); } }, { weich: .34 }],
      ['#23262a', kasten(0, 588, 480, 212), { weich: .28 }],
      ['#efe3c4', k => { T_(k, 'RÄDER MÜSSEN ROLLEN', 240, 668, 60, LG_, { breite: 424 }); T_(k, 'FÜR DEN SIEG!', 240, 752, 80, LG_, { breite: 424 }); }, { weich: .28 }]],
    riss: { kante: [[-26, 468], [70, 450], [150, 470], [220, 440], [300, 452], [370, 420], [506, 430], [506, 832], [-26, 832]], saat: 81, steine: [dunst(440, 560, .6), boden(712), [KOHLE, k => { k.fillRect(40, 520, 400, 150); k.fillRect(20, 670, 440, 14); for (const x of [90, 150, 330, 390]) { k.beginPath(); k.arc(x, 694, 20, 0, 7); k.fill(); } schraffur(k, 0, 706, 480, 100, 1.6, 1, 9, 1.8, .6, 14); }, { weich: .24, wob: 2 }],
      ['#8b847a', k => { for (let i = 0; i < 24; i++) k.fillRect(46 + i * 17, 526, 1.6, 138); }, { weich: .3 }], ['#d6cfc1', k => { k.fillRect(66, 536, 46, 26); k.fillRect(368, 536, 46, 26); st_(k, 'M190,522 V668 M290,522 V668', 2); }, { weich: .28 }], [KOHLE, k => { for (const x of [66, 368]) for (let i = 0; i < 5; i++) kohle(k, [[x + 4 + i * 10, 534], [x + 4 + i * 10, 564]], 2, .95, i + x, 3); }]], spruch: ['Niemand fragt, was in den|Güterwagen ist.', 84, 748, -.02, 31, 'rgba(236,228,210,.97)'] } },
  11: { papier: '#1a1d22', steine: [
      ['#10141a', kasten(0, 0, 480, 800), { weich: .3 }],
      ['#33404d', k => { for (const [x, w] of [[60, -.3], [240, .16], [420, -.12]]) setz(k, x, 620, w, 1, k => fl(k, 'M-6,0 L6,0 L56,-700 L-56,-700 Z')); }, { weich: .34, deck: .7 }],
      ['#07090c', pfad(BOMBER, 240, 220, 0, 1.35), { weich: .26 }],
      ['#07090c', k => fl(k, 'M0,640 V470 H70 V430 H150 V480 H200 V400 L260,360 L320,400 V500 H380 V440 H440 V480 H480 V640 Z'), { weich: .24 }],
      ['#e2b93e', k => { k.fillRect(238, 430, 40, 52); k.globalAlpha = .55; fl(k, 'M238,430 L278,430 L330,330 L186,330 Z'); }, { weich: .3 }], ['#07090c', k => { k.fillRect(256, 430, 4, 52); k.fillRect(238, 454, 40, 4); }],
      ['#e8dfc6', k => { T_(k, 'DER FEIND SIEHT', 240, 632, 56, LG_, { breite: 420 }); T_(k, 'DEIN LICHT!', 240, 706, 78, LG_, { breite: 420 }); }, { weich: .28 }], ['#e2b93e', k => T_(k, 'VERDUNKELN!', 240, 772, 58, LG_, { breite: 330 }), { weich: .28 }]],
    riss: { kante: UNTEN, saat: 91, steine: [dunst(480, 600), boden(730), [KOHLE, k => { k.fillRect(0, 540, 480, 22); for (const x of [70, 240, 410]) k.fillRect(x - 9, 556, 18, 160); for (let i = 0; i < 8; i++) mensch(k, 28 + i * 60 + (i % 2) * 8, 716, .62 + (i * 3 % 4) * .06, i === 2); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); kohle(k, [[150, 540], [166, 500], [152, 470]], 4, .9, 4, 4); }, { weich: .22, wob: 2 }]], spruch: ['Im Keller zählen sie die Sekunden.', 60, 780, -.02, 29, 'rgba(236,228,210,.95)'] } },
  12: { papier: '#6b3b2c', steine: [
      ['#8a4a36', k => { for (let y = 0; y < 34; y++) for (let x = -1; x < 9; x++) k.fillRect(x * 58 + (y % 2) * 29 + 2, y * 24 + 2, 54, 20); }, { weich: .26 }],
      ['#54291f', k => { const r = wuerfler(9); for (let i = 0; i < 70; i++) { const y = r() * 34 | 0, x = (r() * 10 | 0) - 1; k.fillRect(x * 58 + (y % 2) * 29 + 2, y * 24 + 2, 54, 20); } }, { weich: .3, deck: .6 }],
      ['#1c1512', k => { const r = wuerfler(4); for (let i = 0; i < 26; i++) { k.beginPath(); k.ellipse(r() * 480, r() * 520, 5 + r() * 15, 4 + r() * 11, r() * 3, 0, 7); k.fill(); } }, { weich: .3 }],
      ['#ece6d8', k => { k.save(); k.rotate(-.05); T_(k, 'BERLIN', 214, 236, 150, JO_, { w: 800, breite: 390 }); T_(k, 'BLEIBT', 214, 356, 112, JO_, { w: 800, breite: 360 }); T_(k, 'DEUTSCH', 214, 470, 108, JO_, { w: 800, breite: 390 }); for (const [x, y, l] of [[60, 240, 46], [190, 242, 30], [330, 358, 60], [120, 474, 52], [380, 474, 34]]) k.fillRect(x, y, 4, l); k.restore(); }, { weich: .34, wob: 5 }]],
    riss: { kante: UNTEN, saat: 101, steine: [dunst(490, 620), boden(722), [KOHLE, k => { k.fillRect(236, 500, 9, 216); kohle(k, [[240, 512], [286, 500], [312, 512]], 6, .95, 3, 5); k.beginPath(); k.ellipse(314, 524, 13, 17, 0, 0, 7); k.fill(); k.fillRect(150, 640, 76, 46); fl(k, 'M0,560 L60,600 L64,640 L110,660 L110,716 L0,716 Z M480,540 L420,590 L424,650 L380,664 L372,716 L480,716 Z'); fl(k, 'M286,712 C286,698 306,694 322,698 C334,702 334,712 326,714 Z'); schraffur(k, 0, 712, 480, 90, 1, 1, 8, 1.8, .6, 14); }, { weich: .22, wob: 2 }], ['#d6cfc1', k => k.fillRect(156, 646, 64, 34), { weich: .24 }], [KOHLE, k => { for (const y of [653, 662, 671]) kohle(k, [[162, y], [212, y]], 2, .9, y, 3); }]], spruch: ['An den Laternen hängen die,|die nach Hause wollten.', 70, 752, -.02, 30, 'rgba(236,228,210,.97)'] } },
  13: { papier: '#dcd6c8', steine: [
      ['#17171a', kasten(0, 0, 480, 800), { weich: .26 }],
      ['#6d6c69', k => { for (const [x, y, w, h] of [[34, 226, 128, 96], [176, 226, 128, 96], [318, 226, 128, 96], [34, 338, 128, 96], [176, 338, 128, 96], [318, 338, 128, 96]]) k.fillRect(x, y, w, h); }, { weich: .4, deck: .8 }],
      ['#c8402a', k => { T_(k, 'DIESE SCHANDTATEN:', 240, 106, 62, LG_, { breite: 420 }); T_(k, 'EURE SCHULD!', 240, 196, 92, LG_, { breite: 420 }); }, { weich: .28 }],
      ['#dcd6c8', k => { for (let i = 0; i < 9; i++) k.fillRect(34, 460 + i * 15, i % 3 === 2 ? 300 : 412, 3); }, { weich: .3 }]],
    riss: { kante: [[-26, 470], [80, 452], [160, 466], [240, 430], [330, 446], [400, 420], [506, 432], [506, 832], [-26, 832]], saat: 111, papier: '#e8dfc8', steine: [['#221d18', k => { T_(k, 'FRAGEBOGEN', 36, 530, 58, LG_, { al: 'left' }); T_(k, 'Military Government of Germany', 36, 556, 17, JO_, { al: 'left' }); for (let i = 0; i < 5; i++) { k.fillRect(36, 594 + i * 26, 408, 1.4); T_(k, `${i + 1}.`, 36, 588 + i * 26, 15, JO_, { al: 'left' }); } }, { weich: .24, wob: 1 }]], spruch: ['131 Fragen, und keine heißt: Warum?', 40, 760, -.03, 28, 'rgba(39,64,90,.96)'] } },
};

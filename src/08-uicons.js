/* ===== ULTIMA-SYMBOLE: ein eigenes Abzeichen je Ultima-Waffe, mit Code gezeichnet ===== */
// uIco(c, t, R): Abzeichen für Ultima t mittig auf (0,0) mit Radius R in den Kontext c zeichnen.
const UICOL = { nuke: ['#ff9a2e', '#5a1d06'], carpet: ['#f0d77a', '#3d3412'], od: ['#ff4a3a', '#4a0b0b'], ring: ['#57e3ff', '#073447'], freeze: ['#bfeaff', '#123a5a'],
  mark: ['#ff3d5a', '#3d0712'], rain: ['#ffc23a', '#4a2c05'], cruise: ['#dfe6ee', '#2a3440'], napalm: ['#ff6a1a', '#4a1404'], bastion: ['#ffd34d', '#3d2d05'],
  reflect: ['#c6a8ff', '#2a1748'], beam: ['#8ff4ff', '#06343d'], storm: ['#b78cff', '#1c1040'], emp: ['#6fb8ff', '#081d44'], repair: ['#5cf08f', '#06381a'] };
function uIco(c, t, R) {
  const [hi, lo] = UICOL[t] || ['#ffd34d', '#333'], u = R / 50;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  // Abzeichen: dunkle Scheibe mit Lichtkegel, goldener Rand
  let q = c.createRadialGradient(0, -R * .25, R * .05, 0, 0, R); q.addColorStop(0, lo); q.addColorStop(1, '#04070b');
  c.fillStyle = q; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
  q = c.createLinearGradient(0, -R, 0, 0); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.beginPath(); c.ellipse(0, -R * .45, R * .7, R * .42, 0, 0, TAU); c.fill();
  q = c.createLinearGradient(0, -R, 0, R); q.addColorStop(0, '#fff2b0'); q.addColorStop(.5, '#d49a22'); q.addColorStop(1, '#7a4c08');
  c.strokeStyle = q; c.lineWidth = 4.5 * u; c.beginPath(); c.arc(0, 0, R - 2.4 * u, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1.2 * u; c.beginPath(); c.arc(0, 0, R - 5.2 * u, 0, TAU); c.stroke();
  c.shadowColor = hi; c.shadowBlur = 9 * u; c.fillStyle = hi; c.strokeStyle = hi;
  const L = (...pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x * u, y * u) : c.moveTo(x * u, y * u)); },
    F = (...pts) => { L(...pts); c.closePath(); c.fill(); }, S = (w, ...pts) => { c.lineWidth = w * u; L(...pts); c.stroke(); },
    O = (x, y, r, fill = true, w = 3) => { c.beginPath(); c.arc(x * u, y * u, r * u, 0, TAU); if (fill) c.fill(); else { c.lineWidth = w * u; c.stroke(); } },
    W = '#fff8e6';
  const bombS = (x, y, s, a = 0) => { c.save(); c.translate(x * u, y * u); c.rotate(a); c.scale(s, s); c.beginPath(); c.ellipse(0, 0, 6 * u, 11 * u, 0, 0, TAU); c.fill(); F([-6, -14], [6, -14], [3, -8], [-3, -8]); c.restore(); };
  const rocket = (x, y, s, a) => { c.save(); c.translate(x * u, y * u); c.rotate(a); c.scale(s, s); F([0, -16], [4, -9], [4, 8], [8, 13], [-8, 13], [-4, 8], [-4, -9]); c.fillStyle = W; O(0, -6, 1.8); c.fillStyle = hi; c.restore(); };
  switch (t) {
    case 'nuke': { // Druckwelle: Feuerball mit Strahlen und Ring
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; S(i % 2 ? 2.5 : 4, [Math.cos(a) * 17, Math.sin(a) * 17], [Math.cos(a) * (i % 2 ? 30 : 35), Math.sin(a) * (i % 2 ? 30 : 35)]); }
      O(0, 0, 13); c.fillStyle = W; O(-3, -3, 6); c.fillStyle = hi; O(0, 0, 25, false, 2); break;
    }
    case 'carpet': // drei Bomben im Abwurf hintereinander
      bombS(-18, -12, 1.05, -.2); bombS(0, 0, 1.2, -.2); bombS(18, 12, 1.05, -.2); c.globalAlpha = .6; S(2.5, [-26, 32], [26, 32]); break;
    case 'od': // doppelter Pfeil nach oben, darunter Flammen
      F([-20, -2], [0, -24], [20, -2], [12, -2], [0, -13], [-12, -2]); F([-20, 16], [0, -6], [20, 16], [12, 16], [0, 5], [-12, 16]);
      c.fillStyle = W; for (const x of [-9, 0, 9]) { c.beginPath(); c.moveTo((x - 4) * u, 22 * u); c.quadraticCurveTo(x * u, 38 * u, (x + 4) * u, 22 * u); c.fill(); } break;
    case 'ring': // drei Ringwellen mit Geschossen
      O(0, 0, 7); O(0, 0, 16, false, 3); O(0, 0, 27, false, 2.5);
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .2; O(Math.cos(a) * 27, Math.sin(a) * 27, 3.2); } break;
    case 'freeze': { // Sanduhr mit Eiskristall
      S(3.5, [-15, -24], [15, -24]); S(3.5, [-15, 24], [15, 24]);
      L([-12, -22], [12, -22], [2, 0], [12, 22], [-12, 22], [-2, 0]); c.closePath(); c.lineWidth = 3 * u; c.stroke();
      F([-8, -18], [8, -18], [0, -4]); F([-9, 21], [9, 21], [0, 13]);
      c.strokeStyle = W; for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI; S(2, [24 + Math.cos(a) * 9, -16 + Math.sin(a) * 9], [24 - Math.cos(a) * 9, -16 - Math.sin(a) * 9]); } break;
    }
    case 'mark': // Fadenkreuz
      O(0, 0, 22, false, 3.5); O(0, 0, 11, false, 2.5); O(0, 0, 3.2);
      for (const [a, b] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) S(3.5, [a * 14, b * 14], [a * 32, b * 32]); break;
    case 'rain': // Raketenfächer
      for (const [x, y, a] of [[-18, 6, -.5], [0, -2, 0], [18, 6, .5], [-9, 20, -.25], [9, 20, .25]]) rocket(x, y, .75, a); break;
    case 'cruise': // Marschflugkörper auf Ziel
      O(16, -16, 12, false, 2.5); O(16, -16, 3);
      rocket(-4, 6, 1.3, Math.PI / 4); c.globalAlpha = .55; S(3, [-14, 18], [-30, 32]); break;
    case 'napalm': { // Flamme
      c.beginPath(); c.moveTo(0, -30 * u); c.bezierCurveTo(14 * u, -14 * u, 22 * u, 0, 18 * u, 14 * u); c.bezierCurveTo(14 * u, 28 * u, -14 * u, 30 * u, -18 * u, 14 * u);
      c.bezierCurveTo(-22 * u, 0, -8 * u, -6 * u, -6 * u, -18 * u); c.bezierCurveTo(-2 * u, -10 * u, 2 * u, -18 * u, 0, -30 * u); c.fill();
      c.fillStyle = W; c.beginPath(); c.moveTo(0, -4 * u); c.bezierCurveTo(8 * u, 4 * u, 10 * u, 12 * u, 6 * u, 18 * u); c.bezierCurveTo(2 * u, 24 * u, -8 * u, 22 * u, -8 * u, 14 * u); c.bezierCurveTo(-8 * u, 8 * u, -2 * u, 6 * u, 0, -4 * u); c.fill(); break;
    }
    case 'bastion': // Wappenschild mit Stern
      L([0, -28], [22, -20], [20, 6], [0, 28], [-20, 6], [-22, -20]); c.closePath(); c.fill();
      c.fillStyle = lo; c.shadowBlur = 0; { const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * TAU, r = i % 2 ? 5 : 12; st.push([Math.cos(a) * r, Math.sin(a) * r - 2]); } F(...st); } break;
    case 'reflect': // Schildbogen, Geschoss prallt ab
      c.beginPath(); c.arc(0, 26 * u, 34 * u, -Math.PI * .85, -Math.PI * .15); c.lineWidth = 5 * u; c.stroke();
      S(3, [-22, -26], [0, -8], [20, -24]); F([20, -24], [11, -24], [18, -16]); O(-22, -26, 3.5); break;
    case 'beam': // Linse mit Strahl
      F([-9, -6], [9, -6], [16, 34], [-16, 34]); c.fillStyle = W; F([-4, -6], [4, -6], [6, 34], [-6, 34]); c.fillStyle = hi; O(0, -16, 12); c.fillStyle = W; O(-3, -19, 4); break;
    case 'storm': // Gewitterwolke mit Blitz
      O(-10, -10, 11); O(6, -14, 13); O(17, -5, 9); O(-17, -3, 8); F([-24, -3], [26, -3], [22, 3], [-22, 3]);
      c.fillStyle = W; F([2, 0], [-8, 16], [0, 16], [-6, 32], [12, 10], [4, 10], [10, 0]); break;
    case 'emp': // Impuls: Ring mit Zickzack
      O(0, 0, 24, false, 2.5); O(0, 0, 32, false, 1.5);
      S(4, [-24, 0], [-14, 0], [-8, -12], [0, 12], [8, -12], [14, 0], [24, 0]); break;
    case 'repair': // Kreuz mit Funken
      F([-6, -22], [6, -22], [6, -6], [22, -6], [22, 6], [6, 6], [6, 22], [-6, 22], [-6, 6], [-22, 6], [-22, -6], [-6, -6]);
      c.fillStyle = W; for (const [x, y] of [[20, -20], [-21, 19], [24, 18]]) F([x, y - 6], [x + 2, y - 2], [x + 6, y], [x + 2, y + 2], [x, y + 6], [x - 2, y + 2], [x - 6, y], [x - 2, y - 2]); break;
  }
  c.restore();
}
/* Ultima-Knopf: nur sichtbar, wenn das Flugzeug eine Ultima trägt; gedimmt ohne Ladung oder während der Abklingzeit */
const UB = { key: null, el: null, ico: null, n: null, t: null };
function ultBtn() {
  if (!UB.el) { UB.el = document.getElementById('bomb'); UB.ico = document.getElementById('bombIco'); UB.n = document.getElementById('bombN'); }
  const u = P && st == 'play' && P.dead <= 0 ? curU() : null, key = u ? u.t + '|' + P.bombs + '|' + (P.bombs > 0 && P.bcd <= 0) : '';
  if (key === UB.key) return; UB.key = key;
  UB.el.hidden = !u; if (!u) return;
  if (UB.t !== u.t && UB.ico && UB.ico.getContext) {
    UB.t = u.t; const s = Math.round(64 * DPR); UB.ico.width = UB.ico.height = s; const c = UB.ico.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, s, s); c.translate(s / 2, s / 2); uIco(c, u.t, s / 2 - 1); UB.el.title = u.n;
  }
  if (UB.n) UB.n.textContent = P.bombs;
  if (UB.el.style) UB.el.style.opacity = P.bombs > 0 && P.bcd <= 0 ? '1' : '.42';
}

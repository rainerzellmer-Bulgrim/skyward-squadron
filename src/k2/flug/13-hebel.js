/* ===== FLIEGEN: Gashebel, Klappen, Bremsen auf dem Schirm =====
   Links am Rand sitzt der Gashebel, dort, wo er in fast jedem Flugzeug saß: hochschieben heißt mehr. Man fasst ihn irgendwo an und schiebt, er springt nicht zum Finger. Ein Tipp auf VOLL oder LEER stellt ihn ganz durch.
   Darunter liegen die Landeklappen (links einfahren, rechts ausfahren), rechts unten die Radbremse, solange man rollt, und in der Luft Sturzflugbremse, Störklappen oder der Seitengleitflug, je nachdem, was die Maschine hatte.
   Umlaufmotoren haben keinen Hebel: Da bleibt der Knopf MOTOR AN und AUS. */
const hebelDa = S => !S.p.zufuss && !S.p.bruch && S.auto.art === 'los' && hebel_(S.p.m) && !S.D.telegraf && !S.ohnegas && !S.fuehrt && !S.aus && !S.schnitt;
/* Bis hierher reicht, was andere Geräte unten am Bild brauchen (Röhren, Leitstrahl) */
const unterbau_ = S => S.roehr ? 250 : S.xg?.an ? 226 : S.strahl ? 212 : S.D.peil ? 160 : 92;
const HEBEL = { x: 30, l: 176 }, hebelUnten = S => unten() - unterbau_(S) - 18;
const hebelY = (S, g_) => hebelUnten(S) - g_ * HEBEL.l;
function hebelNah(x, y) { const S = A.S; return hebelDa(S) && x < 66 && y > hebelUnten(S) - HEBEL.l - 34 && y < hebelUnten(S) + 26; }
function hebelAb(x, y, id) { const S = A.S, u = hebelUnten(S), g0 = S.gas || 0; A.finger.gas = { id, y0: y, g0, x, y, t: A.uhr, weg: 0, ende: y < u - HEBEL.l - 6 ? 1 : y > u - 2 ? -1 : 0 }; }
function hebelZieh(q, y) { q.weg = Math.max(q.weg, Math.abs(y - q.y0)); q.y = y; if (q.weg > 5) { let v = lage(q.g0 - (y - q.y0) / HEBEL.l, 0, 1); if (v < .03) v = 0; if (v > .97) v = 1; const alt = A.E.schub ?? A.S.gas; A.E.schub = v; rast_(alt, v); } }
function hebelLos(q) { if (q.weg <= 5 && q.ende) { A.E.schub = q.ende > 0 ? 1 : 0; A.E.sacht = 1; snd('klack', { v: .5 }); } }
const rast_ = (a, b) => { if ((a > .03) !== (b > .03) || (a < .97) !== (b < .97)) snd('klack', { v: .45, r: 1.2 }); else if (Math.floor(a * 10) !== Math.floor(b * 10)) snd('klack', { v: .12, r: 2 }); };
function zeigHebel(S, dt) {
  if (!hebelDa(S)) return; const u = hebelUnten(S), x = HEBEL.x, l = HEBEL.l, tot = S.p.kraft <= 0, v = S.gas || 0; A.hebz = misch_(A.hebz ?? v, v, Math.min(1, dt * 18)); const y = u - A.hebz * l; g.save(); g.globalAlpha = A.ende ? .3 : 1;
  W2.rahmen(x - 24, u - l - 31, 48, l + 56, 'rgba(34,29,26,.82)'); W2.schreib('VOLL', x, u - l - 15, 11.5, 'jost', v > .97 ? '#e2b04a' : BLASS, 'center', 800); W2.schreib(tot ? 'STEHT' : 'LEER', x, u + 20, 11.5, 'jost', tot ? '#d8745a' : v ? BLASS : '#e2b04a', 'center', 800);
  g.strokeStyle = 'rgba(12,10,8,.9)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, u - 2); g.lineTo(x, u - l + 2); g.stroke(); g.strokeStyle = 'rgba(241,231,208,.4)'; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i <= 10; i++) { const b = i % 5 ? 4 : 8, q = u - i / 10 * l; g.moveTo(x + 9, q); g.lineTo(x + 9 + b, q); } g.stroke();
  /* Reisestellung: ein Kreidestrich, wie ihn sich jeder Pilot irgendwann an den Quadranten macht */ if (S.p.m.kg) { const r = u - gasfuer_(S.p.m, reisev_(S)) * l; g.strokeStyle = '#e2b04a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 19, r); g.lineTo(x - 8, r); g.stroke(); }
  g.fillStyle = '#9a7a44'; g.fillRect(x - 3, y - 2, 6, 9); g.fillStyle = tot ? '#5a4a40' : A.finger.gas ? '#b8452f' : '#8f3a26'; g.strokeStyle = 'rgba(12,10,8,.9)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, 17, 10.5, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,246,226,.35)'; g.beginPath(); g.ellipse(x - 4, y - 3.6, 8, 3, -.2, 0, 7); g.fill(); W2.schreib(String(Math.round(v * 100)), x, y + 4, 11, 'jost', BLASS, 'center', 800); g.restore();
}
/* Knöpfe der Reihe unten: links (Abwurf oder Klappen), daneben, Mitte, rechts (Abzug, Bremse, Luftbremse) */
function geraetKnoepfe(S, o, waffe) {
  const p = S.p, m = p.m, y = unten() - 74, L1 = { x: 12, w: 112 }, L2 = { x: 132, w: 104 }, M = { x: 244, w: 104 }, R1 = { x: 356, w: 112 }, frei = z => !o.some(b => b.y + b.h > y && b.y < y + 62 && b.x < z.x + z.w && b.x + b.w > z.x && b.k !== 'knopf' && b.k !== 'wahl') && !(z === R1 && waffe && !(p.boden && bremst_(m))), nimm = (...z) => z.find(frei) || M; if (m.schirm || S.fuehrt || p.klebt && p.boden) return;
  if (p.boden) { if (bremst_(m)) o.push({ k: 'radbremse', t: 'BREMSE', ...R1, y, h: 62, an: !!A.finger.brems, halten: 'brems' }); } else if (S.D.fallschirm && !p.bfs && !S.seil && p.h < 160) o.push({ k: 'bschirm', t: 'BREMSSCHIRM', ...nimm(L1, L2, M), y, h: 62, an: 0, klein: 1 });
  if (m.kl) { const z = nimm(L1, L2, M); o.push({ k: 'klappe', t: '', ...z, y, h: 62, klappe: 1 }); }
  if (!p.boden && m.sb && !S.seil) o.push({ k: 'sturzb', t: m.sb.n, ...nimm(R1, M, L2), y, h: 62, an: !!S.sturzb, klein: 1 });
  if (!p.boden && !S.seil && kannslip_(m) && !S.D.keinslip && p.h > 3) o.push({ k: 'slip', t: 'SEITENGLITT', ...nimm(R1, M, L2), y, h: 62, an: !!A.finger.slip, halten: 'slip', klein: 1 });
}
/* Der Klappenschalter zeigt den Flügel von der Seite: So steht die Klappe gerade */
function zeigKlappe(b, S) {
  const m = S.p.m, st = m.kl.st, k = S.klappe || 0, gr = (S.p.kl || 0) * st[st.length - 1], x = b.x + b.w / 2, y = b.y + 19, w = gr * RAD * .9; W2.schreib('KLAPPEN ' + (k ? Math.round(st[k - 1]) + '°' : 'EIN'), x, b.y + 53, 12.5, 'jost', Math.abs((k ? st[k - 1] : 0) - gr) > 1.5 ? '#e2b04a' : BLASS, 'center', 800);
  g.save(); g.fillStyle = '#d8c8a4'; g.beginPath(); g.moveTo(x - 27, y + 1); g.quadraticCurveTo(x - 24, y - 7, x - 8, y - 6); g.lineTo(x + 11, y - 2.4); g.lineTo(x + 11, y + 2.6); g.lineTo(x - 20, y + 4); g.closePath(); g.fill(); g.translate(x + 12, y); g.rotate(w); g.beginPath(); g.moveTo(0, -2.4); g.lineTo(16, .4); g.lineTo(0, 2.6); g.closePath(); g.fillStyle = gr > 1 ? '#e2b04a' : '#d8c8a4'; g.fill(); g.restore(); g.fillStyle = k ? BLASS : 'rgba(241,231,208,.3)'; const pf = (X, s) => { g.beginPath(); g.moveTo(X, b.y + 30 - 7 * s); g.lineTo(X - 7, b.y + 30 + 5 * s); g.lineTo(X + 7, b.y + 30 + 5 * s); g.fill(); }; pf(b.x + 13, 1); g.fillStyle = k < st.length ? BLASS : 'rgba(241,231,208,.3)'; pf(b.x + b.w - 13, -1);
}
/* Finger auf einen dieser Knöpfe: true, wenn er damit erledigt ist */
function geraetAb(b, x, id) {
  const S = A.S; if (b.halten) { A.finger[b.halten] = { id }; snd('tok', { v: .4 }); return true; }
  if (b.k === 'klappe') { klappeUm(S, x > b.x + b.w / 2 ? 1 : -1); return true; } if (b.k === 'sturzb') { A.E.sturzb = S.sturzb ? 0 : 1; snd('klack', { v: .8 }); return true; } if (b.k === 'bschirm') { A.E.bremsschirm = 1; return true; } return false;
}
function klappeUm(S, d) { const kl = S.p.m.kl; if (!kl) return; const k = lage((A.E.klappe ?? S.klappe ?? 0) + d, 0, kl.st.length); if (k === (S.klappe || 0)) { snd('tok', { v: .3 }); return; } A.E.klappe = k; snd('klack', { v: .7, r: d > 0 ? .9 : 1.1 }); }
/* Tasten: Bild auf und ab oder R und T für Gas, V Klappen aus, C Klappen ein, B bremsen, X Sturzflugbremse, Q Seitengleitflug */
function hebelTasten(E, t, dt) {
  const S = A.S, F = A.finger; if (hebelDa(S)) { const r = (t('PageUp', 'NumpadAdd', 'KeyR') ? 1 : 0) - (t('PageDown', 'NumpadSubtract', 'KeyT') ? 1 : 0); if (r) { const alt = S.gas || 0, v = lage(alt + r * dt * .7, 0, 1); E.schub = v; if (alt > .0 && alt < 1) rast_(alt, v); } }
  E.brems = F.brems || t('KeyB') ? 1 : 0; const sl = F.slip || t('KeyQ'); A.slipr = sl ? A.slipr || (Math.abs(S.p.q || 0) > .06 ? Math.sign(S.p.q) : 1) : 0; E.slip = A.slipr || 0;
}
/* Hinweise für Maschinen mit Gashebel */
const HEBELALLG = {
  motor: ['Links der Gashebel. Hochschieben heißt mehr Gas, ganz unten läuft der Motor leer.', 'Bild auf und ab oder R und T: mehr und weniger Gas. Die Leertaste nimmt das Gas ganz weg und gibt es wieder.'],
  start: ['Schieb links den Gashebel ganz nach oben. Rollen lassen, mit dem Daumen gerade halten, und wenn sie leicht wird, sanft steigen.', 'R schiebt den Gashebel nach vorn, die Leertaste gibt sofort Vollgas. Rollen lassen, gerade halten, und wenn sie leicht wird, sanft steigen: Pfeil hoch.', 'Schieb links den Gashebel ganz nach oben. Rollen lassen, gerade halten, und wenn sie leicht wird, sanft zu dir ziehen.'],
  landen: ['Gas zurück und sinken lassen. Der Hebel regelt, wie steil: Zu tief, dann etwas mehr Gas. Kurz über dem Boden ganz weg und sanft abfangen.', 'Gas zurück (T) und sinken lassen. Zu tief, dann etwas mehr Gas (R). Kurz über dem Boden ganz weg und sanft abfangen.'],
  klappen: ['Klappen ausfahren: Dann fliegt sie langsamer und sinkt steiler, ohne schneller zu werden. Erst Fahrt herausnehmen, sonst gehen sie nicht aus.', 'Mit V fährst du die Klappen aus, mit C ein: Dann fliegt sie langsamer und sinkt steiler. Erst Fahrt herausnehmen, sonst gehen sie nicht aus.'],
  klappenein: ['Klappen wieder einfahren, links am Knopf: Sie bremsen nur noch.', 'Klappen wieder einfahren (C): Sie bremsen nur noch.'],
  klappenluft: ['Zu schnell für die Klappen, der Fahrtwind hält sie fest. Erst unter {vk} km/h.', 'Zu schnell für die Klappen, der Fahrtwind hält sie fest. Erst unter {vk} km/h.'],
  bremsen: ['Rechts unten die Radbremse: halten. Wird der Schwanz leicht, kurz loslassen.', 'B hält die Radbremse. Wird der Schwanz leicht, kurz loslassen.'],
  schwanzleicht: ['Der Schwanz hebt ab! Bremse los oder Knüppel an den Bauch.', 'Der Schwanz hebt ab! Bremse los (B) oder Knüppel an den Bauch.'],
  slip: ['Zu hoch? Halte SEITENGLITT: Sie stellt sich quer in den Wind und sinkt steil, ohne schneller zu werden. Vor dem Aufsetzen loslassen.', 'Zu hoch? Halte Q: Sie stellt sich quer in den Wind und sinkt steil, ohne schneller zu werden. Vor dem Aufsetzen loslassen.'],
  sturzbremse: ['Rechts die Sturzflugbremse: Sie hält die Fahrt im Sturz unter 500. Beim Abfangen wieder einfahren.', 'X stellt die Sturzflugbremse: Sie hält die Fahrt im Sturz unter 500. Beim Abfangen wieder einfahren.'],
  stoerklappen: ['Rechts die Störklappen: Sie nehmen Auftrieb weg, der Segler sinkt steiler.', 'X stellt die Störklappen: Sie nehmen Auftrieb weg, der Segler sinkt steiler.'],
};
const allgTipp = (S, t) => { const a = S.p.m && !S.p.zufuss && (hebel_(S.p.m) || !ALLG[t]) && HEBELALLG[t]; return a ? a.map(q => q.replace('{vk}', S.p.m.kl ? Math.round(S.p.m.kl.vk * 3.6) : '')) : ALLG[t]; };
/* Schütteln: Kurz vor dem Überziehen reißt die Strömung ab, und man spürt es im Knüppel, bevor man es auf der Uhr liest. Auch Sturzflugbremsen, zu schnelle Klappen und harte Radbremsen rütteln */
function ruettelt_(S) {
  const p = S.p, m = p.m; if (!m || p.zufuss || p.bruch || S.auto.art !== 'los') return; const v = p.v / vsJetzt(p); let r = 0;
  if (!p.boden && p.h > 1.5) r = lage((1.16 - v) / .16, 0, 1) * .42 + (p.sb || 0) * lage(p.v / m.vmax, 0, 1.3) * .13 + (m.kl && p.kl > .1 && p.v > m.kl.vk ? .2 : 0) + lage(p.v / (m.vmax * 1.5) - .9, 0, .2) * 1.6; else if (p.boden) r = (p.br || 0) * lage(p.rollt / 24, 0, 1) * .14;
  if (r > .02) A.bebt = Math.max(A.bebt || 0, Math.min(.5, r));
}
/* Was man beim Fliegen von selbst gesagt bekommt, jedes nur einmal im Flug: Klappen beim Anflug, Bremse beim Rollen, Slip, wenn man zu hoch ankommt */
function geraetHilfe(S) {
  ruettelt_(S); if (S.auto.art !== 'los' || S.p.bruch || S.p.zufuss) return; const p = S.p, m = p.m, w = A.gesagt ??= {}, sag = (k, t = k) => { if (w[k] && S.t - w[k] < 45 || A.tippT > .3) return; w[k] = S.t; const a = allgTipp(S, t); if (a) { A.tipp = a[A.touch ? 0 : 1] ?? a[0]; A.tippT = 3.4 + A.tipp.length * .03; } };
  if (S.er.klappenluft !== undefined && S.er.klappenluft !== w.kl_) { w.kl_ = S.er.klappenluft; sag('klappenluft'); } if (S.er.schwanzleicht !== undefined && S.er.schwanzleicht !== w.sl_) { w.sl_ = S.er.schwanzleicht; w.schwanzleicht = 0; A.tippT = 0; sag('schwanzleicht'); }
  if (!p.boden) { const k = S.klappe || 0, o = S.zeigt && S.D.orte?.[S.zeigt.o], d = o ? weg_(o[0], o[1], p.x, p.y) : 1e9, an = S.w.vorm_ && p.h < 320;
    if (m.kl && k && p.h > 60 && p.vz > .3 && S.gas > .45 && p.v > m.vs * 1.45) sag('klappenein'); if (m.kl && !k && an && p.v < m.kl.vk * .99 && !w.klappen) sag('klappen'); if (an && !w.slip && kannslip_(m) && !S.D.keinslip && p.h > 40 && d < p.h * 4.6 && d > 60) sag('slip');
    if (m.sb?.art === 'sturz' && !S.sturzb && p.th < -.55 && p.v > m.vs * 2.2) sag('sturzbremse'); if (m.sb?.art === 'stoer' && !S.seil && !S.sturzb && !w.stoerklappen && d < p.h * 7 && d > 150) sag('stoerklappen'); }
  if (p.boden && p.rollt > 12 && !p.an && bremst_(m) && !w.bremsen && S.er.gelandet !== undefined && S.t - S.er.gelandet < 6 && !A.finger.brems) sag('bremsen');
}

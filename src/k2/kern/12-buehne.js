/* ===== BÜHNE: Oberfläche der Kampagne II =====
   Ein Tisch, darauf Blätter: Schreibmaschine, Bekanntmachung, Brief, Zeitung, Formular, Kalender, Todesanzeige.
   Tippen bringt die nächste Zeile, Antworten sind dunkle Knöpfe am unteren Rand. Alles liegt in x 0–480, y 0–800;
   Tisch und Papier laufen auf langen Handys darüber hinaus.
   Aus dem Spiel (src/00 bis 12) kommen g, W, H, XT, XB, DPR, snd und k2Lade, benutzt wird das erst beim Aufruf.
   Spielstand: localStorage 'sq_k2' = { v: 1, L, alben }. L wird vor jedem Schritt gespeichert; nach dem Laden kommt derselbe Schritt noch einmal. */
const RAND = 40, BREIT = 400, OBEN = 58, UNTEN_Y = 792; // Textspalte und Blatt
const TINTE = '#221d18', ROT = '#8f2c1c', BLAU = '#27405a', CREME = '#ece4cf', GRAU = '#5a4c39';
const ART = { // Papierfarbe und Schrift je Blattsorte: [Papier, Text, Amtliches]
  maschine: ['#e6dcc3', 'typ', 'gothic'], druck: ['#ddd1b2', 'jost', 'jost'], brief: ['#ece4d2', 'typ', 'jost'], zeitung: ['#d9d0bb', 'jost', 'fraktur'],
  formular: ['#dcdccb', 'typ', 'jost'], kalender: ['#ebe3d0', 'jost', 'jost'], trauer: ['#e9e5da', 'jost', 'jost'],
};
const STIL = { // Größe, Zeilenhöhe, Farbe, Zeichen je Sekunde
  text: [20, 28, TINTE, 75], rede: [24, 26, '#191512', 55], bild: [0, 0, TINTE, 0], hand: [27, 31, BLAU, 48], amt: [22, 28, TINTE, 90], ich: [25, 30, ROT, 0], klein: [15, 21, GRAU, 0], gross: [34, 38, TINTE, 0],
};
const ROEM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII'];
const B = { m: 'menue', L: null, alben: [], blaetter: 0, z: [], y: 0, yz: 0, wahl: null, warten: 0, t: 0, neu: 0, heft: null, frage: 0, zieh: null };

/* ----- Spielstand ----- */
function gespeichert() {
  let s = null; try { s = JSON.parse(localStorage.getItem('sq_k2') || 'null'); } catch { s = null; }
  if (!s || s.v !== 1) s = { v: 1, L: null, alben: [] };
  return { alben: Array.isArray(s.alben) ? s.alben : [], L: s.L && s.L.v === 1 && s.L.d ? s.L : null };
}
const b_lies = () => Object.assign(B, gespeichert());
function b_sichere() { try { localStorage.setItem('sq_k2', JSON.stringify({ v: 1, L: B.L, alben: B.alben })); } catch { /* Speicher voll oder gesperrt: weiterspielen geht trotzdem */ } }

/* ----- Schriften ----- */
const SCHRIFTEN = [['K2 Typ', 'special-elite', 400], ['K2 Hand', 'caveat', 600], ['K2 Jost', 'jost', 400], ['K2 Jost', 'jost-fett', 800], ['K2 Gothic', 'league-gothic', 400], ['K2 Fraktur', 'unifrakturcook', 700]];
const SCHRIFT_DA = {}; // jede Datei nur einmal holen
function schriften(nur = SCHRIFTEN) {
  if (typeof FontFace === 'undefined' || !document.fonts?.add) return Promise.resolve();
  return Promise.all(nur.map(([n, f, w]) => SCHRIFT_DA[f] ??= (() => { const q = new FontFace(n, `url(k2/schrift/${f}.woff2)`, { weight: String(w) }); return q.load().then(q => document.fonts.add(q)).catch(() => { delete SCHRIFT_DA[f]; }); })()));
}

/* ----- Papier und Tisch, einmal vorgerechnet ----- */
const BILD = new Map();
function papier(art) {
  let c = BILD.get(art); if (c) return c;
  const w = 452, h = 1000, s = 1.5; c = leinwand(w * s, h * s); const x = stift(c, 1); x.scale(s, s); x.fillStyle = ART[art][0]; x.fill(linienzug(faser([[2, 2], [w - 2, 2], [w - 2, h - 2], [2, h - 2]], art.length * 7, 1.2, 9)));
  if (art === 'brief') { x.fillStyle = 'rgba(39,64,90,.13)'; for (let y = 70; y < h; y += 31) x.fillRect(18, y, w - 36, 1); }
  if (art === 'druck') { x.strokeStyle = 'rgba(34,29,24,.75)'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h); x.lineWidth = 1; x.strokeRect(15, 15, w - 30, h); }
  if (art === 'formular') { x.fillStyle = 'rgba(34,29,24,.5)'; x.fillRect(12, 12, w - 24, 2); x.fillRect(12, 17, w - 24, .8); for (const X of [12, w - 13]) x.fillRect(X, 12, 1, h); }
  if (art === 'zeitung') { x.fillStyle = 'rgba(34,29,24,.8)'; x.fillRect(14, 14, w - 28, 3); x.fillRect(14, 19, w - 28, 1); }
  if (art === 'trauer') { x.strokeStyle = '#14110e'; x.lineWidth = 10; x.strokeRect(7, 7, w - 14, h); }
  if (art === 'maschine') { x.fillStyle = 'rgba(60,45,30,.35)'; for (const y of [250, 480]) { x.beginPath(); x.arc(12, y, 5, 0, 7); x.fill(); } }
  const I = x.getImageData(0, 0, w * s, h * s), D = I.data, { fein, wolke } = kacheln(), n = w * s;
  for (let i = 0, p = 0; i < D.length; i += 4, p++) { if (!D[i + 3]) continue; const X = p % n, Y = p / n | 0, v = .95 + fein[(Y & KN - 1) * KN + (X & KN - 1)] * .06 + (wolke[(Y & KN - 1) * KN + (X & KN - 1)] - .5) * .06; D[i] *= v; D[i + 1] *= v; D[i + 2] *= v * .985; }
  x.putImageData(I, 0, 0); BILD.set(art, c); return c;
}
function tisch() {
  let c = BILD.get('tisch'); if (c) return c;
  const w = 240, h = 560; c = leinwand(w, h); const x = stift(c, 1), I = x.createImageData(w, h), D = I.data, { dx, wolke } = kacheln();
  for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) { const i = (y * w + X) * 4, v = .62 + dx[((y * .06 | 0) & KN - 1) * KN + (X * 3 & KN - 1)] * .3 + wolke[(y & KN - 1) * KN + (X & KN - 1)] * .3; D[i] = 50 * v; D[i + 1] = 40 * v; D[i + 2] = 31 * v; D[i + 3] = 255; }
  x.putImageData(I, 0, 0); BILD.set('tisch', c); return c;
}

/* ----- Zeilen setzen ----- */
const schrift = (px, f, w = 400) => { g.font = `${w} ${px}px ${SCHRIFT[f]}`; };
function umbruch(s, w) { const o = []; let l = ''; for (const t of s.split(' ')) { if (l && g.measureText(l + ' ' + t).width > w) { o.push(l); l = t; } else l = l ? l + ' ' + t : t; } o.push(l); return o; }
/* Bilder werden erst gezeichnet, wenn das Blatt liegt, und dann eins je Durchlauf (zeigBlatt); bis dahin steht nur der Platz */
const BILDX = (W_ => (W_ - BB) / 2)(480), BLASE = { x: 148, w: 262, t: 222 };
function setzeBild(t, r) { // Bild zu einer @-Zeile
  const L = B.L, wer = p => r?.[p] ?? p, b = liesBild(t, wer), h = b.hoch > 0 ? 300 : b.hoch < 0 ? 176 : 240, d = L.d; if (b.fehler.length) console.warn('Bild:', b.fehler.join(', '));
  B.szene = b; B.seite = {}; b.leute.forEach((a, i) => { const x = a.x ?? (b.leute.length === 1 ? 50 : 18 + i * 64 / (b.leute.length - 1)); B.seite[a.p === 'du' ? L.held : a.p] = x < 50; });
  const z = { k: 'bild', l: [], n: 0, s: 0, a: 0, h: h + 12, male: s => tuBild(b, L, d, { saat: saatVon(t + d), s }) }; z.y = platz(); B.z.push(z); return z;
}
const platz = () => B.z.length ? B.z.at(-1).y + B.z.at(-1).h : B.blatt === 'druck' || B.blatt === 'trauer' ? 22 : 10;
/* Rede: Sprecher in Nahaufnahme vor dem Ort des letzten Bildes, daneben die Blase. Links oder rechts, wie er im Bild stand */
function setzeRede(p, t, art = '') {
  const L = B.L, d = L.d, ich = p === L.held; B.seite ??= {}; let links = B.seite[p]; if (links === undefined) links = B.seite[p] = ich ? B.redete === undefined ? false : !B.redete : B.redete !== undefined && B.redner !== p ? !B.redete : true; B.redete = links; B.redner = p;
  schrift(24, 'hand', 600); const l = umbruch(t, BLASE.t), bh = l.length * 26 + 26, h = Math.max(146, bh + 26), by = Math.max(13, (h - bh) / 2 - 6), bx = links ? BLASE.x : BB - BLASE.x - BLASE.w, b = liesBild(`leer | ${p} ${art}`, q => q); b.ort = B.szene?.ort || 'leer'; b.t = B.szene?.t || {}; const a = b.leute[0]; a.x = links ? 19 : 81; a.blick = links ? '>' : '<'; a.mimik ??= 'spricht';
  const alt = B.szene?.leute.find(q => (q.p === 'du' ? L.held : q.p) === p); if (alt) { a.kleid ??= alt.kleid; if (a.hut === undefined && alt.hut !== undefined) a.hut = alt.hut; }
  const rede = { h, links, bx, by, bw: BLASE.w, bh, zx: links ? 119 : BB - 119, zy: h - 73 - (h - 146) * .4 + 20 }, z = { k: 'rede', name: (STATIST[p]?.[0] || nameVon(L, p)).toUpperCase(), links, l, n: l.reduce((q, x) => q + x.length, 0), s: 0, a: 0, h: h + 12, lh: 26, px: 24, f: 'hand', w: 600, c: STIL.rede[2], cps: STIL.rede[3], tx: BILDX + bx + BLASE.w / 2, ty: by + 13 + (l.length === 1 ? 0 : 0), male: s => tuBild(b, L, d, { saat: saatVon(p + t), s, rede }) };
  z.y = platz(); B.z.push(z); return z;
}
/* Ohne eigene Bildangabe: der Ort der Station, dazu alle, die in der Szene eine Rolle haben */
const hatBild = t => liesText(t).ops.some(o => o.k === 'bild');
function notbild(r) { const o = liesText(STN[B.L.stn]?.t || '').ops.find(q => q.k === 'bild'), ort = o ? liesBild(o.t).ort : 'leer', w = Object.values(r || {}).filter(p => LEUTE[p]).slice(0, 2); setzeBild([ort, 'du', ...w].join(' | ')); }
function setzeZeile(z) {
  const A = ART[B.blatt], [px, lh, c, cps] = STIL[z.k]; z.lh = lh; z.c = c; z.cps = cps; z.px = px; z.w = 400; z.kopf = 0;
  z.f = z.k === 'hand' || z.k === 'ich' ? 'hand' : z.k === 'amt' || z.k === 'gross' ? A[2] : z.k === 'klein' ? 'jost' : A[1];
  if (z.k === 'amt') { if (A[2] === 'gothic') { z.px = 31; z.lh = 35; } else if (A[2] === 'fraktur' && B.L.d < '1941') { z.px = 30; z.lh = 36; z.w = 700; } else { if (A[2] === 'fraktur') z.f = 'jost'; z.w = 800; } }
  if (z.k === 'gross') { z.w = 800; if (z.f === 'fraktur') z.f = 'jost'; }
  if (z.f === 'jost' && z.k === 'text') z.px = 19.5;
  if (z.k === 'hand' || z.k === 'ich') z.w = 600;
  if (z.k === 'ich') z.t = '– ' + z.t;
  schrift(z.px, z.f, z.w); z.l = umbruch(z.t, BREIT); z.n = z.l.reduce((a, l) => a + l.length, 0); z.h = z.kopf + z.l.length * z.lh + (z.k === 'klein' ? 6 : 13); z.s = z.cps ? 0 : z.n; z.a = 0;
  z.y = platz(); B.z.push(z); return z;
}
function neuesBlatt(art) { if (!(art in ART)) art = 'maschine'; B.blatt = art; B.z = []; B.y = B.yz = 0; B.szene = null; B.seite = null; B.redete = B.redner = undefined; B.kippe = [(B.blaetter * 37 % 11 - 5) * .0025, (B.blaetter * 53 % 9 - 4) * .8]; B.blaetter++; B.fall = 0; snd('blatt', { v: .8 }); }

/* ----- Ablauf ----- */
const ortVon = L => L.wo || ortStn(L);
function weiter() { // der nächste Schritt im Leben
  if (B.nachher) { const f = B.nachher; B.nachher = null; return f(); } // Blätter eines Einsatzes: danach geht es dort weiter
  if (B.probe) return probeEnde();
  b_sichere(); let s;
  try { s = schritt(B.L); } catch (e) { console.error(e); return fehler('Dieses Leben ist an eine Stelle geraten, die es nicht geben dürfte.'); }
  B.wahl = null; B.danach = null; B.ab = null; B.folgt = null;
  switch (s.art) {
    case 'lade': B.m = 'warten'; k2Lade(s.akt).then(() => { if (B.m === 'warten') weiter(); }, () => fehler('Der nächste Akt ließ sich nicht laden. Bitte die Verbindung prüfen.', weiter)); return;
    case 'akt': B.m = 'akt'; B.akt = s.nr; B.pl = PLAKATE[s.nr] ? new Plakat(PLAKATE[s.nr]) : null; B.riss = 0; return;
    case 'station': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'amt', t: STN[s.id].n }); setzeZeile({ k: 'klein', t: [ortVon(B.L), datumText(B.L.d)].filter(Boolean).join(', ') }); if (s.neu) setzeZeile({ k: 'text', t: werIst(B.L) }); if (!hatBild(STN[s.id].t)) notbild(); return spielAb(spiele(B.L, s));
    case 'szene': return szene(s);
    case 'tag': { B.m = 'blatt'; neuesBlatt('kalender'); B.kal = B.L.d; const [t, f] = TAGE[s.d] || ['', 'Wo bist du an diesem Tag?']; if (t) setzeZeile({ k: 'text', t: setze(B.L, t, {}) }); setzeZeile({ k: 'klein', t: `Du kannst nur an einem Ort sein. ${s.wahl.length > 2 ? 'Alles' : 'Das'} andere wirst du versäumen.` });
      B.wahl = s.wahl.map(w => setze(B.L, SZ[w.id].wahl, w.r)); B.wahl.frage = setze(B.L, f, {}); B.danach = i => szene(amTag(B.L, s, i)); return; }
    /* Weiche: Erst erzählt die Station, warum es hier nicht weitergeht wie bisher (weg), dann stehen die Wege da, jeder mit einem Satz, was er bedeutet (ruf) */
    case 'weiche': B.m = 'blatt'; neuesBlatt('maschine'); setzeZeile({ k: 'klein', t: [ortVon(B.L), monatText(B.L.d)].filter(Boolean).join(', ') }); if (!hatBild(STN[B.L.stn].weg || '')) setzeBild(`wege ${JAHRZEIT[+B.L.d.slice(5, 7) - 1]} | du 50 weit hinten geht${mannVon(B.L, B.L.held) ? ' tasche' : ''}`);
      B.folgt = () => { B.wahl = s.wege.map(id => ({ t: setze(B.L, STN[id].tuer, {}), u: setze(B.L, STN[id].ruf || '', {}) })); B.wahl.frage = s.wege.length > 1 ? B.fragt || 'Wohin jetzt?' : 'Es gibt nur einen Weg.'; B.danach = i => { gehe(B.L, s.wege[i]); weiter(); }; }; return spielAb(spiele(B.L, s));
    case 'erbe': { B.m = 'blatt'; neuesBlatt('trauer'); const [p, d, grund] = s.tot; anzeige(p, d, grund); const LW = B.L; { const z = setzeBild(`leer flach | ${p} nah ernst`); B.z.splice(B.z.indexOf(z), 1); z.h += 6; B.z.splice(1, 0, z); let y = B.z[0].y; for (const q of B.z) { q.y = y; y += q.h; } }
      setzeZeile({ k: 'text', t: 'Dieses Leben ist zu Ende, die Akte nicht. Jemand aus der Familie führt sie weiter, und von hier an erlebst du alles mit den Augen dieses Menschen.' });
      B.wahl = s.wer.map(w => ({ t: `${nameVon(LW, w)}, ${verwandt(LW, w, p)}`, u: `${alterAm(LW.leute[w]?.geb || LEUTE[w].geb, spaeteres(LW.d, '1919-02-01'))} Jahre alt${w === 'lene' ? ', gehörlos, liest von den Lippen' : KINDER.includes(w) ? eigen(LW, w, 'fliegt') ? ', kann fliegen' : '' : LEUTE[w].w ? ', ' + LEUTE[w].w : ''}` })); B.wahl.frage = s.wer.length > 1 ? 'Wer führt die Akte weiter?' : 'Nur ein Mensch ist noch da.'; B.danach = i => { uebernimm(LW, s.wer[i]); weiter(); }; return; }
    case 'ende': return schluss();
    default: return fehler('Hier geht es nicht weiter: ' + (STN[s.stn]?.n || s.stn));
  }
}
function anzeige(p, d, grund) { setzeZeile({ k: 'gross', t: nameVon(B.L, p) }); setzeZeile({ k: 'text', t: `* ${datumText(B.L.leute[p]?.geb || LEUTE[p].geb)}   † ${datumText(d)}` }); if (grund) setzeZeile({ k: 'klein', t: GRUND[grund] || grund }); }
const GRUND = { Absturz: 'Abgestürzt', Berlin: 'Gefallen in Berlin', Feindflug: 'Vom Feindflug nicht zurückgekehrt', Flakfeuer: 'Im Flakfeuer gefallen', Luftkampf: 'Im Luftkampf gefallen', Nachtjagd: 'Bei der Nachtjagd gefallen', Normandie: 'Gefallen in der Normandie', Osten: 'Gefallen im Osten', Stalingrad: 'Vermisst in Stalingrad', Standgericht: 'Vom Standgericht zum Tode verurteilt', Transportflug: 'Auf einem Transportflug gefallen', Vercors: 'Gefallen im Vercors' };
const JAHRZEIT = ['schnee', 'schnee', 'regen', '', '', '', '', '', 'abend', 'abend', 'regen', 'schnee'];
const verwandt = (L, w, p) => KINDER.includes(w) ? mannVon(L, w) ? 'der Sohn' : 'die Tochter' : w === 'lene' ? 'die Schwester' : w === L.ehe || p === L.ehe ? mannVon(L, w) ? 'der Mann' : 'die Frau' : 'die Nächste';
const werIst = L => `Du bist jetzt ${nameVon(L, L.held)}, ${alter(L, L.held)} Jahre alt, ${KINDER.includes(L.held) ? mannVon(L, L.held) ? 'der Sohn' : 'die Tochter' : L.held === 'lene' ? 'die Schwester' : 'die Frau'} von Hannes.`;
function szene(s) { B.m = 'blatt'; neuesBlatt('maschine'); const ab = spiele(B.L, s); setzeZeile({ k: 'klein', t: [ortVon(B.L), SZ[s.id].art === 'tag' || SZ[s.id].art === 'fest' ? datumText(B.L.d) : monatText(B.L.d)].filter(Boolean).join(', ') }); if (!hatBild(SZ[s.id].t)) notbild(s.r); spielAb(ab); }
function spielAb(ab) { B.ab = ab; B.fragt = ''; B.vor = undefined; hole(); }
/* Die nächste Zeile holen: Neue Blätter und Fragen kommen sofort, Text wartet auf das Tippen */
function hole() {
  B.vor = undefined; const z = B.ab.weiter(), n = Object.keys(B.L.buch).length; if (n > (B.fakten || 0) && B.fakten !== undefined) B.neu = 2.5; B.fakten = n;
  if (!z) { B.ab = null; const f = B.folgt; B.folgt = null; if (f) f(); B.fragt = ''; return; }
  if (z.k === 'blatt') { if (B.z.some(q => q.k !== 'klein')) neuesBlatt(z.b); else { B.blatt = z.b in ART ? z.b : 'maschine'; const alt = B.z; B.z = []; alt.forEach(q => setzeZeile({ k: q.k, t: q.t })); } return hole(); }
  if (z.k === 'bild') { setzeBild(z.t, z.r); return hole(); } // das Bild kommt zusammen mit der nächsten Zeile
  if (z.k === 'frage') { B.fragt = z.t; return hole(); }
  if (z.k === 'wahl') { B.wahl = z.o; z.o.frage = B.fragt; B.fragt = ''; B.danach = i => { const t = z.o[i]; B.ab.waehle(i); antwort(t); hole(); }; return; }
  if (z.k === 'einsatz') return fuss(z.id);
  zeile(z); if (B.ab.bald() && (B.folgt || !B.ab.leer())) hole(); // die Antworten kommen von selbst, sobald die letzte Zeile getippt ist
}
function zeile(z) { if (z.k === 'rede') setzeRede(z.w, z.t, z.m); else setzeZeile({ k: z.k, t: z.t }); }
/* Steht die Antwort in Anführungszeichen, sagt sie der Held im Bild; was danach kommt, bleibt Handschrift */
function antwort(t) { const m = t.match(/^„([^“]+)“[,.]?\s*(.*)$/); if (!m) return setzeZeile({ k: 'ich', t }); setzeRede(B.L.held, /[.!?…]$/.test(m[1]) ? m[1] : m[1] + '.'); if (!/^(sagen|fragen|antworten)?\.?$/.test(m[2])) setzeZeile({ k: 'ich', t: m[2] }); }
const fertigGetippt = () => B.z.every(z => z.s >= z.n); // getippt wird immer nur eine Zeile, die nächste wartet
function tippe() { // Tippen auf das Blatt
  if (!fertigGetippt()) { for (const z of B.z) z.s = z.n; return; }
  if (B.wahl) return; snd('tok', { v: .35 }); if (B.ab) hole(); if (!B.ab && !B.wahl && B.warten) { B.warten = 0; return; } if (!B.ab && !B.wahl && fertigGetippt()) weiter();
}

/* ----- Ende des Lebens ----- */
function schluss() {
  const L = B.L, b = bilanz(L); B.m = 'ende'; neuesBlatt('formular'); setzeZeile({ k: 'gross', t: 'Die Akte ist geschlossen' });
  setzeZeile({ k: 'text', t: L.niemand ? `Niemand führt sie weiter. Hannes Wieland, ${L.weg.length} Stationen, 1910 bis ${L.d.slice(0, 4)}.` : `${L.erben.length ? `Geführt von ${[...L.erben.map(e => nameVon(L, e[0])), nameVon(L, L.held)].join(', dann von ')}.` : 'Geführt von Hannes Wieland, von der ersten bis zur letzten Seite.'} ${b.stationen} Stationen, 1910 bis ${L.d.slice(0, 4)}.` });
  setzeZeile({ k: 'text', t: `${b.tatsachen} Eintragungen im Logbuch. ${b.versaeumt ? `${b.versaeumt} ${b.versaeumt > 1 ? 'Dinge' : 'Ding'} hast du versäumt, weil du an diesem Tag woanders warst.` : 'Versäumt hast du nichts, wovon du weißt.'}` });
  setzeZeile({ k: 'amt', t: 'Was du nicht wissen konntest' }); for (const [f, a] of b.wahr) { setzeZeile({ k: 'klein', t: f }); setzeZeile({ k: 'text', t: a }); }
  for (const z of B.z) z.s = z.n; B.yz = B.y = 0; B.wahl = ['Ins Logbuch eintragen']; B.danach = () => { B.alben.unshift({ n: nameVon(L, L.held), b: L.d.slice(0, 4), s: L.weg.length, e: STN[L.stn]?.n || '', h: L.erben.length, w: L.weg }); B.alben.length = Math.min(B.alben.length, 60); B.L = null; b_sichere(); menue(); };
}
function fehler(t, nochmal) { B.m = 'blatt'; B.ab = null; neuesBlatt('formular'); setzeZeile({ k: 'amt', t: 'Störung' }); setzeZeile({ k: 'text', t }); B.wahl = nochmal ? ['Noch einmal versuchen', 'Zurück'] : ['Zurück']; B.danach = i => nochmal && !i ? nochmal() : menue(); }
function menue() { B.m = 'menue'; B.wahl = null; B.frage = 0; B.heft = null; if (!B.titel) B.titel = new Plakat(PLAKATE[0]); }

/* ----- Zeichnen ----- */
const TASTE = { menue: () => { const o = []; if (B.L) o.push(['LEBEN FORTSETZEN', fortsetzen, `${nameVon(B.L, B.L.held)}, ${monatText(B.L.d)}`]); o.push([B.frage ? 'WIRKLICH NEU ANFANGEN?' : 'NEUES LEBEN', neu, B.L ? B.frage ? 'Das jetzige Leben geht verloren.' : '' : 'Berlin-Treptow, Mai 1910']); o.push(['PROBEN', proben, 'Einzelne Tage zum Ausprobieren'], ['LOGBUCH', logbuch], ['ANDERE KAMPAGNE', k2Zu]); let y = 774; for (const t of [...o].reverse()) { t.h = t[1] === k2Zu ? 42 : 54; y -= t.h; t.y = y; y -= 9; } return o; } };
function fortsetzen() {
  const L = B.L; B.fakten = undefined; B.m = 'warten';
  ladeBis(L).then(() => { if (B.m !== 'warten') return; if (L.stn !== 'start' && !STN[L.stn] || L.nach && !STN[L.nach]) fehler('Diese Station gibt es in der neuen Fassung nicht mehr. Bitte ein neues Leben beginnen.'); else weiter(); }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', fortsetzen));
}
/* Beim Fortsetzen alle Akte bis heute laden (für Rückblicke) und den nächsten (dort kann die Station liegen, zu der man unterwegs ist) */
const ladeBis = L => Promise.all(Array.from({ length: Math.min(13, Math.max(1, L.akt) + 1) + 1 }, (_, i) => k2Lade(i)));
/* Aus dem Menü: Erst die Akte bis heute holen, sonst fehlen im Logbuch die Sätze der späteren Jahre */
function logbuch() {
  if (!B.L) return heftAuf(B.alben.length ? 3 : 0); B.m = 'warten';
  ladeBis(B.L).then(() => { if (B.m !== 'warten') return; menue(); heftAuf(0); }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', logbuch));
}
/* Ein früheres Leben auf- oder zuklappen; dafür braucht es alle Akte */
function klappe(i) { if (B.heft.offen === i) return heftAuf(3); Promise.all(Array.from({ length: 14 }, (_, n) => k2Lade(n))).then(() => { if (B.heft?.n === 3) heftAuf(3, i); }, () => { }); }
function neu() { if (B.L && !B.frage) { B.frage = 1; return; } B.frage = 0; B.L = neuesLeben(Math.random() * 2 ** 31 | 0); B.fakten = undefined; fortsetzen(); }

/* ----- Einsätze: zu Fuß (src/k2/boden), im Flug und an der Werkbank (src/k2/flug) -----
   Die Zeile „! name“ in einer Szene führt hierher. Was der Einsatz braucht, steht als einsaetze am Akt: modul (welche Datei), wahl [selbst, erzählen lassen], laedt (Satz beim Laden),
   probe { stn, d, kennt } und schluss (Satz am Ende der Probe). Im Leben darf man ihn sich auch erzählen lassen. Gespeichert ist der Stand vor der Szene: Wer aufhört, fängt sie später neu an.
   Unterwegs kommen Blätter mit Entscheidungen. Sie spielen auf einer Kopie des Lebens; in die Akte kommt nur, was der Einsatz am Ende meldet.
   Die Probe im Menü ist dieselbe Szene mit einem geliehenen Leben, das nie gespeichert wird. */
function fuss(id) { if (B.probe) return holeEinsatz(id); B.wahl = EINS[id].wahl; B.danach = i => { if (i) hole(); else holeEinsatz(id); }; }
function holeEinsatz(id) {
  const ab = B.ab, E = EINS[id]; B.m = 'warten';
  k2Skript(E.modul).then(() => { if (B.m !== 'warten' || B.ab !== ab) return; B.sagt = E.laedt; setTimeout(() => { B.sagt = ''; if (B.m === 'warten' && B.ab === ab) einsatz(K2[E.modul], id, ab); }, 120); }, // erst ein Bild lang der Satz, dann das Gelände: Das dauert auf alten Handys einen Moment
    () => { if (B.m !== 'warten' || B.ab !== ab) return; B.m = 'blatt'; setzeZeile({ k: 'klein', t: 'Der Einsatz ließ sich nicht laden. Bitte die Verbindung prüfen.' }); fuss(id); });
}
function einsatz(M, id, ab) {
  const D = M.EINSAETZE[id], L0 = B.L, kopie = JSON.stringify(L0), blatt = f => { B.m = 'blatt'; neuesBlatt('maschine'); f(); }; B.m = 'einsatz'; B.mod = M;
  const A = M.starte(D, { touch: B.touch, leben: { stn: L0.stn, d: L0.d, w: L0.w, hat: f => !!L0.buch[f], wahr: k => L0.wahr?.[k], wenn: c => !!wenn(c, { L: L0 }), kennt: p => !!eigen(L0, p, 'kennt') },
    szene: (n, war, zurueck) => { const L = JSON.parse(kopie), schon = new Set(Object.keys(L.buch)); for (const k in war) if (war[k]) L.buch[k] = { d: L.d }; B.nachher = () => { B.m = 'einsatz'; zurueck(Object.fromEntries(Object.keys(L.buch).filter(k => !schon.has(k)).map(k => [k, 1]))); }; blatt(() => spielAb(ablauf(L, D.szenen[n], {}))); },
    fertig: (S, wie) => { if (wie === 'schluss') return raus(); ab.melde({ aus: wie, ...M.bericht(S, wie) }); blatt(() => spielAb(ab)); } });
  if (!A) blatt(() => { setzeZeile({ k: 'klein', t: 'Dieses Gerät kann das Flugbild nicht zeichnen. Der Flug wird erzählt.' }); B.ab = ab; hole(); });
}
function raus() { B.probe = 0; B.nachher = null; B.sagt = ''; b_lies(); menue(); } // zurück ins Menü, das Leben steht wieder dort, wo es gespeichert ist
/* Alle Einsätze der gebauten Akte, der Reihe nach: { id, akt, d, n Name, art }. B.pakt ist der aufgeschlagene Akt */
const PROBEN_AKTE = 11, einsatzSzene = id => Object.values(SZ).find(s => new RegExp(`^! ${id}$`, 'm').test(s.t));
function proben() {
  B.m = 'warten'; Promise.all(Array.from({ length: PROBEN_AKTE + 1 }, (_, i) => k2Lade(i))).then(() => { if (B.m !== 'warten') return; B.proben = Object.entries(EINS).map(([id, E]) => ({ id, akt: einsatzSzene(id).akt, d: E.probe?.d || einsatzSzene(id).z[0], n: E.n, art: E.art, teil: E.modul === 'boden' ? 1 : /^(Handwerk|Werkbank|Wirtschaft|Aushalten)$/.test(E.art) ? 2 : 0 })).sort((a, b) => a.d < b.d ? -1 : 1); B.m = 'proben'; }, () => fehler('Die Akten ließen sich nicht laden. Bitte die Verbindung prüfen.', proben));
}
function probe(id = 'niemandsland', nochmal = 0) {
  B.m = 'warten'; Promise.all(Array.from({ length: PROBEN_AKTE + 1 }, (_, i) => k2Lade(i))).then(() => { if (B.m !== 'warten') return;
    const s = einsatzSzene(id), P = EINS[id].probe || {}, L = B.L = neuesLeben(1116); B.probe = id; L.akt = s.akt; L.d = P.d || s.z[0]; L.stn = P.stn || s.wo.at(-1); for (const p of (P.kennt || '').split(' ')) if (p) person(L, p).kennt = 1; for (const f of (P.hat || '').split(' ')) if (f) L.buch[f] = { d: L.d }; B.fakten = undefined; szene({ id: s.id, r: P.r || {} });
    if (nochmal) for (let z = null; z?.k !== 'einsatz'; z = B.ab.weiter()) if (z?.k === 'wahl') B.ab.waehle(0);
    if (nochmal) fuss(id); // gleich zum Losgehen
  }, () => fehler('Der Einsatz ließ sich nicht laden. Bitte die Verbindung prüfen.', () => probe(id)));
}
function probeEnde() { const id = B.probe; B.m = 'blatt'; neuesBlatt('formular'); setzeZeile({ k: 'amt', t: 'Ende der Probe' }); setzeZeile({ k: 'text', t: EINS[id].schluss }); for (const z of B.z) z.s = z.n; B.wahl = ['Noch einmal', 'Eine andere Probe', 'Zurück zum Menü']; B.danach = i => { B.wahl = null; if (!i) return probe(id, 1); raus(); if (i === 1) proben(); }; }
/* Liste der Proben: oben ein Reiter je Akt, darunter zwei Spalten mit einer Karte je Einsatz */
const probenReiter = () => { const auf = B.pakt || PROBEN_AKTE, b = 424 / PROBEN_AKTE; return Array.from({ length: PROBEN_AKTE }, (_, i) => ({ nr: i + 1, an: i + 1 === auf, x: 28 + i * b, b: b - 5 })); }; // die Reiter zeigen nur ihre Nummer, der Titel des offenen Akts steht darunter
/* Hat ein Akt mehr als zwanzig Einsätze, kommt eine zweite Reihe Reiter dazu: Flüge, zu Fuß, Werkbank (B.pteil), sonst wären die Karten zu klein für den Finger */
const probenAkt = () => B.proben.filter(p => p.akt === (B.pakt ||= PROBEN_AKTE)), probenTeile = () => { const l = probenAkt(); return l.length > 20 ? ['FLÜGE', 'ZU FUSS', 'WERKBANK'].map((n, i) => ({ nr: i, n: `${n} (${l.filter(p => p.teil === i).length})`, an: i === (B.pteil || 0), x: 28 + i * 142.7, b: 138.6 })) : []; };
const probenKarten = () => { const T = probenTeile(), l = probenAkt().filter(p => !T.length || p.teil === (B.pteil || 0)), y0 = T.length ? 212 : 168, h = Math.min(66, (780 - y0) / Math.ceil(l.length / 2) - 7); return l.map((p, i) => ({ ...p, x: i % 2 ? 243 : 28, b: 209, y: y0 + (i >> 1) * (h + 7), h })); };
function zeigProben() {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); schreib('‹', 24, 33, 36, 'jost', CREME, 'center'); schreib('Proben', 240, 30, 22, 'jost', CREME, 'center', 800); schreib('Einzelne Tage aus einem Leben. Nichts davon wird gespeichert.', 240, 62, 15, 'jost', '#b8a888', 'center');
  for (const k of probenReiter()) { rahmen(k.x, 82, k.b, 42, k.an ? 'rgba(143,58,38,.95)' : undefined); schreib(ROEM[k.nr], k.x + k.b / 2, 109, 17, 'jost', k.an ? CREME : '#b8a888', 'center', 800); if (k.an) schreib(`Akt ${ROEM[k.nr]}: ${AKTE[k.nr].titel}`, 240, 151, 19, 'jost', CREME, 'center', 800); }
  for (const k of probenTeile()) { rahmen(k.x, 164, k.b, 38, k.an ? 'rgba(236,228,207,.92)' : undefined); schreib(k.n, k.x + k.b / 2, 188, 14, 'jost', k.an ? '#2a241c' : '#b8a888', 'center', 800); }
  for (const k of probenKarten()) { rahmen(k.x, k.y, k.b, k.h); let s = 17.5; for (; s > 12 && (schrift(s, 'jost', 800), g.measureText(k.n).width > k.b - 22); s -= .5); schreib(k.n, k.x + 11, k.y + k.h / 2 - 3, s, 'jost', CREME, 'left', 800); schrift(14, 'jost', 800); const platz = k.b - 30 - g.measureText(k.art).width; schrift(14, 'jost'); let m = monatText(k.d); if (g.measureText(m).width > platz) m = m.replace(/^(\p{L}{3})\p{L}{2,}/u, '$1.'); schreib(m, k.x + 11, k.y + k.h / 2 + 18, 14, 'jost', '#b8a888'); schreib(k.art, k.x + k.b - 11, k.y + k.h / 2 + 18, 14, 'jost', '#c98d6a', 'right', 800); }
}

function rahmen(x, y, w, h, c = 'rgba(30,27,23,.95)') { g.fillStyle = c; g.strokeStyle = 'rgba(236,228,207,.55)'; g.lineWidth = 1.2; g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); g.stroke(); }
function schreib(s, x, y, px, f, c, al = 'left', w = 400) { schrift(px, f, w); g.textAlign = al; g.fillStyle = c; g.fillText(s, x, y); }
/* Antwortknöpfe am unteren Rand; liefert die oberste Kante */
function knoepfe() {
  if (!B.wahl) return UNTEN_Y; if (B.wahl.kn) return B.wahl.oben;
  const satz = (t, px, dick) => { if (!t) return []; schrift(px, 'jost', dick); const o = umbruch(t, 400); let w = 400; while (o.length > 1 && w > 200 && umbruch(t, w - 12).length === o.length) w -= 12; return umbruch(t, w); }; /* Zeilen gleich lang */ let y = UNTEN_Y; const kn = [], n = B.wahl.length;
  for (let i = n - 1; i >= 0; i--) { const q = B.wahl[i], u = satz(q.u, 15.5), z = satz(q.t ?? q, 18, u.length ? 800 : 400), h = z.length * 22 + u.length * 18 + (u.length ? n > 4 ? 17 : 22 : 24); y -= h; kn[i] = { y, h, z, u, rand: u.length ? n > 4 ? 23 : 26 : 30 }; y -= n > 4 ? 7 : 9; }
  const fz = satz(B.wahl.frage, 19, 800); y -= fz.length ? fz.length * 24 + 4 : 0; Object.assign(B.wahl, { kn, fz, fy: y, oben: y - (fz.length ? 12 : 7) }); return B.wahl.oben;
}
function zeigBlatt(dt) {
  const y0 = -XT, hh = H + XT + XB, kn = B.wahl && (fertigGetippt() || B.m === 'ende') ? 1 : 0; B.auf = Math.max(0, Math.min(1, (B.auf || 0) + (kn ? dt * 5 : -1))); const unten = B.wahl ? knoepfe() : UNTEN_Y - 14;
  g.drawImage(tisch(), 0, y0, W, hh); B.fall = Math.min(1, B.fall + dt * 4.5); const e = 1 - (1 - B.fall) ** 3, [w, dx] = B.kippe;
  if (B.blaetter > 1) for (const [a, x] of [[.018, 6], [-.014, -5]]) { g.save(); g.translate(240 + x, 420); g.rotate(a); g.globalAlpha = .55; g.drawImage(papier('maschine'), -226, -372, 452, 1000); g.globalAlpha = 1; g.restore(); }
  g.save(); g.translate(240 + dx, 420 + (1 - e) * 90); g.rotate(w + (1 - e) * .05); g.globalAlpha = Math.min(1, e * 1.4);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-222, -366, 452, 1000); g.drawImage(papier(B.blatt), -226, -372, 452, 1000); g.restore(); g.globalAlpha = 1;
  /* Text */
  let oben = OBEN; if (B.blatt === 'kalender') { kalender(); oben = 330; }
  if (B.fall >= 1) { const o = B.z.find(z => z.male); if (o) { const m = o.male; o.male = null; try { o.bild = m(Math.max(1.3, Math.min(2, DPR * .9))); } catch (f) { console.error(f); } } }
  const l = B.z.at(-1), ende = l ? l.y + l.h : 0, sicht = unten - oben - 6; const tz = B.z.find(z => z.s < z.n); if (tz && B.fall > .6 && !(B.z.some(z => z.y <= tz.y && (z.male || z.bild && z.a < .7)))) tz.s = Math.min(tz.n, tz.s + tz.cps * dt);
  if (!B.zieh) { if (B.m !== 'ende' && !B.frei) B.yz = Math.max(0, ende - sicht); B.y += (B.yz - B.y) * Math.min(1, dt * 9); } B.max = Math.max(0, ende - sicht);
  g.save(); g.beginPath(); g.rect(0, oben - 14, W, sicht + 20); g.clip(); g.textBaseline = 'alphabetic';
  for (const z of B.z) {
    let y = oben + z.y - B.y; if (y > oben + sicht + 10 || y + z.h < oben - 20) continue; if (tz && z.y > tz.y) break; z.a = Math.min(1, z.a + dt * 5); g.globalAlpha = e * (z.cps ? 1 : z.a);
    if (z.k === 'bild' || z.k === 'rede') {
      if (!z.bild) { z.a = 0; continue; } g.globalAlpha = e * z.a; g.drawImage(z.bild, BILDX, y, BB, z.bild.h); if (z.k === 'bild') continue;
      schrift(11.5, 'jost', 800); const w_ = g.measureText(z.name).width + 14, X = z.links ? BILDX + 7 : BILDX + BB - 7 - w_, Y = y + z.h - 12 - 24; g.fillStyle = '#191512'; g.fillRect(X, Y, w_, 18); g.fillStyle = '#f1e9d7'; g.textAlign = 'left'; g.fillText(z.name, X + 7, Y + 13);
      let n = z.s, Z = y + z.ty; schrift(z.px, z.f, z.w); g.fillStyle = z.c; for (const t of z.l) { if (n <= 0) break; const x = z.tx - g.measureText(t).width / 2; g.fillText(n >= t.length ? t : t.slice(0, Math.floor(n)), x, Z + z.px * .82); n -= t.length; Z += z.lh; } continue;
    }
    let n = z.s; schrift(z.px, z.f, z.w); g.textAlign = 'left'; g.fillStyle = z.c; for (const t of z.l) { if (n <= 0) break; g.fillText(n >= t.length ? t : t.slice(0, Math.floor(n)), RAND, y + z.px * .92); n -= t.length; y += z.lh; }
    if (z.k === 'amt' && B.blatt === 'formular') { g.fillStyle = 'rgba(34,29,24,.5)'; g.fillRect(RAND, y - 1, BREIT, 1); }
  }
  g.restore(); g.globalAlpha = 1;
  if (B.max > 0 && B.y > 4) { const q = g.createLinearGradient(0, oben - 16, 0, oben + 16), c = farbe(ART[B.blatt][0]).join(','); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(24, oben - 16, 432, 32); }
  /* Knöpfe */
  if (B.wahl && B.auf > 0) { g.globalAlpha = B.auf; const q = g.createLinearGradient(0, unten - 14, 0, unten + 26); q.addColorStop(0, 'rgba(20,16,12,0)'); q.addColorStop(1, 'rgba(20,16,12,.86)'); g.fillStyle = q; g.fillRect(0, unten - 14, W, H + XB - unten + 14);
    B.wahl.fz.forEach((t, i) => schreib(t, 240, B.wahl.fy + 18 + i * 24, 19, 'jost', '#ecc98a', 'center', 800));
    for (const k of B.wahl.kn) { rahmen(28, k.y, 424, k.h); k.z.forEach((t, i) => schreib(t, 240, k.y + k.rand + i * 22, 18, 'jost', CREME, 'center', k.u.length ? 800 : 400)); k.u.forEach((t, i) => schreib(t, 240, k.y + k.rand + k.z.length * 22 - 2 + i * 18, 15.5, 'jost', '#cbbf9f', 'center')); } g.globalAlpha = 1; }
  else if (fertigGetippt() && !B.wahl) { const a = .45 + .35 * Math.sin(B.t * 3.2); g.fillStyle = `rgba(34,29,24,${a})`; g.beginPath(); g.moveTo(424, 762); g.lineTo(440, 762); g.lineTo(432, 772); g.fill(); }
}
function kalender() {
  const d = B.kal, wt = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][new Date(tagNr(d) * TAG).getUTCDay()];
  g.fillStyle = ROT; g.fillRect(22, OBEN - 4, 436, 44); schreib(`${MONATE[+d.slice(5, 7) - 1].toUpperCase()} ${d.slice(0, 4)}`, 240, OBEN + 27, 25, 'jost', CREME, 'center', 800);
  schreib(String(+d.slice(8)), 240, OBEN + 208, 190, 'gothic', TINTE, 'center'); schreib(wt, 240, OBEN + 244, 24, 'jost', GRAU, 'center');
}
function kopfzeile() { // zurück, Datum, Logbuch
  const q = g.createLinearGradient(0, -30, 0, 50); q.addColorStop(0, 'rgba(14,11,8,0)'); q.addColorStop(.5, 'rgba(14,11,8,.62)'); q.addColorStop(1, 'rgba(14,11,8,0)'); g.fillStyle = q; g.fillRect(0, -30, W, 80);
  schreib('‹', 24, 33, 36, 'jost', CREME, 'center'); const t = B.heft ? 'Logbuch' : B.m === 'ende' ? 'Schluss' : monatText(B.L.d); schreib(t, 240, 28, 19, 'jost', CREME, 'center', 800); if (B.heft || B.m === 'ende' || B.probe) return;
  B.neu = Math.max(0, B.neu - FDT_); const n = B.neu > 0 ? .5 + .5 * Math.sin(B.neu * 9) : 0; g.fillStyle = n ? `rgb(${143 + 93 * n | 0},${44 + 160 * n | 0},${28 + 120 * n | 0})` : ROT; g.fillRect(441, 9, 22, 27); g.fillStyle = CREME; g.fillRect(446, 15, 13, 7); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(441, 9, 3, 27);
}
let FDT_ = 0;
function zeigAkt(dt) {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); const A = AKTE[B.akt], P_ = B.pl; let y = 330;
  if (P_) { P_.druck(); if (B.riss && P_.bereit && P_.offen < 1) { if (!P_.offen) snd('wisch', { v: 1 }); P_.offen = Math.min(1, P_.offen + dt * 1.7); }
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(44, 22, 400, 668); P_.zeig(g, 38, 14, 404); g.fillStyle = '#a8a294'; for (const [a, b] of [[46, 22], [434, 22]]) { g.beginPath(); g.arc(a, b, 3.5, 0, 7); g.fill(); } y = 726; }
  schreib(`AKT ${ROEM[B.akt]}`, 240, y, 25, 'gothic', '#b8a888', 'center'); schreib(A.titel, 240, y + 34, 31, 'jost', CREME, 'center', 800); const [a, b] = A.z.map(q => q.slice(0, 4)); schreib(a === b ? a : `${a} bis ${b}`, 240, y + 58, 17, 'jost', '#b8a888', 'center');
}
function zeigMenue(dt) {
  B.titel.druck(); g.fillStyle = '#5a6265'; g.fillRect(0, -XT, W, H + XT + XB); const s = 1 + XT / H; B.titel.zeig(g, W * (1 - s) / 2, -XT, W * s); B.ein = Math.min(1, (B.ein || 0) + dt * 4); g.globalAlpha = B.ein;
  const q = g.createLinearGradient(0, 470, 0, 640); q.addColorStop(0, 'rgba(20,24,26,0)'); q.addColorStop(1, 'rgba(20,24,26,.9)'); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(0, 470, W, H + XB - 470); g.globalAlpha = B.ein;
  for (const { 0: t, 2: u, y, h } of TASTE.menue()) { rahmen(70, y, 340, h); schreib(t, 240, u ? y + 26 : y + h / 2 + 7, h < 50 ? 17 : 20, 'jost', CREME, 'center', 800); if (u) schreib(u, 240, y + 45, 14.5, 'jost', '#b8a888', 'center'); }
  schreib('Im Bau: Akt I bis X sind spielbar, danach geht es im Zeitraffer weiter.', 240, 792, 14, 'jost', '#a9a08c', 'center'); g.globalAlpha = 1;
}
/* ----- Logbuch: Lebenslauf, Notizen (Tatsachen) und Menschen des jetzigen Lebens, dazu die früheren Leben.
   Offen aus dem Menü und mitten im Leben. Ein früheres Leben klappt beim Antippen seine Stationen auf. ----- */
const REITER = [['Lebenslauf', 84], ['Notizen', 196], ['Menschen', 298], ['Früher', 396]];
const wegZeilen = (weg, L) => weg.filter(([id]) => STN[id]).map(([id, d, h]) => [monatText(d) + (h !== 'hannes' ? ', ' + nameVon(L, h) : ''), STN[id].n + (STN[id].ort && !STN[id].n.includes(STN[id].ort) ? ', ' + STN[id].ort : '')]);
function heftAuf(n = 0, offen = -1) {
  const L = B.L; let z = [];
  if (n === 3) z = B.alben.map((a, i) => [`1910 bis ${a.b}`, `${a.n}, ${a.s} Stationen. Zuletzt: ${a.e}`, i === offen && a.w ? a.w.filter(([id]) => STN[id]).map(([id, d]) => `${d.slice(0, 4)}  ${STN[id].n}`) : []]).reverse();
  else if (!L) z = [];
  else if (n === 1) z = Object.entries(L.buch).filter(([k]) => FAKTEN[k]).sort((a, b) => a[1].d < b[1].d ? -1 : 1).map(([k, f]) => [monatText(f.d) + (f.h && f.h !== L.held ? ', ' + L.leute[f.h]?.vor || LEUTE[f.h].vor : ''), FAKTEN[k]]);
  else if (n === 0) z = wegZeilen(L.weg, L);
  else z = Object.keys(LEUTE).filter(p => p !== L.held && !LEUTE[p].real && eigen(L, p, 'kennt') && (LEUTE[p].geb || L.leute[p]?.geb) && !(L.leute[p]?.geb > L.d)).map(p => { const s = L.leute[p] || {}, tot = s.tot && s.tot <= L.d;
    return [p === L.ehe ? 'verheiratet mit dir' : KINDER.includes(p) ? `${mannVon(L, p) ? 'dein Sohn' : 'deine Tochter'}, geboren ${s.geb.slice(0, 4)}` : LEUTE[p].w || '', nameVon(L, p) + (tot ? `, † ${monatText(s.tot)}` : s.fort ? '. Kein Lebenszeichen mehr.' : '')]; }).reverse();
  schrift(18, 'typ'); let y = 0; const o = z.reverse().map(([k, t, mehr = []]) => { const l = [t, ...mehr].flatMap(t => umbruch(t, BREIT)), q = { k, l, y }; y += 24 + l.length * 24 + 10; return q; }); if (!o.length) o.push({ k: '', l: [n === 3 ? 'Noch kein Leben zu Ende gelebt.' : L ? 'Noch leer.' : 'Noch kein Leben begonnen.'], y: 0 });
  if (n === 3 && B.heft?.n === 3) B.yz = B.y; else B.yz = B.y = 0; B.heft = { n, z: o, h: y, offen };
}
function zeigListe(z, h, reiter) {
  g.drawImage(tisch(), 0, -XT, W, H + XT + XB); g.drawImage(papier('maschine'), 14, 48, 452, 1000); const y0 = reiter ? 112 : 70, sicht = 780 - y0; B.max = Math.max(0, h - sicht); if (!B.zieh) { B.yz = Math.max(0, Math.min(B.max, B.yz)); B.y += (B.yz - B.y) * .25; }
  if (reiter) REITER.forEach(([t, x], i) => { const an = i === B.heft.n; schreib(t, x, 86, 18, 'jost', an ? ROT : GRAU, 'center', an ? 800 : 400); if (an) { const w = g.measureText(t).width; g.fillStyle = ROT; g.fillRect(x - w / 2, 94, w, 2); } });
  g.save(); g.beginPath(); g.rect(0, y0 - 6, W, sicht + 6); g.clip(); for (const q of z) { const y = y0 + q.y - B.y; if (y > 790 || y < y0 - 200) continue; schreib(q.k, RAND, y + 14, 14.5, 'jost', ROT, 'left', 800); q.l.forEach((t, i) => schreib(t, RAND, y + 38 + i * 24, 18, 'typ', TINTE)); } g.restore();
}
function zeig(dt) {
  const roh = dt; dt = Math.min(dt, .1); FDT_ = dt; B.t += dt; g.textBaseline = 'alphabetic';
  if (B.heft) { zeigListe(B.heft.z, B.heft.h, 1); return kopfzeile(); }
  if (B.m === 'einsatz') return B.mod.zeig(roh); if (B.m === 'menue') return zeigMenue(dt); if (B.m === 'proben') return zeigProben(); if (B.m === 'akt') return zeigAkt(dt);
  if (B.m === 'warten') { g.drawImage(tisch(), 0, -XT, W, H + XT + XB); schreib(B.sagt || 'Die Akte wird geholt …', 240, 400, 22, 'jost', CREME, 'center'); return; }
  zeigBlatt(dt); kopfzeile();
}
/* ----- Eingabe ----- */
function tipp(x, y) {
  if (B.m === 'einsatz') return;
  if (y < 52 && x < 70 && (B.heft || B.m !== 'menue')) { snd('klack', { v: .6 }); return zurueck(); }
  if (B.heft) { if (y > 62 && y < 104) { snd('tok', { v: .5 }); B.heft.n = -1; heftAuf(x < 140 ? 0 : x < 247 ? 1 : x < 347 ? 2 : 3); }
    else if (B.heft.n === 3 && B.alben.length) { const i = B.heft.z.reduce((n, q, k) => 112 + q.y - B.y <= y ? k : n, -1); if (i >= 0 && B.alben[i]?.w) { snd('tok', { v: .5 }); klappe(i); } } return; }
  if (B.m === 'menue') { const t = TASTE.menue().find(t => y >= t.y - 3 && y < t.y + t.h + 4); if (x > 60 && x < 420 && t) { snd('klack', { v: .7 }); if (t[1] !== neu) B.frage = 0; t[1](); } else B.frage = 0; return; }
  if (B.m === 'proben') { const auf = k => x >= k.x - 3 && x < k.x + k.b + 3, r = y > 76 && y < 130 && probenReiter().find(auf), q = y > 160 && y < 207 && probenTeile().find(auf), k = probenKarten().find(k => auf(k) && y >= k.y - 3 && y < k.y + k.h + 3); if (r) { snd('blatt', { v: .7 }); B.pakt = r.nr; } else if (q) { snd('blatt', { v: .6 }); B.pteil = q.nr; } else if (k) { snd('klack', { v: .7 }); probe(k.id); } return; }
  if (B.m === 'akt') { const p = B.pl; if (!p) return weiter(); if (!p.fertig) return; if (!p.p.riss || p.offen >= 1) { B.pl = null; return weiter(); } B.riss = 1; return; }
  if (B.m !== 'blatt' && B.m !== 'ende') return;
  if (y < 52 && x > 410 && B.m === 'blatt' && !B.probe) { snd('blatt', { v: .7 }); B.neu = 0; return heftAuf(0); }
  if (B.wahl && (fertigGetippt() || B.m === 'ende')) { knoepfe(); const i = B.wahl.kn.findIndex(k => y >= k.y - 4 && y < k.y + k.h + 5); if (i >= 0 && x > 16 && x < 464 && B.auf > .5) { const f = B.danach; B.wahl = null; B.danach = null; B.frei = 0; B.auf = 0; snd('klack', { v: .7 }); f(i); } return; }
  B.frei = 0; tippe();
}
/* Im Einsatz gehen die Finger einzeln an ihn (id, art und Maustaste), sonst zählt nur einer */
function ab(x, y, ...r) { if (B.m === 'einsatz') return B.mod.ab(x, y, ...r); B.touch = r[1] !== 'mouse'; B.zieh = { x, y, y0: B.y, weit: 0 }; }
function zieh(x, y, id) { if (B.m === 'einsatz') return B.mod.zieh(x, y, id); const z = B.zieh; if (!z) return; if (Math.abs(y - z.y) > 9) z.weit = 1; if (z.weit && (B.max > 0 || B.y > 0)) { B.y = B.yz = Math.max(0, Math.min(B.max || 0, z.y0 + z.y - y)); B.frei = 1; } }
function los(x, y, id) { if (B.m === 'einsatz') return B.mod.los(x, y, id); const z = B.zieh; B.zieh = null; if (z && !z.weit) tipp(x, y); }
/* Zurück: Heft zu, sonst ins Menü, von dort zur Auswahl der Kampagne */
function zurueck() { if (B.m === 'einsatz' && B.mod.zurueck()) return true; if (B.probe) { raus(); return true; } if (B.heft) { B.heft = null; B.frei = 0; B.y = B.yz = 0; return true; } if (B.m === 'menue') { k2Zu(); return true; } raus(); return true; }
function auf() { b_lies(); menue(); B.ein = 0; return schriften(); }
/* Für die Auswahl der Kampagne: das Titelplakat drucken, sobald seine Schriften da sind, und sagen, wo das Leben steht */
function vor() { return schriften(SCHRIFTEN.filter(([, f]) => ['jost', 'jost-fett', 'league-gothic'].includes(f))).then(() => { if (!B.titel) B.titel = new Plakat(PLAKATE[0]); }); }
function stand() { const { L, alben } = gespeichert(); return L ? `${nameVon(L, L.held)}, ${monatText(L.d)}` : alben.length ? `${alben.length === 1 ? 'Ein Leben' : alben.length + ' Leben'} im Logbuch` : ''; } // fasst das laufende Leben nicht an: Die Auswahl fragt manchmal erst, wenn man schon spielt
/* Werkzeug für die Einsätze zu Fuß (src/k2/boden): derselbe Zufall, dieselben Pinsel. malen(saat, maß, f) stellt den Pinsel ein und danach zurück */
function malen(saat, mass, f) { const R0 = RR, M0 = MS; RR = wuerfler(saat); MS = mass; try { return f(); } finally { RR = R0; MS = M0; } }
K2.werk = { wuerfler, leinwand, stift, kacheln, malen, strich, umriss, flaeche, lasur, koerper, rund, strichlage, spritzer, blase, linie, eck, SW, PAP, GR, schreib, schrift, umbruch, rahmen, papier, TINTE, ROT, CREME, GRAU };
Object.assign(K2, { ablauf, pruefeBild, liesBild, tuBild, buehne: { B, probenKarten, auf, vor, stand, zeig, ab, zieh, los, tipp, zurueck, taste(c) { if (B.m === 'einsatz') B.mod.taste(c); }, abbruch(id) { B.zieh = null; if (B.m === 'einsatz') B.mod.abbruch(id); } }, PLAKATE, Plakat });

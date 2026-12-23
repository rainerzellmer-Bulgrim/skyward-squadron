/* ===== TON: Mischpult, Klangbank, Abspielen =====
   Klänge kommen aus 04-klang.js und werden im Hintergrund (Worker) gerendert; ein Klang, der noch fehlt, bleibt still.
   Busse: sfx (Effekte), eng (Motoren), amb (Umgebung), mus (Musik), ui (Bedienung) -> duck (Funk senkt ab) -> Gesamt -> Tiefpass (Pause) -> Kompressor.
   Alle Busse schicken einen Anteil in einen gemeinsamen Hall. Lautstärken aus SAVE.snd (g gesamt, s Effekte, m Musik, a Umgebung).
   MX: Grundpegel je Klang (g), Bus (b), Hallanteil (rv), höchstens n Stimmen, Mindestabstand gap (s), Vorrang p. */
const MX = {
  eng: { b: 'eng', g: .32 }, drone: { b: 'eng', g: .4 }, wind: { b: 'amb', g: .2 }, roll: { b: 'eng', g: .5 },
  mg77: { b: 'sfx', g: .3, n: 4, gap: .045, rv: .08 }, can20: { b: 'sfx', g: .55, n: 3, gap: .07, rv: .15, p: 2 },
  en50: { b: 'sfx', g: .32, n: 3, gap: .1, rv: .25 }, aa25: { b: 'sfx', g: .3, n: 3, gap: .12, rv: .35 }, aa5: { b: 'sfx', g: .38, n: 2, gap: .25, rv: .4 },
  flak: { b: 'sfx', g: .55, n: 4, gap: .08, rv: .5, p: 2 }, hitP: { b: 'sfx', g: .75, n: 2, gap: .06, rv: .05, p: 3 }, hitE: { b: 'sfx', g: .32, n: 3, gap: .04, rv: .1 },
  hitShip: { b: 'sfx', g: .4, n: 2, gap: .15, rv: .25 }, whiz: { b: 'sfx', g: .5, n: 2, gap: .12, rv: .05, p: 2 },
  boomS: { b: 'sfx', g: .7, n: 4, gap: .06, rv: .45, p: 3 }, boomM: { b: 'sfx', g: .8, n: 3, gap: .1, rv: .5, p: 3 }, boomL: { b: 'sfx', g: .9, n: 2, gap: .2, rv: .55, p: 4 },
  blast: { b: 'sfx', g: 1, n: 1, rv: .6, p: 5 }, splash: { b: 'sfx', g: .55, n: 3, gap: .1, rv: .3 }, geysir: { b: 'sfx', g: .7, n: 2, gap: .2, rv: .4 }, crunch: { b: 'sfx', g: .6, n: 2, gap: .15, rv: .3 },
  passR: { b: 'sfx', g: .5, n: 2, gap: .5, rv: .2, p: 2 }, passI: { b: 'sfx', g: .5, n: 2, gap: .5, rv: .2, p: 2 }, passB: { b: 'sfx', g: .6, n: 1, gap: 1, rv: .25, p: 2 },
  rOn: { b: 'ui', g: .45, n: 1 }, rOff: { b: 'ui', g: .4, n: 1 }, rBed: { b: 'ui', g: .14 },
  siren: { b: 'amb', g: .6, n: 1, rv: .5 }, rin: { b: 'ui', g: .45, n: 1, rv: .4 }, bonsho: { b: 'mus', g: .7, n: 1, rv: .6 }, moku: { b: 'ui', g: .5, n: 1, rv: .3 },
  kamera: { b: 'sfx', g: .3, n: 2, gap: .09 }, wander: { b: 'amb', g: .5 }, klack: { b: 'ui', g: .45, n: 2, gap: .05, rv: .3 }, tok: { b: 'ui', g: .4, n: 2, gap: .05, rv: .2 }, blatt: { b: 'ui', g: .35, n: 1, gap: .15 }, wisch: { b: 'ui', g: .3, n: 1, gap: .2 },
  puff: { b: 'eng', g: .5, n: 2, gap: .08 }, fall: { b: 'sfx', g: .55, n: 1, rv: .3 },
  wellen: { b: 'amb', g: .5 }, nacht: { b: 'amb', g: .5 }, grille: { b: 'amb', g: .5 }, dschungel: { b: 'amb', g: .5 }, flugfeld: { b: 'amb', g: .45 }, raum: { b: 'amb', g: .6 },
  uhr: { b: 'amb', g: .35 }, regen: { b: 'amb', g: .5 }, feuer: { b: 'amb', g: .5 }, sturm: { b: 'amb', g: .75 }, peng: { b: 'sfx', g: .7, n: 1, rv: .8, p: 4 }, bombreg: { b: 'sfx', g: .5, n: 2, gap: .3, rv: .4, p: 3 }, grollen: { b: 'amb', g: .6 },
  lok: { b: 'amb', g: .5 }, pfiff: { b: 'sfx', g: .55, n: 2, gap: .2, rv: .5, p: 3 }, pfiffl: { b: 'sfx', g: .6, n: 1, rv: .6, p: 4 }, dampf: { b: 'sfx', g: .5, n: 1, gap: 1, rv: .3, p: 2 }, fingerpfiff: { b: 'sfx', g: .34, n: 1, rv: .25, p: 3 },
  taiko: { b: 'mus', g: .8, n: 4, rv: .45 }, shime: { b: 'mus', g: .45, n: 4, rv: .3 }, koto: { b: 'mus', g: .55, n: 10, rv: .5 }, shaku: { b: 'mus', g: .42, n: 2, rv: .6 },
  pad: { b: 'mus', g: .4 }, padT: { b: 'mus', g: .4 },
};
/* Was zuerst gerendert wird: Bedienung und Flug, dann Kampf, Musik, Umgebung */
const KPRIO = ['klack', 'tok', 'blatt', 'hall', 'eng', 'wind', 'mg77', 'can20', 'hitP', 'hitE', 'boomS', 'en50', 'whiz', 'flak', 'splash', 'pad', 'taiko', 'rOn', 'rOff', 'rBed', 'rin', 'moku', 'shime', 'koto', 'shaku', 'padT',
  'boomM', 'passR', 'passI', 'crunch', 'aa25', 'aa5', 'puff', 'fall', 'wisch', 'kamera', 'hitShip', 'boomL', 'geysir', 'drone', 'passB', 'grille', 'wellen', 'nacht', 'flugfeld', 'raum', 'bonsho', 'dschungel', 'feuer', 'uhr', 'regen', 'roll', 'grollen', 'siren', 'blast', 'sturm', 'bombreg', 'peng', 'wander', 'lok', 'pfiff', 'pfiffl', 'dampf', 'fingerpfiff'];
let ac = null, AB = null, KW = null; const KB = {}, KQ = [], KP = new Set(), VO = [], LP = {}, KT = {};
const canSnd = typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
if (!SAVE.snd) SAVE.snd = { g: .8, s: 1, m: .7, a: .8 };
/* Kontext beim ersten Antippen anlegen (Browser verlangen eine Geste) */
const au = () => {
  if (!canSnd) return;
  if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); mkBus(); for (const k in KB) KB[k] = KB[k].map(b => b && b.raw ? mkBuf(b.raw) : b); kPump(); } catch (e) { ac = null; return; }
  if (ac.state === 'suspended') ac.resume();
};
function mkBus() {
  const c = ac, G = (g = 1) => { const n = c.createGain(); n.gain.value = g; return n; };
  const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 8; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22;
  const lim = c.createDynamicsCompressor(); lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .1;
  const muf = c.createBiquadFilter(); muf.type = 'lowpass'; muf.frequency.value = 20000; muf.Q.value = .5;
  const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 42; hp.Q.value = .55; const hp2 = c.createBiquadFilter(); hp2.type = 'highpass'; hp2.frequency.value = 42; hp2.Q.value = 1.3; // Tiefstbass, den kein Handylautsprecher wiedergibt, kostet nur Aussteuerung
  const out = G(), duck = G(), duckM = G(), rv = c.createConvolver(), rvG = G(.55);
  out.connect(muf); muf.connect(hp); hp.connect(hp2); hp2.connect(comp); comp.connect(lim); lim.connect(c.destination); rv.connect(rvG); rvG.connect(out); duck.connect(out); duckM.connect(out);
  AB = { out, muf, duck, duckM, rv, lim, rvIn: G(), b: {} }; AB.rvIn.connect(rv);
  for (const k of ['sfx', 'eng', 'amb', 'ui']) { AB.b[k] = G(); AB.b[k].connect(duck); }
  AB.b.mus = G(); AB.b.mus.connect(duckM); sndVol();
  rvSet();
}
/* Hall: der Faltungshall verlangt die Abtastrate des Kontexts, also umrechnen */
function rvSet() {
  const h = KB.hall && KB.hall[0]; if (!AB || !h || AB.rvOk) return; const k = ac.sampleRate / h.sampleRate, n = Math.floor(h.length * k), b = ac.createBuffer(h.numberOfChannels, n, ac.sampleRate);
  for (let c = 0; c < h.numberOfChannels; c++) { const s = h.getChannelData(c), d = b.getChannelData(c); for (let i = 0; i < n; i++) { const x = i / k, j = x | 0, q = x - j; d[i] = j + 1 < s.length ? s[j] * (1 - q) + s[j + 1] * q : 0; } }
  AB.rv.buffer = b; AB.rvOk = 1;
}
/* Regler anwenden (0..1, quadratisch, damit leise Stellungen fein einstellbar sind) */
function sndVol() { if (!AB) return; const s = SAVE.snd, q = v => v * v, T = ac.currentTime; AB.out.gain.setTargetAtTime(q(s.g), T, .05); for (const k of ['sfx', 'eng', 'ui']) AB.b[k].gain.setTargetAtTime(q(s.s), T, .05); AB.b.amb.gain.setTargetAtTime(q(s.a), T, .05); AB.b.mus.gain.setTargetAtTime(q(s.m), T, .05); }
function mkBuf(o) { const n = o.ch[0].length, b = ac ? ac.createBuffer(o.ch.length, n, o.sr) : new AudioBuffer({ length: n, numberOfChannels: o.ch.length, sampleRate: o.sr }); o.ch.forEach((c, i) => b.copyToChannel(c, i)); return b; }
/* ---- Klangbank: Rendern im Worker (sonst im Hauptthread, ein Klang pro Durchgang) ---- */
function kNeed(k, front) { if (!canSnd || !MX[k] && k !== 'hall') return; const n = Klang.n(k); for (let v = 0; v < n; v++) { const id = k + ':' + v; if ((KB[k] && KB[k][v]) || KP.has(id) || KQ.includes(id)) continue; front ? KQ.unshift(id) : KQ.push(id); } kPump(); }
function kDone(id, o) {
  KP.delete(id); const [k, v] = id.split(':'); (KB[k] || (KB[k] = []))[+v] = ac || typeof AudioBuffer !== 'undefined' ? mkBuf(o) : { raw: o };
  if (k === 'hall') rvSet(); kPump();
}
function kPump() {
  if (!canSnd || !KQ.length) return;
  if (KW === null) { KW = []; try { const url = URL.createObjectURL(new Blob([`(${klangModule})(self);onmessage=e=>{const[k,v]=e.data.split(':'),r=Klang.render(k,+v);postMessage({id:e.data,sr:r.sr,ch:r.ch},r.ch.map(c=>c.buffer))}`], { type: 'text/javascript' })); const w = new Worker(url); w.job = null; w.onmessage = e => { w.job = null; kDone(e.data.id, e.data); }; w.onerror = e => { e.preventDefault(); if (w.job) { KP.delete(w.job); KQ.unshift(w.job); } w.terminate(); KW = []; kPump(); }; KW.push(w); } catch (e) { KW = []; } }
  for (const w of KW) if (!w.job && KQ.length) { const id = KQ.shift(); w.job = id; KP.add(id); w.postMessage(id); }
  if (KW.length || kPump.busy) return;
  kPump.busy = true; setTimeout(() => { kPump.busy = false; const id = KQ.shift(); if (!id) return; const [k, v] = id.split(':'), r = Klang.render(k, +v); KP.add(id); kDone(id, r); }, 16);
}
const kBuf = (k, v) => { const a = KB[k]; if (!a) { kNeed(k, true); return null; } const n = Klang.n(k); v = v ?? (Math.random() * n | 0); return a[v] || a.find(Boolean) || null; };
/* ---- Abspielen ---- */
const sPan = x => Math.max(-.85, Math.min(.85, (x - 240) / 260));
/* Entfernung vom Spieler: leiser und dunkler, je weiter weg */
function sDist(x, y) { if (x == null || !P) return 1; const d = Math.hypot(x - P.x, (y ?? P.y) - P.y); return 1 / (1 + d / 320); }
/* snd(Klang, {x, y, v Pegel, r Tonhöhe, var Variante, dl Verzögerung, far: 0..1 Entfernung erzwungen}) */
function snd(k, o = {}) {
  if (!ac || !AB || ac.state !== 'running') return null; const m = MX[k] || { b: 'sfx', g: .5 }, T = ac.currentTime + (o.dl || 0);
  if (m.gap && KT[k] > T - m.gap) return null; const b = kBuf(k, o.var); if (!b) return null;
  const near = o.far != null ? 1 - o.far : o.y != null ? sDist(o.x, o.y) : 1, gain = m.g * (o.v ?? 1) * (.25 + .75 * near);
  if (gain < .01) return null;
  const act = VO.filter(v => v.k === k && v.end > ac.currentTime); if (m.n && act.length >= m.n) { const old = act.sort((a, c) => a.t0 - c.t0)[0]; if ((m.p || 1) < 3) { old.g.gain.setTargetAtTime(0, ac.currentTime, .02); old.end = 0; } }
  const live = VO.filter(v => v.end > ac.currentTime); if (live.length >= 32) { const low = live.sort((a, c) => (a.p - c.p) || (a.t0 - c.t0))[0]; if (low.p > (m.p || 1)) return null; low.g.gain.setTargetAtTime(0, ac.currentTime, .02); low.end = 0; }
  KT[k] = T; const s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = (o.r ?? 1) * (o.rj ? 1 + (Math.random() - .5) * o.rj : 1);
  const g = ac.createGain(); g.gain.value = gain; let n = s;
  if (near < .75 || o.lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp || 1200 + 14000 * near * near; n.connect(f); n = f; }
  n.connect(g); let out = g;
  if (o.x != null && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = sPan(o.x); if (o.px != null) p.pan.linearRampToValueAtTime(sPan(o.px), T + (o.pt || 1)); g.connect(p); out = p; }
  out.connect(AB.b[o.bus || m.b]); const rv = (m.rv || 0) * (o.rv ?? 1) * (1.3 - near * .6); if (rv > .01) { const sg = ac.createGain(); sg.gain.value = rv; out.connect(sg); sg.connect(AB.rvIn); }
  s.start(T); const end = T + b.duration / s.playbackRate.value; VO.push({ k, s, g, t0: T, end, p: m.p || 1 }); s.onended = () => { const i = VO.findIndex(v => v.s === s); if (i >= 0) VO.splice(i, 1); try { out.disconnect(); } catch (e) {} };
  return s;
}
/* Schleifen: lp(id, Klang, {v, r, x, lp, bus}) startet oder führt nach; lpOff(id, Ausblendzeit) */
function lp(id, k, o = {}) {
  if (!ac || !AB || ac.state !== 'running') return; let L = LP[id]; const m = MX[k] || { b: 'amb', g: .5 }, T = ac.currentTime, tc = o.tc ?? .12;
  if (L && L.k !== k) { lpOff(id, .8); L = null; }
  if (!L) { const b = kBuf(k, 0); if (!b) return; const s = ac.createBufferSource(); s.buffer = b; s.loop = true; const g = ac.createGain(); g.gain.value = 0; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp || 18000; let out = g;
    s.connect(f); f.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); g.connect(p); out = p; L = { p }; } else L = {};
    out.connect(AB.b[o.bus || m.b]); if (m.rv) { const sg = ac.createGain(); sg.gain.value = m.rv; out.connect(sg); sg.connect(AB.rvIn); }
    Object.assign(L, { k, s, g, f, out }); s.start(T, Math.random() * b.duration * .9); LP[id] = L; }
  L.g.gain.setTargetAtTime(Math.max(0, m.g * (o.v ?? 1)), T, o.fade ?? tc); if (o.r) L.s.playbackRate.setTargetAtTime(o.r, T, tc); if (o.lp) L.f.frequency.setTargetAtTime(o.lp, T, tc); if (L.p && o.x != null) L.p.pan.setTargetAtTime(sPan(o.x), T, tc);
  return L;
}
function lpOff(id, f = .4) { const L = LP[id]; if (!L || !ac) return; delete LP[id]; const T = ac.currentTime; L.g.gain.cancelScheduledValues(T); L.g.gain.setTargetAtTime(0, T, f / 3); try { L.s.stop(T + f * 1.5 + .05); } catch (e) {} setTimeout(() => { try { L.out.disconnect(); } catch (e) {} }, (f * 1.5 + .2) * 1000); }
function lpAllOff(pre, f = .6) { for (const id in LP) if (!pre || id.startsWith(pre)) lpOff(id, f); }
/* Ältere Aufrufe (kurze Töne) bleiben als stille Platzhalter bestehen */
function tone() {}
function noise() {}
/* Beim Laden: zuerst Bedienung und Flug rendern, der Rest folgt im Hintergrund */
setTimeout(() => { if (!canSnd) return; for (const k of KPRIO) kNeed(k); }, 0);
addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (st !== 'pause') ac.resume(); });

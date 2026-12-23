/* ===== KLANGREZEPTE: alle Geräusche und Instrumente werden synthetisiert, keine Aufnahmen =====
   Reine Rechenfunktionen ohne Web Audio: laufen im Worker (04-audio.js), im Hauptthread oder in Node (Tests).
   Jedes Rezept in REC: sr = Abtastrate, n = Anzahl Varianten, loop = nahtlose Schleife, f(r, v) liefert Float32Array (mono)
   oder [links, rechts]. r ist ein Zufallsgenerator mit festem Startwert: dieselbe Variante klingt immer gleich.
   Periodische Schleifen (Motoren, Bordun) haben Frequenzen mit ganzzahligen Perioden in der Schleifenlänge,
   Rauschanteile werden am Ende in den Anfang überblendet. */
function klangModule(G) {
  const TAU = Math.PI * 2; let SR = 32000;
  const rng = s => { let a = (s | 0) || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return (a >>> 0) / 4294967296; }; };
  const hsh = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const N = s => Math.max(1, Math.round(s * SR)), buf = s => new Float32Array(N(s));
  const ex = (t, tau) => t < 0 ? 0 : Math.exp(-t / tau), ar = (t, a, tau) => t < 0 ? 0 : t < a ? t / a : Math.exp(-(t - a) / tau);
  /* Biquad nach RBJ: lp, hp, bp (Spitze 0 dB); set() erlaubt Filterfahrten */
  function bq(type, f, q = .707) {
    let b0, b1, b2, a1, a2, x1 = 0, x2 = 0, y1 = 0, y2 = 0; const o = {};
    o.set = (fr, qq = q) => { fr = Math.min(Math.max(fr, 8), SR * .45); const w = TAU * fr / SR, cs = Math.cos(w), al = Math.sin(w) / (2 * qq); let n0, n1, n2;
      if (type === 'lp') { n0 = (1 - cs) / 2; n1 = 1 - cs; n2 = n0; } else if (type === 'hp') { n0 = (1 + cs) / 2; n1 = -(1 + cs); n2 = n0; } else { n0 = al; n1 = 0; n2 = -al; }
      const a0 = 1 + al; b0 = n0 / a0; b1 = n1 / a0; b2 = n2 / a0; a1 = -2 * cs / a0; a2 = (1 - al) / a0; return o; };
    o.p = x => { const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
    return o.set(f, q);
  }
  const op = f => { const k = 1 - Math.exp(-TAU * f / SR); let y = 0; return x => (y += k * (x - y)); }; // Tiefpass erster Ordnung
  const wn = r => () => r() * 2 - 1;
  function pn(r) { let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0; return () => { const w = r() * 2 - 1; b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898; const o = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362; b6 = w * .115926; return o * .11; }; }
  function brn(r) { let b = 0; const k = Math.min(.2, .02 * 44100 / SR); return () => { b = (b + k * (r() * 2 - 1)) / (1 + k); return b * 3.5; }; }
  function sat(a, d) { const k = 1 / Math.tanh(d); for (let i = 0; i < a.length; i++) a[i] = Math.tanh(a[i] * d) * k; return a; }
  function norm(a, p = .9) { let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i])); if (m > 0) { const k = p / m; for (let i = 0; i < a.length; i++) a[i] *= k; } return a; }
  function filt(a, f) { for (let i = 0; i < a.length; i++) a[i] = f.p ? f.p(a[i]) : f(a[i]); return a; }
  function fade(a, fi, fo) { const ni = N(fi), no = N(fo); for (let i = 0; i < ni && i < a.length; i++) a[i] *= i / ni; for (let i = 0; i < no && i < a.length; i++) a[a.length - 1 - i] *= i / no; return a; }
  function mix(d, s, off = 0, g = 1) { const o = N(off) - (off <= 0 ? 1 : 0); for (let i = 0; i < s.length && o + i < d.length; i++) if (o + i >= 0) d[o + i] += s[i] * g; return d; }
  /* Schleife: die letzten X Sekunden werden in den Anfang überblendet (lin: für kohärente Anteile) */
  function loop(a, X, lin) { const n = N(X), L = a.length - n, o = a.slice(0, L); for (let i = 0; i < n; i++) { const t = i / n, gi = lin ? t : Math.sin(t * Math.PI / 2), go = lin ? 1 - t : Math.cos(t * Math.PI / 2); o[i] = a[i] * gi + a[L + i] * go; } return o; }
  /* Gedämpfte Sinusschwingungen: Metall, Holz, Glocken. parts: [Frequenz, Amplitude, Abklingzeit] */
  function modal(a, off, parts, g = 1, r) { const i0 = N(off); for (const [f, am, tau] of parts) { if (f >= SR * .45) continue; const ph = r ? r() * TAU : 0, w = TAU * f / SR, n = Math.min(a.length - i0, N(tau * 7)), d = Math.exp(-1 / (tau * SR)); let e = am * g; for (let i = 0; i < n; i++) { a[i0 + i] += e * Math.sin(ph + w * i); e *= d; } } return a; }
  /* Rauschstoß (Knall, Klick), optional gefiltert */
  function burst(a, off, len, g, r, f) { const i0 = N(off), n = N(len); for (let i = 0; i < n && i0 + i < a.length; i++) { const v = (r() * 2 - 1) * (1 - i / n) ** 2 * g; a[i0 + i] += f ? f.p(v) : v; } return a; }
  /* Karplus-Strong-Saite mit Allpass für die Feinstimmung: Koto */
  function ks(f, dur, br, t60, r) {
    const a = buf(dur), p = SR / f, n0 = Math.max(2, Math.floor(p - .5)), fr = p - n0 - .5, C = (1 - fr) / (1 + fr), dl = new Float32Array(n0), rho = Math.pow(10, -3 / (t60 * f));
    let y = 0; for (let i = 0; i < n0; i++) { y += ((r() * 2 - 1) - y) * br; dl[i] = y + (i < n0 * .12 ? (r() - .5) * .6 : 0); }
    let pos = 0, prev = 0, ai = 0, ao = 0;
    for (let i = 0; i < a.length; i++) { const s = dl[pos], l = .5 * (s + prev); prev = s; const v = C * l + ai - C * ao; ai = l; ao = v; dl[pos] = v * rho; pos = (pos + 1) % n0; a[i] = s; }
    return a;
  }
  /* Doppler-Überflug: liest die Quelle mit wechselnder Geschwindigkeit; v = relative Geschwindigkeit (m/s), d0 = kleinster Abstand (m) */
  function dopp(src, dur, v, d0) {
    const a = buf(dur), tc = dur * .5, c = 343; let pos = 0, y = 0;
    for (let i = 0; i < a.length; i++) {
      const t = i / SR - tc, rr = Math.hypot(d0, v * t), vr = v * v * t / rr, fct = c / (c + vr), j = pos | 0, q = pos - j;
      const s = j + 1 < src.length ? src[j] * (1 - q) + src[j + 1] * q : 0, nah = d0 / rr, k = 1 - Math.exp(-TAU * (900 + 9000 * nah * nah) / SR); // Luft dämpft die Höhen auf Entfernung
      y += k * (s - y); a[i] = y * nah ** 1.15; pos += fct;
    }
    return a;
  }
  /* Kolbenmotor: Zündimpulse je Zylinder (feste Unterschiede und Zittern), Auspuffresonanzen, Ventiltrieb, Luftschraube.
     cyl Zylinder, rpm Kurbelwelle, red Untersetzung, bl Blätter. Ein Arbeitsspiel = zwei Umdrehungen. */
  function motor(r, dur, o) {
    const a = buf(dur), n = a.length, cyc = 120 / o.rpm, fire = o.cyl, p = new Float32Array(n), m = new Float32Array(n);
    const cg = [], cj = []; for (let j = 0; j < fire; j++) { cg.push(1 - o.var + 2 * o.var * r()); cj.push((r() - .5) * .0005 * (o.jit || 1)); }
    const plen = N(.007), pt = .0016 * SR;
    for (let c = 0; c * cyc < dur; c++) for (let j = 0; j < fire; j++) {
      const t = c * cyc + j * cyc / fire + cj[j] + (r() - .5) * .00012, i0 = Math.round(t * SR); if (i0 < 0 || i0 >= n) continue;
      const g = cg[j] * (.88 + .24 * r()); p[i0] += g;
      for (let k = 0; k < plen && i0 + k < n; k++) m[i0 + k] += g * Math.exp(-k / pt); // Hüllkurve für das Auspuffrauschen
    }
    const e1 = bq('bp', o.ex[0], 1.6), e2 = bq('bp', o.ex[1], 2.4), e3 = op(1400), ra = bq('bp', o.rasp || 1300, .7), vt = bq('hp', 2600), W = wn(r);
    const bp = o.rpm / 60 * o.red * o.bl, pr = o.rpm / 60 * o.red, ws = bq('bp', 620, .7), sw = o.sw ?? .4;
    for (let i = 0; i < n; i++) {
      const t = i / SR, x = p[i], nz = W(), ph = (t * bp) % 1, pulse = Math.exp(-((ph - .5) ** 2) / .014) * (1 + .14 * Math.sin(TAU * pr * t));
      a[i] = e1.p(x) * 2.4 + e2.p(x) * 1.1 + e3(x) * .9 + ra.p(nz * m[i]) * (o.raspG ?? .9) + vt.p(nz * m[i]) * .05 + pulse * (o.prop ?? .5) + ws.p(nz) * sw * (.35 + .65 * pulse);
    }
    return filt(a, bq('hp', 26));
  }
  function stoss(a, f0, f1, tau, tauA, g, off = 0) { const i0 = N(off); let ph = 0; for (let i = i0; i < a.length; i++) { const t = (i - i0) / SR, f = f1 + (f0 - f1) * Math.exp(-t / tau); ph += TAU * f / SR; a[i] += Math.sin(ph) * ar(t, .0015, tauA) * g; if (t > tauA * 8) break; } return a; } // Druckstoß: Sinus mit fallender Tonhöhe
  /* Explosion: Größe s (1 Jäger, 2 Bomber, 3 Schiff); Knall, Tiefpassfahrt, Druckstoß, Grollen, Prasseln, Nachexplosionen */
  function boom(r, s, dur) {
    const a = buf(dur), W = wn(r), B = brn(r), f = bq('lp', 6000), rl = bq('lp', 110 + 30 / s), cr = bq('bp', 2200, .9);
    burst(a, 0, .004, 1.2, r, bq('hp', 600));
    for (let i = 0; i < a.length; i++) {
      const t = i / SR; f.set(130 + 7000 * Math.exp(-t / (.1 * s)), .8);
      a[i] += f.p(W()) * ar(t, .003, .3 * s) * 1.1 + rl.p(B()) * (t < .12 ? t / .12 : Math.exp(-(t - .12) / (.55 * s))) * .85;
      if (r() < 160 * Math.exp(-t / (.45 * s)) / SR) burst(a, t, .001 + .004 * r(), .25 + .35 * r(), r, cr); // Trümmer und Feuer
    }
    stoss(a, 130 / s ** .2, 62, .06, .16 + .1 * s, 1.2); stoss(a, 62, 36, .1, .25 + .15 * s, .45); // Druckstoß: tief für Kopfhörer, Körper für kleine Lautsprecher
    { const bd = bq('bp', 170 / s ** .2, .9), W2 = wn(r); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += bd.p(W2()) * ar(t, .004, .18 * s + .1) * 2.2; } }
    if (s >= 2) for (let k = 0; k < s - 1; k++) { const o = .35 + .6 * r() + k * .5, b = boom(r, s - 1.2, dur * .6); mix(a, b, o, .45); }
    return a;
  }
  function splashS(r, dur, big) {
    const a = buf(dur), W = wn(r), b = bq('bp', 300, 1), w = bq('bp', 1400, .8);
    for (let i = 0; i < a.length; i++) { const t = i / SR; w.set(700 + 900 * Math.exp(-t / .3), .8); a[i] = b.p(W()) * ex(t, .05 * (big ? 2 : 1)) + w.p(W()) * ar(t, .025, .3 * (big ? 2.2 : 1)) * 1.2; }
    stoss(a, 90, 50, .04, .06 * (big ? 3 : 1), big ? 1.2 : .5);
    const nd = big ? 150 : 70; for (let k = 0; k < nd; k++) { const t = .06 + r() ** 1.6 * (dur - .3), f0 = 1500 + 3000 * r(), g = (.06 + .14 * r()) * Math.exp(-t / (big ? 1.2 : .6)), i0 = N(t); let ph = 0; for (let i = 0; i < N(.016) && i0 + i < a.length; i++) { const tt = i / SR; ph += TAU * f0 * (1 + 2.5 * tt) / SR; a[i0 + i] += Math.sin(ph) * g * ex(tt, .004); } } // Tropfen
    return a;
  }
  /* Schuss: Mündungsknall, Druckstoß, Gasstrahl, Verschluss */
  function schuss(r, o) {
    const a = buf(o.dur);
    burst(a, 0, o.ck, 1, r, bq('hp', o.hp || 1400));
    stoss(a, o.f0, o.f1, .012, o.tb, o.gb);
    const W = wn(r), b = bq('bp', o.bf, o.bq || 1.2), l = bq('lp', o.lf || 1800); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += b.p(W()) * ar(t, .0008, o.tn) * o.gn + l.p(W()) * ex(t, o.tl || .03) * (o.gl || 0); }
    if (o.mech) modal(a, o.mt + .008 * r(), o.mech, .9 + .2 * r(), r);
    if (o.lpOut) filt(a, bq('lp', o.lpOut));
    return norm(sat(a, o.sat || 2), .92);
  }
  /* Schleife aus Hüllkurven-Ereignissen: Insekten, Vögel, Tropfen */
  function chirp(a, t0, f, len, g, am, r, gl = 0) { const i0 = N(t0); let ph = r() * TAU; for (let i = 0; i < N(len) && i0 + i < a.length; i++) { const t = i / SR, e = Math.sin(Math.PI * t / len) ** 2; ph += TAU * f * (1 + gl * t / len) / SR; a[i0 + i] += Math.sin(ph) * e * g * (am ? .5 + .5 * Math.sin(TAU * am * t) : 1); } }
  /* Instrumente der Musik */
  function taiko(r, g, f0, dur) {
    const a = buf(dur); let ph = 0, ph2 = 0, ph3 = 0; const sk = bq('lp', 1100), W = wn(r);
    for (let i = 0; i < a.length; i++) { const t = i / SR, f = f0 + f0 * .28 * Math.exp(-t / .07); ph += TAU * f / SR; ph2 += TAU * f * 1.59 / SR; ph3 += TAU * f * 2.14 / SR;
      a[i] = (Math.sin(ph) * ar(t, .004, .55) + Math.sin(ph2) * .7 * ar(t, .003, .3) + Math.sin(ph3) * .8 * ex(t, .18) + Math.sin(ph * 2.92) * .6 * ex(t, .11) + Math.sin(ph * 4.1) * .38 * ex(t, .06)) * g + sk.p(W()) * ex(t, .025) * 1.5 * g; }
    burst(a, 0, .002, .25 * g, r, bq('hp', 1500)); return a;
  }
  function shaku(r, f, dur) {
    const a = buf(dur), W = wn(r), b2 = bq('bp', f * 2, 3), bh = bq('hp', 2400), bl = bq('bp', f, 5); let ph = 0;
    for (let i = 0; i < a.length; i++) {
      const t = i / SR, sc = -.032 * Math.exp(-t / .13), vb = t > .9 ? .0065 * Math.min(1, (t - .9) / .7) * Math.sin(TAU * 5.1 * t) : 0, ff = f * (1 + sc + vb); ph += TAU * ff / SR;
      const env = Math.min(1, t / .17) * (1 + .12 * Math.sin(Math.PI * Math.min(1, t / dur))) * Math.min(1, (dur - t) / .5), nz = W();
      a[i] = env * ((Math.sin(ph) + .3 * Math.sin(2 * ph + .4) + .09 * Math.sin(3 * ph + 1.1)) * .62 + (b2.p(nz) * .55 + bl.p(nz) * .6 + bh.p(nz) * .1) * (.3 + 1.1 * Math.exp(-t / .22)));
    }
    return a;
  }
  /* Bordun: Sägezähne mit ganzzahligen Perioden in 8 s; eine Runde Vorlauf, damit das Filter eingeschwungen ist und die Naht nicht knackt */
  function padL(r, fs, gs, f0, fc, fm, lc, q) {
    const L = 8, n = N(L), a = new Float32Array(n), l = bq('lp', f0, q), ph = fs.map(() => r());
    for (let i = 0; i < 2 * n; i++) { const t = i / SR; let s = 0; for (let k = 0; k < fs.length; k++) { const p = (ph[k] + fs[k] * t) % 1; s += (2 * p - 1) * gs[k]; } l.set(fc + fm * Math.sin(TAU * lc * t / L), q); const y = l.p(s); if (i >= n) a[i - n] = y; }
    return norm(a, .7);
  }
  /* Raumhall: frühe Reflexionen und ein Nachhall, der mit der Zeit dunkler wird (Stereo) */
  function hall(r, dur, rt) {
    const L = buf(dur), R = buf(dur), tau = rt / 6.9;
    for (const c of [L, R]) { const W = wn(r), l = bq('lp', 5000); for (let i = 0; i < c.length; i++) { const t = i / SR; l.set(5000 * Math.exp(-t / (rt * .45)) + 400); c[i] = l.p(W()) * Math.exp(-t / tau) * Math.min(1, t / .012); }
      for (let k = 0; k < 7; k++) { const o = .007 + .05 * r(); c[N(o)] += (r() < .5 ? -1 : 1) * (.5 - k * .05); } }
    return [norm(L, .5), norm(R, .5)];
  }

  /* Dampfpfeife: fünf Glocken, die Tonhöhe steigt mit dem Dampfdruck an und sackt am Ende ab; Rauschen des Dampfs darunter */
  function pfeife(r, halt, aus) { const a = buf(halt + aus), F = [370, 466, 554, 622, 740], ph = F.map(() => 0), W = wn(r), b = bq('bp', 1900, .6); for (let i = 0; i < a.length; i++) { const t = i / SR, e = Math.min(1, t / .06) * (t > halt ? Math.exp(-(t - halt) / (aus * .22)) : 1), k = 1 - .05 * Math.exp(-t / .05) - (t > halt ? .035 * (1 - Math.exp(-(t - halt) / .15)) : 0); let s = 0; F.forEach((f, j) => { ph[j] += TAU * f * k * (1 + .0016 * Math.sin(TAU * (4.3 + j * .37) * t + j)) / SR; s += Math.sin(ph[j]) + .3 * Math.sin(2 * ph[j]) + .12 * Math.sin(3 * ph[j]); }); a[i] = (s * .16 + b.p(W()) * .35) * e; } return norm(a, .85); }

  /* ---------- Rezepte ---------- */
  const REC = {
    /* Sakae 12 der A6M2: 14 Zylinder, 2500 U/min, Untersetzung 0,6875, Dreiblatt: 292 Zündungen und 86 Blattdurchgänge pro Sekunde */
    eng: { sr: 32000, loop: 1, f: r => norm(sat(loop(filt(motor(r, 2.22, { cyl: 14, rpm: 2500, red: .6875, bl: 3, var: .22, ex: [175, 520], prop: .55, raspG: .5, sw: .25 }), bq('lp', 3800)), .3, 1), 1.3), .9) },
    /* Bomberverband (Kinsei, Kasei): drei Motoren mit leicht verschiedener Drehzahl, das Schweben der Schwebung */
    drone: { sr: 22050, loop: 1, f: r => { const L = 3.84, a = buf(L + .4); for (const [k, rpm] of [[0, 2250], [1, 2281.25], [2, 2218.75]]) mix(a, motor(r, L + .4, { cyl: 14, rpm, red: .5, bl: 3, var: .25, ex: [150, 430], prop: .6, sw: .2 }), 0, k ? .8 : 1); return norm(loop(filt(filt(a, bq('lp', 900)), bq('hp', 70)), .4, 1), .8); } },
    /* Fahrtwind: rosa Rauschen in Böen; die Böen haben ganzzahlige Perioden in der Schleife */
    wind: { sr: 22050, loop: 1, f: r => { const L = 4, a = buf(L + .5), P = pn(r), B = brn(r), b = bq('bp', 700, .7), l = bq('lp', 180), ph = [r(), r(), r()].map(v => v * TAU); for (let i = 0; i < a.length; i++) { const t = i / SR, gu = .55 + .2 * Math.sin(TAU * t / L + ph[0]) + .15 * Math.sin(TAU * 3 * t / L + ph[1]) + .1 * Math.sin(TAU * 7 * t / L + ph[2]); b.set(450 + 700 * gu, .7); a[i] = b.p(P()) * gu * 1.4 + l.p(B()) * .7; } return norm(loop(filt(a, bq('hp', 90)), .5), .8); } },
    /* Bordwaffen. Typ 97 (7,7 mm): scharfer, heller Knall; Typ 99 (20 mm): schwerer Schlag mit Verschluss */
    mg77: { sr: 32000, n: 4, f: r => schuss(r, { dur: .14, ck: .003, hp: 1100, f0: 260, f1: 150, tb: .008, gb: .32, bf: 1500, bq: .7, tn: .016, gn: 1.7, lf: 4500, gl: .5, tl: .006, mech: [[2350, .12, .006], [3700, .08, .004]], mt: .028, sat: 2.2 }) },
    can20: { sr: 32000, n: 3, f: r => { const a = schuss(r, { dur: .62, ck: .004, hp: 800, f0: 140, f1: 68, tb: .06, gb: .8, bf: 520, bq: .7, tn: .05, gn: 1.9, lf: 2600, gl: .9, tl: .02, mech: [[1150, .22, .03], [2730, .14, .02], [4100, .07, .01]], mt: .07, sat: 1.8 }); const B = brn(r), l = bq('lp', 260); for (let i = 0; i < a.length; i++) a[i] += l.p(B()) * ex(i / SR, .22) * .35; return norm(a, .95); } },
    /* Amerikanische 12,7 mm auf Entfernung: ein Feuerstoß aus mehreren Waffen, dumpfer */
    en50: { sr: 22050, n: 3, f: r => { const a = buf(.7); for (let k = 0; k < 6; k++) mix(a, schuss(r, { dur: .2, ck: .0012, f0: 160, f1: 110, tb: .015, gb: .6, bf: 1200, tn: .012, gn: 1, sat: 1.6, lpOut: 3000 }), k * .072 + .006 * r(), .8 + .2 * r()); return norm(a, .9); } },
    /* Flak: 25 mm Typ 96 (dumpfes „Pomm“) und schwere 12,7-cm-Granate (Bellen) beim Abschuss */
    aa25: { sr: 22050, n: 2, f: r => schuss(r, { dur: .45, ck: .002, hp: 700, f0: 110, f1: 60, tb: .06, gb: 1.2, bf: 600, bq: .8, tn: .04, gn: 1, lpOut: 2600, sat: 1.6 }) },
    aa5: { sr: 22050, n: 2, f: r => { const a = schuss(r, { dur: .9, ck: .003, hp: 500, f0: 70, f1: 34, tb: .08, gb: 1.4, bf: 300, bq: .7, tn: .09, gn: 1.2, lf: 900, gl: .7, tl: .12, lpOut: 2200, sat: 1.5 }); return a; } },
    /* Flakgranate zerplatzt: Knall, Druckstoß, kurzes Fauchen, Echo vom Gelände */
    flak: { sr: 32000, n: 3, f: r => { const a = buf(1.9), W = wn(r), b = bq('bp', 520, .7), l = bq('lp', 1100); burst(a, 0, .004, 1.3, r, bq('hp', 700)); stoss(a, 115, 55, .03, .12, 1.1); stoss(a, 60, 36, .05, .14, .5); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += b.p(W()) * ar(t, .001, .07) * 1.3 + l.p(W()) * ex(t, .22) * .45; } const e = filt(a.slice(0, N(.6)), bq('lp', 800)); mix(a, e, .3 + .08 * r(), .28); mix(a, e, .72 + .1 * r(), .12); return norm(sat(a, 1.6), .95); } },
    /* Treffer in die eigene Maschine: dünnes Aluminium, gedämpfte Teiltöne, Klappern */
    hitP: { sr: 32000, n: 4, f: r => { const a = buf(.42), k = .82 + .36 * r(); burst(a, 0, .0012, 1, r); stoss(a, 150, 90, .015, .028, .7); modal(a, 0, [[420 * k, .5, .025], [1130 * k * (1 + .05 * r()), .45, .018], [1890 * k, .35, .014], [2950 * k * (1 + .04 * r()), .3, .01], [4400 * k, .2, .007], [6100 * k, .12, .005]], 1, r); const W = wn(r), b = bq('bp', 3000, 1.2); for (let i = 0; i < a.length; i++) a[i] += b.p(W()) * ex(i / SR, .02) * .45; return norm(sat(a, 1.5), .9); } },
    hitE: { sr: 22050, n: 3, f: r => { const a = buf(.16), W = wn(r), b = bq('bp', 1500 + 500 * r(), 1); burst(a, 0, .0008, .8, r); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += b.p(W()) * ex(t, .012) * 1.2 + Math.sin(TAU * 230 * t) * ex(t, .014) * .45; } return norm(a, .85); } },
    hitShip: { sr: 22050, n: 2, f: r => { const a = buf(.7); stoss(a, 120, 80, .02, .05, .8); modal(a, 0, [[260, .5, .16], [690 * (1 + .05 * r()), .4, .1], [1420, .3, .06], [2300, .2, .04]], 1, r); burst(a, 0, .002, .7, r); return norm(a, .85); } },
    /* Geschoss knapp vorbei: Überschallknall und kurzes Pfeifen mit Dopplerfall */
    whiz: { sr: 32000, n: 3, f: r => { const a = buf(.34), W = wn(r), b = bq('bp', 3400, 6), n1 = N(.00025); for (let i = 0; i < n1; i++) { a[i] = 1; a[i + n1] = -1; } for (let i = 0; i < a.length; i++) { const t = i / SR; b.set(1700 + 1800 * Math.exp(-t / .08), 6); a[i] += b.p(W()) * ar(t, .02, .09) * 1.6; } return norm(filt(a, bq('hp', 300)), .85); } },
    /* Explosionen */
    boomS: { sr: 32000, n: 3, f: r => norm(sat(boom(r, 1, 2.3), 1.5), .95) },
    boomM: { sr: 32000, n: 2, f: r => norm(sat(boom(r, 2, 3.4), 1.5), .97) },
    boomL: { sr: 24000, n: 2, f: r => norm(sat(boom(r, 3, 5), 1.4), .97) },
    /* Munitionsschiff: Hauptknall, Kette von Nachexplosionen, langes Grollen, dann fallen Trümmer ins Wasser */
    blast: { sr: 24000, f: r => { const a = boom(r, 4, 8.5); for (let k = 0; k < 9; k++) mix(a, boom(r, 1, 1.6), .15 + 2.4 * r() ** 1.3, .25 + .3 * r()); for (let k = 0; k < 60; k++) { const t = 2.6 + 4.8 * r(), s = splashS(r, .5, 0); mix(a, s, t, .05 + .08 * r()); } stoss(a, 58, 30, .16, 1.1, 1.1); return norm(sat(a, 1.4), .98); } },
    splash: { sr: 22050, n: 2, f: r => norm(splashS(r, 1.6, 0), .85) },
    geysir: { sr: 22050, f: r => { const a = splashS(r, 3, 1); mix(a, boom(r, 1, 1.5), 0, .5); return norm(a, .9); } },
    /* Aufschlag an Land: Krachen und Reißen von Blech */
    crunch: { sr: 22050, n: 2, f: r => { const a = buf(1); stoss(a, 80, 40, .03, .08, 1.1); for (let k = 0; k < 6; k++) { const t = k * .05 + .04 * r(); burst(a, t, .01 + .02 * r(), .6, r, bq('bp', 600 + 1400 * r(), 1)); modal(a, t, [[700 + 900 * r(), .15, .05], [1900 + 1500 * r(), .1, .03]], 1, r); } return norm(a, .9); } },
    /* Überflüge mit Doppler: Sternmotor (Wildcat, Hellcat, Corsair, Avenger), Allison mit Turbolader (P-38), schwerer Zweimotoriger (B-25) */
    passR: { sr: 24000, f: r => { const s = motor(r, 3.6, { cyl: 18, rpm: 2600, red: .5, bl: 3, var: .3, ex: [210, 640], prop: .5, raspG: 1.2, rasp: 1500 }), a = dopp(s, 2.6, 125, 22), W = wn(r), b = bq('bp', 1800, .8); for (let i = 0; i < a.length; i++) { const t = i / SR - 1.3; b.set(500 + 2000 / (1 + Math.exp(t * 6)), .8); a[i] += b.p(W()) * Math.exp(-t * t / .08) * .5; } return norm(sat(a, 1.4), .9); } },
    passI: { sr: 24000, f: r => { const s = motor(r, 3.6, { cyl: 12, rpm: 3000, red: .5, bl: 3, var: .08, ex: [260, 720], prop: .45, rasp: 1800 }), s2 = motor(r, 3.6, { cyl: 12, rpm: 3020, red: .5, bl: 3, var: .08, ex: [260, 720], prop: .45, rasp: 1800 }); for (let i = 0; i < s.length; i++) { const t = i / SR; s[i] += s2[i] + Math.sin(TAU * (3800 * t + 6 * Math.sin(TAU * 3 * t))) * .12; } const a = dopp(s, 2.6, 140, 26); return norm(sat(a, 1.3), .9); } },
    passB: { sr: 24000, f: r => { const s = motor(r, 4.6, { cyl: 14, rpm: 2400, red: .5625, bl: 3, var: .25, ex: [160, 470], prop: .7 }), s2 = motor(r, 4.6, { cyl: 14, rpm: 2425, red: .5625, bl: 3, var: .25, ex: [160, 470], prop: .7 }); for (let i = 0; i < s.length; i++) s[i] += s2[i]; return norm(sat(dopp(s, 3.4, 80, 30), 1.4), .9); } },
    /* Funk: Rauschsperre, Prasseln, Schwund */
    rOn: { sr: 22050, f: r => { const a = buf(.22), W = wn(r), b = bq('bp', 1800, .7); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = (i < 40 ? 1 - i / 40 : 0) + b.p(W()) * ex(t, .06) * (r() < .3 ? 1.4 : .6); } return norm(filt(a, bq('hp', 200)), .7); } },
    rOff: { sr: 22050, f: r => { const a = buf(.32), W = wn(r), b = bq('bp', 2200, .6); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = (i < 30 ? -(1 - i / 30) : 0) + b.p(W()) * ar(t, .01, .1); } return norm(filt(a, bq('hp', 250)), .7); } },
    rBed: { sr: 16000, loop: 1, f: r => { const a = buf(3.4), W = wn(r), b = bq('bp', 1500, .5), c = bq('bp', 2600, 2); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = b.p(W()) * .3 * (.7 + .3 * Math.sin(TAU * .6 * t)); if (r() < 14 / SR) burst(a, t, .002 + .006 * r(), .5 + r(), r, c); } return norm(loop(a, .4), .6); } },
    /* Luftschutzsirene mit Handkurbel, zwei Sirenen über der Insel, Echo */
    siren: { sr: 22050, f: r => { const a = buf(8); for (const [d, k, g] of [[0, 1, 1], [.45, 1.012, .7]]) { let ph = 0; const b = bq('bp', 900, .5); for (let i = 0; i < a.length; i++) { const t = i / SR - d; if (t < 0) continue; const up = 1 - Math.exp(-t / 1.1), dn = t > 4.8 ? Math.exp(-(t - 4.8) / 1.2) : 1, f = (140 + 440 * up * dn) * k * (1 + .006 * Math.sin(TAU * 7 * t)); ph += f / SR; const s = ph % 1, sq = (s < .5 ? 1 : -1) * .6 + Math.sin(TAU * ph) * .6 + Math.sin(TAU * ph * 2) * .25; a[i] += b.p(sq) * g * Math.min(1, t / .4) * Math.min(1, dn * 1.4); } } const e = filt(a.slice(), bq('lp', 1200)); mix(a, e, .38, .3); mix(a, e, .9, .14); return norm(fade(filt(a, bq('lp', 2600)), .05, .6), .85); } },
    /* Glocken: Rin (Nebenziel erfüllt), Tempelglocke (Ende, Tokio am Abend), Mokugyo (verfehlt) */
    rin: { sr: 32000, f: r => { const a = buf(3.2), f = 1240; for (const d of [0, .7]) modal(a, 0, [[f + d, 1, 2], [f * 2.71 + d * 2, .5, 1], [f * 5.17, .25, .55], [f * 8.4, .12, .28]], .5, r); burst(a, 0, .002, .3, r, bq('hp', 3000)); return norm(a, .8); } },
    bonsho: { sr: 22050, f: r => { const a = buf(9), f = 98; for (const d of [0, .3]) modal(a, 0, [[f * .5 + d, .7, 6], [f + d, 1, 5], [f * 1.18, .5, 3.6], [f * 1.5 + d, .6, 3], [f * 2, .4, 2.2], [f * 2.5, .25, 1.6], [f * 2.97, .2, 1.2], [f * 3.9, .1, .8]], .5, r); const W = wn(r), l = bq('lp', 300); for (let i = 0; i < N(.08); i++) a[i] += l.p(W()) * (1 - i / N(.08)) * .8; return norm(fade(a, 0, 1.5), .85); } },
    moku: { sr: 22050, f: r => { const a = buf(.6); modal(a, 0, [[310, 1, .07], [720, .35, .035], [1350, .15, .02]], 1, r); burst(a, 0, .002, .3, r, bq('lp', 2000)); return norm(a, .8); } },
    /* Bedienung: Hyōshigi (Holzklappern), leiser Tok, Papier, Wischen */
    klack: { sr: 32000, f: r => { const a = buf(.36); modal(a, 0, [[1850, 1, .035], [2530, .6, .025], [4100, .3, .012], [960, .3, .05]], 1, r); modal(a, .012, [[1790, .6, .03], [2610, .4, .02]], 1, r); burst(a, 0, .001, .6, r); return norm(a, .85); } },
    /* Schmalfilmkamera: Greifer und Verschluss, zwei Bilder je Schuss */
    kamera: { sr: 32000, n: 2, f: r => { const a = buf(.13); for (let k = 0; k < 4; k++) { const t = k * .03; modal(a, t, [[2300 + 300 * r(), .5, .006], [5200, .3, .004]], 1, r); burst(a, t + .012, .006, .35, r, bq('bp', 3000, 1.2)); } return norm(a, .7); } },
    /* Nachtigall und Wind im Laub: Frühling am Sumida (Uguisu: langer Ton, dann der Schlag „ke-kyo“) */
    wander: { sr: 22050, loop: 1, f: r => { const L = 9, a = buf(L + .6), P = pn(r), l = bq('lp', 700); for (const t0 of [.8, 5.6]) { let ph = 0; for (let i = 0; i < N(1.35); i++) { const t = i / SR; let f = 1650, e = 0; if (t < .85) { f = 1640 + 20 * t; e = Math.min(1, t / .25) * Math.min(1, (.85 - t) / .05); } else if (t > .9 && t < 1.02) { const q = (t - .9) / .12; f = 2300 + 1500 * q; e = Math.sin(Math.PI * q); } else if (t > 1.05 && t < 1.3) { const q = (t - 1.05) / .25; f = 3500 - 1700 * q; e = Math.sin(Math.PI * q); } ph += TAU * f / SR; a[N(t0) + i] += Math.sin(ph) * e * .4; } } for (let i = 0; i < a.length; i++) a[i] += l.p(P()) * .22; return norm(loop(a, .6), .55); } },
    tok: { sr: 32000, f: r => { const a = buf(.16); modal(a, 0, [[1280, 1, .022], [2900, .4, .01], [700, .3, .03]], 1, r); burst(a, 0, .0008, .4, r); return norm(a, .8); } },
    blatt: { sr: 32000, f: r => { const a = buf(.5), W = wn(r), b = bq('bp', 700, .8); for (let k = 0; k < 140; k++) { const t = .03 + .34 * r(), e = Math.sin(Math.PI * (t - .03) / .34); burst(a, t, .002 + .006 * r(), .25 * e, r, bq('bp', 2000 + 4000 * r(), 1.5)); } for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += b.p(W()) * Math.sin(Math.PI * Math.min(1, t / .4)) ** 2 * .5; } return norm(a, .7); } },
    wisch: { sr: 22050, f: r => { const a = buf(.38), W = wn(r), b = bq('bp', 500, 1.2); for (let i = 0; i < a.length; i++) { const t = i / SR; b.set(400 + 1400 * t / .38, 1.2); a[i] = b.p(W()) * Math.sin(Math.PI * t / .38) ** 2; } return norm(a, .7); } },
    /* Motor stottert (Fehlzündung) und Fallpfeifen beim Absturz */
    puff: { sr: 22050, n: 2, f: r => { const a = buf(.3); burst(a, 0, .006, 1, r, bq('bp', 900, .8)); stoss(a, 110, 60, .02, .05, 1); return norm(a, .8); } },
    fall: { sr: 22050, f: r => { const a = buf(3.2), W = wn(r), b = bq('bp', 1200, 4); let ph = 0; for (let i = 0; i < a.length; i++) { const t = i / SR, f = 1300 - 900 * t / 3.2; ph += TAU * f / SR; b.set(f, 4); a[i] = (Math.sin(ph) * .4 + b.p(W()) * .9) * Math.min(1, t / .5) * Math.min(1, (3.2 - t) / .4) * (1 - t / 6); } return norm(a, .75); } },
    /* Rollen auf der Piste beim Start */
    roll: { sr: 16000, loop: 1, f: r => { const a = buf(2.4), B = brn(r), l = bq('lp', 160); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = l.p(B()) * 1.2; if (r() < 9 / SR) stoss(a, 70, 40, .01, .03, .5 + .5 * r(), t); } return norm(loop(a, .4), .8); } },
    /* Umgebung für Zwischensequenzen und Missionen */
    wellen: { sr: 22050, loop: 1, f: r => { const L = 8, a = buf(L + 1.2), B = brn(r), P = pn(r), l = bq('lp', 300), h = bq('hp', 2000); const ws = [0, 2.8 + r() * .6, 5.4 + r() * .6, 8.2]; for (let i = 0; i < a.length; i++) { const t = i / SR; let e = 0, fo = 0; for (const w of ws) { const q = t - w; if (q > 0 && q < 4) { e += Math.sin(Math.PI * Math.min(1, q / 1.4)) * Math.exp(-Math.max(0, q - 1.4) / .9); fo += q > .8 ? Math.min(1, (q - .8) / .35) ** 2 * Math.exp(-Math.max(0, q - 1.15) / .7) : 0; } } a[i] = l.p(B()) * (.4 + e) + h.p(P()) * fo * .5; } return norm(loop(a, 1.2), .75); } },
    nacht: { sr: 22050, loop: 1, f: r => { const L = 6, a = buf(L + .6), B = brn(r), l = bq('lp', 220); for (let v = 0; v < 3; v++) { const f = 4300 + 900 * r(); let t = r() * .5; while (t < L + .3) { const np = 3 + (r() * 3 | 0); for (let k = 0; k < np; k++) chirp(a, t + k * .032, f, .018, .05 * (1 - v * .25), 0, r); t += .5 + .5 * r(); } } for (let i = 0; i < a.length; i++) a[i] += l.p(B()) * .25; return norm(loop(a, .6), .6); } },
    /* Suzumushi, die Glockengrille des japanischen Herbstes */
    grille: { sr: 22050, loop: 1, f: r => { const L = 6, a = buf(L + .6), B = brn(r), l = bq('lp', 200); for (let v = 0; v < 2; v++) { const f = 4500 + 300 * r(); let t = r(); while (t < L + .3) { chirp(a, t, f, .32 + .15 * r(), .07 * (v ? .6 : 1), 38, r); t += 1 + .6 * r(); } } for (let i = 0; i < a.length; i++) a[i] += l.p(B()) * .3; return norm(loop(a, .6), .55); } },
    dschungel: { sr: 22050, loop: 1, f: r => { const L = 6, a = buf(L + .6), W = wn(r), c = bq('bp', 6000, 3), B = brn(r), l = bq('lp', 250); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = c.p(W()) * (.5 + .5 * Math.sin(TAU * 118 * t)) * (.4 + .3 * Math.sin(TAU * t / L * 2)) * .5 + l.p(B()) * .3; } for (let k = 0; k < 7; k++) { const t = r() * L, f = 1700 + 1200 * r(); chirp(a, t, f, .12 + .1 * r(), .12, 0, r, .4 + .4 * r()); chirp(a, t + .2, f * 1.1, .1, .08, 0, r, -.3); } for (let v = 0; v < 2; v++) { const f = 4100 + 800 * r(); let t = r() * .6; while (t < L) { chirp(a, t, f, .018, .03, 0, r); t += .06 + .25 * r(); } } return norm(loop(a, .6), .6); } },
    flugfeld: { sr: 22050, loop: 1, f: r => { const L = 6, a = buf(L + .8), m = motor(r, L + .8, { cyl: 14, rpm: 1500, red: .6875, bl: 3, var: .3, ex: [175, 520], prop: .5 }), l = bq('lp', 450), P = pn(r), b = bq('bp', 600, .6); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = l.p(m[i]) * .35 * (.5 + .5 * Math.sin(TAU * t / (L + .8))) + b.p(P()) * .5; } for (let k = 0; k < 3; k++) modal(a, r() * L, [[2200 + 800 * r(), .12, .05], [3500, .06, .03]], 1, r); return norm(loop(a, .8), .6); } },
    raum: { sr: 16000, loop: 1, f: r => { const a = buf(4.4), B = brn(r), l = bq('lp', 180); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = l.p(B()) * .5 + Math.sin(TAU * 50 * t) * .015; } return norm(loop(a, .4), .25); } },
    uhr: { sr: 22050, loop: 1, f: r => { const a = buf(2); for (let k = 0; k < 4; k++) modal(a, k * .5 + .02, [[k % 2 ? 2300 : 2650, .5, .012], [k % 2 ? 4100 : 4600, .2, .006], [900, .2, .02]], 1, r); return norm(a, .5); } },
    regen: { sr: 22050, loop: 1, f: r => { const L = 4, a = buf(L + .5), P = pn(r), h = bq('hp', 1200), d = bq('bp', 3000, 1.5); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = h.p(P()) * .35; if (r() < 300 / SR) burst(a, t, .001 + .002 * r(), .15 + .25 * r(), r, d); } for (let k = 0; k < 40; k++) chirp(a, r() * L, 900 + 900 * r(), .02, .08, 0, r, .5); return norm(loop(a, .5), .6); } },
    feuer: { sr: 22050, loop: 1, f: r => { const L = 4, a = buf(L + .5), B = brn(r), l = bq('lp', 300), c = bq('bp', 2500, 1); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = l.p(B()) * (.6 + .3 * Math.sin(TAU * 2 * t / L + 1) + .1 * Math.sin(TAU * 5 * t / L)); if (r() < 40 / SR) burst(a, t, .001 + .005 * r(), .3 + .7 * r(), r, c); } return norm(loop(a, .5), .7); } },
    /* ein Pistolenschuss im Freien */
    peng: { sr: 32000, n: 1, f: r => schuss(r, { dur: .5, ck: .003, hp: 1100, f0: 240, f1: 80, tb: .05, gb: .9, bf: 1500, bq: .8, tn: .05, gn: 1.1, tl: .12, gl: .35, lf: 1400 }) },
    /* Feuersturm: tiefes Brausen, das atmet, darüber das Reißen der Luft und einzelne brechende Balken */
    sturm: { sr: 22050, loop: 1, f: r => { const L = 8, a = buf(L + 1), B = brn(r), P = pn(r), l = bq('lp', 190), m = bq('bp', 480, .7), h = bq('bp', 1500, .5), c = bq('bp', 1900, 1.2); for (let i = 0; i < a.length; i++) { const t = i / SR, s = .62 + .24 * Math.sin(TAU * t / L + 1) + .14 * Math.sin(TAU * 3 * t / L + 2), p = P(); a[i] = l.p(B()) * s * 1.1 + (m.p(p) * 1.5 + h.p(p) * .7 * s) * s; if (r() < 26 / SR) burst(a, t, .002 + .006 * r(), .25 + .5 * r(), r, c); } for (let k = 0; k < 6; k++) { const t = r() * (L - .5); modal(a, t, [[140 + 80 * r(), .5, .07], [410 + 160 * r(), .22, .03]], 1, r); burst(a, t, .03, .35, r, bq('bp', 900, .8)); } return norm(loop(a, 1), .8); } },
    /* Brandbomben: ein Rauschen wie Regen, das fällt und näher kommt, dann viele kleine Schläge */
    bombreg: { sr: 22050, n: 2, f: r => { const a = buf(2.5), W = wn(r), b = bq('bp', 3000, 1.4), h = bq('hp', 700); for (let i = 0; i < N(1.6); i++) { const t = i / SR; if (!(i & 63)) b.set(3400 - 1500 * t, 1.4); a[i] += h.p(b.p(W())) * Math.pow(t / 1.6, 1.5) * (.7 + .3 * Math.sin(TAU * (17 + 5 * t) * t)) * Math.min(1, (1.6 - t) / .12) * .8; } for (let k = 0; k < 26; k++) { const t = 1.35 + .85 * r(); modal(a, t, [[95 + 60 * r(), .5, .035], [300 + 200 * r(), .2, .015]], .5 + .5 * r(), r); burst(a, t, .012, .4 * r() + .1, r, bq('bp', 1200, .8)); } return norm(fade(a, .02, .2), .8); } },
    grollen: { sr: 16000, loop: 1, f: r => { const L = 8, a = buf(L + 1), B = brn(r), l = bq('lp', 70), m = bq('bp', 130, .8); for (let i = 0; i < a.length; i++) { const t = i / SR, s = .5 + .3 * Math.sin(TAU * t / L + 2) + .2 * Math.sin(TAU * 3 * t / L); const b = B(); a[i] = (l.p(b) * 1.4 + m.p(b) * .5) * s; } return norm(loop(a, 1), .8); } },
    /* Dampflok: vier Auspuffschläge je Radumdrehung, der erste betont, Schienenstöße dazwischen; Pfeife mit fünf Stimmen wie bei den japanischen Schnellzugloks; Dampf aus dem Kessel */
    lok: { sr: 22050, loop: 1, f: r => { const L = 2.4, a = buf(L + .3), W = wn(r), b = bq('bp', 420, .8), h = bq('bp', 1500, .6), n = 12; for (let k = 0; k <= n; k++) { const t0 = k * L / n, g = (k % 4 ? .72 : 1) * (.9 + .2 * r()), i0 = N(t0); for (let i = 0; i < N(.17) && i0 + i < a.length; i++) { const t = i / SR, e = ar(t, .012, .045) * g, w = W(); a[i0 + i] += (b.p(w) * 2 + h.p(w) * .5) * e; } stoss(a, 85, 52, .03, .05, .6 * g, t0); }
      for (const t of [.35, .47, 1.55, 1.67]) { modal(a, t, [[310, .25, .03], [1250, .12, .015]], 1, r); burst(a, t, .004, .25, r, bq('bp', 900, 1)); } return norm(loop(a, .3), .75); } },
    pfiff: { sr: 22050, n: 2, f: r => pfeife(r, .34, .5) },
    pfiffl: { sr: 22050, f: r => pfeife(r, 2.6, 1.2) },
    /* Pfiff auf zwei Fingern, durch ein Funkgerät gehört: kurz hoch, abgesetzt, dann lang hoch und wieder herunter */
    fingerpfiff: { sr: 22050, f: r => { const a = buf(1.25), W = wn(r), b = bq('bp', 2300, 3); let ph = 0; for (let i = 0; i < a.length; i++) { const t = i / SR, u = t < .28 ? t / .28 : (t - .4) / .75, an = t < .28 || t > .4 && t < 1.15, f = t < .28 ? 1550 + 750 * u : 1600 + 1150 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)) * .82), e = an ? Math.min(1, u * 14) * Math.min(1, (1 - u) * 9) : 0; ph += TAU * f / SR; a[i] = (Math.sin(ph) * .8 + .12 * Math.sin(2 * ph) + b.p(W()) * .5) * e; } return norm(a, .7); } },
    dampf: { sr: 22050, f: r => { const a = buf(2.6), W = wn(r), h = bq('hp', 1800), b = bq('bp', 3800, .7); for (let i = 0; i < a.length; i++) { const t = i / SR, w = W(); a[i] = (h.p(w) * .5 + b.p(w)) * Math.min(1, t / .04) * Math.exp(-t / 1.1) * (.85 + .15 * Math.sin(TAU * 11 * t)); } return norm(a, .8); } },
    /* Musik: Taiko groß und klein, Koto (Saite), Shakuhachi (Bambusflöte), Bordun */
    taiko: { sr: 22050, n: 3, f: (r, v) => norm(taiko(r, 1, [60, 54, 68][v], 2.2), [.95, .8, .65][v]) },
    shime: { sr: 22050, n: 2, f: r => { const a = buf(.5); modal(a, 0, [[420, 1, .07], [690, .5, .045], [1180, .3, .025]], 1, r); burst(a, 0, .004, .6, r, bq('bp', 2200, 1)); return norm(a, .75); } },
    /* Koto: Miyako-bushi auf D (D Es G A B); sechs Saiten, Zwischentöne per Tonhöhe */
    koto: { sr: 32000, n: 6, f: (r, v) => { const f = [146.83, 155.56, 196, 220, 233.08, 293.66][v], a = ks(f, 3, .55, 2.4, r), b = bq('bp', 320, 1.5); for (let i = 0; i < a.length; i++) a[i] += b.p(a[i]) * .5; burst(a, 0, .002, .35, r, bq('hp', 2500)); return norm(fade(a, 0, .3), .8); } },
    shaku: { sr: 24000, n: 4, f: (r, v) => norm(shaku(r, [293.66, 311.13, 392, 440][v], 3.4), .75) }, // D Es G A
    /* Bordun auf D und A, 8 s; alle Frequenzen ganzzahlige Vielfache von 1/8 Hz */
    pad: { sr: 16000, loop: 1, f: r => padL(r, [73.375, 73.25, 73.5, 110, 110.125, 146.75], [.45, .45, .45, .3, .3, .3], 380, 300, 160, 1, .9) },
    /* Spannung: D gegen Es, dunkler */
    padT: { sr: 16000, loop: 1, f: r => padL(r, [73.375, 73.5, 77.75, 155.5, 110], [.45, .45, .3, .18, .25], 300, 240, 120, 2, 1.1) },
    /* Nachhall für alle Busse */
    hall: { sr: 22050, f: r => hall(r, 2.2, 1.7) },
  };
  function render(name, v = 0) { const d = REC[name]; SR = d.sr || 32000; const r = rng(hsh(name) * 31 + v * 7919 + 13); for (let i = 0; i < 4; i++) r(); const a = d.f(r, v); return { sr: SR, ch: Array.isArray(a) ? a : [a] }; }
  G.Klang = { REC, render, n: k => REC[k] ? REC[k].n || 1 : 0 };
}
klangModule(globalThis);

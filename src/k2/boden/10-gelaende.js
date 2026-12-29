/* ===== ZU FUSS: Bild des Geländes =====
   Der Boden ist eine lavierte Zeichnung, die im Bild beleuchtet wird: Mond (vorgerechnet), Leuchtkugeln und Mündungsfeuer (je Bildpunkt, mit Schatten aus dem
   Höhenfeld). Vier Kacheln gehen an die Grafikkarte: Höhe und Neigung, Mondlicht und Verdeckung, die Tuschezeichnung der Dinge (Draht, Stümpfe, Bretter, Wrack)
   und was der Held gerade überblickt. Ohne WebGL bleibt ein einfacheres Bild mit Mondlicht und einem hellen Kreis unter der Leuchtkugel. */
const W2 = K2.werk, ZB = 1.5; // Bildpunkte je Spielpunkt in der Tuscheebene
const MOND = [.86, -.5, .42]; // Richtung zum Mond: tief im Osten
const FRAG = `precision highp float;varying vec2 uv;uniform vec2 K,S,N,G;uniform sampler2D tH,tB,tS,tV,tK;uniform vec4 L[4];uniform float Lk[4];uniform vec3 H;uniform float mond,zeit,sonne,schnee;
float hoehe(vec2 p){return texture2D(tH,(p/3.+.5)/N).b*108.-44.;}
void main(){
 vec2 p=K+uv*S,q=(p/3.+.5)/N;vec4 h=texture2D(tH,q),b=texture2D(tB,q),k=texture2D(tK,p/256.),k2=texture2D(tK,p/71.);
 vec3 n;n.xy=h.rg*2.-1.;n.z=sqrt(max(.02,1.-dot(n.xy,n.xy)));float z=h.b*108.-44.,eis=smoothstep(.4,.62,h.a+(k.r-.5)*.25);
 n.xy+=(k2.rg-.5)*.34*(1.-eis);n=normalize(n);
 float l=mond*(.2+1.75*b.r)*(.5+.5*b.g),warm=0.,gl=mond*eis*pow(max(0.,dot(n,normalize(vec3(.62,-.36,1.)))),18.)*.5;
 for(int i=0;i<4;i++){if(Lk[i]<.01)continue;vec3 d=vec3(L[i].xy-p,L[i].z-z);float D=length(d);if(D>L[i].w)continue;
  float f=Lk[i]*pow(1.-D/L[i].w,1.2),w=length(d.xy),st=d.z/max(w,1.),s=1.,t=3.+k.r*4.;vec2 r=d.xy/max(w,1.);
  for(int m=0;m<13;m++){if(t>w)break;s=min(s,1.-smoothstep(-1.5,2.5,hoehe(p+r*t)-(z+1.6+st*t)));t=t*1.17+3.;}
  vec3 dn=d/D;f*=mix(.05,1.,s);l+=f*(.04+1.05*pow(max(0.,dot(n,dn)),1.6))*(.55+.45*b.g);warm+=f;gl+=eis*s*Lk[i]*pow(max(0.,dot(n,normalize(dn+vec3(0.,0.,1.)))),40.)*.9;}
 float hart=l*(1.+(k.g-.5)*.55);float t=clamp(pow(max(hart,0.),.62)*1.2,0.,1.15);
 /* Schraffur: je dunkler, desto mehr Lagen */
 float a=p.x*.82+p.y*.57+k.g*9.,c=p.x*.5-p.y*.86+k.b*9.,w1=.5+.5*sin(a*1.55),w2=.5+.5*sin(c*1.7);float aus=(1.-eis)*(.55+.45*k2.r)*(1.-.72*schnee);
 t-=aus*.3*smoothstep(.42,.05,w1)*smoothstep(.62,.28,t)*(.25+t);t-=aus*.2*smoothstep(.42,.05,w2)*smoothstep(.34,.12,t)*(.3+t);
 float reif=smoothstep(.55,.8,k2.r*.6+b.b*.55)*(1.-eis)*(1.-schnee);t+=reif*(l*.35+.05*b.r)+schnee*((k2.g-.5)*.16+(k.r-.5)*.07+smoothstep(.6,.9,b.b)*.09*l);t=mix(t,t*.8+.02,eis)+gl;t+=(k.b-.5)*.05;
 vec3 nacht=mix(vec3(.052,.062,.078),vec3(.115,.10,.10),sonne),mo=mix(vec3(.60,.655,.69),vec3(1.,.94,.79),sonne),le=vec3(.93,.885,.775);float ww=clamp(warm/max(l,.05),0.,1.);
 nacht=mix(nacht,vec3(.082,.108,.150),schnee);mo=mix(mo,vec3(.745,.815,.885),schnee);le=mix(le,vec3(1.,.93,.80),schnee);
 vec3 o=mix(nacht,mix(mo,le,ww),clamp(t,0.,1.));
 vec4 s=texture2D(tS,p/G);float cov=smoothstep(.22,.6,s.a);if(cov>0.){vec3 sc=s.rgb/max(s.a,.01);o=mix(o,sc*mix(mo*1.05,vec3(1.),ww)*clamp(.16+pow(l,.62)*1.02,0.,1.1),cov);}
 /* Was er nicht überblickt, liegt im Dunst */
 vec2 e=p-H.xy;float r=length(e),v=texture2D(tV,vec2(atan(e.y,e.x)/6.2832,clamp(r/H.z,0.004,.996))).r;v=mix(1.,v,smoothstep(20.,38.,r));
 vec3 blind=mix(mix(vec3(.10,.112,.125),o*.52,.62),o*.62+vec3(.045,.042,.04),sonne);o=mix(blind,o,v);
 float ne=smoothstep(.5,.85,texture2D(tK,p/640.+vec2(zeit*.0042,zeit*.0011)).g*.75+texture2D(tK,p/300.-vec2(zeit*.003,0.)).g*.3);o=mix(o,mix(vec3(.23,.25,.27),vec3(.78,.75,.67),ww)*(.35+l*.65),ne*.24*(1.-.75*sonne));
 vec2 vg=uv-.5;o*=1.-dot(vg,vg)*.5;gl_FragColor=vec4(o,1.);}`;
const VERT = 'attribute vec2 a;varying vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

class Gelaende {
  constructor(S) { this.neu(S); }
  neu(S) {
    const K = this.k = S.karte; this.D = S.D; this.masse = 1; this.stand = 0; this.nk = S.neu.length; this.ns = S.schnitte.length; this.nh = (S.heb || []).length;
    this.c = this.c || W2.leinwand(480, 800); let gl = this.gl; if (gl === undefined) { try { gl = this.c.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch { gl = null; } if (!gl?.createShader || !gl.getExtension) gl = null; }
    this.H = new Uint8Array(K.nx * K.ny * 4); this.B = new Uint8Array(K.nx * K.ny * 4); this.rechne(0, 0, K.nx - 1, K.ny - 1);
    this.t = this.t || W2.leinwand(1, 1); const zb = this.zb = gl && gl.getParameter(gl.MAX_TEXTURE_SIZE) < K.h * ZB ? gl.getParameter(gl.MAX_TEXTURE_SIZE) / K.h : ZB; this.t.width = Math.round(K.w * zb); this.t.height = Math.round(K.h * zb);
    this.x = W2.stift(this.t); this.x.setTransform(zb, 0, 0, zb, 0, 0); zeichneDinge(this.x, S, zb); this.V = new Uint8Array(256 * 64); this.R = 460;
    if (gl && !this.gl) try { this.gl = gl; this.starte(gl); } catch (e) { console.warn('Gelände ohne WebGL:', e.message); gl = null; } this.gl = gl; if (gl) this.lade(); else this.ersatz();
    for (const q of S.schnitte) this.schnitt(q); for (const q of S.neu) this.einschlag(q);
  }
  /* Neigung, Höhe und Eis; Mondlicht mit Schatten, Verdeckung und Reif */
  rechne(i0, j0, i1, j1) {
    const { k: K, H, B } = this, n = K.nx, m = K.ny, Z = K.Z, L = Math.hypot(...MOND), [mx, my, mz] = MOND.map(v => v / L), w = Math.hypot(mx, my), R = wuerfler(9); i0 = Math.max(0, i0); j0 = Math.max(0, j0); i1 = Math.min(n - 1, i1); j1 = Math.min(m - 1, j1);
    const P = (i, j) => Z[klemm(j, 0, m - 1) * n + klemm(i, 0, n - 1)];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const p = j * n + i, q = p * 4, z = Z[p], gx = (P(i + 1, j) - P(i - 1, j)) / 6, gy = (P(i, j + 1) - P(i, j - 1)) / 6, l = Math.sqrt(1 + gx * gx + gy * gy);
      H[q] = 127.5 - gx / l * 127.5; H[q + 1] = 127.5 - gy / l * 127.5; H[q + 2] = klemm((z + 44) / 108 * 255, 0, 255); H[q + 3] = K.M[p] === STOFF.eis ? 255 : K.M[p] === STOFF.wasser && z < -15 ? 235 : 0;
      let s = 1; for (let t = 1.4; t < 26; t = t * 1.22 + .5) { const v = P(Math.round(i + mx / w * t), Math.round(j + my / w * t)) - (z + 1 + mz / w * t * 3); if (v > 0) { s = Math.max(0, 1 - v / 3); if (!s) break; } }
      let o = 0; for (const [a, b] of [[3, 0], [-3, 0], [0, 3], [0, -3], [6, 5], [-6, 5], [6, -5], [-6, -5]]) o += Math.max(0, P(i + a, j + b) - z); o /= 8;
      B[q] = klemm((-gx * mx - gy * my + mz) / l * s, 0, 1) * 255; B[q + 1] = 255 * klemm(1.05 - o / 13, 0, 1); B[q + 2] = klemm(.5 + (z - (P(i + 7, j) + P(i - 7, j) + P(i, j + 7) + P(i, j - 7)) / 4) / 9, 0, 1) * 255; B[q + 3] = 255;
    }
  }
  starte(gl) {
    const bau = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const P = this.p = gl.createProgram(); gl.attachShader(P, bau(gl.VERTEX_SHADER, VERT)); gl.attachShader(P, bau(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(P); gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (const n of ['K', 'S', 'N', 'G', 'H', 'mond', 'zeit', 'sonne', 'schnee', 'L', 'Lk', 'tH', 'tB', 'tS', 'tV', 'tK']) this.u[n] = gl.getUniformLocation(P, n); this.T = ['tH', 'tB', 'tS', 'tV', 'tK'].map((n, i) => { const t = gl.createTexture(); gl.uniform1i(this.u[n], i); return t; });
    this.c.addEventListener?.('webglcontextlost', e => { e.preventDefault(); this.weg = 1; }); this.c.addEventListener?.('webglcontextrestored', () => { this.weg = 0; this.starte(gl); this.lade(); });
  }
  bind(i, wrap) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this.T[i]); if (wrap === undefined) return; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap === 1 ? gl.REPEAT : gl.CLAMP_TO_EDGE); }
  lade() {
    const gl = this.gl, K = this.k; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); this.bind(2, 0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    for (const [i, d] of [[0, this.H], [1, this.B]]) { this.bind(i, 0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, K.nx, K.ny, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); }
    this.bind(3, 2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 64, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.V);
    const { korn, wolke, fein } = W2.kacheln(), n = 512, d = new Uint8Array(n * n * 3); for (let i = 0; i < n * n; i++) { d[i * 3] = korn[i] * 255; d[i * 3 + 1] = klemm((wolke[i] - .5) * 1.5 + .5, 0, 1) * 255; d[i * 3 + 2] = fein[i] * 255; } this.bind(4, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, n, n, 0, gl.RGB, gl.UNSIGNED_BYTE, d);
    gl.uniform2f(this.u.N, K.nx, K.ny); gl.uniform2f(this.u.G, K.w, K.h);
  }
  /* Ein Einschlag oder ein Schnitt im Draht: nur das Stück neu rechnen */
  flicken(x, y, r) { const K = this.k, i0 = Math.max(0, Math.floor((x - r) / 3)), j0 = Math.max(0, Math.floor((y - r) / 3)), i1 = Math.min(K.nx - 1, Math.ceil((x + r) / 3)), j1 = Math.min(K.ny - 1, Math.ceil((y + r) / 3)), w = i1 - i0 + 1, h = j1 - j0 + 1; if (w < 1 || h < 1) return; this.rechne(i0, j0, i1, j1); if (!this.gl) return this.ersatz(i0, j0, w, h);
    const gl = this.gl; for (const [i, d] of [[0, this.H], [1, this.B]]) { const q = new Uint8Array(w * h * 4); for (let j = 0; j < h; j++) q.set(d.subarray(((j + j0) * K.nx + i0) * 4, ((j + j0) * K.nx + i1 + 1) * 4), j * w * 4); this.bind(i); gl.texSubImage2D(gl.TEXTURE_2D, 0, i0, j0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, q); } }
  radiere(x, y, r, erde) {
    const k = this.x, R = wuerfler(x * 7 + y | 0); k.save(); k.globalCompositeOperation = 'destination-out'; k.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, q = r * (.86 + R() * .26); k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } k.fill(); if (erde) { k.globalCompositeOperation = 'source-over'; k.fillStyle = '#5d5140'; k.fill(); k.fillStyle = '#443a2e'; for (let i = 0; i < r * .9; i++) { const a = R() * 6.28, q = r * R() * 1.12, s = 1 + R() * 2.4; k.fillRect(x + Math.cos(a) * q, y + Math.sin(a) * q, s, s); } } k.restore(); if (!this.gl) return;
    const zb = this.zb, a = Math.max(0, Math.floor((x - r * 1.2) * zb)), b = Math.max(0, Math.floor((y - r * 1.2) * zb)), w = Math.min(this.t.width - a, Math.ceil(r * 2.4 * zb)), h = Math.min(this.t.height - b, Math.ceil(r * 2.4 * zb)); if (w < 1 || h < 1) return; const c = W2.leinwand(w, h); W2.stift(c).drawImage(this.t, a, b, w, h, 0, 0, w, h); const gl = this.gl; this.bind(2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, a, b, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }
  einschlag([x, y, r]) { this.radiere(x, y, r * .95, !!this.D.karte.wiese); this.flicken(x, y, r * 2.3); }
  schnitt([x, y, r]) { this.radiere(x, y, r); }
  /* Was der Held überblickt: Strahlen über das Höhenfeld, 256 Richtungen, 64 Entfernungen */
  blick(S) {
    const K = this.k, h = S.held, V = this.V, z0 = K.z(h.x, h.y) + Math.max(h.hoch, h.zielt ? 0 : 13) + 1, R = this.R, s = R / 64;
    for (let a = 0; a < 256; a++) { const c = Math.cos(a / 256 * 6.2832), q = Math.sin(a / 256 * 6.2832); let m = -9; for (let i = 0; i < 64; i++) { const d = (i + .5) * s, z = K.z(h.x + c * d, h.y + q * d), v = (z + 13 - z0) / d; V[i * 256 + a] = d < 18 ? 255 : klemm((v - m) * d / 7 + .75, 0, 1) * 255; const f = (z - z0) / d; if (f > m && d > 9) m = f; } }
  }
  /* Zeichnet den Ausschnitt ab (kx, ky), w × h Spielpunkte, auf den Bildschirm */
  zeig(k, S, kx, ky, w, h, bw, bh) {
    this.blick(S); while (this.nk < S.neu.length) this.einschlag(S.neu[this.nk++]); while (this.ns < S.schnitte.length) this.schnitt(S.schnitte[this.ns++]); while (this.nh < (S.heb || []).length) { const [a, b, c, d] = S.heb[this.nh++]; this.flicken((a + c) / 2, (b + d) / 2, Math.max(c - a, d - b) / 2 + 40); }
    if (!this.gl || this.weg) return this.zeig2d(k, S, kx, ky, w, h, bw, bh);
    const gl = this.gl, c = this.c, m = Math.min(DPR, 1.5) * this.masse, W_ = Math.round(bw * m), H_ = Math.round(bh * m), u = this.u; if (c.width !== W_ || c.height !== H_) { c.width = W_; c.height = H_; } gl.viewport(0, 0, W_, H_);
    const mx_ = kx + w / 2, my_ = ky + h / 2, nah_ = S.D.ohne ? l => 1 + (Math.max(0, Math.hypot(l.x - mx_, (l.y - my_) * .7) - 130) / 90) ** 2 : () => 1; this.bind(3); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 256, 64, gl.LUMINANCE, gl.UNSIGNED_BYTE, this.V); const q = [...S.lichter].filter(l => l.k > .01).sort((a, b) => b.k * b.r / nah_(b) - a.k * a.r / nah_(a)).slice(0, 4), L = new Float32Array(16), Lk = new Float32Array(4); q.forEach((l, i) => { L.set([l.x, l.y, l.z, l.r * 1.12], i * 4); Lk[i] = l.k * (l.art === 'leucht' ? .8 : l.art === 'blitz' ? 1.05 : .95); });
    gl.uniform2f(u.K, kx, ky); gl.uniform2f(u.S, w, h); gl.uniform3f(u.H, S.held.x, S.held.y, this.R); gl.uniform1f(u.mond, .06 + (S.mond + (S.glimm || 0) * 2) * 1.1 + (S.D.ohne ? .07 : 0)); gl.uniform1f(u.zeit, S.t); gl.uniform1f(u.sonne, S.D.sonne && !S.w.nacht_ ? 1 : 0); gl.uniform1f(u.schnee, S.D.schnee ? 1 : 0); gl.uniform4fv(u.L, L); gl.uniform1fv(u.Lk, Lk); gl.drawArrays(gl.TRIANGLES, 0, 3); k.drawImage(c, 0, 0, bw, bh);
  }
  /* Ohne WebGL: das Mondbild einmal vorgerechnet, dazu ein heller Kreis */
  ersatz(i0 = 0, j0 = 0, w = this.k.nx, h = this.k.ny) {
    const { k: K, H, B } = this; if (!this.e) { this.e = W2.leinwand(K.nx, K.ny); } else if (!i0 && !j0 && w === K.nx) { this.e.width = K.nx; this.e.height = K.ny; } const x = W2.stift(this.e, 1), I = x.createImageData(w, h), D = I.data, { korn } = W2.kacheln();
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = ((j + j0) * K.nx + i + i0) * 4, o = (j * w + i) * 4, l = (.2 + .75 * B[q] / 255) * (.5 + .5 * B[q + 1] / 255) + (korn[((j + j0) & 511) * 512 + ((i + i0) & 511)] - .5) * .1, e = H[q + 3] / 255; const s = this.D.schnee ? 1.32 : 1; D[o] = 14 + 96 * l * s + 16 * e; D[o + 1] = 17 + 104 * l * s + 18 * e; D[o + 2] = 22 + 108 * l * s * (s > 1 ? 1.08 : 1) + 24 * e; D[o + 3] = 255; }
    x.putImageData(I, i0, j0);
  }
  zeig2d(k, S, kx, ky, w, h, bw, bh) {
    if (!this.e) this.ersatz(); const s = bw / w; k.fillStyle = '#12161b'; k.fillRect(0, 0, bw, bh); k.save(); k.scale(s, s); k.translate(-kx, -ky); k.drawImage(this.e, -1.5, -1.5, this.k.nx * 3, this.k.ny * 3); k.drawImage(this.t, 0, 0, this.k.w, this.k.h);
    for (const l of S.lichter) if (l.k > .01) { const q = k.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r * .8), a = Math.min(.55, l.k * .5); q.addColorStop(0, `rgba(196,184,152,${a})`); q.addColorStop(.6, `rgba(196,184,152,${a * .4})`); q.addColorStop(1, 'rgba(196,184,152,0)'); k.globalCompositeOperation = 'lighter'; k.fillStyle = q; k.fillRect(kx, ky, w, h); k.globalCompositeOperation = 'source-over'; }
    k.restore();
  }
}

/* ----- Die Tuschezeichnung der Dinge am Boden ----- */
function zeichneDinge(k, S, zb) {
  const K = S.karte, D = K.D; W2.malen(D.saat, zb, () => {
    const R = wuerfler(D.saat + 5), { strich, flaeche, umriss, rund, linie, koerper } = W2, HELL = '#b9b19c', HOLZ = '#7d6f5a', BRETT = '#8d7f67', EISEN = '#5d5a55', entlang = (p, schritt, f) => { let rest = 0, n = 0; for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i], l = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax); let t = rest; for (; t < l; t += schritt) f(ax + (bx - ax) * t / l, ay + (by - ay) * t / l, a, n++); rest = t - l; } };
    /* Steine, dürres Gras, Splitter */
    for (let i = 0; i < K.w * K.h / 1500; i++) { const x = R() * K.w, y = R() * K.h, s = K.stoff(x, y); if (s === STOFF.eis || s === STOFF.diele || K.fest(x, y) || s === STOFF.kohle || s === STOFF.dach || s === STOFF.pflaster && R() < .85) continue; if (R() < .55) { const n = 2 + R() * 3 | 0; for (let j = 0; j < n; j++) { const a = -1.9 + R() * 1.1, l = 4 + R() * 6; strich(k, [[x + j * 1.6, y], [x + j * 1.6 + Math.cos(a) * l * .6, y + Math.sin(a) * l * .7], [x + j * 1.6 + Math.cos(a) * l * 1.3, y + Math.sin(a) * l]], 1.3, 'an', R() < .4 ? '#a39c89' : '#2a2824'); } } else { const r = 1 + R() * 1.8; flaeche(k, rund(x, y, r + .7, r, 6), '#211f1c'); flaeche(k, rund(x - .4, y - .5, r * .7, r * .6, 5), '#8a8475'); } }
    /* Risse im Eis */
    for (const [x, y, r, t, e] of K.trichter) if (e) for (let i = 0; i < 9; i++) { const a = R() * 6.28, b = a + 1.4 + R() * 1.6, q = r * .5; strich(k, [[x + Math.cos(a) * q * R(), y + Math.sin(a) * q * R()], [x + (R() - .5) * q, y + (R() - .5) * q], [x + Math.cos(b) * q, y + Math.sin(b) * q]].map(v => K.stoff(...v) === STOFF.eis ? v : [x + (R() - .5) * 10, y + (R() - .5) * 10]), 1, 'spitz', R() < .5 ? '#cfd2cd' : '#3b434a'); }
    if (D.kasten) zeichneHafen(k, S, R);
    /* Gräben: Laufbretter, Verschalung, Sandsäcke auf der Brustwehr */
    for (const G of D.graben || []) { const flach = G.t < 20, s = G.b / 2; entlang(G.p, flach ? 13 : 8.5, (x, y, a) => { if (flach && R() < .45) return; const c = Math.cos(a), q = Math.sin(a), b = flach ? 6 + R() * 4 : 10, d = (R() - .5) * .14, X = x + (R() - .5) * 2, Y = y + (R() - .5) * 2, u = -Math.sin(a + d), v = Math.cos(a + d), p = [[X + u * b - c * 2.6, Y + v * b - q * 2.6], [X + u * b + c * 2.6, Y + v * b + q * 2.6], [X - u * b + c * 2.6, Y - v * b + q * 2.6], [X - u * b - c * 2.6, Y - v * b - q * 2.6]]; k.beginPath(); p.forEach(z => k.lineTo(...z)); k.closePath(); k.fillStyle = '#1d1a17'; k.fill(); k.beginPath(); p.map(([A, B]) => [X + (A - X) * .86, Y + (B - Y) * .82]).forEach(z => k.lineTo(...z)); k.closePath(); k.fillStyle = R() < .5 ? HOLZ : BRETT; k.fill(); });
      if (!flach) for (const o of [-1, 1]) { entlang(G.p, 15, (x, y, a) => { const X = x - Math.sin(a) * (s + 6) * o, Y = y + Math.cos(a) * (s + 6) * o; sack(k, X + (R() - .5) * 3, Y + (R() - .5) * 3, a + (R() - .5) * .3, R); }); entlang(G.p, 22, (x, y, a) => flaeche(k, rund(x - Math.sin(a) * (s - 5) * o, y + Math.cos(a) * (s - 5) * o, 2.3, 2.3, 6), '#1c1916')); } }
    for (const G of D.damm || []) for (const o of [-3.4, 3.4]) entlang(G.p, 12.5, (x, y, a) => sack(k, x - Math.sin(a) * o + (R() - .5) * 2, y + Math.cos(a) * o + (R() - .5) * 2, a + (R() - .5) * .25, R));
    /* Zerschossener Wald: Stümpfe, Splitterkränze, gestürzte Stämme */
    for (const [x, y, r, h] of K.staemme) { if (R() < .5) { const a = R() * 6.28, l = 38 + R() * 46, c = Math.cos(a), q = Math.sin(a), p = [[x + c * 9, y + q * 9], [x + c * l * .5 + (R() - .5) * 6, y + q * l * .5 + (R() - .5) * 6], [x + c * l, y + q * l]]; strich(k, p, 9 * zb * .8, 'an', '#1b1815'); strich(k, p.map(([A, B]) => [A - .9, B - 1.1]), 5.6 * zb * .8, 'an', HOLZ); strich(k, p.map(([A, B]) => [A + 1, B + .6]), 1.2, 'an', '#2a2521'); for (let i = 0; i < 3; i++) { const t = .35 + R() * .5, b = a + (R() < .5 ? .8 : -.8), X = x + c * l * t, Y = y + q * l * t; strich(k, [[X, Y], [X + Math.cos(b) * 9, Y + Math.sin(b) * 9], [X + Math.cos(b) * 16, Y + Math.sin(b) * 15]], 2.6, 'an', '#1f1b18'); } }
      const z = Array.from({ length: 13 }, (_, i) => { const a = i / 13 * 6.283, q = r * (i % 2 ? 1.5 + R() * .5 : .95); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }); k.beginPath(); z.forEach(v => k.lineTo(...v)); k.closePath(); k.fillStyle = '#191613'; k.fill(); k.beginPath(); z.map(([A, B]) => [x + (A - x) * .74, y + (B - y) * .74]).forEach(v => k.lineTo(...v)); k.closePath(); k.fillStyle = h > 34 ? '#a3937a' : '#877a66'; k.fill(); for (let i = 1; i < 3; i++) umriss(k, rund(x + .3, y, r * .24 * i, r * .22 * i, 7), 1, 1, '#4a4036'); }
    /* Stacheldraht: drei Reihen Pfähle, dazwischen Rollen und Spanndrähte */
    for (const G of D.draht || []) { const drin = (x, y) => K.stoff(x, y) === STOFF.draht; for (const o of [-1, 0, 1]) { const O = o * G.b * .31, pf = []; entlang(G.p, 31, (x, y, a) => pf.push([x - Math.sin(a) * O + (R() - .5) * 7, y + Math.cos(a) * O + (R() - .5) * 7]));
      for (let i = 1; i < pf.length; i++) { const [a, b] = [pf[i - 1], pf[i]]; if (!drin((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue; for (let j = 0; j < 2; j++) { const p = [a, [(a[0] + b[0]) / 2 + (R() - .5) * 8, (a[1] + b[1]) / 2 + (R() - .5) * 10], b]; strich(k, p.map(([X, Y]) => [X + 1, Y + 1.6]), 1.7, 'gleich', '#121110'); strich(k, p, 1.35, 'gleich', R() < .5 ? HELL : '#8f8a7d'); }
        for (let t = 0; t < 1; t += .2) { const X = misch(a[0], b[0], t) + (R() - .5) * 4, Y = misch(a[1], b[1], t) + (R() - .5) * 5, r = 6.5 + R() * 3; if (!drin(X, Y)) continue; k.lineWidth = 1.5; k.strokeStyle = '#141210'; k.beginPath(); k.ellipse(X + .9, Y + 1.5, r, r * .86, R() * 3, R(), 5 + R() * 1.6); k.stroke(); k.lineWidth = .95; k.strokeStyle = R() < .4 ? HELL : '#7f7a6d'; k.beginPath(); k.ellipse(X, Y, r, r * .86, R() * 3, R(), 5 + R() * 1.6); k.stroke(); for (let q = 0; q < 2; q++) { const w = R() * 6.28, A = X + Math.cos(w) * r, B = Y + Math.sin(w) * r * .86; k.strokeStyle = HELL; k.lineWidth = 1; k.beginPath(); k.moveTo(A - 1.8, B - 1.6); k.lineTo(A + 1.8, B + 1.6); k.stroke(); } } }
      for (const [x, y] of pf) if (drin(x, y)) { const a = R() * 3; for (const w of [a, a + 1.5]) { const c = Math.cos(w) * 7, q = Math.sin(w) * 7; strich(k, [[x - c, y - q], [x, y], [x + c, y + q]], 4.6, 'gleich', '#171411'); strich(k, [[x - c, y - q - .7], [x, y - .7], [x + c, y + q - .7]], 2, 'gleich', HOLZ); } } }
      for (const [x, r] of G.luecke || []) { let y = 0, m = 1e9; entlang(G.p, 4, (X, Y) => { if (Math.abs(X - x) < m) { m = Math.abs(X - x); y = Y; } }); for (const s of [-1, 1]) { const X = x + s * (r + 2), Y = y + s * 4; strich(k, [[X, Y + 8], [X + 1, Y], [X, Y - 9]], 5.4, 'gleich', '#171411'); strich(k, [[X - .6, Y + 7], [X + .4, Y], [X - .6, Y - 8]], 2.6, 'gleich', BRETT); if (s > 0) { flaeche(k, [[X, Y - 9], [X + 9, Y - 13], [X + 15, Y - 8], [X + 8, Y - 5]], '#1c1916'); flaeche(k, [[X + 1, Y - 9.4], [X + 8.4, Y - 12], [X + 13.4, Y - 8.2], [X + 7.6, Y - 6]], '#d8d0bb'); } } } }
    /* Kisten, Kartuschen, verlorene Spaten */
    for (let i = 0; i < (D.kasten ? 0 : 26); i++) { const x = 40 + R() * (K.w - 80), y = 160 + R() * (K.h - 300), a = R() * 6.28; if (K.stoff(x, y) || K.fest(x, y)) continue; const c = Math.cos(a), q = Math.sin(a); if (R() < .5) { strich(k, [[x, y], [x + c * 10, y + q * 10], [x + c * 20, y + q * 20]], 5, 'gleich', '#1b1815'); strich(k, [[x, y - .6], [x + c * 19, y + q * 19 - .6]], 2.4, 'gleich', '#94835f'); } else { strich(k, [[x, y], [x + c * 22, y + q * 22]], 3.4, 'gleich', '#1b1815'); strich(k, [[x, y - .4], [x + c * 21, y + q * 21 - .4]], 1.5, 'gleich', BRETT); flaeche(k, rund(x + c * 26, y + q * 26, 6, 5, 7), '#1b1815'); flaeche(k, rund(x + c * 26 - .5, y + q * 26 - .6, 4.4, 3.4, 7), EISEN); } }
    if (S.D.tank) tankVonOben(k, S.D.tank, R); if (S.D.wrack) (S.D.wrack.typ === 'nieuport' ? wrackNieuport : wrack)(k, S.D.wrack, R);
  });
}
function sack(k, x, y, a, R) { const c = Math.cos(a), q = Math.sin(a), p = [[-7, -2.6], [-6, -4], [0, -4.4], [6, -4], [7.2, -2], [7, 2.6], [5.6, 4.2], [0, 4.4], [-6, 4], [-7.2, 2.4]], f = s => p.map(([u, v]) => [x + (u * c - v * q) * s, y + (u * q + v * c) * s]); W2.flaeche(k, f(1.08), '#1a1714'); W2.flaeche(k, f(.84).map(([A, B]) => [A - .5, B - .6]), R() < .5 ? '#877d68' : '#756c5b'); W2.strich(k, [[x + c * 3.4 - q * -2, y + q * 3.4 + c * -2], [x + c * 3 - q * 2.4, y + q * 3 + c * 2.4]], 1, 'an', '#2b2621'); }
/* Der Zweisitzer von oben, gebrochen: Bespannung mit Rippen und Tatzenkreuzen, die rechte Fläche liegt daneben. x zeigt zum Motor */
function wrack(k, { x, y, a }, R) {
  const { strich, flaeche, umriss, linie, rund } = W2, T = '#8b8876', INK = '#171411', feld = (p, c) => { k.beginPath(); p.forEach(q => k.lineTo(...q)); k.closePath(); k.fillStyle = c; k.fill(); };
  const kreuz = (x, y, s) => { feld([[x - s * 1.12, y - s * 1.12], [x + s * 1.12, y - s * 1.12], [x + s * 1.12, y + s * 1.12], [x - s * 1.12, y + s * 1.12]], '#cfc8b4'); for (let i = 0; i < 4; i++) { k.save(); k.translate(x, y); k.rotate(i * Math.PI / 2); k.beginPath(); k.moveTo(0, 0); k.quadraticCurveTo(s * .55, -s * .16, s, -s * .5); k.lineTo(s, s * .5); k.quadraticCurveTo(s * .55, s * .16, 0, 0); k.fillStyle = INK; k.fill(); k.restore(); } };
  const flaeche_ = (l, riss) => { const P = [[14, 0], [15, l * .8], [10, l * .97], [2, l], [-10, l * .97], [-16, l * .84], [-14, 0]]; feld(P.map(([u, v]) => [u * 1.06, v * 1.012]), INK); feld(P.map(([u, v]) => [u * .95, v * .985]), T); for (let v = 7; v < l * .95; v += 7.5) linie(k, -13, v, 13, v + (R() - .5), 1.1, 'gleich', '#45423a'); linie(k, 9, 2, 9, l * .93, 1.4, 'gleich', '#35322b'); linie(k, -8, 2, -8, l * .93, 1.2, 'gleich', '#35322b'); kreuz(0, l * .7, 9); for (const [u, v, r] of riss) { const p = rund(u, v, r, r * 1.3, 9).map(([A, B]) => [A + (R() - .5) * r * .7, B + (R() - .5) * r * .7]); flaeche(k, p, '#191614'); for (let i = -1; i < 2; i++) linie(k, u - r, v + i * 5, u + r, v + i * 5, 1.2, 'gleich', '#7a6b52'); } };
  k.save(); k.translate(x, y); k.rotate(a); k.scale(1.45, 1.45);
  /* Dunkler Fleck aus Öl und verbrannter Erde */
  flaeche(k, rund(24, 6, 46, 34, 14).map(([A, B]) => [A + (R() - .5) * 12, B + (R() - .5) * 12]), 'rgba(16,15,14,.62)');
  k.save(); k.translate(16, 9); k.rotate(.16); flaeche_(76, [[4, 22, 7], [-6, 47, 6]]); k.restore();
  k.save(); k.translate(20, -9); k.rotate(.42); k.scale(1, -1); flaeche_(58, [[2, 18, 9], [6, 40, 5]]); k.restore();
  /* Rumpf */
  const ru = [[44, -6], [46, 0], [44, 6], [30, 9], [4, 9], [-30, 6], [-62, 2.6], [-62, -2.6], [-30, -6], [4, -9], [30, -9]]; flaeche(k, ru.map(([u, v]) => [u * 1.03, v * 1.14]), INK); flaeche(k, ru.map(([u, v]) => [u * .98, v * .86]), '#777462'); for (const u of [-50, -40, -30, -20]) linie(k, u, -6, u, 6, 1.1, 'gleich', '#3b382f');
  for (const [A, B, C] of [[-62, -4, -22], [-62, 4, 22]]) { feld([[A + 12, B], [A + 4, C], [A - 8, C], [A - 8, B]], INK); feld([[A + 10, B], [A + 3, C * .93], [A - 6, C * .93], [A - 6, B]], T); } strich(k, [[-50, 0], [-60, 0], [-72, 1]], 3.2, 'gleich', INK);
  flaeche(k, rund(6, 0, 7.4, 6.4, 9), INK); flaeche(k, rund(-12, 0, 8, 6.8, 9), INK); umriss(k, rund(-12, 0, 8.6, 7.4, 10), 2.2, 1, '#a39a84'); flaeche(k, rund(6, 0, 3.4, 3, 7), '#4b3c2d');
  /* Motor: sechs Zylinder, geborstene Schraube */
  for (let i = 0; i < 6; i++) { flaeche(k, rund(20 + i * 4.4, 0, 2.3, 3.4, 7), '#141210'); flaeche(k, rund(20 + i * 4.4 - .3, -.5, 1.4, 2.2, 6), '#8d897c'); } strich(k, [[46, 0], [49, 14], [46, 30]], 6.4, 'an', INK); strich(k, [[46, 0], [48.4, 13], [45.6, 28]], 3.6, 'an', '#7a6243'); strich(k, [[46, 0], [48, -7], [45, -14]], 6, 'gleich', INK); strich(k, [[46, 0], [47.6, -7], [44.8, -13]], 3.4, 'gleich', '#7a6243');
  for (const [u, v, A, B] of [[14, 9, 20, 34], [28, 9, 31, 36], [14, -9, 30, -30], [30, -9, 42, -26]]) linie(k, u, v, A, B, 1, 'gleich', '#1a1815'); k.restore();
}

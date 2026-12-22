/* ===== MANGA: Zwischensequenzen als gezeichnete Seiten. Tusche und Rasterfolie auf altem Papier, einzige Farbe Krapprot ===== */
let PAPER='#ebe5d6',INK='#151311',AKA='#a3271f',AKA2='#6e1813';const PGX=8,PGW=464;let PGY=58,PGH=736; // Seite füllt die Höhe des Schirms (pgFit)
function pgFit(){PGY=58-XT+SAT;PGH=H+XB-SAB-6-PGY}
const chY=n=>H+XB-SAB-48-n*66; // oberster Antwortknopf bei n Antworten

/* Zeichenstile zur Auswahl: Papier, Tusche, Rot und die Art der Schattierung (tone) */
const MSTYLES={
 gekiga:{n:'Gekiga',d:'Tusche, Rasterpunkte, Krapprot',paper:'#ebe5d6',ink:'#151311',aka:'#a3271f',aka2:'#6e1813',tone:'dots',bw:3},
 sumi:{n:'Sumi-e',d:'Tuschmalerei mit grauen Lavuren',paper:'#e8dec6',ink:'#1b1916',aka:'#b0362a',aka2:'#7a2219',tone:'wash',bw:3.5,fib:1},
 hanga:{n:'Holzschnitt',d:'Farbholzschnitt in Indigo und Ocker',paper:'#efe3c4',ink:'#1f2533',aka:'#b5432f',aka2:'#7c2a1f',tone:'flat',bw:4,grain:1,pal:['#e2d3ad','#c9b38a','#a3a89c','#76858d','#4c5d70','#2c3b50']},
 druck:{n:'Kriegsdruck',d:'Zweifarbendruck der 1940er',paper:'#e3d6b8',ink:'#1c1a17',aka:'#b8281e',aka2:'#7d1a12',tone:'dots2',tc:'#a87a32',bw:3},
 noir:{n:'Noir',d:'Nur Schwarz und Weiß, harte Schatten',paper:'#efebe2',ink:'#0c0b0a',aka:'#b01e18',aka2:'#6a120e',tone:'noir',bw:3.5},
};
let MST='hanga';
function mStyle(id){const s=MSTYLES[id]||MSTYLES.gekiga;MST=MSTYLES[id]?id:'gekiga';PAPER=s.paper;INK=s.ink;AKA=s.aka;AKA2=s.aka2;TN={};MPAPER=null;
 if(MG&&MG.page)for(const p of MG.page.panels)mDraw(p)}
/* Figuren: hair = Frisur oder Kopfbedeckung, wear = Kleidung, f = Frau, age = Falten, side = Standardseite im Panel (−1 links) */
const CH={
 ren:{n:'Ren',hair:'ren',wear:'pilot',side:-1},
 koji:{n:'Kōji',hair:'koji',wear:'pilot',side:1},
 otaka:{n:'Ōtaka',hair:'cap',wear:'offz',age:2,mus:1,scar:1,side:1},
 hirano:{n:'Hirano',hair:'tuch',wear:'arbeit',age:2,stub:1,side:1},
 akane:{n:'Akane',hair:'akane',wear:'bluse',f:1,side:1},
 shimura:{n:'Shimura',hair:'glatt',wear:'stab',glas:1,side:1},
 sho:{n:'Shō',hair:'kurz',wear:'pilot',jung:1,side:1},
 fumi:{n:'Fumi',hair:'schwester',wear:'kittel',f:1,side:1},
 mitsu:{n:'Mitsu',hair:'pagen',wear:'schule',f:1,kind:1,side:1},
 hayase:{n:'Hayase',hair:'kurz',wear:'pilot',jung:1,pfl:1,side:1},
 arai:{n:'Arai',hair:'kurz',wear:'pilot',jung:1,sommer:1,side:1},
 morita:{n:'Morita',hair:'kurz',wear:'pilot',age:2,stub:1,side:1},
 tom:{n:'Tom',hair:'blond',wear:'flieger',side:1}, // Lt. Tom Weller, Navigator einer B-29
 funk:{n:'Funk'},
};
/* ---------- Werkzeuge: alle Formen in lokalen Einheiten aufbauen, gemalt wird in Pixeln (c._b = Grundmatrix) ---------- */
const mB=c=>c.setTransform(c._b[0],0,0,c._b[0],0,0);
function sk(c,w,col=INK){c.save();mB(c);c.lineWidth=w;c.strokeStyle=col;c.lineJoin='round';c.lineCap='round';c.stroke();c.restore()}
function fl(c,col){c.save();mB(c);c.fillStyle=col;c.fill();c.restore()}
let TN={};
/* Rasterfolie: d = Deckung 0..1, Punkte im 45-Grad-Raster */
function tnP(c,d){const k=Math.round(cl2(d,0,1)*10)/10;if(TN[k]!==undefined)return TN[k];const S2=MSTYLES[MST],z=Math.round((S2.tone==='dots2'?7:5)*DPR),q=document.createElement('canvas');q.width=q.height=z;const x=q.getContext('2d');
 if(x&&x.arc){x.fillStyle=S2.tone==='dots2'?S2.tc:INK;const r=Math.sqrt(k/Math.PI)*z;x.beginPath();x.arc(z/2,z/2,Math.min(r,z*.72),0,TAU);x.fill();if(r>z*.5){for(const[a,b]of[[0,0],[z,0],[0,z],[z,z]]){x.beginPath();x.arc(a,b,r-z*.5,0,TAU);x.fill()}}}
 const p=c.createPattern?c.createPattern(q,'repeat'):null;if(p&&p.setTransform&&typeof DOMMatrix!=='undefined')p.setTransform(new DOMMatrix().rotateSelf(45));return TN[k]=p}
function ft(c,d){const S2=MSTYLES[MST],t=S2.tone;
 if(t==='wash'){c.save();mB(c);c.fillStyle=`rgba(27,25,22,${cl2(d,0,1)*.78})`;c.fill();c.restore();return} // Lavur: graue Tusche, durchscheinend
 if(t==='flat'){const P2=S2.pal,i=Math.min(P2.length-1,Math.floor(cl2(d,0,1)*P2.length*1.25));c.save();mB(c);c.globalCompositeOperation='multiply';c.fillStyle=P2[i];c.fill();c.restore();return} // Holzschnitt: flache Farbflächen, über dunklen Flächen bleibt es dunkel
 if(t==='noir'){if(d<.3)return;c.save();mB(c);c.fillStyle=INK;c.fill();c.restore();return} // Noir: nur volle Schatten
 const p=tnP(c,d);if(!p)return;c.save();mB(c);c.fillStyle=p;c.fill();c.restore()}
function pl(c,a,cl){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(cl)c.closePath()}
/* weiche Kurve durch Punkte (Catmull-Rom) */
function crv(c,a,cl,cont){const n=a.length/2,P=i=>cl?[a[((i%n+n)%n)*2],a[((i%n+n)%n)*2+1]]:[a[cl2(i,0,n-1)*2],a[cl2(i,0,n-1)*2+1]];if(!cont){c.beginPath();c.moveTo(a[0],a[1])}else c.lineTo(a[0],a[1]);
 for(let i=0;i<(cl?n:n-1);i++){const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);c.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1])}if(cl)c.closePath()}
/* Pinselstrich: Breite w0 → w1 in Pixeln (MU = Pixel je Einheit beim Zeichnen von Köpfen), spitz an beiden Enden, wenn tp gesetzt */
let MU=1;
function br(c,a,w0,w1,col=INK,tp=1){w0/=MU;w1/=MU;const n=a.length/2,L=[],R=[];for(let i=0;i<n;i++){const j=Math.max(0,i-1),k=Math.min(n-1,i+1),dx=a[k*2]-a[j*2],dy=a[k*2+1]-a[j*2+1],d=Math.hypot(dx,dy)||1,t=i/(n-1||1);let w=(w0+(w1-w0)*t)/2;if(tp)w*=Math.pow(Math.sin(Math.PI*(.08+.84*t)),.6);L.push(a[i*2]-dy/d*w,a[i*2+1]+dx/d*w);R.unshift(a[i*2]+dy/d*w,a[i*2+1]-dx/d*w)}crv(c,L.concat(R),1);fl(c,col)}
const SR=s=>()=>(s=(s*16807)%2147483647)/2147483647; // gleiche Zufallsfolge je Panel
/* ---------- Köpfe: Einheit = halbe Kopfbreite, Augen bei y 0, Kinn bei y 1,34 ---------- */
const EXB={ruhig:[0,0],ernst:[.04,-.02],zorn:[.1,-.06],trauer:[-.12,.05],schreck:[-.14,-.12],lacht:[-.04,-.03],lächelt:[-.02,0],müde:[.02,.04],kalt:[.06,-.03],weint:[-.12,.06]};
function headPath(c,F){if(F)crv(c,[-.92,-.4,-.9,.25,-.66,.86,-.3,1.18,0,1.24,.3,1.18,.66,.86,.9,.25,.92,-.4,.6,-1.25,0,-1.4,-.6,-1.25],1);else crv(c,[-.96,-.4,-.95,.25,-.84,.8,-.52,1.2,-.2,1.4,.2,1.4,.52,1.2,.84,.8,.95,.25,.96,-.4,.62,-1.28,0,-1.42,-.62,-1.28],1)} // Männer: kantiger Kiefer, breites Kinn
function clothes(c,h,dark){const W=h.wear,S=s=>s;
 const body=()=>{crv(c,[-2.9,4.6,-2.6,2.6,-1.5,1.95,-.5,1.62,0,1.7,.5,1.62,1.5,1.95,2.6,2.6,2.9,4.6],0);c.lineTo(2.9,7);c.lineTo(-2.9,7);c.closePath()};
 if(W==='offz'||W==='stab'){body();fl(c,'#1d1b1a');sk(c,2);pl(c,[-.62,1.55,-.6,1.9,.6,1.9,.62,1.55],0);fl(c,'#1d1b1a');sk(c,1.6,'#d8d2c4');pl(c,[-.56,1.66,-.3,1.66,-.3,1.84,-.56,1.84],1);fl(c,'#d8d2c4');pl(c,[.3,1.66,.56,1.66,.56,1.84,.3,1.84],1);fl(c,'#d8d2c4');
  if(W==='stab')for(let i=0;i<9;i++){const t=i/8,x=1.6-t*1.2,y=2.1+Math.sin(t*Math.PI)*1.1+t*.6;c.beginPath();c.ellipse(x,y,.13,.08,-.6,0,TAU);fl(c,PAPER);sk(c,1.2)}}
 else if(W==='pilot'){body();fl(c,PAPER);ft(c,.35);sk(c,2.2);pl(c,[-1.1,2.1,-.55,3.2,-.9,4.6],0);sk(c,1.6);pl(c,[1.1,2.1,.55,3.2,.9,4.6],0);sk(c,1.6);
  crv(c,[-.75,1.5,-.4,1.85,0,1.95,.4,1.85,.75,1.5,.82,1.85,.3,2.25,-.3,2.25,-.82,1.85],1);fl(c,PAPER);sk(c,2);pl(c,[.1,2.2,.35,3.1,.6,3.0,.3,2.15],1);fl(c,PAPER);sk(c,1.6);pl(c,[-.3,2.0,0,2.1],0);sk(c,1)}
 else if(W==='flieger'){body();fl(c,'#8a7450');ft(c,.2);sk(c,2.2);crv(c,[-1.05,1.5,-.5,1.95,0,2.3,.5,1.95,1.05,1.5,1.2,2.2,.35,2.7,0,2.45,-.35,2.7,-1.2,2.2],1);fl(c,'#5e4c36');sk(c,1.8);pl(c,[0,2.4,.05,4.6],0);sk(c,2);pl(c,[-1.9,2.3,-.9,4.6],0);sk(c,5,'#c9b38a');pl(c,[1.9,2.3,.9,4.6],0);sk(c,5,'#c9b38a')}
 else if(W==='arbeit'){body();fl(c,PAPER);ft(c,.25);sk(c,2.2);crv(c,[-.8,1.55,0,1.95,.8,1.55,.9,1.9,0,2.3,-.9,1.9],1);fl(c,PAPER);sk(c,1.8);pl(c,[-1.6,2.4,-1.4,4.4],0);sk(c,1.2);pl(c,[1.6,2.4,1.4,4.4],0);sk(c,1.2)}
 else if(W==='kittel'){body();fl(c,'#f7f0dc');sk(c,2.2);crv(c,[-.7,1.5,0,1.9,.7,1.5,.95,2.0,.15,2.35,0,2.1,-.15,2.35,-.95,2.0],1);fl(c,PAPER);sk(c,1.8);for(let i=0;i<4;i++){c.beginPath();c.arc(0,2.7+i*.5,.05,0,TAU);fl(c,INK)}pl(c,[-1.5,2.5,-1.3,4.6],0);sk(c,1.1);pl(c,[1.5,2.5,1.3,4.6],0);sk(c,1.1)}
 else if(W==='schule'){body();fl(c,'#2c3b50');sk(c,2);pl(c,[-.95,1.62,-.5,1.45,0,2.2,.5,1.45,.95,1.62,1.1,2.3,0,2.75,-1.1,2.3],1);fl(c,'#3d4c60');sk(c,1.8);pl(c,[-.9,2.2,0,2.6,.9,2.2],0);sk(c,1.4,PAPER);pl(c,[-1.75,2.7,-1.1,2.7,-1.1,3.2,-1.75,3.2],1);fl(c,PAPER);sk(c,1.2);for(let i=0;i<2;i++){pl(c,[-1.62,2.86+i*.16,-1.24,2.86+i*.16],0);sk(c,1)}}
 else if(W==='bluse'){body();fl(c,'#2a2624');ft(c,.2);sk(c,2);pl(c,[-.62,1.58,0,2.35,.62,1.58,.4,1.5,0,1.9,-.4,1.5],1);fl(c,PAPER);sk(c,1.6)}}
function hairBack(c,h){if(h.hair==='pagen'){crv(c,[-1.18,-.5,-1.3,.3,-1.22,.98,-.6,1.05,.6,1.05,1.22,.98,1.3,.3,1.18,-.5,.8,-1.45,0,-1.62,-.8,-1.45],1);fl(c,INK)}if(h.hair==='schwester'){c.beginPath();c.ellipse(0,.55,1.12,.7,0,0,TAU);fl(c,INK)}if(h.hair==='akane'){crv(c,[-1.22,-.5,-1.32,.6,-1.28,1.6,-1.1,2.3,-.5,2.1,0,1.5,.5,2.1,1.1,2.3,1.28,1.6,1.32,.6,1.22,-.5,.8,-1.5,0,-1.7,-.8,-1.5],1);fl(c,INK)}}
function hairFront(c,h,o){const H=h.hair,shine=(a,w=7)=>br(c,a,w,1.5,PAPER);
 if(o.helm){crv(c,[-1.14,.5,-1.18,-.6,-.8,-1.45,0,-1.62,.8,-1.45,1.18,-.6,1.14,.5,.95,.45,.9,-.45,0,-.8,-.9,-.45,-.95,.45],1);fl(c,'#2c2724');ft(c,.25);sk(c,2.2);pl(c,[0,-1.6,0,-.82],0);sk(c,1.2);
  if(o.brille){for(const s of[-1,1]){c.beginPath();c.ellipse(.42*s,.0,.34,.27,0,0,TAU);fl(c,'#3b3836');sk(c,2.6);c.beginPath();c.ellipse(.42*s-.08,-.06,.16,.08,-.4,0,TAU);fl(c,PAPER)}pl(c,[-.1,-.02,.1,-.02],0);sk(c,3)}
  else for(const s of[-1,1]){c.beginPath();c.ellipse(.42*s,-.98,.3,.2,0,0,TAU);fl(c,'#3b3836');sk(c,2.4);c.beginPath();c.ellipse(.42*s-.07,-1.02,.13,.06,-.3,0,TAU);fl(c,PAPER)}
  pl(c,[-1.0,.45,-.7,1.15,-.3,1.38],0);sk(c,2);pl(c,[1.0,.45,.7,1.15,.3,1.38],0);sk(c,2);return}
 if(H==='ren'){crv(c,[-1.06,-.15,-1.14,-.85,-.72,-1.45,0,-1.6,.72,-1.45,1.14,-.85,1.06,-.15,.9,-.5,.74,-.28,.6,-.56,.4,-.3,.2,-.6,-.02,-.28,-.24,-.58,-.44,-.32,-.62,-.6,-.86,-.36],1);fl(c,INK);shine([-.62,-1.18,-.2,-1.36,.25,-1.34]);shine([.4,-1.2,.68,-1.06],5)}
 else if(H==='koji'){crv(c,[-1.04,-.2,-1.12,-.9,-.7,-1.45,0,-1.58,.75,-1.45,1.12,-.92,1.04,-.25,.92,-.72,.5,-.85,.62,-.5,.38,-.82,-.3,-.86,-.8,-.72],1);fl(c,INK);shine([-.7,-1.1,-.1,-1.38,.5,-1.25],8);shine([-.5,-.95,.2,-1.1],4)}
 else if(H==='akane'){crv(c,[-1.08,.2,-1.16,-.8,-.7,-1.42,0,-1.55,.7,-1.42,1.16,-.8,1.08,.2,.92,-.3,.7,-.66,.25,-.8,.05,-.62,-.25,-.82,-.7,-.62,-.95,-.2],1);fl(c,INK);shine([-.75,-1.05,-.3,-1.3,.2,-1.32],7);br(c,[1.0,-.05,1.18,.5,1.12,1.1],7,2,AKA)}
 else if(H==='kurz'){crv(c,[-1.0,-.3,-1.04,-.9,-.66,-1.38,0,-1.5,.66,-1.38,1.04,-.9,1.0,-.3,.93,-.62,.72,-.86,0,-.98,-.72,-.86,-.93,-.62],1);fl(c,INK);const r=SR(21);for(let i=0;i<26;i++){const a=Math.PI*(1.08+r()*.84),q=.86+r()*.1;pl(c,[Math.cos(a)*1.0*q,Math.sin(a)*1.45*q,Math.cos(a)*1.02*(q+.07),Math.sin(a)*1.47*(q+.07)],0);sk(c,.9,'#6d7584')}} // geschoren
 else if(H==='pagen'){crv(c,[-1.12,.55,-1.2,-.7,-.72,-1.42,0,-1.55,.72,-1.42,1.2,-.7,1.12,.55,.93,.5,.9,-.36,.45,-.4,0,-.38,-.45,-.4,-.9,-.36,-.93,.5],1);fl(c,INK);shine([-.7,-1.05,-.2,-1.24,.35,-1.18],7)}
 else if(H==='schwester'){crv(c,[-1.06,.35,-1.12,-.7,-.7,-1.38,0,-1.48,.7,-1.38,1.12,-.7,1.06,.35,.94,.05,.72,-.62,.05,-.86,-.66,-.6,-.94,.05],1);fl(c,INK);crv(c,[-1.02,-.92,-.92,-1.75,-.4,-1.98,.4,-1.98,.92,-1.75,1.02,-.92,0,-1.16],1);fl(c,'#f7f0dc');sk(c,2.2);pl(c,[-.9,-1.18,0,-1.4,.9,-1.18],0);sk(c,1.2)}
 else if(H==='blond'){crv(c,[-1.04,-.2,-1.12,-.9,-.7,-1.46,0,-1.6,.75,-1.46,1.12,-.92,1.04,-.25,.9,-.7,.55,-.5,.4,-.86,-.05,-.55,-.3,-.88,-.62,-.55,-.86,-.74],1);fl(c,'#a9854e');sk(c,2);for(const q of[-.6,-.2,.25,.6]){pl(c,[q,-1.35,q*.8+.08,-.85],0);sk(c,1,'#76685a')}}
 else if(H==='glatt'){crv(c,[-1.02,-.35,-1.08,-1.0,-.6,-1.45,.1,-1.52,.75,-1.4,1.08,-.95,1.02,-.35,.92,-.78,.2,-.92,-.55,-.86,-.9,-.75],1);fl(c,INK);pl(c,[-.3,-.9,-.42,-1.42],0);sk(c,1.4,PAPER)}
 else if(H==='tuch'){crv(c,[-1.03,-.2,-1.08,-.8,-.7,-1.38,0,-1.46,.7,-1.38,1.08,-.8,1.03,-.2,.9,-.6,0,-.72,-.9,-.6],1);fl(c,PAPER);ft(c,.45);sk(c,2);crv(c,[-1.06,-.72,0,-.95,1.06,-.72,1.06,-.48,0,-.7,-1.06,-.48],1);fl(c,PAPER);sk(c,2);pl(c,[-.5,-.86,-.2,-.62],0);sk(c,1);pl(c,[.3,-.88,.55,-.64],0);sk(c,1);crv(c,[1.02,-.62,1.32,-.82,1.4,-.5,1.22,-.42],1);fl(c,PAPER);sk(c,1.8)}
 else if(H==='cap'){pl(c,[-1.06,-.82,-1.02,-1.02,1.02,-1.02,1.06,-.82],1);fl(c,PAPER);ft(c,.5);sk(c,2);crv(c,[-1.0,-1.0,-1.22,-1.55,-.6,-1.85,.6,-1.85,1.22,-1.55,1.0,-1.0],1);fl(c,'#1d1b1a');sk(c,2);
  crv(c,[-1.12,-.86,0,-.66,1.12,-.86,.9,-.98,0,-.85,-.9,-.98],1);fl(c,INK);sk(c,2);br(c,[-.6,-.85,0,-.74,.5,-.84],5,1,PAPER);c.beginPath();c.ellipse(0,-1.32,.16,.14,0,0,TAU);fl(c,PAPER);sk(c,1.2);pl(c,[0,-1.44,0,-1.2,-.1,-1.26,.1,-1.26],0);sk(c,1.2)}}
function eyes(c,h,ex,o){const F=h.f,k=ex;
 for(const s of[-1,1]){const x0=.13*s,x1=.67*s,ex0=.4*s;let up=k==='zorn'||k==='kalt'?.035:k==='müde'?.05:k==='schreck'?-.05:0,ir=k==='schreck'?.05:k==='kalt'?.058:h.kind?.13:F?.1:h.jung?.09:.074;
  if(k==='lacht'){br(c,[x0,.06,ex0,-.06,x1,.04],2.5,4.5);continue}
  if(k==='trauer'||k==='weint')up+=s>0?0:0;
  const tl=k==='trauer'||k==='weint'?.07:0;
  c.save();crv(c,[x0,.07,ex0,-.08+up,x1,-.01+up+tl*1.2,ex0+.02*s,.13],1);c.clip();c.beginPath();c.ellipse(ex0,.03+up*.6,ir,ir*1.18,0,0,TAU);fl(c,INK);c.beginPath();c.arc(ex0-.035*s,-.01+up*.6,ir*.3,0,TAU);fl(c,PAPER);c.restore();
  br(c,[x0,.07,ex0,-.08+up,x1,-.02+up+tl],F?4:3.2,F?6.5:5.4);pl(c,[x0+.05*s,.1,ex0,.15,x1-.05*s,.07],0);sk(c,1);
  if(F){br(c,[x1-.06*s,-.02+up,x1+.06*s,-.08+up],3,1.2)}
  if(k==='müde'){pl(c,[x0+.06*s,.21,ex0,.25,x1-.08*s,.18],0);sk(c,.9)}
  if(k==='weint'){br(c,[ex0+.06*s,.16,ex0+.1*s,.4,ex0+.08*s,.62],3,1,PAPER,0);pl(c,[ex0+.06*s,.16,ex0+.1*s,.4,ex0+.08*s,.62],0);sk(c,.8)}
  const[bi,bo]=EXB[k]||[0,0];br(c,[.1*s,-.24+bi,.42*s,-.32+(bi+bo)/2,.74*s,-.27+bo],F?4:8,F?2:4.5)}
 if(k==='zorn'){pl(c,[-.05,-.2,-.02,-.08],0);sk(c,1.2);pl(c,[.06,-.22,.04,-.1],0);sk(c,1.2)}
 if(h.glas){for(const s of[-1,1]){c.beginPath();c.ellipse(.4*s,.02,.27,.22,0,0,TAU);fl(c,'rgba(235,229,214,.92)');sk(c,2.2);br(c,[.3*s,-.08,.48*s,.12],4,1,'#b8b2a4')}pl(c,[-.13,.0,.13,.0],0);sk(c,2)}}
function mouth(c,h,k){const y=h.f?.84:.86;
 if(k==='lacht'){crv(c,[-.3,y-.03,0,y+.02,.3,y-.03,.18,y+.18,0,y+.22,-.18,y+.18],1);fl(c,INK);pl(c,[-.24,y,.24,y,.2,y+.06,-.2,y+.06],1);fl(c,PAPER)}
 else if(k==='zorn'){pl(c,[-.26,y-.02,.26,y-.02,.24,y+.12,-.24,y+.12],1);fl(c,PAPER);sk(c,2.2);pl(c,[-.26,y+.05,.26,y+.05],0);sk(c,1);for(let i=-2;i<=2;i++){pl(c,[i*.09,y-.02,i*.09,y+.12],0);sk(c,.9)}}
 else if(k==='schreck'){c.beginPath();c.ellipse(0,y+.06,.1,.12,0,0,TAU);fl(c,INK)}
 else{const d=k==='trauer'||k==='ernst'||k==='kalt'||k==='weint'?.04:k==='lächelt'?-.05:0;br(c,[-.24,y+d,0,y-.01,.24,y+d],2.2,2.6);pl(c,[-.1,y+.12,.1,y+.12],0);sk(c,1.1)}}
/* Kopf von vorn. o: s (Maßstab), x/y (Mitte), fl (Spiegeln), ex (Ausdruck), sch (harte Schattenhälfte), helm, brille */
function head(c,h,o){c.save();c.translate(o.x,o.y);if(h.kind)c.translate(0,o.s*.32);c.scale(o.s*(o.fl||1)*(h.kind?.84:1),o.s*(h.kind?.72:1));MU=o.s;const ex=o.ex||'ruhig',F=h.f;
 hairBack(c,h);clothes(c,h);
 pl(c,[-.46,.9,-.52,1.75,.52,1.75,.46,.9],1);fl(c,PAPER);sk(c,2.2);crv(c,[-.5,1.05,0,1.5,.5,1.05,.5,1.4,0,1.68,-.5,1.4],1);fl(c,INK); // Hals mit Schlagschatten
 for(const s of[-1,1]){crv(c,[.94*s,-.12,1.1*s,-.08,1.12*s,.3,.94*s,.48],0);fl(c,PAPER);sk(c,2)}
 headPath(c,F);fl(c,PAPER);
 c.save();headPath(c,F);c.clip();crv(c,[.34,-1.4,.5,-.5,.42,.05,.5,.55,.3,1.05,.05,1.5,1.6,1.5,1.6,-1.4],1);o.sch?fl(c,INK):ft(c,.32); // Schattenhälfte (Licht von links)
 if(!o.sch){pl(c,[.08,.5,.25,.55,.2,.62],1);ft(c,.6)}c.restore();headPath(c,F);sk(c,2.6);
 eyes(c,h,ex,o);
 pl(c,[.05,.12,.1,.42,.12,.5],0);sk(c,1.6);crv(c,[-.12,.55,-.03,.6,.1,.56],0);sk(c,1.8); // Nase
 mouth(c,h,ex);
 if(!F){pl(c,[.58,.42,.52,.62],0);sk(c,1.3);for(let i=0;i<4;i++){pl(c,[.56+i*.06,.22,.5+i*.06,.42],0);sk(c,.9)} // Wangenknochen, Schraffur auf der Schattenseite
  if(ex==='ernst'||ex==='kalt'||ex==='zorn'||ex==='müde')for(const s of[-1,1]){pl(c,[.24*s,.24,.4*s,.27,.56*s,.22],0);sk(c,.8)}}
 if(h.age){for(const s of[-1,1]){crv(c,[.24*s,.56,.33*s,.74,.36*s,.92],0);sk(c,1.1)}pl(c,[-.22,-.42,.22,-.42],0);sk(c,.8);pl(c,[-.18,-.5,.18,-.5],0);sk(c,.8)}
 if(h.mus){crv(c,[-.3,.74,-.14,.66,0,.7,.14,.66,.3,.74,.14,.76,0,.74,-.14,.76],1);fl(c,INK)}
 if(h.scar){pl(c,[-.62,-.5,-.38,.2],0);sk(c,1.8);for(let i=0;i<4;i++){const t=i/3;pl(c,[-.62+.24*t-.05,-.5+.7*t,-.62+.24*t+.05,-.5+.7*t+.02],0);sk(c,1)}}
 if(h.stub){const r=SR(9);for(let i=0;i<70;i++){const a=r()*Math.PI,rr2=.55+r()*.75;const x=Math.cos(a)*rr2*.75,y=.75+Math.sin(a)*rr2*.45;if(y>.62&&y<1.3){c.beginPath();c.arc(x,y,.012,0,TAU);fl(c,INK)}}}
 if(h.pfl){pl(c,[.34,.3,.74,.2,.78,.36,.38,.46],1);fl(c,PAPER);sk(c,1.1)} // Pflaster auf der Wange
 if(h.sommer){const r=SR(12);for(let i=0;i<16;i++){const s=i%2?1:-1;c.beginPath();c.arc(s*(.3+r()*.36),.3+r()*.26,.018,0,TAU);fl(c,INK)}} // Sommersprossen
 if(h.brand){const r=SR(33);for(let i=0;i<9;i++){const x=.46+r()*.34,y=.02+r()*.75;crv(c,[x-.1,y,x,y-.05,x+.1,y+.02,x+.02,y+.06],1);ft(c,.1)}} // Brandnarben
 if(ex==='schreck'||ex==='müde'&&o.sw){br(c,[-.9,-.7,-.95,-.5],4,2,PAPER,0);pl(c,[-.9,-.7,-.95,-.5],0);sk(c,.8)}
 hairFront(c,h,o);c.restore();MU=1}
/* Profil nach rechts: Silhouette vor rotem Himmel oder mit Raster */
function profile(c,h,o){c.save();c.translate(o.x,o.y);c.scale(o.s*(o.fl||1),o.s);MU=o.s;const silh=o.silh;
 const pts=[-.55,2.2,-.7,1.0,-1.0,.05,-.72,-1.22,0,-1.45,.72,-.95,.9,-.3,.86,-.06,1.12,.36,.93,.5,.98,.62,.9,.72,.97,.82,.84,1.06,.58,1.24,.16,1.12,.36,1.55,.42,2.2];
 if(h.hair==='akane'){crv(c,[-.4,-1.4,-1.15,-.6,-1.3,.8,-1.0,2.1,-.3,1.4,-.4,.2],1);fl(c,INK)}
 crv(c,pts,0);c.lineTo(1.6,3);c.lineTo(-1.6,3);c.closePath();fl(c,silh?INK:PAPER);
 if(!silh){c.save();crv(c,pts,0);c.lineTo(-1.6,3);c.closePath();c.clip();crv(c,[-1.2,-1.6,.1,-1.2,-.2,.6,.2,1.3,-.2,3,-1.6,3],1);ft(c,.35);c.restore();crv(c,pts,0);sk(c,2.4);
  br(c,[.5,-.06,.66,-.1,.76,-.04],3,5);pl(c,[.44,-.28,.78,-.3],0);sk(c,4);crv(c,[-.18,.0,-.02,.08,0,.38,-.16,.42],0);sk(c,1.8)}
 if(o.helm){crv(c,[-1.08,.5,-1.1,-.6,-.6,-1.5,.2,-1.55,.78,-1.0,.7,-.55,.1,-.62,-.1,.4],1);fl(c,silh?INK:'#2c2724');if(!silh)sk(c,2);c.beginPath();c.ellipse(.45,-.82,.22,.16,-.2,0,TAU);fl(c,silh?INK:'#3b3836');if(!silh)sk(c,2)}
 else if(h.hair==='cap'){crv(c,[-1.0,-.7,-1.0,-1.5,-.2,-1.9,.6,-1.7,.75,-1.1,1.2,-1.0,1.15,-.9,.2,-.85],1);fl(c,INK)}
 else{crv(c,[-1.05,.25,-1.08,-.8,-.6,-1.5,.2,-1.58,.8,-1.05,.62,-.7,.4,-.95,.1,-.6,-.3,-.7,-.45,.1],1);fl(c,INK);if(!silh)br(c,[-.6,-1.2,-.1,-1.42,.4,-1.3],6,1.5,PAPER)}
 c.restore();MU=1}
/* Rückenansicht: Hinterkopf und Schultern */
function back(c,h,o){c.save();c.translate(o.x,o.y);c.scale(o.s,o.s);MU=o.s;clothes(c,h);pl(c,[-.45,.9,-.5,1.7,.5,1.7,.45,.9],1);fl(c,PAPER);ft(c,.4);sk(c,2);
 c.beginPath();c.ellipse(0,-.2,1.02,1.32,0,0,TAU);fl(c,o.helm?'#2c2724':INK);if(o.helm)sk(c,2);else br(c,[-.5,-1.1,0,-1.3,.5,-1.1],6,1.5,PAPER);c.restore();MU=1}
/* ---------- Hintergründe (lokale Panelkoordinaten 0..w, 0..h) ---------- */
function gt(c,w,h,d0,d1,y0=0,y1=h){const n=10;for(let i=0;i<n;i++){const a=y0+(y1-y0)*i/n;c.beginPath();c.rect(0,a,w,(y1-y0)/n+1);ft(c,d0+(d1-d0)*i/(n-1))}}
function cloud(c,x,y,s,r){const k=[];for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;k.push(x+Math.cos(a)*s*(1+r()*.3),y+Math.sin(a)*s*(.55+r()*.35))}k.push(x+s,y,x-s,y);c.beginPath();for(let i=0;i<7;i++){c.moveTo(k[i*2]+s*.35,k[i*2+1]);c.arc(k[i*2],k[i*2+1],s*.35,0,TAU)}c.rect(x-s*1.1,y-s*.1,s*2.2,s*.2);fl(c,PAPER);c.beginPath();for(let i=0;i<7;i++)c.arc(k[i*2],k[i*2+1],s*.35,Math.PI*.9,Math.PI*2.1);sk(c,1.3);pl(c,[x-s*1.05,y+s*.08,x+s*1.05,y+s*.08],0);sk(c,1.3)}
/* Kinder mit wattierter Haube gegen Splitter: haube = Kopf (von hinten: hi), kindH = ganze Figur von hinten mit Bündel, kindS = kniende Schülerin beim Kleben */
function haube(c,x,y,s,f,hi=1){const F=['#4c5d70','#76685a','#8a7450'][f%3];crv(c,[x-s*1.5,y+s*1.5,x-s*1.15,y-s*.5,x,y-s*1.5,x+s*1.15,y-s*.5,x+s*1.5,y+s*1.5,x,y+s*1.8],1);fl(c,F);sk(c,1.4);if(!hi){c.beginPath();c.ellipse(x,y+s*.2,s*.7,s*.85,0,0,TAU);fl(c,PAPER);sk(c,1)}else{pl(c,[x,y-s*1.4,x,y+s*1.6],0);sk(c,.8)}}
function kindH(c,x,y,s,f){pl(c,[x-s*1.5,y+s*1.2,x+s*1.5,y+s*1.2,x+s*1.9,y+s*5,x-s*1.9,y+s*5],1);fl(c,f===1?'#2c3b50':'#4c5d70');sk(c,1.6);for(const q of[-1,1]){br(c,[x+q*s*.8,y+s*5,x+q*s*.8,y+s*7],s*.9,s*.7,INK,0)}c.beginPath();c.ellipse(x,y+s*3,s*1.25,s*1.05,0,0,TAU);fl(c,f?'#c9b38a':'#a3a89c');sk(c,1.4);haube(c,x,y,s,f)}
function kindS(c,x,y,s,o){crv(c,[x-s*2.2,y+s*2.4,x-s*1.4,y,x,y-s*.7,x+s*1.4,y,x+s*2.2,y+s*2.4],1);fl(c,'#4c5d70');sk(c,1.3);br(c,[x+s,y+s*.4,x+s*2.4,y+s*1.6],s*.8,s*.6,PAPER,0);c.beginPath();c.arc(x,y-s*1.5,s,0,TAU);fl(c,INK);pl(c,[x-s,y-s*1.8,x+s,y-s*1.8],0);sk(c,s*.45,PAPER)}
function sea(c,w,h,y0,r,dark){c.beginPath();c.rect(0,y0,w,h-y0);fl(c,dark?INK:PAPER);for(let y=y0+3,i=0;y<h;i++){const g=1+i*.35;y+=g*2;c.beginPath();for(let x=-r()*40;x<w;x+=20+r()*50){const l=8+r()*30+i*2;c.moveTo(x,y);c.lineTo(x+l,y)}sk(c,dark?.8:1+Math.min(1.2,i*.05),dark?'#6a6258':INK)}pl(c,[0,y0,w,y0],0);sk(c,2)}
function palm(c,x,y,s,r){br(c,[x,y,x+s*.1,y-s*.5,x+s*.05,y-s],s*.09,s*.05,INK,0);const tx=x+s*.05,ty=y-s;for(let i=0;i<7;i++){const a=-Math.PI+i/6*Math.PI+(r()-.5)*.3,l=s*(.45+r()*.2);br(c,[tx,ty,tx+Math.cos(a)*l*.6,ty+Math.sin(a)*l*.4-s*.08,tx+Math.cos(a)*l,ty+Math.sin(a)*l*.4+s*.12],s*.07,s*.01)}}
function zeroSil(c,x,y,s,f=1){c.save();c.translate(x,y);c.scale(s*f,s);pl(c,[-1,0,-.2,-.12,.35,-.14,.55,-.06,1.0,-.04,1.05,.05,.5,.1,-.2,.08,-.95,.05],1);fl(c,INK);pl(c,[-.15,0,.3,0,.15,.35,-.1,.35],1);fl(c,INK);pl(c,[.75,-.04,.95,-.34,1.02,-.3,.98,0],1);fl(c,INK);c.beginPath();c.arc(-1.0,.02,.06,0,TAU);fl(c,INK);pl(c,[-1.05,-.3,-1.05,.34],0);sk(c,1.2);c.restore()}
/* Kirschzweige: hängen von oben ins Bild, Blüten in zwei Tönen, einzelne Blätter in der Luft */
function bluete(c,w,h,r,a,b){for(const[x0,s]of[[w*.02,1],[w*.98,-1]]){br(c,[x0-s*w*.04,h*.95,x0+s*w*.03,h*.5,x0+s*w*.02,h*.12],w*.05,w*.025,INK,0);br(c,[x0+s*w*.02,h*.3,x0+s*w*.2,h*.12,x0+s*w*.42,h*.1],w*.02,w*.006,INK,0)}
 for(let i=0;i<150;i++){const t=r(),x=t*w,e=Math.abs(t-.5)*2,y=h*(.02+r()*(.1+.24*e*e)),s=5+r()*9;c.beginPath();c.arc(x,y,s,0,TAU);fl(c,r()<.62?a:b);if(r()<.3){c.beginPath();c.arc(x,y,s,Math.PI*.1,Math.PI*.8);sk(c,.8)}}
 for(let i=0;i<34;i++){c.beginPath();c.ellipse(r()*w,h*(.25+r()*.75),2.6,1.5,r()*3,0,TAU);fl(c,a)}}
/* Träger der Kaiserlichen Marine von der Seite: langes Flugdeck, Insel mit schrägem Schornstein; y = Wasserlinie, k = Länge */
function traegerSil(c,w,h,y,k,hell){const L=w*.44*k,x=w*.5,s=Math.min(h*.1,w*.088)*k,Y=h*y,ln=hell?PAPER:INK;pl(c,[x-L,Y-s*.75,x+L*1.02,Y-s*.85,x+L*.9,Y+s*.2,x-L*.88,Y+s*.2],1);fl(c,hell?'#161b26':'#4c5d70');sk(c,2,ln);pl(c,[x-L*1.04,Y-s*.95,x+L*1.06,Y-s*.95,x+L*1.06,Y-s*.72,x-L*1.04,Y-s*.72],1);fl(c,hell?'#2c3b50':'#c9b38a');sk(c,1.6,ln);
 pl(c,[x+L*.1,Y-s*.95,x+L*.1,Y-s*1.9,x+L*.17,Y-s*1.9,x+L*.17,Y-s*2.5,x+L*.23,Y-s*2.5,x+L*.23,Y-s*1.8,x+L*.36,Y-s*1.5,x+L*.36,Y-s*.95],1);fl(c,hell?'#161b26':'#2c3b50');sk(c,1.6,ln);pl(c,[x-L*.02,Y-s*.95,x-L*.09,Y-s*2,x-L*.01,Y-s*2.05,x+L*.08,Y-s*.95],1);fl(c,INK);sk(c,1.2,ln);pl(c,[x+L*.2,Y-s*2.5,x+L*.2,Y-s*3.4],0);sk(c,1.6,ln)}
const BG={
 schwarz(c,w,h){c.fillStyle=INK;c.fillRect(0,0,w,h)},
 weiss(c,w,h){c.fillStyle=PAPER;c.fillRect(0,0,w,h)},
 himmel(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h,.42,.04);for(let i=0;i<3;i++)cloud(c,r()*w,h*(.45+r()*.4),30+r()*40,r)},
 dämmerung(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.62,.7,.15);sea(c,w,h,h*.62,r,0);c.beginPath();c.rect(0,h*.62,w,h*.38);ft(c,.25)},
 abend(c,w,h,r){const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#3f100c');q.addColorStop(.45,AKA);q.addColorStop(.7,'#c4503a');q.addColorStop(1,'#d9805c');c.fillStyle=q;c.fillRect(0,0,w,h);
  c.beginPath();c.arc(w*.62,h*.7,Math.min(w,h)*.16,0,TAU);fl(c,'#ecc49c');for(let i=0;i<5;i++){const y=h*(.2+r()*.42),x=r()*w;c.beginPath();c.ellipse(x,y,60+r()*90,3+r()*5,0,0,TAU);fl(c,AKA2)}},
 nacht(c,w,h,r){c.fillStyle=INK;c.fillRect(0,0,w,h);for(let i=0;i<w*h/900;i++){c.beginPath();c.arc(r()*w,r()*h*.7,r()*1.1+.2,0,TAU);fl(c,PAPER)}c.beginPath();c.arc(w*.78,h*.18,14,0,TAU);fl(c,PAPER)},
 meer(c,w,h,r,o={}){if(o.nacht)BG.nacht(c,w,h*.42,r);else BG.himmel(c,w,h*.42,r);sea(c,w,h,h*.42,r,o.nacht?1:0)},
 torpedo(c,w,h,r){BG.nacht(c,w,h*.36,r);sea(c,w,h,h*.36,r,1);pl(c,[w*.5,h*.34,w*1.02,h*.3,w*1.02,h*.42,w*.58,h*.42],1);fl(c,INK);sk(c,2,PAPER); // Torpedospur in der Nacht auf den Transporter zu
  for(let i=0;i<46;i++){const t=i/45,x=w*(.02+t*.6)+(r()-.5)*6,y=h*(1.02-t*.6)+(r()-.5)*4;c.beginPath();c.arc(x,y,.8+(1-t)*3.2*r(),0,TAU);fl(c,PAPER)}},
 wall(c,w,h,r){BG.flugfeld(c,w,h,r);for(let i=0;i<12;i++){const t=i/11,x=w*.62+Math.sin(t*4)*w*.04,y=h*(.62-t*.6),s=w*(.05+t*.1);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,PAPER);ft(c,.6-t*.35);c.beginPath();c.arc(x,y,s,Math.PI*.8,Math.PI*1.9);sk(c,1.2)} // Splitterschutzwall, dahinter Rauch
  pl(c,[0,h*.8,w*.14,h*.64,w*.68,h*.6,w*.84,h*.72,w,h*.76,w,h,0,h],1);fl(c,PAPER);ft(c,.5);sk(c,2);for(let i=0;i<9;i++){pl(c,[w*(.16+i*.06),h*.63,w*(.12+i*.07),h*.9],0);sk(c,.8)}},
 rabaul(c,w,h,r,o={}){c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(o.nacht)BG.nacht(c,w,h*.6,r);else gt(c,w,h*.6,.55,.08); // [rabaul nacht]: Sternenhimmel über dem Vulkan
for(let i=0;i<9;i++){c.beginPath();c.arc(w*.74+i*7+r()*14,h*.26-i*h*.04,18+i*6,0,TAU);ft(c,.25+r()*.15)}
  pl(c,[w*.48,h*.6,w*.68,h*.3,w*.8,h*.28,w*1.02,h*.6],1);fl(c,PAPER);ft(c,.55);c.stroke&&sk(c,2);sea(c,w,h,h*.6,r,o.nacht?1:0);palm(c,w*.12,h*1.02,h*.62,r);palm(c,w*.26,h*1.05,h*.5,r);zeroSil(c,w*.55,h*.7,14,-1)},
 flugfeld(c,w,h,r,o={}){c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(o.nacht)BG.nacht(c,w,h*.55,r);else gt(c,w,h*.55,.45,.06);c.beginPath();c.rect(0,h*.55,w,h*.45);ft(c,.18);pl(c,[0,h*.55,w,h*.55],0);sk(c,2);for(let i=0;i<6;i++){pl(c,[w*.5,h*.55,w*(-.6+i*.44),h],0);sk(c,.8)}
  zeroSil(c,w*.3,h*.68,w*.13);zeroSil(c,w*.72,h*.64,w*.08);palm(c,w*.92,h*.92,h*.6,r);palm(c,w*.06,h*.8,h*.45,r)},
 dschungel(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h,.15,.5);for(let i=0;i<5;i++){const x=r()*w;br(c,[x,h,x+(r()-.5)*20,0],10+r()*10,6,INK,0)}
  for(let i=0;i<46;i++){const x=r()*w,y=r()*h,s=18+r()*30;c.beginPath();c.ellipse(x,y,s,s*.45,r()*3,0,TAU);fl(c,INK);br(c,[x-s*.8,y,x+s*.8,y-s*.1],2,.5,'#8a8478')}c.beginPath();c.rect(0,h*.45,w,h*.12);fl(c,'rgba(235,229,214,.55)')},
 strand(c,w,h,r){BG.nacht(c,w,h*.55,r);sea(c,w,h,h*.55,r,1);for(let i=0;i<12;i++){pl(c,[w*.78-i*2-r()*14,h*.58+i*h*.03,w*.78+i*2+r()*14,h*.58+i*h*.03],0);sk(c,2,PAPER)}palm(c,w*.15,h*1.02,h*.8,r)},
 sumida(c,w,h,r){BG.abend(c,w,h,r);c.beginPath();c.rect(0,h*.68,w,h*.32);fl(c,AKA2);for(let y=h*.7;y<h;y+=5){pl(c,[r()*w*.3,y,w*.4+r()*w*.6,y],0);sk(c,1,INK)}
  crv(c,[0,h*.58,w*.25,h*.48,w*.5,h*.45,w*.75,h*.48,w,h*.58],0);sk(c,4);for(let i=0;i<14;i++){const x=i*w/13;pl(c,[x,h*.58-Math.sin(i/13*Math.PI)*h*.12,x,h*.66],0);sk(c,1.5)}pl(c,[0,h*.66,w,h*.66],0);sk(c,4);
  for(let i=0;i<5;i++){const x=w*.08+i*w*.08;pl(c,[x,h*.1,x+14,h*.1,x+14+(r()-.5)*6,h*.62,x+(r()-.5)*6,h*.62],1);fl(c,AKA);sk(c,1.2);pl(c,[x+5,h*.12,x+6,h*.6],0);sk(c,.6,AKA2)}pl(c,[w*.05,h*.1,w*.5,h*.1],0);sk(c,3)},
 baracke(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);c.beginPath();c.rect(0,0,w,h);ft(c,.55);for(let x=r()*30;x<w;x+=26+r()*10){pl(c,[x,0,x,h],0);sk(c,1.2)}
  const lx=w*.6;pl(c,[lx,0,lx,h*.15],0);sk(c,1.5);c.beginPath();c.moveTo(lx-14,h*.17);c.lineTo(lx+14,h*.17);c.lineTo(lx+w*.4,h);c.lineTo(lx-w*.4,h);c.closePath();fl(c,'rgba(235,229,214,.55)');c.beginPath();c.arc(lx,h*.17,7,0,TAU);fl(c,PAPER);sk(c,1.5)},
 büro(c,w,h,r){BG.baracke(c,w,h,r);pl(c,[w*.08,h*.12,w*.46,h*.12,w*.46,h*.5,w*.08,h*.5],1);fl(c,PAPER);sk(c,2);crv(c,[w*.12,h*.3,w*.2,h*.22,w*.3,h*.28,w*.34,h*.4,w*.24,h*.44,w*.15,h*.4],1);ft(c,.35);sk(c,1);for(let i=0;i<4;i++){c.beginPath();c.arc(w*(.14+r()*.28),h*(.16+r()*.3),2.5,0,TAU);fl(c,AKA)}},
 reiher(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h,.3,.05); // Seitenleitwerk der Zero mit dem weißen Reiher der Gruppe
  pl(c,[-w*.05,h,w*.18,h*.16,w*.36,h*.04,w*.62,h*.06,w*.8,h*.3,w*.88,h,],1);fl(c,'#2a2a24');ft(c,.25);sk(c,3);pl(c,[w*.66,h*.08,w*.72,h],0);sk(c,2);
  for(let i=0;i<16;i++){c.beginPath();c.arc(w*.06+i*w*.05,h*.93,1.4,0,TAU);fl(c,'#9a968a');c.beginPath();c.arc(w*.64,h*.15+i*h*.05,1.2,0,TAU);fl(c,'#9a968a')}
  c.save();c.translate(w*.38,h*.5);const k=Math.min(w,h)/260;c.scale(k,k);MU=k;
  crv(c,[-10,0,10,-8,34,-6,40,4,20,12,-6,10],1);fl(c,PAPER); // Körper
  crv(c,[-4,-4,-30,-60,-70,-90,-100,-96,-60,-70,-40,-40,-20,-10],1);fl(c,PAPER); // Flügel oben
  crv(c,[8,-6,30,-50,64,-82,96,-84,60,-50,40,-20,24,-6],1);fl(c,PAPER);
  br(c,[30,-4,48,-16,46,-34,56,-44,72,-42],7,3,PAPER,0);pl(c,[70,-46,100,-40,70,-39],1);fl(c,PAPER); // Hals und Schnabel
  br(c,[-6,8,-40,26,-74,40],3,1.5,PAPER,0);br(c,[-2,10,-36,30,-70,46],3,1.5,PAPER,0); // Beine
  for(const[a2,b2,c2,d2]of[[-62,-78,-30,-40],[-82,-90,-50,-56],[50,-68,24,-30],[78,-80,44,-46]]){pl(c,[a2,b2,c2,d2],0);sk(c,1,'#8a867c')}
  c.restore();MU=1;c.font='800 28px system-ui,sans-serif';c.fillStyle=PAPER;c.textAlign='center';c.fillText('S-102',w*.42,h*.86)},
 brief(c,w,h,r,o){c.fillStyle=INK;c.fillRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.rotate(-.025);pl(c,[-w*.44,-h*.44,w*.44,-h*.44,w*.44,h*.44,-w*.44,h*.44],1);fl(c,'#d8ceb6');for(let i=1;i<12;i++){pl(c,[-w*.4,-h*.44+i*h*.074,w*.4,-h*.44+i*h*.074],0);sk(c,.6,'#a89c84')}
  if(o.col){const q=c.createLinearGradient(0,-h*.42,0,-h*.2);q.addColorStop(0,o.col);q.addColorStop(1,'#d8a878');c.globalAlpha=.85;crv(c,[w*.12,-h*.42,w*.4,-h*.41,w*.4,-h*.2,w*.26,-h*.22,w*.12,-h*.2],1);c.fillStyle=q;c.fill();c.globalAlpha=1}c.restore()},
 floss(c,w,h,r){BG.nacht(c,w,h*.4,r);sea(c,w,h,h*.4,r,1);pl(c,[w*.62,h*.4,w*.7,h*.2,w*.78,h*.23,w*.84,h*.4],1);fl(c,INK);sk(c,2,PAPER);for(let i=0;i<8;i++){c.beginPath();c.arc(w*(.76+i*.025),h*(.2-i*.02),w*(.012+i*.006),0,TAU);fl(c,'#4a4a4e')} // Heck ragt aus dem Wasser
  c.beginPath();c.ellipse(w*.72,h*.415,w*.17,h*.012,0,0,TAU);fl(c,AKA);pl(c,[w*.12,h*.72,w*.6,h*.66,w*.66,h*.74,w*.17,h*.82],1);fl(c,'#76685a');sk(c,2,PAPER);for(let i=1;i<6;i++){pl(c,[w*(.12+i*.08),h*(.72-i*.01),w*(.17+i*.08),h*(.82-i*.013)],0);sk(c,1)}
  for(let i=0;i<9;i++){const x=w*(.1+i*.068),y=h*(.72+(i%2)*.09-i*.004),s=w*.021;c.beginPath();c.ellipse(x,y+s*1.9,s*1.8,s*1.3,0,Math.PI,TAU);fl(c,INK);sk(c,1.3,PAPER);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,INK);sk(c,1.3,PAPER)}},
 flugheim(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.56,.4,.04);pl(c,[w*.02,h*.52,w*.3,h*.27,w*.35,h*.24,w*.44,h*.24,w*.49,h*.27,w*.8,h*.52],1);fl(c,PAPER);ft(c,.42);sk(c,1.8);pl(c,[w*.21,h*.35,w*.3,h*.27,w*.35,h*.24,w*.44,h*.24,w*.49,h*.27,w*.59,h*.35,w*.53,h*.335,w*.49,h*.375,w*.44,h*.33,w*.39,h*.385,w*.34,h*.33,w*.28,h*.37],1);fl(c,PAPER);sk(c,1.2); // Fuji
  for(let i=0;i<26;i++){const x=i/25*w,s=h*(.05+r()*.05);c.beginPath();c.ellipse(x,h*.53-s*.4,w*.035,s,0,0,TAU);fl(c,INK)}c.beginPath();c.rect(0,h*.54,w,h*.46);fl(c,PAPER);ft(c,.16);pl(c,[0,h*.54,w,h*.54],0);sk(c,2);for(let i=0;i<5;i++){pl(c,[w*.5,h*.54,w*(-.5+i*.5),h],0);sk(c,.8)}
  pl(c,[w*.7,h*.56,w*.7,h*.47,w*.78,h*.42,w*.98,h*.42,w*1.02,h*.47,w*1.02,h*.56],1);fl(c,PAPER);ft(c,.5);sk(c,1.8);zeroSil(c,w*.26,h*.67,w*.12);zeroSil(c,w*.6,h*.62,w*.07)},
 yokohama(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.5,.35,.05);sea(c,w,h*.62,h*.46,r,0);for(let i=0;i<3;i++){const x=w*(.4+i*.1),k=h*(.2+r()*.06);pl(c,[x,h*.47,x,k,x+w*.09,k-h*.02],0);sk(c,2);pl(c,[x+w*.08,k-h*.02,x+w*.08,h*.36],0);sk(c,.9)} // Hafenkräne am Ende der Gasse
  for(const s of[0,1]){const X=v=>s?w-v:v;for(let i=0;i<3;i++){const a=w*(.36-i*.02)-i*w*.02,x0=X(w*(.36-i*.15)),x1=X(w*(.36-(i+1)*.15)),y0=h*(.34-i*.09),y1=h*(.34-(i+1)*.09),b0=h*(.62+i*.13),b1=h*(.62+(i+1)*.13);pl(c,[x0,y0,x1,y1,x1,b1,x0,b0],1);fl(c,PAPER);ft(c,s?.62:.34);sk(c,1.8);pl(c,[X(w*(.38-i*.15)),y0,x1,y1-h*.05,x1,y1+h*.02,X(w*(.38-i*.15)),y0+h*.03],1);fl(c,'#2c3b50');sk(c,1.4);const m=(x0+x1)/2;pl(c,[m-w*.03,(y0+y1)/2+h*.1,m+w*.03,(y0+y1)/2+h*.09,m+w*.03,(b0+b1)/2-h*.06,m-w*.03,(b0+b1)/2-h*.07],1);fl(c,PAPER);sk(c,1.2);pl(c,[m,(y0+y1)/2+h*.095,m,(b0+b1)/2-h*.065],0);sk(c,.9)}}
  for(let i=0;i<5;i++){pl(c,[w*(.36-i*.1),h*(.64+i*.09),w*(.64+i*.1),h*(.64+i*.09)],0);sk(c,.7)}},
 färberei(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.6,.3,.04);for(let i=0;i<4;i++){const x=w*(-.04+i*.27),y=h*(.4+(i%2)*.05);c.beginPath();c.rect(x,y,w*.25,h*.3);fl(c,PAPER);ft(c,.4+(i%2)*.15);sk(c,1.6);pl(c,[x-w*.02,y,x+w*.05,y-h*.09,x+w*.2,y-h*.09,x+w*.27,y],1);fl(c,'#2c3b50');sk(c,1.6)}
  c.beginPath();c.rect(0,h*.7,w,h*.3);fl(c,'#4c5d70');for(let y=h*.72;y<h;y+=6){pl(c,[r()*w*.4,y,w*.4+r()*w*.6,y],0);sk(c,.9,'#a3a89c')}pl(c,[0,h*.7,w,h*.7],0);sk(c,3);
  for(const x of[.08,.94]){pl(c,[w*x,h*.12,w*x,h*.74],0);sk(c,5)}pl(c,[w*.04,h*.16,w*.98,h*.14],0);sk(c,3.5);for(let i=0;i<3;i++){const x=w*(.17+i*.12),q=(r()-.5)*w*.03;crv(c,[x,h*.155,x+w*.085,h*.155,x+w*.085+q,h*.45,x+w*.09+q*.3,h*.72,x+q*.3,h*.73,x+q,h*.45],1);fl(c,AKA);sk(c,1.6);pl(c,[x+w*.03,h*.17,x+w*.03+q,h*.45,x+w*.03+q*.3,h*.7],0);sk(c,.8,AKA2)
   c.beginPath();c.rect(x,h*.76,w*.085,h*.16);c.save();c.globalAlpha=.4;fl(c,AKA);c.restore()}},
 schule(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);c.beginPath();c.rect(0,0,w,h);ft(c,.2);for(let i=0;i<3;i++){const x=w*(.03+i*.13);c.beginPath();c.rect(x,h*.12,w*.115,h*.42);fl(c,PAPER);sk(c,2);pl(c,[x+w*.057,h*.12,x+w*.057,h*.54],0);sk(c,1.2);pl(c,[x,h*.33,x+w*.115,h*.33],0);sk(c,1.2)}
  c.beginPath();c.rect(w*.46,h*.12,w*.5,h*.36);fl(c,'#2f3f3a');sk(c,3);for(let i=0;i<4;i++){pl(c,[w*(.9-i*.05),h*.17,w*(.9-i*.05),h*(.27+r()*.14)],0);sk(c,2,PAPER)}c.beginPath();c.arc(w*.57,h*.32,h*.055,0,TAU);fl(c,AKA);pl(c,[w*.49,h*.39,w*.67,h*.39],0);sk(c,1.6,PAPER); // Abendrot in Kreide
  for(let q=0;q<2;q++)for(let i=0;i<7-q;i++){const s=w*(.036+q*.012),x=w*(.06+q*.05)+i*w*(.145+q*.02),y=h*(.7+q*.15);c.beginPath();c.ellipse(x,y+s*2.1,s*1.7,s*1.5,0,Math.PI,TAU);c.lineTo(x+s*1.7,y+s*6);c.lineTo(x-s*1.7,y+s*6);fl(c,(i+q)%2?'#4c5d70':'#c9b38a');sk(c,1.4);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,INK)}},
 kirsche(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.56,.28,.02);c.beginPath();c.rect(0,h*.55,w,h*.2);fl(c,'#76858d');for(let y=h*.57;y<h*.75;y+=5){pl(c,[r()*w*.5,y,w*.4+r()*w*.6,y],0);sk(c,.8,'#efe3c4')}for(let i=0;i<16;i++){const x=i*w/15;c.beginPath();c.rect(x,h*(.5+r()*.03),w*.06,h*.05);ft(c,.6)}pl(c,[0,h*.55,w,h*.55],0);sk(c,1.6);
  c.beginPath();c.rect(0,h*.75,w,h*.25);fl(c,PAPER);ft(c,.3);pl(c,[0,h*.75,w,h*.75],0);sk(c,2);bluete(c,w,h,r,'#dcb9ae','#c99a92')},
 kirschnacht(c,w,h,r){BG.nacht(c,w,h,r);c.beginPath();c.rect(0,h*.56,w,h*.44);fl(c,'#2c3b50');for(let y=h*.58;y<h*.8;y+=6){const k=(y/h-.56)*w*.5;pl(c,[w*.78-k*r()-10,y,w*.78+k*r()+10,y],0);sk(c,1.6,PAPER)}for(let i=0;i<16;i++){c.beginPath();c.rect(i*w/15,h*(.51+r()*.03),w*.06,h*.06);fl(c,'#0f1219')}c.beginPath();c.rect(0,h*.8,w,h*.2);fl(c,'#161b26');bluete(c,w,h,r,'#8d8288','#6b6470')},
 amulett(c,w,h,r){c.fillStyle='#2c3b50';c.fillRect(0,0,w,h);c.save();c.translate(w*.52,h*.56);const k=Math.min(w*.9,h)/300;c.scale(k,k);MU=k; // zwei Hände, darin der Beutel mit dem roten Faden
  for(const s of[-1,1]){crv(c,[s*230,190,s*215,30,s*150,0,s*104,24,s*70,70,s*14,110,s*20,190],1);fl(c,PAPER);sk(c,2.4);for(let i=3;i>=0;i--){const f=[s*(150-i*8),12+i*26,s*(92-i*6),2+i*22,s*(34-i*5),16+i*20];br(c,f,34,30,INK,0);br(c,f,29,25,PAPER,0);c.beginPath();c.arc(f[4],f[5],15/1.15,0,TAU);fl(c,INK);c.beginPath();c.arc(f[4],f[5],12.6/1.15,0,TAU);fl(c,PAPER);}c.beginPath();c.ellipse(s*166,56,42,70,0,0,TAU);fl(c,PAPER)}
  crv(c,[-42,-46,-46,20,-40,62,40,62,46,20,42,-46,20,-58,-20,-58],1);fl(c,'#c9b38a');ft(c,.1);sk(c,2.6);for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(-28+j*14+(i%2)*6,-30+i*20,2,0,TAU);fl(c,'#8a7450')}
  br(c,[-46,-40,0,-32,46,-40],9,9,AKA,0);for(const s of[-1,1]){br(c,[0,-36,s*28,-66,s*44,-44,s*8,-34],6,6,AKA,0);br(c,[0,-34,s*10,-4,s*16,34],6,3,AKA,0)}br(c,[-16,-56,-60,-120,-20,-170,10,-190],5,5,AKA,0);br(c,[16,-56,70,-110,40,-170,14,-190],5,5,AKA,0);c.restore();MU=1},
 /* Mission 11 */
 bahnhof(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.4,.35,.05);pl(c,[0,0,w,0,w,h*.1,w*.5,h*.17,0,h*.1],1);fl(c,'#2c3b50');sk(c,2);for(let i=0;i<4;i++){const x=w*(.1+i*.27);pl(c,[x,h*.12,x,h*.6],0);sk(c,4)} // Bahnsteig: Wagen, Dampf, Kinder mit wattierten Hauben
  pl(c,[-2,h*.24,w+2,h*.2,w+2,h*.62,-2,h*.66],1);fl(c,'#76685a');sk(c,2.4);pl(c,[-2,h*.2,w+2,h*.16,w+2,h*.2,-2,h*.24],1);fl(c,INK);for(let i=0;i<7;i++){const x=w*(.02+i*.145),y=h*(.315-i*.0055);c.beginPath();c.rect(x,y,w*.105,h*.13);fl(c,'#e2d3ad');sk(c,1.8);pl(c,[x,y+h*.06,x+w*.105,y+h*.06],0);sk(c,1.2);if(i%3!==1)for(const q of[.3,.68]){const X=x+w*.105*q,Y=y+h*.1,s=w*.017;haube(c,X,Y,s,(i+(q>.5))%3)}}
  if(1){const x=w*.3,y=h*.36;pl(c,[x,y,x+w*.05,y+h*.02,x+w*.1,y-h*.005,x+w*.1,y+h*.035,x+w*.05,y+h*.055,x,y+h*.035],1);fl(c,AKA)}
  c.beginPath();c.rect(0,h*.64,w,h*.36);fl(c,'#c9b38a');ft(c,.16);pl(c,[0,h*.64,w,h*.64],0);sk(c,2.4);for(let i=0;i<9;i++){const a=r()*w*.5,y=h*(.52+r()*.16),q=w*(.05+r()*.07);c.beginPath();c.ellipse(a,y,q*1.5,q*.6,0,0,TAU);fl(c,'rgba(239,227,196,.62)')}
  for(let j=0;j<2;j++)for(let i=0;i<7-j;i++)kindH(c,w*(.08+j*.06+i*(.14+j*.015)),h*(.72+j*.13),w*(.03+j*.008),(i+j)%3)},
 kinderzug(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.5,.3,.02);pl(c,[0,h*.5,w*.14,h*.42,w*.3,h*.47,w*.52,h*.36,w*.74,h*.45,w*.88,h*.39,w,h*.44,w,h*.56,0,h*.56],1);fl(c,'#76858d');sk(c,1.6);c.beginPath();c.rect(0,h*.55,w,h*.45);fl(c,'#c9b38a'); // Zug von der Seite, Hügel, Schnee in den Furchen
  for(let i=0;i<13;i++){pl(c,[w*(.5+(i-6)*.05),h*.66,w*(.5+(i-6)*.24),h],0);sk(c,i%2?2.4:1,i%2?PAPER:'#76685a')}const y=h*.6,n=5,b=w*.155,k=b*.3;for(let i=0;i<22;i++){const t=i/21,s=w*(.018+t*.06);c.beginPath();c.arc(w*.86-t*w*.8,y-k*1.7-t*h*.17+Math.sin(t*9)*6,s,0,TAU);fl(c,i%2?'#a3a89c':'#dfe0d8')}
  c.beginPath();c.rect(0,y+k*.55,w,h*.03);fl(c,'#4c5d70');for(let i=0;i<n;i++){const x=w*.63-i*(b*1.04)-b*.1;c.beginPath();c.rect(x,y-k*.62,b,k*1.05);fl(c,'#76685a');sk(c,1.6);c.beginPath();c.rect(x-1,y-k*.86,b+2,k*.26);fl(c,INK);for(let q=0;q<6;q++){c.beginPath();c.rect(x+b*(.06+q*.155),y-k*.44,b*.1,k*.36);fl(c,PAPER);sk(c,.8)}for(const q of[.16,.84]){c.beginPath();c.arc(x+b*q,y+k*.52,k*.16,0,TAU);fl(c,INK)}}
  const X=w*.63+b*.96;c.beginPath();c.rect(X,y-k*.4,b*.36,k*.8);fl(c,INK);c.beginPath();c.rect(X+b*.4,y-k*.95,b*.24,k*1.35);fl(c,INK);c.beginPath();c.rect(X+b*.6,y-k*.62,b*.62,k*.85);fl(c,INK);c.beginPath();c.rect(X+b*1.06,y-k*1.15,b*.09,k*.6);fl(c,INK);for(let i=0;i<4;i++){c.beginPath();c.arc(X+b*(.56+i*.18),y+k*.42,k*.27,0,TAU);fl(c,INK);sk(c,1.2,'#76858d')}
  const tx=w*.63-b*.6,ty=y-k*.28;pl(c,[tx,ty,tx-b*.2,ty-k*.18,tx-b*.42,ty+k*.06,tx-b*.42,ty+k*.3,tx-b*.2,ty+k*.08,tx,ty+k*.22],1);fl(c,AKA);zeroSil(c,w*.3,h*.17,w*.075,-1);zeroSil(c,w*.13,h*.23,w*.05,-1)},
 graben(c,w,h,r){c.fillStyle='#76858d';c.fillRect(0,0,w,h);gt(c,w,h*.5,.6,.15);pl(c,[w*.3,h*.3,w*1.02,h*.2,w*1.02,h*.55,w*.3,h*.5],1);fl(c,INK);for(let i=0;i<5;i++){c.beginPath();c.rect(w*(.38+i*.13),h*(.31-i*.018),w*.08,h*.07);fl(c,'#4c5d70')}for(let i=0;i<26;i++){const t=r(),s=w*(.05+t*.12);c.beginPath();c.arc(w*(.3-t*.24+r()*.16),h*(.46-t*.42),s,0,TAU);fl(c,i%3?'#dfe0d8':PAPER);c.beginPath();c.arc(w*(.3-t*.24),h*(.46-t*.42),s,Math.PI*.9,Math.PI*1.6);sk(c,1)} // stehende Lok im eigenen Dampf, davor der Graben
  pl(c,[0,h*.56,w,h*.5,w,h*.64,0,h*.7],1);fl(c,'#c9b38a');sk(c,2);pl(c,[0,h*.7,w,h*.64,w,h,0,h],1);fl(c,'#2c3b50');for(let i=0;i<60;i++){const x=r()*w,y=h*(.66+r()*.05);pl(c,[x,y,x+(r()-.5)*8,y-9-r()*9],0);sk(c,1.2)}
  for(let j=0;j<2;j++)for(let i=0;i<7;i++)haube(c,w*(.08+i*.143+j*.05),h*(.77+j*.12-i*.006),w*(.036+j*.008),(i+j)%3,1)},
 theater(c,w,h,r){c.fillStyle='#2c3b50';c.fillRect(0,0,w,h);for(let j=0;j<3;j++){const y=h*(.2+j*.12);c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(w*.5,y+h*.07,w,y);c.lineTo(w,y+h*.045);c.quadraticCurveTo(w*.5,y+h*.115,0,y+h*.045);c.closePath();fl(c,'#4c5d70');sk(c,1.6);for(let i=1;i<16;i++){const t=i/16;c.beginPath();c.arc(w*t,y+h*(.022+.14*t*(1-t)),w*.006,0,TAU);fl(c,'#c9b38a')}} // leerer Zuschauerraum mit Rängen, darin die Papierkugel
  for(const s of[0,1]){pl(c,s?[w,0,w*.78,0,w*.86,h*.2,w*.9,h*.6,w,h*.66]:[0,0,w*.22,0,w*.14,h*.2,w*.1,h*.6,0,h*.66],1);fl(c,AKA2);for(let i=1;i<4;i++){const x=s?w*(1-i*.05):w*i*.05;pl(c,[x,0,x+(s?1:-1)*w*.02,h*.55],0);sk(c,1.6)}}
  c.beginPath();c.rect(0,h*.76,w,h*.24);fl(c,'#76685a');for(let i=0;i<9;i++){pl(c,[w*.5+(i-4)*w*.1,h*.76,w*.5+(i-4)*w*.3,h],0);sk(c,1)}const X=w*.5,R2=Math.min(w*.36,h*.36),Y=h*.8-R2*.82;c.beginPath();c.ellipse(X,h*.81,R2*.95,R2*.13,0,0,TAU);fl(c,'#1f2533');c.beginPath();c.arc(X,Y,R2,0,TAU);const q=c.createRadialGradient(X-R2*.35,Y-R2*.4,R2*.1,X,Y,R2*1.05);q.addColorStop(0,'#f3e9cf');q.addColorStop(.6,'#dcc99d');q.addColorStop(1,'#96835e');fl(c,q);sk(c,2.6);
  for(let i=-3;i<4;i++){c.beginPath();c.ellipse(X,Y,Math.abs(i)/3.6*R2+.1,R2,0,i<0?Math.PI/2:-Math.PI/2,i<0?Math.PI*1.5:Math.PI/2);sk(c,1.1,'#76685a')}for(const f of[-.55,-.1,.38,.72]){c.beginPath();c.ellipse(X,Y+R2*f,R2*Math.sqrt(1-f*f),R2*.1*Math.sqrt(1-f*f),0,0,Math.PI);sk(c,1,'#76685a')}
  for(const[a,b]of[[-.5,-.78],[-.1,-.93],[.36,-.86]])kindS(c,X+R2*a,Y+R2*b,w*.017,1);for(const[a,b]of[[-1.02,.98],[-.62,1.05],[.7,1.02],[1.05,.96],[1.24,1.06],[-1.3,1.08]])kindS(c,X+R2*a,Y+R2*b,w*.019,0)},
 haende(c,w,h,r){c.fillStyle='#c9b38a';c.fillRect(0,0,w,h);const k=Math.min(w/300,h/240);c.save();c.translate(w*.5,h*.5);c.scale(k,k);MU=k; // Papierbahnen, Pinsel, aufgerissene Finger
  for(let i=0;i<4;i++){pl(c,[-230+i*96,-150,-120+i*96,-160,-96+i*96,170,-206+i*96,180],1);fl(c,i%2?'#e2d3ad':PAPER);sk(c,1.2,'#8a7450')}for(let i=0;i<40;i++){pl(c,[-200+r()*400,-120+r()*240,-190+r()*400,-120+r()*240],0);sk(c,.35,'#a3906a')}
  c.beginPath();c.ellipse(96,-62,46,34,0,0,TAU);fl(c,'#4c5d70');sk(c,2.4);c.beginPath();c.ellipse(96,-66,36,24,0,0,TAU);fl(c,'#e8e4d2');
  const hand=(s,x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,1);br(c,[-10,130,-6,80,0,44],62,48,'#4c5d70',0);br(c,[-4,70,0,30],46,46,INK,0);br(c,[-4,70,0,30],42,42,PAPER,0);for(let i=0;i<4;i++){const f=[-18+i*12,24,-22+i*14,-8-(i%3)*3,-20+i*13,-34-(i===1||i===2?8:0)];br(c,f,15.5,11.5,INK,0);br(c,f,12.6,8.8,PAPER,0);for(const q of[0,1]){pl(c,[f[2]-3,f[3]+q*11-2,f[2]+3,f[3]+q*11+1],0);sk(c,1.7,AKA)}}const d=[20,40,40,22,44,2];br(c,d,16,12,INK,0);br(c,d,13,9.4,PAPER,0);pl(c,[36,22,42,16],0);sk(c,1.8,AKA);c.restore()};
  hand(1,-62,24,.16);hand(-1,52,40,-.3);br(c,[14,-8,46,-46,72,-84],6,5,'#76685a',0);br(c,[14,-8,-4,12],16,8,'#3a3228',0);c.restore();MU=1},
 ballone(c,w,h,r){BG.nacht(c,w,h,r);sea(c,w,h,h*.8,r,1);for(let i=0;i<9;i++){const y=h*(.12+r()*.6),x=r()*w*.6;pl(c,[x,y,x+w*(.2+r()*.25),y-h*.012],0);sk(c,1,'#76858d')}for(const[x,y,s]of[[.3,.3,.12],[.66,.2,.07],[.8,.42,.05],[.52,.52,.038],[.15,.58,.03],[.9,.16,.03],[.42,.13,.03]]){const X=w*x,Y=h*y,R2=w*s; // Papierballons im Höhenwind über dem Meer
   for(let i=-3;i<4;i++){pl(c,[X+i/3*R2*.86,Y+R2*.5,X+R2*.12,Y+R2*2.3],0);sk(c,Math.max(.5,R2*.02),'#a3a89c')}c.beginPath();c.arc(X,Y,R2,0,TAU);const q=c.createRadialGradient(X-R2*.4,Y-R2*.4,R2*.1,X,Y,R2);q.addColorStop(0,'#efe3c4');q.addColorStop(1,'#8f8a7c');fl(c,q);sk(c,1.6);for(let i=-1;i<2;i++){c.beginPath();c.ellipse(X,Y,Math.abs(i)*R2*.5+.1,R2,0,0,TAU);sk(c,.8,'#76685a')}c.beginPath();c.ellipse(X+R2*.12,Y+R2*2.36,R2*.2,R2*.1,0,0,TAU);fl(c,INK);pl(c,[X+R2*.12,Y+R2*2.4,X+R2*.12,Y+R2*2.7],0);sk(c,R2*.09)}},
 pflaume(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.55,.3,.05);for(let i=0;i<7;i++){const x=w*(-.04+i*.155),y=h*(.46+(i%2)*.03);c.beginPath();c.rect(x,y,w*.14,h*.18);fl(c,i%2?'#a3a89c':'#c9b38a');sk(c,1.4);pl(c,[x-w*.015,y,x+w*.04,y-h*.06,x+w*.11,y-h*.06,x+w*.155,y],1);fl(c,'#4c5d70');sk(c,1.4)}c.beginPath();c.rect(0,h*.63,w,h*.37);fl(c,'#76858d');for(let y=h*.66;y<h;y+=7){pl(c,[r()*w*.6,y,w*.3+r()*w*.7,y],0);sk(c,1,PAPER)}pl(c,[0,h*.63,w,h*.63],0);sk(c,2.4); // Kanal in Fukagawa, kahler Pflaumenast mit Knospen
  const A=(x,y,a,l,t)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;br(c,[x,y,(x+X)/2+Math.sin(a)*l*.08,(y+Y)/2,X,Y],t,t*.7,INK,0);if(l<h*.05){c.beginPath();c.arc(X,Y,Math.max(2,h*.0085),0,TAU);fl(c,AKA);return}A(X,Y,a-.35-r()*.25,l*.72,t*.68);A(X,Y,a+.3+r()*.3,l*.66,t*.6)};A(w*1.02,h*.4,Math.PI*1.05,h*.24,h*.034)},
 kalender(c,w,h,r){BG.baracke(c,w,h,r);const k=Math.min(w/360,h/360);c.save();c.translate(w*.5,h*.5);c.scale(k,k);c.rotate(-.025);c.fillStyle='rgba(15,18,25,.4)';c.fillRect(-124,-134,262,288);c.fillStyle='#efe3c4';c.fillRect(-132,-144,264,288);c.strokeStyle=INK;c.lineWidth=2.4;c.strokeRect(-132,-144,264,288);c.fillStyle=INK;c.fillRect(-132,-144,264,14); // März 1945: der Erste ist ein Donnerstag
  c.textAlign='center';c.font='700 34px Georgia,serif';c.fillText('三月',0,-88);c.font='600 13px Georgia,serif';c.fillText('昭和二十年',0,-66);'日月火水木金土'.split('').forEach((s,i)=>{c.fillStyle=i?INK:AKA;c.font='600 14px Georgia,serif';c.fillText(s,-105+i*35,-40)});c.font='600 19px Georgia,serif';for(let d=1;d<32;d++){const i=d+3,x=-105+i%7*35,y=-12+(i/7|0)*33;c.fillStyle=i%7?INK:AKA;c.fillText(d,x,y);if(d===10){c.beginPath();c.ellipse(x,y-6,17,14.5,-.2,.3,TAU+.55);c.strokeStyle=AKA;c.lineWidth=4;c.stroke()}}c.restore()},
 brandnacht(c,w,h,r){const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1a1f2c');q.addColorStop(.45,'#4a2620');q.addColorStop(.74,'#b0503c');q.addColorStop(.8,'#d9a05c');c.fillStyle=q;c.fillRect(0,0,w,h); // die Stadt am Horizont, vom Flugplatz aus
  for(let i=0;i<16;i++){const x=w*(.1+r()*.85),y=h*(.12+r()*.42),s=w*(.08+r()*.13);crv(c,[x-s,y+s*.2,x-s*.5,y-s*.35,x+s*.2,y-s*.45,x+s,y-s*.05,x+s*.5,y+s*.35,x-s*.4,y+s*.4],1);fl(c,i%3?'#2a1f22':'#5a2c25')}
  const a=[0,h*.79];for(let i=0;i<=30;i++){const x=w*i/30;a.push(x,h*(.79-(i%5===2?.035:r()*.018)),x+w/40,h*(.79-r()*.012))}a.push(w,h,0,h);pl(c,a,1);fl(c,INK);for(let i=0;i<22;i++){const x=w*r(),l=h*(.02+r()*.05);br(c,[x,h*.79,x+l*.25,h*.79-l*.6,x+l*.8,h*.79-l],l*.4,1,i%2?'#d9a05c':AKA2)}
  for(let i=0;i<30;i++){c.beginPath();c.arc(w*r(),h*r()*.75,.8+r()*1.3,0,TAU);fl(c,'#d9a05c')}},
 lkw(c,w,h,r){c.fillStyle='#a3a89c';c.fillRect(0,0,w,h);gt(c,w,h*.6,.45,.05);c.beginPath();c.rect(0,h*.7,w,h*.3);fl(c,'#76858d');for(let i=0;i<9;i++){pl(c,[w*(.3+i*.05),h*.7,w*(-.5+i*.25),h],0);sk(c,1)}for(let i=0;i<14;i++){const x=w*r(),l=h*(.05+r()*.14);pl(c,[x,h*.7,x+l*.06,h*.7-l],0);sk(c,2)} // offener Löschwagen auf der Landstraße
  const k=Math.min(w/420,h/300);c.save();c.translate(w*.5,h*.8);c.scale(k,k);MU=k;pl(c,[-150,-20,-150,-62,44,-62,44,-20],1);fl(c,'#8a3a2c');sk(c,2.4);for(let i=0;i<4;i++){pl(c,[-150,-52+i*9,44,-52+i*9],0);sk(c,.8)}pl(c,[44,-20,44,-104,96,-104,110,-64,154,-58,158,-20],1);fl(c,'#7a3428');sk(c,2.4);pl(c,[56,-94,90,-94,100,-66,56,-66],1);fl(c,'#c9b38a');sk(c,1.8);
  for(const y of[-72,-80]){pl(c,[-162,y,40,y],0);sk(c,3,'#e2d3ad')}for(let i=0;i<12;i++){pl(c,[-156+i*17,-72,-156+i*17,-80],0);sk(c,1.6,'#e2d3ad')}for(const x of[-104,-10,120]){c.beginPath();c.arc(x,-14,23,0,TAU);fl(c,INK);c.beginPath();c.arc(x,-14,10,0,TAU);fl(c,'#76685a')}
  for(const[x,f]of[[-120,0],[-88,0],[-46,1],[-14,1]]){crv(c,[x-15,-62,-0+x-12,-92,x,-98,x+12,-92,x+15,-62],1);fl(c,f?'#76685a':'#2c3b50');sk(c,1.6);c.beginPath();c.arc(x,-108,9,0,TAU);fl(c,f?INK:'#4c5d70');sk(c,1.4);if(!f){pl(c,[x-13,-109,x+13,-109],0);sk(c,3)}}c.restore();MU=1},
 asche(c,w,h,r){c.fillStyle='#c9c1ad';c.fillRect(0,0,w,h);gt(c,w,h*.55,.42,.06);c.beginPath();c.arc(w*.7,h*.22,Math.min(w,h)*.07,0,TAU);fl(c,'#b87a5c'); // verbrannte Stadt: bleiche Sonne, Schornsteine, Tresore, Pfosten
  for(let j=0;j<3;j++){const y=h*(.5+j*.12),f=['#a3a89c','#76858d','#4c5d70'][j],a=[0,y];for(let i=0;i<=24;i++)a.push(w*i/24,y-h*(.004+r()*.022*(j+1)));a.push(w,h,0,h);pl(c,a,1);fl(c,f);for(let i=0;i<9;i++){const x=w*r(),l=h*(.03+r()*.09)*(j+1)*.7;br(c,[x,y+h*.02,x+l*.05,y-l*.5,x+l*(r()-.5)*.35,y-l],3+j*2,1.5+j,j?INK:'#4c5d70',0)}}
  for(const[x,y,s]of[[.2,.5,.13],[.86,.6,.2]]){const X=w*x,Y=h*y,S2=h*s;pl(c,[X-S2*.12,Y,X-S2*.09,Y-S2,X+S2*.09,Y-S2,X+S2*.12,Y],1);fl(c,'#76685a');sk(c,1.8)}c.beginPath();c.rect(w*.42,h*.62,w*.09,h*.11);fl(c,'#2c3b50');sk(c,2);
  for(let i=0;i<70;i++){const t=r(),x=w*r(),y=h*(.76+t*.24),s=3+t*11;pl(c,[x-s,y,x-s*.3,y-s*.55,x+s,y-s*.2,x+s*.6,y+s*.3],1);fl(c,i%3?'#2c2a2c':'#76685a')}for(let i=0;i<30;i++){c.beginPath();c.arc(w*r(),h*r(),.7+r()*1.2,0,TAU);fl(c,'#4a4642')}},
 ascheboden(c,w,h,r){c.fillStyle='#8f8a7c';c.fillRect(0,0,w,h);gt(c,w,h,.1,.5);for(let i=0;i<150;i++){const x=w*r(),y=h*r(),s=(6+r()*12)*(.6+y/h),a=r()*3;c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.7,s,0);c.lineTo(s*.9,s*.5);c.quadraticCurveTo(0,-s*.1,-s*.9,s*.5);c.closePath();fl(c,['#4c5d70','#5e5a55','#2c2a2c','#76685a'][i%4]);sk(c,1);c.restore()} // Ziegel, eine Teekanne, zerlaufenes Glas
  const k=Math.min(w,h)/240;c.save();c.translate(w*.56,h*.55);c.scale(k,k);MU=k;c.beginPath();c.ellipse(0,0,44,34,0,0,TAU);fl(c,INK);c.beginPath();c.ellipse(-6,-22,20,8,0,0,TAU);fl(c,'#4c4a4c');sk(c,1.4);br(c,[38,-8,62,-22,70,-34],13,7,INK,0);c.beginPath();c.arc(-2,-20,38,Math.PI*1.12,Math.PI*1.88);sk(c,4.5);c.restore();MU=1},
 kanal(c,w,h,r){c.fillStyle='#4c4a4a';c.fillRect(0,0,w,h);gt(c,w,h*.4,.1,.5);pl(c,[0,h*.34,w*.38,h*.38,0,h*1.02],1);fl(c,'#2a2a2e');sk(c,2);pl(c,[w,h*.34,w*.62,h*.38,w,h*1.02],1);fl(c,'#2a2a2e');sk(c,2);pl(c,[w*.38,h*.38,w*.62,h*.38,w,h,0,h],1);fl(c,'#1b1f28');for(let i=0;i<26;i++){const t=r(),y=h*(.4+t*.58),x=w*(.5+(r()-.5)*(.2+t*.9));pl(c,[x,y,x+w*.05*(.3+t),y],0);sk(c,1.2,'#76685a')} // Kanal, treibende Balken, leere Hauben am Ufer: keine Menschen
  for(let i=0;i<8;i++){const t=.15+r()*.8,y=h*(.4+t*.56),x=w*(.5+(r()-.5)*t*.7),l=w*(.03+t*.1),a=(r()-.5)*.6;br(c,[x-l,y-l*a,x+l,y+l*a],5+t*11,4+t*8,'#0f1014',0)}pl(c,[w*.3,h*.37,w*.34,h*.3,w*.66,h*.31,w*.7,h*.37],0);sk(c,5);for(let i=0;i<5;i++){pl(c,[w*(.36+i*.07),h*.3,w*(.36+i*.07),h*.375],0);sk(c,2)}
  haube(c,w*.13,h*.84,w*.035,1);haube(c,w*.88,h*.78,w*.028,0)},
 helling(c,w,h,r){BG.asche(c,w,h,r);c.beginPath();c.rect(0,h*.58,w,h*.42);fl(c,'#6b6760');for(let i=0;i<7;i++){const t=i/6,y=h*(.6+t*.38),d=w*(.12+t*.32),l=h*(.1+t*.2);for(const s of[-1,1])br(c,[w*.5+s*d,y,w*.5+s*d*1.02,y-l*(.6+r()*.4)],5+t*13,3+t*6,INK,0)} // Pfosten der Werft, die Nägel liegen noch in Bootsform
  for(let i=0;i<=26;i++){const t=i/26,y=h*(.66+t*.3),b=Math.sin(Math.PI*Math.pow(t,.8))*w*.15;for(const s of b>3?[-1,0,1]:[0]){c.beginPath();c.arc(w*.5+s*b,y+(r()-.5)*2,1.2+t*2,0,TAU);fl(c,'#c9a27c')}}},
 pflaumeasche(c,w,h,r){BG.asche(c,w,h,r);c.beginPath();c.ellipse(w*.28,h*.8,w*.19,h*.05,0,0,TAU);fl(c,'#4a4642');pl(c,[w*.1,h*.64,w*.13,h*.8,w*.43,h*.8,w*.46,h*.64],1);fl(c,'#3a3634');sk(c,2.4);c.beginPath();c.ellipse(w*.28,h*.64,w*.18,h*.045,0,0,TAU);fl(c,'#1f1c1c');sk(c,2.4);c.beginPath();c.ellipse(w*.28,h*.655,w*.14,h*.028,0,0,TAU);fl(c,AKA2); // Bottich der Färberei, der verkohlte Pflaumenbaum
  const A=(x,y,a,l,t)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;br(c,[x,y,(x+X)/2+Math.sin(a)*l*.08,(y+Y)/2,X,Y],t,t*.7,'#141210',0);if(l<h*.055)return;A(X,Y,a-.35-r()*.3,l*.7,t*.66);A(X,Y,a+.3+r()*.35,l*.64,t*.58)};A(w*.8,h*.92,-Math.PI*.54,h*.24,h*.05)},
 schulruine(c,w,h,r){BG.asche(c,w,h,r);pl(c,[w*.06,h*.78,w*.06,h*.2,w*.94,h*.27,w*.94,h*.76],1);fl(c,'#8f8a7c');sk(c,2.6);for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=w*(.1+i*.12),y=h*(.265+j*.165+i*.004),b=w*.08,H2=h*.105;c.beginPath();c.rect(x,y,b,H2);fl(c,(i+j)%4?'#17161a':'#76858d');sk(c,1.6);pl(c,[x+b*.1,y,x-b*.1,y-h*.05,x+b*.35,y-h*.035,x+b*.6,y-h*.06,x+b*1.05,y-h*.03,x+b*.9,y],1);fl(c,'rgba(24,22,24,.62)');if((i*3+j)%5===0)for(const q of[.3,.7])br(c,[x+b*q,y+H2,x+b*q+2,y+H2+h*.045],5,2,'#d6dcd2',0)} // Betonschule: schwarze Fenster, Rußfahnen, geschmolzenes Glas
  c.beginPath();c.rect(0,h*.77,w,h*.23);fl(c,'#6b6760');for(let i=0;i<5;i++){const x=w*(.1+i*.2);pl(c,[x,h*.8,x,h*.72],0);sk(c,3)}},
 tuecher(c,w,h,r){c.fillStyle='#4c4a4a';c.fillRect(0,0,w,h);gt(c,w,h,.5,.12);for(let j=0;j<5;j++){const t=j/4,y=h*(.3+t*.54),n=6-(j>>1),b=w/(n-.6),d=h*(.05+t*.06);for(let i=0;i<n;i++){const x=(i-.3+(j%2)*.25)*b+b*.12;crv(c,[x,y+d*.3,x+b*.1,y,x+b*.5,y-d*.08,x+b*.78,y+d*.1,x+b*.84,y+d*.7,x+b*.5,y+d,x+b*.08,y+d*.9],1);fl(c,i%3?'#d8d2c0':'#b9b2a0');sk(c,1.2);crv(c,[x+b*.14,y+d*.45,x+b*.4,y+d*.3,x+b*.7,y+d*.5],0);sk(c,.8,'#8f8a7c')}} // nur flache Tücher auf dem Hof, mehr zeigt das Bild nicht
  pl(c,[0,h*.24,w,h*.2,w,0,0,0],1);fl(c,'#2a2a2e')},
 kototoi(c,w,h,r){c.fillStyle='#c9c1ad';c.fillRect(0,0,w,h);gt(c,w,h*.5,.4,.08);for(let i=0;i<3;i++){c.beginPath();c.ellipse(w*(.1+i*.42),h*.5,w*.24,h*.2,0,Math.PI,TAU);sk(c,5,'#4c5d70')}c.beginPath();c.rect(0,h*.5,w,h*.5);fl(c,'#8f8a7c');pl(c,[0,h*.5,w,h*.5],0);sk(c,3);for(let i=0;i<20;i++){pl(c,[w*i/19,h*.5,w*i/19,h*.42],0);sk(c,2)}pl(c,[0,h*.42,w,h*.42],0);sk(c,3.4); // Brücke, eine Menge von hinten
  for(let j=0;j<3;j++)for(let i=0;i<9-j*2;i++){const t=j/2,s=w*(.026+t*.03),x=w*((i+.5+(j%2)*.3)/(9-j*2))+(r()-.5)*s,y=h*(.52+t*.22)+(r()-.5)*s;crv(c,[x-s*1.9,y+s*7,x-s*1.7,y+s*2,x-s*.6,y+s*1.1,x+s*.6,y+s*1.1,x+s*1.7,y+s*2,x+s*1.9,y+s*7],1);fl(c,['#2c3b50','#3a3634','#4c4a4a','#5a4a3e'][(i+j*2)%4]);sk(c,1.6);if((i+j)%3)  {c.beginPath();c.arc(x,y,s,0,TAU);fl(c,INK)}else haube(c,x,y,s,0)}
  br(c,[w*.62,h*.6,w*.7,h*.36],6,5,INK,0)},
 amulettasche(c,w,h,r){c.fillStyle='#5e5a55';c.fillRect(0,0,w,h);gt(c,w,h,.15,.6);for(let j=0;j<7;j++)for(let i=0;i<8;i++){const x=w*(i+(j%2)*.5-.5)/7,y=h*j/6.5;c.beginPath();c.rect(x,y,w/7-3,h/6.5-3);sk(c,1.2,'#2c2a2c')}for(let i=0;i<9;i++){const y=h*r();br(c,[w*r()*.4,y,w*.5,y+h*.02*(r()-.5),w*(.6+r()*.4),y],16+r()*26,8,'rgba(201,193,173,.3)')} // das Amulett auf dem Pflaster, halb unter der Asche
  const k=Math.min(w,h)/260;c.save();c.translate(w*.5,h*.52);c.rotate(.35);c.scale(k,k);MU=k;crv(c,[-42,-46,-46,20,-40,62,40,62,46,20,42,-46,20,-58,-20,-58],1);fl(c,'#c9b38a');ft(c,.1);sk(c,2.6);for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.beginPath();c.arc(-28+j*14+(i%2)*6,-30+i*20,2,0,TAU);fl(c,'#8a7450')}br(c,[-46,-40,0,-32,46,-40],9,9,AKA,0);for(const s of[-1,1]){br(c,[0,-36,s*28,-66,s*44,-44,s*8,-34],6,6,AKA,0);br(c,[0,-34,s*10,-4,s*16,34],6,3,AKA,0)}br(c,[-16,-56,-52,-88,-40,-112,-74,-120],5,3,AKA,0);br(c,[16,-56,58,-84,92,-64,112,-82],5,3,AKA,0);c.restore();MU=1;br(c,[w*.16,h*.735,w*.5,h*.725,w*.84,h*.735],h*.07,h*.04,'rgba(201,193,173,.55)')},
 titel(c,w,h,r){c.fillStyle=INK;c.fillRect(0,0,w,h);c.beginPath();c.arc(w*.5,h*.34,w*.28,0,TAU);fl(c,AKA);for(let i=0;i<14;i++){c.beginPath();c.rect(0,h*.34+w*.03+i*6,w,2.4);fl(c,INK)}},
 explosion(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,a=[];for(let i=0;i<34;i++){const t=i/34*TAU,rr2=(i%2?.25:.48)*Math.min(w,h)*(.8+r()*.4);a.push(cx+Math.cos(t)*rr2,cy+Math.sin(t)*rr2)}pl(c,a,1);fl(c,INK);const b=a.map((v,i)=>i%2?cy+(v-cy)*.7:cx+(v-cx)*.7);pl(c,b,1);fl(c,AKA);const d=a.map((v,i)=>i%2?cy+(v-cy)*.35:cx+(v-cx)*.35);pl(c,d,1);fl(c,PAPER)},
 rauch(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.7,.5,.1); // Rauchsäule über dem Dschungel
  for(let i=0;i<22;i++){const t=i/21,x=w*.44+Math.sin(t*5)*w*.05+t*w*.12,y=h*(.78-t*.74),s=w*(.05+t*.13);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,PAPER);ft(c,.55-t*.3);c.beginPath();c.arc(x,y,s,Math.PI*.8,Math.PI*1.9);sk(c,1.3)}
  c.beginPath();c.ellipse(w*.44,h*.8,w*.1,h*.04,0,0,TAU);fl(c,AKA);
  for(let i=0;i<40;i++){const x=r()*w,y=h*(.78+r()*.24),s=14+r()*26;c.beginPath();c.ellipse(x,y,s,s*.6,0,Math.PI,TAU);c.lineTo(x+s,y+s);c.lineTo(x-s,y+s);fl(c,INK);br(c,[x-s*.7,y-s*.25,x,y-s*.55,x+s*.7,y-s*.25],2,.5,'#7a746a')}},

 träger(c,w,h,r,o={}){if(o.nacht)BG.nacht(c,w,h*.5,r);else{c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.5,.5,.06)}sea(c,w,h,h*.5,r,o.nacht?1:0);traegerSil(c,w,h,.52,1,o.nacht);
  zeroSil(c,w*.74,h*.2,w*.05,-1);zeroSil(c,w*.84,h*.16,w*.04,-1)},
 trägerdeck(c,w,h,r,o={}){if(o.nacht)BG.nacht(c,w,h*.4,r);else{c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.42,.4,.05)}sea(c,w,h*.5,h*.38,r,o.nacht?1:0); // Flugdeck nach vorn, rechts die Insel mit schräg gestelltem Schornstein
  pl(c,[w*.36,h*.42,w*.62,h*.42,w*1.08,h,-w*.12,h],1);fl(c,'#c9b38a');ft(c,.12);sk(c,2);for(let i=-4;i<9;i++){pl(c,[w*(.36+.26*i/8),h*.42,w*(-.12+1.2*i/8),h],0);sk(c,.7)}pl(c,[w*.49,h*.42,w*.46,h],0);sk(c,3,PAPER);
  pl(c,[w*.66,h*.62,w*.66,h*.16,w*.74,h*.16,w*.76,h*.06,w*.86,h*.04,w*.85,h*.2,w*.94,h*.24,w*.96,h*.7],1);fl(c,'#4c5d70');sk(c,2);for(let i=0;i<4;i++){c.beginPath();c.rect(w*(.68+i*.055),h*.24,w*.035,h*.035);fl(c,PAPER);sk(c,1)}pl(c,[w*.7,h*.16,w*.7,h*.02],0);sk(c,1.6);
  zeroSil(c,w*.42,h*.6,w*.07);zeroSil(c,w*.34,h*.72,w*.1);zeroSil(c,w*.22,h*.88,w*.15)},
 wolkenmeer(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.5,.6,.02);const q=SR(77); // jede Reihe eine geschlossene Wolkenbank, nach vorn größer
  for(let j=0;j<8;j++){const y=h*(.45+j*.075),s=w*(.045+j*.017),b=[];for(let x=-s;x<w+s*2;x+=s*(1.1+q()*.5))b.push([x,y+(q()-.5)*s*.7,s*(.75+q()*.5)]);c.beginPath();for(const[x,Y,R]of b){c.moveTo(x+R,Y);c.arc(x,Y,R,0,TAU)}c.rect(-9,y,w+18,h);fl(c,j%2?'#dfe0d8':PAPER);
   for(const[x,Y,R]of b){c.beginPath();c.arc(x,Y,R*.97,Math.PI*1.12,Math.PI*1.78);sk(c,1+j*.12)}}
  for(let i=0;i<3;i++){pl(c,[w*(.1+i*.12),h*(.3-i*.05),w*(.62+i*.12),h*(.13-i*.04)],0);sk(c,3-i*.6,PAPER);zeroSil(c,w*(.64+i*.12),h*(.125-i*.04),w*.028,-1)}},
 sinkend(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.55,.35,.1);for(let i=0;i<30;i++){const t=i/29,x=w*(.5+Math.sin(t*4)*.05+t*.16),y=h*(.5-t*.52),s=w*(.05+t*.15);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,t<.5?INK:'#2c3b50');c.beginPath();c.arc(x,y,s,Math.PI*.8,Math.PI*1.8);sk(c,1.2,'#76858d')}
  sea(c,w,h,h*.58,r,0);c.save();c.translate(w*.5,h*.58);c.rotate(.13);c.translate(-w*.5,-h*.58);traegerSil(c,w,h,.62,.8,0);for(let i=0;i<5;i++){c.beginPath();c.ellipse(w*(.36+i*.06),h*(.545+.008*(i%2)),w*.028,h*.03,0,Math.PI,TAU);fl(c,AKA)}c.restore();sea(c,w,h,h*.665,r,0);
  for(let i=0;i<12;i++){c.beginPath();c.arc(w*(.1+r()*.75),h*(.74+r()*.2),2.6+r()*2,0,TAU);fl(c,INK)}},
 zdeck(c,w,h,r,o={}){if(o.nacht)BG.nacht(c,w,h*.5,r);else BG.abend(c,w,h*.5,r);sea(c,w,h*.56,h*.42,r,1);pl(c,[0,h*.56,w,h*.5,w,h,0,h],1);fl(c,'#76858d');ft(c,.2);sk(c,2);for(const y of[.36,.43]){pl(c,[0,h*(y+.06),w,h*y],0);sk(c,1.6)}for(let i=0;i<8;i++){pl(c,[w*i/7,h*(.41-.06*i/7),w*i/7,h*(.56-.06*i/7)],0);sk(c,1.6)} // Reling; Gerettete in Decken
  for(let i=0;i<7;i++){const x=w*(.08+i*.145),y=h*(.74+(i%2)*.09),s=w*.034;crv(c,[x-s*2,y+s*4.4,x-s*1.8,y+s*1.4,x,y+s*.6,x+s*1.8,y+s*1.4,x+s*2,y+s*4.4],1);fl(c,i%3?'#c9b38a':'#4c5d70');sk(c,1.6);c.beginPath();c.arc(x,y,s,0,TAU);fl(c,i%3===1?PAPER:INK);sk(c,1.2)}},
 funkraum(c,w,h,r){BG.baracke(c,w,h,r);for(let j=0;j<2;j++)for(let i=0;i<4;i++){const x=w*(.04+i*.13),y=h*(.14+j*.2);c.beginPath();c.rect(x,y,w*.12,h*.18);fl(c,'#4c5d70');sk(c,1.8);c.beginPath();c.arc(x+w*.06,y+h*.07,w*.032,0,TAU);fl(c,PAPER);sk(c,1.3);pl(c,[x+w*.06,y+h*.07,x+w*(.05+r()*.04),y+h*.035],0);sk(c,1.2,AKA);for(let q=0;q<3;q++){c.beginPath();c.arc(x+w*(.03+q*.03),y+h*.145,2.4,0,TAU);fl(c,INK)}}pl(c,[0,h*.62,w,h*.62,w,h*.68,0,h*.68],1);fl(c,'#76685a');sk(c,2)},
 netz(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.4,.45,.05);sea(c,w,h,h*.52,r,0);pl(c,[0,h*.16,w*.62,h*.22,w*.56,h*.74,0,h*.8],1);fl(c,'#4c5d70');ft(c,.14);sk(c,2.4);pl(c,[0,h*.09,w*.63,h*.16],0);sk(c,1.6);for(let i=0;i<6;i++){pl(c,[w*i*.115,h*(.1+i*.011),w*i*.115,h*(.165+i*.012)],0);sk(c,1.4)} // Bordwand mit Kletternetz, Männer im Wasser
  for(let i=0;i<8;i++){pl(c,[w*(.14+i*.05),h*(.175+i*.004),w*(.12+i*.052),h*.8],0);sk(c,1.6,PAPER)}for(let i=0;i<10;i++){pl(c,[w*.13,h*(.22+i*.06),w*.49,h*(.235+i*.06)],0);sk(c,1.4,PAPER)}
  const s=Math.min(w*.032,h*.03);for(const[x,y,a]of[[.24,.42,0],[.38,.6,1]]){const X=w*x,Y=h*y;br(c,[X-s*.6,Y+s,X-s*1.8,Y-s*2.2],s*.9,s*.6,'#76685a',0);br(c,[X+s*.6,Y+s,X+s*1.7,Y-s*1.4],s*.9,s*.6,'#76685a',0);br(c,[X,Y+s*.8,X+s*.2,Y+s*4.6],s*2.4,s*1.8,'#76685a',0);br(c,[X,Y+s*4,X-s,Y+s*7.4],s*1.1,s*.8,'#76685a',0);c.beginPath();c.arc(X,Y,s,0,TAU);fl(c,INK)}
  for(const[x,y]of[[.52,.83],[.62,.86],[.82,.78]]){c.beginPath();c.arc(w*x,h*y,s,0,TAU);fl(c,INK);for(let i=1;i<3;i++){c.beginPath();c.ellipse(w*x,h*y+s*.8,s*(1+i),s*.4*i,0,0,Math.PI);sk(c,1.2)}}},
 sechs(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.3,.4,.05);sea(c,w,h,h*.3,r,0);traegerSil(c,w,h,.33,.62,0); // sechs Blasenbahnen, eine Fontäne vor dem Ziel
  for(let i=0;i<6;i++){const x0=w*(-.05+i*.17),x1=w*(.36+i*.045),n=30;for(let q=0;q<n;q++){const t=q/n;c.beginPath();c.arc(x0+(x1-x0)*t+(r()-.5)*5,h*(1.02-t*(i===2?.42:.62))+(r()-.5)*3,(1-t)*3.4*r()+.8,0,TAU);fl(c,PAPER);sk(c,.7)}}
  const x=w*.35,y=h*.6;for(let i=0;i<11;i++){const a=-Math.PI*(.2+.06*i);br(c,[x,y,x+Math.cos(a)*w*.05,y+Math.sin(a)*h*.14,x+Math.cos(a)*w*.1,y+Math.sin(a)*h*(.2+r()*.08)],9,2,'#76858d',0)}c.beginPath();c.ellipse(x,y,w*.1,h*.02,0,0,TAU);fl(c,PAPER);sk(c,1.6)},
 siebzehn(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h,.4,.04);const k=Math.min(w/460,h/330);c.save();c.translate(w*.5,h*.6);c.scale(k,k);MU=k; // Hellcat längsseits: Rumpf, Kanzel, die Zahl, eine erhobene Hand
  pl(c,[-250,-34,-120,-52,110,-50,220,-34,260,-10,260,60,190,84,-120,78,-250,30],1);fl(c,'#2c3b50');sk(c,3);pl(c,[-250,30,-120,46,190,54,260,40,260,60,190,84,-120,78],1);fl(c,'#a3a89c');sk(c,1.4);for(const x of[-150,-20,96,170]){pl(c,[x,-50,x,78],0);sk(c,1,'#1f2533')}
  crv(c,[-38,-50,-20,-112,24,-128,74,-118,112,-50],0);c.closePath();fl(c,'#e2d3ad');sk(c,3);pl(c,[36,-128,40,-50],0);sk(c,2);c.beginPath();c.ellipse(12,-84,17,20,0,0,TAU);fl(c,INK);c.beginPath();c.ellipse(16,-86,9,7,0,0,TAU);fl(c,PAPER);pl(c,[-14,-50,-4,-66,28,-66,36,-50],1);fl(c,'#76685a');sk(c,1.6);
  br(c,[30,-56,50,-78,48,-102],13,10,'#76685a',0);c.beginPath();c.ellipse(48,-108,9,11,0,0,TAU);fl(c,PAPER);sk(c,1.8);for(let i=0;i<4;i++){br(c,[42+i*4,-112,40+i*5,-126],4.6,4,PAPER,0)}
  c.font='800 74px system-ui,sans-serif';c.fillStyle=PAPER;c.textAlign='center';c.fillText('17',-86,30);c.beginPath();c.arc(-196,0,22,0,TAU);fl(c,'#1f2533');c.font='800 40px system-ui,sans-serif';c.fillStyle=PAPER;c.fillText('★',-196,14);c.restore();MU=1},
 /* Mission 8 */
 mabalacat(c,w,h,r,o={}){c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(o.abend)BG.abend(c,w,h*.6,r);else gt(c,w,h*.5,.4,.05); // Grasplatz am Fuß der Berge, dahinter der flache Kegel des Arayat
  const m=Math.min(h*.36,w*.3),B=y=>h*.6-m*y;pl(c,[0,h*.6,0,B(.14),w*.12,B(.2),w*.32,B(.6),w*.43,B(.95),w*.5,B(.88),w*.56,B(1),w*.7,B(.58),w*.9,B(.2),w,B(.16),w,h*.62,0,h*.62],1);fl(c,'#4c5d70');ft(c,.3);sk(c,2);for(let i=0;i<9;i++){const q=4-Math.abs(4-i),x=w*(.2+i*.075);pl(c,[x,B(.06),x+(4-i)*w*.012,B(.1+q*.15)],0);sk(c,.9)}
  c.beginPath();c.rect(0,h*.6,w,h*.4);fl(c,'#c9b38a');ft(c,.12);pl(c,[0,h*.6,w,h*.6],0);sk(c,2);for(let i=0;i<150;i++){const y=h*(.62+r()*.38),x=r()*w,l=3+(y/h-.6)*26;pl(c,[x,y,x+(r()-.5)*4,y-l],0);sk(c,.9)}
  if(o.leer)return;zeroSil(c,w*.24,h*.71,w*.12);zeroSil(c,w*.55,h*.66,w*.075);zeroSil(c,w*.77,h*.63,w*.05);pl(c,[w*.86,h*.72,w*.86,h*.4],0);sk(c,2.4);crv(c,[w*.86,h*.41,w*.92,h*.4,w*.98,h*.45,w*.92,h*.46,w*.86,h*.46],1);fl(c,PAPER);sk(c,1.4)},
 admiral(c,w,h,r){BG.baracke(c,w,h,r);c.fillStyle='rgba(31,37,51,.5)';c.fillRect(0,0,w,h);const k=Math.min(w/400,h/300); // Rücken eines alten Offiziers vor der Lampe; er bleibt ohne Gesicht und ohne Worte
  const X=w*.62,q=c.createRadialGradient(X-30*k,h*.2,4,X-30*k,h*.2,h*.8);q.addColorStop(0,'rgba(226,190,120,.85)');q.addColorStop(1,'rgba(226,190,120,0)');c.fillStyle=q;c.fillRect(0,0,w,h);
  for(const[x,s]of[[.1,.8],[.26,.86],[.42,.78]]){const a=w*x,b=h*.72,z=s*k;crv(c,[a-46*z,h*1.05,a-40*z,b+8*z,a,b-10*z,a+40*z,b+8*z,a+46*z,h*1.05],1);fl(c,'#4c5d70');sk(c,1.8);c.beginPath();c.ellipse(a,b-36*z,20*z,25*z,0,0,TAU);fl(c,'#e2d3ad');sk(c,1.8);crv(c,[a-21*z,b-40*z,a-16*z,b-64*z,a+16*z,b-64*z,a+21*z,b-40*z],1);fl(c,INK);for(const e of[-7,7]){pl(c,[a+e*z-4*z,b-32*z,a+e*z+4*z,b-32*z],0);sk(c,1.6)}pl(c,[a-5*z,b-19*z,a+5*z,b-19*z],0);sk(c,1.3)}
  crv(c,[X-92*k,h*1.08,X-84*k,h*.62,X-58*k,h*.5,X,h*.44,X+58*k,h*.5,X+84*k,h*.62,X+92*k,h*1.08],1);fl(c,INK);sk(c,2.4,'#76685a');pl(c,[X,h*.56,X,h*1.05],0);sk(c,1.4,'#4c5d70');
  c.beginPath();c.ellipse(X,h*.33,31*k,38*k,0,0,TAU);fl(c,'#c9b38a');sk(c,2.4);crv(c,[X-33*k,h*.33,X-32*k,h*.33-34*k,X,h*.33-44*k,X+32*k,h*.33-34*k,X+33*k,h*.33,X+22*k,h*.33+16*k,X-22*k,h*.33+16*k],1);fl(c,'#8a8478');sk(c,2);for(const s of[-1,1]){c.beginPath();c.ellipse(X+s*32*k,h*.33+8*k,6*k,10*k,0,0,TAU);fl(c,'#c9b38a');sk(c,1.6)}pl(c,[X-24*k,h*.33+34*k,X+24*k,h*.33+34*k,X+28*k,h*.33+46*k,X-28*k,h*.33+46*k],1);fl(c,'#a2771f');sk(c,1.6)},
 meldung(c,w,h,r){BG.nacht(c,w,h,r);c.beginPath();c.rect(0,h*.62,w,h*.38);fl(c,'#2c3b50');const q=c.createRadialGradient(w*.5,h*.3,6,w*.5,h*.3,h*.75);q.addColorStop(0,'rgba(226,190,120,.7)');q.addColorStop(1,'rgba(226,190,120,0)');c.fillStyle=q;c.fillRect(0,0,w,h); // Reihen von hinten, alle Hände oben, einer schaut zur Seite
  for(let j=0;j<3;j++){const n=6-j,s=Math.min(w*.03,h*.034)*(1+j*.42),y=h*(.5+j*.17);for(let i=0;i<n;i++){const x=w*(.5+(i-(n-1)/2)*(.145+j*.035)),u=j===1&&i===1,t=(r()-.5)*s*.5;
   br(c,[x+s*1.3,y+s*2,x+s*1.9+t,y-s*1,x+s*1.6+t,y-s*(u?2.4:4.4)],s*1.1,s*.8,'#76685a',0);c.beginPath();c.ellipse(x+s*1.6+t,y-s*(u?2.9:5),s*.55,s*.75,0,0,TAU);fl(c,'#e2d3ad');sk(c,1.4);
   crv(c,[x-s*2.2,y+s*8,x-s*2,y+s*2,x,y+s*.9,x+s*2,y+s*2,x+s*2.2,y+s*8],1);fl(c,j===2?INK:'#4c5d70');sk(c,1.8,j===2?'#76685a':INK);c.beginPath();c.ellipse(x,y-s*.3,s*1.05,s*1.3,0,0,TAU);fl(c,u?'#e2d3ad':INK);sk(c,1.6,j===2?'#76685a':INK);
   if(u){crv(c,[x-s*.9,y-s*.6,x-s*.5,y-s*1.7,x+s*1.05,y-s*1.4,x+s*1.1,y+s*.5,x+s*.4,y+s*.4,x+s*.2,y-s*.7],1);fl(c,INK);pl(c,[x-s*.75,y-s*.25,x-s*.3,y-s*.25],0);sk(c,1.8);pl(c,[x-s*1.05,y,x-s*1.35,y+s*.35,x-s*.95,y+s*.4],0);sk(c,1.4)}}}},
 fangen(c,w,h,r){BG.abend(c,w,h*.7,r);c.beginPath();c.rect(0,h*.66,w,h*.34);fl(c,'#76685a');ft(c,.2);pl(c,[0,h*.66,w,h*.66],0);sk(c,2);zeroSil(c,w*.8,h*.64,w*.1);palm(c,w*.05,h*.78,h*.5,r); // fünf Schatten im Abendlicht, ein Ball
  const s=Math.min(w*.034,h*.04),M=(x,y,k,a)=>{const X=w*x,Y=h*y,z=s*k;br(c,[X,Y-z*4.4,X+a[4]*z*.4,Y],z*2.1,z*1.7,INK,0);br(c,[X,Y,X-z*1.1,Y+z*2.2,X-z*(1.3+a[4]),Y+z*4.6],z*1.1,z*.7,INK,0);br(c,[X,Y,X+z*1.2,Y+z*2,X+z*(1.5+a[4]),Y+z*4.6],z*1.1,z*.7,INK,0);br(c,[X,Y-z*4,X+a[0]*z*.6,Y+(a[1]*.5-4)*z,X+a[0]*z,Y+(a[1]-4)*z],z*.95,z*.6,INK,0);br(c,[X,Y-z*4,X+a[2]*z*.6,Y+(a[3]*.5-4)*z,X+a[2]*z,Y+(a[3]-4)*z],z*.95,z*.6,INK,0);c.beginPath();c.arc(X,Y-z*5.9,z*1.05,0,TAU);fl(c,INK)};
  M(.24,.76,1.25,[3.2,-2.6,-2.6,1.2,.8]);M(.72,.74,1.1,[-2.4,-2.2,-2.6,-.6,.1]);M(.47,.7,.85,[1.4,-3.4,-1.6,2,0]);M(.6,.69,.8,[1.2,2.2,-1.2,2.2,0]);M(.88,.8,1.2,[-1.2,2,1.4,1.6,.2]);
  const bx=w*.5,by=h*.36;c.save();c.setLineDash([5,7]);crv(c,[w*.31,h*.5,w*.4,h*.4,bx,by],0);sk(c,1.2);c.restore();c.beginPath();c.arc(bx,by,s*.5,0,TAU);fl(c,PAPER);sk(c,1.8)},
 ball(c,w,h,r,o={}){if(o.nacht)BG.nacht(c,w,h,r);else{c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h,.35,.1)}const R0=Math.min(w,h)*.2,x=w*.5,y=h*.46; // abgewetzter Ball auf der offenen Hand oder auf der Wolldecke
  if(o.nacht){pl(c,[0,h*.6,w,h*.54,w,h,0,h],1);fl(c,'#76685a');ft(c,.25);sk(c,2);for(let i=0;i<4;i++){pl(c,[0,h*(.68+i*.08),w,h*(.62+i*.085)],0);sk(c,1.1)}}
  else{crv(c,[x-R0*2.4,h*1.1,x-R0*1.9,y+R0*1.5,x-R0*1.35,y+R0*.3,x-R0*.9,y+R0*.2,x-R0*.5,y+R0*1.0,x+R0*.5,y+R0*1.1,x+R0*1.5,y+R0*.2,x+R0*1.9,y+R0*.5,x+R0*1.6,y+R0*1.7,x+R0*1.9,h*1.1],1);fl(c,'#c9b38a');sk(c,2.8);for(let i=0;i<3;i++){pl(c,[x+R0*(.7+i*.35),y+R0*(1.25-i*.16),x+R0*(1.25+i*.24),y+R0*(.55+i*.02)],0);sk(c,1.4)}}
  c.beginPath();c.arc(x,y+R0*.15,R0,0,TAU);fl(c,PAPER);c.save();c.clip();c.beginPath();c.arc(x+R0*.5,y+R0*.55,R0*1.1,0,TAU);ft(c,.2);for(let i=0;i<26;i++){c.beginPath();c.arc(x+(r()-.5)*R0*2,y+(r()-.5)*R0*2,1+r()*4,0,TAU);ft(c,.35)}c.restore();c.beginPath();c.arc(x,y+R0*.15,R0,0,TAU);sk(c,3);
  for(const s of[-1,1]){const cx=x+s*R0*1.25,cy=y+R0*.15;c.beginPath();c.arc(cx,cy,R0*.8,s<0?-.95:Math.PI-.95,s<0?.95:Math.PI+.95);sk(c,1.6,AKA);for(let i=-3;i<=3;i++){const a=(s<0?0:Math.PI)+i*.26;pl(c,[cx+Math.cos(a)*R0*.72,cy+Math.sin(a)*R0*.72,cx+Math.cos(a+.06)*R0*.9,cy+Math.sin(a+.06)*R0*.9],0);sk(c,1.6,AKA)}}},
 bombe(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.84,.55,.1);c.beginPath();c.rect(0,h*.82,w,h*.18);fl(c,'#76685a');ft(c,.2);const k=Math.min(w/440,h/320);c.save();c.translate(w*.5,h*.5);c.scale(k,k);MU=k; // Zero von der Seite: darunter die Bombe, auf der Fläche der Wart mit dem Lappen
  crv(c,[-270,-14,-150,-40,20,-52,150,-50,206,-34,212,10,150,34,0,38,-150,16,-270,0],1);fl(c,'#3d4a35');ft(c,.12);sk(c,3);pl(c,[150,-50,206,-34,212,10,150,34],1);fl(c,INK);sk(c,2);c.beginPath();c.arc(-120,-10,24,0,TAU);fl(c,AKA);sk(c,2,PAPER);
  crv(c,[-44,-50,-30,-84,10,-96,66,-90,104,-52],0);c.closePath();fl(c,'#e8dfc6');sk(c,2.6);for(const x of[-16,16,48]){pl(c,[x,-92+Math.abs(x-14)*.25,x+3,-51],0);sk(c,1.6)}pl(c,[-60,-20,-52,-66],0);
  pl(c,[-10,34,110,30,150,44,-40,48],1);fl(c,'#2b3526');sk(c,2.4);br(c,[212,-74,218,52],9,9,INK,0);c.beginPath();c.ellipse(216,-10,11,17,0,0,TAU);fl(c,'#76685a');sk(c,2);
  pl(c,[40,46,36,64,64,64,60,46],1);fl(c,INK);crv(c,[-46,78,-20,64,60,62,104,70,118,78,104,87,60,95,-20,93],1);fl(c,'#8a8478');sk(c,2.8);pl(c,[-34,68,-66,56,-62,78,-66,102,-34,90],1);fl(c,'#4c5d70');sk(c,2);pl(c,[74,63,74,94],0);sk(c,2,AKA);
  br(c,[118,46,112,86],8,7,INK,0);c.beginPath();c.arc(112,100,17,0,TAU);fl(c,INK);c.beginPath();c.arc(112,100,7,0,TAU);fl(c,PAPER);
  br(c,[-84,28,-88,-14,-80,-52],26,20,'#76685a',0);br(c,[-82,-50,-60,-62,-36,-70],10,8,'#76685a',0);c.beginPath();c.ellipse(-33,-72,9,7,.4,0,TAU);fl(c,PAPER);sk(c,1.6);c.beginPath();c.arc(-82,-74,14,0,TAU);fl(c,'#e2d3ad');sk(c,2);crv(c,[-97,-74,-94,-92,-72,-92,-66,-78],1);fl(c,PAPER);sk(c,1.8);c.restore();MU=1},
 motorlauf(c,w,h,r){BG.mabalacat(c,w,h,r,{leer:1});const k=Math.min(w/440,h/320);c.save();c.translate(w*.5,h*.68);c.scale(k,k);MU=k; // Zero von vorn mit laufendem Motor, daneben zwei, die zuhören
  pl(c,[-215,2,-60,16,60,16,215,2,214,12,60,34,-60,34,-214,12],1);fl(c,'#3d4a35');sk(c,2.6);c.beginPath();c.arc(0,4,50,0,TAU);fl(c,INK);sk(c,3);c.beginPath();c.arc(0,4,38,0,TAU);fl(c,'#4c5d70');for(let i=0;i<14;i++){const a=i/14*TAU;pl(c,[Math.cos(a)*14,4+Math.sin(a)*14,Math.cos(a)*36,4+Math.sin(a)*36],0);sk(c,2.4)}
  c.beginPath();c.arc(0,4,96,0,TAU);fl(c,'rgba(235,229,214,.45)');for(let i=0;i<7;i++){const a=i*.9;c.beginPath();c.arc(0,4,60+i*6,a,a+1.5);sk(c,1.1)}c.beginPath();c.arc(0,4,12,0,TAU);fl(c,'#76685a');sk(c,2);
  crv(c,[-26,-44,-18,-70,18,-70,26,-44],0);c.closePath();fl(c,'#e2d3ad');sk(c,2);for(const s of[-1,1]){br(c,[s*78,28,s*82,84],8,7,INK,0);c.beginPath();c.ellipse(s*82,96,9,17,0,0,TAU);fl(c,INK)}
  for(const[x,q]of[[-158,1],[-128,.9],[166,1.05]]){crv(c,[x-20*q,128,x-18*q,62,x,48,x+18*q,62,x+20*q,128],1);fl(c,x>0?'#2c3b50':'#c9b38a');sk(c,2.2);c.beginPath();c.arc(x,34,13*q,0,TAU);fl(c,INK);if(x>0){pl(c,[x-17,28,x+17,28,x+13,18,x-13,18],1);fl(c,'#2c3b50');sk(c,1.6,'#c9b38a')}}c.restore();MU=1},
 deckleute(c,w,h,r){c.fillStyle='#4c5d70';c.fillRect(0,0,w,h);sea(c,w,h,0,r,1);c.save();c.translate(w*.5,h*.5);c.rotate(-.32);const b=Math.min(w*.2,h*.27),L=Math.hypot(w,h)*.62; // Flugdeck von oben, schräg im Bild, darauf laufende Männer mit langen Schatten
  pl(c,[-L,-b,L*.9,-b,L,-b*.7,L,b*.7,L*.9,b,-L,b],1);fl(c,'#c9b38a');ft(c,.1);sk(c,3);for(let i=-9;i<10;i++){pl(c,[i*L/9,-b,i*L/9,b],0);sk(c,.7)}for(let i=-8;i<9;i++){pl(c,[i*L/8,0,i*L/8+L/18,0],0);sk(c,3,PAPER)}
  const s=b*.05;for(let i=0;i<34;i++){const x=(r()-.5)*L*1.5,y=(r()-.5)*b*1.7,a=r()*TAU,z=s*(1+r()*.35),q=r()*.8+.4;br(c,[x,y,x+z*7,y+z*5],z*1.6,z*.7,'rgba(31,37,51,.45)',0);br(c,[x,y,x+Math.cos(a+q)*z*3.2,y+Math.sin(a+q)*z*3.2],z*1.1,z*.7,INK,0);br(c,[x,y,x-Math.cos(a-q*.5)*z*3,y-Math.sin(a-q*.5)*z*3],z*1.1,z*.7,INK,0);c.beginPath();c.ellipse(x,y,z*2,z*1.3,a+Math.PI/2,0,TAU);fl(c,i%4?'#2c3b50':'#76685a');c.beginPath();c.arc(x,y,z*.95,0,TAU);fl(c,PAPER);sk(c,1.1)}
  c.restore()},
 /* Mission 9 */
 brett(c,w,h,r,o={}){BG.baracke(c,w,h,r);const k=Math.min(w/420,h/420);c.save();c.translate(w*.5,h*.54);c.scale(k,k);MU=k; // Anschlagbrett: Namen als Pinselstriche, der vierte ist wichtig
  pl(c,[-176,-170,176,-176,180,168,-180,172],1);fl(c,'#76685a');sk(c,3);for(let i=1;i<5;i++){pl(c,[-176,-170+i*68,178,-174+i*68],0);sk(c,.9)}pl(c,[-126,-146,122,-150,126,146,-122,150],1);fl(c,PAPER);sk(c,2.4);for(const[x,y]of[[-116,-138],[112,-141]]){c.beginPath();c.arc(x,y,5,0,TAU);fl(c,AKA);sk(c,1.4)}
  for(let i=0;i<4;i++)br(c,[92,-122+i*20,92+(r()-.5)*8,-108+i*20],9,5,INK,0); // Überschrift, senkrecht
  for(let i=0;i<7;i++){const x=54-i*27,v=i===3;for(let j=0;j<4;j++){const y=-100+j*42,B=(...a)=>br(c,a.map((q,n)=>n%2?y+q:x+q),3.6,2.2,INK,0),q=(i*5+j*3+(i*j)%4)%6; // sechs verschiedene Schriftzug-Formen, nicht lesbar gemeint
    if(q===0){B(-8,-9,8,-10);B(0,-13,0,13);B(-1,0,-9,11);B(1,0,9,11)}else if(q===1){B(-7,-11,-7,11);B(-7,-11,7,-12,7,11);B(-7,0,7,-1);B(-7,11,7,11)}else if(q===2){B(-8,-10,8,-11);B(-9,-1,9,-2);B(-8,10,8,9);B(0,-10,0,10)}
    else if(q===3){B(-1,-13,-9,-3);B(-6,-6,-6,12);B(2,-10,9,-11);B(6,-11,5,12,1,9)}else if(q===4){B(0,-13,0,11);B(-7,-4,-7,11,8,10,8,-5)}else{B(-9,-6,9,-7);B(-4,-13,-4,-2);B(4,-13,4,-3);B(-6,3,7,2,-6,13);B(-5,4,8,13)}}
   if(v&&o.strich){br(c,[x+1,-122,x-2,-20,x+2,66],7,6,AKA,0);for(let j=0;j<3;j++){br(c,[x-7,84+j*17,x+8,82+j*17],4,3,INK,0);br(c,[x,80+j*17,x+1,92+j*17],4,2,INK,0)}}
   if(v&&o.liste){c.beginPath();c.ellipse(x,-28,19,94,0,0,TAU);sk(c,2.2,AKA)}}
  c.restore();MU=1},
 spind(c,w,h,r){BG.baracke(c,w,h,r);c.fillStyle='rgba(31,37,51,.55)';c.fillRect(0,0,w,h);const k=Math.min(w/400,h/460);c.save();c.translate(w*.5,h*.56);c.scale(k,k);MU=k; // offener Blechspind, unten der helle Brief
  pl(c,[-90,-200,90,-200,90,196,-90,196],1);fl(c,INK);sk(c,3,'#76858d');pl(c,[-90,-200,-168,-176,-168,214,-90,196],1);fl(c,'#4c5d70');sk(c,3);for(let i=0;i<4;i++){pl(c,[-146,-140+i*11,-110,-148+i*11],0);sk(c,1.6)}pl(c,[-90,-134,90,-134],0);sk(c,2.4,'#76858d');
  crv(c,[-40,-160,-20,-176,20,-176,40,-160,36,-136,-36,-136],1);fl(c,'#76685a');sk(c,1.8);for(const[x,q]of[[-34,'#76685a'],[26,'#2c3b50']]){crv(c,[x-26,96,x-28,-70,x-8,-108,x+8,-108,x+28,-70,x+26,96],1);fl(c,q);sk(c,2.2,'#c9b38a');pl(c,[x,-104,x,92],0);sk(c,1.2,'#c9b38a')}
  crv(c,[-82,190,-78,140,-30,122,30,126,78,142,82,190],1);fl(c,'#76685a');sk(c,2);pl(c,[-34,128,34,118,42,158,-26,168],1);fl(c,PAPER);sk(c,2.4);for(let i=0;i<3;i++){pl(c,[-20+i*2,136+i*9,28+i*2,129+i*9],0);sk(c,1)}
  br(c,[210,120,120,150,58,146],46,30,'#e2d3ad',0);for(let i=0;i<3;i++)br(c,[70,138+i*9,36,132+i*10],10,8,'#e2d3ad',0);sk(c,1);c.restore();MU=1},
 tuer(c,w,h,r){c.fillStyle='#1f2533';c.fillRect(0,0,w,h);for(let i=0;i<8;i++){pl(c,[w*i/8,0,w*i/8,h*.86],0);sk(c,1,'#2c3b50')}pl(c,[w*.34,h*.1,w*.66,h*.1,w*.66,h*.84,w*.34,h*.84],1);fl(c,'#2c3b50');sk(c,2.6,'#4c5d70');c.beginPath();c.arc(w*.62,h*.5,4,0,TAU);fl(c,'#a2771f'); // Lichtstreifen unter der Tür, davor ein Schatten
  c.beginPath();c.rect(w*.34,h*.835,w*.32,h*.02);fl(c,'#e2c078');pl(c,[w*.34,h*.855,w*.66,h*.855,w*.86,h,w*.14,h],1);fl(c,'rgba(226,192,120,.38)');const s=Math.min(w*.05,h*.06),x=w*.44,y=h*.42;crv(c,[x-s*1.9,h*1.02,x-s*2,y+s*2.4,x,y+s*1.2,x+s*2,y+s*2.4,x+s*1.9,h*1.02],1);fl(c,INK);sk(c,1.6,'#a2771f');br(c,[x+s*1.5,y+s*3,x+s*2.7,y+s*2.6,x+s*2.6,y+s*.9],s*1.1,s*.8,INK,0);c.beginPath();c.ellipse(x,y,s,s*1.25,0,0,TAU);fl(c,INK);sk(c,1.6,'#a2771f')},
 schalen(c,w,h,r){BG.nacht(c,w,h*.6,r);c.beginPath();c.rect(0,h*.5,w,h*.5);fl(c,'#d8ceb6');ft(c,.1);pl(c,[0,h*.5,w,h*.5],0);sk(c,2.4);for(let i=0;i<9;i++){crv(c,[w*i/8,h*.5,w*(i/8+.01),h*.75,w*(i/8-.02),h],0);sk(c,.7,'#a89c84')} // weißes Tuch, vier Schalen, vier Umschläge
  const s=Math.min(w*.085,h*.07);for(let i=0;i<4;i++){const x=w*(.16+i*.226),y=h*.62;c.beginPath();c.ellipse(x,y+s*.75,s*.5,s*.18,0,0,TAU);fl(c,'#76685a');sk(c,1.4);crv(c,[x-s,y,x-s*.6,y+s*.6,x,y+s*.75,x+s*.6,y+s*.6,x+s,y],0);c.closePath();fl(c,PAPER);sk(c,2);c.beginPath();c.ellipse(x,y,s,s*.32,0,0,TAU);fl(c,'#e8dfc6');sk(c,2);c.beginPath();c.ellipse(x,y+s*.05,s*.78,s*.2,0,0,TAU);fl(c,'#8a9aa0');
   const e=h*.79,q=(r()-.5)*.12;c.save();c.translate(x,e);c.rotate(q);pl(c,[-s*.62,-s,s*.62,-s,s*.62,s,-s*.62,s],1);fl(c,PAPER);sk(c,1.8);for(let j=0;j<4;j++)br(c,[-s*.1+r()*3,-s*.6+j*s*.34,s*.12,-s*.42+j*s*.34],4,2,INK,0);c.restore()}},
 kiste(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.62,.6,.3);c.beginPath();c.rect(0,h*.62,w,h*.38);fl(c,'#c9b38a');ft(c,.14);for(let i=0;i<4;i++){pl(c,[0,h*(.7+i*.09),w,h*(.7+i*.09)],0);sk(c,1)}const k=Math.min(w/420,h/320);c.save();c.translate(w*.5,h*.6);c.scale(k,k);MU=k; // Kiste aus hellem Holz, offen, darin ein einzelnes Blatt
  crv(c,[-150,86,0,70,150,86,120,104,-120,104],1);fl(c,'rgba(31,37,51,.35)');pl(c,[-92,-50,64,-50,98,-78,-58,-78],1);fl(c,INK);sk(c,2.4);pl(c,[-44,-54,24,-56,34,-116,-32,-112],1);fl(c,'#f2ead4');sk(c,2);for(let j=0;j<4;j++)br(c,[-4,-106+j*13,2,-97+j*13],6,3,INK,0);pl(c,[-92,-50,64,-50,64,86,-92,86],1);fl(c,'#efe6cf');sk(c,2.8);pl(c,[64,-50,98,-78,98,54,64,86],1);fl(c,'#cbbd99');sk(c,2.8);for(let i=0;i<5;i++){crv(c,[-88,-30+i*24,-20,-34+i*24+(r()-.5)*8,60,-29+i*24],0);sk(c,.8,'#a89c84')}
  pl(c,[104,74,176,48,186,60,114,88],1);fl(c,'#efe6cf');sk(c,2.2);c.restore();MU=1},
 /* Mission 10 */
 fuji(c,w,h,r){c.fillStyle=PAPER;c.fillRect(0,0,w,h);gt(c,w,h*.62,.6,.05);const y0=h*.64,x=w*.56,H9=Math.min(h*.44,w*.46),t=y0-H9,b=w*.72; // Fuji über der Startbahn, Schneekappe mit Zacken
  crv(c,[x-b,y0,x-b*.5,y0-H9*.27,x-b*.2,y0-H9*.66,x-b*.065,t,x-b*.02,t+h*.008,x+b*.03,t-h*.004,x+b*.075,t+h*.006,x+b*.22,y0-H9*.64,x+b*.54,y0-H9*.25,x+b*1.05,y0],0);c.closePath();fl(c,'#4c5d70');sk(c,2.8);
  const z=[x-b*.2,y0-H9*.66,x-b*.065,t,x-b*.02,t+h*.008,x+b*.03,t-h*.004,x+b*.075,t+h*.006,x+b*.22,y0-H9*.64];for(let i=0;i<9;i++)z.push(x+b*(.2-i*.048),y0-H9*(i%2?.7+r()*.07:.46+r()*.14));pl(c,z,1);fl(c,PAPER);sk(c,2);
  for(let i=0;i<9;i++){const u=(i-4)/4;br(c,[x+b*u*.05,t+H9*.05,x+b*u*.12,t+H9*(.2+r()*.12)],2,1,'#8a9aa0',0)}pl(c,[x+b*.03,t,x+b*.075,t+h*.006,x+b*.22,y0-H9*.64,x+b*.1,y0-H9*.5,x+b*.06,t+H9*.27],1);fl(c,'rgba(76,93,112,.4)');
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(w*(.15+i*.36),y0-h*(.03+r()*.03),w*.24,h*.013,0,0,TAU);fl(c,PAPER)}
  c.beginPath();c.rect(0,y0,w,h-y0);fl(c,'#c9b38a');ft(c,.12);pl(c,[0,y0,w,y0],0);sk(c,2.4);for(let i=0;i<22;i++){const X=w*i/21,q=h*(.012+r()*.02);c.beginPath();c.ellipse(X,y0,w*.032,q,0,Math.PI,TAU);fl(c,INK)}
  pl(c,[w*.5,y0,w*.6,y0,w*.98,h,w*.04,h],1);fl(c,'#a89c84');sk(c,2);for(let i=0;i<5;i++){const u=.12+i*.2,v=u*u;pl(c,[w*.545,y0+(h-y0)*v,w*(.545-.01*v),y0+(h-y0)*(v+.07)],0);sk(c,1+v*5,PAPER)}
  zeroSil(c,w*.2,h*.79,w*.13);zeroSil(c,w*.84,h*.74,w*.085,-1)},
 riesen(c,w,h,r){const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2c3b50');q.addColorStop(.7,'#76858d');q.addColorStop(1,PAPER);c.fillStyle=q;c.fillRect(0,0,w,h);ft(c,.12); // von unten gesehen: Kreuze aus Silber, je vier Streifen
  const B=(x,y,s)=>{c.save();c.translate(x,y);c.rotate(.5);for(const m of[-.62,-.3,.3,.62])for(let i=0;i<9;i++)br(c,[m*s,s*(.1+i*.42),m*s*(1+.02*i),s*(.1+(i+1)*.42)],s*(.05+i*.012),s*(.06+i*.012),`rgba(240,234,218,${.8*(1-i/9)})`,0);
   pl(c,[-1.12*s,.04*s,-1.1*s,-.05*s,-.1*s,-.16*s,.1*s,-.16*s,1.1*s,-.05*s,1.12*s,.04*s,.1*s,.1*s,-.1*s,.1*s],1);fl(c,'#e8e4d8');sk(c,1.6);crv(c,[-.09*s,-.5*s,0,-.72*s,.09*s,-.5*s,.085*s,.3*s,.03*s,.82*s,-.03*s,.82*s,-.085*s,.3*s],1);fl(c,'#e8e4d8');sk(c,1.6);pl(c,[-.36*s,.74*s,-.3*s,.64*s,.3*s,.64*s,.36*s,.74*s],1);fl(c,'#cfcabb');sk(c,1.3);
   for(const m of[-.62,-.3,.3,.62]){pl(c,[(m-.045)*s,-.24*s,(m+.045)*s,-.24*s,(m+.045)*s,.04*s,(m-.045)*s,.04*s],1);fl(c,'#8a9aa0');sk(c,1.1)}c.restore()};
  const s=Math.min(w,h)*.13;for(const[x,y,k]of[[.7,.14,1],[.42,.2,.92],[.86,.33,.92],[.2,.29,.8],[.6,.4,.86]])B(w*x,h*y,s*k);
  for(let i=0;i<13;i++){const x=w*(.05+r()*.9),y=h*(.7+r()*.2),z=w*(.012+r()*.014);for(let j=0;j<5;j++){c.beginPath();c.arc(x+(r()-.5)*z*2,y+(r()-.5)*z*1.5,z*(.6+r()*.5),0,TAU);fl(c,INK)}}
  c.beginPath();c.rect(0,h*.95,w,h*.05);fl(c,INK);for(let i=0;i<12;i++){pl(c,[w*i/12,h*.955,w*(i+.5)/12,h*(.915+r()*.02),w*(i+1)/12,h*.955],1);fl(c,INK)}},
 mundharmonika(c,w,h,r){c.fillStyle='#2c3b50';c.fillRect(0,0,w,h);for(let i=0;i<6;i++){c.beginPath();c.rect(0,h*i/6,w,h/6-3);fl(c,i%2?'#3a4a5e':'#354457');for(let j=0;j<3;j++){crv(c,[0,h*(i+.2+j*.26)/6,w*.5,h*(i+.2+j*.26)/6+(r()-.5)*8,w,h*(i+.2+j*.26)/6],0);sk(c,.8,'#1f2533')}} // auf einem karierten Tuch, auf den Stufen
  const k=Math.min(w/440,h/300);c.save();c.translate(w*.5,h*.54);c.rotate(-.13);c.scale(k,k);MU=k;crv(c,[-190,-70,-60,-94,110,-84,192,-66,186,60,70,86,-90,84,-186,70],1);fl(c,'#b9a98a');sk(c,2.4);for(let i=0;i<6;i++){crv(c,[-184+i*66,-78,-180+i*66,0,-186+i*66,78],0);sk(c,3,'#8f3a2c');crv(c,[-188,-62+i*26,0,-68+i*26,188,-58+i*26],0);sk(c,2,'#8f3a2c')}
  crv(c,[-148,50,0,60,152,48,150,28,-146,30],1);fl(c,'rgba(20,24,34,.45)');pl(c,[-146,-30,146,-30,146,36,-146,36],1);fl(c,'#4c3a2a');sk(c,3);for(let i=0;i<16;i++){pl(c,[-134+i*17,-7,-123+i*17,-7,-123+i*17,12,-134+i*17,12],1);fl(c,INK)}
  for(const s of[-1,1]){crv(c,[-150,s<0?-9:13,-152,s<0?-36:41,-120,s<0?-46:50,120,s<0?-46:50,152,s<0?-36:41,150,s<0?-9:13],0);c.closePath();fl(c,'#c4c4bc');sk(c,2.6);pl(c,[-124,s*38,60,s*38],0);sk(c,3,'#f2ead4');for(const x of[-138,138]){c.beginPath();c.arc(x,s<0?-26:31,4,0,TAU);fl(c,'#76685a');sk(c,1.2)}}
  for(const[x,y,m]of[[-60,-28,1],[-30,-30,-1],[4,-27,1]])br(c,[x-9*m,y-6,x+9*m,y+7],2.4,1.6,'#76685a',0);c.restore();MU=1},
 nagano(c,w,h,r){c.fillStyle='#b9bfc0';c.fillRect(0,0,w,h);gt(c,w,h*.5,.35,.05);const M=(y,a,f,o)=>{const p=[0,h*.62];for(let i=0;i<=9;i++)p.push(w*i/9,h*(y-(i%2?a:a*.35)*(.7+r()*.5)));p.push(w,h*.62);pl(c,p,1);fl(c,f);sk(c,2);for(let i=1;i<9;i+=2){const X=p[2+i*2],Y=p[3+i*2];for(let j=0;j<4;j++)br(c,[X+j*w*.008,Y+h*.012,X+w*(.01+j*.017),Y+h*(.05+r()*.04)],3,1,o,0)}}; // verschneites Tal, ein Hof, eine Spur
  M(.42,.24,PAPER,'#76858d');M(.52,.12,'#8a9aa0','#4c5d70');crv(c,[0,h*.56,w*.3,h*.52,w*.65,h*.57,w,h*.53,w,h*1.02,0,h*1.02],0);c.closePath();fl(c,PAPER);sk(c,2);for(let i=0;i<26;i++){const x=w*r(),y=h*(.55+r()*.03),s=h*(.03+r()*.03);pl(c,[x-s*.35,y,x,y-s*1.6,x+s*.35,y],1);fl(c,'#2c3b50')}
  const k=Math.min(w/440,h/420);c.save();c.translate(w*.7,h*.66);c.scale(k,k);MU=k;pl(c,[-62,0,-62,-34,62,-34,62,0],1);fl(c,'#76685a');sk(c,2.4);for(let i=0;i<5;i++){pl(c,[-50+i*25,-32,-50+i*25,0],0);sk(c,1.6)}pl(c,[-16,-28,10,-28,10,-2,-16,-2],1);fl(c,'#e2c078');sk(c,1.8);pl(c,[-3,-28,-3,-2],0);sk(c,1.4);crv(c,[-88,-28,-46,-92,0,-108,46,-92,88,-28,0,-36],1);fl(c,PAPER);sk(c,2.8);for(let i=0;i<7;i++){pl(c,[-74+i*24,-30,-74+i*24,-20-r()*4],0);sk(c,2)}crv(c,[20,-104,30,-136,18,-160,34,-190],0);sk(c,7,'rgba(76,93,112,.45)');c.restore();MU=1;
  const T=t=>[w*(.16+.5*t+.07*Math.sin(t*5)),h*(.98-.29*t)];for(let i=0;i<26;i++){const t=i/26*.42,[x,y]=T(t),s=(1-t)*w*.009;c.beginPath();c.ellipse(x+(i%2?s*1.4:-s*1.4),y,s,s*.6,.3,0,TAU);fl(c,'#76858d')}
  const[x,y]=T(.44),s=Math.min(w,h)*.032;br(c,[x-s*.4,y,x-s*.2,y-s*1.5],s*.5,s*.6,INK,0);br(c,[x+s*.5,y-s*.1,x+s*.2,y-s*1.5],s*.5,s*.6,INK,0);crv(c,[x-s*.85,y-s*1.1,x-s*.7,y-s*3,x,y-s*3.4,x+s*.7,y-s*3,x+s*.85,y-s*1.1],1);fl(c,'#2c3b50');sk(c,1.6);c.beginPath();c.arc(x,y-s*3.9,s*.62,0,TAU);fl(c,INK);pl(c,[x+s*.3,y-s*2.3,x+s*1.4,y-s*2.2,x+s*1.4,y-s*1.4,x+s*.3,y-s*1.4],1);fl(c,'#c9b38a');sk(c,1.4);
  for(let i=0;i<70;i++){c.beginPath();c.arc(r()*w,r()*h,1+r()*2,0,TAU);fl(c,PAPER)}},
 schirm(c,w,h,r){c.fillStyle='#b9bfc0';c.fillRect(0,0,w,h);gt(c,w,h*.7,.45,.05);c.beginPath();c.rect(0,h*.82,w,h*.18);fl(c,'#c9b38a');ft(c,.16);pl(c,[0,h*.82,w,h*.82],0);sk(c,2.2);const A=(x,y,a,l,t,n)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;br(c,[x,y,X,Y],t,t*.6,INK,0);if(n>0)for(const q of[-.55,.1+r()*.2,.65])A(X,Y,a+q+(r()-.5)*.25,l*(.6+r()*.16),t*.56,n-1)}; // Fallschirm im kahlen Baum
  A(w*.5,h*.88,-1.55,h*.24,w*.05,4);const x=w*.56,y=h*.3,s=Math.min(w*.3,h*.22);crv(c,[x-s*1.2,y+s*.5,x-s*.9,y-s*.35,x-s*.1,y-s*.7,x+s*.8,y-s*.35,x+s*1.15,y+s*.7,x+s*.7,y+s*.36,x+s*.3,y+s*.72,x-s*.1,y+s*.34,x-s*.6,y+s*.76],1);fl(c,PAPER);sk(c,2.6);for(const q of[-.55,-.1,.35,.75]){crv(c,[x-s*.1,y-s*.68,x+s*q*.8,y-s*.2,x+s*q,y+s*.45],0);sk(c,1.3)}
  const X=x+s*.02,Y=h*.66,z=Math.min(w,h)*.035;for(const q of[-.6,-.1,.3,.7]){pl(c,[x+s*q,y+s*.5,X,Y-z*2.6],0);sk(c,1)}crv(c,[X-z*.8,Y,X-z*.7,Y-z*2,X,Y-z*2.5,X+z*.7,Y-z*2,X+z*.8,Y],1);fl(c,'#76685a');sk(c,1.6);c.beginPath();c.arc(X,Y-z*3,z*.65,0,TAU);fl(c,INK);br(c,[X-z*.4,Y,X-z*.6,Y+z*2],z*.6,z*.5,INK,0);br(c,[X+z*.4,Y,X+z*.7,Y+z*1.9],z*.6,z*.5,INK,0);
  for(const[q,m]of[[.14,1],[.26,1],[.84,-1]]){const a=w*q,b=h*.92;crv(c,[a-z,b,a-z*.8,b-z*2.8,a,b-z*3.4,a+z*.8,b-z*2.8,a+z,b],1);fl(c,'#2c3b50');sk(c,1.6);pl(c,[a-z*1.6,b-z*3.5,a,b-z*5,a+z*1.6,b-z*3.5],1);fl(c,'#c9b38a');sk(c,1.6);br(c,[a+z*m*.9,b-z*.4,a+z*m*2.4,b-z*6],2.4,2,INK,0);for(const u of[-.5,0,.5])br(c,[a+z*m*2.4+z*u,b-z*5.9,a+z*m*2.6+z*u,b-z*7.2],1.8,1.2,INK,0)}},
};
/* Effekte: Konzentrationslinien, Speedlines */
function fokus(c,w,h,r,x=w/2,y=h/2){const R=Math.hypot(w,h);for(let i=0;i<110;i++){const a=r()*TAU,d=.32+r()*.25,w2=.006+r()*.01;pl(c,[x+Math.cos(a-w2)*R,y+Math.sin(a-w2)*R,x+Math.cos(a)*R*d*.5,y+Math.sin(a)*R*d*.5,x+Math.cos(a+w2)*R,y+Math.sin(a+w2)*R],1);fl(c,INK)}}
function linien(c,w,h,r,a=0){c.save();c.translate(w/2,h/2);c.rotate(a);const R=Math.hypot(w,h)/2;for(let i=0;i<60;i++){const y=(r()-.5)*2*R,x=(r()-.5)*R,l=R*(.4+r());pl(c,[x-l,y,x+l,y],0);sk(c,.6+r()*1.6)}c.restore()}
/* ---------- Flugzeuge in Tusche: 3D-Modell des Spiels, im Worker gerendert und gerastert (inkify in 01-sprites3d.js) ---------- */
const MPL={zero:'a6m2',val:'d3a2',betty:'g4m1',f4u:'f4u',f4f:'f4f',p38:'p38',b25:'b25@2',f6f:'f6f@2',tbf:'tbf@2',sb2c:'sb2c@2',zero52:'a6m5',tenzan:'b6n2b',suisei:'d4y1',f6n:'f6f17',b29:'b29',raiden:'j2m3',f4ud:'f4ud',gekko:'j1n1sa'},MPOSE={steigt:{yaw:-.55,roll:-1.05,s:15},kurve:{yaw:.9,roll:-.7,s:15},oben:{yaw:-.25,roll:-.25,s:15},front:{yaw:1.57,roll:-1.1,s:17},nah:{yaw:-.4,roll:-.9,s:28}};
function mgKey(t,p){const k='mg_'+t+'_'+p;if(typeof ARTS!=='undefined'&&!ARTS[k]){const q=MPOSE[p]||MPOSE.steigt;ARTS[k]={id:MPL[t],s:q.s,yaw:q.yaw,roll:q.roll,ink:1,later:1}}return k}
function planeShot(c,w,h,r,t,o,pn){const pose=o.toks.find(x=>MPOSE[x])||'steigt',k=mgKey(t,pose),img=S[k];
 if(o.toks.includes('abend'))BG.abend(c,w,h,r);else if(o.toks.includes('nacht'))BG.nacht(c,w,h,r);else BG.himmel(c,w,h,r);
 if(!o.toks.includes('ruhig'))linien(c,w,h,r,pose==='steigt'?-.5:pose==='kurve'?.4:-.2);
 const n=o.toks.includes('formation')?3:1;
 for(let i=0;i<n;i++){const q=n>1?[[.5,.42,1],[.24,.68,.62],[.8,.7,.55]][i]:[.5,.5,1];
  if(img&&img.ink){const sc=Math.min(w*.86/(img.width/img.k),h*.86/(img.height/img.k))*q[2],iw=img.width/img.k*sc,ih=img.height/img.k*sc;c.drawImage(img,w*q[0]-iw/2,h*q[1]-ih/2,iw,ih)}
  else{pn.need=k;zeroSil(c,w*q[0],h*q[1],w*.3*q[2])}}
 if(o.toks.includes('brennt')){for(let i=0;i<16;i++){c.beginPath();c.arc(w*.5-i*w*.04,h*.55+i*h*.03,8+i*2.5,0,TAU);fl(c,PAPER);ft(c,.5);sk(c,1)}c.beginPath();c.ellipse(w*.52,h*.52,18,10,.4,0,TAU);fl(c,AKA)}}
/* ---------- Seitenlayouts in Einheitskoordinaten (Vierecke im Uhrzeigersinn) ---------- */
const R4=(x0,y0,x1,y1)=>[x0,y0,x1,y0,x1,y1,x0,y1];
const LAY={'1':[R4(0,0,1,1)],'2':[R4(0,0,1,.5),R4(0,.5,1,1)],'3':[R4(0,0,1,.33),R4(0,.33,1,.66),R4(0,.66,1,1)],'2v':[R4(0,0,.5,1),R4(.5,0,1,1)],
 '1-2':[R4(0,0,1,.55),R4(0,.55,.5,1),R4(.5,.55,1,1)],'2-1':[R4(0,0,.5,.45),R4(.5,0,1,.45),R4(0,.45,1,1)],'4':[R4(0,0,.5,.5),R4(.5,0,1,.5),R4(0,.5,.5,1),R4(.5,.5,1,1)],
 's3':[[0,0,1,0,1,.28,0,.38],[0,.38,1,.28,1,.66,0,.72],[0,.72,1,.66,1,1,0,1]],'s2':[[0,0,1,0,1,.42,0,.58],[0,.58,1,.42,1,1,0,1]],
 'w3':[R4(0,0,1,.24),R4(0,.24,1,.76),R4(0,.76,1,1)],'1-3':[R4(0,0,1,.5),R4(0,.5,.34,1),R4(.34,.5,.67,1),R4(.67,.5,1,1)]};
/* Polygon nach innen versetzen (konvex) */
function inset(a,d){const n=a.length/2,o=[];let ar=0;for(let i=0;i<n;i++){const j=(i+1)%n;ar+=a[i*2]*a[j*2+1]-a[j*2]*a[i*2+1]}const sg=ar>0?1:-1,L=[];
 for(let i=0;i<n;i++){const j=(i+1)%n,dx=a[j*2]-a[i*2],dy=a[j*2+1]-a[i*2+1],l=Math.hypot(dx,dy)||1,nx=-dy/l*sg,ny=dx/l*sg;L.push([a[i*2]+nx*d,a[i*2+1]+ny*d,dx,dy])}
 for(let i=0;i<n;i++){const A=L[(i+n-1)%n],B2=L[i],den=A[2]*B2[3]-A[3]*B2[2];if(Math.abs(den)<1e-6){o.push(B2[0],B2[1]);continue}const t=((B2[0]-A[0])*B2[3]-(B2[1]-A[1])*B2[2])/den;o.push(A[0]+A[2]*t,A[1]+A[3]*t)}return o}
/* ---------- Drehbuch: Text-DSL (siehe 02-story.js) wird in Befehle übersetzt ---------- */
const MCACHE={};
function mComp(id){if(MCACHE[id])return MCACHE[id];const src=SCENES[id];if(src==null)throw new Error('Szene fehlt: '+id);const ops=[],lab={};let ch=null;
 for(let raw of src.split('\n')){let s=raw.trim();if(!s||s[0]==='#')continue;let c=null;const m=s.match(/^\{if ([^}]+)\}\s*(.*)$/);if(m){c=m[1];s=m[2]}
  if(s[0]!=='?')ch=null;
  if(s[0]==='='){const t=s.slice(1).trim().split(/\s+/);ops.push({k:'page',lay:t[0]||'1',dark:t.includes('dunkel'),c})}
  else if(s[0]==='['){const t=s.slice(1,s.indexOf(']')).trim().split(/\s+/);ops.push({k:'pan',toks:t,c})}
  else if(s[0]==='>')ops.push({k:'say',ty:'narr',t:s.slice(1).trim(),c});
  else if(s.startsWith('!!'))ops.push({k:'say',ty:'sfx',red:1,t:s.slice(2).trim(),c});
  else if(s[0]==='!')ops.push({k:'say',ty:'sfx',t:s.slice(1).trim(),c});
  else if(s[0]==='?'){const q=s.slice(1).match(/^(.*?)(?:->\s*(\S+))?\s*(\{[^}]*\})?$/),opt={t:q[1].trim(),to:q[2],e:q[3]?q[3].slice(1,-1):'',c};if(!ch){ch={k:'choice',o:[]};ops.push(ch)}ch.o.push(opt)}
  else if(s[0]===':')lab[s.slice(1).trim()]=ops.length;
  else if(s.startsWith('->'))ops.push({k:'jump',to:s.slice(2).trim(),c});
  else if(s[0]==='{')ops.push({k:'eff',e:s.slice(1,-1),c});
  else if(s[0]==='@'){const[a,b]=s.slice(1).split(/\s+/);ops.push({k:a,id:b,c})}
  else{const q=s.match(/^([a-zäöüō]+)(?:\s*\((funk|denkt|ruft)\))?:\s*(.*)$/i);if(!q)throw new Error(id+': unverständliche Zeile: '+s);ops.push({k:'say',ty:q[2]||'sp',w:q[1],t:q[3],c})}}
 return MCACHE[id]={ops,lab}}
/* Bedingungen und Werte: m1=win, koji>=2, !code, code; mehrere mit & */
const SF=()=>SAVE.sto.f;
function mCond(c){if(!c)return true;return c.split('&').every(t=>{t=t.trim();const m=t.match(/^(!?)([\wäöü]+)\s*(>=|<=|!=|=|>|<)?\s*([\w-]*)$/);if(!m)return false;const v=m[2]==='dunkel'?dunkel(SF()):SF()[m[2]];
 if(!m[3])return m[1]?!v:!!v;const n=+m[4],x=isNaN(n)?m[4]:n,y=isNaN(n)?v:(+v||0);return m[3]==='='?y===x:m[3]==='!='?y!==x:m[3]==='>='?y>=x:m[3]==='<='?y<=x:m[3]==='>'?y>x:y<x})}
function mEff(e){for(let t of(e||'').split(',')){t=t.trim();if(!t)continue;let m=t.match(/^set\s+([\wäöü]+)(?:=(\S+))?$/);if(m){SF()[m[1]]=m[2]??1;continue}m=t.match(/^([\wäöü]+)([+-])(\d+)$/);if(m){SF()[m[1]]=(+SF()[m[1]]||0)+(m[2]==='+'?1:-1)*m[3];continue}m=t.match(/^([\wäöü]+)=(-?\d+)$/);if(m)SF()[m[1]]=+m[2]}}
/* ---------- Ablauf ---------- */
let MG=null;
function story(id){const S0=SAVE.sto;S0.at='s:'+id;S0.snap={f:{...S0.f},n:S0.log.length};store();MG={id,...mComp(id),pc:0,page:null,prev:null,ch:null,wait:0,t:0,ff:0};st='manga';en=[];eb=[];pb=[];drag=null;if(P)P.cf=0;mPrefetch(id);mRun()}
/* Weiter nach einem Neustart: Werte auf den Stand vom Szenenanfang zurücksetzen */
function resume(){const S0=SAVE.sto;if(!S0.at)return newCampaign();const E0=endeAt();if(E0){if(E0.next)story(E0.next);else openLog();return}if(S0.snap){S0.f={...S0.snap.f};S0.log.length=S0.snap.n}if(S0.at.startsWith('m:'))mCard(S0.at.slice(2));else story(S0.at.slice(2))}
function newCampaign(){SAVE.sto={at:null,f:{},log:[]};store();story('prolog')}
function mPrefetch(id){if(typeof needArt!=='function')return;for(const o of mComp(id).ops)if(o.k==='pan'&&MPL[o.toks[0]]){const p=o.toks.find(x=>MPOSE[x])||'steigt';needArt(mgKey(o.toks[0],p),true)}}
function mRun(){const M=MG;
 while(M.pc<M.ops.length){const o=M.ops[M.pc++];if(!mCond(o.c))continue;
  if(o.k==='page'){mPage(o);continue}
  if(o.k==='pan'){mPanel(o);const nx=M.ops[M.pc];if(nx&&(nx.k==='say'||nx.k==='choice')&&mCond(nx.c))continue;M.wait=1;if(M.ff)continue;return}
  if(o.k==='say'){mSay(o);M.wait=1;if(M.ff)continue;return}
  if(o.k==='choice'){const opts=o.o.filter(q=>mCond(q.c));if(!opts.length)continue;M.ch={o:opts,t:0};M.ff=0;return}
  if(o.k==='jump'){if(!(o.to in M.lab))throw new Error(M.id+': Marke fehlt: '+o.to);M.pc=M.lab[o.to];continue}
  if(o.k==='eff'){mEff(o.e);continue}
  if(o.k==='mission'){mCard(o.id);return}
  if(o.k==='scene'){story(o.id);return}
  if(o.k==='ende'){mEnd(o.id);return}}
 openLog()}
function mTap(x,y){const M=MG;if(!M)return;if(x>W-160&&y<52-XT+SAT){M.ff=1;mRun();return}
 if(M.ch){const opts=M.ch.o,y0=chY(opts.length);opts.forEach((q,i)=>{const by=y0+i*66;if(y>=by&&y<by+58&&M.ch){M.ch=null;snd('tok');mEff(q.e);SAVE.sto.log.push({c:q.t});if(q.to){if(!(q.to in M.lab))throw new Error(M.id+': Marke fehlt: '+q.to);M.pc=M.lab[q.to]}mRun()}});return}
 if(M.card){const id=M.card;M.card=null;snd('klack');startMissionId(id);return}
 if(M.endp){resume();return}
 mRun()}
function mPage(o){const M=MG;if(M.page&&M.page.panels.length){M.prev={pg:M.page,t:0};snd('blatt',{rj:.1})}pgFit();const polys=(LAY[o.lay]||LAY['1']).map(a=>inset(a.map((v,i)=>i%2?PGY+v*PGH:PGX+v*PGW),5));M.page={lay:o.lay,dark:o.dark,polys,panels:[],t:0}}
function mPanel(o){const M=MG;if(!M.page||M.page.panels.length>=M.page.polys.length)mPage({lay:'1'});const pg=M.page,poly=pg.polys[pg.panels.length];
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<poly.length;i+=2){x0=Math.min(x0,poly[i]);x1=Math.max(x1,poly[i]);y0=Math.min(y0,poly[i+1]);y1=Math.max(y1,poly[i+1])}
 const p={o,poly,bb:[x0,y0,x1-x0,y1-y0],bs:[],t:0,seed:7+M.pc*131+pg.panels.length*17};mDraw(p);pg.panels.push(p);if(typeof tonPanel==='function')tonPanel(o.toks)}
/* Panelbild zeichnen und zwischenspeichern; Platz für Sprechblasen merken */
function mDraw(p){const[x0,y0,w,h]=p.bb,q=document.createElement('canvas');q.width=Math.ceil(w*DPR);q.height=Math.ceil(h*DPR);const c=q.getContext('2d');p.cv=q;p.need=null;if(!c||!c.setTransform)return;c._b=[DPR];mB(c);
 const t=p.o.toks,r=SR(p.seed),who=CH[t[0]]&&t[0]!=='funk'?t[0]:null;c.save();pl(c,p.poly.map((v,i)=>i%2?v-y0:v-x0),1);c.clip();
 const bgk=t.find(k=>BG[k]&&k!==t[0]),col=t.find(k=>k[0]==='#');
 if(who){const h0=who==='koji'&&SF().kojiheim?{...CH.koji,brand:1}:CH[who],fr=t.find(k=>['nah','augen','halb','profil','rücken','cockpit'].includes(k))||'nah',ex=t.find(k=>EXB[k])||'ruhig',side=t.includes('links')?-1:t.includes('rechts')?1:h0.side,sch=t.includes('schatten');
  if(bgk)BG[bgk](c,w,h,r,{col});else{c.fillStyle=PAPER;c.fillRect(0,0,w,h);if(fr!=='augen')gt(c,w,h,t.includes('dunkel')?.7:.12,t.includes('dunkel')?.45:.0)}
  if(t.includes('fokus'))fokus(c,w,h,r,w*(.5+side*.2),h*.42);if(t.includes('linien'))linien(c,w,h,r,.3);
  const helm=fr==='cockpit'||t.includes('haube'),fl2=t.includes('spiegel')?-1:1;let hx,hy,s;
  if(fr==='augen'){s=w*.62;hx=w/2;hy=h*.5;head(c,h0,{x:hx,y:hy,s,ex,sch,helm,brille:t.includes('brille'),fl:fl2});p.free=[x0,y0,w,h*.22];p.head=null}
  else if(fr==='profil'){s=Math.min(w*.2,h*.25);hx=w*(.5+side*.2);hy=h*.45;profile(c,h0,{x:hx,y:hy,s,fl:-side,silh:t.includes('silh')||bgk==='abend'||bgk==='sumida',helm});p.free=side<0?[x0+w*.52,y0,w*.48,h]:[x0,y0,w*.48,h];p.head=[x0+hx+side*-.6*s,y0+hy]}
  else if(fr==='rücken'){s=Math.min(w*.2,h*.22);hx=w*(.5+side*.2);hy=h*.5;back(c,h0,{x:hx,y:hy,s,helm});p.free=side<0?[x0+w*.5,y0,w*.5,h]:[x0,y0,w*.5,h];p.head=[x0+hx,y0+hy-s]}
  else{const nar=w<280;s=fr==='halb'?nar?Math.min(w*.21,h*.135):Math.min(w*.12,h*.14):nar?Math.min(w*.3,h*.17):Math.min(w*.2,h*.24);hx=nar?w*.5:w*(.5+side*(fr==='halb'?.25:.22));hy=nar?h*.66:fr==='halb'?h*.32:h*.42;
   if(fr==='cockpit'){if(!bgk)BG.himmel(c,w,h,r)}
   head(c,h0,{x:hx,y:hy,s,ex,sch,helm,brille:t.includes('brille'),fl:fl2});
   if(fr==='cockpit'){for(const[a,b,d,e]of[[0,h*.12,w,h*.02],[w*.1,0,w*.02,h],[w*.9,0,w*.98,h]]){pl(c,[a,b,d,e],0);sk(c,7)}}
   p.free=nar?[x0,y0,w,h*.4]:side<0?[x0+w*.5,y0,w*.5,h]:[x0,y0,w*.5,h];p.head=[x0+hx,y0+hy+.5*s]}}
 else if(MPL[t[0]])planeShot(c,w,h,r,t[0],{toks:t},p);
 else{(BG[t[0]]||BG.weiss)(c,w,h,r,{col,nacht:t.includes('nacht'),abend:t.includes('abend'),strich:t.includes('strich'),liste:t.includes('liste')});p.free=t[0]==='schwarz'?[x0+w*.08,y0+h*.3,w*.84,h*.6]:[x0,y0,w,t[0]==='brief'?h:h*.62]}
 if(!who&&!MPL[t[0]]&&t.includes('fokus'))fokus(c,w,h,r);
 if(t.includes('regen')){for(let i=0;i<90;i++){const x=r()*w,y=r()*h;pl(c,[x,y,x-5,y+20],0);sk(c,.7)}}
 if(MPL[t[0]])p.free=[x0,y0,w,h*.4];
 c.restore();p.by=0;p.letter=t[0]==='brief';p.dark=t[0]==='schwarz'}
/* ---------- Sprechblasen ---------- */
const MFONT='600 15px system-ui,sans-serif',NFONT='italic 15px Georgia,serif',LFONT='italic 17px Georgia,serif';
function mSay(o){if(o.ty==='sfx'&&typeof tonLaut==='function')tonLaut(o.t);const M=MG,pg=M.page;if(!pg||!pg.panels.length)mPanel({toks:['weiss']});const p=pg.panels[pg.panels.length-1],[fx,fy,fw,fh]=p.free||p.bb;
 if(o.ty==='sfx'){p.bs.push({o,x:fx+fw*.55,y:fy+fh*.45,t:0});return}
 g.font=o.ty==='narr'?(p.letter||p.dark?LFONT:NFONT):MFONT;const maxw=p.dark?fw:p.letter?fw*.72:Math.min(fw-16,o.ty==='narr'?fw-16:236),lines=wrap(o.t,maxw-(o.ty==='narr'?16:26)),lh=p.letter||p.dark?27:19;
 const bw=Math.min(maxw,Math.max(...lines.map(l=>g.measureText(l).width))+(o.ty==='narr'?18:34)),bh=lines.length*lh+(o.ty==='narr'?14:22),tag=o.w&&p.o.toks[0]!==o.w;
 let bx,by;if(p.dark&&o.ty==='narr'){bx=fx;by=fy+p.by;p.by+=bh+12}else if(p.letter){bx=fx+fw*.12;by=fy+fh*.2+p.by;p.by+=bh+4}else{by=fy+8+p.by+(tag?14:0);bx=o.ty==='narr'?fx+8:fx+(fw-bw)/2+((p.bs.length%2)?10:-10);p.by+=bh+10+(tag?14:0)+(o.ty==='narr'?0:bh*.16)}
 {const ov=o.ty==='narr'?6:8+bw*.07;bx=cl2(bx,p.bb[0]+ov,Math.max(p.bb[0]+ov,p.bb[0]+p.bb[2]-bw-ov));if(o.ty!=='narr'&&!p.bs.length)by+=bh*.1}by=Math.min(by,p.bb[1]+p.bb[3]-bh-6);p.bs.push({o,x:bx,y:by,w:bw,h:bh,lines,lh,tag,t:0})}
function bubble(b,p,a){const o=b.o;if(o.ty==='sfx'){g.save();g.globalAlpha*=a;g.translate(b.x,b.y);g.rotate(-.18);g.scale(.8+.2*a,.8+.2*a);g.font='900 54px system-ui,sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle=PAPER;g.strokeText(o.t,0,0);g.fillStyle=o.red?AKA:INK;g.fillText(o.t,0,0);g.restore();return}
 const{x,y,w,h}=b,cx=x+w/2,cy=y+h/2;g.save();g.globalAlpha*=a;const sc=.92+.08*a;g.translate(cx,cy);g.scale(sc,sc);g.translate(-cx,-cy);
 if(o.ty==='narr'&&p.dark){g.font=LFONT;g.fillStyle=PAPER;g.textAlign='center';b.lines.forEach((l,i)=>g.fillText(l,p.bb[0]+p.bb[2]/2,y+b.lh*(i+.78)));g.restore();return}
 if(o.ty==='narr'){if(!p.letter){g.fillStyle=PAPER;g.strokeStyle=INK;g.lineWidth=2;g.fillRect(x,y,w,h);g.strokeRect(x,y,w,h)}g.font=p.letter?LFONT:NFONT;g.fillStyle=p.letter?'#2a221b':INK;g.textAlign='left';b.lines.forEach((l,i)=>g.fillText(l,x+(p.letter?0:9),y+(p.letter?0:7)+b.lh*(i+.78)));g.restore();return}
 const hd=p.head&&!b.tag?p.head:null;g.fillStyle=PAPER;g.strokeStyle=INK;g.lineWidth=2.2;g.beginPath();
 if(o.ty==='ruft'){const n=22;for(let i=0;i<n;i++){const t=i/n*TAU,rr2=i%2?1:1.16;g.lineTo(cx+Math.cos(t)*w*.56*rr2,cy+Math.sin(t)*h*.62*rr2)}g.closePath()}
 else if(o.ty==='funk'){const n=26;for(let i=0;i<=n;i++){const t=i/n,j=i%2?3:-3;g.lineTo(x+t*w,y+j)}for(let i=0;i<=n/3;i++)g.lineTo(x+w+(i%2?3:-3),y+i/(n/3)*h);for(let i=0;i<=n;i++)g.lineTo(x+w-i/n*w,y+h+(i%2?3:-3));g.closePath()}
 else if(o.ty==='denkt'){for(let i=0;i<14;i++){const t=i/14*TAU;g.moveTo(cx+Math.cos(t)*w*.5+h*.28,cy+Math.sin(t)*h*.5);g.arc(cx+Math.cos(t)*w*.5,cy+Math.sin(t)*h*.5,h*.28,0,TAU)}g.ellipse(cx,cy,w*.5,h*.5,0,0,TAU)}
 else g.ellipse(cx,cy,w*.56,h*.62,0,0,TAU);
 g.fill();if(o.ty==='denkt'){g.stroke();g.beginPath();g.ellipse(cx,cy,w*.5,h*.5,0,0,TAU);g.fill()}else g.stroke();
 if(hd&&o.ty!=='denkt'){const tx=hd[0],ty=hd[1],ang2=Math.atan2(ty-cy,tx-cx),bx2=cx+Math.cos(ang2)*w*.45,by2=cy+Math.sin(ang2)*h*.5,ex2=bx2+Math.cos(ang2)*Math.min(46,Math.hypot(tx-bx2,ty-by2)*.6),ey2=by2+Math.sin(ang2)*Math.min(46,Math.hypot(tx-bx2,ty-by2)*.6),nx=-Math.sin(ang2)*7,ny=Math.cos(ang2)*7;
  g.beginPath();g.moveTo(bx2+nx,by2+ny);g.lineTo(ex2,ey2);g.lineTo(bx2-nx,by2-ny);g.fill();g.beginPath();g.moveTo(bx2+nx,by2+ny);g.lineTo(ex2,ey2);g.lineTo(bx2-nx,by2-ny);g.stroke()}
 else if(hd&&o.ty==='denkt'){for(let i=1;i<=2;i++){const k=i/3;g.beginPath();g.arc(cx+(hd[0]-cx)*k*.7,y+h+(hd[1]-y-h)*k*.5+4,5-i*1.5,0,TAU);g.fill();g.stroke()}}
 if(b.tag){g.font='800 11px system-ui,sans-serif';g.fillStyle=o.ty==='funk'?AKA:INK;g.textAlign='left';if(o.ty!=='funk'){g.strokeStyle=PAPER;g.lineWidth=3.5;g.lineJoin='round';g.strokeText(((CH[o.w]||{}).n||o.w).toUpperCase(),x+4,y-6)}g.fillText((o.ty==='funk'?'FUNK · ':'')+((CH[o.w]||{}).n||o.w).toUpperCase(),x+4,y-6)}
 g.font=o.ty==='ruft'?'800 16px system-ui,sans-serif':MFONT;g.fillStyle=INK;g.textAlign='center';b.lines.forEach((l,i)=>g.fillText(l,cx,y+11+b.lh*(i+.72)));g.restore()}
/* ---------- Zeichnen der Seite ---------- */
let MPAPER=null;
function paperBg(){if(MPAPER!==null)return MPAPER;const q=document.createElement('canvas');q.width=W;q.height=H;const x=q.getContext('2d');if(x&&x.fillRect){x.fillStyle=PAPER;x.fillRect(0,0,W,H);const S2=MSTYLES[MST],r0=SR(5);
  if(S2.grain)for(let y=0;y<H;y+=3){x.fillStyle=`rgba(80,60,30,${.04+r0()*.05})`;x.fillRect(0,y+r0()*2,W,1)} // Holzmaserung
  if(S2.fib)for(let i=0;i<900;i++){x.strokeStyle=`rgba(90,70,40,${r0()*.12})`;x.lineWidth=.6;x.beginPath();const a=r0()*W,b=r0()*H;x.moveTo(a,b);x.lineTo(a+(r0()-.5)*30,b+(r0()-.5)*30);x.stroke()} // Papierfasern
 const r=SR(3);for(let i=0;i<5000;i++){x.fillStyle=`rgba(90,70,40,${r()*.06})`;x.fillRect(r()*W,r()*H,1+r()*2,1)}}return MPAPER=q}
function drawPage(pg,al2,dx){g.save();g.globalAlpha=al2;g.translate(dx,0);if(pg.dark){g.fillStyle=INK;g.fillRect(0,PGY-6,W,H+XB-PGY+6)}
 for(const p of pg.panels){const a=Math.min(1,p.t/.28);if(p.need&&S[p.need]&&S[p.need].ink)mDraw(p);g.globalAlpha=al2*a;const[x,y,w,h]=p.bb;g.drawImage(p.cv,x,y+(1-a)*10,w,h);g.globalAlpha=al2;pl(g,p.poly,1);const S2=MSTYLES[MST];g.lineWidth=S2.bw;g.strokeStyle=pg.dark?PAPER:INK;g.stroke();if(S2.tone==='wash'){g.save();g.translate(1.5,1);g.globalAlpha=al2*.45;g.lineWidth=1.5;g.stroke();g.restore()}
  for(const b of p.bs)bubble(b,p,Math.min(1,b.t/.16))}g.restore()}
function mangaR(dt){const M=MG;if(!M)return;M.t+=dt;g.drawImage(paperBg(),0,-XT,W,VH());if(M.page)M.page.panels.forEach(p=>{p.t+=dt;p.bs.forEach(b=>b.t+=dt)});
 if(M.prev){M.prev.t+=dt;const k=Math.min(1,M.prev.t/.35);drawPage(M.prev.pg,1-k,-k*60);if(M.page)drawPage(M.page,k,(1-k)*60);if(k>=1)M.prev=null}else if(M.page)drawPage(M.page,1,0);
 if(M.card||M.endp)cardPage(M);
 g.save();g.translate(0,SAT-XT);g.fillStyle=INK;g.fillRect(0,-SAT-1,W,53+SAT);T(M.card?'':(LEVELS.find(L=>L.after===M.id||L.before===M.id)||{}).name||'',16,33,14,'#9a8a6a');
 if(!M.card&&!M.endp){g.strokeStyle='rgba(235,229,214,.6)';g.lineWidth=1.2;g.beginPath();g.roundRect(W-150,10,136,32,6);g.stroke();T(M.ch?'Entscheidung':'Weiter ▸▸',W-82,31,13,'#ebe5d6','center')}g.restore();
 if(M.ch){M.ch.t+=dt;const a=Math.min(1,M.ch.t/.25),opts=M.ch.o,y0=chY(opts.length);const q=g.createLinearGradient(0,y0-140,0,H+XB);q.addColorStop(0,'rgba(21,19,17,0)');q.addColorStop(.35,'rgba(21,19,17,.88)');q.addColorStop(1,'rgba(21,19,17,.96)');g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,y0-140,W,H+XB-y0+140);
  T('WAS TUST DU?',W/2,y0-24,15,'#c9a56a','center');opts.forEach((o,i)=>{const by=y0+i*66+(1-a)*20;g.save();g.translate(W/2,by+29);g.rotate((i%2?.008:-.008));g.fillStyle=PAPER;g.strokeStyle=INK;g.lineWidth=3;g.fillRect(-214,-29,428,58);g.strokeRect(-214,-29,428,58);g.fillStyle=AKA;g.fillRect(-214,-29,8,58);g.font='600 16px system-ui,sans-serif';g.fillStyle=INK;g.textAlign='left';const l=wrap(o.t,380);l.slice(0,2).forEach((s,j)=>g.fillText(s,-196,(l.length>1?-6:6)+j*20));g.restore()});g.globalAlpha=1}
 else if(M.wait&&!M.card&&!M.endp&&((M.t*2|0)%2))T('▸',W-22,H+XB-SAB-14,16,M.page&&M.page.dark?PAPER:INK,'right')}
/* Titelseite einer Mission (Kapitelanfang) und Ende eines Aktes */
function mCard(id){const i=LEVELS.findIndex(L=>L.id===id);SAVE.sto.at='m:'+id;SAVE.sto.snap={f:{...SAVE.sto.f},n:SAVE.sto.log.length};store();if(!MG)MG={id:'',ops:[],lab:{},pc:0,page:null,t:0};MG.prev=MG.page?{pg:MG.page,t:0}:null;MG.page=null;MG.ch=null;MG.card=id;MG.cardT=0;st='manga';if(i>=0){lvl=i;terPrefetch(i);prefM(i)}}
/* Schlussseiten: t Titel, s Untertitel, ls Zeilen je nach Stand der Geschichte, fuss Hinweis, next = Szene, mit der es weitergeht (fehlt: hier endet die Geschichte bisher) */
const ENDEN={akt1:{t:'ENDE VON AKT I',s:'Weißer Reiher',fuss:'Weiter mit Akt II · 1944',next:'m6_vor',ls:f=>[f.kojiheim?'Kōji ist verwundet in Tokio, bei Akane.':'Kōji fährt mit dir nach Hause.',f.hiranolebt?'Hirano lebt. Er hinkt, und er flucht.':f.hiranotot?'Hiranos Notizbuch liegt in deiner Tasche.':'',f.code?'Der Stab hält dich für einen Lügner.':f.kojiluege?'Kōji hat für euch gelogen.':'Du hast die Schuld auf dich genommen.',f.briefwahr?'Akane weiß, wie es hier wirklich ist.':'Akane glaubt an den grünen Abendhimmel.',(f.ruf|0)>0?'Dein Ruf in der Gruppe ist gut.':(f.ruf|0)<0?'Man zählt dich zu den Glücklosen.':'Man spricht nicht über dich.']},
 m6:{t:'KIRSCHBLÜTEN',s:'Frühling 1944',fuss:'Weiter mit Mission 7 · 19. Juni 1944',next:'m7_vor',ls:f=>[f.verlobt?'Akane hat Ja gesagt. Fragen sollst du noch einmal.':'Akane kennt die Frage. Sie wartet auf dich.','Um deinen Hals hängt ein roter Faden.',f.kojifrage?'Zwischen dir und Kōji ist alles gesagt.':'Zwischen dir und Kōji liegt etwas Ungesagtes.',f.notizbuch?'Hiranos Notizbuch fährt mit.':'Hirano sitzt in Yokohama und lässt sich ausschimpfen.',f.m6_n1?'Shō hat gelernt, dass Mut nicht reicht. Vielleicht.':'Shō glaubt, dass Mut reicht.']},
 m7:{t:'ÜBER DEN WOLKEN',s:'19. Juni 1944',fuss:'Weiter mit Mission 8 · 25. Oktober 1944',next:'m8_vor',ls:f=>['Einunddreißig von hundertachtundzwanzig.',f.m7_n1?'Arai lebt. Er lernt jetzt schwimmen.':'Arais Schuhe stehen noch in Kure.',f.m7_17==='ren'?'Du hattest noch Patronen. Er weiß es.':f.m7_17==='er'?'Er hätte nur abdrücken müssen.':'Die Siebzehn war leer. Du auch.',f.hand?'Akane kennt die Hand über den Wolken.':'Von der Hand über den Wolken weiß niemand.']},
 m8:{t:'GÖTTLICHER WIND',s:'25. Oktober 1944',fuss:'Weiter mit Mission 9 · 15. Dezember 1944',next:'m9_vor',ls:f=>['Fünf gestartet.',f.m8_n1?f.m7_n1?'Arai ist umgekehrt. Er lebt.':'Hayase ist umgekehrt. Er lebt.':'Keiner zurück.',f.motorluege?'Im Protokoll steht, sein Motor habe ausgesetzt.':f.motorschweigen?'Im Protokoll steht nichts von dir.':'',f.berichtwahr?'Dein Bericht liegt in Ōtakas Schublade.':'Dein Bericht wird vorgelesen.',f.m7_n1||!f.m8_n1?'Du hast noch einen Ball, der dir nicht gehört.':'Du hast einen Ball, mit dem niemand mehr wirft.','Ein Brief liegt im Spind, ohne Adresse.'].filter(x=>x)},
 m9:{t:'ENDE VON AKT II',s:'Die Liste',fuss:'Weiter mit Akt III · 27. Dezember 1944',next:'m10_vor',ls:f=>['Vier gestartet. Einer zurück.',f.dannleb?'Du hast Kōji gesagt, er soll leben.':f.gefragt?'Du hättest Ja gesagt. Kōji weiß es.':'Zwischen dir und Kōji ist es still.',f.motorluege?'Ein Junge hat für dich gelogen, wie du für ihn.':'Kōji hat für dich gelogen.',f.briefbehalten?'Der Brief liegt unter deinem Hemd.':'Der Brief ist verbrannt.','Du fliegst in Akanes Richtung.']},
 m10:{t:'SILBERNE RIESEN',s:'27. Dezember 1944',fuss:'Weiter mit Mission 11 · 16. Februar 1945',next:'m11_vor',ls:f=>['Zweiundsiebzig kamen. Die meisten flogen wieder heim.',f.shobitte?'Du hast für Shō gebeten. Ōtaka hat zugehört.':f.shohinter?'Shō blieb hinter dir, solange er durfte.':'Shō hat dich etwas gefragt. Du hattest keine Antwort.',f.m10==='win'?'Kōji hat ihn zurückgerufen. Zum ersten Mal ohne Befehl.':f.m10==='lose'?'Kōji hat den Befehl nur vorgelesen.':'Du hast es nicht gesehen.',f.nagano==='wahr'?'In Nagano wissen sie, dass er gefroren hat.':'In Nagano glauben sie, dass er glücklich war.','Die Mundharmonika ist wieder zu Hause.']},
 m11:{t:'DER KINDERZUG',s:'16. Februar 1945',fuss:'Weiter mit Mission 12 · 9./10. März 1945',next:'m12_vor',ls:f=>[f.m11==='lose'?'Zweihundertzehn stand auf dem Zettel.':f.m11_n1?'Zweihundertzehn stiegen ein. Zweihundertzehn stiegen aus.':'Der Zug ist über den Fluss.',f.zugliste?'Kōji hat einen Zug auf seine Liste geschrieben.':'Ōtaka hat einmal weggesehen.',f.ballonwahr?'Akane weiß, wohin die Ballons fliegen.':'Akane weiß, dass du weggesehen hast.','Mitsu ist in Tokio geblieben. Ihr Tuch nicht.',f.gewarnt?'Nach dem Zehnten geht sie, wohin du willst.':'Du hast nichts gesagt. Sie sah so glücklich aus.','Am zehnten März blühen die Pflaumen.']},
 m12:{t:'DIE NACHT, IN DER DER HIMMEL BRANNTE',s:'10. März 1945',fuss:'Fortsetzung folgt: Mission 13 · 19. März 1945',ls:f=>[f.m12==='win'?'Du hast getroffen. Die Stadt ist trotzdem verbrannt.':f.m12==='lose'?'Keiner ist gefallen. Es hätte nichts geändert.':'Du hast es vom Acker aus gesehen.','Zwei Väter sind tot. Von Akane fehlt jede Spur.',f.gewarnt?'Sie hatte schon gepackt.':'Du hattest ihr nichts gesagt.',f.gesucht?'Du hast jedes Tuch angehoben und wieder gerade gezogen.':'Kōji hat für dich hingesehen.',f.tomdavor?'Du hast dich vor einen Feind gestellt.':'Ein Schuss in die Luft. Es war der einzige richtige.','Etwas ist auf der Brücke liegen geblieben.']},
 m9x:{t:'DER FADEN REISST',s:'15. Dezember 1944',fuss:'Zurück zum Morgen des Fluges',next:'m9_flug',ls:()=>['Vier gestartet. Keiner zurück.','Der Träger fuhr weiter.','In Fukagawa steht eine leere Kiste.','Es hätte einen anderen Weg gegeben.']}};
/* Steht die Geschichte an einer Schlussseite, von der es weitergeht? Alte Spielstände am Ende von Akt I kommen so in Akt II */
const endeAt=()=>SAVE.sto.at==='s:ende'?ENDEN[SAVE.sto.done]||ENDEN.akt1:null,endeZu=()=>{const e=endeAt();return !!e&&!e.next};
function mEnd(id){const M=MG;if(typeof muStinger==='function')muStinger('ende');M.prev=M.page?{pg:M.page,t:0}:null;M.page=null;M.endp=id||'akt1';SAVE.sto.at='s:ende';SAVE.sto.done=M.endp;store()}
function cardPage(M){const k=Math.min(1,(M.cardT=(M.cardT||0)+1/60)/.4);g.globalAlpha=k;full(INK);g.beginPath();g.arc(W/2,250,120,0,TAU);g.fillStyle=AKA;g.fill();for(let i=0;i<12;i++){g.fillStyle=INK;g.fillRect(0,262+i*9,W,3.5)}
 if(M.card){const L=LEVELS.find(L=>L.id===M.card)||{},n=LEVELS.slice(0,LEVELS.indexOf(L)+1).filter(L=>!L.alt).length;T(ACTS[L.act]||'',W/2,430,14,'#9a8a6a','center');T('MISSION '+n,W/2,470,20,'#c9a56a','center');T(L.name||'',W/2,516,Math.min(32,820/(L.name||' ').length),PAPER,'center');g.fillStyle='rgba(201,165,106,.6)';g.fillRect(150,540,180,1);
  T(L.date||'',W/2,578,20,PAPER,'center');T((L.place||'')+' · '+(L.layer||''),W/2,606,15,'#9a9a90','center');g.font='600 17px Georgia,serif';g.textAlign='center';g.fillStyle='#d8cfbd';wrap(L.obj||'',380).forEach((s,i)=>g.fillText(s,W/2,660+i*26));T('Tippen zum Start ▸',W-24,H-24,14,'#9a9a90','right')}
 else{const E0=ENDEN[M.endp]||ENDEN.akt1;T(E0.t,W/2,440,Math.min(30,680/E0.t.length),PAPER,'center');T(E0.s,W/2,472,18,'#c9a56a','center');
  g.font='500 16px Georgia,serif';g.fillStyle='#d8cfbd';g.textAlign='center';E0.ls(SAVE.sto.f).filter(Boolean).forEach((s,i)=>g.fillText(s,W/2,526+i*30));T(E0.fuss,W/2,738,14,'#9a9a90','center');T('Tippen ▸',W-24,H-24,14,'#9a9a90','right')}
 g.globalAlpha=1}
function wrap(s,w){const o=[];let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w&&l){o.push(l.trim());l=''}l+=t+' '}o.push(l.trim());return o}

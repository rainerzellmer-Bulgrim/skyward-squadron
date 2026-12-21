const W=480,H=800,cv=document.getElementById('c'),g=cv.getContext('2d'),R=Math.random,rr=(a,b)=>a+R()*(b-a),TAU=Math.PI*2,cl2=(v,a,b)=>Math.max(a,Math.min(b,v));
const DPR=Math.min(2,window.devicePixelRatio||1);/* Bildschirm füllen: gespielt wird auf 480 x 800, auf langen Handys ist oben XT und unten XB mehr Himmel zu sehen (y von -XT bis H+XB).
   SAT, SAB: Aussparungen (Kamera, Gestenleiste) in Spielpunkten; Anzeigen halten Abstand, das Bild läuft darunter durch. */
let XT=0,XB=0,SAT=0,SAB=0;const VH=()=>XT+H+XB,XMAX=300;
function rs(){const s=Math.min(innerWidth/W,innerHeight/H),x=cl2(Math.floor(innerHeight/s-H),0,XMAX),cs0=typeof getComputedStyle==='function'&&document.documentElement?getComputedStyle(document.documentElement):null,px=k=>cs0&&parseFloat(cs0[k])/s||0;
 XB=Math.round(Math.min(130,x*.5));XT=x-XB;SAT=Math.min(px('paddingTop'),60);SAB=Math.min(px('paddingBottom'),40);const h=Math.round(VH()*DPR);if(cv.width!==W*DPR)cv.width=W*DPR;if(cv.height!==h)cv.height=h;cv.style.width=W*s+'px';cv.style.height=VH()*s+'px'}
addEventListener('resize',rs);rs();
const full=c=>{g.fillStyle=c;g.fillRect(0,-XT,W,VH())}; // ganze sichtbare Fläche
const spr=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const shade=s=>spr(s.width,s.height,x=>{x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,s.width,s.height)});
const lg=(x,a,b,c,d,...st)=>{const q=x.createLinearGradient(a,b,c,d);for(let i=0;i<st.length;i+=2)q.addColorStop(st[i],st[i+1]);return q};
const glow=(n,...st)=>spr(n,n,x=>{const q=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(let i=0;i<st.length;i+=2)q.addColorStop(st[i],st[i+1]);x.fillStyle=q;x.fillRect(0,0,n,n)});

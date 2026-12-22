/* ===== DIE NACHT, IN DER DER HIMMEL BRANNTE (Mission 12): Nachtjäger unter dem Bomberstrom, die Stadt fängt Feuer =====
   Level.feuer = { len: Kartenlänge, brand/flak: Verlauf über die Zeit [[s, Wert], …], licht: Scheinwerfer [x, d], wende: {t, D} zweiter Anflug, zahl: gezählte Bomber über die Zeit,
     need: je Schwierigkeit nötige Abschüsse, sag: Sprüche }. Das Gelände ist die Stadt aus 01-plane3d.js (terrain.stadt), dazu dasselbe Bild in Flammen (glut).
   Feuer: Raster aus Zellen zu 16 px. h = Glut (0..1), b = was noch brennen kann, z = verbrannt. Der Nordwind treibt es nach Süden (im Bild nach unten), Funken springen über Kanäle.
     Es wächst nach dem Verlauf 'brand' und durch jeden Abwurf. Nichts, was Ren tut, macht es kleiner: Abschüsse kommen in dieser Rechnung nicht vor.
   Bomber (ai 'strom', EN.b29n): fliegen einzeln hintereinander ÜBER Ren hinweg und werden deshalb über ihm gezeichnet. Nur die Heckwaffe ist an Bord geblieben.
     Öffnet einer den Schacht, fallen Bündel: genau darunter ist es tödlich, unter den Motoren nicht. Nach 1,2 s zerlegt sich jedes Bündel in kleine Brandbomben.
   Schräge Waffe (PL mit schraeg: 1): die Rohre zeigen nach oben und vorn. Getroffen wird, was über dem Zielkreis (feZiel) steht, nicht was vor der Nase liegt.
   Scheinwerfer und Flak am Boden erkennen im Feuer niemanden: wer im Licht steht, wird beschossen, auch Ren. Hitze wirft ihn hoch und zur Seite.
   Ereignisse: 'strom' (Bomber), 'kreuz' (die Markierer), 'tief' (über den Fluss, Waffen schweigen). */
let FN=null;
const FZ=16,FC=30;
const feKurve=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,p]=K[i-1],[b,q]=K[i];return p+(q-p)*(t-a)/(b-a)}return K[K.length-1][1]};
function feInit(L){FN=null;if(!L.feuer)return;const n=Math.ceil(L.feuer.len/FZ),A=()=>new Float32Array(n*FC);FN={L:L.feuer,TL:L.terrain,nr:n,b:A(),h:A(),z:A(),da:new Uint8Array(n),st:0,glut:0,hz:0,hub:0,hubz:0,w:0,wz:0,wt:0,hell:0,n:0,sch:[],bo:[],kl:[],rau:[],fun:Array.from({length:44},()=>[R()*W,R()*VH()-XT,.6+R()*.8,R()*TAU]),fk:2,kv:0,kd:0,tief:0,kr:[],GS:new Map(),sag:{},
 li:L.feuer.licht.map(([x,d],i)=>({x,d,ph:i*1.9,zx:x,zy:200,an:0,r:44}))}}
const feSag=(k,s)=>{if(FN.sag[k]||!s||RAD&&RAD.life>1.4||FN.tief)return;FN.sag[k]=1;radio(...s)};
const feZelle=(x,d)=>{const c=Math.floor(x/FZ),r=Math.floor(d/FZ);return c<0||c>=FC||r<0||r>=FN.nr?-1:r*FC+c};
/* Glut unter einer Bildschirmstelle, über 5×5 Zellen gemittelt */
function feGlut(x,y){const c0=Math.floor(x/FZ),r0=Math.floor((H+TER.D-y)/FZ);let s=0;for(let r=r0-2;r<=r0+2;r++)for(let c=c0-2;c<=c0+2;c++)if(c>=0&&c<FC&&r>=0&&r<FN.nr)s+=FN.h[r*FC+c];return s/25}
/* Eine Kartenreihe kommt in Sicht: was dort inzwischen schon brennt, folgt dem Verlauf der Nacht */
function feReihe(r){FN.da[r]=1;const br=feKurve(FN.L.brand,lt),vn=Plane3D.vnoise;for(let c=0;c<FC;c++){const x=(c+.5)*FZ,d=(r+.5)*FZ,i=r*FC+c,f=Plane3D.stadtB(FN.TL,x,d);FN.b[i]=f;if(f<.2||br<=0)continue;
 const a=br-cl2(((.62*vn(x*.0085,d*.0085,211)+.38*vn(x*.036,d*.036,212))-.24)/.52,0,1);if(a<=0)continue;if(a<.42){FN.h[i]=.5+.5*R();FN.b[i]=f*(1-a*1.7);FN.z[i]=a*1.3}else{FN.h[i]=.1+.22*R();FN.b[i]=f*.06;FN.z[i]=.8+.2*R()}}}
function feZuend(i,h=.35){if(i>=0&&FN.b[i]>.1&&FN.h[i]<h)FN.h[i]=h}
/* Ein Schritt des Brandes, fünfmal je Sekunde: anwachsen, verzehren, mit dem Wind weiterspringen */
function feSchritt(){const lo=Math.max(0,Math.floor((TER.D-XB)/FZ)-3),hi=Math.min(FN.nr-1,Math.floor((TER.D+H+XT)/FZ)+10),wut=.7+feKurve(FN.L.brand,lt);let s=0,n=0;
 for(let r=lo;r<=hi;r++){if(!FN.da[r])feReihe(r);for(let c=0;c<FC;c++){const i=r*FC+c;let h=FN.h[i];if(h<=0)continue;n++;
  if(FN.b[i]>.05){h=Math.min(1,h+.05+.05*R());FN.b[i]-=.0075*h;FN.z[i]=Math.min(1,FN.z[i]+.009*h);
   if(h>.5&&R()<.3*wut){const q=R(),dr=q<.62?-1:q<.74?-2-(R()*4|0):q<.95?0:1,dc=dr?(R()*3|0)-1:R()<.5?-1:1,rr2=r+dr,cc=c+dc;if(rr2>=0&&rr2<FN.nr&&cc>=0&&cc<FC&&FN.da[rr2]){const j=rr2*FC+cc;if(R()<FN.b[j])feZuend(j,.14)}}}
  else{h=Math.max(.13+.1*Plane3D.vnoise(c*.9,r*.9,213),h-.012);FN.z[i]=Math.min(1,FN.z[i]+.01)}
  FN.h[i]=h}
  if(r*FZ>TER.D&&r*FZ<TER.D+H)for(let c=0;c<FC;c++)s+=FN.h[r*FC+c]}
 FN.glut=Math.min(1,s/(FC*H/FZ)*1.25)}
/* ---- Bomberstrom ---- */
Object.assign(MEV,{
 strom(o){const d=EN.b29n;(o.x||[240]).forEach((x,i)=>{const hp=Math.round(d.hp*DIF[dif].hp),m=Math.round(d.mot*DIF[dif].hp),e={ty:'b29n',d,x,x0:x,y:H+XB+130+i*(o.gap||190),G:{nacht:1},strom:1,nd:-1,v:o.v||rr(38,48),hp,mhp:hp,mot:[m,m,m,m],aus:0,t:0,ph:R()*6,hit:0,rot:Math.PI,gs:d.gs,fc:rr(1,2),vx:0,vy:0,hd:-Math.PI/2,ta:0,al:1,hell:0,ab:o.ab??rr(150,430),kl:0,kn:0,leer:0};en.push(e)})},
 kreuz(o){const D=TER.D+o.vor;FN.kr=[];for(const s of[-1,1]){const l=360,a=Math.atan2(-1.05,s);en.push({ty:'b29n',d:EN.b29n,quer:1,strom:1,G:{nacht:1},nd:-1,x:240-Math.cos(a)*620,y:H+TER.D-D-Math.sin(a)*620-(s>0?0:0),hd:a,rot:a-Math.PI/2,v:250,hp:999,mhp:999,mot:[9,9,9,9],aus:0,t:s>0?0:-1.6,ph:0,hit:0,gs:.86,al:1,hell:0,fc:99,vx:0,vy:0});for(let i=0;i<=26;i++)FN.kr.push({t:(s>0?0:1.6)+1.15+i*.105,x:240+(i/26-.5)*l*s,d:D-(-1)*(i/26-.5)*l*1.05})}},
 tief(){FN.tief=.001;VT=92;P.halt=1;P.cf=0;for(const e of en)if(e.strom)e.v=Math.max(e.v,95)},
});
function upStrom(e,dt){const ox=e.x,oy=e.y;if(e.quer){if(e.t<0)return;e.x+=Math.cos(e.hd)*e.v*dt;e.y+=(Math.sin(e.hd)*e.v+V)*dt;if(e.t>7)e.dead=1;return}
 const v=e.leer?Math.min(110,e.v+(e.t-e.leer)*22):e.v;e.y-=v*dt;e.zx=(e.zx||0)+((feGlut(e.x,e.y+40)>.35?rr(-60,60):0)-(e.zx||0))*Math.min(1,dt*.6);e.x=e.x0+Math.sin(e.t*.42+e.ph)*9+(e.sx=(e.sx||0)+((e.zx||0)-(e.sx||0))*Math.min(1,dt));e.gs+=(e.d.gs+.05*Math.sin(e.t*.8+e.ph)-e.gs)*dt;
 e.vx=(e.x-ox)/Math.max(dt,.001);e.vy=(e.y-oy)/Math.max(dt,.001);e.rot=Math.PI+cl2(e.vx*.003,-.08,.08);
 e.hell+=((FN.li.some(l=>l.an>.5&&Math.hypot(l.zx-e.x,l.zy-e.y)<l.r+46)?1:0)-e.hell)*Math.min(1,dt*3);
 const nah=Math.abs(P.x-e.x)<120*e.gs+30&&Math.abs(P.y-e.y)<96*e.gs+34;e.al+=((nah?.6:1)-e.al)*Math.min(1,dt*4);
 /* Schacht auf, Bündel fallen in dichter Folge, Schacht zu */
 if(!e.kl&&e.y<e.ab&&!FN.tief){e.kl=1.35;snd('klack',{v:.7,x:e.x})}
 if(e.kl>0&&(e.kl-=dt)<=0){e.kl=-1;e.kn=16}
 if(e.kn>0&&(e.kt=(e.kt||0)-dt)<=0){e.kt=.17;e.kn--;if(e.kn===15||e.kn===7)snd('bombreg',{x:e.x,y:e.y,v:.8});const[x,y]=riOrt(e,rr(-3,3),e.kn%2?14:-14);FN.bo.push({x,y,q:0,vx:rr(-5,5),a:rr(-.3,.3)});if(!e.kn){e.kl=-2;e.leer=e.t}}
 for(let i=0;i<4;i++)if(e.mot[i]<=0){const[x,y]=riOrt(e,RMOT[i][0],RMOT[i][1]-20);if(R()<dt*20)fx.push({x:x+rr(-3,3),y,vx:rr(-6,6),vy:V*.6+50,life:1.5,m:1.5,r:rr(8,13),k:1,dk:1});if(R()<dt*22)fx.push({x:x+rr(-3,3),y:y+rr(-2,8),vx:rr(-6,6),vy:60,life:.26,m:.26,r:rr(7,12),k:6})}
 /* Heckschütze: sieht nur, was hinter ihm liegt, und im Dunkeln erst, was nahe oder beleuchtet ist */
 if(e.bu){const b=e.bu;if((b.t-=dt)<=0){b.t=.09;const[x,y]=riOrt(e,0,-90);muzzle(x,y,3);eShot(x,y,b.a+rr(-.06,.06),e.d.tv);if(--b.n<=0)e.bu=null}}
 else if(P.dead<=0&&!FN.tief&&(e.fc-=dt)<=0){const[x,y]=riOrt(e,0,-90),dx=P.x-x,dy=P.y-y,q=Math.hypot(dx,dy);if(dy>46&&Math.abs(dx)<dy*.9&&q<(FN.hell>.4?430:250)){e.fc=e.d.tur.heck.rate*DIF[dif].fr*rr(.8,1.3);const[ax,ay]=aimAt({x,y,ax:rr(-30,30),ay:rr(-30,30)},P,e.d.tv*DIF[dif].bv,cl2(e.d.acc*DIF[dif].acc,0,1));e.bu={n:e.d.tur.heck.n,t:0,a:Math.atan2(ay-y,ax-x)}}else e.fc=.3}
 if(e.y<-XT-150)e.dead=1}
/* ---- Schräge Rohre: Zielkreis über und vor der eigenen Maschine; hebt die Hitze Ren hoch, rückt er näher ---- */
const feZiel=()=>[P.x,P.y-(78-26*FN.hub)];
function feSchuss(G){const gn=GUNS[G.g],[zx,zy]=feZiel(),s=4+9*FN.hub;for(const x0 of G.x){const x=P.x+x0,y=P.y+G.y,T=.27;FN.sch.push({x,y,vx:(zx+x0*.4+rr(-s,s)-x)/T,vy:(zy+rr(-s,s)-y)/T,t:0,T,d:gn.d});muzzle(x,y,6)}P.shots+=G.x.length}
/* Treffer von unten: der volle Bauch brennt am leichtesten, zwei tote Motoren sind das Ende */
function feHit(e,b){P.hits++;e.hit=.06;let d=b.d;hitFx(b.x,b.y,1.1);snd('hitE',{x:e.x,y:e.y,rj:.2});const i=e.tm,[s,f]=riLok(e,b.x,b.y);if(!e.leer&&Math.abs(s)<11&&Math.abs(f)<34)d*=1.7;
 if(i>=0&&e.mot[i]>0&&(e.mot[i]-=d)<=0){const[x,y]=riOrt(e,RMOT[i][0],RMOT[i][1]-14);e.aus++;boom(x,y,.7);debris(x,y,5,90);d+=e.d.motz;if(e.aus===1)feSag('motor',FN.L.sag.motor)}
 e.hp-=d;if(e.hp<=0||e.aus>=2){e.byP=1;FN.n++;kill(e);if(!e.leer)for(let k=0;k<5;k++)ev.push({t:.3+k*.22,f:()=>boom(e.x+rr(-40,40),e.y+30+k*16,.8)});const t=FN.L.sag.ab[FN.n-1];if(t)ev.push({t:1.4,f:()=>{if(!FN.tief)radio(...t)}})}}
function upFeuer(dt){if(!FN)return;const L=FN.L;if((FN.st+=dt)>=.2){FN.st=0;feSchritt()}
 for(const b of FN.sch){b.t+=dt;const v=b.t>b.T?.55:1;b.x+=b.vx*dt*v;b.y+=b.vy*dt*v;if(!b.hin&&b.t>=b.T){b.hin=1;for(const e of en)if(e.strom&&!e.quer&&!e.dead&&riTrifft(e,b)){feHit(e,b);b.weg=1;break}}}FN.sch=FN.sch.filter(b=>!b.weg&&b.t<b.T+.4);
 /* Bündel: am Anfang auf Höhe der Bomber, zwischen .3 und .62 s fallen sie durch Rens Höhe */
 for(const b of FN.bo){b.q+=dt;b.x+=b.vx*dt;b.y+=(20+b.q*46)*dt;if(b.q>.3&&b.q<.62&&P.dead<=0&&st==='play'&&Math.abs(b.x-P.x)<17&&Math.abs(b.y-P.y)<27){b.weg=1;hitP(13*DIF[dif].dm)}
  else if(b.q>1.2){b.weg=1;FN.kl.push({x:b.x,y:b.y,q:0,p:Array.from({length:11},()=>[rr(-30,30),rr(-14,40),R()])})}}FN.bo=FN.bo.filter(b=>!b.weg);
 for(const b of FN.kl){b.q+=dt;b.y+=V*.7*dt;if(!b.an&&b.q>.75){b.an=1;for(const[x,y]of b.p)feZuend(feZelle(b.x+x,H+TER.D-b.y-y),.4)}}FN.kl=FN.kl.filter(b=>b.q<1.25);
 for(const k of FN.kr){k.t-=dt;if(k.t<=0&&!k.an){k.an=1;for(let i=0;i<3;i++){const z=feZelle(k.x+rr(-9,9),k.d+rr(-9,9));if(z>=0){FN.b[z]=Math.max(FN.b[z],.5);feZuend(z,.75)}}if(R()<.4)snd('flak',{x:k.x,y:H+TER.D-k.d,v:.4})}}FN.kr=FN.kr.filter(k=>!k.an);
 /* Hitze über den Bränden: Auftrieb und Stöße */
 const h=P.dead>0?0:feGlut(P.x,P.y);FN.hz+=(h-FN.hz)*Math.min(1,dt*1.6);if((FN.wt-=dt)<=0){FN.wt=rr(.7,1.7);const k=cl2((FN.hz-.16)/.5,0,1);FN.wz=rr(-1,1)*62*k;FN.hubz=k*rr(.25,1);if(k>.35&&st==='play'){shk=Math.max(shk,3*k);snd('wisch',{v:.5*k,x:P.x});feSag('hitze',L.sag.hitze)}}
 FN.w+=(FN.wz-FN.w)*Math.min(1,dt*1.7);FN.hub+=(FN.hubz-FN.hub)*Math.min(1,dt*1.8);if(FN.tief)FN.tief=Math.min(1,FN.tief+dt/6);
 /* Scheinwerfer: suchen, folgen dem nächsten Bomber, verlöschen, wenn das Feuer sie erreicht */
 const fs=feKurve(L.flak,lt);FN.hell=Math.max(0,FN.hell-dt*1.1);for(const l of FN.li){const y=H+TER.D-l.d,z=feZelle(l.x,l.d);l.y=y;const an=lt>L.flak[0][0]&&y>-XT-160&&y<H+XB+260&&fs>.04&&!FN.tief&&!(z>=0&&FN.h[z]>.4);l.an+=((an?1:0)-l.an)*Math.min(1,dt*(an?1.4:2.5));if(l.an<.02)continue;
  let t=null,m=230;for(const e of en)if(e.strom&&!e.quer){const q=Math.hypot(e.x-l.zx,e.y-l.zy)+Math.abs(e.y-y)*.25;if(q<m){m=q;t=e}}
  const tx2=t?t.x+Math.sin(lt*1.1+l.ph)*46:l.x+Math.sin(lt*.55+l.ph)*190,ty2=t?t.y+Math.cos(lt*.9+l.ph)*46:y-230+Math.cos(lt*.4+l.ph)*170,k=Math.min(1,dt*(t?1.5:.9));l.zx+=(tx2-l.zx)*k;l.zy=Math.min(y-90,l.zy+(ty2-l.zy)*k); // steil nach oben sähe man nur einen Fleck

  if(l.an>.5&&P.dead<=0&&Math.hypot(l.zx-P.x,l.zy-P.y)<l.r)FN.hell=Math.min(1,FN.hell+dt*2.7)}
 if(FN.hell>.7)feSag('licht',L.sag.licht);if(!P.ca)feSag('leer',L.sag.leer);
 if(st==='play'&&fs>.04&&(FN.fk-=dt)<=0){FN.fk=rr(1.1,2)/fs*DIF[dif].fr;const B=en.filter(e=>e.strom&&!e.quer&&!e.dead&&e.y>-40&&e.y<H-60),r=FN.hell>.45&&R()<.75,e=B.length?B.find(b=>b.hell>.5&&R()<.7)||B[R()*B.length|0]:null,T=r?P:e;
  if(T){const n=1+(R()*2.4|0),t=rr(.85,1.1),sc=r?(56-30*DIF[dif].acc):52,g2=FN.li.reduce((a,l)=>Math.abs((l.y||0)-T.y)<Math.abs((a.y||0)-T.y)?l:a,FN.li[0]),gx=cl2(g2.x+rr(-40,40),20,W-20),gy=cl2((g2.y||H)+rr(-30,30),T.y+150,H+XB+60);snd('aa5',{x:gx,y:gy,rj:.1});
   for(let i=0;i<n;i++){const x=T.x+(T.vx||0)*t*.6+rr(-sc,sc),y=T.y+(r?0:20)+rr(-sc,sc);eb.push({x:gx,y:gy,vx:(x-gx)/t,vy:(y-gy)/t,k:1,fz:t+i*.05,fr:34,d:11*DIF[dif].dm*rr(.9,1.1)})}}}
 /* Rauch und Funken */
 if(R()<dt*FN.glut*5&&FN.rau.length<11){for(let i=0;i<9;i++){const x=R()*W,y=rr(-XT-60,H*.8);if(feGlut(x,y)>.3){FN.rau.push({x,y,r:rr(46,92),a:R()*TAU,l:0,m:rr(4,7),hoch:R()<.3+.25*FN.glut,s:rr(-.15,.15)});break}}}
 for(const q of FN.rau){q.l+=dt;q.y+=(V+(q.hoch?74:38))*dt;q.x+=Math.sin(q.a+q.l*.6)*8*dt;q.r+=11*dt;q.a+=q.s*dt}FN.rau=FN.rau.filter(q=>q.l<q.m&&q.y<H+XB+140);
 for(const s of FN.fun){s[1]+=(V+150)*s[2]*dt;s[0]+=(Math.sin(lt*2.1+s[3])*36+FN.w*.5)*dt;if(s[1]>H+XB+12){s[1]=-XT-12;s[0]=R()*W}}
 /* Wende: eine Wand aus Rauch, dahinter liegt derselbe Stadtteil noch einmal */
 const Q=L.wende;if(Q&&!FN.kd){if(lt>Q.t-9){const i0=Math.floor((Q.D-XB)/TCH);for(let i=i0;i<i0+6;i++){needTer(TER.lv,i,false);needTer(TER.lv,i,false,2)}}if(lt>=Q.t){FN.kd=1;FN.kv=3;snd('wisch',{v:1})}}
 if(FN.kv>0){const k=FN.kv;FN.kv-=dt;P.tilt+=(.9-P.tilt)*Math.min(1,dt*3);if(k>1.5&&FN.kv<=1.5){TER.D=Q.D;FN.GS.clear();en=en.filter(e=>!e.strom);eb=[];wr=[];FN.bo=[];FN.kl=[];FN.rau=[];FN.sch=[];fx=[];for(let i=Math.floor((Q.D-XB)/TCH);i<=(Q.D+H+XT)/TCH;i++){needTer(TER.lv,i,true,2);needTer(TER.lv,i,true)}feSchritt()}}}
function feEnde(){const n=FN.n;endMission(n>=FN.L.need[dif],'Kein Bomber ist gefallen');if(RES)RES.rows=[['B-29 über Tokio',279],['B-29 verloren, die ganze Nacht',14],['davon durch Ren',n],['Verbrannte Fläche','41 km²'],['Munition übrig',P.ca]]}
/* ---- Bilder ---- */
let RAU=null;
function rauBau(){const n=96,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');const o=x.createImageData&&x.createImageData(n,n);if(!o)return RAU=c;const p=o.data,vn=Plane3D.vnoise;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const r=Math.hypot(i-47.5,j-47.5)/47,w=vn(i*.07,j*.07,5)*.6+vn(i*.17,j*.17,6)*.4,a=cl2((1-r-.52*(1-w))*2.1,0,1),l=.75+.6*vn(i*.1+4,j*.1,7),q=(j*n+i)*4;p[q]=50*l;p[q+1]=36*l;p[q+2]=31*l;p[q+3]=215*a}x.putImageData(o,0,0);return RAU=c}
/* Ein Streifen Feuer: Glutbild der Stadt, maskiert mit dem Raster; daneben die Asche */
function feStreifen(i){let s=FN.GS.get(i);const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 if(!s){s={k:mk(32,18),a:mk(32,18),c:mk(360,192),z:mk(120,64),t:-9,voll:0};s.kd=s.k.getContext('2d').createImageData(32,18);s.ad=s.a.getContext('2d').createImageData(32,18);FN.GS.set(i,s);for(const k of FN.GS.keys())if(k<i-7||k>i+7)FN.GS.delete(k)}
 const G2=TERC.get(tKey(TER.lv,i,2)),K=s.kd.data,A=s.ad.data;let m=0;
 for(let j=0;j<18;j++)for(let c=0;c<32;c++){const r=cl2(16*i+16-j,0,FN.nr-1),cc=cl2(c-1,0,FC-1),q=r*FC+cc,o=(j*32+c)*4;let h=FN.h[q],u=0;for(const e of[q-FC,q+FC,cc?q-1:q,cc<FC-1?q+1:q])u+=FN.h[e]||0;h=Math.max(h,u*.13);m=Math.max(m,h,FN.z[q]);K[o]=K[o+1]=K[o+2]=255;K[o+3]=255*Math.min(1,h);A[o]=13;A[o+1]=10;A[o+2]=9;A[o+3]=178*Math.min(1,FN.z[q]*(FN.h[q]>.45?.55:1))}
 s.voll=m;s.t=lt;if(m<.02)return s;s.k.getContext('2d').putImageData(s.kd,0,0);s.a.getContext('2d').putImageData(s.ad,0,0);
 const z=s.z.getContext('2d');z.clearRect(0,0,120,64);z.drawImage(s.a,-4,-4,128,72);
 const x=s.c.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(s.k,-12,-12,384,216);s.bild=!!G2;if(G2){x.globalCompositeOperation='source-in';x.drawImage(G2,0,0,360,192)}x.globalCompositeOperation='source-over';return s}
/* unter den Maschinen: Asche, Feuer, Flammen, Einschläge, Rauch, Lichtkegel */
function drawFeuerU(){if(!FN||!can3)return;const i0=Math.floor((TER.D-XB)/TCH),i1=Math.floor((TER.D+H+XT)/TCH);let alt=null;const px=y=>Math.round((y+XT)*DPR)/DPR-XT;for(let i=i0;i<=i1;i++){if(i<0)continue;let s=FN.GS.get(i);if(!s)s=feStreifen(i);else if(!alt||s.t<alt[1].t)alt=[i,s]}if(alt&&(lt-alt[1].t>.1||alt[1].t>lt))feStreifen(alt[0]);
 for(const add of[0,1]){g.globalCompositeOperation=add?'lighter':'source-over';for(let i=i0;i<=i1;i++){const s=FN.GS.get(i);if(!s||s.voll<.02||add&&!s.bild)continue;g.globalAlpha=add?.9+.06*Math.sin(lt*7+i*2)+.04*Math.sin(lt*17+i):1;const y0=px(H+TER.D-(i+1)*TCH);g.drawImage(add?s.c:s.z,0,y0,W,px(H+TER.D-i*TCH)-y0)}}
 /* züngelnde Flammen, vom Nordwind flach nach Süden gelegt */
 const r0=Math.max(0,Math.floor((TER.D-XB)/FZ)),r1=Math.min(FN.nr-1,Math.floor((TER.D+H+XT)/FZ)),tk=lt*3|0;for(let k=0,n=0;k<120&&n<30;k++){const q=Plane3D.vnoise(k*7.3+(tk+k%3)*.71,k*1.9,9)*7919%1,c=(k*17+(tk+k%5)*7)%FC,r=r0+(k*31+(tk+k%4)*13)%Math.max(1,r1-r0),h=FN.h[r*FC+c];if(h<.55||FN.b[r*FC+c]<.1)continue;n++;const x=(c+.2+.6*q)*FZ,y=H+TER.D-(r+.5)*FZ,l=9+17*h*q;g.globalAlpha=.34+.2*Math.sin(lt*15+k);g.drawImage(S.fl,x-l*.42,y-l*.3,l*.84,l*1.9)}
 for(const b of FN.kl){const u=b.q/.75;for(const[x,y,q]of b.p){if(u<1){g.globalAlpha=.75;g.fillStyle='#b9a37c';g.fillRect(b.x+x*(.25+.75*u),b.y+y*(.25+.75*u)-(1-u)*6,1.4,2.6)}else{const l=(4+5*q)*(1-(b.q-.75)*1.6);if(l>0){g.globalAlpha=.8;g.drawImage(S.fb,b.x+x-l,b.y+y-l,l*2,l*2)}}}}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;drawRauch(0);
 for(const b of FN.bo)if(b.q>=.62)feBuendel(b);
 g.globalCompositeOperation='lighter';for(const l of FN.li){if(l.an<.03)continue;const dx=l.zx-l.x,dy=l.zy-l.y,q=Math.hypot(dx,dy)||1,nx=-dy/q,ny=dx/q,G2=g.createLinearGradient(l.x,l.y,l.zx,l.zy);G2.addColorStop(0,`rgba(176,190,198,${.34*l.an})`);G2.addColorStop(1,`rgba(150,166,178,${.09*l.an})`);g.fillStyle=G2;g.beginPath();g.moveTo(l.x-nx*3,l.y-ny*3);g.lineTo(l.zx-nx*l.r,l.zy-ny*l.r);g.arc(l.zx,l.zy,l.r,Math.atan2(-ny,-nx),Math.atan2(ny,nx),false);g.lineTo(l.x+nx*3,l.y+ny*3);g.closePath();g.fill();g.globalAlpha=.7*l.an;g.drawImage(LT3.w,l.x-9,l.y-9,18,18);g.globalAlpha=1}
 g.globalCompositeOperation='source-over'}
function drawRauch(ho){const s=RAU||rauBau();for(const q of FN.rau)if(!!q.hoch===!!ho){const u=q.l/q.m;g.save();g.translate(q.x,q.y);g.rotate(q.a);g.scale(1,1.35);g.globalAlpha=Math.min(1,u*5)*(1-u)*(ho?.62:.72);g.drawImage(s,-q.r,-q.r,q.r*2,q.r*2);g.restore()}g.globalAlpha=1}
function feBuendel(b){const s=Math.max(.32,1.05-b.q*.6);g.save();g.translate(b.x,b.y);g.rotate(b.a);g.fillStyle='#14171a';g.fillRect(-3*s,-8*s,6*s,16*s);g.fillStyle='#4a5053';g.fillRect(-3*s,-8*s,2*s,16*s);g.restore()}
/* über Ren: die Bomber, was gerade aus ihnen fällt, die eigenen Leuchtspuren und der Zielkreis */
function drawFeuerM(){if(!FN)return;for(const e of en){if(!e.strom||e.dead||e.quer&&e.t<0)continue;const s=S.b29n;if(!s)continue;rot(s,e.x,e.y,e.rot,e.al,e.gs);const gl=feGlut(e.x,e.y);
  if(gl>.05||e.hell>.03){g.globalCompositeOperation='lighter';rot(s,e.x,e.y,e.rot,Math.min(.95,e.hell+gl*.45)*e.al,e.gs);g.globalCompositeOperation='source-over'}props3(s,e.x,e.y,e.rot,e.gs);
  if(e.kl>0||e.kn>0){const o=e.kn>0?1:cl2(1-(e.kl-.6)/.75,0,1);g.save();g.translate(e.x,e.y);g.rotate(e.rot+Math.PI);g.scale(e.gs,e.gs);g.fillStyle='rgba(6,6,7,.92)';g.fillRect(-6*o,-31,12*o,25);g.fillRect(-6*o,6,12*o,25);g.fillStyle='rgba(148,74,44,.55)';g.fillRect(-6*o,-31,1.4,25);g.fillRect(-6*o,6,1.4,25);g.restore();
   const a=.3+.25*Math.sin(lt*16);g.strokeStyle=`rgba(182,78,54,${a})`;g.lineWidth=1.6;g.beginPath();for(const q of[-19,19]){g.moveTo(e.x+q,e.y-18);g.lineTo(e.x+q,e.y+74)}g.stroke()}}
 for(const b of FN.bo)if(b.q<.62)feBuendel(b);
 g.globalCompositeOperation='lighter';for(const b of FN.sch){const u=b.t/b.T;rot(S.b1,b.x,b.y,Math.atan2(b.vy,b.vx)+Math.PI/2,u>1?.9*(1-(u-1)/1.5):1,.5+.25*Math.min(1,u))}g.globalCompositeOperation='source-over';
 if(st==='play'&&P.dead<=0&&!P.halt){const[x,y]=feZiel(),t=en.some(e=>e.strom&&!e.quer&&!e.dead&&riTrifft(e,{x,y}));g.globalAlpha=P.ca?1:.35;for(const[c,w]of[['rgba(0,0,0,.45)',3.4],[t?'#e0a55c':'rgba(206,196,168,.75)',1.5]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,11,0,TAU);for(const a of[0,1,2,3]){const cx=Math.cos(a*Math.PI/2),sy=Math.sin(a*Math.PI/2);g.moveTo(x+cx*11,y+sy*11);g.lineTo(x+cx*16,y+sy*16)}g.stroke()}g.globalAlpha=1}}
/* über allem: hoher Rauch, Funkenflug, die Rauchwand der Wende */
function drawFeuerO(){if(!FN)return;drawRauch(1);const n=Math.round(FN.fun.length*Math.min(1,FN.glut*1.5));if(n){g.strokeStyle='rgba(224,132,62,.62)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<n;i++){const s=FN.fun[i],l=(V+150)*s[2]*.028;g.moveTo(s[0],s[1]);g.lineTo(s[0]-Math.sin(lt*2.1+s[3])*2,s[1]-l)}g.stroke()}
 if(FN.tief>0)full(`rgba(38,18,10,${(.3*FN.tief).toFixed(3)})`);
 if(FN.kv>0)full(`rgba(30,19,15,${(1.25*Math.sin(Math.min(1,FN.kv/3)*Math.PI)).toFixed(3)})`)}
/* Kōji zählt mit; die Zahl hat nichts mit Rens Abschüssen zu tun */
function feHud(){T('Gezählte B-29: '+Math.round(feKurve(FN.L.zahl,lt)),14,50,13,'#cfc6b4');if(FN.n)T('Durch Ren gefallen: '+FN.n,14,68,12,'#9a9a90')}

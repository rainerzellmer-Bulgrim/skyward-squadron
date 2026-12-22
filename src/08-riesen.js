/* ===== SILBERNE RIESEN (Mission 10): B-29 in neuntausend Metern Höhe, Höhenwind, die Rammrotte =====
   Level.riesen = { need: je Schwierigkeit nötige Bomber, gipfel: {x,y,b} Berg über den Wolken, ramm: Funksprüche für den Ausgang, sag: Sprüche zu Treffern }.
   Gegner mit ai 'riese' fliegen im Verband (Ereignis 'riesen'): von 'front' (entgegen, kurz im Bild) oder 'mit' (kommen von hinten unter Ren hindurch und ziehen langsam davon).
   Jeder der vier Motoren hat eine eigene Zelle (EN.b29.mot). Zwei Motoren aus: der Bomber fällt aus dem Verband (abgedrängt), das zählt wie ein Abschuss.
   Die Türme feuern Stöße mit Vorhalt: von hinten stark, von der Seite mäßig, von vorn schwach.
   Höhenwind: 'boe' verschiebt Ren gegen den Finger (begrenzt, der Finger gleicht aus) und trägt Geschosse seitwärts, 'kehre' dreht mit dem Wind.
   'ramm': Shō fliegt in den Bomber mit ziel:1. Kein Ruhm, kein Punkt. Danach schweigen Rens Waffen (RI.ph 1), die anderen fliegen weiter.
   RI.n = abgedrängt oder abgeschossen, RI.w = Windversatz in px. */
let RI=null;
const riInit=L=>{RI=L.riesen?{L:L.riesen,n:0,ph:0,t:0,w:0,wz:0,wt:0,kt:0,fg:0,bo:[],eis:Array.from({length:30},()=>[R()*W,R()*VH()-XT,.6+R()*.8]),gy:L.riesen.gipfel?L.riesen.gipfel.y:0,sag:{}}:null;if(RI){fujiBau();frostBau()}};
const riNeed=()=>RI.L.need[dif],riGenug=()=>RI.n>=riNeed(),windO=()=>RI?RI.w:FN?FN.w:0;
/* Motoren in Pixeln bei Größe 1: seitlich, nach vorn */
const RMOT=[[-55.3,42],[-26.8,47],[26.8,47],[55.3,42]];
const riOrt=(e,s,f)=>[e.x+s*e.gs*-e.nd,e.y+f*e.gs*e.nd]; // nd: 1 Nase nach unten, -1 nach oben
const riLok=(e,x,y)=>[(x-e.x)*-e.nd/e.gs,(y-e.y)*e.nd/e.gs];
/* Trefferform: Rumpf, Flügel, Leitwerk, Gondeln; merkt sich den getroffenen Motor */
function riTrifft(e,b){const[s,f]=riLok(e,b.x,b.y),q=Math.abs(s);e.tm=-1;if(q>130||f<-94||f>94)return false;
 for(let i=0;i<4;i++)if(Math.abs(s-RMOT[i][0])<11&&f>-6&&f<RMOT[i][1]+4){e.tm=i;return true}
 return q<11||f>-7&&f<31-q*.12||f<-60&&q<40}
function riSchaden(e,d){if(d<=1&&!e.byJ)d*=e.d.mg77; // 7,7 mm richten gegen vier große Motoren wenig aus
 const i=e.tm;if(i>=0&&e.mot[i]>0){e.mot[i]-=d;if(e.ziel&&e.aus)e.mot[i]=Math.max(4,e.mot[i]);if(e.byJ)e.mot[i]=Math.max(4,e.mot[i]);if(e.mot[i]<=0){const[x,y]=riOrt(e,RMOT[i][0],RMOT[i][1]-14);e.aus++;boom(x,y,.7);debris(x,y,5,90);d+=e.d.motz;
   if(e.aus===1&&!RI.sag.motor){RI.sag.motor=1;radio(...RI.L.sag.motor)}if(e.aus>=2)riAb(e)}}
 if((e.ziel||e.byJ)&&e.hp-d<e.mhp*.3)d=0;if(e.hp-d<=0)riAb(e);return d}
/* aus dem Verband gedrängt: verliert Höhe und Anschluss */
function riAb(e){if(e.ab)return;e.ab=1;RI.n++;e.abx=e.x<240?-1:1;tx.push({x:cl2(e.x,120,360),y:cl2(e.y,60,680),s:'Aus dem Verband gedrängt',c:'#c9b38a',life:2.2});const s=RI.L.sag.ab[RI.n-1];if(s&&!RI.ph)ev.push({t:.8,f:()=>{if(!RI.ph)radio(...s)}})}
Object.assign(MEV,{
 riesen(o){const d=EN.b29,m=o.von==='mit',G={y:m?H+XB+130:-XT-130,v:o.v||(m?21:125),m,zu:0,t:0};o.pos.forEach(([x,oy],i)=>{const hp=Math.round(d.hp*DIF[dif].hp),e={ty:'b29',d,x,x0:x,y:G.y+oy,oy,G,nd:m?-1:1,hp,mhp:hp,mot:[0,0,0,0].map(()=>Math.round(d.mot*DIF[dif].hp)),aus:0,t:0,ph:R()*6,hit:0,rot:m?Math.PI:0,gs:d.gs,fc:rr(.6,1.6),vx:0,vy:0,hd:m?-Math.PI/2:Math.PI/2,ax:0,ay:0,st:'flug',ziel:o.ziel===i,zx:0,ta:0};en.push(e)})},
 zieh(){for(const e of en)if(e.G&&!e.ab)e.G.zu=1}, // der Verband zieht davon
 boe(o){RI.wz=o.v;RI.wt=o.d||5;for(const e of en)if(e.G)e.zx=rr(-34,34);snd('wisch',{v:.8,x:o.v>0?100:380})},
 kehre(o){RI.kt=2.2;RI.kv=o.v;P.rock=.8;snd('wisch',{v:1})},
 abdreh1(o){const a=al.find(a=>a.pid===o.id);if(a&&flying(a)){a.st='leave';a.heim=1;a.vx=60;a.vy=80}},
 jenach(o){radio(...(riGenug()?o.ja:o.nein))},
 abwurf(){for(const e of en)if(e.G&&!e.dead&&e.nd<0)for(let i=0;i<12;i++)RI.bo.push({e,q:-i*.13-R()*.05,x:0,y:0,l:0})},
 ramm(){const a=al.find(a=>a.who==='sho'&&flying(a)),e=en.find(e=>e.ziel&&!e.dead);if(!a||!e)return;a.st='ramm';a.q=0;a.sx=a.x;a.sy=a.y;a.zi=e},
});
function riGun(e,dt){const d=e.d;if(RI.ph){e.bu=null;return}if(e.bu){const b=e.bu;if((b.t-=dt)<=0){b.t=.085;const[x,y]=riOrt(e,b.s,b.f);muzzle(x,y,3);eShot(x,y,b.a+rr(-.035,.035),d.tv);if(--b.n<=0)e.bu=null}return}
 if(P.dead>0||e.y<-XT-60||e.y>H+30||(e.fc-=dt)>0||RI.fg>lt)return;
 let T=P;const jg=al.filter(a=>a.jagd&&flying(a)&&Math.hypot(a.x-e.x,a.y-e.y)<300);if(jg.length&&R()<.4)T=jg[R()*jg.length|0];
 const[s,f]=riLok(e,T.x,T.y),q=Math.hypot(s,f)*e.gs,w=Math.atan2(Math.abs(s),-f),Z=w<.62?d.tur.heck:w<2.1?d.tur.seite:d.tur.bug;
 if(q>470||q<105){e.fc=.3;return}
 e.fc=Z.rate*DIF[dif].fr*rr(.8,1.25)*(e.ab?1.7:1);e.ax=rr(-34,34);e.ay=rr(-34,34);const[x,y]=riOrt(e,0,Z.f),[ax,ay]=aimAt({x,y,ax:e.ax,ay:e.ay},T,d.tv*DIF[dif].bv,cl2(d.acc*DIF[dif].acc,0,1));
 RI.fg=lt+.75*DIF[dif].fr;e.bu={n:Z.n,t:0,s:0,f:Z.f,a:Math.atan2(ay-y,ax-x)}}
function upRiese(e,dt){const G=e.G,ox=e.x,oy=e.y;if(G.up!==lt){G.up=lt;G.t+=dt;
  const v=G.m?-(G.zu?95:RI.ph?46:G.y>470?88:G.v+(G.y-120)*.02):G.v;G.vy=G.vy==null?v:G.vy+(v-G.vy)*Math.min(1,dt*1.1);G.y+=G.vy*dt}
 if(e.ab){e.abt=(e.abt||0)+dt;const k=Math.min(1,e.abt/3);e.y+=(G.m?mix2(G.vy,46,k):G.vy*(1+.2*k))*dt;e.x+=e.abx*30*k*dt;e.gs=Math.max(.5,e.gs-dt*.014*k);e.rot=(e.nd<0?Math.PI:0)+e.abx*-e.nd*.16*k}
 else{e.sx=(e.sx||0)+(e.zx+RI.w*.35-(e.sx||0))*Math.min(1,dt*.7);e.x=e.x0+e.sx+Math.sin(e.t*.5+e.ph)*5;e.y=G.y+e.oy+Math.sin(e.t*.37+e.ph*2)*5;e.rot=(e.nd<0?Math.PI:0)+cl2((e.x-ox)/Math.max(dt,.001)*.0035,-.1,.1)}
 e.vx=(e.x-ox)/Math.max(dt,.001);e.vy=(e.y-oy)/Math.max(dt,.001);
 for(let i=0;i<4;i++)if(e.mot[i]<=0){const[x,y]=riOrt(e,RMOT[i][0],RMOT[i][1]-20);if(R()<dt*22)fx.push({x:x+rr(-3,3),y,vx:rr(-6,6)+RI.w*.3,vy:e.nd<0?V*.8+60:rr(-20,20),life:1.5,m:1.5,r:rr(7,12),k:1,dk:1});if(R()<dt*18)fx.push({x:x+rr(-3,3),y:y+rr(-3,3),vx:rr(-6,6),vy:-e.nd*60,life:.22,m:.22,r:rr(5,9),k:6})}
 riGun(e,dt);if(e.t>3&&(e.nd<0&&e.y<-XT-120||e.nd>0&&e.y>H+XB+120||e.ab&&(e.y>H+XB+120||e.x<-150||e.x>W+150)))e.dead=1}
const mix2=(a,b,k)=>a+(b-a)*k;
/* Shō: kein Kreisen, kein Zögern, drei Sekunden */
function upRamm(a,dt){const e=a.zi;a.q+=dt;const u=Math.min(1,a.q/3.4),k=u*u*(3-2*u)*.35+u*u*.65,[tx2,ty2]=riOrt(e,-14,16),mx=a.sx+(tx2-a.sx)*.2+40,ox=a.x,oy=a.y;
 a.x=(1-k)*(1-k)*a.sx+2*k*(1-k)*mx+k*k*tx2;a.y=(1-k)*(1-k)*a.sy+2*k*(1-k)*(a.sy-60)+k*k*ty2;a.gs=1-(1-e.gs)*u;if(dt>0&&Math.hypot(a.x-ox,a.y-oy)>.2)a.rot=Math.atan2(a.y-oy,a.x-ox)-Math.PI/2;
 if(u<1)return;a.st='fall';a.lost=1;a.vx=rr(-20,20);a.vy=20;a.spin=1.6;a.gs=e.gs;e.byP=0;e.byK=0;e.byJ=0;e.ziel=0;const pk=P.kills;kill(e);P.kills=pk;debris(a.x,a.y,9,110);
 RI.ph=1;RI.t=0;RI.sieg=riGenug();P.halt=1;P.cf=0;P.inv=999;eb=[];pb=[];RAD=null;ZG={ph:1}} // ZG: Ton gedämpft, Musik schweigt, Knöpfe weg
function upRiesen(dt){if(!RI||st!=='play')return;const g0=RI.L.gipfel;if(g0)RI.gy+=V*g0.par*dt;
 if(RI.wt>0&&(RI.wt-=dt)<=0)RI.wz=0;RI.w+=(RI.wz-RI.w)*Math.min(1,dt*1.3);
 if(Math.abs(RI.w)>1){const v=RI.w*1.15*dt;for(const b of pb)b.x+=v;for(const b of eb)b.x+=v}
 if(RI.kt>0){const k=RI.kt;RI.kt-=dt;if(k>1.1&&RI.kt<=1.1){V=VT=RI.kv;RI.gy=9e3;for(const e of en)if(e.G&&e.nd>0)e.dead=1;eb=[]}}
 for(const s of RI.eis){s[0]+=(RI.w*5+14)*s[2]*dt;s[1]+=(V*1.3+240)*s[2]*dt;if(s[1]>H+XB+20){s[1]=-XT-30;s[0]=R()*W}if(s[0]>W+20)s[0]-=W+40;else if(s[0]<-20)s[0]+=W+40}
 for(const b of RI.bo){b.q+=dt;if(b.q<0)continue;if(!b.l){const[x,y]=riOrt(b.e,rr(-3,3),0);b.x=x;b.y=y;b.l=1}b.y+=(V*.18+b.q*16)*dt;if(b.q>2.6){b.weg=1;fx.push({x:b.x,y:b.y,vx:0,vy:V,life:.7,m:.7,r:5,k:1,wt:1})}}RI.bo=RI.bo.filter(b=>!b.weg&&(b.q>=0||!b.e.dead));
 if(!RI.ph||P.dead>0)return;const q=RI.t+=dt,r=RI.L.ramm;P.inv=999;for(const a of al)if(a.jagd&&flying(a)&&q>2){a.st='leave';a.vx=(a.x<W/2?-1:1)*70;a.vy=60;a.heim=1}
 for(let i=0;i<r.length;i++)if(q>r[i][0]&&!RI.sag['r'+i]){RI.sag['r'+i]=1;const s=r[i][RI.sieg?1:2];if(s)radio(...s)}
 if(q>RI.L.dauer){const jl=al.filter(a=>a.jagd&&a.lost).length,n=RI.n;endMission(RI.sieg?1:0,RI.sieg?0:'Der Verband ist durch');if(RES)RES.rows=[['B-29 über Tokio',72],['Bomber abgedrängt',n],['Raiden verloren',jl],['Munition übrig',P.mg+' / '+P.ca],['Kusaka','nicht zurück']]}}
/* ---- Bilder: Berg über den Wolken, Kondensstreifen der vier Motoren, Eisnadeln, Reif am Kanzelglas ---- */
let FUJ=null,FRO=null,KST=null;
function fujiBau(){if(FUJ||!can3)return;const n=420,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),o=x.createImageData(n,n),p=o.data,vn=Plane3D.vnoise,ss=(a,b,t)=>{t=cl2((t-a)/(b-a),0,1);return t*t*(3-2*t)};
 const hh=(X,Y)=>{const wx=X+16*(vn(X*.02,Y*.02,11)-.5)+5*(vn(X*.07,Y*.07,12)-.5),wy=Y+16*(vn(X*.02,Y*.02,13)-.5)+5*(vn(X*.07,Y*.07,14)-.5),dx=(wx-190)/182,dy=(wy-190)/174,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx),kr=.07+.014*Math.sin(a*3+1);
  const g1=vn(Math.cos(a)*4+20,Math.sin(a)*4+20,r*2)-.5,g2=vn(Math.cos(a)*13+40,Math.sin(a)*13+40,r*4)-.5,g3=vn(Math.cos(a)*30+70,Math.sin(a)*30+70,r*7)-.5; // Rücken, Rinnen, feine Rillen
  let h=1.15*Math.pow(Math.max(0,1.05-r),1.35)+(g1*.075+g2*.032*ss(.12,.5,r)+g3*.016*ss(.25,.6,r))*ss(.04,.3,r);if(r<kr)h-=(1-r/kr)*.1;return[h,r,g2*.6+g3*.75-g1*.35]};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const[h,r,ri]=hh(i,j),q=(j*n+i)*4;
  const sx=(i-190)*.72+(j-190)*.69,sy=Math.abs(-(i-190)*.69+(j-190)*.72),sb=Math.max(1,(226-sx)*.62),sw=sx>40?.3*(1-ss(130,224,sx))*(1-ss(.45,1,sy/sb)):0; // Schatten auf der Wolkendecke
  const wo=vn(i*.02,j*.02,5)*.6+vn(i*.06,j*.06,6)*.28+vn(i*.16,j*.16,8)*.12,al=1-ss(-.16,.12,r-.52-wo*.42);
  if(al<=.004){p[q]=44;p[q+1]=54;p[q+2]=72;p[q+3]=255*sw;continue}
  const gx=hh(i+1.5,j)[0]-h,gy=hh(i,j+1.5)[0]-h,L0=cl2(.5+(gx*.75+gy*.62)*30,0,1),fels=ss(.06,.24,ri+(r-.62)*.55)*ss(.3,.6,r)*.62,f=1+.05*(vn(i*.6,j*.6,9)-.5),K=mix2(.55,1,L0),du=ss(.45,.95,r)*.35;
  let R1=mix2(100,204,L0),G1=mix2(112,207,L0),B1=mix2(138,208,L0);R1=mix2(R1,92*K,fels);G1=mix2(G1,88*K,fels);B1=mix2(B1,94*K,fels);R1=mix2(R1,150,du);G1=mix2(G1,157,du);B1=mix2(B1,170,du); // unten Dunst
  p[q]=R1*f;p[q+1]=G1*f;p[q+2]=B1*f;p[q+3]=255*Math.max(al,sw*(1-al))}
 x.putImageData(o,0,0);FUJ=c}
function frostBau(){if(FRO||!can3)return;const n=170,c=document.createElement('canvas');c.width=c.height=n*2;const x=c.getContext('2d');x.scale(2,2);x.lineCap='round';const ast=(X,Y,a,l,t)=>{for(let i=0;i<9;i++){const X2=X+Math.cos(a)*l/9,Y2=Y+Math.sin(a)*l/9;x.strokeStyle=`rgba(226,234,240,${.2*(1-i/10)*(1-Math.hypot(X,Y)/(n*1.15))})`;x.lineWidth=t*(1-i/11);x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();if(t>.5&&i>0)for(const s of[-1,1])ast(X2,Y2,a+s*rr(.5,1.1),l*rr(.12,.4)*(1-i/12),t*.42);X=X2;Y=Y2;a+=rr(-.09,.09)}};
 for(let i=0;i<26;i++){const u=R(),h=R()<.5;ast(h?u*n*.8:-2,h?-2:u*n*.8,h?Math.PI/2+rr(-.7,.5):rr(-.5,.7),rr(24,72)*(1-u*.6),1.5)}
 const q=x.createRadialGradient(0,0,10,0,0,n);q.addColorStop(0,'rgba(214,224,232,.32)');q.addColorStop(1,'rgba(214,224,232,0)');x.fillStyle=q;x.fillRect(0,0,n,n);FRO=c}
function kstBau(){const c=document.createElement('canvas');c.width=24;c.height=256;const x=c.getContext('2d');if(!x.createImageData){KST=c;return c}const o=x.createImageData(24,256),p=o.data;for(let j=0;j<256;j++)for(let i=0;i<24;i++){const u=j/255,w=.28+.72*Math.pow(u,.6),d=Math.abs((i-11.5)/12)/w,q=(j*24+i)*4;p[q]=236;p[q+1]=239;p[q+2]=241;p[q+3]=255*Math.max(0,1-d*d)*Math.min(1,u*9)*Math.pow(1-u,1.1)*.62*(.75+.5*Plane3D.vnoise(i*.2,j*.09,7))}x.putImageData(o,0,0);return KST=c}
/* unter den Maschinen: Gipfel, fallende Bomben, Kondensstreifen */
function drawRiesenU(){if(!RI)return;if(FUJ&&RI.gy<H+XB){const G=RI.L.gipfel;g.drawImage(FUJ,G.x-G.b/2,RI.gy,G.b,G.b)}
 g.fillStyle='#23272b';for(const b of RI.bo)if(b.l){const q=Math.max(.3,1-b.q*.26);g.beginPath();g.ellipse(b.x,b.y,2*q,5.4*q,0,0,TAU);g.fill()}
 if(!can3)return;const k=KST||kstBau();for(const e of en)if(e.G&&!e.dead)for(let i=0;i<4;i++)if(e.mot[i]>0){const[x,y]=riOrt(e,RMOT[i][0],-12),b=(i%3?15:17)*e.gs,l=430;g.save();g.translate(x,y);if(e.nd>0)g.scale(1,-1);g.rotate(cl2(-RI.w*.0022,-.2,.2)*(e.nd>0?-1:1));g.globalAlpha=e.ab?.5:.85;g.drawImage(k,-b/2,0,b,l);g.restore()}g.globalAlpha=1}
/* über den Maschinen: Eisnadeln im Wind, Schleier der Kehre, Reif in den Ecken */
function drawRiesenO(){if(!RI)return;g.strokeStyle='rgba(232,238,242,.26)';g.lineWidth=1.1;g.beginPath();const kx=(RI.w*5+14)*.045,ky=(V*1.3+240)*.045;for(const[x,y,q]of RI.eis){g.moveTo(x,y);g.lineTo(x-kx*q,y-ky*q)}g.stroke();
 if(FRO){const a=.25+.6*Math.min(1,lt/70);for(const[x,y,sx,sy]of[[0,-XT,1,1],[W,-XT,-1,1],[0,H+XB,1,-1],[W,H+XB,-1,-1]]){g.save();g.translate(x,y);g.scale(sx,sy);g.globalAlpha=a*(sy<0?.75:1);g.drawImage(FRO,0,0,170,170);g.restore()}g.globalAlpha=1}
 if(RI.kt>0)full(`rgba(206,212,218,${(.94*Math.sin(Math.min(1,RI.kt/2.2)*Math.PI)).toFixed(3)})`)}

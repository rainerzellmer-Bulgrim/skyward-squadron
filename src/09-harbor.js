/* ===== HAFEN: eigene Schiffe und Flakstellungen, eigenes Flakfeuer, Tiefangriff der B-25 ===== */
/* Eigene Einheiten am Boden stehen im Gelände (terrain.own: [Verbündeter, x, d, Zusatz]) und laufen mit dem Boden nach unten.
   Sie sind Verbündete (al) mit st 'ship' (fährt oder ankert), 'sink' (sinkt), 'past' (aus dem Bild, gilt als gerettet). */
const isOwn=a=>!!(a.d.ship||a.d.g);
function spawnOwn(k,x,d,o={}){const D=AL[k];al.push({k,d:D,x,y:H+TER.D-d,hp:D.hp,mhp:D.hp,st:'ship',t:0,ta:-Math.PI/2,hit:0,gc:rr(.5,1.5)*(D.aa?D.aa.rate:1),rot:0,gs:1,own:1,...o})}
/* Wie viele eigene Schiffe die Mission hat und wie viele davon verloren sind (auch die noch nicht im Bild) */
function ownShips(){const L=TER.L||{},all=(L.own||[]).filter(o=>AL[o[0]].ship).length,lost=al.filter(a=>a.own&&a.d.ship&&a.lost).length;return{all,lost,left:all-lost}}
function upOwn(a,dt){a.t+=dt;a.hit-=dt;const d=a.d;if(a.zug!=null)return; // der Zug fährt in upZug (08-zug.js)
 if(a.st==='past'||a.st==='gone')return;
 if(a.si&&a.st==='ship')siFahrt(a,dt);else a.y+=(V+(LEVELS[lvl].fest||SI&&a.lost?0:d.dv||0))*dt;if(d.ship&&!LEVELS[lvl].fest)trail(a,dt);
 if(a.y>H+XB+(d.wl||60)+40){a.st=a.st==='sink'||a.st==='burnt'?'gone':'past';return}
 if(a.st==='burnt'){if(R()<dt*7)fx.push({x:a.x+rr(-10,10),y:a.y+rr(-8,8),vx:rr(4,14),vy:V*.92,life:rr(2,3),m:3,r:rr(10,18),k:1,dk:1});if(R()<dt*8)fx.push({x:a.x+rr(-8,8),y:a.y+rr(-6,6),vx:0,vy:V,life:.35,m:.35,r:rr(5,9),k:6});return} // ausgebrannt: Feuer und Rauch
 if(a.st==='sink'){a.sk=(a.sk||0)+dt;if(R()<dt*14)fx.push({x:a.x+rr(-d.wr,d.wr)*.6,y:a.y+rr(-d.wl,d.wl)*.6,vx:rr(-6,6),vy:V*.9,life:1.8,m:1.8,r:rr(10,18),k:1,dk:1});
  if(R()<dt*6)fx.push({x:a.x+rr(-d.wr,d.wr)*.5,y:a.y+rr(-d.wl,d.wl)*.5,vx:0,vy:V,life:.3,m:.3,r:rr(6,10),k:6});if(a.sk>9)a.st='gone';return}
 if(d.ship&&a.hp<a.mhp)dmgSmoke(a.x+rr(-4,4),a.y-d.wl*.2,a.hp/a.mhp,dt,1.4);
 ownFlak(a,dt)}
/* Eigene Flak: Granate mit Zeitzünder auf den vorausberechneten Punkt eines Angreifers; trifft Gegner in der Nähe der Sprengwolke.
   Dazu die leichte 25-mm-Flak (aa.mg): kurze Stöße mit Leuchtspur. Abschüsse der Flak zählen nicht für Ren. */
function ownFlak(a,dt){const A=a.d.aa;if(!A||a.y<-XT+10||a.y>H+XB-20)return;if(A.mg)ownMg(a,A.mg,dt);if((a.gc-=dt)>0)return;a.gc=A.rate*rr(.8,1.25);
 const[t,m]=flakTgt(a,A.rng);if(!t)return;snd(A.r>=30?'aa5':'aa25',{x:a.x,y:a.y,v:.8,rj:.1});
 const v=velOf(t),T=m/320,sc=A.sc*(1-A.acc*.6);for(let i=0;i<(A.n||1);i++){const bx=t.x+v[0]*T+rr(-sc,sc),by=t.y+v[1]*T+rr(-sc,sc);a.ta=Math.atan2(by-a.y,bx-a.x);
  const q=d=>d[i%d.length]||[0,0],[mx,my]=a.d.fl?a.d.fl[R()*a.d.fl.length|0]:a.d.tu.length?q(a.d.tu):[0,0];muzzle(a.x+mx+Math.cos(a.ta)*12,a.y+my+Math.sin(a.ta)*12,a.d.ship?5:4);ev.push({t:T+i*.09,f:()=>ownBurst(bx,by,A.r,A.dm)})}}
function flakTgt(a,rng){let t=null,m=rng*rng;for(const e of en){if(e.dead||e.d.g||e.st==='out'||e.y<-XT+10||e.y>H+XB-40)continue;const q=(e.x-a.x)**2+(e.y-a.y)**2;if(q<m){m=q;t=e}}return[t,Math.sqrt(m)]}
function ownBurst(x,y,r,dm){snd('flak',{x,y,rj:.12,v:.45});fx.push({x,y,vx:rr(-8,8),vy:V*.6,life:1.5,m:1.5,r:r*.95,k:4},{x,y,vx:0,vy:0,life:.16,m:.16,r:r*.8,k:5});
 for(const e of en)if(!e.dead&&!e.d.g&&(e.x-x)**2+(e.y-y)**2<r*r){e.byP=e.byK=e.byJ=false;e.byF=true;hurt(e,dm)}}
function ownMg(a,M,dt){a.mc=(a.mc??rr(0,M.rate))-dt;if(a.mc>0)return;if(!(a.mn>0)){const[t]=flakTgt(a,M.rng);if(!t){a.mc=.3;return}a.mt=t;a.mn=M.n;a.mo=rr(-.8,.8)}
 const t=a.mt;if(!t||t.dead||t.st==='out'){a.mn=0;a.mc=.4;return}
 const oy=(a.d.wl||0)*a.mo*.7,x=a.x+(a.d.fl?(t.x<a.x?-1:1)*a.d.wr*.7:0),y=a.y+oy,v=velOf(t),q=Math.hypot(t.x-x,t.y-y)/560,an=Math.atan2(t.y+v[1]*q-y,t.x+v[0]*q-x)+rr(-.07,.07);if(!a.d.tu.length||!a.d.ship)a.ta=an;
 pb.push({x,y,vx:Math.cos(an)*560,vy:Math.sin(an)*560,d:1,k:0,al:1,fl:1,nh:M.rng*1.25/560});muzzle(x,y,3);if(a.mn===M.n)snd('aa25',{x,y,v:.4,rj:.15});a.mc=--a.mn>0?.085:M.rate*rr(.7,1.4)}
/* Drehbuch: Sperrfeuer der Batterien rund um den Hafen. Sprengwolken über der Einflugschneise, dur = Sekunden, n = Dichte; Ren wird davon nicht getroffen */
let SPR=null;MEV.sperr=o=>{SPR={t:o.dur||8,c:0,n:o.n||1}};
function upSperr(dt){if(!SPR)return;if((SPR.t-=dt)<=0){SPR=null;return}if((SPR.c-=dt)>0)return;SPR.c=rr(.16,.34)/SPR.n;ownBurst(rr(20,W-20),rr(-XT*.7,H*.42),rr(20,30),1.5)}
/* Drehbuch: Phosphorbomben auf die Flak am Ufer. Weiße Rauchballen decken die Stellungen zu, sie schweigen so lange */
MEV.phos=o=>{for(const a of al)if(a.own&&!a.d.ship&&a.st==='ship'&&a.y>-XT-160&&a.y<H*.75){a.gc=a.mc=o.dur||8;a.mn=0;
 for(let i=0;i<26;i++)ev.push({t:.3+i*.28+R()*.2,f:()=>{if(i<3)snd('puff',{x:a.x,y:a.y});fx.push({x:a.x+rr(-26,26),y:a.y+rr(-20,20),vx:rr(-4,12),vy:V*.95,life:rr(2.4,3.6),m:3.6,r:rr(14,24),k:1,wt:1});
  if(i<8)for(let j=0;j<3;j++){const w=rr(0,TAU);fx.push({x:a.x,y:a.y,vx:Math.cos(w)*rr(50,110),vy:Math.sin(w)*rr(50,110)+V,life:rr(.5,.9),m:.9,r:rr(3,6),k:1,wt:1})}}})}};
/* Treffer an einem eigenen Schiff: Funken, Rauch nach Zustand, bei hp 0 sinkt es */
function shipHit(a,dm,q){if(a.si){siHit(a,dm,q);return}if(a.zug!=null){zugHit(a,dm,q);return}if(a.k==='bruecke'){brueckeHit(a,dm);return}if(a.lost||a.st!=='ship'||a.inv)return;if(!q){a.hit=.08;snd('hitShip',{x:a.x,y:a.y,rj:.15})}a.hp-=dm*DIF[dif].ad*1.5;if(R()<(q?.1:.5))hitFx(a.x+rr(-a.d.wr,a.d.wr)*.6,a.y+rr(-a.d.wl,a.d.wl)*.6,.8);if(a.hp<=0)shipDown(a)}
function shipDown(a){a.lost=1;if(a.d.ship&&LEVELS[lvl].fest){schiffBrennt(a);return}if(!a.d.ship){a.st='burnt';boom(a.x,a.y,1.3);debris(a.x,a.y,8,110);tx.push({x:a.x,y:a.y-40,s:a.d.lost||'Zerstört',c:'#c45a4c',life:2.4});if(a.pid)objSet(a.pid,'fail');return}
 a.st='sink';boom(a.x,a.y,1.4);if(a.d.boom)blast(a);for(let i=0;i<4;i++)ev.push({t:.4+i*.5,f:()=>boom(a.x+rr(-a.d.wr,a.d.wr)*.5,a.y+rr(-a.d.wl,a.d.wl)*.6,.8)});
 tx.push({x:a.x,y:a.y-40,s:a.k==='tanker'?'Tanker verloren':'Schiff verloren',c:'#c45a4c',life:2});if(a.pid)objSet(a.pid,'fail');
 zuViele('Zu viele Schiffe verloren')}
function zuViele(s){const G=LEVELS[lvl].goal;if(G&&G.t==='ships'&&ownShips().left<G.need[dif])ev.push({t:2.4,f:()=>endMission(0,s)})}
/* Level.fest: Schiffe im flachen Hafen sinken nicht, sie brennen und fallen aus (Kure, März 1945) */
function schiffBrennt(a){a.st='burnt';boom(a.x,a.y,1.4);for(let i=0;i<4;i++)ev.push({t:.4+i*.5,f:()=>boom(a.x+rr(-a.d.wr,a.d.wr)*.5,a.y+rr(-a.d.wl,a.d.wl)*.6,.8)});tx.push({x:a.x,y:a.y-40,s:'Schwer getroffen',c:'#c45a4c',life:2});zuViele('Zu viele Schiffe schwer getroffen')}
function drawOwn(){for(const a of al)if(a.own&&(a.st==='ship'||a.st==='sink'||a.st==='burnt')&&a.y>-XT-120&&a.y<H+XB+140){if(a.zug!=null||a.d.draw==='none')continue;if(a.d.draw==='revet'){drawRevet(a);continue}if(!S[a.d.s]){if(typeof needArt==='function'&&ARTS[a.d.s])needArt(a.d.s);continue}
 if(a.d.ship){const k=a.st==='sink'?Math.max(.25,1-a.sk/9):1;g.save();g.globalAlpha=k;drawGround(a);g.restore();if(a.st==='sink'){g.fillStyle=`rgba(12,14,16,${.35*(1-k)+.2})`;g.beginPath();g.ellipse(a.x,a.y,a.d.wr*1.2,a.d.wl*1.05,0,0,TAU);g.fill()}}
 else drawGround(a)}}

/* B-25 im Tiefangriff: hält in Masthöhe auf ein Schiff zu, beschießt es mit den starren Bugwaffen, wirft eine Bombe, die über das Wasser springt,
   zieht danach über die Masten und fliegt weiter. Der Rückenturm schießt auf Ren, wenn er von hinten oder seitlich kommt. */
function shipTargets(e){const w=e.tgt||e.d.tgt||'ship';return al.filter(a=>a.own&&a.st==='ship'&&(w==='ship'?a.d.ship:w==='gnd'?a.d.tgt:w==='zug'?a.zug!=null&&!BZ.deck&&!BZ.aus&&a.zug===(e.zi??=R()<.5?0:1+(R()*BZ.L.wag|0)):w==='bruecke'?a.k==='bruecke'&&BZ.br&&!BZ.aus:a.d.ship||a.d.tgt)&&a.y>e.y+60&&a.y<H+40)} // tgt: 'ship' Schiffe, 'gnd' Ziele am Flugfeld
function initStrafer(e){e.hd=Math.PI/2;e.gs=e.d.dive?e.d.dive.gs:e.d.gs;e.sp=1;e.tc=rr(.3,.9)*(e.d.tur?e.d.tur.rate:1);e.hp0=e.hp}
function upStrafer(e,dt){const d=e.d;if(e.hd==null)initStrafer(e);
 if(!e.tg||e.tg.st!=='ship'||e.tg.y<e.y+20){ // höchstens zwei Mitchells je Schiff, die zweite versetzt daneben; die übrigen halten ihre Bahn
  const by=t=>en.filter(o=>o!==e&&!o.dead&&o.tg===t),c=shipTargets(e).filter(t=>by(t).length<(t.d.viel||2)).sort((a,b)=>Math.abs(a.x-e.x)+(a.y-e.y)*.3+by(a).length*90-(a.d.viel?220:0)-Math.abs(b.x-e.x)-(b.y-e.y)*.3-by(b).length*90+(b.d.viel?220:0));
  e.tg=c[0]||null;e.bombed=0;e.off=0;if(e.tg){const o=by(e.tg)[0];if(o)e.off=(e.x>=o.x?1:-1)*40}}
 const T=e.tg;let want=Math.PI/2;
 if(T){const tx=T.x+(e.off||0),ty=T.y+V*.6;want=Math.atan2(ty-e.y,tx-e.x);want=cl2(want,Math.PI/2-.75,Math.PI/2+.75)} // nie gegen die Flugrichtung
 if(!T||e.bombed||Math.hypot(T.x-e.x,T.y-e.y)>230)for(const o of en)if(o!==e&&!o.dead&&o.d.ai==='strafer'){const dx=e.x-o.x,dy=e.y-o.y;if(dx*dx+dy*dy<90*90)want+=(dx>=0?-1:1)*.7*(1-Math.hypot(dx,dy)/90)} // Abstand in der Kette: nicht übereinander fliegen (Winkel wächst nach links); im Zielanflug zählt nur das Schiff
 if(e.hp<e.hp0*.35)want=Math.PI/2; // schwer getroffen: nur noch geradeaus heraus
 let dh=((want-e.hd+Math.PI)%TAU+TAU)%TAU-Math.PI;e.hd+=cl2(dh,-d.tr*dt,d.tr*dt);
 e.vx=Math.cos(e.hd)*d.vy;e.vy=Math.sin(e.hd)*d.vy;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=e.hd-Math.PI/2;
 const gt=e.bombed?d.gs+.12:d.dive&&(!T||Math.hypot(T.x-e.x,T.y-e.y)>d.dive.at)?d.dive.gs:d.gs;e.gs+=(gt-e.gs)*Math.min(1,dt*(d.dive?2.2:1.5)); // Helldiver: hoch anfliegen, über dem Ziel abkippen; nach dem Wurf hochziehen
 if(T&&!e.bombed){const dx=T.x-e.x,dy=T.y-e.y,dist=Math.hypot(dx,dy),al2=Math.abs(((Math.atan2(dy,dx)-e.hd+Math.PI)%TAU+TAU)%TAU-Math.PI);
  if(dist<d.nose.rng&&al2<.3){shipHit(T,d.nose.dps*dt,1);e.nf=(e.nf||0)-dt;if(e.nf<=0){e.nf=.07;const nx=e.x+Math.cos(e.hd)*d.r*.8,ny=e.y+Math.sin(e.hd)*d.r*.8;muzzle(nx,ny,4);const a2=e.hd+rr(-.05,.05);eb.push({x:nx,y:ny,vx:Math.cos(a2)*d.nose.v,vy:Math.sin(a2)*d.nose.v,k:0,d:0,nh:dist/d.nose.v})}}
  if(!d.bomb&&dist<70)e.bombed=1; // Hellcat ohne Bombe: nach dem Überflug hochziehen
  if(d.bomb&&dist<d.bomb.rng&&al2<.35){e.bombed=1;const bx=e.x,by=e.y,hit=R()<d.bomb.acc*(DIF[dif].acc+.2),tx2=T.x+rr(-6,6),ty2=T.y+rr(-10,10);
   ev.push({t:.25,f:()=>{if(!d.fall)splash((bx+tx2)/2,(by+ty2)/2+V*.25,.45)}},{t:.55,f:()=>{if(hit&&T.st==='ship'){boom(T.x,T.y,1);shipHit(T,d.bomb.dm);debris(T.x,T.y,6,90)}else{const x=tx2+rr(-20,20),y=ty2+V*.55+rr(-30,30);if(overLand(x,y))groundHit(x,y,.8);else splash(x,y,1)}}})}}
 if(d.tur&&P.dead<=0&&(e.tc-=dt)<=0){const dx=P.x-e.x,dy=P.y-e.y,dist=Math.hypot(dx,dy),beh=-(Math.cos(e.hd)*dx+Math.sin(e.hd)*dy)/(dist||1);
  if(dist<d.tur.rng&&dist>d.tur.min&&beh>d.tur.arc){e.tc=d.tur.rate*DIF[dif].fr*rr(.8,1.2);const v=P.vx||0,w=P.vy||0,t2=dist/d.tur.v*d.tur.acc*DIF[dif].acc,a=Math.atan2(P.y+w*t2-e.y,P.x+v*t2-e.x);
   for(let i=0;i<d.tur.n;i++)eShot(e.x,e.y,a+(i-(d.tur.n-1)/2)*.05+rr(-d.tur.sp,d.tur.sp),d.tur.v,0);muzzle(e.x+Math.cos(a)*8,e.y+Math.sin(a)*8,3)}else e.tc=.2}}
/* Vulkan: Rauchsäule über dem Krater (terrain.plume: [x, d, Stärke]) und feiner Ascheregen über dem ganzen Gefecht (Level ash) */
function plumes(dt){for(const[x,d,k,f]of TER.L.plume){const y=H+TER.D-d;if(y<-XT-140||y>H+XB+60)continue; // f: Brand am Boden statt Vulkan (kleiner, mit Flammen)
 if(f){if(R()<dt*7)fx.push({x:x+rr(-6,6),y:y+rr(-5,5),vx:rr(6,16),vy:V*.95,life:rr(2.2,3),m:3,r:rr(12,22)*k*2,k:1,dk:1});if(R()<dt*10)fx.push({x:x+rr(-7,7),y:y+rr(-5,5),vx:0,vy:V,life:.3,m:.3,r:rr(5,9),k:6});continue}
 if(R()<dt*9*k)fx.push({x:x+rr(-14,14),y:y+rr(-12,12),vx:rr(10,26),vy:V*.92,life:rr(3,4.2),m:4.2,r:rr(18,30)*k,k:1,dk:1})}}
function ashFall(){g.fillStyle='rgba(146,142,134,.32)';for(let i=0;i<70;i++){const s=(i*0.618)%1,x=((i*97+lt*(10+s*12))%(W+20))-10,y=((i*173+lt*(34+s*26))%(VH()+20))-10-XT;g.fillRect(x,y,1.6+s,1.6+s)}}
/* Munitionsschiff: die Ladung geht hoch. Feuerball, Druckwelle und Trümmer; wer zu nah fliegt, wird getroffen, auch die Angreifer */
function blast(a){const x=a.x,y=a.y;snd('blast',{x});shk=Math.max(shk,16);flash=Math.max(flash,.7);fx.push({x,y,vx:0,vy:V,life:.9,m:.9,r:150,k:3},{x,y,vx:0,vy:0,life:.3,m:.3,r:120,k:5});
 for(let i=0;i<7;i++)ev.push({t:i*.12,f:()=>boom(x+rr(-30,30),y+rr(-60,60),1.6)});debris(x,y,24,220);
 for(let i=0;i<10;i++)fx.push({x:x+rr(-20,20),y:y+rr(-40,40),vx:rr(-30,30),vy:V*.9,life:rr(4,6),m:6,r:rr(26,44),k:1,dk:1});
 for(const e of en)if(!e.dead&&!e.d.boss){const q=Math.hypot(e.x-x,e.y-y);if(q<140)hurt(e,e.d.g?20:60*(1-q/180))}
 const q=Math.hypot(P.x-x,P.y-y);if(q<120)hitP(18*(1-q/160));for(const b of al)if(b.own&&b!==a&&b.st==='ship'&&Math.hypot(b.x-x,b.y-y)<110)shipHit(b,30)}
MEV.snd=o=>snd(o.k,o); // Drehbuch: ein Klang, z. B. die Sirene
MEV.blast=o=>{const a=al.find(a=>a.own&&a.tag===o.tag&&a.st==='ship');if(a){a.hp=0;shipDown(a)}}; // Drehbuch: das Munitionsschiff explodiert
MEV.v=o=>{VT=o.v}; // Drehbuch: der Boden zieht schneller oder langsamer durch (Kreisen über dem Flugfeld, dann über die Lagune)
/* Splitterschutzwall am Flugfeld: Erdwall in Hufeisenform, offen zur Rollbahn, darin eine Zero, daneben Hirano */
function drawRevet(a){const s=S[a.d.s],b=a.st==='burnt';g.save();g.translate(a.x,a.y);g.lineCap='round';
 const arc=(r,w,c,ox=0,oy=0)=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(ox,oy,r,Math.PI*.18,Math.PI*.82,true);g.stroke()};
 arc(31,12,'rgba(0,0,0,.3)',4,6);arc(31,12,b?'#3a3128':'#5f5039');arc(29,4,b?'#4a3f32':'#7b6a4e',-1,-2);
 if(s)rot(s,0,4,Math.PI,b?.55:1,.62);else if(typeof needArt==='function'&&ARTS[a.d.s])needArt(a.d.s);g.globalAlpha=1;
 if(b){g.fillStyle='rgba(16,14,12,.55)';g.beginPath();g.ellipse(0,4,22,18,0,0,TAU);g.fill()}
 else{g.fillStyle='#2a2622';g.beginPath();g.arc(17,20,3.2,0,TAU);g.fill();g.fillStyle='#cfc6b0';g.fillRect(14,18.6,6,1.3)} // Hirano mit Stirnband
 if(a.hit>0){g.globalAlpha=.35;g.fillStyle='#d8c8a0';g.beginPath();g.arc(0,0,26,0,TAU);g.fill();g.globalAlpha=1}
 g.restore()}

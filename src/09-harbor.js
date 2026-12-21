/* ===== HAFEN: eigene Schiffe und Flakstellungen, eigenes Flakfeuer, Tiefangriff der B-25 ===== */
/* Eigene Einheiten am Boden stehen im Gelände (terrain.own: [Verbündeter, x, d, Zusatz]) und laufen mit dem Boden nach unten.
   Sie sind Verbündete (al) mit st 'ship' (fährt oder ankert), 'sink' (sinkt), 'past' (aus dem Bild, gilt als gerettet). */
const isOwn=a=>!!(a.d.ship||a.d.g);
function spawnOwn(k,x,d,o={}){const D=AL[k];al.push({k,d:D,x,y:H+TER.D-d,hp:D.hp,mhp:D.hp,st:'ship',t:0,ta:-Math.PI/2,hit:0,gc:rr(.5,1.5)*D.aa.rate,rot:0,gs:1,own:1,...o})}
/* Wie viele eigene Schiffe die Mission hat und wie viele davon verloren sind (auch die noch nicht im Bild) */
function ownShips(){const L=TER.L||{},all=(L.own||[]).filter(o=>AL[o[0]].ship).length,lost=al.filter(a=>a.own&&a.d.ship&&a.lost).length;return{all,lost,left:all-lost}}
function upOwn(a,dt){a.t+=dt;a.hit-=dt;const d=a.d;
 if(a.st==='past')return;
 a.y+=(V+(d.dv||0))*dt;if(d.ship)trail(a,dt);
 if(a.y>H+(d.wl||60)+40){a.st=a.st==='sink'?'gone':'past';return}
 if(a.st==='sink'){a.sk=(a.sk||0)+dt;if(R()<dt*14)fx.push({x:a.x+rr(-d.wr,d.wr)*.6,y:a.y+rr(-d.wl,d.wl)*.6,vx:rr(-6,6),vy:V*.9,life:1.8,m:1.8,r:rr(10,18),k:1,dk:1});
  if(R()<dt*6)fx.push({x:a.x+rr(-d.wr,d.wr)*.5,y:a.y+rr(-d.wl,d.wl)*.5,vx:0,vy:V,life:.3,m:.3,r:rr(6,10),k:6});if(a.sk>9)a.st='gone';return}
 if(d.ship&&a.hp<a.mhp)dmgSmoke(a.x+rr(-4,4),a.y-d.wl*.2,a.hp/a.mhp,dt,1.4);
 ownFlak(a,dt)}
/* Eigene Flak: Granate mit Zeitzünder auf den vorausberechneten Punkt eines Angreifers; trifft Gegner in der Nähe der Sprengwolke */
function ownFlak(a,dt){const A=a.d.aa;if(!A||a.y<10||a.y>H-20||(a.gc-=dt)>0)return;a.gc=A.rate*rr(.8,1.25);
 let t=null,m=A.rng*A.rng;for(const e of en){if(e.dead||e.d.g||e.st==='out'||e.y<20||e.y>H-40)continue;const q=(e.x-a.x)**2+(e.y-a.y)**2;if(q<m){m=q;t=e}}if(!t)return;
 const v=velOf(t),T=Math.sqrt(m)/320,sc=A.sc*(1-A.acc*.6),bx=t.x+v[0]*T+rr(-sc,sc),by=t.y+v[1]*T+rr(-sc,sc);a.ta=Math.atan2(by-a.y,bx-a.x);
 muzzle(a.x,a.y,2.5);ev.push({t:T,f:()=>{fx.push({x:bx,y:by,vx:rr(-8,8),vy:V*.6,life:1.5,m:1.5,r:A.r*.95,k:4},{x:bx,y:by,vx:0,vy:0,life:.16,m:.16,r:A.r*.8,k:5});
  for(const e of en)if(!e.dead&&!e.d.g&&(e.x-bx)**2+(e.y-by)**2<A.r*A.r)hurt(e,A.dm)}})}
/* Treffer an einem eigenen Schiff: Funken, Rauch nach Zustand, bei hp 0 sinkt es */
function shipHit(a,dm,q){if(a.lost||a.st!=='ship'||a.inv)return;if(!q)a.hit=.08;a.hp-=dm*DIF[dif].ad*1.5;if(R()<(q?.1:.5))hitFx(a.x+rr(-a.d.wr,a.d.wr)*.6,a.y+rr(-a.d.wl,a.d.wl)*.6,.8);if(a.hp<=0)shipDown(a)}
function shipDown(a){a.st='sink';a.lost=1;boom(a.x,a.y,1.4);for(let i=0;i<4;i++)ev.push({t:.4+i*.5,f:()=>boom(a.x+rr(-a.d.wr,a.d.wr)*.5,a.y+rr(-a.d.wl,a.d.wl)*.6,.8)});
 tx.push({x:a.x,y:a.y-40,s:a.k==='tanker'?'Tanker verloren':'Schiff verloren',c:'#c45a4c',life:2});if(a.pid)objSet(a.pid,'fail');
 const G=LEVELS[lvl].goal;if(G&&G.t==='ships'&&ownShips().left<G.need[dif])ev.push({t:2.4,f:()=>endMission(0,'Zu viele Schiffe verloren')})}
function drawOwn(){for(const a of al)if(a.own&&(a.st==='ship'||a.st==='sink')&&a.y>-120&&a.y<H+140){if(!S[a.d.s]){if(typeof needArt==='function'&&ARTS[a.d.s])needArt(a.d.s);continue}
 if(a.d.ship){const k=a.st==='sink'?Math.max(.25,1-a.sk/9):1;g.save();g.globalAlpha=k;drawGround(a);g.restore();if(a.st==='sink'){g.fillStyle=`rgba(12,14,16,${.35*(1-k)+.2})`;g.beginPath();g.ellipse(a.x,a.y,a.d.wr*1.2,a.d.wl*1.05,0,0,TAU);g.fill()}}
 else drawGround(a)}}

/* B-25 im Tiefangriff: hält in Masthöhe auf ein Schiff zu, beschießt es mit den starren Bugwaffen, wirft eine Bombe, die über das Wasser springt,
   zieht danach über die Masten und fliegt weiter. Der Rückenturm schießt auf Ren, wenn er von hinten oder seitlich kommt. */
function shipTargets(e){return al.filter(a=>a.own&&a.d.ship&&a.st==='ship'&&a.y>e.y+60&&a.y<H+40)}
function initStrafer(e){e.hd=Math.PI/2;e.gs=e.d.gs;e.sp=1;e.tc=rr(.3,.9)*e.d.tur.rate;e.hp0=e.hp}
function upStrafer(e,dt){const d=e.d;if(e.hd==null)initStrafer(e);
 if(!e.tg||e.tg.st!=='ship'||e.tg.y<e.y+20){ // höchstens zwei Mitchells je Schiff, die zweite versetzt daneben; die übrigen halten ihre Bahn
  const by=t=>en.filter(o=>o!==e&&!o.dead&&o.tg===t),c=shipTargets(e).filter(t=>by(t).length<2).sort((a,b)=>Math.abs(a.x-e.x)+(a.y-e.y)*.3+by(a).length*90-Math.abs(b.x-e.x)-(b.y-e.y)*.3-by(b).length*90);
  e.tg=c[0]||null;e.bombed=0;e.off=0;if(e.tg){const o=by(e.tg)[0];if(o)e.off=(e.x>=o.x?1:-1)*40}}
 const T=e.tg;let want=Math.PI/2;
 if(T){const tx=T.x+(e.off||0),ty=T.y+V*.6;want=Math.atan2(ty-e.y,tx-e.x);want=cl2(want,Math.PI/2-.75,Math.PI/2+.75)} // nie gegen die Flugrichtung
 if(!T||e.bombed||Math.hypot(T.x-e.x,T.y-e.y)>230)for(const o of en)if(o!==e&&!o.dead&&o.d.ai==='strafer'){const dx=e.x-o.x,dy=e.y-o.y;if(dx*dx+dy*dy<90*90)want+=(dx>=0?-1:1)*.7*(1-Math.hypot(dx,dy)/90)} // Abstand in der Kette: nicht übereinander fliegen (Winkel wächst nach links); im Zielanflug zählt nur das Schiff
 if(e.hp<e.hp0*.35)want=Math.PI/2; // schwer getroffen: nur noch geradeaus heraus
 let dh=((want-e.hd+Math.PI)%TAU+TAU)%TAU-Math.PI;e.hd+=cl2(dh,-d.tr*dt,d.tr*dt);
 e.vx=Math.cos(e.hd)*d.vy;e.vy=Math.sin(e.hd)*d.vy;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=e.hd-Math.PI/2;
 e.gs+=((e.bombed?d.gs+.12:d.gs)-e.gs)*Math.min(1,dt*1.5); // nach dem Wurf über die Masten hochziehen
 if(T&&!e.bombed){const dx=T.x-e.x,dy=T.y-e.y,dist=Math.hypot(dx,dy),al2=Math.abs(((Math.atan2(dy,dx)-e.hd+Math.PI)%TAU+TAU)%TAU-Math.PI);
  if(dist<d.nose.rng&&al2<.3){shipHit(T,d.nose.dps*dt,1);e.nf=(e.nf||0)-dt;if(e.nf<=0){e.nf=.07;const nx=e.x+Math.cos(e.hd)*d.r*.8,ny=e.y+Math.sin(e.hd)*d.r*.8;muzzle(nx,ny,4);const a2=e.hd+rr(-.05,.05);eb.push({x:nx,y:ny,vx:Math.cos(a2)*d.nose.v,vy:Math.sin(a2)*d.nose.v,k:0,d:0,nh:dist/d.nose.v})}}
  if(dist<d.bomb.rng&&al2<.35){e.bombed=1;const bx=e.x,by=e.y,hit=R()<d.bomb.acc*(DIF[dif].acc+.2),tx2=T.x+rr(-6,6),ty2=T.y+rr(-10,10);
   ev.push({t:.25,f:()=>splash((bx+tx2)/2,(by+ty2)/2+V*.25,.45)},{t:.55,f:()=>{if(hit&&T.st==='ship'){boom(T.x,T.y,1);shipHit(T,d.bomb.dm);debris(T.x,T.y,6,90)}else splash(tx2+rr(-20,20),ty2+V*.55+rr(-30,30),1)}})}}
 if(P.dead<=0&&(e.tc-=dt)<=0){const dx=P.x-e.x,dy=P.y-e.y,dist=Math.hypot(dx,dy),beh=-(Math.cos(e.hd)*dx+Math.sin(e.hd)*dy)/(dist||1);
  if(dist<d.tur.rng&&dist>d.tur.min&&beh>d.tur.arc){e.tc=d.tur.rate*DIF[dif].fr*rr(.8,1.2);const v=P.vx||0,w=P.vy||0,t2=dist/d.tur.v*d.tur.acc*DIF[dif].acc,a=Math.atan2(P.y+w*t2-e.y,P.x+v*t2-e.x);
   for(let i=0;i<d.tur.n;i++)eShot(e.x,e.y,a+(i-(d.tur.n-1)/2)*.05+rr(-d.tur.sp,d.tur.sp),d.tur.v,0);muzzle(e.x+Math.cos(a)*8,e.y+Math.sin(a)*8,3)}else e.tc=.2}}
/* Vulkan: Rauchsäule über dem Krater (terrain.plume: [x, d, Stärke]) und feiner Ascheregen über dem ganzen Gefecht (Level ash) */
function plumes(dt){for(const[x,d,k]of TER.L.plume){const y=H+TER.D-d;if(y<-140||y>H+60)continue;
 if(R()<dt*9*k)fx.push({x:x+rr(-14,14),y:y+rr(-12,12),vx:rr(10,26),vy:V*.92,life:rr(3,4.2),m:4.2,r:rr(18,30)*k,k:1,dk:1})}}
function ashFall(){g.fillStyle='rgba(146,142,134,.32)';for(let i=0;i<70;i++){const s=(i*0.618)%1,x=((i*97+lt*(10+s*12))%(W+20))-10,y=((i*173+lt*(34+s*26))%(H+20))-10;g.fillRect(x,y,1.6+s,1.6+s)}}

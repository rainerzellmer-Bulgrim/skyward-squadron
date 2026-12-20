/* ===== LOGIK ===== */
/* Gegner erscheinen: Jäger oben (oder unten mit from 's'), Schiffe suchen sich freies Wasser, Ziel eines Jägers: Verbündeter (ta = Index) oder Spieler */
function spawn(ty,x,o={}){const d=EN[ty];if(d.ship&&!d.boss){const wx=waterX(x,o.y??-100,d.wr||20,-(d.wl||40),d.wu||400);if(wx==null)return;x=wx}
 const hp=Math.round(d.hp*DIF[dif].hp),e={ty,d,x,x0:x,y:d.g?-100:o.from=='s'?H+d.r+20:-d.r-20,hp,mhp:hp,t:0,fc:rr(.3,.9),ph:rr(0,6),hit:0,rot:0,f1:1,f2:2,f3:0,sp:0,dir:x<240?1:-1,ta:Math.PI/2,...o};
 if(d.ai=='ftr'){if(o.tg==='strag')e.tg=al.find(a=>a.strag&&flying(a));else if(o.ta!=null)e.tg=al[o.ta];else{const c=al.filter(a=>flying(a)&&(!a.wing||!a.inv));if(c.length&&R()<d.tgt)e.tg=c[R()*c.length|0]}
  const T=tgtOf(e);e.hd=T?Math.atan2(T.y-e.y,T.x-e.x):(o.from=='s'?-Math.PI/2:Math.PI/2);if(o.from=='s')e.hd=cl2(e.hd,-Math.PI*.8,-Math.PI*.2);else e.hd=cl2(e.hd,Math.PI*.2,Math.PI*.8);e.rot=e.hd-Math.PI/2}
 en.push(e);if(d.parts)bossParts(e);if(d.boss){warn=2.5;if(typeof needArt==='function')[d.s,...d.parts.map(p=>p.s)].forEach(k=>needArt(k))}}
/* Waffenzonen eines großen Ziels als eigene Ziele anlegen (Position relativ zum Ziel, aus den Montagepunkten des Modells) */
function bossParts(e){const d=e.d,A=ARTS[d.s],M=d.mounts?{mounts:d.mounts}:Plane3D.MODELS[A.id],yaw=A.yaw||0,c=Math.cos(yaw),sn=Math.sin(yaw);
 const off=([mx,my])=>[(mx*c-my*sn)*A.s,-(mx*sn+my*c)*A.s];
 e.parts=[];e.wrecks=[];e.left=d.parts.length;e.armored=true;e.x=240;e.y=-d.hy-30;e.engLeft=d.parts.filter(p=>p.eng).length;e.p2=0;
 [e.cox,e.coy]=off(M.mounts[d.core.m]);e.smk=(d.smoke||[]).map(i=>off(M.mounts[i]));
 for(const p of d.parts){const[ox,oy]=off(M.mounts[p.m]),hp=Math.round(p.hp*DIF[dif].hp);
  const q={ty:'part',d:{part:1,g:1,ai:'part',bd:d.bd,ram:0,...p},par:e,ox,oy,x:e.x+ox,y:e.y+oy,hp,mhp:hp,t:0,fc:rr(1,2.2),ph:0,hit:0,rot:0,ta:Math.PI/2,f1:1,f2:2,f3:0,sp:0,dir:1};
  e.parts.push(q);en.push(q)}}
/* Kielwasser: Schaumpunkte am Heck bleiben im Wasser liegen und laufen mit dem Meer nach unten */
function trail(e,dt){const tr=e.tr||(e.tr=[]),v=V+22;for(const p of tr){p.y+=v*dt;p.a+=dt}
 if((e.tt=(e.tt||0)-dt)<=0){e.tt=.06;tr.push({x:e.x+rr(-1.5,1.5),y:e.y+(e.d.wl||e.d.r),a:0,s:R()})}
 while(tr.length&&tr[0].a>2.6)tr.shift()}
function boom(x,y,n=1){for(let i=0;i<4+n*5;i++){const a=rr(0,TAU),v=rr(20,120)*n**.5;fx.push({x:x+rr(-8,8)*n,y:y+rr(-8,8)*n,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.4,.9),m:.9,r:rr(14,26)*n**.6,k:0})}
 for(let i=0;i<3+n*2;i++)fx.push({x,y,vx:rr(-40,40),vy:rr(-40,40),life:rr(.8,1.4),m:1.4,r:rr(14,24)*n**.5,k:1});
 for(let i=0;i<6+n*3;i++){const a=rr(0,TAU),v=rr(120,300);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.2,.5),m:.5,r:2,k:2})}
 shk=Math.max(shk,n*3);noise(.25+n*.1,.08+n*.03);tone(120,.2,'sawtooth',.05,40)}
function hurt(e,d){if(e.dead||e.y<-10)return;if(e.armored){e.hit=.03;return}e.hp-=d;e.hit=.06;tone(300,.04,'square',.012);if(e.hp<=0)kill(e)}
/* Abschuss: zählt für den Spieler nur, wenn sein Geschoss den letzten Treffer gesetzt hat */
function kill(e){e.dead=1;if(e.byP&&!e.d.part){P.kills++;objKill(e)}boom(e.x,e.y,e.d.boss?2:e.d.r/22);
 if(!e.d.g&&!e.d.part)for(let i=0;i<5;i++)fx.push({x:e.x+rr(-6,6),y:e.y+rr(-6,6),vx:rr(-20,20),vy:V*.6,life:rr(1,1.8),m:1.8,r:rr(8,14),k:1});
 if(e.d.part){const b=e.par;b.wrecks.push({ox:e.ox,oy:e.oy,r:e.d.r});if(e.d.eng)b.engLeft--;if(--b.left<=0){b.armored=false;flash=Math.max(flash,.35);shk=10}return}
 if(e.d.boss){eb=[];for(const p of e.parts||[])p.dead=1;for(let i=1;i<=16;i++)ev.push({t:i*.2,f:()=>boom(e.x+rr(-e.d.hx,e.d.hx),e.y+rr(-e.d.hy,e.d.hy),1.6)})}}
/* Treffer am Spieler: die Zero hat keine Panzerung und keine selbstdichtenden Tanks */
function hitP(dm=8){if(P.inv>0||P.dead>0||st!='play')return;P.inv=.22;P.hp-=dm;shk=Math.max(shk,6);boom(P.x+rr(-8,8),P.y+rr(-8,8),.35);tone(140,.12,'sawtooth',.05,70);
 if(P.hp<=0){P.hp=0;boom(P.x,P.y,1.6);P.dead=1.6;shk=16;drag=null;P.cf=0}}
function eFire(e,f){if(f.ring){for(let i=0;i<f.ring;i++)eShot(e.x,e.y,i/f.ring*TAU+e.t,f.v,f.k|0);return}const a=f.at=='ta'?e.ta:ang(e);for(let i=0;i<f.n;i++)eShot(e.x,e.y+(f.oy||0),a+(i-(f.n-1)/2)*f.sp+rr(-.04,.04),f.v,f.k|0)}
/* Feuerstoß eines Jägers: die Rohre sind starr, die Geschosse fliegen entlang der Flugrichtung */
function burst(e){const b=e.d.burst,r=e.d.r*.6;for(let i=0;i<b.n;i++)eShot(e.x+Math.cos(e.hd)*r,e.y+Math.sin(e.hd)*r,e.hd+(i-(b.n-1)/2)*.035+rr(-.025,.025),b.v,0)}
function upE(e,dt){e.t+=dt;e.hit-=dt;if(e.d.g&&!e.d.boss&&!e.d.part)e.y+=(V+(e.d.dv||0))*dt;if(e.d.ship)trail(e,dt);const d=e.d,px=e.x,py=e.y;ED=d.bd||8;
 switch(e.ai||d.ai){
 case'ftr':{// Jäger: dreht mit begrenzter Wendigkeit auf sein Ziel, feuert, wenn es vor der Nase liegt, und zieht dann durch
  const T=tgtOf(e);if(T&&!e.pass){let da=Math.atan2(T.y-e.y,T.x-e.x)-e.hd;da=Math.atan2(Math.sin(da),Math.cos(da));const dist=Math.hypot(T.x-e.x,T.y-e.y);
   if(Math.abs(da)>1.6||dist<55)e.pass=1;else e.hd+=cl2(da,-d.tr*dt,d.tr*dt);
   if(dist<380&&Math.abs(da)<.2&&e.y>0&&e.y<H&&(e.fc-=dt)<=0){e.fc=d.rate*DIF[dif].fr;burst(e)}}
  e.vx=Math.cos(e.hd)*d.vy;e.vy=Math.sin(e.hd)*d.vy;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=e.hd-Math.PI/2;break}
 case'boat':case'ground':{const T=nearT(e);if(T)e.ta=Math.atan2(T.y-e.y,T.x-e.x);break}
 case'part':e.ta=ang(e);break}
 if(d.fire&&!e.ai&&e.y>20&&e.y<H-60&&(e.fc-=dt)<=0){e.fc=d.rate*DIF[dif].fr;eFire(e,d.fire)}
 if(d.rot!==0&&dt>0&&!e.ai)e.rot+=((Math.atan2(e.y-py,e.x-px)-Math.PI/2)-e.rot)*Math.min(1,dt*10);
 if(d.hp>8&&e.hp<e.mhp*.5&&R()<dt*10)fx.push({x:e.x,y:e.y,vx:0,vy:40,life:.9,m:.9,r:12,k:1});
 if(e.y>H+140||e.x<-160||e.x>W+160||(e.y<-160&&e.t>1.5&&!e.d.g))e.dead=1}
function sim(dt){
 if(st=='play')lt+=dt;if(home)home+=dt;
 while(st=='play'&&si<script.length&&script[si].t<=lt){const s=script[si++];if(s.say)radio(s.say,s.s);else if(s.fn)MEV[s.fn](s);else spawn(s.ty,s.x,s.o)}
 terUpdate(dt,st=='play');
 ev.forEach(v=>{v.t-=dt;if(v.t<=0&&!v.d){v.d=1;v.f()}});ev=ev.filter(v=>!v.d);
 shk=Math.max(0,shk-dt*30);flash=Math.max(0,flash-dt*2);warn=Math.max(0,warn-dt);banner=Math.max(0,banner-dt);if(RAD&&(RAD.life-=dt)<=0)RAD=null;
 if(P.dead>0){P.dead-=dt;if(R()<dt*30)fx.push({x:P.x,y:P.y,vx:0,vy:V,life:1.4,m:1.4,r:12,k:1});if(P.dead<=0)endMission(0,'Abgeschossen')}
 else if(st=='play'){
  const sp=P.pl.sp*(P.slow||1);if(K.ArrowLeft||K.KeyA)P.tx-=sp*dt;if(K.ArrowRight||K.KeyD)P.tx+=sp*dt;if(K.ArrowUp||K.KeyW)P.ty-=sp*dt;if(K.ArrowDown||K.KeyS)P.ty+=sp*dt;
  P.tx=cl2(P.tx,26,W-26);P.ty=cl2(P.ty,120,H-40);const ox=P.x,k=Math.min(1,dt*14);P.x+=(P.tx-P.x)*k;P.y+=(P.ty-P.y)*k;
  P.tilt+=(cl2((P.x-ox)/Math.max(dt,.001)/450,-1,1)-P.tilt)*Math.min(1,dt*10);P.inv-=dt;guns(dt);
  if(P.oil&&R()<dt*22)fx.push({x:P.x+rr(-3,3),y:P.y+18,vx:rr(-5,5),vy:80,life:1.2,m:1.2,r:rr(6,10),k:1}); // Ölfahne
  if(P.hp<P.hpm*.35&&R()<dt*(P.hp<P.hpm*.15?26:12))fx.push({x:P.x+rr(-4,4),y:P.y+14,vx:rr(-6,6),vy:70,life:1,m:1,r:rr(7,11),k:1})} // beschädigt: Rauchfahne
 upAl(dt);
 for(const b of pb){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-40||b.y>H+40||b.x<-40||b.x>W+40)b.dead=1}
 for(const b of eb){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-40||b.y>H+40||b.x<-40||b.x>W+40){b.dead=1;continue}
  if(P.dead<=0&&(b.x-P.x)**2+(b.y-P.y)**2<(5+(b.k?6:4))**2){b.dead=1;hitP(b.d);continue}
  for(const a of al)if((a.st=='fly'||a.st=='burn')&&(b.x-a.x)**2+(b.y-a.y)**2<(a.d.r*.62)**2){b.dead=1;allyHit(a,b.d);break}}
 for(const e of en){upE(e,dt);if(e.dead)continue;
  if(!e.d.boss)for(const b of pb){const br=e.d.r*.85+4;if(!b.dead&&Math.abs(b.x-e.x)<br&&Math.abs(b.y-e.y)<br&&(b.x-e.x)**2+(b.y-e.y)**2<br*br){b.dead=1;e.byP=!!b.pl;if(b.pl)P.hits++;hurt(e,b.d);fx.push({x:b.x,y:b.y,vx:rr(-60,60),vy:rr(-60,0),life:.25,m:.25,r:2,k:2})}}
  if(!e.dead&&!e.d.g&&P.dead<=0&&e.y>0&&!(e.from=='s'&&e.t<1.4)&&(e.x-P.x)**2+(e.y-P.y)**2<(e.d.r*.7+7)**2){e.byP=1;hurt(e,6);hitP(e.d.ram*DIF[dif].dm)}}
 for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.k==3)f.r+=700*dt}
 for(const t of tx){t.life-=dt;t.y-=40*dt}
 pb=pb.filter(b=>!b.dead);eb=eb.filter(b=>!b.dead);en=en.filter(e=>!e.dead);fx=fx.filter(f=>f.life>0);tx=tx.filter(t=>t.life>0)}
/* Hintergrund: Meer, Wolkenschatten und Gelände ziehen mit der Fluggeschwindigkeit V vorbei */
function bg(dt){const bs=st=='play'&&en.some(e=>e.d.boss&&!e.dead);V+=((bs?18:70)-V)*Math.min(1,dt*.6);seaY+=V*dt;foamY+=(V+30)*dt;
 if((ctm-=dt)<=0){ctm=rr(2.2,4.5);const k=rr(.9,1.6);cs.push({i:R()*4|0,x:rr(-200,W-120),y:-260*k,k})}
 cs.forEach(o=>o.y+=(V+28)*dt);cs=cs.filter(o=>o.y<H+20)}
for(let i=0;i<500;i++)bg(.03);

/* ===== LOGIK ===== */
/* Gegner erscheinen: Jäger oben (oder unten mit from 's'), Schiffe suchen sich freies Wasser, Ziel eines Jägers: Verbündeter (ta = Index) oder Spieler */
function spawn(ty,x,o={}){const d=EN[ty];if(d.ship&&!d.boss){const wx=waterX(x,o.y??-XT-100,d.wr||20,-(d.wl||40),d.wu||400);if(wx==null)return;x=wx}
 const hp=Math.round(d.hp*DIF[dif].hp*(LEVELS[lvl].zelle||1)),e={ty,d,x,x0:x,y:d.g?-XT-100:o.from=='s'?H+XB+d.r+20:-XT-d.r-20,hp,mhp:hp,t:0,fc:rr(.3,.9),ph:rr(0,6),hit:0,rot:0,f1:1,f2:2,f3:0,sp:0,dir:x<240?1:-1,ta:Math.PI/2,...o};
 if(d.ai=='ftr')initFtr(e,o); // Rotte, Aufgabe und Anflug (09-ai.js)
 en.push(e);if(d.parts)bossParts(e);if(d.boss){warn=2.5;if(typeof needArt==='function')[d.s,...d.parts.map(p=>p.s)].forEach(k=>needArt(k))}}
/* Waffenzonen eines großen Ziels als eigene Ziele anlegen (Position relativ zum Ziel, aus den Montagepunkten des Modells) */
function bossParts(e){const d=e.d,A=ARTS[d.s],M=d.mounts?{mounts:d.mounts}:Plane3D.MODELS[A.id],yaw=A.yaw||0,c=Math.cos(yaw),sn=Math.sin(yaw);
 const off=([mx,my])=>[(mx*c-my*sn)*A.s,-(mx*sn+my*c)*A.s];
 e.parts=[];e.wrecks=[];e.left=d.parts.length;e.armored=true;e.x=240;e.y=-XT-d.hy-30;e.engLeft=d.parts.filter(p=>p.eng).length;e.p2=0;
 [e.cox,e.coy]=off(M.mounts[d.core.m]);e.smk=(d.smoke||[]).map(i=>off(M.mounts[i]));
 for(const p of d.parts){const[ox,oy]=off(M.mounts[p.m]),hp=Math.round(p.hp*DIF[dif].hp);
  const q={ty:'part',d:{part:1,g:1,ai:'part',bd:d.bd,ram:0,...p},par:e,ox,oy,x:e.x+ox,y:e.y+oy,hp,mhp:hp,t:0,fc:rr(1,2.2),ph:0,hit:0,rot:0,ta:Math.PI/2,f1:1,f2:2,f3:0,sp:0,dir:1};
  e.parts.push(q);en.push(q)}}
/* Kielwasser: Schaumpunkte am Heck bleiben im Wasser liegen und laufen mit dem Meer nach unten */
function trail(e,dt){const tr=e.tr||(e.tr=[]),v=V+22;for(const p of tr){p.y+=v*dt;p.a+=dt}
 if((e.tt=(e.tt||0)-dt)<=0){e.tt=SI?.12:.06;tr.push({x:e.x+rr(-1.5,1.5),y:e.y+(e.d.wl||e.d.r),a:0,s:R()})}
 while(tr.length&&tr[0].a>2.6)tr.shift()}
function boom(x,y,n=1){for(let i=0;i<4+n*5;i++){const a=rr(0,TAU),v=rr(20,120)*n**.5;fx.push({x:x+rr(-8,8)*n,y:y+rr(-8,8)*n,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.4,.9),m:.9,r:rr(14,26)*n**.6,k:0})}
 for(let i=0;i<3+n*2;i++)fx.push({x,y,vx:rr(-40,40),vy:rr(-40,40),life:rr(.8,1.4),m:1.4,r:rr(14,24)*n**.5,k:1});
 for(let i=0;i<6+n*3;i++){const a=rr(0,TAU),v=rr(120,300);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.2,.5),m:.5,r:2,k:2})}
 shk=Math.max(shk,n*3);tonBoom(x,y,n)}
function hurt(e,d,b){if(e.strom||e.dead||e.y<-XT-(e.G?90:10)||uebHurt(e,d))return;if(e.G)d=riSchaden(e,d);if(GK&&gkHurt(e,d)||LF&&lfHurt(e,d,b))return;if(e.armored){e.hit=.03;return}e.hp-=d;if(e.zw)e.hp=Math.max(e.hp,e.mhp*.2);if(e.d.ai==='schatten')e.hp=Math.max(1,e.hp);e.hit=.06;snd(e.d.ship?'hitShip':'hitE',{x:e.x,y:e.y,rj:.2});if(e.hp<=0)kill(e)}
/* Abschuss: zählt für den Spieler nur, wenn sein Geschoss den letzten Treffer gesetzt hat */
function kill(e){e.dead=1;if(e.mn)gkFall(e);if(e.byP&&!e.d.part){P.kills++;objKill(e)}
 else if(e.byK){const k=al.find(isWm);if(k){k.kills++;if(R()<.5)wSay(k,'kill',R()<.5?'Der brennt.':'Einer weniger.')}} // Abschuss des Rottenfliegers
 else if(e.byJ)JST.jg++;else if(e.byF)JST.fl++;
 const air=!e.d.g&&!e.d.part&&!e.d.boss,sw=e.d.wr||20,sl=e.d.wl||40;boom(e.x,e.y,e.d.boss?2:air?e.d.r/34:e.d.r/22);
 if(air)wreck(e); // stürzt brennend und schlägt auf
 else if(e.d.ship){for(let i=0;i<5;i++)ev.push({t:i*.35,f:()=>splash(e.x+rr(-sw,sw),e.y+rr(-sl,sl)*.8,1.2)});debris(e.x,e.y,8,110)} // Schiff: Fontänen und Trümmer
 else if(!e.d.part&&!e.d.boss)groundHit(e.x,e.y,1);
 if(e.d.part){const b=e.par;b.wrecks.push({ox:e.ox,oy:e.oy,r:e.d.r});if(e.d.eng)b.engLeft--;if(--b.left<=0){b.armored=false;flash=Math.max(flash,.35);shk=10}return}
 if(e.d.boss){eb=[];for(const p of e.parts||[])p.dead=1;for(let i=1;i<=16;i++)ev.push({t:i*.2,f:()=>boom(e.x+rr(-e.d.hx,e.d.hx),e.y+rr(-e.d.hy,e.d.hy),1.6)})}}
/* Treffer am Spieler: die Zero hat keine Panzerung und keine selbstdichtenden Tanks */
function hitP(dm=8){if(P.inv>0||P.dead>0||st!='play')return;if(film()){uebHitP(dm);return}P.inv=.22;P.hp-=dm;shk=Math.max(shk,6);hitFx(P.x+rr(-8,8),P.y+rr(-8,8),1.2);tonHitP();
 if(P.hp<=0&&ZW&&ZW.end<4){P.hp=1;zweiEnde();return}
 if(P.hp<=0){P.hp=0;boom(P.x,P.y,1.6);P.dead=1.6;shk=16;drag=null;P.cf=0}}
function eFire(e,f){if(f.fz){flakFire(e,f);return}if(f.ring){for(let i=0;i<f.ring;i++)eShot(e.x,e.y,i/f.ring*TAU+e.t,f.v,f.k|0);return}const a=f.at=='ta'?e.ta:ang(e);for(let i=0;i<f.n;i++)eShot(e.x,e.y+(f.oy||0),a+(i-(f.n-1)/2)*f.sp+rr(-.04,.04),f.v,f.k|0)}
/* Feuerstoß eines Jägers: die Rohre sind starr, die Geschosse fliegen entlang der Flugrichtung */
function burst(e){if(e.mun!=null&&e.mun--<=0)return;const b=e.d.burst,r=e.d.r*.6;muzzle(e.x+Math.cos(e.hd)*r,e.y+Math.sin(e.hd)*r,5);for(let i=0;i<b.n;i++)eShot(e.x+Math.cos(e.hd)*r,e.y+Math.sin(e.hd)*r,e.hd+(i-(b.n-1)/2)*.035+rr(-.025,.025),b.v,0)}
function upE(e,dt){e.t+=dt;e.hit-=dt;if(e.halt!=null)e.y+=(e.halt-e.y)*Math.min(1,dt*.42);else if(e.d.g&&!e.d.boss&&!e.d.part)e.y+=(V+(e.d.dv||0))*dt;if(e.d.zz)zigzag(e,dt);if(e.d.ship)trail(e,dt);const d=e.d,px=e.x,py=e.y;ED=d.bd||8;
 switch(e.ai||d.ai){
 case'ftr':{// Jäger: Rotte, Anflug mit Ankündigung, Angriff mit Vorhalt, Ausweichen, Rückkehr
  if(e.st==='gruss')upGruss(e,dt);else upFtr(e,dt);break} // Zustände in 09-ai.js
 case'sack':upSack(e,dt);break // Schleppsack (08-uebung.js)
 case'torp':upTorp(e,dt);break // Torpedobomber und Fühlungshalter in Mission 14 (08-schiff.js)
 case'schatten':upSchatten(e,dt);break
 case'strafer':upStrafer(e,dt);break // Tiefangriff (09-harbor.js)
 case'boat':case'ground':{const T=nearT(e);if(T)e.ta=Math.atan2(T.y-e.y,T.x-e.x);break}
 case'riese':upRiese(e,dt);break // B-29 im Verband (08-riesen.js)
 case'blitz':upBlitz(e,dt);break // Mustang auf einen Zug (08-zugknoten.js)
 case'bruder':upBruder(e,dt);break // Kōji in Mission 18 (08-zzkreuz.js)
 case'letzt':upLetztF(e,dt);break // Kōji und die Bombenträger in Mission 19 (08-zzletzt.js)
 case'wrack':upWrackF(e,dt);break // Lightning auf das Wrack in Mission 2 (08-moila.js)
 case'folger':upFolger(e,dt);break // Wildcat im Nacken eines stürzenden Bombers in Mission 1 (08-oel.js)
 case'strom':upStrom(e,dt);break // Bomberstrom über der brennenden Stadt (08-nacht.js)
 case'part':e.ta=ang(e);break
 case'flucht':upFlucht(e,dt);break // Umkehr in Mission 13 (08-schwarm.js)
 case'jaeger':upJaeger(e,dt);break}
 if(e.G||d.ai==='blitz'||d.ai==='bruder'||d.ai==='letzt'||d.ai==='folger')return;
 if(d.fire&&!e.ai&&e.y>20&&e.y<H-60&&(e.fc-=dt)<=0){e.fc=d.rate*DIF[dif].fr;eFire(e,d.fire)}
 if(d.rot!==0&&dt>0&&!e.ai)e.rot+=((Math.atan2(e.y-py,e.x-px)-Math.PI/2)-e.rot)*Math.min(1,dt*10);
 if(!d.part&&e.st!=='out'&&e.y>-XT-20)dmgSmoke(d.g?e.x:e.x-Math.cos(e.hd||0)*d.r*.35,d.g?e.y:e.y-Math.sin(e.hd||0)*d.r*.35,e.hp/e.mhp,dt,d.g?1.5:d.r/24); // Rauch nach Zustand
 if(d.ai==='ftr'?e.t>110:(e.y>H+XB+140||e.x<-160||e.x>W+160||(e.y<-XT-160&&e.t>1.5&&!e.d.g))&&d.ai!=='sack')e.dead=1}
function sim(dt){
 if(st=='play')lt+=dt;if(home)home+=dt;
 while(st=='play'&&si<script.length&&script[si].t<=lt){const s=script[si++];if(s.say)radio(s.say,s.s);else if(s.fn)MEV[s.fn](s);else spawn(s.ty,s.x,s.o)}
 terUpdate(dt,st=='play');if(st=='play'&&TER.L&&TER.L.plume)plumes(dt);
 ev.forEach(v=>{v.t-=dt;if(v.t<=0&&!v.d){v.d=1;v.f()}});ev=ev.filter(v=>!v.d);
 shk=Math.max(0,shk-dt*30);flash=Math.max(0,flash-dt*2);warn=Math.max(0,warn-dt);banner=Math.max(0,banner-dt);if(RAD&&(RAD.life-=dt)<=0){if(typeof stimmeLaeuft==='function'&&stimmeLaeuft())RAD.life=.35;else RAD=null}
 if(P.dead>0){P.dead-=dt;if(R()<dt*30)fx.push({x:P.x,y:P.y,vx:0,vy:V,life:1.4,m:1.4,r:12,k:1});if(P.dead<=0)endMission(0,'Abgeschossen')}
 else if(st=='play'){
  const sp=P.pl.sp*(P.slow||1);if(K.ArrowLeft||K.KeyA)P.tx-=sp*dt;if(K.ArrowRight||K.KeyD)P.tx+=sp*dt;if(K.ArrowUp||K.KeyW)P.ty-=sp*dt;if(K.ArrowDown||K.KeyS)P.ty+=sp*dt;
  P.tx=cl2(P.tx,26,W-26);P.ty=cl2(P.ty,120,koTief());const ox=P.x,oy=P.y,k=Math.min(1,dt*klappen(dt));P.x+=(cl2(P.tx+windO(),26,W-26)-P.x)*k;P.y+=(P.ty-P.y)*k;
  if(dt>0){P.vx+=((P.x-ox)/dt-P.vx)*Math.min(1,dt*8);P.vy+=((P.y-oy)/dt-P.vy)*Math.min(1,dt*8)} // geglättete Bewegung für den Vorhalt der Gegner
  P.tilt+=(cl2((P.x-ox)/Math.max(dt,.001)/450,-1,1)-P.tilt)*Math.min(1,dt*10);P.inv-=dt;if(P.rock>0)P.rock-=dt;
  if(P.to>0){P.to-=dt;const q=1-Math.max(0,P.to)/P.to0;if(q<.6){P.tx=P.x;P.ty=H-50-q*q*320}}else guns(dt); // beim Start: geradeaus über die Piste, erst in der Luft schießen
  if(P.oil&&R()<dt*22)fx.push({x:P.x+rr(-3,3),y:P.y+18,vx:rr(-5,5),vy:80,life:1.2,m:1.2,r:rr(6,10),k:1}); // Ölfahne
  dmgSmoke(P.x,P.y+14,P.hp/P.hpm,dt,.9)} // beschädigt: erst dünne, dann schwarze Rauchfahne mit Flammen
 upAl(dt);if(st=='play')upSperr(dt);
 for(const b of pb){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.nh!=null&&(b.nh-=dt)<=0||b.y<-XT-40||b.y>H+XB+40||b.x<-40||b.x>W+40)b.dead=1}
 for(const b of eb){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.nh!=null){if((b.nh-=dt)<=0)b.dead=1;continue} // Leuchtspur in Masthöhe: geht unter Ren hindurch ins Ziel
 if(b.fz!=null){if((b.fz-=dt)<=0){b.dead=1;flakBurst(b)}continue} // Zeitzünder: trifft nur durch die Sprengwolke
  if(b.y<-XT-40||b.y>H+XB+40||b.x<-40||b.x>W+40){b.dead=1;continue}
  if(P.dead<=0&&(b.x-P.x)**2+(b.y-P.y)**2<(5+(b.k?6:4))**2){b.dead=1;hitP(b.d);continue}
  for(const a of al)if((a.st=='fly'||a.st=='burn')&&(b.x-a.x)**2+(b.y-a.y)**2<(a.d.r*.62)**2){b.dead=1;allyHit(a,b.d);break}}
 for(const e of en){upE(e,dt);if(e.dead)continue;
  if(!e.d.boss)for(const b of pb){const br=e.G?112:e.d.r*.85+4;if(!b.dead&&Math.abs(b.x-e.x)<br&&Math.abs(b.y-e.y)<br&&(e.G?riTrifft(e,b):(b.x-e.x)**2+(b.y-e.y)**2<br*br)){b.dead=1;e.byP=!!b.pl;e.byK=!!b.wg;e.byJ=!!b.jg;e.byF=!!b.fl;if(b.pl)P.hits++;if(b.pl||b.wg||b.jg)aiHit(e,b);hurt(e,b.d,b);if(b.d>2||R()<.22)hitFx(b.x,b.y,b.d>2?1.3:.5);else if(!film())fx.push({x:b.x,y:b.y,vx:rr(-60,60),vy:rr(-60,0),life:.25,m:.25,r:2,k:2})}}
  if(!film()&&!e.dead&&!e.d.g&&P.dead<=0&&!e.strom&&e.y>0&&Math.abs((e.gs||1)-1)<.12&&e.st!=='out'&&(e.x-P.x)**2+(e.y-P.y)**2<(e.d.r*.7+7)**2){e.byP=1;hurt(e,6);hitP(e.d.ram*DIF[dif].dm)}}
 upWrecks(dt);upUeb(dt);upZwei(dt);upZeuge(dt);upLast(dt);upRiesen(dt);upFeuer(dt);upZug(dt);upSw(dt);upSchiff(dt);upKolonne(dt);upStimme(dt);upGleis(dt);upKreuz(dt);upLetzter(dt);upOel(dt);upAdm(dt);adHeim(dt);upFlaeche(dt);upKond(dt);
 for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.k==3)f.r+=700*dt;if(f.sp)f.a+=f.sp*dt;if(f.gv)f.gs-=f.gv*dt}capFx();
 for(const t of tx){t.life-=dt;t.y-=40*dt}
 pb=pb.filter(b=>!b.dead);eb=eb.filter(b=>!b.dead);en=en.filter(e=>!e.dead);fx=fx.filter(f=>f.life>0);tx=tx.filter(t=>t.life>0)}
/* Hintergrund: Meer, Wolkenschatten und Gelände ziehen mit der Fluggeschwindigkeit V vorbei */
function bg(dt){const bs=st=='play'&&en.some(e=>e.d.boss&&!e.dead);V+=((bs?18:st=='play'?VT:70)-V)*Math.min(1,dt*(st=='play'?.45:.6)); // Bodentempo: Mission (L.v, Drehbuch MEV.v) oder Menü
 seaY+=V*dt;foamY+=(V+30)*dt;
 if((ctm-=dt)<=0){ctm=rr(2.2,4.5);const k=rr(.9,1.6);cs.push({i:R()*4|0,x:rr(-200,W-120),y:-XT-260*k,k})}
 cs.forEach(o=>o.y+=(V+28)*dt);cs=cs.filter(o=>o.y<H+XB+20)}
for(let i=0;i<500;i++)bg(.03);

/* ===== LOGIK ===== */
function spawn(ty,x,o={}){const d=EN[ty];if(d.ship&&!d.boss){const wx=waterX(x,o.y??-100,d.wr||20,-(d.wl||40),d.wu||400);if(wx==null)return;x=wx}const e={ty,d,x,x0:x,y:d.g?-100:-d.r-20,hp:d.hp*DIF[dif].hp|0,mhp:d.hp*DIF[dif].hp|0,t:0,fc:rr(.6,1.4),ph:rr(0,6),hit:0,rot:0,f1:1,f2:2,f3:0,sp:0,dir:x<240?1:-1,ta:Math.PI/2,...o};en.push(e);if(d.parts)bossParts(e);if(d.boss){warn=2.5;if(typeof needArt==='function')[d.s,...d.parts.map(p=>p.s)].forEach(k=>needArt(k))}}
/* Waffenzonen eines Bosses als eigene Ziele anlegen (Position relativ zum Boss, aus den Montagepunkten des Modells) */
function bossParts(e){const d=e.d,A=ARTS[d.s],M=Plane3D.MODELS[A.id],yaw=A.yaw||0,c=Math.cos(yaw),sn=Math.sin(yaw);
 const off=([mx,my])=>[(mx*c-my*sn)*A.s,-(mx*sn+my*c)*A.s];
 e.parts=[];e.wrecks=[];e.left=d.parts.length;e.armored=true;e.x=240;e.y=-d.hy-30;e.engLeft=d.parts.filter(p=>p.eng).length;e.p2=0;
 [e.cox,e.coy]=off(M.mounts[d.core.m]);e.smk=(d.smoke||[]).map(i=>off(M.mounts[i]));
 for(const p of d.parts){const[ox,oy]=off(M.mounts[p.m]),hp=Math.round(p.hp*DIF[dif].hp);
  const q={ty:'part',d:{part:1,g:1,ai:'part',bd:d.bd,ram:0,...p},par:e,ox,oy,x:e.x+ox,y:e.y+oy,hp,mhp:hp,t:0,fc:rr(1,2.2),ph:0,hit:0,rot:0,ta:Math.PI/2,f1:1,f2:2,f3:0,sp:0,dir:1};
  e.parts.push(q);en.push(q)}}
/* Kielwasser: Schaumpunkte am Heck bleiben im Wasser liegen und laufen mit dem Meer nach unten */
function trail(e,dt){const tr=e.tr||(e.tr=[]),v=V*(ua&&ua.t=='freeze'?.15:1)+22;for(const p of tr){p.y+=v*dt;p.a+=dt}
 if((e.tt=(e.tt||0)-dt)<=0){e.tt=.06;tr.push({x:e.x+rr(-1.5,1.5),y:e.y+(e.d.wl||e.d.r),a:0,s:R()})}
 while(tr.length&&tr[0].a>2.6)tr.shift()}
function boom(x,y,n=1){for(let i=0;i<4+n*5;i++){const a=rr(0,TAU),v=rr(20,120)*n**.5;fx.push({x:x+rr(-8,8)*n,y:y+rr(-8,8)*n,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.4,.9),m:.9,r:rr(14,26)*n**.6,k:0})}
 for(let i=0;i<3+n*2;i++)fx.push({x,y,vx:rr(-40,40),vy:rr(-40,40),life:rr(.8,1.4),m:1.4,r:rr(14,24)*n**.5,k:1});
 for(let i=0;i<6+n*3;i++){const a=rr(0,TAU),v=rr(120,300);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.2,.5),m:.5,r:2,k:2})}
 shk=Math.max(shk,n*3);noise(.25+n*.1,.08+n*.03);tone(120,.2,'sawtooth',.05,40)}
function drop(x,y,k,v){pk.push({x,y,k:k=='P'||k=='W'?'C':k,v,vx:rr(-30,30),vy:70,t:0})}
function hurt(e,d){if(e.dead||e.y<-10)return;if(e.armored){e.hit=.03;return}e.hp-=d*(e.mk>0?2:1);e.hit=.06;tone(300,.04,'square',.015);if(e.hp<=0)kill(e)}
function kill(e){e.dead=1;P.score+=e.d.sc;{const gd=Math.max(1,Math.round(e.d.sc/10*DIF[dif].cr*(1+.01*up('loot'))));if(e.d.boss)SAVE.gold+=gd;else drop(e.x,e.y,'G',gd);const kr=e.d.kr;if(kr&&R()<kr[0]){const n=Math.ceil(kr[1]*[1,1.25,1.5][dif]);SAVE.crystals+=n;tx.push({x:e.x,y:e.y-20,s:'◆ +'+n,life:2})}}boom(e.x,e.y,e.d.boss?2:e.d.r/22);
 if(e.d.part){const b=e.par;b.wrecks.push({ox:e.ox,oy:e.oy,r:e.d.r});if(e.d.eng)b.engLeft--;if(--b.left<=0){b.armored=false;flash=Math.max(flash,.35);shk=10;tone(140,.5,'sawtooth',.06,60);tx.push({x:b.x+b.cox,y:b.y+b.coy-30,s:'KERN FREIGELEGT',c:'#ffd34d',life:2.2})}return}
 if(e.drop)drop(e.x,e.y,e.drop);else if(R()<.06)drop(e.x,e.y,'M');
 if(e.d.boss){eb=[];for(const p of e.parts||[])p.dead=1;for(let i=1;i<=16;i++)ev.push({t:i*.2,f:()=>boom(e.x+rr(-e.d.hx,e.d.hx),e.y+rr(-e.d.hy,e.d.hy),1.6)});ev.push({t:3.4,f:()=>{flash=1;boom(e.x,e.y,4)}});
  ev.push({t:5,f:()=>{bonus=P.bombs*1000+Math.round(P.hp/P.hpm*3000);P.score+=bonus;fc=(SAVE.prog[lvl]|0)==0;SAVE.prog[lvl]=Math.max(SAVE.prog[lvl]|0,dif+1);saveHi();st='clear'}})}}
function hitP(dm=10){if(P.inv>0||P.dead>0||st!='play')return;
 dm*=100/(100+up('armor')+(P.pl.ar||0));P.sht=0;P.inv=.3;const a=Math.min(P.sh,dm);P.sh-=a;dm-=a;
 if(a>0){fx.push({x:P.x,y:P.y,vx:0,vy:0,life:.3,m:.3,r:12,k:3});tone(800,.1,'triangle',.05,400)}
 if(dm>.05){P.hp-=dm;shk=Math.max(shk,8);tx.push({x:P.x,y:P.y-26,s:'-'+Math.round(dm),c:'#ff6a6a',life:.8});boom(P.x,P.y,.5)}
 else if(a>0)tx.push({x:P.x,y:P.y-26,s:'-'+Math.round(a),c:'#7fe8ff',life:.7});
 if(P.hp<=0){P.hp=0;boom(P.x,P.y,1.6);P.dead=1.1;shk=16;drag=null}}
function bomb(){if(st!='play'||!P||P.dead>0||P.bcd>0||P.bombs<=0)return;const u=curU();if(!u)return;const t=u.t,m=1+.015*up('ult'),all=f=>en.forEach(e=>{if(!e.dead&&e.y>-10)f(e)});
 P.bombs--;P.bcd=1.2;flash=.7;shk=14;tone(90,.6,'sawtooth',.08,30);noise(.6,.2);
 if(t=='nuke'){eb=[];all(e=>hurt(e,(e.d.boss?30:25)*m));fx.push({x:P.x,y:P.y,vx:0,vy:0,life:.7,m:.7,r:10,k:3})}
 else if(t=='rain')for(let i=0;i<24;i++)sh(P.x+rr(-220,220),P.y+rr(0,60),rr(-90,90),-rr(250,500),4*m,2);
 else if(t=='carpet')[100,240,380].forEach((x,j)=>{for(let i=0;i<8;i++)ev.push({t:i*.12+j*.05,f:()=>{const y=700-i*90;boom(x,y,.8);all(e=>{if((e.x-x)**2+(e.y-y)**2<9025)hurt(e,10*m)})}})});
 else if(t=='ring')for(let w=0;w<3;w++)ev.push({t:w*.35,f:()=>{for(let i=0;i<60;i++){const a=i/60*TAU+w*.05;sh(P.x,P.y,Math.cos(a)*520,Math.sin(a)*520,3*m,1)}}});
 else if(t=='mark')all(e=>e.mk=8*m);
 else if(t=='napalm')all(e=>e.burn=6*m);
 else if(t=='emp'){eb=[];all(e=>{e.stun=3*m;hurt(e,8*m)})}
 else if(t=='repair'){P.hp=Math.min(P.hpm,P.hp+P.hpm*.4*m);P.sh=P.shm;eb=[];tx.push({x:P.x,y:P.y-30,s:'Reparatur',c:'#4be08a',life:1.2})}
 else if(t=='cruise'){const g1=en.filter(e=>!e.dead&&e.y>0).sort((a,b)=>b.hp-a.hp)[0];if(g1){hurt(g1,(g1.d.boss?50:120)*m);boom(g1.x,g1.y,2);all(e=>{if(e!==g1&&(e.x-g1.x)**2+(e.y-g1.y)**2<22500)hurt(e,40*m)})}}
 else ua={t,tm:DUR[t]*m,m,w:80,k:0}}
function eFire(e,f){if(f.ring){for(let i=0;i<f.ring;i++)eShot(e.x,e.y,i/f.ring*TAU+e.t,f.v,f.k|0);return}const a=f.at=='ta'?e.ta:ang(e);for(let i=0;i<f.n;i++)eShot(e.x,e.y+(f.oy||0),a+(i-(f.n-1)/2)*f.sp,f.v,f.k|0)}
function upE(e,dt){e.t+=dt;e.hit-=dt;if(e.d.g&&!e.d.boss&&!e.d.part)e.y+=(V+(e.d.dv||0))*dt;if(e.d.ship)trail(e,dt);if(e.stun>0){e.stun-=dt;return}e.mk-=dt;if(e.burn>0&&!e.dead){e.burn-=dt;e.hp-=6*dt;if(e.hp<=0)kill(e)}const d=e.d,px=e.x,py=e.y;ED=d.bd||10;
 switch(e.ai||d.ai){
 case'sine':e.y+=d.vy*dt;e.x=e.x0+Math.sin(e.t*(d.f||2.2)+e.ph)*(e.amp||70);break;
 case'strafe':if(e.y<220)e.y+=d.vy*dt;else{e.x+=e.dir*80*dt;e.y+=22*dt;if(e.x<40||e.x>440)e.dir*=-1}break;
 case'dive':if(!e.lock){e.y+=d.vy*dt;if(e.y>130){e.lock=1;e.a=ang(e);e.v=200}}else{e.v=Math.min(430,e.v+260*dt);e.x+=Math.cos(e.a)*e.v*dt;e.y+=Math.sin(e.a)*e.v*dt}break;
 case'line':e.y+=(e.y<130?d.vy:22)*dt;e.x=e.x0+Math.sin(e.t*.8)*40;break;
 case'boat':case'ground':e.ta=ang(e);break;
 case'boss':{// weiche Bewegung ohne Sprünge: Ziel gleitet, Boss folgt gedämpft
  e.p2+=dt;const T=e.p2;let tx=240,ty=195;
  if(d.move==='cruise'){tx=(d.cx||240)+(d.ax||95)*Math.sin(T*.22);ty=222+8*Math.sin(T*.5)}
  else if(d.move==='rail'){ty=210+28*Math.sin(T*.3);e.tb=Math.max((e.tb||0)+70*dt,e.y+d.hy+34)}
  else{const q=.35+.16*e.engLeft;tx=240+70*Math.sin(T*.18*q);ty=185+12*Math.sin(T*.7)}
  e.x+=(tx-e.x)*Math.min(1,dt*.9);e.y+=(ty-e.y)*Math.min(1,dt*.75);
  for(const p of e.parts)if(!p.dead){p.x=e.x+p.ox;p.y=e.y+p.oy}
  if(!e.armored&&e.y>60){const f=e.hp/e.mhp,cx=e.x+e.cox,cy=e.y+e.coy,a=Math.atan2(P.y-cy,P.x-cx);
   if((e.f1-=dt)<=0){e.f1=(f>.5?1.1:.8)*(d.m||1);for(let i=-2;i<=2;i++)eShot(cx,cy,a+i*.16,240)}
   if((e.f2-=dt)<=0){e.f2=2.6*(d.m||1);for(let i=0;i<16;i++)eShot(cx,cy,i/16*TAU+T,170,1)}
   if(f<.5&&(e.f3-=dt)<=0){e.f3=.1;e.sp+=.5;eShot(cx,cy,e.sp,200)}}
  if(!e.armored&&e.hp<e.mhp*.5&&R()<dt*8)fx.push({x:e.x+rr(-d.hx,d.hx),y:e.y+rr(-d.hy,d.hy)*.7,vx:0,vy:60,life:1,m:1,r:16,k:1});break}
 case'part':e.ta=ang(e);if(d.launch&&e.par.y>60&&(e.lc=(e.lc??1.6)-dt)<=0){e.lc=d.rate*DIF[dif].fr;spawn(d.launch,e.x,{y:e.y,ai:'launch',sd:e.x<240?-1:1,amp:55,rot:-Math.PI,gs:.62})}break;
 case'launch':{// Start vom Katapult: über das Deck beschleunigen, abheben, Kurve und dann normal angreifen
  const k=e.t;e.gs=.62+.38*Math.min(1,k/1.3);if(k<.45){e.y-=(40+500*k)*dt;e.rot=-Math.PI}else if(k<1.35){const a=-Math.PI/2+(k-.45)/.9*Math.PI*e.sd;e.x+=Math.cos(a)*190*dt;e.y+=Math.sin(a)*190*dt;e.rot=a-Math.PI/2}
  else{e.ai=0;e.gs=1;e.x0=e.x;e.ph=-e.t*(d.f||2.2);e.rot=Math.atan2(Math.sin(e.rot),Math.cos(e.rot))}break}}
 if(d.fire&&!e.ai&&e.y>20&&e.y<H-120&&(e.fc-=dt)<=0){e.fc=d.rate*DIF[dif].fr;eFire(e,d.fire)}
 if(d.rot!==0&&dt>0&&!e.ai)e.rot+=((Math.atan2(e.y-py,e.x-px)-Math.PI/2)-e.rot)*Math.min(1,dt*10);
 if(d.hp>8&&e.hp<e.mhp*.5&&R()<dt*10)fx.push({x:e.x,y:e.y,vx:0,vy:40,life:.9,m:.9,r:12,k:1});
 if(e.y>H+130||e.x<-150||e.x>W+150)e.dead=1}
function sim(dt){
 if(st=='play')lt+=dt;const sl=ua&&ua.t=='freeze'?.15:1;uaTick(dt);
 while(st=='play'&&si<script.length&&script[si].t<=lt){const s=script[si++];spawn(s.ty,s.x,s.o)}
 terUpdate(dt*sl,st=='play');
 ev.forEach(v=>{v.t-=dt;if(v.t<=0&&!v.d){v.d=1;v.f()}});ev=ev.filter(v=>!v.d);
 shk=Math.max(0,shk-dt*30);flash=Math.max(0,flash-dt*2);if(LEVELS[lvl].rain&&R()<dt*.2)flash=.45;warn=Math.max(0,warn-dt);banner=Math.max(0,banner-dt);
 if(P.dead>0){P.dead-=dt;if(P.dead<=0){st='over';saveHi()}}
 else if(st=='play'||st=='clear'){
  const sp=P.pl.sp*(1+Math.min(.6,.008*up('engine')));if(K.ArrowLeft||K.KeyA)P.tx-=sp*dt;if(K.ArrowRight||K.KeyD)P.tx+=sp*dt;if(K.ArrowUp||K.KeyW)P.ty-=sp*dt;if(K.ArrowDown||K.KeyS)P.ty+=sp*dt;
  P.tx=cl2(P.tx,26,W-26);P.ty=cl2(P.ty,50,H-40);const ox=P.x,k=Math.min(1,dt*16);P.x+=(P.tx-P.x)*k;P.y+=(P.ty-P.y)*k;
  P.tilt+=(cl2((P.x-ox)/Math.max(dt,.001)/450,-1,1)-P.tilt)*Math.min(1,dt*10);P.inv-=dt;P.sht+=dt;if(P.sh<P.shm&&P.sht>=Math.max(1.5,3-.02*up('srech')))P.sh=Math.min(P.shm,P.sh+(6+.15*up('srech'))*dt);P.cd-=dt;P.bcd-=dt;
  if(P.cd<=0&&st=='play'){P.cd=WP[P.w].rate/((1+Math.min(1,.01*up('rate')))*od());fireW(P);if(WP[P.w].kind==='pattern'||WP[P.w].kind==='blade')tone(520,.04,'triangle',.012,260)}if(st=='play')weaponTick(dt)}else beam=null;
 upDr(dt);for(const b of pb){if(b.k==2){let t=null,m=1e9;for(const e of en)if(!e.dead&&!e.armored&&e.y>0&&e.y<b.y){const q=(e.x-b.x)**2+(e.y-b.y)**2;if(q<m){m=q;t=e}}
   let a=Math.atan2(b.vy,b.vx);if(t){let da=Math.atan2(t.y-b.y,t.x-b.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));a+=cl2(da,-6*dt,6*dt)}const v=Math.min(650,Math.hypot(b.vx,b.vy)+500*dt);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;
   if(R()<dt*40)fx.push({x:b.x,y:b.y+8,vx:0,vy:30,life:.4,m:.4,r:6,k:1})}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-40||b.y>H+40||b.x<-40||b.x>W+40)b.dead=1}
 for(const b of eb){b.x+=b.vx*dt*sl;b.y+=b.vy*dt*sl;if(b.y<-40||b.y>H+40||b.x<-40||b.x>W+40)b.dead=1;
  if(!b.dead&&P.dead<=0&&(b.x-P.x)**2+(b.y-P.y)**2<(5+(b.k?6:4))**2){b.dead=1;hitP(b.d)}}
 for(const e of en){upE(e,dt*sl);if(e.dead)continue;
  if(!e.d.boss)for(const b of pb){const br=e.d.r+(b.r||6);if(!b.dead&&Math.abs(b.x-e.x)<br&&Math.abs(b.y-e.y)<br&&(b.x-e.x)**2+(b.y-e.y)**2<br*br){if(b.k==5){if(b.hit.includes(e))continue;b.hit.push(e);if(--b.p<0)b.dead=1}else if(b.k!=3)b.dead=1;hurt(e,b.d);if(b.k==4)chain(e,b.d);if(b.k==2&&b.bl){boom(b.x,b.y,.55);for(const o of en)if(o!==e&&!o.dead&&(o.x-b.x)**2+(o.y-b.y)**2<b.bl*b.bl)hurt(o,b.d*.5)}if(b.c&&R()<.5)tx.push({x:b.x,y:b.y-10,s:'CRIT!',c:'#ffd34d',life:.6});fx.push({x:b.x,y:b.y,vx:rr(-60,60),vy:rr(-60,0),life:.25,m:.25,r:2,k:2})}}
  if(!e.dead&&!e.d.g&&P.dead<=0&&e.y>0&&(e.x-P.x)**2+(e.y-P.y)**2<(e.d.r*.8+7)**2){if(!e.d.boss)hurt(e,3);hitP(Math.round((e.d.ram||12)*(LEVELS[lvl].dm||1)*DIF[dif].dm))}}
 for(const e of en)if(e.d.boss&&!e.dead)for(const b of pb){if(b.dead)continue;const qx=Math.abs(b.x-e.x)/e.d.hx,qy=Math.abs(b.y-e.y)/e.d.hy;if(qx**e.d.hull+qy**e.d.hull>1)continue;
  if(b.k==5){if(b.hit.includes(e))continue;b.hit.push(e);if(--b.p<0)b.dead=1}else b.dead=1;
  if(e.armored){fx.push({x:b.x,y:b.y,vx:rr(-90,90),vy:rr(-90,0),life:.18,m:.18,r:2,k:2});continue}
  hurt(e,b.d);if(b.k==2&&b.bl)boom(b.x,b.y,.55);fx.push({x:b.x,y:b.y,vx:rr(-60,60),vy:rr(-60,0),life:.25,m:.25,r:2,k:2})}
 for(const p of pk){p.t+=dt;if(p.k=='G'&&P.dead<=0){const dx=P.x-p.x,dy=P.y-p.y;if(dx*dx+dy*dy<12100){p.x+=dx*5*dt;p.y+=dy*5*dt}}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<20||p.x>W-20)p.vx*=-1;if(p.y>H+30)p.dead=1;
  if(!p.dead&&P.dead<=0&&(p.x-P.x)**2+(p.y-P.y)**2<32**2){p.dead=1;tone(660,.12,'triangle',.05,1320);let m;
   if(p.k=='G'){SAVE.gold+=p.v}else if(p.k=='C'){SAVE.gold+=50;m='+50 Gold'}else if(p.k=='B'){P.bombs=Math.min(5,P.bombs+1);m='BOMBE +1'}else{P.score+=1000;m='+1000'}
   if(m)tx.push({x:p.x,y:p.y,s:m,life:1})}}
 weaponsUpdate(dt);for(const f of fx){f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.k==3)f.r+=700*dt}
 for(const t of tx){t.life-=dt;t.y-=40*dt}
 pb=pb.filter(b=>!b.dead);eb=eb.filter(b=>!b.dead);en=en.filter(e=>!e.dead);pk=pk.filter(p=>!p.dead);fx=fx.filter(f=>f.life>0);tx=tx.filter(t=>t.life>0)}
/* Hintergrund: Meer, Wolken und Gelände ziehen mit der Fluggeschwindigkeit V vorbei; beim Endgegner wird es langsamer */
function bg(dt){const bs=st=='play'&&en.some(e=>e.d.boss&&!e.dead);V+=((bs?18:70)-V)*Math.min(1,dt*.6);const v=V*(ua&&ua.t=='freeze'?.15:1);seaY+=v*dt;foamY+=(v+30)*dt;
 if((ctm-=dt)<=0){ctm=rr(1.2,3);const i=R()*4|0,x=rr(-40,W-100);cl.push({i,x,y:-140});cs.push({i,x:rr(-40,W-100),y:-140})}
 cs.forEach(o=>o.y+=(v+35)*dt);cl.forEach(o=>o.y+=(v+145)*dt);
 cs=cs.filter(o=>o.y<H+140);cl=cl.filter(o=>o.y<H+140)}
for(let i=0;i<500;i++)bg(.03);

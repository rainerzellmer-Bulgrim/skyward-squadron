/* ===== RENDER ===== */
/* Bild in logischer Größe zeichnen (3D-Bilder haben k Gerätepixel je logischem Pixel) */
function dimg(s,x,y,al=1){const k=s.k||1,w=s.width/k,h=s.height/k;g.globalAlpha=al;g.drawImage(s,x-w/2,y-h/2,w,h);g.globalAlpha=1}
/* Kielwasser (Bug zeigt nach oben): Schaumspur aus den Heckpunkten, Bugwellen-Keil, Bugschaum */
function wake(e,hw,hl,k=1){const tr=e.tr||[],bow=e.y-hl*1.04;g.save();
 for(const p of tr){const u=p.a/2.6,r=hw*(.32+u*1.25),j=(p.s-.5)*hw*.9*u;g.globalAlpha=.26*(1-u)*(1-u*.6);g.drawImage(S.fm,p.x-r+j+Math.sin(p.a*2+p.s*6)*hw*.3*u,p.y-r*.6,r*2,r*1.2)}
 const tail=tr.length?tr[0].y:e.y+hl,L=Math.max(hl*1.7,tail-bow),q=g.createLinearGradient(0,bow,0,bow+L);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(1,'rgba(255,255,255,0)');
 g.globalAlpha=1;g.strokeStyle=q;g.lineWidth=1.7*k;
 for(const s of[-1,1])for(const o of[0,.12]){g.beginPath();g.moveTo(e.x+s*hw*(.12+o),bow+hl*o);g.quadraticCurveTo(e.x+s*hw*(1.1+o),bow+hl*(.5+o),e.x+s*(hw+L*(.34-o*.6)),bow+L);g.stroke()}
 g.globalAlpha=.45;g.drawImage(S.fm,e.x-hw*.7,bow-hw*.35,hw*1.4,hw*.8);g.restore()}
function drawGround(e){const d=e.d,s=S[d.s],k3=!!s.k;if(d.ship)wake(e,d.wr||20,d.wl||d.r);
 g.save();g.translate(e.x,e.y);if(k3)dimg(s,0,0);else g.drawImage(s,-s.width/2,-s.height/2);
 const ts=S[d.ts];for(const[a1,b1]of d.tu){if(ts&&ts.k)rot(ts,a1,b1,e.ta+Math.PI/2);else{g.fillStyle='#33414b';g.beginPath();g.arc(a1,b1,8,0,TAU);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(a1,b1);g.lineTo(a1+Math.cos(e.ta)*20,b1+Math.sin(e.ta)*20);g.stroke()}}
 if(e.hit>0){g.globalCompositeOperation='lighter';if(k3)dimg(s,0,0,.6);else{g.globalAlpha=.6;g.drawImage(s,-s.width/2,-s.height/2)}}g.restore();g.globalCompositeOperation='source-over';g.globalAlpha=1}
/* Damm mit Gleis für den Panzerzug, scrollt mit dem Meer */
const TRACK=spr(80,64,x=>{x.fillStyle='#4b4a46';x.fillRect(0,0,80,64);x.fillStyle='#6f6a5e';x.fillRect(8,0,64,64);for(let i=0;i<260;i++){x.fillStyle=`rgba(${R()<.5?30:200},${R()<.5?28:190},${R()<.5?25:170},.25)`;x.fillRect(8+R()*64,R()*64,2,2)}
 for(let y=0;y<64;y+=16){x.fillStyle='#5a3f28';x.fillRect(18,y+3,44,7);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(18,y+9,44,2)}for(const r of[29,49]){x.fillStyle='#8c939c';x.fillRect(r,0,3,64);x.fillStyle='#d7dde3';x.fillRect(r,0,1,64)}
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,0,8,64);x.fillRect(72,0,8,64)});
function drawTrack(e){const x=e.x-40,tb=Math.min(H+64,e.tb||0);g.save();g.beginPath();g.rect(x-6,-10,92,tb+10);g.clip();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-6,-10,92,tb+10);
 for(let y=-64+(seaY%64);y<tb;y+=64)g.drawImage(TRACK,x,y);g.restore();if(tb<H){g.fillStyle='#a51f28';g.fillRect(e.x-16,tb-8,32,8);g.fillStyle='#fff';g.fillRect(e.x-12,tb-6,8,4);g.fillRect(e.x+4,tb-6,8,4)}}
function drawBoss(e){const d=e.d,s=S[d.s],t=lt;
 if(d.move==='rail'&&!(TER.L&&TER.L.rails))drawTrack(e);if(d.ship)wake(e,d.hx*.82,d.wl||d.hy,2);
 if(s&&s.k){if(d.air)dimg(S[d.s+'s'],e.x+26,e.y+40,.28*shK(e.x+26,e.y+40));dimg(s,e.x,e.y);if(e.hit>0&&!e.armored){g.globalCompositeOperation='lighter';dimg(s,e.x,e.y,.45);g.globalCompositeOperation='source-over'}}
 else{g.fillStyle='#3b414a';g.beginPath();g.ellipse(e.x,e.y,d.hx,d.hy,0,0,TAU);g.fill()}
 if(d.parked&&S.scout){const A=ARTS[d.s];for(const[px,py]of d.parked){const x=e.x+px*A.s,y=e.y-py*A.s;rot(S.scouts,x+4,y+6,Math.PI,.3,.62);rot(S.scout,x,y,Math.PI,1,.62)}}
 for(const w of e.wrecks){const x=e.x+w.ox,y=e.y+w.oy;g.fillStyle='rgba(22,16,12,.8)';g.beginPath();g.ellipse(x,y,w.r*.95,w.r*.8,0,0,TAU);g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.35+.3*R();g.drawImage(LT3.f,x-w.r*.6,y-w.r*.6,w.r*1.2,w.r*1.2);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(R()<.12)fx.push({x:x+rr(-4,4),y,vx:rr(-10,10),vy:d.air?60:40,life:1,m:1,r:9,k:1})}
 for(const p of e.parts)if(!p.dead){const ps=S[p.d.s],a=p.d.rot===0?0:p.ta+Math.PI/2;
  if(ps&&ps.k){rot(ps,p.x,p.y,a);if(p.hit>0){g.globalCompositeOperation='lighter';rot(ps,p.x,p.y,a,.6);g.globalCompositeOperation='source-over'}}
  else{g.fillStyle='#555d68';g.beginPath();g.arc(p.x,p.y,p.d.r,0,TAU);g.fill()}
  if(p.d.launch&&S.scout&&(p.lc??1.6)<p.d.rate*DIF[dif].fr-1.1){rot(S.scouts,p.x+4,p.y+6,Math.PI,.3,.62);rot(S.scout,p.x,p.y-6,Math.PI,1,.62)}
  if(p.d.prop)prop3(p.x,p.y+20,11,15,3,p.ox<0?-1:1,t);
  if(p.d.glow){g.globalCompositeOperation='lighter';const r=10+5*Math.sin(t*9+p.ox)+3*R();g.globalAlpha=.8;g.drawImage(LT3.c,p.x-r,p.y-r,2*r,2*r);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
 const cx=e.x+e.cox,cy=e.y+e.coy;g.globalCompositeOperation='lighter';
 if(e.armored){g.globalAlpha=.22+.08*Math.sin(t*3);g.strokeStyle='#93c4cf';g.lineWidth=2;g.beginPath();g.arc(cx,cy,20,0,TAU);g.stroke()}
 else{const r=22+6*Math.sin(t*6);g.globalAlpha=.75;g.drawImage(LT3.r,cx-r,cy-r,2*r,2*r)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(const[ox,oy]of e.smk||[])if(R()<.5)fx.push({x:e.x+ox+rr(-3,3),y:e.y+oy,vx:rr(-12,12),vy:rr(30,60),life:rr(1,1.6),m:1.6,r:rr(7,11),k:1})}
function T(s,x,y,sz=20,col='#fff',al='left'){g.font=`800 ${sz}px system-ui,sans-serif`;g.textAlign=al;g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.82)';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function tile(t,off){const y=off%512;g.drawImage(t,0,y-512);g.drawImage(t,0,y);g.drawImage(t,0,y+512)}
const rot=(s,x,y,a,al=1,sc=1)=>{const q=sc/(s.k||1);g.save();g.translate(x,y);g.rotate(a);g.scale(q,q);g.globalAlpha=al;g.drawImage(s,-s.width/2,-s.height/2);g.restore()};
function render(){g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingQuality='high';g.save();g.clearRect(0,0,W,H);if(shk>0)g.translate(rr(-shk,shk)/2,rr(-shk,shk)/2);
 const LV=LEVELS[lvl];if(TER.L&&P&&(st=='play'||st=='clear'||st=='over'||st=='pause'))terDraw();else{tile(S.sea,seaY);tile(S.foam,foamY);if(LV.tint){g.fillStyle=LV.tint;g.fillRect(0,0,W,H)}}
 if(!(TER.C&&(st=='play'||st=='clear'||st=='over'||st=='pause')))cs.forEach(o=>g.drawImage(S.cs[o.i],o.x,o.y,380*o.k,250*o.k)); // über den Wolken keine Wolkenschatten von oben
 if(P&&st!='title'){
  for(const e of en)if(e.d.g&&!e.d.part){if(e.d.boss){if(!e.d.air)drawBoss(e)}else drawGround(e)}
  const fl=(o,x,y,a)=>{const s=S[o.d.s];if(o.drop){g.save();g.strokeStyle='rgba(214,178,96,.55)';g.lineWidth=1.4;g.setLineDash([5,7]);g.lineDashOffset=-o.t*18;g.beginPath();g.arc(x,y,o.d.r+7,0,TAU);g.stroke();g.restore()}
   const q=o.gs||1,hq=Math.max(0,(q-.6)/.4);rot(S[o.d.s+'s'],x+4+12*hq,y+6+20*hq,a,.25*shK(x+4+12*hq,y+6+20*hq),q);rot(s,x,y,a,1,q);if(o.hit>0){g.globalCompositeOperation='lighter';rot(s,x,y,a,.7,q);g.globalCompositeOperation='source-over'}};
  for(const e of en)if(e.d.boss&&e.d.air)drawBoss(e);
  for(const e of en)if(!e.d.g)fl(e,e.x,e.y,e.rot);
  for(const p of pk){const s=S['pk'+p.k]||S.pkC,w=s.width/2;if(p.k!='G'){g.globalAlpha=.25+.2*Math.sin(p.t*5);g.strokeStyle='#d6b260';g.lineWidth=1.2;g.beginPath();g.arc(p.x,p.y,w*.62,0,TAU);g.stroke();g.globalAlpha=1}
   g.save();g.translate(p.x,p.y);if(p.k=='M')g.scale(Math.max(.15,Math.abs(Math.cos(p.t*3))),1);else if(p.k!='G')g.rotate(Math.sin(p.t*1.7)*.12);g.drawImage(s,-w/2,-w/2,w,w);g.restore()}
  if(P.dead<=0&&!(P.inv>0&&(P.inv*12|0)%2)&&st!='over'){const f3=F3[P.pl.s];if(f3&&f3.size)drawPlayer3(f3,P.tilt*40,P.x,P.y,lt);else{const s=S[P.pl.s],sx=1-.14*Math.abs(P.tilt);g.save();g.translate(P.x+16,P.y+26);g.globalAlpha=.25;g.scale(sx,1);g.drawImage(S[P.pl.s+'s'],-38,-38);g.restore();g.save();g.translate(P.x,P.y);g.scale(sx,1);g.drawImage(s,-38,-38);g.restore();}
   drawDr();if(P.sh>1){g.strokeStyle=`rgba(120,230,255,${.2+.5*P.sh/P.shm})`;g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,30,0,TAU);g.stroke()}
   if(!(f3&&f3.size)){g.globalCompositeOperation='lighter';g.globalAlpha=.5+R()*.2;g.drawImage(S.b1,P.x-8,P.y+28,16,16);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
  g.globalCompositeOperation='lighter';
  for(const b of pb){if(b.k==0)g.drawImage(S.b0,b.x-4.5,b.y-12,9,24);else if(b.k==3)g.drawImage(S.b3,b.x-3,b.y-20,6,40);else if(b.k==4)g.drawImage(S.b4,b.x-8,b.y-8,16,16);else if(b.k==1)g.drawImage(S.b1,b.x-7,b.y-7,14,14);else if(b.k==5){const a=Math.atan2(b.vy,b.vx)+Math.PI/2,sc=b.r/14,vl=Math.hypot(b.vx,b.vy);for(const[o,al]of[[18,.2],[9,.45],[0,1]])rot(S.b5,b.x-b.vx/vl*o,b.y-b.vy/vl*o,a,al,sc);g.globalAlpha=1}else{g.globalCompositeOperation='source-over';rot(S.b2,b.x,b.y,Math.atan2(b.vy,b.vx)+Math.PI/2,1,.7);g.globalCompositeOperation='lighter'}}
  drawWeapons();g.globalCompositeOperation='lighter';
  for(const b of eb){const s=S.eb[b.k?1:0],w=s.width/2,h=s.height/2;g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);g.drawImage(s,-w/2,-h*.16,w,h);g.restore()}
  for(const f of fx){const u=1-f.life/f.m;if(f.k==0){g.globalAlpha=1-u;const r=f.r*(1+u);g.drawImage(S.fb,f.x-r,f.y-r,r*2,r*2)}else if(f.k==2){g.globalAlpha=1-u;g.fillStyle='#ffe9a0';g.fillRect(f.x,f.y,2,2)}else if(f.k==3){g.globalAlpha=1-u;g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.stroke()}else if(f.k==4){g.globalAlpha=1-u;g.strokeStyle='#bff3ff';g.lineWidth=3;g.beginPath();g.moveTo(f.a[0],f.a[1]);for(let i=1;i<4;i++){const t=i/4;g.lineTo(f.a[0]+(f.b[0]-f.a[0])*t+rr(-8,8),f.a[1]+(f.b[1]-f.a[1])*t+rr(-8,8))}g.lineTo(f.b[0],f.b[1]);g.stroke()}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(const f of fx)if(f.k==1){g.globalAlpha=(1-(1-f.life/f.m))*.6;const r=f.r*(1+(1-f.life/f.m));g.drawImage(S.sm,f.x-r,f.y-r,r*2,r*2)}
  g.globalAlpha=1}
 {const v=S.vig;g.drawImage(v[0],0,0,W,120);g.drawImage(v[1],0,H-140,W,140);g.drawImage(v[2],0,0,60,H);g.drawImage(v[3],W-60,0,60,H)}
 if(LV.rain){g.strokeStyle='rgba(190,205,220,.3)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<80;i++){const x=(i*67)%W,y=((i*131+foamY*7)%(H+60))-30;g.moveTo(x,y);g.lineTo(x-6,y+24)}g.stroke()}
 if(ua&&ua.t=='freeze'){g.fillStyle='rgba(120,200,255,.18)';g.fillRect(0,0,W,H)}if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*.8})`;g.fillRect(0,0,W,H)}
 g.restore();hud()}
function hud(){ultBtn();if(st=='talk'){talkR();return}if(st=='shop'){shopR();return}if(st=='lsel'){lselR();return}
 if(st=='title'){g.fillStyle='rgba(7,9,11,.55)';g.fillRect(0,0,W,H);T('SKYWARD',240,150,64,'#d6b260','center');T('SQUADRON',240,215,50,'#fff','center');T('Kapitel 1 · Der Aurora-Kern',240,250,15,'#d6b260','center');
  {const p=PL[sel];g.drawImage(S[p.s],170,300,140,140);T(p.n,240,480,28,'#fff','center');T(p.d+' · '+WP[p.w].n,240,508,15,'#b4bec6','center');T('Wechseln im Hangar',240,540,13,'#7f8b94','center')}
  btn(60,600,170,52,'START',1);btn(250,600,170,52,'HANGAR',1,'#93c4cf');
  T('Ziehen / Pfeile oder WASD · Leertaste = Bombe · P = Pause',240,700,13,'#b4bec6','center');T('Rekord '+hi+'  ·  Gold '+SAVE.gold+'  ·  Kristalle '+SAVE.crystals+'  ·  Level frei '+LEVELS.filter((_,i)=>lvUnl(i)).length,240,730,14,'#fff','center');return}
 T('PUNKTE '+P.score,14,32,20);T('● '+SAVE.gold,14,54,15,'#d6b260');T('◆ '+SAVE.crystals,100,54,15,'#93c4cf');T('REKORD '+Math.max(hi,P.score),W-14,32,16,'#b4bec6','right');
 T(WP[P.w].n+' '+'■'.repeat(1+up('main'))+'□'.repeat(5-up('main')),W-14,56,15,'#d6b260','right');
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(14,H-62,170,14);g.fillStyle=P.hp/P.hpm>.35?'#7fa86c':'#c2473a';g.fillRect(14,H-62,170*P.hp/P.hpm,14);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(14,H-46,170,9);g.fillStyle='#5c9fc0';g.fillRect(14,H-46,170*P.sh/P.shm,9);T('HP '+Math.ceil(P.hp)+'/'+P.hpm,18,H-51,12);if(curU())T(curU().n,216,H-18,12,'#d6b260');
 if(boss===null)boss=false;const b=en.find(e=>e.d.boss);if(b){const ps=b.parts||[],ph=ps.reduce((a,p)=>a+(p.dead?0:Math.max(0,p.hp)),0),pm=ps.reduce((a,p)=>a+p.mhp,0),f=Math.max(0,(ph+b.hp)/(pm+b.mhp));g.fillStyle='rgba(0,0,0,.5)';g.fillRect(60,70,360,10);g.fillStyle=b.armored?'#c06a32':'#b9392d';g.fillRect(60,70,360*f,10);T(b.d.name,240,62,14,'#fff','center');T(b.armored?'Waffen '+ps.filter(p=>!p.dead).length+'/'+ps.length:'Kern freigelegt',240,96,12,b.armored?'#cfa078':'#d6b260','center')}
 if(banner>0){g.globalAlpha=Math.min(1,banner);T('STAGE '+(lvl+1),240,300,46,'#d6b260','center');T(LEVELS[lvl].name+' · '+DNAME[dif],240,340,24,'#fff','center');g.globalAlpha=1}
 if(warn>0&&(warn*4|0)%2){T('WARNUNG',240,300,50,'#b9392d','center');T('Endgegner nähert sich',240,336,20,'#fff','center')}
 if(st=='pause'){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);T('PAUSE',240,390,48,'#fff','center');T('Tippen oder P zum Fortsetzen',240,430,18,'#b4bec6','center')}
 if(st=='over'){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,W,H);T('GAME OVER',240,360,50,'#b9392d','center');T('Punkte '+P.score,240,410,26,'#fff','center');T('Tippen oder Enter',240,455,18,'#b4bec6','center')}
 if(st=='clear'){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,W,H);T('STAGE GESCHAFFT',240,340,42,'#d6b260','center');T('Bonus '+bonus,240,390,24,'#fff','center');T('Punkte '+P.score,240,425,24,'#fff','center');T('Tippen → Hangar',240,475,18,'#b4bec6','center')}
 g.font='800 16px system-ui';for(const t of tx){g.globalAlpha=Math.min(1,t.life*2);T(t.s,t.x,t.y,16,t.c||'#fff','center')}g.globalAlpha=1}
function frame(t){const dt=Math.min(.033,(t-last)/1000||0);last=t;if(st!='pause')bg(dt);if(st=='talk')tc+=dt*45;if(P&&(st=='play'||st=='clear'||st=='over'))sim(dt);render();requestAnimationFrame(frame)}
requestAnimationFrame(frame);

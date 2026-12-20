/* ===== RENDER ===== */
function T(s,x,y,sz=20,col='#fff',al='left'){g.font=`800 ${sz}px system-ui,sans-serif`;g.textAlign=al;g.lineWidth=4;g.lineJoin='round';g.strokeStyle='rgba(0,20,40,.85)';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function tile(t,off){const y=off%512;g.drawImage(t,0,y-512);g.drawImage(t,0,y);g.drawImage(t,0,y+512)}
const rot=(s,x,y,a,al=1,sc=1)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(sc,sc);g.globalAlpha=al;g.drawImage(s,-s.width/2,-s.height/2);g.restore()};
function render(){g.setTransform(DPR,0,0,DPR,0,0);g.imageSmoothingQuality='high';g.save();g.clearRect(0,0,W,H);if(shk>0)g.translate(rr(-shk,shk)/2,rr(-shk,shk)/2);
 tile(S.sea,seaY);tile(S.foam,foamY);isl.forEach(o=>g.drawImage(o.s,o.x-o.s.width/2,o.y-o.s.height/2));
 g.globalAlpha=.16;cs.forEach(o=>g.drawImage(S.cs[o.i],o.x,o.y));g.globalAlpha=1;const LV=LEVELS[lvl];if(LV.tint){g.fillStyle=LV.tint;g.fillRect(0,0,W,H)}
 if(P&&st!='title'){
  for(const e of en)if(e.d.g){const s=S[e.d.s],hw=s.width/2,hh=s.height/2;g.save();g.translate(e.x,e.y);g.drawImage(s,-hw,-hh);for(const[a1,b1]of e.d.tu){g.fillStyle='#33414b';g.beginPath();g.arc(a1,b1,8,0,TAU);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(a1,b1);g.lineTo(a1+Math.cos(e.ta)*20,b1+Math.sin(e.ta)*20);g.stroke()}if(e.hit>0){g.globalCompositeOperation='lighter';g.globalAlpha=.6;g.drawImage(s,-hw,-hh)}g.restore()}
  const fl=(o,x,y,a)=>{const s=S[o.d.s];if(o.drop){g.globalAlpha=.5+.3*Math.sin(o.t*8);g.fillStyle='#ff4040';g.beginPath();g.arc(x,y,o.d.r+8,0,TAU);g.fill();g.globalAlpha=1}
   rot(S[o.d.s+'s'],x+16,y+26,a,.25);rot(s,x,y,a);if(o.hit>0){g.globalCompositeOperation='lighter';rot(s,x,y,a,.7);g.globalCompositeOperation='source-over'}};
  for(const e of en)if(!e.d.g)fl(e,e.x,e.y,e.rot);
  for(const p of pk){const c={P:'#ff4b4b',W:'#4aa8ff',C:'#ffd34d',G:'#ffd34d',B:'#ffb020',M:'#ffd34d'}[p.k],s=1+.08*Math.sin(p.t*8);g.save();g.translate(p.x,p.y);g.scale(p.k=='M'?Math.abs(Math.cos(p.t*4)):s,s);g.fillStyle=c;g.beginPath();g.arc(0,0,p.k=='G'?8:15,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.restore();if(p.k!='M'&&p.k!='G')T(p.k=='C'?'$':p.k,p.x,p.y+6,17,'#fff','center')}
  if(P.dead<=0&&!(P.inv>0&&(P.inv*12|0)%2)&&st!='over'){const f3=F3[P.pl.s];if(f3&&f3.size)drawPlayer3(f3,P.tilt*40,P.x,P.y,lt);else{const s=S[P.pl.s],sx=1-.14*Math.abs(P.tilt);g.save();g.translate(P.x+16,P.y+26);g.globalAlpha=.25;g.scale(sx,1);g.drawImage(S[P.pl.s+'s'],-38,-38);g.restore();g.save();g.translate(P.x,P.y);g.scale(sx,1);g.drawImage(s,-38,-38);g.restore();}
   drawDr();if(P.sh>1){g.strokeStyle=`rgba(120,230,255,${.2+.5*P.sh/P.shm})`;g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,30,0,TAU);g.stroke()}
   if(!(f3&&f3.size)){g.globalCompositeOperation='lighter';g.globalAlpha=.5+R()*.2;g.drawImage(S.b1,P.x-8,P.y+28,16,16);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
  g.globalCompositeOperation='lighter';
  for(const b of pb){if(b.k==0)g.drawImage(S.b0,b.x-4.5,b.y-12,9,24);else if(b.k==3)g.drawImage(S.b3,b.x-3,b.y-20,6,40);else if(b.k==4)g.drawImage(S.b4,b.x-8,b.y-8,16,16);else if(b.k==1)g.drawImage(S.b1,b.x-7,b.y-7,14,14);else if(b.k==5){const a=Math.atan2(b.vy,b.vx)+Math.PI/2,sc=b.r/14,vl=Math.hypot(b.vx,b.vy);for(const[o,al]of[[18,.2],[9,.45],[0,1]])rot(S.b5,b.x-b.vx/vl*o,b.y-b.vy/vl*o,a,al,sc);g.globalAlpha=1}else{g.globalCompositeOperation='source-over';rot(S.b2,b.x,b.y,Math.atan2(b.vy,b.vx)+Math.PI/2,1,.7);g.globalCompositeOperation='lighter'}}
  drawWeapons();g.globalCompositeOperation='lighter';
  for(const b of eb){const s=S.eb[b.k],w=s.width*.7;g.drawImage(s,b.x-w/2,b.y-w/2,w,w)}
  for(const f of fx){const u=1-f.life/f.m;if(f.k==0){g.globalAlpha=1-u;const r=f.r*(1+u);g.drawImage(S.fb,f.x-r,f.y-r,r*2,r*2)}else if(f.k==2){g.globalAlpha=1-u;g.fillStyle='#ffe9a0';g.fillRect(f.x,f.y,2,2)}else if(f.k==3){g.globalAlpha=1-u;g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.stroke()}else if(f.k==4){g.globalAlpha=1-u;g.strokeStyle='#bff3ff';g.lineWidth=3;g.beginPath();g.moveTo(f.a[0],f.a[1]);for(let i=1;i<4;i++){const t=i/4;g.lineTo(f.a[0]+(f.b[0]-f.a[0])*t+rr(-8,8),f.a[1]+(f.b[1]-f.a[1])*t+rr(-8,8))}g.lineTo(f.b[0],f.b[1]);g.stroke()}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(const f of fx)if(f.k==1){g.globalAlpha=(1-(1-f.life/f.m))*.6;const r=f.r*(1+(1-f.life/f.m));g.drawImage(S.sm,f.x-r,f.y-r,r*2,r*2)}
  g.globalAlpha=1}
 cl.forEach(o=>{g.globalAlpha=.6;g.drawImage(S.cld[o.i],o.x,o.y)});g.globalAlpha=1;
 if(LV.rain){g.strokeStyle='rgba(200,220,255,.35)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<80;i++){const x=(i*67)%W,y=((i*131+foamY*7)%(H+60))-30;g.moveTo(x,y);g.lineTo(x-6,y+24)}g.stroke()}
 if(ua&&ua.t=='freeze'){g.fillStyle='rgba(120,200,255,.18)';g.fillRect(0,0,W,H)}if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*.8})`;g.fillRect(0,0,W,H)}
 g.restore();hud()}
function hud(){if(st=='talk'){talkR();return}if(st=='shop'){shopR();return}if(st=='lsel'){lselR();return}
 if(st=='title'){g.fillStyle='rgba(2,14,28,.55)';g.fillRect(0,0,W,H);T('SKYWARD',240,150,64,'#ffd34d','center');T('SQUADRON',240,215,50,'#fff','center');T('Kapitel 1 · Der Aurora-Kern',240,250,15,'#ffd34d','center');
  {const p=PL[sel];g.drawImage(S[p.s],170,300,140,140);T(p.n,240,480,28,'#fff','center');T(p.d+' · '+WP[p.w].n,240,508,15,'#bfe3ff','center');T('Wechseln im Hangar',240,540,13,'#8fa6ba','center')}
  g.fillStyle='#ffd34d';g.beginPath();g.roundRect(60,600,170,52,12);g.fill();T('START',145,637,26,'#10253a','center');g.fillStyle='#7fe8ff';g.beginPath();g.roundRect(250,600,170,52,12);g.fill();T('HANGAR',335,636,22,'#10253a','center');
  T('Ziehen / Pfeile oder WASD · Leertaste = Bombe · P = Pause',240,700,13,'#bfe3ff','center');T('Rekord '+hi+'  ·  Gold '+SAVE.gold+'  ·  Kristalle '+SAVE.crystals+'  ·  Level frei '+LEVELS.filter((_,i)=>lvUnl(i)).length,240,730,14,'#fff','center');return}
 T('PUNKTE '+P.score,14,32,20);T('● '+SAVE.gold,14,54,15,'#ffd34d');T('◆ '+SAVE.crystals,100,54,15,'#7fe8ff');T('REKORD '+Math.max(hi,P.score),W-14,32,16,'#bfe3ff','right');
 T(WP[P.w].n+' '+'■'.repeat(1+up('main'))+'□'.repeat(5-up('main')),W-14,56,15,'#ffd34d','right');
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(14,H-62,170,14);g.fillStyle=P.hp/P.hpm>.35?'#4be08a':'#ff5a4a';g.fillRect(14,H-62,170*P.hp/P.hpm,14);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(14,H-46,170,9);g.fillStyle='#38c6ff';g.fillRect(14,H-46,170*P.sh/P.shm,9);T('HP '+Math.ceil(P.hp)+'/'+P.hpm,18,H-51,12);T(curU()?curU().n:'keine Ultima',216,H-18,12,'#ffd34d');
 for(let i=0;i<P.bombs;i++){g.fillStyle='#ffb020';g.beginPath();g.arc(150+i*24,H-24,9,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
 if(boss===null)boss=false;const b=en.find(e=>e.d.boss);if(b){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(60,70,360,10);g.fillStyle='#ff4a3a';g.fillRect(60,70,360*Math.max(0,b.hp/b.mhp),10);T(b.d.name,240,62,14,'#fff','center')}
 if(banner>0){g.globalAlpha=Math.min(1,banner);T('STAGE '+(lvl+1),240,300,46,'#ffd34d','center');T(LEVELS[lvl].name+' · '+DNAME[dif],240,340,24,'#fff','center');g.globalAlpha=1}
 if(warn>0&&(warn*4|0)%2){T('WARNUNG',240,300,50,'#ff4a3a','center');T('Endgegner nähert sich',240,336,20,'#fff','center')}
 if(st=='pause'){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);T('PAUSE',240,390,48,'#fff','center');T('Tippen oder P zum Fortsetzen',240,430,18,'#bfe3ff','center')}
 if(st=='over'){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,W,H);T('GAME OVER',240,360,50,'#ff4a3a','center');T('Punkte '+P.score,240,410,26,'#fff','center');T('Tippen oder Enter',240,455,18,'#bfe3ff','center')}
 if(st=='clear'){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,W,H);T('STAGE GESCHAFFT',240,340,42,'#ffd34d','center');T('Bonus '+bonus,240,390,24,'#fff','center');T('Punkte '+P.score,240,425,24,'#fff','center');T('Tippen → Hangar',240,475,18,'#bfe3ff','center')}
 g.font='800 16px system-ui';for(const t of tx){g.globalAlpha=Math.min(1,t.life*2);T(t.s,t.x,t.y,16,t.c||'#fff','center')}g.globalAlpha=1}
function frame(t){const dt=Math.min(.033,(t-last)/1000||0);last=t;if(st!='pause')bg(dt);if(st=='talk')tc+=dt*45;if(P&&(st=='play'||st=='clear'||st=='over'))sim(dt);render();requestAnimationFrame(frame)}
requestAnimationFrame(frame);

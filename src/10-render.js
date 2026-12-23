/* ===== RENDER ===== */
/* Bild in logischer Größe zeichnen (3D-Bilder haben k Gerätepixel je logischem Pixel) */
function dimg(s,x,y,al=1){const k=s.k||1,w=s.width/k,h=s.height/k;g.globalAlpha=al;g.drawImage(s,x-w/2,y-h/2,w,h);g.globalAlpha=1}
const bugWelle=(g,X,Y,hw,hl,k,t)=>{const L=hl*2.1,N=hl>150?84:38;for(const s of[-1,1])for(let i=1;i<N;i++){const u=i/N,w=.5+.5*Math.sin(i*.83+t+s)*Math.sin(i*.31+s*2),x=X+s*hw*(.5+.72*Math.sqrt(u)+u*u*1.25),y=Y+L*u,r=(1.6+5*u+1.4*w)*k;g.globalAlpha=(.13+.16*w)*(1-u)**1.1;g.drawImage(S.fm,x-r*1.1,y-r*1.5,r*2.2,r*3)}};
/* Ganze Flotten (Mission 14): die Bugwelle als Folge von zehn vorgerechneten Bildern statt hunderter Tupfer je Bild */
const BUGB={};function bugBild(hw,hl,k){return BUGB[hw+':'+hl+':'+k]??=Array.from({length:10},(_,i)=>{const lw=Math.ceil(hw*5.2+24),lh=Math.ceil(hl*2.1+36),c=document.createElement('canvas');c.width=lw*1.5;c.height=lh*1.5;c.lw=lw;c.lh=lh;const x=c.getContext('2d');x.scale(1.5,1.5);bugWelle(x,lw/2,12,hw,hl,k,i/10*TAU);return c})}
/* Kielwasser (Bug zeigt nach oben): Schaumspur aus den Heckpunkten, Bugwellen-Keil, Bugschaum */
function wake(e,hw,hl,k=1){const tr=e.tr||[],bow=e.y-hl*1.04;g.save();
 for(const p of tr){const u=p.a/2.6,r=hw*(.32+u*1.25),j=(p.s-.5)*hw*.9*u;g.globalAlpha=(SI?.42:.26)*(1-u)*(1-u*.6);g.drawImage(S.fm,p.x-r+j+Math.sin(p.a*2+p.s*6)*hw*.3*u,p.y-r*.6,r*2,r*1.2)}
 // Bugwelle: zwei gefiederte, geschwungene Schaumfahnen, die sich nach hinten auflösen
 if(SI){const B=bugBild(hw,hl,k),n=B.length;const q=B[(lt*2.2/TAU*n|0)%n];g.globalAlpha=1;g.drawImage(q,e.x-q.lw/2,bow-12,q.lw,q.lh)}else bugWelle(g,e.x,bow,hw,hl,k,lt*2.2);
 g.globalAlpha=.45;g.drawImage(S.fm,e.x-hw*.7,bow-hw*.35,hw*1.4,hw*.8);g.restore()}
function drawGround(e){const d=e.d,s=S[d.s];if(!s)return;const k3=!!s.k;if(d.ship&&!LEVELS[lvl].fest&&!(SI&&e.lost))wake(e,d.wr||20,d.wl||d.r); // fest: vor Anker, kein Kielwasser

 g.save();g.translate(e.x,e.y);const yw=e.yaw||0;if(yw)g.rotate(yw);if(k3)dimg(s,0,0);else g.drawImage(s,-s.width/2,-s.height/2); // Schiffe drehen im Zickzack leicht in den Kurs
 const ts=S[d.ts];for(const[a1,b1]of d.tu){if(ts&&ts.k)rot(ts,a1,b1,e.ta+Math.PI/2-yw);else{g.fillStyle='#33414b';g.beginPath();g.arc(a1,b1,8,0,TAU);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.beginPath();g.moveTo(a1,b1);g.lineTo(a1+Math.cos(e.ta)*20,b1+Math.sin(e.ta)*20);g.stroke()}}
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
function tile(t,off){const y=off%512;if(XT>0)g.drawImage(t,0,y-1024);g.drawImage(t,0,y-512);g.drawImage(t,0,y);g.drawImage(t,0,y+512)}
const rot=(s,x,y,a,al=1,sc=1,sx=1)=>{const q=sc/(s.k||1);g.save();g.translate(x,y);g.rotate(a);g.scale(q*(Math.abs(sx)<.12?.12*Math.sign(sx||1):sx),q);g.globalAlpha=al;g.drawImage(s,-s.width/2,-s.height/2);g.restore()};
let FDT=0;
function render(){g.setTransform(DPR,0,0,DPR,0,XT*DPR);g.imageSmoothingQuality='high';if(st=='k2'){k2R();return}if(st=='manga'){canBtn();mangaR(FDT);return}g.save();g.clearRect(0,-XT,W,VH());if(shk>0)g.translate(rr(-shk,shk)/2,rr(-shk,shk)/2);
 const LV=LEVELS[lvl],fly=P&&(st=='play'||st=='debrief'||st=='over'||st=='pause');if(TER.L&&fly){terDraw();drawFeuerU();drawOelU();drawAdmU();drawFlaecheU()}else{tile(S.sea,seaY);tile(S.foam,foamY);if(LV.tint){full(LV.tint)}}
 if(!((TER.C||KE)&&fly))cs.forEach(o=>g.drawImage(S.cs[o.i],o.x,o.y,380*o.k,250*o.k)); // über den Wolken keine Wolkenschatten von oben
 if(fly){
  for(const e of en)if(e.d.g&&!e.d.part){if(e.d.boss){if(!e.d.air)drawBoss(e)}else drawGround(e)}
  zgDeck();drawDeko();drawZug();drawOwn();drawSchiffU();drawKolonneU();drawStimmeU();drawGleisU(); // eigene Schiffe und Flak
  const fl=(o,x,y,a)=>{const s=S[o.d.s];if(!s||o.st==='out')return;const bl=o.d.ai==='blitz',q=o.gs||1,hq=Math.max(0,(q-.6)/.4),rl=o.rl?Math.cos(o.rl):1; // Höhe: größer und mit weiterem Schatten; Rolle: schmaler
   if(!bl)rot(S[o.d.s+'s'],x+5+14*hq,y+8+22*hq,a,.25*shK(x+5+14*hq,y+8+22*hq),q,rl);rot(s,x,y,a,1,q,rl);props3(s,x,y,a,q,rl);if(o.hit>0&&!o.G){g.globalCompositeOperation='lighter';rot(s,x,y,a,.6,q,rl);g.globalCompositeOperation='source-over'}};
  for(const e of en)if(e.d.boss&&e.d.air)drawBoss(e);
  drawGleisO();drawRiesenU();drawKreuzU();drawLetztU();drawKond();drawWrecks();drawSchatten();drawAl();drawSchwarm();for(const e of en)if(e.d.ai==='sack')drawSack(e);else if(!e.d.g&&!e.strom&&e.d.ai!=='schatten'){fl(e,e.x,e.y,e.rot);if(film())drawFilm(e)}
  if(P.dead<=0&&!(P.inv>0&&P.inv<.2&&!film()&&(P.inv*30|0)%2)){const f3=F3[P.pl.s],fq=FN?1+.17*FN.hub-.1*FN.tief:1,tq0=P.to>0?1-P.to/P.to0:1,tq=(.6+.4*tq0*tq0*(3-2*tq0))*fq;g.save();if(tq!==1){g.translate(P.x,P.y);g.scale(tq,tq);g.translate(-P.x,-P.y)} /* beim Start klein: noch am Boden */if(f3&&f3.size)drawPlayer3(f3,P.tilt*40+(P.rock>0?Math.sin(P.rock*26)*28:0),P.x,P.y,lt);else if(S[P.pl.s]){const s=S[P.pl.s],sx=1-.14*Math.abs(P.tilt);g.save();g.translate(P.x+16,P.y+26);g.globalAlpha=.25;g.scale(sx,1);g.drawImage(S[P.pl.s+'s'],-38,-38);g.restore();g.save();g.translate(P.x,P.y);g.scale(sx,1);g.drawImage(s,-38,-38);g.restore()}drawKlappen();g.restore()}
  drawFeuerM();drawStimmeM();g.globalCompositeOperation='lighter';
  for(const b of pb){if(b.fm){filmLine(b);continue}const s=b.k?S.b1:S.b0,a=Math.atan2(b.vy,b.vx)+Math.PI/2;rot(s,b.x,b.y,a,b.al?.6:1,b.k?.62:.5)}
  for(const b of eb){if(b.fm){filmLine(b);continue}const s=S.eb[b.k?1:0],f=b.fz!=null?.62:1,w=s.width/2*f,h=s.height/2*f;g.save();g.translate(b.x,b.y);g.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);g.drawImage(s,-w/2,-h*.16,w,h);g.restore()}
  for(const f of fx){const u=1-f.life/f.m;if(f.k==0){g.globalAlpha=1-u;const r=f.r*(1+u);g.drawImage(S.fb,f.x-r,f.y-r,r*2,r*2)}else if(f.k==2){g.globalAlpha=1-u;g.fillStyle='#ffe2a0';g.fillRect(f.x,f.y,2,2)}else if(f.k>=6&&f.k!=7&&f.k!=9)drawFxAdd(f,u);else if(f.k==5){g.globalAlpha=.55*(f.life/f.m);const r=f.r;g.drawImage(S.fb,f.x-r,f.y-r,r*2,r*2)}else if(f.k==3){g.globalAlpha=1-u;g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.stroke()}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  for(const f of fx)if(f.k==1){const u=1-f.life/f.m,r=f.r*(1+u);g.globalAlpha=(1-u)*(f.wt?.4:f.dk?.78:.6);g.drawImage(f.wt?S.fm:S.sm,f.x-r,f.y-r,r*2,r*2)} // Rauch: dk dunkel und dicht, wt Gischt
   else if(f.k==7||f.k==9)drawFxNorm(f,1-f.life/f.m)
   else if(f.k==4){const u=1-f.life/f.m,r=f.r*(.5+.7*Math.sqrt(u));g.globalAlpha=Math.min(1,(1-u)**1.2*1.15);g.drawImage(S.flk,f.x-r,f.y-r,r*2,r*2)} // Sprengwolke der Flak
  g.globalAlpha=1;drawWarn();drawGleisW();drawKreuzO();drawLetztO();drawOelN();drawZwei()}
 {const v=S.vig;g.drawImage(v[0],0,-XT,W,120+XT*.4);g.drawImage(v[1],0,H-140+XB*.6,W,140+XB*.4);g.drawImage(v[2],0,-XT,60,VH());g.drawImage(v[3],W-60,-XT,60,VH())}
 if(LV.ash&&fly)ashFall();if(fly){drawRiesenO();drawFeuerO();drawSchiffO();drawKolonneO();drawStimmeO();drawOelO();drawFlaecheO()}
 if(LV.dawn&&fly){const q=.44*(1-Math.min(1,lt/75));if(q>.005){full(`rgba(14,18,36,${q.toFixed(3)})`)}} // Angriff vor Sonnenaufgang: es wird langsam hell
 if(LV.rain){g.strokeStyle='rgba(190,205,220,.3)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<80;i++){const x=(i*67)%W,y=((i*131+foamY*7)%(VH()+60))-30-XT;g.moveTo(x,y);g.lineTo(x-6,y+24)}g.stroke()}
 if(flash>0){full(`rgba(255,255,255,${flash*.8})`)}
 lzHud();swHinweis();g.restore();if(zgDunkel()){canBtn();sigBtn();return}hud()}
/* Balken mit Beschriftung */
function bar(x,y,w,h,f,c){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x,y,w,h);g.fillStyle=c;g.fillRect(x,y,w*cl2(f,0,1),h)}
/* Abendroter Himmel für Titel und Kampagne (Leitmotiv Akane) */
function akane(a=1){const q=g.createLinearGradient(0,-XT,0,H+XB);q.addColorStop(0,`rgba(10,8,8,${.92*a})`);q.addColorStop(.42,`rgba(70,24,18,${.72*a})`);q.addColorStop(.62,`rgba(124,42,32,${.5*a})`);q.addColorStop(1,`rgba(8,8,9,${.92*a})`);full(q)}
function hud(){canBtn();sigBtn();if(st=='log'){campR();return}
 if(st=='title'){akane();g.font='300 18px Georgia,serif';T('茜空',240,150,40,'#c4523e','center');T('AKANEZORA',240,215,56,'#e8e2d4','center');T('Roter Himmel',240,252,20,'#b89a5a','center');
  T('Pazifik 1943 – 1945',240,300,15,'#9a9a90','center');
  if(S.a6m2){g.globalAlpha=.25;g.drawImage(S.a6m2s,240-76+22,420-76+34,152,152);g.globalAlpha=.95;g.drawImage(S.a6m2,240-76,420-76,152,152);g.globalAlpha=1}
  const at=SAVE.sto.at;btn(90,560,300,56,endeZu()?'KAMPAGNE BEENDET':at?'FORTSETZEN':'KAMPAGNE BEGINNEN');btn(90,632,300,56,'LOGBUCH',1,'#7a7870');btn(90,700,300,42,K2S==='lädt'?'WIRD GELADEN …':K2S==='fehlt'?'NICHT GEFUNDEN, NOCH MAL?':'BLEIHIMMEL · 1910–1945',1,'#6f7f86');
  T('Ziehen oder Pfeiltasten · Kanonen: Knopf oder Leertaste',240,766,12,'#8a8a82','center');T('Die Ereignisse sind historisch, die Hauptfiguren erfunden.',240,784,12,'#6a6a64','center');return}
 const L=LEVELS[lvl];
 g.save();g.translate(0,SAT-XT); // Anzeigen sitzen am echten Bildrand
 T(L.name,14,28,15,'#b89a5a');if(!UEB&&!L.still&&!GB&&!GK&&!LF)T('Abschüsse '+P.kills,W-14,28,15,'#ece6da','right');
 if(al.some(a=>a.jagd)&&!KO&&!(SW&&SW.ph)&&!(AD&&AD.ph>=2)&&!(KF&&KF.ph)){const n=jgLeft();T('Eigene Jäger '+n,W-14,50,13,n?'#cfc6b4':'#c45a4c','right')}
 if(SW&&!(SI&&SI.ph===3))swHud();
 const G=L.goal||{};if(UEB)uebHud();else if(AD)adHud();else if(KF&&KF.ph)kfHud();else if(G.t=='zug'&&BZ)bzHud();else if(G.t=='feuer'&&FN)feHud();else if(G.t=='schiff'&&SI)siHud();else if(G.t=='kolonne'&&KO)koHud();else if(G.t=='stimme'&&KE)keHud();else if(G.t=='gleis'&&GB)gbHud();else if(G.t=='kreuz'&&GK)gkHud();else if(G.t=='letzt'&&LF)lfHud();else if(G.t=='last')T(LZ&&LZ.los?'Rückflug':'250-kg-Bombe unter dem Rumpf',14,50,13,'#cfc6b4');else if(G.t=='riesen'&&RI)T('Bomber abgedrängt: '+RI.n+'  ·  nötig '+riNeed(),14,50,13,riGenug()?'#9aa07a':'#cfc6b4');else if(G.t=='zeuge'){const n=lastFl().length+al.filter(a=>a.st==='letzt').length;T('Bombenträger im Verband: '+n,14,50,13,'#cfc6b4')}else if(G.t=='ships'){const s=ownShips(),need=G.need[dif];T('Schiffe '+s.left+'/'+s.all+'  ·  nötig '+need,14,50,13,s.left>need?'#cfc6b4':s.left==need?'#d0a060':'#c45a4c')}else if(G.t=='escort'){const n=al.filter(a=>gAl(a,G)),ok=n.filter(a=>!a.lost).length,need=G.need[dif];T('Bomber '+ok+'/'+n.length+'  ·  nötig '+need,14,50,13,ok>need?'#cfc6b4':ok==need?'#d0a060':'#c45a4c')}
 else T(G.who==='koji'?'Ziel: Kōji heimbringen':'Ziel: überleben',14,50,13,'#cfc6b4');
 let oy=GB||KF&&KF.ph?79:68;if(!L.still)for(const o of OBS)if(o.st!=='verborgen'){T((o.st==='ok'?'✓ ':o.st==='fail'?'✗ ':'◇ ')+'Nebenziel: '+o.t,14,oy,12,o.st==='ok'?'#9aa07a':o.st==='fail'?'#8a6a60':'#cfc6b4');oy+=17}
 if(RAD){const c=CH[RAD.w]||{n:'Funk'},a=Math.min(1,RAD.life*2),pt=rPort(RAD.w),y0=oy+4,tx0=pt?76:24;g.font='600 15px system-ui,sans-serif';const zl=wrap(RAD.s,pt?324:376).slice(0,3),hr=[60,60,66,82][zl.length]; // rechts bleibt Platz für den Tonknopf
 g.globalAlpha=a;g.fillStyle='rgba(12,12,11,.76)';g.beginPath();g.roundRect(12,y0,456,hr,6);g.fill();g.fillStyle='rgba(184,154,90,.7)';g.fillRect(12,y0,3,hr);
  if(pt){g.drawImage(pt,18,y0+4,52,52);g.strokeStyle='rgba(184,154,90,.8)';g.lineWidth=1.5;g.strokeRect(18,y0+4,52,52)}
  T(RAD.n||c.n,tx0,y0+20,13,'#b89a5a');g.font='600 15px system-ui,sans-serif';g.fillStyle='#ece6da';g.textAlign='left';zl.forEach((s,i)=>g.fillText(s,tx0,y0+40+i*18));g.globalAlpha=1;oy=y0+hr+2}
 if(KE&&st!='debrief')keFunk(oy+4);
 g.restore();
 if(OBJB&&st=='play'&&(OBJB.life-=FDT)>0){g.globalAlpha=Math.min(1,OBJB.life*1.5);T(OBJB.s==='ok'?'NEBENZIEL ERFÜLLT':OBJB.s==='fail'?'NEBENZIEL VERFEHLT':'NEUES NEBENZIEL',240,236,15,OBJB.s==='fail'?'#b0705a':'#c9a56a','center');T(OBJB.t,240,260,18,'#ece6da','center');g.globalAlpha=1}
 // Zelle und Munition unten links
 g.save();g.translate(0,XB-SAB);
 T(P.pl.n,14,H-86,12,'#9a9a90');if(film()){const q=1-P.hp/P.hpm;bar(14,H-76,170,10,q,q<.65?'#b89a5a':'#b04a3a');T('DU AUF FILM  '+Math.round(q*100)+' %',190,H-66,11,'#cfc6b4');T('Waffen gesichert · Filmkamera Typ 89',14,H-46,11,'#9a9a90')}else{bar(14,H-76,170,10,P.hp/P.hpm,P.hp/P.hpm>.35?'#8a9a6a':'#b04a3a');T('ZELLE',190,H-66,11,'#9a9a90');
 if(P.pl.mg.ammo){bar(14,H-58,170,6,P.mg/P.pl.mg.ammo,'#b89a5a');T('7,7 mm  '+P.mg,190,H-51,11,P.mg?'#cfc6b4':'#c45a4c')}else T(!P.ca?'Kanonen leer':P.pl.schraeg?'Rohre schräg nach oben: Ziel über den Kreis bringen':P.klq>.3?'Kampfklappen ausgefahren':'Vier Kanonen Typ 99-2 in den Flügeln',14,H-51,11,P.klq>.3?'#d0b070':'#9a9a90');
 bar(14,H-44,170,6,P.ca/P.pl.can.ammo,'#c4823e');T(GK||LF?'20 mm ausgebaut':'20 mm  '+P.ca,190,H-37,11,GK||LF?'#8a8474':P.ca?'#cfc6b4':'#c45a4c')}
 g.restore();
 if(banner>0&&st=='play'){g.globalAlpha=Math.min(1,banner);T(L.date,240,290,18,'#b89a5a','center');T(L.name,240,326,32,'#ece6da','center');T(L.place+' · '+DNAME[dif],240,356,16,'#9a9a90','center');g.globalAlpha=1}
 uebMitte();if(warn>0&&(warn*4|0)%2)T('HINTERHALT',240,300,40,'#b04a3a','center');
 if(home&&home<3){g.globalAlpha=Math.min(1,(3-home));T('RÜCKFLUG',240,320,30,'#b89a5a','center');g.globalAlpha=1}
 if(st=='pause'){full('rgba(0,0,0,.55)');T('PAUSE',240,300,44,'#ece6da','center');T(L.name+' · '+L.date,240,332,14,'#9a9a90','center');btn(90,380,300,56,'WEITERFLIEGEN');btn(90,452,300,56,'MISSION NEU STARTEN',1,'#7a7870');btn(90,524,300,56,RPL?'ZUM LOGBUCH':'ZUM TITEL',1,'#7a7870')}
 if(st=='over'){full('rgba(6,6,7,.72)');const sd=RES&&RES.why=='Abgeschossen';T(sd?'ABGESCHOSSEN':UEB?'ÜBUNG VERLOREN':'AUFTRAG GESCHEITERT',240,350,sd?40:32,'#b04a3a','center');T(RES&&RES.why&&!sd?RES.why:L.name,240,396,17,'#cfc6b4','center');
  g.font='italic 15px Georgia,serif';g.textAlign='center';g.fillStyle='#bdb4a2';wrap(RPL?'Ein Flug aus dem Logbuch. Er ändert nichts an deiner Geschichte.':'Die Geschichte geht auch nach einer Niederlage weiter. Wer will, fliegt die Mission noch einmal.',380).forEach((s,i)=>g.fillText(s,240,436+i*21));
  btn(30,500,200,52,'NEU VERSUCHEN');btn(250,500,200,52,RPL?'ZUM LOGBUCH':'WEITER',1,'#b04a3a')}
 if(st=='debrief'&&RES){full(RES.wort?'#060607':'rgba(6,6,7,.8)');T(UEB?'ÜBUNG GEWONNEN':L.still?L.titel||'DER BERICHT':'AUFTRAG ERFÜLLT',240,120,32,L.still?'#cfc6b4':'#b89a5a','center');T(L.name+' · '+L.date,240,152,15,'#9a9a90','center');
  const rows=RES.rows?RES.rows:RES.zg?[['Gestartet',RES.zg[0]],['Heimgekehrt',RES.zg[1]],['Zurück zum Berichten','Ren, Kōji']]:RES.ueb?[['Ren : '+RES.wer,RES.ueb.join(' : ')],['Schüler auf Film',RES.kills+' von 4'],['Treffer im Schleppsack',RES.sack]]:[['Abschüsse',RES.kills],...(RES.wk!=null?[['Abschüsse '+(RES.wn||'Kōji'),RES.wk]]:[]),...(RES.jg!=null?[['Jagdgruppe / Flak',RES.jg+' / '+RES.fl],['Eigene Verluste',RES.jl]]:[]),['Trefferquote',RES.shots?Math.round(RES.hits/RES.shots*100)+' %':'–'],['Munition übrig',RES.mg+' / '+RES.ca],['Zustand der Maschine',Math.round(RES.hp*100)+' %']];
  if(RES.sof)rows.splice(RES.wk!=null?2:1,0,['Schiffe gehalten',RES.ships+' von '+RES.sof]);
  if(RES.of&&!RES.rows)rows.splice(RES.wk!=null?2:1,0,['Bomber am Ziel',RES.allies+' von '+RES.of]);if(!RES.zg&&!RES.rows)for(const o of RES.obs||[])rows.push([o.t,o.st==='ok'?'erfüllt':'verfehlt']);
  const rh=rows.length>8?30:34;
  rows.forEach(([a,b],i)=>{g.font='800 16px system-ui';while(g.measureText(a).width>250&&a.length>8)a=a.slice(0,-2)+'…';T(a,70,210+i*rh,16,'#cfc6b4');T(String(b),410,210+i*rh,16,'#ece6da','right')});
  g.fillStyle='rgba(184,154,90,.4)';g.fillRect(70,232+rows.length*rh-14,340,1);T('WAS WIRKLICH GESCHAH',240,268+rows.length*rh,13,'#b89a5a','center');
  g.font='italic 16px Georgia,serif';g.textAlign='center';g.fillStyle='#d6cdb8';wrap(L.note||'',380).forEach((s,i)=>g.fillText(s,240,298+rows.length*rh+i*23));T('Tippen ▸',W-24,H-30,14,'#9a9a90','right')}
 g.font='800 16px system-ui';for(const t of tx){g.globalAlpha=Math.min(1,t.life*2);T(t.s,t.x,t.y,14,t.c||'#ece6da','center')}g.globalAlpha=1}
function frame(t){const dt0=Math.min(.033,(t-last)/1000||0),dt=st=='play'?sigTS(dt0):dt0;last=t;FDT=dt;if(st!='pause'&&st!='manga'&&st!='k2')bg(dt);if(P&&(st=='play'||st=='debrief'||st=='over'))sim(dt);render();if(typeof tonFrame==='function'){tonFrame(dt0);tonBtn()}requestAnimationFrame(frame)}
mStyle(SAVE.mst);requestAnimationFrame(frame);

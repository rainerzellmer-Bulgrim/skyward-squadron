/* ===== ROTTENFLIEGER: Kōji fliegt selbstständig mit und hilft bei den Missionszielen ===== */
/* Werte in AL.zero.wm. Aufgaben nach Vorrang (a.wst):
   shake   Kōji wird selbst angegriffen: er zieht den Verfolger vor Rens Nase (Thach Weave andersherum)
   cover   ein Gegner greift Ren an: Kōji setzt sich hinter ihn
   escort  ein Gegner greift einen Verbündeten an (Bomber, Nachzügler): Kōji geht dazwischen
   hunt    ein freier Gegner in Rens Nähe
   form    keine Aufgabe: zurück an Rens Flügel
   Nach dem Motortreffer in Mission 3 (guard) fliegt Kōji vor Ren und deckt nur noch. Einem Sturzflug folgt die Zero nicht.
   Munition wie bei Ren (7,7 mm und 20 mm); leer bleibt er an Ren dran und bedrängt die Gegner nur noch. */
function wmInit(a){a.w={...a.d.wm,...(a.who!=='koji'&&a.d.wmNeu||{})};const w=a.w;a.cmd='frei';a.ctg=null;a.rock=0;a.hd=-Math.PI/2;a.sp=w.v;a.wst='form';a.wmg=w.mg;a.wca=w.can;a.wfc=0;a.wcc=0;a.wtc=0;a.wtk=null;a.rcd=5;a.wsay={};a.kills=0;a.wlow=0}
const isWm=a=>a&&a.wing&&a.d.wm;
/* Funkspruch des Rottenfliegers: nur wenn gerade niemand funkt, mit Pause und ohne Wiederholung */
function wSay(a,key,s){{const q=LEVELS[lvl].wsag||{};if(a.who!=='koji'||key in q)s=q[key]}if(!s||RAD||BZ&&BZ.aus||a.rcd>0||(a.wsay[key]||0)>lt)return;radio(a.who,s);a.rcd=8;a.wsay[key]=lt+35}
/* Kōji schützt sich selbst, wenn er fallen kann und Ren angeschlagen ist (Mission 3 nach dem Motortreffer) */
const dK0=(e,a)=>Math.hypot(e.x-a.x,e.y-a.y);
const wGuard=a=>!!P.slow||(!a.inv&&LEVELS[lvl].goal&&LEVELS[lvl].goal.who===a.who);
/* Lage beurteilen: welcher Gegner ist der dringendste? */
function wmPick(a){const w=a.w,cmd=a.cmd||'frei',guard=wGuard(a),dry=!a.wmg&&!a.wca;let best=null,bs=-1e9,mode='form';
 if(a.ctg&&(a.ctg.dead||a.ctg.st==='out'||a.ctg.st==='leave'||!onScr(a.ctg,-40)))sigDone(a); // befohlenes Ziel erledigt oder entkommen
 if(cmd==='ziel'&&a.ctg){a.wtk=a.ctg;a.wst='hunt';return}
 for(const e of en){if(e.dead||e.d.g||e.st==='out'||e.st==='leave'||!onScr(e,-12))continue;
  if(e.d.ai==='blitz'){if(e.ab||e.L<60||cmd==='deck')continue;const s=(cmd==='schutz'?8:4.5)-dK0(e,a)*.006+(e===a.wtk?1.5:0);if(s>bs){bs=s;best=e;mode='escort'}continue} // Mustang im Sturz auf einen Zug (Mission 17)
  if(e.d.ai==='strafer'){if(cmd!=='schutz')continue;const s=7-Math.hypot(e.x-a.x,e.y-a.y)*.008+(e===a.wtk?1.5:0);if(s>bs){bs=s;best=e;mode='escort'}continue} // Tiefangreifer auf die Schiffe nur auf Befehl
  if(e.d.ai!=='ftr')continue;
  if(e.st==='evade'&&e.mv==='dive'&&e===a.wtk){if(e.sT<.3)wSay(a,'dive','Der taucht weg. Dem komm ich nicht nach.');continue} // dem Sturz der Amerikaner folgt die Zero nicht
  const T=ftrT(e),dK=Math.hypot(e.x-a.x,e.y-a.y),dP=Math.hypot(e.x-P.x,e.y-P.y),att=e.st==='warn'||e.st==='run';let s=-dK*.008,m='hunt';
  if(T===a&&att){s+=10;m='shake'}
  else if(T===P&&(att||dP<200)){s+=8-dP*.008;m='cover'}
  else if(T&&T!==P&&T.um&&a.cmd!=='schutz')s-=8; // den Umkehrer (Mission 8) überlässt er Ren, außer der befiehlt Schutz
  else if(T&&T!==P&&T!==a&&!T.inv){s+=(att?6:3.5)+(T.strag?2.5:0);m='escort'}
  else if(dP>w.leash)continue;
  if(guard&&m!=='cover'&&m!=='shake')continue;
  if(cmd==='deck'&&m!=='cover'&&m!=='shake')continue; // Befehl: nur Rens Verfolger
  if(cmd==='schutz'&&m==='hunt')continue; // Befehl: beim Verband bleiben
  if(dry&&m!=='shake'&&m!=='cover')continue;
  if(e===a.wtk)s+=1.5; // bleibt an seinem Ziel, statt hin und her zu springen
  if(s>bs){bs=s;best=e;mode=m}}
 if(home&&mode==='hunt'){best=null;mode='form'} // auf dem Heimweg nur noch decken und schützen
 if(best&&best!==a.wtk){if(mode==='cover')wSay(a,'cover',R()<.5?'Einer hinter dir, Ren! Ich hab ihn.':'Halt still, ich nehm ihn dir ab.');
  else if(mode==='escort')wSay(a,'escort',best.tg&&best.tg.jagd?'Da hängt einer an unseren Jungs. Ich geh hin.':best.tg&&best.tg.strag?'Ich bleib beim Nachzügler. Keiner kommt an ihn ran.':'Ich geh an die Bomber, da hängt einer dran.');
  else if(mode==='shake')wSay(a,'shake','Einer sitzt mir im Nacken! Ich zieh ihn vor deine Nase, Ren!')}
 a.wtk=best;a.wst=best?mode:'form'}
/* Feuern entlang der Flugrichtung, wenn der Vorhaltepunkt vor der Nase liegt; nie durch Ren hindurch */
function wmGuns(a,e,dt){const w=a.w;a.wfc-=dt;a.wcc-=dt;if(!e||!onScr(a,-4))return;const gm=GUNS.t97,gc=GUNS.t99,d=Math.hypot(e.x-a.x,e.y-a.y);if(d>w.rng)return;
 const t=d/gm.v,ax=e.x+(e.vx||0)*t*w.acc,ay=e.y+(e.vy||0)*t*w.acc;let da=Math.atan2(ay-a.y,ax-a.x)-a.hd;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.09+e.d.r/Math.max(d,60)*.5)return;
 {const px=P.x-a.x,py=P.y-a.y,pd=Math.hypot(px,py);let pa=Math.atan2(py,px)-a.hd;pa=Math.atan2(Math.sin(pa),Math.cos(pa));if(pd<d&&Math.abs(pa)<.25)return}
 const shot=(g2,x0)=>{const an=a.hd+rr(-g2.spr,g2.spr),c=Math.cos(a.hd),sn=Math.sin(a.hd);pb.push({x:a.x-sn*x0+c*12,y:a.y+c*x0+sn*12,vx:Math.cos(an)*g2.v,vy:Math.sin(an)*g2.v,d:g2.d*(a.w.dm??1),k:g2.k,al:1,...(a.jagd||a.sw?{jg:1}:{wg:1})});muzzle(a.x-sn*x0+c*12,a.y+c*x0+sn*12,g2.k?5:3)};
 if(a.wmg>0&&a.wfc<=0){a.wfc=gm.rate*1.4;shot(gm,-3);shot(gm,3);snd('mg77',{x:a.x,y:a.y,v:a.jagd?.25:.45,rj:.1});a.wmg=Math.max(0,a.wmg-2)}
 if(a.wca>0&&a.wcc<=0&&d<w.can20){a.wcc=gc.rate*1.6;shot(gc,-12);shot(gc,12);snd('can20',{x:a.x,y:a.y,v:a.jagd?.28:.5,rj:.1});a.wca=Math.max(0,a.wca-2)}
 if(a.wmg<w.mg*.15&&!a.wlow){a.wlow=1;wSay(a,'low','Meine Trommeln sind fast leer, Ren.')}
 if(!a.wmg&&!a.wca&&a.wlow<2){a.wlow=2;a.rcd=0;wSay(a,'dry','Ich bin leer. Ich bleib an dir dran.')}}
/* Ein Schritt des Rottenfliegers */
function upWing(a,dt){if(a.not){kojiNot(a,dt);return}const w=a.w;a.rcd-=dt;if(a.rock>0)a.rock-=dt;if((a.wtc-=dt)<=0){a.wtc=.2;wmPick(a)}
 const e=a.wtk&&!a.wtk.dead&&a.wtk.st!=='out'?a.wtk:null;if(!e&&a.wst!=='form')a.wst='form';
 const s=P.x>W-110?-1:1,guard=wGuard(a);let tx,ty,sp=w.v,att=0;
 if(a.wst==='form'){const dk=a.cmd==='deck';tx=guard?P.x+34*s:P.x+(dk?46:62)*s;ty=guard?P.y-92:Math.min(H-40,P.y+(dk?30:38))}
 else if(a.wst==='shake'){tx=cl2(P.x+(a.x<P.x?-1:1)*20,40,W-40);ty=Math.max(90,P.y-200);sp=w.vmax}
 else{const d=Math.hypot(e.x-a.x,e.y-a.y),c=Math.cos(e.hd||0),sn=Math.sin(e.hd||0);
  if(d>230){tx=e.x-c*80;ty=e.y-sn*80;sp=w.vmax} // erst hinter den Gegner setzen
  else{const t=d/GUNS.t97.v;tx=e.x+(e.vx||0)*t*w.acc;ty=e.y+(e.vy||0)*t*w.acc;sp=Math.max(w.v*.8,Math.min(w.vmax,Math.hypot(e.vx||0,e.vy||0)*1.05));att=1}
  if(Math.hypot(P.x-a.x,P.y-a.y)>w.leash*1.4&&a.wst==='hunt'&&a.cmd!=='ziel'){a.wst='form';a.wtk=null}}
 tx=cl2(tx,22,W-22);ty=cl2(ty,70,H-24);const dx=tx-a.x,dy=ty-a.y,dd=Math.hypot(dx,dy);
 if(a.wst==='form'&&dd<46){/* am Flügel: ruhig mitfliegen wie bisher */const k=Math.min(1,dt*2.6);a.x+=dx*k;a.y+=dy*k;let dh=-Math.PI/2-a.hd;dh=Math.atan2(Math.sin(dh),Math.cos(dh));a.hd+=dh*Math.min(1,dt*4);a.sp=w.v}
 else{let dh=Math.atan2(dy,dx)-a.hd;dh=Math.atan2(Math.sin(dh),Math.cos(dh));a.hd+=cl2(dh,-w.tr*dt,w.tr*dt);
  if(a.wst==='form')sp=Math.min(w.vmax,90+dd*1.6);a.sp+=(sp-a.sp)*Math.min(1,dt*3);
  /* Abstand zu Ren halten, nie in ihn hinein */const px=a.x-P.x,py=a.y-P.y,pd=Math.hypot(px,py);if(pd<52&&pd>0){a.x+=px/pd*(52-pd)*Math.min(1,dt*8);a.y+=py/pd*(52-pd)*Math.min(1,dt*8)}
  a.x+=Math.cos(a.hd)*a.sp*dt;a.y+=Math.sin(a.hd)*a.sp*dt;a.x=cl2(a.x,16,W-16);a.y=cl2(a.y,50,H-16)}
 const bank=cl2(dhPrev(a),-.35,.35);a.rot=a.hd-Math.PI/2+bank*.4;
 if(P.dead<=0)wmGuns(a,att||a.wst!=='form'?e:null,dt)}
const dhPrev=a=>{const v=a.hd-(a.hdo??a.hd);a.hdo=a.hd;return v*12};
/* Druck durch Kōji: ein Gegner, den er von hinten vor der Nase hat, will ihn loswerden wie einen Verfolger */
function wmPressure(e,dt){for(const a of al){if(!isWm(a)&&!a.jagd||!flying(a))continue;const dx=e.x-a.x,dy=e.y-a.y,d=Math.hypot(dx,dy);if(d>320||d<1)continue;
 let da=Math.atan2(dy,dx)-a.hd;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>.3)continue;const six=(Math.cos(e.hd)*dx+Math.sin(e.hd)*dy)/d;e.prs+=dt*(six>.3?1.2:six>-.3?.7:.3)}}
/* Markierung: ein kleiner Ockerwinkel unter Kōji, damit man ihn im Verband findet */
function drawWingMark(a){if(!isWm(a)||a.st==='gone')return;const y=a.y+a.d.r+9;g.strokeStyle='rgba(184,154,90,.75)';g.lineWidth=2;g.beginPath();g.moveTo(a.x-6,y);g.lineTo(a.x,y+5);g.lineTo(a.x+6,y);g.stroke()}

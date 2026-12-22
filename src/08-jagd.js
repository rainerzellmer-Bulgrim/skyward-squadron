/* ===== EIGENE JÄGER: die Ketten der Jagdgruppe kämpfen selbstständig mit ===== */
/* Verbündete mit jagd:1 (Werte in AL.zero.jg). Zustände (a.wst):
   form   kein Ziel: Platz im Verband halten
   hunt   hinter einen Gegner setzen, mit Vorhalt schießen; Jäger, die Kameraden angreifen, und Bomber vor den Schiffen zuerst
   ab     nach einem Angriff seitlich wegziehen, dann neues Ziel
   Sie nehmen Ren nicht das Ziel vor der Nase weg, können fallen und fliegen schwer getroffen heim. Nachschub kommt aus dem Drehbuch (MEV.jagd).
   JST zählt für Anzeige und Nachbesprechung: jg = Abschüsse der Jäger, fl = Abschüsse der Flak. */
const JST={jg:0,fl:0};
function jgInit(a){a.w={...a.d.jg,...LEVELS[lvl].jg};a.hp=a.mhp=a.w.hp;a.zaeh=R()<.5;a.hd=-Math.PI/2;a.sp=a.w.v;a.wst='form';a.wmg=a.w.mg;a.wca=a.w.can;a.wfc=rr(0,.2);a.wcc=rr(0,.3);a.wtc=rr(0,.4);a.wtk=null;a.rcd=1e9;a.wsay={};a.wlow=9;a.bt=0}
function jgPick(a){let b=null,bs=-1e9;for(const e of en){if(e.dead||e.d.g||e.st==='out'||e.st==='leave'||!onScr(e,-6))continue;
  if(e.st==='evade'&&e.mv==='dive')continue; // dem Sturz der Amerikaner folgt die Zero nicht
  let s=-Math.hypot(e.x-a.x,e.y-a.y)*.01;const T=e.d.ai==='ftr'?ftrT(e):null;
  if(T===a)s+=4;else if(T&&T!==P&&T.jagd)s+=2.5;if(e.d.ai==='strafer'&&!e.bombed)s+=2;
  for(const o of al)if(o!==a&&o.jagd&&o.wtk===e)s-=2.2; // verteilt euch
  if(P.dead<=0&&Math.abs(e.x-P.x)<46&&e.y<P.y&&P.y-e.y<330)s-=3; // Rens Ziel
  if(e===a.wtk)s+=1.5;if(s>bs){bs=s;b=e}}
 if(b!==a.wtk)a.bt=0;a.wtk=b;a.wst=b?'hunt':'form'}
function upJagd(a,dt){const w=a.w;if(a.wst!=='ab'&&(a.wtc-=dt)<=0){a.wtc=.3;jgPick(a)}
 if(!a.zaeh&&a.hp<a.mhp*w.ret){a.st='leave';a.vx=(a.x<W/2?-1:1)*70;a.vy=60;return} // schwer getroffen: heim nach Lakunai
 const e=a.wtk&&!a.wtk.dead&&a.wtk.st!=='out'?a.wtk:null;let tx,ty,sp=w.v,gsT=1;if(!e&&a.wst==='hunt')a.wst='form';
 if(a.wst==='ab'){a.abt-=dt;tx=a.x+Math.cos(a.aba)*120;ty=a.y+Math.sin(a.aba)*120;sp=w.vmax;gsT=1.1;if(a.abt<=0){a.wst='form';a.wtc=0}}
 else if(e){a.bt+=dt;const d=Math.hypot(e.x-a.x,e.y-a.y),h=e.hd??Math.PI/2;
  if(d>210&&a.bt<3){tx=e.x-Math.cos(h)*70;ty=e.y-Math.sin(h)*70;sp=w.vmax}
  else{const t=d/GUNS.t97.v;tx=e.x+(e.vx||0)*t;ty=e.y+(e.vy||0)*t;sp=Math.max(w.v*.75,Math.min(w.vmax,Math.hypot(e.vx||0,e.vy||0)*1.1))}
  if(d<e.d.r+34||a.bt>5.5){a.wst='ab';a.abt=rr(.8,1.4);a.aba=a.hd+(R()<.5?-1:1)*rr(.8,1.5);a.bt=0;a.wtk=null}}
 else{tx=a.fx+Math.sin(lt*.4+a.ph)*16;ty=a.fy+Math.sin(lt*.7+a.ph*1.3)*9}
 tx=cl2(tx,24,W-24);ty=cl2(ty,60-XT*.5,H-60);const dx=tx-a.x,dy=ty-a.y,dd=Math.hypot(dx,dy);
 if(a.wst==='form'&&dd<40){const k=Math.min(1,dt*2);a.x+=dx*k;a.y+=dy*k;const h=-Math.PI/2-a.hd;a.hd+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,dt*3.5)}
 else{let h=Math.atan2(dy,dx)-a.hd;h=Math.atan2(Math.sin(h),Math.cos(h));a.hd+=cl2(h,-w.tr*dt,w.tr*dt);if(a.wst==='form')sp=Math.min(w.vmax,90+dd*1.4);a.sp+=(sp-a.sp)*Math.min(1,dt*3);
  a.x+=Math.cos(a.hd)*a.sp*dt;a.y+=Math.sin(a.hd)*a.sp*dt}
 const push=(x,y,r)=>{const px=a.x-x,py=a.y-y,q=Math.hypot(px,py);if(q<r&&q>0){const k=(r-q)/q*Math.min(1,dt*6);a.x+=px*k;a.y+=py*k}}; // Abstand zu Ren und den Kameraden
 if(P.dead<=0)push(P.x,P.y,58);for(const o of al)if(o!==a&&!o.own&&flying(o))push(o.x,o.y,44);
 a.x=cl2(a.x,16,W-16);if(a.t>2)a.y=cl2(a.y,40-XT*.6,H+XB*.4-30);
 a.gs+=(gsT-a.gs)*Math.min(1,dt*2);a.rot=a.hd-Math.PI/2+cl2(dhPrev(a),-.35,.35)*.4;dmgSmoke(a.x,a.y+a.d.r*.3,a.hp/a.mhp,dt,a.d.r/26);
 if(P.dead<=0&&e&&a.wst==='hunt')wmGuns(a,e,dt)}
const jgLeft=()=>al.filter(a=>a.jagd&&flying(a)).length;
/* Drehbuch: die letzten eigenen Jäger haben sich leer geschossen und fliegen heim */
MEV.jagdheim=()=>{for(const a of al)if(a.jagd&&flying(a)){a.st='leave';a.vx=(a.x<W/2?-1:1)*90;a.vy=50}};
/* Drehbuch: eine neue Kette (n Zeros) steigt von unten in den Kampf ein; nie mehr als sieben zugleich, damit das Bild lesbar bleibt */
MEV.jagd=o=>{const kz=LEVELS[lvl].jgk||'zero',d=AL[kz],n=Math.min(o.n||3,7-jgLeft()),x0=o.x??(P.x<W/2?300:90);for(let i=0;i<n;i++){const x=x0+i*46,a={k:kz,d,jagd:1,i:al.length,hp:d.hp,mhp:d.hp,fx:x,fy:480+(i%2)*40,x,y:H+XB+50+(i%2)*34,st:'fly',t:0,ph:R()*6,gc:1,gs:1,rot:Math.PI,hit:0};jgInit(a);al.push(a)}};

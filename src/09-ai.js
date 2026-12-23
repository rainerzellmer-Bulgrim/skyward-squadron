/* ===== GEGNER-KI: Jäger in Rotten, Anflüge mit Ankündigung, Vorhalt, Ausweichen, Rückkehr; Flak mit Zeitzünder, Schiffe im Zickzack ===== */
/* Die Werte stehen in EN (tac, rotte, app, ret, acc, nerve, ev) und DIF (acc, tel, ret). Zustände eines Jägers (e.st):
   in    Anflug auf das Ziel (der Rottenflieger hält seinen Platz neben dem Führer)
   warn  Ankündigung: hält auf das Ziel zu, feuert noch nicht (Klammer am Gegner, am Bildrand ein Winkel)
   run   Angriff: zielt mit Vorhalt, feuert Stöße, sobald das Ziel vor der Nase liegt
   ext   Durchziehen nach dem Angriff ('bz': abtauchen und mit Tempo wieder steigen; 'weave': weiter Bogen zurück)
   turn  weiter Bogen zurück zum Ziel (nur Kurvenjäger)
   evade Ausweichen vor dem Verfolger: Sturzflug, Rolle oder harte Kurve
   out   außerhalb des Bildes, sucht sich einen neuen Anflug
   leave zieht ab und verschwindet */
const GRPS=new Map();let THACH=0;
const aliveFtr=e=>e&&!e.dead&&e.st!=='out'&&e.st!=='leave';
/* Rotte bilden: Gruppen aus dem Drehbuch (gid), sonst zwei gleiche Jäger mit demselben Ziel, die kurz nacheinander erscheinen */
function joinGrp(e,o){const d=e.d;let G=o.gid!=null?GRPS.get('g'+o.gid):null;
 if(!G&&o.gid==null)for(const q of GRPS.values())if(q.ty===e.ty&&!q.gid&&lt-q.t0<1.05&&q.m.length<(d.rotte||2)&&q.key===(o.tg||'')+'|'+(o.ta??'')){G=q;break}
 if(!G){G={ty:e.ty,gid:o.gid,t0:lt,m:[],key:(o.tg||'')+'|'+(o.ta??''),role:null};GRPS.set(o.gid!=null?'g'+o.gid:'a'+lt+R(),G)}
 G.m.push(e);e.grp=G;e.wi=G.m.length-1}
const lead=e=>{const G=e.grp;if(!G)return e;for(const m of G.m)if(aliveFtr(m))return m;return e};
const mate=e=>{const G=e.grp;if(!G)return null;let b=null,m=1e12;for(const q of G.m)if(q!==e&&aliveFtr(q)){const k=(q.x-e.x)**2+(q.y-e.y)**2;if(k<m){m=k;b=q}}return b};
/* Ziele für den Begleitschutz: alle fliegenden, verwundbaren Verbündeten */
const escortees=()=>al.filter(a=>flying(a)&&!a.inv&&!a.deckg&&a.st!=='dive'&&a.st!=='sturz'); // Maschinen, die das Drehbuch schützt, sind kein Ziel der Angreifer
/* Aufgabe einer Rotte: binden (den Spieler beschäftigen) oder angreifen (die Verbündeten). In Schwärmen teilt sich das: die erste Rotte so, die zweite anders */
function roleOf(e,o){const G=e.grp,d=e.d;if(o.tg||o.ta!=null)return'strike';
 if(!G.role)G.role=escortees().length&&R()<d.tgt?'strike':'bind';
 return e.wi>=2?(G.role==='strike'?'bind':(escortees().length?'strike':'bind')):G.role}
function pickTarget(e){if(e.role!=='strike'){e.tg=null;return}
 const L=lead(e);if(L!==e&&L.tg&&flying(L.tg)){e.tg=L.tg;return} // der Rottenflieger greift dasselbe Ziel an wie sein Führer
 if(e.tg&&flying(e.tg))return;let c=escortees();if(SW){const m=c.filter(a=>a.sw),los=m.filter(a=>a.fern>=.6);if(los.length&&R()<.8)c=los;else if(m.length&&R()<.45)c=m} // der Schwarm: wer nachhängt, wird zuerst angegriffen
 e.tg=c.length?c[R()*c.length|0]:null}
/* Ziel des Jägers: der Spieler, wenn er einen Rottenkameraden bedrängt (tgO), sonst sein Auftrag */
function ftrT(e){if(e.tgO&&P.dead<=0)return P;return tgtOf(e)}
/* Geschwindigkeit eines Ziels auf dem Bildschirm (Spieler und Verbündete merken sich ihre Bewegung im letzten Schritt) */
const velOf=T=>T===P?[P.vx||0,P.vy||0]:[T.mvx||0,T.mvy||0];
/* Vorhalt: Treffpunkt aus Entfernung, Geschosstempo und Bewegung des Ziels, abgeschwächt nach Treffsicherheit, dazu ein Zielfehler je Anflug */
function aimAt(e,T,v,acc){const[vx,vy]=velOf(T);let t=Math.hypot(T.x-e.x,T.y-e.y)/v;for(let i=0;i<2;i++)t=Math.hypot(T.x+vx*t*acc-e.x,T.y+vy*t*acc-e.y)/v;
 return[T.x+vx*t*acc+(e.ax||0)*(1-acc),T.y+vy*t*acc+(e.ay||0)*(1-acc)]}
const angTo=(e,x,y)=>{let a=Math.atan2(y-e.y,x-e.x)-e.hd;return Math.atan2(Math.sin(a),Math.cos(a))};
const onScr=(e,m=0)=>e.x>-m&&e.x<W+m&&e.y>-XT-m&&e.y<H+XB+m;
function setSt(e,s,t=0){e.st=s;e.sT=t}
function warnSt(e,dur){setSt(e,'warn');e.wT=dur;e.ax=rr(-40,40);e.ay=rr(-40,40)} // Ankündigung mit Dauer und neuem Zielfehler
/* Neuer Anflug aus dem Off: von vorn (oben), von vorn oben (high), seitlich hoch oder von hinten unten */
function reEnter(e){const d=e.d;pickTarget(e);const T=ftrT(e)||{x:240,y:600};const sneak=d.app.filter(k=>k==='rear'||k==='side'),a=e.role!=='strike'&&sneak.length&&R()<.55?sneak[R()*sneak.length|0]:d.app[R()*d.app.length|0]; // wer Ren binden soll, kommt gern von hinten unten oder seitlich
 e.app=a;e.tgO=null;e.np=0;e.prs=0;
 if(a==='side'){const s=T.x<240?1:-1;e.x=s<0?-50:W+50;e.y=rr(60,Math.max(90,Math.min(T.y-120,380)));e.gs=1.12}
 else if(a==='rear'){e.x=cl2(T.x+rr(-130,130),30,W-30);e.y=H+XB+50;e.gs=.9}
 else{e.x=cl2(T.x+rr(-150,150),30,W-30);e.y=-XT-50;e.gs=a==='high'?1.2:1}
 e.hd=Math.atan2(T.y-e.y,T.x-e.x);e.rot=e.hd-Math.PI/2;e.sp=1;setSt(e,'in');
 const L=lead(e);if(L!==e&&L.st==='in'&&onScr(L,120)===false&&L.app){/* Rottenflieger kommt mit dem Führer */const s=e.wi%2?1:-1;e.app=L.app;e.gs=L.gs;e.hd=L.hd;
  e.x=L.x-Math.cos(L.hd)*42+Math.cos(L.hd+Math.PI/2)*52*s;e.y=L.y-Math.sin(L.hd)*42+Math.sin(L.hd+Math.PI/2)*52*s}}
function initFtr(e,o){const d=e.d;joinGrp(e,o);e.role=roleOf(e,o);if(o.tg==='strag')e.tg=al.find(a=>a.strag&&flying(a));else if(o.ta!=null)e.tg=al[o.ta];else pickTarget(e);
 e.app=o.from=='s'?'rear':'front';e.gs=o.from=='s'?.9:1;e.sp=1;e.prs=0;e.np=0;e.left=(d.ret??1)+(DIF[dif].ret|0)-1;setSt(e,'in');
 const T=ftrT(e);e.hd=T?Math.atan2(T.y-e.y,T.x-e.x):(o.from=='s'?-Math.PI/2:Math.PI/2);e.hd=o.from=='s'?cl2(e.hd,-Math.PI*.8,-Math.PI*.2):cl2(e.hd,Math.PI*.2,Math.PI*.8);e.rot=e.hd-Math.PI/2}
/* Drehen mit begrenzter Wendigkeit */
const steer=(e,a,k=1,dt)=>{e.hd+=cl2(a,-e.d.tr*k*dt,e.d.tr*k*dt)};
/* Druck durch den Verfolger: wächst, solange der Gegner vor Rens Nase liegt (von hinten stärker als von vorn) und wenn er getroffen wird */
function pressure(e,dt){if(P.dead>0||e.st==='out'||e.st==='leave'){e.prs=0;return}const dy=P.y-e.y,dx=e.x-P.x;
 if(dy>15&&dy<330&&Math.abs(dx)<e.d.r+22+dy*.07&&Math.abs(e.gs-1)<.15){const six=-Math.sin(e.hd);e.prs+=dt*(six>.3?1.4:six<-.3?.45:1)}else e.prs=Math.max(0,e.prs-dt*.6);wmPressure(e,dt)}
/* Treffer durch Ren oder Kōji erhöhen den Druck: von hinten stark, seitlich mäßig; frontal hält der Angreifer durch */
function aiHit(e,b){if(e.d.ai!=='ftr')return;const six=b?(Math.cos(e.hd)*b.vx+Math.sin(e.hd)*b.vy)/(Math.hypot(b.vx,b.vy)||1):-Math.sin(e.hd);e.prs=(e.prs||0)+(six>.3?.25:six>-.3?.12:.02)}
/* Ausweichen: der Bedrängte bricht aus, der Rottenkamerad dreht ein und nimmt sich den Verfolger vor (Thach Weave) */
function evade(e){const d=e.d,m=mate(e);e.np++;e.prs=0;e.cd=2.2;
 let k=d.ev[R()*d.ev.length|0];if(d.tac==='weave'&&m&&m.st!=='evade')k='break';
 e.mv=k;e.eside=k==='dive'?Math.sign(e.x-P.x)||1:k==='break'&&m?Math.sign(angTo(e,m.x,m.y))||1:R()<.5?1:-1;setSt(e,'evade');e.eT=k==='roll'?.75:k==='dive'?1.4:1;
 if(m&&(m.st==='in'||m.st==='ext'||m.st==='turn'||m.st==='run'&&m.tgO==null)){m.tgO=1;warnSt(m,Math.max(.4,DIF[dif].tel*.7));
  if(d.tac==='weave'&&!THACH&&al.some(a=>a.who==='koji'&&flying(a))){THACH=1;radio('koji','Sie scheren über Kreuz! Der Zweite kommt auf dich zu, Ren.')}}}
/* Abzug: wer als Angreifer der Bomber bedrängt wird oder schwer getroffen ist, gibt auf */
function quits(e){return !film()&&!e.zw&&(e.hp<e.mhp*.35||(e.role==='strike'&&(e.np>=2||e.hp<e.mhp*.55)))}
function leave(e){setSt(e,'leave');e.tgO=null;e.lv=e.y<H*.55?-1:1}
function upFtr(e,dt){const d=e.d,bv=DIF[dif].bv;e.sT+=dt;if(d.flieht&&e.hp<e.mhp*d.flieht&&e.st!=='leave'&&e.st!=='out'&&e.st!=='evade')leave(e); // robuste Zelle: zieht angeschossen ab, statt abzustürzen
 e.cd=(e.cd||0)-dt;pressure(e,dt);
 if(e.tg&&!flying(e.tg)){e.tg=null;if(e.role==='strike')pickTarget(e)}
 let T=ftrT(e),spd=d.vy,gsT=1;
 switch(e.st){
 case'in':{if(!T){leave(e);break}const L=lead(e);
  if(L!==e&&(L.st==='in'||L.st==='warn')&&Math.hypot(L.x-e.x,L.y-e.y)<260){const s=e.wi%2?1:-1,b=42+(e.wi>>1)*40,sx=L.x-Math.cos(L.hd)*b+Math.cos(L.hd+Math.PI/2)*52*s,sy=L.y-Math.sin(L.hd)*b+Math.sin(L.hd+Math.PI/2)*52*s;
   steer(e,angTo(e,sx,sy),1.3,dt);spd*=Math.hypot(sx-e.x,sy-e.y)>30?1.12:.98;if(L.st==='warn'&&e.sT>.2)warnSt(e,Math.max(.35,L.wT-L.sT))}
  else{const da=angTo(e,T.x,T.y);steer(e,da,1,dt);const dist=Math.hypot(T.x-e.x,T.y-e.y);
   if(dist<(d.tac==='bz'?470:420)&&Math.abs(da)<1&&(onScr(e,60)||e.sT>1.2))warnSt(e,DIF[dif].tel)}
  if(e.app==='high')gsT=1.2;else if(e.app==='side')gsT=1.1;else if(e.app==='rear')gsT=.9;break}
 case'warn':{if(!T){leave(e);break}const[ax,ay]=aimAt(e,T,d.burst.v*bv,cl2(d.acc*DIF[dif].acc,0,1));steer(e,angTo(e,ax,ay),1,dt);
  if(!onScr(e,8))spd*=.35; // außerhalb des Bildes wartet der Angreifer, bis die Ankündigung zu sehen war
  gsT=e.app==='high'?1.12:e.app==='rear'?.94:1;if(e.sT>=e.wT){setSt(e,'run');e.fc=Math.min(e.fc,.15)}break}
 case'run':{if(!T){setSt(e,'ext');break}const acc=cl2(d.acc*DIF[dif].acc,0,1),[ax,ay]=aimAt(e,T,d.burst.v*bv,acc),da=angTo(e,ax,ay),dist=Math.hypot(T.x-e.x,T.y-e.y);
  if(Math.abs(da)>1.5||dist<60||e.sT>3.4){setSt(e,'ext');e.tgO=null;break}steer(e,da,1,dt);
  if(dist<d.rng&&Math.abs(da)<.1+(1-acc)*.06&&onScr(e,-4)&&(e.fc-=dt)<=0){e.fc=d.rate*DIF[dif].fr;burst(e)}
  if(d.tac==='bz')spd*=1.12;break}
 case'ext':{if(d.tac==='bz'){gsT=e.sT<.9?.84:1.16;spd*=e.sT<.9?1.3:1.1}else if(e.sT>.8&&onScr(e,-40)&&T&&e.left>0){setSt(e,'turn');e.ts=Math.sign(angTo(e,T.x,T.y))||1}
  break}
 case'turn':{if(!T){setSt(e,'ext');break}e.hd+=d.tr*.85*e.ts*dt;spd*=.94;const da=angTo(e,T.x,T.y);
  if(Math.abs(da)<.35){e.left--;warnSt(e,DIF[dif].tel)}else if(e.sT>3.2)setSt(e,'ext',1);break}
 case'evade':{const k=e.mv;
  if(k==='dive'){gsT=.74;spd*=1.5;const away=Math.atan2(Math.abs(Math.sin(e.hd))<.2?-1:Math.sin(e.hd)>0?1:-1,e.eside*.8);steer(e,Math.atan2(Math.sin(away-e.hd),Math.cos(away-e.hd)),1.6,dt)}
  else if(k==='roll'){const u=e.sT/.75;e.rl=u*TAU;const nx=Math.cos(e.hd+Math.PI/2)*e.eside;e.x+=nx*Math.sin(u*Math.PI)*150*dt;e.y+=Math.sin(e.hd+Math.PI/2)*e.eside*Math.sin(u*Math.PI)*150*dt}
  else{e.hd+=d.tr*2.1*e.eside*dt;spd*=.92}
  if(e.sT>e.eT){e.rl=0;if(quits(e))leave(e);else setSt(e,'ext',k==='dive'?.5:0)}break}
 case'leave':{const a=e.lv<0?-Math.PI/2:Math.PI/2;steer(e,Math.atan2(Math.sin(a-e.hd),Math.cos(a-e.hd)),1.2,dt);gsT=.9;spd*=1.15;break}
 case'out':{if((e.wt-=dt)<=0){e.left--;reEnter(e)}return}}
 if(e.st!=='evade'&&e.st!=='leave'&&e.st!=='out'&&e.cd<=0&&e.prs>d.nerve&&(e.st!=='run'||-Math.sin(e.hd)>.3))evade(e); // im Angriff weicht nur aus, wer Ren im Nacken hat
 /* Zusammenstoß vermeiden: kurz vor Ren über oder unter ihm wegtauchen (gerammt wird nicht) */
 if(P.dead<=0&&e.st!=='out'){const rx=P.x-e.x,ry=P.y-e.y,dp=Math.hypot(rx,ry);if(dp<105&&(e.vx-(P.vx||0))*rx+(e.vy-(P.vy||0))*ry>0&&!(e.av>0)){e.av=.7;e.avs=e.gs>=1?1.2:.8}}
 if(e.av>0){e.av-=dt;gsT=e.avs;e.gs+=(gsT-e.gs)*Math.min(1,dt*7)}
 e.gs+=(gsT-e.gs)*Math.min(1,dt*1.6);e.sp+=(spd/d.vy-e.sp)*Math.min(1,dt*3);
 e.vx=Math.cos(e.hd)*d.vy*e.sp;e.vy=Math.sin(e.hd)*d.vy*e.sp;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=e.hd-Math.PI/2;
 /* außerhalb des Bildes: neuer Anflug, solange Anflüge übrig sind, sonst fort */
 if(!onScr(e,70)&&(e.st==='ext'||e.st==='evade'||e.st==='turn'||e.st==='leave'||e.st==='run'||e.st==='in'&&e.sT>6)){
  if(e.st!=='leave'&&e.left>0&&st==='play'&&!home&&e.t<70){setSt(e,'out');e.wt=rr(.8,2.2);e.x=-400;e.y=-400;e.tgO=null}else e.dead=1}}
/* Flak mit Zeitzünder: Granate fliegt zum vorausberechneten Treffpunkt, Sperrfeuer streut darum, dort zerplatzt sie zur dunklen Wolke */
function flakFire(e,f){const T=nearT(e);if(!T)return;snd(f.fz.r>=30?'aa5':'aa25',{x:e.x,y:e.y,rj:.1});const v=f.v*DIF[dif].bv,acc=cl2((e.d.acc||.5)*DIF[dif].acc,0,1),[vx,vy]=velOf(T);
 let t=Math.hypot(T.x-e.x,T.y-e.y)/v;t=Math.hypot(T.x+vx*t*acc-e.x,T.y+vy*t*acc-e.y)/v;
 for(let i=0;i<f.n;i++){const sc=f.fz.sc*(1.25-acc*.5),bx=T.x+vx*t*acc+rr(-sc,sc),by=T.y+vy*t*acc+rr(-sc,sc),ft=Math.hypot(bx-e.x,by-e.y)/v,a=Math.atan2(by-e.y,bx-e.x);
  eb.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k:1,fz:ft,fr:f.fz.r,d:ED*DIF[dif].dm*rr(.9,1.1)})}}
function flakBurst(b){snd('flak',{x:b.x,y:b.y,rj:.12,v:b.fr>=30?1:.75});for(let i=0;i<3;i++)fx.push({x:b.x+rr(-7,7),y:b.y+rr(-6,6),vx:rr(-8,8),vy:V*.92,life:rr(2.2,3),m:3,r:b.fr*rr(.55,.8),k:4}); // drei Ballen: unregelmäßige Wolke
 fx.push({x:b.x,y:b.y,vx:0,vy:V,life:.09,m:.09,r:b.fr*.32,k:5});
 const dp=Math.hypot(b.x-P.x,b.y-P.y);if(P.dead<=0&&dp<b.fr){hitP(b.d*(1.1-dp/b.fr*.6))}else if(P.dead<=0&&dp<b.fr*2.2)shk=Math.max(shk,2);
 for(const a of al)if((a.st=='fly'||a.st=='burn')&&Math.hypot(b.x-a.x,b.y-a.y)<b.fr+a.d.r*.4)allyHit(a,b.d*.8)}
/* Zickzack der Schiffe: Querfahrt im Wechsel, kehrt vor Land um; der Rumpf dreht leicht in den Kurs */
function zigzag(e,dt){const z=e.d.zz;e.zs=e.zs||(R()<.5?1:-1);e.zp=(e.zp??rr(0,6.28))+dt*TAU/z.p;const lat=Math.sin(e.zp)*z.v*e.zs,nx=e.x+lat*dt,r=(e.d.wr||20)+10;
 if(nx<r||nx>W-r||(e.zc=(e.zc||0)-dt)<=0&&(e.zc=.25,landAt(nx+Math.sign(lat)*r,H+TER.D-e.y+(e.d.wl||40))>-0.14||landAt(nx+Math.sign(lat)*r,H+TER.D-e.y-(e.d.wl||40))>-0.14)){e.zs*=-1;return}
 e.x=nx;e.yaw=Math.atan2(lat,Math.max(12,-(e.d.dv||-20)))*.8}
/* Ankündigung zeichnen: matte Klammer am Gegner, am Bildrand ein Winkel, solange er noch draußen ist */
function drawWarn(){for(const e of en){if(e.dead||e.st!=='warn')continue;const u=cl2(e.sT/(e.wT||1),0,1),pl=.55+.45*Math.sin(e.sT*22);
 g.strokeStyle=`rgba(176,72,52,${(.45+.4*pl)*(1-u*.3)})`;g.lineWidth=2;
 if(onScr(e,-6)){const r=e.d.r*(1.25-u*.25)*(e.gs||1);g.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(e.x+sx*r,e.y+sy*r*.55);g.lineTo(e.x+sx*r,e.y+sy*r);g.lineTo(e.x+sx*r*.55,e.y+sy*r)}g.stroke();
  if(e.sT<.18){g.globalCompositeOperation='lighter';g.globalAlpha=.6*(1-e.sT/.18);g.drawImage(S.fm,e.x-7+Math.cos(e.hd)*e.d.r*.3,e.y-7+Math.sin(e.hd)*e.d.r*.3,14,14);g.globalAlpha=1;g.globalCompositeOperation='source-over'}} // Sonnenblitz auf der Kanzel
 else{const x=cl2(e.x,16,W-16),y=cl2(e.y,16-XT+SAT,H+XB-16),a=Math.atan2(e.y-y,e.x-x);g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(8,0);g.lineTo(-6,-8);g.lineTo(-2,0);g.lineTo(-6,8);g.closePath();g.fillStyle=`rgba(176,72,52,${.5+.4*pl})`;g.fill();g.restore()}}}

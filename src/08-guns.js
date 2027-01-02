/* ===== BORDWAFFEN, VERBAND UND DREHBUCH ===== */
/* Feuerdisziplin: die Rumpf-MGs schießen nur, wenn ein Ziel vor der Nase liegt (Kegel nach vorn, in Reichweite) */
function onTarget(x,y,rng=520){for(const e of en){if(e.dead||e.fin||e.armored||e.d.part||e.y<-XT-20||e.st==='out'||e.gn>lt)continue;const dy=y-e.y;if(dy<10||dy>rng)continue;if(Math.abs(e.x-x)<e.d.r*.8+8+dy*.04)return e}return null}
/* Eine Salve aus allen Rohren einer Waffengruppe; Flügelkanonen laufen auf den Treffpunkt (conv) zusammen */
function salvo(G){const gn=GUNS[G.g];for(const x0 of G.x){const a=-Math.PI/2+Math.atan(-x0/G.conv)+rr(-gn.spr,gn.spr);pb.push({x:P.x+x0,y:P.y+G.y,vx:Math.cos(a)*gn.v,vy:Math.sin(a)*gn.v,d:gn.d,k:gn.k,pl:1});muzzle(P.x+x0,P.y+G.y,gn.k?6:3.5)}P.shots+=G.x.length}
function guns(dt){if(st!='play'||P.dead>0||P.halt)return;const pl=P.pl;P.mc-=dt;P.cc-=dt;if(film()){filmGuns();return}
 if(P.mg>0&&P.mc<=0&&onTarget(P.x,P.y)){P.mc=GUNS[pl.mg.g].rate;salvo(pl.mg);P.mg=Math.max(0,P.mg-pl.mg.x.length);snd('mg77',{x:P.x,rj:.06});if(!P.mg)tx.push({x:P.x,y:P.y-44,s:'7,7 mm leer',c:'#b89a5a',life:1.6})}
 if(P.cf&&P.ca>0&&P.cc<=0){P.cc=GUNS[pl.can.g].rate;pl.schraeg?feSchuss(pl.can):salvo(pl.can);P.ca=Math.max(0,P.ca-pl.can.x.length);snd('can20',{x:P.x,rj:.05});shk=Math.max(shk,1.2);if(!P.ca)tx.push({x:P.x,y:P.y-44,s:'20 mm leer',c:'#b89a5a',life:1.6})}
 else if(P.cf&&!P.ca&&P.cc<=0){P.cc=.3;snd('tok',{v:.35,r:1.7})}} // leer: nur das Klicken des Abzugs

/* Verbündete: halten ihren Platz im Verband (fx, fy), der Rottenflieger (wing) folgt dem Spieler. Zustände:
   fly, burn (brennt, fliegt weiter), fall (stürzt), leave (fliegt aus dem Bild), dive (Sturzangriff), pull (abfangen und heim), gone */
function makeAllies(L){return(L.allies||[]).filter(a=>!a.wenn||SAVE.sto.f[a.wenn]!==0).map((a,i)=>{const d=AL[a.k];return{...a,d,i,hp:d.hp,mhp:d.hp,fx:a.x??300,fy:a.y??736,x:a.wing?P.x+62:a.x,y:H+XB+90+(a.y||600)*.25,st:'fly',t:0,ph:R()*6,gc:rr(.4,1.4),gs:1,rot:Math.PI,hit:0}}).map(a=>(isWm(a)?wmInit(a):a.jagd&&jgInit(a),a))}
const gAl=(a,G)=>Array.isArray(G.ally)?G.ally.includes(a.k):a.k==G.ally; // gehört der Verbündete zu denen, die der Auftrag schützt?
const flying=a=>a.st=='fly'||a.st=='burn'||a.st=='dive'||a.st=='sturz';
function allyHit(a,d){a.hit=.08;snd('hitE',{x:a.x,y:a.y,v:.6,rj:.2});if(R()<.3)hitFx(a.x+rr(-8,8),a.y+rr(-8,8),.7);if(a.ke){keTreffer(a);return}if(a.not){kojiTreffer(a,d);return}if(a.inv)return;if(a.sw)d*=a.fern>=.6?2.4:.9;a.hp-=d*.5*DIF[dif].ad/DIF[dif].dm;if(a.hp<=0)allyDown(a)}
function allyDown(a){if(SI&&a.sw){siRaus(a);return}a.st='fall';a.lost=1;oeFall(a);a.vx=rr(-40,40);a.vy=rr(30,60);a.spin=rr(-1.2,1.2);boom(a.x,a.y,.8);if(a.gk)gkVerl(a);if(a.pid&&!a.d.ship)objSet(a.pid,'fail');if(a.sw&&SW){objSet('n1','fail');SW.rc=0;RAD=null;if(!SW.ph)swSay('verlust')}tx.push({x:a.x,y:a.y-30,s:a.ko||a.mann?a.name+' fällt':a.k=='val'||a.d.bom?'Bomber verloren':'Maschine verloren',c:'#c45a4c',life:1.8});
 if(a.strag)for(const o of OBS)if(o.kind==='protect')objSet(o.id,'fail');
 const G=LEVELS[lvl].goal;if(G&&G.t=='protect'&&a.who==G.who){radio('funk','Sakaki ist getroffen!');ev.push({t:2.6,f:()=>endMission(0,'Kōji abgeschossen')})}
 if(G&&G.t=='escort'&&gAl(a,G)){const left=al.filter(b=>gAl(b,G)&&!b.lost).length;if(left<G.need[dif])ev.push({t:2.2,f:()=>endMission(0,'Zu viele Bomber verloren')})}}
function allyGun(a,dt){const G=a.d.gun;if(!G||(a.gc-=dt)>0)return;let t=null,m=G.rng*G.rng;for(const e of en){if(e.dead||e.d.g||e.y<0)continue;const dx=e.x-a.x,dy=e.y-a.y;if(G.fwd&&(dy>-20||Math.abs(dx)>60))continue;const q=dx*dx+dy*dy;if(q<m){m=q;t=e}}
 if(!t)return;a.gc=G.rate*rr(.8,1.3);muzzle(a.x,a.y,3);const k=Math.sqrt(m)/G.v,ta=Math.atan2(t.y+(t.vy||0)*k-a.y,t.x+(t.vx||0)*k-a.x)+rr(-.09,.09);pb.push({x:a.x,y:a.y,vx:Math.cos(ta)*G.v,vy:Math.sin(ta)*G.v,d:1,k:0,al:1})}
function upAl(dt){for(const a of al){if(a.own){upOwn(a,dt);continue}a.t+=dt;a.hit-=dt;const ox0=a.x,oy0=a.y;
 if((a.st=='fly'||a.st=='burn')&&isWm(a)&&P)upWing(a,dt); // Rottenflieger mit eigener KI (08-wing.js)
 else if(a.st=='fly'&&a.sw&&P)upSchwarm(a,dt); // der eigene Schwarm (08-schwarm.js)
 else if(a.st=='fly'&&a.jagd&&P)upJagd(a,dt); // Jäger der eigenen Ketten (08-jagd.js)
 else if(a.st=='fly'&&a.ko&&P)upKo(a,dt); // die Kolonne in Rens Spur (08-kolonne.js)
 else if(a.st=='fly'&&a.ke&&P)upKenta(a,dt); // Kenta im Schulflugzeug (08-stimme.js)
 else if(a.st=='fly'||a.st=='burn'){let tx2=a.fx+Math.sin(lt*.4+a.ph)*12,ty2=a.fy+Math.sin(lt*.7+a.ph*1.3)*7;
  if(a.wing&&P){const s=P.x>W-110?-1:1;tx2=P.x+62*s;ty2=Math.min(H-40,P.y+38)}
  if(home)ty2-=Math.min(260,home*60);const k=Math.min(1,dt*(a.wing?2.6:a.t<4?.8:1.1)),ox=a.x;a.x+=(tx2-a.x)*k;a.y+=(ty2-a.y)*k;
  a.rot=Math.PI+cl2((a.x-ox)/Math.max(dt,.001)*.004,-.35,.35);
  if(a.ga!=null){const d=a.ga-a.gs;a.gs+=d*Math.min(1,dt*.4);a.rot+=cl2(d*.6,-.08,.08)*Math.sin(a.t*1.3+a.ph)} // sinkt oder steigt langsam, leicht pendelnd
  if(a.st=='burn'){a.fy+=5*dt;dmgSmoke(a.x+rr(-6,6),a.y+a.d.r*.3,.1,dt,a.d.r/24)}else if(!a.inv)dmgSmoke(a.x,a.y+a.d.r*.3,a.hp/a.mhp,dt,a.d.r/26)
  if(P.dead<=0)allyGun(a,dt)}
 else if(a.st=='sturz')upSturz(a,dt);else if(a.st=='fuehrt')upFuehrt(a,dt);else if(a.st=='wasser')upWasser(a,dt);else if(a.st=='tauch')upTauch(a,dt);else if(a.st=='letzt')upLetzt(a,dt);else if(a.st=='vor')upVor(a,dt);else if(a.st=='landet')upLandet(a,dt);else if(a.st=='steht')a.y+=V*dt;else if(a.st=='ramm')upRamm(a,dt);
 else if(a.st=='fall'){a.gs=Math.max(.3,a.gs-dt*.24);a.x+=a.vx*dt;a.y+=(a.vy+V*.3)*dt;a.rot+=a.spin*dt;if(R()<dt*24)fx.push({x:a.x,y:a.y,vx:0,vy:V,life:1.5,m:1.5,r:rr(8,13)*a.gs,k:1,dk:1});if(R()<dt*20)fx.push({x:a.x+rr(-4,4),y:a.y,vx:0,vy:V*.7,life:.2,m:.2,r:rr(6,9)*a.gs,k:6});
  if(a.gs<=.3){a.st='gone';if(overLand(a.x,a.y))groundHit(a.x,a.y,a.d.r/22);else splash(a.x,a.y,a.d.r/22)}}
 else if(a.st=='leave'){a.x+=a.vx*dt;a.y+=a.vy*dt;a.gs=Math.max(.55,a.gs-dt*.05);a.rot+=(Math.atan2(a.vy,a.vx)-Math.PI/2-a.rot)*Math.min(1,dt*2);if((!a.jagd&&!a.sw&&!a.schul&&!a.heim||a.hp<a.mhp)&&R()<dt*16)fx.push({x:a.x,y:a.y,vx:0,vy:50,life:1.4,m:1.4,r:12,k:1});if(a.x<-120||a.x>W+120||a.y>H+XB+120||a.y<-XT-140)a.st='gone'}
 else if(a.st=='dive'){a.q+=dt/2.6;const s=a.tg,tx2=s&&!s.dead?s.x:a.ex,ty2=s&&!s.dead?s.y:a.ey;if(s&&!s.dead){a.ex=s.x;a.ey=s.y}const u=Math.min(1,a.q),e2=u*u*(3-2*u);
  a.x=a.sx+(tx2-a.sx)*e2;a.y=a.sy+(ty2-a.sy)*e2;a.gs=1-.5*u;a.rot=Math.atan2(ty2-a.sy,tx2-a.sx)-Math.PI/2;
  if(u>=1){a.st='pull';a.done=1;const t=a.tg;if(t&&!t.dead&&R()<.8){t.byP=0;const hx=t.x+rr(-10,10),hy=t.y+rr(-20,20);boom(hx,hy,1.4);debris(hx,hy,6,100);ev.push({t:.15,f:()=>splash(hx+rr(-20,20),hy+rr(-20,20),1)});t.hp-=45;t.hit=.1;if(t.hp<=0){kill(t);tx.push({x:t.x,y:t.y-40,s:'versenkt',c:'#b89a5a',life:2})}}else splash(a.x+rr(-15,15),a.y+rr(-15,15),1.6)}} // Bombe: Treffer oder Fontäne daneben
 else if(a.st=='pull'){a.y-=150*dt;a.pt=(a.pt||0)+dt;a.gs=Math.min(1,a.gs+dt*.4);a.rot+=(Math.PI-a.rot)*Math.min(1,dt*3);if(a.pt>1.4){a.st='fly';a.gs=1;a.t=0}}
 if(dt>0){a.mvx=(a.x-ox0)/dt;a.mvy=(a.y-oy0)/dt}}
}
function drawAl(){for(const a of al){if(a.st=='gone'||a.own)continue;const s=S[a.d.s];if(!s)continue;const q=a.gs,hq=Math.max(0,(q-.3)/.7);
 drawWingMark(a);const rk=a.rock>0;if(rk){g.save();g.translate(a.x,a.y);g.scale(1-.3*Math.abs(Math.sin(a.rock*26)),1);g.translate(-a.x,-a.y)}rot(S[a.d.s+'s'],a.x+5+14*hq,a.y+8+22*hq,a.rot,.25*shK(a.x+5+14*hq,a.y+8+22*hq),q);rot(s,a.x,a.y,a.rot,1,q);rot(S[a.d.s+'s'],a.x,a.y,a.rot,.2,q);if(a.st!=='fall')props3(s,a.x,a.y,a.rot,q);if(rk)g.restore(); // etwas dunkler, damit die eigene Maschine heraussticht
 if(a.hit>0){g.globalCompositeOperation='lighter';rot(s,a.x,a.y,a.rot,.5,q);g.globalCompositeOperation='source-over'}
 if(!a.inv&&a.st=='fly'&&a.hp<a.mhp){const w=a.d.r*1.2;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(a.x-w/2,a.y+a.d.r+4,w,3);g.fillStyle=a.hp/a.mhp>.4?'#8a9a6a':'#b04a3a';g.fillRect(a.x-w/2,a.y+a.d.r+4,w*a.hp/a.mhp,3)}}}
/* Ziel eines Jägers: ein Verbündeter (e.tg) oder der Spieler; Flak schießt auf das nächste Flugzeug */
function tgtOf(e){if(e.tg&&flying(e.tg))return e.tg;e.tg=null;return P.dead>0?null:P}
function nearT(e){let t=P.dead>0?null:P,m=t?(P.x-e.x)**2+(P.y-e.y)**2:1e12;for(const a of al)if(flying(a)){const q=(a.x-e.x)**2+(a.y-e.y)**2;if(q<m){m=q;t=a}}return t}

/* Funksprüche während des Flugs, mit kleinem Holzschnitt-Porträt des Sprechers */
function radio(w,s){RAD={w,s,life:4.6};if(typeof stimmeFunk==='function')stimmeFunk(w,s)}
const RPC={};
function rPort(w){if(!CH[w]||w==='funk')return null;if(RPC[w]!==undefined)return RPC[w];const q=document.createElement('canvas');q.width=q.height=Math.round(56*DPR);const c=q.getContext('2d');if(!c||!c.setTransform)return RPC[w]=null;c._b=[DPR];mB(c);c.fillStyle=PAPER;c.fillRect(0,0,56,56);gt(c,56,56,.35,.05);head(c,CH[w],{x:28,y:27,s:12.5,ex:'ernst'});return RPC[w]=q}
/* Nebenziele: kills (Abschüsse eines Typs), protect (der Nachzügler kommt durch); Folgen in der Geschichte über Werte m1_n1 usw. */
function objSet(id,s){const o=OBS.find(o=>o.id===id);if(!o||o.st===s)return;if(o.st==='ok'||o.st==='fail')return;o.st=s;if(LEVELS[lvl].still)return;OBJB={s,t:o.t,life:3};if(s==='ok')snd('rin');else if(s==='fail')snd('moku')}
function objKill(e){for(const o of OBS)if(o.kind==='kills'&&o.st==='aktiv'&&(!o.ty||o.ty===e.ty)&&++o.c>=o.n)objSet(o.id,'ok')}
function objFinish(){for(const o of OBS)if(o.st==='aktiv'){if(o.kind==='protect'){const a=al.find(a=>a.strag||a.pid===o.id);objSet(o.id,a&&!a.lost?'ok':'fail')}else objSet(o.id,'fail')}}
/* Ereignisse aus dem Drehbuch (evt in 02-data.js) */
const MEV={
 dive(){const ships=en.filter(e=>e.d.ship&&!e.dead&&e.y>-60&&e.y<H-60);let k=0;for(const a of al)if(a.k=='val'&&flying(a)){a.st='dive';a.q=0;a.sx=a.x;a.sy=a.y;a.tg=ships.length?ships[k++%ships.length]:null;a.ex=a.x+rr(-60,60);a.ey=a.y-260}},
 home(){home=.01},
 end(){const G=LEVELS[lvl].goal||{};if(G.t=='feuer')feEnde();else if(G.t=='gleis')gbSchluss();else if(G.t=='zug'){if(!BZ.aus){objSet('n1','ok');endMission(1)}}else if(G.t=='protect'){const k=al.find(a=>a.who==G.who);endMission(!k||!k.lost,'Kōji abgeschossen')}else if(G.t=='ships'){const s=ownShips();endMission(s.left>=G.need[dif],LEVELS[lvl].fest?'Zu viele Schiffe schwer getroffen':'Zu viele Schiffe verloren')}else if(G.t=='escort'){const n=al.filter(a=>gAl(a,G)&&!a.lost).length;endMission(n>=G.need[dif],n>=G.need[dif]?0:'Zu viele Bomber verloren')}else endMission(1)},
 ambush(){warn=2.4},
 alt(o){for(const a of al)if((!o.k||a.k==o.k)&&!isWm(a))a.ga=o.gs}, // Höhenwechsel laut Drehbuch: gs < 1 tiefer (kleiner, Schatten näher), > 1 höher
 obj(o){objSet(o.id,o.s||'aktiv')},objend(o){const b=OBS.find(b=>b.id===o.id);if(b&&b.st==='aktiv')objSet(o.id,'fail')},
 straggler(){const c=al.filter(a=>a.k=='val'&&!a.lost&&(a.st=='fly'||a.st=='burn')).sort((a,b)=>OE?(b.name===OE.L.letzt)-(a.name===OE.L.letzt)||a.hp-b.hp:a.hp-b.hp)[0];if(!c)return;c.strag=1;c.inv=0;c.st='burn';c.hp=Math.max(c.hp,c.mhp*.7);c.fy=Math.min(H-70,c.fy+120);c.fx=240;objSet('n1','aktiv')}, // ein angeschossener Bomber fällt zurück
 engine(){P.slow=.62;P.oil=1;shk=8;boom(P.x,P.y+10,.4)}, // Motortreffer: weniger Tempo, Ölfahne
 expose(o){const a=al.find(a=>a.who==o.who);if(a)a.inv=0}, // ab hier kann der Verbündete fallen
 doom(o){const a=al[o.a];if(a){a.st='burn';a.fate=1}},
 crash(o){const a=al[o.a];if(a){a.st='fall';a.vx=rr(-30,30);a.vy=45;a.spin=.5}},
 ditch(o){const a=al[o.a];if(a){a.st='leave';a.vx=-95;a.vy=40}},
};
/* Kanonenknopf unten rechts: nur im Flug sichtbar, zeigt die restlichen 20-mm-Granaten */
const CB=document.getElementById('bomb'),CBI=document.getElementById('bombIco'),CBN=document.getElementById('bombN');let cbS=null;
function canBtn(){const on=st=='play'&&!!P&&P.dead<=0&&!film()&&!P.halt&&!GK&&!LF,s=on?String(P.ca):'';if(s===cbS)return;cbS=s;CB.hidden=!on;if(!on)return;CBN.textContent=s;
 const n=168,c=CBI;if(c.width!==n){c.width=c.height=n;const x=c.getContext('2d');x.clearRect(0,0,n,n);x.fillStyle='rgba(20,19,17,.82)';x.beginPath();x.arc(n/2,n/2,n/2-4,0,TAU);x.fill();x.strokeStyle='#b89a5a';x.lineWidth=5;x.stroke();
  x.fillStyle='#b89a5a';for(const s2 of[-1,1]){x.fillRect(n/2+s2*26-5,n/2-30,10,46);x.beginPath();x.arc(n/2+s2*26,n/2-30,5,Math.PI,TAU);x.fill()}x.font='800 28px system-ui,sans-serif';x.textAlign='center';x.fillText('20 mm',n/2,n/2+48)}
 CB.style.opacity=P.ca>0?1:.45}

/* ===== DAS LETZTE SCHIFF (Mission 14): Luftschutz für die Yamato, bis der Tank zur Umkehr zwingt =====
   Level.schiff = { flotte: [[Verbündeter, x, y, Name]] Plätze auf dem Schirm, tank/uhr/heimuhr: [[Sekunde, Wert]] (Treibstoff 0..1, Bordzeit in Minuten), marke: Rest, den der Heimweg braucht,
     spaet/aus: Sekunden nach dem Rückruf, ab denen es nicht mehr reicht / der Schwarm von selbst abdreht, sag: Funksprüche }.
   Die Schiffe halten ihren Platz im Bild, weil der Schwarm über ihnen kreist; der Verband weicht als Ganzes aus (SI.kx). Sie sind nicht zu retten und nicht zu verlieren:
   Was fällt, steht im Drehbuch (untergang). Der Spieler bestimmt nur, wie viele Torpedos in der ersten Zeit treffen, ob die Meldehülse ankommt und wann er umkehrt.
   SI.ph: 0 über der Flotte, 2 zurückgerufen (am unteren Rand halten = abdrehen), 3 Heimflug. Werte für die Geschichte: <id>_weg = heim oder spaet, Nebenziele n1 (Hülse), n2 (Torpedos).
   Ereignisse: einer (Funkspruch des ersten, der noch lebt), allein, schiffe, abloes, huelse, schatten, salve, sprung, tanks, untergang, regenwand, rueckruf */
let SI=null;
const siInit=L=>{SI=L.schiff?{L:L.schiff,ph:0,s:{},tp:[],boe:[],kx:0,ky:0,ay:-1100,da:0,krieg:0,torp:0,bomb:0,tt:[-Math.PI/2,Math.PI/2],weg:'',halt:0,rt:0,hq:0,sw:0,q:0,zeilen:null,nam:0,oel:null}:null};
const siY=()=>al.find(a=>a.si&&a.k==='yamato');
const siKurve=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,b]=K[i-1],[c,d]=K[i];return b+(d-b)*(t-a)/(c-a)}return K[K.length-1][1]};
const siTank=()=>SI.ph===3?Math.max(0,SI.tk-(SI.weg==='spaet'?SI.tk*Math.min(1,SI.hq/12):SI.hq*.012)):siKurve(SI.L.tank,lt);
const siUhr=()=>SI.ph===3?siKurve([[0,SI.uh],[17,SI.L.knall]],SI.hq):siKurve(SI.L.uhr,lt);
const siZeit=m=>String(m/60|0).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0');
/* Funkspruch: der erste Sprecher der Liste, der noch da ist; Ren und die Funkstelle immer */
const siSag=z=>{const w=z.find(([w])=>{const a=al.find(a=>(a.sw||KO&&a.jagd)&&a.who===w);return ['ren','funk'].includes(w)||a&&flying(a)});if(w)radio(w[0],w[1])};
/* Platz im Verband: gemeinsame Kursänderungen, beim Heimflug bleiben die Schiffe zurück */
function siFahrt(a,dt){const p=a.hx*.7,q=a.k==='yamato'?1:.82,ox=a.x;a.x=a.hx+SI.kx*q+Math.sin(lt*.23+p)*4;a.y=a.hy+SI.ay+SI.ky*q+Math.sin(lt*.17+p*2)*5;if(dt>0){const w=cl2((a.x-ox)/dt*.011,-.17,.17);a.yaw=(a.yaw||0)+(w-(a.yaw||0))*Math.min(1,dt*1.5)}}
/* Treffer: Leuchtspur und Bomben zeigen Wirkung, das Schicksal der Schiffe steht im Drehbuch */
function siHit(a,dm,q){if(q){if(R()<.06)hitFx(a.x+rr(-a.d.wr,a.d.wr)*.6,a.y+rr(-a.d.wl,a.d.wl)*.6,.6);return}a.hit=.06;snd('hitShip',{x:a.x,y:a.y});if(a.k==='yamato'){SI.bomb++;siSchaden(a)}else a.hp=Math.max(a.mhp*.4,a.hp-a.mhp*.2)}
const siSchaden=a=>{a.hp=a.mhp*Math.max(.24,.94-.13*SI.torp-.035*SI.bomb)};
function siTorpTreffer(a,t){SI.torp++;siSchaden(a);const x=t.x,y=t.y;shk=Math.max(shk,11);snd('blast',{x,y,v:.6});vib(40);fx.push({x,y,vx:0,vy:V,life:1.1,m:1.1,r:60,k:3});
 for(let i=0;i<4;i++)ev.push({t:i*.12,f:()=>{const b=siY();splash((b?b.x:x)+(t.s<0?-26:26)+rr(-6,6),y+rr(-26,26),2.1)}});tx.push({x:cl2(x,70,W-70),y:y-30,s:'Torpedotreffer',c:'#c45a4c',life:2.2})}
/* Torpedobomber: tief die Bahn entlang nach unten, dann eindrehen, Torpedo aus kurzer Entfernung, danach abdrehen. Vor dem Wurf ist er zu stoppen, der Torpedo selbst nicht */
function upTorp(e,dt){const d=e.d,Y=siY();if(e.hd==null){e.hd=Math.PI/2;e.gs=.94;e.tz=0;e.s=e.x<240?-1:1;e.wy=rr(-120,130);e.tc=rr(.5,1.5);e.lx=e.x}
 let want=Math.PI/2;
 if(!Y||SI.ph===3)e.tz=2;
 if(e.tz===0){want=Math.PI/2+cl2((e.x-e.lx)*.012,-.3,.3);if(e.y>Y.y+e.wy-130)e.tz=1}
 else if(e.tz===1){want=Math.atan2(Y.y+e.wy-e.y,Y.x-e.x);if(Math.abs(Y.x-e.x)<150&&Math.abs(dhW(want,e.hd))<.16||Math.abs(Y.x-e.x)<92){e.tz=2;e.bombed=1;const h=e.hd,x=e.x+Math.cos(h)*14,y=e.y+Math.sin(h)*14;splash(x,y,.7);SI.tp.push({x,y,h,s:e.s,t:0,tr:[]})}}
 else want=e.s<0?Math.PI*.86:Math.PI*.14; // abdrehen, vom Schiff weg
 e.hd+=cl2(dhW(want,e.hd),-d.tr*dt,d.tr*dt);const v=d.vy*(e.tz===2?1.35:1);e.vx=Math.cos(e.hd)*v;e.vy=Math.sin(e.hd)*v;e.x+=e.vx*dt;e.y+=e.vy*dt;e.rot=e.hd-Math.PI/2;e.gs+=((e.tz===2?.96:.84)-e.gs)*Math.min(1,dt*1.2);
 if(P.dead<=0&&(e.tc-=dt)<=0){const dx=P.x-e.x,dy=P.y-e.y,q=Math.hypot(dx,dy),T=d.tur;e.tc=.3;if(q<T.rng&&q>T.min&&-(Math.cos(e.hd)*dx+Math.sin(e.hd)*dy)/q>T.arc){e.tc=T.rate*DIF[dif].fr;eShot(e.x,e.y,Math.atan2(dy,dx)+rr(-T.sp,T.sp),T.v,0);muzzle(e.x,e.y,3)}}}
const dhW=(a,b)=>((a-b+Math.PI)%TAU+TAU)%TAU-Math.PI;
function upTorpedos(dt){const Y=siY();for(const t of SI.tp){t.t+=dt;t.x+=Math.cos(t.h)*66*dt;t.y+=(Math.sin(t.h)*66+V*.4)*dt;for(const p of t.tr){p.y+=V*dt;p.a+=dt}if((t.c=(t.c||0)-dt)<=0){t.c=.07;t.tr.push({x:t.x,y:t.y,a:0})}while(t.tr.length&&t.tr[0].a>3)t.tr.shift();
  if(!t.aus&&Y&&SI.ph<3){const k=Y.yaw||0,dy=t.y-Y.y,mx=Y.x-dy*k;if(Math.abs(dy)<Y.d.wl*.93&&Math.abs(t.x-mx)<Y.d.wr*Math.sqrt(1-(dy/Y.d.wl)**2)+3){t.aus=1;siTorpTreffer(Y,t)}}
  if(t.t>9||t.x<-30||t.x>W+30||t.aus)t.dead=1}SI.tp=SI.tp.filter(t=>!t.dead)}
/* Mariner-Flugboote: Fühlungshalter am Rand der Wolken. Angeschossen ziehen sie in den Dunst, ein Abschuss gelingt nicht */
function upSchatten(e,dt){if(e.vis==null){e.vis=0;e.w=e.x<240?Math.PI:0;e.gs=1.1;e.tc=2;e.lebt=e.hp}
 const s=e.x0<240?-1:1;e.w+=dt*.16*s;const nx=240+s*158+Math.sin(e.t*.33)*46,ny=(e.hoch??96)+Math.sin(e.t*.27+s)*56,k=Math.min(1,dt*.8);if(e.hp<e.lebt*.55&&!e.weg){e.weg=1;SI.vertr=(SI.vertr||0)+1;tx.push({x:cl2(e.x,80,W-80),y:e.y+50,s:'Verschwindet in den Wolken',c:'#9a9a90',life:2});if(!SI.s.weg){SI.s.weg=1;siSag(SI.L.sag.weg)}}
 const ox=e.x,oy=e.y;e.x+=((e.weg?240+s*330:nx)-e.x)*k*(e.weg?.7:1);e.y+=((e.weg?-60:ny)-e.y)*k;e.vis+=((e.weg||e.t>e.dauer?0:.55+.45*Math.sin(e.t*.8+s))-e.vis)*Math.min(1,dt*1.6);e.strom=e.vis<.35;e.vx=(e.x-ox)/Math.max(dt,.001);e.vy=0;e.rot=Math.PI+cl2(e.vx*.006,-.5,.5);if((e.weg||e.t>e.dauer)&&e.vis<.03)e.dead=1;
 if(!e.strom&&P.dead<=0&&(e.tc-=dt)<=0){const q=Math.hypot(P.x-e.x,P.y-e.y);e.tc=1.5*DIF[dif].fr;if(q<330)for(let i=0;i<2;i++)eShot(e.x,e.y+8,Math.atan2(P.y-e.y,P.x-e.x)+rr(-.12,.12),300,0)}}
function drawSchatten(){if(!SI)return;for(const e of en)if(e.d.ai==='schatten'&&e.vis>.02){const s=S[e.d.s];if(!s)continue;rot(S[e.d.s+'s'],e.x+24,e.y+40,e.rot,.2*e.vis,e.gs);rot(s,e.x,e.y,e.rot,e.vis,e.gs);if(e.vis>.4)props3(s,e.x,e.y,e.rot,e.gs);if(e.hit>0){g.globalCompositeOperation='lighter';rot(s,e.x,e.y,e.rot,.4,e.gs);g.globalCompositeOperation='source-over'}}}
/* Hauptartillerie gegen Flugzeuge: erst drehen die Türme, dann das Feuer der sechs vorderen Rohre, der Druck auf dem Wasser, oben der Feuerkegel der Schrapnellgranaten */
function upSalve(dt){const Z=SI.sal,Y=siY();if(!Z||!Y)return;Z.t+=dt;if(Z.e&&!Z.e.dead){Z.x=Z.e.x;Z.y=Z.e.y}
 const h=Math.atan2(Z.y-(Y.y-70),Z.x-Y.x);SI.tt[0]+=cl2(dhW(h,SI.tt[0]),-.7*dt,.7*dt);
 if(Z.t>2.6&&!Z.los){Z.los=1;SI.deck=0;flash=Math.max(flash,.55);shk=Math.max(shk,18);snd('blast',{x:Y.x,y:Y.y});vib(80);SI.druck={t:0};const c=Math.cos(SI.tt[0]),s=Math.sin(SI.tt[0]);
  for(const oy of[-98,-59])for(let i=0;i<9;i++){const u=34+i*7;fx.push({x:Y.x+c*u+rr(-9,9),y:Y.y+oy+s*u+rr(-9,9),vx:c*rr(60,170),vy:s*rr(60,170)+V,life:rr(1.4,2.6),m:2.6,r:rr(12,22),k:1,dk:i%3?0:1});if(i<5)fx.push({x:Y.x+c*u,y:Y.y+oy+s*u,vx:c*120,vy:s*120,life:rr(.22,.4),m:.4,r:rr(26,40),k:0})}
  for(let j=0;j<4;j++)ev.push({t:.75+j*.09,f:()=>siSan(Z.x+rr(-90,90),Z.y+rr(-50,70),h)})}
 if(Z.t>6)SI.sal=null}
function siSan(x,y,h){snd('flak',{x,y});snd('boomM',{x,y,v:.6});fx.push({x,y,vx:0,vy:V*.5,life:3.2,m:3.2,r:52,k:4},{x,y,vx:0,vy:0,life:.22,m:.22,r:60,k:5});for(let i=0;i<16;i++){const a=h+rr(-.75,.75),v=rr(70,210);fx.push({x:x+Math.cos(a)*14,y:y+Math.sin(a)*14,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.7,1.3),m:1.3,r:rr(3,6),k:i%2?6:1,wt:1})}}
/* Meldehülse: über dem Kreis auf dem Achterdeck bleiben, bis sie fällt */
function upHuelse(dt){const U=SI.hu,Y=siY();if(!U||!Y)return;U.t+=dt;U.x=Y.x-126*Math.sin(Y.yaw||0);U.y=Y.y+126;
 if(U.st==='offen'){const nah=Math.hypot(P.x-U.x,P.y-U.y)<30;U.q=cl2(U.q+(nah?dt/1.5:-dt*.6),0,1);if(U.q>=1){U.st='faellt';U.z=0;snd('wisch',{x:P.x})}else if(U.t>U.dauer){U.st='zu';siSag(SI.L.sag.huelsezu)}}
 else if(U.st==='faellt'){if((U.z+=dt)>1.3){U.st='da';U.z=0;SI.huda=1;objSet('n1','ok');snd('klack',{x:U.x})}}
 else if(U.st==='da'){U.z+=dt;if(U.z>2.4&&!U.s){U.s=1;radio('ren',SI.L.sag.huelse)}}}
/* Ein Schritt */
function upSchiff(dt){if(!SI||st!=='play')return;const I=SI,L=I.L;I.da&&(I.nam+=dt);
 for(const b of I.boe)b.y+=(b.v||62)*dt;I.boe=I.boe.filter(b=>b.y<H+XB+40);
 if(I.oel)I.oel.y+=V*dt;if(I.druck&&(I.druck.t+=dt)>1.5)I.druck=null;
 if(I.spr){const q=I.spr.t+=dt;P.inv=Math.max(P.inv,.6);I.sw=q<1?q:q>6?Math.max(0,1-(q-6)/1.2):1;I.q=q+1.4;I.zeilen=q>.9&&q<6.2?I.spr.z:null;if(q>7.4){I.spr=null;I.zeilen=null}}
 if(P.dead>0)return;
 if(I.da&&I.ph<3){I.ay+=cl2(-I.ay*.42,-90,86)*dt;const w=I.krieg;I.kx+=((Math.sin(lt*(w?.46:.2))*(w?40:15))-I.kx)*Math.min(1,dt*.8);I.ky=Math.sin(lt*.31)*(w?14:5)}
 if(!I.sal){I.tt[0]+=cl2(dhW(-Math.PI/2+Math.sin(lt*.1)*.25,I.tt[0]),-.3*dt,.3*dt)}
 upTorpedos(dt);upSalve(dt);upHuelse(dt);
 for(const a of al)if(a.lahm&&a.st==='ship'&&R()<dt*5)fx.push({x:a.x+rr(-3,3),y:a.y+4,vx:rr(-6,6),vy:V*.8,life:2,m:2,r:rr(8,13),k:1,wt:R()<.5?1:0});
 for(const a of al)if(a.weicht>0&&a.own){a.weicht-=dt;a.x+=a.wx*dt}
 for(const a of al)if(a.own&&a.st==='burnt'&&R()<dt*16)fx.push({x:a.x+rr(-7,7),y:a.y+rr(-50,50),vx:rr(6,20),vy:V*.9,life:rr(2.4,3.6),m:3.6,r:rr(14,24),k:1,dk:1});
 if(I.ph===2){I.rt+=dt;const r=I.rt;if(r>2.5){I.halt=cl2(I.halt+(P.ty>H-72?dt/1.1:-dt*1.4),0,1);if(I.halt>=1){siHeim();return}}
  if(r>4&&!I.s.lampe){I.s.lampe=1;radio('ren',L.sag.lampe)}if(r>12&&!I.s.mahn){I.s.mahn=1;siSag(L.sag.mahn)}
  if(r>L.spaet&&!I.spaet){I.spaet=1;siSag(L.sag.spaet)}if(r>L.aus)siHeim();return}
 if(I.ph===3){const q=I.hq+=dt;P.inv=99;P.halt=1;P.cf=0;eb=[];I.ay+=(46+q*18)*dt;I.kx*=1-dt*.5;const S1=L.sag,bei=(z,k,f)=>{if(q>z&&!I.s[k]){I.s[k]=1;f()}};
  bei(.6,'h1',()=>siSag(S1.ab));bei(7,'h2',()=>{I.oel={y:-XT-150}});bei(8,'h3',()=>I.boe.push({y:-XT-760,h:700,a:.5}));bei(11,'h4',()=>radio('ren',S1.oel));
  if(I.weg==='spaet'){bei(12,'h5',()=>{snd('puff',{x:P.x});siSag(S1.leer)});if(q>12){VT=40;if(R()<dt*7){fx.push({x:P.x+rr(-5,5),y:P.y-14,vx:0,vy:60,life:1,m:1,r:rr(6,10),k:1})}}if(q>17.4)I.sw=Math.min(1,(q-17.4)/1.4);if(q>20)endMission(0,'Kein Treibstoff für den Heimweg');return}
  bei(17,'h6',()=>{flash=.22;I.blitz=1});bei(19.6,'h7',()=>{snd('blast',{far:.95,v:.55});shk=3;vib(30)});bei(21.4,'h8',()=>siSag(S1.donner));if(q>27)endMission(1)}}
function siHeim(){const I=SI;I.uh=siUhr();I.tk=siTank();I.weg=I.spaet?'spaet':'heim';I.ph=3;I.hq=0;I.halt=0;RAD=null;eb=[];pb=[];P.halt=1;P.cf=0;P.rock=.5;VT=125;snd('wisch',{x:P.x});script=[];si=0;for(const e of en)if(e.d.ai==='ftr')leave(e);else{e.bombed=1;e.hp0=1e9;if(e.d.ai==='torp')e.tz=2}for(const a of al){if(a.sw)a.deck=null;if(a.own)a.gc=a.mc=1e9}const z=Math.max(0,P.ty-640);P.ty-=z;if(drag)drag.py-=z}
/* Ausgang; vor der Abrechnung der Nebenziele aufrufen */
function siEnde(why){const b=LEVELS[lvl].base||LEVELS[lvl].id,I=SI,w=why==='Abgeschossen';objSet('n1',I.huda?'ok':'fail');objSet('n2',I.torp<=I.L.torp&&!w?'ok':'fail');return{[b+'_weg']:I.weg||'heim'}}
const siRows=()=>[['Meldehülse',SI.huda?'an Deck':'nicht zugestellt'],['Torpedos in der Yamato, als du umkehrtest',SI.torp],['Umkehr',siZeit(SI.uh||SI.L.uhr[SI.L.uhr.length-1][1])+' Uhr'],['Die Explosion',siZeit(SI.L.knall)+' Uhr'],['Schwarm zurück',(swM().filter(a=>!a.lost).length+1)+' von '+(swM().length+1)]];
/* Ein Kamerad mit zerschossener Maschine fliegt heim: in dieser Mission fällt keiner von ihnen */
function siRaus(a){a.st='leave';a.heim=1;a.hp=1;a.vx=a.x<240?-60:60;a.vy=90;a.deck=null;RAD=null;const z=(SI.L.sag.raus||{})[a.who];if(z)radio(a.who,z)}
Object.assign(MEV,{
 einer(o){siSag(o.s)},
 regenwand(o){SI&&SI.boe.push({y:-XT-(o.h||700),h:o.h||700,a:o.a||.5,v:o.v})},
 allein(o){spawnOwn('ydd',o.x,0,{lahm:1,inv:1,y:-XT-110,tag:'asashimo'})},
 schiffe(){if(!SI||SI.da)return;SI.da=1;VT=24;for(const[k,x,y,n]of SI.L.flotte)spawnOwn(k,x,0,{si:1,hx:x,hy:y,y:y+SI.ay,name:n})},
 abloes(o){for(const x of[54,104]){const d=AL.zero52;al.push({k:'zero52',d,x,y:-XT-60+(x-54),hp:d.hp,mhp:d.hp,fx:x,fy:0,st:'leave',vx:4,vy:66,rock:3.5,heim:1,inv:1,t:0,ph:0,gc:99,gs:1,rot:0,hit:0})}},
 huelse(o){if(SI)SI.hu={t:0,q:0,st:'offen',dauer:o.dur,x:240,y:500}},
 schatten(o){for(const x of[-90,W+90]){spawn('pbm',x,{x0:x});const e=en[en.length-1];e.x=x;e.y=o.y||70;e.dauer=o.dur;e.hoch=x<240?70:120}},
 salve(){const e=en.filter(e=>e.d.ai==='schatten'&&!e.weg).sort((a,b)=>b.x-a.x)[0];SI.sal={t:0,e,x:e?e.x:380,y:e?e.y:20}},
 sprung(o){SI.spr={t:0,z:o.z};SI.hu=null;eb=[]},
 tanks(){SI.krieg=1;SI.deck=0;for(const a of[P,...swM().filter(flying)])for(const s of[-1,1])fx.push({x:a.x+s*7,y:a.y+4,vx:s*14,vy:V+40,life:1.6,m:1.6,r:5,k:7,a:0,sp:rr(-4,4),gs:1,gv:.4});snd('klack',{x:P.x});tx.push({x:P.x,y:P.y-44,s:'Zusatztanks abgeworfen',c:'#9a9a90',life:1.8})},
 /* Ein Schiff fällt aus dem Verband: brennt = liegt gestoppt und brennt, sonst sinkt es */
 untergang(o){const a=al.find(a=>a.si&&a.name===o.n);if(!a)return;a.si=0;a.lost=1;a.weicht=9;a.wx=o.wx||0;a.st=o.brennt?'burnt':'sink';boom(a.x,a.y,1.6);debris(a.x,a.y,10,140);for(let i=0;i<4;i++)ev.push({t:.3+i*.45,f:()=>{boom(a.x+rr(-a.d.wr,a.d.wr)*.5,a.y+rr(-a.d.wl,a.d.wl)*.6,.8);splash(a.x+rr(-30,30),a.y+rr(-60,60),1.3)}});tx.push({x:cl2(a.x,90,W-90),y:a.y-50,s:a.name+(o.brennt?' liegt gestoppt':' sinkt'),c:'#c45a4c',life:3})},
 rueckruf(){if(!SI||SI.ph)return;SI.ph=2;SI.rt=0;RAD=null;radio('funk',SI.L.sag.befehl)},
});
/* Zeichnen auf der Höhe des Wassers: Türme, Männer an Deck, Meldehülse, Blasenbahnen, Ölfleck */
const SIM=Array.from({length:34},(_,i)=>[(i%2?1:-1)*(13+((i*37)%8)),((i*61)%264)-134,(i*0.618)%1]);
function drawSchiffU(){if(!SI)return;const I=SI,Y=siY();
 if(I.oel){const y=I.oel.y;g.save();for(const[x,q,a,rx,ry]of[[150,0,.5,96,64],[205,40,.4,74,50],[118,-44,.34,60,42]]){g.fillStyle=`rgba(10,12,16,${a})`;g.beginPath();g.ellipse(x,y+q,rx,ry,.3,0,TAU);g.fill()}g.strokeStyle='rgba(120,104,132,.22)';g.lineWidth=3;for(const r of[44,62,80]){g.beginPath();g.ellipse(158,y+6,r,r*.6,.3,.4,3.6);g.stroke()}g.fillStyle='#5b4632';for(const[x,q,l,w]of[[130,10,16,3],[188,-20,11,3],[210,36,14,2.5],[96,-24,8,3]]){g.save();g.translate(x,y+q);g.rotate(x*.1);g.fillRect(-l/2,-w/2,l,w);g.restore()}g.strokeStyle='#b9b2a0';g.lineWidth=3;g.beginPath();g.arc(166,y+4,5,0,TAU);g.stroke();g.restore()}
 if(I.druck){const u=I.druck.t/1.5;if(u<1&&Y){g.strokeStyle=`rgba(206,212,208,${.2*(1-u)**1.5})`;g.lineWidth=22*(1-u)+2;g.beginPath();g.ellipse(Y.x,Y.y-80,50+u*220,40+u*190,0,0,TAU);g.stroke()}}
 for(const t of I.tp){for(const p of t.tr){const r=2.2+p.a*2.4;g.globalAlpha=.42*(1-p.a/3);g.drawImage(S.fm,p.x-r*1.6,p.y-r*1.6,r*3.2,r*3.2)}g.globalAlpha=.8;g.fillStyle='#1b2226';g.save();g.translate(t.x,t.y);g.rotate(t.h);g.fillRect(-7,-1.4,14,2.8);g.restore();g.globalAlpha=1}
 if(!Y||Y.y>H+XB+220||Y.y<-XT-220)return;const tu=S.tur_yam,k=Y.yaw||0;g.save();g.translate(Y.x,Y.y);g.rotate(k);
 if(I.deck!==0&&!I.krieg)for(const[x,y,q]of SIM){const X=x*(Math.abs(y)>100?.6:1)+Math.sin(lt*(.3+q*.4)+q*9)*2,Q=y+Math.cos(lt*(.2+q*.3)+q*17)*7;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X+.7,Q+1,1.9,2.2);g.fillStyle=q<.4?'#b9b2a0':q<.7?'#6d7b7c':'#3b4452';g.fillRect(X-.9,Q-.9,1.9,1.9)}
 if(tu)for(const[y,i]of[[-97.8,0],[-59,0],[92,1]]){const a=I.tt[i]+Math.PI/2-k;rot(tu,0,y,a)}
 if(I.ph===2&&I.rt<14&&Math.sin(I.rt*9)+Math.sin(I.rt*5.3)>.1){g.globalCompositeOperation='lighter';g.globalAlpha=.9;g.drawImage(S.fl,14-13,-8-13,26,26);g.fillStyle='#fff3d0';g.beginPath();g.arc(14,-8,2.2,0,TAU);g.fill();g.globalAlpha=1;g.globalCompositeOperation='source-over'} // Signallampe an der Brücke
 g.restore();const U=I.hu;if(U&&U.st!=='zu'){
  if(U.st==='offen'){g.strokeStyle='rgba(214,205,184,.85)';g.lineWidth=2;g.setLineDash([6,5]);g.beginPath();g.arc(U.x,U.y,25,0,TAU);g.stroke();g.setLineDash([]);if(U.q>0){g.lineWidth=4;g.strokeStyle='#c9a56a';g.beginPath();g.arc(U.x,U.y,25,-Math.PI/2,-Math.PI/2+TAU*U.q);g.stroke()}}
  else{const z=U.st==='faellt'?1-U.z/1.3:0,x=U.x+z*18,y=U.y-z*30;if(U.st==='faellt'||U.z<1.6){g.strokeStyle='#a8452f';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+5+Math.sin(lt*16)*4,y-9,x+Math.sin(lt*13)*5,y-19);g.stroke();g.fillStyle='#8b8676';g.fillRect(x-1.7,y-4,3.4,8)}
   if(U.st==='da'){const q=Math.min(1,U.z/1.5),X=U.x-16*(1-q),Q=U.y-44*(1-q),w=U.z>1.8?Math.sin(U.z*9)*2.4:0;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X,Q+1.5,3.4,3.6);g.fillStyle='#e6e0d0';g.fillRect(X-1.5,Q-1.5,3.4,4);g.fillStyle='#4a3a2c';g.fillRect(X-1,Q-3.3,2.3,2.2);if(U.z>1.8){g.strokeStyle='#e6e0d0';g.lineWidth=1.3;g.beginPath();g.moveTo(X-1,Q-1);g.lineTo(X-4+w,Q-6);g.stroke()}}}}}
/* Über allem: Regenwände, Schiffsnamen, Hinweise */
function drawSchiffO(){if(!SI)return;const I=SI;for(const b of I.boe){const q=g.createLinearGradient(0,b.y,0,b.y+b.h);q.addColorStop(0,'rgba(104,112,116,0)');q.addColorStop(.35,`rgba(104,112,116,${b.a})`);q.addColorStop(.7,`rgba(112,120,123,${b.a})`);q.addColorStop(1,'rgba(112,120,123,0)');g.fillStyle=q;g.fillRect(0,b.y,W,b.h)}
 if(I.da&&I.nam>13&&I.nam<20&&!I.sw){g.globalAlpha=Math.min(1,I.nam-13,20-I.nam)*.85;for(const a of al)if(a.si)T(a.name,cl2(a.x,46,W-46),a.y+(a.k==='yamato'?-134:a.k==='yahagi'?60:72),11,'#cfc6b4','center');g.globalAlpha=1}
 if(I.ph===2&&I.rt>2.5&&P.dead<=0){const y=H-34,k=I.halt;g.globalAlpha=.95;T('Abdrehen: Finger am unteren Rand halten',240,y-74,15,I.spaet?'#c45a4c':'#d6cdb8','center');g.strokeStyle='rgba(214,205,184,.5)';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.moveTo(20,H-72);g.lineTo(W-20,H-72);g.stroke();g.setLineDash([]);if(k>0){g.fillStyle='#c9a56a';g.fillRect(20,H-74,(W-40)*k,4)}g.globalAlpha=1}
 if(I.hu&&I.hu.st==='offen'&&I.hu.t>.6&&!I.sw){g.globalAlpha=Math.min(1,I.hu.t-.6);T('Meldehülse: über dem Kreis bleiben',240,I.hu.y+46,13,'#d6cdb8','center');g.globalAlpha=1}}
function siHud(){const t=siTank(),m=SI.L.marke,rot2=t<m-.001&&SI.ph!==3,f=SI.spaet;T('Treibstoff',14,50,13,rot2?'#c45a4c':'#cfc6b4');bar(90,41,150,9,t,f?'#b04a3a':rot2?'#c4823e':'#8a9a6a');if(SI.ph<3){g.fillStyle='#ece6da';g.fillRect(90+150*m-1,38,2,15);T('Heimweg',90+150*m,63,10,'#9a9a90','center')}T(siZeit(siUhr())+' Uhr',W-14,50,14,'#cfc6b4','right')}

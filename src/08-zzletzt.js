/* ===== LETZTER FLUG (Mission 19): Ren holt Kōji ein. Nicht abschießen, aufhalten =====
   Level.letzt = { leute: [{ n, dx, dy, h: was er sagt, wenn er umdreht }], wil: Widerstand eines Bombenträgers, jwil: der Zeros, fl: Treffer in Kōjis Flächen, bis die Bomben fallen, ka: Treffer in die Kabine, bis er verwundet ist
     (alles je Schwierigkeit), zeit: längste Dauer des Kampfes, neben: Sekunden an seiner Seite, die auch genügen, namen: [{ n, w, wenn }], sag }.
   Rens MG schießt von selbst auf alles, was vor der Nase liegt. Darum zählt, WO der andere vor der Nase liegt: Flächen (seitlich) sind richtig, die Mitte ist die Kabine.
   LF.ph: 0 Verfolgung, 1 die leere Bucht, 2 der Kampf, 3 Fläche an Fläche mit den Namen, 4 Kōji fliegt weiter, 5 Abblende.
   Ausgang (<id>_koji): flaeche | wund | selbst (er wirft die Bomben von allein ab) | fort (er fliegt mit den Bomben weiter, Auftrag verfehlt) | down. In keinem Ausgang erreicht er ein Schiff, in keinem wird er gefunden. Der Absturz wird nicht gezeigt.
   Ereignisse: da (sein Verband kommt in Sicht), jaeger { n, von }, lsag { w, n, k }, bucht */
let LF=null;
const lfInit=L=>{LF=null;if(!L.letzt)return;P.ca=0;LF={L:L.letzt,ph:0,t:0,s:{},fl:0,ka:0,mit:1,aus:null,m:[],um:0,wund:0,mv:'flucht',mt:0,mn:0,nb:0,kt:0,jk:0,na:0,nt:0,hq:0,halt:0,rot:0,boot:null,cd:0,cone:0}};
const lfK=()=>LF.K,lfBei=(k,z,u,f)=>{if(u>z&&!LF.s[k]){LF.s[k]=1;f()}};
function lfSag(w,s,n){s=keWahl(s);if(!s)return;radio(w,s);if(n)RAD.n=n}
Object.assign(MEV,{
 lsag(o){if(LF)lfSag(o.w||'funk',LF.L.sag[o.k],o.n)},
 da(){if(!LF)return;const N=(n,dx,dy,h)=>{spawn('shb',240+dx,{});const e=en[en.length-1];Object.assign(e,{ln:n,h,dx,dy,y:-XT-70+dy,hd:-Math.PI/2,rot:-Math.PI,bo:1,wil:LF.L.wil[dif],gn:1e9,zp:R()*6});return e};
  LF.K=N('Kōji',0,0);LF.m=LF.L.leute.map(l=>N(l.n,l.dx,l.dy,l.h));LF.t0=lt},
 jaeger(o){if(!LF||LF.ph)return;for(let i=0;i<o.n;i++)ev.push({t:i*.7,f:()=>{if(LF.ph||st!=='play')return;spawn('za',P.x<240?330-i*60:150+i*60,{from:o.von||'n'});const e=en[en.length-1];e.lj=1;e.wil=LF.L.jwil[dif]}})},
 bucht(){if(!LF||LF.ph)return;LF.ph=1;LF.bt=0;eb=[];LF.boot={x:356,y:-XT-60};LF.vor=LF.um;for(const e of en)if(e.lj)lfHeim(e)},
});
/* Bomben lösen: zwei Körper fallen, die Maschine wird sichtbar leichter */
function lfBomben(e){if(!e.bo)return;e.bo=0;e.d={...e.d,s:'shiden'};snd('klack',{x:e.x,y:e.y});for(const s of[-1,1])LF.fall=[...(LF.fall||[]),{x:e.x+s*13,y:e.y,g:1,vx:s*6}];}
/* Einer dreht um: Bomben ins Meer, weite Kurve nach Hause */
function lfHeim(e,sag){if(e.hm)return;e.hm=1;e.gn=1e9;if(e.lj){leave(e);return}LF.um++;e.hq=0;e.sx=e.x<P.x||e.dx<0&&Math.abs(e.x-P.x)<30?-1:1;lfBomben(e);tx.push({x:cl2(e.x,70,W-70),y:e.y-30,s:'dreht um',c:'#b89a5a',life:1.5});if(sag&&e.h){lfSag('funk',e.h,e.ln);LF.cd=4}}
/* Treffer: b = Geschoss. Seitlicher Abstand zur Längsachse entscheidet zwischen Fläche und Kabine */
function lfHurt(e,d,b){const I=LF;if(!e.ln&&!e.lj)return 0;e.hit=.05;if(e.hm)return 1;const wir=b&&b.pl;if(R()<.35)snd('hitE',{x:e.x,y:e.y,v:.7,rj:.2});
 if(e.lj){if((e.wil-=wir||!b?d:d*.35)<=0){lfHeim(e);if(!I.s.jh){I.s.jh=1;lfSag('funk',I.L.sag.jheim,'Zero')}}return 1}
 if(e.gn>lt||!wir)return 1;const c=Math.abs((b.x-e.x)*Math.sin(e.hd)-(b.y-e.y)*Math.cos(e.hd))<6;e.kab=c?.25:0;
 if(e===I.K){if(I.ph!==2||I.aus)return 1;if(c){I.ka+=d;lfBei('k1',I.L.ka[dif]*.3,I.ka,()=>lfSag('ren',I.L.sag.kabine));if(I.ka>=I.L.ka[dif])lfAus('wund')}else{I.fl+=d;if(R()<.25)debris(b.x,b.y,1,30);lfBei('f1',I.L.fl[dif]*.5,I.fl,()=>lfSag('koji',I.L.sag.halb));if(I.fl>=I.L.fl[dif])lfAus('flaeche')}return 1}
 if(c){e.ka=(e.ka||0)+d;if(e.ka>=I.L.ka[dif]*.5){I.wund++;lfHeim(e);lfSag('funk',I.L.sag.mwund,e.ln);I.cd=4;return 1}}else e.wil-=d;if(e.wil<=0)lfHeim(e,1);return 1}
/* Der Kampf ist entschieden: weiter Fläche an Fläche */
function lfAus(w){const I=LF,K=I.K;I.aus=w;I.ph=3;I.q=0;eb=[];pb=[];P.halt=1;P.cf=0;K.gn=1e9;K.los=null;I.seite=P.x>=240?1:-1;RAD=null;if(w==='flaeche'||w==='wund'){lfBomben(K);I.mit=0}
 I.zeilen=I.L.namen.filter(z=>mCond(z.wenn))}
function upLetzter(dt){if(!LF||st!=='play')return;const I=LF,S1=I.L.sag,K=I.K,bei=lfBei;I.t+=dt;I.cd-=dt;I.cone=Math.max(0,I.cone-dt);
 for(const f of I.fall||[]){f.g-=dt*.62;f.y+=(V*.45+20)*dt;f.x+=f.vx*dt;if(f.g<=.2&&!f.d){f.d=1;if(shK(f.x,f.y)>.6)splash(f.x,f.y,1.3);else wolkeAuf(f.x,f.y,.8)}}if(I.fall)I.fall=I.fall.filter(f=>!f.d);
 if(I.boot)I.boot.y+=(V-9)*dt;
 if(P.dead>0)return;
 if(I.ph===0&&K&&lt-I.t0>6)for(const e of I.m)if(!e.hm)e.gn=0;
 if(I.ph===1){const q=I.bt+=dt;P.inv=Math.max(P.inv,.3);bei('b0',1.8,q,()=>lfSag('koji',S1.wo));bei('b1',6.6,q,()=>lfSag('ren',S1.keine));
  bei('b2',11.4,q,()=>{const r=I.m.filter(e=>!e.hm);if(r.length){lfSag('funk',S1.nichts,r[0].ln);r.forEach((e,i)=>ev.push({t:1.6+i*1.1,f:()=>lfHeim(e)}))}else lfSag('ren',S1.alleum)});
  bei('b3',16.4,q,()=>lfSag('ren',S1.jungen));bei('b4',18.4,q,()=>{for(const a of al)if(a.jagd){a.st='leave';a.jagd=0;a.heim=1;a.vx=a.x<240?-60:60;a.vy=95}});bei('b5',21.6,q,()=>lfSag('koji',S1.weiter));bei('b6',26.4,q,()=>lfSag('ren',S1.zurueck));bei('b7',31,q,()=>lfSag('koji',S1.nicht));
  if(q>34.6){I.ph=2;I.kt=0;I.mt=0;I.mv='flucht';K.gn=0;P.hp=Math.max(P.hp,P.hpm*.6)}}
 if(I.ph===2){const q=I.kt+=dt;I.mt+=dt;bei('d0',.6,q,()=>lfSag('ren',S1.flaeche));bei('d1',20,q,()=>lfSag('ren',S1.neben));bei('d2',I.L.zeit*.66,q,()=>lfSag('koji',S1.geh));
  const nb=I.mv==='flucht'&&Math.abs(P.y-K.y)<74&&Math.abs(P.x-K.x)>36&&Math.abs(P.x-K.x)<128;I.an=nb;if(nb){I.nb+=dt;bei('n0',1.6,I.nb,()=>lfSag('koji',S1.was))}else I.nb=Math.max(0,I.nb-dt*.12);
  if(I.nb>I.L.neben||q>I.L.zeit)lfAus(null)}
 if(I.ph===3){const q=I.q+=dt,Z=I.zeilen,t0=11,sl=lfPlatz(),nah=Math.hypot(P.x-sl[0],P.y-sl[1])<46;I.nah=nah;P.inv=2;P.halt=1;I.rot=Math.min(1,q/22);
  const k=S1.dann[I.dk=I.dk||I.aus||(I.nb>I.L.neben?'neben':'zeit')];k.forEach(([t,w,s],i)=>bei('z'+i,t,q,()=>lfSag(w,s)));
  if(q>t0){const i=Math.floor((q-t0)/2.5);if(i<Z.length){I.nt+=dt;if(nah)I.na+=dt;if(i!==I.zi){I.zi=i;snd('rin',{v:.22,r:.8})}}}
  const e=t0+Z.length*2.5+1.5;if(q>e){bei('e0',e,q,()=>{if(I.mit){if(I.na/Math.max(.1,I.nt)>=.6){lfBomben(K);I.mit=0;I.aus='selbst';lfSag('koji',S1.selbst)}else{I.aus='fort';lfSag('koji',S1.fort)}}else lfSag('ren',S1.komm)});bei('e1',e+6,q,()=>lfSag('koji',S1.quitt));if(q>e+12){I.ph=4;I.hq=0;RAD=null}}}
 if(I.ph===4){const q=I.hq+=dt;P.halt=1;P.inv=2;I.rot=1;bei('h0',1.2,q,()=>lfSag('ren',S1.ruf[0]));bei('h1',8,q,()=>lfSag('ren',S1.ruf[1]));bei('h2',15,q,()=>lfSag('ren',S1.ruf[2]));
  if(q>9){I.halt=cl2(I.halt+(P.ty>H-72?dt/1.1:-dt*1.4),0,1);if(q>14&&I.halt>=1||q>32){I.ph=5;I.nq=0;P.rock=.7;snd('wisch',{x:P.x});RAD=null}}}
 if(I.ph===5){I.nq+=dt;P.halt=1;P.inv=2;if(I.nq>4.6)endMission(I.aus!=='fort','Er ist weitergeflogen')}}
/* Rens Platz an Kōjis Fläche */
const lfPlatz=()=>[LF.K.x+LF.seite*72,LF.K.y+30];
/* Kōji und die Bombenträger fliegen selbst; Zeros haben die Jäger-KI */
function upLetztF(e,dt){const I=LF;e.vx=e.vy=0;if(!I){e.dead=1;return}e.kab=Math.max(0,(e.kab||0)-dt);const ox=e.x,oy=e.y,go=(x,y,v,k=1.3)=>{e.x+=cl2((x-e.x)*k,-v,v)*dt;e.y+=cl2((y-e.y)*k,-v,v)*dt},auf=(a,r=3)=>{const h=a-e.hd;e.hd+=cl2(Math.atan2(Math.sin(h),Math.cos(h)),-r*dt,r*dt)},T0=lt-I.t0;
 if(e.hm){const q=e.hq+=dt;e.hd+=e.sx*1.15*dt*Math.max(0,1-q*.42);const v=60+170*Math.min(1,q*.5);e.x+=Math.cos(e.hd)*v*dt;e.y+=(Math.sin(e.hd)*v+30)*dt;e.gs=Math.max(.82,(e.gs||1)-dt*.04);if(e.x<-90||e.x>W+90||e.y>H+XB+90||e.y<-XT-120)e.dead=1;e.rot=e.hd-Math.PI/2;return}
 if(e!==I.K){const b=lfBasis(T0),zick=Math.max(0,1-e.wil/I.L.wil[dif])*26;go(b[0]+e.dx+Math.sin(I.t*1.9+e.zp)*(10+zick),b[1]+e.dy+Math.sin(I.t*.8+e.zp)*6,170)}
 else if(I.ph<2){const b=lfBasis(T0);go(b[0],b[1],140)}
 else if(I.ph===2)lfKampf(e,dt,go,auf);
 else if(I.ph===3){const q=I.q;go(240-I.seite*50+Math.sin(q*.33)*66,420+Math.sin(q*.21)*46,q<4?150:70,1);e.gs=1}
 else{const q=I.hq,v=cl2((q-1)*.16,0,1);e.gs=Math.max(.16,1-q*.034);e.x+=(240+I.seite*-30-e.x)*Math.min(1,dt*.25);e.y+=(Math.max(-XT*.35+86,420-q*20)-e.y)*Math.min(1,dt*v*1.4)}
 if(!e.fr){auf(-Math.PI/2+cl2((e.x-ox)/Math.max(dt,.001)*.0035,-.4,.4),2.4);e.rl=0}
 if(e===I.K&&I.ph>1&&(I.fl>I.L.fl[dif]*.5||I.aus==='wund')&&(e.gs||1)>.3&&R()<dt*(I.aus==='flaeche'?16:8))fx.push({x:e.x+rr(-14,14),y:e.y+16,vx:0,vy:V*.9,life:1.2,m:1.2,r:rr(5,9)*(e.gs||1),k:1});
 e.rot=e.hd-Math.PI/2}
function lfBasis(q){const e=1-Math.min(1,q/7);return[240+Math.sin(q*.42)*62,118-e*e*(XT+190)+Math.sin(q*.3)*8]}
/* Kōjis Kampf: flucht (er schlängelt vor Ren her), sonne (von rechts unten aus dem Licht), brems (er lässt sich zurückfallen und sitzt hinter Ren) */
function lfKampf(e,dt,go,auf){const I=LF,q=I.mt,wechsel=m=>{I.mv=m;I.mt=0;e.fr=0;e.los=null;e.sch=0;e.gs=1;e.gn=0};
 const schuss=(a,n)=>{ED=[7,8,9][dif];for(let k=0;k<n;k++)ev.push({t:k*.085,f:()=>{if(!LF||LF.ph!==2||e.dead)return;ED=[7,8,9][dif];const h=a+rr(-.03,.03);muzzle(e.x+Math.cos(a)*20,e.y+Math.sin(a)*20,5);for(const s of[-1,1])eShot(e.x+Math.cos(a)*22-Math.sin(a)*13*s,e.y+Math.sin(a)*22+Math.cos(a)*13*s,h,430,1)}})};
 if(I.mv==='flucht'){e.gn=0;const vor=Math.abs(P.x-e.x)<30&&P.y>e.y;e.vt=vor?(e.vt||0)+dt:Math.max(0,(e.vt||0)-dt*2);if(e.vt>[1.5,1.15,.9][dif]&&!I.an){e.vt=0;I.jk=(e.x<P.x?-1:1)*(e.x<110?-1:e.x>370?-1:1)*0||((e.x<130||e.x>P.x&&e.x<350)?1:-1)*120;I.jz=.9}
  if((I.jz=(I.jz||0)-dt)<=0)I.jk*=1-Math.min(1,dt*.8);const x=cl2(240+Math.sin(I.kt*.62)*112+I.jk,60,W-60);go(I.an?e.x+Math.sin(I.kt)*14:x,(I.an?300:196)+Math.sin(I.kt*.5)*34,I.an?60:I.jz>0?230:135,1.6);
  if(I.an&&I.nb>5&&!I.s.hau){I.s.hau=1;wechsel('brems');I.mn=1;lfSag('koji',I.L.sag.hau);return}
  if(q>(I.mn?9.5:12)&&I.nb<1.5){wechsel(I.mn%2?'sonne':'brems');I.mn++;if(I.mn===1)lfSag('koji',I.L.sag.hinter)}return}
 if(I.mv==='brems'){e.gn=1e9;if(q<2.2){e.gs=.86;const x=P.x<240?W-54:54;go(x,H-20,330,2.2);return}
  e.gs=1;const u=q-2.2;if(u<2.9){go(P.x,H-22,[95,120,145][dif],2);e.los=u>1.1?-Math.PI/2:null;if(u>1.75&&!e.sch){e.sch=1;schuss(-Math.PI/2,4)}if(u>2.6&&e.sch===1){e.sch=2;if(dif)schuss(-Math.PI/2,3)}return}
  e.los=null;if(u<4.6){e.gs=1.16;go(P.x<240?W-70:70,190,360,2.2);return}wechsel('flucht');return}
 /* sonne */
 e.gn=1e9;e.fr=1;if(q<1.7){e.gs=1.14;auf(-Math.PI/2+.9,2);e.x+=300*dt;e.y-=30*dt;if(!e.sch&&q>.5){e.sch=.5;lfSag('ren',I.L.sag.sonne);if(RAD)RAD.life=3}return}
 if(e.sch<1){e.sch=1;e.x=W+46;e.y=H-150;e.gs=1.1}
 const u=q-1.7;if(u<1.5){const a=Math.atan2(P.y-e.y,P.x-e.x);if(u<1.05)e.hd=a;e.los=e.hd;e.x+=(W+18-e.x)*dt*2;return}
 if(e.sch===1){e.sch=2;schuss(e.hd,4)}e.los=null;if(u<3.4){e.x+=Math.cos(e.hd)*330*dt;e.y+=Math.sin(e.hd)*330*dt;e.hd+=dt*.28;e.gs=1.14;if(u<3.4&&e.x>30&&e.y>90)return}wechsel('flucht')}
/* ---- Bilder ---- */
function drawLetztU(){if(!LF)return;const I=LF,b=I.boot;
 if(b&&b.y<H+XB+30){g.save();g.translate(b.x,b.y);g.rotate(.35);g.fillStyle='rgba(205,196,180,.28)';g.beginPath();g.moveTo(0,-9);g.lineTo(7,34);g.lineTo(-7,34);g.fill();g.fillStyle='#3a2f27';g.beginPath();g.ellipse(0,0,4.6,13,0,0,TAU);g.fill();g.fillStyle='#8a7450';g.beginPath();g.ellipse(0,1,2.8,9.5,0,0,TAU);g.fill();g.fillStyle='#d9cdb4';g.beginPath();g.arc(0,5,2.2,0,TAU);g.fill();g.restore()}
 if(I.rot>0){g.globalAlpha=.34*I.rot;full('#8e2f22');g.globalAlpha=1}
 for(const f of I.fall||[]){g.globalAlpha=1;g.fillStyle='#23241f';g.beginPath();g.ellipse(f.x,f.y,3.4*(.35+f.g*.65),9*(.35+f.g*.65),0,0,TAU);g.fill()}}
function drawLetztO(){if(!LF)return;const I=LF,K=I.K;if(I.ph<3)for(const e of en)if(e.ln&&!e.hm&&onScr(e,-8)){const y=e.y+42;T(e.ln,e.x,y,e===K?13:12,e===K?'#e4dccb':'#c9c0ae','center');if(e.gn<=lt){if(e!==K){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(e.x-17,y+4,34,3);g.fillStyle='#c0a468';g.fillRect(e.x-17,y+4,34*cl2(e.wil/I.L.wil[dif],0,1),3)}
  const dx=Math.abs(P.x-e.x);if(P.y>e.y&&P.y-e.y<520&&dx<46){const mi=dx<6||e.kab>0;g.lineWidth=2;g.strokeStyle=mi?'#c45a4c':'#c0a468';for(const s of[-1,1]){g.beginPath();if(mi){g.moveTo(e.x+s*9,e.y-12);g.lineTo(e.x+s*9,e.y+16)}else{g.moveTo(e.x+s*12,e.y-15);g.lineTo(e.x+s*30,e.y-15);g.moveTo(e.x+s*12,e.y+15);g.lineTo(e.x+s*30,e.y+15)}g.stroke()}if(mi)T('Kabine!',e.x,e.y-26,12,'#c45a4c','center')}}}
 if(I.ph===2&&K){if(K.los!=null){g.strokeStyle='rgba(190,74,52,.6)';g.lineWidth=1.6;g.setLineDash([6,8]);g.beginPath();g.moveTo(K.x+Math.cos(K.los)*28,K.y+Math.sin(K.los)*28);g.lineTo(K.x+Math.cos(K.los)*900,K.y+Math.sin(K.los)*900);g.stroke();g.setLineDash([])}
  if(I.mv==='sonne'&&I.mt<4.4){const a=Math.min(1,I.mt/1.2)*Math.min(1,(4.4-I.mt)/.8),q=g.createRadialGradient(W+20,H-120,10,W+20,H-120,330);q.addColorStop(0,`rgba(255,226,176,${.85*a})`);q.addColorStop(.25,`rgba(240,160,100,${.42*a})`);q.addColorStop(1,'rgba(220,110,70,0)');g.fillStyle=q;g.fillRect(0,H-460,W,460+XB)}
  if(I.nb>.4){T(I.an?'An seiner Seite':'Bleib bei ihm',240,100,14,'#e4dccb','center');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(150,108,180,5);g.fillStyle='#8a9a6a';g.fillRect(150,108,180*cl2(I.nb/I.L.neben,0,1),5)}}
 if(I.ph===3&&K){const q=I.q-11,s=lfPlatz();if(I.q>3&&!I.nah&&q<I.zeilen.length*2.5){const p=.45+.25*Math.sin(I.t*4);g.strokeStyle=`rgba(228,220,203,${p})`;g.lineWidth=2;g.setLineDash([4,6]);g.beginPath();g.arc(s[0],s[1],34,0,TAU);g.stroke();g.setLineDash([]);T('Dein Platz',s[0],s[1]+54,12,'#e4dccb','center')}
  if(q>-.5)I.zeilen.forEach((z,i)=>{const u=q-i*2.5;if(u<0||u>9)return;g.globalAlpha=Math.min(1,u/.6)*Math.min(1,(9-u)/2.5);T(z.n,240,296-u*24,z.n.length>16?20:25,'#f0e4d0','center');g.globalAlpha=1})}
 if(I.ph===4&&I.hq>9){T('Finger nach unten halten: umkehren',240,H-96,14,'#e4dccb','center');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(150,H-88,180,5);g.fillStyle='#b89a5a';g.fillRect(150,H-88,180*I.halt,5)}
 if(I.ph===5&&st!=='debrief'&&st!=='over'){g.globalAlpha=Math.min(1,I.nq/2.2);full('#1a0d0b');g.globalAlpha=1}}
function lfHud(){const I=LF;if(I.ph===2||I.ph===1&&I.bt>34){const f=I.L.fl[dif],k=I.L.ka[dif];T('Seine Flächen',14,48,12,'#ece6da');bar(14,53,130,5,cl2(1-I.fl/f,0,1),'#c0a468');T('Seine Kabine',168,48,12,I.ka>k*.5?'#c45a4c':'#ece6da');bar(168,53,130,5,cl2(1-I.ka/k,0,1),I.ka>k*.5?'#b04a3a':'#8a9a6a')}
 else if(I.ph<2&&I.K)T('Umgedreht: '+I.um+' von '+I.m.length,14,50,13,'#cfc6b4');else if(I.ph===3)T('Fläche an Fläche',14,50,13,'#cfc6b4')}
/* ---- Ausgang ---- */
function lfEnde(){const b=LEVELS[lvl].id,w=P.hp<=0?'down':LF.aus||'fort',v=LF.vor??LF.um;objSet('n1',LF.aus==='wund'||LF.wund?'fail':w==='down'?'fail':'ok');objSet('n2',v>=LF.L.leute.length?'ok':'fail');return{[b+'_koji']:w,[b+'_um']:v,[b+'_namen']:LF.nt&&LF.na/LF.nt>=.6?1:0}}
const lfRows=()=>[['Kōji',{flaeche:'hat seine Bomben verloren',wund:'verwundet, Bomben verloren',selbst:'hat die Bomben selbst abgeworfen'}[LF.aus]||'–'],['Umgedreht',(LF.vor??LF.um)+' von '+LF.m.length+' vor der Bucht'],['Schiffe in der Bucht','keine'],['Patronen übrig',String(P.mg)],['Zustand der Maschine',Math.max(0,Math.round(P.hp/P.hpm*100))+' %']];

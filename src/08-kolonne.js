/* ===== DIE KOLONNE (Mission 15): drei Flüge vor den Kikusui-Wellen her, und eine Blechdose voller Briefe =====
   Level.kolonne = { v: Reisetempo, deckung: eigene Jäger (jagd), sag: Funksprüche,
     fluege: [{ D: Kartenweg des Starts, tag: Datum, briefe: Briefe in der Dose, bluete: 1 fallende Blüten / 2 letzte / 3 grüne Zweige, zahl: Schülerinnen am Platzrand,
       kikai: [x, d] Notlandeplatz, leute: [[Verbündeter, Name, Zusatz]], karte: Sätze auf der schwarzen Tafel (Funktion des Standes) }] }.
   Die jungen Piloten können kaum navigieren und haben kein Funkgerät. Sie fliegen in Rens Spur, um eine halbe Sekunde versetzt: Wohin er ausweicht, dahin weichen sie aus.
   In einem Schauer (KO.sch) findet sie kein Jäger. Über dem Kreis auf Kikai bleiben heißt landen lassen: im zweiten Flug den einen mit Motorschaden, im dritten alle (KO.weg = kikai).
   KO.ph: 0 Flug, 1 an der Linie (Ren dreht um, sie fliegen weiter), 2 schwarz, 3 alle gelandet. Der Anflug auf die Schiffe wird nie gezeigt, nichts wird belohnt.
   Werte für die Geschichte: <id>_weg = kikai oder flotte, <id>_da = wie viele im dritten Flug gelandet sind, Nebenziel n1 (Motorschaden).
   Ereignisse: flug, abschirm, schauer, motor, kreis, linie */
let KO=null;
const koInit=L=>{KO=L.kolonne?{L:L.kolonne,n:-1,ph:0,t:0,q:0,sw:0,zeilen:null,hist:[],sch:[],s:{},gest:0,linie:0,notl:0,da:0,weg:'',kr:null,F:null}:null};
const koLeute=()=>al.filter(a=>a.ko),koDa=()=>koLeute().filter(a=>a.st==='fly');
/* Anzeigen folgen dem Finger weiter, auch wenn das Spiel Ren an eine andere Stelle setzt */
function koSetz(x,y){if(drag){drag.px+=x-P.tx;drag.py+=y-P.ty}P.tx=x;P.ty=y}
/* tiefster Platz auf dem Schirm: hinter Ren muss die Kolonne ins Bild passen */
const koTief=()=>KO&&!KO.ph&&!(P.to>0)&&koDa().length?H-172:H-40;
/* Ort in Rens Spur vor z Sekunden */
function koSpur(z){const h=KO.hist,t=KO.t-z;let i=h.length-1;while(i>0&&h[i].t>t)i--;return h[i]||P}
/* Ein Mann der Kolonne: fliegt Rens Weg nach, etwas weich und nie ganz ruhig */
function upKo(a,dt){const z=.34*a.reihe,s=koSpur(z),ox=a.x,k=Math.min(1,dt*7);let dx=s.x+a.seit+Math.sin(lt*1.1+a.ph)*4-a.x,dy=s.y+50*a.reihe+Math.sin(lt*.9+a.ph*1.7)*4-a.y;const dd=Math.hypot(dx,dy),v=Math.min(dd*k,430*dt);if(dd>0){a.x+=dx/dd*v;a.y+=dy/dd*v}
 if(P.to>0||a.gs<1){const u=cl2((KO.t-z)/3.4,0,1);a.gs=.6+.4*u*u*(3-2*u)}
 const vx=(a.x-ox)/Math.max(dt,.001);a.vq=(a.vq||0)+(vx-(a.vq||0))*Math.min(1,dt*7);a.rot=Math.PI+cl2(a.vq*.0016,-.45,.45);
 a.deckg=koGrau(a);if(a.motor){if(R()<dt*20)fx.push({x:a.x+rr(-3,3),y:a.y+8,vx:rr(-5,5),vy:80,life:1.5,m:1.5,r:rr(7,11),k:1,dk:R()<.4?1:0})}else if(!a.inv)dmgSmoke(a.x,a.y+a.d.r*.3,a.hp/a.mhp,dt,a.d.r/26)}
const koGrau=o=>KO.sch.some(s=>((o.x-s.x)/s.r)**2+((o.y-s.y)/(s.r*.8))**2<.8);
/* An der Linie: einer nach dem anderen zieht an Ren vorbei */
function upVor(a,dt){a.vz+=dt;if(a.vz<0){a.y+=Math.sin(lt*2+a.ph)*3*dt;return}if(!a.gruss){a.gruss=1;a.rock=.6}a.rock=Math.max(0,a.rock-dt);a.v0=Math.min(230,(a.v0||20)+95*dt);const seit=a.x<P.x?-1:1;if(Math.abs(a.x-P.x)<46&&a.y>P.y-60)a.x+=seit*70*dt;a.y-=a.v0*dt;a.gs=Math.max(.84,a.gs-dt*.03);a.rot=Math.PI;if(a.y<-XT-60){a.st='gone'}}
/* Landung auf Kikai: Platzrunde, ausschweben, neben der Bahn stehen */
function upLandet(a,dt){const K=KO.F.kikai,ky=H+TER.D-K[1];a.lz+=dt;if(a.lz<0){a.x+=(P.x+a.seit-a.x)*dt*2;a.y+=(P.y+50*a.reihe-a.y)*dt*2;return}
 const u=Math.min(1,a.lz/3.4),ox=a.x,oy=a.y;if(!a.l0)a.l0=[a.x,a.y];
 if(u<.5){const k=u/.5,e=k*k*(3-2*k);a.x=a.l0[0]+(K[0]-a.l0[0])*e;a.y=a.l0[1]+(ky+120-a.l0[1])*e}
 else{const k=(u-.5)/.5,e=1-(1-k)**2;a.x=K[0]+a.pk[0]*Math.max(0,k*3-2);a.y=ky+120+(a.pk[1]-120)*e}
 a.gs=1-.42*Math.min(1,u*1.25);if(dt>0&&u<1){const h=Math.atan2(a.y-oy,a.x-ox)-Math.PI/2,d=h-a.rot;a.rot+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*5)}
 if(u>=1){a.st='steht';a.rot=Math.PI;if(!a.zaehl){a.zaehl=1;a.motor=0;snd('klack',{x:a.x,v:.5})}}}
function koLanden(L){L.forEach((a,i)=>{a.st='landet';a.lz=-i*1.15;a.heim=1;a.inv=1;a.deckg=0;a.pk=[i%2?-30:30,70-((KO.pk=(KO.pk||0)+1)-1)*34]})}
/* Der Kreis über dem Platz */
function upKreis(dt){const R0=KO.kr;if(!R0)return;const K=KO.F.kikai;R0.x=K[0];R0.y=H+TER.D-K[1];
 if(R0.st==='offen'){if(R0.y>-40&&!R0.da){R0.da=1;P.halt=0;koSag(KO.L.sag[R0.alle?'kreis2':'kreis1'])}
  if(R0.y>KO.L.halt){VT=10;R0.t+=dt}if(R0.y>KO.L.halt-50){const nah=Math.hypot(P.x-R0.x,P.y-R0.y)<54;R0.q=cl2(R0.q+(nah?dt/2.4:-dt*.5),0,1);
   if(R0.q>=1){R0.st='ja';R0.z=0;VT=10;P.rock=.7;snd('wisch',{x:P.x});if(R0.alle){KO.weg='kikai';KO.ph=3;KO.q=0;script=[];si=0;eb=[];for(const e of en){if(e.d.ai==='ftr')leave(e)}const L=koDa();KO.da=L.length;koLanden(L)}
    else{const a=koDa().find(a=>a.motor);if(a){KO.notl=1;koLanden([a]);objSet('n1','ok')}}}
   else if(R0.t>KO.L.warte){R0.st='nein';VT=KO.L.v;if(!R0.alle)koAus();else{koSag(KO.L.sag.weiter)}}}
  if(!R0.alle&&!koDa().some(a=>a.motor)){R0.st='nein';VT=KO.L.v}}
 else if(R0.st==='ja'&&!R0.alle&&(R0.z+=dt)>4&&!R0.los){R0.los=1;koSag(KO.L.sag.runter);VT=KO.L.v}
 if(R0.y>H+XB+200)KO.kr=null}
/* Der Motor hält nicht bis zum nächsten Platz */
function koAus(){const a=koDa().find(a=>a.motor);if(!a)return;a.st='leave';a.lost=1;a.vx=a.x<240?-26:26;a.vy=70;a.name&&tx.push({x:a.x,y:a.y-30,s:a.name+' geht aufs Wasser',c:'#c45a4c',life:2.4});objSet('n1','fail');koSag(KO.L.sag.wasser)}
const koSag=z=>{if(z)siSag(z)};
function koSchwarz(){KO.ph=2;KO.q=1.4;KO.zeilen=null;KO.s.z=0}
/* Ein Schritt */
function upKolonne(dt){if(!KO||st!=='play')return;const I=KO;I.t+=dt;if(P.dead<=0){I.hist.push({t:I.t,x:P.x,y:P.y});if(I.hist.length>200)I.hist.splice(0,60)}
 for(const s of I.sch)s.y+=V*.9*dt;I.sch=I.sch.filter(s=>s.y<H+XB+s.r);P.deckg=I.sch.length>0&&koGrau(P);
 if(I.sch.length)for(const e of en)if(e.d.ai==='ftr'&&(e.st==='warn'||e.st==='run')){const T=ftrT(e);if(T&&T.deckg){setSt(e,'ext');e.tgO=null;e.tg=null}} // im Regen verliert der Jäger sein Ziel
 if(P.dead>0)return;upKreis(dt);
 if(I.ph===0){if(I.sw>0)I.sw=Math.max(0,I.sw-dt/1.1);for(const s of[I.F&&I.F.nam])if(s&&I.t>s)I.F.nam=0;return}
 P.inv=Math.max(P.inv,2);P.halt=1;P.cf=0;
 if(I.ph===3){const q=I.q+=dt,S1=I.L.sag,bei=(z,k,f)=>{if(q>z&&!I.s[k]){I.s[k]=1;f()}};VT=10;P.tx+=(240+Math.sin(q*.55)*96-P.tx)*Math.min(1,dt*1.5);P.ty+=(470+Math.cos(q*.55)*60-P.ty)*Math.min(1,dt*1.5);
  bei(2,'k1',()=>koSag(S1.frage));bei(6.4,'k2',()=>radio('ren',S1.antwort1));bei(9.4,'k3',()=>koSag(S1.frage2));bei(12.2,'k4',()=>radio('ren',S1.antwort2));if(q>16.5)koSchwarz();return}
 if(I.ph===1){I.q+=dt;const vorn=koLeute().filter(a=>a.st==='vor').some(a=>a.y<210);if(vorn&&(I.fk=(I.fk||0)-dt)<=0){I.fk=rr(.2,.45);flakBurst({x:rr(110,370),y:rr(-XT*.6,60),fr:rr(18,28),d:0})}if(I.q>(I.leer?4.6:7.2)||vorn&&I.q>4&&koLeute().some(a=>a.y<120&&a.st==='vor'))koSchwarz();return}
 const q=I.q+=dt;I.sw=Math.min(1,I.sw+dt/.8);if(q>2.3&&!I.zeilen){eb=[];pb=[];en=[];RAD=null;for(const a of al)if(!a.ko)a.st='gone';I.zeilen=I.F.karte(I)}
 if(I.n===I.L.fluege.length-1&&q>12){const b=LEVELS[lvl].base||LEVELS[lvl].id;endMission(1);if(RES)RES.f={[b+'_weg']:I.weg||'flotte',[b+'_da']:I.da}}}
/* Ausgang bei Abschuss: Ren kommt nicht mehr bis zur Entscheidung */
function koEnde(){const b=LEVELS[lvl].base||LEVELS[lvl].id;objSet('n1',KO.notl?'ok':'fail');return{[b+'_weg']:KO.weg||'flotte',[b+'_da']:KO.da}}
const koRows=()=>[['Dir gefolgt',KO.gest],['Bis zu den Vorposten',KO.linie],['Auf Kikai gelandet',KO.notl+KO.da],['Unterwegs gefallen',KO.gest-KO.linie-KO.notl-KO.da],['Briefe in der Dose',KO.F?KO.F.briefe:0],['Zurückgekehrt','du']];
Object.assign(MEV,{
 /* Ein neuer Tag: Start in Kanoya, die Kolonne hinter Ren, am Rand die Schülerinnen */
 flug(o){if(!KO)return;const I=KO,F=I.F={...I.L.fluege[o.n],nam:9};I.n=o.n;I.ph=0;I.t=0;I.q=0;I.zeilen=null;I.kr=null;I.sch=[];I.hist=[];I.pk=0;en=[];eb=[];pb=[];fx=[];wr=[];tx=[];ev=[];RAD=null;TER.D=F.D;V=16;VT=I.L.v;
  P.hp=P.hpm;P.ca=P.pl.can.ammo;P.mg=P.pl.mg.ammo;P.halt=0;P.cf=0;P.to=P.to0=3.4;P.inv=3.4;P.vx=P.vy=0;koSetz(240,H-50);P.x=240;P.y=H-50;
  al=F.leute.map(([k,name,z],i)=>{const d=AL[k],n=F.leute.length,r=1+(i>>1),allein=i===n-1&&!(i%2);return{k,d,ko:1,name,i,reihe:r,seit:allein?0:i%2?27:-27,hp:d.hp*I.L.hp,mhp:d.hp*I.L.hp,fx:240,fy:700,x:240+(allein?0:i%2?14:-14),y:H+50*r,st:'fly',t:0,ph:R()*6,gc:99,gs:.6,rot:Math.PI,hit:0,...z}});I.gest+=al.length;
  if(can3)for(let i=Math.floor((TER.D-XB)/TCH);i<=(TER.D+H+XT)/TCH+1;i++)needTer(TER.lv,i,true);banner=o.n?0:banner},
 /* Die eigenen Jäger kommen nach: wer vom Schwarm noch lebt, fliegt die hohe Deckung */
 abschirm(){if(!KO)return;for(const a of makeAllies({allies:KO.L.deckung})){a.i=al.length;al.push(a)}},
 schauer(o){if(KO)for(const[x,r,dy]of o.s)KO.sch.push({x,y:-XT-r-(dy||0),r,p:R()*6})},
 motor(o){const a=koDa().find(a=>a.pid===o.id);if(!a)return;a.motor=1;a.inv=0;a.hp=a.mhp=a.d.hp; /* volle Festigkeit: eine einzelne Garbe soll ihn nicht sofort holen */ objSet('n1','aktiv');tx.push({x:a.x,y:a.y-30,s:a.name+': Motor stottert',c:'#d0a060',life:2.4});snd('puff',{x:a.x});koSag(KO.L.sag.motor)},
 kreis(o){if(!KO||KO.ph)return;if(!o.alle&&!koDa().some(a=>a.motor))return;if(o.alle&&!koDa().length)return;KO.kr={st:'offen',q:0,t:0,z:0,alle:o.alle?1:0,x:240,y:-900}},
 linie(){if(!KO||KO.ph)return;const I=KO;I.ph=1;I.q=0;I.leer=0;VT=44;eb=[];pb=[];for(const e of en){if(e.d.ai==='ftr')leave(e);e.fc=1e9}MEV.jagdheim();const L=koDa();I.linie+=L.length;I.leer=!L.length;if(I.n===I.L.fluege.length-1)I.weg='flotte';L.forEach((a,i)=>{a.st='vor';a.inv=1;a.vz=-1-i*.95});RAD=null;koSag(L.length?I.F.gruss.filter(z=>!z[2]||L.some(a=>a.name===z[2])):I.L.sag.leer);const z=Math.max(0,Math.min(620,P.ty)-P.ty);if(z)koSetz(P.tx,P.ty+z)},
});
/* ---- Zeichnen ---- */
/* Am Platzrand: Schülerinnen in Matrosenbluse, jede mit einem Zweig. Maßstab der Flugzeuge, darum so klein */
function drawKolonneU(){if(!KO||!KO.F)return;const F=KO.F,B=F.bluete;for(let i=0;i<F.zahl;i++){const h=hsh(i,1,F.D),h2=hsh(i,2,F.D),d=F.D+318+i*25+h*8,x=F.rand+h2*9+(i%4===0?6:0),y=H+TER.D-d;if(y>H+XB+20||y<-XT-20)continue;const w=Math.sin(lt*(4.2+h*2)+h*20),a=-2.5+w*.5;g.save();g.translate(x,y);g.scale(1.55,1.55);g.translate(-x,-y);
  g.fillStyle='rgba(12,14,12,.34)';g.beginPath();g.ellipse(x+2.4,y+2.6,4.2,2.8,.4,0,TAU);g.fill();
  g.fillStyle='#27303f';g.beginPath();g.ellipse(x,y,3.7,2.5,0,0,TAU);g.fill();g.fillStyle='#d9d3c2';g.fillRect(x-1.9,y-.2,3.8,1.3);g.fillStyle='#17161a';g.beginPath();g.arc(x,y-.5,1.75,0,TAU);g.fill(); // Schultern, weißer Kragen, schwarzes Haar
  const X=x+Math.cos(a)*5,Y=y+Math.sin(a)*4,X2=x+Math.cos(a)*14,Y2=y+Math.sin(a)*12;g.strokeStyle='#c9a98a';g.lineWidth=1.3;g.beginPath();g.moveTo(x-1.6,y-.6);g.lineTo(X,Y);g.stroke();g.strokeStyle='#4a3a2c';g.lineWidth=1;g.beginPath();g.moveTo(X,Y);g.lineTo(X2,Y2);g.stroke();
  for(let j=0;j<6;j++){const u=.35+j*.13,q=hsh(i*7+j,3,F.D),ro=B===1||B===2&&q<.34;g.fillStyle=ro?q<.5?'#d8b6b4':'#c99c9e':q<.5?'#7f8f52':'#66793f';g.beginPath();g.arc(X+(X2-X)*u+(q-.5)*5,Y+(Y2-Y)*u+(hsh(i*7+j,4,F.D)-.5)*5,ro?1.5:1.3,0,TAU);g.fill()}g.restore()}}
/* Schauer unter der Wolkendecke: über Flugzeugen, aber durchscheinend */
function koRegen(){for(const s of KO.sch){if(s.y>H+XB+s.r*1.5||s.y<-XT-s.r*1.5)continue;const b=S.koSch||(S.koSch=[0,1].map(koSchBild)),z=s.r*3.5;g.save();g.translate(s.x,s.y);g.scale(s.p>3?-1:1,1);g.globalAlpha=.92;g.drawImage(b[s.p*10&1],-z/2,-z*.42,z,z*.84);g.restore();
 g.strokeStyle='rgba(188,198,204,.26)';g.lineWidth=1.1;g.beginPath();for(let i=0;i<46;i++){const a=i*2.4+s.p,q=Math.sqrt((i+.5)/46)*1.12,x=s.x+Math.cos(a)*q*s.r,y=s.y+Math.sin(a)*q*s.r*.78+((lt*2.6+i*.37)%1)*46-23,l=9+hsh(i,2,7)*9;g.moveTo(x,y);g.lineTo(x-l*.22,y+l)}g.stroke()}}
/* Regenschleier aus vielen weichen Fetzen: dicht in der Mitte, ausgefranst am Rand, unten dunkler */
function koSchBild(v){const c=document.createElement('canvas');c.width=360;c.height=302;const x=c.getContext('2d');for(let i=0;i<120;i++){const a=hsh(i,1,15+v)*TAU,q=Math.sqrt(hsh(i,2,15+v)),X=180+Math.cos(a)*q*118*(.75+.5*hsh(i>>3,3,v)),Y=151+Math.sin(a)*q*88*(.7+.6*hsh(i>>3,4,v)),r=22+hsh(i,5,v)*34*(1.2-q*.6),l=(84+hsh(i,6,v)*44)*(1.12-.2*Y/302)|0,G=x.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,`rgba(${l},${l+8},${l+12},.19)`);G.addColorStop(1,`rgba(${l},${l+8},${l+12},0)`);x.fillStyle=G;x.fillRect(X-r,Y-r,2*r,2*r)}return c}
/* Über allem: Schauer, treibende Blüten beim Start, Namen, der Kreis */
function drawKolonneO(){if(!KO||!KO.F)return;const I=KO,F=I.F;koRegen();
 if(F.bluete<3&&I.t<10&&!I.ph){const n=F.bluete===1?46:9,a=Math.min(1,(10-I.t)/3);g.fillStyle='#d3b0b0';for(let i=0;i<n;i++){const v=60+hsh(i,5,9)*70,x=((hsh(i,6,9)*560+I.t*34+Math.sin(I.t*2+i)*14)%560)-40,y=((hsh(i,7,9)*VH()+I.t*v)%(VH()+20))-XT-10;g.globalAlpha=a*(.45+.4*hsh(i,8,9));g.save();g.translate(x,y);g.rotate(I.t*2+i);g.fillRect(-1.7,-1.1,3.4,2.2);g.restore()}g.globalAlpha=1}
 if(F.nam&&I.t>3.2&&!I.ph){g.globalAlpha=Math.min(1,I.t-3.2,F.nam-I.t)*.9;for(const a of koDa())T(a.name,a.x+(a.seit<0?-26:a.seit>0?26:0),a.y+(a.seit?4:36),12,'#d6cdb8',a.seit<0?'right':a.seit>0?'left':'center');g.globalAlpha=1}
 const K=I.kr;if(K&&K.st==='offen'&&K.y>-XT-60&&K.y<H+XB+60){g.strokeStyle='rgba(214,205,184,.85)';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();g.arc(K.x,K.y,50,0,TAU);g.stroke();g.setLineDash([]);if(K.q>0){g.lineWidth=4.5;g.strokeStyle='#c9a56a';g.beginPath();g.arc(K.x,K.y,50,-Math.PI/2,-Math.PI/2+TAU*K.q);g.stroke()}
  T(K.alle?'Im Kreis bleiben: alle landen lassen':'Im Kreis bleiben: '+(koDa().find(a=>a.motor)||{name:'er'}).name+' landet',240,K.y-78,15,'#d6cdb8','center');if(K.alle)T('Weiterfliegen: Kurs auf die Vorposten',240,K.y-58,13,'#9a9a90','center')}}
/* Die Dose oben rechts, die Zahl hinter Ren links */
function koHud(){const F=KO.F;if(!F)return;const n=koDa().length+koLeute().filter(a=>a.st==='vor').length;T(KO.ph===3?'Auf Kikai: '+koLeute().filter(a=>a.st==='steht').length:'Hinter dir: '+n,14,50,13,n||KO.ph===3?'#cfc6b4':'#c45a4c');T(F.tag,W-14,28,14,'#cfc6b4','right');T(F.briefe===1?'1 Brief in der Dose':F.briefe+' Briefe in der Dose',W-14,50,13,'#b89a5a','right')}

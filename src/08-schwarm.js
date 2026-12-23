/* ===== DER SCHWARM (Mission 13): vier Shiden-Kai, zwei Rotten, ein Verband =====
   Level.schwarm = { sag: Funksprüche, zeit: Sekunden bis zur Umkehr ohne Entscheidung }. Verbündete mit sw:1, who und slot [dx, dy] fliegen am Platz neben Ren (Werte in AL.shiden.sw).
   Geschlossen (a.fern klein): Sie feuern mit, sobald Ren die Kanonen abdrückt (auch wenn seine leer sind), einer löst sich und nimmt den Verfolger ab, und Treffer verteilen sich.
   Zerrissen: Wer Ren weit nachhängt, fliegt allein, wird bevorzugt angegriffen und schwer getroffen. Rens Tollkühnheit bezahlen die anderen.
   Ereignis kehr: Befehl zur Umkehr, voraus flieht ein angeschossener Helldiver. Finger nach unten (Taste ab) = abdrehen, SW.weg = 'heim'; wer weiterjagt oder nichts tut: 'weiter'.
   SW.ph: 0 Kampf, 1 Befehl, 2 heim, 3 weiter. Werte für die Geschichte: <id>_weg, dazu je Mann <id>_<who> = 1, wenn er lebt.
   Kampfklappen (Spielermaschine mit klapp): Bei hartem Kurven fahren sie von selbst aus, die Maschine folgt dem Finger dann enger (klapp statt folg). */
let SW=null;
const swInit=L=>{SW=L.schwarm?{L:L.schwarm,ph:0,t:0,q:0,rc:8,min:H,weg:'',s:{}}:null};
const swM=()=>al.filter(a=>a.sw),swDa=a=>a.sw&&flying(a),swDicht=a=>swDa(a)&&a.fern<.6&&!a.deck;
const swMann=w=>al.find(a=>a.sw&&a.who===w);
function swSay(k,dt=9){if(!SW||SW.rc>0||RAD||(SW.s[k]||0)>lt)return;const c=[].concat(...[SW.L.sag[k]||[]]).filter(z=>{const a=swMann(z[0]);return !a||flying(a)});if(!c.length)return;const z=c[R()*c.length|0];radio(z[0],z[1]);SW.rc=dt;SW.s[k]=lt+22}
/* Kampfklappen: harter Ruderausschlag fährt sie aus, kurz danach wieder ein */
function klappen(dt){const p=P.pl;if(!p.klapp)return p.folg||14;if(Math.abs(P.tx-P.x)>30){if(!(P.kl>0)&&!(P.klt>0)){snd('wisch',{x:P.x,v:.35,r:1.5});P.klt=.8}P.kl=.4}else P.kl=(P.kl||0)-dt;P.klt=(P.klt||0)-dt;P.klq=(P.klq||0)+((P.kl>0?1:0)-(P.klq||0))*Math.min(1,dt*12);return p.folg+(p.klapp-p.folg)*P.klq}
function drawKlappen(){const q=P.klq||0;if(!P.pl.klapp||q<.05)return;const z=1-.14*Math.abs(P.tilt);g.save();g.translate(P.x,P.y);for(const s of[-1,1]){g.beginPath();g.moveTo(s*5*z,7.2);g.lineTo(s*17*z,4.6);g.lineTo(s*16.5*z,4.6+4*q);g.lineTo(s*5.5*z,7.2+4.6*q);g.closePath();g.fillStyle='#171d12';g.fill();g.strokeStyle='rgba(150,152,128,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(s*5.5*z,7.2+4.6*q);g.lineTo(s*16.5*z,4.6+4*q);g.stroke()}g.restore()}
/* Ein Mann des Schwarms */
function upSchwarm(a,dt){const w=a.d.sw;if(!a.w){a.w=w;a.x=P.x+a.slot[0]*1.6;a.hd=-Math.PI/2;a.sp=w.v;a.fern=0;a.wmg=0;a.wca=w.can;a.wfc=a.wcc=0;a.rcd=1e9;a.wsay={};a.wlow=9;a.dcd=rr(2,4);a.fx2=0;a.vx0=0}
 a.dcd-=dt;const ox=a.x,oy=a.y;
 if(a.deck){const e=a.deck;a.dt2-=dt;if(e.dead||e.st==='out'||e.st==='leave'||a.dt2<=0||SW.ph){a.deck=null;a.dcd=5}
  else{const d=Math.hypot(e.x-a.x,e.y-a.y),t=d/GUNS.t99.v;let h=Math.atan2(e.y+(e.vy||0)*t-a.y,e.x+(e.vx||0)*t-a.x)-a.hd;h=Math.atan2(Math.sin(h),Math.cos(h));a.hd+=cl2(h,-w.tr*dt,w.tr*dt);a.sp+=((d>150?w.vmax:w.v)-a.sp)*Math.min(1,dt*3);
   a.x+=Math.cos(a.hd)*a.sp*dt;a.y+=Math.sin(a.hd)*a.sp*dt;const px=a.x-P.x,py=a.y-P.y,q=Math.hypot(px,py);if(q<54&&q>0){a.x+=px/q*(54-q)*Math.min(1,dt*8);a.y+=py/q*(54-q)*Math.min(1,dt*8)}
   a.x=cl2(a.x,16,W-16);a.y=cl2(a.y,60-XT*.5,H+XB*.5);a.rot=a.hd-Math.PI/2+cl2(dhPrev(a),-.35,.35)*.4;wmGuns(a,e,dt)}}
 if(!a.deck){let[sx,sy]=a.slot;sx+=P.x;sy+=P.y;if(a.opfer){sx=P.x;sy=P.y+44} // wirft sich hinter Ren
  if(sx<20){sy+=(20-sx)*.5;sx=20}else if(sx>W-20){sy+=(sx-W+20)*.5;sx=W-20}sy=Math.min(sy,H+Math.min(XB,40)-14); // am Bildrand rücken sie dichter hinter Ren
  sx+=Math.sin(lt*.9+a.ph)*4;sy+=Math.sin(lt*1.2+a.ph*1.7)*4;const dx=sx-a.x,dy=sy-a.y,dd=Math.hypot(dx,dy),v=Math.min(a.opfer?520:w.vmax*(a.y>sy+60?.8:1),dd*3.6),k=dd>0?v*dt/dd:0;a.x+=dx*k;a.y+=dy*k;
  a.fern=dd>118&&a.t>5?Math.min(2,a.fern+dt):Math.max(0,a.fern-dt*1.6);
  const T=SW.ph?null:swZiel(a),want=T?cl2(Math.atan2(T.y-a.y,T.x-a.x),-Math.PI/2-.42,-Math.PI/2+.42):-Math.PI/2;a.hd+=(want-a.hd)*Math.min(1,dt*6);a.hdo=a.hd;
  const vx=(a.x-ox)/Math.max(dt,.001);a.vx0+=(vx-a.vx0)*Math.min(1,dt*7);a.rot=a.hd-Math.PI/2+Math.PI*2+cl2(a.vx0*.0011,-.4,.4);
  if(P.dead<=0&&!SW.ph){if(P.cf&&swDicht(a)){a.wcc-=dt;if(a.wcc<=0&&a.wca>0){a.wcc=GUNS[P.pl.can.g].rate*1.05;for(const x0 of[-13,13]){const an=a.hd+rr(-.02,.02);pb.push({x:a.x+x0,y:a.y-14,vx:Math.cos(an)*950,vy:Math.sin(an)*950,d:6*w.dm,k:1,al:1,jg:1});muzzle(a.x+x0,a.y-14,4.5)}a.wca=Math.max(0,a.wca-2)}} // geschlossen: alle feuern mit
   else if(T)wmGuns(a,T,dt)}}
 a.gs=1;dmgSmoke(a.x,a.y+a.d.r*.3,a.hp/a.mhp,dt,a.d.r/26)}
/* Ziel im vorderen Kegel */
function swZiel(a){if(SI&&SI.ph===3)return null;let b=null,m=330;for(const e of en){if(e.dead||e.d.g||e.st==='out'||e.y>a.y-30||!onScr(e,-4))continue;const dx=Math.abs(e.x-a.x),dy=a.y-e.y;if(dx>dy*.5+16)continue;const q=dx*1.5+dy;if(q<m){m=q;b=e}}return b}
/* Ein Schritt für den ganzen Schwarm: Rückendeckung, Funk, Umkehr */
function upSw(dt){if(!SW||st!=='play'||P.dead>0||SI&&SI.ph===3)return;const S1=SW,M=swM();S1.rc-=dt;S1.dc=(S1.dc||0)-dt;
 if(!S1.ph){const los=M.filter(a=>swDa(a)&&a.fern>=.6);if(los.length)swSay('fern');if(!P.ca&&!S1.s.leer&&!RAD&&flying(swMann('natsume'))){S1.s.leer=1;radio('natsume',S1.L.sag.leer)}
  if(S1.dc<=0){S1.dc=.25;for(const e of en){if(e.d.ai!=='ftr'||e.dead||e.st!=='warn'&&e.st!=='run'||!onScr(e,20)||e.y<P.y-120&&Math.abs(e.x-P.x)<90)continue;const T=ftrT(e);if(T!==P&&!(T&&T.sw)||M.some(a=>a.deck===e))continue;
    const a=M.filter(a=>swDicht(a)&&a.dcd<=0&&a!==T).sort((p,q)=>Math.hypot(p.x-e.x,p.y-e.y)-Math.hypot(q.x-e.x,q.y-e.y))[0];if(!a)break;a.deck=e;a.dt2=3.6;swSay('deck');break}}return}
 S1.t+=dt;P.inv=Math.max(P.inv,2);P.halt=S1.ph===2||S1.ph===3&&S1.q>2?1:0;
 if(S1.ph===1){const T=S1.T;if(S1.t<1.2){const z=Math.max(0,P.ty-600)*Math.min(1,dt*4);P.ty-=z;if(drag)drag.py-=z;S1.min=P.ty} // Platz, damit der Finger nach unten kann
  else{S1.min=Math.min(S1.min,P.ty);if(P.ty-S1.min>64){swWeg('heim');return}}
  if(S1.t>1.6&&!T){spawn('sb2c4',P.x>240?150:330,{});const e=S1.T=en[en.length-1];e.ai='flucht';e.y=-XT-40;e.mhp=70;e.hp=30}
  if(S1.t>4.6&&!S1.s1){S1.s1=1;radio('ren',S1.L.sag.lock)}
  if(T&&T.dead||S1.t>S1.L.zeit)swWeg('weiter');return}
 const q=S1.q+=dt,bei=(z,k,f)=>{if(q>z&&!S1.s[k]){S1.s[k]=1;f()}},ruf=k=>{const z=[].concat(S1.L.sag[k]).length===2&&typeof S1.L.sag[k][0]==='string'?S1.L.sag[k]:S1.L.sag[k].find(z=>swMann(z[0])&&flying(swMann(z[0])));if(z)radio(z[0],z[1])};
 if(S1.ph===2){bei(.4,'h1',()=>ruf('heim'));bei(5,'h2',()=>ruf('heim2'));if(q>9.5)MEV.end();return}
 const K=swMann('kuri');bei(.3,'w1',()=>{ruf('umkehr');for(const a of M)if(a!==K&&flying(a)){a.st='leave';a.vx=a.x<P.x?-40:60;a.vy=70;a.heim=1}});
 bei(3.4,'w2',()=>ruf('bleib'));bei(4.6,'w3',()=>{for(const x of[-46,46]){spawn('f6f5',cl2(P.x+x,40,W-40),{from:'s'});const e=en[en.length-1];e.ai='jaeger';e.y=H+XB+60;e.jx=x}});
 bei(7,'w4',()=>{if(K&&flying(K))K.opfer=1});bei(8.1,'w5',()=>{if(K&&flying(K)){K.inv=0;allyDown(K)}P.hp=Math.max(P.hpm*.2,P.hp*.6);shk=10;hitFx(P.x,P.y+6,1.4)});bei(9.4,'w6',()=>ruf('allein'));if(q>14)MEV.end()}
function swWeg(w){SW.weg=w;SW.ph=w==='heim'?2:3;SW.q=0;RAD=null;P.rock=.5;snd('wisch',{x:P.x});if(w==='heim'){VT=60;if(SW.T)SW.T.fort=1}else VT=95}
/* Der angeschossene Helldiver flieht vor Ren her; die beiden Hellcats, die niemand gesehen hat, setzen sich hinter ihn */
function upFlucht(e,dt){const ty=e.fort||SW.ph===3&&SW.q>6?-XT-160:cl2(P.y-330,70,300);e.x+=(cl2(240+Math.sin(e.t*.8)*120,60,W-60)-e.x)*Math.min(1,dt*.9);e.y+=cl2(ty-e.y,-130*dt,90*dt);e.hd=-Math.PI/2;e.rot=Math.PI+Math.cos(e.t*.8)*.22;e.gs=.95;e.vx=e.vy=0;if(e.y<-XT-120&&e.t>4)e.dead=1}
function upJaeger(e,dt){const q=SW.q;if(q<9){const k=Math.min(1,dt*2.2);e.x+=(P.x+e.jx-e.x)*k;e.y+=(Math.min(P.y+150,H+XB*.5-10)-e.y)*k;e.hd=Math.atan2(P.y-e.y,P.x-e.x);if(q>6.8&&(e.fc-=dt)<=0){e.fc=.16;burst(e)}}else{e.hd=-Math.PI/2;e.y-=330*dt;e.x+=e.jx*1.4*dt;if(e.y<-XT-80)e.dead=1}e.vx=e.vy=0;e.rot=e.hd-Math.PI/2}
/* Ausgang: wer lebt, wer nicht, und ob Ren umgekehrt ist. Vor der Abrechnung der Nebenziele aufrufen */
function swEnde(why){const id=LEVELS[lvl].base||LEVELS[lvl].id,f={[id+'_weg']:SW.weg||'heim'};for(const a of swM())f[id+'_'+a.who]=a.lost?0:1;objSet('n1',why!=='Abgeschossen'&&swM().every(a=>!a.lost)?'ok':'fail');return f}
Object.assign(MEV,{kehr(){if(!SW||SW.ph)return;SW.ph=1;SW.t=0;eb=[];P.cf=0;MEV.jagdheim();for(const e of en)if(e.d.ai==='ftr')leave(e);else if(e.d.ai==='strafer'){e.bombed=1;e.hp0=1e9}for(const a of swM())a.deck=null;RAD=null;radio('funk',SW.L.sag.befehl)}});
/* Winkel unter den Kameraden: Ocker geschlossen, Krapprot zerrissen */
function drawSchwarm(){if(!SW)return;for(const a of al){if(!swDa(a))continue;const y=a.y+a.d.r+9,f=a.fern>=.6;g.strokeStyle=f?`rgba(190,84,62,${.55+.4*Math.sin(lt*9)**2})`:'rgba(184,154,90,.7)';g.lineWidth=2;g.beginPath();g.moveTo(a.x-6,y);g.lineTo(a.x,y+5);g.lineTo(a.x+6,y);g.stroke()}}
function swHud(){const M=swM(),n=M.filter(flying).length+1,z=M.some(a=>swDa(a)&&a.fern>=.6);T('Schwarm '+n+(n>1?z?' · zerrissen':' · geschlossen':' · allein'),W-14,68,13,z||n<2?'#c45a4c':'#9aa07a','right')}
/* Hinweis bei der Umkehr: Er steht immer da, damit niemand aus Unwissen weiterfliegt */
function swHinweis(){if(!SW||SW.ph!==1||SW.t<1)return;const a=Math.min(1,(SW.t-1)/.6),o=(SW.t*1.1%1)*16,y=Math.min(P.y+104,H+XB-60);g.globalAlpha=a*.95;T('Abdrehen: Finger nach unten',240,y,16,'#d6cdb8','center');g.strokeStyle='#d6cdb8';g.lineWidth=2.5;for(const d of[0,11]){g.beginPath();g.moveTo(228,y+14+d+o*.6);g.lineTo(240,y+24+d+o*.6);g.lineTo(252,y+14+d+o*.6);g.stroke()}g.globalAlpha=1}

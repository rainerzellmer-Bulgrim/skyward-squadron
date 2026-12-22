/* ===== ÜBUNGSFLUG: Schießen auf den Schleppsack, Luftkampf mit der Filmkamera =====
   Level mit drill:1. Geschichte: Die Marine übte den Luftkampf mit der Schmalfilmkamera Typ 89 im Flügel: Wer den Abzug drückt, filmt,
   ausgewertet wird am Boden. Scharf geschossen wurde auf einen Stoffsack, den eine andere Maschine schleppt.
   UEB: sack = Treffer im Sack, film = Kamera läuft statt der MGs, d = Übungskampf (Runde, Punkte Ren : Gegner, Zeit)
   Niemand kann abstürzen: Treffer heißen „auf Film“, P.hp und e.hp zählen dann belichtete Bilder.
   Werte des Übungskampfs stehen am Level: duell {ty Gegnertyp, w Sprecher, n Punkte zum Sieg, zeit Sekunden Sprit, start Anfänge der Runden, sag Sprüche} */
let UEB=null,DEKO=[];
const film=()=>!!(UEB&&UEB.film);
const uebInit=L=>{DEKO=[];UEB=L.drill?{sack:0,film:0,d:null,msg:null,ren:0,sg:0}:null};
const uebMsg=(s,t='')=>{UEB.msg={s,t,life:2.6}};
/* Filmkamera: läuft von selbst, solange ein Ziel vor der Nase liegt (wie die Rumpf-MGs), nur ohne Munition und Mündungsfeuer */
function filmGuns(){if(P.mc>0||!onTarget(P.x,P.y,420))return;P.mc=.067;for(const x of[-3,3]){const a=-Math.PI/2+rr(-.014,.014);pb.push({x:P.x+x,y:P.y-30,vx:Math.cos(a)*1100,vy:Math.sin(a)*1100,d:1,k:0,pl:1,fm:1})}P.shots+=2;snd('kamera',{x:P.x})}
/* Treffer während der Übung; Rückgabe: erledigt (kein echter Schaden) */
function uebHurt(e,d){if(!UEB)return false;if(e.d.ai==='sack'){e.hit=.06;UEB.sack++;if(R()<.3)debris(e.x,e.y,1,30);return true}
 if(!film())return false;if(e.fin)return true;e.hp-=d;if(e.hp>0)return true;
 e.fin=1;e.tgO=null;leave(e);if(e.ty===LEVELS[lvl].duell.ty){uebPunkt(0);return true}
 if(P.kills<4)P.kills++;objKill(e);tx.push({x:e.x,y:e.y-30,s:'auf Film',c:'#b89a5a',life:1.8});snd('rin',{v:.5});return true}
function uebHitP(d){P.inv=.16;P.hp-=d;snd('kamera',{x:P.x,v:1.2});if(P.hp>0)return;P.hp=P.hpm;P.inv=2.4;
 if(UEB.d)uebPunkt(1);else{UEB.ren++;tx.push({x:P.x,y:P.y-44,s:'Du bist auf Film',c:'#c45a4c',life:1.8});const s=LEVELS[lvl].duell.schueler;if(!RAD&&s.length)radio('sho',s[(UEB.ren-1)%s.length])}}
/* ---- Übungskampf in Runden ---- */
const uebE=()=>en.find(e=>e.ty===LEVELS[lvl].duell.ty&&!e.fin);
function uebRunde(){const D=LEVELS[lvl].duell,u=UEB.d,S0=D.start[Math.min(u.r,D.start.length-1)];u.r++;P.hp=P.hpm;P.inv=1.6;eb=[];spawn(D.ty,240);const e=en[en.length-1],s=P.x<240?1:-1;e.left=99;
 e.x=S0.k==='tief'?cl2(P.x+s*30,60,W-60):cl2(P.x+s*rr(60,130),40,W-40);
 if(S0.k==='tief'){e.y=H+XB+30;e.y=P.y-230;e.gs=.88;e.hd=-Math.PI/2;e.app='rear';setSt(e,'ext')} // Ren sitzt ihm im Nacken
 else{e.y=-XT-50;e.app=S0.k==='hoch'?'high':'front';e.gs=S0.k==='hoch'?1.2:1;e.hd=Math.PI/2;setSt(e,'in');if(S0.k==='hoch')flash=Math.max(flash,.3)} // Kōji kommt aus der Sonne
 e.rot=e.hd-Math.PI/2;uebMsg('RUNDE '+u.r,S0.t);if(S0.s)radio(D.w,S0.s)}
/* Kōji liest Rens Nase: liegt er im Visier, rutscht er seitlich heraus; hält Ren lange genug drauf, wechselt er die Seite. Nur beim eigenen Feuerstoß fliegt er gerade */
function uebSlip(e,dt){const s=e.d.slip,dy=P.y-e.y,dx=e.x-P.x;if(!s||e.st==='evade'||e.st==='out'||e.fin)return;e.sl=e.sl||0;let v=0;
 if(dy>20&&dy<460&&Math.abs(dx)<34+dy*.05){if(!e.slS||(e.slT-=dt)<=0){e.slS=e.slS?-e.slS:Math.sign(dx)||1;e.slT=rr(.5,1.1);if(e.x<70)e.slS=1;if(e.x>W-70)e.slS=-1}v=e.slS*s*(e.st==='run'?.35:1)}else e.slS=0;
 e.sl+=(v-e.sl)*Math.min(1,dt*4);e.x=cl2(e.x+e.sl*dt,-60,W+60)}
/* Punkt: w 0 = Ren, 1 = Gegner */
function uebPunkt(w){const D=LEVELS[lvl].duell,u=UEB.d;if(!u||u.end||u.wait>0)return;u.p[w]++;eb=[];pb=[];const e=uebE();if(e){e.fin=1;leave(e);e.lv=-1}
 uebMsg(w?'PUNKT FÜR '+CH[D.w].n.toUpperCase():'PUNKT FÜR REN',u.p[0]+' : '+u.p[1]);snd(w?'moku':'rin');const q=D.sag[w?'er':'ren'];if(q[u.p[w]-1])radio(D.w,q[u.p[w]-1]);
 if(u.p[w]>=D.n)uebEnde();else u.wait=3.4}
function uebEnde(){const u=UEB.d;if(u.end)return;u.end=1;P.inv=99;const ok=u.p[0]>u.p[1];ev.push({t:3,f:()=>endMission(ok,ok?0:LEVELS[lvl].duell.why)})}
function upUeb(dt){for(const o of DEKO)upDeko(o,dt);DEKO=DEKO.filter(o=>!o.weg);if(!UEB)return;if(UEB.msg&&(UEB.msg.life-=dt)<=0)UEB.msg=null;const u=UEB.d;if(!u||u.end||st!=='play')return;
 if(u.wait>0){if((u.wait-=dt)<=0)uebRunde();return}
 u.z-=dt;const e=uebE();if(!e){uebRunde();return}uebSlip(e,dt);e.t=Math.min(e.t,20); // bleibt, bis die Runde entschieden ist
 if(u.z<20&&!u.w20){u.w20=1;radio('funk',LEVELS[lvl].duell.sprit)}
 if(u.z<=0){const a=e.hp/e.mhp,b=P.hp/P.hpm;if(u.p[0]===u.p[1])u.p[a<b?0:1]++;e.fin=1;leave(e);uebMsg('SPRIT ZU ENDE',u.p[0]+' : '+u.p[1]);uebEnde()}} // bei Gleichstand gewinnt, wer mehr vom anderen auf Film hat
/* ---- Schleppsack: weißer Stoffsack mit rotem Ring an einem langen Seil hinter einer orangen Schulmaschine ---- */
function upSack(e,dt){const s=e.o.s||1;e.x+=e.o.v*s*dt;e.y=e.o.y+Math.sin(e.t*1.1)*5;e.tx=e.x+s*150;e.ty2=e.o.y-6;
 for(const b of pb)if(b.pl&&!b.dead&&Math.abs(b.x-e.tx)<26&&Math.abs(b.y-e.ty2)<14){b.dead=1;hitFx(b.x,b.y,.4);if(!UEB.sg){UEB.sg=1;const q=LEVELS[lvl].duell.schlepp;radio(q[0],q[1])}}
 if(s>0?e.x>W+60:e.x<-60)e.dead=1}
function drawSack(e){const s=e.o.s||1,sl=S.a6m2k;if(e.tx==null)return;g.save();
 g.globalAlpha=.22;g.fillStyle='#000';g.beginPath();g.ellipse(e.x+16,e.y+26,17,4.5,0,0,TAU);g.fill();g.globalAlpha=1;
 g.strokeStyle='rgba(30,28,24,.7)';g.lineWidth=1;g.beginPath();g.moveTo(e.x+s*16,e.y);g.quadraticCurveTo(e.x+s*80,e.y+5,e.tx-s*22,e.ty2);g.stroke();
 g.translate(e.x,e.y);g.scale(s,1);const w=Math.sin(e.t*9)*1.6;g.beginPath();g.moveTo(17,-5);g.quadraticCurveTo(0,-7,-18,-4+w);g.lineTo(-18,4+w);g.quadraticCurveTo(0,7,17,5);g.closePath();g.fillStyle=e.hit>0?'#fff':'#cfc7b4';g.fill();
 g.fillStyle='#8c2f26';g.fillRect(6,-5.8,5,11.6);g.fillRect(-9,-5.6,5,11.2);g.fillStyle='rgba(40,34,26,.35)';g.fillRect(-18,1.5,35,3.2);
 const n=Math.min(26,UEB.sack);g.fillStyle='#29241d';for(let i=0;i<n;i++)g.fillRect(-15+(i*7.3)%29,-4+(i*3.7)%8,1.4,1.4);g.restore(); // Einschüsse bleiben sichtbar
 if(sl){const a=s>0?-Math.PI/2:Math.PI/2;rot(S.a6m2ks,e.tx+16,e.ty2+26,a,.22);rot(sl,e.tx,e.ty2,a);props3(sl,e.tx,e.ty2,a,1)}}
/* ---- Leben am Boden und in der Luft, ohne Einfluss auf das Spiel ---- */
const zPos=(o,q)=>{let i=0,r=q;const p=o.pts;while(i<p.length-2){const l=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);if(r<=l)break;r-=l;i++}const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])*r/l,H+TER.D-(a[1]+(b[1]-a[1])*r/l),Math.atan2(b[0]-a[0],b[1]-a[1])]};
function upDeko(o,dt){if(o.k==='zug'){o.q+=o.v*dt;const[x,y]=zPos(o,o.q);if((o.sm-=dt)<=0){o.sm=.13;o.rauch.push({x,d:H+TER.D-y,t:0,s:rr(-5,5)})}for(const r of o.rauch)r.t+=dt;while(o.rauch.length&&o.rauch[0].t>2.6)o.rauch.shift();if(y<-XT-60)o.weg=1}
 else{o.t+=dt;o.x+=o.vx*dt;o.y+=(o.vy+Math.sin(o.t*.9+o.x*.01)*4)*dt;if(o.vx>0?o.x>W+60:o.vx<0?o.x<-60:0)o.weg=1;if(o.y<-XT-90||o.y>H+XB+90)o.weg=1}}
function drawDeko(){for(const o of DEKO){if(o.k==='zug'){for(let i=o.n;i>=0;i--){const q=o.q-i*37;if(q<0)continue;const[x,y,a]=zPos(o,q);if(y>-XT-40&&y<H+XB+40)rot(i?S.zwag:S.zlok,x,y,a)}
   for(const r of o.rauch){const u=r.t/2.6,q=5+13*u;g.globalAlpha=.34*(1-u);g.drawImage(S.fm,r.x+r.s*u*3+14*u-q,H+TER.D-r.d-q,2*q,2*q)}g.globalAlpha=1}
  else{const s=S[o.k];if(!s)continue;const a=Math.atan2(o.vy,o.vx)-Math.PI/2;rot(S[o.k+'s'],o.x+9,o.y+14,a,.24,o.gs);rot(s,o.x,o.y,a,1,o.gs);props3(s,o.x,o.y,a,o.gs)}}}
S.zlok=spr(20,68,x=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(3,3,17,64);x.fillStyle='#1f1f1e';x.fillRect(2,0,14,66);x.fillStyle='#34332f';x.fillRect(4,2,10,34);x.fillStyle='#4a4740';x.fillRect(7,2,3,34);x.fillStyle='#0e0e0d';x.beginPath();x.arc(9,8,3,0,TAU);x.fill();x.fillStyle='#3d3a33';x.fillRect(2,36,14,10);x.fillStyle='#151412';x.fillRect(4,49,10,15)});S.zlok.k=2; // Tenderlok mit Kessel, Führerstand und Kohlenkasten
S.zwag=spr(20,72,x=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(3,3,17,68);x.fillStyle='#4b4640';x.fillRect(2,0,14,69);x.fillStyle='#5d574e';x.fillRect(4,0,6,69);x.fillStyle='#322f2b';for(let y=7;y<66;y+=13)x.fillRect(7,y,4,5);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(2,0,14,1.5);x.fillRect(2,67.5,14,1.5)});S.zwag.k=2; // Personenwagen, graues Dach mit Lüftern
/* ---- Drehbuch ---- */
Object.assign(MEV,{
 deko(o){for(let i=0;i<(o.n||1);i++)DEKO.push({k:o.k,x:o.x+(o.dx||0)*i,y:o.y+(o.dy||0)*i,vx:o.vx||0,vy:o.vy||0,gs:o.gs||.6,kond:o.kond,t:R()*6})},
 zug(o){const p=TER.L.zug;let q=0;for(let i=0;i<p.length-1;i++){const d=H+TER.D-(H+XB+60),l=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);if(p[i+1][1]>d){q+=l*cl2((d-p[i][1])/(p[i+1][1]-p[i][1]),0,1);break}q+=l}DEKO.push({k:'zug',pts:p,q,v:o.v||95,n:o.n||6,sm:0,rauch:[]})}, // kommt von unten ins Bild und überholt
 sack(o){spawn('sack',0,{o});const e=en[en.length-1];e.x=o.s>0?-210:W+210;e.y=o.y},
 kamera(){UEB.film=1;P.cf=0;pb=[];P.hp=P.hpm;for(const e of en)if(e.d.ai==='sack')e.dead=1;for(const a of al)if(a.schul){a.st='leave';a.vx=(a.x<W/2?-1:1)*rr(40,90);a.vy=-rr(110,150)}uebMsg('FILMKAMERA EIN','Waffen gesichert')},
 schulende(){for(const e of en)if(e.d.schul&&!e.fin){e.fin=1;leave(e)}for(const o of OBS)if(o.st==='aktiv')objSet(o.id,'fail')},
 nochmal(){if(!en.some(e=>e.d.schul&&!e.fin)){spawn('zsho',330);const e=en[en.length-1];e.y=-XT-50}}, // Shō gibt nicht auf
 duell(){const D=LEVELS[lvl].duell;UEB.d={r:0,p:[0,0],z:D.zeit,wait:0};uebRunde()},
});
/* ---- Anzeige ---- */
function uebHud(){const u=UEB.d,D=LEVELS[lvl].duell;if(u){const n=CH[D.w].n;T('Ren '+u.p[0]+' : '+u.p[1]+' '+n,14,50,14,u.p[0]>=u.p[1]?'#cfc6b4':'#d0a060');T('Sprit '+Math.max(0,Math.ceil(u.z))+' s',W-14,50,13,u.z<20?'#c45a4c':'#9a9a90','right')}
 else T(film()?'Schüler auf Film '+P.kills+'/4':'Schleppsack  ·  Treffer '+UEB.sack,14,50,13,'#cfc6b4')}
function uebMitte(){const m=UEB&&UEB.msg;if(!m||st!=='play'||banner>0)return;g.globalAlpha=Math.min(1,m.life*1.6);T(m.s,240,292,26,'#ece6da','center');if(m.t)T(m.t,240,320,17,'#c9a56a','center');g.globalAlpha=1}
/* Balken über dem Gegner: wie viel schon belichtet ist */
function drawFilm(e){if(e.fin||e.hp>=e.mhp||e.st==='out')return;const w=e.d.r*1.3;g.fillStyle='rgba(0,0,0,.45)';g.fillRect(e.x-w/2,e.y+e.d.r+5,w,3);g.fillStyle='#d8cfbd';g.fillRect(e.x-w/2,e.y+e.d.r+5,w*(1-e.hp/e.mhp),3)}
/* Blickrichtung der Kamera statt Leuchtspur: dünne, helle Striche */
function filmLine(b){const l=Math.hypot(b.vx,b.vy)||1,x=b.vx/l,y=b.vy/l;g.strokeStyle=b.pl?'rgba(226,220,204,.22)':'rgba(214,150,120,.5)';g.lineWidth=b.pl?1:1.6;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-x*16,b.y-y*16);g.stroke()}

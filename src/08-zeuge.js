/* ===== DER ZEUGE (Mission 8): Begleitschutz für Maschinen, die nicht zurückkehren sollen =====
   Level.zeuge = { dreh: Funkspruch beim Abdrehen, deck: was Ren sieht, leer: Spruch, wenn keiner mehr fliegt }, Level.still = nüchterne Nachbesprechung ohne Sieg.
   Bombenträger sind Verbündete mit d.last. Es wird nichts belohnt: Die Mission endet, wenn Ren umkehrt, um zu berichten, gleich wie viele noch flogen.
   Ablauf im Drehbuch: umkehr (einer meldet Motorschaden und fällt zurück) → umkheim (er dreht um) → flotte (Schiffe voraus) → abdrehen.
   Nach dem Abdrehen schweigen Rens Waffen, der Ton wird dumpf, das Bild wird vor dem Einschlag schwarz. Den Einschlag zeigt das Spiel nicht.
   ZG.ph: 0 Flug, 1 zusehen, 2 schwarz. Werte für die Geschichte: <base>_an = wie viele bis zu den Schiffen kamen. */
let ZG=null;
const zgInit=L=>{ZG=L.zeuge?{Z:L.zeuge,ph:0,t:0,q:0,sw:0,n:0,an:0,schwarz:null,los:[]}:null};
const lastFl=()=>al.filter(a=>a.d.last&&(a.st==='fly'||a.st==='burn')&&!a.um);
const lastAll=()=>al.filter(a=>a.d.last);
Object.assign(MEV,{
 /* Der Umkehrer: bis hierher unverwundbar, jetzt fällt er zurück und wirft die Bombe ab. Ob Ren bei ihm bleibt oder beim Verband, entscheidet der Spieler mit dem Steuer */
 umkehr(o){const a=al.find(a=>a.pid===o.id);if(!a||a.lost)return;a.inv=0;a.um=1;if(o.hp)a.hp=a.mhp=o.hp;a.strag=1;a.fx=a.fx<240?130:350;a.fy=H-150;objSet(o.id,'aktiv');
  for(const[t,w,s]of o.sag)ev.push({t,f:()=>{if(st==='play'&&!a.lost)radio(w,s)}});
  ev.push({t:3.4,f:()=>{if(a.lost)return;tx.push({x:a.x,y:a.y-34,s:'Bombe abgeworfen',c:'#9a9a90',life:1.8});const x=a.x,y=a.y;ev.push({t:.8,f:()=>splash(x,y+V*.5,1.3)})}})},
 umkheim(o){const a=al.find(a=>a.pid===o.id);if(!a||a.lost||!a.um)return;a.st='leave';a.heim=1;a.vx=a.x<240?-14:14;a.vy=95;objSet(o.id,'ok');if(o.sag)radio('ren',o.sag)},
 /* Schiffe laufen mit Fahrt voraus: sie kommen ins Bild und halten dort ihren Platz (halt = y auf dem Schirm) */
 flotte(o){for(const[ty,x,halt]of o.s){const d=EN[ty];en.push({ty,d,x,x0:x,y:-XT-d.wl-30,hp:999,mhp:999,armored:1,halt,t:0,fc:rr(2.5,4),ph:0,hit:0,rot:0,ta:Math.PI/2,dir:1,gs:1})}},
 abdrehen(){if(!ZG||ZG.ph)return;ZG.ph=1;ZG.t=0;P.halt=1;P.cf=0;P.inv=999;eb=[];pb=[];VT=46;for(const e of en){if(e.d.ai==='ftr')leave(e);e.fc=1e9}
  radio('funk',ZG.Z.dreh);const b=lastFl();ZG.an=b.length;ZG.los=b;const S0=en.filter(e=>e.d.deck),T0=S0[0];
  b.forEach((a,i)=>{a.st='letzt';a.lq=-3.4-i*2.7;a.inv=1;a.sx=a.x;a.sy=a.y;a.zi=T0;
   a.aus=i===b.length-1?'schwarz':i%2?'wasser':'flak'})}, // der Letzte: das Bild wird schwarz, bevor er ankommt
});
/* Letzter Anflug: beschleunigt auf das Schiff zu */
function upLetzt(a,dt){const T=a.zi,q=a.lq+=dt;
 if(q<0){a.rot=Math.PI;a.sx=a.x;a.sy=a.y;return}
 const u=Math.min(1,q/3.6),k=u*u,tx=(T?T.x:240)+(a.aus==='wasser'?64:a.aus==='flak'?-30:0),ty=(T?T.y:0)+(a.aus==='wasser'?70:20);
 const ox=a.x,oy=a.y;a.x=a.sx+(tx-a.sx)*k;a.y=a.sy+(ty-a.sy)*k;a.gs=1-.22*k;if(dt>0&&k>.004)a.rot=Math.atan2(a.y-oy,a.x-ox)-Math.PI/2;
 if((ZG.fk=(ZG.fk||0)-dt)<=0){ZG.fk=rr(.16,.3);flakBurst({x:a.x+rr(-60,60),y:a.y+rr(-60,50),fr:rr(18,28),d:0})}
 if(R()<dt*26&&T)for(const e of en)if(e.halt!=null&&R()<.6){const h=Math.atan2(a.y-e.y,a.x-e.x)+rr(-.09,.09),oy2=rr(-.6,.6)*e.d.wl;eb.push({x:e.x+rr(-1,1)*e.d.wr*.7,y:e.y+oy2,vx:Math.cos(h)*430,vy:Math.sin(h)*430,k:0,d:0,nh:.7})} // Leuchtspur der Schiffe
 if(a.aus==='flak'&&u>.62){a.st='fall';a.lost=1;a.vx=LZ?(a.x<240?-60:60):rr(-30,30);a.vy=-30;a.spin=rr(-.8,.8);hitFx(a.x,a.y,1.3)}
 else if(a.aus==='wasser'&&u>=1){a.st='gone';a.lost=1;splash(a.x,a.y,1.8);splash(a.x+12,a.y-14,1.2)}
 else if(a.aus==='schwarz'&&u>.66&&ZG.ph===1){ZG.ph=2;ZG.q=0}
 if(a.aus==='schwarz'&&u>=.97){a.st='gone';a.lost=1}}
function zgText(){const n=lastAll().length,h=lastAll().filter(a=>a.heim).length,z=['Null','Einer','Zwei','Drei','Vier','Fünf','Sechs'];return h?[z[n]+' gestartet.','Einer umgekehrt.',(z[n-h]||n-h)+' nicht zurück.']:[z[n]+' gestartet.','Keiner zurück.']}
function upZeuge(dt){if(!ZG||st!=='play'||P.dead>0)return;if(!ZG.ph)return;ZG.t+=dt;
 for(const e of en)if(e.d.ai==='ftr'&&e.t>20&&e.st==='out')e.dead=1;
 if(ZG.ph===1){if(ZG.t>5.2&&!ZG.d1){ZG.d1=1;radio('ren',ZG.an?ZG.Z.deck:ZG.Z.leer)}if(!ZG.an&&ZG.t>10){ZG.ph=2;ZG.q=0;ZG.still=1}}
 else{const q=ZG.q+=dt;ZG.sw=Math.min(1,q/.75);if(q>1.5&&!ZG.knall){ZG.knall=1;eb=[];RAD=null;ZG.zeilen=zgText();if(!ZG.still)snd('blast',{far:.7,v:.5})}
  if(q>9){const b=LEVELS[lvl].base||LEVELS[lvl].id,an=ZG.an;endMission(1);if(RES){RES.f={[b+'_an']:an};RES.zg=[lastAll().length,lastAll().filter(a=>a.heim).length]}}}}
/* Auf dem Flugdeck: abgestellte Maschinen und Männer, die laufen */
const DECKM=Array.from({length:17},(_,i)=>[((i*37)%36-18),(i*61)%200-100,(i*0.618)%1]);
function zgDeck(){if(!ZG)return;for(const e of en){if(!e.d.deck)continue;const s=S.fm2;if(s)for(const[x,y]of[[-12,96],[11,104],[-10,122],[12,130]])rot(s,e.x+x,e.y+y,Math.PI,1,.34);
 const los=stumm(),t=lt*(los?1:.35);for(const[x,y,q]of DECKM){const X=e.x+x+Math.sin(t*(1.1+q)+q*9)*(los?9:3),Y=e.y+y+Math.cos(t*(.8+q*.7)+q*17)*(los?26:6);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X+.8,Y+1.2,2,2.4);g.fillStyle=q<.3?'#b9b2a0':q<.6?'#6f7f92':'#8d7a5c';g.fillRect(X-1,Y-1,2.1,2.1)}}}
/* Schwarz: nur noch drei Sätze */
function zgDunkel(){const Q=ZG&&ZG.sw?ZG:LZ&&LZ.sw?LZ:SI&&SI.sw?SI:KO&&KO.sw?KO:KE&&KE.sw?KE:null;if(!Q||st!=='play')return false;full(`rgba(6,6,7,${Q.sw})`);if(Q.zeilen)Q.zeilen.forEach((s,i)=>{const a=cl2(((Q.kq??Q.q)-2.6-i*(Q.dz||1.5))/.8,0,1);if(a>0){g.globalAlpha=a;g.font=`italic ${Q.fs||21}px Georgia,serif`;g.textAlign='center';g.fillStyle=s.includes('··')?'#6a6a64':'#d6cdb8';g.fillText(s,240,(Q.y0||360)+i*(Q.dy||42))}});g.globalAlpha=1;return Q.sw>.4}

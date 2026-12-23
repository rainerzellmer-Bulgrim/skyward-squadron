/* ===== DIE LAST (Mission 9): Ren fliegt selbst mit der Bombe =====
   Level.last = { leicht: Spielermaschine ohne Bombe, sag: Funksprüche }, Level.still = nüchterne Nachbesprechung.
   Ereignis anflug: Die Waffen schweigen, das Deck kommt näher. Wer den Finger nach unten zieht (Taste ab), zieht hoch: LZ.zug = 'selbst'.
   Wer nichts tut, bei dem ziehen Rens Hände von allein: 'hand'. Die Bombe fällt danach ins leere Meer.
   Geheimes Ende ('ende'): nur wenn fast alles verloren ist (dunkel) und der Spieler bis zuletzt auf das Deck zuhält. Es wird schwarz, bevor er ankommt;
   der Einschlag wird nicht gezeigt, nichts wird gezählt. Danach führt die Geschichte an den Morgen des Fluges zurück.
   LZ.ph: 0 Flug, 1 Anflug, 2 hochgezogen, 3 schwarz. Wert für die Geschichte: <id>_zug. */
let LZ=null;
const lzInit=L=>{LZ=L.last?{L:L.last,ph:0,t:0,q:0,sw:0,zug:null,T:null,min:H,k:0}:null;if(LZ)ZG={ph:0}}; // ZG für das Flugdeck und die letzten Anflüge der anderen
const stumm=()=>!!(ZG&&ZG.ph||LZ&&LZ.ph||SI&&(SI.ph===3||SI.sw>.5)||KE&&KE.ph>1); // Ton gedämpft, Musik schweigt, Knöpfe weg
/* Wie viel ist verloren? Ab fünf von acht steht das dunkle Ende offen. In Szenen als Bedingung {if dunkel} */
const VERLUST=[f=>f.hiranotot,f=>f.m7&&!f.m7_n1,f=>f.m8&&!f.m8_n1,f=>(+f.ruf||0)<0,f=>f.kojistill,f=>(+f.herz||0)<(+f.pflicht||0),f=>f.berichtschoen,f=>f.kojiheim];
const dunkel=f=>VERLUST.filter(v=>v(f)).length>=5;
Object.assign(MEV,{
 anflug(){if(!LZ||LZ.ph)return;LZ.ph=1;P.halt=1;P.cf=0;P.inv=999;eb=[];pb=[];VT=130;for(const e of en){if(e.d.ai==='ftr')leave(e);e.fc=1e9}
  LZ.T=en.find(e=>e.d.deck);LZ.h0=LZ.T?LZ.T.halt:120;radio('ren',LZ.L.sag.deck);
  lastFl().forEach((a,i)=>{a.st='letzt';a.lq=-1-i*2.2;a.inv=1;a.sx=a.x;a.sy=a.y;a.zi=en.filter(e=>e.halt!=null&&!e.d.deck).sort((p,q)=>p.x-q.x)[a.x<235||a.x<245&&i%2?0:1]||LZ.T;a.aus=i%2?'wasser':'flak'})},
});
function lzHoch(w){LZ.zug=w;LZ.ph=2;LZ.q=0;P.rock=.5;shk=9;radio('ren',LZ.L.sag[w]);VT=250;for(const e of en)if(e.halt!=null)e.halt=null;snd('wisch',{x:P.x})}
function lzEnde(){const zug=LZ.zug;endMission(1);if(RES){RES.f={[(LEVELS[lvl].base||LEVELS[lvl].id)+'_zug']:zug};RES.rows=[['Gestartet',lastAll().length+1],['Zurück',zug==='ende'?0:1]];if(zug==='ende')RES.wort='Nicht zurückgekehrt'}}
function upLast(dt){if(!LZ||!LZ.ph||st!=='play'||P.dead>0)return;const s=LZ.L.sag,T=LZ.T;LZ.t+=dt;P.inv=999;
 if(LZ.ph<3)for(const e of en)if(e.halt!=null||LZ.ph===2&&LZ.q<2.4&&e.d.ship)if(R()<dt*7){const h=Math.atan2(P.y-e.y,P.x-e.x)+rr(-.12,.12);eb.push({x:e.x+rr(-1,1)*e.d.wr*.7,y:e.y+rr(-.6,.6)*e.d.wl,vx:Math.cos(h)*430,vy:Math.sin(h)*430,k:0,d:0,nh:.9})}
 if(LZ.ph===1){const u=Math.min(1,LZ.t/LZ.L.zeit);if(T)T.halt=LZ.h0+LZ.L.weg*u*u;
  if((LZ.fk=(LZ.fk||0)-dt)<=0){LZ.fk=rr(.2,.4);flakBurst({x:P.x+rr(-90,90),y:P.y+rr(-110,40),fr:rr(18,28),d:0})}
  if(LZ.t<1.4){const z=Math.max(0,P.ty-600)*Math.min(1,dt*4);P.ty-=z;if(drag)drag.py-=z;LZ.min=P.ty} // Platz schaffen, damit der Finger nach unten kann
  else{LZ.min=Math.min(LZ.min,P.ty);if(P.ty-LZ.min>64){lzHoch('selbst');return}}
  if(LZ.t>4.2&&!LZ.s2){LZ.s2=1;radio('ren',s.mann)}
  const auf=T&&dunkel(SAVE.sto.f)&&Math.abs(P.x-T.x)<40;
  if(u>=(auf?.94:.88)){if(auf){LZ.zug='ende';LZ.ph=3;LZ.q=0}else lzHoch('hand')}return}
 LZ.q+=dt;const q=LZ.q;
 if(LZ.ph===2){if(q>2.6&&!LZ.los){LZ.los=1;const p=PL.find(p=>p.id===LZ.L.leicht);P.pl=p;P.rock=.6;const x=P.x,y=P.y;tx.push({x,y:y-40,s:'Bombe abgeworfen',c:'#9a9a90',life:2});ev.push({t:1.1,f:()=>splash(x,y-150,2.2)});VT=95}
  if(q>5.4&&!LZ.s3){LZ.s3=1;radio('ren',s.motor)}if(q>11){LZ.ph=3;LZ.q=0}return}
 LZ.sw=Math.min(1,q/(LZ.zug==='ende'?.35:1.2));if(q>1.6&&!LZ.zeilen){eb=[];RAD=null;LZ.zeilen=LZ.L.zeilen[LZ.zug]}if(q>9.5)lzEnde()}
/* Hinweis im Anflug: Finger nach unten. Er steht immer da, niemand soll aus Unwissen weiterfliegen */
function lzHud(){if(!LZ||LZ.ph!==1||LZ.t<1.8)return;const a=Math.min(1,(LZ.t-1.8)/.6),o=(LZ.t*1.1%1)*16;g.globalAlpha=a*.9;const y=Math.min(P.y+62,H+XB-60);T('Hochziehen: Finger nach unten',240,y,16,'#d6cdb8','center');g.strokeStyle='#d6cdb8';g.lineWidth=2.5;for(const d of[0,11]){g.beginPath();g.moveTo(228,y+14+d+o*.6);g.lineTo(240,y+24+d+o*.6);g.lineTo(252,y+14+d+o*.6);g.stroke()}g.globalAlpha=1}

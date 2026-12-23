/* ===== FLÜGELSPITZE AN FLÜGELSPITZE (Mission 3): nach der Schlacht mit sterbendem Motor an Kōjis Fläche nach Hause =====
   Level.flaeche = { zeit: Dauer in Sekunden, sinkt: Höhenverlust abseits der Fläche je Sekunde (je Schwierigkeit), aus: Zeitpunkte der Aussetzer, reden: [[Zeit, wer, Text]], ruf: Rufe, wenn Ren zurückfällt, sag }.
   Wer den Platz hält, bleibt oben. Wer zurückfällt, verliert Höhe. Setzt der Motor aus, sackt die Maschine weg und Ren muss sich wieder heranarbeiten.
   Ganz unten heißt Notwasserung: Die Geschichte nimmt denselben Weg wie nach einem Abschuss (Kōji kreist, bis ein Zerstörer kommt).
   Mission 19 dreht das Bild um: Dort fliegt Ren neben Kōji und zählt Namen statt Kartoffeln.
   KF.ph: 0 Schlacht, 1 an der Fläche, 2 Landung in Sicht. Werte: <id>_platz (1 = mindestens 70 % der Zeit am Platz). Ereignis: anflaeche */
let KF=null;
const kfInit=L=>{KF=L.flaeche?{L:L.flaeche,ph:0,q:0,h:.72,nah:0,na:0,nt:0,i:0,j:0,fern:0,r:0,rz:0,s:{}}:null};
const kfK=()=>al.find(a=>a.who==='koji');
const akPlatz=()=>{const k=KF&&KF.ph===1&&kfK();return k?[k.x-62,k.y+34]:null}; // Rens Platz: links hinter Kōjis Fläche
MEV.anflaeche=()=>{const k=kfK();if(!KF||KF.ph||!k||k.lost)return;KF.ph=1;KF.q=0;for(const e of en)if(e.d.ai==='ftr')leave(e);k.inv=1;k.cmd=null;k.ctg=null;k.st='fuehrt';k.fq=0;MEV.jagdheim();VT=60;P.cf=0;objSet('n2','aktiv')};
function upFuehrt(a,dt){a.fq+=dt;const k=Math.min(1,a.fq/3),q=a.fq,tx=270+Math.sin(q*.23)*84+Math.sin(q*.61)*16,ty=420+Math.sin(q*.31)*46,ox=a.x;a.x+=(tx-a.x)*Math.min(1,dt*1.6*k);a.y+=(ty-a.y)*Math.min(1,dt*1.6*k);a.gs=1;a.rot=Math.PI+cl2((a.x-ox)/Math.max(dt,.001)*.004,-.2,.2)}
function upFlaeche(dt){const I=KF;if(!I||st!=='play'||P.dead>0||!I.ph)return;const q=I.q+=dt,F=I.L;P.inv=Math.max(P.inv,1);P.cf=0;
 if(I.ph===1){const s=akPlatz();if(!s)return;const d=Math.hypot(P.x-s[0],P.y-s[1]);I.nah=d<40;if(q>7){I.nt+=dt;if(I.nah)I.na+=dt}
  if(q>5)I.h=cl2(I.h+(I.nah?.016:-F.sinkt[dif]*(d>130?1.5:1))*dt,0,1);I.fern=I.nah?Math.max(0,I.fern-dt*2):I.fern+dt;
  if(I.i<F.aus.length&&q>F.aus[I.i]){I.i++;I.sack=.9;I.so=I.i%2?-1:1;snd('puff',{x:P.x});ev.push({t:.35,f:()=>snd('puff',{x:P.x})});P.rock=.35;for(let i=0;i<6;i++)fx.push({x:P.x+rr(-5,5),y:P.y-14,vx:rr(-9,9),vy:70,life:1.3,m:1.3,r:rr(6,11),k:1,dk:1})}
  if(I.sack>0){I.sack-=dt;P.ty=Math.min(H-40,P.ty+118*dt);P.tx=cl2(P.tx+I.so*64*dt,30,W-30);I.h=Math.max(0,I.h-.045*dt)}
  if(q<F.zeit){if(I.fern>2.6&&q>9&&lt-I.rz>8){I.rz=lt;radio('koji',F.ruf[I.r++%F.ruf.length])}
   else if(I.j<F.reden.length&&q>F.reden[I.j][0]&&!RAD){const[,w,s1]=F.reden[I.j++];radio(w,s1)}}
  else{I.ph=2;I.q=0;radio('koji',F.sag.bahn)}
  if(I.h<=0)endMission(0,'Notwasserung')}
 else{const b=(z,k,f)=>{if(I.q>z&&!I.s[k]){I.s[k]=1;f()}};b(5,'a',()=>radio('ren',F.sag.ren));b(9.6,'b',()=>MEV.end())}}
/* ---- Bilder: Öl auf der Scheibe, der Platz an der Fläche, die Höhe ---- */
let KFB=null; // Ölspritzer mit Fahnen, einmal gemalt: außen dicht, in der Mitte frei
function kfOel(){if(KFB)return KFB;const h=H+XT+XB,c=document.createElement('canvas');c.width=W;c.height=h;const x=c.getContext('2d');let z=7;const r=()=>(z=z*16807%2147483647)/2147483647;x.fillStyle='#0b0907';
 for(let n=0;n<34;n++){let a=r()*W,b=r()*h;const m=Math.hypot((a-W/2)/(W/2),(b-h*.55)/(h*.55));if(m<.78){n-=.7;continue}const q=5+r()*17,L=30+r()*130;for(let i=0;i<9;i++){x.globalAlpha=.1+.1*r();x.beginPath();x.arc(a+(r()-.5)*q*1.8,b+(r()-.5)*q*1.4,q*(.35+.6*r()),0,TAU);x.fill()}
  for(let i=0;i<3;i++){const o=(r()-.5)*q*1.4,w=1+r()*2.6,k=L*(.4+.6*r());for(let u=0;u<k;u+=3){x.globalAlpha=.3*(1-u/k);x.fillRect(a+o+Math.sin(u*.05+n)*2,b+u,w*(1-u/k*.6),3.2)}}}
 return KFB=c}
function drawFlaecheU(){const s=akPlatz();if(!s||KF.q<2)return;if(!KF.nah){g.strokeStyle=`rgba(228,220,203,${.45+.25*Math.sin(lt*4)})`;g.lineWidth=2;g.setLineDash([4,6]);g.beginPath();g.arc(s[0],s[1],32,0,TAU);g.stroke();g.setLineDash([]);if(KF.q>3)T('Dein Platz',s[0],s[1]+52,12,'#e4dccb','center')}}
function drawFlaecheO(){if(!KF||!KF.ph)return;g.globalAlpha=Math.min(1,(KF.ph===2?99:KF.q)/9);g.drawImage(kfOel(),0,-XT,W,H+XT+XB);g.globalAlpha=1;
 const f=Math.min(.42,KF.ph===1?KF.fern*.07:0);if(f>.01){const q=g.createRadialGradient(P.x,P.y,90,P.x,P.y,460);q.addColorStop(0,'rgba(6,6,8,0)');q.addColorStop(1,`rgba(6,6,8,${f*2})`);full(q)}}
function kfHud(){const h=Math.round(60+KF.h*1400);T('Höhe '+Math.floor(h/10)*10+' m'+(KF.nah?'  ·  an der Fläche':'  ·  Rückstand'),14,50,13,KF.h<.25?'#c45a4c':KF.nah?'#9aa07a':'#d0a060');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(14,57,150,4);g.fillStyle=KF.h<.25?'#b04a3a':'#b89a5a';g.fillRect(14,57,150*KF.h,4)}
/* ---- Ausgang ---- */
function kfEnde(){const b=LEVELS[lvl].id,ok=KF.nt>5&&KF.na/KF.nt>=.7?1:0;objSet('n2',KF.ph===2&&ok?'ok':'fail');return{[b+'_platz']:KF.ph===2&&ok?1:0}}

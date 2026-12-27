/* ===== AUSWAHL DER KAMPAGNE: das erste Bild nach dem Start =====
   Oben der rote Himmel von Akanezora, unten das Plakat von Bleihimmel, dazwischen die Risskante. Wer eine Hälfte antippt, dem gehört
   danach das ganze Bild: Die Kante fährt nach unten (Titel von Akanezora) oder nach oben (Menü von Bleihimmel), auf dem Rückweg andersherum.
   WA.q ist die Lage: -1 ganz Akanezora, 0 Auswahl, 1 ganz Bleihimmel; WA.z das Ziel, WA.s die Hälfte unter den Pfeiltasten.
   Der Kern der zweiten Kampagne kommt hier schon im Hintergrund, denn er druckt das Plakat. Fehlt er, steht dort nur der Name. */
const WA={q:0,z:0,s:0,vor:0,sag:''},WAM=404;
/* Risskante: x, y des Papierrands und y der Druckfläche, einmal gewürfelt, immer gleich */
const WAK=(()=>{let z=77,d=0,b=6;const r=()=>(z=z*16807%2147483647)/2147483647,o=[];for(let x=-12;x<=492;x+=6){d=cl2(d+(r()-.5)*9,-10,10);b=cl2(b+(r()-.5)*5,3,13);const y=(240-x)*.055+d;o.push([x,y,y+b])}return o})();
const waZug=(k,E)=>{k.beginPath();k.moveTo(-12,E+WAK[0][2]);for(const p of WAK)k.lineTo(p[0],E+p[2]);k.lineTo(492,H+XB+80);k.lineTo(-12,H+XB+80);k.closePath()};
/* Papierrand mit Schatten, einmal vorgerechnet: Weichzeichnen in jedem Bild wäre für alte Handys zu viel */
const WAR=spr(504*DPR,110*DPR,k=>{k.scale(DPR,DPR);k.translate(12,50);k.beginPath();k.moveTo(-12,WAK[0][1]);for(const p of WAK)k.lineTo(p[0],p[1]);k.lineTo(492,50);k.lineTo(-12,50);k.closePath();k.shadowColor='rgba(0,0,0,.75)';k.shadowBlur=16*DPR;k.shadowOffsetY=-3*DPR;k.fillStyle='#e4dac4';k.fill()});
const waKern=()=>typeof K2!=='undefined'&&K2L.kern&&K2.buehne;
function wahlVor(){if(WA.vor)return;WA.vor=1;k2Skript('kern').then(()=>K2.buehne.vor()).then(()=>{WA.sag=K2.buehne.stand()}).catch(()=>{WA.vor=0;WA.aus=1})}
/* von einem Titel zurück in die Auswahl */
function wahlAuf(q){WA.q=q;WA.z=0;st='wahl';if(waKern())WA.sag=K2.buehne.stand()}
function wahlNimm(i){if(WA.z||Math.abs(WA.q)>.4||K2S==='lädt')return;snd('klack');WA.s=0;if(i<0)WA.z=-1;else k2Auf()}
function wahlTap(x,y){wahlNimm(y<WAM?-1:1)}
function wahlTaste(c){if(c==='ArrowUp'||c==='ArrowDown'){WA.s=c==='ArrowUp'?-1:1;snd('tok',{v:.5})}else if(c==='Enter'||c==='Space')wahlNimm(WA.s||-1)}
/* Wo die Geschichte von Ren steht */
function akStand(){const S0=SAVE.sto;if(!S0.at)return'Ren Takigawa, 19 Missionen';if(endeZu())return'Zu Ende erzählt';const m=S0.at.startsWith('m:')?S0.at.slice(2):(S0.log.filter(e=>e.m).pop()||{}).m,L=LEVELS.find(l=>l.id===m);return L?'Zuletzt: '+L.name:'Ren Takigawa, begonnen'}
const mx2=(a,b,t)=>a+(b-a)*t;
/* Titelbild von Akanezora: t = 0 in der oberen Hälfte der Auswahl, 1 als eigener Titel */
function akBild(t){akane();T('茜空',240,mx2(92,150,t),mx2(30,40,t),'#c4523e','center');T('AKANEZORA',240,mx2(148,215,t),mx2(50,56,t),'#e8e2d4','center');T('Roter Himmel',240,mx2(177,252,t),mx2(18,20,t),'#b89a5a','center');T('Pazifik 1943 – 1945',240,mx2(199,300,t),mx2(14,15,t),'#9a9a90','center');
 if(S.a6m2){const y=mx2(262,420,t),s=mx2(60,76,t);g.globalAlpha=.25;g.drawImage(S.a6m2s,240-s+22,y-s+34,s*2,s*2);g.globalAlpha=.95;g.drawImage(S.a6m2,240-s,y-s,s*2,s*2);g.globalAlpha=1}}
/* Knöpfe des Titels, a = Deckkraft */
function akKnopf(a=1){const at=SAVE.sto.at;g.globalAlpha=a;btn(90,560,300,56,endeZu()?'KAMPAGNE BEENDET':at?'FORTSETZEN':'KAMPAGNE BEGINNEN');btn(90,632,300,56,'LOGBUCH',1,'#7a7870');btn(90,700,300,42,'ANDERE KAMPAGNE',1,'#7a7870');
 T('Ziehen oder Pfeiltasten · Kanonen: Knopf oder Leertaste',240,766,12,'#8a8a82','center');T('Die Ereignisse sind historisch, die Hauptfiguren erfunden.',240,784,12,'#6a6a64','center');g.globalAlpha=1}
function wahlR(dt){wahlVor();const N=XT+H+XB;if(WA.q!==WA.z){const v=dt/.55;WA.q=WA.z>WA.q?Math.min(WA.z,WA.q+v):Math.max(WA.z,WA.q-v)}
 const q=WA.q,e=(1-Math.cos(Math.PI*Math.min(1,Math.abs(q))))/2,E=q<0?mx2(WAM,H+XB+60,e):mx2(WAM,-XT-60,e),kn=Math.max(0,1-Math.abs(q)*4);
 if(E>-XT-40){akBild(q<0?e:0);vigR();if(q<0)akKnopf(cl2(e*3-2,0,1));if(kn){g.globalAlpha=kn;g.fillStyle='rgba(14,10,9,.55)';g.fillRect(112,326,256,48);btn(112,326,256,48,'');T('SPIELEN',240,347,16,'#ece6da','center');T(akStand(),240,365,12,'#b8a888','center');if(WA.s<0)waRahmen(326);g.globalAlpha=1}}
 if(E<H+XB+40){const B0=waKern()&&K2.buehne.B.titel,oy=q>0?Math.max(-XT,E-26):E-26,s=q>0?mx2(1,1+XT/H,e):1;
  g.drawImage(WAR,-12,E-50,504,110);g.save();waZug(g,E);g.clip();g.fillStyle=B0?'#5a6265':'#cfc8b6';g.fillRect(0,-XT,W,N);
  if(B0){B0.druck();B0.zeig(g,W*(1-s)/2,oy,W*s)}else if(WA.aus)T('BLEIHIMMEL',240,520,56,'#e8e2d4','center');
  if(q>0){g.globalAlpha=e;const d=g.createLinearGradient(0,470,0,640);d.addColorStop(0,'rgba(20,24,26,0)');d.addColorStop(1,'rgba(20,24,26,.9)');g.fillStyle=d;g.fillRect(0,470,W,H+XB-470);g.globalAlpha=1}
  if(kn){g.globalAlpha=kn;const d=g.createLinearGradient(0,660,0,760);d.addColorStop(0,'rgba(20,24,26,0)');d.addColorStop(1,'rgba(20,24,26,.88)');g.fillStyle=d;g.fillRect(0,660,W,H+XB-660);
   g.fillStyle='rgba(30,27,23,.95)';g.strokeStyle='rgba(236,228,207,.55)';g.lineWidth=1.2;g.beginPath();g.roundRect(112,728,256,48,4);g.fill();g.stroke();g.textAlign='center';g.fillStyle='#ece4cf';g.font='800 18px "K2 Jost",system-ui,sans-serif';g.fillText(K2S==='lädt'?'WIRD GELADEN …':K2S==='fehlt'?'NICHT GEFUNDEN':'SPIELEN',240,750);
   g.fillStyle='#b8a888';g.font='400 14px "K2 Jost",system-ui,sans-serif';g.fillText(K2S==='fehlt'?'Antippen für einen neuen Versuch':WA.sag||'Hannes Wieland, Akt I bis VIII spielbar',240,768);if(WA.s>0)waRahmen(728);g.globalAlpha=1}
  g.restore()}
 if(WA.z&&WA.q===WA.z)st=WA.z<0?'title':'k2'}
const waRahmen=y=>{g.strokeStyle='#ece4cf';g.lineWidth=2;g.beginPath();g.roundRect(107,y-5,266,58,7);g.stroke()};

/* ===== ÜBER DEN WOLKEN: Kondensstreifen, Stoß durch die Wolkendecke, das Duell bis zur letzten Patrone ===== */
/* Kondensstreifen (Level mit kond:1): in großer Höhe ziehen die Jäger weiße Streifen, auf Fotos vom 19. Juni 1944 ist der Himmel über der Task Force 58 voll davon.
   Jede Maschine merkt sich ihre letzten Punkte; sie bleiben in der Luft stehen und laufen mit dem Fahrtwind nach unten. Bomber fliegen tiefer und ziehen keine. */
const KONDT=1.5;
function kondAn(o,an,dt,vis){const k=o.kt||(o.kt=[]),v=(V+70)*dt;for(const p of k){p.y+=v;p.a+=dt}while(k.length&&k[0].a>KONDT)k.shift();
 if(!an||!vis){return}const l=k[k.length-1];if(l&&Math.hypot(l.x-o.x,l.y-o.y)>90)k.length=0;if((o.kc=(o.kc||0)-dt)<=0){o.kc=.075;k.push({x:o.x,y:o.y,a:0})}}
function upKond(dt){if(!LEVELS[lvl].kond)return;kondAn(P,P.dead<=0,dt,1);for(const a of al)if(a.jagd||a.wing||a.kond)kondAn(a,flying(a),dt,1);for(const e of en)if(e.d.ai==='ftr')kondAn(e,e.st!=='out',dt,e.x>-100);for(const o of DEKO)if(o.kond)kondAn(o,1,dt,1)}
function kondZ(k){const n=k.length;if(n<4)return;for(let b=0;b<3;b++){const i0=Math.floor((n-2)*b/3),i1=Math.floor((n-2)*(b+1)/3);g.globalAlpha=.1+.13*b;g.lineWidth=8-2.4*b;g.beginPath();g.moveTo(i0?(k[i0].x+k[i0-1].x)/2:k[0].x,i0?(k[i0].y+k[i0-1].y)/2:k[0].y);for(let i=i0+1;i<=i1;i++)g.quadraticCurveTo(k[i-1].x,k[i-1].y,(k[i].x+k[i-1].x)/2,(k[i].y+k[i-1].y)/2);g.stroke()}} // alt: breit und dünn, frisch: schmal und dicht
function drawKond(){if(!LEVELS[lvl].kond)return;g.strokeStyle='#eef1f3';g.lineCap='butt';g.lineJoin='round';for(const l of[al,en,DEKO])for(const o of l)if(o.kt)kondZ(o.kt);if(P.kt)kondZ(P.kt);g.globalAlpha=1}
/* Was durch die Wolkendecke fällt, verschwindet: nur ein paar Fetzen wirbeln auf */
function wolkeAuf(x,y,s){for(let i=0;i<7;i++)fx.push({x:x+rr(-9,9)*s,y:y+rr(-9,9)*s,vx:rr(-14,14),vy:V+rr(-10,10),life:rr(.8,1.5),m:1.5,r:rr(9,17)*s,k:1,wt:1})}
/* Bomber stoßen durch die Wolken auf ihr Ziel hinunter (st 'tauch'): gerettet bis hierher, sie zählen für den Auftrag */
function upTauch(a,dt){a.tq=(a.tq||0)+dt;if(a.tq<0)return;a.y-=(40+a.tq*22)*dt;a.gs=Math.max(.42,a.gs-dt*.16);a.rot=Math.PI;if(a.gs<=.44){a.st='gone';wolkeAuf(a.x,a.y,.7)}}
Object.assign(MEV,{
 stoss(){let i=0;for(const a of al)if(a.d.bom&&(a.st==='fly'||a.st==='burn')){a.st='tauch';a.tq=-.45*i++}for(const o of OBS)if(o.kind==='protect'&&o.st==='aktiv')objFinish()},
 /* eine weitere Staffel schließt von hinten auf und füllt die Lücken im Verband */
 staffel(o){const frei=o.pos.filter(([x,y])=>!al.some(a=>a.d.bom&&!a.lost&&Math.hypot(a.fx-x,a.fy-y)<40)).slice(0,o.n);for(const a of makeAllies({allies:frei.map(([x,y])=>({k:o.k,x,y}))})){a.i=al.length;al.push(a)}},
 wmheim(){const a=al.find(isWm);if(a){ZWK=a.kills;a.wing=0;a.st='tauch';a.tq=0}}, // der Rottenflieger geht mit den Bombern hinunter
 zwei(){const Z=LEVELS[lvl].zwei;eb=[];for(const e of en)if(e.d.ai==='ftr'&&e.st!=='out')leave(e);else if(e.d.ai==='ftr')e.dead=1;spawn(Z.ty,P.x<240?330:150);const e=en[en.length-1];e.y=-XT-60;e.app='high';e.gs=1.2;e.hd=Math.PI/2;e.role='bind';e.tg=null;e.zw=1;e.mun=Z.mun[dif];e.left=99;ZW={e,t:0,end:0,q:0};P.hp=Math.max(P.hp,P.hpm*.45);if(Z.sag)radio('ren',Z.sag)},
});
/* ---- Duell (Level.zwei): ty Gegner, mun Feuerstöße je Schwierigkeit, zeit längste Dauer, sag Funkspruch zu Beginn, ende Sprüche je Ausgang, gruss letzter Satz ----
   Keiner von beiden kann fallen. Es endet, wenn einem die Munition ausgeht oder einer am Ende ist:
   ren = er ist leer, schwer getroffen oder die Zeit ist um, Ren hat noch Patronen und schießt nicht; er = Ren ist wehrlos, der andere verschont ihn; leer = beide sind leer.
   Der Ausgang steht danach als Wert (Level.zwei.wert) in der Geschichte. */
let ZW=null,ZWK=null; // ZWK: Abschüsse des Rottenfliegers, bevor er mit den Bombern ging
function zweiEnde(){if(!ZW||ZW.end)return;const e=ZW.e,Z=LEVELS[lvl].zwei,ren=P.mg>60||P.ca>4;eb=[];pb=[];P.cf=0;P.halt=1;P.inv=99;P.slow=0;ZW.end=1;ZW.q=0;
 ZW.aus=P.hp<=1?'er':ren?'ren':e.mun>0&&e.hp>e.mhp*.21?'er':'leer';e.st='gruss';e.rl=0;e.tgO=null;e.sx=P.x<240?1:-1;radio('ren',Z.ende[ZW.aus])}
function upZwei(dt){if(!ZW||st!=='play')return;const e=ZW.e,Z=LEVELS[lvl].zwei;ZW.t+=dt;
 if(!ZW.end){uebSlip(e,dt);e.t=Math.min(e.t,20);e.left=99;if(ZW.t>4&&(e.mun<=0||P.mg<=0&&P.ca<=0||e.hp<=e.mhp*.21||ZW.t>Z.zeit))zweiEnde();return}
 const q=ZW.q+=dt;if(q>4.4&&ZW.end<2){ZW.end=2;radio('ren',Z.gruss)}if(q>9.6&&ZW.end<3){ZW.end=3}if(q>12&&ZW.end<4){ZW.end=4;RES=null;MEV.end();if(RES)RES.f={[Z.wert]:ZW.aus}}}
/* Er kommt längsseits, wackelt mit den Flügeln, zieht dann hoch und dreht ab */
function upGruss(e,dt){const ab=ZW.end>=3,tx=ab?P.x+e.sx*420:P.x+e.sx*92,ty=ab?-XT-200:P.y-14,k=Math.min(1,dt*(ab?.9:1.5));e.x+=(tx-e.x)*k;e.y+=(ty-e.y)*k;let d=-Math.PI/2+(ab?e.sx*.75:0)-e.hd;d=Math.atan2(Math.sin(d),Math.cos(d));e.hd+=d*Math.min(1,dt*2.4);e.rot=e.hd-Math.PI/2;e.vx=e.vy=0;e.gs+=((ab?1.25:1)-e.gs)*Math.min(1,dt*1.5);e.rl=ZW.end===2&&ZW.q<7?Math.sin(ZW.q*7)*.75:0}
function drawZwei(){if(!ZW||ZW.end>=4)return;const e=ZW.e;if(!onScr(e,-10)||e.st==='out')return;T(LEVELS[lvl].zwei.nr,e.x,e.y+e.d.r+18,13,'#d8cfbd','center')}

/* ===== SPRITES (alles prozedural gezeichnet) ===== */
const S={};
function planeArt(x,o){
 const half=f=>{for(const s of[1,-1]){x.save();x.scale(s,1);f();x.restore()}};
 x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=1.3;
 half(()=>{
  x.fillStyle=lg(x,0,0,32,0,0,o.w,1,o.w2);x.beginPath();x.moveTo(2,-8);x.lineTo(31,1);x.quadraticCurveTo(34,6,30,11);x.lineTo(2,10);x.closePath();x.fill();x.stroke();
  x.fillStyle=o.k;x.beginPath();x.moveTo(27,0);x.lineTo(31,1);x.quadraticCurveTo(34,6,30,11);x.lineTo(26,10.5);x.closePath();x.fill();
  x.fillStyle=lg(x,0,0,14,0,0,o.w,1,o.w2);x.beginPath();x.moveTo(2,21);x.lineTo(15,27);x.lineTo(15,31);x.lineTo(2,30);x.closePath();x.fill();x.stroke();
  if(o.twin){x.fillStyle=lg(x,13,0,21,0,0,o.b,.5,o.a,1,o.b);x.beginPath();x.roundRect(13,-16,8,34,4);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.arc(17,-18,8,0,TAU);x.fill();x.fillStyle=o.k;x.beginPath();x.arc(17,-17,2.4,0,TAU);x.fill()}
 });
 x.fillStyle=o.w2;x.fillRect(-1.3,19,2.6,13);
 x.fillStyle=lg(x,-8,0,8,0,0,o.b,.5,o.a,1,o.b);x.beginPath();x.moveTo(0,-30);x.bezierCurveTo(9,-22,8,10,4,31);x.lineTo(-4,31);x.bezierCurveTo(-8,10,-9,-22,0,-30);x.fill();x.stroke();
 x.strokeStyle='rgba(0,0,0,.18)';x.beginPath();x.moveTo(0,-14);x.lineTo(0,28);x.stroke();
 x.fillStyle=lg(x,0,-12,0,2,0,'#d6f3ff',1,'#2a6f9e');x.beginPath();x.ellipse(0,-5,3.7,7,0,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(-1,-8,1,2.5,0,0,TAU);x.fill();
 x.fillStyle=o.k;x.beginPath();x.arc(0,-27,5,0,TAU);x.fill();
 x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.arc(0,-31,11,0,TAU);x.fill();x.strokeStyle='rgba(30,30,30,.7)';x.lineWidth=2;x.beginPath();x.moveTo(-11,-31);x.lineTo(11,-31);x.stroke();
}
function mk(key,size,sc,o,flip){S[key]=spr(size,size,x=>{x.translate(size/2,size/2);if(flip)x.rotate(Math.PI);x.scale(sc,sc);planeArt(x,o)});S[key+'s']=shade(S[key])}
/* Ersatzbilder, bis die 3D-Bilder fertig sind (gleicher Maßstab: rund 5,9 px je Meter). flip = Nase nach unten */
mk('a6m2',76,1.0,{a:'#4a5440',b:'#2e3528',w:'#3a4432',w2:'#262d22',k:'#16171a'});
mk('zero',76,1.0,{a:'#4a5440',b:'#2e3528',w:'#3a4432',w2:'#262d22',k:'#16171a'},1);
mk('val',92,1.25,{a:'#4a5440',b:'#2e3528',w:'#3a4432',w2:'#262d22',k:'#16171a'},1);
mk('betty',164,2.25,{a:'#4a5440',b:'#2e3528',w:'#3a4432',w2:'#262d22',k:'#16171a',twin:1},1);
mk('f4f',76,1.0,{a:'#4d5866',b:'#323a44',w:'#3e4855',w2:'#29303a',k:'#1d2024'},1);
mk('f4u',80,1.08,{a:'#4d5866',b:'#323a44',w:'#3e4855',w2:'#29303a',k:'#1d2024'},1);
mk('p38',104,1.45,{a:'#55553f',b:'#3a3a2a',w:'#47472f',w2:'#2e2e20',k:'#1d1d18',twin:1},1);
S.boat=spr(60,100,x=>{x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(30,90,15,9,0,0,TAU);x.fill();
 x.fillStyle=lg(x,14,0,46,0,0,'#5a6873',.5,'#aab6bf',1,'#5a6873');x.beginPath();x.moveTo(30,2);x.bezierCurveTo(48,26,46,70,40,94);x.lineTo(20,94);x.bezierCurveTo(14,70,12,26,30,2);x.fill();x.strokeStyle='#2c3a44';x.lineWidth=2;x.stroke();
 x.fillStyle='#4a5660';x.fillRect(22,40,16,34);x.fillStyle='#d7dde2';x.fillRect(24,20,12,14);x.fillStyle='#c33';x.fillRect(27,76,6,10)});
mk('gunship',124,1.7,{a:'#6a2a2e',b:'#4a191d',w:'#561d22',w2:'#33100f',k:'#a0602e',twin:1},1);
mk('ace',54,.78,{a:'#2e3036',b:'#1b1d21',w:'#1f2126',w2:'#111214',k:'#8e1b22'},1);
S.bunker=spr(72,72,x=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(38,40,30,0,TAU);x.fill();x.fillStyle=lg(x,0,0,72,72,0,'#b9b4a6',1,'#6f6b60');x.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.4;x.lineTo(36+Math.cos(a)*31,36+Math.sin(a)*31)}x.closePath();x.fill();x.strokeStyle='#3a382f';x.lineWidth=2;x.stroke();x.fillStyle='#55524a';x.beginPath();x.arc(36,36,17,0,TAU);x.fill();x.stroke()});
S.flak=spr(52,52,x=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(28,29,22,0,TAU);x.fill();for(let i=0;i<14;i++){const a=i/14*TAU;x.fillStyle=i%2?'#a38b5a':'#8a7447';x.beginPath();x.arc(26+Math.cos(a)*20,26+Math.sin(a)*20,6,0,TAU);x.fill()}x.fillStyle='#4a5048';x.beginPath();x.arc(26,26,14,0,TAU);x.fill()});
S.cruiser=spr(84,170,x=>{x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(42,160,22,10,0,0,TAU);x.fill();x.fillStyle=lg(x,6,0,78,0,0,'#4f5c66',.5,'#9fb0bb',1,'#4f5c66');x.beginPath();x.moveTo(42,2);x.bezierCurveTo(78,40,76,120,68,164);x.lineTo(16,164);x.bezierCurveTo(8,120,6,40,42,2);x.fill();x.strokeStyle='#26323b';x.lineWidth=2;x.stroke();x.fillStyle='#3d4850';x.fillRect(26,30,32,110);x.fillStyle='#cfd8de';x.fillRect(30,66,24,22);x.fillStyle='#c33';x.fillRect(38,140,8,14)});
function blob(x,cx,cy,r,n,j){x.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,k=r*(1-j+R()*j*2),px=cx+Math.cos(a)*k*1.25,py=cy+Math.sin(a)*k;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
/* Wolkenschatten: wir fliegen unter der Wolkendecke und sehen nur ihre weichen Schatten auf Meer und Land */
const cshadow=(w,h)=>spr(w,h,x=>{for(let i=0;i<18;i++){const a=R()*TAU,k=Math.sqrt(R()),px=w/2+Math.cos(a)*k*w*.3,py=h/2+Math.sin(a)*k*h*.28,r=h*rr(.2,.36),q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba(2,10,18,.11)');q.addColorStop(.6,'rgba(2,10,18,.05)');q.addColorStop(1,'rgba(2,10,18,0)');x.fillStyle=q;x.fillRect(px-r,py-r,2*r,2*r)}});

S.fm=spr(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}); // Schaum für Kielwasser
S.cs=[0,1,2,3].map(()=>cshadow(380,250));
/* Offenes Meer unter der Wolkendecke (kachelt senkrecht alle 512 px): gedämpftes Blaugrün, Tiefenflecken, lange Dünung, matte Lichtschimmer */
const wrap3=(x,f)=>{for(const o of[-512,0,512]){x.save();x.translate(0,o);f();x.restore()}};
S.sea=spr(W,512,x=>{x.fillStyle=lg(x,0,0,W,0,0,'#0d3443',.5,'#113b4a',1,'#0d3443');x.fillRect(0,0,W,512);
 for(let i=0;i<40;i++){const px=R()*W,py=R()*512,r=rr(40,120);wrap3(x,()=>{const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba(3,20,30,.34)');q.addColorStop(1,'rgba(3,20,30,0)');x.fillStyle=q;x.fillRect(px-r,py-r,2*r,2*r)})}
 for(let i=0;i<14;i++){const px=R()*W,py=R()*512,rx=rr(90,200),ry=rr(18,40);wrap3(x,()=>{x.save();x.translate(px,py);x.scale(1,ry/rx);const q=x.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,'rgba(140,168,174,.07)');q.addColorStop(1,'rgba(140,168,174,0)');x.fillStyle=q;x.fillRect(-rx,-rx,2*rx,2*rx);x.restore()})} // Lichtschimmer
 x.lineCap='round';for(let i=0;i<420;i++){const px=rr(-30,W),py=R()*512,l=rr(16,58),an=rr(-.3,.3)+(R()<.25?rr(-.5,.5):0),lit=R()<.5,bend=rr(3,8)*(R()<.5?-1:1); // Dünung und Wellengang: kurze, gebogene Kämme in wechselnder Richtung
  x.strokeStyle=lit?`rgba(96,136,146,${rr(.05,.11)})`:`rgba(2,14,22,${rr(.07,.15)})`;x.lineWidth=rr(1.2,3.2);
  wrap3(x,()=>{x.save();x.translate(px,py);x.rotate(an);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l/2,bend,l,0);x.stroke();x.restore()})}
 for(let i=0;i<700;i++){const px=R()*W,py=R()*512;x.fillStyle=R()<.5?'rgba(120,156,164,.06)':'rgba(0,10,16,.09)';x.beginPath();x.ellipse(px,py,rr(1.5,4),rr(.6,1.2),rr(-.4,.4),0,TAU);x.fill()}});
/* Schaumkronen: kleine, unregelmäßige Flecken mit Schleppe, dazu feine Windstreifen */
S.foam=spr(W,512,x=>{for(let i=0;i<75;i++){const px=R()*W,py=R()*512,n=2+R()*3|0,al=rr(.1,.26);wrap3(x,()=>{
  for(let k=0;k<n;k++){x.fillStyle=`rgba(208,218,218,${al*rr(.6,1)})`;x.beginPath();x.ellipse(px+rr(-4,4),py+rr(-1.5,1.5),rr(1.5,4),rr(.7,1.5),0,0,TAU);x.fill()}
  x.strokeStyle=`rgba(200,212,214,${al*.35})`;x.lineWidth=1;x.beginPath();x.moveTo(px-2,py+1);x.lineTo(px-rr(10,22),py+rr(2,6));x.stroke()})}
 for(let i=0;i<30;i++){const px=R()*W,py=R()*512,l=rr(40,110);x.strokeStyle='rgba(190,206,210,.035)';x.lineWidth=1;wrap3(x,()=>{x.beginPath();x.moveTo(px,py);x.lineTo(px+l,py+l*.08);x.stroke()})}});
S.fb=glow(64,0,'#efd3a2',.2,'#d99a52',.55,'rgba(172,70,26,.66)',1,'rgba(70,18,0,0)'); // Feuerball, gedämpft
S.fl=glow(32,0,'rgba(232,186,118,.9)',.35,'rgba(196,108,46,.6)',1,'rgba(110,36,10,0)'); // Flamme und Mündungsfeuer
S.sm=glow(64,0,'rgba(38,36,34,.78)',.6,'rgba(52,50,48,.4)',1,'rgba(52,50,48,0)');
S.flk=glow(64,0,'rgba(12,10,9,.95)',.42,'rgba(22,19,17,.82)',.75,'rgba(58,54,49,.35)',1,'rgba(70,66,60,0)'); // Sprengwolke der Flak: dunkel, matt
/* Aufsammelbares in gedeckten Militärfarben (2-fache Auflösung, Mitte = Position): Versorgungskiste, Bombe, Orden, Münze */
const pk2=(n,f)=>spr(n*2,n*2,x=>{x.scale(2,2);x.translate(n/2,n/2);f(x)});
S.pkC=pk2(36,x=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-11,-9,26,24);x.fillStyle='#6a5838';x.fillRect(-13,-13,26,26);x.fillStyle='#57472c';for(let i=0;i<4;i++)x.fillRect(-13,-13+i*6.5,26,.9);
 x.strokeStyle='#3b301d';x.lineWidth=3;x.strokeRect(-11.5,-11.5,23,23);x.lineWidth=2.4;x.beginPath();x.moveTo(-10,10);x.lineTo(10,-10);x.stroke();x.fillStyle='#c8bf9c';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i/10*TAU,r=i%2?2.2:5;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill()});
S.pkB=pk2(36,x=>{x.rotate(-.5);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(3,4,6,13,0,0,TAU);x.fill();x.fillStyle='#454d45';x.beginPath();x.ellipse(0,0,6,12.5,0,0,TAU);x.fill();
 x.fillStyle='#2c312c';x.fillRect(-7,9,14,3);x.fillRect(-1,9,2,7);x.fillStyle='#a8892e';x.fillRect(-6,-5,12,2.4);x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(-2.5,-3,1.6,6,0,0,TAU);x.fill()});
S.pkM=pk2(36,x=>{x.fillStyle='#5e1a1e';x.fillRect(-5,-15,10,10);x.fillStyle='#1c1d20';x.fillRect(-1.6,-15,3.2,10);x.fillStyle='#8a6a3a';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i/10*TAU,r=i%2?4.6:10;x.lineTo(Math.cos(a)*r,Math.sin(a)*r+3)}x.fill();
 x.fillStyle='#c4a467';x.beginPath();x.arc(0,3,3.6,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=.8;x.stroke()});
S.pkG=pk2(14,x=>{x.fillStyle='#7a6128';x.beginPath();x.arc(0,0,6,0,TAU);x.fill();x.fillStyle='#b9963f';x.beginPath();x.arc(-.4,-.4,4.6,0,TAU);x.fill();x.fillStyle='rgba(255,240,200,.35)';x.beginPath();x.arc(-1.6,-1.8,1.6,0,TAU);x.fill()});
/* Vignette: dunkle Ränder für eine gedrückte Stimmung (halbe Auflösung, wird nur in Randstreifen gezeichnet) */
const vg=(w,h,x0,y0,x1,y1,a)=>spr(w,h,x=>{const q=x.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,`rgba(0,4,8,${a})`);q.addColorStop(1,'rgba(0,4,8,0)');x.fillStyle=q;x.fillRect(0,0,w,h)});
S.vig=[vg(8,120,0,0,0,120,.5),vg(8,140,0,140,0,0,.55),vg(60,8,0,0,60,0,.42),vg(60,8,60,0,0,0,.42)]; // oben, unten, links, rechts: laufen nach innen auf null aus
/* Gegnerfeuer: Leuchtspurgeschoss (0) und schwere Granate (1), Spitze oben, im Spiel in Flugrichtung gedreht (2-fache Auflösung) */
const tracer=(w,h,hw,core,glowC,tail)=>spr(w,h,x=>{const cx=w/2;x.save();x.translate(cx,h*.3);x.scale(1,h/w*.9);const q=x.createRadialGradient(0,0,0,0,0,w/2);q.addColorStop(0,glowC);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(-w/2,-w/2,w,w);x.restore();
 const l=x.createLinearGradient(0,h*.12,0,h*.95);l.addColorStop(0,core);l.addColorStop(.25,tail);l.addColorStop(1,'rgba(120,40,10,0)');x.strokeStyle=l;x.lineCap='round';x.lineWidth=hw;x.beginPath();x.moveTo(cx,h*.12);x.lineTo(cx,h*.95);x.stroke();
 x.fillStyle=core;x.beginPath();x.ellipse(cx,h*.14,hw*.62,hw*.9,0,0,TAU);x.fill()});
S.eb=[tracer(18,50,4,'#fff4dc','rgba(255,150,60,.55)','rgba(255,175,95,.85)'),tracer(28,72,7,'#ffe6c0','rgba(225,85,30,.6)','rgba(215,95,45,.9)')];
const streak=(w,h,hw,core,mid,end)=>spr(w,h,x=>{const c=w/2;x.fillStyle=lg(x,0,0,0,h,0,core,.3,mid,1,end);x.beginPath();x.moveTo(c-hw,hw*1.4);x.quadraticCurveTo(c,-hw*.8,c+hw,hw*1.4);x.lineTo(c+hw*.25,h);x.lineTo(c-hw*.25,h);x.closePath();x.fill();
 const q=x.createRadialGradient(c,hw*2,0,c,hw*2,c);q.addColorStop(0,mid);q.addColorStop(1,end);x.globalAlpha=.45;x.fillStyle=q;x.fillRect(0,0,w,w)}); // schmaler Strich mit hellem Kopf, der nach hinten ausläuft
S.b1=streak(16,64,2.6,'#fff2d8','#e88a3c','rgba(200,70,20,0)'); // 20-mm-Leuchtspur
S.b3=spr(10,60,x=>{x.fillStyle=lg(x,0,0,0,60,0,'rgba(120,240,255,0)',.3,'#e8ffff',.7,'#38d6ff',1,'rgba(40,160,255,0)');x.beginPath();x.roundRect(2,0,6,60,3);x.fill()});
S.b0=streak(10,54,1.7,'#fff6dc','#dcae58','rgba(200,120,30,0)'); // 7,7-mm-Leuchtspur
S.b2=spr(14,34,x=>{x.fillStyle=lg(x,0,22,0,34,0,'#ffb040',1,'rgba(255,80,0,0)');x.beginPath();x.moveTo(4,22);x.lineTo(7,34);x.lineTo(10,22);x.fill();x.fillStyle='#e8ecef';x.fillRect(5,6,4,17);x.fillStyle='#d33';x.beginPath();x.moveTo(5,6);x.lineTo(7,0);x.lineTo(9,6);x.fill();x.fillRect(2,17,3,6);x.fillRect(9,17,3,6)});

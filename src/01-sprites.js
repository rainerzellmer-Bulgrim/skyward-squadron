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
mk('hornet',76,1,{a:'#cfd8e3',b:'#8c9db2',w:'#3d6fb5',w2:'#274a82',k:'#ffd34d'});
mk('falcon',76,1,{a:'#f4f4f4',b:'#b8bcc4',w:'#d6403a',w2:'#8e211e',k:'#222'});
mk('kestrel',76,1,{a:'#d7e6cf',b:'#8aa67c',w:'#4f8a3c',w2:'#2f5a24',k:'#ffd34d'});
mk('tempest',76,1,{a:'#e8f4ff',b:'#7aa8d6',w:'#1d4f9c',w2:'#102f66',k:'#ffe14d'});
mk('aegis',76,1,{a:'#2c2e3c',b:'#14151f',w:'#4a3a7a',w2:'#241a46',k:'#7fe8ff'});
mk('scout',58,.82,{a:'#7fa35a',b:'#4c6b36',w:'#6a8c45',w2:'#3d5a2c',k:'#e33'},1);
mk('raider',66,.96,{a:'#d9a65a',b:'#a36e2c',w:'#c88b3c',w2:'#8c5a20',k:'#2a2a2a'},1);
mk('diver',56,.78,{a:'#8a6fc0',b:'#54408a',w:'#6f55a8',w2:'#3d2c70',k:'#ffd34d'},1);
mk('bomber',116,1.6,{a:'#8d99a6',b:'#58646f',w:'#7a8793',w2:'#46515b',k:'#c33',twin:1},1);
mk('boss',224,3.2,{a:'#4d4f66',b:'#2c2e40',w:'#5b5e7a',w2:'#2e3047',k:'#ff4a3a',twin:1},1);
mk('boss2',224,3.2,{a:'#c9a46a',b:'#8a6a3a',w:'#b58a4a',w2:'#6e4a22',k:'#2a8fd0',twin:1},1);
mk('boss3',224,3.2,{a:'#2a2438',b:'#15111f',w:'#3a2f55',w2:'#1a1428',k:'#b45cff',twin:1},1);
S.boat=spr(60,100,x=>{x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(30,90,15,9,0,0,TAU);x.fill();
 x.fillStyle=lg(x,14,0,46,0,0,'#5a6873',.5,'#aab6bf',1,'#5a6873');x.beginPath();x.moveTo(30,2);x.bezierCurveTo(48,26,46,70,40,94);x.lineTo(20,94);x.bezierCurveTo(14,70,12,26,30,2);x.fill();x.strokeStyle='#2c3a44';x.lineWidth=2;x.stroke();
 x.fillStyle='#4a5660';x.fillRect(22,40,16,34);x.fillStyle='#d7dde2';x.fillRect(24,20,12,14);x.fillStyle='#c33';x.fillRect(27,76,6,10)});
mk('gunship',124,1.7,{a:'#b04040',b:'#6a1c1c',w:'#8a2a2a',w2:'#4a1414',k:'#ffd34d',twin:1},1);
mk('ace',54,.78,{a:'#f2e08a',b:'#c9a93a',w:'#e0c050',w2:'#8c6f1a',k:'#e33'},1);
S.bunker=spr(72,72,x=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(38,40,30,0,TAU);x.fill();x.fillStyle=lg(x,0,0,72,72,0,'#b9b4a6',1,'#6f6b60');x.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU+.4;x.lineTo(36+Math.cos(a)*31,36+Math.sin(a)*31)}x.closePath();x.fill();x.strokeStyle='#3a382f';x.lineWidth=2;x.stroke();x.fillStyle='#55524a';x.beginPath();x.arc(36,36,17,0,TAU);x.fill();x.stroke()});
S.flak=spr(52,52,x=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.arc(28,29,22,0,TAU);x.fill();for(let i=0;i<14;i++){const a=i/14*TAU;x.fillStyle=i%2?'#a38b5a':'#8a7447';x.beginPath();x.arc(26+Math.cos(a)*20,26+Math.sin(a)*20,6,0,TAU);x.fill()}x.fillStyle='#4a5048';x.beginPath();x.arc(26,26,14,0,TAU);x.fill()});
S.cruiser=spr(84,170,x=>{x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(42,160,22,10,0,0,TAU);x.fill();x.fillStyle=lg(x,6,0,78,0,0,'#4f5c66',.5,'#9fb0bb',1,'#4f5c66');x.beginPath();x.moveTo(42,2);x.bezierCurveTo(78,40,76,120,68,164);x.lineTo(16,164);x.bezierCurveTo(8,120,6,40,42,2);x.fill();x.strokeStyle='#26323b';x.lineWidth=2;x.stroke();x.fillStyle='#3d4850';x.fillRect(26,30,32,110);x.fillStyle='#cfd8de';x.fillRect(30,66,24,22);x.fillStyle='#c33';x.fillRect(38,140,8,14)});
function blob(x,cx,cy,r,n,j){x.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,k=r*(1-j+R()*j*2),px=cx+Math.cos(a)*k*1.25,py=cy+Math.sin(a)*k;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}
const island=(w,h)=>spr(w,h,x=>{const cx=w/2,cy=h/2;
 [['rgba(150,235,255,.35)',.48,.12],['rgba(255,255,255,.55)',.4,.1],['#e8d49a',.36,.14],['#3f9a4a',.26,.2],['#2c7a3a',.14,.25]].forEach(([c,r,j],i)=>{x.fillStyle=c;blob(x,cx-(i>3?6:0),cy,h*r,24,j);x.fill()});
 for(let i=0;i<9;i++){const px=cx+rr(-w*.2,w*.2),py=cy+rr(-h*.17,h*.17);x.fillStyle='#1f6a30';x.beginPath();x.arc(px,py,8,0,TAU);x.fill();x.fillStyle='#4fb257';x.beginPath();x.arc(px-2,py-2,4.5,0,TAU);x.fill()}});
const cloud=(w,h)=>spr(w,h,x=>{for(let i=0;i<14;i++){const px=w*.2+R()*w*.6,py=h*.35+R()*h*.3,r=h*(.18+R()*.2),q=x.createRadialGradient(px,py-r*.3,r*.1,px,py,r);q.addColorStop(0,'#fff');q.addColorStop(.7,'#eef5fb');q.addColorStop(1,'rgba(214,230,244,0)');x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}});
S.isl=[island(230,190),island(170,140),island(280,200)];S.cld=[0,1,2,3].map(()=>cloud(220,120));S.cs=S.cld.map(shade);
S.sea=spr(W,512,x=>{x.fillStyle=lg(x,0,0,W,0,0,'#0a5f93',.5,'#0d78ab',1,'#0a5f93');x.fillRect(0,0,W,512);
 for(let i=0;i<40;i++){const px=R()*W,py=R()*512,r=rr(40,110);for(const o of[-512,0,512]){x.save();x.translate(0,o);const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba(8,70,120,.28)');q.addColorStop(1,'rgba(8,70,120,0)');x.fillStyle=q;x.fillRect(px-r,py-r,2*r,2*r);x.restore()}}});
S.foam=spr(W,512,x=>{x.lineCap='round';for(let i=0;i<110;i++){const px=R()*W,py=R()*512,l=rr(14,40);x.strokeStyle=`rgba(255,255,255,${rr(.08,.28)})`;x.lineWidth=rr(1,2.2);for(const o of[-512,0,512]){x.beginPath();x.moveTo(px,py+o);x.quadraticCurveTo(px+l/2,py+o-5,px+l,py+o);x.stroke()}}});
S.fb=glow(64,0,'#fff',.25,'#ffd45a',.6,'rgba(255,110,20,.7)',1,'rgba(120,20,0,0)');
S.sm=glow(64,0,'rgba(70,70,70,.7)',.6,'rgba(90,90,90,.35)',1,'rgba(90,90,90,0)');
S.eb=[glow(20,0,'#fff',.3,'#ffe0a0',.55,'#ff3a2a',1,'rgba(255,40,20,0)'),glow(30,0,'#fff',.3,'#ffd0f0',.55,'#d02aff',1,'rgba(200,40,255,0)')];
S.b1=glow(22,0,'#fff',.35,'#9fffc0',1,'rgba(60,255,140,0)');
S.b3=spr(10,60,x=>{x.fillStyle=lg(x,0,0,0,60,0,'rgba(120,240,255,0)',.3,'#e8ffff',.7,'#38d6ff',1,'rgba(40,160,255,0)');x.beginPath();x.roundRect(2,0,6,60,3);x.fill()});
S.b0=spr(14,36,x=>{x.fillStyle=lg(x,0,0,0,36,0,'rgba(255,230,120,0)',.25,'#fff7c0',.8,'#ffb520',1,'rgba(255,140,0,0)');x.beginPath();x.ellipse(7,18,4,17,0,0,TAU);x.fill()});
S.b2=spr(14,34,x=>{x.fillStyle=lg(x,0,22,0,34,0,'#ffb040',1,'rgba(255,80,0,0)');x.beginPath();x.moveTo(4,22);x.lineTo(7,34);x.lineTo(10,22);x.fill();x.fillStyle='#e8ecef';x.fillRect(5,6,4,17);x.fillStyle='#d33';x.beginPath();x.moveTo(5,6);x.lineTo(7,0);x.lineTo(9,6);x.fill();x.fillRect(2,17,3,6);x.fillRect(9,17,3,6)});

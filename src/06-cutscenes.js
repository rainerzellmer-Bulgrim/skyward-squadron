/* ===== ZWISCHENSEQUENZEN: Porträts in Sepia, Briefe von Akane, Einsatzkarten ===== */
// hw = Kopfbedeckung: helm (Fliegerhaube mit Brille), cap (Offiziersmütze), fcap (Feldmütze), hair (offenes Haar mit rotem Faden), radio (Funkspruch)
const CH={
 ren:{n:'Ren Takigawa',hw:'helm',u:'#4a3d2c',sk:'#b89478'},
 koji:{n:'Kōji Sakaki',hw:'helm',u:'#3f3a30',sk:'#c19e82',slim:1},
 otaka:{n:'Kapitän Ōtaka',hw:'cap',u:'#1f232a',sk:'#a8876c',age:2},
 hirano:{n:'Obermaat Hirano',hw:'fcap',u:'#3a382e',sk:'#a48064',age:2,mus:1},
 akane:{n:'Akane Seto',hw:'hair',u:'#5a2a24',sk:'#c7a68a'},
 funk:{n:'Funk',hw:'radio'},
};
let tl=[],ti=0,tc=0,tn=null;
function cut(l,f){tl=l.length?l:[D('','')];ti=0;tc=0;tn=f;st='talk';en=[];eb=[];pb=[];pk=[];drag=null;if(P)P.cf=0}
function skipTalk(){if(st=='talk'){ti=tl.length;tn()}}
function adv(){const l=tl[ti];if(tc<l.t.length){tc=l.t.length;return}ti++;tc=0;if(ti>=tl.length)tn()}
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const ell=(x,y,rx,ry,c,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
/* Porträt im Stil eines alten Fotos: gedämpfte Töne, ruhige Gesichter */
function face(c,x,y,talk){g.save();g.translate(x,y);
 if(c.hw==='radio'){g.strokeStyle='rgba(200,184,150,.75)';g.lineWidth=2;g.beginPath();for(let i=0;i<=60;i++){const px=-50+i*100/60,a=talk?Math.sin(i*.9+lt*30)*(10+8*Math.sin(i*.3)):Math.sin(i*.5)*2;i?g.lineTo(px,a):g.moveTo(px,a)}g.stroke();
  g.fillStyle='rgba(200,184,150,.6)';g.font='700 12px system-ui,sans-serif';g.textAlign='center';g.fillText('FUNK',0,46);g.restore();return}
 const sk=c.sk,dk='#17140f',sl=c.slim?.94:1;
 g.fillStyle=c.u;g.beginPath();g.moveTo(-58,92);g.quadraticCurveTo(-54,40,-18,34);g.lineTo(18,34);g.quadraticCurveTo(54,40,58,92);g.fill(); // Schultern
 if(c.hw==='cap'){g.fillStyle='#8a7444';g.fillRect(-40,56,12,3);g.fillRect(28,56,12,3);g.strokeStyle='rgba(200,180,120,.5)';g.lineWidth=1;g.beginPath();g.moveTo(0,36);g.lineTo(0,92);g.stroke()} // Rangabzeichen, Knopfleiste
 else if(c.hw==='hair'){g.fillStyle='#e0d6c2';g.beginPath();g.moveTo(-14,34);g.lineTo(0,52);g.lineTo(14,34);g.fill()} // Kragen der Bluse
 else{g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-4,36,8,56);g.fillStyle='#6a5a40';g.fillRect(-30,62,16,10)} // Fliegerkombi, Tasche
 ell(0,30,13,10,sk);ell(0,0,26*sl,32,sk); // Hals, Kopf
 ell(-25*sl,4,5,8,sk);ell(25*sl,4,5,8,sk); // Ohren
 if(c.hw==='hair'){g.fillStyle=dk;g.beginPath();g.ellipse(0,-8,29,30,0,Math.PI*.92,Math.PI*2.08);g.fill();g.fillRect(-29,-8,9,34);g.fillRect(20,-8,9,34);ell(0,-30,14,8,dk);g.strokeStyle='#8c2a20';g.lineWidth=2.2;g.beginPath();g.moveTo(-12,-34);g.quadraticCurveTo(0,-38,12,-34);g.stroke()}
 else{g.fillStyle=dk;g.beginPath();g.ellipse(0,-10,27*sl,24,0,Math.PI,TAU);g.fill()}
 if(c.hw==='helm'){g.fillStyle='#4b3a2a';g.beginPath();g.ellipse(0,-8,30*sl,30,0,Math.PI*.95,Math.PI*2.05);g.fill();g.fillRect(-30*sl,-8,10,30);g.fillRect(20*sl,-8,10,30);
  g.strokeStyle='#2a2018';g.lineWidth=2;g.beginPath();g.moveTo(-24,24);g.quadraticCurveTo(0,34,24,24);g.stroke(); // Kinnriemen
  for(const s of[-1,1]){g.fillStyle='#2e3236';g.beginPath();g.arc(s*11,-24,9,0,TAU);g.fill();g.fillStyle='rgba(170,180,176,.5)';g.beginPath();g.arc(s*11,-24,6,0,TAU);g.fill()}g.fillStyle='#2e3236';g.fillRect(-3,-26,6,3)}
 if(c.hw==='cap'){g.fillStyle='#1b1e24';g.beginPath();g.ellipse(0,-26,31,11,0,0,TAU);g.fill();g.fillRect(-27,-30,54,12);g.fillStyle='#0c0d10';g.beginPath();g.ellipse(0,-15,27,6,0,0,Math.PI);g.fill();g.fillStyle='#e8e2d4';g.fillRect(-27,-21,54,4);dot(0,-27,4,'#8a7444')}
 if(c.hw==='fcap'){g.fillStyle='#585440';g.beginPath();g.ellipse(0,-20,28,14,0,Math.PI,TAU);g.fill();g.fillRect(-28,-21,56,6);g.fillStyle='#3e3b2c';g.beginPath();g.ellipse(0,-14,24,5,0,0,Math.PI);g.fill()}
 g.strokeStyle=dk;g.lineWidth=2.2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*5,-9);g.lineTo(s*17,-11+(c.age?1:0));g.stroke()} // Brauen
 for(const s of[-1,1]){ell(s*11,-2,5.5,2.4,'#ece2d2');dot(s*11,-2,2.1,dk);g.strokeStyle='rgba(30,22,16,.6)';g.lineWidth=1;g.beginPath();g.moveTo(s*5,-3.5);g.quadraticCurveTo(s*11,-6,s*17,-3);g.stroke()} // Augen
 g.strokeStyle='rgba(60,40,30,.45)';g.lineWidth=1.6;g.beginPath();g.moveTo(-1,0);g.lineTo(-3,11);g.lineTo(2,12);g.stroke(); // Nase
 if(c.age){g.strokeStyle='rgba(60,40,30,.35)';g.lineWidth=1;for(const s of[-1,1]){g.beginPath();g.moveTo(s*7,14);g.quadraticCurveTo(s*12,19,s*10,24);g.stroke();g.beginPath();g.moveTo(s*19,-4);g.lineTo(s*23,-2);g.stroke()}g.beginPath();g.moveTo(-8,-15);g.lineTo(8,-15);g.stroke()}
 if(c.mus){g.fillStyle='#2a2620';g.beginPath();g.ellipse(0,15.5,9,3,0,0,TAU);g.fill()}
 g.fillStyle='#5a3a30';g.beginPath();g.ellipse(0,20,c.hw==='hair'?6:7,talk?3.2:1,0,0,TAU);g.fill(); // Mund
 g.restore()}
function wrap(s,w){const o=[];let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w&&l){o.push(l);l=''}l+=t+' '}o.push(l);return o}
/* Einsatzkarte: Nummer, Titel, Datum, Ort, Ebene und Auftrag der aktuellen Mission */
function cardR(){const L=LEVELS[lvl];g.fillStyle='rgba(8,8,9,.96)';g.fillRect(0,0,W,H);const q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,'rgba(124,42,32,.35)');q.addColorStop(1,'rgba(124,42,32,0)');g.fillStyle=q;g.fillRect(0,0,W,300);
 T(ACTS[L.act]||'',240,200,14,'#9a8a6a','center');T('MISSION '+(lvl+1),240,250,20,'#b89a5a','center');T(L.name,240,300,30,'#e8e2d4','center');
 g.fillStyle='rgba(184,154,90,.6)';g.fillRect(150,326,180,1);T(L.date,240,366,20,'#e8e2d4','center');T(L.place+' · '+L.layer,240,396,15,'#9a9a90','center');
 g.font='600 17px Georgia,serif';g.textAlign='center';g.fillStyle='#cfc6b4';wrap(L.obj||'',360).forEach((s,i)=>g.fillText(s,240,460+i*26))}
/* Brief von Akane: Papier, oben rechts ein gemalter Himmel in der Farbe des Briefes */
function letterR(l,n){g.fillStyle='rgba(6,6,7,.9)';g.fillRect(0,0,W,H);g.save();g.translate(240,400);g.rotate(-.015);
 g.fillStyle='rgba(0,0,0,.5)';g.fillRect(-196,-236,400,480);g.fillStyle='#cdc2a8';g.fillRect(-200,-240,400,480);
 g.fillStyle='rgba(120,100,70,.08)';for(let i=0;i<14;i++)g.fillRect(-200,-200+i*30,400,1);
 const q=g.createLinearGradient(0,-224,0,-150);q.addColorStop(0,l.letter);q.addColorStop(1,'#d8a070');g.fillStyle=q;g.globalAlpha=.85;g.beginPath();g.moveTo(100,-226);g.lineTo(186,-222);g.lineTo(184,-150);g.quadraticCurveTo(140,-160,98,-150);g.closePath();g.fill();g.globalAlpha=1;
 g.fillStyle='rgba(40,30,24,.5)';g.fillRect(104,-166,76,2);
 g.font='italic 19px Georgia,serif';g.textAlign='left';g.fillStyle='#2b241d';let k=0;l.t.slice(0,n).split('\n').forEach(p=>{wrap(p,340).forEach(s=>g.fillText(s,-170,-120+30*k++))});g.restore()}
function talkR(){const l=tl[ti],n=Math.min(l.t.length,tc|0),done=n>=l.t.length;
 if(l.card)cardR();else if(l.letter)letterR(l,n);
 else if(!l.w){g.fillStyle='rgba(6,7,9,.9)';g.fillRect(0,0,W,H);g.fillStyle='#000';g.fillRect(0,0,W,70);g.fillRect(0,H-70,W,70);g.font='600 21px Georgia,serif';g.textAlign='center';g.fillStyle='#e4ddcd';wrap(l.t.slice(0,n),400).forEach((s,i)=>g.fillText(s,240,340+i*32))}
 else{const c=CH[l.w];g.fillStyle='rgba(6,7,9,.45)';g.fillRect(0,0,W,H);g.fillStyle='#000';g.fillRect(0,0,W,60);
  g.fillStyle='rgba(14,13,12,.95)';g.strokeStyle='rgba(184,154,90,.7)';g.lineWidth=2;g.beginPath();g.roundRect(10,520,460,250,10);g.fill();g.stroke();
  g.save();g.beginPath();g.roundRect(24,534,130,150,6);g.clip();const q=g.createLinearGradient(0,534,0,684);q.addColorStop(0,'#4a4034');q.addColorStop(1,'#211d18');g.fillStyle=q;g.fillRect(24,534,130,150);face(c,89,594,!done);
  g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<6;i++)g.fillRect(24,534+i*25+((lt*40)%25),130,1);g.restore(); // leichte Körnung
  T(c.n,24,712,15,'#b89a5a');g.font='600 19px system-ui,sans-serif';g.fillStyle='#ece6da';g.textAlign='left';wrap(l.t.slice(0,n),270).forEach((s,i)=>g.fillText(s,172,556+i*28))}
 if(done)T('Tippen ▸',W-24,H-30,14,'#9a9a90','right');
 g.strokeStyle='rgba(184,154,90,.55)';g.lineWidth=1.2;g.beginPath();g.roundRect(W-150,14,136,34,6);g.stroke();T('Überspringen ▸▸',W-82,37,13,'#b89a5a','center')}

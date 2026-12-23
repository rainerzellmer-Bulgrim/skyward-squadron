/* ===== DER ZUG NACH NAGANO (Mission 17): ein Bahnknoten, drei Züge, und Mustangs, die im Bild sind, bevor man sie hört =====
   Level.gleis = { zuege: [{ n: Name in der Anzeige, art: 'wag' | 'kess', wag: Zahl der Wagen, pts: Weg in Fahrtrichtung [[x, d], …], lok: d der Lok im Stand, start: ab diesem y im Bild wird Dampf gemacht,
       dauer: Sekunden bis zur Abfahrt (ungestört), leute: Reisende, die erst einsteigen müssen, heim: 1 = auf den kommt es Ren an }],
     bahnsteig: [x, d, x der Unterführung], schaden: Schaden eines ganzen Anflugs je Schwierigkeit, hp, ende: Zeit, zu der die Mustangs umkehren müssen, kojihp: je Schwierigkeit, frist: Sekunden, die Kōji zwei Verfolger ohne Hilfe aushält, sag }.
   Die Mustang (ai 'blitz', EN.p51s) ist zu schnell zum Verfolgen: Sie stürzt aus der Wolkendecke auf ein Ziel zu, feuert knapp eine Sekunde und ist wieder oben. Ihr Schatten läuft ihr voraus, erst weit, dann immer näher.
   Wer sich dort hinsetzt, wo der Schatten hinläuft, hat sie vor den Rohren. Ein paar Treffer genügen: Der Anflug ist verdorben (e.ab), sie zieht hoch. Abschießen muss man sie nicht.
   Ein Zug fährt ab, sobald der Dampf reicht oder alle eingestiegen sind (z.p = 1). Solange ein Anflug auf den Bahnsteig zuhält, werfen sich die Reisenden hin, und das Einsteigen stockt. Getroffene Menschen werden nicht gezeigt.
   Not (Ereignis kojinot): Zwei Mustangs hängen hinter Kōji, während der Zug nach Nagano anfährt. Wer beides schafft, schafft beides.
   Kōji kommt in jedem Fall nach Hause, heil oder angeschossen (die Geschichte braucht ihn noch).
   Werte für die Geschichte: <id>_zug = Zahl der Züge, die durchkamen, <id>_nagano = 1 oder 0, <id>_koji = 1 oder 0. Nebenziele n1 (Zug nach Nagano), n2 (Kōji).
   Ereignisse: blitz { n, von: n|s|w|o, dt, ziel: Nummer des Zuges }, gsag { k }, kojida, kojinot, umkehrzeit */
let GB=null;
const gbInit=L=>{GB=null;if(!L.gleis)return;const G=L.gleis;GB={L:G,t:0,ab:0,an:0,frei:0,koji:1,khp:0,not:0,nt:0,pk:0,rad:[],
 z:G.zuege.map((d,i)=>{const z={d,i,hp:G.hp,mhp:G.hp,p:0,st:'steht',v:0,q:0,q0:0,sm:0,rauch:[],hit:0,ruh:0,drin:0,leute:[],loch:[],br:[]};z.pts=d.pts;let q=0;for(let k=0;k<d.pts.length-1;k++){const a=d.pts[k],b=d.pts[k+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if((d.lok-a[1])*(d.lok-b[1])<=0){q+=l*Math.abs(d.lok-a[1])/Math.max(1,Math.abs(b[1]-a[1]));break}q+=l}z.q=z.q0=q;
  const T=G.bahnsteig;for(let k=0;k<(d.leute||0);k++)z.leute.push({x:T[2]+rr(-7,7),d:T[1]+rr(-6,6),w:1+k%d.wag,o:rr(-24,24),t:k*(d.dauer-7)/d.leute,s:rr(15,20),l:0,da:0,x0:T[0]+rr(-6,5)});return z})}};
/* Teil i eines Zuges: 0 = Lok, dann die Wagen; liefert x, y, Winkel */
const gbTeil=(z,i)=>zPos(z,Math.max(0,z.q-(i?78+(i-1)*72:0)));
const gbDa=z=>z.st==='steht'||z.st==='faehrt',gbSicht=y=>y>-XT-20&&y<H+XB-10;
const gbDurch=()=>GB.z.filter(z=>z.st!=='aus').length;
/* Ziel eines Anflugs: ein Zug, von dem etwas im Bild steht; rollende und fast fertige zuerst */
function gbZiel(o){const c=GB.z.filter(z=>gbDa(z)&&[0,1,2].some(i=>{const y=gbTeil(z,i)[1];return y>70&&y<650}));if(o.ziel!=null&&c.includes(GB.z[o.ziel]))return GB.z[o.ziel];let b=null,s=-1;for(const z of c){const w=(z.st==='faehrt'?1.1:z.p)+R()*.8-en.filter(e=>e.zz===z&&!e.ab).length*.25;if(w>s){s=w;b=z}}return b}
Object.assign(MEV,{
 blitz(o){if(!GB)return;for(let i=0;i<(o.n||1);i++)ev.push({t:i*(o.dt||.75),f:()=>blitzNeu(o,i)})},
 gsag(o){const s=GB&&keWahl(GB.L.sag[o.k]);if(s)radio(o.w||'koji',s)},
 /* Kōji kommt nach, wenn Ren ihn nicht an seinem Flügel haben wollte */
 kojida(o){if(!GB||al.some(isWm)||!SAVE.sto.f.kojifort)return;const a=makeAllies({allies:[{k:'shiden',wing:1,inv:1,who:'koji'}]})[0];a.i=al.length;a.y=H+XB+60;al.push(a);MEV.gsag({k:'doch'})},
 kojinot(){if(!GB||GB.not)return;const a=al.find(a=>isWm(a)&&flying(a));if(!a)return;GB.not=1;GB.nt=0;a.inv=0;a.not=1;a.hp=a.mhp;GB.khp=GB.L.kojihp[dif];GB.pk=0;objSet('n2','aktiv');MEV.gsag({k:'not1'});const i=al.indexOf(a);
  GB.jt=[0,1].map(k=>{spawn('p51',90+k*70,{ta:i,gid:'not',jk:1,from:'n'});return en[en.length-1]})},
 /* Der Treibstoff reicht den Mustangs gerade für den Rückweg: von einem Augenblick auf den anderen sind sie fort */
 umkehrzeit(){if(!GB)return;GB.frei=1;for(const e of en){if(e.d.ai==='ftr'&&e.st!=='leave')leave(e);if(e.d.ai==='blitz'&&e.L>60)e.ab=1}},
});
/* Ein neuer Anflug: Zielpunkt auf Lok oder Wagen, Richtung meist längs der Gleise */
function blitzNeu(o,i=0){if(!GB||st!=='play'||GB.frei)return;const z=o.pkt?null:gbZiel(o);if(!z&&!o.pkt)return;
 const s=i%2?1:-1,a={n:Math.PI/2+rr(-.2,.2),s:-Math.PI/2+rr(-.2,.2),w:.62+rr(-.14,.14),o:Math.PI-.62+rr(-.14,.14)}[o.von||'n']+s*(i?.09:0);
 spawn('p51s',-400,{});const e=en[en.length-1];e.zz=z;e.tl=z?(R()<.6?0:1+(R()*z.d.wag|0)):0;e.pkt=o.pkt?[o.pkt[0],o.pkt[1]]:null;e.hd=a;e.L=GB.L.anlauf;e.gs=1.3;e.ab=0;e.fz=0;e.ns=.05;e.seite=s;e.ty0=0;GB.an++;
 if(z&&!(GB.pk>0)){GB.pk=2.4;const[x,y]=gbTeil(z,0);snd('pfiff',{x,y:cl2(y,0,H)});ev.push({t:.4,f:()=>snd('pfiff',{x,y:cl2(y,0,H)})});z.dampf=.4}
 blitzOrt(e)}
function blitzOrt(e){let x,y;if(e.zz){[x,y]=gbTeil(e.zz,e.tl)}else{x=e.pkt[0];y=H+TER.D-e.pkt[1]}if(!e.fest){e.ax=x;e.ay=y}e.x=e.ax-Math.cos(e.hd)*e.L;e.y=e.ay-Math.sin(e.hd)*e.L}
function upBlitz(e,dt){const d=e.d,v=d.vy;e.t0=(e.t0||0)+dt;
 if(e.ab||e.L<-40){ // verdorben oder vorbei: hochziehen in die Wolken
  if(!e.los){e.los=1;e.wd=e.ab?e.seite*rr(.7,1.1):e.seite*.16}e.hd+=e.wd*dt*Math.max(0,1-(e.lt=(e.lt||0)+dt)*.5);e.x+=Math.cos(e.hd)*v*dt;e.y+=Math.sin(e.hd)*v*dt;e.gs=Math.min(1.34,e.gs+dt*.55);
  if(e.x<-90||e.x>W+90||e.y<-XT-90||e.y>H+XB+90)e.dead=1}
 else{e.L-=v*dt;if(e.L<120)e.fest=1;blitzOrt(e);e.gs=.86+.44*cl2((e.L-140)/420,0,1);
  if(e.hp<e.mhp*d.bricht&&e.L>30){e.ab=1;GB.ab++;tx.push({x:cl2(e.x,70,W-70),y:cl2(e.y-26,60,H-60),s:'dreht ab',c:'#b89a5a',life:1.2})}
  else if(e.L<d.rng&&e.L>24&&(!e.zz||gbDa(e.zz))){const nx=e.x+Math.cos(e.hd)*20,ny=e.y+Math.sin(e.hd)*20;e.fz+=dt;
   if(e.zz)gbTreffer(e.zz,e.tl,GB.L.schaden[dif]*dt*v/(d.rng-24));
   if((e.ns-=dt)<=0){e.ns=.05;for(const s of[-9,9]){const a=e.hd+rr(-.035,.035),x=nx-Math.sin(e.hd)*s,y=ny+Math.cos(e.hd)*s;eb.push({x,y,vx:Math.cos(a)*620,vy:Math.sin(a)*620,k:0,d:0,nh:Math.max(.05,(e.L-20)/620)});muzzle(x,y,3)}if(!e.lautt){e.lautt=1;snd('en50',{x:e.x,y:e.y,v:.8})}
    if(R()<.7){const q=rr(-26,26);fx.push({x:e.ax-Math.sin(e.hd)*rr(-9,9)+Math.cos(e.hd)*q,y:e.ay+Math.cos(e.hd)*rr(-9,9)+Math.sin(e.hd)*q,vx:rr(-12,12),vy:V+rr(-14,4),life:.8,m:.8,r:rr(5,10),k:1})}} // Schotter spritzt
   const px=P.x-e.x,py=P.y-e.y,pd=Math.hypot(px,py);if(P.dead<=0&&pd<230&&pd>30&&(px*Math.cos(e.hd)+py*Math.sin(e.hd))/pd>.985&&(e.pc=(e.pc||0)-dt)<=0){e.pc=.13;eShot(nx,ny,e.hd+rr(-.03,.03),420,0)}} // wer genau vor der Mündung steht, bekommt es ab
 }
 e.vx=Math.cos(e.hd)*v;e.vy=Math.sin(e.hd)*v;e.rot=e.hd-Math.PI/2;if(!e.vorb&&Math.hypot(e.x-P.x,e.y-P.y)<150){e.vorb=1;snd('passI',{x:e.x,y:e.y,v:.7,r:1.12})}
 if(e.hp<e.mhp*.72)dmgSmoke(e.x-Math.cos(e.hd)*10,e.y-Math.sin(e.hd)*10,e.hp/e.mhp,dt,1)}
/* Treffer am Zug: erst zischt es, dann steht er */
function gbTreffer(z,i,dm){if(!gbDa(z))return;const w=dm*(i?.7:1);z.hp-=w;z.hit=.08;z.ruh=1.1;if(R()<.25){const s=rr(-24,24);if(z.loch.length<20)z.loch.push([i,rr(-4,4),s]);const[x,y,a]=gbTeil(z,i);hitFx(x+Math.sin(a)*s,y-Math.cos(a)*s,.7)}
 if(z.hp<z.mhp*.5&&!z.leck){z.leck=1;const[x,y]=gbTeil(z,0);snd('dampf',{x,y})}
 if(z.hp<=0){z.hp=0;z.st='aus';z.v=0;const[x,y]=gbTeil(z,0);snd('dampf',{x,y});boom(x,y,1.1);z.br=z.d.art==='kess'?[1,2,3].slice(0,z.d.wag):[1];if(z.d.art==='kess')for(let k=1;k<=z.d.wag;k++)ev.push({t:k*.5,f:()=>{const[a,b]=gbTeil(z,k);boom(a,b,1.7)}});
  for(const p of z.leute)if(p.da)p.weg=1;tx.push({x:cl2(x,90,W-90),y:y-34,s:z.d.n+': Lok getroffen',c:'#c45a4c',life:2.4});if(z.d.heim){objSet('n1','fail');MEV.gsag({k:'aus',w:'ren'})}else if(!GB.s1){GB.s1=1;MEV.gsag({k:'verl',w:'ren'})}}}
function gbAb(z){z.st='faehrt';const[x,y]=gbTeil(z,0);snd('pfiffl',{x,y:cl2(y,0,H)});z.dampf=1.4;if(z.d.ab)radio(...z.d.ab);if(z.d.heim)MEV.kojinot()}
function upGleis(dt){if(!GB||st!=='play'&&st!=='over')return;const I=GB;I.t+=dt;I.pk-=dt;
 for(const z of I.z){z.hit-=dt;z.ruh-=dt;z.dampf=(z.dampf||0)-dt;const[lx,ly,la]=gbTeil(z,0),sicht=ly>-XT-90&&ly<H+XB+330;
  const droht=en.some(e=>e.d.ai==='blitz'&&!e.dead&&!e.ab&&e.L>-30&&e.zz===z);z.droht=droht;
  if(z.st==='steht'&&ly>z.d.start){z.an=1;
   if(z.leute.length){for(const p of z.leute){if(p.da)continue;if(droht){p.l=Math.min(1,p.l+dt*5);continue}p.l=Math.max(0,p.l-dt*2.5);if(p.l>.1)continue;if((p.t-=dt)>0)continue;const[wx,wy]=gbTeil(z,p.w),tx2=p.d2??(p.d2=H+TER.D-wy+p.o);
      if(!p.k){p.x+=Math.sign(p.x0-p.x)*Math.min(Math.abs(p.x0-p.x),p.s*dt*1.5);if(Math.abs(p.x-p.x0)<.5)p.k=1}else if(Math.abs(p.d-tx2)>.6)p.d+=Math.sign(tx2-p.d)*Math.min(Math.abs(tx2-p.d),p.s*dt*1.5);else{p.x+=(wx-p.x>0?1:-1)*p.s*dt;if(Math.abs(p.x-wx)<8){p.da=1;z.drin++}}}
     z.p=z.drin/z.leute.length}
   else if(z.ruh<=0)z.p=Math.min(1,z.p+dt/z.d.dauer);
   if(z.p>=1)gbAb(z)}
  if(z.st==='faehrt'){z.v=Math.min(z.d.vmax||70,z.v+(z.leck?9:13)*dt);z.q+=z.v*dt;const e=gbTeil(z,z.d.wag);if(e[1]<-XT-50||e[1]>H+XB+50||e[0]<-50||e[0]>W+50){z.st='durch';if(z.d.heim)objSet('n1','ok')}}
  if(!sicht)continue;
  if((z.sm-=dt)<=0){z.sm=z.st==='faehrt'?.075:.16;const sx=lx+Math.sin(la)*25,sy=ly-Math.cos(la)*25;if(z.st!=='aus'&&(z.an||z.st==='faehrt'))z.rauch.push({x:sx,d:H+TER.D-sy,t:0,s:rr(-5,5),k:0});if(z.leck||z.st==='aus'||z.dampf>0)z.rauch.push({x:lx+rr(-6,6),d:H+TER.D-ly+rr(-14,14),t:0,s:rr(-26,26),k:1})}
  for(const r of z.rauch)r.t+=dt;while(z.rauch.length&&z.rauch[0].t>2.8)z.rauch.shift();
  for(const b of z.br){const[x,y]=gbTeil(z,b);if(R()<dt*8)fx.push({x:x+rr(-5,5),y:y+rr(-20,20),vx:rr(6,18),vy:V*.7,life:2,m:2,r:rr(9,16),k:1,dk:1});if(R()<dt*9)fx.push({x:x+rr(-5,5),y:y+rr(-20,20),vx:0,vy:V,life:.3,m:.3,r:rr(4,8),k:6})}}
 if(I.not===1){I.nt+=dt;const jn=I.jt.filter(e=>!e.dead&&e.st!=='leave').length,aa=al.find(a=>a.not);if(aa&&jn&&I.nt>3)kojiTreffer(aa,I.L.kojihp[dif]/I.L.frist[dif]*(jn>1?1:.6)*dt);if(I.not!==1)return;if(!I.s2&&I.nt>5){I.s2=1;MEV.gsag({k:'not2'})}const a=al.find(a=>a.not);if(a&&(I.nt>2&&!I.jt.some(e=>!e.dead&&e.st!=='leave')||I.nt>40||I.frei&&I.nt>4)){I.not=2;a.not=0;a.inv=1;objSet('n2','ok');MEV.gsag({k:'dank'})}}}
/* Kōji in Not: Er schießt nicht mehr zurück, er weicht nur noch aus */
function kojiNot(a,dt){a.t2=(a.t2||0)+dt;const gx=120+62*Math.sin(a.t2*1.5),gy=600+34*Math.sin(a.t2*.9),ox=a.x,k=Math.min(1,dt*1.7);a.x+=(gx-a.x)*k;a.y+=(gy-a.y)*k;a.hd=-Math.PI/2+cl2((a.x-ox)/Math.max(dt,.001)*.004,-.5,.5);a.rot=a.hd-Math.PI/2;a.wst='form';a.wtk=null;dmgSmoke(a.x,a.y+8,.3+.4*GB.khp/GB.L.kojihp[dif],dt,.9)}
function kojiTreffer(a,d){GB.khp-=d;if(GB.khp>0||GB.not!==1)return;GB.not=3;GB.koji=0;a.not=0;a.st='leave';a.heim=1;a.hp=a.mhp*.2;a.lost=1;a.vx=-70;a.vy=66;objSet('n2','fail');RAD=null;MEV.gsag({k:'weg'});for(const e of GB.jt)if(!e.dead&&e.st!=='leave')leave(e)}
/* ---- Bilder ---- */
S.kess2=S4(20,74,x=>{const R0=(c,a,b,w,h,r=0)=>{x.fillStyle=c;x.beginPath();if(r&&x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.fill()};R0('#101010',7,0,6,74);R0('#2c2a27',3.8,2,12.4,70,1); // Kesselwagen: liegender Tank mit Dom, rostig und schwarz
 const q=x.createLinearGradient(4,0,16,0);q.addColorStop(0,'#1c1c1c');q.addColorStop(.32,'#575552');q.addColorStop(.5,'#3a3937');q.addColorStop(1,'#121212');R0(q,4.8,6,10.4,62,4);for(const y of[18,36,55])R0('rgba(140,130,118,.25)',4.8,y,10.4,.7);R0('#24221f',7.4,33,5.2,7,2.4);R0('#6a6660',8.2,34,1.3,5,.6);for(let i=0;i<34;i++)R0(`rgba(${i%2?'96,58,36':'14,12,11'},.28)`,5+hsh(i,3,28)*9,8+hsh(i,4,28)*56,1+hsh(i,5,28)*1.6,1+hsh(i,6,28)*5)});
function drawGleisU(){if(!GB)return;const T0=GB.L.bahnsteig;
 for(const z of GB.z){if(z.st==='durch')continue;for(let i=z.d.wag;i>=0;i--){const[x,y,a]=gbTeil(z,i);if(y<-XT-60||y>H+XB+60)continue;g.save();g.translate(x+4,y+5);g.rotate(a);g.fillStyle='rgba(0,0,0,.34)';g.fillRect(-6.5,i?-35:-40,13,i?70:80);g.restore();rot(i?z.d.art==='kess'?S.kess2:S.wag2:S.lok2,x,y,a);
   if(z.loch.length||z.br.includes(i)||z.hit>0||z.st==='aus'){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#0b0a0a';for(const[j,u,v]of z.loch)if(j===i)g.fillRect(u-.7,-v-.7,1.6,1.6);if(z.br.includes(i)||z.st==='aus'&&!i){g.fillStyle='rgba(14,12,11,.58)';g.beginPath();g.ellipse(0,0,6,26,0,0,TAU);g.fill()}if(z.hit>0){g.fillStyle='rgba(230,220,190,.2)';g.fillRect(-6,-34,12,68)}
    g.restore()}}
  if(z.leute.length&&z.st!=='aus')for(const p of z.leute){if(p.da||p.x<T0[2]+21)continue;const y=H+TER.D-p.d;if(y<-XT-10||y>H+XB+10)continue;const l=p.l;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(p.x-1.4,y+.8,3.4+l*3,1.7);g.fillStyle=p.w%2?'#2f3440':'#4a4438';if(l>.4)g.fillRect(p.x-3.4,y-1,6.8,2.4);else{g.beginPath();g.arc(p.x,y,1.9,0,TAU);g.fill()}g.fillStyle=p.w%3?'#a58f74':'#c8bda0';g.beginPath();g.arc(p.x+(l>.4?3.6:0),y-(l>.4?0:.9),1.25,0,TAU);g.fill()}}
 /* der Schatten läuft der Mustang voraus */
 for(const e of en)if(e.d.ai==='blitz'&&!e.dead){const s=S[e.d.s+'s'];if(!s)continue;const u=e.ab?0:cl2((e.L-40)/620,0,1),l=e.ab?0:460*u,x=e.x+Math.cos(e.hd)*l+8+10*(e.gs-.8),y=e.y+Math.sin(e.hd)*l+12+18*(e.gs-.8);if(x<-70||x>W+70)continue;rot(s,x,y,e.rot,.62-.2*u,.86+.3*u)}}
function drawGleisO(){if(!GB)return;for(const z of GB.z)for(const r of z.rauch){const u=r.t/2.8,q=(r.k?4:5)+(r.k?20:21)*u;if(!r.k){g.globalAlpha=.5*(1-u)**2;g.drawImage(S.sm,r.x+r.s*u*2+30*u-q*.7,H+TER.D-r.d-q*.7,1.4*q,1.4*q)}g.globalAlpha=(r.k?.5:.36)*(1-u);g.drawImage(S.fm,r.x+r.s*u*2.6+30*u-q,H+TER.D-r.d-q,2*q,2*q)}g.globalAlpha=1}
/* Winkel am Bildrand, solange der Schatten allein unterwegs ist */
function drawGleisW(){if(!GB)return;for(const e of en)if(e.d.ai==='blitz'&&!e.dead&&!e.ab&&e.L>60){const pl=.55+.45*Math.sin(lt*22);g.strokeStyle=`rgba(176,72,52,${.4+.4*pl})`;g.lineWidth=2;
  if(onScr(e,-6)){const r=e.d.r*1.15*e.gs;g.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(e.x+sx*r,e.y+sy*r*.55);g.lineTo(e.x+sx*r,e.y+sy*r);g.lineTo(e.x+sx*r*.55,e.y+sy*r)}g.stroke()}
  else{const x=cl2(e.x,16,W-16),y=cl2(e.y,16-XT+SAT,H+XB-16);g.save();g.translate(x,y);g.rotate(Math.atan2(e.y-y,e.x-x));g.beginPath();g.moveTo(8,0);g.lineTo(-6,-8);g.lineTo(-2,0);g.lineTo(-6,8);g.closePath();g.fillStyle=`rgba(176,72,52,${.5+.4*pl})`;g.fill();g.restore()}}}
/* ---- Anzeige: ein Balken je Zug ---- */
function gbHud(){const I=GB;I.z.forEach((z,i)=>{const x=14+i*150,aus=z.st==='aus',ok=z.st==='durch';bar(x,40,132,6,aus?1:ok||z.st==='faehrt'?1:z.p,aus?'#7a3228':ok?'#8a9a6a':z.st==='faehrt'?'#b89a5a':'#9a8a62');if(gbDa(z)&&z.hp<z.mhp){g.fillStyle='#b04a3a';g.fillRect(x,47,132*(1-z.hp/z.mhp),2)}
  T(z.d.n,x,62,11,aus?'#c45a4c':ok?'#9aa07a':z.d.heim?'#ece6da':'#cfc6b4');T(aus?'steht':ok?'durch':z.st==='faehrt'?'fährt':z.an?z.leute.length?z.drin+'/'+z.leute.length:'Dampf':'',x+132,62,10,'#a09a8a','right')});
 const r=I.L.ende-lt;if(!I.frei&&r<I.L.ende-20&&r>0)T('Mustangs noch '+Math.floor(r/60)+':'+String(Math.floor(r%60)).padStart(2,'0'),W-14,28,13,'#b89a5a','right')}
/* ---- Ausgang ---- */
function gbEnde(){const b=LEVELS[lvl].base||LEVELS[lvl].id,h=GB.z.find(z=>z.d.heim),n=st==='play'&&P.dead<=0&&GB.fertig?gbDurch():GB.z.filter(z=>z.st==='durch').length;if(h.st!=='aus'&&(h.st==='durch'||GB.fertig))objSet('n1','ok');else objSet('n1','fail');objSet('n2',GB.koji&&(GB.not>0||GB.fertig)?'ok':'fail');return{[b+'_zug']:n,[b+'_nagano']:h.st!=='aus'&&(h.st==='durch'||GB.fertig)?1:0,[b+'_koji']:GB.koji}}
function gbSchluss(){GB.fertig=1;const n=gbDurch(),need=LEVELS[lvl].goal.need[dif];endMission(n>=need,'Zu viele Züge verloren')}
const gbRows=()=>{const h=GB.z.find(z=>z.d.heim);return[['Züge durchgekommen',(GB.fertig?gbDurch():GB.z.filter(z=>z.st==='durch').length)+' von '+GB.z.length],['Der Zug nach Nagano',h.st==='aus'?'getroffen':h.st==='durch'||GB.fertig?'durch':'wartet'],['Anflüge gestört',GB.ab+' von '+GB.an],['Mustangs abgeschossen',P.kills],['Kōji',GB.koji?'zurück in Atsugi':'zurück, angeschossen'],['Munition übrig',String(P.ca)],['Zustand der Maschine',Math.max(0,Math.round(P.hp/P.hpm*100))+' %']]};

/* ===== DER KINDERZUG (Mission 11): ein Evakuierungszug über die Kantō-Ebene, Corsairs im Tiefflug =====
   Level.bahn = { wag: Zahl der Wagen, hp: Zustand je Schwierigkeit, wald: [[d1, d2]] Strecke unter Zedern, bruecke: d, sag: Funksprüche }.
   Gleis: terrain.zug (Stützpunkte, siehe zPos in 08-uebung.js). Der Zug fährt so schnell, wie der Boden zieht; BZ.y schiebt ihn langsam im Bild nach vorn oder zurück.
   Lok und Wagen stehen als eigene Einheiten in al (own, zug = Nummer, 0 = Lok), damit die Tiefangreifer sie wie Schiffe anfliegen. Alle zahlen auf einen gemeinsamen Zustand ein (BZ.hp),
   die Lok voll, die Wagen zu zwei Dritteln. Bekommt ein Wagen zu viel ab, fängt er Feuer (Nebenziel n1). Unter Zedern (BZ.deck) schließt der Lokführer den Regler: kein Rauch, keine Ziele.
   Vor jedem Tiefangriff pfeift die Lok zweimal kurz: Wer hinhört, weiß früher Bescheid als der, der hinsieht.
   Bleibt der Zug stehen (BZ.aus), laufen kleine Figuren in den Graben. Getroffene Menschen werden nicht gezeigt. */
let BZ=null;
const bzInit=L=>{BZ=null;if(!L.bahn)return;const B=L.bahn,hp=B.hp[dif];BZ={L:B,hp,mhp:hp,y:H+XB+70,zy:H+XB+70,q:0,deck:0,aus:0,at:0,pf:0,pk:0,dampf:0,sm:0,rauch:[],leute:[],tuch:0,lose:0,sag:{},br:null};bzOrt();
 for(let i=0;i<=B.wag;i++){const D=AL[i?'wagen':'lok'];al.push({k:i?'wagen':'lok',d:D,own:1,zug:i,x:0,y:9e3,hp:i?B.feuer:1,mhp:i?B.feuer:1,st:'ship',t:0,hit:0,rot:0,gs:1,loch:[]})}bzSetz()};
/* Weglänge auf dem Gleis zu einem Kartenweg d (die Strecke läuft immer nach Norden) */
function bzQ(d){const p=TER.L.zug;let q=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<=b[1]||i===p.length-2)return q+l*(d-a[1])/(b[1]-a[1]);q+=l}return q}
const bzOrt=()=>{BZ.q=bzQ(H+TER.D-BZ.y)};
const BZL=[0,78,72]; // Abstand Lok zu Wagen 1 und Wagen zu Wagen in px (rund vier Pixel je Meter)
const bzTeil=i=>zPos({pts:TER.L.zug},BZ.q-(i?BZL[1]+(i-1)*BZL[2]:0));
const bzPct=()=>Math.max(0,Math.round(BZ.hp/BZ.mhp*100)),bzWagen=()=>al.filter(a=>a.zug!=null);
function bzSetz(){for(const a of bzWagen()){const[x,y,w]=bzTeil(a.zug);a.x=x;a.y=y;a.rot=w}}
/* Treffer am Zug (aus shipHit): m = 1 Dauerfeuer, sonst eine Bombe */
function zugHit(a,dm,m){if(!BZ||BZ.aus||BZ.deck||BZ.heil)return;const w=dm*DIF[dif].ad*1.5*(a.zug?.66:1);BZ.hp-=w;a.hp-=w;if(!m||R()<.12){a.hit=.08;snd('hitShip',{x:a.x,y:a.y,rj:.2,v:.7})}
 const s=rr(-26,26),x=a.x+Math.sin(a.rot)*s,y=a.y-Math.cos(a.rot)*s;if(!m||R()<.3){hitFx(x+rr(-4,4),y,.7);if(a.loch.length<14&&R()<.5)a.loch.push([rr(-4,4),s])}
 for(let i=0;i<2;i++)if(R()<.12)fx.push({x:a.x+rr(-26,26),y:a.y+rr(-30,30),vx:rr(-14,14),vy:V,life:.8,m:.8,r:rr(5,9),k:1}); // Erde spritzt neben dem Gleis
 if(!a.zug&&BZ.hp<BZ.mhp*.6&&!BZ.leck){BZ.leck=1;snd('dampf',{x:a.x,y:a.y});if(BZ.L.sag.leck)radio(...BZ.L.sag.leck)}
 if(a.zug&&a.hp<=0&&!a.brennt){a.brennt=1;if(!BZ.sag.feuer){BZ.sag.feuer=1;objSet('n1','fail');radio(...BZ.L.sag.feuer)}}
 if(BZ.hp<=0)zugHalt('Der Zug steht')}
function zugHalt(why){if(BZ.aus)return;BZ.aus=1;BZ.hp=0;const l=bzWagen()[0];snd('dampf',{x:l.x,y:l.y});snd('boomS',{x:l.x,y:l.y});P.cf=0;if(BZ.L.sag.halt)radio(...BZ.L.sag.halt);
 for(const a of bzWagen())if(a.zug)for(let i=0;i<9;i++){const s=i%2?1:-1;BZ.leute.push({x:a.x+s*7,y:a.y+rr(-28,28),vx:s*rr(20,34),vy:rr(-7,7),t:-1.6-R()*2.2,z:rr(46,100),l:0})}
 for(const e of en)if(e.d.ai==='strafer')e.bombed=1;ev.push({t:7,f:()=>endMission(0,why)})}
function pfeif(n=2){if(!BZ||BZ.pk>0)return;const l=bzWagen()[0];BZ.pk=3;for(let i=0;i<n;i++)ev.push({t:i*.42,f:()=>{snd('pfiff',{x:l.x,y:cl2(l.y,0,H)});BZ.dampf=.3}})}
Object.assign(MEV,{
 pfeif(o){pfeif(o.n)},
 gruss(){if(BZ.aus)return;BZ.tuch=1;BZ.heil=1;const l=bzWagen()[0];snd('pfiffl',{x:l.x,y:l.y});BZ.dampf=1.6}, // außer Gefahr: Fenster auf, ein langer Pfiff
 zugy(o){BZ.zy=o.y},
 /* die Brücke: Bomben suchen sie, bis der letzte Wagen drüben ist; danach fällt ein Feld (sturz) */
 brueckeda(){BZ.br={hp:BZ.L.bhp[dif],mhp:BZ.L.bhp[dif]}},
 sturz(){if(BZ.aus)return;const x=BZ.L.bx,y=H+TER.D-BZ.L.bruecke;BZ.br=null;boom(x,y,1.8);boom(x-20,y+30,1.2);shk=9;for(let i=0;i<5;i++)ev.push({t:i*.16,f:()=>splash(x+rr(-60,60),H+TER.D-BZ.L.bruecke+rr(-60,60),1.5)});BZ.luecke=1},
});
function upZug(dt){if(!BZ||st!=='play'&&st!=='over')return;BZ.at+=dt;BZ.pk-=dt;BZ.dampf-=dt;
 const l=bzWagen()[0],d=H+TER.D-l.y;BZ.deck=(BZ.L.wald||[]).some(([a,b])=>d>a+20&&d<b)?1:0;
 if(BZ.aus){BZ.brems=Math.min(1,(BZ.brems||0)+dt/2.6);BZ.y+=V*BZ.brems*dt}
 else{const z=BZ.zy+(1-BZ.hp/BZ.mhp)*70;BZ.y+=cl2((z-BZ.y)*.5,-70,40)*dt} // angeschlagen fällt der Zug etwas zurück
 bzOrt();bzSetz();
 /* Rauch: dicht und dunkel unter Last, weißer Dampf bei Schaden, im Wald nichts */
 const f=!BZ.deck&&!BZ.aus;if((BZ.sm-=dt)<=0&&l.y<H+XB+60){BZ.sm=.075;const sx=l.x+Math.sin(l.rot)*25,sy=l.y-Math.cos(l.rot)*25;
  if(f)BZ.rauch.push({x:sx,d:H+TER.D-sy,t:0,s:rr(-5,5),k:0});if(BZ.leck||BZ.aus||BZ.dampf>0)BZ.rauch.push({x:l.x+rr(-6,6),d:H+TER.D-l.y+rr(-4,18),t:0,s:rr(-26,26),k:1})}
 for(const r of BZ.rauch)r.t+=dt;while(BZ.rauch.length&&BZ.rauch[0].t>2.8)BZ.rauch.shift();
 for(const a of bzWagen())if(a.brennt&&a.y<H+XB+60){if(R()<dt*8)fx.push({x:a.x+rr(-5,5),y:a.y+rr(-16,16),vx:rr(6,18),vy:V*.7,life:1.6,m:1.6,r:rr(7,12),k:1,dk:1});if(R()<dt*9)fx.push({x:a.x+rr(-5,5),y:a.y+rr(-16,16),vx:0,vy:0,life:.3,m:.3,r:rr(4,7),k:6})}
 for(const p of BZ.leute){p.y+=V*dt;p.t+=dt;if(p.t>0&&p.l<p.z){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l+=Math.abs(p.vx)*dt}}
 /* Warnpfiff, sobald ein neuer Tiefangreifer auf den Zug zuhält */
 if(!BZ.aus)for(const e of en)if(e.d.ai==='strafer'&&!e.gep&&!e.dead&&e.y>-XT-60&&e.tg&&e.tg.zug!=null){e.gep=1;pfeif(2)}
 /* Bombentreffer an der Brücke, solange der Zug noch nicht drüben ist */
 if(BZ.br&&!BZ.aus){if(BZ.br.hp<=0){BZ.luecke=1;BZ.br=null;zugHalt('Die Brücke ist getroffen')}}}
/* Brücke als Ziel der Bomber (terrain.own) */
function brueckeHit(a,dm){if(!BZ||!BZ.br||BZ.aus)return;BZ.br.hp-=dm*DIF[dif].ad*1.5;a.hit=.1;shk=Math.max(shk,4)}
/* ---- Bilder: Lok und Wagen von oben, im Maßstab des Gleises ---- */
const S4=(w,h,f)=>{const c=spr(w*4,h*4,x=>{x.scale(4,4);f(x)});c.k=4;return c};
S.lok2=S4(22,86,x=>{const R0=(c,a,b,w,h,r=0)=>{x.fillStyle=c;x.beginPath();if(r&&x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.fill()};
 R0('#17181a',4.6,3,12.8,54,1.5);R0('#26282a',4.6,6,1.2,44);R0('#0e0f10',16.2,6,1.2,44); // Umlauf mit Rauchleitblechen
 const q=x.createLinearGradient(6,0,16,0);q.addColorStop(0,'#1d1f21');q.addColorStop(.32,'#565a5c');q.addColorStop(.5,'#303335');q.addColorStop(1,'#0f1011');R0(q,6.6,2,8.8,41,3); // Kessel mit Lichtkante
 R0('#0a0a0b',4,5,1.1,12);R0('#3a3d3f',16.9,5,1.1,12);for(const y of[11,20,29,38])R0('rgba(150,154,152,.28)',6.6,y,8.8,.6);
 x.fillStyle='#050505';x.beginPath();x.arc(11,8,2.5,0,TAU);x.fill();x.strokeStyle='#5a5e60';x.lineWidth=.6;x.stroke();R0('#3b3e40',8.7,16,4.6,11,2.2);R0('#6a6e6e',9.4,17,1.2,9,.6);R0('#7c6a3a',10.2,30,1.6,2.4,.6); // Schornstein, Dom, Pfeife
 R0('#1b1c1e',4,43,14,12,1);R0('#2f3234',4.6,43.6,12.8,5,1);R0('#0c0c0d',8,49,6,3); // Führerhaus
 R0('#141516',4.4,58,13.2,25,1);R0('#25272a',5,58.6,1,24);R0('#0a0a0b',6.6,60,8.8,13,1);for(let i=0;i<60;i++)R0(i%3?'#1c1c1d':'#3a3a3b',7+hsh(i,1,5)*7.4,60.6+hsh(i,2,5)*11.4,1.1,.9);R0('#202224',6.6,75,8.8,7,1);x.strokeStyle='#4a4d4f';x.lineWidth=.5;x.beginPath();x.arc(11,78.4,1.6,0,TAU);x.stroke()}); // Tender mit Kohle
S.wag2=S4(20,74,x=>{const R0=(c,a,b,w,h,r=0)=>{x.fillStyle=c;x.beginPath();if(r&&x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.fill()};
 R0('#101010',7,0,6,74);R0('#3a2a20',3.6,2,12.8,70,1.4);const q=x.createLinearGradient(4,0,16,0);q.addColorStop(0,'#4a4c4b');q.addColorStop(.35,'#6e706c');q.addColorStop(.55,'#5c5e5b');q.addColorStop(1,'#2f3130');R0(q,4.4,2.6,11.2,68.8,1.6); // Dach, darunter ein Streifen brauner Wagenkasten
 for(let y=6;y<70;y+=5.6)R0('rgba(20,20,20,.22)',4.4,y,11.2,.35);for(let y=9;y<68;y+=11){R0('#2a2c2b',8.6,y,2.8,3.6,.8);R0('#7d807b',8.8,y,.8,3.4,.4)}
 for(let i=0;i<46;i++)R0(`rgba(${i%2?'24,22,20':'150,148,140'},.12)`,4.6+hsh(i,3,8)*10,3+hsh(i,4,8)*66,1+hsh(i,5,8)*2,1+hsh(i,6,8)*4)}); // Ruß und Reif
S.zkro=[0,1,2,3].map(k=>S4(18,18,x=>{x.fillStyle='rgba(10,14,12,.5)';x.beginPath();x.arc(11,12,5.4,0,TAU);x.fill();for(let i=0;i<46;i++){const a=hsh(i,k,21)*TAU,q=Math.sqrt(i/46)*4.6,X=9+Math.cos(a)*q,Y=9+Math.sin(a)*q,l=.62-.5*(Math.cos(a)*.6+Math.sin(a)*.6)*q/4.6+.3*hsh(i,k,24);x.fillStyle=k===3?`rgb(${70*l|0},${64*l|0},${50*l|0})`:`rgb(${30*l|0},${43*l|0},${33*l|0})`;x.beginPath();x.arc(X,Y,1+hsh(i,k,23)*.8,0,TAU);x.fill()}})); // Zedernkronen, die über das Gleis hängen
function drawZug(){if(!BZ)return;const W0=bzWagen();
 if(BZ.luecke){const y=H+TER.D-BZ.L.bruecke;if(y<H+XB+80){g.fillStyle='#3a4446';g.fillRect(BZ.L.bx-14,y-34,28,62);g.strokeStyle='#23282a';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(BZ.L.bx+s*11,y-36);g.lineTo(BZ.L.bx+s*22+6,y-12);g.lineTo(BZ.L.bx+s*13,y+30);g.stroke()}g.fillStyle='rgba(210,214,208,.35)';g.fillRect(BZ.L.bx-22,y+20,48,3)}}
 for(let i=W0.length-1;i>=0;i--){const a=W0[i];if(a.y<-XT-60||a.y>H+XB+60)continue;const s=i?S.wag2:S.lok2;
  g.save();g.translate(a.x+4,a.y+5);g.rotate(a.rot);g.fillStyle='rgba(0,0,0,.32)';g.fillRect(-6.5,i?-35:-40,13,i?70:80);g.restore();rot(s,a.x,a.y,a.rot);
  if(a.loch.length||a.brennt||a.hit>0||BZ.tuch){g.save();g.translate(a.x,a.y);g.rotate(a.rot);g.fillStyle='#0b0a0a';for(const[x,y]of a.loch)g.fillRect(x-.7,-y-.7,1.5,1.5);
   if(a.brennt){g.fillStyle='rgba(14,12,11,.62)';g.beginPath();g.ellipse(0,0,6,24,0,0,TAU);g.fill()}if(a.hit>0){g.fillStyle='rgba(230,220,190,.28)';g.fillRect(-6,-34,12,68)}
   if(BZ.tuch&&i&&!a.brennt)for(let k=0;k<10;k++){const s=k%2?1:-1,y=-30+k*6.6,w=Math.sin(lt*9+k*2.1+i)*1.6;g.strokeStyle='#d8c3a4';g.lineWidth=1.3;g.beginPath();g.moveTo(s*6,y);g.lineTo(s*(10.5+w*.4),y-2+w);g.stroke();g.fillStyle='#e2cfb2';g.fillRect(s*(10.5+w*.4)-.9,y-3+w,1.8,1.8)} // Arme aus den Fenstern
   if(BZ.tuch&&i===2){const u=lt*7;g.strokeStyle='#a3392a';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(6,-4);for(let k=1;k<8;k++)g.lineTo(6+k*3.2,-4+k*1.9+Math.sin(u-k*.9)*k*.55);g.stroke()} // das rote Tuch
   g.restore()}}
 for(const p of BZ.leute)if(p.t>-.2){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(p.x,p.y+1,3.4,1.6);g.fillStyle='#2b2f3a';g.beginPath();g.arc(p.x,p.y,1.7,0,TAU);g.fill();g.fillStyle='#8d8068';g.beginPath();g.arc(p.x,p.y-.8,1.15,0,TAU);g.fill()}
 for(const[a,b]of BZ.L.wald||[]){const n=Math.floor((b-a)/9);for(let i=0;i<n;i++){const d=a+i*9,y=H+TER.D-d;if(y<-XT-30||y>H+XB+30)continue;const[x]=zPos({pts:TER.L.zug},bzQ(d));for(let s=-1;s<2;s++){if(hsh(i,s,34)<(s?.12:.3))continue;rot(S.zkro[(i*3+s+1)%4],x+s*9+8*(hsh(i,s,31)-.5),y+8*(hsh(i,s,32)-.5),0,1,.8+.55*hsh(i,s,33))}}} // dichte Kronen: vom Zug sind nur Stücke zu sehen
 for(const r of BZ.rauch){const u=r.t/2.8,q=(r.k?4:5)+(r.k?20:19)*u;if(!r.k){g.globalAlpha=.5*(1-u)**2;g.drawImage(S.sm,r.x+r.s*u*2+34*u-q*.7,H+TER.D-r.d-q*.7,1.4*q,1.4*q)}g.globalAlpha=(r.k?.5:.36)*(1-u);g.drawImage(S.fm,r.x+r.s*u*2.6+34*u-q,H+TER.D-r.d-q,2*q,2*q)}g.globalAlpha=1}
/* ---- Anzeige ---- */
function bzHud(){const q=BZ.hp/BZ.mhp;bar(14,42,150,8,q,q>.6?'#8a9a6a':q>.3?'#d0a060':'#b04a3a');T(BZ.aus?'Der Zug steht':BZ.deck?'Zug · unter Bäumen':'Zug',172,51,12,q>.3?'#cfc6b4':'#c45a4c');
 if(BZ.br){const b=BZ.br.hp/BZ.br.mhp;bar(212,42,74,8,b,b>.5?'#8a9a6a':'#b04a3a');T('Brücke',293,51,12,'#cfc6b4')}}
const bzRows=()=>[['Abschüsse',P.kills],['Zustand des Zuges',bzPct()+' %'],['Wagen in Brand',bzWagen().filter(a=>a.brennt).length+' von '+BZ.L.wag],['Trefferquote',P.shots?Math.round(P.hits/P.shots*100)+' %':'–'],['Munition übrig',P.mg+' / '+P.ca],['Eigene Jäger verloren',al.filter(a=>a.jagd&&a.lost).length],['Zustand der Maschine',Math.max(0,Math.round(P.hp/P.hpm*100))+' %']];

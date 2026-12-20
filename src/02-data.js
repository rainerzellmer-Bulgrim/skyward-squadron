/* ===== DATEN: hier ausbauen (Waffen, Flugzeuge, Gegner, Level) ===== */
const sh=(x,y,vx,vy,d,k,c)=>pb.push({x,y,vx,vy,d,k,c});
/* Waffen als Daten. Schuss = [dx,dy,vx,vy,Schaden,Art]; lv[i] = Schüsse pro Stufe i+1 */
const row=(xs,v,d,k)=>xs.map(x=>[x,-26,0,-v,d,k]);
const fan=(n,st,v,d,k)=>Array.from({length:n},(_,i)=>{const a=(i-(n-1)/2)*st;return[0,-22,Math.sin(a)*v,-Math.cos(a)*v,d,k]});
const rk=n=>[[0,-26,0,-900,1,0],...Array.from({length:n},(_,i)=>{const s=i%2?1:-1;return[s*(10+(i>>1)*8),-8,s*(80+(i>>1)*60),-300,3,2]})];
/* Waffen als Daten. kind bestimmt das Verhalten (08-weapons.js), lv die 6 Kristall-Ausbaustufen */
const WP=[
 {id:'vulcan',n:'VULKAN',kind:'pattern',rate:.1,lv:[row([0],900,1,0),row([-7,7],900,1,0),row([-12,0,12],900,1,0),row([-16,-5,5,16],900,1,0),row([-18,-9,0,9,18],900,1,0),row([-20,-12,-4,4,12,20],900,1,0)]},
 // Fächer leuchtender Sichelklingen, die durch Gegner schneiden
 {id:'blade',n:'WINDKLINGE',kind:'blade',rate:.17,lv:[{n:3,sp:.13,d:1.6},{n:3,sp:.2,d:2},{n:5,sp:.14,d:2},{n:5,sp:.18,d:2.4},{n:7,sp:.13,d:2.4},{n:9,sp:.12,d:2.6}]},
 // Bordkanone im Takt von rate, dazu zielsuchende Raketensalven mit Flächenschaden
 {id:'swarm',n:'SCHWARMRAKETEN',kind:'swarm',rate:.12,salvo:.6,lv:[{m:2,d:4},{m:2,d:5},{m:4,d:5},{m:4,d:6},{m:6,d:6},{m:8,d:6.5}]},
 // Dauerstrahl bis zum ersten Gegner, heizt auf demselben Ziel auf (Schaden pro Sekunde)
 {id:'ion',n:'IONENSTRAHL',kind:'beam',rate:.05,lv:[{w:6,dps:14},{w:8,dps:22},{w:10,dps:30},{w:12,dps:40},{w:14,dps:52,side:1},{w:16,dps:64,side:1}]},
 // sofort treffende Blitze auf die nächsten Ziele, springen weiter (siehe chain)
 {id:'chain',n:'KETTENBLITZ',kind:'chain',rate:.22,lv:[{t:1,d:3.5},{t:1,d:5},{t:2,d:5},{t:2,d:6.5},{t:3,d:7},{t:4,d:7.5}]}];
const PL=[{id:'hornet',n:'HORNET',sp:330,bombs:3,hp:100,sh:30,ar:0,w:0,s:'hornet',d:'Ausgewogen',cost:0},{id:'falcon',n:'FALCON',sp:420,bombs:2,hp:80,sh:25,ar:0,w:1,s:'falcon',d:'Schnell',cost:8},{id:'kestrel',n:'KESTREL',sp:340,bombs:3,hp:100,sh:30,ar:0,w:2,s:'kestrel',d:'Zielsuchend',cost:14},{id:'aegis',n:'AEGIS',sp:300,bombs:3,hp:140,sh:45,ar:10,w:3,s:'aegis',d:'Robust',cost:20},{id:'tempest',n:'TEMPEST',sp:350,bombs:3,hp:90,sh:40,ar:0,w:4,s:'tempest',d:'Experimentell',cost:26}];
/* Gold-Upgrades (Zahlenwerte, max Stufe 10), Kristall-Ausbaustufen der Waffe, Drohnen */
const STATS={dmg:{n:'Schaden pro Schuss',b:100},crit:{n:'Crit-Chance',b:140},critm:{n:'Crit-Multiplikator',b:160},rate:{n:'Feuerrate',b:120},engine:{n:'Triebwerk',b:80},hull:{n:'Panzerung (HP)',b:100},armor:{n:'Rüstung (Schadensminderung)',b:150},shield:{n:'Schild (Kapazität)',b:100},srech:{n:'Schild-Aufladung',b:130},ult:{n:'Ultima-Stärke',b:120},loot:{n:'Beutegier (Gold)',b:200}};
/* Gold-Werte der einzelnen Waffen (zusätzlich zu STATS) */
const WST={blade:{pierce:{n:'Durchschlag',b:150},bsize:{n:'Klingenbreite',b:130}},swarm:{blast:{n:'Sprengradius',b:140},reload:{n:'Salven-Takt',b:150}},
 ion:{focus:{n:'Fokus (Aufheizen)',b:150},width:{n:'Strahlbreite',b:130}},chain:{chain:{n:'Blitz-Sprünge',b:150},chainp:{n:'Sprung-Wahrscheinlichkeit',b:150},chainr:{n:'Sprung-Reichweite',b:120}}};
const WSTALL=Object.assign({},...Object.values(WST));
const STAGEC=[2,3,5,8,12],SC=(k,l)=>Math.round((STATS[k]||WSTALL[k]).b*1.1**l);
const DRN={shot:{n:'SPATZ',d:'Feuert Dauerschüsse',cost:5,b:80},homing:{n:'WESPE',d:'Zielsuchende Raketen',cost:7,b:100},guard:{n:'WÄCHTER',d:'Fängt gegnerische Schüsse ab',cost:6,b:90},medic:{n:'MEDIC',d:'Heilt dich regelmäßig',cost:8,b:110}};
const EN={
 scout:{bd:0,ram:8,hp:1,sc:100,s:'scout',r:20,vy:170,ai:'sine'},
 raider:{bd:9,ram:12,hp:3,sc:250,s:'raider',r:23,vy:130,ai:'strafe',rate:1.7,fire:{n:1,sp:0,v:230,oy:10}},
 diver:{bd:0,ram:14,hp:1,sc:150,s:'diver',r:17,vy:90,ai:'dive'},
 bomber:{bd:11,ram:30,hp:18,sc:900,s:'bomber',r:48,vy:50,ai:'line',rot:0,rate:1.5,fire:{n:3,sp:.28,v:210,oy:30}},
 boat:{bd:12,ram:10,hp:6,sc:400,s:'boat',r:26,vy:0,ai:'boat',g:1,dv:-18,wr:16,wl:42,wu:340,rot:0,tu:[[0,6]],ts:'tur_aa',ship:1,rate:2.2,fire:{n:1,sp:0,v:200,oy:6,at:'ta'}},
 ace:{bd:7,ram:12,hp:4,sc:300,s:'ace',r:17,vy:200,ai:'sine',f:4,rate:1.4,fire:{n:3,sp:.12,v:260,oy:8}},
 gunship:{bd:12,ram:40,hp:40,sc:2500,s:'gunship',r:44,vy:45,ai:'line',rot:0,rate:1.1,fire:{n:5,sp:.2,v:200,oy:36},kr:[.5,2]},
 bunker:{bd:10,ram:10,hp:12,sc:700,s:'bunker',r:30,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_mid',rate:2,fire:{n:5,sp:.22,v:170,oy:0,at:'ta'}},
 flak:{bd:8,ram:10,hp:3,sc:200,s:'flak',r:19,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_aa',rate:.9,fire:{n:1,sp:0,v:250,oy:0,at:'ta'}},
 cruiser:{bd:14,ram:20,hp:45,sc:3000,s:'cruiser',r:55,dv:-30,wr:28,wl:84,wu:780,ai:'ground',g:1,rot:0,tu:[[0,-48],[0,10],[0,56]],ts:'tur_mid',ship:1,rate:1.3,fire:{n:3,sp:.3,v:190,oy:0,at:'ta'},kr:[.6,3]},
 /* Bosse: Waffenzonen (parts) zuerst zerstören, dann ist der Kern verwundbar.
    m = Montagepunkt im Modell (Plane3D.MODELS[...].mounts), s = Bild des Teils, hull = Form der Panzerung (2 Ellipse, 4 kastig) */
 boss:{bd:14,ram:0,hp:160,sc:12000,s:'battleship',r:26,ai:'boss',g:1,rot:0,boss:1,ship:1,wl:160,name:'Eiserner Leviathan',m:1,kr:[1,6],move:'cruise',hx:31,hy:172,hull:4,smoke:[8,9],
  parts:[{m:0,s:'tur_heavy',hp:70,r:22,sc:900,rate:2.4,fire:{n:3,sp:.18,v:190,k:1}},{m:1,s:'tur_heavy',hp:70,r:22,sc:900,rate:2.7,fire:{n:3,sp:.18,v:190,k:1}},
   {m:2,s:'tur_aa',hp:26,r:13,sc:300,rate:.9,fire:{n:1,sp:0,v:270}},{m:3,s:'tur_aa',hp:26,r:13,sc:300,rate:1,fire:{n:1,sp:0,v:270}},
   {m:4,s:'tur_aa',hp:26,r:13,sc:300,rate:.95,fire:{n:1,sp:0,v:270}},{m:5,s:'tur_aa',hp:26,r:13,sc:300,rate:1.05,fire:{n:1,sp:0,v:270}},
   {m:6,s:'tur_rocket',hp:45,r:15,sc:500,rate:3.2,fire:{ring:12,v:150},rot:0}],core:{m:7}},
 /* Träger: Flak und Mittelartillerie an den Seiten, das Katapult schießt laufend Jäger ab (launch), Kern ist die Brücke auf der Insel */
 boss2:{bd:16,ram:0,hp:220,sc:16000,s:'carrier',r:24,ai:'boss',g:1,rot:0,boss:1,ship:1,wl:158,name:'Flugträger Basilisk',m:.85,kr:[1,9],move:'cruise',cx:250,ax:72,hx:34,hy:170,hull:4,smoke:[8],
  parked:[[-1.25,-7.9],[1.25,-7.9],[-1.25,-10.2],[1.25,-10.2],[-1.25,-12.3],[1.25,-12.3]],
  parts:[{m:0,s:'tur_aa',hp:30,r:13,sc:300,rate:.9,fire:{n:2,sp:.12,v:260}},{m:1,s:'tur_aa',hp:30,r:13,sc:300,rate:.95,fire:{n:2,sp:.12,v:260}},
   {m:2,s:'tur_aa',hp:30,r:13,sc:300,rate:1,fire:{n:2,sp:.12,v:260}},{m:3,s:'tur_aa',hp:30,r:13,sc:300,rate:1.05,fire:{n:2,sp:.12,v:260}},
   {m:4,s:'tur_mid',hp:65,r:16,sc:700,rate:2.1,fire:{n:3,sp:.2,v:210,k:1}},{m:5,s:'tur_mid',hp:65,r:16,sc:700,rate:2.3,fire:{n:3,sp:.2,v:210,k:1}},
   {m:6,s:'catapult',hp:90,r:20,sc:1200,rot:0,launch:'scout',rate:3.4}],core:{m:7}},
 /* Sturmfestung: riesiger Bomber über den Wolken, Geschütztürme auf Rumpf und Flügeln (Montagepunkte in Modelleinheiten des Kampfflugschiffs) */
 boss5:{bd:18,ram:0,hp:320,sc:30000,s:'fortress',r:30,ai:'boss',g:1,air:1,rot:0,boss:1,name:'Sturmfestung',m:.75,kr:[1,16],move:'float',hx:170,hy:110,hull:2,
  mounts:[[0,4.6],[0,2.0],[0,-2.4],[3.75,-0.4],[-3.75,-0.4],[0,-5.0],[0,0.6]],
  parts:[{m:0,s:'tur_cannon',hp:90,r:18,sc:1000,rate:2.2,fire:{n:3,sp:.14,v:230,k:1}},{m:1,s:'tur_quad',hp:55,r:15,sc:600,rate:.8,fire:{n:2,sp:.1,v:260}},{m:2,s:'tur_quad',hp:55,r:15,sc:600,rate:.85,fire:{n:2,sp:.1,v:260}},
   {m:3,s:'tur_quad',hp:50,r:14,sc:500,rate:.9,fire:{n:2,sp:.1,v:250}},{m:4,s:'tur_quad',hp:50,r:14,sc:500,rate:.95,fire:{n:2,sp:.1,v:250}},{m:5,s:'tur_aa',hp:45,r:13,sc:400,rate:1.1,fire:{n:1,sp:0,v:270}}],core:{m:6}},
 /* Panzerzug: fährt im Landlevel Bahnlinie auf den Schienen des Geländes */
 train_boss:{bd:16,ram:0,hp:220,sc:16000,s:'train',r:24,ai:'boss',g:1,rot:0,boss:1,name:'Glutexpress',m:.85,kr:[1,9],move:'rail',hx:17,hy:184,hull:4,smoke:[5],
  parts:[{m:0,s:'tur_rocket',hp:80,r:18,sc:900,rate:2.6,fire:{n:7,sp:.14,v:200},rot:0},{m:1,s:'tur_cannon',hp:90,r:20,sc:1000,rate:2,fire:{n:3,sp:.12,v:230,k:1}},
   {m:2,s:'tur_quad',hp:45,r:14,sc:500,rate:.7,fire:{n:2,sp:.1,v:260}},{m:3,s:'tur_quad',hp:45,r:14,sc:500,rate:.75,fire:{n:2,sp:.1,v:260}}],core:{m:4}},
 boss3:{bd:18,ram:0,hp:300,sc:26000,s:'zeppelin',r:24,ai:'boss',g:1,air:1,rot:0,boss:1,name:'Donnerwal',m:.7,kr:[1,14],move:'float',hx:40,hy:124,hull:2,
  parts:[{m:0,s:'zp_engine',hp:55,r:16,sc:700,rate:1.6,fire:{n:1,sp:0,v:240},rot:0,prop:1,eng:1},{m:1,s:'zp_engine',hp:55,r:16,sc:700,rate:1.7,fire:{n:1,sp:0,v:240},rot:0,prop:1,eng:1},
   {m:2,s:'zp_engine',hp:55,r:16,sc:700,rate:1.65,fire:{n:1,sp:0,v:240},rot:0,prop:1,eng:1},{m:3,s:'zp_engine',hp:55,r:16,sc:700,rate:1.75,fire:{n:1,sp:0,v:240},rot:0,prop:1,eng:1},
   {m:4,s:'tesla',hp:70,r:15,sc:900,rate:2.8,fire:{ring:10,v:160,k:1},rot:0,glow:1},{m:5,s:'tesla',hp:70,r:15,sc:900,rate:3.1,fire:{ring:10,v:160,k:1},rot:0,glow:1},
   {m:6,s:'zp_hatch',hp:60,r:16,sc:800,rate:3.4,fire:{n:3,sp:.3,v:120,k:1},rot:0}],core:{m:7}}};
/* Level als Daten. Welle: t=Zeit, ty=Gegner, n=Anzahl, x/dx=Startpunkt/Abstand, dt=Zeitabstand, o=Optionen, drop={Index:'P'|'W'|'B'}, sc=gestreut */
const L1W=[
 {t:2,ty:'scout',n:5,x:100,dx:70,dt:.45,o:{amp:70},drop:{2:'P'}},
 {t:7,ty:'scout',n:5,x:380,dx:-70,dt:.45,o:{amp:70}},
 {t:12,ty:'raider',x:140},{t:12.8,ty:'raider',x:340,drop:{0:'P'}},
 {t:16,ty:'diver',n:6,x:60,dx:72,dt:.3},
 {t:20,ty:'boat',x:120},{t:21,ty:'boat',x:360,drop:{0:'W'}},
 {t:24,ty:'bomber',x:240,drop:{0:'B'}},
 {t:28,ty:'scout',n:4,x:60,dx:120,dt:.6,o:{amp:50}},
 {t:33,ty:'raider',x:100},{t:33,ty:'raider',x:380},{t:35,ty:'raider',x:240,drop:{0:'P'}},
 {t:38,ty:'boat',x:200},{t:39,ty:'boat',x:320},
 {t:40,ty:'diver',n:7,sc:1,dt:.35},
 {t:46,ty:'bomber',x:140},{t:47,ty:'bomber',x:340,drop:{0:'P'}},
 {t:52,ty:'scout',n:6,x:60,dx:70,dt:.4,o:{amp:80}},
 {t:22,ty:'cruiser',x:240,drop:{0:'C'}},{t:30,ty:'ace',n:3,x:80,dx:160,dt:.5},{t:42,ty:'gunship',x:240,drop:{0:'C'}},
 {t:58,ty:'boss',x:240}];
function expand(L){if(L.gen!=null)return buildL(L.gen,L).sort((a,b)=>a.t-b.t);const s=[];for(const w of L.waves)for(let i=0;i<(w.n||1);i++)s.push({t:w.t+i*(w.dt||0),ty:w.ty,x:w.sc?40+(i*173)%400:w.x+i*(w.dx||0),o:{...w.o,drop:(w.drop||{})[i]||0}});return s.sort((a,b)=>a.t-b.t)}
const D=(w,t)=>({w,t});
function buildL(k,L={}){const s=[],a=(t,ty,x,o)=>s.push({t,ty,x,o});let t=2; // L.noSea: Level ohne Wasser, statt Schiffen kommen Flugzeuge
 for(let w=0;w<13;w++){const m=(w+k*2)%9,n=4+k+(w%3);
  if(m==0)for(let i=0;i<n;i++)a(t+i*.4,'scout',50+i*(380/n),{amp:60+k*12});
  else if(m==1){a(t,'raider',100+w*13%80);a(t+.8,'raider',380-w*17%80,{drop:w%4==1?'P':0})}
  else if(m==2)for(let i=0;i<n+2;i++)a(t+i*.3,'diver',40+(i*173+w*61)%400);
  else if(m==3){if(L.noSea){a(t,'raider',120+w*20%100);a(t+.8,'raider',360-w*7%80,{drop:w%5==3?'W':0})}else{a(t,'boat',120+w*20%100);a(t+1,'boat',300+w*7%80,{drop:w%5==3?'W':0})}}
  else if(m==4)a(t,'bomber',140+w*29%200,{drop:w%2?'B':'P'});
  else if(m==5)for(let i=0;i<n;i++)a(t+i*.35,'scout',430-i*(380/n),{amp:50});
  else if(m==6){} // Stellungen an Land kommen aus dem Gelände (LEVELS[...].terrain.defs)
  else if(m==7)for(let i=0;i<3;i++)a(t+i*.5,'ace',80+i*160);
  else a(t,w%2||L.noSea?'gunship':'cruiser',240,{drop:'C'});
  t+=4.2-k*.3}
 a(t+3,L.boss||'boss'+(k+1),240);return s}
const STORY={intro:[D('','Aurora-Archipel, 1944. Seit dem Frühjahr brennen die Inseln. Die Obsidian-Armada nimmt sich, was sie will.'),D('hale','Voss. Die Armada hat den Aurora-Kern erbeutet. Ohne seine Kristalle stehen unsere Maschinen in einer Woche still.'),D('mara','Dann holen wir ihn zurück. Wo liegt ihre Flotte?'),D('hale','Im Korallenmeer. Du fliegst allein. Von der Dritten Staffel ist gestern niemand zurückgekommen.'),D('sparks','Ich habe die Maschine die ganze Nacht durchgesehen. Bring Gold und Kristalle mit, dann rüste ich im Hangar nach. Und bring sie heil zurück.'),D('mara','Ich verspreche nichts, Sparks. Skyward Squadron, Start.')],
 end:[D('','Der Aurora-Kern ist zurück. Was er gekostet hat, steht auf keiner Karte.'),D('','Am Horizont sammelt sich bereits die nächste Flotte.'),D('','ENDE von KAPITEL 1 – Fortsetzung folgt')]};
/* Gelände je Stage. Kartenweg d in Pixeln (70 px je Sekunde, bis der Endgegner kommt); x 0..480.
   islands: Inseln (r/ry Radius, s Formvariante, h Höhe), coast: Küste links als [d, x], structs: Straßen, Häuser, Stege, Mauern, Leuchtturm,
   defs: Bodenstellungen [Gegner, x, d, Abwurf] – stehen immer auf Land. Schiffe suchen sich beim Erscheinen selbst freies Wasser. */
const fortW=(x,d,s,a=0)=>[[0,s/2,s+5,5],[0,-s/2,s+5,5],[s/2,0,5,s],[-s/2,0,5,s]].map(([ox,od,w,h])=>({t:'wall',x:x+ox*Math.cos(a)-od*Math.sin(a),d:d+ox*Math.sin(a)+od*Math.cos(a),w,h,a}));
const hz=(x,d,w,h,c,a)=>({t:'house',x,d,w,h,c,a}),WALL=[214,206,186],RED=[181,85,58],OCH=[200,150,90];
const TER1={type:'reef',seed:3,reef:1,open:950,
 islands:[{x:425,d:1060,r:46,s:2},{x:255,d:1200,r:20,s:9},
  {x:105,d:1500,r:70,s:3},{x:390,d:1580,r:60,s:4},{x:25,d:2150,r:105,ry:130,s:1},
  {x:85,d:2720,r:80,ry:94,s:5},{x:400,d:2820,r:74,s:6},{x:30,d:3330,r:58,s:11},{x:455,d:3420,r:40,s:12},
  {x:90,d:3990,r:56,s:7},{x:245,d:4140,r:42,s:13},{x:400,d:4060,r:54,s:8},
  {x:-5,d:5200,r:52,s:14},{x:485,d:5800,r:52,s:15},{x:-10,d:6600,r:62,s:16},{x:490,d:7400,r:48,s:17},{x:0,d:8300,r:56,s:18}],
 structs:[{t:'pier',x:150,d:2130,w:62,h:7,a:0},{t:'pier',x:138,d:2220,w:44,h:6,a:.08},hz(38,2140,16,12,WALL),hz(62,2185,12,10,RED),hz(20,2212,11,14,WALL),hz(76,2105,10,9,RED,.3),hz(48,2250,13,9,RED,-.2),
  hz(395,1600,10,8,RED),hz(410,2835,12,9,WALL),{t:'pier',x:450,d:2820,w:34,h:6,a:-.1},hz(85,4005,9,8,WALL)],
 defs:[['flak',105,1500],['flak',390,1580],['bunker',85,2720],['bunker',400,2820,'P'],['flak',90,3990],['flak',245,4140],['flak',400,4060]]};
const TER2={type:'coast',seed:5,open:950,
 coast:[[0,-240],[880,-240],[1180,150],[1400,182],[1550,262],[1720,180],[2000,205],[2400,150],[2700,130],[3100,170],[3500,140],[3800,168],[4100,130],[4450,70],[5200,55],[6400,65],[9000,50]],
 islands:[{x:395,d:2050,r:62,s:4,h:1.2},{x:440,d:3300,r:30,s:8},{x:470,d:5400,r:44,s:9}],
 structs:[{t:'road',x1:-14,d1:1010,x2:85,d2:1320,w:9},{t:'road',x1:85,d1:1320,x2:110,d2:1480,w:9},{t:'road',x1:110,d1:1480,x2:70,d2:2300,w:9},{t:'road',x1:70,d1:2300,x2:60,d2:3600,w:9},{t:'road',x1:60,d1:3600,x2:25,d2:4600,w:9},
  {t:'road',x1:100,d1:1410,x2:190,d2:1520,w:6},
  hz(28,1290,14,11,RED),hz(124,1300,12,10,WALL),hz(30,1360,10,14,OCH),hz(130,1372,13,9,RED,.15),hz(142,1440,11,8,WALL),
  hz(108,2425,14,10,RED),hz(112,2480,12,12,WALL),hz(55,2455,13,11,RED),hz(58,2525,10,13,WALL),hz(118,2560,12,9,OCH),
  {t:'pier',x:178,d:2450,w:52,h:8,a:0},{t:'pier',x:172,d:2535,w:44,h:7,a:0},
  {t:'light',x:238,d:1560},hz(215,1530,10,8,WALL),
  hz(30,2950,13,10,RED),hz(118,2980,11,9,WALL),hz(36,3030,10,13,OCH),hz(120,3060,12,10,RED,.2),
  hz(30,4180,12,10,WALL),hz(80,4230,11,9,RED),{t:'pier',x:150,d:4210,w:40,h:6,a:0},...fortW(395,2050,56,.2)],
 defs:[['flak',112,1325],['flak',200,1500],['bunker',90,2010],['bunker',150,2085],['bunker',395,2050,'P'],['flak',62,2120],['flak',85,2960],['flak',95,3110],['bunker',85,3620,'W'],['flak',110,3740]]};
const TER3={type:'storm',seed:7,open:950,
 islands:[{x:430,d:1030,r:40,s:3,h:1.6},{x:50,d:1150,r:62,s:2,h:1.8},
  {x:100,d:1480,r:72,s:4,h:1.7},{x:390,d:1530,r:66,s:5,h:1.7},{x:245,d:1600,r:30,s:6,h:1.6},
  {x:35,d:2250,r:55,s:7,h:1.7},{x:455,d:2500,r:46,s:8,h:1.6},{x:60,d:3150,r:50,s:9,h:1.7},{x:435,d:3300,r:40,s:10,h:1.6},
  {x:95,d:3760,r:72,s:11,h:1.8},{x:390,d:3800,r:70,s:12,h:1.8},{x:245,d:3890,r:36,s:13,h:1.6},
  {x:115,d:4650,r:95,s:14,h:1.9},{x:405,d:5250,r:80,s:15,h:1.8},{x:160,d:5950,r:100,s:16,h:1.9},{x:420,d:6650,r:72,s:17,h:1.8},{x:95,d:7350,r:90,s:18,h:1.9},{x:380,d:8050,r:85,s:19,h:1.8}],
 structs:[{t:'light',x:435,d:3305},...fortW(50,1150,56,.1),...fortW(100,1480,70,.15),...fortW(390,1530,64,-.1),...fortW(95,3760,70,-.12),...fortW(390,3800,68,.1),...fortW(115,4650,90,.05),...fortW(160,5950,96,-.1)],
 defs:[['flak',50,1150],['flak',430,1030],['bunker',100,1480],['bunker',390,1530],['flak',245,1600],['flak',455,2500],['flak',60,3150],['bunker',95,3760],['bunker',390,3800,'P'],['flak',245,3890]]};
/* Landlevel: Felder, Wälder, Flüsse mit Brücken, Dörfer; die Bahnlinie läuft ab d 2700 gerade bei x 240, dort fährt der Panzerzug */
const TER4={type:'land',seed:11,rails:1,base:'rgb(94,98,60)',
 rivers:[{pts:[[-20,1750],[140,1900],[300,2080],[520,2280]],w:44},{pts:[[520,5200],[380,5380],[260,5560],[120,5760],[-20,5900]],w:40}],
 lakes:[{x:90,d:3800,r:58},{x:410,d:6500,r:70}],
 structs:[{t:'road',x1:-10,d1:420,x2:490,d2:640,w:8},{t:'road',x1:100,d1:2900,x2:490,d2:3300,w:7},{t:'road',x1:300,d1:1320,x2:470,d2:1250,w:6},
  {t:'bridge',x:257,d:2033,w:18,h:170,a:.04},{t:'bridge',x:240,d:5589,w:18,h:170,a:0},
  {t:'rail',x1:360,d1:-20,x2:330,d2:900},{t:'rail',x1:330,d1:900,x2:270,d2:1700},{t:'rail',x1:270,d1:1700,x2:243,d2:2400},{t:'rail',x1:243,d1:2400,x2:240,d2:2700},{t:'rail',x1:240,d1:2700,x2:240,d2:9800},
  hz(80,480,13,10,RED),hz(104,520,11,12,WALL),hz(60,540,12,9,OCH),hz(130,470,10,10,RED,.2),hz(92,560,14,9,WALL),
  hz(318,1360,16,9,WALL),hz(342,1300,11,10,RED),hz(280,1290,12,9,OCH),
  hz(110,3000,12,10,RED),hz(136,3030,11,9,WALL),hz(84,3050,10,12,OCH),hz(380,4200,13,10,RED),hz(404,4230,10,11,WALL),hz(360,4250,12,9,RED,.3)],
 defs:[['flak',180,820],['flak',410,900],['bunker',300,1400],['flak',120,1500],['flak',380,1900],['bunker',180,2250],['flak',330,2500],['bunker',140,3100,'P'],['flak',350,3150],['flak',150,3600],['bunker',340,3700],['flak',120,4300],['flak',360,4400]]};
/* Über den Wolken: der Boden (Riffinseln) liegt weit unten, zieht mit 45 % des Tempos vorbei und liegt im Dunst */
const TER5={type:'reef',seed:9,reef:1,open:950,par:.45,islands:[{x:120,d:1300,r:70,s:3},{x:380,d:1900,r:55,s:4},{x:200,d:2600,r:90,s:5},{x:420,d:3300,r:60,s:6},{x:90,d:4000,r:75,s:7}],structs:[],defs:[]};
const LEVELS=[
{name:'Korallenmeer',layer:'Meer',dm:1,waves:L1W,terrain:TER1,pre:[D('hale','Ihre Schiffe riegeln den Pass ab, Bomber decken sie von oben. Brich durch, Voss.')],post:[D('vex','Nicht schlecht, Voss. Aber der Kern ist längst auf dem Weg zur Glutküste. Komm und hol ihn dir, wenn du dich traust.'),D('hale','Er zieht sich nach Osten zurück. Folge ihm.')]},
{name:'Glutküste',layer:'Küste',dm:1.4,gen:1,terrain:TER2,tint:'rgba(235,150,60,.1)',pre:[D('sparks','Glutküste. Batterien an Land, Kanonenboote vor der Küste und irgendwo da draußen ein Träger. Sammle die Versorgungskisten ein, wir brauchen jedes Teil.')],post:[D('sparks','Ich empfange den Kern noch … Vex bringt ihn in die Sturmfront. Dort kommt kein Funk mehr durch.'),D('vex','Kein Funk. Kein Ausweg. Nur ich und du, Voss.'),D('mara','Dann bleibt nur der Sturm.')]},
{name:'Sturmfront',layer:'Felsinseln',dm:1.9,gen:2,fin:1,terrain:TER3,tint:'rgba(10,16,48,.3)',rain:1,pre:[D('','Die Sturmfront. Blitze zerreißen den Himmel.'),D('mara','Sparks, ich höre dich kaum … Alles auf eine Karte.')],post:[D('vex','Unmöglich … der Kern …'),D('mara','Er gehört niemandem, Vex. Am wenigsten dir.')]},
{name:'Bahnlinie',layer:'Land',dm:2.1,gen:3,noSea:1,boss:'train_boss',terrain:TER4,pre:[D('hale','Hinterland. Die Armada schafft Nachschub mit einem Panzerzug an die Front. Folge den Schienen, Voss, und halte ihn auf.')],post:[D('sparks','Der Zug steht. Ab jetzt muss ihr Nachschub laufen.')]},
{name:'Über den Wolken',layer:'Über den Wolken',dm:2.3,gen:4,noSea:1,boss:'boss5',terrain:TER5,clouds:{seed:7,cover:.62},haze:'rgba(108,122,138,.42)',pre:[D('mara','Unter uns nur Wolken. Wenn sie von oben kommen, sehe ich zuerst ihre Schatten.')],post:[D('hale','Die Sturmfestung ist gefallen. Komm nach Hause, Voss.')]}];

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
 boat:{bd:12,ram:10,hp:6,sc:400,s:'boat',r:26,vy:0,ai:'boat',g:1,rot:0,tu:[[0,6]],ts:'tur_aa',ship:1,rate:2.2,fire:{n:1,sp:0,v:200,oy:6,at:'ta'}},
 ace:{bd:7,ram:12,hp:4,sc:300,s:'ace',r:17,vy:200,ai:'sine',f:4,rate:1.4,fire:{n:3,sp:.12,v:260,oy:8}},
 gunship:{bd:12,ram:40,hp:40,sc:2500,s:'gunship',r:44,vy:45,ai:'line',rot:0,rate:1.1,fire:{n:5,sp:.2,v:200,oy:36},kr:[.5,2]},
 bunker:{bd:10,ram:10,hp:12,sc:700,s:'bunker',r:30,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_mid',rate:2,fire:{n:5,sp:.22,v:170,oy:0,at:'ta'}},
 flak:{bd:8,ram:10,hp:3,sc:200,s:'flak',r:19,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_aa',rate:.9,fire:{n:1,sp:0,v:250,oy:0,at:'ta'}},
 cruiser:{bd:14,ram:20,hp:45,sc:3000,s:'cruiser',r:55,gv:40,ai:'ground',g:1,rot:0,tu:[[0,-48],[0,10],[0,56]],ts:'tur_mid',ship:1,rate:1.3,fire:{n:3,sp:.3,v:190,oy:0,at:'ta'},kr:[.6,3]},
 /* Bosse: Waffenzonen (parts) zuerst zerstören, dann ist der Kern verwundbar.
    m = Montagepunkt im Modell (Plane3D.MODELS[...].mounts), s = Bild des Teils, hull = Form der Panzerung (2 Ellipse, 4 kastig) */
 boss:{bd:14,ram:0,hp:160,sc:12000,s:'battleship',r:26,ai:'boss',g:1,rot:0,boss:1,name:'Eiserner Leviathan',m:1,kr:[1,6],move:'cruise',hx:31,hy:172,hull:4,smoke:[8,9],
  parts:[{m:0,s:'tur_heavy',hp:70,r:22,sc:900,rate:2.4,fire:{n:3,sp:.18,v:190,k:1}},{m:1,s:'tur_heavy',hp:70,r:22,sc:900,rate:2.7,fire:{n:3,sp:.18,v:190,k:1}},
   {m:2,s:'tur_aa',hp:26,r:13,sc:300,rate:.9,fire:{n:1,sp:0,v:270}},{m:3,s:'tur_aa',hp:26,r:13,sc:300,rate:1,fire:{n:1,sp:0,v:270}},
   {m:4,s:'tur_aa',hp:26,r:13,sc:300,rate:.95,fire:{n:1,sp:0,v:270}},{m:5,s:'tur_aa',hp:26,r:13,sc:300,rate:1.05,fire:{n:1,sp:0,v:270}},
   {m:6,s:'tur_rocket',hp:45,r:15,sc:500,rate:3.2,fire:{ring:12,v:150},rot:0}],core:{m:7}},
 boss2:{bd:16,ram:0,hp:220,sc:16000,s:'train',r:24,ai:'boss',g:1,rot:0,boss:1,name:'Glutexpress',m:.85,kr:[1,9],move:'rail',hx:17,hy:184,hull:4,smoke:[5],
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
 {t:9,ty:'flak',n:2,x:120,dx:240,dt:.5},{t:22,ty:'cruiser',x:240,drop:{0:'C'}},{t:26,ty:'bunker',x:90},{t:27.5,ty:'bunker',x:390},{t:30,ty:'ace',n:3,x:80,dx:160,dt:.5},{t:42,ty:'gunship',x:240,drop:{0:'C'}},{t:44,ty:'flak',n:3,x:80,dx:160,dt:.8},
 {t:58,ty:'boss',x:240}];
function expand(L){if(L.gen!=null)return buildL(L.gen).sort((a,b)=>a.t-b.t);const s=[];for(const w of L.waves)for(let i=0;i<(w.n||1);i++)s.push({t:w.t+i*(w.dt||0),ty:w.ty,x:w.sc?40+(i*173)%400:w.x+i*(w.dx||0),o:{...w.o,drop:(w.drop||{})[i]||0}});return s.sort((a,b)=>a.t-b.t)}
const D=(w,t)=>({w,t});
function buildL(k){const s=[],a=(t,ty,x,o)=>s.push({t,ty,x,o});let t=2;
 for(let w=0;w<13;w++){const m=(w+k*2)%9,n=4+k+(w%3);
  if(m==0)for(let i=0;i<n;i++)a(t+i*.4,'scout',50+i*(380/n),{amp:60+k*12});
  else if(m==1){a(t,'raider',100+w*13%80);a(t+.8,'raider',380-w*17%80,{drop:w%4==1?'P':0})}
  else if(m==2)for(let i=0;i<n+2;i++)a(t+i*.3,'diver',40+(i*173+w*61)%400);
  else if(m==3){a(t,'boat',120+w*20%100);a(t+1,'boat',300+w*7%80,{drop:w%5==3?'W':0})}
  else if(m==4)a(t,'bomber',140+w*29%200,{drop:w%2?'B':'P'});
  else if(m==5)for(let i=0;i<n;i++)a(t+i*.35,'scout',430-i*(380/n),{amp:50});
  else if(m==6){a(t,'bunker',100+w*31%80);a(t+.5,'bunker',380-w*23%80);a(t+1,'flak',240)}
  else if(m==7)for(let i=0;i<3;i++)a(t+i*.5,'ace',80+i*160);
  else a(t,w%2?'gunship':'cruiser',240,{drop:'C'});
  t+=4.2-k*.3}
 a(t+3,'boss'+(k+1),240);return s}
const STORY={intro:[D('','Aurora-Archipel, 1944. Eine Welt aus Inseln, Wind und Licht – bis die Obsidian-Armada kam.'),D('hale','Käpt’n Voss, die Armada hat den Aurora-Kern gestohlen. Die Kristallquelle, die jede Staffel dieser Meere antreibt.'),D('mara','Dann holen wir ihn uns zurück. Wo steht ihre Flotte?'),D('hale','Korallenmeer. Du fliegst allein, die anderen Staffeln sind am Boden.'),D('sparks','Ich hab deine Kiste aufgemotzt! Im Hangar rüstest du alles mit Gold und Kristallen auf. Und bring sie heil zurück!'),D('mara','Kein Versprechen, Sparks. Skyward Squadron, Start!')],
 end:[D('','Der Aurora-Kern leuchtet wieder über dem Archipel.'),D('','Doch am Horizont sammelt sich bereits eine neue Flotte …'),D('','ENDE von KAPITEL 1 – Fortsetzung folgt')]};
const LEVELS=[
{name:'Korallenmeer',dm:1,waves:L1W,pre:[D('hale','Ihre Schiffe riegeln den Pass ab, und Bomber sichern den Himmel. Räum den Weg frei, Voss.')],post:[D('vex','Hübsch geflogen, kleine Möwe. Doch der Kern gehört jetzt mir. Komm zur Glutküste, wenn du ihn willst.'),D('hale','Er flieht nach Osten. Folge ihm!')]},
{name:'Glutküste',dm:1.4,gen:1,tint:'rgba(235,170,60,.26)',pre:[D('sparks','Glutküste: Festungsboote, Sturzflieger, null Deckung. Sammle Kapseln, sonst wird es heiß!')],post:[D('sparks','Der Kern funkt! Vex bringt ihn in die Sturmfront, dort ist der Funk tot.'),D('vex','Kein Funk. Kein Ausweg. Nur ich und du, Voss.'),D('mara','Dann bleibt nur der Sturm.')]},
{name:'Sturmfront',dm:1.9,gen:2,tint:'rgba(10,16,48,.5)',rain:1,pre:[D('','Die Sturmfront. Blitze zerreißen den Himmel.'),D('mara','Sparks, ich höre dich kaum … Alles auf eine Karte.')],post:[D('vex','Unmöglich … der Kern …'),D('mara','Er gehört niemandem, Vex. Er gehört dem Himmel.')]}];

/* ===== DATEN: Flugzeuge, Bordwaffen, Gegner, Verbündete und die Kampagne „Akanezora“ ===== */
const sh=(x,y,vx,vy,d,k,c)=>pb.push({x,y,vx,vy,d,k,c});
/* Zeilen der Zwischensequenzen: w = Figur aus CH (leer = Erzähler). Brief: letter = Farbe des gemalten Himmels. Einsatzkarte: card. */
const D=(w,t)=>({w,t}),LETTER=(t,sky)=>({w:'',t,letter:sky}),CARD=()=>({w:'',t:' ',card:1});

/* Bordwaffen (historisch). d = Schaden je Treffer (eine 7,7-mm-Kugel = 1), v = Geschossgeschwindigkeit im Spiel (px/s),
   rate = Sekunden zwischen zwei Salven (alle Rohre zugleich), spr = Streuung, k = Leuchtspurbild */
const GUNS={
 t97:{n:'7,7 mm',d:1,v:1000,rate:.067,spr:.018,k:0}, // Typ 97, rund 900 Schuss pro Minute je Rohr
 t99:{n:'20 mm',d:6,v:760,rate:.116,spr:.026,k:1},   // Typ 99-1, rund 520 Schuss pro Minute, langsame Granate aus der 60-Schuss-Trommel
};
/* Spielermaschinen. hp = Zelle (ohne Panzerung und selbstdichtende Tanks), sp = Steuergeschwindigkeit (px/s).
   mg: Rumpf-MGs (feuern selbst, sobald ein Ziel vor der Nase ist), can: Flügelkanonen (gedrückt halten). x = Rohre, conv = Abstand des Treffpunkts */
const PL=[
 {id:'a6m2',n:'A6M2 Typ 0 Modell 21',s:'a6m2',hp:60,sp:300,
  mg:{g:'t97',ammo:1360,x:[-3,3],y:-30,conv:9e9},  // 2 × 7,7 mm Typ 97 in der Motorhaube, je 680 Schuss
  can:{g:'t99',ammo:120,x:[-17,17],y:-10,conv:300}}, // 2 × 20 mm Typ 99-1 in den Flügeln, je 60 Schuss
];
/* Schwierigkeit: hp = Gegnerzelle, fr = Feuerpause, bv = Geschosstempo, dm = Schaden am Spieler, ad = Schaden an den Verbündeten */
const DNAME=['LEICHT','NORMAL','SCHWER'],DIF=[{hp:.85,fr:1.25,bv:.92,dm:.6,ad:.55},{hp:1,fr:1,bv:1,dm:1,ad:.75},{hp:1.15,fr:.8,bv:1.1,dm:1.4,ad:1}];

/* Gegner. hp in 7,7-mm-Treffern, r = Trefferradius, bd = Schaden eines Treffers am Spieler, ai 'ftr' = Jäger:
   vy = Tempo, tr = Wendigkeit (rad/s), burst = Feuerstoß entlang der Flugrichtung, tgt = Anteil der Angriffe auf die Verbündeten */
const EN={
 f4f:{n:'F4F-4 Wildcat',s:'f4f',r:24,hp:22,sc:1,ai:'ftr',rot:0,vy:200,tr:1.25,bd:8,ram:10,rate:1.5,burst:{n:3,v:290},tgt:.5},
 f4u:{n:'F4U-1 Corsair',s:'f4u',r:25,hp:26,sc:1,ai:'ftr',rot:0,vy:265,tr:.85,bd:8,ram:10,rate:1.3,burst:{n:3,v:310},tgt:.5},
 p38:{n:'P-38G Lightning',s:'p38',r:32,hp:30,sc:1,ai:'ftr',rot:0,vy:300,tr:.55,bd:9,ram:12,rate:1.1,burst:{n:3,v:320},tgt:.55},
 /* Schiffe und Flak: feuern Granaten (k 1) auf das nächste Flugzeug, Spieler oder Verbündete */
 dd:{n:'Zerstörer',s:'cruiser',r:48,hp:70,sc:1,ai:'ground',g:1,ship:1,dv:-26,wr:28,wl:84,wu:780,rot:0,tu:[[0,-48],[0,56]],ts:'tur_aa',rate:1.05,fire:{n:2,sp:.1,v:230,at:'ta',k:1},bd:9},
 pc:{n:'Korvette',s:'boat',r:24,hp:16,sc:1,ai:'boat',g:1,ship:1,dv:-16,wr:16,wl:42,wu:340,rot:0,tu:[[0,6]],ts:'tur_aa',rate:1.6,fire:{n:1,sp:0,v:240,at:'ta',k:1},bd:8},
 aa:{n:'Flakstellung',s:'flak',r:19,hp:8,sc:1,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_aa',rate:1.4,fire:{n:1,sp:0,v:250,at:'ta',k:1},bd:8},
};
/* Verbündete im Verband: hp, r = Trefferradius, gun = Bordschütze (rng Reichweite, fwd = nur nach vorn), inv = kann nicht fallen (nur durch das Drehbuch) */
const AL={
 val:{n:'D3A2',s:'val',hp:40,r:26,gun:{rate:1.1,rng:190,v:560}},          // ein Heckschütze mit 7,7 mm Typ 92
 zero:{n:'A6M2',s:'zero',hp:40,r:22,gun:{rate:.24,rng:320,v:950,fwd:1}},  // Rottenflieger und Begleitjäger
 betty:{n:'G4M1',s:'betty',hp:80,r:52,gun:{rate:.9,rng:230,v:560}},      // Heckstand mit 20 mm, Rumpfstände mit 7,7 mm
};

/* Wellen und Drehbuch: grp = Gegnergruppe, say = Funkspruch während des Flugs, evt = Ereignis (MEV in 08-guns.js) */
const grp=(t,ty,n,x,dx=60,dt=.5,o)=>Array.from({length:n},(_,i)=>({t:t+i*dt,ty,x:x+i*dx,o}));
const say=(t,w,s)=>({t,say:w,s}),evt=(t,fn,o={})=>({t,fn,...o});
function expand(L){return(L.script||[]).filter(s=>(s.dmin||0)<=dif).slice().sort((a,b)=>a.t-b.t)}

/* Gelände. Kartenweg d in Pixeln (70 px je Sekunde); x 0..480. coast: Küste links als [d, x]; defs: Stellungen an Land [Gegner, x, d] */
const hz=(x,d,w,h,c,a)=>({t:'house',x,d,w,h,c,a}),WALL=[214,206,186],RED=[181,85,58];
// Mission 1: Eisengrundsund. Erst offenes Meer, dann Savo, am Ende die Nordküste Guadalcanals bei Lunga Point und Florida Island rechts
const TER_M1={type:'coast',pal:'reef',seed:13,open:1300,
 coast:[[0,-240],[6900,-240],[7400,40],[7900,96],[8500,122],[9100,112],[9700,136],[10400,118],[12500,110]],
 islands:[{x:70,d:2300,r:26,s:2},{x:380,d:4500,r:70,ry:78,s:3,h:1.5},{x:470,d:6200,r:34,s:6},{x:500,d:8900,r:96,ry:120,s:4,h:1.2},{x:430,d:9800,r:30,s:8}],
 structs:[{t:'road',x1:-14,d1:7500,x2:60,d2:8300,w:7},{t:'road',x1:60,d1:8300,x2:55,d2:10200,w:7},{t:'pier',x:120,d:8650,w:46,h:7,a:0},hz(30,8600,14,9,WALL),hz(52,8640,11,8,RED),hz(26,8700,12,10,WALL)],
 defs:[['aa',70,8000],['aa',40,8420],['aa',90,8900],['aa',60,9400],['aa',455,8960]]};
// Mission 2: Dschungel im Süden Bougainvilles, braune Flüsse, kein Meer
const TER_M2={type:'land',pal:'jungle',seed:17,forest:.55,base:'rgb(30,48,26)',
 rivers:[{pts:[[-20,900],[120,1150],[200,1500],[330,1800],[520,2050]],w:30},{pts:[[520,4300],[380,4600],[300,5000],[150,5300],[-20,5600]],w:36},{pts:[[-20,7200],[160,7500],[250,7900],[420,8200],[520,8350]],w:28}],
 lakes:[],structs:[],defs:[]};

/* ===== KAMPAGNE: 19 Missionen in vier Akten (siehe Story-Dokument). script fehlt = in Vorbereitung ===== */
const ACTS=['Akt I · Weißer Reiher · 1943','Akt II · Akane · 1944','Akt III · Feuersturm · 1944/45','Akt IV · Kikusui · 1945'];
const LEVELS=[
{name:'Brennendes Wasser',date:'7. April 1943',place:'Guadalcanal',act:0,layer:'Meer mit Inseln',pl:'a6m2',terrain:TER_M1,
 obj:'Bring die Sturzkampfbomber zu den Schiffen vor Guadalcanal.',goal:{t:'escort',ally:'val',need:[2,3,3]},
 allies:[{k:'val',x:150,y:470},{k:'val',x:240,y:450},{k:'val',x:330,y:470},{k:'val',x:105,y:560},{k:'val',x:240,y:545},{k:'val',x:375,y:560},{k:'zero',x:50,y:400,inv:1},{k:'zero',x:430,y:400,inv:1},{k:'zero',wing:1,inv:1,who:'koji'}],
 script:[say(3,'koji','Bomber in Formation. Wir bleiben über ihnen, Ren.'),say(9,'funk','Feindjäger, elf Uhr hoch!'),
  ...grp(11,'f4f',2,140,200,.6),...grp(19,'f4f',2,90,300,.4),say(25,'koji','Links! Sie wollen an die Bomber.'),...grp(27,'f4f',3,100,140,.5),
  say(35,'funk','Zweimotorige von oben. Lightnings!'),...grp(37,'p38',2,120,240,.3),...grp(46,'f4f',2,80,70,.3),...grp(47.5,'f4f',2,330,70,.3),
  ...grp(58,'p38',2,100,280,.4),...grp(60,'f4f',2,200,80,.5),...grp(63,'f4f',2,60,360,.4,{dmin:1}),
  say(64,'koji','Savo voraus. Die Insel liegt da wie ein Hut im Wasser.'),...grp(72,'pc',2,150,180,5),
  ...grp(80,'f4f',4,70,110,.35),...grp(92,'p38',3,90,150,.4),...grp(96,'f4u',2,130,220,.5,{dmin:2}),...grp(104,'f4f',3,100,140,.4),...grp(106,'p38',2,140,200,.3),
  say(112,'funk','Ziel in Sicht. Schiffe vor Lunga Point.'),{t:113,ty:'dd',x:300},{t:115,ty:'dd',x:150},{t:116,ty:'pc',x:390},{t:118,ty:'pc',x:80},
  evt(121,'dive'),say(121,'funk','Bomber stürzen. Haltet ihnen die Wildcats vom Leib!'),...grp(123,'f4f',3,120,120,.5),...grp(127,'f4f',2,70,340,.4,{dmin:1}),
  evt(134,'home'),say(134,'koji','Bomben sind weg. Nach Hause, Ren.'),evt(141,'end')],
 pre:[CARD(),D('','Rabaul, Neubritannien. Morgengrauen. Über dem Simpson-Hafen raucht der Vulkan.'),
  D('hirano','Sieh dir das Leitwerk an, Takigawa. Ein weißer Reiher. Hab ihn heute Nacht gemalt, bei Taschenlampenlicht.'),
  D('ren','Er sieht aus, als wollte er wegfliegen.'),D('hirano','Soll er auch. Mit dir drin. Und dann bringst du ihn mir heil zurück.'),
  D('','Vor dem Start kommt ein Brief. In der Ecke ein gemalter Abendhimmel, rot wie Krapp.'),
  LETTER('Lieber Ren, über dem Sumida war der Himmel gestern so rot, dass die Kinder mitten im Rechnen ans Fenster gelaufen sind. Ich habe sie gelassen. Pass auf dich auf und schreib mir, welche Farbe der Himmel bei dir hat.\n\nDeine Akane','#7c2a20'),
  D('otaka','Operation I-Gō. Siebenundsechzig Sturzkampfbomber gegen die Schiffe vor Guadalcanal. Wir bringen sie hin.'),
  D('otaka','Die Bomber sind langsam und haben nur einen Heckschützen. Jede Wildcat, die durchkommt, kostet zwei Männer.'),
  D('koji','Wir bleiben über ihnen, wie in der Fliegerschule. Nur dass die hier zurückschießen.'),
  D('otaka','Eure Kanonen haben sechzig Schuss pro Seite. Spart sie für die Maschinen, die ihr wirklich treffen müsst.')],
 post:[D('','Am Abend meldet das Radio zwölf versenkte Schiffe.'),D('ren','Im Radio gewinnen wir jeden Tag. Am Himmel zähle ich die Lücken in unserer Formation.'),
  D('','Er schreibt Akane nichts davon. Er schreibt ihr, dass der Himmel über Rabaul kurz vor der Dunkelheit grün wird.')],
 fail:[D('otaka','Ihr habt die Bomber nicht gehalten. Morgen fliegen dieselben Männer wieder. Nur weniger.')],
 note:'Am 7. April 1943 griffen 67 Sturzkampfbomber und 110 Zeros die Schiffe vor Guadalcanal und Tulagi an, 76 alliierte Jäger stiegen auf. Versenkt wurden der Zerstörer Aaron Ward, die Korvette Moa und der Tanker Kanawha. Japan verlor 21 Maschinen, die Alliierten sieben. In Tokio meldete man weit größere Erfolge.'},
{name:'Der Admiral',date:'18. April 1943',place:'Bougainville',act:0,layer:'Land: Dschungel',pl:'a6m2',terrain:TER_M2,noSea:1,
 obj:'Hohe Deckung für die Maschinen des Oberbefehlshabers. Komm zurück.',goal:{t:'survive'},
 allies:[{k:'betty',x:200,y:500,inv:1},{k:'betty',x:310,y:575,inv:1},{k:'zero',x:120,y:400,inv:1},{k:'zero',x:165,y:430,inv:1},{k:'zero',x:75,y:430,inv:1},
  {k:'zero',x:360,y:440,inv:1},{k:'zero',x:405,y:470,inv:1},{k:'zero',x:315,y:470,inv:1},{k:'zero',wing:1,inv:1,who:'koji'}],
 script:[say(4,'koji','Dschungel, so weit man sieht. Da unten will keiner runter.'),say(10,'funk','Buin in Sicht. Die Bomber gehen tiefer.'),
  evt(16,'ambush'),say(16,'koji','Lightnings! Von hinten unten!'),
  {t:17,ty:'p38',x:170,o:{from:'s',ta:0}},{t:17.5,ty:'p38',x:230,o:{from:'s',ta:0}},{t:18,ty:'p38',x:290,o:{from:'s',ta:1}},{t:18.5,ty:'p38',x:350,o:{from:'s',ta:1}},
  ...grp(20,'p38',2,70,340,.6),evt(22,'doom',{a:0}),say(23,'koji','Die Maschine des Admirals brennt!'),evt(30,'crash',{a:0}),evt(31,'doom',{a:1}),
  ...grp(33,'p38',2,130,220,.5,{from:'s'}),evt(39,'ditch',{a:1}),say(40,'funk','Die zweite Maschine geht aufs Wasser. Vor der Küste.'),
  say(47,'koji','Ren! Sie kommen zurück. Bleib bei mir!'),...grp(49,'p38',2,90,300,.4),...grp(58,'p38',3,80,160,.5),...grp(66,'p38',2,140,200,.4,{from:'s'}),
  ...grp(76,'p38',3,90,150,.4),...grp(84,'p38',2,60,360,.5,{dmin:1}),...grp(92,'p38',2,120,240,.3),...grp(96,'p38',2,100,280,.4,{from:'s',dmin:2}),...grp(102,'p38',3,80,160,.5),
  say(111,'koji','Sie drehen ab. Sie haben, was sie wollten.'),evt(118,'end')],
 pre:[CARD(),D('','Buin, Bougainville. Elf Tage nach Guadalcanal.'),
  D('otaka','Der Oberbefehlshaber besucht morgen die Frontbasen. Sechs Maschinen der 204. Gruppe begleiten ihn.'),
  D('otaka','Ihr zwei fliegt hoch darüber. Euch sieht keiner. Ihr seht alles.'),
  D('koji','Sechs Zeros für den wichtigsten Mann der Flotte, und dann noch wir. Was soll da passieren?'),
  D('ren','Wann starten sie?'),D('otaka','Sechs Uhr. Er ist pünktlich. Er ist immer pünktlich.'),
  D('hirano','Der Motor läuft rund. Ich hab die halbe Nacht nichts anderes gehört.')],
 post:[D('','Auf der Basis ist es still. Niemand spricht den Namen aus.'),D('otaka','Ihr seid zurückgekommen. Das wird man euch nicht verzeihen.'),
  D('koji','Wir hätten nichts tun können. Sie wussten, wo wir sind. Sie kannten die Minute.'),D('ren','Wir waren da. Das reicht ihnen.')],
 fail:[D('','Über dem Dschungel steigt eine dritte Rauchsäule auf.')],
 note:'Am 18. April 1943 fingen 16 amerikanische P-38 die beiden G4M über Bougainville ab. Die Amerikaner hatten den Funkspruch mit dem Flugplan entschlüsselt. Admiral Yamamoto starb im Dschungel bei Buin, Vizeadmiral Ugaki überlebte die Notwasserung der zweiten Maschine. Die Amerikaner verloren eine P-38. Von den sechs Begleitpiloten überlebte nur einer den Krieg.'},
...[['Die Rechnung','Juni 1943','Russell-Inseln',0,'Meer mit Inseln'],['Die Stadt unter dem Vulkan','2. November 1943','Rabaul',0,'Land: Hafen und Vulkan'],['Hagel','17. Februar 1944','Truk',0,'Meer: Atoll'],
 ['Kirschblüten','April 1944','Kantō-Ebene',1,'Land'],['Über den Wolken','19. Juni 1944','Philippinensee',1,'Über den Wolken'],['Göttlicher Wind','25. Oktober 1944','Golf von Leyte',1,'Meer'],['Die Liste','Dezember 1944','vor Luzon',1,'Meer'],
 ['Silberne Riesen','Dezember 1944','über dem Fuji',2,'Über den Wolken'],['Der Kinderzug','16. Februar 1945','Kantō-Ebene',2,'Land: Bahnlinie'],['Die Nacht, in der der Himmel brannte','9./10. März 1945','Tokio',2,'Nacht über der Stadt'],['Klinge','19. März 1945','Kure',2,'Küste'],
 ['Das letzte Schiff','7. April 1945','Ostchinesisches Meer',3,'Meer'],['Kirschblütenzweige','April 1945','vor Okinawa',3,'Meer'],['Kentas Flug','Mai 1945','vor Okinawa',3,'Meer'],['Mustangs','Juli 1945','Kantō-Ebene',3,'Land: Bahnknoten'],
 ['Grüne Kreuze','19. August 1945','Kisarazu',3,'Meer und Wolken'],['Letzter Flug','22. August 1945','Sagami-Bucht',3,'Wolken und Meer']].map(([name,date,place,act,layer])=>({name,date,place,act,layer,terrain:TER_M1}))];
const STORY={intro:[D('','茜空 · Akanezora. Der abendrote Himmel.'),D('','Die Ereignisse dieses Spiels sind historisch. Die Hauptfiguren sind erfunden.'),
 D('','Ren Takigawa, 22, Jagdflieger der Kaiserlichen Marine. Sohn eines Bootsbauers aus Fukagawa, dem Hafenviertel am Sumida in Tokio.'),
 D('','Seit einem Jahr verliert Japan im Südpazifik Schiffe, Flugzeuge und Männer. Die Zeitungen zu Hause schreiben von Siegen.')]};

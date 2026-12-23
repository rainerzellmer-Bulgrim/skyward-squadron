/* ===== DATEN: Flugzeuge, Bordwaffen, Gegner, Verbündete und die Kampagne „Akanezora“ ===== */
const sh=(x,y,vx,vy,d,k,c)=>pb.push({x,y,vx,vy,d,k,c});

/* Bordwaffen (historisch). d = Schaden je Treffer (eine 7,7-mm-Kugel = 1), v = Geschossgeschwindigkeit im Spiel (px/s),
   rate = Sekunden zwischen zwei Salven (alle Rohre zugleich), spr = Streuung, k = Leuchtspurbild */
const GUNS={
 t97:{n:'7,7 mm',d:1,v:1000,rate:.067,spr:.018,k:0}, // Typ 97, rund 900 Schuss pro Minute je Rohr
 t99b:{n:'20 mm',d:6,v:950,rate:.122,spr:.02,k:1},  // Typ 99-2 mit langem Rohr: schnellere Granate, etwas langsamere Folge, Trommel mit 100 Schuss
 t99:{n:'20 mm',d:6,v:760,rate:.116,spr:.026,k:1},   // Typ 99-1, rund 520 Schuss pro Minute, langsame Granate aus der 60-Schuss-Trommel
};
/* Spielermaschinen. hp = Zelle (ohne Panzerung und selbstdichtende Tanks), sp = Steuergeschwindigkeit (px/s).
   mg: Rumpf-MGs (feuern selbst, sobald ein Ziel vor der Nase ist), can: Flügelkanonen (gedrückt halten). x = Rohre, conv = Abstand des Treffpunkts */
const PL=[
 {id:'a6m2',n:'A6M2 Typ 0 Modell 21',s:'a6m2',hp:60,sp:300,
  mg:{g:'t97',ammo:1360,x:[-3,3],y:-30,conv:9e9},  // 2 × 7,7 mm Typ 97 in der Motorhaube, je 680 Schuss
  can:{g:'t99',ammo:120,x:[-17,17],y:-10,conv:300}}, // 2 × 20 mm Typ 99-1 in den Flügeln, je 60 Schuss
 {id:'a6m5',n:'A6M5 Typ 0 Modell 52',s:'a6m5',hp:60,sp:315, // ab Herbst 1943: kürzere Flügel, schneller im Sturz, noch immer ohne Panzerung und selbstdichtende Tanks
  mg:{g:'t97',ammo:1360,x:[-3,3],y:-30,conv:9e9},
  can:{g:'t99b',ammo:200,x:[-16,16],y:-14,conv:340}}, // 2 × 20 mm Typ 99-2, je 100 Schuss
 {id:'a6m5t',n:'A6M5 mit 250-kg-Bombe',s:'a6m5tb',hp:60,sp:205,folg:4.2, // Mission 9: folgt dem Steuer nur träge (folg, sonst 14)
  mg:{g:'t97',ammo:1360,x:[-3,3],y:-30,conv:9e9},can:{g:'t99b',ammo:200,x:[-16,16],y:-14,conv:340}},
 {id:'a6m5h',n:'A6M5 in 9.000 m Höhe',s:'a6m5',hp:60,sp:240,folg:6.5, // Mission 10: in der dünnen Luft träge, kaum Reserven
  mg:{g:'t97',ammo:1360,x:[-3,3],y:-30,conv:9e9},can:{g:'t99b',ammo:200,x:[-16,16],y:-14,conv:340}},
 {id:'gekko',n:'J1N1-Sa Gekkō Modell 11',s:'j1n1sa',hp:78,sp:255,folg:7.5,schraeg:1, // Mission 12: Nachtjäger der 302. Gruppe, zwei Motoren, zwei Mann, schwerfälliger als die Zero
  mg:{g:'t97',ammo:0,x:[],y:0,conv:9e9},can:{g:'t99',ammo:300,x:[-3,0,3],y:6,conv:9e9}}, // 3 × 20 mm Typ 99-1 hinter der Kanzel, 30° nach oben, je 100 Schuss
 {id:'n1k2',n:'N1K2-J Shiden-Kai',s:'n1k2',hp:88,sp:335,folg:8.5,klapp:17, // Mission 13: 1.990 PS, Panzerplatte und geschützte Tanks; schwerer als die Zero, dafür Kampfklappen (klapp), die sich in der Kurve selbst ausfahren
  mg:{g:'t97',ammo:0,x:[],y:0,conv:9e9},can:{g:'t99b',ammo:900,x:[-16,-12,12,16],y:-12,conv:360}}, // 4 × 20 mm Typ 99-2, zusammen 900 Schuss
];
/* Schwierigkeit: hp = Gegnerzelle, fr = Feuerpause, bv = Geschosstempo, dm = Schaden am Spieler, ad = Schaden an den Verbündeten,
   acc = Faktor auf die Treffsicherheit (Vorhalt), tel = Ankündigung vor einem Angriff in Sekunden, ret = zusätzliche Anflüge je Jäger */
const DNAME=['LEICHT','NORMAL','SCHWER'],DIF=[{hp:.85,fr:1.25,bv:.92,dm:.6,ad:.5,acc:.5,tel:1.05,ret:0},{hp:1,fr:1,bv:1,dm:1,ad:.62,acc:.8,tel:.75,ret:1},{hp:1.15,fr:.85,bv:1.08,dm:1.25,ad:.64,acc:.9,tel:.6,ret:1}];

/* Gegner. hp in 7,7-mm-Treffern, r = Trefferradius, bd = Schaden eines Treffers am Spieler, ai 'ftr' = Jäger (Verhalten in 09-ai.js):
   vy = Tempo, tr = Wendigkeit (rad/s), burst = Feuerstoß entlang der Flugrichtung, rng = Schussweite, tgt = Anteil der Rotten, die die Verbündeten angreifen.
   tac = Taktik: 'weave' (Kurvenjäger in der Rotte, kreuzen sich nach Thach), 'bz' (Tempo statt Kurvenkampf: hoch anfliegen, durchziehen, Höhe zurückgewinnen).
   rotte = Maschinen je Rotte, app = Anflüge (front, high = von vorn oben, side = seitlich hoch, rear = von hinten unten), ret = zusätzliche Anflüge,
   acc = Treffsicherheit beim Vorhalt (0..1, mal DIF.acc), nerve = wie lange der Gegner einen Verfolger im Nacken erträgt (s), ev = Ausweichmanöver (dive, roll, break) */
const EN={
 /* Tiefangreifer: ai 'strafer' (09-harbor.js). gs = Flughöhe (Masthöhe, unter Ren), nose = starre Bugwaffen gegen Schiffe (dps = Schaden je Sekunde im Ziel),
    bomb = Bombe im Tiefwurf (rng = Abwurfabstand, dm = Schaden, acc = Trefferchance), tur = Rückenturm gegen Ren */
 b25:{n:'B-25D Mitchell',s:'b25',r:44,hp:60,sc:1,ai:'strafer',rot:0,vy:150,tr:.55,gs:.8,bd:7,ram:0,
  nose:{rng:250,dps:12,v:330},bomb:{rng:120,dm:55,acc:.6},tur:{rate:2.6,n:1,v:330,rng:200,acc:.35,arc:.3,sp:.16,min:70}}, // acht 12,7 mm nach vorn, Rückenturm mit zwei 12,7 mm
 f6fs:{n:'F6F-3 Hellcat',s:'f6f',r:25,hp:28,sc:1,ai:'strafer',rot:0,vy:230,tr:1.0,gs:.86,bd:8,ram:0,tgt:'gnd',nose:{rng:220,dps:14,v:340}}, // Hellcat im Tiefflug über dem Flugfeld: sechs 12,7 mm gegen alles am Boden
 tbf:{n:'TBF-1C Avenger',s:'tbf',r:34,hp:40,sc:1,ai:'strafer',rot:0,vy:170,tr:.6,gs:.84,bd:7,ram:0,
  nose:{rng:200,dps:4,v:330},bomb:{rng:130,dm:55,acc:.6},tur:{rate:2.8,n:1,v:330,rng:200,acc:.35,arc:.3,sp:.16,min:70}}, // Bomben im Gleitflug, Kugelturm mit einem 12,7 mm
 sb2c:{n:'SB2C-1 Helldiver',s:'sb2c',r:32,hp:36,sc:1,ai:'strafer',rot:0,vy:190,tr:.7,gs:.78,bd:7,ram:0,dive:{gs:1.12,at:250},
  nose:{rng:220,dps:6,v:330},bomb:{rng:110,dm:60,acc:.65},tur:{rate:3,n:1,v:300,rng:180,acc:.3,arc:.4,sp:.18,min:70}}, // kommt hoch, kippt über dem Ziel ab; Heckschütze mit zwei 7,62 mm
 /* Mission 11: F4U-1D der Marineinfanterie vom Träger Essex und F6F-5. f4us beschießt den Zug mit sechs 12,7 mm, f4ub wirft Bomben auf die Brücke (fall: über Land und Wasser ohne Abpraller) */
 f4us:{n:'F4U-1D Corsair',s:'f4ud',r:25,hp:24,sc:1,ai:'strafer',rot:0,vy:205,tr:1.05,gs:.86,bd:8,ram:0,tgt:'zug',nose:{rng:235,dps:12,v:340}},
 f4ub:{n:'F4U-1D Corsair',s:'f4ud',r:25,hp:24,sc:1,ai:'strafer',rot:0,vy:180,tr:1,gs:.9,bd:8,ram:0,tgt:'bruecke',fall:1,dive:{gs:1.1,at:260},nose:{rng:200,dps:0,v:340},bomb:{rng:120,dm:30,acc:.55}},
 /* Mission 13: die Trägerbomber vom März 1945 im einheitlichen dunklen Seeblau */
 sb2c4:{n:'SB2C-4 Helldiver',s:'sb2c4',r:32,hp:38,sc:1,ai:'strafer',rot:0,vy:190,tr:.7,gs:.78,bd:7,ram:0,dive:{gs:1.12,at:250},
  nose:{rng:220,dps:6,v:330},bomb:{rng:110,dm:60,acc:.6},tur:{rate:3,n:1,v:300,rng:180,acc:.3,arc:.4,sp:.18,min:70}}, // zwei 20 mm in den Flügeln, Heckschütze mit zwei 7,62 mm
 tbm3:{n:'TBM-3 Avenger',s:'tbm3',r:34,hp:42,sc:1,ai:'strafer',rot:0,vy:172,tr:.6,gs:.84,bd:7,ram:0,
  nose:{rng:200,dps:5,v:330},bomb:{rng:130,dm:55,acc:.55},tur:{rate:2.8,n:1,v:330,rng:200,acc:.35,arc:.3,sp:.16,min:70}},
 /* Mission 14 (08-schiff.js): tbmt = Avenger mit Torpedo, f4ut/f6ft = Jäger, die die Flak der Zerstörer niederhalten, pbm = Flugboot als Fühlungshalter, nicht abzuschießen, nur zu vertreiben */
 tbmt:{n:'TBM-3 Avenger mit Torpedo',s:'tbm3',r:34,hp:40,sc:1,ai:'torp',rot:0,vy:112,tr:1.25,gs:.84,bd:7,ram:0,tur:{rate:2.6,v:330,rng:210,arc:.3,sp:.16,min:70}},
 f4ut:{n:'F4U-1D Corsair',s:'f4ud',r:25,hp:27,sc:1,ai:'strafer',rot:0,vy:215,tr:1,gs:.86,bd:8,ram:0,nose:{rng:235,dps:10,v:340}},
 pbm:{n:'PBM-5 Mariner',s:'pbm',r:46,hp:120,sc:1,ai:'schatten',rot:0,bd:6,ram:0},
 f4ud:{n:'F4U-1D Corsair',s:'f4ud',r:25,hp:27,sc:1,ai:'ftr',rot:0,vy:270,tr:.9,bd:8,ram:10,rate:1.25,burst:{n:3,v:315},rng:400,tgt:.3,
  tac:'bz',rotte:2,app:['high','side','rear','high'],ret:1,acc:.68,nerve:1.1,ev:['dive','dive','roll']},
 f6f5:{n:'F6F-5 Hellcat',s:'f6f5',r:25,hp:28,sc:1,ai:'ftr',rot:0,vy:255,tr:.97,bd:8,ram:10,rate:1.25,burst:{n:3,v:315},rng:380,tgt:.3,
  tac:'weave',rotte:2,app:['high','front','side','rear'],ret:1,acc:.68,nerve:1,ev:['dive','roll','break']},
 /* P-51D (Mission 17): schneller als alles, was Atsugi hat. p51 = freie Jagd, taucht durch und kommt wieder; p51s = Sturz auf einen Zug (ai 'blitz', 08-zugknoten.js), bricht = Anteil der Zelle, unter dem sie den Anflug aufgibt */
 p51:{n:'P-51D Mustang',s:'p51d',r:24,hp:34,flieht:.5,sc:1,ai:'ftr',rot:0,vy:320,tr:.78,bd:8,ram:10,rate:1.15,burst:{n:4,v:335},rng:420,tgt:0,
  tac:'bz',rotte:2,app:['high','front','side','rear'],ret:2,acc:.5,nerve:.7,ev:['dive','dive','roll']},
 /* Mission 18 (08-zzkreuz.js): die Aufständischen aus Atsugi. Sie greifen nur die weißen Maschinen an; nerve hoch: Vor Ren weichen sie nicht aus, er ist einer von ihnen */
 za:{n:'A6M5',s:'zero52',r:22,hp:30,sc:1,ai:'ftr',rot:0,vy:235,tr:1.45,bd:9,ram:4,rate:1.25,burst:{n:2,v:320},rng:350,tgt:1,tac:'weave',rotte:2,app:['front','side','rear','high'],ret:2,acc:.55,nerve:3,ev:['roll','break']},
 ra:{n:'J2M3 Raiden',s:'raiden',r:21,hp:30,sc:1,ai:'ftr',rot:0,vy:285,tr:.95,bd:12,ram:4,rate:1.2,burst:{n:3,v:330},rng:380,tgt:1,tac:'bz',rotte:2,app:['high','front','side'],ret:2,acc:.6,nerve:3,ev:['roll','dive']},
 shb:{n:'N1K2-J mit Bomben',s:'shidenb',r:24,hp:9999,sc:1,ai:'letzt',rot:0,vy:0,bd:12,ram:0}, // Mission 19: Kōji und seine drei
 bruder:{n:'N1K2-J',s:'shiden',r:24,hp:9999,sc:1,ai:'bruder',rot:0,vy:0,bd:12,ram:0},
 p51s:{n:'P-51D Mustang',s:'p51d',r:24,hp:32,sc:1,ai:'blitz',rot:0,vy:430,bd:8,ram:0,rng:330,bricht:.8},
 f6fn:{n:'F6F-5N Hellcat',s:'f6f5',r:25,hp:46,flieht:.6,sc:1,ai:'ftr',rot:0,vy:225,tr:.9,bd:7,ram:10,rate:1.2,burst:{n:3,v:300},rng:360,tgt:1,
  tac:'bz',rotte:1,app:['rear','side','rear'],ret:1,acc:.66,nerve:1,ev:['dive','break']}, // Nachtjäger der Marines mit Radar: kommt allein, von hinten unten, und zieht angeschossen ab (Mission 16)
 f6f:{n:'F6F-3 Hellcat',s:'f6f',r:25,hp:28,sc:1,ai:'ftr',rot:0,vy:250,tr:.95,bd:8,ram:10,rate:1.3,burst:{n:3,v:310},rng:380,tgt:.35,
  tac:'weave',rotte:2,app:['high','front','side','rear'],ret:1,acc:.68,nerve:1,ev:['dive','roll','break']}, // schneller und robuster als die Zero; Navy-Rotten fliegen den Thach Weave
 f6h:{n:'F6F-3 Hellcat',s:'f6f',r:25,hp:52,flieht:.45,sc:1,ai:'ftr',rot:0,vy:275,tr:.95,bd:9,ram:10,rate:.8,burst:{n:4,v:330},rng:420,tgt:.85,
  tac:'bz',rotte:2,app:['high','high','side'],ret:2,acc:.85,nerve:1.3,ev:['dive','roll','break']}, // vom Radar geführt: wartet hoch über den Wolken, stürzt durch den Verband und zieht wieder hoch
 f6n:{n:'F6F-3 Hellcat',s:'f6n',r:25,hp:400,sc:1,ai:'ftr',rot:0,vy:265,tr:1.5,bd:7,ram:0,slip:140,rate:.95,burst:{n:3,v:330},rng:380,tgt:0,
  tac:'weave',rotte:1,app:['high','side','front'],ret:99,acc:.72,nerve:.6,ev:['roll','break','dive']}, // Nummer 17: der beste Flieger, dem Ren begegnet (Mission 7)
 fm2:{n:'FM-2 Wildcat',s:'fm2',r:24,hp:24,sc:1,ai:'ftr',rot:0,vy:215,tr:1.35,bd:7,ram:10,rate:1.3,burst:{n:2,v:310},rng:350,tgt:.7,
  tac:'weave',rotte:2,app:['high','side','front'],ret:1,acc:.6,nerve:1,ev:['roll','break','dive']}, // leichter und stärker als die F4F-4, vier MG: der Jäger der kleinen Träger (Mission 8)
 f4f:{n:'F4F-4 Wildcat',s:'f4f',r:24,hp:22,sc:1,ai:'ftr',rot:0,vy:200,tr:1.25,bd:8,ram:10,rate:1.5,burst:{n:3,v:290},rng:340,tgt:.4,
  tac:'weave',rotte:2,app:['front','side','rear'],ret:1,acc:.6,nerve:.8,ev:['break','roll','dive']},  // sechs 12,7 mm, wendig, aber langsamer als die Zero im Steigen
 f4fk:{n:'F4F-4 Wildcat',s:'f4f',r:24,hp:20,sc:1,ai:'folger',rot:0,vy:200,bd:8,ram:0}, // Mission 1: hängt sich an einen stürzenden Bomber (08-oel.js)
 uso:{n:'Tanker',s:'uso',r:40,hp:999,sc:1,ai:'ground',g:1,ship:1,wr:18,wl:98,rot:0,tu:[],rate:2.4,fire:{n:1,sp:0,v:240,at:'ta',k:1,fz:{r:24,sc:50}},acc:.35,bd:7},
 p38v:{n:'P-38G Lightning',s:'p38',r:32,hp:34,flieht:.42,sc:1,ai:'ftr',rot:0,vy:300,tr:.55,bd:9,ram:12,rate:1.1,burst:{n:3,v:320},rng:420,tgt:0,
  tac:'bz',rotte:2,app:['high','rear','side','high'],ret:1,acc:.7,nerve:1,ev:['dive']}, // Mission 2: Wer raucht, geht mit Vollgas heim. Es sind 400 Meilen
 f4u:{n:'F4U-1 Corsair',s:'f4u',r:25,hp:26,sc:1,ai:'ftr',rot:0,vy:265,tr:.85,bd:8,ram:10,rate:1.3,burst:{n:3,v:310},rng:400,tgt:.4,
  tac:'bz',rotte:2,app:['high','side','rear','high'],ret:1,acc:.65,nerve:1.1,ev:['dive','dive','roll']}, // schnell im Sturz, taucht vor der Zero ab
 p38:{n:'P-38G Lightning',s:'p38',r:32,hp:30,sc:1,ai:'ftr',rot:0,vy:300,tr:.55,bd:9,ram:12,rate:1.1,burst:{n:3,v:320},rng:420,tgt:.45,
  tac:'bz',rotte:2,app:['high','rear','side','high'],ret:1,acc:.7,nerve:1,ev:['dive']},              // Bugbewaffnung ohne Konvergenz, hohe Anflüge, kein Kurvenkampf
 /* Übungsflug (08-uebung.js): schul = Flugschüler im Zweisitzer, treffen heißt filmen; sack = geschleppter Stoffsack als Ziel */
 zs:{n:'A6M2-K',s:'a6m2k',r:23,hp:15,sc:1,ai:'ftr',schul:1,rot:0,vy:205,tr:1.15,bd:6,ram:0,rate:1.7,burst:{n:2,v:300},rng:300,tgt:0,
  tac:'weave',rotte:2,app:['front','side','rear'],ret:6,acc:.3,nerve:1.4,ev:['break','roll']}, // brav nach Lehrbuch, spät im Ausweichen
 zsho:{n:'A6M2-K',s:'a6m2k',r:23,hp:22,sc:1,ai:'ftr',schul:1,rot:0,vy:225,tr:1.3,bd:7,ram:0,rate:1.2,burst:{n:3,v:310},rng:340,tgt:0,
  tac:'weave',rotte:1,app:['front','high','side'],ret:8,acc:.45,nerve:1.1,ev:['roll','break']}, // Shō: mutig, gibt nicht auf
 zkoji:{n:'A6M2',s:'zero',r:22,hp:80,sc:1,ai:'ftr',rot:0,vy:250,tr:1.9,bd:18,ram:0,rate:.5,burst:{n:4,v:380},rng:360,tgt:0,slip:150,
  tac:'weave',rotte:1,app:['high','side','rear'],ret:99,acc:.75,nerve:.45,ev:['roll','break','break']}, // Kōji im Übungskampf: dieselbe Zero wie Ren, kurvt enger als jeder Gegner; slip = rutscht aus Rens Visier (px/s)
 /* B-29 (08-riesen.js): ai 'riese'. hp = ganze Maschine, mot = Zelle je Motor, motz = Zusatzschaden, wenn ein Motor ausfällt, mg77 = Wirkung der 7,7 mm.
    tur = Feuerstöße der ferngesteuerten Türme (zusammen zehn bis zwölf 12,7 mm, dazu der Heckstand): rate Pause, n Schuss, f Lage am Rumpf (px von der Mitte nach vorn), tv Geschosstempo */
 b29:{n:'B-29 Superfortress',s:'b29',r:70,hp:340,mot:64,motz:26,mg77:.3,sc:1,ai:'riese',rot:0,gs:.8,bd:5,ram:0,acc:.7,tv:330,sink:.09,tur:{heck:{rate:2,n:5,f:-90},seite:{rate:2.9,n:4,f:57},bug:{rate:3.2,n:3,f:60}}},
 b29n:{n:'B-29 Superfortress',s:'b29n',r:70,hp:640,mot:125,motz:70,sc:1,ai:'strom',rot:0,gs:.92,bd:5,ram:0,acc:.6,tv:320,sink:.11,tur:{heck:{rate:2.4,n:4,f:-90}}}, // Mission 12: niedrig, einzeln, nur noch die Heckwaffe an Bord (08-nacht.js)
 sack:{n:'Schleppsack',s:null,r:17,hp:1,sc:1,ai:'sack',rot:0,ram:0,bd:0},
 /* Schiffe und Flak: feuern Granaten (k 1) auf das nächste Flugzeug, Spieler oder Verbündete. fz = Zeitzünder: die Granate zerplatzt am vorausberechneten Punkt
    zur dunklen Sprengwolke (r = Wirkradius, sc = Streuung des Sperrfeuers), acc = Vorhalt; zz = Zickzack der Schiffe (v = Quertempo px/s, p = Periode s) */
 cve:{n:'Geleitträger',s:'cve',r:60,hp:999,sc:1,ai:'ground',g:1,ship:1,deck:1,wr:26,wl:150,rot:0,tu:[],rate:.8,fire:{n:2,sp:.1,v:250,at:'ta',k:1,fz:{r:26,sc:52}},acc:.45,bd:7},
 usdd:{n:'Zerstörer',s:'usdd',r:48,hp:999,sc:1,ai:'ground',g:1,ship:1,wr:28,wl:84,rot:0,tu:[[0,-48],[0,56]],ts:'tur_aa',rate:.95,fire:{n:2,sp:.1,v:250,at:'ta',k:1,fz:{r:28,sc:46}},acc:.55,bd:8},
 usde:{n:'Geleitzerstörer',s:'usde',r:40,hp:999,sc:1,ai:'ground',g:1,ship:1,wr:16,wl:78,rot:0,tu:[[0,-45],[0,54]],ts:'tur_aa',rate:1.1,fire:{n:1,sp:0,v:250,at:'ta',k:1,fz:{r:26,sc:46}},acc:.55,bd:7},
 dd:{n:'Zerstörer',s:'cruiser',r:48,hp:70,sc:1,ai:'ground',g:1,ship:1,dv:-26,wr:28,wl:84,wu:780,rot:0,tu:[[0,-48],[0,56]],ts:'tur_aa',rate:1.05,fire:{n:2,sp:.1,v:230,at:'ta',k:1,fz:{r:30,sc:46}},acc:.55,zz:{v:16,p:11},bd:9},
 pc:{n:'Korvette',s:'boat',r:24,hp:16,sc:1,ai:'boat',g:1,ship:1,dv:-16,wr:16,wl:42,wu:340,rot:0,tu:[[0,6]],ts:'tur_aa',rate:1.6,fire:{n:1,sp:0,v:240,at:'ta',k:1},acc:.4,zz:{v:12,p:8},bd:8},
 aa:{n:'Flakstellung',s:'flak',r:19,hp:8,sc:1,ai:'ground',g:1,rot:0,tu:[[0,0]],ts:'tur_aa',rate:1.4,fire:{n:1,sp:0,v:250,at:'ta',k:1,fz:{r:28,sc:40}},acc:.5,bd:8},
};
/* Eigene Schiffe und Flak am Boden (09-harbor.js): ship = Schiff (wr/wl halbe Breite und Länge in px), aa = eigene Flak (rate, rng, r = Wirkradius, dm = Schaden, sc = Streuung, acc = Vorhalt, n = Rohre je Salve, mg = leichte 25-mm-Flak mit Leuchtspur: rate, n = Schuss je Stoß, rng) */
const AL_OWN={
 maru:{n:'Frachter',s:'maru',ship:1,g:1,hp:64,r:34,wr:20,wl:92,tu:[],aa:{rate:2.6,rng:300,r:22,dm:2,sc:46,acc:.3,mg:{rate:1.9,n:4,rng:240}}},   // leichte Flak an Bord
 tanker:{n:'Tanker',s:'tanker',ship:1,g:1,hp:70,r:34,wr:18,wl:98,tu:[],aa:{rate:3,rng:300,r:22,dm:2,sc:46,acc:.3,mg:{rate:1.9,n:4,rng:240}}},
 jdd:{n:'Zerstörer',s:'jdd',ship:1,g:1,hp:110,r:40,wr:24,wl:84,dv:-6,tu:[[0,-48],[0,10],[0,56]],ts:'tur_aa',aa:{rate:.85,rng:380,r:28,dm:3,sc:40,acc:.55,mg:{rate:1.1,n:5,rng:280}}},
 jca:{n:'Schwerer Kreuzer',s:'jca',ship:1,g:1,hp:210,r:50,wr:22,wl:128,dv:-4,tu:[[0,-88],[0,-70],[0,-52],[0,70],[0,90]],ts:'tur_aa',aa:{rate:.7,n:2,rng:440,r:32,dm:6,sc:46,acc:.55,mg:{rate:.8,n:6,rng:300}}}, // Myōkō-Klasse: 12,7-cm-Flak und viele 25-mm-Rohre
 jbb:{n:'Schlachtschiff',s:'jbb',ship:1,g:1,hp:300,r:60,wr:27,wl:136,tu:[[0,-91],[0,-67],[0,47],[0,86]],ts:'tur_mid',aa:{rate:.6,n:2,rng:450,r:32,dm:6,sc:46,acc:.55,mg:{rate:.6,n:7,rng:310}}}, // Kongō-Klasse (Haruna): liegt fest, dicht mit 12,7-cm-Flak und 25-mm-Drillingen besetzt
 jcv:{n:'Flugzeugträger',s:'jcv',ship:1,g:1,hp:180,r:60,wr:24,wl:140,tu:[],aa:{rate:.9,n:2,rng:420,r:30,dm:5,sc:46,acc:.5,mg:{rate:.8,n:6,rng:300}}}, // Unryū-Klasse (Amagi, Katsuragi): fertig gebaut, aber ohne Flugzeuge
 /* Mission 14: fl = Lage der Flakrohre, viel = so viele Angreifer dürfen zugleich auf dieses Schiff zielen; die 46-cm-Türme zeichnet 08-schiff.js */
 yamato:{n:'Schlachtschiff Yamato',s:'yamato',ship:1,g:1,hp:1000,r:70,wr:31,wl:204,viel:5,tu:[],fl:[[21,23],[-21,23],[21,-3],[-21,-3],[21,-29],[-21,-29],[21,42],[-21,42]],aa:{rate:.42,n:3,rng:480,r:30,dm:3,sc:58,acc:.4,mg:{rate:.4,n:7,rng:330}}},
 ydd:{n:'Zerstörer',s:'jdds',ship:1,g:1,hp:110,r:30,wr:17,wl:61,tu:[[0,-35],[0,7],[0,41]],ts:'tur_dd',aa:{rate:.95,rng:380,r:28,dm:3,sc:48,acc:.5,mg:{rate:1.1,n:5,rng:280}}},
 yahagi:{n:'Leichter Kreuzer Yahagi',s:'jcl',ship:1,g:1,hp:200,r:44,wr:15,wl:121,tu:[],fl:[[9,30],[-9,30],[9,-10],[-9,-10]],aa:{rate:.9,n:2,rng:420,r:28,dm:3,sc:52,acc:.45,mg:{rate:.8,n:5,rng:300}}},
 muni:{n:'Munitionsschiff',s:'maru',ship:1,g:1,hp:46,r:34,wr:20,wl:92,tu:[],boom:1,aa:{rate:2.6,rng:300,r:22,dm:2,sc:46,acc:.3,mg:{rate:1.9,n:4,rng:240}}}, // Frachter mit Munition: geht er unter, fliegt er in die Luft
 revet:{n:'Splitterschutzwall',s:'zero',draw:'revet',g:1,hp:52,r:30,tgt:1,lost:'Der Splitterschutzwall ist getroffen'}, // Erdwall am Flugfeld mit einer Zero, daneben Hirano
 aaj:{n:'Flakstellung',s:'flak',g:1,hp:20,r:19,inv:1,tu:[[0,0]],ts:'tur_aa',aa:{rate:1.35,rng:420,r:30,dm:6,sc:38,acc:.5,mg:{rate:1.3,n:5,rng:300}}}, // 25-mm-Zwillinge und 12,7-cm-Batterien rund um den Hafen
 aat:{n:'Flakstellung',s:'flak',g:1,hp:20,r:19,inv:1,tu:[[0,0]],ts:'tur_aa',aa:{rate:2.6,rng:360,r:26,dm:3,sc:64,acc:.15,mg:{rate:2.4,n:4,rng:260}}}, // Truk: wenige Geschütze ohne Feuerleitradar, schießen langsam und ungenau
};
/* Verbündete im Verband: hp, r = Trefferradius, gun = Bordschütze (rng Reichweite, fwd = nur nach vorn), inv = kann nicht fallen (nur durch das Drehbuch) */
const AL={
 val:{n:'D3A2',s:'val',hp:40,r:26,gun:{rate:1.1,rng:190,v:560}},          // ein Heckschütze mit 7,7 mm Typ 92
 zero:{n:'A6M2',s:'zero',hp:40,r:22,gun:{rate:.24,rng:320,v:950,fwd:1},  // Rottenflieger und Begleitjäger
  /* als Rottenflieger (wing) mit eigener KI (08-wing.js): v/vmax = Tempo, tr = Wendigkeit (enger als jeder US-Jäger), leash = wie weit er sich von Ren löst,
     rng = Schussweite, can20 = Entfernung für die 20 mm, acc = Vorhalt, mg/can = Munition wie bei Ren */
  wm:{v:270,vmax:340,tr:2.6,leash:430,rng:330,can20:210,acc:.8,mg:1360,can:120},
  /* als Jäger der eigenen Ketten (jagd, 08-jagd.js): jagt selbstständig, greift auch die Bomber an, kann fallen; hp = Zelle, dm = Anteil am vollen Schaden, ret = Zelle, ab der mancher heimfliegt */
  jg:{v:265,vmax:335,tr:2.3,rng:260,can20:150,acc:.5,mg:1360,can:120,hp:7,dm:.3,ret:.5},
  wmNeu:{tr:2.2,leash:340,rng:280,can20:180,acc:.55}}, // der junge Ersatzmann (4b, 5b): weniger Vorhalt, schießt erst näher, dreht weiter
 lok:{n:'Lokomotive',g:1,hp:1,r:12,tu:[],tgt:0},wagen:{n:'Personenwagen',g:1,hp:1,r:12,tu:[],tgt:0},bruecke:{n:'Brücke',g:1,hp:1,r:30,tu:[],draw:'none',tgt:0}, // Mission 11 (08-zug.js)
 zero52:{n:'A6M5',s:'zero52',hp:40,r:22,wm:{v:275,vmax:350,tr:2.5,leash:430,rng:330,can20:220,acc:.8,mg:1360,can:200},jg:{v:270,vmax:345,tr:2.2,rng:260,can20:160,acc:.4,mg:1360,can:200,hp:6,dm:.3,ret:.4}},
 weiss:{n:'G4M1',s:'weiss',hp:60,r:50,gk:1}, // Mission 18: ohne Waffen
 raiden:{n:'J2M3 Raiden',s:'raiden',hp:40,r:21,jg:{v:285,vmax:370,tr:1.7,rng:280,can20:230,acc:.45,mg:0,can:400,hp:7,dm:.3,ret:.4}}, // Abfangjäger der 302. Marinefliegergruppe in Atsugi: vier 20 mm, steigt schnell, kurvt schlecht, ohne Turbolader in großer Höhe schwach
 shiden:{n:'N1K2-J',s:'shiden',hp:36,r:22,wm:{v:300,vmax:385,tr:2.3,leash:420,rng:330,can20:300,acc:.75,mg:0,can:900},sw:{v:285,vmax:300,tr:2.4,rng:330,can20:300,acc:.6,mg:0,can:900,dm:.2}, // Mission 13: im Schwarm neben Ren (08-schwarm.js) und als Jäger der 343. Gruppe
  jg:{v:285,vmax:375,tr:2.3,rng:270,can20:210,acc:.42,mg:0,can:900,hp:7,dm:.2,ret:.4}},
 zramm:{n:'A6M5 ohne Waffen',s:'zero52',hp:40,r:22}, // Rammrotte: Waffen und Panzerung ausgebaut, um die Höhe zu erreichen
 tenzan:{n:'B6N2 Tenzan',s:'tenzan',hp:15,r:32,bom:1,gun:{rate:1.1,rng:190,v:560}},   // Torpedobomber, drei Mann, Heckschütze mit 7,7 mm
 tenzanb:{n:'B6N2 Tenzan',s:'tenzanb',hp:20,r:32,bom:1,gun:{rate:1,rng:200,v:560}},    // Arais Maschine mit dem weißen Rumpfband
 suisei:{n:'D4Y1 Suisei',s:'suisei',hp:12,r:25,bom:1,gun:{rate:1.2,rng:180,v:560}},    // Sturzkampfbomber, schnell, aber ohne Schutz für Tanks und Besatzung
 shiragiku:{n:'K11W1 Shiragiku',s:'k11w',hp:30,r:27,last:1}, // Schulflugzeug mit zwei 250-kg-Bomben, unbewaffnet (Mission 16, 08-stimme.js)
 zerob:{n:'A6M5 mit Bombe',s:'zerob',hp:15,r:22,last:1},  // 250 kg unter dem Rumpf: träge, unbewaffnet im Verband, Ziel des Begleitschutzes (Mission 8)
 zerobb:{n:'A6M5 mit Bombe',s:'zerobb',hp:15,r:22,last:1}, // mit dem weißen Rumpfband von Arai
 valb:{n:'D3A mit Bombe',s:'val',hp:18,r:26,last:1}, // Sturzkampfbomber aus einem Schulverband, langsam, ohne Schützen (Mission 15)
 schul:{n:'A6M2-K',s:'a6m2k',hp:40,r:22}, // Flugschüler in Formation (Mission 6)
 betty:{n:'G4M1',s:'betty',hp:80,r:52,gun:{rate:.9,rng:230,v:560}},      // Heckstand mit 20 mm, Rumpfstände mit 7,7 mm
 ...AL_OWN,
};

/* Datum einer Mission als Zahl JJJJMMTT und der Abschnitt der US-Hoheitszeichen: 0 Stern im Kreis, 1 ab 28. Juni 1943 mit Balken und rotem Rand,
   2 ab Mitte September 1943 mit blauem Rand (Modelle id@0..2 in 01-plane3d.js) */
const MONATE=['januar','februar','märz','april','mai','juni','juli','august','september','oktober','november','dezember'];
function datum(L){const m=/(\d+)\.\s*(\S+)\s+(\d{4})/.exec(L&&L.date||'');if(!m)return 0;return +m[3]*1e4+(MONATE.indexOf(m[2].toLowerCase())+1)*100+ +m[1]}
function eraOf(L){const d=datum(L);return d>=19430917?2:d>=19430628?1:0}
/* Wellen und Drehbuch: grp = Gegnergruppe, say = Funkspruch während des Flugs, evt = Ereignis (MEV in 08-guns.js) */
let GID=0;const grp=(t,ty,n,x,dx=60,dt=.5,o)=>{const gid=++GID;return Array.from({length:n},(_,i)=>({t:t+i*dt,ty,x:x+i*dx,o:{...o,gid},dmin:o&&o.dmin}))}; // eine Gruppe fliegt als Rotte oder Schwarm
const say=(t,w,s)=>({t,say:w,s}),evt=(t,fn,o={})=>({t,fn,...o});
function expand(L){return(L.script||[]).filter(s=>(s.dmin||0)<=dif).slice().sort((a,b)=>a.t-b.t)}

/* Gelände. Kartenweg d in Pixeln (70 px je Sekunde); x 0..480. coast: Küste links als [d, x]; defs: Stellungen an Land [Gegner, x, d] */
const hz=(x,d,w,h,c,a)=>({t:'house',x,d,w,h,c,a}),WALL=[214,206,186],RED=[181,85,58];
const ROOF=[118,118,112],RUST=[112,76,56],hsh=(i,k,sd)=>{const v=Math.sin((i+1)*12.9898+k*78.233+sd*37.719)*43758.5453;return v-Math.floor(v)},
 hroof=r=>r<.5?ROOF:r<.8?RUST:[164,156,140],
 town=(x0,x1,d0,d1,n,sd)=>Array.from({length:n},(_,i)=>{const r=k=>hsh(i,k,sd);return hz(Math.round(x0+r(1)*(x1-x0)),Math.round(d0+r(2)*(d1-d0)),Math.round(10+r(3)*12),Math.round(8+r(4)*8),hroof(r(5)),r(6)<.5?0:Math.PI/2)}), // Häuser mit Wellblechdächern
 street=(x1,d1,x2,d2,gap,sd)=>{const L=Math.hypot(x2-x1,d2-d1),n=Math.floor(L/gap),a=Math.atan2(x2-x1,d2-d1),o=[];for(let i=0;i<n;i++)for(const s of[-1,1]){const r=k=>hsh(i*2+(s>0),k,sd);if(r(7)<.18)continue;
  const t=(i+.5)/n,w=Math.round(12+r(3)*10),h=Math.round(9+r(4)*6),off=s*(10+h/2+r(5)*4);o.push(hz(Math.round(x1+(x2-x1)*t+Math.cos(a)*off),Math.round(d1+(d2-d1)*t-Math.sin(a)*off),w,h,hroof(r(6)),-a))}return o}; // Häuser zu beiden Seiten einer Straße
// Mission 1: Eisengrundsund. Erst offenes Meer, dann Savo, am Ende die Nordküste Guadalcanals bei Lunga Point und Florida Island rechts
const TER_M1={type:'coast',pal:'reef',seed:13,open:0,ch:1,
 coast:[[0,-240],[8300,-240],[8900,20],[9500,70],[10300,96],[11300,60],[12000,-40],[12500,-240],[20000,-240]],
 islands:[{x:240,d:330,rx:236,ry:900,s:2,h:.36,clear:1},{x:470,d:2500,r:44,ry:80,s:2},{x:30,d:3500,r:26,s:12},{x:380,d:5000,r:70,ry:78,s:3,h:1.5},{x:470,d:6900,r:34,s:6},{x:560,d:9700,r:110,ry:300,s:4,h:1.2},{x:20,d:13900,r:80,ry:90,s:3,h:1.5}],
 structs:[{t:'strip',x:240,d:420,w:74,h:1060,a:0},{t:'road',x1:392,d1:40,x2:400,d2:1000,w:6},...town(392,440,300,760,9,17),...town(40,96,420,900,7,23),{t:'road',x1:-14,d1:8950,x2:50,d2:9500,w:7},{t:'road',x1:50,d1:9500,x2:40,d2:10700,w:7},{t:'pier',x:92,d:10250,w:46,h:7,a:0},hz(24,10200,14,9,WALL),hz(44,10240,11,8,RED),hz(20,10300,12,10,WALL)],
 defs:[['aa',50,9600],['aa',34,10050],['aa',60,10500]]};
// Mission 2: Dschungel im Süden Bougainvilles, braune Flüsse, kein Meer
const TER_M2={type:'land',pal:'bougain',seed:17,forest:.55,meer:4500,
 rivers:[{pts:[[-20,900],[120,1150],[200,1500],[330,1800],[520,2050]],w:30},{pts:[[-20,3300],[160,3500],[280,3650],[520,3900]],w:34}],
 coast:[[0,1200],[4500,900],[4800,470],[5150,190],[5500,96],[6400,70],[7400,20],[8200,-120],[8600,-240],[20000,-240]],
 lakes:[],structs:[],defs:[]};

// Mission 3: Russell-Inseln. Offenes Meer, dann Pavuvu links und Banika rechts mit Riffen und Flak der Amerikaner
const TER_M3={type:'reef',seed:21,open:1100,
 islands:[{x:40,d:2600,r:40,s:3},{x:120,d:4700,r:110,ry:150,s:5,h:1.2},{x:430,d:5600,r:70,ry:90,s:7},{x:470,d:7600,r:90,ry:110,s:9,h:1.1},{x:60,d:8200,r:60,s:11},
  {x:20,d:10350,r:150,ry:165,s:4,h:2.7},{x:500,d:9500,r:50,s:6},{x:240,d:13250,rx:330,ry:820,s:2,h:.4,clear:1}],
 structs:[{t:'strip',x:300,d:13200,w:62,h:900,a:0},...town(392,440,12850,13500,8,19)],defs:[['aa',120,4700],['aa',100,4640],['aa',440,5600],['aa',455,7600]]};
// Mission 4: Rabaul, 2. November 1943. Von Süden über die Blanche-Bucht in den Simpson-Hafen; links der Vulcan, rechts der rauchende Tavurvur und das Flugfeld Lakunai,
// am Ende die Stadt. own = eigene Schiffe und Flakstellungen [Verbündeter, x, d, Zusatz], plume = Rauchsäule eines Vulkans [x, d, Stärke]
const TER_M4={type:'coast',pal:'rabaul',seed:31,open:500,volc:1,dirt:1,
 coast:[[0,-240],[500,-240],[900,70],[1500,120],[2400,90],[3200,105],[4200,115],[4900,150],[5300,520],[9000,520]],
 islands:[{x:20,d:1500,r:110,ry:125,s:4,h:3,volc:{cr:.3,ash:.9}},{x:470,d:1250,r:100,ry:110,s:6,h:3.4,volc:{cr:.28}},{x:392,d:2000,r:30,s:9,h:.7},{x:575,d:3600,rx:175,ry:1750,s:12,h:1.1}],
 structs:[{t:'strip',x:458,d:3700,w:40,h:470,a:.03},{t:'road',x1:455,d1:3420,x2:430,d2:5300,w:6},{t:'road',x1:30,d1:2600,x2:70,d2:5300,w:6},
  {t:'pier',x:138,d:3050,w:52,h:8,a:0},{t:'pier',x:146,d:3650,w:60,h:8,a:0},{t:'pier',x:150,d:4250,w:56,h:8,a:0},{t:'pier',x:170,d:4800,w:60,h:9,a:0},
  ...street(70,2700,90,4900,30,1),...town(400,470,4500,5100,10,2),
  {t:'road',x1:0,d1:5600,x2:480,d2:5640,w:8},{t:'road',x1:0,d1:6050,x2:480,d2:6020,w:8},{t:'road',x1:0,d1:6480,x2:480,d2:6500,w:8},{t:'road',x1:150,d1:5300,x2:160,d2:6800,w:8},{t:'road',x1:320,d1:5300,x2:330,d2:6800,w:8},
  ...street(0,5600,480,5640,26,3),...street(0,6050,480,6020,26,4),...street(0,6480,480,6500,28,5),...street(150,5300,160,6800,26,6),...street(320,5300,330,6800,26,7)],
 own:[['maru',250,900],['jdd',300,1500],['tanker',210,2090,{pid:'n1'}],['maru',335,2300],['jdd',215,2720],['maru',330,2880],['jca',262,3260],['maru',325,3640],['maru',212,3780],['jdd',325,4200],['maru',215,4330],['jca',275,4720],
  ['aaj',60,1950],['aaj',462,2650],['aaj',78,2950],['aaj',440,3350],['aaj',78,3600],['aaj',445,3800],['aaj',72,4050],['aaj',445,4150],['aaj',455,4500],['aaj',64,4650]],
 plume:[[470,1250,1]],defs:[]};
// Mission 5: Truk, 17. Februar 1944. Erst kreist Ren über dem Flugfeld von Eten (Boden zieht langsam), dann geht es nach Norden über die Lagune:
// links Dublon mit dem Seeflughafen, rechts Fefan, am Ende Moen. Bombentrichter und ausgebrannte Maschinen in Reihen am Flugfeld (crater, wreck)
const crater=(x,d,r)=>({t:'crater',x,d,r}),burnt=(x,d,a)=>({t:'wreck',x,d,a});
const TER_M5={type:'reef',seed:41,open:0,
 islands:[{x:240,d:480,rx:215,ry:560,s:3,h:.32,clear:1},{x:40,d:2050,r:150,ry:190,s:5,h:1.4},{x:470,d:3150,r:150,ry:210,s:7,h:1.6},{x:30,d:4500,r:140,ry:200,s:9,h:1.5},{x:430,d:5200,r:90,s:11,h:1.1}],
 structs:[{t:'strip',x:200,d:470,w:46,h:820,a:0},{t:'road',x1:240,d1:180,x2:330,d2:680,w:6},
  crater(196,300,9),crater(212,520,11),crater(186,700,8),crater(260,420,10),crater(150,610,9),crater(300,820,8),crater(206,150,7),
  burnt(270,240,.3),burnt(292,300,.2),burnt(268,360,.35),burnt(130,400,-.4),burnt(126,470,-.3),burnt(282,560,.25),burnt(128,760,-.2),
  {t:'pier',x:150,d:2000,w:60,h:8,a:0},{t:'pier',x:150,d:2140,w:50,h:8,a:0},...town(20,110,1950,2200,10,8)],
 own:[['revet',338,620,{pid:'n1'}],['aat',112,300],['aat',318,840],
  // die Lagune liegt voller Frachter und Tanker, dazwischen nur zwei Zerstörer; die großen Kriegsschiffe sind abgezogen
  ['maru',230,1300],['maru',340,1420],['jdd',255,1620],['maru',345,1780],['maru',240,1950],['tanker',345,2080],['muni',225,2380,{tag:'muni'}],['maru',330,2580],['maru',215,2700],['tanker',250,3000],
  ['maru',160,3120],['jdd',250,3330],['maru',150,3420],['maru',330,3620],['maru',225,3800],['maru',320,4050],['maru',230,4250],
  ['aat',95,2100],['aat',420,3150],['aat',90,4450]],
 plume:[[270,240,.45,1],[130,400,.4,1],[282,560,.45,1],[128,760,.35,1]],defs:[]};
/* weicher Lauf durch Stützpunkte (Flüsse) */
const lauf=(p,n=5)=>{const o=[],q=i=>p[Math.max(0,Math.min(p.length-1,i))];for(let i=0;i<p.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];o.push([0,1].map(j=>Math.round(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t))))}o.push(p[p.length-1]);return o};
// Mission 6: Kantō-Ebene im April. Start in Atsugi, über den Sagami nach Norden, Bahnlinie nach Hachiōji, dann der Tama mit Kirschbäumen (ch) an beiden Ufern und einer Schulklasse;
// am Ende Felder, Dörfer und Wäldchen für den Übungskampf. zug = Strecke des Personenzugs, fs = Größe der Felder, ch = Kirschbäume
const THATCH=[[104,90,66],[94,82,62],[112,98,74]],KAWARA=[[84,88,92],[74,78,84]],
 dorf=(x,d,n,sd,r=70)=>Array.from({length:n},(_,i)=>{const h=k=>hsh(i,k,sd),a=h(1)*6.283,q=Math.sqrt(h(2))*r*.72,st=h(3)<.62;return hz(Math.round(x+Math.cos(a)*q),Math.round(d+Math.sin(a)*q*1.2),st?Math.round(17+h(4)*6):Math.round(11+h(4)*6),st?Math.round(12+h(5)*3):9,st?THATCH[i%3]:KAWARA[i%2],h(6)<.6?0:1.57)}), // Bauernhäuser mit Strohdach, Nebenhäuser mit grauen Ziegeln
 ZUG=lauf([[-30,3250],[70,3650],[112,4100],[100,5400],[108,6500],[40,6950],[-40,7150]],3),gleis=p=>p.slice(1).map((b,i)=>({t:'rail',x1:p[i][0],d1:p[i][1],x2:b[0],d2:b[1]}));
const TER_M6={type:'land',pal:'kanto',seed:53,forest:-.09,base:'rgb(84,92,58)',fs:.72,ch:1,dirt:1,zug:ZUG,
 rivers:[{pts:lauf([[-30,2150],[130,2300],[300,2350],[520,2600]]),w:30},{pts:lauf([[520,4150],[390,4450],[335,4900],[350,5500],[325,6000],[390,6500],[520,6850]],4),w:34,ch:1},{pts:lauf([[-30,8500],[180,8700],[330,9050],[520,9150]]),w:26}],
 lakes:[],structs:[{t:'strip',x:240,d:430,w:64,h:860,a:0},{t:'road',x1:318,d1:-20,x2:322,d2:1700,w:6},hz(372,180,44,30,[96,98,94]),hz(372,236,44,30,[88,90,88]),hz(372,292,44,30,[96,98,94]),hz(368,380,26,12,KAWARA[0]),hz(368,404,26,12,KAWARA[1]),hz(368,428,26,12,KAWARA[0]),
  {t:'road',x1:322,d1:1700,x2:250,d2:2100,w:6},{t:'road',x1:250,d1:2100,x2:246,d2:3300,w:6},{t:'bridge',x:248,d:2330,w:11,h:104,a:0},{t:'road',x1:246,d1:3300,x2:300,d2:4100,w:6},{t:'road',x1:300,d1:4100,x2:-10,d2:4420,w:6},{t:'road',x1:-10,d1:6850,x2:150,d2:7000,w:6},
  ...gleis(ZUG),{t:'road',x1:-10,d1:5180,x2:490,d2:5240,w:6},{t:'bridge',x:343,d:5223,w:11,h:112,a:-1.45},{t:'klasse',x:262,d:5560},
  {t:'road',x1:150,d1:7000,x2:300,d2:8300,w:6},{t:'road',x1:300,d1:8300,x2:210,d2:9800,w:6},{t:'bridge',x:283,d:8850,w:11,h:96,a:.06},
  ...dorf(90,1250,14,11),...dorf(410,1900,12,12),...dorf(120,2850,16,13),...dorf(400,3500,16,14),...dorf(210,4600,9,15,50),...dorf(190,5900,12,16,46),...dorf(180,7500,16,17),...dorf(400,7900,12,18),...dorf(120,9500,16,19),...dorf(380,10100,14,20)],
 defs:[]};
/* Mission 6 in zwei Fassungen: mit Kōji aus der gemeinsamen Zeit (m6) und mit Kōji, der seit dem Sommer 1943 daheim war und jetzt Fluglehrer ist (m6b).
   Kräfteverhältnis nach der Geschichte: kein Gegner. Zwischen dem Doolittle-Angriff (18. April 1942) und Yawata (15./16. Juni 1944, 75 B-29) fiel keine Bombe auf die Hauptinseln,
   der Himmel über der Kantō-Ebene war im April 1944 leer bis auf Schulflugzeuge. Darum ein reiner Übungsflug: Schleppsack mit scharfer Munition, danach Luftkampf mit der Filmkamera (Typ 89). */
function M6(heim){const v=(a,b)=>heim?b:a;
 return{id:heim?'m6b':'m6',base:'m6',alt:heim,after:'m6_nach',before:'m6_vor',name:'Kirschblüten',date:'8. April 1944',place:'Kantō-Ebene',act:1,layer:'Land: Felder und Flüsse',pl:'a6m2',terrain:TER_M6,noSea:1,v:50,takeoff:{x:240},drill:1,art:['k5y','zero'],
 obj:'Übungsflug mit vier Schülern. Und irgendwo da oben wartet Kōji.',goal:{t:'duell'},
 allies:[{k:'schul',x:60,y:750,inv:1,schul:1},{k:'schul',x:130,y:705,inv:1,schul:1},{k:'schul',x:350,y:705,inv:1,schul:1},{k:'schul',x:420,y:750,inv:1,schul:1}],
 duell:{ty:'zkoji',w:'koji',n:2,zeit:100,why:'Kōji hat dich auf Film',sprit:'Atsugi an alle: Sprit für zwanzig Sekunden, dann Landung.',
  start:[{k:'hoch',t:'Kōji kommt aus der Sonne',s:'Im Krieg sagt auch keiner Bescheid!'},{k:'tief',t:'Du sitzt ihm im Nacken'},{k:'vorn',t:'Von vorn, gleiche Höhe'},{k:'hoch',t:'Kōji hat die Höhe'}],
  sag:{ren:[v('He! Das war mein gutes Gesicht!','He! Ein Jahr am Boden, und du bist immer noch schneller.'),'Schon gut, schon gut. Ich zahle.'],er:[v('Hab dich. Lächeln, Ren!','Hab dich. Verbrannt sind die Hände, nicht die Augen.'),'Zwei Punkte. Der Sake geht auf dich, Ren!']},
  schueler:['Ich hatte Sie im Bild, Herr Oberleutnant! Glaube ich.','Schon wieder! Das glaubt mir zu Hause keiner.','Verzeihung, Herr Oberleutnant!'],schlepp:['funk','Schleppmaschine hier. Der Sack ist hinten, Herr Oberleutnant! Hinten!']},
 script:[say(4,'ren','Ketten schließen. Seht nach vorn, nicht auf die Kirschblüten.'),evt(6,'deko',{k:'k5y',n:3,x:-40,y:300,dx:-46,dy:34,vx:58,vy:-6,gs:.58}),
  say(9,'funk','Schleppmaschine an Takigawa: Der Sack ist draußen. Scharfer Schuss frei.'),evt(11,'sack',{s:1,y:270,v:95}),say(15,'sho','Unter uns fliegen Rote Libellen. Vor einem halben Jahr saß ich noch selbst in so einer.'),
  evt(21,'sack',{s:-1,y:220,v:115}),say(24,'ren','Haltet vor. Wo das Ziel jetzt ist, ist es nicht mehr, wenn die Kugel ankommt.'),evt(30,'sack',{s:1,y:330,v:140}),
  say(37,'funk','Schleppmaschine fliegt heim. Danke fürs Vorbeischießen an mir.'),say(41,'ren','Waffen sichern, Filmkamera ein. Jetzt jagt ihr mich. Zu zweit, nie allein.'),evt(44,'kamera'),evt(44.2,'obj',{id:'n1'}),
  ...grp(48,'zs',2,150,180,.5),say(51,'sho','Kusaka greift an!'),...grp(60,'zs',1,330,0,0,{from:'s'}),...grp(64,'zsho',1,170,0),
  say(67,'ren','Nicht geradeaus, Kusaka! Eine Hellcat wartet nicht auf dich.'),say(78,'sho','Noch einmal! Bitte, Herr Oberleutnant, noch einmal!'),evt(79,'nochmal'),
  evt(90,'schulende'),say(90.5,'ren','Genug. Sammeln und nach Hause. Ich komme nach.'),evt(91,'zug',{v:98,n:6}),evt(93,'deko',{k:'k5y',n:2,x:520,y:200,dx:44,dy:40,vx:-56,vy:-10,gs:.58}),
  say(97,'ren','Der Tama. Kirschbäume an beiden Ufern. Da unten winkt eine Schulklasse mit einem roten Tuch.'),evt(106,'duell')],
 objs:[{id:'n1',t:'Alle vier Schüler auf Film',kind:'kills',n:4,hidden:1}],
 note:'Im April 1944 war der Himmel über Tokio leer. Seit April 1942 war keine Bombe auf die Hauptinseln gefallen, erst im Juni 1944 kamen die B-29 aus China. Die Marine übte den Luftkampf mit Filmkameras statt Munition. Neue Piloten kamen mit weit weniger Flugstunden an die Front als die Generation von 1941, weil Treibstoff und Lehrer fehlten.'}}
/* Mission 5 in zwei Fassungen wie Mission 4: mit Kōji (m5) und ohne ihn (m5b).
   Kräfteverhältnis nach der Geschichte: 72 Hellcats im ersten Vorstoß, rund 45 japanische Jäger beim Alarm in der Luft und etwa 45 danach, später fast keiner mehr;
   Angriffswellen zu 18 bis 30 Maschinen; etwa 40 Flakgeschütze ohne Feuerleitradar; rund 50 Handelsschiffe, kaum Kriegsschiffe.
   Im Spiel: erst Luftkampf über dem Flugfeld (eigene Jäger etwa 1:2), dann tröpfelt der letzte Nachschub, ab der zweiten Welle ist Ren mit seinem Rottenflieger allein. Wenig Flak, viele Schiffe */
function M5(ohne){const K=ohne?'ren':'koji',v=(a,b)=>ohne?b:a;
 return{id:ohne?'m5b':'m5',base:'m5',alt:ohne,after:'m5_nach',before:'m5_vor',name:'Hagel',date:'17. Februar 1944',place:'Truk',act:0,layer:'Meer: Atoll',pl:'a6m2',terrain:TER_M5,v:8,dawn:1,takeoff:{x:200},
 obj:'Starte zwischen den Trichtern. Halte die Lagune.',goal:{t:'ships',need:[8,10,8]},jg:{hp:4,acc:.4,ret:.3},
 allies:[{k:'zero',x:90,y:480,jagd:1},{k:'zero',x:140,y:530,jagd:1},{k:'zero',x:390,y:500,jagd:1},{k:'zero',wing:1,inv:1,who:ohne?'neu':'koji'}],
 script:[say(0,'funk','Fliegeralarm! Trägerflugzeuge über Eten, sie sind schon da!'),evt(0,'snd',{k:'siren',far:.3}),evt(0,'obj',{id:'n1'}),...grp(3,'f6fs',2,150,140,.6),
  say(4,K,v('Hellcats im Tiefflug über der Piste! Sie schießen auf alles, was am Boden steht.','Hellcats im Tiefflug. Sie schießen auf alles am Boden.')),...grp(6,'f6f',4,80,105,.35),
  ...grp(11,'f6fs',2,320,-130,.5),say(13,K,v('Ren, der Splitterschutzwall! Da unten ist Hirano!','Der Splitterschutzwall … Oyaji ist noch da unten.')),
  evt(16,'jagd',{n:3}),...grp(18,'f6f',2,120,240,.4,{from:'s'}),say(19,'funk','Von Moen kommen noch welche hoch. Einzeln, wie sie gerade aus den Reihen rollen.'),...grp(23,'f6fs',3,190,95,.4),
  ...grp(26,'f6f',4,70,110,.35),say(29,'funk','Die Maschinen am Boden brennen in Reihen. Wer oben ist, bleibt oben!'),
  evt(33,'jagd',{n:3}),...grp(35,'f6fs',2,330,-120,.5),...grp(38,'f6f',4,90,100,.35),...grp(43,'f6f',2,140,200,.4,{dmin:1}),
  say(47,'funk','Torpedoflugzeuge über dem Nordpass! Sie gehen auf die Schiffe in der Lagune!'),evt(47,'v',{v:46}),
  ...grp(53,'f6f',2,120,240,.4),...grp(55,'tbf',4,100,95,.25),say(57,K,v('Avengers, tief über dem Wasser. Und darüber Helldiver!','Avengers tief über dem Wasser. Darüber Helldiver.')),
  ...grp(60,'sb2c',4,90,100,.3),evt(62,'jagd',{n:2}),...grp(64,'f6f',4,80,105,.35),...grp(69,'tbf',4,130,90,.25),
  say(75,'funk','Weg von dem Frachter! Der hat Munition geladen!'),...grp(75,'sb2c',3,130,110,.3),evt(80,'blast',{tag:'muni'}),say(83,K,v('… Das war ein ganzes Schiff.','Das war ein ganzes Schiff.')),
  ...grp(85,'f6f',2,90,300,.4,{from:'s'}),...grp(86,'tbf',4,90,100,.25),...grp(90,'sb2c',3,140,100,.3),evt(92,'jagdheim'),
  say(93,K,v('Unsere sind weg, Ren. Leer geschossen oder unten. Es sind nur noch wir beide.','Von unserer Gruppe ist keiner mehr oben. Nur noch wir zwei.')),
  say(99,'funk','Zweite Welle! Die Flak trifft nichts, sie schießt nach Gehör!'),...grp(100,'tbf',4,100,95,.25),...grp(103,'f6f',4,80,105,.35),...grp(105,'sb2c',4,90,100,.3),...grp(111,'tbf',3,160,95,.3,{dmin:1}),...grp(113,'sb2c',2,160,160,.4,{dmin:2}),
  say(121,K,v('Sie drehen ab. Unter uns brennt alles.','Sie drehen ab. Unter mir brennt alles.')),
  // Das Zählen aus Mission 1 kehrt wieder, nur fragt jetzt der Boden
  evt(126,'v',{v:22}),say(127,'funk','Eten an alle Jäger. Meldet euch.'),say(133,'funk','Eten an alle Jäger. … Irgendwer.'),say(138.4,'ren',v('Takigawa.','Takigawa. Und der Junge neben mir.')),
  ...(ohne?[]:[say(142,'koji','Sakaki.')]),say(146,'funk','… Verstanden. Zwei.'),say(151.4,'ren','Heute Morgen lagen die Schiffe so dicht, man hätte zu Fuß über die Lagune gehen können.'),evt(158,'end')],
 objs:[{id:'n1',t:'Hiranos Splitterschutzwall hält',kind:'protect'}],
 note:'Am 17. Februar 1944 fielen bei Sonnenaufgang 72 Hellcats über Truk her. Rund 90 japanische Jäger kamen nach und nach hoch, am Nachmittag flog fast keiner mehr. Etwa 40 Flakgeschütze ohne Feuerleitradar schützten das Atoll, die großen Kriegsschiffe waren abgezogen. In zwei Tagen sanken über 40 Schiffe, rund 250 Flugzeuge wurden zerstört. Die Amerikaner verloren 25 Flugzeuge.'}}
/* Mission 4 in zwei Fassungen: mit Kōji (m4) und ohne ihn (m4b, wenn Kōji über den Russell-Inseln verwundet und heimgeschickt wurde). Gleicher Angriff, andere Stimmen im Funk.
   b25 kommen als Kette in Masthöhe und halten auf die Schiffe zu, p38 decken sie von oben */
function M4(ohne){const K=ohne?'ren':'koji',v=(a,b)=>ohne?b:a;
 return{id:ohne?'m4b':'m4',base:'m4',alt:ohne,after:'m4_nach',before:'m4_vor',name:'Die Stadt unter dem Vulkan',date:'2. November 1943',place:'Rabaul',act:0,layer:'Hafen und Vulkan',pl:'a6m2',terrain:TER_M4,v:44,ash:1,
 obj:'Halte den Simpson-Hafen. Lass die Mitchells nicht an die Schiffe.',goal:{t:'ships',need:[4,5,6]},
 allies:[{k:'zero',x:90,y:470,jagd:1},{k:'zero',x:140,y:510,jagd:1},{k:'zero',x:340,y:510,jagd:1},{k:'zero',x:390,y:470,jagd:1},{k:'zero',wing:1,inv:1,who:ohne?'neu':'koji'}],
 script:[say(2,'funk','Alarm! Großer Verband aus Süden, sehr tief über der Bucht! Alle Ketten an den Feind!'),say(6,K,v('Mitchells, in Masthöhe. Die wollen an die Schiffe, Ren!','Mitchells in Masthöhe. Sie wollen an die Schiffe.')),
  ...grp(7,'b25',4,95,95,.25),...grp(10,'p38',4,90,100,.35),
  say(16,'funk','Die Flak schießt über den ganzen Hafen. Achtet auf die eigenen Sprengwolken!'),evt(16,'sperr',{dur:9}),...grp(18,'b25',3,140,95,.25),...grp(20,'b25',2,190,100,.25),...grp(24,'p38',2,90,300,.4,{from:'s'}),
  evt(28,'jagd',{n:3}),say(28,'funk','Dritte Kette von Vunakanau ist da. Sie gehen in den Verband hinein!'),
  ...grp(31,'b25',4,100,95,.3),...grp(35,'p38',4,80,105,.35),...grp(37,'p38',1,240,0,0,{dmin:2}),evt(38,'sperr',{dur:8}),
  say(41,K,v('Der Tanker! Sie haben es auf den Tanker abgesehen!','Der Tanker … Sie gehen auf den Tanker.')),evt(41,'obj',{id:'n1'}),...grp(43,'b25',4,110,90,.25),...grp(47,'b25',1,240,0,0,{dmin:1}),...grp(50,'p38',2,140,200,.4),
  evt(54,'jagd',{n:3}),...grp(56,'b25',5,60,90,.2),...grp(58,'p38',2,60,360,.4,{from:'s'}),
  say(62,'funk','Sie werfen Phosphor auf die Flak! Die nächste Welle kommt über den Tavurvur!'),evt(62,'phos',{dur:9}),...grp(63,'b25',3,150,90,.25),...grp(65,'p38',4,90,100,.3),
  say(71,'funk','Die Kreuzer feuern mit allem, was sie haben. Bleibt aus ihrer Schusslinie!'),evt(71,'sperr',{dur:14,n:1.6}),...grp(72,'b25',5,60,90,.2),...grp(76,'p38',2,90,300,.4),
  evt(79,'jagd',{n:3}),say(79,K,v('Unsere kommen zurück. Frisch aufgetankt, die verrückten Hunde.','Unsere Ketten sind wieder da.')),...grp(82,'b25',4,100,95,.3),...grp(83,'b25',1,240,0,0,{dmin:2}),
  ...grp(89,'p38',4,80,105,.4,{from:'s'}),evt(92,'sperr',{dur:10,n:1.3}),...grp(93,'b25',5,60,90,.2),...grp(99,'p38',2,130,220,.4,{dmin:1}),...grp(101,'b25',2,180,120,.3),
  say(109,K,v('Sie drehen ab. Der Hafen brennt, aber er schwimmt noch.','Sie drehen ab. Der Hafen brennt, aber er schwimmt noch.')),evt(117,'end')],
 objs:[{id:'n1',t:'Der Tanker bleibt über Wasser',kind:'protect',hidden:1}],
 note:'Am 2. November 1943 griffen rund 75 B-25 und 80 P-38 der 5. US-Luftflotte die Schiffe im Simpson-Hafen und die Flakstellungen um Rabaul an. Im Hafen lagen auch die Schweren Kreuzer Myōkō und Haguro. Die Amerikaner verloren neun B-25 und neun P-38; bei ihnen ging der Tag als „Bloody Tuesday“ in die Geschichte ein. Rabaul blieb bis Kriegsende in japanischer Hand, wurde aber umgangen und von der Versorgung abgeschnitten.'}}
/* Mission 7: offenes Meer weit unten, darüber die Wolkendecke (clouds am Level) mit Lücken */
const TER_M7={type:'reef',seed:71,open:1e9,par:.28,islands:[],structs:[],defs:[]};
/* Kräfteverhältnis nach der Geschichte: die zweite Welle der Ersten Trägerdivision (Taihō, Shōkaku, Zuikaku), rund 128 Maschinen: 53 Sturzkampfbomber, 27 Torpedobomber, der Rest (rechnerisch 48) Zeros.
   Das Radar der Task Force 58 meldete 107 bis 109 davon, die ersten Hellcats der Essex (je nach Quelle rund ein Dutzend) trafen sie 60 Meilen vor den Trägern, dann kamen immer neue Gruppen.
   Etwa 70 fielen vor den Schiffen, rund 20 brachen durch, 97 kehrten nicht zurück. Auf amerikanischer Seite waren die Verluste gering.
   Im Spiel: 8 Suisei und 4 Tenzan (2:1), 11 Zeros mit Ren und Kōji (knapp so viele wie Bomber), dagegen rund fünfzig Hellcats in immer neuen Gruppen, die von oben kommen und zuerst auf die Bomber gehen.
   Keine Flak: der Kampf lag weit vor der Flotte. Von zwölf Bombern sollen drei durchkommen (auf Schwer reichen zwei, dort treffen die Hellcats härter). Danach das Duell mit der Nummer 17 */
const M7={id:'m7',after:'m7_nach',before:'m7_vor',name:'Über den Wolken',date:'19. Juni 1944',place:'Philippinensee',act:1,layer:'Über den Wolken',pl:'a6m5',terrain:TER_M7,v:95,kond:1,
 clouds:{seed:7,cover:.7,top:[172,178,184],low:[92,104,120]},haze:'rgba(70,88,106,.4)',art:['f6f'],jgk:'zero52',jg:{hp:5,acc:.35,ret:.3},
 obj:'Bring die Tenzan und Suisei über die Wolken bis an die Flotte.',goal:{t:'escort',ally:['tenzan','tenzanb','suisei'],need:[3,3,2]},
 allies:[{k:'suisei',x:100,y:430},{k:'suisei',x:193,y:410},{k:'suisei',x:287,y:410},{k:'suisei',x:380,y:430},{k:'tenzan',x:66,y:540},{k:'tenzan',x:182,y:520},{k:'tenzanb',x:298,y:520,pid:'n1'},{k:'tenzan',x:414,y:540},
  {k:'zero52',x:46,y:340,jagd:1},{k:'zero52',x:150,y:310,jagd:1},{k:'zero52',x:330,y:310,jagd:1},{k:'zero52',x:434,y:340,jagd:1},{k:'zero52',wing:1,inv:1,who:'koji'}],
 script:[say(3,'koji','So viele von uns auf einmal habe ich seit Rabaul nicht gesehen.'),say(9,'arai','Arai an Führer. Ich halte meinen Platz, Herr Oberleutnant. Ich lasse ihn nicht los!'),evt(9,'obj',{id:'n1'}),
  evt(14,'deko',{k:'f6f',n:4,x:-40,y:40,dx:-52,dy:-24,vx:150,vy:26,gs:.66,kond:1}),say(15,'koji','Kondensstreifen. Über uns, mindestens ein Dutzend. Die haben auf uns gewartet, Ren.'),
  ...grp(20,'f6h',4,90,100,.35),say(24,'funk','Hellcats von oben! Bomber dicht zusammenbleiben!'),...grp(27,'f6h',4,80,105,.35),...grp(33,'f6h',2,120,240,.5),
  evt(37,'jagd',{n:3}),say(37,'funk','Die hintere Kette schließt auf!'),...grp(40,'f6h',4,80,105,.3),say(45,'arai','Die Suisei neben mir … die war eben noch da.'),...grp(48,'f6h',4,90,100,.35),
  evt(55,'staffel',{k:'suisei',n:4,pos:[[100,430],[193,410],[287,410],[380,430],[66,540],[182,520],[414,540],[128,625],[240,605],[352,625],[240,470]]}),say(55,'funk','Zweite Staffel schließt auf. Füllt die Lücken!'),
  ...grp(58,'f6h',4,90,100,.35),...grp(64,'f6h',4,80,105,.35),say(68,'koji','Für jeden, den du verjagst, kommen zwei. Wo nehmen die das her?'),evt(71,'jagd',{n:2}),...grp(73,'f6h',4,70,110,.3),
  ...grp(80,'f6h',4,90,100,.35),...grp(87,'f6h',4,70,110,.35),say(92,'koji','Zähl sie nicht. Zähl unsere.'),...grp(95,'f6h',4,90,100,.35),...grp(98,'f6h',2,150,180,.4,{dmin:1}),...grp(100,'f6f',2,110,260,.4,{from:'s'}),
  say(105,'funk','Kielwasser durch die Wolken! Große Schiffe, voraus unten!'),...grp(106,'f6h',2,90,300,.4),
  evt(114,'stoss'),say(114,'funk','Angriff! Alle Maschinen durch die Wolken!'),evt(116,'wmheim'),say(118,'koji','Ich gehe mit ihnen runter. Halt uns die da oben vom Hals. Und komm nach, hörst du?'),evt(118,'jagdheim'),evt(123,'zwei')],
 zwei:{ty:'f6n',nr:'Nr. 17',mun:[16,19,22],zeit:75,wert:'m7_17',sag:'Eine einzelne. Weiße Siebzehn am Rumpf. Der fliegt nicht wie die anderen.',
  ende:{ren:'Er schießt nicht mehr. Ich habe ihn vor der Nase, und ich habe noch Patronen. … Nein.',er:'Ich habe nichts mehr. Er sitzt hinter mir, er müsste nur abdrücken. Er kommt längsseits.',leer:'Leer. Und er auch. Er kommt längsseits.'},gruss:'Er hebt die Hand. Einfach so. Als hätten wir uns auf der Straße getroffen.'},
 objs:[{id:'n1',t:'Arais Tenzan kommt durch',kind:'protect',hidden:1}],
 note:'Am 19. Juni 1944 schickte die Erste Trägerdivision rund 128 Flugzeuge gegen die amerikanische Flotte. Das Radar sah sie früh kommen, Hellcats fingen sie 60 Meilen vor den Trägern ab. 97 kehrten nicht zurück. Am selben Tag versenkten zwei U-Boote die Träger Taihō und Shōkaku. Insgesamt verlor Japan an diesem Tag rund 300 Flugzeuge, die Amerikaner nicht einmal dreißig.'};
/* Mission 8: offenes Meer östlich von Samar, unter der Wolkendecke */
const TER_M8={type:'reef',seed:88,open:1e9,islands:[],structs:[],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 25. Oktober 1944 starteten von Mabalacat nach einer Quelle 23 Zeros in vier Gruppen. Die bekannteste griff gegen 10:50 Uhr mit fünf Bombenträgern
   und vier Begleitern (Zahl der meisten Quellen) die Geleitträger der Task Unit 77.4.3 an, die Stunden zuvor vor Kuritas Schlachtschiffen geflohen waren. St. Lo sank. Etwa zwanzig Minuten später
   folgte ein zweiter Angriff, der weitere Träger beschädigte, aber keinen versenkte. Rens Gruppe ist erfunden, in gleicher Größe: fünf Bombenträger, vier Begleiter; ihr Ziel brennt, sinkt aber nicht.
   Wie viele amerikanische Jäger in der Luft waren, fand sich nicht belegt. Viele Decks waren nach dem Gefecht vom Morgen durcheinander: im Spiel kommen kleine Gruppen von zwei und drei FM-2, keine großen Wellen.
   Um die Träger standen nach dem Morgen noch wenige Zerstörer und Geleitzerstörer, ihre Flak ist dicht. b = Fassung ohne Arai (gefallen in Mission 7): Hayase kehrt um */
function M8(b){const U=b?'hayase':'arai';return{id:b?'m8b':'m8',base:'m8',alt:b,after:'m8_nach',before:'m8_vor',name:'Göttlicher Wind',date:'25. Oktober 1944',place:'Golf von Leyte',act:1,layer:'Meer',pl:'a6m5',terrain:TER_M8,v:92,still:1,
 art:['fm2'],jgk:'zero52',jg:{hp:7,acc:.35,ret:.3},obj:'Begleite fünf Zeros mit Bomben zu den Trägern. Kehr zurück und berichte.',goal:{t:'zeuge'},
 zeuge:{dreh:'Begleitung abdrehen. Ich wiederhole: abdrehen.',deck:'Da laufen Männer auf dem Deck. Einer hält sich die Mütze fest.',leer:'Es ist keiner mehr da. Nur wir.'},
 allies:[{k:'zerob',x:240,y:380},{k:'zerob',x:170,y:430},{k:'zerob',x:310,y:430},{k:'zerob',x:100,y:480},{k:b?'zerob':'zerobb',x:380,y:480,pid:'n1',inv:1},{k:'zero52',x:50,y:350,jagd:1},{k:'zero52',x:430,y:350,jagd:1},{k:'zero52',wing:1,inv:1,who:'koji'}],
 script:[say(3,'koji','Fünf Zeros mit Bombe, vier ohne. Mir gefällt die Rechnung nicht.'),say(9,U,'Sie fliegt sich schwer, Herr Oberleutnant. Wie in nassen Stiefeln.'),
  ...grp(15,'fm2',2,140,200,.5),say(17,'koji','Wildcats! Sie wollen an die Schweren. Die können nicht ausweichen.'),...grp(23,'fm2',3,100,140,.4),...grp(30,'fm2',2,90,300,.4,{dmin:1}),
  evt(36,'umkehr',{id:'n1',hp:9,sag:[[.2,U,'Mein Motor … er setzt aus. Ich verliere Höhe, ich … ich muss umkehren!'],[5.6,'koji','Sein Motor läuft wie ein Uhrwerk, Ren.'],[10.6,'koji','Sie gehen auf ihn los. Ich bleibe vorn bei den anderen. Und du?']]}),
  ...grp(40,'fm2',2,120,240,.4,{from:'s',tg:'strag'}),...grp(42,'fm2',3,110,130,.4),...grp(49,'fm2',2,140,200,.4,{from:'s',tg:'strag'}),...grp(52,'fm2',2,90,300,.4),
  evt(60,'umkheim',{id:'n1',sag:'Er dreht ab. Flieg, Junge. Flieg einfach.'}),...grp(64,'fm2',3,100,140,.4),say(70,'koji','Von denen da vorn sagt keiner ein Wort. Hörst du das?'),
  ...grp(74,'fm2',2,120,240,.4),...grp(80,'fm2',3,90,150,.4),...grp(86,'fm2',2,140,200,.4,{dmin:1}),
  evt(92,'flotte',{s:[['cve',250,120],['usde',72,250],['usdd',418,215]]}),say(93,'funk','Kielwasser voraus. Kleine Träger, Zerstörer darum. Sie haben uns gesehen.'),evt(104,'abdrehen')],
 objs:[{id:'n1',t:'Einer ist umgekehrt. Er lebt.',nein:'Einer ist umgekehrt. Er kam nicht an.',kind:'protect',hidden:1}],
 note:'Am 25. Oktober 1944 griffen zum ersten Mal planmäßig aufgestellte Einheiten mit Flugzeugen an, deren Piloten nicht zurückkehren sollten. Der Geleitträger St. Lo sank, weitere Schiffe wurden beschädigt. Eine Quelle nennt 114 Tote auf der St. Lo. Offiziell waren die Piloten Freiwillige; wie frei die Wahl war, ist bis heute umstritten. Rens Gruppe ist erfunden.'}}
/* Mission 9: offenes Meer südlich von Luzon */
const TER_M9={type:'reef',seed:95,open:1e9,islands:[],structs:[],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 15. Dezember 1944 landeten die Amerikaner auf Mindoro, südlich von Luzon. Über den Flugplätzen von Luzon kreisten rund um die Uhr Hellcats der großen Träger
   („Big Blue Blanket“), darum kamen nur wenige Maschinen durch. Zur Landungsflotte gehörten sechs Geleitträger; einer, die Marcus Island, wurde an diesem Tag durch nahe Einschläge beschädigt.
   Wie viele Jäger genau in der Luft waren, fand sich nicht. Im Spiel: vier Bombenträger mit Ren, zwei Begleiter, dagegen erst Hellcats, dann Wildcats der kleinen Träger, zusammen mehr als dreifach
   überlegen, aber in kleinen Gruppen. Rens Gruppe ist erfunden, sein Träger wird nicht getroffen (auch im geheimen Ende sinkt er nicht) */
const M9={id:'m9',after:'m9_nach',before:'m9_vor',name:'Die Liste',date:'15. Dezember 1944',place:'vor Luzon',act:1,layer:'Meer',pl:'a6m5t',terrain:TER_M9,v:88,still:1,titel:'VIER NAMEN',wort:'Zurückgekehrt',
 art:['fm2'],jgk:'zero52',jg:{hp:6,acc:.32,ret:.3},obj:'Flieg mit der Bombe zu den Trägern südlich von Luzon.',goal:{t:'last'},
 last:{leicht:'a6m5',zeit:9,weg:330,sag:{deck:'Da ist es. Das Deck. Es ist so klein.',mann:'Männer. Einer schiebt den anderen vor sich her, damit er schneller läuft.',selbst:'Nein. Nein. Hoch mit dir. Hoch!',hand:'Meine Hände … Ich habe nichts befohlen. Sie ziehen.',motor:'Motorschaden. Hörst du, Motor? Du hast einen Schaden.'},
  zeilen:{selbst:['Vier gestartet.','Einer zurück.'],hand:['Vier gestartet.','Einer zurück.'],ende:['Niemand flog neben ihm.','Niemand wird es berichten.']}},
 allies:[{k:'zerob',x:150,y:400},{k:'zerob',x:330,y:400},{k:'zerob',x:240,y:350},{k:'zero52',x:60,y:340,jagd:1},{k:'zero52',x:420,y:340,jagd:1}],
 script:[say(3,'ren','Sie liegt in der Luft wie ein nasser Balken. Jede Kurve kommt eine Sekunde zu spät.'),say(9,'ren','Links neben mir ist Platz. Da fliegt sonst einer.'),
  ...grp(14,'f6f',2,140,200,.5),say(16,'funk','Hellcats! Sie kreisen über der ganzen Insel!'),...grp(23,'f6f',2,90,300,.4),...grp(29,'f6f',2,170,140,.4,{dmin:1}),
  ...grp(36,'f6f',2,120,240,.4),say(38,'ren','Nicht kämpfen. Nur nicht da sein, wo sie hinschießen.'),...grp(43,'f6f',2,80,320,.4,{from:'s'}),...grp(50,'f6f',3,110,130,.4,{dmin:2}),
  say(55,'funk','Die Küste liegt hinter uns. Die Hellcats drehen ab.'),...grp(62,'fm2',2,140,200,.5),...grp(68,'fm2',3,100,140,.4),...grp(75,'fm2',2,90,300,.4,{dmin:1}),...grp(80,'fm2',2,150,180,.4),
  evt(86,'flotte',{s:[['cve',240,110],['usdd',66,255],['usde',412,215]]}),say(87,'funk','Träger voraus. Von hier an spricht keiner mehr.'),evt(97,'anflug')],
 note:'Am 15. Dezember 1944 landeten die Amerikaner auf Mindoro, südlich von Luzon. Hellcats kreisten Tag und Nacht über den japanischen Flugplätzen. Mehrere Schiffe wurden von Spezialangriffen getroffen oder beschädigt. Piloten sollten umkehren, wenn die Maschine einen Schaden hatte, und manche kehrten mehr als einmal um. Viele Überlebende sprachen später von Scham. Rens Flug ist erfunden.'};
/* Mission 10: Kantō-Ebene im Winter tief unter der Wolkendecke */
const TER_M10={type:'land',pal:'kanto',seed:104,par:.2,fs:.5,base:'#6a6c5c',forest:.06,rivers:[],structs:[],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 27. Dezember 1944 flogen 72 B-29 der 73. Bomberbrigade von Saipan gegen die Flugzeugwerke in Tokio. 39 trafen nach einer Quelle ihr Hauptziel, nach einer anderen
   kamen im Höhenwind nur 18 zum Bombenwurf auf das Werk; die Verluste werden verschieden angegeben (eine Quelle nennt sechs). Die Amerikaner meldeten über 250 einzelne Angriffe japanischer Jäger.
   Amerikanischen Begleitschutz gab es nicht, Iwo Jima war noch nicht genommen: darum im Spiel keine feindlichen Jäger. Die schwere Flak erreichte die Höhe kaum: darum keine Flak.
   Rammeinheiten sind beim Heer belegt (10. Fliegerdivision, ab November 1944); einzelne Piloten überlebten mit dem Fallschirm. Eine Rammrotte der Marine in Atsugi ist erfunden, Shō auch.
   Der Wind in dieser Höhe erreichte im Winter über 300 km/h und zerriss die Verbände. Im Spiel: vierzehn B-29 in kleinen Verbänden, dagegen Ren, zwei bis fünf Raiden und die unbewaffnete Rammrotte */
const M10={id:'m10',after:'m10_nach',before:'m10_vor',name:'Silberne Riesen',date:'27. Dezember 1944',place:'über dem Fuji',act:2,layer:'Über den Wolken',pl:'a6m5h',terrain:TER_M10,noSea:1,v:22,kond:1,still:1,titel:'NEUNTAUSEND METER',wort:'Zurückgekehrt',
 clouds:{seed:31,cover:.74,top:[186,190,196],low:[98,108,126]},haze:'rgba(84,98,118,.64)',art:['b29'],jgk:'raiden',obj:'Dräng B-29 aus dem Verband, bevor die Rammrotte den Befehl bekommt. Ziel auf die Motoren.',goal:{t:'riesen'},
 riesen:{need:[1,2,2],dauer:20,gipfel:{x:150,y:70,b:330,par:.62},
  sag:{motor:['ren','Ein Motor brennt. Die anderen drei laufen weiter, als wäre nichts.'],ab:[['sho','Er fällt zurück! Herr Oberleutnant, er fällt zurück!'],['koji','Atsugi hat mitgezählt, Ren. Zwei. Mach weiter.'],['ren','Noch einer. Und dahinter kommen die Nächsten.']]},
  ramm:[[5.5,['ren','Shō.'],['ren','Shō.']],[10,['ren','Kein Schirm. Ich sehe keinen Schirm.'],['ren','Kein Schirm. Ich sehe keinen Schirm.']],[15,['ren','Die anderen haben nicht einmal den Kurs geändert.'],['ren','Die anderen haben nicht einmal den Kurs geändert.']]]},
 allies:[{k:'zramm',x:392,y:600,inv:1,who:'sho',kond:1},{k:'zramm',x:438,y:664,inv:1,pid:'r2',kond:1},{k:'raiden',x:70,y:480,jagd:1},{k:'raiden',x:128,y:530,jagd:1}],
 script:[say(3,'koji','Atsugi an Takigawa. Die Spitze ist über dem Fuji. Höhe neuntausend. Wir zählen zweiundsiebzig.'),say(9,'sho','Herr Oberleutnant, ich spüre die Zehen nicht mehr. Ist das normal?'),
  evt(15,'riesen',{von:'front',pos:[[300,0]]}),say(14.5,'ren','Ja. Beweg sie trotzdem.'),say(20,'ren','Da. Wie ein Haus, das fliegt.'),
  evt(25,'riesen',{von:'front',pos:[[140,0]]}),say(27,'ren','Gegen den Wind stehen wir auf der Stelle. Der Fuji rührt sich nicht.'),say(32,'ren','Zwölf Sekunden Kanone habe ich. Für zweiundsiebzig.'),
  evt(34,'riesen',{von:'front',pos:[[350,0],[130,-190]]}),evt(36,'abdreh1',{id:'r2'}),say(36,'funk','Rammrotte zwei. Der Sauerstoff ist vereist, ich muss runter. Verzeihung. Verzeihung!'),
  say(47,'ren','Umdrehen. Mit dem Wind. Von hinten sind sie langsam genug.'),evt(49,'kehre',{v:165}),
  evt(53,'riesen',{von:'mit',pos:[[340,0],[120,150]]}),say(55,'koji','Sie kommen von hinten unter dir durch. Achte auf die Heckstände!'),evt(58,'jagd',{n:2}),
  evt(65,'boe',{v:64,d:5}),say(66,'sho','Der Wind! Er schiebt mich einfach weg!'),evt(75,'boe',{v:-58,d:4}),
  evt(80,'zieh'),evt(81,'riesen',{von:'mit',pos:[[240,0],[92,150],[388,170]]}),say(83,'ren','Nah heran. Noch näher. Sonst trägt der Wind alles davon.'),evt(88,'jagd',{n:2}),evt(92,'boe',{v:70,d:5}),
  evt(101,'boe',{v:-62,d:4}),evt(107,'zieh'),evt(108,'riesen',{von:'mit',ziel:0,pos:[[240,0],[86,130],[394,130],[126,300],[354,312]]}),say(109,'ren','Fünf auf einmal. Die Türme drehen sich von allein. Da sitzt gar keiner drin.'),
  evt(115,'abwurf'),say(115.5,'ren','Die Schächte sind offen. Unter den Wolken liegt Tokio.'),
  evt(121,'jenach',{ja:['koji','Rammrotte: abdrehen. Ich wiederhole: abdrehen und landen.'],nein:['koji','Befehl an die Rammrotte. … Angriff.']}),
  evt(125.5,'jenach',{ja:['sho','Die da fliegen aber weiter, Herr Leutnant. Sie fliegen einfach weiter.'],nein:['sho','Verstanden. … Herr Oberleutnant? Ihre Handschuhe sind warm. Danke.']}),
  evt(129.5,'ramm'),say(130,'ren','Kusaka! Nein. Nein! Dreh ab!')],
 note:'Im Winter 1944 flogen B-29 von den Marianen in rund neuntausend Metern Höhe nach Tokio. Der Höhenwind trieb ihre Bomben weit am Ziel vorbei. Am 27. Dezember waren es 72 Maschinen. Das Heer stellte Rammeinheiten auf und baute ihren Jägern dafür Waffen aus. Einige Piloten überlebten mit dem Fallschirm, viele nicht. Shō und die Rammrotte in Atsugi sind erfunden.'};
/* Mission 11: Kantō-Ebene im Februar 1945, entlang der Bahnlinie nach Nordwesten (nach dem Vorbild der Takasaki-Linie). Stoppelfelder, Maulbeerfelder, Dörfer hinter Windschutzhecken, ein Landbahnhof,
   ein Bach, Zedernwald über dem Gleis (dort ist der Zug aus der Luft kaum zu sehen), am Ende das breite Kiesbett eines Flusses mit der Eisenbahnbrücke, gegenüber die ersten Hügel. zug = Gleis */
const ZUG11=[...lauf([[250,-1500],[250,-700],[236,0],[200,900],[176,1700],[206,2500],[262,3300],[286,4100],[262,4900],[214,5700],[206,6400],[240,7050]],5),[240,7200],[240,7700],...lauf([[240,7800],[262,8500],[230,9300],[190,10200],[200,11200]],4)];
const TER_M11={type:'land',pal:'winter',seed:87,forest:-.13,kies:1,haine:[[276,4900,120,560]],base:'rgb(100,92,74)',fs:.72,dirt:1,zug:ZUG11,
 rivers:[{pts:lauf([[-30,3180],[140,3260],[300,3290],[520,3380]]),w:13},{pts:[[-60,7440],[240,7450],[540,7462]],w:104}],lakes:[],
 structs:[{t:'road',x1:330,d1:-40,x2:318,d2:1000,w:6},{t:'road',x1:318,d1:1000,x2:300,d2:2300,w:6},{t:'road',x1:300,d1:2300,x2:372,d2:3300,w:6},{t:'road',x1:372,d1:3300,x2:392,d2:5000,w:6},{t:'road',x1:392,d1:5000,x2:340,d2:7000,w:6},{t:'road',x1:-10,d1:1180,x2:490,d2:1140,w:5},{t:'road',x1:-10,d1:2700,x2:490,d2:2660,w:5},{t:'road',x1:-10,d1:6100,x2:490,d2:6160,w:5},{t:'road',x1:140,d1:7800,x2:120,d2:9900,w:6},{t:'road',x1:-10,d1:8800,x2:490,d2:8840,w:5},
  {t:'bridge',x:258,d:3278,w:15,h:52,a:0},{t:'bridge',x:366,d:3318,w:10,h:52,a:0},{t:'bridge',x:240,d:7450,w:24,h:352,a:0},
  ...gleis(ZUG11),hz(188,2200,11,132,[126,122,112],-.09),hz(170,2212,17,40,KAWARA[0],-.09),hz(160,2160,12,18,KAWARA[1],-.09), // Landbahnhof mit Bahnsteig
  ...dorf(380,420,16,31),...dorf(80,1350,16,32),...dorf(360,1560,12,33),...dorf(90,2250,18,34),...dorf(320,2420,10,35,46),...dorf(100,3560,14,36),...dorf(420,4050,12,37),...dorf(90,5800,16,38),...dorf(390,6350,16,39),...dorf(110,6800,10,40,50),...dorf(380,8150,14,41),...dorf(90,8500,12,42),...dorf(350,9200,16,43),...dorf(80,9800,12,44)],
 own:[['aat',150,7225],['bruecke',240,7450],['aat',330,7680]],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 16. Februar 1945 griff die Trägerflotte (Task Force 58, elf große und fünf leichte Träger) zum ersten Mal seit dem Doolittle-Angriff den Raum Tokio an.
   Von früh bis spät gingen Welle auf Welle Jäger über die Flugplätze und Werke der Kantō-Ebene, zusammen mehrere hundert Maschinen am Tag; dazu niedrige Wolken, Kälte, Schneeschauer. Heer und Marine
   brachten rund hundert Jäger zugleich in die Luft, verteilt über die ganze Ebene. Wer eine Bahnlinie weit im Norden deckte, war mit zwei, drei Maschinen allein. Flak gab es an wenigen Brücken, leicht und ohne Feuerleitung.
   Im Spiel: Ren, Morita und zuerst zwei, später noch einmal zwei Zeros gegen gut vierzig Corsairs und Hellcats in kleinen Wellen; zwei leichte Flakstellungen an der Brücke.
   Ein Angriff auf einen Kinderzug an diesem Tag ist nicht belegt, das steht in der Notiz. */
const M11={id:'m11',after:'m11_nach',before:'m11_vor',name:'Der Kinderzug',date:'16. Februar 1945',place:'Kantō-Ebene',act:2,layer:'Land: Bahnlinie und Brücke',pl:'a6m5',terrain:TER_M11,noSea:1,v:62,
 obj:'Zweihundertzehn Kinder. Eine Lok, fünf Wagen, keine Deckung. Bring den Zug über den Fluss.',goal:{t:'zug'},art:['f4ud','f6f5'],jgk:'zero52',jg:{hp:6,acc:.4,ret:.35},
 bahn:{wag:5,hp:[150,118,112],feuer:12,bhp:[110,84,84],wald:[[4400,5420]],bruecke:7530,bx:240,
  sag:{leck:['ren','Dampf aus dem Kessel. Er fährt noch. Er fährt noch!'],feuer:['morita','Der Wagen brennt! Sie schlagen mit Mänteln auf die Flammen!'],halt:['ren','Er steht. Der Zug steht. Lauft. Lauft in den Graben!']}},
 wsag:{cover:'Hinter Ihnen, Herr Oberleutnant! Ich nehme ihn.',escort:'Ich gehe an die, die unten sind.',shake:'Einer sitzt mir im Nacken!',low:'Meine Trommeln sind fast leer.',dry:'Leer. Ich fliege ihnen trotzdem vor die Nase.'},
 allies:[{k:'zero52',wing:1,inv:1,who:'morita'},{k:'zero52',x:90,y:470,jagd:1},{k:'zero52',x:390,y:490,jagd:1}],
 script:[say(3,'koji','Atsugi an Takigawa. Kleine Maschinen über Ōta, über Tachikawa, über allem. Ich kann sie nicht mehr zählen.'),...grp(9,'f6f5',2,140,200,.5),evt(12,'zugy',{y:330}),
  say(15,'morita','Da unten fährt einer. Fünf Wagen. Als wäre heute ein Tag wie jeder andere.'),evt(21,'pfeif',{n:1}),say(21.5,'koji','Das ist er. Ab Ueno sechs Uhr vierzig. Zweihundertzehn Kinder.'),
  ...grp(27,'f4us',2,150,180,.7),say(28,'morita','Corsairs, ganz tief, von vorn! Sie haben die Rauchfahne gesehen.'),...grp(33,'f6f5',2,90,300,.4),...grp(37,'f4us',2,110,250,.8),say(41,'ren','Die Lok pfeift, bevor sie kommen. Der Lokführer sieht sie früher als wir.'),
  ...grp(43,'f4ud',2,120,240,.4),...grp(48,'f4us',3,90,150,.7),...grp(56,'f4us',2,170,140,.6),
  say(63,'ren','Zedern über dem Gleis. Und er macht keinen Rauch mehr. Kluger Mann.'),...grp(66,'f6f5',2,80,320,.4),...grp(69,'f4us',2,130,220,.6),
  say(71,'morita','Meine Große ist im August mit so einem gefahren. Sie hat nicht geweint. Sie hat gesagt, ich soll nicht weinen.'),...grp(74,'f6f5',2,140,200,.4,{from:'s',dmin:1}),
  say(80,'ren','Er kommt wieder heraus. Jetzt sehen sie ihn alle.'),...grp(82,'f4us',3,100,140,.6),evt(86,'jagd',{n:2}),...grp(88,'f4ud',2,120,240,.4),...grp(92,'f4us',3,90,150,.7),
  say(98,'koji','Vor euch liegt der Fluss. Dahinter beginnen die Hügel. Er muss nur hinüber.'),...grp(100,'f4us',2,140,200,.6),evt(104,'v',{v:36}),say(105,'ren','Er fährt Schritt. Auf der Brücke darf er nicht schneller.'),
  evt(107,'brueckeda'),...grp(108,'f4ub',2,170,140,.8),say(110,'morita','Die da tragen Bomben! Sie wollen die Brücke!'),evt(112,'zugy',{y:170}),...grp(113,'f4ub',2,130,220,.8),...grp(114,'f6f5',2,90,300,.4,{from:'s'}),
  ...grp(118,'f4ub',2,180,120,.8),...grp(120,'f4us',1,240,0,0),...grp(123,'f4ub',2,150,180,.7,{dmin:1}),
  evt(129.6,'sturz'),evt(131,'v',{v:62}),say(131,'morita','Die Brücke! … Er ist drüben. Der letzte Wagen ist drüben!'),
  evt(136,'gruss'),say(138,'ren','Sie machen die Fenster auf. Bei dieser Kälte.'),say(143.5,'ren','Im zweiten Wagen. Ein rotes Tuch. … Das kenne ich.'),evt(151,'end')],
 objs:[{id:'n1',t:'Kein Wagen fängt Feuer',kind:'zug'}],
 note:'Am 16. Februar 1945 griffen erstmals Flugzeuge der amerikanischen Trägerflotte den Raum Tokio an, darunter Corsairs der Marineinfanterie. Beide Seiten meldeten weit mehr Abschüsse, als sie erzielten. Der Angriff auf einen Kinderzug an diesem Tag ist erfunden. Züge wurden in den Monaten danach oft beschossen. Am 5. August starben in einem Zug am Yunohana-Tunnel bei Hachiōji mehr als fünfzig Menschen.'};
/* Mission 12: Shitamachi bei Nacht, Flug nach Norden. Karte frei nach der Lage der echten Orte: Hafen, Fukagawa mit seinen Kanälen und den Holzteichen von Kiba, die Werft, die Schule,
   der Onagi-Kanal, Honjo mit der Kuppel der Sumōhalle, links der Sumida mit seinen Brücken bis Kototoi. Ab Kartenweg 5200 kommt derselbe Stadtteil noch einmal (wied): Ren kehrt um und fliegt ihn ein zweites Mal an */
const SUMIDA=lauf([[34,250],[8,900],[26,1500],[64,2300],[112,3000],[116,3700],[186,4400],[250,5200],[232,6000],[262,7300]]);
const TER_M12={type:'land',stadt:1,seed:12,base:'rgb(34,36,42)',bucht:300,wied:[5200,5000],rivers:[],structs:[],defs:[],
 wasser:[...SUMIDA.slice(1).map((p,i)=>[...SUMIDA[i],...p,86]),[20,560,500,600,26],[40,1130,500,1112,22],[30,1690,500,1716,24],[330,560,330,1700,20],[180,1120,186,1700,14],[70,2360,500,2330,30],[402,1700,398,2350,18],[110,3060,500,3040,22],[330,3050,336,4300,16],[200,4460,500,4500,24]],
 teich:[[418,740,92,150],[424,930,84,170]],
 frei:[[250,860,40,60,1],[262,1512,64,46],[240,2050,480,34],[420,2760,90,110,1],[60,3420,60,140,1],[330,4640,300,40],[330,5300,56,520,1],[150,5300,40,520,1],[430,4000,70,90,1]],
 bruecken:[[-20,640,100,618,11],[-30,1240,90,1220,12],[-10,2080,130,2050,13],[20,2620,170,2580,16],[50,3300,190,3290,13],[60,3980,240,3950,13],[140,4720,300,4690,17],[170,5480,320,5480,18],[250,545,250,620,8],[120,1100,120,1150,7],[260,1100,260,1140,8],[250,1676,250,1730,8],[120,1668,120,1720,7],[310,900,350,900,7],[310,1400,350,1404,7],[166,1400,202,1400,6],[250,2310,250,2380,10],[160,2320,160,2386,8],[440,2310,440,2360,8],[250,3020,250,3080,8],[420,3015,420,3070,8],[318,3600,354,3600,7],[320,4100,356,4100,7],[330,4440,330,4520,9],[440,4460,440,4520,8]],
 bauten:[{t:'werft',x:104,d:1168,w:26,h:40},{t:'schule',x:232,d:1512,w:84,h:62},{t:'schule',x:420,d:3420,w:74,h:58},{t:'kuppel',x:206,d:2700,r:30},{t:'tempel',x:72,d:4560,w:60,h:42,a:.05},{t:'halle',x:420,d:480,w:80,h:36},{t:'halle',x:300,d:470,w:60,h:30}]};
/* Kräfteverhältnis nach der Geschichte (Wikipedia „Bombing of Tokyo“, Stadtarchiv des Bezirks Chūō, National WWII Museum): In der Nacht vom 9. auf den 10. März 1945 starteten 334 B-29, 279 warfen
   über Tokio 1.665 Tonnen Brandbomben ab, von kurz nach Mitternacht bis gegen Viertel vor vier. Sie kamen nicht im Verband, sondern einzeln hintereinander, 1.500 bis 2.700 m hoch statt neuntausend,
   ohne Bordwaffen bis auf die im Heck. Nur rund vierzig Nachtjäger kamen zum Einsatz; 14 B-29 gingen aus allen Gründen verloren,
   wie viele davon auf Nachtjäger gehen, ist nicht gesichert. Im Spiel: Ren allein unter einem Strom, der nicht abreißt, Flak und Scheinwerfer, die mit der Stadt verstummen. Rund achtzehn Bomber kommen ihm nahe.
   Ein Einsatz der Gekkō in genau dieser Nacht und Rens Abschuss sind erfunden. Kartenbild frei nach der Lage der Orte. Die Werft und die Schule sind erfunden. */
const M12={id:'m12',after:'m12_nach',before:'m12_vor',name:'Die Nacht, in der der Himmel brannte',date:'10. März 1945',place:'Tokio, Shitamachi',act:2,layer:'Nacht über der Stadt',pl:'gekko',terrain:TER_M12,noSea:1,v:58,still:1,
 titel:'DIE STADT BRENNT WEITER',wort:'Zurückgekehrt',art:['b29n'],obj:'Nachtjagd. Die Kanonen zeigen schräg nach oben: Flieg unter die Bomber und bring den Zielkreis unter ihre Motoren.',goal:{t:'feuer'},
 feuer:{len:12600,need:[1,1,1],brand:[[0,0],[40,0],[52,.1],[72,.34],[90,.52],[120,.72],[165,.86]],flak:[[35,0],[38,1],[70,.85],[88,.45],[100,0]],zahl:[[26,0],[30,2],[40,6],[70,64],[110,158],[145,236],[166,279]],
  licht:[[60,1960],[410,2050],[250,2900],[120,3480],[440,3900],[262,4300],[70,6100],[420,6400],[250,7060],[60,7900],[440,8300]],wende:{t:71,D:5640},
  sag:{licht:['koji','Wir stehen im Licht! Das sind unsere eigenen! Raus da, Ren!'],hitze:['koji','Das war kein Treffer. Das ist die Luft. Die Hitze wirft uns hoch wie ein Blatt.'],motor:['ren','Der Motor brennt. Jetzt der daneben.'],leer:['ren','Die Trommeln sind leer. … Ich bleibe. Ich kann jetzt nicht wegfliegen.'],
   ab:[['koji','Er fällt. … Ren. Er fällt in die Häuser.'],['koji','Noch einer. Hinter ihm kommt schon der nächste.'],['ren','Es ändert nichts. Es ändert überhaupt nichts.']]}},
 script:[say(3,'koji','Atsugi hat zwei Echos über Bōsō gemeldet. Sie sind wieder aufs Meer hinaus. Kein Alarm.'),say(9,'ren','Kein Licht, nirgends. Nur der Fluss. Ich könnte ihn im Schlaf fliegen.'),
  say(15.5,'koji','Da links, das helle Ding am Ufer. Ist das eure Werft?'),say(20.5,'ren','Ja. Er lässt das Boot auf der Helling nie zudecken. Er sagt, Holz muss die Nacht sehen.'),
  evt(26,'kreuz',{vor:470}),say(28.6,'koji','Was war das? Da brennt ein Kreuz. Mitten in Fukagawa brennt ein Kreuz!'),evt(33.5,'snd',{k:'siren'}),say(34,'ren','Jetzt erst. Jetzt erst heult die Sirene.'),
  evt(36,'strom',{x:[250]}),say(39.5,'koji','Über uns! So tief sind sie noch nie geflogen!'),say(44.5,'ren','Einzeln, einer nach dem andern. Ich gehe unter ihn. Die Rohre zeigen nach oben.'),
  evt(47,'strom',{x:[140]}),say(50,'koji','Der Schacht geht auf! Nicht unter dem Bauch bleiben, unter dem Flügel!'),evt(55,'strom',{x:[330]}),evt(60,'strom',{x:[190]}),
  say(62,'koji','Seit dem Abend Sturm aus Nord. Ren, der Wind trägt es über die Kanäle. Er trägt es einfach hinüber.'),
  say(72,'koji','Umkehren. Noch einmal von Süden heran. Es kommen immer mehr.'),evt(74.5,'strom',{x:[300]}),evt(79,'strom',{x:[160]}),say(80,'ren','Wo ist die Werft? Kōji. Wo ist die Werft?'),
  say(85,'koji','Unter dem Hellen. … Alles da unten ist jetzt das Helle.'),evt(86,'strom',{x:[240,120],gap:210}),say(91,'koji','Das Betondach mit dem Hof. Das ist die Schule. Sieh nach vorn, Ren. Bitte sieh nach vorn.'),
  evt(95,'strom',{x:[350]}),say(99,'koji','Die Flak schießt nicht mehr. Da ist niemand mehr, der schießt.'),evt(102,'strom',{x:[200]}),evt(107,'strom',{x:[310,150],gap:200}),
  say(109,'funk','Atsugi an alle in der Luft. Landen, wo ihr könnt. Über Tokio ist keine Sicht. … Man sieht es von hier. Man sieht es von hier.'),
  evt(116,'strom',{x:[240]}),say(118,'ren','Es riecht. In der Kabine riecht es nach Holz.'),evt(122,'strom',{x:[130,340],gap:120}),say(127,'koji','Ich habe bei zweihundert aufgehört zu zählen.'),evt(130,'strom',{x:[220]}),
  evt(138,'tief'),say(138.5,'ren','Ich gehe runter. Auf den Fluss. Auf dem Fluss müssen sie sein.'),say(146,'koji','Auf den Brücken … Ren. Sie sind von beiden Seiten auf die Brücken.'),say(152.5,'ren','Ich sehe es.'),
  say(158,'koji','Dreh um, Ren. … Bitte.'),evt(165,'end')],
 note:'In der Nacht zum 10. März 1945 warfen 279 B-29 rund 1.665 Tonnen Brandbomben auf die Holzhäuser im Osten Tokios. Der Alarm kam erst nach den ersten Einschlägen. Etwa 41 Quadratkilometer verbrannten, die Zahl der Toten wird meist mit 100.000 angegeben, über eine Million Menschen verloren ihr Zuhause. Es war einer der verheerendsten Luftangriffe der Geschichte. 14 B-29 gingen verloren. Rens Flug und sein Abschuss sind erfunden.'};
// Mission 13: von Matsuyama über die Seto-Inlandsee nach Norden zum Marinehafen Kure. Rechts unten das Flugfeld, dann Inseln mit Mandarinenterrassen und Fischerdörfern;
// links Etajima, rechts das Marinearsenal mit Trockendocks und Kränen, dahinter die Stadt, am Ende wieder offenes Wasser. Kartenbild frei nach der Lage der Orte
const TER_M13={type:'coast',pal:'seto',seed:63,open:0,dirt:1,
 coast:[[0,-240],[3250,-240],[3650,30],[4100,74],[4700,58],[5300,84],[5900,70],[6350,40],[6800,-240],[9800,-240]],
 islands:[{x:470,d:120,rx:190,ry:470,s:3,h:.8,clear:1},{x:60,d:980,rx:92,ry:120,s:5,h:1.3},{x:418,d:1330,rx:88,ry:110,s:8,h:1.2},{x:205,d:1720,r:44,s:2,h:.9},{x:40,d:2180,rx:120,ry:170,s:12,h:1.4},{x:430,d:2480,rx:100,ry:150,s:9,h:1.3},{x:258,d:2800,r:36,s:4,h:.8},{x:470,d:3300,rx:130,ry:190,s:6,h:1.2},
  {x:610,d:5150,rx:225,ry:1420,s:14,h:1.5,clear:1},{x:70,d:7250,rx:84,ry:110,s:7,h:1.2},{x:410,d:7700,rx:92,ry:130,s:11,h:1.3},{x:200,d:8200,r:46,s:3,h:.9}],
 structs:[{t:'strip',x:418,d:190,w:38,h:430,a:.04},...town(356,392,40,420,5,31),
  ...dorf(70,1060,8,32,46),{t:'pier',x:150,d:1010,w:34,h:5,a:0},...dorf(400,1260,8,33,46),{t:'pier',x:330,d:1290,w:32,h:5,a:0},...dorf(70,2250,9,34,50),{t:'pier',x:150,d:2140,w:30,h:5,a:.1},...dorf(400,2400,9,35,48),{t:'pier',x:330,d:2440,w:32,h:5,a:0},...dorf(420,3220,8,36,46),
  {t:'hof',x:452,d:4760,w:124,h:860,a:0},{t:'dock',x:436,d:4420,w:96,h:30,a:0},{t:'dock',x:436,d:4520,w:96,h:34,a:0},{t:'dock',x:440,d:4960,w:88,h:28,a:0},
  ...[[446,4640],[452,4690],[446,4740],[456,4800],[450,4850],[446,4900],[452,5050],[446,5110]].map(([x,d],i)=>hz(x,d,64,i%3?24:30,i%2?ROOF:[96,94,90],0)),
  {t:'kran',x:402,d:4470,a:1.3},{t:'kran',x:402,d:4590,a:1.75},{t:'kran',x:404,d:4915,a:1.5},{t:'kran',x:406,d:5010,a:1.2},{t:'pier',x:374,d:4640,w:52,h:9,a:0},{t:'pier',x:374,d:4820,w:52,h:9,a:0},{t:'pier',x:376,d:5080,w:52,h:9,a:0},
  {t:'road',x1:424,d1:5210,x2:440,d2:6300,w:6},{t:'road',x1:462,d1:5210,x2:474,d2:6300,w:6},...street(424,5230,440,6280,20,37),...street(462,5230,474,6280,20,38),...town(404,476,5300,6200,26,39),
  {t:'road',x1:24,d1:3800,x2:22,d2:6200,w:5},...street(24,3900,23,4900,38,40),...street(23,5150,22,5750,44,41),{t:'pier',x:92,d:4300,w:34,h:6,a:0},{t:'hof',x:36,d:4980,w:60,h:120,a:0},hz(28,4960,40,22,[150,92,70],0),hz(28,5010,40,22,[150,92,70],0),{t:'pier',x:100,d:5480,w:36,h:6,a:0}],
 own:[['jdd',265,3560],['maru',165,3830],['jbb',290,4080],['jdd',175,4330],['jcv',310,4560],['jca',180,4720],['jcv',300,5010],['jdd',190,5130],['jbb',285,5480],['tanker',180,5640],['jdd',300,5900],
  ['aaj',36,3900],['aaj',456,4390],['aaj',40,4180],['aaj',454,4590],['aaj',34,4620],['aaj',420,4960],['aaj',40,5120],['aaj',420,5240],['aaj',36,5560],['aaj',430,5620],['aaj',34,5880],['aaj',440,5980]],
 defs:[]};
/* Kräfteverhältnis nach der Geschichte (Wikipedia „343rd Air Group“ und „Attack on Kure (March 1945)“, Pacific Wrecks, H-Gram 53 der US Navy, armedconflicts.com): Am 19. März 1945 flogen
   die Träger der Task Force 58 rund 1.100 Einsätze gegen Westjapan, 321 Maschinen gingen gegen die Schiffe um Kure (andere Quellen: gut 240). Die 343. Marinefliegergruppe in Matsuyama, eben erst aufgestellt, brachte
   dagegen 54 Shiden-Kai (nach anderen Angaben 63 bis 72 Shiden und Shiden-Kai) in die Luft, geführt über Funk, im Verband zu vier. Japanische Meldung: 52 Abschüsse; amerikanische Meldung: 63.
   Tatsächlich verlor die Gruppe 15 Jäger und 13 Piloten, dazu ein Aufklärungsflugzeug mit drei Mann; die US Navy verlor in den Luftkämpfen 14 Jäger und sieben Piloten und etwa elf andere Maschinen.
   In Kure lagen fast alle großen Schiffe der Flotte fest, ohne Treibstoff, dazu dichte Flak. 17 Kriegsschiffe wurden beschädigt, keines sank.
   Im Spiel: vier im Schwarm und höchstens sieben weitere Shiden-Kai gegen rund hundert, die in Wellen kommen (etwa 1:5 wie über Westjapan). Schiffe fallen aus, sinken aber nicht (fest).
   Die Gruppe kämpfte vor allem über Matsuyama und der Inlandsee; dass Ren über dem Hafen selbst kämpft, der Schwarm und das Ende sind erfunden. */
const M13={id:'m13',after:'m13_nach',before:'m13_vor',name:'Klinge',date:'19. März 1945',place:'Kure',act:2,layer:'Inlandsee und Kriegshafen',pl:'n1k2',terrain:TER_M13,v:54,fest:1,zelle:2.2,jgk:'shiden', // zelle: Die Hellcats und Helldiver stecken auch 20-mm-Treffer weg (Panzerung, geschützte Tanks)
 obj:'Vier Maschinen, ein Verband. Bleib bei deinem Schwarm, haltet Kure. Geschlossen schießen alle vier.',goal:{t:'ships',need:[4,5,6]},
 allies:[{k:'shiden',sw:1,who:'kuri',slot:[-56,34],y:734,inv:1},{k:'shiden',sw:1,who:'natsume',slot:[56,34],y:734},{k:'shiden',sw:1,who:'iwase',slot:[108,66],y:766},{k:'shiden',x:80,y:440,jagd:1},{k:'shiden',x:130,y:480,jagd:1},{k:'shiden',x:350,y:480,jagd:1},{k:'shiden',x:400,y:440,jagd:1}],
 schwarm:{zeit:13,sag:{befehl:'Matsuyama an alle Shiden: Kampf abbrechen. Sammeln und zurück. Ich wiederhole: alle zurück.',leer:'Sie sind leer? Dann zeigen Sie nur hin, Oberleutnant. Wir schießen.',lock:'Da vorn. Einer allein. Er raucht schon.',
  fern:[['natsume','Zu weit, Oberleutnant! Wir hängen hinter Ihnen in der Luft!'],['kuri','Ich komme nicht nach! Herr Oberleutnant!'],['iwase','Der Schwarm reißt! Warten Sie auf uns!']],
  deck:[['natsume','Einer hinter Ihnen. Ich hab ihn.'],['iwase','Weiterfliegen, den nehm ich!'],['kuri','Hinter Ihnen frei, Herr Oberleutnant!']],
  verlust:[['kuri','Er brennt! Er kommt nicht raus … Er kommt nicht raus!'],['natsume','Lücke schließen. … Lücke schließen!']],
  heim:[['natsume','Verstanden. Der Schwarm dreht mit. Gut, Oberleutnant.'],['kuri','Wir sind noch da. Wir sind alle noch … Wir sind noch da.']],heim2:['ren','Er hat nicht einmal zurückgesehen. Ich hätte ihn gehabt.'],
  umkehr:[['natsume','Takigawa! Umkehren! Da oben sind noch welche!'],['iwase','Oberleutnant, umkehren!'],['kuri','Herr Oberleutnant … Der Befehl …']],bleib:['kuri','Ich bleibe an Ihrem Flügel. Niemand fliegt allein, haben Sie … Hinter uns!'],allein:['ren','Kuri? … Kuriyama. Antworten.']}},
 script:[say(2.5,'natsume','Schwarm steht. Und das Funkgerät geht. Man versteht jedes Wort, ich bin gerührt.'),say(7.5,'funk','Matsuyama an alle Shiden: Feind von Süden, über sechzig, in mehreren Gruppen. Sie wollen nach Kure.'),...grp(9.5,'f6f5',4,90,100,.3),
  say(13,'ren','Zusammenbleiben. Wir gehen gemeinsam hinein und gemeinsam hinaus.'),...grp(14,'f6f5',2,130,220,.4,{from:'s'}),say(17,'kuri','Zwei von hinten! Herr Oberleutnant, zwei von hinten!'),...grp(18,'f4ud',4,80,105,.35),...grp(22.5,'f6f5',4,70,110,.3),
  evt(26,'jagd',{n:3}),say(27,'funk','Zweite Staffel ist über den Inseln. Sie greift von oben an.'),...grp(27,'f4ud',2,100,280,.4,{from:'s'}),...grp(30,'f6f5',4,80,105,.3),...grp(34,'f4ud',4,90,100,.3),
  say(37,'iwase','Die Klappen machen das von allein! Ich ziehe, und die Maschine denkt mit!'),...grp(38,'f6f5',2,110,260,.4,{from:'s'}),...grp(41,'f6f5',4,90,100,.3),...grp(45,'f4ud',2,150,180,.4,{dmin:1}),
  say(48,'funk','Sturzbomber über Etajima! Sie gehen auf die Schiffe! Alle Schwärme nach Norden!'),...grp(50,'sb2c4',5,60,90,.2),...grp(53,'f6f5',4,80,105,.35),say(55,'natsume','Da liegt sie. Die ganze Flotte. Im Hafen angebunden wie Vieh.'),evt(57,'sperr',{dur:9}),...grp(57,'sb2c4',4,95,95,.25),
  ...grp(61,'tbm3',5,60,90,.2),...grp(63,'f4ud',2,90,300,.4,{from:'s'}),evt(65,'jagd',{n:3}),...grp(66,'sb2c4',5,60,90,.2),say(69,'ren','Sie haben keinen Tropfen Öl mehr. Sie können nicht einmal weglaufen.'),...grp(70,'f6f5',4,90,100,.35),
  ...grp(74,'tbm3',5,60,90,.2),...grp(77,'sb2c4',4,100,95,.25),evt(79,'sperr',{dur:14,n:1.4}),say(80,'funk','Kure schießt mit allen Rohren. Bleibt aus dem Sperrfeuer!'),...grp(81,'f4ud',4,80,105,.35),...grp(84,'sb2c4',5,60,90,.2),
  evt(87,'jagd',{n:3}),...grp(88,'tbm3',4,100,95,.25),say(90,'kuri','Die Träger haben gar keine Flugzeuge drauf. Die Decks sind leer.'),...grp(91,'f6f5',4,90,100,.3,{from:'s'}),...grp(94,'sb2c4',5,60,90,.2),evt(97,'sperr',{dur:9,n:1.2}),
  ...grp(98,'tbm3',4,110,90,.25),...grp(101,'f6f5',2,160,160,.4),...grp(103,'sb2c4',4,130,80,.3),...grp(105,'f4ud',2,120,240,.4,{dmin:1}),say(110,'iwase','Sie drehen ab! Nach Süden, hinaus aufs Meer!'),evt(117,'kehr')],
 objs:[{id:'n1',t:'Alle vier kommen heim',kind:'schwarm'}],
 note:'Am 19. März 1945 stellte sich die neue 343. Marinefliegergruppe aus Matsuyama den Trägerflugzeugen entgegen, die Kure angriffen: 54 Shiden-Kai (andere Quellen: bis zu 72 Jäger) gegen mehr als 300. Sie meldete 52 Abschüsse, die Amerikaner 63. Wirklich verloren gingen 15 Jäger mit 13 Piloten auf der einen, 14 Jäger mit sieben Piloten und etwa elf andere Maschinen auf der anderen Seite. Ren, sein Schwarm und ihr Kampf über dem Hafen sind erfunden.'};
/* Mission 14: offene See südwestlich von Kyūshū, tiefe Wolken, Regen */
const TER_M14={type:'reef',pal:'storm',seed:147,open:1e9,islands:[],structs:[],defs:[]};
/* Kräfteverhältnis nach der Geschichte (H-Gram 44 der US Navy, Wikipedia „Operation Ten-Go“, „Yamato“, „Yahagi“, „Asashimo“, USNI, USSBS-Befragung Nr. 32): Am 7. April 1945 fuhren die Yamato, der Leichte Kreuzer
   Yahagi und acht Zerstörer nach Okinawa. Geplant war Jagdschutz nur von 6 bis 10 Uhr, danach war der Himmel über den Schiffen leer. Um 6:57 Uhr fiel die Asashimo mit Maschinenschaden zurück; sie wurde mittags allein versenkt.
   Ab 10:14 Uhr hielten zwei Mariner-Flugboote Fühlung; die Yamato schoss um 10:17 Uhr mit der Hauptartillerie auf sie, ohne Treffer. Ab 12:32 Uhr griffen in Wellen 386 Trägerflugzeuge an (Zahl der meisten Quellen).
   Die Hamakaze sank gegen 12:47 Uhr, die Yahagi lag kurz nach Beginn gestoppt und sank gegen 14:05 Uhr. Torpedos trafen die Yamato vor allem an Backbord. Sie kenterte und explodierte um 14:23 Uhr. Die Flak schoss dicht, traf aber
   wenig: zehn amerikanische Flugzeuge gingen verloren. Im Spiel: Ren und höchstens drei Kameraden gegen rund hundertzwanzig in Wellen, die Flak der Schiffe trifft selten, zwei Zerstörer und der Kreuzer
   sind nicht zu retten, die Yamato auch nicht. Wann genau die Hülse, die Lampe, der Schwarm: alles erfunden. In Wahrheit war mittags kein japanischer Jäger mehr da */
const YSCHWARM=[{k:'shiden',sw:1,who:'kuri',slot:[-56,34],y:734,wenn:'m13_kuri'},{k:'shiden',sw:1,who:'natsume',slot:[56,34],y:734,wenn:'m13_natsume'},{k:'shiden',sw:1,who:'iwase',slot:[108,66],y:766,wenn:'m13_iwase'}];
const er=(t,...s)=>evt(t,'einer',{s}); // Funkspruch des ersten, der noch lebt
const M14={id:'m14',after:'m14_nach',before:'m14_vor',name:'Das letzte Schiff',date:'7. April 1945',place:'Ostchinesisches Meer',act:3,layer:'Meer',pl:'n1k2',terrain:TER_M14,v:84,still:1,rain:1,tint:'rgba(58,66,72,.34)',zelle:1.45,titel:'14:23 UHR',wort:'Zurückgekehrt',
 art:['yamato','jcl','jdds','tur_dd','tur_yam','pbm','zero52'],obj:'Flieg über der Yamato, solange der Treibstoff reicht.',goal:{t:'schiff'},allies:YSCHWARM,
 schwarm:{zeit:13,sag:{leer:'Trommeln leer, Oberleutnant. Bleiben Sie hinter uns.',fern:[['natsume','Nicht so weit weg! In der Suppe finden wir uns nie wieder!'],['kuri','Ich sehe Sie nicht mehr! Herr Oberleutnant!'],['iwase','Wo sind Sie? Hier ist alles grau!']],
  deck:[['natsume','Hinter Ihnen. Hab ihn.'],['iwase','Einer im Nacken, ich komme!'],['kuri','Ich sehe ihn! Ich bin dran!']],verlust:[]}},
 schiff:{marke:.4,spaet:22,aus:34,torp:4,knall:863,
  flotte:[['yamato',240,404,'Yamato'],['yahagi',236,42,'Yahagi'],['ydd',98,128,'Kasumi'],['ydd',388,118,'Isokaze'],['ydd',58,382,'Hamakaze'],['ydd',424,360,'Yukikaze'],['ydd',84,640,'Hatsushimo'],['ydd',402,622,'Fuyutsuki'],['ydd',244,744,'Suzutsuki']],
  tank:[[0,1],[80,.9],[90,.62],[132,.52],[140,.48],[164,.4],[186,.31],[198,.25]],uhr:[[0,580],[24,592],[54,614],[62,617],[80,632],[86,737],[96,752],[130,772],[138,797],[164,810],[198,822]],
  sag:{weg:[['natsume','Er zieht in die Wolken. Der kommt wieder, und er redet dabei mit der halben Welt.'],['ren','Er zieht in die Wolken. Er hat längst alles gemeldet.']],
   huelse:'Einer hat sie aufgehoben. Weiße Schürze. Er winkt … Er winkt mit beiden Armen.',huelsezu:[['ren','Die Männer müssen auf ihre Posten. Die Hülse steckt noch neben meinem Sitz.']],
   befehl:'Kanoya an Schwarm Takigawa: Treibstoff erreicht. Umkehren. Das ist ein Befehl.',lampe:'Die Brücke blinkt uns an. Kurz, lang … „Genug. Geht nach Hause.“',
   mahn:[['natsume','Oberleutnant. Die Nadel. Sehen Sie auf die Nadel.'],['kuri','Herr Oberleutnant? Meine Lampe leuchtet rot.'],['iwase','Oberleutnant, ich fliege gleich auf Dampf!'],['ren','Ich brauche nur noch einen Anflug. Nur noch einen.']],
   spaet:[['natsume','Jetzt reicht es nicht mehr bis Kanoya. Das wissen Sie.'],['ren','Bis Kanoya reicht es nicht mehr.']],
   ab:[['natsume','Schwarm dreht ab. … Sie schießt immer noch. Hören Sie das?'],['kuri','Wir lassen sie allein. Wir lassen sie doch allein, oder?'],['iwase','Wir drehen ab. … Dreitausend Mann. Und wir drehen ab.'],['ren','Ich drehe ab. … Sie schießt immer noch.']],
   oel:'Hier fuhr heute Morgen einer hinterher. Er wollte aufholen.',leer:[['kuri','Mein Motor steht. Er steht einfach.'],['iwase','Das war der letzte Tropfen. Alle aufs Wasser.'],['natsume','Trocken. Wir gehen aufs Wasser, Oberleutnant.'],['ren','Der Motor steht. Wie still das ist.']],
   donner:[['kuri','War das ein Gewitter?'],['iwase','Donner. … Oder?'],['natsume','Nicht umdrehen, Oberleutnant.'],['ren','Das war kein Donner.']],
   raus:{kuri:'Ich verliere Öl! Ich muss … Es tut mir leid, ich muss zurück!',natsume:'Kühler ist hin. Ich fliege heim, solange er noch dreht. Machen Sie keinen Unsinn.',iwase:'Getroffen! Motor läuft noch. Ich humple nach Hause!'}}},
 script:[er(3,['natsume','Wolken auf sechshundert Metern. Darunter ist das Zimmer niedrig.'],['iwase','Wolken auf sechshundert Metern. Mein Funkgerät kriegt nasse Füße.'],['kuri','Man sieht gar nicht, wo das Meer aufhört.'],['ren','Wolken auf sechshundert Metern. Kein Mensch weit und breit.']),
  evt(5,'allein',{x:150}),say(9,'ren','Ein Zerstörer, ganz allein. Er blinkt: Maschinenschaden. Kommt nach.'),evt(13,'regenwand',{h:1000,a:.62,v:96}),
  er(16,['kuri','Der wird doch wieder schneller? Herr Oberleutnant?'],['iwase','Allein da draußen. Kein schöner Platz.'],['natsume','Allein. Das ist da draußen kein guter Zustand.'],['ren','Er wird immer kleiner.']),evt(17,'schiffe'),
  er(26,['kuri','Da! Da ist … Das ist kein Schiff. Das ist eine Insel.'],['iwase','Großer Himmel. Das ist kein Schiff, das ist ein Stadtteil.'],['natsume','Da ist sie. Zwölf Jahre Marine, und ich habe sie nie gesehen.'],['ren','Da ist sie. Die Yamato.']),
  evt(31,'abloes'),say(32,'funk','Hier die letzten beiden Zeros. Unser Treibstoff ist zu Ende. Ihr seid jetzt der Luftschutz. Viel Glück.'),evt(36,'huelse',{dur:15}),say(37.5,'ren','Kuzes Sohn kocht auf diesem Schiff. Die Hülse, tief über das Achterdeck. Ruhig halten.'),
  evt(50,'regenwand',{h:620,a:.4}),evt(53,'schatten',{dur:27}),er(54.5,['natsume','Flugboote. Zwei. Am Rand der Wolken. Die zählen uns.'],['kuri','Da oben ist etwas Großes! Zwei davon!'],['iwase','Dicke Brummer im Dunst, zwei Stück!'],['ren','Zwei Flugboote am Rand der Wolken. Sie zählen uns.']),
  evt(60,'salve'),say(60.5,'funk','Yamato an Flugzeuge: Hauptartillerie feuert. Abstand halten!'),er(66,['kuri','Mir klingeln die Ohren! In der Luft!'],['iwase','Das habe ich in den Zähnen gespürt!'],['natsume','Achtzehn Zoll. Auf zwei Flugboote.'],['ren','Das Meer hat sich geduckt.']),
  say(72,'ren','Sie leben noch. So nah, und sie haben nicht einmal gewackelt.'),evt(80,'sprung',{z:['Zwei Stunden.','Nichts als Regen.','Niemand löst sie ab.']}),
  say(88,'funk','Der einzelne Zerstörer hat Flugzeuge gemeldet. Seitdem antwortet er nicht.'),evt(90,'regenwand',{h:700,a:.5}),say(93.5,'funk','Ausguck: Flugzeuge, Backbord voraus! … Über hundert. Über zweihundert.'),evt(95.5,'tanks'),
  ...grp(96,'f6f5',4,90,100,.3),...grp(98,'sb2c4',4,120,80,.3),er(100,['natsume','Zusatztanks weg. Rottenweise. Zuerst die mit den Bomben.'],['ren','Es sind nicht zweihundert. Es hört gar nicht auf.']),...grp(102,'tbmt',2,38,34,1.1),...grp(104,'f4ut',2,120,240,.4),...grp(105,'f4ud',2,110,260,.4,{from:'s'}),
  ...grp(107,'sb2c4',4,130,75,.25),...grp(109,'tbmt',2,60,360,.9),say(110,'ren','Torpedos! Die Tiefen zuerst, bevor sie werfen!'),...grp(112,'f6f5',4,80,105,.3),evt(113,'untergang',{n:'Yahagi',brennt:1,wx:-14}),...grp(114,'sb2c4',3,150,90,.3),
  ...grp(116,'tbmt',3,30,34,.8),evt(118,'untergang',{n:'Hamakaze'}),er(119.5,['kuri','Der Zerstörer da … Der war doch eben noch da!'],['iwase','Der bricht einfach durch. Einfach mittendurch.'],['natsume','Zerstörer verloren. Nicht hinsehen. Weiter.'],['ren','Eben war da noch ein Zerstörer.']),...grp(121,'f4ut',2,100,280,.4),...grp(123,'f6f5',2,140,200,.4,{from:'s',dmin:1}),
  er(129,['iwase','Sie drehen ab! Haben wir … Sie drehen ab!'],['kuri','Sie fliegen weg! Haben wir gewonnen?'],['natsume','Sie drehen ab. Nicht freuen.'],['ren','Sie drehen ab.']),evt(131,'regenwand',{h:560,a:.45,v:80}),say(134,'funk','Ausguck: zweite Welle. Wieder von Backbord.'),
  ...grp(136,'f6f5',4,90,100,.3),...grp(138,'tbmt',3,28,34,.8),...grp(140,'sb2c4',4,120,80,.25),...grp(143,'f4ud',4,80,105,.3),...grp(145,'tbmt',3,30,36,.8),say(147,'ren','Alle von links. Sie wollen, dass sie auf eine Seite fällt.'),...grp(149,'sb2c4',4,130,75,.25),...grp(151,'f4ut',2,130,220,.4),
  ...grp(153,'tbmt',3,34,30,.8),...grp(156,'f6f5',4,80,105,.3,{from:'s'}),...grp(158,'sb2c4',3,150,90,.3),...grp(161,'tbmt',2,40,40,.8),evt(164,'rueckruf'),...grp(166,'f4ud',2,120,240,.4),...grp(168,'tbmt',3,30,34,.8),...grp(171,'sb2c4',4,120,80,.25),
  ...grp(174,'f6f5',4,90,100,.3),...grp(177,'tbmt',3,34,34,.8),...grp(181,'sb2c4',4,120,80,.25),evt(183,'untergang',{n:'Kasumi',brennt:1,wx:-6}),...grp(184,'f4ud',4,80,105,.3),...grp(187,'tbmt',3,30,34,.8),...grp(191,'f6f5',4,90,100,.3)],
 objs:[{id:'n1',t:'Die Meldehülse ist an Bord der Yamato',nein:'Die Meldehülse blieb neben dem Sitz',kind:'huelse'},{id:'n2',t:'Höchstens vier Torpedos trafen, solange du da warst',nein:'Mehr als vier Torpedos trafen, solange du da warst',kind:'torp'}],
 note:'Am 7. April 1945 sank die Yamato auf dem Weg nach Okinawa, angegriffen von 386 Trägerflugzeugen. Von 3.332 Mann überlebten rund 270. Auch die Yahagi und vier der acht Zerstörer gingen verloren, die Amerikaner verloren zehn Flugzeuge. Jagdschutz gab es nur bis etwa zehn Uhr, mittags war kein japanischer Jäger mehr da: Rens Schwarm, die Hülse und die Lampe sind erfunden. Ob das Öl nur für einen Weg reichte, ist umstritten.'};
/* ===== KAMPAGNE: 19 Missionen in vier Akten (siehe Story-Dokument). ===== */
const ACTS=['Akt I · Weißer Reiher · 1943','Akt II · Akane · 1944','Akt III · Feuersturm · 1944/45','Akt IV · Kikusui · 1945'];
/* Mission 15: dreimal derselbe Weg. Flugfeld Kanoya auf der Hochebene von Ōsumi, Küste, offene See, das flache Kikai mit seinem Notlandeplatz, dann die Vorposten.
   Kartenbild frei nach der Lage der Orte; jeder Flug beginnt bei D. rand = x der Schülerinnen, ton = Kirschbäume (1 Blüte, 2 letzte Blüten, 3 Laub) */
const F15=[0,7600,15200],K15=[62,214,262];
const kanoya15=(D,ton)=>({
 coast:[[D-700,-240],[D-420,640],[D+1120,640],[D+1420,420],[D+1700,190],[D+2050,96],[D+2400,-240]],
 structs:[{t:'strip',x:240,d:D+360,w:84,h:1240,a:0},{t:'road',x1:392,d1:D-300,x2:398,d2:D+1120,w:7},{t:'road',x1:398,d1:D+940,x2:60,d2:D+1050,w:6},
  ...[[436,120],[440,300],[434,520]].map(([x,d])=>hz(x,D+d,54,34,ROOF,0)),...town(420,462,D+620,D+1000,9,D+5),...town(20,86,D+90,D+420,8,D+7),...dorf(120,D+1160,9,D+9,60),...dorf(60,D+1640,8,D+11,44)],
 kirsch:[[330,D+460,13,330,ton],[150,D+560,11,300,ton],[372,D+1010,40,9,ton]]});
const kikai15=(D,x)=>({isl:{x,d:D+3410,rx:x<100?96:132,ry:330,s:5,h:.75,clear:1},structs:[{t:'strip',x,d:D+3410,w:34,h:420,a:0},{t:'road',x1:x+30,d1:D+3230,x2:x+44,d2:D+3590,w:5},...dorf(x+(x<100?58:72),D+3330,7,D+13,34)]});
const platz15=D=>({x:240,d:D+330,rx:236,ry:930,s:2,h:.36,clear:1});
const TER_M15=(()=>{const A=F15.map((D,i)=>kanoya15(D,i+1)),B=F15.map((D,i)=>kikai15(D,K15[i]));return{type:'coast',pal:'kyushu',seed:415,open:0,ch:1,coast:A.flatMap(a=>a.coast),islands:[...F15.map(platz15),...B.map(b=>b.isl)],structs:[...A.flatMap(a=>a.structs),...B.flatMap(b=>b.structs)],kirsch:A.flatMap(a=>a.kirsch),defs:[]}})();
/* Kräfteverhältnis nach der Geschichte (NHHC H-Gram 45 „Okinawa“, Wikipedia „Operation Kikusui“, „USS Laffey (DD-724)“, „343rd Naval Air Group“): Kikusui Nr. 2 (12./13. April) brachte rund 185 Tokkō-Maschinen,
   Nr. 3 (15./16. April) rund 165 und noch einmal etwa so viele Jäger und Bomber (andere Quellen nennen höhere Zahlen), Nr. 4 fiel auf den 27./28. April. Davor lag ein Ring aus Vorposten, Zerstörer mit kleinen Begleitschiffen
   und Radar, darüber ständig Hellcats und Corsairs. Am 12. April stiegen von der 343. Gruppe 34 Jäger auf, zwölf kamen nicht zurück. Am 16. April trafen fünf oder sechs Maschinen den Zerstörer Laffey, der nicht sank; die Pringle sank.
   Im Spiel: je Flug vier bis fünf Bombenträger und drei bis fünf Shiden-Kai gegen 20 bis 23 Jäger in Rotten, am Ende ein Zerstörer mit zwei Begleitern. Die Maschinen werden von Flug zu Flug älter:
   Zeros mit 250-kg-Bombe, dann Sturzkampfbomber D3A aus den Schulverbänden. Der Weg über Kikai stimmt (Notlandeplatz der Marine), Rens Flüge und die Namen sind erfunden. */
const s15=(t0,...S)=>S.flat().map(s=>({...s,t:s.t+t0})),T2=73,T3=160;
// Angriff auf die Kolonne: von hinten unten, von links, von rechts, von vorn
const KS={tg:'kol',from:'s'},KL={tg:'kol',x:-46,y:330},KR={tg:'kol',x:526,y:330},KV={tg:'kol'};
const M15={id:'m15',after:'m15_nach',before:'m15_vor',name:'Kirschblütenzweige',date:'12. bis 28. April 1945',place:'vor Okinawa',act:3,layer:'Meer',pl:'n1k2',terrain:TER_M15,v:84,still:1,zelle:2,jgk:'shiden',jg:{dm:.1,acc:.3},titel:'DREI FLÜGE',wort:'Zurückgekehrt',
 art:['zerob','val','shiden','usdd','usde'],obj:'Führ sie bis zu den Vorposten. Sie fliegen dir nach, egal wohin.',goal:{t:'kolonne'},allies:[],
 kolonne:{v:84,hp:.45,halt:170,warte:9,deckung:[{k:'shiden',x:80,y:300,jagd:1,inv:1,who:'kuri',wenn:'m13_kuri'},{k:'shiden',x:150,y:250,jagd:1,inv:1,who:'natsume',wenn:'m13_natsume'},{k:'shiden',x:330,y:250,jagd:1,inv:1,who:'iwase',wenn:'m13_iwase'},{k:'shiden',x:400,y:300,jagd:1}],
  sag:{leer:[['natsume','Hinter Ihnen ist niemand mehr, Oberleutnant.'],['ren','Ich sehe mich um. Da ist nur noch Himmel.']],
   motor:[['iwase','Der Letzte raucht! Kubota, sein Motor stottert!'],['ren','Kubota. Sein Motor stottert. Kikai ist nicht mehr weit.']],
   kreis1:[['natsume','Der Notlandeplatz! Kreisen Sie, dann sieht er ihn!'],['ren','Da ist der Platz. Wenn ich kreise, sieht er ihn.']],
   runter:[['iwase','Er geht runter. Er steht! Er steht auf dem Flügel und winkt!'],['ren','Er rollt aus. Einer steht. Einer.']],
   wasser:[['iwase','Er schafft es nicht. Er geht aufs Wasser …'],['ren','Er kommt nicht mehr hinüber. Ich hätte kreisen müssen.']],
   kreis2:[['natsume','Kikai, Oberleutnant. … Diesmal raucht keiner.'],['ren','Kikai. Diesmal raucht keiner.']],
   weiter:[['ren','Kurs halten. Sie halten ihn auch.']],
   frage:[['natsume','Oberleutnant? Der Auftrag liegt weiter südlich.'],['iwase','Oberleutnant? Die landen alle!'],['kuri','Herr Oberleutnant? Die landen ja alle.'],['funk','Kanoya an Begleitschutz. Warum halten Sie?']],antwort1:'Motorstörung.',
   frage2:[['natsume','Bei wem?'],['iwase','Bei welcher Maschine?'],['kuri','Bei wem denn?'],['funk','Bei welcher Maschine?']],antwort2:'Bei allen.'},
  fluege:[
   {D:F15[0],tag:'12. April',briefe:1,bluete:1,zahl:17,rand:298,kikai:[K15[0],F15[0]+3410],leute:[['zerob','Toda',{inv:1}],['zerob','Nemoto'],['zerob','Ishii'],['zerob','Kubo']],
    gruss:[['ren','Toda fliegt an mir vorbei. Er winkt, als stiege er in einen Zug.']],karte:()=>['12. April. Vier folgten mir.','Zurück kam ich.','Am Abend standen fünf vor der Baracke.','Jeder hatte einen Brief.']},
   {D:F15[1],tag:'16. April',briefe:6,bluete:2,zahl:14,rand:296,kikai:[K15[1],F15[1]+3410],leute:[['zerob','Okabe'],['zerob','Senda'],['valb','Takeda'],['valb','Hara'],['zerob','Kubota',{inv:1,pid:'n1'}]],
    gruss:[['ren','Okabes Haube steht offen. Er wollte die Luft riechen, hat er gesagt.','Okabe'],['ren','Sie ziehen vorbei. Keiner sieht her.']],karte:I=>['16. April. Fünf folgten mir.',I.notl?'Kubota liegt auf Kikai. Zurück kam ich.':'Zurück kam ich.','Dann kamen die Nächsten.','Einer fragte, ob in der Dose noch Platz ist.']},
   {D:F15[2],tag:'28. April',briefe:11,bluete:3,zahl:11,rand:296,kikai:[K15[2],F15[2]+3410],leute:[['valb','Shiina',{inv:1}],['valb','Kataoka'],['zerob','Nishio'],['valb','Hamada'],['valb','Uno']],
    gruss:[['ren','Shiina wackelt mit den Flügeln. Das hat er von mir.']],karte:I=>I.weg==='kikai'?['28. April. Fünf folgten mir.',I.da>1?['','','Zwei','Drei','Vier','Fünf'][I.da]+' stehen auf Kikai.':'Einer steht auf Kikai.','Im Bericht steht: Motorstörung.']:['28. April. Fünf folgten mir.','Zurück kam ich.','In der Dose liegen elf Briefe.']}]},
 script:[...s15(0,evt(0,'flug',{n:0}),say(1.2,'ren','Da stehen sie wieder, am Rand der Piste. Eine ganze Schulklasse. Mit Kirschzweigen.'),evt(5.5,'abschirm'),
   ...grp(11.5,'f6f5',3,110,120,0.4),...grp(16.5,'f4ud',2,90,300,0.4,KS),...grp(21,'f6f5',3,80,150,0.3,KL),...grp(25.5,'f4ud',2,130,220,0.4,{from:'s'}),...grp(28,'f6f5',2,170,140,0.4,{...KS,dmin:1}),...grp(31.5,'f4ud',3,90,150,0.35,KS),...grp(36.5,'f6f5',2,120,240,0.4,KS),...grp(39,'f6f5',2,150,180,0.4),...grp(43,'f4ud',3,90,150,0.35,KR),
   say(7.5,'ren','Sie haben kein Funkgerät. Den Kompass hat ihnen gestern jemand erklärt. Sie haben nur mich.'),
   er(14,['natsume','Zieh nach links, und sie ziehen nach links. Wie Entenküken, Oberleutnant.'],['iwase','Sehen Sie sich um! Die fliegen jeden Bogen nach!'],['ren','Ich weiche aus, und sie weichen aus. Einer nach dem andern, wie an einer Schnur.']),
   evt(20,'schauer',{s:[[330,92],[250,70,210]]}),er(21.5,['natsume','Schauer voraus. Da drin findet uns keiner.'],['iwase','Regen voraus! Durch den Regen, da sehen die nichts!'],['ren','Regen voraus. Im Regen findet uns keiner.']),
   er(29.5,['iwase','Links die flache Insel, das ist Kikai. Notlandeplatz der Marine. Nur dass Sie es wissen.'],['kuri','Links, Kikai! Da ist ein Notlandeplatz, steht auf der Karte!'],['ren','Links Kikai, ganz flach. Notlandeplatz der Marine. Das merke ich mir.']),
   evt(38,'schauer',{s:[[140,88]]}),
   say(47,'ren','Rauch am Horizont. Die Vorposten. Ab hier brauchen sie mich nicht mehr.'),evt(48.5,'flotte',{s:[['usde',118,96],['usdd',248,34],['usde',376,112]]}),evt(56,'linie')),
  ...s15(T2,evt(0,'flug',{n:1}),say(1.4,'ren','Vier Tage. Auf den Zweigen sind mehr Blätter als Blüten. Sie winken trotzdem.'),evt(5.5,'abschirm'),
   ...grp(10.5,'f4ud',3,110,130,0.35,KV),...grp(15,'f6f5',3,90,150,0.4),...grp(18.5,'f6f5',2,130,220,0.3,KS),...grp(22.5,'f4ud',2,130,220,0.4,KS),...grp(26,'f6f5',2,160,160,0.4,{...KS,dmin:1}),...grp(46,'f6f5',4,80,110,0.35,KL),...grp(51,'f4ud',2,120,240,0.5,{from:'s'}),...grp(54,'f6f5',3,90,150,0.4,KS),...grp(58.5,'f4ud',2,150,180,0.4,KR),
   say(7.5,'funk','Kanoya an Begleitschutz. Feindjäger über Amami. Führen Sie bis zu den Vorposten, dann umkehren.'),evt(13,'schauer',{s:[[150,88],[214,64,200]]}),
   evt(20.5,'motor',{id:'n1'}),evt(29,'kreis',{}),evt(49,'schauer',{s:[[330,90]]}),
   say(61,'ren','Es stehen mehr Rauchsäulen da als beim letzten Mal.'),evt(61.5,'flotte',{s:[['usde',92,112],['usdd',230,40],['usde',364,88]]}),evt(69,'linie')),
  ...s15(T3,evt(0,'flug',{n:2}),say(1.4,'ren','Keine einzige Blüte mehr. Sie haben grüne Zweige abgebrochen.'),evt(5.5,'abschirm'),
   ...grp(10.5,'f6f5',3,90,150,0.35,KV),...grp(15,'f4ud',2,100,280,0.4,KS),...grp(18.5,'f6f5',3,140,100,0.4,KS),...grp(22.5,'f4ud',2,120,240,0.4),...grp(25.5,'f6f5',2,150,180,0.4,{...KS,dmin:1}),...grp(46,'f4ud',4,80,110,0.35,KL),...grp(51,'f6f5',3,100,140,0.4,KS),...grp(55.5,'f4ud',2,130,220,0.4,KS),...grp(58.5,'f6f5',2,150,180,0.4,KR),
   say(7.5,'ren','Maschinen aus der Flugschule. In Shiinas Bordbuch stehen neununddreißig Stunden.'),evt(13.5,'schauer',{s:[[320,90],[240,66,190]]}),
   evt(29,'kreis',{alle:1}),evt(49,'schauer',{s:[[170,90]]}),
   say(60,'ren','Die Linie. Ich kenne sie jetzt wie eine Haustür.'),evt(60.5,'flotte',{s:[['usde',126,96],['usdd',262,36],['usde',396,112]]}),evt(68,'linie'))],
 objs:[{id:'n1',t:'Kubota landet auf Kikai',kind:'kolonne',hidden:1}],
 note:'Kikusui, „schwimmende Chrysanthemen“, hießen die zehn Massenangriffe auf die Flotte vor Okinawa. Allein im April 1945 waren es vier. Viele Flieger fielen, bevor sie ein Schiff erreichten; viele waren Studenten und Schüler der Marine. Schülerinnen, die mit Zweigen winkten und Briefe an der Zensur vorbeitrugen, sind aus Chiran belegt, dem Platz des Heeres. Belegt ist auch, dass ein Notgelandeter noch im selben Monat wieder starten musste. Rens Flüge, die Namen und die Landung auf Kikai sind erfunden.'};
/* Mission 16: Kanoya bei Mond, die Küste von Ōsumi, das flache Kikai, dann nur noch Meer. Dieselbe Karte wie in Mission 15, eine Farbe der Nacht. */
const TER_M16=(()=>{const A=kanoya15(0,3),B=kikai15(480,252);return{type:'coast',pal:'mond',seed:416,open:0,ch:1,coast:A.coast,islands:[platz15(0),B.isl],structs:[...A.structs,...B.structs],kirsch:A.kirsch,defs:[]}})();
/* Kräfteverhältnis nach der Geschichte (kamikazeimages.net zur Shiragiku-Einheit Kōchi, Wikipedia „Kyushu K11W“, „VMA-533“, „VMA-543“, „Operation Kikusui“): Vom 24. Mai 1945 an, während Kikusui Nr. 7, flogen Schulmaschinen vom Typ Shiragiku
   rund einen Monat lang nachts von Kanoya und Kushira nach Okinawa, einzeln und dicht über dem Wasser, ohne Jagdschutz. Höchsttempo rund 230 km/h, mit Bomben weniger. Allein die Einheit aus Kōchi verlor 52 Mann in 26 Maschinen.
   Nur ein Teil hatte ein Funkgerät. Dagegen standen über Okinawa einzelne Nachtjäger der Marines (F6F-5N mit Radar, VMF(N)-533, -542 und -543) und davor die Zerstörer der Radarvorposten.
   Im Spiel: ein Schulflugzeug und Ren gegen fünf bis sieben einzelne Nachtjäger, nie mehr als zwei zugleich, am Ende drei Schiffe. Der Himmel ist leer, das ist er auch hier. Mond: zwölf Tage alt, Vollmond war am 27. Mai.
   Belegt sind Flugzeug, Zeit, Weg und Gegner; Kenta, Rens heimliche Begleitung und jedes Wort im Funk sind erfunden. */
const KE16=(t,x,o)=>({t,ty:'f6fn',x,o:{tg:'kenta',...o}});
const M16={id:'m16',after:'m16_nach',before:'m16_vor',name:'Kentas Stimme',date:'24. Mai 1945, nachts',place:'vor Okinawa',act:3,layer:'Meer bei Mond',pl:'n1k2',terrain:TER_M16,tint:'rgba(14,24,36,.56)',v:54,still:1,takeoff:{x:240},titel:'WAS ANKAM',wort:'Zugehört',
 art:['k11w','f6f5','usdd','usde'],obj:'Bleib bei Kenta. Hör ihm zu.',goal:{t:'stimme'},allies:[{k:'shiragiku',x:240,y:430,ke:1,name:'Kenta'}],
 stimme:{v:54,reich:138,cps:15,warte:9,dauer:11,need:5,insel:[252,3890],lampen:[194,286,-240,960,17],kiyo:[304,470],schiffe:[['usde',92,64],['usdd',252,-6],['usde',398,74]],
  sag:{weg:['Arai, ich höre nur Rauschen.','Das kam nicht an, Arai.','Näher ran. Ich verstehe ihn nicht.'],kikai:'Kikai. Wenn ich kreise, sieht er mich. Vielleicht landet er.',ruf:['Arai.','Arai, kommen.','… Kenta.']},
  saetze:[
   {s:[{wenn:'kentakerzen',s:'Hier Arai! Hören Sie mich? Meine Zündkerzen waren weg. Da habe ich Yamanes Maschine genommen. Er schläft noch.'},{s:'Hier Arai! Hören Sie mich? Mein Funker hat Fieber. Der Sitz hinter mir ist leer. So ein Glück muss man haben.'}],ren:'Ich höre Sie, Arai. Bleiben Sie tief.',pau:4.2},
   {id:'pfiff',s:'Mitsu kann auf zwei Fingern pfeifen. Von mir! So: …',kurz:'Pfeifen auf zwei Fingern hat sie von ihm.',ton:'fingerpfiff',ren:'Laut genug, Arai. Bis Nagano.',pau:4.4},
   {id:'suppe',s:'Die Suppe damals, das war nicht die Katze. Das war ich. Sagen Sie ihr, die Katze ist unschuldig.',kurz:'Die Katze ist unschuldig.',ren:'Die Katze ist unschuldig. Verstanden.',pau:4.6},
   {id:'murmeln',s:'Hinter dem Schrein in Fukagawa, unter dem dritten Stein, liegen dreiundzwanzig Murmeln. Die blaue darf sie behalten.',kurz:'Dreiundzwanzig Murmeln, dritter Stein.',ren:'Und die anderen zweiundzwanzig?',pau:4.6},
   {s:'Die leiht sie mir. Bis ich … Na ja. Die leiht sie mir eben.',pau:3},
   {runde:1,id:'kreis',s:[{wenn:'m15_weg=kikai',s:'Hier haben Sie die anderen landen lassen, das weiß jeder. Aber wenn ich lande, fliegt Yamane. Der ist siebzehn und schnarcht. Eine Runde. Dann muss ich.'},{s:'Das ist lieb von Ihnen. Aber wenn ich lande, fliegt Yamane. Der ist siebzehn und schnarcht. Eine Runde fliege ich mit. Dann muss ich.'}],kurz:'Eine Runde über Kikai, Flügel an Flügel.',pau:3},
   {id:'tuch',s:'Das rote Tuch ist von meinem ersten Lohn. Es sollte grün sein. Grün war aus. Jetzt tut sie, als wäre Rot ihre Idee gewesen.',kurz:'Das rote Tuch sollte grün sein.',ren:'Ich habe es gesehen. Es hing aus einem Zug.',pau:4.8},
   {id:'haende',s:'Fräulein Seto hat sieben Kinder unter Wasser gedrückt, immer wenn die Funken kamen. Sieben! Ihre eigenen Hände waren nicht unter Wasser.',kurz:'Sieben Kinder. Ihre Hände waren nicht unter Wasser.',ren:'…',pau:5.4},
   {id:'meer',s:'Das Meer ist ganz silbern. Schreiben Sie ihr das nicht. Sonst will sie auch fliegen.',kurz:'Vom silbernen Meer nichts schreiben.',ren:'Kein Wort vom Meer.',pau:4.6},
   {id:'angst',s:'Ich rede so viel, weil ich Angst habe. Solange ich rede, höre ich sie nicht. Stört es Sie?',kurz:'Er redet, damit er die Angst nicht hört.',ren:'Nein. Reden Sie weiter, Kenta.',pau:4.6},
   {id:'bahn',s:'Ich wollte Straßenbahnfahrer werden. Über die Eitai-Brücke. Man fährt hin, und dann fährt man wieder zurück.',kurz:'Straßenbahnfahrer. Hin und wieder zurück.',pau:2.4}],
  schluss:['Da vorn sind Lichter. Ganz viele. Wie beim Feuerwerk am Sumida.','Sagen Sie Mitsu …']},
 script:[say(1,'ren','Am Ende der Piste steht Kiyo, mit einer Laterne unter dem Ärmel. Nachts winkt sonst niemand.'),evt(17,'mondfeld',{s:[[150,125]]}),say(22.4,'ren','Ein Wolkenschatten. Da drin finden sie ihn nicht. Er fliegt mir nach.'),KE16(24,350,{from:'s'}),evt(36,'mondfeld',{s:[[350,130]]}),KE16(43,-46,{y:300}),KE16(57,140,{from:'s',dmin:1}),
  evt(76,'mondfeld',{s:[[130,125],[230,96,150]]}),KE16(84,130,{from:'s'}),KE16(99,526,{y:260}),evt(102,'mondfeld',{s:[[340,135]]}),{t:114,ty:'f6fn',x:240,o:{}},KE16(116,90,{from:'s'}),evt(124,'mondfeld',{s:[[160,120]]}),KE16(133,380,{from:'s',dmin:1})],
 objs:[{id:'n1',t:'Mindestens fünf Sätze für Mitsu verstanden',nein:'Das meiste blieb im Rauschen',kind:'stimme'}],
 note:'Ab dem 24. Mai 1945 schickte die Marine auch Schulflugzeuge vom Typ Shiragiku, „weiße Chrysantheme“, nach Okinawa: nachts, dicht über dem Wasser, kaum 200 km/h schnell. Die Einheit aus Kōchi flog von Kanoya und verlor 52 Mann. Nur ein Teil der Maschinen hatte ein Funkgerät. Jagdschutz bekamen sie nicht: Kenta, Rens Begleitflug und alles, was im Funk gesagt wird, sind erfunden.'};
/* Mission 17: von Atsugi nach Norden, über den Tama hinein nach Hachiōji. Der Bahnhof ist länger und schmaler als das Vorbild: Lazarettgleis im Süden, Güterseite in der Mitte, der Bahnsteig der Chūō-Linie im Norden.
   Dahinter teilen sich die Strecken: links in die Berge nach Nagano, rechts die Hachikō-Linie nach Norden */
const GL17=(()=>{const S=[...lauf([[520,980],[438,1300],[330,1720],[252,2200],[220,2600],[214,2900]],4)],N=lauf([[214,3960],[190,4140],[110,4380],[-50,4580]],4),K=lauf([[240,3960],[262,4180],[330,4560],[362,5060],[330,5860],[352,7200]],4),X=[[150,3440],[150,3060],[214,2930]],Y=[[286,3240],[286,3600],[240,3700]];
 return{S,N,K,sued:[...X,...S.slice(0,-1).reverse()],nord:[...Y,...K],nagano:[[214,3400],...N],alle:[S,[[214,2900],[214,3960]],N,[[214,2900],[240,2960],[240,3960]],K,[[214,2930],[150,3060],[150,3440],[214,3540]],[[240,3140],[286,3240],[286,3600],[240,3700]],[[118,3090],[118,3390]],[[118,3090],[150,3060]],[[316,3260],[316,3560]],[[316,3260],[286,3240]]]}})();
const TER_M17={type:'land',pal:'sommer',seed:117,forest:-.1,haine:[[60,4900,150,330],[430,4700,90,300],[70,5600,170,420],[420,6100,120,360]],base:'rgb(72,88,50)',fs:.72,dirt:1,zug:GL17.S,
 rivers:[{pts:lauf([[-30,1880],[140,1990],[320,2030],[520,2160]]),w:34},{pts:lauf([[-30,2790],[120,2760],[330,2800],[520,2740]]),w:15}],lakes:[],
 structs:[{t:'strip',x:240,d:430,w:64,h:860,a:0},{t:'road',x1:318,d1:-20,x2:322,d2:1500,w:6},hz(372,180,44,30,[96,98,94]),hz(372,236,44,30,[88,90,88]),hz(372,292,44,30,[72,70,66]),hz(368,380,26,12,KAWARA[0]),hz(368,404,26,12,KAWARA[1]),{t:'crater',x:300,d:260,r:13},{t:'crater',x:176,d:520,r:15},{t:'crater',x:300,d:640,r:11},
  {t:'road',x1:322,d1:1500,x2:180,d2:2300,w:6},{t:'bridge',x:230,d:2016,w:11,h:78,a:-.18},{t:'bridge',x:275,d:2026,w:16,h:78,a:-.17},{t:'bridge',x:215,d:2780,w:16,h:52,a:0},{t:'bridge',x:120,d:2762,w:11,h:44,a:0},{t:'road',x1:180,d1:2300,x2:92,d2:3000,w:7},{t:'road',x1:92,d1:3000,x2:84,d2:4300,w:8},{t:'road',x1:366,d1:2950,x2:372,d2:4200,w:7},{t:'road',x1:-10,d1:3020,x2:140,d2:3014,w:7},{t:'road',x1:310,d1:3120,x2:490,d2:3110,w:7},{t:'road',x1:-10,d1:3900,x2:490,d2:3886,w:7},{t:'road',x1:84,d1:4300,x2:200,d2:5200,w:6},{t:'road',x1:200,d1:5200,x2:180,d2:7000,w:6},
  {t:'hof',x:200,d:3270,w:250,h:470,a:0},{t:'hof',x:206,d:3700,w:170,h:420,a:0},...GL17.alle.flatMap(gleis),
  {t:'wall',x:183,d:3660,w:18,h:300,a:0},hz(183,3680,13,150,KAWARA[0],0),{t:'wall',x:262,d:3820,w:16,h:150,a:0},hz(262,3820,11,90,KAWARA[1],0),
  hz(138,3660,40,86,KAWARA[1],0),hz(138,3740,24,30,KAWARA[0],0),hz(136,3580,26,34,[126,118,104],0),hz(344,3420,30,150,[92,88,80],0),hz(344,3560,28,70,KAWARA[1],0),hz(92,3240,30,120,[88,84,78],0),{t:'wreck',x:320,d:3330,w:12,h:20,a:.3},
  ...dorf(420,1180,12,71),...dorf(90,1500,14,72),...dorf(400,2350,14,73),...dorf(70,2500,12,74),...dorf(40,3130,26,75,84),...dorf(36,3380,26,76,84),...dorf(40,3640,28,77,84),...dorf(34,3860,22,78,80),...dorf(430,3060,24,79,84),...dorf(430,3300,28,80,84),...dorf(430,3560,28,81,84),...dorf(430,3800,24,82,84),...dorf(320,4060,14,83,56),...dorf(130,4060,14,84,56),...dorf(300,5400,12,85),...dorf(240,6300,12,86)],
 own:[['aat',328,3140],['aat',92,3520]],defs:[]};
/* Kräfteverhältnis nach der Geschichte (Pacific Wrecks zum 28. Juli 1945, 506th Fighter Group, Air & Space Forces Magazine „The Mustangs of Iwo“): Am 28. Juli 1945 starteten von Iwo Jima gut 140 P-51D gegen Flugplätze, Lokomotiven, Stromleitungen und Tanks
   im weiten Umkreis von Tokio. Ein Teil blieb im Unwetter über See hängen, sieben Maschinen und drei Piloten gingen verloren. Der Flug ging über gut 1.200 km offenes Meer, sieben bis acht Stunden im Sitz; über dem Ziel blieb wenig Zeit.
   In der Luft trafen sie seit Mitte Juli kaum noch auf Gegner: Japan sparte Treibstoff und Maschinen für die erwartete Landung. Im Spiel darum zwei eigene Jäger gegen immer neue Paare von Mustangs, dazu zwei leichte Flakstellungen am Bahnhof.
   Der Angriff auf den Bahnhof Hachiōji an diesem Tag und die drei Züge sind erfunden, das steht in der Notiz. */
const BL=(t,n,von,o)=>evt(t,'blitz',{n,von,...o}),
 M17={id:'m17',after:'m17_nach',before:'m17_vor',name:'Der Zug nach Nagano',date:'28. Juli 1945',place:'Hachiōji',act:3,layer:'Land: Bahnknoten',pl:'n1k2',terrain:TER_M17,noSea:1,v:62,takeoff:{x:240},
 art:['p51d','shiden'],obj:'Drei Züge, ein Bahnhof. Halt die Mustangs auf, bis sie fahren.',goal:{t:'gleis',need:[1,2,2]},allies:[{k:'shiden',wing:1,inv:1,who:'koji',wenn:'kojiflug'}],
 gleis:{hp:100,schaden:[15,20,25],anlauf:1150,ende:136,kojihp:[60,50,50],frist:[24,17,13],bahnsteig:[184,3660,138],
  zuege:[{n:'Verwundete',art:'wag',wag:3,pts:GL17.sued,lok:3190,start:-40,dauer:20,vmax:84,ab:['ren','Der mit den Verwundeten rollt. Nach Süden. Unter uns durch.']},
   {n:'Kesselwagen',art:'kess',wag:3,pts:GL17.nord,lok:3545,start:-10,dauer:34,ab:['koji','Die Kesselwagen fahren. Wenn die einer trifft, ist der Bahnhof weg.']},
   {n:'Nagano',art:'wag',wag:3,pts:GL17.nagano,lok:3800,start:-20,dauer:36,leute:40,heim:1}],
  sag:{erst:[{wenn:'kojifort',s:'Hier Sakaki. Ich starte auch. Das ist keine Bitte.'},{s:'Hier Sakaki. Ich bin an deinem Flügel. Du musst nichts sagen.'}],
   zweit:'Mustangs! Nicht hinterherfliegen, die sind schneller. Warte, bis sie zu dir kommen!',dritt:'Sie stürzen längs der Gleise, dann treffen sie am meisten. Ein paar Treffer, und sie ziehen hoch.',viert:'Ich habe den Zug hundertmal im Fahrplan angesehen, Ren. Vier Uhr zehn wärst du dort gewesen.',
   ende1:[{wenn:'!kojifort',s:'Ren? Ich lande. Und du nimmst den nächsten Zug. Das ist ein Befehl deines Adjutanten.'},{s:'Ich lande weit weg von dir. Nimm den nächsten Zug, Ren.'}],ende2:'Sag ihr … Nein. Sag ihr nichts von mir.',
   doch:'Ich fliege nicht an deinem Flügel. Ich fliege nur zufällig in dieselbe Richtung.',
   verl:'Einer steht. Bleibt zwei.',aus:'Die Lok! … Sie springen aus den Fenstern. Lauft. Weg von den Gleisen!',
   not1:'Ren. Ich habe zwei hinter mir. Bleib bei dem Zug. Hörst du? Das ist der nach Nagano!',not2:'Bleib da! Ich bin nur der Rottenflieger.',dank:'… Warum bist du gekommen, du Idiot?',weg:'Rechter Arm. Geht noch. Ich bringe sie heim. Dreh dich nicht um.'}},
 wsag:{escort:'Einer stürzt auf die Lok! Ich gehe dazwischen.',dive:'Der ist weg. Lass ihn. Er kommt wieder.',shake:'Einer sitzt mir im Nacken! Ich zieh ihn dir vor die Rohre, Ren!'},
 script:[say(4.5,'funk','Atsugi an alle. Kleine Maschinen über der Sagami-Bucht. Mehr als hundert.'),{t:9.5,fn:'gsag',k:'erst'},say(15,'ren','Zwei Maschinen. Mehr Treibstoff gibt Tokio nicht her. Der Rest ist für die Landung.'),
  ...grp(17.5,'p51',2,130,220,.5),{t:20,fn:'gsag',k:'zweit'},evt(28,'kojida'),BL(30,1,'n',{pkt:[232,2560]}),say(31,'ren','Der Schatten ist vor ihr da. Wo der hinläuft, da muss ich sein.'),...grp(35,'p51',1,350,0,0,{from:'s'}),BL(38,1,'n',{pkt:[220,2990]}),
  evt(42,'v',{v:9}),say(43,'ren','Hachiōji. Drei Züge unter Dampf. Und der Bahnsteig ist voll.'),BL(48,2,'n'),{t:50,fn:'gsag',k:'dritt'},BL(54.5,2,'w'),...grp(58,'p51',1,380,0,0),BL(60,2,'s'),BL(66,2,'n'),say(68,'ren','Wenn die Lok pfeift, werfen sie sich hin. Dann stehen sie wieder auf und stellen sich an.'),
  BL(72,2,'o'),BL(77.5,2,'n'),...grp(80,'p51',2,90,300,.4,{from:'s',dmin:1}),BL(83,2,'s'),{t:86,fn:'gsag',k:'viert'},BL(89,3,'n',{dt:.9}),BL(95,2,'w'),BL(100.5,2,'n',{ziel:2}),...grp(103,'p51',1,240,0,0),BL(106,2,'o',{ziel:2}),BL(111,2,'n',{ziel:2}),BL(116,2,'s',{ziel:2}),BL(121,2,'n',{ziel:2}),evt(122,'kojinot'),BL(126,2,'w',{ziel:2}),BL(131,1,'n',{ziel:2}),
  evt(136,'umkehrzeit'),say(137,'ren','Sie ziehen hoch. Alle auf einmal. … Der Sprit. Sie haben noch das ganze Meer vor sich.'),evt(142,'v',{v:58}),{t:144,fn:'gsag',k:'ende1'},{t:150,fn:'gsag',k:'ende2'},evt(157,'end')],
 objs:[{id:'n1',t:'Der Zug nach Nagano kommt durch',nein:'Der Zug nach Nagano blieb liegen',kind:'gleis'},{id:'n2',t:'Kōji die Mustangs vom Heck geholt',kind:'gleis',hidden:1}],
 note:'Am 28. Juli 1945 griffen gut 140 Mustangs von Iwo Jima Ziele rund um Tokio an, darunter viele Lokomotiven. Japanische Jäger stiegen kaum noch auf. Der Angriff auf den Bahnhof Hachiōji an diesem Tag ist erfunden. In der Nacht zum 2. August brannte die Stadt nach einem Luftangriff nieder. Am 5. August beschossen Mustangs am Yunohana-Tunnel bei Hachiōji den Zug nach Nagano. Mehr als fünfzig Menschen starben.'};
/* Mission 18: von Kisarazu nach Süden, links die Küste von Bōsō, rechts die Bucht von Tokio. Der Umweg nach Süden ist belegt. Weiter draußen eine Insel, dann Wolken, die unter den Maschinen liegen (C.von) */
const TER_M18={type:'coast',pal:'sommer',seed:181,open:0,par:.7,dirt:1,coast:[[0,250],[700,235],[1200,200],[1700,226],[2300,170],[2900,196],[3400,130],[3900,60],[4400,-240],[12000,-240]],
 islands:[{x:380,d:5350,rx:96,ry:130,s:7,h:1.4},{x:150,d:6500,r:40,s:3,h:.8}],
 structs:[{t:'strip',x:172,d:430,w:52,h:820,a:0},hz(98,200,40,28,[96,98,94]),hz(98,250,40,28,[88,90,88]),hz(98,300,40,28,[72,70,66]),{t:'crater',x:214,d:300,r:12},{t:'crater',x:128,d:560,r:13},{t:'road',x1:60,d1:-20,x2:70,d2:1500,w:6},{t:'road',x1:70,d1:1500,x2:40,d2:3300,w:6},
  ...dorf(110,1080,12,181),{t:'pier',x:212,d:1210,w:34,h:5,a:0},...dorf(130,1700,14,182),...dorf(90,2350,12,183),{t:'pier',x:182,d:2320,w:32,h:5,a:.1},...dorf(100,2900,12,184),...dorf(60,3400,9,185)],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 19. August 1945 flogen zwei unbewaffnete, weiß gestrichene G4M mit grünen Kreuzen (Rufzeichen Bataan 1 und 2) von Kisarazu nach Ie Shima. Sie nahmen einen Umweg, weil man Angriffe aus Atsugi fürchtete;
   Täuschungsflugzeuge erwähnen nur einzelne Quellen. Dass sie tatsächlich angegriffen wurden, ist nicht belegt. In Atsugi standen genug flugbereite Maschinen: Am 21. August starteten dort noch gut dreißig Zeros und Suisei der Meuterer nach Saitama.
   Im Spiel darum zwölf Jäger in kleinen Gruppen, wie Leute, die jeder für sich beschlossen haben zu fliegen; Ren ist allein. Amerikanischer Geleitschutz: P-38 und B-25 der 345. Bombergruppe */
const AUF=(t,w,von,o)=>evt(t,'auf',{w,von,...o}),
 M18={id:'m18',after:'m18_nach',before:'m18_vor',name:'Grüne Kreuze',date:'19. August 1945',place:'Kisarazu',act:3,layer:'Meer und Wolken',pl:'a6m5',terrain:TER_M18,v:66,still:1,titel:'ZWÖLF NAMEN',wort:'Übergeben',
 clouds:{seed:18,cover:.64,von:5900,top:[180,179,172],low:[96,108,122]},art:['weiss','p38l','b25','raiden','shiden'],obj:'Bring zwei weiße Maschinen aufs Meer hinaus. Wer sie angreift, gehört zu dir.',goal:{t:'kreuz'},
 allies:[{k:'weiss',x:160,y:545,gk:1},{k:'weiss',x:320,y:610,gk:1}],
 kreuz:{rest:[15,10,9],gnade:[.6,.3,.22],
  leute:{Aoki:{ty:'za',wil:20,h:'Ich habe eine Tochter, Takigawa. … Ich fliege heim.'},Murai:{ty:'za',wil:24,h:'Du bist ein guter Schütze. Du hättest mich haben können.'},Fujita:{ty:'ra',wil:26,h:'Motor läuft heiß. Sagen wir, der Motor läuft heiß.'},
   Ogawa:{ty:'za',wil:20,h:'Mir hat niemand gesagt, dass Sie dabei sind, Herr Oberleutnant.'},Hasebe:{ty:'za',wil:26,hart:1,h:'Dann soll es ein anderer tun.'},Tamura:{ty:'ra',wil:32,hart:1,h:'Verräter! … Verräter. Ach, verdammt.'},Sakuma:{ty:'ra',wil:25,h:'Ich habe nicht einmal gefragt, wer da drin sitzt.'},
   Inoue:{ty:'za',wil:23,h:'Zwei Jahre geflogen, und am Ende auf Weiß schießen. Nein.'},Matsuo:{ty:'za',wil:26,h:'Mein Bruder hätte das hier gern erlebt. Also gut.'},Noguchi:{ty:'ra',wil:34,hart:1,h:'Sag Ōtaka, ich hätte getroffen.'},Asai:{ty:'za',wil:13,h:'Ich wollte gar nicht. Ich wollte nur nicht der Einzige sein, der nicht will.'},Kanda:{ty:'ra',wil:34,hart:1,h:'Und was mache ich jetzt? Kann mir das jemand sagen?'}},
  sag:{weg:'Takigawa? Bist du das? Geh aus dem Weg!',verl:'Nein … Nein. Sie war weiß. Sie hatte nichts, womit sie schießen konnte.',
   tot:{erst:'%. … Das war %. Er saß beim Essen neben mir.',mehr:'%. Noch ein Name.',um:'% hatte schon abgedreht. Er hatte schon abgedreht!'},
   zuck:['Leuchtspur vor meiner Nase. Schon gut. Ich bewege mich nicht.','Ruhig. Nicht die Hand am Hebel. Nur atmen.','Das ging durch den Flügel. Sie meinen es ernst.'],
   us:['Da vorn. Zwei Rümpfe, ein Flugzeug. Lightnings, und dahinter Bomber. Ich sichere die Waffen.','Sie setzen sich neben mich. So nah war noch nie einer, ohne zu schießen.','Er sieht herüber. Er hebt die Hand. Es ist nichts darin.','Weiter darf ich nicht. Der Rest gehört ihnen. … Bringt sie gut hin.'],
   koji:{da:[{wenn:'kojiflug',s:'Hier Sakaki. Diesmal fliege ich nicht an deinem Flügel. Mach Platz, Ren.'},{s:'Hier Sakaki. Nicht neben dir, hast du gesagt. Gut. Dann vor dir. Mach Platz, Ren.'}],ren:'Du bist allein gekommen, Kōji.',
    rede:[['koji','Da drin sitzt einer, der unterschreibt. Und dann war alles umsonst. Shō. Hirano. Kenta. Alle.'],['ren','Es war umsonst. Und es hört trotzdem auf.'],['koji','Geh da weg. Bitte. … Ich kann nicht um dich herum zielen.']],wild:'Ich treffe nicht. Ich treffe sonst immer.',
    schild:[[.6,'koji','… Du würdest da stehen bleiben. Bis der Sprit alle ist.'],[5.6,'ren','Ja.'],[8.6,'koji','Das ist gemein von dir, Ren. Das ist wirklich gemein.']],
    schuss:[[.6,'koji','Du hast geschossen. Auf mich.'],[5.6,'ren','Auf deinen Motor. Du kommst damit heim.'],[10.4,'koji','Du hast immer sauber geschossen. … Heim. Wo soll das sein?']],
    fern:[[.6,'koji','Der Finger will nicht. Der dumme Finger.'],[5.6,'ren','Er hat recht, Kōji.'],[8.6,'koji','Sag nichts. Sag einfach nichts.']]}}},
 script:[say(2.5,'funk','Kisarazu an Weiß Eins, Weiß Zwei. Freier Start. Kurs Süd, bis kein Land mehr zu sehen ist.'),say(8,'ren','Zwei Maschinen, weiß bis über die Fenster. Man sieht sie zwanzig Kilometer weit. Das ist der Sinn.'),AUF(14,['Aoki','Murai'],'n'),say(19.5,'ren','Das sind Zeros. Das sind unsere. Ich kenne die Nummern.'),
  AUF(25,['Fujita','Sakuma'],'n'),say(29,'ren','Kurze Stöße. Wenn einer abdreht, lass ihn ziehen. Dann sofort weg mit der Nase.'),AUF(37,['Ogawa','Hasebe'],'seite'),AUF(49,['Tamura'],'n'),say(61,'ren','Die letzte Landzunge. Dahinter ist nur noch Wasser. Wir steigen.'),
  say(71,'funk','Weiß Eins an Begleitung. Hier hinten redet keiner. Alle sehen aus dem Fenster, auf Ihre eine Zero.'),AUF(78,['Inoue','Matsuo'],'wolke'),say(80,'ren','Aus den Wolken! Unter den Weißen!'),AUF(90,['Asai','Noguchi'],'wolke',{dt:1.6}),AUF(102,['Kanda'],'n'),say(112,'ren','Zwölf. Ich habe mitgezählt. Einer fehlt noch.'),evt(119,'bruder')],
 objs:[{id:'n1',t:'Keiner aus Atsugi fällt',nein:'Es sind Männer aus Atsugi gefallen',kind:'kreuz'}],
 note:'Am 19. August 1945 flogen zwei weiß gestrichene, unbewaffnete Bomber mit grünen Kreuzen die japanischen Unterhändler von Kisarazu nach Ie Shima. Sie nahmen einen Umweg, weil man Angriffe der Luftgruppe 302 fürchtete, die in Atsugi die Kapitulation ablehnte. P-38 und B-25 geleiteten sie ans Ziel. Dass Jäger aus Atsugi sie wirklich angriffen, ist nicht belegt: Rens Flug, der Kampf und alle zwölf Namen sind erfunden.'};
const TER_M19={type:'coast',pal:'sommer',seed:193,open:0,par:.7,dirt:1,coast:[[0,900],[1700,860],[2150,640],[2500,330],[2780,60],[3100,-120],[3600,-260],[40000,-260]],
 islands:[{x:372,d:2790,rx:46,ry:34,s:6,h:1.5}],
 structs:[{t:'strip',x:240,d:430,w:60,h:880,a:0},hz(128,200,42,30,[96,98,94]),hz(128,260,42,30,[72,70,66]),hz(354,240,42,30,[88,90,88]),{t:'crater',x:286,d:300,r:13},{t:'crater',x:186,d:560,r:14},{t:'crater',x:300,d:640,r:12},{t:'wreck',x:336,d:330,w:14,h:22,a:.6},{t:'wreck',x:352,d:360,w:14,h:22,a:-.4},{t:'wreck',x:150,d:350,w:14,h:22,a:1.1},
  {t:'road',x1:70,d1:-20,x2:92,d2:1100,w:6},{t:'road',x1:92,d1:1100,x2:180,d2:2300,w:6},...dorf(120,1130,12,191),...dorf(330,1400,14,192),...dorf(110,1720,12,193),...dorf(300,1900,14,194),...dorf(150,2230,10,195)],defs:[]};
/* Kräfteverhältnis nach der Geschichte: Am 22. August 1945 lag kein einziges amerikanisches Schiff in der Sagami-Bucht. Die Dritte Flotte kreuzte zwischen dem 15. und dem 27. August rund 300 Meilen südöstlich von Honshū
   und lief erst am 27. August ein. Darum ist die Bucht hier leer, das ist der Kern der Mission: keine Flak, keine Hellcats. In Atsugi war die Meuterei der Luftgruppe 302 am 21. August zu Ende; an dem Tag flogen noch gut dreißig Maschinen fort.
   Erfunden sind Kōjis letzter Angriff mit vier Shiden-Kai und seine Deckung aus fünf Zeros; auf Rens Seite fliegen zwei Junge ohne Befehl mit */
const NM=(n,wenn)=>({n,wenn}),
 M19={id:'m19',after:'m19_nach',before:'m19_vor',name:'Letzter Flug',date:'22. August 1945',place:'Sagami-Bucht',act:3,layer:'Meer und Wolken',pl:'a6m5',terrain:TER_M19,v:72,still:1,takeoff:{x:240},titel:'WIR SIND QUITT',wort:'Zurückgekehrt',tint:'rgba(120,58,40,.34)',
 clouds:{seed:23,cover:.6,von:4300,loch:[6100,8700],top:[222,172,142],low:[104,84,102]},art:['shidenb','shiden','zero52'],obj:'Kōji fliegt mit zwei Bomben aufs Meer hinaus. Halte ihn auf. Bring ihn nicht um.',goal:{t:'letzt'},
 allies:[{k:'zero52',x:110,y:640,jagd:1,inv:1},{k:'zero52',x:370,y:640,jagd:1,inv:1,wenn:'m18_asai'}],
 letzt:{wil:[52,66,76],jwil:[13,18,22],fl:[190,235,270],ka:[155,120,98],zeit:84,neben:13,
  leute:[{n:'Kase',dx:-84,dy:44,h:'Fläche getroffen. Bomben sind weg. … Ich glaube, ich bin froh.'},{n:'Hori',dx:84,dy:44,h:'Sakaki, ich drehe um. Es tut mir leid. Nein. Es tut mir nicht leid.'},{n:'Nagai',dx:0,dy:86,h:'Meine Frau hat gestern Bohnen gesetzt. Man setzt doch keine Bohnen, wenn alles vorbei ist.'}],
  /* Wer hier steht, hängt vom Verlauf ab: jeder Verlust der Kampagne, dazu die, die immer fallen */
  namen:[NM('Die nicht geantwortet haben, über Savo','m1_heim>=1&m1_heim<6'),NM('Hirano','hiranotot'),NM('Arai','m7_n1=0'),NM('Arai','m7_n1&m8_n1=0'),NM('Arai','m7_n1&m8_n1&motorschweigen'),NM('Hayase','m7_n1'),NM('Hayase','!m7_n1&m8_n1=0'),NM('Hayase','!m7_n1&m8_n1&motorschweigen'),NM('Shō'),NM('Dein Vater'),NM('Akanes Vater'),NM('Kuri','m13_kuri=0'),NM('Natsume','m13_natsume=0'),NM('Iwase','m13_iwase=0'),NM('Dreitausend auf einem Schiff'),NM('Toda'),NM('Shiina'),NM('Kenta'),NM('Zwei aus Atsugi oder mehr','m18_tot>=2'),NM('Einer aus Atsugi','m18_tot=1'),NM('Die Männer auf dem Deck, mit dem Kaffee')],
  sag:{ono:'Ono hier. Wir haben keinen Befehl, Herr Oberleutnant. Wir fliegen trotzdem mit.',asai:[{wenn:'m18_asaitot',s:'Asai wäre auch gern mitgekommen. Glaube ich.'},{s:'Asai auch. Diesmal will ich. Nur damit Sie es wissen.'}],
   koji0:[{wenn:'m18_weg=schild',s:'Ren. Natürlich. Willst du dich wieder dazwischenstellen? Diesmal ist niemand da, vor den du dich stellen kannst.'},{wenn:'m18_weg=schuss',s:'Ren. Du hast schon einmal auf mich geschossen. Es wird nicht leichter, glaub mir.'},{s:'Ren. Natürlich. Kehr um. Du hast vor drei Tagen schon genug Leute nach Hause gebracht.'}],
   jheim:'Es reicht. Wir begleiten hier nur noch Särge. Ich drehe um.',mwund:'Ich bin getroffen! Der Arm … Ich gehe zurück. Ich gehe zurück.',
   wo:'Ren. … Wo sind die Schiffe?',keine:'Es sind keine da.',nichts:'Da ist nichts. Da ist überhaupt nichts. Nur ein Fischer.',alleum:'Ein Fischerboot, Kōji. Sonst nichts. Er winkt.',jungen:[{wenn:'m18_asaitot',s:'Ono. Bring sie heim. Alle, die umgedreht haben. Das ist ein Befehl.'},{s:'Ono, Asai. Bringt sie heim. Alle, die umgedreht haben. Das ist ein Befehl.'}],
   weiter:'Dann sind sie weiter draußen.',zurueck:'So weit reicht dein Tank nicht. Und zurück schon gar nicht.',nicht:'Zurück habe ich nicht gerechnet.',
   flaeche:'In die Flächen. Nur in die Flächen. Mit zwei Löchern im Tank fliegt er nach Hause.',neben:'Oder ich höre auf zu schießen. Und fliege einfach neben ihm. Wie früher.',was:'Was machst du da? … Ren, was machst du da?',hinter:'Du fliegst noch immer zu lange geradeaus.',sonne:'Die Sonne! Er kommt aus der Sonne!',kabine:'Nicht die Mitte! In der Mitte sitzt er!',halb:'Sauber geschossen. In Atsugi hättest du dafür einen Sake bekommen.',hau:'Hau ab! … Hau doch endlich ab!',geh:'Flieg heim, Ren. Da wartet jemand auf dich. Auf mich wartet ein Kochtopf.',
   dann:{flaeche:[[.8,'koji','Fläche durchlöchert, Bomben weg. … Sauber. Du warst immer der bessere Schütze.'],[6,'ren','Ich war nur der, der länger geübt hat.']],wund:[[.8,'koji','Du hast mich erwischt. Unter der Schulter. Ist nicht schlimm. Ist nur warm.'],[6,'ren','Kōji. … Kōji, das wollte ich nicht.']],
    neben:[[.8,'koji','Du schießt nicht.'],[6,'ren','Nein. Ich fliege nur mit.']],zeit:[[.8,'koji','Genug. Mein Tank reicht noch für hin. Deiner nicht einmal dafür.'],[6,'ren','Dann komme ich noch ein Stück mit.']]},
   komm:[{wenn:'kojiwahr',s:'Komm mit zurück. Sie will dich anschreien. Und dann gibt es Kartoffeln.'},{s:'Komm mit zurück, Kōji. Es ist noch Platz auf der Bank vor dem Tempel.'}],selbst:'Sie sind schwer, weißt du. Ich habe gar nicht gemerkt, wie schwer.',fort:'So viele. Und ich soll der sein, der übrig bleibt? Nein.',
   quitt:'Wir sind nicht alt geworden, Ren. Aber wir sind quitt.',ruf:['Das gilt nicht. Du hast gesagt: alt und grau. Du hast es gesagt!','Kōji. … Kōji, antworte.','Der Zeiger steht auf Rückflug. Ich sehe ihn noch. Einen Punkt. Ich sehe ihn noch.']}},
 script:[say(3.6,'ren','Er ist zehn Minuten vor mir gestartet. Drei fliegen mit ihm. Unter jeder Fläche hängt eine Bombe.'),evt(9,'lsag',{n:'Ono',k:'ono'}),evt(13.6,'lsag',{n:'Asai',k:'asai'}),evt(14,'da'),say(18.6,'ren','Da vorn. Sie sind langsam, mit den Bomben. Sonst hätte ich sie nie eingeholt.'),
  say(23.4,'ren','Flächen, nicht die Mitte. Wer die Bomben verliert, darf umdrehen.'),evt(29,'lsag',{w:'koji',k:'koji0'}),evt(33,'jaeger',{n:2}),evt(47,'jaeger',{n:2,von:'s'}),say(53,'ren','Enoshima. Dahinter kommt die Bucht. Noch ein paar Wolken, dann sieht man sie.'),evt(62,'jaeger',{n:1}),evt(86,'bucht')],
 objs:[{id:'n1',t:'Niemand wird verwundet',nein:'Es gab Verwundete',kind:'letzt'},{id:'n2',t:'Kōjis Begleiter drehen vor der Bucht um',nein:'Sie mussten es erst selbst sehen',kind:'letzt'}],
 note:'Am 22. August 1945 war die Sagami-Bucht leer. Die amerikanische Flotte kreuzte rund 300 Meilen weiter draußen und lief erst am 27. August ein. Am Tag davor war in Atsugi die Meuterei der Luftgruppe 302 zu Ende gegangen, die letzten Piloten waren fortgeflogen. Kōjis Angriff, der Kampf und alle Namen sind erfunden.'};
/* Kräfteverhältnis nach der Geschichte (Wikipedia „Operation I-Go“, „USS Aaron Ward (DD-483)“, Pacific Wrecks zum 7. April 1943): 67 Sturzkampfbomber und 110 Zeros gegen 76 Jäger, meist Wildcats, dazu Corsairs, Lightnings und Airacobras.
   Die Japaner waren also in der Überzahl, verloren aber 21 Maschinen gegen sieben. Gegen drei Uhr nachmittags fielen die Bomben: Der Zerstörer Aaron Ward sank am Abend, die neuseeländische Korvette Moa in Minuten,
   der Tanker Kanawha brannte vor Tulagi, wurde auf Strand gesetzt und ging verloren. Sein Öl brannte auf dem Wasser.
   Im Spiel: sechs D3A mit Namen, Ren und Kōji, zwei Ketten Zeros, die nachrücken, gegen rund fünfzig Jäger in Rotten nacheinander. Zwischenlandung in Buin (Kahili) zum Tanken ist üblich gewesen; Namen und Funksprüche sind erfunden. */
const M1={id:'m1',after:'m1_nach',before:'m1_vor',name:'Brennendes Wasser',date:'7. April 1943',place:'Guadalcanal',act:0,layer:'Meer mit Inseln',pl:'a6m2',terrain:TER_M1,takeoff:{x:240},art:['uso','f4f','cruiser','boat'],
 obj:'Bring die Sturzkampfbomber zu den Schiffen. Halte ihnen die Wildcats vom Leib.',goal:{t:'escort',ally:'val',need:[2,3,3]},
 allies:[{k:'val',x:150,y:470,name:'Nishida',mann:'Oka'},{k:'val',x:240,y:450,name:'Yano',mann:'Sugi'},{k:'val',x:330,y:470,name:'Mori',mann:'Abe',inv:1},{k:'val',x:105,y:560,name:'Tani',mann:'Hoshi'},{k:'val',x:240,y:545,name:'Okada',mann:'Ueda'},{k:'val',x:375,y:560,name:'Miki',mann:'Sano'},
  {k:'zero',x:50,y:390,jagd:1},{k:'zero',x:430,y:390,jagd:1},{k:'zero',wing:1,inv:1,who:'koji'}],
 oel:{flotte:[['uso',318,250,'tanker'],['dd',160,185,'dd'],['pc',424,150,'pc']],reihe:['dd','tanker','pc','tanker','dd','tanker'],takt:5,jagd:[24,32,40],ab:.5,letzt:'Mori',
  sag:{mori1:'Mori, Bomber drei. Schöner Tag, Jäger. Bleibt in der Nähe, ja?',tani:'Tani hier. Hoshi sagt, er sieht hinten nichts. Er sagt, das macht ihm Sorgen.',okada:'Okada an Jäger. Das war knapp. Danke.',
   zahl:['Eins.','Zwei.','Drei. … Ich zähle mit.','Vier.','Fünf.','Sechs. Keiner mehr.'],antwort:['Keiner antwortet.','Einer antwortet. Einer.','Zwei. Zwei Stimmen.','Drei Stimmen. Es waren sechs.','Vier Stimmen. Zwei fehlen.','Fünf Stimmen. Eine fehlt.','Sechs Stimmen. Alle sechs. Kōji, alle sechs!'],
   brand:'Treffer! Das ist ein Tanker, Ren! Sieh dir das an!',andere:'Die nächste Gruppe ist über dem Tanker.',wasser:'Das Wasser brennt. Ich wusste nicht, dass Wasser brennen kann.',leute:'Da unten schwimmen welche, Kōji.',weg:'… Schau nach vorn, Ren. Komm. Schau nach vorn.',
   abe1:'Abe? … Abe, sag etwas. Hinten ist es so still.',abe2:'Abe hat die Augen auf. Er flucht. Er flucht wieder! Danke, Jäger.'}},
 script:[say(4.6,'koji','Buin liegt hinter uns. Getankt, gezählt, gebetet. Da kommen unsere Bomber.'),evt(10,'mann',{n:'Mori',k:'mori1'}),say(15.4,'koji','Zwei Mann in jeder. Ōtaka sagt, man soll sich die Namen nicht merken.'),say(20.2,'ren','Zu spät.'),
  say(24,'funk','Feindjäger, elf Uhr hoch!'),...grp(25,'f4f',2,140,200,.6),...grp(32,'f4f',3,90,150,.4),say(37,'koji','Links! Sie wollen an die Bomber.'),...grp(39,'f4f',3,100,140,.5),
  say(46,'funk','Zweimotorige von oben. Lightnings!'),...grp(48,'p38',2,120,240,.3),evt(52,'mann',{n:'Tani',k:'tani'}),...grp(56,'f4f',4,70,105,.3),evt(60,'jagd',{n:2}),...grp(64,'p38',2,100,280,.4),...grp(66,'f4u',2,160,160,.5),
  say(70,'koji','Savo voraus. Die Insel liegt da wie ein Hut im Wasser.'),...grp(77,'f4f',4,70,110,.35),...grp(84,'f4f',2,60,360,.4,{dmin:1}),evt(88,'mann',{n:'Okada',k:'okada',sonst:1}),...grp(92,'p38',3,90,150,.4),evt(95,'jagd',{n:2}),...grp(100,'f4f',3,100,140,.4),...grp(103,'f4u',2,130,220,.5,{dmin:2}),
  say(112,'funk','Ziel in Sicht. Tanker, Zerstörer, ein Geleitboot.'),evt(112,'ziel'),say(117.4,'koji','Sie stürzen einzeln, und jedem hängt sich eine Wildcat an. Hol sie runter, bevor die Bombe fällt!'),evt(123,'kippen'),...grp(134,'f4f',2,60,360,.5,{dmin:1}),
  evt(176,'sammeln'),say(176.2,'koji','Sammeln über Savo. Zählt durch.'),
  evt(189,'straggler'),evt(189.2,'mann',{n:'Mori',k:'abe1',sonst:1}),...grp(193,'p38',2,120,240,.5,{tg:'strag'}),say(195.5,'koji','Mori fällt zurück. Bleib bei ihm, Ren. Ich decke von oben.'),...grp(200,'f4f',2,90,300,.5,{tg:'strag'}),...grp(206,'p38',2,140,200,.4,{from:'s',tg:'strag'}),...grp(210,'f4f',2,70,340,.4,{tg:'strag',dmin:1}),
  evt(208,'abend'),evt(219,'mann',{n:'Mori',k:'abe2',sonst:1}),say(225,'koji','Sag mal. Welche Farbe ist das da vorn? Du musst ihr doch etwas schreiben.'),say(230.4,'ren','Rot. Und ganz unten am Rand grün. Das glaubt sie mir nie.'),say(235.8,'koji','Dann schreib, ich hätte es auch gesehen. Zwei Zeugen, Ren.'),evt(242,'end')],
 objs:[{id:'n1',t:'Bring den angeschossenen Bomber heim',kind:'protect',hidden:1}],
 note:'Am 7. April 1943 griffen 67 Sturzkampfbomber und 110 Zeros die Schiffe vor Guadalcanal und Tulagi an, 76 alliierte Jäger stiegen auf. Verloren gingen der Zerstörer Aaron Ward, die Korvette Moa und der brennende Tanker Kanawha. Japan verlor 21 Maschinen, die Alliierten sieben. Tokio meldete weit größere Erfolge. Die sechs Besatzungen sind erfunden.'};
/* Kräfteverhältnis nach der Geschichte (Wikipedia „Operation Vengeance“, Naval History and Heritage Command H-Gram 018, National WWII Museum): 16 P-38, vier davon als Jäger auf die Bomber, zwölf als Deckung darüber,
   gegen zwei G4M und sechs Zeros der 204. Gruppe. Abfangpunkt 09:34 Ortszeit, 07:34 nach Tokioter Zeit, eine Minute früher als berechnet. Die erste G4M stürzte in den Dschungel, die zweite ging vor Moila Point aufs Wasser,
   drei Männer überlebten. Die Amerikaner verloren eine P-38, von den Zeros fiel keine. Darum sind es im Spiel nie mehr als 16, und die sechs Zeros kommen heim.
   Erfunden: Ren und Kōji über dem Verband, der Warnschuss und die Angriffe auf das Wrack. Reale Personen sprechen nicht. */
const M2={id:'m2',after:'m2_nach',before:'m2_vor',name:'Der Admiral',date:'18. April 1943',place:'Bougainville',act:0,layer:'Land: Dschungel und Küste',pl:'a6m2',terrain:TER_M2,noSea:1,art:['p38'],
 obj:'Hohe Deckung für die Maschinen des Oberbefehlshabers. Komm zurück.',goal:{t:'survive'},jg:{acc:.35},
 allies:[{k:'betty',x:200,y:500,inv:1},{k:'betty',x:310,y:575,inv:1},{k:'zero',x:120,y:400,inv:1,jagd:1},{k:'zero',x:165,y:430,inv:1,jagd:1},{k:'zero',x:75,y:430,inv:1,jagd:1},
  {k:'zero',x:360,y:440,inv:1,jagd:1},{k:'zero',x:405,y:470,inv:1,jagd:1},{k:'zero',x:315,y:470,inv:1,jagd:1},{k:'zero',wing:1,inv:1,who:'koji'}],
 adm:{uhr:[7,27,10],lauf:10,pool:16,warn:9,wrack:[4,3,3],paesse:10,vorrat:8,sag:{
  glanz:['ren','Da unten links. Über den Bäumen. Etwas glänzt.'],warn:['koji','Sie haben dich gehört! Die Sechs drehen um!'],stumm:['ren','Ich habe es gesehen. Ich habe es gesehen und nichts getan.'],
  drei:['ren','Da treibt ein Flügel. Und Köpfe. Eins, zwei … drei. Drei leben.'],zurueck:['koji','Lightnings, sie kommen noch einmal! Sie wollen das Wrack!'],ab:['koji','Sie drehen ab. Sie haben vierhundert Meilen vor sich.'],
  spaet:['ren','Die drei sind am Riff. Einer zieht den anderen.'],uhr:['koji','Wie spät ist es, Ren?'],antwort:'# Uhr. … Um acht wäre er gelandet. Auf die Minute.'}},
 script:[say(4,'koji','Dschungel, so weit man sieht. Da unten will keiner runter.'),say(9.4,'ren','Um acht landet er auf Ballale. Nicht eine Minute nach acht.'),say(15,'koji','Die Sechs da unten haben die Funkgeräte ausgebaut. Zu schwer, sagen sie. Die hören uns nicht.'),
  say(23,'funk','Buin in Sicht. Die Bomber gehen tiefer.'),evt(23,'alt',{k:'betty',gs:.76}),evt(32,'glanz'),
  evt(41,'ambush'),say(41.2,'koji','Lightnings! Von hinten unten!'),evt(42,'licht',{n:2,from:'s',ta:0,x:170,dx:60}),evt(43,'licht',{n:2,from:'s',ta:1,x:290,dx:60}),evt(42,'obj',{id:'n1'}),evt(45,'licht',{n:2,x:70,dx:340}),
  evt(48,'doom',{a:0}),say(49.4,'koji','Die Maschine des Admirals brennt!'),evt(51,'licht',{n:2,x:130,dx:220}),evt(56,'crash',{a:0}),say(57.6,'ren','Sie ist in den Bäumen. Man sieht nur den Rauch.'),
  evt(60,'doom',{a:1}),evt(62,'licht',{n:3,x:90,dx:150}),say(65,'funk','Die zweite Maschine geht aufs Wasser. Vor Moila Point.'),evt(71,'wasser',{a:1}),evt(74,'licht',{n:2,from:'s',x:140,dx:200}),evt(78,'jagdheim'),say(78,'koji','Die Sechs drehen ab nach Buin. Sie haben nichts mehr zu begleiten.'),evt(79,'kreisen')],
 objs:[{id:'n1',t:'Schieß eine Lightning ab',kind:'kills',ty:'p38v',n:1,hidden:1},{id:'n2',t:'Halte die Lightnings vom Wrack fern',kind:'adm',hidden:1}],
 note:'Am 18. April 1943 fingen 16 P-38 die beiden G4M über Bougainville ab, um 07:34 Uhr Tokioter Zeit. Der Funkspruch mit dem Flugplan war entschlüsselt. Admiral Yamamoto starb im Dschungel, drei Männer überlebten die Notwasserung der zweiten Maschine. Eine P-38 ging verloren. Rens Flug, der Warnschuss und die Angriffe auf das Wrack sind erfunden.'};
/* Kräfteverhältnis nach der Geschichte (Offizielle Geschichte der neuseeländischen Luftwaffe, Wikipedia „Operation SE“): 77 Zeros der 204., 251. und 582. Gruppe gegen rund neunzig alliierte Jäger, Wildcats, Corsairs,
   Lightnings und Warhawks, zwischen halb elf und elf Uhr. Beide Seiten waren also fast gleich stark, aber 25 Zeros kamen nicht zurück, die Alliierten verloren sechs Maschinen.
   Im Spiel: vier Zeros neben Ren und Kōji, viermal rücken Ketten nach, gegen gut vierzig Jäger; am Ende sind die eigenen weg. Motortreffer, Rückflug und Notwasserung sind erfunden. */
const MI3={id:'m3',after:'m3_nach',before:'m3_vor',name:'Die Rechnung',date:'12. Juni 1943',place:'Russell-Inseln',act:0,layer:'Meer mit Inseln',pl:'a6m2',terrain:TER_M3,
 obj:'Jagdvorstoß über den Russell-Inseln. Bring Kōji nach Hause.',goal:{t:'protect',who:'koji'},
 allies:[{k:'zero',wing:1,inv:1,who:'koji'},{k:'zero',x:90,y:430,jagd:1},{k:'zero',x:150,y:470,jagd:1},{k:'zero',x:330,y:470,jagd:1},{k:'zero',x:390,y:430,jagd:1}],
 flaeche:{zeit:62,sinkt:[.022,.032,.042],aus:[15,27,38,47,55],
  reden:[[1.2,'koji','Motor auf halbe Kraft. Häng dich an meine Fläche.'],[6.4,'koji','Näher, Ren. Ich will deinen Reiher sehen.'],[11.6,'ren','Das Öl ist auf der Scheibe. Ich sehe nur dich.'],[17,'koji','Mehr musst du nicht sehen. Zähl irgendwas. Nicht die Minuten.'],[22,'ren','Was denn?'],
   [25,'koji','Kartoffeln. Eine Woche Küchendienst an der Fliegerschule. Wegen dir.'],[31,'ren','Vierhundertzwölf. Es waren vierhundertzwölf.'],[36,'koji','Vierhundertdreizehn. Eine hast du nach dem Koch geworfen.'],
   [42,'ren','Flieg vor, Kōji. Dein Tank reicht nicht für zwei.'],[47.4,'koji','Halt den Mund und halt die Fläche.'],[53,'ren','… vierhundertvierzehn.']],
  ruf:['Ren! Zurück an die Fläche! Zurück zu mir!','Nicht einschlafen! Wo bist du?','Hoch mit der Nase! Komm, komm, komm!'],sag:{bahn:'Buin. Ich sehe die Bahn. Fahrwerk raus, Ren.',ren:'Kōji. … Es waren wirklich vierhundertzwölf.'}},
 script:[say(3,'koji','Russell-Inseln voraus. Sie wissen längst, dass wir kommen.'),say(7.6,'ren','Siebzig von uns. Und keiner hat einen Bomber dabei.'),...grp(11,'f4u',2,150,180,.5),...grp(15,'f4f',4,70,110,.4),evt(18,'jagd',{n:2}),
  say(20,'koji','Corsairs! Die sind schneller als wir. Nicht geradeaus fliegen!'),...grp(22,'p38',2,120,240,.3),...grp(27,'f4u',4,70,110,.4),evt(32,'jagd',{n:3}),...grp(35,'f4f',3,90,150,.4),...grp(38,'f4u',2,160,160,.5,{dmin:1}),
  say(41,'koji','So viele. Ich zähle nicht mehr, Ren.'),...grp(44,'p38',3,90,150,.4),...grp(50,'f4u',2,120,240,.4),evt(52,'jagd',{n:3}),...grp(54,'f4f',4,70,110,.35),evt(58,'objend',{id:'n1'}),evt(58,'engine'),say(58,'ren','Öldruck fällt … Der Motor zieht eine Fahne.'),
  say(61,'koji','Ich hab dich, Ren. Bleib hinter mir!'),evt(61,'expose',{who:'koji'}),
  {t:64,ty:'f4u',x:140,o:{ta:0}},{t:64.5,ty:'f4u',x:340,o:{ta:0}},...grp(72,'f4u',2,120,240,.5,{from:'s'}),evt(76,'jagd',{n:2}),...grp(80,'f4f',3,100,140,.4),
  {t:88,ty:'f4u',x:200,o:{ta:0}},{t:88.4,ty:'f4u',x:280,o:{ta:0}},...grp(89,'f4u',1,90,0,0,{dmin:1}),...grp(96,'p38',2,140,200,.4,{from:'s'}),
  {t:104,ty:'f4u',x:160,o:{ta:0}},{t:104.5,ty:'f4u',x:320,o:{ta:0}},...grp(106,'f4u',2,60,360,.4,{dmin:2}),
  say(112,'koji','Sie lassen ab. Halt durch, Ren. Noch eine Stunde bis Buin.'),evt(117,'anflaeche')],
 objs:[{id:'n1',t:'Schieß vier Corsairs ab',kind:'kills',ty:'f4u',n:4},{id:'n2',t:'Halte den Platz an Kōjis Fläche',kind:'fl',hidden:1}],
 note:'Am 12. Juni 1943 trafen 77 Zeros nordwestlich und östlich der Russell-Inseln auf rund neunzig alliierte Jäger. 25 japanische Maschinen gingen verloren, die Alliierten verloren sechs. Es war ein Vorstoß ohne Bomber, nur um die Gegner in die Luft zu locken. Rens Motortreffer und der Rückflug an Kōjis Fläche sind erfunden.'};
const LEVELS=[
M1,
M2,
MI3, // M3 heißt schon das Verzeichnis der 3D-Bilder

M4(0),M4(1),M5(0),M5(1),M6(0),M6(1),M7,M8(0),M8(1),M9,M10,M11,M12,M13,M14,M15,M16,M17,M18,M19];

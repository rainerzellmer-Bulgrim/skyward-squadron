/* ===== KENTAS STIMME (Mission 16): ein Schulflugzeug bei Mond, und ein Junge, der redet =====
   Level.stimme = { v: Reisetempo, reich: Hörweite in Pixeln, cps: Zeichen je Sekunde, warte: Zeit über der Insel, insel: [x, d], lampen: [x links, x rechts, d von, d bis, Zahl], kiyo: [x, d],
     sag: Funksprüche, saetze: [{ id, s: was Kenta sagt (Text oder Liste mit wenn), kurz: Zeile für die letzte Tafel, ren: Antwort, pau: Pause danach, runde: 1 = hier liegt Kikai }], schluss: [zwei Sätze vor den Lichtern] }.
   Hörweite: Je näher Ren an Kenta bleibt, desto klarer kommt er an. Mit dem Abstand fallen Buchstaben aus; jeder wird in dem Augenblick entschieden, in dem er gesprochen wird, und nichts wird wiederholt.
   Ein Satz gilt als gehört, wenn mindestens 70 % der Buchstaben ankamen. Nachtjäger zerschießen Kentas Funkgerät (KE.funk), abstürzen lassen sie ihn nicht: Die Geschichte steht fest, nicht aber, was von ihm bleibt.
   Unter einem Wolkenschatten (KE.feld) finden die Jäger ihn nicht. Kenta fliegt Ren nach, langsam; so führt man ihn hinein.
   KE.ph: 0 Flug, 1 Lichter voraus (Rens Waffen schweigen, der Empfang ist klar), 2 Rauschen (Ren muss selbst umkehren), 3 Heimweg, schwarz. Der Absturz wird nicht gezeigt.
   Werte für die Geschichte: <id>_worte = Zahl der gehörten Sätze, <id>_<satz> = 1 oder 0 je Satz, <id>_kreis = 1, wenn er die Runde über Kikai mitflog, Nebenziel n1 (mindestens need Sätze).
   Ereignisse: mondfeld */
let KE=null;const KEOK=.7;
const keWahl=s=>Array.isArray(s)?(s.find(z=>mCond(z.wenn))||{}).s:s; // Fassung nach Stand der Geschichte
const keInit=L=>{KE=L.stimme?{L:L.stimme,ph:0,t:0,q:1,funk:1,treff:0,i:0,pau:4.6,rede:null,erg:{},feld:[],kr:null,kreis:0,rt:0,hq:0,halt:0,sw:0,zeilen:null,y0:0,dy:35,dz:.7,s:{},li:[],nacht:0}:null;if(KE)V=16};
const keK=()=>al.find(a=>a.ke&&a.st==='fly');
const keZahl=()=>KE.L.saetze.filter(z=>z.id&&!z.runde&&KE.erg[z.id]>=KEOK).length;
const keAlle=()=>KE.L.saetze.filter(z=>z.id&&!z.runde).length;
const keDunkel=o=>KE.feld.some(s=>((o.x-s.x)/s.r)**2+((o.y-s.y)/(s.r*.8))**2<.85);
const keBuch=c=>/[\p{L}\d]/u.test(c);
/* Empfang 0..1 aus dem Abstand; ein zerschossenes Gerät trägt nicht mehr so weit */
function keEmpf(){const a=keK();if(!a||P.dead>0)return 0;if(KE.ph===1)return 1;const r=KE.L.reich*KE.funk,d=Math.hypot(P.x-a.x,P.y-a.y);return cl2(1-(d-r)/(r*1.05),0,1)}
/* Treffer: die Zelle hält, das Funkgerät nicht */
function keTreffer(a){KE.treff++;KE.funk=Math.max(.5,KE.funk-.035);KE.q=Math.min(KE.q,.25);if(!KE.s.tr){KE.s.tr=1;tx.push({x:cl2(a.x,110,W-110),y:a.y-30,s:'Kentas Funkgerät getroffen',c:'#c45a4c',life:2.2})}}
/* ---- Sprechen ---- */
function keSprich(z,s,cps){KE.rede={z,s,cps:cps||KE.L.cps,n:0,m:[],gut:0,ges:0,ende:0,zl:null};snd('rOn',{v:.8})}
function upRede(dt){const R0=KE.rede;if(!R0)return;if(R0.n<R0.s.length){const v=Math.min(R0.s.length,R0.n+R0.cps*dt);for(let i=Math.floor(R0.n);i<Math.floor(v);i++){const c=R0.s[i],b=keBuch(c);if(!b){R0.m[i]=c;continue}R0.ges++;const da=KE.q>.93||R()<KE.q;R0.m[i]=da?c:'·';if(da)R0.gut++}
  R0.n=v>=R0.s.length-.001?R0.s.length:v;return}
 if(!R0.ende){const z=R0.z,f=R0.ges?R0.gut/R0.ges:1;if(z&&z.id)KE.erg[z.id]=f;if(z&&z.ton&&f>=.35)snd(z.ton,{v:f,x:(keK()||P).x});if(z&&z.runde)KE.kreis=1}
 R0.ende+=dt;const z=R0.z;if(z&&z.ren!==undefined&&!R0.antw&&R0.ende>1.5){R0.antw=1;const f=KE.erg[z.id]??1;if(f>=KEOK){if(z.ren)radio('ren',z.ren)}else{const w=KE.L.sag.weg;radio('ren',w[(KE.s.w=(KE.s.w||0)+1)%w.length])}}
 if(R0.ende>3.4){KE.rede=null;snd('rOff',{v:.7})}}
/* ---- Kenta am Steuer: brav, langsam, immer Ren nach ---- */
function upKenta(a,dt){const I=KE;if(!a.da){a.da=1;a.x=240;a.y=430}const ox=a.x;if(a.t<4)a.gs=.6+.4*cl2((a.t-.3)/3.2,0,1)**1.5;
 if(I.ph===1){const q=I.t1;a.y+=(cl2(400-q*24,150,430)-a.y)*Math.min(1,dt*.9);a.x+=cl2(240+Math.sin(q*.5)*30-a.x,-38*dt,38*dt)}
 else if(I.kr&&I.kr.st==='ja'){const K=I.kr,w=K.z*.62-Math.PI/2,tx=K.x+Math.cos(w)*92,ty=K.y+Math.sin(w)*92,d=Math.hypot(tx-a.x,ty-a.y),v=Math.min(d,95*dt),oy=a.y;if(d>0){a.x+=(tx-a.x)/d*v;a.y+=(ty-a.y)/d*v}if(dt>0&&Math.hypot(a.x-ox,a.y-oy)>.05){const h=Math.atan2(a.y-oy,a.x-ox)-Math.PI/2-a.rot;a.rot+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,dt*3)}return}
 else{const nah=I.q>.3&&P.dead<=0,s=P.x<a.x?1:-1,zx=nah?(Math.abs(P.x-a.x)<58&&Math.abs(P.y-a.y)<90?P.x+s*58:Math.abs(P.x-a.x)<46?a.x:P.x):240+Math.sin(lt*.13)*70,zy=a.t<3?430:404+Math.sin(lt*.5+a.ph)*14;a.x+=cl2(cl2(zx,50,W-50)-a.x,-46*dt,46*dt);a.y+=cl2(zy-a.y,-60*dt,60*dt)}
 a.y+=Math.sin(lt*1.3+a.ph)*4*dt;const vx=(a.x-ox)/Math.max(dt,.001);a.vq=(a.vq||0)+(vx-(a.vq||0))*Math.min(1,dt*4);const h=Math.PI+cl2(a.vq*.005,-.3,.3)-a.rot;a.rot+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,dt*3);
 a.deckg=keDunkel(a);if(I.funk<.8&&R()<dt*(1-I.funk)*22)fx.push({x:a.x+rr(-3,3),y:a.y+10,vx:rr(-5,5),vy:70,life:1.3,m:1.3,r:rr(5,9),k:1})}
/* Kikai: im Kreis bleiben heißt bitten. Er landet nicht, aber er fliegt eine Runde mit */
function upRunde(dt){const K=KE.kr,I=KE.L.insel;if(!K)return;K.x=I[0];K.y=H+TER.D-I[1];K.t+=dt;
 if(K.st==='offen'){if(K.y>150)VT=9;if(K.y>60){if(!K.da){K.da=1;K.t=0;radio('ren',KE.L.sag.kikai)}const nah=Math.hypot(P.x-K.x,P.y-K.y)<54;K.q=cl2(K.q+(nah?dt/2.2:-dt*.5),0,1);
   if(K.q>=1){K.st='ja';K.z=0;P.rock=.7;snd('wisch',{x:P.x});const z=KE.L.saetze.find(z=>z.runde);keSprich(z,keWahl(z.s));script=script.map((s,i)=>i<si?s:{...s,t:s.t+KE.L.dauer})}
   else if(K.t>KE.L.warte){K.st='nein';VT=KE.L.v}}}
 else if(K.st==='ja'){K.z+=dt;VT=7;if(K.z>KE.L.dauer&&!KE.rede){K.st='fertig';VT=KE.L.v}}
 if(K.y>H+XB+260)KE.kr=null}
/* ---- Ein Schritt ---- */
function upStimme(dt){if(!KE||st!=='play')return;const I=KE;I.t+=dt;for(const s of I.feld)s.y+=V*.8*dt;I.feld=I.feld.filter(s=>s.y<H+XB+s.r);
 I.q+=(keEmpf()-I.q)*Math.min(1,dt*6);if(P.dead>0){I.rede=null;return}
 if(I.feld.length)for(const e of en)if(e.d.ai==='ftr'&&(e.st==='warn'||e.st==='run')){const T0=ftrT(e);if(T0&&T0.deckg){setSt(e,'ext');e.tgO=null;e.tg=null}}
 P.deckg=I.feld.length>0&&keDunkel(P);if(I.ph<2)upRede(dt);upRunde(dt);
 if(I.ph===0){if(I.rede||I.kr&&(I.kr.st==='offen'||I.kr.st==='ja'))return;if((I.pau-=dt)>0)return;const z=I.L.saetze[I.i++];if(!z){keLichter();return}I.pau=z.pau??3.6;
  if(z.runde){I.kr={st:'offen',q:0,t:0,z:0,x:0,y:-999};return}keSprich(z,keWahl(z.s));return}
 P.inv=Math.max(P.inv,2);P.halt=1;P.cf=0;const a=keK(),bei=(k,z,u,f)=>{if(u>z&&!I.s[k]){I.s[k]=1;f()}};
 if(I.ph===1){const q=I.t1+=dt;bei('l1',1.6,q,()=>keSprich(null,I.L.schluss[0]));bei('l2',9.4,q,()=>keSprich(null,I.L.schluss[1],8.5));
  if(q>3&&q<11&&(I.fk=(I.fk||0)-dt)<=0){I.fk=rr(.5,1.1);flakBurst({x:rr(60,420),y:rr(-XT*.6,130),fr:rr(16,24),d:0})}
  if(q>12.2){I.ph=2;I.rt=0;I.rede=null;flash=.42;if(a){a.st='gone';a.lost=1}eb=[];RAD=null;for(const e of en)if(e.halt!=null)e.halt=-XT-360;snd('rOff',{v:.4});vib(40);VT=34}return}
 if(I.ph===2){const r=I.rt+=dt;I.nacht=Math.min(1,I.nacht+dt*.5);const S1=I.L.sag;bei('r1',4.2,r,()=>radio('ren',S1.ruf[0]));bei('r2',10.5,r,()=>radio('ren',S1.ruf[1]));bei('r3',18,r,()=>radio('ren',S1.ruf[2]));
  if(r>6){I.halt=cl2(I.halt+(P.ty>H-72?dt/1.2:-dt*1.4),0,1);if(I.halt>=1||r>27){I.ph=3;I.hq=0;RAD=null;P.rock=.4;snd('wisch',{x:P.x})}}return}
 const q=I.hq+=dt;I.sw=Math.min(1,q/1.6);I.kq=q;if(q>2&&!I.zeilen){en=[];eb=[];pb=[];RAD=null;I.zeilen=keTafel();I.y0=405-(I.zeilen.length-1)*I.dy/2;I.fs=17}if(I.zeilen&&q>2.6+I.zeilen.length*I.dz+4.6)endMission(1)}
/* Lichter voraus: die Vorposten. Ab hier entscheidet niemand mehr etwas */
function keLichter(){const I=KE;I.ph=1;I.t1=0;I.kr=null;eb=[];pb=[];VT=26;for(const e of en){if(e.d.ai==='ftr')leave(e);e.fc=1e9}script=[];si=0;for(const[k,x,h]of I.L.schiffe){const d=EN[k];en.push({ty:k,d,x,x0:x,y:-XT-d.wl-30,hp:999,mhp:999,armored:1,halt:h,t:0,fc:1e9,ph:0,hit:0,rot:0,ta:Math.PI/2,dir:1,gs:1})}}
/* Die Tafel: was Ren aufschreiben kann. Was im Rauschen blieb, bleibt eine Zeile aus Punkten */
const kePunkt=s=>s.replace(/[\p{L}\d]+/gu,w=>'·'.repeat(Math.min(5,w.length)));
function keTafel(){const L=KE.L;return['Für Mitsu:',...L.saetze.filter(z=>z.id&&(!z.runde||KE.kreis)).map(z=>KE.erg[z.id]>=KEOK?z.kurz:kePunkt(z.kurz)),L.schluss[1]]}
/* Ausgang; vor der Abrechnung der Nebenziele aufrufen */
function keEnde(){const b=LEVELS[lvl].base||LEVELS[lvl].id,n=keZahl(),f={[b+'_worte']:n,[b+'_kreis']:KE.kreis};for(const z of KE.L.saetze)if(z.id&&!z.runde)f[b+'_'+z.id]=KE.erg[z.id]>=KEOK?1:0;objSet('n1',n>=KE.L.need?'ok':'fail');return f}
const keRows=()=>[['Gestartet','zwei'],['Verstanden',keZahl()+' von '+keAlle()+' Sätzen'],['Runde über Kikai',KE.kreis?'eine':'keine'],['Treffer in Kentas Maschine',KE.treff],['Letzter Satz','nicht zu Ende'],['Zurückgekehrt','du']];
Object.assign(MEV,{mondfeld(o){if(KE)for(const[x,r,dy]of o.s)KE.feld.push({x,y:-XT-r-(dy||0),r,p:R()*6})}});
/* ---- Zeichnen ---- */
/* Mondglanz auf dem Wasser: der Fleck steht, die Wellen ziehen hindurch */
const KEG=new Map();
function keGlanz(){const D=TER.D,n0=Math.floor((D-XB)/8),n1=Math.floor((D+H+XT)/8);if(KEG.lv!==TER.lv){KEG.clear();KEG.lv=TER.lv}if(KEG.size>400)for(const k of[...KEG.keys()])if(k<n0-2||k>n1+2)KEG.delete(k);
 g.fillStyle='#c3d2dc';for(let n=n0;n<=n1;n++){let z=KEG.get(n);if(!z){z=[];for(let i=0;i<9;i++){const x=240+(hsh(n,i,61)+hsh(n,i,62)-1)*230;if(landAt(x,n*8)<-.3)z.push([x,hsh(n,i,63)*TAU,3+hsh(n,i,64)*9])}KEG.set(n,z)}
  const y=H+D-n*8,vy=(y-60)/360,k=Math.exp(-vy*vy);if(k<.04)continue;for(const[x,p,l]of z){const dx=(x-250)/(70+60*k),a=k*Math.exp(-dx*dx)*(.5+.5*Math.sin(lt*3.1+p*3))*.95;if(a<.05)continue;g.globalAlpha=a;g.fillRect(x-l/2,y,l,1.5)}}g.globalAlpha=1}
function keLicht(x,y,r,a,s){g.globalAlpha=a;g.drawImage(s||S.fl,x-r,y-r,r*2,r*2)}
/* auf Bodenhöhe: Mondglanz, die abgeblendeten Lampen der Piste, Kiyo mit der Laterne */
function drawStimmeU(){if(!KE)return;const L=KE.L;keGlanz();if(TER.D<1500){g.globalCompositeOperation='lighter';const[xl,xr,d0,d1,n]=L.lampen;for(let i=0;i<n;i++){const y=H+TER.D-(d0+(d1-d0)*i/(n-1));if(y<-XT-20||y>H+XB+20)continue;for(const x of[xl,xr]){keLicht(x,y,13,.34);g.globalAlpha=.9;g.fillStyle='#e7c48a';g.fillRect(x-1,y-1,2,2)}}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const x=L.kiyo[0],y=H+TER.D-L.kiyo[1];if(y<H+XB+30&&y>-XT-30){const w=Math.sin(lt*3.4),X=x-9-w*4,Y=y-4+Math.abs(w)*2;g.fillStyle='rgba(4,6,10,.5)';g.beginPath();g.ellipse(x+4,y+4,7,4.4,.4,0,TAU);g.fill();g.fillStyle='#27303f';g.beginPath();g.ellipse(x,y,5.6,3.8,0,0,TAU);g.fill();g.fillStyle='#b9b4a6';g.fillRect(x-2.8,y-.3,5.6,1.9);g.fillStyle='#121216';g.beginPath();g.arc(x,y-.7,2.7,0,TAU);g.fill();g.strokeStyle='#a88a70';g.lineWidth=1.8;g.beginPath();g.moveTo(x-3,y-1);g.lineTo(X,Y);g.stroke();
   g.globalCompositeOperation='lighter';keLicht(X,Y,26,.75);g.globalAlpha=1;g.fillStyle='#ffdca0';g.beginPath();g.arc(X,Y,2.4,0,TAU);g.fill();g.globalCompositeOperation='source-over'}}}
/* Wolkenschatten: viele weiche Fetzen, damit er keine Scheibe ist */
function keFeldBild(v){const c=document.createElement('canvas');c.width=360;c.height=302;const x=c.getContext('2d');for(let i=0;i<110;i++){const a=hsh(i,1,35+v)*TAU,q=Math.sqrt(hsh(i,2,35+v)),X=180+Math.cos(a)*q*116*(.75+.5*hsh(i>>3,3,v+4)),Y=151+Math.sin(a)*q*86*(.7+.6*hsh(i>>3,4,v+4)),r=24+hsh(i,5,v+4)*34*(1.2-q*.6),G=x.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(3,6,14,.185)');G.addColorStop(1,'rgba(3,6,14,0)');x.fillStyle=G;x.fillRect(X-r,Y-r,2*r,2*r)}return c}
/* über den Flugzeugen, unter den Geschossen: die Nacht, die Schatten, was leuchtet */
function drawStimmeM(){if(!KE)return;const I=KE;full(`rgba(8,14,28,${.27+.3*I.nacht})`);for(const s of I.feld){const b=S.keFeld||(S.keFeld=[0,1].map(keFeldBild)),z=s.r*3.4;g.save();g.translate(s.x,s.y);g.scale(s.p>3?-1:1,1);g.drawImage(b[s.p*10&1],-z/2,-z*.42,z,z*.84);g.restore()}
 g.globalCompositeOperation='lighter';const fl=.8+.2*Math.sin(lt*31);for(const e of en)if(e.d.ai==='ftr'&&e.st!=='out'){const c=Math.cos(e.hd||0),s=Math.sin(e.hd||0);for(const q of[-1,1])keLicht(e.x+c*9-s*5*q,e.y+s*9+c*5*q,6*(e.gs||1),.6*fl)}
 const a=keK();if(a){const c=Math.cos(a.rot),s=Math.sin(a.rot);for(const q of[-1,1])keLicht(a.x-s*12+c*4*q,a.y+c*12+s*4*q,6*a.gs,.75*fl)}if(P.dead<=0)for(const q of[-6,6])keLicht(P.x+q,P.y-15,6,.6*fl);
 if(I.ph===1){const q=I.t1,z=en.filter(e=>e.halt!=null&&e.t>2.2);z.forEach((e,i)=>{const m=a?Math.atan2(a.y-e.y,a.x-e.x):1.57,f=1.57+Math.sin(q*(.5+i*.13)+i*2.1)*.62,k=cl2((q-10.6-i*.2)/.8,0,1),w=f+(m-f)*k*k*(3-2*k),A=Math.min(1,(e.t-2.2)*2),l=760;g.save();g.translate(e.x,e.y);g.rotate(w);const G=g.createLinearGradient(0,0,l,0);G.addColorStop(0,`rgba(196,212,222,${.42*A})`);G.addColorStop(.5,`rgba(176,196,212,${.2*A})`);G.addColorStop(1,'rgba(170,190,210,0)');g.fillStyle=G;for(const[w0,b]of[[2,44],[1.4,33],[1,20]]){g.globalAlpha=.42;g.beginPath();g.moveTo(0,-w0);g.lineTo(l,-b);g.lineTo(l,b);g.lineTo(0,w0);g.closePath();g.fill()}g.globalAlpha=1;g.restore();keLicht(e.x,e.y,20,.8*A)});
  if(a&&q>11){const k=cl2((q-11)/1.2,0,1);g.globalAlpha=1;const G=g.createRadialGradient(a.x,a.y,0,a.x,a.y,40+150*k*k);G.addColorStop(0,`rgba(230,238,242,${.85*k})`);G.addColorStop(1,'rgba(200,216,226,0)');g.fillStyle=G;g.fillRect(a.x-200,a.y-200,400,400)}}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* über allem: Hörweite, der Kreis über Kikai, der Hinweis zur Umkehr */
function drawStimmeO(){if(!KE)return;const I=KE,a=keK();if(a&&!I.ph&&I.t>3.4){const r=I.L.reich*I.funk,k=I.t<16?.5:.22;g.strokeStyle=`rgba(206,212,208,${k+(I.q<.93?.22:0)})`;g.lineWidth=1.3;g.setLineDash([3,9]);g.lineDashOffset=-lt*6;g.beginPath();g.arc(a.x,a.y,r,0,TAU);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
  if(I.t<14){g.globalAlpha=Math.min(1,I.t-3.4,14-I.t);T('Bleib in Hörweite. Sonst reißt der Funk ab.',240,a.y+r+22,14,'#d6cdb8','center');g.globalAlpha=1}}
 const K=I.kr;if(K&&K.st==='offen'&&K.y>-XT-60){g.strokeStyle='rgba(214,205,184,.85)';g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();g.arc(K.x,K.y,50,0,TAU);g.stroke();g.setLineDash([]);if(K.q>0){g.lineWidth=4.5;g.strokeStyle='#c9a56a';g.beginPath();g.arc(K.x,K.y,50,-Math.PI/2,-Math.PI/2+TAU*K.q);g.stroke()}T('Im Kreis bleiben: ihn bitten zu landen',240,K.y+80,15,'#d6cdb8','center')}
 if(I.ph===2&&I.rt>9){const y=H-34;g.globalAlpha=Math.min(.95,I.rt-9);T('Umkehren: Finger am unteren Rand halten',240,y-74,15,'#d6cdb8','center');g.strokeStyle='rgba(214,205,184,.5)';g.lineWidth=2;g.setLineDash([8,6]);g.beginPath();g.moveTo(20,H-72);g.lineTo(W-20,H-72);g.stroke();g.setLineDash([]);if(I.halt>0){g.fillStyle='#c9a56a';g.fillRect(20,H-74,(W-40)*I.halt,4)}g.globalAlpha=1}}
/* Empfang links, was für Mitsu schon angekommen ist rechts */
function keHud(){const I=KE;T('Empfang',14,50,13,I.q>.5?'#cfc6b4':'#c45a4c');for(let i=0;i<8;i++){const an=I.ph<2&&I.q*8>i+.3;g.fillStyle=an?I.q>.6?'#8a9a6a':'#c4823e':'rgba(255,255,255,.13)';g.fillRect(76+i*9,49-3-i*1.1,6,3+i*1.1)}if(I.funk<.99)T('Gerät '+Math.round(I.funk*100)+' %',154,50,11,'#b0806a');T('Für Mitsu: '+keZahl()+' von '+keAlle(),W-14,28,13,'#b89a5a','right')}
/* Kentas Worte: eigenes Funkfeld unter den übrigen Anzeigen, Zeilen nach dem ganzen Satz umbrochen, damit nichts springt */
function keFunk(y0){const I=KE,R0=I.rede;if(!R0&&I.ph!==2)return;const w=I.ph===2;let zl=null;if(R0){if(!R0.zl){g.font='600 16px system-ui,sans-serif';R0.zl=wrap(R0.s,322)}zl=R0.zl}
 const hr=w?60:Math.max(60,34+zl.length*20),al2=w?Math.min(1,I.rt):R0.ende>2.9?Math.max(0,(3.4-R0.ende)*2):1;g.globalAlpha=al2;g.fillStyle='rgba(12,12,11,.78)';g.beginPath();g.roundRect(12,y0,456,hr,6);g.fill();g.fillStyle='rgba(150,176,190,.75)';g.fillRect(12,y0,3,hr);
 const pt=rPort('kenta');if(pt){g.drawImage(pt,18,y0+4,52,52);g.strokeStyle='rgba(150,176,190,.7)';g.lineWidth=1.5;g.strokeRect(18,y0+4,52,52);const n=w?1:1-I.q;if(n>.05){g.fillStyle='#c9ccc6';for(let i=0;i<n*46;i++){g.globalAlpha=al2*(.2+.5*R());g.fillRect(18+R()*48,y0+4+R()*51,2+R()*5,1)}if(w){g.globalAlpha=al2*.62;g.fillStyle='#0c0c0b';g.fillRect(18,y0+4,52,52)}g.globalAlpha=al2}}
 T('Arai Kenta',pt?76:24,y0+20,13,'#9fb6c2');g.textAlign='left';const x=pt?76:24;
 if(w){g.fillStyle='#7f8a8c';g.font='600 16px system-ui,sans-serif';const m=1+(I.rt*2.2|0)%26;let s='';for(let i=0;i<m;i++)s+=hsh(i,9,3)<.16?' ':'·';g.fillText(s,x,y0+42);g.globalAlpha=1;return}
 let k=0;g.font='600 16px system-ui,sans-serif';zl.forEach((z,j)=>{let s='';for(let i=0;i<z.length;i++)s+=k+i<Math.floor(R0.n)?R0.m[k+i]??'':'';k+=z.length+1;if(!s)return;const X0=x;let X=X0;for(const t of s.split(/(·+)/)){if(!t)continue;g.fillStyle=t[0]==='·'?'#83909a':'#ece6da';g.fillText(t,X,y0+41+j*20);X+=g.measureText(t).width}});g.globalAlpha=1}

/* ===== DER ADMIRAL (Mission 2): eine Uhr, die auf 07:34 zuläuft, sechzehn Lightnings und nicht eine mehr, danach das Wrack vor Moila Point =====
   Level.adm = { uhr: [Stunde, Minute, Sekunde bei Beginn], lauf: so viel schneller läuft die Zeit, pool: Lightnings im Ganzen, warn: Sekunden für den Warnschuss,
     wrack: so viele Angriffe auf das Wrack darf Ren durchlassen (je Schwierigkeit), paesse: Zahl der Anflüge, vorrat: so viele Lightnings bleiben dafür übrig, sag }.
   Der Vorrat: Jede Lightning, die unverletzt aus dem Bild fliegt, kann wiederkommen. Wer raucht oder fällt, fehlt. Mehr als sechzehn sind es nie.
   Der Ausgang für die beiden Bomber steht fest, wie in der Geschichte. Ren kann nur zweierlei: die Begleitjäger mit der Kanone warnen (sie haben kein Funkgerät)
   und danach die Angreifer vom Wrack fernhalten. Dass drei Männer das Ufer erreichen, ist belegt und hängt nicht vom Spieler ab. Sie werden nicht gezeigt.
   AD.ph: 0 Stille, 1 Überfall, 2 über dem Wrack, 3 Rückflug. Werte: <id>_warn (1 = Ren hat gewarnt), <id>_wrack (1 = kaum einer kam durch).
   Ereignisse: glanz (vier Schatten über den Bäumen), licht { n, from, ta }, wasser { a } (die zweite Maschine setzt auf), kreisen, heimwaerts */
let AD=null;
const adInit=L=>{AD=L.adm?{L:L.adm,ph:0,t:0,q:0,pool:L.adm.pool,ab:0,spur:[],warn:0,gl:0,sch:[],w:null,zu:0,i:0,pau:0,s:{},ringe:[]}:null};
const adZeit=()=>{const u=AD.L.uhr,s=Math.floor(u[0]*3600+u[1]*60+u[2]+AD.t*AD.L.lauf),z=n=>String(n).padStart(2,'0');return z(s/3600|0)+':'+z((s/60|0)%60)+':'+z(s%60)};
const adSag=s=>{if(s)radio(s[0],s[1])};
/* Lightnings aus dem Vorrat: neu gestartete werden abgezogen */
function adSpawn(n,f){n=Math.min(n,AD.pool);for(let i=0;i<n;i++){const k=en.length;f(i,n);const e=en[k];if(e){AD.pool--;AD.spur.push(e)}}return n}
Object.assign(MEV,{
 glanz(){if(!AD)return;AD.gl=.01;AD.sch=[0,1,2,3].map(i=>({x:-30-i*30,y:560+i*34,i}));adSag(AD.L.sag.glanz)},
 licht(o){if(AD)adSpawn(Math.min(o.n,AD.pool-AD.L.vorrat),(i,n)=>spawn('p38v',o.x!=null?o.x+i*(o.dx||70):rr(80,W-80),{from:o.from,ta:o.ta}))},
 wasser(o){const a=al[o.a];if(!AD||!a)return;a.st='wasser';a.q=0;a.sx=a.x;a.sy=a.y;a.fate=1},
 kreisen(){if(!AD||AD.ph>1)return;AD.ph=2;AD.q=0;AD.pau=5;VT=4},
 heimwaerts(){if(AD){AD.ph=3;VT=64}},
});
/* Die zweite Maschine setzt auf dem Wasser auf: 5,5 s flacher Gleitflug, dann Gischt */
function upWasser(a,dt){a.q+=dt/5.5;const u=Math.min(1,a.q),k=u*u*(3-2*u);a.x=a.sx+(286-a.sx)*k;a.y=a.sy+(170-a.sy)*k;a.gs=1-.5*k;a.rot=Math.PI+.18*k;if(R()<dt*16)fx.push({x:a.x+rr(-8,8),y:a.y+20,vx:0,vy:V,life:1.6,m:1.6,r:rr(6,11),k:1,dk:1});
 if(u>=1){a.st='gone';a.lost=1;AD.w={x:a.x,y:a.y,t:0,hit:0};for(let i=0;i<7;i++)ev.push({t:i*.12,f:()=>splash(286+rr(-34,34),190-i*13,1.5)});shk=5;V=Math.min(V,46);VT=4}}
function upAdm(dt){if(!AD||st!=='play')return;const I=AD,S1=I.L.sag;I.t+=dt;
 for(const e of I.spur)if(e.dead){if(e.hp>e.mhp*.5)I.pool++;else I.ab++}I.spur=I.spur.filter(e=>!e.dead);
 // Schatten über dem Kronendach: vier Lightnings steigen auf. Wer jetzt mit der Kanone schießt, warnt die Begleitjäger
 if(I.gl&&I.ph===0){I.gl+=dt;for(const s of I.sch){const u=Math.min(1,I.gl/I.L.warn);s.x+=(150+s.i*46-s.x)*dt*.5;s.y+=(380+s.i*16-s.y)*dt*.28;s.u=u}
  if(!I.warn&&P.cf&&P.ca>0){I.warn=1;adSag(S1.warn);for(const a of al)if(a.jagd){a.rock=.9;a.ga=.86}snd('wisch',{x:240,v:.6})}
  if(I.gl>I.L.warn){I.ph=1;I.sch=[];if(!I.warn)ev.push({t:3.4,f:()=>{if(st==='play'&&P.dead<=0)adSag(S1.stumm)}})}}
 const w=I.w;if(w){w.t+=dt;w.y+=V*dt;if(R()<dt*7&&w.y<H+XB)fx.push({x:w.x+rr(-8,8),y:w.y+rr(-16,10),vx:rr(6,14),vy:V*.6,life:2.2,m:2.2,r:rr(7,13),k:1,dk:1})}
 if(P.dead>0||I.ph!==2)return;I.q+=dt;const bei=(z,k,f)=>{if(I.q>z&&!I.s[k]){I.s[k]=1;f()}};
 bei(.8,'a',()=>adSag(S1.drei));bei(5,'b',()=>{objSet('n2','aktiv');adSag(S1.zurueck)});
 const da=en.filter(e=>e.ai==='wrack'&&!e.dead);
 if(I.q>7&&(I.pau-=dt)<=0&&I.i<I.L.paesse){I.pau=[5.2,4.2,3.6][dif];const n=I.i%5===2||I.i%5===4?2:1,s=I.i%2?1:-1;adSpawn(Math.min(n,I.L.paesse-I.i),i=>{const s1=i?-s:s;spawn('p38v',240+s1*(150+i*30),{});const e=en[en.length-1];e.ai='wrack';e.y=-XT-60-i*70;e.hd=Math.PI/2;e.st='warn';e.sT=0;e.wT=9;e.tg=null;e.so=s1});I.i+=n;if(!en.some(e=>e.ai==='wrack'&&!e.dead))I.i=99}
 if(I.i>=I.L.paesse&&!da.length&&!I.s.aus){I.s.aus=1;I.aq=0;objSet('n2',I.zu<=I.L.wrack[dif]?'ok':'fail')}
 if(I.s.aus){I.aq+=dt;const b=(z,k,f)=>{if(I.aq>z&&!I.s[k]){I.s[k]=1;f()}};b(1.2,'c',()=>adSag(S1.ab));b(6.2,'d',()=>adSag(S1.spaet));b(7,'v',()=>{I.ph=2.5;VT=60});}
}
/* Rückflug: eigene Uhr, damit Kōjis Frage immer in Ruhe kommt */
function adHeim(dt){const I=AD;if(!I||I.ph!==2.5||st!=='play')return;I.hq=(I.hq||0)+dt;const b=(z,k,f)=>{if(I.hq>z&&!I.s[k]){I.s[k]=1;f()}};b(5,'e',()=>adSag(I.L.sag.uhr));b(9.6,'f',()=>radio('ren',I.L.sag.antwort.replace('#',adZeit().slice(0,5))));b(17,'g',()=>MEV.end())}
/* Anflug auf das Wrack: gerader Sturz, Feuerstoß, Hochziehen. Wer genug abbekommt, dreht ab */
function upWrackF(e,dt){const w=AD.w;e.sT+=dt;if(!w){leave(e);e.ai=null;return}
 if(!e.weg&&(e.hp<e.mhp*.35||e.los&&e.y>w.y-30)){e.weg=1;e.st='leave';if(e.hp<e.mhp*.35){tx.push({x:cl2(e.x,70,W-70),y:e.y-30,s:'dreht ab',c:'#b89a5a',life:1.3})}else{AD.zu++;tx.push({x:w.x,y:w.y-44,s:'durchgekommen',c:'#b0705a',life:1.8})}}
 if(e.weg){e.hd+=(e.so>0?-1:1)*.9*dt;e.x+=Math.cos(e.hd)*270*dt;e.y+=Math.sin(e.hd)*270*dt;e.gs=Math.min(1.1,e.gs+dt*.3)}
 else{const h=Math.atan2(w.y-e.y,w.x-e.x)-e.hd;e.hd+=cl2(Math.atan2(Math.sin(h),Math.cos(h)),-1.2*dt,1.2*dt);const v=[120,160,185][dif];e.x+=Math.cos(e.hd)*v*dt;e.y+=Math.sin(e.hd)*v*dt;e.gs=1;
  if(Math.hypot(w.x-e.x,w.y-e.y)<185){e.los=1;if((e.bz=(e.bz||0)-dt)<=0){e.bz=.12;const a=Math.atan2(w.y-e.y,w.x-e.x)+rr(-.06,.06);muzzle(e.x,e.y+18,5);snd('en50',{x:e.x,y:e.y,rj:.1});eb.push({x:e.x,y:e.y+18,vx:Math.cos(a)*380,vy:Math.sin(a)*380,k:0,d:0,nh:.4});if(R()<.6)splash(w.x+rr(-24,24),w.y+rr(-30,30),.5)}}}
 e.vx=Math.cos(e.hd)*120;e.vy=Math.sin(e.hd)*120;e.rot=e.hd-Math.PI/2;if(e.weg&&(e.y<-XT-70||e.x<-80||e.x>W+80||e.y>H+XB+70))e.dead=1}
/* ---- Bilder ---- */
function drawAdmU(){if(!AD)return;const w=AD.w;
 if(w&&w.y<H+XB+80){const s=S.betty;g.save();g.translate(w.x,w.y);g.fillStyle='rgba(10,12,12,.5)';g.beginPath();g.ellipse(4,6,46,34,.3,0,TAU);g.fill();g.strokeStyle='rgba(206,212,206,.34)';g.lineWidth=1.2;for(let i=0;i<3;i++){const q=(w.t*.16+i/3)%1;g.globalAlpha=.5*(1-q);g.beginPath();g.ellipse(0,0,24+q*52,18+q*38,0,0,TAU);g.stroke()}
  g.globalAlpha=1;if(s){g.save();g.beginPath();g.moveTo(-44,-30);g.lineTo(-8,-10);g.lineTo(12,-24);g.lineTo(50,-6);g.lineTo(30,60);g.lineTo(-30,60);g.closePath();g.clip();rot(s,0,0,Math.PI+.18,.82,.5);g.restore();g.fillStyle='rgba(16,44,54,.38)';g.beginPath();g.ellipse(0,-8,40,17,.1,0,TAU);g.fill()}g.restore()}
 if(AD.sch.length&&AD.ph===0){const s=S.p38,q=S.p38s;for(const a of AD.sch){const f=.5+.5*Math.sin(lt*3+a.i*1.9);if(q)rot(q,a.x+4,a.y+5,Math.PI+.7,.3,.34);if(s)rot(s,a.x,a.y,Math.PI+.7,.75,.34);if(f>.86){g.globalAlpha=(f-.86)*5;g.fillStyle='#e8e2cc';g.beginPath();g.arc(a.x+2,a.y-3,2.1,0,TAU);g.fill();g.globalAlpha=1}}}}
function adHud(){T('Uhrzeit Tokio  '+adZeit(),14,50,13,AD.ph===1?'#d0a060':'#cfc6b4');
 if(AD.ph===0&&AD.gl&&!AD.warn){const k=.65+.35*Math.sin(lt*8);g.globalAlpha=k;T('KANONE: WARNSCHUSS',240,300,22,'#d0a060','center');g.globalAlpha=1}
 if(AD.ph===2&&AD.q>5&&!AD.s.aus)T('Durchgekommen '+AD.zu+'  ·  höchstens '+AD.L.wrack[dif],240,232,13,AD.zu>AD.L.wrack[dif]?'#c45a4c':'#cfc6b4','center')}
/* ---- Ausgang ---- */
function adEnde(){const b=LEVELS[lvl].id;return{[b+'_warn']:AD.warn,[b+'_wrack']:AD.s.aus&&AD.zu<=AD.L.wrack[dif]?1:0}}
function adRows(){const k=al.find(isWm);return[['Lightnings am Himmel',AD.L.pool],['Abgeschossen Ren / Kōji',P.kills+' / '+(k?k.kills:0)],['Warnschuss',AD.warn?'gegeben':'zu spät'],['Angriffe auf das Wrack',AD.zu+' kamen durch'],['Trefferquote',P.shots?Math.round(P.hits/P.shots*100)+' %':'–'],['Zustand der Maschine',Math.round(Math.max(0,P.hp/P.hpm)*100)+' %'],...OBS.filter(o=>o.st!=='verborgen').map(o=>[o.id==='n2'?'Wrack geschützt':o.t,o.st==='ok'?'erfüllt':'verfehlt'])]}

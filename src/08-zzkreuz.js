/* ===== GRÜNE KREUZE (Mission 18): zwei weiße Maschinen ohne Waffen, und die Angreifer sind Rens eigene Leute =====
   Level.kreuz = { leute: { Name: { ty: Muster, wil: Entschlossenheit, hart: 1 = schießt auch, wenn Ren im Weg steht, h: was er sagt, wenn er umdreht } }, rest: Zelle, die nach dem Umdrehen noch bleibt (je Schwierigkeit),
     gnade: Sekunden, in denen Rens MG nach dem Umdrehen von selbst schweigt (je Schwierigkeit), sag }.
   Jeder Angreifer hat einen Namen und einen Willen (e.wil). Treffer kosten Willen und Zelle, Ren in der Schusslinie kostet nur Willen. Ist der Wille weg, dreht der Mann ab.
   Rens MG schießt von selbst auf alles, was vor der Nase liegt. Wer hinter einem bleibt, der schon umgedreht ist, bringt ihn um.
   GK.ph: 0 Aufständische, 1 Kōji allein, 2 die Amerikaner kommen (Waffen gesichert, still halten), 3 umkehren, 4 Heimweg mit den Namen.
   Kōji (ai 'bruder') zielt auf die Weißen, nie auf Ren. Er geht, wenn Ren lange genug im Weg steht (schild), wenn Ren aus der Nähe auf ihn schießt (schuss) oder wenn er selbst nicht mehr treffen will (fern). Fallen kann er nicht.
   Werte für die Geschichte: <id>_tot = Gefallene, <id>_weg = schild | schuss | fern | kojischuss (er hat die weiße Maschine abgeschossen), <id>_ruhe = 1, wenn kein Warnschuss der Amerikaner nötig war, <id>_asai = 0, wenn der Junge Asai gefallen ist (er fliegt sonst in Mission 19 mit). Nebenziel n1: Keiner fällt.
   Ereignisse: auf { w: [Namen], von: n | s | seite | wolke, dt }, bruder */
let GK=null;
const gkInit=L=>{GK=null;if(!L.kreuz)return;P.ca=0;GK={L:L.kreuz,ph:0,t:0,m:Object.entries(L.kreuz.leute).map(([n,d])=>({n,d,st:'offen'})),us:[],s:{},cd:0,weg:0,steh:0,aim:0,stoss:0,tref:0,bt:0,qt:0,ruhe:0,unruh:0,warn:0,halt:0,hq:0,ziel:0,frei:1}};
const gkWeiss=()=>al.filter(a=>a.gk&&!a.lost),gkTot=()=>GK.m.filter(m=>m.st==='tot').length,gkHeim=()=>GK.m.filter(m=>m.st==='heim').length;
function gkRuf(n,s){if(!s||RAD&&RAD.life>1.4||GK.cd>0)return;radio('funk',s);RAD.n=n;GK.cd=5}
Object.assign(MEV,{
 auf(o){if(!GK||GK.ph)return;o.w.forEach((n,i)=>ev.push({t:i*(o.dt||.8),f:()=>gkNeu(n,o,i)}))},
 bruder(){if(!GK||GK.ph)return;GK.ph=1;GK.bt=0;P.halt=1;P.cf=0;eb=[];for(const e of en)if(e.mn&&e.st!=='leave')gkUm(e,1);spawn('bruder',240,{});const e=en[en.length-1];e.y=-XT-60;e.hd=Math.PI/2;GK.e=e},
});
function gkNeu(n,o,i){if(st!=='play'||GK.ph)return;const m=GK.m.find(m=>m.n===n),w=al.filter(a=>a.gk&&!a.lost);if(!m||!w.length)return;const k=o.von==='seite'||o.von==='wolke';
 spawn(m.d.ty,o.x!=null?o.x+i*70:120+(i%2)*220+rr(-30,30),{from:o.von==='s'?'s':'n',ta:al.indexOf(w[(i+GK.ziel++)%w.length])});const e=en[en.length-1];e.mn=m;m.st='da';e.wil=e.wil0=m.d.wil;e.hp=e.mhp=m.d.wil+GK.L.rest[dif];e.sch=0;
 if(k){const s=i%2?1:-1;e.x=o.von==='wolke'?240+s*rr(110,170):s<0?-50:W+50;e.y=o.von==='wolke'?rr(40,140):rr(120,260);const T0=e.tg||P;e.hd=Math.atan2(T0.y-e.y,T0.x-e.x);e.rot=e.hd-Math.PI/2;if(o.von==='wolke'){e.gs=.5;wolkeAuf(e.x,e.y,1.3);snd('passI',{x:e.x,y:e.y,v:.5})}else e.app='side'}}
/* Einer dreht um. still = ohne Funkspruch */
function gkUm(e,still){const m=e.mn;if(m.st==='tot'||m.st==='heim')return;m.st='heim';e.um=lt;e.gn=lt+GK.L.gnade[dif];e.tg=null;leave(e);tx.push({x:cl2(e.x,70,W-70),y:cl2(e.y-28,70,H-60),s:'dreht um',c:'#b89a5a',life:1.4});if(!still)gkRuf(m.n,m.d.h)}
function gkHurt(e,d){if(e.d.ai==='bruder'){e.hit=.06;if(GK.ph===1&&!GK.weg){GK.tref+=d;if(R()<.4)debris(e.x,e.y,1,30);if(GK.tref>=26)gkWeg('schuss')}return 1}if(e.mn&&e.mn.st==='da'){if((e.wil-=d)<=0)gkUm(e);else if(e.mn.d.hart&&!e.tgO&&P.y>e.y+60&&R()<.12){e.tgO=1;if(e.st==='in'||e.st==='ext')warnSt(e,DIF[dif].tel)}}return 0}
function gkFall(e){const m=e.mn;if(!m||m.st==='tot')return;const um=m.st==='heim';m.st='tot';objSet('n1','fail');RAD=null;GK.cd=0;const s=GK.L.sag.tot,n=gkTot();radio('ren',(um?s.um:n===1?s.erst:s.mehr).replace('%',m.n));GK.cd=5}
function gkVerl(a){if(!GK||st!=='play')return;if(GK.ph===1&&!GK.weg)GK.weg='kojischuss';RAD=null;radio('ren',GK.L.sag.verl);ev.push({t:3,f:()=>endMission(0,'Weiße Maschine abgeschossen')})}
/* Steht Ren zwischen Lauf und Ziel? */
function gkImWeg(e,T,r=30){const dx=T.x-e.x,dy=T.y-e.y,l=Math.hypot(dx,dy)||1,t=((P.x-e.x)*dx+(P.y-e.y)*dy)/l;return P.dead<=0&&t>18&&t<l-14&&Math.abs((P.x-e.x)*dy-(P.y-e.y)*dx)/l<r}
function upKreuz(dt){if(!GK||st!=='play')return;const I=GK,S1=I.L.sag,bei=(k,z,u,f)=>{if(u>z&&!I.s[k]){I.s[k]=1;f()}};I.t+=dt;I.cd-=dt;
 for(const e of en){if(!e.mn||e.dead)continue;if(e.st==='leave'&&e.mn.st==='da')gkUm(e);if(e.mn.st!=='da')continue;
  if((e.st==='warn'||e.st==='run')&&e.tg&&gkImWeg(e,e.tg)){e.sch+=dt;e.wil-=dt*5;const fest=e.mn.d.hart&&e.sch>.6;if(!fest)e.fc=Math.max(e.fc,.3);if(e.st==='run'&&e.sch>.7&&!fest){setSt(e,'ext');e.sch=.3}if(!I.s.weg1){I.s.weg1=1;gkRuf(e.mn.n,S1.weg)}if(e.wil<=0)gkUm(e)}}
 if(P.dead>0)return;
 if(I.ph===1){const q=I.bt+=dt;P.cf=0;if(I.weg){P.halt=1;const w=I.wt+=dt,z=S1.koji[I.weg]||[];z.forEach(([t,k,s],i)=>bei('w'+i,t,w,()=>radio(k,s)));if(w>(z.length?z[z.length-1][0]+5:4)&&gkWeiss().length===2)gkUs();return}
  bei('b0',1.2,q,()=>radio('koji',keWahl(S1.koji.da)));bei('b1',6,q,()=>radio('ren',S1.koji.ren));[1.4,3.6,6].forEach((g0,i)=>q>8&&bei('g'+i,g0,I.steh,()=>radio(...S1.koji.rede[i])));if(I.steh>8.5)gkWeg('schild')}
 if(I.ph===2){P.inv=Math.max(P.inv,.5);P.halt=1;P.cf=0;const q=I.qt+=dt;bei('u0',.6,q,()=>radio('ren',S1.us[0]));bei('u1',6.2,q,()=>radio('ren',S1.us[1]));
  if(q>8.5){const v=Math.hypot(P.vx,P.vy);I.unruh=Math.max(0,I.unruh+(v>60?dt*Math.min(3,v/110):-dt*.7));if(I.unruh>.6){I.unruh=0;I.ruhe=0;I.warn++;for(let k=0;k<9;k++)ev.push({t:k*.06,f:()=>eb.push({x:-10,y:P.y-52+rr(-5,5),vx:760,vy:rr(-14,14),k:0,d:0,nh:.7})});snd('en50',{x:40,y:P.y});shk=5;if(I.warn>2)P.hp=Math.max(1,P.hp-P.hpm*.14);RAD=null;radio('ren',S1.zuck[Math.min(I.warn-1,S1.zuck.length-1)])}else I.ruhe+=dt;
   if(I.ruhe>[5.5,6.5,7.5][dif]){I.ph=3;I.hq=0;RAD=null;radio('ren',S1.us[2])}}}
 if(I.ph===3){const q=I.hq+=dt;P.halt=1;P.inv=2;bei('h0',6,q,()=>radio('ren',S1.us[3]));if(q>5.5){for(const a of al)if(a.gk)a.fy-=34*dt;for(const u of I.us)u.ty-=(u.b?30:34)*dt;
   I.halt=cl2(I.halt+(P.ty>H-72?dt/1.1:-dt*1.4),0,1);if(q>9&&(I.halt>=1||q>26)){I.ph=4;I.nt=0;P.rock=.7;snd('wisch',{x:P.x});RAD=null}}}
 if(I.ph===4){const q=I.nt+=dt;P.halt=1;P.inv=2;if(q>2.4+I.m.length*.42+4.2)endMission(1)}
 for(const u of I.us){const ox=u.x,k=Math.min(1,dt*1.1),zx=u.r?P.x+u.r*96:u.tx+Math.sin(I.t*.6+u.p)*6,zy=u.r?(I.ph>2&&I.hq>5.5?u.ty:P.y-8):u.ty;u.x+=(zx-u.x)*k;u.y+=(zy-u.y)*k;u.rot=Math.PI+cl2((u.x-ox)/Math.max(dt,.001)*.004,-.35,.35)}}
/* Die Amerikaner: sechs Lightnings und zwei Mitchells schließen auf */
function gkUs(){const I=GK;I.ph=2;I.qt=0;eb=[];pb=[];const N=(k,x,y,tx,ty,o={})=>I.us.push({k,x,y,tx,ty,p:I.us.length*1.7,rot:Math.PI,b:k==='b25',...o});N('b25',120,-XT-90,96,150);N('b25',360,-XT-150,388,190);N('p38l',-60,-XT-40,44,330);N('p38l',W+60,-XT-60,438,350);N('p38l',-80,120,0,0,{r:-1,ty:560});N('p38l',W+80,90,0,0,{r:1,ty:560});
 for(const a of al)if(a.gk){a.fx=a.fx<240?170:310;a.fy=a.fx<240?400:440}}
/* Kōji gibt auf, so oder so */
function gkWeg(w){const I=GK,e=I.e;I.weg=w;I.wt=0;RAD=null;P.halt=1;eb=eb.filter(b=>!b.br);e.los=1;e.sx=e.x<P.x?-1:1}
function upBruder(e,dt){const I=GK,w=gkWeiss();e.vx=e.vy=0;if(I.weg){const q=I.wt;if(q>3.2){e.hd+=e.sx*-1.1*dt*Math.max(0,1-(q-3.2)*.42);const v=230*Math.min(1,(q-3.2)*.6);e.x+=Math.cos(e.hd)*v*dt;e.y+=Math.sin(e.hd)*v*dt;e.gs=Math.min(1.25,e.gs+dt*.06);if(e.x<-90||e.x>W+90||e.y>H+XB+90||e.y<-XT-90)e.dead=1}
  if(I.weg==='schuss')dmgSmoke(e.x-Math.cos(e.hd)*8,e.y-Math.sin(e.hd)*8,.25,dt,1);e.rot=e.hd-Math.PI/2;return}
 const q=I.bt;if(!w.length)return;I.T=w[Math.floor(q/7)%w.length];const T0=I.T;const gx=cl2(T0.x+Math.sin(q*.55)*150,50,W-50),gy=150+Math.sin(q*.8)*22;e.x+=cl2(gx-e.x,-74*dt,74*dt);e.y+=(gy-e.y)*Math.min(1,dt*1.5);
 const h=Math.atan2(T0.y-e.y,T0.x-e.x)-e.hd;e.hd+=cl2(Math.atan2(Math.sin(h),Math.cos(h)),-1.3*dt,1.3*dt);e.rot=e.hd-Math.PI/2;
 const nah=P.y-e.y<165&&P.y>e.y+20&&Math.abs(P.x-e.x)<52;P.halt=nah?0:1;I.nah=nah;I.im=gkImWeg(e,T0,32);if(q<7){I.aim=0;return}
 if(I.im){I.steh+=dt;I.aim=Math.max(0,I.aim-dt*3)}else{I.steh=Math.max(0,I.steh-dt*.25);I.aim+=dt;if(I.aim>[3,2.5,2][dif]){I.aim=-.8;I.stoss++;const wild=I.stoss>2;ED=8;for(let k=0;k<5;k++)ev.push({t:k*.09,f:()=>{if(GK.weg||e.dead)return;const a=Math.atan2(T0.y-e.y,T0.x-e.x)+(wild?(T0.x<e.x?1:-1)*.34:0)+rr(-.03,.03);ED=12;eShot(e.x+Math.cos(a)*24,e.y+Math.sin(a)*24,a,430,1);eb[eb.length-1].br=1}});if(wild&&!I.s.wild){I.s.wild=1;radio('koji',I.L.sag.koji.wild)}if(I.stoss>=5)ev.push({t:1.6,f:()=>{if(!GK.weg)gkWeg('fern')}})}}}
/* ---- Bilder ---- */
function drawKreuzU(){if(!GK)return;for(const u of GK.us){const s=S[u.k];if(!s||u.y<-XT-90)continue;rot(S[u.k+'s'],u.x+19,u.y+30,u.rot,.25*shK(u.x+19,u.y+30));rot(s,u.x,u.y,u.rot);props3(s,u.x,u.y,u.rot,1)}}
function drawKreuzO(){if(!GK)return;const I=GK;for(const e of en){if(!e.mn||e.dead||e.st==='out'||!onScr(e,-8))continue;const y=e.y+e.d.r+15,um=e.mn.st==='heim';g.globalAlpha=um?.6:.92;T(e.mn.n,e.x,y,12,um?'#b89a5a':'#e4dccb','center');g.globalAlpha=1;if(!um){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(e.x-17,y+4,34,3);g.fillStyle='#c0a468';g.fillRect(e.x-17,y+4,34*cl2(e.wil/e.wil0,0,1),3)}}
 if(I.ph===1&&!I.weg&&I.e){const e=I.e,T0=I.T;T('Kōji',e.x,e.y-30,13,'#e4dccb','center');if(T0&&I.bt>7&&!I.im){const u=cl2(I.aim/[3,2.5,2][dif],0,1);g.strokeStyle=`rgba(176,72,52,${.25+.55*u})`;g.lineWidth=1.4;g.setLineDash([5,7]);g.beginPath();g.moveTo(e.x+Math.cos(e.hd)*26,e.y+Math.sin(e.hd)*26);g.lineTo(T0.x,T0.y);g.stroke();g.setLineDash([]);const r=58-22*u;g.beginPath();g.arc(T0.x,T0.y,r,0,TAU);g.stroke()}
  if(I.bt>6){T(I.nah?'So nah schießt dein MG':'Bleib zwischen ihm und den Weißen',240,96,14,I.nah?'#c45a4c':'#e4dccb','center');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(150,104,180,5);g.fillStyle='#8a9a6a';g.fillRect(150,104,180*cl2(I.steh/8.5,0,1),5)}}
 if(I.ph===2&&I.qt>8.5){T('Waffen gesichert. Nicht bewegen.',240,96,14,'#e4dccb','center');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(150,104,180,5);g.fillStyle=I.unruh>.25?'#c45a4c':'#8a9a6a';g.fillRect(150,104,180*cl2(I.ruhe/[5.5,6.5,7.5][dif],0,1),5)}
 if(I.ph===3&&I.hq>9){T('Finger nach unten halten: umkehren',240,H-96,14,'#e4dccb','center');g.fillStyle='rgba(0,0,0,.45)';g.fillRect(150,H-88,180,5);g.fillStyle='#b89a5a';g.fillRect(150,H-88,180*I.halt,5)}
 if(I.ph===4&&st!=='debrief'){g.globalAlpha=Math.min(1,I.nt/2);full('#0b0c0f');g.globalAlpha=1;I.m.forEach((m,i)=>{const u=cl2((I.nt-2-i*.42)/.6,0,1);if(!u)return;const x=i%2?262:96,y=236+(i>>1)*54,t=m.st==='tot';g.globalAlpha=u;T(m.n,x,y,20,t?'#c45a4c':'#e4dccb');T(t?'gefallen':'umgedreht',x,y+18,12,t?'#c45a4c':'#9a9a80')});g.globalAlpha=1}}
function gkHud(){const w=al.filter(a=>a.gk);w.forEach((a,i)=>{const x=14+i*112,f=a.lost?0:cl2(a.hp/a.mhp,0,1);T('Weiß '+(i?'Zwei':'Eins'),x,48,12,a.lost?'#c45a4c':'#ece6da');bar(x,53,100,5,f,f>.45?'#8a9a6a':'#b04a3a')});GK.m.forEach((m,i)=>{g.fillStyle=m.st==='tot'?'#c45a4c':m.st==='heim'?'#b89a5a':m.st==='da'?'#ece6da':'rgba(236,230,218,.28)';g.beginPath();g.arc(252+i*13.4,52,m.st==='da'?4.4:3.4,0,TAU);g.fill()})}
/* ---- Ausgang ---- */
function gkEnde(){const b=LEVELS[lvl].id,n=gkTot();objSet('n1',n?'fail':'ok');return{[b+'_tot']:n,[b+'_weg']:GK.weg||0,[b+'_asai']:GK.m.some(m=>m.n==='Asai'&&m.st==='tot')?0:1,[b+'_asaitot']:GK.m.some(m=>m.n==='Asai'&&m.st==='tot')?1:0,[b+'_ruhe']:GK.ph>2&&!GK.warn?1:0}}
const gkRows=()=>{const t=GK.m.filter(m=>m.st==='tot').map(m=>m.n),w=al.filter(a=>a.gk),h=w.some(a=>a.hp<a.mhp*.5);return[['Weiße Maschinen',w.every(a=>!a.lost)?h?'beide übergeben, angeschossen':'beide übergeben':'eine verloren'],['Umgedreht',(GK.m.length-t.length)+' von '+GK.m.length],['Gefallen',t.length?t.length>3?t.length+' Mann':t.join(', '):'niemand'],['Kōji',{schild:'umgekehrt, ohne Schuss',schuss:'umgekehrt, angeschossen',fern:'umgekehrt, von selbst'}[GK.weg]||'–'],['Patronen übrig',String(P.mg)],['Zustand der Maschine',Math.max(0,Math.round(P.hp/P.hpm*100))+' %']]};

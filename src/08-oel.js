/* ===== BRENNENDES WASSER (Mission 1): sechs Bomber mit Namen, einzelne Stürze, der Verfolger im Nacken, Öl auf dem Wasser, Heimflug ins Abendrot =====
   Level.oel = { flotte: [[Gegner, x, y auf dem Schirm, Rolle]], reihe: Schiff je Sturz, takt: Sekunden zwischen zwei Stürzen, jagd: Schaden durch einen Verfolger, den keiner stört (je Schwierigkeit),
     ab: ab welchem Anteil der Zelle der Verfolger aufgibt, letzt: Name des Bombers, der zuletzt stürzt und danach zurückfällt, sag }.
   Verbündete mit name und mann (Heckschütze). Ren zählt mit, wenn einer fällt: Aus dieser Zählung wird später Ōtakas Frage und noch später das Heft mit den Namen.
   Ein Sturz ohne Verfolger trifft immer. Hängt die Wildcat noch dran, wenn die Bombe fallen soll, geht sie daneben, und die Maschine wird zerschossen.
   Der Tanker brennt in jedem Ausgang (wie die Kanawha): Trifft ihn keiner der sechs, trifft ihn die nächste Gruppe. Menschen im Wasser werden nicht gezeigt, nur gesagt.
   OE.ph: 0 Hinflug, 1 Stürze, 2 über dem brennenden Öl, 3 Heimflug. Werte: <id>_heim = wie viele der sechs heimkommen, <id>_treff = Treffer.
   Ereignisse: mann { n, k } (Funkspruch eines Bombers, nur wenn er noch fliegt), ziel (Schiffe voraus), kippen, sammeln, abend */
let OE=null;
const oeInit=L=>{OE=L.oel?{L:L.oel,ph:0,t:0,q:0,i:0,tot:0,treff:0,rot:0,oel:[],s:{},reihe:[],warte:0}:null};
const oeLeute=()=>al.filter(a=>a.mann),oeDa=()=>oeLeute().filter(a=>!a.lost&&a.st!=='gone');
const oeSag=(w,s,n)=>{if(!s)return;radio(w,s);if(n)RAD.n=n};
/* Ein Bomber ist gefallen: Ren zählt */
function oeFall(a){if(!OE||!a.mann)return;const n=++OE.tot,z=OE.L.sag.zahl;ev.push({t:1.5,f:()=>{if(st==='play'&&P.dead<=0)oeSag('ren',a.name+' und '+a.mann+'. '+z[Math.min(n,z.length)-1])}})}
Object.assign(MEV,{
 mann(o){const a=oeLeute().find(a=>a.name===o.n&&!a.lost)||(o.sonst?oeDa()[0]:null);if(a)oeSag('funk',OE.L.sag[o.k],a.name)},
 ziel(){for(const[ty,x,halt,rolle]of OE.L.flotte){const d=EN[ty];en.push({ty,d,x,x0:x,y:-XT-d.wl-60,hp:999,mhp:999,armored:1,halt,rolle,bt:0,t:0,fc:rr(3,5),ph:0,hit:0,rot:0,ta:Math.PI/2,dir:1,gs:1})}VT=30},
 kippen(){if(!OE||OE.ph)return;OE.ph=1;OE.q=0;OE.i=0;OE.warte=.4;OE.reihe=oeDa().filter(a=>a.st==='fly'||a.st==='burn').sort((a,b)=>(a.name===OE.L.letzt)-(b.name===OE.L.letzt)||a.i-b.i)},
 sammeln(){if(!OE)return;OE.ph=3;OE.q=0;home=.01;VT=70;let k=0;const F=[[190,560],[290,560],[140,630],[240,625],[340,630],[90,560]];for(const a of oeDa())if(flying(a)||a.st==='pull'){a.fx=F[k][0];a.fy=F[k][1];const n=k++;ev.push({t:3.4+n*1.15,f:()=>{if(st==='play'&&!a.lost)tx.push({x:a.x,y:a.y-32,s:a.name+', hier.',c:'#d6cdb8',life:2.2})}})}
  const m=k;ev.push({t:3.8+m*1.15,f:()=>{if(st==='play')oeSag('ren',OE.L.sag.antwort[m])}})},
 abend(){if(OE)OE.abend=1},
});
const oeSchiff=r=>en.find(e=>e.rolle===r&&!e.dead);
function oeTreffer(e){if(!e)return;e.bt++;e.hit=.1;OE.treff+=OE.ph===1?1:0;const hx=e.x+rr(-8,8),hy=e.y+rr(-e.d.wl,e.d.wl)*.45;boom(hx,hy,1.7);debris(hx,hy,8,120);ev.push({t:.15,f:()=>splash(hx+rr(-26,26),hy+rr(-20,20),1.2)});
 if(e.rolle==='tanker'){ev.push({t:.7,f:()=>{if(!e.dead){boom(e.x,e.y+20,2.2);flash=Math.max(flash,.18);snd('blast',{far:.3,v:.7})}}});if(!OE.s.brand){OE.s.brand=1;ev.push({t:2.2,f:()=>{if(st==='play'&&!RAD)oeSag('koji',OE.L.sag.brand)}})}}}
function upOel(dt){if(!OE||st!=='play')return;const I=OE,S1=I.L.sag;I.t+=dt;
 for(const e of en)if(e.bt){const w=e.d.wr,l=e.d.wl,n=Math.min(2,e.bt); // Brand an Bord
  if(R()<dt*9*n)fx.push({x:e.x+rr(-w,w)*.6,y:e.y+rr(-l,l)*.5,vx:rr(8,24),vy:-12,life:2.6,m:2.6,r:rr(10,17),k:1,dk:1});if(R()<dt*14*n)fx.push({x:e.x+rr(-w,w)*.6,y:e.y+rr(-l,l)*.5,vx:0,vy:0,life:.32,m:.32,r:rr(6,11),k:6});
  if(e.rolle==='tanker'&&(e.oz=(e.oz||0)-dt)<=0&&I.oel.length<22){e.oz=.5;const g0=Math.min(1,(e.og=(e.og||0)+.05));I.oel.push({x:e.x+rr(-16,16)*(1+g0),y:e.y+l*.75+rr(-14,14),r:0,m:rr(36,58)*(.6+.6*g0),s:R()*10,t:0})}}
 for(const o of I.oel){o.t+=dt;o.y+=V*dt;o.r+=(o.m-o.r)*Math.min(1,dt*.5);if(o.y>-XT-40&&o.y<H+XB+30&&R()<dt*1.1)fx.push({x:o.x+rr(-.6,.6)*o.r,y:o.y+rr(-.4,.4)*o.r,vx:rr(6,20),vy:V*.85,life:2.2,m:2.2,r:rr(9,17),k:1,dk:1})}I.oel=I.oel.filter(o=>o.y<H+XB+80);
 if(P.dead>0)return;
 if(I.ph===1){const q=I.q+=dt;if((I.warte-=dt)<=0){const a=I.reihe[I.i];if(!a){if(!al.some(a=>a.st==='sturz')&&(I.nach=(I.nach||0)+dt)>1.6){I.ph=2;I.q=0;VT=52;for(const e of en)if(e.rolle){e.halt=null;e.fc=1e9}
    const t=oeSchiff('tanker');if(t&&!t.bt){oeSag('funk',S1.andere);ev.push({t:1.6,f:()=>oeTreffer(t)})}}}
   else if(++I.i&&!a.lost&&(a.st==='fly'||a.st==='burn')){oeKippt(a);I.warte=I.L.takt}}
 }
 if(I.ph===2){const q=I.q+=dt,T1=oeSchiff('tanker');for(const e of en)if(e.rolle&&!e.dead)e.y+=16*dt;
  const o=I.oel.find(o=>Math.abs(o.y-P.y)<120);if(o&&!I.s.o1){I.s.o1=1;I.oq=0}if(I.s.o1){I.oq+=dt;const b=(k,z,f)=>{if(I.oq>z&&!I.s[k]){I.s[k]=1;f()}};b('a',.1,()=>oeSag('koji',S1.wasser));b('b',4.8,()=>oeSag('ren',S1.leute));b('c',9.4,()=>oeSag('koji',S1.weg))}}
 if(I.abend)I.rot=Math.min(1,I.rot+dt/26)}
/* Ein Bomber kippt ab. Ihm folgt eine Wildcat */
function oeKippt(a){const r=OE.L.reihe[(OE.i-1)%OE.L.reihe.length];a.st='sturz';a.q=0;a.sx=a.x;a.sy=a.y;a.tg=oeSchiff(r)||oeSchiff('dd');a.ex=a.tg?a.tg.x:a.x;a.ey=a.tg?a.tg.y:120;a.bombe=1;snd('wisch',{x:a.x,v:.7});tx.push({x:a.x,y:a.y-34,s:a.name+' stürzt',c:'#d6cdb8',life:1.6});
 if(dif===0&&OE.i%3===2)return;const s=a.x<240?-1:1;spawn('f4fk',a.x+s*150,{});const e=en[en.length-1];e.y=a.y+90;e.hd=-Math.PI/2;e.rot=-Math.PI;e.opfer=a;e.so=s;e.st='warn';e.wT=9;e.sT=0;a.jaeger=e}
/* Sturz: 3,6 s bis zur Bombe */
function upSturz(a,dt){a.q+=dt/3.6;const s=a.tg;if(s&&!s.dead){a.ex=s.x;a.ey=s.y}const u=Math.min(1,a.q),k=u*u*(3-2*u),ox=a.x,oy=a.y;a.x=a.sx+(a.ex-a.sx)*k;a.y=a.sy+(a.ey+26-a.sy)*k;a.gs=1-.46*u;if(Math.hypot(a.x-ox,a.y-oy)>.02){let h=Math.atan2(a.y-oy,a.x-ox)-Math.PI/2-a.rot;a.rot+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,dt*6)}
 const e=a.jaeger,dran=e&&!e.dead&&!e.weg&&e.opfer===a;
 if(dran&&u>.5&&(a.bz=(a.bz||0)-dt)<=0){a.bz=.13;muzzle(e.x,e.y-16,5);snd('en50',{x:e.x,y:e.y,rj:.1});const h=Math.atan2(a.y-e.y,a.x-e.x)+rr(-.05,.05);eb.push({x:e.x,y:e.y-14,vx:Math.cos(h)*360,vy:Math.sin(h)*360,k:0,d:0,nh:.26});if(R()<.5)hitFx(a.x+rr(-7,7),a.y+rr(-7,7),.6)}
 if(u<1)return;a.st='pull';a.pt=0;a.done=1;a.rot=Math.atan2(Math.sin(a.rot),Math.cos(a.rot));if(a.rot<0)a.rot+=TAU;
 if(dran){leave(e);e.weg=1;splash(a.ex+rr(-1,1)*50+34,a.ey+rr(-30,30),1.7);if(a.name===OE.L.letzt){a.hp=Math.max(6,a.hp*.4)}else{a.hp-=OE.L.jagd[dif];if(a.hp<=0){allyDown(a);return}}tx.push({x:a.x,y:a.y-26,s:'daneben',c:'#b0705a',life:1.6})}
 else{oeTreffer(s);tx.push({x:a.x,y:a.y-26,s:'Treffer',c:'#b89a5a',life:1.6})}}
/* Die Wildcat hinter einem stürzenden Bomber: fliegt nur ihm nach, bricht ab, wenn sie genug abbekommt */
function upFolger(e,dt){const a=e.opfer,ox=e.x,oy=e.y;if(e.weg||!a||a.lost||a.st!=='sturz'||e.hp<e.mhp*OE.L.ab){if(!e.weg){e.weg=1;if(a&&a.st==='sturz')tx.push({x:cl2(e.x,70,W-70),y:e.y-28,s:'dreht ab',c:'#b89a5a',life:1.3})}
  e.st='leave';e.hd+=e.so*1.3*dt*(e.wq=Math.max(0,(e.wq??1)-dt*.5));e.x+=Math.cos(e.hd)*230*dt;e.y+=Math.sin(e.hd)*230*dt;e.gs=Math.max(.8,(e.gs||1)-dt*.1);e.rot=e.hd-Math.PI/2;if(e.y<-XT-60||e.x<-70||e.x>W+70||e.y>H+XB+60)e.dead=1;return}
 e.sT+=dt;const q=Math.min(1,a.q*2.6),tx1=a.x+e.so*(150*(1-q)*(1-q)+4),ty1=a.y+62+26*(1-q);e.x+=(tx1-e.x)*Math.min(1,dt*5);e.y+=(ty1-e.y)*Math.min(1,dt*5);e.gs=1-.2*Math.min(1,a.q);const h=Math.atan2(a.y-e.y,a.x-e.x)-e.hd;e.hd+=cl2(Math.atan2(Math.sin(h),Math.cos(h)),-3*dt,3*dt);e.vx=(e.x-ox)/Math.max(dt,.001);e.vy=(e.y-oy)/Math.max(dt,.001);e.rot=e.hd-Math.PI/2}
/* ---- Bilder ---- */
function drawOelU(){if(!OE)return;drawAbend();for(const o of OE.oel){if(o.y<-XT-70||o.y>H+XB+70)continue;g.globalAlpha=.5*Math.min(1,o.t);g.fillStyle='#0d0c0c';g.beginPath();g.ellipse(o.x,o.y,o.r*1.15,o.r*.72,o.s,0,TAU);g.fill()}
 g.globalCompositeOperation='lighter';for(const o of OE.oel){if(o.y<-XT-40||o.y>H+XB+40||o.t<.5)continue;for(let i=0;i<2;i++){const w=Math.sin(lt*(5+i)+o.s*3+i*2.4),r=(9+5*w)*Math.min(1,o.r/24),x=o.x+Math.sin(o.s*7+i*2.3)*o.r*.62,y=o.y+Math.cos(o.s*5+i*1.9)*o.r*.34;g.globalAlpha=.4+.14*w;g.drawImage(S.fl,x-r,y-r*1.15,r*2,r*2.3)}}g.globalCompositeOperation='source-over';g.globalAlpha=1}
/* Abendrot auf dem Wasser: Das Meer färbt sich, die Maschinen bekommen nur einen Hauch davon */
function oeRot(k){const q=g.createLinearGradient(0,-XT,0,H+XB);q.addColorStop(0,`rgba(150,48,30,${.62*k})`);q.addColorStop(.62,`rgba(146,78,44,${.42*k})`);q.addColorStop(1,`rgba(58,74,54,${.4*k})`);full(q)}
function drawAbend(){if(!OE||!OE.rot)return;oeRot(OE.rot);g.fillStyle='#e0a566';const h=H+XT+XB;for(let i=0;i<46;i++){const y=(i*173.3+seaY*(.96+i%3*.02))%h-XT,u=(y+XT)/h,x=240+Math.sin(i*12.9)*(40+150*u),w=5+(i*7%11)+10*u;g.globalAlpha=OE.rot*(1-u*.75)*(.2+.2*Math.sin(lt*2.1+i*1.7));if(g.globalAlpha>0)g.fillRect(x-w/2,y,w,1.6)}g.globalAlpha=1}
function drawOelO(){if(OE&&OE.rot>0)oeRot(OE.rot*.22)}
function drawOelN(){if(!OE)return;for(const a of oeLeute())if(!a.lost&&(a.st==='fly'||a.st==='burn')&&onScr(a,-6)&&OE.ph!==1)T(a.name,a.x,a.y+a.d.r+17,11,'#cfc6b4','center')}
/* ---- Ausgang ---- */
function oeEnde(){const b=LEVELS[lvl].id;return{[b+'_heim']:oeDa().length,[b+'_treff']:OE.treff}}
/* Nachbesprechung: Wer nicht zurückkam, steht mit Namen da */
function oeRows(){const t=oeLeute().filter(a=>a.lost),k=al.find(isWm),z=[];if(t.length<4)for(const a of t)z.push([a.name+' und '+a.mann,'nicht zurück']);else for(let i=0;i<t.length;i+=2)z.push([t.slice(i,i+2).map(a=>a.name+', '+a.mann).join(', '),'nicht zurück']);
 return[['Bomber heimgekehrt',oeDa().length+' von '+oeLeute().length],...z,['Treffer der sechs',OE.treff],['Abschüsse'+(k?' Ren / Kōji':''),P.kills+(k?' / '+k.kills:'')],['Trefferquote',P.shots?Math.round(P.hits/P.shots*100)+' %':'–'],['Zustand der Maschine',Math.round(Math.max(0,P.hp/P.hpm)*100)+' %'],...OBS.filter(o=>o.st!=='verborgen').map(o=>['Mori und Abe heimgebracht',o.st==='ok'?'erfüllt':'verfehlt'])]}

/* ===== WIRKUNG: Rauchfahnen, Feuer, abfliegende Teile, Mündungsfeuer, Absturz mit Aufschlag im Wasser oder an Land ===== */
/* Effektarten in fx (k): 0 Feuerball, 1 Rauch, 2 Funke, 3 Druckwelle, 4 Flakwolke, 5 Aufblitzen, 6 Flamme, 7 Trümmerteil, 8 Mündungsfeuer, 9 Fontäne
   Alles gedämpft: kein greller Kern, Rauch dunkel, Wasser grauweiß. Zahl der Teilchen ist gedeckelt (FXMAX), damit ältere Handys mitkommen. */
const FXMAX=420;let wr=[];
const overLand=(x,y)=>TER.L?landAt(x,H+TER.D-y)>0.02:false;
/* Rauch eines beschädigten Flugzeugs: erst dünn und grau, schwer getroffen schwarz mit Flammen; die Fahne bleibt in der Luft stehen */
function dmgSmoke(x,y,f,dt,big=1){if(f>.6||film())return;const heavy=f<.3;
 if(R()<dt*(heavy?26:12))fx.push({x:x+rr(-3,3)*big,y:y+rr(-3,3)*big,vx:rr(-6,6),vy:V*.92,life:heavy?1.7:1.1,m:heavy?1.7:1.1,r:rr(6,10)*big*(heavy?1.2:.8),k:1,dk:heavy?1:0});
 if(heavy&&R()<dt*20)fx.push({x:x+rr(-2,2)*big,y:y+rr(-2,2)*big,vx:rr(-8,8),vy:V*.8,life:.22,m:.22,r:rr(4,7)*big,k:6})}
/* abfliegende Teile: dunkle Splitter, die sich drehen und nach unten wegfallen (werden kleiner) */
function debris(x,y,n=4,v=90){for(let i=0;i<n;i++){const a=rr(0,TAU),s=rr(.3,1)*v;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s+V*.5,life:rr(.7,1.4),m:1.4,r:rr(1.5,3.6),k:7,a:rr(0,TAU),sp:rr(-12,12),gs:1,gv:rr(.4,.8)})}}
/* Treffer an einem Flugzeug: Funken, Splitter, ein Hauch Rauch */
function hitFx(x,y,n=1){if(film())return;for(let i=0;i<3+2*n;i++){const a=rr(0,TAU),v=rr(80,220);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rr(.12,.3),m:.3,r:2,k:2})}debris(x,y,1+n,70);fx.push({x,y,vx:0,vy:V*.9,life:.7,m:.7,r:rr(5,8)*n,k:1})}
/* Mündungsfeuer: kurzes, mattes Aufblitzen an der Waffe */
function muzzle(x,y,r=4){if(film())return;fx.push({x,y,vx:0,vy:0,life:.05,m:.05,r,k:8})}
/* Fontäne beim Aufschlag im Wasser: grauweißer Ring und Gischt, die zurückfällt */
function splash(x,y,s=1){if(TER.C&&TER.L){wolkeAuf(x,y,s);return}snd(s>=1.5?'geysir':'splash',{x,y,rj:.1});fx.push({x,y,vx:0,vy:V,life:1.8,m:1.8,r:11*s,k:9});for(let i=0;i<6*s;i++){const a=rr(0,TAU),v=rr(10,40)*s;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+V,life:rr(.6,1.1),m:1.1,r:rr(4,8)*s,k:1,wt:1})}}
/* Aufschlag an Land: Feuerball, Trümmer, eine Rauchsäule, die eine Weile steht */
function groundHit(x,y,s=1){snd('crunch',{x,y,rj:.1});boom(x,y,.7*s);debris(x,y,4,60);for(let i=0;i<8;i++)ev.push({t:i*.22,f:()=>fx.push({x:x+rr(-5,5),y:y-i*1.2,vx:rr(-6,6),vy:V,life:2.6,m:2.6,r:rr(10,16)*s,k:1,dk:1})})}
/* Abschuss: die Maschine stürzt trudelnd, brennt und schlägt auf */
function wreck(e){const s=e.d.s;wr.push({s,x:e.x,y:e.y,vx:(e.vx||0)*.45,vy:(e.vy||0)*.45,rot:e.rot,spin:e.G?(e.x<240?-.22:.22):rr(-2.4,2.4),gs:e.gs||1,r:e.d.r,sink:e.d.sink,t:0,fire:R()<.8});debris(e.x,e.y,6,120)}
function upWrecks(dt){for(const w of wr){w.t+=dt;w.x+=w.vx*dt;w.y+=(w.vy+V*.55)*dt;w.vx*=1-dt*.6;w.vy*=1-dt*.6;w.rot+=w.spin*dt;w.gs-=dt*(w.sink||.24);
 if(R()<dt*30)fx.push({x:w.x+rr(-3,3),y:w.y+rr(-3,3),vx:rr(-5,5),vy:V*.92,life:1.6,m:1.6,r:rr(7,12)*w.gs,k:1,dk:1});
 if(w.fire&&R()<dt*24)fx.push({x:w.x+rr(-3,3),y:w.y,vx:rr(-6,6),vy:V*.7,life:.2,m:.2,r:rr(5,8)*w.gs,k:6});
 if(w.gs<=.36){w.dead=1;if(overLand(w.x,w.y))groundHit(w.x,w.y,w.r/26);else splash(w.x,w.y,w.r/26)}}
 wr=wr.filter(w=>!w.dead&&w.y<H+XB+80)}
function drawWrecks(){for(const w of wr){const s=S[w.s];if(!s)continue;const hq=Math.max(0,(w.gs-.3)/.7);
 rot(S[w.s+'s'],w.x+5+14*hq,w.y+8+22*hq,w.rot,.22*shK(w.x,w.y),w.gs);rot(s,w.x,w.y,w.rot,1,w.gs);rot(S[w.s+'s'],w.x,w.y,w.rot,.45,w.gs)}} // verrußt
function capFx(){if(fx.length>FXMAX)fx.splice(0,fx.length-FXMAX)}
/* Zeichnen der neuen Arten, aufgeteilt nach Mischmodus */
function drawFxAdd(f,u){if(f.k==6){g.globalAlpha=.5*(1-u);const r=f.r*(1-u*.4);g.drawImage(S.fl,f.x-r,f.y-r,r*2,r*2)}else if(f.k==8){g.globalAlpha=.7;g.drawImage(S.fl,f.x-f.r,f.y-f.r,f.r*2,f.r*2)}}
function drawFxNorm(f,u){if(f.k==7){g.save();g.translate(f.x,f.y);g.rotate(f.a);const q=Math.max(.2,f.gs);g.globalAlpha=Math.min(1,(1-u)*1.6);g.fillStyle='#211d19';g.fillRect(-f.r*q,-f.r*.45*q,f.r*2*q,f.r*.9*q);g.restore()}
 else if(f.k==9){const r=f.r*(1+u*2.4);g.globalAlpha=.3*(1-u);g.strokeStyle='rgb(176,188,188)';g.lineWidth=1.6*(1-u)+.4;g.beginPath();g.ellipse(f.x,f.y,r,r*.9,0,0,TAU);g.stroke(); // Ring auf dem Wasser
  const sd=f.sd??(f.sd=R()*100);for(let i=0;i<5;i++){const a=sd+i*1.37,q=f.r*(.25+.55*((sd*7+i*3.1)%1))*(1+u*.8),c=f.r*(.38+.2*((sd+i)%1))*(1.1-u*.5);g.globalAlpha=.32*(1-u)*(1-u);g.drawImage(S.fm,f.x+Math.cos(a)*q-c,f.y+Math.sin(a)*q-c,c*2,c*2)}}} // Gischt: unregelmäßige, grauweiße Ballen

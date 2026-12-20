/* ===== HANGAR ===== */
let shopNx=null,hs=0;
S.b4=glow(20,0,'#fff',.3,'#bff3ff',.6,'#38b6ff',1,'rgba(40,120,255,0)');
let ua=null;
const od=()=>ua&&ua.t=='od'?2:1,dmgM=()=>(1+.02*up('dmg'))*od(),critP=()=>.05+Math.min(.55,.004*up('crit')),critM=()=>1.5+Math.min(2.5,.02*up('critm')),dmx=()=>dmgM()*(R()<critP()?critM():1);
/* Ultima-Waffen: je Flugzeug 3 eigene, alle kosten Kristalle (ULC) */
const ULT={hornet:[{n:'Flächenbombe',d:'Löscht Gegnerfeuer, trifft alle',t:'nuke'},{n:'Bomberstaffel',d:'Teppichbomben auf 3 Bahnen',t:'carpet'},{n:'Overdrive',d:'8s doppelter Schaden und Feuerrate',t:'od'}],
 falcon:[{n:'Schockwellen',d:'3 Ringwellen aus Geschossen',t:'ring'},{n:'Zeitdehner',d:'5s fast alles verlangsamt',t:'freeze'},{n:'Schlagschatten',d:'Gegner 8s markiert: doppelter Schaden',t:'mark'}],
 kestrel:[{n:'Raketenregen',d:'24 zielsuchende Raketen',t:'rain'},{n:'Marschflugkörper',d:'Riesenschaden auf den stärksten Gegner',t:'cruise'},{n:'Napalm',d:'Alle Gegner brennen 6s',t:'napalm'}],
 aegis:[{n:'Bollwerk',d:'5s unverwundbar, Schild voll',t:'bastion'},{n:'Spiegelfeld',d:'4s Gegnerfeuer wird zurückgeworfen',t:'reflect'},{n:'Vernichtungsstrahl',d:'3s Dauerstrahl vor dir',t:'beam'}],
 tempest:[{n:'Gewittersturm',d:'4s Blitzeinschläge mit Kettensprung',t:'storm'},{n:'EMP-Impuls',d:'Betäubt alle 3s, löscht Gegnerfeuer',t:'emp'},{n:'Ionenfeld',d:'Heilt 40% HP, Schild voll',t:'repair'}]};
const ULC=[4,8,14],DSC=[5,10],DUR={od:8,freeze:5,bastion:5,reflect:4,beam:3,storm:4},ueq=id=>SAVE.ue[id]==null?-1:SAVE.ue[id],curU=()=>{const i=ueq(P.pl.id);return i>=0&&(SAVE.uo[P.pl.id]||[])[i]?ULT[P.pl.id][i]:null};
function uaTick(dt){if(!ua)return;ua.tm-=dt;const t=ua.t,m=ua.m;
 if(t=='bastion'){P.inv=Math.max(P.inv,.2);P.sh=P.shm}
 else if(t=='reflect'){for(const b of eb){b.dead=1;sh(b.x,b.y,-b.vx*.5,-Math.abs(b.vy)*1.2-200,Math.max(1,b.d*.5*m),1)}}
 else if(t=='beam'||t=='storm'){ua.k-=dt;if(ua.k<=0){ua.k=t=='beam'?.08:.14;
  if(t=='beam')en.forEach(e=>{if(!e.dead&&e.y<P.y&&Math.abs(e.x-P.x)<ua.w/2+e.d.r)hurt(e,4*m)});
  else{const c=en.filter(e=>!e.dead&&e.y>20);if(c.length){const e=c[R()*c.length|0];hurt(e,3*m);bolts.push(mkBolt(e.x+rr(-30,30),-10,e.x,e.y,1.3));chain(e,3*m)}}}}
 if(ua.tm<=0)ua=null}
function chain(e0,d){const U=SAVE.upg[P.pl.id]||{},cp=Math.min(.95,.4+.005*(U.chainp|0)),cr=Math.min(400,140+2*(U.chainr|0)),N=1+((U.chain|0)/8|0);let cur=e0,dm=d;const hit=new Set([e0]);
 for(let j=0;j<N;j++){if(R()>cp)break;let t=null,m=cr*cr;for(const e of en)if(!e.dead&&!e.armored&&!hit.has(e)&&e.y>0&&(e.x-cur.x)**2+(e.y-cur.y)**2<m){m=(e.x-cur.x)**2+(e.y-cur.y)**2;t=e}
  if(!t)break;dm*=.8;hurt(t,dm);hit.add(t);bolts.push(mkBolt(cur.x,cur.y,t.x,t.y,.8));cur=t}}
const SEFF={dmg:l=>`+${l*2}%`,crit:l=>`${(5+Math.min(55,l*.4)).toFixed(1)}%`,critm:l=>`x${(1.5+Math.min(2.5,l*.02)).toFixed(2)}`,rate:l=>`+${Math.min(100,l)}%`,engine:l=>`+${Math.min(60,l*.8).toFixed(1)}%`,hull:l=>`+${l*3}% HP`,armor:l=>`-${(100-10000/(100+l)).toFixed(1)}% Schaden`,shield:l=>`+${l*3}%`,srech:l=>`${(6+.15*l).toFixed(1)}/s`,ult:l=>`+${(l*1.5).toFixed(1)}%`,loot:l=>`+${l}% Gold`,chain:l=>`${1+(l/8|0)} Sprünge`,chainp:l=>`${Math.min(95,40+.5*l).toFixed(1)}%`,chainr:l=>`${Math.min(400,140+2*l)} px`,pierce:l=>`${Math.min(6,1+(l/6|0))} Gegner`,bsize:l=>`${Math.min(22,10+.3*l).toFixed(1)} px`,blast:l=>`${Math.min(90,34+1.2*l).toFixed(0)} px`,reload:l=>`${(.6/(1+Math.min(1,.015*l))).toFixed(2)} s`,focus:l=>`+${Math.round(100*Math.min(1.5,.5+.02*l))} %`,width:l=>`+${Math.min(10,.25*l).toFixed(1)} px`};
const DEFF={shot:l=>`${(.6+.05*l).toFixed(2)} Schaden`,homing:l=>`Rakete ${(2+.15*l).toFixed(1)}`,guard:l=>`Schild ${40+6*l}, +${(6+.5*l).toFixed(1)}/s`,medic:l=>`alle ${Math.max(15,40-.4*l).toFixed(0)}s, +${Math.min(40,8+.3*l).toFixed(0)}% HP`};
const drs=(c,m)=>spr(44,44,x=>{x.translate(22,22);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.arc(0,0,20,0,TAU);x.fill();x.fillStyle=lg(x,-14,-14,14,14,0,'#fff',1,c);x.beginPath();x.moveTo(0,-14);x.lineTo(15,8);x.lineTo(0,3);x.lineTo(-15,8);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=1.3;x.stroke();x.fillStyle='#223';x.beginPath();x.arc(0,-1,4.5,0,TAU);x.fill();x.fillStyle=c;if(m=='+'){x.fillRect(-1.5,-7,3,12);x.fillRect(-6,-2.5,12,3)}else if(m=='o'){x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(0,0,18,0,TAU);x.stroke()}else{x.fillRect(-9,-18,3,8);x.fillRect(6,-18,3,8)}});
S.dr_shot=drs('#d6b260');S.dr_homing=drs('#ff7a3c');S.dr_guard=drs('#4aa8ff','o');S.dr_medic=drs('#7fa86c','+');
const dCost=(id,l)=>Math.round(DRN[id].b*1.1**l);
function openShop(f){shopNx=f;hs=0;hv=sel;st='shop'}
function shopGo(){store();const f=shopNx;shopNx=null;if(f)f()}
function upDr(dt){if(st!='play'||P.dead>0)return;P.dr.forEach((d,i)=>{if(!d.id)return;const l=SAVE.dlv[d.id]||1;d.x+=(P.x+(i?58:-58)-d.x)*Math.min(1,dt*9);d.y+=(P.y+20-d.y)*Math.min(1,dt*9);d.cd-=dt;
 if(d.id=='shot'&&d.cd<=0){d.cd=Math.max(.08,.24-.004*l);sh(d.x,d.y-12,0,-850,(.6+.05*l)*dmx(),0)}
 else if(d.id=='homing'&&d.cd<=0){d.cd=Math.max(.35,.9-.01*l);sh(d.x,d.y-8,i?70:-70,-250,(2+.15*l)*dmx(),2)}
 else if(d.id=='guard'){d.en=Math.min(40+6*l,d.en+(6+.5*l)*dt);for(const b of eb)if(d.en>=b.d&&(b.x-d.x)**2+(b.y-d.y)**2<(28+3*l)**2){b.dead=1;d.en-=b.d;fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.2,m:.2,r:2,k:2})}}
 else if(d.id=='medic'){d.hl=(d.hl||0)+dt;if(d.hl>=Math.max(15,40-.4*l)){d.hl=0;if(P.hp<P.hpm){const h=Math.round(P.hpm*Math.min(.4,.08+.003*l));P.hp=Math.min(P.hpm,P.hp+h);tx.push({x:P.x,y:P.y-30,s:'+'+h+' HP',c:'#7fa86c',life:1.2})}}}})}
function drawDr(){if(ua&&ua.t=='beam'){g.globalCompositeOperation='lighter';g.fillStyle='rgba(120,230,255,.5)';g.fillRect(P.x-ua.w/2,0,ua.w,P.y-20);g.fillStyle='#fff';g.fillRect(P.x-ua.w/6,0,ua.w/3,P.y-20);g.globalCompositeOperation='source-over'}if(ua&&ua.t=='bastion'){g.strokeStyle='#d6b260';g.lineWidth=4;g.beginPath();g.arc(P.x,P.y,36,0,TAU);g.stroke()}P.dr.forEach(d=>{if(!d.id)return;g.drawImage(S['dr_'+d.id],d.x-22,d.y-22);if(d.id=='guard'&&d.en>=8){g.strokeStyle='rgba(120,200,255,.5)';g.lineWidth=2;g.beginPath();g.arc(d.x,d.y,28+3*(SAVE.dlv.guard||1),0,TAU);g.stroke()}})}
const ok=()=>tone(660,.1,'triangle',.05,1320);
const BM=[1,5,25];let hv=0,hsl=0,bmi=0;
function buyStat(k,U){let n=BM[bmi],bought=0;while(n--){const c=SC(k,U[k]|0);if(SAVE.gold<c)break;SAVE.gold-=c;U[k]=(U[k]|0)+1;bought=1}if(bought)ok()}
function shopTap(x,y){const p=PL[hv],id=p.id,own=SAVE.own[id],U=SAVE.upg[id]=SAVE.upg[id]||{};
 if(y>=700){if(hs)hs=0;else shopGo();return}
 if(hs==0){
  if(y>=120&&y<260){if(x<90)hv=(hv+PL.length-1)%PL.length;else if(x>390)hv=(hv+1)%PL.length}
  else if(y>=296&&y<340&&x>=140&&x<340){if(own)sel=hv;else if(SAVE.crystals>=p.cost){SAVE.crystals-=p.cost;SAVE.own[id]=1;sel=hv;ok()}}
  else if(own){
   if(y>=350&&y<412){const l=U.main|0;if(x>=346&&l<5&&SAVE.crystals>=STAGEC[l]){SAVE.crystals-=STAGEC[l];U.main=l+1;ok()}}
   else if(y>=420&&y<482){const s=x<240?0:1,n=U.ds|0;if(s>=n){if(s==n&&SAVE.crystals>=DSC[s]){SAVE.crystals-=DSC[s];U.ds=n+1;ok()}}else{hsl=s;hs=2}}
   else if(y>=490&&y<552)hs=3;
   else if(y>=560&&y<622)hs=1}}
 else if(hs==1){if(y>=92&&y<126&&x>=340)bmi=(bmi+1)%3;else Object.keys(Object.assign({},STATS,WST[WP[p.w].id]||{})).forEach((k,i)=>{const ry=140+i*40;if(x>=366&&y>=ry+3&&y<ry+35)buyStat(k,U)})}
 else if(hs==2)Object.keys(DRN).forEach((d,i)=>{const ry=130+i*100,D=DRN[d];if(x<330)return;
  if(y>=ry+6&&y<ry+44){if(!SAVE.dr[d]){if(SAVE.crystals>=D.cost){SAVE.crystals-=D.cost;SAVE.dr[d]=1;SAVE.dlv[d]=1;ok()}}else{const l=SAVE.dlv[d]||1;if(SAVE.gold>=dCost(d,l)){SAVE.gold-=dCost(d,l);SAVE.dlv[d]=l+1;ok()}}}
  else if(y>=ry+48&&y<ry+86&&SAVE.dr[d]){const pd=SAVE.pdsl[id]=SAVE.pdsl[id]||[null,null];if(pd[hsl]==d)pd[hsl]=null;else{if(pd[1-hsl]==d)pd[1-hsl]=null;pd[hsl]=d}}});
 else ULT[id].forEach((u,i)=>{const ry=130+i*120;if(x>=330&&y>=ry+30&&y<ry+74){const uo=SAVE.uo[id]=SAVE.uo[id]||[0,0,0];if(uo[i])SAVE.ue[id]=i;else if(SAVE.crystals>=ULC[i]){SAVE.crystals-=ULC[i];uo[i]=1;SAVE.ue[id]=i;ok()}}});
 store()}
/* Knöpfe: dunkles Metall mit farbigem Rahmen, gedeckt statt knallig */
const btn=(x,y,w,h,s,on,c)=>{const k=c||'#d6b260';g.beginPath();g.roundRect(x,y,w,h,6);g.fillStyle=on?'rgba(16,19,22,.94)':'rgba(255,255,255,.04)';g.fill();if(on){g.globalAlpha=.13;g.fillStyle=k;g.fill();g.globalAlpha=1}g.strokeStyle=on?k:'rgba(255,255,255,.13)';g.lineWidth=on?1.6:1;g.stroke();T(s,x+w/2,y+h/2+6,15,on?k:'#5f6a73','center')};
const box=(x,y,w,h)=>{g.fillStyle='rgba(255,255,255,.055)';g.beginPath();g.roundRect(x,y,w,h,6);g.fill();g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=1;g.stroke()};
function shopR(){need3(PL[hv].s,false);const p=PL[hv],id=p.id,own=SAVE.own[id],U=SAVE.upg[id]||{};g.fillStyle='rgba(7,9,11,.94)';g.fillRect(0,0,W,H);T('HANGAR',240,40,30,'#d6b260','center');T('● '+SAVE.gold,150,68,18,'#d6b260','center');T('◆ '+SAVE.crystals,330,68,18,'#93c4cf','center');
 if(hs==0){T('◀',44,200,34,'#d6b260','center');T('▶',436,200,34,'#d6b260','center');if(!own)g.globalAlpha=.55;g.drawImage(S[p.s],165,100,150,150);g.globalAlpha=1;
  T(p.n,240,268,24,sel==hv?'#d6b260':'#fff','center');T(WP[p.w].n+' · HP '+p.hp+' · Schild '+p.sh+' · '+p.d,240,288,12,'#b4bec6','center');
  btn(140,296,200,44,own?(sel==hv?'GEWÄHLT':'WÄHLEN'):'◆ '+p.cost+' KAUFEN',own?sel!=hv:SAVE.crystals>=p.cost,own?'#93c4cf':0);
  if(!own)T('Zum Aufrüsten erst kaufen',240,400,14,'#7f8b94','center');
  else{const l=U.main|0;box(14,350,452,62);T('Hauptwaffe: '+WP[p.w].n,28,376,16);T('Ausbaustufe '+(l+1)+'/6',28,398,12,'#b4bec6');btn(346,361,120,40,l>=5?'MAX':'◆ '+STAGEC[l],l<5&&SAVE.crystals>=STAGEC[l]);
   const n=U.ds|0,pd=SAVE.pdsl[id]||[];[0,1].forEach(s=>{const x=14+s*232,d=pd[s];box(x,420,220,62);if(s>=n){T('Drohnenplatz '+(s+1),x+12,446,14);T(s==n?'◆ '+DSC[s]+' freischalten':'gesperrt',x+12,468,12,s==n&&SAVE.crystals>=DSC[s]?'#d6b260':'#7f8b94')}else if(d&&SAVE.dr[d]){g.drawImage(S['dr_'+d],x+6,429,44,44);T(DRN[d].n,x+58,448,15);T('Stufe '+(SAVE.dlv[d]||1),x+58,468,12,'#b4bec6')}else{T('Platz '+(s+1)+': leer',x+12,446,14);T('Tippen zum Ausrüsten',x+12,468,11,'#b4bec6')}});
   const ui=ueq(id),u=ui>=0&&(SAVE.uo[id]||[])[ui]?ULT[id][ui]:null;box(14,490,452,62);if(u){g.save();g.translate(46,521);uIco(g,u.t,22);g.restore()}const ux=u?78:28;T('Ultima: '+(u?u.n:'keine gekauft'),ux,516,16,'#d6b260');T(u?u.d:'Tippen zum Kaufen (ab ◆ '+ULC[0]+')',ux,538,11,'#b4bec6');T('▸',448,528,22,'#d6b260','center');
   box(14,560,452,62);T('Werte aufrüsten (Gold)',28,586,16);T('Schaden, Crit, HP, Schild, Rüstung …',28,608,11,'#b4bec6');T('▸',448,598,22,'#d6b260','center')}}
 else if(hs==1){T(p.n+' – Werte',240,100,16,'#fff','center');btn(340,92,126,34,'Kauf ×'+BM[bmi],1,'#9aa7b0');Object.entries(Object.assign({},STATS,WST[WP[p.w].id]||{})).forEach(([k,d],i)=>{const y=140+i*40,l=U[k]|0;box(14,y,452,36);T(d.n,24,y+15,13);T('Lv '+l+' · '+SEFF[k](l)+' → '+SEFF[k](l+1),24,y+30,10,'#b4bec6');btn(366,y+3,100,30,'● '+SC(k,l),SAVE.gold>=SC(k,l))})}
 else if(hs==2){T('Drohne für Platz '+(hsl+1)+' – '+p.n,240,100,16,'#fff','center');const pd=SAVE.pdsl[id]||[];Object.keys(DRN).forEach((d,i)=>{const y=130+i*100,D=DRN[d],o=SAVE.dr[d],l=SAVE.dlv[d]||1;box(14,y,452,92);g.drawImage(S['dr_'+d],22,y+24,44,44);T(D.n,76,y+28,18);T(D.d,76,y+48,12,'#b4bec6');T(o?'Stufe '+l+' · '+DEFF[d](l):'Nicht gekauft',76,y+70,12,'#d6b260');
   btn(330,y+6,136,38,!o?'◆ '+D.cost:'● '+dCost(d,l),!o?SAVE.crystals>=D.cost:SAVE.gold>=dCost(d,l));if(o)btn(330,y+48,136,38,pd[hsl]==d?'ENTFERNEN':'AUSRÜSTEN',1,pd[hsl]==d?'#9aa7b0':'#93c4cf')})}
 else{T('Ultima-Waffen – '+p.n,240,100,16,'#fff','center');const uo=SAVE.uo[id]||[0,0,0];ULT[id].forEach((u,i)=>{const y=130+i*120,o=uo[i],e=ueq(id)==i;box(14,y,452,110);g.save();g.translate(50,y+55);if(!o)g.globalAlpha=.45;uIco(g,u.t,27);g.restore();T(u.n,86,y+30,18,'#d6b260');T(u.d,86,y+56,11,'#b4bec6');T(o?'Freigeschaltet':'Gesperrt',86,y+80,12,o?'#7fa86c':'#7f8b94');btn(330,y+30,136,44,o?(e?'GEWÄHLT':'AUSRÜSTEN'):'◆ '+ULC[i],o?!e:SAVE.crystals>=ULC[i],o?'#93c4cf':0)})}
 btn(90,712,300,52,hs?'ZURÜCK':'WEITER',1,'#93c4cf')}

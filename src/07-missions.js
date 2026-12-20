/* ===== MISSIONSWAHL & SCHWIERIGKEIT ===== */
let dif=0,fc=0;const DNAME=['LEICHT','NORMAL','SCHWER'],DIF=[{hp:1,fr:1,bv:1,cr:1,dm:1},{hp:1.35,fr:.8,bv:1.12,cr:1.5,dm:1.3},{hp:1.8,fr:.62,bv:1.25,cr:2.2,dm:1.7}];
const lvUnl=i=>i==0||(SAVE.prog[i-1]|0)>0;
function openSelect(){lvl=0;st='lsel';store()}
function startMission(i,d){if(typeof need3==='function')need3(PL[SAVE.own[PL[sel].id]?sel:0].s,true);terPrefetch(i);if(!SAVE.own[PL[sel].id])sel=0;P=newP(PL[sel]);lvl=i;dif=d;store();let l=[];if(i==0&&!SAVE.intro){l=STORY.intro;SAVE.intro=1}if(!(SAVE.prog[i]|0))l=l.concat(LEVELS[i].pre);if(l.length)cut(l,startLevel);else startLevel()}
function lselTap(x,y){if(y>=724){if(x<240)openShop(()=>{st='lsel'},0);else st='title';return}
 LEVELS.forEach((L,i)=>{const cy=100+i*190;if(!lvUnl(i)||y<cy+96||y>=cy+152)return;for(let j=0;j<3;j++){const bx=24+j*148;if(x>=bx&&x<bx+136&&j<=(SAVE.prog[i]|0))startMission(i,j)}})}
function lselR(){g.fillStyle='rgba(2,14,28,.93)';g.fillRect(0,0,W,H);T('MISSION WÄHLEN',240,46,30,'#ffd34d','center');T(PL[sel].n+'  ·  ● '+SAVE.gold+'  ·  ◆ '+SAVE.crystals,240,76,17,'#7fe8ff','center');
 LEVELS.forEach((L,i)=>{const y=100+i*190,u=lvUnl(i),pg=SAVE.prog[i]|0;g.fillStyle='rgba(255,255,255,.07)';g.strokeStyle=u?'rgba(255,211,77,.5)':'rgba(255,255,255,.15)';g.lineWidth=2;g.beginPath();g.roundRect(14,y,452,170,14);g.fill();g.stroke();
  T('STAGE '+(i+1)+' · '+L.name,28,y+38,22,u?'#fff':'#6f8296');
  if(!u){T('Schließe die vorherige Stage ab',28,y+80,15,'#8fa6ba');return}
  T(pg?'Geschafft: '+DNAME[pg-1]:'Neu',28,y+68,14,'#bfe3ff');
  for(let j=0;j<3;j++){const bx=24+j*148,ok=j<=pg,dn=j<pg;g.fillStyle=dn?'rgba(255,211,77,.25)':ok?'#ffd34d':'rgba(255,255,255,.1)';g.strokeStyle=dn?'#ffd34d':'rgba(255,255,255,.2)';g.beginPath();g.roundRect(bx,y+96,136,56,10);g.fill();g.stroke();T((dn?'✓ ':'')+DNAME[j],bx+68,y+131,18,ok&&!dn?'#10253a':ok?'#ffd34d':'#6f8296','center')}});
 g.fillStyle='#7fe8ff';g.beginPath();g.roundRect(20,730,210,48,12);g.fill();g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.roundRect(250,730,210,48,12);g.fill();T('HANGAR',125,764,22,'#10253a','center');T('ZURÜCK',355,764,22,'#fff','center')}

/* ===== MISSIONSWAHL & SCHWIERIGKEIT ===== */
let dif=0,fc=0;const DNAME=['LEICHT','NORMAL','SCHWER'],DIF=[{hp:1,fr:1,bv:1,cr:1,dm:1},{hp:1.35,fr:.8,bv:1.12,cr:1.5,dm:1.3},{hp:1.8,fr:.62,bv:1.25,cr:2.2,dm:1.7}];
const lvUnl=i=>i==0||(SAVE.prog[i-1]|0)>0;
function openSelect(){lvl=0;st='lsel';store()}
/* Endgegner-Bilder eines Levels früh anstellen (große Bilder, die beim Start nicht vorgerendert werden) */
function prefBoss(i){if(typeof needArt!=='function')return;for(const w of expand(LEVELS[i]))if(EN[w.ty].boss)[EN[w.ty].s,...(EN[w.ty].parts||[]).map(p=>p.s)].forEach(k=>needArt(k,false))}
function startMission(i,d){if(typeof need3==='function')need3(PL[SAVE.own[PL[sel].id]?sel:0].s,true);terPrefetch(i);prefBoss(i);if(!SAVE.own[PL[sel].id])sel=0;P=newP(PL[sel]);lvl=i;dif=d;store();let l=[];if(i==0&&!SAVE.intro){l=STORY.intro;SAVE.intro=1}l=l.concat(LEVELS[i].pre||[]);if(l.length)cut(l,startLevel);else startLevel()}
function lselTap(x,y){if(y>=724){if(x<240)openShop(()=>{st='lsel'},0);else st='title';return}
 LEVELS.forEach((L,i)=>{const cy=88+i*126;if(!lvUnl(i)||y<cy+60||y>=cy+108)return;for(let j=0;j<3;j++){const bx=24+j*148;if(x>=bx&&x<bx+136&&j<=(SAVE.prog[i]|0))startMission(i,j)}})}
function lselR(){g.fillStyle='rgba(7,9,11,.93)';g.fillRect(0,0,W,H);T('MISSION WÄHLEN',240,46,30,'#d6b260','center');T(PL[sel].n+'  ·  ● '+SAVE.gold+'  ·  ◆ '+SAVE.crystals,240,76,17,'#93c4cf','center');
 LEVELS.forEach((L,i)=>{const y=88+i*126,u=lvUnl(i),pg=SAVE.prog[i]|0;g.fillStyle='rgba(255,255,255,.07)';g.strokeStyle=u?'rgba(214,178,96,.5)':'rgba(255,255,255,.15)';g.lineWidth=1.5;g.beginPath();g.roundRect(14,y,452,118,6);g.fill();g.stroke();
  T('STAGE '+(i+1)+' · '+L.name,28,y+28,19,u?'#fff':'#5f6a73');
  if(!u){T('Schließe die vorherige Stage ab',28,y+64,14,'#7f8b94');return}
  T((pg?'Geschafft: '+DNAME[pg-1]:'Neu')+(L.layer?'  ·  '+L.layer:''),28,y+48,12,'#b4bec6');
  for(let j=0;j<3;j++){const bx=24+j*148,ok=j<=pg,dn=j<pg;btn(bx,y+60,136,46,(dn?'✓ ':'')+DNAME[j],ok,dn?'#9aa07a':0)}});
 btn(20,730,210,48,'HANGAR',1,'#93c4cf');btn(250,730,210,48,'ZURÜCK',1,'#9aa7b0')}

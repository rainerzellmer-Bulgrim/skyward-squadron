/* ===== STATE ===== */
let st='title',sel=0,lvl=0,lt=0,si=0,script=[],P,boss=null,shk=0,flash=0,warn=0,banner=0,hi=0,bonus=0,last=0,drag=null;
let pb=[],eb=[],en=[],pk=[],fx=[],tx=[],ev=[],cs=[],seaY=0,foamY=0,ctm=0,V=70;
/* Spielstand: Kristalle, Upgrades pro Flugzeug, freigeschaltete Level, Rekord, Flugzeugwahl */
let SAVE={v:1,hi:0,crystals:0,sel:0,upg:{},prog:[0,0,0],intro:0,own:{hornet:1},dr:{},dlv:{},pdsl:{},uo:{},ue:{}};
try{const r=JSON.parse(localStorage.getItem('sq_save')||'null');if(r&&r.v==1)SAVE={...SAVE,...r};else SAVE.hi=+localStorage.getItem('sq_hi')||0}catch(e){}
if(SAVE.gold==null){SAVE.gold=SAVE.crystals|0;SAVE.crystals=0}
hi=SAVE.hi;sel=PL[SAVE.sel|0]&&SAVE.own[PL[SAVE.sel|0].id]?SAVE.sel|0:0;
const store=()=>{SAVE.hi=hi;SAVE.sel=sel;try{localStorage.setItem('sq_save',JSON.stringify(SAVE))}catch(e){}};
const upf=(id,k)=>((SAVE.upg[id]||{})[k])|0,up=k=>upf(P.pl.id,k);
const ang=e=>Math.atan2(P.y-e.y,P.x-e.x);
let ED=10;const eShot=(x,y,a,v,k=0)=>eb.push({x,y,vx:Math.cos(a)*v*DIF[dif].bv,vy:Math.sin(a)*v*DIF[dif].bv,k,d:Math.max(1,Math.round(ED*(LEVELS[lvl].dm||1)*DIF[dif].dm*rr(.9,1.1)))});
function newP(pl){const ps=k=>upf(pl.id,k),hp=Math.round(pl.hp*(1+.03*ps('hull'))),sh=Math.round(pl.sh*(1+.03*ps('shield')));return{pl,x:240,y:700,tx:240,ty:700,hp,hpm:hp,sh,shm:sh,sht:0,bombs:pl.bombs,w:pl.w,inv:2,cd:0,bcd:0,score:0,dead:0,tilt:0,dr:[]}}
function startGame(){openSelect()}
function startLevel(){script=expand(LEVELS[lvl]);V=70;terStart(lvl);si=0;lt=0;pb=[];eb=[];en=[];pk=[];fx=[];tx=[];ev=[];boss=null;banner=3;st='play';ua=null;if(!curU())P.bombs=0;P.inv=2;P.dr=[0,1].map(i=>{const d=(SAVE.pdsl[P.pl.id]||[])[i];return{id:d&&SAVE.dr[d]&&upf(P.pl.id,'ds')>i?d:null,x:P.x+(i?58:-58),y:P.y+18,cd:0,en:60}});P.x=P.tx=240;P.y=P.ty=700}
function action(){if(st=='title')startGame();else if(st=='over'){openSelect()}else if(st=='clear'){const L=LEVELS[lvl],f=()=>openShop(()=>{lvl=0;st='lsel'},1);const pl=(L.post||[]).concat(L.fin&&fc?STORY.end:[]);if(pl.length)cut(pl,f);else f()}else if(st=='talk')adv();else if(st=='shop')shopGo()}
function pause(){if(st=='play')st='pause';else if(st=='pause')st='play'}
function saveHi(){if(P.score>hi)hi=P.score;store()}

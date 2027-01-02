/* ===== ZUSTAND ===== */
let st='wahl',sel=0,lvl=0,lt=0,si=0,script=[],P,boss=null,shk=0,flash=0,warn=0,banner=0,hi=0,last=0,drag=null,dif=1;
let pb=[],eb=[],en=[],pk=[],fx=[],tx=[],ev=[],cs=[],al=[],seaY=0,foamY=0,ctm=0,V=70,VT=70,RAD=null,RES=null,home=0,OBS=[],OBJB=null;
/* Spielstand (Version 1 bleibt): Felder der Arcade-Fassung bleiben unangetastet erhalten.
   Kampagne: cp[i] = beste geschaffte Schwierigkeit + 1 je Mission, kills = Abschüsse insgesamt, dif = gewählte Schwierigkeit.
   Geschichte (sto): at = nächster Schritt ('s:szene' oder 'm:mission'), f = Werte und Ausgänge, log = Weg durch die Geschichte, snap = Stand am Szenenanfang */
let SAVE={v:1,hi:0,cp:[],kills:0,dif:1,ci:0,sto:{at:null,f:{},log:[]}};
try{const r=JSON.parse(localStorage.getItem('sq_save')||'null');if(r&&r.v==1)SAVE={...SAVE,...r}}catch(e){}
if(!Array.isArray(SAVE.cp))SAVE.cp=[];SAVE.mst='hanga'; // Holzschnitt ist der Stil des Spiels
if(!SAVE.sto||typeof SAVE.sto!=='object')SAVE.sto={at:null,f:{},log:[]};SAVE.sto.f=SAVE.sto.f||{};SAVE.sto.log=SAVE.sto.log||[];dif=cl2(SAVE.dif|0,0,2);
const store=()=>{SAVE.dif=dif;try{localStorage.setItem('sq_save',JSON.stringify(SAVE))}catch(e){}};
const ang=e=>Math.atan2(P.y-e.y,P.x-e.x);
/* Gegnerfeuer: ED = Schaden des Schützen (bd), wirkt auf Spieler und Verbündete */
let ED=8;const eShot=(x,y,a,v,k=0)=>(snd(film()?'kamera':'en50',{x,y,rj:.1}),eb.push({...(film()?{fm:1}:{}),x,y,vx:Math.cos(a)*v*DIF[dif].bv,vy:Math.sin(a)*v*DIF[dif].bv,k,d:ED*DIF[dif].dm*rr(.9,1.1)}));
function newP(pl){return{pl,x:240,y:700,tx:240,ty:700,hp:pl.hp,hpm:pl.hp,inv:2,mg:pl.mg.ammo,ca:pl.can.ammo,mc:0,cc:0,cf:0,dead:0,tilt:0,vx:0,vy:0,kills:0,shots:0,hits:0}}
function startLevel(){if(typeof stimmeStop==='function')stimmeStop();const L=LEVELS[lvl];if(typeof prefM==='function')prefM(lvl);else if(typeof setEra==='function')setEra(eraOf(L));script=expand(L);if(typeof sigClose==='function')sigClose();V=VT=L.v||70;terStart(lvl);si=0;lt=0;pb=[];eb=[];en=[];pk=[];fx=[];tx=[];ev=[];boss=null;banner=3.5;RAD=null;RES=null;home=0;ZW=ZWK=null;zgInit(L);lzInit(L);riInit(L);feInit(L);swInit(L);siInit(L);koInit(L);keInit(L);gbInit(L);uebInit(L);oeInit(L);adInit(L);kfInit(L);st='play';
 P=newP(PL.find(p=>p.id===L.pl)||PL[0]);gkInit(L);lfInit(L);al=makeAllies(L);bzInit(L);GRPS.clear();JST.jg=JST.fl=0;SPR=null;THACH=0;wr=[];drag=null;OBJB=null;OBS=(L.objs||[]).map(o=>({...o,st:o.hidden?'verborgen':'aktiv',c:0}));
 if(L.takeoff){P.to=P.to0=3.4;P.x=P.tx=L.takeoff.x;P.y=P.ty=H-50}} // Start unter Beschuss: Ren rollt an und hebt ab
/* Mission beenden: ok = Auftrag erfüllt, why = Grund beim Scheitern */
function endMission(ok,why){if(st!=='play')return;const L=LEVELS[lvl],n=L.goal&&L.goal.ally?al.filter(a=>gAl(a,L.goal)):[],sh=L.goal&&L.goal.t==='ships'?ownShips():null;
 const swf=LF?lfEnde():GK?gkEnde():GB?gbEnde():KE?keEnde():KO?koEnde():SI?siEnde(why):SW?swEnde(why):OE?oeEnde():AD?adEnde():KF?kfEnde():0;objFinish();const wk=al.find(isWm);RES={ok,why,kills:P.kills,wk:wk?wk.kills:ZWK,...(al.some(a=>a.jagd)?{jg:JST.jg,fl:JST.fl,jl:al.filter(a=>a.jagd&&a.lost).length}:{}),wn:(wk&&wk.who==='koji')||ZWK!=null?'Kōji':'Rottenflieger',shots:P.shots,hits:P.hits,mg:P.mg,ca:P.ca,hp:Math.max(0,P.hp/P.hpm),allies:n.filter(a=>!a.lost).length,of:n.length,ships:sh&&sh.left,sof:sh&&sh.all,...(UEB?{ueb:UEB.d?UEB.d.p:[0,0],wer:CH[L.duell.w].n,sack:UEB.sack}:{}),...(BZ?{rows:bzRows()}:LF?{rows:lfRows()}:GK?{rows:gkRows()}:GB?{rows:gbRows()}:KE?{rows:keRows()}:KO?{rows:koRows()}:SI?{rows:siRows()}:OE?{rows:oeRows()}:AD?{rows:adRows()}:{}),obs:OBS.filter(o=>o.st!=='verborgen').map(o=>({id:o.id,t:o.t,st:o.st}))};
 if(swf)RES.f=swf;
 if(ok){SAVE.cp[lvl]=Math.max(SAVE.cp[lvl]|0,dif+1);if(!L.drill)SAVE.kills=(SAVE.kills|0)+P.kills;store();st='debrief';if(typeof stimmeBericht==='function')stimmeBericht()}
 else{eb=[];st='over'}}
function action(){if(st=='wahl')wahlTaste('Enter');else if(st=='title')titleTap(240,580);else if(st=='debrief'){if(typeof stimmeTipp==='function'&&stimmeTipp())return;snd('klack');afterMission('win')}else if(st=='manga')mTap(240,400);else if(st=='k2')K2.buehne.tipp(240,400)}
function pause(){if(st=='play')st='pause';else if(st=='pause')st='play'}

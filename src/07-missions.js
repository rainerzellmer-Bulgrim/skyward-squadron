/* ===== TITEL, LOGBUCH UND MISSIONSABLAUF ===== */
/* Knopf: ok = wählbar, c = Akzentfarbe */
function btn(x,y,w,h,s,ok=1,c='#b89a5a'){g.fillStyle=ok?'rgba(184,154,90,.1)':'rgba(255,255,255,.03)';g.strokeStyle=ok?c:'rgba(255,255,255,.12)';g.lineWidth=1.5;g.beginPath();g.roundRect(x,y,w,h,5);g.fill();g.stroke();T(s,x+w/2,y+h/2+6,16,ok?'#ece6da':'#5c5a55','center')}
const playable=i=>!!(LEVELS[i]&&LEVELS[i].script),RN={win:'Sieg',lose:'Niederlage',down:'Abgeschossen'};
/* Logbuch: der eigene Weg durch die Geschichte (Missionen mit Ausgang, Entscheidungen) */
const LY0=150,LY1=700;let cy=0,cdrag=null,newAsk=0;
function logRows(){const r=[];let y=0;for(const e of SAVE.sto.log){if(e.m){const L=LEVELS.find(L=>L.id===e.m)||{};r.push({e,L,y,h:46});y+=46}else{r.push({e,y,h:26});y+=26}}return{r,h:y}}
const cyMax=()=>Math.max(0,logRows().h-(LY1-LY0)+12);
function openLog(){st='log';RPL=0;newAsk=0;store();cy=cyMax()}
function campDown(x,y,id){if(y>=LY0&&y<LY1)cdrag={id,y0:y,c0:cy,m:0};else campTap(x,y)}
function campMove(x,y,id){if(!cdrag||cdrag.id!==id)return;if(Math.abs(y-cdrag.y0)>8)cdrag.m=1;if(cdrag.m)cy=cl2(cdrag.c0-(y-cdrag.y0),0,cyMax())}
function campUp(x,y,id){const d=cdrag;cdrag=null;if(!d||d.id!==id||d.m)return;const q=y-LY0+cy,r=logRows().r.find(r=>r.e.m&&q>=r.y&&q<r.y+r.h);if(r)replayM(r.e.m)}
/* Eine geflogene Mission aus dem Logbuch noch einmal fliegen: ändert nichts an der Geschichte (RPL) */
let RPL=0;
function replayM(id){const i=LEVELS.findIndex(L=>L.id===id);if(!playable(i))return;snd('klack');lvl=i;terPrefetch(i);prefM(i);startLevel();RPL=1}
/* Pause: weiter, neu starten oder hinaus (die Geschichte wartet an der Missionskarte) */
function pauseTap(x,y){if(x<90||x>=390)return;if(y>=380&&y<436){snd('tok',{v:.5});pause()}else if(y>=452&&y<508){snd('klack');startLevel()}else if(y>=524&&y<580){snd('klack');eb=[];pb=[];en=[];if(RPL)openLog();else st='title'}}
function campTap(x,y){
 if(y>=88&&y<132){for(let j=0;j<3;j++)if(x>=24+j*148&&x<160+j*148){dif=j;store();snd('tok')}return}
 if(y>=716&&y<772){snd('klack');if(x<160){st='title';return}if(x<320){if(newAsk){newCampaign()}else newAsk=1;return}if(endeZu())return;resume()}}
function campR(){full('rgba(8,8,9,.94)');const q=g.createLinearGradient(0,-XT,0,220);q.addColorStop(0,'rgba(124,42,32,.38)');q.addColorStop(1,'rgba(124,42,32,0)');g.fillStyle=q;g.fillRect(0,-XT,W,220+XT);
 T('LOGBUCH',240,48,28,'#e8e2d4','center');T('Oberleutnant zur See Ren Takigawa · Jagdgruppe Shirasagi',240,74,12,'#9a9a90','center');
 for(let j=0;j<3;j++)btn(24+j*148,88,136,40,DNAME[j],1,j===dif?'#d0b070':'rgba(184,154,90,.35)');
 g.save();g.beginPath();g.rect(0,LY0,W,LY1-LY0);g.clip();const R=logRows();if(!R.r.length)T('Noch keine Einträge.',240,LY0+40,15,'#7a7870','center');
 for(const r of R.r){const y=LY0+r.y-cy;if(y<LY0-60||y>LY1)continue;
  if(r.e.m){const n=LEVELS.slice(0,LEVELS.indexOf(r.L)+1).filter(L=>!L.alt).length;g.fillStyle='rgba(255,255,255,.05)';g.fillRect(14,y+4,452,38);g.fillStyle=r.e.r==='win'?r.L.still?'#8a8a82':'#8a9a6a':'#b04a3a';g.fillRect(14,y+4,4,38);
   T(String(n).padStart(2,'0'),28,y+30,18,'#b89a5a');T(r.L.name||'',66,y+24,15,'#ece6da');T(r.L.date||'',66,y+38,11,'#8a8a82');T('↻',446,y+31,17,'#8a7a5a','center');T(r.L.still&&r.e.r==='win'?(r.e.w||r.L.wort||'Berichtet'):RN[r.e.r]||'',428,y+30,13,r.e.r==='win'?r.L.still?'#9a9a90':'#9aa07a':'#c45a4c','right')}
  else{g.font='italic 13px Georgia,serif';g.fillStyle='#bdb4a2';g.textAlign='left';g.fillText('› '+r.e.c,66,y+18)}}
 g.restore();const m=cyMax();if(m>0){const h=(LY1-LY0)*(LY1-LY0)/(LY1-LY0+m);g.fillStyle='rgba(184,154,90,.35)';g.fillRect(470,LY0+(LY1-LY0-h)*cy/m,3,h)}
 const end=endeZu();btn(16,716,136,52,'TITEL',1,'#7a7870');btn(162,716,152,52,newAsk?'WIRKLICH NEU?':'NEUE KAMPAGNE',1,newAsk?'#b04a3a':'#7a7870');btn(324,716,140,52,end?'ZU ENDE':SAVE.sto.at?'WEITER':'BEGINNEN',!end)}
/* Titel: Fortsetzen oder neu beginnen, Logbuch, zurück zur Auswahl der Kampagne (src/13-wahl.js) */
function titleTap(x,y){if(x<90||x>=390)return;if(y>=560&&y<616){snd('klack');resume()}else if(y>=632&&y<688){snd('klack');openLog()}else if(y>=700&&y<742){snd('klack');wahlAuf(-1)}}
/* Gescheitert: neu versuchen oder die Niederlage annehmen (die Geschichte geht weiter) */
function overTap(x,y){if(y>=500&&y<552){snd('klack');if(x<240)startLevel();else afterMission(RES&&(RES.why==='Abgeschossen'||RES.why==='Notwasserung')?'down':'lose')}}
/* Bilder einer Mission vorziehen: Flugzeuge, Schiffe und Verbündete aus dem Drehbuch */
function prefM(i){if(typeof needArt!=='function')return;const L=LEVELS[i],ks=new Set();setEra(eraOf(L));if(typeof need3==='function'){if(L.last)need3(L.last.leicht,true);need3((PL.find(p=>p.id===L.pl)||PL[0]).s,true)}for(const s of L.script||[])if(s.ty){ks.add(EN[s.ty].s);if(EN[s.ty].ts)ks.add(EN[s.ty].ts)}if(L.zwei)ks.add(EN[L.zwei.ty].s);for(const s of L.script||[])if(s.fn==='flotte')for(const[k]of s.s){ks.add(EN[k].s);if(EN[k].ts)ks.add(EN[k].ts)}for(const a of L.allies||[])ks.add(AL[a.k].s);for(const d of(L.terrain.defs||[])){ks.add(EN[d[0]].s);ks.add(EN[d[0]].ts)}for(const d of(L.terrain.own||[])){ks.add(AL[d[0]].s);ks.add(AL[d[0]].ts)}for(const k of L.art||[])ks.add(k);ks.forEach(k=>k&&ARTS[k]&&needArt(k,true))}
/* Mission aus dem Drehbuch starten; nach dem Ende geht es in der Szene after weiter */
function startMissionId(id){const i=LEVELS.findIndex(L=>L.id===id);if(i<0||!playable(i)){mEnd(SAVE.sto.done||'akt1');return}lvl=i;RPL=0;store();startLevel()}
function afterMission(r){if(RPL){RPL=0;openLog();return}const L=LEVELS[lvl],f=SAVE.sto.f,id=L.base||L.id;f[id]=r;Object.assign(f,RES&&RES.f||{});if(!L.still)f.ruf=(+f.ruf||0)+(r==='win'?1:-1);SAVE.sto.log.push(RES&&RES.wort?{m:L.id,r,w:RES.wort}:{m:L.id,r});
 for(const o of(RES&&RES.obs)||[]){f[id+'_'+o.id]=o.st==='ok'?1:0;SAVE.sto.log.push({c:L.still?o.st==='ok'?o.t:(L.objs.find(q=>q.id===o.id)||{}).nein:'Nebenziel '+(o.st==='ok'?'erfüllt':'verfehlt')+': '+o.t})} /* Nebenziele wirken in der Geschichte weiter */store();if(L.after)story(L.after);else openLog()}

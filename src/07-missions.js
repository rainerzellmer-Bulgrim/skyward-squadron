/* ===== TITEL, KAMPAGNE UND MISSIONSSTART ===== */
/* Knopf: ok = wählbar, c = Akzentfarbe */
function btn(x,y,w,h,s,ok=1,c='#b89a5a'){g.fillStyle=ok?'rgba(184,154,90,.1)':'rgba(255,255,255,.03)';g.strokeStyle=ok?c:'rgba(255,255,255,.12)';g.lineWidth=1.5;g.beginPath();g.roundRect(x,y,w,h,5);g.fill();g.stroke();T(s,x+w/2,y+h/2+6,16,ok?'#ece6da':'#5c5a55','center')}
const playable=i=>!!LEVELS[i].script,unl=i=>i==0||(SAVE.cp[i-1]|0)>0,nextM=()=>{let i=0;while(i<LEVELS.length-1&&(SAVE.cp[i]|0)>0&&playable(i+1))i++;return i};
/* Kampagnenliste: Akt-Überschriften und Missionszeilen, scrollbar zwischen LY0 und LY1 */
const LY0=150,LY1=712;let cy=0,cdrag=null;
function campRows(){const r=[];let y=0;LEVELS.forEach((L,i)=>{if(!i||L.act!==LEVELS[i-1].act){r.push({a:L.act,y});y+=46}r.push({i,y});y+=74});return{r,h:y}}
const cyMax=()=>Math.max(0,campRows().h-(LY1-LY0)+12);
function openCamp(){st='camp';RES=null;store();const r=campRows().r.find(q=>q.i===nextM());cy=cl2(r?r.y-150:0,0,cyMax())}
function campDown(x,y,id){if(y>=LY0&&y<LY1)cdrag={id,y0:y,c0:cy,m:0};else campTap(x,y)}
function campMove(x,y,id){if(!cdrag||cdrag.id!==id)return;if(Math.abs(y-cdrag.y0)>8)cdrag.m=1;if(cdrag.m)cy=cl2(cdrag.c0-(y-cdrag.y0),0,cyMax())}
function campUp(x,y,id){if(cdrag&&cdrag.id===id&&!cdrag.m)campTap(x,y);cdrag=null}
function campTap(x,y){
 if(y>=88&&y<132){for(let j=0;j<3;j++)if(x>=24+j*148&&x<160+j*148){dif=j;store()}return}
 if(y>=724){st='title';return}
 if(y<LY0||y>=LY1)return;for(const q of campRows().r)if(q.i!=null){const ry=LY0+q.y-cy;if(y>=ry&&y<ry+66&&unl(q.i)&&playable(q.i))startMission(q.i)}}
function campR(){g.fillStyle='rgba(8,8,9,.94)';g.fillRect(0,0,W,H);const q=g.createLinearGradient(0,0,0,220);q.addColorStop(0,'rgba(124,42,32,.38)');q.addColorStop(1,'rgba(124,42,32,0)');g.fillStyle=q;g.fillRect(0,0,W,220);
 T('KAMPAGNE',240,48,28,'#e8e2d4','center');T('Abschüsse insgesamt: '+(SAVE.kills|0),240,74,13,'#9a9a90','center');
 for(let j=0;j<3;j++)btn(24+j*148,88,136,40,DNAME[j],1,j===dif?'#d0b070':'rgba(184,154,90,.35)');
 g.save();g.beginPath();g.rect(0,LY0,W,LY1-LY0);g.clip();
 for(const r of campRows().r){const y=LY0+r.y-cy;if(y<LY0-80||y>LY1)continue;
  if(r.a!=null){T(ACTS[r.a],24,y+30,14,'#b89a5a');g.fillStyle='rgba(184,154,90,.3)';g.fillRect(24,y+38,432,1);continue}
  const i=r.i,L=LEVELS[i],u=unl(i),p=playable(i),dn=SAVE.cp[i]|0,ok=u&&p;
  g.fillStyle=ok?'rgba(255,255,255,.06)':'rgba(255,255,255,.025)';g.strokeStyle=ok?'rgba(184,154,90,.55)':'rgba(255,255,255,.08)';g.lineWidth=1.2;g.beginPath();g.roundRect(14,y,452,66,5);g.fill();g.stroke();
  T(String(i+1).padStart(2,'0'),30,y+40,22,ok?'#b89a5a':'#4a4842');T(L.name,78,y+28,17,ok?'#ece6da':'#6a6862');T(L.date+' · '+L.place,78,y+50,13,ok?'#9a9a90':'#55534e');
  T(!p?'in Vorbereitung':!u?'gesperrt':dn?'✓ '+DNAME[dn-1]:'▸',452,y+40,13,!p?'#55534e':!u?'#6a6862':dn?'#9aa07a':'#d0b070','right')}
 g.restore();const m=cyMax();if(m>0){const h=(LY1-LY0)*(LY1-LY0)/(LY1-LY0+m);g.fillStyle='rgba(184,154,90,.35)';g.fillRect(470,LY0+(LY1-LY0-h)*cy/m,3,h)}
 btn(140,730,200,48,'ZURÜCK',1,'#7a7870')}
/* Titel: Fortsetzen startet die nächste offene Mission, Kampagne öffnet die Liste */
function titleTap(x,y){if(y>=560&&y<616&&x>=90&&x<390)startMission(nextM());else if(y>=632&&y<688&&x>=90&&x<390)openCamp()}
/* Gescheitert: neu versuchen oder zurück zur Kampagne */
function overTap(x,y){if(y>=470&&y<522){if(x<240)startMission(lvl,1);else openCamp()}}
/* Bilder einer Mission vorziehen: Flugzeuge, Schiffe und Verbündete aus dem Drehbuch */
function prefM(i){if(typeof needArt!=='function')return;const L=LEVELS[i],ks=new Set();for(const s of L.script||[])if(s.ty){ks.add(EN[s.ty].s);if(EN[s.ty].ts)ks.add(EN[s.ty].ts)}for(const a of L.allies||[])ks.add(AL[a.k].s);for(const d of(L.terrain.defs||[])){ks.add(EN[d[0]].s);ks.add(EN[d[0]].ts)}ks.forEach(k=>k&&ARTS[k]&&needArt(k,true))}
/* again = direkt nach einem Fehlschlag: nur die Einsatzkarte, keine Vorgeschichte */
function startMission(i,again){const L=LEVELS[i];if(!playable(i))return;if(typeof need3==='function')need3(L.pl,true);terPrefetch(i);prefM(i);lvl=i;store();
 let l=again?[CARD()]:(L.pre||[]);if(!again&&i==0&&!SAVE.ci){l=STORY.intro.concat(l);SAVE.ci=1;store()}cut(l,startLevel)}

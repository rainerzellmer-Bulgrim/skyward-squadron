/* ===== HANDZEICHEN: Befehle an den Rottenflieger =====
   Das Funkgerät der Zero taugte 1943 wenig, viele Piloten bauten es aus. Ren führt deshalb mit Handzeichen und Flügelwackeln:
   ein Befehl kommt nur an, wenn der Rottenflieger nah genug ist, um das Zeichen zu sehen (SIG.rng).
   a.cmd am Rottenflieger: frei (entscheidet selbst), deck (nur Rens Verfolger), ziel (der Gegner vor Rens Nase), schutz (Bomber und Schiffe).
   Bedienung: Knopf über dem Kanonenknopf klappt den Fächer auf, solange läuft das Spiel langsamer; Tasten 1 bis 4. */
const SIG={rng:210,slow:.35,auto:4,
 cmds:[{k:'deck',n:'Deck mich',z:'Klopft auf den eigenen Nacken'},{k:'ziel',n:'Greif mein Ziel an',z:'Zeigt nach vorn auf den Gegner'},
  {k:'schutz',n:'Schütz die Bomber',ns:'Schütz die Schiffe',z:'Zeigt auf die eigenen Maschinen'},{k:'frei',n:'Freie Jagd',z:'Winkt ihn los'}]};
let SIGO=0; // Fächer offen (Restzeit)
const sigWm=()=>al.find(a=>isWm(a)&&flying(a));
/* Gibt es etwas zu schützen? Bomber und Nachzügler im Verband oder eigene Schiffe */
const sigProt=()=>al.some(a=>!isWm(a)&&!a.jagd&&flying(a)&&!a.inv)||al.some(a=>a.own&&a.d.ship&&a.st==='ship');
/* Ziel vor Rens Nase: vorn, nah an seiner Flugbahn */
function sigTarget(){let b=null,bs=1e9;for(const e of en){if(e.dead||e.d.g||e.y<20||e.y>P.y-20)continue;const s=Math.abs(e.x-P.x)*2.2+(P.y-e.y)*.4;if(Math.abs(e.x-P.x)<130&&s<bs){bs=s;b=e}}return b}
/* Befehl geben; Rückgabe: angekommen ja oder nein */
function signal(k){const a=sigWm();sigClose();if(!a||!P||P.dead>0||st!=='play')return false;P.rock=.7;snd('wisch',{x:P.x,v:.7});
 const d=Math.hypot(a.x-P.x,a.y-P.y);if(d>SIG.rng||!onScr(a,-10)){tx.push({x:P.x,y:P.y-48,s:'Zu weit weg, er sieht das Zeichen nicht',c:'#8a8a82',life:1.8});return false}
 let tg=null;if(k==='ziel'){tg=sigTarget();if(!tg){tx.push({x:P.x,y:P.y-48,s:'Kein Gegner vor der Nase',c:'#8a8a82',life:1.6});return false}}
 if(k==='schutz'&&!sigProt()){tx.push({x:P.x,y:P.y-48,s:'Hier gibt es nichts zu schützen',c:'#8a8a82',life:1.6});return false}
 a.cmd=k;a.ctg=tg;a.wtc=0;ev.push({t:.45,f:()=>{if(!flying(a))return;a.rock=.7;tx.push({x:a.x,y:a.y-34,s:'verstanden',c:'#b89a5a',life:1.4})}});return true}
/* Befehl erledigt (Ziel weg): zurück zur freien Jagd, Flügelwackeln als Meldung */
function sigDone(a){a.cmd='frei';a.ctg=null;a.rock=.7}
/* ---- Bedienelemente (DOM, wie der Kanonenknopf) ---- */
const SGB=document.getElementById('sig'),SGF=document.getElementById('sigf');let sgS=null;
function sigBtn(){const a=st=='play'&&P&&P.dead<=0&&!(ZG&&ZG.ph)?sigWm():null,s=a?(a.cmd||'frei')+(SIGO>0?'o':''):'';if(s===sgS)return;sgS=s;SGB.hidden=!a;SGF.hidden=!(a&&SIGO>0);if(!a)return;
 if(!SGF.children)return;SGB.lastChild.style.visibility=SIGO>0?'hidden':'';const c=SIG.cmds.find(c=>c.k===(a.cmd||'frei'));SGB.lastChild.textContent=c.k==='schutz'&&!al.some(b=>!isWm(b)&&!b.jagd&&flying(b)&&!b.inv)?SIG.cmds[2].ns:c.n;
 for(const b of SGF.children){const k=b.dataset.k;b.classList.toggle('on',k===(a.cmd||'frei'));if(k==='schutz'){const ships=!al.some(x=>!isWm(x)&&!x.jagd&&flying(x)&&!x.inv);b.textContent=ships?SIG.cmds[2].ns:SIG.cmds[2].n;b.disabled=!sigProt()}}}
function sigOpen(){if(!sigWm())return;snd('tok',{v:.5});SIGO=SIG.auto;sgS=null}
function sigClose(){SIGO=0;sgS=null}
{if(SGB&&SGF&&SGF.appendChild){SGB.addEventListener('pointerdown',e=>{e.stopPropagation&&e.stopPropagation();au();SIGO>0?sigClose():sigOpen()});SGB.addEventListener('contextmenu',e=>e.preventDefault&&e.preventDefault());
  for(const c of SIG.cmds){const b=document.createElement('button');b.dataset.k=c.k;b.textContent=c.n;b.setAttribute('aria-label',c.n+' ('+c.z+')');
   b.addEventListener('pointerdown',e=>{e.stopPropagation&&e.stopPropagation();au();signal(c.k)});SGF.appendChild(b)}}
 addEventListener('keydown',e=>{if(st!=='play')return;const i='1234'.indexOf(e.key);if(i>=0)signal(SIG.cmds[i].k);else if(e.code==='KeyQ')SIGO>0?sigClose():sigOpen()})}
/* Zeitlupe, solange der Fächer offen ist */
const sigTS=dt=>{if(SIGO>0){SIGO-=dt;if(SIGO<=0)sigClose();return dt*SIG.slow}return dt};

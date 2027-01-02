/* ===== STIMME: vorgerechnete deutsche Sprachausgabe für Mission 1 =====
   Die Dateien liegen unter stimme/m1/ und sind mit Piper erzeugt, damit die App offline bleibt.
   Schlüssel: Figur | Art | Text. Art ist szene, denkt, ruft, brief, narr, karte, bericht oder funk.
   Im Flug bleibt der Untertitel stehen, solange der Spruch läuft. In den Manga-Seiten zeigt eine Leiste,
   wer spricht, mit Namen und Dienststellung. Tippen während der Stimme beendet nur die Stimme. */
const STIMME_ROLLE={
 narrator:'',
 ren:'Jagdflieger',
 koji:'Rottenflieger',
 otaka:'Kommandeur',
 hirano:'Wart',
 akane:'Lehrerin',
 mori:'Bomber drei',
 tani:'Bomber vier',
 okada:'Bomber fünf',
 funk:'Leitstelle',
};
let STIM_A=null, STIM_U=null, STIM_ON=0, STIM_PEND=null;
const stimmeM1=()=>typeof LEVELS!=='undefined'&&LEVELS[typeof lvl==='number'?lvl:0]&&LEVELS[lvl]&&LEVELS[lvl].id==='m1';
const stimmeSzene=()=>typeof MG!=='undefined'&&MG&&(MG.id==='m1_vor'||MG.id==='m1_nach'||MG.card==='m1');
function stimmeKey(wer,art,text){return wer+'|'+art+'|'+String(text||'').replace(/\s+/g,' ').trim()}
function stimmeStop(){if(STIM_A){try{STIM_A.pause()}catch(e){} STIM_A=null} STIM_ON=0}
function stimmeLaeuft(){return !!(STIM_A&&!STIM_A.paused&&!STIM_A.ended)}
function stimmePfad(wer,art,text){if(typeof STIMME_M1==='undefined')return null;return STIMME_M1[stimmeKey(wer,art,text)]||null}
function stimmeSpiel(wer,art,text,opt){
 const src=stimmePfad(wer,art,text); if(!src||typeof Audio==='undefined')return 0;
 stimmeStop();
 const laut=(typeof SAVE!=='undefined'&&SAVE.snd?SAVE.snd.g:0.8);
 try{
  const a=new Audio(src); a.preload='auto'; a.volume=Math.max(0,Math.min(1,laut*(art==='denkt'?0.72:1)));
  STIM_A=a; STIM_ON=1; STIM_U={wer,art,text,rolle:STIMME_ROLLE[wer]||'',t:0,dauer:0};
  a.onloadedmetadata=()=>{if(STIM_U)STIM_U.dauer=a.duration||0; if(opt&&opt.radio&&typeof RAD!=='undefined'&&RAD)RAD.life=Math.max(RAD.life,(a.duration||0)+0.7)};
  a.onended=()=>{if(STIM_A===a){STIM_A=null;STIM_ON=0}};
  const p=a.play(); if(p&&p.catch)p.catch(()=>{STIM_ON=0; STIM_PEND={wer,art,text,opt}});
  return 1;
 }catch(e){return 0}
}
function stimmeManga(o){
 if(!stimmeSzene()||!o)return;
 if(o.k==='say'&&o.ty==='narr'){
  const brief=MG.page&&MG.page.panels.length&&MG.page.panels[MG.page.panels.length-1].letter;
  const wer=brief?(MG.id==='m1_vor'?'akane':'ren'):'narrator';
  stimmeSpiel(wer, brief?'brief':'narr', o.t);
 }else if(o.k==='say'&&o.w){
  stimmeSpiel(o.w, o.ty==='denkt'?'denkt':o.ty==='ruft'?'ruft':'szene', o.t);
 }
}
function stimmeFunk(w,s){if(!stimmeM1())return; stimmeSpiel(w||'funk','funk',s,{radio:1})}
function stimmeKarte(){if(!stimmeSzene()&&!(typeof MG!=='undefined'&&MG&&MG.card==='m1'))return; const L=LEVELS.find(x=>x.id==='m1'); if(L)stimmeSpiel('narrator','karte',`${L.name}. ${L.date}. ${L.place}. ${L.obj}`)}
function stimmeBericht(){if(!stimmeM1())return; const L=LEVELS[lvl]; if(L&&L.note)stimmeSpiel('narrator','bericht',L.note)}
/* Demo: nur Mission 1, ohne die übrige Kampagne. ?demo=m1 oder window.DEMO_M1 */
const DEMO_M1=(typeof window!=='undefined'&&window.DEMO_M1_FORCE)||(typeof location!=='undefined'&&/(?:^|[?&])demo=m1(?:&|$)/.test(location.search||''));
function demoStart(){if(!DEMO_M1)return; try{localStorage.removeItem('sq_save')}catch(e){} SAVE.sto={at:null,f:{},log:[]}; dif=0; story('m1_vor')}
function demoEnde(){stimmeStop(); st='demoende'; MG=null}
function demoR(){full('#100e0c'); T('DEMO',240,280,18,'#b89a5a','center'); T('Mission 1',240,330,32,'#ece6da','center'); T('Brennendes Wasser',240,368,20,'#c9a56a','center'); T('Briefing, Funk und Nachbesprechung',240,410,15,'#9a9a90','center'); T('sind gesprochen. Tippen zum Wiederholen.',240,434,15,'#9a9a90','center')}
function demoTap(){if(st!=='demoende')return; demoStart()}
/* true: der Tipp hat nur die Stimme beendet und die Seite bleibt stehen */
function stimmeTipp(){if(STIM_PEND&&!stimmeLaeuft()){const p=STIM_PEND; STIM_PEND=null; stimmeSpiel(p.wer,p.art,p.text,p.opt); return true} if(!stimmeLaeuft())return false; stimmeStop(); return true}
function stimmeTakt(dt){if(STIM_U)STIM_U.t+=dt; if(STIM_A&&STIM_A.ended){STIM_A=null;STIM_ON=0}}
function stimmeLeiste(){
 if(!STIM_U||!STIM_ON)return;
 if(!stimmeSzene()&&!(typeof st!=='undefined'&&st==='debrief'&&stimmeM1()))return;
 const u=STIM_U, name=((typeof CH!=='undefined'&&CH[u.wer]&&CH[u.wer].n)|| (u.wer==='narrator'?'Erzähler':u.wer));
 g.font='600 14px system-ui,sans-serif';
 const zl=wrap(u.text,430).slice(0,3), bh=36+zl.length*18, y=H+XB-SAB-8-bh;
 g.save(); g.globalAlpha=0.94; g.fillStyle='rgba(18,16,14,.88)'; g.fillRect(10,y,460,bh);
 g.fillStyle='#b89a5a'; g.fillRect(10,y,4,bh);
 g.font='800 13px system-ui,sans-serif'; g.fillStyle='#c9a56a'; g.textAlign='left';
 g.fillText((u.rolle?name+'  ·  '+u.rolle:name).toUpperCase(),22,y+18);
 g.font='600 14px system-ui,sans-serif'; g.fillStyle='#f0eadc';
 zl.forEach((s,i)=>g.fillText(s,22,y+40+i*18));
 g.restore();
}

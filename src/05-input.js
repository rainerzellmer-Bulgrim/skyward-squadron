/* ===== EINGABE ===== */
const K={};
addEventListener('keydown',e=>{K[e.code]=1;au();if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.code=='Space'&&st=='manga')mTap(240,400);else if((e.code=='Space'||e.code=='KeyB')&&P&&st=='play')P.cf=1;
 if(st=='wahl'&&e.code!='Enter')wahlTaste(e.code);if(st=='k2'&&!e.repeat)K2.buehne.taste(e.code);if(e.code=='Escape'&&(st=='title'||st=='k2'))appBack();else if(e.code=='KeyP'||e.code=='Escape')pause();if(e.code=='Enter'){if(st=='over')startLevel();else action()}});
addEventListener('keyup',e=>{K[e.code]=0;if((e.code=='Space'||e.code=='KeyB')&&P)P.cf=0});addEventListener('blur',()=>{if(st=='play')st='pause';if(P)P.cf=0});
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*VH()/r.height-XT]};
cv.addEventListener('pointerdown',e=>{au();if(typeof tonOpen!=='undefined'&&tonOpen){tonClose();return}const[x,y]=pt(e);
 if(st=='wahl')wahlTap(x,y);else if(st=='title')titleTap(x,y);else if(st=='k2'){K2.buehne.ab(x,y,e.pointerId,e.pointerType,e.button);cv.setPointerCapture(e.pointerId)}
 else if(st=='manga')mTap(x,y);else if(st=='log')campDown(x,y,e.pointerId);else if(st=='debrief')action();else if(st=='demoende'&&typeof demoTap==='function')demoTap();else if(st=='over')overTap(x,y);else if(st=='pause')pauseTap(x,y);
 else if(st=='play'&&P){drag={id:e.pointerId,sx:x,sy:y,px:P.tx,py:P.ty};cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{const[x,y]=pt(e);if(st=='log')campMove(x,y,e.pointerId);else if(st=='k2')K2.buehne.zieh(x,y,e.pointerId);else if(drag&&drag.id==e.pointerId){P.tx=drag.px+(x-drag.sx)*1.15;P.ty=drag.py+(y-drag.sy)*1.15}});
cv.addEventListener('pointerup',e=>{if(st=='k2')K2.buehne.los(...pt(e),e.pointerId);else if(st=='log'){const[x,y]=pt(e);campUp(x,y,e.pointerId)}drag=null});cv.addEventListener('pointercancel',e=>{drag=null;cdrag=null;if(st=='k2')K2.buehne.abbruch(e.pointerId)});cv.addEventListener('contextmenu',e=>{if(st=='k2')e.preventDefault()});
/* Kanonenknopf: solange gedrückt, feuern die 20-mm-Kanonen */
{const b=document.getElementById('bomb'),on=v=>e=>{e.stopPropagation&&e.stopPropagation();au();if(P)P.cf=v};
 b.addEventListener('pointerdown',on(1));b.addEventListener('pointerup',on(0));b.addEventListener('pointercancel',on(0));b.addEventListener('pointerleave',on(0));b.addEventListener('contextmenu',e=>e.preventDefault&&e.preventDefault())}

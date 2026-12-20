/* ===== INPUT ===== */
const K={};
addEventListener('keydown',e=>{K[e.code]=1;au();if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(st=='title'){}
 if(e.code=='Space'||e.code=='KeyB')bomb();if(e.code=='Space'&&st=='talk')adv();if(e.code=='KeyP'||e.code=='Escape')pause();if(e.code=='Enter')action()});
addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{if(st=='play')st='pause'});
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.addEventListener('pointerdown',e=>{au();const[x,y]=pt(e);
 if(st=='title'){if(y>=560&&y<670){if(x<240)startGame();else openShop(()=>{st='title'},0)}}
 else if(st=='talk'){if(x>W-160&&y<60)skipTalk();else adv()}else if(st=='shop')shopTap(x,y);else if(st=='lsel')lselTap(x,y);else if(st=='over'||st=='clear')action();else if(st=='pause')pause();
 else if(st=='play'&&P){drag={id:e.pointerId,sx:x,sy:y,px:P.tx,py:P.ty};cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(drag&&drag.id==e.pointerId){const[x,y]=pt(e);P.tx=drag.px+(x-drag.sx)*1.15;P.ty=drag.py+(y-drag.sy)*1.15}});
cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
document.getElementById('bomb').addEventListener('pointerdown',e=>{e.stopPropagation();au();bomb()});

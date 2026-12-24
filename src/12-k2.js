/* ===== KAMPAGNE II „BLEIHIMMEL“: Nachladen =====
   Kern, Oberfläche und Akte der zweiten Kampagne liegen in docs/k2 (gebaut aus src/k2) und kommen erst, wenn man sie braucht:
   der Kern mit der Auswahl (src/13-wahl.js, er druckt dort das Plakat), die Akte beim Öffnen.
   Klassische Skripte teilen sich den globalen Bereich, darum sieht die Oberfläche g, W, H, snd und die Funktionen hier. */
const K2V='@@K2V@@',K2L={};let K2S='',K2F=0;
function k2Skript(n){return K2L[n]=K2L[n]||new Promise((ja,nein)=>{const s=document.createElement('script');s.src='k2/'+n+'.js?v='+K2V;s.onload=()=>ja();s.onerror=()=>{delete K2L[n];s.remove();nein(new Error(n))};document.head.appendChild(s)})}
const k2Lade=nr=>k2Skript('akt'+String(nr).padStart(2,'0'));
function k2Auf(){if(K2S==='lädt')return;K2S='lädt';k2Skript('kern').then(()=>Promise.all([k2Lade(0),k2Lade(1),k2Lade(2),K2.buehne.auf()])).then(()=>{K2S='';if(st==='wahl')WA.z=1}).catch(()=>{K2S='fehlt'})}
function k2Zu(){wahlAuf(1)}
function k2R(){const t=performance.now(),dt=(t-K2F)/1000;K2F=t;canBtn();K2.buehne.zeig(dt>0&&dt<1?dt:.016)}

const W=480,H=800,cv=document.getElementById('c'),g=cv.getContext('2d'),R=Math.random,rr=(a,b)=>a+R()*(b-a),TAU=Math.PI*2,cl2=(v,a,b)=>Math.max(a,Math.min(b,v));
const DPR=Math.min(2,window.devicePixelRatio||1);cv.width=W*DPR;cv.height=H*DPR;function rs(){const s=Math.min(innerWidth/W,innerHeight/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px'}addEventListener('resize',rs);rs();
const spr=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const shade=s=>spr(s.width,s.height,x=>{x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,s.width,s.height)});
const lg=(x,a,b,c,d,...st)=>{const q=x.createLinearGradient(a,b,c,d);for(let i=0;i<st.length;i+=2)q.addColorStop(st[i],st[i+1]);return q};
const glow=(n,...st)=>spr(n,n,x=>{const q=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(let i=0;i<st.length;i+=2)q.addColorStop(st[i],st[i+1]);x.fillStyle=q;x.fillRect(0,0,n,n)});

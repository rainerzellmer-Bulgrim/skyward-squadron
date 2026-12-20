/* ===== ZWISCHENSEQUENZEN ===== */
const CH={mara:{n:'Käpt’n Mara Voss',sk:'#e8b48c',hat:'#c8832a',u:'#3d6fb5',g:'#ffd34d'},hale:{n:'Kommandant Hale',sk:'#c99a74',hat:'#4a5a3a',u:'#56684a',g:'#9cd'},sparks:{n:'Sparks',sk:'#f0c39a',hat:'#d6403a',u:'#8a6a3a',g:'#fff'},vex:{n:'Admiral Vex',sk:'#1c1c24',hat:'#2a1b3d',u:'#3b2552',g:'#f33'}};
let tl=[],ti=0,tc=0,tn=null;
function cut(l,f){tl=l;ti=0;tc=0;tn=f;st='talk';en=[];eb=[];pb=[];pk=[];drag=null}
function skipTalk(){if(st=='talk'){ti=tl.length;tn()}}
function adv(){const l=tl[ti];if(tc<l.t.length){tc=l.t.length;return}ti++;tc=0;if(ti>=tl.length)tn()}
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function face(c,x,y,talk){g.save();g.translate(x,y);const vx=c.g=='#f33';
 g.fillStyle=c.u;g.beginPath();g.roundRect(-52,38,104,70,[34,34,0,0]);g.fill();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-6,50,12,50);
 g.fillStyle=c.sk;g.beginPath();g.ellipse(0,0,32,38,0,0,TAU);g.fill();
 g.fillStyle=c.hat;g.beginPath();g.ellipse(0,-6,36,34,0,Math.PI,TAU);g.fill();g.fillRect(-36,-8,72,9);
 if(vx){g.fillStyle='#0b0b10';g.fillRect(-32,-4,64,34);g.globalCompositeOperation='lighter';dot(10,8,13,'rgba(255,50,50,.3)');dot(10,8,6,'#f33');g.globalCompositeOperation='source-over'}
 else{dot(-13,-14,9,c.g);dot(13,-14,9,c.g);dot(-13,-14,5,'#223');dot(13,-14,5,'#223');g.fillStyle='#fff';g.beginPath();g.ellipse(-12,6,6,5,0,0,TAU);g.fill();g.beginPath();g.ellipse(12,6,6,5,0,0,TAU);g.fill();dot(-11,6,2.6,'#222');dot(13,6,2.6,'#222')}
 g.strokeStyle=vx?'#f33':'#6a2a20';g.lineWidth=3;g.beginPath();g.ellipse(0,25,8,talk?5:1.5,0,0,TAU);g.stroke();g.restore()}
function wrap(s,w){const o=[];let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w&&l){o.push(l);l=''}l+=t+' '}o.push(l);return o}
function talkR(){const l=tl[ti],n=Math.min(l.t.length,tc|0),done=n>=l.t.length;
 if(!l.w){g.fillStyle='rgba(0,8,20,.85)';g.fillRect(0,0,W,H);g.fillStyle='#000';g.fillRect(0,0,W,70);g.fillRect(0,H-70,W,70);g.font='600 22px Georgia,serif';g.textAlign='center';g.fillStyle='#fff';wrap(l.t.slice(0,n),400).forEach((s,i)=>g.fillText(s,240,340+i*34))}
 else{const c=CH[l.w];g.fillStyle='rgba(0,8,20,.4)';g.fillRect(0,0,W,H);g.fillStyle='#000';g.fillRect(0,0,W,60);
  g.fillStyle='rgba(12,14,16,.95)';g.strokeStyle='#d6b260';g.lineWidth=3;g.beginPath();g.roundRect(10,520,460,250,16);g.fill();g.stroke();
  g.save();g.beginPath();g.roundRect(24,534,130,150,12);g.clip();g.fillStyle=l.w=='vex'?'#3a1020':'#1d4468';g.fillRect(24,534,130,150);face(c,89,590,!done);g.restore();
  T(c.n,24,712,15,'#d6b260');g.font='600 19px system-ui,sans-serif';g.fillStyle='#fff';g.textAlign='left';wrap(l.t.slice(0,n),270).forEach((s,i)=>g.fillText(s,172,556+i*28))}
 if(done)T('Tippen ▸',W-24,H-30,14,'#b4bec6','right');
 g.strokeStyle='rgba(214,178,96,.6)';g.lineWidth=1.2;g.beginPath();g.roundRect(W-150,14,136,34,6);g.stroke();T('Überspringen ▸▸',W-82,37,13,'#d6b260','center')}

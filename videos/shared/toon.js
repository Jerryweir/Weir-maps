// Stick-figure animation kit: hand-drawn lines, figures, speech bubbles, shot timeline.
const c=document.getElementById('c').getContext('2d'),INK='#1a1816',PAPER='#f5f0e8',WALL='#ece3d0',FLOOR='#c9ab6c',GOLD='#d4a84b',DK='#8a6e30';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)};
let boil=0,id=0;
const rnd=n=>{const s=Math.sin(n*127.1+boil*311.7)*43758.5453;return s-Math.floor(s)-.5};
// hand-drawn line with "boil"
function path(p,close,w){const q=[];const n=p.length;for(let i=0;i<(close?n:n-1);i++){const a=p[i],b=p[(i+1)%n],k=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/110));for(let j=0;j<k;j++)q.push([lerp(a[0],b[0],j/k)+rnd(++id)*w,lerp(a[1],b[1],j/k)+rnd(++id)*w])}
 if(!close)q.push(p[n-1]);c.beginPath();q.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));if(close)c.closePath()}
function L(p,{w=11,col=INK,fill,close=false,j=4}={}){path(p,close||!!fill,j);if(fill){c.fillStyle=fill;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.stroke()}}
const box=(x,y,w,h,o)=>L([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{close:true,...o});
function O(x,y,r,{w=10,col=INK,fill,ry=r}={}){c.beginPath();c.ellipse(x+rnd(++id)*2,y+rnd(++id)*2,r+rnd(++id)*2,ry+rnd(++id)*2,0,0,7);if(fill){c.fillStyle=fill;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}}
function T(s,x,y,size,{f='Hand',col=INK,al='center',ls=0}={}){c.font=`${size}px ${f}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y);c.letterSpacing='0px'}
function limb(a,b,l,s){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy)||1,2*l-1),an=Math.atan2(dy,dx),h=Math.sqrt(l*l-d*d/4);const m=[a[0]+Math.cos(an)*d/2-Math.sin(an)*h*s,a[1]+Math.sin(an)*d/2+Math.cos(an)*h*s];const e=[a[0]+Math.cos(an)*d,a[1]+Math.sin(an)*d];L([a,m,e]);return e}
function fig(o){const {x,y,hip=205,lean=0,bend=0,hl=[-70,150],hr=[70,150],look=0,ly=0,mouth='flat',brow=0,talk=0,kind}=o;
 const H=[x,y-hip],S=[x+lean,y-hip-165+bend],K=[x+lean*1.35,y-hip-265+bend*1.1];
 limb(H,[x-48,y],106,1);limb(H,[x+48,y],106,-1);L([H,S,[K[0],K[1]+50]]);
 if(kind=='seller')L([[S[0],S[1]-8],[S[0]-17,S[1]+75],[S[0],S[1]+98],[S[0]+17,S[1]+75]],{fill:GOLD,w:6,j:2});
 if(kind=='driller'){L([[S[0]-15,S[1]-2],[S[0]-40,S[1]+22],[x+lean*.3-38,y-hip-12],[x+lean*.3+38,y-hip-12],[S[0]+40,S[1]+22],[S[0]+15,S[1]-2],[S[0],S[1]+42]],{fill:'#ff7a1a',close:true,w:8,j:2});for(const q of[62,102])L([[S[0]-32,S[1]+q],[S[0]+32,S[1]+q]],{w:11,col:'#eaf25a',j:1})}
 const a=limb([S[0],S[1]+12],[S[0]+hl[0],S[1]+hl[1]],92,1),b=limb([S[0],S[1]+12],[S[0]+hr[0],S[1]+hr[1]],92,-1);
 O(K[0],K[1],66,{fill:'#fffdf8'});
 const ex=K[0]+look*28,ey=K[1]-6+ly*22;
 for(const s of[-1,1]){c.fillStyle=INK;c.beginPath();const bl=o.blink?1.5:9;c.ellipse(ex+s*20,ey,8,bl,0,0,7);c.fill();L([[ex+s*20-13,ey-26-brow*8+(o.worry?s*7:0)],[ex+s*20+13,ey-26-brow*8-(o.worry?-s*7:0)+(o.worry?0:0)]],{w:6,j:1})}
 const my=ey+33;c.lineWidth=7;c.strokeStyle=INK;c.beginPath();
 if(talk){c.ellipse(ex,my,13,3+11*Math.abs(Math.sin(talk*17)),0,0,7);c.fillStyle=INK;c.fill()}
 else if(mouth=='smile'){c.arc(ex,my-14,22,.35,2.8);c.stroke()}
 else if(mouth=='grin'){c.rect(ex-24,my-9,48,17);c.fillStyle='#fff';c.fill();c.lineWidth=5;c.stroke();for(const q of[-10,3]){c.beginPath();c.moveTo(ex+q+3,my-9);c.lineTo(ex+q+3,my+8);c.stroke()}}
 else{c.moveTo(ex-15,my);c.lineTo(ex+15,my);c.stroke()}
 if(kind=='insp'){const d=look>=0?1:-1;L([[K[0]-66,K[1]-28],[K[0]-52,K[1]-72],[K[0],K[1]-90],[K[0]+52,K[1]-72],[K[0]+66,K[1]-28]],{fill:INK,w:8,j:2});L([[K[0]+d*20,K[1]-29],[K[0]+d*104,K[1]-24]],{w:15,j:2});box(K[0]-17,K[1]-70,34,26,{fill:GOLD,w:0,j:1})}
 if(kind=='driller'){const d=look>=0?1:-1;L([[K[0]-68,K[1]-26],[K[0]-58,K[1]-70],[K[0]-25,K[1]-98],[K[0]+25,K[1]-98],[K[0]+58,K[1]-70],[K[0]+68,K[1]-26]],{fill:'#fff',close:true,w:9,j:2});L([[K[0]-74,K[1]-26],[K[0]+74,K[1]-26],[K[0]+d*98,K[1]-20]],{w:12,j:1});L([[K[0]-13,K[1]-97],[K[0]-13,K[1]-55]],{w:5,j:1});L([[K[0]+13,K[1]-97],[K[0]+13,K[1]-55]],{w:5,j:1})}
 if(kind=='owner'){c.lineWidth=13;c.strokeStyle='#6b4a2b';c.beginPath();c.moveTo(ex-30,ey+27);c.quadraticCurveTo(ex,ey+8,ex+30,ey+27);c.stroke();const w=o.wet?22:0;L([[K[0]-50,K[1]-38],[K[0]-38,K[1]-92],[K[0]+38,K[1]-92],[K[0]+50,K[1]-38]],{fill:'#e3c67c',w:8,j:2});L([[K[0]-108,K[1]-26+w],[K[0]-50,K[1]-40],[K[0]+50,K[1]-40],[K[0]+108,K[1]-26+w],[K[0],K[1]-24]],{fill:'#e3c67c',close:true,w:8,j:2})}
 return{l:a,r:b,k:K}}
function bubble(lines,x,y,tx,ty,t,size=84){if(t<0)return;const s=t<.22?lerp(.6,1.06,t/.22):lerp(1.06,1,cl((t-.22)/.1));c.font=`${size}px Hand`;const w=Math.max(...lines.map(l=>c.measureText(l).width))+90,h=lines.length*size*1.02+56;c.save();c.translate(tx,ty);c.scale(s,s);c.translate(-tx,-ty);
 L([[x-w/2,y-h/2+22],[x-w/2+22,y-h/2],[x+w/2-22,y-h/2],[x+w/2,y-h/2+22],[x+w/2,y+h/2-22],[x+w/2-22,y+h/2],[cl(tx,x-w/2+110,x+w/2-60)+24,y+h/2],[tx,ty],[cl(tx,x-w/2+110,x+w/2-60)-32,y+h/2],[x-w/2+22,y+h/2],[x-w/2,y+h/2-22]],{fill:'#fff',w:9,j:3});
 lines.forEach((l,i)=>T(l,x,y+(i-(lines.length-1)/2)*size*1.02,size));c.restore()}
const bg=f=>{c.fillStyle=f;c.fillRect(0,0,1080,1920)};
function hop(t,p){for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if(t<=b[0]){const u=cl((t-a[0])/(b[0]-a[0]));return[lerp(a[1],b[1],u),lerp(a[2],b[2],u)-4*(b[3]||0)*u*(1-u)]}}return p[p.length-1].slice(1,3)}
// each episode defines SH=[[startSec,shotFn],...] and window.DUR
window.draw=t=>{if(window.pre)pre(t);boil=Math.floor(t*8);id=0;c.globalAlpha=1;let s=SH[0];for(const k of SH)if(t+1e-6>=k[0])s=k;s[1](t-s[0])};

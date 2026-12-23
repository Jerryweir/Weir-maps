// Articulated stick people: planted-foot walk cycle, breathing, weight shift, hands, eye contact, audio-driven mouths.
const TAU=Math.PI*2,avg=(f,t,w=.35,n=8)=>{let s=0;for(let i=0;i<n;i++)s+=f(t-w*i/(n-1));return s/n};
const KF=(t,k)=>{if(t<=k[0][0])return k[0].slice(1);for(let i=1;i<k.length;i++)if(t<k[i][0]){let u=ss(k[i-1][0],k[i][0],t);return k[i].slice(1).map((v,j)=>lerp(k[i-1][j+1],v,u))}return k[k.length-1].slice(1)};
const SAYNOW=(who,T)=>{for(const l of window.LINES||[])if(l.who==who&&T>=l.t&&T<l.t+l.d){const f=(T-l.t)*60,i=Math.floor(f),a=l.lip[i]||[0,.5],b=l.lip[i+1]||a;return{on:1,e:lerp(a[0],b[0],f-i),w:lerp(a[1],b[1],f-i)}}return{on:0,e:0,w:.5}};
const SPEAKER=T=>{for(const l of window.LINES||[])if(T>=l.t-.1&&T<l.t+l.d+.25)return l.who;return null};
const STRIDE=215;
function bone(a,b,l1,l2,s,w=13){const dx=b[0]-a[0],dy=b[1]-a[1],d=cl(Math.hypot(dx,dy),Math.abs(l1-l2)+2,l1+l2-.5),an=Math.atan2(dy,dx),q=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),m=[a[0]+Math.cos(an+q*s)*l1,a[1]+Math.sin(an+q*s)*l1],e=[a[0]+Math.cos(an)*d,a[1]+Math.sin(an)*d];
 c.lineCap=c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.quadraticCurveTo(lerp(a[0],m[0],.86),lerp(a[1],m[1],.86),m[0],m[1]);c.lineTo(...e);c.stroke();return{e,m,a:Math.atan2(e[1]-m[1],e[0]-m[0])}}
function hand(h,pose,side){c.save();c.translate(...h.e);c.rotate(h.a);c.strokeStyle=INK;c.lineCap='round';c.lineWidth=7;const f=(a,l)=>{c.beginPath();c.moveTo(4,0);c.lineTo(Math.cos(a)*l,Math.sin(a)*l);c.stroke()};
 if(pose=='open'){for(const a of[-.5,-.17,.17,.5])f(a,28);f(-side*1.25,21)}else if(pose=='point'){f(0,34);f(-side*1.2,16)}else if(pose!='grip')f(-side*.7,20);
 c.beginPath();c.arc(3,0,pose=='grip'?12:10,0,7);c.fillStyle='#fffdf8';c.fill();c.lineWidth=6;c.stroke();c.restore()}
/* o: x,y ground · T global sec · seed · look,ly gaze · walk{ph,amt,dir} · hl,hr hand targets from each shoulder (null = natural hang) · pl,pr hand poses · feet [[dx,dy],[dx,dy]] override */
const BUILD={driller:{sx:1.1,sy:1,w:1.26,b:1.42},locator:{sx:.92,sy:1.08,w:.84,b:.8},tracker:{sx:1.04,sy:.92,w:1.12,b:1.05},insp:{sx:1,sy:.99,w:1.06,b:1.05},owner:{sx:1,sy:.97,w:1,b:1.12}};
function person(o){const B=BUILD[o.kind]||{sx:1,sy:1,w:1,b:1},P=v=>[o.x+(v[0]-o.x)*B.sx,o.y+(v[1]-o.y)*B.sy];c.save();c.translate(o.x,o.y);c.scale(B.sx,B.sy);c.translate(-o.x,-o.y);const q=body(o,B);c.restore();return{l:{e:P(q.l.e)},r:{e:P(q.r.e)},k:P(q.k),top:P(q.top),S:P(q.S)}}
function body(o,B){const W=33*B.w,V=29*B.b,T=o.T,sd=o.seed||0,wk=o.walk||{ph:0,amt:0,dir:1},A=wk.amt,sp=o.say||{on:0,e:0,w:.5},lean=o.lean||0;
 const sway=(1-A)*(Math.sin(T*.95+sd)*8+Math.sin(T*.41+sd*2)*5),br=Math.sin(T*1.9+sd)*3;
 const H=[o.x+sway+lean*.12,o.y-234+Math.abs(sway)*.25+A*(6+7*Math.cos(wk.ph*2*TAU))+(o.crouch||0)];
 const feet=[0,1].map(i=>{const idle=[(i?1:-1)*38,0,(i?1:-1)*.12];if(o.feet)return[...o.feet[i],i?.3:-.3];if(!A)return idle;const p=(((wk.ph+i*.5)%1)+1)%1,R=STRIDE*.6/2/B.sx;let fx,fy,pt;
  if(p<.6){fx=lerp(R,-R,p/.6);fy=p>.45?-(p-.45)*50:0;pt=p>.45?(p-.45)*3.2:p<.08?-(.08-p)*4:0}else{const u=(p-.6)/.4,e=u*u*(3-2*u);fx=lerp(-R,R,e);fy=-Math.sin(Math.PI*u)*36-(1-u)*7.5;pt=lerp(.5,-.32,u)}return[lerp(idle[0],fx*wk.dir,A),fy*A,pt*A]});
 const legs=i=>{const f=feet[i],an=[o.x+f[0],o.y+f[1]-10],wd=A>.3||o.feet;const s=wd?-(o.feet?(i?1:-1):wk.dir):(i?-1:1);bone([H[0]+(i?9:-9),H[1]],an,117,117,s,14);const d=A>.3?wk.dir:(i?1:-1);L([[an[0]-d*7,an[1]+4],[an[0]+d*32*Math.cos(f[2]),an[1]+4+32*Math.sin(A>.3?f[2]:0)]],{w:21,j:1,col:o.kind=='owner'?'#6b4a2b':'#3b2f25'})};
 legs(0);legs(1);
 const tw=A*Math.sin(wk.ph*TAU)*5,S=[H[0]+lean-sway*.7,H[1]-172+br*.8+Math.abs(lean)*.12];
 const SL=[S[0]-W+tw,S[1]+16-br],SR=[S[0]+W+tw,S[1]+16-br],N=[S[0]+lean*.12,S[1]-22];
 L([H,[lerp(H[0],S[0],.5)+lean*.1,lerp(H[1],S[1],.5)],N],{w:14,j:1});
 const col={driller:'#ff7a1a',locator:'#c6e03a',tracker:'#ffe14a',owner:'#5b7fa6',seller:'#fffdf8',insp:'#2a2723'}[o.kind];
 if(o.kind=='owner'){L([[SL[0]+4,SL[1]-4],[SR[0]-4,SR[1]-4],[H[0]+V,H[1]+4],[H[0]-V,H[1]+4]],{fill:'#e9d9c0',w:8,j:1});L([[S[0]-23,S[1]+66],[S[0]+23,S[1]+66],[H[0]+V,H[1]+8],[H[0]-V,H[1]+8]],{fill:col,w:7,j:1});L([[S[0]-20,S[1]+66],[SL[0]+12,SL[1]-6]],{w:9,col:'#3f5f83',j:1});L([[S[0]+20,S[1]+66],[SR[0]-12,SR[1]-6]],{w:9,col:'#3f5f83',j:1})}
 else{L([[SL[0]+8,SL[1]-10],[SL[0]-6,SL[1]+12],[lerp(SL[0],H[0]-V,.6)-(B.b>1.2?9:0),S[1]+112],[H[0]-V,H[1]-4],[H[0]+V,H[1]-4],[lerp(SR[0],H[0]+V,.6)+(B.b>1.2?9:0),S[1]+112],[SR[0]+6,SR[1]+12],[SR[0]-8,SR[1]-10],[S[0],S[1]+48]],{fill:col,close:true,w:8,j:1});if(o.kind!='insp'&&o.kind!='seller')for(const q of[78,118])L([[lerp(SL[0],H[0]-V,q/165)+3,S[1]+q],[lerp(SR[0],H[0]+V,q/165)-3,S[1]+q]],{w:11,col:'#f3f3ee',j:1})}
 gear(o.kind,H,S,SL,SR,V);
 // arms: natural hang / counter-swing unless given a target
 const sw=Math.sin(wk.ph*TAU)*A,beat=sp.e*-10,arm=(i)=>{const Q=i?SR:SL,g=i?o.hr:o.hl,s=(i?-1:1);let t;if(g)t=[Q[0]+g[0],Q[1]+g[1]+beat];else t=[Q[0]+(i?1:-1)*(14-6*A)+(i?1:-1)*sw*62*wk.dir,Q[1]+157-Math.abs(sw)*22+br];const b=bone(Q,t,86,82,A>.3&&!g?wk.dir:s,13);hand(b,(i?o.pr:o.pl)||'rest',i?1:-1);return b};
 const a=arm(0),b=arm(1);
 // head
 const K=[N[0]+lean*.14+(o.look||0)*5,N[1]-58-sp.e*4],rot=(o.tilt||0)+lean*.0016+(sp.on?Math.sin(T*3.1+sd)*.035+sp.e*.03:Math.sin(T*.7+sd)*.018);
 c.save();c.translate(...K);c.rotate(rot);O(0,0,60,{fill:'#fffdf8'});
 const lk0=cl(o.look||0,-1,1);
 if(o.kind=='driller'){const j=sp.e*6;L([[-58,-8],[-60,22],[-44,58+j],[-14,80+j],[14,80+j],[44,58+j],[60,22],[58,-8],[42+lk0*12,12],[lk0*27+27,17],[lk0*27,15],[lk0*27-27,17],[-42+lk0*12,12]],{fill:'#6d4526',close:true,w:7,j:2})}
 if(o.kind=='insp'){for(const q of[-1,1])L([[q*59,-24],[q*62,14],[q*49,18],[q*46,-22]],{fill:'#a9a59c',close:true,w:5,j:1})}
 if(o.kind=='locator')for(const q of[-1,1])O(q*60,4,11,{fill:'#fffdf8',w:6});
 const lk=cl((o.look||0)+Math.sin(T*.63+sd*3)*.05,-1,1),ex=lk*27,ey=-6+(o.ly||0)*20,bp=((T+sd*1.7)*(.27+sd*.013))%1,bk=o.blink||bp<.033?1.4:9;
 c.lineWidth=5;c.strokeStyle='#cdbfa8';c.beginPath();c.moveTo(ex*1.25,ey+3);c.lineTo(ex*1.25+(lk>=0?8:-8),ey+17);c.lineTo(ex*1.25,ey+19);c.stroke();
 for(const s of[-1,1]){const q=ex+s*19;c.fillStyle=INK;c.beginPath();c.ellipse(q,ey,7.5,bk,0,0,7);c.fill();const bw=ey-23-(o.brow||0)*8-sp.e*5,wr=o.worry||0;c.lineWidth=6;c.strokeStyle=INK;c.beginPath();c.moveTo(q-12,bw+s*wr*6);c.quadraticCurveTo(q,bw-5,q+12,bw-s*wr*6);c.stroke();if(o.kind=='locator'){c.lineWidth=5;c.beginPath();c.arc(q,ey,17,0,7);c.stroke()}}
 if(o.kind=='locator'){c.beginPath();c.moveTo(ex-2,ey);c.lineTo(ex+2,ey);c.stroke()}
 const my=ey+34;c.strokeStyle=INK;c.lineWidth=6;
 if(sp.on&&sp.e>.06){const rx=lerp(9,21,sp.w)*(1-.15*sp.e),ry=2+sp.e*15;c.save();c.beginPath();c.ellipse(ex,my,rx,ry,0,0,7);c.fillStyle='#5a1f1c';c.fill();c.clip();if(ry>5){c.fillStyle='#fff';c.fillRect(ex-30,my-ry,60,Math.min(6,ry*.55));c.fillStyle='#d9716a';c.beginPath();c.ellipse(ex,my+ry,rx*.75,ry*.6,0,0,7);c.fill()}c.restore();c.lineWidth=5;c.beginPath();c.ellipse(ex,my,rx,ry,0,0,7);c.stroke()}
 else if(o.mouth=='yell'){c.beginPath();c.ellipse(ex,my+2,17,15,0,0,7);c.fillStyle='#5a1f1c';c.fill();c.stroke()}
 else{if(o.kind=='driller'){c.lineWidth=6;c.strokeStyle='#fffdf8'}const m={smile:9,smirk:5,frown:-8}[o.mouth]||0;c.beginPath();c.moveTo(ex-15,my-(m>0?m*.4:0));c.quadraticCurveTo(ex,my+m,ex+15,my-m*.6);c.stroke()}
 if(o.kind=='driller'&&!sp.on){L([[ex+9,my+1],[ex+37,my+9+Math.sin(T*2.2)*3]],{w:5,col:'#d9b26a',j:1})}
 if(o.kind=='locator'){c.fillStyle='rgba(150,80,40,.55)';for(const q of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.arc(ex+q*(26+i*6),ey+23+(i%2)*6,2.4,0,7);c.fill()}}
 if(o.kind=='owner'){c.lineWidth=13;c.strokeStyle='#8b8378';c.beginPath();c.moveTo(ex-29,ey+25-sp.e*2);c.quadraticCurveTo(ex,ey+9-sp.e*4,ex+29,ey+25-sp.e*2);c.stroke()}
 if(o.kind=='tracker'){L([[ex-40,ey-11],[ex+40,ey-11],[ex+36,ey+10],[ex+9,ey+11],[ex,ey-1],[ex-9,ey+11],[ex-36,ey+10]],{fill:INK,close:true,w:5,j:1});L([[ex-29,ey-5],[ex-17,ey-5]],{w:4,col:'#8fd0ff',j:1});L([[ex+12,ey-5],[ex+24,ey-5]],{w:4,col:'#8fd0ff',j:1});L([[ex-12,my+19+sp.e*13],[ex+12,my+19+sp.e*13]],{w:11,col:'#c98a3c',j:1})}
 const d=lk>=0?1:-1;if(o.kind=='driller'||o.kind=='locator'||o.kind=='tracker'){const f={driller:'#fff',locator:'#ffd23e',tracker:'#2f6fb5'}[o.kind];L([[-62,-22],[-54,-64],[-24,-90],[24,-90],[54,-64],[62,-22]],{fill:f,close:true,w:9,j:1});L([[-66,-22],[66,-22],[66*d+lk*24,-17]],{w:12,j:1});if(o.kind=='driller'){box(-15+lk*20,-60,30,24,{fill:'#C8811E',w:4,j:1})}L([[-12+lk*8,-89],[-12+lk*8,-50]],{w:5,j:1});L([[12+lk*8,-89],[12+lk*8,-50]],{w:5,j:1})}
 if(o.kind=='owner'){const w=o.wet?24:0;L([[-46,-34],[-36,-86],[36,-86],[46,-34]],{fill:'#e3c67c',w:8,j:1});L([[-98,-22+w],[-46,-36],[46,-36],[98,-22+w],[0,-20]],{fill:'#e3c67c',close:true,w:8,j:1})}
 if(o.kind=='tracker'){O(-61,2,16,{fill:'#333a40',w:6});L([[-58,16],[-44,38],[ex-22,ey+44]],{w:5,j:1});O(ex-20,ey+44,5,{fill:INK,w:4})}
 if(o.kind=='insp'){L([[-62,-24],[-52,-64],[-20,-82],[20,-82],[52,-64],[62,-24]],{fill:'#2a2723',w:8,j:1});L([[lk*30-34*(1-Math.abs(lk)),-25],[d*lerp(40,100,Math.abs(lk)),-20]],{w:15,j:1});box(-16+lk*22,-62,32,24,{fill:GOLD,w:0,j:1})}
 c.restore();return{l:a,r:b,k:K,top:[K[0]+Math.sin(rot)*86,K[1]-Math.cos(rot)*86],S}}
// distance walked -> foot phase, so feet never slide; blends out when standing
function walker(t,t0,t1,x0,x1,dir){const w=q=>lerp(x0,x1,(u=>u<.12?u*u/.24:u>.88?1-.12-((1-u)*(1-u))/.24+.0:u-.06)(cl((q-t0)/(t1-t0)))/.88),x=t<=t0?x0:t>=t1?x1:w(t);return{x,walk:{ph:(x-x0)*dir/STRIDE+.05,amt:ss(t0,t0+.18,t)*(1-ss(t1-.2,t1,t)),dir}}}

function gear(k,H,S,SL,SR,V){
 if(k=='driller'){L([[H[0]-V,H[1]-2],[H[0]+V,H[1]-2]],{w:13,j:1});box(H[0]-11,H[1]-12,22,20,{fill:'#d8d2c4',w:5,j:1});box(H[0]+V-16,H[1]-4,17,42,{fill:'#333a40',w:5,j:1});L([[H[0]+V-12,H[1]-4],[H[0]+V-12,H[1]-28]],{w:5,j:1})}
 if(k=='locator'){[['#d8362a',-30],['#f7cf1d',-12],['#2f7fd6',6]].forEach(([q,a],i)=>{const x=H[0]-V+2-i*3,y=H[1]+8;c.save();c.translate(x,y);c.rotate((a-28)*Math.PI/180);L([[0,0],[0,-78]],{w:4,j:1});L([[0,-78],[-34,-74],[-34,-52],[0,-54]],{fill:q,close:true,w:4,j:1});c.restore()});L([[H[0]-V,H[1]-2],[H[0]+V,H[1]-2]],{w:9,j:1})}
 if(k=='tracker'){L([[H[0]-V,H[1]-2],[H[0]+V,H[1]-2]],{w:12,j:1});box(H[0]-V-4,H[1]-6,18,38,{fill:'#333a40',w:5,j:1});L([[H[0]-V,H[1]-6],[H[0]-V,H[1]-32]],{w:4,j:1})}
 if(k=='insp'){L([[S[0]-15,S[1]-12],[S[0],S[1]+18],[S[0]+15,S[1]-12]],{fill:'#fffdf8',w:6,j:1});box(S[0]+13,S[1]+38,20,16,{fill:GOLD,w:0,j:1});L([[H[0]-V,H[1]-2],[H[0]+V,H[1]-2]],{w:12,col:'#8a6e30',j:1});O(H[0]+V-6,H[1]+8,15,{fill:GOLD,w:6})}}
function clipboard(h,a=-.12){c.save();c.translate(...h);c.rotate(a);box(-46,-58,92,118,{fill:DK,w:7,j:2});box(-36,-42,72,92,{fill:'#fffdf8',w:0,j:1});box(-18,-66,36,16,{fill:INK,w:0,j:1});for(let i=0;i<4;i++)L([[-26,-22+i*18],[24,-22+i*18]],{w:3,j:1});c.restore()}
function wand(h,a){c.save();c.translate(...h);c.rotate(a);box(-9,-26,18,20,{fill:INK,w:4,j:1});L([[-20,-6],[20,-6]],{w:12,j:1});box(-15,4,30,60,{fill:'#ffd23e',w:7,j:1});box(-8,14,16,20,{fill:'#223',w:0,j:1});L([[0,64],[0,150]],{w:15,col:INK,j:1});box(-15,146,30,24,{fill:'#ffd23e',w:7,j:1});c.restore()}
function flagpin(x,y,col,h=120,T=0){const w=Math.sin(T*5)*6;L([[x,y],[x,y-h]],{w:6,j:1});L([[x,y-h],[x+66,y-h+6+w],[x+64,y-h+48+w],[x,y-h+46]],{fill:col,close:true,w:6,j:2})}
// walkover receiver: finds the drill head's signal from the surface
function receiver(h,a,T=0){c.save();c.translate(...h);c.rotate(a);L([[-26,-4],[26,-4]],{w:13,j:1});L([[-24,-4],[-20,34]],{w:8,j:1});L([[24,-4],[20,34]],{w:8,j:1});box(-30,30,60,46,{fill:'#C8811E',w:7,j:1});box(-19,38,38,24,{fill:Math.floor(T*4)%2?'#9be870':'#4d8f3a',w:4,j:1});L([[0,76],[0,118]],{w:24,j:1});box(-24,112,48,26,{fill:'#333a40',w:7,j:1});c.restore()}

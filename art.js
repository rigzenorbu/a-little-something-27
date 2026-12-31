// shared drawing: two poncho characters, mountains, bunting
const FLAG=['#3E7CC9','#FFF6E9','#E0483E','#4E9C6B','#F7B733'], INK='#3B2340';
const HE='#E83E8C', SHE='#3F8FE0';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const eo=t=>1-Math.pow(1-cl(t),3), eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const spring=t=>t<=0?0:t>=1.6?1:1-Math.exp(-6.5*t)*Math.cos(11*t);
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function poncho(c,x,y,s,col,t,o={}){
  c.save();c.translate(x,y);c.scale(s*(o.flip?-1:1),s);
  const w=o.walk?Math.sin(t*9+(o.ph||0)):0,bob=o.walk?Math.abs(Math.cos(t*9+(o.ph||0)))*6:Math.sin(t*2.4+(o.ph||0))*3;
  c.lineCap='round';c.lineJoin='round';
  c.strokeStyle=INK;c.lineWidth=11;
  for(const k of[-1,1]){c.beginPath();c.moveTo(k*17,-40);c.lineTo(k*17+w*k*13,-6);c.stroke();
    c.fillStyle='#fff';c.lineWidth=5;c.beginPath();c.ellipse(k*17+w*k*13+5,-4,15,8,0,0,7);c.fill();c.stroke();c.lineWidth=11}
  c.translate(0,-bob);
  if(o.arm){c.strokeStyle=INK;c.lineWidth=27;const a=o.arm===2?-2.3+Math.sin(t*9)*.25:-.5;const ax=Math.cos(a)*62,ay=Math.sin(a)*62;
    c.beginPath();c.moveTo(36,-98);c.lineTo(36+ax,-98+ay);c.stroke();c.strokeStyle=col;c.lineWidth=17;c.stroke();
    c.fillStyle='#F6C9A4';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(36+ax*1.08,-98+ay*1.08,10,0,7);c.fill();c.stroke()}
  c.lineWidth=6;c.strokeStyle=INK;c.fillStyle=col;
  c.beginPath();c.moveTo(-26,-128);c.bezierCurveTo(-60,-100,-70,-60,-76,-34);
  c.quadraticCurveTo(-57,-22,-38,-32);c.quadraticCurveTo(-19,-20,0,-30);c.quadraticCurveTo(19,-20,38,-32);c.quadraticCurveTo(57,-22,76,-34);
  c.bezierCurveTo(70,-60,60,-100,26,-128);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(-52,-160);c.bezierCurveTo(-56,-222,-14,-236,4,-240);c.bezierCurveTo(34,-226,56,-206,52,-160);c.bezierCurveTo(48,-118,-48,-118,-52,-160);c.closePath();c.fill();c.stroke();
  c.save();c.globalAlpha=.35;c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.moveTo(-34,-196);c.quadraticCurveTo(-24,-214,-8,-220);c.moveTo(-52,-70);c.quadraticCurveTo(-46,-90,-36,-104);c.stroke();c.restore();
  c.fillStyle='#F6C9A4';c.beginPath();c.ellipse(3,-164,38,35,0,0,7);c.fill();c.lineWidth=5;c.stroke();
  c.fillStyle='#2A1B22';c.beginPath();c.moveTo(-33,-172);c.bezierCurveTo(-26,-204,32,-204,39,-172);
  if(o.girl){c.quadraticCurveTo(20,-192,2,-186);c.quadraticCurveTo(-16,-190,-33,-172)}else{c.lineTo(28,-182);c.lineTo(18,-176);c.lineTo(6,-186);c.lineTo(-8,-177);c.lineTo(-20,-186)}c.closePath();c.fill();
  const bl=(t*.7+(o.ph||0))%2<.06||o.shut;c.fillStyle=c.strokeStyle=INK;c.lineWidth=4;
  for(const k of[-1,1]){if(bl){c.beginPath();c.arc(5+k*15,-160,6,Math.PI,0);c.stroke()}else{c.beginPath();c.arc(5+k*15,-161,4.6,0,7);c.fill()}
    if(!o.girl){c.lineWidth=3;c.beginPath();c.arc(5+k*15,-161,11,0,7);c.stroke();c.lineWidth=4}}
  if(!o.girl){c.lineWidth=3;c.beginPath();c.moveTo(1,-162);c.lineTo(9,-162);c.stroke()}
  c.fillStyle='rgba(240,90,110,.45)';for(const k of[-1,1]){c.beginPath();c.ellipse(5+k*25,-149,7,5,0,0,7);c.fill()}
  c.lineWidth=4;c.beginPath();c.arc(5,-151,6,.2,Math.PI-.2);c.stroke();
  c.restore();
}
function couple(c,x,y,s,t,o={}){
  poncho(c,x-62*s,y,s,HE,t,{...o,ph:0,arm:o.wave?0:o.arm});
  poncho(c,x+66*s,y,s*.93,SHE,t,{...o,ph:1.7,girl:1,flip:!o.walk,arm:o.wave?2:0});
  if(o.hold!==0){c.save();c.lineCap='round';c.strokeStyle=INK;c.lineWidth=15*s;c.beginPath();c.moveTo(x-12*s,y-66*s);c.quadraticCurveTo(x+2*s,y-50*s,x+16*s,y-66*s);c.stroke();c.strokeStyle='#F6C9A4';c.lineWidth=8*s;c.stroke();c.restore()}
}
function ridge(c,W,H,y,amp,seed,col,dx=0){
  c.fillStyle=col;c.beginPath();c.moveTo(-10,H+10);
  const n=9;let px,py;for(let i=-1;i<=n+1;i++){const x=i*W/n+dx%(W/n),k=i-Math.floor(dx/(W/n));const yy=y-amp*(rnd(seed+k)*.7+(((k%2)+2)%2?.35:0));
    if(i===-1){c.lineTo(x,yy)}else{const mx=(px+x)/2,my=(py+yy)/2;c.quadraticCurveTo(px,py,mx,my)}px=x;py=yy}
  c.lineTo(W+W/n*2,H+10);c.closePath();c.fill();
}
function bunting(c,W,y,sag,n,t,drop=1,letters='',f=''){
  const P=u=>[u*W,y+sag*4*u*(1-u)-(1-drop)*500];
  c.save();c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();for(let i=0;i<=30;i++){const[a,b]=P(i/30);i?c.lineTo(a,b):c.moveTo(a,b)}c.stroke();
  for(let i=0;i<n;i++){const u=(i+.5)/n,[a,b]=P(u),w=W/n*.8,h=w*1.18;c.save();c.translate(a,b);c.rotate(Math.sin(t*2.6+i*.8)*.09);c.transform(1,0,Math.sin(t*3+i)*.07,1,0,0);
    c.fillStyle=FLAG[i%5];c.beginPath();c.moveTo(-w/2,0);c.lineTo(w/2,0);c.lineTo(w/2,h);for(let q=1;q<=6;q++)c.lineTo(w/2-w*q/6,h+(q%2?-w*.09:0));c.closePath();c.fill();
    if(letters[i]&&letters[i]!==' '){c.fillStyle=i%5===1||i%5===4?INK:'#fff';c.font=`${w*.72}px ${f}`;c.textAlign='center';c.textBaseline='middle';c.fillText(letters[i],0,h*.5)}
    c.restore()}
  c.restore();
}

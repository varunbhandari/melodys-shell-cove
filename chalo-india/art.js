'use strict';
/* ---------- drawing helpers ---------- */
const R=(x,y,w,h,f,r=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" ${a}/>`;
const C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const E=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
const D=(d,f='none',a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const L=(d,s,w=3,a='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const G=(s,x=0,y=0,k=1,a='')=>`<g transform="translate(${x} ${y}) scale(${k})" ${a}>${s}</g>`;
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const dome=(x,y,w,h)=>`M${x-w/2},${y}C${x-w*.74},${y-h*.46} ${x-w*.2},${y-h*.68} ${x},${y-h}C${x+w*.2},${y-h*.68} ${x+w*.74},${y-h*.46} ${x+w/2},${y}Z`;
const arch=(x,y,w,h)=>`M${x-w/2},${y}V${y-h*.55}C${x-w/2},${y-h*.8} ${x-w*.18},${y-h*.88} ${x},${y-h}C${x+w*.18},${y-h*.88} ${x+w/2},${y-h*.8} ${x+w/2},${y-h*.55}V${y}Z`;
const finial=(x,y,c='#f2b632',k=1)=>L(`M${x},${y}V${y-16*k}`,c,3*k)+C(x,y-7*k,4*k,c)+C(x,y-15*k,2.6*k,c);
const flower=(x,y,r,c,m='#ffd34d')=>each(6,i=>C(x+Math.cos(i*1.047)*r*.62,y+Math.sin(i*1.047)*r*.62,r*.5,c))+C(x,y,r*.42,m);
const marigold=(x,y,r,c='#ff9d1e')=>C(x,y,r,c)+each(8,i=>C(x+Math.cos(i*.785)*r*.72,y+Math.sin(i*.785)*r*.72,r*.38,c))+C(x,y,r*.55,'#ffb93f')+C(x,y,r*.24,'#e87807');
const garland=(x1,y1,x2,y2,sag,n=12,r=8)=>each(n+1,i=>{const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t+sag*4*t*(1-t);return marigold(x,y,r,i%2?'#ff9d1e':'#f4581f')});
const flag=(x,y,k=1)=>G(L('M0,0V-120','#8b5a2b',5)+`<g class="flag">${R(2,-118,78,17,'#ff9933')}${R(2,-101,78,17,'#fff')}${R(2,-84,78,17,'#138808')}${C(41,-92.5,7,'none','stroke="#1a2f8f" stroke-width="1.6"')}${each(8,i=>L(`M41,-92.5l${(Math.cos(i*.785)*6.5).toFixed(1)},${(Math.sin(i*.785)*6.5).toFixed(1)}`,'#1a2f8f',.8))}</g>`,x,y,k);
const kite=(c1,c2,k=1)=>G(D('M0,-62L46,0L0,52L-46,0Z',c1)+D('M0,-62L46,0L0,0Z',c2)+D('M0,52L-46,0L0,0Z',c2)+L('M0,-62V52M-46,0Q0,-30 46,0','#fff',3,'opacity=".8"')+D('M0,52l-13,20h26Z',c1),0,0,k);
const star=(r,f='#ffd23f',a='')=>D('M'+Array.from({length:10},(_,i)=>{const q=i%2?r*.5:r,t=-Math.PI/2+i*Math.PI/5;return(Math.cos(t)*q).toFixed(1)+','+(Math.sin(t)*q).toFixed(1)}).join('L')+'Z',f,`stroke-linejoin="round" stroke="${f}" stroke-width="${r*.18}" ${a}`);
const heart=(f='#f0436a',k=1,a='')=>G(D('M0,30C-52,-6 -34,-44 -12,-38C-4,-36 0,-28 0,-24C0,-28 4,-36 12,-38C34,-44 52,-6 0,30Z',f),0,0,k,a);
const diya=(lit=1,k=1)=>G((lit?`<g class="flame">${E(0,-34,34,34,'url(#glow)')}${D('M0,-62C14,-42 13,-24 0,-22C-13,-24 -14,-42 0,-62Z','#ffae22')}${D('M0,-48C7,-37 6,-26 0,-25C-6,-26 -7,-37 0,-48Z','#fff3b0')}</g>`:L('M0,-20v-6','#4a2a18',4))+D('M-42,-20C-36,16 36,16 42,-20C24,-12 -24,-12 -42,-20Z','#c2572b')+E(0,-19,41,8,'#e07a3f')+E(0,-18,32,5,'#7c3014')+each(5,i=>C(-24+i*12,-3+(i%2?3:0),2.6,'#ffd76a')),0,0,k);
const modak=(k=1)=>G(D('M0,-46C5,-34 34,-22 32,2C30,16 -30,16 -32,2C-34,-22 -5,-34 0,-46Z','#fff4dc')+L('M0,-42C-4,-24 -14,-10 -15,10M0,-42C4,-24 14,-10 15,10M0,-42V12','#e4cb9d',2.4),0,0,k);
const cloud=(x,y,k=1,o=.9)=>G(E(0,0,52,24,'#fff')+E(-34,8,32,17,'#fff')+E(36,8,36,18,'#fff')+E(10,-14,30,22,'#fff'),x,y,k,`opacity="${o}"`);
const palm=(x,y,k=1,c='#2f8f4e')=>G(L('M0,0C-6,-70 6,-130 22,-190','#8a5f3a',13)+L('M0,0C-6,-70 6,-130 22,-190','#a97a4d',5)+[-160,-125,-85,-45,-10,20,200].map(a=>`<g transform="translate(22 -192) rotate(${a})">${D('M0,0C30,-26 78,-20 104,10C74,2 34,8 0,0Z',c)}${L('M4,-1C36,-12 70,-9 98,7','#8fd08a',1.6)}</g>`).join('')+C(14,-180,8,'#7b4a24')+C(28,-178,8,'#8f5a2e')+C(21,-172,8,'#6d3f1e'),x,y,k);
const pine=(x,y,k=1,c='#2c6b57')=>G(R(-6,-22,12,24,'#6b4a33')+D('M0,-150L34,-88H16L46,-46H22L54,-12H-54L-22,-46H-46L-16,-88H-34Z',c),x,y,k);
const tree=(x,y,k=1,c='#4aa356')=>G(R(-8,-50,16,52,'#7d5435',4)+C(0,-92,48,c)+C(-36,-70,32,c)+C(36,-70,32,c)+C(-14,-104,20,'#fff','opacity=".12"'),x,y,k);
const elephant=(k=1,blanket='#c72f56',c='#9aa3b5')=>G(D('M-96,-96C-100,-160 -10,-168 40,-150C60,-176 118,-170 122,-122C126,-84 120,-60 136,-30C140,-18 124,-12 116,-24C104,-48 104,-62 98,-84C84,-74 66,-74 58,-80L58,0H26V-46H-34V0H-68V-60C-92,-66 -94,-80 -96,-96Z',c)+D('M52,-148C22,-160 14,-104 40,-84C64,-82 74,-130 52,-148Z','#838da1')+C(92,-126,5,'#2a2433')+D('M94,-88C106,-80 120,-84 126,-90C122,-74 104,-70 92,-78Z','#fff8e8')+L('M-96,-104q-16,14 -10,38',c,6)+D('M-66,-158C-30,-168 0,-164 20,-156L16,-84C-10,-76 -46,-78 -70,-88Z',blanket)+L('M-70,-90C-46,-80 -10,-78 16,-86','#ffd23f',6)+each(4,i=>C(-54+i*20,-120+(i%2)*8,5,'#ffd23f'))+D('M66,-160C84,-172 108,-164 114,-148L88,-134Z',blanket)+C(90,-148,5,'#ffd23f'),0,0,k);
const cow=(k=1)=>G(D('M-80,-88C-60,-104 40,-104 66,-92L72,-40L64,0H46L42,-34H-44L-50,0H-68L-74,-40Z','#fff7ea')+D('M-50,-98C-20,-104 -10,-70 -34,-62C-56,-60 -66,-90 -50,-98Z','#c98a5a')+E(88,-98,30,25,'#fff7ea')+E(104,-88,17,14,'#f3c3b5')+C(84,-104,4,'#2a2433')+L('M70,-118C62,-140 78,-146 80,-150','#e0567a',7)+L('M100,-120C108,-140 98,-148 98,-152','#3f8fd6',7)+garland(58,-104,84,-68,9,6,7)+L('M-80,-84q-14,24 -6,50','#e8d9c2',5),0,0,k);
const rhino=(k=1,baby=0)=>G(D('M-104,-74C-104,-124 -40,-134 10,-126C44,-126 62,-116 84,-102C116,-96 134,-72 130,-50C126,-34 98,-32 82,-42L64,-48L60,0H28L24,-32H-40L-46,0H-80L-84,-40C-98,-44 -104,-56 -104,-74Z','#8e97a3')+L('M-46,-126C-58,-94 -54,-64 -42,-42M22,-126C8,-96 12,-66 24,-44M-84,-52C-60,-46 -40,-46 -20,-48','#747e8c',4)+D(baby?'M116,-84C120,-96 126,-98 126,-98C128,-88 126,-80 124,-76Z':'M108,-90C112,-120 128,-132 130,-134C134,-112 130,-90 124,-78Z','#f2ead6')+D('M54,-116C50,-138 62,-144 68,-142C74,-130 70,-118 64,-112Z','#7c8694')+C(92,-82,5,'#2a2433')+C(94,-84,1.8,'#fff')+L('M104,-46q12,2 18,-4','#5f6875',3)+E(80,-60,9,6,'#e9a0a0','opacity=".5"'),0,0,k);
const lotus=(x,y,k=1,c='#f58ab0')=>G([-2,2,-1,1,0].map(i=>`<g transform="rotate(${i*30})">${D('M0,0C-14,-16 -10,-36 0,-46C10,-36 14,-16 0,0Z',i%2?c:'#ffb6cf')}</g>`).join('')+E(0,2,34,7,'#3f9a5f'),x,y,k);
const peacock=(k=1)=>G(each(9,i=>`<g transform="rotate(${-64+i*16})">${L('M0,0V-108','#1c8f7c',5)}${E(0,-112,13,19,'#29b08d')}${C(0,-114,8,'#f2b632')}${C(0,-114,5,'#1d3fa0')}</g>`)+D('M-16,8C-20,-30 -8,-60 4,-62C18,-62 18,-48 12,-38C18,-10 16,6 8,10Z','#1b5fc0')+C(6,-56,3,'#fff')+D('M16,-56l12,4l-12,5Z','#f2b632'),0,0,k);

/* ---------- faces ---------- */
function face(o){ // centred at 0,0 for a head about 40 wide each side
 const e=o.eye||17,ey=o.ey||2,s=o.es||1,ir=o.iris||'#3a2418';
 const eye=x=>`<g class="eye" style="transform-origin:${x}px ${ey}px">${E(x,ey,6.2*s,7.6*s,'#fff')}${C(x+.6,ey+.8,4.9*s,ir)}${C(x+.6,ey+.8,2.7*s,'#140c0a')}${C(x+2.3,ey-1.6,1.7*s,'#fff')}${L(`M${x-7*s},${ey-3*s}Q${x},${ey-10.5*s} ${x+7*s},${ey-3*s}`,o.lash?'#2b1712':(o.brow||'#2b1712'),o.lash?2.8:1.8)}${o.lash?L(x<0?`M${x-7*s},${ey-3*s}l-4,-3.4`:`M${x+7*s},${ey-3*s}l4,-3.4`,'#2b1712',2.2):''}</g>`;
 const by=ey-(o.browUp||15);
 return eye(-e)+eye(e)+L(`M${-e-8},${by+2}Q${-e},${by-4} ${-e+7},${by+1}M${e-7},${by+1}Q${e},${by-4} ${e+8},${by+2}`,o.brow||'#2b1712',o.browW||3)
 +E(-26,15,7.5,4.8,o.blush||'#f0806a','opacity=".38"')+E(26,15,7.5,4.8,o.blush||'#f0806a','opacity=".38"')
 +L(`M-3.5,12Q0,15.5 4,12`,o.nose||'#a5663f',2.2)
 +(o.preMouth||'')+mouth(o.my||22,o.mw||11,o.grin);
}
function mouth(y,w,grin){return `<g class="m0">${grin?D(`M${-w},${y-2}Q0,${y+w*1.15} ${w},${y-2}Q0,${y+1.5} ${-w},${y-2}Z`,'#fff','stroke="#8c3b32" stroke-width="1.8" stroke-linejoin="round"'):L(`M${-w},${y}Q0,${y+w*.8} ${w},${y}`,'#8c3b32',2.8)}</g><g class="m1" style="transform-origin:0 ${y}px">${D(`M${-w*.86},${y-2}Q0,${y-4} ${w*.86},${y-2}Q${w*.7},${y+w*1.1} 0,${y+w*1.15}Q${-w*.7},${y+w*1.1} ${-w*.86},${y-2}Z`,'#7a2328')}${D(`M${-w*.6},${y-2.6}Q0,${y-3.8} ${w*.6},${y-2.6}L${w*.5},${y+1}Q0,${y+2} ${-w*.5},${y+1}Z`,'#fff')}${E(0,y+w*.85,w*.42,w*.24,'#f0808a')}</g>`}

/* ---------- arms: thick rounded strokes, posed by hand position ---------- */
const POSE={adaab:[46,2,3,-74],adaabK:[50,-4,16,-88],down:[14,46,12,88],wave:[34,4,50,-52],up:[26,-22,30,-78],hold:[18,36,-14,52],nam:[16,42,-31,36],side:[30,26,62,40],hip:[30,36,2,66],reach:[36,10,82,6]};
function arm(sd,x,y,p,o){const q=POSE[p]||POSE.down,k=o.k||1,ex=x+sd*q[0]*k,eY=y+q[1]*k,hx=x+sd*q[2]*k,hy=y+q[3]*k,w=o.w||17;
 const long=o.long,mx=x+(ex-x)*.72,my=y+(eY-y)*.72;
 return `<g class="arm arm${sd<0?'L':'R'} ${p==='wave'?'waving':''}" style="transform-origin:${x}px ${y}px">${L(`M${x},${y}Q${ex},${eY} ${hx},${hy}`,long?o.sleeve:o.skin,w)}${long?'':L(`M${x},${y}Q${(x+mx)/2+sd*2},${(y+my)/2} ${mx},${my}`,o.sleeve,w+5)}${p==='nam'?`<g transform="rotate(${-sd*4} ${x-sd*33*(k<1?.67:1)} ${hy})">${E(x-sd*33*(k<1?.67:1)+sd*3.4*k,hy-9*k,5.6*k,15*k,o.skin,'stroke="rgba(80,30,10,.28)" stroke-width="1.2"')}</g>`:p.startsWith('adaab')?E(hx,hy-6*k,7.5*k,14*k,o.skin,`transform="rotate(${-sd*24} ${hx} ${hy})" stroke="rgba(80,30,10,.3)" stroke-width="1.3"`):C(hx,hy,w*.62,o.skin)}${o.band?`<g transform="translate(${(hx*.82+ex*.18).toFixed(1)} ${(hy*.82+eY*.18).toFixed(1)})">${o.band}</g>`:''}${o.item?G(o.item,hx,hy):''}</g>`}

/* ---------- grown-ups. Feet at 0,0; about 305 tall ---------- */
const HAIR={
 dad:c=>({b:D('M-44,-2C-54,-46 -32,-70 2,-68C40,-68 54,-40 45,4L40,14H-40Z',c),f:D('M-42,-10C-48,-44 -26,-66 4,-64C36,-64 50,-38 43,-6C40,-20 36,-28 28,-32C14,-24 -2,-26 -10,-34C-12,-24 -30,-26 -42,-10Z',c)+L('M10,-36C22,-34 26,-26 22,-14M-10,-38C-22,-38 -32,-28 -38,-18M-4,-60C-20,-58 -34,-46 -40,-32M14,-60C30,-56 40,-44 42,-30','#3c332f',3)+L('M14,-38C24,-32 25,-22 21,-13',c,5)}),
 long:c=>({b:D('M-40,-14C-46,-54 -20,-62 2,-60C34,-62 50,-36 47,4C46,40 60,70 46,104C30,96 22,60 22,30L-24,30C-26,60 -30,84 -42,92C-56,66 -40,30 -40,-14Z',c),f:D('M-41,4C-48,-36 -26,-60 0,-58C32,-62 48,-32 43,10C38,-8 26,-32 -6,-40C-22,-30 -36,-18 -41,4Z',c)+L('M-6,-42C22,-36 36,-14 41,8M-10,-44C-28,-36 -38,-18 -40,0M20,-50C36,-40 42,-22 43,-6','#c99a66',2.6,'opacity=".7"')}),
 bun:c=>({b:C(0,-52,22,c)+D('M-42,0C-46,-44 -22,-56 0,-56C24,-56 46,-44 42,0Z',c),f:D('M-41,-2C-44,-38 -20,-52 0,-52C20,-52 44,-38 41,-2C34,-24 16,-34 0,-38C-16,-34 -34,-24 -41,-2Z',c)+[-20,-10,0,10,20].map(x=>C(x,-62-(20-Math.abs(x))*.5,5.5,'#fff')).join('')}),
 braid:c=>({b:D('M-42,0C-46,-44 -22,-56 0,-56C24,-56 46,-44 42,0Z',c)+[0,1,2,3,4,5].map(i=>E(44+i*1.5,14+i*16,10-i*.8,11,c)).join('')+marigold(52,110,7),f:D('M-41,2C-46,-38 -20,-54 4,-52C28,-52 46,-36 41,4C36,-18 20,-34 -6,-40C-20,-32 -36,-20 -41,2Z',c)+marigold(34,-34,8,'#f4581f')}),
 gma:c=>({b:D('M-42,20C-52,-46 -24,-58 0,-58C26,-58 52,-44 43,22C40,34 32,38 26,36H-26C-34,36 -40,32 -42,20Z',c),f:D('M-41,2C-46,-38 -20,-54 2,-54C28,-54 47,-36 41,4C36,-16 26,-30 -4,-40C-22,-32 -36,-18 -41,2Z',c)+L('M-2,-42C18,-36 32,-20 38,-2M-8,-44C-24,-36 -36,-20 -38,-4','#4a3c3a',2.4)}),
 short:c=>({b:D('M-42,-2C-48,-46 -20,-58 2,-58C28,-58 48,-42 42,-2Z',c),f:D('M-41,-6C-46,-40 -24,-56 4,-56C30,-56 46,-38 41,-6C38,-20 32,-28 22,-34C4,-28 -14,-30 -24,-36C-32,-28 -39,-20 -41,-6Z',c)}),
 turban:c=>({b:'',f:D('M-44,-8C-60,-52 -24,-86 6,-80C44,-80 60,-44 45,-8C28,-26 14,-34 0,-38C-14,-34 -30,-26 -44,-8Z',c)+D('M-44,-8C-60,-52 -24,-86 6,-80C24,-66 0,-44 -8,-36C-22,-30 -34,-22 -44,-8Z','#fff','opacity=".13"')+L('M-46,-22C-36,-46 -12,-62 14,-78M-48,-38C-38,-58 -16,-70 2,-80M46,-22C38,-46 20,-60 -2,-64M48,-38C42,-56 32,-66 18,-74','rgba(0,0,0,.22)',2.6)}),
 safa:c=>({b:D('M36,-30C62,-20 58,30 64,74C54,78 46,74 44,70C44,30 42,0 30,-20Z',c),f:D('M-46,-10C-58,-46 -30,-76 4,-74C42,-74 60,-44 46,-10C28,-24 14,-30 0,-32C-14,-30 -30,-24 -46,-10Z',c)+each(5,i=>L(`M${-44+i*6},${-16-i*9}Q0,${-46-i*8} ${44-i*6},${-16-i*9}`,['#ffd23f','#fff','#f4581f','#2aa198','#ffd23f'][i],4.5))}),
 veil:c=>({b:D('M-48,40C-62,-30 -40,-66 0,-66C40,-66 62,-30 48,40C56,70 60,84 62,100H-62C-60,84 -56,70 -48,40Z',c),f:D('M-42,10C-50,-40 -26,-56 0,-56C26,-56 50,-40 42,10C36,-20 20,-34 0,-36C-20,-34 -36,-20 -42,10Z','#ddd6d0')+D('M-45,24C-60,-34 -36,-66 0,-66C36,-66 60,-34 45,24C46,-24 26,-46 0,-46C-26,-46 -46,-24 -45,24Z',c)+L('M-45,24C-46,-24 -26,-46 0,-46C26,-46 46,-24 45,24','#ffd23f',3)}),
 crown:c=>({b:D('M-44,30C-50,-44 -22,-56 0,-56C22,-56 50,-44 44,30L38,40H-38Z',c),f:D('M-40,-22C-34,-36 34,-36 40,-22L46,-58L26,-44L14,-78L0,-50L-14,-78L-26,-44L-46,-58Z','#f2b632')+D('M-40,-22C-34,-36 34,-36 40,-22L39,-14C30,-26 -30,-26 -39,-14Z','#d98f16')+C(0,-36,5,'#e0315a')+C(-20,-32,3.6,'#2aa198')+C(20,-32,3.6,'#2aa198')})
};
const BEARD={
 dad:D('M-41,-4C-42,34 -22,48 0,48C22,48 42,34 41,-4C38,8 34,12 27,13C16,9 6,14 0,14C-6,14 -16,9 -27,13C-34,12 -38,8 -41,-4Z','#2c2624')+D('M-24,28C-20,46 20,46 24,28C16,36 -16,36 -24,28Z','#8d8782')+D('M-16,38C-8,48 8,48 16,38C8,42 -8,42 -16,38Z','#b9b4ae'),
 full:D('M-43,-6C-50,48 -28,78 0,80C28,78 50,48 43,-6C40,10 34,13 27,12C14,6 6,13 0,13C-6,13 -14,6 -27,12C-34,13 -40,10 -43,-6Z','#3b3431')+L('M-28,24C-26,46 -16,62 -6,70M28,24C26,46 16,62 6,70M-12,36C-10,50 -6,60 0,70M12,36C10,50 6,60 0,70','#6b625c',2.4),
 stache:'',none:''};
const STACHE={dad:D('M-20,17C-14,8 -4,9 0,13C4,9 14,8 20,17C12,17 6,17 0,18C-6,17 -12,17 -20,17Z','#2c2624'),big:D('M-32,10C-26,22 -12,20 0,14C12,20 26,22 32,10C32,26 12,26 0,20C-12,26 -32,26 -32,10Z','#2f2825'),grey:D('M-26,14C-20,22 -10,18 0,14C10,18 20,22 26,14C24,26 10,24 0,20C-10,24 -24,26 -26,14Z','#d8d3cd')};
function adult(o){
 const sk=o.skin,sh=o.shade||'rgba(90,30,10,.13)',H=HAIR[o.hair](o.hc||'#1d1715');let s=H.b?G(H.b,0,-262):'';
 const sl={skin:sk,sleeve:o.sleeve||o.top,long:o.long,w:o.w||17};
 const b=o.bottom||'pants';let low='';
 if(b==='pants')low=D('M-33,-122L-31,-8H-5L0,-88L5,-8H31L33,-122Z',o.pants)+D('M0,-96L-5,-8H-14L-6,-110Z',sh)+E(-20,-3,18,8,o.shoe||'#3a2a22')+E(20,-3,18,8,o.shoe||'#3a2a22');
 if(b==='saree')low=D('M-33,-128C-40,-70 -48,-30 -50,-2H50C48,-30 40,-70 33,-128Z',o.pants)+each(5,i=>L(`M${-6+i*4},-124L${-14+i*9},-4`,'rgba(0,0,0,.12)',2.2))+D('M-50,-14L-50,-2H50L50,-14Z',o.trim||'#ffd23f')+E(-14,-1,11,5,sk)+E(14,-1,11,5,sk);
 if(b==='dhoti')low=E(-18,-3,13,6,sk)+E(18,-3,13,6,sk)+D('M-34,-124C-40,-70 -38,-30 -34,-10H-3L0,-70L3,-10H34C38,-30 40,-70 34,-124Z',o.pants||'#fff8ea')+L('M-34,-11H-3M3,-11H34',o.trim||'#ffd23f',5)+L('M0,-122L-12,-14M4,-122L14,-14','rgba(0,0,0,.1)',2.4);
 if(b==='skirt')low=E(-14,-2,12,5,sk)+E(14,-2,12,5,sk)+D('M-31,-130C-44,-70 -62,-28 -66,-8C-30,2 30,2 66,-8C62,-28 44,-70 31,-130Z',o.pants)+L('M-65,-12C-30,-2 30,-2 65,-12',o.trim||'#ffd23f',8)+each(6,i=>C(-45+i*18,-34,4,o.trim||'#ffd23f'));
 let body='';
 const T='M-38,-203C-30,-216 -14,-220 0,-220C14,-220 30,-216 38,-203L36,-112H-36Z';
 if(o.dress==='coat'){low=D('M-32,-122L-28,-8H-5L0,-60L5,-8H28L32,-122Z',o.pants)+E(-18,-3,18,8,'#2a1d1a')+E(18,-3,18,8,'#2a1d1a');body=D('M-40,-203C-30,-217 -14,-221 0,-221C14,-221 30,-217 40,-203L38,-130L46,-52H-46L-38,-130Z',o.top)+D('M0,-216L-9,-52H9Z',o.trim)+each(6,i=>C(0,-196+i*20,4,'#fff3c4'))+L('M-45,-55H45',o.trim,7)+R(-39,-134,78,12,'#7a1f2e',3)+R(-9,-136,18,16,o.trim,3)+E(-37,-203,13,7,o.trim)+E(37,-203,13,7,o.trim)+L('M-14,-218C-8,-196 -26,-176 -24,-164','#fff3c4',2.6)+R(-31,-166,14,9,'#ffd23f',4)}
 else if(o.dress==='kurta')body=D('M-38,-203C-30,-216 -14,-220 0,-220C14,-220 30,-216 38,-203L38,-130L44,-72H-44L-38,-130Z',o.top)+L('M0,-216V-160',o.trim||'#ffd23f',5)+L('M-43,-76H43',o.trim||'#ffd23f',6)+(o.vest?D('M-38,-203C-30,-216 -20,-219 -12,-219L-8,-120H-37ZM38,-203C30,-216 20,-219 12,-219L8,-120H37Z',o.vest):'');
 else if(o.dress==='saree')body=D('M-34,-203C-26,-214 -12,-218 0,-218C12,-218 26,-214 34,-203L31,-160H-31Z',o.blouse||'#7a1f4a')+D('M-31,-162H31L33,-122H-33Z',sk)+D('M-34,-126C-20,-150 10,-190 22,-214C32,-211 40,-206 38,-196C34,-160 32,-140 34,-118Z',o.top)+L('M-34,-128C-18,-152 8,-188 20,-213',o.trim||'#ffd23f',5)+D('M30,-206C46,-196 52,-130 50,-84C44,-80 36,-82 32,-86C34,-130 34,-170 24,-200Z',o.top)+L('M50,-85C44,-81 38,-83 33,-87',o.trim||'#ffd23f',5);
 else if(o.dress==='lehenga'){ // fitted blouse, gold belt, full embroidered skirt, sheer dupatta
  low=E(-14,-2,12,5,sk)+E(14,-2,12,5,sk)+D('M-30,-138C-44,-80 -60,-34 -64,-8C-30,2 30,2 64,-8C60,-34 44,-80 30,-138Z',o.top)+[[-6,-108],[14,-100],[-24,-84],[2,-78],[28,-74],[-38,-54],[-12,-52],[16,-48],[42,-46],[-50,-26],[-26,-24],[0,-22],[26,-22],[50,-26]].map(([x,y],i)=>C(x,y,2.8,i%2?'#ff9d7a':'#ffd98a')+L(`M${x},${y+3}v5`,'#7fc8a0',1.6)).join('')+L('M-63,-11C-30,-1 30,-1 63,-11',o.trim,5);
  body=D('M-27,-214C-26,-200 -33,-190 -33,-178L-31,-150H31L33,-178C33,-190 26,-200 27,-214C16,-194 -16,-194 -27,-214Z',o.top)+L('M-26,-211C-15,-192 15,-192 26,-211',o.trim,4)+each(5,i=>C(-14+i*7,-190+Math.abs(i-2)*-2.4+4,1.8,'#ffe9a8'))+R(-31,-152,62,14,sk)+R(-33,-142,66,11,o.trim,4)+D('M24,-214C40,-206 50,-150 56,-60C44,-54 34,-58 28,-66C30,-120 26,-170 14,-206Z',o.sheer,'opacity=".82"')+L('M56,-61C46,-55 36,-58 29,-65M24,-213C40,-206 50,-150 56,-62',o.trim,3.4)}
 else if(o.dress==='haldi'){ // cream anarkali, mirror-work front, marigold dupatta
  low=E(-14,-2,12,5,sk)+E(14,-2,12,5,sk)+D('M-32,-150C-42,-84 -58,-34 -62,-8C-30,2 30,2 62,-8C58,-34 42,-84 32,-150Z',o.top)+L('M-61,-12C-30,-2 30,-2 61,-12','#f0a11c',7);
  body=D('M-38,-203C-30,-216 -14,-220 0,-220C14,-220 30,-216 38,-203L34,-136H-34Z',o.top)+D('M-15,-219H15L17,-142H-17Z','#5a2c2a')+[0,1,2].map(i=>G(each(4,j=>`<g transform="rotate(${j*90+45})">${E(0,-6,4,7,['#f0a11c','#e0483e','#fff3d6'][(i+j)%3])}</g>`)+C(0,0,3.2,'#eef6fb'),0,-204+i*24)).join('')+D('M22,-217C40,-210 46,-150 44,-70C36,-66 28,-68 24,-72C26,-130 24,-180 14,-212Z','#f2a51f')+L('M26,-190l14,8M28,-160l15,8M28,-130l15,8M27,-100l15,8','#fff3d6',2.6)}
 else if(o.dress==='tank')body=D('M-27,-216C-26,-200 -34,-190 -34,-178L-35,-112H35L34,-178C34,-190 26,-200 27,-216C16,-206 -16,-206 -27,-216Z',o.top)+L('M0,-206V-172','rgba(60,10,20,.35)',2)+each(3,i=>C(0,-200+i*11,1.8,'#6b3e42'))+L('M-34,-118H34','rgba(60,10,20,.18)',2.4);
 else body=D(T,o.top)+D('M-14,-220L0,-196L14,-220Z',sk)+D('M-18,-220L-3,-196L-14,-186L-26,-212ZM18,-220L3,-196L14,-186L26,-212Z',o.collar||o.top,'stroke="rgba(255,255,255,.16)" stroke-width="1.6"')+L('M0,-194V-114','rgba(255,255,255,.14)',1.8)+each(4,i=>C(3,-180+i*19,2,'rgba(255,255,255,.4)'));
 const sy=o.dress==='tank'?-200:-198;
 s+=low+(o.bare?L(`M-27,-200Q0,-214 27,-200`,sk,22):'')+R(-12,-232,24,26,sk,8)+D('M-12,-222Q0,-212 12,-222V-214Q0,-204 -12,-214Z',sh)+body;
 if(o.necklace)s+=L('M-15,-214Q0,-190 15,-214',o.necklace,4.5)+each(7,i=>C(-12+i*4,-206+(9-(i-3)*(i-3))*.95,2.6,'#fff'));
 const aL=arm(-1,-33,sy,o.pl||'down',{...sl,band:o.bandL,item:o.itemL}),front=o.pl==='adaab';s+=(front?'':aL)+arm(1,33,sy,o.pr||'down',{...sl,band:o.bandR,item:o.itemR});
 let f=E(-40,4,7,10,sk)+E(40,4,7,10,sk)+D('M-40,-8C-40,-44 40,-44 40,-8C41,28 24,44 0,44C-24,44 -41,28 -40,-8Z',sk)+(o.hoop?C(-41,17,6,'none','stroke="#e2b23c" stroke-width="2.6"')+C(41,17,6,'none','stroke="#e2b23c" stroke-width="2.6"'):'')+(BEARD[o.beard]||'')
 +face({...o.face,preMouth:'',mw:o.face&&o.face.mw||12});
 if(o.stache)f+=STACHE[o.stache];
 if(o.necklace)s+='';if(o.bindi)f+=C(0,-14,3.4,o.bindi);
 f+=H.f;
 if(o.glasses)f+=C(-17,3,14.5,'rgba(255,255,255,.14)',`stroke="${o.glasses}" stroke-width="3.6"`)+C(17,3,14.5,'rgba(255,255,255,.14)',`stroke="${o.glasses}" stroke-width="3.6"`)+L('M-3,1Q0,-2 3,1M-31,1L-39,-1M31,1L39,-1',o.glasses,3.2);
 if(o.pin)f+=G(C(0,0,8,'#f2b632')+C(0,0,4.4,'#e0315a')+D('M0,-8C-7,-20 -3,-30 2,-34C8,-24 7,-14 0,-8Z','#fff3c4'),0,-52);
 if(o.scarf)f+=D('M-43,-6C-54,-48 -24,-68 4,-68C40,-68 54,-42 44,-6C34,-28 18,-38 0,-40C-18,-38 -34,-28 -43,-6Z',o.scarf)+L('M-43,-8C-34,-28 -18,-38 0,-40C18,-38 34,-28 44,-8','#ffd23f',3)+D('M40,-20C56,-8 60,14 56,30C48,26 40,10 36,-6Z',o.scarf);
 if(o.splat)f+=o.splat[0]||'';
 s+=`<g class="head" style="transform-origin:0 -225px">${G(f,0,-262)}</g>`+(o.splat?o.splat[1]:'')+(front?aL:'');
 return `<g class="ch ${o.cls||''}" data-who="${o.who||''}">${s}</g>`;
}
/* ---------- the family ---------- */
const band=c=>R(-8,-4,16,8,c,3);
const dad=(o={})=>adult({who:'dad',bindi:'#d3163f',skin:'#c68c60',hair:'dad',hc:'#1c1716',beard:'dad',stache:'dad',glasses:'#7d8248',top:'#26252a',pants:'#6d2c1e',shoe:'#2b2420',bandR:R(-9,-5,18,10,'#22252c',4)+C(0,0,4.5,'#5d6b7a'),face:{brow:'#1c1716',browW:4,grin:1,mw:13,my:23,nose:'#94603c',blush:'#d96a4a'},...o});
const mom=(o={})=>adult({who:'mom',bindi:'#d3163f',skin:'#f4cfb4',hair:'long',hc:'#a5764b',hoop:1,dress:'tank',bare:1,top:'#a26d70',pants:'#4f6d99',shoe:'#efe6da',w:15,face:{brow:'#8a6038',lash:1,iris:'#4d6b57',grin:1,mw:13,nose:'#d39a7c',blush:'#f07d78'},...o});
function sis(o={}){ // about 205 tall
 const sk='#e0ae86',h='#38221a',sk1=o.skirt||'#27b3a5',tp=o.top||'#a36bd6';
 let s=G(D('M-41,-4C-48,-46 -20,-54 0,-54C22,-54 48,-46 41,-2C44,20 46,40 38,54C28,50 -28,50 -38,54C-46,40 -44,20 -41,-4Z',h),0,-150);
 s+=E(-13,-3,11,6,'#c9a0ea')+E(13,-3,11,6,'#c9a0ea')+R(-17,-22,9,18,sk,4)+R(8,-22,9,18,sk,4);
 s+=o.plain?D('M-22,-72C-34,-44 -44,-26 -48,-14C-20,-6 20,-6 48,-14C44,-26 34,-44 22,-72Z',sk1)+L('M-47,-17C-20,-9 20,-9 47,-17',o.trim||'#ffd23f',6):
  D('M-20,-50C-28,-34 -40,-24 -46,-12C-28,-4 -14,-12 0,-6C14,-12 28,-4 46,-12C40,-24 28,-34 20,-50Z','url(#scale)')+D('M-22,-76C-38,-58 -36,-38 -28,-32C-12,-26 12,-26 28,-32C36,-38 38,-58 22,-76Z',sk1)+L('M-10,-72C-18,-58 -18,-44 -14,-34M10,-72C18,-58 18,-44 14,-34','rgba(255,255,255,.35)',2.6);
 s+=R(-9,-118,18,18,sk,6)+D('M-23,-104C-14,-98 14,-98 23,-104L24,-72Q0,-62 -24,-72Z',tp)+D('M-23,-104C-14,-94 14,-94 23,-104L22,-97C12,-88 -12,-88 -22,-97Z','#e9d9ff')+(o.neck?L('M-14,-108Q0,-88 14,-108','#ffe9a8',2.6)+D('M0,-92C-10,-90 -10,-78 0,-74C10,-78 10,-90 0,-92Z','#ffb6cf')+L('M0,-90V-76M-4,-89L-2,-77M4,-89L2,-77','#e98aab',1.4):'');
 if(o.flowers)s+=each(7,i=>C(-32+i*11,-28+(i%2)*9,2,'#ffd76a'))+D('M12,-104C26,-96 32,-60 34,-30C26,-26 20,-30 18,-34C18,-60 14,-86 4,-100Z',o.sheer||'#ff5fa0','opacity=".85"')+L('M34,-31C27,-26 21,-29 18,-34','#ffd23f',2.6);
 const A={skin:sk,sleeve:o.plain?tp:'#c79bee',k:.62,w:12};
 const aL=arm(-1,-22,-99,o.pl==='adaab'?'adaabK':o.pl||'down',{...A,item:o.itemL}),front=o.pl==='adaab';s+=(front?'':aL)+arm(1,22,-99,o.pr||'down',{...A,band:R(-6,-3,12,6,'#ff8fc0',3),item:o.itemR});
 let f=E(-39,6,6,8,sk)+E(39,6,6,8,sk)+D('M-39,-6C-40,-42 40,-42 39,-6C40,26 22,40 0,40C-22,40 -40,26 -39,-6Z',sk)+face({brow:h,lash:1,es:1.14,eye:17,ey:4,browUp:17,mw:10,my:23,nose:'#bd8259',iris:'#4a2a1a'})
 +D('M-40,2C-48,-38 -20,-52 0,-52C22,-52 48,-38 40,2C38,-14 28,-28 6,-36C2,-32 -28,-28 -40,2Z',h)+L('M4,-37C-14,-32 -30,-20 -38,-4','#5a3a2c',2.2)+C(0,-13,3.3,'#d3163f');
 if(o.flowers&&!o.scarf)f+=[-34,-24,-12,0,12,24,34].map((x,i)=>flower(x,-52+Math.abs(x)*Math.abs(x)*.022,9.5,i%2?'#ffe3ea':'#fff4f2','#f7b9c8')).join('');
 else if(!o.scarf)f+=G(L('M-30,8C-20,-6 20,-6 30,8','#f7e6b4',6)+[-22,-11,0,11,22].map((x,i)=>{const r=i===2?12:i%2?9.5:7.5,y=-2-(22-Math.abs(x))*.3;return D(`M${x},${y+4}C${x-r*1.3},${y-r*.4} ${x-r*.8},${y-r*1.5} ${x},${y-r*1.6}C${x+r*.8},${y-r*1.5} ${x+r*1.3},${y-r*.4} ${x},${y+4}Z`,i%2?'#ffd6e6':'#d9c4ff')+L(`M${x},${y+2}V${y-r*1.3}M${x},${y+2}L${x-r*.6},${y-r}M${x},${y+2}L${x+r*.6},${y-r}`,'#fff',1.3)}).join(''),0,-42);
 else f+=D('M-42,-2C-52,-46 -22,-60 0,-60C24,-60 52,-46 42,-2C34,-26 18,-36 0,-38C-18,-36 -34,-26 -42,-2Z',o.scarf)+L('M-42,-3C-34,-26 -18,-36 0,-38C18,-36 34,-26 42,-3','#ffd23f',3);
 if(o.splat)f+=o.splat[0]||'';
 s+=`<g class="head" style="transform-origin:0 -115px">${G(f,0,-150)}</g>`+(o.splat?o.splat[1]:'')+(front?aL:'');
 return `<g class="ch ${o.cls||''}" data-who="sis">${s}</g>`}
function bro(o={}){ // about 170 tall
 const sk='#ecc09c',h='#3a241b',t=o.top||'#5f70b4',p=o.pants||'#a9c3dc';
 let s=D('M-22,-48L-23,-10H-3L0,-30L3,-10H23L22,-48Z',p)+L('M-22,-13H-4M4,-13H22','rgba(255,255,255,.6)',2.4)+E(-13,-4,12,7,'#2a2a30')+E(13,-4,12,7,'#2a2a30');
 s+=R(-8,-90,16,14,sk,5)+D('M-25,-76C-16,-86 16,-86 25,-76L29,-38Q0,-30 -29,-38Z',t)+L('M-9,-83Q0,-76 9,-83','rgba(255,255,255,.35)',2.4)+(o.trim?L('M0,-80V-52',o.trim,4):'')+(o.dots?each(9,i=>C(-18+(i%3)*18,-68+Math.floor(i/3)*12+(i%2)*3,2,o.dots)):'');
 const A={skin:sk,sleeve:t,k:.55,w:12};
 const aL=arm(-1,-22,-74,o.pl==='adaab'?'adaabK':o.pl||'down',{...A,item:o.itemL,band:o.bandL}),front=o.pl==='adaab';s+=(front?'':aL)+arm(1,22,-74,o.pr||'down',{...A,item:o.itemR,band:o.bandR});
 let f=E(-38,8,6.5,8.5,sk)+E(38,8,6.5,8.5,sk)+L('M-39,6q3,2 1,6M39,6q-3,2 -1,6','#c98d68',1.8)+D('M-38,-4C-38,-40 38,-40 38,-4C39,26 22,38 0,38C-22,38 -39,26 -38,-4Z',sk)+E(-27,18,8.5,5.5,'#f0806a','opacity=".3"')+E(27,18,8.5,5.5,'#f0806a','opacity=".3"')+face({brow:'#4a3026',es:1.12,eye:16,ey:6,browUp:14,browW:3.2,mw:9.5,my:23,nose:'#c98d68',iris:'#4a2a1a'})
 // short sides, ears out, choppy fringe swept across and a tuft on top
 +D('M-39,2C-49,-26 -40,-47 -20,-54C-14,-60 -2,-60 4,-56C10,-61 18,-57 20,-53C40,-46 49,-26 39,2C37,-3 36,-8 34,-13L28,-19L24,-12L15,-22L8,-13L-3,-23L-10,-14L-19,-22L-24,-13L-32,-17C-35,-12 -37,-5 -39,2Z',h,`stroke="${h}" stroke-width="2.4" stroke-linejoin="round"`)
 +L('M2,-52C-10,-46 -20,-36 -23,-24M6,-51C0,-42 -4,-34 -5,-27M10,-51C16,-44 20,-34 21,-24M18,-48C28,-42 33,-32 34,-20','#5c3d2e',2.4)+C(0,-8,3,'#d3163f');
 if(o.scarf)f+=D('M-44,-2C-54,-46 -22,-62 0,-62C24,-62 54,-46 44,-2C34,-24 18,-32 0,-34C-18,-32 -34,-24 -44,-2Z',o.scarf)+L('M-44,-3C-34,-24 -18,-32 0,-34C18,-32 34,-24 44,-3','#ffd23f',3);
 if(o.splat)f+=o.splat[0]||'';
 s+=`<g class="head" style="transform-origin:0 -88px">${G(f,0,-120)}</g>`+(o.splat?o.splat[1]:'')+(front?aL:'');
 return `<g class="ch ${o.cls||''}" data-who="bro">${s}</g>`}
/* your mom: pink sequin saree, black glasses, silver necklace */
const gma=(o={})=>adult({who:'h_amritsar',skin:'#cf9c74',hair:'gma',hc:'#211a1a',dress:'saree',bottom:'saree',top:'#eab8cc',pants:'#eab8cc',blouse:'#dfa3bd',trim:'#fbeaf1',necklace:'#d5dde4',glasses:'#1d1a1c',bindi:'#a3163f',w:16,face:{lash:1,brow:'#2a1d1a',mw:13,grin:1,nose:'#a06a48'},...o}).replace('</g><g class="arm armL',each(16,i=>C(-24+(i*17)%50,-120+(i*29)%104,1.7,'#fff','class="twk"'))+'</g><g class="arm armL');
/* festival clothes, from the family's own wedding photos */
const WED={dad:{dress:'kurta',long:1,top:'#f3c4a4',trim:'#e0a27c',vest:'#f8d3b8',pants:'#e9b795',shoe:'#1f1a1a'},mom:{dress:'lehenga',top:'#155468',sheer:'#2b7f98',trim:'#e6c878',necklace:'#e6c878',bandR:R(-9,-5,18,10,'#e6c878',3)},sis:{plain:1,flowers:1,top:'#e0246c',skirt:'#d61f8a',sheer:'#ff5f8f'},bro:{top:'#f5b196',trim:'#e08a6c',pants:'#f3c4a4',dots:'#fff'}};
const HAL={dad:{dress:'kurta',long:1,top:'#fff5e0',trim:'#f0a11c',vest:'#f0a11c',pants:'#fff5e0'},mom:{dress:'haldi',long:1,bare:0,top:'#fff3dc',bandR:R(-9,-5,18,10,'#fff',3)},sis:{plain:1,flowers:1,top:'#ff9d1e',skirt:'#e0246c',sheer:'#ffd23f'},bro:{top:'#f0a11c',trim:'#fff3d6',pants:'#fffaf0',dots:'#e0246c'}};
const mgr=(o={})=>adult({who:'mgr',skin:'#b97d4f',hair:'turban',hc:'#c4213f',pin:1,beard:'full',stache:'big',dress:'coat',top:'#0f7f86',trim:'#f2b632',sleeve:'#0f7f86',long:1,pants:'#fdf6e6',bandR:R(-10,-4,20,7,'#dfe5ea',3),face:{brow:'#2f2825',browW:4.5,my:25,mw:10,nose:'#8d5c37',blush:'#d0603f'},...o});
/* ---------- a friend at every stop ---------- */
const W=(o)=>adult({skin:'#c08a5e',hair:'bun',dress:'saree',bottom:'saree',w:15,face:{lash:1,brow:'#1d1715',mw:12,nose:'#9a6440'},bindi:'#d3163f',...o});
const M=(o)=>adult({skin:'#b57c50',pants:'#fff6e4',hair:'short',dress:'kurta',long:1,face:{brow:'#1d1715',browW:4,mw:12,nose:'#8f5a36'},...o});
const HOST={
 delhi:o=>W({who:'h_delhi',skin:'#c98f63',hair:'braid',top:'#ff8a2b',pants:'#ff8a2b',blouse:'#1d7a4a',trim:'#fff',...o}),
 amritsar:o=>gma(o),
 jaipur:o=>M({who:'h_jaipur',skin:'#b37648',hair:'safa',hc:'#e0315a',stache:'big',top:'#fff5e2',trim:'#e0315a',bottom:'dhoti',vest:'#e8791f',...o}),
 mumbai:o=>W({who:'h_mumbai',skin:'#bf8456',top:'#1fa07a',pants:'#1fa07a',blouse:'#c4213f',trim:'#ffc93c',...o}),
 kerala:o=>M({who:'h_kerala',skin:'#95603a',stache:'big',top:'#fffaf0',trim:'#e2b23c',bottom:'dhoti',pants:'#fffaf0',...o}),
 chennai:o=>W({who:'h_chennai',skin:'#99633c',top:'#b3246b',pants:'#b3246b',blouse:'#1d6f5c',trim:'#ffc93c',...o}),
 kolkata:o=>M({who:'h_kolkata',skin:'#b77c50',top:'#fff',trim:'#d3163f',bottom:'dhoti',glasses:'#3a2a22',pants:'#fffaf0',...o}),
 assam:o=>W({who:'h_assam',skin:'#d9a67c',top:'#f3dfa8',pants:'#f3dfa8',blouse:'#c4213f',trim:'#d3163f',...o}),
 varanasi:o=>M({who:'h_varanasi',skin:'#a86d42',hair:'short',hc:'#e6e1db',stache:'grey',top:'#f28c28',trim:'#ffd98a',bottom:'dhoti',face:{brow:'#cfc9c2',browW:4,mw:11,nose:'#85532f'},...o}),
 agra:o=>M({who:'h_agra',skin:'#c48b5f',top:'#5b8f6b',trim:'#e9f3d8',pants:'#fff6e4',vest:'#2f5b45',...o}),
 mathura:o=>W({who:'h_mathura',skin:'#bd8155',top:'#ffd23f',pants:'#8a3ec2',bottom:'skirt',blouse:'#e0315a',trim:'#ff5f9e',...o})
};
const nam=f=>o=>f({pl:'nam',pr:'nam',...o});
const DEFS=`<defs>
<radialGradient id="glow"><stop offset="0" stop-color="#ffd76a" stop-opacity=".85"/><stop offset="1" stop-color="#ffae22" stop-opacity="0"/></radialGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe07a"/><stop offset=".5" stop-color="#f4b52e"/><stop offset="1" stop-color="#d98a14"/></linearGradient>
<linearGradient id="teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18a0a2"/><stop offset="1" stop-color="#0b6a75"/></linearGradient>
<linearGradient id="marble" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#e2dfee"/></linearGradient>
<pattern id="scale" width="14" height="12" patternUnits="userSpaceOnUse"><rect width="14" height="12" fill="#6a5fd0"/><path d="M0,0a7,7 0 0 0 14,0M-7,6a7,7 0 0 0 14,0M7,6a7,7 0 0 0 14,0" fill="#4fc0cf" stroke="#8f86ec" stroke-width="1.6"/></pattern>
</defs>`;

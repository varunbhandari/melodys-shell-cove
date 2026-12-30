'use strict';
const PUR='#8a4fd0',BLU='#2f7fe0';
const STOPS=[
 {id:'delhi',n:'New Delhi',w:'नई दिल्ली',hi:['Namaste','नमस्ते'],pics:['capital','babydad','redfort','kites'],card:'redfort',st:'mr',icon:()=>G(M_.redfort(),0,26,.135)},
 {id:'amritsar',n:'Amritsar',w:'ਅੰਮ੍ਰਿਤਸਰ',hi:['Sat Sri Akal','ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ'],pics:['golden','turban','kitchen','equal'],card:'golden',icon:()=>G(M_.golden(),0,28,.21)},
 {id:'jaipur',n:'Jaipur',w:'जयपुर',hi:['Khamma Ghani','खम्मा घणी'],pics:['pinkcity','hawa','sibs','rakhi'],card:'hawa',icon:()=>G(M_.hawa(),0,34,.18)},
 {id:'mumbai',n:'Mumbai',w:'मुंबई',hi:['Namaskar','नमस्कार'],pics:['gateway','party','ganesha','modaks'],card:'gateway',icon:()=>G(M_.gateway(),0,30,.19)},
 {id:'kerala',n:'Kerala',w:'കേരളം',hi:['Namaskaram','നമസ്കാരം'],pics:['backwater','mahabali','pookalam','boats'],card:'backwater',icon:()=>palm(-22,34,.34)+palm(8,34,.4)+E(0,38,46,8,'#4fb3b0')},
 {id:'chennai',n:'Chennai',w:'சென்னை',hi:['Vanakkam','வணக்கம்'],pics:['tamil','roots','gopuram','pongal'],card:'gopuram',icon:()=>G(M_.gopuram(),0,36,.16)},
 {id:'kolkata',n:'Kolkata',w:'কলকাতা',hi:['Nomoshkar','নমস্কার'],pics:['howrah','pandal','durga','dhak'],card:'howrah',icon:()=>G(M_.howrah(),0,26,.13)},
 {id:'assam',n:'Assam',w:'অসম',hi:['Nomoskar','নমস্কাৰ'],pics:['tea','bihu','park','rhino'],card:'tea',icon:()=>G(rhino(.42),-4,26)},
 {id:'varanasi',n:'Varanasi',w:'वाराणसी',hi:['Shubh Deepavali','शुभ दीपावली'],pics:['ghats','rama','diyas','freedom'],card:'ghats',icon:()=>G(diya(1,.85),0,24)},
 {id:'agra',n:'Agra',w:'आगरा',hi:['Aadaab','آداب'],pics:['taj','fortagain','build','moon'],card:'taj',icon:()=>G(M_.taj(),0,26,.145)},
 {id:'mathura',n:'Mathura',w:'मथुरा',hi:['Radhe Radhe','राधे राधे'],pics:['spring','krishna','colours','holi'],card:'colours',icon:()=>BR.map((c,i)=>C(Math.cos(i*1.05)*22,Math.sin(i*1.05)*22,17,c,'opacity=".9"')).join('')}
];
const wide=(y,h,f)=>R(-400,y,2080,h,f);
const skyG=(a,b)=>`<defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+R(-400,0,2080,800,'url(#skg)');
/* family line-up on the right, host on the left, hello in the local language */
const FAM=(o={},x=0)=>G(dad({...(o.dad||{})}),930+x,740,1.18)+G(mom({pr:'wave',...(o.mom||{})}),1080+x,740,1.16)+G(sis({pl:'wave',...(o.sis||{})}),815+x,756,1.32)+G(bro({...(o.bro||{})}),1006+x,768,1.24);
/* the gesture that goes with each hello: palms together, or for Aadaab the right hand raised to the forehead */
const SAL=(id,kid)=>id==='agra'?{pl:'adaab',pr:'down'}:{pl:'nam',pr:'nam'};
/* a child says the hello: a recorded clip (kS sister, kB brother, kT together) when there is one, moving lips either way */
async function kidSay(c,k,key,who){
 const clip=!!(VOICE[k]&&VOICE[k][key]);
 const flap=async()=>{for(let i=0;i<8;i++){who.forEach(w=>{const e=fg.querySelector(`#k_${w} .ch`);if(e)e.classList.toggle('talk',i%2===0)});await c.wait(170)}};
 if(!clip)await flap();else if(who.length>1)await c.say(k+'.'+key);else await c.say(k+'.'+key)}
async function practice(c,s,o,hostO,bubble){
 const k=s.id,F={sis:[sis,600,756,1.85],bro:[bro,850,768,1.95]};
 const kid=(w,on)=>{const[f,x,y,z]=F[w];fg.querySelector('#k_'+w).innerHTML=`<g class="${on?'greet':''}">${G(f({...(o[w]||{}),...(on?SAL(k,1):{})}),x,y,z)}</g>`};
 c.fg(`<g class="fade">${G(dad({...(o.dad||{})}),725,735,1.1)}${G(mom({...(o.mom||{})}),985,735,1.1)}<g id="host">${G(HOST[k]({...SAL(k),...hostO}),300,745,1.3)}</g><g id="k_sis"></g><g id="k_bro"></g></g><g id="bub" transform="translate(0 -25)"></g>`);
 kid('sis');kid('bro');await c.wait(500);
 const tail=x=>`H${x+24}L${x},382L${x-24},348`;
 for(const[who,key,t]of[[['sis'],'gs',tail(600)],[['bro'],'gb',tail(850)],[['sis','bro'],'kT',tail(850)+tail(600)]]){
  turn(who.length>1?'both':who[0],1);who.forEach(w=>kid(w,1));fg.querySelector('#bub').innerHTML=bubble(t);sfx('pop',.35);
  await c.wait(350);if(who.length>1){await c.say(['g.try1','g.try2','g.try3'][STOPS.indexOf(s)%3]);who.forEach(w=>kid(w,1));fg.querySelector('#bub>g')?.classList.add('pulse');sfx('good',.35)}await kidSay(c,k,key,who);await c.wait(650);
  if(who.length<2){kid(who[0]);fg.querySelector('#bub').innerHTML='';await c.wait(200)}}
 await c.wait(1900);turn()}
async function hello(c,s,o={},hostO={},first){
 const k=s.id,H=HOST[k];c.fg(`<g class="fade">${FAM(o)}<g id="host">${G(H({pr:'wave',...hostO}),300,745,1.3)}</g><g id="bub"></g></g>`);
 await c.wait(500);if(first)await c.say(first);await c.say(k+'.h1');
 const bub=t=>`<g class="popin">${D(`M440,150H900Q930,150 930,180V318Q930,348 900,348${t}H440Q410,348 410,318V180Q410,150 440,150Z`,'#fff8ea','stroke="#f2b632" stroke-width="7" stroke-linejoin="round"')}<text x="670" y="${262}" text-anchor="middle" font-size="${s.hi[0].length>12?56:66}" fill="#8c1f38">${s.hi[0]}</text><text x="670" y="318" text-anchor="middle" font-size="38" fill="#0f7f86">${s.hi[1]}</text></g>`;
 fg.querySelector('#bub').innerHTML=bub('H520L440,400L462,348');fg.querySelector('#host').innerHTML=G(H({...SAL(k),...hostO}),300,745,1.3);
 await c.say(k+'.say');await practice(c,s,o,hostO,bub);c.fg('')}
const praise=['g.pr1','g.pr2','g.pr3'];
/* counts out loud but skips ahead if little fingers are quicker than the voice */
const count=(c,n)=>{if(n<=5&&!c.busy)c.say('g.c'+n,{gap:0})};
const ring=(r,c,k='glow')=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="9" class="${k}"/>`;
const PLAY={
/* 1. Kites: each half of the screen flies its own kite */
async delhi(c,s){
 c.bg(skyG('#6cc0f5','#fdf3dc')+cloud(180,170,1.2)+cloud(1090,130,1.3)+cloud(620,90,.9)+wide(640,160,'#8fc56a')+G(M_.redfort(),640,650,.98)+wide(648,152,'#7dbb5a')+each(8,i=>G(kite(BR[i%6],'#fff',.32),130+i*150,90+(i*67)%190)));
 await hello(c,s);await c.say('delhi.a0');
 const K=[{x:400,y:420,tx:400,ty:300,n:0,c1:PUR,c2:'#ff9ec0',b:420},{x:880,y:420,tx:880,ty:300,n:0,c1:BLU,c2:'#ffd23f',b:860}];let stars=[];const solo=set_.solo;if(solo)K.length=1;
 c.fg(L('','#fff',3,'id="s0"')+L('','#fff',3,'id="s1"')+G(sis({pr:'up'}),420,790,1)+G(bro({pl:'up'}),solo?500:860,792,1)+`<g id="stars"></g><g id="k0"></g><g id="k1"></g><g id="score"></g>`);
 K.forEach((k,i)=>fg.querySelector('#k'+i).innerHTML=kite(k.c1,k.c2,1.25));
 const score=()=>fg.querySelector('#score').innerHTML=K.map((k,i)=>each(5,j=>G(star(17,j<k.n?'#ffd23f':'rgba(255,255,255,.65)'),(solo?568:(i?760:380)-(i?0:72))+j*36,40))).join('');score();
 const spawn=i=>{const id='st'+Math.random().toString(36).slice(2,8),x=solo?rnd(170,1110):i?rnd(700,1110):rnd(170,580),y=rnd(110,400);fg.querySelector('#stars').insertAdjacentHTML('beforeend',`<g id="${id}">${G(`<g class="pulse">${C(0,0,46,'url(#glow)')}${star(32)}</g>`,x,y)}</g>`);stars.push({id,x,y,i})};
 c.move=(e,x,y)=>{if(e.pointerType==='mouse'&&!e.buttons)return;const k=K[solo||x<640?0:1];k.tx=x;k.ty=clamp(y-60,70,520);c.idle=0};c.down=c.move;
 let sp=0;spawn(0);if(!solo)spawn(1);
 c.tick((dt,t)=>{K.forEach((k,i)=>{k.tx=i?clamp(k.tx,665,1150):clamp(k.tx,130,solo?1150:615);const ox=k.x;k.x+=(k.tx-k.x)*Math.min(1,dt*4.5);k.y+=(k.ty+Math.sin(t*1.7+i)*14-k.y)*Math.min(1,dt*4.5);at('#k'+i,k.x,k.y,1,`rotate(${clamp((k.x-ox)*2.2+Math.sin(t*2+i)*5,-32,32).toFixed(1)})`);const hx=k.b+(i?-16:16),hy=i?680:640;fg.querySelector('#s'+i).setAttribute('d',`M${hx},${hy}Q${(hx+k.x)/2+30},${(hy+k.y)/2+70} ${k.x},${k.y+60}`);
  stars=stars.filter(q=>{if(q.i===i&&Math.hypot(q.x-k.x,q.y-k.y)<82){fg.querySelector('#'+q.id).remove();k.n++;sfx('star',.6,1+k.n*.05);burst(q.x,q.y,['#ffd23f','#fff'],18);score();if(k.n<5)c.later(450,()=>spawn(i));return false}return true})});});
 await c.say('delhi.a1');await c.until(()=>K.every(k=>k.n>=5),()=>c.say('delhi.a1'),11);c.move=c.down=null;
 sfx('win',.6);petals(50,['#ff9933','#fff','#138808']);await c.say('delhi.done')},
/* 2. Langar: serve everybody, turn by turn, then together */
async amritsar(c,s){
 const F={dad:{scarf:'#ff9d1e'},mom:{scarf:'#e0567a'},sis:{scarf:'#ffd23f'},bro:{scarf:'#4fb3b0'}};
 c.bg(skyG('#ffcf8a','#fff3d6')+wide(400,400,'#5fb3cf')+G(M_.golden(),640,452,1.06)+`<g opacity=".3" transform="translate(640 452) scale(1.06 -.5)">${M_.golden()}</g>`+wide(610,190,'#fdf6e8')+wide(610,10,'#e6d9bd'));
 await hello(c,s,F,{scarf:'#f3cbdb'},'amritsar.d0');await c.say('amritsar.a0');
 const X=[330,537,744,951];const seat=[M({skin:'#95603a',hair:'turban',hc:'#f28c28',beard:'full',stache:'big',top:'#fff',trim:'#2aa7a0'}),mom(F.mom),W({skin:'#c98f63',hair:'veil',hc:'#8a3ec2',dress:'kurta',long:1,top:'#e7b7f0',trim:'#8a3ec2',pants:'#e7b7f0',bindi:''}),dad(F.dad)];
 c.fg(`<g class="fade">${wide(560,240,'#d9a070')}${wide(556,14,'#c4213f')}${X.map((x,i)=>G(seat[i],x,690,.95)).join('')}${wide(600,200,'#d9a070')}${wide(604,150,'#c4213f')}${wide(612,6,'#ffd23f')}${wide(740,6,'#ffd23f')}${X.map((x,i)=>`<g id="p${i}" transform="translate(${x} 676)">${E(0,6,98,40,'rgba(0,0,0,.18)')}${E(0,0,98,40,'#e4eaee')}${E(0,-3,84,32,'#c6d0d8')}<g class="food"></g><g class="hl"></g>${E(0,-10,104,64,'transparent')}</g>`).join('')}${G(sis({...F.sis,pr:'side'}),190,780,1.08)}${G(bro({...F.bro,pl:'side'}),1092,786,1.1)}</g>`);
 const food=[()=>G(roti(1.05),-36,-6),()=>G(E(0,4,28,12,'#8c97a8')+E(0,0,28,12,'#c6d0d8')+E(0,-1,22,8.5,'#f2b632')+C(-6,-2,2.4,'#4f9a3a')+C(8,0,2,'#d3163f'),40,-14),()=>G(E(0,4,25,11,'#b9730c')+E(0,0,25,11,'#e2b23c')+E(0,-1,20,8,'#fffaf0')+C(-5,-2,2.4,'#8fbf5a')+C(6,-1,2.4,'#c98a45'),4,10)];
 for(let r=0;r<3;r++){turn(['sis','bro','both'][r]);const got=[0,0,0,0];let n=0;const col=[PUR,BLU,'#ffd23f'][r];
  X.forEach((x,i)=>{const p=fg.querySelector('#p'+i);p.querySelector('.hl').innerHTML=`<ellipse rx="106" ry="46" fill="none" stroke="${col}" stroke-width="8" class="glow"/>`;const q=p.cloneNode(true);p.replaceWith(q);tap(q,()=>{if(got[i])return;got[i]=1;n++;q.querySelector('.hl').innerHTML='';q.querySelector('.food').insertAdjacentHTML('beforeend',`<g class="popin">${food[r]()}</g>`);sfx('plop',.7,1+n*.08);burst(x,650,['#fff3c4','#ffd23f'],10,180);count(c,n)})});
  const id='amritsar.a'+(r+1);await c.say(id);await c.until(()=>n>=4,()=>c.say(id));sfx('good',.5);await c.wait(900)}
 turn();petals();sfx('win',.5);await c.say('amritsar.done')},
/* 3. Rakhi: she ties it, he gives a present, then a hug that takes both of them */
async jaipur(c,s){
 c.bg(skyG('#ffc08a','#fff0dc')+G(M_.hawa(),640,640,1.28)+wide(636,164,'#f3c9a0')+wide(636,10,'#e0a878')+garland(-60,20,340,20,70,20,12)+garland(340,20,940,20,80,28,12)+garland(940,20,1340,20,70,20,12));
 await hello(c,s,HAL);
 const des=[()=>flower(0,0,20,'#ff7fa0')+C(0,0,8,'#ffd23f'),()=>star(20,'#ffd23f')+C(0,0,7,'#2aa7a0'),()=>E(0,2,17,13,'#3fa15f')+C(18,-3,7,'#8fd07a')+each(3,i=>C(-8+i*8,0,3.6,'#8fd07a'))];
 let ch=-1,knots=0;
 const draw=(o={})=>{fg.querySelector('#sb').innerHTML=G(sis({...HAL.sis,pr:'side',neck:o.neck,...(o.s||{})}),o.sx||500,700,2.15)+G(bro({...HAL.bro,pl:'side',bandL:ch>=0?`<g>${L('M-8,-9V9',['#e0315a','#8a3ec2','#ff9d1e'][ch],6)}${G(des[ch](),0,0,.62)}${o.knots?each(o.knots,i=>C(-12+i*11,-19,3.6,'#ffd23f')):''}</g>`:'',...(o.b||{})}),o.bx||785,712,2.15)};
 c.fg('<g id="sb" class="fade"></g><g id="it"></g>');draw();turn('sis');
 const it=fg.querySelector('#it');it.innerHTML=`<g class="popin">${E(640,752,250,34,'#e2b23c')}${E(640,744,226,26,'#ffe07a')}</g>`+[0,1,2].map(i=>`<g id="r${i}" class="popin">${C(500+i*140,735,64,'transparent')}${G(ring(54,PUR),500+i*140,735)}${G(L('M-46,0H46',['#e0315a','#8a3ec2','#ff9d1e'][i],9)+des[i](),500+i*140,735,1.5)}</g>`).join('');
 [0,1,2].forEach(i=>tap('#r'+i,()=>{if(ch<0){ch=i;sfx('sparkle',.6)}}));await c.say('jaipur.a1');await c.until(()=>ch>=0,()=>c.say('jaipur.a1'));
 it.innerHTML='';draw();const wx=680,wy=610;it.innerHTML=`<g id="wr">${C(wx,wy,100,'transparent')}${G(ring(58,PUR),wx,wy)}</g>`;tap('#wr',(e,x,y)=>{if(knots<3){knots++;sfx('pop',.7,.9+knots*.15);burst(wx,wy,['#ffd23f','#ff7fa0'],14,220);draw({knots});count(c,knots)}});
 await c.say('jaipur.a2');await c.until(()=>knots>=3,()=>c.say('jaipur.a2'));sfx('good',.5);await c.wait(900);
 let ate=0;it.innerHTML=`<g id="lad" transform="translate(400 730)"><g class="pulse">${C(0,0,80,'transparent')}${C(0,0,38,'#f2a02c')}${each(9,i=>C(Math.cos(i*.7)*24,Math.sin(i*.7)*24,8,'#ffbe55'))}${C(0,0,5,'#7bb04a')}</g></g>`;tap('#lad',()=>{ate=1});await c.say('jaipur.a3');await c.until(()=>ate,()=>c.say('jaipur.a3'));
 sfx('rise',.4);await glide(c,'#lad',[400,730,1],[783,505,.4],700,120);it.innerHTML='';sfx('pop',.6);burst(785,500,['#f2a02c','#ffd23f'],14,200);await c.say('jaipur.b1');
 turn('bro');let open=0;const box=k=>G(R(-70,-60,140,110,'#2f7fe0',10)+R(-14,-60,28,110,'#ffd23f')+G(R(-80,-86,160,34,'#5b9df0',8)+R(-14,-86,28,34,'#ffd23f')+D('M0,-86C-50,-130 -60,-84 0,-86C60,-84 50,-130 0,-86Z','#ffd23f'),0,-k*16,1,`transform="rotate(${k*4})"`),0,0);
 it.innerHTML=`<g id="bx" transform="translate(880 725)"><g class="pulse"><g class="in">${box(0)}</g></g>${C(0,-20,110,'transparent')}</g>`;tap('#bx',()=>{if(open<3){open++;sfx('tap',.8,1+open*.12);fg.querySelector('#bx .in').innerHTML=box(open);burst(880,680,['#ffd23f','#fff','#5b9df0'],12,240)}});
 await c.say('jaipur.a4');await c.until(()=>open>=3,()=>c.say('jaipur.a4'));it.innerHTML='';sfx('win',.5);burst(700,560,BR,40,420);draw({knots,neck:1,s:{pl:'up',pr:'up'}});await c.say('jaipur.s1');
 turn('both');draw({knots,neck:1});const h=[0,0];const hp=[260,1020];
 it.innerHTML=hp.map((x,i)=>`<g id="h${i}" transform="translate(${x} 600)">${C(0,0,120,'transparent')}${G(ring(92,i?BLU:PUR),0,0)}<g class="fill" style="transform:scale(.6)">${heart(i?'#5b9df0':'#b07be8',1.7)}</g></g>`).join('');
 hp.forEach((x,i)=>tap('#h'+i,()=>{h[i]=Math.max(h[i],.01);h['d'+i]=1;sfx('pop',.6)}));const dn={};c.down=(e,x,y)=>{dn[e.pointerId]=x<640?0:1};c.up=e=>{const i=dn[e.pointerId];delete dn[e.pointerId];if(i!=null&&!Object.values(dn).includes(i))h['d'+i]=0};
 c.tick(dt=>{for(const i of[0,1]){h[i]=clamp(h[i]+(h['d'+i]||(set_.solo&&h['d'+(1-i)])?dt/1.1:-dt/6*(h[i]>0?1:0)),0,1);const e=fg.querySelector(`#h${i} .fill`);if(e)e.style.transform=`scale(${(.6+h[i]*.55).toFixed(2)})`}});
 await c.say('jaipur.a5');await c.until(()=>h[0]>.8&&h[1]>.8,()=>c.say('jaipur.a5'));c.down=c.up=null;it.innerHTML='';turn();draw({knots,neck:1,sx:560,bx:722,s:{pr:'side'}});
 for(let i=0;i<26;i++)add({x:rnd(420,860),y:rnd(420,640),vx:rnd(-60,60),vy:rnd(-260,-120),g:-20,r:rnd(7,15),c:pick(['#f0436a','#ff9ec0','#ffd23f']),l:rnd(1.2,2.2),t:0,k:'dot',d:.4});sfx('sparkle',.7);
 await c.say('jaipur.s2');await c.say('jaipur.b2');await c.say('jaipur.m1');petals();await c.say('jaipur.done')},
/* 4. Ganesha's birthday: two jobs at the same time */
async mumbai(c,s){
 c.bg(skyG('#ff9f7a','#ffe3b8')+wide(520,280,'#4fa8c9')+G(M_.gateway(),240,560,.8)+wide(556,244,'#e8cfa0')+wide(556,8,'#cfb07a')+[80,1190].map(x=>palm(x,600,1.2)).join(''));
 await hello(c,s);
 const FP=[[362,430],[348,320],[384,216],[462,138],[552,92],[640,76]],mir=[[918,430],[932,320],[896,216],[818,138],[728,92],[640,76]];
 c.fg(`<g class="fade">${R(330,130,30,470,'#8c1f38',8)}${R(920,130,30,470,'#8c1f38',8)}${D('M330,170C340,40 940,40 950,170L910,180C880,100 400,100 370,180Z','url(#gold)')}${D('M366,600V190C400,110 880,110 914,190V600Z','#ffd9a0','opacity=".75"')}${each(14,i=>`<g transform="translate(640 330) rotate(${i*25.7})">${D('M-12,0L0,-230L12,0Z','#fff','opacity=".3"')}</g>`)}${R(400,560,480,70,'#c4213f',10)}${R(380,550,520,22,'url(#gold)',8)}${G(ganesha(1.32),640,540)}<g id="fl"></g>${E(640,668,190,26,'#d98a14')}${E(640,660,176,20,'#ffe07a')}<g id="pl"></g><g id="spots"></g>${G(sis({pr:'up'}),215,775,1.35)}${G(bro({pl:'up'}),1075,780,1.4)}<g id="tray"></g></g>`);
 let f=0,m=0;const sp=fg.querySelector('#spots'),tr=fg.querySelector('#tray');
 sp.innerHTML=FP.map(([x,y],i)=>`<g id="f${i}">${C(x,y,62,'transparent')}${G(ring(26,PUR),x,y)}</g>`).join('');
 FP.forEach((p,i)=>tap('#f'+i,()=>{const e=fg.querySelector('#f'+i);if(!e||e.dataset.x)return;e.dataset.x=1;e.innerHTML='';f++;const a=p,b=FP[i+1]||FP[i],a2=mir[i],b2=mir[i+1]||mir[i];const g=(p,q)=>each(4,j=>marigold(p[0]+(q[0]-p[0])*j/4,p[1]+(q[1]-p[1])*j/4,17,j%2?'#ff9d1e':'#f4581f'));fg.querySelector('#fl').insertAdjacentHTML('beforeend',`<g class="popin">${g(a,b)}</g><g class="popin">${g(a2,b2)}</g>`);sfx('star',.5,1+f*.06);burst(p[0],p[1],['#ff9d1e','#ffd23f'],12,200)}));
 tr.innerHTML=[0,1,2,3,4].map(i=>{const x=1010+(i%3)*64-(i>2?-32:0),y=i>2?468:530;return `<g id="m${i}" transform="translate(${x} ${y})"><g class="pulse">${modak(1.05)}</g>${C(0,-14,48,'transparent')}</g>`}).join('');const MS=[0,1,2,3,4].map(i=>[1010+(i%3)*64-(i>2?-32:0),i>2?468:530]);
 [0,1,2,3,4].forEach(i=>tap('#m'+i,()=>{const e=fg.querySelector('#m'+i);if(e.dataset.x)return;e.dataset.x=1;const q=m;m++;sfx('plop',.7,1+m*.07);count(c,m);glide(c,e,[...MS[i],1],[540+q*50,658,1],550,110)}));
 turn('both');await c.say('mumbai.a0');await c.until(()=>f>=6&&m>=5,()=>c.say('mumbai.a0'),10);turn();sfx('win',.6);petals(80);for(const x of[300,640,980])burst(x,300,BR,30,420);await c.say('mumbai.done');sfx('good',.4);await c.wait(1500);await c.say('mumbai.d2');await c.wait(2200)},
/* 5. Snake boat: left paddle, right paddle */
async kerala(c,s){
 const pal=[-300,-60,170,420,700,930,1180,1420];
 c.bg(skyG('#8fdce6','#effff2')+C(1010,130,54,'#ffd23f')+cloud(300,130,1.1)+D('M-400,420Q-100,300 200,400T800,380T1400,390L1680,410V800H-400Z','#5fb87a')+`<g id="bk">${each(2,q=>G(pal.map((x,i)=>palm(x+300,470,.95+(i%3)*.18)).join(''),q*TW,0))}</g>`+wide(462,338,'#3fa9ab')+`<g id="wv">${each(2,q=>G(each(18,i=>L(`M${i*89},${510+(i*53)%250}q20,-12 40,0t40,0`,'#a9ece4',5,'opacity=".7"')),q*TW,0))}</g>`);
 await hello(c,s);let prog=0,sp=0,nL=0,nR=0,flash=[0,0],last=-1,both=[0,0];
 const row=(q,k)=>each(8,i=>`<g class="${k}">${C(0,-30,14,['#95603a','#a86d42','#7d4d2c'][i%3],`transform="translate(${-250+i*76} -40)"`)}${R(-262+i*76,-56,24,34,q,8)}${L(`M${-244+i*76},-46L${-206+i*76},34`,'#f2d29b',7)}</g>`);
 const pad=(id,x,col)=>`<g id="${id}" transform="translate(${x} 700)">${C(0,0,94,col,'opacity=".92"')}${C(0,0,82,'#fff8ea')}${ring(94,'#fff')}<g class="pp">${L('M-30,-46L20,34','#b8793f',12)}${D('M8,18C30,12 48,36 44,58C26,64 4,48 8,18Z','#d9a05a')}</g></g>`;
 c.fg(`<g class="fade"><g id="b2">${row('#fff','rw2')}${snakeboat(.72,'#7a2f2f')}</g><g id="b1">${G(dad(),-190,28,.62)}${G(mom(),-70,28,.62)}${G(sis({pr:'up'}),60,20,.82)}${G(bro({pr:'up'}),190,16,.86)}${[-250,-130,0,125,250].map((x,i)=>`<g class="oar">${L(`M${x+20},-36L${x+66},52`,'#f2d29b',9)}${E(x+68,56,9,17,'#e0a050',`transform="rotate(-26 ${x+68} 56)"`)}</g>`).join('')}${snakeboat(1.02)}${garland(-320,-36,340,-36,18,22,8)}</g><g id="fin"></g>${pad('pL',L0+125,PUR)}${pad('pR',R0-125,BLU)}${R(390,24,500,22,'rgba(255,255,255,.6)',11)}<g id="pg"></g></g>`);
 const hit=i=>{const now=c.t;const alt=last!==i;last=i;sp=Math.min(1.25,sp+(alt?.3:.17)*(set_.solo?1.6:1));both[i]=now;if(Math.abs(both[0]-both[1])<.45&&both[1-i]){sp=1.4;burst(i?R0-125:L0+125,640,['#fff','#a9ece4'],14,260)}flash[i]=1;sfx('paddle',.6,i?1.12:.95);sfx(i?'dhakR':'dhakL',.35);i?nR++:nL++;for(let q=0;q<8;q++)add({x:640+rnd(-300,300),y:600,vx:rnd(-160,20),vy:rnd(-220,-60),g:600,r:rnd(4,9),c:'#d9fbf5',l:.7,t:0,k:'dot',d:.5})};
 tap('#pL',()=>hit(0));tap('#pR',()=>hit(1));let sc=0,row_=0;
 c.tick((dt,t)=>{sp*=Math.exp(-dt*.75);prog=Math.min(1,prog+sp*dt*.052);sc+=sp*dt*330;row_+=dt*(2+sp*7);bg.querySelector('#bk')?.setAttribute('transform',`translate(${-(sc*.5%TW)-300} 0)`);bg.querySelector('#wv')?.setAttribute('transform',`translate(${-(sc%TW)} 0)`);at('#b1',650+Math.sin(t*1.3)*6,630+Math.sin(t*2)*5,1);at('#b2',560+Math.sin(t*.7)*40-prog*300,500+Math.sin(t*1.8+1)*4,1);fg.querySelectorAll('.oar').forEach(e=>e.setAttribute('transform',`translate(${(Math.sin(row_)*20).toFixed(1)} ${(-Math.abs(Math.cos(row_))*13).toFixed(1)})`));fg.querySelectorAll('.rw2').forEach(e=>e.setAttribute('transform',`scale(.72) translate(${(Math.sin(t*4)*8).toFixed(1)} 0)`));
  [0,1].forEach(i=>{flash[i]*=Math.exp(-dt*8);at(i?'#pR':'#pL',i?R0-125:L0+125,700,1-flash[i]*.14)});fg.querySelector('#pg').innerHTML=R(390,24,Math.max(22,500*prog),22,'#ffd23f',11)+G(star(18),390+500*prog,35)});
 turn('both');fg.querySelector('#who')?.setAttribute('transform','translate(0 44)');await c.say('kerala.a0');await c.until(()=>prog>.42,()=>c.say('kerala.a0'));await c.say('kerala.a1');await c.until(()=>prog>.78,()=>c.say('kerala.a2'));await c.say('kerala.a2');await c.until(()=>prog>=1,()=>c.say('kerala.a2'));
 turn();fg.querySelector('#fin').innerHTML=`<g class="popin">${R(1010,300,14,330,'#fff')}${each(18,i=>R(1010+(i%2)*7,300+i*18,7,18,'#222'))}${D('M1024,300L1130,336L1024,372Z','#e0315a')}</g>`;sfx('win',.7);petals(70);burst(640,420,BR,50,460);await c.say('kerala.done')},
/* 6. Pongal: cook together until the pot boils over */
async chennai(c,s){
 c.bg(skyG('#ffcf7a','#fff4d6')+each(18,i=>`<g transform="translate(1010 170) rotate(${i*20})">${D('M-12,-86L0,-126L12,-86Z','#ff9d1e')}</g>`)+C(1010,170,78,'#ffb93f')+palm(120,640,1.5)+palm(1190,640,1.4)+G(M_.gopuram(),420,640,1.05)+wide(630,170,'#d9a070')+wide(630,8,'#b97f4f'));
 await hello(c,s,HAL);await c.say('chennai.a0');let heat=0,full=0,boil=0;
 const bowl=(col,fill)=>D('M-62,-20C-56,40 56,40 62,-20Z',col)+E(0,-20,62,15,col)+E(0,-22,52,11,fill);
 c.fg(`<g class="fade">${G(pookalam(0,0,150),640,742,1,'')}</g><g transform="translate(640 700)">${R(-130,-14,70,40,'#b5553a',6)}${R(60,-14,70,40,'#b5553a',6)}<g id="fire"></g></g><g id="froth"></g>${G(pot(2),640,690)}<g id="in"></g>${G(cow(1),1130,650,.9)}${G(sis({...HAL.sis,pr:'side'}),250,770,1.5)}${G(bro({...HAL.bro,pl:'side'}),1010,775,1.55)}<g id="bw"></g>`.replace('class="fade"','class="fade" transform="translate(0 0)"'));
 const fire=()=>fg.querySelector('#fire').innerHTML=each(5,i=>G(`<g class="flame">${D('M0,-50C16,-26 18,-2 0,0C-18,-2 -16,-26 0,-50Z',i%2?'#ff7a1a':'#ffae22')}</g>`,-60+i*30,18,.4+heat*1.1));fire();
 const step=async(who,id,html,x,col,fall)=>{turn(who);let n=0;const b=fg.querySelector('#bw');b.innerHTML=`<g id="bb" transform="translate(${x} 600)"><g class="popin">${html}</g>${G(ring(84,who==='sis'?PUR:BLU),0,0)}${C(0,0,110,'transparent')}</g>`;
  tap('#bb',()=>{if(n>=3)return;n++;sfx(fall==='milk'?'splash':'plop',.6,.9+n*.1);count(c,n);at('#bb',x+(x<640?26:-26),585,1,`rotate(${x<640?24:-24})`);c.later(230,()=>at('#bb',x,600,1));for(let i=0;i<20;i++)add({x:640+rnd(-60,60),y:rnd(360,430),vx:rnd(-20,20),vy:rnd(60,160),g:500,r:fall==='milk'?rnd(6,11):rnd(4,7),c:col,l:.42,t:0,k:'dot',d:0});full++});
  await c.say(id);await c.until(()=>n>=3,()=>c.say(id));await c.wait(700);b.innerHTML=''};
 await step('sis','chennai.a1',bowl('#e2b23c','#fffdf2')+each(9,i=>E(-32+i*8,-26-(i%3)*4,5,2.6,'#fff')),440,'#fff','rice');
 await step('bro','chennai.a2',D('M-34,40C-54,0 -34,-20 -22,-40H22C34,-20 54,0 34,40Z','#c6d0d8')+E(0,-40,24,8,'#fff')+L('M-32,2H32','#fff',4),840,'#ffffff','milk');
 await step('sis','chennai.a3',bowl('#8c97a8','#a5602c')+each(4,i=>R(-34+i*18,-42,17,20,'#b8713a',3)),440,'#a5602c','jag');
 turn('both');fg.querySelector('#bw').innerHTML=[0,1].map(i=>`<g id="q${i}" transform="translate(${i?800:480} 690)">${C(0,0,100,'transparent')}${G(ring(64,i?BLU:PUR),0,0)}${G(D('M0,-44C20,-16 26,14 0,30C-26,14 -20,-16 0,-44Z','#ff7a1a')+D('M0,-14C10,0 12,16 0,26C-12,16 -10,0 0,-14Z','#ffe07a'),0,4,1.2)}</g>`).join('');
 [0,1].forEach(i=>tap('#q'+i,()=>{heat=Math.min(1,heat+(set_.solo?.13:.075));sfx('fire',.6,rnd(.9,1.2));fire();burst(i?800:480,660,['#ffae22','#ff7a1a'],8,200)}));
 c.tick((dt,t)=>{const h=boil?1.15:heat;fg.querySelector('#froth').innerHTML=h>.15?`<g transform="translate(640 ${503-h*40})">${each(7,i=>C(-84+i*28,Math.sin(t*5+i*1.7)*5+10,20+h*14,'#fffdf2'))}</g>`:'';if(heat>.2&&Math.random()<.25)steam(640+rnd(-60,60),440,-.4)});
 await c.say('chennai.a4');await c.until(()=>heat>=1,()=>c.say('chennai.a4'));boil=1;turn();fg.querySelector('#bw').innerHTML='';sfx('boil',.8);
 fg.querySelector('#in').innerHTML=`<g class="fade">${[-108,-60,64,112].map((x,i)=>D(`M${640+x-16},492q0,${70+i%2*40} 16,${84+i%2*40}q16,-14 16,-${84+i%2*40}Z`,'#fffdf2')).join('')}${E(640,494,142,22,'#fffdf2')}</g>`;
 for(let i=0;i<5;i++)c.later(i*260,()=>burst(640,440,['#fff','#fff6dc','#ffd23f'],26,420));await c.say('chennai.a5');sfx('win',.6);petals(60);await c.say('chennai.done');await c.wait(2200)},
/* 7. Dhak: my drum, your drum, both drums */
async kolkata(c,s){
 c.bg(skyG('#2c1c5a','#7a3a7a')+`<g opacity=".8">${G(M_.howrah(),640,560,1.25)}</g>`+wide(520,280,'#3a2a6a')+each(46,i=>C(-300+(i*137)%1900,(i*61)%330+10,3,['#ffe9a8','#ff9ec0','#9ff0e6'][i%3],'class="twk"'))+wide(640,160,'#c98a5a')+wide(640,8,'#a56a3f'));
 await hello(c,s);
 const dn=[W({skin:'#b77c50',top:'#fff',pants:'#fff',blouse:'#d3163f',trim:'#d3163f',pl:'up',pr:'up'}),M({skin:'#a86d42',top:'#ff9d1e',trim:'#fff',pl:'up',pr:'up'}),dad({pl:'up',pr:'up',top:'#7a1f4a',long:1,dress:'kurta',trim:'#ffd23f',pants:'#fff6e4'}),mom({pl:'up',pr:'up'})];
 c.fg(`<g class="fade">${R(400,110,28,490,'#e0315a',6)}${R(852,110,28,490,'#e0315a',6)}${D('M370,140C390,10 890,10 910,140Z','#ffd23f')}${D('M400,140C420,40 860,40 880,140Z','#e0315a')}${finial(640,42,'#ffd23f',2)}${R(428,140,424,460,'#5a1436')}${garland(428,146,640,146,50,12,10)}${garland(640,146,852,146,50,12,10)}${G(durga(1.12),640,590)}</g><g id="dance">${dn.map((p,i)=>`<g class="dn">${G(p,[280,370,910,1000][i],650,.92)}</g>`).join('')}</g><g id="d0"></g><g id="d1"></g>${G(sis({pr:'up'}),440,792,1.2)}${G(bro({pl:'up'}),840,794,1.25)}<g id="hit0">${E(248,680,190,140,'transparent')}</g><g id="hit1">${E(1032,680,190,140,'transparent')}</g>`);
 let lit=[0,0],bump=[0,0],n=0;const draw=i=>fg.querySelector('#d'+i).innerHTML=(lit[i]?`<g class="glow">${E(i?1032:248,690,176,104,i?'#7fb8ff':'#d0a5ff','opacity=".9"')}</g>`:'')+`<g class="dr">${G(dhak(1.5,i?BLU:PUR),i?1032:248,704)}</g>`;draw(0);draw(1);
 const hit=i=>{bump[i]=1;sfx(i?'dhakR':'dhakL',1,rnd(.97,1.03));if(lit[i]){lit[i]=0;n++;draw(i);burst(i?1032:248,620,i?['#7fb8ff','#fff']:['#d0a5ff','#fff'],14,260)}};tap('#hit0',()=>hit(0));tap('#hit1',()=>hit(1));
 c.tick((dt,t)=>{[0,1].forEach(i=>{bump[i]*=Math.exp(-dt*10);const e=fg.querySelector(`#d${i} .dr`);if(e)e.setAttribute('transform',`translate(${(i?1032:248)*(-bump[i]*.08)} ${704*(-bump[i]*.08)}) scale(${1+bump[i]*.08})`)});fg.querySelectorAll('.dn').forEach((e,i)=>e.setAttribute('transform',`translate(0 ${(-Math.abs(Math.sin(t*(2.2+n*.12)+i))*(8+n)).toFixed(1)})`))});
 const play=async(seq,gap)=>{for(const q of seq){turn(q==='B'?'both':q==='L'?'sis':'bro');lit=[q!=='R'?1:0,q!=='L'?1:0];draw(0);draw(1);await c.until(()=>!lit[0]&&!lit[1],()=>c.say(q==='B'?'kolkata.a2':'kolkata.a0'));await c.wait(gap)}};
 await c.say('kolkata.a0');await play('LRLR',380);await c.say('kolkata.a1');await play('LRLLRRLR',160);await c.say('kolkata.a2');await play('BBBB',240);
 turn();for(let i=0;i<8;i++)c.later(i*170,()=>sfx(i%2?'dhakR':'dhakL',.8));sfx('win',.5);petals(60);await c.say('kolkata.done')},
/* 8. Rhinos in the grass */
async assam(c,s){
 c.bg(skyG('#8fdbe8','#f3fff0')+D('M-400,420L-160,250L60,360L300,210L560,380L820,240L1060,370L1300,230L1680,420V800H-400Z','#8fbfae')+D('M-400,470Q0,340 400,450T1200,430T1680,460V800H-400Z','#7dc46a')+each(4,r=>each(34,i=>E(-300+i*56+(r%2)*28,466+r*22,30,15,r%2?'#4fa858':'#66b868')))+wide(550,250,'#9cc45a')+tree(90,560,1.5)+tree(1210,560,1.4));
 await hello(c,s);const P=[[230,560],[500,548],[780,548],[1050,560],[190,740],[450,752],[820,752],[1090,740]];const who=[1,1,1,1,1,0,0,0].sort(()=>Math.random()-.5);let n=0;
 const grass=k=>each(17,i=>L(`M${-100+i*12.5},16q${(i%3-1)*10},-60 ${(i%5-2)*10},${-112-(i%4)*16}`,['#6f9c36','#86b045','#9cc456'][(i+k)%3],11));
 c.fg(P.map(([x,y],i)=>`<g id="t${i}"><g class="rh"></g><g class="gr">${G(grass(i),x,y)}</g>${R(x-120,y-150,240,170,'transparent')}</g>`).join('')+G(sis(),600,790,1)+G(bro(),690,792,1.05));
 P.forEach(([x,y],i)=>tap('#t'+i,()=>{const e=fg.querySelector('#t'+i);if(e.dataset.x)return;sfx('rustle',.7,rnd(.9,1.2));let q=0;const f=dt=>{q+=dt*5;const a=Math.sin(q*6)*8*Math.max(0,1-q/2);e.querySelector('.gr').setAttribute('transform',`rotate(${a.toFixed(1)} ${x} ${y})`);if(q>2)c.ticks=c.ticks.filter(z=>z!==f)};c.tick(f);
  if(who[i]){e.dataset.x=1;n++;const last=n===5;e.querySelector('.rh').innerHTML=`<g class="hopw">${G(last?rhino(.72,1):rhino(1),x,y-26)}</g>`;c.later(1100,()=>{const h=e.querySelector('.hopw');h&&h.classList.remove('hopw')});sfx('snort',.6,last?1.5:rnd(.85,1.1));burst(x,y-90,['#fff','#ffd23f','#b5dd6a'],18,260);c.say('g.c'+n,{gap:60})}else{burst(x,y-90,['#fff','#ff9ec0','#ffd23f'],8,160)}}));
 await c.say('assam.a0');await c.until(()=>n>=5,()=>c.say('assam.a0'));await c.say('assam.a1');sfx('win',.5);petals(40,['#c98ae0','#ff9ec0','#fff']);await c.say('assam.done')},
/* 9. Diwali: watch, light, then make your own */
async varanasi(c,s){
 const fest=WED;
 c.bg(skyG('#0d1240','#3b2a6e')+each(60,i=>C(-300+(i*617+i*i*83)%1880,(i*131+i*i*37)%255+8,2+(i%3)*.9,'#fff','class="'+(i%7?'':'twk')+'"'))+G(M_.ghats(),640,560,1.3)+R(-400,0,2080,800,'#151848',0,'opacity=".46"')+wide(556,244,'#1b2358')+each(16,i=>D(arch(-20+i*86,384+(i%3)*4,14,26),'#ffd76a','opacity=".8"')));
 await hello(c,s,fest);
 c.fg(`<g class="fade">${G(gma({who:'',pr:'up'}),1030,768,1.2)}${G(dad({...fest.dad,pl:'up'}),560,770,1.25)}${G(mom({...fest.mom,pr:'up'}),730,770,1.24)}${G(sis({...fest.sis,pl:'up',pr:'up'}),410,784,1.4)}${G(bro({...fest.bro,pl:'up',pr:'up'}),880,788,1.4)}</g>`);
 let show=1;const loop=()=>{if(!show)return;firework(rnd(L0+130,R0-130),rnd(80,290),rnd(.8,1.15));c.later(rnd(620,1150),loop)};await c.say('varanasi.w1');loop();await c.wait(2600);await c.say('varanasi.w2');await c.wait(1300);await c.say('varanasi.w3');await c.wait(3600);show=0;await c.wait(900);
 const P=[[210,560],[380,590],[560,566],[740,590],[920,562],[1070,592],[290,700],[470,722],[650,700],[830,722],[1000,700]];let n=0;
 c.fg(`<g class="fade">${P.map(([x,y],i)=>`<g id="y${i}" transform="translate(${x} ${y})"><g class="dy">${diya(0,1.15)}</g>${G(ring(60,i%2?BLU:PUR),0,-12)}${C(0,-10,78,'transparent')}</g>`).join('')}</g>`);
 P.forEach(([x,y],i)=>tap('#y'+i,()=>{const e=fg.querySelector('#y'+i);if(e.dataset.x)return;e.dataset.x=1;n++;e.innerHTML=diya(1,1.15);sfx('diya',.6,1+(n%6)*.08);burst(x,y-50,['#ffd76a','#fff3b0'],12,180,120)}));
 turn('both');await c.say('varanasi.a1');c.say('varanasi.m1');await c.until(()=>n>=P.length&&!c.busy,()=>c.say('varanasi.a1'));sfx('sparkle',.6);await c.wait(900);
 let k=0;c.down=(e,x,y)=>{firework(x,clamp(y,70,430),1.1);k++};await c.say('varanasi.a2');const t0=c.t;await c.until(()=>k>=22||(k>=8&&c.t-t0>26),()=>c.say('varanasi.a2'));c.down=null;turn();for(let i=0;i<9;i++)c.later(i*230,()=>firework(rnd(L0+120,R0-120),rnd(70,300),1.2));
 fg.insertAdjacentHTML('beforeend',`<g class="fade">${FAM(fest,-290)}</g>`);await c.say('varanasi.done');await c.wait(900)},
/* 10. Taj Mahal: find the matching half */
async agra(c,s){
 c.bg(skyG('#ffb7a0','#ffe9dc')+cloud(200,130,1.1)+cloud(1080,170,1.2)+wide(610,190,'#8fc56a')+R(560,610,160,190,'#7fc4dd')+R(552,610,10,190,'#fff')+R(718,610,10,190,'#fff')+[250,370,480,800,910,1030].map(x=>D(`M${x-20},700C${x-26},640 ${x-8},600 ${x},584C${x+8},600 ${x+26},640 ${x+20},700Z`,'#3f8f55')).join('')+G(M_.taj(),640,612,1.25));
 await hello(c,s);
 c.bg(skyG('#18204f','#5a4a86')+each(40,i=>C(-300+(i*617+i*i*83)%1880,(i*131+i*i*37)%300+8,2,'#fff','class="'+(i%5?'':'twk')+'"'))+C(1040,120,50,'#fff6d0')+wide(610,190,'#2c5a4a')+R(560,610,160,190,'#35507f')+G(M_.taj().replace(/url\(#marble\)/g,'#5f5f86').replace(/#cfcbdd/g,'#4c4b72').replace(/#a9a4bf/g,'#3c3b60').replace(/#837d9e|#6f698c/g,'#2b2a4c').replace(/#efeaf5|#fff\b/g,'#6d6d94').replace(/#f2b632/g,'#8a7440'),640,612,1.42));
 const Z=[['min1',-325,-295,50,273],['dome',-146,-257,62,85],['min2',-246,-295,42,273],['win1',-168,-172,92,74],['win2',-168,-98,92,76]];const K=1.42;
 const clip=(z,m)=>{const[,x,y,w,h]=z;return `<clipPath id="cz${z[0]}${m}">${z[0]==='dome'?`<path d="M-146,-257H-104L-84,-222V-172H-146Z" transform="scale(${m?-1:1} 1)"/>`:`<rect x="${m?-x-w:x}" y="${y}" width="${w}" height="${h}"/>`}</clipPath><g clip-path="url(#cz${z[0]}${m})">${M_.taj()}</g>`};
 const cen=(z,m)=>{const[,x,y,w,h]=z,cx=x+w/2;return[640+(m?-cx:cx)*K,612+(y+h/2)*K]};
 c.fg(`<g id="lit"></g><g id="tg"></g>${G(sis({pr:'up'}),L0+105,790,1.3)}${G(bro({pl:'up'}),R0-105,792,1.35)}`);const lt=fg.querySelector('#lit'),tg=fg.querySelector('#tg');
 const light=(z,m)=>lt.insertAdjacentHTML('beforeend',`<g class="fade">${G(clip(z,m),640,612,K)}</g>`);
 const box=(z,m,id,col)=>{const[,x,y,w,h]=z,q=m?-x-w:x;return `<g id="${id}"><rect x="${640+q*K-8}" y="${612+y*K-8}" width="${w*K+16}" height="${h*K+16}" rx="18" fill="${col}" opacity=".28"/><rect class="glow" x="${640+q*K-8}" y="${612+y*K-8}" width="${w*K+16}" height="${h*K+16}" rx="18" fill="none" stroke="${col}" stroke-width="7"/><rect x="${640+q*K-34}" y="${612+y*K-14}" width="${w*K+68}" height="${h*K+28}" fill="transparent"/></g>`};
 await c.say('agra.a0');
 for(let r=0;r<Z.length;r++){const z=Z[r];let ok=0;turn('sis');tg.innerHTML=box(z,0,'zl','#c9a0ff');tap('#zl',()=>{ok=1});await c.until(()=>ok,()=>c.say('agra.a0'));light(z,0);sfx('star',.6);burst(...cen(z,0),['#fff','#c9a0ff'],20,260);
  ok=0;turn('bro');tg.innerHTML=box(z,1,'zr','#8fc4ff');tap('#zr',()=>{ok=1});await c.until(()=>ok,()=>c.say('agra.a0'));
  tg.innerHTML='';light(z,1);sfx('good',.5,1+r*.06);burst(...cen(z,1),['#fff','#8fc4ff'],20,260);if(r<Z.length-1){r%2===0?await c.say('agra.a1'):await c.wait(700)}}
 turn();lt.innerHTML=`<g class="fade">${E(640,400,560,330,'url(#glow)','opacity=".5"')}${G(M_.taj(),640,612,K)}<g opacity=".3" transform="translate(640 616) scale(${K} -.5)">${M_.taj()}</g></g>`;sfx('win',.6);for(let i=0;i<4;i++)c.later(i*300,()=>burst(rnd(300,980),rnd(150,400),['#fff','#fff3c4','#c9d8ff'],26,300));await c.say('agra.done')},
/* 11. Holi! */
async mathura(c,s){
 const wh={dad:{top:'#fff',pants:'#f7f3ea',dress:'kurta',long:1,trim:'#eee'},mom:{top:'#fff',pants:'#f7f3ea',dress:'kurta',bare:0,long:1,trim:'#eee'},sis:{plain:1,top:'#fff',skirt:'#fff',trim:'#eee'},bro:{top:'#fff',pants:'#f7f3ea'}};
 c.bg(skyG('#8fdcf7','#fff6fb')+tree(60,560,1.7,'#ff9ec0')+tree(1230,560,1.6,'#ffb6cf')+G(M_.haveli(),640,580,1.15)+wide(574,226,'#f3dcb4')+wide(574,8,'#d9b98a'));
 await hello(c,s,wh);
 const ppl=[['dad',dad({...wh.dad,pl:'up',pr:'up'}),760,752,1.26],['mom',mom({...wh.mom,pl:'up',pr:'wave'}),500,752,1.24],['h',HOST.mathura({top:'#fff',pants:'#fff',trim:'#f3e6d0',blouse:'#fff',pl:'up',pr:'up'}),270,740,1.18],['m2',mgr({pl:'up',pr:'up'}),1000,740,1.18],['sis',sis({...wh.sis,pl:'up',pr:'up'}),630,778,1.4],['bro',bro({...wh.bro,pl:'up',pr:'up'}),880,782,1.42]];
 c.fg(ppl.map(([id,h,x,y,k])=>`<g id="q_${id}" class="pp"><g transform="translate(${x} ${y}) scale(${k})">${h}<g class="sp"></g></g></g>`).join('')+'<g id="bl"></g>'+[0,1].map(i=>G(each(3,j=>G(D('M-34,-8C-30,24 30,24 34,-8Z','#c98a4a')+D('M-32,-8C-20,-34 20,-34 32,-8Z',BR[i*3+j]),j*76-76,0)),i?R0-150:L0+150,782)).join(''));
 let n=0,ci=0;const splat=(p,c1,a)=>{const g=fg.querySelector(`#q_${p[0]} .sp`);if(!g||g.childNodes.length>44)return;const kid=p[0]==='sis'||p[0]==='bro';for(let i=0;i<a;i++){const y=kid?rnd(-112,-24):rnd(-205,-40),x=rnd(-1,1)*(kid?20:28);g.insertAdjacentHTML('beforeend',C(x.toFixed(0),y.toFixed(0),rnd(5,kid?12:16).toFixed(0),c1,'opacity=".82"'))}if(Math.random()<.6){const hy=kid?(p[0]==='sis'?-196:-164):-312;g.insertAdjacentHTML('beforeend',C(rnd(-22,22).toFixed(0),(hy+rnd(0,14)).toFixed(0),rnd(7,12).toFixed(0),c1,'opacity=".75"')+C((Math.random()<.5?-26:26),kid?(p[0]==='sis'?-134:-104):-246,7,c1,'opacity=".6"'))}};
 const thr=(x,y,big=1)=>{const col=BR[ci++%6];powder(x,y,col,26*big,big);stain(x,y,col,70*big);sfx('splat',.6,rnd(.85,1.25));ppl.forEach(p=>{const cy=p[3]-150*p[4];if(Math.hypot(p[2]-x,(cy-y)*.7)<150*big)splat(p,col,big>1?5:3)})};
 let hop={};c.down=(e,x,y)=>{n++;thr(x,y)};let lp={};c.move=(e,x,y)=>{if(e.pointerType==='mouse'&&!e.buttons)return;const q=lp[e.pointerId];if(!q||Math.hypot(q[0]-x,q[1]-y)>90){lp[e.pointerId]=[x,y];if(q){n+=.4;thr(x,y,.8)}}};c.up=e=>{delete lp[e.pointerId]};
 c.tick((dt,t)=>ppl.forEach((p,i)=>fg.querySelector('#q_'+p[0])?.setAttribute('transform',`translate(${(Math.sin(t*2+i)*6).toFixed(1)} ${(-Math.abs(Math.sin(t*3.4+i*1.3))*(12+Math.min(16,n*.6))).toFixed(1)})`)));
 turn('both');await c.say('mathura.a0');await c.until(()=>n>=5,()=>c.say('mathura.a0'));const D0=ppl[0],hitP=(p,col)=>{powder(p[2],p[3]-240,col,30);splat(p,col,8);stain(p[2],p[3]-240,col,80);sfx('splat',.7)};
 hitP(D0,'#ff4f9a');await c.say('mathura.s1');await c.say('mathura.d1');await c.until(()=>n>=12,()=>c.say('mathura.a0'));for(let i=0;i<4;i++)c.later(i*140,()=>thr(rnd(300,1000),rnd(300,600)));hitP(ppl[4],'#ffd23f');hitP(ppl[5],'#ffd23f');await c.say('mathura.m1');await c.until(()=>n>=20,()=>c.say('mathura.b1'));await c.say('mathura.b1');await c.until(()=>n>=28,()=>c.say('mathura.b1'));
 c.down=c.move=c.up=null;const h=[0,0],d=[0,0],bl=fg.querySelector('#bl');bl.innerHTML=`<g id="ball" transform="translate(640 300)">${E(0,0,250,170,'#ff4f9a')}${E(-60,-60,90,44,'#fff','opacity=".35"')}${each(9,i=>C(Math.cos(i*.7)*150,Math.sin(i*.7)*95,24,BR[i%6]))}${D('M-20,168L0,150L20,168L0,186Z','#c4216a')}</g>`+[0,1].map(i=>`<g id="hb${i}" transform="translate(${i?900:380} 300)">${C(0,0,140,'transparent')}${C(0,0,58,i?BLU:PUR)}${G(kidFace(i?'bro':'sis',.9),0,0)}${ring(74,'#fff')}</g>`).join('');
 [0,1].forEach(i=>tap('#hb'+i,()=>{d[i]=1;h[i]=Math.max(h[i],.02);sfx('pop',.6)}));const dn={};c.down=(e,x)=>{dn[e.pointerId]=x<640?0:1};c.up=e=>{const i=dn[e.pointerId];delete dn[e.pointerId];if(i!=null&&!Object.values(dn).includes(i))d[i]=0};
 c.tick((dt,t)=>{[0,1].forEach(i=>h[i]=clamp(h[i]+(d[i]||(set_.solo&&d[1-i])?dt/1.3:-dt/6*(h[i]>0?1:0)),0,1));at('#ball',640+Math.sin(t*22)*4*(h[0]+h[1]),300+Math.sin(t*2)*8,.7+(h[0]+h[1])*.32)});
 await c.say('mathura.a1');await c.until(()=>h[0]>.85&&h[1]>.85,()=>c.say('mathura.a1'));bl.innerHTML='';c.down=c.up=null;turn();sfx('boom1',.8,1.3);sfx('splash',.8);for(let i=0;i<30;i++)c.later(i*45,()=>{thr(rnd(L0+60,R0-60),rnd(80,740),1.5)});ppl.forEach(p=>BR.forEach(q=>splat(p,q,2)));petals(60,BR);sfx('win',.5);await c.wait(1500);await c.say('mathura.done')}
};

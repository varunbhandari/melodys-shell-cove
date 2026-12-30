'use strict';
let idx=store.get('next',0),done_=store.get('done',[]),firstRide=!store.get('rode',0);
const REG={delhi:['dl','hr'],amritsar:['pb'],jaipur:['rj'],mumbai:['mh'],kerala:['kl'],chennai:['tn'],kolkata:['wb'],assam:['as'],varanasi:['up'],agra:['up'],mathura:['up']};
const REGC=['#f7c65b','#f39a6b','#e98bb0','#8fcf7f','#7fc4dd','#c79bea','#f2b27a','#9ad6c0'];
const mini=k=>G(G(coach().replace(/id="w(\d)"/g,'id="mw$1"').replace(/#w(\d)\)/g,'#mw$1)').replace(/id="seat\d"/g,''),-760,0)+G(engine().replace('id="stack"',''),-44,0)+[-640,-560,-240,-160,40,150,260].map(x=>G(wheel(38,'#f2b632','').replace('id=""',''),x,-34)).join(''),0,0,k);
/* the map */
const MO=[492,62,1.0];
const rail=(a,b)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return[mx-dy*.14,my+dx*.14]};
const railD=(a,b)=>{const q=rail(a,b);return `M${a[0]},${a[1]}Q${q[0].toFixed(0)},${q[1].toFixed(0)} ${b[0]},${b[1]}`};
const qp=(a,b,t)=>{const q=rail(a,b),u=1-t;return[u*u*a[0]+2*u*t*q[0]+t*t*b[0],u*u*a[1]+2*u*t*q[1]+t*t*b[1]]};
const mapArt=(hot)=>{const keys=Object.keys(INDIA.st),pts=['start',...STOPS.map(s=>s.id)].map(k=>INDIA.c[k]);
 return D(INDIA.all,'#0b5b66','transform="translate(5 8)" opacity=".55"')+D(INDIA.all,'#fbe3b0','stroke="#fff8e6" stroke-width="7" stroke-linejoin="round"')
 +keys.map((k,i)=>D(INDIA.st[k],hot&&REG[hot].includes(k)?'#ff7a3d':REGC[(i*5)%8],`stroke="#fff8e6" stroke-width="1.6" stroke-linejoin="round" ${hot&&REG[hot].includes(k)?'class="hotreg"':'opacity=".8"'}`)).join('')
 +`<g opacity=".95">${[[150,52,.17],[186,40,.2],[218,64,.17],[196,112,.13],[236,164,.13]].map(([x,y,k])=>D('M-90,60L0,-80L90,60Z','#8fa6cf',`transform="translate(${x} ${y}) scale(${k})"`)+D('M-32,-30L0,-80L32,-30L10,-40L-8,-26Z','#fff',`transform="translate(${x} ${y}) scale(${k})"`)).join('')}</g>`
 +pts.slice(0,-1).map((a,i)=>`<path d="${railD(a,pts[i+1])}" fill="none" stroke="${i<idx?'#8c1f38':'#fff'}" stroke-width="${i<idx?4:2.6}" stroke-dasharray="${i<idx?'':'1 7'}" stroke-linecap="round" opacity="${i<idx?1:.75}"/>`).join('')};
const pins=(cur)=>STOPS.map((s,i)=>{const[x,y]=INDIA.c[s.id],r=i>=8?6.5:9;return `<g transform="translate(${x} ${y})" class="pin" data-i="${i}">`+(done_.includes(i)?C(0,0,r,'#8c1f38','stroke="#fff" stroke-width="2"')+star(r*.62):C(0,0,r*.8,i===cur?'#ff3d3d':'#fff','stroke="#8c1f38" stroke-width="2.4"'))+'</g>'}).join('');
async function mapScene(say=true){
 const c=new Scene(),s=STOPS[idx];music('map');load('v_'+s.id);load('m_ride');load('m_'+s.id);
 const a=INDIA.c[idx?STOPS[idx-1].id:'start'],b=INDIA.c[s.id];const card=`<g id="card"><g class="popin">${R(-134,-96,268,206,'#fff8ea',16,'stroke="#f2b632" stroke-width="7"')}<svg x="-120" y="-82" width="240" height="130" viewBox="0 0 460 250">${V[s.card]()}</svg><text y="78" text-anchor="middle" font-size="32" fill="#8c1f38">${s.n}</text><text y="101" text-anchor="middle" font-size="19" fill="#0f7f86">${s.w}</text></g></g>`;
 c.bg(R(-400,0,2080,800,'#1f8f9c')+each(70,i=>L(`M${-380+(i*211)%2060},${20+(i*97)%780}q16,-9 32,0t32,0`,'#4fb3b8',4,'opacity=".7"')));
 c.fg(`<g id="mapG">${mapArt(s.id)}<g>${pins(idx)}</g><path id="path" d="" fill="none" stroke="#8c1f38" stroke-width="4.5" stroke-linecap="round"/><g id="trn"></g></g>
 <text x="${R0-250}" y="560" font-size="24" fill="#bfeae6" text-anchor="middle" transform="rotate(-14 ${R0-250} 560)" id="bob">Bay of Bengal</text><text x="502" y="500" font-size="24" fill="#bfeae6" text-anchor="middle" transform="rotate(62 502 500)" id="ars">Arabian Sea</text>
 ${G(mgr({pr:'side'}),L0+135,930,1.72)}<g id="cd" transform="translate(${L0+385} 670)"></g><g id="go"></g>`);
 const M=fg.querySelector('#mapG');M.setAttribute('transform',`translate(${MO[0]} ${MO[1]}) scale(${MO[2]})`);
 const tr=fg.querySelector('#trn');tr.innerHTML=mini(.034);const place=(t)=>{const p=qp(a,b,t),q=qp(a,b,Math.min(1,t+.02)),fl=q[0]<p[0]&&t<1?-1:1;tr.setAttribute('transform',`translate(${p[0].toFixed(1)} ${(p[1]-3).toFixed(1)}) scale(${fl} 1)`)};place(0);
 const dist=Math.hypot(a[0]-b[0],a[1]-b[1]),K=clamp(230/dist,1,3.4),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],to=K<1.06?MO:[830-mid[0]*K,350-mid[1]*K,K];
 await c.wait(900);const sp=c.say(s.id+'.map');await c.wait(1100);
 if(K>=1.06)for(const q of['#bob','#ars'])fg.querySelector(q).setAttribute('opacity',0);
 let t=0;await new Promise(r=>{const f=dt=>{t+=dt/1.6;const u=Math.min(1,t),e=u*u*(3-2*u);M.setAttribute('transform',`translate(${MO[0]+(to[0]-MO[0])*e} ${MO[1]+(to[1]-MO[1])*e}) scale(${MO[2]+(to[2]-MO[2])*e})`);if(u===1){c.ticks=c.ticks.filter(x=>x!==f);r()}};c.tick(f)});
 const path=fg.querySelector('#path');path.setAttribute('d',railD(a,b));const len=path.getTotalLength();path.setAttribute('stroke-dasharray',len);path.setAttribute('stroke-width',4.5/Math.sqrt(K));
 let q=0;c.tick(dt=>{q=Math.min(1,q+dt/2.2);path.setAttribute('stroke-dashoffset',len*(1-q));place(q*.12)});
 c.later(1500,()=>{fg.querySelector('#cd').innerHTML=card;sfx('stamp',.5);const h=fg.querySelectorAll('.hotreg');h.forEach(e=>e.classList.add('glowr'))});
 await sp;const g=fg.querySelector('#go');g.innerHTML=`<g transform="translate(${R0-135} 665)"><g class="popin"><g class="pulse">${C(0,0,98,'#fff8ea','stroke="#f2b632" stroke-width="9"')}${G(mini(.155),36,38)}</g>${C(0,0,115,'transparent')}</g></g>`;
 let ok=0;tap('#go',()=>{if(ok)return;ok=1;sfx('whistle',.55);go(()=>rideScene())});sfx('good',.3);c.say('g.ready');c.until(()=>ok,()=>c.say('g.ready'),12)}
/* the train ride */
async function rideScene(){
 const c=new Scene(),s=STOPS[idx],l=LAND[s.id];music('ride');
 c.bg(skyG(l.sky[0],l.sky[1])+`<g id="lc">${each(2,q=>G(cloud(200,120,1)+cloud(760,80,.8)+cloud(1300,150,1.15),q*TW,0))}</g><g id="lf">${farLayer(l)}</g>`+wide(590,220,l.g2)+`<g id="lm">${midLayer(l)}</g>`+wide(628,180,l.g2)+`<g id="ln">${each(2,q=>G(each(22,i=>D(`M${i*73},640q8,-22 16,0q8,-28 16,0Z`,l.g)),q*TW,0))}</g>`+wide(700,30,'#a58468')+`<g id="lt">${each(50,i=>R(-400+i*46,704,22,20,'#6d4a35',3))}</g>`+wide(697,8,'#8c97a8')+wide(697,3,'#dfe5ea')+wide(738,70,l.g));
 const tk=Math.min(1.04,(R0-L0-16)/1226),tx=640-693*tk,ty=704-700*tk,TX=x=>tx+x*tk,TY=y=>ty+y*tk;
 c.fg(`<g transform="translate(${tx} ${ty}) scale(${tk})"><g id="tr">${G(coach(),96,700)}${G(engine(),812,700)}${[232,640].map((x,i)=>`<g class="sw" data-x="${x}"></g>`).join('')}<g id="wa" class="big"></g><g id="wb" class="big"></g></g></g><g id="fr"></g><g transform="translate(${tx} ${ty}) scale(${tk})"><g id="hand"></g><g id="hits">${`<g id="ha">${E(400,620,300,185,'transparent')}</g><g id="hb">${E(955,620,300,185,'transparent')}</g>`}</g></g>`);
 const seat=[[mom(),134,.82],[sis(),62,.86],[bro({pr:'wave'}),44,.9],[dad(),134,.82],[mgr({pr:'wave'}),146,.86]];seat.forEach(([h,y,k],i)=>{fg.querySelector('#seat'+i).innerHTML=G(h,0,y,k)});
 const sm=[[190,664],[600,664],[700,664],[1080,664]];const swG=fg.querySelectorAll('.sw');swG[0].innerHTML=G(wheel(36,'#c98a14','sw0'),160,664)+G(wheel(36,'#c98a14','sw1'),650,664);swG[1].innerHTML=G(wheel(36,'#c98a14','sw2'),742,664)+G(wheel(36,'#c98a14','sw3'),1130,664);
 fg.querySelector('#wa').innerHTML=`<g transform="translate(400 616)"><g id="ga"></g>${wheel(88,PUR,'bw1')}${G(kidFace('sis',.52))}</g>`;fg.querySelector('#wb').innerHTML=`<g transform="translate(955 616)"><g id="gb"></g>${wheel(88,BLU,'bw2')}${G(kidFace('bro',.52))}</g>`;
 let v=.0,ang=0,x=0,ph=0,tapT=[-9,-9],bump=[0,0],arriving=0,slow=0,teams=0,taps=0;const stops=[];
 const hit=i=>{if(arriving)return;taps++;v=Math.min(1,v+(set_.solo?.36:.24));tapT[i]=c.t;bump[i]=1;sfx('clack',.7,i?1.1:.95);const X=i?955:400;burst(TX(X),TY(616),i?['#8fc4ff','#fff']:['#d0a5ff','#fff'],8,240);if(!set_.solo&&tapT[1-i]>c.t-.42){v=1.25;tapT=[-9,-9];teams++;sfx('sparkle',.4);burst(640,560,['#ffd23f','#fff'],16,340);if(teams===2&&!c.busy){sfx('whistle',.4);c.say('g.both1')}else if(teams===9&&!c.busy)c.say('g.both2')}};
 tap('#ha',()=>hit(0));tap('#hb',()=>hit(1));
 const Q=q=>bg.querySelector(q),lc=Q('#lc'),lf=Q('#lf'),lm=Q('#lm'),ln=Q('#ln'),lt=Q('#lt'),w=['bw1','bw2','sw0','sw1','sw2','sw3'].map(i=>fg.querySelector('#'+i)),T=fg.querySelector('#tr'),ga=fg.querySelector('#ga'),gb=fg.querySelector('#gb');ga.innerHTML=gb.innerHTML=`<circle r="104" fill="none" stroke="#fff6c9" stroke-width="12" class="glow"/>`;
 const mv=(e,k)=>e&&e.setAttribute('transform',`translate(${(-(x*k)%TW-300).toFixed(1)} 0)`);
 c.tick((dt,t)=>{v*=Math.exp(-dt*(arriving?1.1:.2));if(v<.015)v=0;x+=v*dt*520;ang+=v*dt*520/88*57.3;mv(lc,.08);mv(lf,.18);mv(lm,.6);mv(ln,1);lt.setAttribute('transform',`translate(${(-(x%46)).toFixed(1)} 0)`);w.forEach((e,i)=>e.setAttribute('transform',`rotate(${(ang*(i>1?2.4:1)%360).toFixed(1)})`));
  T.setAttribute('transform',`translate(0 ${(Math.sin(x*.045)*2.2*Math.min(1,v*2)).toFixed(2)})`);bump[0]*=Math.exp(-dt*9);bump[1]*=Math.exp(-dt*9);[['#wa',400],['#wb',955]].forEach(([q,cx],i)=>fg.querySelector(q).setAttribute('transform',`translate(${cx*-bump[i]*.09} ${616*-bump[i]*.09}) scale(${1+bump[i]*.09})`));
  const need=v<.42&&!arriving?1:0;ga.setAttribute('opacity',need);gb.setAttribute('opacity',need);
  ph+=v*dt*4.4;if(ph>1&&v>.05){ph=0;c.alt=!c.alt;sfx(c.alt?'chuff1':'chuff2',.16+v*.16,.85+v*.25);steam(TX(1133),TY(326),v)}slow=v<.09?slow+dt:0});
 const moving=()=>v>.12;const nud=()=>{c.say(pick(['g.n1','g.n2','g.n3']))};
 await c.wait(700);
 if(firstRide){fg.querySelector('#hand').innerHTML=[400,955].map((X,i)=>`<g transform="translate(${X+30} 690)"><g class="hopw" style="animation-delay:${i*.27}s">${D('M-8,-54C-8,-66 10,-66 10,-54V-22C26,-26 46,-20 46,-4C46,22 34,40 10,40C-12,40 -22,24 -34,4C-38,-8 -24,-12 -16,-2L-8,6Z','#fff8ea','stroke="#8c1f38" stroke-width="5" stroke-linejoin="round"')}</g></g>`).join('');await c.say('g.how1');c.say('g.how2')}
 else c.say(idx%2?'g.chalo':'g.chalo2');
 await c.until(()=>taps>=2&&moving(),()=>c.say('g.how1'),8);fg.querySelector('#hand').innerHTML='';firstRide=false;store.set('rode',1);sfx('whistle',.4);await c.wait(1300);if(Math.random()<.5)await c.say(pick(['g.choo','g.fast']));
 const F=fg.querySelector('#fr'),frame=p=>`<g transform="translate(640 158)"><g class="popin">${R(-262,-150,524,296,'#8c1f38',26)}${R(-254,-142,508,280,'url(#gold)',22)}<svg x="-240" y="-131" width="480" height="260" viewBox="0 0 460 250" preserveAspectRatio="none">${V[p]()}</svg>${R(-240,-131,480,260,'none',6,'stroke="#8c1f38" stroke-width="4"')}${[-1,1].map(q=>flower(q*250,-140,17,'#ff9d1e')+flower(q*250,136,17,'#ff9d1e')).join('')}</g></g>`;
 for(let i=0;i<4;i++){await c.until(moving,nud,4);F.innerHTML=frame(s.pics[i]);sfx('pop',.35);await c.wait(350);await c.say(`${s.id}.r${i+1}`,{gap:750})}
 await c.until(moving,nud,4);F.innerHTML='';await c.wait(500);arriving=1;sfx('whistle',.55);await c.wait(1700);await c.say(idx%2?'g.arr2':'g.arr1');go(stopScene)}
/* a stop, then its stamp */
async function stopScene(){const c=new Scene(),s=STOPS[idx];music(s.id);await PLAY[s.id](c,s);if(!c.on)return;if(idx%2===0)await c.say(set_.solo?'g.pr3':praise[idx/2%3]);await c.wait(500);go(stampScene)}
const stampArt=(i,k=1)=>{const s=STOPS[i],col=['#c4213f','#b9730c','#d5559a','#0f7f86','#2f8f4e','#8a3ec2','#c4213f','#3f8f55','#e0782b','#4a5fae','#d5559a'][i];return G(C(0,0,72,'#fffaf0',`stroke="${col}" stroke-width="5"`)+C(0,0,63,'none',`stroke="${col}" stroke-width="2.4" stroke-dasharray="5 5"`)+`<clipPath id="sc${i}"><circle r="60"/></clipPath><g clip-path="url(#sc${i})">${G(s.icon(),0,-10,.92)}${R(-62,26,124,40,col)}</g><text y="48" text-anchor="middle" font-size="18" fill="#fff">${s.n}</text>`,0,0,k)};
const SP=i=>i<6?[272+(i%3)*142,280+Math.floor(i/3)*210]:[724+((i-6)%3)*142,280+Math.floor((i-6)/3)*210];
const book=()=>`<g class="fade">${R(170,110,940,560,'#8c1f38',34)}${R(190,128,900,524,'#fff3d6',24)}${R(634,128,12,524,'#e2cfa3')}${flower(640,630,16,'#ff9d1e')}<text x="640" y="80" font-size="46" fill="#ffe3a3" text-anchor="middle">Our train trip around India</text>${STOPS.map((s,i)=>{const[x,y]=SP(i);return `<circle cx="${x}" cy="${y}" r="68" fill="none" stroke="#d9c08a" stroke-width="3.4" stroke-dasharray="7 8"/>`}).join('')}</g>`;
async function stampScene(){
 const c=new Scene(),i=idx;music('map');const had=done_.includes(i);if(!had){done_.push(i);store.set('done',done_)}
 c.bg(R(-400,0,2080,800,'#0f7f86')+each(60,q=>G(flower(0,0,16,'rgba(255,255,255,.12)','rgba(255,255,255,.12)'),-360+(q%15)*140+(Math.floor(q/15)%2)*70,60+Math.floor(q/15)*220)));
 c.fg(book()+done_.filter(q=>q!==i).map(q=>G(stampArt(q),...SP(q))).join('')+'<g id="ns"></g>');
 await c.wait(700);const p=SP(i);fg.querySelector('#ns').innerHTML=`<g transform="translate(${p[0]} ${p[1]})"><g class="thump">${stampArt(i,1)}</g></g>`;await c.wait(330);sfx('stamp',1);burst(p[0],p[1],['#ffd23f','#ff9d1e','#fff'],26,320);
 await c.say(['g.st1','g.st2','g.st3'][i%3]);await c.wait(700);idx=i+1;if(idx>=STOPS.length){idx=0;store.set('next',0);go(finale)}else{store.set('next',idx);go(()=>mapScene())}}
/* everyone comes back for a party */
async function finale(){
 const c=new Scene();music('mathura');c.bg(skyG('#2b2468','#e0785a')+each(50,i=>C(-300+(i*617+i*i*83)%1880,(i*131+i*i*37)%300+8,2,'#fff','class="twk"'))+wide(560,240,'#a06a3f')+G(coach(),20,585,.9)+G(engine(),664,585,.9)+[70,200,420,560,700,830,960].map((x,i)=>G(wheel(34,'#c98a14','fw'+i),x+30,556)).join('')+garland(-100,30,640,30,90,34,13)+garland(640,30,1380,30,90,34,13));
 c.fg(`<g class="fade">${Object.keys(HOST).filter(k=>k!=='amritsar').map((k,i)=>`<g class="hop" style="animation-delay:${-i*.13}s">${G(HOST[k]({pl:'up',pr:i%2?'wave':'up'}),L0+60+i*((R0-L0-120)/9),650,.74)}</g>`).join('')}${G(mgr({pr:'wave'}),250,790,1.12)}${G(mom({...WED.mom,pl:'wave'}),420,792,1.1)}${G(sis({...WED.sis,pl:'up',pr:'up'}),560,796,1.25)}${G(bro({...WED.bro,pl:'up',pr:'up'}),700,797,1.25)}${G(dad({...WED.dad,pr:'wave'}),850,792,1.12)}${G(gma({who:'',pr:'wave'}),1010,792,1.08)}</g><g id="ag"></g>`);
 petals(80);let s=1;const fwk=()=>{if(!s)return;firework(rnd(L0+100,R0-100),rnd(60,230),.8);c.later(rnd(1200,2400),fwk)};fwk();c.down=(e,x,y)=>firework(x,clamp(y,60,330),.8);
 for(const k of['f1','f2','f3','f4','f5'])await c.say('g.'+k,{gap:700});await c.wait(3500);await c.say('g.f6');
 fg.querySelector('#ag').innerHTML=`<g transform="translate(${R0-130} 130)"><g class="popin"><g class="pulse">${C(0,0,84,'#fff8ea','stroke="#f2b632" stroke-width="9"')}${G(mini(.13),30,30)}</g></g></g>`;tap('#ag',()=>{s=0;sfx('whistle',.5);done_=[];store.set('done',done_);go(()=>mapScene())})}
/* 1 or 2 players, on the title screen */
function drawPlayers(){const g=fg.querySelector('#players');if(!g)return;const seg=(n,x,on)=>`<g id="pl${n}" transform="translate(${x} 296)">${R(-122,-36,244,72,on?'#8c1f38':'#fff8ea',36,`stroke="${on?'#f2b632':'#e2cfa3'}" stroke-width="6"`)}${n===1?G(kidFace('sis',.46),-82,0):G(kidFace('bro',.46),-62,0)+G(kidFace('sis',.46),-90,0)}<text x="${n===1?28:36}" y="10" text-anchor="middle" font-size="28" fill="${on?'#fff8ea':'#8c1f38'}">${n===1?'1 player':'2 players'}</text></g>`;
 g.innerHTML=seg(1,508,set_.solo)+seg(2,772,!set_.solo);for(const n of[1,2])tap('#pl'+n,()=>{set_.solo=n===1?1:0;store.set('solo',set_.solo);sfx('pop',.6);drawPlayers()})}
/* title */
function title(){
 const c=new Scene();c.bg(skyG('#ff9d6b','#ffe9b8')+each(16,i=>`<g transform="translate(640 470) rotate(${i*22.5})">${D('M-44,0L0,-1100L44,0Z','#fff','opacity=".16"')}</g>`)+C(640,470,150,'#ffd76a','opacity=".65"')+D('M-400,560Q0,440 420,540T1160,510T1680,560V800H-400Z','#e0855a')+G(M_.taj(),1010,560,.62)+G(M_.redfort(),190,566,.42)+G(M_.gopuram(),-90,570,.6)+G(M_.hawa(),1360,570,.6)+wide(560,240,'#c96f4a')+wide(560,8,'#b45c3a')+garland(-60,14,640,14,60,32,13)+garland(640,14,1340,14,60,32,13));
 const go1=done_.length&&done_.length<11&&idx>0;
 c.fg(`${G(coach(),300,612,.62)}${G(engine(),744,612,.62)}${[340,470,600,700,790,880,970].map((x,i)=>G(wheel(26,'#c98a14','tw'+i),x,590)).join('')}
 <text x="640" y="176" text-anchor="middle" font-size="132" fill="#8c1f38" stroke="#fff8ea" stroke-width="18" paint-order="stroke" stroke-linejoin="round">Chalo India!</text><text x="640" y="234" text-anchor="middle" font-size="36" fill="#8c1f38" stroke="#fff8ea" stroke-width="8" paint-order="stroke" stroke-linejoin="round">A family train trip</text>
 ${G(dad({pr:'wave'}),330,770,1.12)}${G(mom({pl:'wave'}),210,770,1.1)}${G(sis({pl:'up'}),450,778,1.3)}${G(bro({pl:'wave'}),850,780,1.3)}${G(mgr({pl:'wave'}),1000,772,1.16)}
 <g id="players"></g>
 <g id="play" transform="translate(650 690)"><g class="pulse">${C(0,0,84,'url(#gold)','stroke="#fff8ea" stroke-width="10"')}${D('M-24,-40L44,0L-24,40Z','#8c1f38','stroke="#8c1f38" stroke-width="12" stroke-linejoin="round"')}</g>${C(0,0,110,'transparent')}</g>`);
 const seat=[[mom(),134,.82],[sis(),62,.86],[bro(),44,.9],[dad(),134,.82],[mgr(),146,.86]];seat.forEach((q,i)=>{const e=fg.querySelector('#seat'+i);if(e)e.innerHTML=''});
 drawPlayers();
 let ok=0;tap('#play',async()=>{if(ok)return;ok=1;audioOn();if(!sfxB)sfxB=await load('sfx');sfx('whistle',.6);const g=load('v_g');await music('map');await g;if(!c.on)return;fg.querySelector('#play').innerHTML='';petals(50);
  if(go1){await c.say('g.chalo2');go(()=>mapScene());return}
  let skip=0;c.later(1500,()=>{fg.querySelector('#play').innerHTML=G(C(0,0,46,'#fff8ea','stroke="#f2b632" stroke-width="7"')+D('M-14,-18L6,0L-14,18ZM6,-18L26,0L6,18Z','#8c1f38'),0,30);tap('#play',()=>{if(!skip){skip=1;go(()=>mapScene())}})});
  for(const k of['w1','w2','w3','w4','w5','w6'])await c.say('g.'+k);if(!skip)go(()=>mapScene())})}
/* the two small buttons, held down so little hands don't press them by accident */
const hold=(id,ms,f)=>{const b=$(id);let t;b.addEventListener('pointerdown',e=>{e.stopPropagation();b.classList.add('hold');t=setTimeout(()=>{b.classList.remove('hold');f()},ms)});for(const n of['pointerup','pointerleave','pointercancel'])b.addEventListener(n,()=>{clearTimeout(t);b.classList.remove('hold')});b.addEventListener('keydown',e=>{if(e.key==='Enter')f()})};
hold('#home',1400,()=>{if(AC)go(()=>mapScene())});
const P$=$('#panel');
function panel(){P$.hidden=false;P$.innerHTML=`<div class="box"><h2>For grown-ups</h2><p>Pick any stop to ride there next. The trip saves itself after every stamp.</p><div class="grid">${STOPS.map((s,i)=>`<button data-s="${i}" class="${i===idx?'on':''}">${i+1}. ${s.n}</button>`).join('')}</div><h3>Skip the train and go straight to a celebration</h3><div class="row">${[['Rakhi',2],['Diwali',8],['Holi',10]].map(([n,i])=>`<button data-p="${i}">${n}</button>`).join('')}</div><h3>Players</h3><div class="row"><button data-n="1" class="${set_.solo?'on':'alt'}">1 player</button><button data-n="0" class="${set_.solo?'alt':'on'}">2 players</button></div><h3>Sound and words</h3><div class="row"><button id="bm" class="alt">Music: ${set_.music?'on':'off'}</button><button id="bc" class="alt">Show the words: ${set_.cap?'on':'off'}</button></div><h3>Trip</h3><div class="row"><button id="bn" class="alt">Start the trip over</button><button id="bx">Back to the game</button>${window.SITE?'<button id="bs" class="alt">Shell Cove games</button>':''}</div>${window.SITE?`<p><b>${SITE.offline?"Ready to play offline.":"Still saving for offline play. Stay online for a minute."}</b></p>`:''}<p>2 players: the purple side is for big sister and the blue side is for little brother, with turns. 1 player: no turns, and every activity works with one finger.</p><p>Map: MapSVG and @svg-maps/india, CC BY 4.0, simplified. Voices: Kokoro, Apache 2.0. Music and pictures were made for this game.</p></div>`;
 const close=()=>{P$.hidden=true};const start=async()=>{if(!AC){audioOn();sfxB=await load('sfx')}load('v_g')};
 P$.onclick=async e=>{const b=e.target.closest('button');if(!b){if(e.target===P$)close();return}
  if(b.dataset.s){await start();idx=+b.dataset.s;store.set('next',idx);close();go(()=>mapScene())}
  else if(b.dataset.p){await start();idx=+b.dataset.p;store.set('next',idx);close();go(stopScene)}
  else if(b.dataset.n){set_.solo=+b.dataset.n;store.set('solo',set_.solo);panel();const pl=fg.querySelector('#players');if(pl)drawPlayers()}
  else if(b.id==='bs')location.href='../'
  else if(b.id==='bm'){set_.music=set_.music?0:1;store.set('music',set_.music);duck(!!speaking);panel()}
  else if(b.id==='bc'){set_.cap=set_.cap?0:1;store.set('cap',set_.cap);panel()}
  else if(b.id==='bn'){idx=0;done_=[];store.set('next',0);store.set('done',[]);close();go(title)}
  else close()}}
hold('#gear',1400,panel);
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute">'+DEFS+'</svg>');
fetchPack('sfx');fetchPack('v_g');fetchPack('m_map');title();requestAnimationFrame(frame);

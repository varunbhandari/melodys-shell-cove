'use strict';
const $=q=>document.querySelector(q),bg=$('#bg'),fg=$('#fg'),fxC=$('#fx'),ptC=$('#paint'),fx=fxC.getContext('2d'),pt=ptC.getContext('2d');
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const store={get(k,d){try{const v=localStorage.getItem('chalo_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('chalo_'+k,JSON.stringify(v))}catch(e){}}};
const set_={music:store.get('music',1),cap:store.get('cap',0),solo:store.get('solo',0)};
/* ---------- the stage is always 800 tall; its width follows the screen ---------- */
let L0=0,R0=1280,SX=1,DPR=1;
function fit(){const w=innerWidth,h=innerHeight,W=clamp(800*w/h,1040,1900);L0=640-W/2;R0=640+W/2;for(const s of[bg,fg])s.setAttribute('viewBox',`${L0} 0 ${W} 800`);SX=Math.min(w/W,h/800);DPR=Math.min(devicePixelRatio||1,1.5);for(const c of[fxC,ptC]){const o=c===ptC&&c.width>1?c.cloneNode():null;if(o)o.getContext('2d').drawImage(c,0,0);c.width=w*DPR;c.height=h*DPR;if(o)c.getContext('2d').drawImage(o,0,0,c.width,c.height)}
 OX=(w-W*SX)/2-L0*SX;OY=(h-800*SX)/2;for(const g of[fx,pt])g.setTransform(SX*DPR,0,0,SX*DPR,OX*DPR,OY*DPR)}
let OX=0,OY=0;addEventListener('resize',fit);fit();
const toStage=e=>[(e.clientX-OX)/SX,(e.clientY-OY)/SX];
/* ---------- sound ---------- */
let AC=null,gV,gM,gS,an,buf=null,speaking=null,spkEnd=0,mus=null,musName='',curSrc=null;
const raw={},dec={};
const fetchPack=k=>raw[k]||(raw[k]=fetch('audio/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{delete raw[k];return null}));
const load=k=>dec[k]||(dec[k]=fetchPack(k).then(b=>b&&new Promise(r=>AC.decodeAudioData(b.slice(0),r,()=>r(null)))).then(b=>{if(!b)delete dec[k];return b}));
function audioOn(){if(AC){AC.resume();return}
 AC=new(window.AudioContext||window.webkitAudioContext)();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 gV=AC.createGain();gM=AC.createGain();gS=AC.createGain();an=AC.createAnalyser();an.fftSize=512;buf=new Uint8Array(512);gV.gain.value=1.15;gM.gain.value=0;gS.gain.value=.55;
 const lim=AC.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=6;gV.connect(an);an.connect(lim);gM.connect(lim);gS.connect(lim);lim.connect(AC.destination);AC.resume()}
addEventListener('pointerdown',()=>{if(AC&&AC.state!=='running')AC.resume()},true);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
let sfxB=null;
function sfx(n,v=1,rate=1){if(!AC||!sfxB||!SFX[n])return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=sfxB;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(gS);s.start(0,SFX[n][0]+.02,SFX[n][1]+.06)}
const MV=.34;
const duck=on=>{if(!AC)return;const t=AC.currentTime;gM.gain.cancelScheduledValues(t);gM.gain.setTargetAtTime((set_.music?MV:0)*(on?.3:1),t,on?.09:.5)};
async function music(n){if(!AC||musName===n)return;musName=n;const old=mus;if(old){old.g.gain.setTargetAtTime(0,AC.currentTime,.3);setTimeout(()=>{try{old.s.stop()}catch(e){}},1600);mus=null}
 if(!n)return;const b=await load('m_'+n);if(!b||musName!==n)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;s.loopStart=.12;s.loopEnd=.12+MUSIC[n];g.gain.value=1;s.connect(g);g.connect(gM);s.start(0,.12);mus={s,g};duck(!!speaking)}
function hush(){if(curSrc){try{curSrc.onended=null;curSrc.stop()}catch(e){}curSrc=null}quiet()}
function quiet(){speaking=null;document.querySelectorAll('.spk,.talk').forEach(e=>e.classList.remove('spk','talk'));$('#cap').classList.remove('on');duck(false)}
/* ---------- one scene at a time. When a scene ends, whatever it was waiting for simply never happens ---------- */
let scene=null;const NEVER=new Promise(()=>{});
class Scene{
 constructor(){if(scene)scene.end();scene=this;this.ticks=[];this.timers=[];this.t=0;this.last=0;hush();fxP.length=0;pt.save();pt.setTransform(1,0,0,1,0,0);pt.clearRect(0,0,ptC.width,ptC.height);pt.restore()}
 get on(){return scene===this}
 end(){this.timers.forEach(clearTimeout);this.timers=[];this.ticks=[];this.down=this.move=this.up=null}
 wait(ms){return new Promise(r=>this.timers.push(setTimeout(()=>this.on&&r(),ms)))}
 later(ms,f){this.timers.push(setTimeout(()=>this.on&&f(),ms))}
 tick(f){this.ticks.push(f)}
 async say(id,o={}){ // "pack.key"; lines queue up, never talk over each other
  if(!this.on)return NEVER;const p=this.q||Promise.resolve();let done;this.q=new Promise(r=>done=r);await p;if(!this.on)return NEVER;
  await this._say(id);if(!this.on)return NEVER;done();if(o.gap!==0)await this.wait(o.gap||320);return}
 async _say(id){const[pk,k]=id.split('.'),v=VOICE[pk]&&((set_.solo&&VOICE[pk][k+'_1'])||VOICE[pk][k]);if(!v||!AC)return this.wait(700);const b=await load('v_'+pk);if(!this.on)return NEVER;if(!b)return this.wait(1500);
  return new Promise(res=>{const s=AC.createBufferSource();s.buffer=b;s.connect(gV);curSrc=s;speaking=v[2];duck(true);document.querySelectorAll(`.ch[data-who="${v[2]}"]`).forEach(e=>e.classList.add('spk'));
   if(set_.cap){$('#cap').textContent=v[3];$('#cap').classList.add('on')}
   let fin=0;const f=()=>{if(fin)return;fin=1;if(curSrc===s){curSrc=null;quiet()}this.on&&res()};s.onended=f;this.later(v[1]*1000+900,f);s.start(0,v[0],v[1])})}
 get busy(){return !!speaking}
 /* wait for something, with a spoken reminder if nothing happens for a while */
 until(test,remind,every=9){this.idle=0;return new Promise(r=>{let ok=0;const f=dt=>{if(ok)return;if(test()){ok=1;this.ticks=this.ticks.filter(x=>x!==f);r();return}this.idle+=speaking?0:dt;if(remind&&this.idle>every){this.idle=-3;remind()}};this.tick(f)})}
 bg(h){bg.innerHTML=h}fg(h){fg.innerHTML=h}
}
let lastT=0;
function frame(t){const dt=Math.min(.05,(t-lastT)/1000)||0;lastT=t;if(scene){scene.t+=dt;for(const f of scene.ticks.slice())f(dt,scene.t)}
 if(speaking&&an){an.getByteTimeDomainData(buf);let m=0;for(let i=0;i<512;i+=4)m=Math.max(m,Math.abs(buf[i]-128));const o=m>7;document.querySelectorAll('.spk').forEach(e=>{e.classList.toggle('talk',o);if(o)e.querySelectorAll('.m1').forEach(q=>q.style.transform=`scaleY(${clamp(.35+m/52,.4,1.15).toFixed(2)})`)})}
 drawFx(dt);requestAnimationFrame(frame)}
/* ---------- touch: many fingers at once ---------- */
const tap=(el,f)=>{el=typeof el==='string'?fg.querySelector(el):el;if(!el)return;el.setAttribute('data-tap','');el.addEventListener('pointerdown',e=>{e.preventDefault();if(el.releasePointerCapture&&el.hasPointerCapture&&el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);if(scene)scene.idle=0;f(e,...toStage(e))})};
const G0=$('#game');
G0.addEventListener('pointerdown',e=>{if(scene){scene.idle=0;scene.down&&!e.target.closest('.hud,#panel')&&scene.down(e,...toStage(e))}});
G0.addEventListener('pointermove',e=>{scene&&scene.move&&scene.move(e,...toStage(e))});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{scene&&scene.up&&scene.up(e,...toStage(e))});
addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(!e.target.closest('#panel'))e.preventDefault()},{passive:false});
/* ---------- sparks, fireworks, powder, steam ---------- */
const fxP=[];const BR=['#ff4f9a','#ffd23f','#4fc3f7','#7be07b','#b06be0','#ff8a3d'];
function add(o){if(fxP.length<1300)fxP.push(o)}
const burst=(x,y,c=BR,n=22,s=320,g=500)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=s*rnd(.3,1);add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g,r:rnd(4,9),c:pick(c),l:rnd(.6,1.1),t:0,k:'dot',d:1.4})}};
const petals=(n=40,c=['#ff9d1e','#f4581f','#ffd23f'])=>{for(let i=0;i<n;i++)add({x:rnd(L0,R0),y:rnd(-300,-10),vx:rnd(-30,30),vy:rnd(120,230),g:20,r:rnd(6,11),c:pick(c),l:5,t:0,k:'petal',d:0,a:rnd(0,6)})};
const powder=(x,y,c,n=26,s=1)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(30,300)*s;add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,g:70,r:rnd(14,44)*s,c,l:rnd(.7,1.4),t:0,k:'puff',d:3.2})}};
const steam=(x,y,v)=>add({x,y,vx:-90-170*v,vy:rnd(-70,-40),g:-12,r:rnd(15,24),c:'#fff',l:1.6,t:0,k:'puff',d:.7,grow:34,al:.75});
function firework(x,y,big=1){const c=pick([['#ffd23f','#fff3c4'],['#ff4f9a','#ffc2dc'],['#5fe0d0','#dffcf8'],['#b98aff','#efe2ff'],['#ff8a3d','#ffe0b0'],['#8fe36b','#efffe0']]),y0=700;const T=.6;add({x,y:y0,vx:0,vy:(y-y0)/T,g:0,r:4,c:'#fff3c4',l:T,t:0,k:'rocket',d:0,end(){sfx(pick(['boom1','boom2','boom3']),.5*big,rnd(.9,1.15));add({x,y,vx:0,vy:0,g:0,r:60*big,c:c[1],l:.35,t:0,k:'puff',d:0,grow:160*big,al:1});const n=Math.round(84*big),kind=Math.random();for(let i=0;i<n;i++){const a=i/n*6.283*(kind<.4?1:3),v=(kind<.4?(i%2?470:290):kind<.7?rnd(130,500):i%3?450:230)*big;add({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:95,r:rnd(5,8.5),c:c[i%2],l:rnd(1.3,2.3),t:0,k:'spark',d:1.75})}}});sfx('rise',.3,rnd(.8,1.2))}
function drawFx(dt){fx.save();fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fxC.width,fxC.height);fx.restore();
 for(let i=fxP.length-1;i>=0;i--){const p=fxP[i];p.t+=dt;if(p.t>p.l){fxP.splice(i,1);p.end&&p.end();continue}const q=Math.exp(-p.d*dt);p.vx*=q;p.vy=p.vy*q+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const u=p.t/p.l;fx.fillStyle=p.c;fx.globalAlpha=(p.al||1)*(p.k==='puff'?(1-u)*.55:p.k==='petal'?1:1-u*u);
  if(p.k==='puff'){fx.beginPath();fx.arc(p.x,p.y,p.r+(p.grow||20)*u,0,7);fx.fill()}
  else if(p.k==='petal'){p.a+=dt*3;fx.beginPath();fx.ellipse(p.x+Math.sin(p.a)*14,p.y,p.r,p.r*Math.abs(Math.cos(p.a))*.7+2,p.a,0,7);fx.fill()}
  else if(p.k==='spark'||p.k==='rocket'){fx.strokeStyle=p.c;fx.lineWidth=p.r*(1-u*.6);fx.lineCap='round';fx.beginPath();fx.moveTo(p.x,p.y);fx.lineTo(p.x-p.vx*.085,p.y-p.vy*.085);fx.stroke()}
  else{fx.beginPath();fx.arc(p.x,p.y,p.r,0,7);fx.fill()}}fx.globalAlpha=1}
/* colour that stays on the wall and the ground */
function stain(x,y,c,r=70){pt.fillStyle=c;for(let i=0;i<14;i++){const a=rnd(0,6.28),d=r*rnd(0,1.25);pt.globalAlpha=rnd(.12,.34);pt.beginPath();pt.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r*rnd(.12,.62),0,7);pt.fill()}pt.globalAlpha=1}
/* ---------- moving between scenes ---------- */
const iris=shut=>new Promise(r=>{$('#iris').classList.toggle('shut',shut);setTimeout(r,600)});
let going=false;
async function go(f){if(going)return;going=true;if(scene)scene.down=scene.move=null;await iris(true);hush();try{f()}catch(e){console.error(e)}going=false;await new Promise(r=>setTimeout(r,60));iris(false)}
/* ---------- little pieces every scene uses ---------- */
const at=(sel,x,y,k,extra='')=>{const e=typeof sel==='string'?fg.querySelector(sel):sel;if(e)e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k==null?1:k}) ${extra}`)};
const glide=(c,sel,a,b,ms,arc=0)=>new Promise(r=>{const e=typeof sel==='string'?fg.querySelector(sel):sel;let t=0;const f=dt=>{t+=dt*1000/ms;const u=Math.min(1,t),s=u*u*(3-2*u);at(e,a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s-arc*4*s*(1-s),(a[2]||1)+((b[2]||1)-(a[2]||1))*s);if(u===1){c.ticks=c.ticks.filter(x=>x!==f);r()}};c.tick(f)});
const kidFace=(w,k=1)=>G(C(0,0,50,w==='sis'?'#8a4fd0':'#2f7fe0')+C(0,0,43,'#fff3d6')+`<clipPath id="kf${w}"><circle r="43"/></clipPath><g clip-path="url(#kf${w})">${G(w==='sis'?sis():bro(),0,w==='sis'?140:112,.88)}</g>`,0,0,k).replace(/data-who="\w+"/g,'data-who=""');
/* in 1-player mode there are no turns, so no turn badge */
function turn(w,force){let e=fg.querySelector('#who');if(!e){e=document.createElementNS('http://www.w3.org/2000/svg','g');e.id='who';fg.appendChild(e)}
 e.innerHTML=!w||(set_.solo&&!force)?'':`<g class="popin">${w==='both'?R(560,18,160,84,'#fff8ea',42,'stroke="#f2b632" stroke-width="5"')+G(kidFace('sis',.68),602,60)+G(kidFace('bro',.68),678,60):R(592,12,96,96,'#fff8ea',48,`stroke="${w==='sis'?'#8a4fd0':'#2f7fe0'}" stroke-width="6"`)+G(kidFace(w,.78),640,60)}</g>`}
const flower2='#ff9d1e';

import * as T from './lib/three.module.min.js';
import {loadPack,make,clay} from './models.js';
import {buildWorld,buildStage,glow,PLACES,lerp,clamp,smooth,TAU} from './worlds.js';
import {WORDS,COUNT} from './data.js';
import {audioOn,loadVoices,loadPackAudio,say,hush,has,music,setMusic,sfx,wait,talking,freePack,isOn} from './audio.js';
const $=id=>document.getElementById(id),V=(x,y,z)=>new T.Vector3(x,y,z),IDS=['city','park','trail','topanga'];
/* ---------- settings and the camera roll ---------- */
const DEF={who:'girl',girl:{L:1,S:1,N:1,max:10,help:'some'},boy:{L:1,S:0,N:1,max:5,help:'lots'},facts:1,shots:8,music:.5,words:0,seen:0,done:{},ver:1};
let S=structuredClone(DEF);try{const o=JSON.parse(localStorage.getItem('ispy-la')||'{}');S={...S,...o,girl:{...DEF.girl,...o.girl},boy:{...DEF.boy,...o.boy}}}catch(e){}
const save=()=>{try{localStorage.setItem('ispy-la',JSON.stringify(S))}catch(e){}};
const Roll={list:[],db:null,
 async open(){try{this.db=await new Promise((r,j)=>{const q=indexedDB.open('ispy-la',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos',{keyPath:'id'});q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});this.list=await new Promise((r,j)=>{const q=this.db.transaction('photos').objectStore('photos').getAll();q.onsuccess=()=>r(q.result);q.onerror=()=>j()})}catch(e){this.db=null}this.list.sort((a,b)=>a.id-b.id);badge()},
 tx(f){try{f(this.db.transaction('photos','readwrite').objectStore('photos'))}catch(e){}},
 add(p){p.id=Date.now()+Math.random();this.list.push(p);if(this.db)this.tx(s=>s.put(p));while(this.list.length>150)this.del(this.list[0].id);badge()},
 del(id){this.list=this.list.filter(p=>p.id!==id);if(this.db)this.tx(s=>s.delete(id));badge()},clear(){this.list=[];if(this.db)this.tx(s=>s.clear());badge()}};
const badge=()=>{const b=document.querySelector('#roll b');b.textContent=Roll.list.length;b.hidden=!Roll.list.length};
/* ---------- the renderer ---------- */
const cv=$('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.autoClear=true;
const cam=new T.PerspectiveCamera(60,1,.08,900),pc=new T.PerspectiveCamera(40,4/3,.08,900);
let low=(navigator.deviceMemory||8)<=3,pr=Math.min(devicePixelRatio||1,low?1.25:1.75),VW=1,VH=1;
function size(){VW=innerWidth;VH=innerHeight;R.setPixelRatio(pr);R.setSize(VW,VH,false);cam.aspect=VW/VH;cam.fov=VW>VH?60:72;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
function grab(scene,camera,w,h,out){ // draw one still picture and copy it out before the screen is refreshed
 const ow=cv.width,oh=cv.height,a=camera.aspect,k=Math.min(1,ow/w,oh/h),W2=Math.round(w*k),H2=Math.round(h*k);
 R.setViewport(0,0,W2/pr,H2/pr);R.setScissor(0,0,W2/pr,H2/pr);R.setScissorTest(true);camera.aspect=w/h;camera.updateProjectionMatrix();R.render(scene,camera);
 const c=out||document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,oh-H2,W2,H2,0,0,w,h);
 R.setScissorTest(false);R.setViewport(0,0,VW,VH);camera.aspect=a;camera.updateProjectionMatrix();return c}
const thumbs={};function thumb(name,o={}){const key=name+(o.head||'');if(thumbs[key])return thumbs[key];const s=new T.Scene(),d=new T.DirectionalLight('#fff4dc',2.8);d.position.set(2,4,5);s.add(d,new T.HemisphereLight('#eaf6ff','#d9b98f',2.2));s.background=new T.Color(o.bg||'#d7eef5');
 const m=name==='balloon'?make(name,new T.MeshStandardMaterial({vertexColors:true,color:'#ff5a5f',roughness:.4})):make(name);s.add(m);m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(o.head?m.parts.head:m),c=b.getCenter(V()),r=b.getSize(V()).length()/2*(o.head?.86:.95),q=new T.PerspectiveCamera(28,1,.05,60),e=r/Math.sin(.244);q.position.set(c.x+e*.32,c.y+e*.18,c.z+e*.93);q.lookAt(c);
 return thumbs[key]=grab(s,q,176,176).toDataURL('image/png')}
/* ---------- characters ---------- */
let mari,ralph,phoebe,kids={};
class Dog{constructor(n,i){this.m=make(n);{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=i?'#ea5fae':'#e23a35';g.fillRect(0,0,128,128);g.fillStyle=i?'#4a1030':'#4a0c0c';g.font=`800 ${i?30:34}px 'Baloo 2',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(n.toUpperCase(),64,69);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;const q=new T.Mesh(new T.CircleGeometry(.0375,24),new T.MeshStandardMaterial({map:x,roughness:.6}));q.position.set(0,i?.54:.63,i?.501:.4925);q.rotation.x=.28;this.m.parts.body.add(q)}this.n=n;this.i=i;this.m.scale.setScalar(n==='ralph'?.76:.72);this.g=0;this.sit=0;this.hop=0;this.wag=6;this.yaw=0;this.u=0;this.lat=0}
 pose(t,dt,v,sit,look){const p=this.m.parts,k=1-Math.exp(-dt*7);this.sit=lerp(this.sit,sit,k);this.v=lerp(this.v||0,v,k);this.g+=dt*(3+this.v*3.1);const a=Math.min(.75,this.v*.23)*(1-this.sit),s=Math.sin(this.g),q=this.sit;
  p.flL.rotation.x=a*s+q*.52;p.flR.rotation.x=-a*s+q*.52;p.blL.rotation.x=-a*s-q*1.15;p.blR.rotation.x=a*s-q*1.15;
  p.body.rotation.x=-.52*q+.03*Math.sin(this.g*2)*a;p.body.position.y=-.075*q+Math.abs(Math.sin(this.g))*.05*a;
  this.hop=Math.max(0,this.hop-dt*1.7);const h=Math.sin(this.hop*Math.PI);p.body.position.y+=h*.38;
  p.tail.rotation.y=(.55+.25*q)*Math.sin(t*(8+this.i)+this.i)*(.6+.4*Math.min(1,this.v+q));p.tail.rotation.x=q*.35;
  const hy=look==null?.22*Math.sin(t*.8+this.i*2):clamp(look,-1.1,1.1);p.head.rotation.y=lerp(p.head.rotation.y,hy,k*.7);p.head.rotation.x=q*.42+.05*Math.sin(t*2.2+this.i);p.head.rotation.z=.16*q*Math.sin(t*.5+this.i*2.5);
  const f=.13*Math.sin(this.g*2)*a+.06*Math.max(0,Math.sin(t*1.3+this.i*3))**8;p.earL.rotation.z=f;p.earR.rotation.z=-f}
 bark(){this.hop=1;sfx.bark(this.n==='ralph')}}
class Fly{constructor(){this.m=make('mari');this.m.scale.setScalar(.82);this.p=V(0,1.6,0);this.goal=V(0,1.6,0);this.yaw=0;this.sp=0;this.spin=0;
  this.dust=[];const tx=glow(32,32,(x,y)=>{const d=Math.hypot(x-15.5,y-15.5)/16;return d>1?0:(1-d)**1.6},[255,226,130]);this.dm=new T.Group();for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,fog:false}));s.scale.setScalar(0);this.dm.add(s);this.dust.push({s,l:0,v:V(0,0,0)})}this.di=0;this.dt=0}
 spark(p,n=1,r=.1){for(let i=0;i<n;i++){const d=this.dust[this.di=(this.di+1)%26];d.l=1;d.s.position.copy(p).add(V((Math.random()-.5)*r,(Math.random()-.5)*r,(Math.random()-.5)*r));d.v.set((Math.random()-.5)*.5*(1+r),-.15-Math.random()*.25+r*.4,(Math.random()-.5)*.5*(1+r))}}
 step(t,dt,face){const d=this.goal.clone().sub(this.p),l=d.length(),v=Math.min(l*2.6,7.5);if(l>.01)this.p.addScaledVector(d,Math.min(1,v*dt/l));this.sp=lerp(this.sp,v,1-Math.exp(-dt*6));
  const m=this.m,p=m.parts,f=Math.sin(t*(this.sp>1.2?17:9.5));p.wL.rotation.y=-.25-.72*(f*.5+.5);p.wR.rotation.y=.25+.72*(f*.5+.5);m.position.copy(this.p);m.position.y+=.09*Math.sin(t*2.1)-.03*f;
  const ty=this.sp>1.6?Math.atan2(d.x,d.z):Math.atan2(face.x-this.p.x,face.z-this.p.z);let a=((ty-this.yaw+Math.PI)%TAU+TAU)%TAU-Math.PI;this.yaw+=a*Math.min(1,dt*6);this.spin=Math.max(0,this.spin-dt*1.2);m.rotation.set(Math.min(.5,this.sp*.09),this.yaw+smooth(0,1,this.spin)*TAU,.08*Math.sin(t*1.6));const tk=1+talking.v*.07;m.scale.set(.82*(2-tk),.82*tk,.82*(2-tk));
  this.dt+=dt;if(this.dt>(this.sp>1.2?.06:.3)){this.dt=0;this.spark(m.position)}for(const q of this.dust)if(q.l>0){q.l-=dt*.9;q.s.position.addScaledVector(q.v,dt);q.s.scale.setScalar(Math.max(0,q.l)*.13)}else q.s.scale.setScalar(0)}}
const poseKid=(m,t,o={})=>{const p=m.parts,w=o.wave||0;p.armR.rotation.z=(o.cheer?1.95:.1+w*1.95)+(w||o.cheer?.22*Math.sin(t*7):0);p.armL.rotation.z=-(o.cheer?1.95:.1)-(o.cheer?.22*Math.sin(t*7+1):0);p.head.rotation.z=.06*Math.sin(t*1.3+(o.i||0));p.head.rotation.y=.12*Math.sin(t*.8+(o.i||0));m.position.y=(o.y||0)+(o.cheer?Math.abs(Math.sin(t*5+(o.i||0)))*.1:0);p.body.rotation.x=0};
/* ---------- state ---------- */
let W=null,stage=null,mode='load',run=0,time=0,last=0;
const P={x:0,z:0,u:0,yaw:0,pitch:0,v:0,walk:0,walked:0,idle:0,drag:0,step:0,foot:0,head:1},G={ent:null,p:null,t:0,lvl:0,who:'girl',help:'some',near:0};
let shot=null,busy=false,focus=null,cheer=0,shadowKid=null;
const wrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI,dU=(a,b)=>{let d=((b-a)%W.len+W.len)%W.len;return d>W.len/2?d-W.len:d};
const eye=()=>G.who==='boy'?1.08:1.25;
function lookAt(x,y,z,k){const dx=x-P.x,dz=z-P.z,h=y-(W.h(P.x,P.z)+eye());P.yaw+=wrap(Math.atan2(dx,dz)-P.yaw)*k;P.pitch=lerp(P.pitch,clamp(Math.atan2(h,Math.hypot(dx,dz)),-.55,.8),k)}
function stepPlayer(dt,t){const want=P.walk&&!busy?3.2:0;P.v=lerp(P.v,want,1-Math.exp(-dt*(want?4:8)));
 if(P.v>.05){const d=W.dir(P.u),f=[Math.sin(P.yaw),Math.cos(P.yaw)],s=f[0]*d[0]+f[1]*d[1]>=0?1:-1;P.head=s;const a=wrap(Math.atan2(d[0]*s,d[1]*s)-P.yaw);if(!P.drag&&Math.abs(a)<1.45){P.yaw+=a*Math.min(1,dt*1.5);P.pitch=lerp(P.pitch,0,dt*.8)}
  let x=P.x+f[0]*P.v*dt,z=P.z+f[1]*P.v*dt;const n=W.near(x,z);if(n[0]>1.9){const k=1.9/n[0];x=n[2]+(x-n[2])*k;z=n[3]+(z-n[3])*k}P.walked+=Math.hypot(x-P.x,z-P.z);P.x=x;P.z=z;P.u=W.near(x,z)[1];P.idle=0;P.step+=dt*P.v*1.05;if(Math.floor(P.step)!==P.foot){P.foot=Math.floor(P.step);sfx.step(W.id==='city')}}else P.idle+=dt;
 const y=W.h(P.x,P.z)+eye()+.028*Math.abs(Math.sin(P.step*Math.PI))*Math.min(1,P.v);cam.position.set(P.x,y,P.z);cam.rotation.set(P.pitch,P.yaw+Math.PI,0,'YXZ');W.dome.position.set(P.x,0,P.z);
 W.sun.target.position.set(P.x+Math.sin(P.yaw)*9,0,P.z+Math.cos(P.yaw)*9);W.sun.position.copy(W.sun.target.position).add(W.sunv);
 if(shadowKid){shadowKid.position.set(P.x-Math.sin(P.yaw)*.15,W.h(P.x,P.z),P.z-Math.cos(P.yaw)*.15);shadowKid.rotation.y=P.yaw;const q=shadowKid.parts,a=Math.sin(P.step*Math.PI)*Math.min(1,P.v)*.6;q.legL.rotation.x=a;q.legR.rotation.x=-a;q.armL.rotation.x=-1.2;q.armR.rotation.x=-1.2}}
function stepDogs(dt,t){const show=G.near&&G.lvl>1&&G.ent&&!G.ent.far;[ralph,phoebe].forEach((d,i)=>{const s=P.head,rest=P.idle>1.8;let gu=P.u+s*(rest?3.6+i*.5:4.3+i*1.1),gl=(i?1:-1)*(rest?1.15:.75);if(show&&i===0){gu=G.ent.u-s*1.1;gl=Math.sign(G.ent.o)*2.2}
  const du=dU(d.u,gu),dl=gl-d.lat,dist=Math.hypot(du,dl),v=dist<.18?0:Math.min(6.5,dist*1.9+.5);if(Math.abs(du)>16)d.u=gu-Math.sign(du)*14;const ox=d.m.position.x,oz=d.m.position.z;if(v){d.u+=du/dist*v*dt;d.lat+=dl/dist*v*dt}const p=W.at(d.u),x=p.x+p.nx*d.lat,z=p.z+p.nz*d.lat;d.m.position.set(x,W.h(x,z),z);
  const mv=Math.hypot(x-ox,z-oz),ty=v>.5&&mv>.002?Math.atan2(x-ox,z-oz):Math.atan2((show&&i===0?G.ent.c.x:P.x)-x,(show&&i===0?G.ent.c.z:P.z)-z)+(rest?0:.9*(i?1:-1));d.yaw+=wrap(ty-d.yaw)*Math.min(1,dt*(v>.5?9:4));d.m.rotation.y=d.yaw;d.pose(t,dt,v>.4?v:0,v<.4&&rest&&P.idle>2.6?1:0,null)})}
function stepMari(dt,t){const e=G.ent,f=V(P.x,0,P.z);let g;
 if(!e||busy){const a=P.yaw+.42;g=V(P.x+Math.sin(a)*2.6,cam.position.y+.42,P.z+Math.cos(a)*2.6)}
 else{const d=dU(P.u,e.u),far=Math.abs(d)>7;if(!far!==!!G.near){G.near=far?0:1;if(G.near&&G.t>2)G.hint=Math.max(G.hint,3)}
  if(far){const s=Math.sign(d),p=W.at(P.u+s*5.6);g=V(p.x,W.h(p.x,p.z)+1.75,p.z)}
  else if(G.lvl>1&&!e.far){g=V(e.c.x,e.box.max.y+.55+(e.sky?0:0),e.c.z);if(e.k==='helicopter'||e.k==='hawk'||e.k==='kite')g.y=e.c.y+1.5;f.set(P.x,0,P.z)}
  else{const p=W.at(e.u),s=Math.sign(e.o)*(e.far?1.6:Math.min(1.9,Math.abs(e.o)*.45)),q=dU(P.u,e.u);if(Math.abs(q)<2.4){const l=Math.hypot(e.c.x-P.x,e.c.z-P.z)||1;const a=Math.atan2(e.c.x-P.x,e.c.z-P.z)+.3;g=V(P.x+Math.sin(a)*2.9,W.h(P.x,P.z)+1.95,P.z+Math.cos(a)*2.9)}else g=V(p.x+p.nx*s,W.h(p.x,p.z)+1.8,p.z+p.nz*s)}}
 if(mari.p.distanceTo(cam.position)>26)mari.p.copy(g).lerp(cam.position,.45);mari.goal.copy(g);mari.step(t,dt,f);if(e&&G.lvl>1&&G.near&&!busy&&!e.far&&Math.random()<dt*9)mari.spark(V(e.c.x,e.box.max.y,e.c.z),1,e.r*1.3)}
function stepGuide(dt){if(!$('leave').hidden||!G.ent||busy||shot==null)return;G.t+=dt;G.hint-=dt;const lots=G.help==='lots',e=G.ent,d=Math.hypot(e.c.x-P.x,e.c.z-P.z);
 if(G.near&&(lots&&P.idle>.6&&G.nt>1.2||G.lvl>1&&P.idle>1.2)&&!P.drag&&P.quiet>2.2)lookAt(e.c.x,e.c.y,e.c.z,dt*1.5);
 P.quiet=(P.quiet||0)+dt;G.nt=G.near?(G.nt||0)+dt:0;if(G.help==='none')return;
 if(G.near&&G.lvl<2&&G.nt>(lots?7:17)){G.lvl=2;say('here1');G.hint=16;return}
 if(G.hint<=0&&!P.v){G.hint=lots?13:18;const k=G.near?(G.lvl>1?'here2':'near1'):'follow'+(1+G.fc++%3);if(!G.near){$('walk').classList.add('lit');const p=W.at(P.u+Math.sign(dU(P.u,e.u))*6);turnTo={x:p.x,z:p.z,t:1.3}}say(k);sfx.flutter()}
 if(G.near&&G.nt>1)$('walk').classList.remove('lit');$('snap').classList.toggle('lit',focus===e&&(lots||G.lvl>1))}
const fw=V(),tv=V();
function findFocus(){cam.getWorldDirection(fw);let best=null,bs=9;for(const e of W.ents){tv.copy(e.c).sub(cam.position);const d=tv.length();if(!e.far&&d>9+e.r*6.5)continue;const a=Math.atan(e.r/d),g=fw.angleTo(tv);if(g>.4+a*.45||g>.75)continue;let s=g-a*.3+(e.far?.12:d*.006)+(e.extra?.2:0);if(e===G.ent&&g<.34)s-=.14;if(s<bs){if(!e.sky&&W.blocks.length&&W.blocked(cam.position.x,cam.position.z,e.c.x,e.c.z))continue;bs=s;best=e}}return best}
function drawFocus(){const vf=$('vf'),e=focus;if(!e||busy){vf.style.opacity=0;return}tv.copy(e.c).sub(cam.position);const d=tv.length(),r=Math.min(VH*.46,Math.max(VH*.075,e.r*.82/d/Math.tan(cam.fov*Math.PI/360)*VH/2));tv.copy(e.c).project(cam);const x=(tv.x*.5+.5)*VW,y=(-tv.y*.5+.5)*VH;const k=.3,o=vf._;const q=vf._=o?{x:lerp(o.x,x,k),y:lerp(o.y,y,k),r:lerp(o.r,r,k)}:{x,y,r};vf.style.opacity=.95;
 // each corner is its own fixed-size layer that only slides, so nothing is left behind on iPhones and iPads
 const c=vf.children,L=Math.round(q.x-q.r),U=Math.round(q.y-q.r),D=Math.round(q.r*2)-44;for(let i=0;i<4;i++)c[i].style.transform=`translate3d(${L+(i&1?D:0)}px,${U+(i>1?D:0)}px,0) scale(${i&1?-1:1},${i>1?-1:1})`}
/* ---------- taking a photo ---------- */
function frameShot(e){const hid=[],base=cam.position,nums=[];pc.position.copy(base);
 if(e){const v=e.c.clone().sub(base),d=v.length(),a=Math.asin(Math.min(.95,e.r/d));if(!e.far&&d<e.r*1.9){const b=v.clone().setLength(e.r*1.9);pc.position.copy(e.c).sub(b);pc.position.y=Math.max(pc.position.y,W.h(pc.position.x,pc.position.z)+.35)}const D=pc.position.distanceTo(e.c);pc.fov=clamp(2*Math.atan(e.r*(e.group?.86:.98)/D)*180/Math.PI,7,72);pc.lookAt(e.c);
  for(const m of[mari.m,ralph.m,phoebe.m]){const q=m.position.clone().sub(pc.position),l=q.length(),w=e.c.clone().sub(pc.position);if(l<D+1&&q.angleTo(w)<a+.35/Math.max(.5,l)){m.visible=false;hid.push(m)}}}
 else{pc.quaternion.copy(cam.quaternion);pc.fov=cam.fov*.8}
 mari.dm.visible=false;const c=grab(W.sc,pc,800,600);pc.updateMatrixWorld();if(e?.items){pc.aspect=4/3;pc.updateProjectionMatrix();e.items.forEach(m=>{const b=new T.Box3().setFromObject(m),q=b.getCenter(V());q.y=lerp(q.y,b.max.y,e.k==='balloon'?.72:.9);q.project(pc);nums.push([(q.x*.5+.5)*100,(-q.y*.5+.5)*100])})}
 hid.forEach(m=>m.visible=true);mari.dm.visible=true;R.render(W.sc,cam);return{c,nums}}
function snap(e){if(busy||mode!=='walk'||!shot)return;busy=true;$('snap').classList.remove('lit');sfx.shutter();$('flash').className='';void $('flash').offsetWidth;$('flash').className='go';
 const{c,nums}=frameShot(e);keep(c,e);showPrint(c,e);const s=shot;shot=null;setTimeout(()=>s({e,nums}),450)}
const keep=(c,e,o={})=>Roll.add({w:W.id,k:e?.k||null,n:e?.n||0,who:G.who,img:c.toDataURL('image/jpeg',.82),...o});
const label=(k,n,cap)=>{if(!k)return'';const w=n===1?k:WORDS[k].word;return(n?`<b>${n}</b>&nbsp;`:'')+`${n?'':`<b>${cap?w[0].toUpperCase():w[0]}</b>`}${n?w:w.slice(1).replace(/ /g,'&nbsp;')}`};
function showPrint(c,e){const p=$('print');p.hidden=false;p.className='in';p.innerHTML='<div class="pic"></div><div class="t"></div>';p.firstChild.append(c)}
const printText=h=>{const t=document.querySelector('#print .t');if(t)t.innerHTML=h};
const hop=()=>{const b=document.querySelector('#print .t b');if(b){b.className='';void b.offsetWidth;b.className='hop'}};
async function putAway(){const p=$('print');p.className='out';await wait(.42);p.hidden=true;p.innerHTML='';sfx.whoosh()}
/* ---------- the game ---------- */
const voiceFor=p=>p.t==='L'?['L_'+p.L]:p.t==='S'?['sound',.35,'p_'+p.s,.45,'p_'+p.s]:['q_'+p.k+p.n];
function showAsk(p){$('who').style.backgroundImage=`url(${thumb(G.who,{head:1,bg:G.who==='girl'?'#eadcff':'#d3e7ff'})})`;$('who').style.setProperty('--c',G.who==='girl'?'var(--girl)':'var(--boy)');
 $('what').innerHTML=p.t==='L'?`<span class="letter">${p.L==='I'?'<span class="ser">I</span>':p.L}<small>${p.L.toLowerCase()}</small></span>`:p.t==='S'?`<svg class="ear" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 23h9l13-11v36L15 37H6z" fill="currentColor"/><path class="w" d="M38 22q6 8 0 16"/><path class="w" d="M46 15q12 15 0 30"/></svg>`:`<span class="num">${p.n}</span><img class="thumb" src="${thumb(p.k,{bg:'#fff7e6'})}" alt=""><span class="dots">${'<i></i>'.repeat(p.n)}</span>`;
 const a=$('ask');a.hidden=false;a.className='';void a.offsetWidth;a.className='new'}
let used=new Set(),lastL='',turnI=0,typeI={girl:0,boy:0};
function choose(who){const s=S[who],kinds=['L','S','N'].filter(k=>s[k]);if(!kinds.length)kinds.push('L');const order=who==='girl'?['S','N','L']:['L','N','L','S'];let ty;for(let i=0;i<6;i++){ty=order[typeI[who]++%order.length];if(kinds.includes(ty))break;ty=null}ty??=kinds[0];
 for(const t of[ty,...kinds,'L']){let c=W.ents.filter(e=>!e.extra&&!used.has(e)&&(t==='N'?e.group&&e.n<=s.max&&e.n>1:t==='S'?e.def.s&&e.def.L!==lastL:!e.group&&e.def.L!==lastL));if(!c.length)continue;
  const ah=e=>{const d=dU(P.u,e.u)*P.head;return d<4?d+W.len:d};c.sort((a,b)=>ah(a)-ah(b));const near=c.filter(e=>ah(e)<c.length&&0||ah(e)<ah(c[0])+22).slice(0,4),e=near[Math.random()*near.length|0];used.add(e);lastL=e.def.L;
  return t==='N'?{t,k:e.k,n:e.n,e}:t==='S'?{t,s:e.def.s,L:e.def.L,e}:{t:'L',L:e.def.L,e}}
 used.clear();return choose(who)}
const right=(p,e)=>!!e&&(p.t==='L'?e.def.L===p.L:p.t==='S'?e.def.s===p.s:e.k===p.k&&e.n===p.n);
const photo=()=>new Promise(r=>shot=r);
async function countAll(e,nums){printText(`<b>0</b>`);const pic=document.querySelector('#print .pic'),seq=['count',.25];nums.forEach(([x,y],i)=>{seq.push(()=>{const n=document.createElement('span');n.className='n';n.textContent=i+1;n.style.left=x+'%';n.style.top=y+'%';pic.append(n);printText(`<b>${i+1}</b>`);sfx.pop(i)},'c'+(i+1),.18)});return say(...seq)}
const snd=s=>s?[.22,hop,'p_'+s,.3,hop,'p_'+s,.28]:[.2];
async function ask(p,my){G.p=p;G.ent=p.e;G.t=0;G.lvl=0;G.near=0;G.nt=0;G.hint=G.help==='lots'?11:16;G.fc=0;showAsk(p);say(...voiceFor(p));if(mari)mari.spin=1;
 for(;;){const{e,nums}=await photo();if(my!==run)return;$('walk').classList.remove('lit');const ok=right(p,e),k=e?.k,fact=S.facts?[.45,'x_'+k]:[];
  if(!e){await say('yes1')}
  else if(p.t==='N'&&e.group){await countAll(e,nums);if(my!==run)return;printText(label(k,e.n));if(ok){win();await say('d_'+k+e.n,...fact)}else if(e.k===p.k){sfx.soft();await say(.2,e.n<p.n?'more':'less')}else{sfx.soft();await say('n_'+k)}}
  else if(ok){win();printText(label(k,0));await say(...(p.t==='S'?['y_'+k,...snd(e.def.s),'w_'+k,.3,'S_'+e.def.L]:['f_'+k,...snd(e.def.s),'w_'+k]),...fact)}
  else{sfx.soft();printText(label(k,0));await say('n_'+k)}
  if(my!==run)return;await wait(.25);await putAway();if(my!==run)return;busy=false;
  if(ok){used.add(e);p.e!==e&&used.delete(p.e);return}
  G.t=0;G.hint=12;say(...(p.t==='L'?['R_'+p.L]:p.t==='S'?['sound2',.15,'p_'+p.s,.35,'p_'+p.s]:['q_'+p.k+p.n]))}}
function win(){sfx.good();cheer=1.6;mari.spin=1;ralph.hop=1;setTimeout(()=>phoebe.hop=1,200)}
const film=(n,i)=>{$('film').innerHTML=Array.from({length:n},(_,j)=>`<i class="${j<i?'on':''}"></i>`).join('')};
const nextWho=()=>S.who==='both'?(turnI++%2?'boy':'girl'):S.who;
function setWho(w){G.who=w;G.help=S[w].help;if(shadowKid)W.sc.remove(shadowKid);shadowKid=kids[w+'S'];W.sc.add(shadowKid)}
function chooseCounts(){const two=S.who==='both',m=two?null:S[S.who].max,r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pair=()=>{let a,b;if(m===5){a=r(2,3);b=r(4,5)}else if(m===10){a=r(3,5);b=r(6,10)}else{a=r(2,S.boy.max===10?6:5);do b=r(S.girl.max===5?2:6,S.girl.max);while(b===a)}return Math.random()<.5?[a,b]:[b,a]};return[pair(),pair()]}
async function adventure(id,opt={}){const my=++run;hush();shot=null;busy=true;await veil(true,PLACES[id].name);hideAll();
 for(const k of IDS)if(k!==id)freePack(k);bar(.1);await loadPack('p_'+id);bar(.45);const au=loadPackAudio(id);music(id);
 if(W)drop(W);stage&&stage.sc.remove(ralph.m,phoebe.m,mari.m,mari.dm,kids.girl,kids.boy);W=buildWorld(id,{shadow:low?1024:1536,low,counts:chooseCounts()});bar(.8);
 for(const[x,,z,s]of W.palms||[]){const n=W.near(x,z);if(n[0]<15)W.ents.push({k:'palm',def:WORDS.palm,c:V(x,2.7*s,z),r:2.4*s,u:n[1],o:9,box:new T.Box3(V(x-1,0,z-1),V(x+1,4.6*s,z+1)),extra:1})}
 W.sc.add(ralph.m,phoebe.m,mari.m,mari.dm);used=new Set();lastL='';turnI=opt.turn||0;typeI={girl:Math.random()*3|0,boy:0};const u0=W.len*.005+Math.random()*W.len*.0,p0=W.at(u0),d=W.dir(u0);Object.assign(P,{x:p0.x,z:p0.z,u:u0,yaw:Math.atan2(d[0],d[1]),pitch:0,v:0,walk:0,walked:0,idle:0,head:1,quiet:9});ralph.u=u0+4;phoebe.u=u0+4.6;ralph.lat=-1;phoebe.lat=1;ralph.yaw=phoebe.yaw=P.yaw+Math.PI;G.ent=null;
 setWho(S.who==='boy'?'boy':'girl');mode='walk';stepPlayer(.016,time);mari.p.set(P.x+Math.sin(P.yaw)*7,3,P.z+Math.cos(P.yaw)*7);await au;R.compile(W.sc,cam);bar(1);const n=S.shots;film(n,0);$('ask').hidden=true;$('print').hidden=true;$('hud').hidden=false;$('roll').hidden=$('gear').hidden=false;await wait(.15);await veil(false);if(my!==run)return;
 await say(id);if(my!==run)return;busy=false;
 if(!S.seen){$('walk').classList.add('lit');await say('how1');for(let i=0;i<40&&P.walked<2.5&&my===run;i++)await wait(.25);$('walk').classList.remove('lit');if(my!==run)return;await say('how2');await wait(1.2);if(my!==run)return}
 for(let i=0;i<n;i++){const w=opt.first&&i===0?opt.first:nextWho();setWho(w);if(S.who==='both'){await say('turn_'+w);if(my!==run)return}
  if(!S.seen){S.seen=1;save();const p=choose(w);G.p=p;G.ent=p.e;const q=ask(p,my);await q}else await ask(choose(w),my);if(my!==run)return;film(n,i+1);G.ent=null;await wait(.3)}
 S.done[id]=1;save();await finale(id,my)}
async function finale(id,my){busy=true;$('hud').hidden=true;$('vf').style.opacity=0;mari.spin=1;await say('bye');if(my!==run)return;await veil(true,'');
 const list=S.who==='both'?['girl','boy']:[S.who],u=P.u+0,p=W.at(u),d=W.dir(u),h=P.head;W.sc.remove(shadowKid);const base=[p.x,p.z],rt=[d[1]*h,-d[0]*h],F=[d[0]*h,d[1]*h],yaw=Math.atan2(-F[0],-F[1]),put=(m,a,b)=>{const x=base[0]+rt[0]*a+F[0]*b,z=base[1]+rt[1]*a+F[1]*b;m.position.set(x,W.h(x,z),z);m.rotation.y=yaw;return m};
 W.pose={kids:list.map((k,i)=>{const m=put(kids[k],list.length>1?(i?.36:-.36):0,3.2);W.sc.add(m);return{m,y:m.position.y,i}}),u};[ralph,phoebe].forEach((q,i)=>{put(q.m,i?1.12:-1.12,3.05);q.m.rotation.y=yaw+(i?.25:-.25);q.sit=1});const c=base,cy=W.h(c[0],c[1])+1.0;cam.position.set(c[0],cy,c[1]);cam.lookAt(c[0]+F[0]*3.2,W.h(c[0]+F[0]*3.2,c[1]+F[1]*3.2)+.72,c[1]+F[1]*3.2);W.sun.target.position.set(c[0],0,c[1]);W.sun.position.copy(W.sun.target.position).add(W.sunv);
 const mx=base[0]+F[0]*3.3,mz=base[1]+F[1]*3.3;mari.p.set(mx+rt[0]*2,2.6,mz+rt[1]*2);W.pose.m=V(mx+rt[0]*.0,W.h(mx,mz)+1.55,mz);{const l=new T.DirectionalLight('#fff3e0',1.3);l.position.copy(cam.position).y+=2;l.target.position.copy(W.pose.m);W.sc.add(l,l.target)}mode='pose';await wait(.1);await veil(false);if(my!==run)return;await say('cheese');if(my!==run)return;sfx.shutter();$('flash').className='';void $('flash').offsetWidth;$('flash').className='go';pc.position.copy(cam.position);pc.quaternion.copy(cam.quaternion);pc.fov=42;const g=grab(W.sc,pc,800,600);R.render(W.sc,cam);keep(g,null,{k:null,place:1});
 const e=$('end'),ph=Roll.list.slice(-Math.min(Roll.list.length,S.shots+1)),nx=IDS[(IDS.indexOf(id)+1)%4];e.innerHTML=`<div class="strip">${ph.slice(-7).map(p=>`<img src="${p.img}" alt="">`).join('')}</div><div class="row"><button data-a="next">Next: ${PLACES[nx].name}</button><button data-a="map">All places</button><button data-a="roll">Photos</button></div>`;e.hidden=false;e.onclick=ev=>{const a=ev.target.dataset.a;if(!a)return;sfx.tap();a==='next'?adventure(nx):a==='map'?places():album()};await say(.3,'done')}
function drop(w){w.sc.remove(ralph.m,phoebe.m,mari.m,mari.dm,kids.girl,kids.boy,kids.girlS,kids.boyS);const shared=new Set();w.sc.traverse(o=>{if(o.isMesh&&o.material!==clay){for(const m of[].concat(o.material)){m.map&&m.map.dispose&&!shared.has(m.map)&&m.map.dispose();m.dispose()}}if(o.isInstancedMesh)o.dispose()});w.ground?.geometry.dispose();w.sun?.shadow.dispose?.();W=null}
/* ---------- screens ---------- */
const SCR=['title','pick','places','end','album','panel','leave'];const hideAll=()=>{SCR.forEach(s=>$(s).hidden=true);$('one').hidden=true};
const bar=x=>document.querySelector('#bar i').style.width=x*100+'%';
async function veil(on,txt){const v=$('veil');if(on){v.firstElementChild.textContent=txt??'';$('bar').hidden=!txt;bar(.03);v.className='';await wait(.48)}else{v.className='off';await wait(.4)}}
function toStage(){run++;hush();shot=null;busy=false;if(W)drop(W);stage??=buildStage({});const sc=stage.sc;[['girl',-.62,0],['boy',.55,.1]].forEach(([k,x,z])=>{kids[k].position.set(x,stage.h(x,z),z);kids[k].rotation.y=x>0?-.12:.12;sc.add(kids[k])});ralph.m.position.set(-1.72,stage.h(-1.72,.3),.3);ralph.m.rotation.y=.4;phoebe.m.position.set(1.6,stage.h(1.6,.35),.35);phoebe.m.rotation.y=-.4;sc.add(ralph.m,phoebe.m,mari.m,mari.dm);mari.p.set(0,2.4,-1);mode='stage';hideAll();$('hud').hidden=true;$('vf').style.opacity=0}
// "All games" goes back to the Shell Cove menu; only on the website, where there is a menu to go back to
const MENU='../#menu',leave=()=>{sfx.tap();hush();setTimeout(()=>{location.href=MENU},200)};$('exit').onclick=leave;
function corners(){const seen=s=>!$(s).hidden;$('exit').hidden=!window.SITE||!['title','pick','places','end'].some(seen);document.querySelector('.top').style.visibility=seen('album')?'hidden':''}
async function title(){toStage();$('title').hidden=false;$('roll').hidden=$('gear').hidden=true}
async function pick(){if(mode!=='stage')toStage();hideAll();$('pick').hidden=false;$('gear').hidden=$('roll').hidden=false;music('title');await say(S.met?'who':'hi',...(S.met?[]:[.1,()=>{ralph.hop=1;phoebe.hop=1;sfx.bark(1)},'hi2',.3,'who']));S.met=1;save()}
function places(){run++;hush();if(mode!=='stage')toStage();hideAll();$('hud').hidden=true;$('gear').hidden=$('roll').hidden=false;$('places').hidden=false;music('title');document.querySelector('#places .g').innerHTML=IDS.map(i=>`<button class="p" data-i="${i}"><img src="icons/${i}.jpg" alt=""><span>${PLACES[i].name}</span>${S.done[i]?'<svg viewBox="0 0 40 40"><path d="M20 2l5.4 11.4 12.6 1.7-9.2 8.6 2.4 12.4L20 30l-11.2 6.1 2.4-12.4L2 15.1l12.6-1.7z" fill="#ffcb47" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>':''}</button>`).join('');say('where')}
$('places').addEventListener('click',async e=>{const b=e.target.closest('.p');if(!b||b.dataset.busy)return;document.querySelectorAll('.p').forEach(q=>q.dataset.busy=1);sfx.tap();await say('n_'+b.dataset.i);adventure(b.dataset.i)});
$('play').onclick=()=>{audioOn();setMusic(S.music);sfx.good();loadPackAudio('abc');pick()};
async function picked(w){if($('pick').hidden)return;S.who=w;save();sfx.good();cheer=1.5;$('pick').hidden=true;ralph.hop=phoebe.hop=1;await say(w);places()}
$('pick').addEventListener('click',e=>{const w=e.target.dataset.w;if(w)picked(w)});
let backTo=null;
function album(){hush();backTo=SCR.find(s=>!$(s).hidden&&s!=='album')||null;const wasHud=!$('hud').hidden;const el=$('album');const close=()=>{sfx.tap();hush();el.hidden=true;P.walk=0;if(wasHud&&G.p&&shot)say(...voiceFor(G.p))};
 const draw=()=>{el.innerHTML=`<div class="top"><p class="h">Camera roll</p><button class="x" aria-label="Close"><svg viewBox="0 0 40 40"><path d="M9 9l22 22M31 9L9 31" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg></button></div>`+(Roll.list.length?IDS.filter(i=>Roll.list.some(p=>p.w===i)).map(i=>`<h3>${PLACES[i].name}</h3><div class="ph">${Roll.list.filter(p=>p.w===i).reverse().map(p=>`<button data-id="${p.id}"><img src="${p.img}" alt=""><span>${label(p.k,p.n)}</span></button>`).join('')}</div>`).join(''):'<p class="none">No photos yet. Go snap some!</p>');el.querySelector('.x').onclick=close};draw();el.hidden=false;el.scrollTop=0;sfx.tap();say('roll');
 el.onclick=e=>{const b=e.target.closest('[data-id]');if(b)one(+b.dataset.id,draw)}}
async function speakPhoto(p){if(!p.k)return say('n_'+p.w);await loadPackAudio(p.w);const w=WORDS[p.k];return p.n?say('d_'+p.k+p.n):w.s?say('p_'+w.s,.25,'p_'+w.s,.25,'w_'+p.k):say('w_'+p.k)}
function one(id,after){const o=$('one'),L=()=>IDS.flatMap(i=>Roll.list.filter(p=>p.w===i).reverse());let i=L().findIndex(p=>p.id===id);const A=d=>`<svg viewBox="0 0 40 40"><path d="M${d<0?'25 8L13 20l12 12':'15 8l12 12-12 12'}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const show=()=>{const l=L();if(!l.length){o.hidden=true;after();return}i=(i+l.length)%l.length;const p=l[i];o.innerHTML=`<figure><img src="${p.img}" alt=""><figcaption>${p.k?`<span>${label(p.k,p.n)}</span>`:`<span>${PLACES[p.w].name}</span>`}<button class="x" data-a="say" aria-label="Hear it"><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 23h9l13-11v36L15 37H6z" fill="currentColor"/><path d="M39 21q7 9 0 18M48 14q12 16 0 32"/></svg></button></figcaption></figure><button class="x del" data-a="del" aria-label="Hold to delete"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11h26M15 11V6h10v5M10 11l2 23h16l2-23M17 18v9M23 18v9"/></svg></button><button class="x" data-a="x" aria-label="Close"><svg viewBox="0 0 40 40"><path d="M9 9l22 22M31 9L9 31" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg></button><button class="x nav l" data-a="-">${A(-1)}</button><button class="x nav r" data-a="+">${A(1)}</button>`;o.hidden=false;speakPhoto(p);holdBtn(o.querySelector('.del'),1.1,()=>{Roll.del(p.id);after();show()})};
 o.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='x'){hush();o.hidden=true}else if(a==='say')speakPhoto(L()[i]);else if(a==='-'){i--;show()}else if(a==='+'){i++;show()}};show()}
function holdBtn(b,s,f){let h;const off=()=>{clearTimeout(h);b.classList.remove('hold')};b.onpointerdown=e=>{e.preventDefault();b.style.setProperty('--h',s);b.classList.add('hold');h=setTimeout(()=>{off();f()},s*1000)};b.onpointerup=b.onpointerleave=b.onpointercancel=off;b.onkeydown=e=>{if(e.key==='Enter')f()}}
// house button: hold it to choose where to go, a quick tap just shows how
let capT=0,held=0;holdBtn($('home'),1,()=>{held=1;P.walk=0;sfx.tap();$('cap').classList.remove('on');$('leaveAll').hidden=!window.SITE;$('leave').hidden=false});
$('home').addEventListener('pointerdown',()=>{held=0});$('home').addEventListener('pointerup',()=>{if(held)return;$('cap').textContent='Hold the house to leave';$('cap').classList.add('on');clearTimeout(capT);capT=setTimeout(()=>$('cap').classList.remove('on'),2200)});
$('leavePlace').onclick=()=>{sfx.tap();$('hud').hidden=true;busy=true;places()};$('leaveAll').onclick=leave;$('leaveNo').onclick=()=>{sfx.tap();$('leave').hidden=true;if(G.p&&shot&&!busy)say(...voiceFor(G.p))};
holdBtn($('gear'),1.6,panel);$('roll').onclick=album;
/* ---------- grown-ups ---------- */
function panel(){const el=$('panel'),was=!$('hud').hidden;hush();
 const seg=(o,k,l)=>l.map(([v,t])=>`<button class="${o[k]===v?'on':''}" data-o="${o===S?'':o===S.girl?'girl':'boy'}" data-k="${k}" data-v='${JSON.stringify(v)}'>${t}</button>`).join(''),yn=[[1,'On'],[0,'Off']];
 const kid=(o,t)=>`<div><h3>${t}</h3><div class="r"><span>Letters (“starts with B”)</span>${seg(o,'L',yn)}</div><div class="r"><span>Letter sounds (“buh”)</span>${seg(o,'S',yn)}</div><div class="r"><span>Counting</span>${seg(o,'N',yn)}</div><div class="r"><span>Count up to</span>${seg(o,'max',[[5,'5'],[10,'10']])}</div><div class="r"><span>Mari’s help</span>${seg(o,'help',[['lots','Lots'],['some','Some'],['none','None']])}</div></div>`;
 const draw=()=>{const y=el.scrollTop;el.innerHTML=`<div class="box"><div class="r" style="justify-content:space-between"><h2>Grown-ups</h2><span style="min-width:0;display:flex;gap:8px">${window.SITE?'<button data-a="leave">All games</button>':''}<button class="go" data-a="x">Done</button></span></div><div class="two">${kid(S.girl,'Big explorer')}${kid(S.boy,'Little explorer')}</div>
 <h3>Every adventure</h3><div class="r"><span>Photos to find</span>${seg(S,'shots',[[4,'4'],[6,'6'],[8,'8'],[12,'12']])}</div><div class="r"><span>Fun fact after each find</span>${seg(S,'facts',yn)}</div><div class="r"><span>Music</span>${seg(S,'music',[[0,'Off'],[.5,'Soft'],[1,'Louder']])}</div>
 <h3>Letter sounds</h3><p>Tap any letter to hear exactly what the children hear.</p><div class="r">${'abcdefghijklmnopqrstuvwyz'.split('').map(l=>`<button data-p="${l==='c'?'k':l}">${l.toUpperCase()}</button>`).join('')}</div>
 <h3>Start again</h3><div class="r"><button data-a="tips">Show the how-to-play tips again</button><button data-a="clear">${el.dataset.sure?'Tap again to delete all photos':'Delete all photos'}</button></div><p>To leave a place, hold the house button for a second. To delete one photo, open it and hold the trash can.${window.SITE?.offline?' This game is saved on this device and works offline.':''}</p></div>`;el.scrollTop=y};
 delete el.dataset.sure;draw();el.hidden=false;el.onclick=async e=>{const d=e.target.dataset;if(d.k){(d.o?S[d.o]:S)[d.k]=JSON.parse(d.v);if(d.k==='music')setMusic(S.music);G.help=S[G.who].help;save();draw()}else if(d.p){audioOn();say('p_'+d.p,.4,'p_'+d.p)}else if(d.a==='x'){el.hidden=true;if(was&&G.p&&shot)say(...voiceFor(G.p))}else if(d.a==='leave')leave();else if(d.a==='tips'){S.seen=0;S.met=0;save();e.target.textContent='Done!'}else if(d.a==='clear'){if(el.dataset.sure){Roll.clear();delete el.dataset.sure}else el.dataset.sure=1;draw()}}}
/* ---------- touch ---------- */
const press=(b,on,off)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('down');on()});const f=()=>{b.classList.remove('down');off?.()};b.addEventListener('pointerup',f);b.addEventListener('pointercancel',f);b.addEventListener('lostpointercapture',f)};
press($('walk'),()=>{P.walk=1;$('walk').classList.remove('lit')},()=>P.walk=0);press($('snap'),()=>{if(mode==='walk'&&shot&&!busy)focus?snap(focus):(Math.random()<.35&&G.who==='boy'?0:0,snap(null))});
$('ask').onclick=()=>{if(shot&&G.p){sfx.tap();say(...voiceFor(G.p));mari.spin=1;G.hint=14}};
$('print').onclick=()=>{if(busy&&!$('print').hidden)hush()};
const ray=new T.Raycaster(),hit=(m,x,y,r)=>{ray.setFromCamera({x:x/VW*2-1,y:-y/VH*2+1},cam);const b=new T.Box3().setFromObject(m),c=b.getCenter(V());return ray.ray.distanceToPoint(c)<r};
let ptr=null;cv.addEventListener('pointerdown',e=>{if(ptr)return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now()};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener('pointermove',e=>{if(!ptr||ptr.id!==e.pointerId)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;ptr.x=e.clientX;ptr.y=e.clientY;if(mode!=='walk'||busy)return;P.drag=1;P.quiet=0;const k=2.6/Math.max(VW,700)*1.15;P.yaw+=dx*k;P.pitch=clamp(P.pitch+dy*k*.8,-.55,.8)});
const up=e=>{if(!ptr||ptr.id!==e.pointerId)return;const q=ptr;ptr=null;P.drag=0;if(performance.now()-q.t<350&&Math.hypot(e.clientX-q.x0,e.clientY-q.y0)<14)tapAt(e.clientX,e.clientY)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr=null;P.drag=0});
function tapAt(x,y){if(mode==='stage'){if(!$('pick').hidden){for(const k of['girl','boy'])if(hit(kids[k],x,y,.42))return picked(k)}for(const d of[ralph,phoebe])if(hit(d.m,x,y,.5))d.bark();return}
 if(mode!=='walk'||busy)return;if(hit(mari.m,x,y,.42)){mari.spin=1;sfx.flutter();if(G.p&&shot){say(...voiceFor(G.p));const p=G.near?G.ent.c:W.at(P.u+Math.sign(dU(P.u,G.ent.u))*6);turnTo={x:p.x,z:p.z,t:1.1}}return}
 for(const d of[ralph,phoebe])if(d.m.position.distanceTo(cam.position)<9&&hit(d.m,x,y,.42)){d.bark();if(shot)setTimeout(()=>shot&&!busy&&say(d.n),380);return}
 let b=null,bs=1e9;for(const e of W.ents){tv.copy(e.c).sub(cam.position);const d=tv.length();if(!e.far&&d>9+e.r*6.5)continue;if(tv.dot(fw)<=0)continue;tv.copy(e.c).project(cam);const px=(tv.x*.5+.5)*VW,py=(-tv.y*.5+.5)*VH,r=Math.max(36,e.r/d/Math.tan(cam.fov*Math.PI/360)*VH/2),q=Math.hypot(px-x,py-y)/r+(e.extra?.4:0)+d*.004;if(q<1.05&&q<bs&&!(!e.sky&&W.blocks.length&&W.blocked(cam.position.x,cam.position.z,e.c.x,e.c.z))){bs=q;b=e}}if(b&&shot)snap(b)}
let turnTo=null;const keys={};addEventListener('keydown',e=>{if(mode!=='walk'||!$('panel').hidden)return;if(e.key===' '&&!e.repeat){e.preventDefault();if(shot&&!busy)snap(focus)}keys[e.key]=1;if(e.key==='ArrowUp')P.walk=1});addEventListener('keyup',e=>{keys[e.key]=0;if(e.key==='ArrowUp')P.walk=0});addEventListener('contextmenu',e=>{if(e.target.tagName!=='IMG')e.preventDefault()});addEventListener('blur',()=>{P.walk=0});
/* ---------- every frame ---------- */
let slow=0,frames=0,bird=4;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;const dt=Math.min(.05,raw||.016);time+=dt;const t=time;cheer=Math.max(0,cheer-dt);
 if(mode==='load')return;corners();const covered=!$('album').hidden||!$('one').hidden||!$('places').hidden;if(covered&&mode!=='pose'&&frames++%6)return;
 if(mode==='walk'){W.tick.forEach(f=>f(t,dt));if(keys.ArrowLeft)P.yaw+=dt*1.6;if(keys.ArrowRight)P.yaw-=dt*1.6;if(turnTo){lookAt(turnTo.x,cam.position.y,turnTo.z,dt*4);if((turnTo.t-=dt)<0)turnTo=null}stepPlayer(dt,t);stepGuide(dt);stepMari(dt,t);stepDogs(dt,t);cam.updateMatrixWorld();focus=busy?null:findFocus();drawFocus();if((bird-=dt)<0){bird=3+Math.random()*7;sfx.bird()}R.render(W.sc,cam);
  // keep it smooth on slower tablets
  if(raw>.034&&raw<.5)slow++;else slow=Math.max(0,slow-1);if(slow>50){slow=0;if(pr>1){pr=Math.max(1,pr-.25);size()}else if(R.shadowMap.enabled&&W.sun.castShadow){W.sun.castShadow=false}else if(pr>.75){pr=.75;size()}}}
 else if(mode==='pose'&&W?.pose){W.tick.forEach(f=>f(t,dt));W.pose.kids.forEach(k=>poseKid(k.m,t,{cheer:1,y:k.y,i:k.i*2}));ralph.pose(t,dt,0,1,.1);phoebe.pose(t,dt,0,1,-.1);mari.goal.copy(W.pose.m);mari.step(t,dt,cam.position);R.render(W.sc,cam)}
 else if(mode==='stage'){stage.tick.forEach(f=>f(t,dt));const pk=$('title').hidden,q=cam,por=VW<VH;q.position.set(Math.sin(t*.15)*.2,pk?.95:1.0,por?6.2:pk?3.35:3.7);q.lookAt(0,pk?(por?.5:.42):(por?.8:.82),0);['girl','boy'].forEach((k,i)=>poseKid(kids[k],t,{wave:!pk||cheer?0:Math.max(0,Math.sin(t*.9+i*2.5)),cheer:cheer>0&&(S.who===k||S.who==='both'),y:stage.h(kids[k].position.x,kids[k].position.z),i:i*2}));ralph.pose(t,dt,0,1);phoebe.pose(t,dt,0,Math.sin(t*.3)>-.3?1:0);mari.goal.set(Math.sin(t*.5)*1.1,1.42+.12*Math.sin(t*.9),.5+.2*Math.cos(t*.5));mari.step(t,dt,cam.position);R.render(stage.sc,cam)}}
(async()=>{try{await Promise.all([loadPack('p_common'),loadVoices('voices.json')])}catch(e){document.querySelector('#veil span').textContent='The game could not load. Check the internet and open it again.';return}bar(.8);mari=new Fly();ralph=new Dog('ralph',0);phoebe=new Dog('phoebe',1);
 const ghost=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});for(const k of['girl','boy']){kids[k]=make(k);const g=kids[k+'S']=make(k,ghost);g.traverse(o=>{o.receiveShadow=false})}
 await Roll.open();bar(1);await title();requestAnimationFrame(frame);await wait(.3);veil(false);if(new URLSearchParams(location.search).has('test'))window.__g={focusNow:()=>focus,shotOf:i=>{const{c,nums}=frameShot(W.ents[i]),x=c.getContext('2d');x.fillStyle='#fc3';nums.forEach(([a,b])=>{x.beginPath();x.arc(a*8,b*6,12,0,7);x.fill()});return c.toDataURL('image/jpeg')},S,P,G,Roll,snap,adventure,pick,places,get W(){return W},get busy(){return busy},get shot(){return shot},get mode(){return mode},cam,run:()=>run,picked,album,finale,mari,R}})();

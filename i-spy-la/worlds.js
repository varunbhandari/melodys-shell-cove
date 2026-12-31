// The four places. Each is a loop to stroll around, with things to find on both sides.
import * as T from './lib/three.module.min.js';
import {make,geos,clay} from './models.js';
import {WORDS,COUNT} from './data.js';
export const TAU=Math.PI*2,rand=(s=>()=>{s=Math.imul(s^s>>>15,1|s);s=s+Math.imul(s^s>>>7,61|s)^s;return((s^s>>>14)>>>0)/4294967296});
export const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const H2=new Float32Array(4096);{const r=rand(7);for(let i=0;i<4096;i++)H2[i]=r()}
export const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>H2[((a&63)*64+(b&63))];return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const std=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.85,...o});

/* where things stand: [id, how far round the loop 0-1, metres from the path (+ outside, - inside), size, turn, height] */
export const PLACES={
city:{a:27,b:19,name:'Los Angeles',sky:['#3fa9e6','#bfe6f7','#fff3dc'],fog:'#d3ecf5',near:55,far:190,sun:['#fff0cf',3.0,[30,42,22]],hemi:['#dff3ff','#d9b98f',1.9],path:'#e2ac80',edge:'#b9785a',ground:'#cbb79c',amp:0,
 put:[['donut',.03,5.2,1.25,0,2.5],['hydrant',.075,-3.6,1.25],['taco',.12,5.4,1.6,.25,1.05],['bus',.175,6.6,1.1],['mailbox',.225,-3.7,1.05],['guitar',.275,5,1.0],['icecream',.32,-4.2,.95,-.3],['car',.375,6,1.1],['palm',.425,-4.6,1.15],['surfboard',.48,5,1.05],['umbrella',.565,5.6,1.15],['watermelon',.615,-4,1.1,-1.15],['helicopter',.665,9,1.15,.7,4.6],['lemonade',.73,5.2,1.1],['robot',.785,-4,1.15]],
 groups:[['pigeon',.52,-4.4],['cone',.84,4.9],['pigeon',.895,-4.6],['cone',.955,-4.8]]},
park:{a:28,b:20,name:'Griffith Park',sky:['#4fb4ea','#c5e9f5','#fbf6df'],fog:'#d2ecee',near:60,far:210,sun:['#fff1cc',3.0,[-26,40,26]],hemi:['#e2f4ff','#a9b97a',1.95],path:'#d9b87f',edge:'#b8975c',ground:'#8cc463',amp:.7,
 put:[['map',.02,4.4,1.05,.3],['squirrel',.07,-3.6,1.5],['train',.125,6.8,1.15],['bench',.18,-3.9,1.1],['lion',.235,5.6,1.25,.35],['zebra',.295,5.8,1.2,-.4],['elephant',.36,6.6,1.2,.4],['nest',.42,-3.7,1.4,0,.5],['fountain',.475,-5.4,1.1],['kite',.53,7,1.3,.2,4.2],['appletree',.59,5.6,1.15],['horse',.65,-4.8,1.1,.7],['violin',.76,4.4,.95],['carousel',.815,-7,1.35],['raccoon',.87,4.3,1.35]],
 groups:[['duck',.245,-5.4],['balloon',.705,5.2],['duck',.93,-5.6],['balloon',.975,5.6]],far1:['observatory',-6,-58,2.6,0]},
trail:{a:29,b:19,name:'Backbone Trail',sky:['#58b7e8','#cdeaf2','#fff2d8'],fog:'#dcebe4',near:50,far:190,sun:['#ffeec4',3.0,[24,40,-24]],hemi:['#e4f3fb','#b7a878',1.9],path:'#cb9f6c',edge:'#a57f52',ground:'#a9b867',amp:1.1,
 put:[['rabbit',.03,-3.6,1.4],['cactus',.08,4.6,1.1],['lizard',.13,-3.4,1.75,.9,.28],['waterfall',.19,9.2,1.35],['bridge',.265,6,1.1,.15],['turtle',.32,3.8,1.45,.5],['deer',.375,-5,1.15,.6],['ant',.43,3.6,1.5,.5],['fox',.485,-4.4,1.35,.7],['snake',.545,3.7,1.5],['owl',.65,4.2,1.35,0,1.05],['gopher',.7,-3.6,1.3],['hawk',.775,8,1.5,.6,4.4]],
 groups:[['poppy',.595,-3.9],['quail',.83,4.4],['poppy',.89,4.2],['quail',.955,-4.4]]},
topanga:{a:28,b:19,name:'Topanga',sky:['#4a78c4','#f7b98a','#ffd9a0'],fog:'#f3cfae',near:45,far:185,sun:['#ffc98a',3.3,[-34,20,16]],hemi:['#ffe3cf','#a88a68',1.75],path:'#dcb685',edge:'#b58c60',ground:'#a8ab5c',amp:1.0,
 put:[['tent',.03,6,1.25,.2],['lantern',.085,-3.6,1.2],['campfire',.13,5.2,1.25],['backpack',.235,3.8,1.1,.2],['bobcat',.29,-4.4,1.35,.6],['yucca',.345,4.6,1.15],['jay',.395,-3.8,1.6],['coyote',.45,4.8,1.3,.6],['hummingbird',.555,3.8,1.7,.6,1.5],['van',.665,6,1.2],['skunk',.72,-3.9,1.5,.7],['eagle',.79,5.2,1.35,0,1.3]],
 groups:[['lupine',.5,-3.9],['pinecone',.61,-3.8],['lupine',.85,4.2],['pinecone',.915,-4]],rock:[-10,-46,2.3]},
};
export function groupSpots(k,n){ // items stand in rows, everyone visible
 const gap={cone:.72,pigeon:.68,duck:.72,balloon:.62,poppy:.42,quail:.7,pinecone:.5,lupine:.42}[k],top=n<=5?n:Math.ceil(n/2),o=[];
 for(let i=0;i<n;i++){const back=i>=top,m=back?n-top:top,j=back?i-top:i;o.push([(j-(m-1)/2)*gap+(back&&m===top?gap*.5:0),0,back?-gap*1.25:0])}
 return o.sort((a,b)=>a[0]-b[0]);
}
const GS={cone:1.05,pigeon:1.45,duck:1.3,balloon:1.0,poppy:1.35,quail:1.4,pinecone:1.05,lupine:1.15};
const BAL=['#ff5a5f','#ffc93c','#2ec4b6','#8b5ad6','#ff8fb8','#4d96ff','#6bcb77','#ff914d','#f25cc1','#00a7c4'];

function inst(scene,name,list,cast=true){ // many copies, one draw call
 const g=geos(name).body.g,m=new T.InstancedMesh(g,clay,list.length),o=new T.Object3D(),c=new T.Color();
 list.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(0,p[4]??p[0]*7,0);o.scale.setScalar(p[3]);o.updateMatrix();m.setMatrixAt(i,o.matrix);const k=.88+.2*noise(p[0]*3,p[2]*3);m.setColorAt(i,c.setRGB(k,k,k*.97))});
 m.castShadow=cast;m.receiveShadow=true;m.computeBoundingSphere();scene.add(m);return m}
function skyDome(c,sun){return new T.Mesh(new T.SphereGeometry(400,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(c[0])},b:{value:new T.Color(c[1])},d:{value:new T.Color(c[2])},s:{value:V(...sun).normalize()}},
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;uniform vec3 a,b,d,s;void main(){vec3 q=normalize(p);float h=q.y;vec3 c=mix(d,b,smoothstep(-.02,.16,h));c=mix(c,a,smoothstep(.1,.75,h));float g=max(dot(q,s),0.);c+=vec3(1.,.86,.6)*(pow(g,350.)*1.4+pow(g,14.)*.16);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}))}
// soft white shapes made straight from numbers: Safari's privacy noise speckles see-through canvases
export const glow=(w,h,f,c=[255,255,255])=>{const d=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=Math.round(255*f(x,h-1-y))}const t=new T.DataTexture(d,w,h);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.needsUpdate=true;return t};
let puff;
function clouds(sc,n,tint,seed,r=rand(seed)){if(!puff){const B=[];for(let i=0;i<26;i++){const x=40+r()*176;B.push([x,86-r()*46*(1-Math.abs(x-128)/140),18+r()*24])}puff=glow(256,128,(x,y)=>{let t=1;for(const[a,b,s]of B){const d=Math.hypot(x-a,y-b)/s;if(d<1)t*=1-.85*(1-d)}return 1-t})}
 const G=new T.Group();for(let i=0;i<n;i++){const a=i/n*TAU+r()*.6,s=new T.Sprite(new T.SpriteMaterial({map:puff,color:tint,fog:false,opacity:.85,transparent:true,depthWrite:false})),d=240;s.position.set(Math.cos(a)*d,48+r()*80,Math.sin(a)*d);const k=60+r()*70;s.scale.set(k,k*.42,1);G.add(s)}sc.add(G);return G}
function ridge(sc,R,lo,hi,col,f,from=0,to=TAU,seed=0){ // a soft mountain skyline
 const n=120,p=[],ix=[];for(let i=0;i<=n;i++){const a=lerp(from,to,i/n),cx=Math.cos(a)*f*1.7+seed+20,cz=Math.sin(a)*f*1.7+20,e=Math.min(1,Math.min(i,n-i)/9+(to-from>6?1:0)),h=(lo+(hi-lo)*(noise(cx,cz)*.65+noise(cx*2.7,cz*2.7)*.35))*e;p.push(Math.cos(a)*R,-40,Math.sin(a)*R,Math.cos(a)*R,h,Math.sin(a)*R);if(i<n)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,side:T.DoubleSide,fog:false}));sc.add(m);return m}
const blade=(()=>{const g=new T.BufferGeometry(),p=[],c=[];for(let i=0;i<5;i++){const a=i*1.257,x=Math.cos(a)*.07,z=Math.sin(a)*.07,l=.13+.05*(i%3);p.push(x-.022*Math.sin(a),0,z+.022*Math.cos(a),x+.022*Math.sin(a),0,z-.022*Math.cos(a),x*2.4,l,z*2.4);c.push(.8,.85,.7,.8,.85,.7,1.2,1.2,1.05)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3===1?1:i%3===2?.35:0),3));return g})();
function grass(sc,pts,cols){const m=new T.InstancedMesh(blade,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}),pts.length),o=new T.Object3D(),c=new T.Color();pts.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.rotation.y=i*1.7;o.scale.setScalar(.7+.8*noise(i*.37,2));o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(cols[i%cols.length]))});m.receiveShadow=true;sc.add(m)}
const petal=(()=>{const g=new T.SphereGeometry(.05,6,4);g.scale(1,.55,1);return g})();
function flowers(sc,pts,cols){const m=new T.InstancedMesh(petal,std('#fff'),pts.length),o=new T.Object3D(),c=new T.Color();pts.forEach((p,i)=>{o.position.set(p[0],p[1]+.16+.1*noise(i,1),p[2]);o.scale.setScalar(.8+noise(i,4)*.8);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(cols[i%cols.length]))});sc.add(m)}

function facade(kind,col){return paint(256,256,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);const r=rand(kind*9+3);
 if(kind<3){for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle='rgba(60,40,30,.18)';g.fillRect(x*64+12,y*64+10,42,48);g.fillStyle='#fff8ea';g.fillRect(x*64+10,y*64+8,42,46);g.fillStyle=r()>.25?'#7fb9d2':'#ffe2a0';g.fillRect(x*64+14,y*64+12,34,38);g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(x*64+14,y*64+34);g.lineTo(x*64+36,y*64+12);g.lineTo(x*64+44,y*64+12);g.lineTo(x*64+14,y*64+44);g.fill();if(kind===1){g.fillStyle='#fff8ea';g.fillRect(x*64+6,y*64+54,50,5)}}}
 else{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=r()>.2?(kind===3?'#9ed0e2':'#6fa9c9'):'#f7e4b0';g.fillRect(x*32+3,y*32+4,26,22)}}})}
let BOX;const boxg=()=>BOX??=new T.BoxGeometry(1,1,1);
function build(W){const {sc}=W,F={};
 const wall=(k,c)=>F[k+c]??=std('#fff',{map:facade(k,c)});
 W.house=(x,z,w,d,h,yaw,c,k,o={})=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=yaw;const m=wall(k,c),s=k<3?3.2:2.6,bg=new T.BoxGeometry(w,h,d);const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++){const side=i<8,top=i>=8&&i<16;uv.setXY(i,top?.02:uv.getX(i)*Math.max(1,Math.round((side?d:w)/s))/4,top?.99:uv.getY(i)*Math.max(1,Math.round(h/s))/4)}
  const b=new T.Mesh(bg,m);b.position.y=h/2;b.castShadow=b.receiveShadow=true;g.add(b);const cap=new T.Mesh(boxg(),std(o.trim||'#fff6e4'));cap.scale.set(w+.3,.35,d+.3);cap.position.y=h;cap.castShadow=true;g.add(cap);
  if(o.shop){const gl=new T.Mesh(boxg(),std('#8ed3e6',{roughness:.25}));gl.scale.set(w*.86,2.0,.1);gl.position.set(0,1.25,d/2+.02);g.add(gl);const dr=new T.Mesh(boxg(),std(o.shop));dr.scale.set(1.0,2.1,.16);dr.position.set(w*.22,1.05,d/2+.04);g.add(dr);
   const aw=new T.Mesh(boxg(),std('#fff',{map:paint(256,32,(q)=>{for(let i=0;i<16;i++){q.fillStyle=i%2?'#fffaf0':o.shop;q.fillRect(i*16,0,16,32)}})}));aw.scale.set(w*.94,.1,1.5);aw.rotation.x=.42;aw.position.set(0,2.65,d/2+.62);aw.castShadow=true;g.add(aw)}
  sc.add(g);const c0=Math.cos(yaw),s0=Math.sin(yaw);W.blocks.push([x,z,w/2,d/2,c0,s0]);return g}}

export function buildWorld(id,opt){
 const P=PLACES[id],sc=new T.Scene(),W={id,P,sc,blocks:[],ents:[],tick:[],bounds:[]},r=rand(id.length*31+5);
 sc.fog=new T.Fog(P.fog,P.near,P.far);
 // ---- the loop
 const N=360,pts=[];for(let i=0;i<N;i++){const a=i/N*TAU,e=id==='city'?.62:.86+.05*Math.sin(a*3+id.length),c=Math.cos(a),s=Math.sin(a);pts.push([Math.sign(c)*Math.abs(c)**e*P.a,Math.sign(s)*Math.abs(s)**e*P.b])}
 let L=0;const D=[0];for(let i=0;i<N;i++){const a=pts[i],b=pts[(i+1)%N];L+=Math.hypot(b[0]-a[0],b[1]-a[1]);D.push(L)}
 W.len=L;W.at=u=>{u=((u%L)+L)%L;let lo=0,hi=N;while(hi-lo>1){const m=lo+hi>>1;D[m]<=u?lo=m:hi=m}const a=pts[lo],b=pts[(lo+1)%N],t=(u-D[lo])/(D[lo+1]-D[lo]),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return{x:a[0]+dx*t,z:a[1]+dz*t,tx:dx/l,tz:dz/l,nx:dz/l,nz:-dx/l}};
 // smoother tangents for walking
 W.dir=u=>{const a=W.at(u-1.5),b=W.at(u+1.5),l=Math.hypot(b.x-a.x,b.z-a.z);return[(b.x-a.x)/l,(b.z-a.z)/l]};
 W.near=(x,z)=>{let k=0,m=1e9;for(let i=0;i<N;i++){const p=pts[i],d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;k=i}}const a=pts[k],b=pts[(k+1)%N],q=pts[(k+N-1)%N];let best=[Math.sqrt(m),D[k],a[0],a[1]];for(const[s,e,i]of[[a,b,k],[q,a,(k+N-1)%N]]){const dx=e[0]-s[0],dz=e[1]-s[1],t=clamp(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz),0,1),X=s[0]+dx*t,Z=s[1]+dz*t,d=Math.hypot(x-X,z-Z);if(d<best[0])best=[d,D[i]+t*(D[i+1]-D[i]),X,Z]}return best};
 const south=id==='city'||id==='trail'; // the ocean is on the +z side
 const h0=(x,z,d)=>{let y=P.amp*(noise(x*.09+9,z*.09)*1.6-.8)*(.4+.6*smooth(5,14,d));const e=Math.hypot(x/1.25,z)-38;if(e>0&&id!=='city'){const o=south?smooth(16,-6,z):1;y+=e*.34*o*(.55+noise(x*.05,z*.05)*.9)-(south?smooth(18,34,z)*Math.max(0,z-24)*.5:0)}return y};
 W.h=(x,z)=>P.amp?h0(x,z,W.near(x,z)[0]):0;
 // ---- light and sky
 const sun=new T.DirectionalLight(P.sun[0],P.sun[1]);W.sun=sun;W.sunv=V(...P.sun[2]);sun.castShadow=true;const S=opt.shadow||1024;sun.shadow.mapSize.set(S,S);const sh=sun.shadow.camera;sh.left=sh.bottom=-24;sh.right=sh.top=24;sh.near=1;sh.far=120;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.intensity=.8;sc.add(sun,sun.target,new T.HemisphereLight(P.hemi[0],P.hemi[1],P.hemi[2]));
 const dome=skyDome(P.sky,P.sun[2]);sc.add(dome);W.dome=dome;const cl=clouds(sc,11,id==='topanga'?'#ffd9c4':'#ffffff',id.length);W.tick.push((t,dt)=>{cl.rotation.y+=dt*.004});
 // ---- where everything goes
 const spots=P.put.map(([k,f,o,s,y,up])=>{const p=W.at(f*L);return{k,u:f*L,x:p.x+p.nx*o,z:p.z+p.nz*o,o,s,yaw:Math.atan2(-p.nx*o,-p.nz*o)+(y||0),up:up||0}});
 const gs=P.groups.map(([k,f,o])=>{const p=W.at(f*L);return{k,g:1,u:f*L,x:p.x+p.nx*o,z:p.z+p.nz*o,o,s:GS[k],yaw:Math.atan2(-p.nx*o,-p.nz*o),up:0}});
 const all=[...spots,...gs];
 const free=(x,z,rad)=>{for(const e of all){const w=e.k==='carousel'||e.k==='waterfall'||e.k==='bus'||e.k==='train'?4.4:2.6;if((e.x-x)**2+(e.z-z)**2<(w+rad)**2)return false}return true};
 // ---- ground: painted from above
 const SZ=150,px=opt.low?1024:2048,k=px/SZ,U=x=>(x+SZ/2)*k;
 const tex=paint(px,px,g=>{g.fillStyle=P.ground;g.fillRect(0,0,px,px);
  const blot=(n,cols,a,lo,hi)=>{for(let i=0;i<n;i++){g.globalAlpha=a;g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(r()*px,r()*px,(lo+r()*(hi-lo))*k,(lo+r()*(hi-lo))*k*.7,r()*3,0,TAU);g.fill()}g.globalAlpha=1};
  const line=(w,c,dash)=>{g.strokeStyle=c;g.lineWidth=w*k;g.setLineDash(dash||[]);g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](U(p[0]),U(p[1])));g.closePath();g.stroke();g.setLineDash([])};
  if(id==='city'){
   // sidewalk tiles, road ring outside, lawn in the middle, beach to the south
   g.strokeStyle='rgba(120,95,70,.12)';g.lineWidth=2;for(let i=0;i<SZ;i+=1.5){g.beginPath();g.moveTo(i*k,0);g.lineTo(i*k,px);g.moveTo(0,i*k);g.lineTo(px,i*k);g.stroke()}
   g.fillStyle='#5f6470';g.fillRect(U(-75),U(-34),SZ*k,7*k);g.fillStyle='#ffe28a';for(let x=-74;x<75;x+=4)g.fillRect(U(x),U(-30.7),2*k,.22*k);
   line(16,'#cfbda3');line(5.6,P.edge);line(5,P.path);
   g.save();g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](U(p[0]*.66),U(p[1]*.56)));g.closePath();g.fillStyle='#8fcb6b';g.fill();g.clip();blot(500,['#a5d87b','#7dbb5c'],.35,.2,.9);g.restore();
   const sg=g.createLinearGradient(0,U(23),0,U(27));sg.addColorStop(0,'rgba(248,226,178,0)');sg.addColorStop(1,'#f8e2b2');g.fillStyle=sg;g.fillRect(0,U(23),px,px);g.save();g.beginPath();g.rect(0,U(26),px,px);g.clip();blot(700,['#fff0c8','#e9cd96'],.3,.1,.5);g.restore();
   g.strokeStyle='rgba(150,120,85,.28)';g.lineWidth=2;for(let u=0;u<L;u+=1.6){const p=W.at(u);g.beginPath();g.moveTo(U(p.x-p.nx*2.5),U(p.z-p.nz*2.5));g.lineTo(U(p.x+p.nx*2.5),U(p.z+p.nz*2.5));g.stroke()}
  }else{
   const C={park:['#a3d673','#7ab755','#b8df83'],trail:['#c2c878','#93a857','#d5cf8c'],topanga:['#c4bb6a','#8f9a4d','#d9c47c']}[id];blot(2600,C,.3,.25,1.7);blot(5000,C,.4,.05,.22);
   line(7.4,P.edge+'55');line(6,P.edge+'aa');line(5.2,P.path);
   g.save();g.lineWidth=5*k;for(let i=0;i<2400;i++){const p=W.at(r()*L),o=(r()-.5)*4.8;g.globalAlpha=.35;g.fillStyle=i%2?'#fff0cf':P.edge;g.beginPath();g.ellipse(U(p.x+p.nx*o),U(p.z+p.nz*o),(.04+r()*.12)*k,(.03+r()*.07)*k,r()*3,0,TAU);g.fill()}g.restore();g.globalAlpha=1;
  }
  for(const e of gs)if(e.k==='duck'){g.save();g.translate(U(e.x),U(e.z));g.rotate(-e.yaw);g.fillStyle='#d9c48c';g.beginPath();g.ellipse(0,-.2*k,3.5*k,1.95*k,0,0,TAU);g.fill();g.restore()}
  if(id==='trail'){const w=spots.find(e=>e.k==='waterfall'),b=spots.find(e=>e.k==='bridge');W.creek=[w,b]}
 });
 const seg=opt.low?90:130,gg=new T.PlaneGeometry(SZ,SZ,P.amp?seg:1,P.amp?seg:1);gg.rotateX(-Math.PI/2);if(P.amp){const q=gg.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,W.h(q.getX(i),q.getZ(i)));gg.computeVertexNormals()}
 const ground=new T.Mesh(gg,std('#fff',{map:tex,roughness:1}));ground.receiveShadow=true;sc.add(ground);W.ground=ground;
 const water=(w,h,c)=>new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),std(c,{roughness:.18,transparent:true,opacity:.93}));
 // ---- things to find
 const wt=paint(64,256,(g)=>{g.fillStyle='#bfeaf7';g.fillRect(0,0,64,256);for(let i=0;i<90;i++){g.globalAlpha=.5;g.fillStyle=i%2?'#ffffff':'#7fcfe8';g.fillRect(r()*64,r()*256,2+r()*4,20+r()*60)}});wt.wrapS=wt.wrapT=T.RepeatWrapping;
 const special={
  waterfall(){const g=new T.Group(),c=make('cliff');g.add(c);const m=new T.Mesh(new T.PlaneGeometry(1.2,3.15,1,10),new T.MeshStandardMaterial({map:wt,roughness:.3,emissive:'#bfeaf7',emissiveIntensity:.25})),q=m.geometry.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);q.setZ(i,.12+.25*smooth(1.6,-.2,y))}m.position.set(0,1.62,.2);g.add(m);W.tick.push((t)=>{wt.offset.y=t*.9%1});const pool=new T.Mesh(new T.CircleGeometry(1.7,24).rotateX(-Math.PI/2),std('#5fc3dd',{roughness:.15}));pool.position.set(0,.1,1.5);g.add(pool);
   const fo=[];for(let i=0;i<9;i++){const b=new T.Mesh(new T.SphereGeometry(.2,8,6),std('#ffffff',{transparent:true,opacity:.85}));g.add(b);fo.push(b)}W.tick.push(t=>fo.forEach((b,i)=>{const p=(t*.8+i/9)%1;b.position.set((i%5-2)*.26,.12+.35*Math.sin(p*3.1),.55+p*.5);b.scale.setScalar(.4+p*1.1);b.material.opacity=.85*(1-p)}));g.parts={body:c};return g}};
 const pose=(m,e)=>{m.position.set(e.x,W.h(e.x,e.z)+e.up*1,e.z);m.rotation.y=e.yaw;m.scale.setScalar(e.s)};
 const entity=(k,m,e,o={})=>{m.updateMatrixWorld(true);const b=new T.Box3();if(o.items)o.items.forEach(i=>b.expandByObject(i));else b.setFromObject(m);const c=b.getCenter(V()),R=b.getSize(V()).length()/2,d=WORDS[k];const E={k,def:d,m,u:e.u,o:e.o,c,r:Math.min(R,o.maxr||R),box:b,...o};W.ents.push(E);return E};
 const wag=(m,p,ph)=>W.tick.push(t=>{if(p.head){p.head.rotation.y=.28*Math.sin(t*.7+ph)*smooth(-.2,.6,Math.sin(t*.31+ph));p.head.rotation.x=.06*Math.sin(t*1.3+ph)}if(p.tail)p.tail.rotation.y=.35*Math.sin(t*2.6+ph)});
 for(const e of spots){const m=special[e.k]?special[e.k]():make(e.k);pose(m,e);sc.add(m);if(e.k==='nest'){m.rotation.order='YXZ';m.rotation.x=.42}const q=m.parts,ph=e.u;const E=entity(e.k,m,e);
  if(e.k==='helicopter')W.tick.push(t=>{q.rotor.rotation.y=t*16;m.position.y=e.up+.35*Math.sin(t*.9);m.position.x=e.x+1.2*Math.sin(t*.3);m.rotation.z=.05*Math.sin(t*.7);E.c.set(m.position.x,m.position.y+.1,e.z)});
  else if(e.k==='hawk')W.tick.push(t=>{const f=.4*Math.sin(t*4)*smooth(.1,.5,Math.sin(t*.6))+.12;q.wL.rotation.z=-f;q.wR.rotation.z=f;m.position.set(e.x+1.6*Math.sin(t*.4),W.h(e.x,e.z)+e.up+.4*Math.sin(t*.8),e.z+1.2*Math.cos(t*.4));m.rotation.z=.15*Math.sin(t*.4);E.c.copy(m.position).y+=.3});
  else if(e.k==='hummingbird')W.tick.push(t=>{const f=.7*Math.sin(t*45);q.wL.rotation.z=-f;q.wR.rotation.z=f;m.position.y=W.h(e.x,e.z)+e.up+.12*Math.sin(t*2);m.position.x=e.x+.2*Math.sin(t*1.1);E.c.copy(m.position).y+=.25});
  else if(e.k==='kite'){W.tick.push(t=>{m.rotation.z=.22*Math.sin(t*.9);m.position.x=e.x+.8*Math.sin(t*.6);m.position.y=W.h(e.x,e.z)+e.up+.5*Math.sin(t*.8);q.tail.rotation.z=.3*Math.sin(t*2.3);E.c.copy(m.position).y-=.5});}
  else if(e.k==='carousel')W.tick.push((t,dt)=>{m.rotation.y+=dt*.35});
  else if(e.k==='campfire')W.tick.push(t=>{q.fire.scale.set(1+.07*Math.sin(t*9),1+.13*Math.sin(t*7.3)+.06*Math.sin(t*17),1+.06*Math.cos(t*8))});
  else if(e.k==='train'){const wg=make('wagon');wg.position.set(-2.75,0,0);m.add(wg);const pf=[0,1,2,3].map(()=>{const b=new T.Mesh(new T.SphereGeometry(.2,10,8),std('#fff',{transparent:true}));m.add(b);return b});W.tick.push(t=>pf.forEach((b,i)=>{const p=(t*.35+i/4)%1;b.position.set(.95-p*.9,2.05+p*1.5,0);b.scale.setScalar(.5+p*1.7);b.material.opacity=.8*(1-p)}));
   const pr=new T.Group();for(let i=-9;i<10;i++){const s=new T.Mesh(boxg(),std('#8a6442'));s.scale.set(.22,.07,1.7);s.position.set(i*.55,.03,0);pr.add(s)}for(const z of[-.5,.5]){const s=new T.Mesh(boxg(),std('#9aa3ad',{metalness:.3,roughness:.4}));s.scale.set(10.8,.08,.08);s.position.set(0,.1,z);pr.add(s)}pr.position.copy(m.position);pr.position.y+=.04;pr.rotation.y=e.yaw;pr.traverse(o=>o.receiveShadow=true);sc.add(pr);m.position.y+=.13}
  else if(q.head||q.tail)wag(m,q,ph);
  // stands for things up high
  const post=(h,c,w=.5,d=.5)=>{const p=new T.Mesh(new T.CylinderGeometry(w*.8,w,h,18),std(c));p.position.set(e.x,W.h(e.x,e.z)+h/2-.05,e.z);p.castShadow=p.receiveShadow=true;sc.add(p)};
  if(e.k==='nest'){post(e.up+.12,'#8a6442',.34)}if(e.k==='owl'||e.k==='eagle'){const b=make('boulder');b.position.set(e.x,W.h(e.x,e.z)-.1,e.z);b.scale.set(1.15,(e.up+.12)/.86,1.15);sc.add(b)}if(e.k==='lizard'){const b=make('boulder');b.position.set(e.x-.1,W.h(e.x,e.z)-.32,e.z);b.scale.set(1.5,.75,1.4);sc.add(b)}
  if(e.k==='donut'||e.k==='taco')post(e.up-(e.k==='donut'?.95*e.s:0)+.12,'#fff3df',e.k==='donut'?.16:.5);
  if(e.k==='guitar'||e.k==='surfboard'||e.k==='violin')post(.12,id==='city'?'#f0dcb8':'#c98a4a',.8);
 }
 // groups to count
 const [g1,g2]=opt.counts||[[3,7],[4,6]];const seen={};
 for(const e of gs){const w=(seen[e.k]=(seen[e.k]??-1)+1),ki=COUNT[id].indexOf(e.k),n=(ki?g2:g1)[w],G=new T.Group(),items=[];pose(G,e);
  groupSpots(e.k,n).forEach(([x,y,z],i)=>{let m;if(e.k==='balloon'){m=make('balloon',new T.MeshStandardMaterial({vertexColors:true,color:BAL[i],roughness:.35}));y=1.75+.45*Math.sin(i*2.4)+(z<0?.75:0)}else m=make(e.k);const wx=G.position.x,g=V(x*e.s,0,z*e.s).applyAxisAngle(V(0,1,0),e.yaw);m.position.set(x,y+(W.h(wx+g.x,G.position.z+g.z)-W.h(wx,G.position.z))/e.s*(e.k==='duck'?0:1)+(e.k==='duck'?.07:0),z);m.rotation.y=(e.k==='poppy'||e.k==='lupine'||e.k==='pinecone')?i*1.9:.45*Math.sin(i*2.7);if(e.k==='pinecone')m.rotation.z=0;G.add(m);items.push(m);
   const q=m.parts,by=m.position.y,ph=i*1.7;if(e.k==='pigeon'||e.k==='quail')W.tick.push(t=>{q.head.rotation.x=.55*smooth(.5,.95,Math.sin(t*1.7+ph));q.head.rotation.y=.4*Math.sin(t*.9+ph)});else if(e.k==='duck')W.tick.push(t=>{m.position.y=by+.02*Math.sin(t*2+ph);m.rotation.z=.05*Math.sin(t*1.6+ph)});else if(e.k==='balloon')W.tick.push(t=>{m.position.y=by+.06*Math.sin(t*1.2+ph);m.rotation.z=.07*Math.sin(t+ph)});else if(e.k!=='cone'&&e.k!=='pinecone')W.tick.push(t=>{m.rotation.z=.05*Math.sin(t*1.5+ph)})});
  if(e.k==='balloon'){const b=new T.Mesh(new T.CylinderGeometry(.18,.24,.3,16),std('#8b5ad6'));b.position.y=.15;b.castShadow=true;G.add(b)}
  if(e.k==='duck'){const w=water(1,1,'#58bfe0');w.geometry=new T.CircleGeometry(1,40).rotateX(-Math.PI/2);w.scale.set(2.5,1,1.35);w.position.set(0,.07,-.2);G.add(w)}
  sc.add(G);entity(e.k,G,e,{n,items,group:true})}
 // ---- scenery
 const plant=(n,name,lo,hi,s0,s1,test)=>{const l=[];for(let i=0;i<n*14&&l.length<n;i++){const x=(r()-.5)*118,z=(r()-.5)*104,d=W.near(x,z)[0];if(d<lo||d>hi||!free(x,z,1.2)||test&&!test(x,z,d))continue;if(l.some(p=>(p[0]-x)**2+(p[2]-z)**2<(s1*1.5)**2))continue;l.push([x,W.h(x,z)-.05,z,lerp(s0,s1,r())])}if(l.length)inst(sc,name,l);return l};
 const tuft=(n,lo,hi,test)=>{const l=[];for(let i=0;i<n*3&&l.length<n;i++){const a=r()*L,o=(r()<.5?-1:1)*(lo+(hi-lo)*r()*r()),p=W.at(a),x=p.x+p.nx*o,z=p.z+p.nz*o;if(W.near(x,z)[0]<lo-.2||test&&!test(x,z))continue;l.push([x,W.h(x,z)-.02,z])}return l};
 const Q=opt.low?.5:1;
 if(id==='city'){build(W);
  const c=['#ff9d7a','#ffd27a','#8fd3c4','#f7a8c0','#a9c7f0','#fff0d2','#c9a7e8'],sh=['#e8472f','#1f9aa6','#8b5ad6','#e0598f','#2f6fd0'];
  // shops on the north, east and west sides; beach on the south
  let i=0;for(let x=-40;x<=40;x+=9.2){i++;W.house(x,-40,8.6,7,5+((i*37)%5),0,c[i%7],i%3,{shop:sh[i%5]})}
  for(const[z,sd]of[[-17,1],[-7.5,1],[2,1],[11.5,1]])for(const q of[-1,1]){i++;W.house(q*42.5,z,8.6,6.5,4.6+((i*29)%4),q>0?-Math.PI/2:Math.PI/2,c[(i*3)%7],i%3,{shop:sh[i%5]})}
  // downtown towers and the hills beyond
  [[-15,-72,9,40,'#c7d6de',4],[-7,-68,8,30,'#e7c9a4',3],[4,-76,11,56,'#9cc3d8',4],[17,-70,9,40,'#d9b8a0',3],[29,-74,10,33,'#a9cfd0',4],[42,-70,9,24,'#b7c4dc',4]].forEach(([x,z,w,h,cc,k])=>W.house(x,z,w,w,h,0,cc,k));
  ridge(sc,185,18,46,'#9fbf9a',2.4,Math.PI*1.02,TAU*.99,4);ridge(sc,165,10,30,'#7fae78',3.1,Math.PI*1.0,TAU*1.0,9);
  // white letters on the hill
  const hl=paint(512,96,(g)=>{g.fillStyle='#000';g.fillRect(0,0,512,96);g.font="800 92px 'Baloo 2',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('HELLO!',256,54)});const hs=new T.Mesh(new T.PlaneGeometry(58,11),new T.MeshBasicMaterial({alphaMap:hl,transparent:true,fog:false}));hs.position.set(-66,31,-128);hs.lookAt(-8,6,0);sc.add(hs);
  // ocean and Ferris wheel
  const wv=paint(256,256,g=>{g.fillStyle='#2ba9cf';g.fillRect(0,0,256,256);for(let j=0;j<60;j++){g.strokeStyle=j%3?'rgba(255,255,255,.35)':'rgba(12,110,160,.35)';g.lineWidth=2;const x=r()*256,y=r()*256;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+14,y-5,x+30,y);g.stroke()}});wv.wrapS=wv.wrapT=T.RepeatWrapping;wv.repeat.set(30,16);const oc=new T.Mesh(new T.PlaneGeometry(500,260).rotateX(-Math.PI/2),std('#fff',{map:wv,roughness:.3}));oc.position.set(0,.05,175);sc.add(oc);W.tick.push((t)=>{wv.offset.set(t*.004,t*.01);oc.position.z=175+.7*Math.sin(t*.5)});
  const fo=new T.Mesh(new T.PlaneGeometry(500,1.6).rotateX(-Math.PI/2),std('#ffffff',{transparent:true,opacity:.85}));sc.add(fo);W.tick.push(t=>fo.position.set(0,.07,45+.7*Math.sin(t*.5)));
  const fw=new T.Group(),rim=new T.Group(),fr=std('#fff');for(const z of[-.6,.6]){const q=new T.Mesh(new T.TorusGeometry(8,.16,8,48),fr);q.position.z=z;rim.add(q)}const cab=[];for(let j=0;j<12;j++){const a=j/12*TAU,s=new T.Mesh(boxg(),fr);s.scale.set(.12,16,.12);s.rotation.z=a;if(j<6)rim.add(s);const b=new T.Mesh(new T.SphereGeometry(.85,14,10),std(BAL[j%10]));b.position.set(Math.cos(a)*8,Math.sin(a)*8,0);rim.add(b);cab.push(b)}rim.position.y=10.5;fw.add(rim);for(const q of[-1,1]){const l=new T.Mesh(boxg(),std('#ff7a59'));l.scale.set(.4,11.6,.4);l.position.set(q*2.4,5.2,0);l.rotation.z=q*.44;fw.add(l)}const pier=new T.Mesh(boxg(),std('#a97c50'));pier.scale.set(26,.5,9);pier.position.set(0,.6,0);fw.add(pier);for(let j=-12;j<=12;j+=4)for(const z of[-4,4]){const l=new T.Mesh(boxg(),std('#7d5a3a'));l.scale.set(.4,3,.4);l.position.set(j,-.8,z);fw.add(l)}fw.position.set(-26,.6,60);fw.rotation.y=.35;sc.add(fw);W.tick.push(t=>{rim.rotation.z=t*.12});
  // palms and planters
  const pl=[];for(let x=-44;x<=44;x+=6.3)pl.push([x+r(),0,29.5+r()*2,1.5+r()*.5]);for(const[x,z]of[[-15,5],[-9,-5],[-3,4.5],[4,-5],[10,4.8],[15,-3.5],[-37,-21],[37,-21],[-36.5,7],[36.5,7]])pl.push([x,0,z,1.25+r()*.4]);W.palms=pl;inst(sc,'palm',pl);
  const cm=[[0,0,9,6,4.2,0,'#fff0d2',1],[-9.5,.5,6,5,3.6,0,'#8fd3c4',0],[9.5,-.3,6.5,5,3.8,0,'#ff9d7a',2]];cm.forEach(a=>W.house(...a,{shop:sh[(a[0]+20|0)%5]}));
  plant(16,'bush',3.6,9,.7,1.1,(x,z)=>z<22&&Math.abs(x)<34&&z>-26);
  flowers(sc,tuft(160*Q,3,5.5,(x,z)=>Math.hypot(x/P.a,z/P.b)<.86),['#ff6f91','#ffd23f','#fff','#ff9d5c']);
  // sun umbrellas on the sand
  for(const[x,z,c1]of[[-10,36,'#ffcf4a'],[2,38,'#24b6c4'],[14,35.5,'#8b5ad6'],[26,37.5,'#ff6f61']]){const g=new T.Group(),a=new T.Mesh(new T.ConeGeometry(1.5,.7,10,1,true),std(c1,{side:T.DoubleSide})),b=new T.Mesh(new T.CylinderGeometry(.05,.05,2.3,8),fr);a.position.y=2.3;b.position.y=1.15;const tw=new T.Mesh(boxg(),std('#fff'));tw.scale.set(1,.06,2);tw.position.set(1.3,.06,.2);g.add(a,b,tw);g.rotation.z=.12;g.position.set(x,0,z);g.traverse(o=>o.castShadow=true);sc.add(g)}
 }
 if(id==='park'){
  ridge(sc,190,26,58,'#9dc4a4',2,0,TAU,3);ridge(sc,150,14,40,'#7fb57d',2.6,0,TAU,7);
  const [k,x,z,s]=P.far1,m=make(k);const y=11.1;m.position.set(x,y,z+6);m.scale.setScalar(s);m.rotation.y=.12;sc.add(m);{const b=new T.Mesh(boxg(),std('#e9dcc0'));b.scale.set(29.5,7,12.5);b.position.set(x,y-3.45,z+7);b.rotation.y=.12;sc.add(b)}const hill=new T.Mesh(new T.SphereGeometry(40,40,20),std('#86bd62'));hill.scale.set(1.5,.42,.95);hill.position.set(x,-4.4,z-8);hill.receiveShadow=true;sc.add(hill);const E=entity(k,m,{u:L*.7,o:40},{far:true});E.u=null;
  plant(30,'oak',9,40,.95,1.6,(x,z)=>!(Math.abs(x+6)<17&&z<-24));plant(16,'sycamore',9,40,1,1.7,(x,z)=>!(Math.abs(x+6)<17&&z<-24));plant(24,'bush',4,12,.7,1.2);
  grass(sc,tuft(2600*Q,2.9,11),['#7fc04f','#9bd463','#6fae48']);flowers(sc,tuft(420*Q,3,9),['#fff','#ffd23f','#ff9ec4','#b79cf0']);
  // low zoo fence behind the big animals
  const fc=std('#c98a4a');for(const u0 of[.2,.255,.265,.32,.33,.39]){}for(let u=.205*L;u<.4*L;u+=1.5){const p=W.at(u),x=p.x+p.nx*9,z=p.z+p.nz*9,b=new T.Mesh(boxg(),fc);b.scale.set(.16,1,.16);b.position.set(x,W.h(x,z)+.45,z);b.castShadow=true;sc.add(b);const q=W.at(u+1.5),x2=q.x+q.nx*9,z2=q.z+q.nz*9;for(const y of[.45,.8]){const l=new T.Mesh(boxg(),fc);l.scale.set(.08,.1,Math.hypot(x2-x,z2-z));l.position.set((x+x2)/2,(W.h(x,z)+W.h(x2,z2))/2+y,(z+z2)/2);l.lookAt(x2,W.h(x2,z2)+y,z2);sc.add(l)}}
 }
 if(id==='trail'){
  ridge(sc,195,26,64,'#a9c2ad',2.2,Math.PI*.93,TAU*1.035,2);ridge(sc,150,14,46,'#8fae80',2.8,Math.PI*.97,TAU*1.015,5);
  const oc=new T.Mesh(new T.PlaneGeometry(900,360).rotateX(-Math.PI/2),new T.MeshBasicMaterial({fog:false,map:paint(8,256,(g,a,b)=>{const q=g.createLinearGradient(0,0,0,b);q.addColorStop(0,'#8fd3e6');q.addColorStop(.18,'#3fa9cf');q.addColorStop(1,'#1f8fbe');g.fillStyle=q;g.fillRect(0,0,a,b)})}));oc.rotation.y=Math.PI;oc.position.set(0,-9,222);sc.add(oc);const gl=new T.Mesh(new T.PlaneGeometry(900,2.5).rotateX(-Math.PI/2),std('#ffffff'));gl.position.set(0,-8.9,62);sc.add(gl);
  plant(20,'oak',9,38,.9,1.5,(x,z)=>z<24);plant(46,'sage',3.9,26,.8,1.6);plant(26,'bush',4.2,26,.8,1.4);plant(24,'boulder',4,30,.5,1.6);
  grass(sc,tuft(2400*Q,2.9,12),['#b9b45c','#98ab4e','#d3c878']);flowers(sc,tuft(420*Q,3,10),['#b79cf0','#fff','#ffd23f','#ff8a1c']);
  // creek from the waterfall under the bridge
  const [a,b]=W.creek,cu=new T.CatmullRomCurve3([[a.x,a.z],[lerp(a.x,b.x,.35),lerp(a.z,b.z,.35)],[b.x,b.z],[b.x*1.5-a.x*.5,b.z*1.5-a.z*.5+3]].map(([x,z],i)=>{const n=W.near(x,z),o=i===1?0:0;return V(x,0,z)})),pp=[],ii=[],uv=[];const M=60;for(let i=0;i<=M;i++){const p=cu.getPoint(i/M),t=cu.getTangent(i/M);for(const s of[-1,1]){const x=p.x-t.z*s*.85,z=p.z+t.x*s*.85;pp.push(x,W.h(x,z)+.09,z);uv.push((s+1)/2,i/6)}if(i<M)ii.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(pp,3));cg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));cg.setIndex(ii);cg.computeVertexNormals();const ct=wt.clone();ct.needsUpdate=true;const cm=new T.Mesh(cg,std('#9fdcf0',{map:ct,roughness:.2,side:T.DoubleSide}));cm.receiveShadow=true;sc.add(cm);W.tick.push(t=>{ct.offset.y=-t*.35%1});
 }
 if(id==='topanga'){
  ridge(sc,200,34,76,'#c79a9c',2.1,0,TAU,2);ridge(sc,165,20,52,'#a98583',2.6,0,TAU,6);ridge(sc,130,8,30,'#8a7b62',3.2,0,TAU,11);
  plant(24,'oak',9,40,.9,1.6,(x,z)=>!(Math.abs(x+10)<11&&z<-20));plant(18,'pine',9,40,1.1,2,(x,z)=>!(Math.abs(x+10)<11&&z<-20));plant(34,'sage',4,24,.8,1.5);plant(26,'boulder',4.2,34,.6,2.1);plant(14,'bush',4.2,20,.8,1.3);
  grass(sc,tuft(2400*Q,2.9,12),['#c9b85a','#a5a24c','#e0cb7c']);flowers(sc,tuft(300*Q,3,10),['#ffb347','#fff','#ff8a7a','#a99cff']);
  const [x,z,s]=P.rock,m=make('eaglerock');m.position.set(x,W.h(x,z)-1.2,z);m.scale.setScalar(s);sc.add(m);entity('rock',m,{u:null,o:30},{far:true});
  const mo=new T.Mesh(new T.SphereGeometry(11,32,24),new T.MeshBasicMaterial({fog:false,map:paint(256,128,g=>{g.fillStyle='#fff6df';g.fillRect(0,0,256,128);for(let i=0;i<34;i++){g.fillStyle=i%2?'rgba(214,196,170,.55)':'rgba(236,222,196,.7)';g.beginPath();g.arc(r()*256,20+r()*88,3+r()*13,0,TAU);g.fill()}})}));mo.position.set(74,46,-118);mo.rotation.y=1;sc.add(mo);const E=entity('moon',mo,{u:null,o:30},{far:true,sky:true});E.u=null;
  // glowing camp light
  const cf=spots.find(e=>e.k==='campfire'),pl=new T.PointLight('#ff9a3c',18,11,1.8);pl.position.set(cf.x,W.h(cf.x,cf.z)+1.2,cf.z);sc.add(pl);W.tick.push(t=>{pl.intensity=16+4*Math.sin(t*9)+2*Math.sin(t*23)});
 }
 // far things are best seen from here
 for(const E of W.ents)if(E.far){let b=1e9;for(let u=0;u<L;u+=2){const p=W.at(u),d=Math.hypot(p.x-E.c.x,p.z-E.c.z);if(d<b){b=d;E.u=u}}}
 W.blocked=(ax,az,bx,bz)=>W.blocks.some(([x,z,w,d,c,s])=>{const f=(X,Z)=>[(X-x)*c-(Z-z)*s,(X-x)*s+(Z-z)*c],[x0,z0]=f(ax,az),[x1,z1]=f(bx,bz);let t0=0,t1=1;for(const[p,q,h]of[[x0,x1-x0,w],[z0,z1-z0,d]]){if(Math.abs(q)<1e-6){if(Math.abs(p)>h)return false;continue}let a=(-h-p)/q,b=(h-p)/q;if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return false}return true});
 return W;
}
// a small sunny hill for the title and the explorer picker
export function buildStage(opt){
 const sc=new T.Scene(),W={sc,tick:[],id:'stage'};sc.fog=new T.Fog('#ffe2bf',40,170);const sun=new T.DirectionalLight('#ffe6b8',3.1);sun.position.set(-7,10,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:40});sun.shadow.normalBias=.03;sc.add(sun,new T.HemisphereLight('#e7f4ff','#d8b27c',1.9));
 sc.add(skyDome(['#3f9fdc','#ffd9a8','#ffe9c4'],[-30,14,-60]));const cl=clouds(sc,9,'#fff4e4',3);W.tick.push((t,dt)=>cl.rotation.y+=dt*.006);
 ridge(sc,170,18,50,'#c9a79a',2.2,0,TAU,4);ridge(sc,120,8,28,'#a9b27c',3,0,TAU,8);
 const h=(x,z)=>-.0052*(x*x+z*z)+.12*(noise(x*.5+5,z*.5)-.5)*smooth(2,6,Math.hypot(x,z));W.h=h;const g=new T.PlaneGeometry(70,70,70,70).rotateX(-Math.PI/2),q=g.attributes.position,r=rand(12);for(let i=0;i<q.count;i++)q.setY(i,h(q.getX(i),q.getZ(i)));g.computeVertexNormals();
 const m=new T.Mesh(g,std('#fff',{map:paint(1024,1024,c=>{c.fillStyle='#a5cf6a';c.fillRect(0,0,1024,1024);for(let i=0;i<2600;i++){c.globalAlpha=.35;c.fillStyle=['#bfe080','#8dbb55','#d9e48f'][i%3];c.beginPath();c.ellipse(r()*1024,r()*1024,4+r()*22,3+r()*12,r()*3,0,TAU);c.fill()}})}));m.receiveShadow=true;sc.add(m);
 const P=(n,l)=>inst(sc,n,l.map(([x,z,s])=>[x,h(x,z)-.05,z,s]));P('palm',[[-5.6,-5,1.05],[-7.6,-8,1.3],[6.4,-6,1.15],[9.2,-9,1.4],[-11,-10,1.2]]);P('oak',[[-13,-14,1.4],[13,-15,1.6],[3,-19,1.5],[-4,-20,1.3]]);P('bush',[[-3.8,-3,.9],[4.6,-3.2,1],[-8,-3.6,1.2],[8.2,-3.4,1.1]]);P('boulder',[[5.6,-1.4,.6],[-5.2,-1,.5]]);
 const t=[];for(let i=0;i<900;i++){const a=r()*TAU,d=1.2+r()*9,x=Math.cos(a)*d,z=Math.sin(a)*d;t.push([x,h(x,z)-.02,z])}grass(sc,t.filter(p=>p[2]<1.9),['#8cc557','#a9d86c']);flowers(sc,t.filter((p,i)=>i%4===0&&p[2]<.2),['#ff8a1c','#fff','#ffd23f','#b79cf0','#ff7aa8']);
 return W}

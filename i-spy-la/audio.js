// Voices, music and little sounds.
let AC,gV,gM,gS,an,buf={},dec={},cur=null;const V={},vol={music:.5};
export const talking={v:0};
// iPhones mute web games when the ringer switch is on silent, unless the page says it is playing media
function playback(){try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(e){}
 try{const n=800,b=new Uint8Array(44+n),v=new DataView(b.buffer),t=(o,x)=>[...x].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');v.setUint32(4,36+n,true);t(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);t(36,'data');v.setUint32(40,n,true);b.fill(128,44);const a=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));a.loop=true;a.setAttribute('playsinline','');a.play().catch(()=>{})}catch(e){}}
export function audioOn(){if(AC){AC.resume();return}
 playback();AC=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});gV=AC.createGain();gM=AC.createGain();gS=AC.createGain();gM.gain.value=0;gS.gain.value=.55;gV.gain.value=1.15;an=AC.createAnalyser();an.fftSize=512;
 const lim=AC.createDynamicsCompressor();lim.threshold.value=-7;lim.ratio.value=7;gV.connect(an);an.connect(lim);gM.connect(lim);gS.connect(lim);lim.connect(AC.destination);AC.resume();setInterval(level,60)}
addEventListener('pointerdown',()=>{if(AC&&AC.state!=='running')AC.resume()},true);
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
const D=new Uint8Array(256);function level(){an.getByteTimeDomainData(D);let m=0;for(const x of D)m=Math.max(m,Math.abs(x-128));talking.v=talking.v*.4+Math.min(1,m/50)*.6}
export async function loadVoices(url){Object.assign(V,await fetch(url).then(r=>r.json()))}
const pack=k=>dec[k]||(dec[k]=fetch('audio/'+k+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&new Promise(r=>AC.decodeAudioData(b,r,()=>r(null)))).catch(()=>null).then(b=>{if(!b)delete dec[k];return buf[k]=b}));
export const loadPackAudio=k=>AC?pack(k):Promise.resolve();
export function freePack(k){delete dec[k];delete buf[k]}
export const wait=s=>new Promise(r=>setTimeout(r,s*1000));
let tok=0;
export function hush(){tok++;if(cur){try{cur.g.gain.setTargetAtTime(0,AC.currentTime,.02);cur.s.stop(AC.currentTime+.1)}catch(e){}cur=null}}
async function one(k){const v=V[k];if(!v)return;if(!AC){await wait(v[2]);return}const b=await pack(v[0]);if(!b){await wait(v[2]);return}const my=tok;return new Promise(r=>{const s=AC.createBufferSource(),g=AC.createGain(),t=AC.currentTime+.02;s.buffer=b;s.connect(g);g.connect(gV);s.start(t,v[1],v[2]+.05);cur={s,g};let d=0;const fin=()=>{if(!d){d=1;r()}};s.onended=fin;setTimeout(fin,(v[2]+.4)*1000)})}
// say('a','b',.4,'c'): voice clips and pauses in order; false if something else interrupted
export async function say(...ks){hush();const my=tok;let first=1;for(const k of ks){if(my!==tok)return false;if(typeof k==='number'){await wait(k);continue}if(!first&&typeof k==='string')await wait(.28);if(my!==tok)return false;first=0;if(typeof k==='function'){k();continue}await one(k)}return my===tok}
export const has=k=>!!V[k];
// music: a looping tune with its tail overlapping
let mu={k:null,t:0,h:0};export function setMusic(v){vol.music=v;if(AC)gM.gain.setTargetAtTime(v*.34,AC.currentTime,.4)}
export async function music(k){if(mu.k===k||!AC)return;mu.k=k;clearTimeout(mu.h);if(mu.s){mu.g.gain.setTargetAtTime(0,AC.currentTime,.35);const o=mu.s;setTimeout(()=>{try{o.stop()}catch(e){}},1600);mu.s=null}
 if(!k)return;const b=await pack('m_'+k);if(!b||mu.k!==k)return;const L=V['m_'+k]?.[2]||b.duration-2;let at=AC.currentTime+.15;gM.gain.setTargetAtTime(vol.music*.34,AC.currentTime,.4);
 const go=()=>{if(mu.k!==k)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.connect(g);g.connect(gM);s.start(at);mu.s=s;mu.g=g;at+=L;mu.h=setTimeout(go,(at-AC.currentTime-1.2)*1000)};go()}
// ---- small sounds made on the spot
let NB;const noiseB=()=>{if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NB};
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)};
const osc=(f,t,d,p,type='sine',f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.008,p,d);o.connect(g);g.connect(gS);o.start(t);o.stop(t+d+.1)};
const hiss=(t,d,p,f,q=1,type='bandpass')=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB();b.type=type;b.frequency.value=f;b.Q.value=q;env(g,t,.003,p,d);s.connect(b);b.connect(g);g.connect(gS);s.start(t,Math.random()*.5);s.stop(t+d+.1)};
export const sfx={
 shutter(){const t=AC.currentTime;hiss(t,.05,.9,3800,.8);hiss(t+.09,.07,.8,2400,.8);osc(170,t,.05,.4,'square');osc(120,t+.09,.06,.3,'square')},
 good(){const t=AC.currentTime;[784,988,1175,1568].forEach((f,i)=>{osc(f,t+i*.08,.5,.28);osc(f*2,t+i*.08,.25,.08,'triangle')})},
 pop(i=0){const t=AC.currentTime,f=440*2**([0,2,4,5,7,9,11,12,14,16][i%10]/12);osc(f,t,.35,.4);osc(f*2.01,t,.18,.13,'triangle')},
 soft(){const t=AC.currentTime;osc(420,t,.18,.25,'sine',330);osc(330,t+.14,.24,.22,'sine',262)},
 tap(){const t=AC.currentTime;osc(620,t,.09,.3,'sine',880)},
 step(s){const t=AC.currentTime;hiss(t,.07,s?.13:.17,s?1500:850,.7)},
 flutter(){const t=AC.currentTime;for(let i=0;i<5;i++){osc(1400+i*260,t+i*.045,.16,.07,'triangle')}},
 bark(big){const t=AC.currentTime,f=big?330:430;for(const d of[0,.2]){const o=AC.createOscillator(),g=AC.createGain(),b=AC.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*1.1,t+d);o.frequency.linearRampToValueAtTime(f*1.75,t+d+.035);o.frequency.exponentialRampToValueAtTime(f*.75,t+d+.13);b.type='bandpass';b.Q.value=1.6;b.frequency.setValueAtTime(700,t+d);b.frequency.linearRampToValueAtTime(1500,t+d+.04);b.frequency.linearRampToValueAtTime(600,t+d+.13);env(g,t+d,.012,1.1,.13);o.connect(b);b.connect(g);g.connect(gS);o.start(t+d);o.stop(t+d+.2);hiss(t+d,.09,.3,1300,.8)}},
 bird(){const t=AC.currentTime,b=2400+Math.random()*1600,n=2+Math.random()*3|0;for(let i=0;i<n;i++)osc(b*(1+.12*(i%2)),t+i*.13,.09,.035,'sine',b*(1.25-.3*(i%2)))},
 whoosh(){hiss(AC.currentTime,.5,.35,700,.6)}
};
for(const k in sfx){const f=sfx[k];sfx[k]=(...a)=>{if(AC&&AC.state==='running')f(...a)}}
export const isOn=()=>!!AC;

// Loads the sculpted models (positions, normals, colours packed in one file) and hands out copies.
import * as THREE from './lib/three.module.min.js';
const G={},PIV={};
const lin=new Uint16Array(256);for(let i=0;i<256;i++){const c=i/255;lin[i]=Math.round(65535*(c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)))}
export const clay=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0});
export async function loadPack(url,onp){
 const [idx,buf]=await Promise.all([fetch(url+'.json').then(r=>r.json()),fetch(url+'.bin').then(r=>r.arrayBuffer())]);
 for(const n in idx)G[n]=[idx[n],buf];
 onp&&onp();
}
function geo(e,buf){
 const g=new THREE.BufferGeometry(),q=new Uint16Array(buf,e.o[0],e.v*3),p=new Float32Array(e.v*3),k=e.s/65535;
 for(let i=0;i<p.length;i++)p[i]=q[i]*k+e.lo[i%3];
 const c8=new Uint8Array(buf,e.o[2],e.v*4),c=new Uint16Array(e.v*4);for(let i=0;i<c.length;i++)c[i]=(i&3)===3?65535:lin[c8[i]];
 g.setAttribute('position',new THREE.BufferAttribute(p,3));
 g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(buf,e.o[1],e.v*4),4,true));
 g.setAttribute('color',new THREE.BufferAttribute(c,4,true));
 g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf,e.o[3],e.t*3),1));g.computeBoundingBox();g.computeBoundingSphere();return g;
}
export const has=n=>!!G[n];
export function geos(n){if(!PIV[n]){const [e,b]=G[n];PIV[n]={};for(const k in e)PIV[n][k]={g:geo(e[k],b),p:e[k].p,up:e[k].up}}return PIV[n]}
// a posable copy: result.parts.head etc.
export function make(n,mat=clay){
 const P=geos(n),root=new THREE.Group();root.name=n;root.parts={};
 for(const k in P){const m=new THREE.Mesh(P[k].g,mat);m.castShadow=true;m.receiveShadow=true;m.rotation.order='YXZ';root.parts[k]=m}
 for(const k in P){const u=P[k].up&&root.parts[P[k].up],m=root.parts[k];m.position.fromArray(P[k].p);
  if(u){const q=P[P[k].up].p;m.position.x-=q[0];m.position.y-=q[1];m.position.z-=q[2];u.add(m)}else root.add(m)}
 return root;
}

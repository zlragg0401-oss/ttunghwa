// renderer, loading, materials, tweens, particles, sound
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {S} from './data.js';
export {THREE};
export const B=(x,y,z)=>new THREE.Vector3(x,z,-y);            // modelling space (z up, street = +y) -> scene space
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,R=Math.random,rr=(a,b)=>a+(b-a)*R();
export const E={canvas:null,ren:null,scene:new THREE.Scene(),cam:new THREE.PerspectiveCamera(58,1,.03,90),M:{},P:{},t:0,wall:0,speed:1,LK:{value:2.55},touch:matchMedia('(pointer:coarse)').matches};
// ---------------- set up ----------------
export const PAL=new THREE.Color('#2b3a70');
export const fovOf=a=>a<.8?74:a<1.15?66:a<1.45?60:56,offOf=a=>innerHeight<=520&&a>=1?.10:a<.8?.04:.06;
export function redo(){const a=E.w/E.h;E.cam.fov=fovOf(a);E.cam.setViewOffset(E.w,E.h,0,Math.round(E.h*offOf(a)),E.w,E.h);E.cam.updateProjectionMatrix()}
export function init(canvas){
 E.canvas=canvas;const r=E.ren=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
 r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 E.scene.background=PAL;E.scene.add(E.cam);
 const d=E.sun=new THREE.DirectionalLight('#fff0d8',1.9);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=-1.15;c.right=1.15;c.top=.95;c.bottom=-.95;c.near=.4;c.far=4;d.shadow.bias=-.0006;d.shadow.normalBias=.004;d.shadow.radius=5;
 E.scene.add(d,d.target);
 const f=E.front=new THREE.DirectionalLight('#ffd9a8',.9);f.position.set(0,2.4,.6);f.target.position.set(0,1.1,-2.2);E.scene.add(f,f.target);
 addEventListener('resize',resize);resize()}
export function sunAt(x,z){E.sun.position.set(x+.35,3.2,z+(z<0?.55:-.55));E.sun.target.position.set(x,.95,z)}
export function pixel(){const q=S.gfx||0;return Math.min(devicePixelRatio||1,[E.soft_?1.25:E.touch?1.5:1.75,2,1][q])*(q===2?.8:1)}
export function resize(){const w=innerWidth,h=innerHeight;E.ren.setPixelRatio(pixel());E.ren.setSize(w,h,false);E.cam.aspect=w/h;E.w=w;E.h=h;
 redo();dispatchEvent(new Event('cam'))}
// ---------------- loading ----------------
const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);
export async function glb(url){const j=await(await fetch(url)).json();const s=atob(j.b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);await MeshoptDecoder.ready;return new Promise((ok,no)=>L.parse(a.buffer,'',ok,no))}
// through a blob, so that canvas and WebGL may read the pixels inside the sandboxed frame
export const img=async u=>{const b=URL.createObjectURL(await(await fetch(u)).blob());return new Promise((ok,no)=>{const i=new Image;i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(b),5000)};i.onerror=no;i.src=b})};
export async function tex(u,srgb=true){const t=new THREE.Texture(await img(u));t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.needsUpdate=true;t.anisotropy=4;return t}
export async function env(u){ // sqrt-coded picture -> float equirect -> filtered reflections
 const i=await img(u),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data,f=new Float32Array(d.length);
 for(let k=0;k<d.length;k+=4){for(let j=0;j<3;j++){const v=d[k+j]/255;f[k+j]=v*v*8}f[k+3]=1}
 // picture rows run top to bottom, textures bottom to top
 const w=c.width*4,h=c.height,q=new Float32Array(f.length);for(let y=0;y<h;y++)q.set(f.subarray(y*w,(y+1)*w),(h-1-y)*w);
 const t=new THREE.DataTexture(q,c.width,h,THREE.RGBAFormat,THREE.FloatType);t.mapping=THREE.EquirectangularReflectionMapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;
 const p=new THREE.PMREMGenerator(E.ren);E.scene.environment=p.fromEquirectangular(t).texture;p.dispose();t.dispose()}
// light baked beforehand: map (big things) or vertex colours (small things). No live lights, reflections only.
export function baked(m,lm){
 m.envMapIntensity=.75;if(lm){m.lightMap=lm;lm.channel=1;m.lightMapIntensity=1}else m.vertexColors=true;
 m.onBeforeCompile=s=>{let f=s.fragmentShader;
  f=f.replace('#include <color_fragment>','').replace('#include <lights_fragment_begin>','#undef RE_Direct\n#include <lights_fragment_begin>')
   .replace('#include <lights_fragment_maps>',(lm?THREE.ShaderChunk.lights_fragment_maps.replace('lightMapTexel.rgb * lightMapIntensity','lightMapTexel.rgb*lightMapTexel.rgb*8.*LK'):'irradiance+=vColor.rgb*vColor.rgb*8.*LK;\n'+THREE.ShaderChunk.lights_fragment_maps)
    .replace('iblIrradiance += getIBLIrradiance( geometryNormal );','')+'\n#ifdef USE_ENVMAP\nradiance*=clamp(dot(irradiance,vec3(.33))*.55,.15,1.);\n#endif')
   .replace('void main() {','uniform float LK;\nvoid main() {');s.uniforms.LK=E.LK;s.fragmentShader=f};
 m.customProgramCacheKey=()=>lm?'lm':'lv';return m}
// ---------------- drawn textures ----------------
export function canvasTex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep)}return t}
export const clone=(k,m)=>{const s=E.P[k];if(!s)throw Error('no part '+k);const o=s.clone(true);if(m)o.traverse(x=>{if(x.isMesh)x.material=m});return o};
export const geo=k=>{let g;E.P[k].traverse(o=>{if(o.isMesh&&!g)g=o.geometry});return g};
const BX={};
export function hitbox(w,h,d,pos,data){const m=new THREE.Mesh(BX[[w,h,d]]||=new THREE.BoxGeometry(w,h,d),E.M.hit);m.position.copy(pos);m.userData=data;return m}
export function shadows(o,c=true){o.traverse(x=>{if(x.isMesh)x.castShadow=c});return o}
// ---------------- time ----------------
const T=[];
export const ease={io:t=>t<.5?2*t*t:1-(2-2*t)**2/2,o:t=>1-(1-t)**3,i:t=>t*t,lin:t=>t,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2,sin:t=>Math.sin(t*Math.PI)};
export function tw(d,fn,e='io'){return new Promise(ok=>{T.push({t:0,d,fn,e:ease[e],ok})})}
export const wait=d=>tw(d,()=>{});
export function tick(dt){for(let i=T.length-1;i>=0;i--){const w=T[i];w.t+=dt;const k=clamp(w.t/w.d);w.fn(w.e(k),k);if(k>=1){T.splice(i,1);w.ok()}}}
// let everything that is still moving finish at once, silently (before a new day or going back to the title)
export async function settle(){E.mute=1;for(let i=0;i<60&&T.length;i++){tick(9);for(let j=0;j<6;j++)await 0}T.length=0;E.mute=0}
export const arc=(o,to,d=.45,h=.18,spin=0)=>{const a=o.position.clone(),r=o.rotation.y;return tw(d,(e,k)=>{o.position.lerpVectors(a,to,e);o.position.y+=Math.sin(k*Math.PI)*h;if(spin)o.rotation.y=r+spin*e})};
// ---------------- shapes and pictures go to the graphics chip a little at a time, before anybody has to look at them ----------------
const WQ=[];let WS,WC,WT,WM;
export const warm=(...l)=>{WQ.push(...l)},warmLeft=()=>WQ.length;
export function warmStep(){const t=performance.now();for(let i=0;i<3&&WQ.length&&performance.now()-t<1.5;i++)warmOne(WQ.shift())}
function warmOne(o){if(o.gone)return;if(o.isTexture){E.ren.initTexture(o);return}
 if(!WS){WS=new THREE.Scene();WC=new THREE.Camera();WT=new THREE.WebGLRenderTarget(1,1);WM=new THREE.Mesh(o,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));WM.frustumCulled=false;WM.scale.setScalar(0);WS.add(WM)}
 if(!o.attributes?.position)return;WM.geometry=o;const r=E.ren,t=r.getRenderTarget();r.setRenderTarget(WT);r.render(WS,WC);r.setRenderTarget(t)}
// ---------------- sprites: steam, sparkle, drops, snow use one pool each ----------------
class Pool{constructor(n,map,blend,order=5){this.n=n;this.i=0;const g=this.g=new THREE.BufferGeometry();this.p=new Float32Array(n*3).fill(-99);this.c=new Float32Array(n*4);this.s=new Float32Array(n);
  g.setAttribute('position',new THREE.BufferAttribute(this.p,3));g.setAttribute('col',new THREE.BufferAttribute(this.c,4));g.setAttribute('size',new THREE.BufferAttribute(this.s,1));this.q=Array.from({length:n},()=>({l:0}));
  this.m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{map:{value:map},h:{value:800}},transparent:true,depthWrite:false,blending:blend,vertexShader:'attribute vec4 col;attribute float size;varying vec4 c;uniform float h;void main(){c=col;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=size*h*projectionMatrix[1][1]*.5/-m.z;}',fragmentShader:'uniform sampler2D map;varying vec4 c;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(c.rgb,c.a*t.a);if(gl_FragColor.a<.004)discard;\n#include <colorspace_fragment>\n}'}));
  this.m.frustumCulled=false;this.m.renderOrder=order;E.scene.add(this.m)}
 add(o){const q=this.q[this.i=(this.i+1)%this.n];Object.assign(q,{vx:0,vy:0,vz:0,g:0,s0:.05,s1:.05,a:1,r:1,gr:1,b:1,l:1,t:0},o)}
 up(dt){this.m.material.uniforms.h.value=E.h*E.ren.getPixelRatio();for(let i=0;i<this.n;i++){const q=this.q[i];if(q.l<=0){if(this.c[i*4+3]){this.c[i*4+3]=0;this.p[i*3+1]=-99}continue}q.t+=dt;const k=q.t/q.l;if(k>=1){q.l=0;continue}q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;this.p[i*3]=q.x;this.p[i*3+1]=q.y;this.p[i*3+2]=q.z;this.s[i]=lerp(q.s0,q.s1,k);this.c[i*4]=q.r;this.c[i*4+1]=q.gr;this.c[i*4+2]=q.b;this.c[i*4+3]=q.a*(k<.2?k/.2:1-(k-.2)/.8)}
  for(const k of['position','col','size'])this.g.attributes[k].needsUpdate=true}}
export const FX={};
export function initFX(){const soft=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});E.soft=soft;
 const star=canvasTex(64,64,g=>{g.translate(32,32);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?7:31,a=i*Math.PI/4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()});
 const disc=canvasTex(32,32,g=>{g.fillStyle='#fff';g.beginPath();g.arc(16,16,13,0,7);g.fill()});
 FX.steam=new Pool(110,soft,THREE.NormalBlending,8);FX.spark=new Pool(70,star,THREE.AdditiveBlending,9);FX.drop=new Pool(120,disc,THREE.NormalBlending,7);
 E.M.hit=new THREE.MeshBasicMaterial({visible:false})}
export const steam=(p,s=.12,a=.16)=>FX.steam.add({x:p.x+rr(-.03,.03),y:p.y,z:p.z+rr(-.03,.03),vy:rr(.10,.2),vx:rr(-.02,.02),s0:s*.5,s1:s*2,a,l:rr(1.2,2)});
export const spark=(p,n=10,c=[1,.85,.4])=>{for(let i=0;i<n;i++)FX.spark.add({x:p.x,y:p.y,z:p.z,vx:rr(-.35,.35),vy:rr(.1,.6),vz:rr(-.25,.25),g:.9,s0:rr(.03,.06),s1:.005,r:c[0],gr:c[1],b:c[2],l:rr(.4,.8)})};
export const drops=(p,n,c,v=.5,s=.012)=>{for(let i=0;i<n;i++)FX.drop.add({x:p.x+rr(-.01,.01),y:p.y,z:p.z+rr(-.01,.01),vx:rr(-v,v)*.5,vy:rr(.2,1)*v,vz:rr(-v,v)*.5,g:3,s0:s*rr(.6,1.2),s1:s*.4,r:c[0],gr:c[1],b:c[2],a:.95,l:rr(.25,.5)})};
// timing ring that hangs over food
const ringG=new THREE.PlaneGeometry(1,1);
export class Ring{constructor(par,p,s=.075){const m=this.m=new THREE.Mesh(ringG,new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{p:{value:0},c:{value:new THREE.Color('#fff')},pulse:{value:0}},
  vertexShader:'varying vec2 u;uniform float pulse;void main(){u=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz)*(1.+pulse);m.xy+=position.xy*s;gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying vec2 u;uniform float p;uniform vec3 c;void main(){float r=length(u);float a=fract(atan(u.x,u.y)/6.28318+1.);float w=fwidth(r)*1.2;float disc=1.-smoothstep(.97-w,.97,r);float ring=smoothstep(.56-w,.56,r)*(1.-smoothstep(.84-w,.84,r));vec3 k=mix(vec3(.16,.13,.12),vec3(.93,.9,.84),0.);vec3 col=mix(vec3(.13,.10,.10),mix(vec3(.38,.34,.33),c,step(a,p)),ring);float core=1.-smoothstep(.34-w,.34,r);col=mix(col,c,core);gl_FragColor=vec4(col,disc*.94);\n#include <colorspace_fragment>\n}'}));m.position.copy(p);m.scale.setScalar(s);m.renderOrder=20;m.visible=false;par.add(m)}
 set(p,c,pulse=0){this.m.visible=p!=null;if(p==null)return;const u=this.m.material.uniforms;u.p.value=p;u.c.value.set(c);u.pulse.value=pulse}}
// ---------------- sound ----------------
const SN=['bgm','sizzle','simmer','broth','dropoil','chop','plop','scoop','coin','kaching','doorbell','rustle','pour','clank','trash','tap','dip','sad','nope','star','perfect','combo','dlv'],BUF={},LP={};let AC,SG,BG,on=false;
export async function sounds(){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}SG=AC.createGain();SG.connect(AC.destination);BG=AC.createGain();BG.gain.value=0;BG.connect(AC.destination);
 await Promise.all(SN.map(async k=>{try{BUF[k]=await AC.decodeAudioData(await(await fetch('snd/'+k+'.mp3')).arrayBuffer())}catch(e){}}));vol();if(AC.state==='running')bgm()}
export function unlock(){if(AC&&AC.state!=='running')AC.resume().then(bgm).catch(()=>{});else bgm()}
let TS=null,TK='';function bgm(){if(on||!BUF.bgm||!AC||AC.state!=='running')return;on=true;tune(S.tune&&S.pr[8]?'sera':'bgm')}
// the song that is playing; the second one is only fetched once it is needed
export async function tune(k){if(!AC)return;if(k!=='bgm'&&!BUF[k])try{BUF[k]=await AC.decodeAudioData(await(await fetch('snd/'+k+'.mp3')).arrayBuffer())}catch(e){k='bgm'}if(TK===k||!BUF[k]||!on)return;TK=k;const o=TS,g=AC.createGain(),s=AC.createBufferSource(),t=AC.currentTime;if(o){o.g.gain.setTargetAtTime(0,t,.35);o.s.stop(t+2)}g.gain.value=0;g.gain.setTargetAtTime(1,t+(o?.6:0),.3);s.buffer=BUF[k];s.loop=true;s.connect(g).connect(BG);s.start(t+(o?.6:0));TS={s,g};vol()}
// the song runs a little faster while the shop is on fire
let BT=1;export function beat(r){BT=r;if(TS&&AC)TS.s.playbackRate.setTargetAtTime(r,AC.currentTime,.12)}
export function vol(){if(!AC)return;SG.gain.setTargetAtTime(S.snd.s?1:0,AC.currentTime,.05);BG.gain.setTargetAtTime(S.snd.m?.26:0,AC.currentTime,.3)}
export function snd(k,v=1,r=1){if(E.mute)return;if(!AC||AC.state!=='running'||!BUF[k]||!S.snd.s)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=BUF[k];s.playbackRate.value=r*rr(.95,1.05);g.gain.value=v;s.connect(g).connect(SG);s.start(0,lead(BUF[k]))}
// mp3 files open with a few hundredths of a second of silence: start after it, so a tap is heard when it happens
const lead=b=>b.lead??=(()=>{const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate*.06|0);let i=0;while(i<n&&Math.abs(d[i])<.012)i++;return i>=n?0:Math.max(0,i/b.sampleRate-.002)})();
export function loop(k,v){if(!AC||!BUF[k]||AC.state!=='running')return;let l=LP[k];if(!l){if(v<=0)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=BUF[k];s.loop=true;g.gain.value=0;s.connect(g).connect(SG);s.start();l=LP[k]={g,v:0}}if(Math.abs(l.v-v)>.02){l.v=v;l.g.gain.setTargetAtTime(v,AC.currentTime,.15)}}
export function hush(b){if(!AC)return;if(b&&AC.state==='running')AC.suspend();else if(!b&&AC.state==='suspended'&&on)AC.resume()}

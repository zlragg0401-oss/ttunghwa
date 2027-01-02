// the new customers: one sculpted figure each, folds in a normal map, a skeleton that bends at knees and elbows.
// They answer to the same names as Person in people.js (walk, sit, eat, hold, carry, wave, cheer, setMood ...).
import {THREE,E,V,img,clamp,lerp,R,rr,warm} from './engine.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const FILE={'수진 씨':['sujin',1.40],'하린이':['harin',1.02],'박 할아버지':['park',1.36],'준호 씨':['junho',1.38],'유나 씨':['yuna',1.43],'소희 씨':['sohee',1.40],'영철 아저씨':['yeong',1.36],'지은 씨':['jieun',1.44],'세라 씨':['sera',1.37],'태호 씨':['taeho',1.41],'마르코 씨':['marco',1.35],'건우 순경':['geonu',1.39],'덕수 아저씨':['deoksu',1.45],'보람 씨':['boram',1.40],'김 사장님':['kim',1.41],'미숙 이모':['misuk',1.36],'순자 할머니':['sunja',1.27],'옥분 할머니':['okbun',1.25],'민준이':['minjun',1.37],'다은이':['daeun',1.36],'도윤이':['doyun',1.01],'시우':['siu',1.03],'알바':['alba',1.40],'최 과장':['choi',1.38],'박 대리':['bakd',1.41],'막내 하늘 씨':['haneul',1.37]},DATA={};
// clothes for the time of year: a file of its own (v_name1 spring, 2 summer, 3 autumn), or the winter one with other colours
const OWN={1:'sujin sohee yuna junho park harin yeong taeho jieun',2:'sujin yuna sohee jieun sera daeun misuk sunja harin doyun junho minjun taeho marco yeong kim park',3:'sujin yuna sohee junho park harin yeong taeho jieun'};
const TINT={misuk:{1:[['#c95a80','#ee9db6'],['#6fa274','#9cc48f']],3:[['#c95a80','#a8563f'],['#6fa274','#8a7a4c']]},sunja:{1:[['#95609b','#c79ad0']],3:[['#95609b','#8c4a4e']]},kim:{1:[['#6f8159','#a3b57c'],['#5c6c49','#869a62']],3:[['#6f8159','#86663f'],['#5c6c49','#6b4f30']]},marco:{1:[['#5aa089','#8ecbb0']],3:[['#5aa089','#77854e']]},doyun:{1:[['#3f74b8','#6fa9d8'],['#2a3f73','#4a78ae']],3:[['#3f74b8','#7c4a34'],['#2a3f73','#4f2f24']]},sera:{1:[['#474857','#a78fc0']],3:[['#474857','#7a3a44']]}};
const OWNS=Object.fromEntries(Object.entries(OWN).map(([k,v])=>[k,new Set(v.split(' '))])),fileOf=(f,sn)=>sn&&OWNS[sn].has(f)?f+sn:f;
export const guestFor=(d,sn)=>DATA[d.n+sn]||DATA[d.n+NOW];let NOW=0,WANT=0;
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
// small screens get a smaller fold picture; the title waits for the first few guests only, the others follow while it is showing
const SMALL=Math.min(screen.width,screen.height)<600;
// only the clothes of the season that is on are fetched; the others wait until their season comes
// first: the people the title scene is about to show; nobody may stand there as the old doll with the big head
export async function loadGuests(sn=0,all,first=[]){await MeshoptDecoder.ready;const L=Object.entries(FILE).filter(([n])=>!DATA[n+sn]).sort((a,b)=>first.includes(b[0])-first.includes(a[0])),K=Math.max(6,L.filter(([n])=>first.includes(n)).length),go=q=>Promise.all(q.map(e=>load(e,sn)));window.__guests=0;WANT=sn;if(!Object.keys(DATA).length)NOW=sn;
 await go(L.slice(0,K));const rest=REST=(async()=>{for(let i=K;i<L.length;i+=4)await go(L.slice(i,i+4));WANT===sn&&(window.__guests=22)})();if(all)await rest;else rest.then(0)}
// the season turns: everybody changes before the curtain opens, then last season's clothes leave the memory
export async function dressGuests(sn){if(sn===NOW&&WANT===sn)return;WANT=sn;await Promise.race([loadGuests(sn,1),new Promise(r=>setTimeout(r,20000))]);const o=NOW;NOW=sn;if(o!==sn)for(const n in FILE){const D=DATA[n+o];if(!D||!DATA[n+sn])continue;delete DATA[n+o];for(const g of[...Object.values(D.G),...Object.values(D.F)]){g.gone=1;g.dispose()}D.A.normalMap&&(D.A.normalMap.gone=1);D.A.normalMap?.dispose();D.A.dispose()}}
// the day before, the next clothes are fetched quietly into the browser's store
export function peekGuests(sn){if(PEEK===sn)return;PEEK=sn;(async()=>{for(const[f]of Object.values(FILE)){const k=fileOf(f,sn);for(const e of['json','webp'])try{await(await fetch(`a/v_${k}.${e}`)).blob()}catch{}}})()}
let PEEK=-1,REST=null;
// wait until these people (or everybody) are there, but never for ever on a poor line
export const guestsReady=(names,sn,ms=15000)=>!names||names.some(n=>!DATA[n+sn]&&!DATA[n+NOW])?Promise.race([REST||0,new Promise(r=>{const t0=performance.now(),f=()=>names?.every(n=>DATA[n+sn]||DATA[n+NOW])||performance.now()-t0>ms?r():setTimeout(f,80);f()})]):Promise.resolve();
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function tint(a,v,T){const L=T.map(([p,q])=>[hx(p),hx(q)]);for(let i=0;i<v*4;i+=4)for(const[p,q]of L){const k=(a[i]+a[i+1]+a[i+2])/(p[0]+p[1]+p[2]);if((k>.45&&k<.66||k>.93&&k<1.06)&&Math.abs(a[i]-p[0]*k)<4&&Math.abs(a[i+1]-p[1]*k)<4&&Math.abs(a[i+2]-p[2]*k)<4){for(let j=0;j<3;j++)a[i+j]=Math.min(255,q[j]*k);break}}}
// a breath between two pieces of work, so that no picture on the screen has to wait for all of it
const breath=()=>new Promise(r=>setTimeout(r));
async function load([n,[f0,h]],sn){try{const f=fileOf(f0,sn),T=f===f0&&sn&&TINT[f0]?.[sn];
 const[J,n0]=await Promise.all([fetch(`a/v_${f}.json`).then(r=>r.json()),img(`a/v_${f}.webp`)]);let nm=n0;if(SMALL){nm=document.createElement('canvas');nm.width=nm.height=512;nm.getContext('2d').drawImage(n0,0,0,512,512)}const t=new THREE.Texture(nm);t.anisotropy=4;t.needsUpdate=true;
 const D={G:{},F:{},j:J.j,eye:J.eye,h,A:material(t),B:MB||=material(null)};let top=0;
 for(const k in J.m){await breath();const m=J.m[k],g=new THREE.BufferGeometry(),vb=(s,w,C)=>{const a=new Uint8Array(m.v*w);MeshoptDecoder.decodeVertexBuffer(a,m.v,w,b64(s));return new C(a.buffer)};
  const q=vb(m.p,8,Int16Array),P=new Float32Array(m.v*3);for(let i=0;i<m.v;i++)for(let j=0;j<3;j++)P[i*3+j]=q[i*4+j]/32767*m.q;g.setAttribute('position',new THREE.BufferAttribute(P,3));
  const N=vb(m.n,8,Int16Array),mt=new Uint8Array(m.v);for(let i=0;i<m.v;i++)mt[i]=N[i*4+3];const nb=new THREE.InterleavedBuffer(N,4);g.setAttribute('normal',new THREE.InterleavedBufferAttribute(nb,3,0,true));g.setAttribute('mt',new THREE.BufferAttribute(mt,1));
  const ca=vb(m.c,4,Uint8Array);if(T&&(k==='cloth'||k==='base'))tint(ca,m.v,T);const cb=new THREE.InterleavedBuffer(ca,4);g.setAttribute('color',new THREE.InterleavedBufferAttribute(cb,3,0,true));g.setAttribute('ao',new THREE.InterleavedBufferAttribute(cb,1,3,true));
  const u=vb(m.u,4,Uint16Array),U=new Float32Array(m.v*2);for(let i=0;i<m.v*2;i++)U[i]=u[i]/65535*m.us[2+i%2]+m.us[i%2];g.setAttribute('uv',new THREE.BufferAttribute(U,2));
  g.setAttribute('skinIndex',new THREE.BufferAttribute(vb(m.si,4,Uint8Array),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(vb(m.sw,4,Uint8Array),4,true));
  const ib=(t,s)=>{const a=new Uint8Array(t*4);MeshoptDecoder.decodeIndexBuffer(a,t,4,b64(s));const x=new Uint32Array(a.buffer);return new THREE.BufferAttribute(m.v<65536?Uint16Array.from(x):x,1)};g.setIndex(ib(m.t,m.i));
  if(k.startsWith('eye')){const e=J.eye[k==='eyeL'?0:1][0];g.translate(-e[0],-e[1],-e[2]);g.deleteAttribute('color')}
  if(k==='base')for(let i=1;i<P.length;i+=3)top=Math.max(top,P[i]);D.G[k]=g;const f=D.F[k]=new THREE.BufferGeometry();for(const a in g.attributes)f.setAttribute(a,g.attributes[a]);f.setIndex(m.i2?ib(m.t2,m.i2):g.index)}
 D.k=h/top;D.pose=poser(J.j);D.ball=new THREE.Sphere(V(0,top*.52,0),top*.85);if(sn===WANT){DATA[n+sn]=D;warm(t,...Object.values(D.G),...Object.values(D.F).filter(f=>f.index!==D.G.base?.index))}}catch(e){console.warn('guest',n,e)}}
// ---------------- look ----------------
export const GL={grade:{value:new THREE.Vector4(.93,.765,.69,1.06)}};let MB,EY;
function material(nm){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,envMapIntensity:.85});if(nm)m.normalMap=nm;
 m.onBeforeCompile=q=>{q.uniforms.GRADE=GL.grade;
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float mt;attribute float ao;varying vec2 vSt;varying float vMt;varying float vAo;').replace('#include <color_vertex>','vColor.rgb=mix(color/12.92,pow((color+.055)/1.055,vec3(2.4)),step(.04045,color));').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=mt;vAo=ao;vSt=uv;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 GRADE;varying vec2 vSt;varying float vMt;varying float vAo;')
 .replace('#include <color_fragment>',`#include <color_fragment>
int sf=int(vMt+.5);float hk=1.-smoothstep(.10,.45,fwidth(vSt.x)*6.);
float ao1=mix(1.,vAo,sf==0?.62:.95);vec3 aoC=sf==0?pow(vec3(ao1),vec3(.9,1.02,1.05)):vec3(ao1);diffuseColor.rgb*=mix(aoC,vec3(1.),.18);`)
 .replace('#include <roughnessmap_fragment>',`float roughnessFactor=sf==0?.50:sf==1?.43:sf==2?.95:sf==3?.90:sf==4?.80:sf==5?.62:.25;`)
 .replace('#include <metalnessmap_fragment>',`float metalnessFactor=sf==6?.9:0.;`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(sf==1){float x=vSt.x*6.2832,g=(sin(x*5.+vSt.y*1.5)*.55+sin(x*11.+2.+vSt.y*2.)*.30);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec2 tx=dFdx(vSt),ty=dFdy(vSt);vec3 T1=sx*ty.y-sy*tx.y;float l=length(T1);if(l>1e-12){T1=normalize(T1-normal*dot(T1,normal))*sign(tx.x*ty.y-tx.y*ty.x+1e-20);normal=normalize(normal+T1*g*.13*hk);}}`)
 .replace('#include <opaque_fragment>',`{float nv=1.-saturate(dot(normal,normalize(vViewPosition)));float e=nv*nv;
if(sf==0){outgoingLight+=diffuseColor.rgb*vec3(.06,.022,.012)*(.35+e*.5)*vAo;}else if(sf==2||sf==3)outgoingLight+=diffuseColor.rgb*e*.22*vAo;else if(sf==4||sf==5)outgoingLight+=diffuseColor.rgb*e*.35;}
{float y=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(vec3(y),outgoingLight,GRADE.w)*GRADE.rgb;}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'guest'+(nm?1:0);return m}
// ---------------- arms are posed by where they point: x out from the body, y up, z to the front ----------------
function poser(j){const pt=n=>V(...j[j.findIndex(a=>a[0]===n)][1]),S0=pt('armL'),E0=pt('foreL'),W0=pt('handL'),D1=E0.clone().sub(S0).normalize(),D2=W0.clone().sub(E0).normalize(),I=new THREE.Quaternion();
 const fr=(f,n)=>{const z=f.clone().normalize(),x=n.clone().addScaledVector(z,-n.dot(z)).normalize(),y=z.clone().cross(x);return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))},H0=fr(D2,V(-1,0,0)).invert(),Q=(a,b)=>new THREE.Quaternion().setFromUnitVectors(a,b);
 const arm=(b,k,[U,F,H,N])=>{U=U.clone().normalize();F=F.clone().normalize();const a=Q(D1,U),f0=Q(D2.clone().applyQuaternion(a),F).multiply(a),f=f0.clone(),h=fr(H,N).multiply(H0),r=f.clone().invert().multiply(h),d=r.x*D2.x+r.y*D2.y+r.z*D2.z;
  let g=2*Math.atan2(d,r.w);if(g>Math.PI)g-=2*Math.PI;if(g<-Math.PI)g+=2*Math.PI;f.multiply(new THREE.Quaternion().setFromAxisAngle(D2,g*.5));const ai=a.clone().invert(),q={arm:a,fore:ai.clone().multiply(f),elb:I.clone().slerp(ai.clone().multiply(f0),.5),hand:f.clone().invert().multiply(h)};
  for(const n in q){const o=b[n+k].quaternion.copy(q[n]);if(k==='R'){o.y*=-1;o.z*=-1}}};
 const turn=(a,k)=>V(a.x,a.y*Math.cos(k)+a.z*Math.sin(k),a.z*Math.cos(k)-a.y*Math.sin(k));
 return{arm,rest:(a,o,q)=>[turn(D1,a).add(V(o,0,0)),turn(D2,a+q).add(V(o,0,0)),turn(V(.05+o,-1,.10),a+q*.8),V(-1,0,-.12)]}}
const HOLD=[V(.22,-.85,.42),V(.10,-.22,1),V(.05,-.42,1),V(-1,.05,0)],BOX=[V(.10,-.86,.40),V(-.10,.08,1),V(-.10,.12,1),V(-1,.1,-.1)],LAP=[V(.30,-.86,.42),V(-.42,-.20,.92),V(-.5,-.30,.9),V(-.25,-1,-.1)],EAT=[V(.42,-.62,.70),V(-.52,.92,.42),V(-.75,.62,.10),V(-.35,.1,-1)];
const mix=(a,b,k)=>k<=0?a:a.map((v,i)=>v.clone().normalize().lerp(b[i].clone().normalize(),k)),SM=k=>k*k*(3-2*k);
let BLOB;
export class Guest{
 constructor(d,D,nd,far){const GE=far?D.F:D.G;this.d=d;this.nd=nd;this.s=nd.s*1.06;this.D=D;const o=this.o=new THREE.Group();o.scale.setScalar(this.s);this.up=new THREE.Group();const m=this.m=new THREE.Group();this.kk=D.k/this.s;this.kid=FILE[d.n]?.[1]<1.1;this.bend={'순자 할머니':.15,'옥분 할머니':.17,'박 할아버지':.08}[d.n]||0;m.scale.setScalar(this.kk);o.add(m,this.up);
  const J=D.j,bo=J.map(([n])=>{const b=new THREE.Bone();b.name=n;return b});J.forEach(([n,p,q],i)=>{const a=q<0?[0,0,0]:J[q][1];bo[i].position.set(p[0]-a[0],p[1]-a[1],p[2]-a[2]);if(q>=0)bo[q].add(bo[i])});m.add(bo[0]);m.updateMatrixWorld(true);
  const inv=J.map(([,p])=>new THREE.Matrix4().makeTranslation(-p[0],-p[1],-p[2])),sk=this.sk=new THREE.Skeleton(bo,inv),M=this.M={};this.b=Object.fromEntries(bo.map(b=>[b.name,b]));EY||=new THREE.MeshPhysicalMaterial({color:'#0b0706',roughness:.16,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.22});
  for(const k in GE){if(k.startsWith('eye')){const e=D.eye[k==='eyeL'?0:1][0],h=J[5][1],x=M[k]=new THREE.Mesh(GE[k],EY);x.position.set(e[0]-h[0],e[1]-h[1],e[2]-h[2]);bo[5].add(x);continue}
   const x=M[k]=new THREE.SkinnedMesh(GE[k],k==='cloth'?D.A:D.B);x.boundingSphere=D.ball;x.bind(sk,new THREE.Matrix4());m.add(x)}
  this.hd=this.b.head;this.bl=rr(1,4);this.ph=R()*9;this.walk=this.wave=this.sit=this.ks=this.eat=this.hold=this.W=this.Vv=0;this.setMood('n');
  const sh=new THREE.Mesh(BLOB||=new THREE.PlaneGeometry(.7,.5),E.M.blob||(E.M.blob=new THREE.MeshBasicMaterial({map:E.soft,color:'#0a0a18',transparent:true,opacity:.55,depthWrite:false})));sh.rotation.x=-Math.PI/2;sh.position.y=.02;o.add(sh);this.update(0)}
 setMood(q,shut){this.mood=q;const M=this.M;for(const k of'nha'){M['brow_'+k].visible=q===k;M['mouth_'+k].visible=q===k}M.lid.visible=!!shut;M.eyeL.visible=M.eyeR.visible=!shut}
 update(dt){const t=this.ph+=dt,b=this.b,J=this.D.j,P=this.D.pose,K=(k,x,r)=>this[k]=lerp(this[k]||0,x,Math.min(1,dt*r));this.bl-=dt;if(this.bl<0){this.shut=this.shut?0:1;this.bl=this.shut?.12:rr(1.6,5);this.setMood(this.mood,this.shut)}
  if(!this.walk){this.lk=(this.lk??2)-dt;if(this.lk<0){this.lk=rr(1.5,4.5);this.ly=R()<.55?0:rr(-.38,.38)}}else this.ly=0;
  const g=this.gait(dt),am=this.sw,w=K('W',this.walk?1:0,9),k=K('ks',this.sit?1:0,7),h=K('Hh',this.mood==='h'?1:0,6),a=K('Aa',this.mood==='a'&&!this.walk?1:0,6),v=SM(K('Vv',this.wave>0?1:0,8)),ho=K('Ho',this.hold?1:0,7),bx=K('Bx',this.carry?1:0,9),e=K('Ee',this.eat?1:0,5),ly=K('Ly',this.ly||0,5);if(this.wave>0)this.wave-=dt;
  const br=Math.sin(t*1.9),sn=Math.asin(Math.sin(g)*.96)/1.287,s=sn*am*w,c=Math.cos(g),f=w*am/.62,q=1-w,sw=Math.sin(t*.9)*q*(1-k),L=J[10][1][1];
  // children step up on a crate at the counter, so that their faces show over it
  const oz=this.o.position.z,st=(this.kid?.16:.09)*SM(K('St',(this.kid||this.bend>.1)&&!this.walk&&!this.sit&&oz<-1.85&&oz>-2.8?1:0,6));
  let hop=h*q*Math.abs(Math.sin(t*4))*.010;if(this.cheer>0){this.cheer-=dt;hop+=Math.abs(Math.sin(t*9))*.07}
  // the hips sink as the legs open, so the standing foot stays on the ground; on a stool they rest where the seat is
  b.hips.position.y=J[1][1][1]-L*(1-Math.cos(s))*.92+.006*Math.abs(c)*f+k*(.5/this.kk-L);this.m.position.y=hop+st/this.s;b.hips.rotation.set(0,-sn*.10*f,sw*.018);b.spine.rotation.set(.015*br*q+.03*f+.05*k+this.bend*.55,sn*.10*f,-sw*.02);b.chest.rotation.set(-.018*br+.03*k*e+this.bend*.6,sn*.07*f,-sw*.012);
  b.neck.rotation.set(.01*br+.05*e*k+this.bend*.25,ly*.35-sn*.07*f,0);b.head.rotation.set(-this.bend*1.35-.04*h+.10*a+.012*Math.sin(t*1.3)+e*k*(.06+.04*Math.sin(t*2.6)),ly*.65,.05*Math.sin(t*1.1)*q*.6+h*.05*Math.sin(t*2.2)+v*.07);
  const up=x=>Math.max(0,x),kl=up(c)*.95*f,kr=up(-c)*.95*f,S=(n,x,y,z)=>b[n].rotation.set(x,y,z);
  S('legL',lerp(-s-kl*.28,-1.42,k),sn*.10*f*(1-k),(-sw*.018-.05*w)*(1-k));S('legR',lerp(s-kr*.28,-1.42,k),sn*.10*f*(1-k),(-sw*.018+.05*w)*(1-k));S('shinL',lerp(kl,1.30,k),0,0);S('shinR',lerp(kr,1.30,k),0,0);
  const tap=a>.5?Math.max(0,Math.sin(t*8))*.22:0;S('footL',lerp(s*.75-kl*.45,.10,k),-.21*w,.03*w);S('footR',lerp(-s*.75-kr*.45,.10,k)-tap,.21*w,-.03*w);
  const ra=.10+.25*f,bite=Math.max(0,Math.sin(t*2.6)),A=(z,o)=>P.rest(z,o,ra);
  let l=mix(A(-s*.80,.02+.10*a),HOLD,ho),r=A(s*.80,.02+.10*a);if(k>.01){l=mix(l,mix(LAP,EAT,SM(bite)*e),k*(1-ho));r=mix(r,LAP,k)}if(bx>.01){l=mix(l,BOX,bx);r=mix(r,BOX,bx)}
  const z=Math.sin(t*9);if(v>0)r=mix(r,[V(.56,-.76,.36),V(.34+.13*z,.78,.50),V(.20+.30*z,.95,.16),V(-.12,.05,1)],v);P.arm(b,'L',l);P.arm(b,'R',r);this.M.handO.visible=v>.45;this.M.handR.visible=v<=.45;
  this.up.position.y=st/this.s+hop*this.kk-L*(1-Math.cos(s))*.9*this.kk;this.up.rotation.z=0}
 // on a bicycle (feet round with the pedals, angle a) or a scooter; hands on the bars
 ride(bike,a){const b=this.b,P=this.D.pose,l=bike?.40*Math.sin(a):0,c=bike?.30*Math.cos(a):0,S=(n,x)=>b[n].rotation.set(x,0,0),x=bike?.18:.05;b.hips.rotation.set(x,0,0);b.spine.rotation.set(x*.4,0,0);b.chest.rotation.set(.02,0,0);b.neck.rotation.set(0,0,0);b.head.rotation.set(-x*1.2,0,0);
  S('legL',(bike?-.92:-1.38)+l-x);S('legR',(bike?-.92:-1.38)-l-x);S('shinL',(bike?.95:1.30)+c);S('shinR',(bike?.95:1.30)-c);S('footL',.05);S('footR',.05);this.m.position.y=(bike?.66:.52)/this.s-b.hips.position.y*this.kk;const q=bike?[V(.16,-.70,.74),V(-.04,-.26,1),V(0,-.35,1),V(-.35,-1,-.2)]:[V(.22,-.66,.74),V(.02,.02,1),V(0,-.25,1),V(-.35,-1,-.2)];P.arm(b,'L',q);P.arm(b,'R',q)}
 dispose(){this.o.removeFromParent();this.sk.dispose()}}

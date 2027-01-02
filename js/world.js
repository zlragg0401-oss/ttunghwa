// everything that is only looked at: shop shell, street picture, snow, traffic, decorations
import {loadGuests,dressGuests,guestFor} from './guest.js';
import {PAL,THREE,E,B,V,glb,tex,env,baked,canvasTex,clone,shadows,rr,R,lerp,clamp,img} from './engine.js';
import {S,STY,NPC,crowd} from './data.js';
import {Person,stranger} from './people.js';
// shared by every car and bike that goes by
const PL1=new THREE.PlaneGeometry(1,1),PL2=new THREE.PlaneGeometry(2.1,.62).rotateX(-Math.PI/2);
const W={cars:[],walk:[],deco:{},place:0,shop:null,out:new THREE.Group(),stall:new THREE.Group()};export {W};
// float geometry with node transforms applied; one group per named part
function parts(g){const flat=o=>{const s=o.geometry,m=o.matrixWorld,q=new THREE.BufferGeometry(),n=s.attributes.position.count,nm=new THREE.Matrix3().getNormalMatrix(m),v=V();
  for(const k in s.attributes){const a=s.attributes[k],z=k==='color'?3:a.itemSize,f=new Float32Array(n*z);for(let i=0;i<n;i++){if(k==='position'){v.fromBufferAttribute(a,i).applyMatrix4(m).toArray(f,i*3)}else if(k==='normal'){v.fromBufferAttribute(a,i).applyNormalMatrix(nm).normalize().toArray(f,i*3)}else for(let j=0;j<z;j++)f[i*z+j]=a.getComponent(i,j)}q.setAttribute(k,new THREE.BufferAttribute(f,z))}q.setIndex(s.index);o.geometry=q};
 g.scene.updateMatrixWorld(true);for(const c of[...g.scene.children]){const G=new THREE.Group();G.name=c.name;const ms=[];c.traverse(o=>{if(o.isMesh)ms.push(o)});for(const o of ms){flat(o);const m=new THREE.Mesh(o.geometry,o.material);G.add(m);const q=o.material;if(!E.M[q.name]){E.M[q.name]=q}m.material=E.M[q.name]}E.P[c.name]=G}}
// the stylesheet loads these; if the frame refuses that, read the files ourselves
const fonts=()=>Promise.all([['Ui','400','seed-b'],['Ui','700','pop']].map(([n,w,f])=>document.fonts.load(`${w} 20px ${n}`,'뚕화').then(l=>{if(!l.length)throw 0}).catch(async()=>{const x=new FontFace(n,await(await fetch(`a/${f}.woff2`)).arrayBuffer(),{weight:w});document.fonts.add(await x.load())}).catch(()=>0)));
// the steel tubs for fillings and toppings. The baked ones had light stored only at their corners, so their edges sparkled black and white
// whenever the view swayed: they are cut out of the baked model and stand here as plain lit boxes, no two of whose faces share a place
const TUBS=[[.17,.17,.075,.974,[[-.66,.84],[-.66,1.04]]],[.165,.20,.05,1.005,[-1.70,-1.50,-1.30,-1.10,-.90,-.62,-.42,-.22,.62,.82,1.22,1.42,1.62].map(x=>[x,-1.41])]];
export function tub(w,d,h,n=1){const T=.006,box=l=>{const P=[],N=[],I=[];for(const[x,y,z,a,b,c]of l){const g=new THREE.BoxGeometry(a,c,b),p=g.attributes.position,q=g.attributes.normal,k=P.length/3;for(let i=0;i<p.count;i++){P.push(p.getX(i)+x,p.getY(i)+z,p.getZ(i)-y);N.push(q.getX(i),q.getY(i),q.getZ(i))}for(const i of g.index.array)I.push(i+k)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g};
 const M=tub.m||=[new THREE.MeshStandardMaterial({color:'#4b423e',metalness:.6,roughness:.42}),new THREE.MeshStandardMaterial({color:'#d9d2cc',metalness:.5,roughness:.35})],r=.011,H_=h-.004,G=new THREE.Group();
 const wall=[[0,0,.007,w-2*T,d-2*T,.008]],rim=[];for(const s of[-1,1]){wall.push([0,s*(d-T)/2,H_/2,w,T,H_],[s*(w-T)/2,0,H_/2,T,d-2*T,H_]);rim.push([0,s*(d/2+.002),h,w+.004+r,r,.007],[s*(w/2+.002),0,h,r,d+.004-r,.007])}
 for(const[i,l]of[wall,rim].entries()){const m=new THREE.InstancedMesh(box(l),M[i],n);m.frustumCulled=false;G.add(m)}return G}
function tubs(big,to){const v=V(),had=TUBS.map(t=>t[4].map(()=>0));
 for(const o of big){if(!/^k_steel(in)?$/.test(o.material.name))continue;const p=o.geometry.attributes.position,ix=o.geometry.index,keep=[],at=[];
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);let k=-1;TUBS.forEach(([w,d,h,z,l],a)=>l.forEach(([x,y],b)=>{if(Math.abs(v.x-x)<w/2+.016&&Math.abs(-v.z-y)<d/2+.016&&v.y>z-.0012&&v.y<z+h+.008)k=a*100+b}));at.push(k)}
  for(let i=0;i<ix.count;i+=3){const a=ix.getX(i),b=ix.getX(i+1),c=ix.getX(i+2),k=at[a];if(k>=0&&at[b]===k&&at[c]===k)had[k/100|0][k%100]=1;else keep.push(a,b,c)}
  if(keep.length<ix.count)o.geometry.setIndex(keep)}
 const m4=new THREE.Matrix4();TUBS.forEach(([w,d,h,z,l],a)=>{const on=l.filter((_,b)=>had[a][b]);if(!on.length)return;const g=tub(w,d,h,on.length);on.forEach(([x,y],i)=>g.children.forEach(c=>c.setMatrixAt(i,m4.setPosition(x,z,-y))));to.add(g)})}
const STREET=['a/street.webp','a/street1.webp','a/street2.webp','a/street3.webp'];
// the alley as far as it has been done up. Should such a picture be missing, the plain one of the season stands in
const street_=n=>S.place&&S.ay?tex(`a/al${n}_${S.ay}.webp`).catch(e=>{console.warn(e);return tex(STREET[n])}):tex(STREET[n]);
export async function loadWorld(on){
 let n=0;const st=p=>p.then(x=>{on(++n/9);return x});
 const [s,d,p,lm,sky]=await Promise.all([st(glb('a/static.json')),st(glb('a/dyn.json')),st(glb('a/people.json')),st(tex('a/lm.webp',false)),st(street_(S.sn).then(t=>{W.ay=S.ay||0;return t})),st(env('a/env.png')),st(fonts()),st(glb('a/cars.json')).then(parts),glb('a/bikes.json').then(parts),st(loadGuests(S.sn,0,['알바',...crowd().slice(0,8)]))]);
 E.scene.add(W.out,W.stall);parts(d);parts(p);lm.flipY=false;lm.channel=1;lm.needsUpdate=true;
 for(const k in E.M){const m=E.M[k];if(!m.isMeshStandardMaterial)continue;m.envMapIntensity=.9;if(m.metalness>.6)m.envMapIntensity=1.25}
 lidFish();
 if(E.M.k_lant)E.M.k_lant.emissiveIntensity=.8;
 // ---- shell
 s.scene.updateMatrixWorld(true);const tile=canvasTex(512,512,(g,w)=>{g.fillStyle='#d9d5ca';g.fillRect(0,0,w,w);for(let r=0;r<2;r++)for(let c=-1;c<2;c++){const x=c*w+(r?w/2:0),y=r*w/2,q=g.createLinearGradient(0,y,0,y+w/2);q.addColorStop(0,'#fffefa');q.addColorStop(1,'#f3f0e8');g.fillStyle=q;g.beginPath();g.roundRect(x+5,y+5,w-10,w/2-10,9);g.fill()}},1/.30);
 const tileN=canvasTex(512,512,(g,w)=>{g.fillStyle='rgb(128,128,255)';g.fillRect(0,0,w,w);for(let r=0;r<2;r++)for(let c=-1;c<2;c++){const x=c*w+(r?w/2:0),y=r*w/2;g.lineWidth=7;const L=(a,b,c1,d,k)=>{g.strokeStyle=k;g.beginPath();g.moveTo(a,b);g.lineTo(c1,d);g.stroke()};L(x+7,y+8,x+7,y+w/2-8,'rgb(70,128,225)');L(x+w-7,y+8,x+w-7,y+w/2-8,'rgb(186,128,225)');L(x+8,y+7,x+w-8,y+7,'rgb(128,186,225)');L(x+8,y+w/2-7,x+w-8,y+w/2-7,'rgb(128,70,225)')}},1/.30);tileN.colorSpace=THREE.NoColorSpace;
 const grain=(a,b)=>canvasTex(1024,512,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let k=0;k<4;k++){const y=k*h/4;g.fillStyle=`rgba(${k%2?'90,45,10':'255,225,170'},.10)`;g.fillRect(0,y,w,h/4);for(let i=0;i<46;i++){g.strokeStyle=`rgba(110,58,20,${rr(.03,.13)})`;g.lineWidth=rr(.6,2.4);g.beginPath();const yy=y+rr(2,h/4-2),am=rr(0,5);for(let x=0;x<=w;x+=32)g.lineTo(x,yy+Math.sin(x/w*6.283*(1+i%2)+k)*am);g.stroke()}g.fillStyle='rgba(70,32,8,.42)';g.fillRect(0,y,w,2.2)}},1);
 const wood=grain('#fff2e0');
 W.shell=(root,lm,to)=>{const big=[];root.traverse(o=>{if(o.isMesh)big.push(o)});tubs(big,to);
 for(const o of big){const lv=!o.geometry.attributes.uv1&&!!o.geometry.attributes.color,m=o.material.clone();o.material=m;const k=m.name;baked(m,lv?null:lm);
  if(k==='k_tile'){m.map=tile;m.normalMap=tileN;m.normalScale.set(.6,.6);m.roughness=.16;m.envMapIntensity=.9}
  if((k==='k_wood'||k==='k_woodd')&&!lv)m.map=wood;
  if(k==='k_steel'||k==='k_steeld'||k==='k_steelin'){m.metalness=.45;m.roughness=.3}
  if(k==='k_plate'){m.roughness=.38}
  if(k==='k_bulb'||k==='k_lampp')m.emissiveIntensity=2.2;
  if(k.startsWith('w_')){m.map=W.fine||=fineWood();m.roughness=k[2]==='f'?.32:.5}
  if(k==='h_lan'||k==='h_sign'||k==='h_hanji'||k==='k_lampp'||k==='k_bulb')(to.em||=[]).push([m,m.emissiveIntensity]);
  (to.mt||={})[k]||=[];to.mt[k].push(m);
  o.frustumCulled=false;to.add(o);o.matrixAutoUpdate=false;o.matrix.copy(o.matrixWorld)}};
 W.shell(s.scene,lm,W.stall);kick(W.stall);
 // ---- street: the traced picture is projected from the cook's eye on to simple geometry
 const cam=B(0,-.12,1.66),mat=E.M.street=new THREE.ShaderMaterial({uniforms:{m:{value:sky},c:{value:cam},k:{value:new THREE.Color(1,1,1)}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:'uniform sampler2D m;uniform vec3 c,k;varying vec3 w;void main(){vec3 d=normalize(w-c);float lo=atan(d.x,-d.z),la=asin(d.y);vec2 u=vec2(lo/2.51327+.5,(la+.59341)/1.25664);u=clamp(u,.002,.998);gl_FragColor=vec4(texture2D(m,u).rgb*k,1.);\n#include <colorspace_fragment>\n}',toneMapped:false});
 sky.generateMipmaps=true;sky.anisotropy=8;W.sn=S.sn;carLight();
 const g=new THREE.BufferGeometry(),X=36,p3=[],ix=[];const quad=(a,b,c,d)=>{const i=p3.length/3;for(const v of[a,b,c,d])p3.push(v.x,v.y,v.z);ix.push(i,i+1,i+2,i,i+2,i+3)};
 quad(B(-X,1.2,0),B(X,1.2,0),B(X,11.35,0),B(-X,11.35,0));quad(B(-X,11.35,0),B(X,11.35,0),B(X,11.35,24),B(-X,11.35,24));
 g.setAttribute('position',new THREE.Float32BufferAttribute(p3,3));g.setIndex(ix);const m=new THREE.Mesh(g,mat);mat.side=THREE.DoubleSide;m.frustumCulled=false;mat.depthWrite=false;m.renderOrder=-10;W.out.add(m);W.street=m;
 // the hanok shop and scenes that leave the cook's place bring the wall up to the parked cars: otherwise their wheels lie smeared on the road
 W.wall=near=>{const y=near||W.place?8.03:11.35,a=g.attributes.position;for(let i=2;i<8;i++)if(i!==6&&i!==7)a.setZ(i,-y);a.needsUpdate=true};
 // ---- invisible planes that only catch live shadows
 const sm=new THREE.ShadowMaterial({color:'#1a0e0a',opacity:.34,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 const sp=(x,y,z,w,h)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),sm);q.rotation.x=-Math.PI/2;q.position.copy(B(x,y,z));q.receiveShadow=true;q.renderOrder=2;E.scene.add(q)};
 sp(0,.87,.9513,5,.9);sp(0,1.45,1.1263,5,.3);sp(0,-1.0,.9013,5.2,1.15);sp(.10,-.92,.9138,.86,.56);sp(-.56,-.80,.9253,.29,.37);sp(1.52,.80,.9793,.39,.29);
 // ---- glow round the bulbs
 const gm=new THREE.SpriteMaterial({map:E.soft,color:'#ffb75a',transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false});
 W.glow=[];for(let k=0;k<10;k++){const q=new THREE.Sprite(gm);q.position.copy(B(-2.25+k*.5,1.56,2.02));q.scale.setScalar(.30);W.stall.add(q);W.glow.push(q)}
 // ---- falling snow (kept outside of the shop)
 const N=E.touch?420:700,sg=new THREE.BufferGeometry(),a=new Float32Array(N*3),q=W.sq=[];for(let i=0;i<N;i++){a[i*3]=rr(-9,9);a[i*3+1]=rr(0,7);a[i*3+2]=-rr(2.75,11);q.push(rr(.35,.8),rr(0,7))}sg.setAttribute('position',new THREE.BufferAttribute(a,3));
 W.snow=new THREE.Points(sg,new THREE.PointsMaterial({map:E.soft,color:'#ffffff',size:.055,transparent:true,opacity:.9,depthWrite:false}));W.snow.frustumCulled=false;W.out.add(W.snow);
 air();
 // ---- traffic
 for(let i=0;i<2;i++){const o=new THREE.Group();o.visible=false;W.out.add(o);W.cars.push({o,t:rr(1,5)+i*7,v:0})}
 decor()}
// what is in the air: snow, petals, rain or fireflies, leaves
const dot=(f,w=64)=>{const t=canvasTex(w,w,f);t.colorSpace=THREE.SRGBColorSpace;return t};
const AIR=[()=>({t:E.soft,s:.055,s2:.085,v:1,o:.9,sw:.16}),
 ()=>({t:dot((g,w)=>{g.translate(w/2,w/2);g.rotate(.6);const q=g.createLinearGradient(-20,0,20,0);q.addColorStop(0,'#ff9dbb');q.addColorStop(1,'#ffe3ec');g.fillStyle=q;g.beginPath();g.moveTo(-24,0);g.bezierCurveTo(-10,-19,14,-17,24,-5);g.lineTo(18,0);g.lineTo(24,5);g.bezierCurveTo(14,17,-10,19,-24,0);g.fill()}),s:.10,s2:.135,v:.62,o:1,sw:.42,n:.35,n2:1}),
 ()=>({t:dot((g,w)=>{const q=g.createLinearGradient(0,2,0,62);q.addColorStop(0,'rgba(220,235,255,0)');q.addColorStop(.7,'rgba(220,235,255,.9)');q.addColorStop(1,'rgba(220,235,255,0)');g.strokeStyle=q;g.lineWidth=1.6;g.beginPath();g.moveTo(33,2);g.lineTo(31,62);g.stroke()}),fly:E.soft,s:.10,s2:.62,v:9,o:.8,sw:0,n:.07,n2:1}),
 ()=>({t:dot((g,w)=>{g.translate(w/2,w/2);g.rotate(-.7);g.fillStyle='#fff';g.beginPath();g.moveTo(-26,0);g.bezierCurveTo(-8,-22,14,-16,27,0);g.bezierCurveTo(14,16,-8,22,-26,0);g.fill();g.strokeStyle='rgba(120,60,10,.45)';g.lineWidth=2;g.beginPath();g.moveTo(-26,0);g.lineTo(25,0);g.stroke()}),s:.115,s2:.15,v:.75,o:1,sw:.5,n:.16,n2:.6,c:['#f2a227','#e0662a','#f7cc52','#c9482a']})];
function air(){const p=W.air=AIR[W.sn](),g=W.snow.geometry,m=W.snow.material,N=g.attributes.position.count;let c=g.attributes.color;if(!c)g.setAttribute('color',c=new THREE.BufferAttribute(new Float32Array(N*3),3));const k=new THREE.Color;for(let i=0;i<N;i++){k.set(p.c?p.c[i%p.c.length]:'#ffffff');c.setXYZ(i,k.r,k.g,k.b)}c.needsUpdate=true;m.vertexColors=true;m.opacity=p.o;m.map=p.t;m.needsUpdate=true;W.hv=null}
// the picture of one more step, fetched before the money is taken; on() lays it in
export async function nextStreet(l){const t=await tex(`a/al${S.sn}_${l}.webp`);t.generateMipmaps=true;t.anisotropy=8;return{on(){const u=E.M.street.uniforms.m,o=u.value;u.value=t;o.dispose();W.ay=l}}}
// bring the street, the air and the pictures behind the menus to the season of the save
export async function season(){document.body.dataset.sn=S.sn;const ay=S.ay||0,same=W.sn===S.sn;if(same&&W.ay===ay)return;const n=S.sn,[t]=await Promise.all([street_(n),same?0:dressGuests(n)]);t.generateMipmaps=true;t.anisotropy=8;const u=E.M.street.uniforms.m,o=u.value;u.value=t;o.dispose();W.ay=ay;if(same)return;W.sn=n;carLight();air();for(const w of W.walk)w.dispose();W.walk.length=0}
// a clear line-drawn bungeoppang cast into the outside of every lid
function lidFish(){const L=E.P.mup;let y=0;for(const m of[...L.children]){if(m.material.name==='k_ironf'){L.remove(m);continue}const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))<.03&&p.getZ(i)>.07&&p.getZ(i)<.15)y=Math.max(y,p.getY(i))}
 const t=canvasTex(256,384,(g,w,h)=>{const fish=()=>{g.beginPath();g.moveTo(128,26);g.bezierCurveTo(196,52,214,150,190,214);g.bezierCurveTo(182,238,166,252,158,266);g.bezierCurveTo(182,282,212,312,216,350);g.bezierCurveTo(184,362,150,350,128,326);g.bezierCurveTo(106,350,72,362,40,350);g.bezierCurveTo(44,312,74,282,98,266);g.bezierCurveTo(90,252,74,238,66,214);g.bezierCurveTo(42,150,60,52,128,26);g.closePath()};
  g.lineJoin=g.lineCap='round';const line=c=>{g.strokeStyle=c;g.lineWidth=9;fish();g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(74,116);g.quadraticCurveTo(128,146,182,116);g.stroke();for(let r=0;r<4;r++)for(let i=0;i<4-(r>1?1:0);i++){const n=4-(r>1?1:0),x=128+(i-(n-1)/2)*27,y=158+r*24;g.beginPath();g.arc(x,y,12,.25,Math.PI-.25);g.stroke()}for(const x of[92,128,164]){g.beginPath();g.moveTo(128+(x-128)*.55,288);g.lineTo(128+(x-128)*1.7,x===128?306:332);g.stroke()}g.beginPath();g.arc(104,84,8,0,7);g.stroke();g.beginPath();g.arc(152,84,8,0,7);g.stroke()};
  g.fillStyle='rgba(150,135,120,.20)';fish();g.fill();g.translate(3,4);line('rgba(0,0,0,.65)');g.translate(-3,-4);line('#8d8177')});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.098,.147).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.45,metalness:.35,envMapIntensity:1,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(0,y+.0006,.112);L.add(m)}
// height of the shelf along the back wall, found by looking down on it
function LEDGE(){if(LEDGE.y)return LEDGE.y;const r=new THREE.Raycaster(B(1.76,-1.40,1.4),V(0,-1,0));let y=.96;const h=r.intersectObjects(W.stall.children.filter(o=>o.isMesh&&!o.matrixAutoUpdate),false)[0];if(h)y=h.point.y;return LEDGE.y=y}
// ---------------- the hanok shop ----------------
const fineWood=()=>{const t=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#fff4e6';g.fillRect(0,0,w,h);for(let i=0;i<190;i++){g.strokeStyle=`rgba(${i%5?'96,48,16':'255,232,190'},${rr(.05,.17)})`;g.lineWidth=rr(.6,3.2);g.beginPath();const y=rr(0,h),am=rr(0,7),f=1+(i%3);for(let x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x/w*6.283*f+i)*am);g.stroke()}},1);return t};
const PAPER=[null,(g,c)=>{g.lineWidth=5;for(const[x,y]of[[64,70],[192,198]]){g.beginPath();g.arc(x-22,y,16,Math.PI*.5,Math.PI*1.6);g.arc(x+2,y-14,20,Math.PI*1.05,Math.PI*1.95);g.arc(x+28,y,15,Math.PI*1.4,Math.PI*.5);g.closePath();g.stroke()}},
 (g,c)=>{g.lineWidth=7;for(const x of[50,178]){g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke();for(let y=30;y<256;y+=85){g.clearRect(x-6,y-3,12,5);for(const s of[-1,1]){g.beginPath();g.ellipse(x+s*24,y+12+s*20,20,5,s*.6,0,7);g.fill()}}}},
 (g,c)=>{for(const[x,y,r]of[[60,64,15],[188,188,15],[196,60,8],[66,196,8]]){for(let i=0;i<5;i++){const a=i*1.2566-1.57;g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.72,0,7);g.fill()}}}];
export function style(){if(!W.shop)return;const m=W.shop.mt,set=(k,c)=>(m[k]||[]).forEach(x=>x.color.set(c)),y=S.sty;const wall=STY.w.l[y.w];
 for(const x of m.h_wall){x.color.set(wall.c);const had=!!x.map;x.map=y.w?W['pp'+y.w]||=canvasTex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);const o=document.createElement('canvas');o.width=o.height=256;const q=o.getContext('2d');q.strokeStyle=q.fillStyle=['','rgba(255,255,255,1)','rgba(70,110,60,1)','rgba(214,84,84,1)'][y.w];PAPER[y.w](q);g.globalAlpha=y.w===1?1:.30;if(y.w===1){g.fillStyle='#e2e8ef';g.fillRect(0,0,256,256)}g.drawImage(o,0,0)},1.7):null;if(had!==!!x.map)x.needsUpdate=true}
 set('w_top',STY.t.l[y.t].c);set('w_leg',['#7a4527','#c08d58','#2a1f22'][y.t]);for(const x of m.w_top){x.roughness=y.t===2?.16:.42;x.envMapIntensity=y.t===2?1.3:.75}set('h_cush',STY.c.l[y.c].c)}
let loading=null;
// the kitchen's side walls below the height of the worktop: seen for a moment while turning round
function kick(to){const t=canvasTex(560,176,(q,w,h)=>{const l=q.createLinearGradient(0,0,0,h);l.addColorStop(0,'#cdbfa8');l.addColorStop(.55,'#ab9b86');l.addColorStop(1,'#7f6f5e');q.fillStyle=l;q.fillRect(0,0,w,h);q.strokeStyle='rgba(90,70,50,.22)';q.lineWidth=1.5;
  for(let j=0,y=14;y<h-22;y+=26,j++){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke();for(let x=j%2*28;x<w;x+=56){q.beginPath();q.moveTo(x,y);q.lineTo(x,Math.min(y+26,h-20));q.stroke()}}q.fillStyle='#46291b';q.fillRect(0,h-20,w,20)}),m=new THREE.MeshBasicMaterial({map:t});
 for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(2.8,.88),m);p.position.set(s*2.686,.39,.65);p.rotation.y=-s*Math.PI/2;to.add(p)}}
export function loadShop(){return loading||=(async()=>{const[s,d,lm]=await Promise.all([glb('a/shop.json'),glb('a/shopd.json'),tex('a/lm2.webp',false)]);parts(d);lm.flipY=false;lm.channel=1;lm.needsUpdate=true;s.scene.updateMatrixWorld(true);const g=W.shop=new THREE.Group();g.visible=false;E.scene.add(g);W.shell(s.scene,lm,g);kick(g);
  // cloth in the doorway
  W.cloth=[...'뚕화분식'].map((c,i)=>{const t=canvasTex(162,276,(q,w,h)=>{q.fillStyle='#ad4430';q.fillRect(0,0,w,h);const l=q.createLinearGradient(0,0,w,0);l.addColorStop(0,'rgba(60,10,0,.30)');l.addColorStop(.2,'rgba(255,200,160,.10)');l.addColorStop(.8,'rgba(60,10,0,0)');l.addColorStop(1,'rgba(60,10,0,.30)');q.fillStyle=l;q.fillRect(0,0,w,h);q.fillStyle='#fff3da';q.font='700 104px Ui';q.textAlign='center';q.textBaseline='middle';q.fillText(c,w/2,h*.46)}),p=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(.264,.45),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,color:'#d8c8b8'}));m.position.y=-.225;p.add(m);p.position.copy(B(-.405+i*.27,6.30,2.36));g.add(p);p.v=0;return p});
  const rod=W.rod=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,1.2,8),new THREE.MeshStandardMaterial({color:'#4a2a1c',roughness:.6}));rod.rotation.z=Math.PI/2;rod.position.copy(B(0,6.30,2.365));g.add(rod);
  style()})().catch(e=>{loading=null;throw e})}
// ---------------- the yard: the front of the shop comes out and drums stand on the pavement under an old awning
let yl=null;const LEAF=['#6fae52','#8cc45f','#4b8a44'];
export function loadYard(){return yl||=(async()=>{const s=await glb('a/yard.json'),g=new THREE.Group();g.em=[];s.scene.updateMatrixWorld(true);for(const c of[...s.scene.children]){const ms=[];c.traverse(o=>{if(o.isMesh)ms.push(o)});ms.forEach((o,i)=>{const m=o.material=o.material.clone();baked(m,null);if(c.name==='leaf')m.color.set(LEAF[i%3]);if(m.emissive&&m.emissive.getHex()&&m.emissiveIntensity>0)g.em.push([m,m.emissiveIntensity]);o.frustumCulled=false;o.matrixAutoUpdate=false;o.matrix.copy(o.matrixWorld);g.add(o)})}g.visible=false;E.scene.add(g);W.yg=g})().catch(e=>{yl=null;throw e})}
// yd: the yard is there to be seen. The street moves back to make room for it
// f2: stairs along the wall lead up to the attic, and a lift for the food hangs over the counter
let al=null;const group=(s,name)=>{const g=new THREE.Group();g.em=[];s.scene.updateMatrixWorld(true);s.scene.traverse(o=>{if(!o.isMesh)return;let p=o;while(p.parent&&p.parent!==s.scene)p=p.parent;if(name&&p.name!==name)return;g.add0||=[];g.add0.push(o)});for(const o of g.add0){const m=o.material=o.material.clone();baked(m,null);if(m.emissive&&m.emissive.getHex()&&m.emissiveIntensity>0)g.em.push([m,m.emissiveIntensity]);o.frustumCulled=false;o.matrixAutoUpdate=false;o.matrix.copy(o.matrixWorld);g.add(o)}g.visible=false;E.scene.add(g);return g};
export const UP=3.2;
export function loadAttic(){return al||=(async()=>{const[a,s]=await Promise.all([glb('a/attic.json'),glb('a/stair.json')]);W.rm=group(a);W.rm.position.y=UP;W.rm.updateMatrixWorld(true);const v=new THREE.Vector3(),ms=[];W.rm.traverse(o=>{if(o.isMesh){ms.push(o);o.geometry.computeBoundingBox()}});for(const o of ms){const p=o.geometry.attributes.position,q=o.matrixWorld.clone().invert();if(v.copy(o.geometry.boundingBox.max).applyMatrix4(o.matrixWorld).z<-1.16)continue;const f=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);if(v.z>-1.16)v.z+=4;v.applyMatrix4(q).toArray(f,i*3)}o.geometry.setAttribute('position',new THREE.BufferAttribute(f,3));o.geometry.computeBoundingSphere()}{const h=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.4,2.7),new THREE.MeshBasicMaterial({color:0x2a170e,side:THREE.BackSide}));h.position.copy(B(3.24,3.85,-.72));W.rm.add(h)}W.st=group(s,'fl');const l=W.lf=new THREE.Group(),i=group(s,'lift');i.visible=true;i.position.copy(B(1,-2,-1));l.em=i.em;l.add(i);l.visible=false;E.scene.add(l);W.dusk=canvasTex(16,512,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b2d5c');g.addColorStop(.45,'#5a5590');g.addColorStop(1,'#c98a90');q.fillStyle=g;q.fillRect(0,0,w,h)})})().catch(e=>{al=null;throw e})}
// up: the eye is in the attic; the shop below is not drawn meanwhile
export function atticView(on){on=!!(on&&W.f2);if(W.upv===on)return;W.upv=on;W.rm.visible=on;W.shop.visible=!on;W.yg.visible=!on;W.out.visible=!on;W.lf.visible=!on;for(const k in W.deco)for(const o of W.deco[k])o.visible=!on;E.scene.background=on?W.dusk:PAL}
export function yardOn(on){on=!!(on&&W.place&&S.yd&&W.yg);W.yd=on;W.f2=!!(on&&S.f2&&W.rm);if(W.yg)W.yg.visible=on;if(W.st)W.st.visible=W.lf.visible=W.f2;const key=on?W.f2?2:1:0;if(!W.shop||W.yo===key)return;W.yo=key;for(const c of[...W.cloth,W.rod])c.visible=!on;const v=V();
 for(const o of W.shop.children){if(!o.isMesh||o.matrixAutoUpdate||!o.geometry.index)continue;const g=o.geometry;if(!g.shut)g.shut=g.full||g.index;if(key&&!(g.open||={})[key]){const I=g.shut.array,P=g.attributes.position,k=[];for(let i=0;i<I.length;i+=3){let a=99,b=-99,h=-99,cx=0,cy=0;for(let j=0;j<3;j++){v.fromBufferAttribute(P,I[i+j]).applyMatrix4(o.matrix);cx+=v.x/3;cy+=v.y/3;a=Math.min(a,-v.z);b=Math.max(b,-v.z);h=Math.max(h,v.y)}if(a>6.28&&b>6.3&&h>.02)continue;if(key>1&&cx>2.5&&cx<3.24&&a>2.3&&(b<5.5&&cy>1.42&&cy<2.6||a>5.6&&b<6.4&&cy>.02&&cy<1.3))continue;k.push(I[i],I[i+1],I[i+2])}g.open[key]=k.length===I.length?g.shut:new THREE.BufferAttribute(new I.constructor(k),1)}
  g.full=key?g.open[key]:g.shut;g.part=null;g.setIndex(g.full)}}
export const back=()=>!W.place?0:W.yd?-8.8:-5.2;
const LIGHT={k:1};
// brightness of the whole room, used when the lights go on for the first time
export function light(k){LIGHT.k=k;E.LK.value=2.55*k*(W.place?W.gain:1);E.scene.environmentIntensity=.25+.75*k;E.sun.intensity=1.9*(.2+.8*k);E.front.intensity=.9*(.2+.8*k);for(const[m,v]of[...(W.place?W.shop:W.stall).em||[],...W.yd?W.yg.em:[],...W.f2?[...W.rm.em,...W.st.em,...W.lf.em]:[]])m.emissiveIntensity=v*(k<.5?k*.2:k)*(m.name==='h_sign'?1.4:1);if(W.cloth&&W.place)for(const p of W.cloth)p.children[0].material.color.set('#d8c8b8').multiplyScalar(.2+.8*k);if(E.M.street)E.M.street.uniforms.k.value.setScalar(W.place?.95:1)}
W.gain=1;
export function setPlace(p){W.place=p;W.wall(false);W.stall.visible=!p;if(W.shop)W.shop.visible=!!p;yardOn(p);W.oz.value=W.out.position.z=back();E.M.street.uniforms.c.value.copy(B(0,-.12-back(),1.66));document.body.classList.toggle('han',!!p);if(W.deco.lantern){W.deco.lantern.forEach(o=>o.removeFromParent());delete W.deco.lantern}light(1);decor()}
export function decor(){const hall=(id,part,ps,on=S.up[id])=>{on=on&&W.place;if(on&&!W.deco[id])W.deco[id]=ps.map(([x,y,z,r=0,s=1])=>{const o=clone(part);o.position.copy(B(x,y,z));o.rotation.y=r;o.scale.setScalar(s);W.shop.add(o);return o});else if(!on&&W.deco[id]){W.deco[id].forEach(o=>o.removeFromParent());delete W.deco[id]}};
 hall('gift','gift',[[1.02,6.02,0,.3,1.05]],S.gift);hall('screen','screen',[[-1.72,6.02,0,0,1]]);hall('cheong','cheong',[[-.86,4.1,2.02],[.86,4.1,2.02],[-.86,5.7,2.02],[.86,5.7,2.02]]);hall('moon','moon',[[-2.72,1.42,1.142,0,1.05]]);if(W.shop)style();const put=(id,part,p,r=0,s=1)=>{const on=S.up[id];if(on&&!W.deco[id]){const o=clone(part);o.position.copy(p);o.rotation.y=r;o.scale.setScalar(s);shadows(o);E.scene.add(o);W.deco[id]=[o]}else if(!on&&W.deco[id]){W.deco[id].forEach(o=>o.removeFromParent());delete W.deco[id]}};
 put('cat','cat',B(-1.06,1.45,1.126),.25,1.15);put('plant','plant',B(1.08,1.45,1.126),0,1.15);put('radio','radio',B(1.76,-1.40,LEDGE()),Math.PI-.25,.8);W.keep?.();put('card','card',B(.40,1.20,.951),0,1);put('timer','timer',B(-.94,-1.30,.905),Math.PI,1);
 if(S.up.lantern&&!W.deco.lantern){W.deco.lantern=[[-1.5,1.66,1.99],[-.5,1.66,1.99],[.5,1.66,1.99],[1.5,1.66,1.99],[-1.86,1.30,1.575],[1.93,1.30,1.575]].map(([x,y,z],i)=>{const o=clone('lantern');if(W.place)[y,z]=i>3?[y,z+.35]:[2.0,2.12];o.position.copy(B(x,y,z));o.scale.setScalar(i>3?.8:.9);if(i>3||W.place){const c=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,W.place&&i<4?.66:.9),new THREE.MeshStandardMaterial({color:'#2a211d'}));c.position.y=W.place&&i<4?.4:.45;o.add(c)}E.scene.add(o);return o})}else if(!S.up.lantern&&W.deco.lantern){W.deco.lantern.forEach(o=>o.removeFromParent());delete W.deco.lantern}}
// body length to the front, half width, axles, wheel radius: same numbers as in tools/cars.py and classics.py (wh: a wheel of its own)
const CARS={bug:{f:1.50,w:.74,ax:[-.93,.96],r:.32,wh:'bug',lz:.66,ly:.575,c:['#f0b63e','#8fd0c0','#e9705f','#9cc4e6','#f4ead2']},caddy:{f:2.16,w:.84,ax:[-1.28,1.34],r:.33,wh:'caddy',lz:.69,ly:.57,c:['#f2a0b5','#6cc5c1','#d4453b','#a9cdea']},rolls:{f:1.86,w:.80,ax:[-1.27,1.47],r:.38,wh:'rolls',lz:.87,ly:.47,c:['#7a2333','#e9dfc6','#2b4270','#9aa3b0']},van:{f:1.52,w:.75,ax:[-.96,1.0],r:.32,wh:'van',lz:.72,ly:.46,c:['#5fb0a5','#e2705a','#7fa6d6','#e8a33c']},
 road:{f:1.68,w:.76,ax:[-1.10,1.18],r:.32,wh:'road',lz:.69,ly:.52,c:['#d9483b','#3f7f6a','#f1e6cf','#5b9bc4']},woody:{f:1.80,w:.80,ax:[-1.18,1.24],r:.33,wh:'woody',lz:.76,ly:.56,c:['#3f7f6a','#b5483a','#35567e']},pick:{f:1.70,w:.80,ax:[-1.18,1.16],r:.35,wh:'pick',lz:.80,ly:.58,c:['#5b8fc4','#6fae8c','#d9694a']},
 micro:{f:.90,w:.63,ax:[-.62,.62],r:.235,wh:'micro',lz:.68,ly:.62,c:['#f0b84a','#7cc4b4','#e98a94','#8fb8e0']},ice:{f:1.68,w:.80,ax:[-1.02,1.08],r:.33,wh:'ice',lz:.78,ly:.56,c:['#f29ab5','#8fd0c4']},fire:{f:1.86,w:.84,ax:[-1.32,1.32],r:.39,wh:'fire',lz:.90,ly:.55,c:['#c9302a']},
 sedan:{f:1.87,w:.76,ax:[-1.10,1.13],r:.33,c:['#c23f38','#e9e6df','#3d4656','#5f7fa8']},suv:{f:1.78,w:.80,ax:[-1.04,1.08],r:.38,c:['#e9e6df','#5d7a62','#a94b3f']},
 taxi:{b:'sedan',f:1.87,w:.76,ax:[-1.10,1.13],r:.33,c:['#ee8d2f']},truck:{f:1.76,wh:'truck',w:.76,ax:[-1.02,1.16],r:.33,c:['#3f6fb4','#e9e6df']},bus:{f:2.26,wh:'truck',w:.88,ax:[-1.32,.86],r:.40,c:['#4b9a62']}},
 // mostly classics; the village bus, the taxi and the truck turn up in between
 LANE=['caddy','road','bug','ice','rolls','woody','bus','micro','van','pick','caddy','fire','road','bug','truck','rolls','ice','woody','micro','van','pick','taxi'];
// the cars stand in the light of the painted street, not in that of the kitchen: base, sky from above, lamps of our shop, windows behind, sides, gloss.
// measured on the parked cars in each picture with tools/carlight.py; g: closer to our lamps than those
const SL=W.sl=Array.from({length:6},()=>V(.3,.3,.3)),SK=W.sk={value:.2},OZ=W.oz={value:0},CL=[[[0.0,0.0,0.0],[0.262,0.15,0.171],[0.189,0.114,0.08],[0.448,0.0,0.112],[0.233,0.146,0.129],[0.245,0.194,0.149]],[[0.0,0.0,0.0],[0.352,0.263,0.35],[0.259,0.175,0.203],[0.964,0.425,0.681],[0.242,0.148,0.155],[0.259,0.192,0.165]],[[0.0,0.0,0.013],[0.285,0.271,0.292],[0.244,0.204,0.166],[0.726,0.51,0.537],[0.242,0.164,0.135],[0.251,0.198,0.146]],[[0.0,0.0,0.0],[0.301,0.147,0.131],[0.215,0.103,0.061],[0.477,0.0,0.121],[0.237,0.134,0.099],[0.251,0.172,0.109]]];
const lit=m=>{if(m.userData.st)return;m.userData.st=1;m.toneMapped=false;m.onBeforeCompile=s=>{s.uniforms.sl={value:SL};s.uniforms.sk=SK;s.uniforms.oz=OZ;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 sl[6];uniform float sk,oz;').replace('#include <opaque_fragment>',`{vec3 N=inverseTransformDirection(normal,viewMatrix);float f=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.),q=oz-1.2-(cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz).z,g=pow(6.85/clamp(q,2.6,6.85),1.7)-1.;
 outgoingLight=diffuseColor.rgb*(sl[2]*(max(N.z,0.)*.8+.2)*g*vec3(1.02,1.2,.86)+sl[0]+sl[1]*max(N.y,0.)+sl[2]*max(N.z,0.)+sl[3]*max(-N.z,0.)+sl[4]*abs(N.x))+sl[5]*f*(1.-roughness)+reflectedLight.indirectSpecular*sk+totalEmissiveRadiance;}\n#include <opaque_fragment>`)};m.needsUpdate=true};
const carLight=()=>CL[W.sn]&&CL[W.sn].forEach((c,i)=>SL[i].fromArray(c));
export function setCar(c,k,col){const T=CARS[k],o=c.o;o.clear();c.r=T.r;c.wh=[];
 const b=clone('car_'+(T.b||k));b.traverse(m=>{if(m.isMesh){if(m.material.name==='carbody'){c.paint||=m.material.clone();m.material=c.paint;c.paint.color.set(col||T.c[R()*T.c.length|0])}m.material.envMapIntensity=m.material.name==='carglass'?1.1:.7;lit(m.material)}});o.add(b);
 if(k==='taxi'){const s=clone('car_sign');s.position.set(-.24,1.36,0);s.traverse(m=>m.isMesh&&lit(m.material));o.add(s)}
 for(const x of T.ax)for(const s of[-1,1]){const g=new THREE.Group(),w=clone(T.wh?'car_w_'+T.wh:'car_wheel');g.position.copy(B(x,s*(T.w-(T.wh?.11:.15)),T.r));g.scale.setScalar(T.r/(T.wh?.32:.33));if(s>0)g.rotation.y=Math.PI;w.traverse(m=>{if(m.isMesh){if(m.material.name==='carbody')m.material=c.paint;lit(m.material)}});g.add(w);w.s=s>0?1:-1;o.add(g);c.wh.push(w)}
 const q=E.M.carlit||(E.M.carlit=[new THREE.SpriteMaterial({map:E.soft,color:'#ffe2a0',transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false}),new THREE.MeshBasicMaterial({map:E.soft,color:'#ffcf86',transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false}),new THREE.MeshBasicMaterial({map:E.soft,color:'#0a0a18',transparent:true,opacity:.75,depthWrite:false})]);
 for(const s of[-1,1]){const h=new THREE.Sprite(q[0]);h.scale.setScalar(.75);h.position.copy(B(T.f+.06,s*(T.ly||T.w-.25),T.lz||.68));o.add(h)}
 const pl=PL1,fl=(m,x,w,d,y)=>{const e=new THREE.Mesh(pl,m);e.rotation.x=-Math.PI/2;e.scale.set(w,d,1);e.position.set(x,y,0);e.renderOrder=1;o.add(e)};fl(q[2],0,T.f*2.7,T.w*3.2,.012);fl(q[1],T.f+1.5,3.6,2.1,.016)}
// one of every car, for the rehearsal behind the loading picture
export function everyCar(to){const c={};for(const k of new Set(LANE)){const o=c.o=new THREE.Group();setCar(c,k);to.add(o)}const d=NPC.find(n=>!n.nd&&guestFor(n,S.sn));if(d)for(const k of['bike','moto']){const b={o:new THREE.Group(),w:d};setBike(b,k);to.add(b.o);b.p.dispose()}}
// ---- two wheels: a bicycle on the way home from the shops, a scooter with somebody's dinner. They keep to the near kerb
const TWO={bike:{r:.33,ax:[-.52,.52],v:[1.7,2.2],y:.36,c:['#2f8f86','#c9554a','#e0a93a','#5b7fb8']},moto:{r:.24,ax:[-.60,.56],v:[3.0,3.8],y:.20,c:['#e8b23a','#4aa79a','#d9604a']}};
const seen=()=>[...(W.busy?.()||[]),...W.walk.map(w=>w.d.n)];
function setBike(c,k){const T=TWO[k],o=c.o;c.p?.dispose();o.clear();c.k=k;c.r=T.r;c.wh=[];c.paint||=E.P.car_bike.children.find(m=>m.material.name==='carbody').material.clone();c.paint.color.set(T.c[R()*T.c.length|0]);lit(c.paint);
 const dress=q=>q.traverse(m=>{if(m.isMesh){if(m.material.name==='carbody')m.material=c.paint;else lit(m.material)}});const b=clone('car_'+k);dress(b);o.add(b);for(const x of T.ax){const w=clone('car_w_'+k);dress(w);w.position.set(x,T.r,0);o.add(w);c.wh.push(w)}
 const p=c.p=new Person(c.w,1);p.o.rotation.y=Math.PI/2;p.o.position.set(k==='bike'?-.20:-.24,T.y,0);p.o.children.at(-1).visible=false;o.add(p.o);
 const q=new THREE.Mesh(PL2,E.M.carlit?E.M.carlit[2]:new THREE.MeshBasicMaterial({map:E.soft,color:'#0a0a18',transparent:true,opacity:.7,depthWrite:false}));q.position.y=.012;q.renderOrder=1;o.add(q);
 if(k==='moto'&&E.M.carlit){const h=new THREE.Sprite(E.M.carlit[0]);h.scale.setScalar(.55);h.position.set(.60,.98,0);o.add(h)}}
function ride(dt){const c=W.bike||(W.bike={o:new THREE.Group(),t:rr(3,7),v:0,n:0});if(!c.o.parent){c.o.visible=false;W.out.add(c.o)}if(W.quiet){c.v=0;c.t=rr(3,8);c.o.visible=false;return}
 if(!c.v){if((c.t-=dt)<0){const k=++c.n%2?'bike':'moto';c.w=k==='moto'?stranger([],['태호 씨']):stranger(seen(),['다은이','민준이','준호 씨','마르코 씨','지은 씨']);if(!c.w){c.t=4;return}setBike(c,k);c.v=rr(...TWO[k].v);c.a=0;c.o.position.copy(B(-14,k==='bike'?4.72:4.95,0));c.o.visible=true}return}
 c.o.position.x+=c.v*dt;c.a+=c.v*dt*(c.k==='bike'?1.9:0);for(const w of c.wh)w.rotation.z-=c.v*dt/c.r;const p=c.p,b=c.k==='bike';p.walk=0;p.update(dt);p.o.children[0].position.y=0;p.up.rotation.set(b?.20:.06,0,0);
 // hands on the bars, feet round with the pedals
 if(p.ride)p.ride(b,c.a);else{p.al.rotation.set(b?-1.12:-1.18,0,.10);p.ar.rotation.set(b?-1.12:-1.18,0,-.10);p.ll.rotation.set(b?-.62+.40*Math.sin(c.a):-1.02,0,0);p.lr.rotation.set(b?-.62-.40*Math.sin(c.a):-1.02,0,0);p.hd.rotation.set(-.10,p.hd.rotation.y*.4,0);}c.o.rotation.x=b?Math.sin(c.a)*.025:0;
 if(c.o.position.x>14){c.v=0;c.t=rr(6,15);c.o.visible=false}}
export function updateWorld(dt,heavy){ride(dt);
 const p=W.snow.geometry.attributes.position,a=p.array,q=W.sq,t=E.wall,A=W.air,rain=W.sn===2&&heavy,fly=W.sn===2&&!heavy,vy=fly?0:A.v*(heavy&&W.sn!==2?1.6:1);
 if(W.hv!==!!heavy){W.hv=!!heavy;const m=W.snow.material;m.size=heavy?A.s2:A.s;if(A.fly){m.map=heavy?A.t:A.fly;m.color.set(heavy?'#ffffff':'#e8ff7a')}else m.color.set('#ffffff')}
 W.snow.geometry.setDrawRange(0,Math.round(q.length/2*(heavy?A.n2??1:A.n??1)*(S.gfx===2?.3:1)));
 for(let i=0;i<q.length/2;i++){if(fly){a[i*3]+=Math.sin(t*.5+q[i*2+1]*3)*dt*.3;a[i*3+1]+=Math.cos(t*.7+q[i*2+1]*5)*dt*.22;if(a[i*3+1]>2.6||a[i*3+1]<.3)a[i*3+1]=rr(.5,2.2);continue}a[i*3+1]-=(rain?vy*(.8+q[i*2]*.4):q[i*2]*vy)*dt;a[i*3]+=Math.sin(t*(W.sn===0?.7:1.4)+q[i*2+1])*dt*A.sw+(rain?-.3:W.sn?.16:.05)*dt;if(a[i*3+1]<0){a[i*3+1]=6.8;a[i*3]=rr(-9,9)}}p.needsUpdate=true;
 for(const c of W.cars){if(W.quiet){c.v=0;c.t=rr(2,8);c.o.visible=false;continue}c.t-=dt;
  if(!c.v&&c.t<0){const d=c===W.cars[0]?1:-1;W.lane=((W.lane??(R()*LANE.length|0))+1+(R()*2|0))%LANE.length;const k=LANE[W.lane];setCar(c,k);c.v=d*('bus truck ice pick'.includes(k)?rr(2.6,3.4):rr(3.2,4.8));c.o.visible=true;c.o.position.copy(B(-d*19,d>0?5.9:7.5,0));c.o.rotation.y=d>0?0:Math.PI}
  if(c.v){c.o.position.x+=c.v*dt;c.o.children[0].position.y=Math.sin(t*9)*.006;for(const w of c.wh)w.rotation.z+=w.s*Math.abs(c.v)*dt/c.r;if(Math.abs(c.o.position.x)>21){c.v=0;c.t=rr(4,11);c.o.visible=false}}}
 W.nw=(W.nw??2)-dt;if(W.nw<0&&!W.quiet&&W.walk.length<(W.place?2:3)){W.nw=rr(3,8);const d=R()<.5?1:-1,who=stranger(seen().concat(W.bike?.v&&W.bike.p?W.bike.p.d.n:[]));if(who){const w=new Person(who,1);w.o.position.copy(B(-d*8.5,rr(3.5,3.85),0));w.o.rotation.y=d*Math.PI/2;w.v=d*rr(.75,1.15);w.walk=1;W.out.add(w.o);W.walk.push(w)}}
 for(let i=W.walk.length-1;i>=0;i--){const w=W.walk[i];w.o.position.x+=w.v*dt;w.update(dt);if(Math.abs(w.o.position.x)>9){w.dispose();W.walk.splice(i,1)}}
 const c=W.deco.cat;if(c)c[0].rotation.z=Math.sin(t*2.2)*.05;const l=W.deco.lantern;if(l)l.forEach((o,i)=>o.rotation.z=Math.sin(t*1.1+i)*.05)
 if(W.place&&W.cloth){for(const p of W.cloth){let f=0;for(const q of W.near||[]){const dz=q.z+6.30,dx=q.x-p.position.x;if(Math.abs(dz)<.45&&Math.abs(dx)<.34)f+=(q.d||-1)*(1-Math.abs(dz)/.45)*1.1}p.v+=(f-p.rotation.x)*dt*42-p.v*dt*5;p.rotation.x+=p.v*dt+Math.sin(t*1.3+p.position.x*3)*.0004}}
 const ch=W.deco.cheong;if(ch)ch.forEach((o,i)=>o.rotation.z=Math.sin(t*1.1+i)*.035)}

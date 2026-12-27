// the load screen: the saved shop as a little model on a stand. The inside is the real shop, the outside comes from tools/dio.py.
// Pressing "load" flies round the model, in through the open roof and into the eyes of the cook
import {THREE,E,B,V,glb,baked,canvasTex,clone,shadows,steam,R,rr,lerp,clamp} from './engine.js';
import {S,NPC,lvl,alOn} from './data.js';
import {Person,CREW} from './people.js';
import {H} from './hands.js';
import {W,setCar} from './world.js';
import {PAL,redo} from './engine.js';
const M=[null,null],LF=[null,['#ffc4d6','#ffdbe6','#f7a3bf'],['#6fae52','#8cc45f','#4b8a44'],['#f0a830','#e87f2a','#f6c84c']],BG=[['#4a4f86','#1b1d3c'],['#8a5a78','#33203c'],['#2f6a78','#12283c'],['#8a4c34','#32192a']];
// the alley round the shop melts into the sky some way off: the last step of its shader mixes in the picture behind it. In winter snow lies on whatever looks up
const FADE={bg:{value:null},res:{value:new THREE.Vector2()},c:{value:V()},snow:{value:0}};
const fade=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,{fb:FADE.bg,fr:FADE.res,fc:FADE.c,fs:FADE.snow});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fw,fn;').replace('#include <begin_vertex>','#include <begin_vertex>\nfw=(modelMatrix*vec4(position,1.)).xyz;fn=mat3(modelMatrix)*normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 fw,fn;uniform sampler2D fb;uniform vec2 fr;uniform vec3 fc;uniform float fs;').replace('#include <map_fragment>','#include <map_fragment>\nif(fs>0.&&fw.y>-.12){vec2 p=fw.xz;float q=sin(p.x*1.7+sin(p.y*1.3)*1.6)*sin(p.y*1.9+sin(p.x*.9)*1.4)+.5*sin(p.x*4.1+sin(p.y*3.3)*1.3)*sin(p.y*4.7+sin(p.x*2.9));float k=fw.y>.25?smoothstep(-.7,.0,q+.5):.8*smoothstep(.12,.5,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.97),k*smoothstep(.45,.75,normalize(fn).y));}')
  .replace('#include <dithering_fragment>','{float d=length((fw.xz-fc.xz)*vec2(1.,fw.z<fc.z?1.:1.25));vec3 b=sRGBTransferOETF(vec4(texture2D(fb,gl_FragCoord.xy/fr).rgb,1.)).rgb;gl_FragColor.rgb=mix(gl_FragColor.rgb,b,smoothstep(fc.y,fc.y*2.1,d));}\n#include <dithering_fragment>')};m.customProgramCacheKey=()=>'fade'};
const TR=['bug','caddy','bus','micro','rolls','ice','taxi','woody','van','fire','pick'];
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const Dio={on:0,spin:0,t:0,fly:0,cast:[],
 async load(p){if(M[p])return M[p];const g=await glb(`a/dio${p}.json`),o=new THREE.Group();o.sea=[];o.gr={};g.scene.updateMatrixWorld(true);
  for(const c of[...g.scene.children]){const q=new THREE.Group(),ms=[];c.traverse(x=>{if(x.isMesh)ms.push(x)});for(const x of ms){const m=x.material.clone();x.material=m;baked(m,null);if(/^d_(base2?|brass|btx)$/.test(m.name))x.visible=false;if(m.name==='d_bulb'||m.name==='d_fairy')m.emissiveIntensity*=.35;x.matrixAutoUpdate=false;x.matrix.copy(x.matrixWorld);q.add(x)}if(c.name.startsWith('sea'))o.sea[+c.name[3]]=q;if(c.name==='leaf')o.leaf=q;if(/^(lv\d|lan|dlv)$/.test(c.name))o.gr[c.name]=q;if(c.name==='dlv')q.position.copy(B(-2.5,1.15,-.03));o.add(q)}
  o.visible=false;E.scene.add(o);
  return M[p]=o},
 // the neighbours, the road and the trees round it
 async near_(p){let t=this.tw;if(!t){const g=await glb('a/town.json');t=this.tw=new THREE.Group();g.scene.updateMatrixWorld(true);for(const c of[...g.scene.children]){const q=new THREE.Group(),ms=[];c.traverse(x=>{if(x.isMesh)ms.push(x)});for(const x of ms){const m=x.material=x.material.clone();baked(m,null);fade(m);x.matrixAutoUpdate=false;x.matrix.copy(x.matrixWorld);q.add(x)}if(c.name==='leaf')t.leaf=q;t.add(q)}E.scene.add(t)}
  t.position.copy(B(0,p?0:-3.4,0));t.visible=true;t.leaf.visible=S.sn>0;if(S.sn)t.leaf.children.forEach((m,i)=>m.material.color.set(LF[S.sn][i%3]));FADE.snow.value=S.sn?0:1;FADE.c.value.copy(B(.2,p?3:0,17));return t},
 traffic(dt){const C=this.cars||=[{t:.2,d:1},{t:3,d:-1}];for(const c of C){if(S.gfx===2&&c.d<0)continue;if(!c.o){c.o=new THREE.Group();this.tw.add(c.o);c.o.visible=false}if(!c.v){if((c.t-=dt)>0)continue;this.nc=((this.nc??(R()*TR.length|0))+1)%TR.length;setCar(c,TR[this.nc]);c.v=c.d*rr(2.3,3.2);c.o.position.copy(B(-c.d*24,c.d>0?13.7:16.7,-.165));c.o.rotation.y=c.d>0?0:Math.PI;c.o.visible=true}
  c.o.position.x+=c.v*dt;for(const w of c.wh)w.rotation.z+=w.s*Math.abs(c.v)*dt/c.r;if(Math.abs(c.o.position.x)>25){c.v=0;c.t=rr(2,6);c.o.visible=false}}},
 // roof and near walls of the real shop are left out while it is looked at from outside
 cut(p,yes){const root=p?W.shop:W.stall;if(!root)return;const v=V(),out=p?(x,y,z)=>z>.012&&(z>2.84||(z>2.55&&y<1.2)||(x>2.97&&y>.7&&!(z<1.25&&y<1.66))||(y>6.2&&x>.56)||(x>2.55&&y>.48&&y<.66)):(x,y,z)=>z>2.6||(x>-.35&&(z>1.98&&y>1.2||z>1.88&&y>1.7));
  for(const m of root.children){if(!m.isMesh||m.matrixAutoUpdate||!m.geometry.index)continue;const g=m.geometry;if(!g.part){g.full||=g.index;const I=g.full.array,P=g.attributes.position,k=[],jar=m.name&&m.material.name.startsWith('h_jar');for(let i=0;i<I.length;i+=3){v.set(0,0,0);const q=V();for(let j=0;j<3;j++)v.add(q.fromBufferAttribute(P,I[i+j]));v.multiplyScalar(1/3).applyMatrix4(m.matrix);if(jar&&v.y<1.5?!(v.x>2.4&&v.z<-5.4):!out(v.x,-v.z,v.y))k.push(I[i],I[i+1],I[i+2])}g.part=new THREE.BufferAttribute(new I.constructor(k),1)}g.setIndex(yes?g.part:g.full)}
  if(!p){for(const s of root.children){if(s.isSprite)s.visible=!yes||s.position.x<-.3;else if(s.isMesh&&s.matrixAutoUpdate&&s.geometry.type==='PlaneGeometry'&&s.position.y>2.3)s.visible=!yes}}
  if(W.cloth)for(const c of W.cloth)c.visible=!W.yd;const l=W.deco.lantern;if(l)for(const o of l)o.visible=!yes||(p?o.position.x<.4:o.position.x<-.3)},
 // where the drums of the yard stand the model has a sign board and a summer parasol, and its front is closed: they make way
 room(o){const yes=!!W.yd;if(!!o.rm===yes)return;o.rm=yes;const v=V(),q=V();for(const g of o.children){if(g===o.leaf||g===o.dm)continue;for(const m of g.children){const G=m.geometry;if(!G.index)continue;if(!G.a0){G.a0=G.index;const I=G.a0.array,P=G.attributes.position,k=[];for(let i=0;i<I.length;i+=3){v.set(0,0,0);for(let j=0;j<3;j++)v.add(q.fromBufferAttribute(P,I[i+j]));v.multiplyScalar(1/3).applyMatrix4(m.matrix);const x=v.x,y=-v.z;if(v.y>.03&&x>1.15&&x<4.5&&y>7.55&&y<10.6&&!(x>2.7&&y<8.25&&v.y<.42)||y>6.2&&y<6.9&&Math.abs(x)<3.1&&v.y>.12&&v.y<2.5)continue;k.push(I[i],I[i+1],I[i+2])}G.a1=k.length===I.length?G.a0:new THREE.BufferAttribute(new I.constructor(k),1)}G.setIndex(yes?G.a1:G.a0)}}},
 // the shop's own floor was only finished where the cook can see it, so the model gets a whole one: the same boards with fresh light
 floor(){if(this.fl){this.fl.visible=true;return}const g=this.fl=new THREE.Group(),L=[[-1.62,3.15],[1.62,3.15],[-1.5,5.05],[1.5,5.05]],T=[[-1.62,3.15],[1.62,3.15],[-1.46,5.05],[1.46,5.05]],a=V(),b=V(),c=V(),n=V();
  for(const m of W.shop.children){if(!m.isMesh||!m.material.name.startsWith('w_f')||!m.geometry.index)continue;const G=m.geometry,I=(G.full||G.index).array,P=G.attributes.position,U=G.attributes.uv,p=[],u=[],q=[],k=[];
   for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]];[a,b,c].forEach((v,j)=>v.fromBufferAttribute(P,t[j]).applyMatrix4(m.matrix));if(Math.max(a.y,b.y,c.y)>.012||Math.min(a.y,b.y,c.y)<-.02)continue;n.subVectors(b,a).cross(c.clone().sub(a)).normalize();if(n.y<.7)continue;
    [a,b,c].forEach((v,j)=>{const x=v.x,y=m.material.name==='w_fb'&&v.z<-6.45?6.66:-v.z;p.push(x,v.y+.014,-y);u.push(U.getX(t[j]),U.getY(t[j]));q.push(0,1,0);let e=.72;for(const l of L)e+=.62*Math.exp(-((x-l[0])**2+(y-l[1])**2)/1.5);e*=.62+.38*ss(0,.7,Math.min(3.25-Math.abs(x),y-.45,6.6-y));k.push(Math.sqrt(e/8),Math.sqrt(e*.74/8),Math.sqrt(e*.46/8))})}
   if(!p.length)continue;const o=new THREE.BufferGeometry(),A=(k,v,s)=>o.setAttribute(k,new THREE.Float32BufferAttribute(v,s));A('position',p,3);A('uv',u,2);A('normal',q,3);A('color',k,3);const M=m.material.clone();M.lightMap=null;baked(M,null);const f=new THREE.Mesh(o,M);f.frustumCulled=false;g.add(f)}
  for(const[x,y]of T){const f=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.7).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:E.soft,color:'#1a0a04',transparent:true,opacity:.5,depthWrite:false}));f.position.copy(B(x,y,.018));g.add(f)}E.scene.add(g)},
 people(p){for(const q of this.cast)q.dispose();const L=this.cast=[],put=(d,x,y,r,o={})=>{const q=new Person(d,1);q.o.position.copy(B(x,y,p||o.in?0:-.045));q.o.rotation.y=r;Object.assign(q,o);q.update(.01);E.scene.add(q.o);L.push(q);return q};
  const nd=k=>({...NPC.find(n=>n.n===k)}),top=Object.entries(S.hearts).filter(([i,h])=>h>0&&NPC[i]).sort((a,b)=>b[1]-a[1]).map(([i])=>NPC[i].n),who=[...new Set([...top,'수진 씨','하린이','김 사장님','민준이','순자 할머니','다은이','박 할아버지','준호 씨'])];
  const l=lvl();
  this.me=put(CREW,0,-.12,Math.PI,{in:1});this.me.setMood('h');
  if(p){[[1.62,3.15,1],[1.62,3.15,-1],[1.46,5.05,1],[-1.46,5.05,-1]].slice(0,Math.max(2,l)).forEach(([x,y,s],i)=>{const q=put(nd(who[i]),x+s*.56,y,s>0?-Math.PI/2:Math.PI/2,{sit:1,ks:1,eat:1});q.setMood(i%2?'n':'h');const f=clone(['d_tb','d_t1','d_sd','d_em'][i]);f.position.copy(B(x+s*.16,y,.70));f.rotation.y=i;f.scale.setScalar(1.05);E.scene.add(f);q.food=f});
   // outside: somebody with a snack on the bench once the shop has one; nobody stands about in front of the door
   if(l>2&&!W.yd){const q=put(nd(who[4]||'다은이'),-2.62,7.50,0,{sit:1,ks:1,eat:1});q.setMood('h');q.o.position.y=.02}if(W.yd)[[-2.52,8.55,1],[-1.08,8.55,-1],[2.52,8.55,-1],[2.43,9.95,1]].slice(0,Math.max(2,l)).forEach(([x,y,s],i)=>{const q=put(nd(who[4+i]||'다은이'),x,y,s*Math.PI/2,{sit:1,ks:1,eat:i%2});q.setMood(i%2?'n':'h');q.o.position.y=-.1;const f=clone(['d_tb','d_em','d_sd','d_t1'][i]);f.position.copy(B(x+s*.5,y-.05,.648));E.scene.add(f);q.food=f});if(alOn().length)put(CREW,-.25,4.1,.4).setMood('h')}
  else [[.72,2.05],[-.05,2.02],[1.75,2.1],[2.4,2.55],[-.75,2.6]].slice(0,l+1).forEach(([x,y],i)=>{const q=put(nd(who[i]),x,y,[.12,0,-.15,-.2,.2][i]);q.setMood(i===1?'n':'h')});
  // passers-by on the pavement, some of them in pairs
  const y0=p?W.yd?10.95:10.35:6.6;[[-6.4,0,1,.95],[-7.1,.42,1,.95],[7.6,.55,-1,1.20],[13.5,.1,-1,1.05],[-15,.3,1,1.30]].slice(0,E.w<700||S.gfx===2?3:2+Math.min(3,l)).forEach(([x,y,d,v],i)=>{const q=put(nd(who[7-i]||'민준이'),x,y0+y,d*Math.PI/2,{walk:1});q.v=d*v;q.setMood(i%2?'n':'h')});
  const d=q=>{const f=q.food;q.dispose();f?.removeFromParent()};this.clear=()=>{L.forEach(d);this.cast=[]}},
 async show(){const p=S.place?1:0;this.p=p;const[o]=await Promise.all([this.load(p),this.near_(p)]);if(p&&S.f2&&!o.dm)await glb('a/dorm.json').then(g=>{const q=new THREE.Group(),ms=[];g.scene.updateMatrixWorld(true);g.scene.traverse(x=>{if(x.isMesh)ms.push(x)});for(const x of ms){const m=x.material=x.material.clone();baked(m,null);x.matrixAutoUpdate=false;x.matrix.copy(x.matrixWorld);q.add(x)}o.add(q);o.dm=q}).catch(e=>console.warn(e));if(o.dm)o.dm.visible=!!S.f2;W.liftAt?.();for(const q of M)if(q)q.visible=q===o;o.sea.forEach((q,i)=>q.visible=i===S.sn);if(o.leaf){o.leaf.visible=S.sn>0;if(S.sn)o.leaf.children.forEach((m,i)=>m.material.color.set(LF[S.sn][i%3]))}
  const lv=lvl();for(const k in o.gr)o.gr[k].visible=k==='lan'?!!S.up.lantern:k==='dlv'?!!S.dl&&!W.yd:lv>=+k[2];this.clear?.();this.people(p);if(p)this.room(o);this.cut(p,1);if(p)this.floor();else if(this.fl)this.fl.visible=false;H.L.show(false);H.R.show(false);H.L.root.visible=H.R.root.visible=false;
  this.hid=[E.sun.castShadow];const c=BG[S.sn];this.bg?.dispose();this.bg=canvasTex(512,512,(g,w)=>{const q=g.createRadialGradient(w*.5,w*.58,20,w*.5,w*.55,w*.72);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fillRect(0,0,w,w)});E.scene.background=this.bg;FADE.bg.value=this.bg;
  W.quiet=1;for(const w of W.walk)w.o.visible=false;W.street.visible=false;if(W.bike)W.bike.o.visible=false;W.snow.visible=false;this.on=1;this.fly=0;this.t=0;this.fit()},
 hide(){if(!this.on)return;this.on=0;E.cam.near=.03;E.cam.updateProjectionMatrix();this.fly=0;const o=M[this.p];o.visible=false;this.tw.visible=false;this.clear?.();this.cut(this.p,0);if(this.fl)this.fl.visible=false;E.scene.background=PAL;W.street.visible=true;W.snow.visible=true;W.quiet=0;for(const w of W.walk)w.o.visible=true;E.M.street.uniforms.k.value.setScalar(W.place?.95:1);redo()},
 // camera distance at which the whole stand fits between the title and the buttons
 // pc: the menu in a column on the right. pad: everything in one bar along the bottom. phone: menu below. low: a phone on its side
 dev(){const w=E.w,h=E.h,a=w/h;return document.body.dataset.dv=h<560&&a>1.2?'low':a<.8&&w<700?'phone':a>1.3&&w>=1000&&matchMedia('(hover:hover) and (pointer:fine)').matches?'pc':'pad'},
 fit(){const p=this.p,w=E.w,h=E.h,a=w/h,dv=this.dev(),low=dv==='low',pc=dv==='pc',T=this.T=p?[.2,3.5,1.35]:[.1,1.5,1.1];this.fov=a<.8?30:26;const top=low?.03:pc?.07:dv==='pad'?.125:.15,bot=low?.04:pc?.07:dv==='pad'?(a<1?.22:.17):Math.max(.30,238/h),sx=low?1.14:pc?2-820/w:dv==='phone'?2.06:1.86,f=Math.tan(this.fov*Math.PI/360);
  const az=this.az=p?.47:.44,el=this.el=.50;const P=p?[[-4.7,-2.5,-.6],[5.2,-2.5,-.6],[-4.7,9.9,-.6],[5.2,9.9,-.6],[-4.2,2.5,5.05],[-4.2,7.5,3.2],[4.55,-1.75,5.2],[-4.6,8.75,3.6]]:[[-4.3,-2.7,-.6],[4.5,-2.7,-.6],[-4.3,5.8,-.6],[4.5,5.8,-.6],[-3,0,3.4],[-3,1.7,3.4],[3.85,-2.1,4.7],[-4.1,4.55,3.5]];
  // right, up and forward of the camera in modelling space
  const F=[-Math.sin(az)*Math.cos(el),-Math.cos(az)*Math.cos(el),-Math.sin(el)],Rg=[-Math.cos(az),Math.sin(az),0],U=[-Math.sin(az)*Math.sin(el),-Math.cos(az)*Math.sin(el),Math.cos(el)],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  let lo=5,hi=90,q;for(let i=0;i<26;i++){const d=(lo+hi)/2;let x0=9,x1=-9,y0=9,y1=-9;for(const u of P){const v=[u[0]-T[0],u[1]-T[1],u[2]-T[2]],z=d+dot(v,F),x=dot(v,Rg)/z/f/a,y=dot(v,U)/z/f;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}q=[(x0+x1)/2,(y0+y1)/2];if(x1-x0>sx||y1-y0>2*(1-top-bot))lo=d;else hi=d}
  this.d=hi;this.off=[q[0]*w/2+(low?w*.20:pc?200:0),-q[1]*h/2+(bot-top)*h/2*1]},
 go(){this.fly=1e-4;return new Promise(ok=>this.done=ok)},
 // one frame; view() is where the cook will look
 step(dt,view){const p=this.p,T=this.T;this.t+=dt;E.wall+=dt;for(const q of this.cast){if(q.v){const o=q.o.position;o.x+=q.v*dt;if(Math.abs(o.x)>17)o.x=-Math.sign(q.v)*17}q.update(dt)}if(!this.fly||!this.inn)this.traffic(dt);
  if(R()<dt*5)steam(p?B(rr(-.2,.4)+1.1,.9,1.25):B(1.1,.9,1.25),.22,.22);if(R()<dt*4)steam(B(-1.38,.86,1.05),.22,.2);if(R()<dt*3)steam(B(-1.36,-.88,1.0),.22,.2);
  const c=E.cam;let az=this.az+Math.sin(this.t*.35)*.10+this.spin,el=this.el,d=this.d,tx=T[0],ty=T[1],tz=T[2],fov=this.fov,ox=this.off[0],oy=this.off[1];
  if(!this.fly){}else{const u=this.fly=Math.min(1,this.fly+dt/(this.fast?1.1:4.0)),a=ss(0,.72,u),b=ss(.06,.70,u);
   az=lerp(az,Math.PI,a);el=lerp(el,.98,a);d=lerp(1,3.1/d,b)*d;d=Math.exp(lerp(Math.log(this.d),Math.log(3.1),b));tx=lerp(tx,.35,b);ty=lerp(ty,.75,b);tz=lerp(tz,1.2,b);const k=ss(.10,.95,u);fov=lerp(fov,this.end.fov,k);ox*=1-k;oy=lerp(oy,this.end.oy,k)}
  const pos=B(tx+d*Math.sin(az)*Math.cos(el),ty+d*Math.cos(az)*Math.cos(el),tz+d*Math.sin(el)),q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(pos,B(tx,ty,tz),V(0,1,0)));
  if(this.fly){const v=view(),k=ss(.58,1,this.fly);pos.lerp(v.p,k);q.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(v.pit,v.yaw,0,'YXZ')),k);
   this.low=pos.y<2.36;if(this.fly>.60&&!this.inn){this.inn=1;this.u0=this.fly;E.M.street.uniforms.k.value.setScalar(W.place?.95:1)}
   if(this.me&&(this.fly>.80||pos.distanceTo(B(0,-.12,1.35))<1.15))this.me.o.visible=false;}
  c.position.copy(pos);c.quaternion.copy(q);c.fov=fov;
  // seen from afar the depth steps are coarse and thin layers flicker, so the near plane goes out with the camera
  c.near=Math.max(.03,(d-11)*.7);c.setViewOffset(E.w,E.h,ox,oy,E.w,E.h);c.updateProjectionMatrix();c.updateMatrixWorld();
  if(this.fly>=1){this.inn=0;this.shot?.dispose();this.shot=null;const f=this.done;this.fast=0;this.hide();f()}},
 // the model and the empty shop with its street, seen from the same place
 real(b){const p=this.p;this.cut(p,b&&this.low?0:1);M[p].visible=this.tw.visible=!b;if(p&&this.fl)this.fl.visible=!b;E.scene.background=b?PAL:this.bg;W.street.visible=W.snow.visible=b;for(const w of W.walk)w.o.visible=b;for(const q of this.cast){if(b)q.was=q.o.visible;q.o.visible=b?false:q.was;if(q.food)q.food.visible=!b}},
 // on the way down the stand melts into the real street: both are drawn from the moving camera and mixed
 draw(){const r=E.ren;r.getDrawingBufferSize(FADE.res.value);if(!this.inn||!this.on){r.render(E.scene,E.cam);return}
  const w=ss(this.u0,Math.min(.97,this.u0+.33),this.fly),z=r.getDrawingBufferSize(new THREE.Vector2());this.real(true);r.render(E.scene,E.cam);if(w<1){
   if(!this.shot||this.shot.image.width!==z.x||this.shot.image.height!==z.y){this.shot?.dispose();this.shot=new THREE.FramebufferTexture(z.x,z.y)}
   r.copyFramebufferToTexture(this.shot);this.real(false);r.render(E.scene,E.cam);
   const q=this.mix||=(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{t:{value:null},w:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform float w;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,w);}',transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));m.frustumCulled=false;const s=new THREE.Scene();s.add(m);s.m=m.material;return s})();
   q.m.uniforms.t.value=this.shot;q.m.uniforms.w.value=w;r.autoClear=false;r.render(q,E.cam);r.autoClear=true}else this.real(false)}};
addEventListener('cam',()=>{if(Dio.on&&!Dio.fly)Dio.fit()});

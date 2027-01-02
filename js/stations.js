// the six cooking stations. Each one: items() for the ingredient bar, hits[] to tap, tap(), update(), steps(), hint()
import {THREE,E,B,V,clone,geo,canvasTex,hitbox,shadows,Ring,tw,wait,arc,steam,spark,drops,snd,clamp,lerp,rr,R,ease} from './engine.js';
import {H} from './hands.js';
import {S,ING,FILC,open,inv,stOpen,GREENX} from './data.js';
import {tub} from './world.js';
export const G={hold:null,use:()=>true,add(){},pop(){},say(){},wants:()=>0,have:()=>0,burn(){},done:{}};   // filled in by game.js
const GREEN='#5fd36a',ORANGE='#ffab2e',WHITE='#ffffff',DARK='#6b3b2a';
const fast=k=>S.up[k]?.75:1;
export class Cook{ // raw -> just right -> still fine -> burnt
 constructor(need,green,ok){this.t=0;this.need=need;this.g=green*(S.up.timer?1.6:1)*GREENX();this.ok=ok}
 // in a fever the raw part goes faster, the green time stays as it is
 go(dt){this.t+=dt*(this.ph?1:E.hot||1)}
 get ph(){const t=this.t-this.need;return t<0?0:t<this.g?1:t<this.g+this.ok?2:3}
 ring(r){const p=this.ph,t=this.t-this.need;if(p===0)r.set(this.t/this.need,WHITE);else if(p===1)r.set(1-t/this.g*.999,GREEN,.05*Math.sin(E.t*7));else if(p===2)r.set(1-(t-this.g)/this.ok*.999,ORANGE,.12*Math.abs(Math.sin(E.t*9)));else r.set(1,DARK)}}
const Q=c=>c.ph===1?2:c.ph===2?1:0;         // quality 2 just right, 1 fine, 0 burnt
const word=(q,p)=>G.pop(q===2?'딱 좋아!':q===1?'괜찮아요':'앗, 탔어요',p,q===2?'good':q===1?'ok':'bad');
const smoke=p=>{E.t%.12<.02&&steam(p,.10,.32)};
export const food=(k,o={})=>{const g=clone(k);g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.castShadow=true}});g.scale.setScalar(o.s||1);return g};
const tintTo=(g,c)=>g.traverse(m=>{if(m.isMesh)m.material.color.set(c)});
const mixc=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),clamp(t));
// what a hand carries for every ingredient: [hand, tool, part, scale]
export const CARRY={bpb:['R','kettle'],stock:['R','kettle'],ketch:['R','bottle'],bean:['R','ladle','bean',1],cream:['R','ladle','cream',1],sea:['R','ladle','cream',1],sauce:['R','ladle','bean',1.2,'#d42a14'],egg:['R','ladle','bean',1.2,'#ffcf4d'],
 em:['L','tongs','skewer',1],tteok:['L','tongs','tteok',1.5],sheet:['L','tongs','sheet',1.6],cheese:['L','tongs','cheese',.9],bread:['L','tongs','bread',1.05],ham:['L','tongs','ham',1.05],cab:['L','tongs','cab',.9],kim:['L','tongs','kimraw',1.3],sq:['L','tongs','sqraw',1.2],ram:['L','tongs','noodle',1.25],shr:['L','tongs','shraw',1.1],sd:['L','tongs','roll',.6]};
const POOL={bean:'#6b2420',cream:'#ffe9a8',sea:'#ffe9a8',sauce:'#d32a12',egg:'#ffc93c'};
function scoop(k){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(.037,26,14),new THREE.MeshStandardMaterial({color:POOL[k],roughness:k==='bean'?.55:.2}));m.scale.set(1,k==='bean'||k==='cream'||k==='sea'?.62:.30,1);m.position.y=.020;g.add(m);if(k==='bean')for(let i=0;i<9;i++){const b=new THREE.Mesh(m.geometry,m.material),a=i*2.4,q=.008+.0026*i;b.scale.set(.26,.2,.2);b.position.set(Math.cos(a)*q,.043-.0012*i,Math.sin(a)*q);g.add(b)}return g}
const HELD={};
// kept and used again, so that picking something up builds nothing new
export const carried=k=>{const c=CARRY[k];if(!c||!c[2])return null;return HELD[k+(POOL[k]||'')]||=carry(k)};
function carry(k){const c=CARRY[k];if(c[1]==='ladle')return scoop(k);if(c[2]==='skewer'){const g=skewer();g.rotation.z=-.5;return g}const g=food(c[2],{s:c[3]});if(c[4])tintTo(g,c[4]);if(c[1]==='ladle')g.position.y=.004;return g}
export const skewer=()=>{const g=new THREE.Group();g.add(food('ecake'),food('stick'));return g};
// what a part-timer is using belongs to them (al) until they are done. Where there is only one pan or pot, a tap takes it over as it is
const BUSY={bp:'알바생이 굽고 있어요. 빈 틀을 써요',fr:'알바생이 튀기고 있어요. 옆 바구니를 써요',ts:'알바생이 굽고 있어요. 빈 자리를 써요'};
class Station{constructor(id,side,x){this.id=id;this.side=side;this.x=x;this.hits=[];this.g=new THREE.Group();E.scene.add(this.g)}
 hit(w,h,d,p,a,i){const m=hitbox(w,h,d,p,{st:this,a,i});E.scene.add(m);this.hits.push(m);return m}
 // timers that can be tapped in place of what they stand over
 rings(){return[]}
 // a small squash of the thing under the finger, in the very next picture
 bump(a,i){const o=this.thing?.(a,i);if(!o||o.bp_||!o.parent)return;const b=o.bp_=o.scale.clone();tw(.17,(e,t)=>{const k=Math.sin(Math.min(1,t*1.15+.15)*Math.PI);o.scale.set(b.x*(1+.05*k),b.y*(1-.16*k),b.z*(1+.05*k));if(t>=1){o.scale.copy(b);o.bp_=null}},'lin')}
 // a tap while the hand is still at work is kept and carried out as soon as it is free, as long as it still makes sense
 keep(a,i,pt){const q=this.kq||=[];if(q.length<4)q.push({a,i,pt,k:G.hold,t:E.t})}
 flush(){const q=this.kq;if(!q||!q.length)return;const e=q[0];if(E.t-e.t>.9||E.t<e.t||e.k!==G.hold){q.length=0;return}if(this.held(e))return;q.shift();if(this.again(e))this.tap(e.a,e.i,e.pt);else q.length=0}
 held(){return this.busy} again(){return false}
 reset(){} update(){} state(){return ''} shop(){}}
const got=k=>!!k&&(k in {bpb:1,stock:1,ketch:1}||inv(k)>0);
// ================= bungeoppang turntable =================
const MS=1.2,MR=.292,N=6;
const FILL={bean:'bp',cream:'bc',sea:'bs'},PUT={bean:'팥 넣기',cream:'슈크림'},paint=(o,c)=>o.traverse(m=>{if(m.isMesh){m.material.map=null;m.material.color.set(c);m.material.needsUpdate=true}});
// which filling the orders ask for most
const fill=()=>{let b='bean',v=0;for(const k in FILL)if(open(FILL[k])){const d=G.wants(FILL[k])-G.have(FILL[k]);if(d>v){v=d;b=k}}return b};
class Bung extends Station{
 constructor(){super('bp',1,0);const t=this.tt=new THREE.Group();t.position.copy(B(0,.88,1.028));this.g.add(t);const d=clone('tt');d.scale.set(1.07,1,1.07);shadows(d);t.add(d);this.rot=0;this.want=0;this.m=[];this.rackN=0;
  for(let i=0;i<N;i++){const a=i*Math.PI*2/N,g=new THREE.Group();g.position.set(Math.sin(a)*MR,.052,Math.cos(a)*MR);g.rotation.y=a;g.scale.setScalar(MS);t.add(g);const f=new THREE.Group();g.add(f);const lo=clone('mlo'),up=new THREE.Group(),l=clone('mup');up.position.set(0,0,-.112);up.add(l);up.rotation.x=-1.72;f.add(lo,up);shadows(f);
   const bat=food('batter'),bean=food('bean'),cream=food('cream'),sea=food('cream'),fish=food('fish');bean.position.y=cream.position.y=sea.position.y=.004;for(const o of[bat,bean,cream,sea,fish]){o.visible=false;f.add(o)}
   const ring=new Ring(t,V(Math.sin(a)*(MR+.0),.17,Math.cos(a)*MR),.078);this.m.push({i,a,g,f,up,bat,bean,cream,sea,fish,ring,st:0,fill:0,pour:0});
   const h=hitbox(.17,.05,.25,V(0,.03,.02),{st:this,a:'m',i});g.add(h);this.hits.push(h)}
  this.hit(.19,.05,.20,B(-.66,.84,1.035),'pick','bean');this.hc=this.hit(.19,.05,.20,B(-.66,1.04,1.035),'pick','cream');
  const bi=clone('b_bean');bi.position.copy(B(-.66,.84,.982));this.g.add(bi);this.cr=clone('b_cream');this.cr.position.copy(B(-.66,1.04,.982));this.g.add(this.cr);
  this.hs=this.hit(.19,.05,.20,B(-.66,1.24,1.035),'pick','sea');this.sr=clone('b_cream');this.sr.traverse(m=>{if(m.isMesh)m.material=m.material.clone()});this.sr.position.copy(B(-.66,1.25,.985));this.g.add(this.sr);this.sb=tub(.196,.196,.096);this.sb.position.copy(B(-.66,1.25,.955));this.g.add(this.sb);this.sc=-1;
  this.ket=clone('x_kettle');this.ket.position.copy(B(.56,.62,.952));this.ket.rotation.y=-2.5;shadows(this.ket);this.g.add(this.ket);this.hit(.24,.26,.24,B(.56,.62,1.07),'pick','bpb')}
 thing(a,i){return a==='m'&&!this.m[i].busy?this.m[i].f:null}
 cam(){return[B(0,-.17,1.70),B(0,.95,1.175)]}
 items(){return['bpb','bean',...(open('bc')?['cream']:[]),...(open('bs')?['sea']:[])]}
 reset(){this.cur=this.aim=null;this.m.forEach(m=>this.clear(m))}
 clear(m){m.al=null;m.g.visible=true;m.busy=0;m.land=m.next=0;m.st=0;m.fill=0;m.kind=null;m.ck=null;m.q=2;for(const k of['bat','bean','cream','sea','fish'])m[k].visible=false;m.up.rotation.x=-1.72;m.f.rotation.z=0;m.f.position.y=0;m.ring.set(null)}
 ang(m){let a=(m.a+this.rot)%(Math.PI*2);if(a>Math.PI)a-=Math.PI*2;if(a<-Math.PI)a+=Math.PI*2;return a}
 turn(d){this.want+=d*Math.PI*2/N;snd('clank',.35,.8)}
 bring(m){this.want-=Math.round(this.ang(m)/(Math.PI*2/N))*Math.PI*2/N;snd('clank',.3,.8)}
 rings(){return this.m.filter(m=>m.ck&&Math.abs(this.ang(m))<=1.75).map(m=>({r:m.ring,a:'m',i:m.i}))}
 world(m,y=.03){return m.g.localToWorld(V(0,y,.0))}
 async tap(a,i){if(a==='pick'){G.pick(i);return}
  const m=this.m[i];if(m.al){if(Math.abs(this.ang(m))>1.75)this.bring(m);G.say(BUSY.bp);return}if(m.busy){if(m.land)m.next=1;return}if(Math.abs(this.ang(m))>1.75){this.bring(m);return}
  const p=this.world(m),near=()=>.012+.03*(1-H.R.w);
  if(m.st===0){if(G.hold!=='bpb'){G.say('먼저 반죽 주전자를 들어요');G.flash('bpb')}return}   // pouring is a press: see press()
  if(m.st===1){const k=G.hold;if(!FILL[k]){G.say(open('bc')?'팥이나 슈크림을 골라 올려요':'팥을 골라 올려요');G.flash('bean');return}if(!G.use(k))return;m.busy=m.land=1;m.kind=FILL[k];
   // a tap while the filling still lands is kept and closes the mould right after
   await H.R.reach(p.clone().add(V(0,.06,0)),async()=>{const o=m[k];o.visible=true;snd('plop',.8);await tw(.12,(e,t)=>{o.scale.set(.6+.4*e,1.5-.5*e,.6+.4*e);o.position.y=.05*(1-e)+.004})},{rz:.7,d:near(),stay:0});m.st=2;m.busy=m.land=0;if(m.next){m.next=0;this.tap('m',i)}return}
  if(m.st===2){m.busy=1;await H.R.reach(this.world(m,.12),()=>{snd('clank',.7);return tw(.13,e=>m.up.rotation.x=-1.72*(1-e))},{stay:0,d:near()});steam(p,.12,.3);snd('sizzle',.35);m.st=3;m.ck=new Cook(6*fast('mold'),8,9);m.busy=0;return}
  if(m.st===3||m.st===4){const c=m.ck;if(c.ph===0){G.say(m.st===3?'아직 익는 중이에요':'거의 다 됐어요');return}m.busy=1;const q=Q(c);m.q=Math.min(m.q??2,q);
   if(m.st===3){word(q,p);if(q===2){snd('perfect',.4,1.1);spark(p,6)}await H.R.reach(this.world(m,.05),()=>{snd('clank',.6,1.2);const z=m.f.rotation.z;return tw(.27,(e,t)=>{m.f.rotation.z=z+Math.PI*e;m.f.position.y=Math.sin(t*Math.PI)*.075})},{stay:0,d:near()});m.st=4;m.ck=new Cook(5*fast('mold'),8,9);if(q===0)m.ck.t=99;snd('sizzle',.3);m.busy=0;return}
   word(m.q,p);const f=m.fish;f.visible=true;m.bat.visible=m.bean.visible=m.cream.visible=m.sea.visible=false;m.f.rotation.z=0;tintTo(f,this.col(m));snd('clank',.4,1.3);await tw(.11,e=>m.up.rotation.x=-1.72*e,'o');for(let k=0;k<4;k++)steam(p,.14,.3);snd(m.q?'perfect':'trash',.5);
   if(m.q===0){G.burn();await H.R.reach(p,()=>{f.visible=false;drops(p,8,[.2,.12,.1])})}
   else{if(m.q===2)spark(p,12);await H.R.reach(p,()=>{f.visible=false;G.add(m.kind,m.q,p)})}
   this.clear(m);m.busy=0}}
 col(m){return m.q===2?'#ffffff':m.q===1?'#d9a878':'#4a3428'}
 // finger down on a mould that can take the next step: the hand sets off at once, the step itself waits for the finger to lift (it may still turn into a swipe)
 down(a,i){const m=this.m[i];if(a!=='m'||m.busy||Math.abs(this.ang(m))>1.2)return;if(m.st===1?FILL[G.hold]&&inv(G.hold):m.st===2||m.st>2&&m.ck.ph>0)this.aim=m}
 off(){if(!this.aim)return;this.aim=null;H.R.home(.2)}
 // press and hold with the kettle: batter runs while the finger is down
 press(a,i){const m=this.m[i];if(a!=='m'||m.st!==0||m.busy||G.hold!=='bpb'||Math.abs(this.ang(m))>1.75)return false;if(!m.fill&&!G.use('bpb'))return true;this.cur=m;snd('pour',.8);return true}
 release(){this.off();const m=this.cur;if(!m)return;this.cur=null;H.R.home(.25);if(m.fill<.72){G.say('조금 더 부어요. 꾹 누르고 있으면 돼요');return}m.st=1;m.q=m.fill>1.16?1:2;const p=this.world(m,.08);if(m.fill>1.16)G.pop('넘쳤어요!',p,'ok');else{G.pop('딱 좋아!',p,'good');spark(p,5)}m.ring.set(null)}
 update(dt){const d=this.want-this.rot;this.rot+=d*Math.min(1,dt*11);if(Math.abs(d)>.03)this.tk=(this.tk||0)+dt;this.tt.rotation.y=this.rot;this.cr.visible=open('bc');this.hc.visible=open('bc');this.sr.visible=this.sb.visible=this.hs.visible=open('bs');if(this.sc!==S.sn){this.sc=S.sn;POOL.sea=FILC[S.sn];paint(this.sr,FILC[S.sn]);for(const m of this.m)paint(m.sea,FILC[S.sn])}this.ket.visible=G.hold!=='bpb';
  if(this.aim)H.R.follow(this.world(this.aim,this.aim.st===1?.09:this.aim.st===2?.12:.05),this.aim.st===1?.62:0);
  if(this.cur){const m=this.cur,p=this.world(m,.10);m.fill+=dt*1.05;H.R.follow(p,.62);const s=H.R.tipWorld();for(let k=0;k<2;k++)drops(V(p.x+rr(-.004,.004),p.y-rr(0,.05),p.z),1,[1,.93,.7],.05,.014);m.bat.visible=true;const f=clamp(m.fill);m.bat.scale.set(.35+.65*Math.sqrt(f),1,.35+.65*Math.sqrt(f));m.bat.position.y=-.013*(1-f);m.ring.set(clamp(m.fill/1.16),m.fill>1.16?ORANGE:m.fill>.72?GREEN:WHITE);if(m.fill>1.4)this.release()}
  for(const m of this.m){if(m.ck){const a=m.ck.ph;if(!m.busy)m.ck.go(dt);m.ck.ring(m.ring);const p=this.world(m,.05);if(R()<dt*(a===0?2:a===3?9:4))steam(p,.12,a===3?.35:.15);if(a!==m.ck.ph&&m.ck.ph===3)snd('nope',.5)}}}
 state(){let s='';for(const m of this.m)if(m.ck){const p=m.ck.ph;if(p===2)return'hot';if(p>0)s='ready';else s=s||'on'}return s}
 sound(){return this.m.some(m=>m.ck&&m.ck.ph<3)?.22:0}
 steps(){const f=this.hm||this.front(),s=f?f.st:0,k=f&&f.kind?Object.keys(FILL).find(x=>FILL[x]===f.kind):fill();return[['bpb','반죽 붓기',s>0],[k,PUT[k]||ING.sea.n,s>1],['close','덮기',s>2],['flip','뒤집기',s>3],['bp','꺼내기',false]]}
 front(){let b=null,v=9;for(const m of this.m){if(m.al)continue;const a=Math.abs(this.ang(m));if(a<v){v=a;b=m}}return b}
 hint(){this.hm=null;const near=this.m.filter(m=>Math.abs(this.ang(m))<1.2&&!m.busy),r=near.find(m=>m.ck&&m.ck.ph>0);if(r)return this.hm=r,{at:this.world(r,.05),t:r.st===3?'뒤집을 때예요!':'꺼낼 때예요!'};
  const c=near.find(m=>m.st===2);if(c)return this.hm=c,{at:this.world(c,.09),t:'눌러서 덮어요'};const b=near.find(m=>m.st===1);if(b){this.hm=b;const k=fill();return FILL[G.hold]?{at:this.world(b),t:'틀을 눌러 넣어요'}:{item:k,t:ING[k].n+' 고르기'}}
  const e=near.find(m=>m.st===0);if(e)return this.hm=e,G.hold==='bpb'?{at:this.world(e),t:'꾹 눌러서 반죽을 부어요'}:{item:'bpb',t:'반죽 주전자 들기'};return{turn:1,t:'빈 틀이 앞으로 오게 돌려요'}}}
// ================= fish cake tank =================
export const liquid=(w,d,col,o={})=>{const n=E.nrm||(E.nrm=(()=>{const t=canvasTex(128,128,(g,s)=>{const I=g.createImageData(s,s);const h=(x,y)=>Math.sin(x*6.283*2/s+Math.sin(y*6.283/s)*1.7)+Math.sin(y*6.283*3/s+Math.sin(x*6.283*2/s)*1.3)*.7;for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=(y*s+x)*4,a=(h(x+1,y)-h(x-1,y))*5,b=(h(x,y+1)-h(x,y-1))*5;I.data[i]=128-a*50;I.data[i+1]=128+b*50;I.data[i+2]=235;I.data[i+3]=255}g.putImageData(I,0,0)},1);t.colorSpace=THREE.NoColorSpace;return t})());
 const nm=n.clone();nm.wrapS=nm.wrapT=THREE.RepeatWrapping;nm.repeat.set(w*3.2,d*3.2);nm.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({color:col,roughness:.14,metalness:0,normalMap:nm,normalScale:new THREE.Vector2(.35,.35),transparent:true,opacity:o.a??.86,envMapIntensity:1.1}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.nm=nm;m.renderOrder=1;return m};
class Tank extends Station{
 constructor(){super('em',1,-1.38);const c=B(-1.38,.86,0);this.L=liquid(.575,.445,'#d9a24a',{a:.80});this.L.position.set(c.x,.965,c.z);this.g.add(this.L);this.s=[];
  for(let i=0;i<6;i++){const p=V(c.x-.20+(i%3)*.20,.955,c.z+(i<3?-.095:.095)),r=new Ring(this.g,p.clone().add(V(0,.21,0)),.068);this.s.push({p,r,o:null})}
  for(let i=0;i<4;i++){const r=food('radish');r.position.set(c.x-.24+i*.16,.957,c.z+(i%2?.19:-.19));r.rotation.y=i*1.3;this.g.add(r);const k=food('kelp');k.position.set(c.x-.16+i*.13,.960,c.z+(i%2?-.185:.18));k.rotation.y=i;this.g.add(k)}
  for(let i=0;i<9;i++){const o=food('onion');o.scale.setScalar(1.3);o.position.set(c.x+rr(-.25,.25),.967,c.z+rr(-.2,.2));this.g.add(o)}
  // tray of raw skewers at the right of the tank
  this.raw=[];for(let i=0;i<8;i++){const k=skewer();k.rotation.set(Math.PI/2,0,Math.PI/2+.05*(i%2));k.position.copy(B(-.92,.70+(i%4)*.065,.975+(i>>2)*.03));shadows(k);this.g.add(k);this.raw.push(k)}
  this.hit(.30,.14,.42,B(-.92,.82,.99),'pick','em');this.hit(.62,.26,.48,V(c.x,1.03,c.z),'tank')}
 cam(){return[B(-1.30,-.10,1.66),B(-1.28,.95,1.225)]}
 items(){return['em']}
 rings(){return this.s.filter(s=>s.c&&s.c.ph).map(s=>({r:s.r,a:'tank',p:s.p}))}
 reset(){this.s.forEach(s=>{if(s.o)s.o.removeFromParent();s.al=null;s.o=null;s.c=null;s.r.set(null);s.busy=0})}
 async tap(a,i,pt){if(a==='pick'){G.pick(i);return}
  // the finger meets the front of the tank's box; what it points at is the skewer behind that, from the broth up to the stick
  const o_=E.cam.getWorldPosition(V()),d_=pt.clone().sub(o_),far=(s,y)=>{const k=(y-o_.y)/d_.y;return Math.hypot(o_.x+d_.x*k-s.p.x,o_.z+d_.z*k-s.p.z)},off=s=>Math.min(far(s,.97),far(s,1.03),far(s,1.09));
  const near=(f)=>this.s.filter(f).sort((x,y)=>far(x,.99)-far(y,.99))[0];const rd=this.s.filter(s=>s.c&&s.c.ph>0&&!s.busy).sort((x,y)=>off(x)-off(y))[0];
  if(rd&&(G.hold!=='em'||off(rd)<.085||!near(s=>!s.o))){const s=rd;s.busy=1;const hand=G.hold==='em'?H.R:H.R;await hand.reach(s.p.clone().add(V(0,.13,0)),async()=>{const q=Q(s.c)||1;s.r.set(null);const o=s.o;snd('dip',.7);drops(s.p,6,[.95,.75,.35],.4);await tw(.07,e=>o.position.y=s.p.y+.035+.10*e,'o');o.removeFromParent();s.o=null;s.c=null;G.pop(q===2?'딱 좋아!':'푹 익었어요',s.p,q===2?'good':'ok');G.add('em',q,s.p.clone().add(V(0,.15,0)))});s.busy=0;return}
  if(G.hold!=='em'){const e=near(s=>s.o&&!s.al);G.say(e?'국물이 배는 중이에요':'어묵꼬치를 골라요');if(!e)G.flash('em');return}
  const s=near(s=>!s.o&&!s.busy);if(!s){G.say('육수통이 꽉 찼어요');return}if(!G.use('em'))return;s.busy=1;
  await H.L.reach(s.p.clone().add(V(0,.16,0)),async()=>{const o=s.o=skewer();o.position.copy(s.p).add(V(0,.13,0));o.rotation.set(rr(-.12,.12),rr(0,3),rr(-.16,.16));this.g.add(o);shadows(o);await tw(.12,e=>o.position.y=s.p.y+.13-.095*e,'i');snd('dip',.8);drops(s.p,9,[.95,.75,.35],.5);s.c=new Cook(6.5,45,30)});s.busy=0}
 update(dt){const t=E.t;this.L.nm.offset.set(t*.03,t*.021);if(R()<dt*5)steam(V(this.L.position.x+rr(-.24,.24),.98,this.L.position.z+rr(-.18,.18)),.15,.13);
  for(const s of this.s)if(s.c){if(s.c.t<s.c.need+s.c.g+20)s.c.go(dt);s.c.ring(s.r);if(s.o&&!s.busy)s.o.position.y=s.p.y+.035+Math.sin(t*2+s.p.x*9)*.003}
  const n=Math.min(8,inv('em'));this.raw.forEach((k,i)=>k.visible=i<n)}
 state(){return this.s.some(s=>s.c&&s.c.ph)?'ready':this.s.some(s=>s.c)?'on':''}
 sound(){return .12}
 steps(){const r=this.s.some(s=>s.c),d=this.s.some(s=>s.c&&s.c.ph);return[['em1','꼬치 담그기',r],['wait','국물 배기',d],['tongs','건져 담기',false]]}
 hint(){const r=this.s.find(s=>s.c&&s.c.ph);const e=this.s.find(s=>!s.o);if(r&&G.wants('em')>G.have('em'))return{at:r.p.clone().add(V(0,.1,0)),t:'다 됐어요. 눌러서 건져요'};if(e)return G.hold==='em'?{at:e.p,t:'육수에 담가요'}:{item:'em',t:'어묵꼬치 고르기'};return r?{at:r.p,t:'눌러서 건져요'}:{t:'국물이 배는 중이에요'}}}
// cheese has to look like cheese beside the pale noodles: a warmer yellow on everything in the tray that is not the black box
const yel=o=>o.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.color;m.material=m.material.clone();if(!a){m.material.color.multiply(new THREE.Color('#ffd040'));return}m.geometry=m.geometry.clone();const c=a.clone();for(let i=0;i<c.count;i++)if(c.getX(i)>.3&&c.getZ(i)<c.getX(i)*.97)c.setXYZ(i,c.getX(i),c.getY(i)*.84,c.getZ(i)*.25);m.geometry.setAttribute('color',c)});
// ================= tteokbokki pan =================
const PX=-1.36,PY=-.88;
class Pan extends Station{
 constructor(){super('tb',-1,PX);const c=this.c=B(PX,PY,0);this.L=liquid(.695,.465,'#e8c58a',{a:.94});this.L.position.set(c.x,.84,c.z);this.L.visible=false;this.g.add(this.L);
  const inst=(k,n,s,col)=>{const m=new THREE.InstancedMesh(geo(k),new THREE.MeshStandardMaterial({vertexColors:true,color:'#fff',roughness:.25,envMapIntensity:1}),n);m.count=0;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.s=s;m.q=[];for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt((i+.5)/n);m.q.push({x:Math.cos(a)*r*.30,z:Math.sin(a)*r*.19,a:rr(0,6),t:rr(-.25,.25),y:.3,d:i%2*.008})}this.g.add(m);return m};
  this.tk=inst('tteok',34,1.42);this.sh=inst('sheet',18,1.5);this.on=inst('onion',16,1.3);this.ch=inst('cheese',10,.62);this.nd=null;this.inst=inst;
  for(const [k,b] of[['sheet','fish'],['tteok','tteok'],['sauce','sauce'],['cheese','cheese2']]){const x={fish:-1.70,tteok:-1.50,sauce:-1.30,cheese2:-1.10}[b],o=clone('b_'+b);o.position.copy(B(x,-1.41,1.011));o.rotation.y=Math.PI;this.g.add(o);const h=this.hit(.19,.16,.24,B(x,-1.41,1.05),'pick',k);if(k==='cheese'){this.cb=o;this.chit=h;yel(o)}}
  this.ket=clone('x_kettle');this.ket.position.copy(B(-1.92,-.72,.902));this.ket.rotation.y=.6;shadows(this.ket);this.g.add(this.ket);this.hit(.24,.28,.24,B(-1.92,-.72,1.02),'pick','stock');
  this.hit(.74,.12,.50,V(c.x,.90,c.z),'pan');this.ring=new Ring(this.g,V(c.x,1.13,c.z-.12),.10);this.plates=[];for(let i=0;i<4;i++){const p=clone('plate');p.position.copy(B(-.86,-.62,.905+i*.012));this.g.add(p)}this.reset()}
 shop(){if(this.nd)return;this.nd=this.inst('noodle',7,1.55);this.nd.q.forEach((q,i)=>{q.d=.004+i%3*.007;q.t*=.4});const o=this.rb=clone('b_ram');o.position.copy(B(-.90,-1.41,1.011));o.rotation.y=Math.PI;this.g.add(o);this.rhit=this.hit(.19,.16,.24,B(-.90,-1.41,1.05),'pick','ram')}
 get all(){return[this.tk,this.sh,this.on,this.ch,...(this.nd?[this.nd]:[])]}
 get kind(){return this.cheese?'tc':this.ram?'rb':'tb'}
 top(k){const f=n=>G.wants(n)-G.have(n);if(this.cheese||this.ram||(this.serv!==this.max&&f('tb')>0))return null;const l=[['cheese','tc'],['ram','rb']].filter(([i,n])=>open(n)&&f(n)>0).sort((a,b)=>f(b[1])-f(a[1]));return l[0]?.[0]}
 cam(){return[B(PX,.14,1.66),B(PX,-.93,.965)]}
 items(){return['stock','sauce','tteok','sheet',...(open('tc')?['cheese']:[]),...(open('rb')?['ram']:[])]}
 reset(){Object.assign(this,{al:null,has:{},stir:0,ck:null,serv:0,cheese:0,ram:0,lev:0,red:0,spin:0,cur:false,busy:0});this.L.visible=false;for(const m of this.all)m.count=0;this.ring.set(null)}
 get left(){return this.ck?this.serv/this.max:1}
 get ready(){const h=this.has;return h.stock&&h.sauce&&h.tteok&&h.sheet}
 at(pt,y=.95){const c=this.c;return V(clamp(pt?.x??c.x,c.x-.27,c.x+.27),y,clamp(pt?.z??c.z,c.z-.16,c.z+.16))}
 async tap(a,i,pt){if(a==='pick'){G.pick(i);return}if(this.al)this.al.take();if(this.busy){this.keep(a,i,pt);return}const k=G.hold,h=this.has,p=this.at(pt);
  // noodles and cheese go in at any time once there is broth, also over what is left in the pan
  if((k==='ram'||k==='cheese')&&!h.stock){G.say('육수를 먼저 부어요');G.flash('stock');return}
  if(k==='ram'){if(this.cheese||this.ram){G.say(this.cheese?'치즈떡볶이에는 넣을 수 없어요. 다 퍼 담고 새로 끓여요':'라면사리는 이미 들어 있어요');G.pick(null);return}if(!G.use(k))return;this.busy=1;await H.L.reach(p,()=>{this.ram=1;this.nd.count=Math.ceil(7*this.left);this.nd.q.forEach(q=>q.y=.25+R()*.2);snd('plop');drops(V(p.x,.89,p.z),8,[.8,.2,.08],.4)});G.pick(null);this.busy=0;return}
  if(k==='cheese'){if(this.cheese||this.ram){G.say(this.ram?'라볶이에는 넣을 수 없어요. 다 퍼 담고 새로 끓여요':'치즈는 이미 들어 있어요');G.pick(null);return}if(!G.use(k))return;this.busy=1;await H.L.reach(p,()=>{this.cheese=1;this.ch.count=Math.round(10*this.left);this.ch.q.forEach(q=>q.y=.25+R()*.2);snd('plop')});G.pick(null);this.busy=0;return}
  if(k&&['stock','sauce','tteok','sheet'].includes(k)&&!h[k]){if(k!=='stock'&&!h.stock){G.say('육수를 먼저 부어요');G.flash('stock');return}if(k==='stock')return;if(!G.use(k))return;this.busy=1;const hd=k==='sauce'?H.R:H.L;
   await hd.reach(p,()=>{h[k]=1;snd(k==='sauce'?'scoop':'plop',.9);drops(V(p.x,.89,p.z),10,k==='sauce'?[.8,.13,.05]:[.95,.8,.5],.5);const m=k==='tteok'?this.tk:k==='sheet'?this.sh:null;if(m){m.count=m.q.length;m.q.forEach(q=>q.y=.22+R()*.25)}if(k==='sheet'){this.on.count=16;this.on.q.forEach(q=>q.y=.3+R()*.2)}},{rz:k==='sauce'?.9:0});
   this.busy=0;return}
  if(this.ck&&this.ck.ph>0&&this.serv>0){this.busy=1;const q=this.ck.ph===1?2:1;await H.R.reach(V(p.x,.93,p.z),async()=>{snd('scoop',.9);await tw(.03,()=>{});this.serv--;G.pop(q===2?'딱 좋아!':'졸아서 진해요',p,q===2?'good':'ok');G.add(this.kind,q,p);const f=this.serv/this.max;this.tk.count=Math.round(34*f);this.sh.count=Math.round(18*f);this.on.count=Math.round(16*f);this.ch.count=this.cheese?Math.round(10*f):0;if(this.nd)this.nd.count=this.ram?Math.ceil(7*f):0},{rz:-.3});if(this.serv<=0)this.reset();this.busy=0;return}
  if(!h.stock){G.say('육수 주전자를 들고 꾹 눌러 부어요');G.flash('stock');return}
  if(!this.ready){const m=['sauce','tteok','sheet'].find(x=>!h[x]);G.say(ING[m].n+' 넣을 차례예요');G.flash(m);return}
  if(this.ck)G.say('보글보글 끓는 중이에요')}
 again(){const k=G.hold,h=this.has;return !!(this.ck&&this.ck.ph>0&&this.serv>0&&k!=='ram'&&k!=='cheese')||['sauce','tteok','sheet'].includes(k)&&h.stock&&!h[k]&&got(k)||(k==='ram'||k==='cheese')&&h.stock&&!this.ram&&!this.cheese&&got(k)}
 press(a,i,pt){if(a==='pan'&&this.al)this.al.take();if(a!=='pan'||this.busy)return false;if(G.hold==='stock'&&!this.has.stock){this.pour=1;snd('pour',.9);this.pt=this.at(pt);return true}if(this.ready&&!this.ck){if(G.hold==='ram'||G.hold==='cheese')return false;if(G.hold)G.pick(null);this.cur=true;this.pt=this.at(pt);this.lp=null;return true}return false}
 drag(pt){if(!pt)return;this.pt=this.at(pt)}
 release(){if(this.pour){this.pour=0;H.R.home()}if(this.cur){this.cur=false;H.R.home();if(this.stir<1)G.say('원을 그리며 더 저어요')}}
 update(dt){const t=E.t,c=this.c;this.ket.visible=G.hold!=='stock';this.cb.visible=this.chit.visible=open('tc');if(this.nd)this.rb.visible=this.rhit.visible=open('rb');
  if(this.pour){const p=V(this.pt.x,1.0,this.pt.z);H.R.follow(p,.62);this.lev=Math.min(1,this.lev+dt*.85);for(let k=0;k<3;k++)drops(V(p.x+rr(-.004,.004),p.y-rr(0,.1),p.z),1,[.95,.82,.55],.06,.015);if(this.lev>=1){this.has.stock=1;this.pour=0;H.R.home();G.pop('딱 좋아!',p,'good');G.pick(null)}}
  if(this.cur){const a=t*5.2,auto=V(Math.cos(a)*.085,0,Math.sin(a)*.05),p=this.pt.clone().add(auto);p.y=.90;H.R.follow(p,.25);const mv=this.lp?this.lp.distanceTo(this.pt):0;this.lp=this.pt.clone();this.stir+=dt*.42+mv*.9;this.spin=Math.min(3.2,this.spin+dt*6);if(!this.sn||t-this.sn>.5){this.sn=t;snd('scoop',.4,.8)}this.ring.set(clamp(this.stir),GREEN);
   if(this.stir>=1){this.cur=false;H.R.home();this.ck=new Cook(7*fast('fire'),45,40);this.max=this.serv=S.up.panbig?6:4;snd('perfect',.5);G.pop('잘 섞였어요!',p,'good')}}
  this.spin*=Math.exp(-dt*1.4);this.L.visible=this.lev>.02;this.L.position.y=lerp(.838,.897,this.lev)-(this.ck?(1-this.serv/this.max)*.035:0);const y=this.L.position.y;
  this.red+=((this.has.sauce?(this.ck?1:.35+.65*this.stir):0)-this.red)*Math.min(1,dt*2.4);const boil=this.ck?1:this.has.stock?.4:0;this.L.material.color.copy(mixc('#e6bf7c','#c22a10',this.red));this.L.material.roughness=lerp(.1,.2,this.red);this.L.nm.offset.x+=dt*(.03+this.spin*.12);this.L.nm.offset.y+=dt*.04*boil;
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=V();for(const m of this.all){if(!m.count)continue;m.material.color.copy(m===this.on?new THREE.Color('#fff'):m===this.ch?mixc('#ffd23a','#ffbe2a',this.red*.4):m===this.nd?mixc('#ffe2a0','#f79a3c',this.red*.8):mixc('#ffffff',m===this.tk?'#ff7a45':'#ff8c55',this.red*.9));
   for(let i=0;i<m.count;i++){const o=m.q[i],w=this.spin*dt*(1-.4*Math.hypot(o.x/.3,o.z/.19)),x=o.x,z=o.z*1.55;o.x=x*Math.cos(w)-z*Math.sin(w);o.z=(x*Math.sin(w)+z*Math.cos(w))/1.55;o.a-=w;const ty=(m===this.on?.016:m===this.ch?.018:.004)+o.d;o.y+=(ty-o.y)*Math.min(1,dt*7);e.set(o.t+Math.sin(t*3+i)*.05*boil,o.a,o.t*.6);q.setFromEuler(e);sc.setScalar(m.s);M.compose(V(c.x+o.x,y+o.y+Math.sin(t*4+i*1.7)*.0022*boil,c.z+o.z),q,sc);m.setMatrixAt(i,M)}m.instanceMatrix.needsUpdate=true}
  if(boil&&R()<dt*14*boil){const x=c.x+rr(-.3,.3),z=c.z+rr(-.2,.2);if(R()<.4)steam(V(x,y+.02,z),.16,.15);else drops(V(x,y+.004,z),1,this.red>.4?[.85,.2,.08]:[.95,.85,.6],.16,.012)}
  if(this.al)this.ring.set(null);else if(this.ck){this.ck.go(dt);if(this.ck.ph===3)this.ck.t=this.ck.need+this.ck.g+1;this.ck.ring(this.ring)}else if(!this.cur&&!this.stir)this.ring.set(null)}
 state(){return this.al?'on':this.ck?(this.ck.ph>0?'ready':'on'):this.lev>0?'on':''}
 sound(){return this.ck?.3:this.has.stock?.14:0}
 steps(){const h=this.has,q=[['bpb','육수',h.stock],['sauce','양념장',h.sauce],['tteok','떡',h.tteok],['sheet','어묵',h.sheet],['ladle','젓기',!!this.ck]];if(this.cheese||(open('tc')&&G.wants('tc')>G.have('tc')))q.push(['cheese','치즈',this.cheese]);if(!this.cheese&&(this.ram||(open('rb')&&G.wants('rb')>G.have('rb')&&this.top()!=='cheese')))q.push(['ram','라면사리',this.ram]);q.push([this.kind,'퍼 담기',false]);return q}
 hint(){if(this.al)return{t:'알바생이 끓이고 있어요'};const h=this.has,P=V(this.c.x,.93,this.c.z);for(const k of['stock','sauce','tteok','sheet'])if(!h[k])return G.hold===k?{at:P,t:k==='stock'?'꾹 눌러서 육수를 부어요':'판을 눌러 넣어요'}:{item:k,t:(k==='stock'?'육수 주전자':ING[k].n)+' 고르기'};if(!this.ck)return{at:P,t:'꾹 누르고 빙글빙글 저어요'};const tp=this.top();if(tp)return G.hold===tp?{at:P,t:tp==='ram'?'라면사리를 넣어요':'치즈를 올려요'}:{item:tp,t:ING[tp].n+' 고르기'};return this.ck.ph?{at:P,t:`눌러서 퍼 담아요 (${this.serv}접시)`}:{t:'보글보글 끓는 중이에요'}}}
// ================= toast griddle + assembly board =================
const GX=.10,GY=-.92,TS=1.32;
class Toast extends Station{
 constructor(){super('ts',-1,-.06);this.y=.914;const mk=(x,y,k)=>{const p=B(x,y,this.y);const r=new Ring(this.g,p.clone().add(V(0,.075,-.03)),.066);return{p,r,k,o:null,c:null,st:0}};
  this.sl=[mk(.40,-.79,'bread'),mk(.40,-1.03,'bread'),mk(.225,-.79,'bread'),mk(.225,-1.03,'bread'),mk(.035,-.80,'egg'),mk(.035,-1.03,'egg'),mk(-.165,-.80,'ham'),mk(-.165,-1.03,'ham')];
  this.sl.forEach((s,i)=>{if(s.k==='egg'){const r=s.ring=clone('ring');r.scale.set(TS,1.15,TS);r.rotation.y=Math.PI;r.position.copy(s.p);shadows(r);this.g.add(r)}this.hit(.168,.034,.215,s.p.clone().add(V(0,.012,0)),'slot',i)});
  for(const[k,x]of[['bread',-.62],['egg',-.42],['cab',-.22],['ham',.62],['cheese',.82]]){const o=clone('b_'+k);o.position.copy(B(x,-1.41,1.011));o.rotation.y=Math.PI;this.g.add(o);const h=this.hit(.19,.18,.24,B(x,-1.41,1.06),'pick',k);if(k==='cheese')yel(o);if(k==='ham'||k==='cheese')(this.opt||=[]).push([o,h])}
  const kb=clone('x_bottle');kb.position.copy(B(-.84,-1.02,1.013));kb.rotation.z=0;shadows(kb);this.kb=kb;this.g.add(kb);this.hit(.14,.24,.14,B(-.84,-1.02,1.02),'pick','ketch');
  this.bp=B(-.56,-.80,.926);this.hit(.32,.16,.38,this.bp.clone().add(V(0,.05,0)),'board');this.st=[];this.top=0;this.bg=new THREE.Group();this.bg.position.copy(this.bp);this.g.add(this.bg);
  // plates in front of the griddle: what is done waits here until it is its turn on the board
  this.wt=[.235,.045,-.145].map((x,i)=>{const p=B(x,-.585,this.y+.004),d=clone('plate');d.position.copy(p);d.scale.setScalar(.86);d.visible=false;shadows(d);this.g.add(d);const w={p:p.clone().add(V(0,.012,0)),d,k:null,o:null,q:2,busy:0};w.h=this.hit(.18,.09,.18,p.clone().add(V(0,.03,0)),'wait',i);w.h.visible=false;return w})}
 rings(){return this.sl.map((s,i)=>({r:s.r,a:'slot',i,p:s.p}))}
 waits(k){return this.wt.filter(w=>w.k===k).length}
 // from a plate to the board
 async take(w){this.busy=w.busy=1;const{k,q,o,p}=w;await H.R.reach(p.clone().add(V(0,.012,0)),()=>{o.removeFromParent();w.o=w.k=null;snd('clank',.25,1.4)},{rz:-.2});w.busy=0;await this.lay(k,q,p);this.busy=0}
 thing(a,i){return a==='board'?this.bg:a==='slot'&&!this.sl[i].busy?this.sl[i].o:a==='wait'?this.wt[i].o:null}
 again(){const k=G.hold;if(['cheese','cab','ketch'].includes(k))return this.can(k)&&got(k);const n=this.next();return this.sl.some(s=>s.k===n&&this.rdy(s))}
 cam(){return[B(-.08,.16,1.68),B(-.08,-.93,.955)]}
 items(){return['bread','egg','cab','ketch',...(open('t2')?['ham','cheese']:[])]}
 reset(){for(const s of this.sl){if(s.o)s.o.removeFromParent();s.al=null;s.o=s.c=null;s.st=0;s.r.set(null);s.busy=0}for(const w of this.wt){w.o?.removeFromParent();w.o=w.k=null;w.busy=0}this.busy=0;this.clearB()}
 clearB(){this.bg.clear();this.st=[];this.top=0;this.q=2}
 has(k){return this.st.includes(k)}
 next(){const s=this.st;if(!s.length)return'bread';if(!this.has('egg'))return'egg';const ham=open('t2')&&(this.has('ham')||G.wants('t2')>G.have('t2'));if(ham&&!this.has('ham'))return'ham';if(this.has('ham')&&!this.has('cheese'))return'cheese';if(!this.has('cab'))return'cab';if(!this.has('ketch'))return'ketch';return'bread'}
 can(k){if(k==='bread')return!this.st.length||this.has('egg');if(!this.st.length)return false;if(k==='egg')return!this.has('egg');return this.has('egg')&&!this.has(k)}
 async lay(k,q,from){const part={bread:'bread',egg:'eggp',ham:'ham',cheese:'cheese',cab:'cab',ketch:'ketch'}[k],hgt={bread:.020,egg:.016,ham:.008,cheese:.006,cab:.012,ketch:.004}[k]*TS,o=food(part,{s:TS*.98});const closing=k==='bread'&&this.st.length>0;if(k==='bread')tintTo(o,q===2?'#f3bd72':q===1?'#c98a4a':'#5a3a26');if(k==='egg')tintTo(o,q===2?'#fff':'#e0b070');
  this.st.push(k);this.q=Math.min(this.q??2,q);const y=this.top+hgt/2+(k==='cheese'?.004:0);this.top+=hgt;const to=V(0,y,0);o.position.copy(from?this.bg.worldToLocal(from.clone()):V(0,y+.16,0));o.rotation.y=rr(-.05,.05);this.bg.add(o);await arc(o,to,from?.24:.11,from?.16:0);snd('plop',.6);
  if(closing){if(!this.has('cab')||!this.has('ketch'))this.q=Math.min(this.q,1);const p=this.has('ham')&&this.has('cheese')?'t2':'t1';spark(this.bp,14);snd('perfect',.7);word(this.q,this.bp);await wait(.18);const b=this.bp.clone().add(V(0,.06,0)),qq=this.q;this.clearB();G.add(p,qq,b)}}
 async tap(a,i,pt){if(a==='pick'){G.pick(i);return}const k=G.hold;
  if(a==='wait'){const w=this.wt[i];if(!w.k||w.busy||this.busy)return;if(!this.can(w.k)){G.say(this.has(w.k)?'지금 토스트를 다 만들면 올릴 수 있어요':w.k==='egg'?'빵을 먼저 깔아요':'계란을 먼저 올려요');return}await this.take(w);return}
  if(a==='board'){if(this.busy){this.keep(a,i,pt);return}if(['cheese','cab','ketch'].includes(k)){if(!this.can(k)){G.say(this.has(k)?'이미 올렸어요':'빵과 계란을 먼저 올려요');return}if(!G.use(k))return;this.busy=1;const hd=k==='ketch'?H.R:H.L;await hd.reach(this.bp.clone().add(V(0,.10+this.top,0)),async()=>{if(k==='ketch'){snd('scoop',.7,1.3);const c=this.bp.clone();await tw(.36,(e,t)=>{hd.goal.set(c.x+Math.sin(t*22)*.035,c.y+.11+this.top,c.z-.04+.08*t);drops(hd.goal.clone().add(V(0,-.02,0)),1,[.85,.15,.08],.03,.01)})}},{rx:k==='ketch'?.1:0});await this.lay(k,2);this.busy=0;return}
   const n=this.next(),r=this.sl.find(s=>s.k===n&&this.rdy(s));if(r){this.tap('slot',this.sl.indexOf(r));return}G.say(n==='bread'||n==='egg'||n==='ham'?'철판에서 '+ING[n].n+' 먼저 구워요':(ING[n]?.n||'케첩')+' 올릴 차례예요');G.flash(n);return}
  let s=this.sl[i];if(s.al){s=this.sl.find(x=>x.k===k&&!x.o&&!x.busy);if(!s){G.say(BUSY.ts);return}}if(s.busy)return;
  if(s.o){const p=s.p;if(s.c.ph===0){G.say('지글지글 굽는 중이에요');return}
   if(s.st===0&&s.k!=='ham'){s.busy=1;const q=Q(s.c);s.q=q;word(q,p);if(q===2)spark(p,6);await H.R.reach(p.clone().add(V(0,.01,0)),async()=>{snd('sizzle',.5);snd('clank',.3,1.3);const o=s.o;if(s.ring)tw(.3,e=>{s.ring.position.y=this.y+.09*Math.sin(e*Math.PI)});await tw(.28,(e,t)=>{o.rotation.x=Math.PI*e;o.position.y=s.y+Math.sin(t*Math.PI)*.13})},{rz:-.2});s.st=1;s.c=new Cook((s.k==='egg'?3:4)*fast('fire'),12,9);if(!q)s.c.t=99;s.busy=0;return}
   const q=Math.min(s.q??2,Q(s.c));if(q===0){s.busy=1;word(0,p);G.burn();await H.R.reach(p,()=>{s.o.removeFromParent();s.o=s.c=null;s.r.set(null);drops(p,10,[.2,.13,.1]);snd('trash')});s.st=0;s.busy=0;return}
   if(this.busy||!this.can(s.k)||(s.k==='bread'&&this.next()!=='bread'&&!(this.has('cab')&&this.has('ketch')))){const w=this.wt.find(w=>!w.k&&!w.busy);if(!w){G.say('접시가 꽉 찼어요. 도마의 토스트를 먼저 완성해요');return}
    s.busy=w.busy=1;w.k=s.k;w.q=q;if(s.st===0)word(q,p);await H.R.reach(p.clone().add(V(0,.012,0)),async()=>{const o=w.o=s.o;s.o=s.c=null;s.r.set(null);s.st=0;snd('clank',.3,1.4);w.d.visible=true;await arc(o,w.p.clone().add(V(0,{bread:.0135,egg:.013,ham:.006}[w.k],0)),.26,.1);snd('plop',.5)},{rz:-.2});s.busy=w.busy=0;return}
   this.busy=s.busy=1;if(s.st===0)word(q,p);await H.R.reach(p.clone().add(V(0,.012,0)),()=>{s.o.removeFromParent();s.o=s.c=null;s.r.set(null);snd('clank',.3,1.4)},{rz:-.2});s.st=0;s.busy=0;await this.lay(s.k,q,p);this.busy=0;return}
  if(!['bread','egg','ham'].includes(k)){if(['cheese','cab','ketch'].includes(k))G.say((ING[k]?.n||'케첩')+(k==='ketch'?'은':'는')+' 도마 위 토스트에 올려요');else{G.say('식빵, 계란물'+(open('t2')?', 햄':'')+'을 골라 철판에 올려요');G.flash('bread')}return}
  if(s.k!==k||s.o)s=this.sl.filter(x=>x.k===k&&!x.o&&!x.busy).sort((u,v)=>u.p.distanceTo(pt)-v.p.distanceTo(pt))[0];if(!s){G.say('철판에 자리가 없어요');return}if(!G.use(k))return;s.busy=1;
  await(k==='egg'?H.R:H.L).reach(s.p.clone().add(V(0,.07,0)),async()=>{const o=s.o=food({bread:'bread',egg:'eggp',ham:'ham'}[k],{s:TS});s.y=this.y+{bread:.0135,egg:.013,ham:.006}[k];o.position.copy(s.p);o.position.y=s.y+.05;this.g.add(o);if(k==='egg'){o.scale.set(.2,.4,.2);tintTo(o,'#ffe27a')}await tw(.12,e=>{o.position.y=s.y+.05*(1-e);if(k==='egg')o.scale.set(TS*(.2+.8*e),TS*(.4+.5*e),TS*(.2+.8*e))},'i');snd('sizzle',.8);for(let j=0;j<4;j++)steam(s.p,.12,.25)},{rz:k==='egg'?.8:0});
  s.st=0;s.q=2;s.c=new Cook({bread:5,egg:6,ham:4.5}[k]*fast('fire'),12,9);s.busy=0}
 rdy(s){return s.o&&!s.busy&&s.c&&s.c.ph>0&&(s.k==='ham'||s.st===1)}
 update(dt){this.kb.visible=G.hold!=='ketch';for(const w of this.wt)w.d.visible=w.h.visible=!!w.k;if(!this.busy){const n=this.next(),w=this.wt.find(w=>w.k===n&&!w.busy);if(w)this.take(w)}this.opt.forEach(o=>o.forEach(x=>x.visible=open('t2')));for(const s of this.sl){s.ring&&0;if(s.c&&s.o){if(!s.busy)s.c.go(dt);s.c.ring(s.r);const c=s.c,f=c.t/c.need,b=c.ph===3?1:c.ph===2?.35:0;if(s.k==='bread')s.o.traverse(m=>{if(m.isMesh)m.material.color.copy(mixc(s.st?'#f0c27c':'#ffffff','#e9b060',f*.8).lerp(new THREE.Color('#3a2418'),b*.8))});else s.o.traverse(m=>{if(m.isMesh)m.material.color.copy(mixc(s.k==='egg'?'#ffe58a':'#ffffff',s.k==='egg'?'#fff2cf':'#e59a86',f).lerp(new THREE.Color('#3a2418'),b*.8))});if(R()<dt*(c.ph===3?8:3))steam(s.p.clone().add(V(0,.03,0)),.11,c.ph===3?.35:.16);if(R()<dt*5)drops(s.p.clone().add(V(rr(-.06,.06),.01,rr(-.06,.06))),1,[1,.9,.6],.18,.006)}else s.r.set(null)}}
 state(){let r='';for(const s of this.sl)if(s.c&&s.o){if(s.c.ph===2)return'hot';if(s.c.ph)r='ready';else r=r||'on'}return r}
 sound(){return this.sl.some(s=>s.o)?.3:0}
 steps(){const n=this.next(),b=this.st,q=[['bread','빵',b.length>0],['egg','계란',this.has('egg')]];if(this.has('ham')||(open('t2')&&G.wants('t2')>G.have('t2')))q.push(['ham','햄',this.has('ham')],['cheese','치즈',this.has('cheese')]);q.push(['cab','양배추',this.has('cab')],['ketch','케첩',this.has('ketch')],['bread','빵 덮기',false]);return q}
 hint(){const p=s=>s.p.clone().add(V(0,.03,0)),fl=this.sl.find(s=>s.o&&!s.busy&&s.c.ph>0&&s.st===0&&s.k!=='ham');if(fl)return{at:p(fl),t:'지금 뒤집어요!'};const n=this.next(),hot=this.sl.find(s=>this.rdy(s)&&s.c.ph===2&&s.k!==n);if(hot&&this.wt.some(w=>!w.k))return{at:p(hot),t:'타기 전에 접시로 옮겨요'};if(['cheese','cab','ketch'].includes(n))return G.hold===n?{at:this.bp.clone().add(V(0,.08,0)),t:'토스트 위에 올려요'}:{item:n,t:(ING[n]?.n||'케첩')+' 고르기'};
  const r=this.sl.find(s=>s.k===n&&this.rdy(s));if(r)return{at:p(r),t:'도마로 옮겨요'};const br=this.sl.filter(s=>s.k==='bread'&&s.o&&!s.al).length+this.waits('bread')+(this.st.length?1:0);if(br<2&&n!=='ham'){const e=this.sl.find(s=>s.k==='bread'&&!s.o);return G.hold==='bread'?{at:p(e),t:`식빵을 올려요 (${br}/2)`}:{item:'bread',t:'식빵 고르기'}}
  for(const k of['egg','ham']){if(k==='ham'&&!(open('t2')&&G.wants('t2')>G.have('t2')))continue;if(!this.has(k)&&!this.waits(k)&&!this.sl.some(s=>s.k===k&&s.o&&!s.al)){const e=this.sl.find(s=>s.k===k&&!s.al);return G.hold===k?{at:p(e),t:k==='egg'?'네모 틀에 부어요':'철판에 올려요'}:{item:k,t:ING[k].n+' 고르기'}}}
  return{t:'지글지글 굽는 중이에요'}}}
// ================= fryer =================
// raw part, dipped colour, fried part, dish
const FR={kim:['kimraw','#cfc9a0','kim','km'],sq:['sqraw','#fff3cc','sq','sq'],shr:['shraw','#fff3cc','shfry','sw']};
class Fryer extends Station{
 shop(){if(this.sr)return;const o=clone('b_shr');o.position.copy(B(1.62,-1.41,1.011));o.rotation.y=Math.PI;this.g.add(o);this.sr=[o,this.hit(.19,.16,.24,B(1.62,-1.41,1.05),'pick','shr')]}
 want(){const f=k=>G.wants(FR[k][3])-G.have(FR[k][3]);return['kim','sq','shr'].filter(k=>open(FR[k][3])).sort((a,b)=>f(b)-f(a))[0]||'kim'}
 constructor(){super('fr',-1,1.34);this.b=[];const c=B(1.34,-.92,0);this.oil=[-1,1].map(s=>{const l=liquid(.285,.415,'#d8962a',{a:.9});l.position.set(c.x+s*.152,.862,c.z);this.g.add(l);return l});
  [-1,1].forEach((s,i)=>{const o=clone('basket');shadows(o);const g=new THREE.Group();g.add(o);g.position.set(c.x+s*.152,.925,c.z);o.rotation.y=Math.PI;this.g.add(g);this.b.push({g,o,it:[],down:0,c:null,r:new Ring(this.g,V(c.x+s*.152,1.12,c.z-.1),.085),s});this.hit(.28,.20,.52,V(c.x+s*.152,.98,c.z+.0),'bk',i)});
  const bb=clone('b_batterbowl');bb.position.copy(B(.80,-.62,.935));this.g.add(bb);this.bowl=B(.80,-.62,.98);
  for(const[k,x]of[['kim',1.22],['sq',1.42]]){const o=clone('b_'+k);o.position.copy(B(x,-1.41,1.011));o.rotation.y=Math.PI;this.g.add(o);const h=this.hit(.19,.16,.24,B(x,-1.41,1.05),'pick',k);if(k==='sq')this.sq=[o,h]}
  this.b.forEach(b=>b.o.rotation.y=0)}
 thing(a,i){return a==='bk'&&!this.b[i].busy?this.b[i].o:null}
 held(e){return this.b[e.i].busy} again(e){const b=this.b[e.i];return !!FR[G.hold]&&!b.c&&!b.down&&!b.go&&b.it.length<this.mx&&got(G.hold)}
 cam(){return[B(1.24,.14,1.68),B(1.22,-.93,.965)]}
 items(){return['kim',...(open('sq')?['sq']:[]),...(open('sw')?['shr']:[])]}
 rings(){return this.b.map((b,i)=>({r:b.r,a:'bk',i}))}
 get mx(){return S.up.oil?6:4}
 reset(){for(const b of this.b){b.it.forEach(i=>i.o.removeFromParent());b.al=null;b.it=[];b.c=null;b.down=0;b.busy=0;b.go=0;b.g.position.y=.925;b.r.set(null)}}
 // baskets that can go down now: game.js hangs a button on each, so a half-full one needs no emptying of the hand
 ready(){return this.b.map((b,i)=>b.it.length&&!b.c&&!b.down&&!(b.busy&&b.go)?{i,n:b.it.length,mx:this.mx,p:V(b.g.position.x,.862,b.g.position.z-.31)}:null)}
 async lower(i){const b=this.b[i];if(b.c||b.down||!b.it.length)return;if(b.busy){b.go=1;return}b.go=0;b.busy=b.down=1;const top=V(b.g.position.x,1.0,b.g.position.z);
  await H.R.reach(b.g.localToWorld(V(0,.05,-.23)),async()=>{await tw(.17,e=>b.g.position.y=.925-.065*e,'o');snd('dropoil',.9);for(let j=0;j<14;j++)drops(V(top.x+rr(-.1,.1),.87,top.z+rr(-.14,.14)),1,[1,.8,.4],.5,.01)},{stay:0});b.c=new Cook(8*fast('oil'),10,8);b.busy=0}
 async tap(a,i){if(a==='pick'){G.pick(i);return}const b=this.b[i],k=G.hold;if(b.al){G.say(BUSY.fr);return}if(b.busy){if(!b.down)this.keep(a,i);return}const top=V(b.g.position.x,1.0,b.g.position.z);
  if(b.c){if(b.c.ph===0){G.say('바삭해지는 중이에요');return}b.busy=1;const q=Q(b.c);word(q,top);await H.R.reach(b.g.localToWorld(V(0,.05,-.23)),async()=>{snd('dropoil',.4);await tw(.12,e=>b.g.position.y=.86+.14*e,'o');drops(top,16,[1,.75,.3],.4,.008)},{stay:0});if(q===2){spark(top,12);snd('perfect',.6)}b.c=null;b.r.set(null);
   // the basket is free again at once, however many pieces were in it; they hop out one after another meanwhile
   const l=b.it;b.it=[];b.down=b.busy=0;tw(.16,(e,t)=>{if(!b.down)b.g.position.y=1.0-.075*e+Math.sin(t*18)*.010*(1-t)});if(!q)snd('trash');
   for(const it of l){const p=it.o.getWorldPosition(V());it.o.removeFromParent();if(q)G.add(FR[it.k][3],q,p);else{drops(p,5,[.2,.13,.1]);G.burn()}await wait(.04)}return}
  if(FR[k]&&b.it.length<this.mx){if(!G.use(k))return;
   // a piece counts as soon as it is tapped and flies on its own, so six quick taps are six pieces without any waiting for the one before
   const n=b.it.length,o=food(FR[k][0],{s:1.25}),to=V(n%2?.055:-.055,.018,-.10+(n>>1)*.085),fr=b.g.worldToLocal(this.bowl.clone()).lerp(to,.45);tintTo(o,FR[k][1]);o.position.copy(fr);o.rotation.y=rr(-.3,.3);b.g.add(o);b.it.push({k,o});shadows(o);snd('dip',.6);drops(this.bowl,5,[1,.93,.72],.3);if(n+1>=this.mx)G.say('가득 찼어요. 튀기기를 눌러요');
   H.L.reach(top,null,{d:.05,stay:.04});await tw(.11,(e,t)=>{o.position.lerpVectors(fr,to,t);o.position.y+=.10*Math.sin(t*Math.PI)},'lin');snd('plop',.5);return}
  if(!b.it.length){G.say('튀길 재료를 골라 바구니에 담아요');G.flash('kim');return}
  return this.lower(i)}
 update(dt){this.sq.forEach(x=>x.visible=open('sq'));this.sr?.forEach(x=>x.visible=open('sw'));this.oil.forEach((l,i)=>{const b=this.b[i];l.nm.offset.x+=dt*(b.c?.25:.02);l.nm.offset.y+=dt*(b.c?.18:.015)});for(const b of this.b)if(b.c){if(!b.busy)b.c.go(dt);b.c.ring(b.r);const c=b.c,f=clamp(c.t/c.need);for(const it of b.it){if(f>.45&&!it.f){it.f=1;const o=food(FR[it.k][2],{s:1.2});o.position.copy(it.o.position);o.rotation.copy(it.o.rotation);b.g.add(o);it.o.removeFromParent();it.o=o}if(it.f)it.o.traverse(m=>{if(m.isMesh)m.material.color.copy(mixc('#fff3d0','#ffffff',f).lerp(new THREE.Color('#3a2214'),c.ph===3?.85:c.ph===2?.3:0))});it.o.position.y=.022+Math.sin(E.t*7+it.o.position.z*40)*.004}
   for(let j=0;j<2;j++)if(R()<dt*22)drops(V(b.g.position.x+rr(-.11,.11),.868,b.g.position.z+rr(-.16,.16)),1,[1,.88,.5],.13,.011);if(R()<dt*4)steam(V(b.g.position.x,.93,b.g.position.z),.16,c.ph===3?.4:.16)}}
 state(){let r='';for(const b of this.b)if(b.c){if(b.c.ph===2)return'hot';if(b.c.ph)r='ready';else r=r||'on'}return r}
 sound(){return this.b.filter(b=>b.c).length*.3}
 steps(){const h=this.hb,n=h?h.it.length>0:this.b.some(b=>!b.al&&b.it.length),d=h?!!h.c:this.b.some(b=>b.c);const k=this.want();return[[k==='sq'?'sqr':k,'튀김옷 입혀 담기',n],['basket','기름에 내리기',d],[FR[k][3],'건져서 탈탈',false]]}
 hint(){const up=b=>b.g.position.clone().add(V(0,.06,.05)),r=this.b.find(b=>b.c&&b.c.ph>0);this.hb=r;if(r)return{at:up(r),t:'건질 때예요!'};const f=this.b.find(b=>!b.c&&b.it.length&&!b.busy);const need=Object.values(FR).reduce((a,x)=>a+Math.max(0,G.wants(x[3])-G.have(x[3])),0);if(f&&(f.it.length>=Math.min(this.mx,Math.max(1,need))))return this.hb=f,{at:up(f),fry:this.b.indexOf(f)+1,t:f.it.length<this.mx?'지금 튀겨도 돼요':'튀기기를 눌러요'};const e=this.b.find(b=>!b.c&&!b.al);if(!e)return{t:'바삭해지는 중이에요'};this.hb=e;const k=this.want();return FR[G.hold]?{at:up(e),t:'바구니에 담아요'}:{item:k,t:ING[k].n+' 고르기'}}}
// ================= sundae steamer + chopping board =================
class Sundae extends Station{
 constructor(){super('sd',1,1.32);this.pot=B(1.10,.88,1.05);this.bd=B(1.52,.80,.979);this.lid=clone('lid');shadows(this.lid);this.lid.position.copy(this.pot).add(V(0,.131,0));this.g.add(this.lid);this.r=new Ring(this.g,this.pot.clone().add(V(0,.30,0)),.085);
  this.hit(.40,.30,.40,this.pot.clone().add(V(0,.08,0)),'pot');this.hit(.42,.16,.32,this.bd.clone().add(V(0,.05,0)),'board');this.sl=[];this.reset()
  this.tray=[];for(let i=0;i<3;i++){const o=food('roll',{s:.72});o.position.copy(B(1.93,.72,.972+i*.026));shadows(o);this.g.add(o);this.tray.push(o)}const pl=clone('plate');pl.scale.setScalar(1.35);pl.position.copy(B(1.93,.72,.951));this.g.add(pl);this.hit(.24,.14,.24,B(1.93,.72,1.0),'pick','sd')}
 thing(a){return a==='pot'&&!this.busy?this.lid:null}
 again(e){return e.a==='board'?this.sl.length>0:this.o?!!this.c&&this.c.ph>0&&!this.sl.length:G.hold==='sd'&&inv('sd')>0}
 cam(){return[B(1.30,-.12,1.66),B(1.33,.95,1.215)]}
 items(){return['sd']}
 rings(){return this.c?[{r:this.r,a:'pot'}]:[]}
 reset(){if(this.o)this.o.removeFromParent();this.al=null;this.o=null;this.c=null;this.cut=0;this.n=0;this.busy=0;this.sl.forEach(s=>s.removeFromParent());this.sl=[];this.r.set(null)}
 get need(){return S.up.knife?3:5}
 openLid(b){const l=this.lid,a=l.position.clone(),z=this.pot.clone().add(b?V(-.02,.25,-.24):V(0,.131,0)),r=l.rotation.x;return tw(.11,e=>{l.position.lerpVectors(a,z,e);l.rotation.x=lerp(r,b?-1.1:0,e)},'o')}
 async tap(a,i,pt){if(a==='pick'){G.pick(i);return}if(this.al)this.al.take();if(this.busy){this.keep(a,i,pt);return}
  if(a==='pot'){if(this.o){if(this.c.ph===0){G.say('푹 찌는 중이에요');return}if(this.sl.length){G.say('도마를 먼저 비워요');return}this.busy=1;const q=this.c.ph===1?2:1;this.q=q;await this.openLid(1);for(let k=0;k<10;k++)steam(this.pot.clone().add(V(rr(-.08,.08),.14,rr(-.08,.08))),.2,.32);await H.R.reach(this.pot.clone().add(V(0,.12,0)),()=>{snd('dip',.5);this.o.removeFromParent();this.o=this.c=null;this.r.set(null)});this.openLid(0);G.pop(q===2?'딱 좋아!':'조금 불었어요',this.pot,q===2?'good':'ok');
    // straight log on the board, made of slices still touching
    const n=20;for(let k=0;k<n;k++){const s=food('slice',{s:1.12});s.position.copy(this.bd).add(V(-.165+k*.0174,.022,Math.sin(k*.5)*.006));s.position.y+=.12;this.g.add(s);shadows(s);this.sl.push(s)}await tw(.11,e=>this.sl.forEach(s=>s.position.y=this.bd.y+.142-.12*e),'i');snd('plop',.8);this.cut=0;this.busy=0;return}
   if(G.hold!=='sd'){G.say('순대를 골라 찜통에 넣어요');G.flash('sd');return}if(!G.use('sd'))return;this.busy=1;await this.openLid(1);await H.L.reach(this.pot.clone().add(V(0,.16,0)),()=>{const o=this.o=food('roll',{s:1.12});o.position.copy(this.pot).add(V(0,.08,0));this.g.add(o);snd('plop',.7)});await this.openLid(0);snd('clank',.4);this.c=new Cook(9,40,60);G.pick(null);this.busy=0;return}
  if(!this.sl.length){G.say(this.o?(this.c.ph?'찜통을 눌러 순대를 꺼내요':'순대가 다 쪄지면 여기서 썰어요'):'순대를 먼저 쪄요');return}
  this.busy=1;const n=this.sl.length,N=this.need,x0=Math.round(this.cut*n/N),x1=Math.round((this.cut+1)*n/N),x=this.bd.x-.165+((x0+x1)/2)*.0174;if(G.hold)G.pick(null);
  await H.R.reach(V(x,this.bd.y+.05,this.bd.z),async()=>{for(let k=x0;k<x1;k++){const s=this.sl[k],px=s.position.x,j=(k-x0);tw(.05,e=>{H.R.goal.y=this.bd.y+.05-.045*Math.sin(e*Math.PI)},'lin');if(j%2===0){snd('chop',.9);drops(V(px,this.bd.y+.02,this.bd.z),2,[.5,.28,.22],.2,.006)}await wait(.026);tw(.12,e=>{s.rotation.z=-.55*e;s.position.x=px+.004*e-.012*e;s.position.z=this.bd.z+rr(-.0008,.0008)+e*(k%2?.004:-.004)});H.R.goal.x=px+.017}},{d:.04,stay:0,back:.16,rx:.05});
  this.cut++;if(this.cut>=N){spark(this.bd,12);snd('perfect',.7);word(this.q,this.bd);await wait(.15);const p=this.bd.clone().add(V(0,.05,0));this.sl.forEach(s=>s.removeFromParent());this.sl=[];G.add('sd',this.q,p.clone().add(V(-.08,0,0)));await wait(.15);G.add('sd',this.q,p.clone().add(V(.08,0,0)))}this.busy=0}
 update(dt){const u=stOpen('sd');this.tray.forEach((o,i)=>o.visible=u&&i<inv('sd'));if(this.c){this.c.go(dt);if(this.c.ph===3)this.c.t-=dt;this.c.ring(this.r);this.lid.rotation.z=Math.sin(E.t*24)*.006;if(R()<dt*7)steam(this.pot.clone().add(V(rr(-.14,.14),.14,rr(-.1,.1))),.15,.2)}else if(!this.busy&&!this.al)this.lid.rotation.z=0}
 state(){return this.al?'on':this.sl.length?'ready':this.c?(this.c.ph?'ready':'on'):''}
 sound(){return this.c?.16:0}
 steps(){const p=!!this.o||this.sl.length;return[['sd1','찜통에 넣기',p],['wait','찌기',(this.c&&this.c.ph>0)||this.sl.length>0],['tongs','꺼내기',this.sl.length>0],['knife',`썰기 ${this.cut}/${this.need}`,false]]}
 hint(){if(this.al)return{t:'알바생이 만들고 있어요'};if(this.sl.length)return{at:this.bd.clone().add(V(0,.05,0)),t:`톡톡 눌러 썰어요 (${this.cut}/${this.need})`};if(this.c)return this.c.ph?{at:this.pot.clone().add(V(0,.15,0)),t:'눌러서 꺼내요'}:{t:'모락모락 찌는 중이에요'};return G.hold==='sd'?{at:this.pot.clone().add(V(0,.15,0)),t:'찜통에 넣어요'}:{item:'sd',t:'순대 고르기'}}}
export const ST={};
export function initStations(){for(const s of[new Tank,new Bung,new Sundae,new Fryer,new Toast,new Pan])ST[s.id]=s;return ST}
// default tools in empty hands
// bins and models that only the hanok shop has
export function shopStations(){for(const k in ST)ST[k].shop()}
export const TOOL={bp:['none','tongs'],em:['none','tongs'],sd:['none','knife'],tb:['none','ladle'],ts:['none','spat'],fr:['none','tongs']};

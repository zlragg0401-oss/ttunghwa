// a part-timer works with the shop's own equipment: free moulds, skewer places, a basket, room on the griddle, or the one pan and the one steamer.
// Nobody is seen: the tool moves by itself, and a small face hangs over what they are using. What is shown follows from how far the round is (q, 0 to 1).
// Where there are several places (bp em ts fr) they take some and leave the rest. The pan and the steamer are handed over as they stand as soon as the player taps them (take).
import {THREE,E,B,V,clone,shadows,clamp,lerp,drops,steam,snd,tex} from './engine.js';
import {ST,G,Cook,food,skewer} from './stations.js';
import {TIP} from './hands.js';
import {S} from './data.js';
// a tool that turns about its tip, so that the tip can be put where the food is
function tool(k){const g=new THREE.Group(),c=clone('x_'+k);c.position.set(-TIP[k][0],-TIP[k][1]-(k==='kettle'?.219:0),-TIP[k][2]);g.add(shadows(c));g.rotation.order='YXZ';g.visible=false;return g}
let FACE;const face=()=>{if(!FACE){FACE=new THREE.SpriteMaterial({depthTest:false,depthWrite:false,transparent:true,toneMapped:false});tex('a/ic/alba.webp').then(t=>{FACE.map=t;FACE.needsUpdate=true}).catch(()=>{})}return FACE};
export const faceReady=()=>face().map?0:tex('a/ic/alba.webp').then(t=>{FACE.map=t;FACE.needsUpdate=true}).catch(()=>{});
const swing=(t,T)=>(t%T)/T,bump=(x,a,b)=>x<a||x>b?0:Math.sin((x-a)/(b-a)*Math.PI),step=(x,a,b)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
const sc=(o,k,s)=>{o.visible=k>.01;o.scale.setScalar(s*Math.max(.01,k))};
const white=o=>o.traverse(m=>{if(m.isMesh)m.material.color.set('#fff')}),W=new THREE.Color('#fff'),GOLD=new THREE.Color('#e9b060'),BURN=new THREE.Color('#ffffff');
const FR={km:['kimraw','#cfc9a0','kim','kim'],sq:['sqraw','#fff3cc','sq','sq'],sw:['shraw','#fff3cc','shfry','shr']},FIL={bp:'bean',bc:'cream',bs:'sea'};
const LEFT=Math.PI+.42;   // tools come in from the left, away from the player's own hands
// each: room(n) how many pieces could be worked on now, grab(k,n), run(...) -> pose of the tool [name, x,y,z (world), yaw, lift, tilt] or null, drop() gives the places back, at: where the food is
const WORK={
 bp:{room(s,n){return Math.min(n,s.m.filter(m=>m.st===0&&!m.busy&&!m.fill&&s.cur!==m).length-1)},
  // moulds at the back, so that the one in front stays free
  grab(s,k,n){const l=s.m.filter(m=>m.st===0&&!m.busy&&!m.fill&&s.cur!==m).sort((a,b)=>Math.abs(Math.abs(s.ang(a))-2.1)-Math.abs(Math.abs(s.ang(b))-2.1)).slice(0,n);for(const m of l){m.al=this;m.busy=1;white(m.fish)}return l},
  run(s,l,q,t,k,T){let pose=null;const n=l.length;l.forEach((m,i)=>{const sec=q*T,p0=.13*i/n,p1=.13*(i+1)/n,b=step(q,p0+.01,p1),a0=(.25+.03*i)*T,a1=.88*T,N=2*Math.max(1,Math.round((a1-a0)/4)),d=(a1-a0)/N,c=clamp(Math.floor((sec-a0)/d),0,N-1),u=sec<a0?0:clamp((sec-a0-c*d)/d),z0=.45+.25*i,f=step(u,z0-.28,z0+.02),shut=step(q,.19+.02*i,.23+.02*i)*(1-step(q,.90,.94)),mid=sec>a0&&sec<a1;
    m.up.rotation.x=-1.72*(1-shut);m.f.rotation.z=mid?Math.PI*(c+f):0;m.f.position.y=mid?bump(u,z0-.28,z0+.02)*.085:0;const o=m[FIL[k]],open=q<.89;m.bat.visible=b>.01&&open;m.bat.scale.set(.35+.65*b,1,.35+.65*b);m.bat.position.y=-.013*(1-b);o.visible=q>.15+.02*i&&open;o.scale.setScalar(1);o.position.y=.004;m.fish.visible=!open;
    if(mid&&u>z0-.28&&this.n[i]!==c){this.n[i]=c;this.noise='clank'}if(mid&&Math.random()<.05)this.steam=s.world(m,.05);
    if(q>=p0&&q<p1&&q<.13){const p=s.world(m,.115);pose=['kettle',p.x,p.y,p.z,LEFT,0,-.6];this.pour=p}});return pose},
  drop(s,l){for(const m of l)s.clear(m)},at:(s,l)=>s.world(l[0],.05),face:(s,l)=>s.world(l[0],.20)},
 em:{room:(s,n)=>Math.min(n,s.s.filter(x=>!x.o&&!x.busy).length-1),
  grab(s,k,n){return [0,3,1,4,2,5].map(i=>s.s[i]).filter(x=>!x.o&&!x.busy).slice(0,n).map(x=>{x.al=this;x.busy=1;const o=x.o=skewer();o.rotation.set(.1,Math.random()*3,-.12);o.visible=false;shadows(o);s.g.add(o);return x})},
  run(s,l,q,t){const T=2.2,i=(t/T|0)%l.length,u=swing(t,T),on=q>.16&&q<.97,up=on?step(u,.26,.44)*(1-step(u,.62,.82)):0;let pose=null;l.forEach((x,j)=>{const a=step(q,.02+j*.05,.08+j*.05);x.o.visible=a>.01;x.o.position.set(x.p.x,x.p.y+.035+(1-a)*.11+(on&&j===i?up*.085:Math.sin(t*2+j)*.003),x.p.z);if(a>0&&a<1)pose=['tongs',x.p.x,x.o.position.y+.09,x.p.z,LEFT,.6]});
    if(on){const a=l[i].p,b=l[(i+1)%l.length].p,n=step(u,.86,1);pose=['tongs',lerp(a.x,b.x,n),a.y+.125+up*.085+bump(u,.86,1)*.05,lerp(a.z,b.z,n),LEFT,.6];if(u>.8&&this.n[0]!==(t/T|0)){this.n[0]=t/T|0;this.noise='dip'}if(up>.5)this.drip=V(a.x,a.y+.06,a.z)}return pose},
  drop(s,l){for(const x of l){x.o?.removeFromParent();x.o=null;x.al=null;x.busy=0}},at:(s,l)=>l[0].p.clone().add(V(0,.1,0)),face:(s,l)=>l[0].p.clone().add(V(0,.30,0))},
 fr:{room:(s,n)=>s.b.some(b=>!b.c&&!b.down&&!b.busy&&!b.it.length)?n:0,
  grab(s,k,n){const b=[s.b[1],s.b[0]].find(b=>!b.c&&!b.down&&!b.busy&&!b.it.length);b.al=this;b.busy=b.down=1;const[a,c,d,key]=FR[k];for(let i=0;i<n;i++){const o=food(a,{s:1.25}),z=food(d,{s:1.2});o.traverse(m=>{if(m.isMesh)m.material.color.set(c)});for(const x of[o,z]){x.position.set(i%2?.055:-.055,.022,-.10+(i>>1)*.085);x.rotation.y=(i*7%5-2)*.1;x.visible=false;shadows(x);b.g.add(x)}b.it.push({k:key,o,z})}return[b]},
  run(s,[b],q,t,k,T,dt){const inn=.14,low=step(q,.15,.20),out=step(q,.90,.94),u=swing(t,2.3),n=b.it.length,oil=low>.9&&out<.1,g=b.g.position;g.y=lerp(.925,.86,low)+out*.14+(out>.9?Math.sin(t*26)*.008:0);let pose=null;
    b.it.forEach((e,i)=>{const a=step(q,inn*i/n,inn*(i+.8)/n),f=q>.5;e.o.visible=a>.01&&!f;e.z.visible=f;e.o.position.y=.022+(1-a)*.10;const j=(t/2.3|0)%n,up=oil&&i===j?step(u,.28,.42)*(1-step(u,.68,.82)):0;e.z.position.y=e.o.position.y=.022+(1-a)*.10+up*.085+(oil?Math.sin(t*7+i*2)*.004:0);if(a>0&&a<1)pose=['tongs',g.x+e.o.position.x,g.y+e.o.position.y+.015,g.z+e.o.position.z,LEFT,.8];
     if(oil&&i===j){pose=['tongs',g.x+e.o.position.x,g.y+.04+up*.085+.06*(1-step(u,.05,.26)),g.z+e.o.position.z,LEFT,.8];if(up>.5)this.drip=V(g.x+e.o.position.x,g.y+.08,g.z+e.o.position.z);if(u>.28&&this.n[0]!==(t/2.3|0)){this.n[0]=t/2.3|0;this.noise='sizzle'}}});
    if(oil){s.oil[s.b.indexOf(b)].nm.offset.x+=dt*.25;this.hiss=V(g.x+(Math.random()-.5)*.22,.868,g.z+(Math.random()-.5)*.32);if(Math.random()<dt*4)this.steam=V(g.x,.93,g.z)}return pose},
  drop(s,[b]){for(const e of b.it){e.o.removeFromParent();e.z?.removeFromParent()}b.it=[];b.al=null;b.busy=b.down=b.go=0;b.c=null;b.g.position.y=.925},at:(s,[b])=>b.g.position.clone().add(V(0,.1,0)),face:(s,[b])=>b.g.position.clone().add(V(0,.24,-.06)).setY(1.13)},
 ts:{need:k=>k==='t2'?['bread','bread','egg','ham']:['bread','bread','egg'],
  pick(s,k){const u=[];for(const w of this.need(k)){const x=s.sl.find(x=>x.k===w&&!x.o&&!x.busy&&!u.includes(x));if(!x)return null;u.push(x)}return u},room(s,n,k){return this.pick(s,k)?n:0},
  grab(s,k){const l=this.pick(s,k);for(const x of l){x.al=this;x.busy=1;const o=x.o=food({bread:'bread',egg:'eggp',ham:'ham'}[x.k],{s:1.32});x.y=s.y+{bread:.0135,egg:.013,ham:.006}[x.k];o.visible=false;o.position.copy(x.p);shadows(o);s.g.add(o)}return l},
  run(s,l,q,t,k){const T=2,c=t/T|0,u=swing(t,T),on=q>.14&&q<.76,i=c%2,fin=step(q,.80,.86);let pose=null;l.forEach((x,j)=>{const a=step(q,.02+j*.03,.05+j*.03),br=j<2,n=(c+1-j)>>1,fl=on&&br&&j===i;x.o.visible=a>.01&&fin<.5;x.o.position.y=x.y+(1-a)*.10+(fl?bump(u,.34,.62)*.12:0);if(br)x.o.rotation.x=Math.PI*((n%2)+(fl?step(u,.34,.62):0));x.o.traverse(m=>{if(m.isMesh)m.material.color.copy(W).lerp(GOLD,br?clamp(q*1.5):x.k==='egg'?0:.15)})});
    const m=l[0].p.clone().lerp(l[1].p,.5);if(fin>0){if(!this.d){this.d=clone('d_'+k);shadows(this.d);s.g.add(this.d)}sc(this.d,fin,1.3);this.d.position.set(m.x,s.y,m.z)}
    if(on){const a=l[i].p,b=l[1-i].p,n=step(u,.8,1),d=lerp(.075,.015,step(u,.08,.30)*(1-step(u,.62,.8)));pose=['spat',lerp(a.x,b.x,n)+d*.6,l[0].y-.004+step(u,.30,.40)*(1-step(u,.44,.62))*.07+bump(u,.72,1)*.05,lerp(a.z,b.z,n)-d*.5,LEFT,.36];if(u>.34&&this.n[0]!==c){this.n[0]=c;this.noise='sizzle'}this.hiss=V(a.x+(Math.random()-.5)*.1,a.y+.012,a.z+(Math.random()-.5)*.1)}if(q<.8&&Math.random()<.05)this.steam=m;return pose},
  drop(s,l){for(const x of l){x.o?.removeFromParent();x.o=null;x.al=null;x.busy=0;x.st=0;x.r.set(null)}this.d?.removeFromParent();this.d=null},at:(s,l)=>l[0].p.clone().lerp(l[1].p,.5).add(V(0,.05,0)),face:(s,l)=>l[0].p.clone().lerp(l[1].p,.5).add(V(0,.17,0))},
 // ---- one pan: what is in it is the real state of the station, so the player can go on with it at any moment
 tb:{one:1,room:(s,n)=>s.busy||s.pour||s.cur||s.lev>0||s.has.stock?0:n,
  // left standing by the player: from which point somebody else can go on
  left(s){if(s.busy||s.pour||s.cur||!s.has.stock)return null;if(s.ck)return s.ck.ph>0?{q:.86,k:s.kind,n:s.serv,Q:Q_(s.ck),need:[]}:{q:.52+.34*clamp(s.ck.t/s.ck.need),k:s.kind,n:s.serv,need:[]};return{q:.07,k:s.kind,n:4,need:['sauce','tteok','sheet'].filter(i=>!s.has[i])}},
  grab(s,k,n){s.al=this;if(G.hold&&s.items().includes(G.hold))G.pick(null);return[s]},
  run(s,l,q,t,k,T,dt){const h=s.has,c=s.c,n=this.N,y=s.L.position.y,put=(m,c_)=>{m.count=c_;m.q.forEach(o=>o.y=.22+Math.random()*.2)},splash=()=>{this.noise='plop';this.hit=V(c.x,.89,c.z)},a=t*3.3,ring=V(c.x+Math.cos(a)*.15,.90,c.z+Math.sin(a)*.085);
    if(!h.stock){s.lev=Math.max(s.lev,step(q,.005,.07));if(q>=.07){h.stock=1;s.lev=1}else{const p=V(c.x+Math.sin(t*2)*.06,1.0,c.z);this.pour=p;return['kettle',p.x,p.y,p.z,LEFT,0,-.6]}}
    if(!h.sauce&&q>.12){h.sauce=1;splash()}if(!h.tteok&&q>.18){h.tteok=1;put(s.tk,s.tk.q.length);splash()}if(!h.sheet&&q>.24){h.sheet=1;put(s.sh,s.sh.q.length);put(s.on,16);splash()}
    if(q>.31&&k==='tc'&&!s.cheese&&!s.ck){s.cheese=1;put(s.ch,10);splash()}if(q>.31&&k==='rb'&&!s.ram&&!s.ck&&s.nd){s.ram=1;put(s.nd,7);splash()}
    if(q>.34&&!s.ck){s.stir=Math.max(s.stir,clamp((q-.34)/.18));if(s.stir>=1){s.ck=new Cook(7*(S.up.fire?.75:1),45,40);s.max=s.serv=n}}if(s.ck)s.ck.t=Math.max(s.ck.t,s.ck.need*Math.min(1,(q-.52)/.34));
    const out=step(q,.88,1);if(q>.28)s.spin=Math.max(s.spin,1.5*(1-out));if(s.ck&&out>0){const f=(1-out*.8)*s.serv/s.max;s.tk.count=Math.round(34*f);s.sh.count=Math.round(18*f);s.on.count=Math.round(16*f)}if(q>.28&&this.n[0]!==(t*1.7|0)){this.n[0]=t*1.7|0;this.noise=this.noise||'scoop'}
    return q<.11?null:['ladle',ring.x,ring.y+(q<.28?.10:0),ring.z,LEFT+Math.sin(a)*.12,.66]},
  take(s,q){const g=[];for(const i of['sauce','tteok','sheet'])if(!s.has[i])g.push(i);if(this.k==='tc'&&!s.cheese)g.push('cheese');if(this.k==='rb'&&!s.ram)g.push('ram');if(s.ck){s.ck.t=Math.min(s.ck.t,s.ck.need);const f=s.serv/s.max;s.tk.count=Math.round(34*f);s.sh.count=Math.round(18*f);s.on.count=Math.round(16*f)}s.al=null;return g},
  drop(s){s.reset()},at:s=>V(s.c.x,.98,s.c.z),face:s=>V(s.c.x+.22,1.10,s.c.z-.10)},
 // ---- one steamer and its board
 sd:{one:1,room:(s,n)=>s.busy||s.o||s.sl.length?0:n,
  left(s){if(s.busy)return null;if(s.sl.length)return{q:.56+.38*s.cut/s.need,k:'sd',n:2,Q:s.q,need:[]};if(s.o&&s.c)return{q:.07+.38*clamp(s.c.t/s.c.need),k:'sd',n:2,Q:s.c.ph>0?Q_(s.c):0,need:[]};return null},
  grab(s){s.al=this;if(s.c){s.c=null;s.r.set(null)}if(G.hold==='sd')G.pick(null);return[s]},
  run(s,l,q,t,k,T,dt){const p=s.pot,open=q<.5?step(q,.0,.025)*(1-step(q,.06,.085)):step(q,.47,.50)*(1-step(q,.56,.59)),L=s.lid;L.position.set(p.x-.02*open,p.y+lerp(.131,.25,open),p.z-.24*open);L.rotation.x=-1.1*open;L.rotation.z=q>.08&&q<.47?Math.sin(t*24)*.006:0;let pose=null;
    if(q<.50){if(!s.o&&q>.02){const o=s.o=food('roll',{s:1.12});s.g.add(o)}if(s.o){const d=1-step(q,.025,.05);s.o.position.set(p.x,p.y+.08+d*.16,p.z);if(d>0&&d<1)pose=['tongs',p.x,p.y+.13+d*.16,p.z,LEFT,.6]}if(q>.08&&Math.random()<dt*7)this.steam=V(p.x+(Math.random()-.5)*.28,p.y+.14,p.z);return pose}
    if(s.o){s.o.removeFromParent();s.o=null;this.noise='dip'}const n=20;if(!s.sl.length){for(let i=0;i<n;i++){const x=food('slice',{s:1.12});s.g.add(x);shadows(x);s.sl.push(x)}s.cut=0}
    const z=step(q,.51,.55),c=clamp((q-.57)/.38)*n;s.cut=Math.min(s.need-1,Math.floor(c/n*s.need));s.sl.forEach((x,i)=>{const e=clamp((c-i)*2);x.position.set(s.bd.x-.165+i*.0174-.008*e,s.bd.y+.022+(1-z)*.14,s.bd.z+Math.sin(i*.5)*.006+e*(i%2?.004:-.004));x.rotation.z=-.55*e});
    if(q<.56)return['tongs',s.bd.x,s.bd.y+.07+(1-z)*.14,s.bd.z,LEFT,.6];const b=swing(t,1.9),hit=q<.95&&b<.7,h=hit?Math.abs(Math.cos(t*Math.PI*3.4)):1,m=t*3.4+.5|0;if(hit&&this.n[0]!==m){this.n[0]=m;this.noise='chop'}return['knife',s.bd.x-.165+Math.min(n-1,c)*.0174,s.bd.y+.035+h*.05+(hit?0:.03),s.bd.z-.065,-Math.PI/2-.42,.12+h*.16]},
  take(s,q){const g=[];s.al=null;s.lid.position.copy(s.pot).add(V(0,.131,0));s.lid.rotation.set(0,0,0);if(q<.5){if(!s.o)g.push('sd');else{s.o.position.copy(s.pot).add(V(0,.08,0));s.c=new Cook(9,40,60);s.c.t=9*clamp((q-.07)/.38)}}else{s.q=this.Q||1;s.sl.forEach(x=>x.position.y=s.bd.y+.022);if(!s.sl.length)g.push('sd')}return g},
  drop(s){s.al=null;s.o?.removeFromParent();s.o=null;s.c=null;s.cut=0;s.sl.forEach(x=>x.removeFromParent());s.sl=[];s.lid.position.copy(s.pot).add(V(0,.131,0));s.lid.rotation.set(0,0,0)},at:s=>s.bd.clone().add(V(0,.06,0)),face:(s,l,q)=>(q<.5?s.pot.clone().add(V(0,.32,0)):s.bd.clone().add(V(-.06,.24,0)))},
};
const Q_=c=>c.ph===1?2:c.ph===2?1:0;
const QT=new THREE.Quaternion(),EU=new THREE.Euler(0,0,0,'YXZ'),P_=V();
const TOOLS={bp:['kettle'],em:['tongs'],fr:['tongs'],ts:['spat'],tb:['kettle','ladle'],sd:['tongs','knife']};
export class Kit{
 constructor(r){this.r=r;this.s=ST[r];this.w=Object.create(WORK[r]);this.w.take=()=>this.take();this.g=new THREE.Group();this.t={};for(const k of TOOLS[r])this.g.add(this.t[k]=tool(k));this.f=new THREE.Sprite(face());this.f.renderOrder=21;this.f.visible=false;this.g.add(this.f);this.l=null}
 get one(){return !!WORK[this.r].one}
 room(n,k){return Math.max(0,this.w.room(this.s,n,k))}
 left(){return this.w.left?.(this.s)||null}
 start(k,n,Q=0){const w=this.w;w.n=[];w.k=k;w.N=n;w.Q=Q;w.d=null;this.q=0;this.on=null;this.l=w.grab(this.s,k,n)}
 // the player steps in: everything stays as it is and becomes theirs; what was not put in yet goes back to the store
 take(){if(!this.l)return;const back=WORK[this.r].take.call(this.w,this.s,this.q);this.l=null;this.hide();this.taken=1;this.back=back}
 at(x=0){const p=this.w.at(this.s,this.l);p.x+=x;return p}
 end(){if(!this.l)return;const l=this.l;this.l=null;this.w.drop(this.s,l);this.hide()}
 hide(){this.f.visible=false;this.on=null;for(const k in this.t)this.t[k].visible=false}
 run(q,t,dt,T,near){if(!this.l)return;const w=this.w,s=this.s;this.q=q;w.noise=w.pour=w.drip=w.hiss=w.steam=w.hit=null;const a=w.run(s,this.l,q,t,w.k,T,dt),on=a&&a[0];
  for(const k in this.t)this.t[k].visible=k===on;if(a){const o=this.t[on],m=this.on===on?1-Math.exp(-dt*16):1;o.position.lerp(P_.set(a[1],a[2],a[3]),m);o.quaternion.slerp(QT.setFromEuler(EU.set(a[6]||0,a[4]+(s.side<0?Math.PI:0),a[5])),m)}this.on=on;
  if(on==='kettle'&&s.ket)s.ket.visible=false;   // it is that very kettle
  const f=w.face(s,this.l,q);this.f.visible=true;this.f.position.copy(f);this.f.position.y+=Math.sin(E.t*2.2)*.004;this.f.scale.setScalar(.088);
  if(w.steam)steam(w.steam,.12,.16);if(!near)return;if(w.noise)snd(w.noise,{chop:.28,scoop:.13,clank:.2,sizzle:.14,dip:.22,plop:.3}[w.noise],1.15);if(w.hit)drops(w.hit,8,[.85,.3,.1],.4);if(w.hiss&&Math.random()<dt*16)drops(w.hiss,1,[1,.88,.5],.13,.009);
  if(w.drip&&Math.random()<dt*14)drops(w.drip,1,[1,.85,.45],.05,.008);if(w.pour)for(let i=0;i<2;i++)drops(V(w.pour.x,w.pour.y-Math.random()*.08,w.pour.z),1,this.r==='bp'?[1,.93,.7]:[.95,.82,.55],.05,.014)}
 dispose(){this.end();this.g.removeFromParent()}
}

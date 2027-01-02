// part-timers of the hanok shop. A cook makes what is on order at one station, the waiter carries finished orders out
import {THREE,B,V,steam,E,clone,shadows} from './engine.js';
import {S,ING,FREE,ALBA,alOn,inv,onb} from './data.js';
import {Person,CREW} from './people.js';
import {G,ST} from './stations.js';
// dish -> what one round uses, how many come out, seconds it takes at first
const JOB={bp:[{bpb:2,bean:2},2,15],bc:[{bpb:2,cream:2},2,15],bs:[{bpb:2,sea:2},2,15],em:[{em:2},2,11],tb:[{tteok:1,sheet:1,sauce:1},4,24],tc:[{tteok:1,sheet:1,sauce:1,cheese:1},4,25],rb:[{tteok:1,sheet:1,sauce:1,ram:1},4,25],
 t1:[{bread:2,egg:1,cab:1},1,16],t2:[{bread:2,egg:1,cab:1,ham:1,cheese:1},1,18],km:[{kim:3},3,15],sq:[{sq:3},3,15],sw:[{shr:3},3,15],sd:[{sd:1},2,20]};
const MENU={bp:['bp','bc','bs'],em:['em'],tb:['tb','tc','rb'],ts:['t1','t2'],fr:['km','sq','sw'],sd:['sd']};
// a cook is not seen at work: the food takes shape by itself on a plate in the near corner of the station, and a small card tells what they are doing
const HALL=[1.30,2.62],DX={bp:-.52,em:-.44,sd:-.16,tb:.20,ts:.46,fr:.46},SZ={tb:.62,tc:.62,rb:.62,sd:.62,em:.8};
const at=r=>{const f=ST[r].side>0,n=innerWidth<innerHeight?.55:1;return B((ST[r].x??0)+DX[r]*n,f?.60:-.60,f?.945:.905)};
function lay(w,k,n){lift(w);const g=w.o=new THREE.Group();if(!SZ[k]){const p=clone('plate');p.scale.set(1.25,1,1.25);g.add(p)}const c=Math.min(n,SZ[k]?2:3);for(let i=0;i<c;i++){const m=clone(k==='bs'?'d_bc':'d_'+k);m.position.set((i-(c-1)/2)*(SZ[k]?.15:.075),SZ[k]?0:.022,0);m.scale.setScalar(.01);m.sz=(SZ[k]||.85);g.add(m);m.food=1}shadows(g);g.position.copy(w.at);E.scene.add(g)}
function lift(w){if(w.o){w.o.removeFromParent();w.o=null}}
// they are a help, not a stand-in: always a little slower than the player, and only the player's own hands make a perfect dish (0 = made by a part-timer)
const FAST=[1.15,1,.86],WALK=[1.25,1.55,1.85];
let L=[];
export const crew=()=>L;
export function crewIn(){crewOut();if(!S.place)return;for(const r of alOn()){const w={r,hall:r==='hand',job:null,rest:1+Math.random()*2};if(w.hall){const p=w.p=new Person(CREW);p.o.position.copy(B(...HALL,0));E.scene.add(p.o)}else w.at=at(r);L.push(w)}}
export function crewOut(){for(const w of L){w.p?.dispose();lift(w)}L=[]}
const making=k=>L.reduce((a,w)=>a+(w.job&&w.job.k===k?w.job.n:0),0);
// how many can be made from what is left: a round that takes one piece for each dish also goes ahead with fewer
const miss=k=>Object.entries(JOB[k][0]).find(([i,n])=>!(i in FREE)&&inv(i)<(JOB[k][1]===n?1:n))?.[0];
const room=k=>{const[u,n]=JOB[k];return miss(k)?0:Math.min(n,...Object.entries(u).filter(([i,q])=>q===n&&!(i in FREE)).map(([i])=>inv(i)))};
function pick(w){let b=null,v=0;const on=MENU[w.r].filter(onb);w.off=!on.length;for(const k of on){const d=G.wants(k)-G.have(k)-making(k);if(d>v){if(miss(k)){w.out=miss(k);continue}v=d;b=k}}
 if(!b){const l=on.filter(k=>!miss(k)&&G.have(k)+making(k)<(JOB[k][1]>3?1:2));b=l[Math.random()*l.length|0]||null;if(!b&&on.length&&on.every(miss))w.out=miss(on[0])}return b}   // nothing on order: a few to have ready
export function crewUp(dt,o){for(const w of L){const lv=(S.al[w.r]||1)-1;if(w.hall){w.p.update(dt);hall(w,dt,lv,o);continue}
 const from=w.at;
 if(!w.job){if((w.rest-=dt)<=0){w.rest=.6;w.out=null;const k=pick(w);if(k){const m=room(k);for(const[i,n]of Object.entries(JOB[k][0]))o.use(i,n===JOB[k][1]?m:n);w.job={k,n:m,t:0,T:JOB[k][2]*FAST[lv]};lay(w,k,w.job.n)}else if(w.out&&!w.told){w.told=1;o.say(`${ALBA[w.r].n.replace('담당','알바생')}: ${ING[w.out].n} 재료가 없어요`)}else if(w.off&&!w.told){w.told=1;o.say(`메뉴판에 ${ALBA[w.r].n.replace(' 담당','')} 메뉴가 없어서 ${ALBA[w.r].n.replace('담당','알바생')}이 쉬고 있어요`)}}if(w.fin>0)w.fin-=dt;continue}
 const j=w.job;j.t+=dt;if(w.fin>0)w.fin-=dt;if(Math.random()<dt*4)steam(from.clone().add(V((Math.random()-.5)*.2,.05,(Math.random()-.5)*.1)),.12,.16);if(w.o){const n=w.o.children.filter(m=>m.food);n.forEach((m,i)=>{const q=Math.min(1,Math.max(0,j.t/j.T*n.length-i));m.scale.setScalar(m.sz*(.01+.99*(1-(1-q)**2)))})}
 if(j.t>=j.T){for(let i=0;i<j.n;i++)G.add(j.k,0,from.clone().add(V((i-(j.n-1)/2)*.09,.02,0)));lift(w);w.made=(w.made||0)+j.n;w.fin=1.8;w.last=j;o.made(j.n);if(o.cur===w.r)o.float(`+${j.n}`,from.clone().add(V(0,.16,0)),'good');w.job=null;w.told=0;w.rest=.8}}}
const full=c=>c.st==='wait'&&!c.dl&&!c.tale_&&Object.entries(c.q).every(([k,n])=>(c.got[k]||0)+G.have(k)>=n);
function hall(w,dt,lv,o){const p=w.p;if(w.stroll&&w.go&&o.cs().some(full)){w.go=null;w.stroll=0;w.rest=0;p.walk=0}if(w.go){p.walk=1;if(o.follow(p,w.go,dt,w.stroll?.7:WALK[lv])){w.go=null;if(w.stroll){w.stroll=0;p.walk=0;w.idle=0;return}p.walk=0;if(w.c){const c=w.c;w.c=null;if(full(c)){o.serve(c);p.cheer=.35}w.go=w.back;w.rest=.35}}return}
 p.o.rotation.y=o.turn(p.o.rotation.y,0,dt*7);if((w.rest-=dt)>0)return;w.rest=.25;const c=o.cs().filter(full).sort((a,b)=>a.t/a.max-b.t/b.max)[0];if(!c){if((w.idle=(w.idle||0)+.25)>2.5){const x=p.o.position.x;w.stroll=1;w.go=[[x>.6?.1:x>-.5?(Math.random()<.5?-1.05:1.3):.1,2.62]]}return}w.idle=0;
 const s=o.spot(c),ways=c.take?[[c.p.o.position.x+.52,2.42]]:[[.0,2.75],[Math.sign(s.tx)*.22,s.y]];const y=s.yd,k=Math.sign(s.tx);w.c=c;w.go=s.up?[[o.lx(),2.5]]:y?[[.0,2.75],y>1?[0,9.3]:[0,s.y],...(y>1?[[k*1.7,9.6]]:s.in?[[k*.2,s.y]]:[[0,9.3],[k*1.7,9.25]])]:ways;w.back=c.take||s.up?[HALL]:[...(y?[[0,y>1||!s.in?9.3:s.y]]:[]),[.0,2.75],HALL]}

// first-person hands. The fist holds a handle that runs along its x axis; the forearm always points back to the shoulder.
import {THREE,E,V,clone,tw,clamp,shadows,geo} from './engine.js';
export const TIP={ladle:[-.315,-.025,0],spat:[-.285,-.045,0],tongs:[-.21,0,0],knife:[-.16,-.03,0],bottle:[0,-.10,0],kettle:[-.15,-.08,0],none:[-.08,0,0]};
class Hand{
 constructor(side){this.side=side;const r=this.root=new THREE.Group();E.cam.add(r);this.fist=new THREE.Group();r.add(this.fist);this.arm=new THREE.Group();r.add(this.arm);
  const f=clone('x_fist'),a=clone('x_arm');this.fist.add(f);this.arm.add(a);if(side<0)this.fist.scale.x=-1;
  this.tools={};for(const k of['ladle','spat','tongs','knife','bottle','kettle']){const t=clone('x_'+k);if(k==='kettle')t.position.y=-.219;t.visible=false;this.fist.add(t);this.tools[k]=t}
  this.grab=new THREE.Group();this.fist.add(this.grab);shadows(this.fist);
  this.sh=V(side*.40,-.62,.30);this.w=0;this.p=V();this.goal=V();this.rx=this.ry=this.rz=0;this.tool='none';this.shown=1;this.busy=0;this.t=side}
 rest(){const h=Math.tan(E.cam.fov*Math.PI/360)*.55,w=h*E.cam.aspect;return V(this.side*Math.min(.36,w*.70),-h*(E.cam.aspect<1?.52:.60),-.55)}
 setTool(k){if(this.tool===k)return;this.tool=k;for(const q in this.tools)this.tools[q].visible=q===k;this.grab.position.set(...TIP[k]);this.w0=1;if(!this.busy)tw(.13,e=>{this.dip=.09*(1-e)},'o')} // the new tool is in sight at once and comes up from below
 hold(o){this.grab.clear();if(o){this.grab.add(o);shadows(o)}}
 update(dt){const t=this.t+=dt;const rp=this.rest();rp.y+=Math.sin(t*1.6)*.004-(this.dip||0)-(1-this.shown)*.5;rp.x+=Math.cos(t*1.1)*.002;
  const s=this.side,yaw=-s*.50+this.ry*s;this.fist.rotation.set(.16+this.rx,yaw,this.rz*s,'YXZ');
  if(this.w>0){const g=E.cam.worldToLocal(this.goal.clone()),tip=V(...TIP[this.tool]);tip.x*=s;tip.applyEuler(this.fist.rotation);g.sub(tip);rp.lerp(g,this.w)}
  this.fist.position.copy(rp);const wr=V(0,.005,.092);wr.applyEuler(this.fist.rotation).add(rp);this.arm.position.copy(wr);
  const sh=this.sh.clone();sh.x+=rp.x*.35;sh.y+=Math.min(0,rp.y+.3)*.6;E.cam.localToWorld(sh);this.arm.lookAt(sh);
  this.root.visible=this.shown>.02}
 // go to a world point, run fn there, come back
 async reach(p,fn,{d=.05,stay=.02,back=.2,rz=0,rx=0,ry=0,arcY=0}={}){this.busy++;const id=this.id=(this.id||0)+1;this.goal.copy(p);const w0=this.w,a=[this.rx,this.ry,this.rz];
  await tw(d,e=>{if(this.id!==id)return;this.w=w0+(1-w0)*e;this.rx=a[0]+(rx-a[0])*e;this.ry=a[1]+(ry-a[1])*e;this.rz=a[2]+(rz-a[2])*e},'o');try{if(fn)await fn(this);if(stay)await tw(stay,()=>{})}finally{this.busy--}
  if(this.id!==id)return;this.home(back)}
 home(d=.22){const id=this.id=(this.id||0)+1,w=this.w,a=[this.rx,this.ry,this.rz];return tw(d,e=>{if(this.id!==id)return;this.w=w*(1-e);this.rx=a[0]*(1-e);this.ry=a[1]*(1-e);this.rz=a[2]*(1-e)})}
 follow(p,rz=0){this.id=(this.id||0)+1;if(this.w<1){this.w=Math.min(1,this.w+.36);this.goal.copy(p)}else this.goal.lerp(p,.5);this.rz+=(rz-this.rz)*.25}
 show(b){const a=this.shown,z=b?1:0;if(this.want===z)return;this.want=z;tw(.22,e=>{if(this.want===z)this.shown=a+(z-a)*e})}
 tipWorld(){this.root.updateWorldMatrix(true,true);return this.grab.getWorldPosition(V())}
}
export const H={L:null,R:null};
export function initHands(){H.L=new Hand(-1);H.R=new Hand(1)}
export function updateHands(dt){H.L.update(dt);H.R.update(dt)}

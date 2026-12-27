// the feast in the alley: a long table on the street, lamps on strings, a cloth sign
import {THREE,E,B,canvasTex,clone} from './engine.js';
import {S,PK,open} from './data.js';
import {W} from './world.js';
import {flagMesh} from './menu.js';
export const TY=4.55,TZ=.74;          // middle of the table and its height
const sign=()=>canvasTex(1024,232,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#e8472c');q.addColorStop(1,'#c9301c');g.fillStyle=q;g.fillRect(0,0,w,h);g.strokeStyle='#ffe2a0';g.lineWidth=7;g.strokeRect(17,17,w-34,h-34);
 g.textAlign='center';g.textBaseline='middle';g.font='700 122px Ui';g.fillStyle='rgba(90,16,6,.5)';g.fillText('뚕화분식 잔칫날',w/2,h/2+9);g.fillStyle='#fff6df';g.fillText('뚕화분식 잔칫날',w/2,h/2+3)});
const cloth=()=>canvasTex(512,128,(g,w,h)=>{g.fillStyle='#fff7e8';g.fillRect(0,0,w,h);g.fillStyle='#e5533a';for(let i=0;i<16;i++)if(i%2)g.fillRect(i*w/16,0,w/16,h);g.fillStyle='#ffd98a';g.fillRect(0,0,w,9)});
// everything that is only there on the feast day; returns the group and what moves
export function build(){const G=new THREE.Group(),mat=(c,r=.7,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...o}),box=(x,y,z,w,d,h,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.copy(B(x,y,z));b.castShadow=b.receiveShadow=true;G.add(b);return b};
 const wood=mat('#a9703f',.6),pole=mat('#7a4a2a',.65),top=mat('#fff4e0',.75);
 // table with a cloth hanging down the front
 box(0,TY,TZ-.02,4.3,.82,.04,top);const t=cloth();t.wrapS=THREE.RepeatWrapping;t.repeat.set(2.2,1);const f=new THREE.Mesh(new THREE.PlaneGeometry(4.32,.40),new THREE.MeshStandardMaterial({map:t,roughness:.85,side:THREE.DoubleSide}));f.position.copy(B(0,TY-.413,TZ-.20));G.add(f);
 for(const x of[-1.95,-.65,.65,1.95])for(const y of[-.3,.3])box(x,TY+y,(TZ-.04)/2,.06,.06,TZ-.04,wood);
 // a low wooden bench-floor for the back row
 box(0,TY+1.62,.15,4.9,.80,.30,wood);
 // poles, the cloth sign, strings of lamps
 for(const x of[-2.62,2.62]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,2.9,10),pole);p.position.copy(B(x,TY+2.15,1.45));p.castShadow=true;G.add(p)}
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.7,.838,24,4),new THREE.MeshStandardMaterial({map:sign(),roughness:.8,side:THREE.DoubleSide,emissive:'#ffffff',emissiveMap:null,emissiveIntensity:0}));sg.position.copy(B(0,TY+2.1,2.36));G.add(sg);
 const bulbs=[],gm=new THREE.SpriteMaterial({map:E.soft,color:'#ffb75a',transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}),bm=new THREE.MeshBasicMaterial({color:'#fff0c8'}),bg=new THREE.SphereGeometry(.036,10,8),wire=new THREE.LineBasicMaterial({color:'#4a2c1e'});
 const str=(a,b,n,sag)=>{const P=[];for(let i=0;i<=n*3;i++){const k=i/(n*3),p=B(...a).lerp(B(...b),k);p.y-=sag*4*k*(1-k);P.push(p);if(i%3===1){const q=new THREE.Mesh(bg,bm);q.position.copy(p).y-=.05;G.add(q);const s=new THREE.Sprite(gm);s.position.copy(q.position);s.scale.setScalar(.36);G.add(s);bulbs.push(s)}}G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(P),wire))};
 str([-2.62,TY+2.15,2.86],[2.62,TY+2.15,2.86],10,.10);for(const s of[-1,1])str([s*2.62,TY+2.15,2.86],[s*3.0,1.6,2.9],10,.32);
 // the dishes they cooked: what this shop sells, with the flags of its own sets
 // a tower of rainbow rice cake in the middle
 [['#f7b9c4',.21],['#fff3dc',.165],['#bcd9a0',.12]].forEach(([c,r],i)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r+.008,.09,28),mat(c,.9));q.position.copy(B(0,TY,TZ+.05+i*.091));q.castShadow=q.receiveShadow=true;G.add(q)});
 const fl=[];for(let i=0;i<5;i++){const a=i*1.257,x=Math.cos(a)*.075,y=TY+Math.sin(a)*.075,q=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,.075,8),mat(i%2?'#ff7a5c':'#ffd34e',.6));q.position.copy(B(x,y,TZ+.32));G.add(q);const s=new THREE.Sprite(gm);s.position.copy(B(x,y,TZ+.37));s.scale.setScalar(.09);G.add(s);fl.push(s)}
 const L=PK.filter(open),N=14;for(let i=0;i<N;i++){if(i%7===3)continue;const k=L[i%L.length];let o;try{o=clone(k==='bs'?'d_bc':'d_'+k)}catch{continue}const x=-1.83+(i%7)*.61,y=TY+(i<7?-.20:.17);o.position.copy(B(x+(i<7?-.05:.06),y,TZ+.005));o.scale.setScalar(1.85);o.rotation.y=(i*2.4)%1.2-.6;o.traverse(m=>{if(m.isMesh)m.castShadow=true});G.add(o);
  const s=S.sets[i];if(s&&i<3){const f=flagMesh(s,1.7);f.position.copy(B([-.42,-1.24,.95][i],TY-.03,TZ));G.add(f)}}
 W.out.add(G);const lamp=new THREE.PointLight('#ffb870',5,7,1.7);lamp.position.copy(B(0,TY-.9,2.7));G.add(lamp);
 return{G,up(t){sg.rotation.x=Math.sin(t*1.2)*.02;bulbs.forEach((b,i)=>b.scale.setScalar(.36+Math.sin(t*2.3+i*1.7)*.035));fl.forEach((s,i)=>s.scale.setScalar(.09+Math.sin(t*11+i*2)*.012))},off(){G.traverse(o=>{if(o.isMesh&&o.geometry&&o.parent===G)o.geometry.dispose()});G.removeFromParent()}}}
// where everybody stands: around the table, and on the wooden floor behind it
const back=[16,1,8,4,3,7,10,12,11,18],mid=[19,14,0,2,13,9,5,20];
export const SPOTS={};back.forEach((n,i)=>SPOTS[n]=[-2.61+i*.58,TY+1.55,.30]);mid.forEach((n,i)=>SPOTS[n]=[-2.17+i*.62,TY+.82,0]);SPOTS[17]=[-2.75,TY+.72,0];SPOTS[21]=[2.66,TY+.66,.36];SPOTS[6]=[-2.42,TY+.05,0];SPOTS[15]=[2.42,TY+.05,0];

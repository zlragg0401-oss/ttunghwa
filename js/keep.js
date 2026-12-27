// keepsakes from the regulars: a small shelf on the kitchen wall, and the pictures drawn for them
import {THREE,E,B,V,canvasTex} from './engine.js';
import {S} from './data.js';
import {W} from './world.js';
const C={},rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const text=(g,t,x,y,s,c,w=700)=>{g.fillStyle=c;g.font=`${w} ${s}px Ui`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
const flakes=(g,w,h,n,r=rnd(11))=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(255,255,255,${.25+r()*.6})`;g.beginPath();g.arc(r()*w,r()*h,w*(.002+r()*.006),0,7);g.fill()}};
const glow=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const DRAW={
 feast:[760,522,(g,w,h)=>{g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle='#c9a274';g.fillRect(22,22,w-44,h-44);if(S.fpic){const m=new Image;m.onload=()=>{g.drawImage(m,22,22,w-44,h-44);C.feast.needsUpdate=true};m.src=S.fpic}}],
 team:[480,380,(g,w,h)=>{g.fillStyle='#f8efe0';g.fillRect(0,0,w,h);g.fillStyle='#c9a274';g.fillRect(26,26,w-52,h-86);text(g,'우리 팀 첫 회식',w/2,h-31,28,'#7a4a2c');if(S.photo){const m=new Image;m.onload=()=>{g.drawImage(m,26,26,w-52,h-86);C.team.needsUpdate=true};m.src=S.photo}}],
 pass:[480,360,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.strokeStyle='#c89a3e';g.lineWidth=7;g.strokeRect(20,20,w-40,h-40);g.lineWidth=2;g.strokeRect(31,31,w-62,h-62);text(g,'합격증',w/2,86,48,'#3a2a20');text(g,'민준',w/2,152,34,'#2f4064');text(g,'눈꽃대학교 합격을 축하합니다',w/2,204,25,'#5b463a',400);g.fillStyle='#d8493a';g.beginPath();g.arc(w/2,274,36,0,7);g.fill();g.strokeStyle='#ffe9c0';g.lineWidth=3;g.beginPath();g.arc(w/2,274,29,0,7);g.stroke();text(g,'합격',w/2,275,24,'#fff')}],
 song:[400,400,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1f2b52');q.addColorStop(.7,'#4c4a78');q.addColorStop(1,'#b8788a');g.fillStyle=q;g.fillRect(0,0,w,h);
  for(const[x,y,a,b]of[[0,150,96,250],[306,130,94,270],[86,205,66,195],[258,214,60,186]]){g.fillStyle=x%4?'#2a2746':'#231f3b';g.fillRect(x,y,a,b);g.fillStyle='#f3f1fb';g.fillRect(x,y-7,a,9);for(let i=0;i<3;i++)for(let j=0;j<2;j++)if((i*3+j+x)%4){g.fillStyle='rgba(255,205,120,.85)';g.fillRect(x+a*(.2+.4*j),y+26+i*46,a*.18,20)}}
  g.fillStyle='#efeaf6';g.beginPath();g.moveTo(150,h);g.lineTo(188,300);g.lineTo(216,300);g.lineTo(256,h);g.fill();glow(g,202,268,92,'rgba(255,200,110,.75)');g.fillStyle='#e2572e';g.fillRect(172,250,60,13);g.fillStyle='#ffdf96';g.fillRect(177,263,50,20);g.fillStyle='#7a3d22';g.fillRect(177,283,50,19);flakes(g,w,h,90);text(g,'눈 오는 골목',w/2,60,46,'#fff6df');text(g,'세라 첫 번째 앨범',w/2,104,22,'#f6d9c8',400)}],
 book:[300,420,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2f5a55');q.addColorStop(1,'#1c3836');g.fillStyle=q;g.fillRect(0,0,w,h);glow(g,150,292,150,'rgba(255,196,96,.7)');g.fillStyle='#f0eee4';g.beginPath();g.ellipse(150,392,230,54,0,0,7);g.fill();g.fillStyle='#6b3a22';g.fillRect(106,296,88,52);g.fillStyle='#ffdc8c';g.fillRect(110,262,80,36);for(let i=0;i<6;i++){g.fillStyle=i%2?'#f6e8cc':'#d5492e';g.fillRect(98+i*17.4,244,17.6,19)}flakes(g,w,h*.86,46,rnd(5));text(g,'골목 끝의',w/2,72,44,'#fff3d6');text(g,'불빛',w/2,124,50,'#ffd98a');text(g,'유나 장편소설',w/2,176,20,'#d9e6da',400);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,12,h)}]};
export const KEEP={0:'team',1:'pass',8:'song',12:'book'};
export function art(k){if(!C[k]){const[w,h,f]=DRAW[k];C[k]=canvasTex(w,h,f)}return C[k]}
export const pic=k=>art(k).image.toDataURL('image/jpeg',.9);
export const redraw=k=>{const[w,h,f]=DRAW[k],t=art(k);f(t.image.getContext('2d'),w,h);t.needsUpdate=true};
export const SPOT=()=>B(1.24,-1.5,1.13);
let G=null,had='';
// the shelf appears with the first gift
export function shelf(){const l=Object.keys(KEEP).filter(i=>S.pr[i]).map(i=>KEEP[i]),key=l.join()+!!S.fd;if(key===had)return;had=key;G?.removeFromParent();G=null;if(!l.length&&!S.fd)return;
 const r=new THREE.Raycaster(B(1.24,0,1.62),V(0,0,1)),hit=r.intersectObjects(W.stall.children.filter(o=>o.isMesh&&!o.matrixAutoUpdate),false)[0],z=hit?hit.point.z:1.6;G=new THREE.Group();G.position.set(1.24,1.13,z-.004);G.rotation.y=Math.PI;E.scene.add(G);
 const wood=new THREE.MeshStandardMaterial({color:'#a9703f',roughness:.55}),dark=new THREE.MeshStandardMaterial({color:'#6a3f25',roughness:.6}),page=new THREE.MeshStandardMaterial({color:'#f5ecd8',roughness:.9});
 const box=(w,h,d,x,y,q,m,t=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,q);o.rotation.x=t;o.castShadow=o.receiveShadow=true;G.add(o);return o},face=k=>new THREE.MeshStandardMaterial({map:art(k),roughness:.62,envMapIntensity:.6});
 if(S.fd){const f=new THREE.Mesh(new THREE.PlaneGeometry(.32,.22),face('feast'));f.position.set(.60,.285,.0205);box(.352,.252,.018,.60,.285,.010,dark);G.add(f)}if(!l.length)return;
 box(.96,.022,.13,0,0,.065,wood);for(const x of[-.36,.36])box(.02,.07,.09,x,-.045,.05,dark);
 // a flat thing leaning on the wall; its front carries the picture
 const lean=(k,x,w,h,d,edge,rim)=>{const g=new THREE.Group();g.position.set(x,.012,.082);g.rotation.x=-.17;G.add(g);const a=new THREE.Mesh(new THREE.BoxGeometry(w+rim*2,h+rim*2,d),edge);a.position.set(0,h/2+rim,-d/2);a.castShadow=a.receiveShadow=true;const f=new THREE.Mesh(new THREE.PlaneGeometry(w,h),face(k));f.position.set(0,h/2+rim,.0012);g.add(a,f)};
 const X={team:-.325,pass:-.045,song:.185,book:.375};for(const k of l)({team:()=>lean('team',X.team,.235,.186,.016,dark,.014),pass:()=>lean('pass',X.pass,.205,.154,.014,wood,.012),song:()=>lean('song',X.song,.172,.172,.006,page,0),book:()=>lean('book',X.book,.122,.171,.026,page,0)})[k]()}

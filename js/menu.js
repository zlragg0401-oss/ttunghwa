// the player's own menu: little paper flags for their sets, and the boards on the walls that show what is sold today
import {THREE,E,B,canvasTex} from './engine.js';
import {S,PROD,PK,onb,price,won,setOk,setPrice} from './data.js';
import {W} from './world.js';
export const FC=['#f0522e','#f2a51d','#3fa863','#3c7fc4','#8b5cb8','#ee7fa2'],EM=6,BD=['하얀 판','칠판','나무판','분홍 판'];
const DR=[
 g=>{g.beginPath();g.moveTo(0,30);g.bezierCurveTo(-52,-8,-26,-42,0,-16);g.bezierCurveTo(26,-42,52,-8,0,30);g.fill()},
 g=>{g.beginPath();for(let i=0;i<10;i++){const r=i%2?15:35,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r+2)}g.closePath();g.fill()},
 g=>{g.lineWidth=6;g.lineCap='round';for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-32);g.moveTo(-9,-28);g.lineTo(0,-19);g.lineTo(9,-28);g.stroke();g.restore()}},
 (g,c)=>{g.beginPath();g.moveTo(-28,-32);g.lineTo(-8,-20);g.lineTo(8,-20);g.lineTo(28,-32);g.quadraticCurveTo(35,-4,28,10);g.quadraticCurveTo(16,30,0,30);g.quadraticCurveTo(-16,30,-28,10);g.quadraticCurveTo(-35,-4,-28,-32);g.fill();g.fillStyle=c;for(const s of[-1,1]){g.beginPath();g.ellipse(s*12,0,4,5.5,0,0,7);g.fill()}g.beginPath();g.ellipse(0,11,4,3,0,0,7);g.fill()},
 (g,c)=>{for(let i=0;i<5;i++){const a=i*Math.PI*.4-Math.PI/2;g.beginPath();g.arc(Math.cos(a)*19,Math.sin(a)*19,14,0,7);g.fill()}g.fillStyle=c;g.beginPath();g.arc(0,0,9,0,7);g.fill()},
 (g,c)=>{g.beginPath();g.ellipse(-6,0,27,18,0,0,7);g.fill();g.beginPath();g.moveTo(14,0);g.lineTo(37,-19);g.quadraticCurveTo(31,0,37,19);g.closePath();g.fill();g.fillStyle=c;g.beginPath();g.arc(-19,-4,3.6,0,7);g.fill();g.strokeStyle=c;g.lineWidth=3;for(const x of[-6,5]){g.beginPath();g.arc(x-6,0,10,-.9,.9);g.stroke()}}];
const U={},paint=(g,w,h,e,c)=>{g.fillStyle=FC[c];g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(0,0,w,6);g.fillRect(0,h-6,w,6);g.save();g.translate(w*.47,h/2);g.fillStyle=g.strokeStyle='#fffaf0';DR[e](g,FC[c]);g.restore()};
// picture of a flag for the screens
export function flag(s){const k=s.e+'_'+s.c;if(U[k])return U[k];const c=document.createElement('canvas');c.width=120;c.height=110;const g=c.getContext('2d');g.fillStyle='#b98550';g.beginPath();g.roundRect(8,4,8,104,4);g.fill();g.translate(16,8);g.beginPath();g.moveTo(0,0);g.lineTo(100,0);g.lineTo(84,34);g.lineTo(100,68);g.lineTo(0,68);g.closePath();g.clip();g.scale(.84,.70);paint(g,120,98,s.e,s.c);return U[k]=c.toDataURL()}
// the real thing, on a cocktail stick. up = how high the stick starts
const T={};let stick,rod,cloth;
export function flagMesh(s,k=1){const g=new THREE.Group(),n=s.e+'_'+s.c;T[n]||=new THREE.MeshStandardMaterial({map:canvasTex(160,112,(q,w,h)=>paint(q,w,h,s.e,s.c)),side:THREE.DoubleSide,roughness:.8});stick||=new THREE.MeshStandardMaterial({color:'#d9b27c',roughness:.8});
 const p=new THREE.Mesh(rod||=new THREE.CylinderGeometry(.0028,.0028,.20,6),stick);p.position.y=.10;if(!cloth){cloth=new THREE.PlaneGeometry(.105,.072,8,1);const a=cloth.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin((a.getX(i)/.105+.5)*5)*.006*(a.getX(i)/.105+.5));cloth.computeVertexNormals()}const f=cloth;const m=new THREE.Mesh(f,T[n]);m.position.set(.0535,.163,0);p.castShadow=m.castShadow=true;g.add(p,m);g.scale.setScalar(k);return g}
// ---- boards
const LOOK=[['#fffdf6','#4a3428','#e2492c'],['#2f5a48','#f7f5e8','#ffd66b'],['#c9935a','#3d2213','#8e2413'],['#ffdfe4','#6a3040','#d43d63']];
export const BC=LOOK.map(l=>l[0]);
const list=()=>[...S.sets.filter(setOk).map(s=>({id:s.id,n:s.nm,p:setPrice(s.q),s})),...PK.filter(onb).map(k=>({id:k,n:PROD[k].n,p:price(k)}))].sort((a,b)=>(b.id===S.star)-(a.id===S.star));
const fit=(g,t,w,s,f='Ui')=>{do{g.font=`700 ${s}px ${f}`;s-=2}while(g.measureText(t).width>w&&s>12)};
const star=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,a=i*Math.PI/5-Math.PI/2;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
function wood(g,w,h){for(let i=0;i<60;i++){g.strokeStyle=`rgba(90,44,14,${.05+(i%5)*.02})`;g.lineWidth=1+(i%3);const y=(i*37)%h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+8,w*.6,y-8,w,y+3);g.stroke()}}
function wall(g,w,h){const[bg,ink,red]=LOOK[S.bd||0];g.fillStyle=bg;g.fillRect(0,0,w,h);if(S.bd===2)wood(g,w,h);if(S.bd===1){g.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<14;i++)g.fillRect((i*173)%w,(i*97)%h,260,60)}
 const l=list().slice(0,16),n=l.length,c=n>4?2:1,rows=Math.ceil(n/c),top=132,rh=Math.min(88,(h-top-26)/rows),fs=Math.min(50,rh*.70),cw=(w-90)/c;g.textBaseline='middle';g.textAlign='center';g.fillStyle=red;g.font='700 82px Ui';g.fillText('뚕화분식',w/2,72);
 l.forEach((o,i)=>{const x=45+(i/rows|0)*cw+(c===1?cw*.12:12),y=top+(i%rows+.5)*rh,e=x+cw*(c===1?.76:1)-40;let q=x;if(o.id===S.star){star(g,q+fs*.42,y-2,fs*.46,S.bd===1?'#ffd66b':'#f2a51d');q+=fs*1.05}if(o.s){g.fillStyle=FC[o.s.c];g.beginPath();g.roundRect(q,y-fs*.36,fs*.72,fs*.68,6);g.fill();g.save();g.translate(q+fs*.36,y-fs*.02);g.scale(fs/115,fs/115);g.fillStyle=g.strokeStyle='#fff';DR[o.s.e](g,FC[o.s.c]);g.restore();q+=fs*.92}
  g.textAlign='right';g.fillStyle=red;g.font=`700 ${fs*.86|0}px Ui`;const pw=g.measureText(won(o.p)).width;g.fillText(won(o.p),e,y);g.textAlign='left';g.fillStyle=ink;fit(g,o.n,e-pw-q-14,fs|0);g.fillText(o.n,q,y)})}
// tall paper strips in the hall, one dish each
function strip(o){return(g,w,h)=>{g.fillStyle='#f7ecd2';g.fillRect(0,0,w,h);if(!o)return;const c=[...o.n].filter(x=>x!==' '||o.n.length<7),n=c.length,top=o.s||o.id===S.star?92:34,sp=Math.min(150,(h-top-120)/n),fs=Math.min(150,sp*1.0);if(o.s){g.save();g.translate(w/2,50);g.fillStyle=FC[o.s.c];g.beginPath();g.roundRect(-58,-34,116,68,10);g.fill();g.scale(.86,.86);g.fillStyle=g.strokeStyle='#fff';DR[o.s.e](g,FC[o.s.c]);g.restore()}else if(o.id===S.star)star(g,w/2,50,36,'#f2a51d');
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#33231a';g.font=`700 ${fs|0}px Ui`;c.forEach((x,i)=>g.fillText(x,w/2,top+(i+.5)*sp));g.fillStyle='#c33a24';g.font='700 62px Ui';g.fillText(won(o.p),w/2,h-54)}}
let bM=null,sM=null,had='';
export function boards(){const key=JSON.stringify([S.bd,S.star,S.sets,S.off,S.day,S.place,S.up.chili]);if(key===had)return;had=key;
 if(!bM){bM=new THREE.Mesh(new THREE.PlaneGeometry(.925,.445),new THREE.MeshStandardMaterial({roughness:.75,envMapIntensity:.7}));bM.position.copy(B(1.42,-1.569,1.62));bM.rotation.y=Math.PI;E.scene.add(bM)}
 bM.material.map?.dispose();bM.material.map=canvasTex(1387,667,wall);bM.material.needsUpdate=true;
 if(!W.shop||!S.place)return;if(!sM){sM=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.352,.985),new THREE.MeshStandardMaterial({roughness:.85,envMapIntensity:.7}));m.position.copy(B(-3.226,2.62+i*.5,1.93));m.rotation.y=Math.PI/2;W.shop.add(m);sM.push(m)}}
 const l=list();sM.forEach((m,i)=>{m.material.map?.dispose();m.material.map=canvasTex(240,672,strip(l[i]));m.material.needsUpdate=true})}

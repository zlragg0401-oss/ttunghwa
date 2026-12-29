// customers and passers-by, built from sculpted parts and merged into a handful of meshes
import {THREE,E,V,geo,canvasTex,clamp,lerp,R,rr} from './engine.js';
import {S} from './data.js';
import {Guest,guestFor} from './guest.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const cache={},faces={};
function piece(k,col,o={}){
 const s=geo('p_'+k),g=new THREE.BufferGeometry(),p=s.attributes.position,n=s.attributes.normal,c=s.attributes.color,N=p.count,P=new Float32Array(N*3),Q=new Float32Array(N*3),C=new Float32Array(N*3);
 const m=new THREE.Matrix4().compose(V(...(o.p||[0,0,0])),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r||[0,0,0]))),V((o.mx?-1:1)*(o.th||1),1,o.th||1).multiplyScalar(o.s||1)),nm=new THREE.Matrix3().getNormalMatrix(m),v=V(),k3=new THREE.Color(col);if(k.startsWith('nh_'))k3.multiplyScalar(5.67);
 for(let i=0;i<N;i++){v.fromBufferAttribute(p,i);if(o.cut!==undefined&&v.y<o.cut)v.y=o.cut;v.applyMatrix4(m).toArray(P,i*3);v.fromBufferAttribute(n,i).applyNormalMatrix(nm).normalize().toArray(Q,i*3);C[i*3]=c.getX(i)*k3.r;C[i*3+1]=c.getY(i)*k3.g;C[i*3+2]=c.getZ(i)*k3.b;}
 g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));if(o.mt!==undefined){g.setAttribute('mt',new THREE.BufferAttribute(new Float32Array(N).fill(o.mt),1));const st=new Float32Array(N*2),u=s.attributes.uv;if(u)for(let i=0;i<N;i++){st[i*2]=u.getX(i);st[i*2+1]=u.getY(i)}g.setAttribute('st',new THREE.BufferAttribute(st,2))}
 let I=Array.from(s.index.array);if(o.cut!==undefined)I=I.filter((_,i)=>{const j=i-i%3;return Math.max(p.getY(I[j]),p.getY(I[j+1]),p.getY(I[j+2]))>o.cut});if(o.mx)for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}g.setIndex(I);return g}
// ---- natural proportions. Each entry lists [part, colour, surface]; surfaces: 0 skin 1 hair 2 knit 3 wool 4 smooth 5 leather
const W5='#f6efe0',coat=(c,b='#5b3826')=>({body:[['nt_coat',c,3],['nt_cbtn',b,5]],arm:[['na_slv',c,3]]}),puf=(c,z=W5)=>({body:[['nt_puff',c,4],['nt_pzip',z,5]],arm:[['na_pfr',c,4],['na_cuf',c,2]]}),
 hoo=(c,k=W5)=>({body:[['nt_hood',c,3],['nt_hrib',c,2],['nt_hstr',k,4]],arm:[['na_slv',c,3],['na_cuf',c,2]]}),bla=(c,t)=>({body:[['nt_blaz',c,3],['nt_bbtn','#e2b85a',5],['nt_shirt',W5,4],['nt_tie',t,4]],arm:[['na_slv',c,3]]}),
 ves=(c,t,b,k,k2=k)=>({body:[['nt_jump',k,2],['nt_vest',c,4],['nt_vtrim',t,4],['nt_vbtn',b,5]],arm:[['na_puf',k,2],['na_cuf',k2,2]]}),add=(o,...q)=>({...o,body:[...o.body,...q]});
const scf=c=>['n_scarf',c,2],bean=(c,p=c)=>[['n_beanie',c,2],['n_pom',p,3]],glas=c=>['n_glass',c,5];
export const ND={
 '수진 씨':{sk:'#f0c2a0',hair:'nh_bob',hc:'#4b2e23',...add(coat('#c99a68'),scf('#b8402f')),leg:'#3a3f52',shoe:'#5a3a2c',f:1,s:1.0,hd:.95,iris:'#6b3d20'},
 '민준이':{sk:'#ecba94',hair:'nh_tous',hc:'#231b19',...bla('#2f4064','#b23a3a'),x:[glas('#2c2629')],leg:'#6d7078',shoe:'#2c2a2e',s:.97,iris:'#5a3019'},
 '순자 할머니':{sk:'#eab995',hair:'nh_gran',hc:'#a9a4a3',br:'#8d8583',...ves('#8a4f8f','#e7b24a','#f0c35e','#f3e3c4','#e6d0a8'),leg:'#5b5566',shoe:'#6a3f35',old:1,f:1,s:.95,iris:'#6a3f22'},
 '태호 씨':{sk:'#dfa67c',hair:'nh_cropu',hc:'#221c1a',...add(puf('#34495e','#d7dde2'),['nt_refl','#e8edf0',5]),x:[['n_helm','#37a99b',5],['n_helmt',W5,5],['n_visor','#26343c',5]],leg:'#2d3038',shoe:'#d8d4cc',s:1.0,iris:'#5a3019'},
 '지은 씨':{sk:'#f3c8a8',hair:'nh_longu',hc:'#5b3a29',br:'#54382b',...hoo('#dd8c9d'),x:bean('#f1e2c8'),leg:'#4a5876',shoe:'#efe9dd',f:1,s:1.0,hd:.96,iris:'#7a4a28'},
 '김 사장님':{sk:'#d99f78',hair:'nh_neatu',hc:'#4a4340',br:'#3b3330',...ves('#5c6e46','#3c4a30','#c9a25a','#b9b3a6'),x:[['n_cap','#35588c',3],['n_capb',W5,4]],leg:'#4b4640',shoe:'#5a4030',mid:1,s:.99,iris:'#54301c'},
 '하린이':{sk:'#f5cdae',hair:'nh_twin',hc:'#5a3825',br:'#5a3b2b',...puf('#eeb23a'),x:[['n_muff','#ffb9c8',3],['n_band','#f08aa2',5]],skirt:'#8657a0',leg:'#f3ebe0',shoe:'#c9507a',f:1,s:.82,hd:1.12,iris:'#6b3d20'},
 '준호 씨':{sk:'#e8b48d',hair:'nh_neat',hc:'#2b2220',...add(coat('#59636f','#2e3238'),['nt_turt','#e8dfd0',2]),x:[glas('#3a2f2a')],leg:'#33363f',shoe:'#3a2c26',s:1.01,hd:.96,iris:'#54301c'},
 '세라 씨':{sk:'#f2c5a6',hair:'nh_long',hc:'#8d3f52',br:'#6d3140',...hoo('#3d3d49','#e9596e'),skirt:'#6a6f86',leg:'#2e2b33',shoe:'#b23a4a',f:1,s:1.0,hd:.95,iris:'#6a3a34'},
 '미숙 이모':{sk:'#e6b08a',hair:'nh_perm',hc:'#54392d',...{body:[['nt_knit','#bf4a72',2],['nt_apro','#5f8f63',3],['nt_apet','#ffe3ea',4]],arm:[['na_puf','#bf4a72',2],['na_cuf','#bf4a72',2]]},leg:'#4a4452',shoe:'#7a4a3a',mid:1,f:1,s:.99,iris:'#5f3620'},
 '영철 아저씨':{sk:'#d69a70',hair:'nh_crop',hc:'#5f5a57',br:'#4a4441',...add(puf('#d47f2f'),scf('#4f7596')),leg:'#474c58',shoe:'#4a352a',mid:1,s:.99,iris:'#54301c'},
 '다은이':{sk:'#f1c3a0',hair:'nh_pony',hc:'#2f2325',...bla('#7a3344','#33476f'),skirt:'#5c5866',leg:'#2f2c35',shoe:'#3a2526',f:1,s:.96,iris:'#5a3019'},
 '유나 씨':{sk:'#efc09d',hair:'nh_bobu',hc:'#2a2126',...add(coat('#557a6e','#e0c08a'),['nt_turt','#f0e4cc',2]),x:[...bean('#c95f4a','#f3e2c8'),glas('#5a3a2c')],leg:'#4a3f3a',shoe:'#6a4230',f:1,s:1.0,hd:.96,iris:'#6b3d20'},
 '박 할아버지':{sk:'#e3af8a',hair:'nh_neat',hc:'#dedad4',br:'#aaa49d',...add(coat('#77714f','#3e3526'),scf('#8c4338')),x:[glas('#4a3a30')],leg:'#54504a',shoe:'#4a3428',old:1,s:.97,iris:'#5f3a22'},
 '소희 씨':{sk:'#f3c9a9',hair:'nh_pony',hc:'#7a4d34',br:'#684433',...add(coat('#e4d8c4','#a9835a'),scf('#6d94b8')),leg:'#5a6480',shoe:'#8a5a40',f:1,s:.99,hd:.95,iris:'#7a4a28'},
 '도윤이':{sk:'#dc9f74',hair:'nh_tous',hc:'#2d211d',br:'#2a1b16',body:[['nt_tee','#f4f1ea',4],['nt_vars','#3568ab',3],['nt_vrib','#1f3560',2],['nt_vstr',W5,4],['nt_vsnap',W5,5]],arm:[['na_slv','#f1e6cf',5],['na_cuf','#1f3560',2],['na_cstr',W5,4]],leg:'#2f3d5c',shoe:'#ece6da',s:.88,hd:1.10,iris:'#5a3019'},
 '덕수 아저씨':{uni:1,sk:'#e2a981',hair:'nh_neatu',hc:'#5a4438',br:'#4a372c',body:[['nt_chefj','#fbf7ee',3],['nt_chefb','#b9763f',5],['nt_kerch','#d8453a',3],['nt_apro','#8a5a34',3]],arm:[['na_slv','#fbf7ee',3],['na_cuf','#fbf7ee',4]],x:[['n_chef','#fffaf0',3],['n_must','#4a372c',1]],leg:'#5b6270',shoe:'#3d2c24',mid:1,s:1.0,iris:'#54301c'},
 '보람 씨':{uni:1,sk:'#f3c9aa',hair:'nh_bun',hc:'#3a2622',body:[['nt_scrub','#6cc3b6',4],['nt_scrt','#f7fbf8',4],['nt_tee','#fbfbf7',4],['nt_steth','#3a4456',5],['nt_stetd','#d9dee6',5]],arm:[['na_slv','#6cc3b6',4,{cut:-.15}],['na_slv','#fbfbf7',4,{th:.86}],['na_cuf','#fbfbf7',4]],leg:'#6cc3b6',shoe:'#f7f5ef',f:1,s:.99,hd:.95,iris:'#6b3d20'},
 '건우 순경':{uni:1,sk:'#e6b189',hair:'nh_neatu',hc:'#1f1a1a',body:[['nt_unif','#9cc3e6',4],['nt_tie','#22304e',4],['nt_pbelt','#1d2230',5],['nt_pstar','#eec04f',5]],arm:[['na_slv','#9cc3e6',4],['na_cuf','#7fa9d2',4]],x:[['n_pcap','#2b3d63',3],['n_pband','#171b28',5],['n_pbad','#eec04f',5]],leg:'#26324f',shoe:'#1c1d24',s:1.03,hd:.96,iris:'#4a2a18'},
 '마르코 씨':{sk:'#f1c4a4',hair:'nh_wavy',hc:'#c98a3e',br:'#a56f30',body:[['nt_hood','#4f8f7c',3],['nt_hrib','#4f8f7c',2],['nt_hstr',W5,4],['nt_pack','#d9773a',3],['nt_packs','#7a4a2c',5],['nt_packr','#5b86b8',3]],arm:[['na_slv','#4f8f7c',3],['na_cuf','#4f8f7c',2]],x:[['n_beard','#b87a36',1]],leg:'#8a7352',shoe:'#6a4530',s:1.05,hd:.96,iris:'#3f7fae'},
 '옥분 할머니':{uni:1,long:1,sk:'#eec0a0',hair:'nh_jjok',hc:'#8b8686',br:'#7a7473',body:[['nt_jeog','#f3d27a',4],['nt_jcol','#fffaf2',4],['nt_gore','#c23a58',4],['nt_chima','#c8476a',4]],arm:[['na_puf','#f3d27a',4],['na_cuf','#c23a58',4]],x:[['n_binyeo','#e8bd55',5]],leg:'#fbf6ec',shoe:'#fff6ee',old:1,f:1,s:.95,iris:'#6a3f22'},
 '시우':{uni:1,sk:'#f2c6a2',hair:'nh_bowl',hc:'#2a1f1d',body:[['nt_dobok','#fdfcf7',3],['nt_doboc','#23232b',4],['nt_dobel','#d8402f',2]],arm:[['na_slv','#fdfcf7',3]],leg:'#fdfcf7',shoe:'#fdfcf7',s:.84,hd:1.12,iris:'#5a3019'}};
for(const n of Object.values(ND))n.br||='#'+new THREE.Color(n.hc).multiplyScalar(.85).getHexString();
// ---- clothes for the time of year: 0 winter (as listed above) 1 spring 2 summer 3 autumn
const lite=(c,k)=>'#'+new THREE.Color(c).lerp(new THREE.Color('#fff8ec'),k).getHexString(),SKIN='skin',tee=(c,b=c)=>({body:[['nt_knit',c,4]],arm:[['na_slv',b,4,{cut:-.125}],['na_slv',SKIN,0,{th:.70}]]}),kni=c=>({body:[['nt_knit',c,2]],arm:[['na_puf',c,2],['na_cuf',c,2]]});
const HOT={'수진 씨':'#f4efe6','민준이':'#fbfaf6','순자 할머니':'#c79ad0','태호 씨':'#2fa396','지은 씨':'#f7b6c2','김 사장님':'#8fa66a','하린이':'#ffd35e','준호 씨':'#9fc0de','세라 씨':'#4a4a5c','미숙 이모':'#f08aa8','영철 아저씨':'#f0a04a','다은이':'#fbfaf6','유나 씨':'#7fb5a4','박 할아버지':'#e9e2cc','소희 씨':'#8cb6d6','도윤이':'#f4f1ea','마르코 씨':'#f3e2b8'};
const SPR={'수진 씨':'#f0cfa0','태호 씨':'#5b86a8','준호 씨':'#8fa3bd','하린이':'#ffd45e','영철 아저씨':'#f0a45c','유나 씨':'#8fc0a8','박 할아버지':'#b9b287','소희 씨':'#f3c6cc'};
export function wear(n,s,name){if(!s||n.uni)return n;const main=n.body[0][1],has=k=>n.body.some(b=>b[0]===k),keep=n.body.filter(b=>['nt_apro','nt_apet','nt_tie','nt_refl','nt_pack','nt_packs','nt_packr'].includes(b[0]));let x=n.x||[],hair=n.hair,o;
 const hat=x.some(a=>['n_cap','n_helm'].includes(a[0])),cold=a=>['n_beanie','n_pom','n_muff'].includes(a[0]);if(s<3||!n.old){if(x.some(a=>a[0]==='n_beanie')&&!hat&&/u$/.test(hair))hair=hair.slice(0,-1);x=x.filter(a=>!cold(a))}
 if(s===2){const c=HOT[name]||lite(main,.35);o=tee(c,name==='도윤이'?'#3568ab':c);o.body.push(...keep.filter(b=>b[0]!=='nt_refl'))}
 else if(s===1){const c=SPR[name]||lite(main,.22);o=has('nt_coat')?{body:[['nt_blaz',c,3],['nt_bbtn','#f3e6cf',5],['nt_shirt',W5,4]],arm:[['na_slv',c,3]]}:has('nt_puff')?hoo(c):{body:n.body.filter(b=>b[0]!=='n_scarf'),arm:n.arm};if(has('nt_puff'))o.body.push(...keep)}
 else{const sc=n.old||name==='영철 아저씨';o=has('nt_puff')?{...kni(main),body:[['nt_knit',main,2],...keep]}:{body:n.body.filter(b=>sc||b[0]!=='n_scarf'),arm:n.arm};if(has('nt_puff')&&sc)o.body.push(...n.body.filter(b=>b[0]==='n_scarf'));if(has('nt_coat')&&!has('nt_turt')&&!o.body.some(b=>b[0]==='n_scarf'))o.body.push(['nt_turt','#efe2c8',2])}
 return{...n,...o,hair,x,leg:s===2?(n.skirt?n.sk:lite(n.leg,.30)):n.leg,ls:s===2&&n.skirt?0:undefined}}
let matD;
function buildD(n){const mg=a=>mergeGeometries(a),P=(k,c,mt,o={})=>piece(n.lo&&E.P['p_'+k+'_l']?k+'_l':k,c,{...o,mt});
 const arm=mx=>mg([...n.arm.map(([k,c,m,q])=>P(k,c===SKIN?n.sk:c,m,{mx,...q})),P('n_hand',n.sk,0,{mx})]);
 return {head:mg([P('n_head',n.sk,0),P(n.hair,n.hc,1),...(n.x||[]).map(a=>P(...a))]),body:mg([...n.body,...(n.skirt?[['nt_skir',n.skirt,3]]:[])].map(a=>P(...a))),al:arm(true),ar:arm(false),leg:mg([P('n_leg',n.leg,n.ls??(n.skirt?4:3)),P('n_shoe',n.shoe,5)])}}
const surf=()=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.74,envMapIntensity:.85});m.onBeforeCompile=q=>{
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float mt;attribute vec2 st;varying vec2 vSt;varying float vMt;varying vec3 vPo;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=mt;vPo=position;vSt=st;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vSt;varying float vMt;varying vec3 vPo;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float knit(vec3 p){float u=atan(p.x,p.z)*.13/.0150,v=p.y/.0115;float x=fract(u)-.5;v+=abs(x)*1.5;float y=fract(v)-.5;return clamp(1.-abs(y)*1.7,0.,1.)*smoothstep(.5,.34,abs(x))*smoothstep(.0,.10,abs(x));}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
int sf=int(vMt+.5);float hh=0.;float fw=length(fwidth(vPo));float fd=1.-smoothstep(.0035,.0085,fw);
if(sf==2){hh=knit(vPo)*fd;diffuseColor.rgb*=mix(.93,.66+.46*hh,fd);}
if(sf==3){float a=n3(vPo*420.),b=n3(vPo*60.);diffuseColor.rgb*=.94+.10*(b)*1.+(a-.5)*.16*fd;}
if(sf==1){float x=vSt.x;hh=.5+.5*cos(x*17.)*(1.-x*.5);diffuseColor.rgb*=1.12-.30*x*x+(hh-.5)*.07*fd;}`)
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=sf==0?.62:sf==1?.64:sf==2?.95:sf==3?.92:sf==4?.60:.42;`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(sf==2||sf==1){float am=sf==1?.0006*fd:.0032;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float bx=dFdx(hh)*am,by=dFdy(hh)*am;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(bx*r1+by*r2));}`)
 .replace('#include <opaque_fragment>',`{float nv=1.-saturate(dot(normal,normalize(vViewPosition)));float e=nv*nv;vec3 lum=vec3(dot(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,vec3(.33)));
if(sf==0)outgoingLight+=diffuseColor.rgb*vec3(.20,.055,.03)*(.35+e)*.8;else if(sf==2||sf==3)outgoingLight+=diffuseColor.rgb*e*.30;else if(sf==1)outgoingLight+=vec3(1.,.86,.7)*pow(nv,3.)*.05;}
#include <opaque_fragment>`)};return m};
function faceD(d,n,mood,shut){const key=['D',d.n||n.key,mood,shut?1:0].join();if(faces[key])return faces[key];
 const P=768/.33,old=n.old,kid=n.s<.9,hap=mood==='h',sad=mood==='a',W=old?.0150:kid?.0182:n.f?.0178:.0165,H=old?.0195:kid?.0255:n.f?.0245:.0215,EX=.066,EY=-.034;
 return faces[key]=canvasTex(512,512,g=>{const Z=2/3;g.setTransform(P*Z,0,0,-P*Z*.33/.315,384*Z,(768-.165*P*.33/.315)*Z);g.lineCap='round';g.lineJoin='round';
  const el=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},ln=(c,w,a,b,...q)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a,b);q.length>4?g.bezierCurveTo(...q):g.quadraticCurveTo(...q);g.stroke()};
  const soft=(x,y,r,c,a,sy=1)=>{g.save();g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.5,`rgba(${c},${a*.5})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.restore()};
  const ink='#2a1712',warm='150,72,44';
  soft(0,-.073,.019,warm,.34,.5);soft(-.002,-.050,.008,'255,240,225',.42);ln(`rgba(${warm},.42)`,.0024,-.0085,-.0685,0,-.0745,.0085,-.0685);
  for(const s of[-1,1]){const x=s*EX,y=EY;soft(s*.092,-.078,.032,sad?'222,84,60':'232,104,82',.34,.75);soft(x,y+.004,.036,warm,.13,.8);
   if(shut||hap){const u=hap&&!shut;ln(ink,.0056,x-W*1.05,y-(u?.005:0),x,y+(u?H*1.0:-H*.55),x+W*1.05,y-(u?.005:0));if(n.f&&!old)ln(ink,.0034,x+s*W*.95,y-(u?.002:.001),x+s*W*1.3,y+.001,x+s*W*1.5,y+.006)}
   else{const op=sad?.80:1;
    el(x,y,W,H*op,'#24130e');const q=g.createLinearGradient(0,y+H,0,y-H);q.addColorStop(.20,'#1c0f0b');q.addColorStop(.62,n.iris);q.addColorStop(1,'#'+new THREE.Color(n.iris).lerp(new THREE.Color('#ffb46a'),.38).getHexString());el(x,y-H*.05,W*.84,H*.84*op,q);
    el(x,y+H*.06,W*.46,H*.50*op,'#130907');el(x-W*.30,y+H*.38*op,W*.30,H*.25,'#fff');el(x+W*.34,y-H*.40*op,W*.14,H*.12,'rgba(255,240,220,.8)');
    // upper lid: a heavy soft line, a fold above it
    const k=op;g.fillStyle=ink;g.beginPath();g.moveTo(x-s*W*1.10,y+H*.30*k);g.bezierCurveTo(x-s*W*.8,y+H*1.10*k,x+s*W*.7,y+H*1.22*k,x+s*W*1.28,y+H*.36*k);g.bezierCurveTo(x+s*W*.75,y+H*1.52*k,x-s*W*.8,y+H*1.36*k,x-s*W*1.10,y+H*.30*k);g.fill();
    if(n.f&&!old){ln(ink,.0036,x+s*W*1.08,y+H*.62,x+s*W*1.38,y+H*.70,x+s*W*1.56,y+H*.98)}
    ln(`rgba(${warm},.50)`,.0022,x-s*W*.85,y+H*1.50*k,x+s*W*.1,y+H*1.86*k,x+s*W*1.15,y+H*1.22*k)}
   // brow: broad, soft ended
   const by=y+(old?.041:.047)+(hap?.005:0),bw=n.f?.0032:kid?.0052:.0048,q=(u,v)=>[x+s*W*u,by+v];const th=[[-1.15,.0030-(sad?.010:0),.75],[-.4,.0062-(sad?.004:0),1],[.4,.0060,.95],[1.0,.0020,.7],[1.5,-.0045,.3]];g.fillStyle=n.br;g.beginPath();g.moveTo(...q(-1.32,th[0][1]));for(const[u,v,k]of th)g.lineTo(...q(u,v+bw*k));for(const[u,v,k]of th.slice().reverse())g.lineTo(...q(u,v-bw*k));g.closePath();g.strokeStyle=n.br;g.lineWidth=.0022;g.stroke();g.fill();
   if(n.mid)ln(`rgba(${warm},.30)`,.0023,s*.030,-.080,s*.041,-.090,s*.042,-.102);if(old){ln(`rgba(${warm},.38)`,.0022,x-s*W*.7,y-H*1.55,x+s*W*.2,y-H*1.95,x+s*W*1.15,y-H*1.35);ln(`rgba(${warm},.42)`,.0026,s*.030,-.078,s*.044,-.090,s*.046,-.106);for(const i of[0,1])ln(`rgba(${warm},.34)`,.0020,x+s*W*1.8,y+.002-i*.010,x+s*W*2.1,y+.002-i*.013,x+s*W*2.35,y+.006-i*.018)}}
  const m=-.103,lip=n.f&&!kid?'#b1493f':'#8d3f30';
  if(hap){const u=.027;g.fillStyle='#7c2a25';g.beginPath();g.moveTo(-u,m+.008);g.quadraticCurveTo(0,m+.001,u,m+.008);g.bezierCurveTo(u*.8,m-.027,-u*.8,m-.027,-u,m+.008);g.fill();g.save();g.clip();el(0,m-.020,.016,.010,'#e8837a');el(0,m+.0085,.022,.0072,'#fffaf2');g.restore();for(const s of[-1,1])ln(lip,.0034,s*u*1.12,m+.0115,s*u*1.02,m+.0085,s*u*.94,m+.005)}
  else if(sad)ln(lip,.0044,-.015,m-.004,0,m+.006,.015,m-.004);
  else{if(n.f&&!kid&&!old){g.fillStyle='rgba(205,82,76,.60)';g.beginPath();g.moveTo(-.014,m+.002);g.quadraticCurveTo(-.006,m+.0055,0,m+.003);g.quadraticCurveTo(.006,m+.0055,.014,m+.002);g.quadraticCurveTo(0,m-.0165,-.014,m+.002);g.fill()}
   ln(lip,.0040,-.0205,m+.0045,0,m-.0095,.0205,m+.0045);for(const s of[-1,1])soft(s*.0225,m+.005,.006,warm,.35);soft(0,m-.017,.014,warm,.24,.4)}
  g.setTransform(1,0,0,1,0,0)})}
let BLOB;
export class Person{
 // the legs go by the way really covered since the last frame, so the foot on the ground stays where it is: slow walkers take short, calm steps
 gait(dt){const p=this.o.position,q=this.lp;if(!q){this.lp=p.clone();this.gv=0;this.gp=R()*6;this.sw=.4;return this.gp}const d=Math.hypot(p.x-q.x,p.z-q.z);q.copy(p);if(this.walk&&dt>0&&d<.6){const v=d/dt/this.s;this.gv+=(v-this.gv)*Math.min(1,dt*12);this.sw=clamp(.62*Math.sqrt(this.gv/1.65),.12,.62);this.gp+=Math.PI*d/this.s/Math.sin(this.sw)}return this.gp}
 constructor(d,lite){const sn=d.sn??S.sn??0,G=!window.__old&&guestFor(d,sn);if(G)return new Guest(d,G,ND[d.n],lite);const nd=this.nd=(d===CREW?d.nd:wear(d.nd||(lite?{...ND[d.n],lo:1}:ND[d.n]),sn,d.n)),k=(d.n||d.id)+(lite?'~':'')+sn,g=cache[k]||(cache[k]=buildD(nd)),mt=matD||=surf(),hd=nd.hd||1;this.d=d;this.s=nd.s*1.06;const o=this.o=new THREE.Group();o.scale.setScalar(this.s);
  const mk=(q,p)=>{const m=new THREE.Mesh(q,mt);if(p)m.position.set(...p);return m};
  this.up=new THREE.Group();o.add(this.up);this.body=mk(g.body);this.hd=new THREE.Group();this.hd.position.set(0,.985+.190*hd,.008);this.hd.scale.setScalar(hd);const ax=.150,ay=.893,lx=.074,ly=.5;this.hd.add(mk(g.head));
  this.al=mk(g.al,[-ax,ay,0]);this.ar=mk(g.ar,[ax,ay,0]);this.up.add(this.body,this.hd,this.al,this.ar);this.ll=mk(g.leg,[-lx,ly,0]);this.lr=mk(g.leg,[lx,ly,0]);o.add(this.ll,this.lr);
  this.fm=new THREE.MeshStandardMaterial({transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2,envMapIntensity:.8});this.face=new THREE.Mesh(geo('p_n_face'),this.fm);const f=this.face;f.renderOrder=1;this.hd.add(f);
  this.mood='n';this.bl=rr(1,4);this.ph=R()*9;this.walk=0;this.wave=0;this.sit=0;this.ks=0;this.eat=0;this.hold=0;this.setMood('n');
  const sh=new THREE.Mesh(BLOB||=new THREE.PlaneGeometry(.7,.5),E.M.blob||(E.M.blob=new THREE.MeshBasicMaterial({map:E.soft,color:'#0a0a18',transparent:true,opacity:.55,depthWrite:false})));sh.rotation.x=-Math.PI/2;sh.position.y=.02;o.add(sh)}
 setMood(m,shut){this.mood=m;this.fm.map=faceD(this.d,this.nd,m,shut);if(this.fm.map.flipY){this.fm.map.flipY=false;this.fm.map.needsUpdate=true}if(!this.i){this.i=1;this.fm.needsUpdate=true}}
 update(dt){const t=this.ph+=dt;this.bl-=dt;if(this.bl<0){if(this.shut){this.shut=0;this.bl=rr(1.6,5);this.setMood(this.mood)}else{this.shut=1;this.bl=.12;this.setMood(this.mood,1)}}
  const w=this.walk,g=this.gait(dt),a=this.sw,s=Math.asin(Math.sin(g)*.96)/1.287*w*a/.62;this.ll.rotation.x=s*.62;this.lr.rotation.x=-s*.62;this.up.position.y=Math.abs(Math.cos(g))*.045*a*w+Math.sin(t*2)*.004;this.up.rotation.z=Math.sin(g)*.03*w;
  const A=this.pA=lerp(this.pA||0,this.mood==='a'&&!w?1:0,Math.min(1,dt*6)),J=this.pH=lerp(this.pH||0,this.mood==='h'&&!w?1:0,Math.min(1,dt*6)),br=Math.sin(t*2)*.02;this.al.rotation.set(-s*.6-J*.35,0,-.13-A*.30-br);this.ar.rotation.set(s*.6-(this.hold?1.15:J*.35),0,.13+A*.30+br);this.up.position.y+=J*Math.abs(Math.sin(t*4))*.012;if(A>.5)this.lr.rotation.x=-Math.max(0,Math.sin(t*8))*.22;if(this.wave>0){this.wave-=dt;this.al.rotation.set(0,0,-2.5+Math.sin(t*14)*.28)}
  // on a stool: legs forward under the table, a hand going back and forth to the plate
  this.ks=lerp(this.ks,this.sit,Math.min(1,dt*7));if(this.nd.long)this.ll.visible=this.lr.visible=this.ks<.3;if(this.ks>.01){const k=this.ks;this.ll.rotation.x=lerp(this.ll.rotation.x,-1.42,k);this.lr.rotation.x=lerp(this.lr.rotation.x,-1.42,k);if(!this.wave||this.wave<=0){const e=this.pe=lerp(this.pe||0,this.eat?1:0,Math.min(1,dt*5)),b=Math.max(0,Math.sin(t*2.6))*e;this.al.rotation.x=lerp(this.al.rotation.x,-.62,k);this.ar.rotation.x=lerp(this.ar.rotation.x,-.62-1.25*b,k);this.ar.rotation.z-=.30*b*k;this.eb=b}}
  if(this.carry){this.al.rotation.set(-1.15,0,-.02);this.ar.rotation.set(-1.15,0,.02)}
  if(this.cheer>0){this.cheer-=dt;this.up.position.y+=Math.abs(Math.sin(t*9))*.07}
  this.hd.rotation.z=Math.sin(t*1.3)*.03+J*Math.sin(t*2)*.045;this.hd.rotation.x=A*.07+Math.sin(t*1.7)*.02+(this.eat?.10+.05*Math.sin(t*2.6):0);
  if(!w){this.lk=(this.lk??2)-dt;if(this.lk<0){this.lk=rr(1.5,4.5);this.ly=R()<.55?0:rr(-.38,.38)}}else this.ly=0;this.hd.rotation.y=lerp(this.hd.rotation.y,this.ly||0,Math.min(1,dt*5))}
 dispose(){this.o.removeFromParent();this.fm.dispose()}}
Guest.prototype.gait=Person.prototype.gait;
// the people who come along with 수진 씨
export const TEAM=[['최 과장',{sk:'#dfa67c',hair:'nh_neat',hc:'#4a4340',...ves('#4b5a78','#33405a','#c9a25a','#d8d2c4'),x:[glas('#3a2f2a')],leg:'#3b3a40',shoe:'#4a332a',mid:1,s:1.0,iris:'#54301c'}],['박 대리',{sk:'#f0c2a0',hair:'nh_long',hc:'#3a2824',...add(coat('#8d9bb0','#4a5568'),['nt_turt','#f4e9d8',2]),leg:'#3f4658',shoe:'#6a4a3a',f:1,s:.99,hd:.96,iris:'#6b3d20'}],['막내 하늘 씨',{sk:'#eebd98',hair:'nh_tous',hc:'#6a4330',...hoo('#7fae8c'),leg:'#4a5270',shoe:'#efe9dd',s:.97,iris:'#6a4022'}]].map(([n,nd],i)=>({n,nd:{lo:1,br:'#3a2a24',...nd},fav:['em','bp','tb'][i]}));
// part-timers: knitted top, apron and a cap in the colours of the shop
export const CREW={n:'알바',nd:{key:'al',lo:1,sk:'#f1c3a0',hair:'nh_longu',hc:'#3a2620',br:'#33241e',body:[['nt_knit','#f2b84b',2],['nt_apro','#c9452f',3],['nt_apet','#fff3dc',4]],arm:[['na_puf','#f2b84b',2],['na_cuf','#f2b84b',2]],x:[['n_cap','#c9452f',3],['n_capb','#fff3dc',4]],leg:'#3f4658',shoe:'#efe9dd',f:1,s:.96,iris:'#5f3620'}};
// anonymous walkers
const LOOK=[];
export function stranger(){if(LOOK.length<10){const p=a=>a[(R()*a.length)|0],f=LOOK.length%2,hat=R()<.4,c=p(['#56657d','#8c4f4f','#c7a878','#4d5f52','#7b6590','#c9ccd2','#4a4e5a']),q=p(['#c8453c','#d9a544','#5f86a8','#eadfcd','#7a9a6a']);
  let o=p([()=>coat(c),()=>puf(c),()=>hoo(c)])();if(R()<.5)o=add(o,scf(q));else if(o.body[0][0]==='nt_coat')o=add(o,['nt_turt','#e8dfd0',2]);
  LOOK.push({id:'s'+LOOK.length,nd:{key:'s'+LOOK.length,lo:1,sk:p(['#f0c2a0','#e6b08a','#dca27a']),hair:f?(hat?p(['nh_longu','nh_bobu']):p(['nh_bob','nh_long','nh_pony'])):hat?'nh_neatu':p(['nh_neat','nh_crop']),hc:p(['#2a2020','#3f2a22','#5b3a29','#1d1a1c']),...o,x:hat?bean(q):[],leg:p(['#3a3f52','#4a4640','#33363f','#4a5876']),shoe:p(['#4b362b','#e9e4da','#7a4a3a','#2f3440']),f,s:rr(.96,1.05),iris:'#5f3620',br:'#33241e'}})}
 return LOOK[(R()*LOOK.length)|0]}

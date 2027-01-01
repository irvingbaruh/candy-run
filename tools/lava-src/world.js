// Her dünyanın tek bir yeni zorluğu var: boing (iki kat uzağa fırlatan adalar), slide (kayan ada oranı), dark (karanlık), thief (yumurta çalan kuş)
// Dünyalar: gökyüzü, lav, ufuktaki tatlı tepeler, aylar
import * as THREE from 'three';
import {MAT,U,add,merge,pill,torus,ball,candyMat,pre,LAMP} from './isles.js';
const {sin,cos,PI,abs,min,max,hypot,sqrt,floor}=Math;
export const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// set: o dünyada çıkan ada türleri
export const WORLDS=[
 {name:'Chocolate River',sky:['#8a7fd6','#f2a0b4','#ffd29c'],cloud:'#fff0e2',lava:[[.23,.085,.03],[.52,.24,.09],[.74,.45,.24],[.2,.11,.05]],splash:'#6b3214',glow:'#c06a2c',hill:0,caps:['white','pink','lemon'],moons:[],hemi:['#fff2e0','#8a4a2c',1.15],sun:['#fff0d8',2.1],hero:'#ffffff',ember:'#ffe0a8',
  set:['donut','oreo','macaron','swirl','waffle','donut','pancake','macaron'],slide:0},
 {name:'Jellybean Swamp',sky:['#3a86c8','#86d6d2','#f6cfee'],cloud:'#ffffff',lava:[[.22,.04,.36],[.55,.14,.72],[.93,.52,.95],[.25,.12,.3]],splash:'#9a34c8',glow:'#b04ae0',hill:1,caps:['mint','lemon','pink'],moons:['donut'],hemi:['#eefcff','#7a3a9a',1.2],sun:['#fffbe8',2],hero:'#ffffff',ember:'#f7c8ff',
  set:['beans','lolly','flan','oreo','marsh','flan','beans','marsh'],boing:1,slide:0,twist:'Marshmallows and flans throw you twice as far!'},
 {name:'Honey Falls',sky:['#3a80e2','#8cc6f8','#fff0c4'],cloud:'#ffffff',lava:[[.62,.3,.0],[.95,.6,.02],[1,.86,.35],[.3,.24,.05]],splash:'#f0a010',glow:'#ffb52a',hill:2,caps:['lemon','white','lemon'],moons:['cookie','donut'],hemi:['#fffbe8','#a86a10',1.2],sun:['#fff4cc',2.15],hero:'#ffffff',ember:'#fff2b0',
  set:['cookie','pancake','waffle','oreo','macaron','swirl','cookie','lolly'],slide:.42,twist:'Islands slide! Time your jump'},
 {name:'Caramel Night',sky:['#070620','#171040','#33205c'],cloud:'#3a2a70',lava:[[.33,.11,.01],[.78,.38,.05],[1,.7,.24],[.3,.18,.05]],splash:'#c8660c',glow:'#ff9a2c',hill:3,caps:['syrup','syrup','caramel'],moons:['cookie','macaron'],hemi:['#b8aaff','#a0561c',1],sun:['#cfd0ff',1.35],hero:'#d8c8f2',ember:'#ffcf70',stars:1,
  set:['macaron','oreo','cookie','swirl','pancake','beans','donut','lolly'],slide:0,dark:1,twist:'It is dark! Follow the glowing eggs'},
 {name:'Strawberry Cosmos',sky:['#090520','#3b0f55','#d0468e'],cloud:'#8c2f7c',lava:[[.5,.02,.18],[.9,.14,.38],[1,.6,.72],[.3,.12,.18]],splash:'#e83468',glow:'#ff5a8c',hill:4,caps:['white','rose','blue'],moons:['macaron','donut','cookie'],hemi:['#ffc8ec','#a02050',1.05],sun:['#ffe0f4',1.6],hero:'#f6dcf0',ember:'#ffc0dc',stars:1,
  set:['lolly','marsh','cookie','oreo','beans','swirl','flan','macaron'],boing:1,slide:.25,thief:1,twist:'Keep moving: the bird steals eggs!'}];

export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
let flReady;export const flLoaded=new Promise(ok=>flReady=ok);
const fl=new THREE.TextureLoader().load('a/t_lava.webp',x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=4;x.needsUpdate=true;flReady()});fl.wrapS=fl.wrapT=THREE.RepeatWrapping;
const fn=new THREE.TextureLoader().load('a/t_lavan.webp');fn.wrapS=fn.wrapT=THREE.RepeatWrapping;fn.anisotropy=4;
const V=()=>({value:new THREE.Vector3()});
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
export const HORIZON=new THREE.Color('#ffd29c');

// ---------- gökyüzü kubbesi: renk geçişi, pamuk şeker bulutlar, güneş parıltısı, yıldızlar ----------
// Bulutlar pahalı olduğu için her dünyanın göğü bir kez büyük bir dokuya çizilir, kubbe yalnız o dokuyu okur.
const SKYV=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy*2.,0.,1.);}`,skyBake=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{a:V(),b:V(),c:V(),cl:V(),st:{value:0},tx:{value:fl}},vertexShader:SKYV,
 fragmentShader:`uniform vec3 a,b,c,cl;uniform float st;uniform sampler2D tx;varying vec2 v;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 void main(){float y=v.y*.5;vec3 k=mix(c,b,smoothstep(.01,.13,y));k=mix(k,a,smoothstep(.1,.42,y));
 // pamuk şeker bulutlar: altı pembe gölgeli, üstü aydınlık iki kat (çevrede dikişsiz döner)
 for(int i=0;i<2;i++){float f=float(i);vec2 u=vec2(v.x*(6.-2.*f)+f*.37,y*(1.5-.3*f)+f*.21);float q=texture2D(tx,u).r*.62+texture2D(tx,u*vec2(3.,2.6)+.1).g*.26+texture2D(tx,u*6.+.4).b*.12;
  float q2=texture2D(tx,u+vec2(0.,.03)).r;float band=smoothstep(.015,.06,y)*smoothstep(.34,.14,y);float m=smoothstep(.5,.58,q)*band;
  k=mix(k,mix(mix(c,cl,.45),cl,smoothstep(-.03,.06,q-q2+.02)),m*(.8-.25*f));}
 if(st>0.){vec2 g=vec2(v.x*214.,y*60.);vec2 id=floor(g);float r=h(id);vec2 o=fract(g)-.5-(vec2(h(id+3.),h(id+9.))-.5)*.6;float s=smoothstep(.13*r,0.,length(o*vec2(1.,.9)))*step(.62,r);k+=vec3(1.,.95,.85)*s*smoothstep(.04,.12,y);}
 gl_FragColor=vec4(k,1.);}`});
const skyRT=new THREE.WebGLRenderTarget(4096,512,{depthBuffer:false,generateMipmaps:false});skyRT.texture.wrapS=THREE.RepeatWrapping;
const skyQuad=new THREE.Mesh(new THREE.PlaneGeometry(1,1),skyBake);skyQuad.frustumCulled=false;const skyScene=new THREE.Scene().add(skyQuad),skyCam=new THREE.Camera();
export function bakeSky(R){const o=R.getRenderTarget(),u=R.shadowMap.needsUpdate;R.setRenderTarget(skyRT);R.render(skyScene,skyCam);R.setRenderTarget(o);R.shadowMap.needsUpdate=u}
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{s:{value:skyRT.texture},nx:V(),nk:{value:0},t:{value:0}},
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}`,
 fragmentShader:`uniform vec3 nx;uniform float t,nk;uniform sampler2D s;varying vec3 d;
 void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.x,-n.z)*.1591549+t*.0006,clamp(n.y*2.,.002,.998));vec2 g=dFdy(u),e=dFdx(u);gl_FragColor=vec4(mix(textureGrad(s,u,e,g).rgb,nx,nk*smoothstep(.0,-.3,n.y)),1.);}`});
export const sky=new THREE.Mesh(new THREE.SphereGeometry(120,48,24),skyMat);sky.renderOrder=4; // en son: adaların arkası boyanmaz
sky.frustumCulled=false;

// ---------- lav ----------
export const wave=(x,z,t)=>.05*sin(x*1.3+t*1.6)+.04*sin(z*1.1-t*2);
const lavaMat=new THREE.ShaderMaterial({uniforms:{dir:{value:new THREE.Vector2(0,-1)},org:{value:new THREE.Vector2()},lip:{value:999},off:{value:new THREE.Vector2()},t:{value:0},fogC:V(),c1:V(),c2:V(),c3:V(),sp:V(),skyC:V(),nextC:V(),tx:{value:fl},tn:{value:fn}},
 vertexShader:`uniform float t,lip;uniform vec2 dir,org;varying vec3 w;varying float d,ba;varying vec2 fl;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=.05*sin(p.x*1.3+t*1.6)+.04*sin(p.z*1.1-t*2.);fl=p.xz;ba=0.;
  float e=dot(p.xz-org,dir)-lip;if(e>0.){float a=min(e/4.,1.5708);ba=a/1.5708;p.xz+=dir*(4.*sin(a)-e);p.y-=4.*(1.-cos(a))+max(0.,e-6.283);}
  w=p.xyz;vec4 v=viewMatrix*p;d=-v.z;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform float t;uniform vec3 fogC,c1,c2,c3,sp,skyC,nextC;uniform sampler2D tx,tn;varying vec3 w;varying float d,ba;varying vec2 fl;uniform vec2 dir,off;${LAMP}
 float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 void main(){vec2 W=fl-off;vec2 uv=W*.034;vec2 q=texture2D(tx,uv*.8+vec2(t*.007,-t*.005)).gb-.5;vec2 p=uv+q*.11+vec2(0,t*.009);
 vec3 A=texture2D(tn,p).rgb,B=texture2D(tn,p*2.2+vec2(-t*.009,t*.006)).rgb;float h=A.r*.88+B.r*.12;vec2 gr=((A.gb-.5)*.88+(B.gb-.5)*.22)*.25;float lod=smoothstep(34.,8.,d);
 vec3 n=normalize(vec3(gr.x*7.*(.35+.65*lod),1.,gr.y*7.*(.35+.65*lod)));
 vec3 c=mix(c1,c2,smoothstep(.32,.6,h));c=mix(c,c3,smoothstep(.62,.8,h));
 // katmanların arasındaki kalın dudak: koyu çizgi, hemen üstünde ışık
 c*=1.-.22*(1.-smoothstep(.0,.09,abs(h-.46)));c+=c3*.1*(1.-smoothstep(.0,.05,abs(h-.52)))*lod;
 // ince akış çizgileri

 vec2 id=floor(W/1.9);float r=hs(id);float ring=0.;
 if(r>.45&&d<30.&&ba<.05){vec2 ce=(id+.5+(vec2(hs(id+3.1),hs(id+7.7))-.5)*.55)*1.9;float ph=fract(t*(.16+r*.12)+r*9.);float rad=.1+.38*ph*(.5+r*.5);vec2 o=(W-ce)/rad;float l=length(o);
  if(ph<.86){if(l<1.){n=normalize(vec3(o.x*.9,sqrt(1.-l*l)+.25,o.y*.9));c=mix(c2,c3,.2+.65*(1.-l))+vec3(.9)*smoothstep(.28,.05,length(o-vec2(-.3,-.34)));}c*=1.-.45*smoothstep(.25,0.,abs(l-1.08));}
  else{float k=(ph-.86)/.14;ring=smoothstep(.2,0.,abs(l-1.-k))*(1.-k);}}
 // dökülen kısım: boyuna akan köpüklü şeritler, aşağıda buhar
 if(ba>0.){vec2 pr=vec2(-dir.y,dir.x);vec2 s=vec2(dot(W,pr)*.16,dot(W,dir)*.016);float k=texture2D(tx,s).r*.45+texture2D(tx,s*vec2(2.7,1.9)).g*.35+texture2D(tx,s*vec2(6.,4.)).b*.2;c=mix(c,mix(c1,c2,smoothstep(.3,.6,k)),ba);c=mix(c,c3*.7+.3,smoothstep(.5,.62,k)*ba*.9);
  float a=ba*1.5708;vec3 D=vec3(dir.x,0.,dir.y),Q=vec3(pr.x,0.,pr.y);n=normalize(dot(n.xz,dir)*(D*cos(a)-vec3(0.,sin(a),0.))+dot(n.xz,pr)*Q+n.y*(D*sin(a)+vec3(0.,cos(a),0.)));}
 vec3 V=normalize(cameraPosition-w),L=normalize(vec3(-.35,.75,-.55)),hv=normalize(L+V);
 c*=.78+.3*max(dot(n,L),0.);
 float s=max(dot(n,hv),0.);c+=mix(c3,vec3(1.),.6)*(pow(s,220.)*.7+pow(s,22.)*.05)+c3*ring*.6;
 // ıslak yüzey: gökyüzü yansıması kenara doğru artar
 float fr=pow(1.-max(dot(n,V),0.),3.);c=mix(c,skyC,fr*.2)+sp*smoothstep(.68,.9,h)*.5;
 c+=(c3*.5+.35)*smoothstep(.0,.25,ba)*smoothstep(.75,.25,ba)*.55;c=mix(c,nextC,smoothstep(-8.,-40.,w.y));c=mix(c,fogC,smoothstep(20.,64.,d)*(1.-.6*ba));if(uDark>0.){float l=lampAt(w.xz);c*=mix(vec3(1.),mix(vec3(.17,.14,.3),vec3(1.06,.98,.86),l),uDark);}gl_FragColor=vec4(c,1.);}`});Object.assign(lavaMat.uniforms,{uDark:U.uDark,uLamp:U.uLamp});
export const lava=new THREE.Mesh(new THREE.PlaneGeometry(190,190,128,128).rotateX(-PI/2),lavaMat);lava.frustumCulled=false;lava.renderOrder=3;

// ---------- ufuktaki tepeler: her dünyada başka bir tatlı ----------
const farMat=candyMat('hill',{value:HORIZON});export const hills=new THREE.Group();export const vents=[];
function hill(g,kind,h,R,cap){const r=h*(.62+R()*.25);
 if(kind==0){const p=[];for(let i=0;i<=14;i++){const u=i/14;p.push(new THREE.Vector2(r*(1-u)**1.5+r*.17*(1-u*u*u)+.01,h*u))}const ph=R()*7;add(g,new THREE.LatheGeometry(p.flatMap((q,i)=>i<14?[q,q.clone().lerp(p[i+1],.5)]:[q]),72),{f:(x,y,z)=>{const a=Math.atan2(z,x);return y>h*(.66-.3*max(0,sin(a*6+ph))**3-.1*sin(a*3+ph))?cap:MAT.cocoa}});add(g,torus(r*.15,r*.06,10,24),cap,0,h*.985,0)}
 if(kind==1){const c=[MAT.mint,MAT.lemon,MAT.pink,MAT.lilac,MAT.blue][floor(R()*5)],p=[new THREE.Vector2(r*.86,0)];for(let i=0;i<=12;i++){const a=i/12*PI/2;p.push(new THREE.Vector2(max(.01,r*(.5+.3*cos(a))*cos(a)**.35),h*(.1+.8*sin(a))))}add(g,new THREE.LatheGeometry(p,28),{...c,l:5,g:.35,t:.5})}
 if(kind==2){for(let j=0;j<7;j++){const u=j/6,q=add(g,torus(r*(.72-.55*u*u),h*.1,8,20),j%2?MAT.dough:MAT.yellow,0,h*(.07+u*.78),0);q.scale.y=.95}add(g,ball,MAT.syrup,0,h*.86,0).scale.set(r*.3,h*.12,r*.3);for(let j=0;j<7;j++){const a=j*.9;add(g,new THREE.CapsuleGeometry(r*.06,h*(.12+R()*.3),2,6),MAT.syrup,cos(a)*r*.4,h*.68,sin(a)*r*.4)}}
 if(kind==3){const H=h*.72,p=[];for(let i=0;i<=10;i++)p.push(new THREE.Vector2(r*(1-.3*i/10),H*i/10));const q=new THREE.LatheGeometry(p,60),v=q.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i),k=1+.05*cos(Math.atan2(z,x)*12);v.setX(i,x*k);v.setZ(i,z*k)}q.computeVertexNormals();
  add(g,q,{f:(x,y,z)=>y>H*.72-H*.22*max(0,sin(Math.atan2(z,x)*6))**2?MAT.caramel:MAT.custard});add(g,ball,MAT.caramel,0,H,0).scale.set(r*.72,h*.06,r*.72)}
 if(kind==4){const cone=[new THREE.Vector2(r*.36,0),new THREE.Vector2(r*.62,h*.34),new THREE.Vector2(r*.66,h*.38)];add(g,new THREE.LatheGeometry(cone,26),MAT.waffle);const pts=[];for(let i=0;i<=90;i++){const u=i/90,a=u*3.3*PI*2,d=r*.5*(1-u)**.8;pts.push(new THREE.Vector3(cos(a)*d,h*(.42+.52*u),sin(a)*d))}add(g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),110,r*.19,9),cap);add(g,ball,cap,0,h*.5,0).scale.set(r*.5,h*.16,r*.5);add(g,ball,MAT.bean[0],0,h*1,0).scale.setScalar(r*.12)}}
export function makeHills(kind,caps){const all=new THREE.Group(),R=seeded(5+kind*31),vs=[];
 for(let k=0;k<18;k++){const g=new THREE.Group(),h=R()*5+4.5,a=k*PI/9+R()*.2,d=52+R()*12;hill(g,kind,h,R,MAT[caps[k%3]]);g.position.set(cos(a)*d,-.25,sin(a)*d);g.rotation.y=R()*6;all.add(g);vs.push([cos(a)*d,h*(kind==3?.74:.95),sin(a)*d])}return{all,vs}}
const hillG={};function buildHills(w){hills.clear();vents.length=0;const H=hillG[w.hill]||(hillG[w.hill]=(()=>{const q=makeHills(w.hill,w.caps),p=pre('hill'+w.hill);return{g:p?p.near:merge(q.all,null,.16).near,vs:q.vs}})());
 vents.push(...H.vs);const m=new THREE.Mesh(H.g,farMat);m.frustumCulled=false;m.renderOrder=1;hills.add(m)}

// ---------- tatlı aylar ----------
function moonTex(kind){return canvasTex(512,512,g=>{g.scale(2,2);const circ=(x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=f;g.fill()};const halo=g.createRadialGradient(128,128,70,128,128,128);halo.addColorStop(0,'#fff6d070');halo.addColorStop(1,'#fff6d000');circ(128,128,128,halo);
 const R=seeded(kind.length*911);if(kind=='donut'){circ(128,128,86,'#d99442');circ(128,126,83,'#eab05c');g.beginPath();for(let a=0;a<=64;a++){const t=a/64*PI*2,r=74+4*sin(t*7)+3*sin(t*3+1);g.lineTo(128+cos(t)*r,124+sin(t)*r)}g.fillStyle='#ff86bd';g.fill();
   g.strokeStyle='#ffffff66';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(128,124,58,3.5,4.6);g.stroke();g.globalCompositeOperation='destination-out';circ(128,128,25,'#000');g.globalCompositeOperation='source-over';g.strokeStyle='#c47a34';g.lineWidth=5;g.beginPath();g.arc(128,128,25,0,7);g.stroke();
   for(let k=0;k<50;k++){const a=R()*7,d=36+R()*32;g.save();g.translate(128+cos(a)*d,124+sin(a)*d);g.rotate(R()*7);g.fillStyle=['#fff','#ffd23f','#5ad05a','#7a4fe0'][k%4];g.beginPath();g.roundRect(-5,-1.6,10,3.2,1.6);g.fill();g.restore()}}
 else if(kind=='cookie'){circ(128,128,86,'#b87a36');circ(126,125,82,'#dca058');for(let k=0;k<160;k++){const a=R()*7,d=sqrt(R())*80;circ(128+cos(a)*d,128+sin(a)*d,1+R()*2.4,R()<.5?'#b8783640':'#ffe0a050')}for(let k=0;k<15;k++){const a=R()*7,d=sqrt(R())*68,r=6+R()*7,x=128+cos(a)*d,y=128+sin(a)*d;circ(x,y+1.5,r+1,'#a8682c');circ(x,y,r,'#542a10');circ(x-r*.3,y-r*.3,r*.3,'#8a5030')}}
 else{circ(128,128,86,'#9b78ee');circ(124,120,78,'#b596ff');circ(112,98,36,'#cdb8ff66');g.fillStyle='#fbe8c4';g.fillRect(44,124,168,20);for(let k=0;k<17;k++){circ(47+k*10.2,123,7,'#a988f8');circ(47+k*10.2,146,7,'#8f6ce6')}}
 const sh=g.createRadialGradient(100,90,40,128,128,100);sh.addColorStop(0,'#fff0');sh.addColorStop(1,'#2a0a5050');g.globalCompositeOperation='source-atop';circ(128,128,128,sh)})}
export const moons=new THREE.Group();

export function applyWorld(n,hemi,sun,scene,R3){const w=WORLDS[n],s=skyBake.uniforms,u=lavaMat.uniforms;[s.a,s.b,s.c].forEach((x,k)=>x.value.fromArray(rgb(w.sky[k])));s.cl.value.fromArray(rgb(w.cloud));s.st.value=w.stars||0;bakeSky(R3);
 HORIZON.set(w.sky[2]);scene.fog.color.copy(HORIZON);u.fogC.value.fromArray(rgb(w.sky[2]));u.skyC.value.fromArray(rgb(w.sky[1]));[u.c1,u.c2,u.c3,u.sp].forEach((x,k)=>x.value.fromArray(w.lava[k]));
 U.uLava.value.set(w.glow);U.uDeep.value.setRGB(...w.lava[0].map(v=>v*.9+.02),THREE.SRGBColorSpace);U.uRim.value.set(w.sky[1]);
 hemi.color.set(w.hemi[0]);hemi.groundColor.set(w.hemi[1]);hemi.intensity=w.hemi[2];sun.color.set(w.sun[0]);sun.intensity=w.sun[1];buildHills(w);
 for(const m of[...moons.children]){moons.remove(m);m.material.map.dispose();m.material.dispose()}
 w.moons.forEach((k,j)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:moonTex(k),fog:false,depthWrite:false}));const[x,y,sc]=[[-9.5,8,8],[11,8.6,6.4],[2.5,11,5]][j];m.position.set(x*2,4.7+(y-4.7)*2,-112);m.scale.set(sc*2,sc*2,1);m.renderOrder=-9;moons.add(m)})}
export function tickWorld(t){skyMat.uniforms.t.value=lavaMat.uniforms.t.value=U.uT.value=t}

// ---------- dünyalar arası şelale ----------
const mist=[],mistTex=canvasTex(128,128,g=>{const R=seeded(4);for(let k=0;k<22;k++){const a=R()*7,d=R()*30,x=64+cos(a)*d,y=64+sin(a)*d,r=14+R()*16,q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,'#ffffff50');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,128,128)}});
export const falls=new THREE.Group();falls.visible=false;
for(let k=0;k<34;k++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:mistTex,transparent:true,depthWrite:false,fog:false,rotation:k}));mist.push(s);falls.add(s)}
// aşağıda bekleyen yeni dünya: kendi lavı ve küçük adalarıyla
const seaM=new THREE.ShaderMaterial({uniforms:{c1:V(),c2:V(),c3:V(),h:V(),tx:{value:fl}},vertexShader:`varying vec3 w;varying vec2 p;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;p=position.xz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`uniform vec3 c1,c2,c3,h;uniform sampler2D tx;varying vec3 w;varying vec2 p;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 void main(){float k=texture2D(tx,p*.021).r*.7+texture2D(tx,p*.06).g*.3;vec3 c=mix(mix(c1,c2,smoothstep(.34,.6,k)),c3,smoothstep(.6,.78,k));vec2 id=floor(p/4.4);float r=hs(id);
 if(r>.35){vec2 o=fract(p/4.4)-.5-(vec2(hs(id+3.),hs(id+8.))-.5)*.35;float l=length(o);c=mix(c,vec3(1.,.96,.9),smoothstep(.36,.3,l)*.55);c=mix(c,vec3(.62,.36,.14),smoothstep(.29,.27,l));vec3 t=r>.85?vec3(1.,.45,.7):r>.7?vec3(.45,.9,.77):r>.55?vec3(.17,.08,.05):vec3(1.,.9,.75);c=mix(c,t*(1.1-l*1.4),smoothstep(.235,.215,l));}
 gl_FragColor=vec4(mix(c,h,smoothstep(38.,110.,distance(cameraPosition,w))),1.);}`}),sea=new THREE.Mesh(new THREE.CircleGeometry(150,40).rotateX(-PI/2),seaM);falls.add(sea);
export const BEND=4;
// dir: akış yönü, lip: kenarın oyuncuya uzaklığı
export function setFalls(o,n=0){const u=lavaMat.uniforms,s=skyMat.uniforms;falls.visible=!!o;if(!o){u.lip.value=999;s.nk.value=0;u.off.value.set(0,0);U.uCoat.value=1;hills.position.y=0;return}
 const nx=WORLDS[n],l=nx.lava[1],m=rgb(nx.sky[2]).map((v,k)=>v*.55+l[k]*.45);u.dir.value.set(o.dx,o.dz);u.org.value.set(o.x,o.z);u.lip.value=o.lip;u.off.value.set(o.dx*o.flow,o.dz*o.flow);u.nextC.value.fromArray(m);s.nx.value.fromArray(m);s.nk.value=o.k;
 [seaM.uniforms.c1,seaM.uniforms.c2,seaM.uniforms.c3].forEach((x,k)=>x.value.fromArray(nx.lava[k]));seaM.uniforms.h.value.fromArray(m);U.uCoat.value=o.tau>0?0:1;sea.position.set(o.x+o.dx*60,-46,o.z+o.dz*60);
 mist.forEach((q,k)=>{const R=k*.618%1,ph=(o.t*(.35+R*.3)+R*7)%1,side=((k*.381)%1-.5)*64;q.position.set(o.x+o.dx*(o.lip+2.5+R*3)-o.dz*side,-2.5+ph*6,o.z+o.dz*(o.lip+2.5+R*3)+o.dx*side);const z=5+R*5+ph*4;q.scale.set(z,z,1);q.material.opacity=o.k*(.75-.55*min(1,o.tau*2.5))*sin(ph*PI)})}

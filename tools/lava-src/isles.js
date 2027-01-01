// Ada modelleri: zengin örgü + o örgüden çıkarılan yükseklik haritası (ayak tam görünen yüzeye basar)
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,abs,min,max,hypot,sqrt,floor,round,atan2}=Math;
export const BASE=.34;const N=96;
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Tek malzeme: bütün şekerler aynı gölgelendiriciyi kullanır; renk, doku katmanı, parlaklık ve gölgelenme köşe noktalarında durur.
// Böylece her ada tek çizim çağrısıdır ve telefon daha az yorulur.
export const LAYERS=['biscuit','dough','cookie','waffle','oreo','sugar','shell','glaze'],LN=512;
const arr=srgb=>{const t=new THREE.DataArrayTexture(new Uint8Array(4*LAYERS.length).fill(srgb?235:128).map((v,i)=>!srgb&&i%4==2?255:i%4==3?255:v),1,1,LAYERS.length);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t};
export const U={tA:{value:arr(true)},tN:{value:arr(false)},uLava:{value:new THREE.Color('#a85a20')},uDeep:{value:new THREE.Color('#4a2010')},uRim:{value:new THREE.Color('#ffd9c0')},uT:{value:0},uCoat:{value:1},uDark:{value:0},uLamp:{value:new THREE.Vector4()},uSee:{value:new THREE.Vector3()}};
// karanlık dünya: oyuncunun feneri ve kulenin ışığı
export const LAMP='uniform float uDark;uniform vec4 uLamp;float lampAt(vec2 p){return max(smoothstep(8.6,3.4,distance(p,uLamp.xy)),.85*smoothstep(8.,2.5,distance(p,uLamp.zw)));}';
export const ready=(async()=>{const img=n=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src='a/t_'+n+'.webp'});
 const c=document.createElement('canvas');c.width=c.height=LN;const g=c.getContext('2d',{willReadFrequently:true});
 for(const[suf,key,srgb]of[['','tA',true],['_n','tN',false]]){const all=new Uint8Array(LN*LN*4*LAYERS.length);
  for(let k=0;k<LAYERS.length;k++){const i=await img(LAYERS[k]+suf);g.clearRect(0,0,LN,LN);g.drawImage(i,0,0,LN,LN);all.set(g.getImageData(0,0,LN,LN).data,k*LN*LN*4)}
  const t=new THREE.DataArrayTexture(all,LN,LN,LAYERS.length);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;U[key].value=t}})().catch(()=>{});
// kind: 'near' yakın ada, 'mid' uzaktaki ada (ince ayrıntı okunmaz), 'hill' ufuktaki tepeler
export function candyMat(kind,fogC){const hill=kind=='hill',near=kind=='near'||kind=='tower',m=new THREE.MeshLambertMaterial({vertexColors:true,fog:!hill});
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);if(hill)sh.uniforms.uFog=fogC;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aK;attribute float aO;varying vec4 vK;varying float vO;varying vec2 vU;varying vec3 vW;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvK=vec4(floor(aK.x*255./16.),aK.y,aK.z*2.008,aK.w);vO=aO;vU=uv;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
   uniform sampler2DArray tA,tN;uniform vec3 uLava,uDeep,uRim;uniform float uT,uCoat;uniform vec3 uSee;${LAMP}${hill?'uniform vec3 uFog;':''}varying vec4 vK;varying float vO;varying vec2 vU;varying vec3 vW;
   mat3 frameOf(vec3 e,vec3 n,vec2 uv){vec3 q0=dFdx(e),q1=dFdy(e);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,n),b=cross(n,q0);vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B));float k=d==0.?0.:inversesqrt(d);return mat3(T*k,B*k,n);}`)
   .replace('#include <map_fragment>',`${kind=='tower'?'if(uSee.z>.01&&vW.y>.72&&distance(vW.xz,uSee.xy)<1.9&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))<uSee.z*.93)discard;':''}float lay=floor(vK.x+.5);vec3 tc=texture(tA,vec3(vU,lay)).rgb;${near?`float fine=smoothstep(15.,10.,length(vViewPosition));if(fine>0.){vec3 td=texture(tA,vec3(vU*3.7+.3,lay)).rgb;tc*=mix(1.,clamp(dot(td,vec3(.333))/max(.05,dot(tc,vec3(.333))),.55,1.5),.38*fine);}`:''}diffuseColor.rgb*=tc;`)
   .replace('#include <normal_fragment_maps>',`vec3 baseN=normal;{vec2 a=texture(tN,vec3(vU,lay)).xy*2.-1.;${near?'if(fine>0.)a+=(texture(tN,vec3(vU*3.7+.3,lay)).xy*2.-1.)*.55*fine;':''}normal=normalize(frameOf(-vViewPosition,normal,vU)*normalize(vec3(a*vK.z,1.)));}`)
   .replace('#include <opaque_fragment>',`vec3 nW=inverseTransformDirection(normal,viewMatrix),eV=normalize(vViewPosition);float nv=saturate(dot(eV,normal));
   // şeker parlaklığı: net ışık, geniş parıltı ve gökyüzünün hafif yansıması
   {vec3 L=directionalLights[0].direction,hv=normalize(L+eV);float s=saturate(dot(normalize(mix(baseN,normal,.35)),hv)),s2=saturate(dot(normal,hv));outgoingLight+=vec3(1.,.97,.92)*(pow(s,180.)*.95+pow(s,26.)*.12+pow(s2,42.)*.3)*vK.y*smoothstep(.2,.7,vO)*${hill?'.12':'1.'};
    float up=nW.y*.5+.5;outgoingLight+=mix(uLava*.06,uRim*.11+.03,up)*vK.y*(.35+.65*pow(1.-nv,3.))*vO;}
   outgoingLight*=mix(vec3(.34,.2,.24),vec3(1.),vO);outgoingLight+=diffuseColor.rgb*vK.w*(.1+.25*(1.-nv)*(1.-nv));
   outgoingLight+=uRim*diffuseColor.rgb*pow(1.-nv,3.)*(.25+.5*vK.y)*vO;
   ${hill?'outgoingLight=mix(uFog,outgoingLight,.36+.42*smoothstep(-.5,6.,vW.y));outgoingLight*=mix(vec3(1.),vec3(.5,.45,.7),uDark);':`if(uDark>0.)outgoingLight*=mix(vec3(1.),mix(vec3(.1,.08,.2),vec3(1.12,1.,.84),lampAt(vW.xz)),uDark);
// lav ışığı alttan vurur, tabana yapışan sıvı dalgayla çıkar iner
   if(vW.y<1.6){outgoingLight+=uLava*(diffuseColor.rgb*.8+.1)*saturate(.55-.55*nW.y)*exp(-abs(vW.y)*3.)*1.5;
   if(vW.y<.22){float ln=.1+.03*sin(vW.x*8.+vW.z*3.)+.03*sin(vW.z*9.-uT*1.3);float k=smoothstep(ln+.03,ln-.01,vW.y)*smoothstep(-1.1,-.5,vW.y)*uCoat;vec3 c=mix(uDeep,uLava,.45+.4*saturate(nW.y+.4));c+=vec3(.9)*pow(saturate(1.-abs(vW.y-ln+.02)*26.),3.)*.35;outgoingLight=mix(outgoingLight,c,k);}}`}
   #include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'candy'+kind;return m}
// malzeme tarifi: [katman, renk, parlaklık, kabartma, iç ışık]
const S=(l,c='#ffffff',g=0,n=1,t=0)=>({l:LAYERS.indexOf(l),c:new THREE.Color(c),g,n,t});
export const MAT={
 biscuit:S('biscuit','#ffffff',.05,1.3),biscuitTop:S('biscuit','#f6e2c8',.05,1.4),choc:S('glaze','#6a3016',.9),rimStable:S('glaze','#fff3dc',.7),
 dough:S('dough','#ffffff',.18,1),pink:S('glaze','#ff6fb2',.95,1,.25),mint:S('glaze','#6fe6c4',.95,1,.25),cocoa:S('glaze','#74381a',.95),lilac:S('glaze','#b48cff',.95,1,.25),lemon:S('glaze','#ffe15c',.95,1,.25),
 white:S('sugar','#fff3ea',.03,1,.5),rose:S('sugar','#ff9cc4',.03,1,.5),blue:S('sugar','#9bd2fa',.03,1,.5),yellow:S('sugar','#ffd766',.03,1,.5),
 oreo:S('oreo','#ffffff',.16,1.5),cream:S('glaze','#fdebc9',.25,1,.3),
 mac:S('shell','#ff7cae',.42,.55,.3),mac2:S('shell','#a583fa',.42,.55,.3),mac3:S('shell','#63d99a',.42,.55,.3),mac4:S('shell','#ffc95c',.42,.55,.3),
 waffle:S('waffle','#ffffff',.2,1.3),butter:S('glaze','#ffe264',.6,1,.5),syrup:S('glaze','#9a430a',1,.5,.3),cookie:S('cookie','#ffffff',.06,1.6),
 caramel:S('glaze','#b4580c',1,.6,.35),custard:S('shell','#ffe09a',.45,.5,.55),berry:S('glaze','#4a4fb8',.5,1),
 bean:['#ff3258','#2fc456','#2f93ff','#ffb018','#a352e8'].map(c=>S('glaze',c,1,.4,.35)),
 candy:['#ffffff','#ffd23f','#3fd0c9','#7a4fe0','#5ad05a','#ff4f6d'].map(c=>S('glaze',c,.85,.5,.2))};
const dummy=new THREE.MeshBasicMaterial();
// dokuyu her yüzeyde aynı sıklıkta döşe: üçgenin baktığı eksene göre düzlemsel UV
function boxUV(g,S=.62){const p=g.attributes.position.array,uv=new Float32Array(p.length/3*2);
 for(let i=0;i<p.length;i+=9){const ux=p[i+3]-p[i],uy=p[i+4]-p[i+1],uz=p[i+5]-p[i+2],vx=p[i+6]-p[i],vy=p[i+7]-p[i+1],vz=p[i+8]-p[i+2],ax=abs(uy*vz-uz*vy),ay=abs(uz*vx-ux*vz),az=abs(ux*vy-uy*vx),m=ay>=ax&&ay>=az?0:ax>=az?1:2;
  for(let k=0;k<3;k++){const x=p[i+k*3],y=p[i+k*3+1],z=p[i+k*3+2],o=(i/3+k)*2;uv[o]=(m==1?z:x)*S;uv[o+1]=(m==0?z:y)*S}}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2))}
// bütün parçaları tek örgüde birleştir; küçük süsler sonda durur, uzaktaki adada çizilmez
export function merge(group,map,scaleUV){group.updateMatrixWorld(true);const list=[];group.traverse(m=>m.isMesh&&list.push(m));list.sort((a,b)=>(a.userData.noH?1:0)-(b.userData.noH?1:0));
 const gs=[];let body=0;const c=new THREE.Color();
 for(const m of list){const q=m.userData.spec,src=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone(),g=new THREE.BufferGeometry();g.setAttribute('position',src.attributes.position);g.setAttribute('normal',src.attributes.normal);
  const n=g.attributes.position.count,C=new Uint8Array(n*4),K=new Uint8Array(n*4),P=g.attributes.position;
  for(let i=0;i<n;i++){const s=q.f?q.f(P.getX(i),P.getY(i),P.getZ(i)):q;C.set([s.c.r*255+.5,s.c.g*255+.5,s.c.b*255+.5,255],i*4);K.set([s.l*16+8,s.g*255,s.n*127,s.t*255],i*4)}
  g.setAttribute('color',new THREE.BufferAttribute(C,4,true));g.setAttribute('aK',new THREE.BufferAttribute(K,4,true));g.applyMatrix4(m.matrixWorld);gs.push(g);if(!m.userData.noH)body+=n}
 const g=mergeGeometries(gs);boxUV(g,scaleUV);const P=g.attributes.position,Nn=g.attributes.normal,O=new Float32Array(P.count).fill(1);
 if(map){const{h,E,cell}=map,at=(x,z)=>{const i=round((x+E)/cell),j=round((z+E)/cell);return i<0||j<0||i>=N||j>=N?-9:h[j*N+i]};
  for(let i=0;i<P.count;i++){const x=P.getX(i)+Nn.getX(i)*.03,y=P.getY(i)+.015,z=P.getZ(i)+Nn.getZ(i)*.03;let o=0;
   for(let a=0;a<8;a++){const cx=cos(a*.785+.2),sz=sin(a*.785+.2);let t=0;for(const d of[.07,.17,.34]){const e=at(x+cx*d,z+sz*d)-y;if(e>0)t=max(t,e/hypot(e,d))}o+=t}
   O[i]=y<BASE-.16?.8:max(.12,1-o/8*1.25)}}
 g.setAttribute('aO',new THREE.BufferAttribute(Uint8Array.from(O,v=>v*255),1,true));{const q=new Int8Array(P.count*4);for(let i=0;i<P.count;i++){q[i*4]=Nn.getX(i)*127;q[i*4+1]=Nn.getY(i)*127;q[i*4+2]=Nn.getZ(i)*127}g.setAttribute('normal',new THREE.BufferAttribute(q,4,true))}g.computeBoundingSphere();
 const far=new THREE.BufferGeometry();for(const k in g.attributes)far.setAttribute(k,g.attributes[k]);far.setDrawRange(0,body);far.boundingSphere=g.boundingSphere;return{near:g,far}}
const geo={},G=(k,f)=>geo[k]||(geo[k]=f());
// yuvarlatılmış kenarlı yastık (torna): yarıçap r, yükseklik h, kenar yumuşaklığı b
export const pill=(r,h,b,dome=0)=>G(`p${r.toFixed(3)},${h.toFixed(3)},${b},${dome}`,()=>{const p=[new THREE.Vector2(.001,0),new THREE.Vector2(r-b,0)];
 for(let i=0;i<=6;i++){const a=-PI/2+i/6*PI/2;p.push(new THREE.Vector2(r-b+cos(a)*b,b+sin(a)*b))}
 for(let i=0;i<=6;i++){const a=i/6*PI/2;p.push(new THREE.Vector2(r-b+cos(a)*b,h-b+sin(a)*b))}
 for(let i=1;i<=7;i++){const u=1-i/7;p.push(new THREE.Vector2(max(.001,(r-b)*u),h+dome*(1-u*u)))}
 return new THREE.LatheGeometry(p,26)});
export function add(g,gm,m,x=0,y=0,z=0,o){const q=new THREE.Mesh(gm,dummy);q.userData.spec=m;q.position.set(x,y,z);if(o?.flat)q.userData.noH=true;g.add(q);return q}
export const torus=(R,t,ws=8,ts=36)=>G(`t${R.toFixed(3)},${t.toFixed(3)},${ws},${ts}`,()=>new THREE.TorusGeometry(R,t,ws,ts).rotateX(-PI/2));
export const ball=G('ball',()=>new THREE.SphereGeometry(1,16,12));
const bead=G('bead',()=>new THREE.SphereGeometry(1,7,5));
const sprinkle=G('spr',()=>new THREE.CapsuleGeometry(.022,.1,1,5).rotateZ(PI/2));
// üstü krema kaplı halka: borunun üst yarısı, alt kenarı damlalı
function icing(R,t,seed){const Rn=seeded(seed),ph=Rn()*7,g=new THREE.TorusGeometry(R,t,16,52),p=g.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=atan2(v.y,v.x);c.set(cos(a)*R,sin(a)*R,0);const d=v.clone().sub(c),rad=(d.x*cos(a)+d.y*sin(a))/t,up=d.z/t;
  const edge=-.05+.3*max(0,sin(a*9+ph))**3+.14*sin(a*4+ph*2)-.05; // yüksek değer = kısa krema
  const low=.28-edge; let k=1.07; if(up<low){k=.9}   // damla sınırının altı hamurun içine girer
  p.setXYZ(i,c.x+d.x*k,c.y+d.y*k,c.z+d.z*k)}
 g.rotateX(-PI/2);g.computeVertexNormals();return g}
function sprinkles(g,R,fy,rmin,rmax,n){for(let i=0;i<n;i++){const a=R()*7,d=rmin+(rmax-rmin)*R(),y=fy(d);if(y==null)continue;const q=add(g,sprinkle,MAT.candy[i%6],cos(a)*d,y,sin(a)*d,{flat:1});q.rotation.y=R()*7}}
export const TYPES={
 donut:{soft:.13,build(g,r,R){const Rr=r*.58,tb=r*.33,y=BASE+tb*.6,sy=.8;const a=add(g,torus(Rr,tb,16,48),MAT.dough,0,y,0);a.scale.y=sy;
   const m=[MAT.pink,MAT.mint,MAT.cocoa,MAT.lilac,MAT.lemon][floor(R()*5)];const ic=add(g,icing(Rr,tb,floor(R()*999)),m,0,y+.015,0);ic.scale.y=sy;
   sprinkles(g,R,d=>{const q=tb*tb*1.14-(d-Rr)**2;return q>0?y+.02+sy*sqrt(q):null},Rr-tb*.75,Rr+tb*.75,64)}},
 marsh:{soft:.24,build(g,r,R){const col=[MAT.white,MAT.rose,MAT.blue,MAT.yellow];for(let k=0;k<6;k++){const a=k*1.047+R(),d=k?r*.58:0,s=r*(k?.29+R()*.07:.42),h=k?.24+R()*.3:.58+R()*.1;
   const q=add(g,pill(s,h,min(s*.4,h*.45),s*.16),col[floor(R()*4)],cos(a)*d,BASE-.02,sin(a)*d);q.rotation.set((R()-.5)*.14,R()*7,(R()-.5)*.14)}}},
 oreo:{soft:.04,build(g,r){add(g,pill(r*.92,.2,.05),MAT.oreo,0,BASE,0);add(g,pill(r*.95,.17,.08),MAT.cream,0,BASE+.18,0);add(g,pill(r*.92,.2,.05),MAT.oreo,0,BASE+.33,0);const y=BASE+.53;
   add(g,torus(r*.76,.04),MAT.oreo,0,y,0);add(g,torus(r*.4,.035),MAT.oreo,0,y,0);
   for(let k=0;k<18;k++){const a=k*PI/9,q=add(g,G('dot'+r,()=>new THREE.CylinderGeometry(r*.04,r*.058,.07,10).translate(0,.035,0)),MAT.oreo,cos(a)*r*.84,y-.02,sin(a)*r*.84)}
   for(let k=0;k<10;k++){const a=k*PI/5,q=add(g,bead,MAT.oreo,cos(a)*r*.58,y,sin(a)*r*.58);q.scale.set(r*.13,.045,r*.05);q.rotation.y=-a}
   const c=add(g,pill(r*.24,.07,.035),MAT.oreo,0,y-.01,0)}},
 macaron:{soft:.14,build(g,r,R){const m=[MAT.mac,MAT.mac2,MAT.mac3,MAT.mac4][floor(R()*4)];
   const shell=(y,h,dm)=>add(g,pill(r*.92,h,h*.48,dm),m,0,y,0);shell(BASE,.16,0);add(g,pill(r*.86,.2,.08),MAT.cream,0,BASE+.12,0);shell(BASE+.28,.15,.32);
   for(const y of[BASE+.13,BASE+.3])for(let k=0;k<44;k++){const a=k/44*PI*2,q=add(g,bead,m,cos(a)*r*.9,y+(R()-.5)*.02,sin(a)*r*.9,{flat:1});q.scale.set(.05+R()*.025,.035,.05+R()*.025)}}},
 waffle:{soft:.07,build(g,r){add(g,pill(r*.96,.2,.07),MAT.waffle,0,BASE,0);const y=BASE+.17,step=r*.42,L=r*.94;
   for(let k=-2;k<=2;k++){const o=k*step,len=2*sqrt(max(0,L*L-o*o));if(len<.2)continue;for(const ax of[0,1]){const q=add(g,G(`cap${len.toFixed(2)}`,()=>new THREE.CapsuleGeometry(.075,len-.15,4,10).rotateZ(PI/2)),MAT.waffle,ax?o:0,y+.02+ax*.003,ax?0:o);q.rotation.y=ax?PI/2:0;q.scale.y=.85}}
   const s=add(g,pill(r*.42,.06,.03),MAT.syrup,-.02,y+.045,.02);s.scale.set(1.1,1,.8);const b=add(g,G('butter'+r,()=>new THREE.BoxGeometry(r*.4,.17,r*.4,1,1,1)),MAT.butter,.04,y+.17,-.03);b.rotation.set(.04,.5,-.03)}},
 swirl:{soft:.2,build(g,r,R){add(g,pill(r*.94,.16,.07),MAT.dough,0,BASE,0);const m=[MAT.white,MAT.rose,MAT.pink,MAT.cocoa][floor(R()*4)],y0=BASE+.16;
   const pts=[],turns=2.6;for(let i=0;i<=150;i++){const u=i/150,a=u*turns*PI*2,d=r*.74*(1-u*.9);pts.push(new THREE.Vector3(cos(a)*d,y0+u*.46,sin(a)*d))}
   const c=new THREE.CatmullRomCurve3(pts);add(g,new THREE.TubeGeometry(c,170,r*.16,14),m);add(g,ball,m,pts[0].x,pts[0].y,pts[0].z).scale.setScalar(r*.16);add(g,pill(r*.3,.4,.15,.1),m,0,y0,0);
   const ch=add(g,ball,MAT.bean[0],0,y0+.62,0,{flat:1});ch.scale.setScalar(r*.12);sprinkles(g,R,d=>y0+.46*(1-d/(r*.74))+r*.15,0,r*.7,30)}},
 cookie:{soft:.04,build(g,r,R){const gm=pill(r*.95,.26,.11,.07).clone(),p=gm.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),a=atan2(z,x),k=1+.045*sin(a*5)+.03*sin(a*11+2);p.setX(i,x*k*.98);p.setZ(i,z*k*.98);if(p.getY(i)>.2)p.setY(i,p.getY(i)+.035*sin(x*7)*cos(z*6))}gm.computeVertexNormals();add(g,gm,MAT.cookie,0,BASE,0);
   for(let k=0;k<11;k++){const a=k*2.4,d=r*.8*sqrt((k+.6)/11),s=.09+R()*.07;const q=add(g,G('chunk',()=>new THREE.DodecahedronGeometry(1,0)),MAT.cocoa,cos(a)*d,BASE+.3,sin(a)*d);q.scale.set(s*1.3,s*.75,s);q.rotation.set(R(),R()*7,R())}}},
 beans:{soft:.1,build(g,r,R){const cap=G('bean'+r,()=>{const c=new THREE.CapsuleGeometry(r*.2,r*.28,6,16).rotateZ(PI/2),p=c.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/(r*.34);p.setZ(i,p.getZ(i)+(x*x-.35)*r*.1)}c.computeVertexNormals();return c});
   for(let k=0;k<7;k++){const a=k*1.047+.2,d=k<6?r*.58:0,q=add(g,cap,MAT.bean[(k+floor(R()*5))%5],cos(a)*d,BASE+r*.16+R()*.05,sin(a)*d);q.rotation.set((R()-.5)*.3,-a+PI/2+(R()-.5)*.6,(R()-.5)*.25)}}},
 lolly:{soft:.05,build(g,r,R){const cs=[[MAT.candy[5],MAT.candy[0]],[MAT.candy[3],MAT.candy[1]],[MAT.candy[2],MAT.candy[0]]][floor(R()*3)],turn=r=>r*9.5;
   const gm=G('lolly'+r,()=>{const p=[new THREE.Vector2(.001,0),new THREE.Vector2(r*.86,0)];for(let i=0;i<=5;i++){const a=-PI/2+i/5*PI;p.push(new THREE.Vector2(r*.86+cos(a)*r*.09,.15+sin(a)*.15))}for(let i=1;i<=18;i++)p.push(new THREE.Vector2(max(.001,r*.86*(1-i/18)),.3+.05*sin(i/18*PI/2)));
     const q=new THREE.LatheGeometry(p,84),v=q.attributes.position;for(let i=0;i<v.count;i++)if(v.getY(i)>.29){const d=hypot(v.getX(i),v.getZ(i));v.setY(i,v.getY(i)+.035*sin(atan2(v.getZ(i),v.getX(i))*3+d/r*9.5)*min(1,d/r*4))}q.computeVertexNormals();return q});
   add(g,gm,{f:(x,y,z)=>cs[sin(atan2(z,x)*3+hypot(x,z)/r*9.5)>0?0:1]},0,BASE,0);add(g,ball,MAT.candy[0],0,BASE+.33,0).scale.set(r*.13,.07,r*.13)}},
 flan:{soft:.3,build(g,r,R){const H=.56,gm=G('flan'+r,()=>{const p=[new THREE.Vector2(.001,0)];for(let i=0;i<=14;i++){const u=i/14;p.push(new THREE.Vector2(r*(.9-.17*u),H*u*.94))}for(let i=1;i<=4;i++){const a=i/4*PI/2;p.push(new THREE.Vector2(r*.73-.05+cos(a)*.05,H*.94+sin(a)*.045))}for(let i=1;i<=7;i++)p.push(new THREE.Vector2(max(.001,(r*.73-.05)*(1-i/7)),H+.03*i/7));
     const q=new THREE.LatheGeometry(p,96),v=q.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i),d=hypot(x,z);if(d<r*.6||v.getY(i)>H*.97)continue;const k=1+.035*cos(atan2(z,x)*16);v.setX(i,x*k);v.setZ(i,z*k)}q.computeVertexNormals();return q}),ph=R()*7;
   add(g,gm,{f:(x,y,z)=>{const a=atan2(z,x);return y>H*.8-.16*max(0,sin(a*7+ph))**2-.07*sin(a*3+ph)?MAT.caramel:MAT.custard}},0,BASE,0);add(g,pill(r*.2,.09,.04,.04),MAT.white,0,BASE+H+.01,0);const c=add(g,ball,MAT.bean[0],0,BASE+H+.16,0,{flat:1});c.scale.setScalar(r*.1)}},
 pancake:{soft:.12,build(g,r,R){for(let k=0;k<3;k++)add(g,pill(r*(.93-k*.03),.17,.08),{f:(x,y,z)=>y>.14&&hypot(x,z)<r*.8?MAT.waffle:MAT.dough},(R()-.5)*.08,BASE+k*.155,(R()-.5)*.08);const y=BASE+.46,ph=R()*7;
   const gm=G('syr'+r,()=>{const q=new THREE.LatheGeometry([[.001,.05],[.3,.05],[.55,.045],[.68,.03],[.72,0]].map(([a,b])=>new THREE.Vector2(a*r,b)).reverse(),60),v=q.attributes.position;for(let i=0;i<v.count;i++){const a=atan2(v.getZ(i),v.getX(i)),k=1+.16*sin(a*5+1)+.09*sin(a*8);v.setX(i,v.getX(i)*k);v.setZ(i,v.getZ(i)*k)}q.computeVertexNormals();return q});add(g,gm,MAT.syrup,0,y+.01,0);
   for(let k=0;k<5;k++){const a=ph+k*1.256,q=add(g,G('drip',()=>new THREE.CapsuleGeometry(.07,.26,4,10)),MAT.syrup,cos(a)*r*.93,y-.14-R()*.06,sin(a)*r*.93);q.scale.y=.8+R()*.5}
   const b=add(g,G('butter'+r,()=>new THREE.BoxGeometry(r*.36,.15,r*.36)),MAT.butter,0,y+.1,0);b.rotation.y=.5;for(let k=0;k<4;k++){const a=ph+k*1.7+.4;add(g,ball,k%2?MAT.berry:MAT.bean[0],cos(a)*r*.48,y+.11,sin(a)*r*.48,{flat:1}).scale.setScalar(.085)}}},
 plaza:{soft:0,build(g,r){add(g,pill(r*.97,.08,.04),MAT.waffle,0,BASE-.02,0);add(g,torus(r*.62,.05),MAT.cream,0,BASE+.05,0);
   for(let k=0;k<16;k++){const a=k*PI/8;add(g,ball,MAT.candy[1+k%5],cos(a)*r*.84,BASE+.06,sin(a)*r*.84).scale.setScalar(.09)}}},
 start:{soft:0,build(g,r,R){TYPES.oreo.build(g,r,R)}}};
export const NAMES=Object.keys(TYPES).filter(n=>n!='plaza'&&n!='start');
// yukarıdan üçgen tarama: her hücrede en yüksek nokta

function bake(group,r){const E=r*1.08,h=new Float32Array(N*N).fill(-9),cell=2*E/(N-1);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(hypot(x*cell-E,y*cell-E)<=r*1.01)h[y*N+x]=BASE}
 group.updateMatrixWorld(true);const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
 group.traverse(m=>{if(!m.isMesh||m.userData.noH||m.userData.body)return;const p=m.geometry.attributes.position,ix=m.geometry.index,n=ix?ix.count:p.count;
  for(let t=0;t<n;t+=3){a.fromBufferAttribute(p,ix?ix.getX(t):t).applyMatrix4(m.matrixWorld);b.fromBufferAttribute(p,ix?ix.getX(t+1):t+1).applyMatrix4(m.matrixWorld);c.fromBufferAttribute(p,ix?ix.getX(t+2):t+2).applyMatrix4(m.matrixWorld);
   const d=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);if(abs(d)<1e-9)continue;
   const x0=max(0,Math.ceil((min(a.x,b.x,c.x)+E)/cell)),x1=min(N-1,floor((max(a.x,b.x,c.x)+E)/cell)),z0=max(0,Math.ceil((min(a.z,b.z,c.z)+E)/cell)),z1=min(N-1,floor((max(a.z,b.z,c.z)+E)/cell));
   for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){const px=i*cell-E,pz=j*cell-E,u=((b.z-c.z)*(px-c.x)+(c.x-b.x)*(pz-c.z))/d,v=((c.z-a.z)*(px-c.x)+(a.x-c.x)*(pz-c.z))/d;if(u<-.001||v<-.001||u+v>1.001)continue;
    const y=u*a.y+v*b.y+(1-u-v)*c.y;if(y>h[j*N+i])h[j*N+i]=y}}});
 return{h,E,cell}}
export function heightAt(pr,lx,lz){const{h,E,cell}=pr.map,fx=(lx+E)/cell,fz=(lz+E)/cell,i=floor(fx),j=floor(fz);if(i<0||j<0||i>=N-1||j>=N-1)return-9;
 const a=h[j*N+i],b=h[j*N+i+1],c=h[(j+1)*N+i],d=h[(j+1)*N+i+1];if(a<-1||b<-1||c<-1||d<-1)return max(a,b,c,d);const u=fx-i,v=fz-j;return(a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v}
// Modeller önceden hazırlanır (bake.py -> a/isles.bin): sıkıştırılmış, sadeleştirilmiş, oyun sırasında hesap yok
const PRE={},protos={};export const R0=1.18;
export const models=fetch('a/isles2.bin').then(async r=>{if(!r.ok)throw 0;const b=await r.arrayBuffer(),u=new Uint8Array(b);return u[0]==31&&u[1]==139?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b}).then(b=>{const n=new DataView(b).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o0=4+n+(4-n%4)%4;
 const geo=q=>{let o=o0+q.o;const n=q.v,a=new THREE.BufferGeometry(),take=(T,k)=>{const r=new T(b.slice(o,o+k*T.BYTES_PER_ELEMENT));o+=k*T.BYTES_PER_ELEMENT;return r};
  const p=take(Int16Array,n*3),uv=take(Int16Array,n*2),ix=take(Uint16Array,q.i),no=take(Int8Array,n*4),c=take(Uint8Array,n),P=new Float32Array(n*3),W=new Float32Array(n*2),C=new Uint8Array(n*4),K=new Uint8Array(n*4),O=new Uint8Array(n),k=q.e/32767;
  for(let i=0;i<n*3;i++)P[i]=p[i]*k;for(let i=0;i<n*2;i++)W[i]=uv[i]*k*q.s;
  for(let i=0;i<n;i++){const z=J.pal[c[i]];for(let j=0;j<4;j++){C[i*4+j]=z[j];K[i*4+j]=z[4+j]}O[i]=no[i*4+3]*2;no[i*4+3]=0}
  const at=(k,A,s,nn)=>a.setAttribute(k,new THREE.BufferAttribute(A,s,nn));at('position',P,3);at('normal',no,4,true);at('uv',W,2);at('color',C,4,true);at('aK',K,4,true);at('aO',O,1,true);a.setIndex(new THREE.BufferAttribute(ix,1));a.computeBoundingSphere();return a};
 for(const k in J.m){const q=J.m[k],e=PRE[k]={near:geo(q.near),far:q.far?geo(q.far):null};if(q.h!=null){const u=new Uint16Array(b.slice(o0+q.h,o0+q.h+N*N*2)),h=new Float32Array(N*N);for(let i=0;i<h.length;i++)h[i]=u[i]?u[i]/8000-1:-9;e.map={h,E:q.E,cell:2*q.E/(N-1)};e.soft=q.soft}}return PRE}).catch(()=>PRE);
export const pre=k=>PRE[k];
export function buildProto(type,r,v,extra){const g=new THREE.Group(),R=seeded(v*971+round(r*100)+type.length*37);
 const body=add(g,G('stem'+r,()=>new THREE.CylinderGeometry(r*.99,r*.7,1.8,40,1,true)),MAT.biscuit,0,BASE-1.04,0);body.userData.body=true;
 const deck=add(g,pill(r*1.04,.22,.09),MAT.biscuitTop,0,BASE-.22,0);deck.userData.body=true;
 add(g,torus(r*1.03,.065,10,56),type=='plaza'?MAT.rimStable:MAT.choc,0,BASE-.1,0).userData.body=true;
 TYPES[type].build(g,r,R);extra?.(g,r);g.updateMatrixWorld(true);const map=bake(g,r);return{...merge(g,map),map,soft:TYPES[type].soft}}
export function proto(type,v,extra){const k=type+v;return protos[k]||(protos[k]=PRE[k]||buildProto(type,type=='plaza'?2.85:R0,v,extra))}
export function buildRim(){const g=new THREE.Group();add(g,torus(R0*1.03,.078,10,48),MAT.rimStable,0,BASE-.1,0);return merge(g,null)}
let rimG;export const rim=()=>rimG||(rimG=(PRE.rim||buildRim()).near);

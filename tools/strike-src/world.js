// Sweet Strike dünyası: yol, ışıklar, dağlar, gökyüzü. Yol koordinatı: s (ileri), v (yana, + sağ), h (yukarı)
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,abs,min,max,sqrt,exp,hypot,floor}=Math;
export const HW=4.7,S0=-16;
// level kurulunca değişenler (import eden dosyalar hep son halini görür)
export let ST=[],S1=152,GIANT=143.6,REG=[],TUBES=[],GAPS=[],RIDES=[],WK=[0],RG=[],LV=null,BOSS=true;
let sd_=12;export const rnd=()=>{sd_=sd_+0x6D2B79F5|0;let t=Math.imul(sd_^sd_>>>15,1|sd_);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const col=c=>new THREE.Color(c);
export const SPC=['#ff4d8d','#ffd21f','#35c8ff','#7be04a','#a65bff','#ff8a2f'].map(col);
const time={value:0},ballS={value:0};export const U={time,ballS};
let CV=[.58,62,0];const head=s=>CV[0]*sin((s-12+CV[2])/CV[1]*2*PI)*min(1,max(0,(s+4)/26));
const g=(s,m,w)=>exp(-(((s-m)/w)**2));
// yükseklik: hafif iniş + her kol çiftinden sonra bir tümsek + küçük dalgalar
export const H=s=>{let a=-.11*s+.22*sin(s*.55)*g((s+6)%24-20.5,0,3);const i=Math.round((s-18.7)/24);for(let k=max(0,i-1);k<=min(ST.length-1,i+1);k++)a+=(k==ST.length-1&&BOSS?.75:1.95)*g(s,ST[k]+6.7,2.5);return a};
export const slope=s=>(H(s+.05)-H(s-.05))/.1;
let N=3,PX=new Float32Array(3),PZ=new Float32Array(3);
export const yaw=head;
export function toW(s,v=0,h=0,o=new THREE.Vector3()){const f=min(N-1.001,max(0,(s-S0)*2)),i=floor(f),k=f-i,a=head(s);return o.set(PX[i]+(PX[i+1]-PX[i])*k+cos(a)*v,H(s)+h,PZ[i]+(PZ[i+1]-PZ[i])*k+sin(a)*v)}
export const reg=s=>{let k=0;while(k<TUBES.length&&s>(TUBES[k][0]+TUBES[k][1])/2)k++;return k},th=s=>WK[reg(s)];
export const isGap=(s,side)=>GAPS.some(q=>q[0]==side&&s>q[1]&&s<q[2]);
// level verisinden yolu kurar: kol yerleri, bölgeler, tüpler, açık kenarlar
export function setLevel(L,i){sd_=12+i*977;CV=L.curve;const n=L.secs.length;ST=L.secs.map((_,k)=>12+24*k);const q=ST[n-1];BOSS=L.secs[n-1]=='boss';GIANT=q+11.6;S1=q+20;WK=L.worlds;TUBES=[];L.secs.forEach((x,k)=>{if(x.endsWith('|'))TUBES.push([ST[k]+16.2,ST[k]+21.4])});
 REG=[];let a=S0;for(const t of TUBES){REG.push([a,t[0]+.6]);a=t[1]-.4}REG.push([a,S1]);
 N=(S1+40-S0)*2+1;PX=new Float32Array(N);PZ=new Float32Array(N);{let x=0,z=0;for(let i=1;i<N;i++){const a=head(S0+(i-.5)/2);x+=sin(a)/2;z-=cos(a)/2;PX[i]=x;PZ[i]=z}}
 GAPS=ST.flatMap(q=>[[-1,q+.5,q+4.7],[1,q+.5,q+4.7]]);L.secs.forEach((x,k)=>{const q=ST[k];if(x=='bridge')for(const s of[-1,1])GAPS.push([s,q+10,q+17.5]);else if(!x.endsWith('|')&&x!='boss'&&x!='finish'&&L.diff>.1&&k%2)GAPS.push([k%4==1?1:-1,q+17.4,q+20.2])});
 // her dünyaya bir dev makine, virajın dış yanında
 RIDES=REG.map(([a,b],k)=>{const s=min(b-8,max(a+20,(a+b)/2)),sd=head(s+6)>head(s-6)?-1:1;return[s,sd*13,7]});if(REG[0][1]-REG[0][0]>70)RIDES.push([30,-RIDES[0][1]/13*13,6.5]);
 if(LV){LV.parent&&LV.parent.remove(LV);LV.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.isInstancedMesh)o.dispose()})}LV=new THREE.Group();RG=REG.map(()=>{const g=new THREE.Group();LV.add(g);return g});bulbs.s.length=bulbs.side.length=bulbs.pos.length=0;for(const k in bags)delete bags[k]}
export const TH=[
 {fog:'#6a2bb0',hs:'#a595ff',hg:'#d0409c',hi:.5,sun:'#ffdcc8',si:2.1,lo:'#33127f',hc:'#ff80d1',sky:.74,ct:.5,of:.34,env:.62,bulb:['#ff4d8d','#ffd21f','#35c8ff','#7be04a','#a65bff','#ff8a2f'],fl:[['#ee6abb','#ee6abb'],['#8d5cf0','#8d5cf0']],drip:['#ff6fbd','#8f63f0'],cake:'#fff3e0',post:'#ff5fb4'},
 {fog:'#c0654a',hs:'#ffcaa0',hg:'#8a3a18',bo:1.15,hi:.62,sun:'#ffcf96',si:2.7,lo:'#70283a',hc:'#ffbd78',sky:1.05,ct:.12,of:.6,env:.7,bulb:['#ffb02e','#ff7a1a','#ffe08a','#ff9ad0','#ffc44d','#ff5a3c'],fl:[['#74351a','#84401f'],['#74351a','#84401f']],drip:['#4a1d0b','#e2912f'],cake:'#8a4f33',post:'#e8962e'},
 {fog:'#6f9fe0',hs:'#cfe4ff',hg:'#6f93e6',bo:1.15,hi:.5,sun:'#fff0dc',si:1.75,lo:'#4f7fd6',hc:'#d9e9ff',sky:.8,ct:.25,of:.4,env:.5,bulb:['#ff7ac0','#8fe0ff','#ffffff','#b6a2ff','#7ff0d0','#ffd27a'],fl:[['#8ec4ee','#a6d3f4'],['#8ec4ee','#a6d3f4']],drip:['#ffffff','#ff9ccb'],cake:'#ffe9cf',post:'#ffffff'},
 {fog:'#3b0b7c',hs:'#7f58ff',hg:'#ff2fb0',hi:.42,sun:'#d2b4ff',si:1.2,lo:'#1a0542',hc:'#8a2be0',sky:1,ct:.1,of:.42,env:.6,bulb:['#ff2fd0','#19e3ff','#b4ff2a','#ff3f7f','#7a5bff','#ffe62a'],fl:[['#1d0f58','#27136e'],['#1d0f58','#27136e']],drip:['#19e3ff','#ff2fd0'],cake:'#54308a',post:'#19e3ff'},
 {fog:'#c4838c',hs:'#ffe2cc',hg:'#a05a50',bo:1.2,hi:.55,sun:'#ffdfae',si:2.3,lo:'#8a5470',hc:'#ffd7c2',sky:.95,ct:.2,of:0.3,z:1,env:.6,bulb:['#c79bff','#ffd27a','#ff9ccb','#fff0cf','#a06cff','#ffb36b'],fl:[['#e0a25e','#e0a25e'],['#e0a25e','#e0a25e']],drip:['#fff6ee','#a86bff'],cake:'#ffdca8',post:'#a06cff'},
 {fog:'#2b8fc4',hs:'#cdf4ff',hg:'#ff8f4a',hi:.5,sun:'#fff0d4',si:1.9,lo:'#14609c',hc:'#b4ecff',sky:.88,ct:.3,of:0.4,z:1,env:.55,bulb:['#ff8a1f','#5fe6ff','#ffe14a','#ffffff','#ff5f7a','#39c0ff'],fl:[['#ff7a1c','#ff7a1c'],['#0fa3d8','#0fa3d8']],drip:['#17b6ea','#ff8a2a'],cake:'#ffd9a0',post:'#ffe14a'},
 {fog:'#3a8648',hs:'#e6ffc6',hg:'#2c7238',hi:.5,sun:'#fff2b4',si:2.0,lo:'#195a36',hc:'#aee884',sky:.88,ct:.3,of:0.42,z:1,env:.55,bulb:['#b4ff2a','#ffe14a','#ff5fb4','#5fe0a0','#ff9a2a','#ffffff'],fl:[['#2fa845','#2fa845'],['#8fc21a','#8fc21a']],drip:['#7be04a','#ffd21f'],cake:'#e6c88a',post:'#ff5fb4'},
 {fog:'#e084b0',hs:'#ffe4f2',hg:'#4fbda8',hi:.52,sun:'#fff0e2',si:1.9,lo:'#4aa8a4',hc:'#ffd2e8',sky:.88,ct:.25,of:0.34,z:1,env:.55,bulb:['#ff5fa8','#7ff0d8','#ffffff','#ffd27a','#ff9ccb','#5fd0ff'],fl:[['#58ccb6','#58ccb6'],['#ff86bd','#ff86bd']],drip:['#ff8ac4','#ffffff'],cake:'#ffe6d2',post:'#ff5fa8'}];
const mixc=(a,b,t)=>'#'+col(a).lerp(col(b),t).getHexString();
const tl=new THREE.TextureLoader(),tex=(u,rep=1)=>{const t=tl.load('a/'+u);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);t.anisotropy=4;return t};
export function cnv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const memo={};export const stripes=(a,b)=>memo['s'+a+b]??=cnv(256,256,(x,w,h)=>{const D=x.createImageData(w,h),A=col(a).convertLinearToSRGB(),B=col(b).convertLinearToSRGB();for(let j=0;j<h;j++)for(let i=0;i<w;i++){const f=((i-j)/w%1+1)%1,d=abs(f-.5)*2,t=min(1,max(0,(d-.47)/.06)),e=1-.16*exp(-(((d-.5)/.07)**2)),k=(j*w+i)*4;for(let q=0;q<3;q++)D.data[k+q]=255*e*(['r','g','b'].map(z=>A[z]+(B[z]-A[z])*t)[q]);D.data[k+3]=255}x.putImageData(D,0,0)});
const std=(o)=>new THREE.MeshStandardMaterial(o);
const dat=u=>{const t=tl.load('a/'+u);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t};
export const TX={frost:dat('n_frost.webp'),sugar:dat('n_sugar.webp'),glaze:dat('n_glaze.webp'),sponge:dat('n_sponge.webp'),waffle:dat('n_waffle.webp'),dough:dat('n_dough.webp')};
// candy: dokudan kabartma ve oyuk gölgesi; tri: dünyaya göre kaplama; gum: jöle gibi ışığı kırıp içinden geçirir; floor: fondan karolar, ampullerin yere vurması, kenar gölgeleri
export function candy(m,{n='glaze',amp=.6,sc=1,cav=.5,tri=0,gum=0,floor=0,flow=0,pal=null}={}){const old=m.onBeforeCompile;m.onBeforeCompile=(h,R)=>{old&&old.call(m,h,R);Object.assign(h.uniforms,{tD:{value:TX[n]},uTm:time,uBs:ballS,uPal:{value:pal||SPC}});
 h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;varying vec3 vWp,vWn;').replace('#include <project_vertex>',`#include <project_vertex>
  vQ=uv;vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
  #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
  #endif
  vWp=(modelMatrix*wq).xyz;vWn=mat3(modelMatrix)*wn;`);
 h.fragmentShader=h.fragmentShader.replace('#include <common>',`#include <common>
  uniform sampler2D tD;uniform float uTm,uBs;uniform vec3 uPal[6];varying vec2 vQ;varying vec3 vWp,vWn;float gCav=1.,gGrid=0.,gPearl=0.;
  mat3 frameOf(vec3 e,vec3 n,vec2 uv){vec3 q0=dFdx(e),q1=dFdy(e);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,n),b=cross(n,q0);vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B));float k=d==0.?0.:inversesqrt(d);return mat3(T*k,B*k,n);}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {float fd=smoothstep(60.,18.,length(vViewPosition));
  ${tri?`vec3 w=pow(abs(normalize(vWn)),vec3(4.));w/=w.x+w.y+w.z;vec3 p=vWp*${sc.toFixed(3)};vec3 a=texture2D(tD,p.zy).xyz,b=texture2D(tD,p.xz).xyz,c=texture2D(tD,p.xy).xyz;gCav=a.z*w.x+b.z*w.y+c.z*w.z;
   vec3 o=vec3(0.,a.y-.5,a.x-.5)*w.x+vec3(b.x-.5,0.,b.y-.5)*w.y+vec3(c.x-.5,c.y-.5,0.)*w.z;normal=normalize(normal+(viewMatrix*vec4(o*2.*${amp.toFixed(3)}*fd,0.)).xyz);`
  :`vec2 q=${floor?'vQ*.17':flow?'vec2(vQ.y*1.3,vQ.x*.16-uTm*.32)':'vQ*'+sc.toFixed(3)};vec3 a=texture2D(tD,q).xyz;${flow?'a=mix(a,texture2D(tD,vec2(vQ.y*2.1+.4,vQ.x*.23-uTm*.47)).xyz,.5);':''}gCav=a.z;vec2 o=(a.xy-.5)*2.*${amp.toFixed(3)}*fd;
   ${floor==1?`vec2 dq=vec2(vQ.x+vQ.y,vQ.x-vQ.y)/2.35,df=fract(dq)-.5,da=abs(df)*2.;vec2 dg=sign(df)*pow(da,vec2(3.))*1.15;o+=vec2(dg.x+dg.y,dg.x-dg.y)*.62;gCav*=mix(1.,.34,smoothstep(.9,1.,max(da.x,da.y)));vec2 pc=(.5-abs(df))*2.35*.707;float pr=length(pc);gPearl=smoothstep(.125,.115,pr);if(gPearl>0.){vec2 pd=sign(df)*pc/.125;o=mix(o,-vec2(pd.x+pd.y,pd.x-pd.y)*1.1,gPearl);gCav=mix(gCav,1.,gPearl);}`:floor?`vec2 cs=${['','vec2(99.,2.)','vec2(1.88,2.)','vec2(99.,4.)','vec2(1.175,2.)','vec2(99.,99.)','vec2(99.,99.)'][floor]};vec2 cf=fract(vec2(vQ.x+${HW.toFixed(1)},vQ.y)/cs),ce=min(cf,1.-cf)*cs;vec2 sg=vec2(cf.x<.5?-1.:1.,cf.y<.5?-1.:1.);float bw=${[0,.13,.3,.1,.04,.1,.1][floor].toFixed(2)};
    vec2 bv=smoothstep(vec2(bw),vec2(bw*.25),ce);o+=sg*bv*${[0,.7,1.1,.5,0,0,0][floor].toFixed(2)};float gr=max(smoothstep(bw*.5,0.,ce.x),smoothstep(bw*.5,0.,ce.y));gCav*=mix(1.,${[1,.45,.3,.7,1,1,1][floor].toFixed(2)},gr);gGrid=max(smoothstep(.07,.015,ce.x),smoothstep(.07,.015,ce.y));`:''}
   normal=normalize(frameOf(-vViewPosition,normal,vQ)*vec3(o,1.));`}
  diffuseColor.rgb*=mix(1.,smoothstep(.0,.72,gCav),${cav.toFixed(3)});diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.93,.97),gPearl);}
  ${gum?`{vec3 eV=normalize(vViewPosition);float nv=saturate(dot(eV,normal)),rim=pow(1.-nv,2.2);vec3 tr=vec3(.12);
   #ifdef ENVMAP_TYPE_CUBE_UV
   vec3 rw=inverseTransformDirection(refract(-eV,normal,.72),viewMatrix);tr=textureCubeUV(envMap,rw,.22).rgb*envMapIntensity;
   #endif
   vec3 deep=diffuseColor.rgb*diffuseColor.rgb;totalEmissiveRadiance+=mix(deep*.55,diffuseColor.rgb,.35+.65*rim)*(tr*${(1.5*gum).toFixed(2)}+.07)+diffuseColor.rgb*rim*${(.55*gum).toFixed(2)};diffuseColor.rgb*=.62;}`:''}
  ${floor?`{float v=vQ.x,s=vQ.y,d=${HW.toFixed(1)}-abs(v),r=abs(v-1.1*sin(s/15.+.6));float ao=mix(.38,1.,smoothstep(.3,1.7,d))*mix(.5,1.,smoothstep(1.45,2.05,r));diffuseColor.rgb*=ao;
   float w=fract((s*1.1-uTm*9.)/7.);int i=int(mod(floor(s/5.4),6.));vec3 bc=uPal[i];float near=exp(-pow((s-uBs)*.3,2.));
   float sp=.72+.28*cos(s/.9*6.2832);totalEmissiveRadiance+=(diffuseColor.rgb*.7+.3*bc)*bc*(.16+.75*w*w*w+1.1*near)*exp(-max(0.,d-.35)*1.25)*sp;
   totalEmissiveRadiance+=diffuseColor.rgb*exp(-max(0.,r-1.5)*2.2)*(.10+.4*near);${floor==4?`float pw=.5+.5*sin(s*.5-uTm*5.);vec3 gc=mix(vec3(.05,.75,1.),vec3(1.,.1,.75),.5+.5*sin(s*.35+v*.4));totalEmissiveRadiance+=gc*gGrid*(.35+1.1*pw*pw+1.5*near);`:''}${floor==5?`{vec2 bq=vec2(v*.9,s*.9-uTm*.9);for(int k=0;k<2;k++){vec2 bi=floor(bq),bf=fract(bq)-.5;float bh=fract(sin(dot(bi,vec2(41.3,289.1)))*43758.5);vec2 bo=(vec2(bh,fract(bh*17.))-.5)*.5;float bd=length(bf-bo),br=.07+.13*fract(bh*7.);float ring=smoothstep(br,br-.03,bd)*(.25+.9*smoothstep(br-.07,br,bd));totalEmissiveRadiance+=vec3(1.,.97,.9)*ring*.42*step(.35,bh);bq=bq*1.9+7.;}}`:''}${floor==3?`vec3 gh=floor(vWp*22.);float gk=fract(sin(dot(gh.xz,vec2(12.9,78.2)))*43758.5);float gv=fract(gk*7.+dot(normalize(vViewPosition),vec3(3.,5.,2.)));totalEmissiveRadiance+=vec3(.9,.97,1.)*step(.985,gk)*smoothstep(.8,1.,gv)*smoothstep(22.,8.,length(vViewPosition))*1.6;`:''}}`:''}`);};
 const k=[n,amp,sc,cav,tri,gum,floor,flow].join();const ck=m.customProgramCacheKey.bind(m);m.customProgramCacheKey=()=>'cd'+k+(old?'o'+m.type+(m.userData.k||''):'');return m}
const phy=o=>new THREE.MeshPhysicalMaterial({clearcoat:1,clearcoatRoughness:.06,...o});
const caneT=stripes('#f5114a','#fff4f8');
export const MAT={
 gloss:candy(phy({vertexColors:true,roughness:.28}),{n:'glaze',amp:.35,sc:.35,cav:.15,tri:1}),matte:candy(std({vertexColors:true,roughness:.8}),{n:'frost',amp:.55,sc:.34,cav:.5,tri:1}),
 cake:candy(std({vertexColors:true,map:tex('c_sponge.webp'),roughness:.92}),{n:'sponge',amp:1.1,cav:.9}),waf:candy(std({vertexColors:true,map:tex('c_waffle.webp',.5),roughness:.72}),{n:'waffle',amp:.95,sc:.5,cav:.6}),
 dough:candy(std({vertexColors:true,map:tex('c_dough.webp',2),roughness:.62}),{n:'dough',amp:.7,sc:2,cav:.5}),marsh:candy(std({vertexColors:true,roughness:.9}),{n:'sugar',amp:.9,sc:.5,cav:.5,tri:1}),
 cane:candy(phy({vertexColors:true,map:caneT,roughness:.3,bumpMap:caneT,bumpScale:1.2}),{n:'glaze',amp:.3,sc:1,cav:.15}),
 f0:candy(phy({vertexColors:true,roughness:.42,clearcoat:.45,clearcoatRoughness:.25}),{n:'sugar',amp:.5,cav:.75,floor:1}),f1:candy(phy({vertexColors:true,roughness:.32,clearcoat:.7,clearcoatRoughness:.18}),{n:'glaze',amp:.5,cav:.3,floor:2,pal:TH[1].bulb.map(col)}),
 f2:candy(std({vertexColors:true,roughness:.5}),{n:'sugar',amp:1.1,cav:.6,floor:3,pal:TH[2].bulb.map(col)}),f3:candy(phy({vertexColors:true,roughness:.22}),{n:'glaze',amp:.25,cav:.1,floor:4,pal:TH[3].bulb.map(col)}),
 f4:candy(std({vertexColors:true,map:tex('c_dough.webp',.35),roughness:.8}),{n:'sponge',amp:1.,cav:.8,floor:6,pal:TH[4].bulb.map(col)}),
 f5:candy(phy({vertexColors:true,roughness:.2}),{n:'glaze',amp:.9,cav:0,floor:5,pal:TH[5].bulb.map(col)}),f6:candy(phy({vertexColors:true,roughness:.2}),{n:'glaze',amp:.5,cav:.4,floor:2,pal:TH[6].bulb.map(col)}),
 f7:candy(phy({vertexColors:true,roughness:.36,clearcoat:.6,clearcoatRoughness:.2}),{n:'sugar',amp:.5,cav:.7,floor:1,pal:TH[7].bulb.map(col)})};
MAT.f4.userData.k='cookie';
for(const[k,a,b,e]of[[1,'#54220c','#f2a44c',0],[2,'#2a8cf0','#ffffff',0],[3,'#ff1fb4','#16dcff',1],[4,'#9a4ff0','#fff6ee',0],[5,'#ff7414','#e6fbff',0],[6,'#16913a','#eaffd2',0],[7,'#10b096','#ffe6f2',0]]){const t=stripes(a,b),m=phy({vertexColors:true,map:t,bumpMap:t,bumpScale:1.2,roughness:.3});if(e){m.emissive=col('#fff');m.emissiveMap=t;m.emissiveIntensity=.75}MAT['cane'+k]=candy(m,{n:'glaze',amp:.3,sc:1,cav:.15})}MAT.cane0=MAT.cane;
export const neon=(c,k=1.6)=>new THREE.MeshBasicMaterial({color:col(c).multiplyScalar(k)});
export const spiral=(a,b)=>memo['p'+a+b]??=cnv(256,256,(x,w)=>{x.fillStyle=a;x.fillRect(0,0,w,w);x.fillStyle=b;const c=w/2;for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=60;i++){const r=i/60*c*1.05,t=k*PI/2+r/c*3.6;x.lineTo(c+cos(t)*r,c+sin(t)*r)}for(let i=60;i>=0;i--){const r=i/60*c*1.05,t=k*PI/2+PI/4+r/c*3.6;x.lineTo(c+cos(t)*r,c+sin(t)*r)}x.fill()}});

// ---- durağan parçalar torbası: malzeme ve 24 birimlik dilim başına tek çizim
const bags={};export const bulbs={s:[],side:[],pos:[]};const M4=()=>new THREE.Matrix4();
export function paint(geo,c){const n=geo.attributes.position.count,a=new Float32Array(n*3),k=c.isColor?c:col(c);for(let i=0;i<n;i++)k.toArray(a,i*3);geo.setAttribute('color',new THREE.BufferAttribute(a,3));return geo}
export function put(geo,m,c,mx,s){geo=geo.clone();if(c)paint(geo,c);if(mx)geo.applyMatrix4(mx);for(const k in geo.attributes)if(!['position','normal','uv','color'].includes(k))geo.deleteAttribute(k);(bags[m+'|'+reg(s??0)]??=[]).push(geo)}
export const at=(s,v,h=0,ry=0,sc=1)=>{const p=toW(s,v,h);return new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),-yaw(s)+ry),new THREE.Vector3(sc,sc,sc))};
function grid(rows,cols,f,colf,uvf){const p=[],c=[],u=[],ix=[];for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const q=f(i/rows,j/cols);p.push(q.x,q.y,q.z);if(colf)c.push(...colf(i/rows,j/cols).toArray());u.push(...(uvf?uvf(i/rows,j/cols):[j/cols,i/rows]))}
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j;ix.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1)}
 const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(p,3));b.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));if(colf)b.setAttribute('color',new THREE.Float32BufferAttribute(c,3));b.setIndex(ix);b.computeVertexNormals();return b}
export function tube(pts,r,uk=.35,seg=14,closed=false){const c=new THREE.CatmullRomCurve3(pts,closed),L=c.getLength(),n=max(3,Math.ceil(L*2.2));const t=new THREE.TubeGeometry(c,n,r,seg,closed),u=t.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L*uk);return t}

const cap=new THREE.CapsuleGeometry(.05,.17,1,5);
const keep=x=>{for(const k in x.attributes)if(!['position','normal','uv','color'].includes(k))x.deleteAttribute(k);return x};
export function donutGeo(c,R=.8,r=.4){const a=new THREE.TorusGeometry(R,r,14,40),b=new THREE.TorusGeometry(R,r*1.1,16,60),p=b.attributes.position,lim=t=>-.05-.13*sin(t*7)-.08*sin(t*11);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=lim(Math.atan2(y,x))*r*2;if(z<l){const k=min(1,(l-z)/(r*.35));p.setXYZ(i,x*(1-.0*k),y,l-.02*k);const q=hypot(x,y),f=(q+(R-q)*min(1,k*.5))/q;p.setX(i,x*f);p.setY(i,y*f)}}b.computeVertexNormals();
 {paint(a,'#ffffff');const q=a.attributes.position,cc=a.attributes.color;for(let i=0;i<q.count;i++){const d=(lim(Math.atan2(q.getY(i),q.getX(i)))*r*2-q.getZ(i))/r,k=.42+.58*min(1,max(0,d/.55))*(1-.45*max(0,-q.getZ(i)/r-.5));cc.setXYZ(i,k,k*.97,k*.94)}}
 const l=[paint(b,c)];for(let i=0;i<34;i++){const t=rnd()*2*PI,f=PI/2+(rnd()-.5)*2,n=new THREE.Vector3(cos(t)*cos(f),sin(t)*cos(f),sin(f)),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),rnd()*6));
  l.push(paint(cap.clone(),SPC[i%6]).applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(cos(t)*R,sin(t)*R,0).addScaledVector(n,r*1.13),q,new THREE.Vector3(1,1,1))))}
 return{dough:keep(a).rotateX(-PI/2),glaze:mergeGeometries(l.map(keep)).rotateX(-PI/2)}}
export const marsh=(r,h)=>{const p=[[0,0],[r*.8,0],[r*.97,h*.12],[r,h*.3],[r,h*.7],[r*.97,h*.88],[r*.8,h],[0,h]].map(a=>new THREE.Vector2(...a));return new THREE.LatheGeometry(p,24)};

export const RAIN=['#ff1238','#ff6a00','#ffc400','#12c437','#0c8cff','#8a22ff'].map(col);
export const sv=s=>1.1*sin(s/15+.6);


export function build(scene){
 const C0=col('#fff');
 REG.forEach(([ra,rb],rk)=>{const k=WK[rk],t=TH[k],fc=t.fl.map(a=>a.map(col)),ck=col(t.cake),up=(st,f)=>{const n=Math.ceil((rb-ra)/st);for(let i=0;i<n;i++)f(ra+(rb-ra)*i/n,ra+(rb-ra)*(i+1)/n,i)};
  up(2,(a,b)=>{const c=fc[abs(floor((a+12)/24))%2][abs(floor(a/2))%2];put(grid(4,14,(i,j)=>toW(a+(b-a)*i,-HW+2*HW*j),()=>c,(i,j)=>[-HW+2*HW*j,a+(b-a)*i]),'f'+k,null,null,ra+1)});
  up(4,(a,b,n)=>{for(const s of[-1,1]){const P=[[HW,.02],[HW+.2,-.3],[HW+.1,-1.7],[HW-1.4,-3]];put(grid(4,3,(i,j)=>{const q=P[Math.round(j*3)];return toW(a+(b-a)*i,s*q[0],q[1])},(i,j)=>C0.copy(ck).multiplyScalar([.5,.8,1,.45][Math.round(j*3)]),(i,j)=>[(a+(b-a)*i)*.3,j*.9]),'cake',null,null,ra+1);
   const dc=t.drip[k==0?abs(floor((a+12)/24))%2:0];put(tube([0,.33,.66,1].map(i=>toW(a+(b-a)*i,s*(HW+.16),-1.05)),.13),'matte',t.drip[1],null,ra+1);put(tube([0,.33,.66,1].map(i=>toW(a+(b-a)*i,s*(HW+.03),-.02)),.25),'gloss',dc,null,ra+1);
   for(let i=0;i<9;i++){const h=.25+rnd()*.75,p=toW(a+i*(b-a)/9,s*(HW+.2),-.1);put(new THREE.CapsuleGeometry(.17,h,2,7),'gloss',dc,new THREE.Matrix4().makeTranslation(p.x,p.y-h/2,p.z),ra+1)}}});
  // bölge uçları: krema kapak
  for(const e of[ra,rb])put(tube([-1,-.5,0,.5,1].map(v=>toW(e,v*HW,-.05)),.34),'gloss',t.drip[0],null,ra+1)});
 // akan gökkuşağı: parlak dalgalar ileri doğru koşar, topun çevresi daha parlak
 const hump=.13,mkR=(a,b)=>{const rg=[];for(let k=0;k<6;k++)rg.push(grid(Math.ceil((b-a)*2.2),6,(i,j)=>{const s=a+(b-a)*i,t=j*2-1;return toW(s,sv(s)+(k-2.5+t*.5)*.5,.03+hump*sqrt(max(0,1-t*t*.97)))},()=>RAIN[k],(i,j)=>[a+(b-a)*i,(k+j)/6]));return mergeGeometries(rg)};
 const rm=phy({vertexColors:true,roughness:.22});rm.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uT:time,uB:ballS});sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=uv;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT,uB;varying vec2 vR;').replace('#include <emissivemap_fragment>',`float w=fract(vR.x*.085-uT*.75+sin(vR.y*9.)*.05);float p=smoothstep(.0,.5,w)*smoothstep(1.,.86,w);float gl=pow(.5+.5*sin(vR.x*3.1-uT*9.+vR.y*14.),14.);
   totalEmissiveRadiance+=diffuseColor.rgb*(.02+p*.34+.4*exp(-pow((vR.x-uB)*.38,2.)))+vec3(1.)*gl*.2*p;`)};
 candy(rm,{n:'glaze',amp:1.5,cav:.0,flow:1});rm.userData.k='river';REG.forEach(([a,b],k)=>{const rr=new THREE.Mesh(mkR(a,k==REG.length-1?GIANT-3:b),rm);rr.receiveShadow=true;rr.frustumCulled=false;RG[k].add(rr)});
 // korkuluklar ve ampuller
 REG.forEach(([ra,rb],rk)=>{const k=WK[rk];for(const side of[-1,1]){const gp=GAPS.filter(q=>q[0]==side&&q[1]>ra&&q[2]<rb).sort((a,b)=>a[1]-b[1]);let e=ra;const seg=[];for(const q of gp){seg.push([e,q[1]]);e=q[2]}seg.push([e,rb]);
  for(const[a,b]of seg){const n=max(2,Math.ceil((b-a)/1.5)),p=[];for(let i=0;i<=n;i++)p.push(toW(a+(b-a)*i/n,side*HW,.42));put(tube(p,.34,.35,16),'cane'+k,'#ffffff',null,ra+1);
   for(const q of[a,b])put(new THREE.SphereGeometry(.52,18,14),'gloss',TH[k].post,at(q,side*HW,.48),ra+1);
   for(let s=a+.5;s<b-.3;s+=.9){bulbs.s.push(s);bulbs.side.push(side);bulbs.pos.push(toW(s,side*HW,.86))}}
  for(const q of gp)for(let s=q[1]+.5;s<q[2]-.2;s+=.62){bulbs.s.push(s);bulbs.side.push(side*2);bulbs.pos.push(toW(s,side*(HW-.1),.1))}}});
 // serpintiler
 const sp=[];for(let i=0;i<(S1-S0)*3.3;i++){const s=S0+2+rnd()*(S1-S0-6),v=(rnd()*2-1)*(HW-.5);if(abs(v-sv(s))<1.75||!REG.some(q=>s>q[0]+.3&&s<q[1]-.3)||th(s)==3||th(s)==5)continue;if(th(s)==4){put(new THREE.SphereGeometry(.2+rnd()*.12,8,6).scale(1,.5,1),'gloss','#4a1f0c',at(s,v,.02),s);continue}put(cap,'gloss',SPC[i%6],at(s,v,.03).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(PI/2,0,rnd()*6))),s)}
 // bitiş adası
 {const m=at(S1-3,0,-.25);put(new THREE.CylinderGeometry(8.2,7.6,1.5,48),'cake',TH[WK[WK.length-1]].cake,m.clone().multiply(M4().makeTranslation(0,-.7,0)),S1);put(new THREE.CylinderGeometry(7.9,8.1,.34,48),'gloss','#'+col(TH[WK[WK.length-1]].fl[0][0]).multiplyScalar(.9).getHexString(),m.clone().multiply(M4().makeTranslation(0,.14,0)),S1)}
 return finish(scene)}
function finish(scene){for(const k in bags){const m=new THREE.Mesh(mergeGeometries(bags[k]),MAT[k.split('|')[0]]);m.receiveShadow=true;m.castShadow=k.startsWith('cane');RG[+k.split('|')[1]].add(m);delete bags[k]}}

// ---- dağlar: krema tepeli; büyük vuruşlarda jöle gibi sallanır
let GEO=null;const hillGeos=()=>GEO??=[['#ffb3dc','#fff2fa','I','C',0],['#a98af5','#ffd3f0','I','C',0],['#f2b272','#ffb0d8','B','C',0],['#6e351b','#4b1c0a','B','G',1],['#7c4021','#ffe6cf','B','C',1],['#d98f4e','#5a240d','B','G',1],['#f9bcd6','#ffffff','I','C',2],['#a9d4fb','#ffffff','I','C',2],['#fbe7c6','#7a2a52','I','G',2],['#3a1680','#16dcff','G','N',3],['#2a0f66','#ff2fd0','G','N',3],['#e2a861','#fff4ea','B','C',4],['#c98a48','#b98af5','B','G',4],['#ffe0b0','#fff4ea','B','C',4],['#1793cf','#dff8ff','G','C',5],['#ff8a2a','#fff3d8','G','C',5],['#2f9e3c','#a8f04a','G','G',6],['#6cc43a','#ffe14a','G','G',6],['#1f7a44','#ff7ac0','G','G',6],['#ff8fc4','#7ff0d8','G','C',7],['#7fe0cc','#fff0f7','I','C',7]].map(([a,b,bm,cm,rg],gi)=>{const ca=col(a),cb=col(b),ph=gi*1.7,w=(t,u)=>1+.08*sin(t*3+ph)+.05*sin(t*5+u*4)+.03*sin(t*9-u*7),L=t=>.5+.07*sin(t*6+ph)+.05*sin(t*11)+.035*sin(t*17);
  const surf=(u,t,off)=>{const r=(1-u**1.9)**.75*w(t,u)+off*min(1,(1-u)*9);return new THREE.Vector3(cos(t)*r,u*2+off*.6,-sin(t)*r)},ss=x=>{x=min(1,max(0,x));return x*x*(3-2*x)};
  const body=grid(30,64,(i,j)=>surf(i*.8,j*2*PI,0),(i,j)=>ca.clone().multiplyScalar((.3+.7*ss((L(j*2*PI)-i*.8)/.17))*(.5+.5*ss(i*.8/.22)))),top=grid(18,84,(i,j)=>{const t=j*2*PI,l=L(t),k=i*1.06-.06,u=k<0?l-k*.0:l+(1-l)*k;return surf(u,t,k<0?.0:.11*Math.sqrt(min(1,k*9))+.012*sin(u*46+sin(t*2)*2)*min(1,k*5))},(i,j)=>cb.clone().multiplyScalar(.72+.28*ss(i*6))),l=[];
  for(let i=0;i<40;i++){const t=rnd()*2*PI,u=.62+rnd()*.33,p=surf(u,t,.125),n=new THREE.Vector3(cos(t),.8,-sin(t)).normalize();const c=paint(cap.clone().scale(.58,.58,.58),SPC[i%6]);l.push(keep(c).applyMatrix4(new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),rnd()*6)),new THREE.Vector3(1,1,1))))}
  return{body,top,sp:mergeGeometries(l),bm,cm,rg}}).map(x=>{for(const k of['body','top','sp'])x[k].userData.keep=1;return x});
let HM=null;export function hills(scene){const out=[],geos=hillGeos();
 HM??=(()=>{const mG=candy(phy({vertexColors:true,roughness:.2}),{n:'glaze',amp:.7,sc:.12,cav:.2,tri:1}),mN=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3,emissive:'#ffffff',emissiveIntensity:0});mN.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*.75;')};const mB=candy(std({vertexColors:true,roughness:.9}),{n:'sponge',amp:1.3,sc:.2,cav:.85,tri:1}),mI=candy(phy({vertexColors:true,roughness:.45,clearcoat:.35,clearcoatRoughness:.3}),{n:'frost',amp:.8,sc:.1,cav:.6,tri:1}),mC=candy(phy({vertexColors:true,roughness:.5,clearcoat:.4,clearcoatRoughness:.28}),{n:'frost',amp:.75,sc:.13,cav:.55,tri:1});return{B:mB,I:mI,C:mC,G:mG,N:mN}})();const tr=[];for(let s=S0;s<S1+30;s+=2)tr.push(toW(s));
 const star=new THREE.MeshBasicMaterial({color:col('#fff3a8').multiplyScalar(2.2)}),sg=new THREE.OctahedronGeometry(.5);
 for(let s=6;s<S1+34;s+=4.6)for(const side of[-1,1])for(let k=0;k<12;k++){const R=3.4+rnd()*3,d=HW+R+1.2+rnd()*7+(k>6?4:0),q=min(s,S1+26),p=toW(q,side*d);p.y=H(q)-5;
  if(tr.some(t=>hypot(t.x-p.x,t.z-p.z)<R*1.12+HW+1.1)||RIDES.some(r=>{const w=toW(r[0],r[1]);return hypot(w.x-p.x,w.z-p.z)<R+r[2]})||out.some(h=>hypot(h.position.x-p.x,h.position.z-p.z)<(h.R+R)*.78))continue;
  const rk=reg(q),tk=WK[rk],gs=geos.filter(x=>x.rg==tk),G=gs[floor(rnd()*gs.length)],m=new THREE.Group(),MM=HM;m.add(new THREE.Mesh(G.body,MM[G.bm]),new THREE.Mesh(G.top,MM[G.cm]));if(tk!=3)m.add(new THREE.Mesh(G.sp,MAT.gloss));for(const q of m.children)q.receiveShadow=true;m.position.copy(p);m.R=R;m.sy=R*(.95+rnd()*.5);m.scale.set(R,m.sy,R);m.rotation.y=rnd()*6;m.w=0;m.s=q;RG[rk].add(m);out.push(m);
  const st=new THREE.Mesh(sg,star);st.scale.setScalar(.9/R);st.scale.y=.9/m.sy;st.position.y=2.12;st.scale.multiplyScalar(1);m.add(st);m.star=st;break}
 return out}

// ---- gökyüzü ve bulut denizi: tek tam ekran dörtgen, ışın yönünden çizilir
export function sky(scene){const ts=[],ld=k=>ts[k]??=(()=>{const u='sky'+(k||''),t=tl.load('a/'+u+'.jpg');t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.MirroredRepeatWrapping;return t})();ld(0);const n=tl.load('a/t_lava.webp');n.wrapS=n.wrapT=THREE.RepeatWrapping;
 const m=new THREE.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:{t:{value:ts[0]},t2:{value:ts[0]},mx:{value:0},hz:{value:new THREE.Vector3(.5,.2,.74)},lo:{value:new THREE.Vector3(.2,.07,.44)},hc:{value:new THREE.Vector3(.66,.28,.7)},sk:{value:new THREE.Vector3(.74,.5,.34)},n:{value:n},uT:time,iv:{value:M4()},cp:{value:new THREE.Vector3()},fl:{value:0},zm:{value:0}},
  vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader:`uniform sampler2D t,t2,n;uniform float uT,fl,mx;uniform vec3 hz,lo,hc;uniform vec3 sk;uniform float zm;uniform mat4 iv;uniform vec3 cp;varying vec2 p;
  void main(){vec4 a=iv*vec4(p,1.,1.);vec3 d=normalize(a.xyz/a.w-cp);float az=atan(d.x,-d.z),el=asin(d.y);vec2 su=vec2(az*mix(1.55,2.5,zm)+.5,clamp(sk.z+(el+.2*zm)*mix(1.3,2.3,zm),.004,3.));if(su.y>.84)su.y=.84+.15*(1.-exp((.84-su.y)/.3));vec3 c=mix(texture2D(t,su).rgb,texture2D(t2,su).rgb,mx);
  
  // kayan yıldız parıltısı
  vec2 g=vec2(az*26.,el*30.);vec2 id=floor(g);float r=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5);float s=smoothstep(.16,0.,length(fract(g)-.5))*step(.86,r)*(.5+.5*sin(uT*3.+r*90.));c+=vec3(1.,.9,1.)*s*smoothstep(.2,.45,el)*1.6;
  float y=-d.y;if(y>-.06){float k=(cp.y+14.)/max(y,.03);vec2 w=cp.xz+d.xz*k;vec2 u=w*.0016;float q=texture2D(n,u).r*.7+texture2D(n,u*2.3+.3).g*.3;vec3 cl=mix(lo,hc,smoothstep(.3,.75,q)*.7);cl=mix(hz,cl,smoothstep(.03,.3,y));c=mix(c,cl,smoothstep(mix(-.06,.15,zm),mix(.02,.24,zm),y));}
  c+=fl*vec3(.35,.25,.5);c=mix(c,c*c*1.15,sk.y);gl_FragColor=vec4(c*sk.x,1.);}`});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;q.renderOrder=-10;scene.add(q);m.userData.ts=ld;return m}
export function envMap(R,k=0){const s=new THREE.Scene();s.background=col(TH[k].fog).lerp(col('#43269c'),.25);const b=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 b('#ffffff',9,-6,9,4,5,3);b('#ffd0f0',5,8,5,-5,3,6);b('#a8e6ff',5,-9,3,-6,2,6);b('#ffb0e0',2,0,-8,0,20,20);b('#fff0c0',7,3,9,-7,2,2);const sg=new THREE.SphereGeometry(1,10,8);for(let i=0;i<90;i++){const k=i%3,a=i*.37+k,e=[.12,.34,.62][k],m=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:col(TH[k].bulb[i%6]).lerp(col('#fff'),.35).multiplyScalar(7)}));m.position.set(cos(a)*cos(e)*9,sin(e)*9,sin(a)*cos(e)*9);m.scale.setScalar(.2);s.add(m)}b('#'+col(TH[k].lo).multiplyScalar(.5).getHexString(),1,0,-9,0,40,40);const p=new THREE.PMREMGenerator(R),t=p.fromScene(s,.03).texture;p.dispose();return t}

export function clouds(scene){const n=Math.round((S1+50)*.72),P=[];for(let i=0;i<n;i++){const s=S0-4+i*(S1+46-S0)/n+rnd()*3,sd=rnd()<.5?-1:1,v=sd*(HW+3+rnd()**1.4*34),p=toW(min(s,S1+30),v);p.z-=max(0,s-S1-30);p.y=H(min(s,S1+10))-7-rnd()*3.5;P.push([p,11+rnd()*11,floor(rnd()*4),s])}P.sort((a,b)=>b[3]-a[3]);
 const g=new THREE.InstancedBufferGeometry();g.index=new THREE.PlaneGeometry(1,1).index;g.setAttribute('position',new THREE.PlaneGeometry(1,1).attributes.position);g.instanceCount=n;const a=new Float32Array(n*4),b=new Float32Array(n*2);P.forEach(([p,z,k],i)=>{a.set([p.x,p.y,p.z,z],i*4);b.set([k,rnd()],i*2)});g.setAttribute('a',new THREE.InstancedBufferAttribute(a,4));g.setAttribute('b',new THREE.InstancedBufferAttribute(b,2));
 const t=tl.load('a/clouds.webp');t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},uT:time,lo:{value:new THREE.Vector3(.2,.07,.5)},hc:{value:new THREE.Vector3(1.,.5,.82)},hz:{value:new THREE.Vector3(.24,.1,.5)}},vertexShader:`attribute vec4 a;attribute vec2 b;uniform float uT;varying vec2 u;varying float y,d;void main(){vec3 c=a.xyz+vec3(sin(uT*.12+b.y*20.)*1.4,sin(uT*.3+b.y*9.)*.3,0.);vec4 q=viewMatrix*vec4(c,1.);q.xy+=position.xy*a.w*vec2(b.y>.5?1.:-1.,.62);d=-q.z;y=position.y+.5;vec2 k=vec2(mod(b.x,2.),floor(b.x/2.));u=(k+vec2(position.x+.5,1.-y))*vec2(.5,.5);u.y=1.-u.y;gl_Position=projectionMatrix*q;}`,
  fragmentShader:`uniform sampler2D t;uniform vec3 lo,hc,hz;varying vec2 u;varying float y,d;void main(){vec4 c=texture2D(t,u);float l=dot(c.rgb,vec3(.33));vec3 k=mix(lo,hc,smoothstep(.25,.95,l*(.55+.5*y)));k=mix(k,hz,smoothstep(40.,125.,d)*.8);gl_FragColor=vec4(k,c.a*.93*smoothstep(3.,11.,d));}`});
 const q=new THREE.Mesh(g,m);q.frustumCulled=false;q.renderOrder=-5;LV.add(q);return m}
// temas gölgeleri
export function contacts(scene,n){const t=cnv(64,64,(x,w)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(20,0,40,.9)');g.addColorStop(.45,'rgba(20,0,40,.6)');g.addColorStop(1,'rgba(20,0,40,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),n);m.frustumCulled=false;m.renderOrder=1;const o=new THREE.Object3D();LV.add(m);
 m.set=(i,s,v,r,k=1)=>{toW(s,v,.13,o.position);o.rotation.set(Math.atan(slope(s)),-yaw(s),0,'YXZ');o.scale.setScalar(max(.001,r*k));o.updateMatrix();m.setMatrixAt(i,o.matrix)};for(let i=0;i<n;i++)m.set(i,0,0,0);return m}

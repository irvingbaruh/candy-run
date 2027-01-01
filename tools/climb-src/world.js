import * as T from 'three';
import D from './data.json';
export const L=D.L,K=.0088,nodes=L.nodes;
const ld=new T.TextureLoader();export const wait=[];let done=0,tot=0;export const onload={f:()=>{}};
export function tex(f,cs=true){tot++;const t=ld.load('a/'+f,()=>{done++;onload.f(done/tot)},undefined,()=>{done++;onload.f(done/tot)});if(cs)t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;return t}
export const scene=new T.Scene();
// ---- arka plan: tepeler aşağıda kalır, gökyüzü yükseldikçe değişir
export const bgU={t:{value:tex('bg_wide.jpg',false)},a:{value:0},asp:{value:.5},c0:{value:new T.Color()},c1:{value:new T.Color()},tint:{value:new T.Color(1,1,1)},st:{value:0},tm:{value:0}};
const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:bgU,depthTest:false,depthWrite:false,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:`varying vec2 q;uniform sampler2D t;uniform float a,asp,st,tm;uniform vec3 c0,c1,tint;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
 void main(){float ia=2360./1640.;float H=max(1.,asp/ia);float y=(q.y+a*.95)/H;float x=.5+(q.x-.5)*asp/ia/H+.0;if(asp<1.)x+=.27;
 vec3 sky=mix(c1,c0,smoothstep(.15,1.05,q.y+a*.15));vec3 hl=texture2D(t,vec2(x,min(y,.999))).rgb*tint;float k=smoothstep(.62,.98,y);vec3 c=mix(hl,sky,k);
 vec2 g=q*vec2(asp,1.)*26.;vec2 id=floor(g);float r=h(id);vec2 o=fract(g)-.5-(vec2(h(id+3.),h(id+7.))-.5)*.7;c+=st*step(.86,r)*smoothstep(.09,.0,length(o))*(.6+.4*sin(tm*3.+r*40.))*smoothstep(.2,.8,q.y);
 gl_FragColor=vec4(c,1.);}`}));bg.frustumCulled=false;bg.renderOrder=0;scene.add(bg);
// gökyüzü durakları (yükseklik oranı)
const SK=[[0,'#4f9fe8','#ffe0c8','#ffffff'],[.3,'#3f8ee2','#ffd3e2','#ffffff'],[.44,'#5a3aa0','#ffad72','#ffc9b0'],[.68,'#5b41ae','#ffb58a','#ffc9b8'],[.8,'#3b86dc','#cfe6ff','#dfeaff'],[.93,'#2b5fc0','#a9d0ff','#d5e2ff'],[1,'#1c2f86','#86a8f2','#b9c6f0']].map(s=>[s[0],...s.slice(1).map(c=>{const k=new T.Color();k.setStyle(c,T.LinearSRGBColorSpace);return k})]);
export function sky(a){let i=0;while(i<SK.length-2&&a>SK[i+1][0])i++;const A=SK[i],B=SK[i+1],k=Math.min(1,Math.max(0,(a-A[0])/(B[0]-A[0])));bgU.c0.value.lerpColors(A[1],B[1],k);bgU.c1.value.lerpColors(A[2],B[2],k);bgU.tint.value.lerpColors(A[3],B[3],k);bgU.a.value=a;bgU.st.value=Math.max(0,(a-.86)*6)}
export const spr=(t,w,h,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,...o}));return m};
// bulutlar
const ct=[1,2,3,4].map(i=>tex(`cl${i}.webp`)),asp=[1.55,1.56,1.84,2.04];export const clouds=[];
{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let v=6;v<L.top+14;v+=3.4){const i=r()*4|0,w=-5-r()*13,W=(4+r()*4)*(1-w*.03),m=spr(ct[i],W,W/asp[i],{opacity:.55+r()*.4});const sd=r()<.5?-1:1;m.position.set(sd*(3.5+r()*7)*(1-w*.035),v,w);m.renderOrder=1;m.userData={x:m.position.x,s:(.1+r()*.25)*(r()<.5?-1:1),p:r()*6};scene.add(m);clouds.push(m)}}
// ---- kabartma duvar
const dp=await fetch('a/wall.json').then(r=>r.json()).then(j=>new Int16Array(Uint8Array.from(atob(j.d),c=>c.charCodeAt(0)).buffer));const {NX,NY}=D,n1=(NX+1)*(NY+1);
export const tiles=D.T.map((t,ti)=>{const P=new Float32Array(n1*3),U=new Float32Array(n1*2),I=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const k=j*(NX+1)+i;P[k*3]=-4.8+9.6*i/NX;P[k*3+1]=(t+1)*15-15*j/NY;P[k*3+2]=dp[ti*n1+k]/4000;U[k*2]=i/NX;U[k*2+1]=1-j/NY}
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;I.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);g.computeBoundingSphere();
 const m=new T.Mesh(g,new T.MeshBasicMaterial({map:tex(`w${t}.webp`),transparent:true,alphaTest:.02}));m.renderOrder=2;scene.add(m);return m});
export function wallW(u,v){const G=L.gw,j=Math.min(G.length-1.001,Math.max(0,v*2)),i=Math.min(G[0].length-1.001,Math.max(0,(u+4)*2)),a=j|0,b=i|0,y=j-a,x=i-b;return(G[a][b]*(1-x)+G[a][b+1]*x)*(1-y)+(G[a+1][b]*(1-x)+G[a+1][b+1]*x)*y}
// ---- çıkıntı modelleri
const HG={},HT={},GT={};for(const k in D.H){const h=D.H[k],P=[],U=[],I=[];for(let j=0;j<=h.ny;j++)for(let i=0;i<=h.nx;i++){P.push((i/h.nx-.5)*h.w,(.5-j/h.ny)*h.h,h.d[j*(h.nx+1)+i]);U.push(i/h.nx,1-j/h.ny)}
 for(let j=0;j<h.ny;j++)for(let i=0;i<h.nx;i++)if(h.m[j*h.nx+i]){const a=j*(h.nx+1)+i,b=a+1,c=a+h.nx+1,d=c+1;I.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);HG[k]=g;HT[k]=tex(`h_${k}.webp`);GT[k]=tex(`g_${k}.webp`)}
// yumuşak gölge dokusu
const sc=document.createElement('canvas');sc.width=sc.height=64;{const c=sc.getContext('2d'),g=c.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'rgba(60,10,50,.62)');g.addColorStop(.55,'rgba(60,10,50,.34)');g.addColorStop(1,'rgba(60,10,50,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}const shT=new T.CanvasTexture(sc);
const SD=[0,-.25,1.03];          // dışarı yönü
export function makeHold(n){const k=n.k=='camp'?'marsh':n.k,g=new T.Group(),h=D.H[k];
 const sh=spr(shT,h.w*.82,h.h*.66);sh.position.set(.12,-.3,.06);sh.renderOrder=3;sh.material.polygonOffset=true;sh.material.polygonOffsetFactor=-6;sh.material.polygonOffsetUnits=-60;g.add(sh);
 const m=new T.Mesh(HG[k],new T.MeshBasicMaterial({map:HT[k],transparent:true,alphaTest:.25}));m.renderOrder=4;g.add(m);
 const gl=spr(GT[k],h.w+.4,h.h+.4,{opacity:0,depthTest:false});gl.renderOrder=5;g.add(gl);
 g.position.set(n.u,n.v,n.w);if(k=='cane')m.scale.set(1.05,1.05,1);n.g3=g;n.m3=m;n.gl=gl;n.sh=sh;n.k3=k;scene.add(g);setOut(n,n.o);return n}
export function setOut(n,o,sx=0,sy=0){const perm=n.k3=='marsh'||n.k3=='cane'||n.k3=='donut',q=perm?0:-1.5+1.62*o;n.m3.position.set(SD[0]*q+sx,SD[1]*q+sy,SD[2]*q+(n.k3=='marsh'?.1:0));n.m3.visible=perm||o>.01;const t=perm?1:.5+.5*Math.min(1,o*1.15);n.m3.material.color.setRGB(t,t,t);n.sh.material.opacity=perm?.8:Math.max(0,o*1.3-.3)*.85;n.gl.position.set(n.m3.position.x,n.m3.position.y,n.m3.position.z+.3)}
// ---- süre halkası
export function ring(){const m=new T.Mesh(new T.PlaneGeometry(2.1,2.1),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{p:{value:1},c:{value:new T.Color()},a:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 q;uniform float p,a;uniform vec3 c;void main(){float r=length(q),e=fwidth(r)*1.2;float an=fract(atan(q.x,q.y)/6.28318+1.);float bd=smoothstep(.70-e,.70,r)*(1.-smoothstep(.90,.90+e,r));float in_=smoothstep(.735-e,.735,r)*(1.-smoothstep(.865,.865+e,r));
 float sh=smoothstep(.62,.72,r)*(1.-smoothstep(.88,1.,r));vec3 col=mix(vec3(1.),c,in_*step(an,p));float al=max(bd,sh*.28);col=mix(vec3(.24,.08,.5),col,bd);gl_FragColor=vec4(col,al*a);}`}));m.renderOrder=6;m.visible=false;scene.add(m);return m}
// ---- dev sakız
const bg3=new T.SphereGeometry(1,40,28);export function gumball(c){const m=new T.Mesh(bg3,new T.ShaderMaterial({uniforms:{c:{value:new T.Color().setStyle(c,T.LinearSRGBColorSpace)}},vertexShader:'varying vec3 o,n;void main(){o=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 o,n;uniform vec3 c;void main(){float an=atan(o.y,o.x)/6.28318*7.+acos(clamp(o.z,-1.,1.))*1.15;float f=fract(an),s=smoothstep(0.,.05,f)*(1.-smoothstep(.5,.55,f));vec3 k=mix(vec3(1.,.97,.95),c,s);vec3 N=normalize(n);float d=dot(N,normalize(vec3(-.5,.65,.6)));k*=.58+.5*smoothstep(-.5,1.,d);k+=vec3(.9)*pow(max(0.,dot(N,normalize(vec3(-.32,.5,.8)))),70.);k=mix(k,vec3(1.,.75,.88),.22*pow(1.-max(0.,N.z),2.));gl_FragColor=vec4(k,1.);}`}));m.renderOrder=12;const s=spr(shT,2.6,1.9);s.renderOrder=6;s.material.depthTest=false;scene.add(m,s);m.sh=s;return m}
// ---- parçacıklar
const PN=260,pp=new Float32Array(PN*3),pc=new Float32Array(PN*4),ps=new Float32Array(PN*2),pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('c',new T.BufferAttribute(pc,4));pg.setAttribute('s',new T.BufferAttribute(ps,2));
export const ptU={h:{value:800}};const pts=new T.Points(pg,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:ptU,vertexShader:'attribute vec4 c;attribute vec2 s;varying vec4 k;varying float r;uniform float h;void main(){k=c;r=s.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=s.x*h*projectionMatrix[1][1]*.5/-p.z;}',
 fragmentShader:`varying vec4 k;varying float r;void main(){vec2 q=gl_PointCoord*2.-1.;float a;if(r<0.){q=abs(q);a=smoothstep(.0,.25,1.-pow(q.x,.5)-pow(q.y,.5));}else{float s=sin(r),c=cos(r);q=mat2(c,-s,s,c)*q;vec2 d=abs(q)-vec2(.5,.4);a=1.-smoothstep(.0,.12,length(max(d,0.))-.12);}gl_FragColor=vec4(k.rgb,k.a*a);}`}));pts.frustumCulled=false;pts.renderOrder=14;scene.add(pts);
const PT=[];let pi=0;const col=new T.Color();
export function burst(u,v,w,n,o={}){for(let i=0;i<n;i++){const c=o.c[Math.random()*o.c.length|0];col.setStyle(c,T.LinearSRGBColorSpace);const a=Math.random()*6.28,s=(o.v||3)*(.4+Math.random()*.8);PT[pi]={p:[u+(Math.random()-.5)*(o.r||.4),v+(Math.random()-.5)*(o.r||.4),w],v:[Math.cos(a)*s,Math.sin(a)*s+(o.up||0),Math.random()*1.5],g:o.g??9,l:(o.l||.8)*(.6+Math.random()*.6),t:0,s:(o.s||.16)*(.6+Math.random()*.8),c:[col.r,col.g,col.b],star:o.star,r:Math.random()*6,rv:(Math.random()-.5)*10};pi=(pi+1)%PN}}
export function stepPts(dt){for(let i=0;i<PN;i++){const p=PT[i];if(!p||p.t>=p.l){ps[i*2]=0;continue}p.t+=dt;p.v[1]-=p.g*dt;for(let k=0;k<3;k++){p.p[k]+=p.v[k]*dt;pp[i*3+k]=p.p[k]}const f=1-p.t/p.l;pc.set([...p.c,Math.min(1,f*2.5)],i*4);ps[i*2]=p.star?p.s*Math.sin(Math.min(1,p.t/p.l)*3.14):p.s;ps[i*2+1]=p.star?-1:p.r+p.rv*p.t+.01;if(!p.star&&ps[i*2+1]<0)ps[i*2+1]*=-1}pg.attributes.position.needsUpdate=pg.attributes.c.needsUpdate=pg.attributes.s.needsUpdate=true}
export {T};

// Gerçek 3D tırmanıcı: baş ve gövde oyunun kendi çizimlerinden şişirilir, kollar, bacaklar, eller ve ayakkabılar gerçek model.
// 19 kemikli iskelet; eller ve ayaklar verilen noktalara iki eklemli çözümle uzanır. Altı karakter, renkler ve şapkalar aynı.
import * as T from 'three';
import CH from './chars.json';
export const K=.0088;const C=[129,235],TW=640,TH=300,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=x=>{x=cl(x,0,1);return x*x*(3-2*x)};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),M4=()=>new T.Matrix4();
export const hero=new T.Group();
const PEL=0,CHE=1,HED=2,BN=i=>({ua:3+i*8,fa:4+i*8,ha:5+i*8,f1:6+i*8,f2:7+i*8,th:8+i*8,sh:9+i*8,fo:10+i*8});
const bones=Array.from({length:19},()=>{const b=new T.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;return b});
export const UA=.5,FA=.47,TL=.5,SL=.47,ARM=UA+FA,LEG=TL+SL;
const inv=bones.map(()=>M4());for(const i of[0,1]){const b=BN(i);inv[b.fa].makeTranslation(0,UA,0);inv[b.f1].makeTranslation(0,.1,0);inv[b.f2].makeTranslation(0,.19,.0);inv[b.sh].makeTranslation(0,TL,0)}
const skel=new T.Skeleton(bones,inv);
const map=new T.Texture();map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
const mA=new T.MeshStandardMaterial({map,alphaTest:.3,roughness:.82,envMapIntensity:.35,side:T.DoubleSide}),mB=new T.MeshStandardMaterial({vertexColors:true,roughness:.66,envMapIntensity:.45});
const mk=m=>{const s=new T.SkinnedMesh(new T.BufferGeometry(),m);s.frustumCulled=false;s.castShadow=s.receiveShadow=true;s.bindMode='detached';s.bind(skel,M4());hero.add(s);return s};const sA=mk(mA),sB=mk(mB);
// --- geometri kurucu
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.si=[];this.sw=[];this.i=[]}
 v(p,uv,col,b0,b1=0,w=0){this.p.push(...p);this.u.push(...(uv||[0,0]));this.c.push(...(col||[1,1,1]));this.si.push(b0,b1,0,0);this.sw.push(1-w,w,0,0);return this.p.length/3-1}
 out(g){g.dispose();const o=new T.BufferGeometry(),f=(k,a,n)=>o.setAttribute(k,new T.Float32BufferAttribute(a,n));f('position',this.p,3);f('uv',this.u,2);f('color',this.c,3);o.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.si,4));f('skinWeight',this.sw,4);o.setIndex(this.i);o.computeVertexNormals();return o}}
// saydamlığa uzaklık (iki geçişli)
function edt(A,w,h){const d=new Float32Array(w*h),q=1.414;for(let i=0;i<w*h;i++)d[i]=A[i]>.5?1e4:0;const g=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],g(x-1,y)+1,g(x,y-1)+1,g(x-1,y-1)+q,g(x+1,y-1)+q)}for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;if(d[i])d[i]=Math.min(d[i],g(x+1,y)+1,g(x,y+1)+1,g(x+1,y+1)+q,g(x-1,y+1)+q)}return d}
// bir çizimi yastık gibi şişir: px alpha verisi, kesim r, orijin (birim), derinlik, yarıçap (px)
function puff(G,D,DW,r,org,dep,R,uv,wt,back=.85,open=0){const[rx,ry,rw,rh]=r,A=new Float32Array(rw*rh);for(let y=0;y<rh;y++)for(let x=0;x<rw;x++)A[y*rw+x]=D[((ry+y)*DW+rx+x)*4+3]/255;
 // açık kenarlarda (omuz, bel) derinlik sıfıra inmesin
 let B=A,bw=rw,bh=rh,oy=0;if(open){oy=R;bh=rh+R*2;B=new Float32Array(bw*bh);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)B[y*bw+x]=A[cl(y-oy,3,rh-4)*rw+x]}
 let d=edt(B,bw,bh),z=new Float32Array(bw*bh);for(let i=0;i<z.length;i++){const q=1-Math.min(1,d[i]/R);z[i]=Math.sqrt(Math.max(0,1-q*q))}
 for(let k=0;k<3;k++){const o=z.slice();for(let y=1;y<bh-1;y++)for(let x=1;x<bw-1;x++){const i=y*bw+x;if(B[i]>.5)o[i]=(z[i]*2+z[i-1]+z[i+1]+z[i-bw]+z[i+bw])/6}z=o}
 const st=3,nx=Math.ceil(rw/st),ny=Math.ceil(rh/st),on=(x,y)=>{for(let j=-1;j<=st+1;j++)for(let i=-1;i<=st+1;i++){const a=x+i,b=y+j;if(a>=0&&b>=0&&a<rw&&b<rh&&A[b*rw+a]>.1)return 1}return 0};
 for(const s of[1,-1]){const id=new Int32Array((nx+1)*(ny+1)).fill(-1),at=(i,j)=>{const k=j*(nx+1)+i;if(id[k]<0){const x=Math.min(rw,i*st),y=Math.min(rh,j*st),h=z[cl(y+oy,0,bh-1)*bw+cl(x,0,bw-1)],X=org[0]+x*K*(org[2]||1),Y=org[1]-y*K*(org[2]||1);const w=wt(Y);id[k]=G.v([X,Y,s>0?h*dep:-h*dep*back],uv(rx+x,ry+y),0,...w)}return id[k]};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(on(i*st,j*st)){const a=at(i,j),b=at(i+1,j),c=at(i,j+1),e=at(i+1,j+1);s>0?G.i.push(a,c,b,b,c,e):G.i.push(a,b,c,b,e,c)}}}
const lin=(r,g,b)=>{const c=new T.Color().setRGB(r/255,g/255,b/255,T.SRGBColorSpace);return[c.r,c.g,c.b]};
// halkalardan boru: R=[[y,rx,rz,renk,b0,b1,w,cx,cz]]
function tube(G,R,seg=12){const ids=R.map(q=>{const a=[];for(let i=0;i<seg;i++){const t=i/seg*Math.PI*2;a.push(G.v([(q[7]||0)+Math.cos(t)*q[1],q[0],(q[8]||0)+Math.sin(t)*q[2]],0,q[3],q[4],q[5],q[6]))}return a});
 for(let j=0;j<R.length-1;j++)for(let i=0;i<seg;i++){const a=ids[j][i],b=ids[j][(i+1)%seg],c=ids[j+1][i],d=ids[j+1][(i+1)%seg];G.i.push(a,b,c,b,d,c)}
 for(const[j,s]of[[0,1],[R.length-1,-1]]){const q=R[j],o=G.v([q[7]||0,q[0]+s*.004,q[8]||0],0,q[3],q[4],q[5],q[6]);for(let i=0;i<seg;i++){const a=ids[j][i],b=ids[j][(i+1)%seg];s>0?G.i.push(o,b,a):G.i.push(o,a,b)}}}
function ball(G,c,r,col,b,nx=12,ny=8,f){const ids=[];for(let j=0;j<=ny;j++){const a=[];for(let i=0;i<nx;i++){const t=j/ny*Math.PI,p=i/nx*Math.PI*2;let x=Math.sin(t)*Math.cos(p),y=Math.cos(t),z=Math.sin(t)*Math.sin(p);if(f)[x,y,z]=f(x,y,z);a.push(G.v([c[0]+x*r[0],c[1]+y*r[1],c[2]+z*r[2]],0,typeof col=='function'?col(x,y,z):col,b))}ids.push(a)}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=ids[j][i],b=ids[j][(i+1)%nx],c=ids[j+1][i],d=ids[j+1][(i+1)%nx];G.i.push(a,b,c,b,d,c)}}
// her satırın orta rengi ve yarı genişliği
function rows(D,DW,r,n,y0,y1){const o=[];for(let k=0;k<n;k++){const y=Math.round(lerp(y0,y1,k/(n-1))),px=[];let a=1e9,b=-1;for(let x=0;x<r[2];x++){const i=((r[1]+y)*DW+r[0]+x)*4;if(D[i+3]>140){a=Math.min(a,x);b=Math.max(b,x)}}const m=(a+b)/2,h=(b-a+1)/2;for(let x=Math.ceil(m-h*.5);x<=m+h*.5;x++){const i=((r[1]+y)*DW+r[0]+x)*4;if(D[i+3]>200)px.push([D[i],D[i+1],D[i+2]])}px.sort((p,q)=>p[0]+p[1]+p[2]-q[0]-q[1]-q[2]);o.push({h:b<0?0:h,c:px.length?px[px.length*.62|0]:null})}let l=[200,200,200];for(const q of o){if(q.c)l=q.c;else q.c=l}for(let i=o.length-2;i>=0;i--)if(!o[i].h)o[i].h=o[i+1].h;return o}
const ANK={boy:.44,man:.75,girl:.79,c4:.72,c5:.71,c6:.72},HN=['cowboy','party','crown','wizard'];
let SHD=[V(),V()],HIP=[V(),V()],NECK=V();const hatImg=new Image();let hatReady=0,hatQ=0;hatImg.onload=()=>{hatReady=1;if(hatQ)hatQ()};hatImg.src='a/hatsb2.webp';
const hatT=new T.Texture(hatImg);hatT.colorSpace=T.SRGBColorSpace;const hatM=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({map:hatT,alphaTest:.5,roughness:.7,envMapIntensity:.4,side:T.DoubleSide}));hatM.castShadow=true;hatM.matrixAutoUpdate=false;hatM.frustumCulled=false;hatM.visible=false;hero.add(hatM);
const pix=(im,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);return x.getImageData(0,0,w,h).data};
export function dress(n,img,hat){const R=CH[n],D=pix(img,TW,TH),G=new Geo(),S=new Geo(),uv=(x,y)=>[x/TW,1-y/TH];map.image=img;map.needsUpdate=true;
 const X=x=>(x-C[0])*K,Y=y=>(C[1]-y)*K;const mid=(R.hip[0][0]+R.hip[1][0])/2;
 SHD=[0,1].map(i=>V(X(R.shd[i][0])*1.02+(i?-.02:.02),Y(R.shd[i][1])+.015,0));HIP=[0,1].map(i=>V(X(R.hip[i][0])*.95,Y(R.hip[i][1])+.0,0));NECK=V(X(R.hp[0]),Y(R.hp[1]),0);
 // gövde: kalça ve göğüs iki kemik
 const t0=Y(R.tor.o[1]+R.tor.r[3]),t1=Y(R.tor.o[1]);puff(G,D,TW,R.tor.r,[X(R.tor.o[0]),t1],.33,40,uv,y=>[PEL,CHE,sm((y-lerp(t0,t1,.28))/((t1-t0)*.45))],.8,1);
 const ct=R.cut&&HN.includes(hat)?Math.max(0,Math.round(R.cut-R.head.o[1])):0,hr=R.head.r;puff(G,D,TW,[hr[0],hr[1]+ct,hr[2],hr[3]-ct],[X(R.head.o[0])-NECK.x,Y(R.head.o[1]+ct)-NECK.y],n=='c4'?.46:.52,n=='girl'?46:54,uv,()=>[HED,0,0],.8);
 const sk0=rows(D,TW,R.arm.r,8,14,32).map(q=>q.c).sort((a,b)=>a[0]-b[0])[4],skin=lin(...sk0);
 // kollar
 const ar=rows(D,TW,R.arm.r,15,44,138);{const q=[...ar].map(a=>a.h);for(let i=1;i<14;i++)ar[i].h=(q[i-1]+q[i]*2+q[i+1])/4}
 for(const i of[0,1]){const b=BN(i),L=ARM,Q=[];for(let k=0;k<=18;k++){const t=k/18,a=ar[cl(Math.round((1-t)*14),0,14)],y=.05-(L-.01)*t,h=cl(a.h*K*.98,.088,.15)*(t<.06?.8:1)*(t<.3?1.1-.1*t/.3:1),w=sm((.05-y-UA+.1)/.2);Q.push([y,h,h*.96,lin(...a.c),b.ua,b.fa,w])}const cf=lin(...ar[1].c),mx=ar.slice(5,13).map(a=>a.c).sort((x,y)=>x[0]+x[1]+x[2]-y[0]-y[1]-y[2])[4],sl=lin(...mx);for(let k=0;k<=18;k++){const t=k/18;Q[k][3]=t>.9?skin:sl}
  Q.splice(17,2,[-.845,.096,.094,sl,b.ua,b.fa,1],[-.85,.113,.11,cf,b.ua,b.fa,1],[-.875,.116,.113,cf,b.ua,b.fa,1],[-.876,.117,.114,n=='boy'?[.95,.9,.85]:cf,b.ua,b.fa,1],[-.895,.117,.114,n=='boy'?[.95,.9,.85]:cf,b.ua,b.fa,1],[-.896,.116,.113,cf,b.ua,b.fa,1],[-.93,.11,.106,cf,b.ua,b.fa,1],[-.932,.07,.066,skin,b.ua,b.fa,1],[-1,.062,.058,skin,b.ua,b.fa,1]);
  tube(S,Q,14);ball(S,[0,.0,0],[.135,.13,.13],sl,b.ua,12,6);
  // el: avuç, dört parmak, başparmak
  ball(S,[0,-.055,0],[.105,.105,.058],skin,b.ha,12,8);const s=i?1:-1;
  for(let f=0;f<4;f++){const x=(f-1.5)*.05,l=[.9,1.05,1,.82][s>0?f:3-f],r=.03;ball(S,[x,-.1,0],[r*1.05,r*1.1,r],skin,b.f1,8,6);tube(S,[[-.095,r,r,skin,b.f1,0,0,x],[-.1-.045*l,r*1.03,r,skin,b.f1,0,0,x],[-.1-.085*l,r,r,skin,b.f1,b.f2,.5,x],[-.1-.12*l,r*.98,r*.95,skin,b.f2,0,0,x],[-.1-.155*l,r*.8,r*.8,skin,b.f2,0,0,x],[-.1-.17*l,r*.4,r*.4,skin,b.f2,0,0,x]],8)}
  tube(S,[[-.01,.032,.032,skin,b.ha,0,0,-s*.075,-.005],[-.05,.034,.034,skin,b.ha,0,0,-s*.112,-.015],[-.09,.03,.03,skin,b.ha,0,0,-s*.13,-.03],[-.115,.014,.014,skin,b.ha,0,0,-s*.134,-.035]],8)}
 // bacaklar ve ayakkabılar
 for(const i of[0,1]){const b=BN(i),r=i?R.legR.r:R.legL.r,an=Math.round(r[3]*ANK[n]),lg=rows(D,TW,r,20,3,an),q=lg.map(a=>a.h);for(let k=1;k<19;k++)lg[k].h=(q[k-1]+q[k]*2+q[k+1])/4;const Q=[],hc=lin(...rows(D,TW,R.tor.r,3,R.tor.r[3]-16,R.tor.r[3]-10)[1].c);
  for(let k=0;k<=19;k++){const t=k/19,a=lg[k],y=-LEG*t,h=cl(a.h*K*.96,.085,.21),w=sm((-y-TL+.1)/.2);Q.push([y,h*(n=='boy'&&t<.24?1.12:1),h*(n=='boy'&&t<.24?1.12:1)*.98,lin(...a.c),b.th,b.sh,w])}
  // boy kısa şort giyer: paça daha geniş
  if(n=='boy')for(let k=0;k<6;k++){Q[k][3]=hc;Q[k][1]=Q[k][2]=.185-.002*k}
  tube(S,Q,14);ball(S,[0,.0,0],[Q[0][1]*.98,.14,Q[0][1]*.98],Q[0][3],b.th,12,6);
  // ayakkabı rengi: en doygun ve en açık noktalar
  const P=[];for(let y=an+4;y<r[3]-3;y++)for(let x=0;x<r[2];x++){const k=((r[1]+y)*TW+r[0]+x)*4;if(D[k+3]>220){const a=D[k],c=D[k+1],d=D[k+2],M=Math.max(a,c,d),m=Math.min(a,c,d);P.push([a,c,d,(M-m)/(M+1)+(M>70?.1:-.3),a+c+d])}}
  const md=a=>{const o=[0,1,2].map(k=>{const s=a.map(p=>p[k]).sort((x,y)=>x-y);return s[s.length>>1]});return lin(...o)};P.sort((a,b)=>b[3]-a[3]);const up=md(P.slice(0,P.length*.35|0)),wh=md([...P].sort((a,b)=>b[4]-a[4]).slice(0,P.length*.25|0)),W2=wh.map(x=>Math.min(1,x*1.1+.06));
  const sc=1.22;
  // kesitler topuktan buruna (+z topuk)
  const F=[[.135,.04,.03,.0],[.125,.085,.1,.02],[.07,.1,.125,.03],[0,.105,.12,.025],[-.1,.112,.1,.008],[-.19,.112,.078,-.008],[-.26,.095,.06,-.018],[-.3,.05,.035,-.03]],seg=14,ids=F.map((f,j)=>{const a=[];for(let k=0;k<seg;k++){const t=k/seg*Math.PI*2,co=Math.cos(t),si=Math.sin(t);let y=si*f[2];if(y<-.04)y=-.04;const white=si<-.28||j>5&&si<.5;a.push(S.v([co*f[1]*sc*(si<-.2?1.08:1),(f[3]+y-.03)*sc,f[0]*sc],0,white?W2:up,b.fo))}return a});
  for(let j=0;j<F.length-1;j++)for(let k=0;k<seg;k++){const a=ids[j][k],c=ids[j][(k+1)%seg],d=ids[j+1][k],e=ids[j+1][(k+1)%seg];S.i.push(a,d,c,c,d,e)}
  for(const[j,w]of[[0,1],[F.length-1,-1]]){const o=S.v([0,(F[j][3]-.03)*sc,F[j][0]*sc+w*.012],0,j?W2:up,b.fo);for(let k=0;k<seg;k++){const a=ids[j][k],c=ids[j][(k+1)%seg];w>0?S.i.push(o,a,c):S.i.push(o,c,a)}}
  tube(S,[[.15*(n=='boy'?1.2:.9),.1,.1,up,b.fo,0,0,0,.035],[.1,.106,.108,up,b.fo,0,0,0,.035],[.02,.1,.11,up,b.fo,0,0,0,.03]],12);   // bilek
  {const so=[];for(const[y,g]of[[-.045,1.0],[-.05,1.1],[-.088,1.12],[-.098,1.04]])so.push(y,g);for(let q=0;q<1;q++){const Rn=[];for(let j=0;j<4;j++){const y=so[j*2]*sc,g=so[j*2+1],a=[];for(let k=0;k<18;k++){const t=k/18*Math.PI*2,co=Math.cos(t),si=Math.sin(t),zz=si*.215*g-.082;a.push(S.v([co*(.1+.014*(si<0?1:0))*g*sc*(1-.25*Math.max(0,si)**3),y,zz*sc],0,j>2?W2.map(x=>x*.82):W2,b.fo))}Rn.push(a)}for(let j=0;j<3;j++)for(let k=0;k<18;k++){const a=Rn[j][k],c=Rn[j][(k+1)%18],d=Rn[j+1][k],e=Rn[j+1][(k+1)%18];S.i.push(a,c,d,c,e,d)}const o=S.v([0,-.1*sc,-.082*sc],0,W2.map(x=>x*.82),b.fo);for(let k=0;k<18;k++)S.i.push(o,Rn[3][k],Rn[3][(k+1)%18])}}}
 sA.geometry=G.out(sA.geometry);sB.geometry=S.out(sB.geometry);
 const hi=HN.indexOf(hat);hatM.visible=false;const mkHat=()=>{if(hi<0)return;const w=hatImg.width,h=hatImg.height,Dh=pix(hatImg,w,h),H=new Geo(),cw=w/4,[x,y,s]=R.hat,f=s/cw;const g0=new T.BufferGeometry();
   puff(H,Dh,w,[Math.round(cw*hi),0,Math.floor(cw),h],[X(x)-NECK.x,Y(y)-NECK.y,f],.5,Math.round(50/f),(a,b)=>[a/w,1-b/h],()=>[0,0,0],.8);hatM.geometry=H.out(hatM.geometry);hatT.needsUpdate=true;hatM.visible=true};hatQ=mkHat;if(hatReady)mkHat()}
// --- duruş. u sağ, v yukarı, w kameraya. eller ve ayaklar dünya noktası
export const B={u:0,v:0,w:3,a:0,pi:0,ya:0,tw:0,hr:0,sx:1,sy:1,hy:0,hp:0,hz:0,hands:[0,1].map(()=>({u:0,v:0,w:3,g:1})),feet:[0,1].map(()=>({u:0,v:0,w:3,d:0})),el:[0,0]};
const E=new T.Euler(0,0,0,'ZXY'),q0=new T.Quaternion(),q1=new T.Quaternion(),m0=M4(),m1=M4(),m2=M4(),mR=M4(),mC=M4(),mP=M4(),a=V(),b=V(),c=V(),d=V(),e=V(),f=V(),g=V(),X_=V(),Y_=V(),Z_=V(),ONE=V(1,1,1);
// kemik: p noktasından t noktasına; z ekseni zr yönüne yakın; yy: boy ölçeği
function bone(m,p,t,zr,yy=1,sc=1){Y_.copy(p).sub(t).normalize();X_.copy(Y_).cross(zr);if(X_.lengthSq()<1e-5)X_.set(1,0,0);X_.normalize();Z_.copy(X_).cross(Y_);m.makeBasis(X_.multiplyScalar(sc),Y_.multiplyScalar(yy),Z_.multiplyScalar(sc));m.setPosition(p);return m}
function ik(A,Tg,l1,l2,pole,M1,M2){d.copy(Tg).sub(A);let L=d.length()||.01;const k=Math.max(1,L/((l1+l2)*.998));const a1=l1*k,a2=l2*k;d.divideScalar(L);const h=(a1*a1-a2*a2+L*L)/(2*L),r=Math.sqrt(Math.max(0,a1*a1-h*h));e.copy(pole).addScaledVector(d,-pole.dot(d)).normalize();g.copy(A).addScaledVector(d,h).addScaledVector(e,r);bone(M1,A,g,e,k,1/Math.sqrt(k));bone(M2,g,Tg,e,k,1/Math.sqrt(k))}
export const J={sh:[V(),V()],hip:[V(),V()],head:V()};
const set=(i,m)=>{bones[i].matrixWorld.copy(m)};
export function draw(){E.set(B.pi,B.ya,B.a);q0.setFromEuler(E);a.set(B.sx,B.sy,B.sx);mR.compose(b.set(B.u,B.v,B.w),q0,a);
 // göğüs ve kalça ters yönde döner: omuz bir yana, kalça öteki yana
 E.set(0,B.tw,B.hr*-.5);q1.setFromEuler(E);m0.makeTranslation(0,.1,0);m1.compose(V(0,-.1,0).applyQuaternion(q1),q1,ONE);mC.copy(mR).multiply(m0).multiply(m1);
 E.set(B.pp||0,-B.tw*.7,B.hr);q1.setFromEuler(E);m0.makeTranslation(0,-.25,0);m1.compose(V(0,.25,0).applyQuaternion(q1),q1,ONE);mP.copy(mR).multiply(m0).multiply(m1);
 set(CHE,mC);set(PEL,mP);E.set(B.hp,B.hy,B.hz);q1.setFromEuler(E);m0.compose(c.copy(NECK).add(f.set(0,B.hd||0,0)),q1,ONE);m1.copy(mC).multiply(m0);set(HED,m1);hatM.matrix.copy(m1);hatM.matrixWorldNeedsUpdate=true;J.head.setFromMatrixPosition(m1);
 for(const i of[0,1]){const k=BN(i),s=i?1:-1,H=B.hands[i],F=B.feet[i];
  J.sh[i].copy(SHD[i]);J.sh[i].y+=(H.su||0);J.sh[i].applyMatrix4(mC);J.hip[i].copy(HIP[i]).applyMatrix4(mP);
  // kol
  const gr=H.g,wr=a.set(H.u,H.v-.1*gr,H.w+.02);f.set(s*(.75+(B.el[i]||0)),-.55,.45).applyQuaternion(q0);ik(J.sh[i],wr,UA,FA,f,m0,m1);set(k.ua,m0);set(k.fa,m1);
  // el: tutarken parmaklar kenarın üstünden içeri kıvrılır
  Y_.setFromMatrixColumn(m1,1).normalize().negate();c.copy(Y_).lerp(f.set(0,1,-.12),gr*.8).normalize();b.copy(wr).add(c);bone(m2,wr,b,f.set(0,0,1));set(k.ha,m2);
  const c1=lerp(.16,1.05,gr),c2=lerp(.22,.95,gr);m0.makeRotationX(c1).setPosition(0,-.1,0);m1.copy(m2).multiply(m0);set(k.f1,m1);m0.makeRotationX(c2).setPosition(0,-.09,0);m1.multiply(m0);set(k.f2,m1);
  // bacak
  f.set(s*(.75+(F.kn||0)),.25,.75).applyQuaternion(q0);b.set(F.u,F.v+.13,F.w+.1);ik(J.hip[i],b,TL,SL,f,m0,m1);set(k.th,m0);set(k.sh,m1);
  // ayak: ucu duvara; F.d: aşağı sarkma
  E.set(lerp(.25,1.15,F.d||0)*-1+0,s*-.3*(1-(F.d||0)),0);q1.setFromEuler(E);m2.compose(b,q1,ONE);set(k.fo,m2)}
 }
export const tint=(r,g,b)=>{mA.color.setRGB(r,g,b);mB.color.setRGB(r,g,b)};

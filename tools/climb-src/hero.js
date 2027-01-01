import {T,K,tex,scene,wallW} from './world.js';
import CH from './chars.json';
// kesilmiş uzuvlardan kukla: eller ve ayaklar gerçek noktalara uzanır. Altı karakter, aynı iskelet
const map=new T.Texture(),TW=640,TH=300,uvr=r=>[r[0]/TW,1-r[1]/TH,(r[0]+r[2])/TW,1-(r[1]+r[3])/TH];map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=map.magFilter=T.LinearFilter;
const SH=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,stencilWrite:true,stencilFunc:T.EqualStencilFunc,stencilRef:0,stencilZPass:T.IncrementStencilOp,uniforms:{map:{value:map},o:{value:.3}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform sampler2D map;uniform float o;void main(){float a=texture2D(map,q).a;if(a<.5)discard;gl_FragColor=vec4(.22,.02,.2,o);}'});
const mat=()=>new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false});
export const hero=new T.Group(),shadow=new T.Group();scene.add(shadow,hero);
function add(g,ord){const m=new T.Mesh(g,mat()),s=new T.Mesh(g,SH);m.renderOrder=ord;s.renderOrder=7;m.frustumCulled=s.frustumCulled=false;hero.add(m);shadow.add(s);m.s=s;return m}
// pivot (px) çevresinde dikdörtgen
function quad(r,pv){const [u0,v0,u1,v1]=uvr(r.r),x0=(r.o[0]-pv[0])*K,y0=-(r.o[1]-pv[1])*K,x1=x0+r.r[2]*K,y1=y0-r.r[3]*K,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x0,y0,0,x1,y0,0,x0,y1,0,x1,y1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([u0,v0,u1,v0,u0,v1,u1,v1],2));g.setIndex([0,2,1,1,2,3]);return g}
const C=[129,235];let HP=[128,157],HIP=[[101,302],[154,302]],SHD=[[95,173],[163,173]];
const E=()=>new T.BufferGeometry(),legs=[add(E(),8),add(E(),8)],tor=add(E(),9);
const AR=12,arms=[0,1].map(s=>{const g=E(),I=[];for(let j=0;j<AR;j++){const a=j*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array((AR+1)*6),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array((AR+1)*4),2));g.setIndex(I);return add(g,10)}),head=add(E(),11);
// şapka: ortak dolabın arkadan görünüşü
const hatM=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex('hatsb2.webp'),transparent:true,depthTest:false,depthWrite:false}));hatM.renderOrder=11.5;hatM.visible=false;hatM.frustumCulled=false;hero.add(hatM);const HN=['cowboy','party','crown','wizard'];let hatO=null;
export function dress(n,img,hat){const R=CH[n];HP=R.hp;HIP=R.hip;SHD=R.shd;LEG=R.leg*K;map.image=img;map.needsUpdate=true;
 const set=(m,g)=>{m.geometry.dispose();m.geometry=m.s.geometry=g};set(legs[0],quad(R.legL,HIP[0]));set(legs[1],quad(R.legR,HIP[1]));set(tor,quad(R.tor,C));const H=R.head,ct=R.cut&&HN.includes(hat)?Math.max(0,R.cut-H.o[1]):0;set(head,quad({r:[H.r[0],H.r[1]+ct,H.r[2],H.r[3]-ct],o:[H.o[0],H.o[1]+ct]},HP));   // şapkanın altında kalan saç çizilmez
 const [u0,v0,u1,v1]=uvr(R.arm.r);for(const s of[0,1]){const U=arms[s].geometry.attributes.uv;for(let j=0;j<=AR;j++){const v=v0+(v1-v0)*j/AR;U.setXY(j*2,s?u0:u1,v);U.setXY(j*2+1,s?u1:u0,v)}U.needsUpdate=true}
 const i=HN.indexOf(hat);hatM.visible=i>=0;if(i>=0){const[x,y,s]=R.hat;hatO=[(x+s/2-HP[0])*K,-(y+s/2-HP[1])*K,s*K];const U=hatM.geometry.attributes.uv;U.setXY(0,i/4,1);U.setXY(1,(i+1)/4,1);U.setXY(2,i/4,0);U.setXY(3,(i+1)/4,0);U.needsUpdate=true}}
export const ARM=104*K;export let LEG=98*K;
// hediye: çekiç ve diken çizimleri oyuncunun üstünde
export const B={u:0,v:0,w:3,a:0,sx:1,sy:1,ha:0,hands:[{u:0,v:0},{u:0,v:0}],feet:[{u:0,v:0},{u:0,v:0}]};
export function loc(x,y){const dx=(x-C[0])*K*B.sx,dy=-(y-C[1])*K*B.sy,c=Math.cos(B.a),s=Math.sin(B.a);return[B.u+dx*c-dy*s,B.v+dx*s+dy*c]}
const place=(m,p,a,sx,sy)=>{m.position.set(p[0],p[1],0);m.rotation.z=a;m.scale.set(sx,sy,1);m.s.position.copy(m.position);m.s.rotation.copy(m.rotation);m.s.scale.copy(m.scale)};
function arm(i){const m=arms[i],[sx,sy]=loc(SHD[i][0],SHD[i][1]-(B.sl||0)/K),h=B.hands[i];let dx=h.u-sx,dy=h.v-sy,d=Math.hypot(dx,dy)||.01;const mx=ARM*1.3;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}const hx=sx+dx,hy=sy+dy;
 // dirsek: dışa doğru bükülür
 const b=d<ARM?Math.sqrt(Math.max(0,ARM*ARM-d*d))*.5:0,nx=-dy/d,ny=dx/d,out=i?1:-1,sg=(nx*out-.35*ny)>0?1:-1,ex=sx+dx/2+nx*b*sg,ey=sy+dy/2+ny*b*sg,cx=2*ex-(sx+hx)/2,cy=2*ey-(sy+hy)/2;
 const P=m.geometry.attributes.position,A=P.array,W=30*K;for(let j=0;j<=AR;j++){const y=160*j/AR,t=(y-28)/104;let x,z,tx,ty;const q=Math.min(1,Math.max(0,t)),o=1-q;x=o*o*hx+2*o*q*cx+q*q*sx;z=o*o*hy+2*o*q*cy+q*q*sy;tx=2*o*(cx-hx)+2*q*(sx-cx);ty=2*o*(cy-hy)+2*q*(sy-cy);const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;if(t!=q){x+=tx*(t-q)*104*K;z+=ty*(t-q)*104*K}
  A.set([x+ty*W,z-tx*W,0,x-ty*W,z+tx*W,0],j*6)}P.needsUpdate=true}
export function draw(){hero.position.z=B.w+.75;const wl=wallW(B.u,B.v);shadow.position.set(.2+(B.w-wl)*.25,-.34-(B.w-wl)*.3,wl+.1);SH.uniforms.o.value=Math.max(.1,.3-(B.w-wl)*.1);
 place(tor,loc(...C),B.a,B.sx,B.sy);const hp=loc(HP[0],HP[1]+(B.hd||0)/K),ha=B.a+B.ha;place(head,hp,ha,B.sx,B.sy);if(hatM.visible){const c=Math.cos(ha),s=Math.sin(ha),x=hatO[0]*B.sx,y=hatO[1]*B.sy;hatM.position.set(hp[0]+x*c-y*s,hp[1]+x*s+y*c,0);hatM.rotation.z=ha;hatM.scale.set(hatO[2]*B.sx,hatO[2]*B.sy,1)}
 for(const i of[0,1]){const p=loc(...HIP[i]),f=B.feet[i],dx=f.u-p[0],dy=f.v-p[1],d=Math.hypot(dx,dy)||.01;let a=Math.atan2(dx,-dy);a=B.a+Math.max(-.85,Math.min(.85,a-B.a));place(legs[i],p,a,1,Math.max(.6,Math.min(1.12,d/LEG)));arm(i)}}
export const tint=(r,g,b)=>{for(const m of hero.children)m.material.color?.setRGB(r,g,b)};

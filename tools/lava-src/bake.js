// Geliştirme aracı: modelleri hazırlayıp a/isles.bin dosyasını üretir (python3 bake.py)
import {MeshoptSimplifier as S,MeshoptEncoder as En} from 'meshoptimizer';
import {buildProto,buildRim,merge,NAMES,R0} from './isles.js';
import {makeHills,WORLDS} from './world.js';
import {castle} from './castle.js';
window.bakeAll=async()=>{await S.ready;await En.ready;const pal=[],pk={},m={},blobs=[];let off=0;const stat=[];
 const push=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=off;blobs.push(u);off+=u.length;return o},pad=()=>{const p=(4-off%4)%4;if(p)push(new Uint8Array(p))};
 // 1) doku dikişleri olmadan birleştir ve sadeleştir 2) doku koordinatını üçgenin baktığı eksene göre yeniden ver
 function opt(g,err,uvS,count){const n=Math.min(count??1e9,g.attributes.position.count),A=g.attributes,key=new Map(),pos=[],at=[],raw=[],ix=[];
  const P=A.position.array,Nn=A.normal.array,C=A.color.array,K=A.aK.array,O=A.aO.array;
  const flat=i=>{const a=P.slice(i*3,i*3+9),u=[a[3]-a[0],a[4]-a[1],a[5]-a[2]],v=[a[6]-a[0],a[7]-a[1],a[8]-a[2]],c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...c);return l?c[1]/l:-1};
  for(let t=0;t<n;t+=3){if(flat(t)<-.96)continue;const tri=[];for(let i=t;i<t+3;i++){const c=[...C.slice(i*4,i*4+4),...K.slice(i*4,i*4+4)].join();if(!(c in pk)){pk[c]=pal.length;pal.push(c.split(',').map(Number))}
    const q=[...[0,1,2].map(k=>Math.round(P[i*3+k]*5000)),...[0,1,2].map(k=>Math.round(Nn[i*4+k]/16)),pk[c]].join();let v=key.get(q);
    if(v===undefined){v=pos.length/3;key.set(q,v);pos.push(P[i*3],P[i*3+1],P[i*3+2]);at.push(Nn[i*4]/127,Nn[i*4+1]/127,Nn[i*4+2]/127,O[i]/255);raw.push([Nn[i*4],Nn[i*4+1],Nn[i*4+2],O[i],pk[c]])}tri.push(v)}
   if(tri[0]!=tri[1]&&tri[0]!=tri[2]&&tri[1]!=tri[2])ix.push(...tri)}
  const[R]=S.simplifyWithAttributes(new Uint32Array(ix),new Float32Array(pos),3,new Float32Array(at),4,[.012,.012,.012,.02],null,3,err,['ErrorAbsolute','Prune']);
  const V=new Map(),vs=[],ri=new Uint32Array(R.length);let e=0;
  for(let t=0;t<R.length;t+=3){const a=[0,1,2].map(k=>pos.slice(R[t+k]*3,R[t+k]*3+3)),u=a[1].map((x,k)=>x-a[0][k]),v=a[2].map((x,k)=>x-a[0][k]),ax=Math.abs(u[1]*v[2]-u[2]*v[1]),ay=Math.abs(u[2]*v[0]-u[0]*v[2]),az=Math.abs(u[0]*v[1]-u[1]*v[0]),m=ay>=ax&&ay>=az?0:ax>=az?1:2;
   for(let k=0;k<3;k++){const o=R[t+k],q=o*3+m;let d=V.get(q);if(d===undefined){d=vs.length;V.set(q,d);const p=a[k];vs.push([...p,m==1?p[2]:p[0],m==0?p[2]:p[1],...raw[o]]);e=Math.max(e,...p.map(Math.abs))}ri[t+k]=d}}
  const[map,cnt]=En.reorderMesh(ri,true,true),p=new Int16Array(cnt*3),uv=new Int16Array(cnt*2),no=new Int8Array(cnt*4),c=new Uint8Array(cnt);if(cnt>65535)throw 'çok büyük';
  vs.forEach((r,v)=>{const d=map[v];if(d>=cnt)return;for(let k=0;k<3;k++){p[d*3+k]=Math.round(r[k]/e*32767);no[d*4+k]=r[5+k]}uv[d*2]=Math.round(r[3]/e*32767);uv[d*2+1]=Math.round(r[4]/e*32767);no[d*4+3]=r[8]>>1;c[d]=r[9]});
  pad();const o=off;push(p);push(uv);push(new Uint16Array(ri));push(no);push(c);return{o,v:cnt,i:ri.length,e,s:uvS,t:ri.length/3}}
 const put=(k,q,e0,e1,uvS)=>{const near=opt(q.near,e0,uvS),far=e1?opt(q.near,e1,uvS,q.far.drawRange.count):null,r=m[k]={near,far};if(q.map){pad();const u=new Uint16Array(q.map.h.length);q.map.h.forEach((v,i)=>u[i]=v<-1?0:Math.round((v+1)*8000));r.h=push(u);r.E=q.map.E;r.soft=q.soft}stat.push(`${k}: ${q.near.attributes.position.count/3} -> ${near.t}/${far?far.t:'-'}`)};
 for(const n of NAMES){const q0=buildProto(n,R0,0),q1=buildProto(n,R0,1),sum=q=>[q.near.attributes.position,q.near.attributes.color].map(t=>t.array.reduce((a,x,i)=>(a*31+Math.round(x*1e4)+i)%1e9,7)).join();put(n+0,q0,.0035,.018,.62);if(sum(q0)==sum(q1))m[n+1]=m[n+0];else put(n+1,q1,.0035,.018,.62)}
 put('plaza9',buildProto('plaza',2.85,9,castle),.005,.03,.62);put('rim',buildRim(),.003,null,.62);
 for(const w of WORLDS)put('hill'+w.hill,merge(makeHills(w.hill,w.caps).all,null,.16),.11,null,.16);
 const H=new TextEncoder().encode(JSON.stringify({pal,m})),p=(4-H.length%4)%4,out=new Uint8Array(4+H.length+p+off);new DataView(out.buffer).setUint32(0,H.length,true);out.set(H,4);let o=4+H.length+p;for(const b of blobs){out.set(b,o);o+=b.length}
 let s='';for(let i=0;i<out.length;i+=32768)s+=String.fromCharCode(...out.subarray(i,i+32768));return{b:btoa(s),stat,pal:pal.length}};

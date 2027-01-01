// Kule: kremalı şato
import * as THREE from 'three';
import {BASE,MAT,add,pill,torus,ball} from './isles.js';
const {sin,cos,PI,abs,atan2}=Math;
// plazanın yarıçapı ve şatonun çevresinden dolaşırken yaklaşılabilecek en yakın mesafe
export const PLAZA=2.85,CORE=1.68;
// yumurtalar şatonun eteğindeki yuvalarda durur, yürüme yolu boş kalır
export const SOCK=[-1,-.5,0,.5,1].map(a=>[sin(a)*1.28,cos(a)*1.28]);
export function castle(g){const T0=new THREE.Group();g.add(T0);const A=(gm,m,x,y,z,q)=>{const e=add(T0,gm,m,x,y,z,q);e.userData.body=true;return e},y0=BASE;
 A(pill(1.56,.3,.1),MAT.waffle,0,y0,0);A(torus(1.5,.07),MAT.pink,0,y0+.27,0);
 const cols=[MAT.mac,MAT.mac4,MAT.mac3,MAT.mac2];let y=y0+.3;
 for(let j=0;j<4;j++){const r=1.02-j*.17,h=1.12;A(new THREE.CylinderGeometry(r*.94,r,h,32),cols[j],0,y+h/2,0);
  // krema halkası ve damlaları
  A(torus(r*.97,.12,10,32),MAT.cream,0,y+h,0);for(let k=0;k<11;k++){const a=k*.571+j,l=.1+.2*abs(sin(k*2.3+j));A(new THREE.CapsuleGeometry(.055,l,4,8),MAT.cream,cos(a)*r*.99,y+h-.08-l/2,sin(a)*r*.99)}
  if(j&&j<4)for(const a of[PI/2,PI/2+2.1,PI/2-2.1]){const w=A(new THREE.CapsuleGeometry(.13,.2,4,12),MAT.syrup,cos(a)*r*.93,y+h*.45,sin(a)*r*.93);w.scale.z=.6;w.rotation.y=PI/2-a;const t=A(torus(.17,.035,8,18),MAT.cream,cos(a)*r*.98,y+h*.45,sin(a)*r*.98);t.rotation.set(PI/2,0,PI/2-a);t.scale.z=1.55}
  y+=h}
 // kapı
 const d=A(new THREE.CapsuleGeometry(.3,.42,6,16),MAT.cocoa,0,y0+.62,.98);d.scale.z=.3;const f=A(torus(.34,.06,8,24),MAT.candy[1],0,y0+.72,1.03);f.rotation.x=PI/2;
 for(const s of[-1,1]){A(new THREE.CylinderGeometry(.1,.1,1.5,14),{f:(x,yy,z)=>sin(yy*11+atan2(z,x))>0?MAT.candy[5]:MAT.candy[0]},s*1.3,y0+.95,0);A(ball,MAT.candy[1],s*1.3,y0+1.76,0).scale.setScalar(.16)}
 A(new THREE.ConeGeometry(.72,1.35,28),MAT.waffle,0,y+.66,0);A(torus(.62,.1,10,28),MAT.pink,0,y+.05,0);A(ball,MAT.bean[0],0,y+1.38,0).scale.setScalar(.13);A(new THREE.CylinderGeometry(.035,.035,.9,8),MAT.candy[0],0,y+1.8,0);
 for(const[x,z]of SOCK){add(g,torus(.2,.06,10,20),MAT.candy[1],x,BASE+.32,z).userData.body=true}}

import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {U,BASE,MAT,NAMES,proto,heightAt,candyMat,ready,models,R0,rim,add,pill,torus,ball} from './isles.js';
import {SOCK,PLAZA,CORE,castle} from './castle.js';
import {WORLDS,seeded,canvasTex,HORIZON,sky,lava,hills,vents,moons,wave,applyWorld,tickWorld,flLoaded,bakeSky,setFalls,falls as fallsG,BEND} from './world.js';
const {sin,cos,PI,abs,min,max,hypot,atan2,sqrt,floor,round,exp}=Math;
const clamp=(v,a,b)=>min(b,max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),angle=a=>atan2(sin(a),cos(a));
const damp=(k,dt)=>1-exp(-k*dt); // kare hızından bağımsız yumuşatma

// ---------- sahne ----------
let R3;try{R3=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})}
catch(e){ // 3D desteklemeyen cihaz: sessiz kalmak yerine söyle
 $('go').onclick=()=>{$('go').outerHTML='<p class="panel">This game needs 3D graphics (WebGL). Turn on hardware acceleration or try another browser.</p>'};throw e}
// çözünürlük: ekran ne kadar büyük olursa olsun en çok ~2,2 milyon nokta
const capPR=()=>min(1.75,devicePixelRatio,sqrt(2.2e6/(innerWidth*innerHeight)));let qual=1,pr=capPR();R3.setPixelRatio(pr);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(52,1,.1,300);scene.fog=new THREE.Fog(HORIZON,24,62);
let env;{const pm=new THREE.PMREMGenerator(R3);env=pm.fromScene(new RoomEnvironment(),.03).texture;pm.dispose()}
const CANDY=candyMat('near'),CANDYF=candyMat('mid'),CANDYT=candyMat('tower');
const hemi=new THREE.HemisphereLight('#fff2e0','#7a3a1c',1.15),sun=new THREE.DirectionalLight('#fff0d8',2);scene.add(hemi,sun,sun.target,sky,lava,hills,moons,fallsG);
R3.shadowMap.enabled=true;R3.shadowMap.autoUpdate=false;R3.shadowMap.type=THREE.PCFShadowMap;R3.toneMapping=THREE.NoToneMapping;
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});
function size(){const w=innerWidth,h=innerHeight;pr=max(.7,capPR()*qual);R3.setPixelRatio(pr);R3.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?Math.min(74,2*Math.atan(.34/(w/h))*180/PI):50;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
const mat=(color,q={})=>new THREE.MeshStandardMaterial({color,roughness:.55,...q});
let wn=0;function setWorld(n){wn=n;applyWorld(n,hemi,sun,scene,R3);hero.material.color.set(WORLDS[n].hero);emberM.color.set(WORLDS[n].ember);splashCol.set(WORLDS[n].splash)}

// ---------- parçacıklar: tek çizim çağrısı ----------
const PN=260,parts=[],pMesh=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshLambertMaterial({fog:false}),PN);pMesh.frustumCulled=false;pMesh.setColorAt(0,new THREE.Color());pMesh.count=0;scene.add(pMesh);
const splashCol=new THREE.Color(),M4=new THREE.Matrix4(),Q0=new THREE.Quaternion(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),C1=new THREE.Color();
function emit(x,y,z,vx,vy,vz,l,s,c,g=12){if(parts.length>=PN)parts.shift();parts.push({x,y,z,vx,vy,vz,l,l0:l,s,c:new THREE.Color(c),g})}
function tickParts(dt){for(let k=parts.length;k--;){const q=parts[k];q.l-=dt;q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.l<0||q.y<-.4)parts.splice(k,1)}
 parts.forEach((q,k)=>{const s=q.s*min(1,q.l/q.l0*2.2)*clamp((hypot(q.x-cam.position.x,q.y-cam.position.y,q.z-cam.position.z)-2.5)/2,0,1);pMesh.setMatrixAt(k,M4.compose(v1.set(q.x,q.y,q.z),Q0,v2.set(s,s*(1+min(.8,abs(q.vy)*.07)),s)));pMesh.setColorAt(k,q.c)});pMesh.count=parts.length;pMesh.instanceMatrix.needsUpdate=pMesh.instanceColor.needsUpdate=true}
function burst(n,x,y,z,r,c,o={}){for(let k=0;k<n;k++){const a=rnd(0,7),v=rnd(.4,1)*(o.v??1.6);emit(x+cos(a)*r,y,z+sin(a)*r,cos(a)*v,rnd(.5,1)*(o.up??2.4),sin(a)*v,rnd(.5,1)*(o.l??.6),rnd(.5,1)*(o.s??.06),Array.isArray(c)?c[k%c.length]:c,o.g??12)}}
function splash(x,z,k=1){burst(26*k|0,x,.05,z,.15,splashCol,{v:2.1,up:5.2,l:1,s:.15})}
// lavdan yükselen ışıltılar
const glowTex=canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,'#ffffffff');q.addColorStop(.3,'#ffffff88');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,64,64)});
const EN=70,emberG=new THREE.BufferGeometry(),eP=new Float32Array(EN*3);for(let k=0;k<EN;k++)eP.set([rnd(-14,14),rnd(0,4),rnd(-16,12)],k*3);emberG.setAttribute('position',new THREE.BufferAttribute(eP,3));
const emberM=new THREE.PointsMaterial({map:glowTex,size:.13,transparent:true,opacity:.75,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}),embers=new THREE.Points(emberG,emberM);embers.frustumCulled=false;scene.add(embers);
function tickEmbers(dt){for(let k=0;k<EN;k++){let y=eP[k*3+1]+dt*(.25+k%5*.09);if(y>4.2)y=.05;eP[k*3+1]=y;eP[k*3]+=sin(T*.9+k)*dt*.16;for(const[j,c,h]of[[0,camP.x,15],[2,camP.z,15]]){const q=k*3+j;if(eP[q]<c-h)eP[q]+=h*2;else if(eP[q]>c+h)eP[q]-=h*2}}emberG.attributes.position.needsUpdate=true}

// ---------- adalar ----------
const JUMP=3.7,COL=3.2,ROW=1.85,REACH=4.8,SUPER=8.6;
const BOUNCY={marsh:1,flan:1},boing=i=>!!(i&&WORLDS[wn].boing&&BOUNCY[i.type]);
let isles=new Map;
const eggGeo=(()=>{const p=[];for(let i=0;i<=18;i++){const a=i/18*PI;p.push(new THREE.Vector2(max(.0001,sin(a)*.235*(1+.12*cos(a))),-cos(a)*.31))}return new THREE.LatheGeometry(p,24)})();
const eggTex=canvasTex(256,128,(g,w,h)=>{g.fillStyle='#ffcf2e';g.fillRect(0,0,w,h);g.strokeStyle='#fff3a8';g.lineWidth=7;for(const y of[44,84]){g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,y+sin(x/w*PI*16)*7);g.stroke()}g.fillStyle='#ff9d1c';for(let x=8;x<w;x+=32){g.beginPath();g.arc(x,64,6,0,7);g.fill()}});
const eggMat=new THREE.MeshStandardMaterial({map:eggTex,envMap:env,envMapIntensity:1.1,metalness:.55,roughness:.2,emissive:'#8a5200',emissiveIntensity:.8});
const halo=(c,o,s)=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,opacity:o,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));q.scale.set(s,s,1);return q};
// uzaktan görülen ışık sütunu
const beamGeo=new THREE.CylinderGeometry(1,1,1,20,1,true).translate(0,.5,0),beamMat=(c,o)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(c)},o:{value:o}},
 vertexShader:`varying float y,f;void main(){y=position.y;vec3 n=normalize(normalMatrix*normal),e=normalize(-(modelViewMatrix*vec4(position,1.)).xyz);f=abs(dot(n,e));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 c;uniform float o;varying float y,f;void main(){gl_FragColor=vec4(c*o*pow(f,2.)*pow(1.-y,1.5),1.);}`});
const eggBeam=beamMat('#ffdf6a',.2),towerBeam=beamMat('#ff9ad8',.16);
function makeEgg(beam){const e=new THREE.Group,m=new THREE.Mesh(eggGeo,eggMat);m.castShadow=true;e.add(halo('#ffd75a',.75,1.35),m);if(beam){const b=new THREE.Mesh(beamGeo,eggBeam);b.scale.set(.3,2.6,.3);e.add(b)}return e}
function putEgg(i){if(i.egg||i.tower)return false;i.egg=makeEgg(true);let m=BASE;for(let a=0;a<9;a++)m=max(m,surf(i,a?cos(a*.785)*.18:0,a?sin(a*.785)*.18:0));i.eggY=m+.38;i.egg.position.y=i.eggY;i.top.add(i.egg);return true}
function makeIsle(key,x,z,r,type,q={}){const R=seeded(key.length*131+round(x*97)^round(z*89)),g=new THREE.Group,top=new THREE.Group;g.add(top);type=type||'plaza';
 const P0=proto(type,q.tower?9:floor(R()*2),q.extra),ks=q.tower?1:r/R0,yaw=q.yaw??floor(R()*12)*PI/6,model=new THREE.Mesh(P0.near,q.tower?CANDYT:CANDY);model.castShadow=model.receiveShadow=true;model.scale.set(ks,1,ks);model.rotation.y=yaw;top.add(model);
 const i={key,x,z,x0:x,z0:z,slide:q.slide||0,r,g,top,model,type,pr:P0,ks,yaw,cy:cos(yaw),sy:sin(yaw),stable:!!q.stable,off:0,bob:0,up:rnd(2.8,4.2)*(1-wn*.09),phase:rnd(0,9),tower:!!q.tower,egg:null,sq:0,sqv:0,rx:0,rz:0,stand:0,near:true};
 if(q.stable&&!q.tower){const e=new THREE.Mesh(rim(),CANDYF);e.scale.set(ks,1,ks);top.add(e)}
 if(q.egg)putEgg(i);
 if(wn==0&&T-t0<1&&z>-9&&abs(x)<5)i.phase=0; // oyunun başında yakındaki adalar tam süreyle başlar
 g.position.set(x,0,z);scene.add(g);isles.set(key,i);return i}
const surf=(i,lx,lz)=>heightAt(i.pr,(lx*i.cy-lz*i.sy)/i.ks,(lx*i.sy+lz*i.cy)/i.ks);
// dünya koordinatında, ezilme ve yatma dahil, görünen yüzeyin yüksekliği
function ground(i,x,z){const lx=x-i.x,lz=z-i.z,h=surf(i,lx,lz);return h<-1?-9:h*(1+i.sq)+i.off+i.bob+lx*sin(i.rz)-lz*sin(i.rx)}
function press(i,k){if(!i.tower)i.sqv-=i.pr.soft*k}
// her adanın önünde en az bir ada olsun (çıkmaz yok)
const pathC={};function pathAt(k){if(k<=0)return k&1;if(pathC[k]===undefined){const R=seeded(k*977+13),p=pathAt(k-1);let d=R()<.5?-1:1;if(abs(p+d)>3)d=-d;pathC[k]=p+d}return pathC[k]}
const exC={},rand01=(c,k)=>seeded(c*7349+k*9151+4)();
function natural(c,k){return(c==0&&k==0)||pathAt(k)==c||rand01(c,k)<=.4}
function exists(c,k){if((c+k)&1||abs(c)>60||abs(k)>200)return false;const key=c+','+k;if(key in exC)return exC[key];let v=natural(c,k);
 if(!v&&k>0)for(const p of[c-1,c+1]){if(exists(p,k-1)&&!natural(p-1,k)&&!natural(p+1,k)&&p+(rand01(p,k-1+500)<.5?-1:1)==c){v=true;break}}
 return exC[key]=v}
function cell(c,k){const key=c+','+k;if(isles.has(key)||(c+k)&1)return;if(!exists(c,k))return;
 const R=seeded(c*7349+k*9151+4+wn*101),start=c==0&&k==0;R();const x=c*COL+(R()-.5)*.25,z=-k*ROW+(R()-.5)*.25;
 for(const t of isles.values())if((t.tower||t.road)&&hypot(x-t.x,z-t.z)<t.r+1.7)return;
 // kurallar: her ada türü aynı davranır; bazıları hiç batmaz (açık renk kenarlı)
 const w=WORLDS[wn],stable=start||R()<.3-wn*.045,r=start?1.45:[1,1.15,1.3][floor(R()*3)],slide=!start&&r<1.2&&rand01(c,k+900)<w.slide*1.5?.5:0;
 makeIsle(key,start?0:x,start?0:z,r,start?'waffle':w.set[floor(R()*w.set.length)],{stable,slide,egg:!start&&R()<(stable?.14:.34)})}
function drop(i){scene.remove(i.g);isles.delete(i.key)}
function stream(){const kp=round(-P.z/ROW),cp=round(P.x/COL);for(let k=kp-23;k<=kp+23;k++)for(let c=cp-11;c<=cp+11;c++)if(hypot((c-cp)*COL,(k-kp)*ROW)<31)cell(c,k);
 for(const i of isles.values())if(i!=tower&&i.road!=tower&&i!=P.on&&i!=P.to&&!(i.x==spawn.x&&i.z==spawn.z)&&hypot(i.x-P.x,i.z-P.z)>40)drop(i)}
// batma döngüsü: yukarıda -> titre (uyarı) -> bat -> altta -> çık
const WARN=1.1,SINK=.6,UNDER=1.4,RISE=.6;
function cycle(i,t){if(i.stable)return[0,false];const T=i.up+WARN+SINK+UNDER+RISE,u=(t+i.phase)%T;
 if(u<i.up)return[0,false];let v=u-i.up;if(v<WARN)return[-.06*v/WARN,true];v-=WARN;if(v<SINK)return[-.06-1.9*(v/SINK)**2,true];v-=SINK;if(v<UNDER)return[-1.96,false];v-=UNDER;const q=v/RISE;return[-1.96*(1-q*q*(3-2*q)),false]}

// ---------- göstergeler: köpük ışığı, süre halkası, atlama yayı ----------
const TONE={go:'#ffffff',soon:'#ffb21f',bad:'#ff2748'};
const foamGeo=new THREE.PlaneGeometry(1,1).rotateX(-PI/2);
const foamTex=canvasTex(256,256,g=>{const q=g.createRadialGradient(128,128,70,128,128,127);q.addColorStop(0,'#fff0');q.addColorStop(.28,'#ffffffd0');q.addColorStop(.5,'#ffffff50');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,256,256);
 const R=seeded(21);g.fillStyle='#fffffff0';for(let i=0;i<46;i++){const a=R()*7,d=88+R()*24;g.beginPath();g.arc(128+cos(a)*d,128+sin(a)*d,1.5+R()**2*6,0,7);g.fill()}});
const foams=new THREE.InstancedMesh(foamGeo,new THREE.MeshBasicMaterial({map:foamTex,transparent:true,opacity:.72,depthWrite:false}),130);foams.frustumCulled=false;foams.setColorAt(0,C1);scene.add(foams);const FC=new THREE.Color('#fff6e6'),FR=new THREE.Color('#ff2b4a');
// kalan süre: dolum halkası (parça parça şeker şeridi)
function timerRing(alpha){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{frac:{value:1},col:{value:new THREE.Color()},t:{value:0},al:{value:alpha}},
 vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float frac,t,al;uniform vec3 col;varying vec2 p;
 void main(){float r=length(p);if(r<.72||r>1.)discard;float a=fract(atan(p.x,p.y)/6.28318+1.);
 float body=smoothstep(.78,.81,r)*smoothstep(.95,.92,r);float edge=smoothstep(.72,.78,r)*smoothstep(1.,.95,r);
 float seg=smoothstep(.04,.1,fract(a*16.-t*.35))*smoothstep(.96,.9,fract(a*16.-t*.35));float on=step(a,frac);
 vec3 c=mix(vec3(.16,.04,.02),col,body*seg*on);float al2=edge*.4+body*seg*(on*.6+.1);gl_FragColor=vec4(c,al2*al);}`});
 const q=new THREE.Mesh(foamGeo,m);q.renderOrder=3;q.visible=false;scene.add(q);return q}
const aimRing=timerRing(1),hereRing=timerRing(.75);
const arrowTex=c=>canvasTex(128,128,(g)=>{g.lineJoin=g.lineCap='round';g.beginPath();g.moveTo(22,40);g.lineTo(64,92);g.lineTo(106,40);g.strokeStyle='#5b1a6e';g.lineWidth=34;g.stroke();g.strokeStyle=c;g.lineWidth=18;g.stroke()});
const ARROW={go:arrowTex(TONE.go),soon:arrowTex(TONE.soon),bad:arrowTex(TONE.bad)};
const arrow=new THREE.Sprite(new THREE.SpriteMaterial({map:ARROW.go,transparent:true,depthTest:false}));arrow.scale.set(.75,.75,1);arrow.renderOrder=5;scene.add(arrow);
const dots=new THREE.InstancedMesh(new THREE.SphereGeometry(.075,10,8),new THREE.MeshBasicMaterial({fog:false}),12);dots.frustumCulled=false;dots.setColorAt(0,C1);scene.add(dots);
// adanın batmasına kalan süre (sn), toplam görünme süresine oranı ve rengi
function timeLeft(i){let s=99,all=1;if(!i.stable){const T2=i.up+WARN+SINK+UNDER+RISE,u=(T-t0+i.phase)%T2;s=max(0,i.up+WARN-u);all=i.up+WARN}
 if(i==P.on&&!i.tower){const L=LINGER+1.1,h=max(0,L-i.stand);if(h<s){s=h;all=L}}
 return{s,f:min(1,s/all),tone:s>2.1?'go':s>1.1?'soon':'bad'}}
function setRing(q,i,k){const l=timeLeft(i),d=i.r*2*k;q.visible=true;q.position.set(i.x,max(.14,BASE+i.off+i.bob-.02),i.z);q.scale.set(d,1,d);const u=q.material.uniforms;u.frac.value=l.tone=='bad'?max(l.f,.08):l.f;u.col.value.set(TONE[l.tone]);u.t.value=T;return l}
// kulede: geldiğin yöndeki kıyıya inersin
const rimAt=(t,x,z)=>{const d=hypot(x-t.x,z-t.z)||1;return[t.x+(x-t.x)/d*2.15,t.z+(z-t.z)/d*2.15]};
const landAt=t=>t.tower?rimAt(t,P.x,P.z):t.type=='donut'?[t.x,t.z+t.r*.52]:[t.x,t.z];
function bend(x0,z0,x1,z1){const c=P.on;if(!c||!c.tower)return null;const dx=x1-x0,dz=z1-z0,L=dx*dx+dz*dz||1,u=clamp(((c.x-x0)*dx+(c.z-z0)*dz)/L,0,1),px=x0+dx*u-c.x,pz=z0+dz*u-c.z,d=hypot(px,pz);if(d>=1.75||u<=0)return null;
 const l=sqrt(L),s=(px*-dz+pz*dx)>=0?1:-1,k=(1.85-d)/max(.4,sin(u*PI))*s;return[-dz/l*k,dx/l*k]}
function guides(){const live=mode=='play'&&!trans&&!P.air&&!P.dead,t=live?aimed():null;
 hereRing.visible=false;if(live&&P.on&&!P.on.tower&&(!P.on.stable||P.on.stand>1.5))setRing(hereRing,P.on,1.3);
 aimRing.visible=arrow.visible=dots.visible=!!t;if(!t)return;
 const l=setRing(aimRing,t,1.32),top=BASE+max(t.off,-.3)+.05,[tx,tz]=landAt(t),far=boing(P.on)&&hypot(tx-P.x,tz-P.z)>5&&!t.tower;
 arrow.material.map=ARROW[l.tone];arrow.position.set(t.x,(t.tower?2.2:top+1.25)+abs(sin(T*5))*.28,t.z);
 const bd=bend(P.x,P.z,tx,tz)||[0,0];for(let d=0;d<12;d++){const u=.12+.88*(d+(T*2.2)%1)/12,s=(.5+u*.8)*sin(min(1,u*1.15)*PI*.9);dots.setMatrixAt(d,M4.compose(v1.set(lerp(P.x,tx,u)+bd[0]*sin(u*PI),lerp(P.y+.25,top+.15,u)+sin(u*PI)*(far?3:1.5),lerp(P.z,tz,u)+bd[1]*sin(u*PI)),Q0,v2.setScalar(max(.01,s))));dots.setColorAt(d,C1.set(far?'#ffe14a':TONE[l.tone]))}
 dots.instanceMatrix.needsUpdate=dots.instanceColor.needsUpdate=true}
// ---------- harita ----------
const mm=$('map'),mx=mm.getContext('2d');let mapFull=false,mapN=0;
function mapOpen(v){mapFull=v;mm.classList.toggle('full',v);mm.width=v?720:240;mm.height=v?870:290}
mm.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(mode=='play'&&!trans)mapOpen(!mapFull)};
// sabit harita: kule üstte, yola çıktığın yer altta; karakter haritanın üzerinde ilerler
let leg={x:0,z:0};
function mapFrame(){const dx=tower.x-leg.x,dz=tower.z-leg.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,cx=leg.x+dx/2,cz=leg.z+dz/2;
 // çok uzaklaşırsan harita sen içeride kalacak kadar küçülür
 return{L,ux,uz,cx,cz,half:max(L*.66,hypot(P.x-cx,P.z-cz)+4)}}
function minimap(){if(!P||!tower)return;const W=mm.width,c=W/2,R=c-6,k=W/240,F=mapFrame(),S=R/F.half,d=hypot(tower.x-P.x,tower.z-P.z);mx.clearRect(0,0,W,mm.height);
 const at=(x,z)=>{const a=x-F.cx,b=z-F.cz;return[c+(-F.uz*a+F.ux*b)*S,c-(F.ux*a+F.uz*b)*S]};
 const text=(s,x,y,size,col='#fff')=>{mx.font=`800 ${size}px B,sans-serif`;mx.textAlign='center';mx.lineWidth=size*.28;mx.lineJoin='round';mx.strokeStyle='#5b1a6e';mx.strokeText(s,x,y);mx.fillStyle=col;mx.fillText(s,x,y)};
 mx.save();mx.beginPath();mx.arc(c,c,R,0,7);mx.fillStyle=mapFull?'#3a1407e8':'#3a1407b0';mx.fill();mx.clip();
 for(const i of isles.values()){if(i==tower)continue;const[x,y]=at(i.x,i.z),l=timeLeft(i);mx.fillStyle=i.tower?'#c9a0d8':l.s<1.1?'#ff4a6299':'#fff2dc80';mx.beginPath();mx.arc(x,y,max(1.5*k,i.r*S*.7),0,7);mx.fill();if(i.egg){mx.fillStyle='#ffd21f';mx.beginPath();mx.arc(x,y,max(2.5*k,S*.55),0,7);mx.fill()}}
 // kule çevresinde 10 m'lik halkalar
 const[tx,ty]=at(tower.x,tower.z);mx.strokeStyle='#ff9ed066';mx.lineWidth=1.5*k;for(let r=10;r<F.L*1.6;r+=10){mx.beginPath();mx.arc(tx,ty,r*S,0,7);mx.stroke();if(mapFull)text(`${r} m`,tx,ty+r*S+8,18,'#ffd0e8')}
 mx.restore();
 mx.lineWidth=5*(mapFull?1.5:1);mx.strokeStyle='#ffffffd0';mx.beginPath();mx.arc(c,c,R,0,7);mx.stroke();
 const[sx,sy]=at(leg.x,leg.z),[px,py]=at(P.x,P.z);
 mx.fillStyle='#fff';mx.beginPath();mx.arc(sx,sy,4*k,0,7);mx.fill();if(mapFull)text('START',sx,sy+36,22,'#ffe9c0');
 mx.strokeStyle='#7be0ff';mx.lineWidth=3*k;mx.setLineDash([6*k,6*k]);mx.lineDashOffset=-T*22;mx.beginPath();mx.moveTo(px,py);mx.lineTo(tx,ty);mx.stroke();mx.setLineDash([]);
 const pulse=(1+.1*sin(performance.now()/160))*(mapFull?2:1.05);mx.save();mx.translate(tx,ty);mx.scale(pulse,pulse);mx.fillStyle='#e31e7a';mx.strokeStyle='#fff';mx.lineWidth=3;mx.beginPath();mx.arc(0,0,15,0,7);mx.fill();mx.stroke();
 mx.fillStyle='#fff';mx.fillRect(-5,-3,10,11);mx.beginPath();mx.moveTo(-8,-2);mx.lineTo(0,-11);mx.lineTo(8,-2);mx.fill();mx.restore();
 // ben: ok, baktığım yönü gösterir
 mx.save();mx.translate(px,py);mx.scale(mapFull?2:1.1,mapFull?2:1.1);mx.rotate(atan2(-F.uz*P.fx+F.ux*P.fz,F.ux*P.fx+F.uz*P.fz));mx.fillStyle='#37e0c4';mx.strokeStyle='#fff';mx.lineWidth=3;mx.beginPath();mx.moveTo(0,-13);mx.lineTo(10,10);mx.lineTo(0,5);mx.lineTo(-10,10);mx.closePath();mx.stroke();mx.fill();mx.restore();
 // yakınlık çubuğu: dolunca kuledesin
 const near=d<12,p=clamp(1-(d-2)/(F.L-2),0,1),bx=14*k,bw=W-28*k,by=W+4*k,bh=13*k;
 const bar=(w,f)=>{mx.fillStyle=f;mx.beginPath();mx.roundRect(bx,by,w,bh,bh/2);mx.fill()};
 bar(bw,'#3a1407c0');if(p>.02)bar(max(bh,bw*p),near?'#5fe08a':'#ff5fa8');mx.strokeStyle='#fff';mx.lineWidth=2*k;mx.beginPath();mx.roundRect(bx,by,bw,bh,bh/2);mx.stroke();
 text((d<3?'You are at the tower':near?`Almost there! ${round(d)} m`:`Tower ${round(d)} m`)+(mapFull?' · tap to close':''),c,by+bh+22*k,(mapFull?14:19)*k,near?'#9dffb0':'#fff');
 }


// ---------- kule: dolan kasası, kremalı katları ----------
let tower=null;const flagGeo=new THREE.PlaneGeometry(.95,.5,10,1).translate(.475,0,0),flag=new THREE.Mesh(flagGeo,new THREE.MeshStandardMaterial({color:'#ffd23f',side:THREE.DoubleSide,roughness:.6}));
const vault=SOCK.map(([x,z])=>{const e=makeEgg();e.position.set(x,BASE+.62,z);return e});
function makeTower(x,z,yaw){const t=makeIsle('tower'+round(x)+','+round(z),x,z,PLAZA,'plaza',{stable:true,tower:true,extra:castle,yaw});t.model.add(flag);if(!vault[0].parent)t.model.add(...vault);flag.position.set(0,7.05,0);const b=new THREE.Mesh(beamGeo,towerBeam);b.scale.set(1.5,26,1.5);b.position.set(0,1,0);t.model.add(b);showVault();return t}
function showVault(){vault.forEach((e,k)=>e.visible=k<bank)}
function newTower(a){leg={x:P.x,z:P.z};a??=camYaw;const x=P.x-sin(a)*34,z=P.z-cos(a)*34;for(const i of[...isles.values()])if(hypot(i.x-x,i.z-z)<4.7&&i!=P.on)drop(i);if(tower&&tower!=P.on)drop(tower);tower=makeTower(x,z,atan2(P.x-x,P.z-z));stream();connect()}
// kuleye giden yol hiç kopmasın: ulaşılamıyorsa en dar boşluğa ada koy
function connect(){for(let n=0;n<12;n++){const all=[...isles.values()],seen=new Set([P.on]),q=[P.on];while(q.length){const c=q.shift();for(const i of all)if(!seen.has(i)){const d=hypot(c.x-i.x,c.z-i.z);if(d>=2.2&&d<=(i==tower||c.tower?7.2:4.6)){seen.add(i);q.push(i)}}}
 if(seen.has(tower))return;let best=null,bd=1e9;for(const a of seen)for(const b of all)if(!seen.has(b)){const d=hypot(a.x-b.x,a.z-b.z),k=d+(hypot(b.x-tower.x,b.z-tower.z)-hypot(a.x-tower.x,a.z-tower.z))*.6;if(d>2.2&&k<bd){bd=k;best=[a,b,d]}}
 if(!best)return;const[a,b,d]=best,u=min(.5,3.7/d),x=lerp(a.x,b.x,d<7.4?.5:u),z=lerp(a.z,b.z,d<7.4?.5:u),w=WORLDS[wn];makeIsle('yol'+round(x*10)+','+round(z*10),x,z,1,w.set[abs(round(x*3+z*5))%w.set.length],{stable:true}).road=tower}}

// ---------- karakter ----------
const RUN=UI.RUN,cv=document.createElement('canvas');cv.width=384;cv.height=440;const cx=cv.getContext('2d'),ctex=new THREE.CanvasTexture(cv);ctex.colorSpace=THREE.SRGBColorSpace;ctex.generateMipmaps=false;ctex.minFilter=THREE.LinearFilter;
const H=1.6,hero=new THREE.Sprite(new THREE.SpriteMaterial({map:ctex,transparent:true,alphaTest:.2,fog:false}));hero.center.set(.5,8/440);scene.add(hero);
const UP=new THREE.Vector3(0,1,0),nrm=new THREE.Vector3();
const shadow=new THREE.Mesh(foamGeo,new THREE.MeshBasicMaterial({map:canvasTex(64,64,g=>{const q=g.createRadialGradient(32,32,4,32,32,31);q.addColorStop(0,'#200818c0');q.addColorStop(.6,'#20081870');q.addColorStop(1,'#20081800');g.fillStyle=q;g.fillRect(0,0,64,64)}),transparent:true,depthWrite:false}));shadow.renderOrder=2;scene.add(shadow);
let lastKey='';
function frame(){const who=UI.who(),moving=hypot(J.x,J.y)>.25,c=RUN[who],f=P.air?5:moving?floor(P.walk%1*19):3,sheet=UI.sheet(),sx=(f%10)*c[0],sy=floor(f/10)*c[1],sw=c[0],sh=c[1],dh=404,dw=dh*sw/sh,dy=436-dh;
 const key=[who,f,UI.ver].join();if(key==lastKey||!sheet||sheet.complete===false)return;lastKey=key;
 cx.clearRect(0,0,384,440);cx.drawImage(sheet,sx+1,sy+1,sw-2,sh-2,192-dw/2,dy,dw,dh);UI.hatOn(cx,cv,who+f,dh);ctex.needsUpdate=true}

// ---------- mağazadan gelen görünüm: zıplama izi ve yoldaş ----------
const bits=[],trailTex={};let bitN=0,bitT=0;
const texOf=(k,n)=>trailTex[k+n]||(trailTex[k+n]=(()=>{const c=document.createElement('canvas');c.width=c.height=64;UI.bit(c.getContext('2d'),k,32,32,27,n);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})());
for(let k=0;k<36;k++){const q=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));q.visible=false;q.userData.l=0;scene.add(q);bits.push(q)}
const petC=document.createElement('canvas');petC.width=256;petC.height=256;const petG=petC.getContext('2d'),petTex=new THREE.CanvasTexture(petC);petTex.colorSpace=THREE.SRGBColorSpace;
const pet=new THREE.Sprite(new THREE.SpriteMaterial({map:petTex,transparent:true,alphaTest:.2}));pet.scale.set(1.15,1.15,1);pet.visible=false;scene.add(pet);let petKey='',looksT=0;
function looks(){const now=performance.now()/1000,dt=min(.05,now-looksT);looksT=now;const k=UI.eq.trail;
 if(k&&P.air&&!P.dead&&(bitT-=dt)<=0){bitT=.045;const q=bits[bitN++%bits.length];q.material.map=texOf(k,bitN%6);q.material.needsUpdate=true;q.position.set(P.x+rnd(-.2,.2),P.y+rnd(.2,.8),P.z+rnd(-.2,.2));q.userData.l=.7;q.visible=true}
 for(const q of bits)if(q.visible){const l=q.userData.l-=dt;if(l<=0){q.visible=false;continue}q.position.y-=dt*.35;q.scale.setScalar(.12+.26*l);q.material.opacity=min(1,l*2)}
 const p=UI.eq.pet;pet.visible=!!p&&!P.dead;if(!pet.visible)return;const fr=floor(now*16)%12,img=UI.petFrame(p,fr);if(!img)return;
 if(petKey!=p+fr){petKey=p+fr;const s=min(256/img.width,256/img.height);petG.clearRect(0,0,256,256);petG.drawImage(img,128-img.width*s/2,128-img.height*s/2,img.width*s,img.height*s);petTex.needsUpdate=true}
 const tx=P.x+cos(camYaw)*.95,tz=P.z-sin(camYaw)*.95,ty=P.y+1.5+sin(now*3)*.12;
 if(hypot(pet.position.x-tx,pet.position.z-tz)>6)pet.position.set(tx,ty,tz);else{const a=1-Math.pow(.02,dt);pet.position.x+=(tx-pet.position.x)*a;pet.position.y+=(ty-pet.position.y)*a;pet.position.z+=(tz-pet.position.z)*a}}

// ---------- taşınan yumurtalar: arkandan dizilip gelirler ----------
const trail=[],chain=Array.from({length:8},()=>{const e=makeEgg();e.scale.setScalar(.58);e.visible=false;scene.add(e);return e});
function tickChain(dt){const l=trail[0];if(!l||hypot(P.x-l.x,P.z-l.z)>.06||abs(P.y-l.y)>.05)trail.unshift({x:P.x,y:P.y,z:P.z});if(trail.length>140)trail.length=140;
 chain.forEach((e,k)=>{const on=!P.dead&&k<P.eggs;if(!on){e.visible=false;return}
  const q=trail[min(trail.length-1,7+k*6)],s=((k%2)*2-1)*.3,tx=q.x+cos(camYaw)*s+sin(camYaw)*(.28+k*.2),tz=q.z-sin(camYaw)*s+cos(camYaw)*(.28+k*.2),ty=q.y+.34+abs(sin(T*5+k))*.13;
  if(!e.visible){e.visible=true;e.position.set(P.x,P.y+1.2,P.z)}const a=damp(9,dt);e.position.x+=(tx-e.position.x)*a;e.position.y+=(ty-e.position.y)*a;e.position.z+=(tz-e.position.z)*a;e.rotation.y=T*2+k})}

// ---------- 5. dünya: yumurta hırsızı kuş. Aynı adada fazla beklersen dalar, taşıdığın bir yumurtayı yakındaki adaya bırakır ----------
const birdTex=new THREE.TextureLoader().load('a/ptero0.webp');birdTex.colorSpace=THREE.SRGBColorSpace;const bird=new THREE.Sprite(new THREE.SpriteMaterial({map:birdTex,transparent:true,alphaTest:.15,fog:false}));bird.scale.set(2.5,2.25,1);bird.visible=false;scene.add(bird);
const birdShadow=new THREE.Mesh(foamGeo,shadow.material);birdShadow.visible=false;scene.add(birdShadow);const loot=makeEgg();loot.visible=false;scene.add(loot);
const DIVE=1.15;let thief=null;
function thiefOff(){thief=null;bird.visible=birdShadow.visible=loot.visible=false}
function tickThief(dt){if(!WORLDS[wn].thief){if(thief)thiefOff();return}
 const h=thief||(thief={s:'fly',t:0,a:0,rest:4,x:P.x+9,y:6,z:P.z-9,px:0,pz:0});h.t+=dt;h.a+=dt*.9;h.rest-=dt;let tx,ty,tz,sp=3.2;
 if(h.s=='fly'){tx=P.x-sin(camYaw)*2.6+cos(h.a)*3.6;tz=P.z-cos(camYaw)*2.6+sin(h.a)*3.2;ty=4.6+sin(h.a*2.3)*.4;
  if(P.eggs>0&&h.rest<0&&P.on&&!P.on.tower&&P.on.stand>.9){h.s='dive';h.t=0;h.on=P.on;SFX.screech();say('The bird! Jump away!',1.1)}}
 else if(h.s=='dive'){const u=min(1,h.t/DIVE);tx=P.x-sin(camYaw)*.5;tz=P.z-cos(camYaw)*.5;ty=lerp(4.4,1.9,u*u)+P.y;sp=5;
  if(P.on!=h.on||P.dead||!P.eggs){h.s='fly';h.rest=3.5;if(!P.dead)SFX.whoosh()}
  else if(u>=1){const c=[...isles.values()].filter(i=>!i.egg&&!i.tower&&i!=P.on&&i.off>-.5&&hypot(i.x-P.x,i.z-P.z)>3&&hypot(i.x-P.x,i.z-P.z)<9.5).sort((a,b)=>offAngle(a)-offAngle(b));
   if(c.length){h.to=c[floor(Math.random()*min(4,c.length))];P.eggs--;h.s='carry';h.t=0;loot.visible=true;burst(8,P.x,P.y+1.1,P.z,.2,['#ffe14a','#fff'],{s:.05});SFX.pop();SFX.vox('o',{gp:0});say('It took an egg! Get it back',1.8);hud()}else h.s='fly'}}
 else{tx=h.to.x;tz=h.to.z;ty=2.6;sp=3.4;if(hypot(h.x-tx,h.z-tz)<.5||h.t>3){loot.visible=false;h.s='fly';h.rest=7;if(isles.get(h.to.key)==h.to&&putEgg(h.to)){press(h.to,5);burst(12,h.to.x,1.1,h.to.z,.1,['#ffe14a','#fff6c0'],{s:.05});SFX.pop()}else P.eggs++,hud()}}
 const k=damp(sp,dt),ox=h.x,oz=h.z;h.x+=(tx-h.x)*k;h.y+=(ty-h.y)*k;h.z+=(tz-h.z)*k;const side=(h.x-ox)*cos(camYaw)-(h.z-oz)*sin(camYaw);if(abs(side)>dt*.5)h.f=side>0?1:-1;const f=h.f||1,fr=floor(T*(h.s=='dive'?24:16))%12;
 bird.visible=birdShadow.visible=true;bird.position.set(h.x,h.y,h.z);birdTex.repeat.set(f/4,1/3);birdTex.offset.set((fr%4+(f<0?1:0))/4,1-(floor(fr/4)+1)/3);birdShadow.position.set(h.x,.16,h.z);birdShadow.scale.set(1.8,1,1.1);loot.position.set(h.x,h.y-.75,h.z)}

// ---------- oyun ----------
const GOAL=5;let LINGER=3.6,trans=null,paused=false,P,mode='start',T=0,camYaw=0,yawT=0,sayT=0,turned=false,bank=0,falls=0,spawn={x:0,z:0},J={x:0,y:0},keys={},camP=new THREE.Vector3(),camY=0,shake=0,t0=0,ventT=2;
const say=(s,d=1.6)=>{$('say').textContent=s;sayT=d};
const world=(x,y)=>[x*cos(camYaw)-y*sin(camYaw),-x*sin(camYaw)-y*cos(camYaw)];
function hud(){$('wname').textContent=`${wn+1}. ${WORLDS[wn].name}`;[...$('slots').children].forEach((e,k)=>e.className=k<bank?'full':k<bank+P.eggs?'carry':'');showVault()}
function fresh(x,z,on){return{sq:0,hop:0,x,y:BASE,z,fx:0,fz:-1,air:false,on,to:null,walk:0,eggs:0,dead:0,vx:0,vy:0,vz:0,at:0,dur:1,y0:0,x0:0,z0:0}}
function enter(n){thiefOff();setWorld(n);U.uDark.value=WORLDS[n].dark||0;LINGER=3.6-n*.3;for(const i of[...isles.values()])drop(i);tower=null;bank=0;spawn={x:0,z:0};camYaw=yawT=0;trail.length=0;lockT=null;P=fresh(0,0,null);stream();P.on=isles.get('0,0');P.on.stable=true;P.y=ground(P.on,0,0);newTower(0);stream();camP.set(0,0,0);camY=0;hud()}
function reset(){setFalls(null);hills.position.y=0;$('hud').classList.remove('ride');mapOpen(false);letGo();paused=false;trans=null;$('fall').style.opacity=0;falls=0;t0=T;enter(0)}
function foothold(i,x,z){const c=ground(i,x,z);let hi=c,sum=c,n=1;for(let a=0;a<6;a++){const h=ground(i,x+cos(a*1.047)*.11,z+sin(a*1.047)*.11);if(h>-1){sum+=h;n++;hi=max(hi,h)}}return(hi+sum/n)/2}
function die(){if(P.dead)return;UI.task('splash');P.dead=1.5;P.air=false;P.on=P.to=null;splash(P.x,P.z);shake=.5;falls++;SFX.splash();SFX.vox('o',{gp:0});say(P.eggs?`Splash! ${P.eggs} egg${P.eggs>1?'s':''} lost`:'Splash!');P.eggs=0;hud()}
function respawn(){P.x=spawn.x;P.z=spawn.z;stream();const s=isleAt(spawn.x,spawn.z)||makeIsle('safe'+round(spawn.z),spawn.x,spawn.z,1.45,'waffle',{stable:true});
 s.stable=true;s.stand=0;s.off=0;P=fresh(s.x,s.z,s);let to=tower;if(s.tower){ // kulede doğunca en yakın yumurtaya dönük başla
  let b=99;to={x:s.x,z:s.z-9};for(const i of isles.values())if(i.egg){const d=hypot(i.x-s.x,i.z-s.z);if(d<b){b=d;to=i}}[P.x,P.z]=rimAt(s,to.x,to.z)}else [P.x,P.z]=landAt(s);
 P.y=ground(s,P.x,P.z);trail.length=0;camYaw=yawT=to?atan2(s.x-to.x,s.z-to.z):0;camP.set(P.x,0,P.z);burst(14,P.x,P.y+.2,P.z,.3,['#fff','#ffd6ee'],{s:.06});hud()}
function isleAt(x,z,slack=1.06){let best=null,bd=1e9;for(const i of isles.values()){const d=hypot(x-i.x,z-i.z);if(d<i.r*slack&&d<bd){bd=d;best=i}}return best}
// hedef: yalnız baktığın yöndeki ada; seçilen hedef, belirgin şekilde başkasına dönene kadar değişmez
let lockT=null;
const reachable=i=>{const d=hypot(i.x-P.on.x,i.z-P.on.z);return i!=P.on&&d>=2.2&&d<=(i.tower||P.on.tower?7.4:boing(P.on)?SUPER:REACH)&&isles.get(i.key)==i||i==tower&&i!=P.on&&d>=2.2&&d<=7.4};
// bakış yönüne göre açı: + sol, - sağ. Kulede şatonun değil, durduğun yerin açısı geçerli
const side=i=>{const o=P.on.tower?P:P.on;return angle(atan2(-(i.x-o.x),-(i.z-o.z))-yawT)},offAngle=i=>abs(side(i));
function aimed(){if(!P.on)return lockT=null;let best=null,bs=1e9;const CONE=40*PI/180;
 for(const i of isles.values()){if(!reachable(i))continue;const a=offAngle(i);if(a>CONE)continue;const dd=hypot(i.x-P.on.x,i.z-P.on.z),sc=a+(boing(P.on)?-min(dd,7.8)*.09:dd*.02)-(i.tower?.15:0)+(i.off<-.5?.3:0);if(sc<bs){bs=sc;best=i}}
 if(lockT&&lockT!=best&&isles.get(lockT.key)==lockT&&reachable(lockT)&&offAngle(lockT)<CONE+.12&&(!best||offAngle(lockT)<offAngle(best)+.2))best=lockT;
 return lockT=best}
// ekranda dokunulan ada
const tapV=new THREE.Vector3();
function tapped(px,py){if(!P||!P.on||P.air||P.dead||mode!='play')return null;let best=null,bs=1e9;
 for(const i of isles.values()){if(!reachable(i))continue;tapV.set(i.x,BASE+max(i.off,-.3)+.25,i.z).project(cam);if(tapV.z>1)continue;const x=(tapV.x+1)/2*innerWidth,y=(1-tapV.y)/2*innerHeight;
  tapV.set(i.x,BASE,i.z).applyMatrix4(cam.matrixWorldInverse);const rad=i.r/max(1,-tapV.z)*innerHeight/(2*Math.tan(cam.fov*PI/360)),d=hypot(px-x,py-y)/max(34,rad*1.25);if(d<1&&d<bs){bs=d;best=i}}return best}
function jump(pick){if(mode!='play'||paused||trans||P.air||P.dead)return;const t=pick||aimed();
 P.to=t;if(t){t.sure=timeLeft(t).tone=='go'&&t.off>-.3?1:0;const[a,b]=landAt(t);P.fx=a-P.x;P.fz=b-P.z}else{P.fx=-sin(camYaw)*JUMP;P.fz=-cos(camYaw)*JUMP}
 const d=hypot(P.fx,P.fz)||1;P.gx=P.x+P.fx;P.gz=P.z+P.fz;P.fx/=d;P.fz/=d;const far=boing(P.on)&&d>5&&!(t&&t.tower);P.bend=bend(P.x,P.z,P.gx,P.gz);P.dur=far?1.15:P.on.tower?clamp(.82*d/5,.82,1.2):.82;P.high=far?3.4:P.dur>.9?2.2:1.7;if(boing(P.on))SFX.boing();if(far)SFX.boost();P.vx=P.vz=0;P.air=true;P.at=0;P.x0=P.x;P.z0=P.z;P.y0=P.y;press(P.on,-4);burst(5,P.x,P.y,P.z,.12,'#fff3dc',{s:.04,up:1.2});P.on=null;
 yawT+=angle(atan2(-P.fx,-P.fz)-yawT);SFX.jump();UI.task('jump');if(pick)UI.task('air');SFX.vox('j',{p:.55,gp:1.6})}
function land(){const i=P.to||isleAt(P.x,P.z,1.12);P.to=null;P.air=false;if(!i||!i.sure&&ground(i,P.x,P.z)<.04)return die();
 P.on=i;i.sure=0;if(i.tower)i.turn=atan2(P.x-i.x,P.z-i.z); // şato kapısını sana döner
 const d=hypot(P.x-i.x,P.z-i.z);if(d>i.r*.92){P.x=i.x+(P.x-i.x)/d*i.r*.92;P.z=i.z+(P.z-i.z)/d*i.r*.92}
 P.y=ground(i,P.x,P.z);P.vy=0;P.sq=-.16;press(i,boing(i)?12:7);if(boing(i))SFX.boing();shake=max(shake,.05);burst(10,P.x,P.y+.03,P.z,.2,'#fff3dc',{s:.045,v:1.4,up:1.5,l:.4});SFX.land();
 for(let a=0;a<8;a++)emit(i.x+cos(a*.785)*i.r*1.05,.1,i.z+sin(a*.785)*i.r*1.05,cos(a*.785)*.7,1.5,sin(a*.785)*.7,.5,.07,splashCol)}

function update(dt){if(paused||mapFull&&mode=='play')return;T+=dt;tickWorld(T);tickParts(dt);tickEmbers(dt);if(mode!='play'){if(mode=='start')yawT=camYaw+=dt*.05;tickIsles(dt);return}
 if(trans){waterfall(dt);if(trans){tickIsles(dt);tickChain(dt);P.sq*=Math.pow(.0004,dt);if(sayT>0&&(sayT-=dt)<=0)$('say').textContent='';return}}
 J.x=clamp((keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+stick.x,-1,1);J.y=clamp((keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+stick.y,-1,1);
 // sağ/sol döndürür, yukarı yürütür, aşağı geri döndürür
 if(!P.dead&&!P.air){const X=J.y>.3&&abs(J.x)<J.y*.38?0:J.x,q=clamp((abs(X)-.14)/.86,0,1)*Math.sign(X),back=J.y<-.72&&abs(J.x)<.5;
  if(!back){const near=lockT&&lockT!=P.on&&isles.get(lockT.key)==lockT?offAngle(lockT):9,grip=q?lerp(.5,1,clamp((near-.05)/.2,0,1)):1,want=q*(.9+1.4*q*q)*grip;turnV+=(want-turnV)*damp(want?16:30,dt);yawT-=turnV*dt;turned=false;
   if(!q&&!drag?.far&&P.on&&lockT&&lockT!=P.on&&offAngle(lockT)<.7)yawT+=side(lockT)*min(1,dt*6)}else if(!turned){yawT+=PI;turned=true;turnV=0}}
 const m=max(0,J.y);tickIsles(dt);
 if(P.dead){if((P.dead-=dt)<=0)respawn()}
 else if(P.air){P.at+=dt;const u=min(1,P.at/P.dur);if(!P.to&&hypot(J.x,J.y)>.25){const[a,b]=world(J.x,J.y);P.vx+=a*5*dt;P.vz+=b*5*dt;P.gx+=P.vx*dt;P.gz+=P.vz*dt}else if(P.to&&P.to.slide)[P.gx,P.gz]=landAt(P.to);P.x=lerp(P.x0,P.gx,u);P.z=lerp(P.z0,P.gz,u);if(P.bend){P.x+=P.bend[0]*sin(u*PI);P.z+=P.bend[1]*sin(u*PI)}
  const t=P.to||isleAt(P.x,P.z,1.12),gy=t?max(0,ground(t,P.x,P.z)):0;P.y=lerp(P.y0,gy,u)+sin(u*PI)*P.high;if(u>=1)land()}
 else{const i=P.on;
  if(m>.25){const[a,b]=world(0,1),ah=ground(i,P.x+a*.22,P.z+b*.22),rise=ah>-1?ah-ground(i,P.x,P.z):0,v=2.2*min(1,m)*clamp(1-max(0,rise)*1.6,.5,1.1);
   if(rise>.15&&P.hop<=0){P.hop=.24;press(i,1.2)}P.fx=a;P.fz=b;P.x+=a*v*dt;P.z+=b*v*dt;P.walk+=dt*1.3;
   const d=hypot(P.x-i.x,P.z-i.z),mx=i.r*.93;if(d>mx){P.x=i.x+(P.x-i.x)/d*mx;P.z=i.z+(P.z-i.z)/d*mx}
   if(i.tower){const e=hypot(P.x-i.x,P.z-i.z)||1;if(e<CORE){P.x=i.x+(P.x-i.x)/e*CORE;P.z=i.z+(P.z-i.z)/e*CORE}}}
  else{P.fx=-sin(camYaw);P.fz=-cos(camYaw)}
  const foot=foothold(i,P.x,P.z),gy=ground(i,P.x,P.z);
  if(foot>=P.y-.06){P.y+=(foot-P.y)*min(1,dt*(P.hop>0?16:22));P.vy=0}else{P.vy-=14*dt;P.y+=P.vy*dt;if(P.y<=foot){P.y=foot;if(P.vy<-1.6){P.sq=-.09;press(i,2.5)}P.vy=0}}
  P.hop-=dt;if(m>.25&&floor(P.walk*2.7)!=floor((P.walk-dt*1.3)*2.7))press(i,.5);
  if(gy<.04)die();
  else{if(i.egg&&hypot(P.x-i.x,P.z-i.z)<.75){i.top.remove(i.egg);i.egg=null;P.eggs++;burst(16,i.x,P.y+.5,i.z,.15,['#ffe14a','#fff6c0','#ffb21f'],{s:.06,up:3});SFX.pop(true);SFX.coin();say('+1 golden egg',1);UI.earn(2);UI.task('egg');hud()}
   if(i.tower&&!trans)deliver(i)}}
 P.sq*=Math.pow(.0004,dt);tickChain(dt);tickThief(dt);{const k=round(-P.z/ROW)*1000+round(P.x/COL);if(k!=lastCell){lastCell=k;stream()}}
 if((ventT-=dt)<0){ventT=rnd(2.5,5);const near=vents.map(v=>[v,abs(angle(atan2(-v[0],-v[2])-camYaw))]).filter(q=>q[1]<.5);if(near.length){const v=near[floor(Math.random()*near.length)][0];for(let k=0;k<16;k++)emit(camP.x+v[0],v[1],camP.z+v[2],rnd(-1.6,1.6),rnd(4,8),rnd(-1.6,1.6),rnd(1.2,2),rnd(.18,.4),splashCol,7);SFX.erupt(.35)}}
 if(!P.dead&&P.on&&!P.on.tower&&P.on.stand>LINGER&&sayT<=0)say('Jump! It is sinking!',.5);
 if(sayT>0&&(sayT-=dt)<=0)$('say').textContent=''}
// her dünyada tek kule var: 5 yumurta dolana kadar yerinde durur, parça parça da getirilebilir
function deliver(i){if(vault[0].parent!=i.model)i.model.add(...vault);spawn={x:i.x,z:i.z};const n=P.eggs;if(!n){if(sayT<=0)say('Bring golden eggs here!',1.5);return}
 bank+=n;P.eggs=0;UI.earn(10*n);UI.task('bank',n);SFX.win();SFX.party();for(const[a,b]of SOCK.slice(0,min(5,bank))){const x=i.x+a*i.cy+b*i.sy,z=i.z-a*i.sy+b*i.cy;burst(7,x,.9,z,.1,['#ffe14a','#ff8cc8','#7be0ff'],{s:.06,up:4})}
 hud();
 if(bank>=GOAL){UI.earn(50);UI.task('world');for(let k=0;k<50;k++)emit(i.x+rnd(-2,2),rnd(3,6),i.z+rnd(-2,2),rnd(-1,1),rnd(0,2),rnd(-1,1),rnd(1.5,2.6),rnd(.05,.1),['#ffe14a','#ff5fa8','#7be0ff','#8ff0a0','#fff'][k%5],3)
  if(wn<WORLDS.length-1)startFalls(i)
  else{mode='end';UI.show('end');$('etx').textContent=`${falls} splash${falls==1?'':'es'} · ${clock(T-t0)}`}}
 else{say(`${bank}/${GOAL} banked, +${10*n} coins. ${GOAL-bank} more to go!`,2.2)}}
const clock=s=>`${floor(s/60)}:${String(floor(s%60)).padStart(2,'0')}`;
function tickIsles(dt){let fn=0;const tt=T-t0;
 for(const i of isles.values()){let[off,warn]=cycle(i,tt);const held=P&&i==P.on&&!i.tower&&mode=='play';i.stand=held?i.stand+dt:max(0,i.stand-dt*1.6);
  if(i.stand>LINGER){warn=true;const q=max(0,i.stand-LINGER-1.1);off=min(off,-.05-1.9*min(1,q/.7)**2)}
  if(i.turn!=null){const a=angle(i.turn-i.yaw);i.yaw+=a*min(1,dt*4);i.cy=cos(i.yaw);i.sy=sin(i.yaw);i.model.rotation.y=i.yaw;if(abs(a)<.01)i.turn=null}
  i.off=off;if(i.slide&&!(trans&&!trans.swapped)){const nx=i.x0+sin(tt*.95+i.phase)*i.slide;if(P&&i==P.on&&mode=='play')P.x+=nx-i.x;i.x=nx;i.g.position.x=nx}
  if(WORLDS[wn].boing&&BOUNCY[i.type]&&!(P&&i==P.on))i.sqv+=sin(T*5+i.phase)*dt*9;
  // lav dalgasıyla birlikte yüzer ve eğilir
  const w=i.tower?0:1;i.bob=wave(i.x,i.z,T)*w*.8;const wx=.05*1.3*cos(i.x*1.3+T*1.6)*w,wz=.04*1.1*cos(i.z*1.1-T*2)*w;
  i.sqv+=(-i.sq*190-i.sqv*11)*dt;i.sq=clamp(i.sq+i.sqv*dt,-.24,.16);const on=P&&i==P.on&&!i.tower,k=on?(i.type=='beans'?.2:.1)/i.r:0;i.rz+=((on?-(P.x-i.x)*k:0)+wx-i.rz)*min(1,dt*6);i.rx+=((on?(P.z-i.z)*k:0)-wz-i.rx)*min(1,dt*6);
  i.top.scale.y=1+i.sq;i.top.rotation.x=i.rx;i.top.rotation.z=i.rz;i.top.position.y=off+i.bob;i.top.position.x=warn?sin(T*45)*.045:0;
  if(!i.tower&&!i.bent&&fn<130){const gone=off<-.5,red=warn||gone,p=i.r*3.1*(red?1+.07*sin(T*13):1+.03*sin(T*2+i.phase));foams.setMatrixAt(fn,M4.compose(v1.set(i.x,.12+i.bob*.5,i.z),Q0,v2.set(p,1,p)));foams.setColorAt(fn++,red?C1.copy(FR).multiplyScalar(sin(T*13)<-.5?.6:1):FC);if(U.uDark.value>0&&P){const l=max(.1,1-clamp((hypot(i.x-P.x,i.z-P.z)-3.6)/5,0,1));foams.getColorAt(fn-1,C1);foams.setColorAt(fn-1,C1.multiplyScalar(lerp(1,l,U.uDark.value)))}}
  if(i.egg){i.egg.position.y=i.eggY+sin(T*3+i.phase)*.07;i.egg.rotation.y=T*1.5}
  }
 foams.count=fn;foams.instanceMatrix.needsUpdate=foams.instanceColor.needsUpdate=true;
 {const p=flagGeo.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,sin(x*6-T*7)*.09*x)}p.needsUpdate=true}}
// ---------- dünyalar arası şelale: kenar ufukta belirir, yaklaşır, her şey dökülür, yeni dünyaya düşülür ----------
const NEAR=4.3,DROPT=2,ARRIVE=1.25; // kenarın gelişi, düşüş, iniş (sn)
function startFalls(i){letGo();mapOpen(false);$('hud').classList.add('ride');$('fall').style.setProperty('--c',WORLDS[wn+1].sky[2]);
 // akış kulenin yanından geçer: kamera o yöne döner, kule de kadrajda düşer
 const o=atan2(P.x-i.x,P.z-i.z),a=o+PI/2,b=o-PI/2,y=abs(angle(a-yawT))<abs(angle(b-yawT))?a:b;yawT=camYaw+angle(y-camYaw);
 trans={t:0,swapped:false,x:P.x,z:P.z,y:P.y,dx:-sin(y),dz:-cos(y),lip:70,flow:0,k:0,home:i,tau:0,said:0,px:0,py:0,cam:0};say('Vault full!',1.1);SFX.party()}
function waterfall(dt){const r=trans,t=r.t+=dt,f=$('fall');
 if(!r.swapped){const u=clamp((t-.5)/(NEAR-.5),0,1);r.k=clamp((t-.3)/1,0,1);r.lip=lerp(62,-.4,u**1.55);r.flow+=dt*lerp(.4,15,u);
  if(!r.said&&t>1.2){r.said=1;say('Waterfall ahead! Hold on!',2.2);SFX.wash()}if(r.said==1&&t>NEAR-.5){r.said=2;SFX.vox('o',{gp:0});SFX.whoosh()}
  const T1=r.tau=max(0,t-NEAR);r.py=-.5*13*T1*T1;r.px=6*(1-exp(-1.7*T1));shake=max(shake,u*u*.16+(T1>0?.12:0));
  P.x=r.x+r.dx*r.px;P.z=r.z+r.dz*r.px;P.y=r.y+r.py+(T1>0?min(.9,T1*1.3):0);P.air=T1>.05;P.at=.4;P.dur=.82;P.to=null;
  // adalar kenara gelince yüzeyle birlikte bükülüp dökülür
  for(const i of isles.values()){const ex=i.x-r.x,ez=i.z-r.z,s=ex*r.dx+ez*r.dz;let ox=0,oy=0,an=0;
   if(i==r.home){ox=r.px;oy=r.py;an=min(.55,T1*.8)}else{const e=s+T1*(9+i.phase*.4)-r.lip;if(T1>0)ox=T1*(9+i.phase*.4);if(e>0){const b=min(e/BEND,PI/2);ox+=BEND*sin(b)-e+max(0,e-5)*.25;oy=-BEND*(1-cos(b))-max(0,e-BEND*PI/2);an=b*.8+e*.02}}
   i.bent=an>0||ox!=0;i.g.position.set(i.x+r.dx*ox,oy,i.z+r.dz*ox);i.g.quaternion.setFromAxisAngle(v1.set(r.dz,0,-r.dx),an);i.g.visible=oy>-45&&(i==r.home||T1<.1||v1.set(i.x+r.dx*ox,oy,i.z+r.dz*ox).distanceTo(cam.position)>8.2)}
  hills.position.y=-max(0,57-r.lip)*1.7;setFalls(r,wn+1);
  if(Math.random()<dt*40*u){const s=rnd(-14,14);emit(r.x+r.dx*(r.lip+2)-r.dz*s,-.4,r.z+r.dz*(r.lip+2)+r.dx*s,r.dx*3+rnd(-1,1),rnd(1,4),r.dz*3+rnd(-1,1),1.1,rnd(.08,.22),splashCol,9)}
  f.style.opacity=clamp((T1-DROPT+.55)/.5,0,1);
  if(T1>DROPT){r.swapped=true;r.t=0;setFalls(null);hills.position.y=0;$('fall').style.setProperty('--c',WORLDS[wn+1].sky[2]);enter(wn+1);P.air=true;P.at=.4;r.h=13;camY=12}}
 else{const u=min(1,t/ARRIVE);f.style.opacity=clamp(1-t/.55,0,1);r.h=13*(1-u*u);P.y=ground(P.on,P.x,P.z)+r.h;
  if(u>=1){trans=null;P.air=false;P.y=ground(P.on,P.x,P.z);P.sq=-.24;press(P.on,12);shake=.6;f.style.opacity=0;$('hud').classList.remove('ride');SFX.splash();SFX.land();SFX.party();burst(40,P.x,.1,P.z,1.5,splashCol,{v:3.4,up:6.5,l:1.1,s:.17});say(WORLDS[wn].twist,3.6)}}}
let turnV=0,sx_=0,lastCell=null;
function draw(dt=1/60){if(!P)return;U.uLamp.value.set(P.x,P.z,tower?tower.x:999,tower?tower.z:999);if(trans&&!trans.swapped&&U.uDark.value>0)U.uDark.value=max(0,U.uDark.value-dt*.7);
 if(mode=='play'){const d=angle(yawT-camYaw);camYaw+=d*damp(9,dt);sx_+=(clamp(d,-.5,.5)*.05-sx_)*damp(6,dt)}else sx_*=.9;
 const lead=P.air?.5:0;if(!P.dead&&!(trans&&trans.tau>0&&!trans.swapped)){const a=damp(5.6,dt);camP.x+=(P.x-sin(camYaw)*lead-camP.x)*a;camP.z+=(P.z-cos(camYaw)*lead-camP.z)*a;camY+=((trans?(trans.swapped?trans.h*.95:0):P.air?max(0,P.y-BASE)*.3:0)-camY)*damp(trans?9:5,dt)}
 shake*=Math.pow(.02,dt);
 const port=cam.aspect<1,back=port?6.3:6,up=(port?4.7:3.9)+camY,ty=port?.45:.7,qx=sin(T*71)*shake*.12,qy=sin(T*83)*shake*.12;
 cam.position.set(camP.x+sin(camYaw)*back+qx,up+qy,camP.z+cos(camYaw)*back);cam.lookAt(camP.x-sin(camYaw)*3.4+qx,ty+camY*.6,camP.z-cos(camYaw)*3.4);cam.rotateZ(sx_);
 if(trans&&trans.tau>0&&!trans.swapped){ // düşerken kamera şelalenin önüne geçer ve aşağı bakar
  const r=trans,k=clamp(r.tau/.75,0,1),e=k*k*(3-2*k);v1.set(r.x+r.dx*(r.px-1.4)+qx,P.y+7.2+qy,r.z+r.dz*(r.px-1.4));cam.position.lerp(v1,e);const q0=cam.quaternion.clone();cam.up.set(0,1,0);cam.lookAt(r.x+r.dx*(r.px+.7),P.y-1.5,r.z+r.dz*(r.px+.7));cam.quaternion.copy(q0.slerp(cam.quaternion,e))}
 {let t=null,bd=6;for(const i of isles.values())if(i.tower){const d=hypot(i.x-P.x,i.z-P.z);if(d<bd){bd=d;t=i}}let on=0;
  if(t&&mode=='play'&&!trans){const dx=P.x-cam.position.x,dz=P.z-cam.position.z,L=dx*dx+dz*dz||1,u=((t.x-cam.position.x)*dx+(t.z-cam.position.z)*dz)/L;if(u>0&&u<.97&&hypot(cam.position.x+dx*u-t.x,cam.position.z+dz*u-t.z)<1.5)on=1}
  const q=U.uSee.value;if(t){q.x=t.x;q.y=t.z}q.z+=(on-q.z)*damp(9,dt);if(vault[0].parent){const hide=q.z>.4&&t&&vault[0].parent==t.model;vault.forEach((e,k)=>e.visible=k<bank&&!hide)}}
 sky.position.copy(cam.position);lava.position.set(camP.x,0,camP.z);hills.position.set(camP.x,hills.position.y,camP.z);moons.position.set(camP.x,0,camP.z);moons.rotation.y=camYaw;
 frame();const show=mode=='play'&&!P.dead;hero.visible=show;shadow.visible=show&&!(trans&&P.air);const hop=P.hop>0?sin(P.hop/.24*PI)*.12:0;hero.position.set(P.x+sin(camYaw)*.1,P.y+.015+hop,P.z+cos(camYaw)*.1);
 const st=P.air?sin(min(1,P.at/P.dur)*PI)*.07:0;hero.scale.set(384*H/400*(1-P.sq*.6-st*.5),440*H/400*(1+P.sq+st),1);
 const under=P.air?isleAt(P.x,P.z,1.05):P.on;let sy=.08,lean=sx_*2.2;nrm.set(0,1,0);
 if(under){const e=.16,h=(dx,dz)=>{const v=ground(under,P.x+dx,P.z+dz);return v>-1?v:ground(under,P.x,P.z)};sy=h(0,0);const gx=(h(e,0)-h(-e,0))/(2*e),gz=(h(0,e)-h(0,-e))/(2*e);nrm.set(-clamp(gx,-1,1),1,-clamp(gz,-1,1)).normalize();if(!P.air)lean-=clamp((gx*cos(camYaw)-gz*sin(camYaw))*-.22,-.2,.2)}
 hero.material.rotation+=(lean-hero.material.rotation)*damp(12,dt);shadow.quaternion.setFromUnitVectors(UP,nrm);shadow.position.set(P.x,max(.13,sy+.04),P.z);const ss=.95*(1-clamp((P.y-sy)*.16,0,.5));shadow.scale.set(ss,1,ss*.8);
 // gölge kamerası tam piksele oturur: kenarlar titremez
 const q=18/1024,gx_=round(camP.x/q)*q,gz_=round(camP.z/q)*q;sun.position.set(gx_-5,10,gz_+2);sun.target.position.set(gx_,0,gz_-2);
 guides();++mapN;if(mode=='play'&&(mapN%5==0||mapFull))minimap();R3.shadowMap.needsUpdate=(mapN&1)==0;
 for(const i of isles.values()){const d=(i.x-camP.x)**2+(i.z-camP.z)**2,near=d<110;if(near!==i.near){i.near=near;i.model.castShadow=i.model.receiveShadow=near;i.model.geometry=near?i.pr.near:i.pr.far;i.model.material=i.tower&&near?CANDYT:near?CANDY:CANDYF}}
 looks();R3.render(scene,cam)}

// ---------- giriş ----------
// Joystick: sol alt bölgenin neresine dokunursan orada belirir, parmağın uzaklaşırsa peşinden gelir.
const stick={x:0,y:0};let pid=null,down0=0,yaw0=0,jc=[0,0],jm=0;const joy=$('joy'),zone=$('joyz'),knob=joy.firstChild,JR=46;
const mv=e=>{let x=e.clientX-jc[0],y=e.clientY-jc[1];const d=hypot(x,y);if(d>JR){const k=(d-JR)/d;jc[0]+=x*k;jc[1]+=y*k;x*=JR/d;y*=JR/d;place()}stick.x=x/JR;stick.y=-y/JR;jm=max(jm,d/JR);knob.style.transform=`translate(${x*.8}px,${y*.8}px)`};
const place=()=>{const r=zone.getBoundingClientRect();joy.style.cssText=`left:${jc[0]-r.left-66}px;top:${jc[1]-r.top-66}px;bottom:auto;opacity:1`};
const release=()=>{const x=stick.x,quick=pid!=null&&performance.now()-down0<230&&abs(x)>.35&&abs(stick.y)<abs(x);pid=null;stick.x=stick.y=0;knob.style.transform='';joy.style.cssText='';if(quick)step(x>0?-1:1)};
zone.onpointerdown=e=>{if(mode!='play'||paused)return;pid=e.pointerId;zone.setPointerCapture(pid);jc=[e.clientX,e.clientY];jm=0;down0=performance.now();yaw0=yawT;place();mv(e)};zone.onpointermove=e=>{if(e.pointerId==pid){if(e.buttons)mv(e);else release()}};
zone.onpointerup=zone.onpointercancel=zone.onlostpointercapture=e=>{if(e.pointerId==pid)release()};
// yandaki adaya dön: kısa itiş ya da ok tuşuna kısa basış. d=1 sol, -1 sağ
function step(d){if(!P||!P.on||P.air||P.dead||trans)return;yawT=yaw0;let best=null,ba=9;for(const i of isles.values())if(reachable(i)){const a=side(i)*d;if(a>.13&&a<ba){ba=a;best=i}}if(best){yawT+=ba*d;lockT=best;SFX.tick()}}
// Boş yere dokun: kısa dokunuş adaya atlar, sürükleyince çevreye bakarsın
let drag=null;
// bırakma olayı kaybolursa (odak başka yere geçti) karakter dönmeye devam etmesin
const letGo=()=>{drag=null;if(pid!=null){down0=0;release()}for(const k in keys)keys[k]=0};
addEventListener('pointerup',e=>{if(e.pointerId==pid)release();if(drag&&drag.id==e.pointerId){const g=drag;drag=null;if(!g.far&&performance.now()-g.t<300&&mode=='play'&&!paused){const t=tapped(e.clientX,e.clientY);if(t){lockT=t;jump(t)}}}});addEventListener('pointercancel',e=>{if(drag&&drag.id==e.pointerId)drag=null});
addEventListener('pointermove',e=>{if(!drag||drag.id!=e.pointerId)return;if(!e.buttons){drag=null;return}const dx=e.clientX-drag.x;if(!drag.far&&hypot(e.clientX-drag.x0,e.clientY-drag.y0)<12)return;drag.far=1;drag.x=e.clientX;if(mode=='play'&&!paused&&!trans&&P&&!P.dead)yawT-=dx*2.7/min(innerWidth,560);if(!UI.save.swiped){UI.save.swiped=1;UI.store()}});
addEventListener('blur',letGo);document.addEventListener('visibilitychange',letGo);
$('jmp').onpointerdown=e=>{e.preventDefault();jump()};
addEventListener('pointerdown',e=>{if(drag||mode!='play'||paused||mapFull||e.target.closest('button,#joyz,#map,.ov'))return;drag={id:e.pointerId,x:e.clientX,x0:e.clientX,y0:e.clientY,t:performance.now(),far:0}});
const TURN={ArrowLeft:1,KeyA:1,ArrowRight:-1,KeyD:-1};let keyT=0;
addEventListener('keydown',e=>{if(mode!='play')return;if(e.repeat&&!keys[e.code])return;if(!e.repeat&&TURN[e.code]){keyT=performance.now();yaw0=yawT}keys[e.code]=1;if(e.code=='Space'){e.preventDefault();if(!e.repeat)jump()}if(e.code=='Escape'||e.code=='KeyP')pause(!paused)});
addEventListener('keyup',e=>{const was=keys[e.code];keys[e.code]=0;if(was&&TURN[e.code]&&mode=='play'&&!paused&&performance.now()-keyT<190)step(TURN[e.code])});
function pause(v){if(mode!='play'||trans)return;paused=v;letGo();if(v)mapOpen(false);$('pause').hidden=!v}
document.addEventListener('visibilitychange',()=>document.hidden&&pause(true));
async function play(){if(!booted)await models;SFX.start();SFX.ambient(.45);mode='play';lastKey='';UI.show('play');reset();say('Grab eggs. Take them to the tower!',3);if(!UI.save.swiped)setTimeout(()=>{if(mode=='play'&&!paused&&!trans)say('Swipe to look around. Tap a white island to jump!',3.6)},3200)}
UI.init({play,stop(){if(trans)reset();mode='start';paused=false;$('fall').style.opacity=0;letGo();mapOpen(false)},pause,restart(){play()},note:s=>say(s,2.4)});
let last=performance.now(),fsum=0,fn=0;
// yavaş cihazda çözünürlük küçük adımlarla iner; gölge ve dokulara dokunulmaz
function adapt(s){if(mode!='play'||paused||s>.3)return;fsum+=s;if(++fn<30)return;const avg=fsum/fn;fsum=fn=0;if(avg>.0215&&qual>.62){qual*=avg>.034?.82:.91;size()}}
// açılışta: modeller gelince sahne kurulur, bütün gölgelendiriciler ve modeller menüdeyken ekran kartına yollanır
let booted=false;models.then(()=>{reset();booted=true;flLoaded.then(()=>bakeSky(R3));const was=fallsG.visible;fallsG.visible=true;R3.compile(scene,cam);fallsG.visible=was;
 const q=[['plaza',9]];for(const w of WORLDS)for(const n of w.set)for(const v of[0,1])if(!q.some(e=>e[0]==n&&e[1]==v))q.push([n,v]);const a=new THREE.Mesh(undefined,CANDY),b=new THREE.Mesh(undefined,CANDYF),g=new THREE.Group();a.frustumCulled=b.frustumCulled=false;g.add(a,b);g.position.y=-60;
 (function warm(){const e=q.shift();if(!e){scene.remove(g);return}const p=e[0]=='plaza'?proto('plaza',9,castle):proto(...e);a.geometry=p.near;b.geometry=p.far;if(!g.parent)scene.add(g);setTimeout(warm,40)})()});
(function loop(now){requestAnimationFrame(loop);if(window.__freeze)return;const raw=(now-last)/1000,dt=min(.05,max(0,raw));last=now;update(dt);draw(dt);adapt(raw)})(last);
if(!/playablecloud\.com$/.test(location.hostname))window.__g={play,parts3:{lava,sky,hills,foams,isles,embers,R3,scene},ground,mapOpen,pause,ready,die,land,get tw(){return tower&&[tower.x,tower.z]},get world(){return wn},get trans(){return !!trans},full(n=5){P.eggs=n;const t=tower;P.on=t;P.air=false;[P.x,P.z]=landAt(t);P.y=ground(t,P.x,P.z);hud()},setWorld,enter,tapped,info(){return{calls:R3.info.render.calls,tris:R3.info.render.triangles}},snap(){camYaw=yawT;camP.set(P.x,0,P.z)},xy(i){const v=new THREE.Vector3(i.x,BASE+.25,i.z).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]},off:i=>offAngle(i),face(dx,dz){camYaw=yawT=atan2(-dx,-dz)},get yaw(){return yawT},timeLeft,reachable:i=>reachable(i),
 lab(list){for(const i of[...isles.values()])drop(i);tower=null;list.forEach((n,k)=>makeIsle('lab'+k,(k%4-1.5)*3,-floor(k/4)*3.2,1.3,n,{stable:true,yaw:.4}));P.on=isles.get('lab0');P.air=false},
 get P(){return P},get isles(){return[...isles.values()]},get tower(){return tower},get bank(){return bank},get falls(){return falls},get mode(){return mode},stick,jump,aimed,tick:(d=1/60)=>update(d),draw,cycle,get T(){return T-t0}};

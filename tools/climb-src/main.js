// Squizy Climb 2: gerçek tırmanış. Kaydır: el en yakın tutunmaya uzanır. Basılı tutup sürükle: atlayış. Havada kaydır: duvarı it.
import {T,M,L,nodes,scene,onload,tex,sky,bgU,spr,clouds,tiles,wallW,makeHold,setOut,setGlow,OUT,ring,gumball,burst,stepPts,ptU,env,sun,lightAt,bear,lolly3,coin3,stripe,std,lathe,rbox,disc,flat,wob,sheet,iceM,crystals,cupcake,licorice,miniDonut} from './world.js';
import {B,J,draw,hero,dress,ARM,LEG} from './hero.js';
const $=i=>document.getElementById(i),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,TAU=6.28318,V0=nodes[0].v,VT=L.top,eo=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},rnd=Math.random;
const fx=(k,...a)=>{try{SFX[k]&&SFX[k](...a)}catch(e){}};
let R;try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'})}catch(e){$('ld').hidden=true;$('go').outerHTML='<p class="panel" style="max-width:340px">This game needs 3D graphics (WebGL). Turn on hardware acceleration or try another browser.</p>';document.querySelectorAll('#home .row').forEach(e=>e.hidden=true);throw e}R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;env(R);
const cam=new T.PerspectiveCamera(34,1,1,90);let VH=14,CZ=24,W=390,H=844,DPR=2;
function size(){W=innerWidth;H=innerHeight;const a=W/H;VH=Math.max(a>.8?12.2:13.4,6.5/a);cam.aspect=a;CZ=VH/2/Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix();R.setPixelRatio(Math.min(devicePixelRatio||1,DPR));R.setSize(W,H,false);bgU.asp.value=a;ptU.h.value=H*R.getPixelRatio()}
addEventListener('resize',size);size();
const S=UI.save,save=UI.store;
// ---- durum
const P={m:'menu',n:null,lv:0,slow:1,k:1,air:0,ct:0,rush:0,fl:0,bk:0,tot:0,hp:3,camp:0,vu:0,vv:0,va:0,tl:{ham:0,rope:0,shoe:0},coins:0,combo:0,falls:0,t:0,sec:1,last:-9,lead:1,chg:0,mv:0};
const H_=[0,1].map(()=>({n:null,st:'free',t:0,d:.2,a:null,b:null})),F_=[0,1].map(()=>({st:'on',t:0,a:null,b:null,n:null}));
scene.add(hero);
const C={u:0,v:6,x:0,sh:0,z:1,p:0};let now=0,mode='menu',paused=false;
for(const n of nodes){n.o=1;n.g=1;n.left=0;n.vo=0;n.rest=0;n.by=0;makeHold(n)}
const all=nodes,base=nodes.length;
// ---- lolipoplar
const NEED=[0,3,4,4,4,0],lol=[];const lolly=(u,v,w,i)=>{const m=lolly3(i);m.position.set(u,v,w);return{m,u,v,w,got:0}};
L.lol.forEach((q,i)=>{const l=lolly(q.u,q.v,wallW(q.u,q.v)+.62,i);l.s=q.s;lol.push(l)});
for(const n of nodes)if(n.trap){const b=bear('#ff3352','#a0001c');b.visible=false;n.br=b;n.bt=0}
// kapıcı ayılar: kampın rafında durur, halat ağı yukarıyı keser
function label(){const c=document.createElement('canvas');c.width=256;c.height=128;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=spr(t,1.9,.95,{depthTest:false});m.renderOrder=15;scene.add(m);return{c,t,m}}
const lim=new Image();lim.src='a/l1.webp';
const guards=L.camps.slice(1).map((ci,k)=>{const n=nodes[ci],b=bear('#ffc412','#c86a00'),g={n,b,s:k+1,o:0,t:-9,sh:-9,l:label(),u:1.75};n.guard=g;
 const net=new T.Group(),mt=stripe(16),y0=n.v+2.3;for(const[a,c]of[[0,.5],[.5,0]]){const pt=[];for(let i=0;i<=14;i++){const u=-3.9+7.8*i/14;pt.push(new T.Vector3(u,y0+lerp(a,c,i/14)+.07*Math.sin(i*1.3),wallW(u,y0+.2)+.5))}net.add(M(new T.TubeGeometry(new T.CatmullRomCurve3(pt),70,.085,8),mt))}for(const u of[-2.4,-.8,.8,2.4]){const q=M(new T.SphereGeometry(.17,16,12),std(['#ff5fa8','#ffd23f','#45c8ff','#7fe05a'][(u*.625+1.5)|0],.2),u,y0+.25,wallW(u,y0+.25)+.55);net.add(q)}scene.add(net);g.net=net;return g});
function drawLabel(g){const x=g.l.c.getContext('2d'),h=have(g.s),ok=h>=NEED[g.s];x.clearRect(0,0,256,128);x.fillStyle='#fff';x.strokeStyle=ok?'#55c832':'#ff4fa3';x.lineWidth=8;x.beginPath();x.roundRect(8,8,240,88,40);x.fill();x.stroke();x.beginPath();x.moveTo(108,94);x.lineTo(128,122);x.lineTo(148,94);x.fill();if(lim.complete&&lim.width)x.drawImage(lim,38,16,40,72);x.fillStyle='#5a2f86';x.font='800 52px SqB,sans-serif';x.textAlign='center';x.fillText(Math.min(h,NEED[g.s])+'/'+NEED[g.s],158,71);g.l.t.needsUpdate=true}
lim.onload=()=>guards.forEach(drawLabel);if(document.fonts)document.fonts.ready.then(()=>guards.forEach(drawLabel));
const gateOf=s=>guards.find(g=>g.s==s),LT=lol.length+6,have=s=>lol.reduce((a,l)=>a+(l.got&&l.s==s?1:0),0);
// yukarısı halatla kapalı olan en alçak kamp
const lockV=()=>{for(const g of guards)if(!g.o)return g.n.v;return 1e9};
// uçuşta başın çarpacağı en alçak tavan
const ceil=()=>{const o=gateOb();return Math.min(lockV()+2.45,o?o.v0-.1:1e9)};
function lolHud(){const s=Math.min(P.sec,5),nd=NEED[s],h=have(s);$('ln').textContent=nd?h+'/'+nd:h;$('lp').classList.toggle('ok',!!nd&&h>=nd);$('lp').classList.toggle('nb',!nd);const g=gateOf(s);if(g)drawLabel(g)}
function takeL(l){if(l.tool){l.got=1;l.t=now;burst(l.u,l.v,l.w+.4,16,{c:['#ffe14a','#ffffff','#ff8fc4'],v:4,g:2,s:.34,l:.6,star:1});gain(l.tool);return}l.got=1;l.t=now;P.tot++;UI.task('lolly');SFX.note?.(P.air);fx('coin');burst(l.u,l.v,l.w+.4,10,{c:['#ffffff','#ff8fc4','#ffe14a'],v:3.4,g:2,s:.3,l:.5,star:1});comb(1);if(P.m=='fly'){P.air++;P.k=Math.min(2,P.k+1);if(P.air>1){pop3(['','','Yum! x2','Sweet! x3','Amazing! x4'][Math.min(4,P.air)],l.u,l.v+1);if(P.air>2)fx('vox','y',{gp:1})}}
 lolHud();const e=$('lp');e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp');const g=gateOf(l.s);if(g&&!g.o&&have(l.s)==NEED[l.s]){if(P.m=='stand'&&P.n==g.n)openG(g);else say('Enough for the bear! Climb to the camp',2.4)}}
function openG(g){if(g.o)return;g.o=1;g.t=now;drawLabel(g);fx('goal');fx('vox','y',{gp:0});pop3('Open!',g.u,g.n.v+2.6);P.sec=g.n.s;lolHud();burst(0,g.n.v+2.5,g.n.w+.8,26,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a'],v:6,up:2,g:6,s:.24,l:1});hintCamp(g.n)}
function hearts(){[...$('hp').children].forEach((e,i)=>e.classList.toggle('off',i>=P.hp))}
// ---- coinler: rotadaki tutunmaların arasında
const coins=[];const coin=(u,v)=>{const m=coin3(),c={m,u,v,got:0,w:wallW(u,v)+.55};m.position.set(u,v,c.w);coins.push(c);return c};
{const r=nodes.filter(n=>n.r||n.k=='camp'||n.k=='donut'||n.k=='jelly').sort((a,b)=>a.v-b.v);for(let i=0;i<r.length-1;i++){const a=r[i],b=r[i+1],g=b.v-a.v;if(a.k=='camp'||i%2&&g<1.8||a.v>L.ice[0]-2&&a.v<L.ice[1]-1)continue;const k=g>1.8?4:2;for(let j=1;j<=k;j++){const t=j/(k+1),u=lerp(a.u,b.u,t)+(k>2?0:(a.u>b.u?.42:-.42)),v=lerp(a.v,b.v,t)+(k>2?.5*Math.sin(t*3.1):.1);if(nodes.every(n=>Math.hypot(n.u-u,(n.v-v)*1.2)>(n.k=='drop'?.42:n.k=='camp'?0:.68))&&lol.every(l=>Math.hypot(l.u-u,l.v-v)>.6)&&coins.every(c=>Math.hypot(c.u-u,c.v-v)>.5))coin(u,v)}}}
// ---- aletle geçilen yerler: çekiç şeker kristalini kırar, ip kaygan şurubun üstündeki halkaya atılır, dikenli ayakkabı buzda tutunur
const OB=[{t:'ham',v0:12.75,v1:13.75},{t:'rope',v0:36.2,v1:41.2,u:.2},{t:'shoe',v0:57,v1:61.6,r:2.1},{t:'ham',v0:71.25,v1:72.2},{t:'rope',v0:80.85,v1:84.75,u:0},{t:'shoe',v0:L.ice[0],v1:L.ice[1],main:1,r:1.15},{t:'ham',v0:108.55,v1:109.5}];
const TP={ham:[[.3,8.85],[.75,69.2],[.05,107]],rope:[[.35,34.9],[0,79.6]],shoe:[]},TN={ham:'Hammer',rope:'Rope and hook',shoe:'Spiked shoes'},TI={ham:'i_hammer.webp',rope:'i_hook.webp',shoe:'i_shoe.webp'},TG={ham:'cupcake',rope:'licorice',shoe:'donut'};
{const im=iceM();for(const o of OB){for(const n of nodes)if(!o.main&&n.k!='camp'&&n.v>o.v0-.12&&n.v<o.v1+.12){if(o.t=='ham')(o.ns=o.ns||[]).push(n);else n.gone=1}
  if(o.t=='ham')o.cr=crystals(o.v0,o.v1,(o.v0*97|0)+3);
  if(o.t=='shoe'&&!o.main)o.ms=sheet(o.v0,o.v1,im);
  if(o.t=='rope'){o.ms=sheet(o.v0,o.v1,std(o.v0<60?'#ff7fb4':'#f5a930',.12,{envMapIntensity:1.3}),1);const y=o.v1-.55,g=new T.Group(),w=wallW(0,y)+.75;g.position.set(0,y,w);const rl=M(new T.CylinderGeometry(.07,.07,5,10),stripe(14));rl.rotation.z=1.5708;g.add(rl);for(const q of[-2.5,2.5])g.add(M(new T.SphereGeometry(.17,16,12),std('#ffd23f',.2),q,0,0));
   const k=new T.Group(),tr=M(new T.TorusGeometry(.36,.085,12,36),std('#ffc81f',.12,{metalness:.35}),0,-.42,.06);k.add(tr,M(new T.SphereGeometry(.15,16,12),std('#ff4f8f',.2),0,0,0));g.add(k);scene.add(g);o.g=g;o.ring=k;o.y=y-.42;o.w=w+.06}}}
const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);for(let i=0;i<12;i++){x.rotate(TAU/12);const g=x.createLinearGradient(0,0,0,-62);g.addColorStop(0,'rgba(255,240,150,.95)');g.addColorStop(1,'rgba(255,240,150,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-11,-62);x.lineTo(11,-62);x.fill()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})(),bub=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.strokeStyle='#ff4fa3';x.lineWidth=9;x.beginPath();x.arc(64,58,48,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(50,104);x.lineTo(64,124);x.lineTo(78,104);x.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
// alet şekeri: üstünde ne verdiğini gösteren baloncuk
function gear(t,u,v,w){const g=new T.Group(),b=t=='ham'?cupcake():t=='rope'?licorice():miniDonut();const h=spr(halo,1.9,1.9);h.position.z=-.35;h.renderOrder=3;const q=spr(bub,.95,.95),i=spr(tex(TI[t]),.56,.54);q.position.set(0,1,.2);i.position.set(0,1.04,.22);q.renderOrder=6;i.renderOrder=6.1;g.add(b,h,q,i);scene.add(g);g.position.set(u,v,w);const l={m:g,u,v,w,got:0,tool:t,s:0,b,h};lol.push(l);return l}
for(const t in TP)for(const[u,v]of TP[t])gear(t,u,v,wallW(u,v)+.7).home=1;
for(const l of lol)for(const o of OB)if(o.ms&&l.v>o.v0&&l.v<o.v1){if(o.t=='rope')l.u*=.35;l.w=wallW(l.u,l.v)+.95;l.m.position.set(l.u,l.v,l.w)}
const gateOb=()=>OB.find(o=>o.t=='ham'&&!o.done);
// önündeki engel: şu anki tutunmanın hemen üstünde mi
function nearOb(){if(P.m!='hang'&&P.m!='stand')return null;const v=P.m=='stand'?P.n.v+2:anchor().v;if(P.m=='stand'&&P.n.guard&&!P.n.guard.o)return null;return OB.find(o=>!o.main&&!o.done&&v<o.v0+.15&&o.v0-v<2.1&&(o.t=='ham'||P.fl<o.v0+.15))}
function gain(t,q){P.tl[t]=Math.min(2,P.tl[t]+1);tools();for(const l of lol)if(l.x&&l.tool==t&&!l.got){l.got=1;l.t=-9}fx('gift');fx('vox','y',{gp:.5});pop3(TN[t]+'!',B.u,B.v+2);once('t'+t,t=='ham'?'Hammer! It breaks candy crystals':t=='rope'?'Rope! Throw it at the golden ring':'Spiked shoes! They grip the ice',3.6);const e=$('t'+t);e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')}
// alet yoksa balon gibi yanına gelir: kimse takılıp kalmaz
function help(t){const A=P.m=='stand'?{u:B.u,v:P.n.v+1.2}:anchor();if(lol.some(l=>l.tool==t&&!l.got&&Math.abs(l.v-A.v)<2.4))return;const u=cl(A.u>0?A.u-1.25:A.u+1.25,-2.2,2.2),v=A.v+(P.m=='stand'?.25:.15),l=gear(t,u,v,wallW(u,v)+.95);l.x=1;l.bt=now+.1;l.bu=u+(u>0?4:-4);l.bv=v+3;fx('whoosh')}
function needT(t){fx('nope');say('You need the '+TN[t].toLowerCase()+'. Grab the '+TG[t]+'!',2.8);help(t)}
const ice=[];for(let i=0;i<6;i++){const v=L.ice[0]+2+i*1.75,u=[-.9,.8,-.5,.95,-.95,.4][i],l=lolly(u,v,wallW(u,v)+.5,i);l.s=5;ice.push(l);lol.push(l)}
const CH=L.chest,chest=spr(tex('chest.webp'),1.15,1.12);chest.position.set(CH.u,CH.v-.02,CH.w-.1);chest.renderOrder=4;scene.add(chest);CH.on=1;
// ---- zirve: dev bayrak, kiraz ve bitiş takı aşağıdan görünür
const topN={i:-1,u:0,v:VT,k:'top',s:5,top:1,o:1,g:1,w:wallW(0,VT-.25)};
const sum=new T.Group();scene.add(sum);const TW=wallW(0,VT-.25);{
 const pole=M(new T.CylinderGeometry(.11,.13,6.4,18),stripe(6),1.55,3.1,-.9);sum.add(pole,M(new T.SphereGeometry(.26,20,14),std('#ffc81f',.2),1.55,6.45,-.9));
 const arch=new T.CatmullRomCurve3([[-2.05,-.3,0],[-2.1,2.3,0],[-1.6,4.1,0],[0,4.95,0],[1.6,4.1,0],[2.1,2.3,0],[2.05,-.3,0]].map(p=>new T.Vector3(...p)));const am=M(new T.TubeGeometry(arch,90,.17,12),stripe(16),0,0,-.35);sum.add(am);
 const bc=document.createElement('canvas');bc.width=768;bc.height=170;const x=bc.getContext('2d'),bt=new T.CanvasTexture(bc);bt.colorSpace=T.SRGBColorSpace;const dr=()=>{x.clearRect(0,0,768,170);x.fillStyle='#7a2fe0';x.beginPath();x.roundRect(4,4,760,162,70);x.fill();x.lineWidth=12;x.strokeStyle='#ffd23f';x.stroke();x.fillStyle='#fff';x.font='800 104px SqB,sans-serif';x.textAlign='center';x.fillText('FINISH',384,122);bt.needsUpdate=true};dr();if(document.fonts)document.fonts.ready.then(dr);
 const bm=new T.Mesh(new T.PlaneGeometry(3.3,.73),new T.MeshBasicMaterial({map:bt,transparent:true}));bm.position.set(0,4.72,.05);bm.renderOrder=5;bm.material.depthWrite=false;sum.add(bm);sum.bm=bm;
 const cv=new T.PlaneGeometry(2.1,1.3,16,6);cv.translate(1.05,0,0);const fc=document.createElement('canvas');fc.width=210;fc.height=130;const f=fc.getContext('2d');f.fillStyle='#ff3f7e';f.fillRect(0,0,210,130);f.fillStyle='#ffe14a';f.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.5708,r=i%2?20:46;f.lineTo(105+Math.cos(a)*r,65+Math.sin(a)*r)}f.fill();const ft=new T.CanvasTexture(fc);ft.colorSpace=T.SRGBColorSpace;const fm=new T.Mesh(cv,new T.MeshStandardMaterial({map:ft,roughness:.7,side:2}));fm.position.set(1.66,5.6,-.9);sum.add(fm);sum.f=fm;sum.f0=cv.attributes.position.array.slice();
 for(const[u,z,c]of[[-2.9,-.9,'#45c8ff'],[2.9,-1,'#7fe05a'],[-.9,-2.2,'#ffd23f']]){sum.add(M(new T.SphereGeometry(.3,20,14),std(c,.18),u,.1,z))}
 sum.position.set(0,VT,TW)}
// zirveyi gösteren ışık huzmeleri
const beam=new T.Mesh(new T.PlaneGeometry(13,13),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float t;void main(){float r=length(q),a=atan(q.y,q.x);float k=.5+.5*sin(a*12.+t*.5);gl_FragColor=vec4(vec3(1.,.86,.5)*smoothstep(1.,.1,r)*(.16+.3*smoothstep(.35,.65,k)),1.);}'}));beam.position.set(0,VT+3.2,-3);beam.renderOrder=1.5;scene.add(beam);
// ---- aletler
const ham=new T.Group();ham.add(M(new T.CylinderGeometry(.045,.05,.95,12),stripe(3),0,.3),M(rbox(.52,.3,.3,.07),std('#8a4ff0',.3),0,.78),M(rbox(.12,.33,.33,.05),std('#ffd23f',.25),.24,.78),M(rbox(.12,.33,.33,.05),std('#ffd23f',.25),-.24,.78));ham.visible=false;scene.add(ham);
for(const[u,v,w,s,i]of[[-3,-.9,4.4,6.5,0],[2.6,-1.1,4.6,6.8,1],[0,-1.7,5.2,7.5,2],[-5.5,-.6,2,7,3],[5.6,-.5,1.6,7,0]]){const c=spr(tex('cl'+(i+1)+'.webp'),s,s/1.6);c.position.set(u,v,w);c.renderOrder=12;scene.add(c)}
// donut: kancalı ipin ucunda asılı, sallanan tutunma
const RL=2.5,dons=nodes.filter(n=>n.k=='donut').map(n=>{const g=new T.Group(),pg=M(new T.CylinderGeometry(.13,.16,1.5,14),stripe(2),0,0,0);pg.rotation.x=1.5708;const w0=wallW(n.u,n.v+RL);pg.position.set(n.u,n.v+RL,w0+.35);scene.add(pg,M(new T.SphereGeometry(.22,18,12),std('#ffd23f',.2),n.u,n.v+RL,w0+1.1));scene.children[scene.children.length-1].castShadow=true;
 const w1=w0+.85;n.w=w1;n.g3.position.z=0;n.ax=[n.u,n.v+RL,w1];g.position.set(...n.ax);const rp=M(new T.CylinderGeometry(.055,.055,RL-.75,10),stripe(6),0,-(RL-.75)/2);const hk=M(new T.TubeGeometry(new T.CatmullRomCurve3([[0,.1,0],[0,-.1,0],[.17,-.28,0],[.12,-.48,0],[-.06,-.5,0],[-.16,-.38,0]].map(p=>new T.Vector3(...p))),30,.05,8),std('#dfe6ff',.18,{metalness:.5}),0,-(RL-.72));g.add(rp,hk);scene.remove(n.g3);n.g3.position.set(0,-RL,0);g.add(n.g3);scene.add(g);n.pv=g;n.th=0;n.tv=0;return n});
// yükselen gazoz: aşağıdan gelir, acele ettirir; kampta bekler
const SODA=[['#ff5fa2','#ffc1dc'],['#ff5fa2','#ffc1dc'],['#2fc4a0','#c9fff0'],['#e88a1a','#ffe2a8'],['#e0246f','#ffb3d0'],['#4a7bff','#cfe0ff']],soda=new T.Mesh(new T.PlaneGeometry(26,18),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},a:{value:new T.Color()},b:{value:new T.Color()}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;uniform float t;uniform vec3 a,b;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
 void main(){float w=.16*sin(p.x*1.7+t*2.4)+.10*sin(p.x*3.9-t*3.1)+.05*sin(p.x*9.+t*5.);float d=8.-w-p.y;if(d<0.)discard;vec3 c=mix(b,a,smoothstep(0.,2.6,d));float al=mix(.95,.9,smoothstep(0.,3.,d));float f=smoothstep(.30,.22,d);float fb=0.;
 for(int k=0;k<3;k++){float s=1.6+float(k)*1.3;vec2 q=vec2(p.x+sin(t+float(k))*.1,p.y-t*(.9+float(k)*.5))*s;vec2 i=floor(q);float r=h(i+float(k)*7.);vec2 o=fract(q)-.5-(vec2(h(i+3.),h(i+5.))-.5)*.5;float z=.10+.18*h(i+9.),l=length(o);if(r>.45)fb+=smoothstep(z,z-.05,l)*.16+smoothstep(.05,.0,abs(l-z))*.28+smoothstep(.06,.02,length(o-vec2(-z*.4,z*.4)))*.5;}
 float x=p.x*2.6+t*.4;float fo=smoothstep(.0,.06,.24+.12*sin(floor(x)*12.9)-length(vec2((fract(x)-.5)*.42,d-.1)));c+=fb;c=mix(c,vec3(1.),max(f*.85,fo*.9));gl_FragColor=vec4(c,al);}`}));soda.renderOrder=12.2;soda.position.z=4.9;scene.add(soda);
const FS=[.42,.62,.8,.95,1.1];let fd=-20;
function flood(dt){const on=mode=='play'&&P.m!='win',st=P.m=='stand'||P.m=='mant';if(on&&!paused){const sp=FS[P.lv]*(P.rush>0?.4:1)*(P.m=='swing'||P.m=='zip'||P.sm||P.rp?.3:1)*(P.m=='ice'?1.3:1);P.fg=(P.fg||0)-dt;if(st){fd=Math.min(fd+dt*.5,P.n.v-3.2);P.fg=1.6}else if(P.fg<0&&P.t>5)fd+=sp*dt;if(!st)fd=Math.max(fd,B.v-9.5+P.lv*.45);
  const d=B.v-1.5-fd;$('hud').classList.toggle('hot',d<1.6&&!st);if(d<1.6&&!st&&!P.hot){P.hot=1;fx('bubble');once('fd','The soda is rising! Climb!',2.4)}if(d>2.6)P.hot=0;
  if(B.v-.35<fd&&P.m!='fall'){burst(B.u,fd,5,30,{c:[SODA[P.sec][1],'#ffffff',SODA[P.sec][0]],v:7,up:4,g:12,s:.3,l:.9});fx('splash');P.n=null;free();fall()}}
 const k=SODA[P.sec]||SODA[1];soda.material.uniforms.t.value=now;soda.material.uniforms.a.value.lerp(v4.setStyle(k[0],T.LinearSRGBColorSpace),.05);soda.material.uniforms.b.value.lerp(v4.setStyle(k[1],T.LinearSRGBColorSpace),.05);soda.visible=mode!='menu'&&fd>C.v-VH/2-2;soda.position.y=fd-8;soda.position.x=C.u*.5}
const v4=new T.Color();
const R1=ring();R1.scale.setScalar(1);
const spk=[0,1].map(()=>{const g=new T.Group();for(const x of[-.09,0,.09])for(const z of[-.16,.02]){const c=M(new T.ConeGeometry(.035,.16,8),std('#e6eeff',.15,{metalness:.6}),x,-.17,z);c.rotation.x=3.1416;g.add(c)}g.visible=false;scene.add(g);return g});
const balls=[['#ff3f94'],['#2f9fe8'],['#8a4ff0']].map(c=>{const m=gumball(c[0]);m.visible=m.sh.visible=false;return{m,on:0}});let ballT=6;

// ================= kurallar
const RS=1.72,HB=1.5,GR=17,VM=12.6,VK=11.4,UL=3.3,SV=1.6;
const SL=[-12,-10.5,-9.5,-9,-8.5],STAY={mac:3.3,cookie:3,wafer:2.4,oreo:2.7,choco:2.2,gum:2.7,jelly:9,drop:1.9},SF=[0,1.3,1.05,.92,.85,.82],LK=[1.25,1.02,.86,.72,.6],AS=[.46,.36,.28,.2,.14],lvl=()=>Math.min(4,S.level|0);
const HW={mac:.5,cookie:.52,oreo:.5,wafer:.52,choco:.54,gum:.36,jelly:.45,drop:.13,cane:.34,camp:2.75,top:1.7,donut:.3};
const perm=n=>n.k=='camp'||n.k=='cane'||n.k=='top'||n.k=='donut',hw=n=>HW[n.k]??.4;
const TOPV={mac:.15,cookie:.1,oreo:.13,wafer:.12,choco:.05,gum:.13,jelly:.0,drop:.1,cane:0,camp:.02,top:.02,donut:.1};
const top=n=>n.v+(TOPV[n.k]||0);
// elin gerçek tutuş noktası: çıkıntının ön üst kenarı
function grip(n,u,s=0){const r=Math.max(0,hw(n)-.1),gu=cl(u+s,n.u-r,n.u+r);if(n.k=='camp')return{u:gu,v:top(n),w:n.w-.12};if(n.k=='top')return{u:gu,v:n.v,w:n.w-.1};
 const q=Math.sqrt(Math.max(0,1-((gu-n.u)/(hw(n)+.14))**2));return{u:gu,v:top(n),w:n.w+(OUT[n.k]||.2)*(n.k=='drop'||n.k=='cane'?1:.62+.4*q)+(n.oz||0)+(n.k=='mac'||n.k=='cookie'||n.k=='oreo'?.12:n.k=='wafer'||n.k=='choco'?.2:n.k=='gum'?.05:.04)}}
const cyc=(n,t)=>n.trap?((now+t)*(1+P.lv*.1)+n.i*1.7)%5.6:n.timed?((now+t)*(1+P.lv*.1)+n.i*1.3)%4.6:1,cyE=n=>n.trap?3:3.3;
const held=n=>H_[0].n===n||H_[1].n===n;
function will(n,t){if(perm(n))return true;if(held(n)||n.rest>now+t-.12)return false;const q=cyc(n,t);return q>.18&&q<cyE(n)-.05}
const blocked=n=>{if(n.v>lockV()+1.2)return true;for(const o of OB){if(o.done||n.v<o.v0-.1)continue;if(o.t=='ham'||(P.fl||0)<o.v0+.15&&P.cross!==o&&n.v>o.v0)return true}return false};     // kapalı ağın üstü
// --------- yakın hedef: kaydırma yönündeki en uygun tutunma ya da lolipop
function anchor(){const h=H_[P.lead];return h.n?{u:h.b.u,v:h.b.v}:{u:B.u,v:B.v+1.1}}
function pick(du,dv,aimed){const l=Math.hypot(du,dv)||1;du/=l;dv/=l;const st=P.m=='stand',A=st?{u:B.u,v:B.v+.35}:anchor();let b=null,bs=-9;
 for(const n of[...all,topN]){if(n.used||n.k=='donut'||held(n)||n.br&&n.by>.25||blocked(n))continue;if(!perm(n)&&(!n.g||n.o<.55||!will(n,.2)))continue;if(n.k=='camp'&&(st||n.v<A.v+.25))continue;
  const g=grip(n,A.u+du*.5),x=g.u-A.u,y=g.v-A.v,d=Math.hypot(x,y);if(st){if(g.v>P.n.v+3.12||g.v<P.n.v+1.3||Math.abs(x)>2.9)continue}else if(d>RS||d<.3)continue;
  const c=(x*du+y*dv)/(d||1);if(c<(aimed?(st?.6:.74):st?.35:.55))continue;const s=c*(aimed?3.2:1.2)-Math.abs(d-1.2)*.16-(st?Math.abs(x)*.18:0)+(n.k=='camp'||n.top?.5:0)-(n.timed&&cyc(n,0)>2.5?.3:0);if(s>bs){bs=s;b={n,g}}}
 for(const q of lol){if(q.got||now<q.bt+.3||q.v>ceil())continue;const x=q.u-A.u,y=q.v-A.v,d=Math.hypot(x,y);if(d>1.95||d<.15||st&&Math.abs(y)>1.5)continue;const c=(x*du+y*dv)/d;if(c<(aimed?.88:.8))continue;const s=c*(aimed?3.2:1.2)-Math.abs(d-1.1)*.1+(c>.93?.22:-.05);if(s>bs){bs=s;b={l:q,g:{u:q.u,v:q.v,w:q.w}}}}
 return b}
// --------- uzanma
function reach(t){const st=P.m=='stand',g=t.g;let h;if(st)h=g.u>B.u?1:0;else{const o=1-P.lead,A=H_[P.lead].b,du=g.u-A.u;h=o;const q=H_[o];if(q.n&&q.n!==H_[P.lead].n&&q.st=='on'&&Math.abs(du)>.42&&(du>0?P.lead==1:P.lead==0)&&Math.hypot(g.u-q.b.u,g.v-q.b.v)<RS*.92)h=P.lead;
  else if(q.n===H_[P.lead].n)h=Math.abs(du)>.12?(du>0?1:0):o}
 const q=H_[h],o=H_[1-h];if(!st&&h==P.lead&&!(o.n&&o.st=='on')){const s=H_[P.lead];if(!o.n){Object.assign(o,{n:s.n,st:'on',b:grip(s.n,s.b.u)});}}
 P.back=q.n;q.st='mv';q.t=0;q.a={u:B.hands[h].u,v:B.hands[h].v,w:B.hands[h].w};q.b=g;q.tn=t.n||null;q.tl=t.l||null;const d=Math.hypot(g.u-q.a.u,g.v-q.a.v);q.d=(.13+.05*d)*(P.rush>0?.6:1);if(st){P.wk=g.u;q.d+=Math.max(0,Math.abs(g.u-B.u)-.5)*.16;q.a=null}
 q.n=null;P.mv=h+1;if(!st)P.lead=1-h;fx('whoosh');UI.task('leap');$('hand').hidden=true;$('tip').classList.remove('on');return true}
function grabbed(h){const q=H_[h],n=q.tn,l=q.tl;P.mv=0;if(l){if(!l.got)takeL(l);q.st='free';q.t=0;if(P.m!='stand')P.n=H_[P.lead].n;q.tl=null;return queue()}
 if(n.top||n.k=='camp'){q.n=n;q.st='on';P.lead=h;mantle(n);return}
 if(!perm(n)&&(!n.g||n.o<.5)){q.st='free';q.t=0;fx('slip');if(P.m=='stand')return;pop3('Missed!',q.b.u,q.b.v+.5);return}
 const up=n.v-(P.n?P.n.v:n.v);q.n=n;q.st='on';q.b=grip(n,q.b.u);if(P.m=='stand'){P.m='hang';H_[1-h].n=null;H_[1-h].st='free';H_[1-h].t=.05}P.lead=h;P.n=n;P.fl=n.v;P.cross=null;hold(n);n.hit=now;
 const o={cookie:['#d99a4e','#4a2415','#f0c080'],choco:['#ffe9c4','#ff9cc4'],wafer:['#e8b36a','#ff9ec4'],gum:['#ff5fb0','#ffb0da'],drop:['#ffffff','#ffd6ea','#fff2a8'],oreo:['#3a2018','#ffffff'],mac:['#fff','#ffd6ea','#c8f5e2'],cane:['#ffffff','#ff3f6e']}[n.k]||['#fff'];burst(q.b.u,q.b.v,q.b.w+.15,n.k=='drop'?5:7,{c:o,v:2,up:1,s:.12,l:.5});
 SFX.note&&n.k!='cane'?fx('tock'):0;fx('land');if(now-P.last<1.5)comb(up>.2?1:.5);else P.ct=now;P.last=now;P.air=0;P.need=need();queue();
 if(n.k=='jelly'){P.m='jelly';P.jt=0;fx('squish')}if(n.k=='wafer')fx('crack')}
function hold(n){if(n.k=='camp'||n.top)return;if(!(n.left>0))n.left=n.full=Math.max(.75,(STAY[n.k]||99)*SF[n.s]*LK[P.lv]*Math.min(1.4,1+.14*P.sf));n.g=1;n.by=0;n.rest=0;n.warn=0}
function queue(){if(P.q){const q=P.q;P.q=null;if(now-q.t<.4)q.q?act(q.q):swipe(q.du,q.dv)}}
// bir kaydırma: yakında tutunma varsa uzan, yoksa o yöne atla
function swipe(du,dv,far){if(mode!='play'||paused)return 0;if(P.m=='fly'){return leap(du,dv)}if(P.m=='swing'){letgo();return 1}if(P.m!='hang'&&P.m!='stand')return 0;if(P.mv){P.q={du,dv,t:now};return 1}
 if(P.sm||P.rp)return 0;if(P.m=='stand'&&P.n.s==5&&P.n.k=='camp'&&dv>.3&&open5()){P.tl.shoe?shoes(OB.find(o=>o.main)):needT('shoe');return 1}{const o=dv>.3&&nearOb();if(o){const t=pick(du,dv);if(!(t&&t.g.v<o.v0)){P.tl[o.t]?useOb(o):needT(o.t);return 1}}}
 const t=far?null:pick(du,dv);if(t)return reach(t);
 if(P.m=='stand'&&Math.abs(du)>Math.abs(dv)*1.2){walk(du);return 1}
 return leap(du,dv)}
const open5=()=>P.n.guard.o;
function walk(du){P.wk=cl(B.u+Math.sign(du)*1.5,-2.5,2.5);fx('tick')}
// --------- atlayış
function hitHold(u,hv,vv,t,from,pre,lo=0){for(const n of all){if(n.used||n.k=='donut'||Math.abs(n.v-hv)>1.9||n===from&&t<.5||vv>2.4||vv<SL[P.lv]||blocked(n)&&n.k!='camp'||n.br&&n.by>.25)continue;if(n.k=='camp'&&(u>2.9||u<-2.9||vv<-9))continue;
  if(pre?!will(n,t):!perm(n)&&(!n.g||n.o<.65))continue;const dv=hv-top(n);if(Math.abs(u-n.u)<hw(n)+.24+lo&&dv<.3+lo&&dv>-.36-lo)return n}
 for(const n of dons){if(n===from&&t<1)continue;const x=n.ax[0]+Math.sin(n.th)*RL,y=n.ax[1]-Math.cos(n.th)*RL;if(Math.hypot(u-x,hv-y)<.62+lo)return n}
 if(Math.abs(u)<1.75&&hv<VT+.3+lo&&hv>VT-.36-lo&&vv<2.4)return topN;return null}
// ayaklar kamp rafına iner mi
function landOn(v,v1,u){for(const i of L.camps){const n=nodes[i];if(v-SV>=n.v-.02&&v1-SV<n.v&&Math.abs(u)<3)return n}return v-SV>=VT-.02&&v1-SV<VT&&Math.abs(u)<2?topN:null}
function sim(u,v,vu,vv,from,TM=1.6,lo=0){const dt=1/60,path=[],lk=ceil();let t=0,hit=null;while(t<TM){vv-=GR*dt*(vv<0?1.1:1);u+=vu*dt;const v0=v;v+=vv*dt;if(Math.abs(u)>UL){u=Math.sign(u)*UL;vu*=-.6}t+=dt;if(vv>0&&v+HB>lk&&v<lk+.5)vv=-1;path.push([u,v+HB]);hit=vv<0&&landOn(v0,v,u)||hitHold(u,v+HB,vv,t,from,1,lo);if(hit)break}return{path,hit,t}}
// ağ kapalıyken yukarı gitmek isteyene ayı ne istediğini söyler
function shut(dv){const g=P.m=='stand'&&P.n.guard;if(!g||g.o||dv<.4)return 0;g.bp=g.sh=now;fx('nope');const m=NEED[g.s]-have(g.s);if(m>0){say('Bring the bear '+m+' more lollipop'+(m>1?'s':''),2.4);gift(g)}return 1}
const from0=()=>P.m=='fly'?(P.ft<.5?P.from:null):P.n;
// verilen yöne en yakın, bir yere tutunan atlayışı bul
function best(du,dv,pw,cone,pr=.3){const air=P.m=='fly',vm=air?VK:VM,a0=Math.atan2(du,dv),fr=from0();let b=null,bs=-9;const as=cone||AS[P.lv];for(const da of[0,-.1,.1,-.2,.2,-.32,.32,-.45,.45])if(Math.abs(da)<=as)for(const p of pw?[pw,pw-.06,pw+.06,pw-.12,pw+.12,pw-.2,pw+.2]:[1,.88,.76,.64,.52]){if(p>1.02||p<.4||pw&&Math.abs(p-pw)>pr)continue;const a=a0+da,s=vm*p,vu=Math.sin(a)*s,vv=Math.cos(a)*s;if(vv<-4)continue;const r=sim(B.u,B.v,vu,vv,fr,1.5);if(!r.hit)continue;const n=r.hit,gain=n.v-(P.fl||B.v);if(cone&&!air){const hx=n.k=='donut'?n.ax[0]:cl(B.u,n.u-hw(n),n.u+hw(n)),x=hx-B.u,y=n.v-B.v-1;if(dv>.35&&(y<.35||(x*du+y*dv)/Math.hypot(x,y)<.8))continue}let sc=-Math.abs(da)*1.6-(pw?Math.abs(p-pw)*1.5:0)+cl(gain,-3,3)*(dv>.2?.22:.02)-(n===P.from?1.2:0)+(n.k=='donut'?.5:0);if(sc>bs){bs=sc;b={vu,vv,s:r}}}return b}
function leap(du,dv,pw){const air=P.m=='fly';if(mode!='play'||paused||P.mv)return 0;if(!air&&P.m!='hang'&&P.m!='stand')return 0;if(P.sm||P.rp)return 0;if(P.m=='stand'&&P.n.s==5&&P.n.k=='camp'&&open5()){P.tl.shoe?shoes(OB.find(o=>o.main)):needT('shoe');return 1}{const o=!air&&dv>.3&&nearOb();if(o){P.tl[o.t]?useOb(o):needT(o.t);return 1}}if(air&&slick()){P.k=0;fx('slip');pop3('Slippery!',B.u,B.v+1.6);return 0}if(air&&P.k<1&&P.rush<=0){fx('nope');return 0}const l=Math.hypot(du,dv)||1;du/=l;dv/=l;if(shut(dv))return 1;if(!air&&dv<-.35){if(P.m=='hang'){drop(1);return 1}return 0}if(dv<.35)dv=.35;const b=best(du,dv,pw),vm=air?VK:VM,p=pw||.9;return launch(b?b.vu:du*vm*p,b?b.vv:Math.max(dv*vm*p,5))}
function free(){for(const h of H_){if(h.n&&!perm(h.n)){h.n.rest=Math.max(h.n.rest,now+.5)}h.n=null;h.st='free';h.t=-1;h.tn=h.tl=null}P.mv=0;P.q=null;P.sm=null;P.rp=null;ham.visible=false;if(rope)rope.visible=rhk.visible=false}
function launch(vu,vv){const air=P.m=='fly';$('hand').hidden=true;$('tip').classList.remove('on');
 if(air){if(P.rush<=0)P.k--;P.kick=now;P.saved=P.vv<-5||P.hitv;const w=wallW(B.u,B.v-1.2);burst(B.u-vu*.03,B.v-1.25,w+.25,12,{c:['#ffffff','#ffe14a','#ffc6dd'],v:3.6,g:3,s:.24,l:.5,star:1});P.kf=vu<0?1:0;F_[P.kf].k={u:B.u-vu*.05,v:B.v-1.2,w:w+.1};fx('bump');UI.task('air')}
 else{P.from=P.n;P.n=null;P.saved=0;P.air=0;const q=B.feet[vu>0?0:1];burst(q.u,q.v,q.w+.2,6,{c:['#ffffff','#ffd9ec'],v:2,s:.13,l:.5});free()}
 P.hitv=0;P.m='fly';P.ft=0;P.vu=vu;P.vv=vv;P.side=vu<0?0:1;P.need='';fx('jump');fx('vox','j',{p:air?.9:.6,gp:air?.5:1.3});UI.task('leap');return 1}
function drop(why){P.from=P.n;P.n=null;free();P.m='fly';P.ft=.3;P.vu=0;P.vv=why===1?1.5:0;P.need='';P.sv=now;if(why)return;fx('squish');fx('vox','o',{p:.7});once('sv','Quick! Pull back again in mid-air',2.6)}
// --------- havada yakalama
function caught(n,ab){if(ab)return stand(n,1);if(n.k=='camp'||n.top){P.lead=P.side;P.from=null;for(const i of[0,1]){H_[i].n=n;H_[i].b=grip(n,B.hands[i].u)}fx('land');fx('bump');C.sh=.12;if(n.v-P.fl>2)pop3('Great leap!',B.u,B.v+2);P.air=0;comb(1);return mantle(n)}if(n.k=='donut')return grabD(n);const fr=P.from,vs=Math.abs(P.vv),h=n.u<B.u-.1?0:n.u>B.u+.1?1:P.side;P.m='hang';P.n=n;P.lead=h;P.from=null;const g=grip(n,B.hands[h].u*.5+B.u*.5);H_[h]={n,st:'on',t:0,d:.2,a:null,b:g};Object.assign(H_[1-h],{n:null,st:'free',t:-.06});n.left=0;hold(n);P.fl=n.v;P.cross=null;P.k=1;P.sw=.55;P.mv=0;n.hit=now;
 P.vu=cl(P.vu*.9,-4.5,4.5);P.vv=cl(P.vv,-6,1)*.6;C.sh=Math.min(.14,vs*.01);burst(g.u,g.v,g.w+.2,12,{c:['#ffffff','#ffd6ea','#fff2a8'],v:3,up:1,s:.16,l:.6});fx('land');fx('bump');
 if(fr!==n){const dv=n.v-(fr?fr.v:P.fl);if(P.saved&&fr){pop3('Saved!',B.u,B.v+2);comb(2);fx('vox','y',{gp:1})}else if(dv>2.3){pop3('Great leap!',B.u,B.v+2);comb(2);fx('vox','y',{p:.5})}else comb(1)}P.last=now;P.saved=0;P.air=0;P.need=need();
 if(n.k=='jelly'){P.m='jelly';P.jt=0;fx('squish')}}
// ayının yerine basma
function clear(n,u){const g=n.guard;if(!g||Math.abs(u-g.u)>1.05)return u;return g.u-Math.sign(g.u)*1.1}
// --------- kamp: rafa çık, ayakta dinlen
function mantle(n){P.m='mant';P.mt=0;P.n=n;P.need='';P.m0={u:B.u,v:B.v,w:B.w,a:B.a};const u=cl(B.u,-hw(n)+.5,hw(n)-.5);P.mu=clear(n,u);for(const i of[0,1]){const h=H_[i];h.n=n;h.st='mv';h.t=0;h.d=.16+(i==P.lead?0:.14);h.a={...B.hands[i]};h.b=grip(n,u+(i?.36:-.36));h.tn=null;h.tl=null;h.m=1}P.mv=0;fx('vox','j',{p:.8,gp:.6})}
function stand(n,jump){P.m='stand';P.n=n;P.fl=n.v;P.k=1;free();P.wk=clear(n,cl(B.u,-2.5,2.5));P.vu=P.vv=0;P.air=0;P.st=now;if(jump){fx('land');C.sh=.1;P.sq=now;burst(B.u,n.v+.1,n.w+.3,12,{c:['#ffffff','#ffd6ea'],v:3,up:1,s:.16,l:.6})}if(n.top)return win();if(n.i>P.camp)camp(n);else gateTalk(n)}
function camp(n){P.camp=n.i;P.sf=0;UI.task('camp');if(P.hp<3){P.hp++;hearts()}fx('goal');fx('vox','y',{gp:0});pop3('Camp!',0,n.v+3);burst(0,n.v+1,n.w+1,22,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a'],v:6,up:3,g:6,s:.24,l:1});gateTalk(n)}
function gateTalk(n){const g=n.guard;if(!g||g.o)return;if(have(g.s)>=NEED[g.s])setTimeout(()=>{if(mode=='play'&&!g.o)openG(g)},450);else{const m=NEED[g.s]-have(g.s);say('The bear wants '+m+' more lollipop'+(m>1?'s':'')+'. Here, catch!',3.4);g.sh=now;gift(g)}}
function hintCamp(n){if(n.s==2)once('s2','Red bears: land on their heads to bounce!',4);if(n.s==3)once('s3','Chocolate slides in and out',3.5);if(n.s==4)once('s4','Watch out for giant gumballs',3);if(n.s==5)once('s5','Aim up: spiked shoes for the ice',5)}
// eksik lolipopları ayı rafın üstüne atar: yürü ve topla
function gift(g){const n=g.n,left=lol.filter(l=>!l.got&&l.x&&l.s==g.s).length;let k=NEED[g.s]-have(g.s)-left;const us=[-2.3,-1.25,-.3,.7,1.2,2.2].filter(u=>Math.abs(u-g.u)>.8&&Math.abs(u-B.u)>.6);for(let i=0;i<k;i++){const u=us[(i*2+(i*2>=us.length?1:0))%us.length]??0,l=lolly(u,n.v+1.55+(i%2)*.25,n.w+.25,lol.length);l.s=g.s;l.x=1;l.bt=now+.3+i*.18;l.bu=g.u;l.bv=n.v+1.2;lol.push(l)}if(k>0){fx('whoosh');fx('gift')}}
function need(){return''}
// --------- donut salıncağı
function grabD(n){P.m='swing';P.d=n;P.from=n;P.n=null;free();n.tv=cl(P.vu/RL*.9,-2,2)||.6;P.sw=0;P.air=0;P.k=1;fx('pop');fx('vox','y',{gp:.6});pop3('Swing!',B.u,B.v+2);burst(B.u,B.v+HB,n.w+.3,10,{c:['#ff6fb5','#ffe14a','#fff'],v:3,s:.18});say('Tap to let go!',2.5);comb(2);P.fl=n.v-1;if(!n.gv){n.gv=1;gain('shoe')}}
function letgo(){if(P.m!='swing')return;$('tip').classList.remove('on');const d=P.d,sp=d.tv*(RL+1.2);P.m='fly';P.ft=0;P.k=1;P.from=d;P.air=0;P.saved=0;P.vu=cl(sp*.9,-6.5,6.5);P.vv=10.6+Math.min(2,Math.abs(sp)*.3);P.side=P.vu<0?0:1;
 // iyi anda bırakınca en yakın tutunmaya doğru düzelt
 let b=null,bs=-9;for(let k=-4;k<=4;k++)for(const q of[0,1,-1.2]){const vu=P.vu+k*.7,vv=P.vv+q,r=sim(B.u,B.v,vu,vv,d,1.7);if(r.hit&&r.hit!==d&&r.hit.v>d.v-.5){const s=r.hit.v*.15-Math.abs(k)*.25;if(s>bs){bs=s;b=[vu,vv]}}}if(b)[P.vu,P.vv]=b;fx('zip');fx('vox','y',{gp:1});pop3(Math.abs(sp)>3?'Wheee!':'Hop!',B.u,B.v+2)}
function shoes(o){P.iz=o;P.cross=null;P.m='ice';P.iv=0;P.tu=0;P.need='';fx('zip');fx('boost');P.ph=0;P.hit=-9;ballT=o.main?.9:.35;say('Slide your finger to steer',3);$('hand').hidden=true;P.n=null;free();pop3('Spikes on!',B.u,B.v+2)}
// --------- aletleri kullan
function useOb(o){if(mode!='play'||paused||P.sm||P.rp)return;if(!P.tl[o.t])return needT(o.t);if(o.t=='shoe')return shoes(o);if(o.t=='rope'){const A=P.m=='stand'?{u:B.u,v:B.v+.9}:anchor(),x=ringU(o,.3)-A.u,y=o.y-A.v,l=Math.hypot(x,y);return toss(o,x/l,y/l)}
 if(P.m!='hang'||P.mv)return;const h=handFree();P.sm={o,h,sw:-1,hp:o.hp??(o.hp=4),t:0};H_[h].st='ham';say('Tap, tap, tap!',3);smack()}
// bir eli boşa çıkar
function handFree(){const h=1-P.lead,l=H_[P.lead];H_[h].n=null;H_[h].tn=H_[h].tl=null;if(l.n&&!perm(l.n))l.n.left=Math.max(l.n.left,l.n.full*.6);return h}
function smack(){const m=P.sm;if(!m||m.sw>=0&&m.sw<.2)return;m.sw=0;m.hit=0;fx('whoosh')}
function smash(m){const o=m.o,u=cl(B.hands[m.h].u,-2.6,2.6);o.hp=--m.hp;o.sh=now;C.sh=.22;fx('bonk');fx('crack');const near=o.cr.filter(c=>!c.f).sort((a,b)=>Math.abs(a.u-u)-Math.abs(b.u-u)),all_=m.hp<=0;for(const c of all_?near:near.slice(0,3)){c.f=1;c.x=(c.u-u)*(all_?1.4:2)+(rnd()-.5)*3;c.y=3+rnd()*5;c.z=4+rnd()*5;c.r=[rnd()*9-4,rnd()*9-4,rnd()*9-4];c.t=now}
 burst(u,o.v0+.3,o.cr[0].w+.6,all_?40:14,{c:['#ff8fd0','#7fd8ff','#ffffff','#ffe14a'],v:all_?9:5,g:9,s:all_?.34:.26,l:all_?1:.6});
 if(all_){o.done=1;for(const n of o.ns||[])n.used=0;P.tl.ham--;tools();P.sm=null;H_[m.h].st='free';H_[m.h].t=0;ham.visible=false;fx('party');fx('vox','y',{gp:0});pop3('SMASH!',u,o.v0+1);addCoins(10);comb(4);C.sh=.35;$('tip').classList.remove('on')}else pop3(['','One more!','Crack!','Bam!'][m.hp]||'Bam!',u+(rnd()-.5),o.v0+.9)}
// --------- ip: kancayı hareketli altın halkaya at, sonra ipe tırman
const ringU=(o,t=0)=>(o.u||0)+Math.sin((now+t)*(1+P.lv*.22)+o.v0)*(.9+P.lv*.2);
const rope=M(new T.CylinderGeometry(.05,.05,1,8),std('#e01f4f',.3)),rhk=M(new T.TubeGeometry(new T.CatmullRomCurve3([[0,-.2,0],[0,.1,0],[.16,.26,0],[.3,.1,0],[.24,-.06,0]].map(p=>new T.Vector3(...p))),26,.05,8),std('#dfe6ff',.18,{metalness:.5}));rope.visible=rhk.visible=false;scene.add(rope,rhk);
function rod(a,b){const d=new T.Vector3(b.u-a.u,b.v-a.v,b.w-a.w),l=d.length()||.01;rope.visible=rhk.visible=true;rope.position.set((a.u+b.u)/2,(a.v+b.v)/2,(a.w+b.w)/2);rope.scale.set(1,l,1);rope.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.divideScalar(l));rhk.position.set(b.u,b.v,b.w);rhk.quaternion.copy(rope.quaternion)}
const TS=15;function throwAt(o,du,dv){const A=P.m=='stand'?{u:B.u,v:B.v+.9}:anchor(),path=[];let hit=0;for(let i=0;i<44;i++){const t=i/44*.62,x=A.u+du*TS*t,y=A.v+dv*TS*t-2*t*t;path.push([x,y]);if(Math.hypot(x-ringU(o,t),y-o.y)<.55){hit=1;break}}return{path,hit}}
function toss(o,du,dv){if(P.sm||P.rp||P.mv)return;const A=P.m=='stand'?{u:B.u,v:B.v+.9}:anchor(),h=P.m=='stand'?1:handFree();if(P.m=='hang')H_[h].st='ham';P.rp={o,h,t:0,u:A.u,v:A.v,x:du*TS,y:dv*TS};fx('whoosh');fx('vox','j',{p:.7})}
function ropeStep(dt){const r=P.rp;if(!r)return;if(P.m=='zip')return;r.t+=dt;const a={u:B.hands[r.h].u,v:B.hands[r.h].v+.1,w:B.hands[r.h].w};if(r.back){r.back+=dt*4;const k=Math.min(1,r.back);rod(a,{u:lerp(r.u,a.u,k),v:lerp(r.v,a.v,k),w:r.o.w});if(k>=1){P.rp=null;rope.visible=rhk.visible=false;if(H_[r.h].st=='ham'){H_[r.h].st='free';H_[r.h].t=0}}return}
 r.u+=r.x*dt;r.y-=4*dt;r.v+=r.y*dt;rod(a,{u:r.u,v:r.v,w:lerp(a.w,r.o.w,Math.min(1,r.t*4))});
 if(Math.hypot(r.u-ringU(r.o),r.v-r.o.y)<.58){const o=r.o;fx('pop');fx('tock');pop3('Hooked!',r.u,r.v+.8);burst(r.u,r.v,o.w+.3,16,{c:['#ffe14a','#fff'],v:4,g:3,s:.3,l:.5,star:1});P.tl.rope--;tools();P.n=null;free();P.m='zip';P.zp={o,L:Math.hypot(B.u-ringU(o),B.v+.9-o.y),th:Math.atan2(B.u-ringU(o),o.y-B.v-.9),tv:0,ph:0};P.tu=0;comb(2);return}
 if(r.t>.62){r.back=.01;fx('nope');pop3('Missed!',r.u,r.v);if(H_[P.lead].n&&!perm(H_[P.lead].n))H_[P.lead].n.left=Math.max(H_[P.lead].n.left,1)}}
function zip(dt){const z=P.zp,o=z.o,hu=ringU(o),hu0=ringU(o,-.02);z.L-=dt*(P.rush>0?6:4);z.tv+=(-14/Math.max(1.4,z.L)*Math.sin(z.th)-z.tv*.5+cl(P.tu||0,-2,2)*.9)*dt;z.th=cl(z.th+z.tv*dt,-.9,.9);const s=Math.sin(z.th),c=Math.cos(z.th),e=1-Math.exp(-dt*16),x=hu+s*(z.L+.9),y=o.y-c*(z.L+.9);P.vu=(x-B.u)*6;B.u=lerp(B.u,x,e);B.v=lerp(B.v,y,e);B.w=lerp(B.w,out(B.u,B.v,-1.2,1.3,0)+.62,1-Math.exp(-dt*9));B.a=lerp(B.a,z.th*.9,e);P.fl=Math.min(B.v,o.v0);z.ph+=dt*(P.rush>0?15:11);mx('pi',-.08,dt);mx('ya',Math.sin(z.ph)*.18,dt);mx('tw',Math.sin(z.ph)*.3,dt,20);mx('hr',-Math.sin(z.ph)*.2,dt,20);lookAt({u:hu,v:o.y+1},dt);B.sy=lerp(B.sy,1,.2);B.sx=lerp(B.sx,1,.2);
 const ow=B.w+.05;for(const i of[0,1]){const q=Math.sin(z.ph+(i?0:3.14)),d=.95+q*.28;handTo(i,{u:B.u-s*d,v:B.v+c*d,w:ow},dt,40);B.hands[i].g=1;const f=B.feet[i],k=-1.15+q*.28;f.u=lerp(f.u,B.u-s*k+(i?.13:-.13),e);f.v=lerp(f.v,B.v+c*k,e);f.w=lerp(f.w,ow+.05,e);f.d=.5;F_[i].st='on';F_[i].n=null;F_[i].sl=1}
 rod({u:B.u+s*1.3,v:B.v-c*1.3,w:ow},{u:hu,v:o.y,w:o.w});if((z.ph/3.14|0)!=z.ps){z.ps=z.ph/3.14|0;fx('tick')}near_(.95);
 if(z.L<.75){rope.visible=rhk.visible=false;P.rp=null;P.cross=o;P.from=null;P.m='fly';P.ft=0;P.k=1;P.air=0;P.saved=0;P.vu=0;P.vv=11;const b=best(0,1);if(b){P.vu=b.vu;P.vv=b.vv}P.side=P.vu<0?0:1;fx('jump');fx('vox','y',{gp:0});pop3('Hop!',B.u,B.v+2)}}
function near_(r){for(const l of lol)if(!l.got&&!(now<l.bt+.45)&&Math.abs(l.u-B.u)<r&&Math.abs(l.v-B.v-.3)<r+.5)takeL(l)}
function bad(){fx('nope')}
function tools(){for(const t of['ham','rope','shoe']){const e=$('t'+t),n=P.tl[t];e.classList.toggle('show',n>0);e.querySelector('b').textContent=n;e.querySelector('b').hidden=n<2}for(const s of spk)s.visible=P.tl.shoe>0}
// --------- puan, yazı
function say(t,d=2.6){const b=$('tip');b.textContent=t;b.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove('on'),d*1000)}
const told={};const once=(k,t,d)=>{if(!told[k]){told[k]=1;say(t,d)}};
function pop3(t,u,v){const e=document.createElement('div');e.className='wd';e.textContent=t;e.style.setProperty('--r',(rnd()*12-6)+'deg');const p=scr(u,v);e.style.left=cl(p[0],60,W-60)+'px';e.style.top=cl(p[1],150,H-120)+'px';$('fx').append(e);setTimeout(()=>e.remove(),900)}
const v3=new T.Vector3();function scr(u,v,w=3.2){v3.set(u,v,w).project(cam);return[(v3.x*.5+.5)*W,(.5-v3.y*.5)*H]}
function unscr(x,y,w=3.2){v3.set(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position);const t=(w-cam.position.z)/v3.z;return[cam.position.x+v3.x*t,cam.position.y+v3.y*t]}
function addCoins(n){P.coins+=n;$('cn').textContent=P.coins;const e=$('cn').parentNode;e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')}
const CM=20,mult=()=>P.rush>0?3:1+Math.min(2,P.combo/6|0);
function gauge(){$('cx').textContent='x'+mult();$('cb').style.width=(P.rush>0?P.rush/7:P.combo/CM)*100+'%';$('cmb').classList.toggle('ru',P.rush>0);$('cmb').classList.toggle('on',P.rush>0||P.combo>1);SFX.heat?.(P.rush>0?1:P.combo/CM)}
function comb(d){if(P.rush>0)return;P.combo=cl(P.combo+d,0,CM);P.ct=now;if(P.combo>=CM)rush();gauge()}
function rush(){P.rush=7;P.combo=0;P.k=2;$('rush').hidden=false;fx('party');fx('boost');fx('vox','y',{gp:0});UI.task('rush');burst(B.u,B.v,B.w+.6,40,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a','#8a4ff0'],v:8,g:2,s:.34,l:1,star:1});C.sh=.2}
function take(c){c.got=1;c.t=now;fx('pick');addCoins(mult());UI.task('coin',mult())}
// ---- düşme
function fall(){if(P.m=='fall')return;P.m='fall';P.ft=0;P.vv=Math.min(P.vv,-5);P.combo=0;P.rush=0;$('rush').hidden=true;gauge();P.falls++;P.sf++;P.hp--;hearts();fx('vox','o',{gp:0});fx('slip');A=null;R1.visible=false}
function over(){mode='over';$('hud').hidden=true;$('tip').classList.remove('on');respawn();P.combo=0;gauge();const h=Math.round(Math.max(0,(nodes[P.camp].v-V0))/(VT-V0)*320);$('o1').textContent=h+' m';$('o2').textContent=P.tot;$('o3').textContent=P.coins;$('cont').disabled=P.coins<50;$('over').hidden=false;fx('lose')}
function cont(){if(P.coins<50)return;P.coins-=50;$('cn').textContent=P.coins;P.hp=3;hearts();iris(()=>{$('over').hidden=true;$('hud').hidden=false;mode='play';respawn()})}
function respawn(){const n=nodes[P.camp];for(const l of lol)if(l.home&&l.v>n.v&&!P.tl[l.tool])l.got=0;for(const q of nodes)if(q.k=='donut'&&q.v>n.v&&!P.tl.shoe)q.gv=0;for(const q of all){q.rest=0;q.left=0}for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}ballT=5;put(n);fd=n.v-7;P.fg=3;C.v=B.v+1.6;C.u=0}
function put(n){A=null;P.slow=1;P.vu=P.vv=P.va=0;P.sw=0;if(n.k=='camp'){B.u=n.guard?(n.guard.u>0?-.4:.4):0;B.v=n.v+SV;B.w=standW(n,B.u);B.a=0;stand(n);P.wk=B.u;for(const i of[0,1])Object.assign(B.feet[i],{u:B.u+(i?.2:-.2),v:n.v-SD,w:Math.min(B.w-.05,n.w+.45),d:0}),F_[i].st='on',Object.assign(B.hands[i],{u:B.u+(i?.42:-.42),v:B.v-.38,w:B.w,g:.2})}
 else{B.u=n.u;B.v=top(n)-HB+.1;B.w=wallW(B.u,B.v)+.7;P.m='fly';P.from=null;P.vu=P.vv=0;P.ft=1;P.side=1;caught(n);for(const i of[0,1]){const g=grip(n,n.u,(i?.2:-.2));Object.assign(B.hands[i],g);H_[i]={n,st:'on',t:0,d:.1,b:g};const f=B.feet[i];f.u=B.u+(i?.35:-.35);f.v=B.v-1.3;f.w=wallW(f.u,f.v)}}
 P.sec=n.k=='camp'?(n.guard&&!n.guard.o?n.guard.s:n.s):n.s;P.last=-9;lolHud();tools()}
function iris(f){const e=$('iris');e.classList.add('on');setTimeout(()=>{f();e.classList.remove('on')},360)}

// ================= beden
function out(u,v,lo,hi,hd=1){let m=-9;for(let y=lo;y<=hi+.01;y+=.25)for(const x of[-.42,-.2,0,.2,.42])m=Math.max(m,wallW(u+x,v+y));
 if(hd)for(const h of all){if(h.k=='camp'||h.k=='donut'||h.used||h.o<.3||h.v<v+lo-.3||h.v>v+hi+.35)continue;const d=Math.abs(h.u-u)-(HW[h.k]||.3);if(d<.5)m=Math.max(m,h.w+(h.k=='drop'?.3:(OUT[h.k]||.3)+.42)*sm((.5-d)/.3))}return m}
function spring(tu,tv,tw,ta,dt,k,c){const a=Math.exp(-dt*11);P.vu+=((tu-B.u)*k-P.vu*c)*dt;P.vv+=((tv-B.v)*k-P.vv*c)*dt;B.u+=P.vu*dt;B.v+=P.vv*dt;B.w=lerp(tw,B.w,a);P.va+=((ta-B.a)*100-P.va*13)*dt;B.a+=P.va*dt}
const mx=(k,v,dt,s=12)=>B[k]=lerp(B[k]||0,v,1-Math.exp(-dt*s));
// omuzların eli tutabilmesi için bedeni yerine çek
function fit(t,hs){for(let it=0;it<5;it++)for(const q of hs){const s=q.i?.3:-.3,x=q.u-(t.u+s),y=q.v-(t.v+.55),d=Math.hypot(x,y),m=ARM*q.m;if(d>m){const k=(d-m)/d*q.k;t.u+=x*k;t.v+=y*k}if(d<.34&&y>-.2){t.v-=(.34-d)*.5*q.k}}return t}
let lookT={u:0,v:0};
function feet(dt,mode2){// planlı adım: ayak basılı kalır, uzaklaşınca kalkıp yeni yere basar
 for(const i of[0,1]){const f=B.feet[i],q=F_[i],o=F_[1-i],s=i?1:-1,hi=P.mv?(P.mv-1==i?-.12:.2):(P.lead==i?.1:-.06);let x=B.u+s*(.36+(P.chg||0)*.08)+(P.mv?-s*.03:0)+P.vu*.05,y=B.v-1.2+hi+(P.chg||0)*.3;let fh=null,bd=.5;
  for(const n of all){if(n.used||n.k=='donut'||n.k=='camp'||n.o<.75||!n.g||n.br&&n.by>.2||n===P.n)continue;const d=Math.hypot(Math.max(0,Math.abs(n.u-x)-hw(n)),(top(n)-y)*.9);if(d<bd&&top(n)<B.v-.72){bd=d;fh=n}}
  const tx=fh?cl(x,fh.u-hw(fh)*.7,fh.u+hw(fh)*.7):x,ty=fh?top(fh):y,tw=fh?fh.w+(OUT[fh.k]||.1)*.9+.06:wallW(x,y)+.02;
  const dx=f.u-J.hip[i].x,dy=f.v-J.hip[i].y,far=Math.hypot(f.u-tx,f.v-ty),str=Math.hypot(dx,dy)>LEG*1.04||dy>-.25;
  if(q.st=='mv'){q.t+=dt/(P.rush>0?.11:.16);const t=Math.min(1,q.t),e=eio(t);f.u=lerp(q.a.u,q.b.u,e);f.v=lerp(q.a.v,q.b.v,e)+Math.sin(t*3.14)*.12;f.w=lerp(q.a.w,q.b.w,e)+Math.sin(t*3.14)*.3;f.d=lerp(f.d||0,q.b.n?0:.28,.3);f.kn=.3*Math.sin(t*3.14);if(t>=1){q.st='on';q.n=q.b.n;if(mode=='play'&&!P.mute){burst(f.u,f.v,f.w+.1,2,{c:['#fff','#ffd6ea'],v:1,s:.09,l:.4});fx('tick')}}}
  else{if(q.n&&(q.n.o<.6||q.n.used))q.n=null,q.sl=1;if((far>.42||str||q.sl)&&(o.st!='mv'||str&&q.hg>.12)){q.st='mv';q.t=0;q.sl=0;q.a={u:f.u,v:f.v,w:f.w};q.b={u:tx,v:ty,w:tw,n:fh}}q.hg=str?(q.hg||0)+dt:0;f.kn=0}}}
function dangle(dt,k=14){for(const i of[0,1]){const f=B.feet[i],s=i?1:-1,e=1-Math.exp(-dt*k),c=Math.cos(B.a),z=Math.sin(B.a),x=s*.2-P.vu*.07,y=-1.5+(i?.1:0);f.u+=(B.u+x*c-y*z-f.u)*e;f.v+=(B.v+x*z+y*c-f.v)*e;f.w+=(B.w+.12-f.w)*e;f.d=lerp(f.d||0,.85,e);f.kn=0;F_[i].st='on';F_[i].n=null;F_[i].sl=1}}
function handTo(i,g,dt,k=26){const h=B.hands[i],e=1-Math.exp(-dt*k);h.u+=(g.u-h.u)*e;h.v+=(g.v-h.v)*e;h.w+=(g.w-h.w)*e}
function body(dt){const ST=P.m=='stand';
 if(P.m=='hang'||ST){
  // eller
  const q=P.m=='hang'&&aim();P.chg=lerp(P.chg||0,q?q.p:0,1-Math.exp(-dt*16));
  for(const i of[0,1]){const h=H_[i],b=B.hands[i];
   if(h.st=='mv'){h.t+=dt;if(!h.a){h.a={u:b.u,v:b.v,w:b.w}}const wt=ST?cl(h.d-.26,0,9):0,t=cl((h.t-wt)/(h.d-wt),0,1),e=eio(t);if(h.tn&&!h.tn.top)h.b=grip(h.tn,h.b.u);if(t>0){if(t<.05)h.a={u:b.u,v:b.v,w:b.w};b.u=lerp(h.a.u,h.b.u,e);b.v=lerp(h.a.v,h.b.v,e);b.w=lerp(h.a.w,h.b.w,e)+Math.sin(t*3.14)*.22;b.g=t>.75?1:.1}if(h.t>=h.d)grabbed(i);if(P.m!='hang'&&P.m!='stand')return}
   else if(h.st=='on'&&h.n){if(h.n.k!='camp')h.b=grip(h.n,h.b.u);handTo(i,h.b,dt,40);b.g=1;const n=h.n;if(!perm(n)&&P.rush<=0&&!q&&n.left<n.full*.3){b.u+=Math.sin(now*50+i)*.012}}
   else if(h.st=='ham')hamHand(i,dt);
   else if(!ST&&!(P.sm||P.rp&&h.st=='ham')){// boştaki el: yakındaki bir tutunmaya ya da aynı yere tutunur
    h.t+=dt;if(P.mv-1!=i){const a=H_[P.lead],s=i?1:-1;if(a.n&&h.t>.1){let bn=null,bd=.95;for(const n of all){if(n===a.n||n.used||n.k=='donut'||n.k=='camp'||n.o<.8||!n.g||n.br&&n.by>.2||n.rest>now||cyc(n,0)>cyE(n)-.8)continue;const g=grip(n,a.b.u+s*.5),d=Math.hypot(g.u-a.b.u,g.v-a.b.v);if((g.u-a.b.u)*s>-.1&&g.v<a.b.v+.25&&g.v>a.b.v-1.1&&d<bd){bd=d;bn=n}}
      const n=bn||a.n;h.n=n;h.st='on';h.b=bn?grip(n,a.b.u+s*.5):grip(n,a.b.u,s*Math.min(.3,hw(n)));if(!bn&&hw(n)>.3&&Math.abs(h.b.u-a.b.u)<.2)a.b=grip(n,a.b.u-s*.2);if(bn)hold(n)}
     else{handTo(i,{u:B.u+s*.5,v:B.v-.1,w:B.w+.2},dt,12);b.g=.1}}}
   else{const s=i?1:-1;h.t+=dt;idleHand(i,s,dt)}}
  // süre
  if(P.m=='hang'){const L_=H_[P.lead];for(const i of[0,1]){const h=H_[i],n=h.n;if(!n||h.st!='on'||perm(n))continue;if(i==1&&H_[0].n===n&&H_[0].st=='on')continue;if(P.rush<=0&&!P.sm&&!P.rp)n.left-=dt;if(n.left<n.full*.3&&!n.warn){n.warn=1;fx('tock')}
     if(n.left<=0){n.g=0;n.rest=now+1.5;for(const x of H_)if(x.n===n&&x.st=='on'){x.n=null;x.st='free';x.t=-.12}fx('squish')}}
   if(!P.mv&&P.m=='hang'){const a=H_[P.lead],o=H_[1-P.lead];if(!a.n){if(o.n&&o.st=='on'){P.lead=1-P.lead;P.n=o.n;P.fl=o.n.v;P.sw=.5;pop3('One hand!',B.u,B.v+1.9);fx('vox','o',{p:.6})}else{drop();return}}}
   else if(P.m=='hang'&&!H_[P.lead].n&&H_[2-P.mv]&&!H_[2-P.mv].n){/* iki el de havada: uzanan el yetişmeli */}}
  if(ST)standing(dt);else{hanging(dt,q);poke()}if(P.m=='hang')for(const l of lol)if(l.tool&&!l.got&&!(now<l.bt+.5)&&Math.hypot(l.u-B.u,l.v-B.v-.5)<1.05)takeL(l)}
 if(P.rp)ropeStep(dt);if(P.m=='zip')zip(dt);
 if(P.m=='mant')mant(dt);if(P.m=='jelly')jel(dt);if(P.m=='fly')fly(dt);if(P.m=='swing')swing(dt);if(P.m=='ice')iceStep(dt);if(P.m=='fall')falling(dt)}
function poke(){if(P.lv<1||P.rush>0||now<P.bk)return;for(const n of nodes){if(!n.br||n.by<.75||held(n)||Math.abs(n.v-B.v)>2)continue;const dx=B.u-n.u;if(Math.abs(dx)<.72&&B.v+.75>n.v-.6&&B.v-.8<n.v+.35){P.bk=now+1.2;drop(1);P.ft=.1;P.vu=(dx>=0?1:-1)*3;P.vv=2.6;P.hitv=1;P.k=Math.max(1,P.k);comb(-4);fx('bonk');fx('vox','o',{gp:0});C.sh=.25;once('sv','Quick! Pull back again in mid-air',2.6);return}}}
function hanging(dt,q){const a=H_[P.lead],o=H_[1-P.lead],mv=P.mv?H_[P.mv-1]:null,hs=[],la=a.b||B.hands[P.lead];let t;
 const two=o.n&&o.st=='on',s=P.lead?1:-1;
 if(mv){const g=mv.b,e=sm(mv.t/mv.d*1.25);t={u:lerp(B.u,(la.u*.55+g.u*.45)-(mv===H_[1]?.1:-.1),.9),v:lerp(la.v-1.15,Math.min(g.v-.72,la.v+.25),e)};hs.push({i:P.lead,u:la.u,v:la.v,m:.99,k:1});hs.push({i:P.mv-1,u:g.u,v:g.v,m:.97,k:e});P.tws=lerp(P.tws||0,(P.mv-1?1:-1)*.34,.25)}
 else if(two){const same=o.n===a.n;t={u:la.u*.55+o.b.u*.45-s*.04,v:Math.max(la.v,o.b.v)-(same?1.47:1.24)};hs.push({i:P.lead,u:la.u,v:la.v,m:same?1:.95,k:1},{i:1-P.lead,u:o.b.u,v:o.b.v,m:.98,k:.8});P.tws=lerp(P.tws||0,s*.08,.1)}
 else{t={u:la.u-s*.28,v:la.v-1.38};hs.push({i:P.lead,u:la.u,v:la.v,m:.98,k:1});P.tws=lerp(P.tws||0,s*.3,.1)}
 if(q){const l=Math.hypot(q.vu,q.vv);t.u-=q.vu/l*q.p*.42;t.v-=q.p*.38;for(const x of hs)x.m=1.02}
 if(P.sm){t.v=Math.min(P.sm.o.v0-1.95,la.v-.5);P.tws=(P.sm.h?1:-1)*.3}
 fit(t,hs);const br=Math.sin(now*2.3)*.018,ww=Math.max(wallW(t.u,t.v),out(t.u,t.v,-.75,1.5)-.38),warn=P.n&&!perm(P.n)&&P.rush<=0&&P.n.left<P.n.full*.3;
 P.sw=Math.max(0,(P.sw||0)-dt);const sw=P.sw>0,ta=cl((la.u-t.u)*-.1+(mv?(mv.b.u-B.u)*-.16:0)+(sw?-P.vu*.05:0),-.4,.4)+(q?-q.vu*.012:0);
 spring(t.u+(warn?Math.sin(now*46)*.02:0),t.v+br,ww+.82+(P.chg||0)*.15+(sw?.2:0)-(mv?.04:0),ta,dt,sw?62:mv?240:130,sw?6.5:mv?24:17);
 const fy=(B.feet[0].v-B.feet[1].v);mx('tw',P.tws||0,dt);mx('hr',cl(-fy*.35,-.3,.3),dt);mx('pi',-.1-(P.chg||0)*.22+(sw?.2:0),dt);mx('ya',(mv?(P.mv-1?-.14:.14):0)+(two?0:s*-.2),dt);mx('pp',-.12,dt);
 // bakış: uzandığı yere, boştayken yukarıdaki yola
 const g=mv?mv.b:q&&A&&A.s&&A.s.hit?{u:A.s.hit.u,v:A.s.hit.v}:{u:B.u+Math.sin(now*.8)*1.1,v:B.v+2.4};lookAt(g,dt);
 B.sy=lerp(B.sy,1+(mv?.03:0)-(P.chg||0)*.05,.2);B.sx=lerp(B.sx,1+(P.chg||0)*.04,.2);
 if(sw&&P.sw>.2)dangle(dt);else feet(dt)}
function lookAt(g,dt,s=10){const x=g.u-B.u,y=g.v-(B.v+.9);mx('hy',cl(-x*.34,-.62,.62),dt,s);mx('hp',cl(-.06-y*.13,-.42,.3),dt,s);mx('hz',cl(-x*.08,-.16,.16)-B.a*.4,dt,s)}
function idleHand(i,s,dt){const t=now-(P.st||0),b=B.hands[i],ph=(t+i)%7;let g={u:B.u+s*.42,v:B.v-.38+Math.sin(now*2.2+i)*.02,w:B.w+.08};b.g=.25;if(P.wking){g.v=B.v-.25;g.w=B.w+Math.sin(now*11+(i?0:3.14))*.3;g.u=B.u+s*.36}else if(i==1&&t%9>2&&t%9<4.6&&P.m=='stand'&&mode!='win'){g={u:B.u+.2,v:B.v+.98,w:B.w-.34};b.g=.05}handTo(i,g,dt,13)}
// rafta duruş derinliği: kaya, çıkıntı ve halatın önünde
const SD=.15;function standW(n,u){if(n.top)return n.w-.1;let m=out(u,n.v,.4,3.1)+.4;if(n.guard&&!n.guard.o)m=Math.max(m,wallW(u,n.v+2.5)+1.02);return cl(m,n.w-.05,n.w+1.15)}
// rafta ayakta: kaydırınca yürür, yukarı kaydırınca uzanır
function standing(dt){const n=P.n,mv=P.mv?H_[P.mv-1]:null,tu=mv?cl(mv.b.u-(P.mv-1?.28:-.28),-2.6,2.6):cl(P.wk??B.u,-2.55,2.55),d=tu-B.u,sp=P.rush>0?7:5;const st=cl(d*9,-sp,sp);P.wking=Math.abs(d)>.06;B.u+=Math.abs(d)<.02?d:st*dt;const up=mv?sm((mv.t/mv.d-.35)/.65):0,sq=P.sq&&now-P.sq<.3?Math.sin((now-P.sq)/.3*3.14)*.2:0,bob=P.wking?Math.abs(Math.sin(now*11))*.05:Math.sin(now*2.2)*.012;
 B.v=lerp(B.v,n.v+SV-SD+bob-sq-(P.chg||0)*.3+up*cl(mv?mv.b.v-n.v-2.72:0,0,.42),1-Math.exp(-dt*22));P.vu=P.vv=P.va=0;B.w=lerp(B.w,standW(n,B.u),1-Math.exp(-dt*11));B.a=lerp(B.a,P.wking?-Math.sign(d)*.07:0,.15);mx('tw',mv?(P.mv-1?.3:-.3):0,dt);mx('hr',0,dt);mx('pi',0,dt);mx('pp',0,dt);mx('ya',P.wking?-Math.sign(d)*1.05:Math.sin(now*.5)*.12,dt,9);B.sy=lerp(B.sy,1,.2);B.sx=lerp(B.sx,1,.2);
 lookAt(mv?mv.b:P.wking?{u:tu,v:B.v+1}:{u:B.u+Math.sin(now*.6)*1.4,v:B.v+2.8},dt);
 for(const i of[0,1]){const f=B.feet[i],s=i?1:-1;if(P.wking){const p=now*11+(i?0:3.14),x=B.u+Math.sign(d)*Math.sin(p)*.3;f.u=x;f.v=n.v-SD+Math.max(0,Math.cos(p))*.2;f.w=Math.min(B.w-.05,n.w+.45)+s*.07;f.d=.0}else{const e=1-Math.exp(-dt*16);f.u+=(B.u+s*.2-f.u)*e;f.v+=(n.v-SD+(up>.2?up*.06:0)-f.v)*e;f.w+=(Math.min(B.w-.05,n.w+.45)-f.w)*e;f.d=lerp(f.d||0,up*.5,e)}f.kn=0;F_[i].st='on';F_[i].sl=1}
 if(P.wking&&(now*11/3.14|0)!=P.wp){P.wp=now*11/3.14|0;fx('tick')}
 {const q=aim();P.chg=lerp(P.chg||0,q&&A.s&&A.s.k!='walk'?q.p:0,1-Math.exp(-dt*16))}
 for(const l of lol)if(!l.got&&!(now<l.bt+.45)&&Math.abs(l.u-B.u)<.6&&Math.abs(l.v-B.v)<1.1)takeL(l)}
// rafa tırmanış: kollarla itip yukarı çıkar, önce bir ayak, sonra öteki
function mant(dt){P.mt+=dt/.78;const t=Math.min(1,P.mt),n=P.n,a=P.m0,e=eio(cl(t*1.1,0,1)),y=n.v+SV-SD,zw=standW(n,P.mu),zf=Math.min(zw-.05,n.w+.45);
 B.u=lerp(a.u,P.mu,e);B.v=lerp(a.v,y,e);B.w=lerp(Math.max(a.w,n.w+.6),zw,sm((t-.45)/.5))+Math.sin(t*3.14)*.2;B.a=lerp(a.a,0,e)+Math.sin(t*6.28)*.06;mx('pi',t<.75?-.62*Math.sin(t*4):0,dt,16);mx('tw',Math.sin(t*6.28)*.15,dt);mx('hr',t<.7?(P.lead?.3:-.3):0,dt);mx('ya',0,dt);lookAt({u:B.u,v:B.v+(t<.6?1:2.6)},dt);
 for(const i of[0,1]){const h=H_[i],s=i?1:-1,b=B.hands[i];h.t+=dt;if(t<.72){const q=cl(h.t/h.d,0,1),k=eio(q);b.u=lerp(h.a.u,h.b.u,k);b.v=lerp(h.a.v,h.b.v,k);b.w=lerp(h.a.w,h.b.w,k)+Math.sin(q*3.14)*.15;b.g=q>.7?1:.2}else idleHand(i,s,dt);
  const f=B.feet[i],fs=i==P.lead?.3:.56,k=cl((t-fs)/.3,0,1);if(k>0){if(!h.f0)h.f0={...f};const z=eio(k);f.u=lerp(h.f0.u,P.mu+s*.2,z);f.v=lerp(h.f0.v,n.v-SD,z)+Math.sin(k*3.14)*.28;f.w=lerp(h.f0.w,zf,z)+Math.sin(k*3.14)*.4;f.d=lerp(f.d||0,0,.2)}else{f.v=Math.max(f.v,B.v-1.55);f.w=Math.max(f.w,wallW(f.u,f.v)+.02)}F_[i].st='on'}
 if(t>=1){for(const h of H_)h.f0=null;fx('land');stand(n)}}
function jel(dt){P.jt+=dt;const n=P.n,t=P.jt;B.sy=lerp(1,.72,Math.min(1,t/.16));B.sx=lerp(1,1.16,Math.min(1,t/.16));B.v-=dt*1.8;for(const i of[0,1])handTo(i,grip(n,n.u,i?.2:-.2),dt);feet(dt);if(t>.17){fx('boing');pop3('Boing!',B.u,B.v+2);n.rest=now+1.5;n.g=0;P.from=n;P.n=null;free();P.m='fly';P.ft=0;P.vu=0;P.vv=14.2;
  const b=(()=>{let b=null,bs=-9;for(let u=-3;u<=3;u+=.5)for(const v of[13.4,14.2,15]){const r=sim(B.u,B.v,u,v,n,1.7);if(r.hit&&r.hit.v>n.v+2&&r.hit.v>bs){bs=r.hit.v;b=[u,v]}}return b})();if(b)[P.vu,P.vv]=b;P.k=1;P.side=P.vu<0?0:1;P.saved=0;fx('vox','y',{gp:1});burst(n.u,n.v,n.w+.6,14,{c:['#b45cff','#e8c8ff'],v:4,up:2})}}
function fly(dt){P.ft+=dt;P.vv-=GR*dt*(P.vv<0?1.1:1);B.u+=P.vu*dt;const v0=B.v;B.v+=P.vv*dt;if(Math.abs(B.u)>UL){B.u=Math.sign(B.u)*UL;P.vu*=-.6;fx('bump')}
 const up=P.vv>0,ex=k=>1-Math.exp(-dt*k),kk=P.kick&&now-P.kick<.22,t0=P.ft<.13&&!kk;B.w=lerp(B.w,out(B.u,B.v,-1.2,1.5)+.55,ex(9));const fl=P.vv<-3;
 B.a=lerp(B.a,cl(-P.vu*.07,-.5,.5),ex(10));mx('pi',up?-.14:fl?.42:.1,dt,9);mx('ya',cl(-P.vu*.09,-.6,.6),dt,9);mx('tw',(P.side?1:-1)*(up?.35:.1),dt);mx('hr',0,dt);mx('pp',up?.1:-.2,dt);P.va=0;B.sy=lerp(B.sy,1+cl(Math.abs(P.vv)*.007,0,.08),ex(14));B.sx=lerp(B.sx,1-cl(Math.abs(P.vv)*.004,0,.05),ex(14));P.chg=lerp(P.chg||0,0,.2);
 let near=null,nd=2;if(P.vv<4)for(const n of all){if(n.used||n===P.from&&P.ft<.5||n.k=='camp'||!perm(n)&&(n.o<.6||!n.g)||blocked(n))continue;const g=n.k=='donut'?{u:n.ax[0]+Math.sin(n.th)*RL,v:n.ax[1]-Math.cos(n.th)*RL,w:n.w+.2}:grip(n,B.u);if(Math.abs(B.u+P.vu*.1-g.u)>.8)continue;const d=Math.hypot(g.u-B.u,g.v-B.v-HB);if(d<nd){nd=d;near=g}}
 lookAt(near||{u:B.u+P.vu*.4,v:B.v+(up?3:-.5)},dt,14);const c=Math.cos(B.a),s=Math.sin(B.a),rt=(x,y)=>[B.u+x*c-y*s,B.v+x*s+y*c];
 for(const i of[0,1]){const sg=i?1:-1,ld=i==P.side,h=B.hands[i],f0=B.feet[i];h.u+=P.vu*dt;h.v+=B.v-v0;if(!(kk&&i==P.kf)){f0.u+=P.vu*dt;f0.v+=B.v-v0}let q=up?(ld?rt(sg*.12,1.58):rt(sg*.66,-.05)):fl?rt(sg*(.95+Math.sin(now*17+i*2)*.12),.95+Math.sin(now*21+i)*.2):rt(sg*(ld?.3:.75),ld?1.45:.9),g={u:q[0],v:q[1],w:B.w+(up&&!ld?.25:-.15)};h.g=.05;if(near&&(ld||nd<1)){const k=cl(1.5-nd*.7,0,1);g={u:lerp(g.u,near.u+(nd<1?sg*.12:0),k),v:lerp(g.v,near.v,k),w:lerp(g.w,near.w,k)};h.g=k*.5}handTo(i,g,dt,t0?34:22);
  const f=B.feet[i];let l;if(kk&&i==P.kf){const z=F_[i].k;f.u=z.u;f.v=z.v;f.w=z.w;f.d=.2;continue}if(t0)l=[...rt(sg*.2,-1.52),B.w+.0,.9];else if(up)l=[...rt(sg*(ld?.3:.2),ld?-.95:-1.45),B.w+(ld?-.25:.25),ld?.2:.9];else if(fl)l=[...rt(sg*(.5+Math.sin(now*13+i*3)*.14),-1.05+Math.sin(now*15+i*2)*.15),B.w-.1+Math.sin(now*14+i*3)*.25,.4];else l=[...rt(sg*.32,ld?-.95:-1.2),B.w-.1,.35];const e=ex(t0?40:15);f.u+=(l[0]-f.u)*e;f.v+=(l[1]-f.v)*e;f.w+=(l[2]-f.w)*e;f.d=lerp(f.d||0,l[3],e);f.kn=0;F_[i].st='on';F_[i].sl=1;F_[i].n=null}
 const rr=P.rush>0?1.9:.75;for(const l of lol)if(!l.got&&!(now<l.bt+.45)&&Math.abs(l.u-B.u)<rr&&Math.abs(l.v-B.v-.4)<rr+.6)takeL(l);
 for(const n of nodes){if(!n.br||n.by<.5||Math.abs(n.v-B.v)>3)continue;const dx=B.u-n.u,ff=B.v-1.45-n.v;
  if(P.vv<-.5&&Math.abs(dx)<.95&&ff>-.75&&ff<.9){P.vv=12.4;P.vu*=.5;P.k=Math.min(2,P.k+1);P.ft=.1;P.air++;n.sq=now+1.6;comb(3);UI.task('bear');fx('boing');fx('vox','y',{gp:.8});addCoins(3*mult());pop3('Boing! +'+3*mult(),n.u,n.v+1.4);burst(n.u,n.v+.4,n.w+.8,16,{c:['#ff4f6a','#ffffff','#ffe14a'],v:5,g:3,s:.3,l:.5,star:1});continue}
  if(P.rush<=0&&now>P.bk&&Math.abs(dx)<.6&&B.v+.9>n.v-.6&&B.v-.9<n.v+.3&&P.vv>-3){P.bk=now+.7;P.vu=(dx>=0?1:-1)*3.2;P.vv=Math.min(P.vv,1)-1.2;P.hitv=1;comb(-4);fx('bonk');fx('vox','o',{gp:0});C.sh=.25;burst(B.u,B.v+1,B.w+.6,10,{c:['#ff4f6a','#ffffff'],v:4,g:3,s:.28,l:.5,star:1});once('sv','Quick! Pull back again in mid-air',2.6)}}
 const lk=ceil();if(P.vv>0&&B.v+HB>lk&&B.v<lk+.5){P.vv=-1.5;const g=guards.find(g=>!g.o),o=gateOb();if(o&&lk<g?.n.v){o.sh=now;fx('crack');once('ob'+o.v0,'Candy crystals! Break them with the hammer',3)}else if(g){g.bp=now;fx('boing')}C.sh=.1}
 const ld=P.vv<0&&landOn(v0,B.v,B.u);if(ld)return caught(ld,1);const h=hitHold(B.u,B.v+HB,P.vv,P.ft,P.from);if(h)caught(h);else if(B.v<P.fl-(P.lv?8.5:10.5)||B.v<V0-3)fall()}
function swing(dt){const d=P.d,g=26/RL;d.tv-=g*Math.sin(d.th)*dt;const E=d.tv*d.tv/2+g*(1-Math.cos(d.th)),E1=g*(1-Math.cos(.78));d.tv*=1+(E1-E)/E1*dt*1.5;const o=d.th;d.th+=d.tv*dt;if(o<0&&d.th>=0)P.sw++;const s=Math.sin(d.th),c=Math.cos(d.th),x=d.ax[0]+s*RL,y=d.ax[1]-c*RL;const e=1-Math.exp(-dt*18);B.u=lerp(B.u,x+s*1.74,e);B.v=lerp(B.v,y-c*1.74,e);B.w=lerp(B.w,d.w+.28,e);B.a=lerp(B.a,d.th*1.05,e);P.vu=d.tv*RL;P.vv=0;mx('pi',-.1-Math.abs(d.tv)*.05,dt);mx('ya',-d.tv*.16,dt);mx('tw',0,dt);mx('hr',-d.tv*.06,dt);lookAt({u:B.u+d.tv*2,v:B.v+2},dt);
 for(const i of[0,1]){const q=i?.2:-.2;handTo(i,{u:x+c*q+s*.34,v:y+s*q-c*.34,w:d.w+.16},dt,40);B.hands[i].g=1;const f=B.feet[i],lag=-d.tv*.3,l=[B.u+s*1.35+c*(q*.9)+lag,B.v-c*1.35+(i?.12:0)+Math.abs(d.tv)*.12];f.u+=(l[0]-f.u)*e;f.v+=(l[1]-f.v)*e;f.w+=(B.w+.15-f.w)*e;f.d=.8}
 const ok=Math.abs(d.th)>.3&&d.th*d.tv>-.2;$('lg').hidden=false;$('lg').classList.toggle('ok',ok);for(const l of lol)if(!l.got&&Math.hypot(l.u-B.u,l.v-B.v-.3)<1)takeL(l);if(P.sw>7)letgo()}
function iceStep(dt){P.ph+=dt*8.5;const hit=now-P.hit<.55;P.iv=hit?lerp(P.iv,-4.2,.3):lerp(P.iv,2.9,1-Math.exp(-dt*5));const st=.5+.5*Math.abs(Math.sin(P.ph));const Z=P.iz;B.v=Math.max(Z.v0-2.6,B.v+P.iv*(hit?1:.45+st*.75)*dt);const du=cl(P.tu,-Z.r,Z.r)-B.u;B.u+=cl(du,-3.8*dt,3.8*dt);const w=Z.main?wallW(B.u,B.v):out(B.u,B.v,-1.2,1.2,0)+.02;B.a=lerp(B.a,hit?Math.sin(now*22)*.2:cl(-du*.22,-.3,.3)+Math.sin(P.ph)*.09,.2);B.w=lerp(B.w,w+.68,.2);B.sy=lerp(B.sy,1,.1);B.sx=lerp(B.sx,1,.1);mx('tw',Math.sin(P.ph)*.3,dt,20);mx('hr',-Math.sin(P.ph)*.22,dt,20);mx('pi',-.16,dt);mx('ya',0,dt);mx('pp',-.1,dt);lookAt({u:P.tu,v:B.v+3},dt);P.vu=0;P.vv=P.iv;P.fl=Math.min(B.v,Z.v0);near_(.8);
 for(const i of[0,1]){const q=Math.sin(P.ph+(i?0:3.14)),l=Math.max(0,Math.cos(P.ph+(i?0:3.14))),h=B.hands[i],f=B.feet[i],s=i?1:-1;if(hit){handTo(i,{u:B.u+s*.9,v:B.v+1.1+Math.sin(now*30+i)*.2,w:B.w+.2},dt);h.g=.1}else{handTo(i,{u:B.u+s*.34,v:B.v+1.05+q*.34,w:w+.12+l*.3},dt,40);h.g=.7}f.u=B.u+s*.32;f.v=B.v-1.28-q*.27;f.w=w+.02+Math.max(0,-Math.cos(P.ph+(i?0:3.14)))*.35;f.d=.15;f.kn=0;F_[i].sl=1}
 if(!hit&&(P.ph/3.14159|0)!=P.ps){P.ps=P.ph/3.14159|0;fx('tick');const f=B.feet[P.ps%2];burst(f.u,f.v,f.w+.2,5,{c:['#ffffff','#bfe9ff'],v:2.2,s:.13,l:.5})}
 for(const c of ice)if(!c.got&&Math.abs(c.u-B.u)<.65&&Math.abs(c.v-B.v-.2)<1&&!(now-c.back<1))takeL(c);
 if(B.v>Z.v1-(Z.main?1.3:.7)){P.cross=Z;P.tl.shoe--;tools();P.from=null;P.m='fly';P.ft=0;P.k=2;P.air=0;P.saved=0;P.vu=0;P.vv=9;const b=best(0,1);if(b){P.vu=b.vu;P.vv=b.vv}P.side=P.vu<0?0:1;fx('jump');fx('vox','y',{gp:0});if(Z.main)say('Almost there! Reach the FINISH arch',2.6)}}
function falling(dt){P.ft+=dt;P.vv-=20*dt;B.u+=P.vu*dt;B.v+=P.vv*dt;B.a+=dt*(P.vu<0?1.4:-1.4);mx('pi',.9,dt,4);B.w=lerp(B.w,wallW(B.u,B.v)+1.5,.06);for(const i of[0,1]){const s=i?1:-1;handTo(i,{u:B.u+s*(1+Math.sin(now*24+i*2)*.2),v:B.v+.9+Math.cos(now*27+i)*.3,w:B.w+.4},dt,20);B.hands[i].g=0;const f=B.feet[i];f.u=B.u+s*.5;f.v=B.v-1+Math.sin(now*25+i*3)*.3;f.w=B.w+.5;f.d=.3}if(P.ft>.5&&!P.ir){P.ir=1;iris(()=>{P.ir=0;if(P.hp<1)over();else respawn()})}}
function hamHand(i,dt){const s=i?1:-1;if(P.rp){handTo(i,{u:B.u+s*.2+P.rp.x*.02,v:B.v+1.35,w:B.w+.1},dt,30);B.hands[i].g=.5;return}
 const m=P.sm;if(!m){ham.visible=false;H_[i].st='free';H_[i].t=0;return}m.t+=dt;if(m.sw>=0){m.sw+=dt;if(!m.hit&&m.sw>.11){m.hit=1;smash(m);if(!P.sm)return}if(m.sw>.3)m.sw=-1}if(m.t>6&&m.sw<0){m.t=4.8;smack()}
 const k=m.sw<0?0:m.sw<.11?eio(m.sw/.11):1-eo((m.sw-.11)/.19),w=wallW(B.u,m.o.v0);handTo(i,{u:B.u+s*(.62-.3*k),v:Math.min(m.o.v0-.75,B.v+1.25)+.32*k-.2,w:w+1.25-.55*k},dt,44);B.hands[i].g=.9;ham.visible=true;ham.scale.setScalar(1.25);ham.position.set(B.hands[i].u,B.hands[i].v-.02,B.hands[i].w+.02);ham.rotation.set(lerp(.75,-.75,k),0,s*lerp(-.5,.12,k))}

// ================= dünya adımı
function holds(dt){const tg=A&&A.s&&A.s.hit||P.hl;for(const n of all){if(n.k=='donut'){const g=n.pv;g.visible=Math.abs(n.v-C.v)<14;if(P.d!==n||P.m!='swing'){n.tv-=12*Math.sin(n.th)*dt;n.tv*=1-dt*.5;n.tv+=Math.sin(now*1.3)*.25*dt;n.th+=n.tv*dt}g.rotation.z=n.th;setGlow(n,n===tg?'y':0);continue}
  if(n.used||n.v<C.v-12||n.v>C.v+12){n.g3.visible=false;if(n.used)n.by=0;if(n.br)n.br.visible=false;continue}n.g3.visible=!n.used;if(n.k=='camp')continue;const pm=perm(n),hd=held(n);let on=9;
  if(!pm){if(!hd){if(n.rest>now)n.g=0;else{if(n.left>0&&n.left<n.full)n.left=Math.min(n.full,n.left+dt*.8),n.left>=n.full&&(n.left=0);if(n.br){const q=cyc(n,0);n.g=q<3?1:0;on=3-q;const b=q>3.4&&q<5.2&&!(n.sq>now);if(b&&!n.bt&&Math.abs(n.v-C.v)<7)fx('chirp');n.bt=b}else if(n.timed){const q=cyc(n,0);n.g=q<3.3?1:0;on=3.3-q}else n.g=1}}else{n.bt=0;on=n.left}
   if(n.br){n.by+=((n.bt?1:0)-n.by)*(1-Math.exp(-dt*13));const b=n.br,sq=n.sq>now?Math.max(.4,1-(n.sq-now-1.3)*2):1;b.visible=n.by>.02;b.position.set(n.u,n.v-.62,n.w+lerp(-1.1,.18,n.by));b.scale.set(.72*(1+(1-sq)*.4),.72*sq,.72);b.rotation.set(0,Math.sin(now*3)*.25*n.by,Math.sin(now*6)*.08*n.by)}
   if(n.g){n.vo+=((1-n.o)*300-n.vo*21)*dt;n.o=Math.min(1.1,n.o+n.vo*dt)}else{n.vo=0;n.o=Math.max(0,n.o-dt*3.4)}
   let sx=0,sy=0,o=n.o;const lo=hd&&P.rush<=0&&n.left/n.full<.3;if(n.g&&(lo||!hd&&on<.6)){sx=Math.sin(now*50+n.i)*.022;sy=Math.cos(now*43)*.015}if(hd&&P.rush<=0)o-=.3*(1-cl(n.left/n.full,0,1))**2;if(n.hit&&now-n.hit<.4)sy-=.05*Math.exp(-(now-n.hit)*10);setOut(n,o,sx,sy);setGlow(n,n===tg?'y':lo||!hd&&n.g&&on<.7?'r':0)}else setGlow(n,n===tg?'y':0)}
 const n=P.n,sh=P.m=='hang'&&n&&!perm(n)&&mode=='play'&&P.rush<=0&&n.full>0;R1.visible=sh;if(sh){const f=cl(n.left/n.full,0,1),k=n.k=='drop'?.5:.8;R1.position.set(n.u,n.v-(n.k=='drop'?.0:.02),n.w+.34);R1.material.uniforms.p.value=f;R1.material.uniforms.c.value.setStyle(f>.55?'#55c832':f>.3?'#ffa51f':'#f0205a',T.LinearSRGBColorSpace);R1.scale.setScalar(k*(f<.3?1+.07*Math.sin(now*22):1))}}
function obs(dt){for(const o of OB){const vis=Math.abs((o.v0+o.v1)/2-C.v)<13;if(o.ms)o.ms.visible=vis;if(o.g){o.g.visible=vis;o.ring.position.x=ringU(o);o.ring.rotation.z=Math.sin(now*2+o.v0)*.12;const k=A&&A.s&&A.s.o===o&&A.s.hit;o.ring.scale.setScalar(k?1.25:1+.05*Math.sin(now*5))}
  if(o.cr){const q=now-(o.sh??-9),sh=q<.3?Math.sin(q*70)*.06*(1-q/.3):0;for(const c of o.cr){if(c.f){const t=now-c.t;if(t>1.6){c.m.visible=false;continue}c.m.visible=true;c.y-=18*dt;const p=c.m.position;p.x+=c.x*dt;p.y+=c.y*dt;p.z+=c.z*dt*.5;c.m.rotation.x+=c.r[0]*dt;c.m.rotation.y+=c.r[1]*dt;c.m.rotation.z+=c.r[2]*dt}else{c.m.visible=vis;c.m.position.set(c.u+sh,c.v+sh*.5,c.w)}}}}
 // alet düğmesi: işe yarayacağı yerde parlar
 const o=mode=='play'&&(P.m=='stand'&&P.n.s==5&&P.n.k=='camp'&&open5()?OB.find(o=>o.main):nearOb());for(const t of['ham','rope','shoe'])$('t'+t).classList.toggle('go',!!o&&o.t==t&&!P.sm&&!P.rp);if(o&&!P.sm&&!P.rp&&!P.mv){if(!P.tl[o.t]){if(!o.hl||now-o.hl>7){o.hl=now;needT(o.t)}}else once('u'+o.v0,o.t=='ham'?'Aim up to swing the hammer!':o.t=='rope'?'Aim at the golden ring and let go!':'Aim up to climb the ice!',3.5)}}
function ballsStep(dt){const ic=P.m=='ice',cl_=P.m=='hang'||P.m=='fly',zone=mode=='play'&&(ic||P.sec>=(P.lv>1?2:4)&&cl_);if(zone){ballT-=dt;if(ballT<0){const b=balls.find(b=>!b.on);if(b){b.on=1;b.t=0;b.wn=ic?.55:1.35;b.u=ic?cl(B.u+(rnd()-.5)*1.2,-P.iz.r,P.iz.r):cl(B.u+(rnd()-.5)*1.2,-2.4,2.4);b.v=C.v+VH/2+1.4;b.r=ic?.56:.62;b.hitd=0;fx('chirp');b.a=0;if(!ic)once('ball','Gumball! Move sideways',2.5);ballT=ic?.85+rnd()*.45:[0,0,7,6,4.6,4][P.sec]*(1-P.lv*.13)+rnd()*1.6}}}
 const wn=$('warn');let w=0;for(const b of balls){if(!b.on)continue;b.t+=dt;if(b.t<b.wn){b.v=C.v+VH/2+1.2;w=1;const p=scr(b.u,C.v+VH/2-2.6);wn.style.left=cl(p[0],34,W-34)+'px'}else{const sp=ic?7:7.6;b.v-=sp*dt;b.a+=sp/b.r*dt;const ww=wallW(b.u,b.v)+b.r*.92+.25+Math.abs(Math.sin(b.t*5))*.25;b.w=b.w?lerp(b.w,ww,.3):ww;b.m.visible=b.m.sh.visible=true;b.m.scale.setScalar(b.r);b.m.position.set(b.u,b.v,b.w);b.m.rotation.set(b.a,0,.4);b.m.sh.position.set(b.u+.2,b.v-.3,wallW(b.u,b.v)+.1);b.m.sh.scale.setScalar(b.r);
   if(!b.hitd&&Math.abs(b.u-B.u)<b.r+.28&&Math.abs(b.v-B.v-.3)<b.r+.8&&mode=='play'&&(ic||cl_)){b.hitd=1;fx('bonk');C.sh=.35;burst(B.u,B.v+.6,B.w+.6,14,{c:['#ffffff','#ffe14a','#ff8fc4'],v:5,g:3,s:.34,l:.5,star:1});if(P.rush>0&&!ic){b.on=0;b.w=0;b.m.visible=b.m.sh.visible=false;addCoins(5);pop3('Pow! +5',b.u,b.v+1)}else if(ic){P.hit=now;comb(-3);fx('vox','o');const l=ice.filter(l=>l.got).pop();if(l){l.got=0;l.back=now;P.tot--;lolHud();pop3('-1',B.u,B.v+2)}}else{const sd=B.u>=b.u?1:-1;if(P.m!='fly')drop(1);P.ft=.1;P.vu=sd*3.6;P.vv=3;P.k=Math.max(1,P.k);P.hitv=1;comb(-5);fx('vox','o',{gp:0});once('sv2','Quick! Pull back again in mid-air',2.6)}}
   if(b.v<C.v-VH/2-2){b.on=0;b.w=0;b.m.visible=b.m.sh.visible=false}}}wn.hidden=!w}
function camera(dt){let tv=B.v+1.55,tu=B.u*.62,z=1;if(mode=='menu'){tv=V0+2.6;tu=Math.sin(now*.3)*.4;z=.9}if(P.m=='stand')tv=B.v+1.9;if(P.m=='fly'){tv=Math.max(P.fl-4,B.v+1.5+cl(P.vv*.12,-1.4,1.4));if(A)z=.98}if(P.chg>.05)z=1+P.chg*.05;{const o=mode=='play'&&(P.rp?P.rp.o:P.m=='hang'&&nearOb());if(o&&o.t=='rope'){tv+=1.5;z=1.1}else if(o)tv+=.5;if(P.m=='zip')tv=B.v+2.3}if(P.m=='swing'){tv=P.d.v+.3;tu=P.d.u*.6;z=1.04}if(P.m=='fall')tv=C.v;if(P.m=='win'){tv=VT+(W>H?2.2:2.5);tu=W>H?-1.2:.1;z=W>H?.9:.98}
 const k=1-Math.exp(-dt*(P.m=='fly'?6:4.5));C.v+=(tv-C.v)*k;C.u+=(tu-C.u)*(1-Math.exp(-dt*3.2));C.z+=(z-C.z)*(1-Math.exp(-dt*2));C.v=Math.max(C.v,V0+1.2);C.sh=Math.max(0,C.sh-dt);const s=C.sh*.7,sx=Math.sin(now*71)*s,sy=Math.cos(now*83)*s;
 C.x=lerp(C.x,cl(P.vu*.12,-1,1),.05);cam.position.set(C.u*1.9+C.x*1.6+Math.sin(now*.35)*.25+sx,C.v+.7+sy,2.6+CZ*C.z);cam.lookAt(C.u+sx,C.v+sy,2.6);lightAt(C.v);
 const a=cl((C.v-V0-1)/(VT-V0),0,1);sky(a);bgU.tm.value=now;beam.material.uniforms.t.value=now;beam.visible=sum.visible=C.v>VT-14;for(const c of clouds){c.visible=Math.abs(c.position.y-C.v)<20;c.position.x=c.userData.x+Math.sin(now*.08*c.userData.s*5+c.userData.p)*1.2}for(const t of tiles){const b=t.geometry.boundingSphere;t.visible=Math.abs(b.center.y-C.v)<7.5+VH/2+1.5}
 // zirve bayrağı dalgalanır
 if(sum.visible){const p=sum.f.geometry.attributes.position,o=sum.f0;for(let i=0;i<p.count;i++){const x=o[i*3];p.setZ(i,Math.sin(x*3-now*6)*.16*x);p.setY(i,o[i*3+1]+Math.sin(x*2.2-now*5)*.05*x)}p.needsUpdate=true;sum.f.geometry.computeVertexNormals();sum.bm.scale.setScalar(1+.03*Math.sin(now*4))}
 for(const c of coins){const m=c.m;if(Math.abs(c.v-C.v)>10){m.visible=false;continue}m.visible=true;if(c.got){const q=(now-c.t)/.35;if(q>=1){m.visible=false;continue}m.position.y=c.v+q*.9;m.scale.setScalar(1-q*.7);m.rotation.y+=.5}else{m.scale.setScalar(1);m.rotation.y=now*2.6+c.u*2+c.v;m.position.y=c.v;const r=P.rush>0?1.9:.62;if(mode=='play'&&P.m!='fall'&&Math.abs(c.u-B.u)<r&&Math.abs(c.v-B.v-.5)<r+.75)take(c)}}
 for(const l of lol){const m=l.m;if(Math.abs(l.v-C.v)>11){m.visible=false;continue}if(l.tool){m.visible=!l.got||now-l.t<.4;if(!m.visible)continue;const q=l.got?(now-l.t)/.4:0,z=l.bt?cl((now-l.bt)/.8,0,1):1,e=eo(z);m.position.set(l.bt?lerp(l.bu,l.u,e):l.u,(l.bt?lerp(l.bv,l.v,e):l.v)+Math.sin(now*2.6+l.u)*.09+q*1.4,l.w);m.scale.setScalar(1+Math.sin(q*3.14)*.5-q*.9);l.b.rotation.y=Math.sin(now*1.6)*.7;l.h.rotation.z=now*.7;continue}m.visible=!(l.bt>now);if(l.got){const q=(now-l.t)/.4;if(q>=1){m.visible=false;continue}m.position.y=l.v+q*1.2;m.scale.setScalar(1+Math.sin(q*3.14)*.5-q*.6)}else{m.scale.setScalar(1.05);m.position.set(l.u,l.v+Math.sin(now*3+l.u*2)*.06,l.w);if(l.bt){const q=cl((now-l.bt)/.6,0,1);m.position.x=lerp(l.bu,l.u,q);m.position.y=lerp(l.bv,l.v,q)+Math.sin(q*3.14)*1.1}m.rotation.set(0,Math.sin(now*1.7+l.u*3)*.6,Math.sin(now*2.2+l.u*3)*.16)}}
 for(const g of guards){const b=g.b,n=g.n,vis=Math.abs(n.v-C.v)<12;b.visible=vis;g.net.visible=vis&&(!g.o||now-g.t<.9);g.l.m.visible=false;if(!vis)continue;const q=now-g.t,w=now-(g.bp||-9);if(g.net.visible){g.net.position.y=(g.o?-q*q*11:0)+(w<.8?Math.sin(w*26)*.2*Math.exp(-w*5):0);g.net.rotation.z=g.o?q*.5:0}
  const sy=1+.03*Math.sin(now*4.8),jp=g.o&&P.n===n?Math.abs(Math.sin(now*6))*.3:now-g.sh<.6?Math.abs(Math.sin((now-g.sh)*10.5))*.35:0;b.scale.set(.86/sy,.86*sy,.86);b.position.set(g.u,n.v+jp-.12,g.bw??(g.bw=Math.max(n.w-.1,out(g.u,n.v,.2,1.6,0)+.36)));b.rotation.set(0,Math.atan2(B.u-g.u,3.2)*.9+Math.sin(now*1.4)*.1,Math.sin(now*2.4)*.04);const s=g.l.m;s.visible=!g.o&&P.sec<=g.s&&mode=='play'&&Math.abs(B.v-n.v)<8;s.position.set(g.u,n.v+2.0+Math.sin(now*3)*.05,g.bw+.5)}
 {const q=chest.userData.t?now-chest.userData.t:-1;if(q>=0){chest.scale.setScalar(Math.max(0,1+Math.sin(q*9)*.25*Math.exp(-q*3)));if(q>1.4)chest.material.opacity=.55}else if(mode=='play'&&Math.hypot(B.u-CH.u,B.v+.5-CH.v)<1.35){chest.userData.t=now;fx('gift');fx('vox','y',{gp:0});burst(CH.u,CH.v,CH.w+.8,26,{c:['#ffd23f','#ff4fa0','#37b3f2','#63c63a'],v:5,up:4,s:.24});addCoins(25);pop3('+25',CH.u-.3,CH.v+1)}}
 const f=cl((B.v-V0-1)/(VT-V0),0,1);$('af').style.height=f*100+'%';$('am').style.bottom=f*100+'%';$('mt').textContent=Math.round(f*320)+' m';
 if((C.ht=(C.ht||0)-dt)<0){C.ht=.25;if(mode=='play'&&P.m=='hang'&&!P.mv&&!P.sm&&!P.rp&&!nearOb()&&!pick(0,1)&&!pick(-.7,.8)&&!pick(.7,.8))once('gp','Big gap! Pull further back to leap',4)}
 look(dt)}
// ---- zirve sahnesi
const winC=document.createElement('canvas');winC.width=360;winC.height=620;const winT=new T.CanvasTexture(winC);winT.colorSpace=T.SRGBColorSpace;winT.generateMipmaps=false;winT.minFilter=T.LinearFilter;let winI=null,winF=-1;const winS=spr(winT,1,1);winS.visible=false;winS.renderOrder=13;winS.geometry.translate(0,.5,0);scene.add(winS);
function winDraw(f){if(!winI||f==winF)return;winF=f;const n=UI.who(),F=UI.FT[n],g=winC.getContext('2d'),s=480/F.sh,x=180-F.cw*s/2,y=612-F.ch*s;g.clearRect(0,0,360,620);g.drawImage(winI,f*F.cw+1,1,F.cw-2,F.ch-2,x,y,F.cw*s,F.ch*s);if(UI.eq.hat)UI.hatTo(g,UI.eq.hat,n,'e',f,0,x,y,s);winT.needsUpdate=true}
function win(){if(mode=='win')return;winI=null;winF=-1;UI.cheer().then(i=>{winI=i;winDraw(3)});for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}$('warn').hidden=true;$('rush').hidden=true;P.rush=0;P.combo=0;A=null;P.slow=1;$('tip').classList.remove('on');P.m='win';mode='win';P.wt=0;fx('win');fx('vox','y');setTimeout(()=>fx('party'),500);R1.visible=false;const pc=P.tot/LT,st=pc>=.85?3:pc>=.6?2:1;for(let i=0;i<7;i++)setTimeout(()=>burst((rnd()-.5)*5,VT+2+rnd()*3,4.5,28,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a','#8a4ff0'],v:5,up:3,g:5,l:1.8,s:.24}),i*330);
 S.coins+=P.coins;S.stars=Math.max(S.stars|0,st);{const was=S.level|0;S.level=Math.max(was,P.lv+1);$('re2').textContent=P.lv<4?'Peak '+(P.lv+2):'Play again'}S.best_t=S.best_t?Math.min(S.best_t,Math.round(P.t)):Math.round(P.t);S.wins=(S.wins|0)+1;save();UI.purses();$('hud').hidden=true;setTimeout(()=>{if(mode!='win')return;$('r1').textContent=(P.t/60|0)+':'+String(P.t%60|0).padStart(2,'0');$('r2').textContent=P.falls;$('r3').textContent='+'+P.coins;$('r4').textContent=Math.min(LT,P.tot)+'/'+LT;[...$('stars').children].forEach((e,i)=>e.classList.toggle('off',i>=st));$('end').hidden=false},2600)}
function winStep(dt){const q=P.wt+=dt;if(q<.62){// önce arkasını dönüp zıplar, sonra yüzünü gösterir
  const t=q/.62;B.ya=lerp(0,2.6,eio(t));B.v=VT+SV+Math.sin(t*3.14)*.7;B.u=lerp(B.u,-.35,.1);B.a=0;B.pi=0;for(const i of[0,1]){const s=i?1:-1;handTo(i,{u:B.u+s*.5*Math.cos(B.ya),v:B.v+1.3,w:B.w+s*-.4*Math.sin(B.ya)},dt);B.hands[i].g=.6;const f=B.feet[i];f.u=B.u+s*.22*Math.cos(B.ya);f.v=B.v-SV+.05;f.w=B.w-s*.2*Math.sin(B.ya);f.d=.3}return}
 if(!winS.visible){winS.visible=true;hero.visible=false;winS.position.set(-.35,VT-.1,TW+.25);burst(-.35,VT+1.6,TW+1,30,{c:['#ffffff','#ffe14a','#ff8fc4'],v:6,g:2,s:.36,l:.6,star:1});fx('pop');fx('vox','y',{gp:0})}
 const b=Math.abs(Math.sin(q*5));winDraw(3+(q*7|0)%5);winS.position.y=VT-.1+b*.32;winS.scale.set(4.7*.58*(1+.05*(1-b)),4.7*(1-.05*(1-b)),1)}
// ---- süs: iz, yoldaş, nişan noktaları
const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t};
const TR={},trT=(k,n)=>TR[k+n]||(TR[k+n]=cvt(64,64,g=>UI.bit(g,k,32,32,26,n))),trs=Array.from({length:34},()=>{const m=spr(shT0(),.6,.6);m.renderOrder=7.5;m.visible=false;scene.add(m);return{m,t:9}});function shT0(){return trT('spark',1)}let tri=0,trn=0,trc=0;
const pips=[0,1].map(()=>{const m=spr(trT('spark',1),.5,.5,{depthTest:false});m.renderOrder=13;m.visible=false;scene.add(m);return m});
const dotT=cvt(48,48,g=>{g.fillStyle='#fff';g.beginPath();g.arc(24,24,20,0,7);g.fill();g.lineWidth=6;g.strokeStyle='#e0246f';g.stroke()}),dots=Array.from({length:20},()=>{const m=spr(dotT,.34,.34,{depthTest:false});m.renderOrder=12.5;m.visible=false;scene.add(m);return m});
const pet=spr(dotT,1.05,.95);pet.renderOrder=12.4;pet.visible=false;scene.add(pet);const PTX={};let pu=0,pv=0;
let A=null,aimT=0;const PX=()=>cl(H*.17,90,150);
// sapan: parmağı geri çek, ters yöne nişan al, bırak
const DZ=20;function aim(){if(!A||A.ice)return null;const dx=A.x-A.cx,dy=A.cy-A.y,l=Math.hypot(dx,dy);if(l<DZ)return null;const p=cl((l-DZ)/PX(),.02,1);return{vu:dx/l*lerp(6.5,VM,p),vv:dy/l*lerp(6.5,VM,p),p,du:dx/l,dv:dy/l}}
const can=()=>mode=='play'&&!paused&&!P.sm&&!P.rp&&(P.m=='hang'||P.m=='stand'||P.m=='fly'&&(P.k>0||P.rush>0));
const arc=(a,b)=>Array.from({length:44},(_,i)=>{const t=i/43;return[lerp(a.u,b.u,t),lerp(a.v,b.v,t)+Math.sin(t*3.14)*.25]});
// nişanın sonucu: yakındaysa el uzanır, uzaktaysa atlar, rafta yürür
function plan(q){const{du,dv,p}=q;if(P.m=='fly'){const pw=lerp(.55,1,p),b=best(du,dv,pw,.16,.2);if(b)return{k:'leap',vu:b.vu,vv:b.vv,path:b.s.path,hit:b.s.hit};const vu=du*VK*pw,vv=dv*VK*pw,r=sim(B.u,B.v,vu,vv,from0());return{k:'leap',vu,vv,path:r.path,hit:r.hit}}
 const st=P.m=='stand',A0=st?{u:B.u,v:B.v+.9}:anchor();
 if(st&&Math.abs(du)>Math.abs(dv)*1.15){const u=cl(B.u+Math.sign(du)*(.6+p*3),-2.5,2.5);return{k:'walk',u,path:arc({u:B.u,v:P.n.v+.35},{u,v:P.n.v+.35}),hit:{v:P.n.v}}}
 if(st&&P.n.guard&&!P.n.guard.o)return dv>.3?{k:'shut',path:arc(A0,{u:B.u+du*1.2,v:P.n.v+2.3}),hit:null}:null;
 if(st&&P.n.s==5&&P.n.k=='camp')return dv>.3?{k:P.tl.shoe?'tool':'need',o:OB.find(o=>o.main),path:arc(A0,{u:B.u*.5,v:P.n.v+3.6}),hit:P.tl.shoe?{}:null}:null;
 {const o=nearOb();if(o&&dv>.3){const t=pick(du,dv,1);if(!(t&&t.g.v<o.v0)){if(!P.tl[o.t])return{k:'need',o,path:arc(A0,{u:A0.u+du*1.2,v:o.v0+.3}),hit:null};if(o.t=='rope'){const h=throwAt(o,du,dv);return{k:'throw',o,du,dv,path:h.path,hit:h.hit?o.ring:null}}return{k:'tool',o,path:arc(A0,{u:cl(A0.u+du*1.2,-2.2,2.2),v:o.v0+.3}),hit:{}}}}}
 const t=pick(du,dv,1),near=t&&{k:'reach',t,path:arc(A0,t.g),hit:t.n||t.l};if(near&&(p<.45||dv<.15))return near;if(dv<.15)return null;
 const pw=lerp(.5,1,cl((p-.25)/.75,0,1)),b=p<.3?best(du,dv,0,.3):best(du,dv,pw,.15,.2);
 if(b){const n=b.s.hit;if(n&&n.k!='donut'&&!st){const g=grip(n,A0.u+du*.5);if(Math.hypot(g.u-A0.u,g.v-A0.v)<RS&&!held(n))return{k:'reach',t:{n,g},path:arc(A0,g),hit:n}}return{k:'leap',vu:b.vu,vv:b.vv,path:b.s.path,hit:n}}
 if(p<.3)return near||null;const vu=du*VM*pw,vv=dv*VM*pw;return{k:'leap',vu,vv,path:sim(B.u,B.v,vu,vv,from0()).path,hit:null}}
// şurup ve buz üstünde duvar itilemez
const slick=()=>P.m=='fly'&&OB.some(o=>o.ms&&B.v-.6>o.v0&&B.v<o.v1&&P.cross!==o&&(P.fl||0)<o.v0+.15);
function act(q){if(slick()){P.k=0;fx('slip');pop3('Slippery!',B.u,B.v+1.6);return}if(P.mv&&P.m!='fly'){P.q={q,t:now};return}if(!can()){if(P.m=='fly')fx('nope');return}const g=plan(q);if(!g){fx('nope');return}if(g.k=='walk'){P.wk=g.u;fx('tick')}else if(g.k=='shut')shut(1);else if(g.k=='need')needT(g.o.t);else if(g.k=='tool')useOb(g.o);else if(g.k=='throw')toss(g.o,g.du,g.dv);else if(g.k=='reach')reach(g.t);else launch(g.vu,g.vv)}
function look(dt){aimT+=dt;const q=aim();if(A)A.s=q&&can()&&!P.mv?plan(q):null;
 const pth=A&&A.s&&A.s.path;dots.forEach((m,i)=>{const k=pth?((i+aimT*2.4%1)*3.4)|0:-1;if(!pth||k>=pth.length||k<2){m.visible=false;return}m.visible=true;m.position.set(pth[k][0],pth[k][1],Math.max(3.4,wallW(pth[k][0],pth[k][1])+1.3));m.scale.setScalar((1-i/26)*(A.s.hit?1.1:.9));m.material.opacity=A.s.hit?1:.72-.02*i;m.material.color.set(A.s.hit?'#ffffff':'#ffd6e8')});
 const fl=P.m=='fly'&&mode=='play';pips.forEach((m,i)=>{m.visible=fl&&(P.rush>0||P.k>i);if(m.visible){const a=aimT*3.2+i*3.14;m.position.set(B.u+Math.cos(a)*.8,B.v+Math.sin(a)*.4,B.w+.8);m.scale.setScalar(.8+.15*Math.sin(aimT*12+i))}});
 const tk=P.rush>0?'rain':UI.eq.trail;if((fl||P.mv||P.m=='ice')&&tk&&(trc-=dt)<0){trc=fl?.035:.06;const q=trs[tri=(tri+1)%trs.length];q.t=0;q.m.material.map=trT(tk,trn=(trn+1)%6);q.m.position.set(B.u+(rnd()-.5)*.3,B.v-.5+(rnd()-.5)*.3,B.w-.3);q.s=.7+rnd()*.4}
 for(const q of trs){q.t+=dt;const k=q.t/.65;q.m.visible=k<1;if(k<1){q.m.scale.setScalar(q.s*(1-k*.7));q.m.material.opacity=1-k*k;q.m.position.y-=dt*.5}}
 const pk=UI.eq.pet;pet.visible=false;if(pk&&mode!='win'&&hero.visible){const i=(aimT*16|0)%12,c=UI.petFrame(pk,i);if(c){const t=PTX[pk+i]||(PTX[pk+i]=(()=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t})());pet.material.map=t;const tu=B.u+(B.u>.3?-1.3:1.3),tv=B.v+1.3+Math.sin(aimT*2.6)*.18;if(Math.hypot(tu-pu,tv-pv)>7){pu=tu;pv=tv}const k=1-Math.exp(-dt*4);pu+=(tu-pu)*k;pv+=(tv-pv)*k;pet.visible=true;pet.position.set(pu,pv,B.w+.7)}}}
// ---- döngü
let last=0,slowN=0,warm=0;function step(rdt){{let t=1;if(P.m=='fly'&&P.sv&&now-P.sv<.45&&P.k>0)t=.5;if(aim()&&can()){A.rt=(A.rt||0)+rdt;t=P.m=='fly'?(A.rt<1.3?.13:1):.45}P.slow=lerp(P.slow,t,1-Math.exp(-rdt*22))}
 const dt=rdt*P.slow;now+=dt;if(mode=='play'){P.t+=rdt;if(P.rush>0){P.rush-=dt;if(P.rush<=0){P.rush=0;$('rush').hidden=true}gauge()}else if(P.combo>0&&now-P.ct>2){P.combo=Math.max(0,P.combo-dt*2.4);gauge()}}
 if(mode=='win')winStep(dt);else body(dt);if(P.m!='swing')$('lg').hidden=true;holds(dt);ballsStep(dt);flood(dt);obs(dt);camera(rdt);stepPts(dt);
 if(hero.visible){draw();for(const i of[0,1])if(spk[i].visible){const f=B.feet[i];spk[i].position.set(f.u,f.v+.13,f.w+.1);spk[i].rotation.set(-.6,0,0)}}}
function loop(t){requestAnimationFrame(loop);const raw=(t-last)/1000||0;let dt=Math.min(.05,raw);last=t;if(paused||document.hidden)return;
 // yavaş telefonda çözünürlük düşer
 if(raw<.2&&mode!='menu'){slowN=slowN*.98+raw*.02;if(slowN>.026&&DPR>1.25&&t>6000){DPR-=.35;slowN=.016;size();if(DPR<1.5)sun.shadow.mapSize.set(512,512),sun.shadow.map?.dispose(),sun.shadow.map=null}}
 if(mode=='menu'&&warm++%2&&warm>9)return;   // giriş ekranında yarı hız yeter
 const n=Math.max(1,Math.ceil(dt/.017));for(let i=0;i<n;i++)step(dt/n);R.render(scene,cam)}
// ---- giriş
const gl=$('gl');
gl.addEventListener('pointerdown',e=>{if(mode!='play'||paused)return;const p=unscr(e.clientX,e.clientY);if(P.m=='ice'){A={ice:1,x:0,y:0,cx:0,cy:0};P.tu=p[0];return}if(P.sm){smack();return}if(P.rp&&P.m!='zip')return;if(P.m=='zip'){A={ice:1,z:e.clientX,x:0,y:0,cx:0,cy:0};return}if(P.m=='swing'){letgo();return}A={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,rt:0};if(P.m=='fly'&&P.k<1&&P.rush<=0)fx('nope')});
addEventListener('pointermove',e=>{if(!A)return;if(P.m=='ice'){P.tu=unscr(e.clientX,e.clientY)[0];return}if(P.m=='zip'&&A.ice){P.tu=(e.clientX-A.z)/40;return}if(A.ice)return;A.cx=e.clientX;A.cy=e.clientY;const l=Math.hypot(A.cx-A.x,A.cy-A.y);if(l>DZ)A.mv=1});
addEventListener('pointerup',()=>{if(!A)return;const q=aim(),a=A;A=null;if(a.ice)return;if(q){act(q);return}if(!a.mv){const p=unscr(a.cx,a.cy,2.9);tapAt(p[0],p[1])}});addEventListener('pointercancel',()=>A=null);
// hafif dokunma asla zıplatmaz: yalnızca rafta yürütür ya da tam üstüne dokunulan yakın şeye uzanır
let tapN=0;function tapAt(u,v){if(P.mv)return;if(P.m=='stand'&&v<P.n.v+2.2&&v>P.n.v-.8){P.wk=cl(u,-2.5,2.5);fx('tick');return}if(P.m!='hang'&&P.m!='stand')return;const a=P.m=='stand'?{u:B.u,v:B.v+.35}:anchor(),t=pick(u-a.u,v-a.v,1);if(t&&Math.hypot(t.g.u-u,t.g.v-v)<.65)return reach(t);if(tapN++<6)say('Pull back, aim, let go!',2)}
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(mode!='play')return;if(k=='p'||k=='escape')return e.repeat?0:pause(!paused);if(k=='h'||P.sm&&(k==' '||k=='enter'||k.startsWith('arrow')))return e.repeat?0:P.sm?smack():useNow();KD[k]=1;const sp=k==' '||k=='enter';if(sp||k.startsWith('arrow'))e.preventDefault();if(e.repeat&&P.m!='ice')return;
 if(sp&&P.m=='swing')return letgo();const x=(KD.arrowright||KD.d?1:0)-(KD.arrowleft||KD.a?1:0),y=(KD.arrowup||KD.w||sp?1:0)-(KD.arrowdown||KD.s?1:0);if(P.m=='ice'){P.tu=cl(B.u+x*3,-P.iz.r,P.iz.r);return}if(!x&&!y)return;if(sp)leap(x*.6,1);else swipe(x*.9,y||(P.m=='stand'?0:.25))});
const KD={};addEventListener('keyup',e=>{KD[e.key.toLowerCase()]=0});
const tap=(i,f)=>$(i).addEventListener('click',e=>{e.stopPropagation();f()});
const useNow=()=>{if(P.sm)return smack();const o=P.m=='stand'&&P.n.s==5&&P.n.k=='camp'&&open5()?OB.find(o=>o.main):nearOb();if(!o){fx('nope');say('Save it for the right spot',1.8);return}useOb(o)};for(const t of['ham','rope','shoe'])tap('t'+t,useNow);tap('lg',letgo);
function pause(v){if(mode!='play')return;paused=v;A=null;$('pau').hidden=!v;fx('mood',v)}
const quit=()=>{bank();UI.home()};
function bank(){if(P.coins&&mode!='win'&&mode!='menu'){S.coins+=P.coins;P.coins=0;save();UI.purses()}}
tap('pb',()=>{fx('tick');pause(true)});tap('res',()=>{fx('tick');pause(false)});tap('hm',()=>{pause(false);iris(quit)});tap('again',()=>{pause(false);bank();iris(start)});tap('re2',()=>iris(start));tap('hm2',()=>iris(()=>UI.home()));tap('snd2',()=>{$('snd').click();sndT()});tap('cont',cont);tap('re3',()=>{bank();iris(start)});tap('hm3',()=>iris(quit));const sndT=()=>$('snd2').textContent=$('snd').getAttribute('aria-pressed')=='true'?'Sound: on':'Sound: off';sndT();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode=='play'&&!paused)pause(true)});
function wearIt(){const im=UI.skin();if(im){dress(UI.who(),im,UI.eq.hat);$('am').querySelector('img').src=UI.face()}}
function reset(){for(const n of all.splice(base))scene.remove(n.g3);for(const n of all){n.left=0;n.rest=0;n.gv=0;n.used=n.gone?1:0;n.g=1;n.bt=0;n.sq=0;n.hit=0;if(n.k=='donut')n.th=n.tv=0}for(const c of coins)c.got=0;for(let i=lol.length;i--;){const l=lol[i];l.got=0;if(l.x){scene.remove(l.m);lol.splice(i,1)}}for(const o of OB){o.done=0;o.hp=4;o.sh=-9;o.hl=0;for(const n of o.ns||[])n.used=1;if(o.cr)for(const c of o.cr){c.f=0;c.m.position.set(c.u,c.v,c.w)}}for(const g of guards){g.o=0;g.t=-9;g.net.position.y=0;g.net.rotation.z=0}for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}chest.userData.t=0;chest.material.opacity=1;chest.scale.setScalar(1);winS.visible=false;hero.visible=true;Object.assign(P,{sf:0,tot:0,hp:3,sec:1,camp:0,coins:0,combo:0,rush:0,air:0,k:1,ct:0,saved:0,hitv:0,bk:0,falls:0,t:0,tl:{ham:0,rope:0,shoe:0},cross:null,sm:null,rp:null,need:'',ir:0,last:-9,slow:1,sv:0,mv:0,cn:null,lv:lvl()});$('rush').hidden=true;$('pk').textContent='Peak '+(P.lv+1)+' of 5';for(const k in told)delete told[k];$('cn').textContent=0;gauge();hearts();tools();put(nodes[0]);fd=V0-8;P.fg=0;C.v=V0+2.6}
function start(){UI.show('play');mode='play';reset();wearIt();say(P.lv?'Peak '+(P.lv+1)+': holds slide in faster!':'Pull down, aim up, let go!',5);$('hand').hidden=false}
function home(){mode='menu';paused=false;$('hand').hidden=true;$('tip').classList.remove('on');reset();wearIt()}
onload.f=p=>{$('ldb').style.width=p*100+'%'};
UI.init({play:()=>iris(start),stop:home,note:t=>say(t,3)});home();await UI.loadChar(UI.who());wearIt();SFX.pre?.();
{const t0=performance.now();const w=()=>{if(+$('ldb').style.width.replace('%','')>=99.9||performance.now()-t0>12000){for(const t of tiles)try{R.initTexture(t.material.map)}catch(e){}const hid=[];scene.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true}});R.compile(scene,cam);for(const o of hid)o.visible=false;$('ld').hidden=true}else setTimeout(w,120)};w()}
requestAnimationFrame(loop);
if(/^(localhost|127)/.test(location.hostname))window.__c={OB,nearOb,useOb,smack,gain,toss,ringU,tools,get fd(){return fd},set fd(v){fd=v},cont,over,cam,P,B,C,S,H_,F_,all,launch,leap,swipe,reach,pick,best,plan,act,shoes,letgo,start,step,win,put,nodes,balls,lol,coins,ice,guards,NEED,have,hitHold,sim,hw,top,grip,gift,rush,wearIt,stand,openG,lockV,anchor,topN,R,scene,V:{VM,VK,HB,GR,UL,RS},aimSet(x){A=x},get now(){return now},get mode(){return mode},render(){R.render(scene,cam)}};

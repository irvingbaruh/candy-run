import {T,K,L,nodes,scene,onload,tex,sky,bgU,spr,clouds,tiles,wallW,makeHold,setOut,ring,gumball,burst,stepPts,ptU} from './world.js';
import {B,draw,hero,shadow,loc,dress,ARM} from './hero.js';
const $=i=>document.getElementById(i),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,TAU=6.28318,V0=nodes[0].v,VT=L.top;
const fx=(k,...a)=>{try{SFX[k]&&SFX[k](...a)}catch(e){}};
let R;try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,stencil:true,powerPreference:'high-performance'})}catch(e){$('ld').hidden=true;$('go').outerHTML='<p class="panel" style="max-width:340px">This game needs 3D graphics (WebGL). Turn on hardware acceleration or try another browser.</p>';document.querySelectorAll('#home .row').forEach(e=>e.hidden=true);throw e}R.outputColorSpace=T.SRGBColorSpace;
const cam=new T.PerspectiveCamera(30,1,1,80);let VH=17,CZ=30,W=390,H=844;
function size(){W=innerWidth;H=innerHeight;const a=W/H;VH=Math.max(a>.8?14.5:16.6,7.5/a);cam.aspect=a;CZ=VH/2/Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix();R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W,H,false);bgU.asp.value=a;ptU.h.value=H*R.getPixelRatio()}
addEventListener('resize',size);size();
// kayıt, mağaza ve görünüm ui.js içinde (window.UI)
const S=UI.save,save=UI.store;
// ---- oyun durumu
const P={m:'menu',n:null,lv:0,slow:1,k:1,air:0,ct:0,rush:0,fl:0,ba:0,spin:0,bk:0,tot:0,hp:3,camp:0,vu:0,vv:0,va:0,side:1,canes:4,coins:0,combo:0,falls:0,t:0,sec:1,q:null,land:0};
const C={u:0,v:6,x:0,sh:0,z:1};let now=0,mode='menu',paused=false;
for(const n of nodes){n.o=1;n.g=1;n.left=0;n.vo=0;n.rest=0;n.by=0;makeHold(n)}
const all=nodes;let base=nodes.length;
// ---- lolipoplar: kampın ayısı bölüm başına bir sayı ister
const LP=[2,4,7,8,10,11, 15,16,19,22,24,26,27,28, 31,34,35,37,39,40,42, 46,48,54,55,56,57,58, 61,63,64],NEED=[0,3,4,4,4,0],TRAP=[17,23,27,35,39,41,47,53,55,61,63];
const lT=[0,1,2,3].map(i=>tex(`l${i}.webp`)),lolly=(u,v,w,i)=>{const m=spr(lT[i%4],.62,1.13,{depthTest:false});m.position.set(u,v,w);m.renderOrder=6;scene.add(m);return{m,u,v,got:0}},lol=[];
LP.forEach((i,k)=>{const n=nodes[i],far=(u,v)=>Math.min(...nodes.map(q=>Math.hypot(q.u-u,(q.v-v)*(q.k=='camp'?1.4:1))),...lol.map(q=>Math.hypot(q.u-u,q.v-v)*.8));let b=null,bs=-9;for(const du of[-2.1,-1.5,-.9,0,.9,1.5,2.1])for(const dv of[.7,1.2,1.7,2.3]){const u=n.u+du,v=n.v+dv;if(Math.abs(u)>3)continue;const s=Math.min(1.35,far(u,v))-Math.abs(du)*.04;if(s>bs){bs=s;b=[u,v]}}
 const l=lolly(b[0],b[1],wallW(b[0],b[1])+.95,k);l.s=n.s;lol.push(l)});
const rT=tex('bearr.webp'),yT=tex('beary.webp');for(const i of TRAP){const n=nodes[i],b=spr(rT,.78,1.39,{depthTest:true});b.renderOrder=4;b.visible=false;scene.add(b);n.trap=b;n.bt=0}
// kapıcı ayılar
function label(){const c=document.createElement('canvas');c.width=256;c.height=128;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=spr(t,2.1,1.05,{depthTest:false});m.renderOrder=7;scene.add(m);return{c,t,m}}
const lim=new Image();lim.src='a/l1.webp';
const guards=L.camps.slice(1).map((ci,k)=>{const n=nodes[ci],b=spr(yT,1.25,2.05,{depthTest:false});b.geometry.translate(0,1.02,0);b.renderOrder=6;scene.add(b);const g={n,b,s:k+1,o:0,t:-9,sh:-9,l:label()};n.guard=g;return g});
function drawLabel(g){const x=g.l.c.getContext('2d'),h=have(g.s),ok=h>=NEED[g.s];x.clearRect(0,0,256,128);x.fillStyle='#fff';x.strokeStyle=ok?'#55c832':'#ff4fa3';x.lineWidth=8;x.beginPath();x.roundRect(8,8,240,88,40);x.fill();x.stroke();x.beginPath();x.moveTo(108,94);x.lineTo(128,122);x.lineTo(148,94);x.fill();if(lim.complete&&lim.width)x.drawImage(lim,38,16,40,72);x.fillStyle='#5a2f86';x.font='800 52px SqB,sans-serif';x.textAlign='center';x.fillText(h+'/'+NEED[g.s],158,71);g.l.t.needsUpdate=true}
lim.onload=()=>guards.forEach(drawLabel);if(document.fonts)document.fonts.ready.then(()=>guards.forEach(drawLabel));
const gateOf=s=>guards.find(g=>g.s==s),open=n=>!n.guard||n.guard.o||n.i<=P.camp;
const LT=lol.length+6;   // dağdaki lolipop (buzdakiler dahil)
const have=s=>lol.reduce((a,l)=>a+(l.got&&l.s==s?1:0),0);
function lolHud(){const nd=NEED[P.sec],h=have(P.sec);$('ln').textContent=nd?h+'/'+nd:h;$('lp').classList.toggle('ok',!!nd&&h>=nd);const g=gateOf(P.sec);if(g)drawLabel(g)}
function takeL(l){l.got=1;l.t=now;P.tot++;UI.task('lolly');SFX.note?.(P.air);fx('coin');burst(l.u,l.v,4,8,{c:['#ffffff','#ff8fc4','#ffe14a'],v:3,g:2,s:.3,l:.5,star:1});
 if(P.m=='fly'){P.air++;P.k=Math.min(2,P.k+1);comb(2);if(P.air>1){pop3(['','','Yum! x2','Sweet! x3','Amazing! x4','Sugar star! x5'][Math.min(5,P.air)],l.u,l.v+1.2);if(P.air>2)fx('vox','y',{gp:1})}}
 const g=gateOf(l.s);if(g&&!g.o&&have(l.s)>=NEED[l.s]){g.o=1;g.t=now;fx('goal');fx('vox','y',{gp:0});say('The bear opens the camp!',2.6)}lolHud();const e=$('lp');e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')}
function hearts(){[...$('hp').children].forEach((e,i)=>e.classList.toggle('off',i>=P.hp))}
// coinler: bir çıkıntıdan sonrakine giden zıplayışın yolunda
const cT=tex('coin.webp'),coins=[];const coin=(u,v,w)=>{const m=spr(cT,.56,.56,{depthTest:false});m.position.set(u,v,w);m.renderOrder=6;scene.add(m);const c={m,u,v,got:0};coins.push(c);return c};
for(let i=0;i<nodes.length-1;i++){const a=nodes[i],b=nodes.slice(i+1).find(q=>q.v>a.v+1.2&&q.k!='donut');if(!b||i%3==2||b.v-a.v>5||L.ice[0]-1<b.v&&a.v<L.ice[1])continue;for(const t of[.3,.5,.7]){const u=a.u+(b.u-a.u)*t,v=a.v+(b.v-a.v)*t+3.2*t*(1-t)+.35;if(lol.every(l=>Math.hypot(l.u-u,l.v-v)>.8)&&coins.every(c=>Math.hypot(c.u-u,c.v-v)>.55))coin(u,v,wallW(u,v)+.9)}}
const ice=[];for(let i=0;i<6;i++){const v=L.ice[0]+2+i*1.75,u=[-.9,.8,-.5,.95,-.95,.4][i],l=lolly(u,v,wallW(u,v)+.5,i);l.s=5;ice.push(l);lol.push(l)}
const chest=spr(tex('chest.webp'),1.15,1.15*.97);{const n=nodes[L.chest];chest.position.set(2.32,34.72,n.w-.25);chest.renderOrder=4;chest.material.depthTest=true;scene.add(chest);n.ch=1}
const topN={i:-1,u:-.25,v:VT+.55,k:'camp',s:5,top:1};
const flag=spr(tex('i_flag.webp'),2.3,3.0);flag.position.set(1.35,VT+1.7,3);flag.renderOrder=12;scene.add(flag);flag.scale.setScalar(0);
const ham=spr(tex('i_hammer.webp'),1.25,1.25*1.02,{depthTest:false});ham.renderOrder=11;ham.visible=false;scene.add(ham);
// dağın dibi bulutların içinde
for(const[u,v,w,s,i]of[[-3,-.9,4.4,6.5,0],[2.6,-1.1,4.6,6.8,1],[0,-1.7,5.2,7.5,2],[-5.5,-.6,2,7,3],[5.6,-.5,1.6,7,0]]){const c=spr(tex('cl'+(i+1)+'.webp'),s,s/1.6);c.position.set(u,v,w);c.renderOrder=12;scene.add(c)}
// ip
const rpG=new T.PlaneGeometry(1,1,1,1),rope=new T.Mesh(rpG,new T.ShaderMaterial({transparent:true,depthTest:false,uniforms:{l:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float l;void main(){float s=step(.5,fract(q.y*l*2.2+q.x*.5));vec3 c=mix(vec3(1.,.98,.96),vec3(.95,.18,.4),s);float x=q.x*2.-1.;c*=.72+.34*sqrt(max(0.,1.-x*x));gl_FragColor=vec4(c,1.);}'}));rope.renderOrder=7;rope.visible=false;scene.add(rope);
const bar=new T.Mesh(rpG,rope.material.clone());bar.renderOrder=7;bar.visible=false;scene.add(bar);
function ropeTo(a,b,w){rope.visible=true;const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);rope.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,w);rope.rotation.z=Math.atan2(-dx,dy);rope.scale.set(.17,l,1);rope.material.uniforms.l.value=l}
const R1=ring();
// diken: buzda ayak altı
const spk=[0,1].map(()=>{const s=new T.Shape();for(const x of[-.17,0,.17]){s.moveTo(x-.07,0);s.lineTo(x,-.24);s.lineTo(x+.07,0)}const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:'#dfe9ff',depthTest:false}));m.renderOrder=8;m.visible=false;scene.add(m);return m});
// toplar
const balls=[['#ff3f94'],['#2f9fe8'],['#8a4ff0']].map(c=>{const m=gumball(c[0]);m.visible=m.sh.visible=false;return{m,on:0}});let ballT=6;
// kapalı kampın önündeki şeker halat
for(const g of guards){const n=g.n,pt=[];for(let i=0;i<=16;i++){const u=-4.1+8.2*i/16;pt.push(new T.Vector3(u,-.22*Math.sin(i/16*12.566)**2,wallW(cl(u,-3.9,3.9),n.v+1.05)+.42))}
 const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt),60,.15,8),new T.ShaderMaterial({transparent:true,uniforms:{o:{value:1}},vertexShader:'varying vec2 q;varying vec3 n;void main(){q=uv;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;varying vec3 n;uniform float o;void main(){float s=step(.5,fract(q.x*17.+q.y));vec3 c=mix(vec3(1.,.97,.95),vec3(.95,.16,.42),s);c*=.66+.42*max(0.,dot(n,normalize(vec3(-.3,.8,.6))));gl_FragColor=vec4(c,o);}'}));m.renderOrder=5;scene.add(m);g.rp=m}
// ---- kurallar
// Oyuncu parmağını geri çeker, bırakınca karakter ters yöne fırlar. Havada bir hamle hakkı var; her lolipop hakkı yeniler.
const STAY={cookie:3.2,wafer:2.3,choco:1.8,gum:4,jelly:9},SF=[0,1.35,1.02,.88,.8,.76],HB=1.64,HL=1.9,GR=17,VM=13,VK=11.6,UL=3.7;
// beş zirve: her zirveye varınca sıradaki açılır, tutunma süresi kısalır, sakızlar sıklaşır
const LK=[1.2,1,.86,.75,.66],lvl=()=>Math.min(4,S.level|0);
const perm=n=>n.k=='camp'||n.k=='cane';
// el (u,hv) noktasında hangi çıkıntı yakalanır: yukarı hızla çıkarken önünden geçilir, tepede ve düşerken tutulur
const HWD={camp:1.4,cane:.3},TOP={cookie:.36,wafer:.3,choco:.27,jelly:.3,gum:.28,camp:.42,cane:.1,donut:.5},hw=n=>HWD[n.k]||.55,cu=n=>n.k=='cane'?n.u+.1:n.u,top=n=>n.v+(TOP[n.k]||.3),
 inside=(n,u)=>{const r=Math.max(.06,hw(n)-.26);return cl(u,cu(n)-r,cu(n)+r)};
// t saniye sonra çıkıntı dışarıda olacak mı
const cyc=(n,t)=>n.trap?((now+t)*(1+P.lv*.1)+n.i*1.7)%5.6:n.k=='choco'&&n.s>2?((now+t)*(1+P.lv*.1)+n.i*1.3)%4.2:1;
function will(n,t){if(perm(n))return true;if(n===P.n||n.rest>now+t-.12)return false;const q=cyc(n,t);return q>.22&&q<2.97}
// el gerçekten çıkıntıya değiyor mu (lo: nişan yardımı için ek pay)
function hitHold(u,hv,vv,t,from,pre,lo=0){for(const n of all){if(n.used||n.k=='donut'||Math.abs(n.v-hv)>1.9||n===from&&t<.55)continue;if(n.k=='camp'&&!open(n)||vv>2.6)continue;
  if(pre?!will(n,t):!perm(n)&&(!n.g||n.o<.7))continue;const dv=hv-top(n);if(Math.abs(u-cu(n))<hw(n)+.2+lo&&dv<.3+lo&&dv>-.34-lo)return n}
 return hv>VT+.3&&vv<2.5&&Math.abs(u)<1.5?topN:null}
function sim(u,v,vu,vv,from,TM=1.7,lo=0){const dt=1/60,path=[];let t=0,hit=null,bn=0;while(t<TM){vv-=GR*dt*(vv<0?1.1:1);u+=vu*dt;v+=vv*dt;if(Math.abs(u)>UL){u=Math.sign(u)*UL;vu*=-.75;bn=1}t+=dt;if(vv>0&&guards.some(g=>!open(g.n)&&v+HB-g.n.v>.55&&v+HB-g.n.v<2.4))vv=-2.5;path.push([u,v+HB]);hit=hitHold(u,v+HB,vv,t,from,1,lo);if(hit)break}return{path,hit,t,bn}}
// nişan yardımı: az farkla kaçan atışı, eli çıkıntının kenarına tam oturtacak kadar düzeltir
function shot(vu,vv){const from=P.m=='hang'?P.n:P.ft<.55?P.from:null,s=sim(B.u,B.v,vu,vv,from);if(s.hit)return{vu,vv,s};const r=sim(B.u,B.v,vu,vv,from,1.7,.62),n=r.hit;if(!n||n===topN||r.bn)return{vu,vv,s};
 const h0=B.v+HB,gy=top(n),g2=GR*1.1;let w=vv;if(gy+.14>h0){const need=Math.sqrt(2*GR*(gy+.14-h0));if(w<need){if(need-w>1.7)return{vu,vv,s};w=need}}
 const t=w>0?w/GR+Math.sqrt(Math.max(0,2*(h0+w*w/(2*GR)-gy)/g2)):(w+Math.sqrt(Math.max(0,w*w+2*g2*(h0-gy))))/g2;if(!(t>.05))return{vu,vv,s};const x=(inside(n,B.u+vu*t)-B.u)/t,q=sim(B.u,B.v,x,w,from);return q.hit===n?{vu:x,vv:w,s:q}:{vu,vv,s}}
const fire=(vu,vv)=>{const q=shot(vu,vv);return launch(q.vu,q.vv)};
function say(t,d=2.6){const b=$('tip');b.textContent=t;b.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove('on'),d*1000)}
const told={};const once=(k,t,d)=>{if(!told[k]){told[k]=1;say(t,d)}};
function pop3(t,u,v){const e=document.createElement('div');e.className='wd';e.textContent=t;e.style.setProperty('--r',(Math.random()*12-6)+'deg');const p=scr(u,v);e.style.left=cl(p[0],60,W-60)+'px';e.style.top=p[1]+'px';$('fx').append(e);setTimeout(()=>e.remove(),900)}
const v3=new T.Vector3();function scr(u,v,w=3.2){v3.set(u,v,w).project(cam);return[(v3.x*.5+.5)*W,(.5-v3.y*.5)*H]}
function unscr(x,y,w=3.2){v3.set(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position);const t=(w-cam.position.z)/v3.z;return[cam.position.x+v3.x*t,cam.position.y+v3.y*t]}
function addCoins(n,u,v){P.coins+=n;$('cn').textContent=P.coins;$('cn').parentNode.classList.remove('bp');void $('cn').offsetWidth;$('cn').parentNode.classList.add('bp')}
const mult=()=>P.rush>0?3:1+Math.min(2,P.combo/4|0);
function gauge(){$('cx').textContent='x'+mult();$('cb').style.width=(P.rush>0?P.rush/7:P.combo/14)*100+'%';$('cmb').classList.toggle('ru',P.rush>0);SFX.heat?.(P.rush>0?1:P.combo/14)}
function comb(d){if(P.rush>0)return;P.combo=cl(P.combo+d,0,14);P.ct=now;if(P.combo>=14)rush();gauge()}
function rush(){P.rush=7;P.combo=0;P.k=2;$('rush').hidden=false;fx('party');fx('boost');fx('vox','y',{gp:0});UI.task('rush');burst(B.u,B.v,B.w+1,40,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a','#8a4ff0'],v:8,g:2,s:.34,l:1,star:1});C.sh=.2}
// ele tutunma noktası
const grip=(n,i)=>[(n===P.n?P.gu:inside(n,B.u))+(i?.2:-.2)*(n.k=='cane'?.45:1),top(n)];
function camp(n){P.camp=n.i;P.sec=n.s;P.sf=0;P.fl=Math.max(P.fl,n.v);UI.task('camp');if(P.hp<3){P.hp++;hearts()}lolHud();fx('goal');fx('vox','y',{gp:0});pop3('Camp!',0,n.v+2.6);P.canes=Math.max(P.canes,4);tools();hintCamp(n);burst(0,n.v+1,n.w+1.4,22,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a'],v:6,up:3,g:6,s:.24,l:1})}
function attach(n,instant){const ft=P.ft,fr=P.from,vs=Math.abs(P.vv);P.n=n;P.m='hang';P.land=now;P.warn=0;P.from=null;P.ft=0;P.k=1;P.spin=0;P.fl=n.v;n.by=0;n.rest=0;P.gu=instant?n.u:inside(n,B.u);
 n.left=n.full=Math.max(.95,(STAY[n.k]||99)*SF[n.s]*LK[P.lv]*Math.min(1.36,1+.12*P.sf));n.g=1;
 const hd=P.gu<B.u-.12?0:P.gu>B.u+.12?1:P.side;P.side=hd;{const g=grip(n,hd);B.hands[hd]={u:g[0],v:g[1]}}if(instant)for(const i of[0,1]){const g=grip(n,i);B.hands[i]={u:g[0],v:g[1]}}
 P.free=1e9;feet();if(instant){P.air=0;return}
 const o={cookie:['#d99a4e','#4a2415','#f0c080'],choco:['#6b3518','#8a4a28'],wafer:['#e8b36a','#ff9ec4'],gum:['#ff5fb0','#ffb0da'],jelly:['#7fe85c','#d8ffb0'],camp:['#ffffff','#ffd3e6'],cane:['#ffffff','#ff3f6e']}[n.k];burst(n.u,n.v,n.w+1,n.k=='camp'?16:9,{c:o,v:2.8,up:1.5,s:.17});
 fx('land');P.vu=cl(P.vu*.85,-4.6,4.6);P.vv=cl(P.vv,-6,2)*.5;C.sh=Math.min(.12,vs*.008);
 if(fr!==n){const dv=n.v-(fr?fr.v:P.fl);if(P.saved&&fr){pop3('Saved!',B.u,B.v+2.5);comb(2);fx('vox','y',{gp:1})}else if(dv>3.4){pop3('Big leap!',B.u,B.v+2.5);comb(2);fx('vox','y',{p:.5})}else if(now-P.last<2.4)comb(1)}
 P.last=now;P.saved=0;P.air=0;
 if(n.k=='camp'&&n.i>P.camp)camp(n);
 if(n.k=='jelly'){P.m='jelly';P.jt=0;fx('squish')}
 if(n.k=='wafer')fx('crack');
 if(n.rope)once('rope','Throw the hook at the donut!',4);
 else if(n.k!='jelly'&&!all.some(q=>q.v>n.v+1&&q.v<n.v+3.8&&!q.used&&q.k!='donut'))once('gap','Big gap! Pull again in mid-air',4);
 P.need=n.rope?'hook':n.k=='camp'&&n.s==5?'shoe':'';tools()}
function hintCamp(n){if(n.s==2)once('s2','Red bears: bounce on their heads!',4);if(n.s==3)once('s3','Chocolate slides in and out',3.5);if(n.s==4)once('s4','Watch out for giant gumballs',3);if(n.s==5)once('s5','Put on the spiked shoes',5)}
function take(c){c.got=1;c.t=now;fx('pick');addCoins(mult());UI.task('coin',mult())}
function feet(){const b=P.n;for(const i of[0,1]){const f=B.feet[i];B.feet[i]={u:f.u,v:f.v,t:now+.42+i*.12,tu:P.gu+(i?.27:-.27),tv:top(b)-3.12+(i==P.side?0:.2)}}}
function bad(n){if(n)n.nope=now;fx('nope')}
// ---- fırlama
let A=null;   // nişan: {x,y} başlangıç, {cx,cy} parmak
const PX=()=>cl(H*.17,90,150);
function aim(){if(!A)return null;const dx=A.x-A.cx,dy=A.cy-A.y,l=Math.hypot(dx,dy);if(l<16)return null;const p=cl((l-16)/PX(),0,1),air=P.m=='fly',s=lerp(air?7:6,air?VK:VM,p);return{vu:dx/l*s,vv:dy/l*s,p}}
const can=()=>mode=='play'&&!paused&&(P.m=='hang'||P.m=='fly'&&(P.k>0||P.rush>0));
function launch(vu,vv){if(!can())return false;const air=P.m=='fly',n=P.n;$('hand').hidden=true;$('tip').classList.remove('on');
 if(air){if(P.rush<=0)P.k--;P.spin=1;P.saved=P.vv<-6||P.hitv;burst(B.u,B.v-.8,B.w+.5,14,{c:['#ffffff','#ffe14a','#ff8fc4'],v:4.5,g:3,s:.3,l:.5,star:1});fx('whoosh');UI.task('air')}
 else{if(n.k=='camp'&&n.s==5&&vv>3){shoes();return true}if(!perm(n)){n.g=0;n.rest=now+1.8}P.from=n;P.n=null;P.saved=0;P.air=0;burst(n.u,n.v-.6,n.w+.8,7,{c:['#ffffff','#ffd9ec'],v:2.5,s:.14,l:.5})}
 P.hitv=0;P.m='fly';P.ft=0;P.vu=vu;P.vv=vv;P.side=vu<0?0:1;P.need='';tools();fx('jump');fx('vox','j',{p:air?.9:.6,gp:air?.5:1.3});UI.task('leap');return true}
function drop(why){const n=P.n;if(n&&!perm(n)){n.g=0;n.rest=now+1.8}P.from=n;P.n=null;P.m='fly';P.ft=.3;P.vu=0;P.vv=0;P.need='';tools();rope.visible=bar.visible=ham.visible=false;if(P.cn&&P.cn.g3.scale.x<.5){P.cn.g3.visible=false;P.cn.used=1;P.canes++}P.cn=null;if(why)return;fx('squish');fx('vox','o',{p:.7});once('sv','Quick! Pull again in mid-air',2.6)}
// ---- aletler
function tools(){$('nh').textContent=P.canes;$('tham').classList.toggle('gl',P.need=='ham');$('thook').classList.toggle('gl',P.need=='hook');$('tshoe').classList.toggle('gl',P.need=='shoe')}
function hammer(){if(mode!='play'||paused||P.m!='hang'||P.n.k=='camp'&&P.n.s==5)return;if(P.canes<1){say('No canes left. Camp has more');return bad()}
 const up=all.filter(n=>n.v>P.n.v+2.95&&n.v<P.n.v+5.5&&n.k!='donut').sort((a,b)=>a.v-b.v)[0],v=P.n.v+2.05;let u=cl(up?(P.n.u+up.u)/2:P.n.u*.6,-2.3,2.3);const fr=x=>all.every(n=>Math.hypot(n.u-x,n.v-v)>1.25);if(!fr(u)){let ok;for(let d=.3;d<2.6&&!ok;d+=.3)for(const s of[1,-1]){const x=u+s*d;if(Math.abs(x)<2.5&&Math.abs(x-P.n.u)<2.6&&fr(x)){u=x;ok=1;break}}if(!ok){say('No room here');return bad()}}
 P.canes--;P.m='ham';P.ht=0;P.hk=0;P.n.left=P.n.full;const n={i:all.length,u,v,k:'cane',s:P.n.s,w:wallW(u,v),o:1,g:1,left:0,pop:1e9,vo:0};all.push(n);makeHold(n);n.g3.scale.setScalar(.001);P.cn=n;P.side=u<P.n.u?0:1;P.need='';tools()}
function hook(){if(P.m!='hang'||!P.n.rope)return;const d=nodes[P.n.donut];P.m='throw';P.ht=0;P.d=d;P.need='';tools();fx('whoosh')}
function letgo(){$('lg').hidden=true;rope.visible=bar.visible=false;B.a*=.5;const sp=P.tv*P.L;P.from=null;P.n=null;P.m='fly';P.ft=0;P.k=1;P.air=0;P.fl=75;P.saved=0;P.vu=cl(sp*.95,-7,7);P.vv=11+Math.min(2.5,Math.abs(sp)*.4);P.side=P.vu<0?0:1;fx('zip');fx('vox','y',{gp:1});pop3(Math.abs(sp)>3?'Wheee!':'Hop!',B.u,B.v+2)}
function shoes(){if(P.m!='hang'||P.n.k!='camp'||P.n.s!=5)return;P.m='ice';P.iv=0;P.tu=0;P.need='';tools();fx('zip');P.ph=0;P.hit=-9;ballT=.9;say('Slide your finger to steer',3);$('hand').hidden=true;P.n=null}
// ---- düşme
function fall(){if(P.m=='fall')return;P.m='fall';P.ft=0;P.vv=Math.min(P.vv,-5);P.va=Math.random()<.5?-3:3;P.combo=0;P.rush=0;$('rush').hidden=true;gauge();P.falls++;P.sf++;P.hp--;hearts();fx('vox','o',{gp:0});fx('slip');A=null;R1.visible=false}
function over(){mode='over';$('hud').hidden=true;$('tip').classList.remove('on');respawn();P.combo=0;gauge();const h=Math.round(Math.max(0,(nodes[P.camp].v-V0))/(VT-V0)*320);$('o1').textContent=h+' m';$('o2').textContent=P.tot;$('o3').textContent=P.coins;$('cont').disabled=P.coins<50;$('over').hidden=false;fx('lose')}
function cont(){if(P.coins<50)return;P.coins-=50;$('cn').textContent=P.coins;P.hp=3;hearts();iris(()=>{$('over').hidden=true;$('hud').hidden=false;mode='play';respawn()})}
function respawn(){P.canes=Math.max(P.canes,4);const n=nodes[P.camp];for(const q of all)q.rest=0;for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}ballT=5;put(n);C.v=n.v+2.2;C.u=0}
function put(n){B.u=n.u;B.v=top(n)-HL;B.a=0;B.sx=B.sy=1;P.vu=P.vv=P.va=0;A=null;P.slow=1;attach(n,true);for(const i of[0,1]){const f=B.feet[i];f.u=f.tu;f.v=f.tv}P.last=-9;P.sec=n.s;lolHud();P.need=n.s==5?'shoe':'';tools();if(mode=='play')hintCamp(n)}
function iris(f){const e=$('iris');e.classList.add('on');setTimeout(()=>{f();e.classList.remove('on')},360)}
// ---- adım
function hands(dt){const n=P.n,wv=P.m=='hang'&&P.rush<=0&&n.full<50&&n.left<n.full*.3;for(const i of[0,1]){if((P.m=='ham'||P.m=='throw')&&i==P.side)continue;let g=grip(n,i),k=34;if(wv&&i!=P.side){g=[B.u+(i?.72:-.72)+Math.sin(now*19)*.1,B.v+1.3+Math.sin(now*26)*.14];k=16}const h=B.hands[i],q=1-Math.exp(-dt*k);h.u+=(g[0]-h.u)*q;h.v+=(g[1]-h.v)*q}}
// elden asılı sarkaç: kol boyu sıkı, yana salınım serbest
function hang(tu,tv,gu,gv,dt,st){let x=B.u-gu,y=B.v-gv,r=Math.hypot(x,y)||.01;const r0=Math.hypot(tu-gu,tv-gv),th=Math.atan2(x,-y),tt=Math.atan2(tu-gu,gv-tv),ex=x/r,ey=y/r,tx=-ey,ty=ex,vr=P.vu*ex+P.vv*ey,vt=P.vu*tx+P.vv*ty;let d=th-tt;if(d>3.14)d-=TAU;if(d<-3.14)d+=TAU;
 const ar=-(r-r0)*300-vr*25,at=-d*r*(st?150:40)-vt*(st?16:4.6);P.vu+=(ar*ex+at*tx)*dt;P.vv+=(ar*ey+at*ty)*dt;B.u+=P.vu*dt;B.v+=P.vv*dt;const ta=cl(th*.8,-.8,.8);P.va+=((ta-B.a)*130-P.va*15)*dt;B.a+=P.va*dt}
function spring(tu,tv,ta,dt,k=120,c=13){P.vu+=((tu-B.u)*k-P.vu*c)*dt;P.vv+=((tv-B.v)*k-P.vv*c)*dt;B.u+=P.vu*dt;B.v+=P.vv*dt;P.va+=((ta-B.a)*90-P.va*9)*dt;B.a+=P.va*dt}
const eo=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function hero_(dt){const W0=()=>wallW(B.u,B.v);
 if(P.m=='hang'||P.m=='ham'||P.m=='throw'||P.m=='slip'){const n=P.n,gu=P.gu,gv=top(n);const sd=P.side?-.3:.3;let tu=gu+sd,tv=gv-HL,st=0;B.hd=lerp(B.hd||0,.15,.12);B.sl=lerp(B.sl||0,.13,.12);{const q=P.m=='hang'&&aim();if(q){const l=Math.hypot(q.vu,q.vv);tu-=q.vu/l*q.p*.75;tv-=q.vv/l*q.p*.45;st=1;B.sy=lerp(B.sy,1+.1*q.p,.3);P.pull=q.p}else P.pull=0}const br=Math.sin(now*2.4)*.02,tr=P.m=='hang'&&n.full<50&&n.left<n.full*.3?Math.sin(now*55)*.018:0;hang(tu+tr,tv+br,gu,gv,dt,st);B.w=lerp(B.w,Math.max(W0(),n.w-.1)+.12,1-Math.exp(-dt*12));B.sy=lerp(B.sy,1+br*.6,.2);B.sx=lerp(B.sx,1,.2);B.ha=lerp(B.ha,cl((n.u-B.u)*.15+Math.sin(now*.9)*.05,-.25,.25),.1);hands(dt);
  for(const i of[0,1]){const f=B.feet[i];if(now>f.t){const k=1-Math.exp(-dt*18);f.u+=(f.tu-f.u)*k;f.v+=(f.tv-f.v)*k}else{const c=Math.cos(B.a*1.25),s=Math.sin(B.a*1.25),x=i?.24:-.24,y=-1.3+(i==P.side?.12:0),k=1-Math.exp(-dt*16);f.u+=(B.u+x*c-y*s-f.u)*k;f.v+=(B.v+x*s+y*c-f.v)*k}}}
 if(P.m=='hang'){const n=P.n;if(n.full<50&&P.rush<=0){n.left-=dt;if(n.left<n.full*.3&&!P.warn){P.warn=1;fx('tock')}if(n.left<=0){drop();return}}
}
 if(P.m=='jelly'){P.jt+=dt;const n=P.n,t=P.jt;B.sy=lerp(1,.7,Math.min(1,t/.18));B.sx=lerp(1,1.2,Math.min(1,t/.18));B.v-=dt*2.2;for(const i of[0,1])B.feet[i].v=B.v-1.1;if(t>.18){fx('boing');pop3('Boing!',B.u,B.v+2);n.g=0;n.rest=now+1.5;P.from=n;P.n=null;P.m='fly';P.ft=0;P.vu=(n.u>0?-1:1)*1.9;P.vv=15.4;P.k=1;P.saved=0;fx('vox','y',{gp:1});burst(n.u,n.v,n.w+1,14,{c:['#7fe85c','#d8ffb0'],v:4,up:2})}}
 if(P.m=='fly')fly(dt);
 if(P.m=='ham'){P.ht+=dt;const n=P.cn,cy=.3,k=P.ht/cy|0,q=P.ht/cy%1,s=P.side,tu=n.u+(s?-.25:.25),tv=n.v-.2;const sw=q<.55?eio(q/.55):1-eo((q-.55)/.45)*1;const a=sw*1.25*(s?1:-1);const h=B.hands[s];const pu=lerp(tu-(s?.5:-.5)*1,tu-(s?.65:-.65),sw),pv=tv-.72-sw*.25;h.u+=(pu-h.u)*.4;h.v+=(pv-h.v)*.4;ham.visible=true;ham.scale.x=s?1:-1;ham.position.set(h.u+(s?.28:-.28)*Math.cos(a),h.v+.42,B.w+1);ham.rotation.z=(s?-1:1)*(.15-sw*1.1);
  if(k>P.hk&&P.ht/cy%1<.6){P.hk=k;n.g3.scale.setScalar([0,.55,.8,1][Math.min(3,k)]);fx('tock');fx('bump');burst(n.u,n.v,n.w+1,7,{c:['#ffe14a','#ffffff'],v:4,g:2,s:.3,l:.4,star:1});C.sh=.1;if(k==1)pop3('Tock!',n.u+.6,n.v+.9);if(k>=3){ham.visible=false;P.m='hang';P.n.left=Math.max(P.n.left,2.2);P.cn=null;}}}
 if(P.m=='throw'){P.ht+=dt;const d=P.d,q=Math.min(1,P.ht/.32),h=B.hands[P.side];P.side=1;h.u=B.u+.3;h.v=B.v+1.35;ropeTo([lerp(h.u,d.u,q),lerp(h.v,d.v,q)+Math.sin(q*3.14)*.6],[h.u,h.v],B.w+.9);if(q>=1){fx('pop');burst(d.u,d.v,d.w+1,10,{c:['#ff6fb5','#ffe14a'],v:3});P.n.g=0;P.n.rest=now+2;P.m='swing';P.L=Math.hypot(d.u-h.u,d.v-h.v);P.th=Math.atan2(h.u-d.u,d.v-h.v);P.tv=.2;P.sw=0;$('lg').hidden=false;once('lg','Tap to let go!',4)}}
 if(P.m=='swing'){const d=P.d;P.L=lerp(P.L,4.5,1-Math.exp(-dt*1.6));const gv=30/P.L;P.tv-=gv*Math.sin(P.th)*dt;const E=P.tv*P.tv/2+gv*(1-Math.cos(P.th)),E1=gv*(1-Math.cos(.64));P.tv*=1+(E1-E)/E1*dt*1.1;const o=P.th;P.th+=P.tv*dt;if(o<0&&P.th>=0)P.sw++;const bu=d.u+P.L*Math.sin(P.th),bv=d.v-P.L*Math.cos(P.th);B.a=lerp(B.a,P.th*1.05-P.tv*.05,.3);const c=Math.cos(B.a),s=Math.sin(B.a);B.u=bu+s*1.42;B.v=bv-c*1.42;P.vu=P.tv*P.L;P.vv=0;B.w=lerp(B.w,Math.max(W0(),wallW(bu,bv))+.9,.1);for(const i of[0,1]){const q=i?.36:-.36;B.hands[i].u=bu+c*q;B.hands[i].v=bv+s*q;B.feet[i].u=B.u+s*1.35+(i?.2:-.2)-P.tv*.35;B.feet[i].v=B.v-c*1.35+(i?.1:0)}
  ropeTo([d.u,d.v-.35],[bu,bv+.05],B.w+.8);bar.visible=true;bar.position.set(bu,bv,B.w+.82);bar.rotation.z=B.a+1.5708;bar.scale.set(.2,1.35,1);bar.material.uniforms.l.value=1.6;const ok=P.th>.2&&P.tv>-.25;$('lg').classList.toggle('ok',ok);if(P.sw>7)letgo()}
 if(P.m=='ice'){P.ph+=dt*9;const hit=now-P.hit<.55;if(hit){P.iv=lerp(P.iv,-4.2,.3)}else P.iv=lerp(P.iv,2.7,1-Math.exp(-dt*5));const pv=B.v;B.v=Math.max(L.ice[0]-1.5,B.v+P.iv*dt);const du=cl(P.tu,-1.15,1.15)-B.u;B.u+=cl(du,-3.6*dt,3.6*dt);B.a=lerp(B.a,hit?Math.sin(now*22)*.2:cl(-du*.22,-.3,.3),.2);B.w=lerp(B.w,W0()+.15,.2);B.sy=lerp(B.sy,1,.1);B.sx=lerp(B.sx,1,.1);B.ha=Math.sin(P.ph)*.05;P.vu=0;P.vv=P.iv;
  for(const i of[0,1]){const q=Math.sin(P.ph+(i?0:3.14)),s=loc(i?163:95,173),h=B.hands[i],f=B.feet[i];h.u=s[0]+(i?.14:-.14);h.v=s[1]+.52+q*.34;if(hit){h.v=s[1]+.2+Math.sin(now*30+i)*.2;h.u+=(i?.4:-.4)}f.u=B.u+(i?.27:-.27);f.v=B.v-1.28-q*.24+(hit?.1:0);const sp=spk[i];sp.visible=true;sp.position.set(f.u+(i?.04:-.02),f.v-.02,B.w+.8)}
  if(!hit&&(P.ph/3.14|0)!=P.ps){P.ps=P.ph/3.14|0;fx('tick');burst(B.feet[P.ps%2].u,B.feet[P.ps%2].v-.1,B.w+.5,4,{c:['#ffffff','#bfe9ff'],v:2,s:.13,l:.5})}
  for(const c of ice)if(!c.got&&Math.abs(c.u-B.u)<.6&&Math.abs(c.v-B.v-.2)<.9&&!(now-c.back<1))takeL(c);
  const mm=Math.round((B.v-L.ice[0])/(L.ice[1]-L.ice[0])*100);if(B.v>L.ice[1]-.6){for(const s of spk)s.visible=false;const to=all.find(q=>q.v>L.ice[1]+.5&&q.k!='donut');P.n=null;P.from=null;P.m='fly';P.ft=0;P.k=2;P.fl=L.ice[1];P.air=0;P.saved=0;{const h=to.v-B.v-HB+.7;P.vv=Math.sqrt(2*GR*h);P.vu=(to.u-B.u)/(P.vv/GR+.28)}fx('jump');fx('vox','y',{gp:0});say('Almost there!',2)}}
 if(P.m=='fall'){P.ft+=dt;P.vv-=20*dt;B.u+=P.vu*dt;B.v+=P.vv*dt;B.a+=P.va*dt*.5;B.w=lerp(B.w,W0()+1.1,.06);for(const i of[0,1]){const s=loc(i?163:95,173),f=loc(i?154:101,302);B.hands[i].u=s[0]+(i?.5:-.5)+Math.sin(now*24+i*2)*.25;B.hands[i].v=s[1]+.55+Math.cos(now*27+i)*.25;B.feet[i].u=f[0]+(i?.35:-.35);B.feet[i].v=f[1]-.6+Math.sin(now*25+i*3)*.3}if(P.ft>.45&&!P.ir){P.ir=1;iris(()=>{P.ir=0;if(P.hp<1)over();else respawn()})}}
 if(P.m=='win'){P.wt+=dt}
}
// kapıya eksik gelen geri dönmez: ayı, eksik kadar lolipopu kampın hemen altına atar
function gift(g){const m=NEED[g.s]-have(g.s),ny=lol.filter(l=>!l.got&&l.s==g.s&&g.n.v-l.v<5.5&&l.v<g.n.v),near=ny.length;for(const l of ny)l.hl=now+12;let k=m-near;if(k<=0)return;const hs=all.filter(n=>!n.used&&n.k!='donut'&&n.v<g.n.v-.5&&n.v>g.n.v-7);
 while(k-->0){let b=null,bs=-9;for(let u=-2.7;u<=2.7;u+=.45)for(let v=g.n.v-4.6;v<=g.n.v-1.1;v+=.35){const dh=Math.min(...hs.map(n=>Math.hypot(n.u-u,n.v+.2-v))),dl=Math.min(9,...lol.filter(l=>!l.got).map(l=>Math.hypot(l.u-u,l.v-v))),rc=hs.some(n=>v-n.v>.6&&v-n.v<3.4&&Math.abs(n.u-u)<2.2);if(!rc||dh<.85||dl<1.15)continue;const s=Math.min(dl,2)-Math.abs(dh-1.3)*.4+Math.random()*.3;if(s>bs){bs=s;b=[u,v]}}
  if(!b)break;const l=lolly(b[0],b[1],wallW(b[0],b[1])+.95,lol.length);l.s=g.s;l.x=1;l.hl=now+12;l.bt=now;l.bu=g.b.position.x;l.bv=g.n.v+1.6;lol.push(l)}
 fx('whoosh');fx('gift')}
// ---- uçuş
function fly(dt){B.hd=lerp(B.hd||0,0,.2);B.sl=lerp(B.sl||0,.04,.2);P.ft+=dt;P.vv-=GR*dt*(P.vv<0?1.1:1);B.u+=P.vu*dt;B.v+=P.vv*dt;if(Math.abs(B.u)>UL){B.u=Math.sign(B.u)*UL;P.vu*=-.75;fx('bump')}
 const up=P.vv>0,ex=k=>1-Math.exp(-dt*k);B.w=lerp(B.w,wallW(B.u,B.v)+1,ex(9));P.ba=lerp(P.ba,cl(-P.vu*.06,-.55,.55)*(up?1:.5),ex(12));P.spin=Math.max(0,P.spin-dt*2.6);B.a=P.ba+(P.spin>0?(P.vu<0?1:-1)*TAU*(1-eo(1-P.spin)):0);
 B.sy=lerp(B.sy,1+cl(Math.abs(P.vv)*.011,0,.13),ex(14));B.sx=lerp(B.sx,1-cl(Math.abs(P.vv)*.007,0,.08),ex(14));B.ha=lerp(B.ha,cl(-P.vu*.03,-.2,.2)+(up?0:Math.sin(now*9)*.05),ex(10));
 let near=null,nd=2.1;if(P.vv<4)for(const n of all){if(n.used||n===P.from&&P.ft<.55||n.o<.6||!n.g||n.k=='donut'||n.k=='camp'&&!open(n)||Math.abs(B.u+P.vu*.1-cu(n))>hw(n)+.45)continue;const d=Math.hypot(inside(n,B.u)-B.u,top(n)-B.v-HB);if(d<nd){nd=d;near=n}}
 const c=Math.cos(B.a),s=Math.sin(B.a),lim=(x,y)=>[x*c-y*s,x*s+y*c];
 for(const i of[0,1]){const sg=i?1:-1,lead=i==P.side,sh=loc(i?163:95,173),h=B.hands[i];let q=up?(lead?lim(sg*.06,ARM*1.12):lim(sg*.42,-ARM*.7)):lim(sg*(.42+Math.sin(now*19+i*2)*.1),ARM*(.82+Math.sin(now*23+i)*.1)),tu=sh[0]+q[0],tv=sh[1]+q[1];if(near&&(lead||nd<1.2)){const g=grip(near,i),k=cl(1.5-nd*.6,0,1);tu=lerp(tu,g[0],k);tv=lerp(tv,g[1],k)}const m=P.spin>0?1:ex(26);h.u+=(tu-h.u)*m;h.v+=(tv-h.v)*m;
  const f=B.feet[i],l=up?lim(sg*.2+(lead?-.02:.06*sg),-1.38+(lead?.3:0)):lim(sg*(.36+Math.sin(now*15+i*3)*.08),-1.16+Math.sin(now*17+i*2)*.1),m2=P.spin>0?1:ex(18);f.u+=(B.u+l[0]-P.vu*.03-f.u)*m2;f.v+=(B.v+l[1]-f.v)*m2}
 const rr=P.rush>0?1.9:.8;for(const l of lol)if(!l.got&&!(now-l.bt<.5)&&Math.abs(l.u-B.u)<rr&&Math.abs(l.v-B.v-.4)<rr+.65)takeL(l);
 for(const q of coins)if(!q.got&&Math.abs(q.u-B.u)<rr-.1&&Math.abs(q.v-B.v-.4)<rr+.6)take(q);
 {const n=nodes[L.chest];if(n.ch&&Math.hypot(B.u-2.32,B.v+.4-34.72)<1.5){n.ch=0;fx('gift');fx('vox','y',{gp:0});chest.userData.t=now;burst(2.3,34.9,4,26,{c:['#ffd23f','#ff4fa0','#37b3f2','#63c63a'],v:5,up:4,s:.24});addCoins(25);pop3('+25',2.1,36)}}
 // kırmızı ayı: kafasına basan sekerek yükselir, alttan çarpan geri düşer
 for(const n of nodes){if(!n.trap||n.by<.5||Math.abs(n.v-B.v)>3)continue;const dx=B.u-n.u,ff=B.v-1.3-n.v;
  if(P.vv<-.5&&Math.abs(dx)<.95&&ff>-.75&&ff<.85){P.vv=13;P.vu*=.6;P.k=Math.min(2,P.k+1);P.ft=.1;P.air++;n.sq=now+1.6;comb(3);UI.task('bear');fx('boing');fx('vox','y',{gp:.8});addCoins(3*mult());pop3('Boing! +'+3*mult(),n.u,n.v+1.4);burst(n.u,n.v,n.w+1,16,{c:['#ff4f6a','#ffffff','#ffe14a'],v:5,g:3,s:.3,l:.5,star:1});continue}
  if(P.rush<=0&&now>P.bk&&Math.abs(dx)<.7&&B.v+1>n.v-.8&&B.v-.9<n.v+.3&&P.vv>-3){P.bk=now+.7;P.vu=(dx>=0?1:-1)*3.6;P.vv=Math.min(P.vv,1)-1.5;P.hitv=1;comb(-4);fx('bonk');fx('vox','o',{gp:0});C.sh=.25;burst(B.u,B.v+1,B.w+1,10,{c:['#ff4f6a','#ffffff'],v:4,g:3,s:.28,l:.5,star:1});once('sv','Quick! Pull again in mid-air',2.6)}}
 for(const g of guards){const y=B.v+HB-g.n.v;if(open(g.n)){if(y>1.1&&y<4&&g.n.i>P.camp)camp(g.n);continue}
  if(y>.55&&y<2.4&&P.vv>0||P.vv<=0&&Math.abs(y)<.5&&Math.abs(B.u)<1.7&&now>P.bk){const up=P.vv>0;P.bk=now+.4;g.sh=now;g.bp=now;gift(g);if(up){B.v=Math.min(B.v,g.n.v-HB+.55);P.vv=-2.5;P.vu*=.5}else{P.vv=6.5;P.vu=(B.u>=0?1:-1)*3.2}P.k=Math.max(1,P.k);P.ft=Math.max(P.ft,.3);fx('boing');fx('nope');C.sh=.1;const m=NEED[g.s]-have(g.s);say('Catch '+m+(m>1?' lollipops':' lollipop')+' and the bear opens the way!',3)}}
 const h=hitHold(B.u,B.v+HB,P.vv,P.ft,P.from);if(h===topN)win();else if(h)attach(h);else if(B.v<P.fl-(P.lv?9:11)||B.v<V0-4.2)fall()}
function holds(dt){const tg=A&&A.s&&A.s.hit;for(const n of all){if(n.v<C.v-14||n.v>C.v+14){n.g3.visible=false;if(n.trap)n.trap.visible=false;continue}n.g3.visible=!n.used;const pm=perm(n)||n.k=='donut';let on=9;
  if(!pm){
   if(n!==P.n){if(n.rest>now)n.g=0;else if(n.trap){const q=cyc(n,0);n.g=q<3?1:0;on=3-q;const b=q>3.35&&q<5.2&&!(n.sq>now);if(b&&!n.bt&&Math.abs(n.v-C.v)<8)fx('chirp');n.bt=b}else if(n.k=='choco'&&n.s>2){const q=cyc(n,0);n.g=q<3?1:0;on=3-q}else n.g=1}else{n.bt=0;on=n.left}
   if(n.trap){n.by+=((n.bt?1:0)-n.by)*(1-Math.exp(-dt*14));const b=n.trap,sq=n.sq>now?Math.max(.4,1-(n.sq-now-1.3)*2):1;b.visible=n.by>.02;b.position.set(n.u+Math.sin(now*17)*.04*n.by,n.v-.1-.2*n.by,n.w+lerp(-1.3,.5,n.by));b.scale.set(2-sq>1?1+(1-sq)*.5:1,sq,1);b.rotation.z=Math.sin(now*6)*.1*n.by}
   if(n.g){n.vo+=((1-n.o)*300-n.vo*21)*dt;n.o=Math.min(1.13,n.o+n.vo*dt)}else{n.vo=0;n.o=Math.max(0,n.o-dt*3.2)}
   let sx=0,sy=0;if(n.g&&(n===P.n?n.left/n.full<.3&&P.rush<=0:on<.6)){sx=Math.sin(now*50+n.i)*.035;sy=Math.cos(now*43)*.02}if(n.nope&&now-n.nope<.35)sx+=Math.sin((now-n.nope)*40)*.08;
   const ly=n===P.n?-.06*Math.exp(-(now-P.land)*9)-(P.pull||0)*.07:0;setOut(n,n.o,sx,sy+ly)}
  else if(n.nope&&now-n.nope<.35)n.m3.position.x=Math.sin((now-n.nope)*40)*.08;
  const wr=!pm&&n!==P.n&&n.g&&on<.7,hot=n===tg||n.k=='donut'&&P.need=='hook'||wr;n.ga=lerp(n.ga||0,hot?1:0,1-Math.exp(-dt/Math.max(.2,P.slow)*(n===tg?30:12)));n.gl.material.opacity=n.ga*(.82+.18*Math.sin(now*9));n.gl.visible=n.ga>.02;n.gl.material.color.setRGB(1,wr&&n!==tg?.35:1,wr&&n!==tg?.4:1);const sc=1+n.ga*.05*Math.sin(now*9);n.gl.scale.set(sc,sc,1)}
 const n=P.n,sh=P.m=='hang'&&n&&n.full<50&&mode=='play'&&P.rush<=0;R1.visible=sh;if(sh){const f=cl(n.left/n.full,0,1);R1.position.set(n.u,n.v-.02,n.w+.72);R1.material.uniforms.p.value=f;R1.material.uniforms.c.value.setStyle(f>.55?'#55c832':f>.3?'#ffa51f':'#f0205a',T.LinearSRGBColorSpace);const s=(f<.3?1+.06*Math.sin(now*22):1)*(1+.5*Math.exp(-(now-P.land)*10));R1.scale.setScalar(s)}}
function ballsStep(dt){const ic=P.m=='ice',zone=mode=='play'&&(ic||P.sec>=(P.lv>1?2:3)&&(P.m=='hang'||P.m=='fly'||P.m=='ham')&&!(P.n&&(P.n.k=='camp'||P.n.rope)));if(zone){ballT-=dt;if(ballT<0){const b=balls.find(b=>!b.on),esc=1;if(b&&esc){b.on=1;b.t=0;b.wn=ic?.55:1.35;b.u=ic?cl(B.u+(Math.random()-.5)*1.2,-1.1,1.1):cl(B.u+(Math.random()-.5)*.8,-2.5,2.5);b.v=C.v+VH/2+1.4;b.r=ic?.62:.78;b.s=1;b.hitd=0;fx('chirp');b.a=0;if(!ic)once('ball','Gumball! Get out of its way',2.5);ballT=ic?.8+Math.random()*.45:[0,0,6,4.6,3.3,2.9][P.sec]*(1-P.lv*.1)+Math.random()*1.8}}}
 const wn=$('warn');let w=0;for(const b of balls){if(!b.on)continue;b.t+=dt;if(b.t<b.wn){b.v=C.v+VH/2+1.2;w=1;const p=scr(b.u,C.v+VH/2-2.6);wn.style.left=cl(p[0],34,W-34)+'px'}else{const sp=ic?7.2:8.5;b.v-=sp*dt;b.a+=sp/b.r*dt;const ww=wallW(b.u,b.v)+b.r*.92+Math.abs(Math.sin(b.t*5))*.25;b.w=b.w?lerp(b.w,ww,.3):ww;b.m.visible=b.m.sh.visible=true;b.m.scale.setScalar(b.r);b.m.position.set(b.u,b.v,b.w);b.m.rotation.set(-b.a*-1,0,.4);b.m.sh.position.set(b.u+.3,b.v-.5,b.w-b.r+.05);b.m.sh.scale.setScalar(b.r);
   if(!b.hitd&&Math.abs(b.u-B.u)<b.r+.34&&Math.abs(b.v-B.v-.3)<b.r+.85&&mode=='play'&&(ic||P.m=='hang'||P.m=='fly'||P.m=='ham')){b.hitd=1;fx('bonk');C.sh=.35;burst(B.u,B.v+.6,B.w+1,14,{c:['#ffffff','#ffe14a','#ff8fc4'],v:5,g:3,s:.34,l:.5,star:1});if(P.rush>0&&!ic){b.on=0;b.w=0;b.m.visible=b.m.sh.visible=false;addCoins(5);pop3('Pow! +5',b.u,b.v+1)}else if(ic){P.hit=now;comb(-3);fx('vox','o');const l=ice.filter(l=>l.got).pop();if(l){l.got=0;l.back=now;P.tot--;lolHud();pop3('-1',B.u,B.v+2)}}else{const sd=B.u>=b.u?1:-1;if(P.m!='fly')drop(1);P.ft=.1;P.vu=sd*4.4;P.vv=3;P.k=Math.max(1,P.k);P.hitv=1;P.spin=.9;comb(-5);fx('vox','o',{gp:0});once('sv2','Quick! Pull again to save yourself',2.6)}}
   if(b.v<C.v-VH/2-2){b.on=0;b.w=0;b.m.visible=b.m.sh.visible=false}}}wn.hidden=!w}
function camera(dt){let tv=B.v+(P.fl<V0+1?1.7:2.6),tu=B.u*.34,z=1;if(mode=='menu'){tv=V0+2.1;tu=Math.sin(now*.4)*.5;z=.92}if(P.m=='fly'){tv=Math.max(P.fl-4.6,B.v+2.3+cl(P.vv*.13,-1.6,1.6));if(A)z=.97}if(P.pull)z=1+P.pull*.05;if(P.m=='swing'){tv=76.6;tu=.1}if(P.m=='fall')tv=C.v;if(P.m=='win'){tv=VT+(W>H?1.9:3.3+cl(2.16-H/W,0,.7)*4.6);tu=W>H?-1.6:.3;z=.8}const k=1-Math.exp(-dt*(P.m=='fly'?6:5));C.v+=(tv-C.v)*k;C.u+=(tu-C.u)*(1-Math.exp(-dt*3));C.z+=(z-C.z)*(1-Math.exp(-dt*2));C.v=Math.max(C.v,V0+1.5);C.sh=Math.max(0,C.sh-dt);const s=C.sh*.8,sx=Math.sin(now*71)*s,sy=Math.cos(now*83)*s;
 C.x=lerp(C.x,cl(P.vu*.1,-.9,.9),.05);cam.position.set(C.u+(C.u+C.x)*2.2+sx,C.v-.7+sy,2.6+CZ*C.z);cam.lookAt(C.u+sx,C.v+sy,2.6);
 const a=cl((C.v-V0-1)/(VT-V0),0,1);sky(a);bgU.tm.value=now;for(const c of clouds){c.visible=Math.abs(c.position.y-C.v)<20;c.position.x=c.userData.x+Math.sin(now*.08*c.userData.s*5+c.userData.p)*1.2}for(const t of tiles){const b=t.geometry.boundingSphere;t.visible=Math.abs(b.center.y-C.v)<7.5+VH/2+1.5}
 for(const c of coins){const m=c.m;if(Math.abs(c.v-C.v)>12){m.visible=false;continue}m.visible=true;if(c.got){const q=(now-c.t)/.35;if(q>=1){m.visible=false;continue}m.position.y=c.v+q*1.1;m.material.opacity=1-q;m.scale.setScalar(1+q*.4)}else{m.scale.set(Math.cos(now*3+c.u*2)*.35+.68,1,1);m.position.y=c.v+Math.sin(now*3+c.u)*.05;m.material.opacity=1}}
 for(const l of lol){const m=l.m;if(Math.abs(l.v-C.v)>12){m.visible=false;continue}m.visible=true;if(l.got){const q=(now-l.t)/.45;if(q>=1){m.visible=false;continue}m.position.y=l.v+q*1.6;m.scale.setScalar(1+Math.sin(q*3.14)*.5);m.material.opacity=1-q*q}else{m.material.opacity=1;m.scale.setScalar(l.hl>now?1.25+.14*Math.sin(now*8):1);m.position.y=l.v+Math.sin(now*3+l.u*2)*.07;if(l.bt){const q=cl((now-l.bt)/.6,0,1);m.position.x=lerp(l.bu,l.u,q);m.position.y=lerp(l.bv,l.v,q)+Math.sin(q*3.14)*1.6}m.rotation.z=Math.sin(now*2.2+l.u*3)*.16}}
 for(const g of guards){const b=g.b,n=g.n;{const r=g.rp,q=now-g.t,o=open(n);r.visible=Math.abs(n.v-C.v)<13&&(!o||q<.9);if(r.visible){const w=now-(g.bp||-9);r.position.y=n.v+1.05-(o?q*q*9:0)+(w<.8?Math.sin(w*26)*.28*Math.exp(-w*5):0);r.rotation.z=o?q*.5:0;r.material.uniforms.o.value=o?1-q/.9:1}}if(Math.abs(n.v-C.v)>13){b.visible=g.l.m.visible=false;continue}const q=now-g.t;let x=0,y=.32,a=Math.sin(now*2.4)*.05,sy=1+.03*Math.sin(now*4.8);if(g.o){const e=Math.min(1,Math.max(0,(q-.35)/.55));x=e*(-2.35);y=.32+Math.sin(e*3.14)*1.3-e*.1;if(e>=1)a=Math.sin(now*7)*.13;b.scale.set(.9,.9*sy,1)}else b.scale.set(1/sy,sy,1);if(now-g.sh<.5)x+=Math.sin((now-g.sh)*45)*.12;b.visible=true;b.position.set(x,n.v+y,n.w+1.2);b.rotation.z=a;const s=g.l.m;s.visible=P.sec==g.s&&!(g.o&&q>1.2)&&mode=='play';s.position.set(x,n.v+y+2.75+Math.sin(now*3)*.05,n.w+1.6)}
 if(chest.userData.t){const q=now-chest.userData.t;chest.scale.setScalar(Math.max(0,1+Math.sin(q*9)*.25*Math.exp(-q*3)));if(q>1.4)chest.material.opacity=.55}
 const f=cl((B.v-V0+1.4)/(VT-V0),0,1);$('af').style.height=f*100+'%';$('am').style.bottom=f*100+'%';$('mt').textContent=Math.round(f*320)+' m';look(dt)}
// ---- zirve
const winC=document.createElement('canvas');winC.width=360;winC.height=620;const winT=new T.CanvasTexture(winC);winT.colorSpace=T.SRGBColorSpace;winT.generateMipmaps=false;winT.minFilter=T.LinearFilter;let winI=null,winF=-1;const winS=spr(winT,1,1);winS.visible=false;winS.renderOrder=13;winS.material.depthTest=false;winS.geometry.translate(0,.5,0);scene.add(winS);
function winDraw(f){if(!winI||f==winF)return;winF=f;const n=UI.who(),F=UI.FT[n],g=winC.getContext('2d'),s=480/F.sh,x=180-F.cw*s/2,y=612-F.ch*s;g.clearRect(0,0,360,620);g.drawImage(winI,f*F.cw+1,1,F.cw-2,F.ch-2,x,y,F.cw*s,F.ch*s);if(UI.eq.hat)UI.hatTo(g,UI.eq.hat,n,'e',f,0,x,y,s);winT.needsUpdate=true}
function win(){if(P.m=='win')return;winI=null;winF=-1;UI.cheer().then(i=>{winI=i;winDraw(3)});for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}$('warn').hidden=true;$('rush').hidden=true;P.rush=0;P.combo=0;A=null;P.slow=1;$('tip').classList.remove('on');P.m='win';mode='win';P.wt=0;hero.visible=shadow.visible=false;winS.visible=true;winS.scale.set(5.36*.58,5.36,1);winS.position.set(-.45,VT-.5,4);fx('win');fx('vox','y');setTimeout(()=>fx('party'),500);R1.visible=false;const t0=now;const pc=P.tot/LT,st=pc>=.85?3:pc>=.6?2:1;for(let i=0;i<5;i++)setTimeout(()=>burst((Math.random()-.5)*5,VT+3+Math.random()*3,4.5,26,{c:['#ff4fa0','#ffd23f','#37b3f2','#63c63a','#8a4ff0'],v:5,up:3,g:5,l:1.8,s:.26}),i*380);flag.userData.t=now;
 S.coins+=P.coins;S.stars=Math.max(S.stars|0,st);{const was=S.level|0;S.level=Math.max(was,P.lv+1);$('re2').textContent=P.lv<4?'Peak '+(P.lv+2):'Play again'}S.best_t=S.best_t?Math.min(S.best_t,Math.round(P.t)):Math.round(P.t);S.wins=(S.wins|0)+1;save();UI.purses();$('hud').hidden=true;setTimeout(()=>{if(mode!='win')return;$('r1').textContent=(P.t/60|0)+':'+String(P.t%60|0).padStart(2,'0');$('r2').textContent=P.falls;$('r3').textContent='+'+P.coins;$('r4').textContent=Math.min(LT,P.tot)+'/'+LT;[...$('stars').children].forEach((e,i)=>e.classList.toggle('off',i>=st));$('end').hidden=false},1500)}
// ---- süs: iz, yoldaş, hamle yıldızları, nişan noktaları
const cvt=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t};
const TR={},trT=(k,n)=>TR[k+n]||(TR[k+n]=cvt(64,64,g=>UI.bit(g,k,32,32,26,n))),trs=Array.from({length:34},()=>{const m=spr(cT,.6,.6,{depthTest:false});m.renderOrder=7.5;m.visible=false;scene.add(m);return{m,t:9}});let tri=0,trn=0,trc=0;
const pips=[0,1].map(()=>{const m=spr(trT('spark',1),.5,.5,{depthTest:false});m.renderOrder=13;m.visible=false;scene.add(m);return m});
const dotT=cvt(48,48,g=>{g.fillStyle='#fff';g.beginPath();g.arc(24,24,20,0,7);g.fill();g.lineWidth=6;g.strokeStyle='#e0246f';g.stroke()}),dots=Array.from({length:20},()=>{const m=spr(dotT,.42,.42,{depthTest:false});m.renderOrder=12.5;m.visible=false;scene.add(m);return m});
const pet=spr(cT,1.25,1.25*.9,{depthTest:false});pet.renderOrder=12.4;pet.visible=false;scene.add(pet);const PTX={};let pu=0,pv=0,pf=1;
let aimT=0;
function look(dt){aimT+=dt;const q=aim(),ok=q&&can();if(A){if(ok){const r=shot(q.vu,q.vv);A.s=r.s;}else A.s=null}
 const pth=A&&A.s&&A.s.path;dots.forEach((m,i)=>{const k=pth?((i+aimT*2.4%1)*4.2)|0:-1;if(!pth||k>=pth.length||k<2){m.visible=false;return}m.visible=true;m.position.set(pth[k][0],pth[k][1],Math.max(3.4,wallW(pth[k][0],pth[k][1])+1.3));const s=(1-i/26)*(A.s.hit?1.1:.9);m.scale.setScalar(s);m.material.opacity=A.s.hit?1:.72-.02*i;m.material.color.set(A.s.hit?'#ffffff':'#ffd6e8')});
 const fl=P.m=='fly'&&mode=='play';pips.forEach((m,i)=>{m.visible=fl&&(P.rush>0||P.k>i);if(m.visible){const a=aimT*3.2+i*3.14;m.position.set(B.u+Math.cos(a)*.95,B.v+.2+Math.sin(a)*.5,B.w+1.4);m.scale.setScalar(.95+.15*Math.sin(aimT*12+i))}});
 const tk=P.rush>0?'rain':UI.eq.trail;if(fl&&tk&&(trc-=dt)<0){trc=.035;const q=trs[tri=(tri+1)%trs.length];q.t=0;q.m.material.map=trT(tk,trn=(trn+1)%6);q.m.position.set(B.u+(Math.random()-.5)*.3,B.v-.5+(Math.random()-.5)*.3,B.w+.3);q.s=.7+Math.random()*.4}
 for(const q of trs){q.t+=dt;const k=q.t/.65;q.m.visible=k<1;if(k<1){q.m.scale.setScalar(q.s*(1-k*.7));q.m.material.opacity=1-k*k;q.m.position.y-=dt*.5}}
 const pk=UI.eq.pet;pet.visible=false;if(pk&&mode!='win'&&hero.visible){const i=(aimT*16|0)%12,c=UI.petFrame(pk,i);if(c){const t=PTX[pk+i]||(PTX[pk+i]=(()=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t})());pet.material.map=t;const tu=B.u+(B.u>.3?-1.5:1.5),tv=B.v+1.6+Math.sin(aimT*2.6)*.18;if(Math.hypot(tu-pu,tv-pv)>7){pu=tu;pv=tv}const k=1-Math.exp(-dt*4);pf=tu-pu>.05?1:tu-pu<-.05?-1:pf;pu+=(tu-pu)*k;pv+=(tv-pv)*k;pet.visible=true;pet.position.set(pu,pv,B.w+1.2)}}}
// ---- döngü
let last=0;function step(rdt){{const q=aim();let t=1;if(q&&can()){A.rt+=rdt;t=P.m=='fly'?(A.rt<1.2?.12:1):.4}P.slow=lerp(P.slow,t,1-Math.exp(-rdt*26));const sl=P.slow<.6&&P.m=='fly';if(sl!=P.sl){P.sl=sl;fx('mood',sl)}}
 const dt=rdt*P.slow;now+=dt;if(mode=='play'){P.t+=rdt;if(P.rush>0){P.rush-=dt;if(P.rush<=0){P.rush=0;$('rush').hidden=true}gauge()}else if(P.combo>0&&now-P.ct>2.6){P.combo=Math.max(0,P.combo-dt*1.6);gauge()}}
 if(mode!='win')hero_(dt);holds(dt);ballsStep(dt);camera(rdt);stepPts(dt);if(flag.userData.t){const q=now-flag.userData.t,s=q<.5?1+Math.sin(q*12)*Math.exp(-q*6)*.3-Math.exp(-q*14):1;flag.scale.set(s*(1+.02*Math.sin(now*4)),s,1)}if(winS.visible){const q=P.wt+=dt;const b=Math.abs(Math.sin(q*5));winDraw(3+(q*7|0)%5);winS.position.y=VT-.5+b*.35;winS.scale.set(5.36*.58*(1+.05*(1-b)),5.36*(1-.05*(1-b)),1)}
 if(hero.visible)draw()}
function loop(t){requestAnimationFrame(loop);let dt=Math.min(.05,(t-last)/1000||0);last=t;if(paused||document.hidden)return;const n=Math.max(1,Math.ceil(dt/.017));for(let i=0;i<n;i++)step(dt/n);R.render(scene,cam)}
// ---- giriş
const gl=$('gl');
gl.addEventListener('pointerdown',e=>{if(mode!='play'||paused)return;const p=unscr(e.clientX,e.clientY);if(P.m=='ice'){A={ice:1,x:0,y:0,cx:0,cy:0};P.tu=p[0];return}if(P.m=='swing'){if(P.sw>0||Math.abs(P.th)>.15)letgo();return}A={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,rt:0};if(P.m=='fly'&&P.k<1&&P.rush<=0)fx('nope')});
addEventListener('pointermove',e=>{if(!A)return;if(P.m=='ice'){P.tu=unscr(e.clientX,e.clientY)[0];return}A.cx=e.clientX;A.cy=e.clientY});
addEventListener('pointerup',()=>{if(!A)return;const q=!A.ice&&aim();A=null;if(q)fire(q.vu,q.vv);else if(P.m=='hang'&&!P.need){if(++tapN<4)say('Pull back, then let go!',2)}});addEventListener('pointercancel',()=>A=null);let tapN=0;
addEventListener('keydown',e=>{if(e.repeat||/INPUT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(mode!='play')return;if(k=='p'||k=='escape')return pause(!paused);if(k=='h')return hammer();if(k==' '||k=='enter'){e.preventDefault();if(P.m=='swing')return letgo();if(P.need=='hook')return hook();if(P.need=='shoe')return shoes()}
 const d={' ':[0,1],arrowup:[0,1],w:[0,1],arrowleft:[-.4,.9],a:[-.4,.9],arrowright:[.4,.9],d:[.4,.9],arrowdown:[0,-.5],s:[0,-.5]}[k];if(d){e.preventDefault();if(P.m=='ice'){P.tu=cl(B.u+d[0]*3,-1.1,1.1);return}const v=P.m=='fly'?VK:VM*(e.shiftKey?1:.88);fire(d[0]*v,d[1]*v)}});
const tap=(i,f)=>$(i).addEventListener('click',e=>{e.stopPropagation();f()});
tap('tham',hammer);tap('thook',()=>P.n&&P.n.rope?hook():(say('The hook needs a donut'),bad()));tap('tshoe',()=>P.need=='shoe'?shoes():(say('The shoes are for ice'),bad()));tap('lg',letgo);
function pause(v){if(mode!='play')return;paused=v;A=null;$('pau').hidden=!v;fx('mood',v)}
const quit=()=>{bank();UI.home()};
// yarıda bırakılan tırmanışın coinleri de kalır
function bank(){if(P.coins&&mode!='win'&&mode!='menu'){S.coins+=P.coins;P.coins=0;save();UI.purses()}}
tap('pb',()=>{fx('tick');pause(true)});tap('res',()=>{fx('tick');pause(false)});tap('hm',()=>{pause(false);iris(quit)});tap('again',()=>{pause(false);bank();iris(start)});tap('re2',()=>iris(start));tap('hm2',()=>iris(()=>UI.home()));tap('snd2',()=>{$('snd').click();sndT()});tap('cont',cont);tap('re3',()=>{bank();iris(start)});tap('hm3',()=>iris(quit));const sndT=()=>$('snd2').textContent=$('snd').getAttribute('aria-pressed')=='true'?'Sound: on':'Sound: off';sndT();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode=='play'&&!paused)pause(true)});
function wearIt(){const im=UI.skin();if(im){dress(UI.who(),im,UI.eq.hat);$('am').querySelector('img').src=UI.face()}}
function reset(){for(const n of all.splice(base))scene.remove(n.g3);for(const n of all){n.left=0;n.rest=0;n.used=0;n.g=1;n.bt=0;n.sq=0;if(n.i==L.chest)n.ch=1}for(const c of coins)c.got=0;for(let i=lol.length;i--;){const l=lol[i];l.got=0;if(l.x){scene.remove(l.m);l.m.geometry.dispose();l.m.material.dispose();lol.splice(i,1)}}for(const g of guards)g.o=0;for(const l of lol)l.hl=0;for(const b of balls){b.on=0;b.m.visible=b.m.sh.visible=false}chest.userData.t=0;chest.material.opacity=1;chest.scale.setScalar(1);flag.userData.t=0;flag.scale.setScalar(0);winS.visible=false;hero.visible=shadow.visible=true;for(const s of spk)s.visible=false;rope.visible=bar.visible=ham.visible=false;Object.assign(P,{sf:0,tot:0,hp:3,sec:1,camp:0,coins:0,combo:0,rush:0,air:0,k:1,ct:0,saved:0,hitv:0,bk:0,falls:0,t:0,canes:4,need:'',ir:0,last:-9,slow:1,lv:lvl()});$('rush').hidden=true;$('pk').textContent='Peak '+(P.lv+1)+' of 5';$('go').firstChild.nodeValue=P.lv?'Continue':'Play';for(const k in told)delete told[k];$('cn').textContent=0;gauge();hearts();$('lg').hidden=true;tools();put(nodes[0]);C.v=V0+2}
function start(){UI.show('play');mode='play';reset();wearIt();say(P.lv?'Peak '+(P.lv+1)+': holds slide in faster!':'Bring the bear '+NEED[1]+' lollipops!',4.5);told.s1=1;$('hand').hidden=false}
function home(){mode='menu';paused=false;$('hand').hidden=true;$('tip').classList.remove('on');reset();P.m='hang';wearIt()}
onload.f=p=>{$('ldb').style.width=p*100+'%'};
UI.init({play:()=>iris(start),stop:home,note:t=>say(t,3)});home();await UI.loadChar(UI.who());wearIt();SFX.pre?.();
{const t0=performance.now();const w=()=>{if(+$('ldb').style.width.replace('%','')>=99.9||performance.now()-t0>12000)$('ld').hidden=true;else setTimeout(w,120)};w()}
requestAnimationFrame(loop);
if(/^(localhost|127)/.test(location.hostname))window.__c={cont,over,cam,P,B,C,S,all,launch,hammer,hook,shoes,letgo,start,step,win,put,attach,nodes,balls,lol,coins,ice,guards,NEED,open,have,hitHold,sim,shot,fire,hw,cu,top,gift,rush,wearIt,V:{VM,VK,HB,GR,UL},aimSet(x){A=x},get now(){return now},get mode(){return mode},render(){R.render(scene,cam)},R};

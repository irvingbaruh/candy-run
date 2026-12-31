'use strict';
// ================= karakterler (Squizy ile aynı kare bilgileri ve renkler)
const CN=['boy','man','girl','c4','c5','c6'],PARTS=['h','t','b','s'],
 OC={boy:["#17c3a6","#e8323f","#31549f","#e8323f"],man:["#261c1b","#ff9a1f","#2c3f78","#12848f"],girl:["#a3262f","#8a4fe0","#f4efe8","#8a4fe0"],c4:["#36201a","#d6664c","#367875","#d16a45"],c5:["#242221","#c5bf47","#28293c","#c39b34"],c6:["#b4592a","#30895f","#979092","#2f784b"]},
 LUM={boy:[.543,.425,.315,.424],man:[.131,.649,.254,.359],girl:[.306,.445,.938,.449],c4:[.135,.504,.388,.514],c5:[.122,.675,.157,.641],c6:[.439,.396,.561,.42]},
 PAL={h:['#3a2620','#15151c','#d9a441','#c9582a','#e85fb0','#7a4fe0','#2f8fe8','#e9e4f4'],t:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#7a4fe0','#f6f2fb','#2b2b38'],b:['#2b2f45','#2f5fb8','#8a5a3a','#25a07a','#e0559a','#f0344f','#f0ebe2','#ffd23f'],s:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#e85fb0','#2b2f45','#f6f2fb']},
 RUN={boy:[204,501],man:[204,570],girl:[204,549],c4:[204,390],c5:[204,474],c6:[204,464]},
 AC={boy:{cw:256,ch:432,base:10.98},man:{cw:256,ch:477,base:11.32},girl:{cw:256,ch:468,base:11.46},c4:{cw:256,ch:355,base:10.67},c5:{cw:256,ch:380,base:11.2},c6:{cw:256,ch:365,base:10.95}},
 FT={boy:{cw:220,ch:462,sh:431.1,base:9.5},man:{cw:220,ch:475,sh:444.7,base:9.5},girl:{cw:220,ch:471,sh:440.6,base:9.5},c4:{cw:292,ch:497,sh:469.6,base:12},c5:{cw:292,ch:492,sh:467.8,base:12},c6:{cw:292,ch:492,sh:466.1,base:12}},
 JF=[1,3,4,5,6,6,7,7,8,9,10];
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};

// ================= resimler
const IM={},pics={};
function pic(n,ext='webp'){return pics[n]||(pics[n]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{IM[n]=i;ok(i)};i.onerror=()=>{delete pics[n];no(n)};i.src='a/'+n+'.'+ext}))}
// renk değiştirme: maske kanalları r=saç g=üst b=alt, r∧b=ayakkabı
const dyed={};
function sheet(n,suf,look){const base=IM[n+suf];if(!base)return null;const L=look||{};if(!PARTS.some(k=>L[k]))return base;
 const key=n+suf+PARTS.map(k=>L[k]||'').join(',');if(dyed[key]!==undefined)return dyed[key]||base;const mk=IM[n+suf+'_m'];if(!mk)return base;
 const w=base.width,h=base.height,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;
 const ga=a.getContext('2d',{willReadFrequently:true}),gb=b.getContext('2d',{willReadFrequently:true});ga.drawImage(base,0,0);gb.drawImage(mk,0,0,w,h);
 let A,B;try{A=ga.getImageData(0,0,w,h);B=gb.getImageData(0,0,w,h).data}catch(e){dyed[key]=null;return base}const D=A.data,T=PARTS.map(k=>L[k]&&rgb(L[k])),md=LUM[n];
 for(let p=0;p<D.length;p+=4){if(!D[p+3])continue;const mr=B[p],mg=B[p+1],mb=B[p+2];if(mr+mb+mg<6)continue;const s=Math.min(mr,mb),l=(D[p]*.299+D[p+1]*.587+D[p+2]*.114)/255;
  for(let j=0;j<4;j++){const q=T[j];if(!q)continue;const z=(j==0?mr-s:j==1?mg:j==2?mb-s:s)/255;if(z<.01)continue;const r=Math.min(3,l/md[j]),dk=md[j]<.22,g=Math.min(1.3,dk?.55+.45*r:r),hi=Math.max(0,Math.min(1.2,r-1.3))*(dk?.22:.5);for(let e=0;e<3;e++){let v=q[e]*g;v+=(255-v)*hi;D[p+e]+=(v-D[p+e])*z}}}
 ga.putImageData(A,0,0);return dyed[key]=a}
const loadChar=n=>Promise.all(['','_a','_t','_e'].flatMap(s=>[pic(n+s),pic(n+s+'_m')]));

// ================= karakter seçimi
let LOOK=ls('sl_look')||{c:0},tab='h',mode='home';
const lookOf=()=>{const o={};for(const k of PARTS)if(LOOK[k])o[k]=LOOK[k];return o};
function frontFrame(g,n,suf,i,x,y,h,look){const M=FT[n],im=sheet(n,suf,look);if(!im)return;const cols=8,k=h/M.sh;g.drawImage(im,(i%cols)*M.cw+1,Math.floor(i/cols)*M.ch+1,M.cw-2,M.ch-2,x-M.cw*k/2,y-(M.ch-M.base)*k,M.cw*k,M.ch*k)}
function paintPick(){const n=CN[LOOK.c];ME.n=n;const pi=PARTS.indexOf(tab);
 [...$('chs').children].forEach((b,i)=>{b.setAttribute('aria-pressed',i==LOOK.c);const c=b.firstChild;c.width=c.height=120;const m=CN[i];loadChar(m).then(()=>frontFrame(c.getContext('2d'),m,'_t',0,60,232,220,i==LOOK.c?lookOf():null))});
 [...$('tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==tab));
 $('sws').innerHTML=['',...PAL[tab].slice(0,7)].map(c=>`<button type="button" data-v="${c}" aria-label="color" aria-pressed="${(LOOK[tab]||'')==c}" style="background:${c||OC[n][pi]}"></button>`).join('')}
$('chs').innerHTML=CN.map((n,i)=>`<button type="button" data-i="${i}" aria-label="Character ${i+1}"><canvas></canvas></button>`).join('');
$('chs').onclick=e=>{const b=e.target.closest('button');if(!b)return;LOOK={c:+b.dataset.i};SFX.tick();paintPick();loadChar(CN[LOOK.c]).then(()=>SFX.vox('y',{n:CN[LOOK.c],gp:0}))};
$('tabs').onclick=e=>{const k=e.target.dataset.k;if(k){tab=k;SFX.tick();paintPick()}};
$('sws').onclick=e=>{const v=e.target.dataset.v;if(v===undefined)return;if(v)LOOK[tab]=v;else delete LOOK[tab];SFX.tick();loadChar(CN[LOOK.c]).then(paintPick)};
function show(m){mode=m;for(const id of['home','help','pick','end'])$(id).hidden=id!=m;$('hud').hidden=m!='play';$('snd').style.top=m=='play'?'':'14px'}
$('go').onclick=()=>{SFX.start();show('pick');paintPick()};
$('how').onclick=()=>{SFX.tick();show('help')};
$('ok').onclick=()=>{SFX.tick();show('home')};
$('sel').onclick=()=>{LOOK.name=$('nm').value.trim();ls('sl_look',LOOK);SFX.start();SFX.goal();SFX.vox('y',{n:CN[LOOK.c],gp:0});$('sel').disabled=true;loadChar(CN[LOOK.c]).then(()=>{$('sel').disabled=false;start()})};
$('again').onclick=()=>{SFX.start();start()};
$('back').onclick=()=>{SFX.tick();show('home')};
$('nm').value=LOOK.name||'';

// ================= dünyalar
const WORLDS=[
 {name:'World 1 · Chocolate',sky:'sky1',skyH:232,len:220,gap:2.45,keep:.92,r:1.0,drift:.55,birds:9,crack:1,
  lava:[[.24,.09,.035],[.43,.20,.085],[.86,.60,.40],[.62,.42,.36]],puddle:['#6b3117','#a65a2c','#d9935a'],
  items:['donut','donut','marsh','bean','choco','cookie','mint','choco','donut']},
 {name:'World 2 · Caramel',sky:'sky2',skyH:266,len:260,gap:2.75,keep:.80,r:.88,drift:.7,birds:4,crack:1,
  lava:[[.55,.22,.01],[.91,.52,.05],[1.0,.92,.55],[.80,.90,.82]],puddle:['#a85a06','#e8920f','#ffd267'],
  items:['donut2','marsh2','bean2','cookie','macaron','donut2','bean2']}];
const starts=[0,WORLDS[0].len];const END=WORLDS[0].len+WORLDS[1].len;
const worldAt=s=>s<starts[1]?0:1;
// ada türü
const KIND={donut:'spin',donut2:'spin',marsh:'bounce',marsh2:'bounce',bean:'wobble',bean2:'wobble',cookie:'crack',choco:'melt',mint:'',macaron:''};
let isles=[];
function seeded(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function build(){const R=seeded(20261231);isles=[];let path=0,n=0;
 for(let s=0;s<END+40;){const w=WORLDS[worldAt(Math.min(s,END-1))];
  path=clamp(path+(R()-.5)*2.4,-3.5,3.5);
  const row=[{x:path,s,main:true}];
  for(const dir of[-1,1])for(let x=path+dir*(w.gap+R()*.5);Math.abs(x)<9.5;x+=dir*(w.gap+R()*.5))if(R()<w.keep)row.push({x:x+(R()-.5)*.4,s:s+(R()-.5)*.9});
  for(const q of row){const start=q.s<1||Math.abs(q.s-starts[1])<1.3;let img=w.items[Math.floor(R()*w.items.length)];if(q.main&&start)img=w.items[0];
   const i={x:q.x,s:q.s,r:w.r*(q.main?1.05:.85+R()*.25),img,kind:q.main&&start?'':KIND[img],ph:R()*7,t:0,down:0,fruit:null,main:q.main};
   n++;if(!start&&s>5&&R()<(q.main?.11:.07))i.fruit=['apple','straw','mango'][Math.floor(R()*3)];isles.push(i)}
  s+=w.gap+R()*.35}
 // ilk satırlarda meyveleri tanıt
 ['apple','straw','mango'].forEach((f,k)=>{const q=isles.find(i=>i.main&&i.s>7+k*9&&i.s<11+k*9);if(q)q.fruit=f})}

// ================= oyun durumu
let P,bots=[],drops=[],birds=[],fx=[],cam={x:0,s:0},T=0,world=0,sayT=0,shake=0,falls=0,playT=0;
const say=(t,d=1.6)=>{$('say').textContent=t;sayT=d};
const mkP=(n,x,s,look)=>({n,look,x,s,y:.3,target:null,ox:0,os:0,vx:0,vs:0,vy:0,air:false,on:null,at:0,dur:.8,ph:0,fast:0,swim:0,big:0,size:1,dead:0,sticky:0,hop:rnd(.5,1.5),ground:.3});
const surf=.3,AIR=.78,BASE=3.9;
// lav dalgası: adalar, karakterler ve gölgelendirme aynı formülü kullanır
const wave=(x,s)=>.11*Math.sin(s*.9+T*2+x*.35)+.05*Math.sin(x*1.3-T*1.5);
const tilt=(x,s)=>(wave(x+.5,s)-wave(x-.5,s));
const topY=i=>surf+wave(i.x,i.s)-i.down*.7;
function respawn(p,w){const s0=starts[w];const q=isles.find(i=>i.main&&i.s>=s0-.6&&!i.down)||isles[0];Object.assign(p,{x:q.x,s:q.s,y:surf,target:null,vx:0,vs:0,vy:0,air:false,on:q,dead:0,fast:0,swim:0,big:0,size:1,sticky:0})}
function start(){build();falls=0;playT=0;world=0;P=mkP(CN[LOOK.c],0,0,lookOf());ME.n=P.n;respawn(P,0);cam={x:P.x,s:P.s-7};drops=[];fx=[];
 bots=CN.filter(n=>n!=P.n).slice(0,4).map((n,k)=>{const b=mkP(n,0,0,null);b.name=['Luna','Max','Zoe','Leo'][k];const q=isles.filter(i=>Math.abs(i.s-(2.5*(1+k%2)))<1.3);const i=q[(k*3+1)%q.length]||isles[0];Object.assign(b,{x:i.x,s:i.s,on:i});loadChar(n).catch(()=>{});return b});
 birds=[0,1,2].map(k=>({x:rnd(-7,7),z:rnd(12,24),y:rnd(3.6,5),v:(k%2?1:-1)*rnd(1,1.8),img:k,drop:rnd(3,7)+k*2}));
 show('play');say("Don't touch the lava!",2.2)}

const isleAt=(x,s,slack=1.12)=>{let best=null,bd=1e9;for(const i of isles){if(i.down>=1)continue;const ds=i.s-s;if(ds>2||ds<-2)continue;const d=Math.hypot(i.x-x,ds);if(d<i.r*slack&&d<bd){bd=d;best=i}}return best};
const reach=p=>BASE*(p.fast>0?1.45:1)*AIR*(p.sticky>0?.6:1)*(p.on&&p.on.kind=='bounce'?1.3:1)*1.12;
// yönüne en uygun ada: açı küçük, mesafe rahat
function pickTarget(p,dx,ds){const R=reach(p),m=Math.hypot(dx,ds)||1;dx/=m;ds/=m;let best=null,bs=1e9;
 for(const i of isles){if(i==p.on||i.down>0)continue;const ex=i.x-p.x,es=i.s-p.s,d=Math.hypot(ex,es);if(d<.8||d>R)continue;const ang=Math.acos(clamp((ex*dx+es*ds)/d,-1,1));if(ang>.9)continue;const sc=ang*2.2+Math.abs(d-R*.68)*.45;if(sc<bs){bs=sc;best=i}}
 return best}
function jump(p,target){if(p.dead||p.air)return false;const me=p==P;let dur=AIR,h=1.5;
 let ix=me?input.x:0,is=me?input.s:1;if(!ix&&!is)is=1;
 const t=target||pickTarget(p,ix,is),R=reach(p);
 if(p.on&&p.on.kind=='bounce'){dur*=1.25;h=2.3;if(me)SFX.boing()}
 if(p.sticky>0){dur*=.8;h=.9}
 if(p.fast>0)dur*=.82;
 p.target=t;p.ox=0;p.os=0;
 if(t){p.vx=(t.x-p.x)/dur;p.vs=(t.s-p.s)/dur}else{const m=Math.hypot(ix,is);p.vx=ix/m*R/dur*.9;p.vs=is/m*R/dur*.9}
 p.air=true;p.at=0;p.dur=dur;p.h=h;p.y0=p.y;p.on=null;
 if(me){SFX.jump();SFX.vox('j',{p:.55,gp:1.6})}return true}
function splash(x,s,col,n=14){for(let k=0;k<n;k++)fx.push({x,s,y:.1,vx:rnd(-1.8,1.8),vs:rnd(-1.2,1.2),vy:rnd(1.5,4),l:1,col,r:rnd(.05,.14)})}
function die(p){p.dead=1.4;p.air=false;p.on=null;const w=WORLDS[worldAt(p.s)];splash(p.x,p.s,w.puddle[1],22);
 if(p==P){falls++;SFX.splash();SFX.vox('o',{gp:0});shake=.4;say(world?'Splash! Back to the Caramel flag':'Splash! Back to the start',1.8)}}
function land(p){const i=isleAt(p.x,p.s);p.air=false;p.target=null;p.y=i?topY(i):surf;
 if(!i){if(p.swim>0){p.on=null;p.y=0;if(p==P){SFX.splash();say('Swim to an island!')}splash(p.x,p.s,WORLDS[worldAt(p.s)].puddle[1],8)}else die(p);return}
 p.on=i;i.t=Math.max(i.t,.001);
 if(p==P){SFX.land();if(i.kind=='bounce')say('Boing! Jump now to fly higher',1)}
 puff(p)}
function puff(p){for(let k=0;k<5;k++)fx.push({x:p.x+rnd(-.3,.3),s:p.s,y:surf,vx:rnd(-.8,.8),vs:0,vy:rnd(.3,1),l:.6,col:'#fff',r:rnd(.04,.09)})}
function eat(p,i){const f=i.fruit;i.fruit=null;const me=p==P;
 if(f=='apple'){p.fast=8;if(me)say('Apple: super speed!')}
 if(f=='straw'){p.swim=7;if(me)say('Strawberry: you can swim!')}
 if(f=='mango'){p.big=9;if(me)say('Mango: BIG! Push them off')}
 if(me){SFX.pop(true);SFX.boost();SFX.vox('y',{gp:0,at:.15})}}

// ================= kontrol
const input={x:0,s:0},keys={};
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;keys[e.code]=1;if(mode=='play'&&(e.code=='Space')){e.preventDefault();if(!e.repeat)jump(P)}});
addEventListener('keyup',e=>keys[e.code]=0);
const joy=$('joy'),knob=joy.firstChild;let jid=null,jv={x:0,s:0};
function jmove(e){const r=joy.getBoundingClientRect();let dx=(e.clientX-r.left-r.width/2)/45,dy=(e.clientY-r.top-r.height/2)/45;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}jv={x:dx,s:-dy};knob.style.transform=`translate(${dx*34}px,${dy*34}px)`}
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);jmove(e)};joy.onpointermove=e=>{if(e.pointerId==jid)jmove(e)};
joy.onpointerup=joy.onpointercancel=()=>{jid=null;jv={x:0,s:0};knob.style.transform=''};
$('jmp').onpointerdown=e=>{e.preventDefault();if(mode=='play')jump(P)};

// ================= kamera ve izdüşüm
const cv=$('c'),g=cv.getContext('2d'),bg=$('bg');let W=0,H=0,DPR=1,F=1,HOR=0;const CAMH=3.4,PZ=7;
function size(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0);const k=Math.min(DPR,1.25);bg.width=W*k;bg.height=H*k;HOR=Math.round(H*(W>H?(H<500?.28:.33):.3));F=Math.min(H*(H<500?.86:.92),W*1.45)}
addEventListener('resize',size);size();
const proj=(x,s,y=0)=>{const z=s-cam.s;return[W/2+(x-cam.x)*F/z,HOR+(CAMH-y)*F/z,F/z,z]};
// dokunarak ada seçme
cv.onpointerdown=e=>{if(mode!='play'||P.dead||P.air)return;let best=null,bd=1e9;
 for(const i of isles){const z=i.s-cam.s;if(z<2.5||z>18||i.down>=1||i==P.on)continue;const[X,Y,k]=proj(i.x,i.s,surf);const dx=(e.clientX-X)/(i.r*k),dy=(e.clientY-Y)/(i.r*k*.6);const d=dx*dx+dy*dy;if(d<1.6&&d<bd){bd=d;best=i}}
 if(!best){jump(P);return}
 const far=Math.hypot(best.x-P.x,best.s-P.s)>reach(P);if(far){say('Too far!',.8);SFX.nope();return}jump(P,best)};

// ================= lav (WebGL): tüm ekranı kaplayan akışkan deniz
const gl=bg.getContext('webgl',{antialias:false});
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;
uniform vec2 res;uniform float hor,f,camx,cams,t,edge,h1,h2;uniform sampler2D S1,S2;
uniform vec3 A0,A1,A2,A3,B0,B1,B2,B3;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hs(i),hs(i+vec2(1,0)),u.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),u.x),u.y);}
float bub(vec2 p){vec2 i=floor(p),u=fract(p)-.5;float r=hs(i);if(r<.78)return 0.;float c=fract(r*13.+t*.18);float R=.16+.2*c;float d=length(u)/R;return d<1.?sqrt(1.-d*d)*R*1.3*(1.-smoothstep(.8,1.,c)):0.;}
float swell(vec2 p){return .11*sin(p.y*.9+t*2.+p.x*.35)+.05*sin(p.x*1.3-t*1.5);}
float hgt(vec2 p){vec2 q=p+vec2(ns(p*.35+t*.07),ns(p*.35-t*.06))*2.2;return swell(p)*1.5+ns(q*.9+vec2(0,t*.25))*.34+ns(q*1.9-vec2(t*.2,0))*.13+bub(p*.85+vec2(0,t*.02))*.55;}
vec3 sky(sampler2D s,float sh,vec2 px,float hy){float asp=1376./sh;float w=max(res.x,hy*asp),hh=w/asp;return texture2D(s,vec2((px.x-(res.x-w)*.5)/w,clamp((px.y-(hy-hh))/hh,0.,1.))).rgb;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
 float ws=clamp(1.-(edge-cams-10.)/34.,0.,1.);
 vec3 skyc=mix(sky(S1,h1,px,hor+2.),sky(S2,h2,px,hor+2.),ws);
 if(px.y<hor){vec3 h0=mix(sky(S1,h1,vec2(res.x*.5,hor*.9),hor+2.),sky(S2,h2,vec2(res.x*.5,hor*.9),hor+2.),ws);gl_FragColor=vec4(mix(skyc,h0,.6*smoothstep(hor-res.y*.05,hor,px.y)),1);return;}
 float z=3.4*f/(px.y-hor+.001);float x=(px.x-res.x*.5)*z/f+camx;vec2 p=vec2(x,z+cams);
 float wave=edge+sin(x*1.1+t*2.)*.35+sin(x*2.7-t*1.3)*.15;float nw=smoothstep(-.12,.12,p.y-wave);
 vec3 c0=mix(A0,B0,nw),c1=mix(A1,B1,nw),c2=mix(A2,B2,nw),c3=mix(A3,B3,nw);
 float fade=clamp(1.-z/38.,0.,1.);float e=.07;
 float a=hgt(p),b=hgt(p+vec2(e,0)),c=hgt(p+vec2(0,e));
 vec3 n=normalize(vec3((a-b)/e*fade,1.,(a-c)/e*fade));
 vec3 V=normalize(vec3((camx-x),3.4,-z));vec3 L=normalize(vec3(-.25,.55,.8));
 float dif=clamp(dot(n,L),0.,1.);float spec=pow(clamp(dot(reflect(-L,n),V),0.,1.),22.);
 vec3 col=mix(c0,c1,clamp(.25+dif*.8+a*.35,0.,1.));
 col+=c3*pow(1.-clamp(dot(n,V),0.,1.),3.)*.5;col+=c2*spec*.9+c2*pow(dif,8.)*.12;
 float foam=exp(-pow((p.y-wave)*3.2,2.));col=mix(col,vec3(1.,.9,.66),foam*.85);
 float fog=smoothstep(14.,60.,z);vec3 hz=mix(sky(S1,h1,vec2(res.x*.5,hor*.9),hor+2.),sky(S2,h2,vec2(res.x*.5,hor*.9),hor+2.),ws);
 col=mix(col,hz,fog*.92);
 col=mix(mix(skyc,hz,.6),col,smoothstep(hor,hor+H0,px.y));
 gl_FragColor=vec4(col,1);}`.replace('H0','10.0');
let prog,U={},texOK=false;
if(gl){const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s};
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const n of['res','hor','f','camx','cams','t','edge','h1','h2','S1','S2','A0','A1','A2','A3','B0','B1','B2','B3'])U[n]=gl.getUniformLocation(prog,n);
 Promise.all([pic('sky1','jpg'),pic('sky2','jpg')]).then(a=>{a.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)});texOK=true})}
function lava(){if(!gl||!texOK)return;const k=bg.width/W;gl.viewport(0,0,bg.width,bg.height);
 gl.uniform2f(U.res,bg.width,bg.height);gl.uniform1f(U.hor,HOR*k);gl.uniform1f(U.f,F*k);gl.uniform1f(U.camx,cam.x);gl.uniform1f(U.cams,cam.s%2048);gl.uniform1f(U.t,T%600);
 gl.uniform1f(U.edge,starts[1]-1.3);gl.uniform1f(U.h1,WORLDS[0].skyH);gl.uniform1f(U.h2,WORLDS[1].skyH);gl.uniform1i(U.S1,0);gl.uniform1i(U.S2,1);
 WORLDS.forEach((w,i)=>w.lava.forEach((c,j)=>gl.uniform3fv(U[(i?'B':'A')+j],c)));gl.drawArrays(gl.TRIANGLES,0,3)}

// ================= güncelleme
// tepelerden fışkırma: gökyüzü resmindeki tepe konumları (resim pikseli)
const HILLS=[[[212,128],[1154,122],[336,176],[1032,180]],[[250,150],[1140,160],[430,224],[945,224]]];
let jets=[],jetT=2,washT=4,cryT=6;
function skyXY(wi,ix,iy){const h=WORLDS[wi].skyH,asp=1376/h,hy=HOR+2,w=Math.max(W,hy*asp),hh=w/asp;return[(W-w)/2+ix*w/1376,hy-hh+iy*hh/h,w/1376]}
function ambience(dt){const playing=mode=='play';SFX.ambient(playing?.55:mode=='end'?.15:.25);
 jetT-=dt;if(jetT<0){jetT=rnd(3.5,7.5);const wi=playing?world:0,n=Math.floor(rnd(0,4)),[hx,hy]=HILLS[wi][n],small=n>1;
  for(let k=0;k<(small?18:40);k++)jets.push({wi,x:hx+rnd(-8,8),y:hy,vx:rnd(-45,45),vy:rnd(-190,-70)*(small?.5:1),l:rnd(.8,1.5),r:rnd(2.5,7)*(small?.6:1),col:WORLDS[wi].puddle[Math.floor(rnd(0,2))]});SFX.erupt(small?.45:1)}
 for(const j of jets){j.l-=dt;j.x+=j.vx*dt;j.y+=j.vy*dt;j.vy+=190*dt}jets=jets.filter(j=>j.l>0);
 washT-=dt;if(washT<0){washT=rnd(4,8);SFX.wash()}
 cryT-=dt;if(cryT<0){cryT=rnd(6,13);if(playing)SFX.screech()}}
function drawJets(){for(const j of jets){const[X,Y,k]=skyXY(j.wi,j.x,j.y);if(Y>HOR+4)continue;g.globalAlpha=Math.min(1,j.l*1.6);g.fillStyle=j.col;g.beginPath();g.arc(X,Y,j.r*k,0,7);g.fill()}g.globalAlpha=1}
function update(dt){T+=dt;ambience(dt);
 if(mode!='play'){if(mode=='home'||mode=='pick'||mode=='help'){cam.s+=dt*1.2;if(cam.s>40)cam.s=-7;cam.x=Math.sin(T*.2)*1.5}return}
 playT+=dt;const w=WORLDS[world];
 input.x=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+jv.x;input.s=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+jv.s;
 // kamera: sürekli ileri akar (adalar geriye yüzer); oyuncu öndeyse yetişir
 cam.s+=w.drift*dt;if(!P.dead){const want=P.s-PZ;if(want>cam.s)cam.s+=(want-cam.s)*Math.min(1,dt*4);cam.x+=(P.x-cam.x)*Math.min(1,dt*3)}
 for(const p of[P,...bots])step(p,dt,p==P);
 // itişme (yumuşak): büyük olan daha az kayar
 const all=[P,...bots].filter(p=>!p.dead);for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++){const p=all[a],q=all[b],dx=q.x-p.x,ds=q.s-p.s,d=Math.hypot(dx,ds)||.01,min=.34*(p.size+q.size);if(d<min&&Math.abs(p.y-q.y)<.7){const mp=p.size**3,mq=q.size**3,o=(min-d)*Math.min(1,dt*9),ux=dx/d,us=ds/d;
   p.x-=ux*o*mq/(mp+mq);p.s-=us*o*mq/(mp+mq);q.x+=ux*o*mp/(mp+mq);q.s+=us*o*mp/(mp+mq);
   if((p==P||q==P)&&!P.bumpT){P.bumpT=.7;SFX.bump();if((p==P?q:p).size>=P.size){SFX.vox('o',{p:.6});shake=.12}}
   for(const[c,o2]of[[p,q],[q,p]])if(!c.air&&c.on){const ex=c.x-c.on.x,es=c.s-c.on.s,e=Math.hypot(ex,es);if(e<=c.on.r*.85)continue;
     if(o2.size>c.size*1.2){if(e>c.on.r*1.1){c.on=null;if(c.swim>0)c.y=0;else die(c)}}else{c.x=c.on.x+ex/e*c.on.r*.85;c.s=c.on.s+es/e*c.on.r*.85}}}}
 P.bumpT=Math.max(0,(P.bumpT||0)-dt);
 // geride kaldı
 if(!P.dead&&P.s-cam.s<3.6)die(P);
 // adalar
 for(const i of isles){if(!i.t)continue;i.t+=dt;if(i.kind=='crack'&&i.t>1.3||i.kind=='melt'&&i.t>2.2){i.down=Math.min(1,i.down+dt*2.2);if(i.down>.5)for(const p of[P,...bots])if(p.on==i){p.on=null;if(p.swim>0)p.y=0;else die(p)}}
  if(i.down>=1&&i.t>9){i.down=0;i.t=0}}
 // dünya geçişi
 if(!P.dead&&world==0&&P.s>=starts[1]-1.3){world=1;SFX.win();SFX.vox('y',{at:.3,gp:0});say('Caramel world! Checkpoint saved',2.6)}
 if(!P.dead&&!P.air&&P.s>=END){finish();return}
 // kuşlar ve attıkları şekerler
 for(const b of birds){b.x+=b.v*dt;const rel=b.x-cam.x;if(rel>10)b.v=-Math.abs(b.v);if(rel<-10)b.v=Math.abs(b.v);b.drop-=dt;if(b.drop<0){b.drop=WORLDS[world].birds*rnd(.7,1.5);if(playT>7&&!P.dead){drops.push({x:P.x+rnd(-1.4,1.4),s:P.s+rnd(0,3),t:0,col:['#ff3c64','#3cb9ff','#8ce63c'][Math.floor(rnd(0,3))]});SFX.chirp()}}}
 for(const d of drops){d.t+=dt;if(d.t>1.7&&!d.hit){d.hit=1;splash(d.x,d.s,d.col,10);for(const p of[P,...bots])if(!p.dead&&Math.hypot(p.x-d.x,p.s-d.s)<.75&&p.y<1.1){p.sticky=2.5;p.s-=.25;if(p==P){SFX.bonk();SFX.vox('o');shake=.3;say('Sticky! Weak jump',1.2)}}}}
 drops=drops.filter(d=>d.t<1.8);
 for(const f of fx){f.l-=dt*1.4;f.x+=f.vx*dt;f.s+=f.vs*dt;f.vy-=9*dt;f.y=Math.max(0,f.y+f.vy*dt)}fx=fx.filter(f=>f.l>0);
 // yazılar
 sayT-=dt;if(sayT<0)$('say').textContent='';shake=Math.max(0,shake-dt);
 $('wname').textContent=w.name+(falls?` · ${falls} splash${falls>1?'es':''}`:'');
 $('bar').firstChild.style.width=clamp((P.s-starts[world])/w.len,0,1)*100+'%';
 const pw=[P.fast>0&&`🍏 ${Math.ceil(P.fast)}`,P.swim>0&&`🍓 ${Math.ceil(P.swim)}`,P.big>0&&`🥭 ${Math.ceil(P.big)}`].filter(Boolean).join('   ');$('pow').hidden=!pw;$('pow').textContent=pw}
function step(p,dt,me){
 if(p.dead){p.dead-=dt;if(p.dead<=0){if(me){world=worldAt(p.s);respawn(p,world);cam.s=p.s-PZ;cam.x=p.x;for(const i of isles){i.t=0;i.down=0}drops=[]}else{const q=isles.filter(i=>!i.down&&i.s-cam.s>5&&i.s-cam.s<11&&i.s<END);const i=q[Math.floor(rnd(0,q.length))];if(i){Object.assign(p,mkP(p.n,i.x,i.s,p.look),{name:p.name,on:i})}else p.dead=.5}}return}
 p.fast=Math.max(0,p.fast-dt);p.big=Math.max(0,p.big-dt);p.sticky=Math.max(0,p.sticky-dt);p.size=lerp(p.size,p.big>0?1.55:1,Math.min(1,dt*6));
 const hadSwim=p.swim>0;p.swim=Math.max(0,p.swim-dt);
 p.ph+=dt*(p.air?0:1.7);
 if(p.air){p.at+=dt;const u=Math.min(1,p.at/p.dur);
  let ground=surf;const t=p.target;
  if(t&&t.down<.3){const left=Math.max(dt,p.dur-p.at+dt),tx=t.x+p.ox,ts=t.s+p.os;p.vx=(tx-p.x)/left;p.vs=(ts-p.s)/left;ground=topY(t);
   if(me){p.ox=clamp(p.ox+input.x*dt,-t.r*.45,t.r*.45);p.os=clamp(p.os+input.s*dt,-t.r*.45,t.r*.45)}}
  else if(me){p.vx=clamp(p.vx+input.x*7*dt,-7,7);p.vs=clamp(p.vs+input.s*5*dt,-7,7)}
  p.x+=p.vx*dt;p.s+=p.vs*dt;p.y=lerp(p.y0,ground,u)+Math.sin(u*Math.PI)*p.h;if(u>=1)land(p)}
 else{const v=me?2.3*(p.fast>0?1.6:1):0;
  if(me&&(input.x||input.s)){p.x+=input.x*v*dt;p.s+=input.s*v*dt;p.ph+=dt*.5}
  if(p.on){const i=p.on,dx=p.x-i.x,ds=p.s-i.s,d=Math.hypot(dx,ds),m=i.r*.8;if(d>m){p.x=i.x+dx/d*m;p.s=i.s+ds/d*m}p.y=topY(i)}
  else{p.y=0;const i=isleAt(p.x,p.s,1);if(i){p.on=i;i.t=Math.max(i.t,.001);if(me){SFX.land();puff(p)}}else if(p.swim<=0&&hadSwim)die(p);else if(p.swim<=0)die(p);else if(Math.random()<dt*6)splash(p.x,p.s,WORLDS[worldAt(p.s)].puddle[2],1)}
  if(!me&&!p.dead){p.hop-=dt;if(p.hop<0){p.hop=rnd(.35,1.3)+(p.s>P.s+5?1.6:0);const q=isles.filter(i=>i!=p.on&&!i.down&&i.s>p.s+1&&i.s<p.s+3.4&&Math.abs(i.x-p.x)<2.6);const i=q[Math.floor(rnd(0,q.length))];if(i&&p.s<END){const miss=Math.random()<.035?1.5:0;jump(p,miss?null:i)}}
   if(p.s-cam.s<3.8)die(p)}}
 if(p.on&&p.on.fruit&&!p.dead)eat(p,p.on)}
function finish(){show('end');const n=LOOK.name;$('etl').textContent=n?`You did it, ${n}!`:'You did it!';$('etx').textContent=`2 worlds · ${Math.floor(playT/60)}:${String(Math.floor(playT%60)).padStart(2,'0')} · ${falls} splash${falls==1?'':'es'}`;SFX.win();SFX.vox('y',{at:.3,gp:0});loadChar(CN[LOOK.c])}

// ================= çizim
function ell(x,y,rx,ry){g.beginPath();g.ellipse(x,y,rx,Math.max(.5,ry),0,0,7)}
function drawIsle(i){const w=WORLDS[worldAt(i.s)];const shk=i.kind=='crack'&&i.t>.6&&!i.down?Math.sin(T*50)*.03:0;
 const[X,Y,k]=proj(i.x+shk,i.s,topY(i)),rx=i.r*k,ry=rx*clamp((CAMH-surf)/(i.s-cam.s),.2,.75),th=.22*k;const al=1-i.down;if(al<=0)return;g.globalAlpha=al;
 const[,Y0]=proj(i.x,i.s,wave(i.x,i.s));g.translate(X,Y);g.rotate(-tilt(i.x,i.s)*.45);g.translate(-X,-Y);g.fillStyle='rgba(60,20,10,.28)';ell(X,Y0+ry*.25,rx*1.22,ry*1.15);g.fill();
 g.fillStyle=w.puddle[0];ell(X,Y+th,rx*1.04,ry*1.04);g.fill();g.fillRect(X-rx*1.04,Y,rx*2.08,th);
 const gr=g.createLinearGradient(X,Y-ry,X,Y+ry);gr.addColorStop(0,w.puddle[1]);gr.addColorStop(1,w.puddle[0]);g.fillStyle=gr;ell(X,Y,rx*1.04,ry*1.04);g.fill();
 g.strokeStyle=w.puddle[2];g.lineWidth=Math.max(1,.05*k);g.beginPath();g.ellipse(X,Y,rx*.9,ry*.86,0,.25,2.6);g.stroke();
 const im=IM[i.img];if(im){const sq=i.kind=='wobble'&&i.t&&i.t<.8?Math.sin(i.t*22)*.1*(1-i.t/.8):i.kind=='bounce'&&i.t&&i.t<.4?-.18*Math.sin(i.t/.4*Math.PI):0;
  const wd=rx*1.78*(1+sq),hh=rx*1.78*im.height/im.width*(1-sq),cap=Math.min(1,rx*1.15/hh);const W2=wd*cap,H2=hh*cap;g.save();g.translate(X,Y+ry*.38);if(i.kind=='spin')g.rotate(Math.sin(T*1.3+i.ph)*.06);g.drawImage(im,-W2/2,-H2,W2,H2);g.restore()}
 if(i.fruit){const A={apple:[600,1800,200,181],straw:[792,1096,175,200],mango:[975,1096,198,200]}[i.fruit],s=.62*k,y=Y-.95*k+Math.sin(T*3+i.ph)*.08*k;
  const rg=g.createRadialGradient(X,y,0,X,y,s);rg.addColorStop(0,'rgba(255,255,220,.95)');rg.addColorStop(1,'rgba(255,255,220,0)');g.fillStyle=rg;ell(X,y,s,s);g.fill();if(IM.atlas)g.drawImage(IM.atlas,...A,X-s*A[2]/400,y-s*A[3]/400,s*A[2]/200,s*A[3]/200)}
 g.globalAlpha=1}
function drawChar(p){const n=p.n,hgtW=(n=='boy'?1.5:n=='man'?1.5:1.42)*p.size;
 if(p.dead)return;const inLava=!p.air&&!p.on;const[X,Y,k]=proj(p.x,p.s,p.y);
 // iniş yeri göstergesi
 const gi=isleAt(p.x,p.s),gy=gi?topY(gi):wave(p.x,p.s);const[SX,SY,sk]=proj(p.x,p.s,gy);g.fillStyle='rgba(40,10,30,.35)';ell(SX,SY,.3*sk*p.size,.11*sk*p.size);g.fill();
 if(p==P&&p.air){const t=p.target,left=p.dur-p.at,ex=t?t.x+p.ox:p.x+p.vx*left,es=t?t.s+p.os:p.s+p.vs*left,ok=t||isleAt(ex,es);const[lx,ly,lk]=proj(ex,es,ok?topY(t||ok):0);g.strokeStyle=ok?'#fff':'#ff2b4a';g.lineWidth=3;ell(lx,ly,.42*lk,.16*lk);g.stroke()}
 const h=hgtW*k;g.save();if(inLava){g.beginPath();g.rect(0,0,W,Y+2);g.clip()}
 const Yd=inLava?Y+h*.48+Math.sin(T*9)*h*.03:Y;
 const lean=p.air?clamp(p.vx*.055,-.3,.3):p.on?-tilt(p.on.x,p.on.s)*.45+(p==P?input.x*.12:0):0;g.translate(X,Yd);g.rotate(lean);g.translate(-X,-Yd);
 if(p.air){const im=sheet(n,'_a',p.look),C=AC[n];if(im){const f=JF[Math.min(10,Math.floor(p.at/p.dur*11))],K=h/(C.ch*.86);g.drawImage(im,(f%8)*C.cw+1,Math.floor(f/8)*C.ch+1,C.cw-2,C.ch-2,X-C.cw*K/2,Yd-(C.ch-C.base)*K,C.cw*K,C.ch*K)}}
 else{const im=sheet(n,'',p.look),c=RUN[n];if(im){const still=p==P&&!input.x&&!input.s&&!inLava||p!=P;const f=still?3:Math.floor((p.ph%1)*19),wd=h*c[0]/c[1];g.drawImage(im,(f%10)*c[0]+1,Math.floor(f/10)*c[1]+1,c[0]-2,c[1]-2,X-wd/2,Yd-h*.99,wd,h)}}
 g.restore();
 if(inLava){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;ell(X,Y,.42*k,.14*k);g.stroke()}
 const nm=p==P?(LOOK.name||'You'):p.name,fs=Math.max(10,Math.min(15,k*.14));g.font=`800 ${fs}px B,sans-serif`;g.textAlign='center';g.lineWidth=4;g.strokeStyle=p==P?'#d41f79':'#5a2f86';g.lineJoin='round';g.strokeText(nm,X,Yd-h-4);g.fillStyle='#fff';g.fillText(nm,X,Yd-h-4)}
function drawBird(b){const im=IM['bird'+(b.img+1)];if(!im)return;const z=b.z,X=W/2+(b.x-cam.x)*F/z,Y=HOR+(CAMH-b.y)*F/z+Math.sin(T*4+b.img*2)*6,s=1.35*F/z/im.width;const face=b.img==1?-1:1;g.save();g.translate(X,Math.max(Y,60));g.scale((b.v>0?1:-1)*face,1+Math.sin(T*11+b.img)*.08);g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);g.restore()}
function draw(){lava();g.clearRect(0,0,W,H);g.save();if(shake>0)g.translate(rnd(-6,6)*shake*2,rnd(-6,6)*shake*2);
 drawJets();
 for(const b of birds)drawBird(b);
 const list=[];for(const i of isles){const z=i.s-cam.s;if(z>2&&z<46&&Math.abs(i.x-cam.x)<z*W/F/2+2)list.push([z+.01,0,i])}
 if(mode=='play'){for(const p of[P,...bots]){const z=p.s-cam.s;if(z>2&&z<40)list.push([z-(p.on?p.on.r+.1:.4),1,p])}}
 // bayrak
 const fz=starts[1]-cam.s;if(fz>2.5&&fz<34)list.push([fz+.5,2,null]);
 list.sort((a,b)=>b[0]-a[0]);
 for(const[z,t,o]of list){if(t==0){g.save();drawIsle(o);g.restore()}else if(t==1)drawChar(o);else{const q=isles.find(i=>i.main&&i.s>=starts[1]-.6);const[X,Y,k]=proj(q.x+q.r*.8,q.s,surf);g.strokeStyle='#fff';g.lineWidth=.09*k;g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y-2*k);g.stroke();g.fillStyle='#e02b84';g.beginPath();g.moveTo(X,Y-2*k);g.lineTo(X+.9*k,Y-1.75*k);g.lineTo(X,Y-1.45*k);g.fill();g.fillStyle='#fff';g.font=`800 ${.32*k}px B,sans-serif`;g.textAlign='center';g.fillText('2',X+.28*k,Y-1.62*k)}}
 if(mode=='play'){for(const d of drops){const u=Math.min(1,d.t/1.7);const[X,Y,k,z]=proj(d.x,d.s,surf);if(z<2.5)continue;g.strokeStyle='#fff';g.lineWidth=3;g.fillStyle=`rgba(240,20,50,${.25+.3*u})`;ell(X,Y,.75*k,.28*k);g.fill();g.stroke();const[bx,by]=proj(d.x,d.s,surf+5*(1-u*u));g.fillStyle=d.col;ell(bx,by,.22*k,.22*k);g.fill();g.fillStyle='#fff';ell(bx-.07*k,by-.08*k,.06*k,.05*k);g.fill()}
  for(const f of fx){const[X,Y,k,z]=proj(f.x,f.s,f.y);if(z<2)continue;g.globalAlpha=Math.min(1,f.l);g.fillStyle=f.col;ell(X,Y,f.r*k,f.r*k);g.fill()}g.globalAlpha=1}
 g.restore()}
// menü ve bitiş ekranındaki karakter
function podium(id,suf,frames,speed){const c=$(id),w=c.clientWidth,h=c.clientHeight;if(!w||h<60)return;if(c.width!=Math.round(w*DPR)||c.height!=Math.round(h*DPR)){c.width=w*DPR;c.height=h*DPR}const q=c.getContext('2d');q.setTransform(DPR,0,0,DPR,0,0);q.clearRect(0,0,w,h);const x=w/2,y=h*.86,R=Math.min(w*.28,h*.34);
 q.fillStyle='#fff';q.beginPath();q.ellipse(x,y,R,R*.27,0,0,7);q.fill();q.fillStyle='#ff8cc8';q.beginPath();q.ellipse(x,y-4,R*.9,R*.22,0,0,7);q.fill();frontFrame(q,CN[LOOK.c],suf,Math.floor(T*speed)%frames,x,y-4,h*.78,lookOf())}

let last=performance.now();
function frame(now){if(window.__freeze){requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);draw();if(mode=='pick')podium('pod','_t',24,7);if(mode=='end')podium('epod','_e',8,9);requestAnimationFrame(frame)}
['donut','donut2','marsh','marsh2','bean','bean2','cookie','mint','choco','macaron','bird1','bird2','bird3','atlas'].forEach(n=>pic(n).catch(()=>{}));

build();cam.s=-7;loadChar(CN[LOOK.c]);ME.n=CN[LOOK.c];
// test kancası
window.__g={get P(){return P},get isles(){return isles},get cam(){return cam},get world(){return world},get falls(){return falls},get mode(){return mode},jump:t=>jump(P,t),pick:(x,s)=>pickTarget(P,x,s),input,step:(n,dt=1/60)=>{for(let k=0;k<n;k++)update(dt);draw()}};
requestAnimationFrame(frame);

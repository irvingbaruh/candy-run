'use strict';
// ================= karakterler (Squizy ile aynı kare bilgileri ve renkler)
const CN=['boy','man','girl','c4','c5','c6'],PARTS=['h','t','b','s'],
 OC={boy:["#17c3a6","#e8323f","#31549f","#e8323f"],man:["#261c1b","#ff9a1f","#2c3f78","#12848f"],girl:["#a3262f","#8a4fe0","#f4efe8","#8a4fe0"],c4:["#36201a","#d6664c","#367875","#d16a45"],c5:["#242221","#c5bf47","#28293c","#c39b34"],c6:["#b4592a","#30895f","#979092","#2f784b"]},
 LUM={boy:[.543,.425,.315,.424],man:[.131,.649,.254,.359],girl:[.306,.445,.938,.449],c4:[.135,.504,.388,.514],c5:[.122,.675,.157,.641],c6:[.439,.396,.561,.42]},
 PAL={h:['#3a2620','#15151c','#d9a441','#c9582a','#e85fb0','#7a4fe0','#2f8fe8','#e9e4f4'],t:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#7a4fe0','#f6f2fb','#2b2b38'],b:['#2b2f45','#2f5fb8','#8a5a3a','#25a07a','#e0559a','#f0344f','#f0ebe2','#ffd23f'],s:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#e85fb0','#2b2f45','#f6f2fb']},
 RUN={boy:[204,501],man:[204,570],girl:[204,549],c4:[204,390],c5:[204,474],c6:[204,464]},
 AC={boy:{cw:256,ch:432,base:10.98},man:{cw:256,ch:477,base:11.32},girl:{cw:256,ch:468,base:11.46},c4:{cw:256,ch:355,base:10.67},c5:{cw:256,ch:380,base:11.2},c6:{cw:256,ch:365,base:10.95}},
 FT={boy:{cw:220,ch:462,sh:431.1,base:9.5},man:{cw:220,ch:475,sh:444.7,base:9.5},girl:{cw:220,ch:471,sh:440.6,base:9.5},c4:{cw:292,ch:497,sh:469.6,base:12},c5:{cw:292,ch:492,sh:467.8,base:12},c6:{cw:292,ch:492,sh:466.1,base:12}},
 JF=[1,3,4,5,6,6,7,7,8,9,10],
 FW={boy:{cw:230,ch:333,sh:310.4,base:6.8},man:{cw:230,ch:342,sh:320.2,base:6.8},girl:{cw:230,ch:339,sh:317.2,base:6.8},c4:{cw:282,ch:358,sh:338.1,base:8.6},c5:{cw:282,ch:354,sh:336.8,base:8.6},c6:{cw:282,ch:354,sh:335.6,base:8.6}},
 // dönüş sayfasında [önden, yandan] kare numarası (c4-c6 sayfaları 17 karelik)
 TURN={boy:[0,22],man:[0,22],girl:[0,22],c4:[8,16],c5:[8,16],c6:[8,16]};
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
const loadChar=n=>Promise.all(['','_a','_t','_e','_w'].flatMap(s=>[pic(n+s),pic(n+s+'_m')]));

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
function show(m){if(m!='play'&&typeof endTut=='function'&&tut)endTut();mode=m;for(const id of['home','help','pick','end'])$(id).hidden=id!=m;$('hud').hidden=m!='play';$('snd').style.top=m=='play'?'':'14px';$('snd').hidden=m=='pick'}
$('go').onclick=()=>{SFX.start();show('pick');paintPick()};
$('how').onclick=()=>{SFX.start();loadChar(CN[LOOK.c]).then(()=>startTut())};
$('ok').onclick=()=>{SFX.tick();show('home')};
$('sel').onclick=()=>{LOOK.name=$('nm').value.trim();ls('sl_look',LOOK);SFX.start();SFX.goal();SFX.vox('y',{n:CN[LOOK.c],gp:0});$('sel').disabled=true;loadChar(CN[LOOK.c]).then(()=>{$('sel').disabled=false;ls('squizy_lava_tut')?start():startTut()})};
$('again').onclick=()=>{SFX.start();start()};
$('pback').onclick=()=>{SFX.tick();show('home')};
$('back').onclick=()=>{SFX.tick();show('home')};
$('nm').value=LOOK.name||'';

// ================= dünyalar
const WORLDS=[
 {name:'World 1 · Chocolate',sky:'sky1',skyH:232,dur:110,drift:.4,sizes:[.92,.92,1.38,1.38,.62],
  lava:[[.24,.09,.035],[.43,.20,.085],[.86,.60,.40],[.62,.42,.36]],puddle:['#6b3117','#a65a2c','#d9935a'],
  items:['donut','waffle','cdonut','bar','marsh','lolly','cookie','pancake','mcloud','mint','melon','bean','cubes']},
 {name:'World 2 · Caramel',sky:'sky2',skyH:266,dur:130,drift:.52,sizes:[.62,.62,.92,.92,1.38],
  lava:[[.55,.22,.01],[.91,.52,.05],[1.0,.92,.55],[.80,.90,.82]],puddle:['#a85a06','#e8920f','#ffd267'],
  items:['donut2','melon','marsh2','waffle','macaron','lolly','bean2','bar','cubes','cookie','pancake','cdonut','mcloud']}];
// dünyalar süreye bağlı: hangi yöne dönersen dön geçiş aynı anda gelir
let world=0,worldT=0,fall=null,cp=null;const DROP=1.2,LIPV=2.6,LIP0=32;
// (world: oyuncunun bulunduğu dünya; fall: yaklaşan şelale kenarının kameraya uzaklığı)
// ada türü
const KIND={donut:'spin',donut2:'spin',cdonut:'spin',lolly:'spin',marsh:'bounce',marsh2:'bounce',mcloud:'bounce',bean:'wobble',bean2:'wobble',melon:'wobble',cubes:'wobble',cookie:'crack',waffle:'crack',choco:'melt',bar:'melt',mint:'',macaron:'',pancake:''};
const SIZES=[.62,.92,1.38];
// atlas parçaları [x,y,w,h]
const ATL={cdonut:[672,1336,206,184],mcloud:[457,439,398,339]},
 DECO=[[961,9,211,378],[1183,8,210,380],[1405,8,210,379],[1628,8,210,379],[1154,814,143,246],[1309,814,143,246],[1773,814,149,226],[8,2070,212,400],[427,2070,152,400]],
 CUBE=[[1388,1098,191,196],[1591,1098,191,196],[1793,1098,191,196],[10,1336,191,196]],CHOC=[9,1801,198,198];
let isles=[];const JUMP=3.7;
function seeded(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const COL=JUMP*.866,HALF=JUMP/2,CM=150,K0=-4,KM=Math.ceil(1500/HALF);
let grid=null,cache=new Map(),winAt=null,fixed=false;
const even=(c,k)=>((c+k)%2+2)%2==0;
const cellAt=(c,k)=>(k-K0)*(2*CM+1)+c+CM;
const has=(c,k)=>k>=K0&&k<=KM&&Math.abs(c)<=CM&&grid[cellAt(c,k)]==1;
const set=(c,k)=>{if(k>=K0&&k<=KM&&Math.abs(c)<=CM&&even(c,k))grid[cellAt(c,k)]=1};
function build(){const R=seeded(20261231);grid=new Uint8Array((KM-K0+1)*(2*CM+1));cache=new Map();winAt=null;fixed=false;extra=[];
 for(let k=K0;k<=KM;k++)for(let c=-CM;c<=CM;c++)if(even(c,k)&&(R()<.1||k<=0&&Math.abs(c)<3))set(c,k)
 // her adanın ilerisinde (düz ya da çapraz) en az bir ada olsun
 for(let k=0;k<KM-1;k++)for(let c=-CM+1;c<CM;c++)if(has(c,k)&&!has(c,k+2)&&!has(c-1,k+1)&&!has(c+1,k+1)){const u=R();if(u<.36)set(c,k+2);else set(c+(u<.68?-1:1),k+1)}
 set(0,0);isles=[];window_(0,0,true)}
function isle(c,k){const key=cellAt(c,k);let i=cache.get(key);if(i)return i;
 const R=seeded(20261231^Math.imul(key+7,2654435761)),pick=a=>a[Math.floor(R()*a.length)],start=c==0&&k==0;
 const x=c*COL+(start?0:(R()-.5)*.3),s=k*HALF+(start?0:(R()-.5)*.3),nw=world==1||fall&&depth(x,s)>fall.d?1:0,w=WORLDS[nw];
 const img=pick(w.items),r=pick(w.sizes);i={x,s,r,img,kind:KIND[img],ph:R()*7,t:0,down:0,fruit:null,deco:r>.8&&R()<.3?pick(DECO):null,side:R()<.5?-1:1,w:nw};
 if(start){i.img='donut';i.kind='';i.r=1.38;i.deco=null}
 // meyve: bu ada ile ilerideki komşusu arasında, zıplayışın tepe noktasında asılı
 if(!start){const nb=[[0,2],[-1,1],[1,1]].filter(([a,b])=>has(c+a,k+b));
  if(nb.length&&R()<(k<14?.16:.08)){const[a,b]=pick(nb);i.fly={f:pick(['apple','straw','mango']),x:(x+(c+a)*COL)/2,s:(s+(k+b)*HALF)/2,taken:0}}}
 i.c=c;i.k=k;
 if(!start){
  // dünya 1: roket marshmallow · dünya 2: sağa sola kayan adalar
  if(nw==0&&k>3&&R()<.035)Object.assign(i,{img:'marsh2',kind:'rocket',r:1.38,deco:null});
  if(nw==1&&R()<.3&&i.kind!='crack'&&i.kind!='melt'){i.slide=true;i.x0=i.x;i.deco=null}
  // havada coin yayı: yan (riskli) rotada 5, düz rotada 3 coin
  const nb=[[0,2],[-1,1],[1,1]].filter(([a,b])=>has(c+a,k+b)),side=nb.filter(n=>n[0]),to=side.length?pick(side):nb[0];
  if(to&&!i.fly&&i.kind!='rocket'&&R()<.22)i.arc=trail(x,i.s,(c+to[0])*COL,(k+to[1])*HALF,to[0]?5:3,1.55)}
 cache.set(key,i);return i}
function trail(x0,s0,x1,s1,n,h){return Array.from({length:n},(_,j)=>{const u=.22+.56*j/(n-1);return{x:lerp(x0,x1,u),s:lerp(s0,s1,u),y:surf+Math.sin(u*Math.PI)*h+.65,got:0}})}
let extra=[];
// bulunduğun adadan baktığın yönde her zaman bir ada olsun: yoksa yakındaki süzülüp gelir, o da yoksa lavadan yükselir
function ensureAhead(from,h,dist){const tx=from.x+Math.sin(h)*dist,ts=from.s+Math.cos(h)*dist;
 const sound=q=>q!=from&&q.down<.05&&!((q.kind=='crack'||q.kind=='melt')&&q.t>.5),at=q=>q.goto||[q.x0??q.x,q.s],far=q=>Math.hypot(at(q)[0]-tx,at(q)[1]-ts);
 let best=null,bd=1e9;for(const q of isles){if(!sound(q))continue;const d=far(q);if(d<bd){bd=d;best=q}}
 if(best&&bd<1.1)return best;
 if(best&&bd<2.5&&![P,...bots].some(p=>p.on==best)){best.goto=[tx,ts];best.slide=false;return best}
 const nw=world==1||fall&&depth(tx,ts)>fall.d?1:0,img=['donut2','marsh','macaron','mint','donut'][Math.floor(rnd(0,5))];
 const q={x:tx,s:ts,r:1.2,img,kind:KIND[img],ph:rnd(0,7),t:0,down:0,rise:0,fruit:null,deco:null,side:1,w:nw};
 extra.push(q);isles.push(q);splash(tx,ts,WORLDS[nw].puddle[1],12);return q}
function moveIsles(dt){for(const i of isles){let dx=0,ds=0;
  if(i.rise!=null&&i.rise<1)i.rise=Math.min(1,i.rise+dt*2.4);
  if(i.goto){const ax=i.goto[0]-i.x,as=i.goto[1]-i.s,d=Math.hypot(ax,as),m=Math.min(d,5*dt);if(d<.01){i.x0=undefined;i.goto=null}else{dx=ax/d*m;ds=as/d*m}}
  else if(i.slide)dx=slideX(i,T)-i.x;
  if(dx||ds){i.x+=dx;i.s+=ds;for(const p of[P,...bots])if(p.on==i){p.x+=dx;p.s+=ds}}}}
const slideX=(i,t)=>i.x0+Math.sin(t*1.5+i.ph)*.75;
// ---- seri bonusu ve uçan yazılar
let combo=0,pops=[];
function addCoins(n){got+=n;ls('squizy_lava_coins',(ls('squizy_lava_coins')||0)+n)}
function pop(x,s,y,txt,col){pops.push({x,s,y,txt,col,l:1.4})}
function drawPops(){for(const q of pops){const[X,Y,k,z]=proj(q.x,q.s,q.y+(1.4-q.l)*.7);if(z<2)continue;const fs=clamp(k*.3,17,30);g.globalAlpha=Math.min(1,q.l*2);g.font=`800 ${fs}px B,sans-serif`;g.textAlign='center';g.lineWidth=6;g.lineJoin='round';g.strokeStyle=q.col;g.strokeText(q.txt,X,Y);g.fillStyle='#fff';g.fillText(q.txt,X,Y)}g.globalAlpha=1}
function drawArcCoin(c){if(!IM.atlas)return;const[X,Y,k]=proj(c.x,c.s,c.y+dropAt(c.x,c.s)),w=.5*k,sq=.35+.65*Math.abs(Math.cos(T*3+c.s*4));g.drawImage(IM.atlas,...COIN,X-w*sq/2,Y-w/2,w*sq,w)}
function rocketMark(i){const[X,Y,k,z]=proj(i.x,i.s,topY(i)),u=(T*1.3)%1;if(z<3||z>18)return;
 g.strokeStyle=`rgba(255,63,160,${1-u})`;g.lineWidth=Math.max(2,.09*k);ell(X,Y,i.r*k*(.45+.75*u),i.r*k*(.45+.75*u)*.36);g.stroke();
 const fs=clamp(k*.19,11,20),ty=Y-1.5*k+Math.sin(T*5)*.08*k;g.font=`800 ${fs}px B,sans-serif`;g.textAlign='center';g.textBaseline='middle';const t='SUPER JUMP',tw=g.measureText(t).width+fs*1.2;
 g.fillStyle='#e31e7a';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.roundRect?g.roundRect(X-tw/2,ty-fs*.8,tw,fs*1.6,fs*.8):g.rect(X-tw/2,ty-fs*.8,tw,fs*1.6);g.fill();g.stroke();g.fillStyle='#fff';g.fillText(t,X,ty+1);g.textBaseline='alphabetic'}
// yalnızca kameranın çevresindeki adalar işlenir
function window_(x,s,force){if(fixed||!force&&winAt&&Math.hypot(x-winAt[0],s-winAt[1])<3)return;winAt=[x,s];const out=[];
 for(let k=Math.max(K0,Math.floor((s-18)/HALF));k<=Math.min(KM,Math.ceil((s+52)/HALF));k++)for(let c=Math.floor((x-46)/COL);c<=Math.ceil((x+46)/COL);c++)if(has(c,k))out.push(isle(c,k));
 for(const q of extra)if(q.s>s-18&&q.s<s+52&&Math.abs(q.x-x)<46)out.push(q);
 isles=out}

// ================= oyun durumu
let tut=null;
let P,bots=[],bird=null,birdT=6,egg=null,coins=[],shell=null,lastFly=0,got=0,fx=[],cam={x:0,s:0,a:0},yawT=0,T=0,sayT=0,shake=0,falls=0,playT=0;
const say=(t,d=1.6)=>{$('say').textContent=t;sayT=d};
const mkP=(n,x,s,look)=>({n,look,x,s,y:.3,target:null,fx:0,fs:1,run:0,edge:0,ox:0,os:0,vx:0,vs:0,vy:0,air:false,on:null,at:0,dur:.8,ph:0,fast:0,swim:0,big:0,size:1,dead:0,sticky:0,hop:rnd(.5,1.5),ground:.3});
const surf=.3,AIR=.78,BASE=3.9;
// lav dalgası: adalar, karakterler ve gölgelendirme aynı formülü kullanır
const wave=(x,s)=>.11*Math.sin(s*.9+T*2+x*.35)+.05*Math.sin(x*1.3-T*1.5);
const tilt=(x,s)=>(wave(x+.5,s)-wave(x-.5,s));
const dropAt=(x,s)=>{if(!fall)return 0;const u=clamp((depth(x,s)-fall.d+.9)/1.8,0,1);return fall.lift-DROP*u*u*(3-2*u)};
const topY=i=>surf+wave(i.x,i.s)-i.down*.7-(i.rise<1?(1-i.rise)*.9:0)+dropAt(i.x,i.s);
// kamera en fazla 45 derece döner; derinlik ve yan uzaklık kameraya göre
const MAXYAW=Math.PI/4;
const depth=(x,s)=>(x-cam.x)*Math.sin(cam.a)+(s-cam.s)*Math.cos(cam.a),lat=(x,s)=>(x-cam.x)*Math.cos(cam.a)-(s-cam.s)*Math.sin(cam.a);
const rel=(x,s)=>[x*Math.cos(cam.a)-s*Math.sin(cam.a),x*Math.sin(cam.a)+s*Math.cos(cam.a)];
function place(x,s,d,l){cam.x=x-d*Math.sin(cam.a)-l*Math.cos(cam.a);cam.s=s-d*Math.cos(cam.a)+l*Math.sin(cam.a)}
function safeIsle(i){i.slide=false;i.goto=null;i.arc=null;i.kind='';i.fly=null;i.deco=null;i.down=0;i.t=0;i.r=Math.max(i.r,1.38);i.img=world?'donut2':'donut';i.w=world;return i}
function respawn(p){let q;if(world==0||!cp)q=isle(0,0);else q=safeIsle(cp);
 Object.assign(p,{x:q.x,s:q.s,y:surf,target:null,fx:0,fs:1,run:0,edge:0,vx:0,vs:0,vy:0,air:false,on:q,dead:0,fast:0,swim:0,big:0,size:1,sticky:0})}
function camReset(){cam.a=yawT=0;place(P.x,P.s,PZ,0);window_(cam.x,cam.s,true)}
function start(){endTut();fbT=0;$('fcard').hidden=true;build();falls=0;playT=0;world=0;worldT=0;fall=null;cp=null;P=mkP(CN[LOOK.c],0,0,lookOf());ME.n=P.n;respawn(P);camReset();fx=[];bird=null;egg=null;shell=null;coins=[];got=0;birdT=5;combo=0;pops=[];
 bots=CN.filter(n=>n!=P.n).slice(0,4).map((n,k)=>{const b=mkP(n,0,0,null);b.name=['Luna','Max','Zoe','Leo'][k];const q=isles.filter(i=>Math.abs(i.s-(2.5*(1+k%2)))<1.5&&Math.abs(i.x)<5);const i=q[(k*3+1)%q.length]||isle(0,0);Object.assign(b,{x:i.x,s:i.s,on:i});loadChar(n).catch(()=>{});return b});

 show('play');say('Steer to the middle for PERFECT combos!',3)}

const isleAt=(x,s,slack=1.05)=>{let best=null,bd=1e9;for(const i of isles){if(i.down>=1)continue;const ds=i.s-s;if(ds>2||ds<-2)continue;const d=Math.hypot(i.x-x,ds);if(d<i.r*slack&&d<bd){bd=d;best=i}}return best};
// target sadece bilgisayar oyuncularında kullanılır
// yön yardımı: çubuğu ekranda hangi adaya doğru itiyorsan atlayış ona yönelir (30° içinde)
function aimAt(p){const[jx,jy]=rel(p.fx,p.fs),[ax,ay]=proj(p.on.x,p.on.s,surf);
 let best=null,bd=Math.cos(32*Math.PI/180);
 for(const i of isles){if(i==p.on||i.down>=1||depth(i.x,i.s)<2)continue;const[ix,is]=i.goto||[i.x,i.s],d=Math.hypot(ix-p.on.x,is-p.on.s);if(d<JUMP*.7||d>JUMP*1.3)continue;
  const[bx,by]=proj(ix,is,surf),l=Math.hypot(bx-ax,by-ay);if(!l)continue;let c=((bx-ax)*jx+(ay-by)*jy)/l;
  if(((ix-p.on.x)*p.fx+(is-p.on.s)*p.fs)/d>.94)c=Math.max(c,((ix-p.on.x)*p.fx+(is-p.on.s)*p.fs)/d);if(c>bd){bd=c;best=i}}
 return best}
const turnTo=(vx,vs)=>{const h=Math.atan2(vx,vs);if(Math.abs(h)<2.2)yawT=clamp(h,-MAXYAW,MAXYAW)};
function jump(p,target){if(p.dead||p.air)return false;const me=p==P;if(me)p.from=p.on;let dur=.85,h=1.55;
 if(p.on&&p.on.kind=='bounce'){dur=1.05;h=2.4;if(me)SFX.boing()}
 p.target=target||null;
 if(me&&!tut&&p.on&&p.on.kind=='rocket'){let a=Math.atan2(p.fx,p.fs)-yawT;a=Math.atan2(Math.sin(a),Math.cos(a));const to=ensureAhead(p.on,yawT+clamp(a,-MAXYAW,MAXYAW),JUMP*2);
  dur=1.6;h=3;p.target=target=to;p.rocket=true;p.on.arc=trail(p.on.x,p.on.s,(to.goto||[to.x])[0],(to.goto||[0,to.s])[1],8,3);SFX.boost();SFX.boing();say('SUPER JUMP!',1.4);turnTo(to.x-p.x,to.s-p.s)}
 if(target){p.vx=(target.x-p.x)/dur;p.vs=(target.s-p.s)/dur}
 else{const t=me&&p.on&&aimAt(p);let dx=p.fx*JUMP,ds=p.fs*JUMP;
  // hedef ada varsa: ortadaysan tam ortasına, kenardaysan sapmanın yarısı kadar kayık inersin
  if(t){const[tx,ts]=t.goto||[t.x,t.s];dx=tx+(p.x-p.on.x)*.5-p.x;ds=ts+(p.s-p.on.s)*.5-p.s;
   if(!tut){const a=rnd(0,7),m=rnd(0,.55);dx+=Math.cos(a)*m;ds+=Math.sin(a)*m}const l=Math.hypot(dx,ds);p.fx=dx/l;p.fs=ds/l}
  if(t&&t.slide){const ex=slideX(t,T+dur)-t.x;dx+=ex;const l=Math.hypot(dx,ds);p.fx=dx/l;p.fs=ds/l}
  p.vx=dx/dur;p.vs=ds/dur;
  // havada hız kontrolü: kalkış yönünü ve çubuğun o anki halini hatırla
  p.ux=p.fx;p.us=p.fs;p.base=Math.hypot(p.vx,p.vs);p.armed=!me||Math.hypot(input.sx||0,input.sy||0)<.25;p.ix=input.sx||0;p.iy=input.sy||0;[p.su,p.sv]=rel(p.fx,p.fs);if(me)turnTo(p.vx,p.vs)}
 p.air=true;p.at=0;p.dur=dur;p.h=h;p.y0=p.y;p.on=null;
 if(me){SFX.jump();SFX.vox('j',{p:.55,gp:1.6})}return true}
function splash(x,s,col,n=14){for(let k=0;k<n;k++)fx.push({x,s,y:.1,vx:rnd(-1.8,1.8),vs:rnd(-1.2,1.2),vy:rnd(1.5,4),l:1,col,r:rnd(.05,.14)})}
function die(p){if(p==P){combo=0;p.rocket=false}p.dead=1.4;p.air=false;p.on=null;const w=WORLDS[world];splash(p.x,p.s,w.puddle[1],22);
 if(p==P){falls++;SFX.splash();SFX.vox('o',{gp:0});shake=.4;say(world?'Splash! Back to the Caramel flag':'Splash! Back to the start',1.8)}}
function land(p){const i=isleAt(p.x,p.s,p==P?1.2:1.05);p.air=false;p.target=null;p.y=i?topY(i):surf;
 if(!i){if(p.swim>0){p.on=null;p.y=0;if(p==P){SFX.splash();say('Swim to an island!')}splash(p.x,p.s,WORLDS[world].puddle[1],8)}else die(p);return}
 p.on=i;if(p==P)i.t=Math.max(i.t,.001);
 if(p==P){p.aheadT=0;
  if(p.rocket)p.rocket=false;
  else if(!tut&&i!=p.from){if(Math.hypot(p.x-i.x,p.s-i.s)<Math.max(.3,i.r*.24)){combo++;const n=Math.min(combo,5);addCoins(n);pop(i.x,i.s,p.y+1.9,combo>1?`PERFECT x${combo}  +${n}`:`PERFECT!  +${n}`,'#e31e7a');SFX.coin();if(combo>2)SFX.party()}else combo=0}}
 if(p==P){SFX.land();if(i.kind=='bounce')say('Boing! Extra high jump',1)}
 puff(p)}
function puff(p){for(let k=0;k<5;k++)fx.push({x:p.x+rnd(-.3,.3),s:p.s,y:surf,vx:rnd(-.8,.8),vs:0,vy:rnd(.3,1),l:.6,col:'#fff',r:rnd(.04,.09)})}
const FRY=2.15,FRUIT={apple:[600,1800,200,181],straw:[792,1096,175,200],mango:[975,1096,198,200]};
function eat(p,f){const me=p==P;
 if(f=='apple')p.fast=8;
 if(f=='straw')p.swim=7;
 if(f=='mango')p.big=9;
 if(me){fruitCard(f);$('say').textContent=''}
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
const cv=$('c'),g=cv.getContext('2d'),bg=$('bg');let W=0,H=0,DPR=1,F=1,HOR=0;const CAMH=4.4,PZ=8.5;let DIE=4;
function size(){DPR=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0);const k=Math.min(DPR,1.25);bg.width=W*k;bg.height=H*k;HOR=Math.round(H*(W>H?(H<500?.28:.33):.3));F=Math.min(H*(H<500?.86:.92),W*1.45);
 // ayaklar ekranın altına değdiği an geride kalmış sayılır: karakter görünmeden oyunda kalamaz
 DIE=Math.max(3.6,(CAMH-surf)*F/(H-HOR-6))}
addEventListener('resize',size);size();
const proj=(x,s,y=0)=>{const z=depth(x,s);return[W/2+lat(x,s)*F/z,HOR+(CAMH-y)*F/z,F/z,z]};
// ================= lav (WebGL): tüm ekranı kaplayan akışkan deniz
const gl=bg.getContext('webgl',{antialias:false});
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;
uniform vec2 res;uniform float hor,f,camx,cams,yaw,t,edge,ws,lift,h1,h2;uniform sampler2D S1,S2;
uniform vec3 A0,A1,A2,A3,B0,B1,B2,B3;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hs(i),hs(i+vec2(1,0)),u.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),u.x),u.y);}
float bub(vec2 p){vec2 i=floor(p),u=fract(p)-.5;float r=hs(i);if(r<.78)return 0.;float c=fract(r*13.+t*.18);float R=.16+.2*c;float d=length(u)/R;return d<1.?sqrt(1.-d*d)*R*1.3*(1.-smoothstep(.8,1.,c)):0.;}
float swell(vec2 p){return .11*sin(p.y*.9+t*2.+p.x*.35)+.05*sin(p.x*1.3-t*1.5);}
float hgt(vec2 p){vec2 q=p+vec2(ns(p*.35+t*.07),ns(p*.35-t*.06))*2.2;return swell(p)*1.5+ns(q*.9+vec2(0,t*.25))*.34+ns(q*1.9-vec2(t*.2,0))*.13+bub(p*.85+vec2(0,t*.02))*.55;}
vec3 sky(sampler2D s,float sh,vec2 px,float hy){float asp=1376./sh;float w=max(res.x,hy*asp),hh=w/asp;float u=(px.x-(res.x-w)*.5+yaw*f)/w;u=1.-abs(mod(u,2.)-1.);return texture2D(s,vec2(u,clamp((px.y-(hy-hh))/hh,0.,1.))).rgb;}
void main(){vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
 vec3 skyc=mix(sky(S1,h1,px,hor+2.),sky(S2,h2,px,hor+2.),ws);
 if(px.y<hor){vec3 h0=mix(sky(S1,h1,vec2(res.x*.5,hor*.9),hor+2.),sky(S2,h2,vec2(res.x*.5,hor*.9),hor+2.),ws);gl_FragColor=vec4(mix(skyc,h0,.6*smoothstep(hor-res.y*.05,hor,px.y)),1);return;}
 float z=(4.4-lift)*f/(px.y-hor+.001);float la=(px.x-res.x*.5)*z/f,x=camx+la*cos(yaw)+z*sin(yaw);vec2 p=vec2(x,cams+z*cos(yaw)-la*sin(yaw));
 float wob=sin(x*1.1+t*2.)*.35+sin(x*2.7-t*1.3)*.15;float zf=(5.6-lift)*f/(px.y-hor+.001);float nw=step(edge+wob,z);
 if(nw>.5&&edge>0.&&zf>edge){z=zf;x=camx+(px.x-res.x*.5)*z/f*cos(yaw)+z*sin(yaw);p=vec2(x,cams+z*cos(yaw)-(px.x-res.x*.5)*z/f*sin(yaw));}
 vec3 c0=mix(A0,B0,nw),c1=mix(A1,B1,nw),c2=mix(A2,B2,nw),c3=mix(A3,B3,nw);
 float fade=clamp(1.-z/38.,0.,1.);float e=.07;
 float a=hgt(p),b=hgt(p+vec2(e,0)),c=hgt(p+vec2(0,e));
 vec3 n=normalize(vec3((a-b)/e*fade,1.,(a-c)/e*fade));
 vec3 V=normalize(vec3(camx-x,4.4,cams-p.y));vec3 L=normalize(vec3(-.25,.55,.8));
 float dif=clamp(dot(n,L),0.,1.);float spec=pow(clamp(dot(reflect(-L,n),V),0.,1.),22.);
 vec3 col=mix(c0,c1,clamp(.25+dif*.8+a*.35,0.,1.));
 col+=c3*pow(1.-clamp(dot(n,V),0.,1.),3.)*.5;col+=c2*spec*.9+c2*pow(dif,8.)*.12;
 float lip=z-edge-wob;col*=1.-.45*nw*exp(-pow(max(lip,0.)*.5,2.))*step(0.,edge);
 float run=ns(vec2(x*3.,(edge-z)*1.2+t*5.));col=mix(col,vec3(1.,.93,.74),(1.-nw)*exp(-pow(lip*1.1,2.))*(.55+.6*run)*step(0.,edge));
 float fog=smoothstep(14.,60.,z);vec3 hz=mix(sky(S1,h1,vec2(res.x*.5,hor*.9),hor+2.),sky(S2,h2,vec2(res.x*.5,hor*.9),hor+2.),ws);
 col=mix(col,hz,fog*.92);
 col=mix(mix(skyc,hz,.6),col,smoothstep(hor,hor+H0,px.y));
 gl_FragColor=vec4(col,1);}`.replace('H0','10.0');
let prog,U={},texOK=false;
if(gl){const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s};
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const n of['res','hor','f','camx','cams','yaw','t','edge','ws','lift','h1','h2','S1','S2','A0','A1','A2','A3','B0','B1','B2','B3'])U[n]=gl.getUniformLocation(prog,n);
 Promise.all([pic('sky1','jpg'),pic('sky2','jpg')]).then(a=>{a.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)});texOK=true})}
function lava(){if(!gl||!texOK)return;const k=bg.width/W;gl.viewport(0,0,bg.width,bg.height);
 gl.uniform2f(U.res,bg.width,bg.height);gl.uniform1f(U.hor,HOR*k);gl.uniform1f(U.f,F*k);gl.uniform1f(U.camx,cam.x);gl.uniform1f(U.cams,cam.s%2048);gl.uniform1f(U.yaw,cam.a);gl.uniform1f(U.t,T%600);
 gl.uniform1f(U.edge,fall?fall.d:world?-100:1e5);gl.uniform1f(U.lift,fall&&fall.d>0?fall.lift:0);gl.uniform1f(U.ws,mode!='play'?0:world?(fall?clamp(1-fall.d/depth(P.x,P.s),0,1):1):0);gl.uniform1f(U.h1,WORLDS[0].skyH);gl.uniform1f(U.h2,WORLDS[1].skyH);gl.uniform1i(U.S1,0);gl.uniform1i(U.S2,1);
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
function drawJets(){for(const j of jets){let[X,Y,k]=skyXY(j.wi,j.x,j.y);X-=cam.a*F;if(Y>HOR+4)continue;g.globalAlpha=Math.min(1,j.l*1.6);g.fillStyle=j.col;g.beginPath();g.arc(X,Y,j.r*k,0,7);g.fill()}g.globalAlpha=1}
function update(dt){T+=dt;ambience(dt);
 if(mode!='play'){if(mode=='home'||mode=='pick'||mode=='help'){cam.a=0;cam.s+=dt*1.2;if(cam.s>40)cam.s=-7;cam.x=Math.sin(T*.2)*1.5;window_(cam.x,cam.s)}return}
 playT+=dt;const w=WORLDS[world];
 // çubuk ekrana göre okunur, dünya yönüne çevrilir
 input.sx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+jv.x;input.sy=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+jv.s;
 input.x=input.sx*Math.cos(cam.a)+input.sy*Math.sin(cam.a);input.s=-input.sx*Math.sin(cam.a)+input.sy*Math.cos(cam.a);
 // kamera: oyuncunun gittiği yöne döner (en fazla 45°), o yöne doğru akar; oyuncu öndeyse yetişir
 if(!P.dead){const d=depth(P.x,P.s),l=lat(P.x,P.s);cam.a+=(yawT-cam.a)*Math.min(1,dt*2.5);place(P.x,P.s,d,l)}
 {const go=tut?0:w.drift*dt,l=P.dead?0:lat(P.x,P.s)*Math.min(1,dt*3),d=P.dead?0:Math.max(0,depth(P.x,P.s)-go-PZ)*Math.min(1,dt*4),sa=Math.sin(cam.a),ca=Math.cos(cam.a);
  cam.x+=(go+d)*sa+l*ca;cam.s+=(go+d)*ca-l*sa}
 window_(cam.x,cam.s);
 moveIsles(dt);
 for(const p of[P,...bots])step(p,dt,p==P);
 if(!tut&&P.on&&!P.air&&!P.dead&&(P.aheadT=(P.aheadT||0)-dt)<=0){P.aheadT=.35;ensureAhead(P.on,yawT,JUMP)}
 for(const q of pops)q.l-=dt;pops=pops.filter(q=>q.l>0);
 // itişme (yumuşak): büyük olan daha az kayar
 const all=[P,...bots].filter(p=>!p.dead);for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++){const p=all[a],q=all[b],dx=q.x-p.x,ds=q.s-p.s,d=Math.hypot(dx,ds)||.01,min=.34*(p.size+q.size);if(d<min&&Math.abs(p.y-q.y)<.7){const mp=p.size**3,mq=q.size**3,o=(min-d)*Math.min(1,dt*9),ux=dx/d,us=ds/d;
   p.x-=ux*o*mq/(mp+mq);p.s-=us*o*mq/(mp+mq);q.x+=ux*o*mp/(mp+mq);q.s+=us*o*mp/(mp+mq);
   if((p==P||q==P)&&!P.bumpT){P.bumpT=.7;SFX.bump();if((p==P?q:p).size>=P.size){SFX.vox('o',{p:.6});shake=.12}}
   for(const[c,o2]of[[p,q],[q,p]])if(!c.air&&c.on){const ex=c.x-c.on.x,es=c.s-c.on.s,e=Math.hypot(ex,es);if(e<=c.on.r*.85)continue;
     if(o2.size>c.size*1.2){if(e>c.on.r*1.1){c.on=null;if(c.swim>0)c.y=0;else die(c)}}else{c.x=c.on.x+ex/e*c.on.r*.85;c.s=c.on.s+es/e*c.on.r*.85}}}}
 P.bumpT=Math.max(0,(P.bumpT||0)-dt);
 // geride kaldı
 if(!P.dead&&depth(P.x,P.s)<DIE)die(P);
 else if(!P.dead&&depth(P.x,P.s)<DIE+1.1&&sayT<0)say('Hurry! Move forward',.6);
 // adalar
 for(const i of isles){if(!i.t)continue;i.t+=dt;if(i.kind=='crack'&&i.t>2.4||i.kind=='melt'&&i.t>3.2){i.down=Math.min(1,i.down+dt*2.2);if(i.down>.5)for(const p of[P,...bots])if(p.on==i){p.on=null;if(p.swim>0)p.y=0;else die(p)}}
  if(i.down>=1&&i.t>9){i.down=0;i.t=0}}
 // dünya geçişi
 waterfall(dt);
 if(!tut&&world==1&&!P.dead&&!P.air&&worldT>=WORLDS[1].dur){finish();return}
 // seyrek geçen kuş ve altın yumurta
 gold(dt);if(tut){tutUpdate();sayT=Math.min(sayT,0);$('say').textContent=''}
 for(const f of fx){f.l-=dt*1.4;f.x+=f.vx*dt;f.s+=f.vs*dt;f.vy-=9*dt;f.y=Math.max(0,f.y+f.vy*dt)}fx=fx.filter(f=>f.l>0);
 // yazılar
 sayT-=dt;if(sayT<0)$('say').textContent='';shake=Math.max(0,shake-dt);
 if(got>0||!tut)$('coins').textContent=got;$('wname').textContent=w.name+(falls?` · ${falls} splash${falls>1?'es':''}`:'');
 $('bar').firstChild.style.width=clamp(worldT/w.dur,0,1)*100+'%';
 if(fbT>0){fbT-=dt;if(fbT<=0)$('fcard').hidden=true}
 const pw=[['apple',P.fast],['straw',P.swim],['mango',P.big]].filter(a=>a[1]>0).map(([f,t])=>`<span style="background:${FINFO[f].col}">${FINFO[f].icon} ${FINFO[f].name} ${Math.ceil(t)}s<i style="width:${100*t/FINFO[f].t}%"></i></span>`).join('');$('pow').hidden=!pw||!!tut;if($('pow').innerHTML!=pw)$('pow').innerHTML=pw}
// ================= öğretici: adalar kaymaz, her adımda bir hareket denenir
const KEYS=matchMedia('(pointer:fine)').matches;
const TUT=[
 {t:KEYS?'Walk with the arrow keys or WASD':'Drag the joystick to walk'},
 {t:'Now stand in the middle of your island',at:0},
 {t:KEYS?'Hold ↑ and press SPACE to jump':'Push toward the glowing island and press JUMP',to:1},
 {t:'Now point at the side island and jump. The world turns with you!',to:2},
 {t:'Jump through the apple! In the air: pull back = shorter, release + push forward = farther',to:3},
 {t:'A golden egg! Jump to its island and grab the coins',to:4},
 {t:'Jump through fruit in the air. 🍏 run faster · 🍓 swim in lava · 🥭 grow big and push. Islands drift back, so keep moving!',go:true}];
function tutShow(){const q=TUT[tut.step];$('tutt').textContent=q.t;$('tutn').textContent=q.go?'':`${tut.step+1} / ${TUT.length-1}`;$('tutgo').hidden=!q.go;$('tutskip').hidden=!!q.go;
 $('joy').classList.toggle('pulse',tut.step<2);$('jmp').classList.toggle('pulse',q.to==1);if(q.to==4&&!egg&&!coins.length)egg={i:isles[4],t:0};}
function tutStep(n){if(n<=tut.step)return;tut.step=n;SFX.goal();tutShow()}
function startTut(){start();fixed=true;bots=[];birdT=1e9;
 const mk=(x,s,img,r=1.38)=>({x,s,r,img,kind:'',ph:x+s,t:0,down:0,fruit:null,deco:null,side:1});
 const a=JUMP*Math.sin(Math.PI/3),b=JUMP*Math.cos(Math.PI/3);
 isles=[mk(0,0,'donut'),mk(0,JUMP,'donut2'),mk(a,JUMP+b,'mint'),mk(a,JUMP*2+b,'macaron'),mk(a,JUMP*3+b,'donut')];
 Object.assign(P,{x:0,s:0,on:isles[0]});cam.a=yawT=0;place(0,0,PZ,0);
 isles[2].fly={f:'apple',x:a,s:JUMP*1.5+b,taken:0};
 tut={step:0,moved:0,x:0,s:0};$('tut').hidden=false;$('top').hidden=true;$('say').textContent='';tutShow()}
function endTut(){tut=null;$('tut').hidden=true;$('top').hidden=false;$('joy').classList.remove('pulse');$('jmp').classList.remove('pulse')}
function tutUpdate(){if(P.dead||P.air||!P.on)return;const i=isles.indexOf(P.on);
 if(tut.step==0){tut.moved+=Math.hypot(P.x-tut.x,P.s-tut.s);if(tut.moved>.7)tutStep(1)}tut.x=P.x;tut.s=P.s;
 if(tut.step==1&&i==0&&Math.hypot(P.x-P.on.x,P.s-P.on.s)<.3)tutStep(2);
 if(i>0&&i<4)tutStep(i+2);
 if(i==4){if(tut.step<5)tutStep(5);else if(!egg&&!coins.length)tutStep(6)}}
function tutRespawn(){const q=isles[clamp((TUT[tut.step].to||1)-1,0,4)];Object.assign(P,{x:q.x,s:q.s,y:surf,fx:0,fs:1,vx:0,vs:0,air:false,on:q,dead:0,size:1});const h=tut.step>=4?Math.PI/3*(tut.step==4?1:0):0;cam.a=yawT=Math.min(h,MAXYAW);place(P.x,P.s,PZ,0)}
// hedef adada parlayan halka ve zıplayan ok
function drawGuide(){const q=TUT[tut.step];let i=q.to!=null?isles[q.to]:q.at!=null?isles[q.at]:null;if(!i||P.on==i&&q.to!=null)return;
 const[X,Y,k]=proj(i.x,i.s,topY(i)),u=.5+.5*Math.sin(T*6),rx=(q.at!=null?.34:i.r*1.05)*k*(1+u*.08),ry=rx*clamp((CAMH-surf)/depth(i.x,i.s),.24,.72);
 g.strokeStyle=`rgba(255,255,255,${.65+.35*u})`;g.lineWidth=Math.max(3,.09*k);ell(X,Y,rx,ry);g.stroke();
 if(q.to!=null){const y=Y-(1.9+u*.3)*k;g.fillStyle='#ffe95c';g.strokeStyle='#7a2f86';g.lineWidth=3;g.lineJoin='round';g.beginPath();g.moveTo(X,y+.55*k);g.lineTo(X-.42*k,y);g.lineTo(X-.16*k,y);g.lineTo(X-.16*k,y-.45*k);g.lineTo(X+.16*k,y-.45*k);g.lineTo(X+.16*k,y);g.lineTo(X+.42*k,y);g.closePath();g.fill();g.stroke()}}
$('tutskip').onclick=$('tutgo').onclick=()=>{SFX.start();ls('squizy_lava_tut',1);endTut();start()};
const FINFO={apple:{tag:'SPEED',col:'#3f9b23',icon:'🍏',name:'Super speed',text:'Run faster to reach the middle in time',t:8},
 straw:{tag:'SWIM',col:'#e0245e',icon:'🍓',name:'Lava swim',text:"Fall in? You won't burn. Swim to an island!",t:7},
 mango:{tag:'BIG',col:'#e07b00',icon:'🥭',name:'Giant power',text:'Bump other players off the islands',t:9}};
function drawFruit(i){const q=i.fly,bob=Math.sin(T*3+i.ph)*.1,[X,Y,k,z]=proj(q.x,q.s,topY(i)-surf+FRY+bob),[SX,SY,sk]=proj(q.x,q.s,surf+dropAt(q.x,q.s)),A=FRUIT[q.f],F_=FINFO[q.f],h=.66*k,w=h*A[2]/A[3];
 g.fillStyle='rgba(40,10,30,.25)';ell(SX,SY,.26*sk,.09*sk);g.fill();if(IM.atlas)g.drawImage(IM.atlas,...A,X-w/2,Y-h/2,w,h);
 if(z<20){const fs=clamp(k*.17,10,18),ty=Y+h/2+fs*.95;g.font=`800 ${fs}px B,sans-serif`;g.textAlign='center';g.textBaseline='middle';const tw=g.measureText(F_.tag).width+fs*1.1;
  g.fillStyle=F_.col;g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.roundRect?g.roundRect(X-tw/2,ty-fs*.72,tw,fs*1.44,fs*.72):g.rect(X-tw/2,ty-fs*.72,tw,fs*1.44);g.fill();g.stroke();g.fillStyle='#fff';g.fillText(F_.tag,X,ty+1);g.textBaseline='alphabetic'}}
let fbT=0;function fruitCard(f){const F_=FINFO[f],el=$('fcard');el.style.borderColor=F_.col;$('fci').textContent=F_.icon;$('fcn').textContent=F_.name;$('fcn').style.color=F_.col;$('fct').textContent=F_.text;el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');fbT=3}
function coinSound(){SFX.coin()}
// ---- şelale: süre dolunca ileride kenar belirir, yaklaşır, altından geçince yeni dünya
function waterfall(dt){if(tut||P.dead)return;worldT+=dt;
 if(world==0&&!fall&&worldT>=WORLDS[0].dur){fall={d:LIP0,passed:false,lift:0};for(const[k,i]of cache)if(depth(i.x,i.s)>LIP0)cache.delete(k);window_(cam.x,cam.s,true);extra=extra.filter(q=>depth(q.x,q.s)<=LIP0);SFX.wash();say('Waterfall ahead! Stay on an island',3)}
 if(!fall)return;fall.d-=LIPV*dt;
 if(Math.random()<dt*6)SFX.wash();
 if(!fall.passed&&fall.d<=depth(P.x,P.s)){fall.passed=true;world=1;worldT=0;shake=.55;SFX.win();SFX.splash();SFX.vox('y',{at:.3,gp:0});say('Caramel world! Watch out: moving islands',3);
  cp=P.on||isles.reduce((a,b)=>Math.hypot(b.x-P.x,b.s-P.s)<Math.hypot(a.x-P.x,a.s-P.s)?b:a);for(const q of[P,...bots])if(!q.dead)splash(q.x,q.s,WORLDS[1].puddle[2],12)}
 // oyuncu aşağı indikten sonra kamera da peşinden iner
 if(fall.passed&&fall.d<depth(P.x,P.s)-.9)fall.lift=Math.min(DROP,fall.lift+dt*1.3);
 if(fall.d<-2)fall=null}
// kenarın köpüğü ve yükselen buğu
function drawLip(){const d=fall.d;if(d<2.2)return;const y=HOR+(CAMH-surf-fall.lift)*F/d;
 const gr=g.createLinearGradient(0,y-F/d*.5,0,y+F/d*.35);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.6,'rgba(255,246,225,.9)');gr.addColorStop(1,'rgba(255,220,160,0)');
 g.fillStyle=gr;g.fillRect(0,y-F/d*.5,W,F/d*.85);g.fillStyle='#fff';
 for(let k=0;k<70;k++){const x=((k*137.5+Math.sin(k*7)*40)%(W+60))-30,u=(T*(.5+(k%5)*.13)+k*.37)%1,r=(.05+(k%4)*.025)*F/d*(1-u*.5);g.globalAlpha=(1-u)*.8;ell(x+Math.sin(T*3+k)*6,y-u*F/d*.9,r,r);g.fill()}
 g.globalAlpha=1}
function gold(dt){if(shell&&(shell.t+=dt)>1.6)shell=null;
 if(!bird&&!egg){birdT-=dt;if(birdT<0){
   // yumurta mutlaka ilerideki sağlam bir adaya düşer
   const pd=depth(P.x,P.s),pl=lat(P.x,P.s),q=isles.filter(i=>{const d=depth(i.x,i.s)-pd;return!i.down&&i.kind!='crack'&&i.kind!='melt'&&d>4.5&&d<11&&Math.abs(lat(i.x,i.s)-pl)<3.6&&true}).sort((a,b)=>depth(a.x,a.s)-depth(b.x,b.s));
   if(!q.length)birdT=1;else{const t=q[0],dir=Math.random()<.5?1:-1;bird={t,dir,u:-dir*6,y:3.3,img:Math.floor(rnd(0,3)),v:6,dropped:false};SFX.screech()}}}
 if(bird){bird.u+=bird.v*bird.dir*dt;if(!bird.dropped&&bird.u*bird.dir>=0){bird.dropped=true;egg={i:bird.t,t:0};SFX.chirp()}
  if(Math.abs(bird.u)>11){bird=null}}
 if(egg){egg.t+=dt;const i=egg.i;if(i.down>0){egg=null;birdT=4}
  else{if(egg.t>=.6&&!egg.hit){egg.hit=1;SFX.tock()}
   if(egg.t>=1.5||egg.t>=.6&&P.on==i){const y=topY(i);for(let k=0;k<16;k++)fx.push({x:i.x,s:i.s,y:y+.3,vx:rnd(-1.4,1.4),vs:rnd(-.6,.6),vy:rnd(1.5,3.5),l:.9,col:k%2?'#ffd23f':'#fff3a0',r:rnd(.04,.09)});
     // 1 coin ortada, 5 coin çevresinde
     coins.push({i,dx:0,ds:0,t:0});for(let k=0;k<5;k++){const a=k*1.2566;coins.push({i,dx:Math.cos(a)*i.r*.55,ds:Math.sin(a)*i.r*.55,t:0})}
     SFX.pop(true);shell={i,t:0};egg=null;birdT=rnd(11,17)}}}
 // yumurtanın adasında duran oyuncuya coinler sırayla uçar
 let next=false;
 for(const c of coins){c.t+=dt;
  if(c.fly>=0){c.fly+=dt*4;if(c.fly>=1){c.got=1;got++;coinSound();ls('squizy_lava_coins',(ls('squizy_lava_coins')||0)+1)}}
  else if(!next&&!P.dead&&c.t>.35&&P.on==c.i){next=true;if(T-lastFly>.09){c.fly=0;lastFly=T}}}
 coins=coins.filter(c=>!c.got&&!c.i.down&&depth(c.i.x,c.i.s)>2)}
const COIN=[1724,1336,186,190];
function drawCoin(c){if(!IM.atlas)return;const i=c.i,u=Math.min(1,c.t/.35),y=topY(i)+.28+Math.sin(u*Math.PI)*.7+Math.sin(T*4+c.dx*3)*.04;
 const f=c.fly>0?c.fly:0,[X,Y,k]=proj(lerp(i.x+c.dx*u,P.x,f),lerp(i.s+c.ds*u,P.s,f),lerp(y,P.y+.7,f)),w=.42*k,sq=.35+.65*Math.abs(Math.cos(T*3+c.ds*4));g.drawImage(IM.atlas,...COIN,X-w*sq/2,Y-w/2,w*sq,w)}
const eggFrame=(f,x,y,h)=>{const w=h*200/220;g.drawImage(GEGG,f*200,0,200,220,x-w/2,y-h*.9,w,h)};
function glow(x,y,r,a){const hl=g.createRadialGradient(x,y,0,x,y,r);hl.addColorStop(0,`rgba(255,240,140,${a})`);hl.addColorStop(1,'rgba(255,240,140,0)');g.fillStyle=hl;ell(x,y,r,r);g.fill()}
function drawEgg(){const i=egg.i,fall=Math.min(1,egg.t/.6),y=topY(i)+3.2*(1-fall*fall),[X,Y,k]=proj(i.x,i.s,y),h=1.3*k;
 const wob=egg.t>.6?Math.sin(egg.t*28)*.24*Math.min(1,(egg.t-.5)):0;g.save();g.translate(X,Y);g.rotate(wob);
 glow(0,-h*.4,h*.95,.7);eggFrame(egg.t>1.2?2:egg.t>.9?1:0,0,0,h);g.restore()}
// kırılan kabuk: alt yarı adada kalır, kapak havaya fırlar
function drawShell(){const i=shell.i,u=shell.t,[X,Y,k]=proj(i.x,i.s,topY(i)),h=1.3*k;if(depth(i.x,i.s)<2.5)return;
 g.save();g.globalAlpha=clamp((1.6-u)*2,0,1);glow(X,Y-h*.45,h*.8*(1+u),Math.max(0,.8-u));eggFrame(3,X,Y,h);
 g.translate(X+u*k*.9,Y-h*.45-(u*4-u*u*5)*k*.6);g.rotate(u*3.5);eggFrame(4,0,h*.45,h);g.restore()}
function step(p,dt,me){
 if(p.dead){p.dead-=dt;if(p.dead<=0){if(me){if(tut){tutRespawn()}else{worldT=0;fall=null;respawn(p);camReset()}for(const i of isles){i.t=0;i.down=0;if(i.fly)i.fly.taken=0}coins=[];egg=null;shell=null;bird=null;birdT=4}else{const q=isles.filter(i=>{const d=depth(i.x,i.s);return!i.down&&d>5&&d<11&&Math.abs(lat(i.x,i.s))<5});const i=q[Math.floor(rnd(0,q.length))];if(i){Object.assign(p,mkP(p.n,i.x,i.s,p.look),{name:p.name,on:i})}else p.dead=.5}}return}
 p.fast=Math.max(0,p.fast-dt);p.big=Math.max(0,p.big-dt);p.size=lerp(p.size,p.big>0?1.55:1,Math.min(1,dt*6));
 const hadSwim=p.swim>0;p.swim=Math.max(0,p.swim-dt);
 p.ph+=dt*(p.air?0:1.7);
 if(p.air){p.at+=dt;const u=Math.min(1,p.at/p.dur);
  let ground=surf;const t=p.target;ground=surf+dropAt(p.x,p.s);
  if(t&&t.down<.3){const left=Math.max(dt,p.dur-p.at+dt);p.vx=(t.x-p.x)/left;p.vs=(t.s-p.s)/left;ground=topY(t)}
  else if(me){const m=Math.hypot(input.x,input.s);
   // çubuk bırakılınca ya da yönü değişince hızlandırma ve sağ-sol açılır; geri çekmek hep fren
   if(m<.25||Math.hypot(input.sx-p.ix,input.sy-p.iy)>.6)p.armed=true;
   if(m>.25){const base=p.base,f=input.sx*p.su+input.sy*p.sv,l=-input.sx*p.sv+input.sy*p.su;
    let al=p.vx*p.ux+p.vs*p.us,la=-p.vx*p.us+p.vs*p.ux;
    if(f<0||p.armed)al=clamp(al+f*9*dt,base*.35,base*1.45);
    if(p.armed)la=clamp(la+l*9*dt,-3,3);
    p.vx=al*p.ux-la*p.us;p.vs=al*p.us+la*p.ux;turnTo(p.vx,p.vs)}}
  p.x+=p.vx*dt;p.s+=p.vs*dt;p.y=lerp(p.y0,ground,u)+Math.sin(u*Math.PI)*p.h;if(u>=1)land(p)}
 else{
  if(me){const m=Math.hypot(input.x,input.s);
   if(m>.25){p.fx=input.x/m;p.fs=input.s/m;p.idle=0;
    const v=2.5*(p.fast>0?1.5:1)*Math.min(1,m);p.x+=p.fx*v*dt;p.s+=p.fs*v*dt;p.ph+=dt*1.2;
    if(p.on){const i=p.on,d=Math.hypot(p.x-i.x,p.s-i.s),mx=i.r*.9;if(d>mx){p.x=i.x+(p.x-i.x)/d*mx;p.s=i.s+(p.s-i.s)/d*mx}}}
   else if((p.idle=(p.idle||0)+dt)>.18){p.fx=Math.sin(cam.a);p.fs=Math.cos(cam.a)}}
  if(p.on){const i=p.on,dx=p.x-i.x,ds=p.s-i.s,d=Math.hypot(dx,ds);
   if(!me){const mx=i.r*.8;if(d>mx){p.x=i.x+dx/d*mx;p.s=i.s+ds/d*mx}p.y=topY(i)}
   else{p.y=topY(i);
}}
  else{p.y=0;const i=isleAt(p.x,p.s,1);if(i){p.on=i;if(me)i.t=Math.max(i.t,.001);if(me){SFX.land();puff(p)}}else if(p.swim<=0)die(p);else if(Math.random()<dt*6)splash(p.x,p.s,WORLDS[world].puddle[2],1)}
  if(!me&&!p.dead){p.hop-=dt;if(p.hop<0){p.hop=rnd(.35,1.3)+(p.s>P.s+5?1.6:0);const q=isles.filter(i=>i!=p.on&&!i.down&&i.s>p.s+1&&i.s<p.s+6&&Math.abs(i.x-p.x)<4.4);const i=q[Math.floor(rnd(0,q.length))];if(i){const miss=Math.random()<.035?1.5:0;jump(p,miss?null:i)}}
   if(depth(p.x,p.s)<DIE+.2)die(p)}}

 if(me&&p.air&&!p.dead)for(const i of isles)if(i.arc)for(const c of i.arc)if(!c.got&&Math.hypot(p.x-c.x,p.s-c.s)<.6&&Math.abs(c.y+dropAt(c.x,c.s)-p.y-.7)<.85){c.got=1;addCoins(1);coinSound();pop(c.x,c.s,c.y+.3,'+1','#c77700')}
 // havadaki meyveyi yalnızca zıplarken yakalarsın
 if(me&&p.air&&!p.dead)for(const i of isles){const q=i.fly;if(!q||q.taken||Math.hypot(p.x-q.x,p.s-q.s)>.75)continue;const h=topY(i)-surf+FRY-p.y;if(h>-.5&&h<1.7){q.taken=1;eat(p,q.f);for(let k=0;k<12;k++)fx.push({x:q.x,s:q.s,y:FRY,vx:rnd(-1.5,1.5),vs:rnd(-.5,.5),vy:rnd(.5,3),l:.8,col:k%2?'#fff':'#ffd23f',r:rnd(.04,.08)})}}}
function finish(){show('end');const n=LOOK.name;$('etl').textContent=n?`You did it, ${n}!`:'You did it!';$('etx').textContent=`2 worlds · ${Math.floor(playT/60)}:${String(Math.floor(playT%60)).padStart(2,'0')} · ${falls} splash${falls==1?'':'es'} · ${got} coins`;SFX.win();SFX.vox('y',{at:.3,gp:0});loadChar(CN[LOOK.c])}

// ================= çizim
function ell(x,y,rx,ry){g.beginPath();g.ellipse(x,y,rx,Math.max(.5,ry),0,0,7)}
const atl=(a,x,y,w)=>{if(IM.atlas)g.drawImage(IM.atlas,...a,x-w/2,y-w*a[3]/a[2],w,w*a[3]/a[2])};
const circ=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
// kendi ürettiğimiz 3D adalar: görselde üst yüzün merkezi (190,100), birim yarıçap 160px
const IMG3={waffle:'i_waffle',bar:'i_choco',melon:'i_melon',pancake:'i_pancake',lolly:'i_lolly'};
function draw3d(i,X,Y,rx,ry,sq){const n=i.img=='lolly'&&Math.floor(i.ph)%2?'i_lolly2':IMG3[i.img],im=IM[n];if(!im)return;
 const s=rx*.98/160*(1+sq),sy=rx*.98/160*(1-sq)*clamp(ry/rx/.47,.8,1.25);g.save();g.translate(X,Y);if(i.kind=='spin')g.rotate(Math.sin(T*1.3+i.ph)*.06);g.drawImage(im,-190*s,-100*sy,380*s,280*sy);g.restore()}
function drawIsle(i){const w=WORLDS[i.w??world];const shk=i.kind=='crack'&&i.t>1.3&&!i.down?Math.sin(T*50)*.03:0;
 const[X,Y,k]=proj(i.x+shk,i.s,topY(i)),rx=i.r*k,ry=rx*clamp((CAMH-surf)/depth(i.x,i.s),.24,.72),th=.26*k;const al=(1-i.down)*(i.rise??1);if(al<=0)return;g.globalAlpha=al;
 const[,Y0]=proj(i.x,i.s,wave(i.x,i.s));g.translate(X,Y);g.rotate(-tilt(i.x,i.s)*.45);g.translate(-X,-Y);g.fillStyle='rgba(60,20,10,.28)';ell(X,Y0+ry*.25,rx*1.18,ry*1.15);g.fill();
 g.fillStyle=w.puddle[0];ell(X,Y+th,rx,ry);g.fill();g.fillRect(X-rx,Y,rx*2,th);
 {const gr=g.createLinearGradient(X,Y-ry,X,Y+ry);gr.addColorStop(0,w.puddle[1]);gr.addColorStop(1,w.puddle[0]);g.fillStyle=gr;ell(X,Y,rx,ry);g.fill();
  g.strokeStyle=w.puddle[2];g.lineWidth=Math.max(1,.05*k);g.beginPath();g.ellipse(X,Y,rx*.88,ry*.84,0,.25,2.6);g.stroke()}
 // adanın arkasında süs: lolipop, ayıcık, dondurma
 if(i.deco){const a=i.deco,hh=(a[3]>390?1.35:a[2]>200?1.3:.8)*k;atl(a,X+i.side*rx*.62,Y-ry*.45,hh*a[2]/a[3])}
 const sq=i.kind=='wobble'&&i.t&&i.t<.8?Math.sin(i.t*22)*.1*(1-i.t/.8):i.kind=='bounce'&&i.t&&i.t<.4?-.18*Math.sin(i.t/.4*Math.PI):0;
 if(i.img=='cubes'){for(let q=0;q<5;q++){const a=q*1.257+i.ph,ex=X+Math.cos(a)*rx*.5,ey=Y+Math.sin(a)*ry*.5+ry*.3;atl(CUBE[q%4],ex,ey,rx*.72*(1+sq))}}
 else if(ATL[i.img]){const a=ATL[i.img];atl(a,X,Y+ry*(i.img=='mcloud'?.95:.82),rx*1.95*(1+sq))}
 else if(IMG3[i.img])draw3d(i,X,Y,rx,ry,sq);
 else{const im=IM[i.img];if(im){const wd=rx*1.82*(1+sq),hh=rx*1.82*im.height/im.width*(1-sq),cap=Math.min(1,rx*1.2/hh);const W2=wd*cap,H2=hh*cap;g.save();g.translate(X,Y+ry*.45);if(i.kind=='spin')g.rotate(Math.sin(T*1.3+i.ph)*.06);g.drawImage(im,-W2/2,-H2,W2,H2);g.restore()}}
 g.globalAlpha=1}
function drawChar(p){const n=p.n,hgtW=(n=='boy'?1.5:n=='man'?1.5:1.42)*p.size;
 if(p.dead)return;const inLava=!p.air&&!p.on;const[X,Y,k]=proj(p.x,p.s,p.y);
 // iniş yeri göstergesi
 const gi=isleAt(p.x,p.s),gy=gi?topY(gi):wave(p.x,p.s)+dropAt(p.x,p.s);const[SX,SY,sk]=proj(p.x,p.s,gy);g.fillStyle='rgba(40,10,30,.35)';ell(SX,SY,.3*sk*p.size,.11*sk*p.size);g.fill();

 if(p==P){const on=[['apple',p.fast],['straw',p.swim],['mango',p.big]].filter(a=>a[1]>0);on.forEach(([f,t],n_)=>{g.strokeStyle=FINFO[f].col;g.lineWidth=Math.max(3,.07*sk);const R_=(.48+n_*.16)*sk*p.size;g.beginPath();g.ellipse(SX,SY,R_,R_*.36,0,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t/FINFO[f].t));g.stroke()})}
 const h=hgtW*k;g.save();if(inLava){g.beginPath();g.rect(0,0,W,Y+2);g.clip()}
 const Yd=inLava?Y+h*.48+Math.sin(T*9)*h*.03:Y;
 const lean=p.air?clamp(rel(p.vx,p.vs)[0]*.055,-.3,.3):p.on?-tilt(p.on.x,p.on.s)*.45+(p==P?(input.sx||0)*.14:0):0;g.translate(X,Yd);g.rotate(lean);g.translate(-X,-Yd);
 const[rx,rs]=rel(p.fx,p.fs),turned=p==P&&rs<.55;
 const walking=turned&&!p.air&&Math.hypot(input.x,input.s)>.25&&!inLava&&sheet(n,'_w',p.look);
 if(walking){const M=FW[n],a=Math.abs(Math.atan2(rx,-rs)),row=a<.38?2:a<.98?1:0,f=row*12+Math.floor((p.ph*1.35%1)*12),K=h*1.04/M.sh;
  g.translate(X,Yd);if(rx<0)g.scale(-1,1);g.drawImage(walking,(f%12)*M.cw+1,Math.floor(f/12)*M.ch+1,M.cw-2,M.ch-2,-M.cw*K/2,-(M.ch-M.base)*K,M.cw*K,M.ch*K)}
 else if(turned){const im=sheet(n,'_t',p.look),M=FT[n];if(im){const a=Math.abs(Math.atan2(rx,-rs)),[f0,f1]=TURN[n],f=Math.round(lerp(f0,f1,clamp(a/(Math.PI/2),0,1))),K=h*1.04/M.sh;
   const moving=!p.air&&Math.hypot(input.x,input.s)>.25,st=moving?Math.abs(Math.sin(p.ph*9)):0,u=p.air?p.at/p.dur:0,sq=p.air?Math.sin(u*Math.PI)*.09:0;
   g.translate(X,Yd-st*h*.07);if(rx<-.15)g.scale(-1,1);g.rotate((moving?Math.sin(p.ph*9)*.07+.08:0)+(p.air?.2-u*.3:0));g.scale(1-sq,1+sq-st*.02);
   g.drawImage(im,(f%8)*M.cw+1,Math.floor(f/8)*M.ch+1,M.cw-2,M.ch-2,-M.cw*K/2,-(M.ch-M.base)*K,M.cw*K,M.ch*K)}}
 else if(p.air){const im=sheet(n,'_a',p.look),C=AC[n];if(im){const f=JF[Math.min(10,Math.floor(p.at/p.dur*11))],K=h/(C.ch*.86);g.drawImage(im,(f%8)*C.cw+1,Math.floor(f/8)*C.ch+1,C.cw-2,C.ch-2,X-C.cw*K/2,Yd-(C.ch-C.base)*K,C.cw*K,C.ch*K)}}
 else{const im=sheet(n,'',p.look),c=RUN[n];if(im){const still=p==P&&Math.hypot(input.x,input.s)<=.25&&!inLava||p!=P;const f=still?3:Math.floor((p.ph%1)*19),wd=h*c[0]/c[1];g.drawImage(im,(f%10)*c[0]+1,Math.floor(f/10)*c[1]+1,c[0]-2,c[1]-2,X-wd/2,Yd-h*.99,wd,h)}}
 g.restore();
 if(p.swim>0&&inLava){const ry_=Y,a_=.3*k*p.size;for(let q=0;q<8;q++){g.strokeStyle=q%2?'#fff':'#ff3f7f';g.lineWidth=.13*k*p.size;g.beginPath();g.ellipse(X,ry_,a_,a_*.34,0,q*Math.PI/8,(q+1)*Math.PI/8);g.stroke()}}
 if(inLava){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;ell(X,Y,.42*k,.14*k);g.stroke()}
 const nm=p==P?(LOOK.name||'You'):p.name,fs=Math.max(10,Math.min(15,k*.14));g.font=`800 ${fs}px B,sans-serif`;g.textAlign='center';g.lineWidth=4;g.strokeStyle=p==P?'#d41f79':'#5a2f86';g.lineJoin='round';g.strokeText(nm,X,Yd-h-4);g.fillStyle='#fff';g.fillText(nm,X,Yd-h-4)}
// tarih öncesi kuş: iki eklemli kanatlar gerçekten çırpılır
// 3D'den render edilmiş kuş (12 kare kanat döngüsü, 4x3) ve altın yumurta (sağlam, çatlak1, çatlak2, alt kabuk, üst kapak)
const img3=src=>{const m=new Image();m.src=src;return m};
const PTERO=[0,1,2].map(k=>img3(`a/ptero${k}.webp`)),GEGG=img3('a/goldegg.webp');
function drawBird(b){const bx=b.t.x+b.u*Math.cos(cam.a),bs=b.t.s-b.u*Math.sin(cam.a),z=depth(bx,bs);if(z<3)return;const X=W/2+lat(bx,bs)*F/z,Y=Math.max(60,HOR+(CAMH-b.y)*F/z),im=PTERO[b.img];if(!im.complete||!im.naturalWidth)return;
 const f=Math.floor(T*16+b.img*4)%12,w=2.5*F/z,h=w*232/256;g.save();g.translate(X,Y);g.scale(b.dir,1);g.drawImage(im,(f%4)*256,Math.floor(f/4)*232,256,232,-w/2,-h*.54,w,h);g.restore()}
function draw(){lava();g.clearRect(0,0,W,H);g.save();if(shake>0)g.translate(rnd(-6,6)*shake*2,rnd(-6,6)*shake*2);
 drawJets();
 const list=[];for(const i of isles){const z=depth(i.x,i.s);if(z>2&&z<46&&Math.abs(lat(i.x,i.s))<z*W/F/2+2)list.push([z+.01,0,i])}
 if(mode=='play'){for(const p of[P,...bots]){const z=depth(p.x,p.s);if(z>2&&z<40)list.push([p.on?Math.min(z,depth(p.on.x,p.on.s))-.05:z-.4,1,p])}}
 // bayrak
 if(fall)list.push([fall.d,2,null]);
 for(const i of isles)if(i.fly&&!i.fly.taken){const z=depth(i.fly.x,i.fly.s);if(z>3.8&&z<34&&Math.abs(lat(i.fly.x,i.fly.s))<z*W/F/2+1)list.push([z-.2,3,i])}
 for(const i of isles)if(i.arc)for(const c of i.arc){if(c.got)continue;const z=depth(c.x,c.s);if(z>3.8&&z<30&&Math.abs(lat(c.x,c.s))<z*W/F/2+1)list.push([z-.15,4,c])}
 list.sort((a,b)=>b[0]-a[0]);
 for(const[z,t,o]of list){if(t==0){g.save();drawIsle(o);g.restore();if(o.kind=='rocket'&&mode=='play')rocketMark(o)}else if(t==1)drawChar(o);else if(t==3)drawFruit(o);else if(t==4)drawArcCoin(o);else drawLip()}
 if(mode=='play'&&tut)drawGuide();
 if(mode=='play'){if(egg&&depth(egg.i.x,egg.i.s)>2.5)drawEgg();if(shell)drawShell();for(const c of coins)drawCoin(c);if(bird)drawBird(bird);
  for(const f of fx){const[X,Y,k,z]=proj(f.x,f.s,f.y);if(z<2)continue;g.globalAlpha=Math.min(1,f.l);g.fillStyle=f.col;ell(X,Y,f.r*k,f.r*k);g.fill()}g.globalAlpha=1;drawPops()}
 g.restore()}
// menü ve bitiş ekranındaki karakter
function podium(id,suf,frames,speed){const c=$(id),w=c.clientWidth,h=c.clientHeight;if(!w||h<60)return;if(c.width!=Math.round(w*DPR)||c.height!=Math.round(h*DPR)){c.width=w*DPR;c.height=h*DPR}const q=c.getContext('2d');q.setTransform(DPR,0,0,DPR,0,0);q.clearRect(0,0,w,h);const x=w/2,y=h*.86,R=Math.min(w*.28,h*.34);
 q.fillStyle='#fff';q.beginPath();q.ellipse(x,y,R,R*.27,0,0,7);q.fill();q.fillStyle='#ff8cc8';q.beginPath();q.ellipse(x,y-4,R*.9,R*.22,0,0,7);q.fill();frontFrame(q,CN[LOOK.c],suf,Math.floor(T*speed)%(suf=='_t'&&TURN[CN[LOOK.c]][1]<22?17:frames),x,y-4,h*.78,lookOf())}

let last=performance.now();
function frame(now){if(window.__freeze){requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);draw();if(mode=='pick')podium('pod','_t',24,7);if(mode=='end')podium('epod','_e',8,9);requestAnimationFrame(frame)}
['donut','donut2','marsh','marsh2','bean','bean2','cookie','mint','macaron','atlas','i_waffle','i_choco','i_melon','i_pancake','i_lolly','i_lolly2'].forEach(n=>pic(n).catch(()=>{}));

build();cam.s=-7;window_(0,-7,true);loadChar(CN[LOOK.c]);ME.n=CN[LOOK.c];
// test kancası
window.__scr=(x,s)=>proj(x,s,.3);window.__g={get fall(){return fall},set worldT(v){worldT=v},get worldT(){return worldT},get P(){return P},get isles(){return isles},get cam(){return cam},get world(){return world},get falls(){return falls},get mode(){return mode},jump:()=>jump(P),input,move:(x,s)=>{jv={x,s}},step:(n,dt=1/60)=>{for(let k=0;k<n;k++)update(dt);draw()},tick:()=>update(1/60)};
requestAnimationFrame(frame);

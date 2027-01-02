// Squizy Lava Jump: giriş, karakter, mağaza (yalnızca görünüm), günlük hediye ve görevler. Diğer Squizy oyunlarının düzeni.
window.UI=(()=>{
const CN=['boy','man','girl','c4','c5','c6'],PARTS=['h','t','b','s'],
 OC={boy:["#17c3a6","#e8323f","#31549f","#e8323f"],man:["#261c1b","#ff9a1f","#2c3f78","#12848f"],girl:["#a3262f","#8a4fe0","#f4efe8","#8a4fe0"],c4:["#36201a","#d6664c","#367875","#d16a45"],c5:["#242221","#c5bf47","#28293c","#c39b34"],c6:["#b4592a","#30895f","#979092","#2f784b"]},
 LUM={boy:[.543,.425,.315,.424],man:[.131,.649,.254,.359],girl:[.306,.445,.938,.449],c4:[.135,.504,.388,.514],c5:[.122,.675,.157,.641],c6:[.439,.396,.561,.42]},
 PAL={h:['#3a2620','#15151c','#d9a441','#c9582a','#e85fb0','#7a4fe0','#2f8fe8','#e9e4f4'],t:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#7a4fe0','#f6f2fb','#2b2b38'],b:['#2b2f45','#2f5fb8','#8a5a3a','#25a07a','#e0559a','#f0344f','#f0ebe2','#ffd23f'],s:['#f0344f','#ff8f1f','#ffd23f','#25b85a','#1f9be8','#e85fb0','#2b2f45','#f6f2fb']};
const FT={boy:{cw:220,ch:462,sh:431.1,base:9.5},man:{cw:220,ch:475,sh:444.7,base:9.5},girl:{cw:220,ch:471,sh:440.6,base:9.5},c4:{cw:292,ch:497,sh:469.6,base:12},c5:{cw:292,ch:492,sh:467.8,base:12},c6:{cw:292,ch:492,sh:466.1,base:12}};
const RUN={boy:[204,501],man:[204,570],girl:[204,549],c4:[204,390],c5:[204,474],c6:[204,464]};
const $=id=>document.getElementById(id);
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const save=ls('squizy_lava')||{};if(save.coins==null)save.coins=ls('squizy_lava_coins')|0;save.coins|=0;window.SQW?.wallet(save,'coins');save.own||={};save.eq||={};save.day||={d:0,gd:0,gn:0,t:{},cl:[]};
const store=()=>ls('squizy_lava',save);
let LOOK=ls('sl_look')||{c:0};if(!CN[LOOK.c])LOOK.c=0;
let ver=0,tab='h',screen='home',hooks={};
const who=()=>CN[LOOK.c];

// ---------- resimler ----------
const IM={},wait={};
const pic=(n,ext='webp')=>wait[n]||(wait[n]=new Promise(ok=>{const i=new Image();i.onload=()=>{IM[n]=i;ok(i)};i.onerror=()=>{delete wait[n];ok(null)};i.src=`a/${n}.${ext}`}));
const loadChar=n=>Promise.all([n,n+'_m',n+'_t',n+'_t_m'].map(x=>pic(x)));

// ---------- renk ve özel boyalar ----------
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const hsl=h=>[0,8,4].map(n=>{const k=(n+h/30)%12;return 255*(.58-.38*Math.max(-1,Math.min(k-3,9-k,1)))});
const FX={neon:(x,y,fy)=>fy<.55?[40,255,160]:[255,40,210],
 gold:(x,y)=>mix([236,166,20],[255,240,160],Math.max(0,Math.sin((x+y)*.085))**3),
 rainbow:(x,y)=>hsl((y*3.1+x*.6)%360),
 galaxy:(x,y)=>{const n=Math.sin(Math.floor(x/3)*127.1+Math.floor(y/3)*311.7)*43758.5;return n-Math.floor(n)>.965?[255,255,255]:mix([42,24,110],[150,50,190],.5+.5*Math.sin(x*.05+y*.037))}};
const dyed={};
// n karakter, suf '' koşu sayfası ya da '_t' dönüş sayfası; kare boyu özel boyanın deseni için
function dye(n,suf,look,out){const base=IM[n+suf];if(!base)return null;const L=look||{};if(!out&&!PARTS.some(k=>L[k]))return base;
 const key=n+suf+PARTS.map(k=>L[k]||'').join(',')+(out||'');if(dyed[key]!==undefined)return dyed[key]||base;const mk=IM[n+suf+'_m'];if(!mk)return base;
 const w=base.width,h=base.height,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;
 const ga=a.getContext('2d',{willReadFrequently:true}),gb=b.getContext('2d',{willReadFrequently:true});ga.drawImage(base,0,0);gb.drawImage(mk,0,0,w,h);
 let A,B;try{A=ga.getImageData(0,0,w,h);B=gb.getImageData(0,0,w,h).data}catch(e){dyed[key]=null;return base}
 const D=A.data,T=PARTS.map(k=>L[k]&&rgb(L[k])),md=LUM[n],fh=suf?FT[n].ch:RUN[n][1],F=out&&FX[out];
 for(let p=0;p<D.length;p+=4){if(!D[p+3])continue;const mr=B[p],mg=B[p+1],mb=B[p+2];if(mr+mb+mg<6)continue;const s=Math.min(mr,mb),l=(D[p]*.299+D[p+1]*.587+D[p+2]*.114)/255;let fc=null;
  for(let j=0;j<4;j++){let q=T[j];if(F&&j){const x=p/4%w,y=(p/4/w|0)%fh;q=fc||(fc=F(x,y,y/fh))}if(!q)continue;const z=(j==0?mr-s:j==1?mg:j==2?mb-s:s)/255;if(z<.01)continue;const r=Math.min(3,l/md[j]),dk=md[j]<.22,g=Math.min(1.3,dk?.55+.45*r:r),hi=Math.max(0,Math.min(1.2,r-1.3))*(dk?.22:.5);for(let e=0;e<3;e++){let v=q[e]*g;v+=(255-v)*hi;D[p+e]+=(v-D[p+e])*z}}}
 ga.putImageData(A,0,0);const keys=Object.keys(dyed);if(keys.length>14)delete dyed[keys[0]];return dyed[key]=a}
const lookOf=()=>{const o={};for(const k of PARTS)if(LOOK[k])o[k]=LOOK[k];return o};

// ---------- şapkalar (çizim) ----------
function star(g,x,y,r,col){g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,q=k%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}
function hat(g,k,x,y,w){ // x,y: başın tepesi, w: başın genişliği
 g.save();g.translate(x,y+w*.34);g.scale(w/100,w/100);g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#4a1d66';
 const grad=(a,b,y0,y1)=>{const q=g.createLinearGradient(-40,y0,40,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
 const ball=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()};
 const oval=(y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(0,y,rx,ry,0,0,7);g.fill();g.stroke()};
 if(k=='party'){g.fillStyle=grad('#ff8fcb','#e0246f',-80,0);g.beginPath();g.moveTo(-32,6);g.lineTo(0,-78);g.lineTo(32,6);g.quadraticCurveTo(0,18,-32,6);g.fill();g.stroke();for(const[a,b]of[[-10,-14],[12,-30],[-4,-48],[16,-4]]){g.fillStyle='#ffe14a';g.beginPath();g.arc(a,b,5,0,7);g.fill()}ball(0,-80,11,'#7be0ff')}
 if(k=='cowboy'){oval(2,66,17,grad('#c98a45','#8a5320',-10,10));g.fillStyle=grad('#d89a52','#9a6028',-55,0);g.beginPath();g.moveTo(-34,2);g.bezierCurveTo(-36,-52,-16,-56,0,-40);g.bezierCurveTo(16,-56,36,-52,34,2);g.quadraticCurveTo(0,12,-34,2);g.fill();g.stroke();g.fillStyle='#e23a5e';g.fillRect(-33,-14,66,11);star(g,0,-9,8,'#ffe14a')}
 if(k=='wizard'){oval(3,60,15,grad('#7a4fe0','#43209a',-10,10));g.fillStyle=grad('#8a5cf0','#3c1c92',-95,0);g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(-8,-52,6,-92);g.quadraticCurveTo(18,-96,40,-78);g.quadraticCurveTo(12,-72,16,-50);g.lineTo(34,0);g.quadraticCurveTo(0,12,-34,0);g.fill();g.stroke();star(g,-6,-24,11,'#ffe14a');star(g,10,-52,7,'#ffe14a');star(g,40,-78,11,'#ffe14a')}
 if(k=='crown'){g.fillStyle=grad('#fff09a','#f0a20a',-50,6);g.beginPath();g.moveTo(-40,8);g.lineTo(-46,-42);g.lineTo(-22,-18);g.lineTo(0,-54);g.lineTo(22,-18);g.lineTo(46,-42);g.lineTo(40,8);g.quadraticCurveTo(0,20,-40,8);g.fill();g.stroke();for(const[a,b,c]of[[-46,-44,'#ff5fa8'],[0,-57,'#7be0ff'],[46,-44,'#ff5fa8']])ball(a,b,8,c);ball(0,-4,9,'#e0246f')}
 g.restore()}
// karenin içinde başın tepesini bulur (kollar yanlarda olduğu için yalnızca orta şerit taranır)
const heads={};
function headOf(cv,key,h){if(heads[key])return heads[key];const g=cv.getContext('2d'),W=cv.width,x0=W/2-48|0,d=g.getImageData(x0,0,96,cv.height*.62|0).data,rows=d.length/384;
 let top=-1;for(let y=0;y<rows&&top<0;y++){let n=0;for(let x=0;x<96;x++)if(d[(y*96+x)*4+3]>120)n++;if(n>h*.055)top=y}if(top<0)return null;
 let sx=0,n=0;for(let y=top;y<Math.min(rows,top+h*.09);y++)for(let x=0;x<96;x++)if(d[(y*96+x)*4+3]>120){sx+=x;n++}
 return heads[key]={x:x0+sx/n,y:top,w:h*.21}}
// oyundaki karakter karesine şapka
// Squizy World'ün şapkası (world/hats.js): başın yerini bilir, altında kalan saçı siler; yüklenene kadar çizim şapka görünür
let kit=null,FH={};const hatKit=()=>{if(!kit&&window.SQW&&SQW.hatKit){kit={};SQW.hatKit().then(q=>{kit=q;ver++}).catch(()=>{});for(const k of['party','cowboy','wizard','crown']){const i=new Image();i.onload=()=>{FH[k]=i;ver++;if(screen!='home')paintShop()};i.src='/world/k/h2_'+k+'.webp'}}return kit&&kit.rect?kit:null};
function kitHat(g,K,k,n,s,i,x,y,q,a){const r=K.rect(n,s,i);if(!r)return;if(r.c)g.clearRect(x,y-2,r.w*q,r.c*q+2);const c=K.cell(k,a);g.drawImage(K.img,c[0],c[1],c[2],c[3],x+r.x*q,y+r.y*q,r.s*q,r.s*q)}
function hatOn(g,cv,key,h){const k=save.eq.hat;if(!k)return;const K=hatKit();if(K){const n=who(),i=+key.slice(n.length),r=K.rect(n,'run',i);if(r){const z=h/r.h;kitHat(g,K,k,n,'run',i,cv.width/2-r.w*z/2,cv.height-4-h,z,Math.PI)}return}const q=headOf(cv,key,h);if(q)hat(g,k,q.x,q.y,q.w)}
// önden / dönen kare (seçim ekranı, mağaza, bitiş)
const tmp=document.createElement('canvas');tmp.width=340;tmp.height=640;
function front(g,n,i,x,y,h,look,out,k){const M=FT[n],im=dye(n,'_t',look,out);if(!im)return;const t=tmp.getContext('2d',{willReadFrequently:true});
 t.clearRect(0,0,340,640);const dx=170-M.cw/2,dy=640-M.ch;t.drawImage(im,(i%8)*M.cw+1,Math.floor(i/8)*M.ch+1,M.cw-2,M.ch-2,dx,dy,M.cw,M.ch);
 if(k){const K=hatKit();if(K)kitHat(t,K,k,n,'t',i,dx,dy,1,K.yaw(n,i));else{const q=headOf(tmp,n+'_t'+i,M.sh);if(q)hat(t,k,q.x,q.y,q.w)}}
 const s=h/M.sh;g.drawImage(tmp,x-170*s,y-(640-M.base)*s,340*s,640*s)}

// ---------- mağaza ----------
const ITEMS={
 party:{s:'hat',t:'Party hat',c:80},cowboy:{s:'hat',t:'Cowboy hat',c:120},wizard:{s:'hat',t:'Wizard hat',c:180},crown:{s:'hat',t:'Crown',c:260},
 spark:{s:'trail',t:'Sparkle trail',c:100},hearts:{s:'trail',t:'Heart trail',c:140},bubbles:{s:'trail',t:'Bubble trail',c:160},rain:{s:'trail',t:'Rainbow trail',c:200},
 neon:{s:'outfit',t:'Neon outfit',c:600},gold:{s:'outfit',t:'Gold outfit',c:900},rainbow:{s:'outfit',t:'Rainbow outfit',c:1200},galaxy:{s:'outfit',t:'Galaxy outfit',c:1500},
 ptero:{s:'pet',t:'Baby ptero',c:900},goldp:{s:'pet',t:'Golden ptero',c:1500}};
const GROUPS=[['hat','Hats','Worn on your head.'],['trail','Jump trails','Follows you through the air.'],['outfit','Special colors','Paints your top, bottom and shoes.'],['pet','Buddies','Flies along beside you.']];
// iz parçacığı
function bit(g,k,x,y,r,n){g.save();g.translate(x,y);
 if(k=='spark'){star(g,0,0,r,'#fff');star(g,0,0,r*.72,n%2?'#ffe14a':'#ffb21f')}
 else if(k=='hearts'){g.fillStyle=n%2?'#ff4f93':'#ff9ac6';g.strokeStyle='#fff';g.lineWidth=r*.16;g.beginPath();g.moveTo(0,r*.8);g.bezierCurveTo(-r*1.4,-r*.2,-r*.6,-r*1.2,0,-r*.35);g.bezierCurveTo(r*.6,-r*1.2,r*1.4,-r*.2,0,r*.8);g.fill();g.stroke()}
 else if(k=='bubbles'){g.fillStyle='#bdefff66';g.strokeStyle='#fff';g.lineWidth=r*.18;g.beginPath();g.arc(0,0,r*.85,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(-r*.3,-r*.3,r*.2,0,7);g.fill()}
 else{g.fillStyle=['#ff3b5c','#ff9a1f','#ffe14a','#3fd46a','#2fa8ff','#9a5cff'][n%6];g.strokeStyle='#fff';g.lineWidth=r*.15;g.beginPath();g.arc(0,0,r*.75,0,7);g.fill();g.stroke()}
 g.restore()}
// yoldaş karesi: sayfada 4×3 kanat çırpma karesi var (altın olan üstüne boyanır)
const pets={};
function petFrame(k,i){i%=12;const key=k+i;if(pets[key])return pets[key];const im=IM.ptero0;if(!im)return null;const w=im.width/4,h=im.height/3,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,(i%4)*w,Math.floor(i/4)*h,w,h,0,0,w,h);
 if(k=='goldp'){g.globalCompositeOperation='source-atop';g.fillStyle='#ffc21fb0';g.fillRect(0,0,w,h)}return pets[key]=c}
const prev={};
function preview(k){if(prev[k])return prev[k];const q=ITEMS[k],c=document.createElement('canvas');c.width=c.height=150;const g=c.getContext('2d');let ready=true;
 if(q.s=='hat'&&hatKit(),q.s=='hat'&&FH[k])g.drawImage(FH[k],75-58,88-82-(k=='crown'?-22:k=='cowboy'?-14:0),116,116);else if(q.s=='hat')hat(g,k,75,88-(k=='crown'?0:k=='cowboy'?6:-12),k=='cowboy'?94:k=='crown'?108:100);
 if(q.s=='trail')[[34,116,17],[62,90,22],[96,66,27],[118,32,20]].forEach(([x,y,r],n)=>bit(g,k,x,y,r,n+(k=='rain'?0:1)));
 if(q.s=='outfit'){if(IM[who()+'_t'])front(g,who(),0,75,146,142,lookOf(),k);else ready=false}
 if(q.s=='pet'){const f=petFrame(k,0);if(f){const s=Math.min(142/f.width,130/f.height);g.drawImage(f,75-f.width*s/2,75-f.height*s/2,f.width*s,f.height*s)}else ready=false}
 const u=c.toDataURL();if(ready)prev[k]=u;return u}
const img=(k,h)=>`<img src="${preview(k)}" alt="" style="width:${h}px;height:${h}px">`;
const btn=k=>{const q=ITEMS[k],own=save.own[k],on=save.eq[q.s]==k;return own?`<button type="button" class="buy wear${on?' on':''}" data-b="${k}">${on?'✓ Wearing':'Wear'}</button>`:`<button type="button" class="big buy" data-b="${k}"><i class="cn"></i>${q.c}</button>`};
function paintShop(){const next=Object.keys(ITEMS).filter(k=>!save.own[k]).sort((a,b)=>ITEMS[a].c-ITEMS[b].c)[0],f=next||'crown',F=ITEMS[f];
 $('shopb').innerHTML=`<section class="star"><div class="pic">${img(f,110)}</div><div><small>${next?(save.coins>=F.c?'You can get this now!':'Next one to save for'):'You own everything!'}</small><h4>${F.t}</h4><p>Looks only: it never changes how you jump.</p>${btn(f)}</div></section>`+
  GROUPS.map(([s,t,d])=>`<h3>${t}</h3><p class="sub2">${d}</p><div class="grid">${Object.keys(ITEMS).filter(k=>ITEMS[k].s==s).map(k=>`<section class="tool"><div class="pic">${img(k,86)}</div><h4>${ITEMS[k].t}</h4>${btn(k)}</section>`).join('')}</div>`).join('');purses()}
function buy(e){const b=e.target.closest('[data-b]');if(!b)return;const k=b.dataset.b,q=ITEMS[k],sc=$('shop').querySelector('.sc'),y=sc.scrollTop,say=$('snote');
 if(save.own[k]){save.eq[q.s]=save.eq[q.s]==k?'':k;SFX.tick();say.textContent=''}
 else{const miss=q.c-save.coins;if(miss>0){SFX.nope();say.textContent=`${miss} more coins for ${q.t}`;b.animate([{translate:'0'},{translate:'-7px'},{translate:'7px'},{translate:'0'}],{duration:260});return}
  save.coins-=q.c;save.own[k]=1;save.eq[q.s]=k;SFX.coin();SFX.gift();say.textContent=`You got ${q.t}!`}
 store();ver++;paintShop();sc.scrollTop=y}
const purses=()=>document.querySelectorAll('.purse b').forEach(e=>e.textContent=save.coins);

// ---------- Today: günlük hediye ve 3 görev ----------
const GIFT=[{c:30},{c:40},{k:'party',c:50},{c:60},{c:70},{k:'spark',c:80},{k:'cowboy',c:150}],PAY=[30,40,50,100];
const TASKS=[[['egg','Grab 10 golden eggs',10],['bank','Put 5 eggs in the vault',5]],[['jump','Make 40 jumps',40],['air','Tap-jump to 10 islands',10]],[['world','Cross 1 waterfall',1],['dry','15 jumps without a splash',15]]];
const today=()=>Math.floor(Date.now()/864e5),hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const day={get(){const s=save.day,n=today();if(s.d!==n){Object.assign(s,{d:n,t:{},cl:[]});store()}return s},
 list(){const n=this.get().d;return TASKS.map((L,i)=>L[Math.floor(hash(n*1.7+i*9.1)*L.length)])},
 done(i){const q=this.list()[i];return(this.get().t[q[0]]||0)>=q[2]},
 left(){const s=this.get();return(s.gd!==today()?1:0)+[0,1,2].filter(i=>this.done(i)&&!s.cl.includes(i)).length}};
let dry=0;
// oyundan gelen olaylar: görev sayacı; true dönerse o görev şimdi tamamlandı
function task(k,n=1){if(k=='splash'){dry=0;return}if(k=='jump'){task('dry',0)}
 const s=day.get(),i=day.list().findIndex(q=>q[0]===k),was=i>=0&&day.done(i);if(k=='dry'){dry++;s.t.dry=Math.max(s.t.dry||0,dry)}else s.t[k]=(s.t[k]||0)+n;store();if(i>=0&&!was&&day.done(i)){hooks.note?.(`Task done! +${PAY[i]} coins wait in Today`)}}
function earn(n){save.coins+=n;store();purses()}
const gname=(g,got)=>g.k&&!got[g.k]?ITEMS[g.k].t:`${g.c} coins`;
let fresh=null,tick=0;
function paintToday(){const s=day.get(),g=s.gd!==today(),n=g?s.gn:s.gn-1,cy=Math.floor(n/7)*7;
 $('todayb').innerHTML=`<section class="gf"><h3>Daily gift</h3><div class="wk">${GIFT.map((q,i)=>{const k=cy+i,st=k<n||k===n&&!g?'ok':k===n?'now':'';return`<div class="${st}${i===6?' bigd':''}"><small>Day ${i+1}</small><span>${q.k?img(q.k,36):'<i class="cn lg"></i>'}</span><b>${q.k?'×1':q.c}</b></div>`}).join('')}</div>${g?'<button type="button" class="big" data-a="gift">Open today’s gift</button>':`<p>${fresh?`You got: ${fresh}!<br>`:''}Tomorrow: <b>${gname(GIFT[(n+1)%7],save.own)}</b><br>New gift in <b class="lft"></b></p>`}</section>
  <section class="tk"><h3>Today’s tasks</h3>${day.list().map((q,i)=>{const v=Math.min(q[2],s.t[q[0]]||0),c=s.cl.includes(i);return`<div><span class="tx">${q[1]}<i><u style="width:${v/q[2]*100}%"></u><em>${v} / ${q[2]}</em></i></span>${c?'<b class="ck">✓</b>':`<button type="button" data-a="${i}"${v>=q[2]?'':' disabled'}><i class="cn"></i>${PAY[i]}</button>`}</div>`}).join('')}<p>${s.cl.includes(3)?'All done! New tasks in <b class="lft"></b>':`Finish all 3 for <b>${PAY[3]} extra coins</b>`}</p></section>`;count();purses()}
const count=()=>{const s=Math.max(0,(today()+1)*86400-Math.floor(Date.now()/1000));document.querySelectorAll('.lft').forEach(e=>e.textContent=`${Math.floor(s/3600)} h ${Math.floor(s%3600/60)} min`)};
function tapToday(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const s=day.get(),a=b.dataset.a;
 if(a==='gift'){if(s.gd===today())return;const g=GIFT[s.gn%7];fresh=gname(g,save.own);if(g.k&&!save.own[g.k]){save.own[g.k]=1;save.eq[ITEMS[g.k].s]=g.k;ver++}else save.coins+=g.c;s.gd=today();s.gn++;SFX.party()}
 else{const i=+a;if(!day.done(i)||s.cl.includes(i))return;s.cl.push(i);save.coins+=PAY[i];SFX.coin();if([0,1,2].every(k=>s.cl.includes(k))&&!s.cl.includes(3)){s.cl.push(3);save.coins+=PAY[3];SFX.gift()}}
 store();paintToday()}

// ---------- ekranlar ----------
function show(m){screen=m;for(const id of['home','help','pick','end'])$(id).hidden=id!=m;$('hud').hidden=m!='play';$('snd').hidden=m!='play';$('shop').hidden=$('today').hidden=$('pause').hidden=true;clearInterval(tick);
 if(m=='home'){$('todayBtn').classList.toggle('dot',day.left()>0);purses()}}
function home(){hooks.stop();show('home')}
function paintPick(){const n=who(),pi=PARTS.indexOf(tab);ME.n=n;
 [...$('chs').children].forEach((b,i)=>{b.setAttribute('aria-pressed',i==LOOK.c);const c=b.firstChild,m=CN[i];loadChar(m).then(()=>{c.width=c.height=120;front(c.getContext('2d'),m,0,60,232,220,i==LOOK.c?lookOf():null)})});
 [...$('tabs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==tab));
 $('sws').innerHTML=['',...PAL[tab].slice(0,7)].map(c=>`<button type="button" data-v="${c}" aria-label="color" aria-pressed="${(LOOK[tab]||'')==c}" style="background:${c||OC[n][pi]}"></button>`).join('')}
let T=0,last=0;
function podium(id,suf){const c=$(id),w=c.clientWidth,h=c.clientHeight,n=who();if(!w||h<60||!IM[n+'_t'])return;const d=Math.min(2,devicePixelRatio||1);if(c.width!=Math.round(w*d)||c.height!=Math.round(h*d)){c.width=w*d;c.height=h*d}
 const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);const x=w/2,y=h*.86,R=Math.min(w*.28,h*.34);
 g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,R,R*.27,0,0,7);g.fill();g.fillStyle='#ff8cc8';g.beginPath();g.ellipse(x,y-4,R*.9,R*.22,0,0,7);g.fill();
 const frames=TURNS(n),i=Math.floor(T*7)%frames,o=save.eq.outfit;front(g,n,i,x,y-4,h*(save.eq.hat?.64:.74),lookOf(),o,save.eq.hat);
 const p=save.eq.pet&&petFrame(save.eq.pet,Math.floor(T*16));if(p){const s=h*.17/p.height;g.drawImage(p,Math.min(w-p.width*s,x+R*.7),h*.2+Math.sin(T*3)*6,p.width*s,p.height*s)}}
const TURNS=n=>FT[n].cw>250?17:24;
function loop(now){requestAnimationFrame(loop);T+=Math.min(.05,(now-last)/1000||0);last=now;if(screen=='pick')podium('pod');if(screen=='end')podium('epod')}

function init(h){hooks=h;
 $('chs').innerHTML=CN.map((n,i)=>`<button type="button" data-i="${i}" aria-label="Character ${i+1}"><canvas></canvas></button>`).join('');
 $('chs').onclick=e=>{const b=e.target.closest('button');if(!b)return;LOOK={c:+b.dataset.i,name:LOOK.name};ver++;SFX.tick();paintPick();loadChar(who()).then(()=>SFX.vox('y',{n:who(),gp:0}))};
 $('tabs').onclick=e=>{const k=e.target.dataset.k;if(k){tab=k;SFX.tick();paintPick()}};
 $('sws').onclick=e=>{const v=e.target.dataset.v;if(v===undefined)return;if(v)LOOK[tab]=v;else delete LOOK[tab];ver++;SFX.tick();paintPick()};
 $('go').onclick=()=>{SFX.start();show('pick');paintPick()};
 $('sel').onclick=()=>{LOOK.name=$('nm').value.trim();ls('sl_look',LOOK);SFX.start();SFX.goal();SFX.vox('y',{n:who(),gp:0});$('sel').disabled=true;loadChar(who()).then(()=>{$('sel').disabled=false;hooks.play()})};
 const snd=()=>$('hsnd').setAttribute('aria-pressed',$('snd').getAttribute('aria-pressed'));$('hsnd').onclick=()=>{$('snd').click();snd()};new MutationObserver(snd).observe($('snd'),{attributes:true,attributeFilter:['aria-pressed']});snd();
 $('how').onclick=()=>{SFX.start();show('help')};$('ok').onclick=$('pback').onclick=()=>{SFX.tick();show('home')};
 $('back').onclick=()=>{SFX.tick();hooks.pause(true)};$('pgo').onclick=()=>{SFX.tick();hooks.pause(false)};$('pre').onclick=()=>{SFX.tick();hooks.restart()};
 $('ehome').onclick=$('pmenu').onclick=()=>{SFX.tick();home()};$('again').onclick=()=>{SFX.start();hooks.play()};
 $('shopBtn').onclick=()=>{SFX.start();SFX.pop();$('snote').textContent='';loadChar(who()).then(()=>pic('ptero0')).then(()=>{$('shop').hidden=false;paintShop();$('shop').querySelector('.sc').scrollTop=0})};
 $('todayBtn').onclick=()=>{SFX.start();SFX.pop();fresh=null;$('today').hidden=false;paintToday();clearInterval(tick);tick=setInterval(count,20000)};
 $('shopb').onclick=buy;$('todayb').onclick=tapToday;
 const close=()=>{$('shop').hidden=$('today').hidden=true;clearInterval(tick);$('todayBtn').classList.toggle('dot',day.left()>0)};
 for(const n of['shopX','todayX'])$(n).onclick=()=>{SFX.tick();close()};for(const n of['shop','today'])$(n).addEventListener('pointerdown',e=>{if(e.target===$(n))close()});
 addEventListener('keydown',e=>{if(e.key=='Escape')close()});
 $('nm').value=LOOK.name||'';ME.n=who();loadChar(who());pic('ptero0');show('home');requestAnimationFrame(loop)}
return{init,show,home,earn,task,who,RUN,get ver(){return ver},get eq(){return save.eq},get save(){return save},sheet:()=>{const n=who();if(!IM[n]){loadChar(n);return null}return dye(n,'',lookOf(),save.eq.outfit)},hatOn,bit,petFrame,pic,store}})();

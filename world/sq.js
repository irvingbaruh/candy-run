/* Squizy World ortak dosyası: geçiş animasyonu, dünyaya dönüş düğmesi, ortak avatar, ortak coin, anonim sayaç.
   Oyunlar bu dosya olmadan da çalışır. Bir oyunu ayırmak istersen index.html'deki tek <script> satırını sil. */
(()=>{
if(window.SQW)return;
const URL_='https://vgqpsieqwmgbedgmxemu.supabase.co',KEY='sb_publishable_D5miVXNF2B3gzxZFRCepfw_x95FFlSw';
const CN=['boy','man','girl','c4','c5','c6'];
const FRAME={boy:501,man:570,girl:549,c4:390,c5:474,c6:464};
// Oyun listesi (tek yer). Yeni oyun: python3 tools/world.py --yeni ... (elle yazmaya gerek yok). Arası düz JSON'dur.
// saves: oyunun kayıt anahtarları (hesaba göre ayrılır), desc: paylaşım açıklaması
// anchor: başlangıç düğmesinin id'si, plays: oyunu başlatan düğmeler, pts: coin yazan öğeler
const GAMES=/*GAMES*/{
"run":{"name":"Run","url":"/run/","c":["#ff5fa8","#d81e74"]},
"racing":{"name":"Racing","url":"/racing/","c":["#9a5cff","#4f1fa8"],"anchor":"play","plays":["go","cGo","restart"],"pts":".purse.all","saves":["squizy_race"],"desc":"Drive candy cars, drift for a boost and throw sticky gum at your rivals."},
"towns":{"name":"Sweet Towns","url":"/towns/","c":["#ffab2e","#d0620a"],"anchor":"play","plays":["wgo"],"pts":"#pts,#spc","saves":["squizy-towns"],"desc":"Walk around a town made of candy, ask for clues and solve its mystery."},
"lava":{"name":"Lava Jump","url":"/lava/","c":["#2fb7ee","#0d6cae"],"anchor":"go","plays":["sel","again"],"pts":".purse b","saves":["squizy_lava_coins","squizy_lava","sq_hats"],"desc":"Jump across sinking candy islands, carry golden eggs to the tower and ride the waterfall."},
"fizz":{"name":"Fizz","url":"/fizz/","c":["#ff8fc4","#d81e74"],"anchor":"play","plays":["play"],"pts":"#coins","saves":["squizy_fizz"],"desc":"Drop candy into a glass of soda, merge it up to a marshmallow and do not overflow."},
"blast":{"name":"Sweet Blast","url":"/blast/","c":["#3ccf95","#0f7f5c"],"anchor":"play","plays":["cGo","again"],"saves":["squizy_blast"],"desc":"Throw candy at the jelly bears before they melt your five-layer cake."},
"climb":{"name":"Climb","url":"/climb/","c":["#ff6a6a","#c21f3a"],"anchor":"go","plays":["sel","re2","re3"],"saves":["squizy_climb","squizy_climb_look"],"desc":"Climb a candy mountain hand over hand, smash, swing and throw your hook and reach the finish."},
"strike":{"name":"Sweet Strike","url":"/strike/","c":["#a457ff","#5a1fb8"],"anchor":"go","plays":["play","again"],"saves":["squizy_strike"],"desc":"Roll a candy ball down a rainbow road, hit it with candy arms and knock down the jelly bears."},
"world":{"name":"Squizy World","url":"/","c":["#ff7ac0","#7b2fc4"]}
}/*END*/;
const seg=location.pathname.split('/').filter(Boolean)[0]||'',me=GAMES[seg]?seg:'world';
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){return null}};
const myChar=()=>{const p=ls('sq_me');if(CN.includes(p))return p;const l=ls('bb_look');return CN[l&&l.c|0]||'boy'};

// ---- oyun kayıtları hangi hesabın: çıkışta o hesabın kaydı kenara konur, aynı hesap girince geri gelir
// (oyunlar kendi kaydını okumadan önce çalışır; Run'da yapılan giriş ve çıkış da burada yakalanır)
const session=()=>{const s=ls('bb_s');return s&&s.at?s:null};
const uid=()=>{try{return JSON.parse(atob(session().at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub}catch(e){return null}};
const SAVES=()=>Object.values(GAMES).flatMap(g=>g.saves||[]).concat('sq_last','sq_played','sq_day','sq_hats_s');
function own(){
  const cur=uid()||'',was=ls('sq_own');
  if(was===cur)return false;
  if(was===null){ls('sq_own',cur);return false}
  const K=SAVES();
  if(was){const o={};for(const k of K){const v=localStorage.getItem(k);if(v!==null)o[k]=v;localStorage.removeItem(k)}ls('sq_keep_'+was,o)}
  const back=cur&&ls('sq_keep_'+cur);   // misafirken oynayıp ilk kez giren kişinin ilerlemesi kendisinde kalır
  if(back){for(const k of K)if(back[k]!=null)localStorage.setItem(k,back[k]);else localStorage.removeItem(k);localStorage.removeItem('sq_keep_'+cur)}
  ls('sq_own',cur);return true;
}
try{own()}catch(e){}

// lobide seçilen avatarı oyunun kendi kaydına bir kez aktar (oyun içinde sonradan değiştirilirse ona dokunulmaz)
(()=>{const n=ls('sq_me'),stamp=ls('sq_me_at');if(!CN.includes(n)||!stamp||me==='world')return;
  if(ls('sq_ap_'+me)===stamp)return;
  if(me==='racing'){const s=ls('squizy_race')||{};s.me=n;ls('squizy_race',s)}
  if(me==='towns'){const s=ls('squizy-towns')||{};s.me=n;s.look=(s.looks||{})[n]||{};ls('squizy-towns',s)}
  if(me==='lava'){const s=ls('sl_look')||{};const o={c:CN.indexOf(n)};if(s.name)o.name=s.name;ls('sl_look',o)}
  ls('sq_ap_'+me,stamp)})();

// ---- sayaç: yalnızca oyun adı + olay adı gider, kim olduğu gitmez
const h53=(s,d=7)=>{let a=0xdeadbeef^d,b=0x41c6ce57^d;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0)};
const family=()=>{if(ls('bb_fam'))return true;try{const o=ls('bb_s');return !!o&&[8950923941098904,6751573150171176,6742154375131839,5643411863443089].includes(h53(String(JSON.parse(atob(o.at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).email||'').toLowerCase()))}catch(e){return false}};
const local=!/playablecloud\.com$/.test(location.hostname);
const hit=k=>{if(local||navigator.globalPrivacyControl||family())return;
  fetch(URL_+'/rest/v1/rpc/sq_hit',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_game:me,p_k:k}),credentials:'omit',keepalive:true}).catch(()=>{})};

// ---- geçiş perdesi
const css=`
#sqv{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;overflow:hidden;
 font:800 30px SQB,system-ui,sans-serif;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.18);clip-path:circle(0 at var(--x) var(--y));transition:clip-path .55s cubic-bezier(.65,0,.3,1);touch-action:none}
#sqv.on{clip-path:circle(150% at var(--x) var(--y))}
#sqv:before{content:'';position:absolute;inset:-60px;background:repeating-linear-gradient(45deg,rgba(255,255,255,.13) 0 26px,transparent 26px 52px);animation:sqs 1.2s linear infinite}
@keyframes sqs{to{transform:translateX(73.5px)}}
#sqv>*{position:relative}
#sqv img{width:min(60vw,280px);animation:sqb .7s ease-in-out infinite alternate}
@keyframes sqb{to{transform:translateY(-10px) rotate(-2deg)}}
#sqv i{width:102px;background-repeat:no-repeat;background-size:1020px auto;filter:drop-shadow(0 12px 8px rgba(0,0,0,.2))}
#sqv u{text-decoration:none;display:flex;gap:10px}
#sqv u s{width:16px;height:16px;border-radius:50%;background:#fff;animation:sqd .6s ease-in-out infinite alternate}
#sqv u s:nth-child(2){animation-delay:.2s}#sqv u s:nth-child(3){animation-delay:.4s}
@keyframes sqd{to{transform:translateY(-12px);opacity:.5}}
#sqhome:not(.in){position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));z-index:9999;display:none;align-items:center;gap:6px;height:44px;padding:0 16px 0 12px;border:3px solid #ffd84a;border-radius:30px;
 background:linear-gradient(#9a4ce8,#6a25bb);box-shadow:0 4px 10px rgba(60,10,90,.35);font:800 15px SQB,system-ui,sans-serif;color:#fff;cursor:pointer;animation:sqin .5s cubic-bezier(.3,1.6,.5,1)}
#sqhome:active{transform:scale(.92)}
@keyframes sqin{from{transform:translateX(-140%)}}
#sqadd:not(.in){position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:9999;display:none;width:42px;height:42px;align-items:center;justify-content:center;border:2px solid #fff;border-radius:50%;background:rgba(90,31,87,.85);color:#fff;cursor:pointer}
#sqtip{position:fixed;inset:0;z-index:99998;display:flex;align-items:flex-end;justify-content:center;padding:16px;background:rgba(40,5,70,.55);font:800 16px/1.35 SQB,system-ui,sans-serif;color:#5a2f86;text-align:center}
#sqtip>div{max-width:340px;background:#fff6ee;border:4px solid #ffd84a;border-radius:26px;padding:18px 20px;animation:sqpop .4s cubic-bezier(.3,1.6,.5,1)}
#sqtip img{width:72px;height:72px;border-radius:18px;display:block;margin:0 auto 10px}#sqtip p{margin:10px 0 14px;font-size:14px}#sqtip em{font-style:normal;color:#d41f79}
#sqtip button{border:0;border-radius:20px;padding:9px 34px;background:#ff4f93;color:#fff;font:800 16px SQB,system-ui,sans-serif;cursor:pointer}
#sqme:not(.in){position:fixed;left:calc(max(10px,env(safe-area-inset-left)) + var(--l,0px));top:max(10px,env(safe-area-inset-top));z-index:9999;display:none;max-width:104px;height:44px;padding:0 13px;border:3px solid #ffd84a;border-radius:30px;background:#fff;box-shadow:0 4px 10px rgba(60,10,90,.3);font:800 14px SQB,system-ui,sans-serif;color:#5a2f86;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sqacc{position:fixed;inset:0;z-index:99998;display:flex;overflow:auto;padding:16px;background:rgba(40,5,70,.6);font:800 15px/1.35 SQB,system-ui,sans-serif;color:#5a2f86;text-align:center;touch-action:pan-y}
#sqacc>div{position:relative;margin:auto;width:100%;max-width:330px;background:#fffafd;border:0 solid transparent;border-radius:38px;padding:24px 24px 22px;border-image:url(/world/k/kart_p.webp) 92 fill/36px/0 stretch;box-shadow:0 14px 26px rgba(40,5,70,.45);animation:sqpop .4s cubic-bezier(.3,1.6,.5,1)}
#sqacc h2{font-size:22px;color:#d41f79;margin:0 26px 6px}#sqacc p{margin:0 0 10px;font-size:13px}#sqacc .g{display:flex;justify-content:center;min-height:44px;margin-bottom:8px}
#sqacc label{display:block;text-align:left;font-size:12px;margin-bottom:8px}#sqacc input{display:block;width:100%;margin-top:2px;padding:9px 12px;border:2px solid #d9c2f0;border-radius:14px;background:#fff;color:#3d1580;font:16px system-ui,sans-serif;user-select:text;-webkit-user-select:text}
#sqacc button{border:0;cursor:pointer;font:800 16px SQB,system-ui,sans-serif}#sqacc [type=submit],#sqacc .out{width:100%;height:50px;padding:0 0 5px;border-radius:25px;background:#ff2b82;color:#fff;text-shadow:0 2px 2px rgba(0,0,0,.3);border-image:url(/world/k/tus.webp) 0 130 fill/0 25px/0 stretch}#sqacc button:disabled{opacity:.6}
#sqacc .alt{background:none;color:#5a2f86;text-decoration:underline;font-size:13px;margin-top:4px;padding:6px}#sqacc .del{display:block;margin:10px auto 0;background:none;color:#7a3fa6;text-decoration:underline;font-size:13px;padding:6px}#sqacc .del.red{background:#c41d3f;color:#fff;border-radius:18px;text-decoration:none;padding:9px 16px}#sqacc .x{position:absolute;right:8px;top:8px;width:32px;height:32px;border-radius:50%;background:#e9dbf7;color:#5a2f86;font-size:22px;line-height:1}
#sqacc .msg{color:#c41d3f;margin:8px 0 0}#sqacc .msg:empty{display:none}#sqacc .fine{font-size:11px;margin:6px 0 0}#sqacc a{color:#d41f79}
@keyframes sqpop{from{transform:translateY(60px) scale(.8);opacity:0}}
@font-face{font-family:SQB;font-weight:800;src:url(/a/b800.woff2)}
@media(prefers-reduced-motion:reduce){#sqv,#sqv *,#sqv:before,#sqhome{animation:none!important;transition:none!important}}`;
const root=document.documentElement,st=document.createElement('style');st.textContent=css;root.appendChild(st);
let veil=null,run=0;
function cover(game,x,y,instant){
  const g=GAMES[game]||GAMES.world,n=myChar();
  veil&&veil.remove();clearInterval(run);
  veil=document.createElement('div');veil.id='sqv';
  veil.style.cssText=`--x:${x}px;--y:${y}px;background:linear-gradient(160deg,${g.c[0]},${g.c[1]})`;
  veil.innerHTML=`<img src="/a/logo.webp" alt=""><i style="height:${FRAME[n]/2}px;background-image:url(/a/${n}.webp)"></i><b>${g.name}</b><u><s></s><s></s><s></s></u>`;
  root.appendChild(veil);
  const c=veil.querySelector('i');let f=0;run=setInterval(()=>{f=(f+1)%20;c.style.backgroundPosition=`${-102*(f%10)}px ${-(FRAME[n]/2)*(f/10|0)}px`},45);
  if(instant){veil.style.transition='none';veil.classList.add('on');veil.offsetWidth;veil.style.transition=''}
  else{veil.offsetWidth;veil.classList.add('on')}
}
function reveal(){const v=veil;if(!v)return;veil=null;v.classList.remove('on');setTimeout(()=>{clearInterval(run);v.remove()},600)}
function go(game,x=innerWidth/2,y=innerHeight/2){
  const g=GAMES[game];if(!g)return;cover(game,x,y);
  ss('sq_go',JSON.stringify({to:game,from:me,t:Date.now()}));
  setTimeout(()=>{location.href=g.url},750);
}
// sayfaya perdeyle gelindiyse perdeyi aç
let arrived=null;try{arrived=JSON.parse(ss('sq_go'))}catch(e){}
ss('sq_go',null);
if(arrived&&arrived.to===me&&Date.now()-arrived.t<15000){
  cover(me,innerWidth/2,innerHeight/2,true);
  const t0=Date.now();let done=false;const open=()=>{if(done)return;done=true;setTimeout(reveal,Math.max(0,900-(Date.now()-t0)))};
  addEventListener('load',open);setTimeout(open,6000);
}
// tarayıcının geri düğmesiyle dönülürse perde açık kalmasın
addEventListener('pageshow',e=>{if(!e.persisted)return;reveal();if(own())location.reload()});

// oyunun kendi ikonundan açıldıysa (?app=1) oyun tek başına davranır: dünyaya dönüş düğmesi yok
if(me!=='world'&&/[?&]app=1\b/.test(location.search))ss('sq_solo',me);
const solo=()=>ss('sq_solo')===me,standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||!!navigator.standalone;
let prompt_=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e});
function install(){
  if(prompt_){prompt_.prompt();prompt_=null;return}
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  document.getElementById('sqtip')?.remove();
  const d=document.createElement('div');d.id='sqtip';
  d.innerHTML=`<div><img src="${me==='world'?'/world/':''}icon-192.png" alt=""><b>Add ${GAMES[me].name} to your home screen</b><p>${ios?'Tap the Share button <span>&#x2934;&#xFE0E;</span> in Safari, then choose <em>Add to Home Screen</em>.':'Open the browser menu <span>&#8942;</span>, then choose <em>Add to Home screen</em> or <em>Install app</em>.'}</p><button type="button">OK</button></div>`;
  d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.remove()};document.body.appendChild(d);
}

addEventListener('DOMContentLoaded',()=>{
  if(me!=='world'){
    // dünyaya dönüş düğmesi yalnızca oyunun başlangıç ekranında görünür, oyun sırasında hiçbir şeyin üstüne binmez
    const b=document.createElement('button');b.id='sqhome';b.type='button';b.innerHTML='&#9664; World';b.setAttribute('aria-label','Back to Squizy World');
    b.onclick=()=>go('world',40,34);document.body.appendChild(b);
    const a2=document.createElement('button');a2.id='sqadd';a2.type='button';a2.setAttribute('aria-label','Add to home screen');a2.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>';a2.onclick=install;document.body.appendChild(a2);
    const u=document.createElement('button');u.id='sqme';u.type='button';u.textContent=accName()||'Sign in';u.onclick=account;document.body.appendChild(u);
    // ortak ana ekranı (world/home.css) kullanan oyunda düğmeler ekranın kendi sıralarına girer, hiçbir şeyin üstüne binmez
    const hs=document.querySelector('.sqh');
    if(hs){for(const e of[b,a2,u])e.classList.add('in');b.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M16 4.500 8 12l8 7.500" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>World';
      a2.innerHTML=a2.innerHTML.replace('"#fff"','"currentColor"');hs.querySelector('.sqh-l').prepend(b);hs.querySelector('.sqh-r').prepend(a2);hs.querySelector('.sqh-row').append(u)}
    const anchor=GAMES[me].anchor;
    setInterval(()=>{const a=document.getElementById(anchor);const r=a&&a.getBoundingClientRect();
      const vis=!!r&&r.width>0&&(a.checkVisibility?a.checkVisibility({visibilityProperty:true,opacityProperty:true}):true);
      b.style.display=vis&&!solo()?'flex':'none';
      u.style.display=vis?'block':'none';u.style.setProperty('--l',solo()?'0px':(b.offsetWidth+8)+'px');
      a2.style.display=vis&&!standalone()&&matchMedia('(pointer:coarse)').matches?'flex':'none'},250);
  }
  hit('visit');
  hit(matchMedia('(pointer:coarse)').matches?'mobile':'desktop');
  const last=me!=='world'?me:arrived&&arrived.from==='run'?'run':'';if(last){ls('sq_last',last);const p=ls('sq_played')||[];if(!p.includes(last))ls('sq_played',[...p,last])}
  if(standalone())hit('app');
  if(arrived&&arrived.from==='world'&&me!=='world')hit('lobby');
  const day=new Date().toISOString().slice(0,10),seen=ls('sq_seen_'+me);
  if(!seen)hit('new');if(seen!==day){hit('uniq');ls('sq_seen_'+me,day)}
  const plays=GAMES[me].plays||[];
  addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button');if(t&&plays.includes(t.id))hit('play')},true);
  let sec=0,mins=0;setInterval(()=>{if(document.hidden)return;sec+=5;if(sec<60)return;sec=0;hit('min');if(++mins===1&&me!=='world')played(me)},5000);
});
// ---- ortak coin cüzdanı
// Misafirde cüzdan Run'ınkidir (bb_purse). Google ile girişli oyuncuda sunucu geçerlidir; kazanç ve harcamalar kuyrukla gönderilir.
const PURSE=()=>{const p=ls('bb_purse');return p&&typeof p==='object'?p:{coin:100}};
const post=(path,body,at)=>fetch(URL_+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(at?{Authorization:'Bearer '+at}:{})},body:JSON.stringify(body),keepalive:true});
// geçerli anahtar; süresi dolmuşsa yeniler. Aynı anda tek yenileme yapılır. Oturum gerçekten bittiyse kayıt silinir (Run ile aynı kural)
let renew=null;
function token(){
  const s=session();if(!s)return Promise.resolve(null);
  if(s.exp>Date.now()+30000)return Promise.resolve(s.at);
  return renew||(renew=(async()=>{try{
    const r=await post('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.rt});
    if(r.ok){const j=await r.json();ls('bb_s',{at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000});return j.access_token}
    const n=session();if(n&&n.rt!==s.rt)return n.at;   // başka sekme yenilemiş
    if(r.status>=400&&r.status<500&&r.status!==429)ls('bb_s',null);
    return null}finally{renew=null}})());
}
const queue=()=>ls('bb_wq')||[];
const paint=()=>{const v=String(PURSE().coin|0),sel=GAMES[me].pts;if(sel)document.querySelectorAll(sel).forEach(e=>e.textContent=v)};
const setCoin=n=>{const p=PURSE();p.coin=Math.max(0,n|0);ls('bb_purse',p)};
let busy=false;
async function flush(){
  if(busy||local||!session())return;busy=true;
  try{
    const u=uid(),at=await token();if(!at||!u)return;
    const batch=queue().filter(e=>e.u===u).slice(0,50);
    const r=batch.length?await post('/rest/v1/rpc/sq_coin',{ev:batch.map(e=>({id:e.id,g:e.g,t:e.t,n:e.n}))},at):await post('/rest/v1/rpc/sq_state',{},at);
    if(!r.ok)return;const j=await r.json();if(!j.ok)return;
    const sent=new Set(batch.map(e=>e.id)),rest=queue().filter(e=>!sent.has(e.id));if(batch.length)ls('bb_wq',rest);
    const coin=batch.length?j.coin:j.me&&j.me.coin;
    if(coin!=null){setCoin(coin+rest.filter(e=>e.u===u).reduce((a,e)=>a+(e.t==='spend'?-e.n:e.n),0));paint()}
  }catch(e){}finally{busy=false}
}
function move(t,n,g=me){
  n=Math.round(n);if(!(n>0)||g==='world')return;
  setCoin((PURSE().coin|0)+(t==='spend'?-n:n));
  const u=session()&&uid();
  if(u){ls('bb_wq',queue().concat({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),u,g,t,n}).slice(-200));clearTimeout(move.tm);move.tm=setTimeout(flush,800)}
}
// oyunun kendi coin alanını ortak cüzdana bağlar; eski bakiye bir kez cüzdana eklenir
function wallet(save,field){
  const old=save[field]|0;
  if(!ls('sq_imp_'+me)){ls('sq_imp_'+me,1);if(old>0)move('import',Math.min(old,2000))}
  Object.defineProperty(save,field,{configurable:true,enumerable:true,get:()=>PURSE().coin|0,set:v=>{const d=(v|0)-(PURSE().coin|0);if(d)move(d>0?'earn':'spend',Math.abs(d))}});
  paint();flush();
}
// ---- bugün oynanan oyunlar (platformdaki görevler) ve çıkınca sorulacak yıldız. Bir dakika oynayınca sayılır
const dayNo=()=>new Date().toLocaleDateString('en-CA');
function dayBox(){const s=ls('sq_day')||{n:0,gd:'',games:[],cl:[]};if(s.d!==dayNo()){s.d=dayNo();s.games=[];s.cl=[]}return s}
async function played(g){
  const s=dayBox();if(!s.games.includes(g)){s.games.push(g);ls('sq_day',s)}
  ls('sq_ask',g);
  try{const at=await token();if(at)await post('/rest/v1/rpc/sq_played',{p_game:g},at)}catch(e){}
}
// ---- oyun kayıtları hesapta (squizy.saves): aletler, boyalar, bölümler her cihazda aynı
// sq_rev_<hesap>: {oyun:{r:sunucudaki sürüm, h:o sürümün özeti}}. Yalnızca değişince gönderir
const hash=s=>String(h53(s)),raw=g=>{const o={};for(const k of GAMES[g].saves||[]){const v=localStorage.getItem(k);if(v!==null)o[k]=v}return o};
const full=o=>Object.keys(o).length>0,sig=o=>hash(JSON.stringify(Object.keys(o).sort().map(k=>[k,o[k]])));
const LOW=new Set(['place','best_t']);   // küçük olanın iyi olduğu alanlar
function mix(a,b,low){   // iki cihazda ayrı ayrı oynanmışsa ikisinin de ilerlemesi kalır
  if(a==null)return b;if(b==null)return a;
  if(typeof a==='number'&&typeof b==='number')return low?(a&&b?Math.min(a,b):a||b):Math.max(a,b);
  if(typeof a==='boolean'||typeof b==='boolean')return a||b;
  if(Array.isArray(a)&&Array.isArray(b))return a.every(x=>typeof x==='string')&&b.every(x=>typeof x==='string')?[...new Set([...a,...b])]:Array.from({length:Math.max(a.length,b.length)},(_,i)=>mix(a[i],b[i],low));
  if(typeof a==='object'&&typeof b==='object'){const o={...a};for(const k in b)o[k]=mix(a[k],b[k],low||LOW.has(k)||me_best(k,a[k]));return o}
  return a}
const me_best=(k,v)=>k==='best'&&v&&typeof v==='object'&&Object.values(v).some(x=>x%1);   // yarış süreleri (saniye, ondalıklı): düşük iyi
function mixRaw(a,b){const o={...a};for(const k in b){if(a[k]==null){o[k]=b[k];continue}try{o[k]=JSON.stringify(mix(JSON.parse(a[k]),JSON.parse(b[k])))}catch(e){}}return o}
const revs=()=>ls('sq_rev_'+uid())||{};
// azalmaması gereken alanlar: bir sekme eski kaydıyla üstüne yazarsa bile ilerleme ve alınanlar kaybolmaz (aletler hariç, onlar harcanır)
const KEEP=['place','best','stars','level','own','hats'];
const core=o=>{const m={};for(const k in o)try{const v=JSON.parse(o[k]);if(v&&typeof v==='object'&&!Array.isArray(v)){const q={};for(const f of KEEP)if(v[f]!=null)q[f]=v[f];if(Object.keys(q).length)m[k]=q}}catch(e){}return m};
function guard(o,m){if(!m)return o;const r={...o};for(const k in m){if(r[k]==null)continue;try{const v=JSON.parse(r[k]),w={...v,...mix(core({x:r[k]}).x||{},m[k])};if(JSON.stringify(sorted(w))!==JSON.stringify(sorted(v)))r[k]=JSON.stringify(w)}catch(e){}}return r}
const sorted=v=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,sorted(v[k])])):Array.isArray(v)?[...v].map(sorted).sort((a,b)=>typeof a==='string'&&typeof b==='string'?a<b?-1:a>b?1:0:0):v;
const setRev=(g,r,h)=>{const v=revs();v[g]={r,h,m:core(raw(g))};ls('sq_rev_'+uid(),v)};
const put=(g,o)=>{for(const k of GAMES[g].saves)if(o[k]!=null)localStorage.setItem(k,String(o[k]))};
// Açık bir oyun kaydını bellekte tutar ve bizim yazdığımızın üstüne yazar. Bu yüzden oyunun içindeyken gelen kayıt
// bekletilir (sq_in_...), sonraki açılışta oyun kaydını okumadan önce birleştirilir
const IN=g=>`sq_in_${uid()}_${g}`;
function land(g,o,rev,h){if(g===me)ls(IN(g),{o,rev});else{put(g,o);setRev(g,rev,h)}}
if(me!=='world'&&uid()){const w=ls(IN(me));if(w&&w.o){const v=revs()[me];put(me,v&&v.h===sig(raw(me))?w.o:mixRaw(raw(me),w.o));setRev(me,w.rev,'');localStorage.removeItem(IN(me))}}
// ---- ortak dolap: şapka bir kez alınır, her oyunda takılır. sq_hats = {own:{şapka:1}, on:takılan}
// Sweet Towns ve Lava Jump şapkayı kendi kaydında tutar; orada alınan veya takılan buraya, buradaki de oyun açılırken oraya geçer.
// Şapkalar Lava Jump'ta da aynı fiyata satılır: sunucu fiyatı o oyunun listesinden doğrular, hesap kaydı da onunla birlikte gider.
const HATS={party:{t:'Party hat',p:80},cowboy:{t:'Cowboy hat',p:120},wizard:{t:'Wizard hat',p:180},crown:{t:'Crown',p:260}};
const hats=()=>{const h=ls('sq_hats')||{};return{own:{...h.own},on:HATS[h.on]&&h.own&&h.own[h.on]?h.on:''}};
function hatSync(){
  const h=hats(),was=JSON.stringify(h),seen=ls('sq_hats_s')||{},T=ls('squizy-towns'),L=ls('squizy_lava');
  for(const k in HATS)if(T&&Array.isArray(T.hats)&&T.hats.includes(k)||L&&L.own&&L.own[k])h.own[k]=1;
  const now={towns:T&&(T.hat||''),lava:L&&(L.eq&&L.eq.hat||'')};
  for(const g in now)if(now[g]!=null&&now[g]!==(seen[g]||'')){h.on=h.own[now[g]]?now[g]:'';seen[g]=now[g]}   // oyunun içinde değiştirilmiş
  const mine=Object.keys(HATS).filter(k=>h.own[k]);
  if(me==='towns'&&(mine.length||T)){const s=T||{},v=JSON.stringify(s);s.hats=[...new Set([...(Array.isArray(s.hats)?s.hats:[]),...mine])];if((s.hat||'')!==h.on)s.hat=h.on;seen.towns=h.on;if(JSON.stringify(s)!==v)ls('squizy-towns',s)}
  if(me==='lava'&&(mine.length||L)){const s=L||{},v=JSON.stringify(s);s.own={...s.own};for(const k of mine)s.own[k]=s.own[k]||1;if((s.eq&&s.eq.hat||'')!==h.on)s.eq={...s.eq,hat:h.on};seen.lava=h.on;if(JSON.stringify(s)!==v)ls('squizy_lava',s)}
  if(JSON.stringify(h)!==was)ls('sq_hats',h);if(Object.keys(seen).length)ls('sq_hats_s',seen);
  return h;
}
try{hatSync()}catch(e){}
const hat=()=>hats().on;   // takılı şapka ('' = yok). Çizim için: world/hats.js
// şapkayı çizmek isteyen oyun için: SQW.hatKit().then(({rect,cell,img})=>...). Yalnızca şapka takılıysa çağır
let kit=null;const hatKit=()=>kit||(kit=Promise.all([window.SQHATS||new Promise((ok,no)=>{const s=document.createElement('script');s.src='/world/hats.js?v=3';s.onload=()=>ok(window.SQHATS);s.onerror=no;root.appendChild(s)}),
  new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='/world/k/hats2.webp'})]).then(([h,img])=>({...h,img})).catch(e=>{kit=null;throw e}));
function wear(k){const h=hats();h.on=h.own[k]?k:'';ls('sq_hats',h);return h}
function buyHat(k){const h=hats(),q=HATS[k];if(!q||h.own[k]||(PURSE().coin|0)<q.p)return false;move('spend',q.p,'lava');h.own[k]=1;h.on=k;ls('sq_hats',h);return true}
async function push(g,at,tries=2){   // true: başka cihazdan yeni kayıt geldi
  if(g===me&&ls(IN(g)))return false;
  const o=raw(g),v=revs()[g],n=guard(o,v&&v.m),h=sig(o);if(!full(o))return false;
  if(sig(n)!==h){land(g,n,v.r,'');if(g===me)return true;return await push(g,at,tries),true}
  if(v&&v.h===h)return false;
  const r=await post('/rest/v1/rpc/sq_save',{p_game:g,p_data:o,p_rev:v?v.r:0},at);if(!r.ok)return false;
  const j=await r.json();if(!j.ok)return false;
  if(!j.old){setRev(g,j.rev,h);return false}
  land(g,mixRaw(raw(g),j.data),j.rev,'');   // başka cihaz arada kaydetmiş: birleştir, yeniden gönder
  if(tries&&g!==me)await push(g,at,tries-1);return true;
}
let syncing=null;
// kayıtları getirir, gerekirse gönderir. Başka cihazdan yeni kayıt geldiyse true döner
function syncSaves(only){return syncing||(syncing=(async()=>{try{
  const at=await token();if(!at||!uid())return false;
  const r=await post('/rest/v1/rpc/sq_saves',{},at);if(!r.ok)return false;const j=await r.json();if(!j.ok)return false;
  let changed=false;
  for(const g of only?[only]:Object.keys(GAMES)){if(!(GAMES[g].saves||[]).length)continue;
    const far=j.saves[g],o=raw(g),v=revs()[g];
    if(far&&(!v||far.rev>v.r)){const clean=!full(o)||!!v&&v.h===sig(o),n=clean?{...o,...far.data}:mixRaw(o,far.data);
      if(sig(n)!==sig(o)){changed=true;land(g,n,far.rev,clean?sig(n):'')}else setRev(g,far.rev,clean?sig(o):'')}
    if(await push(g,at))changed=true}
  if(!only)ls('sq_synced',Date.now());
  return changed}catch(e){return false}finally{syncing=null}})())}
if(me!=='world'&&(GAMES[me].saves||[]).length){
  let began=false;addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&(GAMES[me].plays||[]).includes(b.id))began=true},true);
  // platformdan gelindiyse kayıt tazedir; doğrudan açıldıysa bakılır ve yeni kayıt varsa oyun başlamadan sayfa bir kez yenilenir
  const again=()=>{const w=ls(IN(me));if(w&&!began&&ss('sq_re')!==me+w.rev){ss('sq_re',me+w.rev);location.reload()}};
  if(session()&&!(arrived&&arrived.from==='world'&&Date.now()-(ls('sq_synced')||0)<60000))syncSaves(me).then(c=>c&&again());
  let last=Date.now(),on=false;const save=async f=>{if(on||!session()||syncing||!f&&Date.now()-last<20000)return;on=true;last=Date.now();try{const at=await token();if(at)await push(me,at)}catch(e){}on=false};
  setInterval(save,5000);addEventListener('pagehide',()=>save(1));document.addEventListener('visibilitychange',()=>{if(document.hidden)save(1)});
}
// ---- hesap: Run'ın oturumuyla aynı kayıt (bb_s). Bir yerde girilince platformda ve bütün oyunlarda girilmiş olur.
const GOOGLE='544302758035-mdb4rsjistrqivob63vkd2p6ukbiddv1.apps.googleusercontent.com',GHOST='squizy.playablecloud.com';
const accName=()=>session()?ls('sq_nm')||'My account':'';
const call=async(n,b,at)=>{const r=await post('/rest/v1/rpc/'+n,b||{},at);const j=await r.json().catch(()=>({}));if(!r.ok||j.ok===false)throw new Error(j.err||j.message||'Something went wrong. Try again.');return j};
const ERR={invalid_credentials:'Wrong email or password.',user_already_exists:'An account with this email already exists. Try signing in.',weak_password:'Use a longer password with letters and numbers.',email_address_invalid:'Check your email address.',validation_failed:'Check your email address.',email_not_confirmed:'First confirm your account with the link in your email.'};
async function auth(path,body){
  const r=await post(path,body);const j=await r.json().catch(()=>({}));
  if(r.ok&&!j.access_token)throw new Error('Tap the link we emailed you, then sign in.');
  if(!r.ok)throw new Error(ERR[j.error_code||j.code]||(r.status===429?'Too many tries. Wait a few minutes.':'Something went wrong. Try again.'));
  const s={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};
  let me=(await call('sq_state',{},s.at)).me;
  if(me.fresh){ // yeni hesap: misafirken kazanılanlar taşınır (Run'ın yaptığıyla aynı olay)
    const p=PURSE(),d=ls('bb_day')||{};
    me=(await call('sq_sync',{ev:[{id:'import-'+Date.now().toString(36),t:'import',coin:p.coin,inv:p.inv||{glove:1,skate:1,vest:1},best:p.best||{},stars:ls('bb_lv')||{},
      meta:{eb:d.eb,eb2:d.eb2,eb3:d.eb3,gd:d.gd,gn:d.gn,own:d.own,tr:d.tr||[],dd:d.d,db:d.best,wk:d.wk||0,wp:d.wp||0}}]},s.at)).me;
  }
  ls('bb_s',s);ls('sq_nm',me.name);setCoin(me.coin);location.reload();
}
async function signOut(){
  try{await flush();const at=await token();if(at){for(const g in GAMES)if((GAMES[g].saves||[]).length)await push(g,at);const q=ls('bb_q')||[];if(q.length)await call('sq_sync',{ev:q.slice(0,100)},at);await post('/auth/v1/logout?scope=local',{},at)}}catch(e){}
  // Run'ın çıkışta yaptığı gibi: hesaba ait kayıtlar cihazda kalmaz
  wipe();location.reload();
}
function wipe(){for(const k of ['bb_s','bb_q','bb_wq','bb_purse','bb_lv','bb_day','sq_nm'])try{localStorage.removeItem(k)}catch(e){}}
function account(){
  document.getElementById('sqacc')?.remove();
  const d=document.createElement('div'),from=document.activeElement;d.id='sqacc';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Account');
  const shut=()=>{d.remove();from&&from.focus&&from.focus()};
  // oyunların tuş ve dokunma dinleyicileri panele yazılanı yakalamasın
  for(const t of ['keydown','keyup','keypress','pointerdown','pointerup','touchstart','touchend','click'])d.addEventListener(t,e=>{e.stopPropagation();if(t!=='keydown')return;
    if(e.key==='Escape')shut();
    if(e.key==='Tab'){const f=[...d.querySelectorAll('button,input,a')].filter(x=>!x.disabled),a=f[0],z=f[f.length-1];if(e.shiftKey?document.activeElement===a:document.activeElement===z){e.preventDefault();(e.shiftKey?z:a).focus()}}});
  const F=(n,l,t,x)=>`<label>${l}<input name="${n}" type="${t}" required ${x}></label>`;
  const view=v=>{
    const up=v==='up',g=location.hostname===GHOST;
    d.innerHTML=session()?`<div><button type="button" class="x" aria-label="Close">&times;</button><h2></h2><p>You are signed in on Squizy World and in every Squizy game.</p><button type="button" class="out">Sign out</button><p class="msg" role="alert"></p><button type="button" class="del">Delete my account</button></div>`
    :`<div><button type="button" class="x" aria-label="Close">&times;</button><h2>${up?'Create account':'Sign in'}</h2><p>One account for every Squizy game. Your coins stay with you.</p>${g?'<div class="g"></div><p class="or">or with email</p>':''}<form>${up?F('player','Player name','text','minlength="2" maxlength="16" autocomplete="nickname"'):''}${F('email','Email','email','maxlength="190" autocomplete="email"')}${F('pass',up?'Password (8+ characters)':'Password','password',`minlength="8" maxlength="72" autocomplete="${up?'new':'current'}-password"`)}<button type="submit">${up?'Create account':'Sign in'}</button></form><p class="msg" role="alert"></p><button type="button" class="alt">${up?'I already have an account':'No account? Create one'}</button>${up?'<p class="fine">By creating an account you accept the <a href="/privacy.html" target="_blank" rel="noopener">privacy notice</a>.</p>':''}</div>`;
    d.querySelector('.x').onclick=shut;
    if(session()){const del=d.querySelector('.del');
      del.onclick=async()=>{if(!del.dataset.ok){del.dataset.ok=1;del.classList.add('red');del.textContent='Everything is deleted for good. Delete?';return}
        del.disabled=true;try{const u=uid(),at=await token();if(!at)throw new Error('Please sign in again.');await call('sq_delete',{},at);
          for(const k of SAVES().concat('bb_wq','sq_keep_'+u,'sq_rev_'+u,'sq_day'))localStorage.removeItem(k);wipe();ls('sq_own','');location.reload()}
        catch(x){d.querySelector('.msg').textContent=x.message;del.disabled=false}};
      d.querySelector('h2').textContent=accName();d.querySelector('.out').onclick=e=>{e.target.disabled=true;signOut()};return}
    const msg=t=>{const m=d.querySelector('.msg');if(m)m.textContent=t};
    d.querySelector('.alt').onclick=()=>view(up?'in':'up');
    d.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=Object.fromEntries(new FormData(e.target)),btn=e.target.querySelector('[type=submit]'),mail=b.email.trim().toLowerCase();btn.disabled=true;msg('');
      try{await auth(up?'/auth/v1/signup':'/auth/v1/token?grant_type=password',up?{email:mail,password:b.pass,data:{player:b.player.trim()}}:{email:mail,password:b.pass})}catch(x){msg(x.message);btn.disabled=false}};
    if(g)google(d.querySelector('.g'),msg);
  };
  view('in');document.body.appendChild(d);d.querySelector('.x').focus();
}
async function google(box,msg){
  const hex=a=>[...a].map(x=>x.toString(16).padStart(2,'0')).join('');
  const nonce=hex(crypto.getRandomValues(new Uint8Array(24))),hashed=hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nonce))));
  const show=()=>{if(!box.isConnected)return;google_().initialize({client_id:GOOGLE,nonce:hashed,callback:async r=>{msg('Signing in…');try{await auth('/auth/v1/token?grant_type=id_token',{provider:'google',id_token:r.credential,nonce})}catch(x){msg(x.message)}}});
    google_().renderButton(box,{theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'en',width:260})};
  const google_=()=>window.google.accounts.id;
  if(window.google?.accounts)return show();
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=show;s.onerror=()=>msg('Could not load Google sign-in.');document.head.appendChild(s);
}
addEventListener('pagehide',()=>{flush()});addEventListener('pageshow',()=>{paint()});
window.SQW={HATS,hats,hat,hatSync,hatKit,wear,buyHat,token,flush,session,syncSaves,dayBox,played,setCoin,queue,account,accName,wallet,go,hit,install,standalone,GAMES,CN,FRAME,myChar,URL_,KEY,ls,me};
})();

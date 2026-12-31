/* Squizy World ortak dosyası: geçiş animasyonu, dünyaya dönüş düğmesi, ortak avatar, ortak coin, anonim sayaç.
   Oyunlar bu dosya olmadan da çalışır. Bir oyunu ayırmak istersen index.html'deki tek <script> satırını sil. */
(()=>{
if(window.SQW)return;
const URL_='https://vgqpsieqwmgbedgmxemu.supabase.co',KEY='sb_publishable_D5miVXNF2B3gzxZFRCepfw_x95FFlSw';
const CN=['boy','man','girl','c4','c5','c6'];
const FRAME={boy:501,man:570,girl:549,c4:390,c5:474,c6:464};
// Oyun listesi (tek yer). Yeni oyun: python3 tools/world.py --yeni ... (elle yazmaya gerek yok). Arası düz JSON'dur.
// anchor: başlangıç düğmesinin id'si, plays: oyunu başlatan düğmeler, pts: coin yazan öğeler
const GAMES=/*GAMES*/{
"run":{"name":"Run","url":"/","c":["#ff5fa8","#d81e74"]},
"racing":{"name":"Racing","url":"/racing/","c":["#9a5cff","#4f1fa8"],"anchor":"play","plays":["go","cGo","restart"],"pts":".purse.all"},
"towns":{"name":"Mystery Towns","url":"/towns/","c":["#ffab2e","#d0620a"],"anchor":"play","plays":["wgo"],"pts":"#pts,#spc"},
"lava":{"name":"Lava Jump","url":"/lava/","c":["#2fb7ee","#0d6cae"],"anchor":"go","plays":["go","again"]},
"world":{"name":"Squizy World","url":"/world/","c":["#ff7ac0","#7b2fc4"]}
}/*END*/;
const seg=location.pathname.split('/').filter(Boolean)[0]||'',me=GAMES[seg]?seg:'world';
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){return null}};
const myChar=()=>{const p=ls('sq_me');if(CN.includes(p))return p;const l=ls('bb_look');return CN[l&&l.c|0]||'boy'};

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
#sqhome{position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));z-index:9999;display:none;align-items:center;gap:6px;height:44px;padding:0 16px 0 12px;border:3px solid #ffd84a;border-radius:30px;
 background:linear-gradient(#9a4ce8,#6a25bb);box-shadow:0 4px 10px rgba(60,10,90,.35);font:800 15px SQB,system-ui,sans-serif;color:#fff;cursor:pointer;animation:sqin .5s cubic-bezier(.3,1.6,.5,1)}
#sqhome:active{transform:scale(.92)}
@keyframes sqin{from{transform:translateX(-140%)}}
#sqadd{position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:9999;display:none;width:42px;height:42px;align-items:center;justify-content:center;border:2px solid #fff;border-radius:50%;background:rgba(90,31,87,.85);color:#fff;cursor:pointer}
#sqtip{position:fixed;inset:0;z-index:99998;display:flex;align-items:flex-end;justify-content:center;padding:16px;background:rgba(40,5,70,.55);font:800 16px/1.35 SQB,system-ui,sans-serif;color:#5a2f86;text-align:center}
#sqtip>div{max-width:340px;background:#fff6ee;border:4px solid #ffd84a;border-radius:26px;padding:18px 20px;animation:sqpop .4s cubic-bezier(.3,1.6,.5,1)}
#sqtip img{width:72px;height:72px;border-radius:18px;display:block;margin:0 auto 10px}#sqtip p{margin:10px 0 14px;font-size:14px}#sqtip em{font-style:normal;color:#d41f79}
#sqtip button{border:0;border-radius:20px;padding:9px 34px;background:#ff4f93;color:#fff;font:800 16px SQB,system-ui,sans-serif;cursor:pointer}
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
addEventListener('pageshow',e=>{if(e.persisted)reveal()});

// oyunun kendi ikonundan açıldıysa (?app=1) oyun tek başına davranır: dünyaya dönüş düğmesi yok
if(me!=='world'&&/[?&]app=1\b/.test(location.search))ss('sq_solo',me);
const solo=()=>ss('sq_solo')===me,standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||!!navigator.standalone;
let prompt_=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e});
function install(){
  if(prompt_){prompt_.prompt();prompt_=null;return}
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  document.getElementById('sqtip')?.remove();
  const d=document.createElement('div');d.id='sqtip';
  d.innerHTML=`<div><img src="icon-192.png" alt=""><b>Add ${GAMES[me].name} to your home screen</b><p>${ios?'Tap the Share button <span>&#x2934;&#xFE0E;</span> in Safari, then choose <em>Add to Home Screen</em>.':'Open the browser menu <span>&#8942;</span>, then choose <em>Add to Home screen</em> or <em>Install app</em>.'}</p><button type="button">OK</button></div>`;
  d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.remove()};document.body.appendChild(d);
}

addEventListener('DOMContentLoaded',()=>{
  if(me!=='world'){
    // dünyaya dönüş düğmesi yalnızca oyunun başlangıç ekranında görünür, oyun sırasında hiçbir şeyin üstüne binmez
    const b=document.createElement('button');b.id='sqhome';b.type='button';b.innerHTML='&#9664; World';b.setAttribute('aria-label','Back to Squizy World');
    b.onclick=()=>go('world',40,34);document.body.appendChild(b);
    const a2=document.createElement('button');a2.id='sqadd';a2.type='button';a2.setAttribute('aria-label','Add to home screen');a2.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>';a2.onclick=install;document.body.appendChild(a2);
    const anchor=GAMES[me].anchor;
    setInterval(()=>{const a=document.getElementById(anchor);const r=a&&a.getBoundingClientRect();
      const vis=!!r&&r.width>0&&(a.checkVisibility?a.checkVisibility({visibilityProperty:true,opacityProperty:true}):true);
      b.style.display=vis&&!solo()?'flex':'none';
      a2.style.display=vis&&!standalone()&&matchMedia('(pointer:coarse)').matches?'flex':'none'},250);
  }
  hit('visit');
  hit(matchMedia('(pointer:coarse)').matches?'mobile':'desktop');
  if(standalone())hit('app');
  if(arrived&&arrived.from==='world'&&me!=='world')hit('lobby');
  const day=new Date().toISOString().slice(0,10),seen=ls('sq_seen_'+me);
  if(!seen)hit('new');if(seen!==day){hit('uniq');ls('sq_seen_'+me,day)}
  const plays=GAMES[me].plays||[];
  addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button');if(t&&plays.includes(t.id))hit('play')},true);
  let sec=0;setInterval(()=>{if(document.hidden)return;sec+=5;if(sec>=60){sec=0;hit('min')}},5000);
});
// ---- ortak coin cüzdanı
// Misafirde cüzdan Run'ınkidir (bb_purse). Google ile girişli oyuncuda sunucu geçerlidir; kazanç ve harcamalar kuyrukla gönderilir.
const PURSE=()=>{const p=ls('bb_purse');return p&&typeof p==='object'?p:{coin:100}};
const session=()=>{const s=ls('bb_s');return s&&s.at?s:null};
const uid=()=>{try{return JSON.parse(atob(session().at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub}catch(e){return null}};
const post=(path,body,at)=>fetch(URL_+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json',...(at?{Authorization:'Bearer '+at}:{})},body:JSON.stringify(body),keepalive:true});
async function token(){
  let s=session();if(!s)return null;
  if(s.exp<Date.now()+30000){const r=await post('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.rt});if(!r.ok)return null;
    const j=await r.json();s={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};ls('bb_s',s)}
  return s.at;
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
function move(t,n){
  n=Math.round(n);if(!(n>0)||me==='world')return;
  setCoin((PURSE().coin|0)+(t==='spend'?-n:n));
  const u=session()&&uid();
  if(u){ls('bb_wq',queue().concat({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),u,g:me,t,n}).slice(-200));clearTimeout(move.tm);move.tm=setTimeout(flush,800)}
}
// oyunun kendi coin alanını ortak cüzdana bağlar; eski bakiye bir kez cüzdana eklenir
function wallet(save,field){
  const old=save[field]|0;
  if(!ls('sq_imp_'+me)){ls('sq_imp_'+me,1);if(old>0)move('import',Math.min(old,2000))}
  Object.defineProperty(save,field,{configurable:true,enumerable:true,get:()=>PURSE().coin|0,set:v=>{const d=(v|0)-(PURSE().coin|0);if(d)move(d>0?'earn':'spend',Math.abs(d))}});
  paint();flush();
}
addEventListener('pagehide',()=>{flush()});addEventListener('pageshow',()=>{paint()});
window.SQW={wallet,go,hit,install,standalone,GAMES,CN,FRAME,myChar,URL_,KEY,ls,me};
})();
